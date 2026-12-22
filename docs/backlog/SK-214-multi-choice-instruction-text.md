# SK-214 · Câu chọn nhiều: chữ in trên màn phải khớp lời dặn được đọc (iPad và web)

Trạng thái: in_progress (web xong, còn iPad) · Ngày: 2026-12-22 · Phụ trách: dev (web), ios-dev (iPad) · Tester: tester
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

## Thảo luận
