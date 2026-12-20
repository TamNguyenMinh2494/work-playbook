(() => {
  "use strict";

  const I18N = {
    vi: {
      doc_title: "Work Playbook: Bản đồ các mô hình làm việc",
      nav_chooser: "Chọn mô hình",
      nav_lab: "Mô phỏng",
      nav_timeline: "Tiến hóa 1970–2025",
      nav_catalog: "13 Phương pháp",
      hero_title: "Hiểu các mô hình làm việc qua chuyển động",
      hero_sub:
        "Bản đồ trực quan nối liền 13 phương pháp từ 1970 đến 2025, giúp sinh viên, người khác ngành và người có kinh nghiệm thấy rõ lý do mỗi mô hình cũ cần thay đổi và cách chọn cho dự án hôm nay.",
      hero_cta_primary: "Tìm mô hình phù hợp",
      hero_cta_secondary: "Mở phòng mô phỏng",
      era1_short: "Tuần tự và kiểm tra",
      era2_short: "Lặp và quản trị rủi ro",
      era3_short: "Linh hoạt và dòng chảy",
      era4_short: "Tự động hóa và AI",
      chooser_title: "Chọn mô hình theo tình huống dự án",
      chooser_sub:
        "Ba gợi ý phù hợp nhất sẽ cập nhật theo câu trả lời của bạn.",
      q1_label: "1. Yêu cầu dự án có rõ từ đầu không?",
      q2_label: "2. Nếu làm sai hoặc gặp lỗi, hậu quả thế nào?",
      q3_label: "3. Bạn muốn bàn giao sản phẩm kiểu nào?",
      q1_clear: "Rõ ràng",
      q1_evolving: "Hay đổi",
      q1_fuzzy: "Mơ hồ",
      q2_low: "Chấp nhận sửa dần",
      q2_high: "Rủi ro rất cao",
      q3_once: "Một lần",
      q3_sprint: "Từng chặng",
      q3_continuous: "Liên tục",
      lab_title: "Cùng một dự án. 13 cách vận hành khác nhau.",
      lab_sub:
        "Chọn mô hình để xem ứng dụng đặt trà sữa đi qua từng quy trình, rồi bấm nút đỏ để thử tình huống đổi yêu cầu giữa chừng.",
      tl_title: "Tại sao các mô hình liên tục thay đổi",
      tl_sub:
        "Mỗi phương pháp ra đời để giải quyết đúng giới hạn mà thế hệ trước để lại.",
      cat_title: "13 phương pháp theo nhóm",
      search_placeholder: "Tìm phương pháp...",
      empty_catalog:
        "Không có phương pháp phù hợp bộ lọc. Thử xóa từ khóa hoặc chọn nhóm Tất cả.",
      footer_license:
        "Nội dung cấp phép CC BY-SA 4.0. Template và mã nguồn cấp phép MIT.",
      back_top: "Lên đầu trang",
      all_families: "Tất cả",
      open_sections: "Đọc 7 mục",
      problem_label: "Vấn đề cũ:",
      modal_emerging:
        "Phương pháp đang thay đổi nhanh và chưa có chuẩn chung duy nhất.",
      modal_full_article: "Đọc bài đầy đủ",
      modal_use: "Nên dùng:",
      modal_not_use: "Không nên dùng:",
      modal_sections: [
        "Bối cảnh ra đời",
        "Nỗi đau cần giải quyết",
        "Nguyên lý cốt lõi",
        "Artifact đi kèm",
        "Khi nào nên dùng và không nên dùng",
        "Ví dụ thực tế",
        "Giới hạn và mốc tiếp theo",
      ],
    },
    en: {
      doc_title: "Work Playbook: Map of Software Delivery Models",
      nav_chooser: "Find a Model",
      nav_lab: "Simulation",
      nav_timeline: "Evolution 1970–2025",
      nav_catalog: "13 Methods",
      hero_title: "Understand how work models evolve in motion",
      hero_sub:
        "An interactive map connecting 13 methods from 1970 to 2025, built for students, non-tech teammates, and experienced practitioners to see why older models changed and how to pick one today.",
      hero_cta_primary: "Find your best fit",
      hero_cta_secondary: "Open simulation",
      era1_short: "Sequential and testing",
      era2_short: "Iterative and risk",
      era3_short: "Agile and flow",
      era4_short: "Automation and AI",
      chooser_title: "Pick a model by project context",
      chooser_sub:
        "The top three recommendations update based on your selections.",
      q1_label: "1. Are requirements clear upfront?",
      q2_label: "2. How costly is a mistake?",
      q3_label: "3. How do you want to deliver?",
      q1_clear: "Clear",
      q1_evolving: "Shifting",
      q1_fuzzy: "Unclear",
      q2_low: "Fixable iteratively",
      q2_high: "Very high risk",
      q3_once: "All at once",
      q3_sprint: "In increments",
      q3_continuous: "Continuously",
      lab_title: "Same project. 13 different ways to run it.",
      lab_sub:
        "Pick a model to watch the milk tea ordering app move through each process, then click the red button to inject a mid-project change.",
      tl_title: "Why delivery models keep changing",
      tl_sub:
        "Each method emerged to address the concrete limits left behind by the generation before it.",
      cat_title: "All 13 methods by family",
      search_placeholder: "Search methods...",
      empty_catalog:
        "No methods match the current filter. Clear the search or choose All.",
      footer_license:
        "Content licensed under CC BY-SA 4.0. Templates and code under MIT.",
      back_top: "Back to top",
      all_families: "All",
      open_sections: "Read 7 sections",
      problem_label: "Prior problem:",
      modal_emerging:
        "This method is changing rapidly and does not yet have a single shared standard.",
      modal_full_article: "Read full article",
      modal_use: "Use when:",
      modal_not_use: "Avoid when:",
      modal_sections: [
        "Background",
        "Problem it solves",
        "Core principles",
        "Artifacts",
        "When to use and when not to use",
        "Worked example",
        "Limits and what comes next",
      ],
    },
  };

  const FAMILIES = {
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
  };

  const ERAS = [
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

  const METHODS = [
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
      useEn:
        "Fixed, well-understood requirements with strict regulatory gates.",
      notUseVi: "Startup hoặc sản phẩm mới chưa rõ nhu cầu người dùng.",
      notUseEn:
        "Startups or exploratory products where user needs shift often.",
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
      useVi:
        "Khi ý tưởng còn mơ hồ, cần thống nhất trải nghiệm người dùng sớm.",
      useEn:
        "Early product concepts where user experience needs quick validation.",
      notUseVi:
        "Khi nhầm bản mẫu vội vàng thành sản phẩm chạy thật (dễ sinh nợ kỹ thuật).",
      notUseEn:
        "When rushed prototypes are shipped directly as production code.",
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
      limitVi:
        "Quy trình phức tạp, đòi hỏi người quản lý giỏi nhận diện rủi ro.",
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
      notUseEn:
        "Fixed-scope contracts demanding every detail locked on day one.",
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
      name: "Software Product Line",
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
      artifactEn:
        "Core architecture, feature model, and variant configurations",
      useVi:
        "Công ty làm nhiều sản phẩm cùng họ (như chuỗi app F&B white-label).",
      useEn: "Organizations delivering a family of related products.",
      notUseVi: "Chỉ xây một sản phẩm độc bản duy nhất.",
      notUseEn: "Building a single one-off product.",
      exampleVi:
        "Một bộ lõi đặt đồ uống nhân bản ra 20 thương hiệu trà sữa khác nhau.",
      exampleEn:
        "One ordering core configured for 20 different milk tea brands.",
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
      painVi:
        "Khách đổi yêu cầu liên tục nhưng quy trình cũ không kịp phản hồi.",
      painEn: "Fast-changing requirements outpaced rigid planning cycles.",
      ideaVi:
        "Chạy các Sprint ngắn (1 đến 4 tuần), cuối mỗi vòng đều có sản phẩm chạy được để nhận góp ý.",
      ideaEn:
        "Short 1 to 4 week Sprints shipping usable increments for early feedback.",
      artifactVi: "Product Backlog, Sprint Backlog, Increment",
      artifactEn: "Product Backlog, Sprint Backlog, Increment",
      useVi:
        "Sản phẩm công nghệ cần học hỏi từ thị trường thật sau mỗi 2 tuần.",
      useEn: "Products that benefit from frequent real-world feedback.",
      notUseVi:
        "Đội chỉ xử lý tác vụ hỗ trợ lẻ tẻ không thể đóng gói theo Sprint.",
      notUseEn:
        "Pure interrupt-driven support teams without fixed batch goals.",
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
      notUseVi:
        "Đội không được dành thời gian cho kiểm thử tự động và refactor.",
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
      limitVi:
        "Là hệ tư duy rộng, thường cần kết hợp công cụ cụ thể như Kanban.",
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
      limitEn:
        "Requires automation skills, observability, and shared ownership.",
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
      limitVi:
        "Lĩnh vực đang biến đổi rất nhanh, chưa có chuẩn chung duy nhất.",
      limitEn:
        "Rapidly evolving practice without a single settled standard yet.",
      match: {
        clarity: ["evolving", "fuzzy", "clear"],
        risk: ["low", "high"],
        pace: ["continuous", "sprint"],
      },
    },
  ];

  let lang = "vi";
  let selectedFamily = "all";
  let searchQuery = "";
  const chooserState = { clarity: "clear", risk: "low", pace: "once" };
  let existingUrls = new Set();

  const t = (key) => I18N[lang][key] || key;

  function loadCatalogUrls() {
    if (window.location.protocol === "file:") return;
    fetch("assets/methods.json")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        ["vi", "en"].forEach((code) => {
          (data[code] || []).forEach((item) => {
            if (item && item.url) existingUrls.add(item.url);
          });
        });
      })
      .catch(() => {});
  }

  function renderChooser() {
    document.querySelectorAll(".q-btn").forEach((btn) => {
      const active = chooserState[btn.dataset.q] === btn.dataset.val;
      btn.className = active
        ? "q-btn px-3 py-2.5 rounded-xl text-[12px] font-semibold border border-[#0071e3] bg-[#0071e3] text-white transition cursor-pointer"
        : "q-btn px-3 py-2.5 rounded-xl text-[12px] font-semibold border border-black/[0.08] bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed] transition cursor-pointer";
    });

    const scored = METHODS.map((m) => {
      let score = 0;
      if (m.match.clarity.includes(chooserState.clarity)) score += 3;
      if (m.match.risk.includes(chooserState.risk)) score += 2;
      if (m.match.pace.includes(chooserState.pace)) score += 2;
      if (chooserState.risk === "high" && m.slug === "v-model") score += 1;
      if (chooserState.pace === "continuous" && m.slug === "kanban") score += 1;
      return { m, score };
    })
      .sort((a, b) => b.score - a.score || a.m.order - b.m.order)
      .slice(0, 3);

    const grid = document.getElementById("recommendations-grid");
    if (!grid) return;
    grid.innerHTML = scored
      .map(({ m }, idx) => {
        const fam = FAMILIES[m.family];
        return `
          <button type="button" data-open-method="${m.order}" class="bento-card text-left bg-white rounded-[24px] p-5 border border-black/[0.04] shadow-sm flex flex-col justify-between cursor-pointer">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold" style="background:${fam.bg}; color:${fam.color}">${lang === "vi" ? fam.labelVi : fam.labelEn}</span>
                <span class="text-[11px] font-semibold text-[#6e6e73] tabular-nums">#${idx + 1} &middot; ${m.period}</span>
              </div>
              <h3 class="text-[18px] font-extrabold text-[#1d1d1f] tracking-tight">${m.name}</h3>
              <p class="text-[12.5px] text-[#6e6e73] mt-2 leading-relaxed">${lang === "vi" ? m.ideaVi : m.ideaEn}</p>
            </div>
            <div class="mt-4 pt-3 border-t border-black/[0.05] text-[12px] font-semibold text-[#0071e3]">
              ${t("open_sections")}
            </div>
          </button>`;
      })
      .join("");
  }

  function renderTimeline() {
    const container = document.getElementById("timeline-container");
    if (!container) return;
    container.innerHTML = ERAS.map((era) => {
      const items = era.ids
        .map((id) => METHODS.find((m) => m.order === id))
        .filter(Boolean);
      return `
        <div id="${era.id}" class="scroll-mt-20">
          <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-black/[0.08] pb-3 mb-5">
            <div class="flex items-baseline gap-3">
              <span class="text-[13px] font-bold text-[#0071e3] tabular-nums">${era.range}</span>
              <h3 class="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1d1d1f]">${lang === "vi" ? era.titleVi : era.titleEn}</h3>
            </div>
            <p class="text-[13px] text-[#6e6e73]">${lang === "vi" ? era.descVi : era.descEn}</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            ${items
              .map((m) => {
                const fam = FAMILIES[m.family];
                return `
                  <button type="button" data-open-method="${m.order}" class="bento-card text-left bg-[#f5f5f7] hover:bg-white rounded-[22px] p-5 border border-black/[0.04] flex flex-col justify-between cursor-pointer">
                    <div>
                      <div class="flex items-center justify-between gap-2 mb-2.5">
                        <span class="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#1d1d1f] tabular-nums">
                          <span class="w-2 h-2 rounded-full" style="background:${fam.color}"></span>
                          ${m.period}
                        </span>
                        ${m.status === "emerging" ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">emerging</span>' : ""}
                      </div>
                      <h4 class="text-[17px] font-extrabold text-[#1d1d1f]">${m.name}</h4>
                      <p class="text-[12.5px] text-[#6e6e73] mt-2 leading-relaxed">
                        <span class="font-semibold text-[#1d1d1f]">${t("problem_label")}</span>
                        ${lang === "vi" ? m.painVi : m.painEn}
                      </p>
                    </div>
                  </button>`;
              })
              .join("")}
          </div>
        </div>`;
    }).join("");
  }

  function renderFamilyPills() {
    const el = document.getElementById("family-pills");
    if (!el) return;
    const allBtn = `<button type="button" data-family="all" class="px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition cursor-pointer ${selectedFamily === "all" ? "bg-[#1d1d1f] text-white" : "bg-white text-[#6e6e73] hover:text-[#1d1d1f] border border-black/[0.08]"}">${t("all_families")}</button>`;
    const rest = Object.entries(FAMILIES)
      .map(([key, fam]) => {
        const active = selectedFamily === key;
        return `<button type="button" data-family="${key}" class="px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition cursor-pointer ${active ? "bg-[#1d1d1f] text-white" : "bg-white text-[#6e6e73] hover:text-[#1d1d1f] border border-black/[0.08]"}">${lang === "vi" ? fam.labelVi : fam.labelEn}</button>`;
      })
      .join("");
    el.innerHTML = allBtn + rest;
  }

  function renderCatalog() {
    const grid = document.getElementById("catalog-grid");
    if (!grid) return;
    const q = searchQuery.trim().toLowerCase();
    const list = METHODS.filter((m) => {
      const famOk = selectedFamily === "all" || m.family === selectedFamily;
      if (!famOk) return false;
      if (!q) return true;
      const hay =
        `${m.name} ${m.period} ${m.painVi} ${m.painEn} ${m.ideaVi} ${m.ideaEn}`.toLowerCase();
      return hay.includes(q);
    });

    if (!list.length) {
      grid.innerHTML = `<div class="sm:col-span-2 lg:col-span-3 text-center py-10 text-[14px] text-[#6e6e73] bg-white rounded-2xl border border-black/[0.05]">${t("empty_catalog")}</div>`;
      return;
    }

    grid.innerHTML = list
      .map((m) => {
        const fam = FAMILIES[m.family];
        return `
          <button type="button" data-open-method="${m.order}" class="bento-card text-left bg-white rounded-[22px] p-5 border border-black/[0.04] shadow-sm flex flex-col justify-between cursor-pointer">
            <div>
              <div class="flex items-center justify-between gap-2 mb-2.5">
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold" style="background:${fam.bg}; color:${fam.color}">${lang === "vi" ? fam.labelVi : fam.labelEn}</span>
                <span class="text-[11px] font-semibold text-[#6e6e73] tabular-nums">#${m.order} &middot; ${m.period}</span>
              </div>
              <h3 class="text-[17px] font-extrabold text-[#1d1d1f]">${m.name}</h3>
              <p class="text-[12.5px] text-[#6e6e73] mt-2 leading-relaxed">${lang === "vi" ? m.ideaVi : m.ideaEn}</p>
            </div>
            <div class="mt-4 pt-3 border-t border-black/[0.05] text-[12px] font-semibold text-[#0071e3]">
              ${t("open_sections")}
            </div>
          </button>`;
      })
      .join("");
  }

  function openModal(order) {
    const m = METHODS.find((x) => x.order === Number(order));
    if (!m) return;
    const modal = document.getElementById("detail-modal");
    const fam = FAMILIES[m.family];
    const titles = I18N[lang].modal_sections;

    document.getElementById("m-order").textContent = `#${m.order}`;
    document.getElementById("m-period").textContent = m.period;
    const famEl = document.getElementById("m-family");
    famEl.textContent = lang === "vi" ? fam.labelVi : fam.labelEn;
    famEl.style.background = fam.bg;
    famEl.style.color = fam.color;
    document
      .getElementById("m-emerging")
      .classList.toggle("hidden", m.status !== "emerging");
    document.getElementById("m-title").textContent = m.name;

    const closeBtn = document.getElementById("modal-close");
    if (closeBtn) {
      closeBtn.className =
        "w-9 h-9 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f] font-bold flex items-center justify-center transition cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]";
    }

    const artifactsRaw = lang === "vi" ? m.artifactVi : m.artifactEn;
    const artifactChips = artifactsRaw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .map(
        (item) =>
          `<span class="inline-flex items-center px-3 py-1 rounded-full text-[12px] font-medium bg-[#f5f5f7] text-[#1d1d1f] border border-black/[0.06]">${item}</span>`,
      )
      .join("");

    const checkIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="shrink-0"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
    const xIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="shrink-0"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;

    const fullUrl = `${lang}/methods/${m.slug}/index.html`;
    const showFullBtn = existingUrls.size === 0 || existingUrls.has(fullUrl);
    const fullLinkHtml =
      showFullBtn && window.location.protocol !== "file:"
        ? `<div class="flex justify-end pt-2"><a href="${fullUrl}" class="inline-flex items-center px-5 py-2.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[13px] font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0071e3]">${t("modal_full_article")}</a></div>`
        : "";

    const body = document.getElementById("modal-body");
    body.innerHTML = `
      <div class="space-y-4">
        ${m.status === "emerging" ? `<div class="rounded-xl px-3.5 py-2 bg-amber-50 border border-amber-200 text-[12.5px] text-amber-900">${t("modal_emerging")}</div>` : ""}

        <!-- Tầng 1: Điểm nhấn chính (Đọc trong 2 giây) -->
        <section class="rounded-2xl bg-[#eef6ff] border border-[#0071e3]/15 p-5">
          <div class="text-[11px] font-bold uppercase tracking-wider text-[#0071e3] mb-1.5">3. ${titles[2]}</div>
          <p class="text-[16px] sm:text-[17px] font-semibold text-[#1d1d1f] leading-[1.55] max-w-[65ch]">${lang === "vi" ? m.ideaVi : m.ideaEn}</p>
        </section>

        <!-- Tầng 2: Ra quyết định nhanh (Nên dùng vs Không nên dùng) -->
        <section>
          <div class="text-[11px] font-bold uppercase tracking-wider text-[#6e6e73] mb-2.5">5. ${titles[4]}</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="rounded-2xl bg-[#effaf3] border border-[#1a7f37]/20 p-4">
              <div class="flex items-center gap-2 text-[13px] font-bold text-[#146c2e] mb-1.5">
                ${checkIcon}
                <span>${t("modal_use").replace(":", "")}</span>
              </div>
              <p class="text-[14px] text-[#1d1d1f] leading-[1.55]">${lang === "vi" ? m.useVi : m.useEn}</p>
            </div>
            <div class="rounded-2xl bg-[#fef2f2] border border-[#cf222e]/20 p-4">
              <div class="flex items-center gap-2 text-[13px] font-bold text-[#a40e26] mb-1.5">
                ${xIcon}
                <span>${t("modal_not_use").replace(":", "")}</span>
              </div>
              <p class="text-[14px] text-[#1d1d1f] leading-[1.55]">${lang === "vi" ? m.notUseVi : m.notUseEn}</p>
            </div>
          </div>
        </section>

        <!-- Tầng 3: Bối cảnh, nỗi đau, ví dụ, artifact và giới hạn -->
        <section class="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-black/[0.07]">
          <div>
            <div class="text-[11px] font-bold uppercase tracking-wider text-[#6e6e73] mb-1">2. ${titles[1]}</div>
            <p class="text-[14px] text-[#1d1d1f] leading-[1.6]">${lang === "vi" ? m.painVi : m.painEn}</p>
          </div>
          <div>
            <div class="text-[11px] font-bold uppercase tracking-wider text-[#6e6e73] mb-1">1. ${titles[0]}</div>
            <p class="text-[14px] text-[#1d1d1f] leading-[1.6]">${lang === "vi" ? `Xuất hiện năm ${m.period}, thuộc nhóm ${fam.labelVi}.` : `Emerged in ${m.period}, part of the ${fam.labelEn} family.`}</p>
          </div>
        </section>

        <section class="pt-4 border-t border-black/[0.07]">
          <div class="text-[11px] font-bold uppercase tracking-wider text-[#6e6e73] mb-1.5">6. ${titles[5]}</div>
          <p class="text-[14px] text-[#1d1d1f] leading-[1.6] max-w-[68ch]">${lang === "vi" ? m.exampleVi : m.exampleEn}</p>
        </section>

        <section class="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-black/[0.07]">
          <div>
            <div class="text-[11px] font-bold uppercase tracking-wider text-[#6e6e73] mb-2">4. ${titles[3]}</div>
            <div class="flex flex-wrap gap-2">${artifactChips}</div>
          </div>
          <div>
            <div class="text-[11px] font-bold uppercase tracking-wider text-[#6e6e73] mb-1.5">7. ${titles[6]}</div>
            <p class="text-[14px] text-[#424245] leading-[1.6]">${lang === "vi" ? m.limitVi : m.limitEn}</p>
          </div>
        </section>

        ${fullLinkHtml}
      </div>`;
    body.scrollTop = 0;
    modal.classList.remove("hidden");
    modal.classList.add("flex");
  }
  function closeModal() {
    const modal = document.getElementById("detail-modal");
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }

  function applyLanguage() {
    document.documentElement.lang = lang;
    document.title = t("doc_title");
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (I18N[lang][key]) el.textContent = I18N[lang][key];
    });
    document.querySelectorAll("[data-i18n-opt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-opt");
      if (I18N[lang][key]) el.textContent = I18N[lang][key];
    });
    const search = document.getElementById("search-input");
    if (search) search.placeholder = t("search_placeholder");

    const viBtn = document.getElementById("lang-vi");
    const enBtn = document.getElementById("lang-en");
    if (viBtn && enBtn) {
      viBtn.className =
        lang === "vi"
          ? "px-2.5 py-0.5 rounded-full bg-white text-[#1d1d1f] shadow-sm transition cursor-pointer"
          : "px-2.5 py-0.5 rounded-full text-[#6e6e73] hover:text-[#1d1d1f] transition cursor-pointer";
      enBtn.className =
        lang === "en"
          ? "px-2.5 py-0.5 rounded-full bg-white text-[#1d1d1f] shadow-sm transition cursor-pointer"
          : "px-2.5 py-0.5 rounded-full text-[#6e6e73] hover:text-[#1d1d1f] transition cursor-pointer";
    }

    renderChooser();
    renderTimeline();
    renderFamilyPills();
    renderCatalog();
    if (
      window.WorkPlaybookLab &&
      typeof window.WorkPlaybookLab.setLang === "function"
    ) {
      window.WorkPlaybookLab.setLang(lang);
    }
  }

  function bindEvents() {
    const nav = document.querySelector(".nav");
    window.addEventListener(
      "scroll",
      () => {
        if (nav) nav.classList.toggle("scrolled", window.scrollY > 4);
      },
      { passive: true },
    );

    const viBtn = document.getElementById("lang-vi");
    const enBtn = document.getElementById("lang-en");
    if (viBtn)
      viBtn.addEventListener("click", () => {
        lang = "vi";
        applyLanguage();
      });
    if (enBtn)
      enBtn.addEventListener("click", () => {
        lang = "en";
        applyLanguage();
      });

    const search = document.getElementById("search-input");
    if (search) {
      search.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderCatalog();
      });
    }

    document.addEventListener("click", (e) => {
      const qBtn = e.target.closest(".q-btn");
      if (qBtn) {
        chooserState[qBtn.dataset.q] = qBtn.dataset.val;
        renderChooser();
        return;
      }

      const famBtn = e.target.closest("[data-family]");
      if (famBtn) {
        selectedFamily = famBtn.dataset.family;
        renderFamilyPills();
        renderCatalog();
        return;
      }

      const eraBtn = e.target.closest("[data-jump-era]");
      if (eraBtn) {
        const target = document.getElementById(eraBtn.dataset.jumpEra);
        if (target) target.scrollIntoView({ behavior: "smooth" });
        return;
      }

      const openBtn = e.target.closest("[data-open-method]");
      if (openBtn) {
        openModal(openBtn.dataset.openMethod);
        return;
      }

      if (e.target.id === "modal-close" || e.target.id === "detail-modal") {
        closeModal();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  function init() {
    loadCatalogUrls();
    bindEvents();
    applyLanguage();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
