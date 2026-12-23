import { langSignal, setLang, i18nConfigSignal, t } from "../core/i18n.js";
import { themeSignal, setTheme } from "../core/theme.js";
import { effect } from "../core/signals.js";

const TABS = [
  { id: "playbook", labelKey: "tab_playbook" },
  { id: "toolkits", labelKey: "tab_toolkits" },
  { id: "blog", labelKey: "tab_blog" },
  { id: "labs", labelKey: "tab_labs" },
  { id: "atlas", labelKey: "tab_atlas" },
];

const LOCALE_NAMES = { vi: "Tiếng Việt", en: "English", ja: "日本語", zh: "中文" };

const SVG_GLOBE = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>';
const SVG_CHEV = '<svg class="wp-lang-chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
const SVG_CHECK = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
const SVG_SUN = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
const SVG_MOON = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
const SVG_SYS = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/></svg>';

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

          <div class="wp-lang-dd" id="wp-lang-dd">
            <button type="button" class="wp-lang-trigger" id="wp-lang-trigger" aria-haspopup="listbox" aria-expanded="false" aria-label="Language">
              <span class="wp-lang-trigger__left">${SVG_GLOBE}<span id="wp-lang-current">Tiếng Việt</span></span>
              ${SVG_CHEV}
            </button>
            <div class="wp-lang-menu" id="wp-lang-menu" role="listbox" aria-label="Language"></div>
          </div>

          <div class="theme-switch" role="group" aria-label="Theme">
            <button type="button" class="theme-btn" data-theme-val="light" title="Light" aria-label="Light">${SVG_SUN}</button>
            <button type="button" class="theme-btn" data-theme-val="dark" title="Dark" aria-label="Dark">${SVG_MOON}</button>
            <button type="button" class="theme-btn" data-theme-val="system" title="System" aria-label="System">${SVG_SYS}</button>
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

  const langWrap = mountEl.querySelector("#wp-lang-dd");
  const langTrigger = /** @type {HTMLButtonElement | null} */ (mountEl.querySelector("#wp-lang-trigger"));
  const langCurrent = mountEl.querySelector("#wp-lang-current");
  const langMenu = mountEl.querySelector("#wp-lang-menu");

  function setLangOpen(open) {
    if (!langWrap || !langTrigger) return;
    langWrap.classList.toggle("is-open", open);
    langTrigger.setAttribute("aria-expanded", String(open));
  }

  langTrigger?.addEventListener("click", (e) => {
    e.stopPropagation();
    setLangOpen(!langWrap?.classList.contains("is-open"));
  });

  const onDocClick = (e) => {
    if (!langWrap?.contains(e.target)) setLangOpen(false);
  };
  const onDocKey = (e) => {
    if (e.isComposing || e.keyCode === 229) return;
    if (e.key === "Escape" && langWrap?.classList.contains("is-open")) {
      setLangOpen(false);
      langTrigger?.focus();
    }
  };
  document.addEventListener("click", onDocClick);
  document.addEventListener("keydown", onDocKey);

  mountEl.querySelectorAll(".theme-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setTheme(/** @type {import("../core/types.js").ThemeMode} */ (btn.getAttribute("data-theme-val")));
    });
  });

  const stopLang = effect(() => {
    const lang = langSignal();
    const cfg = i18nConfigSignal();
    const locales = cfg.enabledLocales?.length ? cfg.enabledLocales : ["vi", "en"];
    const activeCode = locales.includes(lang) ? lang : locales[0];
    if (langCurrent) langCurrent.textContent = LOCALE_NAMES[activeCode] || activeCode.toUpperCase();
    if (langMenu) {
      langMenu.innerHTML = locales
        .map((code) => {
          const isSel = code === activeCode;
          return `<button type="button" class="wp-lang-opt ${isSel ? "is-selected" : ""}" role="option" aria-selected="${isSel}" data-wp-lang="${code}">
            <span>${LOCALE_NAMES[code] || code.toUpperCase()}</span>
            ${isSel ? `<span class="wp-lang-check">${SVG_CHECK}</span>` : ""}
          </button>`;
        })
        .join("");
      langMenu.querySelectorAll("[data-wp-lang]").forEach((opt) => {
        opt.addEventListener("click", () => {
          const code = opt.getAttribute("data-wp-lang");
          setLangOpen(false);
          if (code) setLang(code);
          langTrigger?.focus();
        });
      });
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
    document.removeEventListener("click", onDocClick);
    document.removeEventListener("keydown", onDocKey);
    stopLang();
    stopTheme();
    stopTab();
  };
}
