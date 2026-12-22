/**
 * Work Playbook Hub — Application Bootstrap (Angular-style standalone module layout).
 */
import { signal, effect } from "./core/signals.js";
import { initTheme } from "./core/theme.js";
import { initI18n, langSignal, i18nConfigSignal, t } from "./core/i18n.js";
import { activeTabSignal, navigateTab, initHashRouter } from "./core/router.js";
import { mountAppHeader } from "./shared/header.js";
import { initCmdk } from "./shared/cmdk.js";
import { getI18nConfig, getDomains, listItems } from "./firebase-client.js";
import { renderCatalogFilters, renderCatalogGrid } from "./features/catalog/catalog.view.js";
import { openReader, closeReader } from "./features/catalog/reader.modal.js";
import { loadAndRenderLab, stopSimTimer, handleLabsAction, getActiveSimId } from "./features/labs/labs.view.js";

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

initTheme();
initI18n();
initHashRouter();

const cmdk = initCmdk({
  getItems: () => itemsSignal(),
  getDomains: () => domainsSignal(),
  onOpenItem: (id) => openReader(id, itemsSignal(), domainsSignal()),
  onOpenLab: (simId) => {
    navigateTab("labs");
    loadAndRenderLab(simId);
  },
});

mountAppHeader({
  mountEl: document.getElementById("wp-header"),
  mode: "hub",
  activeTabSignal,
  onTabSelect: (tab) => {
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

  const toolbar = document.getElementById("toolbar");
  const typeBox = document.getElementById("type-filters");
  const contentView = document.getElementById("content-view");
  const labsView = document.getElementById("labs-view");

  if (tab === "labs") {
    toolbar?.classList.add("is-hidden");
    typeBox?.classList.add("is-hidden");
    contentView?.classList.add("is-hidden");
    labsView?.classList.remove("is-hidden");
    loadAndRenderLab(getActiveSimId());
    return;
  }

  stopSimTimer();
  toolbar?.classList.remove("is-hidden");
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
      if (target) openReader(target.id, itemsSignal(), domainsSignal());
      return;
    }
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
    openReader(openCard.dataset.openItem, itemsSignal(), domainsSignal());
    return;
  }
  const jumpSim = e.target.closest("[data-jump-sim]");
  if (jumpSim) {
    closeReader();
    navigateTab("labs");
    loadAndRenderLab(jumpSim.dataset.jumpSim);
    return;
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
  if (grid && activeTabSignal() !== "labs") {
    grid.innerHTML = `<div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div>`;
  }
  try {
    const [i18n, domains, items] = await Promise.all([getI18nConfig(), getDomains(), listItems()]);
    i18nConfigSignal.set(i18n);
    domainsSignal.set(domains);
    itemsSignal.set(items);
    setBanner("");
  } catch (err) {
    console.error(err);
    setBanner(t("error_load"), true);
    if (grid) grid.innerHTML = "";
  }
}

bootstrap();
