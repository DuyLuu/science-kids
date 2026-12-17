# SK-184 · Sign in with Apple và ghi nhận đồng ý của phụ huynh

Trạng thái: chờ Duy (khung, pm viết đủ khi mở) · Ngày: 2026-12-17 · Phụ trách: dev, ios-dev; designer, content-editor · Tester: tester
Nguồn: tách từ [SK-183](SK-183-account-deletion-merge-guest-apple.md) mục 4, 5 (pm 17/12, Quyết định 14 của SK-183); `technical-plan.md` B10, B12; `prd.md` mục 6. Chờ `docs/cho-duy.md` mục 2 (Apple Developer Program) và 21c (chính sách quyền riêng tư).

## Mục tiêu
Phụ huynh đăng ký và đăng nhập bằng Apple ngoài email + mã; app ghi lại phụ huynh đã đồng ý phiên bản chính sách quyền riêng tư nào, lúc nào.

## Phạm vi (dự kiến, chốt khi mở)
1. **Sign in with Apple** (mở khi có Developer Program, `cho-duy.md` 2):
   - Liên kết vào user khách bằng id token native (`linkIdentity`), giữ `user_id`; cần bật Manual Linking trên Supabase, đọc khuyến cáo ANT-2026-7WJV60DR trước (B10). iOS không liên kết được bằng id token thì đăng nhập rồi gộp bằng `create_merge_ticket` / `merge_guest` của SK-183.
   - Đăng nhập máy thứ hai bằng Apple; màn chọn gộp của SK-183 dùng chung.
   - **Xoá tài khoản có Apple phải thu hồi token Apple** (yêu cầu của Apple từ 2022, REST `auth/revoke`): cần khoá bí mật của Apple nên phải chạy ở server (Edge Function), không ở app. Xác thực lại trước khi xoá bằng Apple thay cho mã email với tài khoản chỉ có Apple.
   - Ẩn email bằng "Hide My Email" được chấp nhận; không chép email sang bảng khác.
2. **Ghi nhận đồng ý** (mở khi Duy có chính sách quyền riêng tư, `cho-duy.md` 21c): bảng `parent_accounts(user_id, consent_version, consent_at)` (không chép email), ghi khi đăng ký và khi chính sách đổi phiên bản; màn đồng ý song ngữ trong luồng đăng ký; xoá tài khoản xoá dòng này theo cascade.

## Ngoài phạm vi
Google Sign-In (không làm, tránh App Store 4.8); Premium/IAP.

## Tiêu chí nghiệm thu
(pm viết khi mở.)

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở
- Phụ thuộc SK-183 done (phiếu gộp, xoá tài khoản). Mục 1 chờ `cho-duy.md` 2; mục 2 chờ `cho-duy.md` 21c.
- Câu mở: mở hai mục cùng lúc hay mục nào có trước làm trước? pm nghiêng làm mục nào mở khoá trước.

## Thảo luận
