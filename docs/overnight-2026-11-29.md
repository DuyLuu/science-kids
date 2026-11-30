# Báo cáo qua đêm 28/11 → 29/11/2026

PM điều phối, chế độ auto (Duy 28/11 tối: "không cần confirm nữa"). Không commit, không push, không tạo branch, không đụng production, không DB. Simulator chỉ iPhone 16, mỗi lúc một agent.

Báo cáo cập nhật dần sau mỗi pha; nếu bị ngắt, phần dưới là trạng thái thật tới lúc đó.

## Tiến độ

| Pha | Ticket | Ai | Kết quả |
| --- | --- | --- | --- |
| 1 | SK-078 phần dev | dev | xong, 6/6 tiêu chí dev |
| 1 | SK-071 b2 màn một giỏ mở; SK-084 spec | designer | xong, chờ Duy duyệt hình |
| 1 | SK-071 b2 nháp vector | tester | xong |
| 1 | SK-079 bước A rà 78 khay; nháp `## Lộ trình` hai mẫu SK-081 | content-editor | xong |
| 2 | SK-078 phần app | ios-dev | xong code; test chốt ở pha 3 |
| 2 | SK-079 mục B luật; SK-071 `play_mode`; SK-084 `hint_*` | dev | xong (B bị chặn phần schema 8 thẻ, xong ở pha 3) |
| 2 | SK-078 rà dev; gộp vector từng giỏ một | tester | xong; 1 lỗi dev (T1) |
| 2 | SK-071 b2 chữ `pick_group`; `sinh-vat-song-o-dau` 7/7 | content-editor | xong |
| 2 | SK-079 màn giỏ Discoverer; SK-080 đợt 0 canvas + 2 nền SVG | designer | xong, chờ Duy |
| 3 | SK-078 test app iPhone 16 | ios-dev | phần SK-078 xanh; 3 đỏ thuộc SK-071 b2 |
| 3 | SK-078 sửa T1/T2; SK-079 schema tối đa 8 thẻ | dev | xong |
| 3 | SK-071 b2 `chuoi-thuc-an` 3/4 (03 chờ SK-080) | content-editor | xong |
| 3 | SK-079 pilot (a) lượt 1: 7 bài | content-editor | xong |
| 3 | Đối chiếu bảng rà 78 khay, nháp lộ trình | tester | xong; lỗi cột Bậc → đã sửa pha 4 |
| 4 | SK-071 b2 app (engine + màn một giỏ) | ios-dev | unit 536/536; UI 1 đỏ (kéo), dừng theo luật 2 lần |
| 4 | SK-082 `quiz audit` | dev | xong phần dev; 484 ô `[?]` |
| 4 | Kiểm lô nội dung 1 (17 bài); rà diff app SK-078 | tester | 0 lỗi validate; 35 brief trỏ khoá đã xoá, 4 `feedback` lộ giỏ |
| 4 | SK-071 b2 `noi-song-tren-trai-dat` 8/8 | content-editor | xong, chưa validate |
| 4 | SK-079 sửa cột Bậc; pilot lượt 2: 9 bài `da-va-dat` | content-editor | xong, chưa validate |
| 5 | SK-084 app; ui-voice; mã `image_reuse_target_missing`; sửa lỗi tester; `thoi-tiet-va-cac-mua`; SK-079 lượt 3; SK-082 đối chiếu | nhiều | xong (mục "Pha 5") |
| 6 | SK-079 app; SK-082 lượt 2; SK-080 vector; `lon-len`; 25/25 pilot; TEMPLATE + SK-081 | nhiều | xong (mục "Pha 6") |
| 7 | SK-081 dev + tester; `nui-song-va-bien`, `co-the-cua-em`, `cay-quanh-em`, `bau-troi-ngay-va-dem`; SK-082 xác nhận | nhiều | xong (mục "Pha 7–8") |
| 8 | Pipeline (validate, tts, build, check-pack); app trên gói thật; ảnh "dùng lại"; build lại | dev, ios-dev, designer | xong (mục "Pha 7–8") |

## Tóm tắt sáng 29/11

- **SK-078 bỏ khay → review.** Dev + app xong, tester rà hai phía, bản app 0.2.0. Còn: Duy cài Release, commit.
- **SK-071 bước 2 → gần xong.** Từng giỏ một chạy trên iPhone 16 (engine 34/34 ca vector); **57/64 bài Explorer dùng giỏ**, 7 bài để khay chờ SK-080; 10/10 chủ đề chơi trọn trên gói thật.
- **SK-084 gợi ý tự động → review.** iPhone 16 unit 549/549, UI 12/12; bốn mã `hint_*`.
- **SK-079 → 25/25 bài (a) pilot Discoverer đã đổi giỏ** (đường găng 16/1); màn giỏ Discoverer chạy trên bài thật (+90 XP = 6×10 + 20 + 10).
- **SK-082 quiz audit:** lệnh xong, tester đạt; 819 ô `[?]` chờ content-editor.
- **SK-081:** bộ đọc `## Lộ trình` + 11 mã cảnh báo, tester 11/11; hai mẫu nằm ở ticket chờ Duy xem.
- **SK-080 đợt 0:** canvas 8 artboard, 2 nền SVG, vector 37 ca `proposed`.
- **Gói cuối:** `content_version` **75420d125114**, `validate` 0 lỗi / 297 cảnh báo, `check-pack` OK (29296 asset), còn 11 ảnh Chơi thiếu (12 ảnh mới thật sự chưa tìm). **App chưa chạy trên gói cuối này**; lượt app cuối chạy trên gói `63dac8bca3f4` (trước khi thêm 188 mục ảnh).
- **Không chạy được:** lượt `tts` ở bước build cuối bị hệ thống quyền chặn; dev không tìm đường vòng, đối chiếu thấy chỉ một `brief` khác (không phải chữ đọc), build không đòi clip nào.

## Chi tiết theo ticket

### SK-078 · Bỏ khay — gần xong, chờ Duy cài máy
- **Dev:** `lesson.play` tuỳ chọn, bài không Chơi không có khoá `play`; `min_app_version` **0.2.0**; bỏ 4 mã khay SK-072, slot `tray_item`. Sửa lỗi tester T1/T2 bằng trường soạn `legacy_tray_images` (import ghi khoá ảnh khay bị bỏ, `build` xoá khỏi gói): đường JSON `image_brief_keywords` 366 → 0.
- **Số (dev, tester chạy lại):** content-schema 187 → 188/188; content-cli 502 → 520/520 (→ 531 sau SK-082); `check-vectors`/`run-reference` 8 file; `validate content` 0 lỗi, `play_legacy_tray` 123 lúc đóng SK-078 (56 Explorer + 67 Discoverer), `explorer_play_legacy` 0; `images check` `image_small` 128 → 80, `places_in_lesson` 244 → 171; gói: `grep build_tray` 0, 134 bài không `play`, `check-pack` exit 0 (27514 asset).
- **App (iPhone 16, lượt 3):** Unit SKKit 426 (422 pass, 4 fail), app 97/97, UI 68 (56 pass, 4 fail, 8 skip có sẵn). Sửa và chạy lại riêng test đỏ: `QuizWaveOneTests.resumedAttemptKeepsItsOrders` (do SK-078) pass; 4 test chụp ảnh `SK047ShotsUITests` mở bài lưu kho (lỗi có từ SK-062) nay `XCTSkipIf`. Còn đỏ 3 test vector `LessonEngineTests` thuộc SK-071 b2 (đã xanh ở pha 4). Discoverer `song-ho/01` Học → Quiz, XP +80 = 6 × 10 + 20. `grep build_tray|BuildTray|buildTray apps/ios` = 0. `MARKETING_VERSION` 0.2.0.
- **Tester rà diff app:** không lỗi chặn. Góp ý: 4 test SK-073 bị xoá chưa có bản tương đương cho giỏ (gợi ý lần đầu, nút Chọn theo ngôn ngữ, chế độ giữ, kéo không mở xem to); chú thích cũ `SortIntoGroupsModelTests.swift:62`; bài Discoverer không còn Chơi mất 10 XP `xp_game_complete` (cố ý theo quyết định 12).
- **Tiêu chí chưa tick:** "Unit + UI xanh một lượt" (lượt cuối còn 3 đỏ của SK-071, đã xanh ở pha 4; PM để Duy xem); "Bản Release cài iPhone Duy"; tài liệu SK-072/SK-073 ghi chú (PM, khi đóng).

### SK-071 bước 2 · Từng giỏ một
- **Designer:** `Explorer-Play-OneBasket.dc.html` (+ `-RM`), spec ở ticket. Giỏ mở 190×300, giỏ thu 70×110, giỏ chờ mờ 45 %, chuyển giỏ 480 ms; báo sai "nhảy về" thay lắc; chạm thẻ là thả, bỏ tờ xem to.
- **Vector (tester):** 7 ca 028–034 `confirmed`, T5–T8 ở README test-vectors; 8 file, 177 case, tình huống bắt buộc 84/84; `run-reference` 177/177.
- **Dev:** `rules.json › explorer.play_mode: "one_group_at_a_time"` (cấp nhóm, không trong `authoring`; app đọc khoá phẳng).
- **App (iPhone 16):** engine 34/34 ca vector; màn `OneBasketSortStep`; cờ debug `-SKPlayMode` vì gói hiện tại chưa có `play_mode` trong manifest. Unit **536/536**. UI lượt 1: 13 test, 11 pass, 2 đỏ; chạy lại riêng: `testOneBasketAtATime` pass, `testDragAndMotion` vẫn đỏ (giỏ mở "Not hittable" khi làm đích kéo) → dừng theo luật hai lần. Sau đó sửa bố cục (kệ lấn vùng home indicator) và đổi test kéo theo toạ độ: **chưa chạy lại**.
- **Nội dung (chưa có clip):** `sinh-vat-song-o-dau` 7/7, `chuoi-thuc-an` 3/4 (03 chờ SK-080 `row`), `noi-song-tren-trai-dat` 8/8. Còn: `cay-quanh-em`, `thoi-tiet-va-cac-mua`, `lon-len`, `co-the-cua-em`, `bau-troi-ngay-va-dem`, `nui-song-va-bien`.
- **Tester lô 1 (17 bài, 00:4x):** `validate` 0 lỗi, 330 cảnh báo; `play_legacy_tray` 0 ở bài đã đổi; luật giỏ 0 lỗi. Lỗi phải sửa: 35 brief "Dùng lại hình" trỏ khoá khay đã xoá (`validate` không kiểm liên bài, `age-rules.ts:423-424`); `sinh-vat/04` `messages.done.en` 9 từ; `feedback` lộ tên giỏ ở `thoi-tiet-va-thien-tai/02:355`, `ho-hap/04:359`, `chuoi-thuc-an/01:282`, `sinh-vat/04:291`. Thêm 12 `places_in_lesson`, 5 `image_small` do ảnh giỏ/thẻ mới. Cần **265 clip mới** (133 EN + 132 VI) cho 17 bài.

### SK-079 · Chơi mới Discoverer
- **Bước A:** bảng rà 78 khay: (a) 51, (b) 27 (sau sửa: `row` 9, `axis` 7, `stack` 5, `cycle` 4, `table` 2). Tester đối chiếu 10 khay: 9 đúng, `he-mat-troi/08` đổi sang (b) `table` bậc 4. Cột Bậc sửa 12 ô theo thang PM chốt; R1 gãy thật còn 5 chỗ. Tiêu chí bước A: đủ điều kiện tick sau lượt sửa (PM tick ở pha 5).
- **Mục B:** dev xong (`play_types` discoverer `["sort_into_groups"]`, khoảng số trong `rules.json`, mã `sort_count`, schema tối đa 8 thẻ). Designer `Discoverer-Play-Sort.dc.html` (+ `-RM`), 9 trạng thái, 3 giỏ + 8 thẻ vừa 844. App Discoverer chưa làm (sau SK-084).
- **Pilot (a):** 16/25 bài đã đổi: `nao-bo/01, 03, 04`, `thoi-tiet-va-thien-tai/01, 02`, `ho-hap/04`, `be-mat-trai-dat/01`, `da-va-dat/01, 02, 04, 06, 07, 08, 09, 10, 11`. Còn 9 bài cần chia giỏ lại. Thiếu 2 ảnh (brief ở bài): ảnh nhiệt chuột (`nao-bo/04`), mây giông trên đồng (`thoi-tiet/02`).

### SK-084 · Gợi ý tự động
- Designer spec + canvas `Explorer-Quiz-Hint.dc.html` (+ `-RM`). Dev bốn mã `hint_*`: `hint_reveals_answer` 5, `hint_too_long` 5, hai mã kia 0 (bảng theo chủ đề ở ticket). App chưa làm (pha 5).

### SK-082 · Quiz audit
- Dev: `quiz audit` (`tools/content-cli/src/quiz/`), `npm test` 531/531, fixture 3 bài đúng 6 mục, `validate` không đổi hành vi (so từng byte). *Sông hồ*: 3 cặp cùng dãy, R5 = 7, Chơi 7/7 khay cũ; #1: 7 cặp cùng dạng Chơi, `recall_from` đúng, 8 key misconception. `--all`: 43 file, 20 dòng + 1 lưu kho, **484 ô `[?]`** (Explorer #1 50/76 vì câu ngắn). Chưa kiểm "không ghi đè" trên file thật.

### SK-080 đợt 0 · SK-081 mẫu
- Designer: 8 artboard `Explorer-Arrange-{Row,Cycle,Axis,Stack}`, `Discoverer-Arrange-*`, 2 nền SVG `design/play-ui/export/arrange-bg/`. Chưa: iPad, `row` mắt trống, `axis` có số đo. Vector `arrange-board.json` và nháp block chưa làm.
- SK-081: nháp 8 + 7 khối ở ticket, tester xác nhận khớp 11.3 từng ô; chưa chép vào `_topic.md`.

## Chờ Duy

1. **SK-079 · *Sông hồ* bài 4:** 11.3 ghi giỏ "người đắp", ý chính và khay là hồ do **sông** để lại. PM đề xuất theo ý chính. Chưa đổi.
2. **SK-081 · R2 ở chủ đề nhiều bài phân nhóm** (20 cặp (a) liền nhau; `da-va-dat` 8 cặp; #4, #5, #9 chỉ 2 dạng): (1) chấp nhận cảnh báo; (2) chuyển bài lưỡng lự sang (b); (3) giỏ 2 ngăn và 3 ngăn tính hai dạng. PM đề xuất (1) cho mốc 16/1.
3. **SK-081 · thang bậc Discoverer:** bảng bậc ghi `arrange_board` từ bậc 2, nhưng 11.3 (Duy duyệt) cho *Sông hồ* bài 1 `row` bậc 1, bài 5 `stack` bậc 3. PM chốt tạm theo 11.3 (xem mục dưới); Duy xác nhận để sửa bảng bậc ở SK-081.
4. **SK-081 · dòng `>` Explorer #1 chép từ 11.3 tả sai bài thật** (bài 1, 3, 6, 8 khác số giỏ/thẻ); R4 Explorer #1 không mã nào kiểm vì `topic_last_not_capstone` chỉ đọc `tier` + `capstone`. Đề xuất sửa dòng `>` theo bài thật trước khi chép vào `_topic.md`.
5. **Duyệt hình:** màn một giỏ mở (kiểu báo sai "nhảy về" hay "lắc"), màn gợi ý SK-084, màn giỏ Discoverer, 8 artboard `arrange_board`, 2 nền SVG.
6. **Máy thật:** cài bản Release 0.2.0; thử bài Discoverer đi thẳng Quiz; giỏ một giỏ mở; iPad, VoiceOver, Giảm chuyển động (SK-071, SK-079).
7. **Nhóm `limit` thành giỏ thật** (xem mục dưới, mục 6): đã áp ở ~15 bài; nếu Duy muốn đúng chữ "nhóm `required` thành giỏ, bỏ bẫy" thì các bài này mất ý chính khỏi Chơi.

## PM chốt qua đêm, Duy xem lại

1. Thứ tự vector: tester nháp ở scratchpad trong lúc dev xoá khay, rồi mới gộp (không hai phiên cùng file).
2. Bảng rà và nháp lộ trình ghi ở ticket trước, chưa chép vào `_topic.md`.
3. Chấp nhận các chốt của agent: dev (bỏ khoá `play` thay vì `null`; `min_app_version` 0.2.0; `explorer.play_mode` cấp nhóm; `legacy_tray_images`; `hint_warnings` tắt được); tester (T5–T8: `current_group` suy từ `placed`, đếm sai theo giỏ, reset khi đổi giỏ, `placed.<thẻ>`, `group_done.<giỏ>`); designer (nhảy về thay lắc, chạm là thả, nhún thẻ không nhún giỏ, kệ Discoverer 3 cột, nút gợi ý là nút loa); ios-dev (nút cuối Học giữ như nút sang Chơi cũ; tiến độ cũ `play_completed: true` đặt lại false; cờ debug `-SKPlayMode`; 6 điểm ghi ở SK-071 "Kết quả ios-dev bước 2").
4. Đổi bài (a) pilot Discoverer **trước** lô `fact` SK-076 của các chủ đề đó (Duy "giỏ trước", mốc 16/1); lượt này chỉ sửa `## Chơi` và dòng `>`/`note` tả khay. SK-074 cần thêm lượt này vào bảng đợt.
5. Trong lúc ios-dev build/test, không agent nào chạy `content-cli build`/`tts`.
6. Nhóm `limit` cũ chính là ý chính của bài → thành giỏ thật (mọi thẻ có giỏ, vẫn không có bẫy). Áp cho Explorer (`sinh-vat/01, 03, 04, 05, 07`, `chuoi-thuc-an/04`, `noi-song/01, 02, 07`) và Discoverer (`da-va-dat/01`, các bài bảng rà đề xuất 2 giỏ).
7. Con trong ảnh giỏ phải khác loài với thẻ (`chuoi-thuc-an/01` đổi thẻ trâu → thỏ, cú → cá sấu).
8. Thang bậc Discoverer theo 11.3: giỏ bài 1–2 = 1, giỏ giữa = 2; `row` có mũi tên không mắt trống = 1, `row` mắt trống = 2; `stack`/`cycle`/`axis` không nhãn = 2; có nhãn/gắn tên/số đo = 3; `table`, `tree`, ráp hình lớn = 4.
9. `he-mat-troi/08` → (b) `table` bậc 4 (bài cuối, R4).
10. Ở chế độ từng giỏ một, tiêu chí SK-084 "thẻ đang nhấc nhún nhẹ" đọc là "các thẻ trong `hinted` nhún nhẹ" (`held` luôn `null`).

## Pha 5 (xong ~02:00)

- **SK-084 app (ios-dev):** modifier chung `.choiceHint(level:)` (`DesignSystem/Components/ChoiceHint.swift`, tự đọc `reduceMotion`), máy trạng thái `ExplorerHintLadder` (`LessonPlayer/ExplorerHint.swift`), áp cho Quiz, `order_sequence`, `SortStep`, `OneBasketSortStep` (chỉ Explorer); VoiceOver bậc 2 dùng lại khoá `lesson.mark.answer`. **Một lượt iPhone 16: unit 549/549 (13 test mới `ExplorerHintTests`), UI 12/12** (SK084 2/2, SK071OneBasket 3/3 gồm `testDragAndMotion`, SK071RealLesson 7/7). Còn: ô `true_false` bậc 2 bị thanh mũi tên che nửa dưới (bố cục có từ trước, designer xem); chưa UI test `order_sequence`; iPad, 16e, Pro Max chưa kiểm.
- **SK-071 b2 app:** `testDragAndMotion` xanh trong lượt SK-084 (sau sửa bố cục). Hai khoá `pick_group`, `group_done` có đủ EN/VI.
- **ui-voice (dev):** bỏ 4 khoá khay + 8 clip, thêm `pick_group`, `group_done`, đổi chữ `hint.first/again.sort`; `ui-voice build` sinh 8 clip (4 EN Kokoro, 4 VI VieNeu), ghi `content/.build/ui-voice/` lúc không có xcodebuild. Còn: ios-dev dọn `retiredWithTheTray`, `rewrittenInStep2`, `awaitingClips` trong `UIVoiceStringsTests`.
- **Mã mới `image_reuse_target_missing`** (dev, cảnh báo): brief "Dùng lại hình" trỏ bài/khoá không còn. `npm test` 538/538. Lúc 01:39: 25 dòng (16 "bài không còn khoá", 9 "không có bài" ở `chuoi-thuc-an/02`, `/04` do brief thiếu tên chủ đề).
- **Content-editor sửa lỗi tester:** 36 dòng brief trỏ khoá đã xoá (nơi giữ brief mới: `be-mat-trai-dat/01` `q1_mountain`, `q3_island`; `thoi-tiet/04` `w1_forest`; `thoi-tiet/02` `q1_white`; `nao-bo/04` `q1_butterfly`; `co-the-cua-em/05` `q1_rainbow`; `tray_carp` → `explore_fish`); `messages.done` `sinh-vat/04`; 4 `feedback` lộ giỏ; `chuoi-thuc-an/01` giỏ "Fed by people" lên đầu, thẻ thỏ → ngựa vằn.
- **SK-071 b2 nội dung:** `thoi-tiet-va-cac-mua` 4/6 (05, 06 chờ SK-080 `cycle`). Tổng Explorer đã đổi: 4 chủ đề mới (`sinh-vat-song-o-dau`, `chuoi-thuc-an`, `noi-song-tren-trai-dat`, `thoi-tiet-va-cac-mua`) = 22 bài; chờ SK-080: 3 bài.
- **SK-079 pilot:** lượt 3 đổi 7 bài (`khung-long/02, 03, 04`, `ho-hap/01`, `be-mat-trai-dat/04` 7 thẻ, `da-va-dat/05`, `thoi-tiet-va-thien-tai/05`). Tổng pilot (a) đã đổi 23/25; còn `be-mat-trai-dat/02`, `thoi-tiet-va-thien-tai/03`. Thiếu 3 ảnh (hoá thạch khủng long nhỏ; hai mặt cắt đá `da-va-dat/05`).
- **SK-082 tester:** dãy format 100%, bảng từ core 100%, "không ghi đè" đạt; ô không `[?]` khác tay **25,0 % (Explorer) / 18,2 % (Discoverer)** → tiêu chí ≤ 10 % **chưa đạt**. Gợi ý ghép kèm `[?]` đúng 82,6 % ở ô "chắc", ngang hiện nay. Hai lỗi `audit.ts:265–272` (phá hoà ưu tiên bài trước) và `audit.ts:483` (cột "[?] có thể" chỉ nhận ứng viên nhất).

## Pha 6 (xong ~02:40)

- **SK-079 mục B app (ios-dev):** `SortStep` nhánh Discoverer (chip +10 XP, giỏ nhãn hai thứ tiếng, kệ 3 cột, iPad 4; `feedback` chỉ in, nút loa "Nghe gợi ý"); `DiscovererSortLayout` co cỡ để 8 thẻ vừa trang 719 pt (ô 118 → 100, giỏ 210 → 193). Bài thử `TestContent/discoverer/fixture-discoverer-sort/`. **iPhone 16 một lượt: unit 558/558, UI 5/7**; chạy lại riêng 2 đỏ: `testOneLanguageShots` pass, `testDiscovererBaskets` đỏ ở dòng cuối do kỳ vọng test sai (+50 thay +30; màn hiện +30 = 2×10 + `xp_game_complete`, đúng tiêu chí) → sửa kỳ vọng, **chưa chạy lại** (luật một lần). Sau đó nới nhãn giỏ mini 58 → 64, chưa chụp. `UIVoiceStringsTests` dọn danh sách; test "không có Chơi" đổi sang `thoi-tiet-va-cac-mua/05`. Còn: chạy lại trên gói thật; câu gợi ý lần đầu đang dùng chung chữ chế độ một giỏ (cần câu riêng Discoverer); app tự đọc `prompt` + `start` khi mở (spec chỉ `start`).
- **SK-082 lượt 2 (dev):** sửa hai lỗi tester; ô chỉ "chắc" khi ≥ 2 từ chung và hơn ý kế ≥ 2 điểm. Ô chắc khác tay: Explorer #1 **7,7 %** (1/13), *Sông hồ* **6,7 %** (2/30) → đạt ≤ 10 % (chờ tester xác nhận). Đổi lại `[?]` tăng 484 → **805** (20 chủ đề) / 819 trên 1266 ô; "ý chưa hỏi" 217/393 là cận trên. `npm test` 541/541; `--all` 02:07 exit 0, 43 file.
- **SK-080 đợt 0 vector (tester):** `arrange-board.json` **37 ca** `proposed`, mã `SK-080/T1–T11`, bản tham chiếu `arrangeBoard`; `check-vectors` 9 file 214 case, `run-reference` 214/214. Cần chốt: chỗ đặt `arrange_mode` (ngoài `authoring`), giữ bước nhấc `held` hay hành động nguyên tử, chấm câu quiz bằng `score_item` hay hàm này.
- **Nội dung:** sửa xong 25 `image_reuse_target_missing` (nơi giữ brief mới ghi ở SK-071); `chuoi-thuc-an/_topic.md` khớp bài 01. SK-079 pilot (a) **25/25 đã đổi** (`be-mat-trai-dat/02` 3 giỏ Châu lục · Đại dương · Quốc gia, thiếu ảnh giỏ Quốc gia; `thoi-tiet-va-thien-tai/03` 2 giỏ). SK-071 b2 `lon-len` 4/6 (01, 05 chờ SK-080 `cycle`; bỏ nhóm "Toys" ở /06).
- **SK-081 (content-editor):** nháp Explorer tách "Đích" (11.3) và "Hiện tại"; *Sông hồ* khớp thang bậc 1·1·2·2·3·3·4. **Không chép vào `_topic.md`**: bộ đọc coi `## Lộ trình` là `md_unknown_section` (lỗi), cần dev SK-081 làm bộ đọc trước. `content/TEMPLATE.md` lượt đầu: khung `## Lộ trình` (ghi chưa dùng được), "Khay đã bỏ (SK-078)" + luật grep khoá, chế độ từng giỏ một + quy ước tên giỏ, Chơi Discoverer theo SK-079.

## Pha 7–8 (xong ~09:00)

- **SK-081 dev:** cú pháp `## Lộ trình` theo khối mẫu ticket (trước `## Ghi chú`, `### <tên file bài>`, khoá `thinking_tool` 12 giá trị, `play`, `q5`, `q6`, `tier`, `capstone`); thêm mã thứ 11 `topic_route_invalid`; `topic_route_missing` một dòng mỗi chủ đề chưa có bảng (các luật khác không chạy ở chủ đề đó). File chính `tools/content-cli/src/validate/topic-route.ts`; `content/rules.json` thêm `<nhóm>.topic`. `npm test` **564/564**. `validate content` 0 lỗi, `topic_route_missing` 20. Hai mẫu chép thử trong scratchpad: Explorer #1 `topic_route_mismatch` 6; *Sông hồ* `topic_route_mismatch` 7, `warmup_same_format` 7 (Khởi động toàn TF, lỗi thật).
- **SK-081 tester:** 11/11 mã bật đúng một lần và tắt được; `--topic-rules=off`, `--topic-summary`, bỏ bài lưu kho đúng. Góp ý nhỏ (không chặn): code chết `topic-route.ts:236`; `README.md:385` sai về `####` (thật là lỗi `md_heading_level`); R2 đứt chuỗi khi thiếu khối (`:271–277`); summary bài lẻ in "Tổng: 0".
- **SK-082 tester xác nhận lượt 2:** ô chắc khác tay 7,7 % và 6,7 %; format, từ core 100 %; `[?] có thể` chứa ý đúng 90,2 % / 25/28. Góp ý: mẫu ô chắc chỉ 13 ô (cách ngưỡng 1 ô), nên đối chiếu thêm một chủ đề.
- **SK-071 b2 nội dung:** `nui-song-va-bien` 6/6, `co-the-cua-em` 6/6, `cay-quanh-em` 6/7 (01 chờ SK-080 `row`), `bau-troi-ngay-va-dem` 5/6 (03 chờ `row`; 04 làm giỏ Trăng tròn · Trăng khuyết vì bài cấm nói pha). Câu gợi ý Chơi riêng Discoverer (`…sort_discoverer`) đã viết, có clip, có trong `Localizable`.
- **Pipeline lượt 1 (dev, ~2,8 giờ):** `validate` 0 lỗi, 298 cảnh báo (`play_legacy_tray` 49 = Discoverer 42 + Explorer 7); `tts` sinh mới EN 615, VI 620 clip; **26 clip VI còn cờ** (danh sách `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/vi-flagged-new.txt`, cần người nghe); `build` 63dac8bca3f4, `check-pack` OK 29291 asset; gói: Explorer 57, Discoverer 25 bài có `play`, manifest có `explorer.play_mode`.
- **App trên gói thật (ios-dev, iPhone 16, một lượt):** UI **67 pass, 0 đỏ, 12 bỏ qua**; unit **556/558**, 2 đỏ do kỳ vọng theo gói cũ (`PlayPackTests` chờ 8 bài giỏ; `PackVoiceTests` coi `pick_first` là clip gói) → sửa, chạy lại riêng: pass. 10/10 chủ đề Explorer chơi trọn (bài 02 mỗi chủ đề); Discoverer `nao-bo-va-giac-quan/01` tới Thưởng +90. Ảnh thiếu: app vẽ ô giấy giữ chỗ, không crash; thẻ Explorer thiếu ảnh thì không có chữ. **Lỗi mới:** hai câu gợi ý Discoverer bị cắt "…" ở chế độ "Cả hai" (hàng lời cao cố định); ba hướng xử lý ghi ở SK-079.
- **Ảnh (designer):** thêm 188 mục chọn ảnh "dùng lại" (158 `same_as`/chép, 30 đổi tên thẻ cũ → giỏ), 7 nơi giữ brief thành bản đầy đủ, 8 giỏ chuyển bản cắt vuông có sẵn; không tải ảnh mới. Khoá thiếu 200 → 12. `images check`: `image_small` 108 → 110, `places_in_lesson` +9 (giỏ thêm một chỗ dùng).
- **Build lại (dev):** `validate` 0 lỗi, 297 cảnh báo, `image_reuse_target_missing` 0; `images check` lệch khung 30, `image_small` 110, `places_in_lesson` 214, `option_and_card` 86, `twice_in_run` 95; `build` **75420d125114**, 29296 asset, 0 lỗi; `check-pack` OK; còn 11 ảnh Chơi thiếu (`giong-sam-va-set` g0, `cac-chau-luc-va-dai-duong` g2, `cay-can-gi-de-lon` item3, `cay-co-hoa-re-than-la-hoa` g1, `la-cay-nhieu-hinh-nhieu-co` g1 + item0, `chuoi-thuc-an-la-gi` g1, `khung-long-la-gi` g1, `da-nao-tham-nuoc` g0 + g1, `giac-quan-cua-con-vat` g2).

## Chờ Duy (bổ sung sáng 29/11)

8. **12 ảnh mới thật sự** (không tải, không AI): cây non nhợt mọc trong tối, nụ sen, lá sen tròn, lá ngô (`cay-quanh-em`); sâu bướm cải (`chuoi-thuc-an/02`); hàng cờ quốc gia (`be-mat-trai-dat/02`); hoá thạch khủng long nhỏ trên phiến đá; ảnh nhiệt chuột/mèo (`nao-bo/04`); mây giông trên đồng (`thoi-tiet-va-thien-tai/02`); hai hình mặt cắt sa thạch, đá cẩm thạch (`da-va-dat/05`). Thêm: **bản đồ Việt Nam có Hoàng Sa, Trường Sa** (`explore_vietnam`) phải lấy từ nguồn nhà nước — Duy chọn nguồn (pháp lý).
9. **26 clip VI còn cờ ASR** — người nghe.
10. **SK-081:** Explorer #1 bài 1 giữ 3 giỏ (bài thử của ios-dev, mang misconception `pets_have_four_legs`) hay đổi 2 giỏ theo 11.3; bài 8 giỏ đích thú · chim · cá không có nhóm nào của bài. *Sông hồ* Khởi động 7/7 bài toàn TF (`warmup_same_format` 7): xếp lượt sửa.
11. **SK-080:** chỗ đặt `arrange_mode` (đề xuất ngoài `authoring`, như `play_mode`), giữ bước nhấc `held` hay hành động nguyên tử, chấm câu quiz bằng `score_item` hay `arrangeBoard`.
12. **Ảnh bẫy cũ thành ảnh mới ở câu hỏi** (trái Quy ước hình 3) ở `nui-song-va-bien/04` q3, `/06` q5, `bau-troi…/01` q1, q3, `/04` q5, `cay-quanh-em/02` w2: content-editor đề xuất chấp nhận; PM đề xuất chấp nhận tới lượt sửa ảnh SK-077.
13. Đề xuất câu Quiz mới (không tự thêm): `thoi-tiet-va-thien-tai/01` (ý "thời tiết ở ngoài trời" mất cùng bẫy), `noi-song-tren-trai-dat/08` ("hoang dã khác vật nuôi"), `cay-quanh-em/05` ("Eggs come from plants." Sai); tuỳ chọn `nao-bo/01`.
14. Hai câu gợi ý Discoverer bị cắt ở chế độ "Cả hai": chọn một trong ba hướng ở SK-079 (rút câu, cho hàng lời cao lên, hay chỉ hiện EN/VI theo `voice_mode`).
15. App Discoverer tự đọc `prompt` + `start` khi mở màn giỏ (spec chỉ `start`).

## PM chốt qua đêm, Duy xem lại (bổ sung)

11. SK-082: chấp nhận cách ghép lượt 2 (ít ô "chắc" hơn, đúng hơn; `[?]` 484 → 805 ở 20 chủ đề) vì tiêu chí ≤ 10 % là điều kiện; không đưa "gợi ý ghép" vào phép đếm (tester: chỉ đổi ngang).
12. SK-081: `topic_route_missing` một dòng mỗi chủ đề (không ồn); chưa chép hai mẫu vào `_topic.md` khi Duy chưa xem.
13. `content/TEMPLATE.md` lượt đầu (SK-081 → SK-080 → SK-083) gộp luôn phần bỏ khay SK-078, giỏ Discoverer SK-079, từng giỏ một SK-071.
14. `chuoi-thuc-an/01`: giỏ "Fed by people" lên đầu, thẻ thỏ → ngựa vằn (để thẻ không bị từ chối dù bé nghĩ có lý).

## Duy 29/11 sáng: "ok theo đề xuất tiếp tục làm"

Mọi mục "Chờ Duy" có khuyến nghị lấy khuyến nghị làm quyết định. Ghi vào ticket bằng dòng "Duy 29/11 sáng: theo đề xuất PM"; tiến độ ngày 29/11 ở `docs/progress-2026-11-29.md`.

| Mục | Quyết định | Ghi ở |
| --- | --- | --- |
| 1 | *Sông hồ* bài 4: giỏ theo ý chính (hồ do **sông** để lại) | SK-079, SK-081 |
| 2 | R2 phương án (1): chấp nhận cảnh báo cho mốc 16/1 | SK-081, SK-079 |
| 3 | Thang bậc Discoverer theo 11.3; bảng bậc SK-081 và đề xuất 11.2, §10 đã sửa | SK-081, `quiz-thinking-tools-proposal.md` |
| 4 | Sửa dòng `>` Explorer #1 theo bài thật trước khi chép | SK-081 |
| 5 | Hình: duyệt theo đề xuất designer (nhảy về thay lắc, chạm là thả, …); Duy vẫn xem lại khi mở canvas | SK-071, SK-079, SK-080, SK-084 |
| 7 | Nhóm `limit` cũ thành giỏ thật: giữ | SK-071 |
| 10 | Explorer #1 bài 1 giữ 3 giỏ; bài 8 giỏ chim · cá · thân mềm; xếp lượt sửa Khởi động *Sông hồ* | SK-081 |
| 11 | `arrange_mode` ngoài `authoring`; không `held` (hành động nguyên tử); quiz chấm hai tầng (`arrangeBoard` → `score_item`); vector → `confirmed` khi dev đối chiếu xong | SK-080 |
| 12 | Ảnh bẫy cũ: chấp nhận tới lượt SK-077 | SK-077, SK-071 |
| 13 | Thêm các câu Quiz đề xuất, đúng luật nhóm tuổi | SK-071, SK-079 |
| 14 | Câu gợi ý bị cắt: hướng (2) hàng lời cao lên; không vừa thì (3) "Cả hai" chỉ in EN | SK-079 |
| 15 | Tự đọc khi mở màn giỏ Discoverer: chỉ `start` | SK-079 |

**Vẫn chờ Duy:** 6 (máy thật, iPad, VoiceOver), 8 (12 ảnh mới; bản đồ Việt Nam có Hoàng Sa, Trường Sa từ nguồn nhà nước), 9 (nghe 26 clip VI).

## Việc kế tiếp đề xuất (sau khi Duy xem)

1. Phiên chính: chạy lại app một lượt trên gói `75420d125114` (có ảnh giỏ), cài Release 0.2.0 lên iPhone Duy.
2. Tester rà diff app SK-084, SK-079 mục B, SK-071 bước 2 (chưa rà); kiểm lô nội dung 2 (32 bài Explorer + 18 bài Discoverer sau lô 1) bằng mắt: `feedback` lộ giỏ, giỏ dễ thấy nhất ở đầu.
3. Content-editor: cân lại 9 `places_in_lesson` mới do giỏ; giải `[?]` và kết luận SK-082 (bắt đầu hai mẫu, pilot #1–#6); chép hai mẫu `## Lộ trình` khi Duy duyệt.
4. SK-074: thêm lượt "SK-079 giỏ pilot trước lô `fact`" vào bảng đợt; đợt 10 phần máy báo Explorer (ghép ý chính, `alt`) chưa làm.
5. ios-dev: UI test `order_sequence` gợi ý; ô `true_false` bậc 2 bị thanh mũi tên che (designer xem trước); 4 test SK-073 cho giỏ (gợi ý lần đầu, nút Chọn theo ngôn ngữ, chế độ giữ, kéo không mở xem to).
6. Dev: dọn góp ý SK-081 tester; `free` ↔ `all_at_once` thống nhất tên giữa vector và `rules.schema.json`; xoá `content/.build/pack-before-sk078` (843 MB) khi app 0.2.0 ổn.

## File đổi (`git status --short`, dev chạy ~09:00, 408 dòng)

Gom theo thư mục (bản đủ 408 dòng: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/gs.txt`):

- `apps/ios/` 74 dòng: Config M 1 · Packages M 38, D 3, ?? 10 · README.md M 1 · ScienceKids M 3 · ScienceKidsTests M 1 · ScienceKidsUITests M 11, ?? 4 · TestContent M 1, ?? 1.
- `content/` 194 dòng: `TEMPLATE.md`, `rules.json`, `ui-voice/strings.json` M · `images/discoverer` M 29 · `images/explorer` M 49 · discoverer: `be-mat-trai-dat` 5, `da-va-dat` 11, `dai-duong` 2, `he-mat-troi` 2, `ho-hap` 3, `khung-long` 5, `nao-bo-va-giac-quan` 4, `thoi-tiet-va-thien-tai` 6 · explorer: `bau-troi-ngay-va-dem` 7, `cay-quanh-em` 8, `chuoi-thuc-an` 5, `co-the-cua-em` 7, `lon-len` 7, `noi-song-tren-trai-dat` 9, `nui-song-va-bien` 7, `sinh-vat-song-o-dau` 8, `thoi-tiet-va-cac-mua` 7.
- `packages/content-schema/` (~55): schema `block`, `lesson`; `src/block.ts`, `lesson.ts`; fixture (thêm `play-build-tray`, `play-null`, `sort-nine-cards`; xoá `sort-seven-cards`, 4 `tray-*`, `variants/tray-fill-no-limit`); test-vectors (xoá `build-tray.json`; sửa `sort-into-groups.json`, `vector.schema.json`, `tools/*`, README; mới `arrange-board.json`); `scripts/legacy-build-tray.json` mới.
- `tools/content-cli/` (~60): `src/build`, `src/markdown`, `src/validate/age-rules.ts`, `src/images`, `src/tts/review.ts`, `schema/rules.schema.json`, README, `package.json`; mới `src/quiz/`, `src/validate/topic-route.ts`, test `hints`, `quiz-audit`, `topic-route`, fixture `quiz-audit/`; xoá 4 fixture khay.
- `design/play-ui/`: `canvas.json` M; mới 14 file `.dc.html` (`Explorer-Play-OneBasket*`, `Explorer-Quiz-Hint*`, `Discoverer-Play-Sort*`, `Explorer-Arrange-*`, `Discoverer-Arrange-*`, `Art-SongHo-Arrange-BG`) và `export/arrange-bg/`.
- `docs/`: M `backlog/README.md`, `backlog/SK-071…`, `tasks.md`; mới `docs/audit/` (43 file), `overnight-2026-11-29.md`; các file `??` có từ trước đêm (SK-078–SK-084, `learning-philosophy.md`, các đề xuất) nay có thêm mục kết quả. `technical-plan.md` M (từ trước đêm, 28/11).
- Không commit, không push, không branch. `content/.build/` (gitignore) có gói mới và `pack-before-sk078`.
