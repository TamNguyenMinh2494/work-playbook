// Work Playbook - Lazy-loaded Firestore client (keeps Cloudflare Pages FCP/LCP ~0.5s)
// Project ID: work-playbook
// Usage (ES module):
//   import { getI18nConfig, getDomains, listItems, getItemLocale, getSimulationLocale } from "./firebase-client.js";

const FIREBASE_VERSION = "11.1.0";
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 phút
const CACHE_PREFIX = "wp_fb_v1:";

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
const _memCache = new Map();

function readCache(key) {
  const fullKey = CACHE_PREFIX + key;
  const now = Date.now();
  const mem = _memCache.get(fullKey);
  if (mem && mem.exp > now) return mem.data;

  try {
    const raw = localStorage.getItem(fullKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.exp > now) {
      _memCache.set(fullKey, parsed);
      return parsed.data;
    }
    localStorage.removeItem(fullKey);
  } catch {
    // Bỏ qua nếu private mode hoặc hết quota
  }
  return null;
}

function writeCache(key, data, ttlMs = CACHE_TTL_MS) {
  const fullKey = CACHE_PREFIX + key;
  const entry = { data, exp: Date.now() + ttlMs };
  _memCache.set(fullKey, entry);
  try {
    localStorage.setItem(fullKey, JSON.stringify(entry));
  } catch {
    // Bỏ qua nếu không ghi được localStorage
  }
  return data;
}

export function clearFirebaseCache() {
  _memCache.clear();
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith(CACHE_PREFIX))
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
  const cached = readCache("config:i18n");
  if (cached) return cached;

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
  return writeCache("config:i18n", snap.data());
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
  const cached = readCache("domains");
  if (cached) return cached;

  const { db, fs } = await getDb();
  const q = fs.query(fs.collection(db, "domains"), fs.orderBy("order", "asc"));
  const snap = await fs.getDocs(q);
  const rows = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  return writeCache("domains", rows);
}

export async function listItems({ domain = null, type = null, lang = null } = {}) {
  const cacheKey = `items:${domain || "*"}:${type || "*"}:${lang || "*"}`;
  const cached = readCache(cacheKey);
  if (cached) return cached;

  const { db, fs } = await getDb();
  const constraints = [];
  if (domain) constraints.push(fs.where("domain", "==", domain));
  if (type) constraints.push(fs.where("type", "==", type));
  if (lang) constraints.push(fs.where("availableLocales", "array-contains", lang));

  const q = fs.query(fs.collection(db, "items"), ...constraints);
  const snap = await fs.getDocs(q);
  const rows = snap.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));

  return writeCache(cacheKey, rows);
}

export async function getItemLocale(itemId, lang) {
  const cacheKey = `item_loc:${itemId}:${lang}`;
  const cached = readCache(cacheKey);
  if (cached) return cached;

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
      const payload = {
        ...snap.data(),
        requestedLang: lang,
        isFallback: code !== lang,
      };
      return writeCache(cacheKey, payload);
    }
  }
  return null;
}

export async function getSimulationLocale(simId, lang) {
  const cacheKey = `sim_loc:${simId}:${lang}`;
  const cached = readCache(cacheKey);
  if (cached) return cached;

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
      const payload = {
        id: simId,
        period: meta?.period || "",
        engine: meta?.engine || "svg-flow",
        ...snap.data(),
        requestedLang: lang,
        isFallback: code !== lang,
      };
      return writeCache(cacheKey, payload);
    }
  }
  return null;
}
