# SK-186 · Sửa 8 UI test đỏ có từ trước SK-185

Trạng thái: todo · Ngày: 2026-12-18 · Phụ trách: ios-dev · Tester: tester
Nguồn: lượt `xcodebuild test` đầy đủ của SK-185 (17/12, iPhone 16, 235 pass, 8 fail, log `apps/ios/build/sk185-test.log`), mục "Kết quả tester" trong [SK-185](SK-185-parent-report.md).

## Mục tiêu
Lượt test đầy đủ trên iPhone 16 xanh lại, để lần test sau phân biệt được lỗi mới với lỗi cũ.

## Phạm vi
- `SK019GoldenPathUITests`:
  - `testExplorerTouchTargetsAndAudit`: audit màn play baskets báo "Potentially inaccessible text".
  - `testScientistTouchTargetsAndAudit`: audit màn play board.
  - `testLargestTextEveryGroup`: ở cỡ XXXL, chữ read-stop của Scientist đè lên nút.
  - Bằng chứng có từ trước: cả 3 đã đỏ y hệt trong `apps/ios/build/sk019-r3.log` ngày 13/12.
- `SK071RealLessonUITests.testLessonsWithoutPlayGoFromLearnToQuiz`:
  - Test báo "no Discoverer lesson without play in the pack".
  - Tiền đề cũ: sau SK-179/180/181 mọi bài Discoverer đều có phần Chơi. Cần đổi tiền đề, ví dụ dựng bài giả không có play, hoặc chuyển sang nhóm tuổi còn bài như vậy.
- Thẻ kết thúc tràn khoảng 4 pt (748.33 so với giới hạn 744.5), nghi do SK-093 làm thẻ đọc cao hơn. Các test:
  - `SK102ScientistTopic1UITests.testEveryParagraphWithVIFits`
  - `SK102ScientistTopic1UITests.testLesson4Paragraph5WithVIFits`
  - `SK107ScientistTopic6UITests.testEveryParagraphWithVIFits`
  - `SK108ScientistTopic7UITests.testEveryParagraphWithVIFits`
  - Phải sửa layout cho vừa; không nới giới hạn của test.
- Bằng chứng có từ trước: tester chạy SK071 và SK102 `testLesson4Paragraph5WithVIFits` trên worktree ở `561621c` (chưa có SK-185), cả hai đỏ với đúng số trên.

## Ngoài phạm vi
Đổi nội dung bài để vừa khung. Nếu đổi chữ là cách duy nhất thì ghi đề xuất cho content-editor.

## Tiêu chí nghiệm thu
- [ ] 8 test trên xanh trong một lượt `xcodebuild test` đầy đủ trên iPhone 16, tắt tiếng. Không test nào khác đỏ.
- [ ] Ảnh read-stop của Scientist ở cỡ XXXL không còn chữ đè lên nút.
- [ ] Màn play baskets và play board qua được audit accessibility. Nếu có loại lỗi audit nào phải bỏ qua thì ghi lý do vào ticket.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở
- Không phụ thuộc Duy.
