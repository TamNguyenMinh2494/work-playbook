# Quy ước phân loại

Tài liệu này quy định một nội dung mới thuộc loại nào, nằm ở thư mục nào, và cần những thông tin gì trong phần đầu file (frontmatter). Mục đích là để người đóng góp và người đọc hiểu cùng một cách, và để website sau này có thể lọc nội dung theo đúng các trục đã định.

## Ba loại nội dung

**Framework** là một hệ thống hoàn chỉnh, có triết lý, vai trò, các giai đoạn hoặc sự kiện, và artifact. Một framework thường chứa nhiều method bên trong.
Ví dụ: SDLC (vòng đời phát triển nói chung), Agile (nhóm giá trị và nguyên tắc).

**Method** là một mô hình hoặc kỹ thuật cụ thể, có thể dùng độc lập hoặc nằm trong một framework. Method trả lời câu hỏi "làm việc này theo cách nào".
Ví dụ: Waterfall, Scrum, Kanban, XP, DevOps.

**Workflow** là một quy trình từng bước cho một việc cụ thể, không nhằm đại diện cho cả một triết lý làm việc. Workflow trả lời câu hỏi "làm việc này từ đầu đến cuối như thế nào".
Ví dụ: quy trình review một pull request, xử lý một bug từ lúc báo đến lúc đóng, quy trình phát hành một phiên bản.

### Kiểm tra nhanh khi phân vân

- Nội dung có vòng đời, vai trò và nhiều method bên trong? Đó là **framework**.
- Nội dung mô tả một cách làm cụ thể, có nguyên lý và giới hạn riêng? Đó là **method**.
- Nội dung chỉ là các bước cho một việc, không có nguyên lý riêng cần giải thích? Đó là **workflow**.

Khi vẫn không chắc, hãy hỏi: nếu bỏ phần này đi, người đọc có mất một cách làm việc không, hay chỉ mất một bước thực hiện? Mất cách làm việc thì là framework hoặc method. Chỉ mất bước thực hiện thì là workflow.

## Cấu trúc thư mục

Nội dung nằm trong `content/vi/` và `content/en/` với cùng cấu trúc:

```
content/
├── vi/
│   ├── index.md
│   ├── frameworks/<tên-framework>/index.md
│   ├── methods/<tên-method>/index.md
│   └── workflows/<tên-workflow>/index.md
└── en/
    └── (cùng cấu trúc)
```

Quy tắc đặt tên thư mục:
- Dùng chữ thường, không dấu, nối bằng dấu gạch ngang: `v-model`, `agentic-sdlc`.
- Tên thư mục là tên ngắn chuẩn của nội dung, giống nhau ở cả hai ngôn ngữ. Tên hiển thị được ghi trong `title`.
- Mỗi nội dung là một thư mục có `index.md`. Nếu có artifact hoặc sơ đồ riêng, đặt trong thư mục con `artifacts/` hoặc `diagrams/` ngay trong thư mục đó.

Sơ đồ dùng chung (sáu giai đoạn SDLC, timeline, bản đồ chọn phương pháp) nằm trong `diagrams/shared/`. Template dùng chung nằm trong `templates/`.

## Frontmatter bắt buộc

Mỗi file nội dung bắt đầu bằng khối frontmatter:

```yaml
---
title: Tên hiển thị
type: framework | method | workflow
family: <họ nội dung, xem bảng dưới>
domain: software-delivery
period: <năm hoặc thập kỷ ra đời>
order: <số thứ tự trong nhóm loại>
tags: [<từ khoá>]
status: stable | emerging   # tuỳ chọn, mặc định là stable
---
```

Ý nghĩa từng trường:

- **title**: tên hiển thị, viết theo văn phong tiếng Việt ở bản vi và tiếng Anh ở bản en.
- **type**: một trong ba giá trị framework, method, workflow.
- **family**: nhóm lớn để gom các nội dung liên quan khi hiển thị. Danh sách hiện tại xem bên dưới.
- **domain**: lĩnh vực. Hiện chỉ có `software-delivery`. Khi có lĩnh vực mới (ví dụ `trading`), thêm vào đây thay vì tạo thư mục riêng.
- **period**: năm ra đời nếu biết chắc, hoặc thập kỷ nếu chỉ biết khoảng thời gian. Dùng để sắp xếp dòng thời gian.
- **order**: thứ tự trong nhóm loại, xem quy tắc bên dưới.
- **tags**: từ khoá tiếng Anh, chữ thường, nối bằng gạch ngang, dùng để lọc và tìm kiếm.
- **status**: `stable` cho nội dung đã ổn định, `emerging` cho nội dung đang thay đổi nhanh hoặc chưa có chuẩn chung. Bài emerging phải có ghi chú trạng thái ở đầu.

## Họ nội dung hiện tại (family)

| family | Ý nghĩa | Nội dung hiện có |
|---|---|---|
| `sequential` | Làm theo trình tự, mỗi giai đoạn một lần | Waterfall, V-Model |
| `iterative-experimental` | Thử nghiệm và làm rõ yêu cầu bằng bản mẫu | Prototyping |
| `iterative-risk` | Lặp theo vòng có đánh giá rủi ro | Spiral |
| `iterative-rapid` | Phát triển nhanh bằng nhóm nhỏ và công cụ | RAD |
| `iterative` | Lặp theo chức năng hoặc theo tiến hoá | Iterative |
| `reuse` | Tái sử dụng có hệ thống | Software product line |
| `agile` | Các method trong họ Agile | Scrum, XP |
| `flow` | Quản lý và tối ưu luồng công việc | Kanban, Lean |
| `operations` | Liên kết phát triển với vận hành | DevOps và CI/CD |
| `ai` | Cách làm có sự tham gia của AI | Agentic SDLC |

Framework dùng family riêng: `software-development-lifecycle` cho SDLC, `agile` cho Agile.

Khi cần thêm một family mới, cập nhật bảng này trong cùng một thay đổi. Không tự tạo family mới trong file nội dung mà bảng chưa có.

## Quy tắc thứ tự (order)

`order` là số thứ tự trong nhóm loại, không phải trong family.

1. Trong mỗi nhóm loại (framework hoặc method), thứ tự theo năm ra đời.
2. Trang framework luôn có `order: 0`, vì đó là điểm vào của nhóm. Với nhóm method, bắt đầu từ 1.
3. Khi thêm nội dung mới, chèn vào đúng vị trí theo năm. Nếu chèn giữa, các số phía sau tăng lên tương ứng. Đây là lý do chỉ nên cập nhật các số khi thật cần.
4. Khi năm ra đời không chắc chắn, dùng năm được tài liệu gốc ghi nhận, và ghi chú nguồn trong phần Tham khảo.

Thứ tự hiện tại của các method:

| order | Method | period |
|---|---|---|
| 1 | Waterfall | 1970 |
| 2 | Prototyping | 1980s |
| 3 | V-Model | 1980s |
| 4 | Spiral | 1988 |
| 5 | RAD | 1990s |
| 6 | Iterative | 1990s |
| 7 | Software product line | 1990s |
| 8 | Scrum | 1995 |
| 9 | XP | 1996 |
| 10 | Lean | 2003 |
| 11 | Kanban | 2004 |
| 12 | DevOps và CI/CD | 2009 |
| 13 | Agentic SDLC | 2025 |

`period` là năm phương pháp được áp dụng như một phương pháp phát triển phần mềm. Nguồn gốc ngoài ngành được ghi trong phần bối cảnh của bài, và không dùng để sắp thứ tự. Ví dụ: Kanban có gốc từ TPS của Toyota vào cuối thập niên 1940, nhưng `period` là 2004, năm David J. Anderson áp dụng cho phần mềm. Lean có `period` là 2003, cùng lý do.

## Quy tắc liên kết

- Liên kết giữa các nội dung dùng đường dẫn tương đối, không dùng đường dẫn tuyệt đối.
- Từ method trỏ đến framework bằng `../../frameworks/...`. Từ framework trỏ đến method bằng `../../methods/...`.
- Liên kết đến nội dung chưa có phải được ghi trong phần "Giới hạn và mốc tiếp theo" hoặc tương đương, và phải được tạo trước khi đăng.
- Trước mỗi lần đăng, chạy kiểm tra liên kết để bảo đảm không có liên kết gãy.

## Nguồn và bản quyền

- Nội dung viết bằng lời của người đóng góp, được cấp phép theo CC BY-SA 4.0.
- Không chép nguyên đoạn, bảng hoặc hình từ tài liệu có bản quyền.
- Mỗi nội dung có mục **Tham khảo** ở cuối, ghi tên tài liệu nguồn và phần tham chiếu cụ thể.
- Với nguồn công khai (ví dụ Scrum Guide), ghi rõ giấy phép của nguồn nếu có.

## Checklist khi thêm một nội dung mới

1. Đã xác định đúng loại (framework, method hoặc workflow) theo phần "Kiểm tra nhanh"?
2. Thư mục nằm đúng trong `content/vi/` và có tên theo quy tắc?
3. Frontmatter đủ các trường bắt buộc, và `family` có trong bảng?
4. `order` đã chèn đúng vị trí theo năm, và các số liên quan đã được cập nhật?
5. Đã có đủ bảy mục theo khung chuẩn: bối cảnh, nỗi đau, nguyên lý, artifact, khi nào nên dùng và không nên dùng, ví dụ thực tế, giới hạn và mốc tiếp theo?
6. Liên kết nội bộ đều trỏ đến file có tồn tại?
7. Có mục Tham khảo ở cuối?
8. Nếu nội dung đang thay đổi nhanh, đã đặt `status: emerging` và thêm ghi chú trạng thái?
