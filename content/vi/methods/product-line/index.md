---
title: Software product line
type: method
family: reuse
domain: software-delivery
period: 1990s
order: 7
tags: [sdlc, reuse, product-family, core-assets]
---

# Software product line

## Bối cảnh ra đời

Nhiều công ty phần mềm làm các sản phẩm na ná nhau, ví dụ cùng một nền tảng cho nhiều khách hàng, hoặc nhiều phiên bản của cùng một ứng dụng. Nếu mỗi sản phẩm được làm riêng từ đầu, công sức bị lặp lại và chất lượng khó đồng đều. Software product line ra đời để khai thác điểm chung này một cách có hệ thống.

## Nỗi đau cần giải quyết

Mỗi sản phẩm mới làm lại những phần đã có, nên tốn thời gian và dễ mắc lỗi cũ. Khi sửa lỗi ở một nơi, bản sửa không được áp dụng đồng bộ cho các sản phẩm khác.

## Nguyên lý cốt lõi

Nhóm phân tích toàn bộ nhóm phần mềm cần phát triển, rồi tách thành hai loại: phần có thể dùng chung và phần khác biệt giữa các sản phẩm. Phần dùng chung được phát triển thành tài sản cốt lõi (core assets), dùng lại cho mọi sản phẩm trong dòng. Phần khác biệt được phát triển riêng cho từng sản phẩm, dựa trên nền tảng chung đó.

Việc này đòi hỏi đầu tư ban đầu lớn hơn để thiết kế cho khả năng tái sử dụng, nhưng tiết kiệm đáng kể khi số sản phẩm tăng.

## Artifact đi kèm

- Bản đồ tính năng (feature model) cho biết phần nào là chung, phần nào biến đổi theo sản phẩm
- Kho tài sản cốt lõi: kiến trúc, thành phần, bộ test chung
- Quy trình tạo sản phẩm từ tài sản cốt lõi
- Tài liệu hướng dẫn tuỳ biến cho từng sản phẩm

## Khi nào nên dùng

- Công ty làm nhiều sản phẩm có nhiều điểm chung rõ ràng.
- Có đủ thời gian và nguồn lực để đầu tư vào nền tảng dùng chung trước khi kiếm lại lợi nhuận.

## Khi nào không nên dùng

- Chỉ có một sản phẩm, hoặc các sản phẩm khác nhau quá nhiều để có điểm chung đáng kể.
- Yêu cầu của từng khách hàng thay đổi đến mức nền tảng chung không giữ được vai trò của nó.

## Ví dụ trong dự án thật

Một đơn vị làm phần mềm cho nhiều chuỗi cửa hàng bán lẻ. Mô-đun quản lý tồn kho, thanh toán và báo cáo là chung. Mô-đun giao diện thương hiệu, quy tắc khuyến mãi và tích hợp với hệ thống kế toán của từng chuỗi là phần khác biệt. Khi có khách hàng mới, đội chỉ cần lắp ráp và tuỳ biến phần khác biệt, không làm lại từ đầu.

## Giới hạn và mốc tiếp theo

Product line đòi hỏi quản lý cấu hình và phiên bản rất chặt chẽ. Nếu tài sản cốt lõi bị sửa mà không kiểm soát, lỗi sẽ lan sang tất cả sản phẩm. Phần tái sử dụng ở mức nhỏ hơn, như thành phần và kiến trúc, được bàn ở mục Software reuse trong [Agile](../../frameworks/agile/index.md) và các phương pháp liên quan.

---

**Tham khảo:** IPA / ITSS Việt Nam, *FE Textbook Vol.2 – IT Strategy & Management*, Chương 4, mục 2-1-3.