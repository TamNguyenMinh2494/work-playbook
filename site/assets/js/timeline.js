import { ERAS, FAMILIES, METHODS } from "../data/methods.js";
import { state, t } from "./store.js";
import { $, escapeHtml } from "./dom.js";

export function renderTimeline() {
  const container = $("#timeline-container");
  if (!container) return;

  const isVi = state.lang === "vi";
  container.innerHTML = ERAS.map((era) => {
    const items = era.ids
      .map((id) => METHODS.find((m) => m.order === id))
      .filter(Boolean);
    const lgCols = items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2";

    return `
      <div id="${escapeHtml(era.id)}" class="scroll-mt-20">
        <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-black/[0.08] pb-3 mb-5">
          <div class="flex items-baseline gap-3">
            <span class="text-[13px] font-bold text-[#0071e3] tabular-nums">${escapeHtml(era.range)}</span>
            <h3 class="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1d1d1f]">${escapeHtml(isVi ? era.titleVi : era.titleEn)}</h3>
          </div>
          <p class="text-[13px] text-[#6e6e73]">${escapeHtml(isVi ? era.descVi : era.descEn)}</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 ${lgCols} gap-4">
          ${items
            .map((m) => {
              const fam = FAMILIES[m.family];
              const badge =
                m.status === "emerging"
                  ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">${escapeHtml(t("emerging_label"))}</span>`
                  : "";
              return `
                <button type="button" data-open-method="${m.order}" class="bento-card text-left bg-[#f5f5f7] hover:bg-white rounded-[22px] p-5 border border-black/[0.04] flex flex-col justify-between cursor-pointer">
                  <div>
                    <div class="flex items-center justify-between gap-2 mb-2.5">
                      <span class="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#1d1d1f] tabular-nums">
                        <span class="w-2 h-2 rounded-full" style="background:${fam.color}"></span>
                        ${escapeHtml(m.period)}
                      </span>
                      ${badge}
                    </div>
                    <h4 class="text-[17px] font-extrabold text-[#1d1d1f]">${escapeHtml(m.name)}</h4>
                    <p class="text-[12.5px] text-[#6e6e73] mt-2 leading-relaxed">
                      <span class="font-semibold text-[#1d1d1f]">${escapeHtml(t("problem_label"))}</span>
                      ${escapeHtml(isVi ? m.painVi : m.painEn)}
                    </p>
                  </div>
                </button>`;
            })
            .join("")}
        </div>
      </div>`;
  }).join("");
}
