# SK-214 · Câu chọn nhiều: chữ in trên màn phải khớp lời dặn được đọc (iPad và web)

Trạng thái: done có điều kiện (24/12: web xong; mã iPad xong nhưng **chưa chạy trên iPad**, Duy bảo bỏ qua) · Ngày: 2026-12-22 · Phụ trách: dev (web), ios-dev (iPad) · Tester: tester
Nguồn: SK-192 (lời dặn chung "Chọn đáp án đúng, có thể hơn một."); phiên chính thấy khi cập nhật nội dung web 22/12

## Mục tiêu
Bé nhìn và nghe cùng một lời dặn, và lời dặn không lộ là có nhiều đáp án đúng.

## Hiện trạng
- SK-192 đổi lời dặn (`instruction`) của 53 câu `multi_choice` Scientist thành "Pick the right answer or answers." / "Chọn đáp án đúng, có thể hơn một." để bé không đoán theo quy luật. 23 câu Discoverer cũng dùng lời này.
- Giọng đọc lấy `instruction` của từng câu (đúng). Chữ in trên màn lại là khoá cố định `lesson.multi.instruction`: "Choose all the right answers." / "Chọn tất cả đáp án đúng.".
- Chỗ in: iPad ở `DiscovererQuestionStep.swift` (`ipadBody`); iPhone không in. Web in ở `features/quiz/choices.tsx`.

## Phạm vi
- In `item.instruction` theo chế độ ngôn ngữ; câu nào không có `instruction` thì mới dùng `lesson.multi.instruction`.
- Câu mô tả cho trình đọc màn hình (web: `aria-description` của nút Kiểm tra) dùng cùng chữ.
- iOS: cập nhật `SK112QuizIPadUITests.swift` (đang so chữ cố định).

## Ngoài phạm vi
Đổi lời dặn của 75 câu Discoverer còn "Pick all the right answers." (thuộc lượt sửa quiz Discoverer).

## Tiêu chí nghiệm thu
- [ ] Câu Scientist có lời dặn mới: chữ in bằng đúng `instruction`, cả EN, VI và Cả hai, ở web và iPad.
- [ ] Câu có lời dặn cũ in đúng lời của câu đó.
- [ ] Chữ không bị cắt ở web 390 × 844, 1280 × 640 và iPad dọc, ngang.

## Phụ thuộc
Không.

## Quyết định đã ghi
- (22/12, phiên chính) Phần web sửa ở `features/quiz/choices.tsx`: in `item.instruction` theo chế độ ngôn ngữ, câu nào không có mới dùng khoá cố định; mô tả của nút Kiểm tra dùng cùng chữ. Test `e2e/205/instruction.spec.ts`: Scientist và Discoverer, ba chế độ ngôn ngữ, ở 390 × 844. Ở 1280 × 640 dòng này vẫn ẩn như trước, chỉ đọc.
- (23/12, ios-dev) iPad in `instruction` của câu theo ngôn ngữ của bài, như câu hỏi: Song ngữ và Tiếng Anh trước in tiếng Anh, Tiếng Việt trước in tiếng Việt (`LanguageMode.instruction(of:)`, `multiRule` trong `DiscovererQuestionStep`). Câu không có `instruction` mới dùng `lesson.multi.instruction`.
- (23/12, ios-dev) iOS không dùng khoá này ở chỗ nào khác. iPhone vẫn không in câu dặn. Nút Kiểm tra trước đây không có gợi ý VoiceOver; gợi ý mới khi nút khoá (SK-213) lấy cùng `multiRule`, ở cả iPhone và iPad.

## Thảo luận
- (23/12, ios-dev) **Chưa chạy trên iPad.** App xin quyền điều khiển iPad Pro 11-inch (M4) hai lần (14:02 và 14:14), chưa ai trả lời, nên tôi không chạy test trên máy đó. Hai UI test đã viết và build xanh nhưng chưa chạy lần nào: `SK112QuizIPadUITests/testDiscovererQuizBothWays` (sửa để so với `instruction` của câu) và `/testMultiChoiceRuleIsTheQuestionsInstruction` (mới: ba chế độ, dọc và ngang, câu không có `instruction`). → tester chạy hai test này khi Duy cho phép máy iPad.
- (23/12, ios-dev) Đã kiểm thay, trên iPhone 16 với kích thước khung của iPad:
  - `MultiInstructionTests`: ba chế độ trên bài thử, và mọi câu chọn nhiều của gói 173d488466f4 (162 câu, câu nào cũng có `instruction`): chữ in trùng câu dặn được đọc đầu tiên. Đạt.
  - `SK214IPadRuleLayoutTests`: đo bằng font thật ở khung 834 × 1210 và 744 × 1133, dọc và ngang. Câu dài nhất cần 332pt, cột chữ hẹp nhất 357pt, câu nào cũng một dòng. Đạt. Ảnh màn dựng ở khung 834 × 1210, dọc và ngang, ba chế độ: không bị cắt.
  - Chưa kiểm: cỡ chữ hệ thống to hơn mặc định, màn mở từ bài Scientist thật.
- Số câu trong mục Hiện trạng đã cũ: gói hiện tại có 86 câu Discoverer và 53 câu Scientist dùng lời dặn mới, 18 câu Discoverer còn "Pick all the right answers.", 5 câu có bản tiếng Việt "Em chọn đáp án đúng (có thể nhiều hơn một).".
- (23/12, tester, phần iOS) **PASS có điều kiện**: phải chạy hai test iPad trước khi đóng ticket. Trên iPhone 16, tắt tiếng: `MultiInstructionTests` đạt (gói hiện tại: mọi câu chọn nhiều đều có `instruction`, chữ in trùng câu được đọc ở cả ba chế độ); `SK214IPadRuleLayoutTests` đạt (câu nào cũng một dòng ở cả bốn khung, rộng nhất 332pt trong cột hẹp nhất 357pt). Đã xem ảnh dựng khung 834 × 1210 dọc (vi) và ngang (Song ngữ): không cắt. Đọc mã: câu không có `instruction` dùng `lesson.multi.instruction` theo ngôn ngữ của bài.
  - **Chưa chạy:** `SK112QuizIPadUITests/testDiscovererQuizBothWays` và `/testMultiChoiceRuleIsTheQuestionsInstruction` (chưa được phép dùng iPad). Không tiêu chí nào được tick vì đều gồm iPad hoặc web.
- (24/12, phiên chính) **Đóng có điều kiện.** Duy: "bỏ qua ipad đi". Chưa lần nào chạy trên iPad, kể cả simulator; hai UI test `SK112QuizIPadUITests/testDiscovererQuizBothWays` và `/testMultiChoiceRuleIsTheQuestionsInstruction` mới chỉ build xanh. Ba tiêu chí để trống vì đều gồm iPad; phần web của tiêu chí 1 và 2 có test `e2e/205/instruction.spec.ts`. Khi nào có lượt iPad (`cho-duy.md` 17) thì chạy hai test này trước.
