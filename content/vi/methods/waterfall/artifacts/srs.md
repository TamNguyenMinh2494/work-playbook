---
title: Đặc tả yêu cầu phần mềm (SRS)
type: artifact
parent: methods/waterfall
domain: software-delivery
order: 1
tags: [waterfall, requirements, specification, srs]
status: draft
---

# Đặc tả yêu cầu phần mềm (SRS)

Đặc tả yêu cầu phần mềm (Software Requirements Specification, viết tắt SRS) là tài liệu mô tả đầy đủ những gì hệ thống cần làm, và những ràng buộc mà hệ thống phải tuân theo. Trong Waterfall, SRS là đầu vào của thiết kế. Nếu SRS sai hoặc thiếu, mọi giai đoạn sau đều bị ảnh hưởng.

Mẫu này là bản rút gọn, phù hợp với dự án nhỏ và vừa. Tổ chức có quy định riêng về tài liệu thì làm theo quy định đó, và dùng mẫu này để kiểm tra mình đã bỏ sót gì.

## Khi nào dùng

- Khi yêu cầu cần được chốt trước khi thiết kế, ví dụ khi có hợp đồng cố định về phạm vi.
- Khi hệ thống có ràng buộc pháp lý hoặc quy định cần đối chiếu.
- Khi nhiều bên cần hiểu chung một phạm vi trước khi làm.

## Mẫu

```
1. Giới thiệu
1.1 Mục đích tài liệu: ___
1.2 Phạm vi hệ thống: ___ (những gì nằm trong và ngoài phạm vi)
1.3 Thuật ngữ và viết tắt: ___
1.4 Tài liệu tham chiếu: ___

2. Mô tả tổng quan
2.1 Bối cảnh và mục tiêu kinh doanh: ___
2.2 Người dùng và vai trò: ___
2.3 Môi trường vận hành: ___
2.4 Giả định: ___
2.5 Phụ thuộc vào hệ thống khác: ___

3. Yêu cầu chức năng
Mỗi yêu cầu có mã riêng, không đổi theo thời gian.
| Mã | Mô tả | Vai trò | Ưu tiên | Tiêu chí kiểm thử |
|---|---|---|---|---|
| REQ-001 | ___ | ___ | Cao / Trung bình / Thấp | ___ |

4. Yêu cầu phi chức năng
| Mã | Loại | Mô tả | Cách đo |
|---|---|---|---|
| NFR-001 | Hiệu năng / Bảo mật / Khả dụng / Khả năng mở rộng / Khác | ___ | ___ |

5. Ràng buộc
- Ràng buộc kỹ thuật: ___
- Ràng buộc pháp lý hoặc quy định: ___
- Ràng buộc thời gian và ngân sách: ___

6. Yêu cầu về giao diện
- Giao diện người dùng: ___
- Giao diện với hệ thống khác: ___

7. Ma trận truy vết
| Mã yêu cầu | Thiết kế tương ứng | Mã kiểm thử tương ứng |
|---|---|---|
| REQ-001 | ___ | ___ |

8. Phê duyệt
| Vai trò | Họ tên | Ngày | Chữ ký |
|---|---|---|---|
| Khách hàng | ___ | ___ | ___ |
| Trưởng dự án | ___ | ___ | ___ |
```

## Ví dụ điền sẵn (một yêu cầu)

```
Mã: REQ-014
Mô tả: Hệ thống phải cho phép khách hàng hoàn tiền cho đơn hàng trong vòng 7 ngày kể từ khi nhận hàng.
Vai trò: Khách hàng
Ưu tiên: Cao
Tiêu chí kiểm thử:
- Đơn hàng nhận hàng 6 ngày trước: cho phép hoàn tiền
- Đơn hàng nhận hàng 8 ngày trước: không cho phép, hiển thị thông báo lý do
- Đơn hàng chưa giao: không hiển thị nút hoàn tiền
```

## Nguyên tắc viết yêu cầu tốt

1. **Một yêu cầu, một ý.** Nếu một câu có chữ "và" nối hai hành vi, nên tách thành hai yêu cầu.
2. **Kiểm tra được.** Mỗi yêu cầu phải có cách xác định là đã đạt. Tránh các từ mơ hồ như "nhanh", "đẹp", "dễ dùng" nếu không có con số hoặc tiêu chí đi kèm.
3. **Không viết giải pháp thay cho nhu cầu.** Ghi "người dùng cần tìm lại đơn hàng cũ", không viết "phải có ô tìm kiếm màu xanh".
4. **Mã không đổi.** Khi yêu cầu bị bỏ, đánh dấu là đã bỏ, không xoá mã để tránh nhầm lẫn về sau.

## Dấu hiệu SRS khoẻ

- Mỗi yêu cầu có mã và tiêu chí kiểm thử.
- Ma trận truy vết nối được từ yêu cầu đến kiểm thử, nên không có yêu cầu nào bị bỏ sót khi kiểm thử.
- Khách hàng đã ký duyệt trước khi bước sang thiết kế.

## Lỗi thường gặp

- SRS viết quá dài, không ai đọc hết, nên lỗi không được phát hiện đến khi làm xong.
- Yêu cầu mơ hồ, mỗi bên hiểu một kiểu.
- Không có phần phi chức năng, nên hệ thống đúng chức năng nhưng quá chậm hoặc không an toàn.
- SRS được ký duyệt nhưng khi thay đổi lại không cập nhật, dẫn đến hai phiên bản song song.

## Liên kết

- Phương pháp Waterfall: [Waterfall](../index.md)
- Mô hình kiểm thử đối ứng với yêu cầu: [V-Model](../../v-model/index.md)
- Khi yêu cầu thay đổi thường xuyên, cân nhắc cách làm khác: [Agile](../../../frameworks/agile/index.md)