import { I18N } from "../data/i18n.js";
import { FAMILIES, METHODS } from "../data/methods.js";
import { state, t } from "./store.js";
import { $, escapeHtml } from "./dom.js";

const CHECK_ICON = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="shrink-0"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
const X_ICON = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="shrink-0"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;

export function openModal(order) {
  const m = METHODS.find((x) => x.order === Number(order));
  const modal = $("#detail-modal");
  const body = $("#modal-body");
  if (!m || !modal || !body) return;

  const isVi = state.lang === "vi";
  const fam = FAMILIES[m.family];
  const famLabel = isVi ? fam.labelVi : fam.labelEn;
  const titles = I18N[state.lang].modal_sections;

  $("#m-order").textContent = `#${m.order}`;
  $("#m-period").textContent = m.period;

  const famEl = $("#m-family");
  famEl.textContent = famLabel;
  famEl.style.background = fam.bg;
  famEl.style.color = fam.color;

  const emEl = $("#m-emerging");
  emEl.textContent = t("emerging_label");
  emEl.classList.toggle("hidden", m.status !== "emerging");

  $("#m-title").textContent = m.name;

  const closeBtn = $("#modal-close");
  if (closeBtn) {
    closeBtn.className =
      "w-9 h-9 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f] flex items-center justify-center transition cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]";
  }

  const artifactsRaw = isVi ? m.artifactVi : m.artifactEn;
  const artifactChips = artifactsRaw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .map(
      (item) =>
        `<span class="inline-flex items-center px-3 py-1 rounded-full text-[12px] font-medium bg-[#f5f5f7] text-[#1d1d1f] border border-black/[0.06]">${escapeHtml(item)}</span>`,
    )
    .join("");

  const fullUrl = `${state.lang}/methods/${m.slug}/index.html`;
  const showFullBtn =
    state.existingUrls.size === 0 || state.existingUrls.has(fullUrl);
  const fullLinkHtml =
    showFullBtn && window.location.protocol !== "file:"
      ? `<div class="flex justify-end pt-2"><a href="${escapeHtml(fullUrl)}" class="inline-flex items-center px-5 py-2.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[13px] font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0071e3]">${escapeHtml(t("modal_full_article"))}</a></div>`
      : "";

  const originText = isVi
    ? `Xuất hiện năm ${m.period}, thuộc nhóm ${famLabel}.`
    : `Emerged in ${m.period}, part of the ${famLabel} family.`;

  body.innerHTML = `
    <div class="space-y-4">
      ${m.status === "emerging" ? `<div class="rounded-xl px-3.5 py-2 bg-amber-50 border border-amber-200 text-[12.5px] text-amber-900">${escapeHtml(t("modal_emerging"))}</div>` : ""}

      <section class="rounded-2xl bg-[#eef6ff] border border-[#0071e3]/15 p-5">
        <div class="text-[11px] font-bold uppercase tracking-wider text-[#0071e3] mb-1.5">3. ${escapeHtml(titles[2])}</div>
        <p class="text-[16px] sm:text-[17px] font-semibold text-[#1d1d1f] leading-[1.55] max-w-[65ch]">${escapeHtml(isVi ? m.ideaVi : m.ideaEn)}</p>
      </section>

      <section>
        <div class="text-[11px] font-bold uppercase tracking-wider text-[#6e6e73] mb-2.5">5. ${escapeHtml(titles[4])}</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="rounded-2xl bg-[#effaf3] border border-[#1a7f37]/20 p-4">
            <div class="flex items-center gap-2 text-[13px] font-bold text-[#146c2e] mb-1.5">
              ${CHECK_ICON}
              <span>${escapeHtml(t("modal_use").replace(":", ""))}</span>
            </div>
            <p class="text-[14px] text-[#1d1d1f] leading-[1.55]">${escapeHtml(isVi ? m.useVi : m.useEn)}</p>
          </div>
          <div class="rounded-2xl bg-[#fef2f2] border border-[#cf222e]/20 p-4">
            <div class="flex items-center gap-2 text-[13px] font-bold text-[#a40e26] mb-1.5">
              ${X_ICON}
              <span>${escapeHtml(t("modal_not_use").replace(":", ""))}</span>
            </div>
            <p class="text-[14px] text-[#1d1d1f] leading-[1.55]">${escapeHtml(isVi ? m.notUseVi : m.notUseEn)}</p>
          </div>
        </div>
      </section>

      <section class="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-black/[0.07]">
        <div>
          <div class="text-[11px] font-bold uppercase tracking-wider text-[#6e6e73] mb-1">2. ${escapeHtml(titles[1])}</div>
          <p class="text-[14px] text-[#1d1d1f] leading-[1.6]">${escapeHtml(isVi ? m.painVi : m.painEn)}</p>
        </div>
        <div>
          <div class="text-[11px] font-bold uppercase tracking-wider text-[#6e6e73] mb-1">1. ${escapeHtml(titles[0])}</div>
          <p class="text-[14px] text-[#1d1d1f] leading-[1.6]">${escapeHtml(originText)}</p>
        </div>
      </section>

      <section class="pt-4 border-t border-black/[0.07]">
        <div class="text-[11px] font-bold uppercase tracking-wider text-[#6e6e73] mb-1.5">6. ${escapeHtml(titles[5])}</div>
        <p class="text-[14px] text-[#1d1d1f] leading-[1.6] max-w-[68ch]">${escapeHtml(isVi ? m.exampleVi : m.exampleEn)}</p>
      </section>

      <section class="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-black/[0.07]">
        <div>
          <div class="text-[11px] font-bold uppercase tracking-wider text-[#6e6e73] mb-2">4. ${escapeHtml(titles[3])}</div>
          <div class="flex flex-wrap gap-2">${artifactChips}</div>
        </div>
        <div>
          <div class="text-[11px] font-bold uppercase tracking-wider text-[#6e6e73] mb-1.5">7. ${escapeHtml(titles[6])}</div>
          <p class="text-[14px] text-[#424245] leading-[1.6]">${escapeHtml(isVi ? m.limitVi : m.limitEn)}</p>
        </div>
      </section>

      ${fullLinkHtml}
    </div>`;

  body.scrollTop = 0;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

export function closeModal() {
  const modal = $("#detail-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}
