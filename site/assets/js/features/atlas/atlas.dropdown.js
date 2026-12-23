/**
 * Reusable custom searchable dropdown with color dots for Atlas Compare modal.
 */
import { escapeHtml } from "../../shared/markdown.js";
import { domainColor, shortTitle } from "./atlas.layout.js";

const CHECK_SVG = '<svg class="atlas-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
const SWAP_SVG = '<svg class="atlas-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg>';

/** Allows only safe hex color tokens for inline style attributes. */
function safeColor(val) {
  const s = String(val || "").trim();
  return /^#[0-9a-fA-F]{3,8}$/.test(s) ? s : "var(--accent)";
}

/**
 * Renders a custom searchable dropdown HTML block.
 * @param {{ side: string, specs: any[], selectedId: string, otherId: string, lang: string }} opts
 */
export function renderAtlasDropdown({ side, specs, selectedId, otherId, lang }) {
  const selected = specs.find((s) => s.id === selectedId) || specs[0];
  const ph = lang === "vi" ? "Lọc nhanh lĩnh vực..." : "Filter domains...";
  const safeSide = escapeHtml(side);
  const safePh = escapeHtml(ph);
  return `
    <div class="atlas-dd-wrap" data-atlas-dd="${safeSide}">
      <button class="atlas-dd-trigger" type="button" aria-haspopup="listbox">
        <span class="atlas-dd-trigger-left">
          <span class="atlas-dd-dot" style="background:${safeColor(domainColor(specs, selected.id))};"></span>
          <span class="atlas-dd-label">${escapeHtml(shortTitle(selected, lang))}</span>
        </span>
        <span class="atlas-dd-chev" aria-hidden="true">▾</span>
      </button>
      <div class="atlas-dd-menu" role="listbox">
        <input class="atlas-dd-search" type="search" aria-label="${safePh}" placeholder="${safePh}" />
        <div class="atlas-dd-list">
          ${specs
            .map((s) => {
              const label = shortTitle(s, lang);
              const searchKey = `${label} ${s.title.en} ${s.title.vi}`.toLowerCase();
              const isSel = s.id === selected.id;
              return `
                <button
                  class="atlas-dd-opt ${isSel ? "is-selected" : ""}"
                  type="button"
                  data-atlas-dd-val="${escapeHtml(s.id)}"
                  data-atlas-dd-search="${escapeHtml(searchKey)}"
                >
                  <span class="atlas-dd-opt-left">
                    <span class="atlas-dd-dot" style="background:${safeColor(domainColor(specs, s.id))};"></span>
                    <span class="atlas-dd-opt-name">${escapeHtml(label)}</span>
                  </span>
                  ${
                    isSel
                      ? `<span class="atlas-dd-check" aria-hidden="true">${CHECK_SVG}</span>`
                      : s.id === otherId
                      ? `<span class="atlas-dd-other" aria-hidden="true">${SWAP_SVG}</span>`
                      : ""
                  }
                </button>
              `;
            })
            .join("")}
        </div>
      </div>
    </div>
  `;
}

/**
 * Wires open/close/filter/select behavior on dropdowns inside a container element.
 * @param {HTMLElement} container
 * @param {(side: string, value: string) => void} onSelect
 */
export function wireAtlasDropdowns(container, onSelect) {
  const allWraps = container.querySelectorAll(".atlas-dd-wrap");
  allWraps.forEach((wrap) => {
    const side = wrap.getAttribute("data-atlas-dd") || "A";
    const trigger = wrap.querySelector(".atlas-dd-trigger");
    const search = /** @type {HTMLInputElement | null} */ (wrap.querySelector(".atlas-dd-search"));
    const opts = wrap.querySelectorAll(".atlas-dd-opt");

    trigger?.addEventListener("click", (e) => {
      e.stopPropagation();
      const wasOpen = wrap.classList.contains("is-open");
      allWraps.forEach((w) => w.classList.remove("is-open"));
      if (!wasOpen) {
        wrap.classList.add("is-open");
        setTimeout(() => search?.focus(), 20);
      }
    });

    search?.addEventListener("input", () => {
      const q = search.value.trim().toLowerCase();
      opts.forEach((opt) => {
        const key = opt.getAttribute("data-atlas-dd-search") || "";
        /** @type {HTMLElement} */ (opt).style.display = !q || key.includes(q) ? "flex" : "none";
      });
    });

    search?.addEventListener("keydown", (e) => {
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === "Escape") {
        e.stopPropagation();
        wrap.classList.remove("is-open");
        /** @type {HTMLElement | null} */ (trigger)?.focus();
      }
    });

    opts.forEach((opt) => {
      opt.addEventListener("click", () => {
        const val = opt.getAttribute("data-atlas-dd-val");
        if (val) onSelect(side, val);
      });
    });
  });

  container.addEventListener("click", (e) => {
    if (!e.target.closest?.(".atlas-dd-wrap")) {
      allWraps.forEach((w) => w.classList.remove("is-open"));
    }
  });
}
