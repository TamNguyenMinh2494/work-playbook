/**
 * Work Playbook — DSA Labs Pack P08 (Graph Algorithms I)
 * Labs: flood-fill-lab (L1), topo-sort-lab (L2), tarjan-scc-lab (L3),
 *       kosaraju-scc-lab (L3), bellman-ford-lab (L3)
 */
import { mountCockpitLab, svgGraph } from "./dsa-lab-kit.js";

export const PACK_08_IDS = [
  "flood-fill-lab",
  "topo-sort-lab",
  "tarjan-scc-lab",
  "kosaraju-scc-lab",
  "bellman-ford-lab",
];

function buildFloodFill(presetKey, isVi) {
  const g = [
    [1, 1, 0, 0, 1],
    [1, 0, 0, 1, 1],
    [0, 0, 1, 1, 0],
    [0, 1, 1, 0, 0],
  ];
  const sr = presetKey === "p2" ? 1 : 0;
  const sc = presetKey === "p2" ? 3 : 0;
  const vis = new Set();
  const q = [[sr, sc]];
  const frames = [];
  frames.push({ g, vis: new Set(), cur: [sr, sc], line: 0, msg: isVi ? `Bắt đầu loang (BFS) từ ô (${sr},${sc}).` : `Start flood-fill BFS at (${sr},${sc}).`, ds: `queue=[(${sr},${sc})]` });
  while (q.length) {
    const [r, c] = q.shift();
    const key = `${r},${c}`;
    if (vis.has(key)) continue;
    vis.add(key);
    frames.push({ g, vis: new Set(vis), cur: [r, c], line: 2, msg: isVi ? `Tô màu ô (${r},${c}) và đẩy các láng giềng cùng màu vào queue.` : `Paint (${r},${c}) and enqueue matching neighbors.`, ds: `visited=${vis.size}` });
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < 4 && nc >= 0 && nc < 5 && g[nr][nc] === 1 && !vis.has(`${nr},${nc}`)) q.push([nr, nc]);
    }
  }
  frames.push({ g, vis: new Set(vis), cur: null, done: true, line: 3, msg: isVi ? `Loang xong! Vùng liên thông gồm ${vis.size} ô.` : `Done! Connected region has ${vis.size} cells.`, ds: `regionSize=${vis.size}` });
  return frames;
}

function renderFloodSvg(f) {
  const sz = 48;
  const ox = (700 - 5 * sz) / 2, oy = 38;
  const out = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 5; c++) {
      const k = `${r},${c}`;
      const isCur = f.cur && f.cur[0] === r && f.cur[1] === c;
      const isVis = f.vis.has(k);
      const isLand = f.g[r][c] === 1;
      const fill = isCur ? "#f59e0b" : isVis ? "#22c55e" : isLand ? "#2BC4D6" : "#1e293b";
      out.push(`<rect x="${ox + c * sz}" y="${oy + r * sz}" width="${sz - 4}" height="${sz - 4}" rx="8" fill="${fill}" stroke="#0f172a" stroke-width="2" />`);
    }
  }
  return out.join("");
}

function buildTopoSort(presetKey, isVi) {
  const nodes = { A: { x: 110, y: 128 }, B: { x: 260, y: 66 }, C: { x: 260, y: 190 }, D: { x: 430, y: 66 }, E: { x: 430, y: 190 }, F: { x: 585, y: 128 } };
  const edges = [["A", "B", ""], ["A", "C", ""], ["B", "D", ""], ["C", "D", ""], ["C", "E", ""], ["D", "F", ""], ["E", "F", ""]];
  const order = presetKey === "p2" ? ["A", "C", "B", "E", "D", "F"] : ["A", "B", "C", "D", "E", "F"];
  const frames = [{ nodes, edges, active: ["A"], done: [], order: [], line: 0, msg: isVi ? "Kahn's Algorithm: khởi tạo queue gồm các đỉnh in-degree = 0." : "Kahn's Algorithm: enqueue all vertices with in-degree 0.", ds: `queue=[A]` }];
  order.forEach((u, i) => {
    frames.push({ nodes, edges, active: [u], done: order.slice(0, i), order: order.slice(0, i + 1), line: 2, msg: isVi ? `Lấy ${u} khỏi queue, giảm bậc vào các đỉnh kề.` : `Pop ${u}, decrement in-degrees of neighbors.`, ds: `order=[${order.slice(0, i + 1).join(" → ")}]` });
  });
  frames.push({ nodes, edges, active: [], done: order, order, line: 3, msg: isVi ? `Hoàn tất sắp xếp topo (DAG hợp lệ): ${order.join(" → ")}.` : `Topological order complete: ${order.join(" → ")}.`, ds: `order=[${order.join(" → ")}]` });
  return frames;
}

function buildTarjan(presetKey, isVi) {
  const nodes = { A: { x: 150, y: 130 }, B: { x: 290, y: 66 }, C: { x: 290, y: 194 }, D: { x: 460, y: 130 }, E: { x: 590, y: 130 } };
  const edges = [["A", "B", ""], ["B", "C", ""], ["C", "A", ""], ["C", "D", ""], ["D", "E", ""], ["E", "D", ""]];
  return [
    { nodes, edges, active: ["A", "B", "C"], done: [], sub: { A: "0/0", B: "1/1", C: "2/2" }, line: 0, msg: isVi ? "DFS đi từ A → B → C, đẩy vào stack." : "DFS visits A → B → C, pushing onto stack.", ds: `stack=[A,B,C]` },
    { nodes, edges, active: ["C"], done: [], sub: { A: "0/0", B: "1/1", C: "2/0" }, line: 1, msg: isVi ? "Cạnh ngược C → A! Cập nhật low[C] = disc[A] = 0." : "Back-edge C → A! Update low[C] = disc[A] = 0.", ds: `stack=[A,B,C], low[C]=0` },
    { nodes, edges, active: ["A", "B", "C"], done: ["A", "B", "C"], sub: { A: "SCC#1", B: "SCC#1", C: "SCC#1" }, line: 2, msg: isVi ? "Tại A có low[A] == disc[A] → pop SCC#1 = {A, B, C}!" : "At A, low[A] == disc[A] → pop SCC#1 = {A, B, C}!", ds: `SCC1={A,B,C}` },
    { nodes, edges, active: [], done: ["A", "B", "C", "D", "E"], sub: { A: "SCC#1", B: "SCC#1", C: "SCC#1", D: "SCC#2", E: "SCC#2" }, line: 3, msg: isVi ? "Tương tự tách được SCC#2 = {D, E} trong O(V + E)!" : "Similarly pop SCC#2 = {D, E} in O(V + E)!", ds: `SCCs: {A,B,C}, {D,E}` },
  ];
}

function buildKosaraju(presetKey, isVi) {
  const nodes = { A: { x: 150, y: 130 }, B: { x: 290, y: 66 }, C: { x: 290, y: 194 }, D: { x: 460, y: 130 }, E: { x: 590, y: 130 } };
  const edges = [["A", "B", ""], ["B", "C", ""], ["C", "A", ""], ["C", "D", ""], ["D", "E", ""], ["E", "D", ""]];
  const rev = edges.map(([u, v]) => [v, u, ""]);
  return [
    { nodes, edges, active: ["A", "B", "C", "D", "E"], done: [], line: 0, msg: isVi ? "Lượt 1: DFS trên đồ thị gốc G ghi lại thứ tự hoàn tất (finish time)." : "Pass 1: DFS on G to record finish order stack.", ds: `finish=[E, D, C, B, A]` },
    { nodes, edges: rev, active: [], done: [], line: 1, msg: isVi ? "Đảo ngược toàn bộ chiều cạnh để tạo đồ thị chuyển vị Gᵀ." : "Reverse every edge to form transpose graph Gᵀ.", ds: `graph = Gᵀ` },
    { nodes, edges: rev, active: ["A", "B", "C"], done: ["A", "B", "C"], sub: { A: "SCC#1", B: "SCC#1", C: "SCC#1" }, line: 2, msg: isVi ? "Lượt 2: DFS trên Gᵀ từ đỉnh finish lớn nhất (A) → SCC#1 = {A,B,C}." : "Pass 2: DFS on Gᵀ from A → SCC#1 = {A,B,C}.", ds: `SCC1={A,B,C}` },
    { nodes, edges: rev, active: [], done: ["A", "B", "C", "D", "E"], sub: { A: "SCC#1", B: "SCC#1", C: "SCC#1", D: "SCC#2", E: "SCC#2" }, line: 3, msg: isVi ? "Tiếp tục với D → SCC#2 = {D,E}. Hoàn tất O(V + E)!" : "Continue at D → SCC#2 = {D,E}. Done in O(V + E)!", ds: `SCCs: {A,B,C}, {D,E}` },
  ];
}

function buildBellmanFord(presetKey, isVi) {
  const nodes = { S: { x: 110, y: 130 }, A: { x: 295, y: 62 }, B: { x: 295, y: 198 }, C: { x: 480, y: 62 }, D: { x: 585, y: 130 } };
  const edges = [["S", "A", 4], ["S", "B", 5], ["A", "C", -2], ["B", "A", -3], ["C", "D", 2], ["B", "D", 6]];
  const fmt = (d) => Object.fromEntries(Object.entries(d).map(([k, v]) => [k, v === Infinity ? "∞" : String(v)]));
  const d0 = { S: 0, A: Infinity, B: Infinity, C: Infinity, D: Infinity };
  const d1 = { S: 0, A: 4, B: 5, C: 2, D: 4 };
  const d2 = { S: 0, A: 2, B: 5, C: 0, D: 2 };
  return [
    { nodes, edges, active: ["S"], done: [], activeE: [], sub: fmt(d0), line: 0, msg: isVi ? "Khởi tạo dist[S] = 0, các đỉnh khác = ∞ (chấp nhận cạnh âm!)." : "Init dist[S] = 0, others = ∞ (supports negative edges!).", ds: `V=5, passes=V-1=4` },
    { nodes, edges, active: ["A", "B", "C", "D"], done: ["S"], activeE: ["S-A", "S-B", "A-C", "C-D"], sub: fmt(d1), line: 1, msg: isVi ? "Lượt 1: relax toàn bộ cạnh → A=4, B=5, C=2, D=4." : "Pass 1: relax all edges → A=4, B=5, C=2, D=4.", ds: `dist={S:0, A:4, B:5, C:2, D:4}` },
    { nodes, edges, active: ["A", "C", "D"], done: ["S", "B"], activeE: ["B-A", "A-C", "C-D"], sub: fmt(d2), line: 2, msg: isVi ? "Lượt 2: qua cạnh âm B→A (-3), cập nhật A=2, C=0, D=2!" : "Pass 2: via negative edge B→A (-3), A=2, C=0, D=2!", ds: `dist={S:0, A:2, B:5, C:0, D:2}` },
    { nodes, edges, active: [], done: ["S", "A", "B", "C", "D"], activeE: [], sub: fmt(d2), line: 3, msg: isVi ? "Lượt kiểm tra V: không cạnh nào giảm thêm → không có chu trình âm." : "Cycle check pass: no further relax → no negative cycle.", ds: `shortest paths finalized` },
  ];
}

export function mountPack08Lab(container, simId, lang) {
  switch (simId) {
    case "flood-fill-lab":
      return mountCockpitLab(container, lang, {
        level: "L1", badge: "O(m·n)",
        title: { vi: "Flood Fill (Loang BFS trên lưới)", en: "Flood Fill (Grid BFS)" },
        caption: { vi: "Tô màu toàn bộ vùng liên thông 4 hướng bằng hàng đợi.", en: "Color a 4-connected region using a BFS queue." },
        presets: [{ key: "p1", vi: "Góc trái (0,0)", en: "Start (0,0)" }, { key: "p2", vi: "Cụm phải (1,3)", en: "Start (1,3)" }],
        codeHead: "floodFill(grid, sr, sc)",
        code: ["queue.push((sr, sc))", "while queue not empty:", "  paint(r, c); push 4-neighbors", "return paintedCount"],
        buildFrames: buildFloodFill,
        renderSvg: renderFloodSvg,
      });
    case "topo-sort-lab":
      return mountCockpitLab(container, lang, {
        level: "L2", badge: "O(V + E)",
        title: { vi: "Topological Sort (Kahn's DAG)", en: "Topological Sort (Kahn's)" },
        caption: { vi: "Sắp xếp thứ tự phụ thuộc công việc trên đồ thị có hướng không chu trình.", en: "Order DAG dependencies using zero in-degree peeling." },
        presets: [{ key: "p1", vi: "Thứ tự 1", en: "Order 1" }, { key: "p2", vi: "Thứ tự 2", en: "Order 2" }],
        codeHead: "kahnTopoSort(G)",
        code: ["queue = nodes with inDegree == 0", "while queue not empty:", "  u = queue.pop(); order.push(u); dec neighbors", "if |order| < V: cycle detected!"],
        buildFrames: buildTopoSort,
        renderSvg: (f) => svgGraph(f.nodes, f.edges, { directed: true, activeNodes: f.active, doneNodes: f.done }),
      });
    case "tarjan-scc-lab":
      return mountCockpitLab(container, lang, {
        level: "L3", badge: "O(V + E)",
        title: { vi: "Tarjan's SCC (1 lượt DFS)", en: "Tarjan's SCC (Single DFS)" },
        caption: { vi: "Tìm thành phần liên thông mạnh chỉ bằng 1 lượt DFS và mảng disc/low.", en: "Find strongly connected components in one DFS pass." },
        presets: [{ key: "p1", vi: "2 cụm SCC", en: "2 SCCs" }],
        codeHead: "tarjanSCC(u)",
        code: ["disc[u] = low[u] = ++t; stack.push(u)", "for v in adj[u]: update low[u]", "if low[u] == disc[u]: pop SCC until u", "repeat for unvisited nodes"],
        buildFrames: buildTarjan,
        renderSvg: (f) => svgGraph(f.nodes, f.edges, { directed: true, activeNodes: f.active, doneNodes: f.done, subLabels: f.sub }),
      });
    case "kosaraju-scc-lab":
      return mountCockpitLab(container, lang, {
        level: "L3", badge: "O(V + E)",
        title: { vi: "Kosaraju's SCC (2 lượt DFS)", en: "Kosaraju's SCC (Two-Pass DFS)" },
        caption: { vi: "Chạy DFS trên G lấy finish order, sau đó DFS trên đồ thị đảo Gᵀ.", en: "Run DFS on G for finish order, then DFS on transpose Gᵀ." },
        presets: [{ key: "p1", vi: "2 cụm SCC", en: "2 SCCs" }],
        codeHead: "kosarajuSCC(G)",
        code: ["Pass 1: DFS on G -> finish stack", "Build transpose graph Gᵀ", "Pass 2: pop u; DFS on Gᵀ -> SCC", "repeat until stack empty"],
        buildFrames: buildKosaraju,
        renderSvg: (f) => svgGraph(f.nodes, f.edges, { directed: true, activeNodes: f.active, doneNodes: f.done, subLabels: f.sub }),
      });
    case "bellman-ford-lab":
      return mountCockpitLab(container, lang, {
        level: "L3", badge: "O(V·E)",
        title: { vi: "Bellman-Ford (Cạnh âm)", en: "Bellman-Ford (Negative Weights)" },
        caption: { vi: "Relax toàn bộ cạnh V−1 lần để tìm đường ngắn nhất cả khi có trọng số âm.", en: "Relax all edges V−1 times; detects negative-weight cycles." },
        presets: [{ key: "p1", vi: "Đồ thị có cạnh âm", en: "Negative edges" }],
        codeHead: "bellmanFord(G, S)",
        code: ["dist[S] = 0; others = ∞", "repeat V-1 times: relax all edges (u,v,w)", "  if dist[u] + w < dist[v]: update", "pass V: any update => negative cycle!"],
        buildFrames: buildBellmanFord,
        renderSvg: (f) => svgGraph(f.nodes, f.edges, { directed: true, activeNodes: f.active, doneNodes: f.done, activeEdges: f.activeE, subLabels: f.sub }),
      });
    default:
      return () => {};
  }
}
