# SK-185 · Báo cáo cho phụ huynh: thời gian dùng app và những gì con đã học, theo từng hồ sơ

Trạng thái: todo (mở khi SK-183 đã commit; SK-183 đang sửa `ParentCornerScreen.swift` và các màn Account) · Ngày: 2026-12-17 · Phụ trách: dev (server, `content-cli`), ios-dev (app); designer, content-editor · Tester: tester
Nguồn: Duy 17/12/2026 ("phụ huynh xem báo cáo screen time của từng sub account và những gì con học được… chỉ dành cho subscriber"; chốt cùng ngày: làm cổng, tạm mở cho mọi tài khoản; "login as phụ huynh" chỉ là mục Báo cáo trong Góc phụ huynh). `prd.md` mục 3 (persona phụ huynh), 5 (Góc phụ huynh), 6, 10 (chỉ số "Phụ huynh mở báo cáo tuần ≥ 50%"); `technical-plan.md` B5.3, B5.5, B6, B7.6, B7.7, B11, B12, B13 (sửa 17/12 theo ticket này); `syllabus-progression.md` mục 7 (DOK, phân bổ theo nhóm), mục 4 (6 mạch); [SK-088](SK-088-premium-lock-and-iap.md) (Premium, chờ Duy); [SK-182](SK-182-parent-account-two-profiles.md) (tài khoản, Góc phụ huynh, bảng I10 dữ liệu chỉ trên máy); [SK-183](SK-183-account-deletion-merge-guest-apple.md) (xoá, gộp, `account_not_found`). Canvas: Discoverer màn 17 `Discoverer-Parent.dc.html` (tab "Báo cáo tuần": 4 ô số, cột phút theo ngày, "Bé đang học", "Nên ôn"), `iPad-Parent-Portrait/Landscape.dc.html`, `Account-Parent.dc.html` + `-iPad`.

## Mục tiêu
Bố mẹ có tài khoản mở Góc phụ huynh trên máy của bé, chọn một hồ sơ, và xem trong 7 hoặc 30 ngày qua bé dùng app bao nhiêu phút (cộng mọi máy), học bài nào, được mấy sao, gặp từ mới nào, còn nhầm ý nào, để biết con học gì và nên ôn gì cùng con. Server kiểm quyền theo cờ, nên khi bật gói trả phí chỉ đổi cờ, không ra bản app.

## Hiện trạng (pm kiểm 17/12)
- **Đã có trên server:** `lesson_attempts` (mỗi lượt: `lesson_id`, `completed_at`, `local_date` theo múi giờ hồ sơ, `score`, `duration_s`, `install_id`); `quiz_answers` (`item_id`, `slot`, `correct` = đúng sau cùng, `points` = đúng ngay lần đầu, `tries`, `hint_used`); `lesson_progress` (sao, điểm cao nhất, `first_pass_at`, `last_completed_at`); `activity_days` (`minutes` = tổng `duration_s` các lượt làm bài, mỗi lượt tối đa 60 phút; `lessons_completed`); `get_home` đã có chuỗi ngày (`compute_streak`) và `minutes_today`. Hồ sơ có `timezone`.
- **Chưa có:** thời gian app mở trên màn hình (chỉ có thời gian trong bài, tính bằng đồng hồ tường nên gồm cả lúc app nằm nền); bảng quyền Premium (`billing_entitlements` thuộc SK-088, đang chờ Duy); `get_parent_report` (chỉ là một dòng trong B5.5); `log_events`/`analytics_events`.
- **Server không có danh mục bài** (B8.0): tên bài, chủ đề, mạch, mục tiêu "I can…", từ vựng, DOK và misconception của từng câu chỉ có trong gói nội dung trên máy. Gói tải theo chủ đề (SK-121): máy của bé A có thể chưa tải chủ đề bé B đã học ở máy khác. `content/syllabus.json` (có trong bundle) có `lesson_id`, tên bài, chủ đề, `strand`, nhưng không có mục tiêu, từ vựng hay câu quiz.
- **Từ vựng "đã nhớ"** chỉ có trên máy (SK-182 I10), không sang máy khác.
- **App:** Góc phụ huynh (`ParentCornerScreen`, sau cổng phụ huynh) hiện chỉ có mục Tài khoản và hồ sơ; SK-183 đang sửa. Canvas màn 17 có sẵn tab "Báo cáo tuần" làm hướng.

## Phạm vi

### A. Server (dev)
Một delta `database/supabase/migrations/YYYYMMDDHHMMSS_parent_report_usage.sql` (giờ VN) + sửa schema khai báo (file mới, ví dụ `70_parent_report.sql`); apply staging bằng `scripts/db-apply.mjs`; pgTAP trên staging. RPC mới theo quy ước B5.1: `jsonb {success, error_code, error, data}`, `SECURITY DEFINER`, `SET search_path = ''`, REVOKE từ `PUBLIC, anon, authenticated` rồi GRANT `authenticated, service_role`; mã lỗi chung `not_authenticated` → `account_not_found` như SK-183.

1. **Cờ cổng `app_config.parent_report_gate`:** giá trị jsonb chuỗi `"open"` hoặc `"premium"`. Delta chèn `"open"`. Thiếu khoá hoặc giá trị lạ → coi là `"premium"` (đóng). Hàm nội bộ `public.parent_report_gate()` trả `open`/`premium`.
2. **`public.has_premium(p_user_id uuid)`** (nội bộ): tạm trả `false` vì chưa có `billing_entitlements`; comment ghi rõ SK-088 thay thân hàm (đọc `billing_entitlements.status IN ('active','grace')`). Quyền gắn tài khoản phụ huynh, không gắn máy (PRD mục 6).
3. **Bảng `public.usage_days`:** `child_id uuid REFERENCES child_profiles ON DELETE CASCADE`, `local_date date`, `install_id uuid`, `seconds_total integer` (0–86400), `seconds_lesson integer` (0–`seconds_total`), `updated_at`; PK `(child_id, local_date, install_id)`. Không lưu phiên, giờ bắt đầu hay giờ kết thúc. RLS bật, policy SELECT chủ hồ sơ (như `activity_days`), GRANT SELECT cho `authenticated`, ghi chỉ qua RPC; `service_role` đủ quyền.
4. **`submit_usage(p_usage jsonb)`:** mảng 1..62 phần tử `{child_id, local_date "YYYY-MM-DD", install_id, seconds_total, seconds_lesson}`; mỗi phần tử là **tổng cộng dồn** của máy đó (theo `install_id`) cho hồ sơ đó trong ngày đó.
   - Thứ tự kiểm: `not_authenticated` → `account_not_found` → `invalid_input` (không phải mảng, rỗng, quá 62) → `needs_account` (khách).
   - Từng phần tử: hồ sơ không thuộc tài khoản → `rejected` + `child_not_found`; sai kiểu, giây ngoài 0..86400, `seconds_lesson > seconds_total` → `rejected` + `invalid_item`; `local_date` ngoài [hôm nay − 35, hôm nay + 1] theo múi giờ hồ sơ → `rejected` + `date_out_of_range`. Phần tử lỗi không làm hỏng phần tử khác.
   - Ghi: upsert, mỗi cột lấy `GREATEST(cũ, mới)` → gửi lại, gửi trùng, gửi giá trị cũ hơn đều không cộng trùng. Trạng thái `stored` (dòng mới hoặc tăng) · `unchanged` · `rejected`.
   - Hồ sơ đã ẩn vẫn nhận (như `submit_attempts`, SK-183 Quyết định 12).
   - Dọn: mỗi lần ghi, xoá dòng `usage_days` của các hồ sơ vừa ghi có `local_date` < hôm nay − 90.
   - Không kiểm cờ cổng (Quyết định 6).
   - `data = {results: [{index, status, error_code?}]}`; `success = false` chỉ khi cả lời gọi không dùng được.
5. **`get_parent_report(p_child_id uuid, p_range text)`**, `p_range` ∈ `'7d'`, `'30d'`.
   - Thứ tự kiểm: `not_authenticated` → `account_not_found` → `invalid_input` (id null, `p_range` lạ) → `needs_account` (khách) → `premium_required` (cờ `premium` và `has_premium` = false) → `child_not_found` (không phải hồ sơ của tài khoản; hồ sơ đã ẩn của chính tài khoản vẫn đọc được) → `rules_missing`.
   - Kỳ: `to` = hôm nay theo múi giờ hồ sơ, `from` = `to` − 6 (hoặc − 29); kỳ trước cùng độ dài liền trước.
   - `data`:
     - `gate`: `open` | `premium`; `child`: `child_profile_json`; `range`, `today`, `from`, `to`.
     - `days`: đủ mỗi ngày từ `from` tới `to` (ngày trống điền 0), tăng dần: `{date, screen_minutes, lesson_minutes, lesson_attempts}`. `screen_minutes` = trần(tổng `seconds_total` mọi máy / 60), tối đa 1440; `lesson_minutes` = trần(tổng `seconds_lesson` / 60), không vượt `screen_minutes`; `lesson_attempts` = `activity_days.lessons_completed`.
     - `totals`: `{screen_minutes, lesson_minutes, lesson_attempts, distinct_lessons, active_days, quiz_answers, quiz_first_try_correct}` (`active_days` = ngày có ≥ 1 bài xong; hai số quiz chỉ tính `slot = 'quiz'` của lượt xong trong kỳ).
     - `previous`: `{from, to, screen_minutes, lesson_attempts, distinct_lessons, active_days, quiz_answers, quiz_first_try_correct}`.
     - `streak`: như `get_home` (`compute_streak` + `studied_today`).
     - `lessons`: mỗi bài có ≥ 1 lượt xong trong kỳ: `{lesson_id, stars, best_score, attempts_in_range, last_completed_at, first_completed_in_range}` (`first_completed_in_range` = lượt xong đầu tiên từ trước tới nay nằm trong kỳ), sắp `last_completed_at` giảm dần, tối đa 100.
     - `items`: câu quiz (`slot = 'quiz'`) của lượt xong trong kỳ: `{item_id, lesson_id, answered, first_try_correct, last_points, last_answered_at}`, tối đa 400.
     - `usage_since`: ngày sớm nhất có dòng `usage_days` của hồ sơ (null nếu chưa có), để app nói "chưa có số phút trước ngày …".
   - `STABLE`, chỉ đọc; không ghi gì khi xem báo cáo.
6. **Kèm theo:** `delete_my_account`, `delete_child_profile` xoá `usage_days` theo cascade (đã có qua khoá ngoại; thêm vào pgTAP đếm dòng của SK-183). `merge_guest` không cần đổi (khách không có dòng `usage_days`, vì `submit_usage` từ chối khách).
7. **Chỉ mục báo cáo cho app (`content-cli`):** `build` sinh thêm `report-index.json` vào bundle cạnh `syllabus.json`, cho mọi bài đã soạn, kể cả chủ đề không đóng sẵn: `lesson_id → {topic, objective {en, vi}, vocab [{en, vi}], items {item_id → {dok, prompt {en, vi}, misconception {wrong {en, vi}, right {en, vi}} | null}}}`. Dev đo cỡ file (mục tiêu ≤ 1 MB) và thêm `validate`/`check-pack` cho file này. App dùng file này để hiện báo cáo của bài thuộc chủ đề chưa tải.

### B. App iOS (ios-dev)
1. **Đếm thời gian (`UsageTracker`, SKKit):**
   - Đếm giây app ở foreground (scene active) khi có một hồ sơ đang dùng. Không đếm: cổng phụ huynh, Góc phụ huynh, các màn Account, onboarding, "Ai đang học?".
   - `seconds_lesson`: phần thời gian đó khi đang trong LessonPlayer (Khởi động tới Thưởng).
   - Không chạm 5 phút liền → dừng đếm, chỉ tính tới lần chạm cuối + 1 phút; chạm lại thì đếm tiếp.
   - Ngày tính theo `timezone` của hồ sơ (không theo múi giờ máy); qua nửa đêm thì tách sang ngày mới.
   - Lưu tổng cộng dồn theo `(childId, local_date)` của máy này trong Application Support (cùng chỗ dữ liệu tài khoản SK-182), giữ 35 ngày. Đồng hồ tiêm được để test.
2. **Gửi (`Sync`):** khi có tài khoản (không phải khách): gửi `submit_usage` lúc app vào nền, sau mỗi lần gửi `submit_attempts`, lúc mở app và ngay trước khi mở báo cáo; gửi các ngày có giá trị lớn hơn lần server đã nhận. Mất mạng → giữ, gửi lần sau (gửi lại an toàn nhờ `GREATEST`). Khách: chỉ đếm trên máy, không gửi; đăng ký xong (cùng `user_id`) thì gửi các ngày còn giữ. Đăng xuất, xoá tài khoản, `account_not_found`: file đếm bị xoá cùng dữ liệu tài khoản (đường I7 của SK-182). Gộp `into`: bỏ file đếm của hồ sơ khách; `new`: giữ (cùng `childId`).
3. **Mục Báo cáo trong Góc phụ huynh** (sau cổng phụ huynh; vị trí lối vào theo canvas):
   - Khách: thẻ mời "đăng ký tài khoản miễn phí để xem báo cáo" → luồng đăng ký SK-182; không gọi RPC.
   - Tài khoản: danh sách hồ sơ đang hoạt động (avatar, tên, nhóm tuổi; không đặt số liệu của các bé cạnh nhau) → báo cáo một hồ sơ. Từ lúc qua cổng tới báo cáo một hồ sơ ≤ 2 chạm.
   - Trước khi gọi `get_parent_report`: gửi hàng đợi attempt và usage của máy này (chờ tối đa 3 giây, lỗi thì vẫn mở báo cáo).
4. **Màn báo cáo một hồ sơ** (chữ theo content-editor, bố cục theo designer):
   - Chọn kỳ 7 ngày / 30 ngày.
   - Tổng quan: thời gian dùng app (tổng, trung bình mỗi ngày), trong đó học bài, số bài khác nhau, số ngày học, chuỗi ngày.
   - Biểu đồ cột phút theo ngày (7 hoặc 30 cột), VoiceOver đọc một câu tóm tắt; ngày trước `usage_since` hiện khác ngày 0 phút.
   - So với kỳ trước: lời trung tính (nhiều hơn / ít hơn / bằng), không khen chê.
   - Bài đã học: tên bài, chủ đề, sao, mục tiêu "Con đã có thể…" (từ `objective`).
   - Chủ đề và mạch kỳ này (nhóm bài theo chủ đề, nhãn mạch dễ hiểu).
   - Từ mới đã gặp: từ vựng của các bài `first_completed_in_range` (EN – VI).
   - "Nên ôn cùng con": tối đa 3 ý từ `items` có `last_points = 0`, ưu tiên câu có misconception (hiện "ý con còn nhầm → ý đúng"), không có thì hiện câu hỏi.
   - "Cách con trả lời": tỉ lệ đúng ngay lần đầu theo ba loại câu (nhớ / hiểu / suy luận, ánh xạ DOK 1 / 2 / 3 từ `report-index`); loại không có câu thì ẩn (Explorer không có DOK 3). Không hiện chữ "DOK".
   - Bài thuộc chủ đề chưa tải trên máy: lấy chữ từ `report-index.json`; bài không có trong index (gói cũ) thì chỉ hiện tên từ `syllabus.json`.
   - Trạng thái: đang tải, mất mạng (Thử lại), chưa có dữ liệu trong kỳ, `premium_required` (màn khoá, không giá, không nút mua cho tới SK-088), `account_not_found` (đường SK-183 B4), lỗi chung.
   - Không lưu báo cáo xuống đĩa.
5. **iPad:** danh sách hồ sơ và báo cáo cạnh nhau (B7.10 "Báo cáo và Hồ sơ hiện cạnh nhau"), theo canvas và `LayoutMetrics`.
6. **`FakeAccountServer`:** `submit_usage` (GREATEST), `get_parent_report` từ dữ liệu seed; seed `family@example.com` (Lan: 7 ngày có số; Bin: chưa có dữ liệu); cờ Debug `-SKFakeReportGate premium` giả lập cổng đóng; dùng lại cờ mất mạng đã có. Release không có lớp này.
7. **Test:** unit SKKit cho `UsageTracker` (đồng hồ giả) và gửi/hàng đợi usage; unit cho phần ráp báo cáo (ánh xạ DOK, chọn "Nên ôn", bài thiếu trong index); UI test mới `ParentReportUITests` bằng FakeAccountServer.

### C. Thiết kế (designer)
Style E, iPhone 390×844 và iPad (dọc 820×1180; ngang nếu cần); tiếp hàng `Account-*` trên canvas. Lấy tab "Báo cáo tuần" của màn 17 làm gốc (4 ô số, cột phút, "Bé đang học", "Nên ôn"), đổi cho kỳ 7/30 ngày cuộn được.
- **Account-Parent (sửa, iPhone + iPad):** lối vào mục Báo cáo (khách và tài khoản). Chỉ sửa sau khi SK-183 đã commit artboard này.
- **Account-Report** (tweak `state`): `guest` (thẻ mời đăng ký), `list` (2 hồ sơ, không số liệu cạnh nhau), `report7`, `report30` (30 cột vừa 390 pt), `empty` (hồ sơ chưa học trong kỳ), `noUsageYet` (có bài nhưng chưa có số phút), `offline`, `locked` (`premium_required`), `loading`. Bản iPad: danh sách | báo cáo.
- Biểu đồ: cột màu chàm như màn 17, nhãn ngày; ngày "chưa có số liệu" khác ngày 0 phút; giảm chuyển động tắt `e-grow`.
- Ghi danh sách artboard và spec (vùng chạm ≥ 44 pt, chữ số cỡ nào, cách hiện ba loại câu, chiều cao màn dài nhất) vào "Quyết định đã ghi".

### D. Chữ (content-editor)
File `content/ui/SK-185-parent-report-strings.md` (khoá theo `Localizable.xcstrings`, EN + VI, lời cho phụ huynh: rõ, ngắn, không doạ, không khen chê, không so sánh các con):
- `report.*`: tên mục, thẻ mời khách, danh sách hồ sơ, chọn kỳ, tổng quan (phút, trung bình, trong đó học bài, số bài, số ngày, chuỗi; plural EN), biểu đồ (tiêu đề, câu VoiceOver tóm tắt có tham số), so với kỳ trước (ba câu trung tính), bài đã học ("Con đã có thể…"), chủ đề và mạch, từ mới, "Nên ôn cùng con" (khung "ý con còn nhầm → ý đúng" và khung chỉ có câu hỏi), "Cách con trả lời" (tên dễ hiểu cho DOK 1, 2, 3 kèm một dòng giải thích), các trạng thái (rỗng, chưa có số phút, mất mạng, lỗi, khoá).
- Tên dễ hiểu cho 6 mạch (nếu app chưa có nhãn cho phụ huynh).
- Một câu giải thích "thời gian dùng app" đếm gì (app mở trên màn hình khi bé đang dùng, cộng mọi máy, không tính lúc bố mẹ ở Góc phụ huynh) → `[CẦN DUY DUYỆT pháp lý]` cùng `cho-duy.md` 22a.
- Câu màn khoá `premium_required` → `[CẦN DUY DUYỆT giá]` (chưa hiện khi cổng mở).
- Rà nguồn chữ của `report-index`: mọi bài có `objective` EN + VI; câu có misconception có đủ "ý sai" và "ý đúng" để hiện cho phụ huynh không, nếu thiếu thì báo dev nên lấy từ trường nào (Thảo luận).
- Không có câu đọc to (màn phụ huynh), không sinh clip.

## Ngoài phạm vi
- Chế độ riêng cho máy của bố mẹ, đăng nhập "vai phụ huynh" tách khỏi máy của bé (Duy 17/12: không làm).
- Báo cáo tuần qua email (cần SMTP, `cho-duy.md` 21b, và gửi dữ liệu trẻ ra dịch vụ ngoài) → hỏi Duy ở `cho-duy.md` 22c, làm sau.
- Giới hạn phút mỗi ngày và màn "nghỉ thôi"; PIN Góc phụ huynh (PRD mục 6 câu mở). Ticket này chỉ tạo dữ liệu `usage_days` mà giới hạn phút dùng được về sau.
- Mua Premium, màn chọn gói, `billing_entitlements` thật, pgTAP nhánh "có Premium → xem được" → SK-088.
- Đo chỉ số "phụ huynh mở báo cáo ≥ 50%" (cần `log_events`, chưa có) → làm khi có analytics first-party (B13).
- Báo cáo trên web (B18 #7, #12), xuất PDF, chia sẻ báo cáo.
- Báo cáo khách xem được; báo cáo của hồ sơ đã ẩn trong UI (RPC cho phép, UI chỉ liệt kê hồ sơ đang hoạt động).
- Lượt iPad trên simulator (chờ `cho-duy.md` 17); iPad theo canvas và `LayoutMetrics`.
- Production: chạy delta, đổi cờ `parent_report_gate` → Duy (`cho-duy.md` 22d).

## Tiêu chí nghiệm thu

### Server (S), pgTAP trên staging
- [ ] S1. Cờ mở: `app_config.parent_report_gate = "open"`; tài khoản A (email), hồ sơ Lan múi giờ `Asia/Ho_Chi_Minh`, fixture 3 ngày trong 7 ngày gần nhất có attempt + `quiz_answers` + `usage_days` (hai `install_id` một ngày) và 1 ngày cách 8 ngày → `get_parent_report(Lan, '7d')` → `success`; `days` có đúng 7 phần tử từ `today − 6` tới `today`; `screen_minutes` của ngày hai máy = trần(tổng giây hai máy / 60); ngày cách 8 ngày không có trong `days`, nằm trong `previous`; `totals`, `lessons` (`first_completed_in_range` đúng cho bài đã học trước kỳ và bài học lần đầu trong kỳ), `items` (`first_try_correct` theo `points`) khớp số tay ghi trong test. `'30d'` → 30 phần tử.
- [ ] S2. Cờ đóng: đặt `"premium"` → A gọi → `premium_required`, không có `data` báo cáo; xoá khoá và đặt giá trị lạ (`"abc"`, `1`) → `premium_required`; đặt lại `"open"` → `success`. (`has_premium` hiện luôn `false`; nhánh có Premium kiểm ở SK-088.)
- [ ] S3. Quyền: khách gọi `get_parent_report` và `submit_usage` → `needs_account`; `anon` gọi hai RPC → bị từ chối; tài khoản B gọi `get_parent_report` với hồ sơ của A → `child_not_found`; A gọi với hồ sơ đã ẩn của mình → `success`; `p_child_id` null hoặc `p_range = '14d'`/null → `invalid_input`. Sau khi xoá tài khoản, JWT cũ gọi hai RPC → `account_not_found`.
- [ ] S4. Idempotent `submit_usage`: gửi `{Lan, hôm nay, I1, 600, 300}` hai lần → lần hai `unchanged`, dòng vẫn 600/300; gửi `{…, 500, 200}` → `unchanged`, giữ 600/300; gửi `{…, 900, 300}` → `stored`, 900/300; thêm `I2` 300 giây → báo cáo hôm nay `screen_minutes` = 20.
- [ ] S5. Kiểm từng phần tử: một lô gồm phần tử hợp lệ + hồ sơ của B + `seconds_lesson > seconds_total` + `local_date` = hôm nay + 2 + hôm nay − 36 + giây 90000 → phần tử hợp lệ `stored`, các phần tử kia `rejected` với `child_not_found`, `invalid_item`, `date_out_of_range`, `date_out_of_range`, `invalid_item`; lô 63 phần tử hoặc mảng rỗng → `invalid_input`, không ghi gì.
- [ ] S6. Múi giờ và trần: hồ sơ múi giờ `America/Los_Angeles` → `today`/`from`/`to` theo múi giờ đó (kiểm bằng `local_date(now(), tz)`); một ngày có tổng giây > 86400 (nhiều máy) → `screen_minutes` = 1440 và `lesson_minutes` ≤ 1440; ở mọi ngày fixture `lesson_minutes` ≤ `screen_minutes`.
- [ ] S7. Dọn: dòng `usage_days` của Lan cách 91 ngày → sau một `submit_usage` của Lan không còn; dòng cách 91 ngày của Bin (không gửi) vẫn còn.
- [ ] S8. RLS, cascade: B không SELECT được `usage_days` của A; `authenticated` không INSERT/UPDATE/DELETE được `usage_days`; `delete_child_profile` (Bin đã ẩn) và `delete_my_account` (A) → 0 dòng `usage_days` của hồ sơ/tài khoản đó (thêm vào test đếm dòng D1, H3 của SK-183).
- [ ] S9. `node scripts/db-apply.mjs --test` trên staging: mọi pgTAP cũ và mới xanh (dán số assertion); delta và schema khai báo khớp; 0 delta pending; `app_config.parent_report_gate` trên staging = `"open"`.

### Chỉ mục báo cáo (C)
- [ ] C1. `content-cli build` sinh `report-index.json` có mọi bài đã soạn (228, đếm bằng lệnh dev ghi ở Quyết định), mỗi bài có `objective` EN + VI, `vocab`, `items` với `dok` 1–3; cỡ file ghi ở Quyết định (mục tiêu ≤ 1 MB); `validate`/`check-pack` bắt file thiếu bài hay sai cấu trúc (test fixture); `npm test` content-cli xanh. Chạy `build` khi không ai dùng simulator.

### App: đếm và gửi (U)
- [ ] U1. Unit `UsageTracker` (đồng hồ giả, hồ sơ Lan): 10 phút Trang chủ + 5 phút trong bài → `seconds_total` 900, `seconds_lesson` 300; thêm 3 phút ở Góc phụ huynh → không đổi; để yên 8 phút sau lần chạm cuối → chỉ cộng 60 giây; app vào nền 2 phút → không cộng.
- [ ] U2. Unit: phiên 23:50–00:10 theo múi giờ hồ sơ (khác múi giờ máy) → 600 giây ngày cũ, 600 giây ngày mới.
- [ ] U3. Unit/app test: tài khoản, mất mạng 3 ngày → 3 ngày chờ; có mạng → một lần `submit_usage` mang tổng cộng dồn; lần gửi đầu lỗi rồi gửi lại → server giả (GREATEST) không cộng trùng; ngày đã nhận không gửi lại khi không tăng.
- [ ] U4. Khách: dùng app 10 phút → 0 lời gọi `submit_usage`; đăng ký (cùng `user_id`) → các ngày còn giữ được gửi. Đăng xuất / xoá tài khoản / `account_not_found` → file đếm của tài khoản không còn trong Application Support.

### App: báo cáo (R), FakeAccountServer
- [ ] R1. Khách: Góc phụ huynh › Báo cáo → thẻ mời đăng ký, chạm → luồng đăng ký SK-182; server giả không nhận `get_parent_report`.
- [ ] R2. `family@example.com`: Góc phụ huynh › Báo cáo → danh sách Lan, Bin (không số liệu cạnh nhau) → chạm Lan → báo cáo 7 ngày: tổng phút, trung bình/ngày, trong đó học bài, số bài, số ngày, chuỗi khớp seed; biểu đồ 7 cột; chọn 30 ngày → 30 cột, số đổi theo seed. Từ cổng tới báo cáo ≤ 2 chạm.
- [ ] R3. Báo cáo Lan có: bài đã học kèm sao và "Con đã có thể…"; từ mới của bài học lần đầu trong kỳ; "Nên ôn cùng con" ≤ 3 ý, ý có misconception đứng trước; "Cách con trả lời" có ba loại (Discoverer) không có chữ "DOK". Một bài seed thuộc chủ đề chưa tải trên máy vẫn hiện mục tiêu và từ mới (từ `report-index.json`).
- [ ] R4. Bin (chưa có dữ liệu) → trạng thái rỗng thân thiện; hồ sơ có bài nhưng chưa có số phút → biểu đồ nói rõ "chưa có số phút trước ngày …", không vẽ thành 0.
- [ ] R5. `-SKFakeReportGate premium` → màn khoá, không giá, không nút mua; bỏ cờ → báo cáo hiện lại, không cần ra bản app (cờ đọc từ server mỗi lần mở).
- [ ] R6. Mất mạng khi mở báo cáo → trạng thái mất mạng có Thử lại; có mạng lại, Thử lại → báo cáo. Server giả trả `account_not_found` → đi đường Account-Gone của SK-183.
- [ ] R7. Mở báo cáo → server giả nhận `submit_usage` (và `submit_attempts` nếu còn hàng đợi) trước `get_parent_report`.
- [ ] R8. VoiceOver: biểu đồ đọc một câu tóm tắt; mọi nút ≥ 44 pt; giảm chuyển động tắt hiệu ứng cột.

### Thiết kế, chữ (G)
- [ ] G1. Canvas có `Account-Report` đủ state ở mục C, iPhone + iPad, và lối vào ở `Account-Parent` (+ iPad); style E (màu, chữ từ tokens, không nét viền); mọi state vừa 844 (iPhone) / 1180 (iPad) hoặc cuộn có chủ đích, ghi chiều cao màn dài nhất. Danh sách artboard ở Quyết định.
- [ ] G2. Mọi chuỗi mới có EN và VI trong `Localizable.xcstrings` và trong file của content-editor; câu "thời gian dùng app đếm gì" có `[CẦN DUY DUYỆT pháp lý]`, câu khoá có `[CẦN DUY DUYỆT giá]`; không câu nào so sánh các con hay khen chê theo số phút.

### Chạy và kiểm (T)
- [ ] T1. `SKKIT_PORTABLE=1 swift test` xanh (dán số test).
- [ ] T2. Một lượt `xcodebuild test` iPhone 16 (không Pro), tắt tiếng SK-113: `ParentReportUITests` mới, `AccountUITests`, `AccountManageUITests`, `AccountAppTests`, `SyncUITests`, `OnboardingUITests` xanh.
- [ ] T3. tester review diff: không SDK mới, không log số phút/email ở Release, không lưu giờ bắt đầu/kết thúc phiên ở đâu (app hay server), Release không có `FakeAccountServer`; ghi `PrivacyInfo.xcprivacy` hiện khai gì và đề xuất khai thêm (nếu cần) vào Quyết định để Duy chốt ở `cho-duy.md` 22a (không tự sửa khai báo store).

## Thứ tự làm và phân công
0. Chờ SK-183 commit (cùng file `ParentCornerScreen.swift`, `Account-Parent*.dc.html`, schema `50_rpc.sql`/`60_account_rpc.sql`).
1. **Song song:**
   - dev: A1–A6 + pgTAP → apply staging; ghi hợp đồng cuối vào Quyết định trước khi ios-dev nối transport thật. Rồi A7 `report-index` (`build` chỉ khi ios-dev không build/test).
   - designer: mục C. content-editor: mục D. Hai người hỏi nhau ở Thảo luận.
   - ios-dev: B1, B2, B6 (logic, transport giả), unit test, theo hợp đồng trong ticket.
2. ios-dev làm màn (B3–B5) khi canvas và chữ xong; nối Supabase thật khi dev báo staging xong; đọc `report-index.json` khi dev build xong.
3. tester: pgTAP trên staging, review diff, **một lượt** iPhone 16 tắt tiếng (T2). Lỗi → agent phụ trách, tối đa 3 vòng.
4. pm nghiệm thu, cập nhật `technical-plan.md`/`prd.md` nếu hợp đồng đổi; phiên chính commit một lần `SK-185: …` (không push).

## Phụ thuộc
- SK-183 commit (vùng code chung). SK-182 (tài khoản, Góc phụ huynh) agent xong.
- Không chặn: SK-088 (Premium thật), `cho-duy.md` 22 (quyền riêng tư), 17 (iPad simulator).

## Quyết định đã ghi
1. **(Duy 17/12)** Làm cổng ngay. Server kiểm quyền; trong lúc gói trả phí tạm tắt (từ 9/11/2026, chưa có IAP, SK-088 chờ Apple Developer và `cho-duy.md` 3) mọi tài khoản phụ huynh xem được. Bật/tắt bằng `app_config.parent_report_gate` (`open` | `premium`); bật IAP chỉ đổi cờ, không ra bản app. Khách không có báo cáo, thấy lời mời đăng ký.
2. **(Duy 17/12)** "Login as phụ huynh" là mục Báo cáo trong Góc phụ huynh, trên máy của bé, qua cổng phụ huynh. Không làm chế độ riêng cho máy của bố mẹ. (Bố mẹ có máy riêng thì đăng nhập cùng tài khoản như máy thứ hai của SK-182, chọn một hồ sơ, rồi vào Góc phụ huynh; không có gì thêm.)
3. **(pm)** Screen time = số giây app ở foreground khi có hồ sơ đang dùng, gộp theo ngày (múi giờ hồ sơ), theo từng máy (`install_id`), cộng mọi máy khi báo cáo. Không lưu từng phiên hay giờ cụ thể, ở app cũng như server. Lý do: đủ cho câu hỏi của bố mẹ ("hôm nay con dùng bao lâu") với dữ liệu trẻ ít nhất; giờ cụ thể cho biết thói quen sinh hoạt của trẻ, không cần cho báo cáo.
4. **(pm)** Không tính lúc ở cổng/Góc phụ huynh, các màn Account, onboarding, "Ai đang học?"; không chạm 5 phút thì chỉ tính tới lần chạm cuối + 1 phút. Lý do: đó là thời gian của bố mẹ hoặc máy để quên, không phải thời gian của bé; clip trong bài ngắn (giọng đầu ≤ 14 s) nên bé đang nghe vẫn chạm trong 5 phút.
5. **(pm)** Gửi bằng RPC riêng `submit_usage` với **tổng cộng dồn theo máy**, server lấy `GREATEST`; không gộp vào `submit_attempts`. Lý do: thời gian dùng phát sinh cả khi không làm bài (Bộ thẻ, Từ vựng); tổng cộng dồn + `GREATEST` làm gửi lại, gửi trùng, gửi lệch thứ tự đều không cộng trùng mà không cần lưu khoá idempotent; nhiều máy cộng bằng `install_id` (đã có trong `lesson_attempts`, id ngẫu nhiên lúc cài, không phải định danh thiết bị).
6. **(pm)** `submit_usage` nhận từ mọi tài khoản phụ huynh, không xét cờ cổng; khách chỉ đếm trên máy, không gửi. Lý do: khi cờ chuyển sang `premium` rồi bố mẹ mua, báo cáo có ngay lịch sử; dữ liệu khách ở trên máy tới khi bố mẹ đăng ký. Duy đổi được ở `cho-duy.md` 22b (phương án gửi chỉ khi được xem báo cáo).
7. **(pm)** Giữ `usage_days` 90 ngày, dọn ngay trong `submit_usage`. Lý do: báo cáo cần tối đa 60 ngày (30 ngày + kỳ trước); không phụ thuộc cron chưa có (B5.4).
8. **(pm)** Server tin `local_date` app gửi trong khoảng [hôm nay − 35, hôm nay + 1] theo múi giờ hồ sơ, khác B5.1 ("không tin ngày do máy gửi"). Lý do: chỉ máy biết giây nào rơi vào ngày nào; khoảng hẹp chặn ngày vô lý; `local_date` của attempt cũng suy từ `completed_at` máy gửi.
9. **(pm)** Kỳ báo cáo là 7 hoặc 30 ngày lăn (tới hôm nay), không phải tuần ISO. Lý do: thứ Hai đầu tuần ISO gần như trống; 7 ngày lăn luôn có số để so; xu hướng = so với kỳ liền trước cùng độ dài. Chỉ số PRD "mở báo cáo tuần" hiểu là mở báo cáo (mặc định 7 ngày).
10. **(pm)** `get_parent_report(p_child_id, p_range)` thay chữ ký cũ `(p_child_id, p_week_start)` trong B5.5 (chưa từng có code). Server trả số và id; app ghép với danh mục và `report-index.json` để ra chữ, như `get_home`. Lý do: server không có danh mục bài (B8.0).
11. **(pm)** Thêm `report-index.json` (mục tiêu, từ vựng, DOK, misconception của mọi bài) vào bundle. Lý do: bé học ở máy khác có thể thuộc chủ đề máy này chưa tải (SK-121); tải cả chủ đề chỉ để đọc báo cáo là vô lý.
12. **(pm)** "Từ mới" = từ vựng của bài học xong lần đầu trong kỳ, không dùng "đã nhớ". Lý do: "đã nhớ" chỉ có trên máy (SK-182 I10), báo cáo phải giống nhau trên mọi máy.
13. **(pm)** "Con học được gì" viết cho phụ huynh: mục tiêu "Con đã có thể…", chủ đề và mạch, từ mới, "Nên ôn cùng con" (ý còn nhầm → ý đúng), "Cách con trả lời" theo ba loại câu nhớ / hiểu / suy luận thay cho DOK 1 / 2 / 3. Không hiện XP (Explorer không có XP, A2), không hiện điểm từng câu. Lý do: bố mẹ cần biết nên nói gì với con, không cần thang đo sư phạm.
14. **(pm)** Danh sách hồ sơ không đặt số liệu các bé cạnh nhau; mỗi báo cáo chỉ của một bé; lời so sánh kỳ trước trung tính. Lý do: luật "không xếp hạng giữa trẻ" áp cả cho màn bố mẹ thấy.
15. **(pm)** Thứ tự kiểm `needs_account` → `premium_required` → `child_not_found`: cổng đóng thì không đọc gì của hồ sơ. Cờ thiếu hoặc lạ coi là đóng (an toàn về doanh thu; delta chèn `open`, production do Duy chạy).
16. **(pm)** Không cache báo cáo xuống đĩa; mất mạng thì báo cần mạng. Lý do: ít dữ liệu trẻ trên máy dùng chung; số liệu cộng nhiều máy chỉ đúng khi lấy từ server.
17. **(pm)** Báo cáo email, giới hạn phút, PIN để ngoài phạm vi. Lý do: email cần SMTP và gửi dữ liệu trẻ ra dịch vụ ngoài (việc của Duy, `cho-duy.md` 21b, 22c); giới hạn phút và PIN là tính năng riêng, PRD mục 6 còn câu mở về PIN; dữ liệu `usage_days` dùng lại được khi làm giới hạn phút.

(Agent ghi thêm bên dưới, kèm tên và lý do: hợp đồng cuối của dev, cỡ `report-index.json`, danh sách artboard + spec của designer, khoá chuỗi của content-editor, quyết định app của ios-dev, kết quả rà `PrivacyInfo.xcprivacy` của tester.)

## Câu hỏi còn mở
- Q1 (dev): `content-cli publish` có xoá khoá `app_config` không phải `rules.*` không (`profile_limits`, `parent_report_gate`)? Nếu có thì sửa để chỉ ghi `rules.*`.
- Q2 (dev): `report-index.json` chỉ đi trong bundle (cập nhật theo bản app) hay đi cả cùng manifest R2 (cập nhật theo gói)? pm nghiêng bundle trước, R2 khi có chủ đề mới ngoài bản app.
- Q3 (dev → content-editor): misconception lấy từ trường nào của bài (câu Đúng/Sai có `misconception_id` + `explanation` như màn Tổng kết SK-047, hay khối misconception của `_topic.md`)? Cần cả "ý sai" và "ý đúng" ngắn, EN + VI.
- Q4 (ios-dev): bắt "không chạm 5 phút" bằng cách nào trong SwiftUI mà không phải sửa từng màn (gesture toàn cửa sổ, `UIWindow` subclass)? Ghi cách chọn ở Quyết định.
- Q5 (ios-dev): dữ liệu đếm để ở file JSON hay GRDB cùng hàng đợi sync? Chọn theo chỗ hàng đợi attempt hiện ở.
- Q6 (designer): biểu đồ 30 cột trên 390 pt: cột mỏng hay gộp theo tuần (4–5 cột)? Nếu gộp tuần thì RPC vẫn trả theo ngày, app gộp.
- Q7 (designer): lối vào Báo cáo là tab trong Góc phụ huynh (như màn 17: "Báo cáo tuần | Hồ sơ và gói") hay một thẻ trên trang Tài khoản? pm nghiêng tab như màn 17.
- Q8 (content-editor): tên ba loại câu cho bố mẹ (đề xuất pm: "Nhớ", "Hiểu và giải thích", "Suy luận") và câu một dòng cho mỗi loại.
- Q9 (tester): ngoài `PrivacyInfo.xcprivacy`, App Privacy trên App Store Connect hiện đã khai "Product Interaction" cho lượt làm bài chưa (SK-171 rà)? Ghi để pm đưa vào `cho-duy.md` 22a.

## Thảo luận
(Ghi theo dạng `- <tên> → <người cần trả lời>: …`. pm đọc và chốt khi hai bên khác ý.)
