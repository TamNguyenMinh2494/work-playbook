---
title: Kanban
type: method
family: flow
domain: software-delivery
period: 2004
order: 11
tags: [flow, kanban, wip-limit, visualization, lean]
---

# Kanban

## Bối cảnh ra đời

Kanban bắt nguồn từ Hệ thống Sản xuất Toyota (TPS). Khoảng cuối thập niên 1940 đến đầu thập niên 1950, kỹ sư Taiichi Ohno phát triển cách dùng thẻ tín hiệu để kiểm soát tồn kho và sản xuất theo nguyên tắc "đúng lúc, đúng lượng" (Just-in-Time). Thẻ báo cho công đoạn trước biết khi nào công đoạn sau cần thêm linh kiện, tương tự cách siêu thị bổ sung hàng khi kệ vơi.

Trong phát triển phần mềm, David J. Anderson áp dụng tư duy này từ khoảng năm 2004, chủ yếu cho các nhóm bảo trì và hỗ trợ, nơi công việc đến liên tục và không chia được thành sprint cố định. Cuốn sách định hình phương pháp này được xuất bản năm 2010.

## Nỗi đau cần giải quyết

Nhóm nhận quá nhiều việc cùng lúc, nên không việc nào được hoàn thành nhanh. Việc gấp chen ngang làm đứt nhịp các việc đang dở. Và không ai nhìn thấy tổng thể công việc đang nằm ở đâu, nên nút thắt chỉ lộ ra khi đã trễ hạn.

## Nguyên lý cốt lõi

Kanban dựa trên bốn nguyên tắc chính:

- **Trực quan hoá công việc**: mọi việc được hiển thị trên bảng, chia theo các cột thể hiện trạng thái (ví dụ: Cần làm, Đang làm, Kiểm thử, Xong).
- **Giới hạn số việc đang làm (WIP limit)**: mỗi cột có số lượng thẻ tối đa. Khi cột đầy, người ta phải hoàn thành việc đang có trước khi kéo thêm việc mới vào.
- **Quản lý luồng**: theo dõi thời gian một việc đi từ đầu đến cuối, và tìm nguyên nhân khiến việc bị nằm chờ.
- **Cải tiến liên tục theo bằng chứng**: thay đổi quy trình nhỏ, đo kết quả, và giữ lại những gì có hiệu quả.

Kanban không quy định vai trò hay thời lượng vòng lặp. Nhóm có thể giữ nguyên chức danh và cách họp hiện có.

## Artifact đi kèm

- Bảng Kanban với các cột và giới hạn WIP được ghi rõ
- Biểu đồ luồng tích luỹ (cumulative flow diagram) để thấy việc đang tồn đọng ở đâu
- Số liệu thời gian chu kỳ (cycle time) và thông lượng (throughput)
- Chính sách của từng cột, ghi rõ điều kiện để một việc được chuyển sang cột tiếp theo

## Khi nào nên dùng

- Công việc đến liên tục và có độ ưu tiên thay đổi, như hỗ trợ khách hàng, bảo trì, xử lý sự cố.
- Nhóm muốn bắt đầu cải tiến mà không cần thay đổi cấu trúc tổ chức quá nhiều.
- Nhóm đã có quy trình nhưng chưa thấy rõ nút thắt.

## Khi nào không nên dùng

- Cần cam kết theo sprint và mục tiêu thời gian cố định với khách hàng. Trong trường hợp này, [Scrum](../scrum/index.md) có cấu trúc rõ hơn.
- Không ai chịu trách nhiệm cập nhật bảng và chính sách. Bảng sẽ nhanh chóng lỗi thời và không còn giá trị.
- Đặt WIP limit quá cao để tránh phải dừng việc. Khi đó Kanban chỉ là danh sách việc chờ.

## Ví dụ trong dự án thật

Một đội bảo trì ứng dụng bán hàng nhận yêu cầu từ nhiều phòng ban. Bảng có cột Tiếp nhận, Đang làm (WIP limit 3), Chờ review (WIP limit 2), và Xong. Khi biểu đồ luồng cho thấy các việc tồn ở cột Chờ review, nhóm nhận ra việc review bị dồn vào một người. Họ thêm người review thứ hai và đặt chính sách rõ hơn về thời gian tối đa cho một lượt review.

## Giới hạn và mốc tiếp theo

Kanban không tự giải quyết vấn đề chất lượng code hay tự động hoá triển khai. Nhóm thường kết hợp với các thực hành kỹ thuật như [XP](../xp/index.md) và với các nguyên tắc tinh gọn trong [Lean](../lean/index.md). Khi nhóm muốn mở rộng việc tự động hoá từ viết code đến vận hành, họ tiến tới [DevOps](../devops/index.md).

---

**Tham khảo:** Taiichi Ohno, *Toyota Production System: Beyond Large-Scale Production* (bản tiếng Anh, 1988); David J. Anderson, *Kanban: Successful Evolutionary Change for Your Technology Business* (2010); Kanban Guide (Scrum.org, 2020).

- Tiêu chí hoàn thành chung: [Definition of Done](../../frameworks/agile/artifacts/definition-of-done.md)