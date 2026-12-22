(() => {
  "use strict";

  const UI = {
    vi: {
      play: "Chạy tự động",
      pause: "Tạm dừng",
      reset: "Đặt lại",
      chaos: "Chèn đổi yêu cầu",
      chaosActive: "Tắt đổi yêu cầu",
      prev: "Bước trước",
      next: "Bước tiếp",
      stepPrefix: "Bước",
    },
    en: {
      play: "Auto play",
      pause: "Pause",
      reset: "Reset",
      chaos: "Inject change",
      chaosActive: "Clear change",
      prev: "Previous",
      next: "Next step",
      stepPrefix: "Step",
    },
  };

  function packet(pathD, color, dur, delay = "0s", r = 5.5) {
    return `<circle r="${r}" fill="${color}" style="filter:drop-shadow(0 0 6px ${color})"><animateMotion dur="${dur}" begin="${delay}" repeatCount="indefinite" path="${pathD}" /></circle>`;
  }

  const MODELS = {
    waterfall: {
      period: "1970",
      vi: {
        name: "Waterfall",
        caption: "Mỗi giai đoạn phải ký duyệt xong mới chảy xuống bậc dưới.",
        chaosMsg:
          "Khách thêm Tích điểm lúc đang Code: luồng đỏ quay ngược về Yêu cầu và Thiết kế lại.",
        steps: [
          "Yêu cầu (SRS)",
          "Thiết kế",
          "Lập trình",
          "Kiểm thử",
          "Triển khai",
          "Bảo trì",
        ],
        notes: [
          "Đội phỏng vấn chủ quán và chốt toàn bộ tài liệu đặc tả (menu, size, topping, thanh toán). Ký duyệt xong thì khóa phạm vi.",
          "Kiến trúc sư vẽ cơ sở dữ liệu đơn hàng, sơ đồ API và giao diện chi tiết trước khi viết dòng code đầu tiên.",
          "Lập trình viên bám sát tài liệu thiết kế để xây toàn bộ chức năng app trà sữa một mạch.",
          "QA kiểm thử toàn bộ ứng dụng cùng lúc sau khi code xong. Lỗi thiết kế từ đầu thường lộ ra rất muộn ở bước này.",
          "Đưa app lên cửa hàng ứng dụng và bàn giao một lần cho chủ quán đưa vào vận hành.",
          "Sửa lỗi phát sinh và bảo trì định kỳ. Mọi thay đổi lớn gần như phải khởi động một chu kỳ mới.",
        ],
      },
      en: {
        name: "Waterfall",
        caption: "Each phase is signed off before flowing down to the next.",
        chaosMsg:
          "Loyalty Points added during coding: rework loops backward to Requirements and Design.",
        steps: [
          "Requirements",
          "Design",
          "Build",
          "Test",
          "Deploy",
          "Maintain",
        ],
        notes: [
          "Interview the shop owner and lock the full spec (menu, sizes, toppings, checkout) before design begins.",
          "Design the order database, APIs, and full UI flows upfront before writing production code.",
          "Engineers implement the entire app strictly following the frozen design documents.",
          "QA tests the full application after coding ends; early requirement flaws often surface late here.",
          "Release the finished app to the store and hand it over in a single delivery milestone.",
          "Patch defects and maintain operations; major feature requests require reopening a new cycle.",
        ],
      },
      render(svgEl, lang, step, chaos) {
        const steps = this[lang].steps;
        const pts = steps.map((_, i) => [95 + i * 124, 52 + i * 38]);
        let lineD = `M ${pts[0][0]} ${pts[0][1]}`;
        for (let i = 1; i < pts.length; i++)
          lineD += ` L ${pts[i][0]} ${pts[i - 1][1]} L ${pts[i][0]} ${pts[i][1]}`;
        let out = `<path d="${lineD}" fill="none" stroke="${chaos ? "#ff453a" : "#64d2ff"}" stroke-width="2.5" class="${chaos ? "wp-dash-rev" : "wp-dash"}" opacity="0.8"/>`;
        steps.forEach((label, i) => {
          const x = 36 + i * 124;
          const y = 34 + i * 38;
          const active = i === step;
          const done = i < step;
          const broken = chaos && i <= 2;
          out += `<rect x="${x}" y="${y}" width="118" height="36" rx="8" fill="${broken ? "#3a1f1f" : active ? "#1b3a50" : done ? "#182834" : "#1c1c1e"}" stroke="${broken ? "#ff453a" : active || done ? "#64d2ff" : "#3a3a3c"}" stroke-width="${active || broken ? 2.2 : 1.2}" class="${broken ? "wp-warn" : active ? "wp-glow" : ""}"/>`;
          out += `<text x="${x + 59}" y="${y + 22}" text-anchor="middle" fill="${active || done || broken ? "#f5f5f7" : "#8e8e93"}" font-size="12" font-family="system-ui,sans-serif">${label}</text>`;
        });
        out += packet(lineD, chaos ? "#ff453a" : "#64d2ff", "4.2s", "0s", 5.5);
        if (chaos) {
          const backD = "M 340 128 C 200 225, 72 190, 95 70";
          out += `<path d="${backD}" fill="none" stroke="#ff453a" stroke-width="2.8" class="wp-dash"/>`;
          out += packet(backD, "#ff453a", "1.6s", "0s", 6);
          out += `<text x="195" y="226" text-anchor="middle" fill="#ff453a" font-size="12" font-weight="600" font-family="system-ui,sans-serif">${lang === "vi" ? "Chi phí làm lại cao" : "Costly rework loop"}</text>`;
        }
        svgEl.innerHTML = out;
      },
    },

    prototyping: {
      period: "1980s",
      vi: {
        name: "Prototyping",
        caption: "Dựng nhanh bản mẫu click được cho khách dùng thử sớm.",
        chaosMsg:
          "Khách đổi luồng chọn đường đá trên bản mẫu: xử lý ngay trong vài giờ.",
        steps: [
          "Lắng nghe ý tưởng",
          "Dựng bản mẫu",
          "Khách dùng thử",
          "Chỉnh mẫu",
          "Chốt thiết kế",
          "Xây bản chính",
        ],
        notes: [
          "Gom nhanh các mong muốn cơ bản của chủ quán thay vì cố viết tài liệu dày hàng chục trang.",
          "Tạo bản mẫu giao diện click được (wireframe/mockup) chỉ tập trung vào luồng đặt ly và chọn topping.",
          "Đưa thẳng cho chủ quán và nhân viên quầy bấm thử để phát hiện chỗ khó hiểu ngay lập tức.",
          "Cập nhật lại bản mẫu theo phản hồi thực tế. Vòng này lặp vài lần nhưng chi phí rất rẻ.",
          "Khi mọi người đã nhìn thấy cùng một trải nghiệm rõ ràng, đội chính thức chốt thiết kế.",
          "Viết code sản phẩm thật dựa trên mẫu đã kiểm chứng, tránh nhét bản mẫu vội vàng lên production.",
        ],
      },
      en: {
        name: "Prototyping",
        caption:
          "Build a clickable mock so users test before production coding.",
        chaosMsg:
          "Sugar/ice flow tweaked on the mock: resolved in hours before real coding.",
        steps: [
          "Gather ideas",
          "Quick mock",
          "User tryout",
          "Refine mock",
          "Confirm UX",
          "Build real app",
        ],
        notes: [
          "Capture the shop owner's core goals quickly instead of writing a massive upfront spec.",
          "Assemble a clickable wireframe focusing on drink selection and topping customization.",
          "Let staff and customers tap through the mock to expose UX friction right away.",
          "Adjust the prototype based on real feedback; looping here takes hours instead of weeks.",
          "Freeze the validated experience once everyone agrees on how the app should feel.",
          "Implement clean production code from the confirmed design rather than shipping throwaway mock code.",
        ],
      },
      render(svgEl, lang, step, chaos) {
        const s = this[lang].steps;
        const cx = 260,
          cy = 148,
          r = 84;
        const circleD = `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.1} ${cy - r} Z`;
        const exitD = `M ${cx + r} ${cy} L 690 ${cy}`;
        let out = `<path d="${circleD}" fill="none" stroke="${chaos ? "#ff9f0a" : "#5e5ce6"}" stroke-width="2.5" class="wp-dash"/>`;
        out += `<path d="${exitD}" fill="none" stroke="${step >= 4 ? "#30d158" : "#3a3a3c"}" stroke-width="2.5" class="${step >= 4 ? "wp-dash" : ""}"/>`;
        s.slice(0, 4).forEach((label, i) => {
          const ang = -Math.PI / 2 + (i * Math.PI) / 2;
          const x = cx + Math.cos(ang) * r,
            y = cy + Math.sin(ang) * r;
          const active = i === step;
          out += `<rect x="${x - 66}" y="${y - 19}" width="132" height="38" rx="10" fill="${active ? "#2d2a5e" : "#1c1c1e"}" stroke="${chaos && i === 3 ? "#ff9f0a" : active ? "#5e5ce6" : "#3a3a3c"}" stroke-width="2" class="${chaos && i === 3 ? "wp-warn" : active ? "wp-glow" : ""}"/>`;
          out += `<text x="${x}" y="${y + 4}" text-anchor="middle" fill="#f5f5f7" font-size="11.5" font-family="system-ui,sans-serif">${label}</text>`;
        });
        s.slice(4).forEach((label, idx) => {
          const x = 456 + idx * 150;
          const active = step === 4 + idx;
          out += `<rect x="${x}" y="126" width="132" height="44" rx="10" fill="${active ? "#193326" : "#1c1c1e"}" stroke="${active || step > 4 + idx ? "#30d158" : "#3a3a3c"}" stroke-width="2" class="${active ? "wp-glow" : ""}"/>`;
          out += `<text x="${x + 66}" y="152" text-anchor="middle" fill="#f5f5f7" font-size="12" font-family="system-ui,sans-serif">${label}</text>`;
        });
        out += packet(
          circleD,
          chaos ? "#ff9f0a" : "#bf5af2",
          chaos ? "1.6s" : "3.2s",
          "0s",
          6,
        );
        out += packet(exitD, "#30d158", "2.6s", "0.5s", 5);
        out += `<text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="${chaos ? "#ff9f0a" : "#aeaeb2"}" font-size="11.5" font-weight="600" font-family="system-ui,sans-serif">${chaos ? (lang === "vi" ? "Sửa trên mẫu" : "Tweak mock") : lang === "vi" ? "Vòng thử nhanh" : "Fast loop"}</text>`;
        svgEl.innerHTML = out;
      },
    },

    "v-model": {
      period: "1980s",
      vi: {
        name: "V-Model",
        caption:
          "Mỗi bước thiết kế bên trái ghép đôi với một tầng kiểm thử đối xứng bên phải.",
        chaosMsg:
          "Đổi công thức thuế hóa đơn: cả cặp Yêu cầu/UAT lẫn Kiến trúc/Integration đều báo cảnh báo.",
        steps: [
          "Yêu cầu",
          "Kiến trúc",
          "Thiết kế chi tiết",
          "Lập trình",
          "Unit Test",
          "Integration Test",
          "Nghiệm thu",
        ],
        notes: [
          "Chốt yêu cầu nghiệp vụ đặt món và viết luôn kịch bản nghiệm thu (UAT) tương ứng ngay từ đầu.",
          "Thiết kế kiến trúc giữa app khách, backend và cổng thanh toán, kèm kế hoạch Integration Test.",
          "Thiết kế chi tiết từng hàm tính giá topping, giảm giá và chuẩn bị bộ Unit Test đi kèm.",
          "Đáy chữ V: lập trình viên viết code theo đúng thiết kế chi tiết đã duyệt.",
          "Chạy Unit Test để xác nhận từng hàm tính tiền và giỏ hàng hoạt động chính xác.",
          "Chạy Integration Test để xác minh luồng đặt đơn nối đúng với thanh toán và in hóa đơn.",
          "Khách hàng chạy kịch bản nghiệm thu (UAT) đã soạn từ Bước 1 để ký bàn giao.",
        ],
      },
      en: {
        name: "V-Model",
        caption:
          "Every design phase on the left pairs with a matching test phase on the right.",
        chaosMsg:
          "Tax rule changes: both Requirements/UAT and Architecture/Integration pairs flag rework.",
        steps: [
          "Requirements",
          "Architecture",
          "Detail Design",
          "Coding",
          "Unit Test",
          "Integration Test",
          "Acceptance",
        ],
        notes: [
          "Lock business requirements and author matching Acceptance Test (UAT) plans upfront.",
          "Define system architecture connecting app, backend, and payments, paired with Integration Test plans.",
          "Detail each pricing and cart module alongside its planned Unit Tests.",
          "Bottom of the V: engineers implement code matching the approved detailed design.",
          "Run Unit Tests to verify each isolated calculation and validation rule.",
          "Run Integration Tests to verify ordering, payment, and receipt systems work together.",
          "Execute the UAT scripts created in Step 1 for formal sign-off.",
        ],
      },
      render(svgEl, lang, step, chaos) {
        const s = this[lang].steps;
        const c = [
          [70, 56],
          [160, 122],
          [250, 188],
          [390, 236],
          [530, 188],
          [620, 122],
          [710, 56],
        ];
        const vPath = `M ${c.map((p) => p.join(" ")).join(" L ")}`;
        let out = "";
        [
          [0, 6],
          [1, 5],
          [2, 4],
        ].forEach(([l, r]) => {
          const pd = `M ${c[l][0]} ${c[l][1]} L ${c[r][0]} ${c[r][1]}`;
          out += `<path d="${pd}" fill="none" stroke="${chaos ? "#ff453a" : "#5ac8fa"}" stroke-width="${chaos ? 2.2 : 1.4}" class="${chaos ? "wp-dash-rev" : "wp-dash"}" opacity="0.65"/>`;
          if (chaos) out += packet(pd, "#ff453a", "1.4s", "0s", 4.5);
        });
        out += `<path d="${vPath}" fill="none" stroke="#64d2ff" stroke-width="2.5" class="wp-dash"/>`;
        c.forEach(([x, y], i) => {
          const active = i === step;
          const warn = chaos && (i === 0 || i === 1 || i === 5 || i === 6);
          out += `<rect x="${x - 60}" y="${y - 18}" width="120" height="36" rx="8" fill="${warn ? "#3a1f1f" : active ? "#1b3a50" : "#1c1c1e"}" stroke="${warn ? "#ff453a" : active ? "#64d2ff" : "#3a3a3c"}" stroke-width="2" class="${warn ? "wp-warn" : active ? "wp-glow" : ""}"/>`;
          out += `<text x="${x}" y="${y + 4}" text-anchor="middle" fill="#f5f5f7" font-size="11" font-family="system-ui,sans-serif">${s[i]}</text>`;
        });
        out += packet(vPath, "#64d2ff", "4.4s", "0s", 5.5);
        svgEl.innerHTML = out;
      },
    },

    spiral: {
      period: "1988",
      vi: {
        name: "Spiral",
        caption: "Mỗi vòng xoắn quét qua 4 góc để xử lý rủi ro lớn nhất trước.",
        chaosMsg:
          "Rủi ro thanh toán QR treo tiền xuất hiện: vòng tiếp theo cô lập rủi ro này trước.",
        steps: [
          "Vòng 1: Mục tiêu",
          "Vòng 1: Rủi ro",
          "Vòng 2: Bản mẫu",
          "Vòng 2: Rủi ro",
          "Vòng 3: Tích hợp",
          "Vòng 3: Đánh giá",
        ],
        notes: [
          "Xác định mục tiêu của vòng đầu tiên: chứng minh hệ thống thanh toán QR chạy an toàn.",
          "Liệt kê rủi ro lớn nhất (mất mạng giữa chừng gây trừ tiền nhưng chưa tạo đơn).",
          "Xây bản mẫu thử nghiệm cơ chế hoàn tiền/đối soát trước khi đầu tư giao diện đẹp.",
          "Rà soát lại rủi ro hiệu năng khi 500 khách đặt cùng lúc giờ cao điểm.",
          "Tích hợp đầy đủ menu, giỏ hàng và thanh toán đã giảm thiểu rủi ro.",
          "Chủ quán đánh giá kết quả vòng 3 để quyết định mở rộng hay dừng phạm vi.",
        ],
      },
      en: {
        name: "Spiral",
        caption: "Each expanding loop checks risks before investing further.",
        chaosMsg:
          "QR timeout risk flagged: next spiral isolates payment recovery first.",
        steps: [
          "Loop 1: Goals",
          "Loop 1: Risks",
          "Loop 2: Mock",
          "Loop 2: Risks",
          "Loop 3: Build",
          "Loop 3: Review",
        ],
        notes: [
          "Define the first loop's goal: prove QR payments settle reliably.",
          "Identify top failure modes such as dropped connections charging without creating an order.",
          "Prototype reconciliation and recovery flows before investing in polished UI.",
          "Re-evaluate load risks when 500 customers order simultaneously during lunch rush.",
          "Integrate menu, cart, and hardened payments once major risks are mitigated.",
          "Stakeholders review outcomes to plan the next spiral or sign off.",
        ],
      },
      render(svgEl, lang, step, chaos) {
        const cx = 390,
          cy = 146;
        let out = `<line x1="140" y1="${cy}" x2="640" y2="${cy}" stroke="#2c2c2e" stroke-width="1.5"/><line x1="${cx}" y1="22" x2="${cx}" y2="270" stroke="#2c2c2e" stroke-width="1.5"/>`;
        const labels =
          lang === "vi"
            ? [
                ["Mục tiêu", 220, 44],
                ["Phân tích rủi ro", 560, 44],
                ["Đánh giá", 220, 258],
                ["Xây dựng", 560, 258],
              ]
            : [
                ["Objectives", 220, 44],
                ["Risk analysis", 560, 44],
                ["Review", 220, 258],
                ["Build", 560, 258],
              ];
        labels.forEach(([t, x, y]) => {
          out += `<text x="${x}" y="${y}" text-anchor="middle" fill="#8e8e93" font-size="12" font-family="system-ui,sans-serif">${t}</text>`;
        });
        let d = `M ${cx} ${cy}`;
        for (let i = 1; i <= 110; i++) {
          const f = i / 110,
            a = f * 2.75 * Math.PI * 2,
            rad = 16 + f * (96 + step * 5);
          d += ` L ${(cx + Math.cos(a) * rad).toFixed(1)} ${(cy + Math.sin(a) * rad * 0.68).toFixed(1)}`;
        }
        out += `<path d="${d}" fill="none" stroke="${chaos ? "#ff453a" : "#ff9f0a"}" stroke-width="2.6" class="wp-dash"/>`;
        out += packet(d, chaos ? "#ff453a" : "#ff9f0a", "4.2s", "0s", 6);
        if (chaos) {
          out += `<circle cx="${cx + 82}" cy="${cy - 44}" r="18" fill="rgba(255,69,58,0.22)" stroke="#ff453a" stroke-width="2" class="wp-warn"/><text x="${cx + 82}" y="${cy - 39}" text-anchor="middle" fill="#ff453a" font-size="13" font-weight="700">!</text>`;
        }
        svgEl.innerHTML = out;
      },
    },

    rad: {
      period: "1990s",
      vi: {
        name: "RAD",
        caption: "Nhiều nhóm nhỏ chạy song song trên các component dựng sẵn.",
        chaosMsg:
          "Đổi nhà cung cấp bản đồ: thay riêng module giao hàng, 2 luồng kia giữ nguyên.",
        steps: [
          "Workshop ngắn",
          "Module Menu",
          "Module Giỏ hàng",
          "Module Giao hàng",
          "Ghép nối",
          "Phát hành",
        ],
        notes: [
          "Tổ chức buổi làm việc ngắn cùng chủ quán để chốt các khối chức năng chính.",
          "Nhóm 1 lắp nhanh màn hình Menu từ thư viện UI có sẵn.",
          "Nhóm 2 dựng song song Giỏ hàng và tính tổng tiền topping.",
          "Nhóm 3 kết nối API bản đồ giao hàng từ nhà cung cấp bên thứ ba.",
          "Ghép 3 module lại thành bản chạy thử để kiểm tra giao tiếp giữa chúng.",
          "Ra mắt nhanh trong vài tuần phục vụ kịp mùa cao điểm.",
        ],
      },
      en: {
        name: "RAD",
        caption: "Parallel squads assemble reusable components quickly.",
        chaosMsg: "Map provider swapped: only the delivery lane updates.",
        steps: [
          "Workshop",
          "Menu block",
          "Cart block",
          "Delivery block",
          "Integrate",
          "Launch",
        ],
        notes: [
          "Run a focused workshop with stakeholders to scope core building blocks.",
          "Squad 1 builds the Menu screen using prebuilt UI components.",
          "Squad 2 builds Cart and topping math in parallel.",
          "Squad 3 wires the third-party delivery map module.",
          "Assemble all three modules and verify integration contracts.",
          "Launch rapidly in weeks instead of months.",
        ],
      },
      render(svgEl, lang, step, chaos) {
        const tracks =
          lang === "vi"
            ? ["Nhóm Menu", "Nhóm Giỏ hàng", "Nhóm Giao hàng"]
            : ["Menu squad", "Cart squad", "Delivery squad"];
        let out = `<rect x="40" y="114" width="124" height="58" rx="10" fill="#2e1f3d" stroke="#bf5af2" stroke-width="2" class="${step === 0 ? "wp-glow" : ""}"/><text x="102" y="147" text-anchor="middle" fill="#f5f5f7" font-size="12">${lang === "vi" ? "Workshop ngắn" : "Workshop"}</text>`;
        tracks.forEach((t, i) => {
          const y = 44 + i * 74,
            swap = chaos && i === 2,
            active = step === i + 1;
          const pd = `M 164 143 L 234 ${y + 26} L 484 ${y + 26} L 556 143`;
          out += `<path d="${pd}" fill="none" stroke="${swap ? "#ff9f0a" : "#bf5af2"}" stroke-width="2" class="wp-dash"/>`;
          out += `<rect x="234" y="${y}" width="250" height="52" rx="10" fill="${swap ? "#3a2416" : "#251c33"}" stroke="${swap ? "#ff9f0a" : "#bf5af2"}" stroke-width="2" class="${swap ? "wp-warn" : active ? "wp-glow" : ""}"/>`;
          out += `<text x="359" y="${y + 24}" text-anchor="middle" fill="#f5f5f7" font-size="12">${t}</text>`;
          out += `<text x="359" y="${y + 40}" text-anchor="middle" fill="${swap ? "#ff9f0a" : "#aeaeb2"}" font-size="10.5">${swap ? (lang === "vi" ? "Đang thay module" : "Swapping block") : lang === "vi" ? "Component sẵn có" : "Reusable block"}</text>`;
          out += packet(
            pd,
            swap ? "#ff9f0a" : "#bf5af2",
            `${2.4 + i * 0.4}s`,
            `${i * 0.3}s`,
            5,
          );
        });
        out += `<rect x="556" y="114" width="166" height="58" rx="10" fill="#193326" stroke="#30d158" stroke-width="2" class="${step >= 4 ? "wp-glow" : ""}"/><text x="639" y="147" text-anchor="middle" fill="#f5f5f7" font-size="12">${lang === "vi" ? "Ghép & bàn giao" : "Assemble & ship"}</text>`;
        svgEl.innerHTML = out;
      },
    },

    iterative: {
      period: "1990s",
      vi: {
        name: "Iterative",
        caption: "Nâng cấp dần từng phiên bản dùng được từ v0.1 đến v1.0.",
        chaosMsg:
          "Khách cần bộ lọc món ít đường: bổ sung ngay vào vòng kế tiếp.",
        steps: [
          "v0.1: Menu",
          "v0.2: Giỏ hàng",
          "v0.3: QR Pay",
          "v0.4: Tracking",
          "v0.5: Voucher",
          "v1.0: Mở rộng",
        ],
        notes: [
          "Phiên bản v0.1 tối giản chỉ xem menu, đưa khách xem sớm để kiểm tra nhu cầu.",
          "Phiên bản v0.2 bổ sung giỏ hàng và chọn đá/đường dựa trên góp ý từ v0.1.",
          "Phiên bản v0.3 thêm thanh toán QR để quán bắt đầu nhận đơn thật.",
          "Phiên bản v0.4 thêm trạng thái theo dõi ly đang pha hay đang giao.",
          "Phiên bản v0.5 thêm mã giảm giá kích cầu giờ thấp điểm.",
          "Phiên bản v1.0 tối ưu hiệu năng và triển khai đồng loạt cho toàn chuỗi.",
        ],
      },
      en: {
        name: "Iterative",
        caption: "Ship successive working increments from v0.1 to v1.0.",
        chaosMsg:
          "Low-sugar filter request queued cleanly into the next iteration.",
        steps: [
          "v0.1: Menu",
          "v0.2: Cart",
          "v0.3: QR Pay",
          "v0.4: Tracking",
          "v0.5: Vouchers",
          "v1.0: Full app",
        ],
        notes: [
          "v0.1 delivers a simple viewable menu to gather real feedback immediately.",
          "v0.2 adds the cart and sweetness options shaped by v0.1 feedback.",
          "v0.3 integrates QR payment so the shop accepts live orders.",
          "v0.4 adds live order tracking from brewing to delivery.",
          "v0.5 introduces promo codes for off-peak sales.",
          "v1.0 hardens performance and rolls out across every branch.",
        ],
      },
      render(svgEl, lang, step, chaos) {
        const s = this[lang].steps,
          pts = [];
        let out = "";
        for (let i = 0; i < 6; i++) {
          const x = 36 + i * 124,
            h = 52 + i * 24,
            y = 248 - h;
          pts.push([x + 53, y]);
          const active = i === step,
            hot = chaos && i === 2;
          out += `<rect x="${x}" y="${y}" width="106" height="${h}" rx="10" fill="${hot ? "#3a2416" : active ? "#183e52" : "#1c1c1e"}" stroke="${hot ? "#ff9f0a" : active ? "#5ac8fa" : "#3a3a3c"}" stroke-width="2" class="${hot ? "wp-warn" : active ? "wp-glow" : ""}"/>`;
          out += `<text x="${x + 53}" y="${y + 24}" text-anchor="middle" fill="#f5f5f7" font-size="11.5" font-weight="600">${s[i].split(": ")[0]}</text>`;
          out += `<text x="${x + 53}" y="${y + 40}" text-anchor="middle" fill="#aeaeb2" font-size="10.5">${s[i].split(": ")[1]}</text>`;
        }
        const waveD = `M ${pts.map((p) => `${p[0]} ${p[1] - 12}`).join(" L ")}`;
        out += `<path d="${waveD}" fill="none" stroke="${chaos ? "#ff9f0a" : "#5ac8fa"}" stroke-width="2.2" class="wp-dash"/>`;
        out += packet(waveD, chaos ? "#ff9f0a" : "#5ac8fa", "3.2s", "0s", 5.5);
        svgEl.innerHTML = out;
      },
    },

    "software-product-line": {
      period: "1990s",
      vi: {
        name: "Software Product Line",
        caption: "Dùng một lõi chung để nhân bản ra nhiều thương hiệu.",
        chaosMsg:
          "Chuỗi C yêu cầu tích điểm VIP: bật feature flag riêng, không ảnh hưởng A và B.",
        steps: [
          "Lõi đặt món",
          "Lõi thanh toán",
          "Feature model",
          "Chuỗi A",
          "Chuỗi B",
          "Chuỗi C",
        ],
        notes: [
          "Thiết kế phần lõi quản lý menu và giỏ hàng chuẩn hóa dùng chung cho mọi thương hiệu.",
          "Xây lõi thanh toán và quản lý tồn kho tách biệt khỏi giao diện riêng.",
          "Định nghĩa bảng feature flag để bật hoặc tắt tính năng theo từng gói khách hàng.",
          "Nhân bản Chuỗi A (Take-away) chỉ bật menu và thanh toán cơ bản.",
          "Nhân bản Chuỗi B (Giao nhanh) bật thêm module shipper từ lõi chung.",
          "Nhân bản Chuỗi C bật thêm gói tích điểm VIP mà không viết lại app từ đầu.",
        ],
      },
      en: {
        name: "Software Product Line",
        caption: "One shared core drives multiple brand variants.",
        chaosMsg:
          "Brand C enables VIP points via config without touching A or B.",
        steps: [
          "Order core",
          "Payment core",
          "Feature model",
          "Brand A",
          "Brand B",
          "Brand C",
        ],
        notes: [
          "Standardize the core menu and cart logic shared across all brands.",
          "Decouple payment and inventory core services from brand-specific skins.",
          "Define a feature model toggling optional capabilities per customer.",
          "Derive Brand A (Take-away) with menu and basic checkout enabled.",
          "Derive Brand B (Delivery) by turning on the dispatch module.",
          "Derive Brand C with VIP loyalty enabled, avoiding a full rewrite.",
        ],
      },
      render(svgEl, lang, step, chaos) {
        let out = `<rect x="40" y="56" width="230" height="176" rx="14" fill="#172733" stroke="#32ade6" stroke-width="2" class="${step < 3 ? "wp-glow" : ""}"/><text x="155" y="82" text-anchor="middle" fill="#32ade6" font-size="12" font-weight="600">${lang === "vi" ? "Nền tảng dùng chung" : "Shared Core"}</text>`;
        const cores =
          lang === "vi"
            ? ["Menu & Giỏ", "Thanh toán & Kho", "Cấu hình biến thể"]
            : ["Menu & Cart", "Payment & Stock", "Variant Config"];
        cores.forEach((c, i) => {
          out += `<rect x="60" y="${96 + i * 42}" width="190" height="32" rx="7" fill="${step === i ? "#225372" : "#1f3e52"}" stroke="#32ade6" stroke-width="${step === i ? 2 : 1}"/>`;
          out += `<text x="155" y="${116 + i * 42}" text-anchor="middle" fill="#f5f5f7" font-size="11.5">${c}</text>`;
        });
        const brands =
          lang === "vi"
            ? ["Chuỗi A (Take-away)", "Chuỗi B (Giao nhanh)", "Chuỗi C (+ VIP)"]
            : ["Brand A (Take-away)", "Brand B (Delivery)", "Brand C (+ VIP)"];
        brands.forEach((b, i) => {
          const y = 58 + i * 62,
            isChaos = chaos && i === 2,
            active = step === 3 + i;
          const pd = `M 270 144 L 414 ${y + 24}`;
          out += `<path d="${pd}" fill="none" stroke="${isChaos ? "#ff9f0a" : "#32ade6"}" stroke-width="2.2" class="wp-dash"/>`;
          out += packet(
            pd,
            isChaos ? "#ff9f0a" : "#32ade6",
            `${1.8 + i * 0.3}s`,
            `${i * 0.4}s`,
            5,
          );
          out += `<rect x="414" y="${y}" width="308" height="48" rx="10" fill="${isChaos ? "#3a2416" : active ? "#22465e" : "#1b2e3d"}" stroke="${isChaos ? "#ff9f0a" : "#32ade6"}" stroke-width="2" class="${isChaos ? "wp-warn" : active ? "wp-glow" : ""}"/>`;
          out += `<text x="568" y="${y + 29}" text-anchor="middle" fill="#f5f5f7" font-size="12">${b}</text>`;
        });
        svgEl.innerHTML = out;
      },
    },

    scrum: {
      period: "1995",
      vi: {
        name: "Scrum",
        caption: "Sprint 2 tuần giao sản phẩm chạy được đều đặn.",
        chaosMsg:
          "Tích điểm mới vào Backlog chờ Sprint kế tiếp, Sprint hiện tại giữ nguyên mục tiêu.",
        steps: [
          "Product Backlog",
          "Sprint Planning",
          "Sprint 2 tuần",
          "Daily Scrum",
          "Sprint Review",
          "Retrospective",
        ],
        notes: [
          "Product Owner sắp xếp mọi ý tưởng theo giá trị kinh doanh (Menu, Giỏ hàng, QR Pay, Voucher).",
          "Đầu Sprint, cả đội chọn lượng việc vừa sức để cam kết hoàn thành trong 2 tuần.",
          "Trong 2 tuần, đội tập trung xây và kiểm thử để có tính năng chạy được thật.",
          "Mỗi ngày họp đứng 15 phút để đồng bộ tiến độ và gỡ vướng ngay.",
          "Cuối Sprint, demo tính năng chạy được cho chủ quán dùng thử và lấy góp ý.",
          "Cả đội nhìn lại cách phối hợp để Sprint sau làm trơn tru hơn.",
        ],
      },
      en: {
        name: "Scrum",
        caption: "2-week Sprints deliver usable increments continuously.",
        chaosMsg:
          "New Loyalty idea queues in Backlog without disrupting the current Sprint.",
        steps: [
          "Product Backlog",
          "Sprint Planning",
          "2-Week Sprint",
          "Daily Scrum",
          "Sprint Review",
          "Retrospective",
        ],
        notes: [
          "Product Owner orders ideas by value (Menu, Cart, QR Pay, Vouchers).",
          "The team commits to a realistic slice of work for the 2-week Sprint.",
          "Build and test continuously toward a working, shippable increment.",
          "Run a 15-minute daily sync to spot blockers early.",
          "Demo the working increment to stakeholders to gather live feedback.",
          "Inspect how the team worked and pick one concrete improvement for next Sprint.",
        ],
      },
      render(svgEl, lang, step, chaos) {
        const s = this[lang].steps,
          cx = 390,
          cy = 146,
          r = 80;
        const ringD = `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.1} ${cy - r} Z`;
        let out = `<rect x="34" y="64" width="142" height="162" rx="12" fill="#1c1c1e" stroke="${chaos ? "#ff9f0a" : "#0a84ff"}" stroke-width="2" class="${step === 0 ? "wp-glow" : ""}"/><text x="105" y="90" text-anchor="middle" fill="#f5f5f7" font-size="12" font-weight="600">${s[0]}</text>`;
        const items = chaos
          ? lang === "vi"
            ? ["Menu", "Giỏ hàng", "Tích điểm *", "Voucher"]
            : ["Menu", "Cart", "Loyalty *", "Vouchers"]
          : lang === "vi"
            ? ["Menu", "Giỏ hàng", "QR Pay", "Voucher"]
            : ["Menu", "Cart", "QR Pay", "Vouchers"];
        items.forEach((it, idx) => {
          out += `<rect x="48" y="${104 + idx * 28}" width="114" height="22" rx="5" fill="${chaos && idx === 2 ? "#4a2c10" : "#2c2c2e"}"/><text x="105" y="${119 + idx * 28}" text-anchor="middle" fill="${chaos && idx === 2 ? "#ff9f0a" : "#d1d1d6"}" font-size="10.5">${it}</text>`;
        });
        out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#0a84ff" stroke-width="4" stroke-dasharray="18 12" class="wp-spin"/>`;
        out += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" fill="#f5f5f7" font-size="13" font-weight="600">${s[2]}</text><text x="${cx}" y="${cy + 16}" text-anchor="middle" fill="#8e8e93" font-size="11">${s[3]}</text>`;
        const inD = `M 176 146 L ${cx - r} 146`,
          outD = `M ${cx + r} 146 L 566 146`;
        out += `<path d="${inD}" fill="none" stroke="#0a84ff" stroke-width="2.4" class="wp-dash"/><path d="${outD}" fill="none" stroke="#30d158" stroke-width="2.4" class="wp-dash"/>`;
        out +=
          packet(inD, chaos ? "#ff9f0a" : "#0a84ff", "1.4s", "0s", 5.5) +
          packet(ringD, "#64d2ff", "2.6s", "0s", 6) +
          packet(outD, "#30d158", "1.4s", "0.6s", 5.5);
        out += `<rect x="566" y="96" width="160" height="44" rx="10" fill="#193326" stroke="#30d158" stroke-width="2" class="${step === 4 ? "wp-glow" : ""}"/><text x="646" y="122" text-anchor="middle" fill="#f5f5f7" font-size="12">${s[4]}</text>`;
        out += `<rect x="566" y="156" width="160" height="44" rx="10" fill="#1b2e3d" stroke="#0a84ff" stroke-width="2" class="${step === 5 ? "wp-glow" : ""}"/><text x="646" y="182" text-anchor="middle" fill="#f5f5f7" font-size="12">${s[5]}</text>`;
        svgEl.innerHTML = out;
      },
    },

    xp: {
      period: "1996",
      vi: {
        name: "XP (Extreme Programming)",
        caption:
          "Kỷ luật kỹ thuật giữ cho việc đổi yêu cầu luôn rẻ và an toàn.",
        chaosMsg:
          "Đổi luật giảm giá combo: bộ test chạy lại ngay bắt đúng chỗ cần sửa.",
        steps: [
          "Test đỏ",
          "Code xanh",
          "Refactor",
          "Pair Coding",
          "CI tự động",
          "Phát hành nhỏ",
        ],
        notes: [
          "Viết bài test kiểm tra công thức tính tiền topping trước (chạy báo đỏ vì chưa có code).",
          "Viết lượng code vừa đủ để bài test chuyển sang xanh.",
          "Dọn sạch cấu trúc code trong khi bộ test xanh bảo vệ không làm hỏng tính năng cũ.",
          "Hai lập trình viên cùng ngồi một màn hình để rà lỗi ngay lúc gõ code.",
          "Mỗi lần gộp code lên nhánh chính, CI tự chạy toàn bộ test.",
          "Phát hành các bản nhỏ thường xuyên để kiểm chứng sớm.",
        ],
      },
      en: {
        name: "XP (Extreme Programming)",
        caption: "Engineering discipline keeps change cheap and safe.",
        chaosMsg:
          "Combo discount changed: automated tests pinpoint updates immediately.",
        steps: [
          "Red test",
          "Green code",
          "Refactor",
          "Pair coding",
          "Auto CI",
          "Small release",
        ],
        notes: [
          "Write the topping-price test first; it fails (red) because the code does not exist yet.",
          "Write the minimum code required to make the test pass (green).",
          "Refactor for clarity while green tests protect against silent regressions.",
          "Two engineers pair on the same task to catch design flaws in real time.",
          "Every merge triggers automated CI tests across the whole codebase.",
          "Ship small increments frequently to reduce deployment risk.",
        ],
      },
      render(svgEl, lang, step, chaos) {
        const s = this[lang].steps;
        const loopD =
          "M 154 96 L 474 96 C 510 96, 510 166, 314 166 C 120 166, 120 96, 154 96 Z";
        let out = `<path d="${loopD}" fill="none" stroke="${chaos ? "#ff9f0a" : "#30d158"}" stroke-width="2.4" class="wp-dash"/>`;
        const cols = ["#ff453a", "#30d158", "#0a84ff"];
        [0, 1, 2].forEach((i) => {
          const x = 90 + i * 160;
          out += `<rect x="${x}" y="68" width="128" height="56" rx="12" fill="#1e2220" stroke="${cols[i]}" stroke-width="2.2" class="${step === i ? "wp-glow" : ""}"/><text x="${x + 64}" y="100" text-anchor="middle" fill="#f5f5f7" font-size="12.5" font-weight="600">${s[i]}</text>`;
        });
        out += packet(
          loopD,
          chaos ? "#ff9f0a" : "#30d158",
          chaos ? "1.6s" : "2.8s",
          "0s",
          6,
        );
        [
          "Pair Programming",
          "Continuous Integration",
          "Small Releases",
        ].forEach((p, i) => {
          const x = 90 + i * 204;
          out += `<rect x="${x}" y="198" width="184" height="44" rx="10" fill="#193326" stroke="#30d158" stroke-width="${step === 3 + i ? 2.4 : 1.4}" class="${step === 3 + i ? "wp-glow" : ""}"/><text x="${x + 92}" y="224" text-anchor="middle" fill="#f5f5f7" font-size="11.5">${p}</text>`;
        });
        svgEl.innerHTML = out;
      },
    },

    lean: {
      period: "2003",
      vi: {
        name: "Lean",
        caption:
          "Cắt bỏ bước chờ và tính năng thừa để tăng tốc độ giao giá trị.",
        chaosMsg:
          "Bỏ các khâu thừa giúp gói giá trị chạy thẳng tới tay khách nhanh hơn.",
        steps: [
          "Ý tưởng",
          "Chờ duyệt",
          "Code lõi",
          "Bàn giao",
          "Tính năng thừa",
          "Tới tay khách",
        ],
        notes: [
          "Xác định đúng giá trị khách hàng cần: đặt ly trà sữa nhanh trong dưới 30 giây.",
          "Phát hiện thời gian chờ sếp duyệt giấy tờ gây nghẽn toàn bộ tiến độ.",
          "Tập trung xây dựng luồng đặt món cốt lõi tạo giá trị trực tiếp.",
          "Giảm bớt tầng bàn giao trung gian giữa các nhóm để tránh tam sao thất bản.",
          "Loại bỏ tính năng ít ai dùng (như bình luận ảnh phức tạp ở bản đầu).",
          "Đưa giá trị thẳng tới khách sớm nhất và liên tục tinh gọn quy trình.",
        ],
      },
      en: {
        name: "Lean",
        caption:
          "Remove approval waits and bloat so value flows straight to users.",
        chaosMsg: "Removing waste shortens end-to-end delivery time.",
        steps: ["Idea", "Wait", "Core build", "Handoff", "Bloat", "Customer"],
        notes: [
          "Clarify true customer value: ordering a drink in under 30 seconds.",
          "Spot idle waiting time inside slow approval queues.",
          "Focus effort on the core ordering flow that creates value.",
          "Reduce unnecessary handoffs across silos that slow learning.",
          "Cut unused features early before investing engineering time.",
          "Deliver directly to users and trim waste continuously.",
        ],
      },
      render(svgEl, lang, step, chaos) {
        const blocks =
          lang === "vi"
            ? [
                ["Ý tưởng", false],
                ["Chờ duyệt", true],
                ["Code lõi", false],
                ["Chờ bàn giao", true],
                ["Tính năng thừa", true],
                ["Tới tay khách", false],
              ]
            : [
                ["Idea", false],
                ["Wait", true],
                ["Core build", false],
                ["Handoff", true],
                ["Bloat", true],
                ["Customer", false],
              ];
        const fastD = "M 88 92 L 708 92";
        let out = `<path d="${fastD}" fill="none" stroke="#ffd60a" stroke-width="2.6" class="wp-dash"/>${packet(fastD, "#ffd60a", chaos ? "1.3s" : "2.8s", "0s", 6)}`;
        blocks.forEach(([label, waste], i) => {
          const x = 34 + i * 124,
            cut = waste && (step >= 1 || chaos),
            active = i === step;
          out += `<rect x="${x}" y="${cut ? 168 : 112}" width="110" height="54" rx="10" fill="${cut ? "#2c1e10" : "#1f2a1d"}" stroke="${cut ? "#ff453a" : "#ffd60a"}" stroke-width="${active ? 2.4 : 1.6}" opacity="${cut ? 0.5 : 1}" class="${active ? "wp-glow" : ""}"/>`;
          out += `<text x="${x + 55}" y="${cut ? 199 : 143}" text-anchor="middle" fill="${cut ? "#ff9f0a" : "#f5f5f7"}" font-size="11.5">${label}</text>`;
          if (cut)
            out += `<line x1="${x + 12}" y1="176" x2="${x + 98}" y2="212" stroke="#ff453a" stroke-width="2.2"/>`;
        });
        svgEl.innerHTML = out;
      },
    },

    kanban: {
      period: "2004",
      vi: {
        name: "Kanban",
        caption:
          "Trực quan hóa bảng việc và đặt giới hạn WIP để chống quá tải.",
        chaosMsg:
          "Đơn gấp tới: vì WIP = 2 đã đầy, đội phải hoàn tất 1 việc trước khi kéo thêm.",
        steps: ["Todo", "Đang làm (WIP: 2)", "Kiểm tra (WIP: 2)", "Done"],
        notes: [
          "Mọi đầu việc chờ làm được xếp công khai ở cột Todo theo thứ tự ưu tiên.",
          "Cột Đang làm giới hạn tối đa 2 thẻ. Ai xong việc thì phụ gỡ tắc thay vì mở thêm việc mới.",
          "Cột Kiểm tra đảm bảo công việc xong nhanh thay vì dồn ứ chờ QA.",
          "Khi một thẻ chuyển sang Done, một suất trống mở ra để kéo việc tiếp theo vào.",
        ],
      },
      en: {
        name: "Kanban",
        caption: "Visualize work and cap WIP to keep flow smooth.",
        chaosMsg:
          "Urgent task arrives: WIP cap of 2 holds new pulls until a slot opens.",
        steps: ["Todo", "Doing (WIP: 2)", "Review (WIP: 2)", "Done"],
        notes: [
          "All queued work sits visibly in Todo ordered by priority.",
          "In Progress caps at 2 items; teammates unblock existing work before pulling more.",
          "Review also caps WIP so testing does not pile up silently.",
          "Moving a card to Done frees capacity to pull the next highest-priority item.",
        ],
      },
      render(svgEl, lang, step, chaos) {
        const cols = this[lang].steps,
          laneD = "M 118 190 L 664 190";
        let out = "";
        cols.forEach((c, i) => {
          const x = 36 + i * 182,
            warn = chaos && i === 1,
            active = i === step;
          out += `<rect x="${x}" y="38" width="166" height="218" rx="12" fill="#1c1c1e" stroke="${warn ? "#ff9f0a" : active ? "#30d158" : "#3a3a3c"}" stroke-width="${active || warn ? 2.2 : 1.6}" class="${warn ? "wp-warn" : active ? "wp-glow" : ""}"/>`;
          out += `<text x="${x + 83}" y="64" text-anchor="middle" fill="${warn ? "#ff9f0a" : "#aeaeb2"}" font-size="11.5" font-weight="600">${c}</text>`;
        });
        const cards = [
          chaos ? ["Voucher", "Tích điểm *"] : ["Voucher"],
          ["QR Pay", "Menu UI"],
          ["Order API"],
          ["Cart"],
        ];
        cards.forEach((list, i) => {
          const x = 50 + i * 182;
          list.forEach((card, j) => {
            out += `<rect x="${x}" y="${82 + j * 42}" width="138" height="32" rx="7" fill="${card.includes("*") ? "#4a2c10" : "#2c2c2e"}" stroke="${card.includes("*") ? "#ff9f0a" : "#48484a"}"/><text x="${x + 69}" y="${102 + j * 42}" text-anchor="middle" fill="#f5f5f7" font-size="11.5">${card}</text>`;
          });
        });
        out += `<path d="${laneD}" fill="none" stroke="${chaos ? "#ff9f0a" : "#30d158"}" stroke-width="2.2" class="wp-dash"/>${packet(laneD, chaos ? "#ff9f0a" : "#30d158", "3.0s", "0s", 6)}`;
        svgEl.innerHTML = out;
      },
    },

    "devops-cicd": {
      period: "2009",
      vi: {
        name: "DevOps & CI/CD",
        caption: "Đường ống tự động nối liền Dev và Ops theo vòng lặp vô tận.",
        chaosMsg:
          "Độ trễ vượt ngưỡng giờ cao điểm: cảnh báo tự động kích hoạt rollback.",
        steps: ["Code", "Build", "Auto Test", "Release", "Deploy", "Monitor"],
        notes: [
          "Lập trình viên đẩy thay đổi nhỏ lên kho mã nguồn Git mỗi ngày.",
          "Pipeline CI tự động đóng gói ứng dụng sạch lỗi biên dịch.",
          "Bộ kiểm thử tự động chạy kiểm tra toàn bộ luồng đặt đơn và thanh toán.",
          "Tạo bản phát hành có đánh số phiên bản rõ ràng để dễ rollback.",
          "Triển khai tự động không làm gián đoạn khách đang đặt trà sữa.",
          "Theo dõi tốc độ và cảnh báo lỗi thời gian thực để phản hồi ngay lập tức.",
        ],
      },
      en: {
        name: "DevOps & CI/CD",
        caption: "Automated infinity loop unifying Dev and Ops.",
        chaosMsg:
          "Latency alert fires during peak hours: automated rollback triggers.",
        steps: ["Code", "Build", "Auto Test", "Release", "Deploy", "Monitor"],
        notes: [
          "Engineers push small, incremental commits to Git daily.",
          "CI pipelines compile and package clean artifacts automatically.",
          "Automated suites verify ordering and payment flows.",
          "Versioned releases stay ready for instant rollback if needed.",
          "Zero-downtime deployment rolls updates out safely to live users.",
          "Live telemetry and alerts feed insights straight back to engineering.",
        ],
      },
      render(svgEl, lang, step, chaos) {
        const s = this[lang].steps;
        const loopD =
          "M 390 146 C 300 40, 80 40, 80 146 C 80 252, 300 252, 390 146 C 480 40, 700 40, 700 146 C 700 252, 480 252, 390 146 Z";
        let out = `<path d="${loopD}" fill="none" stroke="${chaos ? "#ff453a" : "#0a84ff"}" stroke-width="4" class="${chaos ? "wp-dash-rev" : "wp-dash"}" opacity="0.85"/>`;
        out += packet(
          loopD,
          chaos ? "#ff453a" : "#64d2ff",
          chaos ? "1.9s" : "3.6s",
          "0s",
          6.5,
        );
        s.forEach((label, i) => {
          const x = 44 + i * 120,
            alert = chaos && i >= 4,
            active = i === step;
          out += `<rect x="${x}" y="124" width="106" height="44" rx="10" fill="${alert ? "#3a1f1f" : active ? "#1b3a50" : "#162636"}" stroke="${alert ? "#ff453a" : "#0a84ff"}" stroke-width="${active || alert ? 2.4 : 1.6}" class="${alert ? "wp-warn" : active ? "wp-glow" : ""}"/>`;
          out += `<text x="${x + 53}" y="150" text-anchor="middle" fill="#f5f5f7" font-size="11.5" font-weight="600">${label}</text>`;
        });
        svgEl.innerHTML = out;
      },
    },

    "agentic-sdlc": {
      period: "2025",
      vi: {
        name: "Agentic SDLC",
        caption:
          "Con người đặt mục tiêu, các AI Agent chạy song song dưới cổng kiểm soát.",
        chaosMsg:
          "Đổi luật giảm giá giờ vàng: 3 Agent tái tạo diff gửi lại cổng duyệt.",
        steps: [
          "Mục tiêu",
          "Spec Agent",
          "Code Agent",
          "Test Agent",
          "Cổng duyệt",
          "Triển khai",
        ],
        notes: [
          "Con người mô tả mục tiêu kinh doanh, ràng buộc bảo mật và tiêu chí thành công.",
          "Spec Agent phân rã yêu cầu thành đặc tả chi tiết và các trường hợp biên.",
          "Code Agent viết bản nháp thay đổi dựa trên spec và bối cảnh codebase.",
          "Test & Eval Agent sinh bộ kiểm thử và kiểm tra tự động kết quả đầu ra.",
          "Cổng người duyệt: kỹ sư kiểm tra diff, rủi ro và bấm xác nhận trước khi gộp code.",
          "Triển khai an toàn qua CI/CD và cập nhật bối cảnh cho vòng lặp tiếp theo.",
        ],
      },
      en: {
        name: "Agentic SDLC",
        caption: "Humans set intent; parallel AI agents pause at review gates.",
        chaosMsg:
          "Happy-hour rule changes: agents regenerate diffs for human approval.",
        steps: [
          "Intent",
          "Spec Agent",
          "Code Agent",
          "Test Agent",
          "Review Gate",
          "Deploy",
        ],
        notes: [
          "Humans define goals, security guardrails, and clear acceptance criteria.",
          "Spec Agent expands requirements into edge cases and crisp specifications.",
          "Code Agent drafts scoped implementation changes inside the repository.",
          "Test & Eval Agent generates tests and verifies behavior automatically.",
          "Human Review Gate inspects diffs and approves before anything merges.",
          "Safe CI/CD rollout feeds production signals back into the next cycle.",
        ],
      },
      render(svgEl, lang, step, chaos) {
        let out = `<rect x="34" y="114" width="136" height="60" rx="12" fill="#1b2e3d" stroke="#0a84ff" stroke-width="2" class="${step === 0 ? "wp-glow" : ""}"/><text x="102" y="140" text-anchor="middle" fill="#f5f5f7" font-size="12" font-weight="600">${lang === "vi" ? "Con người" : "Human Intent"}</text><text x="102" y="158" text-anchor="middle" fill="#8e8e93" font-size="10.5">${lang === "vi" ? "Mục tiêu & ràng buộc" : "Goals & guardrails"}</text>`;
        ["Spec Agent", "Code Agent", "Test & Eval Agent"].forEach((a, i) => {
          const y = 44 + i * 74,
            pd = `M 170 144 L 258 ${y + 26} L 470 ${y + 26} L 556 144`;
          out += `<path d="${pd}" fill="none" stroke="${chaos ? "#ff9f0a" : "#bf5af2"}" stroke-width="2.2" class="wp-dash"/>${packet(pd, chaos ? "#ff9f0a" : "#bf5af2", `${1.8 + i * 0.25}s`, `${i * 0.35}s`, 5)}`;
          out += `<rect x="258" y="${y}" width="212" height="52" rx="10" fill="${chaos ? "#3a2416" : "#251c33"}" stroke="${chaos ? "#ff9f0a" : "#bf5af2"}" stroke-width="2" class="${chaos ? "wp-warn" : step === i + 1 ? "wp-glow" : ""}"/><text x="364" y="${y + 30}" text-anchor="middle" fill="#f5f5f7" font-size="12">${a}</text>`;
        });
        out += `<rect x="556" y="106" width="176" height="76" rx="12" fill="#193326" stroke="#30d158" stroke-width="2" class="${step >= 4 ? "wp-glow" : ""}"/><text x="644" y="138" text-anchor="middle" fill="#f5f5f7" font-size="12" font-weight="600">${lang === "vi" ? "Cổng người duyệt" : "Human Gate"}</text><text x="644" y="158" text-anchor="middle" fill="#8e8e93" font-size="10.5">${lang === "vi" ? "Kiểm chứng & phát hành" : "Verify & ship"}</text>`;
        svgEl.innerHTML = out;
      },
    },
  };

  // ===== Trạng thái =====
  let currentId = "waterfall";
  let currentStep = 0;
  let chaos = false;
  let timer = null;

  const AUTO_MS = 2400;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const getLang = () => (document.documentElement.lang === "en" ? "en" : "vi");
  const modelOf = (id) => MODELS[id] || MODELS.waterfall;
  const textOf = (id) => modelOf(id)[getLang()];

  // ===== Stepper =====
  function ensureStepper(stage) {
    let box = document.getElementById("wp-stepper");
    if (!box) {
      box = document.createElement("div");
      box.id = "wp-stepper";
      box.className = "wp-stepper";
      // Gắn sự kiện một lần cho cả khung. Nội dung bên trong được vẽ lại, sự kiện vẫn giữ nguyên.
      box.addEventListener("click", onStepperClick);
      stage.insertAdjacentElement("afterend", box);
    }
    return box;
  }

  function onStepperClick(e) {
    const btn = e.target.closest("button");
    if (!btn || btn.disabled) return;
    if (btn.hasAttribute("data-wp-step")) {
      goTo(Number(btn.dataset.wpStep));
    } else if (btn.id === "wp-prev-btn") {
      goTo(currentStep - 1);
    } else if (btn.id === "wp-next-btn") {
      goTo(currentStep + 1);
    }
  }

  function goTo(index) {
    const total = textOf(currentId).steps.length;
    stopTimer();
    currentStep = Math.min(total - 1, Math.max(0, index));
    render();
  }

  // ===== Render =====
  function render() {
    const stage = document.getElementById("lab-stage");
    const caption = document.getElementById("lab-caption");
    const playBtn = document.getElementById("lab-play");
    const chaosBtn = document.getElementById("lab-chaos");
    const resetBtn = document.getElementById("lab-reset");
    if (!stage || !caption) return;

    const lang = getLang();
    const ui = UI[lang];
    const model = modelOf(currentId);
    const text = model[lang];
    const total = text.steps.length;
    if (currentStep >= total) currentStep = 0;

    if (!stage.querySelector("svg")) {
      stage.innerHTML = `<svg viewBox="0 0 780 288" width="100%" role="img" aria-label="${text.name}"></svg>`;
    }
    const svg = stage.querySelector("svg");
    svg.setAttribute("aria-label", text.name);
    model.render(svg, lang, currentStep, chaos);
    svg.removeAttribute("height");

    // Người dùng bật "giảm chuyển động": dừng các animation SMIL (chấm chạy trên đường)
    if (reduceMotion.matches) svg.pauseAnimations();

    const stepName = text.steps[currentStep] || "";
    const stepNote = (text.notes && text.notes[currentStep]) || text.caption;

    const stepper = ensureStepper(stage);
    const pills = text.steps
      .map((_, i) => {
        const cls =
          i === currentStep ? "is-current" : i < currentStep ? "is-done" : "";
        const current = i === currentStep ? ' aria-current="step"' : "";
        return `<button type="button" class="wp-step-pill ${cls}" data-wp-step="${i}" aria-label="${ui.stepPrefix} ${i + 1}"${current}>${i + 1}</button>`;
      })
      .join("");

    stepper.innerHTML = `
      <div class="wp-stepper-bar">
        <div class="wp-step-pills">${pills}</div>
        <div class="wp-step-nav">
          <button type="button" class="wp-step-btn" id="wp-prev-btn" ${currentStep === 0 ? "disabled" : ""}>${ui.prev}</button>
          <button type="button" class="wp-step-btn" id="wp-next-btn" ${currentStep === total - 1 ? "disabled" : ""}>${ui.next}</button>
        </div>
      </div>
      <div class="wp-step-note-title" aria-live="polite">${ui.stepPrefix} ${currentStep + 1}/${total}: ${stepName}</div>
      <p class="wp-step-note-body">${chaos ? `<span class="wp-step-note-warn">${text.chaosMsg}</span><br>` : ""}${stepNote}</p>`;

    caption.innerHTML = `<strong>${text.name} (${model.period}):</strong> ${text.caption}`;

    if (playBtn) {
      playBtn.textContent = timer ? ui.pause : ui.play;
      playBtn.disabled = reduceMotion.matches;
    }
    if (chaosBtn) chaosBtn.textContent = chaos ? ui.chaosActive : ui.chaos;
    if (resetBtn) resetBtn.textContent = ui.reset;

    document.querySelectorAll("[data-lab]").forEach((btn) => {
      const active = btn.dataset.lab === currentId;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
      btn.tabIndex = active ? 0 : -1;
    });
  }

  // ===== Điều khiển =====
  function stopTimer() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function togglePlay() {
    if (reduceMotion.matches) return;
    if (timer) {
      stopTimer();
      render();
      return;
    }
    const len = textOf(currentId).steps.length;
    timer = setInterval(() => {
      currentStep = (currentStep + 1) % len;
      render();
    }, AUTO_MS);
    render();
  }

  function toggleChaos() {
    chaos = !chaos;
    const chaosStep = modelOf(currentId).chaosStep ?? 2;
    if (chaos && currentStep < chaosStep) currentStep = chaosStep;
    render();
  }

  function reset() {
    stopTimer();
    currentStep = 0;
    chaos = false;
    render();
  }

  function select(id) {
    if (!MODELS[id]) return;
    stopTimer();
    currentId = id;
    currentStep = 0;
    chaos = false;
    render();
  }

  // ===== Bàn phím cho thanh chọn mô hình =====
  function onTabKeydown(e) {
    const tabs = [...document.querySelectorAll("[data-lab]")];
    const idx = tabs.findIndex((t) => t.dataset.lab === currentId);
    let next = null;
    if (e.key === "ArrowRight") next = (idx + 1) % tabs.length;
    else if (e.key === "ArrowLeft")
      next = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    if (next === null) return;
    e.preventDefault();
    const id = tabs[next].dataset.lab;
    select(id);
    document.querySelector(`[data-lab="${id}"]`).focus();
  }

  // ===== Khởi tạo =====
  function init() {
    const tabs = document.querySelectorAll("[data-lab]");
    const group =
      document.getElementById("lab-tabs") || (tabs[0] && tabs[0].parentElement);
    if (group) {
      group.setAttribute("role", "tablist");
      group.addEventListener("keydown", onTabKeydown);
    }
    tabs.forEach((btn) => {
      btn.setAttribute("role", "tab");
      btn.addEventListener("click", () => select(btn.dataset.lab));
    });

    document.getElementById("lab-play")?.addEventListener("click", togglePlay);
    document
      .getElementById("lab-chaos")
      ?.addEventListener("click", toggleChaos);
    document.getElementById("lab-reset")?.addEventListener("click", reset);

    // Dừng tự động chạy khi người dùng rời tab, tránh tốn pin
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stopTimer();
        render();
      }
    });
    reduceMotion.addEventListener("change", render);

    render();
  }


  // ===== 6 mô phỏng nền tảng mới (tách theo chủ đề chuyên môn) =====
  function renderFlowDiagram(svgEl, title, nodes, activeIdx, isChaos, chaosLabel) {
    const W = 780, H = 288;
    const count = nodes.length;
    const boxW = count <= 4 ? 156 : 126;
    const boxH = 68;
    const gap = Math.round((W - 80 - count * boxW) / Math.max(1, count - 1));
    const startX = 40;
    const midY = 148;
    const accent = isChaos ? "#ff453a" : "#2bc4d6";
    const accentSoft = isChaos ? "rgba(255,69,58,0.16)" : "rgba(43,196,214,0.14)";

    let paths = "";
    for (let i = 0; i < count - 1; i++) {
      const x1 = startX + i * (boxW + gap) + boxW;
      const x2 = x1 + gap;
      const lit = i < activeIdx;
      const stroke = isChaos && i === activeIdx ? "#ff453a" : lit ? "#2bc4d6" : "rgba(255,255,255,0.22)";
      const cls = lit ? "wp-dash" : "";
      paths += `<line x1="${x1}" y1="${midY}" x2="${x2}" y2="${midY}" stroke="${stroke}" stroke-width="${lit ? 3 : 2}" class="${cls}" />`;
      paths += `<polygon points="${x2 - 8},${midY - 5} ${x2},${midY} ${x2 - 8},${midY + 5}" fill="${stroke}" />`;
    }

    let boxes = "";
    nodes.forEach((n, i) => {
      const x = startX + i * (boxW + gap);
      const y = midY - boxH / 2;
      const isCur = i === activeIdx;
      const isDone = i < activeIdx;
      const fill = isCur ? accentSoft : isDone ? "rgba(43,196,214,0.06)" : "#16161a";
      const stroke = isCur ? accent : isDone ? "rgba(43,196,214,0.55)" : "rgba(255,255,255,0.12)";
      const cls = isCur ? (isChaos ? "wp-warn" : "wp-glow") : "";
      boxes += `<g class="${cls}">
        <rect x="${x}" y="${y}" width="${boxW}" height="${boxH}" rx="14" fill="${fill}" stroke="${stroke}" stroke-width="${isCur ? 2.2 : 1.2}" />
        <text x="${x + boxW / 2}" y="${y + 28}" text-anchor="middle" fill="${isCur ? "#ffffff" : "#d4d4d8"}" font-size="13" font-weight="700">${n.title}</text>
        <text x="${x + boxW / 2}" y="${y + 49}" text-anchor="middle" fill="${isCur ? accent : "#a1a1aa"}" font-size="11">${n.sub}</text>
      </g>`;
    });

    const footerMsg = isChaos ? chaosLabel : title;
    const footerColor = isChaos ? "#ff6961" : "#a1a1aa";

    svgEl.innerHTML = `
      <rect x="0" y="0" width="${W}" height="${H}" rx="14" fill="#0d0d10" />
      <text x="${W / 2}" y="42" text-anchor="middle" fill="#f5f5f7" font-size="15" font-weight="700">${title}</text>
      <circle cx="40" cy="246" r="5" fill="${accent}" />
      <text x="54" y="250" fill="${footerColor}" font-size="12" font-weight="600">${footerMsg}</text>
      ${paths}
      ${boxes}
    `;
  }

  function makeFlowModel(meta) {
    return {
      period: meta.period || "Core",
      vi: meta.vi,
      en: meta.en,
      render(svgEl, lang, step, isChaos) {
        const pack = lang === "en" ? meta.en : meta.vi;
        const nodes = pack.steps.map((s, i) => ({ title: s, sub: (meta.subs[lang] || meta.subs.vi)[i] || "" }));
        renderFlowDiagram(svgEl, pack.name, nodes, Math.min(step, nodes.length - 1), isChaos, pack.chaosMsg);
      },
    };
  }

  const EXTRA_MODELS = {
    "cpu-cycle": makeFlowModel({
      period: "Core",
      subs: { vi: ["PC → IR", "Tách opcode", "ALU tính", "Ghi thanh ghi"], en: ["PC → IR", "Opcode", "ALU math", "Register"] },
      vi: {
        name: "Chu trình lệnh CPU",
        caption: "Bốn bước Fetch → Decode → Execute → Write-back bên trong CPU.",
        chaosMsg: "Cache miss xảy ra — CPU phải chờ đọc dữ liệu từ RAM chính.",
        steps: ["Fetch", "Decode", "Execute", "Write-back"],
        notes: [
          "PC trỏ tới địa chỉ lệnh tiếp theo và nạp lệnh vào IR.",
          "Bộ điều khiển tách opcode và operand.",
          "ALU thực hiện phép toán số học hoặc logic tương ứng.",
          "Kết quả được ghi lại vào thanh ghi tích lũy hoặc bộ nhớ.",
        ],
      },
      en: {
        name: "CPU Instruction Cycle",
        caption: "Four steps: Fetch → Decode → Execute → Write-back.",
        chaosMsg: "Cache miss — the CPU stalls waiting for main RAM.",
        steps: ["Fetch", "Decode", "Execute", "Write-back"],
        notes: [
          "PC points to the next instruction and loads it into IR.",
          "Control Unit splits opcode and operand.",
          "ALU computes the arithmetic or logic operation.",
          "Result is written back to the accumulator or memory.",
        ],
      },
    }),
    "db-transaction": makeFlowModel({
      period: "Core",
      subs: { vi: ["Mở cô lập", "X-Lock A", "Cộng B", "Ghi WAL"], en: ["Isolate", "X-Lock A", "Credit B", "Flush WAL"] },
      vi: {
        name: "Giao dịch CSDL & ACID",
        caption: "Chuyển tiền giữa hai tài khoản bảo đảm nguyên tử (COMMIT hoặc ROLLBACK).",
        chaosMsg: "Lỗi mạng trước khi cộng tài khoản B — toàn bộ giao dịch phải ROLLBACK.",
        steps: ["Begin", "Khóa & Trừ A", "Cộng B", "Commit / WAL"],
        notes: [
          "Bắt đầu giao dịch và mở vùng cô lập.",
          "Đặt khóa ghi (X-Lock) và trừ tiền khỏi tài khoản A.",
          "Cộng đúng số tiền tương ứng vào tài khoản B.",
          "Ghi nhật ký bền vững (WAL) rồi hoàn tất giao dịch.",
        ],
      },
      en: {
        name: "Database Transaction & ACID",
        caption: "Atomic transfer ensuring both debit and credit succeed together.",
        chaosMsg: "Failure before crediting B — entire transaction rolls back cleanly.",
        steps: ["Begin", "Lock & Debit A", "Credit B", "Commit / WAL"],
        notes: [
          "Open transaction inside an isolated boundary.",
          "Acquire exclusive lock and debit Account A.",
          "Credit the matching amount into Account B.",
          "Flush write-ahead log (WAL) and commit.",
        ],
      },
    }),
    "tcp-ip-packet": makeFlowModel({
      period: "Core",
      subs: { vi: ["HTTP Payload", "Port / Seq", "IP Nguồn-Đích", "MAC Frame"], en: ["HTTP Payload", "Port / Seq", "IP Routing", "MAC Frame"] },
      vi: {
        name: "Đóng gói gói tin TCP/IP",
        caption: "Dữ liệu được gắn thêm header khi đi từ ứng dụng xuống đường truyền.",
        chaosMsg: "Rớt gói tin trên đường truyền — TCP phát hiện thiếu ACK và gửi lại.",
        steps: ["Application", "Transport (TCP)", "Internet (IP)", "Network Access"],
        notes: [
          "Ứng dụng tạo dữ liệu gốc (ví dụ HTTP request).",
          "Gắn port nguồn/đích và số thứ tự TCP tạo segment.",
          "Gắn địa chỉ IP nguồn/đích tạo packet để định tuyến.",
          "Gắn địa chỉ MAC tạo frame đẩy ra Wi-Fi hoặc cáp mạng.",
        ],
      },
      en: {
        name: "TCP/IP Packet Encapsulation",
        caption: "Headers wrap application data moving down the stack.",
        chaosMsg: "Packet dropped in transit — TCP detects missing ACK and retransmits.",
        steps: ["Application", "Transport (TCP)", "Internet (IP)", "Network Access"],
        notes: [
          "App builds the payload (e.g., an HTTP request).",
          "TCP adds source/destination ports and sequence numbers.",
          "IP adds logical source/destination addresses for routing.",
          "Link layer wraps MAC headers into a frame for transmission.",
        ],
      },
    }),
    "breakeven-calc": makeFlowModel({
      period: "Core",
      subs: { vi: ["FC cố định", "VC mỗi đơn", "FC / (P - VC)", "Lãi ròng"], en: ["Fixed FC", "Unit VC", "FC / (P - VC)", "Net Profit"] },
      vi: {
        name: "Phân tích điểm hòa vốn",
        caption: "So sánh doanh thu với tổng chi phí (cố định + biến đổi) khi tăng sản lượng bán.",
        chaosMsg: "Chi phí cố định tăng 20% — điểm hòa vốn bị đẩy lùi sang phải.",
        steps: ["Chi phí cố định", "Biến phí đơn vị", "Giao điểm hòa vốn", "Vùng có lãi"],
        notes: [
          "Mức chi phải trả mỗi tháng dù chưa bán được đơn nào.",
          "Chi phí tăng thêm theo mỗi đơn vị sản phẩm bán ra.",
          "Tại BEP = FC / (P - VC), doanh thu vừa bằng tổng chi phí.",
          "Mọi đơn hàng vượt qua BEP đều đóng góp lãi ròng theo biên P - VC.",
        ],
      },
      en: {
        name: "Break-Even Analysis",
        caption: "Comparing revenue against fixed plus variable cost across unit volume.",
        chaosMsg: "Fixed costs rose 20% — break-even volume shifts right.",
        steps: ["Fixed Cost", "Variable Cost", "Break-Even Point", "Profit Zone"],
        notes: [
          "Overhead owed every month even at zero sales.",
          "Incremental cost added per unit sold.",
          "At BEP = FC / (P - VC), total revenue matches total cost.",
          "Every unit past BEP contributes margin directly to profit.",
        ],
      },
    }),
    "critical-path": makeFlowModel({
      period: "Core",
      subs: { vi: ["PERT 3 điểm", "Nối thứ tự", "Float / Slack", "Slack = 0"], en: ["3-pt PERT", "Links", "Float / Slack", "Slack = 0"] },
      vi: {
        name: "Đường găng (Critical Path)",
        caption: "Nhìn rõ tác vụ nào trễ sẽ kéo lùi cả ngày bàn giao dự án.",
        chaosMsg: "Một tác vụ trên đường găng trễ 2 ngày — toàn bộ deadline lùi đúng 2 ngày.",
        steps: ["Khởi tạo & WBS", "Xác định phụ thuộc", "Tính Slack", "Chốt đường găng"],
        notes: [
          "Liệt kê các gói công việc và ước lượng thời gian bằng PERT.",
          "Nối thứ tự việc nào phải xong trước việc nào.",
          "Tìm khoảng dự trữ (float/slack) cho từng tác vụ.",
          "Chuỗi việc có slack = 0 chính là đường găng cần theo sát nhất.",
        ],
      },
      en: {
        name: "Critical Path Method (CPM)",
        caption: "Highlighting which delayed task shifts the final delivery date.",
        chaosMsg: "A critical task slipped 2 days — total deadline slips by 2 days.",
        steps: ["WBS & Estimates", "Dependencies", "Compute Slack", "Critical Path"],
        notes: [
          "List work packages with PERT duration estimates.",
          "Map predecessor and successor links.",
          "Calculate float/slack for every task.",
          "The zero-slack chain drives the minimum project duration.",
        ],
      },
    }),
    "incident-flow": makeFlowModel({
      period: "Core",
      subs: { vi: ["Alerting", "MTTR nhanh", "RCA / Log", "PR & Rollout"], en: ["Alerting", "Fast MTTR", "RCA / Log", "Safe Rollout"] },
      vi: {
        name: "Luồng Incident → Problem → Change",
        caption: "Khôi phục dịch vụ nhanh rồi xử lý nguyên nhân gốc để không tái diễn.",
        chaosMsg: "Áp dụng bản vá nóng chưa kiểm thử — phát sinh sự cố mới.",
        steps: ["Phát hiện", "Khôi phục", "Tìm gốc (RCA)", "Đổi an toàn"],
        notes: [
          "Giám sát phát hiện lỗi và phân loại mức độ nghiêm trọng.",
          "Ưu tiên đưa hệ thống sống lại nhanh nhất (rollback/workaround).",
          "Phân tích log và lập hậu kiểm để tìm nguyên nhân gốc.",
          "Kiểm thử, duyệt và triển khai bản sửa bền vững.",
        ],
      },
      en: {
        name: "Incident → Problem → Change Flow",
        caption: "Restore service first, then eliminate root cause permanently.",
        chaosMsg: "Unverified hotfix deployed — secondary outage triggered.",
        steps: ["Detect & Alert", "Restore", "RCA (Problem)", "Safe Fix"],
        notes: [
          "Monitoring triggers an alert and assigns severity.",
          "Restore availability quickly via rollback or workaround.",
          "Investigate logs and run a blameless postmortem.",
          "Test, approve, and deploy the permanent fix.",
        ],
      },
    }),
  };

  Object.assign(MODELS, EXTRA_MODELS);

  window.WorkPlaybookLab = {
    select,
    render,
    renderTo(svgEl, id, lang, step, isChaos) {
      const m = MODELS[id];
      if (!m || !svgEl) return false;
      m.render(svgEl, lang === "en" ? "en" : "vi", Number(step) || 0, Boolean(isChaos));
      return true;
    },
    setLang: () => render(),
    models: Object.keys(MODELS),
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
