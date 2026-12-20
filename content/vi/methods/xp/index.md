---
title: XP (Extreme Programming)
type: method
family: agile
domain: software-delivery
period: 1990s
order: 9
tags: [agile, xp, tdd, pair-programming, refactoring, engineering-practices]
---

# XP (Extreme Programming)

## Bối cảnh ra đời

XP được Kent Beck và các cộng sự phát triển vào cuối những năm 1990, trong một dự án có yêu cầu thay đổi liên tục. Khác với Scrum, vốn tập trung vào cách tổ chức công việc, XP tập trung vào cách viết code và kiểm thử hằng ngày, vì đó là nơi nhóm kiểm soát được thay đổi nhiều nhất.

## Nỗi đau cần giải quyết

Code càng lâu càng khó sửa khi yêu cầu thay đổi. Lỗi chỉ được phát hiện khi tích hợp cuối cùng. Và thiết kế thường quá phức tạp cho những yêu cầu chưa xảy ra.

## Nguyên lý cốt lõi

XP là một tập các thực hành kỹ thuật làm việc cùng nhau. Sách FE mô tả bốn thực hành chính:

- **Test-driven development (TDD)**: viết test trước, sau đó viết code để test chạy qua. Test trước giúp làm rõ yêu cầu và giữ thiết kế đơn giản.
- **Pair programming**: hai người cùng làm một việc trên một máy. Một người viết, người kia kiểm tra và góp ý, rồi đổi vai. Việc review được thực hiện liên tục, không đợi đến cuối.
- **Refactoring**: cải thiện cấu trúc code mà không làm thay đổi hành vi bên ngoài. Đây là việc làm thường xuyên, không chờ đến khi code đã rối.
- **Thiết kế đơn giản và phản hồi liên tục**: chỉ làm đúng những gì yêu cầu hiện tại cần, và thường xuyên tích hợp để phát hiện vấn đề sớm.

Điểm chung của bốn thực hành là sự phản hồi nhanh: test cho biết code đúng hay sai trong vài giây, pair cho biết ngay khi có vấn đề, và refactoring giữ code dễ đọc để thay đổi tiếp theo không bị chậm lại.

## Artifact đi kèm

- Bộ test tự động, được chạy thường xuyên
- Lịch sử commit nhỏ, tích hợp liên tục
- Danh sách câu chuyện (user story) và tiêu chí nghiệm thu cho từng câu chuyện
- Quy ước đặt tên và cấu trúc code được cả nhóm thống nhất

## Khi nào nên dùng

- Yêu cầu thay đổi thường xuyên và hệ thống cần được giữ dễ sửa.
- Đội có ít nhất vài người có thể làm pair và sẵn sàng chia sẻ code với nhau.
- Có thể xây dựng bộ test tự động có ý nghĩa ngay từ đầu.

## Khi nào không nên dùng

- Đội không có kinh nghiệm viết test, và không có thời gian để học. TDD làm không đúng cách sẽ tốn thời gian mà không mang lại lợi ích.
- Hệ thống có logic nghiệp vụ khó kiểm thử tự động, như một số giao diện đồ hoạ phức tạp hoặc hệ thống phụ thuộc phần cứng.
- Không có văn hoá review và chia sẻ, khiến pair programming trở thành hình thức.

## Ví dụ trong dự án thật

Một bot giao dịch đang phát triển thêm module quản lý rủi ro. Theo TDD, lập trình viên viết trước test "không mở lệnh mới khi lỗ trong ngày vượt ngưỡng". Test thất bại, rồi code được viết để test pass. Khi thêm quy tắc mới, nhóm refactor hàm tính rủi ro để tách logic đọc dữ liệu khỏi logic quyết định. Bộ test cũ đảm bảo hành vi không thay đổi trong lúc tái cấu trúc.

## Giới hạn và mốc tiếp theo

XP đòi hỏi kỷ luật kỹ thuật cao và nhiều thời gian đầu tư ban đầu. Nó không quy định cách tổ chức công việc theo thời gian, nên thường được kết hợp với [Scrum](../scrum/index.md). Với nhóm làm việc theo luồng liên tục và không có sprint, các thực hành này vẫn áp dụng được trong [Kanban](../kanban/index.md).

---

**Tham khảo:** IPA / ITSS Việt Nam, *FE Textbook Vol.2 – IT Strategy & Management*, Chương 4, mục 2-1-2 (XP và các thực hành liên quan).

- Tiêu chí hoàn thành chung: [Definition of Done](../../frameworks/agile/artifacts/definition-of-done.md)