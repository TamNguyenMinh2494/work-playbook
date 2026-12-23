import { langSignal, i18nConfigSignal, getDomainLabel, getTypeLabel, t } from "../../core/i18n.js";
import { getRelatedItems } from "../../core/algo-engine.js";
import { escapeHtml, markdownToHtml } from "../../shared/markdown.js";
import { getItemLocale, pickLocaleText } from "../../firebase-client.js";
import { KNOWN_SIM_IDS, getSimLabel } from "../labs/labs.catalog.js";

export function closeReader() {
  document.getElementById("reader-modal")?.classList.add("is-hidden");
  document.body.style.overflow = "";
}

function renderRelatedHtml(item, items, domains, lang, fallbackOrder) {
  const related = getRelatedItems(item, items, 4);
  if (!related.length) return "";
  const heading = lang === "en" ? "Related reading" : "Bài liên quan";
  const cards = related
    .map((rel) => {
      const rTitle = pickLocaleText(rel.titles, lang, fallbackOrder) || rel.slug;
      const rDom = rel.domain ? getDomainLabel(rel.domain, domains.find((d) => d.id === rel.domain)) : "";
      return `<button type="button" class="pill" data-open-item="${escapeHtml(rel.id)}" style="display:inline-flex;align-items:center;gap:6px;padding:8px 12px;margin:0 8px 8px 0;cursor:pointer;text-align:left;border-radius:10px;">
        <strong>${escapeHtml(rTitle)}</strong>${rDom ? `<span style="opacity:.65;font-size:.85em;">· ${escapeHtml(rDom)}</span>` : ""}
      </button>`;
    })
    .join("");
  return `<section class="reader-related" style="margin-top:28px;padding-top:18px;border-top:1px solid var(--border, rgba(128,128,128,.2));">
    <h3 style="margin:0 0 12px;font-size:0.95rem;opacity:.85;">${escapeHtml(heading)}</h3>
    <div>${cards}</div>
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
