/**
 * Work Playbook — Site Visits & Live Online Users (Firestore Presence + Aggregation Count).
 * - Counts 1 visit per browser tab session (sessionStorage guard).
 * - Heartbeat every 60s ONLY while tab is visible to save Firestore write quota.
 * - Uses cheap getCountFromServer() for online users (lastSeen >= now - 2 min).
 */
import { firebaseConfig } from "../../firebase-client.js";

const FIREBASE_VERSION = "11.1.0";
const BASE = `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}`;
const SESSION_KEY = "wp_visit_counted_v1";
const PRESENCE_ID_KEY = "wp_presence_sid_v1";
const HEARTBEAT_MS = 60 * 1000;
const ONLINE_WINDOW_MS = 2 * 60 * 1000;

function getSessionId() {
  try {
    let id = sessionStorage.getItem(PRESENCE_ID_KEY);
    if (!id) {
      id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
      sessionStorage.setItem(PRESENCE_ID_KEY, id);
    }
    return id;
  } catch {
    return `tmp-${Math.random().toString(36).slice(2, 10)}`;
  }
}

function formatNum(n) {
  if (typeof n !== "number" || !Number.isFinite(n)) return "—";
  return n.toLocaleString("vi-VN");
}

function ensureStatsEl() {
  let el = document.getElementById("wp-live-stats");
  if (el) return el;
  const footerInner = document.querySelector(".hub-footer__inner");
  if (!footerInner) return null;

  el = document.createElement("div");
  el.id = "wp-live-stats";
  el.className = "wp-live-stats";
  el.setAttribute("aria-live", "polite");
  el.style.cssText =
    "display:inline-flex;align-items:center;gap:12px;font-size:12.5px;color:var(--muted,#64748b);font-variant-numeric:tabular-nums;";
  el.innerHTML = `<span data-wp-online>— online</span><span aria-hidden="true">·</span><span data-wp-visits>— visits</span>`;

  const links = footerInner.querySelector(".hub-footer__links");
  if (links) footerInner.insertBefore(el, links);
  else footerInner.appendChild(el);
  return el;
}

export function startPresenceAndStats({ lang = "vi" } = {}) {
  const el = ensureStatsEl();
  const onlineEl = el?.querySelector("[data-wp-online]");
  const visitsEl = el?.querySelector("[data-wp-visits]");

  let timer = null;
  let stopped = false;
  let db = null;
  let fs = null;
  const sid = getSessionId();

  const render = (online, visits) => {
    const isVi = lang !== "en";
    if (onlineEl) {
      onlineEl.textContent = isVi
        ? `${formatNum(online)} đang online`
        : `${formatNum(online)} online`;
    }
    if (visitsEl) {
      visitsEl.textContent = isVi
        ? `${formatNum(visits)} lượt truy cập`
        : `${formatNum(visits)} visits`;
    }
  };

  async function refreshCounts() {
    if (stopped || !db || !fs) return;
    try {
      const cutoff = fs.Timestamp.fromMillis(Date.now() - ONLINE_WINDOW_MS);
      const qOnline = fs.query(
        fs.collection(db, "presence"),
        fs.where("lastSeen", ">=", cutoff),
      );
      const [onlineSnap, siteSnap] = await Promise.all([
        fs.getCountFromServer(qOnline),
        fs.getDoc(fs.doc(db, "stats", "site")),
      ]);
      const online = onlineSnap.data().count;
      const visits = siteSnap.exists() ? siteSnap.data()?.totalVisits ?? 0 : 0;
      render(online, visits);
    } catch {
      // Silently ignore if rules/network disallow read
    }
  }

  async function heartbeat() {
    if (stopped || !db || !fs) return;
    if (document.visibilityState === "hidden") return;
    try {
      await fs.setDoc(fs.doc(db, "presence", sid), {
        lastSeen: fs.serverTimestamp(),
        page: location.pathname.slice(0, 64),
      });
    } catch {
      // Ignore permission errors before rules are deployed
    }
  }

  async function countVisitOnce() {
    if (!db || !fs) return;
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") return;
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // continue without guard
    }
    try {
      await fs.setDoc(
        fs.doc(db, "stats", "site"),
        {
          totalVisits: fs.increment(1),
          updatedAt: fs.serverTimestamp(),
        },
        { merge: true },
      );
    } catch {
      // Ignore if rules block write
    }
  }

  const cleanupPresence = () => {
    try {
      if (db && fs) fs.deleteDoc(fs.doc(db, "presence", sid)).catch(() => {});
    } catch {
      // noop
    }
  };

  (async () => {
    try {
      const [appMod, fsMod] = await Promise.all([
        import(`${BASE}/firebase-app.js`),
        import(`${BASE}/firebase-firestore.js`),
      ]);
      if (stopped) return;
      const app = appMod.getApps().length
        ? appMod.getApp()
        : appMod.initializeApp(firebaseConfig);
      db = fsMod.getFirestore(app);
      fs = fsMod;

      await Promise.all([countVisitOnce(), heartbeat()]);
      await refreshCounts();

      timer = setInterval(async () => {
        if (document.visibilityState !== "visible") return;
        await heartbeat();
        await refreshCounts();
      }, HEARTBEAT_MS);

      window.addEventListener("pagehide", cleanupPresence);
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") {
          heartbeat().then(refreshCounts);
        }
      });
    } catch {
      // Never break Hub if Firestore telemetry fails
    }
  })();

  return () => {
    stopped = true;
    if (timer) clearInterval(timer);
    window.removeEventListener("pagehide", cleanupPresence);
    cleanupPresence();
  };
}
