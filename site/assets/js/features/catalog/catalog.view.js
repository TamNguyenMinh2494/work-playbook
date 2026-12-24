import { langSignal, i18nConfigSignal, getDomainLabel, getTypeLabel, t } from "../../core/i18n.js";
import { activeTabSignal } from "../../core/router.js";
import { escapeHtml } from "../../shared/markdown.js";
import { pickLocaleText } from "../../firebase-client.js";

const PLAYBOOK_TYPES = new Set(["framework", "method", "workflow", "artifact"]);

function formatSummary(text = "", maxLen = 200) {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  if (!clean || clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen);
  const lastSpace = sliced.lastIndexOf(" ");
  const cut = lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced;
  return cut.replace(/[,;:.\-\s]+$/, "") + "…";
}

function animateStaggerCards() {
  const cards = document.querySelectorAll("#content-view .card");
  if (!cards.length) return;
  cards.forEach((card, i) => {
    card.style.animationDelay = `${Math.min(i * 28, 280)}ms`;
    card.classList.remove("is-entering");
  });
  requestAnimationFrame(() => {
    cards.forEach((card) => card.classList.add("is-entering"));
  });
}

export function filterCatalogItems(items, { tab, domain, typeFilter, search }) {
  const lang = langSignal();
  const cfg = i18nConfigSignal();
  const q = (search || "").trim().toLowerCase();

  return items.filter((item) => {
    if (tab === "playbook" && !PLAYBOOK_TYPES.has(item.type)) return false;
    if (tab === "toolkits" && item.type !== "toolkit") return false;
    if (tab === "blog" && item.type !== "blog") return false;
    if (domain !== "all" && item.domain !== domain) return false;
    if (tab === "playbook" && typeFilter !== "all" && item.type !== typeFilter) return false;
    if (!q) return true;
    const title = pickLocaleText(item.titles, lang, cfg.fallbackOrder).toLowerCase();
    const summary = pickLocaleText(item.summaries, lang, cfg.fallbackOrder).toLowerCase();
    const tags = Array.isArray(item.tags) ? item.tags.join(" ").toLowerCase() : "";
    return title.includes(q) || summary.includes(q) || tags.includes(q) || (item.slug || "").includes(q);
  });
}

export function renderCatalogFilters(domains, { domain, typeFilter }) {
  const tab = activeTabSignal();
  const domainBox = document.getElementById("domain-filters");
  if (domainBox) {
    const allDomains = [{ id: "all", titles: { vi: t("all"), en: t("all") } }, ...domains];
    domainBox.innerHTML = allDomains
      .map((d) => {
        const label = d.id === "all" ? t("all") : getDomainLabel(d.id, d);
        return `<button type="button" class="chip ${domain === d.id ? "is-active" : ""}" data-domain="${escapeHtml(d.id)}">${escapeHtml(label)}</button>`;
      })
      .join("");
  }

  const typeBox = document.getElementById("type-filters");
  if (typeBox) {
    if (tab === "playbook") {
      const types = ["all", "framework", "method", "workflow", "artifact"];
      typeBox.classList.remove("is-hidden");
      typeBox.innerHTML = types
        .map(
          (tp) =>
            `<button type="button" class="chip ${typeFilter === tp ? "is-active" : ""}" data-type="${tp}">${escapeHtml(tp === "all" ? t("all") : getTypeLabel(tp))}</button>`,
        )
        .join("");
    } else {
      typeBox.classList.add("is-hidden");
      typeBox.innerHTML = "";
    }
  }
}

function renderCardHtml(item, domains) {
  const lang = langSignal();
  const cfg = i18nConfigSignal();
  const title = pickLocaleText(item.titles, lang, cfg.fallbackOrder) || item.slug;
  const rawSummary = pickLocaleText(item.summaries, lang, cfg.fallbackOrder);
  const summary = formatSummary(rawSummary);
  const statusBadge =
    item.status === "draft"
      ? `<span class="pill is-draft">draft</span>`
      : item.status === "emerging"
        ? `<span class="pill is-emerging">emerging</span>`
        : "";
  const domObj = domains.find((d) => d.id === item.domain);
  const rightMeta = item.period ? escapeHtml(item.period) : escapeHtml(getDomainLabel(item.domain, domObj));
  return `
    <button type="button" class="card" data-open-item="${escapeHtml(item.id)}">
      <div class="card__top">
        <span class="pill is-type">${escapeHtml(getTypeLabel(item.type))}</span>
        ${statusBadge}
      </div>
      <h3 class="card__title">${escapeHtml(title)}</h3>
      <p class="card__summary">${escapeHtml(summary)}</p>
      <div class="card__foot">
        <span>${rightMeta}</span>
        <span class="card__cta">${escapeHtml(t("open_read"))}</span>
      </div>
    </button>`;
}

export function renderCatalogGrid(items, domains, filters) {
  const grid = document.getElementById("content-view");
  if (!grid) return;
  const rows = filterCatalogItems(items, filters);
  if (filters.tab === "blog") {
    rows.sort((a, b) => String(b.publishedAt || b.updatedAt || "").localeCompare(String(a.publishedAt || a.updatedAt || "")));
  }

  if (!rows.length) {
    const titleKey =
      filters.tab === "toolkits"
        ? "empty_toolkits_title"
        : filters.tab === "blog"
          ? "empty_blog_title"
          : "empty_default_title";
    const descKey =
      filters.tab === "toolkits"
        ? "empty_toolkits_desc"
        : filters.tab === "blog"
          ? "empty_blog_desc"
          : "empty_default_desc";
    grid.className = "hub-grid";
    grid.innerHTML = `<div class="empty-state"><h3>${escapeHtml(t(titleKey))}</h3><p>${escapeHtml(t(descKey))}</p></div>`;
    return;
  }

  const shouldGroup = filters.tab === "playbook" && filters.domain === "all" && !(filters.search || "").trim();
  if (shouldGroup) {
    const domainOrder = domains.map((d) => d.id);
    const groups = new Map();
    for (const item of rows) {
      const key = item.domain || "other";
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item);
    }
    const sortedKeys = Array.from(groups.keys()).sort((a, b) => {
      const ia = domainOrder.indexOf(a);
      const ib = domainOrder.indexOf(b);
      return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
    });
    grid.className = "hub-sections";
    grid.innerHTML = sortedKeys
      .map((domId) => {
        const list = groups.get(domId).sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
        const domObj = domains.find((d) => d.id === domId);
        return `
          <div class="domain-section">
            <div class="domain-section__head">
              <h2 class="domain-section__title">${escapeHtml(getDomainLabel(domId, domObj))}</h2>
              <span class="domain-section__count">${list.length} ${escapeHtml(t("items_count"))}</span>
            </div>
            <div class="domain-section__grid">${list.map((it) => renderCardHtml(it, domains)).join("")}</div>
          </div>`;
      })
      .join("");
    animateStaggerCards();
    return;
  }

  grid.className = "hub-grid";
  grid.innerHTML = rows.map((it) => renderCardHtml(it, domains)).join("");
  animateStaggerCards();
}
