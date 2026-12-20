---
title: Bảng Kanban và chính sách cột
type: artifact
parent: methods/kanban
domain: software-delivery
order: 1
tags: [kanban, board, wip-limit, flow]
status: draft
---

# Bảng Kanban và chính sách cột

Bảng Kanban là nơi hiển thị toàn bộ công việc của nhóm theo trạng thái. Mỗi cột là một bước trong luồng. Mỗi cột có giới hạn số thẻ tối đa (WIP limit) và một chính sách, tức là điều kiện để một thẻ được vào hoặc ra khỏi cột đó.

Bảng chỉ có giá trị khi được cập nhật. Nếu bảng không khớp với thực tế, nó sẽ gây hiểu nhầm nhiều hơn là giúp ích.

## Khi nào dùng

- Khi nhóm bắt đầu áp dụng Kanban, để thấy công việc đang nằm ở đâu.
- Khi công việc bị tồn đọng ở một bước và nhóm cần biết vì sao.
- Khi nhóm thay đổi luồng, ví dụ thêm bước review, để cập nhật cột và chính sách tương ứng.

## Mẫu cấu trúc bảng

```
| Cần làm | Đang làm | Chờ review | Kiểm thử | Xong |
|---------|----------|------------|----------|------|
| Giới hạn: không | Giới hạn: 3 | Giới hạn: 2 | Giới hạn: 2 | Không giới hạn |
```

Điều chỉnh tên cột và số giới hạn theo luồng thực tế của nhóm. Số ít cột thì dễ theo dõi hơn.

## Mẫu chính sách cho từng cột

Mỗi cột cần một đoạn ngắn trả lời hai câu hỏi: một thẻ vào cột này khi nào, và ra khỏi cột này khi nào.

```
Cột: ___
Giới hạn số thẻ: ___
Vào cột khi: ___
Ra khỏi cột khi: ___
Người chịu trách nhiệm kéo thẻ: ___
Thời gian chờ tối đa mong muốn: ___
```

## Ví dụ điền sẵn

```
Cột: Chờ review
Giới hạn số thẻ: 2
Vào cột khi: Developer đã tạo pull request và test cục bộ đã chạy qua
Ra khỏi cột khi: Có ít nhất một người review và đã approve, hoặc đã có yêu cầu sửa được xử lý
Người chịu trách nhiệm kéo thẻ: Người review đầu tiên rảnh trong ngày
Thời gian chờ tối đa mong muốn: Dưới một ngày làm việc
```

## Cách đọc bảng

- **Cột đầy và thẻ không di chuyển**: có nút thắt ở cột tiếp theo. Tìm xem cột đó đang bị chặn bởi điều gì.
- **Cột trống nhưng có thẻ ở cột trước**: công việc đang bị kẹt chờ ai đó hoặc điều gì đó bên ngoài nhóm.
- **Thẻ nằm lâu trong một cột**: đo thời gian chờ. Nếu thời gian đó dài bất thường, đó là dấu hiệu cần cải thiện chính sách hoặc giới hạn.
- **Nhiều thẻ ở cột Xong nhưng không ai xem lại**: nhóm không đo lường luồng, nên không học được gì.

## Biểu đồ luồng tích luỹ

Ngoài bảng, nên xem biểu đồ luồng tích luỹ (cumulative flow diagram) định kỳ, ví dụ mỗi tuần. Mỗi lớp màu là một cột. Nếu một dải màu dày lên theo thời gian, cột đó đang tích tụ việc. Đây là dấu hiệu sớm của nút thắt, thường dễ thấy trước khi người ta cảm nhận được.

## Dấu hiệu bảng khoẻ

- Mọi người đều cập nhật bảng khi có thay đổi, không phải đến cuối tuần.
- Giới hạn WIP được tôn trọng. Khi một cột đầy, nhóm dừng việc mới và giúp cột đó thông ra trước.
- Chính sách cột được viết ra và được xem lại khi nhóm thấy không còn hợp.

## Lỗi thường gặp

- Giới hạn WIP đặt quá cao, nên không bao giờ thực sự có tác dụng.
- Bảng chỉ có cột "Đang làm" và "Xong", không thấy được việc đang chờ ở đâu.
- Có thẻ không rõ ai đang làm, nên không ai chịu trách nhiệm kéo nó đi.
- Chính sách không được viết ra, mỗi người hiểu một cách, nên thẻ bị kéo tuỳ tiện.

## Liên kết

- Phương pháp Kanban: [Kanban](../index.md)
- Tiêu chí để một thẻ được coi là xong: [Definition of Done](../../../frameworks/agile/artifacts/definition-of-done.md)