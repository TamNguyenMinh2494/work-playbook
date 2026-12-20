---
title: Biên bản Retrospective
type: artifact
parent: methods/scrum
domain: software-delivery
order: 2
tags: [scrum, retrospective, improvement]
status: draft
---

# Biên bản Retrospective

Biên bản Retrospective ghi lại những gì nhóm đã nhìn lại sau một sprint, và các hành động cải tiến được chọn để làm trong sprint tiếp theo. Mục tiêu là cải thiện cách làm việc, không phải tìm người có lỗi.

Scrum Master điều phối buổi họp. Toàn bộ nhóm tham gia, bao gồm Product Owner.

## Khi nào dùng

- Vào cuối mỗi sprint, sau Sprint Review và trước khi bắt đầu sprint mới.
- Khi nhóm gặp một vấn đề lặp đi lặp lại và cần thảo luận có kết quả.

## Nguyên tắc

- Tập trung vào quy trình, công cụ và cách phối hợp, không vào cá nhân.
- Giới hạn số hành động. Chọn một đến hai hành động có thể làm được trong một sprint.
- Mỗi hành động phải có người phụ trách và thời hạn.
- Đầu buổi sau phải xem lại hành động của buổi trước.

## Mẫu biên bản

```
Sprint: ___
Ngày: ___
Người điều phối: ___
Người tham gia: ___

1. Điều tốt đã diễn ra
- ___
- ___

2. Điều chưa tốt, cần cải thiện
- ___
- ___

3. Ý tưởng cải tiến
- ___
- ___

4. Hành động được chọn cho sprint tới
| Hành động | Lý do | Người phụ trách | Hạn | Kết quả đo được |
|---|---|---|---|---|
| ___ | ___ | ___ | ___ | ___ |

5. Xem lại hành động của sprint trước
| Hành động | Đã làm? | Kết quả |
|---|---|---|
| ___ | Có / Không / Một phần | ___ |
```

## Gợi ý câu hỏi để mở đầu thảo luận

- Sprint này, điều gì làm chúng ta thấy tự hào?
- Điều gì khiến công việc chậm lại hoặc bị chặn?
- Nếu được làm lại một việc trong sprint này, ta sẽ làm khác đi điều gì?
- Có điều gì nhóm đang làm mà không ai còn nhớ vì sao?

Có thể dùng kỹ thuật "5 Whys" khi một vấn đề lặp lại: hỏi "vì sao" liên tiếp để tìm nguyên nhân gốc, dừng khi tìm được điều có thể thay đổi.

## Ví dụ điền sẵn

```
Sprint: 4
Ngày: 2026-11-14
Người điều phối: Scrum Master
Người tham gia: 5 người gồm Product Owner, 3 developers, 1 tester

1. Điều tốt đã diễn ra
- Bộ test tự động bắt được lỗi tính giá trước khi lên staging

2. Điều chưa tốt, cần cải thiện
- Yêu cầu mới đến giữa sprint, không có chỗ để đưa vào
- Review code mất hai ngày vì chỉ một người có thời gian

3. Ý tưởng cải tiến
- Để sẵn một phần sprint cho việc phát sinh
- Mỗi tuần hai người cùng review, không chờ một người

4. Hành động được chọn cho sprint tới
| Hành động | Lý do | Người phụ trách | Hạn | Kết quả đo được |
|---|---|---|---|---|
| Đặt 15% sức làm việc cho yêu cầu phát sinh | Yêu cầu giữa sprint làm đổ kế hoạch | Scrum Master | Sprint 5 bắt đầu | Số yêu cầu phát sinh không kế hoạch giảm |
| Luân phiên hai người review mỗi ngày | Review bị dồn vào một người | Tech lead | Cuối tuần này | Thời gian chờ review dưới một ngày |

5. Xem lại hành động của sprint trước
| Hành động | Đã làm? | Kết quả |
|---|---|---|
| Viết thêm test cho module thanh toán | Một phần | Đã có test cho luồng chính, còn thiếu luồng hoàn tiền |
```

## Dấu hiệu biên bản có giá trị

- Hành động có người phụ trách và thời hạn cụ thể.
- Buổi sau có xem lại hành động của buổi trước.
- Có ít nhất một thay đổi nhỏ thật sự được làm, không chỉ ghi lại.

## Lỗi thường gặp

- Ghi quá nhiều hành động, không ai làm được.
- Hành động mơ hồ như "giao tiếp tốt hơn", không biết làm gì và đo ở đâu.
- Biên bản được viết xong rồi bỏ vào ngăn kéo, không ai đọc lại.
- Buổi họp biến thành nơi quy lỗi cá nhân.

## Liên kết

- Quy trình sprint và các sự kiện: [Scrum](../index.md)
- Tiêu chí hoàn thành chung: [Definition of Done](../../../frameworks/agile/artifacts/definition-of-done.md)