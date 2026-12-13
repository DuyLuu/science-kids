# SK-091 · Phát clip không làm đứng app

Trạng thái: done (13/12; commit: xem nhật ký autopilot) · Ngày: 2026-12-01 · Phụ trách: ios-dev · Tester: tester
Nguồn: `docs/tasks.md` mục 4 (SK-071 ios-dev đợt 4, 28/11): `AVClipBackend.play` gọi `AVAudioPlayer.prepareToPlay`/`play` trên luồng chính; khi CoreAudio kẹt cả app đứng.

## Mục tiêu
Bé không bao giờ gặp màn đứng vì âm thanh: tiếng hỏng thì bài vẫn đi tiếp không tiếng.

## Phạm vi
Chuẩn bị/phát clip ngoài luồng chính hoặc có hẹn giờ bỏ qua; backend giả treo cho test; luật "nghe hết mới sang trang" (SK-070) mở khoá khi clip không phát được.

## Tiêu chí nghiệm thu
- [x] Unit test: backend giả treo `play` 10 s → trong ≤ 1 s màn vẫn nhận chạm, trạng thái "đã nghe" mở khoá nút sang trang.
- [x] UI test iPhone 16 với cờ Debug backend treo: đi hết một bài tới Thưởng.
- [x] Không đổi hành vi bình thường: bộ `AudioUITests` xanh (số từ xcodebuild).

## Thảo luận

- **pm (01/12), gộp từ SK-113 (`2f1c2a0`), → ios-dev:** làm cùng ticket này vì cùng lớp AudioKit: (1) `MutedClipBackend` ném `ClipBackendError.didNotStart` khi `headerDuration` không đọc được clip (để `AudioUITests` vẫn bắt clip m4a hỏng khi chạy tắt tiếng), giữ fallback cho closure test tự tiêm; (2) xoá `SKApp.muteArguments` không dùng; (3) bọc `MutedClipBackendTests` và cả lớp `MutedClipBackend` trong `#if DEBUG`. Thêm một tiêu chí: gói có clip hỏng → `AudioUITests` đỏ cả khi `SK_MUTE_AUDIO=1`. Lưu ý thời gian: bộ test đầy đủ iPhone 16 mất ~110 phút; lượt kiểm SK-091 chạy `AudioUITests` + unit AudioKit, không cần cả bộ UI.

## Quyết định đã ghi

- **ios-dev (13/12), chuẩn bị/phát ngoài luồng chính + hẹn giờ ở `SpeechPlayer`:** `ClipBackend` có thêm `start(_:onFinish:started:)` (mặc định gọi `play` rồi báo ngay, nên các backend giả cũ không đổi gì, test cũ giữ nguyên thứ tự đồng bộ). `AVClipBackend.start` chạy `AudioSession.setActive`, `AVAudioPlayer(data:)`, `prepareToPlay`, `play` trên một `DispatchQueue` nối tiếp riêng (không dùng pool cooperative của Swift concurrency: Core Audio treo mãi thì chỉ hàng đó kẹt, không ăn hết luồng của runtime). Lý do: hẹn giờ một mình không cứu được luồng chính đang bị chặn, nên phải đưa việc chặn ra khỏi main; hẹn giờ đặt ở `SpeechPlayer` để mọi backend (thật, tắt tiếng, treo) cùng một luật.
- **Hẹn giờ 0,75 s (`SpeechPlayer.defaultStartTimeout`):** start không trả lời trong 0,75 s thì clip bị bỏ qua (`stats.failed`, chữ vẫn hiện), `backend.stop()` để start trả lời muộn không phát ra tiếng (backend so token). Dưới 1 s để trang Học mở trong ≤ 1 s; start bình thường chỉ vài chục ms.
- **Kẹt thì bỏ qua ngay:** khi còn một start đã quá giờ mà chưa trả lời (`isAudioStuck`), mọi clip sau bị bỏ qua tức thì thay vì xếp hàng sau nó; start muộn trả lời thì âm thanh tự chạy lại. Nhờ vậy một câu EN → VI hai clip vẫn kết thúc trong ≤ 1 s, không phải 2 × 0,75 s.
- **Luật SK-070:** clip bị bỏ qua tính là đã đi qua (như clip thiếu), câu kết thúc `.finished` → mũi tên Học mở như "đã nghe". Không đổi `LearnListenGate`.
- **Backend treo `HangingClipBackend` (chỉ `#if DEBUG`):** cờ `-SKHangAudio YES` hoặc `SK_HANG_AUDIO=1`, mỗi start chờ 10 s trên hàng riêng rồi phát tắt tiếng nếu chưa bị thay; thắng cờ tắt tiếng; không bao giờ phát tiếng. Probe `debug.audio` có thêm `stuck`.
- **SK-113 gộp:** `MutedClipBackend()` (đọc header) ném `ClipBackendError.didNotStart` khi không đọc được độ dài; `MutedClipBackend(clipDuration:fallbackDuration:)` của test giữ fallback. Cả lớp và `MutedClipBackendTests` nằm trong `#if DEBUG`; `SKApp.muteArguments` đã xoá. Kiểm "gói có clip hỏng → AudioUITests đỏ khi tắt tiếng": dựng một gói hỏng thật mà vẫn qua sha256 thì phải sửa `content-cli` (vùng dev), nên dùng cờ Debug `-SKBreakClips YES` (`BrokenClipsLoader`: xoá 512 byte đầu của mỗi clip *sau* bước kiểm gói) và test `AudioUITests.testBrokenClipsFailEvenMuted` khẳng định probe có `failed` khác rỗng khi `muted = true` (chính điều kiện `stats.failed.isEmpty` làm hai bài đi bộ của AudioUITests đỏ).
- **Rủi ro còn lại (ghi để biết):** `AVClipBackend.duration(of:)` (đọc header cho đồng hồ an toàn của Học) và `player.stop()` vẫn chạy trên main; chúng không mở phiên âm thanh nên ít khả năng treo, chưa đo trên máy thật.

### ios-dev (13/12)

Đã làm:
1. `AVClipBackend` không chặn luồng chính (hàng riêng) + `SpeechPlayer` hẹn giờ 0,75 s, kẹt thì bỏ qua ngay; clip không phát được vẫn mở khoá trang Học.
2. `HangingClipBackend` + cờ `-SKHangAudio YES` / `SK_HANG_AUDIO=1` (Debug).
3. Unit test: `HangingAudioTests` (AudioKit: treo 10 s → câu hai clip kết thúc ≤ 1 s, nhịp main actor không hở quá 0,25 s, không clip nào được nghe; start muộn không phát tiếng; `AVClipBackend.start` trả về trước khi báo), `LearnListenGateTests.hangingAudioOpensThePageWithinOneSecond` (trang Học mở `.finished` ≤ 1 s, main actor vẫn nhận việc), `LaunchOptionsTests.hangAndBreakAudio`.
4. UI test `SK071PackPlayThroughUITests.testDiscovererLessonToRewardWithHangingAudio`: `nao-dieu-khien-co-the` với cờ treo, **bật** cổng nghe Học, mỗi trang chờ mũi tên tự mở (< 2,5 s tính cả độ trễ đọc UI) rồi chạm, Chơi, Quiz, Tổng kết tới Thưởng; probe `stuck:true`, `heard:[]`; ảnh `sk091-hang-learn-open`, `sk091-hang-reward`.
5. SK-113: `MutedClipBackend` ném khi không đọc được header; bọc `#if DEBUG`; xoá `SKApp.muteArguments`; `MutedClipBackendTests` thêm 2 test; UI test `AudioUITests.testBrokenClipsFailEvenMuted` với cờ `-SKBreakClips YES`.

File: `apps/ios/Packages/SKKit/Sources/AudioKit/{ClipBackend,SpeechPlayer,MutedClipBackend,AudioSessionPolicy,HangingClipBackend(mới)}.swift`; `apps/ios/Packages/SKKit/Tests/AudioKitTests/{HangingAudioTests(mới),MutedClipBackendTests,ClipDecodeTests}.swift`; `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/LearnListenGateTests.swift`; `apps/ios/ScienceKids/App/{AppModel,LaunchOptions}.swift`; `apps/ios/ScienceKids/Debug/AudioProbe.swift`; `apps/ios/ScienceKidsTests/LaunchOptionsTests.swift`; `apps/ios/ScienceKidsUITests/{AudioUITests,SK071PackPlayThroughUITests,SKApp}.swift`.

Đã chạy (iPhone 16 `3E0435D8-…`, tắt tiếng): `build-for-testing` Debug xanh; build Release `generic/platform=iOS Simulator` xanh (kiểm các khối `#if DEBUG`); `-only-testing:AudioKitTests` → xcresult Passed 42/42 (chạy 2 lần do lần đầu lọc log mất dòng tổng, không có lỗi ở cả hai); `LearnListenGateTests/hangingAudioOpensThePageWithinOneSecond()` → `Test run with 1 test passed after 0.800 seconds`. Chưa chạy UI test nào (để tester).

Lệnh cho tester (một lượt, iPhone 16, từ `apps/ios`, cần gói `content/.build/pack` và `pack-split/remote` như các lượt trước):

```
cd apps/ios && xcodegen generate
xcodebuild -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' build-for-testing

# Unit (Swift Testing: kết quả ở dòng "Test run with N tests passed")
TEST_RUNNER_SK_MUTE_AUDIO=1 xcodebuild -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' test-without-building \
  -only-testing:AudioKitTests \
  -only-testing:LessonPlayerTests/LearnListenGateTests \
  -only-testing:ScienceKidsTests/LaunchOptionsTests

# UI (XCTest: kết quả ở dòng "Executed N tests, with 0 failures")
TEST_RUNNER_SK_MUTE_AUDIO=1 xcodebuild -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' test-without-building \
  -only-testing:ScienceKidsUITests/AudioUITests \
  -only-testing:ScienceKidsUITests/SK071PackPlayThroughUITests/testDiscovererLessonToRewardWithHangingAudio

xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA
```

Tester cần kiểm: (a) `AudioUITests` xanh gồm test mới `testBrokenClipsFailEvenMuted` (không đổi hành vi bình thường); (b) bài treo tới Thưởng, log in `SK-091 hanging audio: Học N page(s), slowest arrow X s`; (c) unit: `HangingAudioTests` 4, `MutedClipBackendTests` 6, `hangingAudioOpensThePageWithinOneSecond`; (d) review diff `SpeechPlayer.start/startAnswered/startTimedOut` và `AVClipBackend.start/answered`. Ngoài simulator: trên iPhone thật (SK-020) nên nghe thử một bài để chắc đường phát thật (hàng riêng) vẫn đúng thứ tự EN → VI và không chồng tiếng.


### tester vòng 1 (13/12)

Kết luận: **FAIL** (1 lỗi UI test; code app không thấy lỗi chặn). Chạy 1 lượt, iPhone 16 `3E0435D8-…`, `TEST_RUNNER_SK_MUTE_AUDIO=1`, không có xcodebuild/content-cli khác; log `apps/ios/build/sk091-test.log` (build), `sk091-unit.log`, `sk091-ui.log`. Đã `simctl shutdown`.

Số test:
- `build-for-testing` Debug: TEST BUILD SUCCEEDED.
- Unit: `ScienceKidsTests/LaunchOptionsTests` → `Test run with 13 tests passed`; `LessonPlayerTests/LearnListenGateTests` → `Test run with 30 tests passed` (có `hangingAudioOpensThePageWithinOneSecond` 0,759 s; 30 là cả bộ LessonPlayerTests do bộ lọc); `AudioKitTests` → `Test run with 42 tests passed`.
- UI: `Executed 8 tests, with 1 failure` trong 1170,7 s: 7 test `AudioUITests` xanh (gồm `testBrokenClipsFailEvenMuted`: `failed 1`, `muted true`; hai bài đi bộ EN/VI xanh) và `testDiscovererLessonToRewardWithHangingAudio` đỏ.
- Log `SK-091 hanging audio: Học 5 page(s), slowest arrow 0.02 s` (mũi tên mở tức thì, bài đi tới Thưởng).

Lỗi:
1. **Lỗi (nhẹ, ở test, không phải app)** `ScienceKidsUITests/SK071PackPlayThroughUITests.swift:180`: `XCTAssertTrue(value.contains("\"stuck\":true"))` đỏ ở màn Thưởng. `stuck` = `!hungStarts.isEmpty`, chỉ đúng khi còn start treo chưa trả lời; backend treo trả lời sau 10 s, mà tới Thưởng bài đã chạy gần 97 s và các clip cuối chạy theo đường treo 0,75 s rồi tự hết, nên cờ tụt về false. Đây là giả định sai của test (cờ tức thời, không phải "đã từng treo"). Gợi ý cho ios-dev: kiểm `stuck` ngay trang Học đầu (trước 10 s), hoặc thêm bộ đếm `stats.failed` chứa "start timed out"/"audio stuck" và khẳng định `failed` không rỗng. Lưu ý thêm: thông báo lỗi cắt `value.prefix(400)` nên không thấy khoá `stuck` (xếp cuối do sortedKeys), nên in `suffix`. Tôi không chạy lại theo luật một lượt; chưa xác nhận trực tiếp giá trị `stuck` vì log bị cắt.
2. **Góp ý** `ClipBackend.swift` (`AVClipBackend.start`/`answered`): start bị `stop()` giữa chừng vẫn gọi `player.play()` trên hàng riêng rồi mới bị `stop()` ở main, có thể lọt một tiếng bíp vài ms trên máy thật (backend giả không tái hiện được). Tiêu chí "start trả muộn không phát tiếng" đúng cho đường logic, chưa chắc đúng ở tai. Nên kiểm trên iPhone thật (SK-020). Có thể giảm bằng cách kiểm token trên hàng riêng trước `play()` (token đọc qua khoá/atomic).
3. **Góp ý** `ClipBackend.swift` `waiting[token]`: start treo mãi (không bao giờ trả lời) để lại mục trong `waiting` (rò nhỏ, mỗi lần treo một mục). Hàng riêng nối tiếp nên start sau xếp sau start treo; `SpeechPlayer` bỏ qua tức thì nên UI không kẹt, nhưng khi start treo cuối cùng trả lời, các start xếp hàng chạy lần lượt và bị stop theo token (có thể thêm tiếng bíp như mục 2).
4. **Góp ý** `SpeechPlayer.defaultStartTimeout` 0,75 s: lần mở phiên âm thanh đầu trên máy thật (đổi route Bluetooth) có thể quá 0,75 s → clip đầu bị bỏ qua, mọi clip sau bỏ qua tới khi start muộn trả lời. Chấp nhận được, nên đo trên máy thật.
5. **Góp ý** `AVClipBackend.duration(of:)`, `player.stop()` còn trên main (ios-dev đã ghi), chưa đo.

Review diff (đạt): `#if DEBUG` bao `HangingClipBackend`, `AudioHang`, `BrokenClipsLoader`, `MutedClipBackend`, các nhánh trong `AppModel`, `AudioProbe` cũng nằm trong thư mục Debug; `SpeechPlayer.isMuted` trả false ở Release; ios-dev báo Release build xanh (tôi không build lại Release). Không thấy data race rõ ở `Delegate`/`PlayerRef` (`@unchecked Sendable`, mọi thay đổi trạng thái về main actor). Hành vi thường giữ nguyên: backend giả cũ dùng `start` mặc định đồng bộ, `AudioUITests` 7/7 xanh, `SpeechPlayerTests` xanh. SK-113 ba việc: đủ (ném khi header hỏng, bỏ `muteArguments`, `#if DEBUG`).

Cần để vòng 2: sửa assertion mục 1 rồi chạy lại riêng `testDiscovererLessonToRewardWithHangingAudio`.

### phiên chính sau tester vòng 1 (13/12)
Lỗi duy nhất ở test: `SK071PackPlayThroughUITests.swift:180` khẳng định `"stuck":true` ở màn Thưởng, nhưng start treo trả lời sau 10 s nên cờ đã về false khi bài chạy ~97 s. Đổi thành khẳng định điều còn đúng tới cuối bài: `failed` khác rỗng (clip bị bỏ qua) và `heard` rỗng; in `suffix(400)`. Chạy riêng test này trên iPhone 16 tắt tiếng: `Executed 1 test, with 0 failures`, mũi tên Học chậm nhất 0,02 s (log `apps/ios/build/sk091-r2.log`).

### Nghiệm thu (phiên chính thay pm, 13/12)
Đạt cả ba tiêu chí: unit `hangingAudioOpensThePageWithinOneSecond` 0,759 s, AudioKitTests 42, LessonPlayerTests 30 (lọc), LaunchOptionsTests 13; UI bài Discoverer treo tiếng tới Thưởng; `AudioUITests` 7/7 gồm `testBrokenClipsFailEvenMuted` (thay cho gói hỏng thật, vì dựng gói hỏng qua sha256 phải sửa content-cli). Ba việc SK-113 đủ. Nợ không chặn → A5/SK-020: `AVClipBackend` start bị stop giữa chừng có thể lọt tiếng bíp vài ms; mục `waiting` rò khi start treo mãi; hẹn giờ 0,75 s có thể chặt cho lần mở phiên đầu (Bluetooth); `duration(of:)`, `player.stop()` còn trên main. Nghe thử trên iPhone thật khi làm SK-020.
