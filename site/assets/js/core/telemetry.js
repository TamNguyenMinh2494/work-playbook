/**
 * Work Playbook — Firebase Telemetry (App Check + Analytics + Performance Monitoring).
 * Zero-build ES module compatible with Firebase JS SDK 11.1.0.
 *
 * App Check uses Google Cloud Fraud Defense (reCAPTCHA Enterprise).
 */
import { firebaseConfig } from "../firebase-client.js";

const FIREBASE_VERSION = "11.1.0";
const DEFAULT_RECAPTCHA_SITE_KEY = "6Ldp2E4uAAAAAFPIVVL8Jz-147quMnJ10c_iv7UH";
const BASE = `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}`;

let _initPromise = null;
let _analytics = null;
let _analyticsMod = null;
let _perf = null;
let _perfMod = null;
let _appCheckActive = false;

function isLocalHost() {
  return /^(localhost|127\.0\.0\.1|\[\:\:1\])$/i.test(location.hostname);
}

export async function initTelemetry() {
  if (_initPromise) return _initPromise;

  _initPromise = (async () => {
    try {
      const appMod = await import(`${BASE}/firebase-app.js`);
      const app = appMod.getApps().length
        ? appMod.getApp()
        : appMod.initializeApp(firebaseConfig);

      // 1) Firebase App Check (Google Cloud Fraud Defense / reCAPTCHA Enterprise)
      const siteKey = (window.WP_RECAPTCHA_SITE_KEY || DEFAULT_RECAPTCHA_SITE_KEY || "").trim();
      if (siteKey) {
        try {
          if (isLocalHost() && !("FIREBASE_APPCHECK_DEBUG_TOKEN" in self)) {
            self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;
          }
          const acMod = await import(`${BASE}/firebase-app-check.js`);
          acMod.initializeAppCheck(app, {
            provider: new acMod.ReCaptchaEnterpriseProvider(siteKey),
            isTokenAutoRefreshEnabled: true,
          });
          _appCheckActive = true;
        } catch (err) {
          console.warn("[telemetry] App Check skipped:", err?.message || err);
        }
      }

      // 2) Firebase Analytics (gracefully skips if blocked or unsupported)
      try {
        const aMod = await import(`${BASE}/firebase-analytics.js`);
        if (await aMod.isSupported()) {
          _analyticsMod = aMod;
          _analytics = aMod.getAnalytics(app);
        }
      } catch {
        // Adblockers or private browsing may block Analytics — ignore safely
      }

      // 3) Firebase Performance Monitoring
      try {
        const pMod = await import(`${BASE}/firebase-performance.js`);
        _perfMod = pMod;
        _perf = pMod.getPerformance(app);
      } catch {
        // Ignore if blocked by browser privacy tools
      }

      return { app, appCheckActive: _appCheckActive };
    } catch (err) {
      console.warn("[telemetry] Init failed:", err?.message || err);
      return { app: null, appCheckActive: false };
    }
  })();

  return _initPromise;
}

export function trackEvent(eventName, params = {}) {
  try {
    if (_analytics && _analyticsMod?.logEvent) {
      _analyticsMod.logEvent(_analytics, eventName, params);
    }
  } catch {
    // noop
  }
}

export async function measureAsync(traceName, fn) {
  let tr = null;
  try {
    if (_perf && _perfMod?.trace) {
      tr = _perfMod.trace(_perf, traceName);
      tr.start();
    }
  } catch {
    tr = null;
  }
  try {
    return await fn();
  } finally {
    try {
      tr?.stop();
    } catch {
      // noop
    }
  }
}
