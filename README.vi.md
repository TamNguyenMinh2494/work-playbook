# Work Playbook

[English](README.md) · **Website trực tuyến:** [work-playbook.pages.dev](https://work-playbook.pages.dev/) · [Mở Hub](https://work-playbook.pages.dev/hub)

**Work Playbook** là kho tri thức mở song ngữ (Việt và Anh) và bộ công cụ linh hoạt gồm các framework, method, workflow, bài thực hành tương tác (Labs) và bản đồ lĩnh vực CNTT trực quan (Atlas) — được xây dựng để bất kỳ ai cũng có thể học, so sánh cách làm và chọn lọc thứ phù hợp với công việc của mình.

## Dành cho ai

- **Sinh viên** đã nghe các thuật ngữ như *Agile*, *Waterfall* hay *Big-O* nhưng muốn đọc phần giải thích dễ hiểu trước khi đi sâu.
- **Người mới ra trường** bước vào đội phần mềm và cần hình dung công việc thực tế đi từ ý tưởng đến phát hành như thế nào.
- **Người làm non-tech và low-tech** cộng tác với đội kỹ thuật, muốn hiểu quy trình mà không cần biết lập trình.
- **Người đã có kinh nghiệm** cần một tài liệu tham khảo chung, rõ ràng để so sánh đánh đổi, ôn lại nền tảng hoặc khám phá lĩnh vực kế cận.

## Bên trong Hub

Ứng dụng web tại [`/hub`](https://work-playbook.pages.dev/hub) gom toàn bộ kho nội dung thành ba góc nhìn song song kèm thanh tìm kiếm nhanh:

- **Catalog** — Duyệt nội dung song ngữ theo lĩnh vực, loại nội dung và lộ trình đọc. Mỗi mục tách rõ phần **Fundamentals (nền tảng kinh điển)** và **Modern layer (cập nhật hiện đại)**, nối với nhau qua liên kết một chiều `builtOn` kèm hướng dẫn *khi nào nên dùng* và *khi nào nên tránh*.
- **Labs** — Các mô phỏng tương tác trực quan cho thuật toán, cấu trúc dữ liệu và kiến thức nền tảng để bạn thao tác và quan sát trực tiếp trên trình duyệt.
- **Atlas** — Bản đồ tư duy lĩnh vực CNTT tương tác (`18` lĩnh vực cân đối, `72` mốc độ sâu mở từ *Foundational* đến *Frontier*, và `36` mục tham chiếu chứng chỉ kèm `takeWhen` / `skipWhen` và bằng chứng thay thế). Hỗ trợ `7` lăng kính theo vai trò (*All*, *AI & Data*, *Cloud & DevOps*, *Security & Trust*, *Product & UX*, *Hardware & Realtime*, *Enterprise IT*), chế độ La bàn và hộp thoại **So sánh A vs B** làm nổi bật phần nền tảng dùng chung.
- **Command Palette (`Ctrl+K` hoặc `/`)** — Tìm kiếm nhanh hai cột có lưu lịch sử gần đây và xếp hạng BM25 đa từ khóa trên toàn bộ bài viết, Labs và lĩnh vực.

## Cấu trúc nội dung

Nội dung được chia thành bốn loại (xem [`taxonomy.md`](taxonomy.md) để nắm đầy đủ quy ước phân loại và cấu trúc frontmatter):

- **Framework** — Hệ thống hoàn chỉnh gồm triết lý, vai trò, giai đoạn/sự kiện và artifact (ví dụ: SDLC, Agile).
- **Method** — Cách làm việc cụ thể, có thể dùng độc lập hoặc nằm trong một framework (ví dụ: Waterfall, Scrum, Kanban, XP, DevOps).
- **Workflow** — Quy trình từng bước cho một công việc cụ thể (ví dụ: review pull request, xử lý bug từ lúc báo đến khi đóng).
- **Artifact** — Mẫu tài liệu, checklist hoặc đặc tả dùng lại được, trực thuộc một framework hoặc method cha (danh sách tự động trong [`ARTIFACTS.md`](ARTIFACTS.md)).

Mỗi mục method tuân theo cấu trúc thống nhất: bối cảnh ra đời, vấn đề cần giải quyết, nguyên lý cốt lõi, artifact đi kèm, khi nào nên dùng / khi nào không, ví dụ thực tế và giới hạn — kết thúc bằng phần tài liệu tham khảo. Các chủ đề thay đổi nhanh được gắn nhãn `status: emerging`.

## Cấu trúc thư mục

```text
work-playbook/
├── content/
│   ├── vi/              # Bản gốc tiếng Việt (frameworks, methods, workflows, artifacts)
│   └── en/              # Bản tiếng Anh có cùng cấu trúc và tên file
├── site/                # Ứng dụng web tĩnh zero-build (index.html, hub.html, ES modules, assets)
├── tools/               # Script kiểm tra nội dung, đóng gói bundle và đồng bộ Firestore
├── templates/           # Các template có thể sao chép và dùng ngay
├── diagrams/            # Sơ đồ dùng chung và sơ đồ riêng cho từng method
├── glossary/            # Bảng thuật ngữ song ngữ
├── taxonomy.md          # Quy ước phân loại, cấu trúc thư mục và frontmatter
├── ARTIFACTS.md         # Danh mục artifact tự động sinh (không sửa tay)
├── CONTRIBUTING.md      # Hướng dẫn đóng góp, quy tắc ngôn ngữ và checklist PR
├── FIREBASE_SETUP.md    # Hướng dẫn thiết lập và đồng bộ Firebase/Firestore (tùy chọn)
├── firestore.rules      # Luật bảo mật Firestore công khai chỉ đọc
├── LICENSE              # Giấy phép MIT (mã nguồn và template)
└── LICENSE-CONTENT      # Giấy phép CC BY-SA 4.0 (nội dung viết)
```

## Cách đọc và chạy cục bộ

- **Đọc trực tuyến (nhanh nhất):** Truy cập [work-playbook.pages.dev/hub](https://work-playbook.pages.dev/hub).
- **Đọc trực tiếp Markdown:** Bắt đầu từ [`content/vi/frameworks/`](content/vi/frameworks/) (hoặc [`content/en/frameworks/`](content/en/frameworks/) cho bản tiếng Anh), sau đó xem tiếp `methods/` và `workflows/`.
- **Tra cứu template & thuật ngữ:** Template dùng ngay nằm ở [`templates/`](templates/), bảng thuật ngữ chung ở [`glossary/`](glossary/).
- **Chạy web tĩnh tại máy cá nhân:** Vì `site/` dùng ES modules zero-build, hãy chạy qua một HTTP server tĩnh (ví dụ `python -m http.server` trong thư mục `site/`) thay vì mở file HTML trực tiếp bằng `file://`.

## Đóng góp

Mọi chỉnh sửa, bản dịch, ví dụ từ kinh nghiệm thực tế và bài viết mới đều được chào đón.

1. Đọc [`CONTRIBUTING.md`](CONTRIBUTING.md) để nắm văn phong, quy tắc dẫn nguồn và checklist trước khi gửi PR.
2. Xem [`taxonomy.md`](taxonomy.md) trước khi thêm mục nội dung hoặc artifact mới.
3. Cập nhật bản gốc tiếng Việt trong `content/vi/` trước, sau đó đồng bộ sang `content/en/` (hoặc mở issue ghi chú phần dịch chưa theo kịp).

## Giấy phép

- **Nội dung viết:** [CC BY-SA 4.0](LICENSE-CONTENT) — được phép chia sẻ và chỉnh sửa khi ghi nguồn và giữ cùng giấy phép.
- **Mã nguồn & template:** [MIT License](LICENSE).
- Mọi mục đều liệt kê tài liệu tham khảo ở cuối và được viết lại bằng lời văn độc lập.