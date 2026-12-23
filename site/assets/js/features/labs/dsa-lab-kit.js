/**
 * Work Playbook — Shared Coddy-style Cockpit Kit for DSA Labs (zero-build ES module).
 * Keeps every lab module concise, uniform, accessible, and light/dark token compliant ([RULE-4.8]).
 */

export const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export function renderCodePanel(head, lines, activeLine) {
  const rows = lines
    .map(
      (ln, i) =>
        `<div class="code-line ${i === activeLine ? "is-active" : ""}"><span>${i + 1}</span><code>${esc(ln)}</code></div>`,
    )
    .join("");
  return `<div class="ilab-code-panel"><div class="ilab-code-head">${esc(head)}</div>${rows}</div>`;
}

export function renderTransport(isVi, timer, speedMs) {
  return `
    <div class="lab-actions" style="align-items:center">
      <button type="button" class="btn" data-prev>${isVi ? "Bước trước" : "Previous"}</button>
      <button type="button" class="btn btn-primary" data-next>${isVi ? "Bước tiếp" : "Next"}</button>
      <button type="button" class="btn" data-play>${timer ? (isVi ? "Tạm dừng" : "Pause") : isVi ? "Chạy tự động" : "Auto-play"}</button>
      <button type="button" class="btn" data-reset>${isVi ? "Đặt lại" : "Reset"}</button>
      <label class="ilab-speed">
        <span>${isVi ? "Tốc độ" : "Speed"}</span>
        <select data-speed class="ilab-select">
          <option value="1100" ${speedMs === 1100 ? "selected" : ""}>0.5x</option>
          <option value="650" ${speedMs === 650 ? "selected" : ""}>1x</option>
          <option value="340" ${speedMs === 340 ? "selected" : ""}>2x</option>
          <option value="160" ${speedMs === 160 ? "selected" : ""}>4x</option>
        </select>
      </label>
    </div>`;
}

export function svgArray(values, { active = [], done = [], skip = [], labels = null, yTop = 52, cellH = 44, title = "" } = {}) {
  const n = Math.max(1, values.length);
  const w = 700;
  const gap = 8;
  const cellW = Math.min(68, Math.floor((w - 80 - gap * (n - 1)) / n));
  const totalW = n * cellW + (n - 1) * gap;
  const startX = Math.floor((w - totalW) / 2);
  const actSet = new Set(active);
  const doneSet = new Set(done);
  const skipSet = new Set(skip);

  const items = values.map((v, i) => {
    const x = startX + i * (cellW + gap);
    const fill = actSet.has(i) ? "#f59e0b" : doneSet.has(i) ? "#14532d" : skipSet.has(i) ? "#3b1d22" : "#1e293b";
    const stroke = actSet.has(i) ? "#fde68a" : doneSet.has(i) ? "#22c55e" : skipSet.has(i) ? "#ff5e57" : "#2BC4D6";
    const txt = actSet.has(i) ? "#0b0f19" : "#f8fafc";
    const lbl = labels ? labels[i] : String(i);
    return `<g>
      <rect x="${x}" y="${yTop}" width="${cellW}" height="${cellH}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="2" />
      <text x="${x + cellW / 2}" y="${yTop + cellH / 2 + 5}" text-anchor="middle" fill="${txt}" font-size="13" font-weight="700">${esc(v)}</text>
      <text x="${x + cellW / 2}" y="${yTop + cellH + 17}" text-anchor="middle" fill="#94a3b8" font-size="10.5">${esc(lbl)}</text>
    </g>`;
  }).join("");

  return `${title ? `<text x="350" y="26" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">${esc(title)}</text>` : ""}${items}`;
}

export function svgBars(values, { active = [], done = [], pivot = -1, maxVal = 0, labels = null } = {}) {
  const n = Math.max(1, values.length);
  const mx = maxVal || Math.max(1, ...values.map((v) => Math.abs(v)));
  const gap = 8;
  const areaW = 620;
  const barW = Math.min(54, Math.floor((areaW - gap * (n - 1)) / n));
  const totalW = n * barW + (n - 1) * gap;
  const sx = Math.floor((700 - totalW) / 2);
  const baseY = 225;
  const maxH = 165;
  const actSet = new Set(active);
  const doneSet = new Set(done);

  return values.map((v, i) => {
    const h = Math.max(10, Math.round((Math.abs(v) / mx) * maxH));
    const x = sx + i * (barW + gap);
    const y = baseY - h;
    const fill = i === pivot ? "#ff5e57" : actSet.has(i) ? "#f59e0b" : doneSet.has(i) ? "#22c55e" : "#2BC4D6";
    return `<g>
      <rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="5" fill="${fill}" opacity="0.92" />
      <text x="${x + barW / 2}" y="${y - 6}" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="700">${esc(v)}</text>
      <text x="${x + barW / 2}" y="${baseY + 16}" text-anchor="middle" fill="#94a3b8" font-size="10">${esc(labels ? labels[i] : i)}</text>
    </g>`;
  }).join("");
}

export function svgMatrix(mat, { rowLabels = [], colLabels = [], cur = null, path = [], title = "" } = {}) {
  const rows = mat.length;
  const cols = mat[0]?.length || 1;
  const cellW = Math.max(30, Math.min(52, Math.floor(560 / (cols + 1))));
  const cellH = Math.max(24, Math.min(34, Math.floor(200 / (rows + 1))));
  const totalW = (cols + 1) * cellW;
  const offX = Math.max(44, Math.floor((700 - totalW) / 2) + cellW);
  const offY = title ? 56 : 40;
  const pSet = new Set(path.map(([r, c]) => `${r},${c}`));
  const out = [];
  if (title) out.push(`<text x="350" y="22" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">${esc(title)}</text>`);
  for (let c = 0; c < cols; c++) {
    out.push(`<text x="${offX + c * cellW + cellW / 2}" y="${offY - 10}" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">${esc(colLabels[c] ?? c)}</text>`);
  }
  for (let r = 0; r < rows; r++) {
    out.push(`<text x="${offX - 14}" y="${offY + r * cellH + cellH / 2 + 4}" text-anchor="end" fill="#38bdf8" font-size="11" font-weight="700">${esc(rowLabels[r] ?? r)}</text>`);
    for (let c = 0; c < cols; c++) {
      const v = mat[r][c];
      const isCur = cur && cur[0] === r && cur[1] === c;
      const isP = pSet.has(`${r},${c}`);
      const fill = isCur ? "#f59e0b" : isP ? "#14532d" : v === null || v === "" ? "#0f172a" : "#1e293b";
      const stroke = isCur ? "#fde68a" : isP ? "#22c55e" : "#334155";
      const txt = isCur ? "#0b0f19" : isP ? "#bbf7d0" : "#f8fafc";
      const show = v === null || v === undefined ? "" : v === Infinity ? "∞" : String(v);
      out.push(`<rect x="${offX + c * cellW}" y="${offY + r * cellH}" width="${cellW - 2}" height="${cellH - 2}" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="${isCur || isP ? 2 : 1}" />
        ${show ? `<text x="${offX + c * cellW + (cellW - 2) / 2}" y="${offY + r * cellH + (cellH - 2) / 2 + 4}" text-anchor="middle" fill="${txt}" font-size="10.5" font-weight="700">${esc(show)}</text>` : ""}`);
    }
  }
  return out.join("");
}

export function svgGraph(nodes, edges, { directed = false, activeNodes = [], doneNodes = [], activeEdges = [], doneEdges = [], badEdges = [], subLabels = {} } = {}) {
  const actN = new Set(activeNodes);
  const doneN = new Set(doneNodes);
  const actE = new Set(activeEdges);
  const doneE = new Set(doneEdges);
  const badE = new Set(badEdges);
  const markerDef = directed
    ? `<defs><marker id="kit-arr" viewBox="0 0 10 10" refX="27" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" /></marker></defs>`
    : "";

  const eHtml = edges.map(([u, v, w]) => {
    const a = nodes[u];
    const b = nodes[v];
    if (!a || !b) return "";
    const k1 = `${u}-${v}`, k2 = `${v}-${u}`, k3 = `${u}->${v}`;
    const isAct = actE.has(k1) || actE.has(k2) || actE.has(k3);
    const isDone = doneE.has(k1) || doneE.has(k2) || doneE.has(k3);
    const isBad = badE.has(k1) || badE.has(k2) || badE.has(k3);
    const stroke = isAct ? "#f59e0b" : isBad ? "#ff5e57" : isDone ? "#22c55e" : "#334155";
    const dash = isBad ? 'stroke-dasharray="5 4"' : "";
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2;
    return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${stroke}" stroke-width="${isAct || isDone ? 3.2 : 2}" ${dash} ${directed ? 'marker-end="url(#kit-arr)"' : ""} />
      ${w !== undefined && w !== "" ? `<rect x="${mx - 15}" y="${my - 10}" width="30" height="18" rx="5" fill="#0f172a" stroke="${stroke}" stroke-width="1" /><text x="${mx}" y="${my + 3}" text-anchor="middle" fill="${isAct ? "#fde68a" : isBad ? "#fca5a5" : "#e2e8f0"}" font-size="10.5" font-weight="700">${esc(w)}</text>` : ""}`;
  }).join("");

  const nHtml = Object.entries(nodes).map(([id, p]) => {
    const isAct = actN.has(id);
    const isDone = doneN.has(id);
    const fill = isAct ? "#f59e0b" : isDone ? "#14532d" : p.color || "#1e293b";
    const stroke = isAct ? "#fde68a" : isDone ? "#22c55e" : p.stroke || "#2BC4D6";
    const txt = isAct ? "#0b0f19" : "#f8fafc";
    const sub = subLabels[id];
    return `<circle cx="${p.x}" cy="${p.y}" r="21" fill="${fill}" stroke="${stroke}" stroke-width="2.4" />
      <text x="${p.x}" y="${p.y + 5}" text-anchor="middle" fill="${txt}" font-size="13" font-weight="700">${esc(id)}</text>
      ${sub !== undefined ? `<text x="${p.x}" y="${p.y - 26}" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">${esc(sub)}</text>` : ""}`;
  }).join("");

  return markerDef + eHtml + nHtml;
}

/**
 * Generic Cockpit Lab mounter implementing [RULE-4.8].
 */
export function mountCockpitLab(root, lang, spec) {
  const isVi = lang !== "en";
  const presets = spec.presets || [];
  let presetKey = presets[0]?.key || "";
  const state = { idx: 0, speedMs: spec.defaultSpeed || 650, timer: null, frames: [] };

  const stop = () => {
    if (state.timer) {
      clearInterval(state.timer);
      state.timer = null;
    }
  };

  function rebuild() {
    state.frames = spec.buildFrames(presetKey, isVi);
    state.idx = 0;
  }

  function render() {
    const f = state.frames[state.idx] || state.frames[0] || { msg: "", ds: "", line: 0 };
    const title = isVi ? spec.title.vi : spec.title.en;
    const caption = isVi ? spec.caption.vi : spec.caption.en;
    const presetHtml = presets.length
      ? `<div class="ilab-controls"><div class="ilab-presets">${presets
          .map(
            (p) =>
              `<button type="button" class="btn ilab-chip ${p.key === presetKey ? "btn-primary" : ""}" data-kit-preset="${esc(p.key)}">${esc(isVi ? p.vi || p.label : p.en || p.label)}</button>`,
          )
          .join("")}</div></div>`
      : "";

    root.innerHTML = `
      <div class="lab-stage__head">
        <div>
          <h2 class="lab-stage__title">${esc(title)}</h2>
          <p class="lab-stage__caption">${esc(caption)}</p>
        </div>
        <span class="pill is-accent">${esc(spec.level || "L2")} · ${esc(spec.badge || "")}</span>
      </div>
      ${presetHtml}
      <div class="ilab-cockpit">
        <div class="lab-svg-box">
          <svg viewBox="0 0 700 272" width="100%" role="img" aria-label="${esc(title)}">${spec.renderSvg(f, isVi)}</svg>
        </div>
        ${renderCodePanel(spec.codeHead, spec.code, f.line)}
      </div>
      <div class="lab-note" style="margin-top:12px">
        <strong>${isVi ? `Bước ${state.idx + 1}/${state.frames.length}` : `Step ${state.idx + 1}/${state.frames.length}`}</strong> — ${esc(f.msg)}
        ${f.ds ? `<br /><span class="ilab-muted">${esc(f.ds)}</span>` : ""}
      </div>
      ${renderTransport(isVi, state.timer, state.speedMs)}`;

    root.querySelectorAll("[data-kit-preset]").forEach((btn) =>
      btn.addEventListener("click", () => {
        stop();
        presetKey = btn.dataset.kitPreset;
        rebuild();
        render();
      }),
    );

    root.querySelector("[data-prev]")?.addEventListener("click", () => {
      stop();
      state.idx = Math.max(0, state.idx - 1);
      render();
    });
    root.querySelector("[data-next]")?.addEventListener("click", () => {
      stop();
      state.idx = Math.min(state.frames.length - 1, state.idx + 1);
      render();
    });
    root.querySelector("[data-reset]")?.addEventListener("click", () => {
      stop();
      state.idx = 0;
      render();
    });
    const startAuto = () => {
      if (state.idx >= state.frames.length - 1) state.idx = 0;
      state.timer = setInterval(() => {
        if (state.idx < state.frames.length - 1) {
          state.idx++;
          render();
        } else {
          stop();
          render();
        }
      }, state.speedMs);
    };
    root.querySelector("[data-speed]")?.addEventListener("change", (e) => {
      state.speedMs = Number(e.target.value);
      if (state.timer) {
        stop();
        startAuto();
      }
    });
    root.querySelector("[data-play]")?.addEventListener("click", () => {
      if (state.timer) {
        stop();
        render();
        return;
      }
      startAuto();
      render();
    });
  }

  rebuild();
  render();
  return stop;
}
