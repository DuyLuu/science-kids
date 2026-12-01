# SK-091 · Phát clip không làm đứng app

Trạng thái: todo · Ngày: 2026-12-01 · Phụ trách: ios-dev · Tester: tester
Nguồn: `docs/tasks.md` mục 4 (SK-071 ios-dev đợt 4, 28/11): `AVClipBackend.play` gọi `AVAudioPlayer.prepareToPlay`/`play` trên luồng chính; khi CoreAudio kẹt cả app đứng.

## Mục tiêu
Bé không bao giờ gặp màn đứng vì âm thanh: tiếng hỏng thì bài vẫn đi tiếp không tiếng.

## Phạm vi
Chuẩn bị/phát clip ngoài luồng chính hoặc có hẹn giờ bỏ qua; backend giả treo cho test; luật "nghe hết mới sang trang" (SK-070) mở khoá khi clip không phát được.

## Tiêu chí nghiệm thu
- [ ] Unit test: backend giả treo `play` 10 s → trong ≤ 1 s màn vẫn nhận chạm, trạng thái "đã nghe" mở khoá nút sang trang.
- [ ] UI test iPhone 16 với cờ Debug backend treo: đi hết một bài tới Thưởng.
- [ ] Không đổi hành vi bình thường: bộ `AudioUITests` xanh (số từ xcodebuild).

## Thảo luận

- **pm (01/12), gộp từ SK-113 (`2f1c2a0`), → ios-dev:** làm cùng ticket này vì cùng lớp AudioKit: (1) `MutedClipBackend` ném `ClipBackendError.didNotStart` khi `headerDuration` không đọc được clip (để `AudioUITests` vẫn bắt clip m4a hỏng khi chạy tắt tiếng), giữ fallback cho closure test tự tiêm; (2) xoá `SKApp.muteArguments` không dùng; (3) bọc `MutedClipBackendTests` và cả lớp `MutedClipBackend` trong `#if DEBUG`. Thêm một tiêu chí: gói có clip hỏng → `AudioUITests` đỏ cả khi `SK_MUTE_AUDIO=1`. Lưu ý thời gian: bộ test đầy đủ iPhone 16 mất ~110 phút; lượt kiểm SK-091 chạy `AudioUITests` + unit AudioKit, không cần cả bộ UI.
