# SK-183 · Xoá tài khoản trong app, gộp hồ sơ khách, ẩn và xoá một hồ sơ con

Trạng thái: agent xong, chờ Duy (17/12: tester PASS sau 2 vòng sửa; còn email thật, hai máy thật, iPad, VoiceOver, duyệt câu `[CẦN DUY DUYỆT pháp lý]`, production → `cho-duy.md` 21e, 21g) · Ngày: 2026-12-17 · Phụ trách: dev (server), ios-dev (app); designer, content-editor · Tester: tester
Nguồn: Duy 17/12/2026 "Làm SK-183"; phần ngoài phạm vi của [SK-182](SK-182-parent-account-two-profiles.md) (Quyết định 6, góp ý tester); `prd.md` mục 6; `technical-plan.md` B5.5, B6, B10, B12 (sửa 17/12 theo ticket này); App Store Review Guidelines 5.1.1(v) (app cho tạo tài khoản thì phải cho xoá tài khoản ngay trong app). Canvas: các artboard `Account-*` của SK-182 (hàng y = 44800, 45800). Phần Sign in with Apple và ghi nhận đồng ý tách sang [SK-184](SK-184-sign-in-with-apple-parent-consent.md).

## Mục tiêu
Phụ huynh xoá được tài khoản cùng mọi dữ liệu của con ngay trong app, khách xoá được dữ liệu của bé cả trên máy lẫn trên server. Đăng nhập ở máy đang có hồ sơ khách thì giữ được tiến độ của bé (thêm thành hồ sơ mới hoặc gộp vào hồ sơ có sẵn). Bố mẹ ẩn được một hồ sơ để lấy chỗ, khôi phục khi còn chỗ, và xoá hẳn một hồ sơ đã ẩn.

## Hiện trạng (pm kiểm 17/12)
- Mọi bảng dữ liệu trẻ đã nối về `auth.users` bằng `ON DELETE CASCADE`: `child_profiles.owner_id` → `auth.users`; `lesson_attempts`, `lesson_progress`, `activity_days` → `child_profiles`; `quiz_answers` → `lesson_attempts`. `app_config` không có dữ liệu người dùng. Không có bảng nào khác chứa `user_id`/`child_id`. Xoá một dòng `auth.users` là đủ xoá dữ liệu app.
- `create_child_profile`, `submit_attempts`, `get_home`, `list_child_profiles` chỉ kiểm `auth.uid()`, không kiểm user còn tồn tại. JWT của user đã xoá vẫn hợp lệ tới khi hết hạn (mặc định 1 giờ), nên máy khác gọi `list_child_profiles` sẽ nhận `is_guest = true, profiles = []` (vì `is_guest_user` coi user lạ là khách) và `create_child_profile` sẽ văng lỗi khoá ngoại. Ticket này sửa (S-chung bên dưới).
- `child_profiles.archived_at` đã có; `list_child_profiles` và giới hạn hồ sơ đã bỏ qua hồ sơ đã ẩn. `submit_attempts`, `get_home` chưa xét `archived_at`.
- Test pgTAP chèn thẳng vào `auth.users` dưới quyền `postgres` (`tests/_helpers.sql`), nên `postgres` có quyền ghi bảng này trên staging. Chưa kiểm hàm `SECURITY DEFINER` gọi qua PostgREST bằng JWT thật có xoá được không.
- App: `AccountTransport`/`AccountService` (SKKit), `FakeAccountServer` (Debug), `ParentCornerScreen`, `ProfileLibrary` (`profiles.json`). Đăng xuất SK-182 (I7) đã có đường xoá sạch dữ liệu tài khoản khỏi máy, giữ gói nội dung: xoá tài khoản dùng lại đường này.

## Phạm vi

### A. Server (dev)
Một delta `database/supabase/migrations/YYYYMMDDHHMMSS_account_delete_merge_archive.sql` (giờ VN) + sửa schema khai báo; apply staging bằng `scripts/db-apply.mjs`; pgTAP trên staging. Mọi RPC mới: `jsonb {success, error_code, error, data}`, `SECURITY DEFINER`, `SET search_path = ''`, REVOKE từ `PUBLIC, anon, authenticated` rồi GRANT `authenticated, service_role`. Hợp đồng ghi ở "Quyết định đã ghi" (repo chưa có `docs/api/rpc.md`).

0. **Bước 0, kiểm trước khi viết (spike, ≤ 1 giờ):** trên staging, một hàm thử `SECURITY DEFINER` (chủ = role chạy migration) gọi qua PostgREST bằng JWT thật của một user ẩn danh tạo bằng anon key: `DELETE FROM auth.users WHERE id = auth.uid()` có chạy không, và sau đó `auth.sessions`, `auth.refresh_tokens`, `auth.identities` của user đó có còn dòng nào không. Ghi kết quả vào "Quyết định đã ghi".
   - Chạy được → làm mọi việc xoá bằng RPC (Quyết định 1).
   - Không được → chuyển phần xoá `auth.users` sang Edge Function (`delete-account`, gọi `auth.admin.deleteUser`, service_role chỉ ở biến môi trường của function); phần dữ liệu app vẫn là RPC. Deploy Edge Function lên staging cần token CLI: không có thì ghi `docs/cho-duy.md`, làm tiếp phần còn lại.
1. **Kiểm user còn tồn tại (S-chung):** hàm nội bộ (ví dụ `public.require_live_user()`), user của `auth.uid()` không còn trong `auth.users` → `error_code = account_not_found`. Áp vào `create_child_profile`, `submit_attempts`, `get_home`, `list_child_profiles` và mọi RPC mới. Không đổi chữ ký RPC cũ; bản app cũ coi mã lạ là lỗi chung.
2. **`delete_my_account()`** xoá user của `auth.uid()`, dữ liệu con đi theo cascade.
   - Khách (`is_guest_user` = true): không cần xác thực lại.
   - Tài khoản có email: JWT phải có trong `amr` một phương thức mã email (`otp`; dev kiểm trên staging `verifyOTP(type: email)` ghi giá trị gì, ghi danh sách nhận vào hợp đồng) với `timestamp` trong 10 phút gần nhất. Thiếu hoặc cũ hơn → `reauth_required`, không xoá gì.
   - Xoá luôn phiếu gộp của user (`guest_merge_tickets` theo `guest_id` hoặc `used_by`).
   - Dev xem `auth.audit_log_entries` có giữ email/id của user sau khi xoá không. Xoá được dòng theo `actor_id` thì xoá trong cùng hàm; không được thì ghi lại để pm đưa vào `cho-duy.md` (chính sách quyền riêng tư).
3. **Phiếu gộp, bảng `public.guest_merge_tickets`:** `token_hash bytea PK` (sha256 của token), `guest_id uuid NOT NULL` (không khoá ngoại, vì user khách bị xoá ngay sau khi gộp mà phiếu vẫn phải còn để gọi lại idempotent), `created_at`, `expires_at`, `used_at`, `used_by uuid REFERENCES auth.users ON DELETE CASCADE`, `used_mode`, `used_target`, `result jsonb`. Bật RLS, không policy cho `authenticated`, không GRANT cho `anon`/`authenticated`, chỉ `service_role`. Dọn rác: mỗi lần tạo hoặc dùng phiếu thì xoá phiếu hết hạn quá 1 ngày.
4. **`create_merge_ticket()`** do app gọi bằng session khách G, trước khi xác minh mã đăng nhập tài khoản A.
   - G không phải khách → `not_guest`.
   - Sinh 32 byte ngẫu nhiên, trả token dạng base64url một lần, server chỉ lưu sha256. Hết hạn sau 15 phút. Phiếu cũ chưa dùng của G bị xoá (mỗi khách một phiếu sống).
   - `data = {ticket, expires_at}`.
5. **`merge_guest(p_ticket text, p_mode text, p_target_child_id uuid DEFAULT NULL)`** do app gọi bằng session tài khoản A. `p_mode`:
   - `new`: chuyển mọi hồ sơ đang hoạt động của G sang A (đổi `owner_id`, giữ `id`; tiến độ đi theo vì khoá theo `child_id`). Cần số hồ sơ đang hoạt động của A cộng của G ≤ `profile_limit_for(A)`, không thì `profile_limit` và phiếu vẫn dùng được.
   - `into`: gộp tiến độ hồ sơ của G vào `p_target_child_id` (hồ sơ đang hoạt động của A, không thì `child_not_found`). `lesson_attempts` đổi `child_id` sang hồ sơ đích (`quiz_answers` đi theo `attempt_id`). `lesson_progress`: mỗi bài lấy sao, điểm cao nhất, `first_pass_at`/`mastered_at` sớm nhất của cả hai bên, rồi `refresh_lesson_progress` theo `rules` nhóm tuổi của hồ sơ đích (sao không giảm, đúng SK-003 D4). `activity_days`: `refresh_activity_day` cho mọi ngày của attempt đã chuyển. `local_date` của attempt giữ nguyên (đã tính theo múi giờ hồ sơ khách lúc làm bài). XP và tổng sao tự đúng vì `get_home` cộng từ attempt và progress.
   - `discard`: không chuyển gì.
   - Mọi chế độ: đánh dấu phiếu đã dùng (`used_at`, `used_by`, chế độ, đích, `result`), rồi xoá user G (cascade xoá hồ sơ còn lại của G), cùng một transaction, khoá advisory theo A và G.
   - Lỗi: A là khách → `needs_account`; phiếu không có → `ticket_invalid`; hết hạn → `ticket_expired`; đã dùng bởi A với cùng chế độ và đích → trả lại `result` cũ với `already = true`; đã dùng theo cách khác → `ticket_used`; G không còn → `ticket_invalid`; G đã thành tài khoản (không còn ẩn danh) → `not_guest`; G = A → `same_user`; `p_mode` sai hoặc `into` thiếu đích → `invalid_input`.
   - `data = {mode, already, moved_profile_ids, target_child_id, attempts_moved, profiles: [child_profile_json …]}` (`profiles` là danh sách hồ sơ đang hoạt động của A sau khi gộp, như `list_child_profiles`).
6. **`archive_child_profile(p_child_id)`**, **`restore_child_profile(p_child_id)`**, **`delete_child_profile(p_child_id)`**:
   - Chỉ chủ hồ sơ (`child_not_found` nếu không phải). Khách → `needs_account` (khách chỉ có 1 hồ sơ; xoá dữ liệu khách đi đường `delete_my_account`).
   - `archive`: đặt `archived_at = now()`; gọi lại khi đã ẩn → thành công, giữ `archived_at` cũ. Hồ sơ đã ẩn không tính vào giới hạn.
   - `restore`: bỏ `archived_at` nếu số hồ sơ đang hoạt động < giới hạn, không thì `profile_limit`; gọi lại khi đang hoạt động → thành công.
   - `delete`: chỉ xoá hồ sơ đã ẩn (đang hoạt động → `not_archived`); xoá dòng, dữ liệu con đi theo cascade.
   - Cả ba trả `data = child_profile_json` (delete trả `{id, deleted: true}`).
   - `list_child_profiles` thêm khoá `archived: [child_profile_json …]` (hồ sơ đã ẩn của tài khoản), chỉ thêm khoá, `profiles` giữ nguyên nghĩa.
   - Hồ sơ đã ẩn vẫn nhận `submit_attempts` (hàng đợi offline của máy khác không mất) và vẫn đọc được bằng `get_home`; không đổi hai RPC này ngoài S-chung.
7. **Kiểm thật trên staging (không chỉ pgTAP):** một script khói (dev chọn chỗ trong vùng của mình, đọc URL/anon key từ `.env` không commit): tạo user ẩn danh qua Auth API, tạo hồ sơ, gửi 1 attempt, gọi `delete_my_account`, rồi bằng kết nối `postgres` đếm dòng của user/hồ sơ ở mọi bảng app và `auth.users`, `auth.sessions`, `auth.refresh_tokens`, `auth.identities` = 0; lần gọi RPC kế bằng JWT cũ trả `account_not_found`. Làm một lượt tương tự cho `create_merge_ticket` → `merge_guest(new)` với một tài khoản thử (tạo bằng service_role trên staging, xoá sau khi chạy).

### B. App iOS (ios-dev)
1. **Transport + `AccountService`:** thêm `deleteMyAccount`, `createMergeTicket`, `mergeGuest(ticket:mode:target:)`, `archiveProfile`, `restoreProfile`, `deleteProfile`, đọc `archived` từ `list_child_profiles`; ánh xạ mã lỗi mới (`reauth_required`, `account_not_found`, `ticket_*`, `not_guest`, `needs_account`, `not_archived`, `profile_limit`). Email không vào log (như I2).
2. **Xoá tài khoản (phụ huynh):** Góc phụ huynh › Tài khoản › nút "Xoá tài khoản" (thấy được không cần cuộn trên iPhone 16 với 2 hồ sơ, dưới Đăng xuất).
   - Cổng phụ huynh → màn giải thích mất gì: mọi hồ sơ (liệt kê tên), bài đã học, chuỗi ngày, trên mọi máy đăng nhập tài khoản này; email bị xoá; không lấy lại được; nếu còn n bài chưa gửi trên máy này thì nói n bài đó cũng mất. Nút an toàn (Huỷ) ở trên.
   - "Gửi mã để xoá" → gửi mã tới email của tài khoản (`signInWithOTP(shouldCreateUser: false)`), màn mã dùng lại Account-Code (purpose = delete) → `verifyOTP(.email)` (session mới) → gọi `delete_my_account` ngay. Server trả `reauth_required` (ví dụ đồng hồ lệch) → về màn mã, gửi lại mã.
   - Thành công hoặc `account_not_found` (đã xoá trước đó) → `signOut(scope: .local)` bỏ qua lỗi mạng, xoá mọi dữ liệu tài khoản trên máy như I7 (bỏ hàng đợi, không gửi), giữ gói nội dung → Chào mừng với thông báo "Đã xoá tài khoản".
   - Mất mạng → báo cần mạng, không xoá gì trên máy.
3. **Xoá dữ liệu (khách):** Góc phụ huynh khách › "Xoá dữ liệu của bé" (chữ theo content-editor) → cổng → màn giải thích (hồ sơ, bài đã học trên máy này và bản sao trên server) → xác nhận → `delete_my_account` (không cần mã) → xoá máy như trên → Chào mừng. Mất mạng → báo cần mạng, không xoá gì (không để bản sao trên server sống tiếp mà máy tưởng đã xoá).
4. **Tài khoản bị xoá ở máy khác:** RPC bất kỳ trả `account_not_found`, hoặc làm mới token bị từ chối với `user_not_found` → coi như đăng xuất: xoá dữ liệu tài khoản trên máy (bài chưa gửi bỏ đi), về Chào mừng với thông báo nhẹ nhàng (artboard Account-Gone). Các lỗi làm mới token khác giữ cách xử lý SK-182. Bé đang trong bài thì không cắt ngang: xử lý ở lần đồng bộ kế khi bài xong hoặc lúc mở app.
5. **Gộp hồ sơ khách (thay Quyết định 6 của SK-182, bỏ hai hộp thoại `guestConflict`/`guestConfirm`/`guestEmpty`):**
   - Máy có hồ sơ khách, chọn Đăng nhập → cổng → email → gửi mã. Khi người dùng bấm Xác nhận mã: (a) gửi hết hàng đợi của khách (không gửi được → báo cần mạng, dừng, chưa xác minh mã); (b) `create_merge_ticket` bằng session khách, lưu phiếu + `expires_at` vào Application Support (để mở lại app giữa chừng vẫn tiếp được); (c) `verifyOTP(.email)` → session A; (d) `list_child_profiles` của A.
   - Màn chọn (Account-Merge), nêu tên hồ sơ khách + số bài: "Thêm thành hồ sơ mới" (chỉ khi A còn chỗ) · "Gộp vào hồ sơ <tên>" (mỗi hồ sơ đang hoạt động của A một nút, kèm nhóm tuổi) · "Bỏ tiến độ trên máy này" (xác nhận thêm một lần, nút an toàn ở trên). A chưa có hồ sơ nào → làm `new` luôn, không hỏi.
   - Gọi `merge_guest`. `new`: hồ sơ khách giữ `id`, file trên máy giữ nguyên, nay thuộc A. `into`: gỡ hồ sơ khách khỏi máy, tải hồ sơ đích bằng `get_home`; dữ liệu chỉ có trên máy của hồ sơ khách (từ vựng đã nhớ, bài đang dở) bỏ đi, màn chọn nói trước điều này. `discard`: gỡ hồ sơ khách khỏi máy. Sau đó `restoreAccountProfiles()` như I8.
   - Phiếu hết hạn hoặc `ticket_invalid` (ví dụ để màn chọn quá 15 phút) → báo không gộp được nữa, hồ sơ khách gỡ khỏi máy (bản trên server do cron dọn khách ẩn danh xử lý, B5.4), vào tài khoản A. `profile_limit` → quay lại màn chọn (không còn nút "Thêm mới"). Gọi lại sau khi mất phản hồi → dùng cùng phiếu, server trả `already = true`.
   - Huỷ trước khi mã đúng → không đổi gì (như I8).
   - Lối "Đăng ký hồ sơ này thành tài khoản" (đường A3 của SK-182) vẫn giữ ở màn email đăng nhập khi máy có hồ sơ khách.
6. **Quản lý hồ sơ (Góc phụ huynh, chỉ tài khoản):** mỗi hàng hồ sơ có lối "Quản lý" → Ẩn hồ sơ (xác nhận một lần; nói rõ dữ liệu vẫn giữ, khôi phục được, không tính vào giới hạn). Mục "Hồ sơ đã ẩn" (chỉ hiện khi có): Khôi phục (khoá kèm lý do khi đủ chỗ) và "Xoá hẳn" (qua cổng, xác nhận hai bước, nói rõ không lấy lại được). Ẩn hồ sơ đang dùng trên máy này → sang hồ sơ còn lại; hết hồ sơ đang hoạt động → vào tạo hồ sơ. Máy khác đang dùng hồ sơ vừa bị ẩn: lần `list_child_profiles` kế (mở app, về foreground) không thấy nó → gỡ khỏi máy (gửi hàng đợi trước), về "Ai đang học?" hoặc Trang chủ của hồ sơ còn lại.
7. **Kèm theo (góp ý tester SK-182):** `ProfileLibrary.init(from:)` gặp `profiles.json` thiếu khoá `profiles` (hoặc sai kiểu) thì ném lỗi, để đi đường quarantine `.corrupt-<giờ>` như file hỏng; không coi là thư viện rỗng.
8. **`FakeAccountServer`:** thêm xoá tài khoản (cờ "đã xác thực lại trong 10 phút" bật sau khi nhập mã đúng ở purpose delete), phiếu gộp (hết hạn, dùng rồi), `merge_guest` ba chế độ, ẩn/khôi phục/xoá hồ sơ, `account_not_found`. Seed mới: `full@example.com` (2 hồ sơ, đủ chỗ), `empty@example.com` (0 hồ sơ); một cờ Debug giả lập "tài khoản đã bị xoá ở máy khác" (ví dụ `-SKFakeAccountGone YES`). Release không có lớp này.
9. **Test:** unit SKKit cho `AccountService` (xoá, gộp, ẩn, ánh xạ lỗi) và `ProfileLibrary` (thiếu khoá); app test cho đường xoá dữ liệu máy sau xoá tài khoản và sau `account_not_found`; UI test mới `AccountManageUITests` bằng FakeAccountServer.

### C. Thiết kế (designer)
Style E, iPhone 390×844, iPad dọc 820×1180 cho màn mới nhiều chữ; tiếp tục hàng `Account-*` trên canvas. Không token mới nếu không cần.
- **Account-Parent (sửa):** khách thêm nút "Xoá dữ liệu của bé"; tài khoản thêm "Xoá tài khoản" (dưới Đăng xuất, kiểu nút làm mất dữ liệu, thấy được không cần cuộn với 2 hồ sơ), lối "Quản lý" mỗi hàng hồ sơ, mục "Hồ sơ đã ẩn". Sửa cả Account-Parent-iPad.
- **Account-ProfileManage:** tấm quản lý một hồ sơ (Ẩn); hàng hồ sơ đã ẩn (Khôi phục bật/khoá kèm lý do, Xoá hẳn).
- **Account-Delete** (tweak `who` = parent/guest, `state`): explain (có/không bài chưa gửi), code (dùng lại Account-Code purpose = delete), deleting, offline, done (thông báo trên Chào mừng). Có bản iPad.
- **Account-Merge** (tweak `state`): room (Thêm mới + Gộp vào × n + Bỏ), full (Gộp vào × 2 + Bỏ), confirmDiscard, merging, expired, offline. Có bản iPad.
- **Account-Gone:** Chào mừng kèm thông báo tài khoản đã bị xoá.
- **Account-Dialogs (thêm biến thể):** archive, restoreBlocked, deleteProfile (2 bước), deleteAccountFinal nếu cần.
- Ghi danh sách artboard và spec (vùng chạm ≥ 44 pt màn phụ huynh, nút an toàn ở trên, nút làm mất dữ liệu không dùng đỏ son nút chính) vào "Quyết định đã ghi".

### D. Chữ (content-editor)
Thêm vào `content/ui/SK-183-account-manage-strings.md` (khoá theo quy ước `Localizable.xcstrings`, EN + VI, lời cho phụ huynh, rõ, ngắn, không doạ):
- `account.delete.*`: nút, màn giải thích (liệt kê thứ mất, "trên mọi máy", "không lấy lại được", n bài chưa gửi, plural EN), gửi mã để xoá, đang xoá, lỗi mạng, xong.
- `guest.delete.*`: nút "Xoá dữ liệu của bé", giải thích (cả bản sao trên server), xác nhận, xong.
- `account.gone.*`: thông báo trên Chào mừng khi tài khoản đã bị xoá ở máy khác.
- `merge.*`: tiêu đề, thẻ hồ sơ khách, ba lựa chọn, câu báo dữ liệu chỉ trên máy bị bỏ khi gộp vào hồ sơ có sẵn, xác nhận bỏ, đang gộp, hết hạn, mất mạng, đủ chỗ, xong.
- `profile.archive.*`, `profile.restore.*`, `profile.delete.*`, mục "Hồ sơ đã ẩn".
- Câu giải thích xoá tài khoản và câu xoá dữ liệu khách đánh dấu `[CẦN DUY DUYỆT pháp lý]`.
- Không cần câu đọc to (mọi màn là màn phụ huynh), nên không sinh clip.

## Ngoài phạm vi
- Sign in with Apple, thu hồi token Apple khi xoá tài khoản, ghi nhận đồng ý (`parent_accounts.consent_*`) → [SK-184](SK-184-sign-in-with-apple-parent-consent.md).
- Thời gian chờ trước khi xoá (xoá mềm 30 ngày): không làm, xoá ngay (Quyết định 4).
- Huỷ RevenueCat/gói khi xoá: chưa có thanh toán; thêm khi bật Premium (SK-088).
- Xuất dữ liệu (MVP qua email hỗ trợ), cron dọn khách ẩn danh (B5.4, việc riêng), đổi tên/avatar hồ sơ (`update_child_profile`), Google Sign-In, PIN, báo cáo tuần.
- Xoá tài khoản và chạy delta trên production: Duy (`cho-duy.md` 21e).
- Lượt iPad trên simulator (chờ `cho-duy.md` 17); iPad theo canvas và `LayoutMetrics`.

## Tiêu chí nghiệm thu

### Xoá tài khoản (D)
- [ ] D1. pgTAP: tài khoản có 2 hồ sơ, mỗi hồ sơ có attempt (kèm `quiz_answers`), `lesson_progress`, `activity_days`, và một phiếu gộp đã dùng (`used_by` = tài khoản) → gọi `delete_my_account` với `amr` otp 1 phút trước → `success`; đếm dòng của tài khoản và hai hồ sơ ở `child_profiles`, `lesson_attempts`, `lesson_progress`, `activity_days`, `quiz_answers`, `guest_merge_tickets`, `auth.users` đều = 0. Dữ liệu của một tài khoản khác không đổi.
- [ ] D2. pgTAP: tài khoản có email, JWT không có `amr` otp hoặc `amr` otp 11 phút trước → `reauth_required`, không dòng nào bị xoá.
- [ ] D3. pgTAP: khách (không `amr` otp) gọi `delete_my_account` → `success`, user và hồ sơ hết. `anon` gọi → bị từ chối.
- [ ] D4. pgTAP: sau khi xoá, cùng claims (JWT cũ) gọi `list_child_profiles`, `get_home`, `submit_attempts`, `create_child_profile`, `delete_my_account` → mỗi hàm trả `error_code = account_not_found`, không văng lỗi SQL.
- [ ] D5. Script khói trên staging (A7) chạy xong, dán log: đếm 0 ở mọi bảng app và `auth.users`, `auth.sessions`, `auth.refresh_tokens`, `auth.identities`; RPC kế bằng JWT cũ → `account_not_found`. Kết quả về `auth.audit_log_entries` ghi ở Quyết định.
- [ ] D6. App (FakeAccountServer): tài khoản `family@example.com` (Lan, Bin), Góc phụ huynh › Xoá tài khoản thấy được không cần cuộn → cổng → màn giải thích có tên Lan và Bin → Gửi mã → nhập `123456` → về Chào mừng có thông báo đã xoá. `Application Support` không còn `profiles.json`, `lessons/`, `words/`, `sync/` của tài khoản; `content/` còn. Server giả không còn tài khoản. Huỷ ở màn giải thích hoặc màn mã → không xoá gì.
- [ ] D7. App: còn 2 bài chưa gửi (offline giả) → màn giải thích nói 2 bài sẽ mất; mất mạng lúc gọi xoá → báo cần mạng, dữ liệu trên máy còn nguyên. Server giả trả `reauth_required` → về màn mã, gửi lại mã được.
- [ ] D8. App khách: Góc phụ huynh › Xoá dữ liệu của bé → cổng → xác nhận → server giả không còn user khách, máy về Chào mừng; onboarding lại → khách mới (`user_id` khác). Mất mạng → báo, không xoá gì trên máy.
- [ ] D9. App: chạy với `-SKFakeAccountGone YES` (hoặc server giả trả `account_not_found`) → app xoá dữ liệu tài khoản trên máy, về Account-Gone; không treo, không vòng lặp gọi lại. Bé đang trong bài thì bài chạy tới hết rồi mới chuyển.

### Gộp hồ sơ khách (M)
- [ ] M1. pgTAP: khách G có hồ sơ "Minh" (3 bài), tài khoản A có 1 hồ sơ, limit 2 → G gọi `create_merge_ticket` → A gọi `merge_guest(ticket, 'new')` → A có 2 hồ sơ, "Minh" giữ `id`, `owner_id` = A, 3 bài và `lesson_progress` còn nguyên; user G không còn.
- [ ] M2. pgTAP: A đủ 2 hồ sơ → `merge_guest(ticket, 'new')` → `profile_limit`, không đổi gì, G còn; cùng phiếu gọi `'into'` vào hồ sơ "Lan" của A → thành công.
- [ ] M3. pgTAP gộp `into`: G có bài X 3 sao và bài Y 1 sao; "Lan" có bài X 1 sao và bài Z 2 sao → sau gộp "Lan" có X 3 sao, Y ≥ 1 sao, Z 2 sao; `attempts_count` = tổng attempt hai bên; `get_home(Lan).total_xp` = tổng XP attempt hai bên; ngày học của G có trong `streak`/`activity_days` của Lan; `quiz_answers` của attempt G còn và trỏ đúng attempt.
- [ ] M4. pgTAP: `merge_guest(ticket, 'discard')` → G và mọi dữ liệu của G bị xoá, A không đổi.
- [ ] M5. pgTAP phiếu: gọi lại cùng phiếu, cùng chế độ và đích → `success`, `already = true`, không chuyển lần hai; cùng phiếu chế độ khác → `ticket_used`; tài khoản B dùng phiếu A đã dùng → `ticket_used`; phiếu quá 15 phút → `ticket_expired`; chuỗi bất kỳ → `ticket_invalid`; G tạo phiếu thứ hai → phiếu đầu thành `ticket_invalid`.
- [ ] M6. pgTAP quyền: tài khoản gọi `create_merge_ticket` → `not_guest`; khách gọi `merge_guest` → `needs_account`; G được chuyển `is_anonymous = false` sau khi tạo phiếu → `merge_guest` → `not_guest`, dữ liệu G không chuyển; `into` với hồ sơ của tài khoản khác hoặc hồ sơ đã ẩn → `child_not_found`; `authenticated` không SELECT được `guest_merge_tickets`; `anon` gọi hai RPC → bị từ chối.
- [ ] M7. App: máy có hồ sơ khách "Minh" 3 bài, đăng nhập `family@example.com` đã đủ 2 hồ sơ → màn chọn có "Gộp vào Lan", "Gộp vào Bin", "Bỏ tiến độ", không có "Thêm mới". Chọn Gộp vào Lan → "Ai đang học?" có Lan và Bin, sao của Lan gồm bài của Minh; Minh không còn trên máy.
- [ ] M8. App: tài khoản còn chỗ → chọn Thêm thành hồ sơ mới → máy có 2 hồ sơ, Minh giữ lịch sử và từ vựng đã nhớ trên máy. Tài khoản `empty@example.com` → gộp `new` không hỏi, vào Trang chủ của Minh.
- [ ] M9. App: Bỏ tiến độ → hỏi thêm một lần (nút an toàn ở trên) → Minh gỡ khỏi máy, server giả không còn user khách. Hàng đợi khách không gửi được (offline) khi bấm Xác nhận mã → báo cần mạng, chưa đăng nhập, Minh còn nguyên. Huỷ trước khi mã đúng → không đổi gì.
- [ ] M10. App: phiếu hết hạn (server giả) → báo không gộp được, vào tài khoản, Minh gỡ khỏi máy; mất phản hồi lần đầu rồi thử lại → server giả trả `already`, không trùng hồ sơ. Đóng app ở màn chọn rồi mở lại trong hạn phiếu → màn chọn hiện lại.

### Hồ sơ ẩn, khôi phục, xoá hẳn (H)
- [ ] H1. pgTAP: tài khoản 2 hồ sơ → `archive_child_profile(Bin)` → `list_child_profiles` có `profiles` = [Lan], `archived` = [Bin]; `create_child_profile` hồ sơ mới thành công (giới hạn không tính Bin). Gọi archive lần hai → thành công, `archived_at` không đổi.
- [ ] H2. pgTAP: đủ 2 hồ sơ đang hoạt động → `restore_child_profile(Bin)` → `profile_limit`; ẩn một hồ sơ khác rồi restore Bin → thành công; restore hồ sơ đang hoạt động → thành công, không đổi.
- [ ] H3. pgTAP: `delete_child_profile` với hồ sơ đang hoạt động → `not_archived`; với Bin đã ẩn → hết dòng Bin ở `child_profiles`, `lesson_attempts`, `lesson_progress`, `activity_days`, `quiz_answers`; Lan không đổi.
- [ ] H4. pgTAP: khách gọi archive/restore/delete → `needs_account`; tài khoản B gọi với hồ sơ của A → `child_not_found`; `submit_attempts` cho hồ sơ đã ẩn vẫn lưu, `get_home` đọc được.
- [ ] H5. App: Góc phụ huynh › Bin › Quản lý › Ẩn → xác nhận → Bin vào "Hồ sơ đã ẩn", có ô Thêm hồ sơ lại; khôi phục khi đủ chỗ → nút khoá kèm lý do; ẩn Lan rồi khôi phục Bin → được.
- [ ] H6. App: Xoá hẳn Bin đã ẩn → cổng → hai bước xác nhận → Bin hết khỏi danh sách và khỏi máy (file theo `childId` của Bin bị xoá).
- [ ] H7. App: máy đang dùng Bin, server giả ẩn Bin (giả lập máy khác) → lần `list_child_profiles` kế, app gửi hàng đợi rồi gỡ Bin, về Trang chủ của Lan; không mất attempt đã có.

### Kèm theo (K)
- [ ] K1. Unit `ProfileLibraryTests`: `profiles.json` = `{"version":1,"active_id":null}` (thiếu `profiles`) → `load` ném lỗi, file đổi tên `.corrupt-<giờ>`; `{"version":1,"profiles":[]}` vẫn là thư viện rỗng hợp lệ.

### Thiết kế, chữ (G)
- [ ] G1. Canvas có đủ artboard ở mục C, iPhone + iPad ở các màn ghi iPad, style E (màu, chữ từ tokens, không nét viền, giảm chuyển động). Danh sách artboard ở Quyết định.
- [ ] G2. Mọi chuỗi mới có EN và VI trong `Localizable.xcstrings` và trong file của content-editor; câu xoá tài khoản và xoá dữ liệu khách có `[CẦN DUY DUYỆT pháp lý]`. Màn giải thích xoá nêu đủ: hồ sơ, bài đã học, mọi máy, email, không lấy lại được.
- [ ] G3. Vùng chạm màn phụ huynh ≥ 44 pt; nút an toàn là nút mặc định đứng trên ở mọi hộp thoại làm mất dữ liệu.

### Chạy và kiểm (T)
- [ ] T1. `node scripts/db-apply.mjs --test` trên staging: mọi pgTAP cũ và mới xanh (dán số assertion); delta và schema khai báo khớp; 0 delta pending.
- [ ] T2. `SKKIT_PORTABLE=1 swift test` xanh. Một lượt `xcodebuild test` iPhone 16 (không Pro), tắt tiếng SK-113: `AccountManageUITests` mới, `AccountUITests` (đã sửa theo màn gộp), `AccountAppTests`, `AccountScreensTests`, `OnboardingUITests`, `SyncUITests` xanh.
- [ ] T3. tester review diff: không secret trong app, không log email ở Release, không SDK mới; token phiếu không vào log; Release build không có `FakeAccountServer`; `PrivacyInfo.xcprivacy` không cần loại dữ liệu mới (ghi kết quả).

## Thứ tự làm và phân công
1. **Song song:**
   - dev: bước 0 (spike) → A1–A6 + pgTAP → apply staging → A7 script khói. Ghi hợp đồng RPC vào Quyết định trước khi ios-dev nối transport thật.
   - designer: mục C. content-editor: mục D. Hai người hỏi nhau ở Thảo luận.
   - ios-dev: phần không cần màn trước: B1, B4 (logic), B5 (logic gộp), B7, B8, unit test, theo hợp đồng trong ticket (FakeAccountServer theo hợp đồng, không chờ staging).
2. ios-dev làm màn (B2, B3, B5 màn chọn, B6) khi canvas và chữ xong; nối transport Supabase thật khi dev báo staging xong.
3. tester: pgTAP trên staging, review diff, **một lượt** iPhone 16 tắt tiếng (T2). Lỗi → agent phụ trách, tối đa 3 vòng.
4. pm nghiệm thu, cập nhật `technical-plan.md`/`prd.md` nếu hợp đồng đổi; phiên chính commit một lần `SK-183: …` (không push).

## Phụ thuộc
- SK-182 (agent xong). Staging có anonymous sign-in. Email thật chờ `cho-duy.md` 21a; agent test đủ bằng FakeAccountServer và pgTAP.
- Bước 0 quyết RPC hay Edge Function cho phần xoá `auth.users`.
- Không cần Apple Developer Program (Apple ở SK-184).

## Quyết định đã ghi
1. **(pm, theo brief phiên chính)** Xoá tài khoản bằng RPC `delete_my_account()` `SECURITY DEFINER`, không Edge Function, nếu bước 0 xác nhận chạy được. Lý do: kiểm bằng pgTAP như mọi RPC, không phải deploy (agent không có token deploy/Management API), không đưa service_role vào đâu thêm, dữ liệu app đã cascade sẵn. `technical-plan.md` B6 sửa theo (17/12): `delete-account` và `merge-guest` thành RPC; Edge Function chỉ còn là đường lui. Bước 0 thất bại thì dev đổi, ghi lý do ở đây.
2. **(pm, chốt câu mở của khung)** Tài khoản có email phải nhập lại mã email (≤ 10 phút, server kiểm `amr`) trước khi xoá; khách chỉ cần cổng phụ huynh + xác nhận. Lý do: cổng là phép nhân trẻ lớn giải được, còn xoá tài khoản xoá cả dữ liệu của bé trên mọi máy; kiểm ở server nên app sửa đổi không bỏ qua được. Khách không có email để xác thực, và dữ liệu khách chỉ ở một máy.
3. **(pm)** "Xoá dữ liệu" của khách xoá cả user ẩn danh trên server, không chỉ trên máy. Lý do: dữ liệu trẻ tối thiểu; phụ huynh bấm xoá thì không được còn bản sao chờ cron 90 ngày.
4. **(pm)** Xoá ngay, không có thời gian chờ hay xoá mềm. Lý do: đơn giản, Apple chấp nhận, hợp quyền riêng tư trẻ em; người bấm nhầm đã qua cổng, màn giải thích và mã email. Bản sao lưu của Supabase còn giữ tới hết chu kỳ backup: ghi vào `cho-duy.md` 21c để chính sách quyền riêng tư nêu.
5. **(pm, khác brief)** `merge_guest` có tham số `p_mode` (`new` · `into` · `discard`) thay vì suy từ `p_target_child_id` null. Lý do: `discard` cũng cần phiếu để server xoá user khách ngay (không để dữ liệu trẻ nằm chờ cron), và chế độ ghi rõ thì kiểm idempotent đúng hơn (cùng phiếu, khác chế độ → `ticket_used`).
6. **(pm)** Phiếu gộp lưu sha256, không khoá ngoại tới user khách, giữ tới 1 ngày sau khi hết hạn. Lý do: user khách bị xoá ngay khi gộp, phiếu phải còn để lần gọi lại sau khi mất phản hồi trả `already`; không lưu token gốc nên lộ bảng cũng không dùng lại được.
7. **(pm)** `merge_guest` từ chối khi user của phiếu không còn ẩn danh (`not_guest`). Lý do: chỉ được kéo dữ liệu từ khách, không bao giờ từ một tài khoản có email (chặn kiểu chiếm dữ liệu qua phiếu lộ).
8. **(pm)** Gộp `into` không chặn khi hai hồ sơ khác nhóm tuổi; sao tính lại theo `rules` của hồ sơ đích nhưng không thấp hơn sao đã có ở hai bên. Màn chọn hiện nhóm tuổi của từng hồ sơ để bố mẹ thấy. Lý do: chặn thì kẹt trường hợp bố mẹ đặt lớp khác giữa hai máy; sao không giảm giữ đúng luật "thưởng nỗ lực".
9. **(pm)** Gộp `into` bỏ dữ liệu chỉ có trên máy của hồ sơ khách (từ vựng đã nhớ, bài đang dở), màn chọn nói trước. Lý do: các thứ này chưa có trên server (bảng I10 của SK-182); gộp file trên máy là việc riêng, không đáng cho ca hiếm. `new` thì giữ hết vì cùng `childId`.
10. **(pm, theo brief)** Có "Xoá hẳn một hồ sơ", chỉ cho hồ sơ đã ẩn, qua cổng, xác nhận hai bước, không cần mã email. Lý do: quyền riêng tư trẻ em (phụ huynh xoá được dữ liệu một bé mà không phải xoá cả tài khoản); bắt ẩn trước tạo sẵn một bước suy nghĩ; mã email để dành cho việc xoá cả tài khoản.
11. **(pm)** Ẩn/khôi phục/xoá hồ sơ chỉ cho tài khoản (`needs_account` với khách). Lý do: khách chỉ có 1 hồ sơ; cho khách ẩn thì sinh hồ sơ đã ẩn không ai thấy, không ai xoá.
12. **(pm)** Hồ sơ đã ẩn vẫn nhận `submit_attempts`. Lý do: máy khác có thể đang giữ bài chưa gửi của hồ sơ đó; từ chối thì mất bài âm thầm. App máy khác gỡ hồ sơ ở lần đọc danh sách kế.
13. **(pm)** Mọi RPC trả `account_not_found` khi user của JWT không còn. Lý do: JWT cũ còn hạn tới 1 giờ sau khi xoá; không kiểm thì `list_child_profiles` báo nhầm "khách, 0 hồ sơ" và máy kia có thể tạo hồ sơ dưới user đã xoá (lỗi khoá ngoại). App dùng mã này để đăng xuất sạch.
14. **(pm, theo brief)** Tách Sign in with Apple và ghi nhận đồng ý sang SK-184. Lý do: cả hai chờ Duy (`cho-duy.md` 2, 21c), giữ lại thì SK-183 không đóng được, trong khi xoá tài khoản là điều kiện nộp store.

(Agent ghi thêm bên dưới, kèm tên và lý do: kết quả bước 0 và hợp đồng RPC của dev, danh sách artboard + spec của designer, khoá chuỗi của content-editor, quyết định app của ios-dev.)

### dev (server, 17/12/2026): bước 0, trả lời Q1, hợp đồng RPC cuối
15. **(dev) Bước 0 đạt, xoá `auth.users` bằng RPC, không cần Edge Function.** Trên staging, hàm `SECURITY DEFINER` (chủ `postgres`) gọi qua PostgREST bằng JWT thật của user ẩn danh (tạo bằng publishable key): `DELETE FROM auth.users WHERE id = auth.uid()` chạy được; sau đó `auth.sessions`, `auth.refresh_tokens`, `auth.identities` của user = 0 (cascade). Quyết định 1 giữ nguyên.
    - JWT cũ sau khi xoá: `GET /auth/v1/user` → 403 `user_not_found`; **làm mới token → 400 `refresh_token_not_found`** (không phải `user_not_found`, vì `auth.refresh_tokens` bị xoá cùng user). Trả lời Q3 cho ios-dev: lỗi làm mới token không phân biệt được "tài khoản bị xoá" với "phiên bị thu hồi"; chỉ RPC `account_not_found` là tín hiệu chắc chắn. Đề xuất: khi làm mới token lỗi `refresh_token_not_found`/`user_not_found`, app gọi thử một RPC nhẹ (`list_child_profiles`) bằng token còn hạn nếu có; nếu không còn token hợp lệ thì xử lý như đăng xuất SK-182. Chưa kiểm `supabase-swift` (không thuộc vùng dev).
16. **(dev) Q1: `amr` sau `verifyOTP(type: email)` = `[{"method":"otp","timestamp":<unix giây>}]`**, kiểm thật trên staging (GoTrue tự xác minh mã; mã một lần đặt bằng SQL vào `recovery_token` = sha224(email+mã) cho một user thử, không gửi email). Làm mới token giữ nguyên `timestamp` gốc của lần nhập mã (nên "trong 10 phút" tính từ lúc nhập mã, kể cả sau khi token tự làm mới; sau 10 phút app phải bắt nhập mã lại). Server nhận `otp` và `magiclink` (tên cũ của GoTrue). Không nhận `password`, `anonymous`. Khi thêm Sign in with Apple (SK-184) thì thêm `oauth`/provider tương ứng trong `has_recent_email_otp` bằng delta mới.
17. **(dev) Audit log:** staging `auth.audit_log_entries` có 0 dòng toàn bảng (GoTrue không ghi audit vào bảng), nên không có gì giữ email/id sau khi xoá. Để phòng production bật ghi, `delete_my_account` xoá dòng theo `payload->>'actor_id'` và `payload->'traits'->>'user_id'` bằng SQL động (bỏ qua nếu bảng không có). pgTAP kiểm trên staging (xoá dòng của user, giữ dòng của user khác). Việc cần Duy xác nhận cho chính sách quyền riêng tư: cài đặt audit của Auth trên production và log của Supabase (Auth logs) vẫn có thể giữ id/email theo thời hạn của gói, ngoài tầm RPC.
18. **(dev) Hai file delta, không phải một:** `20261217130802_account_delete_merge_archive.sql` (đã apply staging) và `20261217131441_merge_guest_typed_arrays.sql` (sửa cảnh báo lint plpgsql_check 42804 của `merge_guest`, cùng hành vi). Lý do: delta đã chạy thì không sửa. Production chạy cả hai theo thứ tự (`cho-duy.md` 21e).
19. **(dev) Bảng `guest_merge_tickets` không có GRANT cho `authenticated`** (khác quy ước chung "GRANT cho authenticated và service_role"), đúng mục A3: chỉ `service_role` và các RPC `SECURITY DEFINER` đụng vào; RLS bật, không policy. Các test chung `app_core_schema` và `rls_edge` đã sửa cho ngoại lệ này.
20. **(dev) Chi tiết hợp đồng thêm so với ticket** (không đổi tên, tham số hay mã lỗi đã ghi):
    - Mã lỗi chung: `not_authenticated` (chưa đăng nhập) rồi `account_not_found`, ở mọi RPC (cũ và mới).
    - `merge_guest`: `moved_profile_ids` = với `new` là hồ sơ nay thuộc A, với `into` là hồ sơ của khách đã gộp (không còn tồn tại), với `discard` là `[]`. `target_child_id` chỉ khác null khi `into`. `attempts_moved` với `new` là số attempt đi theo hồ sơ chuyển. `into` giữ cả `local_date` của attempt khách.
    - Kiểm tra theo thứ tự: `needs_account` → `invalid_input` (mode sai, `into` thiếu đích) → `ticket_invalid` (null, rỗng, > 200 ký tự, không có phiếu) → [phiếu đã dùng: cùng A + chế độ + đích thì `already = true`, khác thì `ticket_used`; kiểm trước hạn nên gọi lại sau 15 phút vẫn trả kết quả cũ] → `ticket_expired` → `same_user` → `ticket_invalid` (khách không còn) → `not_guest` → `child_not_found` / `rules_missing` (`into`) hoặc `profile_limit` (`new`). Mọi kiểm tra trước lần ghi đầu tiên: lỗi thì không đổi gì, phiếu vẫn dùng được.
    - `archive/restore/delete_child_profile`: kiểm theo thứ tự `invalid_input` (id null) → `needs_account` (khách) → `child_not_found`.
    - `delete_my_account`: `data = {deleted: true}`; `reauth_required` chỉ cho tài khoản (không phải khách), cửa sổ 600 giây tính từ `timestamp` của `amr`.
    - `list_child_profiles`: thêm `archived` (sắp theo `archived_at`, rồi `created_at`).
    - `create_merge_ticket`: `data = {ticket (43 ký tự base64url), expires_at}`; mỗi lần gọi xoá phiếu chưa dùng cũ của khách đó.
21. **(dev) Kiểm thật trên staging:** `node scripts/db-smoke-account.mjs` (tạo user thử bằng Auth API và, cho phụ huynh, bằng SQL + `verify` thật; xoá hết sau khi chạy). Kết quả D5: xem log trong bàn giao của dev; 0 dòng ở mọi bảng app và `auth.users/sessions/refresh_tokens/identities`, JWT cũ → `account_not_found`.

15. **(designer, trả Q2)** Nút làm mất dữ liệu là kiểu riêng, không phải nút giấy lõm của Đăng xuất: giấy sáng `#FBF6EA` (surface_paper), một mảnh giấy gỉ đồng `#3B6E6A` rộng 9 pt dán dọc mép trái (không viền, không stroke), icon nhỏ (thùng rác, hoặc hộp lưu trữ cho "Ẩn hồ sơ") và chữ Phudu 17 pt/700 màu gỉ đồng đậm `#2F5B57` (tương phản trên giấy sáng khoảng 7:1), cao tối thiểu 52 pt, bo 10 pt (Discoverer), bóng `0 2px 3px rgba(91,59,23,.28)`. Lý do: nhận ra ngay mà không dùng đỏ son (nút chính) hay đỏ báo sai. Không token mới: toàn màu palette hiện có (`#2F5B57` đã dùng làm gỉ đồng sâu trong tranh minh hoạ); nếu ios-dev muốn một tên role thì đề xuất `action_destructive` = giấy + dải gỉ đồng, designer sẽ thêm vào `tokens.json`. Nút an toàn (Huỷ, Giữ tài khoản, Quay lại) luôn là nút đỏ son 56 pt đứng trên; nút làm mất dữ liệu đứng dưới. Khi bị khoá (chưa nhập đủ mã) dùng giấy lõm `#E2D4B4` chìm, chữ `#4E4336`.
16. **(designer)** Artboard SK-183 (canvas `design/play-ui/project/`, hàng y = 46000 iPhone, 47000 iPad; chữ lấy từ `content/ui/SK-183-account-manage-strings.md`, chỗ chưa có khoá ghi "(chữ tạm)" trong chính artboard):
    - `Account-Parent.dc.html` + `Account-Parent-iPad.dc.html` (sửa; state `guest`, `signed1`, `signed2`, `signed1Hidden`, `signed2Hidden`): khách thêm "Xoá dữ liệu của bé"; tài khoản có "Quản lý" mỗi hàng hồ sơ (chạm 44x44 pt trở lên), dòng "Hồ sơ đã ẩn" kèm số (chỉ khi có), "Đăng xuất" rồi "Xoá tài khoản" xếp dọc ở đáy; với 2 hồ sơ đều thấy được không cuộn (đáy 812/844). iPad hai cột: trái tài khoản + hai nút, phải hồ sơ.
    - `Account-Delete.dc.html` + `-iPad` (tweak `who` = parent/guest, `state` = explain, explainUnsent, offline, deleting; guest bỏ qua explainUnsent): màn giải thích liệt kê thứ mất (hồ sơ theo tên, bài và sao, chuỗi và điểm, mọi máy, email, không hoàn lại được), mảnh giấy gấp góc "n bài chưa gửi". Bước mã = `Account-Code.dc.html` / `-iPad` với tweak mới `purpose` = delete (tiêu đề, câu dẫn, nút "Giữ tài khoản" đỏ son trên, "Xoá tài khoản" kiểu riêng dưới, khoá đến khi đủ 6 số). Màn "xong" = `Account-Gone` kind = deleted / guestDeleted.
    - `Account-Merge.dc.html` + `-iPad` (tweak `state`: room, full, confirmDiscard, merging, expired, offline): thẻ hồ sơ khách, "Thêm thành hồ sơ mới" (nút đỏ son, chỉ khi còn chỗ, kèm chữ nhỏ), mỗi hồ sơ có sẵn một thẻ "Gộp vào hồ sơ X" (nhóm tuổi + câu báo mất từ vựng/bài dở ngay trên thẻ), "Không giữ tiến độ trên máy này" nút phụ ở đáy; confirmDiscard là tấm trượt lên (Quay lại đỏ son trên, "Đúng, bỏ đi" dưới).
    - `Account-ProfileManage.dc.html` (state `active`, `last`, `hidden`, `hiddenFull`): trang quản lý một hồ sơ (nút "Ẩn hồ sơ này" + chữ nhỏ `profile.archive.note`; `last` thêm mảnh giấy cảnh báo hồ sơ cuối, chữ tạm), và trang "Hồ sơ đã ẩn" (Đưa về lại bật hoặc khoá kèm lý do, "Xoá hẳn").
    - `Account-Gone.dc.html` (tweak `kind` = gone, deleted, guestDeleted): Chào mừng có mảnh giấy gấp góc đầu trang, nút "Đã hiểu" (44 pt) đóng thông báo, nút chính của Chào mừng giữ nguyên.
    - `Account-Dialogs.dc.html` (sửa): bỏ ba state cũ `guestConflict`/`guestConfirm`/`guestEmpty` (thay bằng màn Merge, đúng B5), thêm `archive`, `restoreBlocked`, `deleteProfile1`, `deleteProfile2`. Không dựng `deleteAccountFinal`: bước xác nhận cuối của xoá tài khoản chính là màn mã (purpose = delete).
    - `Account-Gate.dc.html` (sửa): purpose thêm `deleteAccount`, `deleteGuest`, `hideProfile`, `deleteProfile` (câu "Để xoá tài khoản." ...).
17. **(designer, spec ngắn cho ios-dev)** Màu: palette hiện có, không token mới. Chạm: mọi nút màn phụ huynh ≥ 44 pt (nút chính 56, phụ 52, "Quản lý" 44, "Đã hiểu" 44). Bo 10 pt nút/thẻ, 3 pt chip, tấm trượt 10 pt mép trên. Mảnh giấy gấp góc: góc phải trên cắt 20 pt, tam giác `#E2D4B4`, bóng `drop-shadow(0 2px 2px rgba(91,59,23,.3))`. Chuyển động: mỗi khối `e-lay` theo thứ tự đọc, tấm và mảnh giấy `e-rise`, màn "đang xoá/gộp" có đúng một ô vuông gỉ đồng nảy (`e-nudge`), tắt khi giảm chuyển động. iPad: khung 600 pt canh giữa cho Delete và Merge, Parent hai cột trong 700 pt. Kiểm bằng Chrome headless: mọi state vừa 844 (iPhone) và 1180 (iPad), cao nhất = Delete explainUnsent và Merge full.

### ios-dev (app, 17/12/2026)
22. **(ios-dev, trả Q3)** Đọc mã `supabase-swift` 2.55.4 (SPM checkout) và đối chiếu số đo của dev trên staging:

    | Tình huống | Server trả | supabase-swift ném | App coi là |
    | --- | --- | --- | --- |
    | Làm mới token của user đã xoá | HTTP 400 `refresh_token_not_found` | `AuthError.sessionMissing` (`APIClient.handleError` gộp `session_not_found`, `session_expired`, `refresh_token_not_found`, `refresh_token_already_used` thành `sessionMissing` và xoá session lưu) | `sessionEnded`: không phân biệt được "đã xoá" với "phiên bị thu hồi" |
    | `GET /auth/v1/user` bằng JWT cũ | 403 `user_not_found` | `AuthError.api` (app không gọi đường này) | không dùng |
    | RPC bằng JWT còn hạn của user đã xoá | `{success:false, error_code:"account_not_found"}` | (RPC trả bình thường) | `accountGone`: chắc chắn đã xoá |

    Cả hai đều đăng xuất trên máy (`signOut(scope: .local)`, bỏ qua 401/403/404), xoá file của tài khoản, về Chào mừng. Mảnh giấy Account-Gone kind `gone` (`account.gone.*`, "đã xoá trên một máy khác") chỉ hiện khi chắc chắn `account_not_found`; refresh chết dùng khoá mới `account.ended.*` ("Máy này đã đăng xuất", chữ nháp của ios-dev, chờ content-editor). Session khách bị từ chối thì như SK-022 (khách mới), không đổi.
23. **(ios-dev)** Session tài khoản bị từ chối khi làm mới (`SupabaseTransport.signIn`) → `SyncError.sessionEnded`, không lặng lẽ thay bằng một khách mới (sẽ tạo hồ sơ trùng dưới user khác). `currentAccount()` chỉ đọc `auth.currentSession`, không gọi mạng, để session bị từ chối không bị xoá ngầm trước khi app kịp xử lý. Lý do: B4 cần một chỗ duy nhất quyết định "mất tài khoản".
24. **(ios-dev)** `SyncEngine` có `accountLoss`: lần đầu gặp `account_not_found` hoặc `sessionEnded` ở bất cứ lời gọi nào (signIn, tạo hồ sơ, gửi bài, get_home) thì ghi lại, huỷ hẹn thử lại, gọi `onAccountLoss` đúng một lần và không gửi gì nữa tới khi app xử lý xong (không vòng lặp, D9). Bé đang trong bài thì app chờ bài đóng rồi mới chuyển (`pendingAccountLoss`). User khách bị xoá trên server (`account_not_found` khi đang là khách) → đăng xuất cục bộ, thành khách mới, giữ hồ sơ và bài trên máy rồi gửi lại (K4); không hiện mảnh giấy.
25. **(ios-dev)** Gộp khách (B5): bấm Xác nhận mã → (a) gửi hết hàng đợi, còn bài chưa gửi → báo `merge.offline.send`, chưa xác minh mã; (b) tạo phiếu bằng session khách, lưu `Application Support/merge-ticket.json` (ghi atomic, `completeFileProtectionUntilFirstUserAuthentication`, không log token); phiếu cũ của cùng khách, chưa xác minh, còn hạn hơn 120 s thì dùng lại (không tạo phiếu mới mỗi lần bấm lại); (c) `SyncEngine.hold()` rồi mới xác minh mã: từ lúc session là của tài khoản tới lúc gộp xong, máy không gửi gì (tránh gửi bài của hồ sơ khách dưới tài khoản); (d) đọc hồ sơ tài khoản → màn chọn; tài khoản 0 hồ sơ → `new` luôn. Phiếu hỏng (`ticket_expired/invalid/used`, `not_guest`, `same_user`) → gỡ hồ sơ khách khỏi máy, vào tài khoản, màn "không gộp được nữa". Mất phản hồi → gọi lại cùng phiếu, cùng chế độ (server trả `already`). Mở lại app khi phiếu đã xác minh, còn hạn → mở lại màn chọn không qua cổng (vừa qua cổng trước khi nhập mã); quá hạn → như phiếu hỏng; chưa xác minh → bỏ phiếu.
26. **(ios-dev)** Màn chọn gộp không có nút đóng: bố mẹ phải chọn một trong ba (Thêm mới, Gộp vào, Không giữ); "Không giữ tiến độ" hỏi thêm một lần. Lý do: lúc này máy đã là tài khoản nhưng còn hồ sơ khách, đóng giữa chừng để lại trạng thái lửng. Đóng app thì quyết định 25 mở lại màn chọn.
27. **(ios-dev)** Cổng phụ huynh hỏi lại trước "Xoá tài khoản", "Xoá dữ liệu của bé", "Xoá hẳn" (D6, D8, H6; câu purpose theo Account-Gate); "Ẩn hồ sơ" không hỏi cổng lần nữa (ticket B6: xác nhận một lần), dù artboard có purpose `hideProfile`. "Hồ sơ đã ẩn" tự quay về Góc phụ huynh khi danh sách rỗng (sau Đưa về lại hoặc Xoá hẳn hồ sơ cuối).
28. **(ios-dev)** `rules_missing`, `invalid_input` và mã lạ → `AccountError.server(code)`, màn hiện `account.error.generic`. `ProfileList.archived` decode lỏng (server trước SK-183 không có khoá → `[]`).
29. **(ios-dev)** `FakeAccountServer` (Debug): thêm `full@example.com` (Hoa, Nam: đủ 2 hồ sơ theo B8), `one@example.com` (Mai, còn chỗ), `empty@example.com` (0 hồ sơ); `family@example.com` (Lan, Bin) cũng đủ 2 hồ sơ, UI test dùng nó cho trạng thái "đầy" theo M7. Mã `222222` xác minh được nhưng xoá trả `reauth_required` một lần. Cờ chạy: `-SKFakeAccountGone YES` (xoá user của session lưu trên server giả lúc mở app), `-SKFakeAccountRefused YES` (từ chối session tài khoản), `-SKFakeAccountFail delete,reauth,mergeLost,mergeOffline,ticketExpired`.
30. **(ios-dev)** Nút làm mất dữ liệu là `DestructiveButton` theo Quyết định 15 (giấy sáng, dải `giDong` 9 pt mép trái, chữ Phudu 17/700 `giDongDeep`, cao ≥ 52, bo `radius.tag`, bóng `paper2`; khoá = giấy lõm, chữ `chuPhu`), dùng màu palette có sẵn, không cần token `action_destructive`. Dùng ở Góc phụ huynh (Xoá tài khoản, Xoá dữ liệu của bé), màn giải thích, màn mã xoá, Ẩn hồ sơ, Xoá hẳn, bước cuối các tấm xác nhận làm mất dữ liệu. Khoá `auth.guestwarn.*` đã bỏ khỏi catalog (màn Merge thay hộp thoại khách cũ).

31. **(ios-dev, lỗi tìm ra khi chạy test)** (a) Lúc mở app có sẵn hồ sơ, `AccountService.status` ở `.unknown` cho tới khi có gì gọi `refresh()` (lỗi có từ SK-182). Hệ quả: "Ai đang học?" ghi "2 trên 1 hồ sơ" với tài khoản, khách xoá dữ liệu báo lỗi chung, và đăng nhập trên máy có hồ sơ khách bỏ qua bước gộp và xoá hồ sơ khách. Sửa: `restoreAccountIfNeeded` luôn đọc status từ session đã lưu (không gọi mạng); `deleteAccount()` và `confirmSignIn` cũng `refresh()` trước khi quyết định. (b) Mã hết hạn: màn mã tự xoá ô nhập rồi `onChange` xoá luôn thông báo "đã hết hạn", nên bố mẹ không thấy gì (lỗi SK-182). Sửa: chỉ ẩn thông báo khi bố mẹ gõ lại.

32. **(ios-dev, vòng sửa 1, góp ý 4 của tester, thay một phần Quyết định 23–24)** Chỉ `account_not_found` (RPC trả, chắc chắn đã xoá) mới xoá sạch dữ liệu tài khoản trên máy. `sessionEnded` (mọi `sessionMissing` khi làm mới token, kể cả `refresh_token_already_used`, `session_expired`, tài khoản có thể vẫn còn): đăng xuất, về Chào mừng với mảnh giấy "Máy này đã đăng xuất", nhưng **giữ nguyên file** của tài khoản (hồ sơ, lịch sử bài, hàng đợi sync, từ đã nhớ) và ghi dấu `signed-out-account.json` (Application Support, cạnh `merge-ticket.json`) chứa `user_id` (lấy `SyncEngine.userId`, vì session đã bị supabase-swift xoá). Trong lúc có dấu: màn hình quên tài khoản (hồ sơ không nạp, kể cả sau khi mở lại app), engine `holdNow()` nên không gửi gì và không tạo khách mới; `accountLoss` được xoá nên engine không kẹt. Sau đó: đăng nhập **đúng tài khoản đó** thì `finishSignIn` nạp lại hồ sơ từ file, `release()`, `restoreAccountProfiles`, gửi bài đang chờ rồi xoá dấu (lỗi giữa chừng thì giữ dấu và hold lại, "Thử lại" vẫn đi đúng đường); đăng nhập **tài khoản khác** thì xoá như SK-182; **"Bắt đầu lại"** (tạo hồ sơ đầu tiên ở onboarding) thì xoá file của tài khoản cũ rồi `resetForSignOut` trước lần sync đầu. Ghi dấu thất bại thì xoá như `account_not_found` (file không dấu sẽ hiện lại khi mở app mà không có session). Lý do: không mất bài chưa gửi khi phiên chỉ hết hạn; không gửi bài của tài khoản A dưới user khác; luồng chung không đổi (Welcome khi `profile == nil`). `-SKResetProfile` xoá cả dấu. Test: `refusedSessionSignsOutAndKeepsTheFiles`, `sameAccountAgainTakesBackItsFiles`, `anotherAccountOrStartingAgainDropsTheKeptFiles`, UI `testSessionRefusedThenSameAccountAgain` (fake `-SKFakeAccountRefused`, đăng nhập lại family@ thấy lại Lan, Bin).

33. **(ios-dev, vòng sửa 1, góp ý 5)** `handleAccountLoss` khi không có `AccountService` (accounts tắt, chỉ ở test): `sync.clearAccountLoss()` rồi bỏ qua, với mọi loại mất (trước đây `accountNotFound` để `accountLoss` bật mãi, còn `sessionEnded` lại xoá dữ liệu). Engine không tự thử lại nên không có vòng lặp gọi; lần sync sau tự phát hiện lại nếu còn lỗi. Test `lossWithAccountsOffDoesNotStopSync`.

34. **(ios-dev, vòng sửa 1, G2 và góp ý 2–3)** (a) Catalog theo mục 8 file chữ: `merge.into.group %@ %@` (tên thế giới + khoảng tuổi `5–7` / `7–9` / `9–11` theo `syllabus.md` mục 1, hàm `AgeGroupName.ages`), `account.ended.body` EN + VI mới, `account.busy.note` VI "Bố mẹ để ứng dụng mở thêm một chút nhé.". (b) Thẻ khách ở màn gộp: một dòng duy nhất mang tên ("Minh · 3 bài đã học trên máy này" = `merge.guest.card`, 0 bài = `merge.guest.card_empty`), không còn tên in riêng phía trên; `merge.guest.sub` không còn dùng ở màn này. (c) Chào mừng có mảnh giấy (iPhone): khung vẫn cuộn (`PaperFrame(scrolls: true)`), và hình minh hoạ tạm ẩn khi có mảnh giấy (bấm "Đã hiểu" thì hiện lại), nên câu hỏi và thẻ chế độ đầu tiên thấy ngay trên iPhone 16; UI test kiểm thẻ đầu chạm được và nằm trên nút Tiếp. iPad giữ nguyên (đủ chỗ).

35. **(ios-dev, vòng sửa 2, lỗi 6 của tester)** Đường lấy lại tài khoản đã đăng xuất gom vào một hàm `reclaimSignedOutAccount()`, gọi ở ba chỗ: `finishSignIn` (sau mã), `restoreAccountIfNeeded` (mở app) và `refreshAccountProfiles` (về foreground). Có session parent và có dấu: cùng `userId` thì nạp hồ sơ từ file, `release()`, `restoreAccountProfiles`, gửi bài đang chờ, xoá dấu; khác `userId` (hoặc dấu không có user) thì `resetForSignOut` + xoá file như đăng nhập tài khoản khác, rồi đi tiếp đường thường. Lỗi (mất mạng) thì giữ dấu và hold cho lần sau; nếu lỗi là `account_not_found` thì dữ liệu đã bị xoá, không hold nữa (tránh hold mãi mà không còn dấu). Nhờ vậy ca "mã đúng nhưng bước cuối lỗi, rồi mở lại app" không còn giữ sync mãi. `createProfile` ("Bắt đầu lại"): đổi thứ tự, xoá file cũ nhưng **giữ dấu** tới khi `resetForSignOut` xong mới xoá dấu. App bị tắt giữa chừng thì lần mở sau vẫn thấy dấu: máy về Chào mừng, hồ sơ mới tạo bị ẩn (bố mẹ tạo lại), không gửi gì. Như vậy không bao giờ còn hàng đợi của tài khoản cũ mà thiếu dấu. Nếu máy còn session parent của tài khoản cũ (đăng nhập chưa xong) thì "Bắt đầu lại" đăng xuất cục bộ (`accountWasRemoved`) trước khi reset. Test: `failedReturnIsTakenBackAtLaunch`, `markOfAnotherAccountAtLaunchDropsTheFiles`; `anotherAccountOrStartingAgainDropsTheKeptFiles` chờ dấu biến mất sau reset.

## Câu hỏi còn mở
- ~~Q1 (dev)~~ ĐÃ TRẢ LỜI (Quyết định 16): `[{"method":"otp","timestamp":…}]`. Hỏi gốc: `amr` sau `verifyOTP(type: email)` trên staging ghi phương thức gì (`otp`, `magiclink`, `email`…)? Trả lời ở Quyết định trước khi ios-dev nối luồng xoá thật.
- Q2 (designer): nút "Xoá tài khoản" dùng kiểu nút giấy lõm như Đăng xuất hay một kiểu riêng dễ nhận ra hơn? pm nghiêng kiểu riêng, chữ gỉ đồng, không đỏ son (đỏ son là nút chính).
- ~~Q3 (ios-dev)~~ ĐÃ TRẢ LỜI (Quyết định 22). Hỏi gốc: làm mới token cho user đã xoá, `supabase-swift` 2.55.4 trả lỗi gì (`user_not_found`, `session_not_found`, `refresh_token_not_found`)? Chỉ mã chắc chắn nghĩa là "user không còn" mới coi là tài khoản bị xoá (B4); ghi bảng ở Quyết định.

## Thảo luận
(Ghi theo dạng `- <tên> → <người cần trả lời>: …`. pm đọc và chốt khi hai bên khác ý.)

- content-editor → pm (17/12): Chữ xong ở `content/ui/SK-183-account-manage-strings.md` (100 khoá, NHÁP). Cần Duy duyệt pháp lý: `account.delete.*` (intro, list, final, unsent), `guest.delete.body*`, `merge.discard.confirm.body*`, `profile.delete.step1.body`.
- content-editor → pm: `account.delete.final` cố ý chỉ nói "không lấy lại được", không nói "xoá khỏi mọi hệ thống", vì bản sao lưu Supabase chưa chốt (cho-duy 21c). Nếu Duy chốt chính sách sao lưu thì sửa câu.
- content-editor → ios-dev: (1) bỏ ba nhóm khoá `auth.guestwarn.*` khi màn Account-Merge vào; (2) thêm khoá `account.error.ticket_invalid`, `child_not_found`, `same_user` (ticket có mã, brief không liệt kê); (3) `merge.into.group` cần tên chữ của ba nhóm tuổi cho bố mẹ, nếu catalog chưa có thì báo.
- content-editor → designer: màn Account-Delete (guest) và Account-Merge cần chỗ cho chữ nhỏ dưới nút (`merge.new.note`, `merge.into.warn`, `profile.archive.note`); câu `merge.into.warn` hiện ngay trên màn chọn, không chỉ ở hộp xác nhận. Nút an toàn (Giữ/Huỷ/Quay lại) luôn mặc định, đứng trên.
- designer → pm, ios-dev (Q2): chọn kiểu riêng, không dùng giấy lõm của Đăng xuất; chi tiết ở Quyết định 15. Màu không đổi nên không có token mới.
- designer → ios-dev: "Hồ sơ đã ẩn" là một trang riêng từ dòng có số ở Góc phụ huynh (không để cả danh sách ngay trong thẻ) để màn dài nhất vẫn vừa không cuộn. Hai bước xoá hẳn hồ sơ và ẩn hồ sơ là tấm trượt ở Account-Dialogs.
- content-editor → designer (17/12): đã thêm đủ 5 khoá: `profile.archive.last_warn`, `profile.restore.blocked.title`, `profile.restore.blocked.ok`, `account.delete.offline.retry` (dùng cho xoá tài khoản và xoá dữ liệu khách), `merge.offline.retry`, `merge.guest.sub` (tính cả `merge.offline.retry`, tổng 6 hàng mới vì nút Thử lại có hai khoá). File chữ giờ 106 hàng.
- content-editor → ios-dev (17/12): đã duyệt 6 khoá ios-dev thêm, bản chuẩn ở mục 8 của file chữ. Sửa catalog: `merge.into.group` thêm tham số khoảng tuổi ("Nhóm tuổi: Discoverer (7–9 tuổi)"), `account.ended.body` thêm lý do hai khả năng (xoá hoặc hết hạn), `account.busy.note` VI "giữ máy" → "để ứng dụng"; `gate.purpose.delete_*` và `account.ended.title` giữ nguyên. Khoảng tuổi lấy từ syllabus.md (5–7, 7–9, 9–11).
- designer → content-editor: dùng chữ SK-183-account-manage-strings.md; còn thiếu khoá cho (1) cảnh báo "hồ sơ cuối cùng, ẩn xong phải tạo hồ sơ mới", (2) tiêu đề tấm restoreBlocked, (3) "Đã hiểu" cho tấm đó (đang mượn `account.gone.button`), (4) nút "Thử lại" ở màn offline xoá/gộp, (5) dòng phụ "Minh · 3 bài đã học" đang dùng `merge.guest.card`.
- ios-dev → content-editor (17/12): (1) khoá mới `account.ended.title` / `account.ended.body` (nháp của ios-dev) cho mảnh giấy khi session tài khoản bị từ chối mà không chắc là đã xoá (Quyết định 22); nhờ sửa câu. (2) `merge.into.group %@` đang ghép tên thế giới có sẵn (`world.explorer/discoverer/scientist`: "Explorer", "Discoverer", "Scientist"), giống artboard "Nhóm tuổi: Discoverer"; nếu muốn tên khác cho bố mẹ (ví dụ "5–7 tuổi") thì báo. (3) Khoá `account.busy.note` ("Bố mẹ giữ máy mở thêm một chút nhé.") lấy từ artboard, file chữ chưa có; ba khoá `gate.purpose.delete_account/delete_guest/delete_profile` lấy từ Account-Gate. Nhờ thêm vào file chữ để khớp.
- ios-dev → tester (17/12): Release không có `FakeAccountServer` (cả file trong `#if DEBUG`); token phiếu không vào log (chỉ log mã lỗi và số attempt chuyển); email không vào log.

## Kết quả tester (17/12/2026, 1 vòng)

Kết luận: **PASS có điều kiện** (không có lỗi chặn; 1 lỗi G2 cần ios-dev đồng bộ catalog, 3 góp ý).

Đã chạy (tester, không tin bàn giao):
- `node scripts/db-apply.mjs --test` (staging): 16 file, 525 assertion, 524 pass, 0 fail, 1 skip (`submit_attempts_edge` SK-021 L1, có từ trước). `account_delete_merge_archive` 117/117. `--status`: 5 applied, 0 pending. `--lint`: 15 hàm, 0 lỗi, 0 cảnh báo. `db-check-schema`: schema khớp delta (1330 dòng dump). `db-smoke-account.mjs`: "smoke test passed", mọi bảng = 0 sau xoá, JWT cũ → `account_not_found`, `audit_log_entries` 0 dòng, 0 user thử còn sót.
- `SKKIT_PORTABLE=1 swift test`: 249 test pass.
- Build Release (generic iOS Simulator): BUILD SUCCEEDED; `strings` trên binary không có `FakeAccountServer`, `SKFakeAccount`, `family@example`.
- Thêm test mới của tester `apps/ios/ScienceKidsTests/AccountManageGapTests.swift` (2 test, chạy 1 lần trên iPhone 16 iOS 18.3, `TEST SUCCEEDED`, máy đã shutdown; không đụng iPhone 16 Pro đang bật của Duy): đếm bài chưa gửi ở màn giải thích (D7), tài khoản mất khi bé đang trong bài thì chờ bài đóng mới đăng xuất (D9).
- Không chạy lại cả bộ `xcodebuild test`: tiêu chí T2 phần xcodebuild dựa vào bàn giao ios-dev (7 đỏ đã sửa, chạy riêng lại xanh). Tester không kiểm lại độc lập.

| Tiêu chí | Kết quả |
| --- | --- |
| D1 | đạt (pgTAP D1 + smoke) |
| D2 | đạt (no amr, 11 phút, password, amr sai dạng, biên 599/601 s) |
| D3 | đạt (khách xoá không mã; anon bị từ chối) |
| D4 | đạt (5 RPC cũ + RPC mới → `account_not_found`) |
| D5 | đạt (log smoke ở trên; audit log 0 dòng, ghi ở Quyết định 17) |
| D6 | đạt (test app `deletingTheAccountClearsTheDevice` + `AccountManageUITests.testDeleteAccount` theo bàn giao ios-dev; ảnh delete-explain: tên Lan, Bin, nút Giữ tài khoản đỏ son ở trên, nút xoá kiểu giấy + dải gỉ đồng ở dưới; Xoá tài khoản thấy được không cuộn) |
| D7 | đạt (test mới của tester pass; offline + `reauth_required` có test SKKit) |
| D8 | đạt (test app + UI `testGuestDeletesData` theo bàn giao) |
| D9 | đạt (test `accountDeletedElsewhereSignsOut`, test mới của tester cho bài đang mở; `-SKFakeAccountGone` UI `testAccountGoneOnRelaunch` theo bàn giao) |
| M1–M6 | đạt (pgTAP; M3 đủ X 3 sao, Y, Z, XP, quiz_answers; M5 đủ 6 ca; M6 đủ cả quyền) |
| M7–M10 | đạt (test app M-series trong `AccountManageAppTests` + UI theo bàn giao; M10 mở lại app: `mergeResumesAtLaunch`) |
| H1–H4 | đạt (pgTAP) |
| H5–H7 | đạt (test app `hideRestoreAndDeleteAProfile`, `profileHiddenElsewhereLeaves`, UI `testHideRestoreDelete` theo bàn giao) |
| K1 | đạt (`missingProfilesKeyIsABrokenFile`: thiếu khoá → ném, file đổi `.corrupt-<giờ>`; `profiles: []` hợp lệ) |
| G1 | đạt có điều kiện: xem ảnh `sk183-shots` 8/18 (parent-corner, delete-explain, delete-code, merge-room, merge-full, hidden-profiles, welcome-gone) khớp artboard về bố cục, nút an toàn ở trên, không viền; chưa so pixel từng artboard, chưa kiểm bản iPad (ngoài phạm vi, cho-duy 17) |
| G2 | **không đạt hoàn toàn**: catalog lệch file content-editor ở 3 khoá (xem lỗi 1). Cờ `[CẦN DUY DUYỆT pháp lý]` có trong `comment` của các khoá xoá; `auth.guestwarn.*` đã hết khỏi catalog và code (grep 0); mọi khoá có en + vi |
| G3 | đạt theo ảnh (nút ≥ 44, "Quản lý" 44+, Giữ tài khoản/Quay lại đỏ son đứng trên); chưa đo bằng test tự động |
| T1 | đạt (số ở trên) |
| T2 | một phần: swift test đạt; xcodebuild toàn bộ chưa chạy lại độc lập (theo luật 1 lượt, ios-dev đã dùng) |
| T3 | đạt: không secret/service_role/JWT trong app; token phiếu không vào log (chỉ log "merge ticket made"), email không vào log; không SDK mới (`Package.resolved`, `project.yml` không đổi); Release không có `FakeAccountServer` (cả file trong `#if DEBUG`); `PrivacyInfo.xcprivacy` không đổi và không cần loại dữ liệu mới (không có API lý do bắt buộc mới) |

Lỗi (không chặn):
1. **G2, mức nhẹ**, → ios-dev: `Localizable.xcstrings` chưa theo 3 chỗ content-editor sửa sau cùng trong `content/ui/SK-183-account-manage-strings.md`: (a) `merge.into.group %@` (catalog, 1 tham số, "Nhóm tuổi: Discoverer") phải thành `merge.into.group %@ %@` ("Nhóm tuổi: %1$@ (%2$@ tuổi)" / "Group: %1$@ (ages %2$@)", dòng 77; code ở `AccountManageScreens.swift:278` mới truyền tên nhóm, chưa truyền khoảng tuổi 5–7, 7–9, 9–11; ảnh merge-room/full đang hiện "Nhóm tuổi: Discoverer" không có số tuổi); (b) `account.ended.body` EN và VI (file dòng 165 dài hơn catalog: thêm "The account may have been deleted, or the sign-in may have run out"); (c) `account.busy.note` VI ("Bố mẹ để ứng dụng mở thêm một chút nhé."; catalog còn "giữ máy mở"). Tái hiện: so `Localizable.xcstrings` với file chữ.

Góp ý:
2. Màn gộp (`SK183-merge-room.png`): dòng phụ thẻ khách hiện "Minh · chưa có bài nào" ngay dưới tên "Minh" (lặp tên). Artboard viết "Minh · 3 bài đã học trên máy này" trên thẻ có tên riêng; nếu `merge.guest.card` có sẵn tên thì bỏ tên ở dòng phụ.
3. Chào mừng có mảnh giấy thông báo (`SK183-welcome-gone.png`) đẩy thẻ "Bé học theo chế độ nào?" xuống sát nút Tiếp, chỉ còn thấy tiêu đề trên iPhone 16. Kiểm lại có cuộn được không (designer/ios-dev).
4. Rủi ro dữ liệu, chốt ở Quyết định 22/23: mọi `AuthError.sessionMissing` khi làm mới token của tài khoản (kể cả `refresh_token_already_used`, `session_expired`) đều thành `sessionEnded` → máy đăng xuất và xoá hết dữ liệu tài khoản, kể cả bài chưa gửi. Chấp nhận được theo thiết kế, nhưng nên theo dõi khi có người dùng thật (hai lần làm mới đồng thời, nghỉ lâu quá hạn phiên). `refreshAccountProfiles` mỗi lần về foreground gọi `list_child_profiles` + `get_home` từng hồ sơ: tốn mạng, chưa chặn.
5. `handleAccountLoss` khi `account == nil` (chỉ tests) để `accountLoss` set mãi, sync dừng cả phiên; không ảnh hưởng bản chạy thật (accounts luôn bật khi có transport).

Chưa kiểm được:
- Bản iPad (chờ cho-duy 17), VoiceOver thật, vùng chạm đo bằng test, so pixel từng artboard, 10 ảnh còn lại trong `sk183-shots`.
- `xcodebuild test` toàn bộ (T2) do tester chạy lại: không chạy theo luật 1 lượt.
- Supabase thật ở production, email thật (cho-duy 21a).

Ghi chú: `xcodegen generate` đã chạy lại để nhận file test mới (`ScienceKids.xcodeproj` bị gitignore).

### ios-dev, vòng sửa 1 (17/12/2026)
Đã sửa lỗi 1 và góp ý 2–5 (Quyết định 32–34). Chạy: `SKKIT_PORTABLE=1 swift test` 249 pass; `build-for-testing` generic SUCCEEDED; trên iPhone 16 (iOS 18.3, tắt tiếng, 1 lượt): `AccountAppTests` + `AccountManageAppTests` (22, có 4 test mới thay 1 test cũ) + `AccountManageGapTests` = 33 pass; UI `testMergeAsNewProfile`, `testMergeIntoFullAccount`, `testAccountGoneOnRelaunch`, `testSessionRefusedThenSameAccountAgain` 4/4 pass; máy đã shutdown. → tester: kiểm lại G2 và Quyết định 32.

### Kết quả tester, vòng sửa 1 (17/12/2026, không chạy simulator)

Kết luận: **FAIL nhẹ, 1 lỗi cần sửa (kẹt sync), không chặn commit nếu pm chấp nhận ghi vào cho-duy/ticket sau**; G2 đạt; góp ý 2, 3, 5 đạt; góp ý 4 sửa đúng ý nhưng sinh lỗi mới dưới đây.

Đã chạy: `SKKIT_PORTABLE=1 swift test` 249 pass; `xcodebuild build-for-testing` (generic iOS Simulator) TEST BUILD SUCCEEDED. Không chạy simulator.

- **G2: đạt.** Catalog khớp file chữ ở `merge.into.group %@ %@` ("Nhóm tuổi: %1$@ (%2$@ tuổi)", ảnh hiện "Discoverer (7–9 tuổi)"), `account.ended.body` EN/VI, `account.busy.note` VI; `merge.guest.card`/`card_empty` có, `merge.guest.sub` không còn dùng ở màn gộp.
- **Góp ý 2 (thẻ khách lặp tên): đạt** (ảnh merge-room: một dòng "Minh · chưa có bài nào"). **Góp ý 3 (Chào mừng có mảnh giấy): đạt** (ảnh welcome-gone/ended: thấy câu hỏi và thẻ chế độ đầu, khung cuộn). **Góp ý 5: đạt** (`handleAccountLoss` khi không có account chỉ `clearAccountLoss`).
- Ảnh: đã xem 3/6 (merge-room, welcome-ended, welcome-gone); chưa xem merge-full, merge-discard-ask, merge-done.
- **Quyết định 32, lộ dữ liệu cho tài khoản khác hoặc khách mới: không thấy đường lộ.** Có dấu thì `profiles` rỗng và `holdNow()` nên không tạo khách, không gửi; đăng nhập tài khoản khác hoặc dấu thiếu `userId` → `resetForSignOut` + xoá file; "Bắt đầu lại" xoá file trước khi tạo hồ sơ, `resetForSignOut` chạy trước `syncNow`; ghi dấu lỗi → xoá như `account_not_found`. Cửa sổ rất hẹp còn lại: app bị tắt đúng giữa `removeAccountFiles()` và `resetForSignOut` trong `createProfile` (AppModel.swift ~522–560): hàng đợi sync của A còn khi mở lại mà không còn dấu; hàng đợi gắn child id của A và đã bị `noteUser` gỡ liên kết, nên khó gửi nhầm, nhưng chưa có test.
- **Lỗi 6 (kẹt sync vĩnh viễn), → ios-dev, mức: lỗi (không phải chặn):** `AppModel.swift:183–186` (init) hold sync mỗi lần mở app khi còn dấu `signed-out-account.json`; chỉ `finishSignIn` (AppModel.swift:782–795) mới `release()` và xoá dấu. `restoreAccountIfNeeded` (AppModel.swift:701–718) không xử lý dấu.
  - Tái hiện: (1) tài khoản A bị `sessionEnded` → dấu + giữ file; (2) đăng nhập lại đúng A, mã đúng, nhưng `restoreAccountProfiles` lỗi (mất mạng) → code giữ dấu, `holdNow()`, `profiles` rỗng; (3) bố mẹ đóng hộp thoại rồi tắt app, bật mạng, mở lại.
  - Kết quả thực tế: session A còn trong Keychain, `restoreAccountIfNeeded` nạp hồ sơ từ server, nhưng dấu còn và engine vẫn hold ở mỗi lần mở: bài làm trên máy này không bao giờ lên server cho tới khi bố mẹ tự đăng xuất, đăng nhập lại. Mong đợi: có session parent cùng userId với dấu thì đi đường `finishSignIn` (nạp file, release, xoá dấu), hoặc ít nhất `restoreAccountProfiles` thành công thì xoá dấu và release.
  - Chưa có test phủ đường này (3 test mới chỉ phủ đường đăng nhập một lần thành công). Không chạy simulator nên chưa chứng minh bằng test; kết luận từ đọc code (grep `release()`/`holdNow()` trong `ScienceKids/App`: không còn chỗ nào khác xoá dấu).


### ios-dev, vòng sửa 2 (17/12/2026)
Sửa lỗi 6 (Quyết định 35). `SKKIT_PORTABLE=1 swift test` 249 pass; build-for-testing generic SUCCEEDED; `AccountManageAppTests` 24/24 pass trên iPhone 16 (iOS 18.3, tắt tiếng, 1 lượt), máy đã shutdown. → tester: kiểm lại lỗi 6.

### Kết quả tester, vòng sửa 2 (17/12/2026, không chạy simulator)

**KẾT LUẬN CUỐI: PASS** (không còn lỗi chặn; 2 góp ý nhỏ bên dưới, không cần sửa trước khi commit).

Đã chạy: `SKKIT_PORTABLE=1 swift test` 249 pass; `xcodebuild build-for-testing` generic iOS Simulator `TEST BUILD SUCCEEDED`, 0 error. Log r2 của ios-dev (`sk183-r2.log`): `AccountManageAppTests` 24/24 pass, `TEST EXECUTE SUCCEEDED` (hai chữ "failed" trong log chỉ là tên test `failedReturnIsTakenBackAtLaunch`). Tester không chạy lại simulator.

- **Lỗi 6: đã hết.** `reclaimSignedOutAccount()` (AppModel+AccountManage.swift:172) được gọi ở `finishSignIn`, `restoreAccountIfNeeded` (mở app) và `refreshAccountProfiles` (foreground). Có dấu + session parent: cùng `userId` → nạp file, `release()`, `restoreAccountProfiles`, xoá dấu, `syncNow`; khác `userId` hoặc dấu thiếu user → `resetForSignOut` + xoá file. Lỗi → giữ dấu và hold lại, thử lại ở lần foreground/mở app sau (không kẹt vĩnh viễn); `account_not_found` đã xoá hết dấu nên không hold mãi; `sessionEnded` lại → dấu ghi lại bởi `keepSignedOutAccount`. Test `failedReturnIsTakenBackAtLaunch`, `markOfAnotherAccountAtLaunchDropsTheFiles` phủ đúng ca tôi nêu.
- **Lộ dữ liệu: không có đường mới.** `createProfile` giữ dấu tới khi `resetForSignOut` xong (AppModel.swift:524–553): app bị tắt giữa chừng → mở lại còn dấu, `init` giấu `profiles`, hold, Welcome, không gửi gì; bố mẹ tạo lại hồ sơ thì đi đúng đường (`createProfile` ghi đè `profiles.json`, `removeAccountFiles` lần nữa). Hồ sơ vừa tạo bị ẩn trong ca này luôn có cách gỡ (tạo lại ở Chào mừng), không phải ngõ cụt. Không còn trạng thái "hàng đợi tài khoản cũ mà không có dấu".
- **Kẹt sync: không còn đường nào tìm thấy** (mọi `holdNow()` có `release()` hoặc xoá dấu ở một trong ba điểm gọi trên).
- Ảnh vòng 1 còn lại, đã xem: merge-full (Gộp vào Lan/Bin kèm "(7–9 tuổi)"/"(5–7 tuổi)", mảnh giấy báo đủ hồ sơ, không có "Thêm mới"), merge-discard-ask (tấm trượt: Quay lại đỏ son ở trên, "Đúng, bỏ đi" kiểu giấy + dải gỉ đồng ở dưới), merge-done ("Đã đăng nhập xong", nút Tiếp tục). Khớp thiết kế. Tổng 6/6 ảnh vòng 1 đã xem.

Góp ý nhỏ (không chặn):
1. Cửa sổ rất hẹp: "Bắt đầu lại" khi máy còn session parent cùng `userId` với dấu, nếu app về foreground đúng lúc Task của `createProfile` đang chạy thì `refreshAccountProfiles` → `reclaimSignedOutAccount` có thể nạp lại `profiles.json` (đã chứa hồ sơ mới). Chưa có test; xác suất thấp.
2. Ảnh merge-done: dấu tick xanh lá (`#3B7A2F`-ish) khác palette đỏ son/gỉ đồng ở các nút; chỉ hỏi designer có chủ ý không.

Chưa kiểm được: simulator vòng 2 (theo yêu cầu), bản iPad, VoiceOver thật, production.
