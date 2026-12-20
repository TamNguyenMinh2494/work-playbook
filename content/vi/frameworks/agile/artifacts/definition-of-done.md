---
title: Definition of Done
type: artifact
parent: frameworks/agile
domain: software-delivery
order: 1
tags: [agile, scrum, quality, done]
status: draft
---

# Definition of Done

Definition of Done (DoD) là danh sách các điều kiện chung mà một việc phải đáp ứng để được coi là hoàn thành. DoD được cả nhóm thống nhất và áp dụng cho mọi việc, không thay đổi theo từng mục.

DoD khác với tiêu chí chấp nhận. Tiêu chí chấp nhận nói một tính năng cụ thể làm được gì. DoD nói một việc, bất kể là tính năng nào, phải đạt những gì để được coi là xong.

## Khi nào dùng

- Khi nhóm mới bắt đầu, để thống nhất "xong" nghĩa là gì.
- Khi có tranh cãi về việc đã xong hay chưa, ví dụ code đã viết nhưng chưa test.
- Sau mỗi retrospective, nếu nhóm thấy một điều kiện cần bổ sung hoặc bỏ đi.

## Mẫu

Nhóm điền danh sách của mình. Dưới đây là điểm khởi đầu, nên điều chỉnh theo bối cảnh.

```
Một việc được coi là hoàn thành khi:

Mã nguồn
- [ ] Đã được review bởi ít nhất một người khác
- [ ] Đã merge vào nhánh chính
- [ ] Không có cảnh báo mới từ công cụ kiểm tra code

Kiểm thử
- [ ] Có test tự động cho logic mới
- [ ] Các test hiện có vẫn chạy qua
- [ ] Đã kiểm thử thủ công các luồng chính trên môi trường thử nghiệm

Chất lượng
- [ ] Không có lỗi nghiêm trọng còn mở liên quan đến việc này
- [ ] Đáp ứng tiêu chí chấp nhận của mục backlog

Tài liệu
- [ ] Cập nhật tài liệu liên quan nếu có thay đổi hành vi
- [ ] Ghi chú quyết định kỹ thuật quan trọng (nếu có)

Triển khai
- [ ] Chạy được trên môi trường thử nghiệm
- [ ] Có cách hoàn tác (rollback) nếu cần
```

## Cách dùng

1. Viết DoD ra một chỗ mọi người nhìn thấy, ví dụ trang đầu của bảng công việc.
2. Trong Sprint Review, chỉ những việc đạt đủ DoD mới được trình bày là đã xong.
3. Khi một việc không đạt đủ DoD, ghi rõ điều nào chưa đạt và đưa vào backlog hoặc sprint sau.
4. Mỗi quý hoặc sau vài sprint, xem lại DoD. Bỏ những điều kiện không ai còn kiểm tra, thêm những điều kiện mới khi có lỗi lặp lại.

## Ví dụ

Nhóm nhỏ làm ứng dụng đặt hàng. Sau vài sprint, nhóm nhận ra các tính năng được báo là xong nhưng chưa có test, và đến khi phát hành mới phát hiện lỗi. Họ thêm dòng "có test tự động cho logic mới" vào DoD. Sprint sau, một tính năng bị kéo về trạng thái chưa xong vì thiếu test, và nhóm bổ sung test trước khi báo cáo.

## Dấu hiệu DoD có tác dụng

- Mọi người nói "xong" theo cùng một nghĩa.
- Có việc bị đưa lại trạng thái chưa xong khi không đạt DoD, và không ai thấy khó chịu.
- Danh sách thay đổi theo thời gian, dựa trên những gì nhóm thực sự gặp.

## Lỗi thường gặp

- DoD quá dài, không ai đọc hết, nên không ai dùng.
- DoD quá ngắn, chỉ có "đã code xong", nên việc vẫn lỗi khi phát hành.
- DoD được viết một lần rồi không bao giờ xem lại.
- Có người chấp nhận việc chưa đạt DoD vì sợ trễ tiến độ, khiến cả nhóm mất niềm tin vào chữ "xong".

## Liên kết

- Dùng trong Scrum: [Scrum](../../../methods/scrum/index.md)
- Dùng trong Kanban, như điều kiện để một thẻ được chuyển sang cột Xong: [Kanban](../../../methods/kanban/index.md)
- Mẫu backlog đi kèm: [Product Backlog](../../../methods/scrum/artifacts/product-backlog.md)