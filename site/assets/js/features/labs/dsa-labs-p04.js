/**
 * Work Playbook — DSA Labs Pack P04 (Trees, Trie & Disjoint Set)
 * Labs: trie-prefix-lab (L2), union-find-lab (L2), avl-rotation-lab (L3),
 *       red-black-lab (L3), btree-split-lab (L4)
 */
import { esc, mountCockpitLab, svgArray, svgGraph } from "./dsa-lab-kit.js";

export const PACK_04_IDS = [
  "trie-prefix-lab",
  "union-find-lab",
  "avl-rotation-lab",
  "red-black-lab",
  "btree-split-lab",
];

function buildTrie(presetKey, isVi) {
  const words = presetKey === "p2" ? ["go", "got", "dog", "dot"] : ["cat", "car", "dog", "do"];
  const nodes = {
    "•": { x: 350, y: 36 },
    c: { x: 200, y: 100 }, d: { x: 500, y: 100 },
    a: { x: 200, y: 164 }, o: { x: 500, y: 164 },
    t: { x: 130, y: 228 }, r: { x: 270, y: 228 }, g: { x: 500, y: 228 },
  };
  const edges = [["•", "c", "c"], ["c", "a", "a"], ["a", "t", "t"], ["a", "r", "r"], ["•", "d", "d"], ["d", "o", "o"], ["o", "g", "g"]];
  const nodes2 = {
    "•": { x: 350, y: 36 },
    g: { x: 200, y: 100 }, d: { x: 500, y: 100 },
    o: { x: 200, y: 164 }, "o2": { x: 500, y: 164 },
    t: { x: 200, y: 228 }, g2: { x: 430, y: 228 }, t2: { x: 570, y: 228 },
  };
  const edges2 = [["•", "g", "g"], ["g", "o", "o"], ["o", "t", "t"], ["•", "d", "d"], ["d", "o2", "o"], ["o2", "g2", "g"], ["o2", "t2", "t"]];
  const use2 = presetKey === "p2";
  const N = use2 ? nodes2 : nodes;
  const E = use2 ? edges2 : edges;
  const frames = [
    { N, E, active: ["•"], done: [], line: 0, msg: isVi ? `Cây Trie rỗng; chuẩn bị chèn [${words.join(", ")}].` : `Empty Trie; inserting [${words.join(", ")}].`, ds: `words=${words.join(", ")}` },
  ];
  if (!use2) {
    frames.push({ N, E, active: ["c", "a", "t"], done: [], line: 1, msg: isVi ? `Chèn "cat" → đánh dấu nút lá t là endOfWord.` : `Insert "cat" → mark t as endOfWord.`, ds: `inserted: cat` });
    frames.push({ N, E, active: ["a", "r"], done: ["c", "t"], line: 2, msg: isVi ? `Chèn "car" → dùng lại tiền tố "ca"!` : `Insert "car" → reuses prefix "ca"!`, ds: `inserted: cat, car` });
    frames.push({ N, E, active: ["d", "o", "g"], done: ["c", "a", "t", "r"], line: 1, msg: isVi ? `Chèn "dog" và đánh dấu "do" là tiền tố hợp lệ.` : `Insert "dog" and mark "do" as endOfWord.`, ds: `inserted: cat, car, dog, do` });
    frames.push({ N, E, active: [], done: Object.keys(N), line: 3, msg: isVi ? `Tìm tiền tố "ca" trong O(L) = 2 bước — không phụ thuộc số từ!` : `Prefix lookup "ca" takes O(L) = 2 steps!`, ds: `matches("ca") = [cat, car]` });
  } else {
    frames.push({ N, E, active: ["g", "o"], done: [], line: 1, msg: isVi ? `Chèn "go" → đánh dấu o là endOfWord.` : `Insert "go" → mark o as endOfWord.`, ds: `inserted: go` });
    frames.push({ N, E, active: ["t"], done: ["g", "o"], line: 2, msg: isVi ? `Chèn "got" → nối thêm cạnh t sau "go".` : `Insert "got" → extend "go" with edge t.`, ds: `inserted: go, got` });
    frames.push({ N, E, active: ["d", "o2", "g2", "t2"], done: ["g", "o", "t"], line: 1, msg: isVi ? `Chèn "dog" và "dot" → chia sẻ tiền tố "do".` : `Insert "dog" and "dot" → share prefix "do".`, ds: `inserted: go, got, dog, dot` });
    frames.push({ N, E, active: [], done: Object.keys(N), line: 3, msg: isVi ? `Prefix search "do" trả về [dog, dot] trong O(2).` : `Prefix search "do" returns [dog, dot] in O(2).`, ds: `matches("do") = [dog, dot]` });
  }
  return frames;
}

function buildUnionFind(presetKey, isVi) {
  const n = 6;
  const parent = [0, 1, 2, 3, 4, 5];
  const ops = presetKey === "p2" ? [[0, 1], [1, 2], [2, 3], [4, 5], [0, 5]] : [[0, 1], [2, 3], [1, 2], [4, 5], [3, 4]];
  const frames = [];
  const find = (x) => { while (parent[x] !== x) x = parent[x]; return x; };
  frames.push({ parent: [...parent], active: [], done: [], line: 0, msg: isVi ? "6 tập rời nhau ban đầu: mỗi phần tử tự làm gốc." : "6 singleton sets initially: each node is its own root.", ds: `parent=[${parent.join(",")}]` });
  ops.forEach(([u, v]) => {
    const ru = find(u), rv = find(v);
    frames.push({ parent: [...parent], active: [u, v], done: [ru, rv], line: 1, msg: isVi ? `Union(${u}, ${v}): find(${u})=${ru}, find(${v})=${rv}.` : `Union(${u}, ${v}): find(${u})=${ru}, find(${v})=${rv}.`, ds: `parent=[${parent.join(",")}]` });
    if (ru !== rv) {
      parent[rv] = ru;
      // Path compression preview on v
      if (parent[v] !== ru) parent[v] = ru;
      frames.push({ parent: [...parent], active: [], done: [ru], line: 2, msg: isVi ? `Gộp gốc ${rv} → ${ru} kèm nén đường (Path Compression).` : `Attach root ${rv} → ${ru} with path compression.`, ds: `parent=[${parent.join(",")}]` });
    }
  });
  frames.push({ parent: [...parent], active: [], done: [0, 1, 2, 3, 4, 5], line: 3, msg: isVi ? "Tất cả liên thông! Độ phức tạp khấu hao O(α(n)) ≈ O(1)." : "All connected! Amortized O(α(n)) ≈ O(1).", ds: `parent=[${parent.join(",")}]` });
  return frames;
}

function buildAvl(presetKey, isVi) {
  const isLR = presetKey === "p2";
  if (!isLR) {
    const n1 = { 30: { x: 250, y: 58 }, 20: { x: 350, y: 132 }, 10: { x: 450, y: 206 } };
    const n2 = { 20: { x: 350, y: 74 }, 10: { x: 230, y: 174 }, 30: { x: 470, y: 174 } };
    return [
      { nodes: n1, edges: [["30", "20", ""], ["20", "10", ""]], active: ["30"], done: [], sub: { 30: "bf=+2", 20: "bf=+1", 10: "bf=0" }, line: 0, msg: isVi ? "Chèn 30 → 20 → 10: mất cân bằng trái-trái (LL) tại 30 (bf = +2)." : "Insert 30 → 20 → 10: LL imbalance at 30 (bf = +2).", ds: `bf(30)=+2` },
      { nodes: n1, edges: [["30", "20", ""], ["20", "10", ""]], active: ["30", "20"], done: [], sub: { 30: "pivot", 20: "new root", 10: "0" }, line: 1, msg: isVi ? "Chuẩn bị xoay phải đơn (Right Rotate) quanh nút 30." : "Prepare Right Rotate around node 30.", ds: `rotateRight(30)` },
      { nodes: n2, edges: [["20", "10", ""], ["20", "30", ""]], active: [], done: ["20", "10", "30"], sub: { 20: "bf=0", 10: "bf=0", 30: "bf=0" }, line: 2, msg: isVi ? "Cân bằng trở lại! 20 làm gốc, mọi |bf| ≤ 1." : "Balanced! 20 is new root, all |bf| ≤ 1.", ds: `height=2, |bf|<=1` },
    ];
  }
  const n1 = { 30: { x: 380, y: 54 }, 10: { x: 260, y: 130 }, 20: { x: 340, y: 206 } };
  const n2 = { 30: { x: 380, y: 54 }, 20: { x: 280, y: 130 }, 10: { x: 200, y: 206 } };
  const n3 = { 20: { x: 350, y: 74 }, 10: { x: 230, y: 174 }, 30: { x: 470, y: 174 } };
  return [
    { nodes: n1, edges: [["30", "10", ""], ["10", "20", ""]], active: ["30", "10", "20"], done: [], sub: { 30: "bf=+2", 10: "bf=-1", 20: "0" }, line: 0, msg: isVi ? "Chèn 30 → 10 → 20: dạng zic-zac LR (trái-phải)." : "Insert 30 → 10 → 20: zig-zag LR imbalance.", ds: `bf(30)=+2, bf(10)=-1` },
    { nodes: n2, edges: [["30", "20", ""], ["20", "10", ""]], active: ["20", "10"], done: [], sub: { 30: "bf=+2", 20: "bf=+1", 10: "0" }, line: 3, msg: isVi ? "Bước 1: Xoay trái tại 10 để chuyển về dạng LL." : "Step 1: Left rotate at 10 to convert into LL.", ds: `rotateLeft(10)` },
    { nodes: n3, edges: [["20", "10", ""], ["20", "30", ""]], active: [], done: ["20", "10", "30"], sub: { 20: "bf=0", 10: "bf=0", 30: "bf=0" }, line: 2, msg: isVi ? "Bước 2: Xoay phải tại 30 → cây AVL cân bằng!" : "Step 2: Right rotate at 30 → AVL balanced!", ds: `height=2, |bf|<=1` },
  ];
}

function buildRedBlack(presetKey, isVi) {
  const mk = (x, y, col) => ({ x, y, color: col === "R" ? "#991b1b" : "#0f172a", stroke: col === "R" ? "#ff5e57" : "#64748b" });
  const isRecolor = presetKey !== "p2";
  if (isRecolor) {
    return [
      { nodes: { 20: mk(350, 52, "B"), 10: mk(230, 128, "R"), 30: mk(470, 128, "R"), 5: mk(150, 206, "R") }, edges: [["20", "10", ""], ["20", "30", ""], ["10", "5", ""]], active: ["5"], done: [], sub: { 20: "G(B)", 10: "P(R)", 30: "U(R)", 5: "NEW(R)" }, line: 0, msg: isVi ? "Chèn 5 (đỏ): cha 10 và chú 30 đều ĐỎ → vi phạm Red-Red." : "Insert 5 (Red): parent 10 and uncle 30 are both RED.", ds: `case: red uncle → recolor` },
      { nodes: { 20: mk(350, 52, "R"), 10: mk(230, 128, "B"), 30: mk(470, 128, "B"), 5: mk(150, 206, "R") }, edges: [["20", "10", ""], ["20", "30", ""], ["10", "5", ""]], active: ["20", "10", "30"], done: [], sub: { 20: "G→R", 10: "P→B", 30: "U→B", 5: "R" }, line: 1, msg: isVi ? "Đổi màu: cha & chú thành ĐEN, ông nội thành ĐỎ." : "Recolor: parent & uncle → BLACK, grandparent → RED.", ds: `recolor(10,30,20)` },
      { nodes: { 20: mk(350, 52, "B"), 10: mk(230, 128, "B"), 30: mk(470, 128, "B"), 5: mk(150, 206, "R") }, edges: [["20", "10", ""], ["20", "30", ""], ["10", "5", ""]], active: [], done: ["20"], sub: { 20: "ROOT(B)", 10: "B", 30: "B", 5: "R" }, line: 2, msg: isVi ? "Giữ gốc luôn ĐEN → bảo toàn chiều cao đen (black-height = 2)!" : "Force root BLACK → black-height = 2 preserved!", ds: `valid RB-tree` },
    ];
  }
  return [
    { nodes: { 20: mk(420, 56, "B"), 10: mk(310, 132, "R"), 5: mk(200, 208, "R") }, edges: [["20", "10", ""], ["10", "5", ""]], active: ["5", "10"], done: [], sub: { 20: "G(B)", 10: "P(R)", 5: "NEW(R)" }, line: 0, msg: isVi ? "Chú là NIL (ĐEN), dạng thẳng LL → phải xoay + đổi màu." : "Uncle is NIL (BLACK), LL line → rotate + recolor.", ds: `case: black uncle` },
    { nodes: { 10: mk(350, 74, "B"), 5: mk(230, 174, "R"), 20: mk(470, 174, "R") }, edges: [["10", "5", ""], ["10", "20", ""]], active: [], done: [], sub: { 10: "ROOT(B)", 5: "R", 20: "R" }, line: 3, msg: isVi ? "Xoay phải quanh 20 và đổi màu 10(B) / 20(R) → hợp lệ!" : "Right rotate around 20 and recolor 10(B) / 20(R) → valid!", ds: `valid RB-tree` },
  ];
}

function buildBTree(presetKey, isVi) {
  const keys = presetKey === "p2" ? [5, 10, 15, 20] : [10, 20, 30, 40];
  return [
    { stage: 0, root: keys.slice(0, 3), left: [], right: [], line: 0, msg: isVi ? `Nút B-Tree bậc t=2 đã đầy (3 khóa): [${keys.slice(0, 3).join(", ")}].` : `B-Tree node (t=2) is full (3 keys): [${keys.slice(0, 3).join(", ")}].`, ds: `maxKeys = 2t-1 = 3` },
    { stage: 1, root: keys, left: [], right: [], line: 1, msg: isVi ? `Chèn ${keys[3]} → tràn nút (4 khóa > 3)!` : `Insert ${keys[3]} → node overflow (4 keys > 3)!`, ds: `overflow` },
    { stage: 2, root: [keys[1]], left: [keys[0]], right: [keys[2], keys[3]], line: 2, msg: isVi ? `Tách nút! Đẩy khóa giữa ${keys[1]} lên nút cha.` : `Split node! Promote median key ${keys[1]} to parent.`, ds: `L=[${keys[0]}], mid=${keys[1]}, R=[${keys[2]},${keys[3]}]` },
    { stage: 3, root: [keys[1]], left: [keys[0]], right: [keys[2], keys[3]], done: true, line: 3, msg: isVi ? `Cây tăng chiều cao tại gốc nhưng mọi lá vẫn cùng độ sâu!` : `Tree grows at root; all leaves stay at identical depth!`, ds: `height = 2, balanced` },
  ];
}

function renderBTreeSvg(f) {
  const box = (x, y, arr, stroke, fill = "#1e293b") => {
    const w = Math.max(80, arr.length * 52 + 16);
    const sx = x - w / 2;
    return `<rect x="${sx}" y="${y}" width="${w}" height="44" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="2.2" />` +
      arr.map((k, i) => `<text x="${sx + 34 + i * 52}" y="${y + 27}" text-anchor="middle" fill="#f8fafc" font-size="13.5" font-weight="700">${k}</text>`).join("");
  };
  if (f.stage <= 1) {
    return box(350, 108, f.root, f.stage === 1 ? "#ff5e57" : "#2BC4D6", f.stage === 1 ? "#3b1d22" : "#1e293b");
  }
  return [
    `<line x1="350" y1="88" x2="210" y2="165" stroke="#22c55e" stroke-width="2.2" />`,
    `<line x1="350" y1="88" x2="490" y2="165" stroke="#22c55e" stroke-width="2.2" />`,
    box(350, 44, f.root, "#f59e0b", "#2d220a"),
    box(210, 165, f.left, f.done ? "#22c55e" : "#2BC4D6"),
    box(490, 165, f.right, f.done ? "#22c55e" : "#2BC4D6"),
  ].join("");
}

export function mountPack04Lab(container, simId, lang) {
  switch (simId) {
    case "trie-prefix-lab":
      return mountCockpitLab(container, lang, {
        level: "L2", badge: "O(L)",
        title: { vi: "Trie (Cây tiền tố)", en: "Trie (Prefix Tree)" },
        caption: { vi: "Chia sẻ tiền tố chung để tra cứu từ và autocomplete theo độ dài L.", en: "Share common prefixes for O(L) lookup and autocomplete." },
        presets: [{ key: "p1", vi: "cat / car / dog", en: "cat / car / dog" }, { key: "p2", vi: "go / got / dog", en: "go / got / dog" }],
        codeHead: "trieInsert(root, word)",
        code: [
          "node = root",
          "for ch in word: create child if missing",
          "node.endOfWord = true  // share prefixes",
          "searchPrefix(p): walk L edges in O(L)",
        ],
        buildFrames: buildTrie,
        renderSvg: (f) => svgGraph(f.N, f.E, { directed: true, activeNodes: f.active, doneNodes: f.done }),
      });
    case "union-find-lab":
      return mountCockpitLab(container, lang, {
        level: "L2", badge: "O(α(n))",
        title: { vi: "Union-Find (Disjoint Set)", en: "Union-Find (Disjoint Set)" },
        caption: { vi: "Gộp hai tập rời nhau kết hợp nén đường (Path Compression).", en: "Merge disjoint sets with path compression." },
        presets: [{ key: "p1", vi: "Chuỗi 1", en: "Sequence 1" }, { key: "p2", vi: "Chuỗi 2", en: "Sequence 2" }],
        codeHead: "union(u, v) / find(x)",
        code: [
          "parent[i] = i for all i",
          "ru = find(u); rv = find(v)",
          "if ru != rv: parent[rv] = ru; compress()",
          "sameSet(a, b) <=> find(a) == find(b)",
        ],
        buildFrames: buildUnionFind,
        renderSvg: (f, isVi) => svgArray(f.parent, { active: f.active, done: f.done, yTop: 88, title: isVi ? "Mảng cha parent[i]" : "Parent array parent[i]" }),
      });
    case "avl-rotation-lab":
      return mountCockpitLab(container, lang, {
        level: "L3", badge: "O(log n)",
        title: { vi: "Cây AVL (Xoay đơn & xoay kép)", en: "AVL Tree Rotations" },
        caption: { vi: "Phát hiện hệ số cân bằng |bf| = 2 và xoay giữ chiều cao O(log n).", en: "Detect |bf| = 2 imbalance and rotate to maintain O(log n)." },
        presets: [{ key: "p1", vi: "Xoay đơn LL", en: "LL Single" }, { key: "p2", vi: "Xoay kép LR", en: "LR Double" }],
        codeHead: "rebalance(node)",
        code: [
          "bf = height(left) - height(right)",
          "if LL: return rotateRight(node)",
          "update heights -> |bf| <= 1",
          "if LR: rotateLeft(node.left); rotateRight(node)",
        ],
        buildFrames: buildAvl,
        renderSvg: (f) => svgGraph(f.nodes, f.edges, { activeNodes: f.active, doneNodes: f.done, subLabels: f.sub }),
      });
    case "red-black-lab":
      return mountCockpitLab(container, lang, {
        level: "L3", badge: "Red-Black",
        title: { vi: "Cây Đỏ-Đen (Red-Black Fixup)", en: "Red-Black Tree Fixup" },
        caption: { vi: "Xử lý vi phạm hai nút đỏ liên tiếp bằng đổi màu hoặc xoay.", en: "Repair red-red violations via recoloring or rotation." },
        presets: [{ key: "p1", vi: "Chú ĐỎ (Recolor)", en: "Red Uncle" }, { key: "p2", vi: "Chú ĐEN (Rotate)", en: "Black Uncle" }],
        codeHead: "rbFixup(z)",
        code: [
          "while z.parent is RED:",
          "  if uncle is RED: recolor P, U -> B; G -> R",
          "  root.color = BLACK",
          "  else: rotate(G) and swap color(P, G)",
        ],
        buildFrames: buildRedBlack,
        renderSvg: (f) => svgGraph(f.nodes, f.edges, { activeNodes: f.active, doneNodes: f.done, subLabels: f.sub }),
      });
    case "btree-split-lab":
      return mountCockpitLab(container, lang, {
        level: "L4", badge: "Disk I/O",
        title: { vi: "B-Tree (Tách nút khi tràn)", en: "B-Tree Node Split" },
        caption: { vi: "Nền tảng chỉ mục CSDL: tách nút đầy và đẩy khóa giữa lên cha.", en: "Database index core: split full node and promote median." },
        presets: [{ key: "p1", vi: "[10,20,30]+40", en: "[10,20,30]+40" }, { key: "p2", vi: "[5,10,15]+20", en: "[5,10,15]+20" }],
        codeHead: "splitChild(parent, node)",
        code: [
          "if node.keys.length == 2t - 1:",
          "  insert causes overflow (2t keys)",
          "  promote median key to parent",
          "  split remaining keys into L and R",
        ],
        buildFrames: buildBTree,
        renderSvg: renderBTreeSvg,
      });
    default:
      return () => {};
  }
}
