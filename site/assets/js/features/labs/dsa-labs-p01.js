/**
 * Work Playbook — DSA Labs Pack P01 (Recursion & Divide-and-Conquer)
 * Labs: hanoi-recursion-lab (L1), peasant-mult-lab (L1), fast-exp-lab (L1),
 *       karatsuba-lab (L2), momselect-lab (L3)
 */
import { esc, mountCockpitLab, svgArray, svgBars } from "./dsa-lab-kit.js";

export const PACK_01_IDS = [
  "hanoi-recursion-lab",
  "peasant-mult-lab",
  "fast-exp-lab",
  "karatsuba-lab",
  "momselect-lab",
];

function buildHanoi(presetKey, isVi) {
  const n = presetKey === "n4" ? 4 : 3;
  const pegs = { A: [], B: [], C: [] };
  for (let d = n; d >= 1; d--) pegs.A.push(d);
  const frames = [];
  const snap = (msg, line, disk = 0, from = "", to = "") =>
    frames.push({
      pegs: { A: [...pegs.A], B: [...pegs.B], C: [...pegs.C] },
      n,
      disk,
      from,
      to,
      line,
      msg,
      ds: `A:[${pegs.A.join(",")}]  B:[${pegs.B.join(",")}]  C:[${pegs.C.join(",")}]`,
    });

  snap(isVi ? `Khởi tạo ${n} đĩa trên cọc A.` : `Initialize ${n} disks on peg A.`, 0);
  const move = (k, src, dst, aux) => {
    if (k === 0) {
      snap(isVi ? `Base case k=0 → quay lui.` : `Base case k=0 → return.`, 1);
      return;
    }
    snap(isVi ? `Gọi đệ quy chuyển ${k - 1} đĩa từ ${src} → ${aux}.` : `Recurse: move ${k - 1} disks ${src} → ${aux}.`, 2);
    move(k - 1, src, aux, dst);
    const d = pegs[src].pop();
    pegs[dst].push(d);
    snap(isVi ? `Chuyển đĩa ${d} từ cọc ${src} sang cọc ${dst}.` : `Move disk ${d} from ${src} to ${dst}.`, 3, d, src, dst);
    move(k - 1, aux, dst, src);
  };
  move(n, "A", "C", "B");
  snap(isVi ? `Hoàn tất sau ${Math.pow(2, n) - 1} bước (2^${n} − 1).` : `Done in ${Math.pow(2, n) - 1} moves (2^${n} − 1).`, 4);
  return frames;
}

function renderHanoiSvg(f) {
  const xs = { A: 145, B: 350, C: 555 };
  const baseY = 225;
  const parts = [`<rect x="65" y="${baseY}" width="570" height="10" rx="5" fill="#334155" />`];
  ["A", "B", "C"].forEach((id) => {
    const x = xs[id];
    parts.push(`<rect x="${x - 5}" y="68" width="10" height="${baseY - 68}" rx="5" fill="#475569" />`);
    parts.push(`<text x="${x}" y="255" text-anchor="middle" fill="${f.to === id ? "#22c55e" : f.from === id ? "#f59e0b" : "#94a3b8"}" font-size="13" font-weight="700">${id}</text>`);
    (f.pegs[id] || []).forEach((d, idx) => {
      const w = 36 + d * 24;
      const y = baseY - (idx + 1) * 28;
      const isMoved = d === f.disk && id === f.to;
      const fill = isMoved ? "#f59e0b" : d === 1 ? "#2BC4D6" : d === 2 ? "#38bdf8" : d === 3 ? "#818cf8" : "#22c55e";
      parts.push(`<rect x="${x - w / 2}" y="${y}" width="${w}" height="22" rx="7" fill="${fill}" stroke="#0f172a" stroke-width="2" />`);
      parts.push(`<text x="${x}" y="${y + 15}" text-anchor="middle" fill="#0b0f19" font-size="11" font-weight="700">${d}</text>`);
    });
  });
  return parts.join("");
}

function buildPeasant(presetKey, isVi) {
  let [x, y] = presetKey === "p2" ? [23, 37] : [13, 19];
  const origX = x, origY = y;
  let prod = 0;
  const rows = [];
  const frames = [];
  frames.push({
    rows: [],
    prod: 0,
    x,
    y,
    line: 0,
    msg: isVi ? `Tính ${origX} × ${origY} bằng chia đôi x và nhân đôi y.` : `Compute ${origX} × ${origY} by halving x and doubling y.`,
    ds: `x=${x}, y=${y}, prod=0`,
  });
  while (x > 0) {
    const odd = x % 2 === 1;
    if (odd) prod += y;
    rows.push({ x, y, odd });
    frames.push({
      rows: rows.map((r) => ({ ...r })),
      prod,
      x,
      y,
      line: odd ? 2 : 3,
      msg: odd
        ? isVi ? `x=${x} lẻ → cộng y=${y} vào prod = ${prod}.` : `x=${x} is odd → add y=${y}, prod = ${prod}.`
        : isVi ? `x=${x} chẵn → bỏ qua y=${y}.` : `x=${x} is even → skip y=${y}.`,
      ds: `x=${x}, y=${y}, prod=${prod}`,
    });
    x = Math.floor(x / 2);
    y = y * 2;
  }
  frames.push({
    rows: rows.map((r) => ({ ...r })),
    prod,
    x: 0,
    y,
    line: 4,
    msg: isVi ? `Xong! ${origX} × ${origY} = ${prod} (kiểm tra: ${origX * origY}).` : `Done! ${origX} × ${origY} = ${prod} (check: ${origX * origY}).`,
    ds: `prod=${prod}`,
  });
  return frames;
}

function renderPeasantSvg(f, isVi) {
  const head = [
    `<text x="150" y="34" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">x (÷2)</text>`,
    `<text x="310" y="34" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">y (×2)</text>`,
    `<text x="500" y="34" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">${isVi ? "Lấy vào tổng?" : "Add to prod?"}</text>`,
    `<line x1="80" y1="44" x2="620" y2="44" stroke="#334155" stroke-width="1.5" />`,
  ];
  f.rows.forEach((r, i) => {
    const y = 66 + i * 32;
    const isLast = i === f.rows.length - 1;
    const bg = isLast ? "#1e293b" : "#0f172a";
    const stroke = r.odd ? "#22c55e" : "#334155";
    head.push(`<rect x="80" y="${y - 17}" width="540" height="26" rx="6" fill="${bg}" stroke="${stroke}" stroke-width="${isLast ? 2 : 1}" />`);
    head.push(`<text x="150" y="${y}" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">${r.x}</text>`);
    head.push(`<text x="310" y="${y}" text-anchor="middle" fill="${r.odd ? "#fde68a" : "#64748b"}" font-size="12" font-weight="700">${r.y}</text>`);
    head.push(`<text x="500" y="${y}" text-anchor="middle" fill="${r.odd ? "#22c55e" : "#ff5e57"}" font-size="11.5" font-weight="700">${r.odd ? (isVi ? "+ cộng" : "+ add") : (isVi ? "bỏ qua" : "skip")}</text>`);
  });
  head.push(`<rect x="200" y="232" width="300" height="28" rx="8" fill="#14532d" stroke="#22c55e" stroke-width="1.5" />`);
  head.push(`<text x="350" y="250" text-anchor="middle" fill="#bbf7d0" font-size="12.5" font-weight="700">prod = ${f.prod}</text>`);
  return head.join("");
}

function buildFastExp(presetKey, isVi) {
  const [a0, b0, mod] = presetKey === "p2" ? [3, 13, 17] : [2, 10, 1000];
  let base = a0 % mod, exp = b0, res = 1;
  const bits = b0.toString(2).split("");
  const frames = [];
  frames.push({
    base, exp, res, bits, curBit: -1, line: 0,
    msg: isVi ? `Tính ${a0}^${b0} mod ${mod}. Nhị phân của ${b0}: (${bits.join("")})₂.` : `Compute ${a0}^${b0} mod ${mod}. Binary of ${b0}: (${bits.join("")})₂.`,
    ds: `base=${base}, exp=${exp}, res=${res}`,
  });
  let step = 0;
  while (exp > 0) {
    const bitIdx = bits.length - 1 - step;
    const odd = (exp & 1) === 1;
    if (odd) res = (res * base) % mod;
    frames.push({
      base, exp, res, bits, curBit: bitIdx, line: odd ? 2 : 3,
      msg: odd
        ? isVi ? `Bit thấp = 1 → res = (res × ${base}) mod ${mod} = ${res}.` : `LSB = 1 → res = (res × ${base}) mod ${mod} = ${res}.`
        : isVi ? `Bit thấp = 0 → giữ nguyên res = ${res}.` : `LSB = 0 → keep res = ${res}.`,
      ds: `base=${base}, exp=${exp}, res=${res}`,
    });
    base = (base * base) % mod;
    exp = exp >> 1;
    step++;
    if (exp > 0) {
      frames.push({
        base, exp, res, bits, curBit: bitIdx, line: 4,
        msg: isVi ? `Bình phương base = ${base}, dịch phải exp = ${exp}.` : `Square base = ${base}, shift exp = ${exp}.`,
        ds: `base=${base}, exp=${exp}, res=${res}`,
      });
    }
  }
  frames.push({
    base, exp: 0, res, bits, curBit: -1, line: 5,
    msg: isVi ? `Kết quả cuối: ${a0}^${b0} mod ${mod} = ${res} (chỉ ${step} vòng lặp).` : `Final result: ${a0}^${b0} mod ${mod} = ${res} (only ${step} iterations).`,
    ds: `res=${res}`,
  });
  return frames;
}

function renderFastExpSvg(f, isVi) {
  const arr = svgArray(f.bits, {
    active: f.curBit >= 0 ? [f.curBit] : [],
    done: f.curBit >= 0 ? f.bits.map((_, i) => i).filter((i) => i > f.curBit) : f.bits.map((_, i) => i),
    yTop: 62,
    title: isVi ? "Biểu diễn nhị phân của số mũ (quét từ phải sang trái)" : "Binary representation of exponent (LSB → MSB)",
  });
  const boxes = [
    ["base", f.base, 145, "#2BC4D6"],
    ["exp", f.exp, 350, "#f59e0b"],
    ["res", f.res, 555, "#22c55e"],
  ].map(([k, v, x, c]) => `<rect x="${x - 80}" y="155" width="160" height="72" rx="12" fill="#1e293b" stroke="${c}" stroke-width="2" />
    <text x="${x}" y="180" text-anchor="middle" fill="#94a3b8" font-size="11.5" font-weight="700">${k}</text>
    <text x="${x}" y="212" text-anchor="middle" fill="#f8fafc" font-size="22" font-weight="700">${v}</text>`).join("");
  return arr + boxes;
}

function buildKaratsuba(presetKey, isVi) {
  const [x, y] = presetKey === "p2" ? [5678, 1234] : [1234, 5678];
  const m = 2, base = 100;
  const a = Math.floor(x / base), b = x % base;
  const c = Math.floor(y / base), d = y % base;
  const z2 = a * c, z0 = b * d, zSum = (a + b) * (c + d), z1 = zSum - z2 - z0;
  const ans = z2 * base * base + z1 * base + z0;
  return [
    { x, y, a, b, c, d, stage: 0, z2: "?", z0: "?", z1: "?", ans: "?", line: 0, msg: isVi ? `Tách ${x} và ${y} tại m=${m} chữ số (10^m = ${base}).` : `Split ${x} and ${y} at m=${m} digits (10^m = ${base}).`, ds: `a=${a}, b=${b}, c=${c}, d=${d}` },
    { x, y, a, b, c, d, stage: 1, z2, z0: "?", z1: "?", ans: "?", line: 1, msg: isVi ? `Đệ quy 1: z₂ = a·c = ${a}·${c} = ${z2}.` : `Recurse 1: z₂ = a·c = ${a}·${c} = ${z2}.`, ds: `z₂=${z2}` },
    { x, y, a, b, c, d, stage: 2, z2, z0, z1: "?", ans: "?", line: 2, msg: isVi ? `Đệ quy 2: z₀ = b·d = ${b}·${d} = ${z0}.` : `Recurse 2: z₀ = b·d = ${b}·${d} = ${z0}.`, ds: `z₂=${z2}, z₀=${z0}` },
    { x, y, a, b, c, d, stage: 3, z2, z0, z1, ans: "?", line: 3, msg: isVi ? `Đệ quy 3 (mẹo Gauss): (a+b)(c+d) = ${zSum} → z₁ = ${zSum} − ${z2} − ${z0} = ${z1}.` : `Recurse 3 (Gauss trick): (a+b)(c+d) = ${zSum} → z₁ = ${z1}.`, ds: `z₂=${z2}, z₁=${z1}, z₀=${z0}` },
    { x, y, a, b, c, d, stage: 4, z2, z0, z1, ans, line: 4, msg: isVi ? `Ghép kết quả: ${z2}·10⁴ + ${z1}·10² + ${z0} = ${ans} (chỉ 3 phép nhân thay vì 4!).` : `Combine: ${z2}·10⁴ + ${z1}·10² + ${z0} = ${ans} (3 multiplies instead of 4!).`, ds: `${x} × ${y} = ${ans}` },
  ];
}

function renderKaratsubaSvg(f) {
  const card = (x, y, w, h, title, val, active, done) => {
    const stroke = active ? "#f59e0b" : done ? "#22c55e" : "#2BC4D6";
    const fill = active ? "#2d220a" : done ? "#0f2e1d" : "#1e293b";
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="2" />
      <text x="${x + w / 2}" y="${y + 20}" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-weight="700">${esc(title)}</text>
      <text x="${x + w / 2}" y="${y + 42}" text-anchor="middle" fill="#f8fafc" font-size="13.5" font-weight="700">${esc(val)}</text>`;
  };
  return [
    card(180, 18, 150, 52, "x = a·10² + b", `${f.a} | ${f.b}`, f.stage === 0, f.stage > 0),
    card(370, 18, 150, 52, "y = c·10² + d", `${f.c} | ${f.d}`, f.stage === 0, f.stage > 0),
    card(45, 102, 185, 56, "z₂ = a·c", f.z2, f.stage === 1, f.stage > 1),
    card(257, 102, 185, 56, "z₁ = (a+b)(c+d)-z₂-z₀", f.z1, f.stage === 3, f.stage > 3),
    card(470, 102, 185, 56, "z₀ = b·d", f.z0, f.stage === 2, f.stage > 2),
    card(150, 192, 400, 58, "z₂·10⁴ + z₁·10² + z₀", f.ans, f.stage === 4, false),
  ].join("");
}

function buildMomSelect(presetKey, isVi) {
  const arr = presetKey === "p2"
    ? [24, 7, 19, 3, 15, 29, 11, 2, 18, 25, 6, 13, 21, 9, 17]
    : [14, 3, 22, 8, 17, 5, 27, 11, 19, 2, 25, 9, 15, 6, 21];
  const k = presetKey === "p2" ? 7 : 6;
  const frames = [];
  const groups = [];
  for (let i = 0; i < arr.length; i += 5) groups.push([...arr.slice(i, i + 5)].sort((a, b) => a - b));
  const medians = groups.map((g) => g[Math.floor(g.length / 2)]);
  const mom = [...medians].sort((a, b) => a - b)[Math.floor(medians.length / 2)];
  const less = arr.filter((v) => v < mom);
  const greater = arr.filter((v) => v > mom);

  frames.push({
    arr, groups: [], medians: [], mom: null, phase: 0, k, line: 0,
    msg: isVi ? `Tìm phần tử nhỏ thứ k=${k} trong ${arr.length} phần tử (đảm bảo O(n) tệ nhất).` : `Find the ${k}th smallest element in ${arr.length} items (worst-case O(n)).`,
    ds: `k=${k}, n=${arr.length}`,
  });
  frames.push({
    arr, groups, medians: [], mom: null, phase: 1, k, line: 1,
    msg: isVi ? `Chia mảng thành ${groups.length} nhóm tối đa 5 phần tử và sắp xếp từng nhóm.` : `Split into ${groups.length} groups of 5 and sort each group.`,
    ds: groups.map((g, i) => `G${i + 1}:[${g.join(",")}]`).join("  "),
  });
  frames.push({
    arr, groups, medians, mom: null, phase: 2, k, line: 2,
    msg: isVi ? `Lấy trung vị mỗi nhóm: [${medians.join(", ")}].` : `Collect each group's median: [${medians.join(", ")}].`,
    ds: `M = [${medians.join(", ")}]`,
  });
  frames.push({
    arr, groups, medians, mom, phase: 3, k, line: 3,
    msg: isVi ? `Trung vị của các trung vị (pivot): p = ${mom}.` : `Median of medians (pivot): p = ${mom}.`,
    ds: `pivot = ${mom} (đảm bảo loại ít nhất ~30% phần tử)`,
  });
  frames.push({
    arr: [...less, mom, ...greater], groups, medians, mom, phase: 4, k, lessLen: less.length, line: 4,
    msg: isVi ? `Phân hoạch quanh ${mom}: L(${less.length}) | ${mom} | R(${greater.length}).` : `Partition around ${mom}: L(${less.length}) | ${mom} | R(${greater.length}).`,
    ds: `rank(${mom}) = ${less.length + 1}, target k = ${k}`,
  });
  const target = [...arr].sort((a, b) => a - b)[k - 1];
  frames.push({
    arr: [...less, mom, ...greater], groups, medians, mom, phase: 5, k, lessLen: less.length, line: 5,
    msg: isVi ? `Chỉ đệ quy 1 phía! Phần tử nhỏ thứ ${k} là ${target}.` : `Recurse on one side only! The ${k}th smallest element is ${target}.`,
    ds: `result = ${target}`,
  });
  return frames;
}

function renderMomSvg(f, isVi) {
  if (f.phase === 0) return svgBars(f.arr, { maxVal: 30 });
  if (f.phase >= 1 && f.phase <= 3) {
    const out = [`<text x="350" y="24" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">${isVi ? "Các nhóm 5 phần tử (hàng giữa là trung vị)" : "Groups of 5 (middle row = group medians)"}</text>`];
    f.groups.forEach((g, gi) => {
      const x = 140 + gi * 170;
      g.forEach((val, ri) => {
        const y = 48 + ri * 36;
        const isMed = ri === Math.floor(g.length / 2);
        const isMom = f.mom === val && isMed;
        const fill = isMom ? "#f59e0b" : isMed && f.phase >= 2 ? "#14532d" : "#1e293b";
        const stroke = isMom ? "#fde68a" : isMed && f.phase >= 2 ? "#22c55e" : "#2BC4D6";
        out.push(`<rect x="${x}" y="${y}" width="80" height="28" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="2" />`);
        out.push(`<text x="${x + 40}" y="${y + 18}" text-anchor="middle" fill="${isMom ? "#0b0f19" : "#f8fafc"}" font-size="12" font-weight="700">${val}</text>`);
      });
      out.push(`<text x="${x + 40}" y="244" text-anchor="middle" fill="#94a3b8" font-size="11">G${gi + 1}</text>`);
    });
    return out.join("");
  }
  const pivotIdx = f.lessLen ?? -1;
  return svgBars(f.arr, {
    pivot: pivotIdx,
    done: f.phase === 5 ? f.arr.map((_, i) => i).filter((i) => (f.k <= pivotIdx ? i < pivotIdx : i > pivotIdx)) : [],
    maxVal: 30,
  });
}

export function mountPack01Lab(container, simId, lang) {
  switch (simId) {
    case "hanoi-recursion-lab":
      return mountCockpitLab(container, lang, {
        level: "L1", badge: "O(2ⁿ)",
        title: { vi: "Tháp Hà Nội (Đệ quy)", en: "Tower of Hanoi (Recursion)" },
        caption: { vi: "Theo dõi cây gọi đệ quy và số bước 2ⁿ − 1.", en: "Trace recursive calls and 2ⁿ − 1 disk moves." },
        presets: [{ key: "n3", vi: "3 đĩa (7 bước)", en: "3 disks (7 moves)" }, { key: "n4", vi: "4 đĩa (15 bước)", en: "4 disks (15 moves)" }],
        codeHead: "hanoi(k, src, dst, aux)",
        code: [
          "function hanoi(k, src, dst, aux):",
          "  if k == 0: return",
          "  hanoi(k - 1, src, aux, dst)",
          "  move top disk src -> dst",
          "  hanoi(k - 1, aux, dst, src)",
        ],
        buildFrames: buildHanoi,
        renderSvg: renderHanoiSvg,
      });
    case "peasant-mult-lab":
      return mountCockpitLab(container, lang, {
        level: "L1", badge: "O(log x)",
        title: { vi: "Nhân kiểu Nông dân Nga", en: "Peasant Multiplication" },
        caption: { vi: "Nhân hai số chỉ bằng chia đôi, nhân đôi và cộng.", en: "Multiply using only halving, doubling, and addition." },
        presets: [{ key: "p1", vi: "13 × 19", en: "13 × 19" }, { key: "p2", vi: "23 × 37", en: "23 × 37" }],
        codeHead: "peasantMultiply(x, y)",
        code: [
          "prod = 0",
          "while x > 0:",
          "  if x is odd: prod += y",
          "  else: skip y",
          "  x = floor(x/2); y = y * 2",
        ],
        buildFrames: buildPeasant,
        renderSvg: renderPeasantSvg,
      });
    case "fast-exp-lab":
      return mountCockpitLab(container, lang, {
        level: "L1", badge: "O(log b)",
        title: { vi: "Lũy thừa nhanh (Binary Exp)", en: "Fast Exponentiation" },
        caption: { vi: "Tính a^b mod m theo từng bit nhị phân của số mũ.", en: "Compute a^b mod m by scanning exponent bits." },
        presets: [{ key: "p1", vi: "2¹⁰ mod 1000", en: "2¹⁰ mod 1000" }, { key: "p2", vi: "3¹³ mod 17", en: "3¹³ mod 17" }],
        codeHead: "modPow(base, exp, mod)",
        code: [
          "res = 1; base %= mod",
          "while exp > 0:",
          "  if exp & 1: res = (res * base) % mod",
          "  else: keep res",
          "  base = (base * base) % mod; exp >>= 1",
          "return res",
        ],
        buildFrames: buildFastExp,
        renderSvg: renderFastExpSvg,
      });
    case "karatsuba-lab":
      return mountCockpitLab(container, lang, {
        level: "L2", badge: "O(n^1.585)",
        title: { vi: "Nhân nhanh Karatsuba", en: "Karatsuba Multiplication" },
        caption: { vi: "Mẹo Gauss giảm từ 4 phép nhân con xuống còn 3.", en: "Gauss trick cuts 4 sub-multiplies down to 3." },
        presets: [{ key: "p1", vi: "1234 × 5678", en: "1234 × 5678" }, { key: "p2", vi: "5678 × 1234", en: "5678 × 1234" }],
        codeHead: "karatsuba(x, y)",
        code: [
          "split x = a·B + b, y = c·B + d",
          "z2 = karatsuba(a, c)",
          "z0 = karatsuba(b, d)",
          "z1 = karatsuba(a+b, c+d) - z2 - z0",
          "return z2·B² + z1·B + z0",
        ],
        buildFrames: buildKaratsuba,
        renderSvg: renderKaratsubaSvg,
      });
    case "momselect-lab":
      return mountCockpitLab(container, lang, {
        level: "L3", badge: "O(n) worst",
        title: { vi: "Median of Medians (MomSelect)", en: "Median of Medians (MomSelect)" },
        caption: { vi: "Chọn pivot tất định theo nhóm 5 để giữ O(n) trường hợp xấu nhất.", en: "Deterministic groups-of-5 pivot guarantees worst-case O(n)." },
        presets: [{ key: "p1", vi: "Tìm k=6", en: "Find k=6" }, { key: "p2", vi: "Tìm k=7", en: "Find k=7" }],
        codeHead: "momSelect(A, k)",
        code: [
          "if |A| <= 25: return sort(A)[k]",
          "divide A into ⌈n/5⌉ groups of 5, sort each",
          "M = [median(g) for g in groups]",
          "p = momSelect(M, |M|/2)",
          "partition A into L (<p), p, R (>p)",
          "recurse on L if k<=|L| else R",
        ],
        buildFrames: buildMomSelect,
        renderSvg: renderMomSvg,
      });
    default:
      return () => {};
  }
}
