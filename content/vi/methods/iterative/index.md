---
title: Iterative (Incremental và Evolution)
type: method
family: iterative
domain: software-delivery
period: 1990s
order: 6
tags: [sdlc, iterative, incremental, evolutionary]
---

# Iterative

## Bối cảnh ra đời

Khi phần mềm trở nên quá lớn để làm trong một lần, và yêu cầu thay đổi nhanh hơn chu kỳ Waterfall, các nhóm cần cách giao sản phẩm sớm hơn và thường xuyên hơn. Iterative là tên chung cho các cách làm lặp lại những giai đoạn thiết kế, phát triển và kiểm thử nhiều lần.

## Nỗi đau cần giải quyết

Làm theo một lần cho toàn bộ hệ thống khiến người dùng phải đợi lâu mới dùng được gì. Nếu có vấn đề về thiết kế, nó chỉ lộ ra khi đã quá muộn để sửa.

## Nguyên lý cốt lõi

Iterative có hai hướng chính, cần phân biệt rõ.

**Incremental (tăng dần theo chức năng).** Phần mềm được chia thành nhiều chức năng độc lập. Mỗi chức năng được phát triển, kiểm thử và phát hành riêng. Sau mỗi lần phát hành, hệ thống có thêm một phần chức năng mới, và các phần cũ vẫn giữ nguyên.

**Evolution (tiến hoá).** Nhóm bắt đầu với một phiên bản có phạm vi chức năng hẹp, sau đó liên tục bổ sung cải tiến qua nhiều vòng. Khác với Incremental, phần đã làm có thể bị viết lại khi yêu cầu thay đổi.

Spiral thường được coi là một dạng đặc biệt của Iterative, với yếu tố đánh giá rủi ro ở mỗi vòng.

## Artifact đi kèm

- Danh sách chức năng và thứ tự phát hành
- Tài liệu thiết kế được cập nhật qua từng vòng
- Bản phát hành (release) có số phiên bản rõ ràng
- Ghi chú các thay đổi giữa các vòng

## Khi nào nên dùng

- Hệ thống lớn cần đưa một phần vào sử dụng sớm.
- Người dùng có thể dùng được từng phần độc lập để phản hồi.
- Chọn Incremental khi các chức năng ít phụ thuộc nhau. Chọn Evolution khi nhóm đã biết hướng đi chung nhưng chưa rõ chi tiết cuối cùng.

## Khi nào không nên dùng

- Các chức năng phụ thuộc chặt chẽ vào nhau, khiến việc phát hành từng phần không có ý nghĩa với người dùng.
- Nhóm không có cơ chế kiểm thử hồi quy, vì mỗi vòng mới có thể làm hỏng phần cũ mà không ai biết.

## Ví dụ trong dự án thật

Một ứng dụng đặt hàng cho cửa hàng nhỏ. Incremental: vòng 1 là đặt hàng và thanh toán tiền mặt, vòng 2 thêm chuyển khoản, vòng 3 thêm quản lý kho. Mỗi vòng đưa vào dùng thật và các chức năng đã có không bị viết lại. Evolution: nếu chủ quán chưa chắc cần quản lý kho hay không, nhóm bắt đầu từ một màn hình đặt hàng đơn giản và cải tiến dần theo phản hồi.

## Giới hạn và mốc tiếp theo

Iterative cần kỷ luật về kiểm thử hồi quy và quản lý phiên bản, nếu không chất lượng sẽ giảm qua từng vòng. Khi các vòng được rút ngắn xuống còn vài tuần và đi kèm các sự kiện cố định, người ta tiến tới [Agile](../../frameworks/agile/index.md) và [Scrum](../scrum/index.md). Mối quan hệ với Prototyping và Spiral xem tại [Prototyping](../prototyping/index.md) và [Spiral](../spiral/index.md).

---

**Tham khảo:** IPA / ITSS Việt Nam, *FE Textbook Vol.2 – IT Strategy & Management*, Chương 4, mục 2-1-1(6).