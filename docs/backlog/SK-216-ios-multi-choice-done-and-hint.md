# SK-216 · iOS: câu chọn nhiều đã xong vẫn cho thấy ô bé chọn; mở lại câu thì thấy ngay gợi ý

Trạng thái: todo · Ngày: 2026-12-23 · Phụ trách: ios-dev · Tester: tester
Nguồn: tester kiểm SK-215 (23/12), hai lỗi nhẹ có từ trước ticket đó

## Mục tiêu
Bé xem lại câu đã làm biết mình chọn được những ô nào; mở lại bài đang dở thì đọc được gợi ý mà không phải tự cuộn.

## Hiện trạng
1. Câu `multi_choice` đã hết lượt mà sai: web giữ dấu tích ở các ô đúng bé đã chọn trong lượt cuối, iOS bỏ hết dấu tích (`DiscovererQuestionStep.swift`, hàm `answer`, nhánh `.done` đặt `chosen = []`). Ngay sau lượt cuối và khi mở lại đều vậy. Tái hiện: chọn đủ ô đúng và thừa một ô sai, Kiểm tra; bỏ bớt một ô đúng, Kiểm tra lần nữa.
2. Mở lại câu còn một lượt: tờ gợi ý bị nút Kiểm tra che một phần, trong khi ngay sau lượt sai thì màn tự cuộn tới gợi ý. `phoneBody` chỉ cuộn trong `.onChange(of: scrollTarget)`, không cuộn khi màn vừa hiện. Tái hiện trên iPhone 16, chữ tiếng Anh: chọn hai ô sai, Kiểm tra, đóng bài, mở lại.

## Phạm vi
- Mục 1: iOS làm như web, cho cả câu làm đúng lẫn câu hết lượt; VoiceOver đọc ô đó là đã chọn.
- Mục 2: cuộn tới gợi ý khi mở lại, cho mọi kiểu câu dùng chung bước này; tôn trọng giảm chuyển động (không chạy hiệu ứng lúc vừa mở).

## Ngoài phạm vi
Đổi màu, chữ hay bố cục của câu đã xong. Đổi bản web.

## Tiêu chí nghiệm thu
- [ ] Hết lượt mà sai, và làm đúng ngay lượt đầu: các ô đúng bé đã chọn ở lượt cuối còn dấu tích, ngay sau lượt và sau khi đóng rồi mở lại; ô sai không có dấu tích. Giống web cùng ca.
- [ ] Mở lại câu còn một lượt trên iPhone 16, chữ tiếng Anh và tiếng Việt: thấy trọn tờ gợi ý mà không phải cuộn.
- [ ] Mở câu chưa làm lượt nào: màn vẫn bắt đầu từ đầu câu.

## Phụ thuộc
SK-213, SK-215.

## Quyết định đã ghi
- (23/12, phiên chính) Theo cách của web: dấu tích cho bé biết mình đã tìm được ô nào, màu cho biết ô nào đúng. Bỏ hết dấu tích thì bé không phân biệt được ô mình chọn đúng với ô app chỉ ra.

## Thảo luận
