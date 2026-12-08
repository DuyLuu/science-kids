# SK-146 · `SyllabusTests` đỏ hai test vì giả định cũ về `lessonId` trong `syllabus.json`

Trạng thái: todo · Ngày: 2026-12-09 · Phụ trách: tester (xác nhận đỏ từ khi nào) → ios-dev (sửa test) · Tester: tester
Nguồn: SK-143, SK-144 Thảo luận `### tester nghiệm thu (09/12)` (lượt iPhone 16 lô 5); `apps/ios/Packages/SKKit/Tests/ContentModelTests/SyllabusTests.swift` dòng 83, 169–170.

## Mục tiêu
Bộ test của app xanh trở lại: hai test `SyllabusTests` kiểm `syllabus.json` theo luật hiện hành (mọi bài đã soạn có `lesson_id`), không theo giả định của SK-101/SK-068 ("chỉ bài mẫu có id", "*Đá và đất* từ bài 11 trở đi chưa có id").

## Phạm vi
- `oakYearOfEachTopic` (dòng 83: chỉ còn bài mẫu có id) và `rocksAndSoilsCarriesTheWrittenLessons` (dòng 169–170: `dropFirst(10)` rỗng id, tổng 132).
- Tester tìm commit làm hai test đỏ (bisect theo `syllabus.json` và file test; ghi commit xanh cuối) như SK-142.
- ios-dev sửa assert theo luật hiện hành; không ghim số bài hay vị trí theo gói (bài học SK-132).

## Ngoài phạm vi
- Sửa `syllabus.json` hay nội dung. Test khác.

## Tiêu chí nghiệm thu
- [ ] Ghi được commit làm đỏ và lý do ở Thảo luận.
- [ ] `SyllabusTests` pass trên iPhone 16 (tắt tiếng SK-113), không skip; assert mới kiểm "bài không lưu kho nào cũng có `lesson_id`" hoặc tương đương, không ghim số.
- [ ] Không đụng 4 file đường bay thẻ chờ Duy.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở
- Không chặn nội dung; làm kèm lượt simulator kế (không mở lượt riêng).

## Thảo luận
