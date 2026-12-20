import { I18N } from "../data/i18n.js";
import {
  state,
  setLang,
  setFamily,
  setSearchQuery,
  setChooserOption,
  loadCatalogUrls,
  t,
} from "./store.js";
import { $, $$ } from "./dom.js";
import { renderChooser } from "./chooser.js";
import { renderTimeline } from "./timeline.js";
import { renderFamilyPills, renderCatalog } from "./catalog.js";
import { openModal, closeModal } from "./modal.js";

const LANG_BTN_ACTIVE =
  "px-2.5 py-0.5 rounded-full bg-white text-[#1d1d1f] shadow-sm transition cursor-pointer";
const LANG_BTN_IDLE =
  "px-2.5 py-0.5 rounded-full text-[#6e6e73] hover:text-[#1d1d1f] transition cursor-pointer";

function applyLanguage() {
  document.documentElement.lang = state.lang;
  document.title = t("doc_title");

  $$("[data-i18n]").forEach((el) => {
    const val = I18N[state.lang][el.getAttribute("data-i18n")];
    if (val) el.textContent = val;
  });
  $$("[data-i18n-opt]").forEach((el) => {
    const val = I18N[state.lang][el.getAttribute("data-i18n-opt")];
    if (val) el.textContent = val;
  });

  const search = $("#search-input");
  if (search) search.placeholder = t("search_placeholder");

  const viBtn = $("#lang-vi");
  const enBtn = $("#lang-en");
  const artifactsLink = document.getElementById("artifacts-link");
  if (artifactsLink) {
    artifactsLink.href = `${state.lang}/artifacts/index.html`;
  }
  if (viBtn && enBtn) {
    viBtn.className = state.lang === "vi" ? LANG_BTN_ACTIVE : LANG_BTN_IDLE;
    enBtn.className = state.lang === "en" ? LANG_BTN_ACTIVE : LANG_BTN_IDLE;
  }

  renderChooser();
  renderTimeline();
  renderFamilyPills();
  renderCatalog();

  if (typeof window.WorkPlaybookLab?.setLang === "function") {
    window.WorkPlaybookLab.setLang(state.lang);
  }
}

function bindEvents() {
  const nav = $(".nav");
  window.addEventListener(
    "scroll",
    () => {
      if (nav) nav.classList.toggle("scrolled", window.scrollY > 4);
    },
    { passive: true },
  );

  $("#lang-vi")?.addEventListener("click", () => {
    setLang("vi");
    applyLanguage();
  });
  $("#lang-en")?.addEventListener("click", () => {
    setLang("en");
    applyLanguage();
  });

  $("#search-input")?.addEventListener("input", (e) => {
    setSearchQuery(e.target.value);
    renderCatalog();
  });

  document.addEventListener("click", (e) => {
    const qBtn = e.target.closest(".q-btn");
    if (qBtn) {
      setChooserOption(qBtn.dataset.q, qBtn.dataset.val);
      renderChooser();
      return;
    }

    const famBtn = e.target.closest("[data-family]");
    if (famBtn) {
      setFamily(famBtn.dataset.family);
      renderFamilyPills();
      renderCatalog();
      return;
    }

    const eraBtn = e.target.closest("[data-jump-era]");
    if (eraBtn) {
      document
        .getElementById(eraBtn.dataset.jumpEra)
        ?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    const openBtn = e.target.closest("[data-open-method]");
    if (openBtn) {
      openModal(openBtn.dataset.openMethod);
      return;
    }

    if (e.target.closest("#modal-close") || e.target.id === "detail-modal") {
      closeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

function init() {
  loadCatalogUrls();
  bindEvents();
  applyLanguage();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
