import { langSignal, i18nConfigSignal, getDomainLabel, getTypeLabel, t } from "../../core/i18n.js";
import { escapeHtml, markdownToHtml } from "../../shared/markdown.js";
import { getItemLocale, pickLocaleText } from "../../firebase-client.js";
import { getSimLabel } from "../labs/labs.catalog.js";

export function closeReader() {
  document.getElementById("reader-modal")?.classList.add("is-hidden");
  document.body.style.overflow = "";
}

export async function openReader(itemId, items, domains) {
  const modal = document.getElementById("reader-modal");
  const titleEl = document.getElementById("reader-title");
  const metaEl = document.getElementById("reader-meta");
  const contentEl = document.getElementById("reader-content");
  const fbEl = document.getElementById("reader-fallback");
  const simSlot = document.getElementById("reader-sim-slot");
  if (!modal || !titleEl || !contentEl) return;

  const item = items.find((x) => x.id === itemId);
  if (!item) return;

  const lang = langSignal();
  const cfg = i18nConfigSignal();
  modal.classList.remove("is-hidden");
  document.body.style.overflow = "hidden";
  titleEl.textContent = pickLocaleText(item.titles, lang, cfg.fallbackOrder);
  if (metaEl) {
    const domObj = domains.find((d) => d.id === item.domain);
    metaEl.innerHTML = `<span class="hub-badge">${escapeHtml(getTypeLabel(item.type))}</span> <span class="hub-domain-tag">${escapeHtml(getDomainLabel(item.domain, domObj))}</span>`;
  }
  contentEl.innerHTML = `<p>${escapeHtml(t("loading"))}</p>`;
  fbEl?.classList.add("is-hidden");
  simSlot?.classList.add("is-hidden");

  try {
    const doc = await getItemLocale(item.id, lang, cfg.fallbackOrder);
    if (doc?.title) titleEl.textContent = doc.title;
    if (doc?.isFallback && fbEl) {
      fbEl.textContent = `${t("fallback_note")} ${(doc.locale || "en").toUpperCase()}.`;
      fbEl.classList.remove("is-hidden");
    }
    if (simSlot && Array.isArray(item.simIds) && item.simIds.length) {
      simSlot.innerHTML = `<span>${escapeHtml(t("sim_linked"))}</span> ${item.simIds
        .map(
          (sid) =>
            `<button type="button" class="btn-accent btn-sm" data-jump-sim="${escapeHtml(sid)}">${escapeHtml(getSimLabel(sid, lang))} →</button>`,
        )
        .join(" ")}`;
      simSlot.classList.remove("is-hidden");
    }
    contentEl.innerHTML = markdownToHtml(doc?.body || doc?.content || "");
  } catch {
    contentEl.textContent = t("error_load");
  }
}
