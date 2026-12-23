/**
 * Work Playbook — DSA Labs Pack P05 (Dynamic Programming I)
 * Labs: fib-dp-lab (L1), coin-change-dp-lab (L2), text-seg-dp-lab (L2),
 *       lis-dp-lab (L2), lcs-dp-lab (L2)
 */
import { mountCockpitLab, svgArray, svgMatrix } from "./dsa-lab-kit.js";

export const PACK_05_IDS = [
  "fib-dp-lab",
  "coin-change-dp-lab",
  "text-seg-dp-lab",
  "lis-dp-lab",
  "lcs-dp-lab",
];

function buildFib(presetKey, isVi) {
  const n = presetKey === "n8" ? 8 : 6;
  const dp = Array(n + 1).fill("·");
  dp[0] = 0; dp[1] = 1;
  const frames = [{ dp: [...dp], active: [0, 1], done: [], line: 0, msg: isVi ? "Gán base case: F(0)=0, F(1)=1." : "Base cases: F(0)=0, F(1)=1.", ds: `n=${n}` }];
  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
    frames.push({ dp: [...dp], active: [i], done: [i - 1, i - 2], line: 2, msg: isVi ? `F(${i}) = F(${i - 1}) + F(${i - 2}) = ${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}.` : `F(${i}) = ${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}.`, ds: `F(${i})=${dp[i]}` });
  }
  frames.push({ dp: [...dp], active: [], done: dp.map((_, i) => i), line: 3, msg: isVi ? `Xong trong O(n)! F(${n}) = ${dp[n]}.` : `Done in O(n)! F(${n}) = ${dp[n]}.`, ds: `result=${dp[n]}` });
  return frames;
}

function buildCoinChange(presetKey, isVi) {
  const coins = presetKey === "p2" ? [1, 3, 4] : [1, 2, 5];
  const amount = presetKey === "p2" ? 6 : 7;
  const dp = Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  const frames = [{ dp: [...dp], coins, active: [0], done: [], line: 0, msg: isVi ? `Bộ xu [${coins.join(", ")}], mục tiêu ${amount}. Khởi tạo dp[0]=0.` : `Coins [${coins.join(", ")}], target ${amount}. Init dp[0]=0.`, ds: `dp[0]=0` }];
  for (let a = 1; a <= amount; a++) {
    for (const c of coins) {
      if (a >= c && dp[a - c] + 1 < dp[a]) dp[a] = dp[a - c] + 1;
    }
    frames.push({ dp: [...dp], coins, active: [a], done: dp.map((_, i) => i).filter((i) => i < a), line: 2, msg: isVi ? `Số xu ít nhất để đổi ${a} là dp[${a}] = ${dp[a]}.` : `Min coins for amount ${a} is dp[${a}] = ${dp[a]}.`, ds: `dp[${a}]=${dp[a]}` });
  }
  frames.push({ dp: [...dp], coins, active: [], done: [amount], line: 3, msg: isVi ? `Tối ưu: cần ${dp[amount]} xu (với [1,3,4], T=6: DP ra 2 thay vì Greedy ra 3!).` : `Optimal: ${dp[amount]} coins needed (DP beats Greedy!).`, ds: `answer=${dp[amount]}` });
  return frames;
}

function buildTextSegDP(presetKey, isVi) {
  const dict = new Set(["a", "cat", "cats", "and", "sand", "dog", "leet", "code"]);
  const s = presetKey === "p2" ? "leetcode" : "catsanddog";
  const dp = Array(s.length + 1).fill(false);
  dp[0] = true;
  const frames = [{ s, dp: dp.map((v) => (v ? "T" : "F")), active: [0], line: 0, msg: isVi ? `dp[i] = có tách được s[0..i-1] không. Khởi tạo dp[0] = T.` : `dp[i] = can s[0..i-1] be segmented. Init dp[0] = T.`, ds: `s="${s}"` }];
  for (let i = 1; i <= s.length; i++) {
    let hit = "";
    for (let j = 0; j < i; j++) {
      if (dp[j] && dict.has(s.slice(j, i))) {
        dp[i] = true; hit = s.slice(j, i); break;
      }
    }
    frames.push({ s, dp: dp.map((v) => (v ? "T" : "F")), active: [i], line: dp[i] ? 2 : 1, msg: dp[i] ? (isVi ? `dp[${i}] = T vì khớp "${hit}".` : `dp[${i}] = T via "${hit}".`) : (isVi ? `dp[${i}] = F.` : `dp[${i}] = F.`), ds: `i=${i}, hit="${hit || "-"}"` });
  }
  return frames;
}

function buildLis(presetKey, isVi) {
  const a = presetKey === "p2" ? [3, 1, 8, 2, 5, 4, 7] : [10, 9, 2, 5, 3, 7, 101];
  const dp = Array(a.length).fill(1);
  const frames = [{ a, dp: [...dp], active: [0], line: 0, msg: isVi ? "Mỗi phần tử tự tạo dãy tăng độ dài 1." : "Each item forms an increasing subsequence of length 1.", ds: `dp=[${dp.join(",")}]` }];
  for (let i = 1; i < a.length; i++) {
    for (let j = 0; j < i; j++) {
      if (a[j] < a[i] && dp[j] + 1 > dp[i]) dp[i] = dp[j] + 1;
    }
    frames.push({ a, dp: [...dp], active: [i], line: 2, msg: isVi ? `Xét a[${i}]=${a[i]} → dp[${i}] = ${dp[i]}.` : `At a[${i}]=${a[i]} → dp[${i}] = ${dp[i]}.`, ds: `dp=[${dp.join(",")}]` });
  }
  const best = Math.max(...dp);
  frames.push({ a, dp: [...dp], active: [], done: dp.map((v, i) => (v === best ? i : -1)).filter((x) => x >= 0), line: 3, msg: isVi ? `Độ dài LIS lớn nhất = ${best}!` : `Longest Increasing Subsequence length = ${best}!`, ds: `LIS = ${best}` });
  return frames;
}

function buildLcs(presetKey, isVi) {
  const s1 = presetKey === "p2" ? "AGGTAB" : "ABCBD";
  const s2 = presetKey === "p2" ? "GXTXAY" : "BDCAB";
  const m = s1.length, n = s2.length;
  const mat = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  const frames = [];
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (s1[i - 1] === s2[j - 1]) mat[i][j] = mat[i - 1][j - 1] + 1;
      else mat[i][j] = Math.max(mat[i - 1][j], mat[i][j - 1]);
      if ((i + j) % 2 === 0 || (i === m && j === n)) {
        frames.push({
          mat: mat.map((r) => [...r]), s1, s2, cur: [i, j],
          line: s1[i - 1] === s2[j - 1] ? 2 : 3,
          msg: s1[i - 1] === s2[j - 1]
            ? (isVi ? `Khớp '${s1[i - 1]}' → dp[${i}][${j}] = ${mat[i][j]}.` : `Match '${s1[i - 1]}' → dp[${i}][${j}] = ${mat[i][j]}.`)
            : (isVi ? `Khác nhau → max(trên, trái) = ${mat[i][j]}.` : `Mismatch → max(top, left) = ${mat[i][j]}.`),
          ds: `LCS = ${mat[m][n]}`,
        });
      }
    }
  }
  return frames;
}

export function mountPack05Lab(container, simId, lang) {
  switch (simId) {
    case "fib-dp-lab":
      return mountCockpitLab(container, lang, {
        level: "L1", badge: "O(n)",
        title: { vi: "Fibonacci (Bottom-Up DP)", en: "Fibonacci (Bottom-Up DP)" },
        caption: { vi: "Khử đệ quy mũ O(2ⁿ) thành bảng 1D O(n).", en: "Collapse O(2ⁿ) recursion into an O(n) 1D table." },
        presets: [{ key: "n6", vi: "n = 6", en: "n = 6" }, { key: "n8", vi: "n = 8", en: "n = 8" }],
        codeHead: "fibDP(n)",
        code: ["dp[0] = 0; dp[1] = 1", "for i = 2 to n:", "  dp[i] = dp[i-1] + dp[i-2]", "return dp[n]"],
        buildFrames: buildFib,
        renderSvg: (f) => svgArray(f.dp, { active: f.active, done: f.done, yTop: 95, cellH: 48, title: "dp[0..n]" }),
      });
    case "coin-change-dp-lab":
      return mountCockpitLab(container, lang, {
        level: "L2", badge: "O(A·k)",
        title: { vi: "Coin Change (Đổi tiền ít xu nhất)", en: "Coin Change (Min Coins DP)" },
        caption: { vi: "Thấy rõ trường hợp DP tìm đúng đáp án khi Greedy sai.", en: "See where DP finds the true optimum when Greedy fails." },
        presets: [{ key: "p1", vi: "[1,2,5], T=7", en: "[1,2,5], T=7" }, { key: "p2", vi: "[1,3,4], T=6", en: "[1,3,4], T=6" }],
        codeHead: "coinChange(coins, A)",
        code: ["dp = [∞]; dp[0] = 0", "for a = 1 to A:", "  dp[a] = min(dp[a], dp[a-c]+1)", "return dp[A]"],
        buildFrames: buildCoinChange,
        renderSvg: (f, isVi) => svgArray(f.dp.map((v) => (v === Infinity ? "∞" : v)), { active: f.active, done: f.done, yTop: 92, cellH: 48, title: isVi ? `Xu: [${f.coins.join(",")}]` : `Coins: [${f.coins.join(",")}]` }),
      });
    case "text-seg-dp-lab":
      return mountCockpitLab(container, lang, {
        level: "L2", badge: "O(n²)",
        title: { vi: "Tách chuỗi (Word Break DP)", en: "Text Segmentation (Word Break DP)" },
        caption: { vi: "Ghi nhớ các vị trí cắt hợp lệ để không lặp nhánh quay lui.", en: "Memoize valid split prefixes to avoid exponential backtracking." },
        presets: [{ key: "p1", vi: "catsanddog", en: "catsanddog" }, { key: "p2", vi: "leetcode", en: "leetcode" }],
        codeHead: "wordBreakDP(s, dict)",
        code: ["dp[0] = true", "for i = 1 to n:", "  if ∃j < i: dp[j] and s[j..i] in dict: dp[i] = true", "return dp[n]"],
        buildFrames: buildTextSegDP,
        renderSvg: (f) => svgArray(f.s.split(""), { yTop: 42, cellH: 36, title: f.s }) + svgArray(f.dp, { active: f.active, yTop: 145, cellH: 38, title: "dp[0..n]" }),
      });
    case "lis-dp-lab":
      return mountCockpitLab(container, lang, {
        level: "L2", badge: "O(n²)",
        title: { vi: "LIS (Dãy con tăng dài nhất)", en: "Longest Increasing Subsequence" },
        caption: { vi: "dp[i] là độ dài dãy tăng kết thúc tại vị trí i.", en: "dp[i] stores length of longest increasing subsequence ending at i." },
        presets: [{ key: "p1", vi: "Bộ mẫu 1", en: "Sample 1" }, { key: "p2", vi: "Bộ mẫu 2", en: "Sample 2" }],
        codeHead: "lisDP(A)",
        code: ["dp = array(n, 1)", "for i = 1 to n-1:", "  for j < i: if A[j] < A[i]: dp[i] = max(dp[i], dp[j]+1)", "return max(dp)"],
        buildFrames: buildLis,
        renderSvg: (f) => svgArray(f.a, { active: f.active, yTop: 42, cellH: 38, title: "A[]" }) + svgArray(f.dp, { active: f.active, done: f.done || [], yTop: 145, cellH: 40, title: "dp[]" }),
      });
    case "lcs-dp-lab":
      return mountCockpitLab(container, lang, {
        level: "L2", badge: "O(m·n)",
        title: { vi: "LCS (Dãy con chung dài nhất)", en: "Longest Common Subsequence" },
        caption: { vi: "Bảng DP 2D so sánh hai chuỗi theo từng cặp ký tự.", en: "2D DP table comparing two strings character by character." },
        presets: [{ key: "p1", vi: "ABCBD / BDCAB", en: "ABCBD / BDCAB" }, { key: "p2", vi: "AGGTAB / GXTXAY", en: "AGGTAB / GXTXAY" }],
        codeHead: "lcsDP(X, Y)",
        code: ["dp = zeros(m+1, n+1)", "for i=1..m, j=1..n:", "  if X[i]==Y[j]: dp[i][j] = dp[i-1][j-1]+1", "  else: dp[i][j] = max(dp[i-1][j], dp[i][j-1])"],
        buildFrames: buildLcs,
        renderSvg: (f) => svgMatrix(f.mat, { rowLabels: ["∅", ...f.s1.split("")], colLabels: ["∅", ...f.s2.split("")], cur: f.cur, title: `${f.s1} vs ${f.s2}` }),
      });
    default:
      return () => {};
  }
}
