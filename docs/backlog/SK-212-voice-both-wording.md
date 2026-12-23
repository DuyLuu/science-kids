# SK-212 · Sửa câu giải thích giọng đọc "Cả hai" cho đúng (iOS và web)

Trạng thái: done (23/12) · Ngày: 2026-12-22 · Phụ trách: content-editor (chữ) → ios-dev (`Localizable.xcstrings`) → dev (sinh lại chữ web) · Tester: tester
Nguồn: tester SK-203 nêu 22/12; SK-042 (Duy 13/11); `AppModel.swift` `applyVoiceSplit`

## Mục tiêu
Phụ huynh đọc phần chọn giọng là biết đúng bé sẽ nghe gì.

## Hiện trạng
Từ SK-042, hồ sơ Song ngữ chỉ tự đọc tiếng Anh; tiếng Việt nằm ở nút nhỏ VI bên cạnh. Hai câu chữ vẫn tả cách đọc cũ, ở cả hai app vì web lấy chữ từ iOS:

| Khoá | Chỗ hiện | Chữ hiện tại |
| --- | --- | --- |
| `profile.voice.hint` | Tạo hồ sơ | "Cả hai: đọc tiếng Anh trước, tiếng Việt nối theo." / "Both: English first, then Vietnamese." |
| `settings.language.both_detail` | Cài đặt | "Tiếng Anh kèm tiếng Việt bên dưới, đọc cả hai giọng" / "English with Vietnamese under it, both voices" |

## Phạm vi
- content-editor viết lại hai câu, cả tiếng Việt và tiếng Anh. Ý phải có: tự đọc tiếng Anh, bấm nút VI để nghe tiếng Việt.
- `profile.voice.hint` còn hiện khi chế độ ngôn ngữ không phải Song ngữ mà giọng là "Cả hai" (khi đó app đọc nối hai giọng thật): kiểm trong `ProfileSetupScreen.swift` và chọn một câu đúng cho cả hai, hoặc tách hai câu theo chế độ.
- ios-dev sửa `Localizable.xcstrings` và chỗ dùng nếu tách khoá; dev chạy lại bước sinh chữ của `apps/web`.

## Ngoài phạm vi
Đổi cách đọc của chế độ Song ngữ.

## Tiêu chí nghiệm thu
- [x] Với mỗi tổ hợp chế độ ngôn ngữ × giọng, câu hiện ra khớp với danh sách clip mà app tự đọc (iOS và web). (Ba chế độ với giọng "Cả hai", ở Tạo hồ sơ; còn một góp ý ở Cài đặt, xem Thảo luận, làm ở SK-215)
- [x] Câu không bị cắt ở iPhone 16, ở web 390 × 844 và 1280 × 720, cả tiếng Việt và tiếng Anh.
- [x] `strings.json` của web khớp `Localizable.xcstrings`; test iOS và web liên quan xanh.

## Phụ thuộc
Không. Làm khi ios-dev rảnh; web chờ chữ mới từ xcstrings.

## Quyết định đã ghi
- (23/12, phiên chính) Tách hai câu theo chế độ ngôn ngữ, vì chỉ Song ngữ mới để tiếng Việt ở nút VI (`AppModel.applyVoiceSplit`, engine `firstVoice`):
  - `profile.voice.hint` (Song ngữ): "Cả hai: đọc tiếng Anh, bấm nút VI để nghe tiếng Việt." / "Both: English is read aloud. Tap VI to hear Vietnamese."
  - `profile.voice.hint.joined` (Tiếng Anh trước, Tiếng Việt trước): giữ câu cũ, vì ở đây "Cả hai" đọc nối hai giọng thật.
  - `settings.language.both_detail`: "Tiếng Anh kèm tiếng Việt bên dưới. Đọc tiếng Anh, bấm nút VI để nghe tiếng Việt" / "English with Vietnamese under it. English is read aloud, tap VI to hear Vietnamese".
- Không viết "tự đọc": bé tắt Tự đọc thì nút nghe vẫn đọc tiếng Anh, câu vẫn đúng.
- (23/12, ios-dev) Giữ nguyên chữ trong `Localizable.xcstrings`, không có đề xuất đổi. `voiceHint` thành hàm `ProfileSetupScreen.voiceHint(for:)` để unit test gọi được; dòng chữ có `fixedSize` theo chiều dọc và mã `profile.voice.hint` cho UI test.

## Thảo luận
- (23/12, phiên chính, phần web) `features/onboarding/index.tsx` chọn câu theo chế độ; `strings.json` sinh lại, `check:strings` khớp 884 khoá. Test `e2e/212/voice-wording.spec.ts` đi từ `/welcome` tới bài: ba chế độ với giọng "Cả hai", so câu hiện ra với clip nghe được (Song ngữ chỉ tiếng Anh, nút VI đọc tiếng Việt; hai chế độ kia đọc nối), và câu ở Cài đặt không bị cắt ở 390 × 844, 1280 × 720, vi và en. Chạy cùng `e2e/203`: 23/23. Giọng "Chỉ tiếng Anh", "Chỉ tiếng Việt" không có câu riêng nên không đổi.
- (23/12, phiên chính, phần iOS) Đã sửa `ProfileSetupScreen.swift` và `Localizable.xcstrings`, chưa build. → ios-dev build, xem câu có bị cắt ở iPhone 16 không.
- (23/12, ios-dev) Build xanh. iPhone 16 (iOS 18.3), tắt tiếng:
  - Unit `AppModelTests/voiceHintSaysWhatBothPlays`: ba chế độ với giọng "Cả hai", so câu với clip `SpeechPlayer` phát (Song ngữ chỉ `en`, `vi` nằm ở nút VI; hai chế độ kia `en` rồi `vi`). Đạt; cả `ScienceKidsTests` 163/163.
  - UI `OnboardingUITests/testVoiceLinesSayWhatIsHeard`: giao diện vi và en, ba chế độ ở Tạo hồ sơ, rồi Cài đặt. Đạt (50 giây). `testBilingualDefaultsToBoth` đạt.
  - Đã xem 8 ảnh: ở Tạo hồ sơ câu nằm gọn một dòng (câu tiếng Anh của Song ngữ vừa khít bề ngang), ở Cài đặt hai dòng, không cắt, không "…".
  - Chưa xem: cỡ chữ hệ thống to hơn mặc định, máy nhỏ hơn iPhone 16, iPad.
- (23/12, tester, phần iOS) **PASS.** iPhone 16 (iOS 18.3), tắt tiếng, một lượt: `ScienceKidsTests` 165/165 (gồm `voiceHintSaysWhatBothPlays`), `OnboardingUITests/testVoiceLinesSayWhatIsHeard` đạt (50 giây). Đã xem ảnh Tạo hồ sơ (vi, en, Song ngữ) và Cài đặt (vi, en): không cắt. Chữ của `profile.voice.hint`, `.joined`, `settings.language.both_detail` (en, vi) đều có trong `strings.json` của web. Thứ tự đọc nối của giọng "Cả hai" (`LessonSession.swift:813`: en rồi vi) khớp câu `.joined`.
  - Ba tiêu chí chưa tick vì gồm cả web, tôi không chạy lại test web (phiên chính báo 23/23).
  - Góp ý (đọc mã, chưa tái hiện; dùng chung với web nếu web làm như vậy): hồ sơ Song ngữ chọn giọng "Chỉ tiếng Việt" (hoặc "Chỉ tiếng Anh") lúc tạo, dòng Cả hai ở Cài đặt vẫn ghi "Đọc tiếng Anh, bấm nút VI" trong khi không có nút VI (và "Chỉ tiếng Việt" thì đọc tiếng Việt). Bấm vào dòng đó thì giọng về "Cả hai" và câu thành đúng (`SettingsScreen.swift:21`, `AppModel.setLanguage`). Câu cũ cũng sai ở hai tổ hợp này.
