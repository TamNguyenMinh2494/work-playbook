import { langSignal, setLang, i18nConfigSignal, t } from "../core/i18n.js";
import { themeSignal, setTheme } from "../core/theme.js";
import { effect } from "../core/signals.js";

const TABS = [
  { id: "playbook", labelKey: "tab_playbook" },
  { id: "toolkits", labelKey: "tab_toolkits" },
  { id: "blog", labelKey: "tab_blog" },
  { id: "labs", labelKey: "tab_labs" },
];

/**
 * Single source-of-truth AppHeader rendered identically on index.html and hub.html.
 * @param {import("../core/types.js").AppHeaderOptions} options
 */
export function mountAppHeader(options) {
  const { mountEl, mode, activeTabSignal, onTabSelect, onSearchClick } = options;
  if (!mountEl) return () => {};

  const navItemsHtml = TABS.map((tab) => {
    if (mode === "landing") {
      return `<a href="hub.html#${tab.id}" class="hub-tab" data-tab="${tab.id}" data-ui="${tab.labelKey}">${t(tab.labelKey)}</a>`;
    }
    return `<button type="button" class="hub-tab" data-tab="${tab.id}" role="tab" aria-selected="false" data-ui="${tab.labelKey}">${t(tab.labelKey)}</button>`;
  }).join("");

  const searchControlHtml =
    mode === "landing"
      ? `<a href="hub.html#playbook" class="cmdk-trigger" id="cmdk-trigger" aria-label="Search">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg>
          <span class="cmdk-trigger__text" data-ui="cmdk_placeholder">${t("cmdk_placeholder")}</span>
          <kbd class="cmdk-kbd">Ctrl K</kbd>
        </a>`
      : `<button type="button" id="cmdk-trigger" class="cmdk-trigger" aria-label="Search">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg>
          <span class="cmdk-trigger__text" data-ui="cmdk_placeholder">${t("cmdk_placeholder")}</span>
          <kbd class="cmdk-kbd">Ctrl K</kbd>
        </button>`;

  mountEl.innerHTML = `
    <header class="hub-nav">
      <div class="hub-nav__inner">
        <a href="index.html" class="hub-brand" aria-label="Work Playbook Home">
          <span class="hub-brand__mark" aria-hidden="true">W</span>
          <span class="hub-brand__text">Work Playbook</span>
        </a>

        <nav class="hub-tabs" ${mode === "hub" ? 'role="tablist"' : ""} aria-label="Sections">
          ${navItemsHtml}
        </nav>

        <div class="hub-controls">
          ${searchControlHtml}
          <label class="sr-only" for="lang-select">Language</label>
          <select id="lang-select" class="hub-select" title="Language"></select>

          <div class="theme-switch" role="group" aria-label="Theme">
            <button type="button" class="theme-btn" data-theme-val="light" title="Light" aria-label="Light">☀</button>
            <button type="button" class="theme-btn" data-theme-val="dark" title="Dark" aria-label="Dark">☾</button>
            <button type="button" class="theme-btn" data-theme-val="system" title="System" aria-label="System">◐</button>
          </div>
        </div>
      </div>
    </header>
  `;

  if (mode === "hub" && typeof onTabSelect === "function") {
    mountEl.querySelectorAll(".hub-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        onTabSelect(/** @type {import("../core/types.js").HubTab} */ (btn.getAttribute("data-tab")));
      });
    });
  }

  if (mode === "hub" && typeof onSearchClick === "function") {
    mountEl.querySelector("#cmdk-trigger")?.addEventListener("click", onSearchClick);
  }

  const select = /** @type {HTMLSelectElement | null} */ (mountEl.querySelector("#lang-select"));
  select?.addEventListener("change", () => setLang(select.value));

  mountEl.querySelectorAll(".theme-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setTheme(/** @type {import("../core/types.js").ThemeMode} */ (btn.getAttribute("data-theme-val")));
    });
  });

  const LOCALE_NAMES = { vi: "Tiếng Việt", en: "English", ja: "日本語", zh: "中文" };

  const stopLang = effect(() => {
    const lang = langSignal();
    const cfg = i18nConfigSignal();
    const locales = cfg.enabledLocales?.length ? cfg.enabledLocales : ["vi", "en"];
    if (select) {
      select.innerHTML = locales
        .map((code) => `<option value="${code}">${LOCALE_NAMES[code] || code.toUpperCase()}</option>`)
        .join("");
      select.value = locales.includes(lang) ? lang : locales[0];
    }
    mountEl.querySelectorAll("[data-ui]").forEach((el) => {
      const key = el.getAttribute("data-ui");
      if (key) el.textContent = t(key);
    });
  });

  const stopTheme = effect(() => {
    const modeVal = themeSignal();
    mountEl.querySelectorAll(".theme-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-theme-val") === modeVal);
    });
  });

  const stopTab =
    mode === "hub" && activeTabSignal
      ? effect(() => {
          const current = activeTabSignal();
          mountEl.querySelectorAll(".hub-tab").forEach((btn) => {
            const active = btn.getAttribute("data-tab") === current;
            btn.classList.toggle("is-active", active);
            btn.setAttribute("aria-selected", String(active));
          });
        })
      : () => {};

  return () => {
    stopLang();
    stopTheme();
    stopTab();
  };
}
