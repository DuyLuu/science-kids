# SK-089 · Kiểm phần chưa ai xem tận mắt của bản 0696bc3

Trạng thái: review (tester kiểm xong vòng 3 01/12: ĐẠT, không còn lỗi chặn; còn góp ý G1–G5) · Ngày: 2026-12-01 · Phụ trách: tester (kiểm) → ios-dev (sửa lỗi chặn) · Tester: tester · PM nghiệm thu
Nguồn: commit `0696bc3` (danh sách bài có ảnh từng bài, thẻ bài kế nổi lên, ngón cái Đúng/Sai mới, thẻ bay một cung vào giỏ không nhảy đĩa), `707c058` (spec danh sách bài, ngón cái phẳng), SK-071, SK-079, SK-084, SK-060; `docs/explorer-device-review.md`.

## Mục tiêu
Duy đang review bản Explorer trên iPhone; tester xem tận mắt các phần của `0696bc3` mà chưa ai chạy, để lỗi lộ ra trước khi Duy gặp.

## Phạm vi
1. **Đường bay thẻ vào giỏ** ở ba chỗ: (a) Explorer một giỏ một lúc (`OneBasketSortStep`); (b) Discoverer mọi giỏ một lúc (`SortStep` nhánh Discoverer); (c) chọn giỏ từ màn phóng to (nút Chọn). Mỗi chỗ: thẻ bay một cung, không nhảy đĩa, đáp đúng giỏ, nảy nhẹ; thẻ sai về chỗ.
2. **Giảm chuyển động** bật: ba chỗ trên không bay, không nảy (thẻ hiện ở giỏ hoặc mờ dần); gợi ý SK-084 vẫn có, bàn tay đứng yên.
3. **Danh sách bài của chủ đề**: mỗi bài có ảnh nhỏ (hoặc ô giữ chỗ khi thiếu); thẻ bài kế nổi lên; **cuộn tới bài kế khi bài kế ở xa** (ví dụ chủ đề 14 bài *Đá và đất* với tiến độ ở bài 10+, hoặc Explorer #1 khi đã xong 6 bài).
4. **Đúng/Sai Discoverer**: ô ngón cái lên/xuống mới ở Quiz và Khởi động Discoverer; chữ, màu, VoiceOver "Đúng"/"Sai".
5. **VoiceOver** (Accessibility Inspector hoặc `XCUIElement` label): thẻ bài trong danh sách đọc tên bài + trạng thái; ô Đúng/Sai; giỏ không lộ đáp án.
6. **iPad** (một lượt): danh sách bài, giỏ Explorer, giỏ Discoverer, Đúng/Sai vừa một màn.
7. **iPhone màn nhỏ** (một lượt): như iPad.
8. Gộp việc còn lại của SK-060: chạy bộ UI test một lượt trên iPhone 16 với gói hiện tại.

## Ngoài phạm vi
Máy thật (Duy làm); sửa nội dung bài; đổi thiết kế (ghi ở Thảo luận → designer).

## Luật chạy
Mỗi lúc chỉ một simulator đang bật. Lượt chính trên **iPhone 16**. iPad (iPad Air hoặc iPad 11 inch có sẵn) và iPhone nhỏ (iPhone SE 3rd gen hoặc iPhone 16e có sẵn) mỗi máy **một lượt ngắn**, tắt máy trước khi bật máy kế. Không dùng iPhone 16 Pro. Không chạy `content-cli build`/`tts` trong lúc này. Ảnh chụp để ở scratchpad, đường dẫn ghi trong ticket.

## Tiêu chí nghiệm thu
- [x] Bảng kết quả 7 mục phạm vi × máy (iPhone 16, iPad, iPhone nhỏ), mỗi ô đạt / lỗi, kèm ảnh chụp hoặc tên test. (2 ô "chưa kiểm được", có lý do)
- [x] Mỗi lỗi có bước tái hiện, bài:bước, mức chặn / không chặn.
- [x] Bộ UI test iPhone 16: số pass/fail/skip lấy từ output `xcodebuild` (dán dòng tổng).
- [x] Lỗi chặn được ios-dev sửa và tester kiểm lại riêng test/màn đó (tối đa 3 vòng). — không có lỗi chặn, không cần vòng nào
- [x] Không thêm simulator nào ngoài ba máy trên; không dùng iPhone 16 Pro.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở
- Phụ thuộc: không. Chạy song song SK-090 (designer không dùng simulator).
- Quyết định (PM 01/12): kiểm iPad và iPhone nhỏ bằng simulator tuần tự, một máy một lúc, vì Duy giao kiểm iPad và màn nhỏ và luật "một simulator" là về số máy bật cùng lúc; lượt chính vẫn iPhone 16.

## Kết quả tester (01/12, tester)

Máy đã dùng (tuần tự, mỗi lúc một máy, tắt máy trước khi bật máy kế; không dùng iPhone 16 Pro):
**iPhone 16** `3E0435D8` (393×852 pt) → **iPad Air 11-inch (M3)** `9AE0EA6E` → **iPhone 16e** `2E10C0BA` (390×844 pt). Cả ba đã `xcrun simctl shutdown`.
Ảnh và log: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk089/` (thư mục `shots/`, `shots-ipad/`, `shots-16e/`, `frames/`, `flight.mov`, `ui-iphone16.log`, `ui-ipad.log`, `ui-16e.log`).

### Bảng 7 mục × máy

| # | Mục | iPhone 16 | iPad Air 11" | iPhone 16e | Bằng chứng |
| --- | --- | --- | --- | --- | --- |
| 1a | Đường bay · Explorer một giỏ (`OneBasketSortStep`) | **đạt** (xem từng khung hình) | đạt (test) | đạt (test) | `flight.mov` 66,3–66,9 s → `frames/arc_01.png`, `frames/land_01.png`; `BasketFlyUITests/testTapFliesIntoOpenBasket` pass (iPhone 16, iPad); `SK071OneBasketUITests/testOneBasketAtATime`, `testDragAndMotion` pass |
| 1b | Đường bay · Discoverer mọi giỏ (`SortStep`) | **đạt** (xem từng khung hình) | đạt (test) | đạt (test) | `flight.mov` 92,3–93,0 s → `frames/disc2_01.png`; `SK079DiscovererSortUITests/testDragWithMotion` pass (iPhone 16, iPad), `testDiscovererBaskets` pass (3 máy) |
| 1c | Đường bay · chọn giỏ từ màn phóng to (nút Chọn) | **chưa kiểm** | chưa kiểm | chưa kiểm | không có UI test nào đi đường này với chuyển động **bật** (`SK071SortUITests/testSortIntoBaskets` và `SK071RealLessonUITests` đều `reduceMotion: true`); agent không chạm tay được (xem "Chưa kiểm được") |
| 2 | Giảm chuyển động (không bay, không nảy; gợi ý vẫn có) | đạt **theo test + code**, chưa xem mắt | đạt theo test | đạt theo test | `SK071RealLessonUITests/testReduceMotionIsImmediate`, `SK079.../testDiscovererBaskets` (chạy với `-SKReduceMotion`), `SK084ExplorerHintUITests/testReduceMotionStillHints`, `GalleryUITests/testReplayDoesNothingWhenMotionIsReduced` — tất cả pass; code: `SortStep.drop`/`answerZoomSort`/`OneBasketSortStep.tap` đều `if reduced { answer… }`, `BasketNod` bỏ qua khi `reduced` |
| 3 | Danh sách bài có ảnh + thẻ bài kế nổi | **đạt** | **đạt** | **đạt** | `shots/iphone-16-5-topic.png`, `shots/iphone-16-5-topic-bottom.png`, `shots-ipad/ipad-air-11-inch-m3-ipad-05-topic-portrait.png`, `shots-16e/iphone-16e-ipad-05-topic-portrait.png` — ảnh 68/84 (iPad 84/112), bo 8/10, thẻ "HỌC TIẾP" có bóng vàng hoè, đĩa play 48/56, dòng phụ "Bài n · ~8 phút" |
| 3b | Cuộn tới bài kế khi bài kế ở xa | **chưa kiểm** | chưa kiểm | chưa kiểm | không dựng được trạng thái "đã xong 9 bài" (xem "Chưa kiểm được") |
| 4 | Đúng/Sai Discoverer (ngón cái mới) | **đạt** | **đạt** | đạt | `02-discoverer-tf.png` (EN: TRUE/FALSE), `03-discoverer-tf-vi.png` (ĐÚNG/SAI), `ipad-discoverer-tf.png`, `16e-discoverer-tf.png`; Explorer để đối chiếu: `04-explorer-tf-vi.png` (có câu hướng dẫn ngón cái, Discoverer không có — xem Thảo luận) |
| 5 | VoiceOver | **một phần** | một phần | một phần | nhãn ô Đúng/Sai = "ĐÚNG"/"SAI" (`DiscovererQuestionStep.swift:638` `.accessibilityLabel(trueFalseWord…)`); thẻ bài đọc "Bài n: tên…" (`TopicScreen.swift:469-480`, khoá `topic.lesson.*_a11y` đủ `en`+`vi`), ảnh thu nhỏ `accessibilityHidden(true)` (`TopicScreen.swift:553`); giỏ không lộ đáp án: `SK054ChoiceVoiceOverUITests` (4 test) và `SK079.../testDiscovererBaskets` pass. **Chưa bật VoiceOver thật** (xem "Chưa kiểm được") |
| 6 | iPad một lượt | — | **đạt, 1 test fail** (L3) | — | 9 test chạy: `Executed 9 tests, with 1 failure (0 unexpected) in 491.199 seconds` (`ui-ipad.log`) |
| 7 | iPhone màn nhỏ một lượt | — | — | **đạt nhưng không phải màn nhỏ thật** | iPhone 16e là 390×844 pt (iPhone 16: 393×852) → gần như cùng khung; máy 375×667 (SE) **không có sẵn** và ticket cấm thêm simulator. 3 test: `Executed 3 tests, with 0 failures (0 unexpected) in 254.924 seconds` (`ui-16e.log`) |
| 8 | Bộ UI test iPhone 16 (SK-060) | xem dòng tổng | — | — | `ui-iphone16.log` |

Dòng tổng của `xcodebuild` trên iPhone 16 (bundle `ScienceKidsUITests`, gói nội dung hiện tại, một lượt):

```
Test Suite 'ScienceKidsUITests.xctest' failed at 2026-12-01 09:47:09.483.
	 Executed 90 tests, with 9 tests skipped and 3 failures (2 unexpected) in 5958.241 (5958.352) seconds
```

9 test skip (đúng như thiết kế): `GalleryUITests/testReplayDoesNothingWithSystemReduceMotion`, `IPadLayoutUITests/testRotationKeepsTheQuizState`, `LessonUITests/testGoldenPathWithSystemReduceMotion`, `SK047FlowUITests/testSK062RunThrough`, 4 test `SK047ShotsUITests` (bài đã lưu kho), `SK061SkyRunUITests/testSkyTopicRun` (thiếu `SK_SHOT_DIR`).

### Lỗi

**L1 · không chặn · do `0696bc3` · "đáp hai lần" khi thẻ vào giỏ**
Bước tái hiện: Explorer một giỏ, bài `sinh-vat-song-o-dau` 03 "Đang sống, đã chết, chưa từng sống" (`-SKOpenLesson fb0322fc-…`), chuyển động bật → chạm một thẻ đúng. Mong đợi: thẻ bay một cung rồi **biến thành** đĩa trong giỏ, một lần đáp. Thực tế: thẻ (ô vuông) đáp xuống chỗ đĩa, **biến mất hẳn một khung hình** (lid trống), rồi đĩa tròn mới *pop* to dần vào chỗ đó → mắt thấy hai lần đáp.
Bằng chứng: `frames/land_01.png` (15 khung 30 fps, cửa sổ 66,60–67,10 s của `flight.mov`): khung 12 còn thẻ vuông, khung 13 trống, khung 14 đĩa mờ nhỏ, khung 15 đĩa đủ cỡ có vòng lá tre.
File: `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/OneBasketSortStep.swift:1055` và `SortBasket.swift:48` (`disc(card).motion(Tokens.Motion.Preset.pop)`). Trùng đúng điều designer đoán ở SK-090 ("đĩa đến bằng đường bay hiện ngay, không `pop`") — nay đã có ảnh chứng minh.

**L2 · không chặn · KHÔNG do `0696bc3` · `LessonUITests/testScreenshots` fail**
`apps/ios/ScienceKidsUITests/LessonUITests.swift:561` chạm button `lesson.reward.card`, nhưng màn Thưởng đặt id đó lên một *container* trợ năng, không phải button (`apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/RewardStep.swift:155`). Log: `failed - no button lesson.reward.card after 5 s; on screen: buttons ["lesson.reward.cards", "lesson.reward.home", "listen.reward.card", "listen.vi.reward.card"]`. `RewardStep.swift` đổi lần cuối ở `026f23d`, test đổi lần cuối ở `d698731` → lỗi có từ trước commit này. Ảnh `shots/iphone-16-13-reward.png` vẫn chụp được, các ảnh sau đó (`13-reward-card-back`, `13-reward-bottom`) thì không.

**L3 · không chặn · KHÔNG do `0696bc3` · iPad: nút ở phiếu kết quả hẹp hơn khung giấy**
`IPadLayoutUITests.swift:190`: `XCTAssertEqualWithAccuracy failed: ("483.5") is not equal to ("544.0") +/- ("2.0") - result button as wide as the frame content: (198.5, 1082.0, 483.5, 65.0)`. Nút `lesson.result.next` rộng 483,5 pt thay vì 544 (khung giấy 600 − 2×28). Nguồn nghi: `.padding(.trailing, metrics.gridTrailingInset)` trong `DiscovererQuestionStep.swift` (file đổi lần cuối ở `d698731`). Bước tái hiện: iPad, bài mẫu Discoverer, trả lời đúng câu quiz thứ hai → xem phiếu kết quả.

**L4 · lỗi của tester, không phải lỗi app** — 2 test `AudioUITests/testEveryListenButtonAndWordSpeaks{English,Vietnamese}` fail vì `TEST_RUNNER_SK_SCREENSHOT_DIR` trỏ tới thư mục **chưa tồn tại** (`Error … "iphone-16-audio-en-09-learn.png" doesn't exist`, `AudioUITests.swift:212`). Tester đã tạo thư mục giữa lượt chạy nên các test sau không dính; theo luật "chạy một lần" **không chạy lại** hai test này. Hai test này nằm trong "3 failures (2 unexpected)" ở dòng tổng.

### Góp ý (không chặn)

- `LessonCovers.candidates` chỉ lấy ảnh của `explore_groups` và `sentence_card`, bỏ `word_list`, trong khi spec 2.4 nói "rồi tới **mọi** `image.asset` khác trong khối". Tester viết bản đối chiếu hai luật trên gói hiện tại (`scratchpad/sk089/cover-rule-diff.py`): **142/142 bài trùng kết quả**, nên hôm nay không lệch; sẽ lệch khi có bài mà Học chỉ có ảnh trong `word_list`.
- Hai bài duy nhất không có ảnh thu nhỏ trong gói: `an-uong-lanh-manh` bài 1, bài 2 (chủ đề đã lưu kho, không lên danh mục) → ô giấy lõm có số chưa xem được trên máy.
- Màn Đúng/Sai **Discoverer** không có câu hướng dẫn "Đúng thì chạm ngón tay cái chỉ lên…" (Explorer có, xem `04-explorer-tf-vi.png`). Cố ý hay thiếu? → PM / content-editor.
- Gói `da-va-dat` có 19 bài với `order` trùng (4, 6, 9, 10) như spec 2.5 đã ghi; danh mục chỉ lấy 14 bài theo `lesson_id` nên màn Chủ đề không sai, nhưng số "Bài n" của gói và của danh mục lệch nhau.

### Chưa kiểm được (và vì sao)

1. **1c (chọn giỏ từ màn phóng to) và 3b (cuộn tới bài kế ở xa), VoiceOver thật.** Máy này **không cấp quyền Accessibility cho osascript** (`System Events got an error: osascript is not allowed assistive access (-1719)`), nên agent không chạm/vuốt được trên simulator; mọi thao tác phải đi qua XCUITest, mà ticket cấm sửa `apps/ios` (vùng ios-dev) nên tester không thêm test mới. Ngoài ra mọi test đang có đều khởi động với `-SKResetProfile YES`, nên không gieo được `history.json` để "bài kế" nằm xa (ví dụ *Đá và đất* 14 bài, xong 9 bài). Đề xuất ở Thảo luận.
2. **Màn hình nhỏ thật (375×667).** Không có iPhone SE trên máy; ticket cấm thêm simulator. iPhone 16e chỉ nhỏ hơn iPhone 16 3×8 pt.
3. **Máy thật** (ngoài phạm vi, Duy làm).

## Kết quả tester vòng 2 (01/12)

Kiểm bản sửa của ios-dev cho SK-089 (L1, L2, L3, cờ Debug `-SKOpenTopic`/`-SKSeedProgress`, probe `lesson.play.sort.flown`, test mới) và SK-090 (1) (bay 420 ms trên regular width). Chưa commit; diff đang nằm trong cây làm việc.

Máy (tuần tự, mỗi lúc một máy, đã `shutdown` cả hai; không dùng iPhone 16 Pro): **iPhone 16** `3E0435D8` → **iPad Air 11-inch (M3)** `9AE0EA6E`.
Log: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk089b/iphone16.log`, `…/sk089b/iphone16-retry.log`, `…/sk089b/ipad.log`; ảnh `…/sk089b/shots/`, `…/sk089b/shots-ipad/`.

### Dòng tổng `xcodebuild` (nguyên văn)

Lượt 1 — iPhone 16, 9 target unit + 7 bộ UI:

```
Test Suite 'ScienceKidsUITests.xctest' failed at 2026-12-01 11:16:19.019.
	 Executed 22 tests, with 2 failures (1 unexpected) in 1669.300 (1669.334) seconds
Failing tests:
	BasketFlyUITests.testTapFliesIntoOpenBasket()
	LessonUITests.testScreenshots()
	SK089DeviceGapsUITests.testZoomPickFliesIntoBasketWithMotion()
** TEST FAILED **
```

Unit (Swift Testing, 8 bundle, tất cả xanh): `Test run with 61 tests passed` (DesignSystemTests), `38` (ContentModelTests), `36` (LessonEngineTests), `62` (ContentKitTests), `256` (LessonPlayerTests), `23` (AudioKitTests), `22` (ProfilesTests), `18` (SyncTests). **`ScienceKidsTests` không chạy được ở lượt 1**: `Testing failed: Invalid device state … Failed to install or launch the test runner (Mach error -308 – server died)`; `BasketFlyUITests.testTapFliesIntoOpenBasket` cũng chết lúc mở app vì lỗi này (`Restarting after unexpected exit…`, nên không nằm trong 22 test).

Lượt 2 — iPhone 16, chạy lại đúng phần đỏ/chưa chạy (một lần, để phân biệt chập chờn):

```
Test Suite 'ScienceKidsUITests.xctest' failed at 2026-12-01 11:22:30.921.
	 Executed 3 tests, with 2 failures (0 unexpected) in 122.810 (122.815) seconds
Failing tests:
	LessonUITests.testScreenshots()
	SK089DeviceGapsUITests.testZoomPickFliesIntoBasketWithMotion()
** TEST FAILED **
```

`ScienceKidsTests`: `Test run with 102 tests passed after 3.535 seconds` (xanh). `BasketFlyUITests.testTapFliesIntoOpenBasket`: `Executed 1 test, with 0 failures` → lỗi lượt 1 là lỗi simulator, không phải lỗi app.

Lượt 3 — iPad Air 11-inch (M3), `IPadLayoutUITests` + `BasketFlyUITests`:

```
Test Suite 'ScienceKidsUITests.xctest' passed at 2026-12-01 11:31:07.225.
	 Executed 4 tests, with 0 failures (0 unexpected) in 319.935 (319.941) seconds
** TEST SUCCEEDED **
```

### Kết quả từng việc

| Việc | Kết quả | Bằng chứng |
| --- | --- | --- |
| **L1** bỏ `pop` của đĩa đến bằng đường bay | **đạt theo code, chưa có test nào xác nhận** | `SortBasket.swift:346-360` `DiscArrival(flew:)`, dùng ở `SortBasket.swift:50` và `OneBasketSortStep.swift:1061`; `flownIn` được chèn trước `then()` nên đĩa hiện trong cùng một lần cập nhật với lúc thẻ bay biến mất (hết khung trống). Probe `lesson.play.sort.flown` **chưa được chạm tới**: `SK089DeviceGapsUITests` fail ở dòng 50, trước khẳng định probe ở dòng 55 (xem L5) |
| **L2** `testScreenshots` không chạm `lesson.reward.card` nữa | **chưa kết luận được** | Sửa ở `LessonUITests.swift:563` đúng hướng, nhưng test nay chết sớm hơn ở bước Chơi (xem L6), không tới được màn Thưởng |
| **L3** nút phiếu kết quả rộng bằng khung giấy trên iPad | **đạt** | `IPadLayoutUITests/testScreensAndScreenshots` pass trên iPad (khẳng định `button.width == 544 ± 2` ở `IPadLayoutUITests.swift:190`); `testRotationKeepsTheQuizState`, `testHomeTouchTargetsBothWays` cũng pass |
| **L3 không đổi iPhone** | **đạt** | `metrics.isRegular` = `horizontalSizeClass == .regular` (`LayoutMetrics.swift:47`); `Info.plist:53-56` iPhone chỉ Portrait → iPhone luôn compact, nhánh `if metrics.isRegular` không bao giờ chạy. iPhone 16: không test nào của phiếu kết quả Discoverer đỏ |
| **Cờ Debug chỉ ở DEBUG** | **đạt** | `LaunchOptions.swift:75-105`: toàn bộ thân `init` nằm trong `#if DEBUG`, nên bản Release `openTopic = nil`, `seedProgress = 0`; `openSeededTopic` chỉ chạy khi `openTopicAtLaunch != nil` (`AppModel.swift:181-182`). `PlayProbe` (và `sortFlown`) nằm trong `#if DEBUG` `PlayDragParts.swift:127`, chỗ gọi cũng `#if DEBUG` (`SortStep.swift:211-218`) |
| **`-SKOpenTopic` + `-SKSeedProgress` (3b)** | **đạt** | `SK089DeviceGapsUITests/testTopicScrollsToFarNextLesson` pass trên iPhone 16 (bài kế ≥ 11, thẻ nằm trọn trong màn, `isHittable`) |
| **`flownIn` không rò** | **đạt** | `@State` của `SortStep`/`OneBasketSortStep`; mỗi bài chỉ có một bước `.play` (`LessonPlayerView.swift:109-128`), rời bước là view mất, state reset. Chỉ chèn trong `fly`/`flyIn` (`SortStep.swift:899`, `OneBasketSortStep.swift:776`), hai hàm này chỉ dùng cho đường bay vào giỏ; nhánh thiếu khung `guard` thoát trước khi chèn nên vẫn `pop` đúng như spec |
| **SK-090 (1)** bay 420 ms regular / 340 ms compact | **đạt** | `PlayDragParts.swift:38-45`; unit `BasketFlightTests/tapFlightIsLongerOnRegularWidth` pass (trong 256 test của LessonPlayerTests); dùng ở `SortStep.swift:691` và `OneBasketSortStep.swift:589`, `flightFromDrop` giữ 0.26 ở cả hai (`SortStep.swift:866`, `OneBasketSortStep.swift:829`). iPad: `BasketFlyUITests` pass với 420 ms |

### Đối chiếu số trong code với cột "Spec duyệt" (SK-090, bảng ở cuối SK-071/SK-079)

| Thông số | Spec duyệt | Code hôm nay | |
| --- | --- | --- | --- |
| Hình đường bay | một cung bậc hai, khống chế giữa, trên đầu cao hơn | `FlightPath.control/point` (`PlayDragParts.swift:90-101`) | khớp |
| Độ cao cung | 22 %, tối đa 56 pt | `flightArc 0.22`, `flightArcMost 56` (`:47-48`) | khớp |
| Bay khi chạm | 340 ms compact, 420 ms regular | `flightCompact 0.34`, `flightRegular 0.42`, `flight(isRegular:)` (`:38-45`) | khớp |
| Bay khi thả | 260 ms mọi cỡ | `flightFromDrop 0.26`, không phân cỡ | khớp |
| Đường cong | `timingCurve(0.45, 0, 0.25, 1)` | `flightAnimation` (`:54-56`) | khớp |
| Cỡ / nghiêng khi bay | 1 hoặc 1,08 / 0,7 → cỡ đĩa; −3° → 0° | `liftScale 1.08`, `overTrayScale 0.7`, `liftTilt -3`, `landScale = disc/home.width` | khớp |
| Đĩa nhường chỗ | 240 ms ease-in-out | `SortBasketLook.discShift 0.24` (`SortBasket.swift:275`), `OneBasketMetrics.discShift 0.24` (`OneBasketSortStep.swift:971`) | khớp |
| Đĩa đến bằng đường bay | hiện ngay, không `pop`; `pop` chỉ cho nhánh thiếu khung | `DiscArrival(flew:)` | khớp |
| Nảy giỏ | 1,04 neo đáy | `basketNod 1.04`, `anchor: .bottom` (`PlayDragParts.swift:49, 116`) | khớp |
| Thời lượng nảy | 300 ms, **về đúng 1** | `basketNodDuration 0.3`, 0.12 cubic + 0.18 `SpringKeyframe` | **không khớp — xem L5: dừng ở 1,0136, không về 1** |
| Trượt về chỗ | 280 ms, `timingCurve(0.2, 0.8, 0.2, 1)` | `slideBack 0.28` (`:26`), `SortStep.swift:917` | khớp |
| Giảm chuyển động | không bay, không nảy, không dịch, **không `pop`** | `KeyframeMotion` trả `.identity` khi `reduced` (`KeyframeMotion.swift:66-76`), `BasketNod` bỏ qua, `.animation(reduced ? nil : …)` | khớp |

### Lỗi

**L5 · lỗi (không chặn) · có từ `0696bc3`, không phải của bản sửa hôm nay · giỏ không trở về cỡ 1 sau khi nảy**
Bước tái hiện: Explorer/Discoverer màn giỏ, chuyển động bật, chạm một thẻ đúng (hoặc chọn giỏ ở màn phóng to) → chờ hơn 2 s rồi đo khung của nút giỏ.
Mong đợi: sau 300 ms giỏ về đúng cỡ cũ (spec SK-090 "lên 120 ms, về 180 ms", về 1).
Thực tế: giỏ **đứng lại ở scale 1,0136** và ở nguyên đó (neo đáy, nên mép dưới không đổi). Đo hai lần, hai thời điểm khác nhau (t = 20,84 s và t = 25,04 s của hai lượt chạy), ra **đúng cùng một con số đến 15 chữ số** → không phải đang chạy animation mà là trạng thái dừng:
`(20.0, 281.0, 109.33333333333331, 174.0) → (19.257137438119543, 278.63552282133173, 110.81905845709426, 176.36447717866827)` (110,819/109,333 = 176,364/174 = 1,013589).
Nguyên nhân: `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/PlayDragParts.swift:118-121` — `SpringKeyframe(1, duration: basketNodDuration * 0.6)` = 180 ms, trong khi spring mặc định của `SpringKeyframe` có response 0,5 s (tắt tới hạn): sau 180 ms mới đi được ~66 % quãng đường, còn lại 34 % × 0,04 = **0,0136**; keyframe track hết giờ nên giá trị đóng băng ở đó. Con số tính tay trùng đúng số đo trên máy.
Hệ quả: mỗi lần một thẻ vào giỏ, giỏ (và đĩa, nhãn bên trong) to thêm ~1,4 % và ở nguyên; `SK089DeviceGapsUITests.swift:49-50` ("giỏ không xê dịch") đỏ vì chuyện này, **không phải vì đường bay**.
Đề xuất (ios-dev chọn): dùng `CubicKeyframe(1, duration: 0.18)` cho đoạn về, hoặc `SpringKeyframe(1, duration: 0.18, spring: .snappy(duration: 0.18))`, hoặc kéo dài đoạn spring. → designer xác nhận "giấy không đàn hồi": chọn cubic là gần spec nhất.

**L6 · lỗi (không chặn) · chưa rõ nguyên nhân · `LessonUITests/testScreenshots` đỏ ở bước Chơi**
`apps/ios/ScienceKidsUITests/PlayDrag.swift:59` (báo ở `LessonUITests.swift:528`): `XCTAssertTrue failed - tray_east_sea in its basket (sample lesson)` — chạm thẻ `tray_east_sea`, màn phóng to mở, chạm giỏ nhỏ `tray_sea`, rồi thẻ **vẫn còn trên kệ** sau 3 s (log `iphone16-retry.log` t = 49,5 → 56,0 s). Các thẻ trước đó của cùng bài vào giỏ bình thường.
Vòng 1 hôm nay test này chết sớm hơn (lỗi tester, xem L7) nên chỉ có **một** quan sát; theo luật "chạy một lần" đã dùng hết lượt chạy lại → **chưa phân biệt được chập chờn hay thật**. Ở vòng tester 30/11–01/12 test này đi qua được bước Chơi (chết ở màn Thưởng, L2), nên không loại trừ hồi quy. Nghi: `gate.accepts(.zoomPick)` (`SortStep.swift:670`) hoặc `OneBasketSortStep` nuốt cú chạm giỏ nhỏ khi chạm quá sát nhau. Đề nghị ios-dev chạy lại riêng `LessonUITests/testScreenshots` một lượt.

**L7 · lỗi của tester, không phải lỗi app** — vòng 1, `LessonUITests/testScreenshots` fail ở `LessonUITests.swift:507` vì thư mục `TEST_RUNNER_SK_SCREENSHOT_DIR` (`…/sk089b/shots`) chưa tồn tại (đúng vết xe L4 của vòng 1). Đã tạo thư mục và chạy lại.

**Ghi chú về `SK089DeviceGapsUITests/testZoomPickFliesIntoBasketWithMotion`** — test đỏ ở cả hai lượt, nhưng **nguyên nhân là L5**, không phải đường bay: trước khẳng định dòng 50, test đã kiểm được thẻ rời kệ, màn phóng to đóng, nhãn giỏ có tên thẻ. Vì `continueAfterFailure = false`, khẳng định probe `lesson.play.sort.flown` (dòng 52-55) **chưa bao giờ chạy** → điều cần kiểm nhất của L1 vẫn chưa có bằng chứng từ test.

### Góp ý (không chặn)

- `AppModel.swift:197` `Dictionary(uniqueKeysWithValues:)` sẽ `fatalError` nếu một chủ đề có hai `JourneyLesson` cùng `lesson.id` (gói `da-va-dat` đang có `order` trùng). Chỉ ảnh hưởng bản DEBUG khi dùng `-SKSeedProgress`, nhưng nên đổi sang `Dictionary(_, uniquingKeysWith: { a, _ in a })`.
- Probe `sortFlown` mới chỉ có ở `SortStep` (mọi giỏ một lúc). Màn một giỏ Explorer (`OneBasketSortStep`) không có probe này, nên 1c của Explorer vẫn không kiểm được bằng test.
- Quay lại Chơi từ Học: các đĩa đã nằm trong giỏ được dựng lại với `flew = false` nên `pop` một lần nữa. Giống hành vi cũ, nhưng lệch ý spec "đĩa đã nằm trong giỏ thì không `pop`".
- `LessonUITests.swift:563` chỉ còn kiểm thẻ Thưởng **có mặt**; không còn ai kiểm mặt sau của thẻ. Nếu thẻ đã bỏ lật thì nên ghi vào spec màn Thưởng để khỏi tưởng là mất tính năng.

## Kết quả ios-dev vòng 2 (01/12)

Máy: **iPhone 16** `3E0435D8` (một máy, VOLUME_DOWN ×20 sau khi boot, đã `shutdown`). Log, xcresult, ảnh: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk089c/` (`run1.log`, `run2.log`, `shots/`, `frames/tile.png` = khung hình video lúc L6 đỏ). Chưa commit.

### File đổi (thêm vào diff vòng 1)

- `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/PlayDragParts.swift`: L5 đoạn về của `BasketNod` là `CubicKeyframe(1, 0.18 s)` thay `SpringKeyframe`; thêm `PlayDragMetrics.flightGrace = 0.15`.
- `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/SortStep.swift`, `.../OneBasketSortStep.swift`: L6 mỗi đường bay hạ cánh đúng một lần (`flightNumber`/`landedFlight`), bằng completion của `withAnimation` hoặc, nếu completion không tới, bằng hẹn giờ `duration + 0.15 s`. `OneBasketSortStep` có thêm probe `sortFlown` (chỉ DEBUG).
- `apps/ios/ScienceKids/App/AppModel.swift`: `Dictionary(_:uniquingKeysWith:)` (giữ bài đầu khi trùng id).
- `apps/ios/ScienceKidsUITests/SK089DeviceGapsUITests.swift`: kiểm probe `lesson.play.sort.flown` trước; sau đó khung giỏ phải về đúng chỗ và cỡ (`minX`, `minY`, `width`, `maxY` ± 0,5 pt).
- `apps/ios/ScienceKidsUITests/SK071OneBasketUITests.swift`: `testDragAndMotion` kiểm probe `flown` có `dog` (thả, bay) và `cat` (chạm, bay) trên màn một giỏ Explorer.

### Nguyên nhân

- **L5:** đúng như tester tính: `SpringKeyframe` mặc định (response 0,5 s) chỉ đi ~66 % trong 180 ms, track hết giờ và đóng băng ở 1,0136. Cubic về đúng 1 sau 120 + 180 ms; nảy 1,04 neo đáy giữ nguyên (spec SK-090). `testZoomPickFliesIntoBasketWithMotion` nay pass với dung sai 0,5 pt.
- **L6:** lỗi thật, không phải chập chờn: lượt 1 của tôi đỏ lại, lần này ở `tray_ha_long` (thẻ thứ hai vào giỏ `tray_sea`). Video xcresult (`frames/tile.png`) cho thấy thẻ bay tới cuối cung, thu nhỏ cỡ đĩa rồi **đứng yên ở đó hơn 5 s**: `drag` vẫn còn, ô kệ trống, nhãn giỏ không có thẻ → completion của `withAnimation(...) { drag?.progress = 1 } completion:` không được SwiftUI gọi, nên `answer`/`finishDrag` không chạy. Không tái hiện được có quy luật (cùng đường ở `SK089DeviceGapsUITests` và `BasketFlyUITests` vẫn pass), nên không quy được cho `flownIn`/`DiscArrival` vòng 1 (hai thứ đó chỉ chạy **trong** completion). Sửa: hẹn giờ dự phòng hạ cánh, áp cho cả hai màn giỏ. Sau sửa `testScreenshots` pass trọn tới màn Thưởng (cũng là bằng chứng cho L2).

### Dòng tổng `xcodebuild` (nguyên văn)

Lượt 1 (LessonPlayerTests + BasketFlyUITests, SK071OneBasketUITests, SK079DiscovererSortUITests, LessonUITests/testScreenshots, SK089DeviceGapsUITests), trước khi sửa L6:

```
Test Suite 'ScienceKidsUITests.xctest' failed at 2026-12-01 11:45:46.980.
	 Executed 10 tests, with 1 failure (0 unexpected) in 412.531 (412.547) seconds
✔ Test run with 256 tests passed after 6.264 seconds.
Failing tests:
	LessonUITests.testScreenshots()
** TEST EXECUTE FAILED **
```

Lỗi: `LessonUITests.swift:528: ... XCTAssertTrue failed - tray_ha_long in its basket (sample lesson)`.

Lượt 2 (chạy lại riêng test đỏ, kèm unit LessonPlayerTests vì đã đổi code bay):

```
Test Suite 'ScienceKidsUITests.xctest' passed at 2026-12-01 11:53:43.700.
	 Executed 1 test, with 0 failures (0 unexpected) in 143.426 (143.428) seconds
✔ Test run with 256 tests passed after 7.908 seconds.
** TEST EXECUTE SUCCEEDED **
```

### Chưa chắc / tester cần kiểm

- Bản sửa L6 (hẹn giờ dự phòng) **chưa chạy lại** với BasketFlyUITests, SK071OneBasketUITests, SK079DiscovererSortUITests, SK089DeviceGapsUITests (các bộ này pass ở lượt 1, trước bản sửa). Tester chạy lại một lượt cả nhóm.
- Gốc rễ vì sao SwiftUI bỏ completion chưa rõ; bản sửa che triệu chứng. Nếu completion đến muộn hơn 150 ms sau cuối đường bay (máy chậm), thẻ sẽ vào giỏ theo hẹn giờ, không có hình hỏng thêm.
- iPad chưa chạy ở vòng này.

## Kết quả tester vòng 3 (01/12) — lượt kiểm cuối

Kiểm bản sửa vòng 2 của ios-dev (L5 `CubicKeyframe`, L6 hạ cánh đúng một lần, `AppModel uniquingKeysWith`, probe `sortFlown` cho màn một giỏ, thứ tự khẳng định trong `SK089DeviceGapsUITests`). Chưa commit; diff vẫn trong cây làm việc.

Máy (tuần tự, mỗi lúc một máy, cả hai đã `xcrun simctl shutdown`; không dùng iPhone 16 Pro): **iPhone 16** `3E0435D8` → **iPad Air 11-inch (M3)** `9AE0EA6E`. Mỗi bộ chạy **đúng một lượt**, không chạy lại.
Log, xcresult, ảnh: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk089d/` (`build-iphone.log`, `iphone16.log`, `iphone16.xcresult`, `shots/` 15 ảnh, `ipad.log`, `ipad.xcresult`, `shots-ipad/` 17 ảnh).

**Không làm được bước VOLUME_DOWN ×20** (luật Duy 01/12): tool `mcp__Claude_Code_iOS_Simulator__control` không có trong phiên agent này (`No such tool available`), `xcrun simctl` không có lệnh bấm nút và máy không có `idb`. Không hạ âm lượng máy Mac thay thế. Hai lượt test chạy với âm lượng simulator mặc định.

### Dòng tổng `xcodebuild` (nguyên văn)

Lượt 1 — iPhone 16 (`LessonPlayerTests` + 7 bộ UI), một lượt:

```
Test Suite 'ScienceKidsUITests.xctest' passed at 2026-12-01 12:23:32.646.
	 Executed 19 tests, with 0 failures (0 unexpected) in 970.752 (970.772) seconds
✔ Test run with 256 tests passed after 6.267 seconds.
** TEST EXECUTE SUCCEEDED **
```

19 test UI xanh: `BasketFlyUITests/testTapFliesIntoOpenBasket`, `LessonUITests/testScreenshots`, 3 `SK071OneBasketUITests`, 7 `SK071RealLessonUITests`, 2 `SK071SortUITests`, 3 `SK079DiscovererSortUITests`, 2 `SK089DeviceGapsUITests`. Không test nào skip, không fail.

Lượt 2 — iPad Air 11-inch (M3) (`IPadLayoutUITests` + `BasketFlyUITests` + `SK089DeviceGapsUITests`), một lượt:

```
Test Suite 'ScienceKidsUITests.xctest' passed at 2026-12-01 12:31:28.717.
	 Executed 6 tests, with 0 failures (0 unexpected) in 350.977 (350.987) seconds
** TEST SUCCEEDED **
```

`IPadLayoutUITests/testRotationKeepsTheQuizState` vòng 1 skip (chỉ chạy trên iPad) nay **chạy và xanh**.

### Kết quả từng lỗi

| Lỗi | Kết quả vòng 3 | Bằng chứng |
| --- | --- | --- |
| **L1** đĩa đến bằng đường bay không `pop` | **đạt** | `SK089DeviceGapsUITests/testZoomPickFliesIntoBasketWithMotion` pass trên **cả hai máy**: probe `lesson.play.sort.flown` nay được kiểm **trước** khẳng định khung giỏ, với cả 4 thẻ (`sort_cat`, `sort_parakeet`, `sort_goldfish`, `sort_dog`). `SK071OneBasketUITests/testDragAndMotion` pass → màn một giỏ Explorer có `flown` cả `dog` (thả) lẫn `cat` (chạm) |
| **L2** `testScreenshots` tới được màn Thưởng | **đạt** | `LessonUITests/testScreenshots` pass (122,9 s); `shots/iphone-16-13-reward.png` và `…-13-reward-bottom.png` có trong thư mục ảnh |
| **L3** nút phiếu kết quả rộng bằng khung giấy (iPad) | **đạt** | `IPadLayoutUITests/testScreensAndScreenshots` pass (139,1 s) |
| **L5** giỏ về đúng cỡ 1 sau khi nảy | **đạt** | `CubicKeyframe(1, duration: 0.3 × 0.6)` (`PlayDragParts.swift:126`); test khẳng định `minX`, `minY`, `width`, `maxY` của giỏ trùng trước/sau mỗi thẻ ±0,5 pt, 4 lần liên tiếp, trên iPhone và iPad (vòng 2 lệch 1,36 % ngay từ thẻ đầu) |
| **L6** đường bay hạ cánh đúng một lần | **đạt ở lượt này** | `testScreenshots` đi trọn bước Chơi (chỗ vòng 2 đỏ ở `tray_east_sea`/`tray_ha_long`); `BasketFlyUITests`, `SK071*`, `SK079*`, `SK089*` xanh cả hai máy. Lưu ý: L6 vốn chập chờn, một lượt xanh không chứng minh hết (xem Góp ý G1) |
| **L4, L7** (lỗi tester: thiếu thư mục ảnh) | **không tái diễn** | Thư mục `shots/`, `shots-ipad/` tạo trước khi chạy |

### Rà diff vòng 2 (ba câu hỏi đặt ra)

1. **Hạ cánh hai lần được không?** Không. `land()` trong `SortStep.fly` (`SortStep.swift:902-910`) và `OneBasketSortStep.flyIn` (`OneBasketSortStep.swift:777-786`) có `guard landedFlight < flight`; cả completion lẫn hẹn giờ đều chạy trên `@MainActor`, lần đầu đặt `landedFlight = flight` nên lần sau thoát ngay. `flownIn` là `Set` → thẻ không vào giỏ hai lần, `then()` (tức `answer` → `session.sortMove`) chạy đúng một lần cho mỗi chuyến bay.
2. **Hẹn giờ có bị gọi sau khi view biến mất?** **Có** — xem G1, mức góp ý.
3. **Thẻ vào giỏ hai lần?** Không (ý 1); cũng không thấy đường nào gọi `fly`/`flyIn` hai lần cho cùng một thẻ: cú chạm/kéo thứ hai bị `guard drag == nil` (`SortStep.swift:835`) và `flying != nil` chặn.

### Góp ý (không chặn, vòng 3)

- **G1 · hẹn giờ sống lâu hơn màn hình.** `Task { @MainActor … }` trong `SortStep.fly` và `OneBasketSortStep.flyIn` không gắn vòng đời view và không ai giữ handle để huỷ. Nếu trẻ đóng bài (hoặc bước Chơi kết thúc) trong khoảng `duration + 0,15 s` kể từ lúc thẻ bắt đầu bay, `land()` vẫn chạy → `answer` → `session.sortMove` ghi nước đi, `progress.sortPlaced` và `save()` xuống máy (`LessonSession.swift:540-570`). Trước bản sửa, completion của `withAnimation` nhiều khả năng bị bỏ khi view biến mất (chính là triệu chứng L6), nên đường này mới. Nguy cơ thấp (một nước đi thừa, không thấy trên màn), nhưng nên có `guard` theo cờ "bước còn sống" hoặc dùng `.task`/`onDisappear` để huỷ. Không dựng được test cho việc này mà không sửa `apps/ios`.
- **G2 · guard "monotone" bỏ chuyến bay cũ.** `guard landedFlight < flight` nghĩa là nếu một chuyến sau đáp trước (hiện chưa tới được: hai chuyến không chồng nhau vì `drag`/`flying` chặn), chuyến trước sẽ **không bao giờ** đáp → mất một nước đi, thẻ kẹt giữa màn. Nếu sau này cho xếp nhiều thẻ cùng lúc thì phải đổi sang cờ riêng cho từng chuyến.
- **G3 · `flightGrace` cố định 0,15 s.** Trên máy chậm (hoặc khi hoạt ảnh bị trì hoãn hơn 150 ms), hẹn giờ có thể đáp trong lúc thẻ còn đang bay trên màn → mắt thấy thẻ "nhảy" vào giỏ. Không thấy trong hai lượt hôm nay; nếu Duy gặp trên máy thật thì nghi chỗ này trước.
- **G4 · (nhắc lại vòng 2, chưa sửa)** quay lại Chơi từ Học: đĩa đã nằm trong giỏ dựng lại với `flew = false` nên `pop` thêm một lần, lệch ý spec SK-090.
- **G5 · `canvas.json` trộn hai ticket.** File `design/play-ui/project/canvas.json` chứa cả ghi chú SK-090 (ba màn Chơi) lẫn 24 màn iPad của SK-112; không tách được cho lần commit SK-089/SK-090 nếu muốn commit riêng.

### Kết luận vòng 3

**SK-089: ĐẠT.** Không còn lỗi chặn; L1, L2, L3, L5, L6 đều có test xanh trên iPhone 16, L1/L3/L5 có thêm iPad. Còn lại là góp ý G1–G5 và hai mục "chưa kiểm được" đã có đường kiểm (`-SKOpenTopic`, `-SKSeedProgress`, probe `flown`) nay đã kiểm được bằng test. Ngoài phạm vi vẫn chưa làm: VoiceOver thật, máy thật, màn 375×667.

## Thảo luận

- **→ ios-dev (L5, 01/12 vòng 2):** `PlayDragParts.swift:118-121`, `SpringKeyframe(1, duration: 0.18)` không kịp về 1 (spring mặc định response 0,5 s), giỏ đứng lại ở scale 1,0136 sau mỗi thẻ. Đổi đoạn về sang `CubicKeyframe(1, duration: …)` (hoặc spring có `duration` khớp) rồi báo lại; tester chỉ cần chạy lại `SK089DeviceGapsUITests` một lượt.
- **→ ios-dev (L1 chưa có bằng chứng từ test):** trong `SK089DeviceGapsUITests.testZoomPickFliesIntoBasketWithMotion`, nên kiểm probe `lesson.play.sort.flown` **trước** khẳng định "giỏ không xê dịch", hoặc nới dung sai khung giỏ (nảy 1,04 neo đáy có thể lệch tới ~7 pt trên giỏ cao 174) / chỉ so mép dưới `maxY` (mép dưới đứng yên tuyệt đối trong số đo đo được). Hiện khẳng định khung chặn mất phần kiểm quan trọng nhất của L1.
- **→ ios-dev (L6):** chạy lại `LessonUITests/testScreenshots` một lượt trên iPhone 16 để xem `tray_east_sea` ở bước Chơi có đỏ lại không; tester đã dùng hết lượt chạy lại theo luật.
- **→ ios-dev (L1, trùng SK-090):** bỏ `.motion(Tokens.Motion.Preset.pop)` trên đĩa mới ở `SortBasket.swift:48` và `OneBasketSortStep.swift:1055`, để đĩa hiện ngay ở chỗ thẻ vừa đáp (hoặc cho thẻ bay mờ dần vào đĩa) — hiện có đúng một khung hình trống giữa hai thứ, mắt thấy "đáp hai lần".
- **→ ios-dev (1c, 3b):** để tester kiểm được hai đường này, cần một trong hai: (a) thêm tham số Debug `-SKOpenTopic <topic key>` (mở thẳng màn Chủ đề) và `-SKSeedProgress <n>` (đánh dấu n bài đầu đã xong) — khi đó tester chỉ cần `simctl launch` + chụp ảnh, không cần test mới; hoặc (b) ios-dev thêm UI test cho hai đường (bay từ nút Chọn khi chuyển động bật; cuộn tới thẻ bài kế trong chủ đề 14 bài) rồi tester chạy lại.
- **→ ios-dev (L2, L3):** hai lỗi này có từ `d698731`, không phải của `0696bc3`, nhưng đang làm đỏ bộ UI test; nên sửa trước khi đóng SK-060 (L2: đổi test sang `lesson.reward.cards`/thêm button, L3: nút phiếu kết quả rộng bằng khung giấy trên iPad).
- **→ Duy / PM:** có cần dựng thêm simulator iPhone SE (375×667) để kiểm "vừa một màn" trên màn nhỏ thật không? Ticket hiện cấm thêm máy.
