/**
 * Simulation metadata registry and on-demand lazy script loader.
 * Defers interactive-labs.js (204 KB) and all 10 DSA lab packs (50 new labs) until needed.
 */

export const LEVEL_META = {
  L1: { vi: "Cơ bản", en: "Beginner" },
  L2: { vi: "Trung cấp", en: "Intermediate" },
  L3: { vi: "Nâng cao", en: "Advanced" },
  L4: { vi: "Chuyên sâu", en: "Expert" },
};

export const SDLC_SIM_IDS = [
  "waterfall",
  "prototyping",
  "v-model",
  "spiral",
  "rad",
  "iterative",
  "software-product-line",
  "scrum",
  "xp",
  "lean",
  "kanban",
  "devops-cicd",
  "agentic-sdlc",
];

export const CORE_SIM_IDS = [
  "cpu-cycle",
  "db-transaction",
  "tcp-ip-packet",
  "breakeven-calc",
  "critical-path",
  "incident-flow",
];

export const DSA_PACK_MAP = {
  // P01 — Recursion & Divide-and-Conquer
  "hanoi-recursion-lab": { file: "./dsa-labs-p01.js", mountFn: "mountPack01Lab" },
  "peasant-mult-lab": { file: "./dsa-labs-p01.js", mountFn: "mountPack01Lab" },
  "fast-exp-lab": { file: "./dsa-labs-p01.js", mountFn: "mountPack01Lab" },
  "karatsuba-lab": { file: "./dsa-labs-p01.js", mountFn: "mountPack01Lab" },
  "momselect-lab": { file: "./dsa-labs-p01.js", mountFn: "mountPack01Lab" },
  // P02 — Backtracking & Search Trees
  "subset-sum-bt-lab": { file: "./dsa-labs-p02.js", mountFn: "mountPack02Lab" },
  "nqueens-bt-lab": { file: "./dsa-labs-p02.js", mountFn: "mountPack02Lab" },
  "text-seg-bt-lab": { file: "./dsa-labs-p02.js", mountFn: "mountPack02Lab" },
  "game-tree-lab": { file: "./dsa-labs-p02.js", mountFn: "mountPack02Lab" },
  "optimal-bst-bt-lab": { file: "./dsa-labs-p02.js", mountFn: "mountPack02Lab" },
  // P03 — Linear-Time Sorts & Heap/Select
  "counting-sort-lab": { file: "./dsa-labs-p03.js", mountFn: "mountPack03Lab" },
  "radix-sort-lab": { file: "./dsa-labs-p03.js", mountFn: "mountPack03Lab" },
  "bucket-sort-lab": { file: "./dsa-labs-p03.js", mountFn: "mountPack03Lab" },
  "heapsort-lab": { file: "./dsa-labs-p03.js", mountFn: "mountPack03Lab" },
  "quickselect-lab": { file: "./dsa-labs-p03.js", mountFn: "mountPack03Lab" },
  // P04 — Trees, Trie & Disjoint Set
  "trie-prefix-lab": { file: "./dsa-labs-p04.js", mountFn: "mountPack04Lab" },
  "union-find-lab": { file: "./dsa-labs-p04.js", mountFn: "mountPack04Lab" },
  "avl-rotation-lab": { file: "./dsa-labs-p04.js", mountFn: "mountPack04Lab" },
  "red-black-lab": { file: "./dsa-labs-p04.js", mountFn: "mountPack04Lab" },
  "btree-split-lab": { file: "./dsa-labs-p04.js", mountFn: "mountPack04Lab" },
  // P05 — Dynamic Programming I
  "fib-dp-lab": { file: "./dsa-labs-p05.js", mountFn: "mountPack05Lab" },
  "coin-change-dp-lab": { file: "./dsa-labs-p05.js", mountFn: "mountPack05Lab" },
  "text-seg-dp-lab": { file: "./dsa-labs-p05.js", mountFn: "mountPack05Lab" },
  "lis-dp-lab": { file: "./dsa-labs-p05.js", mountFn: "mountPack05Lab" },
  "lcs-dp-lab": { file: "./dsa-labs-p05.js", mountFn: "mountPack05Lab" },
  // P06 — Dynamic Programming II
  "knapsack-dp-lab": { file: "./dsa-labs-p06.js", mountFn: "mountPack06Lab" },
  "subset-sum-dp-lab": { file: "./dsa-labs-p06.js", mountFn: "mountPack06Lab" },
  "matrix-chain-lab": { file: "./dsa-labs-p06.js", mountFn: "mountPack06Lab" },
  "optimal-bst-dp-lab": { file: "./dsa-labs-p06.js", mountFn: "mountPack06Lab" },
  "tree-mis-dp-lab": { file: "./dsa-labs-p06.js", mountFn: "mountPack06Lab" },
  // P07 — Greedy, Stable Matching & Amortized
  "tape-greedy-lab": { file: "./dsa-labs-p07.js", mountFn: "mountPack07Lab" },
  "activity-selection-lab": { file: "./dsa-labs-p07.js", mountFn: "mountPack07Lab" },
  "fractional-knapsack-lab": { file: "./dsa-labs-p07.js", mountFn: "mountPack07Lab" },
  "stable-matching-lab": { file: "./dsa-labs-p07.js", mountFn: "mountPack07Lab" },
  "amortized-array-lab": { file: "./dsa-labs-p07.js", mountFn: "mountPack07Lab" },
  // P08 — Graph Algorithms I
  "flood-fill-lab": { file: "./dsa-labs-p08.js", mountFn: "mountPack08Lab" },
  "topo-sort-lab": { file: "./dsa-labs-p08.js", mountFn: "mountPack08Lab" },
  "tarjan-scc-lab": { file: "./dsa-labs-p08.js", mountFn: "mountPack08Lab" },
  "kosaraju-scc-lab": { file: "./dsa-labs-p08.js", mountFn: "mountPack08Lab" },
  "bellman-ford-lab": { file: "./dsa-labs-p08.js", mountFn: "mountPack08Lab" },
  // P09 — APSP & Network Flow Applications
  "floyd-warshall-lab": { file: "./dsa-labs-p09.js", mountFn: "mountPack09Lab" },
  "johnson-apsp-lab": { file: "./dsa-labs-p09.js", mountFn: "mountPack09Lab" },
  "bipartite-matching-lab": { file: "./dsa-labs-p09.js", mountFn: "mountPack09Lab" },
  "baseball-elim-lab": { file: "./dsa-labs-p09.js", mountFn: "mountPack09Lab" },
  "project-selection-lab": { file: "./dsa-labs-p09.js", mountFn: "mountPack09Lab" },
  // P10 — Strings, Range Queries, Geometry & NP
  "rabin-karp-lab": { file: "./dsa-labs-p10.js", mountFn: "mountPack10Lab" },
  "kmp-string-lab": { file: "./dsa-labs-p10.js", mountFn: "mountPack10Lab" },
  "segment-tree-lab": { file: "./dsa-labs-p10.js", mountFn: "mountPack10Lab" },
  "convex-hull-lab": { file: "./dsa-labs-p10.js", mountFn: "mountPack10Lab" },
  "sat-reduction-lab": { file: "./dsa-labs-p10.js", mountFn: "mountPack10Lab" },
};

export const DSA_PACK_LAB_IDS = Object.keys(DSA_PACK_MAP);

export const INTERACTIVE_LAB_IDS = [
  "radix-converter",
  "dsa-structures",
  "sorting-visualizer",
  "binary-search-lab",
  "graph-algorithms-lab",
  "recursion-call-stack",
  "subnet-calc",
  "cpu-scheduler",
  "breakeven-lab",
  "hash-table-lab",
  "linked-list-lab",
  "sql-join-lab",
  "tcp-handshake-lab",
  "dp-edit-distance-lab",
  "greedy-huffman-lab",
  "mst-kruskal-prim-lab",
  "max-flow-lab",
  ...DSA_PACK_LAB_IDS,
];

export const SIM_META = {
  waterfall: { name: "Waterfall", period: "1970" },
  prototyping: { name: "Prototyping", period: "1980s" },
  "v-model": { name: "V-Model", period: "1980s" },
  spiral: { name: "Spiral", period: "1988" },
  rad: { name: "RAD", period: "1990s" },
  iterative: { name: "Iterative", period: "1990s" },
  "software-product-line": { name: "Product Line", period: "1990s" },
  scrum: { name: "Scrum", period: "1995" },
  xp: { name: "XP", period: "1996" },
  lean: { name: "Lean", period: "2003" },
  kanban: { name: "Kanban", period: "2004" },
  "devops-cicd": { name: "DevOps & CI/CD", period: "2009" },
  "agentic-sdlc": { name: "Agentic SDLC", period: "2025" },
  "cpu-cycle": { name: "CPU Cycle", vi: "Chu trình lệnh CPU", period: "Core" },
  "db-transaction": { name: "DB Transaction (ACID)", vi: "Giao dịch CSDL (ACID)", period: "Core" },
  "tcp-ip-packet": { name: "TCP/IP Packet", vi: "Đóng gói gói tin TCP/IP", period: "Core" },
  "breakeven-calc": { name: "Break-Even", vi: "Phân tích điểm hòa vốn", period: "Core" },
  "critical-path": { name: "Critical Path (CPM)", vi: "Đường găng (CPM)", period: "Core" },
  "incident-flow": { name: "Incident Flow", vi: "Luồng xử lý sự cố", period: "Core" },
  "radix-converter": { name: "Radix & Two's Comp", vi: "Đổi hệ cơ số & Bù 2", period: "Lab" },
  "subnet-calc": { name: "IPv4 Subnet / CIDR", vi: "Tính IPv4 Subnet & CIDR", period: "Net" },
  "cpu-scheduler": { name: "CPU Scheduler (Gantt)", vi: "Lập lịch CPU (FCFS/SJF/RR)", period: "OS" },
  "breakeven-lab": { name: "Break-Even Chart", vi: "Biểu đồ Điểm hòa vốn", period: "Biz" },
  "sql-join-lab": { name: "SQL JOIN Visualizer", vi: "Trực quan SQL JOIN", period: "DB" },
  "tcp-handshake-lab": { name: "TCP 3-Way Handshake", vi: "Bắt tay 3 bước TCP", period: "Net" },

  // 11 existing DSA labs (leveled)
  "dsa-structures": { name: "Stack / Queue / BST", vi: "Cấu trúc DL (Stack/Queue/BST)", period: "DSA", level: "L1" },
  "sorting-visualizer": { name: "Sorting Visualizer", vi: "Trực quan Sắp xếp", period: "DSA", level: "L1" },
  "binary-search-lab": { name: "Binary vs Linear Search", vi: "Tìm kiếm Nhị phân", period: "DSA", level: "L1" },
  "linked-list-lab": { name: "Linked List & Pointers", vi: "Danh sách liên kết", period: "DSA", level: "L1" },
  "recursion-call-stack": { name: "Recursion Call Stack", vi: "Call Stack Đệ quy", period: "DSA", level: "L2" },
  "hash-table-lab": { name: "Hash Table & Collisions", vi: "Bảng băm & Đụng độ", period: "DSA", level: "L2" },
  "graph-algorithms-lab": { name: "Graph (BFS/DFS/Dijkstra)", vi: "Đồ thị (BFS/DFS/Dijkstra)", period: "DSA", level: "L2" },
  "dp-edit-distance-lab": { name: "DP: Edit Distance", vi: "DP: Khoảng cách Levenshtein", period: "DSA", level: "L2" },
  "greedy-huffman-lab": { name: "Greedy: Huffman Tree", vi: "Tham lam: Cây mã Huffman", period: "DSA", level: "L2" },
  "mst-kruskal-prim-lab": { name: "MST: Kruskal & Prim", vi: "Cây khung MST (Kruskal/Prim)", period: "DSA", level: "L2" },
  "max-flow-lab": { name: "Max-Flow & Min-Cut", vi: "Luồng cực đại & Min-Cut", period: "DSA", level: "L3" },

  // 50 NEW DSA labs (P01–P10)
  "hanoi-recursion-lab": { name: "Tower of Hanoi", vi: "Tháp Hà Nội (Đệ quy)", period: "DSA", level: "L1" },
  "peasant-mult-lab": { name: "Peasant Multiplication", vi: "Nhân kiểu Nông dân Nga", period: "DSA", level: "L1" },
  "fast-exp-lab": { name: "Fast Exponentiation", vi: "Lũy thừa nhanh (Binary Exp)", period: "DSA", level: "L1" },
  "karatsuba-lab": { name: "Karatsuba Multiply", vi: "Nhân nhanh Karatsuba", period: "DSA", level: "L2" },
  "momselect-lab": { name: "Median of Medians", vi: "Median of Medians (MomSelect)", period: "DSA", level: "L3" },

  "subset-sum-bt-lab": { name: "Subset Sum (BT)", vi: "Subset Sum (Quay lui)", period: "DSA", level: "L2" },
  "nqueens-bt-lab": { name: "N-Queens (BT)", vi: "N-Queens (Đặt quân hậu)", period: "DSA", level: "L2" },
  "text-seg-bt-lab": { name: "Text Segmentation (BT)", vi: "Tách chuỗi (Quay lui)", period: "DSA", level: "L2" },
  "game-tree-lab": { name: "Minimax & Alpha-Beta", vi: "Cây trò chơi Alpha-Beta", period: "DSA", level: "L2" },
  "optimal-bst-bt-lab": { name: "Optimal BST (BT)", vi: "BST tối ưu (Thử-sai)", period: "DSA", level: "L3" },

  "counting-sort-lab": { name: "Counting Sort", vi: "Counting Sort (Đếm)", period: "DSA", level: "L1" },
  "radix-sort-lab": { name: "Radix Sort (LSD)", vi: "Radix Sort (LSD)", period: "DSA", level: "L2" },
  "bucket-sort-lab": { name: "Bucket Sort", vi: "Bucket Sort", period: "DSA", level: "L2" },
  "heapsort-lab": { name: "Heapsort (Max-Heap)", vi: "Heapsort (Max-Heap)", period: "DSA", level: "L2" },
  "quickselect-lab": { name: "Quickselect", vi: "Quickselect (Chọn k)", period: "DSA", level: "L2" },

  "trie-prefix-lab": { name: "Trie (Prefix Tree)", vi: "Trie (Cây tiền tố)", period: "DSA", level: "L2" },
  "union-find-lab": { name: "Union-Find (DSU)", vi: "Union-Find (Disjoint Set)", period: "DSA", level: "L2" },
  "avl-rotation-lab": { name: "AVL Rotations", vi: "Cây AVL (Xoay đơn/kép)", period: "DSA", level: "L3" },
  "red-black-lab": { name: "Red-Black Fixup", vi: "Cây Đỏ-Đen (Fixup)", period: "DSA", level: "L3" },
  "btree-split-lab": { name: "B-Tree Split", vi: "B-Tree (Tách nút tràn)", period: "DSA", level: "L4" },

  "fib-dp-lab": { name: "Fibonacci (DP)", vi: "Fibonacci (Bottom-Up DP)", period: "DSA", level: "L1" },
  "coin-change-dp-lab": { name: "Coin Change (DP)", vi: "Coin Change (Đổi xu DP)", period: "DSA", level: "L2" },
  "text-seg-dp-lab": { name: "Word Break (DP)", vi: "Tách chuỗi (Word Break DP)", period: "DSA", level: "L2" },
  "lis-dp-lab": { name: "LIS (DP)", vi: "LIS (Dãy con tăng dài nhất)", period: "DSA", level: "L2" },
  "lcs-dp-lab": { name: "LCS (DP)", vi: "LCS (Dãy con chung dài nhất)", period: "DSA", level: "L2" },

  "knapsack-dp-lab": { name: "0/1 Knapsack (DP)", vi: "0/1 Knapsack (Balo DP)", period: "DSA", level: "L2" },
  "subset-sum-dp-lab": { name: "Subset Sum (DP)", vi: "Subset Sum (Bảng DP)", period: "DSA", level: "L3" },
  "matrix-chain-lab": { name: "Matrix Chain (DP)", vi: "Nhân chuỗi ma trận (DP)", period: "DSA", level: "L3" },
  "optimal-bst-dp-lab": { name: "Optimal BST (DP)", vi: "BST tối ưu (Interval DP)", period: "DSA", level: "L3" },
  "tree-mis-dp-lab": { name: "Tree DP (MIS)", vi: "Tree DP (Tập độc lập)", period: "DSA", level: "L3" },

  "tape-greedy-lab": { name: "Tape Storage (Greedy)", vi: "Storing Files on Tape", period: "DSA", level: "L1" },
  "activity-selection-lab": { name: "Activity Selection", vi: "Lập lịch (Activity Selection)", period: "DSA", level: "L1" },
  "fractional-knapsack-lab": { name: "Fractional Knapsack", vi: "Balo phân số (Greedy)", period: "DSA", level: "L1" },
  "stable-matching-lab": { name: "Gale-Shapley", vi: "Ghép cặp ổn định (Gale-Shapley)", period: "DSA", level: "L2" },
  "amortized-array-lab": { name: "Dynamic Array Amort.", vi: "Mảng động & Khấu hao O(1)", period: "DSA", level: "L2" },

  "flood-fill-lab": { name: "Flood Fill (BFS)", vi: "Flood Fill (Loang lưới)", period: "DSA", level: "L1" },
  "topo-sort-lab": { name: "Topological Sort", vi: "Topological Sort (Kahn)", period: "DSA", level: "L2" },
  "tarjan-scc-lab": { name: "Tarjan's SCC", vi: "Tarjan's SCC (1 DFS)", period: "DSA", level: "L3" },
  "kosaraju-scc-lab": { name: "Kosaraju's SCC", vi: "Kosaraju's SCC (2 DFS)", period: "DSA", level: "L3" },
  "bellman-ford-lab": { name: "Bellman-Ford", vi: "Bellman-Ford (Cạnh âm)", period: "DSA", level: "L3" },

  "floyd-warshall-lab": { name: "Floyd-Warshall", vi: "Floyd-Warshall (APSP)", period: "DSA", level: "L3" },
  "johnson-apsp-lab": { name: "Johnson's APSP", vi: "Johnson's Algorithm (APSP)", period: "DSA", level: "L4" },
  "bipartite-matching-lab": { name: "Bipartite Matching", vi: "Ghép cặp 2 phía (Max-Flow)", period: "DSA", level: "L3" },
  "baseball-elim-lab": { name: "Baseball Elimination", vi: "Baseball Elimination", period: "DSA", level: "L4" },
  "project-selection-lab": { name: "Project Selection", vi: "Project Selection (Min-Cut)", period: "DSA", level: "L4" },

  "rabin-karp-lab": { name: "Rabin-Karp Hash", vi: "Rabin-Karp (Rolling Hash)", period: "DSA", level: "L2" },
  "kmp-string-lab": { name: "KMP (LPS Array)", vi: "KMP (Bảng LPS Fallback)", period: "DSA", level: "L3" },
  "segment-tree-lab": { name: "Segment Tree", vi: "Segment Tree (Truy vấn đoạn)", period: "DSA", level: "L3" },
  "convex-hull-lab": { name: "Convex Hull 2D", vi: "Convex Hull (Bao lồi 2D)", period: "DSA", level: "L3" },
  "sat-reduction-lab": { name: "3-SAT → IndSet", vi: "Quy giản 3-SAT → IndSet", period: "DSA", level: "L4" },
};

export function getSimLabel(id, lang = "vi") {
  const m = SIM_META[id];
  if (!m) return id;
  return m[lang] || m.name || m.en || m.vi || id;
}

export function isDsaPackLab(id) {
  return Boolean(DSA_PACK_MAP[id]);
}

const _packCache = new Map();

export async function loadAndMountDsaPackLab(stage, simId, lang) {
  const entry = DSA_PACK_MAP[simId];
  if (!entry) return () => {};
  let mod = _packCache.get(entry.file);
  if (!mod) {
    mod = await import(entry.file);
    _packCache.set(entry.file, mod);
  }
  const fn = mod[entry.mountFn];
  return typeof fn === "function" ? fn(stage, simId, lang) : () => {};
}

export const KNOWN_SIM_IDS = [
  "waterfall",
  "prototyping",
  "v-model",
  "spiral",
  "rad",
  "iterative",
  "software-product-line",
  "scrum",
  "xp",
  "lean",
  "kanban",
  "devops-cicd",
  "agentic-sdlc",
  "cpu-cycle",
  "db-transaction",
  "tcp-ip-packet",
  "breakeven-calc",
  "critical-path",
  "incident-flow",
];

/** @type {Promise<void> | null} */
let _labsScriptPromise = null;

function loadScriptOnce(src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[data-lazy-src="${src}"]`)) {
      resolve();
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.defer = true;
    s.setAttribute("data-lazy-src", src);
    s.addEventListener("load", () => resolve());
    s.addEventListener("error", () => reject(new Error(`Failed to load ${src}`)));
    document.body.appendChild(s);
  });
}

export function ensureInteractiveLabsLoaded() {
  if (window.InteractiveLabs?.mount) return Promise.resolve();
  if (!_labsScriptPromise) {
    _labsScriptPromise = loadScriptOnce("diagrams/shared/lab.js")
      .then(() => loadScriptOnce("assets/js/interactive-labs.js"))
      .catch((err) => {
        _labsScriptPromise = null;
        throw err;
      });
  }
  return _labsScriptPromise;
}
