// Work Playbook - Lazy-loaded Firestore client (keeps Cloudflare Pages FCP/LCP ~0.5s)
// Upgraded with O(1) LRU Cache + Stale-While-Revalidate (never stuck on stale 5-min cache).
// Project ID: work-playbook
// Usage (ES module):
//   import { getI18nConfig, getDomains, listItems, getItemLocale, getSimulationLocale } from "./firebase-client.js";

import { LRUCache } from "./core/algo-engine.js";

const FIREBASE_VERSION = "11.1.0";
const CACHE_SOFT_TTL_MS = 30 * 1000; // 30s: serve instantly, silently revalidate in background
const CACHE_HARD_TTL_MS = 10 * 60 * 1000; // 10 min: force fresh network fetch
const CACHE_PREFIX = "wp_fb_v2:";

export const firebaseConfig = {
  apiKey: "AIzaSyA2ZzA500u-2a8kiwQ48goctnZRD9GUXuw",
  authDomain: "work-playbook.firebaseapp.com",
  projectId: "work-playbook",
  storageBucket: "work-playbook.firebasestorage.app",
  messagingSenderId: "63936384805",
  appId: "1:63936384805:web:02c187cb8dac56aa0354cc",
  measurementId: "G-Y1VK9H7DE8",
};

let _dbPromise = null;
let _sdkPromise = null;
const _memCache = new LRUCache(120);
const _inflight = new Map();

function readCacheEntry(key) {
  const fullKey = CACHE_PREFIX + key;
  const now = Date.now();
  const mem = _memCache.get(fullKey);
  if (mem && mem.hardExp > now) {
    return { data: mem.data, isFresh: mem.softExp > now };
  }

  try {
    const raw = localStorage.getItem(fullKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.hardExp > now) {
      _memCache.set(fullKey, parsed);
      return { data: parsed.data, isFresh: parsed.softExp > now };
    }
    localStorage.removeItem(fullKey);
  } catch {
    // Bỏ qua nếu private mode hoặc hết quota
  }
  return null;
}

function writeCache(key, data, softTtlMs = CACHE_SOFT_TTL_MS, hardTtlMs = CACHE_HARD_TTL_MS) {
  const fullKey = CACHE_PREFIX + key;
  const now = Date.now();
  const entry = { data, softExp: now + softTtlMs, hardExp: now + hardTtlMs };
  _memCache.set(fullKey, entry);
  try {
    localStorage.setItem(fullKey, JSON.stringify(entry));
  } catch {
    // Bỏ qua nếu không ghi được localStorage
  }
  return data;
}

function revalidateInBackground(key, fetcher) {
  if (_inflight.has(key)) return _inflight.get(key);
  const p = Promise.resolve()
    .then(fetcher)
    .then((fresh) => {
      if (fresh !== null && fresh !== undefined) writeCache(key, fresh);
      return fresh;
    })
    .catch(() => null)
    .finally(() => _inflight.delete(key));
  _inflight.set(key, p);
  return p;
}

export function clearFirebaseCache() {
  _memCache.clear();
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith("wp_fb_v1:") || k.startsWith(CACHE_PREFIX))
      .forEach((k) => localStorage.removeItem(k));
  } catch {
    // noop
  }
}

async function loadSdk() {
  if (!_sdkPromise) {
    const base = `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}`;
    _sdkPromise = Promise.all([
      import(`${base}/firebase-app.js`),
      import(`${base}/firebase-firestore.js`),
    ]).then(([appMod, fsMod]) => ({ appMod, fsMod }));
  }
  return _sdkPromise;
}

async function getDb() {
  if (!_dbPromise) {
    _dbPromise = loadSdk().then(({ appMod, fsMod }) => {
      const app = appMod.getApps().length
        ? appMod.getApp()
        : appMod.initializeApp(firebaseConfig);
      return { db: fsMod.getFirestore(app), fs: fsMod };
    });
  }
  return _dbPromise;
}

export async function getI18nConfig() {
  const key = "config:i18n";
  const fetcher = async () => {
    const { db, fs } = await getDb();
    const snap = await fs.getDoc(fs.doc(db, "config", "i18n"));
    if (!snap.exists()) {
      return {
        defaultLocale: "vi",
        fallbackOrder: ["en", "vi"],
        locales: [
          { code: "vi", label: "Tiếng Việt", dir: "ltr", enabled: true },
          { code: "en", label: "English", dir: "ltr", enabled: true },
        ],
      };
    }
    return snap.data();
  };

  const cached = readCacheEntry(key);
  if (cached) {
    if (!cached.isFresh) revalidateInBackground(key, fetcher);
    return cached.data;
  }
  return writeCache(key, await fetcher());
}

export function pickLocaleText(mapObj, lang, fallbackOrder = ["en", "vi"]) {
  if (!mapObj || typeof mapObj !== "object") return "";
  if (mapObj[lang]) return mapObj[lang];
  for (const code of fallbackOrder) {
    if (mapObj[code]) return mapObj[code];
  }
  const firstKey = Object.keys(mapObj)[0];
  return firstKey ? mapObj[firstKey] : "";
}

export async function getDomains() {
  const key = "domains";
  const fetcher = async () => {
    const { db, fs } = await getDb();
    const q = fs.query(fs.collection(db, "domains"), fs.orderBy("order", "asc"));
    const snap = await fs.getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  };

  const cached = readCacheEntry(key);
  if (cached) {
    if (!cached.isFresh) revalidateInBackground(key, fetcher);
    return cached.data;
  }
  return writeCache(key, await fetcher());
}

export async function listItems({ domain = null, type = null, lang = null, force = false } = {}) {
  const key = `items:${domain || "*"}:${type || "*"}:${lang || "*"}`;
  const fetcher = async () => {
    const { db, fs } = await getDb();
    const constraints = [];
    if (domain) constraints.push(fs.where("domain", "==", domain));
    if (type) constraints.push(fs.where("type", "==", type));
    if (lang) constraints.push(fs.where("availableLocales", "array-contains", lang));

    const q = fs.query(fs.collection(db, "items"), ...constraints);
    const snap = await fs.getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
  };

  if (!force) {
    const cached = readCacheEntry(key);
    if (cached) {
      if (!cached.isFresh) revalidateInBackground(key, fetcher);
      return cached.data;
    }
  }
  return writeCache(key, await fetcher());
}

export async function getItemLocale(itemId, lang) {
  const key = `item_loc:${itemId}:${lang}`;
  const fetcher = async () => {
    const i18n = await getI18nConfig();
    const tryOrder = [
      lang,
      ...(i18n.fallbackOrder || []),
      i18n.defaultLocale || "vi",
    ].filter((code, idx, arr) => code && arr.indexOf(code) === idx);

    const { db, fs } = await getDb();
    for (const code of tryOrder) {
      const snap = await fs.getDoc(fs.doc(db, "items", itemId, "locales", code));
      if (snap.exists()) {
        return {
          ...snap.data(),
          requestedLang: lang,
          isFallback: code !== lang,
        };
      }
    }
    return null;
  };

  const cached = readCacheEntry(key);
  if (cached) {
    if (!cached.isFresh) revalidateInBackground(key, fetcher);
    return cached.data;
  }
  const fresh = await fetcher();
  return fresh ? writeCache(key, fresh) : null;
}

export async function getSimulationLocale(simId, lang) {
  const key = `sim_loc:${simId}:${lang}`;
  const fetcher = async () => {
    const i18n = await getI18nConfig();
    const tryOrder = [
      lang,
      ...(i18n.fallbackOrder || []),
      i18n.defaultLocale || "vi",
    ].filter((code, idx, arr) => code && arr.indexOf(code) === idx);

    const { db, fs } = await getDb();
    const metaSnap = await fs.getDoc(fs.doc(db, "simulations", simId));
    const meta = metaSnap.exists() ? metaSnap.data() : null;

    for (const code of tryOrder) {
      const snap = await fs.getDoc(fs.doc(db, "simulations", simId, "locales", code));
      if (snap.exists()) {
        return {
          id: simId,
          period: meta?.period || "",
          engine: meta?.engine || "svg-flow",
          ...snap.data(),
          requestedLang: lang,
          isFallback: code !== lang,
        };
      }
    }
    return null;
  };

  const cached = readCacheEntry(key);
  if (cached) {
    if (!cached.isFresh) revalidateInBackground(key, fetcher);
    return cached.data;
  }
  const fresh = await fetcher();
  return fresh ? writeCache(key, fresh) : null;
}
