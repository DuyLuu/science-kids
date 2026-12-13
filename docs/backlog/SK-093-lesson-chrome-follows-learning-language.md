# SK-093 · Chữ khung màn bài học theo chế độ học; nhãn VoiceOver thẻ thưởng song ngữ

Trạng thái: done (13/12; commit `652e859`) · Ngày: 2026-12-01 · Phụ trách: content-editor (duyệt chuỗi) → dev (`ui-voice` nếu có câu đọc mới) → ios-dev · Tester: tester
Nguồn: `docs/tasks.md` mục 4 (SK-070 "Nghiệm thu PM lô 1" mục 4: phương án A/B/C, PM đề xuất B); nhãn VoiceOver thẻ thưởng ghép câu VI với tên EN ("Sticker mới: Sunrise…", SK-061, SK-058 n7). Mã SK-092 gộp vào đây.

## Quyết định (PM 01/12, chế độ tự chạy)
Phương án **B**: trong màn bài học (Khởi động → Thưởng), chữ khung ("Did you know?", câu dẫn Đúng/Sai, nút, nhãn bước) theo **chế độ học của hồ sơ** (EN / VI / cả hai), như tiền lệ SK-059; ngoài bài học giữ theo ngôn ngữ máy. Lý do: máy tiếng Anh + chế độ VI đang thấy chữ khung EN cạnh chữ bài VI.

## Tiêu chí nghiệm thu
- [x] Máy EN + chế độ chỉ VI: mọi chữ khung trong bài là VI (UI test chụp 5 màn).
- [x] Máy VI + chế độ chỉ EN: chữ khung EN.
- [x] Chế độ cả hai: theo luật A2 hiện có (in EN, giọng cả hai).
- [x] Nhãn VoiceOver thẻ thưởng: một ngôn ngữ nhất quán theo chế độ học (không ghép VI + tên EN); cả hai thì đọc EN rồi VI.
- [x] `UIVoiceStringsTests` xanh; chuỗi mới có EN + VI, content-editor duyệt.

## Thảo luận

### ios-dev (13/12)

**Đã làm (chỉ `apps/ios/`):**
- `LessonChrome` (mới, `Packages/SKKit/Sources/LessonPlayer/LessonChrome.swift`): luật một chỗ. Ngôn ngữ chữ khung = `vi` khi chế độ Tiếng Việt (`vi_first`), `en` khi English và Cả hai (luật A2). Nhãn VoiceOver đọc theo `spokenLanguages`: một ngôn ngữ, hoặc Cả hai thì EN rồi VI.
- `LessonPlayerView` đặt `.environment(\.locale, LessonChrome.locale(for: languageMode))` cho cả bài (Khởi động → Thưởng): mọi `Text("lesson.…")` (câu dẫn, Đúng/Sai, nút, nhãn bước, bong bóng hệ thống, nhãn VoiceOver dạng `Text`) tra trong `.lproj` của chế độ học; ngoài bài học vẫn là `AppLocale.interface()` (ngôn ngữ máy). Số trong bài cũng định dạng theo ngôn ngữ đó.
- Chuỗi dựng bằng `String` (không qua `Text`): `ArrangeBoardView.placeName` ("ô 2"/"place 2") đổi từ `String(localized:)` sang `LessonChrome.format(…)`. Các dòng app của Chơi (`PlayHintText`, `SortAppLine`, `PlayPickTitle`) vốn đã theo chế độ (SK-059), không đổi.
- Thẻ thưởng: Explorer sticker `LessonChrome.stickerLabel` ("Sticker mới: Bình minh. Chạm để dán vào sổ." / EN / Cả hai: câu EN rồi câu VI). Discoverer thẻ mới: tên + fact gộp một phần tử VoiceOver `lesson.reward.card.info`, nhãn `LessonChrome.newCardLabel` ("Thẻ mới: Bình minh. <fact VI>" / "New card: Sunrise. <fact EN>" / Cả hai: EN rồi VI); tag "Thẻ mới" ẩn khỏi VoiceOver vì đã nằm trong nhãn. Nút loa giữ riêng.
- Sửa chú thích `LanguageMode.spokenName`, `PlayZoom` ("ngôn ngữ máy" → ngôn ngữ của bài).

#### Quyết định đã ghi
1. **Cách đổi ngôn ngữ: `\.locale` ở gốc `LessonPlayerView`**, không viết lại từng `Text`. Lý do: ~80 chỗ `Text("lesson.…")` trong LessonPlayer, SwiftUI tra `LocalizedStringKey` theo `\.locale` của môi trường; một dòng phủ hết, màn mới sau này tự theo. Chỗ nào là `String` thì đi qua `LessonChrome.string/format` (đọc thẳng `<lang>.lproj`, cùng cách `PlayHintText` của SK-059).
2. **Cả hai → chữ khung EN** (theo tiêu chí 3, luật A2), cả Explorer lẫn Discoverer. Hệ quả cần biết: máy VI + Cả hai (chế độ mặc định) nay thấy "Question 1 of 6", "Not yet", "Next page" trong bài; trước đây là VI theo máy.
3. **Nhãn VoiceOver tên nội dung trong khung** (`spokenName`: "Đặt Rice, Cơm vào…") giữ luật SK-071 (tên EN luôn có), chỉ khung đổi theo chế độ. Riêng thẻ thưởng theo tiêu chí 4: mỗi câu trọn một ngôn ngữ.
4. **Câu đọc mới: không có.** Nhãn thẻ thưởng chỉ là nhãn VoiceOver, không phát clip, nên không cần `ui-voice` mới; không đề xuất gì cho dev.

### chuỗi mới cho content-editor
| key | EN | VI |
| --- | --- | --- |
| `lesson.reward.new_card_a11y %@ %@` | `New card: %1$@. %2$@` | `Thẻ mới: %1$@. %2$@` |

(%1 = tên thẻ, %2 = câu fact của thẻ, cùng ngôn ngữ.) Không phải câu đọc, không cần clip. Chuỗi cũ `lesson.reward.card_a11y %@` ("… tap to turn") không còn màn nào dùng; để nguyên, content-editor/PM quyết có xoá không.

#### Test
- Unit (ios-dev đã chạy 1 lượt, iPhone 16 `3E0435D8…`, tắt tiếng): `LessonPlayerTests` **305/305 pass**, gồm `LessonChromeTests` 5/5 (luật ngôn ngữ, nhãn sticker và thẻ 3 chế độ, `format` theo ngôn ngữ, chuỗi mới đủ EN + VI cùng số placeholder) và `UIVoiceStringsTests` 2/2. `build-for-testing` thành công.
- UI test mới `SK093LessonChromeUITests` (ios-dev **chưa chạy**, tester chạy): bài mẫu Discoverer #1 bài 1 qua `-SKOpenLesson`, đúng hết lần đầu.
  - `testEnglishDeviceVietnameseMode`: máy EN + `vi_first`, chụp 5 màn `sk093-en-device-vi-1-warmup`, `-2-learn`, `-3-quiz`, `-4-recap`, `-5-reward`; kiểm "Câu 1 trên …", "Trang 1 trên …", "Trang tiếp", "… trên 3 sao", "Về hành trình", nhãn thẻ bắt đầu "Thẻ mới: " và không có "New card".
  - `testVietnameseDeviceEnglishMode`: máy VI + `en_first`, cùng 5 màn bản EN, nhãn thẻ "New card: …" không có "Thẻ mới".
  - `testVietnameseDeviceBothMode`: máy VI + Cả hai, chữ khung EN; nhãn thẻ "New card: …" rồi " Thẻ mới: …".
  - Sticker Explorer chưa đi bằng UI test (không có lối mở thẳng Thưởng Explorer); luật dựng nhãn kiểm ở `LessonChromeTests`.
- UI test cũ phải sửa vì pin chữ khung VI trên máy VI + Song ngữ (nay EN): `LessonUITests` ("Page 1 of …", "Right", "Not yet", "Answer", "Question 3 of 6", "6 of 6 right", "2 of 3 stars"…), `IPadLayoutUITests.testRotationKeepsTheQuizState` ("Question n of m", máy iPad, chỉ chạy khi có lượt iPad). `SyncUITests` đọc số sao bằng cách tách số nên không đổi (cần server, ngoài lượt này). Đã grep mọi chuỗi `lesson.*` EN/VI trong `ScienceKidsUITests`: các test máy EN + Song ngữ không đổi (vẫn EN); test máy EN + `vi_first` (SK078, SK079, SK164, SK165, SK071PackPlayThrough, SK047Shots) chỉ kiểm dòng app/tên nội dung, vốn đã theo chế độ.

**Lệnh cho tester** (từ `apps/ios`, một lượt, iPhone 16, tắt tiếng):
```sh
xcodegen generate
xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' -derivedDataPath build/DerivedData
SIMCTL_CHILD_SK_MUTE_AUDIO=1 TEST_RUNNER_SK_MUTE_AUDIO=1 TEST_RUNNER_SK_SHOT_DIR="$PWD/build/sk093-shots" \
xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' -derivedDataPath build/DerivedData \
  -only-testing:ScienceKidsUITests/SK093LessonChromeUITests \
  -only-testing:LessonPlayerTests/UIVoiceStringsTests \
  -only-testing:LessonPlayerTests/LessonChromeTests \
  -only-testing:ScienceKidsUITests/LessonUITests
xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA
```
(`IPadLayoutUITests` chạy ở lượt iPad Pro 11-inch (M4) kế tiếp nếu có; chưa kiểm.)

### content-editor duyệt (13/12)
- `lesson.reward.new_card_a11y %@ %@`: **đạt**, giữ nguyên. EN "New card: %1$@. %2$@" và VI "Thẻ mới: %1$@. %2$@" ngắn, một ý mỗi câu, cùng khuôn với nhãn sticker Explorer ("New sticker: %@. …" / "Sticker mới: %@. …") và với "Thẻ %@, đã có" ở tab Thẻ (dùng "Thẻ", không lẫn "card" trong câu VI). Đọc to ổn: dấu chấm sau tên thẻ tạo nhịp ngắt tự nhiên, không ký hiệu, không viết tắt.
- Lưu ý nhỏ, không chặn: (1) tên thẻ và câu fact nên kết thúc bằng chữ, không có dấu chấm sẵn, để khỏi ra ".." — content-editor kiểm lại 1 lần khi soạn thẻ mới; fact mà thiếu dấu chấm cuối thì TTS vẫn đọc ổn. (2) Nhãn thẻ không có gợi ý thao tác ("Chạm để…") là đúng, vì thẻ Discoverer không còn lật.
- Chuỗi cũ `lesson.reward.card_a11y %@` ("… tap to turn" / "Thẻ %@, chạm để lật"): **nên xoá**. Nó mô tả hành động lật mà màn không còn, để lại dễ bị dùng nhầm và nhãn sẽ sai với người dùng VoiceOver. Điều kiện: ios-dev grep không còn tham chiếu trong `apps/ios` (kể cả test) rồi xoá khỏi `Localizable.xcstrings`. Chuỗi `lesson.reward.card_label` ("… · tap to turn") cùng lý do, đề nghị ios-dev kiểm xem còn dùng không và xoá nếu không.

**Tester kiểm thêm:** 15 ảnh trong `apps/ios/build/sk093-shots/`: bộ `en-device-vi` mọi chữ khung là VI (nhãn bước, nút, "Bạn có biết?" nếu có, Đúng/Chưa đúng); bộ `vi-device-en` và `vi-device-both` chữ khung EN; nhãn thẻ in ra log `SK-093 card label (Cả hai)`. Rủi ro chính: nếu `Text` nào trong bài vẫn ra ngôn ngữ máy (ví dụ chuỗi dựng bằng `String` mà grep sót), ghi tên màn và chỗ đó vào đây → ios-dev.

### tester vòng 1 (13/12)

**Kết quả: PASS.** Một lượt, iPhone 16 `3E0435D8…`, tắt tiếng (`SK_MUTE_AUDIO=1`), đúng lệnh ios-dev; trước đó không có xcodebuild/content-cli khác chạy; đã `simctl shutdown` (xcodebuild tự tắt trước, lệnh shutdown báo "đã Shutdown", vô hại). Log: `apps/ios/build/sk093-test.log`.

**Số test**
- Swift Testing: `Test run with 7 tests passed` (LessonChromeTests 5 + UIVoiceStringsTests 2).
- XCTest `SK093LessonChromeUITests`: `Executed 3 tests, with 0 failures` (EN máy + VI; VI máy + EN; VI máy + Cả hai).
- XCTest `LessonUITests`: `Executed 9 tests, with 2 tests skipped and 0 failures` (skip: `testGoldenPathWithSystemReduceMotion` cần máy bật Reduce Motion hệ thống; `testScreenshots` thiếu `SK_SCREENSHOT_DIR`; cả hai có sẵn từ trước).
- Chưa kiểm: `IPadLayoutUITests` (cần lượt iPad), `SyncUITests` (cần server), sticker Explorer bằng UI (chỉ có unit), VoiceOver thật (chỉ kiểm chuỗi nhãn).

**Review code (grep `String(localized:` / `NSLocalizedString` / `Bundle…localizedString` / `DateFormatter` / `NumberFormatter` / `.formatted` / `String(format:`) trong `LessonPlayer`**
- Không còn chuỗi khung dựng bằng `String` đi theo ngôn ngữ máy. `ArrangeBoardView.placeName` đã chuyển sang `LessonChrome.format`.
- `DiscovererQuestionStep.swift:831` `Bundle.main.localizedString(forKey: "lesson.tf.<true|false>.<en|vi>")`: key đã chứa ngôn ngữ và catalog có cùng giá trị ở cả hai localization (đã kiểm `lesson.tf.true.en` = "True" ở en và vi) nên không lệ thuộc máy. Đúng nhưng mong manh; góp ý.
- `RewardStep.swift:322` `CollectibleSetName.key` chỉ dò key tồn tại, không ra chữ. OK.
- Mọi `accessibilityLabel/Hint/Value` còn lại là `Text("key")` nên theo `\.locale` mới. Thẻ thưởng và sticker dùng `Text(verbatim:)` từ `LessonChrome` (một ngôn ngữ; Cả hai EN rồi VI, log: "New card: Ha Long Bay. … Thẻ mới: Vịnh Hạ Long. …").
- Ngoài bài: `.environment(\.locale)` đặt trên `LessonPlayerView` (`LessonPlayerView.swift:66`), không đụng màn khác; ngoài bài vẫn theo máy (không có thay đổi nào ngoài LessonPlayer).

**Lỗi**
- Lỗi chặn: không.
- Lỗi: không.
- Góp ý (nhẹ):
  1. Chuỗi cũ `lesson.reward.card_a11y %@` không còn dùng (ios-dev đã nêu), nên xoá để catalog sạch.
  2. Hệ quả đã ghi: máy VI + Cả hai (mặc định) nay thấy chữ khung EN trong bài ("Question 1 of 6", "Not yet"). Đúng tiêu chí 3 nhưng đổi trải nghiệm so với trước; PM nên xác nhận chủ ý.
  3. `DiscovererQuestionStep.swift:831` nên đi qua `LessonChrome.string` cho đồng nhất, tránh lệ thuộc việc catalog trùng giá trị.
  4. Tiêu chí "content-editor duyệt chuỗi mới" chưa thấy ghi trong ticket (chuỗi `lesson.reward.new_card_a11y` đủ EN + VI, test xanh).

**Ảnh (đã xem 6/15 trong `apps/ios/build/sk093-shots`: en-device-vi 1 đến 5, vi-device-both-3-quiz)**
- Máy EN + chế độ VI: Khởi động ("NHỚ LẠI"), Học ("PHẦN ĐẤT", nút mũi tên, "1/4"), Quiz, Recap, Thưởng ("GIỎI LẮM!", "THẺ MỚI", "6/6", "+90"): không còn chữ khung EN nào lọt; không tràn, không cắt chữ.
- Máy VI + Cả hai, quiz: "Which one is land?" chữ khung EN như luật A2, nút "VI" hiện, bố cục ổn.
- 9 ảnh còn lại không mở; kiểm bằng assert của 3 UI test (đều xanh).

PASS, đề nghị pm đóng SK-093 (commit ios-dev), góp ý 1 đến 4 không chặn.

### Nghiệm thu (phiên chính thay pm, 13/12)
Đạt. Tester vòng 1 PASS: `LessonChromeTests` 5 + `UIVoiceStringsTests` 2, `SK093LessonChromeUITests` 3/3, `LessonUITests` 9 (2 skip có sẵn), iPhone 16 tắt tiếng; ảnh máy EN + chế độ VI không lọt chữ khung EN. content-editor duyệt `lesson.reward.new_card_a11y` đạt. Phiên chính xoá hai chuỗi không còn dùng (`lesson.reward.card_a11y %@`, `lesson.reward.card_label`, cả hai còn "chạm để lật") sau khi grep không còn tham chiếu; build lại exit 0. Máy VI + Cả hai thấy chữ khung EN trong bài: chủ ý, đúng luật A2 và tiêu chí 3 (pm chốt 01/12). Nợ không chặn: `DiscovererQuestionStep.swift:831` tra key có đuôi ngôn ngữ qua `Bundle.main.localizedString` → nên đi qua `LessonChrome.string`; `IPadLayoutUITests` chờ lượt iPad; nhãn sticker Explorer chỉ có unit test; chưa thử VoiceOver thật.
