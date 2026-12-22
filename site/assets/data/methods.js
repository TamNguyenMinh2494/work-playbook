export const FAMILIES = {
  sequential: {
    labelVi: "Tuần tự",
    labelEn: "Sequential",
    color: "#0071e3",
    bg: "#eef6ff",
  },
  "iterative-experimental": {
    labelVi: "Bản mẫu",
    labelEn: "Experimental",
    color: "#5856d6",
    bg: "#f2f2ff",
  },
  "iterative-risk": {
    labelVi: "Rủi ro",
    labelEn: "Risk-driven",
    color: "#af52de",
    bg: "#faf0ff",
  },
  "iterative-rapid": {
    labelVi: "Nhanh",
    labelEn: "Rapid",
    color: "#ff2d55",
    bg: "#fff0f4",
  },
  iterative: {
    labelVi: "Lặp tiến hóa",
    labelEn: "Iterative",
    color: "#00c7be",
    bg: "#ecfdfc",
  },
  reuse: {
    labelVi: "Tái sử dụng",
    labelEn: "Reuse",
    color: "#8e8e93",
    bg: "#f4f4f5",
  },
  agile: {
    labelVi: "Agile",
    labelEn: "Agile",
    color: "#34c759",
    bg: "#eefbf2",
  },
  flow: {
    labelVi: "Dòng chảy",
    labelEn: "Flow",
    color: "#ff9500",
    bg: "#fff7eb",
  },
  operations: {
    labelVi: "Vận hành",
    labelEn: "Operations",
    color: "#ff6b00",
    bg: "#fff3eb",
  },
  ai: {
    labelVi: "AI / Agentic",
    labelEn: "AI / Agentic",
    color: "#1d1d1f",
    bg: "#f1f5f9",
  },
  quality: {
    labelVi: "Chất lượng",
    labelEn: "Quality",
    color: "#0f766e",
    bg: "#e6f7f5",
  },
};

export const ERAS = [
  {
    id: "era-1",
    range: "1970 – 1980s",
    titleVi: "Kỷ nguyên tuần tự và kiểm soát",
    titleEn: "Sequential and Verification Era",
    descVi: "Làm kỹ từng bước một lần, giống xây cầu hoặc đóng tàu.",
    descEn: "Execute each stage cleanly once, inspired by civil engineering.",
    ids: [1, 2, 3],
  },
  {
    id: "era-2",
    range: "1988 – 1990s",
    titleVi: "Kỷ nguyên lặp và quản trị rủi ro",
    titleEn: "Iterative and Risk Era",
    descVi: "Yêu cầu không đứng yên, cần bản mẫu và vòng lặp sớm.",
    descEn:
      "Requirements shift, calling for prototypes and explicit risk loops.",
    ids: [4, 5, 6, 7],
  },
  {
    id: "era-3",
    range: "1995 – 2004",
    titleVi: "Kỷ nguyên linh hoạt và dòng chảy",
    titleEn: "Agile and Flow Era",
    descVi: "Giao sớm, phản hồi liên tục, giảm lãng phí và giới hạn WIP.",
    descEn: "Ship early, learn quickly, reduce waste, and limit WIP.",
    ids: [8, 9, 10, 11],
  },
  {
    id: "era-4",
    range: "2009 – 2025",
    titleVi: "Kỷ nguyên tự động hóa và AI",
    titleEn: "Automation and AI Era",
    descVi: "Nối liền phát triển với vận hành và đưa AI agent vào vòng đời.",
    descEn:
      "Unify development and operations, then integrate AI agents with review gates.",
    ids: [12, 13],
  },
];

export const METHODS = [
  {
    order: 1,
    slug: "waterfall",
    name: "Waterfall",
    period: "1970",
    family: "sequential",
    status: "stable",
    painVi:
      'Làm tự phát kiểu "code rồi sửa", thiếu tài liệu, khó kiểm soát tiến độ và ngân sách.',
    painEn:
      "Ad-hoc coding without specs caused missed budgets and unclear progress.",
    ideaVi:
      "Chia dự án thành từng bậc một chiều: xong và khóa cổng bước trước mới xuống bước sau.",
    ideaEn:
      "One-way cascading phases where each stage closes before the next begins.",
    artifactVi: "SRS, bản thiết kế, mã nguồn, báo cáo kiểm thử",
    artifactEn: "SRS specification, design docs, source code, test reports",
    useVi:
      "Yêu cầu cực rõ, ít đổi, hợp đồng cố định hoặc ngành có chuẩn kiểm duyệt chặt.",
    useEn: "Fixed, well-understood requirements with strict regulatory gates.",
    notUseVi: "Startup hoặc sản phẩm mới chưa rõ nhu cầu người dùng.",
    notUseEn: "Startups or exploratory products where user needs shift often.",
    exampleVi:
      "Xây phần mềm quản lý nội bộ cố định hoặc app đặt trà sữa cơ bản đã chốt toàn bộ tính năng.",
    exampleEn:
      "Building an internal system or milk tea app with every feature frozen upfront.",
    limitVi:
      "Đổi ý ở cuối rất đắt, thúc đẩy Prototyping, V-Model và Spiral ra đời.",
    limitEn:
      "Late changes are very expensive, leading to Prototyping, V-Model, and Spiral.",
    match: { clarity: ["clear"], risk: ["high", "low"], pace: ["once"] },
  },
  {
    order: 2,
    slug: "prototyping",
    name: "Prototyping",
    period: "1980s",
    family: "iterative-experimental",
    status: "stable",
    painVi:
      "Khách hàng đọc tài liệu chữ không hình dung được sản phẩm cuối sẽ trông ra sao.",
    painEn:
      "Customers struggle to picture the final product from text specifications alone.",
    ideaVi:
      "Dựng nhanh bản mẫu thô để khách bấm thử, hiểu rõ yêu cầu thật trước khi code chính thức.",
    ideaEn:
      "Build rough mockups early to uncover real needs before full implementation.",
    artifactVi: "Bản mẫu giao diện (mockup/wireframe), biên bản phản hồi",
    artifactEn: "Clickable mockups, wireframes, user feedback notes",
    useVi: "Khi ý tưởng còn mơ hồ, cần thống nhất trải nghiệm người dùng sớm.",
    useEn:
      "Early product concepts where user experience needs quick validation.",
    notUseVi:
      "Khi nhầm bản mẫu vội vàng thành sản phẩm chạy thật (dễ sinh nợ kỹ thuật).",
    notUseEn: "When rushed prototypes are shipped directly as production code.",
    exampleVi:
      "Làm bản clickable Figma app trà sữa để chủ quán tự bấm thử luồng chọn topping.",
    exampleEn:
      "A clickable Figma milk tea flow tested with the shop owner before coding.",
    limitVi: "Dễ tốn thời gian chỉnh bản mẫu kéo dài nếu không chốt phạm vi.",
    limitEn: "Iteration can drag on if scope boundaries are never frozen.",
    match: {
      clarity: ["fuzzy", "evolving"],
      risk: ["low"],
      pace: ["sprint"],
    },
  },
  {
    order: 3,
    slug: "v-model",
    name: "V-Model",
    period: "1980s",
    family: "sequential",
    status: "stable",
    painVi:
      "Waterfall để kiểm thử tận cuối dự án nên lỗi thiết kế bị che giấu rất lâu.",
    painEn:
      "Waterfall leaves testing until the end, hiding design flaws for too long.",
    ideaVi:
      "Uốn Waterfall thành chữ V: mỗi bước thiết kế bên trái ghép đôi trực tiếp với một bước kiểm thử bên phải.",
    ideaEn:
      "Every design stage on the left pairs directly with a test stage on the right.",
    artifactVi: "Tài liệu thiết kế kèm kế hoạch kiểm thử tương ứng từng tầng",
    artifactEn:
      "Design documents paired with matching test plans at every level",
    useVi:
      "Hệ thống yêu cầu an toàn cao như y tế, ô tô, hàng không, ngân hàng.",
    useEn:
      "Safety-critical systems such as medical, automotive, aviation, or banking.",
    notUseVi: "Sản phẩm thị trường thay đổi nhanh hằng tuần.",
    notUseEn: "Fast-moving consumer products that pivot weekly.",
    exampleVi:
      "Mỗi tính năng thanh toán viết đặc tả xong là viết sẵn kịch bản test tương ứng.",
    exampleEn:
      "Each payment specification is paired with its acceptance test right away.",
    limitVi:
      "Vẫn cứng nhắc khi khách đổi yêu cầu giữa đường, mở đường cho Spiral.",
    limitEn:
      "Remains rigid when requirements shift mid-project, paving the way for Spiral.",
    match: { clarity: ["clear"], risk: ["high"], pace: ["once"] },
  },
  {
    order: 4,
    slug: "spiral",
    name: "Spiral",
    period: "1988",
    family: "iterative-risk",
    status: "stable",
    painVi:
      "Dự án lớn, đắt tiền dễ thất bại vì bỏ sót rủi ro kỹ thuật hoặc nghiệp vụ ở đầu.",
    painEn:
      "Large, costly projects fail when major technical or business risks stay hidden.",
    ideaVi:
      "Quay vòng xoắn ốc 4 góc: Lập kế hoạch, Đánh giá rủi ro, Dựng bản mẫu, Đánh giá lại.",
    ideaEn:
      "Expanding cycles repeating planning, risk analysis, prototyping, and review.",
    artifactVi: "Bảng theo dõi rủi ro (risk register), bản mẫu từng vòng",
    artifactEn: "Risk register, prototypes, and milestone review reports",
    useVi:
      "Dự án quy mô lớn, công nghệ mới, rủi ro cao cần kiểm chứng liên tục.",
    useEn: "Large, high-risk systems using unfamiliar technology.",
    notUseVi: "Dự án nhỏ, ngân sách hẹp vì chi phí quản trị rủi ro nặng.",
    notUseEn:
      "Small projects with tight budgets where risk overhead is excessive.",
    exampleVi:
      "Làm hệ thống ví thanh toán nội bộ: vòng 1 test bảo mật trước khi code giao diện đẹp.",
    exampleEn:
      "An internal wallet system validating security risks before polishing UI.",
    limitVi: "Quy trình phức tạp, đòi hỏi người quản lý giỏi nhận diện rủi ro.",
    limitEn: "Complex to run and heavily dependent on strong risk expertise.",
    match: {
      clarity: ["fuzzy", "evolving"],
      risk: ["high"],
      pace: ["sprint"],
    },
  },
  {
    order: 5,
    slug: "rad",
    name: "RAD",
    period: "1990s",
    family: "iterative-rapid",
    status: "stable",
    painVi:
      "Quy trình tài liệu nặng nề mất nhiều tháng hoặc nhiều năm mới có bản đầu tiên.",
    painEn:
      "Document-heavy cycles took months or years to produce a first working version.",
    ideaVi:
      "Đội nhỏ, công cụ trực quan, ghép module nhanh và có khách đồng hành phản hồi sát.",
    ideaEn:
      "Small teams, rapid visual tools, modular builds, and close user feedback.",
    artifactVi: "Bản mẫu chạy được, component tái sử dụng",
    artifactEn: "Working prototypes and reusable component modules",
    useVi: "Hệ thống doanh nghiệp cần giao nhanh trong 2 đến 3 tháng.",
    useEn: "Business applications needed within two to three months.",
    notUseVi: "Hệ thống quy mô siêu lớn hoặc thiếu người dùng đồng hành.",
    notUseEn: "Very large systems or teams without active user availability.",
    exampleVi:
      "Dùng low-code dựng nhanh cổng đặt hàng cho chuỗi quán trà sữa địa phương.",
    exampleEn:
      "Using low-code components to stand up a local milk tea ordering portal.",
    limitVi:
      "Khó nhân rộng cho đội đông người và dễ hy sinh kiến trúc dài hạn.",
    limitEn:
      "Hard to scale across large teams and easy to neglect long-term architecture.",
    match: {
      clarity: ["evolving", "fuzzy"],
      risk: ["low"],
      pace: ["sprint", "continuous"],
    },
  },
  {
    order: 6,
    slug: "iterative",
    name: "Iterative",
    period: "1990s",
    family: "iterative",
    status: "stable",
    painVi:
      "Cố làm hoàn hảo ngay một lần khiến toàn bộ rủi ro dồn vào ngày ra mắt.",
    painEn:
      "Trying to finish everything in one shot concentrates risk at launch.",
    ideaVi:
      "Xây phiên bản đơn giản trước, sau đó cải tiến dần từng lớp qua nhiều vòng lặp.",
    ideaEn:
      "Deliver a simple working core first, then refine across progressive cycles.",
    artifactVi: "Bản phát hành theo từng phiên bản (v0.1, v0.2, v1.0)",
    artifactEn: "Versioned releases (v0.1, v0.2, v1.0) and iteration reviews",
    useVi: "Khi chưa thể dự đoán mọi chi tiết nhưng đã rõ phần lõi cơ bản.",
    useEn: "When core goals are known even though details will evolve.",
    notUseVi: "Hợp đồng yêu cầu cố định tuyệt đối mọi chi tiết từ ngày đầu.",
    notUseEn: "Fixed-scope contracts demanding every detail locked on day one.",
    exampleVi:
      "App trà sữa v1 chỉ chọn món và gọi điện, v2 thêm giỏ hàng, v3 thêm tích điểm.",
    exampleEn:
      "v1 supports menu ordering, v2 adds a cart, v3 introduces loyalty points.",
    limitVi: "Nếu thiếu mục tiêu rõ mỗi vòng, phạm vi rất dễ phình to.",
    limitEn: "Without clear cycle goals, scope can expand unchecked.",
    match: {
      clarity: ["evolving", "fuzzy"],
      risk: ["low", "high"],
      pace: ["sprint"],
    },
  },
  {
    order: 7,
    slug: "product-line",
    name: "Product Line",
    period: "1990s",
    family: "reuse",
    status: "stable",
    painVi:
      "Xây đi xây lại hàng loạt phần mềm na ná nhau gây tốn gấp bội công sức.",
    painEn:
      "Rebuilding nearly identical software from scratch wastes major effort.",
    ideaVi:
      "Tách lõi dùng chung (platform) và biến thể cấu hình riêng cho từng khách hàng.",
    ideaEn:
      "Separate shared core assets from customer-specific configuration variants.",
    artifactVi: "Core architecture, feature model, cấu hình biến thể",
    artifactEn: "Core architecture, feature model, and variant configurations",
    useVi:
      "Công ty làm nhiều sản phẩm cùng họ (như chuỗi app F&B white-label).",
    useEn: "Organizations delivering a family of related products.",
    notUseVi: "Chỉ xây một sản phẩm độc bản duy nhất.",
    notUseEn: "Building a single one-off product.",
    exampleVi:
      "Một bộ lõi đặt đồ uống nhân bản ra 20 thương hiệu trà sữa khác nhau.",
    exampleEn: "One ordering core configured for 20 different milk tea brands.",
    limitVi: "Đầu tư ban đầu cao để thiết kế phần lõi đủ linh hoạt.",
    limitEn: "High upfront investment to keep the shared core flexible.",
    match: {
      clarity: ["clear"],
      risk: ["low"],
      pace: ["continuous", "sprint"],
    },
  },
  {
    order: 8,
    slug: "scrum",
    name: "Scrum",
    period: "1995",
    family: "agile",
    status: "stable",
    painVi: "Khách đổi yêu cầu liên tục nhưng quy trình cũ không kịp phản hồi.",
    painEn: "Fast-changing requirements outpaced rigid planning cycles.",
    ideaVi:
      "Chạy các Sprint ngắn (1 đến 4 tuần), cuối mỗi vòng đều có sản phẩm chạy được để nhận góp ý.",
    ideaEn:
      "Short 1 to 4 week Sprints shipping usable increments for early feedback.",
    artifactVi: "Product Backlog, Sprint Backlog, Increment",
    artifactEn: "Product Backlog, Sprint Backlog, Increment",
    useVi: "Sản phẩm công nghệ cần học hỏi từ thị trường thật sau mỗi 2 tuần.",
    useEn: "Products that benefit from frequent real-world feedback.",
    notUseVi:
      "Đội chỉ xử lý tác vụ hỗ trợ lẻ tẻ không thể đóng gói theo Sprint.",
    notUseEn: "Pure interrupt-driven support teams without fixed batch goals.",
    exampleVi:
      "Sprint 1 xong giỏ hàng, Sprint 2 thêm thanh toán Momo, Sprint 3 thêm mã giảm giá.",
    exampleEn:
      "Sprint 1 ships the cart, Sprint 2 adds wallet pay, Sprint 3 adds coupons.",
    limitVi:
      "Dễ thành họp hành hình thức nếu thiếu tự chủ và Definition of Done rõ.",
    limitEn:
      "Can decay into ceremony overhead without autonomy and a clear Definition of Done.",
    match: {
      clarity: ["evolving", "fuzzy"],
      risk: ["low"],
      pace: ["sprint"],
    },
  },
  {
    order: 9,
    slug: "xp",
    name: "Extreme Programming (XP)",
    period: "1996",
    family: "agile",
    status: "stable",
    painVi:
      "Phát triển nhanh theo Agile nhưng chất lượng code tụt dốc, bug chồng chất.",
    painEn:
      "Rapid delivery without engineering rigor creates fragile codebases.",
    ideaVi:
      "Đẩy mạnh kỷ luật kỹ thuật: viết test trước (TDD), pair programming, tích hợp liên tục.",
    ideaEn:
      "Pair agility with discipline: TDD, pair programming, and continuous integration.",
    artifactVi: "Bộ automated test, code sạch được refactor liên tục",
    artifactEn: "Automated test suites and continuously refactored code",
    useVi:
      "Dự án kỹ thuật phức tạp, yêu cầu thay đổi nhiều và cần chất lượng code cao.",
    useEn: "Complex codebases where change is frequent and quality matters.",
    notUseVi: "Đội không được dành thời gian cho kiểm thử tự động và refactor.",
    notUseEn:
      "Environments that disallow time for automated tests and refactoring.",
    exampleVi:
      "Hai lập trình viên ngồi cặp viết test tính tiền topping trước rồi mới viết hàm tính tiền.",
    exampleEn:
      "A pair writes pricing tests first, then implements topping calculations.",
    limitVi: "Đòi hỏi văn hóa kỹ thuật kỷ luật cao từ cả đội.",
    limitEn: "Requires sustained engineering discipline across the team.",
    match: {
      clarity: ["evolving"],
      risk: ["high", "low"],
      pace: ["sprint", "continuous"],
    },
  },
  {
    order: 10,
    slug: "lean",
    name: "Lean",
    period: "2003",
    family: "flow",
    status: "stable",
    painVi:
      "Nhiều tính năng, họp hành và bàn giao làm ra nhưng ít mang lại giá trị cho khách.",
    painEn:
      "Significant effort goes into unused features, waiting queues, and handoffs.",
    ideaVi:
      "Cắt bỏ lãng phí (waste), quyết định muộn nhất có thể và tối ưu toàn bộ chuỗi giá trị.",
    ideaEn:
      "Eliminate waste, defer decisions responsibly, and optimize the whole value stream.",
    artifactVi: "Value Stream Map, bảng loại bỏ lãng phí",
    artifactEn: "Value Stream Map and waste reduction backlog",
    useVi: "Tổ chức muốn tăng tốc độ giao giá trị mà không phình đội ngũ.",
    useEn: "Teams aiming to speed up delivery without expanding headcount.",
    notUseVi:
      "Khi bị áp dụng máy móc kiểu cắt giảm người thay vì bỏ lãng phí quy trình.",
    notUseEn:
      "When misread as headcount cutting rather than removing process waste.",
    exampleVi:
      "Bỏ 3 lớp duyệt giấy thừa trước khi đưa tính năng giảm giá ra cho quán trà sữa.",
    exampleEn:
      "Removing three redundant approval steps before releasing promo codes.",
    limitVi: "Là hệ tư duy rộng, thường cần kết hợp công cụ cụ thể như Kanban.",
    limitEn:
      "Broad philosophy that usually pairs with concrete practices like Kanban.",
    match: {
      clarity: ["evolving", "fuzzy"],
      risk: ["low"],
      pace: ["continuous"],
    },
  },
  {
    order: 11,
    slug: "kanban",
    name: "Kanban",
    period: "2004",
    family: "flow",
    status: "stable",
    painVi:
      "Ai cũng ôm quá nhiều việc cùng lúc, gây tắc cổ chai và không việc nào xong.",
    painEn:
      "Multitasking creates hidden queues, bottlenecks, and stalled work.",
    ideaVi:
      "Hiển thị trực quan bảng việc và giới hạn số việc đang làm (WIP limit).",
    ideaEn:
      "Visualize work and enforce explicit WIP limits to keep flow smooth.",
    artifactVi: "Bảng Kanban, chỉ số Cycle Time và Lead Time",
    artifactEn: "Kanban board, Cycle Time, and Lead Time metrics",
    useVi:
      "Đội vận hành, sửa bug, hỗ trợ hoặc làm việc liên tục không theo chu kỳ cứng.",
    useEn: "Operations, maintenance, and continuous delivery teams.",
    notUseVi: "Khi đội cố tình bỏ qua WIP limit (bảng chỉ còn để trang trí).",
    notUseEn:
      "Teams that ignore WIP limits and treat the board as a static checklist.",
    exampleVi:
      "Cột Đang làm giới hạn tối đa 2 thẻ; ai rảnh phụ gỡ tắc trước khi kéo thẻ mới.",
    exampleEn:
      "In Progress caps at 2 items; teammates unblock work before pulling more.",
    limitVi:
      "Không có mốc Sprint tự nhiên để ép đội nhìn lại định kỳ nếu thiếu kỷ luật.",
    limitEn:
      "No built-in Sprint boundary to trigger regular reviews without discipline.",
    match: {
      clarity: ["evolving", "clear"],
      risk: ["low"],
      pace: ["continuous"],
    },
  },
  {
    order: 12,
    slug: "devops",
    name: "DevOps & CI/CD",
    period: "2009",
    family: "operations",
    status: "stable",
    painVi:
      "Dev code xong chuyển qua tường cho Ops, mỗi lần triển khai đều nhiều rủi ro.",
    painEn:
      "Separation between Dev and Ops made releases slow, manual, and fragile.",
    ideaVi:
      "Gộp văn hóa Dev với Ops và tự động hóa build, test, deploy an toàn liên tục.",
    ideaEn:
      "Bridge Dev and Ops through automated CI/CD pipelines and observability.",
    artifactVi: "CI/CD pipeline, Infrastructure as Code, dashboard giám sát",
    artifactEn:
      "CI/CD pipelines, Infrastructure as Code, monitoring dashboards",
    useVi:
      "Sản phẩm online cần phát hành thường xuyên và phục hồi nhanh khi lỗi.",
    useEn: "Online services requiring frequent releases and fast recovery.",
    notUseVi: "Dự án dùng một lần không cần vận hành lâu dài.",
    notUseEn: "One-off projects without ongoing operations.",
    exampleVi:
      "Mỗi lần gộp code, hệ thống tự chạy bộ test rồi cập nhật app trà sữa không gián đoạn.",
    exampleEn:
      "Every merge runs automated tests and deploys without interrupting orders.",
    limitVi:
      "Đòi hỏi kỹ năng tự động hóa, giám sát và văn hóa chia sẻ trách nhiệm.",
    limitEn: "Requires automation skills, observability, and shared ownership.",
    match: {
      clarity: ["evolving", "clear"],
      risk: ["high", "low"],
      pace: ["continuous"],
    },
  },
  {
    order: 13,
    slug: "agentic-sdlc",
    name: "Agentic SDLC",
    period: "2025",
    family: "ai",
    status: "emerging",
    painVi:
      "Nhiều khâu lặp lại (đọc spec, viết test, tạo PR, rà lỗi) vẫn tốn nhiều sức người.",
    painEn:
      "Repetitive drafting, testing, and triage still bottleneck human teams.",
    ideaVi:
      "Đưa AI agent tham gia thực thi theo từng bước có kiểm soát, con người giữ vai trò định hướng và duyệt.",
    ideaEn:
      "AI agents execute scoped steps inside human-guided guardrails and review gates.",
    artifactVi: "Spec rõ ngữ cảnh, prompt/guardrails, bộ eval tự động",
    artifactEn:
      "Context-rich specs, guardrails, and automated evaluation suites",
    useVi:
      "Đội có quy trình kiểm thử và review rõ để kiểm chứng đầu ra của AI.",
    useEn:
      "Teams with solid automated tests and review gates to verify AI output.",
    notUseVi:
      "Thả AI tự đẩy thẳng lên production không có người duyệt và test tự động.",
    notUseEn:
      "Unreviewed automated production pushes without tests or human approval.",
    exampleVi:
      "Người viết spec ngắn gọn, AI agent sinh code và test, CI chạy kiểm chứng, dev duyệt cuối.",
    exampleEn:
      "A human writes the spec, an agent drafts code and tests, CI verifies, and a human approves.",
    limitVi: "Lĩnh vực đang biến đổi rất nhanh, chưa có chuẩn chung duy nhất.",
    limitEn: "Rapidly evolving practice without a single settled standard yet.",
    match: {
      clarity: ["evolving", "fuzzy", "clear"],
      risk: ["low", "high"],
      pace: ["continuous", "sprint"],
    },
  },
];
