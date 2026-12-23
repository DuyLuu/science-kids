# Science Kids iOS

App universal iPhone + iPad, iOS 17+, Swift 6 (strict concurrency `complete`), SwiftUI. Project Xcode sinh bằng [XcodeGen](https://github.com/yonaskolb/XcodeGen) từ `project.yml`; `ScienceKids.xcodeproj` không đưa vào git.

Yêu cầu: Xcode 16.3 trở lên, Homebrew (để `bootstrap.sh` cài XcodeGen nếu máy chưa có). Không cần Apple ID hay team để build và test trên simulator.

## Chạy lần đầu

```sh
cd apps/ios
./bootstrap.sh          # cài XcodeGen nếu thiếu, sinh ScienceKids.xcodeproj
./bootstrap.sh --open   # như trên rồi mở Xcode
```

Chạy lại `./bootstrap.sh` mỗi khi sửa `project.yml`, thêm hoặc xoá file trong `ScienceKids/`, `ScienceKidsTests/`. File mới trong `Packages/SKKit` thì không cần (Swift package tự nhận).

Gói nội dung (có tiếng) không nằm trong git: build bằng `tools/content-cli` (`npm run tts` rồi `npm run build`, xem mục "Gói nội dung và giọng đọc"). `bootstrap.sh` nhắc lệnh khi chưa có gói. Không có gói thì app vẫn build và chạy bằng fixture, không có tiếng.

## Build và test

```sh
cd apps/ios
xcodebuild build -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,name=iPhone 16'
xcodebuild test  -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,name=iPhone 16'
xcodebuild test  -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,name=iPad Pro 11-inch (M4)'
```

Scheme `ScienceKids` chạy 10 bundle test trong một lệnh: `ScienceKidsTests` (app), `ScienceKidsUITests` (gallery SK-008, luồng mở app SK-011, bài học SK-012, giọng đọc SK-016, đồng bộ SK-022) và 8 target của SKKit. Chỉ chạy unit test (nhanh, khoảng 2 phút mỗi máy): thêm `-skip-testing:ScienceKidsUITests`. Chỉ chạy UI test của luồng mở app: `-only-testing:ScienceKidsUITests/OnboardingUITests` (khoảng 3 phút). Unit test dùng Swift Testing (`import Testing`); UI test dùng XCTest. Trong UI test, `testGalleryScreenshots` và `OnboardingUITests.testScreenshots` bị skip trừ khi có `TEST_RUNNER_SK_SCREENSHOT_DIR=<thư mục>` (lưu ảnh gallery dọc, và ngang trên iPad; ảnh 4 màn SK-011 tên `<máy>-<màn>.png`); `testReplayDoesNothingWithSystemReduceMotion` bị skip trừ khi simulator đang bật Reduce Motion.

Unit test của SKKit chạy qua scheme app, `-only-testing:` ghi **tên target SKKit**, không phải `ScienceKidsTests` (SK-189): ví dụ test cảnh động `-only-testing:LessonPlayerTests/MotionSceneSessionTests` (khoảng 1 phút, có simulator). Viết `-only-testing:ScienceKidsTests/MotionSceneSessionTests` thì xcodebuild vẫn báo thành công nhưng chạy 0 test. Scheme `SKKit-Package` (Xcode tự sinh cho Swift package) hiện lỗi nội bộ Xcode trên máy này lúc nạp workspace (`INTERNAL ERROR … DVTCoreDevice deviceSupportsBuildable`, exit 134; không phải lỗi biên dịch), nên không dùng scheme đó; phần chạy được trên Mac thì dùng `cd Packages/SKKit && SKKIT_PORTABLE=1 swift test`.

```sh
xcodebuild test -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,name=iPhone 16' \
  -only-testing:LessonPlayerTests/MotionSceneSessionTests \
  -only-testing:ScienceKidsUITests/SK188MotionSceneUITests   # UI test tự tắt tiếng qua SKApp.make()
```

`TEST_RUNNER_SK_SCREENSHOT_DIR` phải là **biến môi trường của tiến trình `xcodebuild`**, đặt trước lệnh: `TEST_RUNNER_SK_SCREENSHOT_DIR=/đường/dẫn xcodebuild test …`. Viết sau `xcodebuild` như một build setting (`xcodebuild test … TEST_RUNNER_SK_SCREENSHOT_DIR=…`) thì test runner không nhận và không ra ảnh nào (tester SK-035).

UI test mở bài mẫu (`LessonFixture`: từ SK-062 là Discoverer #1 bài 1 "Đất và nước trên Trái Đất", đọc từ gói đã build `content/.build/pack`; trước đó là "Thức ăn cho ta những gì?" của fixture, chủ đề này đã lưu kho) qua màn Chủ đề của nó (`LessonFixture.open(in:)`, vị trí đọc từ `content/syllabus.json`), không qua nút "Học tiếp": nút đó mở bài đã soạn đầu tiên của hành trình, bài này đổi mỗi khi có nội dung mới (SK-035). Vì vậy UI test bài học cần gói đã build.

## Luồng mở app và hồ sơ (SK-011)

- Chưa có hồ sơ: Chào mừng → Hồ sơ của bé → Trang chủ. Có hồ sơ: vào thẳng Trang chủ. Trang chủ → Chủ đề → bài (route `AppRoute.lesson`, SK-012 gắn LessonPlayer vào `MainFlow.destination`).
- Hồ sơ là một file JSON, tên trường theo `child_profiles` (B5.3), module `Profiles` của SKKit. Xem file trên simulator:
  ```sh
  cat "$(xcrun simctl get_app_container booted vn.sciencekids.app data)/Library/Application Support/child_profile.json"
  ```
- Mở lại từ màn Chào mừng như cài mới (bản Debug): `xcrun simctl launch booted vn.sciencekids.app -SKResetProfile YES`, hoặc `xcrun simctl uninstall booted vn.sciencekids.app` rồi cài lại.
- Bỏ qua Chào mừng khi máy chưa có hồ sơ (bản Debug, cho UI test trên máy cài sạch, SK-047): `-SKTestProfile YES` lưu một hồ sơ thử (tên "Test", Lớp 3, Discoverer, Song ngữ) trước màn đầu tiên; thay `YES` bằng `en_first` hoặc `vi_first` để chọn ngôn ngữ. Máy đã có hồ sơ thì giữ nguyên hồ sơ đó, không ghi đè. Đi cùng `-SKOpenLesson <lesson id>` thì mở thẳng bài. Thêm `-SKResetProfile YES` thì mỗi lần mở là một hồ sơ thử mới, không lịch sử, không lượt dở (đừng dùng cho test cần mở lại bài đang dở). Bản Release bỏ qua tham số này. Ví dụ: `xcrun simctl launch booted vn.sciencekids.app -SKTestProfile YES -SKSyncOff YES -SKOpenLesson <id>`.
- Ngôn ngữ giao diện theo máy; thử EN: thêm `-AppleLanguages "(en)"` khi launch. Chữ của bài theo `language_mode` của hồ sơ.
- Nội dung bản thử: từ SK-016 là gói của content-cli (mục "Gói nội dung và giọng đọc"); fixture `packages/content-schema/fixtures/valid` (folder reference, trong bundle là `valid/…`) chỉ dùng khi bản build không có gói.
- Thử nội dung chưa có trong bundle (bản Debug, SK-033): `xcrun simctl launch booted vn.sciencekids.app -SKContentFolder <đường dẫn tuyệt đối> -SKSyncOff YES`. Thư mục có dạng `fixtures/valid` (`<nhóm tuổi>/<chủ đề>/topic.json` và các bài), đọc như fixture: không gói, không audio, `rules.json` và `syllabus.json` vẫn của bundle. Ví dụ chép `fixtures/valid` ra một thư mục tạm rồi thêm `image` cho thẻ từ để xem thẻ có hình.
- Thử một gói nội dung khác gói trong bundle (bản Debug, SK-033): `xcrun simctl launch booted vn.sciencekids.app -SKContentPack <đường dẫn tuyệt đối tới thư mục gói> -SKSyncOff YES`. Thư mục là gốc của gói (chứa `catalog/v1/manifest.json`), app mở và kiểm như gói nhúng (sha256, size), có audio và ảnh thật. `-SKContentFolder` thắng nếu truyền cả hai. Trên simulator không phát được âm thanh, thêm `-SKAssumeVoiceOver YES` để tắt tự phát (lần thử 9/11: mỗi clip báo `didNotStart` sau khoảng 15 giây, màn hình đứng trong lúc đó).
- Ảnh thật (SK-033): gói có asset `kind: "image"` (JPEG `assets/<sha256>.jpg`, `width`, `height`, `credit`) thì mọi chỗ có `Image.asset` trùng sha256 vẽ ảnh (`DesignSystem.ContentPicture`), không có thì vẽ `PlaceholderArt` như cũ. Ảnh đọc qua `ContentPack.imageData(for:)` (kiểm sha256), giải mã ở cỡ hiển thị ngoài main thread và giữ trong `PictureStore` (`NSCache`, tối đa 64 MB). Màn "Nguồn hình" · "Image credits" mở từ dòng cuối danh sách hành trình ở Trang chủ, chỉ hiện khi gói có ảnh; địa chỉ trang gốc và giấy phép là chữ, không bấm được (chưa có cổng phụ huynh). Mỗi thẻ là một ảnh gốc (`ImageCreditItem.group`: cùng `source_url`, hoặc cùng mọi trường trừ `changes` khi không có `source_url`), dòng thay đổi gộp mọi thay đổi của các file; màn mở ở đầu danh sách (tiêu đề, lời dẫn, các thẻ là hàng của một `LazyVStack`) (SK-052).
- Danh mục syllabus (SK-030): `content/syllabus.json` vào bundle thành `syllabus.json` (khai trong `project.yml`, đọc tại chỗ như `rules.json`). `ContentKit.Journey` đặt nội dung lên danh mục theo `topic_id`, `lesson_id`: Trang chủ hiện mọi chủ đề của nhóm theo `number` (mặc định nhóm của hồ sơ, ba chip để xem nhóm khác), màn Chủ đề hiện mọi bài; bài đã soạn chơi được, bài chưa soạn hiện "Chưa có nội dung". Không khoá bài nào. Nhãn "Miễn phí" tắt khi gói trả phí tắt (`AppFeatures.paidPlanEnabled`). Thiếu hoặc hỏng file danh mục thì app ghi log và chỉ hiện các chủ đề có nội dung.
- Hình (giấy cắt từ canvas, đã bỏ filter `paperE`) là SVG trong `Assets.xcassets/Art`; tạo lại bằng `python3 apps/ios/scripts/extract-canvas-art.py` (chạy từ gốc repo) khi designer đổi hình trên canvas.
- Biểu tượng chủ đề (SK-034; 33 icon của designer ở `design/icons/topics/<key>.svg` từ SK-100, khớp 33 chủ đề của danh mục) nằm trong `Assets.xcassets/Art/Topics/Topic-<key>.imageset` (giữ vector, một cỡ); chép lại bằng `sh apps/ios/scripts/import-topic-icons.sh` khi designer sửa icon. Script không xoá imageset của icon đã chuyển sang `design/icons/topics/_retired/`: xoá tay rồi chạy `./bootstrap.sh`. Chủ đề chưa có icon dùng icon của mạch (`TopicIcon.strandIcons`).
- Icon đồ dùng thí nghiệm (SK-101 D4; 44 icon ở `design/icons/materials/<material_id>.svg`) nằm trong `Assets.xcassets/Art/Materials/Material-<id>.imageset` (giữ vector); chép bằng `sh apps/ios/scripts/import-material-icons.sh`, script chỉ lấy id có trong `content/rules.json › scientist.authoring.home_experiment.material_ids` và xoá imageset của id đã bỏ. Id chưa có icon: ô giấy lõm trống.

## Thẻ, Huy hiệu, Từ vựng (SK-035)

- Ba tab làm từ bài bé đã học, không có luật riêng: thẻ của bài (`reward.collectible`) nhận khi bài xong (như màn Thưởng); bộ từ là `vocab` của từng bài đã xong; sao và chuỗi ngày là số của Trang chủ (`HomeProgress`), dải tuần T2–CN theo `computeStreak` hoặc chuỗi của server (`StreakWeek`). Phần tính nằm ở `ContentKit` (`CardCollection`, `WordDecks`, `WordReview`, `StrandBadge`), test ở `ContentKitTests/CollectionTests` và `ScienceKidsTests/CollectionAppTests`.
- Huy hiệu: một huy hiệu mỗi mạch (`Topic.Strand`; mạch lạ gom vào huy hiệu "Khoa học"), tiến độ là số chủ đề "Đã xong" trên số chủ đề của mạch trong nhóm tuổi của hồ sơ; tên câu hỏi trong `strand.<mạch>.question`.
- Một chủ đề "Đã xong" (bản đồ Hành trình, huy hiệu) khi bé xong **mọi bài của chủ đề trong danh mục**, kể cả bài chưa soạn, nên soạn thêm bài không kéo lùi tiến độ; "x/n bài" đếm mọi bài của danh mục (SK-035 lượt 2, mặc định của main session, Duy đổi được).
- Từ đã nhớ lưu trên máy theo hồ sơ: `Library/Application Support/words/<child id>.json` (id các `VocabTerm`), không lên server. `-SKResetProfile YES` xoá cả thư mục `words/`.

## Bài học (SK-012)

- `LessonPlayer` (SKKit): `LessonSession` chạy bài theo bước Khởi động → Học → Chơi → Quiz → Tổng kết → Thưởng (Tổng kết từ SK-047; bài được chấm và ghi lịch sử khi vào Tổng kết); mọi phép chấm gọi `LessonEngine` (`scoreItem`, `scoreLesson`, `computeStars`, `computeXP`, `sortIntoGroups`) với tham số từ `content/rules.json` (bundle là `rules.json`, khai trong `project.yml`). `LessonPlayerView` vẽ từng bước; app gắn vào route `AppRoute.lesson` (`MainFlow`).
- **Bài không có Chơi (SK-078):** `lesson.play` tuỳ chọn (gói không có khoá `play`; `null` đọc như không có). Bài không có Chơi, hay có dạng Chơi bản app này không biết (kể cả khay của gói trước SK-078, decode thành `.unknown`), đi thẳng Học → Quiz: nút mũi tên ở trang cuối Học giữ nguyên (luật nghe hết SK-070), VoiceOver đọc "Sang phần câu hỏi"; ô bước chỉ còn 3 ô; `playCompleted` luôn `false`, XP không có `xp_game_complete`. Dạng Chơi duy nhất còn lại là giỏ `sort_into_groups` (SK-071). Gói từ SK-078 có `min_app_version` 0.2.0, nên `MARKETING_VERSION` là 0.2.0.
- Dừng giữa bài: tiến độ ghi sau mỗi bước và mỗi lần kiểm tra vào `Library/Application Support/lessons/in_progress/<lesson id>.json`; bài xong ghi vào `lessons/history.json` (dạng `lesson_attempts` + `quiz_answers` cho SK-022). App bị tắt giữa bài thì mở lại vào đúng bước; bé bấm nút đóng thì lần sau mở app ở Trang chủ, vào bài lại thì tiếp đúng chỗ. Bỏ dở quá 7 ngày thì làm lại từ đầu.
  ```sh
  D="$(xcrun simctl get_app_container booted vn.sciencekids.app data)/Library/Application Support/lessons"
  cat "$D"/in_progress/*.json; cat "$D/history.json"
  ```
- `-SKResetProfile YES` xoá cả hồ sơ lẫn thư mục `lessons/`.
- UI test: `-only-testing:ScienceKidsUITests/LessonUITests` (luồng vàng Học → Quiz của bài không có Chơi, 4/6, dừng giữa bài, vùng chạm, audit, ảnh). Đáp án và chữ mong đợi đọc từ gói đã build (`content/.build/pack`) và `content/rules.json` (`ScienceKidsUITests/LessonFixture.swift`, bài mẫu SK-062). `testGoldenPathWithSystemReduceMotion` chỉ chạy khi simulator bật Reduce Motion.

## Quiz Đợt 1 (SK-047)

- **Xáo:** lựa chọn SC, MC, kho từ FB, thẻ OS hiện theo `SeededOrder` (Fisher–Yates trên SplitMix64, hạt giống `attemptId` + key câu, viết tay để Android dựng lại được; thuật toán ghi trong chú thích `SeededOrder.swift`, vector ở `SeededOrderTests.goldenPermutations`). Thẻ OS không bao giờ ra đúng thứ tự `answer`. Không xáo hai thẻ TF, cột biểu đồ, chỗ trống. Kệ Chơi dùng cùng thuật toán (khoá `play`).
- **`order_sequence`:** sai còn lượt thì thẻ đúng chỗ khoá lại (lá tre + triện), thẻ sai về kho; mũi tên giữa các ô; iPhone từ 4 thẻ xếp 2 hàng (`OrderLayout`), iPad một hàng.
- **`multi_choice`, nút Kiểm tra (SK-213, `MultiCheck`):** sau lượt sai, ô còn chọn giống hệt lượt vừa nộp thì khoá tới khi bé đổi lựa chọn; đã khác (ô sai vừa bị gỡ) thì khoá 800 ms. iPad in `instruction` của câu dưới bong bóng (SK-214), không có mới dùng `lesson.multi.instruction`. Sau một lượt, và khi mở lại bài, các ô đúng của lượt cuối còn dấu tích, cả khi câu đã xong (`MultiCheck.kept`, SK-215, SK-216). Mở lại câu bất kỳ kiểu nào còn lượt thì màn đứng sẵn ở tờ gợi ý, không chạy hiệu ứng (SK-216). Bài thử: `TestContent/discoverer/fixture-discoverer-multi`.
- **Biểu đồ:** tên cột luôn hiện; giá trị nguyên ≤ 10 thì vẽ khối đếm được (`BarChartLayout`).
- **Gợi ý** (Discoverer): bóng đèn cạnh nút nghe; chạm thì in, đọc `hint` và ghi `hint_used` (`markHintUsed`), câu xong thì nút ẩn giữ chỗ. Explorer không có nút.
- **Tổng kết:** bước `.recap` (`RecapStep`, `LessonRecap`): Màn 1 ba ý chính (hình nhóm Học ghép theo chữ, `KeyPointPictures`), Màn 2 thẻ "Ý sai → Ý đúng", từ mới, mục tiêu. Chế độ "Cả hai": mỗi câu ở Màn 2 (ý sai, ý đúng, mục tiêu) có dòng tiếng Việt nhỏ bên dưới như các bước khác (`RecapStep.secondLine`, bỏ khi VI trống hoặc trùng EN); Explorer có ảnh thì loa và nút VI xếp dọc bên phải hai dòng chữ, không đè lên ảnh (SK-052, 18/11).
- Chữ tiếng Việt có gạch nối giữa hai chữ cái (ô-xi) hiển thị bằng U+2011 (`String.keepingHyphenatedWords`).
- **Nhãn bé đọc để chọn** (thẻ kho FB, tên lựa chọn SC/MC, chữ thẻ Đúng/Sai, tên cột biểu đồ, từ mới ở Học và Tổng kết): `WordFitText` (`Views/WordFit.swift`) đo bằng font thật ở cỡ chữ đang dùng; một từ nằm một dòng, thu nhỏ tới 0,5, không bao giờ "…" hay ngắt giữa từ; cụm nhiều chữ xuống dòng ở dấu cách (tối đa 2 dòng, lựa chọn không hình 3 dòng). Bề rộng thẻ lấy từ `LabelWidths` (cùng số với `WordFitLayoutTests`); kho từ và lưới từ Tổng kết bớt một cột khi một từ vẫn không vừa ở 0,5 (Slide Over 320, cỡ chữ lớn). `WordFitLayoutTests` quét mọi nhãn của gói nhúng (EN và VI) trên bề rộng iPhone 16e, iPhone 16, iPad Pro 11 ở cỡ chữ mặc định và cỡ trần `xLarge`.

## Gói nội dung và giọng đọc (SK-016)

- **Nhúng gói:** build phase "Embed content pack" (`scripts/embed-content-pack.sh`, khai trong `project.yml`) chép `content/.build/pack` (build setting `SK_CONTENT_PACK_DIR`) vào bundle thành `pack/` mỗi lần build. Không có gói thì in `warning: Content pack not found…` trong log build và app chạy bằng fixture, không có tiếng. Thử bản không gói mà không xoá gói: `xcodebuild build … SK_CONTENT_PACK_DIR=/khong-co`. Script chạy ngoài sandbox (`ENABLE_USER_SCRIPT_SANDBOXING: NO` riêng target `ScienceKids`): nó chép cả cây file không biết trước, còn sandbox chỉ cho ghi đúng đường dẫn đã khai trong `outputFiles` (SK-016, sửa 2/11).
- **Đọc gói:** `ContentKit.ContentPack` đọc `catalog/v1/manifest.json`, kiểm `size` và `sha256` của từng `pack.json` trước khi decode (lệch: bỏ cả chủ đề, ghi log); asset kiểm khi được dùng (`assetData(for:)`; lệch: chỉ từ chối asset đó). Nguồn gói là protocol `PackSource` (`DirectoryPackSource` cho gói nhúng; GĐ 1 thêm nguồn tải mạng). Gói có trong app mà không mở được chủ đề nào thì app hiện `ContentErrorScreen` ("Chưa mở được bài học", nút Thử lại). Luật chấm lấy từ `rules` của manifest; `content_version` của lần làm bài là `topics[].version`.
- **Giọng đọc:** `AudioKit.SpeechPlayer` phát từng `Utterance` (danh sách clip), một cái một lúc: chạm cái mới thì dừng cái cũ, chạm lại thì phát lại từ đầu. `AVAudioPlayer`, session theo `AudioSessionPolicy.current` (đang là `.ambient`, mặc định tạm tới SK-020). Clip theo `voice_mode` của hồ sơ: `en` chỉ EN, `vi` chỉ VI, `both` EN rồi VI; thiếu clip thì bỏ qua lặng lẽ, nút nghe ẩn khi giọng đó không có clip nào. Tải trước clip của bước đang hiện và bước kế (`LessonSession.clipsToPreload`).
- **Tự phát** khi một bước mở (`LessonSession.autoplayUtterance`), không phát khi VoiceOver bật: câu hỏi ở Khởi động và Quiz (lời dặn, câu của bạn trong truyện, câu hỏi), lời dặn "Tap each group" ở Học, lời dặn và lời nhắn của giỏ ở Chơi. Thưởng không tự phát.
- **Debug:** `-SKAudioProbe YES` thêm phần tử trợ năng ẩn `debug.audio` mang nhật ký của `SpeechPlayer` (JSON) cho UI test; `-SKAssumeVoiceOver YES` coi như VoiceOver đang bật (simulator không có VoiceOver). Log: `xcrun simctl spawn booted log stream --predicate 'subsystem == "vn.sciencekids.app" && category IN {"audio","content"}'`.
- **Tắt tiếng khi agent chạy (SK-113, chỉ bản Debug):** `-SKMuteAudio YES` hoặc biến môi trường `SK_MUTE_AUDIO=1` thay backend của `SpeechPlayer` bằng `AudioKit.MutedClipBackend`: không gọi `AVAudioPlayer.play()`, không bật audio session; mỗi clip vẫn "phát" đúng độ dài rồi báo xong, nên tự phát, luật nghe hết của Học và luồng bài chạy như có tiếng. Kiểm: log `muted clip (SK-113)` ở category `audio`, hoặc probe `debug.audio` có `"muted":true`. Mọi UI test tạo app qua `SKApp.make()` (`ScienceKidsUITests/SKApp.swift`, đặt `SK_MUTE_AUDIO=1` trong `launchEnvironment` vì test gán đè `launchArguments`); test mới không dùng `XCUIApplication()` trực tiếp. Chạy tay: `xcrun simctl launch booted vn.sciencekids.app -SKMuteAudio YES` (thêm các cờ khác như thường), hoặc `SIMCTL_CHILD_SK_MUTE_AUDIO=1 xcrun simctl launch booted vn.sciencekids.app`. Bản Release không đọc cờ (`AudioMute` và chỗ đọc trong `LaunchOptions` nằm trong `#if DEBUG`).
- UI test: `-only-testing:ScienceKidsUITests/AudioUITests` (đi trọn bài với `en`, `both`, `vi`, chạm nhanh các từ của "Từ mới", VoiceOver); bị skip khi bản build không có gói.

## Tải chủ đề theo yêu cầu (SK-124)

- **Gói nhúng:** `SK_CONTENT_PACK_DIR` = `content/.build/pack-split/bundle` (nửa `bundle/` của `content-cli build --split`, SK-123): manifest đủ 34 chủ đề, pack + asset của 4 chủ đề đóng sẵn (Explorer #1, Discoverer #1, #2, Scientist #1). Chủ đề khác tải về khi bé chạm thẻ.
- **Nguồn tải:** `SK_CONTENT_BASE_URL` (Base.xcconfig trống; đặt trong `Config/Local.xcconfig`, xem `.example`) → Info.plist `SKContentBaseURL`. Trống: chỉ chủ đề đóng sẵn, thẻ khác ghi "Chưa có trên máy", không tải. Release chỉ nhận `https`; Debug nhận cả `http://localhost` (build phase "Debug ATS for localhost", `scripts/debug-ats-localhost.sh`, thêm `NSAllowsLocalNetworking` vào Info.plist đã build, chỉ Debug). Debug ghi đè được bằng `-SKContentBaseURL <url>` hoặc env `SK_CONTENT_BASE_URL` (`none`: tắt tải); `-SKResetDownloads YES` xoá kho (cũng xoá theo `-SKResetProfile`).
- **Kho:** `Application Support/content-store` (`ContentKit.ContentStore`, `isExcludedFromBackup`), bố cục như gói: `assets/<sha256>.<ext>` một bản dùng chung, `topics/<id>/<version>/pack.json` + `files.json` + `installed.json` (ghi cuối = commit), `staging/<id>/<version>/` (file đã kiểm sha của lượt tải dở). `StorePackSource` đọc kho trước, rồi bundle; pack trong kho chỉ thấy khi có `installed.json`.
- **Bộ tải:** `ContentKit.TopicDownloader` (actor, URLSession ephemeral, không cookie, không cache, chỉ `GET` đường dẫn tĩnh): `files.json` (kiểm `files_sha256`) → bỏ file đã có (kho, bundle, staging) → kiểm dung lượng → tải 4 file một lúc, kiểm size + sha256 từng file → chuyển vào kho. Lỗi: `offline`, `notEnoughSpace`, `verifyFailed` (xoá file đó), `server`. `ManifestFetcher` tải manifest từ xa sau khi mở app (If-None-Match / If-Modified-Since), lưu cho lần mở sau; `ContentCatalog` chọn manifest mới hơn (`generated_at`) và phiên bản mỗi chủ đề (giữ bản cũ khi bản mới chưa đủ hoặc bé đang dở bài; cập nhật tải lặng lẽ).
- **UI test:** `SKApp.make()` đặt env `SK_CONTENT_PACK` = `content/.build/pack-split/remote` (cây đủ chủ đề) nên test bài của chủ đề không đóng sẵn vẫn chạy như trước; `SKApp.makeBundleOnly(baseURL:)` cho test tải (`SK124DownloadUITests`). Ca tải thật cần server: `cd content/.build/r2-dryrun && python3 -m http.server 8765`, rồi `TEST_RUNNER_SK124_SERVER=http://localhost:8765 xcodebuild test … -only-testing:ScienceKidsUITests/SK124DownloadUITests`.
- Log: category `download` và `content`.

## Đồng bộ Supabase (SK-022)

- **Cấu hình:** `Config/Local.xcconfig` (gitignore, mẫu ở `Local.xcconfig.example`) đặt `SK_SUPABASE_URL` (viết `https:/$()/…`) và `SK_SUPABASE_PUBLISHABLE_KEY`; Info.plist đưa vào app thành `SKSupabaseURL`, `SKSupabasePublishableKey`. Không có hai giá trị đó thì app chạy không server. Không bao giờ để `service_role` hay secret trong app.
- **Thư viện:** `supabase-swift` 2.55.4 (ghim `exact` trong `Packages/SKKit/Package.swift`), chỉ dùng `Auth` và `PostgREST`, chỉ module `Sync` dùng. Phiên bản các gói phụ thuộc ghim ở `apps/ios/Package.resolved`; `bootstrap.sh` chép file này vào project mỗi lần sinh.
- **Module `Sync`:** `SyncEngine` (khách ẩn danh: session trong Keychain, còn sau khi xoá app cài lại; `create_child_profile` với `p_id` = id hồ sơ trên máy; hàng đợi attempt `Application Support/sync/queue.json`, gửi ≤ 50 mỗi lần, backoff 15 s → 15 phút; `get_home`), `SupabaseTransport` (Supabase thật), `SyncTransport` (protocol, test dùng server giả). Trạng thái ở `sync/state.json` (install id, user, liên kết hồ sơ, attempt đã lên server, Home gần nhất).
- **Khi nào gửi:** sau khi mở nội dung lúc khởi động, sau khi tạo hồ sơ, ngay khi xong bài, khi app trở lại foreground, khi có mạng lại (`NWPathMonitor`), và theo backoff khi app đang mở. Hàng đợi dựng lại từ `lessons/history.json` mỗi lần, nên attempt không mất nếu app tắt giữa chừng.
- **Trang chủ:** sao và chuỗi ngày tính trên máy (`computeStreak`, `localDate` của `LessonEngine`); hết hàng đợi và `get_home` cùng "hôm nay" thì hiện số của server. Số sao trên máy là tổng sao cao nhất từng bài, gộp cả các bài trong `get_home` gần nhất (bài server có mà máy không có không bị mất khi một attempt còn chờ gửi; SK-052).
- **File hỏng:** `child_profile.json`, `lessons/history.json`, `sync/*.json` không đọc được thì đổi tên thành `<tên>.corrupt-<giờ UTC>` (có log) rồi mới ghi mới. Hồ sơ hỏng mà lịch sử bài chỉ có một bé thì hồ sơ mới giữ id bé đó.
- **Debug:** `-SKSyncOff YES` (không gọi server; các UI test không về đồng bộ đều dùng), `-SKSyncProbe YES` (phần tử ẩn `debug.sync`, JSON), `-SKSyncUnreachable YES` (thay địa chỉ server bằng địa chỉ không tồn tại, như máy mất mạng), `-SKResendLastAttempt <n>` (gửi lại attempt cuối n lần). App làm host cho unit test thì tự tắt đồng bộ. Log: `xcrun simctl spawn booted log stream --predicate 'subsystem == "vn.sciencekids.app" && category == "sync"'`.
- Xem trạng thái trên simulator:
  ```sh
  D="$(xcrun simctl get_app_container booted vn.sciencekids.app data)/Library/Application Support/sync"
  cat "$D/state.json" "$D/queue.json"
  ```
- UI test: `-only-testing:ScienceKidsUITests/SyncUITests` ghi dữ liệu thử lên staging (khách ẩn danh của simulator đó). `xcrun simctl keychain <máy> reset` để có khách mới.

## Tài khoản phụ huynh, hai hồ sơ (SK-182)

- **Mô hình:** khách (ẩn danh) 1 hồ sơ; tài khoản phụ huynh (email + mã 6 số, không mật khẩu) có số hồ sơ server trả trong `list_child_profiles.limit` (hiện 2). Hồ sơ trên máy ở `Application Support/profiles.json` (bản cũ `child_profile.json` tự nâng). Cờ `AppFeatures.parentAccountsEnabled`.
- **Màn:** `ScienceKids/Account/`: cổng phụ huynh (phép nhân), email, mã (đếm ngược 60 s), xong, "Ai đang học?" (bấm avatar ở Trang chủ, hoặc tự mở khi máy có ≥ 2 hồ sơ), Thêm hồ sơ, Góc phụ huynh (mục Tài khoản, vào qua cổng từ "Ai đang học?"), hộp thoại đăng xuất / hồ sơ khách. Chào mừng có "Đã có tài khoản? Đăng nhập".
- **Server giả (Debug):** `-SKFakeAccount YES` thay Supabase bằng `Debug/FakeAccountServer.swift` (lưu ở `Application Support/debug-fake-account.json`, `-SKResetProfile YES` xoá). Mã đúng `123456`; `000000` hết hạn; `111111` mất mạng; mã khác là sai. Email `offline@example.com` mất mạng, `busy@example.com` quá nhiều lần. Có sẵn `family@example.com` với 2 hồ sơ (Lan lớp 2, Bin lớp 1) để thử đăng nhập máy mới.
- **UI test:** `-only-testing:ScienceKidsUITests/AccountUITests` (3 test, server giả, không mạng, tắt tiếng như mọi UI test).

### Thử email thật trên staging (T3, sau khi Duy sửa mẫu email, `docs/cho-duy.md` mục 21a)

1. Supabase staging → Authentication → Email Templates: mẫu **Magic Link** và **Change Email Address** có `{{ .Token }}` (mã 6 số); Providers → Email và Anonymous sign-ins đang bật.
2. `Config/Local.xcconfig` trỏ staging (URL + publishable key), build bản Debug lên simulator hoặc máy thật, **không** có `-SKFakeAccount` hay `-SKSyncOff`.
3. Đăng ký: tạo hồ sơ khách → bấm avatar ở Trang chủ → Góc phụ huynh → giải phép nhân → Đăng ký → nhập email thật (với SMTP mặc định của Supabase chỉ email thành viên project nhận được thư) → nhập mã trong thư "Change Email Address" → Xong. Kiểm trên dashboard: Authentication → Users có user đó với email, `is_anonymous` = false, vẫn cùng user id của khách.
4. Thêm hồ sơ thứ hai từ Góc phụ huynh hoặc ô Thêm ở "Ai đang học?"; lần thứ ba phải báo "Đã đủ 2 hồ sơ".
5. Máy thứ hai: Chào mừng → "Đã có tài khoản? Đăng nhập" → email → mã trong thư "Magic Link" → hai hồ sơ hiện ở "Ai đang học?". Cho hai máy chơi hai hồ sơ cùng lúc rồi xem tiến độ từng bé.
6. Đăng xuất một máy (Góc phụ huynh → Đăng xuất): máy về Chào mừng, máy kia vẫn chạy.
- Mã sai và mã hết hạn GoTrue đều trả `otp_expired`; app báo "hết hạn" khi đã quá 1 giờ kể từ lúc gửi, còn lại báo "chưa đúng". Gửi lại mã sau 60 s; Supabase còn giới hạn số thư mỗi giờ (`over_email_send_rate_limit` → "Bố mẹ thử lại sau ít phút").
- App không log email (log chỉ ghi mã lỗi).

## Gallery DesignSystem (SK-008, chỉ bản Debug)

```sh
xcrun simctl launch booted vn.sciencekids.app -SKGallery YES                      # mở gallery
xcrun simctl launch booted vn.sciencekids.app -SKGallery YES -SKGalleryScrollTo motion   # header|shadows|cards|buttons|tags|progress|choices|motion
xcrun simctl launch booted vn.sciencekids.app -SKGallery YES -SKReduceMotion YES  # tắt motion ở mức app
# Reduce Motion của hệ thống trên simulator (giống Settings › Accessibility › Motion), mở lại app sau khi đổi:
xcrun simctl spawn booted defaults write com.apple.Accessibility ReduceMotionEnabled -bool YES
```

Tham số khởi động đọc từ `ProcessInfo.arguments` (không qua `UserDefaults`), bản Release bỏ qua. Log motion: `xcrun simctl spawn booted log stream --level debug --predicate 'subsystem == "vn.sciencekids.designsystem"'` in `start lay …` hoặc `skip lay: reduce motion`.

Thêm `-derivedDataPath <thư mục>` nếu muốn log và `.app` ở chỗ cố định. Nên để DerivedData ngoài `apps/ios`: trong đó có nhiều bản sao bundle id, làm phép kiểm "bundle id ở một chỗ" bị đếm sai.

## Cấu trúc

```
apps/ios/
  project.yml              # nguồn duy nhất của project
  bootstrap.sh
  scripts/                 # embed-content-pack.sh (build phase), extract-canvas-art.py, import-topic-icons.sh, import-material-icons.sh
  Config/Base.xcconfig     # bundle id, version, team (để trống)
  Config/Local.xcconfig.example
  ScienceKids/             # app target mỏng
    App/                   # @main, RootView (LayoutMetrics, trần Dynamic Type), AppModel (hồ sơ, route), tham số khởi động
    Onboarding/            # Chào mừng, Hồ sơ của bé (SK-011)
    Home/                  # Trang chủ, MainFlow (NavigationStack)
    Collection/            # tab Thẻ, Huy hiệu, Từ vựng và bộ từ của một bài (SK-035), từ đã nhớ trên máy
    Topic/                 # Chủ đề
    Content/               # nội dung nhúng (gói hoặc fixture), màn lỗi gói, danh sách bài
    Sync/                  # attempt → payload, sao và chuỗi ngày Trang chủ, theo dõi mạng (SK-022)
    Common/                # header, chip, hình (avatar, chủ đề), số đo canvas
    Debug/                 # GalleryView (SK-008), AudioProbe (SK-016), SyncProbe (SK-022), chỉ biên dịch ở Debug
    Info.plist
    Resources/
      Fonts/               # Phudu, Be Vietnam Pro + OFL.txt; xem Fonts/README.md
      Localizable.xcstrings   # chuỗi giao diện EN + VI
      PrivacyInfo.xcprivacy
      Assets.xcassets      # app icon (AppIcon: Any, Dark, Tinted), màn khởi động (LaunchBackground, LaunchMark), hình giấy cắt SVG (Art/)
  ScienceKidsTests/        # unit test của app (font, Info.plist, chuỗi, tham số khởi động, luồng mở app)
  ScienceKidsUITests/      # UI test: gallery (SK-008), luồng mở app (SK-011), bài học (SK-012)
  Packages/SKKit/          # Swift package nội bộ, một target mỗi module
    Sources/{DesignSystem,ContentModel,LessonEngine,ContentKit,LessonPlayer,AudioKit,Profiles,Sync}
    Tests/{…}Tests
```

Phụ thuộc giữa module (technical-plan B7.1): `LessonPlayer` → `DesignSystem`, `ContentModel`, `LessonEngine`, `AudioKit`, `Profiles`; `ContentKit` → `ContentModel`; `Sync` → `Profiles` và supabase-swift (`Auth`, `PostgREST`); `LessonEngine` và `Profiles` không phụ thuộc gì (thuần Foundation). `supabase-swift` là thư viện bên ngoài duy nhất (ios-test-build mục 5).

## Lên máy thật và TestFlight (SK-171)

`scripts/archive.sh` làm bản Release: `xcodebuild archive` (Release, `generic/platform=iOS`) rồi `-exportArchive`. Đầu ra ở `build/archive/` (gitignore): `ScienceKids.xcarchive`, `export-<method>/ScienceKids.ipa`. Số build (`CFBundleVersion`) = `git rev-list --count HEAD` lúc chạy; `MARKETING_VERSION` giữ trong `Config/Base.xcconfig`. Script không bao giờ upload lên Apple: upload do Duy tự bấm.

| Cờ | Ý nghĩa |
| --- | --- |
| `--method development \| release-testing \| app-store-connect` | chọn `Config/ExportOptions-<method>.plist` (mặc định `development`, trong file là `debugging`, tên của Xcode 15.3+) |
| `--pack bundle` (mặc định) | nhúng `content/.build/pack-split/bundle` như bản phát hành (4 chủ đề có sẵn, còn lại tải về) |
| `--pack flat` | nhúng gói phẳng `content/.build/pack` đủ mọi chủ đề, khi kho tải (R2) chưa có; `.app` khoảng 590 MB |
| `--skip-export` | chỉ archive (có ký), không ra `.ipa`; cài `.app` trong archive bằng `devicectl` |
| `--unsigned` | archive với `CODE_SIGNING_ALLOWED=NO`, không export; chỉ để kiểm trên máy không có team, không cài được |
| `--allow-provisioning` | thêm `-allowProvisioningUpdates`: Xcode được đăng ký bundle id, thiết bị và tạo profile trên tài khoản Apple. Chỉ chủ tài khoản bật |
| `--dry-run` | in các lệnh, không chạy |

Trước khi chạy (cả hai đường): chép `Config/Local.xcconfig.example` thành `Config/Local.xcconfig` (gitignore), bỏ `//` ở dòng `DEVELOPMENT_TEAM` và điền Team ID (Xcode › Settings › Accounts › chọn team; hoặc developer.apple.com › Membership). Không đưa Team ID vào file nào khác trong git. Gói nội dung phải có sẵn (`tools/content-cli`, không chạy `content-cli build`/`tts` cùng lúc với archive).

### Đường 1: Apple ID miễn phí (Personal Team)

1. Xcode › Settings › Accounts › `+` › Apple ID, đăng nhập. Team hiện là "<tên> (Personal Team)"; Team ID của Personal Team lấy ở cùng chỗ (hoặc trong Xcode › target ScienceKids › Signing & Capabilities sau khi chọn team).
2. Điền `DEVELOPMENT_TEAM` trong `Config/Local.xcconfig`, chạy `./bootstrap.sh`.
3. Cắm iPhone/iPad, trên máy bật Settings › Privacy & Security › Developer Mode (iOS 16+), khởi động lại máy khi được hỏi.
4. Lần đầu cần profile cho máy: mở `ScienceKids.xcodeproj`, chọn máy thật làm đích, bấm Run một lần (Xcode tự đăng ký máy và tạo profile). Hoặc thêm `--allow-provisioning` ở bước 5.
5. Archive (Personal Team không export được `.ipa` cho mọi trường hợp, nên lấy thẳng `.app`):
   ```sh
   scripts/archive.sh --method development --pack flat --skip-export
   xcrun devicectl list devices                     # lấy Identifier của máy
   xcrun devicectl device install app --device <identifier> \
     build/archive/ScienceKids.xcarchive/Products/Applications/ScienceKids.app
   ```
6. Trên máy: Settings › General › VPN & Device Management › Developer App › tin cậy Apple ID đó. Mở app.
7. Giới hạn: bản cài hết hạn sau 7 ngày (app không mở được nữa), tối đa 3 máy mỗi Apple ID. Gia hạn: cắm máy, chạy lại bước 5 (số build tăng theo commit; dữ liệu trong app giữ nguyên khi cài đè).

### Đường 2: Apple Developer Program (TestFlight)

1. Duy tạo app trên App Store Connect (My Apps › `+` › New App) với đúng bundle id ở `SK_BUNDLE_ID` (`Config/Base.xcconfig`, chốt ở SK-020).
2. Điền `DEVELOPMENT_TEAM` của team trả phí trong `Config/Local.xcconfig`, chạy `./bootstrap.sh`.
3. Archive và export:
   ```sh
   scripts/archive.sh --method app-store-connect                 # gói bundle như bản phát hành
   # lần đầu chưa có certificate/profile Distribution trên máy: thêm --allow-provisioning
   ```
   Ra `build/archive/export-app-store-connect/ScienceKids.ipa`.
4. Upload (Duy tự bấm, team không upload): `open build/archive/ScienceKids.xcarchive` (Xcode mở archive trong Organizer) › Distribute App › App Store Connect; hoặc kéo `.ipa` vào app Transporter. Câu hỏi tuân thủ xuất khẩu (mã hoá) xem SK-171 "Câu hỏi còn mở".
5. App Store Connect › TestFlight › Internal Testing › thêm tester nội bộ (người trong team, tối đa 100); họ cài qua app TestFlight. Tester ngoài team cần beta review, ngoài phạm vi.
6. Cài thử trực tiếp một máy đã đăng ký mà không qua TestFlight: `--method release-testing` (ad hoc), cài `.ipa` bằng `xcrun devicectl device install app --device <identifier> <file.ipa>`.

### Kiểm trên máy thật (Duy, SK-020)

- **Nút gạt im lặng:** gạt sang im lặng, vào bài, chạm nút nghe: ghi có tiếng hay không (session `.ambient` thì im; kết quả để chốt SK-016).
- **Icon:** giữ màn hình chính › Edit › Customize › thử Dark và Tinted, icon B hiện đúng, không nền trong suốt.
- **Màn khởi động iPad:** mở app trên iPad, `LaunchMark` canh giữa, đúng cỡ, không méo khi xoay.
- Chơi trọn một bài có tiếng; với `--pack flat` thử mở một chủ đề ngoài 4 chủ đề có sẵn.

## Đổi bundle id, version, team

- **Bundle id** chỉ viết ở một dòng: `SK_BUNDLE_ID` trong `Config/Base.xcconfig`. App dùng `$(SK_BUNDLE_ID)`, unit test dùng `$(SK_BUNDLE_ID).tests`. Sửa dòng đó rồi chạy `./bootstrap.sh`. Bundle id hiện là tạm, chốt ở SK-020.
- **Version:** `MARKETING_VERSION`, `CURRENT_PROJECT_VERSION` trong `Config/Base.xcconfig`. `CURRENT_PROJECT_VERSION` ở đó chỉ dùng cho Debug và test; bản archive lấy `git rev-list --count HEAD` (SK-171).
- **Team và cấu hình riêng từng máy:** chép `Config/Local.xcconfig.example` thành `Config/Local.xcconfig` (đã gitignore) rồi điền `DEVELOPMENT_TEAM`. `Base.xcconfig` tự `#include?` file này; không có file thì bỏ qua. Ký cho máy thật: mục "Lên máy thật và TestFlight (SK-171)".

## Quy ước

- Chuỗi giao diện (nút, thông báo) nằm trong `Localizable.xcstrings`, khoá dạng `man.vai_tro` (ví dụ `placeholder.title`), đủ EN và VI. Chữ của bài học đến từ gói nội dung, không để ở đây. Số in theo ngôn ngữ giao diện của app, không theo vùng của máy (`AppLocale`, đặt `\.locale` ở `RootView`: tiếng Anh "1,666", tiếng Việt "1.666"; SK-052).
- iPhone khoá dọc; iPad xoay đủ 4 hướng, không đặt `UIRequiresFullScreen` để Split View và Slide Over chạy được (B7.10).
- Dùng API cần khai lý do (UserDefaults, thời gian khởi động, dung lượng ổ…) thì thêm vào `PrivacyInfo.xcprivacy` trong cùng ticket.
- Màu, chữ, bóng, motion và bố cục lấy từ `DesignSystem` (`Tokens`, thành phần giấy, `.typography`, `.paperShadow`, `.motion`, `LayoutMetrics`); không viết hex hay số đo trong view. Colorset `LaunchBackground` là ngoại lệ duy nhất vì `UILaunchScreen` chỉ nhận tên asset (SK-008).

## Nội dung và luật chấm

- `ContentModel` (SK-009): model Codable viết tay theo `packages/content-schema/schema/`. Đọc file bằng `ContentDecoder` (không dùng `JSONDecoder` trần): lỗi có JSON pointer của trường (`/title`), block `type` hay quiz `format` lạ bị bỏ khỏi `Lesson` và ghi log `os.Logger` category `content`. Kiểu `Text`, `Image` của schema tên là `BilingualText`, `ContentImage` để không trùng SwiftUI.
- `LessonEngine` (SK-010): Swift thuần, không I/O, không phụ thuộc module khác. `scoreItem`, `scoreLesson`, `computeStars` đọc tham số từ `Rules`; `computeXP` đọc `XPRules`. Lỗi trả `Result.failure` với mã của vector.
- Test của hai module đọc thẳng `packages/content-schema/fixtures/` và `packages/content-schema/test-vectors/` qua đường dẫn tính từ `#filePath`; không chép fixture hay vector vào `apps/ios`. Sửa vector thì chạy lại test, không cần build lại gì khác.
