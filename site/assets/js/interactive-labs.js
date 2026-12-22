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
    let rawArr = "4, 9, 15, 22, 27, 34, 41, 48, 56, 63, 71, 85";
    let arr = [4, 9, 15, 22, 27, 34, 41, 48, 56, 63, 71, 85];
    let target = 63;
    let steps = [];
    let stepIdx = 0;
    let speed = 1;
    let timer = null;

    const codeLines = [
      "low = 0; high = arr.length - 1",
      "while low <= high:",
      "  mid = Math.floor((low + high) / 2)",
      "  if arr[mid] == target: return mid",
      "  else if arr[mid] < target: low = mid + 1",
      "  else: high = mid - 1",
      "return -1  // không tìm thấy",
    ];

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function parseSorted(str) {
      const nums = String(str || "")
        .split(/[\s,;]+/)
        .map((x) => parseInt(x, 10))
        .filter((x) => Number.isFinite(x))
        .slice(0, 14);
      if (!nums.length) return [4, 9, 15, 22, 27, 34, 41, 48, 56, 63, 71, 85];
      return [...new Set(nums)].sort((a, b) => a - b);
    }

    function buildTrace() {
      const out = [];
      let low = 0;
      let high = arr.length - 1;
      let binChecks = 0;
      const linIdx = arr.indexOf(target);
      const linSteps = linIdx >= 0 ? linIdx + 1 : arr.length;

      out.push({
        low,
        high,
        mid: -1,
        found: -1,
        checks: 0,
        linSteps,
        line: 0,
        msg: isVi
          ? `Khởi tạo vùng tìm kiếm [${low}..${high}] cho giá trị target = ${target}.`
          : `Init search range [${low}..${high}] for target = ${target}.`,
      });

      let found = -1;
      while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        binChecks++;
        out.push({
          low,
          high,
          mid,
          found: -1,
          checks: binChecks,
          linSteps,
          line: 2,
          msg: isVi
            ? `Lần ${binChecks}: Tính mid = ⌊(${low}+${high})/2⌋ = ${mid} → arr[${mid}] = ${arr[mid]}.`
            : `Step ${binChecks}: mid = ⌊(${low}+${high})/2⌋ = ${mid} → arr[${mid}] = ${arr[mid]}.`,
        });

        if (arr[mid] === target) {
          found = mid;
          out.push({
            low,
            high,
            mid,
            found,
            checks: binChecks,
            linSteps,
            line: 3,
            msg: isVi
              ? `Tìm thấy ${target} tại vị trí [${mid}] sau ${binChecks} bước! (Tìm tuyến tính cần ${linSteps} bước)`
              : `Found ${target} at index [${mid}] in ${binChecks} check(s)! (Linear needs ${linSteps})`,
          });
          break;
        } else if (arr[mid] < target) {
          out.push({
            low,
            high,
            mid,
            found: -1,
            checks: binChecks,
            linSteps,
            line: 4,
            msg: isVi
              ? `${arr[mid]} < ${target} → Bỏ nửa trái [${low}..${mid}], dời low = ${mid + 1}.`
              : `${arr[mid]} < ${target} → Discard left [${low}..${mid}], set low = ${mid + 1}.`,
          });
          low = mid + 1;
        } else {
          out.push({
            low,
            high,
            mid,
            found: -1,
            checks: binChecks,
            linSteps,
            line: 5,
            msg: isVi
              ? `${arr[mid]} > ${target} → Bỏ nửa phải [${mid}..${high}], dời high = ${mid - 1}.`
              : `${arr[mid]} > ${target} → Discard right [${mid}..${high}], set high = ${mid - 1}.`,
          });
          high = mid - 1;
        }
      }

      if (found === -1) {
        out.push({
          low,
          high,
          mid: -1,
          found: -1,
          checks: binChecks,
          linSteps,
          line: 6,
          msg: isVi
            ? `low (${low}) > high (${high}) → Không tìm thấy ${target} sau ${binChecks} bước.`
            : `low (${low}) > high (${high}) → ${target} not found after ${binChecks} check(s).`,
        });
      }
      steps = out;
      stepIdx = 0;
    }

    function render() {
      const st = steps[Math.min(stepIdx, steps.length - 1)] || steps[0];
      const cellW = Math.min(54, Math.floor(680 / Math.max(arr.length, 1)) - 6);
      const totalW = arr.length * (cellW + 6);
      const startX = Math.max(24, (740 - totalW) / 2);

      const cellsSvg = arr
        .map((v, i) => {
          const x = startX + i * (cellW + 6);
          const inRange = i >= st.low && i <= st.high;
          const isMid = i === st.mid;
          const isFound = i === st.found;
          const fill = isFound
            ? "rgba(34,197,94,0.28)"
            : isMid
            ? "rgba(245,158,11,0.28)"
            : inRange
            ? "rgba(43,196,214,0.16)"
            : "rgba(30,41,59,0.25)";
          const stroke = isFound ? "#22c55e" : isMid ? "#f59e0b" : inRange ? "#53d4e3" : "#1e293b";
          const op = inRange || isFound ? 1 : 0.3;
          const lblTop = isFound ? "FOUND" : isMid ? "MID" : "";
          const ptrs = [];
          if (i === st.low) ptrs.push("L");
          if (i === st.high) ptrs.push("H");
          return `<g opacity="${op}">
            ${lblTop ? `<text x="${x + cellW / 2}" y="58" text-anchor="middle" fill="${isFound ? "#22c55e" : "#f59e0b"}" font-size="10.5" font-weight="700">${lblTop}</text>` : ""}
            <rect x="${x}" y="68" width="${cellW}" height="48" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="${isMid || isFound ? 2.5 : 1.5}" />
            <text x="${x + cellW / 2}" y="97" text-anchor="middle" fill="#e2e8f0" font-size="13.5" font-weight="700">${v}</text>
            <text x="${x + cellW / 2}" y="133" text-anchor="middle" fill="#64748b" font-size="10.5">[${i}]</text>
            ${ptrs.length ? `<text x="${x + cellW / 2}" y="152" text-anchor="middle" fill="#53d4e3" font-size="11" font-weight="700">${ptrs.join("/")}</text>` : ""}
          </g>`;
        })
        .join("");

      const codeHtml = codeLines
        .map((ln, i) => `<div class="code-line ${i === st.line ? "is-active" : ""}"><span>${i + 1}</span><code>${esc(ln)}</code></div>`)
        .join("");

      root.innerHTML = `
        <div class="lab-stage__head">
          <div>
            <h2 class="lab-stage__title">${isVi ? "Tìm kiếm Nhị phân vs Tuyến tính" : "Binary vs Linear Search"}</h2>
            <p class="lab-stage__caption">${isVi ? "Quan sát cách low / mid / high cắt đôi mảng ở mỗi bước để tìm nhanh O(log n)." : "Watch low / mid / high halve the sorted array at every step in O(log n)."}</p>
          </div>
          <span class="pill is-accent">DSA</span>
        </div>

        <div class="ilab-controls">
          <input type="text" class="ilab-input ilab-custom-arr" data-bs-arr value="${esc(rawArr)}" style="min-width:210px;" />
          <label class="ilab-label" style="flex-direction:row;align-items:center;gap:6px;margin:0">
            <span>Target:</span>
            <input type="number" class="ilab-input" data-bs-target value="${target}" style="width:76px;" />
          </label>
          <button type="button" class="btn btn-primary" data-bs-apply>${isVi ? "Chạy tìm" : "Search"}</button>
          <button type="button" class="btn" data-bs-miss>${isVi ? "Thử không có" : "Test Miss"}</button>
        </div>

        <div class="ilab-kpi-grid" style="margin-bottom:12px;">
          <div class="ilab-kpi"><span class="ilab-kpi__k">${isVi ? "Bước Binary (O(log n))" : "Binary Checks"}</span><code class="ilab-kpi__v">${st.checks}</code></div>
          <div class="ilab-kpi"><span class="ilab-kpi__k">${isVi ? "Bước Linear (O(n))" : "Linear Checks"}</span><code class="ilab-kpi__v">${st.linSteps}</code></div>
          <div class="ilab-kpi"><span class="ilab-kpi__k">${isVi ? "Vùng còn lại" : "Active Range"}</span><code class="ilab-kpi__v">[${st.low}..${st.high}]</code></div>
        </div>

        <div class="ilab-cockpit">
          <div>
            <svg viewBox="0 0 740 176" width="100%" style="background:#0a0f17;border-radius:12px;border:1px solid var(--border);">${cellsSvg}</svg>
            <div class="lab-note" style="margin-top:10px;">
              <strong>${isVi ? "Bước" : "Step"} ${stepIdx + 1}/${steps.length}:</strong> ${esc(st.msg)}
            </div>
          </div>
          <div class="ilab-code-panel">
            <div class="ilab-code-head">${isVi ? "Mã giả đồng bộ" : "Synchronized Pseudocode"}</div>
            ${codeHtml}
          </div>
        </div>

        <div class="lab-actions" style="margin-top:12px;">
          <button type="button" class="btn" data-bs-prev>${isVi ? "Bước trước" : "Prev"}</button>
          <button type="button" class="btn btn-primary" data-bs-next>${isVi ? "Bước tiếp" : "Next"}</button>
          <button type="button" class="btn" data-bs-play>${timer ? (isVi ? "Tạm dừng" : "Pause") : (isVi ? "Chạy tự động" : "Auto-play")}</button>
          <button type="button" class="btn" data-bs-reset>${isVi ? "Đặt lại" : "Reset"}</button>
          <div class="ilab-speed">
            ${[0.5, 1, 2, 4].map((sp) => `<button type="button" class="btn ${speed === sp ? "btn-primary" : ""}" data-bs-spd="${sp}">${sp}x</button>`).join("")}
          </div>
        </div>`;

      root.querySelector("[data-bs-apply]")?.addEventListener("click", () => {
        stop();
        rawArr = root.querySelector("[data-bs-arr]")?.value || rawArr;
        arr = parseSorted(rawArr);
        rawArr = arr.join(", ");
        target = parseInt(root.querySelector("[data-bs-target]")?.value || "0", 10) || 0;
        buildTrace();
        render();
      });
      root.querySelector("[data-bs-miss]")?.addEventListener("click", () => {
        stop();
        target = (arr[arr.length - 1] || 85) + 14;
        buildTrace();
        render();
      });
      root.querySelector("[data-bs-prev]")?.addEventListener("click", () => {
        stop();
        stepIdx = Math.max(0, stepIdx - 1);
        render();
      });
      root.querySelector("[data-bs-next]")?.addEventListener("click", () => {
        stop();
        stepIdx = Math.min(steps.length - 1, stepIdx + 1);
        render();
      });
      root.querySelector("[data-bs-reset]")?.addEventListener("click", () => {
        stop();
        stepIdx = 0;
        render();
      });
      root.querySelector("[data-bs-play]")?.addEventListener("click", () => {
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
      root.querySelectorAll("[data-bs-spd]").forEach((b) =>
        b.addEventListener("click", () => {
          speed = Number(b.dataset.bsSpd) || 1;
          render();
        }),
      );
    }

    buildTrace();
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
    const PRESETS = {
      default: [
        { id: "P1", at: 0, bt: 6, color: "#2BC4D6" },
        { id: "P2", at: 1, bt: 3, color: "#f59e0b" },
        { id: "P3", at: 2, bt: 8, color: "#a78bfa" },
        { id: "P4", at: 3, bt: 2, color: "#22c55e" },
      ],
      convoy: [
        { id: "P1", at: 0, bt: 10, color: "#ef4444" },
        { id: "P2", at: 1, bt: 1, color: "#2BC4D6" },
        { id: "P3", at: 2, bt: 1, color: "#22c55e" },
        { id: "P4", at: 3, bt: 2, color: "#f59e0b" },
      ],
      same: [
        { id: "P1", at: 0, bt: 5, color: "#2BC4D6" },
        { id: "P2", at: 0, bt: 2, color: "#22c55e" },
        { id: "P3", at: 0, bt: 7, color: "#a78bfa" },
        { id: "P4", at: 0, bt: 3, color: "#f59e0b" },
      ],
    };

    const CODE = {
      fcfs: [
        "sort processes by arrival time (AT)",
        "while ready queue not empty:",
        "  p = queue.pop_front()   // đến trước chạy trước",
        "  run p until finished (bt units)",
        "  CT = t; TAT = CT - AT; WT = TAT - BT",
      ],
      sjf: [
        "while unfinished processes remain:",
        "  ready = {p | p.AT <= t and not done}",
        "  p = argmin(ready, p.BT) // ngắn nhất trước",
        "  run p until finished (non-preemptive)",
        "  CT = t; TAT = CT - AT; WT = TAT - BT",
      ],
      rr: [
        "enqueue newly arrived processes (AT <= t)",
        "while ready queue not empty:",
        "  p = queue.pop_front()",
        "  run = min(quantum, p.remaining)",
        "  t += run; p.remaining -= run",
        "  enqueue arrived; if remaining > 0: push p",
      ],
    };

    let presetKey = "default";
    let algo = "fcfs";
    let quantum = 2;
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
      const procs = PRESETS[presetKey].map((p) => ({ ...p }));
      const rem = procs.map((p) => ({ ...p, left: p.bt, ct: 0, done: false }));
      const slices = [];
      const trace = [];
      let t = 0;

      const totalBt = procs.reduce((s, p) => s + p.bt, 0);
      const maxTimeEstimate = Math.max(totalBt, ...procs.map((p) => p.at)) + 4;

      const snap = (runningId, readyIds, line, msg, runSliceEnd = t) => {
        trace.push({
          t: runSliceEnd,
          runningId,
          ready: readyIds.map((id) => {
            const x = rem.find((r) => r.id === id);
            return { id, left: x.left, color: x.color };
          }),
          done: rem.filter((r) => r.done).map((r) => ({ id: r.id, ct: r.ct, wt: r.ct - r.at - r.bt, color: r.color })),
          leftMap: Object.fromEntries(rem.map((r) => [r.id, r.left])),
          ctMap: Object.fromEntries(rem.map((r) => [r.id, r.done ? r.ct : null])),
          slices: slices.map((s) => ({ ...s })),
          line,
          msg,
          totalTime: Math.max(runSliceEnd, 1),
        });
      };

      if (algo === "fcfs") {
        rem.sort((a, b) => a.at - b.at);
        snap(
          null,
          rem.filter((p) => p.at <= 0).map((p) => p.id),
          0,
          isVi ? "Sắp xếp tiến trình theo thời điểm đến (AT tăng dần)." : "Sort processes by Arrival Time (AT).",
          0,
        );
        for (const p of rem) {
          if (t < p.at) t = p.at;
          const waitingIds = rem.filter((x) => !x.done && x.id !== p.id && x.at <= t).map((x) => x.id);
          snap(
            p.id,
            waitingIds,
            2,
            isVi
              ? `t=${t}: Lấy ${p.id} từ đầu hàng đợi (AT=${p.at}, chạy ${p.bt}).`
              : `t=${t}: Dequeue ${p.id} (AT=${p.at}, burst=${p.bt}).`,
            t,
          );
          slices.push({ id: p.id, start: t, end: t + p.bt, color: p.color });
          t += p.bt;
          p.left = 0;
          p.ct = t;
          p.done = true;
          const wt = t - p.at - p.bt;
          const afterWait = rem.filter((x) => !x.done && x.at <= t).map((x) => x.id);
          snap(
            null,
            afterWait,
            4,
            isVi
              ? `t=${t}: ${p.id} hoàn tất! CT=${t}, TAT=${t - p.at}, phải chờ WT=${wt}.`
              : `t=${t}: ${p.id} finished! CT=${t}, TAT=${t - p.at}, WT=${wt}.`,
            t,
          );
        }
      } else if (algo === "sjf") {
        snap(
          null,
          rem.filter((p) => p.at <= 0).map((p) => p.id),
          0,
          isVi ? "SJF luôn chọn tiến trình có thời gian chạy (BT) ngắn nhất trong hàng đợi." : "SJF picks the shortest Burst Time (BT) available.",
          0,
        );
        let doneCount = 0;
        while (doneCount < rem.length) {
          const ready = rem.filter((p) => !p.done && p.at <= t).sort((a, b) => a.bt - b.bt);
          if (!ready.length) {
            t++;
            continue;
          }
          const p = ready[0];
          snap(
            p.id,
            ready.slice(1).map((x) => x.id),
            2,
            isVi
              ? `t=${t}: Hàng đợi có [${ready.map((x) => `${x.id}(${x.bt})`).join(", ")}] → chọn ${p.id} vì BT=${p.bt} ngắn nhất!`
              : `t=${t}: Ready [${ready.map((x) => `${x.id}(${x.bt})`).join(", ")}] → pick ${p.id} (shortest BT=${p.bt}).`,
            t,
          );
          slices.push({ id: p.id, start: t, end: t + p.bt, color: p.color });
          t += p.bt;
          p.left = 0;
          p.ct = t;
          p.done = true;
          doneCount++;
          const wt = t - p.at - p.bt;
          const nextReady = rem.filter((x) => !x.done && x.at <= t).map((x) => x.id);
          snap(
            null,
            nextReady,
            4,
            isVi
              ? `t=${t}: ${p.id} xong! CT=${t}, TAT=${t - p.at}, WT=${wt}.`
              : `t=${t}: ${p.id} done! CT=${t}, TAT=${t - p.at}, WT=${wt}.`,
            t,
          );
        }
      } else {
        const q = [];
        const added = new Set();
        const enqueueReady = () => {
          rem
            .filter((p) => !p.done && p.at <= t && !added.has(p.id))
            .sort((a, b) => a.at - b.at)
            .forEach((p) => {
              q.push(p);
              added.add(p.id);
            });
        };
        enqueueReady();
        snap(
          null,
          q.map((x) => x.id),
          0,
          isVi
            ? `Round Robin (Quantum q=${quantum}): Mỗi tiến trình chỉ được chạy tối đa ${quantum} đơn vị/lượt.`
            : `Round Robin (Quantum q=${quantum}): Each process gets up to ${quantum} units per turn.`,
          0,
        );
        while (rem.some((p) => !p.done)) {
          if (!q.length) {
            t++;
            enqueueReady();
            continue;
          }
          const p = q.shift();
          const run = Math.min(quantum, p.left);
          snap(
            p.id,
            q.map((x) => x.id),
            3,
            isVi
              ? `t=${t}: Cấp CPU cho ${p.id} chạy ${run} đơn vị (còn ${p.left}).`
              : `t=${t}: Run ${p.id} for ${run} unit(s) (left=${p.left}).`,
            t,
          );
          slices.push({ id: p.id, start: t, end: t + run, color: p.color });
          t += run;
          p.left -= run;
          enqueueReady();
          if (p.left > 0) {
            q.push(p);
            snap(
              null,
              q.map((x) => x.id),
              5,
              isVi
                ? `t=${t}: Hết quantum! ${p.id} còn ${p.left} → đưa về cuối hàng đợi.`
                : `t=${t}: Quantum expired! ${p.id} (${p.left} left) moves to back of queue.`,
              t,
            );
          } else {
            p.ct = t;
            p.done = true;
            const wt = t - p.at - p.bt;
            snap(
              null,
              q.map((x) => x.id),
              5,
              isVi
                ? `t=${t}: ${p.id} hoàn tất! CT=${t}, TAT=${t - p.at}, WT=${wt}.`
                : `t=${t}: ${p.id} finished! CT=${t}, TAT=${t - p.at}, WT=${wt}.`,
              t,
            );
          }
        }
      }

      const finalTotal = Math.max(t, 1);
      const rows = procs.map((orig) => {
        const f = rem.find((x) => x.id === orig.id);
        const tat = f.ct - orig.at;
        const wt = tat - orig.bt;
        return { ...orig, ct: f.ct, tat, wt };
      });
      const avgWt = rows.reduce((s, r) => s + r.wt, 0) / rows.length;
      const avgTat = rows.reduce((s, r) => s + r.tat, 0) / rows.length;

      // Normalize total timeline width across all steps so Gantt never jumps horizontally
      trace.forEach((s) => {
        s.maxT = finalTotal;
      });
      steps = trace;
      stepIdx = 0;
      return { rows, avgWt, avgTat, totalSlices: slices.length, finalTotal, procs };
    }

    let summary = buildTrace();

    function renderSvg(st) {
      const chartW = 680;
      const x0 = 40;
      const scale = chartW / Math.max(st.maxT, 1);

      const runningProc = st.runningId ? summary.procs.find((p) => p.id === st.runningId) : null;
      const runLeft = runningProc ? st.leftMap[runningProc.id] : 0;

      // Ready queue pills
      const readySvg = st.ready.length
        ? st.ready
            .map((r, i) => {
              const rx = 28 + i * 64;
              return `<rect x="${rx}" y="58" width="56" height="32" rx="8" fill="rgba(15,23,42,0.9)" stroke="${r.color}" stroke-width="2" />
                <text x="${rx + 28}" y="78" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="700">${r.id}(${r.left})</text>`;
            })
            .join("")
        : `<text x="32" y="79" fill="#475569" font-size="11.5" font-family="monospace">${isVi ? "(trống)" : "(empty)"}</text>`;

      // Done pills
      const doneSvg = st.done.length
        ? st.done
            .map((d, i) => {
              const dx = 486 + i * 62;
              return `<rect x="${dx}" y="58" width="56" height="32" rx="8" fill="rgba(34,197,94,0.16)" stroke="${d.color}" stroke-width="1.5" />
                <text x="${dx + 28}" y="78" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="700">${d.id} ✓</text>`;
            })
            .join("")
        : `<text x="492" y="79" fill="#475569" font-size="11.5" font-family="monospace">${isVi ? "(chưa có)" : "(none)"}</text>`;

      // Gantt slices
      const ganttSvg = st.slices
        .map((s) => {
          const x = x0 + s.start * scale;
          const w = Math.max((s.end - s.start) * scale - 2, 12);
          return `<rect x="${x}" y="156" width="${w}" height="48" rx="7" fill="${s.color}" opacity="0.92" />
            <text x="${x + w / 2}" y="185" text-anchor="middle" fill="#082428" font-size="12.5" font-weight="700">${s.id}</text>
            <text x="${x}" y="220" text-anchor="middle" fill="#9ca3af" font-size="10.5">${s.start}</text>`;
        })
        .join("");

      const cursorX = x0 + st.t * scale;

      return `<svg viewBox="0 0 760 242" width="100%" style="background:#0a0f17;border-radius:12px;border:1px solid var(--border);" role="img" aria-label="CPU Scheduler Step Visualizer">
        <!-- Clock badge -->
        <rect x="20" y="12" width="96" height="24" rx="6" fill="rgba(43,196,214,0.16)" stroke="#2BC4D6" stroke-width="1" />
        <text x="68" y="28" text-anchor="middle" fill="#53d4e3" font-size="12" font-weight="700">Clock t = ${st.t}</text>

        <!-- Zone 1: Ready Queue -->
        <text x="24" y="50" fill="#94a3b8" font-size="11" font-weight="700">${isVi ? "HÀNG ĐỢI SẴN SÀNG (còn lại)" : "READY QUEUE (left)"}</text>
        <rect x="20" y="53" width="290" height="44" rx="10" fill="rgba(30,41,59,0.45)" stroke="#334155" stroke-width="1.2" />
        ${readySvg}

        <!-- Arrow to CPU -->
        <line x1="312" y1="75" x2="334" y2="75" stroke="#53d4e3" stroke-width="2" />
        <polygon points="329,70 336,75 329,80" fill="#53d4e3" />

        <!-- Zone 2: CPU Core -->
        <text x="398" y="50" text-anchor="middle" fill="#53d4e3" font-size="11" font-weight="700">CPU CORE</text>
        <rect x="338" y="53" width="120" height="44" rx="10" fill="${runningProc ? "rgba(43,196,214,0.2)" : "rgba(15,23,42,0.7)"}" stroke="${runningProc ? runningProc.color : "#334155"}" stroke-width="${runningProc ? 2.5 : 1.2}" />
        <text x="398" y="80" text-anchor="middle" fill="${runningProc ? "#ffffff" : "#475569"}" font-size="13" font-weight="700">${runningProc ? `${runningProc.id} (${runLeft})` : "IDLE"}</text>

        <!-- Arrow to Done -->
        <line x1="460" y1="75" x2="478" y2="75" stroke="#22c55e" stroke-width="2" />
        <polygon points="473,70 480,75 473,80" fill="#22c55e" />

        <!-- Zone 3: Completed -->
        <text x="484" y="50" fill="#22c55e" font-size="11" font-weight="700">${isVi ? "HOÀN TẤT" : "COMPLETED"}</text>
        <rect x="480" y="53" width="260" height="44" rx="10" fill="rgba(30,41,59,0.45)" stroke="#334155" stroke-width="1.2" />
        ${doneSvg}

        <!-- Gantt Track -->
        <text x="40" y="144" fill="#94a3b8" font-size="11" font-weight="700">${isVi ? "BIỂU ĐỒ GANTT (DỰNG TỪNG BƯỚC)" : "GANTT TIMELINE"}</text>
        <rect x="${x0}" y="156" width="${chartW}" height="48" rx="7" fill="rgba(30,41,59,0.45)" stroke="#1e293b" stroke-width="1" />
        ${ganttSvg}
        <line x1="${cursorX}" y1="150" x2="${cursorX}" y2="210" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="4 3" />
        <text x="${cursorX}" y="232" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700">▲ t=${st.t}</text>
      </svg>`;
    }

    function render() {
      const st = steps[Math.min(stepIdx, steps.length - 1)] || steps[0];
      const codeLines = CODE[algo];
      const codeHtml = codeLines
        .map((ln, i) => `<div class="code-line ${i === st.line ? "is-active" : ""}"><span>${i + 1}</span><code>${esc(ln)}</code></div>`)
        .join("");

      root.innerHTML = `
        <div class="lab-stage__head">
          <div>
            <h2 class="lab-stage__title">${isVi ? "Lập lịch CPU từng bước (FCFS · SJF · Round Robin)" : "Step-by-Step CPU Scheduler"}</h2>
            <p class="lab-stage__caption">${
              isVi
                ? "Quan sát hàng đợi sẵn sàng, CPU Core và biểu đồ Gantt dựng dần qua từng nhịp đồng hồ t."
                : "Watch the ready queue, CPU core, and Gantt timeline evolve step by step with clock t."
            }</p>
          </div>
          <span class="pill is-accent">OS</span>
        </div>

        <div class="ilab-controls">
          <div class="ilab-presets">
            ${[
              ["fcfs", "FCFS"],
              ["sjf", "SJF"],
              ["rr", "Round Robin"],
            ]
              .map(([k, lbl]) => `<button type="button" class="btn ${algo === k ? "btn-primary" : ""}" data-cpu-algo="${k}">${lbl}</button>`)
              .join("")}
          </div>
          <select class="ilab-select" data-cpu-preset>
            <option value="default" ${presetKey === "default" ? "selected" : ""}>${isVi ? "Kịch bản: Mặc định (4 tiến trình)" : "Scenario: Default (4 procs)"}</option>
            <option value="convoy" ${presetKey === "convoy" ? "selected" : ""}>${isVi ? "Kịch bản: Hiệu ứng đoàn tàu (Convoy)" : "Scenario: Convoy Effect"}</option>
            <option value="same" ${presetKey === "same" ? "selected" : ""}>${isVi ? "Kịch bản: Đến cùng lúc (AT=0)" : "Scenario: All arrive at t=0"}</option>
          </select>
          ${
            algo === "rr"
              ? `<label class="ilab-label" style="flex-direction:row;align-items:center;gap:8px;margin:0">
                  <span>q = <strong>${quantum}</strong></span>
                  <input type="range" id="cpu-q" min="1" max="5" value="${quantum}" />
                </label>`
              : ""
          }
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
            ${codeHtml}
          </div>
        </div>

        <div class="lab-actions" style="margin-top:12px;">
          <button type="button" class="btn" data-cpu-prev>${isVi ? "Bước trước" : "Prev"}</button>
          <button type="button" class="btn btn-primary" data-cpu-next>${isVi ? "Bước tiếp" : "Next"}</button>
          <button type="button" class="btn" data-cpu-play>${timer ? (isVi ? "Tạm dừng" : "Pause") : (isVi ? "Chạy tự động" : "Auto-play")}</button>
          <button type="button" class="btn" data-cpu-reset>${isVi ? "Đặt lại" : "Reset"}</button>
          <div class="ilab-speed">
            ${[0.5, 1, 2, 4].map((sp) => `<button type="button" class="btn ${speed === sp ? "btn-primary" : ""}" data-cpu-spd="${sp}">${sp}x</button>`).join("")}
          </div>
        </div>

        <div class="ilab-kpi-grid" style="margin-top:12px;">
          <div class="ilab-kpi"><span class="ilab-kpi__k">${isVi ? "Chờ TB (Avg WT)" : "Avg Waiting Time"}</span><code class="ilab-kpi__v">${summary.avgWt.toFixed(2)}</code></div>
          <div class="ilab-kpi"><span class="ilab-kpi__k">${isVi ? "Hoàn tất TB (Avg TAT)" : "Avg Turnaround"}</span><code class="ilab-kpi__v">${summary.avgTat.toFixed(2)}</code></div>
          <div class="ilab-kpi"><span class="ilab-kpi__k">${isVi ? "Số lần đổi ngữ cảnh" : "Slices"}</span><code class="ilab-kpi__v">${summary.totalSlices}</code></div>
        </div>

        <div class="ilab-panel" style="margin-top:12px;">
          <div class="ilab-table-wrap">
            <table class="ilab-table">
              <thead>
                <tr>
                  <th>Process</th>
                  <th>AT (${isVi ? "Đến" : "Arrival"})</th>
                  <th>BT (${isVi ? "Cần chạy" : "Burst"})</th>
                  <th>CT (${isVi ? "Xong" : "Finish"})</th>
                  <th>TAT = CT − AT</th>
                  <th>WT = TAT − BT</th>
                </tr>
              </thead>
              <tbody>
                ${summary.rows
                  .map((r) => {
                    const isActive = st.runningId === r.id;
                    const doneCt = st.ctMap[r.id];
                    const showTat = doneCt !== null ? doneCt - r.at : "…";
                    const showWt = doneCt !== null ? doneCt - r.at - r.bt : "…";
                    return `<tr class="${isActive ? "ilab-sql-row-active" : doneCt !== null ? "ilab-sql-row-match" : ""}">
                      <td><strong style="color:${r.color}">${r.id}</strong></td>
                      <td>${r.at}</td>
                      <td>${r.bt}</td>
                      <td>${doneCt !== null ? doneCt : "…"}</td>
                      <td>${showTat}</td>
                      <td><strong>${showWt}</strong></td>
                    </tr>`;
                  })
                  .join("")}
              </tbody>
            </table>
          </div>
          <p class="ilab-hint" style="margin:8px 0 0;">
            ${isVi
              ? "Mẹo hiểu nhanh: TAT = tổng thời gian từ lúc đến (AT) đến lúc xong (CT). WT = phần thời gian ngồi chờ trong hàng đợi (TAT − BT)."
              : "Quick tip: TAT = total time from arrival to finish (CT − AT). WT = time spent waiting in queue (TAT − BT)."}
          </p>
        </div>`;

      root.querySelectorAll("[data-cpu-algo]").forEach((b) =>
        b.addEventListener("click", () => {
          stop();
          algo = b.dataset.cpuAlgo;
          summary = buildTrace();
          render();
        }),
      );
      root.querySelector("[data-cpu-preset]")?.addEventListener("change", (e) => {
        stop();
        presetKey = e.target.value;
        summary = buildTrace();
        render();
      });
      root.querySelector("#cpu-q")?.addEventListener("input", (e) => {
        stop();
        quantum = Number(e.target.value);
        summary = buildTrace();
        render();
      });
      root.querySelector("[data-cpu-prev]")?.addEventListener("click", () => {
        stop();
        stepIdx = Math.max(0, stepIdx - 1);
        render();
      });
      root.querySelector("[data-cpu-next]")?.addEventListener("click", () => {
        stop();
        stepIdx = Math.min(steps.length - 1, stepIdx + 1);
        render();
      });
      root.querySelector("[data-cpu-reset]")?.addEventListener("click", () => {
        stop();
        stepIdx = 0;
        render();
      });
      root.querySelector("[data-cpu-play]")?.addEventListener("click", () => {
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
        }, Math.round(1050 / speed));
        render();
      });
      root.querySelectorAll("[data-cpu-spd]").forEach((b) =>
        b.addEventListener("click", () => {
          speed = Number(b.dataset.cpuSpd) || 1;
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
            }, Math.round(1050 / speed));
          }
          render();
        }),
      );
    }

    render();
    return stop;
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
    let timer = null;

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function render() {
      const margin = price - vc;
      const bepValid = margin > 0;
      const bepUnits = bepValid ? (fc * 1000) / margin : 0;
      const bepRev = bepValid ? (bepUnits * price) / 1000 : 0;
      const maxQ = Math.max(1000, Math.ceil(((bepValid ? bepUnits : 600) * 1.6) / 100) * 100, qty + 100);
      const maxY = Math.max((maxQ * price) / 1000, fc + (maxQ * vc) / 1000, 100) * 1.08;

      const x0 = 60, y0 = 236, pw = 660, ph = 196;
      const sx = (q) => x0 + (q / maxQ) * pw;
      const sy = (v) => y0 - (v / maxY) * ph;

      const revAtQ = (qty * price) / 1000;
      const costAtQ = fc + (qty * vc) / 1000;
      const profit = revAtQ - costAtQ;
      const bx = bepValid ? sx(Math.min(bepUnits, maxQ)) : x0;
      const by = bepValid ? sy(Math.min(bepRev, maxY)) : y0;
      const qx = sx(Math.min(qty, maxQ));
      const ry = sy(Math.min(revAtQ, maxY));
      const cy = sy(Math.min(costAtQ, maxY));

      const activeLine = !bepValid ? 0 : Math.abs(profit) < 0.5 ? 2 : profit > 0 ? 3 : 4;
      const formulaLines = [
        `Biên đóng góp (CM) = P − VC = ${price} − ${vc} = ${margin}k`,
        bepValid ? `BEP = FC / CM = ${fc * 1000}k / ${margin}k = ${Math.round(bepUnits)} sp` : `BEP: Không hòa vốn (P ≤ VC!)`,
        `Tại Q = ${qty} → Doanh thu = ${revAtQ.toFixed(1)}tr | Tổng chi = ${costAtQ.toFixed(1)}tr`,
        `Lợi nhuận = ${profit >= 0 ? "+" : ""}${profit.toFixed(1)}tr ${profit > 0 ? "(CÓ LÃI)" : profit < 0 ? "(ĐANG LỖ)" : "(HÒA VỐN)"}`,
        isVi ? `Mẹo: Mỗi sp bán thêm sau BEP lãi đúng ${margin}k!` : `Tip: Each unit past BEP nets +${margin}k!`,
      ];

      const lossPoly = bepValid ? `${sx(0)},${sy(fc)} ${bx},${by} ${sx(0)},${sy(0)}` : "";
      const profPoly = bepValid ? `${bx},${by} ${sx(maxQ)},${sy((maxQ * price) / 1000)} ${sx(maxQ)},${sy(fc + (maxQ * vc) / 1000)}` : "";

      const svg = `<svg viewBox="0 0 760 278" width="100%" style="background:#0a0f17;border-radius:12px;border:1px solid var(--border);" role="img" aria-label="Break-Even Chart">
        <line x1="${x0}" y1="${y0}" x2="${x0 + pw}" y2="${y0}" stroke="#475569" stroke-width="1.5" />
        <line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - ph}" stroke="#475569" stroke-width="1.5" />
        ${bepValid ? `<polygon points="${lossPoly}" fill="rgba(239,68,68,0.14)" /><polygon points="${profPoly}" fill="rgba(34,197,94,0.16)" />` : ""}
        <line x1="${x0}" y1="${sy(fc)}" x2="${x0 + pw}" y2="${sy(fc)}" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 5" />
        <text x="${x0 + 8}" y="${sy(fc) - 6}" fill="#94a3b8" font-size="11">FC = ${fc}tr</text>
        <line x1="${x0}" y1="${sy(0)}" x2="${sx(maxQ)}" y2="${sy((maxQ * price) / 1000)}" stroke="#22c55e" stroke-width="2.5" />
        <line x1="${x0}" y1="${sy(fc)}" x2="${sx(maxQ)}" y2="${sy(fc + (maxQ * vc) / 1000)}" stroke="#f59e0b" stroke-width="2.5" />
        <text x="${sx(maxQ) - 8}" y="${sy((maxQ * price) / 1000) - 8}" text-anchor="end" fill="#22c55e" font-size="11.5" font-weight="700">${isVi ? "Doanh thu" : "Revenue"}</text>
        <text x="${sx(maxQ) - 8}" y="${sy(fc + (maxQ * vc) / 1000) + 15}" text-anchor="end" fill="#f59e0b" font-size="11.5" font-weight="700">${isVi ? "Tổng chi" : "Total Cost"}</text>
        ${bepValid ? `<line x1="${bx}" y1="${by}" x2="${bx}" y2="${y0}" stroke="#53d4e3" stroke-width="1.5" stroke-dasharray="4 3" />
          <circle cx="${bx}" cy="${by}" r="7" fill="#53d4e3" stroke="#082428" stroke-width="2" />
          <text x="${bx}" y="${by - 12}" text-anchor="middle" fill="#53d4e3" font-size="11.5" font-weight="700">BEP (${Math.round(bepUnits)} sp)</text>` : ""}
        <line x1="${qx}" y1="${Math.min(ry, cy)}" x2="${qx}" y2="${y0}" stroke="${profit >= 0 ? "#22c55e" : "#ef4444"}" stroke-width="2" />
        <circle cx="${qx}" cy="${ry}" r="5" fill="#22c55e" />
        <circle cx="${qx}" cy="${cy}" r="5" fill="#f59e0b" />
        <text x="${qx}" y="${y0 + 18}" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="700">Q=${qty}</text>
        <text x="${x0 + pw}" y="${y0 + 34}" text-anchor="end" fill="#94a3b8" font-size="11">${isVi ? "Sản lượng (Q)" : "Quantity (Q)"}</text>
        <text x="${x0 - 8}" y="${y0 - ph + 8}" text-anchor="end" fill="#94a3b8" font-size="11">tr đ</text>
      </svg>`;

      root.innerHTML = `
        <div class="lab-stage__head">
          <div>
            <h2 class="lab-stage__title">${isVi ? "Phân tích Điểm hòa vốn trực quan (Break-Even)" : "Interactive Break-Even Simulator"}</h2>
            <p class="lab-stage__caption">${isVi ? "Kéo thanh trượt hoặc chạy tự động sản lượng Q để thấy vùng LỖ chuyển sang vùng LÃI ngay trên đồ thị." : "Adjust sliders or animate Q to see loss turn into profit past the break-even point."}</p>
          </div>
          <span class="pill is-accent">Biz</span>
        </div>

        <div class="ilab-controls">
          <button type="button" class="btn" data-bep-pre="cafe">${isVi ? "Quán cà phê" : "Coffee Shop"}</button>
          <button type="button" class="btn" data-bep-pre="saas">${isVi ? "Gói SaaS / Khóa học" : "SaaS / Course"}</button>
          <button type="button" class="btn" data-bep-pre="factory">${isVi ? "Xưởng sản xuất" : "Small Factory"}</button>
          <button type="button" class="btn btn-primary" data-bep-play>${timer ? (isVi ? "Tạm dừng Q" : "Pause Q") : (isVi ? "Chạy thử Q (0 → Max)" : "Animate Q")}</button>
        </div>

        <div class="ilab-cockpit">
          <div>
            ${svg}
            <div class="ilab-two-col" style="margin-top:12px;">
              <label class="ilab-label"><span>${isVi ? "Định phí (FC)" : "Fixed Cost"}: <strong>${fc} tr</strong></span><input type="range" id="bep-fc" min="20" max="300" step="10" value="${fc}" /></label>
              <label class="ilab-label"><span>${isVi ? "Giá bán (P)" : "Price"}: <strong>${price} k</strong></span><input type="range" id="bep-p" min="100" max="1000" step="25" value="${price}" /></label>
              <label class="ilab-label"><span>${isVi ? "Biến phí (VC)" : "Var Cost"}: <strong>${vc} k</strong></span><input type="range" id="bep-vc" min="50" max="800" step="25" value="${vc}" /></label>
              <label class="ilab-label"><span>${isVi ? "Sản lượng (Q)" : "Quantity"}: <strong>${qty} sp</strong></span><input type="range" id="bep-q" min="0" max="${maxQ}" step="25" value="${qty}" /></label>
            </div>
          </div>
          <div class="ilab-code-panel">
            <div class="ilab-code-head">${isVi ? "Công thức tính sống" : "Live Formula Trace"}</div>
            ${formulaLines.map((ln, i) => `<div class="code-line ${i === activeLine ? "is-active" : ""}"><span>${i + 1}</span><code>${esc(ln)}</code></div>`).join("")}
          </div>
        </div>

        <div class="ilab-kpi-grid" style="margin-top:12px;">
          <div class="ilab-kpi"><span class="ilab-kpi__k">${isVi ? "Điểm hòa vốn (BEP)" : "Break-Even Units"}</span><code class="ilab-kpi__v">${bepValid ? `${Math.round(bepUnits)} sp` : "∞"}</code></div>
          <div class="ilab-kpi"><span class="ilab-kpi__k">${isVi ? "Doanh thu hòa vốn" : "BEP Revenue"}</span><code class="ilab-kpi__v">${bepValid ? `${bepRev.toFixed(1)} tr` : "—"}</code></div>
          <div class="ilab-kpi"><span class="ilab-kpi__k">${isVi ? "Lãi / Lỗ tại Q" : "Profit / Loss"}</span><code class="ilab-kpi__v" style="color:${profit >= 0 ? "#22c55e" : "#ef4444"}">${profit >= 0 ? "+" : ""}${profit.toFixed(1)} tr</code></div>
        </div>`;

      root.querySelector("#bep-fc")?.addEventListener("input", (e) => { stop(); fc = Number(e.target.value); render(); });
      root.querySelector("#bep-p")?.addEventListener("input", (e) => { stop(); price = Number(e.target.value); render(); });
      root.querySelector("#bep-vc")?.addEventListener("input", (e) => { stop(); vc = Number(e.target.value); render(); });
      root.querySelector("#bep-q")?.addEventListener("input", (e) => { stop(); qty = Number(e.target.value); render(); });
      root.querySelectorAll("[data-bep-pre]").forEach((b) =>
        b.addEventListener("click", () => {
          stop();
          const k = b.dataset.bepPre;
          if (k === "cafe") { fc = 60; price = 45; vc = 20; qty = 2600; }
          if (k === "saas") { fc = 120; price = 500; vc = 50; qty = 350; }
          if (k === "factory") { fc = 220; price = 800; vc = 450; qty = 750; }
          render();
        }),
      );
      root.querySelector("[data-bep-play]")?.addEventListener("click", () => {
        if (timer) { stop(); render(); return; }
        qty = 0;
        timer = setInterval(() => {
          qty += Math.max(20, Math.round(maxQ / 25));
          if (qty >= maxQ) {
            qty = maxQ;
            stop();
          }
          render();
        }, 180);
        render();
      });
    }

    render();
    return stop;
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


  // =========================================================================
  // 14. CORE: CPU INSTRUCTION CYCLE (FETCH -> DECODE -> EXECUTE -> MEM -> WB)
  // =========================================================================
  function mountCpuCycleLab(root, lang) {
    const isVi = lang === "vi";
    const INSTS = {
      add: {
        name: "ADD R1, R2 (R1=12, R2=8)",
        steps: [
          { stage: "FETCH", pc: "0x01", ir: "ADD R1, R2", alu: "IDLE", r1: 12, r2: 8, bus: "RAM→IR", line: 0, msg: isVi ? "PC trỏ ô 0x01 trong RAM → nạp lệnh 'ADD R1, R2' vào thanh ghi IR." : "PC fetches 'ADD R1, R2' from RAM[0x01] into IR." },
          { stage: "DECODE", pc: "0x02", ir: "ADD R1, R2", alu: "PREPARE +", r1: 12, r2: 8, bus: "IR→CU", line: 1, msg: isVi ? "Bộ điều khiển (CU) giải mã opcode ADD, xác định toán hạng R1 (12) và R2 (8)." : "Control Unit decodes ADD opcode with operands R1=12, R2=8." },
          { stage: "EXECUTE", pc: "0x02", ir: "ADD R1, R2", alu: "12 + 8 = 20", r1: 12, r2: 8, bus: "REG→ALU", line: 2, msg: isVi ? "ALU thực hiện phép cộng 12 + 8 = 20." : "ALU computes 12 + 8 = 20." },
          { stage: "WRITE-BACK", pc: "0x02", ir: "ADD R1, R2", alu: "DONE (20)", r1: 20, r2: 8, bus: "ALU→R1", line: 3, msg: isVi ? "Ghi kết quả 20 trở lại thanh ghi R1. Sẵn sàng chu trình lệnh kế tiếp!" : "Write result 20 back into register R1." },
        ],
      },
      load: {
        name: "LOAD R1, [0x10] (RAM[0x10]=99)",
        steps: [
          { stage: "FETCH", pc: "0x04", ir: "LOAD R1, [0x10]", alu: "IDLE", r1: 0, r2: 8, bus: "RAM→IR", line: 0, msg: isVi ? "Nạp lệnh LOAD từ địa chỉ PC=0x04 vào IR." : "Fetch LOAD instruction from PC=0x04 into IR." },
          { stage: "DECODE", pc: "0x05", ir: "LOAD R1, [0x10]", alu: "ADDR 0x10", r1: 0, r2: 8, bus: "IR→CU", line: 1, msg: isVi ? "CU nhận diện cần đọc ô nhớ RAM[0x10]." : "CU decodes memory address 0x10." },
          { stage: "EXECUTE", pc: "0x05", ir: "LOAD R1, [0x10]", alu: "READ [0x10]", r1: 0, r2: 8, bus: "RAM→BUS", line: 2, msg: isVi ? "Truy xuất RAM[0x10] qua data bus, nhận giá trị 99." : "Read RAM[0x10] = 99 over data bus." },
          { stage: "WRITE-BACK", pc: "0x05", ir: "LOAD R1, [0x10]", alu: "DONE (99)", r1: 99, r2: 8, bus: "BUS→R1", line: 3, msg: isVi ? "Nạp giá trị 99 vào thanh ghi R1!" : "Store 99 into register R1!" },
        ],
      },
    };
    const codeLines = [
      "1. FETCH:  IR = RAM[PC]; PC++",
      "2. DECODE: CU decodes opcode & operands",
      "3. EXEC:   ALU runs op / reads memory",
      "4. WB:     Register = result",
    ];
    let instKey = "add";
    let stepIdx = 0;
    let speed = 1;
    let timer = null;
    const stop = () => { if (timer) { clearInterval(timer); timer = null; } };

    function render() {
      const inst = INSTS[instKey];
      const st = inst.steps[Math.min(stepIdx, inst.steps.length - 1)];
      const activeBox = (name) => {
        const map = { FETCH: ["RAM", "IR"], DECODE: ["IR", "CU"], EXECUTE: ["ALU", "RAM"], "WRITE-BACK": ["REG", "ALU"] };
        return (map[st.stage] || []).includes(name);
      };
      const box = (x, y, w, h, id, title, val) => {
        const act = activeBox(id);
        return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${act ? "rgba(43,196,214,0.22)" : "rgba(15,23,42,0.85)"}" stroke="${act ? "#53d4e3" : "#334155"}" stroke-width="${act ? 2.5 : 1.5}" />
          <text x="${x + w / 2}" y="${y + 20}" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="700">${title}</text>
          <text x="${x + w / 2}" y="${y + 42}" text-anchor="middle" fill="${act ? "#fff" : "#cbd5e1"}" font-size="12.5" font-weight="700" font-family="monospace">${esc(val)}</text>`;
      };

      const svg = `<svg viewBox="0 0 700 220" width="100%" style="background:#0a0f17;border-radius:12px;border:1px solid var(--border);">
        <rect x="20" y="14" width="132" height="24" rx="6" fill="rgba(43,196,214,0.16)" stroke="#2BC4D6" />
        <text x="86" y="30" text-anchor="middle" fill="#53d4e3" font-size="11.5" font-weight="700">${st.stage}</text>
        ${box(36, 56, 130, 56, "IR", "PC / IR", `${st.pc} · ${st.ir.split(" ")[0]}`)}
        ${box(210, 56, 130, 56, "CU", "CONTROL UNIT", st.stage)}
        ${box(384, 56, 140, 56, "ALU", "ALU", st.alu)}
        ${box(556, 56, 118, 56, "REG", "REGISTERS", `R1=${st.r1} R2=${st.r2}`)}
        ${box(36, 144, 638, 54, "RAM", "MAIN MEMORY (RAM) · BUS", `${st.bus}   |   [0x01]: ADD R1,R2   ·   [0x04]: LOAD R1,[0x10]   ·   [0x10]: 99`)}
      </svg>`;

      root.innerHTML = `
        <div class="lab-stage__head">
          <div>
            <h2 class="lab-stage__title">${isVi ? "Chu trình lệnh CPU (Fetch → Decode → Execute)" : "CPU Instruction Cycle"}</h2>
            <p class="lab-stage__caption">${isVi ? "Xem dữ liệu chạy qua PC, IR, Control Unit, ALU, Registers và RAM theo từng nhịp." : "Trace instructions through PC, IR, CU, ALU, Registers, and RAM."}</p>
          </div>
          <span class="pill is-accent">Core</span>
        </div>
        <div class="ilab-controls">
          <button type="button" class="btn ${instKey === "add" ? "btn-primary" : ""}" data-cc-inst="add">${INSTS.add.name}</button>
          <button type="button" class="btn ${instKey === "load" ? "btn-primary" : ""}" data-cc-inst="load">${INSTS.load.name}</button>
        </div>
        <div class="ilab-cockpit">
          <div>
            ${svg}
            <div class="lab-note" style="margin-top:10px;"><strong>${isVi ? "Bước" : "Step"} ${stepIdx + 1}/${inst.steps.length}:</strong> ${esc(st.msg)}</div>
          </div>
          <div class="ilab-code-panel">
            <div class="ilab-code-head">${isVi ? "Chu trình đồng bộ" : "Cycle Steps"}</div>
            ${codeLines.map((ln, i) => `<div class="code-line ${i === st.line ? "is-active" : ""}"><span>${i + 1}</span><code>${esc(ln)}</code></div>`).join("")}
          </div>
        </div>
        <div class="lab-actions" style="margin-top:12px;">
          <button type="button" class="btn" data-cc-prev>${isVi ? "Bước trước" : "Prev"}</button>
          <button type="button" class="btn btn-primary" data-cc-next>${isVi ? "Bước tiếp" : "Next"}</button>
          <button type="button" class="btn" data-cc-play>${timer ? (isVi ? "Tạm dừng" : "Pause") : (isVi ? "Chạy tự động" : "Auto-play")}</button>
          <button type="button" class="btn" data-cc-reset>${isVi ? "Đặt lại" : "Reset"}</button>
          <div class="ilab-speed">${[0.5, 1, 2, 4].map((sp) => `<button type="button" class="btn ${speed === sp ? "btn-primary" : ""}" data-cc-spd="${sp}">${sp}x</button>`).join("")}</div>
        </div>`;

      root.querySelectorAll("[data-cc-inst]").forEach((b) => b.addEventListener("click", () => { stop(); instKey = b.dataset.ccInst; stepIdx = 0; render(); }));
      root.querySelector("[data-cc-prev]")?.addEventListener("click", () => { stop(); stepIdx = Math.max(0, stepIdx - 1); render(); });
      root.querySelector("[data-cc-next]")?.addEventListener("click", () => { stop(); stepIdx = Math.min(inst.steps.length - 1, stepIdx + 1); render(); });
      root.querySelector("[data-cc-reset]")?.addEventListener("click", () => { stop(); stepIdx = 0; render(); });
      root.querySelector("[data-cc-play]")?.addEventListener("click", () => {
        if (timer) { stop(); render(); return; }
        if (stepIdx >= inst.steps.length - 1) stepIdx = 0;
        timer = setInterval(() => {
          if (stepIdx >= inst.steps.length - 1) { stop(); render(); return; }
          stepIdx++; render();
        }, Math.round(1000 / speed));
        render();
      });
      root.querySelectorAll("[data-cc-spd]").forEach((b) => b.addEventListener("click", () => { speed = Number(b.dataset.ccSpd) || 1; render(); }));
    }
    render();
    return stop;
  }

  // =========================================================================
  // 15. CORE: DB TRANSACTION (ACID & ROLLBACK)
  // =========================================================================
  function mountDbTransactionLab(root, lang) {
    const isVi = lang === "vi";
    let failMode = false;
    let stepIdx = 0;
    let speed = 1;
    let timer = null;
    const stop = () => { if (timer) { clearInterval(timer); timer = null; } };

    function getSteps() {
      const s = [
        { a: 1000, b: 500, wal: "—", status: "ACTIVE", lock: true, line: 0, err: false, msg: isVi ? "Bắt đầu giao dịch chuyển 300 từ tài khoản A sang B (khóa dòng A & B)." : "BEGIN transaction transferring 300 from A to B." },
        { a: 700, b: 500, wal: "A:1000→700", status: "UNCOMMITTED", lock: true, line: 1, err: false, msg: isVi ? "Trừ 300 khỏi A (chưa lưu chính thức, đã ghi WAL log)." : "Debit 300 from A (logged to WAL, uncommitted)." },
      ];
      if (failMode) {
        s.push({ a: 700, b: 500, wal: "A:1000→700 | ERR!", status: "FAILED", lock: true, line: 2, err: true, msg: isVi ? "Lỗi hệ thống trước khi cộng tiền cho B! Nếu không có Atomicity, 300 sẽ bốc hơi!" : "Crash before crediting B! Atomicity must prevent lost money." });
        s.push({ a: 1000, b: 500, wal: "UNDO A→1000", status: "ROLLED BACK", lock: false, line: 4, err: false, msg: isVi ? "ROLLBACK hoàn tác toàn bộ: A quay về 1000, B vẫn 500 (đảm bảo ACID!)." : "ROLLBACK restores A=1000, B=500 (ACID preserved!)." });
      } else {
        s.push({ a: 700, b: 800, wal: "A→700, B→800", status: "UNCOMMITTED", lock: true, line: 2, err: false, msg: isVi ? "Cộng 300 vào B. Tổng tiền vẫn bảo toàn (700+800=1500)." : "Credit 300 to B. Total invariant preserved (1500)." });
        s.push({ a: 700, b: 800, wal: "FSYNC OK", status: "COMMITTED", lock: false, line: 3, err: false, msg: isVi ? "COMMIT thành công! Ghi bền vững xuống đĩa (Durability) và mở khóa." : "COMMIT flushed to disk (Durability). Locks released." });
      }
      return s;
    }

    const sqlLines = [
      "BEGIN TRANSACTION;",
      "  UPDATE acc SET bal = bal - 300 WHERE id='A';",
      "  UPDATE acc SET bal = bal + 300 WHERE id='B';",
      "COMMIT;    -- lưu vĩnh viễn",
      "ROLLBACK;  -- hoàn tác khi lỗi",
    ];

    function render() {
      const list = getSteps();
      stepIdx = Math.min(stepIdx, list.length - 1);
      const st = list[stepIdx];
      const svg = `<svg viewBox="0 0 680 186" width="100%" style="background:#0a0f17;border-radius:12px;border:1px solid var(--border);">
        <rect x="34" y="34" width="180" height="84" rx="12" fill="rgba(43,196,214,0.14)" stroke="${st.err ? "#ef4444" : "#53d4e3"}" stroke-width="2" />
        <text x="124" y="60" text-anchor="middle" fill="#94a3b8" font-size="11.5" font-weight="700">Account A ${st.lock ? "🔒" : ""}</text>
        <text x="124" y="96" text-anchor="middle" fill="#fff" font-size="24" font-weight="800">${st.a}</text>

        <rect x="466" y="34" width="180" height="84" rx="12" fill="rgba(34,197,94,0.14)" stroke="${st.err ? "#ef4444" : "#22c55e"}" stroke-width="2" />
        <text x="556" y="60" text-anchor="middle" fill="#94a3b8" font-size="11.5" font-weight="700">Account B ${st.lock ? "🔒" : ""}</text>
        <text x="556" y="96" text-anchor="middle" fill="#fff" font-size="24" font-weight="800">${st.b}</text>

        <line x1="220" y1="76" x2="458" y2="76" stroke="${st.err ? "#ef4444" : "#f59e0b"}" stroke-width="2.5" stroke-dasharray="${st.err ? "5 5" : "none"}" />
        <rect x="278" y="54" width="124" height="24" rx="6" fill="#0f172a" stroke="${st.err ? "#ef4444" : "#f59e0b"}" />
        <text x="340" y="70" text-anchor="middle" fill="${st.err ? "#f87171" : "#fbbf24"}" font-size="11.5" font-weight="700">${st.err ? "CRASH! ×" : "→ 300 →"}</text>

        <rect x="34" y="134" width="612" height="36" rx="8" fill="rgba(30,41,59,0.7)" stroke="#334155" />
        <text x="50" y="157" fill="#94a3b8" font-size="11.5" font-family="monospace">STATUS: <tspan fill="${st.err ? "#f87171" : "#53d4e3"}" font-weight="700">${st.status}</tspan>   |   WAL: <tspan fill="#e2e8f0">${st.wal}</tspan>   |   SUM: <tspan fill="#22c55e" font-weight="700">${st.a + st.b}</tspan></text>
      </svg>`;

      root.innerHTML = `
        <div class="lab-stage__head">
          <div>
            <h2 class="lab-stage__title">${isVi ? "Giao dịch CSDL & Bảo toàn ACID" : "DB Transaction & ACID Rollback"}</h2>
            <p class="lab-stage__caption">${isVi ? "Chuyển 300 từ A sang B, bật công tắc sập nguồn để xem ROLLBACK bảo vệ dữ liệu." : "Transfer 300 A→B and toggle failure to see ACID rollback protect consistency."}</p>
          </div>
          <span class="pill is-accent">Core</span>
        </div>
        <div class="ilab-controls">
          <label class="ilab-toggle-label"><input type="checkbox" data-tx-fail ${failMode ? "checked" : ""} /> ${isVi ? "Mô phỏng lỗi giữa chừng (Crash → Rollback)" : "Simulate Crash → Rollback"}</label>
        </div>
        <div class="ilab-cockpit">
          <div>
            ${svg}
            <div class="lab-note ${st.err ? "is-chaos" : ""}" style="margin-top:10px;"><strong>${isVi ? "Bước" : "Step"} ${stepIdx + 1}/${list.length}:</strong> ${esc(st.msg)}</div>
          </div>
          <div class="ilab-code-panel">
            <div class="ilab-code-head">SQL Transaction</div>
            ${sqlLines.map((ln, i) => `<div class="code-line ${i === st.line ? "is-active" : ""}"><span>${i + 1}</span><code>${esc(ln)}</code></div>`).join("")}
          </div>
        </div>
        <div class="lab-actions" style="margin-top:12px;">
          <button type="button" class="btn" data-tx-prev>${isVi ? "Bước trước" : "Prev"}</button>
          <button type="button" class="btn btn-primary" data-tx-next>${isVi ? "Bước tiếp" : "Next"}</button>
          <button type="button" class="btn" data-tx-play>${timer ? (isVi ? "Tạm dừng" : "Pause") : (isVi ? "Chạy tự động" : "Auto-play")}</button>
          <button type="button" class="btn" data-tx-reset>${isVi ? "Đặt lại" : "Reset"}</button>
          <div class="ilab-speed">${[0.5, 1, 2, 4].map((sp) => `<button type="button" class="btn ${speed === sp ? "btn-primary" : ""}" data-tx-spd="${sp}">${sp}x</button>`).join("")}</div>
        </div>`;

      root.querySelector("[data-tx-fail]")?.addEventListener("change", (e) => { stop(); failMode = Boolean(e.target.checked); stepIdx = 0; render(); });
      root.querySelector("[data-tx-prev]")?.addEventListener("click", () => { stop(); stepIdx = Math.max(0, stepIdx - 1); render(); });
      root.querySelector("[data-tx-next]")?.addEventListener("click", () => { stop(); stepIdx = Math.min(list.length - 1, stepIdx + 1); render(); });
      root.querySelector("[data-tx-reset]")?.addEventListener("click", () => { stop(); stepIdx = 0; render(); });
      root.querySelector("[data-tx-play]")?.addEventListener("click", () => {
        if (timer) { stop(); render(); return; }
        if (stepIdx >= list.length - 1) stepIdx = 0;
        timer = setInterval(() => {
          const cur = getSteps();
          if (stepIdx >= cur.length - 1) { stop(); render(); return; }
          stepIdx++; render();
        }, Math.round(1050 / speed));
        render();
      });
      root.querySelectorAll("[data-tx-spd]").forEach((b) => b.addEventListener("click", () => { speed = Number(b.dataset.txSpd) || 1; render(); }));
    }
    render();
    return stop;
  }

  // =========================================================================
  // 16. CORE: TCP/IP PACKET ENCAPSULATION
  // =========================================================================
  function mountTcpIpPacketLab(root, lang) {
    const isVi = lang === "vi";
    const steps = [
      { layer: 0, dir: "TX", pills: [["HTTP GET", "#a78bfa"]], msg: isVi ? "Tầng Ứng dụng tạo dữ liệu HTTP GET /index.html." : "Application layer creates HTTP payload." },
      { layer: 1, dir: "TX", pills: [["TCP Hdr", "#f59e0b"], ["HTTP GET", "#a78bfa"]], msg: isVi ? "Tầng Giao vận (Transport) bọc TCP Header (Port 443, seq, ack) → Segment." : "Transport wraps TCP header (Segment)." },
      { layer: 2, dir: "TX", pills: [["IP Hdr", "#2BC4D6"], ["TCP Hdr", "#f59e0b"], ["HTTP GET", "#a78bfa"]], msg: isVi ? "Tầng Mạng (Internet) bọc IP Header (Src/Dst IP) → Packet." : "Internet wraps IP header (Packet)." },
      { layer: 3, dir: "TX", pills: [["ETH", "#22c55e"], ["IP Hdr", "#2BC4D6"], ["TCP Hdr", "#f59e0b"], ["HTTP GET", "#a78bfa"], ["FCS", "#64748b"]], msg: isVi ? "Tầng Liên kết (Link) bọc MAC/ETH Header + đuôi FCS → Frame gửi qua cáp/Wi-Fi!" : "Link wraps ETH header + FCS trailer (Frame)." },
      { layer: 2, dir: "RX", pills: [["IP Hdr", "#2BC4D6"], ["TCP Hdr", "#f59e0b"], ["HTTP GET", "#a78bfa"]], msg: isVi ? "Phía nhận bóc ETH/FCS sau khi kiểm tra đúng MAC & không lỗi bit." : "Receiver strips ETH/FCS after checksum." },
      { layer: 1, dir: "RX", pills: [["TCP Hdr", "#f59e0b"], ["HTTP GET", "#a78bfa"]], msg: isVi ? "Bóc IP Header khi đến đúng IP đích, chuyển Segment lên TCP." : "Receiver strips IP header." },
      { layer: 0, dir: "RX", pills: [["HTTP GET", "#a78bfa"]], msg: isVi ? "Bóc TCP Header, giao đúng HTTP GET cho web server xử lý!" : "Receiver strips TCP header → delivers HTTP data!" },
    ];
    const layerNames = ["Application (HTTP)", "Transport (TCP)", "Internet (IP)", "Link (Ethernet/Wi-Fi)"];
    let stepIdx = 0;
    let speed = 1;
    let timer = null;
    const stop = () => { if (timer) { clearInterval(timer); timer = null; } };

    function render() {
      const st = steps[stepIdx];
      const layersSvg = layerNames
        .map((n, i) => {
          const y = 26 + i * 42;
          const act = i === st.layer;
          return `<rect x="28" y="${y}" width="210" height="32" rx="8" fill="${act ? "rgba(43,196,214,0.22)" : "rgba(15,23,42,0.8)"}" stroke="${act ? "#53d4e3" : "#334155"}" stroke-width="${act ? 2.5 : 1}" />
            <text x="133" y="${y + 21}" text-anchor="middle" fill="${act ? "#fff" : "#94a3b8"}" font-size="11.5" font-weight="700">${n}</text>`;
        })
        .join("");

      let px = 278;
      const pillsSvg = st.pills
        .map(([lbl, col]) => {
          const w = 74;
          const svgP = `<rect x="${px}" y="82" width="${w}" height="44" rx="8" fill="${col}" opacity="0.88" />
            <text x="${px + w / 2}" y="109" text-anchor="middle" fill="#082428" font-size="11.5" font-weight="800">${lbl}</text>`;
          px += w + 5;
          return svgP;
        })
        .join("");

      const svg = `<svg viewBox="0 0 700 202" width="100%" style="background:#0a0f17;border-radius:12px;border:1px solid var(--border);">
        ${layersSvg}
        <text x="470" y="56" text-anchor="middle" fill="#53d4e3" font-size="12" font-weight="700">${st.dir === "TX" ? (isVi ? "ĐÓNG GÓI (Encapsulation ↓)" : "ENCAPSULATION ↓") : (isVi ? "MỞ GÓI (Decapsulation ↑)" : "DECAPSULATION ↑")}</text>
        ${pillsSvg}
        <text x="470" y="152" text-anchor="middle" fill="#64748b" font-size="11">${isVi ? "Số lớp Header đang bọc:" : "Active headers:"} ${st.pills.length - 1}</text>
      </svg>`;

      root.innerHTML = `
        <div class="lab-stage__head">
          <div>
            <h2 class="lab-stage__title">${isVi ? "Đóng gói & Mở gói tin TCP/IP" : "TCP/IP Packet Encapsulation"}</h2>
            <p class="lab-stage__caption">${isVi ? "Theo dõi từng lớp Header được bọc vào khi gửi và bóc ra ở phía nhận." : "Watch headers get wrapped on send and stripped on receive across 4 layers."}</p>
          </div>
          <span class="pill is-accent">Core</span>
        </div>
        <div class="ilab-cockpit">
          <div>
            ${svg}
            <div class="lab-note" style="margin-top:10px;"><strong>${isVi ? "Bước" : "Step"} ${stepIdx + 1}/${steps.length}:</strong> ${esc(st.msg)}</div>
          </div>
          <div class="ilab-code-panel">
            <div class="ilab-code-head">${isVi ? "4 tầng TCP/IP" : "TCP/IP Stack"}</div>
            ${layerNames.map((ln, i) => `<div class="code-line ${i === st.layer ? "is-active" : ""}"><span>${i + 1}</span><code>${esc(ln)}</code></div>`).join("")}
          </div>
        </div>
        <div class="lab-actions" style="margin-top:12px;">
          <button type="button" class="btn" data-tp-prev>${isVi ? "Bước trước" : "Prev"}</button>
          <button type="button" class="btn btn-primary" data-tp-next>${isVi ? "Bước tiếp" : "Next"}</button>
          <button type="button" class="btn" data-tp-play>${timer ? (isVi ? "Tạm dừng" : "Pause") : (isVi ? "Chạy tự động" : "Auto-play")}</button>
          <button type="button" class="btn" data-tp-reset>${isVi ? "Đặt lại" : "Reset"}</button>
          <div class="ilab-speed">${[0.5, 1, 2, 4].map((sp) => `<button type="button" class="btn ${speed === sp ? "btn-primary" : ""}" data-tp-spd="${sp}">${sp}x</button>`).join("")}</div>
        </div>`;

      root.querySelector("[data-tp-prev]")?.addEventListener("click", () => { stop(); stepIdx = Math.max(0, stepIdx - 1); render(); });
      root.querySelector("[data-tp-next]")?.addEventListener("click", () => { stop(); stepIdx = Math.min(steps.length - 1, stepIdx + 1); render(); });
      root.querySelector("[data-tp-reset]")?.addEventListener("click", () => { stop(); stepIdx = 0; render(); });
      root.querySelector("[data-tp-play]")?.addEventListener("click", () => {
        if (timer) { stop(); render(); return; }
        if (stepIdx >= steps.length - 1) stepIdx = 0;
        timer = setInterval(() => {
          if (stepIdx >= steps.length - 1) { stop(); render(); return; }
          stepIdx++; render();
        }, Math.round(950 / speed));
        render();
      });
      root.querySelectorAll("[data-tp-spd]").forEach((b) => b.addEventListener("click", () => { speed = Number(b.dataset.tpSpd) || 1; render(); }));
    }
    render();
    return stop;
  }

  // =========================================================================
  // 17. CORE: CRITICAL PATH METHOD (CPM)
  // =========================================================================
  function mountCriticalPathLab(root, lang) {
    const isVi = lang === "vi";
    let delayC = false;
    let stepIdx = 0;
    let speed = 1;
    let timer = null;
    const stop = () => { if (timer) { clearInterval(timer); timer = null; } };

    function compute() {
      const d = { A: 2, B: 5, C: delayC ? 8 : 3, D: 4, E: 2, F: 2 };
      const es = { A: 0 };
      const ef = { A: d.A };
      es.B = ef.A; ef.B = es.B + d.B;
      es.C = ef.A; ef.C = es.C + d.C;
      es.D = ef.B; ef.D = es.D + d.D;
      es.E = ef.C; ef.E = es.E + d.E;
      es.F = Math.max(ef.D, ef.E); ef.F = es.F + d.F;
      const total = ef.F;
      const lf = { F: total };
      const ls = { F: total - d.F };
      lf.D = ls.F; ls.D = lf.D - d.D;
      lf.E = ls.F; ls.E = lf.E - d.E;
      lf.B = ls.D; ls.B = lf.B - d.B;
      lf.C = ls.E; ls.C = lf.C - d.C;
      lf.A = Math.min(ls.B, ls.C); ls.A = lf.A - d.A;
      const slack = {};
      Object.keys(d).forEach((k) => (slack[k] = ls[k] - es[k]));
      return { d, es, ef, ls, lf, slack, total };
    }

    const codeLines = [
      "1. Forward Pass: ES = max(pred.EF), EF = ES + D",
      "2. Total Project Duration = EF(Finish)",
      "3. Backward Pass: LF = min(succ.LS), LS = LF - D",
      "4. Slack = LS - ES (Slack == 0 => Đường găng!)",
    ];

    function render() {
      const c = compute();
      const steps = [
        { hi: ["A", "B", "C"], showBack: false, line: 0, msg: isVi ? `Forward Pass: Tính thời gian sớm nhất từ A (${c.d.A}) → B (${c.ef.B}), C (${c.ef.C}).` : `Forward pass from A to B & C.` },
        { hi: ["D", "E", "F"], showBack: false, line: 1, msg: isVi ? `Tổng thời gian dự án = ${c.total} ngày (F kết thúc ở ${c.ef.F}).` : `Total project duration = ${c.total} days.` },
        { hi: ["F", "D", "E", "B", "C", "A"], showBack: true, line: 2, msg: isVi ? `Backward Pass: Tính LS/LF từ cuối về đầu để tìm độ trễ Slack.` : `Backward pass computes LS/LF and Slack.` },
        { hi: Object.keys(c.d).filter((k) => c.slack[k] === 0), showBack: true, line: 3, msg: isVi ? `Đường găng (Slack=0): ${delayC ? "A → C → E → F" : "A → B → D → F"} (${c.total} ngày). Chậm 1 ngày là trễ cả dự án!` : `Critical path (Slack=0): ${delayC ? "A→C→E→F" : "A→B→D→F"} (${c.total}d).` },
      ];
      stepIdx = Math.min(stepIdx, steps.length - 1);
      const st = steps[stepIdx];
      const pos = { A: [40, 82], B: [185, 24], C: [185, 138], D: [350, 24], E: [350, 138], F: [520, 82] };
      const edges = [["A", "B"], ["A", "C"], ["B", "D"], ["C", "E"], ["D", "F"], ["E", "F"]];

      const edgesSvg = edges
        .map(([u, v]) => {
          const isCrit = st.showBack && stepIdx === 3 && c.slack[u] === 0 && c.slack[v] === 0;
          return `<line x1="${pos[u][0] + 104}" y1="${pos[u][1] + 28}" x2="${pos[v][0]}" y2="${pos[v][1] + 28}" stroke="${isCrit ? "#ef4444" : "#475569"}" stroke-width="${isCrit ? 3.5 : 2}" />`;
        })
        .join("");

      const nodesSvg = Object.keys(pos)
        .map((k) => {
          const [x, y] = pos[k];
          const isCrit = st.showBack && stepIdx === 3 && c.slack[k] === 0;
          const isHi = st.hi.includes(k);
          const stroke = isCrit ? "#ef4444" : isHi ? "#53d4e3" : "#334155";
          return `<rect x="${x}" y="${y}" width="104" height="56" rx="10" fill="${isCrit ? "rgba(239,68,68,0.18)" : "rgba(15,23,42,0.9)"}" stroke="${stroke}" stroke-width="${isCrit || isHi ? 2.5 : 1.5}" />
            <text x="${x + 52}" y="${y + 20}" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="700">${k} (${c.d[k]}d)</text>
            <text x="${x + 52}" y="${y + 36}" text-anchor="middle" fill="#94a3b8" font-size="10">ES:${c.es[k]} EF:${c.ef[k]}</text>
            ${st.showBack ? `<text x="${x + 52}" y="${y + 49}" text-anchor="middle" fill="${c.slack[k] === 0 ? "#f87171" : "#22c55e"}" font-size="10" font-weight="700">Slack: ${c.slack[k]}</text>` : ""}`;
        })
        .join("");

      root.innerHTML = `
        <div class="lab-stage__head">
          <div>
            <h2 class="lab-stage__title">${isVi ? "Đường găng dự án (CPM)" : "Critical Path Method (CPM)"}</h2>
            <p class="lab-stage__caption">${isVi ? "Thử làm trễ việc C từ 3 ngày lên 8 ngày để xem đường găng tự động nhảy nhánh!" : "Delay task C from 3d to 8d to watch the critical path flip!"}</p>
          </div>
          <span class="pill is-accent">Core</span>
        </div>
        <div class="ilab-controls">
          <label class="ilab-toggle-label"><input type="checkbox" data-cpm-delay ${delayC ? "checked" : ""} /> ${isVi ? "Làm trễ việc C (3d → 8d)" : "Delay task C (3d → 8d)"}</label>
        </div>
        <div class="ilab-cockpit">
          <div>
            <svg viewBox="0 0 660 220" width="100%" style="background:#0a0f17;border-radius:12px;border:1px solid var(--border);">${edgesSvg}${nodesSvg}</svg>
            <div class="lab-note" style="margin-top:10px;"><strong>${isVi ? "Bước" : "Step"} ${stepIdx + 1}/${steps.length}:</strong> ${esc(st.msg)}</div>
          </div>
          <div class="ilab-code-panel">
            <div class="ilab-code-head">CPM Steps</div>
            ${codeLines.map((ln, i) => `<div class="code-line ${i === st.line ? "is-active" : ""}"><span>${i + 1}</span><code>${esc(ln)}</code></div>`).join("")}
          </div>
        </div>
        <div class="lab-actions" style="margin-top:12px;">
          <button type="button" class="btn" data-cpm-prev>${isVi ? "Bước trước" : "Prev"}</button>
          <button type="button" class="btn btn-primary" data-cpm-next>${isVi ? "Bước tiếp" : "Next"}</button>
          <button type="button" class="btn" data-cpm-play>${timer ? (isVi ? "Tạm dừng" : "Pause") : (isVi ? "Chạy tự động" : "Auto-play")}</button>
          <button type="button" class="btn" data-cpm-reset>${isVi ? "Đặt lại" : "Reset"}</button>
          <div class="ilab-speed">${[0.5, 1, 2, 4].map((sp) => `<button type="button" class="btn ${speed === sp ? "btn-primary" : ""}" data-cpm-spd="${sp}">${sp}x</button>`).join("")}</div>
        </div>`;

      root.querySelector("[data-cpm-delay]")?.addEventListener("change", (e) => { stop(); delayC = Boolean(e.target.checked); render(); });
      root.querySelector("[data-cpm-prev]")?.addEventListener("click", () => { stop(); stepIdx = Math.max(0, stepIdx - 1); render(); });
      root.querySelector("[data-cpm-next]")?.addEventListener("click", () => { stop(); stepIdx = Math.min(steps.length - 1, stepIdx + 1); render(); });
      root.querySelector("[data-cpm-reset]")?.addEventListener("click", () => { stop(); stepIdx = 0; render(); });
      root.querySelector("[data-cpm-play]")?.addEventListener("click", () => {
        if (timer) { stop(); render(); return; }
        if (stepIdx >= steps.length - 1) stepIdx = 0;
        timer = setInterval(() => {
          if (stepIdx >= steps.length - 1) { stop(); render(); return; }
          stepIdx++; render();
        }, Math.round(1050 / speed));
        render();
      });
      root.querySelectorAll("[data-cpm-spd]").forEach((b) => b.addEventListener("click", () => { speed = Number(b.dataset.cpmSpd) || 1; render(); }));
    }
    render();
    return stop;
  }

  // =========================================================================
  // 18. CORE: INCIDENT MANAGEMENT FLOW (ITSM)
  // =========================================================================
  function mountIncidentFlowLab(root, lang) {
    const isVi = lang === "vi";
    let sev = "P1";
    let stepIdx = 0;
    let speed = 1;
    let timer = null;
    const stop = () => { if (timer) { clearInterval(timer); timer = null; } };

    const stages = [
      { id: "Detect", vi: "Phát hiện", descVi: "Alert tự động / người dùng báo lỗi.", descEn: "Monitoring alert or user ticket." },
      { id: "Triage", vi: "Phân loại", descVi: "Đánh giá mức ảnh hưởng & gán độ ưu tiên.", descEn: "Assess impact & assign priority." },
      { id: "Diagnose", vi: "Điều tra", descVi: "L1 xử lý nhanh hoặc leo thang L2/L3.", descEn: "L1 checks or escalates to L2/L3." },
      { id: "Recover", vi: "Khôi phục", descVi: "Áp dụng Workaround/Hotfix để dịch vụ chạy lại ngay.", descEn: "Apply workaround/fix to restore SLA." },
      { id: "Close", vi: "Đóng & PIR", descVi: "Xác nhận ổn định và viết Post-Incident Review.", descEn: "Verify & write Post-Incident Review." },
    ];

    function render() {
      const sla = sev === "P1" ? "15 min resp · 1h fix" : "4h resp · 24h fix";
      const tier = sev === "P1" ? "War Room (L3 + Lead)" : "Helpdesk (L1)";
      const nodes = stages
        .map((s, i) => {
          const x = 24 + i * 134;
          const act = i === stepIdx;
          const done = i < stepIdx;
          const stroke = act ? (sev === "P1" ? "#ef4444" : "#53d4e3") : done ? "#22c55e" : "#334155";
          return `<rect x="${x}" y="58" width="114" height="62" rx="10" fill="${act ? "rgba(43,196,214,0.2)" : "rgba(15,23,42,0.85)"}" stroke="${stroke}" stroke-width="${act ? 2.5 : 1.5}" />
            <text x="${x + 57}" y="84" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">${isVi ? s.vi : s.id}</text>
            <text x="${x + 57}" y="103" text-anchor="middle" fill="#94a3b8" font-size="10">${done ? "✓ Done" : act ? "● Active" : `Step ${i + 1}`}</text>
            ${i < stages.length - 1 ? `<line x1="${x + 114}" y1="89" x2="${x + 134}" y2="89" stroke="#64748b" stroke-width="2" />` : ""}`;
        })
        .join("");

      const svg = `<svg viewBox="0 0 700 176" width="100%" style="background:#0a0f17;border-radius:12px;border:1px solid var(--border);">
        <rect x="24" y="14" width="210" height="24" rx="6" fill="${sev === "P1" ? "rgba(239,68,68,0.2)" : "rgba(43,196,214,0.16)"}" stroke="${sev === "P1" ? "#ef4444" : "#2BC4D6"}" />
        <text x="129" y="30" text-anchor="middle" fill="${sev === "P1" ? "#f87171" : "#53d4e3"}" font-size="11.5" font-weight="700">${sev} · SLA: ${sla}</text>
        <text x="674" y="30" text-anchor="end" fill="#94a3b8" font-size="11.5">${isVi ? "Đội xử lý:" : "Owner:"} ${tier}</text>
        ${nodes}
      </svg>`;

      const st = stages[stepIdx];
      root.innerHTML = `
        <div class="lab-stage__head">
          <div>
            <h2 class="lab-stage__title">${isVi ? "Luồng xử lý sự cố (Incident Flow)" : "Incident Management Flow"}</h2>
            <p class="lab-stage__caption">${isVi ? "Chuyển giữa P1 (Khẩn cấp) và P3 (Nhẹ) để xem SLA và mức leo thang thay đổi." : "Toggle P1 vs P3 severity to see SLA targets and escalation change."}</p>
          </div>
          <span class="pill is-accent">Core</span>
        </div>
        <div class="ilab-controls">
          <button type="button" class="btn ${sev === "P1" ? "btn-danger" : ""}" data-inc-sev="P1">P1 Critical</button>
          <button type="button" class="btn ${sev === "P3" ? "btn-primary" : ""}" data-inc-sev="P3">P3 Minor</button>
        </div>
        <div class="ilab-cockpit">
          <div>
            ${svg}
            <div class="lab-note" style="margin-top:10px;"><strong>${isVi ? st.vi : st.id}:</strong> ${esc(isVi ? st.descVi : st.descEn)} (${tier})</div>
          </div>
          <div class="ilab-code-panel">
            <div class="ilab-code-head">Runbook (${sev})</div>
            ${stages.map((s, i) => `<div class="code-line ${i === stepIdx ? "is-active" : ""}"><span>${i + 1}</span><code>${esc(`${s.id}: ${isVi ? s.descVi : s.descEn}`)}</code></div>`).join("")}
          </div>
        </div>
        <div class="lab-actions" style="margin-top:12px;">
          <button type="button" class="btn" data-inc-prev>${isVi ? "Bước trước" : "Prev"}</button>
          <button type="button" class="btn btn-primary" data-inc-next>${isVi ? "Bước tiếp" : "Next"}</button>
          <button type="button" class="btn" data-inc-play>${timer ? (isVi ? "Tạm dừng" : "Pause") : (isVi ? "Chạy tự động" : "Auto-play")}</button>
          <button type="button" class="btn" data-inc-reset>${isVi ? "Đặt lại" : "Reset"}</button>
          <div class="ilab-speed">${[0.5, 1, 2, 4].map((sp) => `<button type="button" class="btn ${speed === sp ? "btn-primary" : ""}" data-inc-spd="${sp}">${sp}x</button>`).join("")}</div>
        </div>`;

      root.querySelectorAll("[data-inc-sev]").forEach((b) => b.addEventListener("click", () => { stop(); sev = b.dataset.incSev; render(); }));
      root.querySelector("[data-inc-prev]")?.addEventListener("click", () => { stop(); stepIdx = Math.max(0, stepIdx - 1); render(); });
      root.querySelector("[data-inc-next]")?.addEventListener("click", () => { stop(); stepIdx = Math.min(stages.length - 1, stepIdx + 1); render(); });
      root.querySelector("[data-inc-reset]")?.addEventListener("click", () => { stop(); stepIdx = 0; render(); });
      root.querySelector("[data-inc-play]")?.addEventListener("click", () => {
        if (timer) { stop(); render(); return; }
        if (stepIdx >= stages.length - 1) stepIdx = 0;
        timer = setInterval(() => {
          if (stepIdx >= stages.length - 1) { stop(); render(); return; }
          stepIdx++; render();
        }, Math.round(950 / speed));
        render();
      });
      root.querySelectorAll("[data-inc-spd]").forEach((b) => b.addEventListener("click", () => { speed = Number(b.dataset.incSpd) || 1; render(); }));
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
      "cpu-cycle",
      "db-transaction",
      "tcp-ip-packet",
      "breakeven-calc",
      "critical-path",
      "incident-flow",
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
      if (id === "cpu-cycle") return mountCpuCycleLab(el, lang);
      if (id === "db-transaction") return mountDbTransactionLab(el, lang);
      if (id === "tcp-ip-packet") return mountTcpIpPacketLab(el, lang);
      if (id === "breakeven-calc") return mountBreakEvenLab(el, lang);
      if (id === "critical-path") return mountCriticalPathLab(el, lang);
      if (id === "incident-flow") return mountIncidentFlowLab(el, lang);
      return () => {};
    },
  };
})();
