import { langSignal, t } from "../../core/i18n.js";
import { escapeHtml } from "../../shared/markdown.js";
import { getSimulationLocale } from "../../firebase-client.js";
import {
  SDLC_SIM_IDS,
  CORE_SIM_IDS,
  INTERACTIVE_LAB_IDS,
  SIM_META,
  LEVEL_META,
  getSimLabel,
  isDsaPackLab,
  loadAndMountDsaPackLab,
  ensureInteractiveLabsLoaded,
} from "./labs.catalog.js";
import { DSA_ADVANCED_LAB_IDS, mountDsaAdvancedLab } from "./dsa-advanced-labs.js";

let simTimer = null;
let interactiveCleanup = null;
let levelBadgeObserver = null;
let activeSimId = INTERACTIVE_LAB_IDS[0] || "radix-converter";
let activeSimData = null;
let simStep = 0;
let simChaos = false;
let labFilter = "";
let labLevelFilter = "ALL";
let _renderedLang = null;
const openLabGroups = { interactive: true, core: true, sdlc: true };

export function stopSimTimer() {
  if (simTimer) {
    clearInterval(simTimer);
    simTimer = null;
  }
  if (levelBadgeObserver) {
    levelBadgeObserver.disconnect();
    levelBadgeObserver = null;
  }
  if (typeof interactiveCleanup === "function") {
    interactiveCleanup();
    interactiveCleanup = null;
  }
}

export function getActiveSimId() {
  return activeSimId;
}

function animateLabStage() {
  const stage = document.getElementById("lab-stage-inner");
  if (!stage) return;
  stage.classList.remove("lab-stage-enter");
  void stage.offsetWidth;
  stage.classList.add("lab-stage-enter");
}

function ensureStageLevelBadge(stage, simId) {
  const lv = SIM_META[simId]?.level;
  if (!stage || !lv) return;
  const pill = stage.querySelector(".lab-stage__head .pill.is-accent");
  if (!pill) return;
  const txt = (pill.textContent || "").trim();
  if (txt === lv || txt.startsWith(`${lv} ·`) || txt.startsWith(`${lv} `)) return;
  pill.textContent = txt ? `${lv} · ${txt}` : lv;
  const lang = langSignal();
  const label = LEVEL_META[lv]?.[lang === "en" ? "en" : "vi"];
  if (label && !pill.getAttribute("title")) pill.setAttribute("title", label);
}

function observeStageLevelBadge(stage, simId) {
  if (!SIM_META[simId]?.level) return;
  ensureStageLevelBadge(stage, simId);
  if (typeof MutationObserver === "undefined") return;
  levelBadgeObserver = new MutationObserver(() => {
    if (activeSimId === simId) ensureStageLevelBadge(stage, simId);
  });
  levelBadgeObserver.observe(stage, { childList: true, subtree: true });
}

function matchesFilters(id, lang, q, lvl) {
  if (lvl !== "ALL") {
    if (SIM_META[id]?.level !== lvl) return false;
  }
  if (!q) return true;
  return (
    getSimLabel(id, lang).toLowerCase().includes(q) ||
    id.toLowerCase().includes(q) ||
    (SIM_META[id]?.level || "").toLowerCase() === q
  );
}

function buildLevelBarHtml(lang) {
  const isVi = lang !== "en";
  const levels = ["ALL", "L1", "L2", "L3", "L4"];
  return `
    <div class="ilab-presets" style="padding:0 0 8px;display:flex;flex-wrap:wrap;gap:4px" role="group" aria-label="${isVi ? "Lọc cấp độ lab" : "Filter lab difficulty"}">
      ${levels
        .map((lv) => {
          const text = lv === "ALL" ? (isVi ? "Tất cả" : "All") : lv;
          const title = lv === "ALL" ? "" : (LEVEL_META[lv]?.[isVi ? "vi" : "en"] || lv);
          return `<button type="button" class="btn ilab-chip ${labLevelFilter === lv ? "btn-primary" : ""}" style="padding:3px 8px;font-size:11px" data-lab-level="${lv}" title="${escapeHtml(title)}">${escapeHtml(text)}</button>`;
        })
        .join("")}
    </div>`;
}

function buildSidebarHtml(simId) {
  const lang = langSignal();
  const q = labFilter.trim().toLowerCase();
  const groupHtml = (key, title, ids) => {
    const filtered = ids.filter((id) => matchesFilters(id, lang, q, labLevelFilter));
    if ((q || labLevelFilter !== "ALL") && !filtered.length) return "";
    const isOpen = Boolean(q || labLevelFilter !== "ALL" || openLabGroups[key]);
    return `
      <div class="lab-acc ${isOpen ? "is-open" : ""}" data-lab-acc="${key}">
        <button type="button" class="lab-acc__head" data-toggle-lab-group="${key}" aria-expanded="${isOpen}">
          <span class="lab-acc__title">${escapeHtml(title)}</span>
          <span class="lab-acc__meta"><span class="lab-acc__count">${filtered.length}</span><span class="lab-acc__chev">▸</span></span>
        </button>
        <div class="lab-acc__body">
          ${filtered
            .map((id) => {
              const meta = SIM_META[id];
              const badge = meta?.level ? `${meta.level}` : meta?.period || "";
              return `<button type="button" class="lab-item ${id === simId ? "is-active" : ""}" data-select-sim="${id}">
                <span>${escapeHtml(getSimLabel(id, lang))}</span>
                <span class="lab-item__period">${escapeHtml(badge)}</span>
              </button>`;
            })
            .join("")}
        </div>
      </div>`;
  };

  return (
    groupHtml("interactive", t("lab_group_interactive"), INTERACTIVE_LAB_IDS) +
    groupHtml("core", t("lab_group_core"), CORE_SIM_IDS) +
    groupHtml("sdlc", t("lab_group_sdlc"), SDLC_SIM_IDS)
  );
}

/** Update active item highlight & ensure its accordion is open WITHOUT rebuilding the sidebar DOM. */
function syncSidebarActive(panel, simId) {
  const activeGroupKey = INTERACTIVE_LAB_IDS.includes(simId)
    ? "interactive"
    : CORE_SIM_IDS.includes(simId)
      ? "core"
      : "sdlc";
  openLabGroups[activeGroupKey] = true;

  const acc = panel.querySelector(`[data-lab-acc="${activeGroupKey}"]`);
  if (acc && !acc.classList.contains("is-open")) {
    acc.classList.add("is-open");
    acc.querySelector("[data-toggle-lab-group]")?.setAttribute("aria-expanded", "true");
  }

  panel.querySelectorAll(".lab-item").forEach((btn) => {
    btn.classList.toggle("is-active", btn.getAttribute("data-select-sim") === simId);
  });
}

function ensureLabsShell(panel) {
  const lang = langSignal();
  const existingAside = panel.querySelector(".labs-list");
  const existingStage = document.getElementById("lab-stage-inner");

  if (existingAside && existingStage && _renderedLang === lang) {
    return existingStage;
  }

  _renderedLang = lang;
  panel.innerHTML = `
    <aside class="labs-list">
      <div class="lab-side-search">
        <input type="search" id="lab-filter-input" class="lab-side-input" value="${escapeHtml(labFilter)}" placeholder="${escapeHtml(t("lab_filter_ph"))}" />
      </div>
      <div id="lab-level-bar">${buildLevelBarHtml(lang)}</div>
      <div class="lab-acc-list">${buildSidebarHtml(activeSimId)}</div>
    </aside>
    <div class="lab-stage" id="lab-stage-inner">${escapeHtml(t("loading"))}</div>`;

  const sideInput = document.getElementById("lab-filter-input");
  sideInput?.addEventListener("input", () => {
    labFilter = sideInput.value;
    const accBox = panel.querySelector(".lab-acc-list");
    if (accBox) accBox.innerHTML = buildSidebarHtml(activeSimId);
  });

  return document.getElementById("lab-stage-inner");
}

export function renderLabStage() {
  const stage = document.getElementById("lab-stage-inner");
  const sim = activeSimData;
  if (!stage || !sim) return;

  const steps = Array.isArray(sim.steps) ? sim.steps : [];
  const notes = Array.isArray(sim.notes) ? sim.notes : [];
  const idx = Math.min(Math.max(simStep, 0), Math.max(steps.length - 1, 0));
  simStep = idx;

  const noteText = simChaos ? sim.chaosMsg || notes[idx] || "" : notes[idx] || "";
  stage.innerHTML = `
    <div class="lab-stage__head">
      <div>
        <h2 class="lab-stage__title">${escapeHtml(sim.name || sim.id)}</h2>
        <p class="lab-stage__caption">${escapeHtml(sim.caption || "")}</p>
      </div>
      <span class="pill is-accent">${escapeHtml(sim.period || "")}</span>
    </div>

    <div class="lab-svg-box">
      <svg id="hub-lab-svg" viewBox="0 0 780 288" width="100%" role="img" aria-label="${escapeHtml(sim.name || sim.id)}"></svg>
    </div>

    <div class="lab-stepper">
      ${steps
        .map((label, i) => {
          const cls = simChaos && i <= idx ? "is-chaos" : i === idx ? "is-active" : i < idx ? "is-done" : "";
          return `<button type="button" class="step-pill ${cls}" data-sim-step="${i}">${i + 1}. ${escapeHtml(label)}</button>`;
        })
        .join("")}
    </div>

    <div class="lab-note ${simChaos ? "is-chaos" : ""}">
      <strong>${escapeHtml(t("step_of"))} ${idx + 1}/${steps.length}: ${escapeHtml(steps[idx] || "")}</strong><br />
      ${escapeHtml(noteText)}
    </div>

    <div class="lab-actions">
      <button type="button" class="btn" data-sim-prev>${escapeHtml(t("prev"))}</button>
      <button type="button" class="btn btn-primary" data-sim-next>${escapeHtml(t("next"))}</button>
      <button type="button" class="btn" data-sim-play>${escapeHtml(simTimer ? t("pause") : t("play"))}</button>
      <button type="button" class="btn btn-danger" data-sim-chaos>${escapeHtml(simChaos ? t("chaos_off") : t("chaos"))}</button>
      <button type="button" class="btn" data-sim-reset>${escapeHtml(t("reset"))}</button>
    </div>`;

  const svgEl = document.getElementById("hub-lab-svg");
  if (svgEl && window.WorkPlaybookLab?.renderTo) {
    window.WorkPlaybookLab.renderTo(svgEl, sim.id, langSignal(), idx, simChaos);
  }
}

export async function loadAndRenderLab(simId = activeSimId) {
  stopSimTimer();
  activeSimId = simId;
  simStep = 0;
  simChaos = false;

  const panel = document.getElementById("labs-view");
  if (!panel) return;

  const stage = ensureLabsShell(panel);
  syncSidebarActive(panel, simId);
  if (!stage) return;

  stage.textContent = t("loading");

  if (isDsaPackLab(simId)) {
    activeSimData = null;
    try {
      const cleanup = await loadAndMountDsaPackLab(stage, simId, langSignal());
      if (activeSimId === simId) {
        interactiveCleanup = cleanup;
        animateLabStage();
      } else if (typeof cleanup === "function") {
        cleanup();
      }
    } catch {
      if (activeSimId === simId) stage.textContent = t("error_load");
    }
    return;
  }

  if (DSA_ADVANCED_LAB_IDS.includes(simId)) {
    activeSimData = null;
    interactiveCleanup = mountDsaAdvancedLab(stage, simId, langSignal());
    observeStageLevelBadge(stage, simId);
    animateLabStage();
    return;
  }

  if (INTERACTIVE_LAB_IDS.includes(simId)) {
    activeSimData = null;
    try {
      await ensureInteractiveLabsLoaded();
      if (stage && window.InteractiveLabs?.mount && activeSimId === simId) {
        interactiveCleanup = window.InteractiveLabs.mount(stage, simId, langSignal());
        observeStageLevelBadge(stage, simId);
        animateLabStage();
      }
    } catch {
      if (activeSimId === simId) stage.textContent = t("error_load");
    }
    return;
  }

  try {
    const [simData] = await Promise.all([
      getSimulationLocale(simId, langSignal()),
      ensureInteractiveLabsLoaded().catch(() => {}),
    ]);
    if (activeSimId !== simId) return;
    activeSimData = simData;
    renderLabStage();
  } catch {
    if (activeSimId === simId) stage.textContent = t("error_load");
  }
}

export function handleLabsAction(e) {
  const lvlBtn = e.target.closest("[data-lab-level]");
  if (lvlBtn) {
    labLevelFilter = lvlBtn.getAttribute("data-lab-level") || "ALL";
    const panel = document.getElementById("labs-view");
    const lvlBar = document.getElementById("lab-level-bar");
    const accBox = panel?.querySelector(".lab-acc-list");
    if (lvlBar) lvlBar.innerHTML = buildLevelBarHtml(langSignal());
    if (accBox) accBox.innerHTML = buildSidebarHtml(activeSimId);
    return true;
  }
  const toggleGrp = e.target.closest("[data-toggle-lab-group]");
  if (toggleGrp) {
    const key = toggleGrp.getAttribute("data-toggle-lab-group");
    if (key) openLabGroups[key] = !openLabGroups[key];
    const acc = toggleGrp.closest(".lab-acc");
    if (acc) {
      acc.classList.toggle("is-open", Boolean(openLabGroups[key]));
      toggleGrp.setAttribute("aria-expanded", String(Boolean(openLabGroups[key])));
    }
    return true;
  }
  const selectSim = e.target.closest("[data-select-sim]");
  if (selectSim) {
    loadAndRenderLab(selectSim.dataset.selectSim);
    return true;
  }
  const stepBtn = e.target.closest("[data-sim-step]");
  if (stepBtn) {
    simStep = Number(stepBtn.dataset.simStep);
    renderLabStage();
    return true;
  }
  if (e.target.closest("[data-sim-prev]")) {
    simStep = Math.max(0, simStep - 1);
    renderLabStage();
    return true;
  }
  if (e.target.closest("[data-sim-next]")) {
    const max = (activeSimData?.steps?.length || 1) - 1;
    simStep = Math.min(max, simStep + 1);
    renderLabStage();
    return true;
  }
  if (e.target.closest("[data-sim-chaos]")) {
    simChaos = !simChaos;
    renderLabStage();
    return true;
  }
  if (e.target.closest("[data-sim-reset]")) {
    stopSimTimer();
    simStep = 0;
    simChaos = false;
    renderLabStage();
    return true;
  }
  if (e.target.closest("[data-sim-play]")) {
    if (simTimer) {
      stopSimTimer();
    } else {
      simTimer = setInterval(() => {
        const max = (activeSimData?.steps?.length || 1) - 1;
        simStep = simStep >= max ? 0 : simStep + 1;
        renderLabStage();
      }, 1800);
    }
    renderLabStage();
    return true;
  }
  return false;
}
