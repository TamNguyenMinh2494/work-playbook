/* Work Playbook Landing — Interactive Behaviors (CSP-safe, zero CDN) */
(function () {
  "use strict";

  var I18N = {
    vi: {
      nav_pillars: "Nền tảng",
      nav_labs: "Phòng Lab",
      nav_domains: "10 Lĩnh vực",
      nav_arch: "Kiến trúc",
      nav_open_hub: "Mở Hub →",
      hero_eyebrow: "Static-First · Firestore · Song ngữ VI / EN",
      hero_title_1: "Một nền tảng chuẩn cho ",
      hero_title_accent: "Kiến thức CNTT, Toolkit & Mô phỏng",
      hero_title_2: ".",
      hero_lead:
        "Từ cấu trúc dữ liệu, mạng, bảo mật đến quản trị dự án và chiến lược — được hệ thống hóa theo chuẩn kỹ sư, chạy tức thì trên Edge và đi kèm phòng lab tương tác trực tiếp.",
      hero_cta_primary: "Khám phá Hub →",
      hero_cta_secondary: "Mở Phòng Lab",
      trust_1: "Miễn phí & không quảng cáo",
      trust_2: "Chính sách CSP nghiêm ngặt",
      trust_3: "Cập nhật trực tiếp qua Firestore",
      topo_label: "work-playbook · edge topology",
      topo_live: "LIVE",
      topo_kpi_1_l: "Domains",
      topo_kpi_2_l: "Latency (Edge)",
      topo_kpi_3_l: "Locales",
      m1_label: "Lĩnh vực cốt lõi",
      m1_sub: "Từ phần cứng đến chiến lược IT",
      m2_label: "Tài liệu Playbook",
      m2_sub: "Framework, method, workflow, artifact",
      m3_label: "Mô phỏng & Lab",
      m3_sub: "19 phòng lab tương tác trực tiếp",
      m4_label: "Toolkit thực chiến",
      m4_sub: "Checklist, mẫu chuẩn & scorecard",
      pillars_eyebrow: "Khả năng cốt lõi",
      pillars_title: "Thiết kế cho kỹ sư, PM và người học nghiêm túc",
      pillars_desc:
        "Mọi nội dung đều tách bạch rõ cấu trúc dữ liệu, minh họa trực quan và công cụ áp dụng ngay vào công việc.",
      p1_title: "Phòng Lab Mô phỏng Tương tác",
      p1_text:
        "Trực quan hóa thuật toán lập lịch CPU, tìm kiếm nhị phân, Hash Table, SQL JOIN, TCP 3-way handshake và điểm hòa vốn ngay trong trình duyệt — không cần cài đặt.",
      p2_title: "Hệ thống Tri thức 10 Lĩnh vực",
      p2_text:
        "Tổ chức mạch lạc theo 6 loại nội dung chuẩn: Framework, Method, Workflow, Artifact, Toolkit và Blog, hỗ trợ tìm kiếm tức thì bằng Ctrl + K.",
      p3_title: "Bộ Toolkit Áp dụng Ngay",
      p3_text:
        "18 checklist và biểu mẫu bám chuẩn quốc tế: OWASP API Security 2023, NIST CSF 2.0, WCAG 2.2 AA, ADR/MADR, WBS/PERT, RACI và SLI/SLO Error Budget.",
      p4_title: "Hiệu năng Edge & Song ngữ Bản địa",
      p4_text:
        "Triển khai tĩnh trên Cloudflare Pages kết hợp dữ liệu đọc-chỉ trên Cloud Firestore, hỗ trợ chuyển đổi song ngữ Việt – Anh và Dark/Light Mode đồng bộ.",
      spot_eyebrow: "Trải nghiệm thực hành",
      spot_title: "Không chỉ đọc lý thuyết — tự tay chạy từng bước",
      spot_desc: "Chuyển qua từng mô phỏng tiêu biểu bên dưới hoặc mở thẳng trong Hub để tương tác toàn màn hình.",
      spot_tab_1: "01 / CPU Scheduling",
      spot_tab_2: "02 / SQL JOIN & Index",
      spot_tab_3: "03 / TCP Handshake",
      spot_1_title: "Lập lịch CPU với Biểu đồ Gantt trực tiếp",
      spot_1_desc:
        "So sánh FCFS, SJF, SRTF, Priority và Round Robin trên các bộ test chuẩn như hiệu ứng Convoy hoặc tiến trình đến cùng thời điểm.",
      spot_1_b1: "Theo dõi hàng đợi Ready Queue → CPU Core → Done theo từng nhịp tick",
      spot_1_b2: "Đồng bộ pseudocode đang chạy kèm công thức Waiting / Turnaround Time",
      spot_1_b3: "Tùy chỉnh Arrival Time, Burst Time và Quantum trực tiếp",
      spot_2_title: "SQL JOIN Venn & Tối ưu Index",
      spot_2_desc:
        "Kiểm chứng trực quan cách INNER, LEFT, RIGHT và FULL OUTER JOIN ghép từng dòng dữ liệu giữa hai bảng và phát hiện NULL phát sinh.",
      spot_2_b1: "Đối chiếu biểu đồ Venn và bảng kết quả Result Set song song",
      spot_2_b2: "Kết hợp checklist EXPLAIN ANALYZE & quy tắc composite index ESR",
      spot_2_b3: "Phân biệt rõ lỗi N+1 và phương pháp Keyset Pagination",
      spot_3_title: "Mô phỏng Bắt tay 3 bước TCP & Mất gói",
      spot_3_desc:
        "Quan sát từng gói tin SYN, SYN-ACK, ACK, truyền dữ liệu và đóng kết nối FIN kèm số thứ tự Seq/Ack chính xác từng byte.",
      spot_3_b1: "Bật chế độ Packet Loss để xem cơ chế retransmission thực tế",
      spot_3_b2: "Tính nhanh Seq/Ack: 100 → 101 → +120B = 221 → FIN 222",
      spot_3_b3: "Liên kết chặt chẽ với Checklist chẩn đoán mạng OSI Layer 1–7",
      spot_open_lab: "Mở trong Hub →",
      dom_eyebrow: "Bản đồ kiến thức",
      dom_title: "10 lĩnh vực phủ trọn nền tảng CNTT & Quản trị",
      dom_desc: "Lọc nhanh theo nhóm kỹ thuật hoặc quản trị để truy cập đúng chủ đề bạn đang cần.",
      f_all: "Tất cả (10)",
      f_core: "Nền tảng CNTT (6)",
      f_mgmt: "Quản trị & Giao vận (4)",
      arch_eyebrow: "Kiến trúc hệ thống",
      arch_title: "Vận hành nhẹ, bảo mật chặt, mở rộng không giới hạn",
      arch_desc: "Toàn bộ hệ thống chạy trên hạ tầng serverless tĩnh — không server trung gian, không lộ khóa ghi.",
      a1_title: "GitHub Repository",
      a1_desc: "Mã nguồn Work Playbook, các phòng lab tương tác và gói dữ liệu JSON song ngữ được kiểm soát phiên bản trên nhánh master.",
      a2_title: "Cloudflare Pages Edge",
      a2_desc: "Phân phối tệp tĩnh toàn cầu kèm HTTP Security Headers và CSP khóa chặt nguồn script được phép thực thi.",
      a3_title: "Cloud Firestore (Read-Only)",
      a3_desc: "Client chỉ có quyền đọc; mọi thao tác cập nhật đều đi qua import_bundle.py và service account ở máy local hoặc CI.",
      cta_title: "Sẵn sàng khám phá toàn bộ Work Playbook?",
      cta_desc: "Truy cập Hub ngay để tra cứu tài liệu, chạy 19+ mô phỏng tương tác và tải các checklist thực chiến.",
      cta_primary: "Mở Work Playbook Hub →",
      cta_secondary: "Khám phá 18 Toolkit",
      ft_bio: "Nền tảng tra cứu kiến thức kỹ thuật, bộ công cụ chuẩn và mô phỏng tương tác song ngữ cho kỹ sư & quản lý.",
      ft_col1: "Sản phẩm",
      ft_col2: "Nhóm chủ đề",
      ft_col3: "Tài nguyên",
      ft_copy: "Vận hành trên Cloudflare Pages & Cloud Firestore.",
      copy_idle: "Sao chép",
      copy_done: "Đã chép ✓"
    },
    en: {
      nav_pillars: "Platform",
      nav_labs: "Labs",
      nav_domains: "10 Domains",
      nav_arch: "Architecture",
      nav_open_hub: "Open Hub →",
      hero_eyebrow: "Static-First · Firestore · Bilingual VI / EN",
      hero_title_1: "One engineering platform for ",
      hero_title_accent: "IT Playbooks, Toolkits & Interactive Labs",
      hero_title_2: ".",
      hero_lead:
        "From data structures, networking, and security to project delivery and IT strategy—structured cleanly, served at the edge, and paired with live interactive simulations.",
      hero_cta_primary: "Explore Hub →",
      hero_cta_secondary: "Launch Labs",
      trust_1: "Free & ad-free",
      trust_2: "Strict CSP headers",
      trust_3: "Live Cloud Firestore sync",
      topo_label: "work-playbook · edge topology",
      topo_live: "LIVE",
      topo_kpi_1_l: "Domains",
      topo_kpi_2_l: "Edge Latency",
      topo_kpi_3_l: "Locales",
      m1_label: "Core Domains",
      m1_sub: "From hardware to IT strategy",
      m2_label: "Playbook Docs",
      m2_sub: "Frameworks, methods, workflows, artifacts",
      m3_label: "Simulations & Labs",
      m3_sub: "19 interactive browser labs",
      m4_label: "Practitioner Toolkits",
      m4_sub: "Checklists, templates & scorecards",
      pillars_eyebrow: "Core Capabilities",
      pillars_title: "Built for engineers, PMs, and serious learners",
      pillars_desc:
        "Every topic combines clean conceptual structure, live visual behavior, and copy-ready checklists you can apply immediately.",
      p1_title: "Interactive Simulation Labs",
      p1_text:
        "Visualize CPU scheduling, binary search, Hash Tables, SQL JOINs, TCP 3-way handshake, and break-even curves directly in your browser—zero setup required.",
      p2_title: "10-Domain Knowledge Graph",
      p2_text:
        "Organized across 6 clear content types: Frameworks, Methods, Workflows, Artifacts, Toolkits, and Blog—searchable instantly with Ctrl + K.",
      p3_title: "Copy-Ready Practitioner Toolkits",
      p3_text:
        "18 standards-backed checklists and templates: OWASP API Security 2023, NIST CSF 2.0, WCAG 2.2 AA, ADR/MADR, WBS/PERT, RACI, and SLI/SLO Error Budgets.",
      p4_title: "Edge Performance & Native Bilingual",
      p4_text:
        "Static-first hosting on Cloudflare Pages backed by read-only Cloud Firestore collections, with synchronized VI/EN switching and Light/Dark themes.",
      spot_eyebrow: "Hands-On Preview",
      spot_title: "Don't just read the theory—step through it live",
      spot_desc: "Preview featured labs below or launch the full interactive workspace inside the Hub.",
      spot_tab_1: "01 / CPU Scheduling",
      spot_tab_2: "02 / SQL JOIN & Index",
      spot_tab_3: "03 / TCP Handshake",
      spot_1_title: "CPU Scheduling with Live Gantt Chart",
      spot_1_desc:
        "Compare FCFS, SJF, SRTF, Priority, and Round Robin across preset scenarios including the Convoy effect and simultaneous arrivals.",
      spot_1_b1: "Track Ready Queue → CPU Core → Done tick by tick",
      spot_1_b2: "Synced pseudocode highlighting with Waiting / Turnaround Time metrics",
      spot_1_b3: "Customize Arrival Time, Burst Time, and Quantum live",
      spot_2_title: "SQL JOIN Venn & Indexing Rules",
      spot_2_desc:
        "Verify visually how INNER, LEFT, RIGHT, and FULL OUTER JOINs match rows across tables and surface NULL rows.",
      spot_2_b1: "Side-by-side Venn diagram and live Result Set table",
      spot_2_b2: "Paired with EXPLAIN ANALYZE & ESR composite indexing checklist",
      spot_2_b3: "Clear patterns for eliminating N+1 queries and deep OFFSETs",
      spot_3_title: "TCP 3-Way Handshake & Packet Loss Lab",
      spot_3_desc:
        "Step through SYN, SYN-ACK, ACK, data transfer, and FIN teardown with exact byte-level Seq/Ack sequence tracking.",
      spot_3_b1: "Toggle Packet Loss to inspect realistic retransmission recovery",
      spot_3_b2: "Exact Seq/Ack math: 100 → 101 → +120B = 221 → FIN 222",
      spot_3_b3: "Linked directly to the bottom-up OSI troubleshooting checklist",
      spot_open_lab: "Open in Hub →",
      dom_eyebrow: "Knowledge Map",
      dom_title: "10 domains spanning IT fundamentals & governance",
      dom_desc: "Filter by engineering foundations or management disciplines to jump straight to what you need.",
      f_all: "All (10)",
      f_core: "IT Foundations (6)",
      f_mgmt: "Strategy & Delivery (4)",
      arch_eyebrow: "System Architecture",
      arch_title: "Lightweight ops, strict security, global delivery",
      arch_desc: "Everything runs on static serverless infrastructure—no backend servers to patch, no write keys exposed.",
      a1_title: "GitHub Repository",
      a1_desc: "Work Playbook frontend, interactive simulation engine, and bilingual JSON bundles version-controlled on master.",
      a2_title: "Cloudflare Pages Edge",
      a2_desc: "Global static asset delivery hardened with strict HTTP security headers and pinned CSP rules.",
      a3_title: "Cloud Firestore (Read-Only)",
      a3_desc: "Public clients are strictly read-only; all writes run via import_bundle.py using service-account credentials.",
      cta_title: "Ready to explore the full Work Playbook?",
      cta_desc: "Open the Hub to browse docs, run 19+ live simulations, and grab practical engineering checklists.",
      cta_primary: "Open Work Playbook Hub →",
      cta_secondary: "Browse 18 Toolkits",
      ft_bio: "A structured bilingual knowledge hub, toolkit library, and interactive simulation lab for engineers and leaders.",
      ft_col1: "Product",
      ft_col2: "Domains",
      ft_col3: "Resources",
      ft_copy: "Powered by Cloudflare Pages & Cloud Firestore.",
      copy_idle: "Copy",
      copy_done: "Copied ✓"
    }
  };

  function getStoredTheme() {
    try {
      var saved = localStorage.getItem("wp_theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch (e) {}
    return "light";
  }

  function applyTheme(theme) {
    var root = document.documentElement;
    root.setAttribute("data-theme", theme);
    var btn = document.getElementById("theme-toggle");
    if (btn) btn.textContent = theme === "dark" ? "☀ Light" : "☾ Dark";
    try {
      localStorage.setItem("wp_theme", theme);
    } catch (e) {}
  }

  var currentLang = "vi";
  try {
    var savedLang = localStorage.getItem("wp_lang");
    if (savedLang === "en" || savedLang === "vi") currentLang = savedLang;
  } catch (e) {}

  function applyLang(lang) {
    currentLang = lang;
    var dict = I18N[lang] || I18N.vi;
    document.documentElement.setAttribute("lang", lang);
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) langBtn.textContent = lang === "vi" ? "EN" : "VI";
    try {
      localStorage.setItem("wp_lang", lang);
    } catch (e) {}
  }

  // Theme & Language initial state
  applyTheme(getStoredTheme());
  applyLang(currentLang);

  var themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  var langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      applyLang(currentLang === "vi" ? "en" : "vi");
    });
  }

  // Spotlight lab tabs
  var spotTabs = document.querySelectorAll(".spot-tab");
  var spotPanels = document.querySelectorAll(".spot-panel");
  spotTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var target = tab.getAttribute("data-spot");
      spotTabs.forEach(function (t) {
        var active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      spotPanels.forEach(function (p) {
        p.classList.toggle("is-active", p.getAttribute("data-spot-panel") === target);
      });
    });
  });

  // Domain category filters
  var filterBtns = document.querySelectorAll(".filter-btn");
  var domainCards = document.querySelectorAll(".domain-card");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var group = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      domainCards.forEach(function (card) {
        var match = group === "all" || card.getAttribute("data-group") === group;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // CLI copy button
  var copyBtn = document.getElementById("cli-copy-btn");
  var cliCmd = document.getElementById("cli-cmd-text");
  if (copyBtn && cliCmd) {
    copyBtn.addEventListener("click", function () {
      var text = cliCmd.textContent.trim();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          copyBtn.textContent = I18N[currentLang].copy_done;
          setTimeout(function () {
            copyBtn.textContent = I18N[currentLang].copy_idle;
          }, 1800);
        });
      }
    });
  }

  // Scroll reveal
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
})();
