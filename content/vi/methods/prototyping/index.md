---
title: Prototyping
type: method
family: iterative-experimental
domain: software-delivery
period: 1980s
order: 3
tags: [sdlc, prototyping, requirements, user-feedback]
---

# Prototyping

## Bối cảnh ra đời

Khi yêu cầu khó nói rõ bằng văn bản, người dùng thường chỉ hình dung được hệ thống khi nhìn thấy một thứ gì đó chạy được. Prototyping ra đời để tạo ra bản thử nhanh, cho người dùng thao tác và góp ý trước khi đầu tư vào bản chính thức.

## Nỗi đau cần giải quyết

Trong Waterfall, người dùng chỉ thấy sản phẩm sau khi đã trải qua nhiều giai đoạn. Đến lúc đó, những hiểu lầm về yêu cầu đã nằm sâu trong thiết kế và code, và sửa lại rất tốn kém.

## Nguyên lý cốt lõi

Nhóm làm một bản mẫu tạm thời trong thời gian ngắn. Người dùng kiểm thử và đánh giá, rồi đặc tả được chốt dần qua nhiều lần chỉnh sửa. Sau khi xác nhận, có hai hướng đi:
- Bỏ bản mẫu, rồi xây hệ thống mới theo đặc tả đã chốt.
- Phát triển tiếp bản mẫu bằng cách bổ sung chức năng, cho đến khi nó trở thành hệ thống chính thức.

Hướng thứ hai tiết kiệm công sức hơn, nhưng dễ dẫn đến một hệ thống được dựng vội, thiếu thiết kế nền tảng nếu không kiểm soát.

## Artifact đi kèm

- Bản mẫu chạy được hoặc mock-up giao diện
- Biên bản phản hồi từ người dùng sau mỗi vòng thử
- Danh sách yêu cầu được cập nhật sau mỗi vòng
- Với hướng phát triển tiếp, cần thêm tài liệu thiết kế kiến trúc được viết sau khi bản mẫu ổn định

## Khi nào nên dùng

- Yêu cầu ban đầu mơ hồ, người dùng khó mô tả bằng chữ.
- Hệ thống có giao diện tương tác là trọng tâm, ví dụ ứng dụng đặt hàng hoặc công cụ nội bộ cho nhân viên.
- Hệ thống có quy mô nhỏ hoặc vừa, vì bản mẫu có thể làm nhanh.

## Khi nào không nên dùng

- Hệ thống lớn, nhiều thành phần kết nối với nhau. Bản mẫu dễ bị đẩy thành sản phẩm thật mà không có thiết kế đủ chắc.
- Lịch trình cố định và khó điều chỉnh, vì mỗi vòng thử có thể kéo dài không đoán trước được.

## Ví dụ trong dự án thật

Một ứng dụng đặt lịch cho quán cà phê. Thay vì viết đặc tả dài, nhóm làm một bản mẫu gồm màn hình chọn giờ và xác nhận, để chủ quán dùng thử vài ngày. Qua đó phát hiện ra khách cần xem được bàn còn trống theo tầng, một yêu cầu mà không ai nêu trong buổi họp đầu tiên.

## Giới hạn và mốc tiếp theo

Prototyping giỏi trong việc làm rõ yêu cầu, nhưng không tự nó đảm bảo chất lượng kỹ thuật. Khi cần kết hợp việc làm rõ yêu cầu với quản lý rủi ro cho hệ thống lớn, người ta chuyển sang [Spiral](../spiral/index.md). Khi cần giao từng phần chức năng cho người dùng dùng thật, người ta đi tiếp tới [Iterative](../iterative/index.md).

---

**Tham khảo:** IPA / ITSS Việt Nam, *FE Textbook Vol.2 – IT Strategy & Management*, Chương 4, mục 2-1-1(2).