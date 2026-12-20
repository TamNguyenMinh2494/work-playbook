---
title: Lean
type: method
family: flow
domain: software-delivery
period: 2000s
order: 10
tags: [lean, waste, value-stream, flow]
---

# Lean

## Bối cảnh ra đời

Lean bắt nguồn từ Hệ thống Sản xuất Toyota (TPS), được phát triển sau Thế chiến II. Năm 1990, James Womack, Daniel Jones và Daniel Roos xuất bản *The Machine That Changed the World*, đưa tư duy này đến các doanh nghiệp phương Tây. Năm 1996, Womack và Jones tiếp tục hệ thống hoá các nguyên tắc trong *Lean Thinking*.

Trong phát triển phần mềm, Mary và Tom Poppendieck đưa các nguyên tắc này vào từ năm 2003, qua cuốn *Lean Software Development*. Mốc 2003 là năm được dùng để sắp thứ tự trong repo, còn nguồn gốc từ sản xuất được ghi ở đây để người đọc thấy rõ mạch phát triển.

## Nỗi đau cần giải quyết

Nhiều công việc phần mềm tốn thời gian nhưng không tạo ra giá trị cho người dùng: tài liệu không ai đọc, tính năng không ai dùng, chờ phê duyệt không cần thiết, và việc làm lại do hiểu sai yêu cầu. Những lãng phí này thường không ai thấy vì chúng được coi là chuyện bình thường.

## Nguyên lý cốt lõi

Lean bắt đầu bằng việc xác định giá trị từ góc nhìn khách hàng, rồi loại bỏ những gì không góp phần tạo ra giá trị đó. Các nguyên tắc chính trong phát triển phần mềm gồm:

- **Loại bỏ lãng phí**: nhận diện các dạng lãng phí như việc làm dở dang, làm thừa tính năng, chờ đợi, và làm lại do lỗi.
- **Khuếch đại việc học**: ưu tiên các thí nghiệm nhỏ để học nhanh, thay vì cam kết lớn từ đầu.
- **Quyết định muộn nhất có thể**: giữ các lựa chọn mở cho đến khi có đủ thông tin, nhưng không trì hoãn đến mức làm chậm việc.
- **Giao hàng nhanh**: rút ngắn chu kỳ từ ý tưởng đến người dùng để phản hồi đến sớm hơn.
- **Tôn trọng con người**: để những người làm việc trực tiếp tham gia vào cải tiến quy trình.
- **Xây dựng chất lượng ngay từ đầu**: phát hiện lỗi tại nguồn thay vì kiểm tra cuối cùng.

## Artifact đi kèm

- Bản đồ dòng giá trị (value stream map) cho thấy công việc đi qua những bước nào, và mỗi bước mất bao lâu
- Danh sách các dạng lãng phí được nhận diện trong nhóm
- Thí nghiệm nhỏ với giả thuyết và tiêu chí đánh giá rõ ràng
- Số liệu thời gian chờ giữa các bước

## Khi nào nên dùng

- Nhóm muốn rút ngắn thời gian từ ý tưởng đến người dùng.
- Có nhiều bước phê duyệt hoặc bàn giao, và thời gian chờ chiếm phần lớn chu kỳ.
- Tổ chức muốn có một lăng kính chung để đánh giá mọi phương pháp, không chỉ một phương pháp cụ thể.

## Khi nào không nên dùng

- Dùng như một danh sách các công cụ để áp dụng máy móc. Lean là tư duy đánh giá giá trị, không phải thủ tục.
- Đo lường lãng phí bằng các chỉ số dễ đo nhưng sai lệch, như số dòng code hoặc số giờ làm việc, khiến nhóm làm để đạt chỉ số.
- Tổ chức chưa sẵn sàng để nhân viên tham gia thay đổi quy trình.

## Ví dụ trong dự án thật

Một nhóm làm tính năng mới cho ứng dụng đặt hàng nhận ra rằng mỗi thay đổi giao diện phải chờ ba bước phê duyệt, mỗi bước mất khoảng một tuần. Bản đồ dòng giá trị cho thấy thời gian thực làm việc chỉ chiếm chưa đến một phần năm chu kỳ. Nhóm giữ lại bước phê duyệt quan trọng nhất, bỏ hai bước còn lại, và thay bằng một lần review ngắn mỗi ngày.

## Giới hạn và mốc tiếp theo

Lean cho biết nên nhìn vào đâu, nhưng không chỉ rõ làm thế nào. Vì vậy Lean thường đi cùng các phương pháp cụ thể như [Kanban](../kanban/index.md) để quản lý luồng, và [DevOps](../devops/index.md) để rút ngắn chu kỳ triển khai. Nguyên tắc này cũng là nền tảng cho cách đo lường trong nhóm [Agile](../../frameworks/agile/index.md).

---

**Tham khảo:** James P. Womack, Daniel T. Jones & Daniel Roos, *The Machine That Changed the World* (1990); James P. Womack & Daniel T. Jones, *Lean Thinking* (1996); Mary & Tom Poppendieck, *Lean Software Development* (2003).