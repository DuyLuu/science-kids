# SK-212 · Sửa câu giải thích giọng đọc "Cả hai" cho đúng (iOS và web)

Trạng thái: todo · Ngày: 2026-12-22 · Phụ trách: content-editor (chữ) → ios-dev (`Localizable.xcstrings`) → dev (sinh lại chữ web) · Tester: tester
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
- [ ] Với mỗi tổ hợp chế độ ngôn ngữ × giọng, câu hiện ra khớp với danh sách clip mà app tự đọc (iOS và web).
- [ ] Câu không bị cắt ở iPhone 16, ở web 390 × 844 và 1280 × 720, cả tiếng Việt và tiếng Anh.
- [ ] `strings.json` của web khớp `Localizable.xcstrings`; test iOS và web liên quan xanh.

## Phụ thuộc
Không. Làm khi ios-dev rảnh; web chờ chữ mới từ xcstrings.

## Quyết định đã ghi

## Thảo luận
