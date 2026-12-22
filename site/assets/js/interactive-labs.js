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
  function buildSortFrames(arr, algo, isVi) {
    const a = arr.slice();
    const frames = [];
    let comps = 0;
    let swaps = 0;

    const push = (active = [], swap = [], sorted = [], msg = "") => {
      frames.push({ arr: a.slice(), active, swap, sorted: sorted.slice(), comps, swaps, msg });
    };

    push(
      [],
      [],
      [],
      isVi ? `Mảng ban đầu (${a.length} phần tử). Nhấn Bước tiếp hoặc Chạy tự động.` : `Initial array (${a.length} items). Press Next or Auto-play.`,
    );

    if (algo === "bubble") {
      const done = [];
      for (let i = 0; i < a.length - 1; i++) {
        for (let j = 0; j < a.length - 1 - i; j++) {
          comps++;
          push([j, j + 1], [], done, isVi ? `So sánh ${a[j]} và ${a[j + 1]}` : `Compare ${a[j]} and ${a[j + 1]}`);
          if (a[j] > a[j + 1]) {
            [a[j], a[j + 1]] = [a[j + 1], a[j]];
            swaps++;
            push([], [j, j + 1], done, isVi ? `Hoán đổi để số lớn nổi sang phải` : `Swap so larger value bubbles right`);
          }
        }
        done.push(a.length - 1 - i);
      }
      done.push(0);
      push([], [], done, isVi ? "Hoàn tất Bubble Sort!" : "Bubble Sort complete!");
    } else if (algo === "selection") {
      const done = [];
      for (let i = 0; i < a.length - 1; i++) {
        let minIdx = i;
        for (let j = i + 1; j < a.length; j++) {
          comps++;
          push(
            [minIdx, j],
            [],
            done,
            isVi ? `Tìm nhỏ nhất: tạm giữ ${a[minIdx]}, đang xét ${a[j]}` : `Find minimum: current ${a[minIdx]}, checking ${a[j]}`,
          );
          if (a[j] < a[minIdx]) minIdx = j;
        }
        if (minIdx !== i) {
          [a[i], a[minIdx]] = [a[minIdx], a[i]];
          swaps++;
          push([], [i, minIdx], done, isVi ? `Đưa giá trị nhỏ nhất ${a[i]} về vị trí ${i}` : `Move min value ${a[i]} to index ${i}`);
        }
        done.push(i);
      }
      done.push(a.length - 1);
      push([], [], done, isVi ? "Hoàn tất Selection Sort!" : "Selection Sort complete!");
    } else if (algo === "quick") {
      const done = new Set();
      function qsort(lo, hi) {
        if (lo >= hi) {
          if (lo === hi) done.add(lo);
          return;
        }
        const pivot = a[hi];
        let p = lo;
        push([hi], [], Array.from(done), isVi ? `Chọn pivot = ${pivot} ở [${hi}], phân vùng [${lo}..${hi}]` : `Choose pivot = ${pivot} at [${hi}], partition [${lo}..${hi}]`);
        for (let j = lo; j < hi; j++) {
          comps++;
          push([j, hi], [], Array.from(done), isVi ? `So sánh ${a[j]} với pivot ${pivot}` : `Compare ${a[j]} with pivot ${pivot}`);
          if (a[j] < pivot) {
            if (p !== j) {
              [a[p], a[j]] = [a[j], a[p]];
              swaps++;
              push([hi], [p, j], Array.from(done), isVi ? `Đưa ${a[p]} (< ${pivot}) sang trái vùng pivot` : `Move ${a[p]} (< ${pivot}) left of pivot boundary`);
            }
            p++;
          }
        }
        if (p !== hi) {
          [a[p], a[hi]] = [a[hi], a[p]];
          swaps++;
        }
        done.add(p);
        push([], [p, hi], Array.from(done), isVi ? `Chốt vị trí pivot ${a[p]} tại [${p}]` : `Lock pivot ${a[p]} at [${p}]`);
        qsort(lo, p - 1);
        qsort(p + 1, hi);
      }
      qsort(0, a.length - 1);
      push([], [], a.map((_, k) => k), isVi ? "Hoàn tất Quick Sort (chia để trị O(n log n))!" : "Quick Sort complete!");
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
          push([lo + i, mid + 1 + j], [], [], isVi ? `Trộn [${lo}..${mid}] & [${mid + 1}..${hi}]: so sánh ${left[i]} và ${right[j]}` : `Merge [${lo}..${mid}] & [${mid + 1}..${hi}]: compare ${left[i]} vs ${right[j]}`);
          if (left[i] <= right[j]) {
            a[k] = left[i++];
          } else {
            a[k] = right[j++];
          }
          swaps++;
          push([], [k], [], isVi ? `Ghi ${a[k]} vào vị trí [${k}]` : `Write ${a[k]} into [${k}]`);
          k++;
        }
        while (i < left.length) {
          a[k] = left[i++];
          swaps++;
          push([], [k], [], isVi ? `Sao chép phần dư trái ${a[k]} → [${k}]` : `Copy remaining left ${a[k]} → [${k}]`);
          k++;
        }
        while (j < right.length) {
          a[k] = right[j++];
          swaps++;
          push([], [k], [], isVi ? `Sao chép phần dư phải ${a[k]} → [${k}]` : `Copy remaining right ${a[k]} → [${k}]`);
          k++;
        }
      }
      msort(0, a.length - 1);
      push([], [], a.map((_, k) => k), isVi ? "Hoàn tất Merge Sort (ổn định, đảm bảo O(n log n))!" : "Merge Sort complete!");
    } else if (algo === "heap") {
      const n = a.length;
      const done = [];
      function heapify(size, i) {
        let largest = i;
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        if (l < size) {
          comps++;
          push([i, l], [], done, isVi ? `Heapify: so sánh cha [${i}]=${a[i]} với con trái [${l}]=${a[l]}` : `Heapify: compare parent [${i}]=${a[i]} vs left [${l}]=${a[l]}`);
          if (a[l] > a[largest]) largest = l;
        }
        if (r < size) {
          comps++;
          push([largest, r], [], done, isVi ? `Heapify: so sánh max tạm [${largest}]=${a[largest]} với con phải [${r}]=${a[r]}` : `Heapify: compare [${largest}]=${a[largest]} vs right [${r}]=${a[r]}`);
          if (a[r] > a[largest]) largest = r;
        }
        if (largest !== i) {
          [a[i], a[largest]] = [a[largest], a[i]];
          swaps++;
          push([], [i, largest], done, isVi ? `Hoán đổi để giữ tính chất Max-Heap` : `Swap to preserve Max-Heap property`);
          heapify(size, largest);
        }
      }
      for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(n, i);
      for (let end = n - 1; end > 0; end--) {
        [a[0], a[end]] = [a[end], a[0]];
        swaps++;
        push([], [0, end], done, isVi ? `Đưa max ở đỉnh Heap (${a[end]}) về cuối [${end}]` : `Extract heap max (${a[end]}) to [${end}]`);
        done.push(end);
        heapify(end, 0);
      }
      done.push(0);
      push([], [], done, isVi ? "Hoàn tất Heap Sort (O(n log n), O(1) bộ nhớ phụ)!" : "Heap Sort complete (O(n log n), O(1) extra space)!");
    } else {
      const done = [0];
      for (let i = 1; i < a.length; i++) {
        let j = i;
        while (j > 0) {
          comps++;
          push([j - 1, j], [], done, isVi ? `So sánh ${a[j]} với phần tử bên trái ${a[j - 1]}` : `Compare ${a[j]} with left element ${a[j - 1]}`);
          if (a[j - 1] > a[j]) {
            [a[j - 1], a[j]] = [a[j], a[j - 1]];
            swaps++;
            push([], [j - 1, j], done, isVi ? `Chèn ${a[j - 1]} lùi sang trái` : `Shift ${a[j - 1]} left`);
            j--;
          } else {
            break;
          }
        }
        done.push(i);
      }
      push([], [], a.map((_, k) => k), isVi ? "Hoàn tất Insertion Sort!" : "Insertion Sort complete!");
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

    const stop = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };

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
      const maxVal = Math.max(...f.arr, 1);
      const barsSvg = f.arr
        .map((v, i) => {
          const barW = 62;
          const gap = 16;
          const x = 76 + i * (barW + gap);
          const h = Math.round((v / maxVal) * 185) + 18;
          const y = 236 - h;
          let fill = "#2BC4D6";
          if (f.swap.includes(i)) fill = "#ff5e57";
          else if (f.active.includes(i)) fill = "#f59e0b";
          else if (f.sorted.includes(i)) fill = "#22c55e";
          return `
            <rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="10" fill="${fill}" />
            <text x="${x + barW / 2}" y="${y - 8}" text-anchor="middle" fill="#e5e7eb" font-size="14" font-weight="700">${v}</text>
            <text x="${x + barW / 2}" y="260" text-anchor="middle" fill="#9ca3af" font-size="11">[${i}]</text>`;
        })
        .join("");

      root.innerHTML = `
        <div class="lab-stage__head">
          <div>
            <h2 class="lab-stage__title">${isVi ? "Trực quan thuật toán Sắp xếp" : "Sorting Algorithm Visualizer"}</h2>
            <p class="lab-stage__caption">${
              isVi
                ? "Thực tế production: Python/Java/JS dùng Timsort (lai giữa Merge Sort + Insertion Sort), còn C++/Rust ưu tiên Quick/IntroSort — hiếm ai dùng Bubble Sort."
                : "In production: Python/Java/JS use Timsort (Merge + Insertion hybrid); C++/Rust favor Introsort (Quicksort hybrid) — Bubble Sort is strictly pedagogical."
            }</p>
          </div>
          <span class="pill is-accent">${algo === "quick" || algo === "merge" || algo === "heap" ? "O(n log n)" : "O(n²)"}</span>
        </div>

        <div class="ilab-controls">
          <div class="ilab-presets">
            ${[
              ["quick", "Quick Sort ★"],
              ["merge", "Merge Sort ★"],
              ["heap", "Heap Sort ★"],
              ["insertion", "Insertion Sort"],
              ["bubble", "Bubble Sort"],
              ["selection", "Selection Sort"],
            ]
              .map(
                ([k, label]) =>
                  `<button type="button" class="btn ${algo === k ? "btn-primary" : ""}" data-algo="${k}">${label}</button>`,
              )
              .join("")}
          </div>
          <button type="button" class="btn" data-randomize>${isVi ? "Đảo mảng mới" : "Randomize"}</button>
        </div>

        <div class="lab-svg-box">
          <svg viewBox="0 0 780 280" width="100%" role="img" aria-label="Sorting Visualizer">${barsSvg}</svg>
        </div>

        <div class="ilab-legend">
          <span><i class="dot dot-def"></i>${isVi ? "Chưa xếp" : "Unsorted"}</span>
          <span><i class="dot dot-cmp"></i>${isVi ? "Đang so sánh" : "Comparing"}</span>
          <span><i class="dot dot-swp"></i>${isVi ? "Hoán đổi / Chèn" : "Swapping"}</span>
          <span><i class="dot dot-ok"></i>${isVi ? "Đã cố định" : "Sorted"}</span>
          <span class="ilab-stats">${isVi ? "So sánh:" : "Comparisons:"} <strong>${f.comps}</strong> · ${isVi ? "Hoán đổi:" : "Swaps:"} <strong>${f.swaps}</strong></span>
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

      root.querySelectorAll("[data-algo]").forEach((b) =>
        b.addEventListener("click", () => {
          stop();
          algo = b.dataset.algo;
          frames = buildSortFrames(baseArr, algo, isVi);
          idx = 0;
          render();
        }),
      );
      root.querySelector("[data-randomize]")?.addEventListener("click", () => {
        stop();
        baseArr = randomArr();
        frames = buildSortFrames(baseArr, algo, isVi);
        idx = 0;
        render();
      });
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
        }, 550);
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

    function renderBstSvg() {
      const edges = [];
      const nodes = [];
      function walk(n, x, y, dx) {
        if (!n) return;
        if (n.left) {
          edges.push(`<line x1="${x}" y1="${y}" x2="${x - dx}" y2="${y + 62}" stroke="#475569" stroke-width="2" />`);
          walk(n.left, x - dx, y + 62, dx * 0.52);
        }
        if (n.right) {
          edges.push(`<line x1="${x}" y1="${y}" x2="${x + dx}" y2="${y + 62}" stroke="#475569" stroke-width="2" />`);
          walk(n.right, x + dx, y + 62, dx * 0.52);
        }
        const hi = highlight === n.val;
        nodes.push(`
          <circle cx="${x}" cy="${y}" r="20" fill="${hi ? "#f59e0b" : "#1e293b"}" stroke="${hi ? "#fde68a" : "#2BC4D6"}" stroke-width="2" />
          <text x="${x}" y="${y + 6}" text-anchor="middle" fill="${hi ? "#0b0f19" : "#f8fafc"}" font-size="13" font-weight="700">${n.val}</text>`);
      }
      walk(bstRoot, 390, 44, 170);
      return `${edges.join("")}${nodes.join("")}<text x="390" y="264" text-anchor="middle" fill="#9ca3af" font-size="11">${isVi ? "Quy tắc BST: nút trái < nút gốc < nút phải" : "BST Rule: left < root < right"}</text>`;
    }

    function render() {
      const svg = mode === "stack" ? renderStackSvg() : mode === "queue" ? renderQueueSvg() : renderBstSvg();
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
                     <button type="button" class="btn ilab-chip" data-trav="post">Post-order</button>`
            }
          </div>
        </div>

        <div class="lab-svg-box">
          <svg viewBox="0 0 780 278" width="100%" role="img" aria-label="DSA Structure Diagram">${svg}</svg>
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

  window.InteractiveLabs = {
    ids: [
      "radix-converter",
      "dsa-structures",
      "sorting-visualizer",
      "binary-search-lab",
      "subnet-calc",
      "cpu-scheduler",
      "breakeven-lab",
    ],
    mount(el, id, lang) {
      if (!el) return () => {};
      if (id === "radix-converter") return mountRadixLab(el, lang);
      if (id === "dsa-structures") return mountDsaStructuresLab(el, lang);
      if (id === "sorting-visualizer") return mountSortingLab(el, lang);
      if (id === "binary-search-lab") return mountBinarySearchLab(el, lang);
      if (id === "subnet-calc") return mountSubnetLab(el, lang);
      if (id === "cpu-scheduler") return mountCpuSchedulerLab(el, lang);
      if (id === "breakeven-lab") return mountBreakEvenLab(el, lang);
      return () => {};
    },
  };
})();
