import { FAMILIES, METHODS } from "../data/methods.js";
import { state, t } from "./store.js";
import { $, escapeHtml } from "./dom.js";

const PILL_BASE =
  "px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition cursor-pointer";
const PILL_ACTIVE = `${PILL_BASE} bg-[#1d1d1f] text-white`;
const PILL_IDLE = `${PILL_BASE} bg-white text-[#6e6e73] hover:text-[#1d1d1f] border border-black/[0.08]`;

export function renderFamilyPills() {
  const el = $("#family-pills");
  if (!el) return;

  const isVi = state.lang === "vi";
  const allBtn = `<button type="button" data-family="all" class="${state.selectedFamily === "all" ? PILL_ACTIVE : PILL_IDLE}">${escapeHtml(t("all_families"))}</button>`;
  const rest = Object.entries(FAMILIES)
    .map(([key, fam]) => {
      const active = state.selectedFamily === key;
      const label = escapeHtml(isVi ? fam.labelVi : fam.labelEn);
      return `<button type="button" data-family="${escapeHtml(key)}" class="${active ? PILL_ACTIVE : PILL_IDLE}">${label}</button>`;
    })
    .join("");

  el.innerHTML = allBtn + rest;
}

export function renderCatalog() {
  const grid = $("#catalog-grid");
  if (!grid) return;

  const isVi = state.lang === "vi";
  const q = state.searchQuery.trim().toLowerCase();
  const list = METHODS.filter((m) => {
    if (state.selectedFamily !== "all" && m.family !== state.selectedFamily) {
      return false;
    }
    if (!q) return true;
    const hay =
      `${m.name} ${m.period} ${m.painVi} ${m.painEn} ${m.ideaVi} ${m.ideaEn}`.toLowerCase();
    return hay.includes(q);
  });

  if (!list.length) {
    grid.innerHTML = `<div class="sm:col-span-2 lg:col-span-3 text-center py-10 text-[14px] text-[#6e6e73] bg-white rounded-2xl border border-black/[0.05]">${escapeHtml(t("empty_catalog"))}</div>`;
    return;
  }

  grid.innerHTML = list
    .map((m) => {
      const fam = FAMILIES[m.family];
      const famLabel = escapeHtml(isVi ? fam.labelVi : fam.labelEn);
      return `
        <button type="button" data-open-method="${m.order}" class="bento-card text-left bg-white rounded-[22px] p-5 border border-black/[0.04] shadow-sm flex flex-col justify-between cursor-pointer">
          <div>
            <div class="flex items-center justify-between gap-2 mb-2.5">
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold" style="background:${fam.bg}; color:${fam.color}">${famLabel}</span>
              <span class="text-[11px] font-semibold text-[#6e6e73] tabular-nums">#${m.order} &middot; ${escapeHtml(m.period)}</span>
            </div>
            <h3 class="text-[17px] font-extrabold text-[#1d1d1f]">${escapeHtml(m.name)}</h3>
            <p class="text-[12.5px] text-[#6e6e73] mt-2 leading-relaxed">${escapeHtml(isVi ? m.ideaVi : m.ideaEn)}</p>
          </div>
          <div class="mt-4 pt-3 border-t border-black/[0.05] text-[12px] font-semibold text-[#0071e3]">
            ${escapeHtml(t("open_sections"))}
          </div>
        </button>`;
    })
    .join("");
}
