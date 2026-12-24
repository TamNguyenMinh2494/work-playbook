/**
 * Work Playbook Hub — Application Bootstrap (Angular-style standalone module layout).
 */
import { signal, effect } from "./core/signals.js";
import { initTheme } from "./core/theme.js";
import { initI18n, langSignal, i18nConfigSignal, t } from "./core/i18n.js";
import { activeTabSignal, navigateTab, initHashRouter } from "./core/router.js";
import { initTelemetry, trackEvent, measureAsync } from "./core/telemetry.js";
import { mountAppHeader } from "./shared/header.js";
import { initCmdk } from "./shared/cmdk.js";
import { getI18nConfig, getDomains, listItems } from "./firebase-client.js";
import { renderCatalogFilters, renderCatalogGrid } from "./features/catalog/catalog.view.js";
import { openReader, closeReader } from "./features/catalog/reader.modal.js";
import { loadAndRenderLab, stopSimTimer, handleLabsAction, getActiveSimId } from "./features/labs/labs.view.js";
import { mountAtlasView, closeAtlasOverlays } from "./features/atlas/atlas.view.js";
import { startPresenceAndStats } from "./features/stats/presence.js";

const domainsSignal = signal([]);
const itemsSignal = signal([]);
const domainFilterSignal = signal("all");
const typeFilterSignal = signal("all");
const searchSignal = signal("");

function setBanner(msg = "", isError = false) {
  const el = document.getElementById("status-banner");
  if (!el) return;
  if (!msg) {
    el.classList.add("is-hidden");
    el.textContent = "";
    return;
  }
  el.textContent = msg;
  el.classList.toggle("is-error", isError);
  el.classList.remove("is-hidden");
}

const QS_ROLES = [
  { id: "ba", label: { vi: "BA / PM", en: "BA / PM" }, tab: "playbook", domain: "project-management", type: "all" },
  { id: "dev", label: { vi: "Dev", en: "Dev" }, tab: "playbook", domain: "software-delivery", type: "all" },
  { id: "qa", label: { vi: "QA", en: "QA" }, tab: "toolkits", domain: "software-delivery", type: "all" },
  { id: "sec", label: { vi: "SRE / Security", en: "SRE / Security" }, tab: "toolkits", domain: "security", type: "all" },
];

function renderQuickStartStrip(lang, items) {
  const el = document.getElementById("quickstart-strip");
  if (!el) return;
  const isVi = lang !== "en";
  const hasQuick = items.some((x) => x.id === "workflow__hub-quickstart-by-situation");
  const hasWalk = items.some((x) => x.id === "method__end-to-end-ai-feature-walkthrough");
  const guideButtons = [
    hasQuick
      ? `<button type="button" class="qs-btn qs-btn--primary" data-qs-open="workflow__hub-quickstart-by-situation">${isVi ? "Bắt đầu nhanh" : "Quick Start"}</button>`
      : "",
    hasWalk
      ? `<button type="button" class="qs-btn" data-qs-open="method__end-to-end-ai-feature-walkthrough">${isVi ? "Thực hành A→Z" : "End-to-End Example"}</button>`
      : "",
  ].filter(Boolean).join("");

  const roleButtons = QS_ROLES.map(
    (r) => `<button type="button" class="qs-btn" data-qs-role="${r.id}">${isVi ? r.label.vi : r.label.en}</button>`
  ).join("");

  el.innerHTML = `
    <span class="qs-label">${isVi ? "Mới vào?" : "New here?"}</span>
    ${guideButtons}
    ${guideButtons ? '<span class="qs-divider" aria-hidden="true"></span>' : ""}
    <span class="qs-label">${isVi ? "Lối tắt:" : "Role:"}</span>
    ${roleButtons}
  `;
}

initTheme();
initI18n();
initHashRouter();
initTelemetry();

const cmdk = initCmdk({
  getItems: () => itemsSignal(),
  getDomains: () => domainsSignal(),
  onOpenItem: (id) => {
    trackEvent("reader_open", { item_id: id, source: "cmdk" });
    openReader(id, itemsSignal(), domainsSignal());
  },
  onOpenLab: (simId) => {
    trackEvent("lab_open", { sim_id: simId, source: "cmdk" });
    navigateTab("labs");
    loadAndRenderLab(simId);
  },
});

mountAppHeader({
  mountEl: document.getElementById("wp-header"),
  mode: "hub",
  activeTabSignal,
  onTabSelect: (tab) => {
    trackEvent("tab_switch", { tab });
    typeFilterSignal.set("all");
    navigateTab(tab);
  },
  onSearchClick: () => cmdk.open(),
});

effect(() => {
  void langSignal();
  const tab = activeTabSignal();
  const domains = domainsSignal();
  const items = itemsSignal();
  const domain = domainFilterSignal();
  const typeFilter = typeFilterSignal();
  const search = searchSignal();

  const heroSub = document.getElementById("hero-sub");
  if (heroSub) heroSub.textContent = t("hero_sub");
  const searchInput = document.getElementById("hub-search");
  if (searchInput) searchInput.placeholder = t("search_placeholder");

  const hero = document.querySelector(".hub-hero");
  const qsStrip = document.getElementById("quickstart-strip");
  const toolbar = document.getElementById("toolbar");
  const typeBox = document.getElementById("type-filters");
  const contentView = document.getElementById("content-view");
  const labsView = document.getElementById("labs-view");
  const atlasView = document.getElementById("atlas-view");

  if (tab === "atlas") {
    stopSimTimer();
    document.body.classList.add("atlas-mode");
    hero?.classList.add("is-hidden");
    qsStrip?.classList.add("is-hidden");
    toolbar?.classList.add("is-hidden");
    typeBox?.classList.add("is-hidden");
    contentView?.classList.add("is-hidden");
    labsView?.classList.add("is-hidden");
    atlasView?.classList.remove("is-hidden");
    if (atlasView) mountAtlasView(atlasView);
    return;
  }

  document.body.classList.remove("atlas-mode");
  closeAtlasOverlays();
  atlasView?.classList.add("is-hidden");
  hero?.classList.remove("is-hidden");

  if (tab === "labs") {
    qsStrip?.classList.add("is-hidden");
    toolbar?.classList.add("is-hidden");
    typeBox?.classList.add("is-hidden");
    contentView?.classList.add("is-hidden");
    labsView?.classList.remove("is-hidden");
    loadAndRenderLab(getActiveSimId());
    return;
  }

  stopSimTimer();
  qsStrip?.classList.remove("is-hidden");
  toolbar?.classList.remove("is-hidden");
  renderQuickStartStrip(langSignal(), items);
  typeBox?.classList.remove("is-hidden");
  contentView?.classList.remove("is-hidden");
  labsView?.classList.add("is-hidden");

  renderCatalogFilters(domains, { domain, typeFilter });
  if (items.length) {
    renderCatalogGrid(items, domains, { tab, domain, typeFilter, search });
  }
});

document.getElementById("hub-search")?.addEventListener("input", (e) => {
  searchSignal.set(e.target.value);
});

document.addEventListener("click", (e) => {
  const internalLink = e.target.closest("#reader-content a[href]");
  if (internalLink) {
    const href = internalLink.getAttribute("href") || "";
    if (!/^https?:\/\//i.test(href) && href.endsWith(".md")) {
      e.preventDefault();
      const parts = href.replace(/\/index\.md$/, "").replace(/\.md$/, "").split("/");
      const slug = parts[parts.length - 1];
      const target = itemsSignal().find((x) => x.slug === slug);
      if (target) {
        trackEvent("reader_open", { item_id: target.id, source: "internal_link" });
        openReader(target.id, itemsSignal(), domainsSignal());
      }
      return;
    }
  }
  const qsOpen = e.target.closest("[data-qs-open]");
  if (qsOpen) {
    trackEvent("reader_open", { item_id: qsOpen.dataset.qsOpen, source: "quickstart" });
    openReader(qsOpen.dataset.qsOpen, itemsSignal(), domainsSignal());
    return;
  }
  const qsRole = e.target.closest("[data-qs-role]");
  if (qsRole) {
    const cfg = QS_ROLES.find((r) => r.id === qsRole.dataset.qsRole);
    if (cfg) {
      domainFilterSignal.set(cfg.domain);
      typeFilterSignal.set(cfg.type);
      searchSignal.set("");
      const input = document.getElementById("hub-search");
      if (input) input.value = "";
      navigateTab(cfg.tab);
    }
    return;
  }
  const domChip = e.target.closest("[data-domain]");
  if (domChip) {
    domainFilterSignal.set(domChip.dataset.domain);
    return;
  }
  const typeChip = e.target.closest("[data-type]");
  if (typeChip) {
    typeFilterSignal.set(typeChip.dataset.type);
    return;
  }
  const openCard = e.target.closest("[data-open-item]");
  if (openCard) {
    trackEvent("reader_open", { item_id: openCard.dataset.openItem, source: "card" });
    openReader(openCard.dataset.openItem, itemsSignal(), domainsSignal());
    return;
  }
  const jumpSim = e.target.closest("[data-jump-sim]");
  if (jumpSim) {
    trackEvent("lab_open", { sim_id: jumpSim.dataset.jumpSim, source: "reader" });
    closeReader();
    navigateTab("labs");
    loadAndRenderLab(jumpSim.dataset.jumpSim);
    return;
  }
  const selectSim = e.target.closest("[data-select-sim]");
  if (selectSim) {
    trackEvent("lab_open", { sim_id: selectSim.dataset.selectSim, source: "sidebar" });
  }
  if (handleLabsAction(e)) return;

  const copyBtn = e.target.closest("[data-copy-code]");
  if (copyBtn) {
    const code = copyBtn.parentElement?.querySelector("code")?.textContent || "";
    navigator.clipboard?.writeText(code).then(() => {
      const orig = copyBtn.textContent;
      copyBtn.textContent = t("copied");
      setTimeout(() => (copyBtn.textContent = orig), 1400);
    });
    return;
  }
  if (e.target.closest("#reader-close") || e.target.id === "reader-modal") {
    closeReader();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeReader();
});

async function bootstrap() {
  const grid = document.getElementById("content-view");
  if (grid && activeTabSignal() !== "labs" && activeTabSignal() !== "atlas") {
    grid.innerHTML = `<div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div>`;
  }
  try {
    const [i18n, domains, items] = await measureAsync("hub_bootstrap", () =>
      Promise.all([getI18nConfig(), getDomains(), listItems()]),
    );
    i18nConfigSignal.set(i18n);
    domainsSignal.set(domains);
    itemsSignal.set(items);
    setBanner("");
    startPresenceAndStats({ lang: langSignal() });
  } catch (err) {
    console.error(err);
    setBanner(t("error_load"), true);
    if (grid) grid.innerHTML = "";
  }
}

bootstrap();
