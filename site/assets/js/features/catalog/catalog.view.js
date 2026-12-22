import { langSignal, i18nConfigSignal, getDomainLabel, getTypeLabel, t } from "../../core/i18n.js";
import { activeTabSignal } from "../../core/router.js";
import { escapeHtml } from "../../shared/markdown.js";
import { pickLocaleText } from "../../firebase-client.js";

const PLAYBOOK_TYPES = new Set(["framework", "method", "workflow", "artifact"]);

function formatSummary(text = "", maxLen = 200) {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  return clean.length > maxLen ? `${clean.slice(0, maxLen).trim()}…` : clean;
}

function animateStaggerCards() {
  const cards = document.querySelectorAll("#content-view .hub-card");
  cards.forEach((card, i) => {
    card.style.animationDelay = `${Math.min(i * 28, 280)}ms`;
    card.classList.remove("hub-card-enter");
    void card.offsetWidth;
    card.classList.add("hub-card-enter");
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
    const tags = (item.tags || []).join(" ").toLowerCase();
    return title.includes(q) || summary.includes(q) || tags.includes(q) || item.slug.includes(q);
  });
}

export function renderCatalogFilters(domains, { domain, typeFilter }) {
  const tab = activeTabSignal();
  const domBox = document.getElementById("domain-filters");
  const typeBox = document.getElementById("type-filters");

  if (domBox) {
    domBox.innerHTML = [
      `<button type="button" class="filter-chip ${domain === "all" ? "is-active" : ""}" data-domain="all">${escapeHtml(t("all"))}</button>`,
      ...domains.map(
        (d) =>
          `<button type="button" class="filter-chip ${domain === d.id ? "is-active" : ""}" data-domain="${escapeHtml(d.id)}">${escapeHtml(getDomainLabel(d.id, d))}</button>`,
      ),
    ].join("");
  }

  if (typeBox) {
    if (tab !== "playbook") {
      typeBox.innerHTML = "";
    } else {
      const types = ["all", "framework", "method", "workflow", "artifact"];
      typeBox.innerHTML = types
        .map(
          (tp) =>
            `<button type="button" class="sub-chip ${typeFilter === tp ? "is-active" : ""}" data-type="${tp}">${escapeHtml(tp === "all" ? t("all") : getTypeLabel(tp))}</button>`,
        )
        .join("");
    }
  }
}

export function renderCatalogGrid(items, domains, filters) {
  const grid = document.getElementById("content-view");
  if (!grid) return;
  const lang = langSignal();
  const cfg = i18nConfigSignal();
  const list = filterCatalogItems(items, filters);

  if (!list.length) {
    const emptyTitle =
      filters.tab === "toolkits"
        ? t("empty_toolkits_title")
        : filters.tab === "blog"
          ? t("empty_blog_title")
          : t("empty_default_title");
    const emptyDesc =
      filters.tab === "toolkits"
        ? t("empty_toolkits_desc")
        : filters.tab === "blog"
          ? t("empty_blog_desc")
          : t("empty_default_desc");
    grid.innerHTML = `<div class="hub-empty"><h3>${escapeHtml(emptyTitle)}</h3><p>${escapeHtml(emptyDesc)}</p></div>`;
    return;
  }

  grid.innerHTML = list
    .map((item) => {
      const title = pickLocaleText(item.titles, lang, cfg.fallbackOrder);
      const summary = formatSummary(pickLocaleText(item.summaries, lang, cfg.fallbackOrder));
      const domObj = domains.find((d) => d.id === item.domain);
      const domLabel = getDomainLabel(item.domain, domObj);
      const tags = (item.tags || []).slice(0, 3);
      return `
        <article class="hub-card" data-open-item="${escapeHtml(item.id)}" tabindex="0" role="button">
          <div class="hub-card__meta">
            <span class="hub-badge">${escapeHtml(getTypeLabel(item.type))}</span>
            <span class="hub-domain-tag">${escapeHtml(domLabel)}</span>
          </div>
          <h3 class="hub-card__title">${escapeHtml(title)}</h3>
          <p class="hub-card__summary">${escapeHtml(summary)}</p>
          <div class="hub-card__foot">
            <div class="hub-tags">${tags.map((tg) => `<span class="hub-tag">#${escapeHtml(tg)}</span>`).join("")}</div>
            <span class="hub-card__cta">${escapeHtml(t("open_read"))} →</span>
          </div>
        </article>`;
    })
    .join("");

  animateStaggerCards();
}
