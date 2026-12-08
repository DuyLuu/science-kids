# SK-142 · `OnboardingUITests.testEveryGroupAndAnUnwrittenTopic` đỏ vì không còn chủ đề chưa soạn

Trạng thái: **done `5fe9210`** (08/12) · Ngày: 2026-12-08 · Phụ trách: tester (xác nhận) → ios-dev (sửa) · Tester: tester
Nguồn: SK-136 Thảo luận "ios-dev chuẩn bị" (`OnboardingUITests.swift:264`, `:276` đòi một chủ đề Discoverer chưa soạn và `new-moving-earth` chưa soạn; nay cả 33 chủ đề syllabus đều có `lesson_id`); SK-062 mục 7, SK-101 mục 7, SK-030 (lịch sử test); `docs/progress-2026-12-08.md` "Nợ mới".

## Mục tiêu
Bộ UI test Onboarding xanh trở lại mà vẫn kiểm được nhánh "Sắp có" / "Coming soon" của chủ đề và bài chưa soạn, dù danh mục thật không còn chủ đề nào chưa soạn.

## Phạm vi
1. **tester, không simulator:** xác nhận test đỏ từ commit nào bằng lịch sử `content/syllabus.json` (+ gói) và đọc code test: commit nào làm chủ đề Discoverer chưa soạn cuối cùng có `lesson_id`, commit nào làm `new-moving-earth` có bài (dự đoán SK-104 `57e1be6`, 03/12); lần cuối test này chạy xanh có ghi ở ticket nào. Ghi bảng ngắn ở Thảo luận.
2. **ios-dev:** sửa test để không phụ thuộc danh mục thật còn chủ đề chưa soạn. Hướng gợi ý (ios-dev chọn, ghi lý do): cờ DEBUG chỉ cho UI test (kiểu `-SKSeedProgress`) giả một chủ đề/bài chưa soạn; hoặc tách phần "Sắp có" sang unit test với fixture syllabus và giữ phần chip nhóm, số chủ đề ở UI test. Không bỏ ý kiểm nào khác của test (nhóm mặc định, số chủ đề mỗi chip, tiêu đề Hành trình, mở chủ đề). Cờ mới không có trong Release.
3. **tester:** chạy test này trong lượt simulator chung của SK-138–SK-140 (một lượt), xác nhận đỏ ở HEAD cũ (theo đọc code/log) và xanh sau sửa.

## Ngoài phạm vi
- Đổi giao diện "Sắp có", đổi danh mục, thêm chủ đề.

## Tiêu chí nghiệm thu
- [x] Thảo luận có: commit làm test đỏ (kèm lý do theo code), lần xanh cuối có bằng chứng (ticket/log), hoặc ghi "không có bằng chứng" nếu không tìm thấy.
- [x] `OnboardingUITests.testEveryGroupAndAnUnwrittenTopic` (hoặc test thay thế đặt tên rõ) pass trên iPhone 16 (tắt tiếng SK-113) trong lượt chung; nhánh "Sắp có" vẫn được kiểm (UI hoặc unit), ghi rõ ở đâu.
- [x] Cờ DEBUG mới (nếu có) không lọt Release (`InfoPlistTests` hoặc kiểm tương đương), không đổi hành vi app thật.
- [x] Không đụng 4 file đường bay thẻ chờ Duy (`PlayDragParts.swift`, `OneBasketSortStep.swift`, `SortStep.swift`, `BasketFlightTests.swift`).
- [x] Commit riêng một lần (mã SK-142): `5fe9210`. Swap < 0,5 GB lúc tới lượt thì không chạy simulator, giữ ticket `review` và ghi nợ.

## Phụ thuộc
- Lượt simulator chung với SK-138–SK-140. ios-dev sửa trước lượt build chung.

## Quyết định đã ghi
- (pm 08/12) Mở ticket riêng thay vì sửa trong lô nội dung, vì lỗi không do chữ bài (SK-136 ghi đỏ từ trước lô).
- (pm 08/12, sau tester phần 1) **Đỏ từ `6d72a21` (SK-103, 03/12) ở `:277`, thêm `:264` từ `57e1be6` (SK-104); xanh cuối 02/12 (SK-101, SK-112 A).** Chọn **hướng 1**: cờ DEBUG chỉ cho UI test làm app coi chủ đề chỉ định như chưa soạn, giữ trọn luồng UI thật ("Sắp có", ghi chú bài, không `topic.question`/`topic.words`). Hướng 2 (unit test với fixture) ios-dev thêm nếu rẻ, không bắt buộc. Lý do: nhánh "Sắp có" là thứ bé nhìn thấy khi danh mục mở thêm chủ đề sau v1, cần kiểm bằng UI; cờ theo mẫu `-SKSeedProgress` đã có.

- (ios-dev 08/12) Cờ `-SKUnwrittenTopics <key,key…>` (khoá syllabus) áp ở `Journey` (ContentKit, hàm thuần): chủ đề chỉ định được dựng như dòng syllabus không có `topic_id`/`lesson_id`, nghĩa là y như một chủ đề chưa soạn thật (tên của syllabus, không có nội dung, không `topicID` nên không có thẻ tải, nội dung của nó không bị nối vào cuối hành trình nên số chủ đề giữ nguyên). Chỉ hành trình (bản đồ Trang chủ, màn chủ đề, thẻ "Học tiếp") coi nó là chưa soạn; thư viện vẫn giữ bài (thẻ sưu tầm, `-SKOpenLesson` không đổi). Chọn chủ đề Discoverer **#11 `what-plants-do-and-what-they-need`** vì nó là chủ đề chưa soạn đầu tiên ở lần xanh cuối (02/12), nên quãng cuộn bản đồ giống lần đã xanh.

## Câu hỏi còn mở

## Thảo luận

### tester 08/12 (phần 1: đỏ từ khi nào)

Không simulator, không build; mọi kết luận "đỏ" là **theo đọc code, chưa chạy**. Số liệu lấy bằng `git show <commit>:content/syllabus.json` (đếm `lesson_id` mỗi chủ đề).

**Test cần gì.** `OnboardingUITests.swift` đọc `content/syllabus.json` qua `Self.syllabus()` (`:86-101`); "đã soạn" = chủ đề có ít nhất một bài mang `lesson_id` (`written`, `:98`). Test đòi: (a) `:264` một chủ đề Discoverer chưa soạn (`XCTUnwrap`, dừng cứng nếu không có); (b) `:276-277` `new-moving-earth` có trong syllabus và `written == false`; (c) `:279-280` mở nó thì `topic.progress` = "Sắp có", có `topic.lesson.soon.1`; (d) `:289-297` chủ đề Discoverer chưa soạn mở ra đủ `topic.lesson.soon.N`, không có `topic.question`/`topic.words`, bấm bài 1 ra "Bài này đang được soạn, sắp có nhé.". Các ý khác (chip nhóm, `N chủ đề`, tiêu đề Hành trình `:271`, `:286`) không phụ thuộc chuyện chưa soạn.

**Mốc theo syllabus.json** (số chủ đề Discoverer không có `lesson_id` / `new-moving-earth` có bài):

| Commit | Ngày | Discoverer chưa soạn | `new-moving-earth` |
| --- | --- | --- | --- |
| `f3cbd73` (SK-112 A) | 02/12 | 4 | chưa |
| `2180eec` (SK-102) | 03/12 | 3 | chưa |
| `6d72a21` (SK-103) | 03/12 | 1 (`living-things-and-the-environment`) | **có (7 bài)** |
| `57e1be6` (SK-104) | 03/12 | **0** | có |
| `942cad0` (SK-110) → HEAD | 06/12 → nay | 0 | có |

Chi tiết: `6d72a21` gắn `lesson_id` cho `introduction-to-light-and-shadows` (8), `introduction-to-sound` (7), `new-stars-and-the-universe` (8) và **`new-moving-earth` (7)**; `57e1be6` gắn cho `living-things-and-the-environment` (6) và `new-climates-of-the-world` (7). Dự đoán "SK-104 làm `new-moving-earth` có bài" **sai một chút**: id Moving Earth vào syllabus từ SK-103 (`6d72a21`), SK-104 là commit làm chủ đề Discoverer cuối cùng có bài.

**Kết luận (theo đọc code, chưa chạy):**
- Dòng đỏ đầu tiên là **`:277`** (`XCTAssertFalse(moving.written, ...)`) từ **`6d72a21`** (03/12 12:50, SK-103), kéo theo `:279` và `:280` (chủ đề đã có bài nên không còn "Sắp có", `topic.lesson.soon.1` không tồn tại).
- Từ **`57e1be6`** (03/12 21:12, SK-104) thêm `:264` đỏ cứng (`XCTUnwrap` ném lỗi, test dừng trước khi mở app). HEAD hiện tại vẫn đỏ ở `:264`; sửa riêng `:277` chưa đủ.
- File test không đổi từ `f3cbd73` (02/12), nên đỏ do **dữ liệu syllabus**, không do mã app.

**Lần xanh cuối có bằng chứng:** 02/12, SK-101 `docs/backlog/SK-101-scientist-lesson-format.md:410` (`testEveryGroupAndAnUnwrittenTopic` pass 31,6 s; có kiểm Moving Earth chưa soạn); lần cuối còn nguyên điều kiện là vòng 2 SK-112 mục A (02/12, `docs/backlog/SK-112-ipad-own-layouts.md:109`, `docs/progress-2026-12-03.md:11`: iPhone 16 `OnboardingUITests` 10 ✔ + 1 skip, trước `2180eec`). Sau `6d72a21` không ticket nào ghi chạy lại `OnboardingUITests` (SK-130/SK-136 chỉ nhắc nợ). Không có log `.log` nào trong `apps/ios/build/` chứa tên test này.

**Đề xuất cho ios-dev (không viết code):**
1. **Cờ DEBUG kiểu `-SKSeedProgress`** (vd. `-SKHideLessons <topicKey,...>` hoặc `-SKUnwrittenTopics`): app coi chủ đề chỉ định như chưa có bài. Ưu: giữ nguyên toàn bộ luồng UI thật (map, "Sắp có", ghi chú bài); sửa test ít. Nhược: thêm đường mã trong Journey/Topic, phải chứng minh không lọt Release (`InfoPlistTests`), có nguy cơ lệch hành vi thật.
2. **Tách "Sắp có" sang unit test với fixture syllabus** (Journey/Topic model, kiểm `topic.progress`, danh sách `soon.N`), UI test giữ chip, số chủ đề, tiêu đề Hành trình, mở một chủ đề đã soạn. Ưu: không cờ mới, nhanh, bền khi danh mục đủ. Nhược: mất kiểm render thật trên simulator (nhãn "Sắp có", ghi chú bài, không `topic.question`/`topic.words`); cần giữ một UI test khác phủ nhánh này, hoặc ghi "chưa kiểm UI".
3. **Fixture syllabus cho UI test** (biến env trỏ tới `syllabus.json` thử có 1 chủ đề bị rút `lesson_id`, app đọc qua cờ DEBUG). Ưu: dữ liệu giả sát thật. Nhược: nặng nhất (gói nội dung thật vẫn phát bài đã soạn, dễ lệch giữa syllabus và gói; phải xử lý cả `Journey` lẫn downloader SK-124).
Gợi ý của tester: hướng 1 cho UI test (phủ nhánh nhìn thấy được) cộng hướng 2 cho logic; nếu chỉ chọn một thì hướng 1.

### ios-dev 08/12 (sửa)

**Cách làm (hướng 1, thêm hướng 2 vì rẻ).** Thêm cờ DEBUG `-SKUnwrittenTopics <key,key…>` (khoá syllabus, ngăn bằng dấu phẩy). `LaunchOptions` đọc cờ này trong khối `#if DEBUG` của `init`, cùng chỗ với `-SKSeedProgress`. `AppContent` truyền tập khoá vào `Journey.all(…, unwritten:)` (mặc định `LaunchOptions.current.unwrittenTopics`, `replacingPack` giữ nguyên tập khoá; khoá không có trong syllabus thì ghi log lỗi). `Journey.topics` dựng chủ đề được chỉ định từ dòng syllabus đã bỏ `topic_id`/`lesson_id`: không nội dung, không `topicID` (nên không có thẻ tải SK-124), tên bài lấy từ syllabus, mọi bài "Chưa có nội dung"; nội dung của nó không bị nối vào cuối, nên "N chủ đề" giữ đúng số của syllabus. Bản Release không đọc cờ nào nên tập khoá luôn rỗng và hành vi app thật không đổi.

**Test.**
- `OnboardingUITests.testEveryGroupAndAnUnwrittenTopic` chạy với `-SKUnwrittenTopics what-plants-do-and-what-they-need,new-moving-earth`. Giữ mọi ý kiểm cũ: nhóm mặc định, "N chủ đề" của cả 3 chip, tiêu đề "Hành trình Explorer"/"Hành trình Year 4", thẻ `home.start_lesson`, Moving Earth "Sắp có" + `topic.lesson.soon.1`, chủ đề Discoverer có đủ `soon.1…N` và không có `N+1`, không có `topic.question`/`topic.words`, bấm bài 1 hiện "Bài này đang được soạn, sắp có nhé.". Thêm một ý: Moving Earth không có dòng `topic.lesson.1` (dòng bài đã soạn). Bỏ hai chỗ test đòi syllabus còn chủ đề chưa soạn (`:264`, `:277`).
- `OnboardingUITests.testEnglishInterface` cũng đỏ cùng lý do từ `57e1be6` (`:367` `XCTUnwrap` tìm chủ đề Discoverer chưa soạn). Tôi sửa cùng cách: chạy với cờ, đọc "Coming soon" ở chủ đề #11.
- Hướng 2: `JourneyTests.unwrittenTopicsLayNothingWritten` (ContentKitTests). Kiểm chủ đề ghép fixture bị đánh dấu: không nội dung, `topicID == nil`, tên và số bài lấy từ syllabus, `JourneyStop` ở `.comingSoon`, mọi bài `.comingSoon`, `continueTarget == nil`; các chủ đề khác không đổi, không nối thêm gì vào cuối; khoá lạ không đổi gì; không có syllabus thì cờ không có tác dụng.
- Kiểm cờ không lọt Release (tương đương `InfoPlistTests`): `LaunchOptionsTests.unwrittenTopics` kiểm cách đọc cờ và xác nhận test host không có khoá nào; `LaunchOptionsTests.everySwitchIsReadInsideDebugOnly` đọc mã nguồn `LaunchOptions.swift` và đòi mọi dòng đọc cờ (`"-SK…"`, biến env, kiểm tắt tiếng) nằm trong `#if DEBUG … #endif`. Unit test chỉ chạy được ở bản Debug, nên phải kiểm qua mã nguồn.

**File đổi (`apps/ios/`).** `Packages/SKKit/Sources/ContentKit/Journey.swift`, `ScienceKids/App/LaunchOptions.swift`, `ScienceKids/Content/BundledContent.swift`, `ScienceKidsUITests/OnboardingUITests.swift`, `ScienceKidsTests/LaunchOptionsTests.swift`, `Packages/SKKit/Tests/ContentKitTests/JourneyTests.swift`. Không đụng 4 file chờ Duy, `content/`, `tools/`.

**Biên dịch:** có, một lần (swap còn trống 1,33 GB, không có `content-cli build`/`tts` nào đang chạy): `xcodebuild build-for-testing -scheme ScienceKids -destination 'id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' -derivedDataPath build/DerivedData` cho kết quả **`** TEST BUILD SUCCEEDED **`**, không có cảnh báo nào trong các file trên. Không boot simulator, **chưa chạy test nào**.

**Lệnh cho tester (lượt chung, iPhone 16, tắt tiếng SK-113 có sẵn qua `SKApp.make()`):**
```
-only-testing:ScienceKidsUITests/OnboardingUITests/testEveryGroupAndAnUnwrittenTopic
-only-testing:ScienceKidsUITests/OnboardingUITests/testEnglishInterface
-only-testing:ScienceKidsTests/LaunchOptionsTests
-only-testing:ContentKitTests/JourneyTests/unwrittenTopicsLayNothingWritten
```
Lưu ý: các test khác trong `JourneyTests` (vd. `everyTopicOfTheSyllabus` đếm 228 bài) đọc syllabus thật và có thể đã lệch từ trước, không thuộc SK-142.

### tester 08/12 (nghiệm thu)
(tester 08/12, chung SK-138/139/140.) Swap trước boot free 1 378,94 M; iPhone 16 duy nhất, tắt tiếng `TEST_RUNNER_SK_MUTE_AUDIO=1`, đã `simctl shutdown`. **Kết quả bốn test:** `OnboardingUITests.testEveryGroupAndAnUnwrittenTopic` pass (31,9 s); `testEnglishInterface` pass (22,7 s); `ScienceKidsTests/LaunchOptionsTests` ✔ suite (gồm `unwrittenTopics`, `everySwitchIsReadInsideDebugOnly`); `JourneyTests/unwrittenTopicsLayNothingWritten()` ✔. `** TEST EXECUTE SUCCEEDED **`. Nhánh "Sắp có" vẫn kiểm bằng UI (cờ) và unit (`JourneyTests`). **Review mã:** `LaunchOptions.swift:125` đọc `-SKUnwrittenTopics` nằm trong `#if DEBUG` (94–130); `Journey` chỉ nhận tập khoá, mặc định rỗng, `AppContent` mặc định `LaunchOptions.current.unwrittenTopics` (rỗng ở Release); không đụng 4 file đường bay thẻ. Bằng chứng ở "tester 08/12 (phần 1)" cho tiêu chí 1.

**Kết luận: ĐẠT.** (Không kiểm Release build thật; chỉ qua test đọc mã nguồn và review.)
