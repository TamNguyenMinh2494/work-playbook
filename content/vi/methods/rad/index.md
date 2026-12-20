---
title: RAD (Rapid Application Development)
type: method
family: iterative-rapid
domain: software-delivery
period: 1990s
order: 5
tags: [sdlc, rapid, small-team, tooling]
---

# RAD (Rapid Application Development)

## Bối cảnh ra đời

RAD xuất hiện khi các công cụ phát triển (ngôn ngữ bậc cao, trình tạo giao diện, hệ quản trị cơ sở dữ liệu) đủ mạnh để một nhóm nhỏ làm được việc mà trước đây cần cả một đội lớn. Mục tiêu ban đầu là phát triển nhanh bằng ít người, và làm cho việc giao tiếp với người dùng dễ hơn.

## Nỗi đau cần giải quyết

Trong mô hình truyền thống, người dùng gần như không tham gia cho đến khi có sản phẩm. Khoảng cách giữa điều họ muốn và điều đội phát triển hiểu thường rất lớn, và chu kỳ dài khiến khoảng cách này không kịp thu hẹp.

## Nguyên lý cốt lõi

Nhóm nhỏ làm việc trong các khung thời gian ngắn, với công cụ hỗ trợ phát triển nhanh. Người dùng tham gia từ sớm, thường qua các buổi làm việc trực tiếp để xác nhận từng màn hình và từng quy trình. Tài liệu được giảm đến mức tối thiểu, và các thành phần giao diện, dữ liệu được tái sử dụng để rút ngắn thời gian.

## Artifact đi kèm

- Bản mẫu chạy được được cập nhật trong các buổi làm việc với người dùng
- Danh sách quy trình nghiệp vụ được xác nhận
- Thư viện thành phần giao diện và mô hình dữ liệu dùng chung
- Ghi chú quyết định ngắn gọn thay cho tài liệu đặc tả dài

## Khi nào nên dùng

- Hệ thống nghiệp vụ tương đối rõ, quy mô vừa phải, có thể chia thành các phần làm được trong vài tuần.
- Nhóm nhỏ, có sẵn công cụ phù hợp và người dùng sẵn sàng dành thời gian tham gia.

## Khi nào không nên dùng

- Hệ thống có yêu cầu hiệu năng cao, bảo mật nghiêm ngặt hoặc tích hợp nhiều hệ thống cũ, vì phần lớn thời gian sẽ tốn cho các ràng buộc đó.
- Người dùng không có thời gian tham gia thường xuyên.

## Ví dụ trong dự án thật

Một công cụ nội bộ để nhân viên kho quản lý nhập và xuất hàng. Nhóm hai người dựng màn hình và cơ sở dữ liệu trong vài tuần, và cùng quản kho ngồi xem thử từng bước. Những chi tiết như nhập hàng theo lô hay in phiếu được chỉnh ngay trong buổi làm việc, thay vì đợi đến khi có tài liệu đặc tả.

## Giới hạn và mốc tiếp theo

RAD phụ thuộc nhiều vào công cụ và năng lực của nhóm. Khi hệ thống lớn lên, việc giữ tài liệu tối thiểu có thể gây khó khăn cho bảo trì và bàn giao. Những khía cạnh về nhịp làm việc đều đặn và đưa người dùng vào vòng lặp thường xuyên sau này được phát triển trong [Agile](../../frameworks/agile/index.md).

---

**Tham khảo:** IPA / ITSS Việt Nam, *FE Textbook Vol.2 – IT Strategy & Management*, Chương 4, mục 2-1-1(4).