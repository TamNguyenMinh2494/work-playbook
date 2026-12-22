import { langSignal, i18nConfigSignal, getDomainLabel, getTypeLabel, t } from "../core/i18n.js";
import { escapeHtml } from "./markdown.js";
import { pickLocaleText } from "../firebase-client.js";
import { KNOWN_SIM_IDS, getSimLabel } from "../features/labs/labs.catalog.js";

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

    const matchedItems = items
      .filter((it) => {
        if (!q) return true;
        const title = pickLocaleText(it.titles, lang, cfg.fallbackOrder).toLowerCase();
        const tags = (it.tags || []).join(" ").toLowerCase();
        return title.includes(q) || tags.includes(q) || it.slug.includes(q);
      })
      .slice(0, 8)
      .map((it) => {
        const domObj = domains.find((d) => d.id === it.domain);
        return {
          kind: "item",
          id: it.id,
          label: pickLocaleText(it.titles, lang, cfg.fallbackOrder),
          meta: `${getTypeLabel(it.type)} · ${getDomainLabel(it.domain, domObj)}`,
        };
      });

    const matchedLabs = KNOWN_SIM_IDS.filter(
      (id) => !q || getSimLabel(id, lang).toLowerCase().includes(q) || id.toLowerCase().includes(q),
    )
      .slice(0, 6)
      .map((id) => ({
        kind: "lab",
        id,
        label: getSimLabel(id, lang),
        meta: "Lab",
      }));

    rows = [...matchedItems, ...matchedLabs];
    activeIdx = Math.min(activeIdx, Math.max(0, rows.length - 1));

    if (!rows.length) {
      resultsEl.innerHTML = `<div class="cmdk-empty">${escapeHtml(t("cmdk_empty"))}</div>`;
      return;
    }

    let html = "";
    if (matchedItems.length) {
      html += `<div class="cmdk-group">${escapeHtml(t("cmdk_group_items"))}</div>`;
      html += matchedItems
        .map(
          (r, i) =>
            `<button type="button" class="cmdk-row ${i === activeIdx ? "is-active" : ""}" data-cmdk-idx="${i}">
              <span class="cmdk-row__title">${escapeHtml(r.label)}</span>
              <span class="cmdk-row__meta">${escapeHtml(r.meta)}</span>
            </button>`,
        )
        .join("");
    }
    if (matchedLabs.length) {
      html += `<div class="cmdk-group">${escapeHtml(t("cmdk_group_labs"))}</div>`;
      html += matchedLabs
        .map((r, j) => {
          const idx = matchedItems.length + j;
          return `<button type="button" class="cmdk-row ${idx === activeIdx ? "is-active" : ""}" data-cmdk-idx="${idx}">
            <span class="cmdk-row__title">${escapeHtml(r.label)}</span>
            <span class="cmdk-row__meta">${escapeHtml(r.meta)}</span>
          </button>`;
        })
        .join("");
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
