import { signal, effect } from "./signals.js";
import { pickLocaleText } from "../firebase-client.js";

const STORAGE_KEY = "wp_lang";

export const UI_STRINGS = {
  vi: {
    tab_playbook: "Playbook",
    tab_toolkits: "Toolkits",
    tab_blog: "Blog",
    tab_labs: "Labs",
    tab_atlas: "Atlas",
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
    cmdk_group_atlas: "Bản đồ Atlas",
    error_load: "Không tải được dữ liệu. Kiểm tra kết nối mạng rồi tải lại trang.",
  },
  en: {
    tab_playbook: "Playbook",
    tab_toolkits: "Toolkits",
    tab_blog: "Blog",
    tab_labs: "Labs",
    tab_atlas: "Atlas",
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
    cmdk_group_atlas: "Atlas Domains",
    error_load: "Could not load data. Check your connection and retry.",
  },
};

export const DOMAIN_LABELS = {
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

export const TYPE_LABELS = {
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

function readStoredLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return saved;
  } catch {}
  return "vi";
}

export const langSignal = signal(readStoredLang());
export const i18nConfigSignal = signal({
  defaultLocale: "vi",
  enabledLocales: ["vi", "en"],
  fallbackOrder: ["vi", "en"],
});

export function setLang(lang) {
  langSignal.set(lang || "vi");
}

export function t(key) {
  const lang = langSignal();
  return UI_STRINGS[lang]?.[key] || UI_STRINGS.en?.[key] || key;
}

export function getDomainLabel(domainId, domainObj = null) {
  const lang = langSignal();
  const cfg = i18nConfigSignal();
  const fromDoc = domainObj ? pickLocaleText(domainObj.titles, lang, cfg.fallbackOrder) : "";
  if (fromDoc && fromDoc !== domainId) return fromDoc;
  const fallback = DOMAIN_LABELS[domainId];
  if (fallback) return fallback[lang] || fallback.en || domainId;
  return fromDoc || domainId;
}

export function getTypeLabel(typeKey) {
  const lang = langSignal();
  const pack = TYPE_LABELS[lang] || TYPE_LABELS.en;
  return pack[typeKey] || TYPE_LABELS.en[typeKey] || typeKey;
}

export function initI18n() {
  return effect(() => {
    const lang = langSignal();
    document.documentElement.setAttribute("lang", lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {}
  });
}
