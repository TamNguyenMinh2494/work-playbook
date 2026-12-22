import { langSignal, i18nConfigSignal, getDomainLabel, t } from "../core/i18n.js";
import { escapeHtml } from "./markdown.js";
import { pickLocaleText } from "../firebase-client.js";
import {
  INTERACTIVE_LAB_IDS,
  CORE_SIM_IDS,
  SDLC_SIM_IDS,
  SIM_META,
  getSimLabel,
} from "../features/labs/labs.catalog.js";

export function initCmdk(ctx) {
  let activeIdx = 0;
  let rows = [];

  const modal = document.getElementById("cmdk-modal");
  const input = document.getElementById("cmdk-input");
  const resultsEl = document.getElementById("cmdk-results");
  if (!modal || !input || !resultsEl) return { open: () => {}, close: () => {} };

  function close() {
    modal.classList.add("is-hidden");
  }

  function render(query = "") {
    const lang = langSignal();
    const cfg = i18nConfigSignal();
    const q = query.trim().toLowerCase();
    const items = ctx.getItems();
    const domains = ctx.getDomains();

    const labMatches = [...INTERACTIVE_LAB_IDS, ...CORE_SIM_IDS, ...SDLC_SIM_IDS]
      .map((id) => ({
        kind: "lab",
        id,
        title: getSimLabel(id, lang),
        sub: SIM_META[id]?.period || "Lab",
      }))
      .filter((r) => !q || r.title.toLowerCase().includes(q) || r.id.toLowerCase().includes(q) || r.sub.toLowerCase().includes(q))
      .slice(0, q ? 12 : 6);

    const itemMatches = (items || [])
      .map((it) => ({
        kind: "item",
        id: it.id,
        title: pickLocaleText(it.titles, lang, cfg.fallbackOrder) || it.slug,
        sub: getDomainLabel(it.domain, domains?.find((d) => d.id === it.domain)),
        raw: it,
      }))
      .filter((r) => !q || r.title.toLowerCase().includes(q) || r.sub.toLowerCase().includes(q) || (r.raw.slug || "").toLowerCase().includes(q))
      .slice(0, q ? 12 : 6);

    rows = [...labMatches, ...itemMatches];
    if (!rows.length) {
      resultsEl.innerHTML = `<div class="cmdk-empty">${escapeHtml(t("cmdk_empty"))}</div>`;
      return;
    }
    activeIdx = Math.min(activeIdx, Math.max(0, rows.length - 1));

    const renderRow = (r, flatIdx) => `
      <button type="button" class="cmdk-row ${flatIdx === activeIdx ? "is-active" : ""}" data-cmdk-idx="${flatIdx}" role="option">
        <span class="cmdk-badge ${r.kind === "lab" ? "is-lab" : ""}">${r.kind === "lab" ? "Lab" : "Doc"}</span>
        <span class="cmdk-row__title">${escapeHtml(r.title)}</span>
        <span class="cmdk-row__sub">${escapeHtml(r.sub)}</span>
      </button>`;

    let html = "";
    if (labMatches.length) {
      html += `<div class="cmdk-group">${escapeHtml(t("cmdk_group_labs"))}</div>`;
      html += labMatches.map((r, i) => renderRow(r, i)).join("");
    }
    if (itemMatches.length) {
      html += `<div class="cmdk-group">${escapeHtml(t("cmdk_group_items"))}</div>`;
      html += itemMatches.map((r, i) => renderRow(r, labMatches.length + i)).join("");
    }
    resultsEl.innerHTML = html;
  }

  function select(row) {
    if (!row) return;
    close();
    if (row.kind === "item") ctx.onOpenItem(row.id);
    else ctx.onOpenLab(row.id);
  }

  function open() {
    modal.classList.remove("is-hidden");
    input.placeholder = t("cmdk_input_ph");
    input.value = "";
    activeIdx = 0;
    render("");
    setTimeout(() => input.focus(), 10);
  }

  input.addEventListener("input", () => {
    activeIdx = 0;
    render(input.value);
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
    const rowBtn = e.target.closest("[data-cmdk-idx]");
    if (rowBtn) select(rows[Number(rowBtn.getAttribute("data-cmdk-idx"))]);
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      open();
      return;
    }
    if (modal.classList.contains("is-hidden")) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      activeIdx = Math.min(rows.length - 1, activeIdx + 1);
      render(input.value);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      activeIdx = Math.max(0, activeIdx - 1);
      render(input.value);
    } else if (e.key === "Enter") {
      e.preventDefault();
      select(rows[activeIdx]);
    }
  });

  return { open, close };
}
