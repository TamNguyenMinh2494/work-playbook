/**
 * Work Playbook — DSA Labs Pack P07 (Greedy, Stable Matching & Amortized)
 * Labs: tape-greedy-lab (L1), activity-selection-lab (L1), fractional-knapsack-lab (L1),
 *       stable-matching-lab (L2), amortized-array-lab (L2)
 */
import { esc, mountCockpitLab, svgArray, svgBars } from "./dsa-lab-kit.js";

export const PACK_07_IDS = [
  "tape-greedy-lab",
  "activity-selection-lab",
  "fractional-knapsack-lab",
  "stable-matching-lab",
  "amortized-array-lab",
];

function buildTape(presetKey, isVi) {
  const files = presetKey === "p2" ? [9, 3, 6, 2] : [10, 4, 2, 7];
  const sorted = [...files].sort((a, b) => a - b);
  const avg = (arr) => {
    let p = 0, tot = 0;
    arr.forEach((x) => { p += x; tot += p; });
    return (tot / arr.length).toFixed(2);
  };
  return [
    { arr: files, avg: avg(files), done: [], line: 0, msg: isVi ? `Thứ tự gốc → thời gian đọc TB = ${avg(files)}.` : `Original order → avg read time = ${avg(files)}.`, ds: `files=[${files.join(",")}]` },
    { arr: sorted, avg: avg(sorted), done: sorted.map((_, i) => i), line: 1, msg: isVi ? `Sắp tăng dần theo độ dài L → thời gian TB giảm còn ${avg(sorted)}!` : `Sort ascending by length L → avg drops to ${avg(sorted)}!`, ds: `optimal=[${sorted.join(",")}]` },
  ];
}

function buildActivity(presetKey, isVi) {
  const acts = presetKey === "p2"
    ? [[0, 3], [1, 4], [3, 5], [4, 7], [5, 8], [7, 9]]
    : [[1, 4], [3, 5], [0, 6], [5, 7], [3, 9], [6, 10]];
  const sorted = [...acts].sort((a, b) => a[1] - b[1]);
  const chosen = [];
  let lastEnd = -1;
  const frames = [{ acts: sorted, chosen: [], cur: -1, line: 0, msg: isVi ? "Sắp xếp các hoạt động tăng dần theo giờ kết thúc." : "Sort intervals by finish time ascending.", ds: `n=${sorted.length}` }];
  sorted.forEach(([s, e], i) => {
    const ok = s >= lastEnd;
    if (ok) { chosen.push(i); lastEnd = e; }
    frames.push({ acts: sorted, chosen: [...chosen], cur: i, ok, line: ok ? 2 : 3, msg: ok ? (isVi ? `Chọn [${s}, ${e}] (s=${s} ≥ ${lastEnd === e ? 0 : lastEnd}).` : `Select [${s}, ${e}].`) : (isVi ? `Bỏ [${s}, ${e}] vì trùng giờ.` : `Skip [${s}, ${e}] (overlap).`), ds: `chosen=${chosen.length}, lastEnd=${lastEnd}` });
  });
  return frames;
}

function renderActivitySvg(f) {
  const cSet = new Set(f.chosen);
  return f.acts.map(([s, e], i) => {
    const y = 38 + i * 36;
    const x1 = 90 + s * 52, w = Math.max(24, (e - s) * 52);
    const fill = cSet.has(i) ? "#14532d" : f.cur === i ? "#3b1d22" : "#1e293b";
    const stroke = cSet.has(i) ? "#22c55e" : f.cur === i ? "#ff5e57" : "#2BC4D6";
    return `<rect x="${x1}" y="${y}" width="${w}" height="24" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="2" />
      <text x="${x1 + w / 2}" y="${y + 16}" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">[${s}, ${e}]</text>`;
  }).join("");
}

function buildFracKnapsack(presetKey, isVi) {
  const items = (presetKey === "p2"
    ? [{ n: "A", w: 10, v: 60 }, { n: "B", w: 20, v: 100 }, { n: "C", w: 30, v: 120 }]
    : [{ n: "A", w: 2, v: 40 }, { n: "B", w: 3, v: 45 }, { n: "C", w: 5, v: 50 }]
  ).map((x) => ({ ...x, r: +(x.v / x.w).toFixed(1) })).sort((a, b) => b.r - a.r);
  let cap = presetKey === "p2" ? 50 : 6;
  let total = 0;
  const frames = [{ items, cap, total: 0, cur: -1, line: 0, msg: isVi ? `Sắp theo tỷ lệ v/w giảm dần. Sức chứa W=${cap}.` : `Sort by v/w ratio descending. Capacity W=${cap}.`, ds: items.map((x) => `${x.n}:${x.r}`).join(" ") }];
  items.forEach((it, i) => {
    const take = Math.min(cap, it.w);
    cap -= take;
    total += +(take * it.r).toFixed(1);
    frames.push({ items, cap, total: +total.toFixed(1), cur: i, take, line: take === it.w ? 2 : 3, msg: isVi ? `Lấy ${take}/${it.w} từ ${it.n} (v/w=${it.r}) → tổng = ${total.toFixed(1)}.` : `Take ${take}/${it.w} of ${it.n} (ratio ${it.r}) → total = ${total.toFixed(1)}.`, ds: `remCap=${cap}, total=${total.toFixed(1)}` });
  });
  return frames;
}

function buildStableMatch(presetKey, isVi) {
  const frames = [
    { pairs: { A: "-", B: "-", C: "-" }, active: "A", line: 0, msg: isVi ? "Gale-Shapley: tất cả đều tự do. A đề xuất ưu tiên #1 (X)." : "Gale-Shapley: all free. A proposes to top choice X.", ds: `free=[A,B,C]` },
    { pairs: { A: "X", B: "-", C: "-" }, active: "B", line: 1, msg: isVi ? "X tạm nhận A. Tiếp theo B cũng đề xuất X!" : "X tentatively accepts A. Next, B proposes to X!", ds: `pairs={A:X}` },
    { pairs: { A: "-", B: "X", C: "-" }, active: "A", line: 2, msg: isVi ? "X thích B hơn A → X đổi sang B, A trở lại tự do." : "X prefers B over A → X switches to B, A is free again.", ds: `free=[A,C], pairs={B:X}` },
    { pairs: { A: "Y", B: "X", C: "Z" }, active: "", done: true, line: 3, msg: isVi ? "Hoàn tất ghép cặp ổn định! Không còn cặp nào muốn bỏ nhau." : "Stable matching complete! Zero blocking pairs remain.", ds: `pairs={A:Y, B:X, C:Z}` },
  ];
  return presetKey === "p2" ? frames.slice(0, 4) : frames;
}

function buildAmortizedArray(presetKey, isVi) {
  const ops = presetKey === "p2" ? 10 : 9;
  let cap = 1, size = 0, cost = 0, total = 0;
  const history = [];
  const frames = [{ size: 0, cap: 1, cost: 0, total: 0, history: [], line: 0, msg: isVi ? "Mảng động bắt đầu với cap = 1, size = 0." : "Dynamic array starts with cap = 1, size = 0.", ds: `totalCost=0` }];
  for (let i = 1; i <= ops; i++) {
    let resized = false;
    if (size === cap) {
      cost = cap + 1;
      cap *= 2;
      resized = true;
    } else {
      cost = 1;
    }
    size++;
    total += cost;
    history.push(cost);
    frames.push({ size, cap, cost, total, resized, history: [...history], line: resized ? 2 : 1, msg: resized ? (isVi ? `Đầy! Nhân đôi cap→${cap} (copy + push mất ${cost}).` : `Full! Double cap→${cap} (cost ${cost}).`) : (isVi ? `Push thường: chi phí = 1.` : `Normal push: cost = 1.`), ds: `avg = ${(total / size).toFixed(2)} / op` });
  }
  return frames;
}

export function mountPack07Lab(container, simId, lang) {
  switch (simId) {
    case "tape-greedy-lab":
      return mountCockpitLab(container, lang, {
        level: "L1", badge: "O(n log n)",
        title: { vi: "Storing Files on Tape (Greedy)", en: "Storing Files on Tape (Greedy)" },
        caption: { vi: "Đặt file ngắn nhất lên trước để tối thiểu thời gian đọc TB.", en: "Put shortest files first to minimize average read time." },
        presets: [{ key: "p1", vi: "[10,4,2,7]", en: "[10,4,2,7]" }, { key: "p2", vi: "[9,3,6,2]", en: "[9,3,6,2]" }],
        codeHead: "optimalTape(L)",
        code: ["measure avg read time of original order", "sort files ascending by length L", "avg time is provably minimized!"],
        buildFrames: buildTape,
        renderSvg: (f) => svgBars(f.arr, { done: f.done, maxVal: 12 }),
      });
    case "activity-selection-lab":
      return mountCockpitLab(container, lang, {
        level: "L1", badge: "O(n log n)",
        title: { vi: "Activity Selection (Lập lịch Greedy)", en: "Activity Selection (Greedy)" },
        caption: { vi: "Luôn chọn hoạt động kết thúc sớm nhất không bị trùng giờ.", en: "Always pick the earliest-finishing compatible interval." },
        presets: [{ key: "p1", vi: "6 lớp (bộ 1)", en: "6 classes (1)" }, { key: "p2", vi: "6 lớp (bộ 2)", en: "6 classes (2)" }],
        codeHead: "selectActivities(I)",
        code: ["sort intervals by finish time", "lastEnd = -∞", "if s >= lastEnd: pick interval; lastEnd = e", "else: skip overlapping interval"],
        buildFrames: buildActivity,
        renderSvg: renderActivitySvg,
      });
    case "fractional-knapsack-lab":
      return mountCockpitLab(container, lang, {
        level: "L1", badge: "O(n log n)",
        title: { vi: "Fractional Knapsack (Balo phân số)", en: "Fractional Knapsack" },
        caption: { vi: "Được phép cắt nhỏ đồ vật nên Greedy theo v/w là tối ưu.", en: "Items are divisible, so greedy by v/w ratio is optimal." },
        presets: [{ key: "p1", vi: "W = 6", en: "W = 6" }, { key: "p2", vi: "W = 50", en: "W = 50" }],
        codeHead: "fractionalKnapsack(items, W)",
        code: ["sort items by v/w descending", "for item in items:", "  take = min(W, item.w); total += take * r", "  if W == 0: break"],
        buildFrames: buildFracKnapsack,
        renderSvg: (f) => svgArray(f.items.map((x) => `${x.n} (r=${x.r})`), { active: f.cur >= 0 ? [f.cur] : [], yTop: 80, title: `W remaining = ${f.cap}  |  Total = ${f.total}` }),
      });
    case "stable-matching-lab":
      return mountCockpitLab(container, lang, {
        level: "L2", badge: "O(n²)",
        title: { vi: "Gale-Shapley (Stable Matching)", en: "Gale-Shapley (Stable Matching)" },
        caption: { vi: "Tối ưu cho bên chủ động đề xuất — ứng dụng trong NRMP.", en: "Proposer-optimal stable matching used by NRMP." },
        presets: [{ key: "p1", vi: "3×3 demo", en: "3×3 demo" }, { key: "p2", vi: "Bản rút gọn", en: "Short run" }],
        codeHead: "galeShapley(men, women)",
        code: ["while free proposer m exists:", "  w = next preferred woman; propose", "  if w prefers m over curr: swap partner", "return stable matching"],
        buildFrames: buildStableMatch,
        renderSvg: (f) => svgArray(["A", "B", "C"].map((k) => `${k} → ${f.pairs[k]}`), { active: f.active ? [["A", "B", "C"].indexOf(f.active)] : [], done: f.done ? [0, 1, 2] : [], yTop: 95, cellH: 52 }),
      });
    case "amortized-array-lab":
      return mountCockpitLab(container, lang, {
        level: "L2", badge: "O(1) amort",
        title: { vi: "Mảng động & Khấu hao O(1)", en: "Dynamic Array (Amortized O(1))" },
        caption: { vi: "Tăng gấp đôi sức chứa giúp chi phí trung bình mỗi push luôn < 3.", en: "Doubling capacity keeps amortized push cost bounded by 3." },
        presets: [{ key: "p1", vi: "9 push", en: "9 pushes" }, { key: "p2", vi: "10 push", en: "10 pushes" }],
        codeHead: "dynamicPush(x)",
        code: ["if size < cap:", "  A[size++] = x  // cost 1", "else: double cap, copy all (cost cap+1)"],
        buildFrames: buildAmortizedArray,
        renderSvg: (f) => svgBars(f.history.length ? f.history : [0], { active: f.resized ? [f.history.length - 1] : [], maxVal: 10 }),
      });
    default:
      return () => {};
  }
}
