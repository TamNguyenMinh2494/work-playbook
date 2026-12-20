---
title: Spiral
type: method
family: iterative-risk
domain: software-delivery
period: 1980s
order: 4
tags: [sdlc, iterative, risk-driven, large-systems]
---

# Spiral

## Bối cảnh ra đời

Với các hệ thống lớn, việc làm theo một đường thẳng (Waterfall) hoặc chỉ thử nghiệm bằng bản mẫu (Prototyping) đều chưa đủ. Spiral được đề xuất để kết hợp hai điều: làm rõ yêu cầu theo kiểu thử nghiệm, và kiểm soát rủi ro theo từng vòng.

## Nỗi đau cần giải quyết

Các dự án lớn thường gặp rủi ro về kỹ thuật, nhân sự và yêu cầu, và chúng chỉ bộc lộ khi đã đi quá xa. Nếu chia hệ thống thành nhiều phần độc lập mà không có cơ chế đánh giá rủi ro, nhóm sẽ phát hiện vấn đề quá muộn.

## Nguyên lý cốt lõi

Hệ thống được chia thành các phần độc lập, và mỗi phần được phát triển qua một chu kỳ gồm thiết kế, phát triển và kiểm thử. Mỗi vòng xoắn đi qua bốn bước:
1. Xác định mục tiêu, các phương án và ràng buộc.
2. Đánh giá rủi ro, và thử nghiệm để giảm rủi ro lớn nhất.
3. Phát triển và kiểm thử phần đang làm ở mức phù hợp.
4. Đánh giá kết quả với khách hàng và lên kế hoạch cho vòng tiếp theo.

Spiral kết hợp Waterfall (cho từng vòng có trình tự rõ) với Prototyping (cho việc thử nghiệm rủi ro).

## Artifact đi kèm

- Bảng rủi ro được cập nhật sau mỗi vòng
- Tài liệu mục tiêu và ràng buộc của từng vòng
- Bản mẫu hoặc bản thử nghiệm cho phần có rủi ro cao
- Biên bản đánh giá của khách hàng sau mỗi vòng

## Khi nào nên dùng

- Hệ thống lớn, có nhiều rủi ro kỹ thuật hoặc yêu cầu chưa rõ.
- Nhân sự hạn chế nhưng hệ thống cần được chia thành các phần đủ độc lập để làm dần.

## Khi nào không nên dùng

- Dự án nhỏ. Chi phí đánh giá rủi ro sau mỗi vòng sẽ lớn hơn lợi ích.
- Đội không có người đủ kinh nghiệm để nhận diện và đánh giá rủi ro, vì khi đó vòng xoắn chỉ là hình thức.

## Ví dụ trong dự án thật

Một hệ thống quản lý kho cho chuỗi bán lẻ, gồm nhiều mô-đun: nhập hàng, tồn kho, đồng bộ với cửa hàng. Vòng đầu tiên, nhóm thử nghiệm kết nối với hệ thống thanh toán cũ, vì đó là rủi ro lớn nhất. Nếu kết nối không khả thi, nhóm đổi hướng trước khi đầu tư vào các mô-đun còn lại.

## Giới hạn và mốc tiếp theo

Spiral đòi hỏi kỹ năng quản lý rủi ro và chi phí quản lý cao, nên thường chỉ phù hợp với các dự án lớn. Nhiều nhóm sau này chuyển sang [Iterative](../iterative/index.md) với cách chia vòng đơn giản hơn, và [Agile](../../frameworks/agile/index.md) với vòng ngắn hơn và ít tài liệu.

---

**Tham khảo:** IPA / ITSS Việt Nam, *FE Textbook Vol.2 – IT Strategy & Management*, Chương 4, mục 2-1-1(3).