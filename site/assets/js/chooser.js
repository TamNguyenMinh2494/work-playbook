import { FAMILIES, METHODS } from "../data/methods.js";
import { state, t } from "./store.js";
import { $, $$, escapeHtml } from "./dom.js";

const Q_BTN_BASE =
  "q-btn px-3 py-2.5 rounded-xl text-[12px] font-semibold border transition cursor-pointer";
const Q_BTN_ACTIVE = `${Q_BTN_BASE} border-[#0071e3] bg-[#0071e3] text-white`;
const Q_BTN_IDLE = `${Q_BTN_BASE} border-black/[0.08] bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed]`;

export function scoreMethods(chooser) {
  return METHODS.map((m) => {
    let score = 0;
    if (m.match.clarity.includes(chooser.clarity)) score += 3;
    if (m.match.risk.includes(chooser.risk)) score += 2;
    if (m.match.pace.includes(chooser.pace)) score += 2;
    if (chooser.risk === "high" && m.slug === "v-model") score += 1;
    if (chooser.pace === "continuous" && m.slug === "kanban") score += 1;
    return { m, score };
  })
    .sort((a, b) => b.score - a.score || a.m.order - b.m.order)
    .slice(0, 3);
}

export function renderChooser() {
  $$(".q-btn").forEach((btn) => {
    const active = state.chooser[btn.dataset.q] === btn.dataset.val;
    btn.className = active ? Q_BTN_ACTIVE : Q_BTN_IDLE;
  });

  const grid = $("#recommendations-grid");
  if (!grid) return;

  const isVi = state.lang === "vi";
  grid.innerHTML = scoreMethods(state.chooser)
    .map(({ m }, idx) => {
      const fam = FAMILIES[m.family];
      const famLabel = escapeHtml(isVi ? fam.labelVi : fam.labelEn);
      const idea = escapeHtml(isVi ? m.ideaVi : m.ideaEn);
      return `
        <button type="button" data-open-method="${m.order}" class="bento-card text-left bg-white rounded-[24px] p-5 border border-black/[0.04] shadow-sm flex flex-col justify-between cursor-pointer">
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold" style="background:${fam.bg}; color:${fam.color}">${famLabel}</span>
              <span class="text-[11px] font-semibold text-[#6e6e73] tabular-nums">#${idx + 1} &middot; ${escapeHtml(m.period)}</span>
            </div>
            <h3 class="text-[18px] font-extrabold text-[#1d1d1f] tracking-tight">${escapeHtml(m.name)}</h3>
            <p class="text-[12.5px] text-[#6e6e73] mt-2 leading-relaxed">${idea}</p>
          </div>
          <div class="mt-4 pt-3 border-t border-black/[0.05] text-[12px] font-semibold text-[#0071e3]">
            ${escapeHtml(t("open_sections"))}
          </div>
        </button>`;
    })
    .join("");
}
