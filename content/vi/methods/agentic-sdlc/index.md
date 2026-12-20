---
title: Agentic SDLC (AI-native)
type: method
family: ai
domain: software-delivery
period: 2025
order: 13
tags: [ai, agents, spec-driven, review, dora-ai]
status: emerging
---

# Agentic SDLC (AI-native)

> **Trạng thái:** đang hình thành. Đây là hướng đang được thử nghiệm và tranh luận, chưa có một chuẩn chung. Nội dung dưới đây tổng hợp những gì đã được ghi nhận rõ ràng và ghi chú những chỗ còn là quan điểm.

## Bối cảnh ra đời

Từ khoảng 2023, AI hỗ trợ viết code (gợi ý, sinh đoạn code theo yêu cầu) trở nên phổ biến. Đến 2025, các công cụ bắt đầu chuyển sang dạng agent: thay vì chỉ gợi ý từng dòng, agent nhận một mục tiêu, tự chia thành các bước, chạy lệnh, đọc kết quả test và sửa lại. Điều này thay đổi vị trí của con người trong vòng đời phát triển.

## Nỗi đau cần giải quyết

Viết code nhanh hơn không đồng nghĩa với việc đưa phần mềm đúng và ổn định hơn. Khi lượng thay đổi tăng lên, khâu review, kiểm thử và đặc tả rõ ràng trở thành nút thắt. Báo cáo DORA 2025 của Google, dựa trên khảo sát khoảng 5.000 chuyên gia công nghệ, cho thấy AI đã được dùng rộng rãi (khoảng 90%) và liên quan đến thông lượng phát hành cao hơn, nhưng đồng thời cũng làm tăng bất ổn hệ thống. Phần lớn người dùng báo cáo năng suất tăng, nhưng khoảng 30% vẫn có ít hoặc không có niềm tin vào code AI tạo ra.

## Nguyên lý cốt lõi

Các nguyên lý thường được nhắc đến, theo cách tiếp cận đang hình thành:

- **Đặc tả là đầu vào chính.** Thay vì viết code, người làm việc viết mục tiêu, ràng buộc và tiêu chí chấp nhận đủ rõ để agent có thể kiểm tra kết quả. Đặc tả kém sẽ cho ra code sai một cách tự tin.
- **Kế hoạch trước khi làm.** Agent hoặc người lập kế hoạch các bước trước, và người duyệt kế hoạch trước khi code được viết, đặc biệt với thay đổi lớn.
- **Test là cơ chế phản hồi.** Agent đọc kết quả test và tự sửa. Vì vậy chất lượng test quyết định chất lượng kết quả, nên test cần được viết hoặc duyệt bởi con người.
- **Review theo kết quả và rủi ro.** Khi số dòng thay đổi quá nhiều để đọc hết, người review tập trung vào hành vi, các trường hợp biên, phần nhạy cảm (bảo mật, dữ liệu, tiền) và chỗ agent có dấu hiệu lệch hướng.
- **Tích hợp liên tục là điều kiện.** DORA 2025 cho thấy AI khuếch đại điểm mạnh và điểm yếu sẵn có của tổ chức. Nhóm có CI/CD, review kỷ luật và kiến trúc lỏng lẻo sẽ được lợi nhiều hơn. Nhóm có hệ thống chặt chẽ và quy trình chậm thì ít được hưởng lợi.

## Artifact đi kèm

- Đặc tả mục tiêu (spec) với tiêu chí chấp nhận và các ràng buộc không được vi phạm
- Kế hoạch các bước do agent hoặc người lập, có thể duyệt trước khi thực hiện
- Bộ test tự động, là thứ cho agent biết mình đúng hay sai
- Checklist review, nhấn mạnh phần nhạy cảm và phần dễ sai
- Ghi chú quyết định, giải thích vì sao một thay đổi được chấp nhận hoặc từ chối

## Khi nào nên dùng

- Đội đã có test tự động và CI/CD, nên kết quả của agent được kiểm chứng nhanh.
- Công việc có thể mô tả bằng mục tiêu rõ ràng và có cách kiểm tra khách quan, ví dụ chuyển đổi dữ liệu, viết thêm test, tái cấu trúc, hoặc thêm một chức năng có đặc tả.
- Người làm việc có đủ kinh nghiệm để đánh giá code, vì review vẫn là trách nhiệm của con người.

## Khi nào không nên dùng

- Không có test tự động. Agent sẽ tự báo thành công mà không có cơ sở để kiểm tra.
- Việc liên quan đến quyết định kinh doanh hoặc đạo đức, hoặc đòi hỏi bối cảnh mà đặc tả không mô tả được.
- Hệ thống nhạy cảm (tiền, dữ liệu cá nhân, an toàn) mà không có người review có chuyên môn. Agent không chịu trách nhiệm cho hậu quả.
- Người mới chưa biết đọc code. Họ có thể nhận kết quả đúng vẻ ngoài nhưng sai bản chất, và không phát hiện được.

## Ví dụ trong dự án thật

Một bot giao dịch cần thêm bộ lọc tin tức để tạm dừng vào lệnh khi có sự kiện lớn. Người làm việc viết đặc tả gồm: nguồn dữ liệu, ngưỡng kích hoạt, hành vi khi dữ liệu thiếu, và tiêu chí chấp nhận là bộ backtest không thay đổi kết quả trên giai đoạn không có sự kiện. Agent đề xuất kế hoạch ba bước. Người duyệt kế hoạch, agent viết code và test, rồi chạy backtest. Khi test đầu tiên thất bại vì xử lý múi giờ sai, agent tự sửa. Phần liên quan đến quản lý vốn và điều kiện mở lệnh được người review từng dòng trước khi merge.

## Giới hạn và mốc tiếp theo

Các con số về năng suất và chất lượng hiện nay là kết quả khảo sát, chưa phải đo lường độc lập và đầy đủ, nên cần đọc thận trọng. Các công cụ và khung làm việc thay đổi nhanh, nên nội dung này sẽ cần cập nhật thường xuyên. Về mặt phương pháp, Agentic SDLC đang kế thừa các nguyên tắc từ [TDD trong XP](../xp/index.md), [CI/CD trong DevOps](../devops/index.md), và tư duy đo lường luồng trong [Lean](../lean/index.md).

---

**Tham khảo:** DORA (Google Cloud), *State of AI-assisted Software Development 2025* (tháng 9/2025); InfoQ, bài tóm tắt báo cáo DORA 2025 (2026).