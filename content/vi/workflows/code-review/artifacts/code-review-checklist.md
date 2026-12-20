---
title: Checklist review code
type: artifact
parent: workflows/code-review
domain: software-delivery
order: 1
tags: [code-review, checklist, quality]
status: draft
---

# Checklist review code

Checklist này dùng cho mọi pull request. Người review đi qua từng nhóm và đánh dấu. Mục nào không áp dụng thì bỏ qua, không cần ghi.

Checklist giúp không bỏ sót điểm thường gặp. Nó không thay thế việc đọc và hiểu code.

## Checklist

**Đúng yêu cầu**
- [ ] Thay đổi làm đúng việc được mô tả trong pull request và mục backlog liên quan
- [ ] Không có tính năng hoặc hành vi nào được thêm mà không ai yêu cầu
- [ ] Các trường hợp biên đã được xử lý: giá trị rỗng, giá trị lớn nhất, giá trị âm, dữ liệu thiếu

**Kiểm thử**
- [ ] Có test cho logic mới
- [ ] Test kiểm tra đúng hành vi, không chỉ kiểm tra là code chạy được
- [ ] Các test cũ vẫn chạy qua, và không bị sửa để cho pass khi code sai

**Bảo mật và dữ liệu**
- [ ] Không có khoá API, mật khẩu, token bị ghi cứng trong code
- [ ] Đầu vào từ người dùng được kiểm tra trước khi dùng
- [ ] Dữ liệu cá nhân không bị ghi vào log hoặc gửi đi không cần thiết
- [ ] Phần liên quan đến tiền hoặc số liệu quan trọng được đọc từng dòng

**Độ rõ ràng và bảo trì**
- [ ] Tên biến, hàm và file mô tả đúng việc chúng làm
- [ ] Không có đoạn code bị comment lại mà không giải thích
- [ ] Logic phức tạp có ghi chú vì sao, không chỉ ghi làm gì

**Xử lý lỗi và vận hành**
- [ ] Lỗi được xử lý rõ ràng, không bị nuốt âm thầm
- [ ] Log đủ để điều tra khi có sự cố, nhưng không chứa thông tin nhạy cảm
- [ ] Có cách hoàn tác nếu thay đổi gây lỗi khi triển khai

**Phạm vi và phụ thuộc**
- [ ] Thay đổi không lan sang phần không liên quan
- [ ] Thư viện hoặc dịch vụ mới có lý do rõ ràng
- [ ] Không có file tạm, cấu hình cá nhân hoặc code thử nghiệm bị commit cùng

**Tài liệu**
- [ ] Nếu hành vi thay đổi, tài liệu liên quan đã được cập nhật

## Cách ghi nhận review

Mỗi nhận xét nên có một trong ba mức:

- **Phải sửa**: lỗi, rủi ro bảo mật, hoặc vi phạm yêu cầu. Không gộp nếu chưa sửa.
- **Nên cân nhắc**: cải thiện có lý do nhưng không chặn việc gộp.
- **Ghi nhận**: nhận xét để chia sẻ kiến thức, không yêu cầu thay đổi.

## Mẫu ghi nhận

```
Pull request: ___
Người review: ___
Ngày: ___

Kết quả: Đạt / Đạt có điều kiện / Không đạt

Phải sửa:
- ___

Nên cân nhắc:
- ___

Ghi nhận:
- ___
```

## Ví dụ

```
Pull request: Sửa logic tính giá khuyến mãi
Kết quả: Đạt có điều kiện

Phải sửa:
- Hàm tính giá không xử lý giá trị âm khi số lượng bị nhập sai. Thêm kiểm tra và test cho trường hợp này.

Nên cân nhắc:
- Tách quy tắc làm tròn ra hàm riêng để dễ test.

Ghi nhận:
- Cách viết test theo bảng dữ liệu rất rõ, nên dùng lại cho các quy tắc giá khác.
```

## Lỗi thường gặp khi review

- Chỉ nhận xét về cách đặt tên và định dạng, bỏ qua lỗi logic.
- Đồng ý nhanh vì người viết là người có kinh nghiệm.
- Yêu cầu sửa mà không giải thích vì sao.
- Duyệt pull request quá lớn mà không hỏi người viết chia nhỏ.

## Liên kết

- Quy trình review: [Review code qua pull request](../index.md)
- Checklist riêng cho code do agent tạo: [Checklist review code do agent tạo](../../../methods/agentic-sdlc/artifacts/review-checklist.md)