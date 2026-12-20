---
title: Waterfall
type: method
family: sequential
domain: software-delivery
period: 1970
order: 1
tags: [sdlc, sequential, plan-driven]
---

# Waterfall

## Bối cảnh ra đời

Phần mềm những năm đầu 1970 thường là hệ thống lớn, được đặt hàng theo hợp đồng và giao một lần. Việc phát hành bản vá gần như không có sẵn, nên sai sót phát hiện sau khi giao rất tốn kém. Các nhóm cần một cách làm có kỷ luật, và mô hình này thường được gắn với bài báo của Winston Royce năm 1970, dù thuật ngữ "waterfall" được phổ biến sau đó.

## Nỗi đau cần giải quyết

Phát triển kiểu "viết code trước, tính sau" khiến hệ thống lớn khó kiểm soát. Người làm thường chỉ biết sai yêu cầu khi đã viết xong phần lớn hệ thống.

## Nguyên lý cốt lõi

- Chia việc thành các giai đoạn: yêu cầu, thiết kế (kiến trúc rồi chi tiết), lập trình, kiểm thử, triển khai, bảo trì.
- Mỗi giai đoạn kết thúc bằng một tài liệu đầu ra và một lần duyệt. Chỉ khi được duyệt mới chuyển sang giai đoạn tiếp theo.
- Thiết kế đi từ tổng thể xuống chi tiết. Kiểm thử đi ngược lại, từ module nhỏ lên toàn hệ thống (xem [V-Model](../v-model/index.md)).

## Artifact đi kèm

- Đặc tả yêu cầu phần mềm (SRS)
- Tài liệu thiết kế kiến trúc và thiết kế chi tiết
- Kế hoạch và bộ test case
- Biên bản nghiệm thu

Mẫu các artifact này nằm trong `templates/` (sẽ làm sau).

## Khi nào nên dùng

- Yêu cầu ổn định, rõ ràng và ít có khả năng thay đổi.
- Có ràng buộc pháp lý hoặc hợp đồng cố định về phạm vi.
- Sửa sau khi triển khai rất tốn kém, ví dụ hệ thống nhúng hoặc phần mềm gắn với phần cứng đã sản xuất.

## Khi nào không nên dùng

- Sản phẩm cần học từ người dùng thật, vì người dùng thường chỉ biết mình muốn gì khi thấy sản phẩm.
- Yêu cầu còn mơ hồ hoặc thị trường thay đổi nhanh.

## Ví dụ trong dự án thật

Một hệ thống tính thuế nội bộ theo quy định nhà nước đã cố định. Yêu cầu có thể chốt sớm, và việc kiểm thử đối chiếu với văn bản pháp lý là bắt buộc. Waterfall phù hợp ở đây vì phạm vi ít đổi.

Ngược lại, nếu làm một ứng dụng đặt lịch cho quán cà phê mới mở, nhu cầu thực tế sẽ lộ ra sau vài tuần dùng thử, và Waterfall sẽ khiến nhóm phải làm lại nhiều.

## Giới hạn và mốc tiếp theo

Khi yêu cầu đổi giữa chừng, gần như mọi giai đoạn phải làm lại, tiến độ trễ và chi phí tăng mạnh. Điều này dẫn tới các mô hình lặp và [Prototyping](../prototyping/index.md), rồi xa hơn là [Agile](../../frameworks/agile/index.md), nơi thay đổi được coi là bình thường.

---

**Tham khảo:** IPA / ITSS Việt Nam, *FE Textbook Vol.2 – IT Strategy & Management*, Chương 4, mục 2-1-1.