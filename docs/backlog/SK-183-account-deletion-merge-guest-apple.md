# SK-183 · Xoá tài khoản trong app, gộp hồ sơ khách, ẩn hồ sơ, Sign in with Apple

Trạng thái: todo (khung, pm viết đủ khi tới lượt) · Ngày: 2026-12-17 · Phụ trách: dev, ios-dev; designer, content-editor · Tester: tester
Nguồn: phần ngoài phạm vi của [SK-182](SK-182-parent-account-two-profiles.md); `technical-plan.md` B6 (`merge-guest`, `delete-account`), B10, B12; App Store Review Guidelines 5.1.1(v) (app cho tạo tài khoản phải cho xoá tài khoản trong app).

## Mục tiêu
Phụ huynh xoá được tài khoản và mọi dữ liệu của con ngay trong app. Đăng nhập ở máy đang có hồ sơ khách thì không mất tiến độ. Bố mẹ ẩn được một hồ sơ con để lấy chỗ. Có Sign in with Apple khi đã có Apple Developer Program.

## Phạm vi (dự kiến, chốt khi mở)
1. **Xoá tài khoản** (bắt buộc trước khi nộp App Store hay TestFlight ngoài):
   - Edge Function `delete-account` hoặc RPC + quyền service_role (dev chọn, ghi lý do): xoá `auth.users`, các bảng con xoá theo `ON DELETE CASCADE`.
   - Màn xác nhận qua cổng phụ huynh, nói rõ mất gì. Xoá xong thì app về Chào mừng như máy mới.
   - Máy khác đang đăng nhập tài khoản đó: lần gọi kế bị từ chối thì app xử lý như đăng xuất.
   - Staging agent tự xoá dữ liệu thử được; production thuộc Duy.
2. **Gộp hồ sơ khách (`merge-guest`)**: thay hộp thoại Quyết định 6 của SK-182.
   - Máy có hồ sơ khách (có bài) đăng nhập tài khoản đã có: gộp vào hồ sơ có sẵn hoặc thêm thành hồ sơ mới nếu còn chỗ.
   - Cần JWT của user khách lúc gộp: app giữ session khách tới khi gộp xong.
3. **Ẩn/xoá một hồ sơ con**: RPC `archive_child_profile(p_child_id)` (B5.5) và màn trong Góc phụ huynh, để lấy lại chỗ khi đủ 2 hồ sơ.
4. **Sign in with Apple** (chờ `cho-duy.md` mục 2): liên kết vào user khách bằng `linkIdentity` / id token native, cần bật Manual Linking (đọc khuyến cáo ANT-2026-7WJV60DR trước, B10); đăng nhập ở máy thứ hai.
5. (Nếu Duy đã có chính sách quyền riêng tư) ghi nhận đồng ý của phụ huynh: `parent_accounts(user_id, consent_version, consent_at)`, không chép email.

## Ngoài phạm vi
Google Sign-In; Premium/IAP; PIN, báo cáo tuần, giới hạn phút; xuất dữ liệu (MVP qua email hỗ trợ).

## Tiêu chí nghiệm thu
(pm viết khi mở ticket; tối thiểu: xoá tài khoản trên staging làm mất mọi dòng của tài khoản ở `child_profiles`, `lesson_attempts`, `lesson_progress`, `activity_days`, `quiz_answers` và user ở `auth.users`; pgTAP; một lượt UI iPhone 16 tắt tiếng.)

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở
- Phụ thuộc SK-182 done. Mục 4 chờ `cho-duy.md` mục 2. Mục 5 chờ chính sách quyền riêng tư (`cho-duy.md` mục 21).
- Câu mở: xoá tài khoản cần nhập lại mã email (xác thực lại) hay chỉ cổng phụ huynh? pm nghiêng nhập lại mã.

## Thảo luận
