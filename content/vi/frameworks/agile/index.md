---
title: Agile
type: framework
family: agile
domain: software-delivery
period: 2001
order: 0
tags: [agile, manifesto, overview]
---

# Agile

Agile không phải một quy trình cụ thể, mà là một nhóm giá trị và nguyên tắc về cách làm phần mềm. Các method như Scrum, XP hay Kanban đều là cách hiện thực hoá những giá trị này, với mức độ quy định khác nhau.

## Bối cảnh ra đời

Đến đầu những năm 2000, nhiều nhóm đã thử các mô hình lặp như Iterative, RAD hay Prototyping, nhưng phần lớn vẫn bị kéo về cách làm tài liệu nặng và kế hoạch cứng. Năm 2001, một nhóm người làm phần mềm tập hợp lại và công bố Tuyên ngôn Agile, đúc kết những gì họ thấy hiệu quả trong thực tế.

## Nỗi đau cần giải quyết

Khách hàng không biết rõ mình cần gì cho đến khi thấy sản phẩm. Kế hoạch dài hạn trở nên lỗi thời trước khi được thực hiện. Và đội phát triển thường bận viết tài liệu hơn là làm phần mềm chạy được.

## Nguyên lý cốt lõi

Tuyên ngôn nêu bốn cặp giá trị, trong đó phần bên trái được ưu tiên hơn (không có nghĩa phần bên phải không quan trọng):
- Con người và tương tác quan trọng hơn quy trình và công cụ.
- Phần mềm chạy được quan trọng hơn tài liệu đầy đủ.
- Hợp tác với khách hàng quan trọng hơn đàm phán hợp đồng.
- Phản ứng với thay đổi quan trọng hơn bám theo kế hoạch.

Từ đó, các nhóm Agile thường có vài đặc điểm chung: làm theo vòng ngắn, đưa sản phẩm chạy được cho người dùng xem sớm, và điều chỉnh hướng đi theo phản hồi.

## Artifact đi kèm

Agile không quy định artifact cố định. Các nhóm thường dùng:
- Danh sách việc cần làm (backlog), được sắp xếp theo mức ưu tiên
- Tiêu chí hoàn thành chung của nhóm (Definition of Done)
- Bản chạy được ở cuối mỗi vòng
- Ghi chú ngắn về quyết định và lý do

## Khi nào nên dùng

- Yêu cầu thay đổi thường xuyên hoặc khó xác định từ đầu.
- Sản phẩm có thể phát hành từng phần và nhận phản hồi từ người dùng thật.
- Nhóm đủ gần nhau, trao đổi trực tiếp được.

## Khi nào không nên dùng

- Phạm vi và yêu cầu đã cố định theo hợp đồng, và thay đổi bị kiểm soát chặt.
- Nhóm không có khả năng hoặc không được phép hợp tác thường xuyên với khách hàng.
- Môi trường yêu cầu đầy đủ tài liệu để tuân thủ quy định, trừ khi tài liệu đó vẫn có thể được duy trì theo vòng lặp.

## Ví dụ trong dự án thật

Một nhóm làm ứng dụng đặt hàng cho chuỗi quán cà phê. Thay vì chốt toàn bộ đặc tả, họ bắt đầu bằng một luồng đặt món đơn giản, cho nhân viên quầy dùng thử hai tuần. Phản hồi đưa ra yêu cầu mới về ghi chú món, và nhóm đưa vào vòng sau thay vì phải sửa lại đặc tả đã ký.

## Giới hạn và mốc tiếp theo

Agile dễ bị hiểu sai thành "không cần kế hoạch" hoặc "không cần tài liệu", trong khi tinh thần của nó là chọn tài liệu và kế hoạch đủ dùng. Nhóm mới thường cần một khung cụ thể để bắt đầu, nên các method như [Scrum](../../methods/scrum/index.md) và [XP](../../methods/xp/index.md) ra đời để cung cấp cấu trúc đó. Nhóm chuyển sang vòng lặp liên tục theo luồng công việc có thể xem [Kanban](../../methods/kanban/index.md).

---

**Tham khảo:** Manifesto for Agile Software Development (2001); IPA / ITSS Việt Nam, *FE Textbook Vol.2 – IT Strategy & Management*, Chương 4, mục 2-1-2.