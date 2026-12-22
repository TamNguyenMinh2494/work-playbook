import {
  getI18nConfig,
  getDomains,
  listItems,
  getItemLocale,
  getSimulationLocale,
  pickLocaleText,
} from "./firebase-client.js";

const UI_STRINGS = {
  vi: {
    tab_playbook: "Playbook",
    tab_toolkits: "Toolkits",
    tab_blog: "Blog",
    tab_labs: "Labs",
    legacy_link: "Bản cũ",
    hero_sub:
      "Kiến thức nền tảng, bộ kỹ năng thực chiến, ghi chép và mô phỏng tương tác.",
    search_placeholder: "Tìm kiếm bài học, phương pháp, tag...",
    all: "Tất cả",
    open_read: "Đọc chi tiết",
    loading: "Đang tải dữ liệu...",
    empty_toolkits_title: "Chưa có Toolkit nào được đẩy lên",
    empty_toolkits_desc:
      "Thêm bài mới có type: toolkit (VD: bộ skill văn phòng, marketing) vào content/ rồi chạy tools/sync_firestore.py.",
    empty_blog_title: "Chưa có bài Blog nào",
    empty_blog_desc:
      "Khi rảnh viết bài mới, đặt type: blog vào content/ và chạy đồng bộ là bài tự hiện tại đây.",
    empty_default_title: "Không tìm thấy nội dung phù hợp",
    empty_default_desc: "Thử đổi từ khóa tìm kiếm hoặc chọn bộ lọc khác.",
    fallback_note: "Bài này chưa có bản dịch cho ngôn ngữ đang chọn. Đang hiển thị bản",
    open_sim: "Mở mô phỏng",
    sim_linked: "Mô phỏng đi kèm bài này:",
    prev: "Bước trước",
    next: "Bước tiếp",
    play: "Chạy tự động",
    pause: "Tạm dừng",
    chaos: "Chèn đổi yêu cầu",
    chaos_off: "Tắt đổi yêu cầu",
    reset: "Đặt lại",
    copy: "Copy",
    copied: "Đã copy!",
    step_of: "Bước",
    items_count: "bài",
    lab_group_sdlc: "Phát triển phần mềm (SDLC)",
    lab_group_core: "Nền tảng CNTT & Quản trị",
    lab_group_interactive: "Thực hành tương tác",
    lab_filter_ph: "Lọc mô phỏng...",
    cmdk_placeholder: "Tìm nhanh...",
    cmdk_input_ph: "Tìm bài học, công cụ, mô phỏng (gõ từ khóa)...",
    cmdk_empty: "Không tìm thấy kết quả phù hợp.",
    cmdk_group_items: "Bài học & Tài liệu",
    cmdk_group_labs: "Phòng mô phỏng (Labs)",
    error_load: "Không tải được dữ liệu. Kiểm tra kết nối mạng rồi tải lại trang.",
  },
  en: {
    tab_playbook: "Playbook",
    tab_toolkits: "Toolkits",
    tab_blog: "Blog",
    tab_labs: "Labs",
    legacy_link: "Home",
    hero_sub:
      "Foundational knowledge, practical skill kits, notes, and interactive simulations.",
    search_placeholder: "Search lessons, methods, tags...",
    all: "All",
    open_read: "Read more",
    loading: "Loading data...",
    empty_toolkits_title: "No Toolkits published yet",
    empty_toolkits_desc:
      "Add a Markdown file with type: toolkit under content/ and run tools/sync_firestore.py.",
    empty_blog_title: "No Blog posts yet",
    empty_blog_desc:
      "Add a Markdown file with type: blog under content/ and run sync to publish here.",
    empty_default_title: "No matching items found",
    empty_default_desc: "Try adjusting your search query or filters.",
    fallback_note: "Not yet translated to your selected language. Showing fallback:",
    open_sim: "Open lab",
    sim_linked: "Interactive simulation for this topic:",
    prev: "Previous",
    next: "Next",
    play: "Auto play",
    pause: "Pause",
    chaos: "Inject change",
    chaos_off: "Clear change",
    reset: "Reset",
    copy: "Copy",
    copied: "Copied!",
    step_of: "Step",
    items_count: "items",
    lab_group_sdlc: "Software Delivery (SDLC)",
    lab_group_core: "IT Core & Management",
    lab_group_interactive: "Interactive Labs",
    lab_filter_ph: "Filter labs...",
    cmdk_placeholder: "Quick search...",
    cmdk_input_ph: "Search lessons, tools, simulations...",
    cmdk_empty: "No matching results found.",
    cmdk_group_items: "Lessons & Docs",
    cmdk_group_labs: "Interactive Labs",
    error_load: "Could not load data. Check your connection and retry.",
  },
};

const DOMAIN_LABELS = {
  "software-delivery": { vi: "Phát triển phần mềm", en: "Software Delivery" },
  "computer-systems": { vi: "Hệ thống máy tính", en: "Computer Systems" },
  "operating-systems": { vi: "Hệ điều hành & Phần mềm", en: "Operating Systems & Software" },
  databases: { vi: "Cơ sở dữ liệu", en: "Databases" },
  networking: { vi: "Mạng máy tính", en: "Networking" },
  security: { vi: "An toàn thông tin", en: "Information Security" },
  dsa: { vi: "Cấu trúc dữ liệu & Thuật toán", en: "Data Structures & Algorithms" },
  "business-strategy": { vi: "Chiến lược & Quản trị DN", en: "Business & IS Strategy" },
  "project-management": { vi: "Quản lý dự án", en: "Project Management" },
  "service-management": { vi: "Vận hành dịch vụ & Kiểm toán", en: "Service Ops & Audit" },
};

const TYPE_LABELS = {
  vi: {
    framework: "Khung tổng quan",
    method: "Phương pháp",
    workflow: "Quy trình",
    artifact: "Biểu mẫu",
    toolkit: "Bộ công cụ",
    blog: "Bài viết",
  },
  en: {
    framework: "Framework",
    method: "Method",
    workflow: "Workflow",
    artifact: "Artifact",
    toolkit: "Toolkit",
    blog: "Blog",
  },
};

function getDomainLabel(domainId, domainObj = null) {
  const fromDoc = domainObj ? pickLocaleText(domainObj.titles, state.lang, state.i18n.fallbackOrder) : "";
  if (fromDoc && fromDoc !== domainId) return fromDoc;
  const fallback = DOMAIN_LABELS[domainId];
  if (fallback) return fallback[state.lang] || fallback.en || domainId;
  return fromDoc || domainId;
}

function getTypeLabel(typeKey) {
  const pack = TYPE_LABELS[state.lang] || TYPE_LABELS.en;
  return pack[typeKey] || TYPE_LABELS.en[typeKey] || typeKey;
}

const SDLC_SIM_IDS = [
  "waterfall",
  "prototyping",
  "v-model",
  "spiral",
  "rad",
  "iterative",
  "software-product-line",
  "scrum",
  "xp",
  "lean",
  "kanban",
  "devops-cicd",
  "agentic-sdlc",
];

const CORE_SIM_IDS = [
  "cpu-cycle",
  "db-transaction",
  "tcp-ip-packet",
  "breakeven-calc",
  "critical-path",
  "incident-flow",
];

const INTERACTIVE_LAB_IDS = [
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
];

const SIM_META = {
  waterfall: { name: "Waterfall", period: "1970" },
  prototyping: { name: "Prototyping", period: "1980s" },
  "v-model": { name: "V-Model", period: "1980s" },
  spiral: { name: "Spiral", period: "1988" },
  rad: { name: "RAD", period: "1990s" },
  iterative: { name: "Iterative", period: "1990s" },
  "software-product-line": { name: "Product Line", period: "1990s" },
  scrum: { name: "Scrum", period: "1995" },
  xp: { name: "XP", period: "1996" },
  lean: { name: "Lean", period: "2003" },
  kanban: { name: "Kanban", period: "2004" },
  "devops-cicd": { name: "DevOps & CI/CD", period: "2009" },
  "agentic-sdlc": { name: "Agentic SDLC", period: "2025" },
  "cpu-cycle": { name: "CPU Cycle", vi: "Chu trình lệnh CPU", period: "Core" },
  "db-transaction": { name: "DB Transaction (ACID)", vi: "Giao dịch CSDL (ACID)", period: "Core" },
  "tcp-ip-packet": { name: "TCP/IP Packet", vi: "Đóng gói gói tin TCP/IP", period: "Core" },
  "breakeven-calc": { name: "Break-Even", vi: "Phân tích điểm hòa vốn", period: "Core" },
  "critical-path": { name: "Critical Path (CPM)", vi: "Đường găng (CPM)", period: "Core" },
  "incident-flow": { name: "Incident Flow", vi: "Luồng xử lý sự cố", period: "Core" },
  "radix-converter": { name: "Radix & Two's Comp", vi: "Đổi hệ cơ số & Bù 2", period: "Lab" },
  "dsa-structures": { name: "Stack / Queue / BST", vi: "Cấu trúc DL (Stack/Queue/BST)", period: "DSA" },
  "sorting-visualizer": { name: "Sorting Visualizer", vi: "Trực quan Sắp xếp", period: "DSA" },
  "binary-search-lab": { name: "Binary vs Linear Search", vi: "Tìm kiếm Nhị phân", period: "DSA" },
  "graph-algorithms-lab": { name: "Graph (BFS/DFS/Dijkstra)", vi: "Đồ thị (BFS/DFS/Dijkstra)", period: "DSA" },
  "recursion-call-stack": { name: "Recursion Call Stack", vi: "Call Stack Đệ quy", period: "DSA" },
  "subnet-calc": { name: "IPv4 Subnet / CIDR", vi: "Tính IPv4 Subnet & CIDR", period: "Net" },
  "cpu-scheduler": { name: "CPU Scheduler (Gantt)", vi: "Lập lịch CPU (FCFS/SJF/RR)", period: "OS" },
  "breakeven-lab": { name: "Break-Even Chart", vi: "Biểu đồ Điểm hòa vốn", period: "Biz" },
  "hash-table-lab": { name: "Hash Table & Collisions", vi: "Bảng băm & Đụng độ", period: "DSA" },
  "linked-list-lab": { name: "Linked List & Pointers", vi: "Danh sách liên kết", period: "DSA" },
  "sql-join-lab": { name: "SQL JOIN Visualizer", vi: "Trực quan SQL JOIN", period: "DB" },
  "tcp-handshake-lab": { name: "TCP 3-Way Handshake", vi: "Bắt tay 3 bước TCP", period: "Net" },
};

function getSimLabel(id) {
  const meta = SIM_META[id];
  if (state.lang === "vi" && meta?.vi) return meta.vi;
  const matched = state.items.find((x) => x.slug === id);
  const localized = matched ? pickLocaleText(matched.titles, state.lang, state.i18n.fallbackOrder) : "";
  return localized || meta?.name || id;
}

const KNOWN_SIM_IDS = [
  "waterfall",
  "prototyping",
  "v-model",
  "spiral",
  "rad",
  "iterative",
  "software-product-line",
  "scrum",
  "xp",
  "lean",
  "kanban",
  "devops-cicd",
  "agentic-sdlc",
  "cpu-cycle",
  "db-transaction",
  "tcp-ip-packet",
  "breakeven-calc",
  "critical-path",
  "incident-flow",
];

const PLAYBOOK_TYPES = new Set(["framework", "method", "workflow", "artifact"]);

const state = {
  lang: localStorage.getItem("wp_lang") || "vi",
  tab: (["playbook", "toolkits", "blog", "labs"].includes(location.hash.slice(1)) ? location.hash.slice(1) : "playbook"),
  domain: "all",
  typeFilter: "all",
  search: "",
  i18n: { defaultLocale: "vi", fallbackOrder: ["en", "vi"], locales: [] },
  domains: [],
  items: [],
  activeSimId: "waterfall",
  activeSimData: null,
  simStep: 0,
  simChaos: false,
  simTimer: null,
  labFilter: "",
  openLabGroups: { interactive: true, core: true, sdlc: false },
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function t(key) {
  const pack = UI_STRINGS[state.lang] || UI_STRINGS.en;
  return pack[key] || UI_STRINGS.en[key] || key;
}

function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderInline(text) {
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

function markdownToHtml(md = "") {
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

function setBanner(msg = "", isError = false) {
  const el = $("#status-banner");
  if (!msg) {
    el.classList.add("is-hidden");
    el.textContent = "";
    el.classList.remove("is-error");
    return;
  }
  el.textContent = msg;
  el.classList.remove("is-hidden");
  el.classList.toggle("is-error", isError);
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem("wp_theme", theme);
  } catch {}
  $$(".theme-btn").forEach((b) => b.classList.toggle("is-active", b.dataset.themeVal === theme));
}

function applyUiLanguage() {
  document.documentElement.lang = state.lang;
  $$("[data-ui]").forEach((el) => {
    el.textContent = t(el.dataset.ui);
  });
  $("#hero-sub").textContent = t("hero_sub");
  $("#hub-search").placeholder = t("search_placeholder");
  renderFilters();
  renderCurrentView();
}

function renderLangSelector() {
  const select = $("#lang-select");
  const locales = state.i18n.locales?.length
    ? state.i18n.locales.filter((l) => l.enabled !== false)
    : [
        { code: "vi", label: "Tiếng Việt" },
        { code: "en", label: "English" },
      ];
  select.innerHTML = locales
    .map((l) => `<option value="${escapeHtml(l.code)}">${escapeHtml(l.label || l.code)}</option>`)
    .join("");
  if (!locales.some((l) => l.code === state.lang)) {
    state.lang = state.i18n.defaultLocale || locales[0].code;
  }
  select.value = state.lang;
}

function renderFilters() {
  const domainBox = $("#domain-filters");
  const domains = [{ id: "all", titles: { vi: t("all"), en: t("all") } }, ...state.domains];
  domainBox.innerHTML = domains
    .map((d) => {
      const label = d.id === "all" ? t("all") : getDomainLabel(d.id, d);
      return `<button type="button" class="chip ${state.domain === d.id ? "is-active" : ""}" data-domain="${escapeHtml(
        d.id,
      )}">${escapeHtml(label)}</button>`;
    })
    .join("");

  const typeBox = $("#type-filters");
  if (state.tab === "playbook") {
    const types = ["all", "framework", "method", "workflow", "artifact"];
    typeBox.classList.remove("is-hidden");
    typeBox.innerHTML = types
      .map(
        (tp) =>
          `<button type="button" class="chip ${state.typeFilter === tp ? "is-active" : ""}" data-type="${tp}">${escapeHtml(
            tp === "all" ? t("all") : getTypeLabel(tp),
          )}</button>`,
      )
      .join("");
  } else {
    typeBox.classList.add("is-hidden");
    typeBox.innerHTML = "";
  }
}

function filteredItems() {
  const q = state.search.trim().toLowerCase();
  return state.items.filter((item) => {
    if (state.tab === "playbook" && !PLAYBOOK_TYPES.has(item.type)) return false;
    if (state.tab === "toolkits" && item.type !== "toolkit") return false;
    if (state.tab === "blog" && item.type !== "blog") return false;

    if (state.domain !== "all" && item.domain !== state.domain) return false;
    if (state.tab === "playbook" && state.typeFilter !== "all" && item.type !== state.typeFilter) {
      return false;
    }
    if (!q) return true;
    const title = pickLocaleText(item.titles, state.lang, state.i18n.fallbackOrder).toLowerCase();
    const summary = pickLocaleText(item.summaries, state.lang, state.i18n.fallbackOrder).toLowerCase();
    const tags = Array.isArray(item.tags) ? item.tags.join(" ").toLowerCase() : "";
    return title.includes(q) || summary.includes(q) || tags.includes(q) || (item.slug || "").includes(q);
  });
}

function formatSummary(text = "", maxLen = 200) {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  if (!clean || clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen);
  const lastSpace = sliced.lastIndexOf(" ");
  const cut = lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced;
  return cut.replace(/[,;:.\-\s]+$/, "") + "…";
}

function renderCardHtml(item) {
  const title = pickLocaleText(item.titles, state.lang, state.i18n.fallbackOrder) || item.slug;
  const rawSummary = pickLocaleText(item.summaries, state.lang, state.i18n.fallbackOrder);
  const summary = formatSummary(rawSummary);
  const statusBadge =
    item.status === "draft"
      ? `<span class="pill is-draft">draft</span>`
      : item.status === "emerging"
        ? `<span class="pill is-emerging">emerging</span>`
        : "";
  const domObj = state.domains.find((d) => d.id === item.domain);
  const rightMeta = item.period ? escapeHtml(item.period) : escapeHtml(getDomainLabel(item.domain, domObj));
  return `
    <button type="button" class="card" data-open-item="${escapeHtml(item.id)}">
      <div class="card__top">
        <span class="pill is-type">${escapeHtml(getTypeLabel(item.type))}</span>
        ${statusBadge}
      </div>
      <h3 class="card__title">${escapeHtml(title)}</h3>
      <p class="card__summary">${escapeHtml(summary)}</p>
      <div class="card__foot">
        <span>${rightMeta}</span>
        <span class="card__cta">${escapeHtml(t("open_read"))}</span>
      </div>
    </button>`;
}

function renderGrid() {
  const grid = $("#content-view");
  const rows = filteredItems();
  if (state.tab === "blog") {
    rows.sort((a, b) => String(b.publishedAt || b.updatedAt || "").localeCompare(String(a.publishedAt || a.updatedAt || "")));
  }

  if (!rows.length) {
    const titleKey =
      state.tab === "toolkits"
        ? "empty_toolkits_title"
        : state.tab === "blog"
          ? "empty_blog_title"
          : "empty_default_title";
    const descKey =
      state.tab === "toolkits"
        ? "empty_toolkits_desc"
        : state.tab === "blog"
          ? "empty_blog_desc"
          : "empty_default_desc";
    grid.className = "hub-grid";
    grid.innerHTML = `<div class="empty-state"><h3>${escapeHtml(t(titleKey))}</h3><p>${escapeHtml(t(descKey))}</p></div>`;
    return;
  }

  const shouldGroup = state.tab === "playbook" && state.domain === "all" && !state.search.trim();
  if (shouldGroup) {
    const domainOrder = state.domains.map((d) => d.id);
    const groups = new Map();
    for (const item of rows) {
      const key = item.domain || "other";
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item);
    }
    const sortedKeys = Array.from(groups.keys()).sort((a, b) => {
      const ia = domainOrder.indexOf(a);
      const ib = domainOrder.indexOf(b);
      return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
    });
    grid.className = "hub-sections";
    grid.innerHTML = sortedKeys
      .map((domId) => {
        const list = groups.get(domId).sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
        const domObj = state.domains.find((d) => d.id === domId);
        return `
          <div class="domain-section">
            <div class="domain-section__head">
              <h2 class="domain-section__title">${escapeHtml(getDomainLabel(domId, domObj))}</h2>
              <span class="domain-section__count">${list.length} ${escapeHtml(t("items_count"))}</span>
            </div>
            <div class="domain-section__grid">${list.map(renderCardHtml).join("")}</div>
          </div>`;
      })
      .join("");
    return;
  }

  grid.className = "hub-grid";
  grid.innerHTML = rows.map(renderCardHtml).join("");
  animateStaggerCards();
}

function stopSimTimer() {
  if (state.simTimer) {
    clearInterval(state.simTimer);
    state.simTimer = null;
  }
  if (typeof state.interactiveCleanup === "function") {
    state.interactiveCleanup();
    state.interactiveCleanup = null;
  }
}

async function loadAndRenderLab(simId = state.activeSimId) {
  stopSimTimer();
  state.activeSimId = simId;
  state.simStep = 0;
  state.simChaos = false;

  const activeGroupKey = INTERACTIVE_LAB_IDS.includes(simId)
    ? "interactive"
    : CORE_SIM_IDS.includes(simId)
      ? "core"
      : "sdlc";
  if (state.openLabGroups) state.openLabGroups[activeGroupKey] = true;

  const q = (state.labFilter || "").trim().toLowerCase();
  const buildGroupHtml = (key, title, ids) => {
    const filtered = q ? ids.filter((id) => getSimLabel(id).toLowerCase().includes(q) || id.toLowerCase().includes(q)) : ids;
    if (q && !filtered.length) return "";
    const isOpen = Boolean(q || state.openLabGroups?.[key]);
    return `
      <div class="lab-acc ${isOpen ? "is-open" : ""}" data-lab-acc="${key}">
        <button type="button" class="lab-acc__head" data-toggle-lab-group="${key}" aria-expanded="${isOpen}">
          <span class="lab-acc__title">${escapeHtml(title)}</span>
          <span class="lab-acc__meta"><span class="lab-acc__count">${filtered.length}</span><span class="lab-acc__chev">▸</span></span>
        </button>
        <div class="lab-acc__body">
          ${filtered
            .map(
              (id) =>
                `<button type="button" class="lab-item ${id === simId ? "is-active" : ""}" data-select-sim="${id}">
                  <span>${escapeHtml(getSimLabel(id))}</span>
                  <span class="lab-item__period">${escapeHtml(SIM_META[id]?.period || "")}</span>
                </button>`,
            )
            .join("")}
        </div>
      </div>`;
  };

  const panel = $("#labs-view");
  panel.innerHTML = `
    <aside class="labs-list">
      <div class="lab-side-search">
        <input type="search" id="lab-filter-input" class="lab-side-input" value="${escapeHtml(state.labFilter || "")}" placeholder="${escapeHtml(t("lab_filter_ph"))}" />
      </div>
      <div class="lab-acc-list">
        ${buildGroupHtml("interactive", t("lab_group_interactive"), INTERACTIVE_LAB_IDS)}
        ${buildGroupHtml("core", t("lab_group_core"), CORE_SIM_IDS)}
        ${buildGroupHtml("sdlc", t("lab_group_sdlc"), SDLC_SIM_IDS)}
      </div>
    </aside>
    <div class="lab-stage" id="lab-stage-inner">${escapeHtml(t("loading"))}</div>`;

  const sideInput = $("#lab-filter-input");
  sideInput?.addEventListener("input", () => {
    state.labFilter = sideInput.value;
    const pos = sideInput.selectionStart || sideInput.value.length;
    const accBox = panel.querySelector(".lab-acc-list");
    if (accBox) {
      const nq = state.labFilter.trim().toLowerCase();
      const renderGrp = (key, title, ids) => {
        const flt = nq ? ids.filter((id) => getSimLabel(id).toLowerCase().includes(nq) || id.toLowerCase().includes(nq)) : ids;
        if (nq && !flt.length) return "";
        const open = Boolean(nq || state.openLabGroups?.[key]);
        return `<div class="lab-acc ${open ? "is-open" : ""}" data-lab-acc="${key}">
          <button type="button" class="lab-acc__head" data-toggle-lab-group="${key}" aria-expanded="${open}">
            <span class="lab-acc__title">${escapeHtml(title)}</span>
            <span class="lab-acc__meta"><span class="lab-acc__count">${flt.length}</span><span class="lab-acc__chev">▸</span></span>
          </button>
          <div class="lab-acc__body">
            ${flt.map((id) => `<button type="button" class="lab-item ${id === state.activeSimId ? "is-active" : ""}" data-select-sim="${id}"><span>${escapeHtml(getSimLabel(id))}</span><span class="lab-item__period">${escapeHtml(SIM_META[id]?.period || "")}</span></button>`).join("")}
          </div>
        </div>`;
      };
      accBox.innerHTML =
        renderGrp("interactive", t("lab_group_interactive"), INTERACTIVE_LAB_IDS) +
        renderGrp("core", t("lab_group_core"), CORE_SIM_IDS) +
        renderGrp("sdlc", t("lab_group_sdlc"), SDLC_SIM_IDS);
    }
    sideInput.setSelectionRange?.(pos, pos);
  });



  if (INTERACTIVE_LAB_IDS.includes(simId) || window.InteractiveLabs?.ids?.includes(simId)) {
    const stage = $("#lab-stage-inner");
    state.activeSimData = null;
    if (stage && window.InteractiveLabs?.mount) {
      state.interactiveCleanup = window.InteractiveLabs.mount(stage, simId, state.lang);
      animateLabStage();
    }
    return;
  }

  try {
    state.activeSimData = await getSimulationLocale(simId, state.lang);
    renderLabStage();
  } catch {
    $("#lab-stage-inner").textContent = t("error_load");
  }
}

function renderLabStage() {
  const stage = $("#lab-stage-inner");
  const sim = state.activeSimData;
  if (!stage || !sim) return;

  const steps = Array.isArray(sim.steps) ? sim.steps : [];
  const notes = Array.isArray(sim.notes) ? sim.notes : [];
  const idx = Math.min(Math.max(state.simStep, 0), Math.max(steps.length - 1, 0));
  state.simStep = idx;

  const noteText = state.simChaos ? sim.chaosMsg || notes[idx] || "" : notes[idx] || "";
  stage.innerHTML = `
    <div class="lab-stage__head">
      <div>
        <h2 class="lab-stage__title">${escapeHtml(sim.name || sim.id)}</h2>
        <p class="lab-stage__caption">${escapeHtml(sim.caption || "")}</p>
      </div>
      <span class="pill is-accent">${escapeHtml(sim.period || "")}</span>
    </div>

    <div class="lab-svg-box">
      <svg id="hub-lab-svg" viewBox="0 0 780 288" width="100%" role="img" aria-label="${escapeHtml(sim.name || sim.id)}"></svg>
    </div>

    <div class="lab-stepper">
      ${steps
        .map((label, i) => {
          const cls = state.simChaos && i <= idx ? "is-chaos" : i === idx ? "is-active" : i < idx ? "is-done" : "";
          return `<button type="button" class="step-pill ${cls}" data-sim-step="${i}">${i + 1}. ${escapeHtml(label)}</button>`;
        })
        .join("")}
    </div>

    <div class="lab-note ${state.simChaos ? "is-chaos" : ""}">
      <strong>${escapeHtml(t("step_of"))} ${idx + 1}/${steps.length}: ${escapeHtml(steps[idx] || "")}</strong><br />
      ${escapeHtml(noteText)}
    </div>

    <div class="lab-actions">
      <button type="button" class="btn" data-sim-prev>${escapeHtml(t("prev"))}</button>
      <button type="button" class="btn btn-primary" data-sim-next>${escapeHtml(t("next"))}</button>
      <button type="button" class="btn" data-sim-play>${escapeHtml(state.simTimer ? t("pause") : t("play"))}</button>
      <button type="button" class="btn btn-danger" data-sim-chaos>${escapeHtml(state.simChaos ? t("chaos_off") : t("chaos"))}</button>
      <button type="button" class="btn" data-sim-reset>${escapeHtml(t("reset"))}</button>
    </div>`;

  const svgEl = document.getElementById("hub-lab-svg");
  if (svgEl && window.WorkPlaybookLab?.renderTo) {
    window.WorkPlaybookLab.renderTo(svgEl, sim.id, state.lang, idx, state.simChaos);
  }
}

function renderCurrentView() {
  const isLabs = state.tab === "labs";
  $$(".hub-tab").forEach((b) => {
    const active = b.dataset.tab === state.tab;
    b.classList.toggle("is-active", active);
    b.setAttribute("aria-selected", active ? "true" : "false");
  });
  $("#toolbar").classList.toggle("is-hidden", isLabs);
  $("#type-filters").classList.toggle("is-hidden", isLabs || state.tab !== "playbook");
  $("#content-view").classList.toggle("is-hidden", isLabs);
  $("#labs-view").classList.toggle("is-hidden", !isLabs);

  if (isLabs) {
    loadAndRenderLab(state.activeSimId);
  } else {
    stopSimTimer();
    renderGrid();
  }
}

async function openReader(itemId) {
  const item = state.items.find((x) => x.id === itemId);
  if (!item) return;

  const modal = $("#reader-modal");
  modal.classList.remove("is-hidden");
  document.body.style.overflow = "hidden";

  const title = pickLocaleText(item.titles, state.lang, state.i18n.fallbackOrder) || item.slug;
  $("#reader-title").textContent = title;
  $("#reader-meta").innerHTML = [
    `<span class="pill is-type">${escapeHtml(getTypeLabel(item.type))}</span>`,
    item.domain ? `<span class="pill">${escapeHtml(getDomainLabel(item.domain, state.domains.find((d) => d.id === item.domain)))}</span>` : "",
    item.period ? `<span class="pill">${escapeHtml(item.period)}</span>` : "",
    item.status === "draft" ? `<span class="pill is-draft">draft</span>` : "",
    item.status === "emerging" ? `<span class="pill is-emerging">emerging</span>` : "",
  ].join("");

  const simSlot = $("#reader-sim-slot");
  const linkedSim = KNOWN_SIM_IDS.includes(item.slug)
    ? item.slug
    : Array.isArray(item.simIds) && item.simIds[0]
      ? item.simIds[0]
      : null;

  if (linkedSim) {
    simSlot.classList.remove("is-hidden");
    simSlot.innerHTML = `<span>${escapeHtml(t("sim_linked"))} <strong>${escapeHtml(getSimLabel(linkedSim))}</strong></span>
      <button type="button" class="btn btn-primary" data-jump-sim="${escapeHtml(linkedSim)}">${escapeHtml(t("open_sim"))}</button>`;
  } else {
    simSlot.classList.add("is-hidden");
    simSlot.innerHTML = "";
  }

  $("#reader-fallback").classList.add("is-hidden");
  $("#reader-content").innerHTML = `<p>${escapeHtml(t("loading"))}</p>`;

  try {
    const loc = await getItemLocale(itemId, state.lang);
    if (!loc) {
      $("#reader-content").innerHTML = `<p>${escapeHtml(t("empty_default_title"))}</p>`;
      return;
    }
    if (loc.isFallback) {
      const fb = $("#reader-fallback");
      fb.classList.remove("is-hidden");
      fb.textContent = `${t("fallback_note")} ${String(loc.lang || "").toUpperCase()}.`;
    }
    const bodyMd = (loc.markdown || "").replace(/^\s*#\s+[^\n]+\n+/, "");
    $("#reader-content").innerHTML = markdownToHtml(bodyMd);
  } catch {
    $("#reader-content").innerHTML = `<p>${escapeHtml(t("error_load"))}</p>`;
  }
}

function closeReader() {
  $("#reader-modal").classList.add("is-hidden");
  document.body.style.overflow = "";
}

function bindEvents() {
  $$(".hub-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.tab = btn.dataset.tab;
      state.typeFilter = "all";
      $$(".hub-tab").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderFilters();
      renderCurrentView();
    });
  });

  $("#lang-select").addEventListener("change", (e) => {
    state.lang = e.target.value;
    try {
      localStorage.setItem("wp_lang", state.lang);
    } catch {}
    applyUiLanguage();
  });

  $$(".theme-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyTheme(btn.dataset.themeVal));
  });

  $("#hub-search").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderGrid();
  });

  document.addEventListener("click", (e) => {
    const internalLink = e.target.closest("#reader-content a[href]");
    if (internalLink) {
      const href = internalLink.getAttribute("href") || "";
      if (!/^https?:\/\//i.test(href) && href.endsWith(".md")) {
        e.preventDefault();
        const parts = href.replace(/\/index\.md$/, "").replace(/\.md$/, "").split("/");
        const slug = parts[parts.length - 1];
        const target = state.items.find((x) => x.slug === slug);
        if (target) openReader(target.id);
        return;
      }
    }
    const domChip = e.target.closest("[data-domain]");
    if (domChip) {
      state.domain = domChip.dataset.domain;
      renderFilters();
      renderGrid();
      return;
    }
    const typeChip = e.target.closest("[data-type]");
    if (typeChip) {
      state.typeFilter = typeChip.dataset.type;
      renderFilters();
      renderGrid();
      return;
    }
    const openCard = e.target.closest("[data-open-item]");
    if (openCard) {
      openReader(openCard.dataset.openItem);
      return;
    }
    const jumpSim = e.target.closest("[data-jump-sim]");
    if (jumpSim) {
      const simId = jumpSim.dataset.jumpSim;
      closeReader();
      state.tab = "labs";
      state.activeSimId = simId;
      $$(".hub-tab").forEach((b) => b.classList.toggle("is-active", b.dataset.tab === "labs"));
      renderCurrentView();
      return;
    }
    const selectSim = e.target.closest("[data-select-sim]");
    if (selectSim) {
      loadAndRenderLab(selectSim.dataset.selectSim);
      return;
    }
    const stepBtn = e.target.closest("[data-sim-step]");
    if (stepBtn) {
      state.simStep = Number(stepBtn.dataset.simStep);
      renderLabStage();
      return;
    }
    if (e.target.closest("[data-sim-prev]")) {
      state.simStep = Math.max(0, state.simStep - 1);
      renderLabStage();
      return;
    }
    if (e.target.closest("[data-sim-next]")) {
      const max = (state.activeSimData?.steps?.length || 1) - 1;
      state.simStep = Math.min(max, state.simStep + 1);
      renderLabStage();
      return;
    }
    if (e.target.closest("[data-sim-chaos]")) {
      state.simChaos = !state.simChaos;
      renderLabStage();
      return;
    }
    if (e.target.closest("[data-sim-reset]")) {
      stopSimTimer();
      state.simStep = 0;
      state.simChaos = false;
      renderLabStage();
      return;
    }
    if (e.target.closest("[data-sim-play]")) {
      if (state.simTimer) {
        stopSimTimer();
      } else {
        state.simTimer = setInterval(() => {
          const max = (state.activeSimData?.steps?.length || 1) - 1;
          state.simStep = state.simStep >= max ? 0 : state.simStep + 1;
          renderLabStage();
        }, 1800);
      }
      renderLabStage();
      return;
    }
    const copyBtn = e.target.closest("[data-copy-code]");
    if (copyBtn) {
      const code = copyBtn.parentElement?.querySelector("code")?.textContent || "";
      navigator.clipboard?.writeText(code).then(() => {
        const orig = copyBtn.textContent;
        copyBtn.textContent = t("copied");
        setTimeout(() => (copyBtn.textContent = orig), 1400);
      });
      return;
    }
    if (e.target.closest("#reader-close") || e.target.id === "reader-modal") {
      closeReader();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeReader();
  });
}

async function init() {
  applyTheme(localStorage.getItem("wp_theme") || "system");
  bindEvents();

  $("#content-view").innerHTML = `<div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div>`;
  try {
    const [i18n, domains, items] = await Promise.all([
      getI18nConfig(),
      getDomains(),
      listItems(),
    ]);
    state.i18n = i18n;
    state.domains = domains;
    state.items = items;
    renderLangSelector();
    applyUiLanguage();
    setBanner("");
  } catch (err) {
    console.error(err);
    setBanner(t("error_load"), true);
    $("#content-view").innerHTML = "";
  }
}

init();

// ---------------------------------------------------------------------------
// Global Quick Search (Ctrl+K / Cmd+K / '/')
// ---------------------------------------------------------------------------
let _cmdkIdx = 0;
let _cmdkRows = [];

function openCmdk() {
  const modal = $("#cmdk-modal");
  const inp = $("#cmdk-input");
  if (!modal || !inp) return;
  modal.classList.remove("is-hidden");
  inp.placeholder = t("cmdk_input_ph");
  inp.value = "";
  _cmdkIdx = 0;
  renderCmdkResults("");
  setTimeout(() => inp.focus(), 10);
}

function closeCmdk() {
  $("#cmdk-modal")?.classList.add("is-hidden");
}

function renderCmdkResults(query = "") {
  const box = $("#cmdk-results");
  if (!box) return;
  const q = query.trim().toLowerCase();

  const labMatches = [...INTERACTIVE_LAB_IDS, ...CORE_SIM_IDS, ...SDLC_SIM_IDS]
    .map((id) => ({
      kind: "lab",
      id,
      title: getSimLabel(id),
      sub: SIM_META[id]?.period || "Lab",
    }))
    .filter((r) => !q || r.title.toLowerCase().includes(q) || r.id.toLowerCase().includes(q) || r.sub.toLowerCase().includes(q))
    .slice(0, q ? 12 : 6);

  const itemMatches = (state.items || [])
    .map((it) => ({
      kind: "item",
      id: it.id,
      title: pickLocaleText(it.titles, state.lang, state.i18n.fallbackOrder) || it.slug,
      sub: getDomainLabel(it.domain, state.domains?.find((d) => d.id === it.domain)),
      raw: it,
    }))
    .filter((r) => !q || r.title.toLowerCase().includes(q) || r.sub.toLowerCase().includes(q) || (r.raw.slug || "").toLowerCase().includes(q))
    .slice(0, q ? 12 : 6);

  _cmdkRows = [...labMatches, ...itemMatches];
  if (!_cmdkRows.length) {
    box.innerHTML = `<div class="cmdk-empty">${escapeHtml(t("cmdk_empty"))}</div>`;
    return;
  }
  _cmdkIdx = Math.min(_cmdkIdx, _cmdkRows.length - 1);

  const renderRow = (r, flatIdx) => `
    <button type="button" class="cmdk-row ${flatIdx === _cmdkIdx ? "is-active" : ""}" data-cmdk-idx="${flatIdx}" role="option">
      <span class="cmdk-badge ${r.kind === "lab" ? "is-lab" : ""}">${r.kind === "lab" ? "Lab" : "Doc"}</span>
      <span class="cmdk-row__title">${escapeHtml(r.title)}</span>
      <span class="cmdk-row__sub">${escapeHtml(r.sub)}</span>
    </button>`;

  let html = "";
  if (labMatches.length) {
    html += `<div class="cmdk-group">${escapeHtml(t("cmdk_group_labs"))}</div>`;
    html += labMatches.map((r, i) => renderRow(r, i)).join("");
  }
  if (itemMatches.length) {
    html += `<div class="cmdk-group">${escapeHtml(t("cmdk_group_items"))}</div>`;
    html += itemMatches.map((r, i) => renderRow(r, labMatches.length + i)).join("");
  }
  box.innerHTML = html;
}

function selectCmdkRow(row) {
  if (!row) return;
  closeCmdk();
  if (row.kind === "lab") {
    closeReader();
    state.tab = "labs";
    state.activeSimId = row.id;
    document.querySelectorAll(".hub-tab").forEach((b) => {
      const act = b.dataset.tab === "labs";
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-selected", String(act));
    });
    renderCurrentView();
  } else {
    openReader(row.id);
  }
}

document.addEventListener("click", (e) => {
  const toggle = e.target.closest("[data-toggle-lab-group]");
  if (toggle) {
    const key = toggle.dataset.toggleLabGroup;
    if (!state.openLabGroups) {
      state.openLabGroups = { interactive: true, core: true, sdlc: false };
    }
    state.openLabGroups[key] = !state.openLabGroups[key];
    const wrap = toggle.closest(".lab-acc");
    wrap?.classList.toggle("is-open", state.openLabGroups[key]);
    toggle.setAttribute("aria-expanded", String(state.openLabGroups[key]));
    return;
  }
  if (e.target.closest("#cmdk-trigger")) {
    openCmdk();
    return;
  }
  if (e.target.id === "cmdk-modal") {
    closeCmdk();
    return;
  }
  const cmdkRow = e.target.closest("[data-cmdk-idx]");
  if (cmdkRow) {
    selectCmdkRow(_cmdkRows[Number(cmdkRow.dataset.cmdkIdx)]);
  }
});

document.addEventListener("input", (e) => {
  if (e.target.id === "cmdk-input") {
    _cmdkIdx = 0;
    renderCmdkResults(e.target.value);
  }
});

document.addEventListener("keydown", (e) => {
  const isModK = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k";
  const inField = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName || "");
  if (isModK || (e.key === "/" && !inField)) {
    e.preventDefault();
    openCmdk();
    return;
  }
  const modal = $("#cmdk-modal");
  if (!modal || modal.classList.contains("is-hidden")) return;
  if (e.key === "Escape") {
    closeCmdk();
  } else if (e.key === "ArrowDown") {
    e.preventDefault();
    _cmdkIdx = Math.min(_cmdkIdx + 1, Math.max(_cmdkRows.length - 1, 0));
    renderCmdkResults($("#cmdk-input")?.value || "");
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    _cmdkIdx = Math.max(_cmdkIdx - 1, 0);
    renderCmdkResults($("#cmdk-input")?.value || "");
  } else if (e.key === "Enter" && _cmdkRows[_cmdkIdx]) {
    e.preventDefault();
    selectCmdkRow(_cmdkRows[_cmdkIdx]);
  }
});

// Stagger cards & animate lab stage transitions (respects prefers-reduced-motion)
function animateStaggerCards() {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  const cards = document.querySelectorAll("#content-view .hub-card");
  cards.forEach((card, i) => {
    card.style.setProperty("--stagger-i", String(i));
    card.classList.remove("is-reveal");
    void card.offsetWidth;
    card.classList.add("is-reveal");
  });
}

function animateLabStage() {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  const stage = document.getElementById("lab-stage-inner");
  if (!stage) return;
  stage.classList.remove("is-animating");
  void stage.offsetWidth;
  stage.classList.add("is-animating");
}

window.addEventListener("hashchange", () => {
  const h = location.hash.slice(1);
  if (["playbook", "toolkits", "blog", "labs"].includes(h) && state.tab !== h) {
    state.tab = h;
    state.domain = "all";
    state.typeFilter = "all";
    renderCurrentView();
  }
});
