/**
 * Work Playbook — DSA Labs Pack P06 (Dynamic Programming II)
 * Labs: knapsack-dp-lab (L2), subset-sum-dp-lab (L3), matrix-chain-lab (L3),
 *       optimal-bst-dp-lab (L3), tree-mis-dp-lab (L3)
 */
import { mountCockpitLab, svgGraph, svgMatrix } from "./dsa-lab-kit.js";

export const PACK_06_IDS = [
  "knapsack-dp-lab",
  "subset-sum-dp-lab",
  "matrix-chain-lab",
  "optimal-bst-dp-lab",
  "tree-mis-dp-lab",
];

function buildKnapsack(presetKey, isVi) {
  const items = presetKey === "p2" ? [{ w: 1, v: 1 }, { w: 2, v: 6 }, { w: 3, v: 10 }, { w: 4, v: 12 }] : [{ w: 1, v: 1 }, { w: 3, v: 4 }, { w: 4, v: 5 }, { w: 2, v: 3 }];
  const W = 5;
  const mat = Array.from({ length: items.length + 1 }, () => Array(W + 1).fill(0));
  const frames = [{ mat: mat.map((r) => [...r]), cur: [0, 0], line: 0, msg: isVi ? `Balo sức chứa W=${W}, ${items.length} món đồ.` : `Knapsack capacity W=${W}, ${items.length} items.`, ds: items.map((x, i) => `#${i + 1}(w${x.w},v${x.v})`).join(" ") }];
  for (let i = 1; i <= items.length; i++) {
    const { w, v } = items[i - 1];
    for (let cap = 0; cap <= W; cap++) {
      mat[i][cap] = cap < w ? mat[i - 1][cap] : Math.max(mat[i - 1][cap], mat[i - 1][cap - w] + v);
    }
    frames.push({ mat: mat.map((r) => [...r]), cur: [i, W], line: 2, msg: isVi ? `Xét món #${i} (w=${w}, v=${v}) → cập nhật cả hàng ${i}.` : `Process item #${i} (w=${w}, v=${v}) → row ${i} filled.`, ds: `best=${mat[i][W]}` });
  }
  frames.push({ mat: mat.map((r) => [...r]), cur: [items.length, W], path: [[items.length, W]], line: 3, msg: isVi ? `Giá trị tối đa = ${mat[items.length][W]}.` : `Maximum value = ${mat[items.length][W]}.`, ds: `answer=${mat[items.length][W]}` });
  return frames;
}

function buildSubsetSumDP(presetKey, isVi) {
  const arr = presetKey === "p2" ? [2, 3, 5] : [1, 3, 4];
  const T = 6;
  const mat = Array.from({ length: arr.length + 1 }, () => Array(T + 1).fill("F"));
  for (let i = 0; i <= arr.length; i++) mat[i][0] = "T";
  const frames = [{ mat: mat.map((r) => [...r]), arr, cur: [0, 0], line: 0, msg: isVi ? `dp[i][s] = có tạo được tổng s từ i số đầu?` : `dp[i][s] = can sum s be formed from first i items?`, ds: `T=${T}` }];
  for (let i = 1; i <= arr.length; i++) {
    const x = arr[i - 1];
    for (let s = 1; s <= T; s++) {
      mat[i][s] = mat[i - 1][s] === "T" || (s >= x && mat[i - 1][s - x] === "T") ? "T" : "F";
    }
    frames.push({ mat: mat.map((r) => [...r]), arr, cur: [i, T], line: 2, msg: isVi ? `Thêm phần tử ${x} → dp[${i}][${T}] = ${mat[i][T]}.` : `Add ${x} → dp[${i}][${T}] = ${mat[i][T]}.`, ds: `answer=${mat[i][T]}` });
  }
  return frames;
}

function buildMatrixChain(presetKey, isVi) {
  const p = presetKey === "p2" ? [10, 20, 30, 40, 30] : [10, 30, 5, 60];
  const n = p.length - 1;
  const mat = Array.from({ length: n }, () => Array(n).fill(null));
  for (let i = 0; i < n; i++) mat[i][i] = 0;
  const frames = [{ mat: mat.map((r) => [...r]), p, cur: [0, 0], line: 0, msg: isVi ? `Kích thước p = [${p.join(", ")}] → ${n} ma trận.` : `Dimensions p = [${p.join(", ")}] → ${n} matrices.`, ds: `base: m[i][i]=0` }];
  for (let len = 2; len <= n; len++) {
    for (let i = 0; i <= n - len; i++) {
      const j = i + len - 1;
      let best = Infinity, bk = i;
      for (let k = i; k < j; k++) {
        const q = mat[i][k] + mat[k + 1][j] + p[i] * p[k + 1] * p[j + 1];
        if (q < best) { best = q; bk = k; }
      }
      mat[i][j] = best;
      frames.push({ mat: mat.map((r) => [...r]), p, cur: [i, j], line: 2, msg: isVi ? `m[${i}][${j}] tối ưu tại điểm cắt k=${bk} → ${best} phép nhân.` : `m[${i}][${j}] best split k=${bk} → ${best} scalar mults.`, ds: `m[${i}][${j}]=${best}` });
    }
  }
  return frames;
}

function buildOptBstDP(presetKey, isVi) {
  const f = presetKey === "p2" ? [25, 15, 35, 25] : [34, 8, 50, 12];
  const n = f.length;
  const dp = Array.from({ length: n }, () => Array(n).fill(null));
  const sum = (i, j) => f.slice(i, j + 1).reduce((a, b) => a + b, 0);
  for (let i = 0; i < n; i++) dp[i][i] = f[i];
  const frames = [{ mat: dp.map((r) => [...r]), cur: [0, 0], line: 0, msg: isVi ? `Tần suất f = [${f.join(", ")}]. Khởi tạo đường chéo dp[i][i]=f[i].` : `Freqs f = [${f.join(", ")}]. Init diagonal dp[i][i]=f[i].`, ds: `n=${n}` }];
  for (let len = 2; len <= n; len++) {
    for (let i = 0; i <= n - len; i++) {
      const j = i + len - 1;
      let best = Infinity;
      const w = sum(i, j);
      for (let r = i; r <= j; r++) {
        const left = r > i ? dp[i][r - 1] : 0;
        const right = r < j ? dp[r + 1][j] : 0;
        best = Math.min(best, left + right + w);
      }
      dp[i][j] = best;
      frames.push({ mat: dp.map((r) => [...r]), cur: [i, j], line: 2, msg: isVi ? `dp[${i}][${j}] = ${best} (đã cộng sum=${w}).` : `dp[${i}][${j}] = ${best} (incl. weight sum=${w}).`, ds: `minCost=${best}` });
    }
  }
  return frames;
}

function buildTreeMis(presetKey, isVi) {
  const w = presetKey === "p2" ? { A: 10, B: 6, C: 7, D: 4, E: 8, F: 5 } : { A: 12, B: 4, C: 5, D: 7, E: 3, F: 6 };
  const nodes = { A: { x: 350, y: 48 }, B: { x: 210, y: 128 }, C: { x: 490, y: 128 }, D: { x: 130, y: 212 }, E: { x: 280, y: 212 }, F: { x: 490, y: 212 } };
  const edges = [["A", "B", ""], ["A", "C", ""], ["B", "D", ""], ["B", "E", ""], ["C", "F", ""]];
  const inD = { D: w.D, E: w.E, F: w.F };
  const outD = { D: 0, E: 0, F: 0 };
  inD.B = w.B + outD.D + outD.E;
  outD.B = Math.max(inD.D, outD.D) + Math.max(inD.E, outD.E);
  inD.C = w.C + outD.F;
  outD.C = Math.max(inD.F, outD.F);
  inD.A = w.A + outD.B + outD.C;
  outD.A = Math.max(inD.B, outD.B) + Math.max(inD.C, outD.C);
  const ans = Math.max(inD.A, outD.A);
  return [
    { nodes, edges, active: ["D", "E", "F"], done: [], sub: { D: `in=${inD.D}/0`, E: `in=${inD.E}/0`, F: `in=${inD.F}/0` }, line: 0, msg: isVi ? "Duyệt post-order từ lá: in[v]=w[v], out[v]=0." : "Post-order from leaves: in[v]=w[v], out[v]=0.", ds: `leaves computed` },
    { nodes, edges, active: ["B", "C"], done: ["D", "E", "F"], sub: { B: `${inD.B}/${outD.B}`, C: `${inD.C}/${outD.C}`, D: w.D, E: w.E, F: w.F }, line: 2, msg: isVi ? `B: in=${inD.B}, out=${outD.B} · C: in=${inD.C}, out=${outD.C}.` : `B: in=${inD.B}, out=${outD.B} · C: in=${inD.C}, out=${outD.C}.`, ds: `in/out B,C ready` },
    { nodes, edges, active: [], done: ["A", "D", "E", "F"], sub: { A: `${inD.A}/${outD.A}`, B: `${inD.B}/${outD.B}`, C: `${inD.C}/${outD.C}` }, line: 3, msg: isVi ? `Gốc A: max(in=${inD.A}, out=${outD.A}) = ${ans}!` : `Root A: max(in=${inD.A}, out=${outD.A}) = ${ans}!`, ds: `Max Independent Set = ${ans}` },
  ];
}

export function mountPack06Lab(container, simId, lang) {
  switch (simId) {
    case "knapsack-dp-lab":
      return mountCockpitLab(container, lang, {
        level: "L2", badge: "O(n·W)",
        title: { vi: "0/1 Knapsack (Balo DP)", en: "0/1 Knapsack DP" },
        caption: { vi: "Mỗi món lấy 1 lần hoặc bỏ — bảng 2D theo sức chứa W.", en: "Take or skip each item once via a 2D capacity table." },
        presets: [{ key: "p1", vi: "Bộ mẫu 1", en: "Sample 1" }, { key: "p2", vi: "Bộ mẫu 2", en: "Sample 2" }],
        codeHead: "knapsack01(items, W)",
        code: ["dp = zeros(n+1, W+1)", "for i=1..n, cap=0..W:", "  dp[i][cap] = max(skip, v + dp[i-1][cap-w])", "return dp[n][W]"],
        buildFrames: buildKnapsack,
        renderSvg: (f) => svgMatrix(f.mat, { rowLabels: ["0", "#1", "#2", "#3", "#4"], colLabels: ["0", "1", "2", "3", "4", "5"], cur: f.cur, path: f.path || [], title: "dp[i][cap]" }),
      });
    case "subset-sum-dp-lab":
      return mountCockpitLab(container, lang, {
        level: "L3", badge: "O(n·T)",
        title: { vi: "Subset Sum (Pseudo-poly DP)", en: "Subset Sum (DP Table)" },
        caption: { vi: "Khử bài toán quay lui 2ⁿ thành bảng boolean O(n·T).", en: "Turn 2ⁿ backtracking into an O(n·T) boolean DP table." },
        presets: [{ key: "p1", vi: "[1,3,4], T=6", en: "[1,3,4], T=6" }, { key: "p2", vi: "[2,3,5], T=6", en: "[2,3,5], T=6" }],
        codeHead: "subsetSumDP(A, T)",
        code: ["dp[i][0] = true for all i", "for i=1..n, s=1..T:", "  dp[i][s] = dp[i-1][s] || dp[i-1][s-A[i]]", "return dp[n][T]"],
        buildFrames: buildSubsetSumDP,
        renderSvg: (f) => svgMatrix(f.mat, { rowLabels: ["∅", ...f.arr.map(String)], colLabels: ["0", "1", "2", "3", "4", "5", "6"], cur: f.cur, title: "dp[i][sum]" }),
      });
    case "matrix-chain-lab":
      return mountCockpitLab(container, lang, {
        level: "L3", badge: "O(n³)",
        title: { vi: "Nhân chuỗi ma trận (Matrix Chain)", en: "Matrix Chain Multiplication" },
        caption: { vi: "DP theo khoảng để chọn dấu ngoặc giảm số phép nhân vô hướng.", en: "Interval DP choosing optimal parenthesization." },
        presets: [{ key: "p1", vi: "3 ma trận", en: "3 matrices" }, { key: "p2", vi: "4 ma trận", en: "4 matrices" }],
        codeHead: "matrixChainOrder(p)",
        code: ["m[i][i] = 0", "for len=2..n, i=0..n-len:", "  m[i][j] = min_k(m[i][k]+m[k+1][j]+p[i]p[k+1]p[j+1])", "return m[0][n-1]"],
        buildFrames: buildMatrixChain,
        renderSvg: (f) => svgMatrix(f.mat, { rowLabels: f.mat.map((_, i) => `M${i}`), colLabels: f.mat.map((_, i) => `M${i}`), cur: f.cur, title: "m[i][j]" }),
      });
    case "optimal-bst-dp-lab":
      return mountCockpitLab(container, lang, {
        level: "L3", badge: "O(n³)",
        title: { vi: "Cây BST tối ưu (Interval DP)", en: "Optimal BST (Interval DP)" },
        caption: { vi: "Điền theo đường chéo để tìm cây tìm kiếm nhị phân có chi phí thấp nhất.", en: "Fill by interval length to minimize weighted search cost." },
        presets: [{ key: "p1", vi: "CLRS [34,8,50,12]", en: "CLRS [34,8,50,12]" }, { key: "p2", vi: "[25,15,35,25]", en: "[25,15,35,25]" }],
        codeHead: "optimalBST(freq)",
        code: ["dp[i][i] = freq[i]", "for len=2..n, i=0..n-len:", "  dp[i][j] = sum(i..j) + min_r(left + right)", "return dp[0][n-1]"],
        buildFrames: buildOptBstDP,
        renderSvg: (f) => svgMatrix(f.mat, { rowLabels: f.mat.map((_, i) => `k${i}`), colLabels: f.mat.map((_, i) => `k${i}`), cur: f.cur, title: "dp[i][j]" }),
      });
    case "tree-mis-dp-lab":
      return mountCockpitLab(container, lang, {
        level: "L3", badge: "O(n)",
        title: { vi: "Tree DP (Tập độc lập lớn nhất)", en: "Tree DP (Max Independent Set)" },
        caption: { vi: "Tính in[v] (chọn v) và out[v] (không chọn v) theo post-order.", en: "Compute in[v] and out[v] bottom-up in post-order." },
        presets: [{ key: "p1", vi: "Bộ trọng số 1", en: "Weights 1" }, { key: "p2", vi: "Bộ trọng số 2", en: "Weights 2" }],
        codeHead: "treeMIS(v)",
        code: ["post-order DFS from leaves", "in[v] = w[v] + sum(out[child])", "out[v] = sum(max(in[child], out[child]))", "return max(in[root], out[root])"],
        buildFrames: buildTreeMis,
        renderSvg: (f) => svgGraph(f.nodes, f.edges, { activeNodes: f.active, doneNodes: f.done, subLabels: f.sub }),
      });
    default:
      return () => {};
  }
}
