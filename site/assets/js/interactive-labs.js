// Work Playbook - Interactive Educational Labs (zero external dependencies)
// Includes: Radix & Two's Complement Converter, Sorting Visualizer, Binary vs Linear Search Lab

(function () {
  "use strict";

  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  // =========================================================================
  // 1. RADIX & TWO'S COMPLEMENT CONVERTER
  // =========================================================================
  function mountRadixLab(root, lang) {
    const isVi = lang === "vi";
    let fromBase = 10;
    let rawInput = "25";

    function parseValue(str, base) {
      const clean = String(str || "").trim().replace(/\s+/g, "").replace(/^0[xXbBoO]/, "");
      if (!clean) return 0;
      const rx = { 2: /^[01]+$/, 8: /^[0-7]+$/, 10: /^[0-9]+$/, 16: /^[0-9a-fA-F]+$/ }[base];
      if (!rx.test(clean)) return null;
      const num = parseInt(clean, base);
      return Number.isFinite(num) ? Math.min(65535, Math.max(0, num)) : null;
    }

    function divSteps(n, base) {
      const digits = "0123456789ABCDEF";
      if (n === 0) return [{ n: 0, q: 0, r: "0" }];
      const out = [];
      let cur = n;
      while (cur > 0) {
        out.push({ n: cur, q: Math.floor(cur / base), r: digits[cur % base] });
        cur = Math.floor(cur / base);
      }
      return out;
    }

    function weightedSumHtml(str, base) {
      const clean = str.toUpperCase();
      const len = clean.length;
      return clean
        .split("")
        .map((ch, i) => {
          const d = parseInt(ch, base);
          const pow = len - 1 - i;
          return `<span>${ch}×${base}<sup>${pow}</sup> (${d * Math.pow(base, pow)})</span>`;
        })
        .join(" + ");
    }

    function render() {
      const parsed = parseValue(rawInput, fromBase);
      const valid = parsed !== null;
      const val = valid ? parsed : 25;
      const bitLen = val <= 255 ? 8 : 16;
      const binRaw = val.toString(2).padStart(bitLen, "0");
      const binNibbles = binRaw.match(/.{1,4}/g) || [binRaw];
      const binGrouped = binNibbles.join(" ");
      const oct = val.toString(8);
      const hex = val.toString(16).toUpperCase();
      const cleanInput = valid ? rawInput.trim().replace(/\s+/g, "").replace(/^0[xXbBoO]/, "").toUpperCase() || "0" : "25";

      const nibbleMapHtml = binNibbles
        .map((nb) => {
          const h = parseInt(nb, 2).toString(16).toUpperCase();
          return `<div class="nib-box"><code>${nb}</code><span>→</span><strong>${h}</strong></div>`;
        })
        .join("");

      const dec2Steps = divSteps(val, 2);
      const dec8Steps = divSteps(val, 8);
      const dec16Steps = divSteps(val, 16);

      const canTwos = val <= 127;
      const pos8 = val.toString(2).padStart(8, "0");
      const inv8 = pos8.split("").map((b) => (b === "0" ? "1" : "0")).join("");
      const neg8 = ((~val + 1) & 0xff).toString(2).padStart(8, "0");
      const weights = [128, 64, 32, 16, 8, 4, 2, 1];
      const bitButtons =
        val <= 255
          ? weights
              .map((w, idx) => {
                const on = pos8[idx] === "1";
                return `<button type="button" class="ilab-bit ${on ? "is-on" : ""}" data-bit-val="${w}">
                  <span class="ilab-bit__d">${on ? "1" : "0"}</span>
                  <span class="ilab-bit__w">${w}</span>
                </button>`;
              })
              .join("")
          : "";

      const baseLabel = { 2: "Nhị phân (Base 2)", 8: "Bát phân (Base 8)", 10: "Thập phân (Base 10)", 16: "Hex (Base 16)" };
      const baseLabelEn = { 2: "Binary (Base 2)", 8: "Octal (Base 8)", 10: "Decimal (Base 10)", 16: "Hex (Base 16)" };

      // Build visual SVG mapping: Binary bits -> 4-bit Hex nibbles & 3-bit Octal groups
      const padded12 = val <= 255 ? val.toString(2).padStart(8, "0") : val.toString(2).padStart(16, "0");
      const nBits = padded12.length;
      const bw = nBits === 8 ? 58 : 34;
      const bgap = nBits === 8 ? 14 : 6;
      const startX = Math.round((780 - (nBits * bw + (nBits - 1) * bgap)) / 2);
      const bitNodes = padded12
        .split("")
        .map((b, i) => {
          const x = startX + i * (bw + bgap);
          const isOn = b === "1";
          const pow = nBits - 1 - i;
          return `
            <rect x="${x}" y="38" width="${bw}" height="46" rx="8" fill="${isOn ? "#2BC4D6" : "#1f2937"}" stroke="${isOn ? "#53d4e3" : "#374151"}" stroke-width="1.5" />
            <text x="${x + bw / 2}" y="68" text-anchor="middle" fill="${isOn ? "#082428" : "#6b7280"}" font-size="${nBits === 8 ? 20 : 15}" font-weight="700">${b}</text>
            <text x="${x + bw / 2}" y="28" text-anchor="middle" fill="#9ca3af" font-size="10">2^${pow}</text>`;
        })
        .join("");

      const hexGroups = nBits / 4;
      const hexSvg = Array.from({ length: hexGroups })
        .map((_, g) => {
          const gx1 = startX + g * 4 * (bw + bgap);
          const gx2 = gx1 + 4 * bw + 3 * bgap;
          const mid = (gx1 + gx2) / 2;
          const slice = padded12.slice(g * 4, g * 4 + 4);
          const hVal = parseInt(slice, 2).toString(16).toUpperCase();
          return `
            <path d="M ${gx1 + 4} 92 L ${gx1 + 4} 102 L ${gx2 - 4} 102 L ${gx2 - 4} 92" fill="none" stroke="#f59e0b" stroke-width="2" />
            <line x1="${mid}" y1="102" x2="${mid}" y2="118" stroke="#f59e0b" stroke-width="2" />
            <rect x="${mid - 32}" y="118" width="64" height="36" rx="8" fill="#78350f" stroke="#f59e0b" stroke-width="1.5" />
            <text x="${mid}" y="142" text-anchor="middle" fill="#fde68a" font-size="16" font-weight="700">${hVal}</text>`;
        })
        .join("");

      const radixSvg = `
        <text x="18" y="18" fill="#9ca3af" font-size="11" font-weight="600">${isVi ? "Sơ đồ ánh xạ trực quan: Bit (Base 2) → Cụm 4 bit → Hex (Base 16)" : "Visual mapping: Bits (Base 2) → 4-bit groups → Hex (Base 16)"}</text>
        ${bitNodes}
        ${hexSvg}
        <text x="390" y="176" text-anchor="middle" fill="#9ca3af" font-size="11">${isVi ? `Giá trị tổng: ${val} (Base 10)  ·  ${oct} (Base 8)  ·  0x${hex} (Base 16)` : `Total: ${val} (Base 10)  ·  ${oct} (Base 8)  ·  0x${hex} (Base 16)`}</text>`;

      root.innerHTML = `
        <div class="lab-stage__head">
          <div>
            <h2 class="lab-stage__title">${isVi ? "Đổi qua lại 4 hệ cơ số (2 ↔ 8 ↔ 10 ↔ 16)" : "Any-Base Radix Converter (2 ↔ 8 ↔ 10 ↔ 16)"}</h2>
            <p class="lab-stage__caption">${
              isVi
                ? "Chọn hệ đầu vào bất kỳ để xem từng bước quy đổi sang cả 3 hệ còn lại và Bù 2."
                : "Choose any source base to see step-by-step conversion to all other bases and two's complement."
            }</p>
          </div>
          <span class="pill is-accent">${isVi ? "Tương tác" : "Interactive"}</span>
        </div>

        <div class="ilab-controls">
          <div class="ilab-presets">
            ${[10, 2, 8, 16]
              .map(
                (b) =>
                  `<button type="button" class="btn ilab-chip ${fromBase === b ? "btn-primary" : ""}" data-from-base="${b}">${
                    isVi ? `Từ hệ ${b}` : `From Base ${b}`
                  }</button>`,
              )
              .join("")}
          </div>
          <label class="ilab-label">
            <span>${(isVi ? baseLabel : baseLabelEn)[fromBase]}</span>
            <input type="text" id="radix-input" class="ilab-input" value="${esc(rawInput)}" placeholder="${fromBase === 16 ? "1A" : fromBase === 2 ? "11001" : "25"}" />
          </label>
          <div class="ilab-presets">
            ${[
              [10, "25"],
              [2, "11001"],
              [8, "31"],
              [16, "19"],
              [16, "FF"],
            ]
              .map(([b, v]) => `<button type="button" class="btn ilab-chip" data-ex-base="${b}" data-ex-val="${v}">${v}<sub>${b}</sub></button>`)
              .join("")}
            <button type="button" class="btn btn-primary ilab-chip" data-radix-anim>${isVi ? "▶ Chạy hoạt ảnh bit" : "▶ Animate bits"}</button>
          </div>
        </div>

        ${!valid ? `<div class="lab-note is-chaos">${isVi ? `Ký tự không hợp lệ cho hệ ${fromBase}. Đang tạm hiển thị giá trị 25.` : `Invalid digits for base ${fromBase}. Showing fallback 25.`}</div>` : ""}

        <div class="lab-svg-box" style="margin-bottom:14px"><svg viewBox="0 0 780 188" width="100%" role="img" aria-label="Radix Bit Mapping Diagram">${radixSvg}</svg></div>

        <div class="ilab-kpi-grid">
          <div class="ilab-kpi"><span class="ilab-kpi__k">${isVi ? "Thập phân (Base 10)" : "Decimal (10)"}</span><code class="ilab-kpi__v">${val}</code></div>
          <div class="ilab-kpi"><span class="ilab-kpi__k">${isVi ? "Nhị phân (Base 2)" : "Binary (2)"}</span><code class="ilab-kpi__v">${esc(binGrouped)}</code></div>
          <div class="ilab-kpi"><span class="ilab-kpi__k">${isVi ? "Bát phân (Base 8)" : "Octal (8)"}</span><code class="ilab-kpi__v">${esc(oct)}</code></div>
          <div class="ilab-kpi"><span class="ilab-kpi__k">Hex (Base 16)</span><code class="ilab-kpi__v">0x${esc(hex)}</code></div>
        </div>

        ${
          fromBase !== 10
            ? `<div class="ilab-panel">
                <h3 class="ilab-h3">${isVi ? `Bước 1 — Đổi từ hệ ${fromBase} sang thập phân (nhân trọng số)` : `Step 1 — Base ${fromBase} → Decimal (weighted sum)`}</h3>
                <div class="ilab-formula">${cleanInput}<sub>${fromBase}</sub> = ${weightedSumHtml(cleanInput, fromBase)} = <strong>${val}<sub>10</sub></strong></div>
              </div>`
            : ""
        }

        <div class="ilab-panel">
          <h3 class="ilab-h3">${isVi ? "Chuyển nhanh Nhị phân ↔ Hex (gom từng cụm 4 bit)" : "Fast Binary ↔ Hex (4-bit nibble grouping)"}</h3>
          <div class="nib-row">${nibbleMapHtml}</div>
          <p class="ilab-hint">${
            isVi
              ? `Nhờ <code>16 = 2⁴</code>, mỗi 4 bit nhị phân ánh xạ đúng 1 ký tự Hex — không cần qua thập phân.`
              : `Because <code>16 = 2⁴</code>, each 4-bit nibble maps directly to one hex digit.`
          }</p>
        </div>

        <div class="ilab-two-col">
          <div class="ilab-panel">
            <h3 class="ilab-h3">${isVi ? "Đổi thập phân → Nhị phân (÷ 2)" : "Decimal → Binary (÷ 2)"}</h3>
            <div class="ilab-table-wrap">
              <table class="ilab-table">
                <thead><tr><th>${isVi ? "Phép chia" : "Div"}</th><th>${isVi ? "Thương" : "Quot"}</th><th>${isVi ? "Dư" : "Rem"}</th></tr></thead>
                <tbody>${dec2Steps.map((s) => `<tr><td><code>${s.n} ÷ 2</code></td><td><code>${s.q}</code></td><td><span class="ilab-rem">${s.r}</span></td></tr>`).join("")}</tbody>
              </table>
            </div>
          </div>
          <div class="ilab-panel">
            <h3 class="ilab-h3">${isVi ? "Đổi thập phân → Bát phân (÷ 8) & Hex (÷ 16)" : "Decimal → Octal (÷ 8) & Hex (÷ 16)"}</h3>
            <div class="ilab-table-wrap">
              <table class="ilab-table">
                <thead><tr><th>÷ 8</th><th>${isVi ? "Dư (Oct)" : "Rem (8)"}</th><th>÷ 16</th><th>${isVi ? "Dư (Hex)" : "Rem (16)"}</th></tr></thead>
                <tbody>${Array.from({ length: Math.max(dec8Steps.length, dec16Steps.length) })
                  .map((_, i) => {
                    const s8 = dec8Steps[i];
                    const s16 = dec16Steps[i];
                    return `<tr>
                      <td>${s8 ? `<code>${s8.n}÷8=${s8.q}</code>` : ""}</td>
                      <td>${s8 ? `<span class="ilab-rem">${s8.r}</span>` : ""}</td>
                      <td>${s16 ? `<code>${s16.n}÷16=${s16.q}</code>` : ""}</td>
                      <td>${s16 ? `<span class="ilab-rem">${s16.r}</span>` : ""}</td>
                    </tr>`;
                  })
                  .join("")}</tbody>
              </table>
            </div>
          </div>
        </div>

        ${
          val <= 255
            ? `<div class="ilab-panel">
                <h3 class="ilab-h3">${isVi ? "Bật / tắt 8 bit trực tiếp" : "Toggle 8 bits directly"}</h3>
                <div class="ilab-bits">${bitButtons}</div>
              </div>`
            : ""
        }

        <div class="ilab-panel">
          <h3 class="ilab-h3">${isVi ? "Số âm Bù 2 (8-bit)" : "Two's Complement Negative (8-bit)"}</h3>
          ${
            canTwos
              ? `<ol class="ilab-twos">
                  <li><span>+${val}:</span> <code>${pos8}</code></li>
                  <li><span>${isVi ? "Đảo bit (Bù 1):" : "Invert (1's comp):"}</span> <code>${inv8}</code></li>
                  <li><span>${isVi ? "Cộng 1 (Bù 2):" : "Add 1 (2's comp):"}</span> <code class="ilab-accent-code">${neg8}</code></li>
                </ol>`
              : `<p class="ilab-muted">${isVi ? "Chọn giá trị 0–127 để xem biểu diễn số âm 8-bit." : "Pick 0–127 to inspect 8-bit signed two's complement."}</p>`
          }
        </div>`;

      root.querySelectorAll("[data-from-base]").forEach((btn) =>
        btn.addEventListener("click", () => {
          const nextBase = Number(btn.dataset.fromBase);
          rawInput = val.toString(nextBase).toUpperCase();
          fromBase = nextBase;
          render();
        }),
      );
      root.querySelectorAll("[data-ex-base]").forEach((btn) =>
        btn.addEventListener("click", () => {
          fromBase = Number(btn.dataset.exBase);
          rawInput = btn.dataset.exVal;
          render();
        }),
      );
      const inp = root.querySelector("#radix-input");
      inp?.addEventListener("change", () => {
        rawInput = inp.value;
        render();
      });
      root.querySelectorAll("[data-bit-val]").forEach((btn) =>
        btn.addEventListener("click", () => {
          const nextVal = val ^ Number(btn.dataset.bitVal);
          rawInput = nextVal.toString(fromBase).toUpperCase();
          render();
        }),
      );
      root.querySelector("[data-radix-anim]")?.addEventListener("click", () => {
        const rects = root.querySelectorAll(".lab-svg-box rect");
        rects.forEach((r) => r.classList.remove("ilab-pulse"));
        rects.forEach((r, idx) => {
          setTimeout(() => {
            r.classList.add("ilab-pulse");
            setTimeout(() => r.classList.remove("ilab-pulse"), 420);
          }, idx * 140);
        });
      });
    }

    render();
    return () => {};
  }

  // =========================================================================
  // 2. SORTING ALGORITHM VISUALIZER (Bubble / Insertion / Selection)
  // =========================================================================
  const SORT_INFO = {
    quick: {
      best: "O(n log n)", avg: "O(n log n)", worst: "O(n²)", space: "O(log n)", stable: false,
      code: [
        "function quickSort(a, lo, hi):",
        "  if lo >= hi: return",
        "  pivot = a[hi]; p = lo",
        "  for j = lo to hi - 1:",
        "    if a[j] < pivot:",
        "      swap(a[p], a[j]); p++",
        "  swap(a[p], a[hi])  // lock pivot",
        "  quickSort(a, lo, p - 1)",
        "  quickSort(a, p + 1, hi)",
      ],
    },
    merge: {
      best: "O(n log n)", avg: "O(n log n)", worst: "O(n log n)", space: "O(n)", stable: true,
      code: [
        "function mergeSort(a, lo, hi):",
        "  if lo >= hi: return",
        "  mid = floor((lo + hi) / 2)",
        "  mergeSort(a, lo, mid)",
        "  mergeSort(a, mid + 1, hi)",
        "  // merge sorted halves L & R",
        "  if L[i] <= R[j]: a[k++] = L[i++]",
        "  else: a[k++] = R[j++]",
        "  copy remaining elements",
      ],
    },
    heap: {
      best: "O(n log n)", avg: "O(n log n)", worst: "O(n log n)", space: "O(1)", stable: false,
      code: [
        "function heapSort(a):",
        "  buildMaxHeap(a)",
        "  for end = n - 1 down to 1:",
        "    swap(a[0], a[end])  // max → end",
        "    heapify(a, end, 0)",
        "  // compare parent with children",
        "  if child > largest: swap()",
      ],
    },
    insertion: {
      best: "O(n)", avg: "O(n²)", worst: "O(n²)", space: "O(1)", stable: true,
      code: [
        "for i = 1 to n - 1:",
        "  j = i",
        "  while j > 0 and a[j - 1] > a[j]:",
        "    swap(a[j - 1], a[j])",
        "    j--",
      ],
    },
    bubble: {
      best: "O(n)", avg: "O(n²)", worst: "O(n²)", space: "O(1)", stable: true,
      code: [
        "for i = 0 to n - 2:",
        "  for j = 0 to n - 2 - i:",
        "    if a[j] > a[j + 1]:",
        "      swap(a[j], a[j + 1])",
      ],
    },
    selection: {
      best: "O(n²)", avg: "O(n²)", worst: "O(n²)", space: "O(1)", stable: false,
      code: [
        "for i = 0 to n - 2:",
        "  minIdx = i",
        "  for j = i + 1 to n - 1:",
        "    if a[j] < a[minIdx]: minIdx = j",
        "  swap(a[i], a[minIdx])",
      ],
    },
  };

  function buildSortFrames(arr, algo, isVi) {
    const a = arr.slice();
    const frames = [];
    let comps = 0;
    let swaps = 0;

    const push = (active = [], swap = [], sorted = [], msg = "", line = 0) => {
      frames.push({ arr: a.slice(), active, swap, sorted: sorted.slice(), comps, swaps, msg, line });
    };

    push([], [], [], isVi ? `Mảng ban đầu (${a.length} phần tử). Nhấn Bước tiếp hoặc Chạy tự động.` : `Initial array (${a.length} items). Press Next or Auto-play.`, 0);

    if (algo === "bubble") {
      const done = [];
      for (let i = 0; i < a.length - 1; i++) {
        for (let j = 0; j < a.length - 1 - i; j++) {
          comps++;
          push([j, j + 1], [], done, isVi ? `So sánh ${a[j]} và ${a[j + 1]}` : `Compare ${a[j]} and ${a[j + 1]}`, 2);
          if (a[j] > a[j + 1]) {
            [a[j], a[j + 1]] = [a[j + 1], a[j]];
            swaps++;
            push([], [j, j + 1], done, isVi ? `Hoán đổi để số lớn nổi sang phải` : `Swap so larger value bubbles right`, 3);
          }
        }
        done.push(a.length - 1 - i);
      }
      done.push(0);
      push([], [], done, isVi ? "Hoàn tất Bubble Sort!" : "Bubble Sort complete!", 0);
    } else if (algo === "selection") {
      const done = [];
      for (let i = 0; i < a.length - 1; i++) {
        let minIdx = i;
        for (let j = i + 1; j < a.length; j++) {
          comps++;
          push([minIdx, j], [], done, isVi ? `Tìm nhỏ nhất: tạm giữ ${a[minIdx]}, đang xét ${a[j]}` : `Find min: current ${a[minIdx]}, checking ${a[j]}`, 3);
          if (a[j] < a[minIdx]) minIdx = j;
        }
        if (minIdx !== i) {
          [a[i], a[minIdx]] = [a[minIdx], a[i]];
          swaps++;
          push([], [i, minIdx], done, isVi ? `Đưa nhỏ nhất ${a[i]} về [${i}]` : `Move min ${a[i]} to [${i}]`, 4);
        }
        done.push(i);
      }
      done.push(a.length - 1);
      push([], [], done, isVi ? "Hoàn tất Selection Sort!" : "Selection Sort complete!", 0);
    } else if (algo === "quick") {
      const done = new Set();
      function qsort(lo, hi) {
        if (lo >= hi) {
          if (lo === hi) done.add(lo);
          return;
        }
        const pivot = a[hi];
        let p = lo;
        push([hi], [], Array.from(done), isVi ? `Chọn pivot = ${pivot} tại [${hi}], phân vùng [${lo}..${hi}]` : `Pick pivot = ${pivot} at [${hi}], partition [${lo}..${hi}]`, 2);
        for (let j = lo; j < hi; j++) {
          comps++;
          push([j, hi], [], Array.from(done), isVi ? `So sánh ${a[j]} với pivot ${pivot}` : `Compare ${a[j]} with pivot ${pivot}`, 4);
          if (a[j] < pivot) {
            if (p !== j) {
              [a[p], a[j]] = [a[j], a[p]];
              swaps++;
              push([hi], [p, j], Array.from(done), isVi ? `Đưa ${a[p]} (< ${pivot}) sang trái ranh giới p=${p}` : `Move ${a[p]} (< ${pivot}) left of boundary p=${p}`, 5);
            }
            p++;
          }
        }
        if (p !== hi) {
          [a[p], a[hi]] = [a[hi], a[p]];
          swaps++;
        }
        done.add(p);
        push([], [p, hi], Array.from(done), isVi ? `Chốt vị trí pivot ${a[p]} tại [${p}]` : `Lock pivot ${a[p]} at [${p}]`, 6);
        qsort(lo, p - 1);
        qsort(p + 1, hi);
      }
      qsort(0, a.length - 1);
      push([], [], a.map((_, k) => k), isVi ? "Hoàn tất Quick Sort (chia để trị)!" : "Quick Sort complete!", 0);
    } else if (algo === "merge") {
      function msort(lo, hi) {
        if (lo >= hi) return;
        const mid = Math.floor((lo + hi) / 2);
        msort(lo, mid);
        msort(mid + 1, hi);
        const left = a.slice(lo, mid + 1);
        const right = a.slice(mid + 1, hi + 1);
        let i = 0, j = 0, k = lo;
        while (i < left.length && j < right.length) {
          comps++;
          const takeLeft = left[i] <= right[j];
          push([lo + i, mid + 1 + j], [], [], isVi ? `Trộn [${lo}..${mid}] & [${mid + 1}..${hi}]: ${left[i]} vs ${right[j]}` : `Merge [${lo}..${mid}] & [${mid + 1}..${hi}]: ${left[i]} vs ${right[j]}`, takeLeft ? 6 : 7);
          a[k] = takeLeft ? left[i++] : right[j++];
          swaps++;
          push([], [k], [], isVi ? `Ghi ${a[k]} vào [${k}]` : `Write ${a[k]} into [${k}]`, takeLeft ? 6 : 7);
          k++;
        }
        while (i < left.length) { a[k] = left[i++]; swaps++; push([], [k], [], isVi ? `Chép phần dư trái ${a[k]} → [${k}]` : `Copy left remainder ${a[k]} → [${k}]`, 8); k++; }
        while (j < right.length) { a[k] = right[j++]; swaps++; push([], [k], [], isVi ? `Chép phần dư phải ${a[k]} → [${k}]` : `Copy right remainder ${a[k]} → [${k}]`, 8); k++; }
      }
      msort(0, a.length - 1);
      push([], [], a.map((_, k) => k), isVi ? "Hoàn tất Merge Sort (ổn định O(n log n))!" : "Merge Sort complete!", 0);
    } else if (algo === "heap") {
      const n = a.length;
      const done = [];
      function heapify(size, i) {
        let largest = i;
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        if (l < size) {
          comps++;
          push([i, l], [], done, isVi ? `Heapify: so sánh cha [${i}]=${a[i]} và con trái [${l}]=${a[l]}` : `Heapify: compare [${i}]=${a[i]} vs left [${l}]=${a[l]}`, 5);
          if (a[l] > a[largest]) largest = l;
        }
        if (r < size) {
          comps++;
          push([largest, r], [], done, isVi ? `Heapify: so sánh max tạm [${largest}]=${a[largest]} và con phải [${r}]=${a[r]}` : `Heapify: compare [${largest}]=${a[largest]} vs right [${r}]=${a[r]}`, 5);
          if (a[r] > a[largest]) largest = r;
        }
        if (largest !== i) {
          [a[i], a[largest]] = [a[largest], a[i]];
          swaps++;
          push([], [i, largest], done, isVi ? `Hoán đổi để giữ Max-Heap` : `Swap to preserve Max-Heap`, 6);
          heapify(size, largest);
        }
      }
      for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(n, i);
      for (let end = n - 1; end > 0; end--) {
        [a[0], a[end]] = [a[end], a[0]];
        swaps++;
        push([], [0, end], done, isVi ? `Đưa max ở đỉnh Heap (${a[end]}) về cuối [${end}]` : `Extract heap max (${a[end]}) to [${end}]`, 3);
        done.push(end);
        heapify(end, 0);
      }
      done.push(0);
      push([], [], done, isVi ? "Hoàn tất Heap Sort!" : "Heap Sort complete!", 0);
    } else {
      const done = [0];
      for (let i = 1; i < a.length; i++) {
        let j = i;
        while (j > 0) {
          comps++;
          push([j - 1, j], [], done, isVi ? `So sánh ${a[j]} với ${a[j - 1]}` : `Compare ${a[j]} with ${a[j - 1]}`, 2);
          if (a[j - 1] > a[j]) {
            [a[j - 1], a[j]] = [a[j], a[j - 1]];
            swaps++;
            push([], [j - 1, j], done, isVi ? `Chèn ${a[j - 1]} lùi sang trái` : `Shift ${a[j - 1]} left`, 3);
            j--;
          } else {
            break;
          }
        }
        done.push(i);
      }
      push([], [], a.map((_, k) => k), isVi ? "Hoàn tất Insertion Sort!" : "Insertion Sort complete!", 0);
    }
    return frames;
  }

  function mountSortingLab(root, lang) {
    const isVi = lang === "vi";
    let algo = "quick";
    let baseArr = [42, 18, 65, 27, 9, 53, 34, 71];
    let frames = buildSortFrames(baseArr, algo, isVi);
    let idx = 0;
    let timer = null;
    let speedMs = 520;

    const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
    const randomArr = () => {
      const out = [];
      while (out.length < 8) {
        const v = 10 + Math.floor(Math.random() * 80);
        if (!out.includes(v)) out.push(v);
      }
      return out;
    };

    function render() {
      const f = frames[idx] || frames[0];
      const info = SORT_INFO[algo];
      const maxVal = Math.max(...f.arr, 1);
      const count = f.arr.length;
      const gap = count > 10 ? 6 : 12;
      const barW = Math.max(18, Math.floor((680 - (count - 1) * gap) / count));
      const startX = Math.round((780 - (count * barW + (count - 1) * gap)) / 2);

      const barsSvg = f.arr
        .map((v, i) => {
          const x = startX + i * (barW + gap);
          const h = Math.round((v / maxVal) * 185) + 18;
          const y = 236 - h;
          let fill = "#2BC4D6";
          if (f.swap.includes(i)) fill = "#ff5e57";
          else if (f.active.includes(i)) fill = "#f59e0b";
          else if (f.sorted.includes(i)) fill = "#22c55e";
          return `
            <rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="8" fill="${fill}" />
            <text x="${x + barW / 2}" y="${y - 8}" text-anchor="middle" fill="#e5e7eb" font-size="${count > 10 ? 11 : 13.5}" font-weight="700">${v}</text>
            <text x="${x + barW / 2}" y="260" text-anchor="middle" fill="#9ca3af" font-size="10.5">[${i}]</text>`;
        })
        .join("");

      const codeHtml = info.code
        .map((line, i) => `<div class="code-line ${i === f.line ? "is-active" : ""}"><span>${i + 1}</span><code>${esc(line)}</code></div>`)
        .join("");

      root.innerHTML = `
        <div class="lab-stage__head">
          <div>
            <h2 class="lab-stage__title">${isVi ? "Trực quan thuật toán Sắp xếp" : "Sorting Algorithm Visualizer"}</h2>
            <p class="lab-stage__caption">${
              isVi
                ? "Vừa xem biểu đồ chạy, vừa thấy dòng code đang thực thi, vừa chỉnh tốc độ và mảng đầu vào để thử các trường hợp biên."
                : "Watch bars animate alongside synchronized pseudocode, speed control, and custom edge-case inputs."
            }</p>
          </div>
          <span class="pill is-accent">${info.avg}</span>
        </div>

        <div class="ilab-controls">
          <div class="ilab-presets">
            ${[
              ["quick", "Quick Sort ★"],
              ["merge", "Merge Sort ★"],
              ["heap", "Heap Sort ★"],
              ["insertion", "Insertion"],
              ["bubble", "Bubble"],
              ["selection", "Selection"],
            ]
              .map(([k, label]) => `<button type="button" class="btn ilab-chip ${algo === k ? "btn-primary" : ""}" data-algo="${k}">${label}</button>`)
              .join("")}
          </div>
          <div class="ilab-presets">
            <button type="button" class="btn ilab-chip" data-preset-arr="random">${isVi ? "Ngẫu nhiên" : "Random"}</button>
            <button type="button" class="btn ilab-chip" data-preset-arr="sorted">${isVi ? "Đã xếp" : "Sorted"}</button>
            <button type="button" class="btn ilab-chip" data-preset-arr="reversed">${isVi ? "Đảo ngược" : "Reversed"}</button>
          </div>
        </div>

        <div class="ilab-cockpit">
          <div class="lab-svg-box">
            <svg viewBox="0 0 780 278" width="100%" role="img" aria-label="Sorting Visualizer">${barsSvg}</svg>
          </div>
          <div class="ilab-code-panel">
            <div class="ilab-code-head">${isVi ? "Mã giả đồng bộ từng bước" : "Synchronized Pseudocode"}</div>
            ${codeHtml}
          </div>
        </div>

        <div class="ilab-legend">
          <span><i class="dot dot-def"></i>${isVi ? "Chưa xếp" : "Unsorted"}</span>
          <span><i class="dot dot-cmp"></i>${isVi ? "So sánh" : "Compare"}</span>
          <span><i class="dot dot-swp"></i>${isVi ? "Hoán đổi / Ghi" : "Swap / Write"}</span>
          <span><i class="dot dot-ok"></i>${isVi ? "Đã cố định" : "Sorted"}</span>
          <span class="ilab-stats">${isVi ? "So sánh:" : "Comps:"} <strong>${f.comps}</strong> · ${isVi ? "Hoán đổi/Ghi:" : "Swaps/Writes:"} <strong>${f.swaps}</strong></span>
        </div>

        <div class="lab-note">
          <strong>${isVi ? `Bước ${idx + 1}/${frames.length}` : `Step ${idx + 1}/${frames.length}`}</strong> — ${esc(f.msg)}
        </div>

        <div class="lab-actions" style="align-items:center">
          <button type="button" class="btn" data-prev>${isVi ? "Bước trước" : "Previous"}</button>
          <button type="button" class="btn btn-primary" data-next>${isVi ? "Bước tiếp" : "Next"}</button>
          <button type="button" class="btn" data-play>${timer ? (isVi ? "Tạm dừng" : "Pause") : isVi ? "Chạy tự động" : "Auto-play"}</button>
          <button type="button" class="btn" data-reset>${isVi ? "Đặt lại" : "Reset"}</button>
          <label class="ilab-speed">
            <span>${isVi ? "Tốc độ" : "Speed"}</span>
            <select id="sort-speed" class="ilab-select">
              <option value="950" ${speedMs === 950 ? "selected" : ""}>0.5x</option>
              <option value="520" ${speedMs === 520 ? "selected" : ""}>1x</option>
              <option value="260" ${speedMs === 260 ? "selected" : ""}>2x</option>
              <option value="120" ${speedMs === 120 ? "selected" : ""}>4x</option>
            </select>
          </label>
          <input type="text" id="sort-custom" class="ilab-input ilab-custom-arr" value="${baseArr.join(",")}" placeholder="42,18,65,27,9" aria-label="Custom array" />
          <button type="button" class="btn ilab-chip" data-apply-arr>${isVi ? "Áp dụng" : "Apply"}</button>
        </div>

        <div class="ilab-panel" style="margin-top:12px;margin-bottom:0">
          <div class="ilab-table-wrap">
            <table class="ilab-table">
              <thead><tr><th>Best</th><th>Average</th><th>Worst</th><th>Space</th><th>Stable</th></tr></thead>
              <tbody>
                <tr>
                  <td><code>${info.best}</code></td>
                  <td><code>${info.avg}</code></td>
                  <td><code>${info.worst}</code></td>
                  <td><code>${info.space}</code></td>
                  <td>${info.stable ? (isVi ? "Có ✓" : "Yes ✓") : (isVi ? "Không" : "No")}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>`;

      root.querySelectorAll("[data-algo]").forEach((b) =>
        b.addEventListener("click", () => { stop(); algo = b.dataset.algo; frames = buildSortFrames(baseArr, algo, isVi); idx = 0; render(); }),
      );
      root.querySelectorAll("[data-preset-arr]").forEach((b) =>
        b.addEventListener("click", () => {
          stop();
          const mode = b.dataset.presetArr;
          if (mode === "random") baseArr = randomArr();
          else if (mode === "sorted") baseArr = [10, 20, 30, 40, 50, 60, 70, 80];
          else baseArr = [80, 70, 60, 50, 40, 30, 20, 10];
          frames = buildSortFrames(baseArr, algo, isVi);
          idx = 0;
          render();
        }),
      );
      root.querySelector("[data-apply-arr]")?.addEventListener("click", () => {
        const raw = root.querySelector("#sort-custom")?.value || "";
        const parsed = raw.split(",").map((x) => Number(x.trim())).filter((n) => Number.isFinite(n) && n > 0 && n <= 999).slice(0, 12);
        if (parsed.length >= 2) {
          stop();
          baseArr = parsed;
          frames = buildSortFrames(baseArr, algo, isVi);
          idx = 0;
          render();
        }
      });
      root.querySelector("#sort-speed")?.addEventListener("change", (e) => {
        speedMs = Number(e.target.value);
        if (timer) {
          stop();
          timer = setInterval(() => {
            if (idx < frames.length - 1) { idx++; render(); } else { stop(); render(); }
          }, speedMs);
        }
      });
      root.querySelector("[data-prev]")?.addEventListener("click", () => { stop(); idx = Math.max(0, idx - 1); render(); });
      root.querySelector("[data-next]")?.addEventListener("click", () => { stop(); idx = Math.min(frames.length - 1, idx + 1); render(); });
      root.querySelector("[data-reset]")?.addEventListener("click", () => { stop(); idx = 0; render(); });
      root.querySelector("[data-play]")?.addEventListener("click", () => {
        if (timer) { stop(); render(); return; }
        if (idx >= frames.length - 1) idx = 0;
        timer = setInterval(() => {
          if (idx < frames.length - 1) { idx++; render(); } else { stop(); render(); }
        }, speedMs);
        render();
      });
    }

    render();
    return stop;
  }

  // =========================================================================
  // 3. BINARY SEARCH vs LINEAR SEARCH LAB
  // =========================================================================
  function mountBinarySearchLab(root, lang) {
    const isVi = lang === "vi";
    const arr = [4, 9, 15, 22, 27, 34, 41, 48, 56, 63, 71, 85];
    let target = 63;
    let idx = 0;
    let timer = null;

    const stop = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };

    function buildFrames(t) {
      const out = [];
      let low = 0;
      let high = arr.length - 1;
      let linSteps = arr.indexOf(t) + 1;
      if (linSteps === 0) linSteps = arr.length;
      out.push({
        low,
        high,
        mid: -1,
        found: -1,
        linSteps,
        msg: isVi
          ? `Tìm ${t} trong mảng đã sắp xếp gồm ${arr.length} phần tử.`
          : `Search for ${t} in a sorted array of ${arr.length} items.`,
      });
      while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        if (arr[mid] === t) {
          out.push({
            low,
            high,
            mid,
            found: mid,
            linSteps,
            msg: isVi
              ? `Trúng đích tại mid=${mid} (giá trị ${arr[mid]})! Binary Search tốn ${out.length} bước, trong khi Linear Search cần ${linSteps} bước.`
              : `Found at mid=${mid} (${arr[mid]})! Binary Search took ${out.length} steps vs ${linSteps} steps for Linear Search.`,
          });
          return out;
        } else if (arr[mid] < t) {
          out.push({
            low,
            high,
            mid,
            found: -1,
            linSteps,
            msg: isVi
              ? `mid=${mid} (${arr[mid]}) < ${t} → loại bỏ toàn bộ nửa trái [${low}..${mid}].`
              : `mid=${mid} (${arr[mid]}) < ${t} → eliminate left half [${low}..${mid}].`,
          });
          low = mid + 1;
        } else {
          out.push({
            low,
            high,
            mid,
            found: -1,
            linSteps,
            msg: isVi
              ? `mid=${mid} (${arr[mid]}) > ${t} → loại bỏ toàn bộ nửa phải [${mid}..${high}].`
              : `mid=${mid} (${arr[mid]}) > ${t} → eliminate right half [${mid}..${high}].`,
          });
          high = mid - 1;
        }
      }
      out.push({
        low,
        high,
        mid: -1,
        found: -1,
        linSteps,
        msg: isVi ? `Không tìm thấy ${t} (Linear Search phải duyệt hết ${arr.length} ô).` : `${t} not found (Linear Search scans all ${arr.length} slots).`,
      });
      return out;
    }

    let frames = buildFrames(target);

    function render() {
      const f = frames[idx];
      const boxes = arr
        .map((v, i) => {
          const w = 52;
          const gap = 8;
          const x = 34 + i * (w + gap);
          const inRange = i >= f.low && i <= f.high;
          let fill = inRange ? "#1e293b" : "#111827";
          let stroke = inRange ? "#2BC4D6" : "#374151";
          let txtColor = inRange ? "#f9fafb" : "#4b5563";
          if (f.found === i) {
            fill = "#14532d";
            stroke = "#22c55e";
            txtColor = "#bbf7d0";
          } else if (f.mid === i) {
            fill = "#78350f";
            stroke = "#f59e0b";
            txtColor = "#fde68a";
          }
          const labels = [];
          if (i === f.low && f.low <= f.high) labels.push("L");
          if (i === f.mid) labels.push("M");
          if (i === f.high && f.low <= f.high) labels.push("H");
          return `
            <rect x="${x}" y="96" width="${w}" height="64" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="2" />
            <text x="${x + w / 2}" y="135" text-anchor="middle" fill="${txtColor}" font-size="16" font-weight="700">${v}</text>
            <text x="${x + w / 2}" y="182" text-anchor="middle" fill="#6b7280" font-size="11">[${i}]</text>
            ${labels.length ? `<text x="${x + w / 2}" y="80" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">${labels.join("/")}</text>` : ""}`;
        })
        .join("");

      root.innerHTML = `
        <div class="lab-stage__head">
          <div>
            <h2 class="lab-stage__title">${isVi ? "So sánh Tìm kiếm Nhị phân vs Tuyến tính" : "Binary Search vs Linear Search"}</h2>
            <p class="lab-stage__caption">${
              isVi
                ? "Mỗi bước Binary Search chặt đôi vùng tìm kiếm (L = low, M = mid, H = high)."
                : "Every step halves the active search interval (L = low, M = mid, H = high)."
            }</p>
          </div>
          <span class="pill is-accent">O(log n) vs O(n)</span>
        </div>

        <div class="ilab-controls">
          <span class="ilab-muted">${isVi ? "Chọn số cần tìm:" : "Target value:"}</span>
          <div class="ilab-presets">
            ${arr
              .map(
                (v) =>
                  `<button type="button" class="btn ilab-chip ${target === v ? "btn-primary" : ""}" data-target="${v}">${v}</button>`,
              )
              .join("")}
          </div>
        </div>

        <div class="lab-svg-box">
          <svg viewBox="0 0 780 220" width="100%" role="img" aria-label="Binary Search Visualizer">${boxes}</svg>
        </div>

        <div class="lab-note">
          <strong>${isVi ? `Bước ${idx + 1}/${frames.length}` : `Step ${idx + 1}/${frames.length}`}</strong><br />
          ${esc(f.msg)}
        </div>

        <div class="lab-actions">
          <button type="button" class="btn" data-prev>${isVi ? "Bước trước" : "Previous"}</button>
          <button type="button" class="btn btn-primary" data-next>${isVi ? "Bước tiếp" : "Next"}</button>
          <button type="button" class="btn" data-play>${timer ? (isVi ? "Tạm dừng" : "Pause") : isVi ? "Chạy tự động" : "Auto-play"}</button>
          <button type="button" class="btn" data-reset>${isVi ? "Đặt lại" : "Reset"}</button>
        </div>`;

      root.querySelectorAll("[data-target]").forEach((b) =>
        b.addEventListener("click", () => {
          stop();
          target = Number(b.dataset.target);
          frames = buildFrames(target);
          idx = 0;
          render();
        }),
      );
      root.querySelector("[data-prev]")?.addEventListener("click", () => {
        stop();
        idx = Math.max(0, idx - 1);
        render();
      });
      root.querySelector("[data-next]")?.addEventListener("click", () => {
        stop();
        idx = Math.min(frames.length - 1, idx + 1);
        render();
      });
      root.querySelector("[data-reset]")?.addEventListener("click", () => {
        stop();
        idx = 0;
        render();
      });
      root.querySelector("[data-play]")?.addEventListener("click", () => {
        if (timer) {
          stop();
          render();
          return;
        }
        if (idx >= frames.length - 1) idx = 0;
        timer = setInterval(() => {
          if (idx < frames.length - 1) {
            idx++;
            render();
          } else {
            stop();
            render();
          }
        }, 700);
        render();
      });
    }

    render();
    return stop;
  }


  // =========================================================================
  // 4. IPv4 SUBNET & CIDR CALCULATOR
  // =========================================================================
  function mountSubnetLab(root, lang) {
    const isVi = lang === "vi";
    let ipStr = "192.168.10.45";
    let prefix = 26;

    const ipToInt = (str) => {
      const parts = str.trim().split(".").map((x) => Number(x));
      if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return null;
      return (((parts[0] << 24) >>> 0) + (parts[1] << 16) + (parts[2] << 8) + parts[3]) >>> 0;
    };
    const intToIp = (num) => [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join(".");
    const intToBinOctets = (num) =>
      [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255]
        .map((n) => n.toString(2).padStart(8, "0"))
        .join("");

    function render() {
      const ipInt = ipToInt(ipStr) ?? ipToInt("192.168.10.45");
      const maskInt = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
      const netInt = (ipInt & maskInt) >>> 0;
      const bcInt = (netInt | (~maskInt >>> 0)) >>> 0;
      const total = Math.pow(2, 32 - prefix);
      const usable = prefix <= 30 ? total - 2 : prefix === 31 ? 2 : 1;
      const firstInt = prefix <= 30 ? (netInt + 1) >>> 0 : netInt;
      const lastInt = prefix <= 30 ? (bcInt - 1) >>> 0 : bcInt;

      const ipBin = intToBinOctets(ipInt);
      const bitSpans = ipBin
        .split("")
        .map((b, i) => {
          const sep = i > 0 && i % 8 === 0 ? '<span class="sub-dot">.</span>' : "";
          const cls = i < prefix ? "sub-net" : "sub-host";
          return `${sep}<span class="${cls}">${b}</span>`;
        })
        .join("");

      root.innerHTML = `
        <div class="lab-stage__head">
          <div>
            <h2 class="lab-stage__title">${isVi ? "Tính nhanh IPv4 Subnet & CIDR" : "IPv4 Subnet & CIDR Calculator"}</h2>
            <p class="lab-stage__caption">${
              isVi
                ? "Kéo thanh trượt prefix (/8 đến /30) để xem phần Network bit (xanh) và Host bit (cam) thay đổi trực tiếp."
                : "Drag the CIDR prefix (/8 to /30) to see network bits (cyan) vs host bits (amber) update live."
            }</p>
          </div>
          <span class="pill is-accent">/${prefix}</span>
        </div>

        <div class="ilab-controls">
          <label class="ilab-label">
            <span>${isVi ? "Địa chỉ IPv4" : "IPv4 Address"}</span>
            <input type="text" id="subnet-ip" class="ilab-input" value="${esc(ipStr)}" placeholder="192.168.10.45" />
          </label>
          <label class="ilab-label ilab-slider-wrap">
            <span>CIDR Prefix: <strong>/${prefix}</strong> (${isVi ? "mask" : "mask"} <code>${intToIp(maskInt)}</code>)</span>
            <input type="range" id="subnet-prefix" min="8" max="30" value="${prefix}" />
          </label>
          <div class="ilab-presets">
            ${[24, 25, 26, 27, 28, 30]
              .map((p) => `<button type="button" class="btn ilab-chip ${prefix === p ? "btn-primary" : ""}" data-cidr="${p}">/${p}</button>`)
              .join("")}
          </div>
        </div>

        <div class="ilab-panel">
          <h3 class="ilab-h3">${isVi ? `Cấu trúc 32 bit (${prefix} bit mạng · ${32 - prefix} bit host)` : `32-bit Split (${prefix} network · ${32 - prefix} host)`}</h3>
          <div class="sub-bits">${bitSpans}</div>
          <div class="ilab-legend" style="margin-bottom:0">
            <span><i class="dot dot-def"></i>${isVi ? "Bit mạng (Network ID)" : "Network bits"}</span>
            <span><i class="dot dot-cmp"></i>${isVi ? "Bit thiết bị (Host ID)" : "Host bits"}</span>
          </div>
        </div>

        <div class="ilab-kpi-grid">
          <div class="ilab-kpi"><span class="ilab-kpi__k">Network ID</span><code class="ilab-kpi__v">${intToIp(netInt)}</code></div>
          <div class="ilab-kpi"><span class="ilab-kpi__k">Broadcast</span><code class="ilab-kpi__v">${intToIp(bcInt)}</code></div>
          <div class="ilab-kpi"><span class="ilab-kpi__k">${isVi ? "Subnet Mask" : "Subnet Mask"}</span><code class="ilab-kpi__v">${intToIp(maskInt)}</code></div>
          <div class="ilab-kpi"><span class="ilab-kpi__k">${isVi ? "IP khả dụng / Tổng" : "Usable / Total"}</span><code class="ilab-kpi__v">${usable.toLocaleString()} / ${total.toLocaleString()}</code></div>
        </div>

        <div class="lab-note">
          <strong>${isVi ? "Dải IP gán cho thiết bị:" : "Usable Host Range:"}</strong>
          <code>${intToIp(firstInt)}</code> → <code>${intToIp(lastInt)}</code><br />
          ${
            isVi
              ? `Công thức: <code>2^(32 - ${prefix}) - 2 = 2^${32 - prefix} - 2 = ${usable.toLocaleString()}</code> thiết bị (trừ 2 địa chỉ Network và Broadcast).`
              : `Formula: <code>2^(32 - ${prefix}) - 2 = ${usable.toLocaleString()}</code> usable hosts (excluding Network & Broadcast).`
          }
        </div>`;

      const ipEl = root.querySelector("#subnet-ip");
      ipEl?.addEventListener("change", () => {
        if (ipToInt(ipEl.value) !== null) {
          ipStr = ipEl.value.trim();
          render();
        }
      });
      const rangeEl = root.querySelector("#subnet-prefix");
      rangeEl?.addEventListener("input", () => {
        prefix = Number(rangeEl.value);
        render();
      });
      root.querySelectorAll("[data-cidr]").forEach((b) =>
        b.addEventListener("click", () => {
          prefix = Number(b.dataset.cidr);
          render();
        }),
      );
    }

    render();
    return () => {};
  }

  // =========================================================================
  // 5. CPU SCHEDULING SIMULATOR (FCFS / SJF / Round Robin)
  // =========================================================================
  function mountCpuSchedulerLab(root, lang) {
    const isVi = lang === "vi";
    const procs = [
      { id: "P1", at: 0, bt: 6, color: "#2BC4D6" },
      { id: "P2", at: 1, bt: 3, color: "#f59e0b" },
      { id: "P3", at: 2, bt: 8, color: "#a78bfa" },
      { id: "P4", at: 3, bt: 2, color: "#22c55e" },
    ];
    let algo = "fcfs";
    let quantum = 2;

    function simulate() {
      const rem = procs.map((p) => ({ ...p, left: p.bt, ct: 0 }));
      const slices = [];
      let t = 0;

      if (algo === "fcfs") {
        rem.sort((a, b) => a.at - b.at);
        for (const p of rem) {
          if (t < p.at) t = p.at;
          slices.push({ id: p.id, start: t, end: t + p.bt, color: p.color });
          t += p.bt;
          p.ct = t;
        }
      } else if (algo === "sjf") {
        let done = 0;
        while (done < rem.length) {
          const ready = rem.filter((p) => p.left > 0 && p.at <= t).sort((a, b) => a.bt - b.bt);
          if (!ready.length) {
            t++;
            continue;
          }
          const p = ready[0];
          slices.push({ id: p.id, start: t, end: t + p.bt, color: p.color });
          t += p.bt;
          p.left = 0;
          p.ct = t;
          done++;
        }
      } else {
        const q = [];
        const added = new Set();
        const enqueueReady = () => {
          rem
            .filter((p) => p.left > 0 && p.at <= t && !added.has(p.id))
            .sort((a, b) => a.at - b.at)
            .forEach((p) => {
              q.push(p);
              added.add(p.id);
            });
        };
        enqueueReady();
        while (rem.some((p) => p.left > 0)) {
          if (!q.length) {
            t++;
            enqueueReady();
            continue;
          }
          const p = q.shift();
          const run = Math.min(quantum, p.left);
          slices.push({ id: p.id, start: t, end: t + run, color: p.color });
          t += run;
          p.left -= run;
          enqueueReady();
          if (p.left > 0) q.push(p);
          else p.ct = t;
        }
      }

      const rows = procs.map((orig) => {
        const f = rem.find((x) => x.id === orig.id);
        const tat = f.ct - orig.at;
        const wt = tat - orig.bt;
        return { ...orig, ct: f.ct, tat, wt };
      });
      const avgWt = rows.reduce((s, r) => s + r.wt, 0) / rows.length;
      const avgTat = rows.reduce((s, r) => s + r.tat, 0) / rows.length;
      return { slices, rows, totalTime: t, avgWt, avgTat };
    }

    function render() {
      const { slices, rows, totalTime, avgWt, avgTat } = simulate();
      const chartW = 700;
      const x0 = 40;
      const scale = chartW / Math.max(totalTime, 1);

      const ganttSvg = slices
        .map((s) => {
          const x = x0 + s.start * scale;
          const w = Math.max((s.end - s.start) * scale - 2, 10);
          return `
            <rect x="${x}" y="44" width="${w}" height="62" rx="8" fill="${s.color}" opacity="0.92" />
            <text x="${x + w / 2}" y="80" text-anchor="middle" fill="#082428" font-size="13" font-weight="700">${s.id}</text>
            <text x="${x}" y="128" text-anchor="middle" fill="#9ca3af" font-size="11">${s.start}</text>`;
        })
        .join("") + `<text x="${x0 + totalTime * scale}" y="128" text-anchor="middle" fill="#e5e7eb" font-size="11" font-weight="700">${totalTime}</text>`;

      root.innerHTML = `
        <div class="lab-stage__head">
          <div>
            <h2 class="lab-stage__title">${isVi ? "Mô phỏng Lập lịch CPU (Gantt)" : "CPU Scheduling Simulator (Gantt)"}</h2>
            <p class="lab-stage__caption">${
              isVi
                ? "So sánh trực tiếp thứ tự chạy và thời gian chờ trung bình giữa FCFS, SJF và Round Robin."
                : "Compare execution order and average waiting time across FCFS, SJF, and Round Robin."
            }</p>
          </div>
          <span class="pill is-accent">OS</span>
        </div>

        <div class="ilab-controls">
          <div class="ilab-presets">
            ${[
              ["fcfs", "FCFS (FIFO)"],
              ["sjf", "SJF (Non-preemptive)"],
              ["rr", "Round Robin"],
            ]
              .map(([k, lbl]) => `<button type="button" class="btn ${algo === k ? "btn-primary" : ""}" data-cpu-algo="${k}">${lbl}</button>`)
              .join("")}
          </div>
          ${
            algo === "rr"
              ? `<label class="ilab-label" style="flex-direction:row;align-items:center;gap:8px">
                  <span>Quantum: <strong>${quantum}</strong></span>
                  <input type="range" id="cpu-q" min="1" max="5" value="${quantum}" />
                </label>`
              : ""
          }
        </div>

        <div class="lab-svg-box">
          <svg viewBox="0 0 780 154" width="100%" role="img" aria-label="CPU Gantt Chart">${ganttSvg}</svg>
        </div>

        <div class="ilab-kpi-grid">
          <div class="ilab-kpi"><span class="ilab-kpi__k">${isVi ? "Chờ trung bình (Avg WT)" : "Avg Waiting Time"}</span><code class="ilab-kpi__v">${avgWt.toFixed(2)}</code></div>
          <div class="ilab-kpi"><span class="ilab-kpi__k">${isVi ? "Hoàn tất TB (Avg TAT)" : "Avg Turnaround"}</span><code class="ilab-kpi__v">${avgTat.toFixed(2)}</code></div>
          <div class="ilab-kpi"><span class="ilab-kpi__k">${isVi ? "Tổng lát cắt (Slices)" : "Context Slices"}</span><code class="ilab-kpi__v">${slices.length}</code></div>
        </div>

        <div class="ilab-panel">
          <div class="ilab-table-wrap">
            <table class="ilab-table">
              <thead>
                <tr>
                  <th>Process</th>
                  <th>Arrival (AT)</th>
                  <th>Burst (BT)</th>
                  <th>Finish (CT)</th>
                  <th>Turnaround (CT−AT)</th>
                  <th>Waiting (TAT−BT)</th>
                </tr>
              </thead>
              <tbody>
                ${rows
                  .map(
                    (r) => `<tr>
                      <td><strong style="color:${r.color}">${r.id}</strong></td>
                      <td>${r.at}</td>
                      <td>${r.bt}</td>
                      <td>${r.ct}</td>
                      <td>${r.tat}</td>
                      <td><strong>${r.wt}</strong></td>
                    </tr>`,
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>`;

      root.querySelectorAll("[data-cpu-algo]").forEach((b) =>
        b.addEventListener("click", () => {
          algo = b.dataset.cpuAlgo;
          render();
        }),
      );
      root.querySelector("#cpu-q")?.addEventListener("input", (e) => {
        quantum = Number(e.target.value);
        render();
      });
    }

    render();
    return () => {};
  }

  // =========================================================================
  // 6. LIVE BREAK-EVEN CHART & SLIDER LAB
  // =========================================================================
  function mountBreakEvenLab(root, lang) {
    const isVi = lang === "vi";
    let fc = 100; // triệu/tháng
    let price = 500; // nghìn/sp
    let vc = 300; // nghìn/sp
    let qty = 650; // sp/tháng

    function render() {
      const margin = Math.max(price - vc, 1);
      const bepUnits = (fc * 1000) / margin;
      const bepRev = (bepUnits * price) / 1000; // triệu
      const maxQ = Math.max(1000, Math.ceil((bepUnits * 1.6) / 100) * 100, qty + 100);
      const maxY = Math.max((maxQ * price) / 1000, fc + (maxQ * vc) / 1000, 100) * 1.08;

      const x0 = 64,
        y0 = 240,
        pw = 676,
        ph = 200;
      const sx = (q) => x0 + (q / maxQ) * pw;
      const sy = (v) => y0 - (v / maxY) * ph;

      const revAtQ = (qty * price) / 1000;
      const costAtQ = fc + (qty * vc) / 1000;
      const profit = revAtQ - costAtQ;
      const bepValid = price > vc;
      const bx = bepValid ? sx(Math.min(bepUnits, maxQ)) : x0;
      const by = bepValid ? sy(Math.min(bepRev, maxY)) : y0;

      const svg = `
        <line x1="${x0}" y1="${y0}" x2="${x0 + pw}" y2="${y0}" stroke="#4b5563" stroke-width="1.5" />
        <line x1="${x0}" y1="${y0 - ph}" x2="${x0}" y2="${y0}" stroke="#4b5563" stroke-width="1.5" />
        <line x1="${x0}" y1="${sy(fc)}" x2="${x0 + pw}" y2="${sy(fc)}" stroke="#6b7280" stroke-dasharray="6 5" stroke-width="1.5" />
        <text x="${x0 + 8}" y="${sy(fc) - 6}" fill="#9ca3af" font-size="11">FC = ${fc}M</text>
        <line x1="${x0}" y1="${sy(fc)}" x2="${x0 + pw}" y2="${sy(fc + (maxQ * vc) / 1000)}" stroke="#ff5e57" stroke-width="2.5" />
        <line x1="${x0}" y1="${sy(0)}" x2="${x0 + pw}" y2="${sy((maxQ * price) / 1000)}" stroke="#22c55e" stroke-width="2.5" />
        <line x1="${sx(qty)}" y1="${y0 - ph}" x2="${sx(qty)}" y2="${y0}" stroke="#2BC4D6" stroke-dasharray="4 4" stroke-width="1.5" />
        ${bepValid && bepUnits <= maxQ ? `<circle cx="${bx}" cy="${by}" r="7" fill="#f59e0b" stroke="#0b0f19" stroke-width="2" /><text x="${bx}" y="${by - 12}" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="700">BEP: ${Math.round(bepUnits)}</text>` : ""}
        <text x="${x0 + pw}" y="${y0 + 18}" text-anchor="end" fill="#9ca3af" font-size="11">${maxQ} ${isVi ? "sp" : "units"}</text>
        <text x="${x0 - 8}" y="${y0 - ph + 8}" text-anchor="end" fill="#9ca3af" font-size="11">${Math.round(maxY)}M</text>`;

      root.innerHTML = `
        <div class="lab-stage__head">
          <div>
            <h2 class="lab-stage__title">${isVi ? "Mô phỏng Điểm hòa vốn trực tiếp (BEP)" : "Interactive Break-Even Chart"}</h2>
            <p class="lab-stage__caption">${
              isVi
                ? "Kéo thanh trượt để thấy đường Doanh thu (xanh) cắt Tổng chi phí (đỏ) ở điểm hòa vốn."
                : "Adjust sliders to see where Revenue (green) crosses Total Cost (red)."
            }</p>
          </div>
          <span class="pill is-accent">${bepValid ? `${Math.ceil(bepUnits)} ${isVi ? "sp" : "units"}` : "—"}</span>
        </div>

        <div class="ilab-two-col" style="margin-bottom:14px">
          <div class="ilab-panel" style="margin-bottom:0">
            <label class="ilab-label" style="margin-bottom:10px">
              <span>${isVi ? "Chi phí cố định (FC):" : "Fixed Cost (FC):"} <strong>${fc}M</strong></span>
              <input type="range" id="bep-fc" min="20" max="300" step="10" value="${fc}" />
            </label>
            <label class="ilab-label">
              <span>${isVi ? "Sản lượng dự kiến (Q):" : "Planned Volume (Q):"} <strong>${qty}</strong></span>
              <input type="range" id="bep-q" min="0" max="1500" step="25" value="${qty}" />
            </label>
          </div>
          <div class="ilab-panel" style="margin-bottom:0">
            <label class="ilab-label" style="margin-bottom:10px">
              <span>${isVi ? "Giá bán đơn vị (P):" : "Unit Price (P):"} <strong>${price}k</strong></span>
              <input type="range" id="bep-p" min="100" max="1000" step="20" value="${price}" />
            </label>
            <label class="ilab-label">
              <span>${isVi ? "Biến phí đơn vị (VC):" : "Variable Cost (VC):"} <strong>${vc}k</strong></span>
              <input type="range" id="bep-vc" min="50" max="900" step="20" value="${vc}" />
            </label>
          </div>
        </div>

        <div class="lab-svg-box">
          <svg viewBox="0 0 780 268" width="100%" role="img" aria-label="Break-Even Chart">${svg}</svg>
        </div>

        <div class="ilab-kpi-grid" style="margin-top:12px">
          <div class="ilab-kpi"><span class="ilab-kpi__k">${isVi ? "Biên đóng góp (P−VC)" : "Unit Margin"}</span><code class="ilab-kpi__v">${price - vc}k</code></div>
          <div class="ilab-kpi"><span class="ilab-kpi__k">${isVi ? "Sản lượng hòa vốn" : "BEP Units"}</span><code class="ilab-kpi__v">${bepValid ? Math.ceil(bepUnits) : "∞"}</code></div>
          <div class="ilab-kpi"><span class="ilab-kpi__k">${isVi ? "Doanh thu hòa vốn" : "BEP Revenue"}</span><code class="ilab-kpi__v">${bepValid ? `${bepRev.toFixed(1)}M` : "∞"}</code></div>
          <div class="ilab-kpi"><span class="ilab-kpi__k">${isVi ? `Lãi/Lỗ ở Q=${qty}` : `Profit @ Q=${qty}`}</span><code class="ilab-kpi__v" style="color:${profit >= 0 ? "#16a34a" : "#dc2626"}">${profit >= 0 ? "+" : ""}${profit.toFixed(1)}M</code></div>
        </div>`;

      root.querySelector("#bep-fc")?.addEventListener("input", (e) => { fc = Number(e.target.value); render(); });
      root.querySelector("#bep-p")?.addEventListener("input", (e) => { price = Number(e.target.value); render(); });
      root.querySelector("#bep-vc")?.addEventListener("input", (e) => { vc = Number(e.target.value); render(); });
      root.querySelector("#bep-q")?.addEventListener("input", (e) => { qty = Number(e.target.value); render(); });
    }

    render();
    return () => {};
  }


  // =========================================================================
  // 7. DSA DATA STRUCTURES VISUALIZER (Stack LIFO / Queue FIFO / BST)
  // =========================================================================
  function mountDsaStructuresLab(root, lang) {
    const isVi = lang === "vi";
    let mode = "stack";
    let stack = [12, 27, 45];
    let queue = [10, 22, 35];
    let bstRoot = null;
    let highlight = null;
    let travTimer = null;
    let note = isVi ? "Chọn cấu trúc và bấm thao tác để xem con trỏ & nút thay đổi trực quan." : "Pick a structure and run operations to visualize pointer and node updates.";

    function bstInsert(node, val) {
      if (!node) return { val, left: null, right: null };
      if (val < node.val) node.left = bstInsert(node.left, val);
      else if (val > node.val) node.right = bstInsert(node.right, val);
      return node;
    }
    [50, 30, 70, 20, 40, 60, 80].forEach((v) => { bstRoot = bstInsert(bstRoot, v); });

    function traverse(node, order, out = []) {
      if (!node) return out;
      if (order === "pre") out.push(node.val);
      traverse(node.left, order, out);
      if (order === "in") out.push(node.val);
      traverse(node.right, order, out);
      if (order === "post") out.push(node.val);
      return out;
    }

    function renderStackSvg() {
      const boxW = 140, boxH = 38, x = 320, baseY = 232;
      const items = stack.map((v, i) => {
        const y = baseY - (i + 1) * (boxH + 6);
        const isTop = i === stack.length - 1;
        return `
          <rect x="${x}" y="${y}" width="${boxW}" height="${boxH}" rx="8" fill="${isTop ? "#2BC4D6" : "#1e293b"}" stroke="${isTop ? "#53d4e3" : "#475569"}" stroke-width="2" />
          <text x="${x + boxW / 2}" y="${y + 25}" text-anchor="middle" fill="${isTop ? "#082428" : "#f8fafc"}" font-size="16" font-weight="700">${v}</text>
          ${isTop ? `<text x="${x - 16}" y="${y + 24}" text-anchor="end" fill="#53d4e3" font-size="12" font-weight="700">TOP →</text>` : ""}`;
      }).join("");
      return `
        <path d="M 308 42 L 308 238 L 472 238 L 472 42" fill="none" stroke="#64748b" stroke-width="2.5" stroke-dasharray="6 4" />
        ${items || `<text x="390" y="150" text-anchor="middle" fill="#6b7280" font-size="13">${isVi ? "Stack rỗng" : "Empty Stack"}</text>`}
        <text x="390" y="262" text-anchor="middle" fill="#9ca3af" font-size="12">LIFO (Last-In, First-Out) · size = ${stack.length}</text>`;
    }

    function renderQueueSvg() {
      const boxW = 78, boxH = 58, gap = 12;
      const totalW = Math.max(queue.length, 1) * (boxW + gap) - gap;
      const sx = Math.round((780 - totalW) / 2);
      const items = queue.map((v, i) => {
        const x = sx + i * (boxW + gap);
        const isFront = i === 0;
        const isRear = i === queue.length - 1;
        return `
          <rect x="${x}" y="102" width="${boxW}" height="${boxH}" rx="10" fill="${isFront ? "#22c55e" : isRear ? "#2BC4D6" : "#1e293b"}" stroke="${isFront ? "#4ade80" : isRear ? "#53d4e3" : "#475569"}" stroke-width="2" />
          <text x="${x + boxW / 2}" y="138" text-anchor="middle" fill="${isFront || isRear ? "#082428" : "#f8fafc"}" font-size="17" font-weight="700">${v}</text>
          ${isFront ? `<text x="${x + boxW / 2}" y="86" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="700">FRONT</text>` : ""}
          ${isRear ? `<text x="${x + boxW / 2}" y="182" text-anchor="middle" fill="#53d4e3" font-size="12" font-weight="700">REAR</text>` : ""}`;
      }).join("");
      return `
        <line x1="90" y1="96" x2="690" y2="96" stroke="#334155" stroke-width="2" />
        <line x1="90" y1="166" x2="690" y2="166" stroke="#334155" stroke-width="2" />
        ${items || `<text x="390" y="136" text-anchor="middle" fill="#6b7280" font-size="13">${isVi ? "Queue rỗng" : "Empty Queue"}</text>`}
        <text x="390" y="230" text-anchor="middle" fill="#9ca3af" font-size="12">FIFO (First-In, First-Out) · size = ${queue.length}</text>`;
    }

    function getBstDepth(n) {
      if (!n) return 0;
      return 1 + Math.max(getBstDepth(n.left), getBstDepth(n.right));
    }

    function renderBstSvg() {
      const edges = [];
      const nodes = [];
      const depth = Math.max(getBstDepth(bstRoot), 1);
      const levelGap = 58;
      const topPad = 38;
      const vbH = Math.max(278, topPad + (depth - 1) * levelGap + 62);
      function walk(n, x, y, dx) {
        if (!n) return;
        const clampedDx = Math.max(dx, 24);
        if (n.left) {
          edges.push(`<line x1="${x}" y1="${y}" x2="${x - clampedDx}" y2="${y + levelGap}" stroke="#475569" stroke-width="2" />`);
          walk(n.left, x - clampedDx, y + levelGap, clampedDx * 0.54);
        }
        if (n.right) {
          edges.push(`<line x1="${x}" y1="${y}" x2="${x + clampedDx}" y2="${y + levelGap}" stroke="#475569" stroke-width="2" />`);
          walk(n.right, x + clampedDx, y + levelGap, clampedDx * 0.54);
        }
        const hi = highlight === n.val;
        const r = depth >= 5 ? 17 : 20;
        nodes.push(`
          <circle cx="${x}" cy="${y}" r="${r}" fill="${hi ? "#f59e0b" : "#1e293b"}" stroke="${hi ? "#fde68a" : "#2BC4D6"}" stroke-width="2" />
          <text x="${x}" y="${y + 5}" text-anchor="middle" fill="${hi ? "#0b0f19" : "#f8fafc"}" font-size="${depth >= 5 ? 11.5 : 13}" font-weight="700">${n.val}</text>`);
      }
      walk(bstRoot, 390, topPad, 178);
      return {
        vbH,
        svg: `${edges.join("")}${nodes.join("")}<text x="390" y="${vbH - 12}" text-anchor="middle" fill="#9ca3af" font-size="11">${isVi ? "Quy tắc BST: nút trái < nút gốc < nút phải" : "BST Rule: left < root < right"}</text>`,
      };
    }

    function render() {
      const bstOut = mode === "bst" ? renderBstSvg() : null;
      const svg = mode === "stack" ? renderStackSvg() : mode === "queue" ? renderQueueSvg() : bstOut.svg;
      const vbH = bstOut ? bstOut.vbH : 278;
      const nextVal = Math.floor(Math.random() * 89) + 10;

      root.innerHTML = `
        <div class="lab-stage__head">
          <div>
            <h2 class="lab-stage__title">${isVi ? "Trực quan Cấu trúc dữ liệu (Stack · Queue · BST)" : "DSA Structures Visualizer (Stack · Queue · BST)"}</h2>
            <p class="lab-stage__caption">${
              isVi
                ? "Tự tay Push/Pop, Enqueue/Dequeue hoặc chèn/duyệt cây nhị phân tìm kiếm (BST) trực tiếp trên sơ đồ SVG."
                : "Directly Push/Pop, Enqueue/Dequeue, or insert and traverse a Binary Search Tree on live SVG."
            }</p>
          </div>
          <span class="pill is-accent">DSA</span>
        </div>

        <div class="ilab-controls">
          <div class="ilab-presets">
            <button type="button" class="btn ${mode === "stack" ? "btn-primary" : ""}" data-dsa-mode="stack">Stack (LIFO)</button>
            <button type="button" class="btn ${mode === "queue" ? "btn-primary" : ""}" data-dsa-mode="queue">Queue (FIFO)</button>
            <button type="button" class="btn ${mode === "bst" ? "btn-primary" : ""}" data-dsa-mode="bst">BST (Tree)</button>
          </div>
          <div class="ilab-presets">
            ${
              mode === "stack"
                ? `<button type="button" class="btn btn-primary" data-push="${nextVal}">Push ${nextVal}</button><button type="button" class="btn" data-pop>Pop</button>`
                : mode === "queue"
                  ? `<button type="button" class="btn btn-primary" data-enq="${nextVal}">Enqueue ${nextVal}</button><button type="button" class="btn" data-deq>Dequeue</button>`
                  : `<button type="button" class="btn btn-primary" data-bst-add="${nextVal}">Insert ${nextVal}</button>
                     <button type="button" class="btn ilab-chip" data-trav="in">In-order</button>
                     <button type="button" class="btn ilab-chip" data-trav="pre">Pre-order</button>
                     <button type="button" class="btn ilab-chip" data-trav="post">Post-order</button>
                     <button type="button" class="btn ilab-chip" data-bst-reset>${isVi ? "Đặt lại cây" : "Reset"}</button>`
            }
          </div>
        </div>

        <div class="lab-svg-box">
          <svg viewBox="0 0 780 ${vbH}" width="100%" role="img" aria-label="DSA Structure Diagram">${svg}</svg>
        </div>

        <div class="lab-note" style="margin-top:12px">${esc(note)}</div>`;

      root.querySelectorAll("[data-dsa-mode]").forEach((b) =>
        b.addEventListener("click", () => {
          if (travTimer) { clearInterval(travTimer); travTimer = null; }
          mode = b.dataset.dsaMode;
          highlight = null;
          render();
        }),
      );
      root.querySelector("[data-push]")?.addEventListener("click", (e) => {
        if (stack.length >= 4) {
          note = isVi ? "Stack minh họa tối đa 4 phần tử để hiển thị gọn trên sơ đồ." : "Demo stack capped at 4 items for clear visual height.";
        } else {
          const v = Number(e.currentTarget.dataset.push);
          stack.push(v);
          note = isVi ? `Push(${v}): đưa ${v} lên đỉnh TOP.` : `Push(${v}): placed ${v} on TOP.`;
        }
        render();
      });
      root.querySelector("[data-pop]")?.addEventListener("click", () => {
        const v = stack.pop();
        note = v !== undefined ? (isVi ? `Pop() → lấy ra ${v} từ đỉnh TOP.` : `Pop() → removed ${v} from TOP.`) : isVi ? "Stack đang rỗng!" : "Stack is empty!";
        render();
      });
      root.querySelector("[data-enq]")?.addEventListener("click", (e) => {
        if (queue.length >= 6) {
          note = isVi ? "Queue minh họa tối đa 6 phần tử." : "Demo queue capped at 6 items.";
        } else {
          const v = Number(e.currentTarget.dataset.enq);
          queue.push(v);
          note = isVi ? `Enqueue(${v}): xếp ${v} vào cuối hàng REAR.` : `Enqueue(${v}): appended ${v} at REAR.`;
        }
        render();
      });
      root.querySelector("[data-deq]")?.addEventListener("click", () => {
        const v = queue.shift();
        note = v !== undefined ? (isVi ? `Dequeue() → phục vụ ${v} ở đầu hàng FRONT.` : `Dequeue() → served ${v} from FRONT.`) : isVi ? "Queue đang rỗng!" : "Queue is empty!";
        render();
      });
      root.querySelector("[data-bst-add]")?.addEventListener("click", (e) => {
        const v = Number(e.currentTarget.dataset.bstAdd);
        bstRoot = bstInsert(bstRoot, v);
        highlight = v;
        note = isVi ? `Insert(${v}): đi trái nếu nhỏ hơn, đi phải nếu lớn hơn.` : `Insert(${v}): go left if smaller, right if larger.`;
        render();
      });
      root.querySelector("[data-bst-reset]")?.addEventListener("click", () => {
        if (travTimer) { clearInterval(travTimer); travTimer = null; }
        bstRoot = null;
        highlight = null;
        [50, 30, 70, 20, 40, 60, 80].forEach((v) => { bstRoot = bstInsert(bstRoot, v); });
        note = isVi ? "Đã đặt lại cây BST cân bằng 7 nút mặc định." : "Reset BST to balanced 7-node starter tree.";
        render();
      });
      root.querySelectorAll("[data-trav]").forEach((b) =>
        b.addEventListener("click", () => {
          if (travTimer) { clearInterval(travTimer); travTimer = null; }
          const ord = b.dataset.trav;
          const seq = traverse(bstRoot, ord);
          let step = 0;
          highlight = seq[0];
          note = `${ord.toUpperCase()}-order (1/${seq.length}): ${seq.slice(0, 1).join(" → ")}`;
          render();
          travTimer = setInterval(() => {
            step++;
            if (step >= seq.length) {
              clearInterval(travTimer);
              travTimer = null;
              highlight = null;
              note = `${ord.toUpperCase()}-order (${isVi ? "hoàn tất" : "done"}): ${seq.join(" → ")}`;
              render();
              return;
            }
            highlight = seq[step];
            note = `${ord.toUpperCase()}-order (${step + 1}/${seq.length}): ${seq.slice(0, step + 1).join(" → ")}`;
            render();
          }, 600);
        }),
      );
    }

    render();
    return () => { if (travTimer) { clearInterval(travTimer); travTimer = null; } };
  }


  // =========================================================================
  // 8. GRAPH ALGORITHMS (BFS / DFS / Dijkstra)
  // =========================================================================
  function mountGraphLab(root, lang) {
    const isVi = lang === "vi";
    const nodes = {
      A: { x: 110, y: 140 },
      B: { x: 255, y: 58 },
      C: { x: 255, y: 222 },
      D: { x: 430, y: 58 },
      E: { x: 430, y: 148 },
      F: { x: 430, y: 234 },
      G: { x: 640, y: 140 },
    };
    const edges = [
      ["A", "B", 4], ["A", "C", 2],
      ["B", "D", 5], ["B", "E", 1],
      ["C", "E", 8], ["C", "F", 3],
      ["E", "D", 2], ["E", "G", 6],
      ["D", "G", 3], ["F", "G", 7],
    ];
    const adj = {};
    Object.keys(nodes).forEach((k) => { adj[k] = []; });
    edges.forEach(([u, v, w]) => { adj[u].push([v, w]); adj[v].push([u, w]); });

    const INFO = {
      bfs: {
        time: "O(V + E)", space: "O(V)", ds: "Queue (FIFO)",
        code: [
          "queue = [start]; visited = {start}",
          "while queue not empty:",
          "  u = queue.shift()  // front",
          "  for (v, w) in adj[u]:",
          "    if v not in visited:",
          "      visited.add(v); queue.push(v)",
        ],
      },
      dfs: {
        time: "O(V + E)", space: "O(V)", ds: "Stack (LIFO)",
        code: [
          "stack = [start]; visited = {}",
          "while stack not empty:",
          "  u = stack.pop()  // top",
          "  if u in visited: continue",
          "  visited.add(u)",
          "  for (v, w) in adj[u]: push(v)",
        ],
      },
      dijkstra: {
        time: "O((V+E) log V)", space: "O(V)", ds: "Min-Heap / Dist[]",
        code: [
          "dist[*] = ∞; dist[start] = 0",
          "while unvisited nodes remain:",
          "  u = argmin(dist[x] for x unvisited)",
          "  mark u visited",
          "  for (v, w) in adj[u]:",
          "    if dist[u] + w < dist[v]: dist[v] = dist[u] + w",
        ],
      },
    };

    let algo = "bfs";
    let startNode = "A";
    let idx = 0;
    let speedMs = 600;
    let timer = null;
    const stop = () => { if (timer) { clearInterval(timer); timer = null; } };

    function buildFrames() {
      const frames = [];
      const snap = (cur, visited, frontier, activeEdge, dist, msg, line) => {
        frames.push({
          cur,
          visited: Array.from(visited),
          frontier: frontier.slice(),
          activeEdge,
          dist: dist ? { ...dist } : null,
          msg,
          line,
        });
      };

      if (algo === "bfs") {
        const q = [startNode];
        const vis = new Set([startNode]);
        snap(startNode, vis, q, null, null, isVi ? `Khởi tạo Queue = [${startNode}]` : `Init queue = [${startNode}]`, 0);
        while (q.length) {
          const u = q.shift();
          snap(u, vis, q, null, null, isVi ? `Lấy đỉnh ${u} ở đầu hàng đợi` : `Dequeue front node ${u}`, 2);
          for (const [v] of adj[u]) {
            if (!vis.has(v)) {
              vis.add(v);
              q.push(v);
              snap(u, vis, q, [u, v], null, isVi ? `Thăm ${v} từ ${u}, thêm vào cuối Queue` : `Discover ${v} from ${u}, enqueue`, 5);
            }
          }
        }
        snap(null, vis, [], null, null, isVi ? `Hoàn tất BFS! Thứ tự duyệt: ${Array.from(vis).join(" → ")}` : `BFS complete: ${Array.from(vis).join(" → ")}`, 0);
      } else if (algo === "dfs") {
        const st = [startNode];
        const vis = new Set();
        snap(startNode, vis, st, null, null, isVi ? `Khởi tạo Stack = [${startNode}]` : `Init stack = [${startNode}]`, 0);
        while (st.length) {
          const u = st.pop();
          if (vis.has(u)) {
            snap(u, vis, st, null, null, isVi ? `${u} đã thăm rồi → bỏ qua` : `${u} already visited → skip`, 3);
            continue;
          }
          vis.add(u);
          snap(u, vis, st, null, null, isVi ? `Pop ${u} từ đỉnh Stack và đánh dấu đã thăm` : `Pop ${u} and mark visited`, 4);
          const nbrs = adj[u].map(([v]) => v).reverse();
          for (const v of nbrs) {
            if (!vis.has(v)) {
              st.push(v);
              snap(u, vis, st, [u, v], null, isVi ? `Đẩy hàng xóm ${v} vào Stack` : `Push neighbor ${v} onto stack`, 5);
            }
          }
        }
        snap(null, vis, [], null, null, isVi ? `Hoàn tất DFS! Thứ tự thăm sâu: ${Array.from(vis).join(" → ")}` : `DFS complete: ${Array.from(vis).join(" → ")}`, 0);
      } else {
        const dist = {};
        Object.keys(nodes).forEach((k) => { dist[k] = Infinity; });
        dist[startNode] = 0;
        const vis = new Set();
        snap(startNode, vis, [], null, dist, isVi ? `Đặt dist[${startNode}] = 0, các đỉnh khác = ∞` : `Set dist[${startNode}] = 0, others = ∞`, 0);
        while (vis.size < Object.keys(nodes).length) {
          let u = null, best = Infinity;
          for (const k of Object.keys(nodes)) {
            if (!vis.has(k) && dist[k] < best) { best = dist[k]; u = k; }
          }
          if (!u) break;
          vis.add(u);
          snap(u, vis, [], null, dist, isVi ? `Chốt đỉnh gần nhất ${u} (dist = ${dist[u]})` : `Lock closest unvisited node ${u} (dist = ${dist[u]})`, 3);
          for (const [v, w] of adj[u]) {
            if (!vis.has(v) && dist[u] + w < dist[v]) {
              const prev = dist[v] === Infinity ? "∞" : dist[v];
              dist[v] = dist[u] + w;
              snap(u, vis, [], [u, v], dist, isVi ? `Cập nhật cạnh ${u}→${v} (+${w}): ${prev} → ${dist[v]}` : `Relax ${u}→${v} (+${w}): ${prev} → ${dist[v]}`, 5);
            }
          }
        }
        snap(null, vis, [], null, dist, isVi ? `Hoàn tất Dijkstra từ ${startNode}! Đã tìm đường ngắn nhất tới mọi đỉnh.` : `Dijkstra complete from ${startNode}!`, 0);
      }
      return frames;
    }

    let frames = buildFrames();

    function render() {
      const f = frames[idx] || frames[0];
      const info = INFO[algo];
      const edgeSvg = edges.map(([u, v, w]) => {
        const a = nodes[u], b = nodes[v];
        const isAct = f.activeEdge && ((f.activeEdge[0] === u && f.activeEdge[1] === v) || (f.activeEdge[0] === v && f.activeEdge[1] === u));
        const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        return `
          <line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${isAct ? "#ff5e57" : "#334155"}" stroke-width="${isAct ? 3.5 : 2}" />
          <rect x="${mx - 11}" y="${my - 10}" width="22" height="18" rx="5" fill="#0f172a" stroke="${isAct ? "#ff5e57" : "#334155"}" stroke-width="1" />
          <text x="${mx}" y="${my + 3}" text-anchor="middle" fill="${isAct ? "#fca5a5" : "#94a3b8"}" font-size="11" font-weight="600">${w}</text>`;
      }).join("");

      const nodeSvg = Object.entries(nodes).map(([k, pos]) => {
        const isCur = f.cur === k;
        const isVis = f.visited.includes(k);
        const fill = isCur ? "#f59e0b" : isVis ? "#14532d" : "#1e293b";
        const stroke = isCur ? "#fde68a" : isVis ? "#22c55e" : "#2BC4D6";
        const txt = isCur ? "#0b0f19" : "#f8fafc";
        const dLabel = f.dist ? (f.dist[k] === Infinity ? "∞" : String(f.dist[k])) : "";
        return `
          <circle cx="${pos.x}" cy="${pos.y}" r="22" fill="${fill}" stroke="${stroke}" stroke-width="2.5" />
          <text x="${pos.x}" y="${pos.y + 6}" text-anchor="middle" fill="${txt}" font-size="15" font-weight="700">${k}</text>
          ${dLabel ? `<text x="${pos.x}" y="${pos.y - 28}" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">d=${dLabel}</text>` : ""}`;
      }).join("");

      const codeHtml = info.code.map((ln, i) => `<div class="code-line ${i === f.line ? "is-active" : ""}"><span>${i + 1}</span><code>${esc(ln)}</code></div>`).join("");

      root.innerHTML = `
        <div class="lab-stage__head">
          <div>
            <h2 class="lab-stage__title">${isVi ? "Thuật toán Đồ thị: BFS · DFS · Dijkstra" : "Graph Algorithms: BFS · DFS · Dijkstra"}</h2>
            <p class="lab-stage__caption">${
              isVi
                ? "Quan sát cách duyệt theo chiều rộng (BFS), chiều sâu (DFS) và tìm đường ngắn nhất có trọng số (Dijkstra) kèm mã giả đồng bộ."
                : "Watch breadth-first (BFS), depth-first (DFS), and shortest-path (Dijkstra) traversals run alongside synced pseudocode."
            }</p>
          </div>
          <span class="pill is-accent">${info.time}</span>
        </div>

        <div class="ilab-controls">
          <div class="ilab-presets">
            <button type="button" class="btn ilab-chip ${algo === "bfs" ? "btn-primary" : ""}" data-g-algo="bfs">BFS (Queue)</button>
            <button type="button" class="btn ilab-chip ${algo === "dfs" ? "btn-primary" : ""}" data-g-algo="dfs">DFS (Stack)</button>
            <button type="button" class="btn ilab-chip ${algo === "dijkstra" ? "btn-primary" : ""}" data-g-algo="dijkstra">Dijkstra ★</button>
          </div>
          <label class="ilab-speed">
            <span>${isVi ? "Đỉnh xuất phát" : "Start"}</span>
            <select id="g-start" class="ilab-select">
              ${Object.keys(nodes).map((k) => `<option value="${k}" ${k === startNode ? "selected" : ""}>${k}</option>`).join("")}
            </select>
          </label>
        </div>

        <div class="ilab-cockpit">
          <div class="lab-svg-box">
            <svg viewBox="0 0 740 278" width="100%" role="img" aria-label="Graph Visualizer">${edgeSvg}${nodeSvg}</svg>
          </div>
          <div class="ilab-code-panel">
            <div class="ilab-code-head">${esc(info.ds)} · ${esc(info.time)}</div>
            ${codeHtml}
          </div>
        </div>

        <div class="lab-note" style="margin-top:12px">
          <strong>${isVi ? `Bước ${idx + 1}/${frames.length}` : `Step ${idx + 1}/${frames.length}`}</strong> — ${esc(f.msg)}
          ${f.frontier.length ? `<br /><span class="ilab-muted">${algo === "bfs" ? "Queue" : "Stack"}: <code>[${f.frontier.join(", ")}]</code></span>` : ""}
        </div>

        <div class="lab-actions" style="align-items:center">
          <button type="button" class="btn" data-prev>${isVi ? "Bước trước" : "Previous"}</button>
          <button type="button" class="btn btn-primary" data-next>${isVi ? "Bước tiếp" : "Next"}</button>
          <button type="button" class="btn" data-play>${timer ? (isVi ? "Tạm dừng" : "Pause") : isVi ? "Chạy tự động" : "Auto-play"}</button>
          <button type="button" class="btn" data-reset>${isVi ? "Đặt lại" : "Reset"}</button>
          <label class="ilab-speed">
            <span>${isVi ? "Tốc độ" : "Speed"}</span>
            <select id="g-speed" class="ilab-select">
              <option value="1050" ${speedMs === 1050 ? "selected" : ""}>0.5x</option>
              <option value="600" ${speedMs === 600 ? "selected" : ""}>1x</option>
              <option value="320" ${speedMs === 320 ? "selected" : ""}>2x</option>
              <option value="160" ${speedMs === 160 ? "selected" : ""}>4x</option>
            </select>
          </label>
        </div>`;

      root.querySelectorAll("[data-g-algo]").forEach((b) =>
        b.addEventListener("click", () => { stop(); algo = b.dataset.gAlgo; frames = buildFrames(); idx = 0; render(); }),
      );
      root.querySelector("#g-start")?.addEventListener("change", (e) => { stop(); startNode = e.target.value; frames = buildFrames(); idx = 0; render(); });
      root.querySelector("#g-speed")?.addEventListener("change", (e) => {
        speedMs = Number(e.target.value);
        if (timer) { stop(); timer = setInterval(() => { if (idx < frames.length - 1) { idx++; render(); } else { stop(); render(); } }, speedMs); }
      });
      root.querySelector("[data-prev]")?.addEventListener("click", () => { stop(); idx = Math.max(0, idx - 1); render(); });
      root.querySelector("[data-next]")?.addEventListener("click", () => { stop(); idx = Math.min(frames.length - 1, idx + 1); render(); });
      root.querySelector("[data-reset]")?.addEventListener("click", () => { stop(); idx = 0; render(); });
      root.querySelector("[data-play]")?.addEventListener("click", () => {
        if (timer) { stop(); render(); return; }
        if (idx >= frames.length - 1) idx = 0;
        timer = setInterval(() => { if (idx < frames.length - 1) { idx++; render(); } else { stop(); render(); } }, speedMs);
        render();
      });
    }

    render();
    return stop;
  }

  // =========================================================================
  // 9. RECURSION CALL STACK VISUALIZER (Factorial / Fibonacci)
  // =========================================================================
  function mountRecursionLab(root, lang) {
    const isVi = lang === "vi";
    let fnName = "factorial";
    let nVal = 4;
    let idx = 0;
    let speedMs = 620;
    let timer = null;
    const stop = () => { if (timer) { clearInterval(timer); timer = null; } };

    const CODE = {
      factorial: [
        "function factorial(n):",
        "  if n <= 1: return 1  // base case",
        "  sub = factorial(n - 1)",
        "  return n * sub",
      ],
      fibonacci: [
        "function fib(n):",
        "  if n <= 1: return n  // base case",
        "  left = fib(n - 1)",
        "  right = fib(n - 2)",
        "  return left + right",
      ],
    };

    function buildFrames() {
      const frames = [];
      const stack = [];
      let calls = 0;
      const snap = (stateTag, msg, line) => frames.push({ stack: stack.map((x) => ({ ...x })), calls, stateTag, msg, line });

      if (fnName === "factorial") {
        function fact(n) {
          calls++;
          stack.push({ label: `fact(${n})`, status: "call", val: "" });
          snap("push", isVi ? `Gọi fact(${n}) → đẩy frame lên Call Stack` : `Call fact(${n}) → push frame`, 0);
          if (n <= 1) {
            stack[stack.length - 1].status = "base";
            stack[stack.length - 1].val = "→ 1";
            snap("base", isVi ? `Chạm điều kiện dừng base case: fact(${n}) = 1` : `Hit base case: fact(${n}) = 1`, 1);
            stack.pop();
            return 1;
          }
          const sub = fact(n - 1);
          const res = n * sub;
          stack[stack.length - 1].status = "ret";
          stack[stack.length - 1].val = `= ${n}×${sub} = ${res}`;
          snap("ret", isVi ? `Quay lui: fact(${n}) trả về ${n} × ${sub} = ${res}` : `Unwind: fact(${n}) returns ${n} × ${sub} = ${res}`, 3);
          stack.pop();
          return res;
        }
        const total = fact(nVal);
        snap("done", isVi ? `Hoàn tất! ${nVal}! = ${total} (tổng ${calls} lời gọi).` : `Done! ${nVal}! = ${total} (${calls} total calls).`, 0);
      } else {
        function fib(n) {
          calls++;
          stack.push({ label: `fib(${n})`, status: "call", val: "" });
          snap("push", isVi ? `Gọi fib(${n}) → đẩy frame lên Stack` : `Call fib(${n}) → push frame`, 0);
          if (n <= 1) {
            stack[stack.length - 1].status = "base";
            stack[stack.length - 1].val = `→ ${n}`;
            snap("base", isVi ? `Base case: fib(${n}) = ${n}` : `Base case: fib(${n}) = ${n}`, 1);
            stack.pop();
            return n;
          }
          const l = fib(n - 1);
          const r = fib(n - 2);
          const res = l + r;
          stack[stack.length - 1].status = "ret";
          stack[stack.length - 1].val = `= ${l}+${r} = ${res}`;
          snap("ret", isVi ? `Quay lui: fib(${n}) trả về ${l} + ${r} = ${res}` : `Unwind: fib(${n}) returns ${l} + ${r} = ${res}`, 4);
          stack.pop();
          return res;
        }
        const total = fib(nVal);
        snap("done", isVi ? `Hoàn tất! fib(${nVal}) = ${total} (tổng ${calls} lời gọi — đệ quy thuần tăng mũ O(2^n)!).` : `Done! fib(${nVal}) = ${total} (${calls} calls — exponential O(2^n)!).`, 0);
      }
      return frames;
    }

    let frames = buildFrames();

    function render() {
      const f = frames[idx] || frames[0];
      const baseY = 240, h = 34, gap = 6, w = 270, x = 230;
      const stackSvg = f.stack.map((fr, i) => {
        const y = baseY - (i + 1) * (h + gap);
        const fill = fr.status === "base" ? "#14532d" : fr.status === "ret" ? "#78350f" : "#1e293b";
        const stroke = fr.status === "base" ? "#22c55e" : fr.status === "ret" ? "#f59e0b" : "#2BC4D6";
        return `
          <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="2" />
          <text x="${x + 14}" y="${y + 22}" fill="#f8fafc" font-size="13.5" font-weight="700">${esc(fr.label)}</text>
          <text x="${x + w - 14}" y="${y + 22}" text-anchor="end" fill="#fde68a" font-size="12" font-weight="600">${esc(fr.val)}</text>`;
      }).join("");

      const codeHtml = CODE[fnName].map((ln, i) => `<div class="code-line ${i === f.line ? "is-active" : ""}"><span>${i + 1}</span><code>${esc(ln)}</code></div>`).join("");

      root.innerHTML = `
        <div class="lab-stage__head">
          <div>
            <h2 class="lab-stage__title">${isVi ? "Trực quan Call Stack Đệ quy" : "Recursion Call Stack Visualizer"}</h2>
            <p class="lab-stage__caption">${
              isVi
                ? "Xem rõ từng hàm xếp chồng lên Call Stack (xanh), chạm điều kiện dừng (xanh lá) và quay lui trả kết quả (vàng)."
                : "Watch recursive frames pile onto the call stack, hit the base case (green), and unwind return values (amber)."
            }</p>
          </div>
          <span class="pill is-accent">${fnName === "factorial" ? "O(n)" : "O(2ⁿ)"}</span>
        </div>

        <div class="ilab-controls">
          <div class="ilab-presets">
            <button type="button" class="btn ilab-chip ${fnName === "factorial" ? "btn-primary" : ""}" data-rec-fn="factorial">factorial(n)</button>
            <button type="button" class="btn ilab-chip ${fnName === "fibonacci" ? "btn-primary" : ""}" data-rec-fn="fibonacci">fibonacci(n)</button>
          </div>
          <label class="ilab-speed">
            <span>n = <strong>${nVal}</strong></span>
            <input type="range" id="rec-n" min="2" max="${fnName === "factorial" ? 6 : 5}" value="${nVal}" />
          </label>
          <span class="ilab-muted">${isVi ? "Tổng lời gọi:" : "Calls:"} <strong>${f.calls}</strong></span>
        </div>

        <div class="ilab-cockpit">
          <div class="lab-svg-box">
            <svg viewBox="0 0 740 276" width="100%" role="img" aria-label="Recursion Call Stack">
              <path d="M 218 28 L 218 248 L 512 248 L 512 28" fill="none" stroke="#475569" stroke-width="2" stroke-dasharray="6 4" />
              ${stackSvg || `<text x="365" y="148" text-anchor="middle" fill="#6b7280" font-size="13">${isVi ? "Call Stack rỗng" : "Call stack empty"}</text>`}
              <text x="365" y="266" text-anchor="middle" fill="#9ca3af" font-size="11">${isVi ? "Đáy Stack → Đỉnh (hàm đang chạy)" : "Bottom → Top (active frame)"}</text>
            </svg>
          </div>
          <div class="ilab-code-panel">
            <div class="ilab-code-head">${esc(fnName)}(${nVal})</div>
            ${codeHtml}
          </div>
        </div>

        <div class="lab-note" style="margin-top:12px">
          <strong>${isVi ? `Bước ${idx + 1}/${frames.length}` : `Step ${idx + 1}/${frames.length}`}</strong> — ${esc(f.msg)}
        </div>

        <div class="lab-actions" style="align-items:center">
          <button type="button" class="btn" data-prev>${isVi ? "Bước trước" : "Previous"}</button>
          <button type="button" class="btn btn-primary" data-next>${isVi ? "Bước tiếp" : "Next"}</button>
          <button type="button" class="btn" data-play>${timer ? (isVi ? "Tạm dừng" : "Pause") : isVi ? "Chạy tự động" : "Auto-play"}</button>
          <button type="button" class="btn" data-reset>${isVi ? "Đặt lại" : "Reset"}</button>
          <label class="ilab-speed">
            <span>${isVi ? "Tốc độ" : "Speed"}</span>
            <select id="rec-speed" class="ilab-select">
              <option value="1050" ${speedMs === 1050 ? "selected" : ""}>0.5x</option>
              <option value="620" ${speedMs === 620 ? "selected" : ""}>1x</option>
              <option value="320" ${speedMs === 320 ? "selected" : ""}>2x</option>
              <option value="160" ${speedMs === 160 ? "selected" : ""}>4x</option>
            </select>
          </label>
        </div>`;

      root.querySelectorAll("[data-rec-fn]").forEach((b) =>
        b.addEventListener("click", () => {
          stop();
          fnName = b.dataset.recFn;
          nVal = Math.min(nVal, fnName === "factorial" ? 6 : 5);
          frames = buildFrames();
          idx = 0;
          render();
        }),
      );
      root.querySelector("#rec-n")?.addEventListener("input", (e) => { stop(); nVal = Number(e.target.value); frames = buildFrames(); idx = 0; render(); });
      root.querySelector("#rec-speed")?.addEventListener("change", (e) => {
        speedMs = Number(e.target.value);
        if (timer) { stop(); timer = setInterval(() => { if (idx < frames.length - 1) { idx++; render(); } else { stop(); render(); } }, speedMs); }
      });
      root.querySelector("[data-prev]")?.addEventListener("click", () => { stop(); idx = Math.max(0, idx - 1); render(); });
      root.querySelector("[data-next]")?.addEventListener("click", () => { stop(); idx = Math.min(frames.length - 1, idx + 1); render(); });
      root.querySelector("[data-reset]")?.addEventListener("click", () => { stop(); idx = 0; render(); });
      root.querySelector("[data-play]")?.addEventListener("click", () => {
        if (timer) { stop(); render(); return; }
        if (idx >= frames.length - 1) idx = 0;
        timer = setInterval(() => { if (idx < frames.length - 1) { idx++; render(); } else { stop(); render(); } }, speedMs);
        render();
      });
    }

    render();
    return stop;
  }


  // =========================================================================
  // 10. HASH TABLE & COLLISION RESOLUTION LAB
  // =========================================================================
  function mountHashTableLab(root, lang) {
    const isVi = lang === "vi";
    let mode = "chaining"; // "chaining" | "probing"
    let size = 7;
    let steps = [];
    let stepIdx = 0;
    let speed = 1;
    let timer = null;
    let customVal = "15, 22, 8, 29, 4, 11, 18";

    const codeChain = [
      "function insert(key):",
      "  idx = key % m",
      "  if bucket[idx] is empty:",
      "    bucket[idx] = [key]",
      "  else:  // Collision!",
      "    bucket[idx].append(key)",
    ];
    const codeProbe = [
      "function insert(key):",
      "  idx = key % m",
      "  while table[idx] != EMPTY:",
      "    collisions++",
      "    idx = (idx + 1) % m",
      "  table[idx] = key",
    ];

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function parseKeys(str) {
      return String(str || "")
        .split(/[\s,;]+/)
        .map((x) => parseInt(x, 10))
        .filter((x) => Number.isFinite(x) && x >= 0 && x <= 999)
        .slice(0, size * 2);
    }

    function buildTrace() {
      const keys = parseKeys(customVal);
      const out = [];
      let collisions = 0;

      if (mode === "chaining") {
        const buckets = Array.from({ length: size }, () => []);
        const snap = () => buckets.map((b) => b.slice());
        out.push({
          buckets: snap(),
          activeIdx: -1,
          key: null,
          line: 0,
          collisions: 0,
          inserted: 0,
          isCollision: false,
          msg: isVi ? "Bảng băm rỗng. Sẵn sàng chèn khóa." : "Empty hash table. Ready to insert keys.",
        });
        keys.forEach((k, i) => {
          const idx = k % size;
          out.push({
            buckets: snap(),
            activeIdx: idx,
            key: k,
            line: 1,
            collisions,
            inserted: i,
            isCollision: false,
            msg: isVi ? `Băm h(${k}) = ${k} mod ${size} = ${idx}` : `Hash h(${k}) = ${k} mod ${size} = ${idx}`,
          });
          if (buckets[idx].length === 0) {
            buckets[idx].push(k);
            out.push({
              buckets: snap(),
              activeIdx: idx,
              key: k,
              line: 3,
              collisions,
              inserted: i + 1,
              isCollision: false,
              msg: isVi ? `Ô [${idx}] trống → đặt ${k} vào ô [${idx}]` : `Bucket [${idx}] empty → store ${k}`,
            });
          } else {
            collisions++;
            buckets[idx].push(k);
            out.push({
              buckets: snap(),
              activeIdx: idx,
              key: k,
              line: 5,
              collisions,
              inserted: i + 1,
              isCollision: true,
              msg: isVi
                ? `Đụng độ tại ô [${idx}]! Nối ${k} vào danh sách liên kết`
                : `Collision at [${idx}]! Append ${k} to chain`,
            });
          }
        });
      } else {
        const table = Array(size).fill(null);
        const snap = () => table.slice();
        out.push({
          table: snap(),
          activeIdx: -1,
          probeIdx: -1,
          key: null,
          line: 0,
          collisions: 0,
          inserted: 0,
          isCollision: false,
          msg: isVi ? "Bảng băm rỗng (Linear Probing)." : "Empty table (Linear Probing).",
        });
        let inserted = 0;
        keys.forEach((k) => {
          let idx = k % size;
          const start = idx;
          out.push({
            table: snap(),
            activeIdx: idx,
            probeIdx: -1,
            key: k,
            line: 1,
            collisions,
            inserted,
            isCollision: false,
            msg: isVi ? `Băm h(${k}) = ${k} mod ${size} = ${idx}` : `Hash h(${k}) = ${k} mod ${size} = ${idx}`,
          });
          let probes = 0;
          while (table[idx] !== null && probes < size) {
            collisions++;
            out.push({
              table: snap(),
              activeIdx: start,
              probeIdx: idx,
              key: k,
              line: 3,
              collisions,
              inserted,
              isCollision: true,
              msg: isVi
                ? `Ô [${idx}] đã có ${table[idx]} → đụng độ, dò sang [${(idx + 1) % size}]`
                : `Slot [${idx}] occupied by ${table[idx]} → probe [${(idx + 1) % size}]`,
            });
            idx = (idx + 1) % size;
            probes++;
          }
          if (probes >= size) {
            out.push({
              table: snap(),
              activeIdx: -1,
              probeIdx: -1,
              key: k,
              line: 5,
              collisions,
              inserted,
              isCollision: true,
              msg: isVi ? `Bảng đầy, không thể chèn ${k}` : `Table full, cannot insert ${k}`,
            });
          } else {
            table[idx] = k;
            inserted++;
            out.push({
              table: snap(),
              activeIdx: idx,
              probeIdx: -1,
              key: k,
              line: 5,
              collisions,
              inserted,
              isCollision: false,
              msg: isVi ? `Đặt ${k} vào ô trống [${idx}]` : `Placed ${k} into empty slot [${idx}]`,
            });
          }
        });
      }
      steps = out;
      stepIdx = 0;
    }

    function renderSvg(st) {
      const rowH = 44;
      const svgH = Math.max(240, size * rowH + 40);
      if (mode === "chaining") {
        const rows = st.buckets
          .map((b, i) => {
            const y = 20 + i * rowH;
            const isAct = i === st.activeIdx;
            const stroke = isAct ? (st.isCollision ? "#ef4444" : "#53d4e3") : "#334155";
            const fill = isAct ? (st.isCollision ? "rgba(239,68,68,0.18)" : "rgba(43,196,214,0.18)") : "rgba(15,23,42,0.55)";
            let nodes = "";
            b.forEach((v, j) => {
              const nx = 140 + j * 88;
              const isNew = isAct && j === b.length - 1 && v === st.key;
              const nStroke = isNew ? (st.isCollision ? "#f59e0b" : "#22c55e") : "#53d4e3";
              nodes += `<line x1="${nx - 26}" y1="${y + 18}" x2="${nx}" y2="${y + 18}" stroke="#64748b" stroke-width="2" />
                <polygon points="${nx - 6},${y + 13} ${nx},${y + 18} ${nx - 6},${y + 23}" fill="#64748b" />
                <rect x="${nx}" y="${y + 2}" width="62" height="32" rx="8" fill="rgba(15,23,42,0.85)" stroke="${nStroke}" stroke-width="2" />
                <text x="${nx + 31}" y="${y + 23}" text-anchor="middle" fill="#e2e8f0" font-size="13" font-weight="700">${v}</text>`;
            });
            const endX = 140 + b.length * 88;
            return `<g>
              <rect x="24" y="${y + 2}" width="88" height="32" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="2" />
              <text x="68" y="${y + 23}" text-anchor="middle" fill="#94a3b8" font-size="12" font-weight="700">[${i}]</text>
              ${nodes}
              ${b.length === 0 ? `<text x="136" y="${y + 23}" fill="#475569" font-size="12" font-family="monospace">null</text>` : `<text x="${endX}" y="${y + 23}" fill="#475569" font-size="11" font-family="monospace">→ null</text>`}
            </g>`;
          })
          .join("");
        return `<svg viewBox="0 0 660 ${svgH}" width="100%" style="max-height:420px;background:#0a0f17;border-radius:12px;border:1px solid var(--border);">${rows}</svg>`;
      } else {
        const rows = st.table
          .map((v, i) => {
            const y = 20 + i * rowH;
            const isAct = i === st.activeIdx;
            const isPrb = i === st.probeIdx;
            const stroke = isPrb ? "#ef4444" : isAct ? "#53d4e3" : v !== null ? "#22c55e" : "#334155";
            const fill = isPrb
              ? "rgba(239,68,68,0.22)"
              : isAct
              ? "rgba(43,196,214,0.22)"
              : v !== null
              ? "rgba(34,197,94,0.12)"
              : "rgba(15,23,42,0.55)";
            return `<g>
              <rect x="110" y="${y + 2}" width="420" height="34" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="2" />
              <text x="72" y="${y + 24}" text-anchor="middle" fill="#94a3b8" font-size="13" font-weight="700">[${i}]</text>
              <text x="320" y="${y + 24}" text-anchor="middle" fill="${v !== null ? "#e2e8f0" : "#475569"}" font-size="14" font-weight="700" font-family="monospace">${v !== null ? v : "EMPTY"}</text>
              ${isPrb ? `<text x="550" y="${y + 24}" fill="#f87171" font-size="12" font-weight="700">← đụng độ!</text>` : isAct && v !== null ? `<text x="550" y="${y + 24}" fill="#53d4e3" font-size="12" font-weight="700">← h(k)</text>` : ""}
            </g>`;
          })
          .join("");
        return `<svg viewBox="0 0 660 ${svgH}" width="100%" style="max-height:420px;background:#0a0f17;border-radius:12px;border:1px solid var(--border);">${rows}</svg>`;
      }
    }

    function render() {
      const st = steps[Math.min(stepIdx, steps.length - 1)] || steps[0];
      const code = mode === "chaining" ? codeChain : codeProbe;
      const lf = (st.inserted / size).toFixed(2);
      root.innerHTML = `
        <div class="lab-stage__head">
          <div>
            <h2 class="lab-stage__title">${isVi ? "Bảng băm & Xử lý đụng độ (Hash Table)" : "Hash Table & Collision Resolution"}</h2>
            <p class="lab-stage__caption">${isVi ? "Quan sát hàm băm h(k) = k mod m và cách xử lý khi hai khóa rơi cùng một ô." : "Visualize h(k) = k mod m and collision resolution with Chaining vs Linear Probing."}</p>
          </div>
          <span class="pill is-accent">DSA</span>
        </div>
        <div class="ilab-controls">
          <button type="button" class="btn ${mode === "chaining" ? "btn-primary" : ""}" data-ht-mode="chaining">Chaining</button>
          <button type="button" class="btn ${mode === "probing" ? "btn-primary" : ""}" data-ht-mode="probing">Linear Probing</button>
          <label class="ilab-label" style="margin:0;">m =
            <select class="ilab-select" data-ht-size>
              ${[7, 10, 11].map((m) => `<option value="${m}" ${m === size ? "selected" : ""}>${m}</option>`).join("")}
            </select>
          </label>
          <input type="text" class="ilab-input ilab-custom-arr" data-ht-keys value="${esc(customVal)}" placeholder="15, 22, 8, 29..." />
          <button type="button" class="btn" data-ht-apply>${isVi ? "Áp dụng" : "Apply"}</button>
        </div>
        <div class="ilab-kpi-grid" style="margin-bottom:12px;">
          <div class="ilab-kpi"><span>${isVi ? "Phần tử (n)" : "Keys (n)"}</span><strong>${st.inserted}</strong></div>
          <div class="ilab-kpi"><span>${isVi ? "Kích thước (m)" : "Buckets (m)"}</span><strong>${size}</strong></div>
          <div class="ilab-kpi"><span>${isVi ? "Hệ số tải (α)" : "Load Factor (α)"}</span><strong>${lf}</strong></div>
          <div class="ilab-kpi"><span>${isVi ? "Lần đụng độ" : "Collisions"}</span><strong style="color:${st.collisions > 0 ? "#f59e0b" : "inherit"}">${st.collisions}</strong></div>
        </div>
        <div class="ilab-cockpit">
          <div>
            ${renderSvg(st)}
            <div class="lab-note ${st.isCollision ? "is-chaos" : ""}" style="margin-top:10px;">
              <strong>${isVi ? "Bước" : "Step"} ${stepIdx + 1}/${steps.length}:</strong> ${esc(st.msg)}
            </div>
          </div>
          <div class="ilab-code-panel">
            <div class="ilab-code-head">${isVi ? "Mã giả đồng bộ" : "Synchronized Pseudocode"}</div>
            ${code
              .map((ln, i) => `<div class="code-line ${i === st.line ? "is-active" : ""}"><span>${i + 1}</span><code>${esc(ln)}</code></div>`)
              .join("")}
          </div>
        </div>
        <div class="lab-actions" style="margin-top:12px;">
          <button type="button" class="btn" data-ht-prev>${isVi ? "Bước trước" : "Prev"}</button>
          <button type="button" class="btn btn-primary" data-ht-next>${isVi ? "Bước tiếp" : "Next"}</button>
          <button type="button" class="btn" data-ht-play>${timer ? (isVi ? "Tạm dừng" : "Pause") : (isVi ? "Chạy tự động" : "Auto-play")}</button>
          <button type="button" class="btn" data-ht-reset>${isVi ? "Đặt lại" : "Reset"}</button>
          <div class="ilab-speed">
            ${[0.5, 1, 2, 4].map((sp) => `<button type="button" class="btn ${speed === sp ? "btn-primary" : ""}" data-ht-spd="${sp}">${sp}x</button>`).join("")}
          </div>
        </div>
        <div class="ilab-table-wrap" style="margin-top:14px;">
          <table class="ilab-table">
            <thead><tr><th>${isVi ? "Thao tác" : "Operation"}</th><th>${isVi ? "Trung bình" : "Average"}</th><th>${isVi ? "Xấu nhất" : "Worst"}</th><th>${isVi ? "Ghi chú" : "Note"}</th></tr></thead>
            <tbody>
              <tr><td>Search / Insert / Delete</td><td><code>O(1)</code></td><td><code>O(n)</code></td><td>${isVi ? "Xấu nhất xảy ra khi mọi khóa đụng độ cùng ô" : "Worst case when all keys collide"}</td></tr>
            </tbody>
          </table>
        </div>`;

      root.querySelectorAll("[data-ht-mode]").forEach((b) =>
        b.addEventListener("click", () => {
          stop();
          mode = b.dataset.htMode;
          buildTrace();
          render();
        }),
      );
      root.querySelector("[data-ht-size]")?.addEventListener("change", (e) => {
        stop();
        size = Number(e.target.value) || 7;
        buildTrace();
        render();
      });
      root.querySelector("[data-ht-apply]")?.addEventListener("click", () => {
        stop();
        customVal = root.querySelector("[data-ht-keys]")?.value || customVal;
        buildTrace();
        render();
      });
      root.querySelector("[data-ht-prev]")?.addEventListener("click", () => {
        stop();
        stepIdx = Math.max(0, stepIdx - 1);
        render();
      });
      root.querySelector("[data-ht-next]")?.addEventListener("click", () => {
        stop();
        stepIdx = Math.min(steps.length - 1, stepIdx + 1);
        render();
      });
      root.querySelector("[data-ht-reset]")?.addEventListener("click", () => {
        stop();
        stepIdx = 0;
        render();
      });
      root.querySelector("[data-ht-play]")?.addEventListener("click", () => {
        if (timer) {
          stop();
          render();
          return;
        }
        if (stepIdx >= steps.length - 1) stepIdx = 0;
        timer = setInterval(() => {
          if (stepIdx >= steps.length - 1) {
            stop();
            render();
            return;
          }
          stepIdx++;
          render();
        }, Math.round(900 / speed));
        render();
      });
      root.querySelectorAll("[data-ht-spd]").forEach((b) =>
        b.addEventListener("click", () => {
          speed = Number(b.dataset.htSpd) || 1;
          if (timer) {
            stop();
            timer = setInterval(() => {
              if (stepIdx >= steps.length - 1) {
                stop();
                render();
                return;
              }
              stepIdx++;
              render();
            }, Math.round(900 / speed));
          }
          render();
        }),
      );
    }

    buildTrace();
    render();
    return stop;
  }

  // =========================================================================
  // 11. LINKED LIST & POINTERS LAB
  // =========================================================================
  function mountLinkedListLab(root, lang) {
    const isVi = lang === "vi";
    let list = [10, 24, 38, 52];
    let steps = [];
    let stepIdx = 0;
    let speed = 1;
    let timer = null;
    let code = [
      "// Linked List ready",
      "prev = null, curr = head",
      "while curr != null:",
      "  next = curr.next",
      "  curr.next = prev",
      "  prev = curr; curr = next",
      "head = prev",
    ];

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function setIdleTrace(msg) {
      steps = [{ arr: list.slice(), head: 0, curr: -1, prev: -1, next: -1, reversed: false, line: 0, msg }];
      stepIdx = 0;
    }

    function runReverseTrace() {
      stop();
      code = [
        "function reverse(head):",
        "  prev = null, curr = head",
        "  while curr != null:",
        "    next = curr.next",
        "    curr.next = prev",
        "    prev = curr; curr = next",
        "  return prev",
      ];
      const out = [];
      const arr = list.slice();
      out.push({
        arr: arr.slice(),
        prev: -1,
        curr: 0,
        next: -1,
        reversedCount: 0,
        line: 1,
        msg: isVi ? "Khởi tạo prev = null, curr = head" : "Init prev = null, curr = head",
      });
      for (let i = 0; i < arr.length; i++) {
        out.push({
          arr: arr.slice(),
          prev: i - 1,
          curr: i,
          next: i + 1 < arr.length ? i + 1 : -1,
          reversedCount: i,
          line: 3,
          msg: isVi ? `Lưu next = nút [${arr[i + 1] ?? "null"}]` : `Save next = [${arr[i + 1] ?? "null"}]`,
        });
        out.push({
          arr: arr.slice(),
          prev: i - 1,
          curr: i,
          next: i + 1 < arr.length ? i + 1 : -1,
          reversedCount: i + 1,
          line: 4,
          msg: isVi
            ? `Đảo mũi tên: (${arr[i]}).next → ${i > 0 ? arr[i - 1] : "null"}`
            : `Reverse pointer: (${arr[i]}).next → ${i > 0 ? arr[i - 1] : "null"}`,
        });
        out.push({
          arr: arr.slice(),
          prev: i,
          curr: i + 1 < arr.length ? i + 1 : -1,
          next: -1,
          reversedCount: i + 1,
          line: 5,
          msg: isVi ? `Dịch prev sang ${arr[i]}, curr sang ${arr[i + 1] ?? "null"}` : `Move prev=${arr[i]}, curr=${arr[i + 1] ?? "null"}`,
        });
      }
      list.reverse();
      out.push({
        arr: list.slice(),
        prev: 0,
        curr: -1,
        next: -1,
        reversedCount: list.length,
        line: 6,
        msg: isVi ? "Hoàn tất đảo ngược danh sách liên kết!" : "List reversal complete!",
      });
      steps = out;
      stepIdx = 0;
      render();
    }

    function runInsertHead(val) {
      stop();
      code = [
        `function insertHead(${val}):`,
        `  node = new Node(${val})`,
        "  node.next = head",
        "  head = node",
      ];
      const before = list.slice();
      list.unshift(val);
      steps = [
        { arr: before, prev: -1, curr: 0, next: -1, line: 1, msg: isVi ? `Tạo nút mới (${val})` : `Create new node (${val})` },
        { arr: list.slice(), prev: -1, curr: 0, next: 1, line: 2, msg: isVi ? `Trỏ (${val}).next → head cũ (${before[0] ?? "null"})` : `Point (${val}).next → old head` },
        { arr: list.slice(), prev: -1, curr: 0, next: -1, line: 3, msg: isVi ? `Cập nhật head = (${val}) — O(1)` : `Update head = (${val}) — O(1)` },
      ];
      stepIdx = 0;
      render();
    }

    function runInsertTail(val) {
      stop();
      code = [
        `function insertTail(${val}):`,
        "  curr = head",
        "  while curr.next != null:",
        "    curr = curr.next",
        `  curr.next = new Node(${val})`,
      ];
      const out = [];
      for (let i = 0; i < list.length; i++) {
        out.push({
          arr: list.slice(),
          prev: -1,
          curr: i,
          next: -1,
          line: i === 0 ? 1 : 3,
          msg: isVi ? `Duyệt đến nút (${list[i]})` : `Traverse to (${list[i]})`,
        });
      }
      list.push(val);
      out.push({
        arr: list.slice(),
        prev: list.length - 2,
        curr: list.length - 1,
        next: -1,
        line: 4,
        msg: isVi ? `Gắn nút mới (${val}) vào cuối danh sách!` : `Attach new node (${val}) at tail!`,
      });
      steps = out;
      stepIdx = 0;
      render();
    }

    function runDeleteVal(val) {
      stop();
      code = [
        `function delete(${val}):`,
        "  curr = head, prev = null",
        `  while curr != null and curr.val != ${val}:`,
        "    prev = curr; curr = curr.next",
        "  if curr != null: prev.next = curr.next",
      ];
      const idx = list.indexOf(val);
      const out = [];
      const maxCheck = idx === -1 ? list.length : idx + 1;
      for (let i = 0; i < maxCheck; i++) {
        out.push({
          arr: list.slice(),
          prev: i - 1,
          curr: i,
          next: -1,
          line: 2,
          msg: isVi ? `Kiểm tra (${list[i]}) == ${val}? ${list[i] === val ? "KHỚP" : "Không"}` : `Check (${list[i]}) == ${val}?`,
        });
      }
      if (idx === -1) {
        out.push({
          arr: list.slice(),
          prev: -1,
          curr: -1,
          next: -1,
          line: 4,
          msg: isVi ? `Không tìm thấy ${val} trong danh sách` : `Value ${val} not found`,
        });
      } else {
        list.splice(idx, 1);
        out.push({
          arr: list.slice(),
          prev: idx - 1,
          curr: idx < list.length ? idx : -1,
          next: -1,
          line: 4,
          msg: isVi ? `Đã gỡ nút (${val}) và nối lại con trỏ!` : `Removed (${val}) and relinked pointers!`,
        });
      }
      steps = out;
      stepIdx = 0;
      render();
    }

    function renderSvg(st) {
      const n = st.arr.length;
      const w = Math.max(660, 110 + n * 118 + 90);
      const parts = [];
      st.arr.forEach((v, i) => {
        const x = 56 + i * 118;
        const y = 86;
        const isCurr = i === st.curr;
        const isPrev = i === st.prev;
        const isNext = i === st.next;
        const stroke = isCurr ? "#f59e0b" : isPrev ? "#22c55e" : isNext ? "#38bdf8" : "#53d4e3";
        const fill = isCurr ? "rgba(245,158,11,0.18)" : isPrev ? "rgba(34,197,94,0.15)" : "rgba(15,23,42,0.8)";
        if (i === 0) {
          parts.push(`<text x="${x + 36}" y="42" text-anchor="middle" fill="#53d4e3" font-size="11" font-weight="700">HEAD</text>
            <line x1="${x + 36}" y1="48" x2="${x + 36}" y2="${y - 4}" stroke="#53d4e3" stroke-width="2" />`);
        }
        if (isCurr) parts.push(`<text x="${x + 36}" y="${y + 72}" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700">▲ curr</text>`);
        if (isPrev) parts.push(`<text x="${x + 36}" y="${y + 88}" text-anchor="middle" fill="#22c55e" font-size="11" font-weight="700">▲ prev</text>`);
        if (isNext) parts.push(`<text x="${x + 36}" y="${y - 12}" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">▼ next</text>`);

        parts.push(`<rect x="${x}" y="${y}" width="52" height="44" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="2" />
          <rect x="${x + 52}" y="${y}" width="24" height="44" rx="6" fill="rgba(30,41,59,0.9)" stroke="${stroke}" stroke-width="2" />
          <text x="${x + 26}" y="${y + 27}" text-anchor="middle" fill="#e2e8f0" font-size="14" font-weight="700">${v}</text>
          <circle cx="${x + 64}" cy="${y + 22}" r="4" fill="${stroke}" />`);

        if (i < n - 1) {
          const isRev = typeof st.reversedCount === "number" && i < st.reversedCount;
          if (isRev) {
            parts.push(`<line x1="${x + 76}" y1="${y + 22}" x2="${x + 114}" y2="${y + 22}" stroke="#22c55e" stroke-width="2.5" stroke-dasharray="4 3" />
              <polygon points="${x + 82},${y + 17} ${x + 76},${y + 22} ${x + 82},${y + 27}" fill="#22c55e" />`);
          } else {
            parts.push(`<line x1="${x + 76}" y1="${y + 22}" x2="${x + 118}" y2="${y + 22}" stroke="#64748b" stroke-width="2.5" />
              <polygon points="${x + 110},${y + 17} ${x + 118},${y + 22} ${x + 110},${y + 27}" fill="#64748b" />`);
          }
        } else {
          parts.push(`<line x1="${x + 76}" y1="${y + 22}" x2="${x + 110}" y2="${y + 22}" stroke="#64748b" stroke-width="2" />
            <text x="${x + 118}" y="${y + 26}" fill="#64748b" font-size="12" font-weight="700" font-family="monospace">NULL</text>`);
        }
      });
      if (n === 0) {
        parts.push(`<text x="330" y="110" text-anchor="middle" fill="#64748b" font-size="14" font-family="monospace">HEAD → NULL (Empty)</text>`);
      }
      return `<svg viewBox="0 0 ${w} 200" width="100%" style="background:#0a0f17;border-radius:12px;border:1px solid var(--border);">${parts.join("")}</svg>`;
    }

    function render() {
      const st = steps[Math.min(stepIdx, steps.length - 1)] || steps[0];
      root.innerHTML = `
        <div class="lab-stage__head">
          <div>
            <h2 class="lab-stage__title">${isVi ? "Danh sách liên kết & Con trỏ (Linked List)" : "Singly Linked List & Pointers"}</h2>
            <p class="lab-stage__caption">${isVi ? "Theo dõi trực tiếp các con trỏ HEAD, prev, curr, next khi thêm, xóa và đảo ngược danh sách." : "Watch HEAD, prev, curr, and next pointers move during insert, delete, and reverse."}</p>
          </div>
          <span class="pill is-accent">DSA</span>
        </div>
        <div class="ilab-controls">
          <input type="number" class="ilab-input" data-ll-val value="77" style="width:86px;" />
          <button type="button" class="btn btn-primary" data-ll-head>${isVi ? "Thêm đầu" : "Insert Head"}</button>
          <button type="button" class="btn" data-ll-tail>${isVi ? "Thêm cuối" : "Insert Tail"}</button>
          <button type="button" class="btn btn-danger" data-ll-del>${isVi ? "Xóa giá trị" : "Delete"}</button>
          <button type="button" class="btn" data-ll-rev>${isVi ? "Đảo ngược (Reverse)" : "Reverse"}</button>
          <button type="button" class="btn" data-ll-reset>${isVi ? "Đặt lại" : "Reset"}</button>
        </div>
        <div class="ilab-cockpit">
          <div>
            ${renderSvg(st)}
            <div class="lab-note" style="margin-top:10px;">
              <strong>${isVi ? "Bước" : "Step"} ${stepIdx + 1}/${steps.length}:</strong> ${esc(st.msg)}
            </div>
          </div>
          <div class="ilab-code-panel">
            <div class="ilab-code-head">${isVi ? "Mã giả đồng bộ" : "Synchronized Pseudocode"}</div>
            ${code
              .map((ln, i) => `<div class="code-line ${i === st.line ? "is-active" : ""}"><span>${i + 1}</span><code>${esc(ln)}</code></div>`)
              .join("")}
          </div>
        </div>
        <div class="lab-actions" style="margin-top:12px;">
          <button type="button" class="btn" data-ll-prev>${isVi ? "Bước trước" : "Prev"}</button>
          <button type="button" class="btn btn-primary" data-ll-next>${isVi ? "Bước tiếp" : "Next"}</button>
          <button type="button" class="btn" data-ll-play>${timer ? (isVi ? "Tạm dừng" : "Pause") : (isVi ? "Chạy tự động" : "Auto-play")}</button>
          <div class="ilab-speed">
            ${[0.5, 1, 2, 4].map((sp) => `<button type="button" class="btn ${speed === sp ? "btn-primary" : ""}" data-ll-spd="${sp}">${sp}x</button>`).join("")}
          </div>
        </div>
        <div class="ilab-table-wrap" style="margin-top:14px;">
          <table class="ilab-table">
            <thead><tr><th>${isVi ? "Thao tác" : "Operation"}</th><th>Linked List</th><th>Array</th></tr></thead>
            <tbody>
              <tr><td>${isVi ? "Truy cập theo index" : "Access by index"}</td><td><code>O(n)</code></td><td><code>O(1)</code></td></tr>
              <tr><td>${isVi ? "Chèn / Xóa ở đầu" : "Insert / Delete Head"}</td><td><code>O(1)</code></td><td><code>O(n)</code></td></tr>
              <tr><td>${isVi ? "Tìm kiếm giá trị" : "Search value"}</td><td><code>O(n)</code></td><td><code>O(n)</code></td></tr>
            </tbody>
          </table>
        </div>`;

      const getVal = () => parseInt(root.querySelector("[data-ll-val]")?.value || "0", 10) || 0;
      root.querySelector("[data-ll-head]")?.addEventListener("click", () => runInsertHead(getVal()));
      root.querySelector("[data-ll-tail]")?.addEventListener("click", () => runInsertTail(getVal()));
      root.querySelector("[data-ll-del]")?.addEventListener("click", () => runDeleteVal(getVal()));
      root.querySelector("[data-ll-rev]")?.addEventListener("click", runReverseTrace);
      root.querySelector("[data-ll-reset]")?.addEventListener("click", () => {
        stop();
        list = [10, 24, 38, 52];
        setIdleTrace(isVi ? "Đã đặt lại danh sách [10, 24, 38, 52]." : "Reset list to [10, 24, 38, 52].");
        render();
      });
      root.querySelector("[data-ll-prev]")?.addEventListener("click", () => {
        stop();
        stepIdx = Math.max(0, stepIdx - 1);
        render();
      });
      root.querySelector("[data-ll-next]")?.addEventListener("click", () => {
        stop();
        stepIdx = Math.min(steps.length - 1, stepIdx + 1);
        render();
      });
      root.querySelector("[data-ll-play]")?.addEventListener("click", () => {
        if (timer) {
          stop();
          render();
          return;
        }
        if (stepIdx >= steps.length - 1) stepIdx = 0;
        timer = setInterval(() => {
          if (stepIdx >= steps.length - 1) {
            stop();
            render();
            return;
          }
          stepIdx++;
          render();
        }, Math.round(900 / speed));
        render();
      });
      root.querySelectorAll("[data-ll-spd]").forEach((b) =>
        b.addEventListener("click", () => {
          speed = Number(b.dataset.llSpd) || 1;
          render();
        }),
      );
    }

    setIdleTrace(isVi ? "Chọn thao tác ở trên để xem con trỏ di chuyển." : "Pick an operation above to animate pointers.");
    render();
    return stop;
  }

  // =========================================================================
  // 12. SQL JOIN VISUALIZER
  // =========================================================================
  function mountSqlJoinLab(root, lang) {
    const isVi = lang === "vi";
    const users = [
      { id: 1, name: "An" },
      { id: 2, name: "Bình" },
      { id: 3, name: "Chi" },
      { id: 4, name: "Dũng" },
    ];
    const orders = [
      { oid: 101, user_id: 1, item: "Laptop" },
      { oid: 102, user_id: 2, item: "Mouse" },
      { oid: 103, user_id: 1, item: "SSD" },
      { oid: 104, user_id: 99, item: "Cable" },
    ];
    let joinType = "INNER"; // INNER | LEFT | RIGHT | FULL
    let steps = [];
    let stepIdx = 0;
    let speed = 1;
    let timer = null;

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function buildTrace() {
      const out = [];
      const rows = [];
      const matchedOrders = new Set();

      out.push({
        uIdx: -1,
        oIdx: -1,
        rows: [],
        line: 0,
        msg: isVi ? `Bắt đầu thực thi ${joinType} JOIN giữa users và orders.` : `Start ${joinType} JOIN between users and orders.`,
      });

      users.forEach((u, ui) => {
        let matched = false;
        orders.forEach((o, oi) => {
          if (u.id === o.user_id) {
            matched = true;
            matchedOrders.add(oi);
            rows.push({ uid: u.id, name: u.name, oid: o.oid, item: o.item, kind: "match" });
            out.push({
              uIdx: ui,
              oIdx: oi,
              rows: rows.slice(),
              line: 2,
              msg: isVi
                ? `Khớp: users.id=${u.id} (${u.name}) == orders.user_id=${o.user_id} (${o.item})`
                : `Match: users.id=${u.id} (${u.name}) == orders.user_id=${o.user_id} (${o.item})`,
            });
          }
        });
        if (!matched && (joinType === "LEFT" || joinType === "FULL")) {
          rows.push({ uid: u.id, name: u.name, oid: "NULL", item: "NULL", kind: "null" });
          out.push({
            uIdx: ui,
            oIdx: -1,
            rows: rows.slice(),
            line: 1,
            msg: isVi
              ? `Không có đơn cho ${u.name} (id=${u.id}) → giữ lại và điền NULL`
              : `No order for ${u.name} (id=${u.id}) → keep row with NULLs`,
          });
        }
      });

      if (joinType === "RIGHT" || joinType === "FULL") {
        orders.forEach((o, oi) => {
          if (!matchedOrders.has(oi)) {
            rows.push({ uid: "NULL", name: "NULL", oid: o.oid, item: o.item, kind: "null" });
            out.push({
              uIdx: -1,
              oIdx: oi,
              rows: rows.slice(),
              line: 1,
              msg: isVi
                ? `Đơn #${o.oid} (user_id=${o.user_id}) không có user khớp → giữ lại và điền NULL`
                : `Order #${o.oid} (user_id=${o.user_id}) has no user → keep with NULLs`,
            });
          }
        });
      }

      out.push({
        uIdx: -1,
        oIdx: -1,
        rows: rows.slice(),
        line: 3,
        msg: isVi ? `Hoàn tất! Kết quả có ${rows.length} dòng.` : `Done! ${rows.length} result rows.`,
      });
      steps = out;
      stepIdx = 0;
    }

    function renderVenn() {
      const lFill = joinType === "LEFT" || joinType === "FULL" ? "rgba(43,196,214,0.45)" : "rgba(43,196,214,0.12)";
      const rFill = joinType === "RIGHT" || joinType === "FULL" ? "rgba(43,196,214,0.45)" : "rgba(43,196,214,0.12)";
      const mFill = "rgba(43,196,214,0.8)";
      return `<svg viewBox="0 0 320 124" width="100%" style="max-width:380px;display:block;margin:0 auto 10px;background:#0a0f17;border-radius:12px;border:1px solid var(--border);padding:6px;">
        <defs>
          <clipPath id="sql-l-clip"><circle cx="128" cy="60" r="44" /></clipPath>
        </defs>
        <circle cx="128" cy="60" r="44" fill="${lFill}" stroke="#53d4e3" stroke-width="2" />
        <circle cx="192" cy="60" r="44" fill="${rFill}" stroke="#53d4e3" stroke-width="2" />
        <circle cx="192" cy="60" r="44" fill="${mFill}" clip-path="url(#sql-l-clip)" opacity="0.85" />
        <text x="108" y="64" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="700">users</text>
        <text x="212" y="64" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="700">orders</text>
        <text x="160" y="114" text-anchor="middle" fill="#53d4e3" font-size="11" font-weight="700">${joinType} JOIN</text>
      </svg>`;
    }

    function render() {
      const st = steps[Math.min(stepIdx, steps.length - 1)] || steps[0];
      const sqlLines = [
        "SELECT u.id, u.name, o.oid, o.item",
        `FROM users u ${joinType} JOIN orders o`,
        "  ON u.id = o.user_id;",
        `-- ${st.rows.length} rows returned`,
      ];
      root.innerHTML = `
        <div class="lab-stage__head">
          <div>
            <h2 class="lab-stage__title">${isVi ? "Trực quan hóa SQL JOIN" : "SQL JOIN Visualizer"}</h2>
            <p class="lab-stage__caption">${isVi ? "So sánh INNER, LEFT, RIGHT và FULL OUTER JOIN bằng biểu đồ Venn và đối chiếu từng dòng." : "Compare INNER, LEFT, RIGHT, and FULL OUTER JOIN with live Venn and row matching."}</p>
          </div>
          <span class="pill is-accent">DB</span>
        </div>
        <div class="ilab-controls">
          ${["INNER", "LEFT", "RIGHT", "FULL"].map((jt) => `<button type="button" class="btn ${joinType === jt ? "btn-primary" : ""}" data-sql-jt="${jt}">${jt} JOIN</button>`).join("")}
        </div>
        <div class="ilab-cockpit">
          <div>
            ${renderVenn()}
            <div class="ilab-sql-grid">
              <div class="ilab-sql-card">
                <h4>users</h4>
                <table class="ilab-table"><thead><tr><th>id</th><th>name</th></tr></thead><tbody>
                  ${users.map((u, i) => `<tr class="${i === st.uIdx ? "ilab-sql-row-active" : ""}"><td>${u.id}</td><td>${u.name}</td></tr>`).join("")}
                </tbody></table>
              </div>
              <div class="ilab-sql-card">
                <h4>orders</h4>
                <table class="ilab-table"><thead><tr><th>oid</th><th>user_id</th><th>item</th></tr></thead><tbody>
                  ${orders.map((o, i) => `<tr class="${i === st.oIdx ? "ilab-sql-row-active" : ""}"><td>${o.oid}</td><td>${o.user_id}</td><td>${o.item}</td></tr>`).join("")}
                </tbody></table>
              </div>
            </div>
            <div class="lab-note" style="margin-top:10px;">
              <strong>${isVi ? "Bước" : "Step"} ${stepIdx + 1}/${steps.length}:</strong> ${esc(st.msg)}
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div class="ilab-code-panel">
              <div class="ilab-code-head">${isVi ? "Câu lệnh SQL đồng bộ" : "Synchronized SQL Query"}</div>
              ${sqlLines
                .map((ln, i) => `<div class="code-line ${i === st.line ? "is-active" : ""}"><span>${i + 1}</span><code>${esc(ln)}</code></div>`)
                .join("")}
            </div>
            <div class="ilab-sql-card">
              <h4>${isVi ? "Bảng kết quả (Result Set)" : "Result Set"}</h4>
              <div class="ilab-table-wrap">
                <table class="ilab-table">
                  <thead><tr><th>u.id</th><th>u.name</th><th>o.oid</th><th>o.item</th></tr></thead>
                  <tbody>
                    ${st.rows.length ? st.rows.map((r) => `<tr class="${r.kind === "match" ? "ilab-sql-row-match" : "ilab-sql-row-null"}"><td>${r.uid}</td><td>${r.name}</td><td>${r.oid}</td><td>${r.item}</td></tr>`).join("") : `<tr><td colspan="4" class="ilab-muted">${isVi ? "(chưa có dòng nào)" : "(no rows yet)"}</td></tr>`}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
        <div class="lab-actions" style="margin-top:12px;">
          <button type="button" class="btn" data-sql-prev>${isVi ? "Bước trước" : "Prev"}</button>
          <button type="button" class="btn btn-primary" data-sql-next>${isVi ? "Bước tiếp" : "Next"}</button>
          <button type="button" class="btn" data-sql-play>${timer ? (isVi ? "Tạm dừng" : "Pause") : (isVi ? "Chạy tự động" : "Auto-play")}</button>
          <button type="button" class="btn" data-sql-reset>${isVi ? "Đặt lại" : "Reset"}</button>
          <div class="ilab-speed">
            ${[0.5, 1, 2, 4].map((sp) => `<button type="button" class="btn ${speed === sp ? "btn-primary" : ""}" data-sql-spd="${sp}">${sp}x</button>`).join("")}
          </div>
        </div>`;

      root.querySelectorAll("[data-sql-jt]").forEach((b) =>
        b.addEventListener("click", () => {
          stop();
          joinType = b.dataset.sqlJt;
          buildTrace();
          render();
        }),
      );
      root.querySelector("[data-sql-prev]")?.addEventListener("click", () => {
        stop();
        stepIdx = Math.max(0, stepIdx - 1);
        render();
      });
      root.querySelector("[data-sql-next]")?.addEventListener("click", () => {
        stop();
        stepIdx = Math.min(steps.length - 1, stepIdx + 1);
        render();
      });
      root.querySelector("[data-sql-reset]")?.addEventListener("click", () => {
        stop();
        stepIdx = 0;
        render();
      });
      root.querySelector("[data-sql-play]")?.addEventListener("click", () => {
        if (timer) {
          stop();
          render();
          return;
        }
        if (stepIdx >= steps.length - 1) stepIdx = 0;
        timer = setInterval(() => {
          if (stepIdx >= steps.length - 1) {
            stop();
            render();
            return;
          }
          stepIdx++;
          render();
        }, Math.round(950 / speed));
        render();
      });
      root.querySelectorAll("[data-sql-spd]").forEach((b) =>
        b.addEventListener("click", () => {
          speed = Number(b.dataset.sqlSpd) || 1;
          render();
        }),
      );
    }

    buildTrace();
    render();
    return stop;
  }

  // =========================================================================
  // 13. TCP 3-WAY HANDSHAKE & DATA FLOW LAB
  // =========================================================================
  function mountTcpHandshakeLab(root, lang) {
    const isVi = lang === "vi";
    let packetLoss = false;
    let stepIdx = 0;
    let speed = 1;
    let timer = null;

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function getSteps() {
      const base = [
        { from: "C", to: "S", flag: "SYN", detail: "seq=100", cs: "SYN_SENT", ss: "LISTEN", lost: false, msg: isVi ? "Client gửi SYN (seq=100) yêu cầu mở kết nối TCP." : "Client sends SYN (seq=100) to initiate TCP." },
      ];
      if (packetLoss) {
        base.push({ from: "S", to: "C", flag: "SYN-ACK", detail: "seq=300, ack=101 (LOST)", cs: "SYN_SENT", ss: "SYN_RCVD", lost: true, msg: isVi ? "Gói SYN-ACK bị mất trên mạng! Server hết timeout." : "SYN-ACK packet dropped! Waiting for RTO timeout." });
        base.push({ from: "S", to: "C", flag: "SYN-ACK (Retry)", detail: "seq=300, ack=101", cs: "SYN_SENT", ss: "SYN_RCVD", lost: false, msg: isVi ? "Server tự động gửi lại SYN-ACK (Retransmission)." : "Server retransmits SYN-ACK automatically." });
      } else {
        base.push({ from: "S", to: "C", flag: "SYN-ACK", detail: "seq=300, ack=101", cs: "SYN_SENT", ss: "SYN_RCVD", lost: false, msg: isVi ? "Server đồng ý và trả SYN-ACK (seq=300, ack=101)." : "Server accepts and replies SYN-ACK (seq=300, ack=101)." });
      }
      base.push(
        { from: "C", to: "S", flag: "ACK", detail: "seq=101, ack=301", cs: "ESTABLISHED", ss: "ESTABLISHED", lost: false, msg: isVi ? "Client gửi ACK → Hoàn tất bắt tay 3 bước (ESTABLISHED)!" : "Client sends ACK → Connection ESTABLISHED!" },
        { from: "C", to: "S", flag: "PSH / ACK", detail: "GET /index (len=120)", cs: "ESTABLISHED", ss: "ESTABLISHED", lost: false, msg: isVi ? "Truyền dữ liệu HTTP request (120 bytes)." : "Transfer HTTP request payload (120 bytes)." },
        { from: "S", to: "C", flag: "ACK", detail: "ack=221", cs: "ESTABLISHED", ss: "ESTABLISHED", lost: false, msg: isVi ? "Server xác nhận đã nhận đủ 120 bytes (101+120=221)." : "Server ACKs receipt (101+120=221)." },
        { from: "C", to: "S", flag: "FIN / ACK", detail: "seq=221", cs: "FIN_WAIT_1", ss: "CLOSE_WAIT", lost: false, msg: isVi ? "Client xin đóng kết nối (FIN)." : "Client requests teardown (FIN)." },
        { from: "S", to: "C", flag: "FIN / ACK", detail: "seq=301, ack=222", cs: "TIME_WAIT", ss: "LAST_ACK", lost: false, msg: isVi ? "Server gửi ACK & FIN đóng chiều ngược lại." : "Server sends FIN/ACK to close its side." },
        { from: "C", to: "S", flag: "ACK", detail: "ack=302", cs: "CLOSED", ss: "CLOSED", lost: false, msg: isVi ? "Client xác nhận cuối → Đóng kết nối hoàn toàn." : "Final ACK → Connection CLOSED." },
      );
      return base;
    }

    function renderSvg(list) {
      const h = 50 + list.length * 46;
      const lines = list
        .map((st, i) => {
          const y1 = 44 + i * 46;
          const y2 = y1 + 24;
          const active = i === stepIdx;
          const done = i < stepIdx;
          const op = active ? 1 : done ? 0.55 : 0.16;
          const x1 = st.from === "C" ? 130 : 490;
          const x2 = st.to === "C" ? (st.lost ? 310 : 130) : (st.lost ? 310 : 490);
          const color = st.lost ? "#ef4444" : active ? "#53d4e3" : "#64748b";
          const midX = (x1 + x2) / 2;
          const midY = (y1 + y2) / 2;
          const dir = x2 > x1 ? 1 : -1;
          return `<g opacity="${op}">
            <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${active ? 3 : 2}" ${st.lost ? 'stroke-dasharray="5 4"' : ""} />
            ${st.lost ? `<text x="${x2}" y="${y2 + 4}" text-anchor="middle" fill="#ef4444" font-size="16" font-weight="900">✕</text>` : `<polygon points="${x2 - dir * 9},${y2 - 5} ${x2},${y2} ${x2 - dir * 9},${y2 + 5}" fill="${color}" />`}
            <rect x="${midX - 88}" y="${midY - 12}" width="176" height="20" rx="6" fill="#0f172a" stroke="${color}" stroke-width="1" />
            <text x="${midX}" y="${midY + 2}" text-anchor="middle" fill="${active ? "#e2e8f0" : "#cbd5e1"}" font-size="11" font-weight="700">${esc(st.flag)} · ${esc(st.detail)}</text>
          </g>`;
        })
        .join("");

      return `<svg viewBox="0 0 620 ${h}" width="100%" style="background:#0a0f17;border-radius:12px;border:1px solid var(--border);">
        <text x="130" y="24" text-anchor="middle" fill="#53d4e3" font-size="13" font-weight="700">Client</text>
        <text x="490" y="24" text-anchor="middle" fill="#22c55e" font-size="13" font-weight="700">Server</text>
        <line x1="130" y1="32" x2="130" y2="${h - 14}" stroke="#334155" stroke-width="2" />
        <line x1="490" y1="32" x2="490" y2="${h - 14}" stroke="#334155" stroke-width="2" />
        ${lines}
      </svg>`;
    }

    function render() {
      const list = getSteps();
      stepIdx = Math.min(stepIdx, list.length - 1);
      const st = list[stepIdx];
      root.innerHTML = `
        <div class="lab-stage__head">
          <div>
            <h2 class="lab-stage__title">${isVi ? "Bắt tay 3 bước TCP (3-Way Handshake)" : "TCP 3-Way Handshake & Flow"}</h2>
            <p class="lab-stage__caption">${isVi ? "Theo dõi SYN, SYN-ACK, ACK, truyền dữ liệu, đóng kết nối và kịch bản mất gói tin." : "Trace SYN, SYN-ACK, ACK, data transfer, teardown, and packet loss retransmission."}</p>
          </div>
          <span class="pill is-accent">Net</span>
        </div>
        <div class="ilab-controls">
          <label class="ilab-toggle-label">
            <input type="checkbox" data-tcp-loss ${packetLoss ? "checked" : ""} />
            ${isVi ? "Mô phỏng mất gói tin (Packet Loss / Retry)" : "Simulate Packet Loss / Retransmit"}
          </label>
        </div>
        <div class="ilab-tcp-states">
          <div class="ilab-tcp-state-box"><span>Client State</span><strong>${esc(st.cs)}</strong></div>
          <div class="ilab-tcp-state-box"><span>Server State</span><strong>${esc(st.ss)}</strong></div>
        </div>
        ${renderSvg(list)}
        <div class="lab-note ${st.lost ? "is-chaos" : ""}" style="margin-top:10px;">
          <strong>${isVi ? "Bước" : "Step"} ${stepIdx + 1}/${list.length}:</strong> ${esc(st.msg)}
        </div>
        <div class="lab-actions" style="margin-top:12px;">
          <button type="button" class="btn" data-tcp-prev>${isVi ? "Bước trước" : "Prev"}</button>
          <button type="button" class="btn btn-primary" data-tcp-next>${isVi ? "Bước tiếp" : "Next"}</button>
          <button type="button" class="btn" data-tcp-play>${timer ? (isVi ? "Tạm dừng" : "Pause") : (isVi ? "Chạy tự động" : "Auto-play")}</button>
          <button type="button" class="btn" data-tcp-reset>${isVi ? "Đặt lại" : "Reset"}</button>
          <div class="ilab-speed">
            ${[0.5, 1, 2, 4].map((sp) => `<button type="button" class="btn ${speed === sp ? "btn-primary" : ""}" data-tcp-spd="${sp}">${sp}x</button>`).join("")}
          </div>
        </div>`;

      root.querySelector("[data-tcp-loss]")?.addEventListener("change", (e) => {
        stop();
        packetLoss = Boolean(e.target.checked);
        stepIdx = 0;
        render();
      });
      root.querySelector("[data-tcp-prev]")?.addEventListener("click", () => {
        stop();
        stepIdx = Math.max(0, stepIdx - 1);
        render();
      });
      root.querySelector("[data-tcp-next]")?.addEventListener("click", () => {
        stop();
        stepIdx = Math.min(list.length - 1, stepIdx + 1);
        render();
      });
      root.querySelector("[data-tcp-reset]")?.addEventListener("click", () => {
        stop();
        stepIdx = 0;
        render();
      });
      root.querySelector("[data-tcp-play]")?.addEventListener("click", () => {
        if (timer) {
          stop();
          render();
          return;
        }
        if (stepIdx >= list.length - 1) stepIdx = 0;
        timer = setInterval(() => {
          const curList = getSteps();
          if (stepIdx >= curList.length - 1) {
            stop();
            render();
            return;
          }
          stepIdx++;
          render();
        }, Math.round(1100 / speed));
        render();
      });
      root.querySelectorAll("[data-tcp-spd]").forEach((b) =>
        b.addEventListener("click", () => {
          speed = Number(b.dataset.tcpSpd) || 1;
          render();
        }),
      );
    }

    render();
    return stop;
  }

  window.InteractiveLabs = {
    ids: [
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
    ],
    mount(el, id, lang) {
      if (!el) return () => {};
      if (id === "radix-converter") return mountRadixLab(el, lang);
      if (id === "dsa-structures") return mountDsaStructuresLab(el, lang);
      if (id === "sorting-visualizer") return mountSortingLab(el, lang);
      if (id === "binary-search-lab") return mountBinarySearchLab(el, lang);
      if (id === "graph-algorithms-lab") return mountGraphLab(el, lang);
      if (id === "recursion-call-stack") return mountRecursionLab(el, lang);
      if (id === "subnet-calc") return mountSubnetLab(el, lang);
      if (id === "cpu-scheduler") return mountCpuSchedulerLab(el, lang);
      if (id === "breakeven-lab") return mountBreakEvenLab(el, lang);
      if (id === "hash-table-lab") return mountHashTableLab(el, lang);
      if (id === "linked-list-lab") return mountLinkedListLab(el, lang);
      if (id === "sql-join-lab") return mountSqlJoinLab(el, lang);
      if (id === "tcp-handshake-lab") return mountTcpHandshakeLab(el, lang);
      return () => {};
    },
  };
})();
