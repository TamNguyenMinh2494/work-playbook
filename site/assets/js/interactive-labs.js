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
    let value = 25;

    function computeSteps(n) {
      if (n === 0) return [{ n: 0, q: 0, r: 0 }];
      const steps = [];
      let cur = n;
      while (cur > 0) {
        steps.push({ n: cur, q: Math.floor(cur / 2), r: cur % 2 });
        cur = Math.floor(cur / 2);
      }
      return steps;
    }

    function render() {
      const clamped = Math.max(0, Math.min(65535, Math.floor(Number(value) || 0)));
      value = clamped;
      const bitLen = clamped <= 255 ? 8 : 16;
      const binRaw = clamped.toString(2).padStart(bitLen, "0");
      const binGrouped = binRaw.match(/.{1,4}/g).join(" ");
      const oct = clamped.toString(8);
      const hex = clamped.toString(16).toUpperCase();
      const steps = computeSteps(clamped);

      const canTwos = clamped <= 127;
      const pos8 = clamped.toString(2).padStart(8, "0");
      const inv8 = pos8
        .split("")
        .map((b) => (b === "0" ? "1" : "0"))
        .join("");
      const neg8 = ((~clamped + 1) & 0xff).toString(2).padStart(8, "0");

      const weights = [128, 64, 32, 16, 8, 4, 2, 1];
      const bitButtons =
        clamped <= 255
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

      root.innerHTML = `
        <div class="lab-stage__head">
          <div>
            <h2 class="lab-stage__title">${isVi ? "Đổi hệ cơ số & Bù 2 tương tác" : "Interactive Radix & Two's Complement Lab"}</h2>
            <p class="lab-stage__caption">${
              isVi
                ? "Nhập số nguyên hoặc bật/tắt từng bit để xem phép chia 2 từng bước và số âm Bù 2."
                : "Enter an integer or toggle individual bits to inspect step-by-step division and two's complement."
            }</p>
          </div>
          <span class="pill is-accent">${isVi ? "Tương tác" : "Interactive"}</span>
        </div>

        <div class="ilab-controls">
          <label class="ilab-label">
            <span>${isVi ? "Số thập phân (0–65535)" : "Decimal (0–65535)"}</span>
            <input type="number" id="radix-input" class="ilab-input" min="0" max="65535" value="${clamped}" />
          </label>
          <div class="ilab-presets">
            <span class="ilab-muted">${isVi ? "Thử nhanh:" : "Presets:"}</span>
            ${[5, 25, 42, 127, 255, 1994]
              .map((p) => `<button type="button" class="btn ilab-chip" data-preset="${p}">${p}</button>`)
              .join("")}
          </div>
        </div>

        <div class="ilab-kpi-grid">
          <div class="ilab-kpi">
            <span class="ilab-kpi__k">${isVi ? "Nhị phân (Base 2)" : "Binary (Base 2)"}</span>
            <code class="ilab-kpi__v">${esc(binGrouped)}</code>
          </div>
          <div class="ilab-kpi">
            <span class="ilab-kpi__k">${isVi ? "Bát phân (Base 8)" : "Octal (Base 8)"}</span>
            <code class="ilab-kpi__v">${esc(oct)}</code>
          </div>
          <div class="ilab-kpi">
            <span class="ilab-kpi__k">${isVi ? "Thập lục phân (Base 16)" : "Hex (Base 16)"}</span>
            <code class="ilab-kpi__v">0x${esc(hex)}</code>
          </div>
        </div>

        ${
          clamped <= 255
            ? `<div class="ilab-panel">
                <h3 class="ilab-h3">${isVi ? "Bật / tắt 8 bit trực tiếp (cộng trọng số)" : "Toggle 8 bits directly (sum of weights)"}</h3>
                <div class="ilab-bits">${bitButtons}</div>
              </div>`
            : ""
        }

        <div class="ilab-two-col">
          <div class="ilab-panel">
            <h3 class="ilab-h3">${isVi ? "Các bước chia liên tiếp cho 2 (đọc số dư từ dưới lên)" : "Repeated division by 2 (read remainders bottom-up)"}</h3>
            <div class="ilab-table-wrap">
              <table class="ilab-table">
                <thead>
                  <tr>
                    <th>${isVi ? "Phép chia" : "Division"}</th>
                    <th>${isVi ? "Thương" : "Quotient"}</th>
                    <th>${isVi ? "Số dư (bit)" : "Remainder"}</th>
                  </tr>
                </thead>
                <tbody>
                  ${steps
                    .map(
                      (s) => `<tr>
                        <td><code>${s.n} ÷ 2</code></td>
                        <td><code>${s.q}</code></td>
                        <td><span class="ilab-rem">${s.r}</span></td>
                      </tr>`,
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
            <p class="ilab-hint">${
              isVi
                ? `Đọc ngược cột số dư: <strong>${esc(clamped.toString(2))}</strong>₂ → gom cụm 4 bit = <strong>0x${esc(hex)}</strong>.`
                : `Reading remainders upward: <strong>${esc(clamped.toString(2))}</strong>₂ → 4-bit groups = <strong>0x${esc(hex)}</strong>.`
            }</p>
          </div>

          <div class="ilab-panel">
            <h3 class="ilab-h3">${isVi ? "Biểu diễn số âm bằng Bù 2 (8-bit)" : "Two's Complement Negative (8-bit)"}</h3>
            ${
              canTwos
                ? `<ol class="ilab-twos">
                    <li><span>${isVi ? `Số dương +${clamped}:` : `Positive +${clamped}:`}</span> <code>${pos8}</code></li>
                    <li><span>${isVi ? "Đảo toàn bộ bit (Bù 1):" : "Invert all bits (1's comp):"}</span> <code>${inv8}</code></li>
                    <li><span>${isVi ? "Cộng thêm 1 (Bù 2):" : "Add 1 (2's comp):"}</span> <code class="ilab-accent-code">${neg8}</code></li>
                  </ol>
                  <p class="ilab-hint">${
                    isVi
                      ? `Kiểm tra: <code>+${clamped} + (-${clamped})</code> = <code>(1)00000000</code> (bỏ bit nhớ thứ 9 = <strong>0</strong>).`
                      : `Check: <code>+${clamped} + (-${clamped})</code> = <code>(1)00000000</code> (drop carry = <strong>0</strong>).`
                  }</p>`
                : `<p class="ilab-muted">${
                    isVi
                      ? "Chọn số từ 0 đến 127 để xem cách tạo số âm 8-bit có dấu (dải -128 đến +127)."
                      : "Pick a value between 0 and 127 to inspect signed 8-bit two's complement (-128 to +127)."
                  }</p>`
            }
          </div>
        </div>`;

      const inp = root.querySelector("#radix-input");
      inp?.addEventListener("input", () => {
        const next = Math.max(0, Math.min(65535, Math.floor(Number(inp.value) || 0)));
        if (next !== value) {
          value = next;
          render();
          const newInp = root.querySelector("#radix-input");
          if (newInp) {
            newInp.focus();
            newInp.setSelectionRange?.(newInp.value.length, newInp.value.length);
          }
        }
      });
      root.querySelectorAll("[data-preset]").forEach((btn) => {
        btn.addEventListener("click", () => {
          value = Number(btn.dataset.preset);
          render();
        });
      });
      root.querySelectorAll("[data-bit-val]").forEach((btn) => {
        btn.addEventListener("click", () => {
          value = value ^ Number(btn.dataset.bitVal);
          render();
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
    let algo = "bubble";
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
                ? "Quan sát từng bước so sánh (vàng), hoán đổi (đỏ) và vùng đã sắp xếp (xanh lá)."
                : "Step through comparisons (amber), swaps (red), and sorted regions (green)."
            }</p>
          </div>
          <span class="pill is-accent">O(n²)</span>
        </div>

        <div class="ilab-controls">
          <div class="ilab-presets">
            ${[
              ["bubble", "Bubble Sort"],
              ["insertion", "Insertion Sort"],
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

  window.InteractiveLabs = {
    ids: ["radix-converter", "sorting-visualizer", "binary-search-lab"],
    mount(el, id, lang) {
      if (!el) return () => {};
      if (id === "radix-converter") return mountRadixLab(el, lang);
      if (id === "sorting-visualizer") return mountSortingLab(el, lang);
      if (id === "binary-search-lab") return mountBinarySearchLab(el, lang);
      return () => {};
    },
  };
})();
