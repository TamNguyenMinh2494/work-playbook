import { signal } from "./signals.js";

const VALID_TABS = new Set(["playbook", "toolkits", "blog", "labs", "atlas"]);

/** @returns {import("./types.js").HubTab} */
export function readHashTab() {
  const raw = (window.location.hash || "").replace(/^#/, "").toLowerCase();
  return /** @type {import("./types.js").HubTab} */ (VALID_TABS.has(raw) ? raw : "playbook");
}

export const activeTabSignal = signal(readHashTab());

/** @param {import("./types.js").HubTab} tab */
export function navigateTab(tab) {
  const target = VALID_TABS.has(tab) ? tab : "playbook";
  activeTabSignal.set(target);
  const nextHash = `#${target}`;
  if (window.location.hash !== nextHash) {
    history.replaceState(null, "", nextHash);
  }
}

export function initHashRouter() {
  const handler = () => activeTabSignal.set(readHashTab());
  window.addEventListener("hashchange", handler);
  return () => window.removeEventListener("hashchange", handler);
}
