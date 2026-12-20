---
title: Review code qua pull request
type: workflow
family: quality
domain: software-delivery
order: 1
tags: [code-review, pull-request, quality, workflow]
status: stable
---

# Review code qua pull request

Review code là bước người khác đọc thay đổi trước khi nó được gộp vào nhánh chính. Workflow này mô tả từng bước, từ lúc người viết mở pull request đến lúc được gộp.

Workflow này không phải một phương pháp làm việc. Nó là một quy trình cụ thể cho một việc cụ thể, và có thể dùng trong mọi phương pháp: Scrum, Kanban, hay làm việc độc lập.

## Bối cảnh

Khi nhiều người cùng sửa một hệ thống, lỗi và thay đổi không mong muốn dễ lọt vào nhánh chính. Review code là cách đưa thêm một người nhìn vào trước khi lỗi đó đến người dùng. Nó cũng là cách chia sẻ kiến thức về hệ thống trong nhóm.

## Nỗi đau cần giải quyết

- Lỗi chỉ được phát hiện sau khi đã phát hành, khi sửa đã rất tốn kém.
- Một người nắm toàn bộ một phần hệ thống, nên khi người đó nghỉ, không ai hiểu được.
- Thay đổi được gộp mà không ai đọc, nên chất lượng không đồng đều giữa các thành viên.

## Vai trò

- **Người viết**: mở pull request, mô tả thay đổi, tự kiểm tra trước khi nhờ review.
- **Người review**: đọc thay đổi, đặt câu hỏi, yêu cầu sửa hoặc phê duyệt.
- **Người phụ trách nhánh**: quyết định khi người viết và người review không thống nhất.

## Các bước

1. **Người viết chuẩn bị.** Chạy test trên máy, tự đọc lại thay đổi như người review, xoá code thử nghiệm và file tạm.
2. **Người viết mở pull request.** Viết mô tả gồm: thay đổi làm gì, vì sao, cách kiểm tra, và có rủi ro gì không. Liên kết đến mục backlog hoặc thẻ công việc.
3. **Hệ thống chạy kiểm tra tự động.** Build và test chạy. Nếu không qua, người viết sửa trước khi nhờ review.
4. **Người review nhận yêu cầu.** Ưu tiên review trong ngày. Thời gian chờ mục tiêu là dưới một ngày làm việc.
5. **Người review đọc thay đổi.** Đọc mô tả trước, rồi đọc code. Dùng checklist để không bỏ sót. Tập trung vào hành vi và phần nhạy cảm trước, sau đó mới đến cách trình bày.
6. **Người review để lại nhận xét.** Phân biệt rõ: "phải sửa" với "nên cân nhắc". Nhận xét nêu lý do, không chỉ nêu lỗi.
7. **Người viết trả lời và sửa.** Đánh dấu nhận xét đã xử lý. Nếu không đồng ý, giải thích và mở cuộc trao đổi.
8. **Người review phê duyệt.** Khi không còn điều phải sửa.
9. **Gộp và dọn dẹp.** Gộp vào nhánh chính, xoá nhánh tạm, và kiểm tra lại kết quả chạy tự động trên nhánh chính.

## Artifact đi kèm

- [Checklist review code](artifacts/code-review-checklist.md): danh sách kiểm tra để người review không bỏ sót các điểm thường gặp.

## Khi nào dùng

- Mọi thay đổi được gộp vào nhánh chính của một hệ thống có nhiều người cùng làm.
- Thay đổi có ảnh hưởng đến người dùng, dữ liệu, hoặc phần tiền bạc.

## Khi nào không nên dùng

- Thử nghiệm cá nhân, không gộp vào nhánh chính. Khi đó chỉ cần tự kiểm tra.
- Thay đổi rất nhỏ và đã có kiểm tra tự động đầy đủ, nếu nhóm đã thống nhất có thể gộp sau khi người viết tự review. Phải có thoả thuận rõ ràng, không làm ngầm.

## Ví dụ

Một nhóm bốn người làm ứng dụng đặt bàn. Một lập trình viên sửa logic tính giá khuyến mãi. Pull request ghi rõ quy tắc mới, cách kiểm tra bằng năm đơn hàng mẫu, và liên kết đến mục backlog PB-021. Test tự động báo lỗi ở một trường hợp làm tròn, người viết sửa trước khi nhờ review. Người review phát hiện logic không xử lý giá trị âm, yêu cầu sửa. Sau khi sửa và test lại, thay đổi được gộp trong cùng ngày.

## Giới hạn

- Review code không bắt được mọi lỗi. Nó giảm rủi ro chứ không loại bỏ rủi ro.
- Khi pull request quá lớn, người review không còn đủ sức tập trung. Nên chia thay đổi thành các phần nhỏ.
- Quy trình này cần văn hoá không quy lỗi cá nhân. Nếu review trở thành nơi chê bai, người viết sẽ giấu thay đổi hoặc né review.

## Dấu hiệu quy trình khoẻ

- Thời gian chờ review thường dưới một ngày.
- Nhận xét đa số là về lỗi thật hoặc rủi ro thật, không chỉ về phong cách.
- Người viết và người review đều học được điều mới từ quy trình.

## Liên kết

- Các phương pháp có dùng review: [XP](../../methods/xp/index.md), [Agentic SDLC](../../methods/agentic-sdlc/index.md)
- Tiêu chí hoàn thành của công việc: [Definition of Done](../../frameworks/agile/artifacts/definition-of-done.md)

---

**Tham khảo:** Mô tả chung về review code và pull request theo kinh nghiệm thực hành trong phát triển phần mềm; không dựa trên một nguồn cụ thể.