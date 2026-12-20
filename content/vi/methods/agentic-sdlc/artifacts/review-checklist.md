---
title: Checklist review code do agent tạo
type: artifact
parent: methods/agentic-sdlc
domain: software-delivery
order: 1
tags: [agentic, review, checklist, quality]
status: draft
---

# Checklist review code do agent tạo

Checklist này chỉ giữ các mục riêng cho code do agent tạo. Các mục chung cho mọi code review nằm trong [Checklist review code](../../../workflows/code-review/artifacts/code-review-checklist.md). Khi review code do agent tạo, dùng cả hai.

Lý do cần mục riêng: agent có những cách sai khác người. Nó có thể sửa test để test pass, đi lệch khỏi đặc tả mà vẫn trông hợp lý, hoặc tự tin giải thích một quyết định sai.

## Khi nào dùng

- Khi thay đổi do agent viết hoặc sửa một phần đáng kể.
- Khi thay đổi lớn, nên đọc trực tiếp các phần nhạy cảm, không chỉ dựa vào checklist.

## Checklist riêng

**Đối chiếu với đặc tả**
- [ ] Đặc tả và tiêu chí chấp nhận đã được viết trước khi agent làm việc
- [ ] Agent không thêm tính năng ngoài đặc tả
- [ ] Các giả định agent dùng khi làm đã được ghi lại và người phụ trách đã xác nhận

**Test**
- [ ] Test không bị sửa để cho pass khi code đang sai. Nếu test có thay đổi, có lý do rõ ràng
- [ ] Test kiểm tra hành vi thật, không chỉ kiểm tra là hàm trả về giá trị nào đó
- [ ] Test do người viết hoặc người review xác nhận đúng với đặc tả, không chỉ do agent viết và kiểm tra

**Quyết định của agent**
- [ ] Các quyết định quan trọng của agent (chọn thư viện, cấu trúc dữ liệu, cách xử lý lỗi) có ghi chú lý do
- [ ] Người review hiểu và chấp nhận từng quyết định đó, không chỉ thấy code chạy được

**Phạm vi thay đổi**
- [ ] Thay đổi không lan sang phần không có trong đặc tả
- [ ] Nếu thay đổi quá lớn để đọc hết, đã yêu cầu chia nhỏ trước khi review

**Phần nhạy cảm**
- [ ] Logic liên quan đến tiền, quyết định mua bán, hoặc số liệu tài chính đã được đọc từng dòng
- [ ] Các điều kiện an toàn (ngưỡng dừng, giới hạn rủi ro) không bị agent bỏ qua hoặc nới lỏng

## Mẫu ghi nhận review

```
Thay đổi: ___
Người review: ___
Ngày: ___

Đã đọc trực tiếp: ___ (liệt kê các file hoặc hàm)
Kết quả: Đạt / Đạt có điều kiện / Không đạt
Điều cần sửa trước khi merge:
- ___

Câu hỏi gửi lại agent:
- ___
```

## Ví dụ điền sẵn

```
Thay đổi: Thêm bộ lọc tạm dừng lệnh khi có tin tức lớn cho bot giao dịch
Người review: ___
Ngày: 2026-12-10

Đã đọc trực tiếp: hàm kiểm tra ngưỡng, hàm quyết định mở lệnh, cấu hình nguồn tin
Kết quả: Đạt có điều kiện
Điều cần sửa trước khi merge:
- Khi nguồn tin không trả về dữ liệu, bộ lọc đang coi như không có sự kiện và cho phép mở lệnh. Cần đổi thành tạm dừng và ghi log.

Câu hỏi gửi lại agent:
- Vì sao chọn múi giờ UTC cho việc so sánh thời gian sự kiện? Có cần đồng bộ với giờ phiên giao dịch không?
```

## Lỗi thường gặp

- Chấp nhận test được sửa để pass mà không hỏi lý do.
- Tin rằng code đúng vì agent đã giải thích là đúng.
- Merge thay đổi lớn trong một lần, khiến người review không còn đủ sức tập trung.

## Liên kết

- Phương pháp Agentic SDLC: [Agentic SDLC](../index.md)
- Checklist chung: [Checklist review code](../../../workflows/code-review/artifacts/code-review-checklist.md)
- Quy trình review: [Review code qua pull request](../../../workflows/code-review/index.md)