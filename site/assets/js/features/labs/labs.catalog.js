/**
 * Simulation metadata registry and on-demand lazy script loader.
 * Defers interactive-labs.js (204 KB) until a user opens Labs.
 */

export const SDLC_SIM_IDS = [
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

export const CORE_SIM_IDS = [
  "cpu-cycle",
  "db-transaction",
  "tcp-ip-packet",
  "breakeven-calc",
  "critical-path",
  "incident-flow",
];

export const INTERACTIVE_LAB_IDS = [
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

export const SIM_META = {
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

export function getSimLabel(id, lang = "vi") {
  const m = SIM_META[id];
  if (!m) return id;
  return m[lang] || m.name || m.en || m.vi || id;
}

export const KNOWN_SIM_IDS = [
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

/** @type {Promise<void> | null} */
let _labsScriptPromise = null;

function loadScriptOnce(src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[data-lazy-src="${src}"]`)) {
      resolve();
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.defer = true;
    s.setAttribute("data-lazy-src", src);
    s.addEventListener("load", () => resolve());
    s.addEventListener("error", () => reject(new Error(`Failed to load ${src}`)));
    document.body.appendChild(s);
  });
}

export function ensureInteractiveLabsLoaded() {
  if (window.InteractiveLabs?.mount) return Promise.resolve();
  if (!_labsScriptPromise) {
    _labsScriptPromise = loadScriptOnce("diagrams/shared/lab.js")
      .then(() => loadScriptOnce("assets/js/interactive-labs.js"))
      .catch((err) => {
        _labsScriptPromise = null;
        throw err;
      });
  }
  return _labsScriptPromise;
}
