/**
 * Work Playbook — DSA Labs Pack P03 (Linear-Time Sorts & Heap/Select)
 * Labs: counting-sort-lab (L1), radix-sort-lab (L2), bucket-sort-lab (L2),
 *       heapsort-lab (L2), quickselect-lab (L2)
 */
import { esc, mountCockpitLab, svgArray, svgBars } from "./dsa-lab-kit.js";

export const PACK_03_IDS = [
  "counting-sort-lab",
  "radix-sort-lab",
  "bucket-sort-lab",
  "heapsort-lab",
  "quickselect-lab",
];

function buildCountingSort(presetKey, isVi) {
  const arr = presetKey === "p2" ? [4, 1, 3, 4, 2, 1, 0, 3] : [2, 5, 3, 0, 2, 3, 0, 3];
  const k = Math.max(...arr);
  const count = Array(k + 1).fill(0);
  const out = Array(arr.length).fill("");
  const frames = [];
  frames.push({ arr, count: [...count], out: [...out], ai: -1, ci: -1, line: 0, msg: isVi ? `Khởi tạo mảng đếm count[0..${k}].` : `Initialize count[0..${k}] to zeros.`, ds: `max=${k}` });
  arr.forEach((v, i) => {
    count[v]++;
    frames.push({ arr, count: [...count], out: [...out], ai: i, ci: v, line: 1, msg: isVi ? `Đếm A[${i}] = ${v} → count[${v}] = ${count[v]}.` : `Count A[${i}] = ${v} → count[${v}] = ${count[v]}.`, ds: `count=[${count.join(",")}]` });
  });
  for (let i = 1; i <= k; i++) {
    count[i] += count[i - 1];
    frames.push({ arr, count: [...count], out: [...out], ai: -1, ci: i, line: 2, msg: isVi ? `Cộng dồn prefix sum: count[${i}] = ${count[i]}.` : `Prefix sum: count[${i}] = ${count[i]}.`, ds: `count=[${count.join(",")}]` });
  }
  for (let i = arr.length - 1; i >= 0; i--) {
    const v = arr[i];
    const pos = --count[v];
    out[pos] = v;
    frames.push({ arr, count: [...count], out: [...out], ai: i, ci: v, oi: pos, line: 3, msg: isVi ? `Đặt A[${i}]=${v} vào output[${pos}] (giữ tính ổn định).` : `Place A[${i}]=${v} at output[${pos}] (stable!).`, ds: `out=[${out.map((x) => (x === "" ? "_" : x)).join(",")}]` });
  }
  frames.push({ arr, count: [...count], out: [...out], ai: -1, ci: -1, done: true, line: 4, msg: isVi ? `Hoàn tất sắp xếp tuyến tính O(n + k)!` : `Linear-time sort O(n + k) complete!`, ds: `sorted=[${out.join(",")}]` });
  return frames;
}

function renderCountingSvg(f, isVi) {
  return [
    svgArray(f.arr, { active: f.ai >= 0 ? [f.ai] : [], yTop: 32, cellH: 34, title: isVi ? "Mảng đầu vào A" : "Input A" }),
    svgArray(f.count, { active: f.ci >= 0 ? [f.ci] : [], yTop: 108, cellH: 34, title: isVi ? "Mảng đếm / Prefix Sum" : "Count / Prefix Sum" }),
    svgArray(f.out.map((x) => (x === "" ? "·" : x)), { active: f.oi >= 0 ? [f.oi] : [], done: f.done ? f.out.map((_, i) => i) : [], yTop: 184, cellH: 34, title: isVi ? "Đầu ra Output" : "Output" }),
  ].join("");
}

function buildRadixSort(presetKey, isVi) {
  let arr = presetKey === "p2" ? [329, 457, 657, 839, 436, 720, 355] : [170, 45, 75, 90, 802, 24, 2, 66];
  const frames = [];
  frames.push({ arr: [...arr], exp: 0, line: 0, msg: isVi ? "Bắt đầu LSD Radix Sort từ hàng đơn vị." : "Start LSD Radix Sort from ones digit.", ds: `[${arr.join(", ")}]` });
  for (let exp = 1; exp <= 100; exp *= 10) {
    arr = [...arr].sort((a, b) => Math.floor(a / exp) % 10 - Math.floor(b / exp) % 10);
    const label = exp === 1 ? (isVi ? "đơn vị (10⁰)" : "ones (10⁰)") : exp === 10 ? (isVi ? "chục (10¹)" : "tens (10¹)") : (isVi ? "trăm (10²)" : "hundreds (10²)");
    frames.push({ arr: [...arr], exp, line: exp === 1 ? 1 : exp === 10 ? 2 : 3, msg: isVi ? `Counting sort ổn định theo chữ số hàng ${label}.` : `Stable counting sort on ${label} digit.`, ds: `[${arr.join(", ")}]` });
  }
  frames.push({ arr: [...arr], exp: 999, done: true, line: 4, msg: isVi ? "Mảng đã được sắp xếp hoàn chỉnh trong O(d·(n+10))!" : "Sorted in O(d·(n+10))!", ds: `[${arr.join(", ")}]` });
  return frames;
}

function renderRadixSvg(f, isVi) {
  const lbl = f.exp === 1 ? "ones" : f.exp === 10 ? "tens" : f.exp === 100 ? "hundreds" : f.done ? "sorted" : "input";
  return svgArray(f.arr, {
    active: f.exp > 0 && !f.done ? f.arr.map((_, i) => i) : [],
    done: f.done ? f.arr.map((_, i) => i) : [],
    yTop: 95,
    cellH: 48,
    title: isVi ? `Lượt chữ số: ${lbl}` : `Digit pass: ${lbl}`,
  });
}

function buildBucketSort(presetKey, isVi) {
  const arr = presetKey === "p2" ? [0.42, 0.32, 0.23, 0.52, 0.25, 0.47, 0.89] : [0.78, 0.17, 0.39, 0.26, 0.72, 0.94, 0.21, 0.12];
  const buckets = [[], [], [], []];
  const frames = [{ arr, buckets: buckets.map((b) => [...b]), active: -1, line: 0, msg: isVi ? "Khởi tạo 4 bucket cho miền [0, 1)." : "Create 4 buckets covering [0, 1).", ds: `n=${arr.length}` }];
  arr.forEach((v, i) => {
    const bi = Math.min(3, Math.floor(v * 4));
    buckets[bi].push(v);
    frames.push({ arr, buckets: buckets.map((b) => [...b]), active: i, bi, line: 1, msg: isVi ? `Đưa ${v} vào bucket B${bi}.` : `Insert ${v} into bucket B${bi}.`, ds: `B${bi}=[${buckets[bi].join(",")}]` });
  });
  buckets.forEach((b) => b.sort((x, y) => x - y));
  frames.push({ arr, buckets: buckets.map((b) => [...b]), active: -1, sorted: true, line: 2, msg: isVi ? "Sắp xếp cục bộ từng bucket (Insertion Sort)." : "Sort each bucket locally (Insertion Sort).", ds: buckets.map((b, i) => `B${i}:[${b.join(",")}]`).join(" ") });
  const merged = buckets.flat();
  frames.push({ arr: merged, buckets: buckets.map((b) => [...b]), active: -1, done: true, line: 3, msg: isVi ? "Nối các bucket lại → mảng đã sắp xếp O(n) kỳ vọng!" : "Concatenate buckets → expected O(n) sort!", ds: `[${merged.join(", ")}]` });
  return frames;
}

function renderBucketSvg(f) {
  const bSvg = f.buckets.map((b, bi) => {
    const x = 55 + bi * 155;
    const isSel = f.bi === bi && !f.sorted && !f.done;
    return `<rect x="${x}" y="82" width="135" height="145" rx="10" fill="#1e293b" stroke="${isSel ? "#f59e0b" : f.sorted || f.done ? "#22c55e" : "#2BC4D6"}" stroke-width="2" />
      <text x="${x + 67}" y="102" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">B${bi}</text>
      ${b.map((v, j) => `<rect x="${x + 15}" y="${116 + j * 28}" width="105" height="22" rx="5" fill="#0f172a" stroke="#475569" />
      <text x="${x + 67}" y="${131 + j * 28}" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">${v}</text>`).join("")}`;
  }).join("");
  return `<text x="350" y="34" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">[${f.arr.join(", ")}]</text>` + bSvg;
}

function buildHeapsort(presetKey, isVi) {
  const a = presetKey === "p2" ? [9, 14, 3, 18, 7, 11, 5] : [4, 10, 3, 5, 1, 8, 6];
  const frames = [];
  const snap = (msg, line, active = [], done = [], pivot = -1) =>
    frames.push({ arr: [...a], active, done, pivot, line, msg, ds: `heap=[${a.join(", ")}]` });
  snap(isVi ? "Mảng ban đầu (chưa là Max-Heap)." : "Initial array (not yet a Max-Heap).", 0);
  const heapify = (n, i, doneIdx) => {
    let largest = i;
    const l = 2 * i + 1, r = 2 * i + 2;
    if (l < n && a[l] > a[largest]) largest = l;
    if (r < n && a[r] > a[largest]) largest = r;
    if (largest !== i) {
      [a[i], a[largest]] = [a[largest], a[i]];
      snap(isVi ? `Heapify: đổi chỗ A[${i}] và A[${largest}].` : `Heapify: swap A[${i}] and A[${largest}].`, 1, [i, largest], doneIdx);
      heapify(n, largest, doneIdx);
    }
  };
  for (let i = Math.floor(a.length / 2) - 1; i >= 0; i--) heapify(a.length, i, []);
  snap(isVi ? "Xây xong Max-Heap (phần tử lớn nhất ở đỉnh A[0])." : "Max-Heap built (max element at A[0]).", 2, [0]);
  const done = [];
  for (let end = a.length - 1; end > 0; end--) {
    [a[0], a[end]] = [a[end], a[0]];
    done.push(end);
    snap(isVi ? `Đưa max=${a[end]} về cuối tại index ${end}.` : `Extract max=${a[end]} to index ${end}.`, 3, [0], [...done], end);
    heapify(end, 0, [...done]);
  }
  done.push(0);
  snap(isVi ? "Hoàn tất Heapsort O(n log n) tại chỗ (in-place)!" : "In-place Heapsort O(n log n) complete!", 4, [], [...done]);
  return frames;
}

function buildQuickselect(presetKey, isVi) {
  const a = presetKey === "p2" ? [17, 5, 22, 9, 13, 2, 19] : [12, 3, 19, 7, 15, 4, 10];
  const k = presetKey === "p2" ? 3 : 4;
  const targetIdx = k - 1;
  const frames = [];
  let lo = 0, hi = a.length - 1;
  frames.push({ arr: [...a], active: [lo, hi], pivot: -1, done: [], line: 0, msg: isVi ? `Tìm phần tử nhỏ thứ k=${k} (chỉ số sau sắp xếp: ${targetIdx}).` : `Find ${k}th smallest element (sorted index ${targetIdx}).`, ds: `lo=${lo}, hi=${hi}, k=${k}` });
  while (lo <= hi) {
    const pv = a[hi];
    let i = lo;
    for (let j = lo; j < hi; j++) {
      if (a[j] <= pv) {
        [a[i], a[j]] = [a[j], a[i]];
        i++;
      }
    }
    [a[i], a[hi]] = [a[hi], a[i]];
    frames.push({ arr: [...a], active: [lo, hi], pivot: i, done: [], line: 1, msg: isVi ? `Phân hoạch quanh pivot=${pv} → chốt tại index ${i}.` : `Partition around pivot=${pv} → fixed at index ${i}.`, ds: `pivotIdx=${i}, targetIdx=${targetIdx}` });
    if (i === targetIdx) {
      frames.push({ arr: [...a], active: [], pivot: -1, done: [i], line: 2, msg: isVi ? `Tìm thấy! Phần tử nhỏ thứ ${k} là ${a[i]}.` : `Found! The ${k}th smallest element is ${a[i]}.`, ds: `result=${a[i]}` });
      break;
    } else if (i < targetIdx) {
      lo = i + 1;
      frames.push({ arr: [...a], active: [lo, hi], pivot: i, done: [], line: 3, msg: isVi ? `${i} < ${targetIdx} → bỏ nửa trái, tìm trong [${lo}..${hi}].` : `${i} < ${targetIdx} → search right [${lo}..${hi}].`, ds: `lo=${lo}, hi=${hi}` });
    } else {
      hi = i - 1;
      frames.push({ arr: [...a], active: [lo, hi], pivot: i, done: [], line: 4, msg: isVi ? `${i} > ${targetIdx} → bỏ nửa phải, tìm trong [${lo}..${hi}].` : `${i} > ${targetIdx} → search left [${lo}..${hi}].`, ds: `lo=${lo}, hi=${hi}` });
    }
  }
  return frames;
}

export function mountPack03Lab(container, simId, lang) {
  switch (simId) {
    case "counting-sort-lab":
      return mountCockpitLab(container, lang, {
        level: "L1", badge: "O(n + k)",
        title: { vi: "Counting Sort (Sắp xếp đếm)", en: "Counting Sort" },
        caption: { vi: "Đếm tần suất, cộng dồn prefix sum và điền ngược để ổn định.", en: "Count frequencies, build prefix sums, and place backward stably." },
        presets: [{ key: "p1", vi: "[2,5,3,0,2,3,0,3]", en: "[2,5,3,0,2,3,0,3]" }, { key: "p2", vi: "[4,1,3,4,2,1,0,3]", en: "[4,1,3,4,2,1,0,3]" }],
        codeHead: "countingSort(A, k)",
        code: [
          "count = array(k+1, 0)",
          "for x in A: count[x]++",
          "for i in 1..k: count[i] += count[i-1]",
          "for i in n-1..0: out[--count[A[i]]] = A[i]",
          "return out",
        ],
        buildFrames: buildCountingSort,
        renderSvg: renderCountingSvg,
      });
    case "radix-sort-lab":
      return mountCockpitLab(container, lang, {
        level: "L2", badge: "O(d·(n+k))",
        title: { vi: "Radix Sort (LSD)", en: "Radix Sort (LSD)" },
        caption: { vi: "Sắp xếp ổn định từng chữ số từ phải sang trái.", en: "Stable digit-by-digit sorting from least to most significant." },
        presets: [{ key: "p1", vi: "8 số", en: "8 numbers" }, { key: "p2", vi: "CLRS demo", en: "CLRS demo" }],
        codeHead: "radixSort(A)",
        code: [
          "for exp in [1, 10, 100]:",
          "  stableSortByDigit(A, exp=1)",
          "  stableSortByDigit(A, exp=10)",
          "  stableSortByDigit(A, exp=100)",
          "return A",
        ],
        buildFrames: buildRadixSort,
        renderSvg: renderRadixSvg,
      });
    case "bucket-sort-lab":
      return mountCockpitLab(container, lang, {
        level: "L2", badge: "O(n) avg",
        title: { vi: "Bucket Sort", en: "Bucket Sort" },
        caption: { vi: "Phân phối đều vào các bucket, sắp xếp từng ô rồi nối lại.", en: "Scatter uniformly into buckets, sort each, then concatenate." },
        presets: [{ key: "p1", vi: "8 số [0,1)", en: "8 values" }, { key: "p2", vi: "7 số [0,1)", en: "7 values" }],
        codeHead: "bucketSort(A)",
        code: [
          "create k empty buckets",
          "for x in A: B[floor(k*x)].push(x)",
          "for b in B: insertionSort(b)",
          "return concat(B)",
        ],
        buildFrames: buildBucketSort,
        renderSvg: renderBucketSvg,
      });
    case "heapsort-lab":
      return mountCockpitLab(container, lang, {
        level: "L2", badge: "O(n log n)",
        title: { vi: "Heapsort (Max-Heap tại chỗ)", en: "Heapsort (In-Place Max-Heap)" },
        caption: { vi: "Dựng Max-Heap rồi liên tục rút đỉnh đưa về cuối mảng.", en: "Build Max-Heap and repeatedly extract max to the end." },
        presets: [{ key: "p1", vi: "Bộ mẫu 1", en: "Sample 1" }, { key: "p2", vi: "Bộ mẫu 2", en: "Sample 2" }],
        codeHead: "heapSort(A)",
        code: [
          "buildMaxHeap(A)",
          "  siftDown(i) if child > parent",
          "for end = n-1 downto 1:",
          "  swap(A[0], A[end]); siftDown(0, end)",
          "return A",
        ],
        buildFrames: buildHeapsort,
        renderSvg: (f) => svgBars(f.arr, { active: f.active, done: f.done, pivot: f.pivot, maxVal: 20 }),
      });
    case "quickselect-lab":
      return mountCockpitLab(container, lang, {
        level: "L2", badge: "O(n) avg",
        title: { vi: "Quickselect (Chọn phần tử thứ k)", en: "Quickselect (k-th Element)" },
        caption: { vi: "Chỉ đệ quy về nửa chứa chỉ số mục tiêu k − 1.", en: "Recurse only into the side containing target index k − 1." },
        presets: [{ key: "p1", vi: "Tìm k=4", en: "Find k=4" }, { key: "p2", vi: "Tìm k=3", en: "Find k=3" }],
        codeHead: "quickselect(A, lo, hi, k)",
        code: [
          "while lo <= hi:",
          "  p = partition(A, lo, hi)",
          "  if p == k-1: return A[p]",
          "  if p < k-1: lo = p + 1",
          "  else: hi = p - 1",
        ],
        buildFrames: buildQuickselect,
        renderSvg: (f) => svgBars(f.arr, { active: f.active, done: f.done, pivot: f.pivot, maxVal: 24 }),
      });
    default:
      return () => {};
  }
}
