import { signal, effect } from "./signals.js";

const STORAGE_KEY = "wp_theme";

/** @returns {import("./types.js").ThemeMode} */
function readStoredTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark" || saved === "system") return saved;
  } catch {}
  return "system";
}

export const themeSignal = signal(readStoredTheme());

/** @param {import("./types.js").ThemeMode} mode */
export function setTheme(mode) {
  const valid = mode === "light" || mode === "dark" || mode === "system" ? mode : "system";
  themeSignal.set(valid);
}

/** Sync theme signal to <html data-theme> and active buttons across the page. */
export function initTheme() {
  return effect(() => {
    const mode = themeSignal();
    document.documentElement.setAttribute("data-theme", mode);
    document.querySelectorAll(".theme-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-theme-val") === mode);
    });
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch {}
  });
}
