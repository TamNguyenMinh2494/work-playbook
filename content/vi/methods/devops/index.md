---
title: DevOps và CI/CD
type: method
family: operations
domain: software-delivery
period: 2009
order: 12
tags: [devops, ci-cd, automation, release, observability, dora]
---

# DevOps và CI/CD

## Bối cảnh ra đời

Đến cuối những năm 2000, nhiều tổ chức đã làm Agile trong đội phát triển, nhưng việc đưa phần mềm vào vận hành vẫn do một đội khác đảm nhận, với quy trình và mục tiêu riêng. Năm 2009, Patrick Debois và các cộng sự tổ chức hội nghị DevOpsDays đầu tiên ở Bỉ, đặt tên cho cách làm đang xuất hiện: đội phát triển (Dev) và đội vận hành (Ops) làm việc cùng nhau trên toàn bộ vòng đời. Thuật ngữ CI/CD (tích hợp liên tục và giao hàng/triển khai liên tục) phát triển song song để hiện thực hoá ý tưởng này.

## Nỗi đau cần giải quyết

Phát triển xong nhưng phát hành mất vài tháng, vì phải chờ đội vận hành, cấu hình máy chủ bằng tay, và chạy kiểm thử thủ công trước khi đưa lên. Hai đội có mục tiêu xung đột: đội phát triển muốn thay đổi nhanh, đội vận hành muốn hệ thống ổn định. Khi có sự cố, không ai có đủ thông tin để xử lý nhanh.

## Nguyên lý cốt lõi

DevOps không phải một công cụ, mà là cách tổ chức trách nhiệm và luồng công việc. Các thực hành cốt lõi gồm:

- **Tích hợp liên tục (CI)**: mỗi thay đổi code được merge vào nhánh chung thường xuyên, và được build và kiểm thử tự động ngay sau đó.
- **Giao hàng liên tục (CD)**: mọi thay đổi vượt qua kiểm thử đều ở trạng thái sẵn sàng phát hành. Triển khai lên production có thể tự động hoặc có một bước phê duyệt, tuỳ rủi ro.
- **Hạ tầng dưới dạng code (IaC)**: cấu hình máy chủ và môi trường được viết thành file, có phiên bản và có thể tái tạo.
- **Quan sát hệ thống (observability)**: thu thập log, số liệu và truy vết để biết hệ thống đang làm gì, không chỉ biết nó còn chạy hay không.
- **Trách nhiệm chung**: nhóm phát triển cũng theo dõi hệ thống sau khi phát hành, và đội vận hành tham gia từ giai đoạn thiết kế.

Một chỉ số hay được dùng để đo hiệu quả là bộ bốn chỉ số DORA: tần suất triển khai, thời gian từ commit đến production, tỷ lệ triển khai gây lỗi, và thời gian khôi phục sau sự cố. Các chỉ số này được dùng để đo hệ thống, không dùng để đánh giá cá nhân.

## Artifact đi kèm

- Pipeline CI/CD dưới dạng file cấu hình, có ghi rõ các bước build, test, triển khai
- Bộ kiểm thử tự động ở các mức đơn vị, tích hợp và hồi quy
- Tài liệu hạ tầng dưới dạng code
- Runbook xử lý sự cố và quy trình rollback
- Bảng điều khiển theo dõi các chỉ số DORA và chỉ số hệ thống

## Khi nào nên dùng

- Phát hành thường xuyên, và mỗi lần phát hành đang tốn nhiều công sức thủ công.
- Có nhiều môi trường (phát triển, kiểm thử, production) và cần đảm bảo chúng giống nhau.
- Hệ thống cần ổn định nhưng vẫn phải thay đổi nhanh, và cần phát hiện sự cố sớm.

## Khi nào không nên dùng

- Sản phẩm phát hành rất ít, ví dụ một lần mỗi năm, khi đầu tư tự động hoá khó được hoàn lại.
- Tổ chức chỉ đổi tên đội hay mua công cụ mà không thay đổi cách chia trách nhiệm. Khi đó CI/CD chỉ là một đường ống chậm hơn.
- Không có kiểm thử tự động nào đáng tin. Tự động triển khai mà không có kiểm thử chỉ đưa lỗi lên production nhanh hơn.

## Ví dụ trong dự án thật

Một bot giao dịch đặt trên VPS. Trước đây, cập nhật chiến lược phải SSH vào máy, chép file và khởi động lại bằng tay, và đôi khi quên cấu hình. Sau khi chuyển sang pipeline, mỗi lần đẩy code lên nhánh chính sẽ chạy backtest tự động, và chỉ khi kết quả đạt ngưỡng mới triển khai lên môi trường paper trading. Nếu bot báo lỗi sau triển khai, pipeline tự động quay về phiên bản trước. Việc bật giao dịch thật vẫn giữ bước phê duyệt thủ công.

## Giới hạn và mốc tiếp theo

DevOps đòi hỏi đầu tư vào hạ tầng và kỹ năng, và dễ bị hiểu sai thành "tuyển một người DevOps". Khi cách làm trở nên phức tạp hơn, nhiều tổ chức xây thêm nền tảng nội bộ để giảm tải cho đội phát triển. Phần thay đổi nhanh của mã nguồn và kiểm thử được hỗ trợ bởi [XP](../xp/index.md) và [Kanban](../kanban/index.md). Với AI viết code, tác động lên ổn định hệ thống được bàn ở [Agentic SDLC](../agentic-sdlc/index.md).

---

**Tham khảo:** Patrick Debois và cộng sự, DevOpsDays (2009); Forsgren, Humble & Kim, *Accelerate* (2018); Google Cloud, *Accelerate State of DevOps* (các năm 2023–2025).