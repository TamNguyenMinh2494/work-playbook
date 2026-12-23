/**
 * Work Playbook — DSA Labs Pack P02 (Backtracking & Search Trees)
 * Labs: subset-sum-bt-lab (L2), nqueens-bt-lab (L2), text-seg-bt-lab (L2),
 *       game-tree-lab (L2), optimal-bst-bt-lab (L3)
 */
import { esc, mountCockpitLab, svgArray, svgGraph } from "./dsa-lab-kit.js";

export const PACK_02_IDS = [
  "subset-sum-bt-lab",
  "nqueens-bt-lab",
  "text-seg-bt-lab",
  "game-tree-lab",
  "optimal-bst-bt-lab",
];

function buildSubsetSumBT(presetKey, isVi) {
  const arr = presetKey === "p2" ? [3, 5, 7, 10] : [2, 4, 5, 9];
  const target = presetKey === "p2" ? 12 : 11;
  const frames = [];
  let found = false;
  const chosen = [];

  const bt = (i, rem) => {
    if (found || frames.length > 26) return;
    if (rem === 0) {
      found = true;
      frames.push({ arr, i, chosen: [...chosen], rem, target, ok: true, line: 1, msg: isVi ? `Tìm thấy! Tổng [${chosen.map((idx) => arr[idx]).join(" + ")}] = ${target}.` : `Found! Sum [${chosen.map((idx) => arr[idx]).join(" + ")}] = ${target}.`, ds: `chosen=[${chosen.map((x) => arr[x]).join(",")}] rem=0` });
      return;
    }
    if (rem < 0 || i === arr.length) {
      frames.push({ arr, i: Math.min(i, arr.length - 1), chosen: [...chosen], rem, target, fail: true, line: 2, msg: isVi ? `Cắt nhánh (rem=${rem}) → quay lui.` : `Prune branch (rem=${rem}) → backtrack.`, ds: `chosen=[${chosen.map((x) => arr[x]).join(",")}] rem=${rem}` });
      return;
    }
    chosen.push(i);
    frames.push({ arr, i, chosen: [...chosen], rem: rem - arr[i], target, line: 3, msg: isVi ? `Chọn ${arr[i]} → rem còn ${rem - arr[i]}.` : `Include ${arr[i]} → rem = ${rem - arr[i]}.`, ds: `chosen=[${chosen.map((x) => arr[x]).join(",")}] rem=${rem - arr[i]}` });
    bt(i + 1, rem - arr[i]);
    if (found) return;
    chosen.pop();
    frames.push({ arr, i, chosen: [...chosen], rem, target, line: 4, msg: isVi ? `Bỏ qua ${arr[i]} → thử nhánh không lấy.` : `Exclude ${arr[i]} → try skipping.`, ds: `chosen=[${chosen.map((x) => arr[x]).join(",")}] rem=${rem}` });
    bt(i + 1, rem);
  };
  frames.push({ arr, i: 0, chosen: [], rem: target, target, line: 0, msg: isVi ? `Tìm tập con có tổng đúng bằng ${target}.` : `Find a subset summing to ${target}.`, ds: `target=${target}` });
  bt(0, target);
  return frames;
}

function renderSubsetSumBTSvg(f, isVi) {
  const arrSvg = svgArray(f.arr, {
    active: f.fail ? [] : [f.i],
    done: f.chosen,
    skip: f.fail ? [f.i] : [],
    yTop: 65,
    title: isVi ? `Tập số (mục tiêu T = ${f.target}, còn lại rem = ${f.rem})` : `Numbers (target T = ${f.target}, remaining = ${f.rem})`,
  });
  const sum = f.chosen.reduce((a, idx) => a + f.arr[idx], 0);
  const pct = Math.max(0, Math.min(100, Math.round((sum / f.target) * 100)));
  return arrSvg + `<rect x="120" y="165" width="460" height="24" rx="12" fill="#1e293b" stroke="#334155" />
    <rect x="120" y="165" width="${Math.round((460 * pct) / 100)}" height="24" rx="12" fill="${f.ok ? "#22c55e" : "#2BC4D6"}" />
    <text x="350" y="216" text-anchor="middle" fill="#e2e8f0" font-size="12.5" font-weight="700">${isVi ? "Tổng hiện tại" : "Current sum"}: ${sum} / ${f.target}</text>`;
}

function buildNQueens(presetKey, isVi) {
  const n = presetKey === "n5" ? 5 : 4;
  const queens = [];
  const frames = [];
  let done = false;
  const safe = (r, c) => queens.every((qc, qr) => qc !== c && Math.abs(qr - r) !== Math.abs(qc - c));
  const solve = (r) => {
    if (done || frames.length > 32) return;
    if (r === n) {
      done = true;
      frames.push({ n, queens: [...queens], tryPos: null, ok: true, line: 1, msg: isVi ? `Đặt đủ ${n} hậu hợp lệ!` : `All ${n} queens placed safely!`, ds: `Q=[${queens.join(",")}]` });
      return;
    }
    for (let c = 0; c < n; c++) {
      const ok = safe(r, c);
      frames.push({ n, queens: [...queens], tryPos: [r, c], conflict: !ok, line: ok ? 3 : 2, msg: ok ? (isVi ? `Ô (${r},${c}) an toàn → đặt hậu.` : `(${r},${c}) safe → place queen.`) : (isVi ? `Ô (${r},${c}) bị khống chế → bỏ qua.` : `(${r},${c}) attacked → skip.`), ds: `row=${r}, col=${c}, Q=[${queens.join(",")}]` });
      if (ok) {
        queens.push(c);
        solve(r + 1);
        if (done) return;
        queens.pop();
        frames.push({ n, queens: [...queens], tryPos: [r, c], conflict: false, line: 4, msg: isVi ? `Quay lui từ hàng ${r}, cột ${c}.` : `Backtrack from (${r},${c}).`, ds: `Q=[${queens.join(",")}]` });
      }
    }
  };
  frames.push({ n, queens: [], tryPos: null, line: 0, msg: isVi ? `Bài toán ${n} quân hậu trên bàn ${n}×${n}.` : `${n}-Queens problem on a ${n}×${n} board.`, ds: `n=${n}` });
  solve(0);
  return frames;
}

function renderNQueensSvg(f) {
  const n = f.n;
  const sz = Math.floor(216 / n);
  const ox = Math.floor((700 - n * sz) / 2);
  const oy = 26;
  const out = [];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const dark = (r + c) % 2 === 1;
      const isTry = f.tryPos && f.tryPos[0] === r && f.tryPos[1] === c;
      const fill = isTry ? (f.conflict ? "#7f1d1d" : "#78350f") : dark ? "#1e293b" : "#334155";
      const stroke = isTry ? (f.conflict ? "#ff5e57" : "#f59e0b") : "#0f172a";
      out.push(`<rect x="${ox + c * sz}" y="${oy + r * sz}" width="${sz}" height="${sz}" fill="${fill}" stroke="${stroke}" stroke-width="${isTry ? 2.5 : 1}" />`);
      if (f.queens[r] === c) {
        out.push(`<text x="${ox + c * sz + sz / 2}" y="${oy + r * sz + sz / 2 + 8}" text-anchor="middle" fill="${f.ok ? "#22c55e" : "#2BC4D6"}" font-size="${Math.round(sz * 0.56)}" font-weight="700">♛</text>`);
      } else if (isTry && f.conflict) {
        out.push(`<text x="${ox + c * sz + sz / 2}" y="${oy + r * sz + sz / 2 + 7}" text-anchor="middle" fill="#ff5e57" font-size="18" font-weight="700">✕</text>`);
      }
    }
  }
  return out.join("");
}

function buildTextSegBT(presetKey, isVi) {
  const dict = new Set(["BLUE", "BLUEJAY", "JAY", "BIRD", "CAT", "CATS", "AND", "SAND", "DOG"]);
  const text = presetKey === "p2" ? "CATSANDDOG" : "BLUEJAYBIRD";
  const frames = [];
  let found = false;
  const parts = [];
  const solve = (i) => {
    if (found || frames.length > 26) return;
    if (i === text.length) {
      found = true;
      frames.push({ text, pos: i, parts: [...parts], ok: true, line: 1, msg: isVi ? `Tách thành công: "${parts.join(" ")}"` : `Segmented: "${parts.join(" ")}"`, ds: `parts=[${parts.join(", ")}]` });
      return;
    }
    for (let j = i + 1; j <= text.length; j++) {
      const w = text.slice(i, j);
      if (dict.has(w)) {
        parts.push(w);
        frames.push({ text, pos: j, parts: [...parts], tryWord: w, line: 2, msg: isVi ? `Khớp từ "${w}" → đệ quy phần còn lại.` : `Matched "${w}" → recurse on suffix.`, ds: `parts=[${parts.join(", ")}]` });
        solve(j);
        if (found) return;
        parts.pop();
        frames.push({ text, pos: i, parts: [...parts], fail: true, tryWord: w, line: 3, msg: isVi ? `Nhánh "${w}" bế tắc → quay lui.` : `Branch "${w}" failed → backtrack.`, ds: `parts=[${parts.join(", ")}]` });
      }
    }
  };
  frames.push({ text, pos: 0, parts: [], line: 0, msg: isVi ? `Tách chuỗi "${text}" theo từ điển (Word Break).` : `Segment "${text}" using dictionary words.`, ds: `dict=${[...dict].slice(0, 6).join(",")}...` });
  solve(0);
  return frames;
}

function renderTextSegBTSvg(f) {
  const chars = f.text.split("");
  const done = chars.map((_, i) => i).filter((i) => i < f.pos);
  const arr = svgArray(chars, { active: f.pos < chars.length ? [f.pos] : [], done, yTop: 58, cellH: 40 });
  const chips = f.parts.map((w, i) => {
    const x = 90 + i * 150;
    return `<rect x="${x}" y="160" width="130" height="38" rx="8" fill="#14532d" stroke="#22c55e" stroke-width="2" />
      <text x="${x + 65}" y="184" text-anchor="middle" fill="#bbf7d0" font-size="12.5" font-weight="700">${esc(w)}</text>`;
  }).join("");
  return arr + chips;
}

function buildGameTree(presetKey, isVi) {
  const leaves = presetKey === "p2" ? { D: 6, E: 2, F: 9, G: 1 } : { D: 3, E: 5, F: 2, G: 9 };
  const bVal = Math.min(leaves.D, leaves.E);
  const cVal = Math.min(leaves.F, leaves.G);
  const aVal = Math.max(bVal, cVal);
  const nodes = {
    A: { x: 350, y: 46 }, B: { x: 195, y: 128 }, C: { x: 505, y: 128 },
    D: { x: 115, y: 215 }, E: { x: 275, y: 215 }, F: { x: 425, y: 215 }, G: { x: 585, y: 215 },
  };
  const edges = [["A", "B", ""], ["A", "C", ""], ["B", "D", ""], ["B", "E", ""], ["C", "F", ""], ["C", "G", ""]];
  const pruneG = leaves.F <= bVal;
  return [
    { nodes, edges, active: ["A"], done: [], bad: [], sub: { A: "MAX ?", B: "MIN ?", C: "MIN ?", D: leaves.D, E: leaves.E, F: leaves.F, G: leaves.G }, line: 0, msg: isVi ? "Cây Minimax 2 tầng (A: MAX, B/C: MIN)." : "2-ply Minimax tree (A: MAX, B/C: MIN).", ds: `leaves=[${Object.values(leaves).join(", ")}]` },
    { nodes, edges, active: ["B", "D", "E"], done: [], bad: [], sub: { A: "MAX ?", B: `min(${leaves.D},${leaves.E})`, C: "MIN ?", D: leaves.D, E: leaves.E, F: leaves.F, G: leaves.G }, line: 1, msg: isVi ? `Nhánh B (MIN) xét D=${leaves.D}, E=${leaves.E}.` : `MIN node B evaluates D=${leaves.D}, E=${leaves.E}.`, ds: `α=-∞, β=+∞` },
    { nodes, edges, active: ["A"], done: ["B", "D", "E"], bad: [], sub: { A: `α=${bVal}`, B: `${bVal}`, C: "MIN ?", D: leaves.D, E: leaves.E, F: leaves.F, G: leaves.G }, line: 2, msg: isVi ? `B chốt giá trị ${bVal}. Cập nhật ngưỡng α = ${bVal} tại MAX.` : `B returns ${bVal}. Update MAX bound α = ${bVal}.`, ds: `α=${bVal}` },
    { nodes, edges, active: ["C", "F"], done: ["B"], bad: [], sub: { A: `α=${bVal}`, B: `${bVal}`, C: `≤${leaves.F}`, D: leaves.D, E: leaves.E, F: leaves.F, G: leaves.G }, line: 3, msg: isVi ? `Xét F=${leaves.F} tại C (MIN) → C ≤ ${leaves.F}.` : `Inspect F=${leaves.F} under MIN node C → C ≤ ${leaves.F}.`, ds: `α=${bVal}, β=${leaves.F}` },
    { nodes, edges, active: [], done: ["A", "B", "D", "E", "F"], bad: pruneG ? ["C-G"] : [], sub: { A: `${aVal}`, B: `${bVal}`, C: pruneG ? `≤${leaves.F}` : `${cVal}`, D: leaves.D, E: leaves.E, F: leaves.F, G: pruneG ? "CUT" : leaves.G }, line: pruneG ? 4 : 5, msg: pruneG ? (isVi ? `Cắt tỉa Alpha-Beta nhánh G vì C ≤ ${leaves.F} ≤ α=${bVal}!` : `Alpha-Beta prunes G because C ≤ ${leaves.F} ≤ α=${bVal}!`) : (isVi ? `Không cắt tỉa → xét G=${leaves.G}, chốt MAX = ${aVal}.` : `No cutoff → evaluate G=${leaves.G}, final MAX = ${aVal}.`), ds: `best = ${aVal}` },
  ];
}

function buildOptBstBT(presetKey, isVi) {
  const keys = ["A", "B", "C"];
  const freqs = presetKey === "p2" ? [40, 10, 50] : [30, 50, 20];
  const sumF = freqs.reduce((a, b) => a + b, 0);
  const cost = (rIdx) => {
    let s = 0;
    for (let i = 0; i < 3; i++) s += freqs[i] * (Math.abs(i - rIdx) === 0 ? 1 : rIdx === 1 ? 2 : Math.abs(i - rIdx) === 1 ? 2 : 3);
    return s;
  };
  const costs = [cost(0), cost(1), cost(2)];
  const best = costs.indexOf(Math.min(...costs));
  const frames = [];
  keys.forEach((rk, i) => {
    frames.push({ keys, freqs, rootIdx: i, costs, best, line: 2, msg: isVi ? `Thử gốc "${rk}" (tần suất ${freqs[i]}) → chi phí tìm kiếm có trọng số = ${costs[i]}.` : `Try root "${rk}" (freq ${freqs[i]}) → weighted cost = ${costs[i]}.`, ds: `sumF=${sumF}, cost(${rk})=${costs[i]}` });
  });
  frames.push({ keys, freqs, rootIdx: best, costs, best, done: true, line: 3, msg: isVi ? `Tối ưu: chọn "${keys[best]}" làm gốc với chi phí thấp nhất = ${costs[best]}.` : `Optimal: choose "${keys[best]}" as root with min cost = ${costs[best]}.`, ds: `minCost = ${costs[best]}` });
  return frames;
}

function renderOptBstSvg(f) {
  const bar = svgArray(f.keys.map((k, i) => `${k} (${f.freqs[i]})`), { active: f.done ? [] : [f.rootIdx], done: f.done ? [f.best] : [], yTop: 40 });
  const score = f.costs.map((c, i) => {
    const x = 115 + i * 170;
    const isSel = i === f.rootIdx;
    return `<rect x="${x}" y="155" width="130" height="62" rx="10" fill="${isSel ? (f.done ? "#14532d" : "#2d220a") : "#1e293b"}" stroke="${isSel ? (f.done ? "#22c55e" : "#f59e0b") : "#334155"}" stroke-width="2" />
      <text x="${x + 65}" y="180" text-anchor="middle" fill="#94a3b8" font-size="11">root = ${f.keys[i]}</text>
      <text x="${x + 65}" y="204" text-anchor="middle" fill="#f8fafc" font-size="18" font-weight="700">${c}</text>`;
  }).join("");
  return bar + score;
}

export function mountPack02Lab(container, simId, lang) {
  switch (simId) {
    case "subset-sum-bt-lab":
      return mountCockpitLab(container, lang, {
        level: "L2", badge: "O(2ⁿ)",
        title: { vi: "Subset Sum (Quay lui)", en: "Subset Sum (Backtracking)" },
        caption: { vi: "Thử nhánh lấy / bỏ từng phần tử và cắt tỉa khi rem < 0.", en: "Branch on include/exclude and prune whenever rem < 0." },
        presets: [{ key: "p1", vi: "[2,4,5,9], T=11", en: "[2,4,5,9], T=11" }, { key: "p2", vi: "[3,5,7,10], T=12", en: "[3,5,7,10], T=12" }],
        codeHead: "subsetSum(i, rem)",
        code: [
          "function subsetSum(i, rem):",
          "  if rem == 0: return true",
          "  if rem < 0 or i == n: return false",
          "  if subsetSum(i+1, rem - A[i]): return true",
          "  return subsetSum(i+1, rem)",
        ],
        buildFrames: buildSubsetSumBT,
        renderSvg: renderSubsetSumBTSvg,
      });
    case "nqueens-bt-lab":
      return mountCockpitLab(container, lang, {
        level: "L2", badge: "Backtracking",
        title: { vi: "N-Queens (Đặt quân hậu)", en: "N-Queens (Backtracking)" },
        caption: { vi: "Đặt từng hàng, kiểm tra cột & đường chéo, quay lui khi kẹt.", en: "Place row by row, check column & diagonals, backtrack on dead ends." },
        presets: [{ key: "n4", vi: "4×4", en: "4×4" }, { key: "n5", vi: "5×5", en: "5×5" }],
        codeHead: "placeQueens(row)",
        code: [
          "function placeQueens(row):",
          "  if row == n: return true",
          "  for col in 0..n-1: if conflict: continue",
          "  place(row, col); if placeQueens(row+1): return true",
          "  remove(row, col)  // backtrack",
        ],
        buildFrames: buildNQueens,
        renderSvg: renderNQueensSvg,
      });
    case "text-seg-bt-lab":
      return mountCockpitLab(container, lang, {
        level: "L2", badge: "Word Break",
        title: { vi: "Tách chuỗi (Backtracking)", en: "Text Segmentation (Backtracking)" },
        caption: { vi: "Thử khớp từng tiền tố trong từ điển và quay lui khi bế tắc.", en: "Try matching dictionary prefixes and backtrack on dead ends." },
        presets: [{ key: "p1", vi: "BLUEJAYBIRD", en: "BLUEJAYBIRD" }, { key: "p2", vi: "CATSANDDOG", en: "CATSANDDOG" }],
        codeHead: "splittable(i)",
        code: [
          "function splittable(i):",
          "  if i == n: return true",
          "  if dict.has(s[i..j]) and splittable(j): return true",
          "  backtrack to try longer prefix",
        ],
        buildFrames: buildTextSegBT,
        renderSvg: renderTextSegBTSvg,
      });
    case "game-tree-lab":
      return mountCockpitLab(container, lang, {
        level: "L2", badge: "Alpha-Beta",
        title: { vi: "Cây trò chơi Minimax & Alpha-Beta", en: "Minimax & Alpha-Beta Pruning" },
        caption: { vi: "Cắt tỉa nhánh không thể cải thiện giá trị của MAX/MIN.", en: "Prune branches that cannot improve the current MAX/MIN bound." },
        presets: [{ key: "p1", vi: "Có cắt tỉa", en: "With cutoff" }, { key: "p2", vi: "Xét đủ nhánh", en: "Full scan" }],
        codeHead: "alphabeta(node, α, β)",
        code: [
          "function alphabeta(node, α, β):",
          "  evaluate left child (MIN)",
          "  α = max(α, leftVal)",
          "  inspect right child first leaf",
          "  if β <= α: prune remaining subtree!",
          "  return max(leftVal, rightVal)",
        ],
        buildFrames: buildGameTree,
        renderSvg: (f) => svgGraph(f.nodes, f.edges, { activeNodes: f.active, doneNodes: f.done, badEdges: f.bad, subLabels: f.sub }),
      });
    case "optimal-bst-bt-lab":
      return mountCockpitLab(container, lang, {
        level: "L3", badge: "Brute Force → DP",
        title: { vi: "Cây BST tối ưu (Tìm gốc thử-sai)", en: "Optimal BST (Recursive Root Search)" },
        caption: { vi: "So sánh chi phí có trọng số khi chọn từng khóa làm gốc.", en: "Compare weighted search costs across candidate root keys." },
        presets: [{ key: "p1", vi: "freq [30,50,20]", en: "freq [30,50,20]" }, { key: "p2", vi: "freq [40,10,50]", en: "freq [40,10,50]" }],
        codeHead: "optCost(i, j)",
        code: [
          "function optCost(i, j):",
          "  if i > j: return 0",
          "  try each r in i..j: cost(r) = sumF + left + right",
          "  return min cost(r)",
        ],
        buildFrames: buildOptBstBT,
        renderSvg: renderOptBstSvg,
      });
    default:
      return () => {};
  }
}
