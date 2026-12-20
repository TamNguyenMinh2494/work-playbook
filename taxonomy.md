# Quy ước phân loại

Tài liệu này quy định một nội dung mới thuộc loại nào, nằm ở thư mục nào, và cần những thông tin gì trong phần đầu file (frontmatter). Mục đích là để người đóng góp và người đọc hiểu cùng một cách, và để website có thể lọc nội dung theo đúng các trục đã định.

## Bốn loại nội dung

**Framework** là một hệ thống hoàn chỉnh, có triết lý, vai trò, các giai đoạn hoặc sự kiện, và artifact. Một framework thường chứa nhiều method bên trong.
Ví dụ: SDLC (vòng đời phát triển nói chung), Agile (nhóm giá trị và nguyên tắc).

**Method** là một mô hình hoặc kỹ thuật cụ thể, có thể dùng độc lập hoặc nằm trong một framework. Method trả lời câu hỏi "làm việc này theo cách nào".
Ví dụ: Waterfall, Scrum, Kanban, XP, DevOps.

**Workflow** là một quy trình từng bước cho một việc cụ thể, không nhằm đại diện cho cả một triết lý làm việc. Workflow trả lời câu hỏi "làm việc này từ đầu đến cuối như thế nào".
Ví dụ: quy trình review một pull request, xử lý một bug từ lúc báo đến lúc đóng, quy trình phát hành một phiên bản.

**Artifact** là một mẫu dùng ngay được: đặc tả, backlog, checklist, biên bản, bảng theo dõi. Artifact không đứng riêng mà luôn thuộc về một framework hoặc method, và được đặt trong thư mục `artifacts/` của nội dung cha.
Ví dụ: Product Backlog (thuộc Scrum), Definition of Done (thuộc Agile), đặc tả SRS (thuộc Waterfall).

### Kiểm tra nhanh khi phân vân

- Nội dung có vòng đời, vai trò và nhiều method bên trong? Đó là **framework**.
- Nội dung mô tả một cách làm cụ thể, có nguyên lý và giới hạn riêng? Đó là **method**.
- Nội dung chỉ là các bước cho một việc, không có nguyên lý riêng cần giải thích? Đó là **workflow**.
- Nội dung là một mẫu để điền, dùng lại được, và không tự giải thích được triết lý? Đó là **artifact**.

Khi vẫn không chắc, hãy hỏi: nếu bỏ phần này đi, người đọc có mất một cách làm việc không, hay chỉ mất một mẫu hoặc một bước thực hiện? Mất cách làm việc thì là framework hoặc method. Mất mẫu thì là artifact. Mất bước thực hiện thì là workflow.

## Cấu trúc thư mục

Nội dung nằm trong `content/vi/` và `content/en/` với cùng cấu trúc:

```
content/
├── vi/
│   ├── index.md
│   ├── frameworks/<tên-framework>/
│   │   ├── index.md
│   │   └── artifacts/<tên-artifact>.md
│   ├── methods/<tên-method>/
│   │   ├── index.md
│   │   └── artifacts/<tên-artifact>.md
│   └── workflows/<tên-workflow>/index.md
└── en/
    └── (cùng cấu trúc)
```

Quy tắc đặt tên thư mục và file:
- Dùng chữ thường, không dấu, nối bằng dấu gạch ngang: `v-model`, `agentic-sdlc`, `product-backlog.md`.
- Tên thư mục và tên file là tên ngắn chuẩn, giống nhau ở cả hai ngôn ngữ. Tên hiển thị được ghi trong `title`.
- Tên file artifact mô tả chính artifact, không lặp lại tên method. Dùng `product-backlog.md`, không dùng `scrum-backlog.md`.

Sơ đồ dùng chung (sáu giai đoạn SDLC, timeline, bản đồ chọn phương pháp) nằm trong `diagrams/shared/`. Sơ đồ riêng của từng method nằm trong `diagrams/methods/`. Template dùng chung nằm trong `templates/`.

## Quy tắc chủ sở hữu của artifact

Một artifact chỉ có một nơi đặt chính. Nếu artifact được nhiều nội dung dùng chung:

- Đặt nó trong thư mục của nội dung mà nó thuộc về nhiều nhất hoặc gốc nhất. Ví dụ Definition of Done đặt trong `frameworks/agile/artifacts/` vì nó bắt nguồn từ Agile.
- Các method khác chỉ liên kết tới artifact đó, không sao chép.
- Khi sửa, chỉ sửa ở một nơi.

Ví dụ: `frameworks/agile/artifacts/definition-of-done.md` được Scrum, XP và Kanban liên kết tới.

## Frontmatter bắt buộc

Mỗi file nội dung bắt đầu bằng khối frontmatter.

Với framework, method, workflow:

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

Với artifact:

```yaml
---
title: Tên hiển thị
type: artifact
parent: <đường dẫn nội dung cha, ví dụ methods/scrum>
domain: software-delivery
order: <số thứ tự trong nội dung cha>
tags: [<từ khoá>]
status: stable | draft   # tuỳ chọn, mặc định là stable
---
```

Ý nghĩa các trường:

- **title**: tên hiển thị, viết theo văn phong tiếng Việt ở bản vi và tiếng Anh ở bản en.
- **type**: framework, method, workflow hoặc artifact.
- **family**: nhóm lớn để gom các nội dung liên quan khi hiển thị. Chỉ dùng cho framework và method, không dùng cho artifact.
- **domain**: lĩnh vực. Hiện chỉ có `software-delivery`. Khi có lĩnh vực mới, thêm vào đây thay vì tạo thư mục riêng.
- **period**: năm ra đời nếu biết chắc, hoặc thập kỷ nếu chỉ biết khoảng thời gian. Chỉ dùng cho framework và method.
- **order**: thứ tự trong nhóm, xem quy tắc bên dưới.
- **parent**: chỉ dùng cho artifact. Trỏ đến thư mục nội dung cha, theo dạng `methods/<tên>` hoặc `frameworks/<tên>`.
- **tags**: từ khoá tiếng Anh, chữ thường, nối bằng gạch ngang, dùng để lọc và tìm kiếm.
- **status**: `stable` cho nội dung đã ổn định. `emerging` cho nội dung đang thay đổi nhanh hoặc chưa có chuẩn chung, bắt buộc có ghi chú trạng thái ở đầu bài. `draft` cho artifact đang viết, chưa đưa vào đóng gói.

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
| `quality` | Kiểm soát chất lượng công việc | Code review |

Framework dùng family riêng: `software-development-lifecycle` cho SDLC, `agile` cho Agile.

Khi cần thêm một family mới, cập nhật bảng này trong cùng một thay đổi. Không tự tạo family mới trong file nội dung mà bảng chưa có.

## Quy tắc thứ tự (order)

`order` là số thứ tự trong nhóm, không phải trong family.

1. Với framework và method, thứ tự theo năm ra đời, trong từng nhóm loại.
2. Trang framework luôn có `order: 0`, vì đó là điểm vào của nhóm. Method bắt đầu từ 1.
3. Với artifact, thứ tự theo mức ưu tiên đã thống nhất: artifact dùng nhiều nhất có số nhỏ nhất. Thứ tự chỉ có nghĩa trong phạm vi cha của nó.
4. Khi thêm nội dung mới, chèn vào đúng vị trí. Nếu chèn giữa, các số phía sau tăng lên tương ứng. Chỉ cập nhật các số khi thật cần.
5. `period` là năm nội dung được áp dụng như một phương pháp phát triển phần mềm. Nguồn gốc ngoài ngành được ghi trong phần bối cảnh của bài, không dùng để sắp thứ tự. Ví dụ: Kanban có gốc từ TPS của Toyota vào cuối thập niên 1940, nhưng `period` là 2004, năm David J. Anderson áp dụng cho phần mềm. Lean có `period` là 2003, cùng lý do.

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

## Quy tắc liên kết

- Liên kết giữa các nội dung dùng đường dẫn tương đối, không dùng đường dẫn tuyệt đối.
- Từ method trỏ đến framework bằng `../../frameworks/...`. Từ framework trỏ đến method bằng `../../methods/...`.
- Từ method trỏ đến artifact của chính nó bằng `artifacts/<tên>.md`.
- Từ artifact trỏ ngược về nội dung cha bằng `../index.md`.
- Liên kết đến nội dung chưa có phải được ghi trong phần "Giới hạn và mốc tiếp theo" hoặc tương đương, và phải được tạo trước khi đăng.
- Trước mỗi lần đăng, chạy kiểm tra liên kết để bảo đảm không có liên kết gãy.

## Nguồn và bản quyền

- Nội dung viết bằng lời của người đóng góp, được cấp phép theo CC BY-SA 4.0.
- Không chép nguyên đoạn, bảng hoặc hình từ tài liệu có bản quyền.
- Mỗi framework, method, workflow có mục **Tham khảo** ở cuối, ghi tên tài liệu nguồn và phần tham chiếu cụ thể.
- Artifact không bắt buộc có mục Tham khảo riêng nếu nội dung cha đã ghi nguồn. Nếu artifact dựa trên một mẫu cụ thể từ nguồn ngoài, ghi nguồn đó trong file artifact.
- Với nguồn công khai (ví dụ Scrum Guide), ghi rõ giấy phép của nguồn nếu có.

## Checklist khi thêm một nội dung mới

1. Đã xác định đúng loại (framework, method, workflow hoặc artifact) theo phần "Kiểm tra nhanh"?
2. File nằm đúng trong `content/vi/` và có tên theo quy tắc? Với artifact, đã nằm trong thư mục `artifacts/` của đúng nội dung cha?
3. Frontmatter đủ các trường bắt buộc của loại đó? Với artifact, `parent` có trỏ đúng không?
4. `family` có trong bảng (với framework và method)?
5. `order` đã chèn đúng vị trí, và các số liên quan đã được cập nhật?
6. Với framework, method, workflow: đã có đủ bảy mục theo khung chuẩn (bối cảnh, nỗi đau, nguyên lý, artifact, khi nào nên dùng và không nên dùng, ví dụ thực tế, giới hạn và mốc tiếp theo)?
7. Liên kết nội bộ đều trỏ đến file có tồn tại?
8. Có mục Tham khảo ở cuối (với framework, method, workflow)?
9. Nếu nội dung đang thay đổi nhanh, đã đặt `status: emerging` và thêm ghi chú trạng thái?
10. Nếu artifact còn đang viết, đã đặt `status: draft`?

## Thay đổi quy ước

Mọi thay đổi trong file này phải được ghi lại trong lịch sử commit, kèm lý do. Khi quy ước thay đổi, cần cập nhật các nội dung đã có để chúng tuân theo quy ước mới trong cùng một đợt.