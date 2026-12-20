import { I18N } from "../data/i18n.js";

const LANG_KEY = "wp_lang";

function readSavedLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === "en" || saved === "vi" ? saved : "vi";
  } catch {
    return "vi";
  }
}

export const state = {
  lang: readSavedLang(),
  selectedFamily: "all",
  searchQuery: "",
  chooser: { clarity: "clear", risk: "low", pace: "once" },
  existingUrls: new Set(),
};

export const t = (key) => I18N[state.lang][key] || key;

export function setLang(next) {
  if (next !== "vi" && next !== "en") return;
  state.lang = next;
  try {
    localStorage.setItem(LANG_KEY, next);
  } catch {
    // Ignore storage quota or privacy-mode blocks
  }
}

export function setFamily(family) {
  state.selectedFamily = family;
}

export function setSearchQuery(query) {
  state.searchQuery = query;
}

export function setChooserOption(question, value) {
  state.chooser[question] = value;
}

export function loadCatalogUrls() {
  if (window.location.protocol === "file:") return;
  fetch("assets/methods.json")
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (!data) return;
      ["vi", "en"].forEach((code) => {
        (data[code] || []).forEach((item) => {
          if (item && item.url) state.existingUrls.add(item.url);
        });
      });
    })
    .catch(() => {});
}
