/**
 * Work Playbook — Advanced DSA Interactive Labs (Coddy-cockpit native style).
 * Reuses existing Hub cockpit classes (.lab-stage__head, .ilab-controls, .ilab-cockpit,
 * .lab-svg-box, .ilab-code-panel, .code-line.is-active, .lab-note, .lab-actions, .ilab-speed).
 *
 * Labs:
 *  1. dp-edit-distance-lab  — Levenshtein DP table + synced pseudocode + optimal edit trace
 *  2. greedy-huffman-lab    — Min-Heap Huffman Tree SVG + synced pseudocode + bit ratio
 *  3. mst-kruskal-prim-lab  — Kruskal (Union-Find) & Prim SVG + synced pseudocode
 *  4. max-flow-lab          — Edmonds-Karp BFS residual augmenting paths & Min-Cut SVG
 */

export const DSA_ADVANCED_LAB_IDS = [
  "dp-edit-distance-lab",
  "greedy-huffman-lab",
  "mst-kruskal-prim-lab",
  "max-flow-lab",
];

const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function renderCodePanel(head, lines, activeLine) {
  const rows = lines
    .map((ln, i) => `<div class="code-line ${i === activeLine ? "is-active" : ""}"><span>${i + 1}</span><code>${esc(ln)}</code></div>`)
    .join("");
  return `<div class="ilab-code-panel"><div class="ilab-code-head">${esc(head)}</div>${rows}</div>`;
}

function renderTransport(isVi, timer, speedMs) {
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

function bindTransport(root, state, render, stop) {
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
  root.querySelector("[data-speed]")?.addEventListener("change", (e) => {
    state.speedMs = Number(e.target.value);
    if (state.timer) {
      stop();
      startAuto();
    }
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

/* =========================================================================
 * 1. DP — EDIT DISTANCE (LEVENSHTEIN)
 * ========================================================================= */
function mountEditDistanceLab(root, lang) {
  const isVi = lang !== "en";
  const CODE = [
    "for i = 0..m: dp[i][0] = i",
    "for j = 0..n: dp[0][j] = j",
    "for i = 1..m, j = 1..n:",
    "  cost = (A[i-1] == B[j-1]) ? 0 : 1",
    "  dp[i][j] = min(del, ins, sub+cost)",
    "return dp[m][n] + backtrack",
  ];
  const PRESETS = [
    ["KITTEN", "SITTING"],
    ["INTENTION", "EXECUTION"],
    ["SUNDAY", "SATURDAY"],
  ];

  let a = "KITTEN";
  let b = "SITTING";
  const state = { idx: 0, speedMs: 340, timer: null, frames: [] };
  const stop = () => {
    if (state.timer) {
      clearInterval(state.timer);
      state.timer = null;
    }
  };

  function buildFrames() {
    const m = a.length;
    const n = b.length;
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(null));
    const frames = [];
    const clone = () => dp.map((r) => [...r]);

    frames.push({ dp: clone(), cur: null, path: new Set(), ops: [], line: 0, msg: isVi ? `Khởi tạo bảng DP kích thước (${m + 1})×(${n + 1}) cho "${a}" → "${b}".` : `Init (${m + 1})×(${n + 1}) DP table for "${a}" → "${b}".`, ds: `m=${m}, n=${n}` });

    for (let i = 0; i <= m; i++) {
      dp[i][0] = i;
      frames.push({ dp: clone(), cur: [i, 0], path: new Set(), ops: [], line: 0, msg: isVi ? `Cơ sở xóa: dp[${i}][0] = ${i}` : `Base delete: dp[${i}][0] = ${i}`, ds: `dp[${i}][0] = ${i}` });
    }
    for (let j = 1; j <= n; j++) {
      dp[0][j] = j;
      frames.push({ dp: clone(), cur: [0, j], path: new Set(), ops: [], line: 1, msg: isVi ? `Cơ sở chèn: dp[0][${j}] = ${j}` : `Base insert: dp[0][${j}] = ${j}`, ds: `dp[0][${j}] = ${j}` });
    }
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const same = a[i - 1] === b[j - 1];
        const del = dp[i - 1][j] + 1;
        const ins = dp[i][j - 1] + 1;
        const sub = dp[i - 1][j - 1] + (same ? 0 : 1);
        dp[i][j] = Math.min(del, ins, sub);
        frames.push({
          dp: clone(),
          cur: [i, j],
          path: new Set(),
          ops: [],
          line: same ? 3 : 4,
          msg: isVi
            ? `dp[${i}][${j}] ('${a[i - 1]}' vs '${b[j - 1]}'): min(del=${del}, ins=${ins}, sub=${sub}) = ${dp[i][j]}`
            : `dp[${i}][${j}] ('${a[i - 1]}' vs '${b[j - 1]}'): min(del=${del}, ins=${ins}, sub=${sub}) = ${dp[i][j]}`,
          ds: `cost=${same ? 0 : 1}, val=${dp[i][j]}`,
        });
      }
    }

    const path = new Set();
    const ops = [];
    let i = m;
    let j = n;
    while (i > 0 || j > 0) {
      path.add(`${i},${j}`);
      if (i > 0 && j > 0 && a[i - 1] === b[j - 1] && dp[i][j] === dp[i - 1][j - 1]) {
        ops.push(`=${a[i - 1]}`);
        i--; j--;
      } else if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + 1) {
        ops.push(`${a[i - 1]}→${b[j - 1]}`);
        i--; j--;
      } else if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) {
        ops.push(`-${a[i - 1]}`);
        i--;
      } else {
        ops.push(`+${b[j - 1]}`);
        j--;
      }
    }
    path.add("0,0");
    ops.reverse();
    frames.push({
      dp: clone(),
      cur: null,
      path,
      ops,
      line: 5,
      msg: isVi ? `Hoàn tất! Edit Distance("${a}", "${b}") = ${dp[m][n]}.` : `Done! Edit Distance("${a}", "${b}") = ${dp[m][n]}.`,
      ds: ops.join("  "),
    });
    return frames;
  }

  state.frames = buildFrames();
  state.idx = 0;

  function render() {
    const f = state.frames[state.idx] || state.frames[0];
    const m = a.length;
    const n = b.length;
    const cellW = Math.max(30, Math.min(44, Math.floor(420 / (n + 2))));
    const cellH = Math.max(26, Math.min(34, Math.floor(230 / (m + 2))));
    const offX = 48;
    const offY = 44;

    const svgCells = [];
    for (let j = 0; j <= n; j++) {
      const ch = j === 0 ? "∅" : b[j - 1];
      svgCells.push(`<text x="${offX + j * cellW + cellW / 2}" y="${offY - 12}" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">${esc(ch)}</text>`);
    }
    for (let i = 0; i <= m; i++) {
      const ch = i === 0 ? "∅" : a[i - 1];
      svgCells.push(`<text x="${offX - 16}" y="${offY + i * cellH + cellH / 2 + 4}" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">${esc(ch)}</text>`);
      for (let j = 0; j <= n; j++) {
        const val = f.dp[i][j];
        const isCur = f.cur && f.cur[0] === i && f.cur[1] === j;
        const isPath = f.path.has(`${i},${j}`);
        const fill = isCur ? "#f59e0b" : isPath ? "#14532d" : val !== null ? "#1e293b" : "#0f172a";
        const stroke = isCur ? "#fde68a" : isPath ? "#22c55e" : "#334155";
        const txt = isCur ? "#0b0f19" : isPath ? "#bbf7d0" : "#f8fafc";
        svgCells.push(`
          <rect x="${offX + j * cellW}" y="${offY + i * cellH}" width="${cellW - 2}" height="${cellH - 2}" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="${isCur || isPath ? 2 : 1}" />
          ${val !== null ? `<text x="${offX + j * cellW + (cellW - 2) / 2}" y="${offY + i * cellH + (cellH - 2) / 2 + 4}" text-anchor="middle" fill="${txt}" font-size="11.5" font-weight="700">${val}</text>` : ""}`);
      }
    }
    const svgW = Math.max(460, offX + (n + 1) * cellW + 24);
    const svgH = Math.max(240, offY + (m + 1) * cellH + 20);

    root.innerHTML = `
      <div class="lab-stage__head">
        <div>
          <h2 class="lab-stage__title">${isVi ? "Quy hoạch động: Edit Distance (Levenshtein)" : "Dynamic Programming: Edit Distance (Levenshtein)"}</h2>
          <p class="lab-stage__caption">${isVi ? "Điền bảng truy hồi dp[i][j] đồng bộ mã giả và truy vết chuỗi phép biến đổi tối ưu (Erickson Ch. 3, CLRS Ch. 15)." : "Step through dp[i][j] with synced pseudocode and optimal edit backtracking (Erickson Ch. 3, CLRS Ch. 15)."}</p>
        </div>
        <span class="pill is-accent">O(m·n)</span>
      </div>
      <div class="ilab-controls">
        <div class="ilab-presets">
          ${PRESETS.map(([p1, p2]) => `<button type="button" class="btn ilab-chip ${a === p1 && b === p2 ? "btn-primary" : ""}" data-ed-preset="${p1}|${p2}">${p1} → ${p2}</button>`).join("")}
        </div>
      </div>
      <div class="ilab-cockpit">
        <div class="lab-svg-box">
          <svg viewBox="0 0 ${svgW} ${svgH}" width="100%" role="img" aria-label="Edit Distance DP Table">${svgCells.join("")}</svg>
        </div>
        ${renderCodePanel("DP Table · O(m·n)", CODE, f.line)}
      </div>
      <div class="lab-note" style="margin-top:12px">
        <strong>${isVi ? `Bước ${state.idx + 1}/${state.frames.length}` : `Step ${state.idx + 1}/${state.frames.length}`}</strong> — ${esc(f.msg)}
        <br /><span class="ilab-muted">${isVi ? "Trạng thái" : "State"}: <code>${esc(f.ds)}</code></span>
      </div>
      ${renderTransport(isVi, state.timer, state.speedMs)}`;

    root.querySelectorAll("[data-ed-preset]").forEach((btn) =>
      btn.addEventListener("click", () => {
        stop();
        [a, b] = btn.dataset.edPreset.split("|");
        state.frames = buildFrames();
        state.idx = 0;
        render();
      }),
    );
    bindTransport(root, state, render, stop);
  }

  render();
  return stop;
}

/* =========================================================================
 * 2. GREEDY — HUFFMAN TREE SVG
 * ========================================================================= */
function mountHuffmanLab(root, lang) {
  const isVi = lang !== "en";
  const CODE = [
    "count freq[ch] for ch in text",
    "push all leaves into min-heap Q",
    "while |Q| > 1:",
    "  x = extractMin(Q); y = extractMin(Q)",
    "  z = node(x.freq + y.freq, x, y)",
    "  insert(Q, z)",
    "assign 0 (left) / 1 (right) codes",
  ];
  const PRESETS = ["ABRACADABRA", "BANANA_TREE", "HUFFMAN_CODE"];
  let sample = "ABRACADABRA";
  const state = { idx: 0, speedMs: 850, timer: null, frames: [] };
  const stop = () => {
    if (state.timer) {
      clearInterval(state.timer);
      state.timer = null;
    }
  };

  function buildFrames() {
    const freq = new Map();
    for (const ch of sample) freq.set(ch, (freq.get(ch) || 0) + 1);
    let nid = 0;
    const forest = [...freq.entries()]
      .sort((a, b) => a[1] - b[1] || a[0].localeCompare(b[0]))
      .map(([ch, f]) => ({ id: nid++, ch, f, left: null, right: null }));
    const frames = [];
    const queueStr = (arr) => arr.slice().sort((a, b) => a.f - b.f || a.id - b.id).map((n) => `${n.ch || "Σ"}:${n.f}`).join(", ");
    frames.push({ forest: [...forest], activeIds: [], tree: null, line: 1, msg: isVi ? `Đưa ${forest.length} nút lá vào Min-Heap theo tần suất.` : `Pushed ${forest.length} leaves into Min-Heap.`, ds: `Q = [${queueStr(forest)}]` });

    let q = [...forest];
    while (q.length > 1) {
      q.sort((a, b) => a.f - b.f || a.id - b.id);
      const x = q.shift();
      const y = q.shift();
      const z = { id: nid++, ch: null, f: x.f + y.f, left: x, right: y };
      q.push(z);
      frames.push({
        forest: [...q],
        activeIds: [z.id, x.id, y.id],
        tree: q.length === 1 ? z : z,
        line: 4,
        msg: isVi
          ? `Gộp 2 nút nhỏ nhất (${x.ch || "Σ"}:${x.f}) + (${y.ch || "Σ"}:${y.f}) → nút mới (${z.f}).`
          : `Merged smallest (${x.ch || "Σ"}:${x.f}) + (${y.ch || "Σ"}:${y.f}) → (${z.f}).`,
        ds: `Q = [${queueStr(q)}]`,
      });
    }

    const codes = new Map();
    const walk = (n, p) => {
      if (!n) return;
      if (n.ch !== null) return codes.set(n.ch, p || "0");
      walk(n.left, p + "0");
      walk(n.right, p + "1");
    };
    walk(q[0], "");
    let hBits = 0;
    for (const [ch, f] of freq.entries()) hBits += f * (codes.get(ch)?.length || 1);
    const fixedBits = sample.length * Math.max(1, Math.ceil(Math.log2(Math.max(2, freq.size))));
    const saved = Math.round((1 - hBits / fixedBits) * 100);
    frames.push({
      forest: [...q],
      activeIds: [],
      tree: q[0],
      line: 6,
      msg: isVi ? `Hoàn tất cây Huffman! Tổng ${hBits} bit so với ${fixedBits} bit cố định (tiết kiệm ${saved}%).` : `Huffman complete! ${hBits} bits vs ${fixedBits} fixed (${saved}% saved).`,
      ds: [...codes.entries()].map(([c, k]) => `${c}=${k}`).join(" · "),
    });
    return frames;
  }

  state.frames = buildFrames();
  state.idx = state.frames.length - 1;

  function renderTree(rootNode, activeIds) {
    if (!rootNode) {
      return `<text x="350" y="135" text-anchor="middle" fill="#94a3b8" font-size="13">${isVi ? "Bấm Bước tiếp để bắt đầu gộp 2 nút nhỏ nhất..." : "Click Next to merge the two smallest nodes..."}</text>`;
    }
    const coords = new Map();
    let xCur = 0;
    let maxD = 0;
    const lay = (n, d) => {
      if (!n) return;
      maxD = Math.max(maxD, d);
      lay(n.left, d + 1);
      coords.set(n.id, { x: xCur++, y: d });
      lay(n.right, d + 1);
    };
    lay(rootNode, 0);
    const colW = Math.min(82, Math.max(46, 620 / Math.max(1, xCur)));
    const rowH = Math.min(58, Math.max(40, 210 / Math.max(1, maxD + 1)));
    const padX = (700 - xCur * colW) / 2;
    const padY = 36;
    const px = (n) => padX + coords.get(n.id).x * colW + colW / 2;
    const py = (n) => padY + coords.get(n.id).y * rowH;

    const edges = [];
    const nodes = [];
    const act = new Set(activeIds);
    const draw = (n) => {
      if (!n) return;
      const x1 = px(n), y1 = py(n);
      for (const [c, bit] of [[n.left, "0"], [n.right, "1"]]) {
        if (!c) continue;
        const x2 = px(c), y2 = py(c);
        const hi = act.has(n.id) && act.has(c.id);
        edges.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${hi ? "#f59e0b" : "#334155"}" stroke-width="${hi ? 3 : 2}" />`);
        edges.push(`<text x="${(x1 + x2) / 2 + (bit === "0" ? -10 : 10)}" y="${(y1 + y2) / 2 - 2}" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">${bit}</text>`);
        draw(c);
      }
      const isLeaf = n.ch !== null;
      const isHi = act.has(n.id);
      const fill = isHi ? "#f59e0b" : isLeaf ? "#14532d" : "#1e293b";
      const stroke = isHi ? "#fde68a" : isLeaf ? "#22c55e" : "#2BC4D6";
      const txt = isHi ? "#0b0f19" : "#f8fafc";
      nodes.push(`<circle cx="${x1}" cy="${y1}" r="${isLeaf ? 19 : 15}" fill="${fill}" stroke="${stroke}" stroke-width="2" /><text x="${x1}" y="${y1 + 4}" text-anchor="middle" fill="${txt}" font-size="${isLeaf ? 11 : 10.5}" font-weight="700">${isLeaf ? `${esc(n.ch)}:${n.f}` : n.f}</text>`);
    };
    draw(rootNode);
    return edges.join("") + nodes.join("");
  }

  function render() {
    const f = state.frames[state.idx] || state.frames[0];
    root.innerHTML = `
      <div class="lab-stage__head">
        <div>
          <h2 class="lab-stage__title">${isVi ? "Tham lam: Cây mã Huffman" : "Greedy: Huffman Prefix Codes"}</h2>
          <p class="lab-stage__caption">${isVi ? "Mô phỏng gộp cặp nút nhỏ nhất bằng Min-Heap đồng bộ mã giả (Erickson Ch. 4, CLRS Ch. 16)." : "Watch optimal prefix-free coding built via Min-Heap merges with synced pseudocode (Erickson Ch. 4, CLRS Ch. 16)."}</p>
        </div>
        <span class="pill is-accent">O(n log n)</span>
      </div>
      <div class="ilab-controls">
        <div class="ilab-presets">
          ${PRESETS.map((p) => `<button type="button" class="btn ilab-chip ${sample === p ? "btn-primary" : ""}" data-hf-preset="${p}">${p}</button>`).join("")}
        </div>
      </div>
      <div class="ilab-cockpit">
        <div class="lab-svg-box">
          <svg viewBox="0 0 700 280" width="100%" role="img" aria-label="Huffman Tree">${renderTree(f.tree, f.activeIds)}</svg>
        </div>
        ${renderCodePanel("Min-Heap · O(n log n)", CODE, f.line)}
      </div>
      <div class="lab-note" style="margin-top:12px">
        <strong>${isVi ? `Bước ${state.idx + 1}/${state.frames.length}` : `Step ${state.idx + 1}/${state.frames.length}`}</strong> — ${esc(f.msg)}
        <br /><span class="ilab-muted">${esc(f.ds)}</span>
      </div>
      ${renderTransport(isVi, state.timer, state.speedMs)}`;

    root.querySelectorAll("[data-hf-preset]").forEach((b) =>
      b.addEventListener("click", () => {
        stop();
        sample = b.dataset.hfPreset;
        state.frames = buildFrames();
        state.idx = 0;
        render();
      }),
    );
    bindTransport(root, state, render, stop);
  }

  render();
  return stop;
}

/* =========================================================================
 * 3. GRAPH — MST (KRUSKAL / PRIM) SVG
 * ========================================================================= */
function mountMstLab(root, lang) {
  const isVi = lang !== "en";
  const nodes = {
    A: { x: 100, y: 140 },
    B: { x: 255, y: 58 },
    C: { x: 255, y: 222 },
    D: { x: 465, y: 58 },
    E: { x: 465, y: 222 },
    F: { x: 630, y: 140 },
  };
  const edges = [
    ["A", "B", 4], ["A", "C", 2], ["B", "C", 1], ["B", "D", 5],
    ["C", "D", 8], ["C", "E", 10], ["D", "E", 2], ["D", "F", 6], ["E", "F", 3],
  ];
  const INFO = {
    kruskal: {
      head: "Union-Find · O(E log V)",
      code: [
        "sort edges by weight asc",
        "makeSet(v) for each v in V",
        "for (u, v, w) in edges:",
        "  if find(u) != find(v):",
        "    union(u, v); add to MST",
        "  else skip (cycle)",
      ],
    },
    prim: {
      head: "Best-First · O(E + V log V)",
      code: [
        "visited = { start }; MST = []",
        "while |visited| < |V|:",
        "  pick min (u,v,w) crossing cut",
        "  visited.add(nextNode)",
        "  MST.push((u, v, w))",
        "return MST",
      ],
    },
  };
  const eKey = (u, v) => [u, v].sort().join("-");
  let algo = "kruskal";
  let startNode = "A";
  const state = { idx: 0, speedMs: 750, timer: null, frames: [] };
  const stop = () => {
    if (state.timer) {
      clearInterval(state.timer);
      state.timer = null;
    }
  };

  function buildFrames() {
    const frames = [];
    const acc = [];
    const rej = [];
    if (algo === "kruskal") {
      const parent = Object.fromEntries(Object.keys(nodes).map((k) => [k, k]));
      const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
      frames.push({ acc: [], rej: [], vis: [], curEdge: null, line: 0, msg: isVi ? "Sắp xếp cạnh tăng dần theo trọng số." : "Sorted edges by ascending weight.", ds: "MST weight = 0" });
      for (const [u, v, w] of [...edges].sort((a, b) => a[2] - b[2])) {
        const k = eKey(u, v);
        if (find(u) !== find(v)) {
          parent[find(u)] = find(v);
          acc.push(k);
          const sum = edges.filter(([x, y]) => acc.includes(eKey(x, y))).reduce((s, e) => s + e[2], 0);
          frames.push({ acc: [...acc], rej: [...rej], vis: [], curEdge: k, line: 4, msg: isVi ? `Nhận cạnh an toàn ${u}–${v} (w=${w}).` : `Accept safe edge ${u}–${v} (w=${w}).`, ds: `MST = ${sum} (${acc.length}/5 edges)` });
        } else {
          rej.push(k);
          frames.push({ acc: [...acc], rej: [...rej], vis: [], curEdge: k, line: 5, msg: isVi ? `Loại ${u}–${v} (w=${w}) vì tạo chu trình!` : `Skip ${u}–${v} (w=${w}) — creates cycle!`, ds: `skipped=${rej.length}` });
        }
        if (acc.length === 5) break;
      }
    } else {
      const vis = new Set([startNode]);
      frames.push({ acc: [], rej: [], vis: [...vis], curEdge: null, line: 0, msg: isVi ? `Khởi tạo Prim từ đỉnh ${startNode}.` : `Start Prim from vertex ${startNode}.`, ds: `visited = {${[...vis].join(", ")}}` });
      while (vis.size < 6) {
        const best = edges.filter(([u, v]) => vis.has(u) !== vis.has(v)).sort((a, b) => a[2] - b[2])[0];
        if (!best) break;
        const [u, v, w] = best;
        const nx = vis.has(u) ? v : u;
        vis.add(nx);
        acc.push(eKey(u, v));
        const sum = edges.filter(([x, y]) => acc.includes(eKey(x, y))).reduce((s, e) => s + e[2], 0);
        frames.push({ acc: [...acc], rej: [], vis: [...vis], curEdge: eKey(u, v), line: 4, msg: isVi ? `Thêm cạnh cắt nhẹ nhất ${u}–${v} (w=${w}) → đỉnh ${nx}.` : `Add lightest cut edge ${u}–${v} (w=${w}) → ${nx}.`, ds: `visited = {${[...vis].join(", ")}} · w=${sum}` });
      }
    }
    return frames;
  }

  state.frames = buildFrames();
  state.idx = 0;

  function render() {
    const f = state.frames[state.idx] || state.frames[0];
    const info = INFO[algo];
    const accSet = new Set(f.acc);
    const rejSet = new Set(f.rej);
    const visSet = new Set(f.vis);

    const edgeSvg = edges.map(([u, v, w]) => {
      const a = nodes[u], b = nodes[v];
      const k = eKey(u, v);
      const isCur = f.curEdge === k;
      const isAcc = accSet.has(k);
      const isRej = rejSet.has(k);
      const stroke = isCur ? "#f59e0b" : isAcc ? "#22c55e" : isRej ? "#ff5e57" : "#334155";
      const dash = isRej ? 'stroke-dasharray="5 4"' : "";
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${stroke}" stroke-width="${isCur || isAcc ? 3.5 : 2}" ${dash} />
        <rect x="${mx - 11}" y="${my - 10}" width="22" height="18" rx="5" fill="#0f172a" stroke="${stroke}" stroke-width="1" />
        <text x="${mx}" y="${my + 3}" text-anchor="middle" fill="${isAcc ? "#86efac" : isRej ? "#fca5a5" : "#e2e8f0"}" font-size="11" font-weight="700">${w}</text>`;
    }).join("");

    const nodeSvg = Object.entries(nodes).map(([k, pos]) => {
      const isVis = visSet.has(k) || f.acc.some((ek) => ek.includes(k));
      return `<circle cx="${pos.x}" cy="${pos.y}" r="22" fill="${isVis ? "#14532d" : "#1e293b"}" stroke="${isVis ? "#22c55e" : "#2BC4D6"}" stroke-width="2.5" />
        <text x="${pos.x}" y="${pos.y + 5}" text-anchor="middle" fill="#f8fafc" font-size="14" font-weight="700">${k}</text>`;
    }).join("");

    root.innerHTML = `
      <div class="lab-stage__head">
        <div>
          <h2 class="lab-stage__title">${isVi ? "Cây khung nhỏ nhất (MST): Kruskal · Prim" : "Minimum Spanning Tree: Kruskal · Prim"}</h2>
          <p class="lab-stage__caption">${isVi ? "Minh họa khung The Only MST Algorithm (Erickson Ch. 7, CLRS Ch. 23) kèm mã giả đồng bộ." : "Compare Kruskal (Union-Find) and Prim (Best-First) with synced pseudocode (Erickson Ch. 7, CLRS Ch. 23)."}</p>
        </div>
        <span class="pill is-accent">${algo === "kruskal" ? "O(E log V)" : "O(E + V log V)"}</span>
      </div>
      <div class="ilab-controls">
        <div class="ilab-presets">
          <button type="button" class="btn ilab-chip ${algo === "kruskal" ? "btn-primary" : ""}" data-m-algo="kruskal">Kruskal (Union-Find)</button>
          <button type="button" class="btn ilab-chip ${algo === "prim" ? "btn-primary" : ""}" data-m-algo="prim">Prim (Best-First)</button>
        </div>
        ${algo === "prim" ? `<label class="ilab-speed"><span>${isVi ? "Đỉnh xuất phát" : "Start"}</span><select id="m-start" class="ilab-select">${Object.keys(nodes).map((k) => `<option value="${k}" ${k === startNode ? "selected" : ""}>${k}</option>`).join("")}</select></label>` : ""}
      </div>
      <div class="ilab-cockpit">
        <div class="lab-svg-box">
          <svg viewBox="0 0 740 278" width="100%" role="img" aria-label="MST Visualizer">${edgeSvg}${nodeSvg}</svg>
        </div>
        ${renderCodePanel(info.head, info.code, f.line)}
      </div>
      <div class="lab-note" style="margin-top:12px">
        <strong>${isVi ? `Bước ${state.idx + 1}/${state.frames.length}` : `Step ${state.idx + 1}/${state.frames.length}`}</strong> — ${esc(f.msg)}
        <br /><span class="ilab-muted">${esc(f.ds)}</span>
      </div>
      ${renderTransport(isVi, state.timer, state.speedMs)}`;

    root.querySelectorAll("[data-m-algo]").forEach((b) =>
      b.addEventListener("click", () => { stop(); algo = b.dataset.mAlgo; state.frames = buildFrames(); state.idx = 0; render(); }),
    );
    root.querySelector("#m-start")?.addEventListener("change", (e) => { stop(); startNode = e.target.value; state.frames = buildFrames(); state.idx = 0; render(); });
    bindTransport(root, state, render, stop);
  }

  render();
  return stop;
}

/* =========================================================================
 * 4. MAX-FLOW / MIN-CUT (EDMONDS-KARP BFS) SVG
 * ========================================================================= */
function mountMaxFlowLab(root, lang) {
  const isVi = lang !== "en";
  const nodes = {
    S: { x: 85, y: 140 },
    A: { x: 265, y: 60 },
    B: { x: 265, y: 220 },
    C: { x: 475, y: 60 },
    D: { x: 475, y: 220 },
    T: { x: 655, y: 140 },
  };
  const baseEdges = [
    ["S", "A", 10], ["S", "B", 10], ["A", "B", 2], ["A", "C", 4],
    ["A", "D", 8], ["B", "D", 9], ["D", "C", 6], ["C", "T", 10], ["D", "T", 10],
  ];
  const CODE = [
    "flow = 0",
    "while BFS finds path P (S -> T):",
    "  bn = min residual cap on P",
    "  augment flow along P by bn",
    "  flow += bn",
    "minCut = reachable set from S",
  ];
  const state = { idx: 0, speedMs: 950, timer: null, frames: [] };
  const stop = () => {
    if (state.timer) {
      clearInterval(state.timer);
      state.timer = null;
    }
  };

  function buildFrames() {
    const k = (u, v) => `${u}->${v}`;
    const flow = new Map();
    const cap = new Map();
    const adj = new Map();
    for (const [u, v, c] of baseEdges) {
      cap.set(k(u, v), c);
      if (!cap.has(k(v, u))) cap.set(k(v, u), 0);
      flow.set(k(u, v), 0);
      if (!flow.has(k(v, u))) flow.set(k(v, u), 0);
      if (!adj.has(u)) adj.set(u, []);
      if (!adj.has(v)) adj.set(v, []);
      adj.get(u).push(v);
      if (!adj.get(v).includes(u)) adj.get(v).push(u);
    }
    const snapEdges = () => baseEdges.map(([u, v, c]) => [u, v, flow.get(k(u, v)) || 0, c]);
    const frames = [{ total: 0, edges: snapEdges(), path: [], cutS: [], line: 0, msg: isVi ? "Khởi tạo luồng = 0 trên mọi cạnh. Bấm Bước tiếp để chạy BFS." : "Initialized zero flow on all edges. Click Next for BFS augmenting path.", ds: "Max-Flow = 0" }];
    let total = 0;
    while (true) {
      const parent = new Map([["S", null]]);
      const q = ["S"];
      while (q.length && !parent.has("T")) {
        const u = q.shift();
        for (const v of adj.get(u) || []) {
          if (!parent.has(v) && (cap.get(k(u, v)) || 0) - (flow.get(k(u, v)) || 0) > 0) {
            parent.set(v, u);
            q.push(v);
          }
        }
      }
      if (!parent.has("T")) {
        const cutS = [...parent.keys()];
        frames.push({
          total,
          edges: snapEdges(),
          path: [],
          cutS,
          done: true,
          line: 5,
          msg: isVi ? `Hết đường tăng! Đạt Max-Flow = Min-Cut = ${total}.` : `No augmenting path left! Max-Flow = Min-Cut = ${total}.`,
          ds: `S-side cut = {${cutS.join(", ")}}`,
        });
        break;
      }
      const path = [];
      let bn = Infinity;
      for (let v = "T"; v !== "S"; v = parent.get(v)) {
        const u = parent.get(v);
        path.push([u, v]);
        bn = Math.min(bn, (cap.get(k(u, v)) || 0) - (flow.get(k(u, v)) || 0));
      }
      path.reverse();
      for (const [u, v] of path) {
        flow.set(k(u, v), (flow.get(k(u, v)) || 0) + bn);
        flow.set(k(v, u), (flow.get(k(v, u)) || 0) - bn);
      }
      total += bn;
      const pTxt = ["S", ...path.map((x) => x[1])].join(" → ");
      frames.push({
        total,
        edges: snapEdges(),
        path: path.map(([u, v]) => k(u, v)),
        cutS: [],
        line: 3,
        msg: isVi ? `BFS tìm thấy đường tăng ${pTxt} (nút cổ chai +${bn}).` : `BFS found path ${pTxt} (bottleneck +${bn}).`,
        ds: `total flow = ${total}`,
      });
    }
    return frames;
  }

  state.frames = buildFrames();
  state.idx = 0;

  function render() {
    const f = state.frames[state.idx] || state.frames[0];
    const pathSet = new Set(f.path);
    const cutSet = new Set(f.cutS);

    const edgeSvg = f.edges.map(([u, v, fl, cp]) => {
      const a = nodes[u], b = nodes[v];
      const onP = pathSet.has(`${u}->${v}`);
      const isCut = f.done && cutSet.has(u) && !cutSet.has(v);
      const stroke = onP ? "#f59e0b" : isCut ? "#ff5e57" : fl >= cp ? "#22c55e" : "#334155";
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${stroke}" stroke-width="${onP || isCut ? 3.5 : 2}" marker-end="url(#mf-arr)" />
        <rect x="${mx - 19}" y="${my - 10}" width="38" height="18" rx="5" fill="#0f172a" stroke="${stroke}" stroke-width="1" />
        <text x="${mx}" y="${my + 3}" text-anchor="middle" fill="${onP ? "#fde68a" : isCut ? "#fca5a5" : "#e2e8f0"}" font-size="10.5" font-weight="700">${fl}/${cp}</text>`;
    }).join("");

    const nodeSvg = Object.entries(nodes).map(([k, pos]) => {
      const inS = f.done && cutSet.has(k);
      const isTerm = k === "S" || k === "T";
      return `<circle cx="${pos.x}" cy="${pos.y}" r="22" fill="${inS || k === "S" ? "#14532d" : "#1e293b"}" stroke="${inS ? "#22c55e" : isTerm ? "#f59e0b" : "#2BC4D6"}" stroke-width="2.5" />
        <text x="${pos.x}" y="${pos.y + 5}" text-anchor="middle" fill="#f8fafc" font-size="14" font-weight="700">${k}</text>`;
    }).join("");

    root.innerHTML = `
      <div class="lab-stage__head">
        <div>
          <h2 class="lab-stage__title">${isVi ? "Luồng cực đại & Min-Cut (Edmonds-Karp)" : "Maximum Flow & Min-Cut (Edmonds-Karp)"}</h2>
          <p class="lab-stage__caption">${isVi ? "Chạy từng vòng BFS tăng luồng trên đồ thị thặng dư và xác minh định lý Maxflow-Mincut (Erickson Ch. 10, CLRS Ch. 26)." : "Augment along shortest BFS paths and verify Maxflow-Mincut visually (Erickson Ch. 10, CLRS Ch. 26)."}</p>
        </div>
        <span class="pill is-accent">O(V·E²)</span>
      </div>
      <div class="ilab-cockpit">
        <div class="lab-svg-box">
          <svg viewBox="0 0 740 278" width="100%" role="img" aria-label="Max-Flow Network">
            <defs><marker id="mf-arr" viewBox="0 0 10 10" refX="28" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" /></marker></defs>
            ${edgeSvg}${nodeSvg}
          </svg>
        </div>
        ${renderCodePanel("Edmonds-Karp · O(V·E²)", CODE, f.line)}
      </div>
      <div class="lab-note" style="margin-top:12px">
        <strong>${isVi ? `Bước ${state.idx + 1}/${state.frames.length}` : `Step ${state.idx + 1}/${state.frames.length}`}</strong> — ${esc(f.msg)}
        <br /><span class="ilab-muted">${esc(f.ds)}</span>
      </div>
      ${renderTransport(isVi, state.timer, state.speedMs)}`;

    bindTransport(root, state, render, stop);
  }

  render();
  return stop;
}

export function mountDsaAdvancedLab(container, simId, lang = "vi") {
  if (simId === "dp-edit-distance-lab") return mountEditDistanceLab(container, lang);
  if (simId === "greedy-huffman-lab") return mountHuffmanLab(container, lang);
  if (simId === "mst-kruskal-prim-lab") return mountMstLab(container, lang);
  if (simId === "max-flow-lab") return mountMaxFlowLab(container, lang);
  return null;
}
