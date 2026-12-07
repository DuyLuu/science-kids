# SK-132 · Nợ test đỏ: `PlayPackTests` (2), `WordFitLayoutTests` (1) nghi từ SK-124; `LessonCoversTests` từ SK-120

Trạng thái: todo (nguyên nhân tester xác nhận 07/12; chờ ios-dev sửa test) · Ngày: 2026-12-07 · Phụ trách: tester (xác nhận nguyên nhân) → ios-dev (sửa test) · Tester: tester

> pm 07/12: tên ticket giữ "nghi từ SK-124" để tra cứu, nhưng nguyên nhân thật không phải SK-124: `PlayPackTests` đỏ từ SK-117 (mọi bài có Chơi), `WordFitLayoutTests` ghim số câu `fill_blank_bank` theo gói cũ, `LessonCoversTests` ghim sha ảnh bìa trước SK-120.
Nguồn: SK-124 (bundle còn 4 chủ đề đóng sẵn: Explorer #1, Discoverer #1, #2, Scientist #1; phần còn lại ở `content/.build/pack-split/remote`); SK-120 (ảnh sang WebP, đổi hash ảnh bìa); phiên chính 07/12.

## Mục tiêu
Bộ test iOS xanh trở lại để mỗi lô SK-125 đọc được kết quả test sạch, không phải trừ "đỏ có sẵn" bằng tay.

## Phạm vi
- tester: khi có lượt simulator tiện (lượt của SK-130/SK-131), chạy kèm ba test đỏ và `LessonCoversTests.builtPackMatchesTheDesignerScript`, ghi nguyên nhân thật (đọc gói nào, mong đợi gì, sai ở đâu) vào Thảo luận.
- ios-dev: sửa test cho đúng mô hình gói mới (bundle 4 chủ đề + remote), như cách `BundledContentTests` đã sửa ở SK-124 vòng 2; `LessonCoversTests` cập nhật danh sách prefix sha ảnh bìa theo gói WebP (hoặc đổi cách so cho không phụ thuộc mã hoá ảnh).
- Không làm yếu test vô nghĩa (tester review).

## Ngoài phạm vi
- 4 file đang sửa dở chờ Duy (`PlayDragParts.swift`, `OneBasketSortStep.swift`, `SortStep.swift`, `BasketFlightTests.swift`): không đụng, không commit.

## Tiêu chí nghiệm thu
- [ ] Thảo luận có nguyên nhân từng test đỏ, tester xác nhận.
- [ ] Sau sửa: `PlayPackTests`, `WordFitLayoutTests`, `LessonCoversTests` xanh trên iPhone 16 (tắt tiếng), trong một lượt chung với một ticket khác.
- [ ] Commit chỉ đúng file test đã sửa + ticket.

## Phụ thuộc
- Không chặn và không bị chặn bởi lô SK-125. Làm khi có lượt simulator.

## Thảo luận

- **tester 07/12 (lượt simulator SK-130/SK-131, iPhone 16 `3E0435D8…`, gói `2e2a56aee253`, Swift Testing in log `apps/ios/build/sk130-131-tester.xcresult`):** 8 dòng đỏ, đúng 3 test của ticket (không test nào khác đỏ):
  1. `PlayPackTests.everyLessonHasBasketsOrNoPlay` (PlayPackTests.swift:40) `Expectation failed: (withoutPlay → 0) > 0`: gói không còn bài nào thiếu `play`. Test còn mong `withoutPlay > 0` (giả định cũ SK-078). Xác nhận giả thuyết ios-dev: đỏ vì SK-117 (Chơi cho mọi bài), không phải SK-124.
  2. `PlayPackTests.discovererLessonGoesFromLearnToQuiz` (PlayPackTests.swift:49): `#require` một bài Discoverer có `play == nil` trong `EmbeddedPack.library()` → không có bài nào. Cùng nguyên nhân (1). Hướng: dựng bài giả không `play` bằng fixture hoặc bỏ `play` của một bài trong bản chép, không dựa vào gói thật.
  3. `WordFitLayoutTests.bankColumnsKeepEveryWordWhole` (WordFitLayoutTests.swift:285): `banks.count → 200` ≠ 198. Gói có 100 `fill_blank_bank` Discoverer (× EN, VI); test ghim 99 (ghi chú gói 05/12). Số khối nguồn md Discoverer không đổi giữa HEAD và worktree (113 `format: fill_blank_bank` cả hai), nên không do SK-131; test ghim số cứng theo từng gói. Hướng: so `>= 198` hoặc đếm từ `pack-split/bundle` + `remote` đúng mô hình mới, không ghim.
  4. `LessonCoversTests.builtPackMatchesTheDesignerScript` (LessonCoversTests.swift:99): 5 chủ đề lệch **mọi** prefix sha ảnh bìa: `goi-ten-va-nhom-dong-vat`, `thoi-tiet-va-cac-mua`, `noi-song-tren-trai-dat`, `he-mat-troi`, `dai-duong` (8 hoặc 6 phần tử mỗi chủ đề, đều khác). Bảng `expected` là sha ảnh JPEG trước SK-120; gói WebP đổi sha toàn bộ. Thứ tự chọn ảnh bìa (bài nào lấy ảnh nào) chưa chắc đổi; test không kiểm được vì ghim sha. Hướng: so theo khoá ảnh (`learn.explore.…`) hoặc cập nhật bảng theo gói WebP. Không chủ đề nào của SK-130/SK-131 trong danh sách.
  Không sửa test; không chặn lô. Còn lại trong lượt: `KeyPointPicturesTests`, `PackVoiceTests`, `ArrangeFitTests`, `ContentPackTests`, `BundledContentTests` xanh.
