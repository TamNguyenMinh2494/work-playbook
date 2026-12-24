import { langSignal, i18nConfigSignal, getDomainLabel, t } from "../core/i18n.js";
import { escapeHtml } from "./markdown.js";
import { pickLocaleText } from "../firebase-client.js";
import { buildBm25Index, queryBm25 } from "../core/algo-engine.js";
import {
  INTERACTIVE_LAB_IDS,
  CORE_SIM_IDS,
  SDLC_SIM_IDS,
  SIM_META,
  getSimLabel,
} from "../features/labs/labs.catalog.js";
import {
  resolveRoleLabel,
  resolveFundamentalLabel,
  resolveModernLabel,
  resolveLabLabel,
} from "../features/atlas/atlas.labels.js";

const QUICK_TAGS = ["FDE", "DSA", "OWASP", "TCP", "SQL", "SDLC"];
const SCOPES = ["all", "lab", "atlas", "item"];
const RECENT_KEY = "wp_cmdk_recent_v1";
const MAX_RECENT = 6;

const SUGGESTED_PROMPTS = {
  vi: [
    { label: "Kiểm tra bảo mật API (OWASP)", query: "OWASP" },
    { label: "Thiết kế module: Coupling & Cohesion", query: "Coupling" },
    { label: "Tính điểm hòa vốn (BEP)", query: "BEP" },
    { label: "Quy hoạch động (Dynamic Programming)", query: "dynamic programming" },
    { label: "Chuẩn hóa CSDL & SQL", query: "SQL" },
    { label: "Xử lý sự cố & 5-Why RCA", query: "5-Why" },
  ],
  en: [
    { label: "API Security Checklist (OWASP)", query: "OWASP" },
    { label: "Modular Design: Coupling & Cohesion", query: "Coupling" },
    { label: "Break-even Analysis (BEP)", query: "BEP" },
    { label: "Dynamic Programming Guide", query: "dynamic programming" },
    { label: "SQL & 3NF Normalization", query: "SQL" },
    { label: "Incident RCA & 5-Why", query: "5-Why" },
  ],
};

const SVG_CLOSE =
  '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
const SVG_CLOCK =
  '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
const SVG_DOC =
  '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg>';
const SVG_LAB =
  '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6A2 2 0 0 0 19 18l-5-9V3"/><path d="M7.5 14h9"/></svg>';
const SVG_ATLAS =
  '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>';
const SVG_SPARKLE =
  '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9z"/></svg>';

function readRecentVisits() {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr.filter((r) => r && r.id && r.kind && r.title) : [];
  } catch {
    return [];
  }
}

export function recordRecentVisit(entry) {
  if (!entry || !entry.id || !entry.kind || !entry.title) return;
  try {
    const next = [
      {
        kind: entry.kind,
        id: entry.id,
        title: String(entry.title),
        sub: String(entry.sub || ""),
        ts: Date.now(),
      },
      ...readRecentVisits().filter((r) => !(r.kind === entry.kind && r.id === entry.id)),
    ].slice(0, MAX_RECENT);
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    /* ignore quota / private-mode storage errors */
  }
}

function clearRecentVisits() {
  try {
    localStorage.removeItem(RECENT_KEY);
  } catch {
    /* ignore */
  }
}

const LOCAL_STRINGS = {
  vi: {
    scopeAll: "Tất cả",
    scopeLab: "Labs",
    scopeAtlas: "Atlas",
    scopeItem: "Bài học",
    recentLabel: "Đã xem gần đây",
    clearRecent: "Xóa",
    recommendedLabel: "Đề xuất tìm kiếm",
    asideTitle: "Khám phá nhanh",
    asideDesc: "Gõ từ khóa hoặc chọn chủ đề phổ biến. Nhấn / hoặc Ctrl+K để mở nhanh bất cứ lúc nào.",
    quickLabel: "Gợi ý nhanh",
    clear: "Xóa",
    resultsCount: (n) => `${n} kết quả`,
    hintMove: "di chuyển",
    hintOpen: "mở",
    hintFilter: "lọc nhóm",
    hintClose: "đóng",
  },
  en: {
    scopeAll: "All",
    scopeLab: "Labs",
    scopeAtlas: "Atlas",
    scopeItem: "Docs",
    recentLabel: "Recently visited",
    clearRecent: "Clear",
    recommendedLabel: "Recommended searches",
    asideTitle: "Quick explore",
    asideDesc: "Type a keyword or pick a popular topic. Press / or Ctrl+K anytime to open search.",
    quickLabel: "Quick try",
    clear: "Clear",
    resultsCount: (n) => `${n} results`,
    hintMove: "navigate",
    hintOpen: "open",
    hintFilter: "scope",
    hintClose: "close",
  },
};

function getUi(lang) {
  return lang === "en" ? LOCAL_STRINGS.en : LOCAL_STRINGS.vi;
}

/** Lowercase and strip Vietnamese diacritics for forgiving matching. */
function normalizeText(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9\s/-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Build word-initials acronym (e.g. "Forward Deployed Engineer" -> "fde"). */
function buildAcronym(normalizedTarget) {
  const tokens = normalizedTarget.split(/[\s/-]+/).filter(Boolean);
  if (tokens.length < 2) return "";
  return tokens.map((tok) => tok[0]).join("");
}

/** Escape regex metacharacters. */
function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Safely highlight matching query terms in plain text using escaped HTML. */
function highlightMatch(rawText, rawQuery) {
  const text = String(rawText || "");
  const q = rawQuery.trim();
  if (!q) return escapeHtml(text);

  const tokens = q
    .split(/\s+/)
    .map((tok) => tok.trim())
    .filter((tok) => tok.length >= 2);
  if (!tokens.length) return escapeHtml(text);

  // Try direct case-insensitive highlight first (preserves Vietnamese diacritics nicely).
  const pattern = new RegExp(`(${tokens.map(escapeRegex).join("|")})`, "gi");
  const parts = text.split(pattern);
  if (parts.length > 1) {
    return parts
      .map((part, idx) =>
        idx % 2 === 1 ? `<mark class="cmdk-hl">${escapeHtml(part)}</mark>` : escapeHtml(part)
      )
      .join("");
  }

  // Fallback: diacritic-insensitive single-token span highlight.
  const normText = normalizeText(text);
  const normQ = normalizeText(tokens[0]);
  if (normQ && normText.includes(normQ) && text.length === normText.length) {
    const start = normText.indexOf(normQ);
    return (
      escapeHtml(text.slice(0, start)) +
      `<mark class="cmdk-hl">${escapeHtml(text.slice(start, start + normQ.length))}</mark>` +
      escapeHtml(text.slice(start + normQ.length))
    );
  }
  return escapeHtml(text);
}

/** Bounded Levenshtein edit distance for typo tolerance. */
function editDistance(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  if (Math.abs(a.length - b.length) > 2) return Infinity;
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const curr = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length];
}

/**
 * Precision-tuned fuzzy similarity score (0 = no match, higher = better).
 * Prioritizes exact, acronym (e.g. "FDE" -> "Forward Deployed Engineer"),
 * whole-word token matches, and suppresses noisy scattered subsequences for short acronyms.
 */
function fuzzyScore(rawQuery, rawTarget) {
  const q = normalizeText(rawQuery);
  const target = normalizeText(rawTarget);
  if (!q) return 1;
  if (!target) return 0;
  if (target === q) return 100;
  if (target.startsWith(q)) return 94;

  const qTokens = q.split(" ").filter(Boolean);
  const tTokens = target.split(/[\s/-]+/).filter(Boolean);

  // Exact acronym match (e.g. "fde" matching "forward deployed engineer")
  if (qTokens.length === 1 && q.length >= 2 && q.length <= 6) {
    const acr = buildAcronym(target);
    if (acr && (acr === q || acr.includes(q))) {
      return acr === q ? 92 : 84;
    }
  }

  // Whole-word exact match boost (essential for "FDE", "DSA", "SQL", "TCP", "API")
  if (qTokens.length === 1 && tTokens.includes(q)) return 90;

  if (target.includes(q)) {
    // Prefer longer queries matching cleanly inside target
    return q.length <= 3 ? 62 : 78;
  }

  let total = 0;
  let matched = 0;
  for (const qt of qTokens) {
    let best = 0;
    for (const tt of tTokens) {
      if (tt === qt) {
        best = 1.0;
        break;
      }
      if (tt.startsWith(qt) && (qt.length >= 2 || tt.length <= 3)) {
        best = Math.max(best, qt.length <= 2 ? 0.72 : 0.9);
        continue;
      }
      if (qt.length >= 3 && tt.includes(qt)) {
        best = Math.max(best, 0.74);
        continue;
      }
      if (qt.length >= 4 && tt.length >= 4) {
        const d = editDistance(qt, tt);
        if (d <= 2) {
          const maxLen = Math.max(qt.length, tt.length);
          const sim = 1 - d / maxLen;
          if (sim >= 0.65) best = Math.max(best, sim * 0.68);
        }
      } else if (qt.length === 3 && tt.length === 3 && editDistance(qt, tt) === 1) {
        best = Math.max(best, 0.45);
      }
    }
    if (best > 0) {
      matched++;
      total += best;
    }
  }

  if (matched === qTokens.length && qTokens.length > 0) {
    return Math.round(48 + (total / qTokens.length) * 30);
  }
  if (matched > 0 && qTokens.length > 1 && matched >= Math.ceil(qTokens.length / 2)) {
    return Math.round((matched / qTokens.length) * 32);
  }

  // Subsequence fallback ONLY for longer queries (>= 4 chars) to avoid noisy 2-3 char hits like "FDE".
  if (q.length >= 4 && q.length <= 8 && qTokens.length === 1) {
    let qi = 0;
    let firstIdx = -1;
    let lastIdx = -1;
    for (let ti = 0; ti < target.length && qi < q.length; ti++) {
      if (target[ti] === q[qi]) {
        if (firstIdx === -1) firstIdx = ti;
        lastIdx = ti;
        qi++;
      }
    }
    if (qi === q.length && lastIdx - firstIdx <= q.length * 2.5) return 24;
  }

  return 0;
}

/** Collects deep searchable snippets from an Atlas specialization record. */
function buildAtlasSearchFields(d, lang) {
  const fields = [
    { text: d.title?.vi || "", label: "", weight: 1.0 },
    { text: d.title?.en || "", label: "", weight: 1.0 },
    { text: d.summary?.vi || "", label: "", weight: 0.9 },
    { text: d.summary?.en || "", label: "", weight: 0.9 },
    { text: d.coreProblem?.vi || "", label: lang === "vi" ? "Bài toán cốt lõi" : "Core problem", weight: 0.85 },
    { text: d.coreProblem?.en || "", label: lang === "vi" ? "Bài toán cốt lõi" : "Core problem", weight: 0.85 },
  ];
  (d.roles || []).forEach((rid) => {
    const label = resolveRoleLabel(rid, lang);
    fields.push({
      text: `${rid} ${resolveRoleLabel(rid, "vi")} ${resolveRoleLabel(rid, "en")}`,
      label,
      weight: 1.06,
    });
  });
  (d.fundamentals || []).forEach((fid) => {
    fields.push({
      text: `${fid} ${resolveFundamentalLabel(fid, "vi")} ${resolveFundamentalLabel(fid, "en")}`,
      label: resolveFundamentalLabel(fid, lang),
      weight: 0.95,
    });
  });
  (d.modern || []).forEach((mid) => {
    fields.push({
      text: `${mid} ${resolveModernLabel(mid, "vi")} ${resolveModernLabel(mid, "en")}`,
      label: resolveModernLabel(mid, lang),
      weight: 0.95,
    });
  });
  (d.labs || []).forEach((lid) => {
    fields.push({
      text: `${lid} ${resolveLabLabel(lid, "vi")} ${resolveLabLabel(lid, "en")}`,
      label: resolveLabLabel(lid, lang),
      weight: 0.9,
    });
  });
  (d.extensionPoints || []).forEach((ep) => fields.push({ text: ep, label: ep, weight: 0.85 }));
  (d.horizons || []).forEach((hz) => {
    fields.push({
      text: `${hz.label?.vi || ""} ${hz.label?.en || ""} ${hz.focus?.vi || ""} ${hz.focus?.en || ""}`,
      label: hz.label?.[lang] || "",
      weight: 0.85,
    });
    (hz.certs || []).forEach((c) => {
      fields.push({
        text: `${c.name || ""} ${c.issuer || ""}`,
        label: c.name?.split(" / ")[0] || "",
        weight: 0.95,
      });
    });
  });
  return fields;
}

export function initCmdk(ctx) {
  let activeIdx = 0;
  let activeScope = "all";
  let rows = [];

  const modal = document.getElementById("cmdk-modal");
  const panel = modal?.querySelector(".cmdk-panel");
  const head = modal?.querySelector(".cmdk-head");
  const input = document.getElementById("cmdk-input");
  const resultsEl = document.getElementById("cmdk-results");
  if (!modal || !panel || !head || !input || !resultsEl) {
    return { open: () => {}, close: () => {} };
  }

  // Upgrade modal chrome dynamically without altering hub.html structure.
  let clearBtn = head.querySelector("#cmdk-clear");
  if (!clearBtn) {
    clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.id = "cmdk-clear";
    clearBtn.className = "cmdk-clear is-hidden";
    clearBtn.setAttribute("aria-label", "Clear search");
    clearBtn.innerHTML = SVG_CLOSE;
    const escKbd = head.querySelector(".cmdk-kbd");
    head.insertBefore(clearBtn, escKbd || null);
  }

  let scopeBar = panel.querySelector("#cmdk-scopes");
  if (!scopeBar) {
    scopeBar = document.createElement("div");
    scopeBar.id = "cmdk-scopes";
    scopeBar.className = "cmdk-scopes";
    scopeBar.setAttribute("role", "tablist");
    panel.insertBefore(scopeBar, resultsEl);
  }

  let bodyWrap = panel.querySelector("#cmdk-body");
  let asideEl = panel.querySelector("#cmdk-aside");
  if (!bodyWrap) {
    bodyWrap = document.createElement("div");
    bodyWrap.id = "cmdk-body";
    bodyWrap.className = "cmdk-body";
    resultsEl.parentNode.insertBefore(bodyWrap, resultsEl);
    bodyWrap.appendChild(resultsEl);
    asideEl = document.createElement("aside");
    asideEl.id = "cmdk-aside";
    asideEl.className = "cmdk-aside";
    bodyWrap.appendChild(asideEl);
  }

  let footer = panel.querySelector("#cmdk-footer");
  if (!footer) {
    footer = document.createElement("div");
    footer.id = "cmdk-footer";
    footer.className = "cmdk-footer";
    panel.appendChild(footer);
  }

  function close() {
    modal.classList.add("is-hidden");
  }

  function scrollActiveIntoView() {
    const activeBtn = resultsEl.querySelector(`[data-cmdk-idx="${activeIdx}"]`);
    if (activeBtn && typeof activeBtn.scrollIntoView === "function") {
      activeBtn.scrollIntoView({ block: "nearest" });
    }
  }

  function renderChrome(ui, q, counts, totalVisible) {
    clearBtn.classList.toggle("is-hidden", !q);

    const labels = {
      all: ui.scopeAll,
      lab: ui.scopeLab,
      atlas: ui.scopeAtlas,
      item: ui.scopeItem,
    };

    scopeBar.innerHTML = SCOPES.map((sc) => {
      const count = counts[sc] ?? 0;
      const showCount = Boolean(q) && sc !== "all";
      return `<button type="button" role="tab" aria-selected="${sc === activeScope}" class="cmdk-scope ${sc === activeScope ? "is-active" : ""}" data-cmdk-scope="${sc}">
        <span>${escapeHtml(labels[sc])}</span>${showCount ? `<span class="cmdk-scope__count">${count}</span>` : ""}
      </button>`;
    }).join("");

    footer.innerHTML = `
      <div class="cmdk-hints">
        <span><kbd>↑↓</kbd> ${escapeHtml(ui.hintMove)}</span>
        <span><kbd>Enter</kbd> ${escapeHtml(ui.hintOpen)}</span>
        <span><kbd>Tab</kbd> ${escapeHtml(ui.hintFilter)}</span>
        <span><kbd>Esc</kbd> ${escapeHtml(ui.hintClose)}</span>
      </div>
      <span class="cmdk-count">${q ? escapeHtml(ui.resultsCount(totalVisible)) : ""}</span>
    `;

    if (asideEl) {
      const prompts = SUGGESTED_PROMPTS[langSignal() === "en" ? "en" : "vi"];
      asideEl.innerHTML = `
        <div class="cmdk-aside__head">
          <span class="cmdk-aside__icon">${SVG_SPARKLE}</span>
          <span>${escapeHtml(ui.asideTitle)}</span>
        </div>
        <p class="cmdk-aside__desc">${escapeHtml(ui.asideDesc)}</p>
        <div class="cmdk-aside__chips">
          ${prompts
            .map(
              (p) =>
                `<button type="button" class="cmdk-prompt" data-cmdk-tag="${escapeHtml(p.query)}">${escapeHtml(p.label)}</button>`
            )
            .join("")}
        </div>
      `;
    }
  }

  let bm25Cache = { itemsRef: null, domainsLen: -1, lang: "", index: null };
  function getItemBm25Index(items, domains, lang, fallbackOrder) {
    if (
      bm25Cache.index &&
      bm25Cache.itemsRef === items &&
      bm25Cache.domainsLen === domains.length &&
      bm25Cache.lang === lang
    ) {
      return bm25Cache.index;
    }
    const index = buildBm25Index(items, (it) => {
      const activeTitle = pickLocaleText(it.titles, lang, fallbackOrder) || it.slug || "";
      const allTitles = it.titles && typeof it.titles === "object" ? Object.values(it.titles).join(" ") : "";
      const allSummaries = it.summaries && typeof it.summaries === "object" ? Object.values(it.summaries).join(" ") : "";
      const domLabel = getDomainLabel(it.domain, domains.find((d) => d.id === it.domain));
      return [
        { text: activeTitle, weight: 3.5 },
        { text: allTitles, weight: 2.5 },
        { text: (it.tags || []).join(" "), weight: 3.0 },
        { text: it.slug || "", weight: 2.2 },
        { text: domLabel, weight: 1.8 },
        { text: allSummaries, weight: 1.2 },
      ];
    });
    bm25Cache = { itemsRef: items, domainsLen: domains.length, lang, index };
    return index;
  }

  function render(query = "") {
    const lang = langSignal();
    const ui = getUi(lang);
    const cfg = i18nConfigSignal();
    const q = query.trim();
    const items = ctx.getItems() || [];
    const domains = ctx.getDomains() || [];
    const atlasDomains = typeof ctx.getAtlasDomains === "function" ? ctx.getAtlasDomains() || [] : [];

    const labAll = [...INTERACTIVE_LAB_IDS, ...CORE_SIM_IDS, ...SDLC_SIM_IDS]
      .map((id) => {
        const title = getSimLabel(id, lang);
        const sub = SIM_META[id]?.period || "Lab";
        const score = q ? Math.max(fuzzyScore(q, title), fuzzyScore(q, id), fuzzyScore(q, sub)) : 1;
        return { kind: "lab", id, title, sub, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score);

    const atlasAll = q
      ? atlasDomains
          .map((d) => {
            const title = (d.title?.[lang] || d.title?.vi || d.title?.en || d.id).split(" (")[0];
            let bestScore = 0;
            let hint = "";
            for (const f of buildAtlasSearchFields(d, lang)) {
              const rawSc = fuzzyScore(q, f.text);
              if (rawSc <= 0) continue;
              const sc = rawSc * (f.weight || 1);
              if (sc > bestScore) {
                bestScore = sc;
                hint = f.label;
              }
            }
            return bestScore > 0
              ? { kind: "atlas", id: d.id, title, sub: hint ? `Atlas · ${hint}` : "Atlas", score: bestScore, raw: d }
              : null;
          })
          .filter(Boolean)
          .sort((a, b) => b.score - a.score)
      : [];

    const bm25Scores = q
      ? queryBm25(getItemBm25Index(items, domains, lang, cfg.fallbackOrder), q)
      : null;

    const itemAll = items
      .map((it, idx) => {
        const title = pickLocaleText(it.titles, lang, cfg.fallbackOrder) || it.slug;
        const sub = getDomainLabel(it.domain, domains.find((d) => d.id === it.domain));
        if (!q) return { kind: "item", id: it.id, title, sub, score: 1, raw: it };

        const qTokens = normalizeText(q).split(" ").filter((tok) => tok.length >= 2);
        const minMatches = qTokens.length <= 1 ? qTokens.length : Math.max(2, Math.ceil(qTokens.length * 0.6));
        const allTitlesForCov = it.titles && typeof it.titles === "object" ? Object.values(it.titles).join(" ") : "";
        const allSummariesForCov = it.summaries && typeof it.summaries === "object" ? Object.values(it.summaries).join(" ") : "";
        const haystackNorm = normalizeText(`${title} ${sub} ${it.slug || ""} ${(it.tags || []).join(" ")} ${allTitlesForCov} ${allSummariesForCov}`);
        const matchedCount = qTokens.filter((tok) => haystackNorm.includes(tok)).length;

        const bm25 = (bm25Scores && bm25Scores.get(idx)) || 0;
        if (bm25 > 0 && matchedCount >= minMatches) {
          const boost = fuzzyScore(q, title) >= 90 ? 25 : 0;
          return { kind: "item", id: it.id, title, sub, score: bm25 * 18 + boost, raw: it };
        }
        if (qTokens.length >= 2 && matchedCount < minMatches) {
          return { kind: "item", id: it.id, title, sub, score: 0, raw: it };
        }
        const allTitles = it.titles && typeof it.titles === "object" ? Object.values(it.titles).join(" ") : "";
        const score = Math.max(
          fuzzyScore(q, title),
          fuzzyScore(q, sub),
          fuzzyScore(q, it.slug || ""),
          fuzzyScore(q, (it.tags || []).join(" ")),
          fuzzyScore(q, allTitles) * 0.92
        );
        return { kind: "item", id: it.id, title, sub, score, raw: it };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score);

    const recentList = !q && activeScope === "all" ? readRecentVisits() : [];
    const labMatches = activeScope === "all" || activeScope === "lab" ? labAll.slice(0, q ? 10 : 4) : [];
    const atlasMatches =
      activeScope === "all" || activeScope === "atlas" ? atlasAll.slice(0, q ? 10 : 0) : [];
    const itemMatches = activeScope === "all" || activeScope === "item" ? itemAll.slice(0, q ? 12 : 5) : [];

    rows = [...recentList, ...labMatches, ...atlasMatches, ...itemMatches];
    renderChrome(
      ui,
      q,
      {
        all: labAll.length + atlasAll.length + itemAll.length,
        lab: labAll.length,
        atlas: atlasAll.length,
        item: itemAll.length,
      },
      rows.length
    );

    if (!rows.length) {
      resultsEl.innerHTML = `<div class="cmdk-empty">
        <p>${escapeHtml(t("cmdk_empty"))}</p>
        ${q ? `<button type="button" class="cmdk-empty__btn" data-cmdk-reset="1">${escapeHtml(ui.clear)}</button>` : ""}
      </div>`;
      return;
    }

    activeIdx = Math.min(activeIdx, Math.max(0, rows.length - 1));

    const getRowIcon = (kind, isRecent) => {
      if (isRecent) return SVG_CLOCK;
      if (kind === "lab") return SVG_LAB;
      if (kind === "atlas") return SVG_ATLAS;
      return SVG_DOC;
    };

    const renderRow = (r, flatIdx, isRecent = false) => `
      <button type="button" class="cmdk-row ${flatIdx === activeIdx ? "is-active" : ""}" data-cmdk-idx="${flatIdx}" role="option" aria-selected="${flatIdx === activeIdx}">
        <span class="cmdk-row__ico ${r.kind === "lab" ? "is-lab" : r.kind === "atlas" ? "is-atlas" : ""}">${getRowIcon(r.kind, isRecent)}</span>
        <span class="cmdk-row__main">
          <span class="cmdk-row__title">${highlightMatch(r.title, q)}</span>
          <span class="cmdk-row__sub">${escapeHtml(r.sub)}</span>
        </span>
        <span class="cmdk-badge ${r.kind === "lab" ? "is-lab" : r.kind === "atlas" ? "is-atlas" : ""}">${r.kind === "lab" ? "Lab" : r.kind === "atlas" ? "Atlas" : "Doc"}</span>
      </button>`;

    let html = "";
    let offset = 0;
    if (recentList.length) {
      html += `<div class="cmdk-group cmdk-group--row">
        <span>${escapeHtml(ui.recentLabel)}</span>
        <button type="button" class="cmdk-group__action" data-cmdk-clear-recent="1">${escapeHtml(ui.clearRecent)}</button>
      </div>`;
      html += recentList.map((r, i) => renderRow(r, i, true)).join("");
      offset += recentList.length;
    }

    if (!q) {
      html += `<div class="cmdk-quick">
        <span class="cmdk-quick__label">${escapeHtml(ui.quickLabel)}:</span>
        ${QUICK_TAGS.map(
          (tag) => `<button type="button" class="cmdk-quick__chip" data-cmdk-tag="${tag}">${tag}</button>`
        ).join("")}
      </div>`;
      html += `<div class="cmdk-group cmdk-group--accent">${SVG_SPARKLE}<span>${escapeHtml(ui.recommendedLabel)}</span></div>`;
      html += labMatches.map((r, i) => renderRow(r, offset + i)).join("");
      offset += labMatches.length;
      html += itemMatches.map((r, i) => renderRow(r, offset + i)).join("");
    } else {
      if (labMatches.length) {
        html += `<div class="cmdk-group">${escapeHtml(t("cmdk_group_labs"))}</div>`;
        html += labMatches.map((r, i) => renderRow(r, offset + i)).join("");
        offset += labMatches.length;
      }
      if (atlasMatches.length) {
        html += `<div class="cmdk-group">${escapeHtml(t("cmdk_group_atlas"))}</div>`;
        html += atlasMatches.map((r, i) => renderRow(r, offset + i)).join("");
        offset += atlasMatches.length;
      }
      if (itemMatches.length) {
        html += `<div class="cmdk-group">${escapeHtml(t("cmdk_group_items"))}</div>`;
        html += itemMatches.map((r, i) => renderRow(r, offset + i)).join("");
      }
    }
    resultsEl.innerHTML = html;
    scrollActiveIntoView();
  }

  function select(row) {
    if (!row) return;
    recordRecentVisit(row);
    close();
    if (row.kind === "item") ctx.onOpenItem(row.id);
    else if (row.kind === "atlas" && typeof ctx.onOpenAtlasDomain === "function") {
      ctx.onOpenAtlasDomain(row.id);
    } else ctx.onOpenLab(row.id);
  }

  function open() {
    modal.classList.remove("is-hidden");
    input.placeholder = t("cmdk_input_ph");
    input.value = "";
    activeScope = "all";
    activeIdx = 0;
    render("");
    setTimeout(() => input.focus(), 10);
  }

  input.setAttribute("spellcheck", "false");
  input.setAttribute("autocomplete", "off");
  input.setAttribute("autocorrect", "off");
  input.setAttribute("autocapitalize", "off");

  input.addEventListener("input", () => {
    activeIdx = 0;
    render(input.value);
  });

  clearBtn.addEventListener("click", () => {
    input.value = "";
    activeIdx = 0;
    render("");
    input.focus();
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      close();
      return;
    }
    const scopeBtn = e.target.closest("[data-cmdk-scope]");
    if (scopeBtn) {
      activeScope = scopeBtn.getAttribute("data-cmdk-scope") || "all";
      activeIdx = 0;
      render(input.value);
      input.focus();
      return;
    }
    const tagBtn = e.target.closest("[data-cmdk-tag]");
    if (tagBtn) {
      input.value = tagBtn.getAttribute("data-cmdk-tag") || "";
      activeIdx = 0;
      render(input.value);
      input.focus();
      return;
    }
    if (e.target.closest("[data-cmdk-clear-recent]")) {
      clearRecentVisits();
      activeIdx = 0;
      render(input.value);
      input.focus();
      return;
    }
    if (e.target.closest("[data-cmdk-reset]")) {
      input.value = "";
      activeScope = "all";
      activeIdx = 0;
      render("");
      input.focus();
      return;
    }
    const rowBtn = e.target.closest("[data-cmdk-idx]");
    if (rowBtn) select(rows[Number(rowBtn.getAttribute("data-cmdk-idx"))]);
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      open();
      return;
    }
    if (
      e.key === "/" &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey &&
      modal.classList.contains("is-hidden")
    ) {
      const tag = (document.activeElement?.tagName || "").toLowerCase();
      const editable = document.activeElement?.isContentEditable;
      if (tag !== "input" && tag !== "textarea" && tag !== "select" && !editable) {
        e.preventDefault();
        open();
        return;
      }
    }
    if (modal.classList.contains("is-hidden")) return;
    if (e.isComposing || e.keyCode === 229) return;
    if (e.key === "Escape") {
      close();
    } else if (e.key === "Tab") {
      e.preventDefault();
      const idx = SCOPES.indexOf(activeScope);
      activeScope = SCOPES[(idx + (e.shiftKey ? SCOPES.length - 1 : 1)) % SCOPES.length];
      activeIdx = 0;
      render(input.value);
    } else if (e.key === "ArrowDown") {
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