# SK-182 · Tài khoản phụ huynh (email + mã 6 số) và hai hồ sơ con chơi cùng lúc

Trạng thái: agent xong, chờ Duy (17/12: tester PASS có điều kiện; còn email thật, hai máy thật, lượt iPad, duyệt `auth.email.privacy`, `account.free` → `cho-duy.md` 21) · Ngày: 2026-12-17 · Phụ trách: dev (server), ios-dev (app); designer, content-editor · Tester: tester
Nguồn: Duy 17/12/2026 (chat): "với guest account có thể tạo 1 sub-account cho 1 bé chơi; với authenticated account thì có thể tạo 2 account cho cả 2 bé cùng chơi cùng lúc. plan rồi tiến hành làm". `prd.md` mục 6 (sửa 17/12), `technical-plan.md` A4, B5.5, B6, B7.6, B7.7, B10 (sửa 17/12). Canvas Discoverer màn 3 `Discoverer-Profiles.dc.html`, màn 6 `Discoverer-Unlock.dc.html`, màn 7 `Discoverer-Signup.dc.html`, màn 17 `Discoverer-Parent.dc.html`. Mở lại một phần [SK-087](SK-087-two-children-at-once.md). Việc kế: [SK-183](SK-183-account-deletion-merge-guest-apple.md).

## Mục tiêu
Bố mẹ đăng ký tài khoản miễn phí bằng email + mã 6 số để có 2 hồ sơ con, cho hai bé học song song trên hai máy (hoặc thay phiên trên một máy) mà mỗi bé giữ tiến độ riêng. Khách chưa đăng ký vẫn dùng được với 1 hồ sơ như hiện nay.

## Hiện trạng (phiên chính kiểm 17/12)
- App chỉ có khách: `SupabaseTransport.swift` gọi `signInAnonymously()`, session trong Keychain (còn sau khi xoá app cài lại). `AppModel.swift` giữ đúng một `profile: ChildProfile?` trong `Application Support/child_profile.json` (`ProfileStore`). Onboarding → tạo hồ sơ → Trang chủ. `SettingsScreen.swift` chỉ có chọn ngôn ngữ ("No parent PIN yet"). Không có màn chọn hồ sơ, đăng ký, đăng nhập, Góc phụ huynh.
- Đồng bộ đã chạy (SK-022): `create_child_profile` với `p_id` = id hồ sơ trên máy, hàng đợi `submit_attempts`, `get_home`. Lịch sử bài (`lessons/history.json`) và các file khác đã khoá theo `childId`. `SyncEngine` có nhánh `profile_limit` cho trường hợp cài lại.
- Server: `create_child_profile` có hằng `c_max_active_profiles = 1`, trả `profile_limit`. Bảng server: `child_profiles`, `lesson_attempts`, `lesson_progress`, `activity_days`, `quiz_answers`, `app_config`. Không có bảng thẻ sưu tầm, từ vựng: hai thứ này hiện chỉ ở trên máy, hoặc app suy ra từ tiến độ bài.
- Canvas đã có: màn 3 "Who's learning today?" (có ô Thêm hồ sơ, đang ghi "cần gói Premium"), màn 7 Đăng ký (email → "Nhập mã 6 số" → chọn gói → xong), màn 17 Góc phụ huynh (email phụ huynh, "Thêm hồ sơ con", upsell "Thêm hồ sơ cho bé thứ hai" theo Premium), màn 6 câu đố cho bố mẹ.

## Phạm vi

### A. Server (dev)
1. `app_config` khoá `profile_limits` = `{"guest": 1, "parent": 2}`. Delta seed bằng `INSERT … ON CONFLICT (key) DO NOTHING`. Thiếu khoá hoặc giá trị hỏng thì hàm dùng mặc định guest 1, parent 2 (ghi chú trong hàm). Dev kiểm `content-cli publish` chỉ ghi `rules.*` và không xoá khoá khác của `app_config`; ghi kết quả vào ticket.
2. Hàm nội bộ đọc giới hạn của một user. Loại tài khoản lấy từ `auth.users.is_anonymous` theo `auth.uid()`, không lấy từ claim JWT (xem Quyết định 4).
3. `create_child_profile`: bỏ hằng 1, dùng giới hạn theo loại tài khoản; mã lỗi `profile_limit` giữ nguyên để bản app cũ vẫn hiểu.
4. RPC mới `list_child_profiles()` trả `{is_guest, limit, profiles: [child_profile_json …]}`: các hồ sơ đang hoạt động của tài khoản, xếp theo `created_at`, rồi `id`. Theo quy ước: `jsonb {success, error_code, error, data}`, `SECURITY DEFINER`, `SET search_path = ''`, GRANT cho `authenticated`, REVOKE từ `PUBLIC`, `anon`.
5. Máy thứ hai lấy tiến độ từng hồ sơ bằng `get_home(p_child_id)` có sẵn. ios-dev cần trường nào mà `get_home` chưa trả (xem B6) thì ghi ở Thảo luận `→ dev`, dev thêm trong ticket này: mở rộng `get_home` theo kiểu chỉ thêm khoá, hoặc RPC đọc mới.
6. Sửa schema khai báo `database/supabase/schemas/*.sql` cộng một delta `database/supabase/migrations/YYYYMMDDHHMMSS_profile_limits_by_account.sql` (giờ VN). Apply staging bằng `scripts/db-apply.mjs`, chạy pgTAP trên staging. Hợp đồng RPC mới ghi ở mục "Quyết định đã ghi" (repo chưa có `docs/api/rpc.md`).

### B. App iOS (ios-dev)
1. **Tầng auth** (sau protocol để test được bằng transport giả):
   - Đăng ký từ khách: `updateUser(email:)` → `verifyOTP(type: .emailChange)`. Giữ nguyên `user_id`, nên hồ sơ và tiến độ đi theo, không chép dữ liệu.
   - Đăng nhập: `signInWithOTP(email:, shouldCreateUser: false)` → `verifyOTP(type: .email)`.
   - Gửi lại mã sau 60 giây. Báo rõ từng lỗi: mã sai, mã hết hạn, gửi quá nhiều, mất mạng, email đã có tài khoản (khi đăng ký), email chưa có tài khoản (khi đăng nhập).
   - Sau khi xác minh, làm mới session để server thấy tài khoản không còn ẩn danh.
2. **Nhiều hồ sơ trên máy:** thay `child_profile.json` bằng kho nhiều hồ sơ cộng "hồ sơ đang dùng". Bản cũ nâng lên thì hồ sơ đang có thành hồ sơ đầu và là hồ sơ đang dùng; không mất lịch sử, hàng đợi, liên kết đồng bộ. Trạng thái đồng bộ (`sync/state.json`) theo từng hồ sơ.
3. **Màn "Ai đang học?"** (màn 3): hiện lúc mở app khi máy có từ 2 hồ sơ, và khi chạm avatar ở Trang chủ. Máy chỉ có 1 hồ sơ thì vào thẳng Trang chủ như hiện nay. Bé tự chọn hồ sơ, không qua cổng phụ huynh. Ô "Thêm hồ sơ" chỉ hiện khi còn chỗ hoặc khi là khách (khách bấm thì dẫn tới đăng ký), và phải qua cổng phụ huynh. Bé Explorer chưa đọc được chữ: màn có câu đọc to (ui-voice) và nhận ra hồ sơ bằng avatar.
4. **Cổng phụ huynh** (câu đố người lớn theo màn 6) đứng trước: đăng ký, đăng nhập, thêm hồ sơ, đăng xuất.
5. **Mục Tài khoản** (vị trí theo designer: Cài đặt hoặc lối vào Góc phụ huynh màn 17):
   - Khách: dòng "Đăng ký để giữ tiến độ và thêm hồ sơ thứ hai" và nút Đăng nhập.
   - Đã đăng nhập: email, danh sách hồ sơ (n/2), Thêm hồ sơ, Đăng xuất.
   - Không có báo cáo tuần, PIN, giới hạn phút, gói (ngoài phạm vi).
6. **Máy thứ hai và cài lại:**
   - Màn Chào mừng có lối "Đã có tài khoản? Đăng nhập". Sau đăng nhập, app gọi `list_child_profiles` rồi `get_home` cho từng hồ sơ và lưu xuống máy. Có 2 hồ sơ thì vào "Ai đang học?", có 1 thì vào Trang chủ, có 0 thì vào tạo hồ sơ.
   - Cài lại mà Keychain còn session tài khoản (máy mất file hồ sơ) thì đi cùng đường này, không bắt tạo hồ sơ mới.
   - ios-dev lập bảng "trạng thái theo hồ sơ" ở mục Quyết định: sao từng bài, dấu đã học trên hành trình, chuỗi ngày, XP, thẻ sưu tầm, huy hiệu mạch, từ vựng đã nhớ, câu Khởi động, thí nghiệm đã lưu, chế độ ngôn ngữ/giọng. Mỗi dòng ghi nguồn (server, suy ra từ server, hay chỉ trên máy). Dòng nào chỉ trên máy thì máy thứ hai không có, và ghi đúng như vậy.
7. **Thêm hồ sơ thứ hai cần mạng:** app gọi `create_child_profile` trước, thành công mới lưu hồ sơ xuống máy, để server không từ chối sau. Hồ sơ đầu ở onboarding vẫn tạo được khi offline như hiện nay. Các bước nhập tên, avatar, lớp, ngôn ngữ dùng lại màn onboarding.
8. **Hết chỗ:** app không ghi cứng số 2 mà đọc `limit` từ `list_child_profiles`. Đủ chỗ thì không có ô Thêm, và mục Tài khoản ghi "Đã đủ 2 hồ sơ". Server vẫn trả `profile_limit` thì app báo lỗi rõ, không treo.
9. **Đăng xuất:**
   - Trước khi đăng xuất, app gửi hết hàng đợi. Còn bài chưa gửi được (offline) thì báo số bài và cho chọn chờ hoặc vẫn đăng xuất.
   - `signOut(scope: .local)`, để máy kia vẫn đăng nhập.
   - Xoá khỏi máy mọi dữ liệu của tài khoản đó (hồ sơ, lịch sử, hàng đợi, Home đã lưu, file theo `childId`), giữ gói nội dung đã tải. Rồi về Chào mừng như máy mới, khách mới.
10. **Máy đang có hồ sơ khách mà đăng nhập tài khoản khác:** làm theo Quyết định 6.
11. Cờ `AppFeatures.parentAccountsEnabled` (mặc định bật ở DEBUG và Release). Tắt thì app như trước SK-182: khách 1 hồ sơ, không có mục Tài khoản.
12. Test: unit cho auth/kho hồ sơ/nâng bản cũ/đăng xuất bằng transport giả. Một bộ UI test mới chạy bằng transport giả (cờ DEBUG, mã cố định), không cần hộp thư thật.

### C. Thiết kế (designer)
- Rà bốn canvas trên cho luồng này, sửa hoặc bổ sung theo style E, có bản iPhone 390×844 và iPad (regular width):
  - cổng phụ huynh;
  - nhập email (đăng ký và đăng nhập);
  - nhập mã, gồm trạng thái mã sai, hết hạn, gửi lại sau 60 giây, quá nhiều lần, mất mạng;
  - email đã có tài khoản / chưa có tài khoản;
  - "Ai đang học?" với 1 hồ sơ + ô Thêm (khách), 2 hồ sơ (đủ chỗ);
  - mục Tài khoản: khách và đã đăng nhập;
  - xác nhận đăng xuất, có biến thể còn bài chưa gửi;
  - hộp thoại "máy có hồ sơ khách" (Quyết định 6);
  - lối "Đã có tài khoản? Đăng nhập" ở Chào mừng.
- Bỏ chữ Premium khỏi luồng này: ô Thêm "cần gói Premium" (màn 3), upsell màn 17, bước chọn gói màn 7 (giữ bản cũ ở canvas cho lúc bật gói, chỉ ẩn khỏi luồng SK-182).
- Ghi spec (khoảng cách, vùng chạm theo nhóm tuổi, avatar hai hồ sơ phân biệt được) vào ticket cho ios-dev.

### D. Chữ (content-editor)
- Chữ EN + VI cho mọi màn ở mục C: lời cho phụ huynh rõ, ngắn, không ép đăng ký, không hứa điều app không làm.
- Một câu về email: chỉ dùng để đăng nhập và giữ tiến độ của con, không gửi quảng cáo. Câu này đánh dấu `[CẦN DUY DUYỆT pháp lý]`.
- Câu đọc to cho "Ai đang học?" theo ba nhóm tuổi, đưa vào ui-voice. dev sinh clip bằng `content-cli`, không chạy khi ios-dev đang build/test.
- Khoá chuỗi theo quy ước `Localizable.xcstrings` hiện có.

## Ngoài phạm vi (→ SK-183 hoặc sau)
- Xoá tài khoản trong app (`delete-account`; bắt buộc App Store 5.1.1(v) khi app cho tạo tài khoản) → SK-183. Phải xong trước khi nộp App Store hay TestFlight ngoài.
- Gộp hồ sơ khách vào tài khoản khi đăng nhập ở máy đã có dữ liệu khách (`merge-guest`) → SK-183.
- Sign in with Apple (cần Apple Developer Program, `cho-duy.md` mục 2) → SK-183. Không làm Google.
- Ẩn/xoá một hồ sơ con (`archive_child_profile` và màn) → SK-183.
- Ghi nhận đồng ý của phụ huynh (`parent_accounts.consent_version`) → làm khi có chính sách quyền riêng tư (Duy, `cho-duy.md` mục 21).
- Đổi ngôn ngữ/giọng của hồ sơ đồng bộ lên server (`update_child_profile`): hiện Cài đặt chỉ đổi trên máy, giữ nguyên.
- Chơi chung trên một màn (SK-087 phương án 3), PIN phụ huynh, báo cáo tuần, giới hạn phút, Premium/IAP.
- Đổi cấu hình Auth hay mẫu email của staging (agent không có Management API token) → Duy, `cho-duy.md` mục 21.
- Lượt simulator iPad: chờ `cho-duy.md` mục 17. SK-182 chỉ chạy iPhone 16; bố cục iPad theo canvas và `LayoutMetrics`.

## Tiêu chí nghiệm thu

### Server (pgTAP, chạy trên staging)
- [ ] S1. Khách (`auth.users.is_anonymous = true`) có 1 hồ sơ, gọi `create_child_profile` lần 2 với `p_id` mới → `error_code = profile_limit`; số hồ sơ vẫn 1.
- [ ] S2. Tài khoản không ẩn danh tạo hồ sơ 1, 2 → `success = true` cả hai; hồ sơ 3 → `profile_limit`.
- [ ] S3. Khách có 1 hồ sơ được chuyển `is_anonymous = false` (giả lập liên kết email) → tạo hồ sơ 2 được, `owner_id` của hồ sơ 1 không đổi, `lesson_progress` của hồ sơ 1 còn nguyên.
- [ ] S4. Đổi `app_config.profile_limits` thành `{"guest": 1, "parent": 3}` → tài khoản tạo được hồ sơ 3. Xoá khoá → dùng mặc định 1/2.
- [ ] S5. Gọi lại `create_child_profile` với `p_id` đã có khi đã đủ chỗ → trả hồ sơ cũ, `created = false`, không phải `profile_limit` (idempotent như SK-021).
- [ ] S6. `list_child_profiles()`: khách → `is_guest = true, limit = 1`; tài khoản 2 hồ sơ → `is_guest = false, limit = 2`, đúng 2 hồ sơ theo thứ tự tạo. Không thấy hồ sơ của tài khoản khác, không thấy hồ sơ đã `archived_at`. `anon` gọi → bị từ chối.
- [ ] S7. Hai phiên cùng `sub` (hai JWT khác `session_id`) gửi `submit_attempts` cho hai hồ sơ khác nhau, xen kẽ → cả hai được lưu. `get_home` của từng hồ sơ chỉ có bài của hồ sơ đó.
- [ ] S8. Cùng một attempt `id` gửi từ hai phiên → lưu một lần (idempotent), không lỗi.
- [ ] S9. RLS: tài khoản B không đọc được `child_profiles`, `lesson_progress`, `lesson_attempts` của tài khoản A (SELECT trực tiếp và qua `get_home`, `list_child_profiles`).
- [ ] S10. Toàn bộ pgTAP cũ vẫn xanh; delta và schema khai báo khớp nhau; apply staging bằng `scripts/db-apply.mjs` không lỗi (dán log).

### App · khách
- [ ] A1. Cài mới → onboarding → 1 hồ sơ → Trang chủ, không thấy màn "Ai đang học?" (giống hiện nay).
- [ ] A2. Khách mở Thêm hồ sơ (từ mục Tài khoản) → cổng phụ huynh → màn giải thích cần tài khoản → Đăng ký. Không có đường nào tạo hồ sơ thứ hai khi chưa đăng ký.

### App · đăng ký (transport giả)
- [ ] A3. Khách có hồ sơ "Minh" với 3 bài đã học → Đăng ký → nhập email → nhập đúng mã → mục Tài khoản hiện email. `user_id` không đổi. "Minh" và 3 bài còn nguyên, hàng đợi còn nguyên.
- [ ] A4. Mã sai → báo mã sai, nhập lại được. Mã hết hạn → báo và có Gửi lại. Gửi lại bị khoá 60 giây, có đếm ngược. Mất mạng → báo cần mạng, không mất email đã nhập.
- [ ] A5. Đăng ký bằng email đã có tài khoản → báo "đã có tài khoản" và mời Đăng nhập (đi theo Quyết định 6). Đăng nhập bằng email chưa có tài khoản → báo và mời Đăng ký.
- [ ] A6. Sau đăng ký → Thêm hồ sơ → cổng → tạo "Su" → máy có 2 hồ sơ. Lần mở app sau vào "Ai đang học?" với Minh và Su.

### App · máy thứ hai, cài lại
- [ ] A7. Máy mới → Chào mừng → "Đã có tài khoản? Đăng nhập" → cổng → email → mã → "Ai đang học?" có Minh và Su. Chọn Minh → sao từng bài, dấu đã học, chuỗi ngày, XP khớp `get_home` của Minh. Các dòng "chỉ trên máy" trong bảng của ios-dev ghi đúng là máy mới không có.
- [ ] A8. Giả lập hai máy (hai bộ thư mục dữ liệu, cùng tài khoản): máy 1 chơi Minh, máy 2 chơi Su, cùng gửi attempt → mỗi máy thấy đúng tiến độ của hồ sơ mình; không attempt nào sai hồ sơ.
- [ ] A9. Xoá file hồ sơ trên máy (giả lập cài lại) mà Keychain còn session tài khoản → mở app → tải lại hồ sơ từ server, không vào onboarding tạo hồ sơ mới, không gặp `profile_limit`.

### App · đổi hồ sơ, hết chỗ
- [ ] A10. Trang chủ của Minh → chạm avatar → "Ai đang học?" → chọn Su → Trang chủ, Bộ thẻ, Từ vựng, Cài đặt hiện dữ liệu của Su. Bài làm sau đó ghi `childId` của Su. Đổi lại Minh → dữ liệu Minh không bị lẫn.
- [ ] A11. Tài khoản đủ 2 hồ sơ → không có ô Thêm ở "Ai đang học?", mục Tài khoản ghi "Đã đủ 2 hồ sơ". Server giả trả `limit = 3` → có ô Thêm lại (app không ghi cứng 2).
- [ ] A12. Thêm hồ sơ khi mất mạng → báo cần mạng, không tạo hồ sơ trên máy. Server trả `profile_limit` → báo đủ chỗ, không treo, không có hồ sơ "ma".

### App · đăng xuất
- [ ] A13. Đã đăng nhập, hàng đợi rỗng → Đăng xuất (qua cổng) → xác nhận → về Chào mừng. Trong `Application Support` không còn file hồ sơ, lịch sử, hàng đợi, Home của tài khoản đó; gói nội dung đã tải vẫn còn. Transport giả ghi nhận `signOut` scope `local`.
- [ ] A14. Còn 2 bài chưa gửi (offline) → Đăng xuất → app báo "2 bài chưa gửi" và cho chọn Chờ hoặc Vẫn đăng xuất. Chọn Chờ thì không xoá gì.
- [ ] A15. Sau đăng xuất, onboarding tạo hồ sơ mới → khách mới (`user_id` khác), không thấy dữ liệu cũ.

### App · máy có hồ sơ khách mà đăng nhập tài khoản khác (Quyết định 6)
- [ ] A16. Máy có hồ sơ khách với ≥ 1 bài, chọn Đăng nhập → hộp thoại nêu tên hồ sơ khách và số bài sẽ không còn trên máy. Nút mặc định là Huỷ; có lối "Đăng ký hồ sơ này thành tài khoản" (đường A3, nếu dùng email khác). Chỉ khi bấm "Vẫn đăng nhập" và xác nhận lần hai mới đăng nhập và thay dữ liệu. Không nhánh nào xoá dữ liệu mà không hỏi.
- [ ] A17. Máy có hồ sơ khách chưa học bài nào → vẫn hỏi một lần (không cần xác nhận lần hai).

### Tương thích bản cũ
- [ ] A18. Dựng thư mục dữ liệu của bản trước SK-182 (`child_profile.json`, `lessons/history.json`, `sync/state.json`, hàng đợi có 1 attempt) → mở bản mới → hồ sơ cũ là hồ sơ duy nhất và đang dùng; lịch sử, sao, chuỗi ngày, hàng đợi còn nguyên; attempt chờ được gửi với đúng `child_id`. Unit test có fixture này.
- [ ] A19. `AppFeatures.parentAccountsEnabled = false` → không có lối Đăng ký/Đăng nhập/Thêm hồ sơ; app chạy như trước SK-182.

### Thiết kế, chữ
- [ ] D1. Canvas có đủ các màn và trạng thái ở mục C, bản iPhone và iPad, style E (màu, chữ từ tokens, không nét viền, tôn trọng giảm chuyển động). Không còn chữ Premium trong luồng SK-182. Danh sách artboard ghi vào ticket.
- [ ] D2. Mọi chuỗi có EN và VI. Câu email đánh dấu `[CẦN DUY DUYỆT pháp lý]`. Câu đọc to "Ai đang học?" có clip ui-voice EN + VI và app phát được (tắt tiếng khi chạy agent, kiểm bằng probe).
- [ ] D3. Vùng chạm đạt theo nhóm tuổi (72/56/48 pt) ở "Ai đang học?"; các màn phụ huynh ≥ 44 pt.

### Chạy và kiểm
- [ ] T1. `swift test`/`xcodebuild test` unit các module đụng tới xanh. Bộ UI test mới (đăng ký → thêm hồ sơ → đổi hồ sơ → đăng xuất, bằng transport giả) xanh trong **một lượt** iPhone 16 (không Pro), tắt tiếng SK-113, cùng `OnboardingUITests` và `SyncUITests` hiện có.
- [ ] T2. tester review diff: không secret trong app, không log email ra console ở Release, không thêm SDK bên thứ ba, `PrivacyInfo.xcprivacy` thêm loại dữ liệu email (Contact Info › Email Address, gắn App Functionality, không tracking).
- [ ] T3. README `apps/ios` có mục cách thử luồng email thật trên staging khi Duy đã sửa mẫu email (`cho-duy.md` mục 21).

## Thứ tự làm và phân công
1. **Song song:**
   - dev làm A1–A6 → tester chạy pgTAP S1–S10 trên staging.
   - designer làm C, content-editor làm D; hai người đọc chung ticket, ghi câu hỏi cho nhau ở Thảo luận.
   - ios-dev làm trước phần không cần màn: B1 (auth sau protocol), B2 (kho nhiều hồ sơ + nâng bản cũ), B9 (đăng xuất), unit test bằng transport giả.
2. ios-dev làm màn (B3–B8, B10) khi canvas và chữ xong. dev sinh clip ui-voice cho câu đọc to khi ios-dev không build.
3. tester: review diff, một lượt iPhone 16 tắt tiếng (T1), đối chiếu từng tiêu chí. Lỗi → về agent phụ trách, tối đa 3 vòng.
4. pm nghiệm thu; phiên chính commit một lần `SK-182: …` (không push). Phần thử email thật và hai máy thật là của Duy (`cho-duy.md` mục 21), không chặn đóng ticket.

## Phụ thuộc
- Staging Supabase: anonymous sign-in đang bật (SK-022). Để email có mã 6 số, mẫu "Magic Link" và "Change Email Address" phải có `{{ .Token }}`, việc của Duy (`cho-duy.md` mục 21). Chưa sửa thì agent vẫn làm và test đủ bằng transport giả.
- `supabase-swift` bản đang dùng có `updateUser`, `signInWithOTP(shouldCreateUser:)`, `verifyOTP(type: .email / .emailChange)`, `signOut(scope:)`. ios-dev kiểm trước khi code; thiếu thì ghi ở Thảo luận.
- Không đụng Premium (`AppFeatures.paidPlanEnabled = false` giữ nguyên).

## Quyết định đã ghi
1. **(Duy 17/12, pm ghi)** Giới hạn hồ sơ đang hoạt động: khách 1, tài khoản đã đăng nhập (miễn phí) 2. Số của Premium chốt khi bật gói (`cho-duy.md` mục 3d). Thay quy tắc PRD mục 6 "hồ sơ thứ 2 chỉ dành cho Premium"; đã sửa `prd.md` mục 6 và `technical-plan.md`.
2. **(phiên chính brainstorm, pm chốt)** "Hai bé cùng chơi cùng lúc" nghĩa là hai máy cùng đăng nhập một tài khoản, mỗi máy một hồ sơ, chơi song song; một máy thì đổi hồ sơ qua "Ai đang học?". Chơi chung một màn: ngoài phạm vi (SK-087). Cùng một hồ sơ mở trên hai máy: không chặn, không báo. Attempt idempotent; `lesson_progress` tính lại từ mọi attempt nên không mất sao.
3. **(phiên chính, pm chốt)** Đăng nhập bằng email + mã 6 số, không mật khẩu: phụ huynh không phải nhớ mật khẩu, không cần Apple Developer Program. Sign in with Apple để SK-183, không dựng chỗ sẵn sau cờ: chưa có Developer Program thì không test được, code không test được dễ thành code chết. Không Google, nên không vướng App Store 4.8.
4. **(pm, khác brief)** Server xác định khách/tài khoản bằng `auth.users.is_anonymous`, không bằng claim `is_anonymous` trong JWT. Lý do: sau khi liên kết email, JWT cũ vẫn mang `is_anonymous = true` tới lần làm mới token; đọc bảng `auth.users` (hàm `SECURITY DEFINER`) luôn đúng trạng thái hiện tại. App vẫn làm mới session sau khi xác minh (B1). dev được đổi nếu có lý do, ghi vào đây.
5. **(phiên chính, pm chốt)** Khách đăng ký bằng cách liên kết email vào chính user ẩn danh (`updateUser` + `verifyOTP` `email_change`), giữ `user_id`; hồ sơ và tiến độ đi theo, không chép. Máy thứ hai: `signInWithOTP(shouldCreateUser: false)` + `verifyOTP` `email`, tải hồ sơ và tiến độ đã có ở server.
6. **(pm chọn, trong SK-182 thay cho `merge-guest`)** Máy đang có hồ sơ khách mà đăng nhập tài khoản khác:
   - Hỏi trước, mặc định Huỷ. Hộp thoại nêu tên hồ sơ khách và số bài sẽ không còn trên máy, gợi ý đăng ký hồ sơ khách thành tài khoản (nếu bố mẹ dùng email khác). Hồ sơ có bài thì cần xác nhận hai lần.
   - Dữ liệu khách trên server vẫn còn dưới user ẩn danh, nhưng SK-182 không có cách nhận lại. SK-183 thay hộp thoại này bằng `merge-guest`. *(pm 17/12)* Đã viết ở [SK-183](SK-183-account-deletion-merge-guest-apple.md) mục B5: phiếu gộp + màn chọn thêm mới / gộp vào / bỏ; tiêu chí A16, A17 ở đây thay bằng M7–M10 của SK-183 khi SK-183 xong.
   - Lý do: brief yêu cầu không mất dữ liệu âm thầm. Chặn hẳn thì máy có hồ sơ khách không bao giờ đăng nhập được, còn "cất" dữ liệu khách để gộp sau thì gần bằng làm `merge-guest`. Lối "Đã có tài khoản? Đăng nhập" ở Chào mừng giúp máy thứ hai tránh tạo hồ sơ khách ngay từ đầu.
7. **(pm)** Thêm hồ sơ thứ hai cần mạng (server xác nhận trước khi lưu trên máy), để server không từ chối sau một hồ sơ đã tạo offline. Hồ sơ đầu vẫn tạo offline được như cũ.
8. **(pm)** Đăng xuất dùng `scope: .local` (máy kia vẫn đăng nhập). Gửi hàng đợi trước khi đăng xuất; còn bài chưa gửi thì hỏi. Xoá dữ liệu tài khoản khỏi máy, giữ gói nội dung, về Chào mừng như khách mới.
9. **(pm)** Bé đổi hồ sơ không qua cổng phụ huynh (PRD: "trẻ chọn hồ sơ của mình khi mở app"). Thêm hồ sơ, đăng ký, đăng nhập, đăng xuất qua cổng.
10. **(pm)** Cổng phụ huynh dùng câu đố người lớn cho cả khách và tài khoản. PIN để sau (PRD mục 6, câu còn mở).
11. **(pm)** Có cờ `AppFeatures.parentAccountsEnabled` để Duy tắt nhanh nếu cần phát bản thử trước khi có chính sách quyền riêng tư nêu email phụ huynh.
12. **(pm)** Không thêm bảng `parent_accounts` trong SK-182. Email đã nằm ở `auth.users`, không chép thêm (dữ liệu tối thiểu). Ghi nhận đồng ý làm khi có chính sách quyền riêng tư.

13. **(content-editor, nháp 17/12)** Chữ giao diện EN + VI, 89 khoá, 4 câu cho ui-voice: [content/ui/SK-182-account-strings.md](../../content/ui/SK-182-account-strings.md). Chữ chỉ nói về hồ sơ và bài học đã gửi; không nói "đồng bộ mọi thứ".

D1. **(designer, 17/12)** Q3 chốt: Tài khoản và hồ sơ nằm trong Góc phụ huynh (khung màn 17, sau cổng), Cài đặt của bé không có mục Tài khoản. Lý do: (a) đăng ký, đăng xuất, thêm hồ sơ đều là việc của người lớn và đã đứng sau cổng, đặt ở Cài đặt của bé thì bé thấy nút "Đăng xuất"; (b) khớp pm nghiêng, sau này thêm báo cáo tuần, PIN không phải dời chỗ; (c) không phải dựng cổng hai lần. Lối vào: ô "Góc phụ huynh" ở "Ai đang học?" và ở Trang chủ (qua cổng). Chỉ dựng phần Tài khoản/Hồ sơ; phần phút học, báo cáo, Premium của màn 17 cũ giữ nguyên ở canvas cho sau, không nằm trong SK-182.
D2. **(designer)** Danh sách artboard SK-182 (canvas, hàng y = 44800 và 45800): Account-Gate, Account-Email, Account-Code, Account-Who, Account-AddProfile, Account-Parent, Account-Dialogs (iPhone 390x844, tweak `state`/`mode`/`purpose`/`age`); iPad dọc 820x1180: Account-Who-iPad, Account-Parent-iPad, Account-Code-iPad (mẫu cột giữa 600 cho cổng/email). Sửa: Discoverer-Welcome (thêm "Đã có tài khoản? Đăng nhập"), Discoverer-Profiles (ô Thêm hết chữ Premium, dẫn tới cổng). iPad ngang chưa dựng: dùng cột 600 canh giữa như dọc. Màn 7 (Signup) và màn 17 cũ còn chữ Premium, giữ cho lúc bật gói, không dùng trong SK-182. Không có token mới.

(Agent ghi thêm quyết định của mình bên dưới, kèm tên và lý do: hợp đồng RPC của dev, bảng trạng thái theo hồ sơ của ios-dev, danh sách artboard của designer, khoá chuỗi của content-editor.)

13. **(dev, 17/12, phần server xong, đã apply staging)** Hợp đồng RPC. Delta `20261217103607_profile_limits_by_account.sql`; thêm khoá seed `app_config.profile_limits` = `{"guest":1,"parent":2}`.
    - `create_child_profile(p_display_name, p_avatar, p_grade, p_language_mode, p_voice_mode, p_timezone, p_id)`: chữ ký và dạng `data` không đổi (`child_profile_json + created`); chỉ đổi giới hạn theo loại tài khoản. Hết chỗ vẫn `error_code = profile_limit`. Gọi lại với `p_id` đã có thì trả hồ sơ cũ `created = false` kể cả khi đủ chỗ.
    - `list_child_profiles()` (không tham số, chỉ `authenticated`/`service_role`): `data = {"is_guest": bool, "limit": int, "profiles": [ {id, display_name, avatar, grade, age_group, language_mode, voice_mode, timezone, locked_reason, created_at, archived_at} ... ]}`, xếp `created_at, id`, bỏ hồ sơ đã archive. Chưa đăng nhập → `not_authenticated`.
    - Hàm nội bộ mới `is_guest_user(uuid)` (đọc `auth.users.is_anonymous`, user lạ coi là khách) và `profile_limit_for(uuid)` (đọc `app_config`; thiếu khoá/giá trị hỏng, không phải số nguyên 1-20 → mặc định khách 1, parent 2). Cả hai SECURITY DEFINER, không grant cho `authenticated`.
    - Không mở rộng `get_home`; không đổi chữ ký RPC cũ, bản app đang chạy không bị ảnh hưởng. Test cũ sửa: parent hồ sơ thứ hai giờ được (limit 2), hồ sơ thứ ba `profile_limit`; danh sách RPC cho `authenticated` thành 4.
    - A1: `content-cli publish` hiện chỉ đẩy gói lên S3 (`src/publish/*`), không có đường ghi `app_config` nào (kể cả `rules.*`; `build/rules.ts` chỉ chép rules vào manifest). Nên khoá `profile_limits` không bị đụng. Khi sau này thêm bước ghi `rules.*`, chỉ upsert theo khoá `rules.%`, không xoá khoá khác.

I1. **(ios-dev, 17/12)** `supabase-swift` đang pin `2.55.4` (exact) có đủ API, không nâng bản: `update(user: UserAttributes(email:))` (tên thật của "updateUser"), `signInWithOTP(email:shouldCreateUser:)`, `verifyOTP(email:token:type:)` với `EmailOTPType.emailChange` / `.email`, `refreshSession()`, `signOut(scope: .local)`. `signOut(.local)` xoá session trên máy trước rồi mới gọi server; lỗi mạng sau đó vẫn coi là đã đăng xuất trên máy.
I2. **(ios-dev)** Tầng auth sau protocol: `AccountTransport: SyncTransport` (`Sync/AccountTransport.swift`), `SupabaseTransport` conform (`SupabaseTransport+Account.swift`), logic luồng ở `AccountService` (`@Observable`, test được trên macOS bằng transport giả). Email không bao giờ vào log (chỉ ghi bước và mã lỗi).
I3. **(ios-dev)** Mã sai và mã hết hạn: Supabase trả cùng `otp_expired` ("Token has expired or is invalid") cho cả hai. App tự phân biệt: bị từ chối khi chưa quá `codeLifetime` (3600 s, mặc định "Email OTP Expiration" của Supabase) kể từ lúc gửi → `wrongCode`; quá → `expiredCode`. Duy đổi thời hạn ở dashboard thì sửa hằng `AccountService.defaultCodeLifetime`. Bảng mã lỗi → màn: `over_email_send_rate_limit`/`over_request_rate_limit`/HTTP 429 → `tooManyRequests`; `email_exists`/`user_already_exists`/`identity_already_exists` → `emailTaken`; `otp_disabled`/`user_not_found`/`signup_disabled` → `noAccount` (đăng nhập với `shouldCreateUser: false`); `email_address_invalid`/`validation_failed` → `invalidEmail`; URLError → `offline`. Gửi lại khoá 60 s đếm ở máy (`resendCountdown`), không gọi server trong lúc khoá.
I4. **(ios-dev)** Kho nhiều hồ sơ: `Profiles/ProfileLibrary.swift`, file `Application Support/profiles.json` = `{version: 1, active_id, profiles: [...]}` (trường hồ sơ như cũ). Nâng bản cũ (A18): thiếu `profiles.json` mà có `child_profile.json` → hồ sơ đó thành hồ sơ duy nhất và đang dùng, cùng id; ghi `profiles.json` xong mới xoá file cũ (crash giữa chừng thì lần mở sau xoá nốt). Lịch sử, hàng đợi, liên kết server đều khoá theo `childId` nên không phải chép gì. File cũ hỏng vẫn đi đường cũ: đổi tên `.corrupt-<giờ>`, lấy lại `childId` từ lịch sử.
I5. **(ios-dev, khác chữ ticket B2)** Không tách `sync/state.json` thành file theo từng hồ sơ: trạng thái trong file đã khoá theo `childId` (liên kết, Home đã lưu), hàng đợi mang `child_id` của từng attempt và được gửi đúng hồ sơ. Tách file chỉ thêm việc nâng cấp mà không đổi hành vi. Khi người dùng server đổi (đăng nhập tài khoản khác) thì xoá liên kết, attempt đã xác nhận và Home đã lưu (trước đây chỉ xoá liên kết).
I6. **(ios-dev)** Hồ sơ thứ hai: `AppModel.addProfile` gọi `create_child_profile` trước (`SyncEngine.createProfileNow`), được mới lưu máy; hồ sơ mới thành hồ sơ đang dùng (bố mẹ vừa tạo cho bé sắp chơi; designer đổi được ở đợt 2). Khách → `needsAccount` không gọi server (A2). `createProfile` (onboarding) chỉ cho hồ sơ đầu, máy đã có hồ sơ thì ném `needsServer`. `canOfferAnotherProfile`: khách luôn có ô (dẫn tới đăng ký), tài khoản khi số hồ sơ < `limit` đọc từ `list_child_profiles`.
I7. **(ios-dev)** Đăng xuất (`AppModel.signOut(force:)`): `syncNow` + `sendEverything`; còn n bài → `.pending(n)`, không xoá gì; `force` mới đăng xuất. Sau `signOut(.local)`: xoá `profiles.json` (và `child_profile.json` nếu còn), `lessons/`, `words/`, `sync/` (state mới có `install_id` mới, như máy mới); giữ `content/` đã tải. Lần sync kế tạo khách ẩn danh mới (A15).
I8. **(ios-dev)** Máy thứ hai / cài lại: `restoreAccountProfiles()` = `list_child_profiles` → liên kết từng hồ sơ → `get_home` từng hồ sơ → lưu máy; từ 2 hồ sơ thì `needsProfilePick = true` (đợt 2 dùng cờ này để mở "Ai đang học?"). Lúc mở app (`RootView.task`) gọi `restoreAccountIfNeeded()`: máy không có hồ sơ mà Keychain còn session tài khoản (A9). Quyết định 6: dữ liệu khách chỉ bị xoá sau khi mã đăng nhập đúng (`finishSignIn()`), để huỷ giữa chừng không mất gì; `guestDataAtRisk` cho hộp thoại tên + số bài.
I9. **(ios-dev)** `PrivacyInfo.xcprivacy` thêm `NSPrivacyCollectedDataTypeEmailAddress` (linked, không tracking, App Functionality); `InfoPlistTests` cập nhật theo (T2).
I10. **(ios-dev)** Bảng trạng thái theo hồ sơ (B6), máy thứ hai có gì:

| Trạng thái | Nguồn | Máy thứ hai |
| --- | --- | --- |
| Sao từng bài | server `get_home.lessons[].stars`, gộp max với lịch sử trên máy | có |
| Dấu đã học trên hành trình, chủ đề xong | suy ra từ sao từng bài | có |
| Thẻ sưu tầm (Bộ thẻ) | suy ra từ bài đã xong (sao từng bài) | có |
| Huy hiệu mạch | suy ra từ tiến độ hành trình | có |
| Chuỗi ngày, tuần trên Huy hiệu | server `get_home.streak` khi hàng đợi rỗng và cùng "hôm nay"; còn lại lịch sử trên máy | có (theo server) |
| Tổng sao | server `total_stars` | có |
| XP | server `total_xp` (chỉ tổng); app hiện chưa hiện tổng XP, XP từng bài chỉ ở lịch sử máy | tổng có, từng bài không |
| Bộ từ vựng (bài nào có thẻ từ) | suy ra từ bài đã xong | có |
| Từ vựng đã nhớ ("Đã nhớ"/"Ôn lại") | chỉ trên máy (`words/<childId>.json`) | không |
| Bài đang dở, câu Khởi động đã thử | chỉ trên máy (`lessons/`, bài chưa xong không gửi) | không |
| Thí nghiệm đã làm | tính vào XP của attempt trên server; cờ `experiment_done` chỉ trong bài đang dở trên máy | không (chỉ còn trong tổng XP) |
| Ngôn ngữ, giọng | server lưu giá trị lúc tạo hồ sơ; đổi ở Cài đặt chỉ trên máy (chưa có `update_child_profile`) | giá trị lúc tạo |

I11. **(ios-dev, đợt 2)** Chữ: 92 khoá của `content/ui/SK-182-account-strings.md` vào `Localizable.xcstrings` (bảng ghi 89 nhưng có 92 dòng khoá), cộng 22 khoá ios-dev lấy từ chữ trên canvas mà bảng chưa có (`gate.purpose.*` 4, `gate.problem_a11y`, `parent.title/subtitle/chip`, `account.guest.title`, `account.free`, `who.back`, `who.add.needs_account`, `who.room_left`, `auth.email.sending`, `auth.code.retry`, `auth.code.boxes_a11y`, `auth.guest.card`, `auth.signup.keeps`, `auth.signin.no_account`, `auth.signup.has_account`, `account.add.back_to_list`, `home.switch_profile`), comment ghi "for content-editor review". Ba câu chỉnh: VI `who.title.explorer` = "Ai đang học nào?" và `who.title.discoverer` = "Hôm nay ai học nào?" theo câu đọc to trong ghi chú của content-editor (để clip khớp chữ); `auth.newdevice.note` theo bảng I10 (từ vựng đã nhớ không sang máy mới; bài đã học thì có). `auth.email.privacy` giữ chữ nháp, ghi chú "[CẦN DUY DUYỆT pháp lý]" ở comment. Plural EN nhiều đối số dùng `substitutions`. → content-editor rà 22 khoá thêm và 3 câu chỉnh.
I12. **(ios-dev)** Cổng phụ huynh: một thừa số 11–19 nhân một thừa số 3–9, đáp án gõ số; sai thì mẩu giấy "Chưa đúng" và phép khác (không lặp phép vừa sai), không rung. VoiceOver đọc "13 nhân 7 bằng mấy?" (`gate.problem_a11y`). Mở cổng: đăng ký, đăng nhập, Thêm hồ sơ, Góc phụ huynh; đổi hồ sơ không qua cổng (Quyết định 9).
I13. **(ios-dev)** Lối vào: avatar ở Trang chủ thành nút (`home.avatar`) mở "Ai đang học?" (có nút quay lại) khi bật tài khoản; Góc phụ huynh vào từ link "Góc phụ huynh" cuối "Ai đang học?" (D1/Q3). Chưa thêm nút Góc phụ huynh riêng trên Trang chủ (canvas Home chưa có) → designer: cần thì vẽ vị trí. Máy ≥ 2 hồ sơ: mở app vào "Ai đang học?" không có nút quay lại; chọn hồ sơ thì vào Trang chủ.
I14. **(ios-dev)** "Ai đang học?": có hồ sơ Explorer thì cả màn bố cục Explorer (avatar 128, tên, tiêu đề to + loa, không dòng lớp/chuỗi ngày); không thì Discoverer (avatar 100, lớp, chuỗi ngày từng hồ sơ qua `get_home` đã giữ của hồ sơ đó). iPad: thẻ 210 xếp lưới thích ứng trong khung giấy. Ô Thêm: khách có nhãn "Cần tài khoản" (mở cổng → "cần tài khoản" → Đăng ký → xong thì sang Thêm hồ sơ, A6); phụ huynh còn chỗ thì có ô; hết chỗ thì không ô, chip "2/2" + "Đã đủ 2 hồ sơ". Số chỗ luôn từ `limit` của server.
I15. **(ios-dev)** Màn mã: 6 ô vẽ trên một TextField `oneTimeCode` trong suốt (iOS gợi mã từ Mail), VoiceOver đọc một phần tử "Mã sáu số, đã nhập n"; đếm ngược 60 s bằng `TimelineView`, VoiceOver nhận số làm tròn 10 s. Mã sai giữ nguyên mã; hết hạn xoá mã. Mã đúng mà bước sau lỗi (mất mạng khi tải hồ sơ) thì nút thành "Thử lại" và chỉ làm lại bước sau, không hỏi mã lần hai.
I16. **(ios-dev)** Màn chờ: máy chưa có hồ sơ mà bật tài khoản thì từ khung đầu hiện "Đang lấy hồ sơ…" tới khi đọc xong Keychain (khách thì sang Chào mừng ngay; phụ huynh thì tải hồ sơ). Không lộ Chào mừng trong lúc khôi phục (A9). Chưa chắc: máy offline với token hết hạn thì chờ tới khi URLSession báo lỗi (thường tức thì khi không có mạng).
I17. **(ios-dev)** Hộp thoại là sheet giấy (`.medium/.large`), nút mặc định ở trên là nút an toàn (Huỷ/Chờ), nút làm mất dữ liệu là nút giấy bên dưới. Hồ sơ khách khi đăng nhập: có bài → hai bước (`guestConflict` → `guestConfirm`), không bài → một bước; dữ liệu khách chỉ xoá sau khi mã đúng (Quyết định 6). "Đăng ký để giữ hồ sơ này" chuyển sang đăng ký.
I18. **(ios-dev)** Server giả cho UI test: `-SKFakeAccount YES` (chỉ Debug) thay transport bằng `ScienceKids/Debug/FakeAccountServer.swift`, lưu file trong Application Support để qua relaunch; mã `123456`, `000000` hết hạn, `111111` mất mạng; `offline@example.com`, `busy@example.com`; seed `family@example.com` (Lan lớp 2, Bin lớp 1). Release build không có lớp này (đã build Release kiểm).
I19. **(ios-dev)** ui-voice: 4 câu (`who.title.explorer` + `who.hint.explorer`, `who.title.discoverer`, `who.title.scientist`, `gate.child_hint`) phát qua `UIVoiceCatalog.main` khi clip khớp chữ đang hiện, theo `voice_mode` của hồ sơ (EN → VI); không clip thì im, không lỗi; VoiceOver bật thì không tự phát. → dev sinh clip ui-voice cho 4 câu (đọc chữ từ catalog sau đợt 2).

## Câu hỏi còn mở
- Q1 (Duy, không chặn): cách hiểu "hai bé cùng lúc" ở Quyết định 2 và giới hạn 1/2 đúng ý chưa? → `cho-duy.md` mục 21.
- Q2 (ios-dev → dev): `get_home` có đủ cho máy thứ hai không (thẻ sưu tầm suy ra từ `lesson_progress` hay cần lịch sử attempt; XP từng bài)? Trả lời ở Thảo luận trước khi làm B6.
- Q3 (designer) ĐÃ CHỐT 17/12: mục Tài khoản nằm trong khung Góc phụ huynh (màn 17), không ở Cài đặt của bé. Xem Quyết định D1.
- Q4 (content-editor, designer): bé Explorer chưa đọc được tên. Có cần chặn hai hồ sơ trùng avatar không (màn tạo hồ sơ thứ hai chọn sẵn avatar khác và làm mờ avatar đã dùng)? pm nghiêng có.
- Q5 (tester): S7 không chạy đồng thời thật trong một transaction pgTAP. Chạy xen kẽ hai phiên là đủ cho tiêu chí này; muốn thử đồng thời thật thì ghi đề xuất.

## Thảo luận
(Ghi theo dạng `- <tên> → <người cần trả lời>: …`. pm đọc và chốt khi hai bên khác ý.)
- designer → ios-dev, content-editor: xong C. Danh sách artboard ở Quyết định D2, spec bên dưới. → content-editor: các chuỗi nháp trên canvas là chỗ giữ chỗ; cần chữ cho mẩu giấy lỗi của cổng, email, mã (5 trạng thái), hộp thoại (5 biến thể), dải gợi ý khách, câu đọc to Explorer. Q4: có, chặn trùng avatar bằng làm mờ avatar đã dùng (xem spec AddProfile).

### Spec màn (designer, 17/12) cho ios-dev
Chữ trên canvas là bản nháp; chuỗi chính thức theo content-editor. Mọi nút là `Button`/`Link`; icon-only có label. Màu, chữ lấy từ design tokens; không có token mới.

**Chung:** nền điệp, giấy sáng cho thẻ, giấy lõm `#E2D4B4` cho ô nhập và chip đếm. Phụ huynh: vùng chạm >= 48 pt (ô nhập 60, nút chính 56-60), bo 10; thẻ bo 10. Nút chính đỏ son `#A93A27` + lớp dưới `#6E2216` lệch 5 pt, chữ Phudu 21 `#FBF6EA`; nút phụ giấy sáng + bóng; nút khoá (chưa đủ điều kiện) giấy lõm, chữ `#4E4336`, `disabled`. Ô đang nhập: lớp vàng hoè lệch 4 pt phía dưới (không viền). Lỗi và báo sai: mẩu giấy gấp góc phải trên 20 pt (`role=alert`), trượt lên 440 ms, không dấu X đỏ, không rung. Link chữ đỏ son gạch chân, cao >= 48. Thẻ trên cùng: nút Quay lại 48x48 trái, chip "Dành cho bố mẹ" (khoá + chữ) phải.
**Cổng (Account-Gate):** biểu tượng khoá vàng hoè 96, câu đố Phudu 44, ô số `numberPad`. Dòng mục đích (đăng ký / đăng nhập / thêm hồ sơ / đăng xuất). Sai: mẩu giấy "Chưa đúng, thử lại nhé" và sinh câu mới.
**Email:** ô email `emailAddress`, `autocapitalization none`. Khi đăng ký có thẻ "Minh · 3 bài đã học, hồ sơ và tiến độ được giữ nguyên" (avatar 48). Câu về email (mục D) đặt dưới ô, đánh dấu `[CẦN DUY DUYỆT pháp lý]`. Nút "Gửi mã 6 số" khoá khi email rỗng; "Đang gửi…" khoá. Trạng thái: exists (đăng ký, mời Đăng nhập), missing (đăng nhập, mời Đăng ký), offline (giữ email đã nhập, thông báo cần mạng).
**Mã 6 số (Account-Code):** 6 ô 52 x 64 (co tới tối đa), khe 8, số Phudu 30; một `TextField` ẩn `oneTimeCode` (autofill từ email), 6 ô chỉ là hiển thị, VoiceOver đọc "Mã 6 số, đã nhập 2". Ô hiện tại có lớp vàng hoè. Trạng thái: enter (đếm ngược "Gửi lại mã sau 0:42", Xác nhận khoá), wrong (mẩu giấy, giữ 6 số, Xác nhận bật), expired (xoá ô, "Gửi mã mới" thành link đỏ son bật), toomany (ô khoá, "Thử lại sau 15 phút"), offline (giữ mã, nút "Thử lại"). Gửi lại khoá 60 s, đếm ngược `aria-live=polite` chỉ báo mỗi 10 s.
**Ai đang học? (Account-Who):** bố cục theo nhóm tuổi của hồ sơ trên máy; nếu có hồ sơ Explorer thì dùng bố cục Explorer cho cả màn (bé chưa đọc được chữ). Explorer: thẻ 2 cột bo 22, avatar 128, tên Phudu 32, không chữ phụ, chạm cả thẻ >= 198 cao; loa 72 vàng hoè cạnh bạn đồng hành phát câu ui-voice (tự phát một lần khi vào màn, theo SK-113 khi tắt tiếng). Discoverer: thẻ bo 10, avatar 100, tên Phudu 26, nhóm + chip chuỗi ngày, cao >= 150 (>= 56 pt chạm). Hai bé phân biệt không chỉ bằng màu: mỗi avatar là một con vật khác nhau (nhím, gà con, cáo, cá voi) cộng vành màu khác nhau, và có tên. Ô Thêm: giấy lõm, dấu cộng, nhãn "Thêm hồ sơ/Thêm bé"; khách (1/1) thêm tag vàng hoè "Cần tài khoản" và dải gợi ý "Đăng ký" (nút đỏ son 48); tài khoản 1/2: ô Thêm không tag; tài khoản 2/2: không ô Thêm, dòng "Đã đủ 2 hồ sơ". Chip đếm "1/1", "1/2", "2/2" lấy `limit` từ server. Ô Thêm và "Góc phụ huynh" đều qua cổng. iPad: cột 600 canh giữa, thẻ cố định 210 rộng, số cột = số thẻ (tối đa 3-4 khi `limit` tăng), khe 24; vùng chạm không co.
**Thêm hồ sơ thứ hai (Account-AddProfile):** chọn avatar 4 ô (88 cao); avatar đã dùng mờ 38 %, chữ "Đã dùng", không chạm được, avatar mặc định là ô đầu tiên chưa dùng; đã chọn: lớp vàng hoè + triện đỏ son góc trên phải. Nhóm tuổi 3 nút 56 cao. Offline: mẩu giấy + nút "Thử lại"; `profile_limit`: mẩu giấy + "Về danh sách"; đang gửi: nút khoá "Đang thêm…". Bước ngôn ngữ dùng lại màn onboarding.
**Góc phụ huynh, Tài khoản (Account-Parent):** khách: thẻ "Chế độ khách" + nút chính "Đăng ký tài khoản" + nút phụ "Đã có tài khoản? Đăng nhập", thẻ hồ sơ 1/1. Đã đăng nhập: thẻ email (email 18 bold, `lineBreak anywhere`) + tag gỉ đồng "Miễn phí", thẻ "Hồ sơ của các con" chip n/limit, hàng hồ sơ (avatar 52 + tên Phudu 20 + nhóm/ngôn ngữ), 1/2: nút "Thêm hồ sơ" 52 cao; 2/2: dòng "Đã đủ 2 hồ sơ". "Đăng xuất" nút giấy lõm đáy màn. iPad: cột 700, hai cột (Tài khoản | Hồ sơ), khe 18.
**Hộp thoại (Account-Dialogs):** tấm giấy trượt lên đáy (bo 10 trên), nền tối 50 %; trên iPad là thẻ giữa rộng 520. `accessibilityAddTraits(.isModal)`. Nút mặc định (đỏ son, đứng trên) luôn là Huỷ/Chờ; việc mất dữ liệu là nút phụ giấy sáng phía dưới. Biến thể: signout; signoutPending ("Còn n bài chưa gửi": Chờ có mạng / Vẫn đăng xuất); guestConflict (thẻ hồ sơ khách + số bài, Huỷ / Vẫn đăng nhập / link "Đăng ký hồ sơ này thành tài khoản"); guestConfirm (xác nhận lần hai, Huỷ / "Xoá khỏi máy và đăng nhập"); guestEmpty (hồ sơ chưa học, một lần hỏi, Huỷ / Đăng nhập).
**Chào mừng:** link "Đã có tài khoản? Đăng nhập" dưới nút Tiếp, cao 48, "Đăng nhập" đỏ son gạch chân.
**Motion:** mỗi màn giấy đặt xuống theo thứ tự đọc (e-lay, tối đa ~0,5 s), mẩu giấy lỗi và tấm hộp thoại rise, triện stamp khi chọn avatar. Không chuyển động lặp. Tắt hết khi giảm chuyển động.
- dev → ios-dev (trả lời Q2): `get_home(p_child_id)` đủ để máy thứ hai dựng: `lessons[]` (mỗi bài: `stars`, `best_score`, `attempts_count`, `first_pass_at`, `mastered_at`, `last_completed_at`) cho sao từng bài, dấu đã học (stars >= 1 hoặc `first_pass_at` khác null), huy hiệu/thẻ nếu app suy ra từ bài đã qua/thành thạo; `streak` (`studied_days`, `chain_start`, `rest_days`, `studied_today`); `total_xp`, `total_stars`, `last_lesson_id`, `minutes_today`, `child` (ngôn ngữ, giọng). Server KHÔNG có: XP từng bài (chỉ tổng), thẻ sưu tầm, từ vựng đã nhớ, câu Khởi động, thí nghiệm đã lưu, huy hiệu mạch: những thứ này chỉ suy ra từ `lessons[]` hoặc chỉ ở trên máy; ghi đúng như vậy ở bảng của ios-dev. Cần thêm trường (ví dụ XP từng bài, danh sách ngày đã học) thì ghi `→ dev`, sẽ thêm khoá vào `get_home` (chỉ thêm, bản cũ bỏ qua).
- ios-dev → dev: cảm ơn trả lời Q2; đợt này không cần thêm khoá vào `get_home` (bảng I10). App chưa giải mã `child` trong `get_home`, ngôn ngữ/giọng lấy từ `list_child_profiles`.
- ios-dev → pm, tester: đợt 1 app (B1, B2, B7, B9, B11 + phần logic của B6, B8, B10) xong, chưa có màn. Quyết định I1–I10. Test: `swift test` (macOS) 226/226 xanh, gồm 21 test mới (`AccountTests`, `ProfileLibraryTests`); app test mới `AccountAppTests` (9 test, A2/A3/A6/A7/A9/A10/A11/A12/A13/A14/A15/A16/A18/A19) và các test sửa (`OnboardingTests`, `SyncAppTests`, `JourneyProgressAppTests`, `InfoPlistTests`) mới build-for-testing qua, CHƯA chạy trên simulator (để dành lượt iPhone 16 của tester cuối ticket). Đợt 2: màn cổng, email, mã, "Ai đang học?", Thêm hồ sơ, Góc phụ huynh, hộp thoại, lối Đăng nhập ở Chào mừng; transport giả cho UI test (cờ DEBUG, mã cố định); README thử email thật (T3).
- ios-dev → dev: sinh clip ui-voice cho `who.title.explorer`, `who.hint.explorer`, `who.title.discoverer`, `who.title.scientist`, `gate.child_hint` (I19); catalog đã có chữ EN/VI. App đã nối chỗ phát, chưa có clip thì im.
- ios-dev → content-editor: rà 22 khoá thêm và 3 câu chỉnh ở I11.
- content-editor → ios-dev (17/12, rà I11: 22 khoá thêm + 3 câu chỉnh; bảng đã cập nhật ở `content/ui/SK-182-account-strings.md` mục 9). 19 khoá giữ nguyên, 3 khoá phải sửa catalog, 1 khoá cần Duy:
  1. `auth.newdevice.note`: EN "Lessons your child finished will appear. Saved words stay on the old device." / VI "Các bài bé đã học sẽ hiện ra. Từ vựng đã nhớ vẫn ở trên máy cũ." (bản "may not appear" mơ hồ; theo I10 chắc chắn không sang). Bỏ chú "[CẦN KIỂM]" ở comment.
  2. `account.signout.body`: EN "Profiles and finished lessons will be removed from this device. They stay in your account. Saved words and unfinished lessons will be lost. You can sign in again any time." / VI "Các hồ sơ và bài đã học xong sẽ được gỡ khỏi máy này. Chúng vẫn còn trong tài khoản. Từ vựng đã nhớ và bài đang học dở sẽ mất. Bố mẹ đăng nhập lại lúc nào cũng được." (câu cũ ngầm hứa giữ hết, sai theo I10).
  3. `auth.code.boxes_a11y %lld`: EN "6-digit code, %lld digits entered" / VI "Mã sáu số, đã nhập %lld số".
  4. `auth.guest.card %@ %lld`: EN thành plural, `one` "%1$@ · %2$lld lesson done", `other` "%1$@ · %2$lld lessons done"; VI giữ "%1$@ · %2$lld bài đã học".
  5. `account.free` ("Free"/"Miễn phí"): giữ nhưng là lời hứa về giá, → pm ghi vào `docs/cho-duy.md` để Duy xác nhận trước khi phát hành.
  Hai câu VI `who.title.*` đã chỉnh: duyệt.
- ios-dev → designer: Trang chủ chưa có lối Góc phụ huynh riêng (đi qua avatar → "Ai đang học?" → link cuối màn, I13); cần nút trên Trang chủ thì vẽ.
- ios-dev → tester: đợt 2 xong các màn. Lượt iPhone 16 duy nhất (tắt tiếng SK-113 có sẵn trong `SKApp.make()`): `-only-testing:ScienceKidsUITests/AccountUITests` (3 test, cờ `-SKFakeAccount YES -SKResetProfile YES -SKReduceMotion YES` tự đặt), `-only-testing:ScienceKidsTests/AccountAppTests`, `ScienceKidsTests/AccountScreensTests` (6 test mới), cùng các test đợt 1 đã sửa (`OnboardingTests`, `SyncAppTests`, `JourneyProgressAppTests`, `InfoPlistTests`) và `OnboardingUITests` (đổi Chào mừng/ProfileSetup; chạy với `-SKSyncOff` nên không thấy UI tài khoản). Build-for-testing và build Release đều qua; `swift test` 226/226.

## Kết quả tester (17/12/2026, vòng 1)

**PASS có điều kiện (không có lỗi chặn).**
- pgTAP staging (`node scripts/db-apply.mjs --test`): 15 file, 408 assertion, 407 pass, 0 fail, 1 skip có sẵn; `profile_limits.test.sql` 44/44; 3 delta applied, 0 pending.
- `SKKIT_PORTABLE=1 swift test`: 226/226.
- Một lượt `xcodebuild test` iPhone 16 (iOS 18.3, tắt tiếng): AccountUITests (3), AccountAppTests, AccountScreensTests, OnboardingTests, SyncAppTests, JourneyProgressAppTests, InfoPlistTests, OnboardingUITests, LessonUITests: 57 pass, 3 skip (Reduce Motion hệ thống tắt; 2 test cần SK_SCREENSHOT_DIR), 1 fail. Fail do test, không do app: `AccountAppTests.signInToAnotherAccountReplacesTheGuest` (dòng 415) so `model.profile == minh` mà `createdAt` khác (server giả cố định, `minh` tạo bằng `Date()`). Tester sửa test thành so `id` và `displayName`; chạy lại đúng `AccountAppTests` một lần: TEST SUCCEEDED. Selector AccountUITests không phải sửa.
- SyncUITests không chạy (không có trong danh sách lượt); chưa chụp màn so canvas.

Tick (đạt bằng pgTAP/test chạy): S1–S10, A1–A19 (qua AccountAppTests, AccountUITests, test unit tương ứng), T1 (trừ SyncUITests), T2 (review diff: không secret, log không có email, không SDK mới, PrivacyInfo có EmailAddress), T3 (README có mục). D1–D3: chỉ kiểm chuỗi (đủ en/vi, không chữ Premium); canvas, vùng chạm 72/56/48 và clip ui-voice phát được chưa kiểm bằng mắt, để pm/designer đối chiếu.

Góp ý không chặn:
- → ios-dev: `ProfileLibrary.init(from:)` (Profiles/ProfileLibrary.swift) coi `profiles.json` thiếu khoá `profiles` là thư viện rỗng, im lặng; nên ném lỗi để đi đường quarantine, tránh hiện Chào mừng mà mất hồ sơ. *(pm 17/12: làm ở SK-183 mục B7, tiêu chí K1.)*
- Số 3 skip và 1 test lỗi-do-test ở trên đã xử lý.

Chờ Duy: gửi email thật và hai máy thật (cho-duy mục 21), lượt iPad (mục 17), duyệt pháp lý câu `auth.email.privacy`, xác nhận chữ "Miễn phí" (`account.free`).
