import { langSignal, i18nConfigSignal, getDomainLabel, getTypeLabel, t } from "../../core/i18n.js";
import { getRelatedItems } from "../../core/algo-engine.js";
import { escapeHtml, markdownToHtml } from "../../shared/markdown.js";
import { getItemLocale, pickLocaleText } from "../../firebase-client.js";
import { KNOWN_SIM_IDS, getSimLabel } from "../labs/labs.catalog.js";

const RELATED_STYLE_ID = "wp-reader-related-css";

/** Inject semantic CSS using Hub tokens once (zero inline style clutter). */
function ensureRelatedStyles() {
  if (typeof document === "undefined" || document.getElementById(RELATED_STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = RELATED_STYLE_ID;
  style.textContent = `
.reader-related {
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid var(--border);
}
.reader-related__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 12px;
}
.reader-related__heading {
  margin: 0;
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--text);
  letter-spacing: -0.01em;
}
.reader-related__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
@media (max-width: 640px) {
  .reader-related__grid {
    grid-template-columns: 1fr;
  }
}
.reader-related__card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  width: 100%;
  padding: 14px 16px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--bg);
  color: var(--text);
  text-align: left;
  font: inherit;
  cursor: pointer;
  transition: border-color 150ms ease, background-color 150ms ease;
}
.reader-related__card:hover {
  border-color: var(--accent-border);
  background: var(--surface-alt);
}
.reader-related__card:focus-visible {
  outline: 2px solid var(--accent-strong);
  outline-offset: 2px;
  border-color: var(--accent-border);
}
.reader-related__meta {
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.4;
  color: var(--muted);
}
.reader-related__title {
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.45;
  color: var(--text);
  overflow-wrap: anywhere;
}
.reader-related__card:hover .reader-related__title {
  color: var(--accent-strong);
}
@media (prefers-reduced-motion: reduce) {
  .reader-related__card {
    transition: none;
  }
}
`;
  document.head.appendChild(style);
}

export function closeReader() {
  document.getElementById("reader-modal")?.classList.add("is-hidden");
  document.body.style.overflow = "";
}

function renderRelatedHtml(item, items, domains, lang, fallbackOrder) {
  const related = getRelatedItems(item, items, 4);
  if (!related.length) return "";
  ensureRelatedStyles();

  const heading = lang === "en" ? "Related reading" : "Bài liên quan";
  const cards = related
    .map((rel) => {
      const rTitle = pickLocaleText(rel.titles, lang, fallbackOrder) || rel.slug;
      const rType = rel.type ? getTypeLabel(rel.type) : "";
      const rDom = rel.domain ? getDomainLabel(rel.domain, domains.find((d) => d.id === rel.domain)) : "";
      const meta = [rType, rDom].filter(Boolean).join(" · ");
      return `<button type="button" class="reader-related__card" data-open-item="${escapeHtml(rel.id)}">
        ${meta ? `<span class="reader-related__meta">${escapeHtml(meta)}</span>` : ""}
        <span class="reader-related__title">${escapeHtml(rTitle)}</span>
      </button>`;
    })
    .join("");

  return `<section class="reader-related" aria-label="${escapeHtml(heading)}">
    <div class="reader-related__head">
      <h3 class="reader-related__heading">${escapeHtml(heading)}</h3>
    </div>
    <div class="reader-related__grid">${cards}</div>
  </section>`;
}

export async function openReader(itemId, items, domains) {
  const item = items.find((x) => x.id === itemId);
  if (!item) return;

  const modal = document.getElementById("reader-modal");
  const titleEl = document.getElementById("reader-title");
  const metaEl = document.getElementById("reader-meta");
  const contentEl = document.getElementById("reader-content");
  const fbEl = document.getElementById("reader-fallback");
  const simSlot = document.getElementById("reader-sim-slot");
  if (!modal || !titleEl || !contentEl) return;

  const lang = langSignal();
  const cfg = i18nConfigSignal();
  modal.classList.remove("is-hidden");
  document.body.style.overflow = "hidden";

  const title = pickLocaleText(item.titles, lang, cfg.fallbackOrder) || item.slug;
  titleEl.textContent = title;
  if (metaEl) {
    metaEl.innerHTML = [
      `<span class="pill is-type">${escapeHtml(getTypeLabel(item.type))}</span>`,
      item.domain ? `<span class="pill">${escapeHtml(getDomainLabel(item.domain, domains.find((d) => d.id === item.domain)))}</span>` : "",
      item.period ? `<span class="pill">${escapeHtml(item.period)}</span>` : "",
      item.status === "draft" ? `<span class="pill is-draft">draft</span>` : "",
      item.status === "emerging" ? `<span class="pill is-emerging">emerging</span>` : "",
    ].join("");
  }

  const linkedSim = KNOWN_SIM_IDS.includes(item.slug)
    ? item.slug
    : Array.isArray(item.simIds) && item.simIds[0]
      ? item.simIds[0]
      : null;

  if (simSlot) {
    if (linkedSim) {
      simSlot.classList.remove("is-hidden");
      simSlot.innerHTML = `<span>${escapeHtml(t("sim_linked"))} <strong>${escapeHtml(getSimLabel(linkedSim, lang))}</strong></span>
        <button type="button" class="btn btn-primary" data-jump-sim="${escapeHtml(linkedSim)}">${escapeHtml(t("open_sim"))}</button>`;
    } else {
      simSlot.classList.add("is-hidden");
      simSlot.innerHTML = "";
    }
  }

  fbEl?.classList.add("is-hidden");
  contentEl.innerHTML = `<p>${escapeHtml(t("loading"))}</p>`;

  try {
    const loc = await getItemLocale(itemId, lang);
    if (!loc) {
      contentEl.innerHTML = `<p>${escapeHtml(t("empty_default_title"))}</p>`;
      return;
    }
    if (loc.isFallback && fbEl) {
      fbEl.classList.remove("is-hidden");
      fbEl.textContent = `${t("fallback_note")} ${String(loc.lang || "").toUpperCase()}.`;
    }
    const bodyMd = (loc.markdown || loc.body || loc.content || "").replace(/^\s*#\s+[^\n]+\n+/, "");
    contentEl.innerHTML = markdownToHtml(bodyMd) + renderRelatedHtml(item, items, domains, lang, cfg.fallbackOrder);
  } catch {
    contentEl.innerHTML = `<p>${escapeHtml(t("error_load"))}</p>`;
  }
}
