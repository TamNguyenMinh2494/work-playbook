---
title: Product Backlog
type: artifact
parent: methods/scrum
domain: software-delivery
order: 1
tags: [scrum, backlog, prioritization]
status: draft
---

# Product Backlog

Product Backlog là danh sách việc cần làm của sản phẩm, sắp xếp theo thứ tự ưu tiên. Mục ở đầu danh sách được làm trước và được viết chi tiết nhất. Mục ở cuối còn mơ hồ và có thể thay đổi nhiều.

Product Owner chịu trách nhiệm cho backlog. Developers có thể đề xuất mục mới và ước lượng công sức.

## Khi nào dùng

- Ngay khi bắt đầu một sản phẩm Scrum, để gom mọi ý tưởng vào một chỗ.
- Trước mỗi Sprint Planning, để chọn việc cho sprint tiếp theo.
- Khi có yêu cầu mới, để so sánh với những việc đang có trước khi đưa vào.

## Cấu trúc một mục backlog

Mỗi mục nên có đủ các trường sau:

| Trường | Ý nghĩa | Ghi chú |
|---|---|---|
| ID | Mã định danh, không đổi | Ví dụ PB-012 |
| Tiêu đề | Mô tả ngắn một việc cụ thể | Nên viết bằng động từ, ví dụ "Cho khách chọn giờ đặt" |
| Câu chuyện người dùng | Ai cần gì và vì sao | Theo mẫu: "Với vai trò [ai], tôi muốn [làm gì], để [đạt được gì]" |
| Tiêu chí chấp nhận | Điều kiện để mục được coi là đúng | Ba đến năm dòng, kiểm tra được bằng quan sát |
| Ước lượng | Công sức tương đối | Dùng đơn vị tương đối như điểm câu chuyện, không dùng giờ |
| Ưu tiên | Thứ tự trong danh sách | Chỉ có một thứ tự, không có hai mục cùng ưu tiên 1 |
| Trạng thái | Chưa làm, đang làm, đã xong | Cập nhật khi thay đổi |

## Mẫu

```
ID: PB-___
Tiêu đề: ___

Câu chuyện người dùng:
Với vai trò ___, tôi muốn ___, để ___.

Tiêu chí chấp nhận:
- [ ] ___
- [ ] ___
- [ ] ___

Ước lượng: ___ điểm
Ưu tiên: ___
Trạng thái: Chưa làm / Đang làm / Đã xong
Ghi chú: ___
```

## Quy tắc sắp xếp

1. Mục ưu tiên cao nhất phải đủ rõ để làm ngay trong sprint tới.
2. Mục ở khoảng giữa cần được làm rõ trước khi vào sprint.
3. Mục ở cuối có thể để mơ hồ, nhưng phải được xem lại định kỳ.
4. Không để mục nào "không ai biết là gì" quá hai sprint. Nếu vậy, hoặc làm rõ, hoặc xoá.

## Ví dụ điền sẵn

```
ID: PB-012
Tiêu đề: Cho khách chọn giờ đặt bàn

Câu chuyện người dùng:
Với vai trò khách hàng, tôi muốn xem các giờ còn trống trong ngày, để chọn giờ phù hợp với lịch của mình.

Tiêu chí chấp nhận:
- [ ] Hiển thị các khung giờ từ 10:00 đến 21:00, mỗi khung 30 phút
- [ ] Khung giờ đã kín hiển thị mờ và không chọn được
- [ ] Chọn một khung giờ rồi chuyển sang bước nhập thông tin liên hệ

Ước lượng: 5 điểm
Ưu tiên: 3
Trạng thái: Chưa làm
Ghi chú: Chủ quán muốn thấy số bàn trống theo tầng, đưa vào mục PB-018.
```

## Dấu hiệu backlog khoẻ

- Phần đầu backlog có mục đủ chi tiết để bắt đầu làm ngay.
- Mỗi mục có tiêu chí chấp nhận, không chỉ có tiêu đề.
- Thứ tự thay đổi khi có thông tin mới, và người đọc hiểu vì sao.
- Các mục cũ không bị bỏ quên, được xem lại hoặc xoá.

## Lỗi thường gặp

- Backlog là một danh sách dài các ý tưởng, không ai chịu trách nhiệm sắp xếp.
- Mục viết như công việc kỹ thuật ("refactor module X") nhưng không nói người dùng được lợi gì. Nếu công việc kỹ thuật cần thiết, ghi rõ nó phục vụ mục tiêu nào.
- Tiêu chí chấp nhận viết mơ hồ, ví dụ "giao diện đẹp", không kiểm tra được.
- Mục ưu tiên cao nhưng không được làm rõ, nên sprint bị kéo dài.

## Liên kết

- Quy trình sử dụng backlog trong sprint: [Scrum](../index.md)
- Tiêu chí hoàn thành chung: [Definition of Done](../../../frameworks/agile/artifacts/definition-of-done.md)