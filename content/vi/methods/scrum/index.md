---
title: Scrum
type: method
family: agile
domain: software-delivery
period: 1990s
order: 8
tags: [agile, scrum, sprint, roles, events]
---

# Scrum

## Bối cảnh ra đời

Scrum được Ken Schwaber và Jeff Sutherland phát triển vào đầu những năm 1990, và được trình bày chính thức lần đầu năm 1995 tại hội nghị OOPSLA.Nó xuất phát từ quan sát rằng các quy trình được định nghĩa sẵn (defined process) thường không đủ để xử lý việc phát triển phần mềm, vốn có nhiều bất định. Scrum thay vào đó dựa trên kiểm soát thực nghiệm (empiricism): làm, kiểm tra, rồi điều chỉnh.

## Nỗi đau cần giải quyết

Nhóm có nhiều ý tưởng nhưng không có thứ tự ưu tiên rõ ràng. Thay đổi giữa chừng không có chỗ để đưa vào. Và không có thời điểm định kỳ nào để nhóm nhìn lại cách mình làm việc.

## Nguyên lý cốt lõi

Scrum gồm ba vai trò, năm sự kiện và ba artifact.

**Vai trò.** Product Owner quyết định thứ tự ưu tiên của việc cần làm. Scrum Master giúp nhóm áp dụng Scrum đúng và gỡ các trở ngại. Developers là những người thực hiện công việc, không chỉ là lập trình viên.

**Sự kiện.** Sprint là khung thời gian cố định (thường 1 đến 4 tuần) trong đó nhóm tạo ra một phần tăng trưởng (increment) có thể dùng được. Sprint Planning chọn việc cho sprint. Daily Scrum là cuộc họp ngắn mỗi ngày để đồng bộ tiến độ. Sprint Review cho khách hàng xem kết quả. Sprint Retrospective là lúc nhóm nhìn lại cách làm việc và chọn cải tiến.

**Artifact.** Product Backlog là danh sách việc được sắp xếp theo ưu tiên. Sprint Backlog là những việc được chọn cho sprint hiện tại. Increment là tổng các phần đã hoàn thành đúng Definition of Done.

## Artifact đi kèm

- Product Backlog, đặc biệt là các mục được viết rõ tiêu chí chấp nhận
- Sprint Backlog và bảng theo dõi tiến độ trong sprint
- Definition of Done
- Biên bản Retrospective với ít nhất một cải tiến được chọn

## Khi nào nên dùng

- Sản phẩm có thể chia thành các phần nhỏ, và có người đại diện cho khách hàng đủ quyền quyết định ưu tiên.
- Nhóm có thể làm việc cùng nhau mỗi ngày.
- Cần một nhịp làm việc đều đặn để người mới dễ theo dõi.

## Khi nào không nên dùng

- Công việc chủ yếu là hỗ trợ và xử lý sự cố liên tục, không chia được thành sprint.
- Không có Product Owner thực sự, và các quyết định ưu tiên bị giữ lại ở cấp cao hơn mà không ai chịu trách nhiệm.
- Nhóm coi Scrum là danh sách các nghi thức phải làm, không phải công cụ để học và cải tiến.

## Ví dụ trong dự án thật

Một nhóm nhỏ làm công cụ nội bộ cho bộ phận bán hàng. Product Owner là trưởng phòng bán hàng, người ưu tiên các tính năng theo doanh thu. Sprint 2 tuần có mục tiêu "báo cáo doanh số theo khu vực". Trong Daily Scrum, một lập trình viên báo bị chặn vì API cũ chưa có dữ liệu. Scrum Master đưa vấn đề này lên và nhóm điều chỉnh Sprint Backlog ngay trong ngày. Sang Retrospective, nhóm quyết định viết sẵn dữ liệu mẫu cho các bài kiểm thử, để sprint sau bớt phụ thuộc vào hệ thống cũ.

## Giới hạn và mốc tiếp theo

Scrum dễ bị làm máy móc, và khi nhóm chỉ làm theo nghi thức, việc cải tiến thực sự không xảy ra. Ngoài ra, Scrum không phù hợp với công việc có nhịp không đều, nơi người ta chuyển sang [Kanban](../kanban/index.md). Về mặt kỹ thuật, Scrum không tự quy định cách viết code, nên nhóm thường kết hợp với [XP](../xp/index.md).

---

**Tham khảo:** Schwaber & Sutherland, *The Scrum Guide* (bản 2020), CC BY-SA 4.0.

- Tiêu chí hoàn thành chung: [Definition of Done](../../frameworks/agile/artifacts/definition-of-done.md)