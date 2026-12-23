/**
 * Work Playbook — Atlas Career Mind Map Feature View.
 * Reuses shared #wp-header, langSignal, theme tokens, and Escape/Cmd+K conventions.
 */
import { effect } from "../../core/signals.js";
import { langSignal } from "../../core/i18n.js";
import { escapeHtml } from "../../shared/markdown.js";
import { shortTitle, computeAtlasLayout, matchesAtlasNeedle } from "./atlas.layout.js";
import { renderAtlasDropdown, wireAtlasDropdowns } from "./atlas.dropdown.js";
import { resolveRoleLabel, resolveFundamentalLabel, resolveModernLabel, resolveLabLabel } from "./atlas.labels.js";


const SVG_COMPASS = '<svg class="atlas-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>';
const SVG_COMPARE = '<svg class="atlas-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>';
const SVG_INFO = '<svg class="atlas-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>';
const SVG_CLOSE = '<svg class="atlas-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

function safeColor(val) {
  const s = String(val || "").trim();
  return /^#[0-9a-fA-F]{3,8}$/.test(s) ? s : "var(--accent)";
}

const ATLAS_STRINGS = {
  vi: {
    rootSub: "18 lĩnh vực",
    searchPlaceholder: "Tìm nhánh, vai trò, chứng chỉ...",
    compassBtn: "La bàn",
    compareBtn: "So sánh",
    clearFilter: "Bỏ lọc gợi ý",
    collapse: "Thu gọn",
    expand1: "Mở bậc sâu",
    expandAll: "Mở toàn bộ",
    fit: "Vừa màn hình",
    legSpec: "Lĩnh vực",
    legCert: "Chứng chỉ",
    legExt: "Mở rộng",
    coreProblem: "Bài toán cốt lõi",
    roles: "Vai trò nghề nghiệp liên quan",
    crossCutting: "Nền tảng & kỹ năng bền vững dùng chung",
    fundamentals: "Trụ Fundamentals",
    modern: "Nhánh Modern",
    labs: "Interactive Labs",
    horizonsTitle: "Các bậc chiều sâu (năng lực & bằng chứng)",
    weightHint: "Độ nặng gợi ý",
    takeWhen: "Thi khi nào",
    skipWhen: "Chưa nên thi khi nào",
    altEvidence: "Bằng chứng thay thế (không bắt buộc thi)",
    unverified: "Chưa xác minh",
    extensions: "Điểm mở rộng tiếp theo",
    related: "Liên kết lĩnh vực",
    ruleLabel: "Nguyên tắc chứng chỉ",
    compassTitle: "La bàn định hướng nhanh",
    compareTitle: "So sánh 2 lĩnh vực (A vs B)",
    sharedFund: "Fundamentals trùng nhau",
    uniqueFund: "Fundamentals riêng",
    evidenceRow: "Bằng chứng thực tế (Practitioner)",
    extRow: "Hướng mở rộng (Frontier)",
    loadError: "Không tải được dữ liệu Atlas. Vui lòng thử tải lại.",
    retry: "Thử lại",
    loading: "Đang tải bản đồ Atlas...",
    noMatches: "Không tìm thấy nhánh khớp từ khóa.",
    clearSearch: "Xóa tìm kiếm",
    infoLabel: "Giới thiệu về Atlas",
    infoTitle: "Atlas là gì?",
    infoWhat: "Atlas là bản đồ tương tác giúp bạn nhìn toàn cảnh 18 lĩnh vực trong ngành công nghệ và cách các nền tảng bền vững (Fundamentals) liên kết với công nghệ hiện đại (Modern).",
    infoWhyTitle: "Vì sao Atlas được tạo ra?",
    infoWhy: "Người mới thường bị ngợp trước quá nhiều tên gọi công nghệ, chứng chỉ và lộ trình. Atlas giữ vai trò một bộ công cụ trung lập để bạn tự định hướng theo bài toán cốt lõi, thay vì ép đi theo một giáo trình cứng nhắc.",
    infoHasTitle: "Atlas có gì?",
    infoHas: [
      "18 lĩnh vực kèm 7 góc nhìn lọc nhanh (lenses) theo nhóm kỹ năng.",
      "Các bậc chiều sâu từ nền tảng đến chuyên gia và hướng mở rộng.",
      "La bàn định hướng nhanh và bảng so sánh 2 lĩnh vực (A vs B).",
      "Kéo-thả từng nhánh trực tiếp trên bản đồ và tìm sâu bằng Ctrl+K.",
      "Hướng dẫn chứng chỉ trung thực: khi nào nên thi, khi nào chưa cần, kèm bằng chứng thay thế."
    ],
    infoStartTitle: "Cách bắt đầu nhanh",
    infoStart: "Bấm La bàn để chọn hướng phù hợp, hoặc click vào bất kỳ nhánh nào để mở bảng chi tiết ở bên phải. Bạn có thể bấm Vừa màn hình bất kỳ lúc nào để xếp gọn lại bản đồ.",
  },
  en: {
    rootSub: "18 domains",
    searchPlaceholder: "Search domains, roles, certs...",
    compassBtn: "Compass",
    compareBtn: "Compare",
    clearFilter: "Clear highlight",
    collapse: "Collapse",
    expand1: "Expand horizons",
    expandAll: "Expand all",
    fit: "Fit view",
    legSpec: "Domain",
    legCert: "Certification",
    legExt: "Extension",
    coreProblem: "Core problem",
    roles: "Related career roles",
    crossCutting: "Cross-cutting durable skills",
    fundamentals: "Fundamentals",
    modern: "Modern layer",
    labs: "Interactive Labs",
    horizonsTitle: "Depth horizons (competency & evidence)",
    weightHint: "Suggested weight",
    takeWhen: "Take when",
    skipWhen: "Skip when",
    altEvidence: "Alternative evidence (no cert required)",
    unverified: "Unverified",
    extensions: "Open extension points",
    related: "Related domains",
    ruleLabel: "Certification rule",
    compassTitle: "Quick orientation compass",
    compareTitle: "Compare 2 domains (A vs B)",
    sharedFund: "Shared fundamentals",
    uniqueFund: "Distinct fundamentals",
    evidenceRow: "Practical evidence (Practitioner)",
    extRow: "Frontier extensions",
    loadError: "Could not load Atlas data. Please try again.",
    retry: "Retry",
    loading: "Loading Atlas map...",
    noMatches: "No matching branches found.",
    clearSearch: "Clear search",
    infoLabel: "About Atlas",
    infoTitle: "What is Atlas?",
    infoWhat: "Atlas is an interactive map showing 18 technology domains and how durable fundamentals connect to modern tools and practices.",
    infoWhyTitle: "Why was Atlas created?",
    infoWhy: "Newcomers are often overwhelmed by buzzwords, certifications, and rigid roadmaps. Atlas acts as a neutral toolkit so you can orient around core problems instead of following a single fixed course.",
    infoHasTitle: "What is inside Atlas?",
    infoHas: [
      "18 domains with 7 quick filter lenses by focus area.",
      "Progressive depth horizons from foundational concepts to frontier extensions.",
      "Quick orientation compass and A-vs-B domain comparison.",
      "Draggable mind-map branches and deep fuzzy search via Ctrl+K.",
      "Honest certification guidance: when to take, when to skip, and alternative evidence."
    ],
    infoStartTitle: "Quick start",
    infoStart: "Click Compass to highlight matching paths, or select any node to open its detail drawer. Use Fit view anytime to reset dragged branches.",
  },
};

let atlasData = null;
let atlasLoadPromise = null;
let mountedEl = null;
let stopLangEffect = null;
let lastTriggerEl = null;
let isDragging = false;
let activeNodeDrag = null;
let suppressClickSpecId = null;
let movedDuringDrag = false;
let startX = 0;
let startY = 0;
let originPanX = 0;
let originPanY = 0;

const state = {
  query: "",
  activeLens: "all",
  compassMatches: null,
  expandedSpecs: new Set(),
  expandedHorizons: new Set(),
  panX: 0,
  panY: 0,
  zoom: 1,
  selectedSpecId: null,
  nodeOffsets: new Map(),
  cmpA: "atlas-data-engineering",
  cmpB: "atlas-ai-ml",
  nodePositions: {},
};

function currentLang() {
  return langSignal() === "en" ? "en" : "vi";
}

function strings() {
  return ATLAS_STRINGS[currentLang()];
}

export async function loadAtlasData() {
  if (atlasData) return atlasData;
  if (!atlasLoadPromise) {
    const url = new URL("./atlas.data.json", import.meta.url);
    atlasLoadPromise = fetch(url.href)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((json) => {
        atlasData = json;
        if (json?.specializations?.length >= 2 && state.expandedSpecs.size === 0) {
          state.expandedSpecs.add(json.specializations[0].id);
          state.expandedSpecs.add(json.specializations[9]?.id || json.specializations[1].id);
        }
        return json;
      })
      .catch((err) => {
        atlasLoadPromise = null;
        throw err;
      });
  }
  return atlasLoadPromise;
}

export function getAtlasDomainsCache() {
  return atlasData?.specializations || [];
}

function qEl(selector) {
  return mountedEl?.querySelector(selector) || document.querySelector(selector) || null;
}

function applyTransform() {
  const stage = qEl("#atlas-stage");
  const zoomLbl = qEl("#atlas-zoom-lbl");
  if (stage) {
    stage.style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.zoom})`;
  }
  if (zoomLbl) {
    zoomLbl.textContent = `${Math.round(state.zoom * 100)}%`;
  }
}

function renderLenses() {
  const bar = qEl("#atlas-lens-bar");
  if (!bar || !atlasData) return;
  const lang = currentLang();
  bar.innerHTML = (atlasData.lenses || [])
    .map(
      (l) => `
      <button
        class="atlas-lens-pill ${state.activeLens === l.id ? "is-active" : ""}"
        data-atlas-lens="${escapeHtml(l.id)}"
        type="button"
      >${escapeHtml(l.label[lang] || l.label.vi)}</button>
    `
    )
    .join("");
  bar.querySelectorAll("[data-atlas-lens]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeLens = btn.getAttribute("data-atlas-lens") || "all";
      const lens = (atlasData.lenses || []).find((l) => l.id === state.activeLens);
      if (lens?.domains?.length) {
        lens.domains.forEach((id) => state.expandedSpecs.add(id));
      }
      renderLenses();
      renderMap();
      fitAtlasView();
    });
  });
}

function renderMap() {
  if (!mountedEl || !atlasData) return;
  const edgesEl = qEl("#atlas-edges");
  const nodesEl = qEl("#atlas-nodes");
  const clearBtn = qEl("#atlas-clear-compass");
  if (!edgesEl || !nodesEl) return;
  clearBtn?.classList.toggle("is-visible", Boolean(state.compassMatches));

  const lang = currentLang();
  const s = strings();
  const { nodes, edges } = computeAtlasLayout({
    atlas: atlasData,
    lang,
    rootSub: s.rootSub,
    expandedSpecs: state.expandedSpecs,
    expandedHorizons: state.expandedHorizons,
    nodeOffsets: state.nodeOffsets,
  });

  state.nodePositions = {};
  nodes.forEach((n) => {
    state.nodePositions[n.id] = { x: n.x, y: n.y };
  });

  const needle = state.query.trim().toLowerCase();
  const activeLensObj = (atlasData.lenses || []).find((l) => l.id === state.activeLens);
  const lensSet = activeLensObj?.domains?.length ? new Set(activeLensObj.domains) : null;
  const hasHighlight = Boolean(needle || state.compassMatches || lensSet);

  edgesEl.innerHTML = edges
    .map((e) => {
      const mx = (e.fromX + e.toX) / 2;
      return `<path d="M ${e.fromX} ${e.fromY} C ${mx} ${e.fromY}, ${mx} ${e.toY}, ${e.toX} ${e.toY}" fill="none" stroke="${safeColor(e.color)}" stroke-opacity="${hasHighlight ? 0.28 : 0.56}" stroke-width="${e.width}" ${e.dashed ? 'stroke-dasharray="4 4"' : ""} stroke-linecap="round" />`;
    })
    .join("");

  nodesEl.innerHTML = nodes
    .map((n) => {
      const matchSearch = matchesAtlasNeedle(n, needle);
      const matchCompass = state.compassMatches && n.spec && state.compassMatches.has(n.spec.id);
      const matchLens = lensSet && n.spec && lensSet.has(n.spec.id);
      const isMatch = Boolean(matchSearch || matchCompass || matchLens);
      const dimCls = hasHighlight && !isMatch && n.type !== "root" ? "is-dimmed" : "";
      const matchCls = matchSearch || matchCompass ? "is-matched" : "";

      if (n.type === "root") {
        return `<div class="atlas-node atlas-node--root" style="left:${n.x}px;top:${n.y}px;"><div class="atlas-root-title">Atlas</div><div class="atlas-root-sub">${escapeHtml(n.sub)}</div></div>`;
      }
      if (n.type === "spec") {
        const toggle = `<button class="atlas-toggle-btn" data-atlas-toggle-spec="${escapeHtml(n.id)}" type="button" aria-label="Toggle branch">${n.expanded ? "−" : "+"}</button>`;
        return `<div class="atlas-node atlas-node--spec ${dimCls} ${matchCls}" style="left:${n.x}px;top:${n.y}px;border-color:${n.color};" role="button" tabindex="0" data-atlas-open-spec="${escapeHtml(n.id)}">${n.dir === -1 ? toggle : ""}<span class="atlas-node-dot" style="background:${n.color};"></span><span>${escapeHtml(n.label)}</span>${n.dir === 1 ? toggle : ""}</div>`;
      }
      if (n.type === "horizon") {
        const toggle = n.hasChildren
          ? `<button class="atlas-toggle-btn" data-atlas-toggle-hz="${escapeHtml(n.id)}" type="button" aria-label="Toggle horizon">${n.expanded ? "−" : "+"}</button>`
          : "";
        return `<div class="atlas-node atlas-node--horizon ${dimCls} ${matchCls}" style="left:${n.x}px;top:${n.y}px;border-color:${n.color}99;" role="button" tabindex="0" data-atlas-open-spec="${escapeHtml(n.spec.id)}">${n.dir === -1 ? toggle : ""}<span>${escapeHtml(n.label)}</span>${n.dir === 1 ? toggle : ""}</div>`;
      }
      const leafKind = n.kind === "cert" ? "atlas-node--cert" : "atlas-node--ext";
      return `<div class="atlas-node atlas-node--leaf ${n.dir >= 0 ? "atlas-node--leaf-r" : "atlas-node--leaf-l"} ${leafKind} ${dimCls} ${matchCls}" style="left:${n.x}px;top:${n.y}px;" role="button" tabindex="0" data-atlas-open-spec="${escapeHtml(n.spec.id)}" title="${escapeHtml(n.label)}">${escapeHtml(n.label)}</div>`;
    })
    .join("");

  nodesEl.querySelectorAll("[data-atlas-toggle-spec]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = btn.getAttribute("data-atlas-toggle-spec");
      if (!id) return;
      if (state.expandedSpecs.has(id)) {
        state.expandedSpecs.delete(id);
        Array.from(state.expandedHorizons).forEach((hk) => {
          if (hk.startsWith(`${id}::`)) state.expandedHorizons.delete(hk);
        });
      } else {
        state.expandedSpecs.add(id);
      }
      renderMap();
    });
  });

  nodesEl.querySelectorAll("[data-atlas-toggle-hz]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const hk = btn.getAttribute("data-atlas-toggle-hz");
      if (!hk) return;
      if (state.expandedHorizons.has(hk)) state.expandedHorizons.delete(hk);
      else state.expandedHorizons.add(hk);
      renderMap();
    });
  });

  let matchCount = 0;
  if (needle) {
    nodes.forEach((n) => { if (matchesAtlasNeedle(n, needle)) matchCount += 1; });
  }
  const emptyPill = qEl("#atlas-empty-pill");
  if (emptyPill) {
    emptyPill.classList.toggle("is-visible", Boolean(needle && matchCount === 0));
    emptyPill.innerHTML = needle && matchCount === 0
      ? `<span>${escapeHtml(s.noMatches)}</span><button type="button" class="atlas-btn" id="atlas-clear-search-btn">${escapeHtml(s.clearSearch)}</button>`
      : "";
    emptyPill.querySelector("#atlas-clear-search-btn")?.addEventListener("click", () => {
      state.query = "";
      const inp = qEl("#atlas-search-input");
      if (inp) { inp.value = ""; inp.focus(); }
      renderMap();
    });
  }

  nodesEl.querySelectorAll("[data-atlas-open-spec]").forEach((el) => {
    const activate = (e) => {
      if (movedDuringDrag) return;
      e.stopPropagation();
      const id = el.getAttribute("data-atlas-open-spec");
      if (suppressClickSpecId && suppressClickSpecId === id) return;
      if (id) {
        lastTriggerEl = el;
        openDrawer(id);
      }
    };
    el.addEventListener("click", activate);
    el.addEventListener("keydown", (e) => {
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate(e);
      }
    });
  });
  // Start node drag (tracked on window so renderMap() never drops the pointer)
  nodesEl.querySelectorAll(".atlas-node--spec[data-atlas-open-spec]").forEach((el) => {
    const specId = el.getAttribute("data-atlas-open-spec");
    if (!specId) return;
    if (activeNodeDrag && activeNodeDrag.specId === specId) {
      el.classList.add("is-dragging");
    }
    el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || e.target.closest?.(".atlas-toggle-btn")) return;
      e.stopPropagation();
      const cur = state.nodeOffsets.get(specId);
      activeNodeDrag = {
        specId,
        startX: e.clientX,
        startY: e.clientY,
        baseDx: cur ? cur.dx : 0,
        baseDy: cur ? cur.dy : 0,
        moved: false,
      };
      el.classList.add("is-dragging");
    });
  });
}

function fitAtlasView() {
  const vp = qEl("#atlas-viewport");
  if (!vp) return;
  const positions = Object.values(state.nodePositions || {});
  if (!positions.length) {
    state.panX = vp.clientWidth / 2;
    state.panY = vp.clientHeight / 2;
    state.zoom = 1;
    applyTransform();
    return;
  }
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const p of positions) {
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  }
  const padX = 280;
  const padY = 140;
  const w = Math.max(400, maxX - minX + padX * 2);
  const h = Math.max(300, maxY - minY + padY * 2);
  const scaleX = vp.clientWidth / w;
  const scaleY = vp.clientHeight / h;
  state.zoom = Math.max(0.28, Math.min(1.05, Math.min(scaleX, scaleY)));
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  state.panX = vp.clientWidth / 2 - cx * state.zoom;
  state.panY = vp.clientHeight / 2 - cy * state.zoom;
  applyTransform();
}

function focusNode(id) {
  const vp = qEl("#atlas-viewport");
  const pos = state.nodePositions[id];
  if (!vp || !pos) return;
  state.zoom = Math.max(0.75, Math.min(1.05, state.zoom));
  state.panX = vp.clientWidth / 2 - pos.x * state.zoom;
  state.panY = vp.clientHeight / 2 - pos.y * state.zoom;
  applyTransform();
}

export async function focusAtlasDomain(specId) {
  await loadAtlasData();
  if (!specId || !atlasData) return;
  state.expandedSpecs.add(specId);
  renderMap();
  requestAnimationFrame(() => {
    focusNode(specId);
    openDrawer(specId);
  });
}

function restoreFocus() {
  if (lastTriggerEl && typeof lastTriggerEl.focus === "function" && lastTriggerEl.isConnected) {
    lastTriggerEl.focus();
  }
  lastTriggerEl = null;
}

function closeDrawer() {
  const wasOpen = qEl("#atlas-drawer-backdrop")?.classList.contains("is-open");
  state.selectedSpecId = null;
  const bd = qEl("#atlas-drawer-backdrop");
  bd?.classList.remove("is-open");
  bd?.setAttribute("aria-hidden", "true");
  if (wasOpen) restoreFocus();
}

function closeCompass() {
  const wasOpen = qEl("#atlas-compass-backdrop")?.classList.contains("is-open");
  const bd = qEl("#atlas-compass-backdrop");
  bd?.classList.remove("is-open");
  bd?.setAttribute("aria-hidden", "true");
  if (wasOpen) restoreFocus();
}

function closeCompare() {
  const wasOpen = qEl("#atlas-compare-backdrop")?.classList.contains("is-open");
  const bd = qEl("#atlas-compare-backdrop");
  bd?.classList.remove("is-open");
  bd?.setAttribute("aria-hidden", "true");
  if (wasOpen) restoreFocus();
}

export function closeAtlasOverlays() {
  closeDrawer();
  closeCompass();
  closeCompare();
}


function closeInfo() {
  const wasOpen = qEl("#atlas-info-backdrop")?.classList.contains("is-open");
  const bd = qEl("#atlas-info-backdrop");
  bd?.classList.remove("is-open");
  bd?.setAttribute("aria-hidden", "true");
  if (wasOpen) restoreFocus();
}

function openInfo() {
  const modal = qEl("#atlas-info-modal");
  const bd = qEl("#atlas-info-backdrop");
  if (!modal || !bd) return;
  const s = strings();
  modal.innerHTML = `
    <div class="atlas-modal-head">
      <h3 class="atlas-modal-title">${SVG_INFO}<span>${escapeHtml(s.infoTitle)}</span></h3>
      <button class="atlas-close-btn" id="atlas-close-info" type="button" aria-label="Close">×</button>
    </div>
    <p class="atlas-info-lead">${escapeHtml(s.infoWhat)}</p>
    <div class="atlas-info-section">
      <h4>${escapeHtml(s.infoWhyTitle)}</h4>
      <p>${escapeHtml(s.infoWhy)}</p>
    </div>
    <div class="atlas-info-section">
      <h4>${escapeHtml(s.infoHasTitle)}</h4>
      <ul class="atlas-info-list">${s.infoHas.map((it) => `<li>${escapeHtml(it)}</li>`).join("")}</ul>
    </div>
    <div class="atlas-rule-note"><strong>${escapeHtml(s.infoStartTitle)}:</strong> ${escapeHtml(s.infoStart)}</div>
  `;
  bd.classList.add("is-open");
  bd.setAttribute("aria-hidden", "false");
  if (!lastTriggerEl && document.activeElement instanceof HTMLElement) lastTriggerEl = document.activeElement;
  const closeBtn = modal.querySelector("#atlas-close-info");
  closeBtn?.addEventListener("click", closeInfo);
  setTimeout(() => closeBtn?.focus(), 20);
}

function openDrawer(specId) {
  if (!atlasData) return;
  state.selectedSpecId = specId;
  const spec = atlasData.specializations.find((s) => s.id === specId);
  const drawer = qEl("#atlas-drawer");
  const bd = qEl("#atlas-drawer-backdrop");
  if (!spec || !drawer || !bd) return;

  const lang = currentLang();
  const s = strings();
  const byId = Object.fromEntries(atlasData.specializations.map((x) => [x.id, x]));
  const sharedCross = (atlasData.crossCutting || []).filter((cc) => cc.appliesTo.includes(spec.id));

  drawer.innerHTML = `
    <div class="atlas-drawer-top">
      <div>
        <h2 class="atlas-drawer-title">${escapeHtml(spec.title[lang] || spec.title.vi)}</h2>
      </div>
      <button class="atlas-close-btn" id="atlas-close-drawer" type="button" aria-label="Close">×</button>
    </div>
    <p style="margin:0;color:var(--muted);font-size:13.5px;">${escapeHtml(spec.summary[lang] || spec.summary.vi)}</p>
    <div class="atlas-core-box">
      <div class="atlas-core-box-lbl">${escapeHtml(s.coreProblem)}</div>
      <div>${escapeHtml(spec.coreProblem[lang] || spec.coreProblem.vi)}</div>
    </div>
    ${
      spec.roles?.length
        ? `<div class="atlas-link-card"><h4>${escapeHtml(s.roles)}</h4><div class="atlas-chip-list">${spec.roles.map((r) => `<span class="atlas-chip atlas-chip--role" title="${escapeHtml(r)}">${escapeHtml(resolveRoleLabel(r, lang, atlasData.careerRoles))}</span>`).join("")}</div></div>`
        : ""
    }
    ${
      sharedCross.length
        ? `<div class="atlas-link-card"><h4>${escapeHtml(s.crossCutting)}</h4><div class="atlas-chip-list">${sharedCross.map((cc) => `<span class="atlas-chip" title="${escapeHtml(cc.description[lang] || cc.description.vi)}">${escapeHtml(cc.title[lang] || cc.title.vi)}</span>`).join("")}</div></div>`
        : ""
    }
    <div class="atlas-link-card"><h4>${escapeHtml(s.fundamentals)}</h4><div class="atlas-chip-list">${spec.fundamentals.map((f) => `<span class="atlas-chip" title="${escapeHtml(f)}">${escapeHtml(resolveFundamentalLabel(f, lang))}</span>`).join("")}</div></div>
    <div class="atlas-link-card"><h4>${escapeHtml(s.modern)}</h4><div class="atlas-chip-list">${spec.modern.map((m) => `<span class="atlas-chip" title="${escapeHtml(m)}">${escapeHtml(resolveModernLabel(m, lang))}</span>`).join("")}</div></div>
    <div class="atlas-link-card"><h4>${escapeHtml(s.labs)}</h4><div class="atlas-chip-list">${spec.labs.map((l) => `<span class="atlas-chip" title="${escapeHtml(l)}">${escapeHtml(resolveLabLabel(l, lang))}</span>`).join("")}</div></div>
    <div class="atlas-rule-note"><strong>${escapeHtml(s.ruleLabel)}:</strong> ${escapeHtml(atlasData.certDecisionRule[lang] || atlasData.certDecisionRule.vi)}</div>
    <div>
      <h4 style="margin:4px 0 8px;font-size:13px;">${escapeHtml(s.horizonsTitle)}</h4>
      ${spec.horizons
        .map(
          (h) => `
        <div class="atlas-horizon-block">
          <div class="atlas-horizon-head">
            <span class="atlas-horizon-badge">${escapeHtml(h.label[lang] || h.label.vi)}</span>
            ${h.suggestedWeight ? `<span class="atlas-weight-pill">${escapeHtml(s.weightHint)}: ${h.suggestedWeight}/3</span>` : ""}
          </div>
          <div style="font-size:13px;margin-bottom:4px;">${escapeHtml(h.focus[lang] || h.focus.vi)}</div>
          ${h.evidence?.length ? `<ul class="atlas-evidence-list">${h.evidence.map((ev) => `<li>${escapeHtml(ev)}</li>`).join("")}</ul>` : ""}
          ${h.certs
            .map(
              (c) => `
            <div class="atlas-cert-card">
              <div class="atlas-cert-head">
                <div>
                  <div class="atlas-cert-name">${escapeHtml(c.name)}</div>
                  <div class="atlas-cert-issuer">${escapeHtml(c.issuer)}</div>
                </div>
                <span class="atlas-cert-status">${escapeHtml(s.unverified)}</span>
              </div>
              <div class="atlas-cert-grid">
                <div class="atlas-cert-box atlas-cert-box--take"><strong>${escapeHtml(s.takeWhen)}</strong>${escapeHtml(c.takeWhen)}</div>
                <div class="atlas-cert-box atlas-cert-box--skip"><strong>${escapeHtml(s.skipWhen)}</strong>${escapeHtml(c.skipWhen)}</div>
              </div>
              ${c.altEvidence?.length ? `<div class="atlas-cert-box atlas-cert-box--alt"><strong>${escapeHtml(s.altEvidence)}</strong>${escapeHtml(c.altEvidence.join(" · "))}</div>` : ""}
            </div>
          `
            )
            .join("")}
        </div>
      `
        )
        .join("")}
    </div>
    <div class="atlas-link-card"><h4>${escapeHtml(s.extensions)}</h4><div class="atlas-chip-list">${spec.extensionPoints.map((x) => `<span class="atlas-chip">${escapeHtml(x)}</span>`).join("")}</div></div>
    <div class="atlas-link-card"><h4>${escapeHtml(s.related)}</h4><div class="atlas-chip-list">${spec.relatedSpecializations.map((rid) => (byId[rid] ? `<button class="atlas-chip atlas-chip--nav" type="button" data-atlas-rel="${escapeHtml(rid)}">${escapeHtml(shortTitle(byId[rid], lang))}</button>` : "")).join("")}</div></div>
  `;

  bd.classList.add("is-open");
  bd.setAttribute("aria-hidden", "false");
  if (!lastTriggerEl && document.activeElement instanceof HTMLElement) lastTriggerEl = document.activeElement;
  const closeDrawerBtn = drawer.querySelector("#atlas-close-drawer");
  closeDrawerBtn?.addEventListener("click", closeDrawer);
  setTimeout(() => closeDrawerBtn?.focus(), 20);
  drawer.querySelectorAll("[data-atlas-rel]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const rid = btn.getAttribute("data-atlas-rel");
      if (!rid) return;
      state.expandedSpecs.add(rid);
      renderMap();
      focusNode(rid);
      openDrawer(rid);
    });
  });
  drawer.scrollTop = 0;
}

function openCompass() {
  if (!atlasData) return;
  const modal = qEl("#atlas-compass-modal");
  const bd = qEl("#atlas-compass-backdrop");
  if (!modal || !bd) return;
  const lang = currentLang();
  const s = strings();
  const q = atlasData.orientation.questions[0];

  modal.innerHTML = `
    <div class="atlas-modal-head">
      <h3 class="atlas-modal-title">${escapeHtml(s.compassTitle)}</h3>
      <button class="atlas-close-btn" id="atlas-close-compass" type="button" aria-label="Close">×</button>
    </div>
    <p style="margin:0;font-size:13px;color:var(--muted);">${escapeHtml(atlasData.orientation.note[lang] || atlasData.orientation.note.vi)}</p>
    <div style="font-size:14px;font-weight:700;">${escapeHtml(q.text[lang] || q.text.vi)}</div>
    <div>
      ${q.options
        .map(
          (opt) => `
        <button class="atlas-compass-opt" type="button" data-atlas-matches="${escapeHtml(JSON.stringify(opt.matches))}">
          ${escapeHtml(opt.label[lang] || opt.label.vi)}
        </button>
      `
        )
        .join("")}
    </div>
  `;

  bd.classList.add("is-open");
  bd.setAttribute("aria-hidden", "false");
  if (!lastTriggerEl && document.activeElement instanceof HTMLElement) lastTriggerEl = document.activeElement;
  const closeCompassBtn = modal.querySelector("#atlas-close-compass");
  closeCompassBtn?.addEventListener("click", closeCompass);
  setTimeout(() => closeCompassBtn?.focus(), 20);
  modal.querySelectorAll("[data-atlas-matches]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const matches = JSON.parse(btn.getAttribute("data-atlas-matches") || "[]");
      state.compassMatches = new Set(matches);
      state.activeLens = "all";
      matches.forEach((id) => state.expandedSpecs.add(id));
      closeCompass();
      renderLenses();
      renderMap();
      fitAtlasView();
    });
  });
}

function openCompare() {
  if (!atlasData) return;
  const modal = qEl("#atlas-compare-modal");
  const bd = qEl("#atlas-compare-backdrop");
  if (!modal || !bd) return;

  const lang = currentLang();
  const s = strings();
  const specs = atlasData.specializations;
  const byId = Object.fromEntries(specs.map((x) => [x.id, x]));
  const a = byId[state.cmpA] || specs[0];
  const b = byId[state.cmpB] || specs[1];
  const sharedF = a.fundamentals.filter((f) => b.fundamentals.includes(f));
  const onlyAF = a.fundamentals.filter((f) => !sharedF.includes(f));
  const onlyBF = b.fundamentals.filter((f) => !sharedF.includes(f));

  modal.innerHTML = `
    <div class="atlas-modal-head">
      <h3 class="atlas-modal-title">${SVG_COMPARE}<span>${escapeHtml(s.compareTitle)}</span></h3>
      <button class="atlas-close-btn" id="atlas-close-compare" type="button" aria-label="Close">×</button>
    </div>
    <div class="atlas-preset-row">
      ${(atlasData.comparePresets || [])
        .map(
          (p) =>
            `<button class="atlas-preset-btn" type="button" data-atlas-pa="${escapeHtml(p.a)}" data-atlas-pb="${escapeHtml(p.b)}">${escapeHtml(p.label[lang] || p.label.vi)}</button>`
        )
        .join("")}
    </div>
    <div class="atlas-compare-controls">
      ${renderAtlasDropdown({ side: "A", specs, selectedId: a.id, otherId: b.id, lang })}
      <button class="atlas-swap-btn" id="atlas-swap-cmp" type="button" title="Swap A ↔ B">⇄</button>
      ${renderAtlasDropdown({ side: "B", specs, selectedId: b.id, otherId: a.id, lang })}
    </div>
    <table class="atlas-cmp-table">
      <tr>
        <th>${escapeHtml(s.coreProblem)}</th>
        <td>${escapeHtml(a.coreProblem[lang] || a.coreProblem.vi)}</td>
        <td>${escapeHtml(b.coreProblem[lang] || b.coreProblem.vi)}</td>
      </tr>
      <tr>
        <th>${escapeHtml(s.sharedFund)}</th>
        <td colspan="2"><div class="atlas-chip-list">${sharedF.length ? sharedF.map((f) => `<span class="atlas-chip atlas-chip--shared" title="${escapeHtml(f)}">${escapeHtml(resolveFundamentalLabel(f, lang))}</span>`).join("") : "—"}</div></td>
      </tr>
      <tr>
        <th>${escapeHtml(s.uniqueFund)}</th>
        <td><div class="atlas-chip-list">${onlyAF.map((f) => `<span class="atlas-chip" title="${escapeHtml(f)}">${escapeHtml(resolveFundamentalLabel(f, lang))}</span>`).join("")}</div></td>
        <td><div class="atlas-chip-list">${onlyBF.map((f) => `<span class="atlas-chip" title="${escapeHtml(f)}">${escapeHtml(resolveFundamentalLabel(f, lang))}</span>`).join("")}</div></td>
      </tr>
      <tr>
        <th>${escapeHtml(s.modern)}</th>
        <td><div class="atlas-chip-list">${a.modern.map((m) => `<span class="atlas-chip" title="${escapeHtml(m)}">${escapeHtml(resolveModernLabel(m, lang))}</span>`).join("")}</div></td>
        <td><div class="atlas-chip-list">${b.modern.map((m) => `<span class="atlas-chip" title="${escapeHtml(m)}">${escapeHtml(resolveModernLabel(m, lang))}</span>`).join("")}</div></td>
      </tr>
      <tr>
        <th>${escapeHtml(s.roles)}</th>
        <td><div class="atlas-chip-list">${(a.roles || []).map((r) => `<span class="atlas-chip atlas-chip--role" title="${escapeHtml(r)}">${escapeHtml(resolveRoleLabel(r, lang, atlasData.careerRoles))}</span>`).join("")}</div></td>
        <td><div class="atlas-chip-list">${(b.roles || []).map((r) => `<span class="atlas-chip atlas-chip--role" title="${escapeHtml(r)}">${escapeHtml(resolveRoleLabel(r, lang, atlasData.careerRoles))}</span>`).join("")}</div></td>
      </tr>
      <tr>
        <th>${escapeHtml(s.evidenceRow)}</th>
        <td>${escapeHtml((a.horizons.find((h) => h.level === "practitioner")?.evidence || [])[0] || "—")}</td>
        <td>${escapeHtml((b.horizons.find((h) => h.level === "practitioner")?.evidence || [])[0] || "—")}</td>
      </tr>
      <tr>
        <th>${escapeHtml(s.extRow)}</th>
        <td><div class="atlas-chip-list">${(a.extensionPoints || []).map((x) => `<span class="atlas-chip">${escapeHtml(x)}</span>`).join("")}</div></td>
        <td><div class="atlas-chip-list">${(b.extensionPoints || []).map((x) => `<span class="atlas-chip">${escapeHtml(x)}</span>`).join("")}</div></td>
      </tr>
    </table>
  `;

  bd.classList.add("is-open");
  bd.setAttribute("aria-hidden", "false");
  if (!lastTriggerEl && document.activeElement instanceof HTMLElement) lastTriggerEl = document.activeElement;
  const closeCompareBtn = modal.querySelector("#atlas-close-compare");
  closeCompareBtn?.addEventListener("click", closeCompare);
  setTimeout(() => closeCompareBtn?.focus(), 20);
  modal.querySelector("#atlas-swap-cmp")?.addEventListener("click", () => {
    const tmp = state.cmpA;
    state.cmpA = state.cmpB;
    state.cmpB = tmp;
    openCompare();
  });
  modal.querySelectorAll("[data-atlas-pa]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.cmpA = btn.getAttribute("data-atlas-pa") || state.cmpA;
      state.cmpB = btn.getAttribute("data-atlas-pb") || state.cmpB;
      openCompare();
    });
  });

  wireAtlasDropdowns(modal, (side, val) => {
    if (side === "A") {
      if (val === state.cmpB) state.cmpB = state.cmpA;
      state.cmpA = val;
    } else {
      if (val === state.cmpA) state.cmpA = state.cmpB;
      state.cmpB = val;
    }
    openCompare();
  });
}

function syncStrings() {
  if (!mountedEl) return;
  const s = strings();
  const setText = (sel, txt) => {
    const el = qEl(sel);
    if (el) el.textContent = txt;
  };
  const searchEl = /** @type {HTMLInputElement | null} */ (qEl("#atlas-search-input"));
  if (searchEl) { searchEl.placeholder = s.searchPlaceholder; searchEl.setAttribute("aria-label", s.searchPlaceholder); }
  const setBtn = (sel, icon, txt) => { const el = qEl(sel); if (el) el.innerHTML = `${icon}<span>${escapeHtml(txt)}</span>`; };
  setBtn("#atlas-compass-btn", SVG_COMPASS, s.compassBtn);
  setBtn("#atlas-compare-btn", SVG_COMPARE, s.compareBtn);
  setBtn("#atlas-clear-compass", SVG_CLOSE, s.clearFilter);
  setText("#atlas-btn-collapse", s.collapse);
  setText("#atlas-btn-expand1", s.expand1);
  setText("#atlas-btn-expand-all", s.expandAll);
  setText("#atlas-btn-fit", s.fit);
  setText("#atlas-leg-spec", s.legSpec);
  setText("#atlas-leg-cert", s.legCert);
  setText("#atlas-leg-ext", s.legExt);
  const infoBtn = qEl("#atlas-info-btn");
  if (infoBtn) { infoBtn.setAttribute("aria-label", s.infoLabel); infoBtn.setAttribute("title", s.infoLabel); }
  renderLenses();
}

function renderShell(el) {
  el.innerHTML = `
    <div class="atlas-topbar">
      <div class="atlas-lens-bar" id="atlas-lens-bar"></div>
      <div class="atlas-actions">
        <button class="atlas-btn atlas-btn--accent" id="atlas-compass-btn" type="button">${SVG_COMPASS}<span>La bàn</span></button>
        <button class="atlas-btn" id="atlas-compare-btn" type="button">${SVG_COMPARE}<span>So sánh</span></button>
        <div class="atlas-search-wrap">
          <span class="atlas-search-ico" aria-hidden="true">⌕</span>
          <input id="atlas-search-input" class="atlas-search-input" type="search" aria-label="Tìm nhánh, vai trò, chứng chỉ" placeholder="Tìm nhánh, vai trò, chứng chỉ..." />
        </div>
      </div>
    </div>

    <button class="atlas-clear-filter" id="atlas-clear-compass" type="button">${SVG_CLOSE}<span>Bỏ lọc gợi ý</span></button>
    <div class="atlas-empty-pill" id="atlas-empty-pill" role="status" aria-live="polite"></div>

    <div class="atlas-viewport" id="atlas-viewport">
      <div class="atlas-stage" id="atlas-stage">
        <svg class="atlas-edges" id="atlas-edges"></svg>
        <div id="atlas-nodes"></div>
      </div>
    </div>

    <div class="atlas-legend">
      <div class="atlas-leg-item"><span class="atlas-leg-swatch" style="background:var(--surface);border-style:solid;"></span><span id="atlas-leg-spec">Lĩnh vực</span></div>
      <div class="atlas-leg-item"><span class="atlas-leg-swatch" style="background:var(--surface);border-style:dashed;"></span><span id="atlas-leg-cert">Chứng chỉ</span></div>
      <div class="atlas-leg-item"><span class="atlas-leg-swatch" style="background:var(--accent-soft);border-color:var(--accent);"></span><span id="atlas-leg-ext">Mở rộng</span></div>
    </div>

    <div class="atlas-toolbar">
      <button class="atlas-tb-btn" id="atlas-btn-collapse" type="button">Thu gọn</button>
      <button class="atlas-tb-btn" id="atlas-btn-expand1" type="button">Mở bậc sâu</button>
      <button class="atlas-tb-btn" id="atlas-btn-expand-all" type="button">Mở toàn bộ</button>
      <span class="atlas-tb-sep"></span>
      <button class="atlas-tb-btn" id="atlas-btn-zoom-out" type="button" aria-label="Zoom out">−</button>
      <span class="atlas-zoom-lbl" id="atlas-zoom-lbl">100%</span>
      <button class="atlas-tb-btn" id="atlas-btn-zoom-in" type="button" aria-label="Zoom in">+</button>
      <button class="atlas-tb-btn" id="atlas-btn-fit" type="button">Vừa màn hình</button>
    </div>

    <button class="atlas-info-fab" id="atlas-info-btn" type="button" aria-label="Giới thiệu về Atlas" title="Giới thiệu về Atlas">${SVG_INFO}</button>

  `;

  // Portal overlays directly to <body> so #wp-header can never overlap them.
  const portalConfigs = [
    ["atlas-drawer-backdrop", "atlas-backdrop", '<aside class="atlas-drawer" id="atlas-drawer" role="dialog" aria-modal="true"></aside>'],
    ["atlas-compass-backdrop", "atlas-modal-backdrop", '<div class="atlas-modal" id="atlas-compass-modal" role="dialog" aria-modal="true"></div>'],
    ["atlas-compare-backdrop", "atlas-modal-backdrop", '<div class="atlas-modal atlas-modal--wide" id="atlas-compare-modal" role="dialog" aria-modal="true"></div>'],
    ["atlas-info-backdrop", "atlas-modal-backdrop", '<div class="atlas-modal" id="atlas-info-modal" role="dialog" aria-modal="true"></div>'],
  ];
  portalConfigs.forEach(([id, cls, inner]) => {
    let node = document.getElementById(id);
    if (!node) {
      node = document.createElement("div");
      node.id = id;
      node.className = cls;
      node.setAttribute("aria-hidden", "true");
      node.innerHTML = inner;
      document.body.appendChild(node);
    }
  });
}

function wireEvents() {
  const vp = qEl("#atlas-viewport");
  if (!vp) return;

  window.addEventListener("pointermove", (e) => {
    if (!activeNodeDrag) return;
    const dScreenX = e.clientX - activeNodeDrag.startX;
    const dScreenY = e.clientY - activeNodeDrag.startY;
    if (Math.hypot(dScreenX, dScreenY) > 4) activeNodeDrag.moved = true;
    if (!activeNodeDrag.moved) return;
    state.nodeOffsets.set(activeNodeDrag.specId, {
      dx: activeNodeDrag.baseDx + dScreenX / state.zoom,
      dy: activeNodeDrag.baseDy + dScreenY / state.zoom,
    });
    renderMap();
  });

  const endNodeDrag = () => {
    if (!activeNodeDrag) return;
    const { specId, moved } = activeNodeDrag;
    activeNodeDrag = null;
    if (moved) {
      suppressClickSpecId = specId;
      setTimeout(() => { if (suppressClickSpecId === specId) suppressClickSpecId = null; }, 120);
    }
    renderMap();
  };
  window.addEventListener("pointerup", endNodeDrag);
  window.addEventListener("pointercancel", endNodeDrag);

  vp.addEventListener("pointerdown", (e) => {
    if (e.target.closest?.(".atlas-toggle-btn")) return;
    isDragging = true;
    movedDuringDrag = false;
    startX = e.clientX;
    startY = e.clientY;
    originPanX = state.panX;
    originPanY = state.panY;
    vp.classList.add("is-grabbing");
  });

  window.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) movedDuringDrag = true;
    state.panX = originPanX + dx;
    state.panY = originPanY + dy;
    applyTransform();
  });

  window.addEventListener("pointerup", () => {
    if (!isDragging) return;
    isDragging = false;
    vp.classList.remove("is-grabbing");
    setTimeout(() => {
      movedDuringDrag = false;
    }, 20);
  });

  vp.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const rect = vp.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const nextZoom = Math.min(2.0, Math.max(0.24, state.zoom * (e.deltaY < 0 ? 1.12 : 0.89)));
      const wx = (mx - state.panX) / state.zoom;
      const wy = (my - state.panY) / state.zoom;
      state.zoom = nextZoom;
      state.panX = mx - wx * nextZoom;
      state.panY = my - wy * nextZoom;
      applyTransform();
    },
    { passive: false }
  );

  qEl("#atlas-btn-collapse")?.addEventListener("click", () => {
    state.expandedSpecs.clear();
    state.nodeOffsets.clear();
    state.expandedHorizons.clear();
    renderMap();
    fitAtlasView();
  });
  qEl("#atlas-btn-expand1")?.addEventListener("click", () => {
    state.expandedHorizons.clear();
    (atlasData?.specializations || []).forEach((s) => state.expandedSpecs.add(s.id));
    renderMap();
    fitAtlasView();
  });
  qEl("#atlas-btn-expand-all")?.addEventListener("click", () => {
    (atlasData?.specializations || []).forEach((s) => {
      state.expandedSpecs.add(s.id);
      s.horizons.forEach((h) => state.expandedHorizons.add(`${s.id}::${h.level}`));
    });
    renderMap();
    fitAtlasView();
  });
  qEl("#atlas-btn-zoom-in")?.addEventListener("click", () => {
    state.zoom = Math.min(2.0, state.zoom * 1.18);
    applyTransform();
  });
  qEl("#atlas-btn-zoom-out")?.addEventListener("click", () => {
    state.zoom = Math.max(0.24, state.zoom / 1.18);
    applyTransform();
  });
  qEl("#atlas-btn-fit")?.addEventListener("click", () => { state.nodeOffsets.clear(); renderMap(); fitAtlasView(); });
  qEl("#atlas-compass-btn")?.addEventListener("click", openCompass);
  qEl("#atlas-compare-btn")?.addEventListener("click", openCompare);
  qEl("#atlas-info-btn")?.addEventListener("click", openInfo);
  qEl("#atlas-clear-compass")?.addEventListener("click", () => {
    state.compassMatches = null;
    renderMap();
  });

  qEl("#atlas-search-input")?.addEventListener("input", (e) => {
    state.query = /** @type {HTMLInputElement} */ (e.target).value;
    const needle = state.query.trim().toLowerCase();
    if (needle && atlasData) {
      atlasData.specializations.forEach((s) => {
        const hitCert = s.horizons.some((h) =>
          h.certs.some((c) => `${c.name} ${c.issuer}`.toLowerCase().includes(needle))
        );
        const hitExt = s.extensionPoints.some((ep) => ep.toLowerCase().includes(needle));
        if (hitCert || hitExt) {
          state.expandedSpecs.add(s.id);
          s.horizons.forEach((h) => {
            if (
              h.certs.some((c) => `${c.name} ${c.issuer}`.toLowerCase().includes(needle)) ||
              (h.level === "frontier" && hitExt)
            ) {
              state.expandedHorizons.add(`${s.id}::${h.level}`);
            }
          });
        }
      });
    }
    renderMap();
  });

  qEl("#atlas-drawer-backdrop")?.addEventListener("click", (e) => {
    if (e.target === qEl("#atlas-drawer-backdrop")) closeDrawer();
  });
  qEl("#atlas-compass-backdrop")?.addEventListener("click", (e) => {
    if (e.target === qEl("#atlas-compass-backdrop")) closeCompass();
  });
  qEl("#atlas-compare-backdrop")?.addEventListener("click", (e) => {
    if (e.target === qEl("#atlas-compare-backdrop")) closeCompare();
  });
  qEl("#atlas-info-backdrop")?.addEventListener("click", (e) => {
    if (e.target === qEl("#atlas-info-backdrop")) closeInfo();
  });


  document.addEventListener("keydown", (e) => {
    if (e.isComposing || e.keyCode === 229) return;
    const activeBd = ["#atlas-info-backdrop", "#atlas-compare-backdrop", "#atlas-compass-backdrop", "#atlas-drawer-backdrop"]
      .map((sel) => qEl(sel))
      .find((bd) => bd && bd.classList.contains("is-open"));
    if (!activeBd) return;

    if (e.key === "Escape") {
      if (activeBd.id === "atlas-info-backdrop") closeInfo();
      else if (activeBd.id === "atlas-compare-backdrop") closeCompare();
      else if (activeBd.id === "atlas-compass-backdrop") closeCompass();
      else closeDrawer();
      return;
    }

    if (e.key === "Tab") {
      const focusables = [...activeBd.querySelectorAll('button:not([disabled]), input:not([disabled]), [href], [tabindex="0"]')]
        .filter((el) => /** @type {HTMLElement} */ (el).offsetParent !== null);
      if (!focusables.length) return;
      const first = /** @type {HTMLElement} */ (focusables[0]);
      const last = /** @type {HTMLElement} */ (focusables[focusables.length - 1]);
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  window.addEventListener("resize", () => {
    if (mountedEl && !mountedEl.classList.contains("is-hidden")) {
      fitAtlasView();
    }
  });
}

/**
 * Idempotently mounts the Atlas Mind Map inside #atlas-view.
 * @param {HTMLElement | null} el
 */
export async function mountAtlasView(el) {
  if (!el) return;
  if (mountedEl === el && atlasData) {
    syncStrings();
    renderMap();
    requestAnimationFrame(fitAtlasView);
    return;
  }

  mountedEl = el;
  renderShell(el);
  wireEvents();
  syncStrings();

  const nodesElInit = qEl("#atlas-nodes");
  if (nodesElInit && !atlasData) {
    nodesElInit.innerHTML = `<div class="atlas-state-box" role="status" aria-live="polite">${escapeHtml(strings().loading)}</div>`;
  }
  try {
    await loadAtlasData();
  } catch (err) {
    console.error("Atlas load failed:", err);
    const nodesEl = qEl("#atlas-nodes");
    if (nodesEl) {
      nodesEl.innerHTML = `<div class="atlas-state-box" role="alert"><p style="margin:0;">${escapeHtml(strings().loadError)}</p><button type="button" class="atlas-btn atlas-btn--accent" id="atlas-retry-btn">${escapeHtml(strings().retry)}</button></div>`;
      nodesEl.querySelector("#atlas-retry-btn")?.addEventListener("click", () => {
        mountedEl = null;
        mountAtlasView(el);
      });
    }
    return;
  }

  syncStrings();
  renderMap();
  requestAnimationFrame(fitAtlasView);
  if (stopLangEffect) stopLangEffect();
  stopLangEffect = effect(() => {
    void langSignal();
    syncStrings();
    renderMap();
    if (state.selectedSpecId) openDrawer(state.selectedSpecId);
  });
}
