/**
 * Work Playbook — DSA Labs Pack P09 (APSP & Network Flow Applications)
 * Labs: floyd-warshall-lab (L3), johnson-apsp-lab (L4), bipartite-matching-lab (L3),
 *       baseball-elim-lab (L4), project-selection-lab (L4)
 */
import { mountCockpitLab, svgGraph, svgMatrix } from "./dsa-lab-kit.js";

export const PACK_09_IDS = [
  "floyd-warshall-lab",
  "johnson-apsp-lab",
  "bipartite-matching-lab",
  "baseball-elim-lab",
  "project-selection-lab",
];

function buildFloyd(presetKey, isVi) {
  const INF = Infinity;
  const d = presetKey === "p2"
    ? [[0, 5, INF, 10], [INF, 0, 3, INF], [INF, INF, 0, 1], [INF, INF, INF, 0]]
    : [[0, 3, 8, INF], [INF, 0, INF, 1], [INF, 4, 0, INF], [2, INF, INF, 0]];
  const n = 4;
  const frames = [{ mat: d.map((r) => [...r]), cur: null, k: -1, line: 0, msg: isVi ? "Ma trận khoảng cách ban đầu D⁰ (∞ = chưa có đường trực tiếp)." : "Initial distance matrix D⁰.", ds: `k = init` }];
  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
      }
    }
    frames.push({ mat: d.map((r) => [...r]), cur: [k, k], k, line: 2, msg: isVi ? `Cho phép đi trung gian qua đỉnh k = ${k} → cập nhật ma trận D^${k + 1}.` : `Allow intermediate vertex k = ${k} → updated D^${k + 1}.`, ds: `k = ${k}` });
  }
  return frames;
}

function buildJohnson(presetKey, isVi) {
  const nodes = { q: { x: 100, y: 130 }, A: { x: 265, y: 66 }, B: { x: 265, y: 194 }, C: { x: 460, y: 66 }, D: { x: 580, y: 130 } };
  const edges = [["q", "A", 0], ["q", "B", 0], ["A", "C", -2], ["B", "A", 1], ["C", "D", 2]];
  const reweighted = [["A", "C", 0], ["B", "A", 1], ["C", "D", 2]];
  return [
    { nodes, edges, active: ["q"], done: [], sub: { q: "h=0" }, line: 0, msg: isVi ? "Thêm đỉnh ảo q nối trọng số 0 tới mọi đỉnh." : "Add dummy source q with 0-weight edges to all nodes.", ds: `step 1: augment G` },
    { nodes, edges, active: ["A", "B", "C", "D"], done: ["q"], sub: { A: "h=0", B: "h=0", C: "h=-2", D: "h=0" }, line: 1, msg: isVi ? "Chạy Bellman-Ford từ q để tìm thế năng h(v)." : "Run Bellman-Ford from q to compute potentials h(v).", ds: `h={A:0, B:0, C:-2, D:0}` },
    { nodes, edges: reweighted, active: [], done: ["A", "B", "C", "D"], sub: { A: "0", B: "0", C: "-2", D: "0" }, line: 2, msg: isVi ? "Tái trọng số w'(u,v) = w(u,v) + h(u) − h(v) ≥ 0!" : "Reweight w'(u,v) = w + h(u) − h(v) ≥ 0!", ds: `all weights ≥ 0` },
    { nodes, edges: reweighted, active: [], done: ["A", "B", "C", "D"], sub: { A: "Dijk", B: "Dijk", C: "Dijk", D: "Dijk" }, line: 3, msg: isVi ? "Chạy Dijkstra từ từng đỉnh trong O(V(E+V) log V)!" : "Run Dijkstra from every vertex in O(V(E+V) log V)!", ds: `APSP ready` },
  ];
}

function buildBipartite(presetKey, isVi) {
  const nodes = { s: { x: 85, y: 130 }, L1: { x: 245, y: 60 }, L2: { x: 245, y: 130 }, L3: { x: 245, y: 200 }, R1: { x: 455, y: 60 }, R2: { x: 455, y: 130 }, R3: { x: 455, y: 200 }, t: { x: 615, y: 130 } };
  const edges = [["s", "L1", 1], ["s", "L2", 1], ["s", "L3", 1], ["L1", "R1", 1], ["L1", "R2", 1], ["L2", "R2", 1], ["L3", "R3", 1], ["R1", "t", 1], ["R2", "t", 1], ["R3", "t", 1]];
  return [
    { nodes, edges, activeE: [], doneE: [], active: ["s", "t"], line: 0, msg: isVi ? "Quy về Max-Flow: thêm nguồn s, đích t với sức chứa mọi cạnh = 1." : "Reduce to Max-Flow: add s and t with unit capacities.", ds: `matching = 0` },
    { nodes, edges, activeE: ["s-L1", "L1-R1", "R1-t"], doneE: [], active: ["L1", "R1"], line: 1, msg: isVi ? "Đường tăng 1: s → L1 → R1 → t (ghép L1-R1)." : "Augment 1: s → L1 → R1 → t.", ds: `matching = 1` },
    { nodes, edges, activeE: ["s-L2", "L2-R2", "R2-t"], doneE: ["L1-R1"], active: ["L2", "R2"], line: 1, msg: isVi ? "Đường tăng 2: s → L2 → R2 → t (ghép L2-R2)." : "Augment 2: s → L2 → R2 → t.", ds: `matching = 2` },
    { nodes, edges, activeE: [], doneE: ["L1-R1", "L2-R2", "L3-R3"], active: [], line: 2, msg: isVi ? "Đường tăng 3: L3-R3. Cặp ghép cực đại = 3/3!" : "Augment 3: L3-R3. Max matching = 3/3!", ds: `maxMatching = 3` },
  ];
}

function buildBaseball(presetKey, isVi) {
  const mat = presetKey === "p2"
    ? [["NY", 75, 28, "Alive"], ["BAL", 71, 28, "Alive"], ["DET", 49, 27, "OUT!"]]
    : [["ATL", 83, 8, "Alive"], ["PHI", 80, 3, "Alive"], ["MON", 77, 1, "OUT!"]];
  return [
    { mat, cur: [0, 3], line: 0, msg: isVi ? "Kiểm tra đội yếu nhất: ngay cả khi thắng hết trận còn lại vẫn không đuổi kịp?" : "Check weakest team: max possible wins vs rivals.", ds: `step 1: trivial check` },
    { mat, cur: [2, 3], line: 1, msg: isVi ? "Xây mạng luồng giữa các cặp đội còn đấu với nhau." : "Build flow network for remaining inter-team games.", ds: `capacity = remaining games` },
    { mat, cur: [2, 3], path: [[2, 0], [2, 3]], line: 2, msg: isVi ? "Nếu luồng cực đại < tổng trận còn lại → đội đó chắc chắn bị loại!" : "If max-flow < total remaining games → mathematically eliminated!", ds: `Min-Cut witnesses elimination` },
  ];
}

function buildProjectSel(presetKey, isVi) {
  const nodes = { s: { x: 95, y: 130 }, P1: { x: 265, y: 76 }, P2: { x: 265, y: 184 }, T1: { x: 455, y: 76 }, T2: { x: 455, y: 184 }, t: { x: 605, y: 130 } };
  const edges = [["s", "P1", "+10"], ["s", "P2", "+6"], ["P1", "T1", "∞"], ["P2", "T1", "∞"], ["P2", "T2", "∞"], ["T1", "t", "7"], ["T2", "t", "4"]];
  return [
    { nodes, edges, active: ["s"], done: [], activeE: [], line: 0, msg: isVi ? "Dự án lãi (+10, +6) nối từ s; công cụ tốn (-7, -4) nối tới t; phụ thuộc = ∞." : "Profitable projects from s; tool costs to t; deps = ∞.", ds: `sumProfits = 16` },
    { nodes, edges, active: ["P1", "T1"], done: [], activeE: ["P1-T1"], line: 1, msg: isVi ? "Chọn P1 bắt buộc mua T1 (cạnh ∞ không thể bị cắt)." : "Picking P1 requires T1 (∞ edge cannot be cut).", ds: `P1 + T1 = +10 - 7 = +3` },
    { nodes, edges, active: [], done: ["s", "P1", "T1"], activeE: ["s-P2", "T1-t"], line: 2, msg: isVi ? "Min-Cut = 6 (bỏ P2) + 7 (mua T1) = 13 → Lợi nhuận tối đa = 16 − 13 = +3!" : "Min-Cut = 13 → Max Profit = 16 − 13 = +3!", ds: `optimal: pick {P1, T1}, net = +3` },
  ];
}

export function mountPack09Lab(container, simId, lang) {
  switch (simId) {
    case "floyd-warshall-lab":
      return mountCockpitLab(container, lang, {
        level: "L3", badge: "O(V³)",
        title: { vi: "Floyd-Warshall (APSP)", en: "Floyd-Warshall (APSP)" },
        caption: { vi: "Tìm đường ngắn nhất giữa mọi cặp đỉnh qua từng đỉnh trung gian k.", en: "All-pairs shortest paths via intermediate vertex relaxation." },
        presets: [{ key: "p1", vi: "Đồ thị 1", en: "Graph 1" }, { key: "p2", vi: "Đồ thị 2", en: "Graph 2" }],
        codeHead: "floydWarshall(D)",
        code: ["D = adjacency matrix", "for k = 0 to V-1:", "  D[i][j] = min(D[i][j], D[i][k] + D[k][j])", "return D"],
        buildFrames: buildFloyd,
        renderSvg: (f) => svgMatrix(f.mat, { rowLabels: ["0", "1", "2", "3"], colLabels: ["0", "1", "2", "3"], cur: f.cur, title: f.k < 0 ? "D⁰" : `D^${f.k + 1} (k=${f.k})` }),
      });
    case "johnson-apsp-lab":
      return mountCockpitLab(container, lang, {
        level: "L4", badge: "O(VE log V)",
        title: { vi: "Johnson's Algorithm (APSP thưa)", en: "Johnson's Algorithm (Sparse APSP)" },
        caption: { vi: "Kết hợp Bellman-Ford tái trọng số dương + Dijkstra từ mọi đỉnh.", en: "Reweight edges non-negative via Bellman-Ford, then run Dijkstra." },
        presets: [{ key: "p1", vi: "Đồ thị mẫu", en: "Demo graph" }],
        codeHead: "johnson(G)",
        code: ["add dummy q with 0-edges to V", "h = bellmanFord(G', q)", "reweight w'(u,v) = w + h[u] - h[v]", "run Dijkstra from each vertex"],
        buildFrames: buildJohnson,
        renderSvg: (f) => svgGraph(f.nodes, f.edges, { directed: true, activeNodes: f.active, doneNodes: f.done, subLabels: f.sub }),
      });
    case "bipartite-matching-lab":
      return mountCockpitLab(container, lang, {
        level: "L3", badge: "Max-Flow",
        title: { vi: "Ghép cặp 2 phía (Bipartite Matching)", en: "Maximum Bipartite Matching" },
        caption: { vi: "Quy bài toán ghép cặp về luồng cực đại với sức chứa đơn vị 1.", en: "Reduce matching to unit-capacity Max-Flow." },
        presets: [{ key: "p1", vi: "3×3 demo", en: "3×3 demo" }],
        codeHead: "bipartiteMatch(L, R, E)",
        code: ["add source s -> L and R -> t (cap 1)", "while augmenting path exists: push +1 flow", "return max matching size"],
        buildFrames: buildBipartite,
        renderSvg: (f) => svgGraph(f.nodes, f.edges, { directed: true, activeNodes: f.active, activeEdges: f.activeE, doneEdges: f.doneE }),
      });
    case "baseball-elim-lab":
      return mountCockpitLab(container, lang, {
        level: "L4", badge: "Min-Cut",
        title: { vi: "Baseball Elimination (Max-Flow)", en: "Baseball Elimination" },
        caption: { vi: "Dùng Min-Cut chứng minh một đội chắc chắn hết cơ hội vô địch.", en: "Use Min-Cut to certify a team is mathematically eliminated." },
        presets: [{ key: "p1", vi: "NL East", en: "NL East" }, { key: "p2", vi: "AL East", en: "AL East" }],
        codeHead: "isEliminated(team x)",
        code: ["check trivial: w[x]+r[x] < w[i]", "build game-node flow network", "if maxFlow < sumGames: ELIMINATED"],
        buildFrames: buildBaseball,
        renderSvg: (f) => svgMatrix(f.mat, { rowLabels: ["T1", "T2", "T3"], colLabels: ["Team", "W", "Rem", "Status"], cur: f.cur, path: f.path || [], title: "Flow Reduction" }),
      });
    case "project-selection-lab":
      return mountCockpitLab(container, lang, {
        level: "L4", badge: "s-t Cut",
        title: { vi: "Project Selection (Min-Cut)", en: "Project Selection (Min-Cut)" },
        caption: { vi: "Chọn tập dự án + phụ thuộc tối đa lợi nhuận bằng lát cắt cực tiểu.", en: "Maximize net profit with prerequisites via minimum s-t cut." },
        presets: [{ key: "p1", vi: "2 dự án, 2 công cụ", en: "2 projects, 2 tools" }],
        codeHead: "maxProfit(projects, costs)",
        code: ["s -> project (cap profit), dep -> t (cap cost)", "prerequisites = edge cap ∞", "maxProfit = sum(profits) - minCut(s, t)"],
        buildFrames: buildProjectSel,
        renderSvg: (f) => svgGraph(f.nodes, f.edges, { directed: true, activeNodes: f.active, doneNodes: f.done, activeEdges: f.activeE }),
      });
    default:
      return () => {};
  }
}
