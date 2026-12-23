/**
 * Human-readable VI/EN display labels for Atlas raw keys (roles, fundamentals, modern, labs).
 */

export const ROLE_LABELS = {
  "business-analyst": { vi: "Phân tích nghiệp vụ (BA)", en: "Business Analyst" },
  "cloud-network-engineer": { vi: "Kỹ sư mạng Cloud", en: "Cloud Network Engineer" },
  "cloud-support": { vi: "Hỗ trợ Cloud", en: "Cloud Support" },
  "compliance-analyst": { vi: "Chuyên viên tuân thủ", en: "Compliance Analyst" },
  "data-analyst": { vi: "Phân tích dữ liệu", en: "Data Analyst" },
  "data-scientist": { vi: "Nhà khoa học dữ liệu", en: "Data Scientist" },
  "database-developer": { vi: "Lập trình viên CSDL", en: "Database Developer" },
  "dba": { vi: "Quản trị CSDL (DBA)", en: "Database Administrator (DBA)" },
  "delivery-lead": { vi: "Trưởng điều phối chuyển giao", en: "Delivery Lead" },
  "distributed-systems-engineer": { vi: "Kỹ sư hệ thống phân tán", en: "Distributed Systems Engineer" },
  "fpga-engineer": { vi: "Kỹ sư FPGA", en: "FPGA Engineer" },
  "game-tools-engineer": { vi: "Kỹ sư công cụ Game", en: "Game Tools Engineer" },
  "gameplay-programmer": { vi: "Lập trình viên Gameplay", en: "Gameplay Programmer" },
  "graphics-engineer": { vi: "Kỹ sư đồ họa", en: "Graphics Engineer" },
  "hardware-architect": { vi: "Kiến trúc sư phần cứng", en: "Hardware Architect" },
  "iot-engineer": { vi: "Kỹ sư IoT", en: "IoT Engineer" },
  "it-auditor": { vi: "Kiểm toán viên CNTT", en: "IT Auditor" },
  "ml-engineer": { vi: "Kỹ sư Machine Learning", en: "ML Engineer" },
  "mobile-architect": { vi: "Kiến trúc sư Mobile", en: "Mobile Architect" },
  "network-technician": { vi: "Kỹ thuật viên mạng", en: "Network Technician" },
  "pentester": { vi: "Kiểm thử xâm nhập (Pentester)", en: "Penetration Tester" },
  "platform-engineer": { vi: "Kỹ sư nền tảng (Platform)", en: "Platform Engineer" },
  "product-designer": { vi: "Thiết kế sản phẩm", en: "Product Designer" },
  "project-manager": { vi: "Quản lý dự án (PM)", en: "Project Manager" },
  "quality-architect": { vi: "Kiến trúc sư chất lượng", en: "Quality Architect" },
  "risk-analyst": { vi: "Chuyên viên phân tích rủi ro", en: "Risk Analyst" },
  "sdet": { vi: "Kỹ sư kiểm thử tự động (SDET)", en: "SDET" },
  "smart-contract-auditor": { vi: "Kiểm toán Smart Contract", en: "Smart Contract Auditor" },
  "soc-analyst": { vi: "Chuyên viên giám sát an ninh (SOC)", en: "SOC Analyst" },
  "software-architect": { vi: "Kiến trúc sư phần mềm", en: "Software Architect" },
  "software-engineer": { vi: "Kỹ sư phần mềm", en: "Software Engineer" },
  "sre": { vi: "Kỹ sư độ tin cậy hệ thống (SRE)", en: "Site Reliability Engineer (SRE)" },
  "sustainability-architect": { vi: "Kiến trúc sư bền vững (Green IT)", en: "Sustainability Architect" },
  "ui-engineer": { vi: "Kỹ sư giao diện (UI)", en: "UI Engineer" },
  "ux-researcher": { vi: "Nghiên cứu trải nghiệm (UX)", en: "UX Researcher" },
};

export const FUNDAMENTAL_LABELS = {
  "fun-access-control": { vi: "Xác thực & phân quyền (Authn/Authz)", en: "Access Control & Auth" },
  "fun-accessibility": { vi: "Khả năng tiếp cận (Accessibility / a11y)", en: "Accessibility (a11y)" },
  "fun-automation-iac": { vi: "Tự động hóa & hạ tầng dạng mã (IaC)", en: "Automation & IaC" },
  "fun-computer-architecture": { vi: "Kiến trúc máy tính", en: "Computer Architecture" },
  "fun-concurrency": { vi: "Xử lý đồng thời (Concurrency)", en: "Concurrency" },
  "fun-control-loops": { vi: "Vòng lặp điều khiển & phản hồi", en: "Control Loops" },
  "fun-cryptography": { vi: "Mật mã học cơ bản", en: "Cryptography Basics" },
  "fun-data-modeling": { vi: "Mô hình hóa dữ liệu", en: "Data Modeling" },
  "fun-decision-metrics": { vi: "Chỉ số ra quyết định", en: "Decision Metrics" },
  "fun-dsa": { vi: "Cấu trúc dữ liệu & thuật toán", en: "Data Structures & Algorithms" },
  "fun-edge-cases": { vi: "Tư duy trường hợp biên", en: "Edge-Case Analysis" },
  "fun-feedback-loops": { vi: "Vòng lặp phản hồi người dùng", en: "Feedback Loops" },
  "fun-game-loop": { vi: "Vòng lặp game thời gian thực", en: "Real-Time Game Loop" },
  "fun-http-browser": { vi: "HTTP & cơ chế trình duyệt", en: "HTTP & Browser Pipeline" },
  "fun-idempotency": { vi: "Tính bất biến khi lặp (Idempotency)", en: "Idempotency" },
  "fun-indexing-caching": { vi: "Đánh chỉ mục & bộ nhớ đệm (Caching)", en: "Indexing & Caching" },
  "fun-interrupts-rtos": { vi: "Ngắt (ISR) & hệ điều hành thời gian thực", en: "Interrupts & RTOS" },
  "fun-linear-algebra-prob": { vi: "Đại số tuyến tính & xác suất", en: "Linear Algebra & Probability" },
  "fun-memory-lifecycle": { vi: "Vòng đời & quản lý bộ nhớ", en: "Memory Lifecycle" },
  "fun-networking": { vi: "Mạng máy tính cốt lõi", en: "Core Networking" },
  "fun-offline-sync": { vi: "Đồng bộ ngoại tuyến (Offline Sync)", en: "Offline Sync" },
  "fun-oop-fp": { vi: "Tư duy hướng đối tượng & hàm (OOP/FP)", en: "OOP & Functional Thinking" },
  "fun-os-linux": { vi: "Hệ điều hành & Linux", en: "Operating Systems & Linux" },
  "fun-osi-tcpip": { vi: "Mô hình OSI / TCP-IP", en: "OSI / TCP-IP Stack" },
  "fun-requirements-scope": { vi: "Phân tích yêu cầu & phạm vi", en: "Requirements & Scope" },
  "fun-routing-switching": { vi: "Định tuyến & chuyển mạch", en: "Routing & Switching" },
  "fun-rpc-contracts": { vi: "Giao ước API / RPC", en: "API & RPC Contracts" },
  "fun-sdlc": { vi: "Vòng đời phát triển phần mềm (SDLC)", en: "Software Dev Lifecycle (SDLC)" },
  "fun-serial-protocols": { vi: "Giao thức nối tiếp (UART/I2C/SPI)", en: "Serial Protocols (UART/I2C/SPI)" },
  "fun-sql-relational": { vi: "SQL & cơ sở dữ liệu quan hệ", en: "SQL & Relational DBs" },
  "fun-state-machines": { vi: "Máy trạng thái (State Machines)", en: "State Machines" },
  "fun-statistics-core": { vi: "Thống kê cốt lõi", en: "Core Statistics" },
  "fun-testing-pyramid": { vi: "Kim tự tháp kiểm thử", en: "Testing Pyramid" },
  "fun-threat-modeling": { vi: "Mô hình hóa mối đe dọa", en: "Threat Modeling" },
  "fun-transactions-acid": { vi: "Giao dịch & tính chất ACID", en: "ACID Transactions" },
  "fun-ui-layout-systems": { vi: "Hệ thống bố cục giao diện", en: "UI Layout Systems" },
  "fun-verification": { vi: "Kiểm chứng & đánh giá độ tin cậy", en: "Verification & Validation" },
  "fun-version-control": { vi: "Quản lý phiên bản (Git)", en: "Version Control (Git)" },
  "fun-virtualization": { vi: "Ảo hóa & container", en: "Virtualization" },
  "fun-wip-flow": { vi: "Quản trị dòng việc (WIP & Flow)", en: "WIP & Flow Management" },
};

export const MODERN_LABELS = {
  "mod-ai-accelerators": { vi: "Bộ tăng tốc phần cứng AI (NPU/GPU)", en: "AI Accelerators" },
  "mod-ai-assisted-dev": { vi: "Phát triển phần mềm có AI hỗ trợ", en: "AI-Assisted Development" },
  "mod-ai-assisted-prototyping": { vi: "Tạo mẫu nhanh bằng AI", en: "AI-Assisted Prototyping" },
  "mod-ai-security-guardrails": { vi: "Hàng rào bảo mật cho AI", en: "AI Security Guardrails" },
  "mod-analytics-engineering": { vi: "Kỹ thuật phân tích dữ liệu (dbt/ELT)", en: "Analytics Engineering" },
  "mod-blameless-postmortem": { vi: "Họp rút kinh nghiệm không đổ lỗi", en: "Blameless Postmortems" },
  "mod-carbon-aware-compute": { vi: "Tính toán thích ứng năng lượng sạch", en: "Carbon-Aware Compute" },
  "mod-continuous-compliance": { vi: "Tuân thủ liên tục (Continuous Compliance)", en: "Continuous Compliance" },
  "mod-continuous-discovery": { vi: "Khám phá người dùng liên tục", en: "Continuous Discovery" },
  "mod-contract-testing": { vi: "Kiểm thử hợp đồng API (Contract Testing)", en: "Contract Testing" },
  "mod-core-web-vitals": { vi: "Tối ưu Core Web Vitals", en: "Core Web Vitals" },
  "mod-cross-platform-bridges": { vi: "Cầu nối đa nền tảng di động", en: "Cross-Platform Bridges" },
  "mod-data-contracts": { vi: "Hợp đồng dữ liệu (Data Contracts)", en: "Data Contracts" },
  "mod-declarative-mobile-ui": { vi: "UI di động khai báo (SwiftUI/Compose)", en: "Declarative Mobile UI" },
  "mod-design-tokens": { vi: "Hệ thống Design Tokens", en: "Design Tokens" },
  "mod-devsecops": { vi: "Tích hợp bảo mật vào CI/CD (DevSecOps)", en: "DevSecOps" },
  "mod-distributed-tracing": { vi: "Truy vết phân tán (OpenTelemetry)", en: "Distributed Tracing" },
  "mod-ecs-architecture": { vi: "Kiến trúc ECS (Entity Component System)", en: "ECS Architecture" },
  "mod-edge-rendering": { vi: "Kết xuất tại biên (Edge Rendering)", en: "Edge Rendering" },
  "mod-edge-tinyml": { vi: "Học máy nhúng nhỏ (TinyML)", en: "Edge TinyML" },
  "mod-efficient-inference": { vi: "Tối ưu năng lượng suy luận AI", en: "Efficient Inference" },
  "mod-event-driven": { vi: "Kiến trúc hướng sự kiện", en: "Event-Driven Architecture" },
  "mod-finops": { vi: "Quản trị chi phí đám mây (FinOps)", en: "FinOps" },
  "mod-gitops": { vi: "Vận hành hạ tầng qua Git (GitOps)", en: "GitOps" },
  "mod-hw-security-enclaves": { vi: "Vùng bảo mật phần cứng (Enclaves)", en: "Hardware Security Enclaves" },
  "mod-hybrid-mesh": { vi: "Mạng lưới lai (Hybrid Mesh)", en: "Hybrid Mesh" },
  "mod-lakehouse": { vi: "Kiến trúc dữ liệu Lakehouse", en: "Lakehouse Architecture" },
  "mod-layer2-scaling": { vi: "Mở rộng Layer 2", en: "Layer-2 Scaling" },
  "mod-llm-evals": { vi: "Đánh giá định lượng LLM (Evals)", en: "LLM Evals" },
  "mod-local-first-storage": { vi: "Lưu trữ ưu tiên cục bộ (Local-First)", en: "Local-First Storage" },
  "mod-mlops": { vi: "Vận hành mô hình ML (MLOps/LLMOps)", en: "MLOps / LLMOps" },
  "mod-modular-monolith": { vi: "Nguyên khối dạng module (Modular Monolith)", en: "Modular Monolith" },
  "mod-mqtt-iot-telemetry": { vi: "Thu thập đo xa IoT (MQTT)", en: "MQTT IoT Telemetry" },
  "mod-ota-firmware": { vi: "Cập nhật firmware từ xa (OTA)", en: "OTA Firmware Updates" },
  "mod-outcome-roadmaps": { vi: "Lộ trình theo kết quả (Outcome Roadmaps)", en: "Outcome Roadmaps" },
  "mod-policy-as-code": { vi: "Chính sách dạng mã (Policy-as-Code)", en: "Policy-as-Code" },
  "mod-realtime-netcode": { vi: "Đồng bộ mạng thời gian thực (Netcode)", en: "Real-Time Netcode" },
  "mod-risc-v-open-hw": { vi: "Phần cứng mở RISC-V", en: "RISC-V Open Hardware" },
  "mod-sdn-overlay": { vi: "Mạng định nghĩa bằng phần mềm (SDN)", en: "SDN Overlay" },
  "mod-serverless-edge": { vi: "Serverless & Edge Compute", en: "Serverless & Edge" },
  "mod-shader-pipelines": { vi: "Đường ống đồ họa & Shader", en: "Shader Pipelines" },
  "mod-shift-left-ci": { vi: "Đưa kiểm thử sớm vào CI (Shift-Left)", en: "Shift-Left CI Testing" },
  "mod-signals-reactivity": { vi: "Phản ứng trạng thái bằng Signals", en: "Signals Reactivity" },
  "mod-smart-contract-auditing": { vi: "Kiểm toán hợp đồng thông minh", en: "Smart Contract Auditing" },
  "mod-tool-calling-contracts": { vi: "Giao ước gọi công cụ cho AI Agent", en: "Tool-Calling Contracts" },
  "mod-vector-rag": { vi: "Truy xuất tăng cường ngữ cảnh (Vector RAG)", en: "Vector RAG" },
  "mod-zero-knowledge-proofs": { vi: "Bằng chứng không tiết lộ (ZK-Proofs)", en: "Zero-Knowledge Proofs" },
  "mod-zero-trust": { vi: "Kiến trúc không tin cậy mặc định (Zero Trust)", en: "Zero Trust" },
  "mod-zero-trust-networking": { vi: "Mạng Zero-Trust", en: "Zero-Trust Networking" },
};

export const LAB_LABELS = {
  "lab-auth-boundary": { vi: "Mô phỏng ranh giới phân quyền", en: "Auth Boundary Lab" },
  "lab-cache-invalidation": { vi: "Mô phỏng hết hạn & làm mới cache", en: "Cache Invalidation Lab" },
  "lab-complexity-growth": { vi: "Mô phỏng tăng trưởng độ phức tạp", en: "Complexity Growth Lab" },
  "lab-dependency-coupling": { vi: "Mô phỏng phụ thuộc giữa module", en: "Dependency Coupling Lab" },
  "lab-dns-resolution": { vi: "Mô phỏng phân giải tên miền DNS", en: "DNS Resolution Lab" },
  "lab-error-budget": { vi: "Mô phỏng ngân sách lỗi (Error Budget)", en: "Error Budget Lab" },
  "lab-eval-loop": { vi: "Mô phỏng vòng lặp đánh giá AI", en: "Eval Loop Lab" },
  "lab-fault-injection": { vi: "Mô phỏng tiêm lỗi (Fault Injection)", en: "Fault Injection Lab" },
  "lab-feedback-latency": { vi: "Mô phỏng độ trễ vòng phản hồi", en: "Feedback Latency Lab" },
  "lab-fixed-timestep": { vi: "Mô phỏng bước thời gian cố định", en: "Fixed Timestep Lab" },
  "lab-frame-budget": { vi: "Mô phỏng ngân sách khung hình (FPS)", en: "Frame Budget Lab" },
  "lab-incident-timeline": { vi: "Mô phỏng dòng thời gian sự cố", en: "Incident Timeline Lab" },
  "lab-offline-queue": { vi: "Mô phỏng hàng đợi ngoại tuyến", en: "Offline Queue Lab" },
  "lab-packet-routing": { vi: "Mô phỏng định tuyến gói tin", en: "Packet Routing Lab" },
  "lab-pipeline-idempotency": { vi: "Mô phỏng pipeline bất biến (Idempotent)", en: "Pipeline Idempotency Lab" },
  "lab-polling-vs-interrupt": { vi: "So sánh Polling và Interrupt", en: "Polling vs Interrupt Lab" },
  "lab-query-plan": { vi: "Mô phỏng kế hoạch truy vấn SQL", en: "SQL Query Plan Lab" },
  "lab-rag-threshold": { vi: "Mô phỏng ngưỡng tìm kiếm RAG", en: "RAG Threshold Lab" },
  "lab-rate-limiter": { vi: "Mô phỏng giới hạn tần suất (Rate Limiter)", en: "Rate Limiter Lab" },
  "lab-render-budget": { vi: "Mô phỏng ngân sách kết xuất UI", en: "Render Budget Lab" },
  "lab-risk-matrix": { vi: "Mô phỏng ma trận rủi ro", en: "Risk Matrix Lab" },
  "lab-state-transition": { vi: "Mô phỏng chuyển đổi trạng thái UI", en: "State Transition Lab" },
  "lab-telemetry-backoff": { vi: "Mô phỏng thử lại đo xa (Backoff)", en: "Telemetry Backoff Lab" },
  "lab-threat-surface": { vi: "Mô phỏng bề mặt tấn công", en: "Threat Surface Lab" },
  "lab-timeout-retry": { vi: "Mô phỏng Timeout & Retry", en: "Timeout & Retry Lab" },
  "lab-tradeoff-matrix": { vi: "Mô phỏng ma trận đánh đổi", en: "Trade-off Matrix Lab" },
  "lab-wip-bottleneck": { vi: "Mô phỏng điểm nghẽn dòng việc (WIP)", en: "WIP Bottleneck Lab" },
};

function formatFallback(id) {
  return String(id || "")
    .replace(/^(fun|mod|lab)-/, "")
    .split("-")
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ""))
    .join(" ");
}

/** @param {string} id @param {string} lang @param {any[]} [careerRoles] */
export function resolveRoleLabel(id, lang, careerRoles = []) {
  const fromData = careerRoles.find((r) => r.id === id)?.title;
  if (fromData) return fromData[lang] || fromData.vi || fromData.en || id;
  const entry = ROLE_LABELS[id];
  if (entry) return entry[lang] || entry.vi || entry.en;
  return formatFallback(id);
}

/** @param {string} id @param {string} lang */
export function resolveFundamentalLabel(id, lang) {
  const entry = FUNDAMENTAL_LABELS[id];
  return entry ? entry[lang] || entry.vi || entry.en : formatFallback(id);
}

/** @param {string} id @param {string} lang */
export function resolveModernLabel(id, lang) {
  const entry = MODERN_LABELS[id];
  return entry ? entry[lang] || entry.vi || entry.en : formatFallback(id);
}

/** @param {string} id @param {string} lang */
export function resolveLabLabel(id, lang) {
  const entry = LAB_LABELS[id];
  return entry ? entry[lang] || entry.vi || entry.en : formatFallback(id);
}
