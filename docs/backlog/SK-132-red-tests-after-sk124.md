# SK-132 · Nợ test đỏ: `PlayPackTests` (2), `WordFitLayoutTests` (1) nghi từ SK-124; `LessonCoversTests` từ SK-120

Trạng thái: done `e91cb76` (tester 08/12) · Ngày: 2026-12-07 · Phụ trách: tester (xác nhận nguyên nhân) → ios-dev (sửa test) · Tester: tester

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
- [x] Thảo luận có nguyên nhân từng test đỏ, tester xác nhận.
- [x] Sau sửa: `PlayPackTests`, `WordFitLayoutTests`, `LessonCoversTests` xanh trên iPhone 16 (tắt tiếng), trong một lượt chung với một ticket khác.
- [x] Commit chỉ đúng file test đã sửa + ticket.

## Phụ thuộc
- Không chặn và không bị chặn bởi lô SK-125. Làm khi có lượt simulator.

## Thảo luận

- **tester 07/12 (lượt simulator SK-130/SK-131, iPhone 16 `3E0435D8…`, gói `2e2a56aee253`, Swift Testing in log `apps/ios/build/sk130-131-tester.xcresult`):** 8 dòng đỏ, đúng 3 test của ticket (không test nào khác đỏ):
  1. `PlayPackTests.everyLessonHasBasketsOrNoPlay` (PlayPackTests.swift:40) `Expectation failed: (withoutPlay → 0) > 0`: gói không còn bài nào thiếu `play`. Test còn mong `withoutPlay > 0` (giả định cũ SK-078). Xác nhận giả thuyết ios-dev: đỏ vì SK-117 (Chơi cho mọi bài), không phải SK-124.
  2. `PlayPackTests.discovererLessonGoesFromLearnToQuiz` (PlayPackTests.swift:49): `#require` một bài Discoverer có `play == nil` trong `EmbeddedPack.library()` → không có bài nào. Cùng nguyên nhân (1). Hướng: dựng bài giả không `play` bằng fixture hoặc bỏ `play` của một bài trong bản chép, không dựa vào gói thật.
  3. `WordFitLayoutTests.bankColumnsKeepEveryWordWhole` (WordFitLayoutTests.swift:285): `banks.count → 200` ≠ 198. Gói có 100 `fill_blank_bank` Discoverer (× EN, VI); test ghim 99 (ghi chú gói 05/12). Số khối nguồn md Discoverer không đổi giữa HEAD và worktree (113 `format: fill_blank_bank` cả hai), nên không do SK-131; test ghim số cứng theo từng gói. Hướng: so `>= 198` hoặc đếm từ `pack-split/bundle` + `remote` đúng mô hình mới, không ghim.
  4. `LessonCoversTests.builtPackMatchesTheDesignerScript` (LessonCoversTests.swift:99): 5 chủ đề lệch **mọi** prefix sha ảnh bìa: `goi-ten-va-nhom-dong-vat`, `thoi-tiet-va-cac-mua`, `noi-song-tren-trai-dat`, `he-mat-troi`, `dai-duong` (8 hoặc 6 phần tử mỗi chủ đề, đều khác). Bảng `expected` là sha ảnh JPEG trước SK-120; gói WebP đổi sha toàn bộ. Thứ tự chọn ảnh bìa (bài nào lấy ảnh nào) chưa chắc đổi; test không kiểm được vì ghim sha. Hướng: so theo khoá ảnh (`learn.explore.…`) hoặc cập nhật bảng theo gói WebP. Không chủ đề nào của SK-130/SK-131 trong danh sách.
  Không sửa test; không chặn lô. Còn lại trong lượt: `KeyPointPicturesTests`, `PackVoiceTests`, `ArrangeFitTests`, `ContentPackTests`, `BundledContentTests` xanh.

### ios-dev 08/12

Đã sửa 3 file test, không đụng 4 file chờ Duy và không đụng `content/`, `tools/`, `packages/`. Chưa commit.

**File đổi**
- `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/PlayPackTests.swift`
- `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/WordFitLayoutTests.swift`
- `apps/ios/Packages/SKKit/Tests/ContentKitTests/LessonCoversTests.swift`

**Cách sửa từng test**
1. `PlayPackTests.everyLessonHasBasketsOrNoPlay`: bỏ `withoutPlay > 0`. Đó là điều kiện "gói còn bài không có Chơi" của SK-078, không còn đúng từ SK-117 (mọi bài có Chơi); schema vẫn cho `play` tuỳ chọn, nên test không ép ngược lại là `== 0` (luật nội dung do `validate` giữ). Vẫn kiểm mọi bài thật: không bài nào `.unknown`, `baskets.count >= 8`. **Thêm:** mọi giỏ của gói phải `isPlayable` (thẻ không có giỏ thì app bỏ Chơi lặng lẽ; bảng đều đã có ở `ArrangeFitTests`). Kiểm "Explorer #1 đủ 8 trò" đổi thành "mọi bài của Explorer #1 có trò (giỏ hoặc bảng)", không đếm số bài theo gói.
2. `PlayPackTests.discovererLessonGoesFromLearnToQuiz`: lấy bài Discoverer đầu tiên của gói thật có Chơi mà mọi câu `rightTry` trả lời được (gói hiện tại là `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`), dựng bản chép bỏ khoá `play` qua chính encoder/decoder của app (`droppingPlay`; gói trên đĩa không đổi). Kiểm: bài gốc đi Học → Chơi; bản chép cùng `id`, cùng khoá warmup/quiz, cùng số khối Học, `play == nil`, đi Học → Quiz, `playCompleted` false, XP = đúng × `xp_per_correct` + `xp_lesson_complete`, `gameComplete` 0. Ý kiểm giữ nguyên, nay còn chặt hơn: cùng một bài, khác đúng chỗ có hay không có Chơi. Đường không Chơi trên fixture vẫn có ở `LessonSessionTests.lessonWithoutPlayGoesFromLearnToQuizWithoutGameXP`.
3. `WordFitLayoutTests.bankColumnsKeepEveryWordWhole`: bỏ ghim `== 198`. Mới: `writtenBanks` đọc thẳng JSON các file chủ đề trong manifest (JSONSerialization, không qua `ContentDecoder`), đếm `fill_blank_bank` trong warmup + quiz theo id bài; với mọi bài Discoverer app hiện, `banks.count == 2 × số đó` và số đó `> 0`. Nghĩa là mọi băng chữ của gói đang build đều phải được đo trên cả 4 máy (EN, VI); app hay vòng lặp bỏ sót một băng thì đỏ, gói thêm hay bớt câu (SK-133, SK-134, lô SK-125) thì không đỏ. Phần kiểm số cột, chữ không gãy giữ nguyên.
4. `LessonCoversTests.builtPackMatchesTheDesignerScript`: bỏ bảng prefix sha JPEG. Viết lại luật của `design/play-ui/export/topic-thumbs/check-coverage.py` trong test (`DesignerScript`): đọc JSON file chủ đề, `learn_images` (ảnh nhóm trước, rồi mọi `asset` khác của khối theo chiều sâu, bỏ `audio`, `groups`), "ảnh" theo đuôi file trong `assets/` như script; cộng bước 1 của spec 2.4 (`cover_image` thắng và tính là đã dùng). So với `LessonCovers.covers` trên **mọi chủ đề** (trước chỉ 5), từng bài, cùng tập bài app hiện (bỏ bài lưu trữ, nhạy cảm, như màn Chủ đề). Không phụ thuộc mã hoá ảnh hay nội dung một gói. `builtPackHasAThumbnailForEveryShownLesson` (không đổi) chặn trường hợp hai bên cùng `nil`.
   - Ghi chú: JSONSerialization không giữ thứ tự khoá nên bản viết lại đi khoá theo tên; trong gói chỉ `read_passage` có ảnh dưới hai khoá (`paragraphs`, `stop_and_think`) và thứ tự tên trùng thứ tự file.
   - Đã chạy thử luật bằng Python trên `content/.build/pack` hiện tại (`be8983b93a53`): luật designer + `cover_image` và luật app cho cùng kết quả ở 34/34 chủ đề, 228 bài (5 bài lấy ảnh sau vì ảnh đầu đã dùng, 2 bài theo `cover_image`). Python đếm 100 `fill_blank_bank` Discoverer (200 băng), khớp số tester thấy.

**build-for-testing: chưa chạy.** `sysctl vm.swapusage` lúc 08/12: free 325 MB rồi 341 MB (< 0,5 GB), nên theo luật không build; chỉ sửa code. Nợ: biên dịch chưa được kiểm. Tester build trong lượt simulator chung SK-133/SK-134; nếu lỗi biên dịch ở 3 file này thì trả về ios-dev.

**Lệnh cho tester** (thêm vào lượt chung, iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`, tắt tiếng):
```
-only-testing:LessonPlayerTests/PlayPackTests
-only-testing:LessonPlayerTests/WordFitLayoutTests
-only-testing:ContentKitTests/LessonCoversTests
```
Cần `content/.build/pack` đã build (các test này bỏ qua khi không có gói). Mong đợi in ra: `PlayPackTests: 0 lessons without play, … with baskets, … with a board`; `WordFitLayoutTests: N Discoverer fill_blank_bank, 2N banks`; `LessonCoversTests: … lessons of … topics; … by cover_image, … on a later picture`. Tester review: không làm yếu ý kiểm (xem bốn mục trên).

### ios-dev 08/12 (biên dịch)
Ba file test SK-132 biên dịch được trong `build-for-testing` chung SK-133/SK-134 (exit 0, 0 lỗi, 0 cảnh báo ở ba file; swap free 1 168 MB); không sửa thêm. Lệnh chạy nằm trong lượt tester của SK-133 (mục `ios-dev 08/12 (chung SK-132, SK-133, SK-134)` cuối SK-133).

### tester 08/12 (nghiệm thu)
Một lượt iPhone 16 `3E0435D8-…`, tắt tiếng qua `SKApp.make()`, swap free 1 272 MB trước lượt, đã `simctl shutdown`. Log `apps/ios/build/sk133-134.log`, kết quả `apps/ios/build/sk133-134.xcresult`.
- `PlayPackTests`: 3/3 pass (`everyLessonHasBasketsOrNoPlay`, `discovererLessonGoesFromLearnToQuiz`, `explorerLessonsWithAndWithoutBaskets`).
- `WordFitLayoutTests`: 2/2 pass (`bankColumnsKeepEveryWordWhole`, `cardWidthsPerMachine`).
- `LessonCoversTests`: 7/7 pass (`builtPackMatchesTheDesignerScript`, `builtPackHasAThumbnailForEveryShownLesson` gồm).
- Review diff: ba file thay ghim số liệu của một gói bằng bất biến (mọi bài có Chơi và chơi được; số ngân hàng bằng số đếm từ JSON thô; bìa bằng luật của script cho mọi chủ đề). Ý kiểm không yếu đi: bài không có `play` vẫn kiểm trên bản chép, ngân hàng app bỏ sót vẫn đỏ. Đạt.
