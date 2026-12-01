# SK-113 · Tắt tiếng app khi agent chạy test, bằng code

Trạng thái: done · Ngày: 2026-12-01 · Phụ trách: ios-dev · Tester: tester
Nguồn: `CLAUDE.md` mục "Chế độ tự chạy" (luật âm lượng Duy 01/12), `docs/autopilot.md` ghi chú cuối

## Mục tiêu
Mọi lần agent chạy app (UI test, chạy debug trên simulator) không phát ra tiếng, không phụ thuộc vào việc bấm VOLUME_DOWN (tester không có tool simulator).

## Phạm vi
- Launch argument `-SKMuteAudio YES` (đọc qua `UserDefaults` / `ProcessInfo.arguments`) và env `SK_MUTE_AUDIO=1`: một trong hai có mặt thì lớp phát âm thanh (AudioKit hoặc tương đương) không phát clip, hiệu ứng, nhạc nào; hoặc đặt volume 0. Logic chơi bài vẫn chạy như có tiếng (callback "phát xong" vẫn về, để luồng tự chuyển bước không kẹt).
- Mọi UI test (`XCUIApplication.launchArguments`) truyền cờ này, qua một chỗ chung (base class / helper), không lặp tay từng test.
- Ghi trong `apps/ios` (README hoặc tài liệu test sẵn có) cách bật khi chạy debug bằng `xcrun simctl launch … -SKMuteAudio YES`.
- Build Release không đọc cờ (bọc `#if DEBUG`) để app thật không có đường tắt tiếng ẩn.

## Ngoài phạm vi
- Sửa `CLAUDE.md` (phiên chính cập nhật luật sau khi ticket done).
- Đổi luồng audio của bé, SK-091 (CoreAudio kẹt).

## Tiêu chí nghiệm thu
- [x] Chạy app debug với `-SKMuteAudio YES`, mở một bài Explorer có clip: không có clip nào được phát (kiểm bằng log hoặc unit test trên lớp audio: hàm phát trả về mà không gọi `AVAudioPlayer.play()` hoặc volume = 0), bài vẫn đi trọn tới Thưởng.
- [x] Unit test: cờ bật → player báo "muted"; cờ tắt → hành vi cũ.
- [x] `grep -rE "SKMuteAudio|SK_MUTE_AUDIO" apps/ios/ScienceKidsUITests` cho thấy cờ được thêm ở helper chung (`SKApp.make()`, qua env vì test gán đè `launchArguments`; pm chấp nhận 01/12); `grep -r "XCUIApplication()"` chỉ còn trong `SKApp.swift`.
- [x] Bộ UI test iPhone 16 vẫn xanh như `2aeec42` (19 UI), unit xanh.
- [x] Build Release không chứa đường đọc cờ (`#if DEBUG`).

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở
- Phụ thuộc: không. Làm trước SK-111 E và SK-112 C (đứng đầu hàng 01/12).
- Quyết định (pm, 01/12): được tạo một simulator "iPhone SE (3rd generation)" để kiểm 375×667 khi cần; vẫn một máy boot mỗi lúc, shutdown sau khi xong. Cờ chỉ có ở bản DEBUG.
- Quyết định (ios-dev, 01/12): tắt tiếng bằng backend, không bằng volume 0. `AudioKit.MutedClipBackend` (conform `ClipBackend`) thay `AVClipBackend` trong `SpeechPlayer` khi cờ bật: không gọi `AVAudioPlayer.play()`, không bật audio session; mỗi clip vẫn "phát" đúng độ dài đọc từ header m4a (không đọc được thì 0,5 s), `playingCount` = 1 trong lúc đó, rồi gọi `onFinish` một lần; `stop()` huỷ `onFinish`. Nhờ vậy tự phát, luật nghe hết của Học (SK-070) và `SpeechStats` chạy như có tiếng. `SpeechPlayer.isMuted` báo muted; probe `debug.audio` có thêm `muted`.
- Quyết định (ios-dev, 01/12): đọc cờ ở `AudioMute.isRequested(arguments:environment:)` (AudioKit, bọc `#if DEBUG`), app gọi trong `LaunchOptions.init` (`#if DEBUG`) và `AppModel` chọn backend trong `#if DEBUG`. Bản Release build sạch, `strings` binary không có `SKMuteAudio` / `SK_MUTE_AUDIO`.
- Quyết định (ios-dev, 01/12): helper chung là `ScienceKidsUITests/SKApp.swift` (`SKApp.make()`); cả 26 chỗ `XCUIApplication()` trong 21 file UI test đổi sang `SKApp.make()`. Helper đặt **biến môi trường** `SK_MUTE_AUDIO=1` chứ không thêm `-SKMuteAudio` vào `launchArguments`, vì các test gán đè `launchArguments` sau khi tạo app. `grep -r SKMuteAudio ScienceKidsUITests` thấy ở `SKApp.swift` (chú thích và `muteArguments`); tiêu chí nên đọc là `grep -rE "SKMuteAudio|SK_MUTE_AUDIO"`. `AudioUITests.probe` kiểm `muted == true` mỗi lần đọc probe, nên cờ được kiểm đầu-cuối trong app thật.

## Thảo luận

### Kiểm thử (tester, 01/12) — đạt, không có lỗi chặn

Một máy duy nhất: simulator **iPhone 16** (`3E0435D8-0B03-460B-B11D-6C953E81D0EA`, iOS 18.3), một lượt, không chạy lại; đã `simctl shutdown` sau khi xong. Dự án sinh lại bằng `./bootstrap.sh` trước khi chạy (xcodeproj không nằm trong git, file mới `SKApp.swift`, `MutedClipBackend*.swift` cần XcodeGen).

`xcodebuild test -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'platform=iOS Simulator,name=iPhone 16'` → **`** TEST SUCCEEDED **`**, 110 phút.

- UI (XCTest): **80 test case pass, 0 fail**, 21 suite UI đều pass (mốc `2aeec42` là 19 suite; thêm `SK089DeviceGapsUITests`, `SK112…` theo các ticket sau). 73 dòng skip là các test chỉ chạy trên iPad / cần cờ hệ thống như trước.
- Unit (swift-testing, 9 bundle trong scheme): **633 test pass, 0 fail** — `ScienceKidsTests` 103, `AudioKitTests` 31 (gồm `AudioMuteFlagTests` và `MutedClipBackendTests`), `LessonEngineTests` 256, `LessonPlayerTests` 62, còn lại 67 · 38 · 36 · 22 · 18.
- Tiêu chí 1 được kiểm đầu-cuối trong app thật: `AudioUITests` đọc probe `debug.audio` và khẳng định `muted == true` ở mọi lần đọc; vẫn `sounded` đủ, `failed` rỗng, `maxPlaying == 1`, bài đi trọn tới Thưởng. Log `muted clip (SK-113): 0.05 s` xuất hiện trong unit run.
- Tiêu chí 3: `grep -rn "XCUIApplication()" apps/ios/ScienceKidsUITests` chỉ còn `SKApp.swift:16` (và một dòng chú thích); `SKApp.make()` được dùng 28 chỗ trong 21 file. Hai chỗ `XCUIApplication(bundleIdentifier:)` còn lại là SpringBoard và Preferences trong `GalleryUITests` — app hệ thống, không cần cờ.
- Tiêu chí 5: build Release (`-configuration Release`, simulator) **BUILD SUCCEEDED**; `strings -a` trên binary: **0** chuỗi `SKMuteAudio` / `SK_MUTE_AUDIO`. Chỉ còn `MutedClipBackend` và chuỗi log của nó: lớp này không nằm trong `#if DEBUG`, nhưng chỗ duy nhất tạo nó (`AppModel.swift:238`) thì có, nên bản Release không có đường bật.

### Góp ý cho ios-dev (không chặn nghiệm thu)

1. **Muted làm mất khả năng bắt clip hỏng của `AudioUITests` (SK-016).** `AVClipBackend.play` ném lỗi khi `AVAudioPlayer(data:)` không dựng được hoặc `play()` trả `false` → `SpeechPlayer.skip` ghi vào `stats.failed`, và UI test fail. `MutedClipBackend.play` không bao giờ ném: clip không giải mã được rơi vào `fallbackDuration` 0,5 s (đúng như quyết định 01/12 đã ghi), nên một pack có clip m4a hỏng từ nay vẫn xanh. Đề xuất: trong `MutedClipBackend.play`, khi `clipDuration` mặc định (`headerDuration`) trả `nil` **vì dữ liệu không phải m4a đọc được** thì ném `ClipBackendError.didNotStart`, giữ `fallbackDuration` cho closure test tự tiêm. File: `apps/ios/Packages/SKKit/Sources/AudioKit/MutedClipBackend.swift:35-49`, `:68-71`.
2. **`SKApp.muteArguments` không ai dùng** (`ScienceKidsUITests/SKApp.swift:12`) — bỏ hoặc ghi rõ là để test tự ghép khi cần, tránh người sau tưởng `launchArguments` đã có cờ.
3. **`MutedClipBackendTests` không bọc `#if DEBUG`** dù `AudioMute` thì có: `swift test -c release` trong `Packages/SKKit` sẽ không biên dịch được. Không ảnh hưởng luồng hiện tại (scheme chạy Debug).
4. **Thời gian chạy không đổi** (clip vẫn "phát" đúng độ dài thật): bộ test mất ~110 phút như trước. Nếu sau này muốn agent chạy nhanh hơn, có thể thêm hệ số rút ngắn riêng — nhưng sẽ đổi hành vi cổng nghe hết của Học, nên cần ticket riêng.
