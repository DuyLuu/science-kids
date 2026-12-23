# SK-215 · iOS: mở lại bài dở giữ ô đúng đã chọn; câu "Cả hai" ở Cài đặt khi bé chỉ nghe một giọng

Trạng thái: todo · Ngày: 2026-12-23 · Phụ trách: ios-dev, dev (web) · Tester: tester
Nguồn: tester kiểm SK-212 và SK-213 (23/12), mới đọc mã, chưa tái hiện

## Mục tiêu
Bé đóng bài giữa câu rồi mở lại thì không mất phần đã làm đúng; phụ huynh đọc Cài đặt là biết đúng bé đang nghe gì.

## Hiện trạng
1. Câu `multi_choice`, sau một lượt sai: bé đóng bài rồi mở lại. Web giữ các ô đúng đã chọn (`keptRight`, `apps/web/src/features/quiz/choices.tsx`); iOS bắt đầu lại từ không ô nào (`chosen` rỗng, `DiscovererQuestionStep.swift:99`). Số lượt vẫn đúng ở cả hai.
2. Hồ sơ Song ngữ tạo với giọng "Chỉ tiếng Anh" hoặc "Chỉ tiếng Việt": dòng "Cả hai" ở Cài đặt đang được chọn và ghi "Đọc tiếng Anh, bấm nút VI để nghe tiếng Việt", nhưng bài không có nút VI. Chạm vào dòng đó thì giọng về "Cả hai" và câu thành đúng. iOS `SettingsScreen.swift:21`, web `features/settings/index.tsx` cùng cách.

## Phạm vi
- iOS: khi dựng lại câu `multi_choice` đã có một lượt sai, chọn sẵn các ô đúng của lượt đó, như web. Nút Kiểm tra theo luật `MultiCheck`.
- Cài đặt (iOS, web): câu dưới dòng "Cả hai" khớp với giọng của hồ sơ. Cách làm do ios-dev và content-editor bàn trong ticket.

## Ngoài phạm vi
Thêm mục chọn giọng riêng ở Cài đặt.

## Tiêu chí nghiệm thu
- [ ] iOS: chọn một ô đúng và một ô sai, Kiểm tra, đóng bài, mở lại: ô đúng còn được chọn, còn một lượt, nút Kiểm tra theo đúng luật SK-213.
- [ ] Hồ sơ Song ngữ với từng giọng: câu ở Cài đặt khớp với giọng được đọc, iOS và web.

## Phụ thuộc
SK-212, SK-213.

## Quyết định đã ghi

## Thảo luận
