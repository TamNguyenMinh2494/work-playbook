/**
 * Work Playbook — DSA Labs Pack P10 (Strings, Range Queries, Geometry & NP)
 * Labs: rabin-karp-lab (L2), kmp-string-lab (L3), segment-tree-lab (L3),
 *       convex-hull-lab (L3), sat-reduction-lab (L4)
 */
import { mountCockpitLab, svgArray, svgGraph } from "./dsa-lab-kit.js";

export const PACK_10_IDS = [
  "rabin-karp-lab",
  "kmp-string-lab",
  "segment-tree-lab",
  "convex-hull-lab",
  "sat-reduction-lab",
];

function buildRabinKarp(presetKey, isVi) {
  const txt = presetKey === "p2" ? "314159265" : "235902314";
  const pat = presetKey === "p2" ? "26" : "314";
  const m = pat.length;
  const pHash = Number(pat) % 13;
  const frames = [];
  for (let i = 0; i <= txt.length - m; i++) {
    const win = txt.slice(i, i + m);
    const wHash = Number(win) % 13;
    const hit = wHash === pHash;
    const exact = win === pat;
    frames.push({
      txt, pat, i, m, wHash, pHash, hit, exact,
      line: exact ? 3 : hit ? 2 : 1,
      msg: exact
        ? (isVi ? `Khớp hash (${wHash}) VÀ khớp chuỗi "${win}" tại index ${i}!` : `Hash (${wHash}) & exact match "${win}" at index ${i}!`)
        : hit
          ? (isVi ? `Đụng độ giả (spurious hit): "${win}" cùng hash ${wHash} nhưng khác "${pat}".` : `Spurious hit: "${win}" hashes to ${wHash} != "${pat}".`)
          : (isVi ? `Rolling hash("${win}") = ${wHash} ≠ ${pHash} → trượt cửa sổ O(1).` : `hash("${win}") = ${wHash} ≠ ${pHash} → roll O(1).`),
      ds: `mod=13, h(P)=${pHash}, h(W)=${wHash}`,
    });
  }
  return frames;
}

function buildKmp(presetKey, isVi) {
  const pat = presetKey === "p2" ? "AABAABAA" : "ABABCABAB";
  const lps = Array(pat.length).fill(0);
  let len = 0;
  const frames = [{ pat, lps: [...lps], i: 0, line: 0, msg: isVi ? `Xây bảng LPS (tiền tố dài nhất trùng hậu tố) cho "${pat}".` : `Build LPS table (prefix-suffix fallback) for "${pat}".`, ds: `len=0` }];
  for (let i = 1; i < pat.length; ) {
    if (pat[i] === pat[len]) {
      len++;
      lps[i] = len;
      frames.push({ pat, lps: [...lps], i, line: 1, msg: isVi ? `pat[${i}] == pat[${len - 1}] → lps[${i}] = ${len}.` : `pat[${i}] == pat[${len - 1}] → lps[${i}] = ${len}.`, ds: `lps=[${lps.join(",")}]` });
      i++;
    } else if (len !== 0) {
      len = lps[len - 1];
      frames.push({ pat, lps: [...lps], i, line: 2, msg: isVi ? `Lùi len về lps[${len}] = ${len} mà KHÔNG lùi i!` : `Fallback len = ${len} without moving i back!`, ds: `len=${len}` });
    } else {
      lps[i] = 0;
      frames.push({ pat, lps: [...lps], i, line: 3, msg: isVi ? `Không khớp → lps[${i}] = 0.` : `No fallback → lps[${i}] = 0.`, ds: `lps=[${lps.join(",")}]` });
      i++;
    }
  }
  return frames;
}

function buildSegTree(presetKey, isVi) {
  const a = presetKey === "p2" ? [2, 1, 5, 3] : [1, 3, 5, 7];
  const l = a[0] + a[1], r = a[2] + a[3], root = l + r;
  const nodes = {
    [root]: { x: 350, y: 48 },
    [l]: { x: 205, y: 128 }, [r]: { x: 495, y: 128 },
    [a[0]]: { x: 125, y: 210 }, [a[1]]: { x: 285, y: 210 }, [a[2]]: { x: 415, y: 210 }, [a[3]]: { x: 575, y: 210 },
  };
  const edges = [[String(root), String(l), ""], [String(root), String(r), ""], [String(l), String(a[0]), ""], [String(l), String(a[1]), ""], [String(r), String(a[2]), ""], [String(r), String(a[3]), ""]];
  return [
    { nodes, edges, active: [], done: [String(a[0]), String(a[1]), String(a[2]), String(a[3])], sub: { [root]: "[0..3]", [l]: "[0..1]", [r]: "[2..3]" }, line: 0, msg: isVi ? `Cây Segment Tree dựng từ [${a.join(", ")}] — mỗi nút giữ tổng 1 đoạn.` : `Segment Tree built from [${a.join(", ")}] — each node stores range sum.`, ds: `root sum = ${root}` },
    { nodes, edges, active: [String(l), String(a[2])], done: [], sub: { [l]: "HIT [0..1]", [a[2]]: "HIT [2..2]" }, line: 1, msg: isVi ? `Truy vấn sum(0..2) tách thành 2 nút: [0..1]=${l} + [2..2]=${a[2]} = ${l + a[2]}!` : `Query sum(0..2) splits into [0..1]=${l} + [2..2]=${a[2]} = ${l + a[2]}!`, ds: `query = ${l + a[2]} (O(log n))` },
    { nodes, edges, active: [String(a[1]), String(l), String(root)], done: [], sub: { [root]: "UPDATE", [l]: "UPDATE" }, line: 2, msg: isVi ? `Cập nhật A[1] += 2 → chỉ cần cập nhật dọc đường từ lá lên gốc!` : `Update A[1] += 2 → only O(log n) ancestors change!`, ds: `height = 2` },
  ];
}

function buildConvexHull(presetKey, isVi) {
  const pts = presetKey === "p2"
    ? [[120, 195], [220, 80], [320, 155], [420, 65], [540, 190], [330, 195]]
    : [[130, 190], [210, 95], [330, 145], [450, 60], [565, 175], [350, 215]];
  const hullSteps = [
    { pts, hull: [], cand: [], line: 0, msg: isVi ? "Sắp xếp các điểm theo tọa độ x tăng dần (Andrew's Monotone Chain)." : "Sort points by x-coordinate ascending.", ds: `n=${pts.length}` },
    { pts, hull: [0, 1, 2], cand: [0, 1, 2], line: 1, msg: isVi ? "Xét 3 điểm đầu — kiểm tra tích có hướng (cross product)." : "Inspect first 3 points via cross product.", ds: `turn check` },
    { pts, hull: [0, 1, 3, 4], cand: [2], line: 2, msg: isVi ? "Rẽ sai hướng → pop điểm nằm lõm bên trong ra khỏi bao lồi!" : "Wrong turn → pop interior point off the hull!", ds: `hull size = 4` },
    { pts, hull: [0, 1, 3, 4, 5], done: true, line: 3, msg: isVi ? "Nối chuỗi trên + chuỗi dưới → hoàn tất bao lồi trong O(n log n)!" : "Merge upper & lower chains → Convex Hull in O(n log n)!", ds: `Convex Hull ready` },
  ];
  return hullSteps;
}

function renderHullSvg(f) {
  const lines = [];
  if (f.hull.length >= 2) {
    for (let i = 0; i < f.hull.length - (f.done ? 0 : 1); i++) {
      const a = f.pts[f.hull[i]];
      const b = f.pts[f.hull[(i + 1) % f.hull.length]];
      lines.push(`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${f.done ? "#22c55e" : "#2BC4D6"}" stroke-width="3" />`);
    }
  }
  const dots = f.pts.map(([x, y], i) => {
    const inH = f.hull.includes(i);
    const bad = (f.cand || []).includes(i) && !inH;
    return `<circle cx="${x}" cy="${y}" r="8" fill="${bad ? "#ff5e57" : inH ? "#22c55e" : "#f59e0b"}" stroke="#0f172a" stroke-width="2" />`;
  }).join("");
  return lines.join("") + dots;
}

function buildSatReduction(presetKey, isVi) {
  const nodes = {
    x1: { x: 130, y: 76 }, "¬x1": { x: 130, y: 184 },
    x2: { x: 270, y: 76 }, "¬x2": { x: 270, y: 184 },
    x3: { x: 410, y: 76 }, "¬x3": { x: 410, y: 184 },
    C1: { x: 560, y: 76 }, C2: { x: 560, y: 184 },
  };
  const edges = [["x1", "¬x1", ""], ["x2", "¬x2", ""], ["x3", "¬x3", ""], ["x1", "C1", ""], ["x2", "C1", ""], ["¬x3", "C1", ""], ["¬x1", "C2", ""], ["x2", "C2", ""], ["x3", "C2", ""]];
  return [
    { nodes, edges, active: ["x1", "¬x1", "x2", "¬x2", "x3", "¬x3"], done: [], line: 0, msg: isVi ? "Tạo cặp gadget (xᵢ — ¬xᵢ): trong Independent Set chỉ chọn được đúng 1!" : "Create literal gadgets (xᵢ — ¬xᵢ): pick at most one true value!", ds: `3-SAT -> IndSet` },
    { nodes, edges, active: ["C1", "C2"], done: [], line: 1, msg: isVi ? "Mỗi mệnh đề Cⱼ là 1 tam giác 3 literal (chỉ chọn được 1 literal đúng)." : "Each clause Cⱼ connects to its 3 literals.", ds: `reduction in poly-time` },
    { nodes, edges, active: [], done: ["x1", "x2", "C2"], line: 2, msg: isVi ? "Tồn tại tập độc lập cỡ k ⇔ công thức 3-SAT thỏa mãn được (NP-Complete)!" : "Independent set of size k ⇔ 3-SAT is satisfiable (NP-Complete)!", ds: `P vs NP reduction` },
  ];
}

export function mountPack10Lab(container, simId, lang) {
  switch (simId) {
    case "rabin-karp-lab":
      return mountCockpitLab(container, lang, {
        level: "L2", badge: "Rolling Hash",
        title: { vi: "Rabin-Karp (Rolling Hash)", en: "Rabin-Karp (Rolling Hash)" },
        caption: { vi: "Trượt cửa sổ O(1) bằng hàm băm số học, chỉ so chuỗi khi khớp hash.", en: "Slide pattern hash in O(1); verify chars only on hash hit." },
        presets: [{ key: "p1", vi: "235902314 / 314", en: "235902314 / 314" }, { key: "p2", vi: "314159265 / 26", en: "314159265 / 26" }],
        codeHead: "rabinKarp(T, P)",
        code: ["pHash = hash(P) mod q", "slide window hash wHash in O(1)", "if wHash == pHash: check chars (spurious?)", "if exact match: return index"],
        buildFrames: buildRabinKarp,
        renderSvg: (f) => svgArray(f.txt.split(""), { active: Array.from({ length: f.m }, (_, k) => f.i + k), done: f.exact ? Array.from({ length: f.m }, (_, k) => f.i + k) : [], yTop: 88, cellH: 46, title: `Pattern: "${f.pat}" (hash=${f.pHash})` }),
      });
    case "kmp-string-lab":
      return mountCockpitLab(container, lang, {
        level: "L3", badge: "O(n + m)",
        title: { vi: "KMP (Bảng LPS Fallback)", en: "KMP (LPS Failure Function)" },
        caption: { vi: "Không bao giờ lùi con trỏ văn bản nhờ bảng tiền tố-hậu tố LPS.", en: "Never move text pointer backward using the LPS fallback array." },
        presets: [{ key: "p1", vi: "ABABCABAB", en: "ABABCABAB" }, { key: "p2", vi: "AABAABAA", en: "AABAABAA" }],
        codeHead: "buildLPS(pat)",
        code: ["lps[0] = 0; len = 0", "if pat[i] == pat[len]: lps[i++] = ++len", "else if len > 0: len = lps[len-1]", "else: lps[i++] = 0"],
        buildFrames: buildKmp,
        renderSvg: (f) => svgArray(f.pat.split(""), { active: [f.i], yTop: 42, cellH: 38, title: f.pat }) + svgArray(f.lps, { active: [f.i], yTop: 145, cellH: 40, title: "LPS[]" }),
      });
    case "segment-tree-lab":
      return mountCockpitLab(container, lang, {
        level: "L3", badge: "O(log n)",
        title: { vi: "Segment Tree (Truy vấn đoạn)", en: "Segment Tree (Range Query)" },
        caption: { vi: "Cả range-sum query và point update đều chạy trong O(log n).", en: "Both range-sum queries and point updates run in O(log n)." },
        presets: [{ key: "p1", vi: "[1, 3, 5, 7]", en: "[1, 3, 5, 7]" }, { key: "p2", vi: "[2, 1, 5, 3]", en: "[2, 1, 5, 3]" }],
        codeHead: "query / update",
        code: ["build sum tree bottom-up", "query(l, r): combine O(log n) disjoint nodes", "update(i, val): propagate to root"],
        buildFrames: buildSegTree,
        renderSvg: (f) => svgGraph(f.nodes, f.edges, { activeNodes: f.active, doneNodes: f.done, subLabels: f.sub }),
      });
    case "convex-hull-lab":
      return mountCockpitLab(container, lang, {
        level: "L3", badge: "O(n log n)",
        title: { vi: "Convex Hull (Bao lồi 2D)", en: "Convex Hull (2D Geometry)" },
        caption: { vi: "Giữ các điểm rẽ đúng hướng bằng kiểm tra tích có hướng.", en: "Keep only counter-clockwise turns using cross product." },
        presets: [{ key: "p1", vi: "6 điểm (1)", en: "6 pts (1)" }, { key: "p2", vi: "6 điểm (2)", en: "6 pts (2)" }],
        codeHead: "convexHull(pts)",
        code: ["sort points by (x, y)", "check turn via cross product", "while wrong turn: pop inner point", "merge lower & upper hulls"],
        buildFrames: buildConvexHull,
        renderSvg: renderHullSvg,
      });
    case "sat-reduction-lab":
      return mountCockpitLab(container, lang, {
        level: "L4", badge: "NP-Complete",
        title: { vi: "Quy giản 3-SAT → Independent Set", en: "3-SAT → Independent Set Reduction" },
        caption: { vi: "Hiểu bản chất chứng minh bài toán NP-Hard bằng phép quy giản đa thức.", en: "Polynomial-time reduction certifying NP-Completeness." },
        presets: [{ key: "p1", vi: "3 biến, 2 mệnh đề", en: "3 vars, 2 clauses" }],
        codeHead: "reduce3SAT(φ)",
        code: ["build literal pair gadget (x, ¬x)", "add clause triangle & consistency edges", "IndSet(k) exists <=> φ is satisfiable"],
        buildFrames: buildSatReduction,
        renderSvg: (f) => svgGraph(f.nodes, f.edges, { activeNodes: f.active, doneNodes: f.done }),
      });
    default:
      return () => {};
  }
}
