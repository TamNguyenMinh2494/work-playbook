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
import {
  resolveRoleLabel,
  resolveFundamentalLabel,
  resolveModernLabel,
  resolveLabLabel,
} from "../features/atlas/atlas.labels.js";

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

/** Bounded Levenshtein edit distance for typo tolerance. */
function editDistance(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  if (Math.abs(a.length - b.length) > 3) return 4;
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let curr = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length];
}

/**
 * Returns similarity score (0 = no match, higher = better match).
 * Supports exact, prefix, substring, multi-token, typo tolerance, and subsequence.
 */
function fuzzyScore(rawQuery, rawTarget) {
  const q = normalizeText(rawQuery);
  const target = normalizeText(rawTarget);
  if (!q) return 1;
  if (!target) return 0;
  if (target === q) return 100;
  if (target.startsWith(q)) return 90;
  if (target.includes(q)) return 75;

  const qTokens = q.split(" ").filter(Boolean);
  const tTokens = target.split(/[\s/-]+/).filter(Boolean);
  let total = 0;
  let matched = 0;

  for (const qt of qTokens) {
    let best = 0;
    for (const tt of tTokens) {
      if (tt === qt) {
        best = 1.0;
        break;
      }
      if (tt.startsWith(qt)) {
        best = Math.max(best, 0.9);
        continue;
      }
      if (tt.includes(qt)) {
        best = Math.max(best, 0.78);
        continue;
      }
      if (qt.length >= 3 && tt.length >= 3) {
        const d = editDistance(qt, tt);
        const maxLen = Math.max(qt.length, tt.length);
        const sim = 1 - d / maxLen;
        if (sim >= 0.6) best = Math.max(best, sim * 0.72);
      }
    }
    if (best > 0) {
      matched++;
      total += best;
    }
  }

  if (matched === qTokens.length && qTokens.length > 0) {
    return Math.round(45 + (total / qTokens.length) * 30);
  }
  if (matched > 0 && qTokens.length > 1) {
    return Math.round((matched / qTokens.length) * 35);
  }

  // Character subsequence fallback for compact abbreviations (e.g. "fde", "sre", "k8s")
  if (q.length >= 2 && q.length <= 8) {
    let qi = 0;
    for (let ti = 0; ti < target.length && qi < q.length; ti++) {
      if (target[ti] === q[qi]) qi++;
    }
    if (qi === q.length) return 22;
  }
  return 0;
}

/** Collects deep searchable snippets from an Atlas specialization record. */
function buildAtlasSearchFields(d, lang) {
  const fields = [
    { text: d.title?.vi || "", label: "" },
    { text: d.title?.en || "", label: "" },
    { text: d.summary?.vi || "", label: "" },
    { text: d.summary?.en || "", label: "" },
    { text: d.coreProblem?.vi || "", label: lang === "vi" ? "Bài toán cốt lõi" : "Core problem" },
    { text: d.coreProblem?.en || "", label: lang === "vi" ? "Bài toán cốt lõi" : "Core problem" },
  ];
  (d.roles || []).forEach((rid) => {
    fields.push({ text: `${rid} ${resolveRoleLabel(rid, "vi")} ${resolveRoleLabel(rid, "en")}`, label: resolveRoleLabel(rid, lang) });
  });
  (d.fundamentals || []).forEach((fid) => {
    fields.push({ text: `${fid} ${resolveFundamentalLabel(fid, "vi")} ${resolveFundamentalLabel(fid, "en")}`, label: resolveFundamentalLabel(fid, lang) });
  });
  (d.modern || []).forEach((mid) => {
    fields.push({ text: `${mid} ${resolveModernLabel(mid, "vi")} ${resolveModernLabel(mid, "en")}`, label: resolveModernLabel(mid, lang) });
  });
  (d.labs || []).forEach((lid) => {
    fields.push({ text: `${lid} ${resolveLabLabel(lid, "vi")} ${resolveLabLabel(lid, "en")}`, label: resolveLabLabel(lid, lang) });
  });
  (d.extensionPoints || []).forEach((ep) => fields.push({ text: ep, label: ep }));
  (d.horizons || []).forEach((hz) => {
    fields.push({ text: `${hz.label?.vi || ""} ${hz.label?.en || ""} ${hz.focus?.vi || ""} ${hz.focus?.en || ""}`, label: hz.label?.[lang] || "" });
    (hz.certs || []).forEach((c) => {
      fields.push({ text: `${c.name || ""} ${c.issuer || ""}`, label: c.name?.split(" / ")[0] || "" });
    });
  });
  return fields;
}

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
    const q = query.trim();
    const items = ctx.getItems();
    const domains = ctx.getDomains();
    const atlasDomains = typeof ctx.getAtlasDomains === "function" ? ctx.getAtlasDomains() : [];

    const labMatches = [...INTERACTIVE_LAB_IDS, ...CORE_SIM_IDS, ...SDLC_SIM_IDS]
      .map((id) => {
        const title = getSimLabel(id, lang);
        const sub = SIM_META[id]?.period || "Lab";
        const score = q ? Math.max(fuzzyScore(q, title), fuzzyScore(q, id), fuzzyScore(q, sub)) : 1;
        return { kind: "lab", id, title, sub, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, q ? 10 : 6);

    const atlasMatches = (atlasDomains || [])
      .map((d) => {
        const title = (d.title?.[lang] || d.title?.vi || d.title?.en || d.id).split(" (")[0];
        if (!q) return null;
        let bestScore = 0;
        let hint = "";
        for (const f of buildAtlasSearchFields(d, lang)) {
          const sc = fuzzyScore(q, f.text);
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
      .slice(0, 8);

    const itemMatches = (items || [])
      .map((it) => {
        const title = pickLocaleText(it.titles, lang, cfg.fallbackOrder) || it.slug;
        const sub = getDomainLabel(it.domain, domains?.find((d) => d.id === it.domain));
        const score = q
          ? Math.max(fuzzyScore(q, title), fuzzyScore(q, sub), fuzzyScore(q, it.slug || ""), fuzzyScore(q, (it.tags || []).join(" ")))
          : 1;
        return { kind: "item", id: it.id, title, sub, score, raw: it };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, q ? 12 : 6);

    rows = [...labMatches, ...atlasMatches, ...itemMatches];
    if (!rows.length) {
      resultsEl.innerHTML = `<div class="cmdk-empty">${escapeHtml(t("cmdk_empty"))}</div>`;
      return;
    }
    activeIdx = Math.min(activeIdx, Math.max(0, rows.length - 1));

    const renderRow = (r, flatIdx) => `
      <button type="button" class="cmdk-row ${flatIdx === activeIdx ? "is-active" : ""}" data-cmdk-idx="${flatIdx}" role="option">
        <span class="cmdk-badge ${r.kind === "lab" ? "is-lab" : ""}">${r.kind === "lab" ? "Lab" : r.kind === "atlas" ? "Atlas" : "Doc"}</span>
        <span class="cmdk-row__title">${escapeHtml(r.title)}</span>
        <span class="cmdk-row__sub">${escapeHtml(r.sub)}</span>
      </button>`;

    let html = "";
    if (labMatches.length) {
      html += `<div class="cmdk-group">${escapeHtml(t("cmdk_group_labs"))}</div>`;
      html += labMatches.map((r, i) => renderRow(r, i)).join("");
    }
    if (atlasMatches.length) {
      html += `<div class="cmdk-group">${escapeHtml(t("cmdk_group_atlas"))}</div>`;
      html += atlasMatches.map((r, i) => renderRow(r, labMatches.length + i)).join("");
    }
    if (itemMatches.length) {
      html += `<div class="cmdk-group">${escapeHtml(t("cmdk_group_items"))}</div>`;
      html += itemMatches.map((r, i) => renderRow(r, labMatches.length + atlasMatches.length + i)).join("");
    }
    resultsEl.innerHTML = html;
  }

  function select(row) {
    if (!row) return;
    close();
    if (row.kind === "item") ctx.onOpenItem(row.id);
    else if (row.kind === "atlas" && typeof ctx.onOpenAtlasDomain === "function") ctx.onOpenAtlasDomain(row.id);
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
    if (e.isComposing || e.keyCode === 229) return;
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
