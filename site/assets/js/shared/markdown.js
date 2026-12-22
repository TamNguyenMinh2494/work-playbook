import { t } from "../core/i18n.js";

/**
 * Pure, CSP-safe Markdown & LaTeX rendering helpers.
 * Zero side effects and zero external dependencies.
 */

export function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function renderInline(text) {
  const rawCodes = [];
  let s = String(text).replace(/`([^`]+)`/g, (_, code) => {
    const idx = rawCodes.length;
    rawCodes.push(`<code>${escapeHtml(code)}</code>`);
    return `\u0000CODE${idx}\u0000`;
  });
  const rawMath = [];
  s = s.replace(/(?<!\\)\$([^$\n]+?)\$/g, (full, expr) => {
    const trimmed = expr.trim();
    if (!trimmed || /^\d/.test(trimmed) || trimmed.length !== expr.length) return full;
    const idx = rawMath.length;
    rawMath.push(`<span class="math-inline">${renderLatexExpr(trimmed)}</span>`);
    return `\u0000MATH${idx}\u0000`;
  });
  s = escapeHtml(s);
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  s = s.replace(/\u0000MATH(\d+)\u0000/g, (_, i) => rawMath[Number(i)]);
  s = s.replace(/\u0000CODE(\d+)\u0000/g, (_, i) => rawCodes[Number(i)]);
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, rawUrl) => {
    const url = rawUrl.trim();
    const isSafeAbsolute = /^https?:\/\//i.test(url) || /^mailto:/i.test(url);
    const isSafeRelative = url.startsWith("#") || url.startsWith("/") || /^[a-z0-9._/-]+$/i.test(url);
    if (!isSafeAbsolute && !isSafeRelative) return label;
    if (isSafeAbsolute) {
      return `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
    }
    return `<a href="${escapeHtml(url)}">${label}</a>`;
  });
  return s;
}

function readBalancedBraces(str, startIdx) {
  if (str[startIdx] !== "{") return null;
  let depth = 0;
  for (let i = startIdx; i < str.length; i++) {
    if (str[i] === "{") depth++;
    else if (str[i] === "}") {
      depth--;
      if (depth === 0) {
        return { content: str.slice(startIdx + 1, i), end: i + 1 };
      }
    }
  }
  return null;
}

function renderLatexExpr(raw = "") {
  const symMap = {
    times: "×",
    div: "÷",
    pm: "±",
    leq: "≤",
    geq: "≥",
    neq: "≠",
    approx: "≈",
    cdot: "·",
    sum: "∑",
    infty: "∞",
    alpha: "α",
    beta: "β",
    sigma: "σ",
    mu: "μ",
    Delta: "Δ",
  };
  let out = "";
  let i = 0;
  while (i < raw.length) {
    const ch = raw[i];
    if (ch === "\\") {
      const m = raw.slice(i + 1).match(/^([A-Za-z]+)/);
      if (m) {
        const cmd = m[1];
        i += 1 + cmd.length;
        if (cmd === "frac") {
          while (i < raw.length && raw[i] === " ") i++;
          const num = readBalancedBraces(raw, i);
          if (num) {
            i = num.end;
            while (i < raw.length && raw[i] === " ") i++;
            const den = readBalancedBraces(raw, i);
            if (den) {
              i = den.end;
              out += `<span class="math-frac"><span class="math-num">${renderLatexExpr(num.content)}</span><span class="math-den">${renderLatexExpr(den.content)}</span></span>`;
              continue;
            }
          }
        } else if (cmd === "sqrt") {
          while (i < raw.length && raw[i] === " ") i++;
          const body = readBalancedBraces(raw, i);
          if (body) {
            i = body.end;
            out += `<span class="math-sqrt">√<span class="math-sqrt-body">${renderLatexExpr(body.content)}</span></span>`;
            continue;
          }
        } else if (cmd === "text") {
          while (i < raw.length && raw[i] === " ") i++;
          const body = readBalancedBraces(raw, i);
          if (body) {
            i = body.end;
            out += `<span class="math-text">${escapeHtml(body.content)}</span>`;
            continue;
          }
        } else if (cmd === "sum") {
          let sub = "";
          let sup = "";
          let consumed = true;
          while (consumed && i < raw.length) {
            consumed = false;
            while (i < raw.length && raw[i] === " ") i++;
            if (raw[i] === "_" || raw[i] === "^") {
              const isSub = raw[i] === "_";
              let val = "";
              if (raw[i + 1] === "{") {
                const body = readBalancedBraces(raw, i + 1);
                if (body) {
                  val = renderLatexExpr(body.content);
                  i = body.end;
                  consumed = true;
                }
              } else if (i + 1 < raw.length) {
                val = escapeHtml(raw[i + 1]);
                i += 2;
                consumed = true;
              }
              if (isSub) sub = val;
              else sup = val;
            }
          }
          if (sub || sup) {
            out += `<span class="math-op">${sup ? `<span class="math-op-sup">${sup}</span>` : ""}<span class="math-op-sym">∑</span>${sub ? `<span class="math-op-sub">${sub}</span>` : ""}</span>`;
          } else {
            out += "∑";
          }
          continue;
        } else if (symMap[cmd]) {
          out += symMap[cmd];
          continue;
        }
        out += escapeHtml(cmd);
        continue;
      }
      if (i + 1 < raw.length) {
        out += escapeHtml(raw[i + 1]);
        i += 2;
        continue;
      }
    }
    if ((ch === "_" || ch === "^") && i + 1 < raw.length) {
      const tag = ch === "_" ? "sub" : "sup";
      if (raw[i + 1] === "{") {
        const body = readBalancedBraces(raw, i + 1);
        if (body) {
          out += `<${tag}>${renderLatexExpr(body.content)}</${tag}>`;
          i = body.end;
          continue;
        }
      } else {
        out += `<${tag}>${escapeHtml(raw[i + 1])}</${tag}>`;
        i += 2;
        continue;
      }
    }
    out += escapeHtml(ch);
    i++;
  }
  return out;
}

export function markdownToHtml(md = "") {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let para = [];

  const flush = () => {
    if (para.length) {
      out.push(`<p>${renderInline(para.join(" "))}</p>`);
      para = [];
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const s = lines[i].trim();
    if (s.startsWith("```")) {
      flush();
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      const codeText = codeLines.join("\n");
      out.push(
        `<div class="code-block-wrap"><button type="button" class="copy-btn" data-copy-code>${escapeHtml(
          t("copy"),
        )}</button><pre><code>${escapeHtml(codeText)}</code></pre></div>`,
      );
    } else if (!s) {
      flush();
    } else if (s.startsWith("$$")) {
      flush();
      let tex = "";
      if (s.endsWith("$$") && s.length > 4) {
        tex = s.slice(2, -2).trim();
      } else {
        const mLines = [s.slice(2)];
        i++;
        while (i < lines.length && !lines[i].trim().endsWith("$$")) {
          mLines.push(lines[i].trim());
          i++;
        }
        if (i < lines.length) {
          const last = lines[i].trim();
          mLines.push(last.slice(0, -2));
        }
        tex = mLines.join(" ").trim();
      }
      out.push(`<div class="math-block" role="math" aria-label="${escapeHtml(tex)}"><span class="math-expr">${renderLatexExpr(tex)}</span></div>`);
    } else if (s === "---") {
      flush();
      out.push("<hr>");
    } else if (/^#{1,3}\s+/.test(s)) {
      flush();
      const level = s.match(/^#+/)[0].length;
      out.push(`<h${level}>${renderInline(s.slice(level).trim())}</h${level}>`);
    } else if (s.startsWith(">")) {
      flush();
      const q = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        q.push(lines[i].trim().slice(1).trim());
        i++;
      }
      i--;
      out.push(`<blockquote><p>${renderInline(q.join(" "))}</p></blockquote>`);
    } else if (/^(- |\* |\d+\.\s)/.test(s)) {
      flush();
      const tag = /^\d+\.\s/.test(s) ? "ol" : "ul";
      const items = [];
      while (i < lines.length && /^\s*(- |\* |\d+\.\s)/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*(- |\* |\d+\.\s)/, "").trim());
        i++;
      }
      i--;
      out.push(`<${tag}>${items.map((x) => `<li>${renderInline(x)}</li>`).join("")}</${tag}>`);
    } else if (s.startsWith("|")) {
      flush();
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(lines[i].trim());
        i++;
      }
      i--;
      const cells = rows.map((r) => r.replace(/^\||\|$/g, "").split("|").map((c) => c.trim()));
      const data = cells.filter((r) => !r.every((c) => /^:?-{2,}:?$/.test(c)));
      if (data.length) {
        const [head, ...body] = data;
        out.push(
          `<div class="table-wrap"><table><thead><tr>${head
            .map((c) => `<th>${renderInline(c)}</th>`)
            .join("")}</tr></thead><tbody>${body
            .map((r) => `<tr>${r.map((c) => `<td>${renderInline(c)}</td>`).join("")}</tr>`)
            .join("")}</tbody></table></div>`,
        );
      }
    } else {
      para.push(s);
    }
  }
  flush();
  return out.join("\n");
}
