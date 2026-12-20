---
title: V-Model
type: method
family: sequential
domain: software-delivery
period: 1980s
order: 2
tags: [sdlc, sequential, testing]
---

# V-Model

## Bối cảnh ra đời

V-Model là cách trình bày lại Waterfall, nhấn mạnh rằng mỗi giai đoạn thiết kế có một giai đoạn kiểm thử đối ứng. Trong thực tế, mô hình này được dùng phổ biến trong các dự án có yêu cầu kiểm thử nghiêm ngặt.

## Nỗi đau cần giải quyết

Với Waterfall thuần, kiểm thử thường được lên kế hoạch muộn, và chỉ bắt đầu sau khi viết xong code. Người làm khó biết mỗi tầng thiết kế sẽ được kiểm tra bằng cách nào.

## Nguyên lý cốt lõi

- Nhánh bên trái đi xuống là các giai đoạn đặc tả và thiết kế, từ yêu cầu đến thiết kế chi tiết.
- Nhánh bên phải đi lên là kiểm thử, từ kiểm thử module đến kiểm thử hệ thống và nghiệm thu.
- Mỗi tầng bên trái có một tầng bên phải tương ứng: yêu cầu nghiệm thu đối chiếu với kiểm thử chấp nhận, thiết kế kiến trúc đối chiếu với kiểm thử tích hợp, thiết kế chi tiết đối chiếu với kiểm thử đơn vị.
- Test case được viết ngay khi có tài liệu thiết kế tương ứng, không đợi đến cuối.

## Artifact đi kèm

- Tài liệu đặc tả ở mỗi tầng bên trái
- Test plan và test case ở mỗi tầng bên phải, viết song song với đặc tả
- Ma trận truy vết (traceability matrix) nối yêu cầu với test case

## Khi nào nên dùng

- Hệ thống cần chứng minh được rằng mọi yêu cầu đã được kiểm thử, ví dụ phần mềm y tế, tài chính, hàng không.
- Đội kiểm thử làm việc song song với đội thiết kế và cần thông tin rõ ràng từ sớm.

## Khi nào không nên dùng

- Đội nhỏ, yêu cầu thay đổi liên tục, không có nhu cầu truy vết chặt chẽ. Ma trận truy vết lúc đó chỉ tốn công.

## Ví dụ trong dự án thật

Một bot giao dịch tự động. Yêu cầu quản lý rủi ro (ví dụ mức lỗ tối đa mỗi ngày) được ánh xạ thành test case đơn vị cho module tính rủi ro, test tích hợp cho luồng từ tín hiệu đến lệnh, và test hệ thống bằng backtest trên dữ liệu lịch sử. Mỗi quy tắc đều truy vết được đến một bài test cụ thể.

## Giới hạn và mốc tiếp theo

V-Model vẫn là mô hình tuần tự. Nó giúp kiểm thử có kế hoạch rõ hơn, nhưng không giải quyết được việc yêu cầu thay đổi. Vì vậy các mô hình lặp như [Iterative](../iterative/index.md) và [Agile](../../frameworks/agile/index.md) xuất hiện, với kiểm thử được đưa vào mỗi vòng ngay từ đầu.

---

**Tham khảo:** IPA / ITSS Việt Nam, *FE Textbook Vol.2 – IT Strategy & Management*, Chương 4, mục 2-1-1(1), Hình 4-6.