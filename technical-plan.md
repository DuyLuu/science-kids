# Science Kids — Tóm tắt PRD và Technical plan

> **Trạng thái:** bản nháp để review, 28/10/2026, đã qua một vòng review độc lập (các sửa đổi ghi ngày 28/10). Sửa 31/10: giọng tiếng Việt lên ưu tiên, Duy chọn thử VieNeu-TTS giọng Nam (B9, B16, B18 #3, B20). Sửa 1/11: Duy chốt giọng VI Kim Thanh (B9, B16, B18 #3, B20). Sửa 1/11: dạng quiz theo nhóm tuổi (SK-026) (A2, B4.1, B4.2, B4.3, B4.4, B5.3, B8.0, B16). Sửa 2/11: parse markdown kéo lên làm ngay, dev làm, Duy giao SK-027 (B4.2, B8.0, B16). Sửa 9/11: Duy duyệt syllabus mới (45 chủ đề, 384 bài; chủ đề mới đứng đầu rồi unit Oak theo thứ tự Oak; 1 bài = 1 lesson Oak), không khoá bài, gói trả phí tạm tắt, danh mục `content/syllabus.json` (SK-030); phạm vi pilot Duy chốt 9/11 là 6 chủ đề đầu Discoverer, 38 bài (A1, A3, A4, A5, A6, A7, A8, B4.1, B4.3, B4.4, B5.2, B5.5, B7.6, B8.0, B8.1, B8.2, B11, B15, B16, B18). Sửa 16/11: Duy chốt thêm chủ đề Explorer #4 *Những nơi sống trên Trái Đất* (8 bài, SK-048); danh mục nay 46 chủ đề, 394 bài, Explorer 13 / 83 (A1, A5, A7, A8). Sửa 17/11: Duy chốt gộp hai chủ đề mùa Explorer (Oak Y1 *Seasonal changes*) thành chủ đề mới #5 *Thời tiết và các mùa* (6 bài, SK-050); danh mục nay 45 chủ đề, 390 bài, Explorer 12 / 79 (A1, A5, A7, A8). Sửa 19/11: số đếm sau SK-051 (*Cây quanh em* gộp *Growing plants*) và SK-053 (*Sự sống mới* thành *Lớn lên*, 6 bài), Duy chốt 18/11; danh mục nay 44 chủ đề, 383 bài, Explorer 11 / 72 (A1, A5). Sửa 19/11 (lượt 2): Duy chốt lộ trình Explorer theo cách (a), SK-057: bỏ hai chủ đề vật liệu và *Em khoẻ mạnh*, thêm ba chủ đề Trái Đất và bầu trời; khi danh mục đổi: 44 chủ đề, 381 bài, Explorer 11 / 70, bản đồ Explorer 6 chặng (A1, A5). Sửa 19/11 (lượt 3): Duy bỏ *Nước quanh em* khỏi Explorer, *Bầu trời ngày và đêm* thành #10, SK-061; khi danh mục đổi: 43 chủ đề, 375 bài, Explorer 10 / 64, bản đồ vẫn 6 chặng (A1, A5). Sửa 20/11: Duy chốt lộ trình Discoverer theo bản rà "generic về tự nhiên" ([docs/discoverer-review-2026-11-20.md](docs/discoverer-review-2026-11-20.md)), SK-062 (danh mục), SK-063 (sửa 6 chủ đề đã soạn); khi danh mục đổi: 40 chủ đề, 317 bài, Discoverer 14 / 97; pilot còn 37 bài (A1, A5, A7, A8). Sửa 22/11: Duy chốt lượt 3 của bản rà Discoverer: #9 và #10 đổi chỗ, năm bài đổi góc, tiêu chí G5; số đếm không đổi; bản đồ Discoverer 7 chặng nếu giữ luật (A5). Sửa 22/11 (lượt 2): SK-062, SK-063, SK-064 làm xong, chờ Duy review: danh mục 40 chủ đề, 317 bài; pilot 37 bài đã sửa xong; bài mẫu chuẩn chất lượng đổi sang *Đất và nước trên Trái Đất*; chặng bản đồ chia đều tối đa 5 chủ đề, cả ba nhóm (A5, B8.1). Sửa 23/11: Discoverer #7 *Hệ Mặt Trời* soạn xong (SK-065, chờ Duy review); 109 bài có `lesson_id`, Discoverer 45 bài chơi được (A1). Sửa 24/11: Discoverer #8 *Đại dương* soạn xong (SK-066, chờ Duy review); 117 bài có `lesson_id`, Discoverer 53 bài chơi được (A1). Sửa 24/11 (lượt 2): Discoverer #9 *Nước đổi dạng* soạn xong (SK-067); 124 bài có `lesson_id`, Discoverer 60 bài chơi được (A1). Sửa 25/11: Discoverer #10 *Sông, hồ và vòng tuần hoàn nước* soạn xong (SK-068, chờ Duy commit); 131 bài có `lesson_id`, Discoverer 67 bài chơi được, bộ thẻ `rivers_lakes` (A1). Sửa 25/11 (lượt 2): SK-070 lô 0 nghiệm thu: màn Học nghe hết mới sang trang (Explorer, Discoverer), câu "Bé có biết?" `groups[].fact` cho Explorer, làm xong Explorer #4 (B4.1, B4.2). Sửa 27/11: Duy đồng ý thêm "Bé có biết?" cho Discoverer (SK-076; app chưa làm); Discoverer đọc tên, câu chính, `fact` như Explorer, giọng đầu ≤ 14 s (B4.1, B4.2). Sửa 16/11: đóng SK-047 (Quiz Đợt 1), thêm bước Tổng kết bài sau Quiz và nút gợi ý Discoverer; mở gợi ý không đổi điểm, chỉ ghi `hint_used` (A3, B4.4, B7.6). Sửa 6/12: Duy chốt hosting gói tải theo chủ đề là Cloudflare R2; bản cài đóng sẵn 3–4 chủ đề, còn lại tải khi bé mở; `publish` ở MVP đẩy lên R2 (SK-121, SK-123, SK-124) (B4.3, B6, B8.0). Sửa 17/12: Duy chốt khách 1 hồ sơ, tài khoản phụ huynh miễn phí 2 hồ sơ cho hai bé chơi cùng lúc trên hai máy; đăng nhập email + mã 6 số; giới hạn ở `app_config.profile_limits`, loại tài khoản đọc từ `auth.users.is_anonymous`; Apple, `merge-guest`, `delete-account`, ẩn hồ sơ sang SK-183 ([SK-182](docs/backlog/SK-182-parent-account-two-profiles.md)) (A3, A4, A8, B5.5, B6, B7.3, B7.6, B7.7, B10, B12, B18, B20). Sửa 17/12 (lượt 2, [SK-183](docs/backlog/SK-183-account-deletion-merge-guest-apple.md)): xoá tài khoản, gộp hồ sơ khách, ẩn/khôi phục/xoá hồ sơ làm bằng RPC (`delete_my_account`, `create_merge_ticket` + `merge_guest`, `archive/restore/delete_child_profile`), Edge Function `delete-account` chỉ còn là đường lui; mọi RPC trả `account_not_found` khi user đã xoá; Sign in with Apple và ghi nhận đồng ý sang SK-184 (B2, B5.5, B6, B10, B12). Sửa 17/12 (lượt 3, [SK-185](docs/backlog/SK-185-parent-report.md)): báo cáo phụ huynh theo từng hồ sơ, Duy chốt có cổng Premium ngay nhưng tạm mở (`app_config.parent_report_gate` = `open` · `premium`, `has_premium` tạm `false` tới SK-088); bảng `usage_days` (giây foreground theo ngày và máy, giữ 90 ngày) + RPC `submit_usage` (tổng cộng dồn, `GREATEST`); `get_parent_report(p_child_id, p_range)` thay chữ ký `p_week_start`; `report-index.json` trong bundle (A3, A4, B5.3, B5.5, B7.1, B7.6, B7.7, B12, B13, B16). Sửa 20/12 ([SK-188](docs/backlog/SK-188-motion-scene-pilot.md)): Duy cho kéo một phần animation minh hoạ của GĐ 2 lên làm thử, gồm 3 cảnh chuyển động Discoverer (tuần trăng, tiếng vọng, sét). Cảnh là dữ liệu trong gói nội dung: block Học `motion_scene` gồm lớp hình giấy cắt, keyframe theo một biến `t`, mốc lời đọc EN/VI và câu đoán trước không tính điểm. App vẽ native, không Lottie/Rive, không biểu thức trong nội dung. Phạm vi MVP không đổi (A3, B4.2, B9). Sửa 22/12: Duy giao làm bản web từ nội dung của app hiện tại; v1 là chế độ khách, tiến độ trên trình duyệt; thêm `apps/web` (Next.js xuất tĩnh) và `packages/lesson-engine` ([docs/web-plan.md](docs/web-plan.md), SK-200 → SK-211) (A1, A7, B3, B18). Chưa publish artifact; khi chốt sẽ publish như PRD.
> **Cách đọc nhãn:** *(PRD)* = đã chốt trong prd.md · *(canvas)* = Duy đã duyệt trên canvas thiết kế nhưng chưa ghi vào PRD · *(đề xuất)* = từ syllabus-progression hoặc plan này, chưa chốt.
> Nguồn: [prd.md](prd.md) · [syllabus.md](syllabus.md) · [syllabus-progression.md](syllabus-progression.md) · thiết kế [design/play-ui/](design/play-ui/project/) (canvas https://claude.ai/artifact/MLvDKD33FWJ7aTMS7XX3Zk).
> Quy ước kỹ thuật theo cách bạn đang làm ở ise_center: Supabase CLI migrations, Next.js + TanStack Query + zod, Vercel.

---

# Phần A — Tóm tắt PRD

## A1. Sản phẩm và các quyết định đã chốt

**Science Kids** (tên app chưa chốt) là app học khoa học song ngữ Anh–Việt cho trẻ 5–11 tuổi. Syllabus bám sườn primary science của Oak National Academy (UK); toàn bộ kịch bản, hình, âm thanh và thiết kế tự làm.

| Hạng mục | Đã chốt |
| --- | --- |
| Nền tảng | iOS native (Swift/SwiftUI) + Android native (Kotlin/Jetpack Compose). Không dùng React Native |
| Backend | **Supabase, chốt 28/10** (Postgres, Auth, Storage, Edge Functions) + Cloudflare R2 cho file. CMS Next.js lùi sang GĐ 2; MVP soạn nội dung bằng markdown + CLI publish (B8) |
| Thứ tự nền tảng *(chốt 28/10)* | **iOS trước, có iPad ngay từ đầu**; Android làm sau khi iOS vào beta |
| Bản web *(Duy giao 22/12)* | Next.js xuất tĩnh, cùng gói nội dung và cùng luật với app; v1 chế độ khách, không tài khoản, không đồng bộ. Không đổi thứ tự iOS → Android ([docs/web-plan.md](docs/web-plan.md)) |
| Thị trường | Phụ huynh VN đại trà và trường quốc tế / trung tâm tiếng Anh; chỉ khác chế độ ngôn ngữ mặc định |
| Ngôn ngữ | Tiếng Anh là chính; tiếng Việt là phụ đề và giải thích. **Giọng đọc có cả EN và VI** (đổi 28/10, vì bé 5–7 chưa đọc được chữ tiếng Việt) |
| Nội dung | Oak chỉ là sườn (chủ đề, thứ tự, mục tiêu, từ vựng, misconception). App chỉ là renderer của nội dung JSON đã duyệt |
| Syllabus *(Duy duyệt 9/11)* | 3 nhóm tuổi; trong mỗi nhóm, chủ đề mới đứng đầu rồi unit Oak đúng thứ tự Oak; 1 bài = 1 lesson Oak (gộp thí nghiệm plan/do/review); 44 chủ đề, 383 bài *(16/11: thêm Explorer #4, SK-048; 17/11: gộp hai chủ đề mùa thành Explorer #5, SK-050, 45 chủ đề, 390 bài; 19/11: SK-051, SK-053; khi SK-057 xong: 44 chủ đề, 381 bài; khi SK-061 xong: 43 chủ đề, 375 bài; khi SK-062 xong: 40 chủ đề, 317 bài; A5)*. **Không khoá bài**, app gợi ý bài tiếp theo (A5, [syllabus.md](syllabus.md)) |
| Giá | Freemium, Premium theo tháng hoặc năm. **9/11: gói trả phí giữ trong sản phẩm nhưng tạm tắt; bản build test mở toàn bộ; chủ đề miễn phí chọn sau** (trước đó: chủ đề đầu mỗi nhóm miễn phí) |
| Style hình ảnh *(canvas, 27/10)* | Style E "Giấy cắt Đông Hồ": giấy cắt nhiều lớp, không nét viền, màu khoáng Đông Hồ, chữ Phudu + Be Vietnam Pro. Cần ghi vào PRD mục 8 |

## A2. Người dùng

| Nhóm | Tuổi / khung Oak | Đặc điểm thiết kế |
| --- | --- | --- |
| Explorer | 5–7 · Year 1–2 | Chưa đọc thạo; mascot đọc to; chạm ≥ 72px *(canvas)*; đáp án bằng hình. **Làm được quiz chỉ bằng nghe và nhìn:** chạm thẻ hình là trả lời, app đọc tên hình vừa chọn; Đúng/Sai bằng biểu tượng; lựa chọn và nút không có chữ, câu hỏi có chữ ngắn làm phụ đề. **Chấm ngầm:** bé thấy sao và sticker, không thấy số câu đúng, không có XP (`xp_*` = 0). *(1/11, Duy chốt SK-026; trước ghi "không điểm số")* |
| **Discoverer (pilot)** | 7–9 · Year 3–4 | Câu EN ≤ 8–10 từ, phụ đề VI bật sẵn; chạm ≥ 56px *(canvas)*; sao, streak, thẻ sưu tầm, huy hiệu 6 mạch *(PRD)*; XP *(canvas, mở rộng so với PRD)*; thử thách tuần ngoài MVP *(đổi 01/12/2026, SK-086)* |
| Scientist | 9–11 · Year 5–6 | Câu dài hơn, VI ẩn; chạm ≥ 48px *(canvas)*; thí nghiệm công bằng, chọn bằng chứng, nhật ký; quiz không tự đọc, có nút nghe *(1/11, Duy chốt SK-026)* |
| Phụ huynh | — | PIN, báo cáo tuần, giới hạn thời gian, quản lý hồ sơ con và gói |
| Giáo viên / trung tâm | GĐ 3 | Ngoài MVP |

Trẻ dưới 13 tuổi: không quảng cáo hành vi, dữ liệu tối thiểu, mọi đăng ký qua phụ huynh.

## A3. Phạm vi MVP

| Tính năng | Ghi chú |
| --- | --- |
| Onboarding | Bố mẹ chọn chế độ ngôn ngữ (Song ngữ · EN trước · VI trước) *(PRD)*, giọng đọc (chỉ EN · chỉ VI · cả hai, 28/10) và tạo hồ sơ con (tên gọi, hình đại diện, lớp → nhóm tuổi) *(canvas; PRD nói "chọn tuổi")* |
| Hành trình học *(9/11)* | Mọi chủ đề, mọi bài mở. Trang chủ gợi ý bài tiếp theo theo thứ tự danh mục và đánh dấu bài đã học; bài chưa soạn hiện tên, bấm vào báo chưa có nội dung (SK-030) |
| Vòng lặp bài học | Khởi động (2–3 câu ôn; giãn cách 1 ngày · 1 tuần · 1 tháng là *đề xuất*) → Học → Chơi (mini-game, *canvas*) → Quiz 6 câu → Tổng kết bài → Thưởng → Ôn lại. *(16/11, SK-047)* Tổng kết: 2 màn, bản Discoverer và bản Explorer (Scientist tạm dùng bản Discoverer); màn 1 là 3 ý chính, màn 2 là thẻ "ý sai → ý đúng" lấy từ câu Quiz cuối có `misconception_id` (thường là câu 6) khi câu đó là `true_false` (Explorer chỉ hiện khi đáp án là Sai), từ mới, mục tiêu "I can…". Không chấm, bỏ qua được; bài được lưu ngay khi vào Tổng kết. Discoverer có nút gợi ý ở câu Khởi động và Quiz, mở được cả trước khi trả lời; Explorer không có nút, gợi ý tự đọc sau lần sai |
| Quiz engine | Chọn một, chọn nhiều, đúng/sai, điền từ (ngân hàng từ), câu hình, gắn nhãn, sắp thứ tự; giải thích sau mỗi câu; 1 câu bắt quan niệm sai |
| Từ vựng | Thẻ lật EN–VI sinh từ keywords của bài, nghe được cả EN lẫn VI |
| Gamification | PRD: sao, streak, thẻ sưu tầm, huy hiệu theo 6 mạch tính tự động từ tiến độ; không xếp hạng, không loot box, thưởng cho nỗ lực. Mở rộng trên canvas: sao 3 mức *(đề xuất)*, XP, chuỗi ngày có ngày nghỉ. *(đổi 01/12/2026, SK-086)* Không huy hiệu chủ đề (trùng "đủ bộ thẻ"), thử thách tuần ngoài MVP (canvas giữ làm ý tưởng); B18 #8, #13 |
| Tài khoản | Chế độ khách 1 hồ sơ; tài khoản phụ huynh miễn phí (email + mã 6 số) 2 hồ sơ, nhiều máy cùng lúc *(PRD, 17/12, SK-182)*; Premium từ 2 hồ sơ trở lên, số chốt khi bật gói |
| Freemium | Mở khoá cần đăng ký phụ huynh rồi mới thanh toán qua App Store / Google Play. **Tạm tắt từ 9/11:** bản test không có cổng trả phí, mọi nội dung mở; thời điểm bật lại chờ Duy (A8) |
| Góc phụ huynh | PIN, báo cáo tuần theo từng bé, giới hạn phút mỗi ngày, chế độ ngôn ngữ, quản lý hồ sơ và gói. *(17/12, SK-185)* Báo cáo 7/30 ngày theo từng hồ sơ: thời gian dùng app cộng mọi máy, bài + sao + mục tiêu, chủ đề/mạch, từ mới, nên ôn, chuỗi; chỉ tài khoản phụ huynh, cổng Premium bằng cờ (đang mở). PIN, giới hạn phút làm sau |
| Media | Hình tĩnh + audio EN và VI ở MVP; animation đầy đủ ở GĐ 2. *(20/12, Duy, SK-188)* Làm thử trước 3 cảnh chuyển động Discoverer bằng block `motion_scene` (B4.2, B9); đây là bản thử, không phải phạm vi MVP |

Để sau: ôn tập thích ứng (GĐ 2), offline trọn chủ đề (GĐ 2), lớp học giáo viên (GĐ 3), thí nghiệm tại nhà (GĐ 3).

## A4. Mô hình tài khoản (PRD mục 6)

- 1 gia đình = **1 tài khoản phụ huynh + nhiều hồ sơ con**. Hồ sơ con không có email/mật khẩu.
- Gói free chạy ở **chế độ khách**, không đăng ký, **1 hồ sơ con**. PRD ghi tiến độ khách "lưu theo thiết bị"; plan này đề xuất lưu cả trên server dưới user ẩn danh để nâng cấp không mất dữ liệu (xem B10, B12) — **đây là thay đổi so với PRD, cần Duy chốt**.
- ~~Hồ sơ con thứ 2 trở đi chỉ có ở Premium.~~ *(Đổi 17/12, Duy, SK-182)* **Tài khoản phụ huynh miễn phí** (email + mã 6 số) có **2 hồ sơ con**, đồng bộ nhiều máy; hai bé chơi cùng lúc trên hai máy cùng đăng nhập, mỗi máy một hồ sơ. Premium từ 2 hồ sơ trở lên, số chốt khi bật gói. Giới hạn đọc từ `app_config.profile_limits` (`{"guest": 1, "parent": 2}`).
- Mở khoá Premium bắt buộc **đăng ký tài khoản phụ huynh trước khi thanh toán**. Hồ sơ và tiến độ của chế độ khách chuyển sang nguyên vẹn.
- *(17/12, Duy, SK-185)* Báo cáo phụ huynh là quyền lợi Premium, cổng kiểm ở server theo `app_config.parent_report_gate`: `open` (mọi tài khoản phụ huynh, đang dùng) hoặc `premium` (cần Premium); khách không có báo cáo. Bật IAP chỉ đổi cờ.
- *(9/11)* Gói trả phí tạm tắt: các quy tắc trên giữ để dùng khi bật lại. ~~Trong lúc tắt chưa có đường tạo hồ sơ thứ 2.~~ *(17/12)* Đường tạo hồ sơ thứ 2 là đăng ký tài khoản miễn phí; khách giữ 1 hồ sơ (SK-182).

## A5. Nội dung và sư phạm

- Syllabus *(Duy duyệt 9/11, thay bản 26/10; thêm một chủ đề 16/11; gộp hai chủ đề mùa 17/11; đổi hai chủ đề cây và vòng đời 18/11)*: **44 chủ đề, 383 bài** từ 19/11 (34 unit Oak, 10 chủ đề mới), gồm Explorer 11 chủ đề / 72 bài, Discoverer 17 / 155, Scientist 16 / 156. Bản 17/11 là 45 chủ đề, 390 bài, Explorer 12 / 79; bản 16/11 là 46 chủ đề, 394 bài, Explorer 13 / 83.
  - *(19/11)* 383 = 390 − 8 (SK-051: unit Oak *Growing plants* gộp vào *Cây quanh em*, bỏ khỏi danh mục) + 1 (SK-053: *Sự sống mới* đổi tên thành *Lớn lên*, key `new-life` giữ, 5 bài thành 6). Bản đồ Explorer vẫn 5 chặng.
  - *(19/11, Duy chốt cách (a), SK-057 đang làm)* Khi danh mục đổi: **44 chủ đề, 381 bài** (31 unit Oak, 13 chủ đề mới), Explorer 11 / 70. 381 = 383 − 20 (bỏ *Everyday materials*, *Uses of everyday materials*, *Healthy me*, chưa soạn) + 18 (ba chủ đề mới *Núi, sông và biển*, *Nước quanh em*, *Bầu trời ngày và đêm*, `strand: earth_sky`). *Lớn lên* thành #8. Luật chia chặng theo năm Oak giữ nguyên nên bản đồ Explorer ra 6 chặng (chặng 5 chỉ có *Lớn lên*); giữ hay đổi luật chờ Duy (SK-057). Discoverer, Scientist chưa đổi.
  - *(19/11 lượt 2, Duy, SK-061)* Bỏ *Nước quanh em* (`new-water-around-us`, chưa soạn), ý nước để Discoverer #9 (*Sông, hồ*; từ 22/11 là #10). *Bầu trời ngày và đêm* thành #10, `level: 1`. Khi danh mục đổi: **43 chủ đề, 375 bài** (31 unit Oak, 12 chủ đề mới), Explorer 10 / 64. 375 = 381 − 6. Luật chia chặng giữ, nên bản đồ Explorer vẫn 6 chặng, chặng cuối `8..<10`. 43 icon chủ đề.
  - *(20/11, Duy chốt lộ trình Discoverer, SK-062)* Theo bản rà "generic về tự nhiên" ([docs/discoverer-review-2026-11-20.md](docs/discoverer-review-2026-11-20.md) mục 7). Khi danh mục đổi: **40 chủ đề, 317 bài** (25 unit Oak, 15 chủ đề mới), gồm Explorer 10 / 64, Discoverer 14 / 97, Scientist 16 / 156. 317 = 375 − 155 + 97. Discoverer bỏ năm unit Oak (*Human skeleton and muscles*, *Simple forces including magnets*, *Healthy eating*, *Human digestive system*, *Simple electrical circuits*), gộp *More about food chains* vào *Bảo vệ thiên nhiên*, thêm ba chủ đề mới (*Hệ Mặt Trời*, *Đại dương*, *Sông, hồ và vòng tuần hoàn nước*). 9 bài đã soạn và chủ đề *Ăn uống lành mạnh* lưu kho bằng `archived: true`; app đã bỏ qua nội dung archived (`LocalContentLibrary`), `validate` sẽ bỏ qua chúng khi báo `syllabus_unlisted` (SK-062). 40 icon chủ đề. Giữ luật chia chặng thì bản đồ Discoverer ra 7 chặng (sửa 22/11); *(22/11)* Duy chốt đổi luật, xem dòng SK-064 dưới. Scientist chưa đổi.
  - *(22/11, Duy chốt mục 8 của bản rà 20/11)* #9 *Nước đổi dạng* (`introduction-to-states-of-matter-and-changing-states`) và #10 *Sông, hồ và vòng tuần hoàn nước* (`new-rivers-and-lakes`) đổi chỗ; năm bài đổi góc (#11 bài 4, 7, 9; #14 bài 1, 2); thêm tiêu chí G5 cho nội dung. Số đếm không đổi (40 / 317). Giữ luật chia chặng thì bản đồ Discoverer ra **7 chặng** (`stopRange` `[0..<5, 5..<6, 6..<8, 8..<9, 9..<10, 10..<12, 12..<14]`), thay cho 6 chặng của bản 20/11.
  - *(22/11 lượt 2, Duy chốt theo PM, [SK-064](docs/backlog/SK-064-journey-stages-even-split.md))* **Luật chặng bản đồ mới, cả ba nhóm:** chia đều, tối đa 5 chủ đề một chặng, k = ⌈N/5⌉ chặng, phần dư cho các chặng đầu; không theo năm Oak; nhãn "Chặng n", không ghi Year. Discoverer 3 chặng (5 · 5 · 4), Explorer 2 (5 · 5), Scientist 4 (4 · 4 · 4 · 4). Luật chỉ ở app (`JourneySegment.sizes(forTopicCount:)`), không có ở server; Android theo `design/play-ui/journey-roadmap-spec.md` mục 2. Số chặng ghi ở các dòng trên (5, 6, 7 chặng theo năm Oak) là lịch sử.
  - *(22/11 lượt 2)* SK-062 làm xong, chờ Duy review: `content/syllabus.json` là **40 chủ đề, 317 bài**; `validate` 0 lỗi, 101 bài có `lesson_id`; 40 icon chủ đề.
  - *(23/11, [SK-065](docs/backlog/SK-065-discoverer-7-solar-system.md), chờ Duy review)* Discoverer #7 *Hệ Mặt Trời* đã soạn 8 bài, `level` 4. `validate` 0 lỗi, **109 bài có `lesson_id`**; Discoverer có 45 bài chơi được (#1–#7). Gói thêm bộ thẻ `solar_system` (khoá `collectible.set.solar_system`). Hình vẽ mới từ #7 là giấy cắt style E, không mũi tên. Pilot không đổi (37 bài, #1–#6).
  - *(24/11, [SK-066](docs/backlog/SK-066-discoverer-8-oceans.md), chờ Duy review)* Discoverer #8 *Đại dương* đã soạn 8 bài, `level` 3. `validate` 0 lỗi, **117 bài có `lesson_id`**; Discoverer có 53 bài chơi được (#1–#8). Gói thêm bộ thẻ `ocean` (khoá `collectible.set.ocean`). `images fetch` lấy bản 960 px cho ảnh Commons rộng 961–1280 px (tránh HTTP 429). Pilot không đổi (37 bài, #1–#6).
  - *(24/11 lượt 2, [SK-067](docs/backlog/SK-067-discoverer-9-states-of-water.md), chờ Duy review)* Discoverer #9 *Nước đổi dạng* đã soạn 7 bài, `level` 4. `validate` 0 lỗi, **124 bài có `lesson_id`**; Discoverer có 60 bài chơi được (#1–#9). Gói thêm bộ thẻ `water_states` (khoá `collectible.set.water_states`). Pilot không đổi.
  - *(25/11, [SK-068](docs/backlog/SK-068-discoverer-10-rivers-lakes-water-cycle.md), PM nghiệm thu, chờ Duy commit)* Discoverer #10 *Sông, hồ và vòng tuần hoàn nước* đã soạn 7 bài, `level` 4.
    - `validate` 0 lỗi; **131 bài có `lesson_id`**.
    - Discoverer có 67 bài chơi được (#1–#10). Bản đồ hiện "Sắp có" từ #11.
    - Gói có 131 khay Chơi và 136 kho từ (`fill_blank_bank`, EN và VI); thêm bộ thẻ `rivers_lakes` (khoá `collectible.set.rivers_lakes`).
    - Bài 6 nhận Oak Y4 lesson 14. Danh mục vẫn `oak_lessons: []`, vì validator cấm `oak_lessons` ở chủ đề mới; dấu vết nằm ở `_topic.md`.
    - Cảnh báo ảnh của `content-cli` tách sang [SK-069](docs/backlog/SK-069-content-cli-image-warnings.md).
    - Pilot không đổi.
  - 390 là số đếm từ danh mục `content/syllabus.json`: 384 bài duyệt 9/11, cộng 2 bài mở rộng của Explorer #1 mà các bản trước chưa cộng, cộng 8 bài của *Những nơi sống trên Trái Đất* (16/11), trừ 10 bài của hai unit Oak Y1 *Seasonal changes*, cộng 6 bài của *Thời tiết và các mùa* (17/11) (384 + 2 + 8 − 10 + 6 = 390).
  - Trong mỗi nhóm, chủ đề mới đứng đầu, rồi unit Oak đúng thứ tự trên trang Oak. Bỏ unit Oak *Materials* (Y6). 10 chủ đề mới: Discoverer 5, Scientist 3 (từ sách bách khoa thiếu nhi và CT GDPT 2018, 9/11) và Explorer 2 (*Những nơi sống trên Trái Đất*, Duy yêu cầu 16/11, sườn một phần từ Oak Địa lý Year 2; *Thời tiết và các mùa*, Duy yêu cầu 17/11, gộp hai unit Oak Y1 *Seasonal changes*, SK-050).
  - Explorer có ba chỗ lệch thứ tự, Duy chốt: *Sinh vật sống ở đâu?*, *Chuỗi thức ăn* lên #2, #3 (14/11); chủ đề mới ở #4, không đứng đầu nhóm (16/11, SK-048); chủ đề mới ở #5 thay hai chủ đề mùa, các unit sau thành #8–#12 (17/11, SK-050). Bản đồ Explorer vẫn 5 chặng.
  - 1 bài = 1 lesson Oak, riêng thí nghiệm plan/do/review gộp 1 bài (trừ *Thời tiết và các mùa*: mười lesson Oak làm sườn cho 3 bài, cộng 3 bài ngoài Oak); mỗi chủ đề 4–19 bài.
  - Bài 5–12 phút; nhịp khuyến nghị 3 bài/tuần.
  - Bản 26/10 (đã thay): khoảng 201 bài (Explorer ~56, Discoverer ~67, Scientist ~78), 4–8 bài mỗi chủ đề, xếp theo độ khó.
- **Không khoá bài** *(9/11)*: mọi chủ đề, mọi bài mở; app gợi ý bài tiếp theo theo thứ tự danh mục. Bỏ luật "mở bài n + 1 khi đạt bài n". Danh mục mọi bài, kể cả bài chưa soạn, ở `content/syllabus.json` (B4.1).
- Pilot GĐ 0: **6 chủ đề đầu Discoverer, 38 bài** (Duy chốt 9/11, [syllabus.md](syllabus.md) mục 8).
  - Gồm 5 chủ đề mới (23 bài) và *Đá và đất* (15 bài); chưa bài nào soạn.
  - Bản 26/10 (đã thay): Discoverer Year 3, 6 chủ đề, khoảng 34 bài, Ăn uống lành mạnh đứng đầu.
  - *Ăn uống lành mạnh* (#9, đã soạn 2 bài) nằm ngoài pilot; 2 bài đó vẫn ở trong gói và chơi được.
  - Mốc 16/1/2027 giữ hay không: chờ Duy.
  - *(20/11)* Cả 38 bài đã soạn. Định nghĩa pilot giữ nguyên. Sau đợt sửa theo bản rà 20/11 ([SK-063](docs/backlog/SK-063-discoverer-pilot-generic-fixes.md)) pilot còn **37 bài**: *Đá và đất* 14 bài; 8 bài soạn mới, 9 bài lưu kho. Khi SK-062 xong, *Ăn uống lành mạnh* ra khỏi danh mục, 2 bài lưu kho, app không hiện.
  - *(22/11)* Đợt sửa xong (SK-063, chờ Duy review): 37 bài của #1–#6 đã sửa theo G1–G5, đủ hình, đủ tiếng EN và VI, chơi được trong app (gói build 22:10, `check-pack` OK; chạy thử trên iPhone 16). Còn: người chuyên môn đọc `[CẦN KIỂM]`, Duy nghe clip VI.
- Bài mẫu chuẩn chất lượng: *Đất và nước trên Trái Đất* (Discoverer #1 bài 1, `content/discoverer/be-mat-trai-dat/01-dat-va-nuoc-tren-trai-dat.md`; Duy chốt 22/11 theo PM, SK-062 câu 2). Lý do: đạt ở bản rà 20/11, là bài ảnh thật đầu tiên Duy duyệt (SK-033). UI test đọc bài này từ gói đã build (`LessonFixture`). Trước 22/11 là "Thức ăn cho ta những gì?" (*Ăn uống lành mạnh*), nay lưu kho. Fixture test `packages/content-schema/fixtures/valid/discoverer/an-uong-lanh-manh` giữ, vì là fixture tổng hợp.
- Mỗi chủ đề có `strand` (6 mạch), `level` (Mức 1–5), điểm độ khó theo rubric 5 tiêu chí, chủ đề tiên quyết. *(9/11)* `level` chỉ để tham khảo độ khó, không quyết định thứ tự; chủ đề mới chưa chấm (`level` null). Tiên quyết không khoá bài.
- Quiz 6 câu xếp dễ → khó theo DOK; Discoverer phân bổ DOK 1·2·3 = 2·3·1, 3–4 lựa chọn, 1 câu misconception; câu 1 luôn DOK 1.
- Khởi động: 1 câu từ bài trước (~1 ngày), 1 câu ~1 tuần, 1 câu ~1 tháng khi đã có. *(9/11)* Trẻ học nhảy cóc thì khởi động lấy câu thế nào: chờ Duy (A8).
- **Đề xuất chưa chốt:** ngưỡng đạt 5/6 với sao 3 mức (⭐ hoàn thành · ⭐⭐ đạt ≥ 5/6 · ⭐⭐⭐ đạt lại ≥ 5/6 sau ít nhất 1 ngày). *(Chốt 01/12/2026, SK-086)* Huy hiệu theo 6 mạch thay cho 15 Big Questions.

## A6. Thiết kế đã có

Canvas Claude Design (nguồn trong [design/play-ui/project/](design/play-ui/project/)): style E áp cho cả 3 nhóm tuổi. Discoverer có đủ **17 màn có tương tác và animation**: Chào mừng · Hồ sơ của bé · Chọn hồ sơ · Trang chủ · Chủ đề · Nhờ bố mẹ mở khoá · Đăng ký phụ huynh · Khởi động · Học · Chơi · Quiz câu 5 · Quiz câu 6 · Thưởng · Bộ thẻ · Huy hiệu · Từ vựng · Góc phụ huynh. Explorer và Scientist mỗi nhóm có 5 màn (Trang chủ, Học, Chơi, Quiz, Thưởng). Bộ animation chung: giấy đặt xuống, đóng triện, tờ giấy trượt lên, giấy vụn chỉ ở màn Thưởng, tắt khi máy bật giảm chuyển động.

*(9/11)* Canvas còn vẽ bài khoá ở màn Chủ đề; màn Nhờ bố mẹ mở khoá và Đăng ký phụ huynh chưa dùng khi gói trả phí tạm tắt. Designer thêm trạng thái "chưa có nội dung" cho bài và chủ đề, và danh sách dài 15–19 bài ([syllabus.md](syllabus.md) mục 9).

## A7. Roadmap và chỉ số

| Giai đoạn | Thời gian | Nội dung | Gate |
| --- | --- | --- | --- |
| GĐ 0 · Nội dung | T11/2026 – 16/1/2027 | Syllabus (duyệt 9/11), nội dung pilot Discoverer (6 chủ đề đầu, 38 bài; 37 bài sau đợt sửa 20/11, A5), schema + CLI publish (CMS lùi GĐ 2) | Nội dung pilot sẵn sàng 16/1/2027 (giữ theo kế hoạch, chưa xác nhận lại) |
| GĐ 1 · MVP | T1 – T4/2027 *(PRD)*; B16 tính lại là 19/1 – 29/5 + beta 4 tuần → gate cuối T6 | 2 app native: vòng lặp bài học, quiz, gamification, góc phụ huynh | Beta 50 gia đình đạt |
| GĐ 2 · Mở rộng | T4 – T7/2027 *(PRD)*; theo B16 là T7 – T9 | Đủ Year 1–6 (từ 9/11 là 384 bài, bản 26/10 khoảng 201; từ 16/11 là 394 bài; từ 17/11 là 390 bài; từ 19/11 là 383 bài, khi SK-057 xong là 381 bài, khi SK-061 xong là 375 bài, khi SK-062 xong là 317 bài), ôn thích ứng, offline, animation đầy đủ, CMS Next.js | Lên store |

*(22/12)* Bản web (SK-200 → SK-211) chạy song song với GĐ 0, không nằm trong gate nào ở bảng trên và không đổi mốc nội dung 16/1/2027. Bộ render web làm trước phần "xem trước bài" của CMS (B8.2).

North star: số bài hoàn thành có exit quiz đạt ngưỡng mỗi tuần (PRD đang ghi ≥ 4/6, đề xuất đổi ≥ 5/6). Chỉ số khác: hoàn thành bài đầu trong 24h ≥ 60%, D7 ≥ 35%, điểm quiz TB ≥ 4,5/6, ≥ 40 từ "đã nhớ"/trẻ/tháng, ≥ 50% phụ huynh mở báo cáo tuần, chuyển đổi trả phí ≥ 8%. Gate beta: D7 ≥ 25%, quiz ≥ 4/6, ≥ 3 bài/tuần/trẻ.

## A8. Việc còn mở có ảnh hưởng tới kỹ thuật

- Tiến độ chế độ khách lưu trên máy (PRD) hay trên server dưới user ẩn danh (plan)? Kéo theo pháp lý và hành vi khi gỡ app.
- Góc phụ huynh trên web: PRD mục 7 có "Góc phụ huynh (web)" trong kiến trúc; plan này đưa ra khỏi MVP (Góc phụ huynh nằm trong app) — cần xác nhận.
- ~~Phạm vi gamification MVP: PRD chỉ có sao, streak, huy hiệu; canvas thêm XP, thẻ sưu tầm, thử thách tuần.~~ *(Chốt 01/12/2026, SK-086)* Thẻ sưu tầm + huy hiệu 6 mạch tính tự động; không huy hiệu chủ đề; thử thách tuần ngoài MVP. XP vẫn theo B18 #13.
- Khi nào nhắc bố mẹ đăng ký để giữ tiến độ (PRD mục 6, câu hỏi mở).
- *(9/11)* Mốc 16/1/2027 với pilot 38 bài chưa soạn: giữ hay lùi (A5). Phạm vi pilot đã chốt 9/11. *(20/11)* 38 bài đã soạn; pilot nay 37 bài, còn 8 bài soạn mới và 8 bài sửa (SK-063). *(22/11)* Đợt sửa SK-063 xong, chờ Duy review; trước mốc còn người chuyên môn đọc `[CẦN KIỂM]` và Duy nghe clip VI.
- *(9/11)* Gói trả phí tạm tắt tới khi nào (bản test, beta 50 gia đình, lên store). ~~Trong lúc tắt có giữ giới hạn 1 hồ sơ cho khách không (A4).~~ *(17/12: giữ; hồ sơ thứ 2 qua tài khoản miễn phí, SK-182.)* Chỉ số chuyển đổi trả phí (A7) chỉ đo được khi bật lại.
- *(9/11)* Khởi động khi trẻ học nhảy cóc: [syllabus.md](syllabus.md) mục 6 ghi vẫn ôn bài trước theo thứ tự danh mục, còn B4.4 chọn câu theo lịch giãn cách từ bài đã học và bài đầu của bé không có khởi động. Cần chốt cách ghép hai luật (B4.4).
- *(9/11)* Khối lượng GĐ 2 "đủ Year 1–6" nay là 384 bài, thay khoảng 201; nhân lực nội dung (1 biên tập + 1 hoạ sĩ) chưa tính lại. *(16/11)* Nay là 394 bài (A5). *(17/11)* Nay là 390 bài (A5, SK-050). *(19/11)* Nay là 383 bài (A5, SK-051, SK-053); khi SK-057 xong là 381 bài; khi SK-061 xong là 375 bài. *(20/11)* Khi SK-062 xong là 317 bài (A5).

- Tên app (bundle id, domain, tên trên store) và phong cách mascot.
- Giá gói tháng/năm; có dùng thử miễn phí không (PRD đo "dùng thử → trả phí" nhưng thiết kế chưa có dùng thử).
- Ngưỡng đạt 4/6 hay 5/6, sao 3 mức. (Huy hiệu theo mạch: chốt 01/12/2026, SK-086.)
- Số hồ sơ con tối đa của Premium; xử lý khi hết hạn Premium mà đang có nhiều hồ sơ hơn mức miễn phí (từ 3). *(17/12, Duy: có mức "đã đăng ký nhưng không trả phí", 2 hồ sơ.)*
- ~~Cách đăng nhập phụ huynh (Apple / Google / email OTP).~~ *(17/12)* Email + mã 6 số (SK-182); Apple khi có Developer Program (SK-183); không Google. PIN: SK-182 dùng câu đố cho cả khách và tài khoản, PIN để sau.
- Đội làm 2 app native (người, thời gian) — xem B17.

---

# Phần B — Technical plan

## B1. Nguyên tắc kiến trúc

1. **App là renderer, nội dung là dữ liệu.** Mọi bài học, quiz, mini-game, từ vựng nằm trong gói JSON có phiên bản; app không hard-code nội dung. Thêm chủ đề không cần ra bản app mới.
2. **Một nguồn sự thật cho quy tắc.** Cách tính sao, XP, chuỗi ngày, thẻ thưởng chạy trên server (hàm Postgres) để iOS và Android không lệch nhau. App tính tạm để hiện ngay (optimistic), server trả kết quả chốt.
3. **Offline-first cho tiến độ.** Mọi lần làm bài ghi xuống máy trước, đồng bộ sau bằng hàng đợi idempotent. Mạng chập chờn không làm mất sao của bé.
4. **Hai app native giống nhau nhờ hợp đồng chung:** JSON Schema nội dung, design tokens và bộ test vector dùng chung, sinh code cho Swift và Kotlin.
5. **Riêng tư theo mặc định.** Không SDK quảng cáo, không analytics bên thứ ba; dữ liệu trẻ tối thiểu; quyền truy cập chặn bằng RLS ngay ở database.
6. **Tương thích ngược.** Thứ tự phát hành luôn là migration → gói nội dung / CMS → app mobile. Mọi thay đổi DB và schema nội dung phải chạy được với bản app đang có trên store.

## B2. Sơ đồ tổng thể

```mermaid
flowchart LR
  subgraph Authoring["Soạn nội dung"]
    ED["Biên tập viên / hoạ sĩ"] --> CMS["CMS Next.js<br/>(Vercel)"]
    CMS -->|"soạn nháp"| CLAUDE["Claude API"]
    CMS -->|"sinh audio EN + VI"| TTS["Dịch vụ TTS"]
  end
  subgraph Supabase["Supabase (region Singapore)"]
    DB[("Postgres<br/>cms_* · app · billing · analytics")]
    AUTH["Auth<br/>anonymous · Apple · Google · email OTP"]
    ST[("Storage<br/>content-premium (gói Premium)")]
    EF["Edge Functions<br/>billing-webhook<br/>(merge-guest, delete-account: RPC từ 17/12, SK-183)"]
  end
  CMS -->|"publish gói premium"| ST
  CMS -->|"asset + gói free"| R2[("Cloudflare R2 + CDN<br/>egress 0")]
  IOS -->|"tải manifest, gói free, asset (6/12)"| R2
  AND -->|"tải manifest, gói free, asset (6/12)"| R2
  CMS --> DB
  IOS["App iOS<br/>SwiftUI"] --> AUTH
  AND["App Android<br/>Compose"] --> AUTH
  IOS -->|"RPC / PostgREST"| DB
  AND -->|"RPC / PostgREST"| DB
  IOS -->|"tải gói premium (URL ký)"| ST
  AND -->|"tải gói premium (URL ký)"| ST
  IOS --> EF
  AND --> EF
  IOS --> RC["RevenueCat<br/>(StoreKit 2 / Play Billing)"]
  AND --> RC
  RC -->|"webhook"| EF
  EF --> DB
```

## B3. Cấu trúc repo (monorepo)

Repo `science-kids` hiện chỉ có tài liệu và thiết kế. Đề xuất tổ chức thành monorepo; phần JS dùng Turborepo + Yarn workspaces như ise_center, còn iOS/Android build bằng công cụ riêng nhưng dùng code sinh ra từ `packages/`.

```
science-kids/
├── apps/
│   ├── ios/                 # Xcode project + Swift Packages (DesignSystem, ContentKit, LessonPlayer…)
│   ├── android/             # Gradle multi-module (core-*, feature-*)
│   ├── web/                 # 22/12: bản web cho bé, Next.js xuất tĩnh, CSS Modules (docs/web-plan.md)
│   └── cms/                 # GĐ 2: Next.js 15 + Tailwind 4 + TanStack Query + zod
├── tools/
│   └── content-cli/         # MVP: validate markdown → JSON, sinh TTS, build gói, upload (Node/TS)
├── packages/
│   ├── content-schema/      # JSON Schema nội dung + zod + fixtures + test vectors (model Swift/Kotlin viết tay, không codegen ở MVP)
│   ├── lesson-engine/       # 22/12: luật chấm + phiên học TS thuần, chạy test vector chung; web dùng, sau này CMS
│   ├── design-tokens/       # tokens.json (màu, chữ, bán kính, bóng, motion) → Swift, Kotlin, CSS
│   └── shared/              # Kiểu TypeScript sinh từ Supabase, hằng số dùng chung
├── database/supabase/
│   ├── migrations/          # YYYYMMDDHHMMSS_<tên>.sql (giờ VN)
│   ├── functions/           # Edge Functions (Deno)
│   ├── tests/               # pgTAP cho RPC và RLS
│   ├── seed.sql
│   └── config.toml
├── design/                  # canvas thiết kế (đã có)
├── docs/                    # prd.md, syllabus*.md, technical-plan.md (có thể chuyển dần vào đây)
└── .github/workflows/
```

**MVP không làm codegen** (28/10, cắt bớt): model Swift/Kotlin viết tay theo JSON Schema và được kiểm bằng cách decode toàn bộ fixtures trong CI; tokens xuất bằng một script nhỏ chạy tay khi đổi. Codegen tự động xem lại ở GĐ 2 nếu schema đổi thường xuyên. Turborepo chỉ cần khi có từ 2 app JS; với riêng CMS, `yarn workspaces` là đủ. *(22/12)* Hiện mỗi gói cài npm riêng, không có `package.json` gốc; `apps/web` nối gói bằng `file:`, chưa thêm workspaces. Xem lại khi làm CMS.

## B4. Lớp nội dung

### B4.1 Cây nội dung

```
age_group (explorer | discoverer | scientist)
└── topic            # chủ đề: strand, level (chỉ tham khảo, 9/11), difficulty, prerequisites, is_free, oak_unit_ref
    └── lesson       # bài: stage (opener | core | apply | review), objective "I can…", ~phút
        ├── warmup   # 2–3 quiz_item tham chiếu bài cũ (chọn lúc chạy theo lịch giãn cách)
        ├── learn    # danh sách block học
        ├── play     # 1 mini-game
        ├── quiz     # đúng 6 quiz_item
        ├── vocab    # 4–8 vocab_term
        └── reward   # thẻ sưu tầm (01/12/2026, SK-086: không có huy hiệu trong gói; huy hiệu mạch suy từ tiến độ)
```

**Danh mục syllabus** *(9/11, SK-030)*: `content/syllabus.json` liệt kê 3 nhóm → mọi chủ đề → mọi bài theo thứ tự Duy duyệt, kể cả bài chưa soạn.
- Chủ đề: `key` (slug unit Oak hoặc `new-…`), `number`, `title` song ngữ, `strand`, `level` (null với chủ đề mới), `source` (`oak` kèm unit slug, Year, số thứ tự; hoặc `new`), `topic_id` khi đã có nội dung.
- Bài: `number`, `title` (`vi` có thể null, app dùng `en`), `oak_lessons` (mã lesson Oak; nhiều mã khi gộp thí nghiệm, rỗng với chủ đề mới), `statutory`, `sensitive` khi có, `lesson_id` khi đã soạn.
- Schema `packages/content-schema/schema/syllabus.schema.json`; `content-cli validate` kiểm cả file này (B8.0).
- GĐ 0 app đọc file từ bundle, cùng cách `content/rules.json`. Đưa danh mục vào manifest và gói nội dung khi có CMS (B4.3), ngoài phạm vi SK-030.
- Thứ tự hành trình và "bài tiếp theo" lấy theo `number` trong danh mục, không theo `level`.

Mọi chuỗi hiển thị là cặp song ngữ: `{"en": "...", "vi": "..."}`. Chuỗi đọc to có thêm `audio: {"en": <asset>, "vi": <asset>}`; cả hai thứ tiếng đều có giọng (đổi 28/10). Hình có `alt` song ngữ cho VoiceOver/TalkBack.

**Giọng đọc là lựa chọn của hồ sơ** (`child_profiles.voice_mode`: `en` · `vi` · `both`), bố mẹ chọn lúc thiết lập và đổi trong Góc phụ huynh. `both` = tự đọc và nút loa lớn chỉ phát EN, VI ở nút loa nhỏ riêng *(Duy 13/11, SK-042; trước đó EN đọc trước, VI đọc nối theo; PM sửa câu này 25/11, SK-070)*; `en` hoặc `vi` chỉ phát một thứ tiếng, nút nghe thứ tiếng kia vẫn có để chạm khi cần. Mặc định gợi ý lúc onboarding lấy từ `rules`: Song ngữ → `both`, EN-first → `en`, VI-first → `both`; Explorer luôn gợi ý `both`. Lời mascot, gợi ý và giải thích đáp án (phần lớn là VI) cũng có audio, vì bé nhỏ nhận gợi ý bằng tai. Gói nội dung luôn chứa cả hai clip; app chỉ tải trước clip của thứ tiếng đang bật.

**Tự đọc ở Khởi động và Quiz theo nhóm tuổi** *(1/11, Duy chốt SK-026)*:
- **Explorer:** tự đọc câu hỏi khi mở; không đọc tên lựa chọn trước khi chọn; chạm thẻ thì đọc tên hình vừa chọn; sai thì tự đọc gợi ý; xong câu thì tự đọc giải thích. *(28/11, SK-084)* Gợi ý tự động và gợi ý bằng mắt: đứng im 8 s → đọc lại câu hỏi và `hint`; sai lần 1 → lựa chọn đúng nhún nhẹ; hết lượt → lựa chọn đúng nâng và nhún rõ, bé chạm nó để đi tiếp; không nút, không đổi luật chấm; bản tĩnh khi Giảm chuyển động.
- **Discoverer:** tự đọc câu hỏi khi mở; gợi ý và giải thích có nút nghe (SK-016 câu 4 còn mở).
- **Scientist:** không tự đọc; có nút nghe ở câu hỏi, lời nhân vật và lựa chọn.

**Tự đọc ở Học: nghe hết mới sang trang** *(25/11, SK-070; yêu cầu Duy 25/11, PM chốt ở chế độ auto)*:
- Mở một trang nhóm (`explore_groups`) thì app tự đọc trang đó. Nút → và vuốt tới bị khoá tới khi **một lượt phát của chính trang chạy hết**: lượt tự đọc, lượt bé bấm loa lớn, hoặc lượt nút giọng thứ hai. Lượt bị cắt ngang (bé bấm phát lại) không tính. Nút ← và vuốt lùi luôn được.
- Áp cho Explorer và Discoverer; Scientist tắt (không tự đọc). Cờ theo nhóm tuổi đặt một chỗ trong app (`LearnListenGate.onByAgeGroup`), chưa vào `rules`.
- `both`: chỉ chờ giọng đầu (EN), vì VI không tự phát (SK-042). `vi`: chờ VI.
- Trang đã nghe không khoá lại trong lượt chơi bài; rời bài vào lại thì khoá lại. Không lưu xuống máy hay server.
- Trang "Từ mới" (`word_list`) không tự đọc nên không khoá; nút sang Chơi giữ luật `complete_when`. Bài không có `word_list` thì nút sang Chơi ở trang nhóm cuối bị khoá như mọi trang nhóm.
- Lối thoát, nghiêng về mở: VoiceOver bật; không có trình phát hoặc lời rỗng; lượt phát kết thúc dù clip thiếu hay lỗi; phát bị dừng mà không có lượt thay (app xuống nền, cuộc gọi); màn Học đi rồi hiện lại mà lời của trang không còn phát; **mốc an toàn** `min(thời lượng + 3 s, 25 s)` tính từ lúc mở trang (thời lượng = tổng clip nếu đã biết, nếu không thì 0,5 s mỗi từ + 1 s mỗi clip). Lượt phát lời khác chen vào không mở khoá.
- Lúc khoá: nút → vẫn hiện, mặt giấy lõm có loa nhỏ và dải "đang nghe" (mỗi clip một ô); chạm thì lay một lần, không chuyển trang, không phát lại, không tiếng. Giảm chuyển động: không lay.
- Explorer nhóm có `fact` ("Bé có biết?", B4.2): đọc tên nhóm, câu chính, `fact`; **không đọc `examples`**. Nhóm chưa có `fact` và mọi nhóm Discoverer đọc tên, câu chính, `examples` như cũ. Với nhóm có `fact`, giọng đầu mỗi trang nên ≤ 12 s.
- *(27/11, Duy đồng ý; làm ở SK-076, chưa có trong app)* Discoverer cũng có `fact` và đọc theo cùng luật: tên nhóm, câu chính, `fact`, không đọc `examples`. Giọng đầu mỗi trang nên ≤ 14 s. Scientist chưa có `fact`.
- UI test chạy nhanh qua Học dùng launch argument `-SKLearnGateOff YES` (chỉ bản Debug).

### B4.2 Kiểu block (registry)

Mỗi block có `type` và `version`. App gặp `type` không biết thì bỏ qua block đó và báo analytics, không crash. Bước publish (CLI ở MVP, CMS ở GĐ 2) chặn block mà `min_app_version` của nó cao hơn bản app đang phổ biến.

| Nhóm | `type` | Dùng ở màn thiết kế |
| --- | --- | --- |
| Học | `explore_groups` (mỗi nhóm một trang: câu chính + món ví dụ; Explorer có thêm câu "Bé có biết?" `fact` tuỳ chọn, *25/11, SK-070*; Discoverer cũng có, *27/11, SK-076*) | Discoverer Học, Explorer Học sách tranh |
| Học | `hotspot_image` (chạm điểm trên hình để mở nhãn) | Explorer Học |
| Học | `timeline_slider` (kéo thanh giai đoạn) | Scientist Học |
| Học | `sentence_card`, `word_list` | mọi nhóm |
| Học | `motion_scene` *(20/12, Duy, SK-188, làm thử)*: cảnh chuyển động là một trang trong Học, đứng sau ô nó giải thích (`after_group`; vị trí chốt ở SK-188). Gồm lớp hình giấy cắt hoặc hình nguyên thuỷ có tên do app vẽ, keyframe số theo một biến tiến trình `t` (`axis`: `unit`, `min`, `max`, `label`), 3–6 mốc `cues` (`t`, `say.en/vi`, `alt.en/vi`, audio), câu đoán trước `predict` không tính sao/XP và không gửi server. Không biểu thức hay script trong nội dung. Giảm chuyển động thì không tự chạy, kéo thanh vẫn được. `content-cli validate` có mã `scene_*`. Trường đầy đủ do dev chốt ở SK-188 | Discoverer Học (3 bài thử) |
| Chơi | `sort_into_groups` (xếp thẻ có hình vào 2–3 giỏ có hình và tên, Explorer 4–6 thẻ; Discoverer 4–8 thẻ (SK-079, *rà 28/11 tối*), không món bẫy; chạm thẻ mở xem to rồi chọn giỏ, hoặc kéo; sai thì thẻ nảy về kèm `feedback`, thẻ đã vào giỏ không bỏ ra; sai hai lần thì giỏ đúng sáng. Có ở GĐ 0 cho Explorer; engine `sortIntoGroups` chạy vector chung `sort-into-groups.json`, chỉ ở app. *27/11, SK-071*: app và `content-cli` xong; 64 bài Explorer chuyển dần từ `build_tray`, `validate` cảnh báo `explorer_play_legacy` tới khi xong; dạng Chơi mỗi nhóm tuổi ghi ở `rules.json › <nhóm>.authoring.play_types`. *28/11, Duy chốt, SK-071 bước 2*: Explorer chơi **từng giỏ một** (`explorer.authoring.play_mode: "one_group_at_a_time"`): mỗi lúc một giỏ mở, giỏ đủ thì tự đóng và mở giỏ kế, giỏ cuối bé vẫn chạm, không nút Xong; nội dung không đổi trường. Discoverer dùng 3 giỏ cùng lúc có nhãn chữ (SK-079). Không đem giỏ vào Quiz Explorer: phân nhóm trong Quiz là `single_choice` có hình giỏ. Cảnh báo `explorer_play_legacy` đổi thành `play_legacy_tray` ở SK-078) | Explorer Chơi; Discoverer Chơi (SK-079) |
| Chơi | ~~`build_tray`~~ **bỏ** *(28/11, Duy: "không hay và khó, phải chọn nhiều đáp án"; SK-078)*: khay rút khỏi gói và app ở mọi nhóm tuổi, không chờ dạng thay thế. `lesson.play` thành **tuỳ chọn** (không có khoá thì không có bước Chơi, app đi Học → Quiz, không cộng `xp_game_complete`); `schema_version` giữ 1, nâng `min_app_version`. Markdown giữ block `### tray` làm nguyên liệu tới khi đổi sang giỏ hay `arrange_board` (SK-071 bước 2 cho 56 bài Explorer, SK-079 cho 78 bài Discoverer, *rà 28/11 tối*); `content-cli validate` cảnh báo `play_legacy_tray` (bài `archived` không báo) | — |
| Chơi | `fair_test` (xếp biến vào Thay đổi / Đo / Giữ nguyên) | Scientist Thí nghiệm |
| Chơi | `label_diagram` (GĐ 2) | — |
| Quiz | `single_choice`, `multi_choice`, `true_false`, `fill_blank_bank`, `fill_blank_free` (Scientist), `order_sequence`, `picture_bar_chart` (đọc biểu đồ cột dạng tranh, Discoverer), `evidence_choice` (Scientist), ~~`sort_into_groups` (phân nhóm trong quiz, Explorer và Discoverer, GĐ 2; *1/11, Duy chốt SK-026*)~~ *(28/11, Duy chốt SK-071 Quyết định 10 và SK-080: Explorer không đem giỏ vào Quiz, dùng `single_choice` có hình giỏ; Discoverer và Scientist phân nhóm trong Quiz bằng `arrange_board` `groups`/`venn`)*, `arrange_board` (câu 5; dòng dưới) | Quiz, Khởi động, Quiz câu 6 |
| Quiz | `label_diagram` | GĐ 2 (cả Chơi và Quiz) |
| Chơi, Quiz | `arrange_board` *(28/11, Duy chốt [docs/quiz-thinking-tools-proposal.md](docs/quiz-thinking-tools-proposal.md); SK-080)*: **một** dạng, bảy `layout` (`row`, `axis`, `cycle`, `stack`, `tree`, `table`, `groups`/`venn`) cho 12 công cụ tư duy; bé chạm thẻ trong kho rồi chạm ô trên bảng (hoặc kéo); chấm mỗi ô một thẻ đúng như `order_sequence`; `cycle` luôn có ô mốc (`fixed`); Explorer **từng ô một** (ô sáng lần lượt, không nút Xong), Discoverer và Scientist ráp rồi chấm tối đa 2 lần; `background_image` cho `stack`, `cycle` được dùng hình giấy cắt SVG. Ba layout đầu `cycle`, `axis`, `stack`; code sau `claim_check` (Đợt 2 quiz-system). Kèm trường `thinking_tool` cấp bài (12 giá trị, frontmatter tuỳ chọn). `groups` 2 ngăn thay `multi_choice` ở bài mới. `order_sequence` giữ cho 65 câu đang có. `schema_version` giữ 1; bảng format → bản app chặn gói mới cho app cũ | Chơi mọi nhóm; Quiz câu 5 (Explorer, từng ô một, *rà 28/11 tối*; Discoverer), câu 5–6 (Scientist) |

*(28/11, Duy chốt, SK-081)* **Luật cấp chủ đề** (đề xuất quiz-thinking-tools mục 11.2, R1–R6): mỗi `_topic.md` có mục `## Lộ trình` máy đọc (mỗi bài: `thinking_tool`, Chơi, câu 5, câu 6, bậc 1–4); bậc không giảm, hai bài liền nhau không cùng dạng Chơi, ≥ 3 dạng Chơi mỗi chủ đề, dãy format Quiz hai bài liền nhau không lặp y hệt, bài cuối bậc 4 "ráp hình lớn", Khởi động 3 câu có ≥ 2 dạng. `rules.json › <nhóm>.topic` (`min_play_types`, `curve`, `required_formats`); `content-cli validate` cảnh báo `topic_*` (không chặn). Hai lộ trình mẫu (Explorer #1, Discoverer *Sông hồ*) Duy xem trước khi áp 21 chủ đề.

Trường chung của `quiz_item`: `id`, `format`, `dok` (1–3), `prompt`, `options[]` (mỗi lựa chọn có `id`, `label`, `image?`, `correct`), `hint` (gợi ý, thường là VI), `explanation_correct`, `explanation_wrong`, `misconception_id?`, `p_correct?` (điền sau beta), `audio`.

**Dạng câu và cách hiện theo nhóm tuổi** *(1/11, Duy chốt SK-026; bảng đầy đủ ở SK-026)*:
- Nhóm nào được dùng format nào, số lựa chọn, hình bắt buộc và DOK là luật soạn trong `rules.<age_group>.authoring` (B5.3), do `content-cli` kiểm (B8.0). JSON Schema giữ chung cho mọi nhóm.
- Explorer bắt buộc có `image` ở mọi lựa chọn, mọi thẻ sắp thứ tự, và ở câu `true_false`. `label` vẫn bắt buộc: đó là tên app đọc sau khi bé chọn và nhãn VoiceOver.
- Một ý mới mà thiếu nó câu hỏi mất nghĩa thì phải là format mới, không phải trường tuỳ chọn. Lý do: app cũ bỏ qua khoá lạ nhưng vẫn hiện câu. Ví dụ `evidence_choice` có `claim` + `speaker`, không phải `single_choice` thêm `statement`.

`topic` và `lesson` có cờ `sensitive` (nội dung dậy thì, PRD mục 11) để app ẩn cho tới khi phụ huynh bật.

**Id ổn định:** id của chủ đề, bài, block, câu quiz, từ vựng là UUID cấp một lần (ở MVP: biên tập ghi `id` trong frontmatter markdown, CLI sinh nếu thiếu và ghi ngược lại file; *(2/11, SK-027)* việc ghi ngược do lệnh riêng `content-cli ids` làm, `validate` và `import` chỉ báo id trống và không sửa file) và không đổi qua các lần publish; sửa nội dung giữ id, bỏ nội dung thì `archived` chứ không xoá, để `lesson_progress` và `vocab_progress` không mồ côi. `p_correct` hiệu chỉnh theo cặp (`item_id`, `content_version`).

**Hình dạng `data` của block** (ví dụ `explore_groups`; các block khác theo cùng kiểu, định nghĩa đầy đủ trong `packages/content-schema`):

```json
{
  "type": "explore_groups", "version": 1,
  "prompt": {"en": "Tap each group", "vi": "Chạm từng nhóm"},
  "groups": [
    {"id": "carb", "label": {"en": "Carbohydrates", "vi": "Chất bột đường"}, "color": "vang_hoe",
     "sentence": {"en": "Carbohydrates give us energy.", "vi": "Chất bột đường cho ta năng lượng.", "audio": {"en": "sha256…", "vi": "sha256…"}},
     "image": "sha256…", "examples": [{"en": "rice", "vi": "cơm"}],
     "fact": {"en": "Some foods give us lots of energy.", "vi": "Có món ăn cho ta rất nhiều năng lượng.", "audio": {"en": "sha256…", "vi": "sha256…"}}}
  ],
  "complete_when": "all_seen"
}
```

*(25/11, SK-070)* `groups[].fact` là `Spoken` tuỳ chọn, đứng sau `examples`: không có thì **không có khoá** (không phải `null`); có thì luôn đủ `en` và `vi`. Không đổi `schema_version`; gói cũ vẫn hợp lệ, app cũ bỏ qua khoá lạ. Luật soạn (Explorer): một câu, EN ≤ `max_words_en` (8), câu chính + `fact` in ra ≤ 15 từ EN, EN và VI cùng nội dung, một dòng `[CẦN KIỂM]` có link đã mở được (chi tiết ở `content/TEMPLATE.md`). `content-cli validate` báo lỗi `fact_words_en`, `fact_same_as_sentence`, thiếu một thứ tiếng; cảnh báo `fact_same_as_reward`, `fact_not_explorer` (B8.0). Nhóm tuổi có `fact` ghi một chỗ: `FACT_AGE_GROUPS` trong `age-rules.ts`. Đang làm theo lô: Explorer #4 xong 25/11 (lô 0), các chủ đề khác theo SK-070.

### B4.3 Gói nội dung (content pack)

- **Catalog** `catalog/v1/manifest.json`: danh sách nhóm tuổi, chủ đề, phiên bản hiện hành, `is_free`, đường dẫn gói, `sha256`, `size`, `min_app_version`, `schema_version`, và `rules` (ngưỡng đạt, khoảng ôn, số ngày nghỉ/tuần, số hồ sơ…). App tải manifest khi mở, có ETag để không tải lại.
  - *(9/11)* Về sau manifest mang luôn danh mục syllabus (B4.1), gồm cả bài chưa soạn. Tới khi đó app đọc `content/syllabus.json` trong bundle.
  - *(9/11)* `is_free` giữ trường cho lúc bật lại gói trả phí. Trong lúc tạm tắt, app không đọc trường này và không hiện nhãn Free.
- **Gói chủ đề** `topics/<topic_id>/<version>/pack.json`: toàn bộ bài của chủ đề, tham chiếu asset bằng hash.
- **Asset** `assets/<sha256>.<ext>`: đặt tên theo nội dung nên cache vĩnh viễn, chủ đề sau dùng lại không tải lại.
- **Nơi đặt file (28/10, sau research free tier):** asset (hình, audio — phần lớn dung lượng) và gói free đặt trên **Cloudflare R2** (10 GB free, **egress 0 đồng**, có CDN); gói premium `pack.json` (nhỏ, vài trăm KB) đặt ở Supabase Storage bucket riêng tư `content-premium`, app tải bằng token của user qua Storage RLS kiểm `billing_entitlements` (B6). Lý do: gói free của Supabase chỉ có 5 GB egress/tháng, 50 gia đình tải vài chủ đề 15 MB là hết; R2 không tính egress. Asset dùng chung để public vì tách riêng không có giá trị bảo vệ đáng kể.
  - *(6/12, Duy chốt, SK-121)* **Hosting là Cloudflare R2.** Trong lúc gói trả phí tạm tắt, mọi gói chủ đề cũng đặt trên R2 (public đọc). Bản cài chỉ đóng sẵn 3–4 chủ đề (danh sách cấu hình trong `content-cli`, SK-123) cùng manifest đầy đủ; chủ đề khác tải khi bé chạm vào. Manifest mỗi chủ đề có thêm `bundled`, `files_path` (`topics/<id>/<version>/files.json`: danh sách `path`, `sha256`, `bytes`), `files_sha256`, `download_bytes`; giữ `schema_version` 1 (chỉ thêm). App tải phần thiếu theo sha, kiểm từng file, đủ mới chuyển nguyên tử vào kho (SK-124). URL gốc trong app: `SK_CONTENT_BASE_URL` (xcconfig); trống thì chỉ dùng gói đóng sẵn. Secret R2 chỉ ở `tools/content-cli/.env` trên máy Duy. Mục tiêu bản cài ≤ 200 MB.
- **Phiên bản:** một bản publish là bất biến. App giữ phiên bản đã tải cho tới khi bé học xong bài đang dở, rồi mới chuyển bản mới. Mỗi lần làm bài ghi `content_version` để báo cáo và hiệu chỉnh `p_correct` không bị lẫn phiên bản.
- **Ước lượng dung lượng:** mỗi bài khoảng 15 hình WebP (≈ 60 KB) + 60 clip audio EN và VI (≈ 30 KB), tức khoảng 3 MB/bài, khoảng 15 MB/chủ đề 5 bài. MVP tải theo chủ đề khi bé mở; GĐ 2 cho phụ huynh tải trước để học offline. *(9/11)* Chủ đề nay có 4–19 bài, tức khoảng 12–57 MB; *(đề xuất)* chủ đề dài tải theo bài, dev xem lại khi ContentKit chuyển sang tải mạng.
- **Schema:** `packages/content-schema` giữ JSON Schema (nguồn), zod (CLI/CMS validate), model Swift `Codable` và Kotlin `@Serializable` viết tay ở MVP, kiểm bằng cách decode toàn bộ fixtures trong CI (B3). Đổi schema kiểu phá vỡ thì tăng `schema_version`; manifest khai báo `min_app_version` để app cũ hiện "Cập nhật app để học chủ đề này".
  - *(1/11, Duy chốt SK-026)* App iOS hiện từ chối cả gói khi `schema_version` khác 1. Vì vậy mọi bổ sung (format mới, trường tuỳ chọn) giữ `schema_version` 1 ("v1.1"), chỉ thêm, không đổi, không bỏ.
  - App cũ gặp format lạ thì bỏ câu, và quiz còn dưới 6 câu. Nên `build` giữ bảng `format → bản app đầu tiên hiện được` và báo lỗi khi `min_app_version` của chủ đề chưa hiện được một format trong bài. Bản 0.1.0 chưa hiện được `order_sequence` và `picture_bar_chart`.

### B4.4 Luật chấm và thưởng (v1, tham số trong `rules`)

Phần này là cái mà engine, test vector và pgTAP cùng dựa vào; sprint 1 không bắt đầu được nếu thiếu.

| Luật | v1 |
| --- | --- |
| Điểm một câu | 1 điểm nếu đúng ở lần thử đầu. Sai thì hiện gợi ý, cho thử lại (tối đa `max_tries`, mặc định 2), rồi hiện giải thích; không trừ điểm, không chặn bài, nhưng lần thử sau không được điểm |
| Nút gợi ý *(16/11, SK-047)* | Discoverer (và Scientist, đang chơi như Discoverer) mở được gợi ý bằng nút ở câu Khởi động và Quiz tới khi câu xong, kể cả trước lần trả lời đầu. Mở gợi ý **không đổi điểm**, chỉ ghi `hint_used = true` cho câu đó (`quiz_answers.hint_used`, chỉ câu Quiz). Gợi ý app tự hiện sau lần sai không tính là `hint_used`. Explorer không có nút |
| Chọn nhiều | Đúng khi tập chọn bằng đúng tập đáp án (all-or-nothing) |
| Điền từ, sắp thứ tự, gắn nhãn | Đúng khi khớp hoàn toàn; sắp thứ tự có thể cho điểm khi đúng ≥ `partial_order_min` (mặc định tắt) |
| Điểm bài | `score` = số câu đúng / 6. Khởi động không tính điểm |
| Sao | ⭐ hoàn thành bài; ⭐⭐ `score ≥ pass_threshold` (`4/6` theo PRD hiện tại, `5/6` theo đề xuất, là tham số); ⭐⭐⭐ đạt lại `pass_threshold` ở lần làm cách lần đạt đầu ≥ `mastery_gap_days` (mặc định 1) |
| Ôn nhanh / siêu sao *(đề xuất syllabus §10)* | `score ≤ 3/6` → `lesson_progress.needs_quick_review = true`, app gợi ý ôn trước bài sau; 6/6 ở 2 bài liên tiếp → `superstar_unlocked = true`, mở câu DOK 3 tuỳ chọn (nội dung GĐ 2) |
| XP | `xp_per_correct` 10 · `xp_lesson_complete` 20 · `xp_game_complete` 10 · ôn lại đạt thành thạo 20; XP chỉ cộng, không trừ. **Explorer:** `xp_*` = 0; vẫn chấm điểm và sao như trên, nhưng màn của bé không hiện số câu đúng *(1/11, Duy chốt SK-026)*. Chưa đặt vào `rules.json`: chờ chốt luật lấy theo nhóm của hồ sơ hay của chủ đề (SK-026) |
| Chuỗi ngày | Ngày tính theo `local_date` của bé (B5.1); một ngày "đã học" khi hoàn thành ≥ 1 bài; mỗi tuần ISO được `rest_days_per_week` (1) ngày không học mà không đứt chuỗi |
| Khởi động | Cần 2–3 câu: 1 câu từ bài gần nhất, 1 câu từ bài cách ~7 ngày, 1 câu cách ~30 ngày; thiếu lịch sử thì lấy câu từ các bài đã học gần nhất; bài đầu tiên của bé không có khởi động (màn "Hôm nay bắt đầu"). *(9/11)* Không khoá bài nên trẻ học nhảy cóc được; [syllabus.md](syllabus.md) mục 6 ghi khởi động vẫn ôn bài trước theo thứ tự danh mục, kể cả khi trẻ chưa học bài đó. Cách ghép với luật trên chờ Duy (A8) |
| Dừng giữa bài | Lưu `attempt_id`, bước và các câu đã trả lời trên máy; mở lại tiếp đúng chỗ; attempt bỏ dở quá 7 ngày thì huỷ |

## B5. Lớp dữ liệu — Database (Supabase Postgres)

### B5.1 Quy ước (giống ise_center)

- Schema khai báo `database/supabase/schemas/*.sql` là nguồn đối chiếu (trạng thái đầy đủ hiện tại). Mỗi thay đổi một file delta `database/supabase/migrations/YYYYMMDDHHMMSS_<tên>.sql`, giờ VN (`TZ='Asia/Ho_Chi_Minh' date +"%Y%m%d%H%M%S"`); giữ mọi delta. Agent tự apply delta lên staging bằng `scripts/db-apply.mjs` (psql qua session pooler, ghi vào `supabase_migrations.schema_migrations`) rồi chạy pgTAP; Duy không duyệt từng delta. Production Duy chạy tay (Duy chốt 29/10; khác ise_center ở điểm này).
- Bảng `snake_case`. Bảng soạn nội dung có tiền tố `cms_`; bảng dữ liệu app không tiền tố; bảng thanh toán `billing_`; analytics `analytics_`.
- Mỗi `CREATE TABLE public.*` kèm `ENABLE ROW LEVEL SECURITY`, policy và `GRANT` tường minh cho `authenticated` / `service_role` (không grant `anon` trừ khi cần đọc công khai).
- RPC: tham số tiền tố `p_`, trả `jsonb` dạng `{ success, error_code, error, data }`, `SECURITY DEFINER` + `SET search_path = ''`, tên bảng đầy đủ `public.xxx`.
- Khoá chính `uuid` (`gen_random_uuid()`); id lần làm bài do app sinh (UUID v4, đủ cho idempotent; không cần v7 vì Swift/Kotlin không có sẵn).
- Thời gian lưu `timestamptz`. Chuỗi ngày và báo cáo tuần tính theo **múi giờ của hồ sơ** (`child_profiles.timezone`, app gửi khi tạo và khi đổi): server tính `local_date` từ `completed_at` server-side và `timezone`, không tin ngày do máy gửi, nên chỉnh giờ máy hay hai máy khác múi giờ không làm lệch. *(17/12, SK-185)* Ngoại lệ: `submit_usage` nhận `local_date` máy gửi (chỉ máy biết giây nào rơi vào ngày nào), giới hạn trong [hôm nay − 35, hôm nay + 1] theo múi giờ hồ sơ.

### B5.2 Bảng soạn nội dung (GĐ 2, trừ `content_publishes`)

| Bảng | Cột chính | Ghi chú |
| --- | --- | --- |
| `cms_age_groups` | `id`, `name`, `years[]`, `rules jsonb` | Quy tắc theo nhóm: số lựa chọn, DOK, vùng chạm |
| `cms_strands` | `id`, `name_en`, `name_vi` | 6 mạch kiến thức |
| `cms_topics` | `id`, `age_group_id`, `order`, `title jsonb`, `strand_id`, `level`, `difficulty jsonb`, `prerequisite_topic_ids uuid[]`, `is_free`, `oak_unit_ref`, `status` | |
| `cms_lessons` | `id`, `topic_id`, `order`, `stage`, `title jsonb`, `objective jsonb`, `key_points jsonb`, `est_minutes`, `oak_lesson_refs text[]` *(9/11)*, `status` | *(9/11, đề xuất)* nhập từ `content/syllabus.json`; bài có trong danh mục nhưng chưa soạn mang trạng thái `planned` |
| `cms_blocks` | `id`, `lesson_id`, `section` (learn · play), `order`, `type`, `version`, `data jsonb` | `data` validate bằng zod theo `type` |
| `cms_quiz_items` | `id`, `lesson_id`, `slot` (warmup · quiz), `order`, `format`, `dok`, `data jsonb`, `misconception_id`, `p_correct` | |
| `cms_misconceptions` | `id`, `topic_id`, `statement jsonb`, `correction jsonb`, `source` | |
| `cms_vocab_terms` | `id`, `lesson_id`, `term_en`, `meaning_vi`, `example jsonb`, `image_asset_id`, `audio_en_asset_id`, `audio_vi_asset_id` | |
| `cms_assets` | `id`, `sha256`, `kind` (image · audio), `lang` (en · vi, với audio), `voice_id`, `storage_path`, `alt jsonb`, `credit`, `license`, `width`, `height`, `duration_ms` | |
| `cms_collectibles` | `id`, `name jsonb`, `image_asset_id`, `fact jsonb`, `rule jsonb` | Thẻ sưu tầm. *(đổi 01/12/2026, SK-086)* Bỏ `cms_badges` ở MVP: huy hiệu là 6 mạch, tính từ tiến độ, không có nội dung riêng |
| `cms_reviews` | `id`, `entity`, `entity_id`, `from_status`, `to_status`, `reviewer_id`, `comment`, `created_at` | Lịch sử duyệt |
| `content_publishes` (MVP; tên cũ `cms_publishes`) | `id`, `topic_id`, `version`, `schema_version`, `pack_path`, `sha256`, `size`, `git_sha`, `published_by`, `published_at`, `notes` | Bất biến; bảng duy nhất của nhóm này có ở MVP |
| `cms_staff` | `user_id`, `role` (admin · editor · reviewer · illustrator) | RLS cho CMS dựa vào bảng này |

Trạng thái nội dung: `draft → in_review → approved → published` (và `archived`; *(9/11, đề xuất)* thêm `planned` đứng trước `draft` cho bài chỉ có trong danh mục). Chỉ `reviewer`/`admin` chuyển sang `approved`; chỉ `admin` publish.

### B5.3 Bảng dữ liệu app

| Bảng | Cột chính | Ghi chú |
| --- | --- | --- |
| `parent_accounts` | `user_id` (PK = `auth.users.id`), `email`, `locale`, `country`, `consent_version`, `consent_at`, `created_at` | Chỉ có khi đã đăng ký (user không anonymous) |
| `child_profiles` | `id`, `owner_id` (auth user: khách hoặc phụ huynh), `display_name`, `avatar`, `grade`, `age_group`, `language_mode`, `daily_limit_min`, `voice_mode` (en · vi · both), `timezone`, `locked_reason` (null · premium_expired), `created_at`, `archived_at` | Không lưu ngày sinh, ảnh, giọng nói |
| `lesson_attempts` | `id` (UUID app sinh), `child_id`, `lesson_id`, `content_version`, `started_at`, `completed_at`, `score`, `max_score`, `duration_s`, `xp`, `install_id` (id ngẫu nhiên app sinh khi cài, không phải định danh thiết bị), `client_created_at` | Idempotent theo `id` |
| `quiz_answers` | `attempt_id`, `item_id`, `slot`, `correct`, `answer jsonb`, `time_ms`, `hint_used`, `tries` | Dữ liệu để hiệu chỉnh `p_correct` |
| `lesson_progress` | `child_id`, `lesson_id`, `stars` (0–3), `best_score`, `first_pass_at`, `mastered_at`, `last_completed_at`, `attempts_count`, `needs_quick_review`, `superstar_unlocked` | Do RPC cập nhật, app chỉ đọc |
| `activity_days` | `child_id`, `local_date`, `minutes`, `lessons_completed`, `is_rest_day` | Chuỗi ngày, giới hạn phút. `minutes` là thời gian trong bài (tổng `duration_s`, mỗi lượt ≤ 60 phút), không phải thời gian dùng app |
| `usage_days` *(17/12, SK-185)* | `child_id`, `local_date`, `install_id`, `seconds_total`, `seconds_lesson`, `updated_at`; PK `(child_id, local_date, install_id)` | Giây app ở foreground theo hồ sơ, ngày (múi giờ hồ sơ) và máy, cộng dồn, ghi qua `submit_usage` bằng `GREATEST`; không lưu phiên hay giờ; giữ 90 ngày; chỉ tài khoản phụ huynh gửi. Báo cáo phụ huynh cộng mọi máy |
| `child_collectibles` | `child_id`, `collectible_id`, `source_lesson_id`, `earned_at`, `seen_at` | Thẻ sưu tầm, cờ "Mới" |
| ~~`child_badges`~~ | — | *(đổi 01/12/2026, SK-086)* Không tạo ở MVP: huy hiệu mạch tính lại từ `lesson_progress` + danh mục (chủ đề đã xong theo `strand`) |
| `vocab_progress` | `child_id`, `term_id`, `status` (new · review · known), `seen_count`, `last_seen_at`, `next_review_at` | `next_review_at` dùng ở GĐ 2 |
| ~~`weekly_challenges`~~ | — | *(đổi 01/12/2026, SK-086)* Không tạo ở MVP: thử thách tuần ngoài MVP |
| `billing_entitlements` | `owner_id`, `entitlement` (premium), `product_id`, `store` (app_store · play_store), `status`, `period` (month · year), `expires_at`, `original_transaction_id`, `updated_at` | Ghi bởi webhook, app chỉ đọc |
| `billing_events` | `id`, `source`, `payload jsonb`, `received_at`, `processed_at` | Lưu thô để đối soát |
| `analytics_events` | `id`, `owner_id`, `child_id`, `name`, `props jsonb`, `occurred_at`, `app_version`, `platform` | Bảng thường, xoá dòng cũ hơn 180 ngày bằng cron; partition khi vượt vài chục triệu dòng |
| `app_config` | `key`, `value jsonb`, `min_app_version` | Cờ tính năng, thông báo bảo trì, và `rules.<age_group>` |
| `rate_counters` | `owner_id`, `bucket`, `window_start`, `count` | Đếm cho giới hạn tốc độ trong RPC |

**`rules` có một nguồn:** MVP là file `content/rules.json` trong repo (GĐ 2 chuyển vào `cms_age_groups.rules`); lúc publish, CLI chép sang `app_config` (`rules.<age_group>`, RPC đọc ở đây) và vào manifest (app đọc để tính tạm). Hai bản chỉ là bản sao của cùng một lần publish.
- *(1/11, Duy chốt SK-026)* Mỗi nhóm có thêm `authoring`: luật soạn quiz theo nhóm, gồm format dùng ở Quiz và Khởi động, số lựa chọn, hình bắt buộc, phân bổ DOK, số câu misconception, số format tối thiểu, số từ EN mỗi câu. `content-cli` đọc khoá này (B8.0).
- GĐ 2 thêm `presentation` (cách hiện quiz theo nhóm), nếu ios-dev đồng ý làm theo tham số.
- App và RPC bỏ qua khoá lạ, nên thêm khoá không ảnh hưởng bản đang chạy.

View tổng hợp (security invoker): `child_stats` (tổng sao, XP, chuỗi hiện tại), ~~`parent_weekly_report` (tuần ISO theo múi giờ hồ sơ)~~ *(17/12, SK-185: không làm view; báo cáo là RPC `get_parent_report`, kỳ 7/30 ngày lăn theo múi giờ hồ sơ)*. KPI nội bộ ở MVP là vài câu SQL lưu trong `docs/`, chưa cần view riêng.

### B5.4 RLS (tóm tắt)

- `child_profiles` và mọi bảng con: `owner_id = auth.uid()` (bảng con join qua `child_profiles`). Anonymous user cũng là role `authenticated`, nên cùng một policy dùng cho cả khách và phụ huynh.
- Ghi vào `lesson_attempts`, `lesson_progress`, `activity_days`, `child_*` **chỉ qua RPC** (không grant INSERT/UPDATE trực tiếp), để luật tính sao không bị app sửa.
- `billing_entitlements`: app chỉ SELECT dòng của mình; chỉ `service_role` (webhook) được ghi.
- Bảng `cms_*`: chỉ user có dòng trong `cms_staff`; quyền theo `role`.
- `analytics_events`: app chỉ INSERT qua RPC `log_events` (giới hạn kích thước `props`), không SELECT.
- **Giới hạn tốc độ và chống lạm dụng:** Postgres không có rate limit sẵn, nên các RPC ghi (`submit_attempts`, `log_events`, `create_child_profile`) đếm trong `rate_counters` theo `owner_id` và cửa sổ 1 giờ, vượt ngưỡng thì trả `rate_limited`. Supabase giới hạn đăng nhập ẩn danh 30 lần/giờ/IP mặc định — phải nâng cho Wi-Fi trường và trung tâm. Cron hằng tuần xoá user ẩn danh không có hồ sơ hoặc không hoạt động > 90 ngày (Supabase không tự dọn).

### B5.5 Hàm (RPC) chính

| RPC | Việc làm |
| --- | --- |
| `create_child_profile(p_display_name, p_avatar, p_grade, p_language_mode)` | Kiểm tra giới hạn hồ sơ đang hoạt động theo loại tài khoản. *(17/12, SK-182)* Số lấy từ `app_config.profile_limits` (`{"guest": 1, "parent": 2}`, thiếu khoá thì mặc định 1/2); loại tài khoản đọc từ `auth.users.is_anonymous` (không theo claim JWT, vì JWT cũ còn `is_anonymous = true` tới lần làm mới token sau khi liên kết email). Premium về sau thêm khoá riêng. Vượt → `profile_limit`. Map lớp → nhóm tuổi |
| `list_child_profiles()` *(17/12, SK-182)* | Hồ sơ đang hoạt động của tài khoản (theo `created_at`), kèm `is_guest`, `limit`; máy thứ hai và màn "Ai đang học?" đọc từ đây, rồi gọi `get_home` cho từng hồ sơ |
| `update_child_profile(p_child_id, p_patch jsonb)` | Tên, avatar, lớp, chế độ ngôn ngữ, giọng đọc, giới hạn phút |
| `archive_child_profile(p_child_id)` | Ẩn hồ sơ (giữ dữ liệu, không tính vào giới hạn). *(17/12, SK-183)* Thêm `restore_child_profile(p_child_id)` (chỉ khi còn chỗ, không thì `profile_limit`) và `delete_child_profile(p_child_id)` (chỉ hồ sơ đã ẩn, xoá theo cascade). Chỉ tài khoản, khách → `needs_account`. Hồ sơ đã ẩn vẫn nhận `submit_attempts`; `list_child_profiles` thêm khoá `archived` |
| `delete_my_account()` *(17/12, SK-183)* | Xoá user của `auth.uid()`, dữ liệu con theo `ON DELETE CASCADE`. Tài khoản có email cần `amr` mã email ≤ 10 phút (không thì `reauth_required`); khách không cần. Thay Edge Function `delete-account` nếu staging xác nhận RPC xoá được `auth.users` |
| `create_merge_ticket()`, `merge_guest(p_ticket, p_mode, p_target_child_id)` *(17/12, SK-183)* | Gộp hồ sơ khách khi đăng nhập tài khoản có sẵn, không phải giữ hai JWT: khách tạo phiếu dùng một lần (15 phút, server lưu sha256), tài khoản dùng phiếu với `new` (đổi chủ hồ sơ, cần còn chỗ), `into` (chuyển attempt vào hồ sơ có sẵn, sao lấy cao nhất rồi tính lại) hoặc `discard`; xong thì xoá user khách. Idempotent theo phiếu. Thay Edge Function `merge-guest` |
| *(17/12, SK-183)* mọi RPC | User của JWT không còn trong `auth.users` (đã xoá ở máy khác, JWT cũ còn hạn) → `account_not_found`; app coi như đăng xuất |
| `submit_attempts(p_attempts jsonb)` | Nhận 1..n lần làm bài từ hàng đợi offline, idempotent theo `id`. Trong một transaction: ghi attempt + answers → tính lại `lesson_progress` (sao), `activity_days`, chuỗi ngày, XP, thẻ → trả về phần thưởng chốt cho từng attempt. *(đổi 01/12/2026, SK-086)* Bỏ huy hiệu và thử thách tuần khỏi bước ghi: huy hiệu mạch suy ra lúc đọc, không lưu |
| `get_home(p_child_id)` | Tiến độ cho hành trình (sao từng bài, bài học gần nhất), chuỗi ngày, sao (*(01/12/2026, SK-086)* bỏ thử thách tuần), **số phút đã học hôm nay** (để máy thứ hai áp đúng giới hạn), cờ ôn nhanh, `locked_reason` của hồ sơ. *(9/11)* Không khoá bài theo tiến độ; trước đây ghi "khoá/mở theo thứ tự và quyền". Server chưa có danh mục, nên app ghép danh mục với tiến độ để chọn bài gợi ý tiếp theo (SK-021 đã trả `last_lesson_id` và `lessons[]`, không có `next_lesson_id`). Quyền Premium chỉ dùng khi gói trả phí bật lại |
| `get_warmup_items(p_child_id, p_lesson_id)` | Chọn 2–3 câu khởi động theo lịch giãn cách (1 ngày · 1 tuần · 1 tháng) từ các bài đã học |
| `set_vocab_status(p_child_id, p_term_id, p_status)` | "Đã nhớ" / "Ôn lại" |
| ~~`get_parent_report(p_child_id, p_week_start)`~~ `get_parent_report(p_child_id, p_range)` *(17/12, SK-185)* | `p_range` `7d` · `30d`, lăn tới hôm nay theo múi giờ hồ sơ. Chỉ chủ hồ sơ, chỉ tài khoản phụ huynh (khách → `needs_account`); cổng `app_config.parent_report_gate` = `premium` mà `has_premium` false → `premium_required` (cờ thiếu/lạ coi là `premium`; `has_premium` tạm luôn false tới SK-088). Trả số và id: `days` (phút dùng app, phút trong bài, lượt bài mỗi ngày), `totals`, `previous` (kỳ trước), `streak`, `lessons` (sao, lần đầu xong trong kỳ), `items` (câu quiz đúng ngay lần đầu), `usage_since`. App ghép với `syllabus.json` + `report-index.json` để ra chữ (mục tiêu, từ mới, nên ôn, ba loại câu thay DOK) |
| `submit_usage(p_usage jsonb)` *(17/12, SK-185)* | 1..62 phần tử `{child_id, local_date, install_id, seconds_total, seconds_lesson}`, mỗi phần tử là tổng cộng dồn của máy đó trong ngày; upsert `GREATEST` nên gửi lại không cộng trùng; `local_date` trong [hôm nay − 35, hôm nay + 1]; khách → `needs_account`; không xét cờ cổng; dọn dòng > 90 ngày của hồ sơ vừa ghi |
| `log_events(p_events jsonb)` | Ghi analytics theo lô |
| `get_entitlement()` | Trạng thái Premium của tài khoản hiện tại. *(17/12, SK-185)* Server dùng hàm nội bộ `has_premium(p_user_id)` (tạm `false`, SK-088 thay thân hàm đọc `billing_entitlements`) cho các cổng như `parent_report_gate` |

Quy tắc tính toán lấy tham số từ `rules` (ngưỡng đạt, khoảng ôn để thành thạo, số ngày nghỉ mỗi tuần) để đổi quyết định 4/6 ↔ 5/6 mà không cần ra bản app. Chuỗi ngày: một ngày tính là "đã học" khi có ít nhất 1 bài hoàn thành theo `local_date`; mỗi tuần ISO được 1 ngày nghỉ không làm đứt chuỗi.

## B6. Lớp API

App nói chuyện với backend qua 3 kênh:

1. **PostgREST + RPC** (Supabase SDK): đọc dữ liệu theo RLS, ghi qua RPC ở B5.5.
2. **Storage + CDN:** tải manifest, gói free và asset trực tiếp; gói premium qua URL ký. *(6/12, Duy chốt R2, SK-121)* Manifest, gói free và asset tải thẳng từ Cloudflare R2 (URL công khai, `GET` file tĩnh, không query, không header định danh); chỉ gói premium (khi bật lại) qua Supabase Storage.
Gói premium không cần Edge Function riêng: bucket `content-premium` để riêng tư và dùng **Storage RLS** (policy `SELECT` cho `authenticated` khi `billing_entitlements` của `auth.uid()` đang `active`/`grace`); app tải bằng token của user. Đổi lại so với bản đầu (28/10): bỏ `content-url`.

3. **Edge Functions (Deno)** cho việc cần secret, gọi dịch vụ ngoài, hoặc thao tác nhiều user:

| Edge Function | Gọi từ | Việc làm |
| --- | --- | --- |
| `billing-webhook` | RevenueCat (hoặc App Store Server Notifications v2 + Google RTDN) | Xác thực chữ ký → ghi `billing_events` → cập nhật `billing_entitlements` |
| ~~`merge-guest`~~ | App | Khi phụ huynh đăng nhập tài khoản đã có trên máy đang có dữ liệu khách: chuyển hồ sơ/tiến độ của user khách sang tài khoản (gộp vào hồ sơ có sẵn hoặc thêm mới nếu còn chỗ). *(đổi 17/12, SK-183)* Làm bằng RPC `create_merge_ticket` + `merge_guest` (B5.5), không cần Edge Function vì không cần secret và phiếu gộp tránh được việc giữ hai JWT |
| `delete-account` (đường lui) | App (Góc phụ huynh) | Xoá tài khoản và mọi dữ liệu con (bắt buộc theo App Store 5.1.1(v) khi app cho tạo tài khoản). *(đổi 17/12, SK-183)* Làm bằng RPC `delete_my_account` (B5.5); Edge Function chỉ dùng nếu staging cho thấy RPC không xoá được `auth.users`. Khi bật Premium: huỷ liên kết RevenueCat; khi có Sign in with Apple (SK-184): thu hồi token Apple, việc này cần secret nên phải là Edge Function |
| `export-data` | App (Góc phụ huynh) | Xuất dữ liệu của gia đình — GĐ 2; MVP xử lý yêu cầu này thủ công qua email hỗ trợ |

Việc của khâu soạn nội dung (publish gói, sinh TTS, soạn nháp bằng Claude) ở MVP là **CLI chạy trên máy Duy** với `service_role` key trong biến môi trường cục bộ; GĐ 2 chuyển vào route handler của CMS. Không bao giờ mở ra cho app.

Hợp đồng API được ghi trong `docs/api/rpc.md` (giống `docs/api/crm-rpc.md` ở ise_center); mọi RPC mới hoặc đổi chữ ký phải cập nhật tài liệu và giữ chữ ký cũ cho tới khi bản app cũ hết dùng.

## B7. Lớp ứng dụng mobile

### B7.1 Kiến trúc chung (giống nhau ở 2 nền tảng)

```
UI (SwiftUI / Compose)
  └─ Feature (ViewModel: state + intent, một chiều)
       └─ Domain (engine thuần, không I/O — test bằng vector chung)
            └─ Data (Repository)
                 └─ Platform (Supabase SDK, SQLite, Storage, Audio, Billing, Keychain)
```

| Module | Nội dung |
| --- | --- |
| `DesignSystem` | Tokens style E; thành phần giấy: PaperCard, TornEdgeCard, TwoLayerButton, PaperDisc, Seal, Cartouche, PaperTag, ProgressSquares, BottomNavStrip; motion presets |
| `ContentModel` | Model sinh từ JSON Schema |
| `ContentKit` | Tải và cache manifest, gói, asset; kiểm `sha256`; chọn phiên bản |
| `LessonPlayer` | Chạy một bài theo các bước; registry `type → renderer` cho block học, mini-game, quiz |
| `MiniGames` | `ExploreGroups`, `HotspotImage`, `TimelineSlider`, `SortIntoGroups`, `BuildTray`, `FairTest` |
| `QuizEngine` | Chấm từng dạng câu, gợi ý, giải thích, thứ tự câu |
| `Rewards` | Hiển thị sao, XP, thẻ, huy hiệu; tính tạm trước khi server chốt |
| `Profiles` | Chọn hồ sơ, tạo/sửa hồ sơ, giới hạn số hồ sơ |
| `Account` | Chế độ khách, đăng ký/đăng nhập phụ huynh, gộp dữ liệu khách |
| `Billing` | RevenueCat, màn chọn gói, khôi phục giao dịch |
| `ParentArea` | Cổng phụ huynh (câu đố), PIN, báo cáo tuần, cài đặt từng bé. *(17/12, SK-185)* Báo cáo 7/30 ngày theo hồ sơ; `UsageTracker` đếm giây foreground theo hồ sơ (không tính Góc phụ huynh, các màn Account, onboarding; dừng sau 5 phút không chạm), ngày theo múi giờ hồ sơ |
| `Sync` | Hàng đợi attempt/answers/events, thử lại có backoff |
| `Audio` | Phát audio EN và VI của câu, từ, gợi ý; nối tiếp EN → VI theo `rules`; tải trước clip của bước kế tiếp |
| `Analytics` | Ghi sự kiện vào hàng đợi, gửi theo lô |

### B7.2 Engine dùng chung và test vector

Các luật phải cho cùng kết quả trên 2 nền tảng: chấm quiz từng dạng, tính sao/XP tạm, chuỗi ngày có ngày nghỉ, ràng buộc mâm cơm cân bằng, chấm thí nghiệm công bằng, chọn câu khởi động. `packages/content-schema/test-vectors/*.json` chứa input + output mong đợi; test Swift và Kotlin cùng đọc bộ này. Server dùng cùng vector trong pgTAP cho phần chốt.

### B7.3 iOS

- **iOS làm trước** (chốt 28/10); Android bắt đầu khi iOS vào beta, dùng lại schema, engine, test vector và tokens.
- Swift 6, SwiftUI, iOS 17+ (đề xuất nâng từ 16 để dùng `@Observable` và `NavigationStack` ổn định; iPad cùng mức). Swift Concurrency.
- **Universal app iPhone + iPad từ sprint 1** (B7.10): một target, một codebase, layout theo size class.
- Swift Packages theo module ở B7.1; app target mỏng.
- Lưu trữ: SQLite qua GRDB (hàng đợi sync, cache tiến độ); file gói/asset trong `Application Support`.
- Supabase: `supabase-swift` (Auth, PostgREST, Functions, Storage).
- Âm thanh: `AVAudioPlayer`/`AVAudioEngine`; session `.ambient` để không cắt nhạc của máy khi không cần.
- Đăng nhập: Sign in with Apple (AuthenticationServices), Google Sign-In, email OTP. *(17/12, SK-182)* MVP: email + mã 6 số trước (`updateUser` + `verifyOTP` `email_change` để liên kết vào user khách; `signInWithOTP(shouldCreateUser: false)` + `verifyOTP` `email` ở máy thứ hai). Apple khi có Developer Program (SK-183). Không Google.
- Bí mật: PIN phụ huynh (hash + salt) trong Keychain.
- Phân phối: TestFlight; Kids Category trên App Store (xem B12).

### B7.4 Android

- Kotlin, Jetpack Compose, minSdk 26, targetSdk mới nhất. Coroutines + Flow.
- Gradle multi-module `core-designsystem`, `core-content`, `core-data`, `feature-lesson`, `feature-parent`…; Hilt cho DI.
- Lưu trữ: Room; DataStore cho cài đặt; file gói trong `filesDir`.
- Supabase: `supabase-kt` — thư viện cộng đồng, Supabase ghi rõ không phải thư viện chính thức và gần như một người bảo trì (rủi ro ở B17); bọc sau một interface `BackendClient` để thay được bằng PostgREST/Auth REST thuần nếu cần.
- Âm thanh: Media3 ExoPlayer.
- Đăng nhập: Credential Manager (Google), Sign in with Apple qua web flow của Supabase, email OTP.
- Bí mật: PIN trong EncryptedSharedPreferences / Keystore.
- Hiệu năng máy rẻ: không dùng filter/blur lúc chạy; bóng và vân giấy vẽ sẵn vào ảnh (đúng rủi ro đã ghi ở style E); đo trên một máy Android tầm 3–4 triệu đồng.

### B7.5 Design system và motion

- `packages/design-tokens/tokens.json` là nguồn: màu (điệp `#F0E6CF`, giấy `#FBF6EA`, than tre `#1E1B18`, đỏ son `#A93A27` (nút chính), lá tre `#3F7A33` (chỉ để báo đúng, Duy chốt 29/10), vàng hoè `#E2A52A`, gỉ đồng `#3B6E6A`, chàm `#2E4A6E`…), chữ (Phudu, Be Vietnam Pro — đóng gói font trong app, không tải từ mạng), bán kính theo nhóm tuổi, vùng chạm tối thiểu (72/56/48), bóng giấy.
- Motion: chuyển bộ CSS trên canvas sang preset native. `lay` (đặt giấy, ~460 ms), `stamp` (đóng triện, ~520 ms), `rise` (tờ giấy trượt lên, ~440 ms), `pop`, `slide`, `grow`, `flip` (lật thẻ 3D), `fall` (giấy vụn, chỉ màn Thưởng). Quy tắc giữ nguyên: mỗi màn 1 lượt hiện, tối đa 1 chuyển động lặp, sai không rung.
- Giảm chuyển động: đọc `accessibilityReduceMotion` (iOS) / `ANIMATOR_DURATION_SCALE = 0` hoặc cài đặt trong app (Android) → tắt hết preset.
- Canvas thiết kế là spec trực quan; khi có thay đổi lớn ở thiết kế, cập nhật tokens trước rồi mới tới code.

### B7.6 Điều hướng (theo 17 màn Discoverer)

`Launch` → (chưa có hồ sơ) `Welcome → ProfileSetup` · (≥ 2 hồ sơ) `ProfilePicker` · (1 hồ sơ) `Home`.
`Home` → `Topic` → `Lesson(warmup → learn → play → quiz → recap → reward)`; tab `Cards`, `Badges`, `Words`; `Unlock(child → gate) → Signup(account → otp → plans → done)`; avatar → `ProfilePicker`; `ParentArea(pin → report | family)`.
Thoát giữa bài: lưu điểm dừng theo bước để mở lại đúng chỗ.
*(16/11, SK-047)* `recap` (Tổng kết bài, 2 màn) nằm giữa câu Quiz cuối và `reward`. Bài được lưu (lịch sử, hàng đợi sync) khi vào `recap`, không phải khi vào `reward`; thoát ở `recap` thì lần mở sau là lượt mới. Câu `warmup` và `quiz` của Discoverer có nút gợi ý; đây không phải bước riêng (B4.4).
*(17/12, SK-182)* `Welcome` có lối "Đã có tài khoản? Đăng nhập" → `gate → email → otp` → tải hồ sơ → `ProfilePicker` (2 hồ sơ) · `Home` (1) · `ProfileSetup` (0). Nhánh `Signup` không qua `plans` khi gói trả phí tắt. Mục Tài khoản (đăng ký, thêm hồ sơ, đăng xuất) sau cổng phụ huynh; bé đổi hồ sơ ở `ProfilePicker` không qua cổng.
*(17/12, SK-185)* `ParentArea(gate → report(list → child) | family)`: Báo cáo nằm trong Góc phụ huynh trên máy của bé, không có chế độ riêng cho máy bố mẹ; khách vào Báo cáo thấy lời mời đăng ký; cổng `premium_required` hiện màn khoá.
*(9/11)* `Home` hiện mọi chủ đề của nhóm theo danh mục và cho xem 2 nhóm còn lại; `Topic` hiện mọi bài, bài chưa soạn bấm vào thì báo nhẹ "Chưa có nội dung", không vào `Lesson`. Không có khoá theo tiến độ. Nhánh `Unlock → Signup` chỉ dùng khi gói trả phí bật lại; bản test không có.

### B7.7 Đồng bộ và offline

- Mọi lần làm bài tạo `attempt_id` (UUID v4) và ghi SQLite ngay; hàng đợi gửi `submit_attempts` khi có mạng, backoff mũ, gửi lại an toàn vì idempotent.
- Phần thưởng hiện ngay theo engine local; khi server trả kết quả chốt khác (hiếm), cập nhật lặng lẽ, không thu hồi hiệu ứng đã chạy.
- Giới hạn phút mỗi ngày: máy cộng đồng hồ phiên với số phút server trả trong `get_home` (đã gồm máy khác), nên hai máy cùng một hồ sơ vẫn chung một giới hạn; hết giờ thì hiện màn "nghỉ thôi" thân thiện, cho học xong bước đang dở.
- Mở app trên máy mới sau khi đăng nhập: kéo `lesson_progress`, `activity_days`, `child_*`, `vocab_progress` về (các RPC `get_*`); attempt dở dang không đồng bộ giữa máy. *(17/12, SK-182)* Server hiện chỉ có `lesson_progress`, `lesson_attempts`, `activity_days`; máy mới gọi `list_child_profiles` rồi `get_home` từng hồ sơ. Phần chỉ có trên máy (ví dụ từ vựng đã nhớ) không sang máy mới; bảng đầy đủ ở SK-182.
- *(17/12, SK-182)* **Đăng xuất:** gửi hết hàng đợi trước (còn bài chưa gửi thì hỏi), `signOut(scope: .local)` để máy kia vẫn đăng nhập, xoá dữ liệu tài khoản khỏi máy (giữ gói nội dung), về `Welcome` như khách mới.
- *(17/12, SK-185)* **Thời gian dùng app:** app giữ tổng giây cộng dồn theo `(childId, local_date)` của máy này (35 ngày), gửi `submit_usage` lúc vào nền, sau `submit_attempts`, lúc mở app và trước khi mở báo cáo; mất mạng thì giữ, gửi lại an toàn nhờ `GREATEST`. Khách chỉ đếm trên máy, đăng ký xong mới gửi. Đăng xuất, xoá tài khoản xoá file đếm cùng dữ liệu tài khoản.
- **Gỡ app:** iOS giữ session ẩn danh trong Keychain nên cài lại vẫn thấy tiến độ; Android mất session → tiến độ khách mất (vẫn còn trên server nhưng không có cách nhận lại). Góc phụ huynh ở chế độ khách nói rõ điều này và nhắc đăng ký (PRD mục 6, câu hỏi mở).
- MVP cần mạng để tải chủ đề lần đầu; GĐ 2 cho tải trước cả chủ đề.

### B7.10 iPad và responsive (chốt 28/10: làm cùng lúc với iPhone)

Thiết kế gốc là 390×844. Trên iPad không phóng to màn điện thoại, mà sắp lại theo size class:

| Tình huống | Cách bố trí |
| --- | --- |
| iPhone (compact width) | Đúng như canvas 390×844; iPhone lớn thêm khoảng trắng theo lưới, không giãn chữ |
| iPad dọc và iPad ngang, Split View 1/2 (regular width) | Nội dung bài học đặt trong **khung giấy tối đa ~600pt** canh giữa, hai bên là nền điệp; mini-game và quiz tận dụng chiều ngang: lưới lựa chọn 3–4 cột thay vì 2, mâm cơm và khay xếp nhóm rộng hơn, hình minh hoạ to hơn nhưng không vượt 1,5× |
| Trang chủ, Bộ thẻ, Huy hiệu, Từ vựng trên iPad | Hai cột: cột trái là điều hướng/hành trình, cột phải là nội dung (`NavigationSplitView` ở regular, `TabView` ở compact) |
| Góc phụ huynh trên iPad | Báo cáo và Hồ sơ hiện cạnh nhau |
| iPad Slide Over và Split View 1/3 (compact width) | Dùng bố cục iPhone |
| Xoay màn hình | iPhone khoá dọc; iPad hỗ trợ cả hai chiều, layout đổi theo size class, không theo góc xoay |

Quy tắc kỹ thuật:
- Mọi màn nhận `horizontalSizeClass` và một `LayoutMetrics` (bề rộng khung giấy, số cột, cỡ chữ, vùng chạm) tính từ tokens; không hard-code 390.
- Vùng chạm tối thiểu giữ theo nhóm tuổi (72/56/48pt), không co lại trên iPad; chữ dùng Dynamic Type có trần.
- Asset xuất @2x và @3x đủ cho iPad; hình minh hoạ là SVG giấy cắt nên có thể xuất thêm cỡ lớn cho khung ~600pt.
- Test: snapshot cho 3 kích thước (iPhone SE, iPhone 15, iPad 11") × 2 hướng trên iPad × 3 nhóm tuổi; Split View 1/3 và 1/2 trên iPad.
- Thiết kế: canvas thêm một bản iPad (regular width) cho 4 màn đại diện — Trang chủ, Học, Chơi, Quiz — trước sprint 2; các màn khác suy ra từ quy tắc trên.

### B7.8 Trợ năng và an toàn cho trẻ

- VoiceOver/TalkBack: nhãn lấy từ `alt` và `label` của nội dung; thứ tự đọc theo thứ tự hiện.
- Dynamic Type có giới hạn trên để không vỡ bố cục giấy; tương phản chữ ≥ 4.5:1 đã tính trong tokens.
- Cổng phụ huynh (câu đố ngẫu nhiên) trước: mua hàng, link ra ngoài, Góc phụ huynh khi chưa đặt PIN, cài đặt hệ thống.
- Không có chat, không nội dung do người dùng tạo, không link mạng xã hội.

### B7.9 Ngôn ngữ giao diện app

Chữ của giao diện (nút, Góc phụ huynh, thông báo lỗi, email OTP, store listing) tách khỏi nội dung bài: tài nguyên chuỗi EN và VI trong app (`Localizable.xcstrings`, `strings.xml`). Chế độ ngôn ngữ của hồ sơ quyết định phần bài học; ngôn ngữ giao diện theo ngôn ngữ hệ điều hành, phụ huynh đổi được trong Góc phụ huynh (trường quốc tế cần EN). Store listing có cả hai ngôn ngữ.

## B8. Pipeline nội dung: MVP bằng markdown + CLI, CMS ở GĐ 2

**Quyết định 28/10:** CMS Next.js lùi sang GĐ 2. Ở MVP, nội dung sống trong repo và đi qua một CLI.

### B8.0 MVP: `tools/content-cli` (Node/TypeScript)

| Lệnh | Việc làm |
| --- | --- |
| `validate` | Parse `content/<age_group>/<topic>/<nn>-<lesson>.md` (frontmatter + các mục theo khung của biên tập) → JSON theo `packages/content-schema`; kiểm quy tắc quiz theo nhóm tuổi (DOK, số lựa chọn, câu 1 DOK 1, 1 câu misconception), đủ `en`/`vi`, đủ `alt`; báo lỗi theo file và dòng. *(1/11, Duy chốt SK-026)* Luật theo tuổi đọc `rules.<age_group>.authoring`, gồm cả format được dùng và hình bắt buộc của Explorer; mã lỗi ở SK-026. Làm ngay ở GĐ 0 cho cả 3 nhóm với 6 format v1: chạy trên JSON trước, chạy cả trong `build`, rồi dùng lại khi có parser markdown. *(2/11, Duy giao SK-027)* Parser làm ngay: `validate` nhận thẳng file và thư mục markdown, báo `<file>:<dòng> <pointer> [<mã>]`; thêm `import` (ghi JSON vào `content/.build/json/` cho `tts` và `build`) và `ids` (điền id còn trống). *(9/11, SK-030)* Kiểm cả `content/syllabus.json`: đúng schema; `key` và `number` duy nhất, liên tiếp; mọi `topic_id`, `lesson_id` trỏ tới nội dung có thật trong `content/` và `lesson_id` thuộc đúng chủ đề |
| `tts` | Sinh clip còn thiếu: EN bằng **Kokoro** chạy local, VI bằng nhà cung cấp chọn ở B9; đặt tên theo hash nội dung + giọng; cache trong `content/.audio/` (gitignore) |
| `assets` | Xuất SVG từ canvas Claude Design sang WebP, tính hash |
| `build` | Gộp thành `pack.json` + manifest cho một chủ đề, kiểm `min_app_version`. *(9/11)* Đóng danh mục syllabus vào gói hoặc manifest: làm khi có CMS, ngoài phạm vi SK-030 |
| `publish` | Upload gói và asset lên Storage (`content-public` hoặc `content-premium`), ghi `content_publishes`, chép `content/rules.json` sang `app_config`, cập nhật manifest; có `--rollback <version>`. *(6/12, Duy chốt R2, SK-123)* Gói free và asset đẩy lên Cloudflare R2 qua API S3, secret đọc từ `tools/content-cli/.env` (`R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET`, `R2_PUBLIC_BASE_URL`); thứ tự asset → `files.json` + `pack.json` → manifest; có `--dry-run`, `--out-dir`, upload thật cần `--confirm`. `build` xuất `bundle/` (đóng sẵn trong app) và `remote/` (đẩy R2) |
| `draft` | Tuỳ chọn: gọi Claude API tạo nháp markdown có cờ `ai_draft: true` (B8.1) |

- **Review và duyệt:** biên tập mở pull request; Duy (hoặc người duyệt chuyên môn) review trên GitHub; CI chạy `validate`; merge vào `main` = "approved"; `publish` chạy tay từ `main`. Lịch sử duyệt là lịch sử git.
- **Bảng DB ở MVP:** chỉ `content_publishes` (thay cho `cms_publishes`) và `app_config`. Toàn bộ bảng `cms_*` ở B5.2 là **GĐ 2**; khi đó CMS nhập từ markdown (id đã có trong frontmatter nên không mất liên kết tiến độ).
- **Xem trước:** ở sprint 2 trở đi bằng app TestFlight / Play internal trỏ vào staging; trước đó biên tập xem JSON đã validate.

### B8.2 GĐ 2: CMS Next.js

- Next.js 15 (App Router) + Tailwind 4 + TanStack Query + zod, `@supabase/ssr`, deploy Vercel (Pro, vì mục đích thương mại); cùng bộ công cụ như admin ở ise_center.
- Đăng nhập nhân sự bằng Supabase Auth (email), quyền theo `cms_staff.role`.

| Màn CMS | Chức năng |
| --- | --- |
| Syllabus | Cây nhóm tuổi → chủ đề → bài; kéo thả thứ tự; mức, mạch, rubric độ khó, tiên quyết, cờ free. *(9/11)* Nhập từ `content/syllabus.json`, gồm bài chưa soạn và mã lesson Oak; thứ tự theo danh mục đã duyệt, mức chỉ để tham khảo |
| Soạn bài | Mục tiêu "I can…", 3 ý chính, từ vựng, misconception; trình dựng block học và mini-game theo registry; nhập từ markdown |
| Soạn quiz | 6 câu + câu khởi động; cảnh báo khi lệch quy tắc nhóm tuổi |
| Thư viện media | Upload hình/audio, alt song ngữ, nguồn và giấy phép, xem asset dùng ở đâu |
| Xem trước | Render bài trên web bằng cùng JSON, dùng design tokens và bộ motion CSS của canvas; khung 390×844 |
| Duyệt | Bình luận theo block, chuyển trạng thái, lịch sử |
| Publish | Cùng pipeline với CLI (dùng chung code trong `packages/content-pipeline`), thêm nút rollback |

### B8.1 Soạn nháp bằng Claude API

- MVP: lệnh `content-cli draft` chạy trên máy Duy; GĐ 2: route handler của CMS. Dùng `@anthropic-ai/sdk`; key trong biến môi trường, không bao giờ ở client.
- Model mặc định `claude-opus-5-5` với adaptive thinking, đặt `effort` tường minh (mặc định của model là `medium`; thử `high` cho câu DOK 3 và misconception). Streaming vì đầu ra dài.
- Đầu ra có cấu trúc: dùng structured outputs (`messages.parse()` với schema zod của bài/quiz) để nhận JSON đúng schema; `validate` chạy lần nữa trước khi lưu.
- Prompt caching: phần ổn định đặt trước và gắn `cache_control` — hướng dẫn soạn, template bài, quy tắc nhóm tuổi, bài mẫu *Đất và nước trên Trái Đất* (Discoverer #1 bài 1; từ 22/11, thay "Thức ăn cho ta những gì?" đã lưu kho, A5); phần thay đổi (chủ đề, mục tiêu, ghi chú của biên tập) đặt sau. Không đưa giờ hay id thay đổi vào phần đầu.
- Bật server-side fallback (`fallbacks: "default"` kèm beta header `server-side-fallback-2026-07-01`) và xử lý `stop_reason: "refusal"` để biên tập viên thấy lỗi rõ ràng thay vì JSON rỗng.
- Soạn hàng loạt cả chủ đề: dùng Message Batches (rẻ hơn 50%, không cần chờ).
- Mọi bản nháp gắn cờ `ai_draft = true` và chỉ qua được `in_review` khi có người sửa và duyệt (PRD: không dùng thẳng output cho trẻ). Lưu prompt + phiên bản template + model vào frontmatter của file nháp (GĐ 2: `cms_reviews`) để truy vết.

## B9. Pipeline media và âm thanh

- **Hình:** hoạ sĩ vẽ trên **Claude Design** (28/10, chốt dùng Claude Design cho toàn bộ thiết kế): mỗi hình là một artboard SVG giấy cắt trong `design/play-ui/project/`, cùng filter `paperE` và bảng màu style E; xuất bằng script sang WebP (bóng và vân giấy nướng sẵn vào ảnh) ở @2x/@3x, Android theo density. Xuất WebP @3x (iOS dùng @2x/@3x, Android theo density) với bóng và vân giấy vẽ sẵn; ảnh nền dài dùng lại tile vân giấy. Đặt tên theo hash khi upload.
- **Animation minh hoạ** (GĐ 2; *sửa 20/12, Duy cho làm thử trước, [SK-188](docs/backlog/SK-188-motion-scene-pilot.md)*):
  - Cảnh động là **dữ liệu trong gói nội dung** (block `motion_scene`, B4.2): lớp hình giấy cắt của designer xuất theo pipeline hình ở trên (nền trong suốt), hoặc hình nguyên thuỷ có tên do app vẽ bằng màu tokens; keyframe theo một biến `t`; mốc lời đọc EN/VI sinh clip bằng `content-cli tts` như mọi lời đọc khác.
  - App iOS vẽ bằng SwiftUI; Android về sau đọc cùng dữ liệu.
  - **Không dùng Lottie hay Rive** (bỏ hướng "cân nhắc Lottie hoặc Rive" ghi trước 20/12), vì thêm phụ thuộc bên thứ ba, khó giữ style E, khó làm song ngữ và khớp lời đọc theo mốc, và `validate` không kiểm được. Video timelapse cũng bị loại: nặng, bé không điều khiển được.
  - Làm thử 3 cảnh Discoverer. Mở rộng tới đâu, Duy quyết sau bản thử.
  - MVP ngoài 3 cảnh này vẫn chỉ dùng motion UI native.
- **Audio EN — Kokoro (chốt 28/10):** Kokoro-82M v1.0, Apache-2.0 (dùng thương mại được), chạy offline trên CPU qua `kokoro-onnx` (nhanh gấp 2–5 lần thời gian thật trên laptop), gọi từ `content-cli tts`. **Giọng chốt `af_heart`** (nữ Mỹ; Duy nghe duyệt 28/10 trên bài 1). Không có giọng trẻ con. Runtime thực tế là `kokoro-js` trong Node thay cho `kokoro-onnx`, model fp32 ghim phiên bản (SK-014). Hạn chế phải xử lý trong CLI: không SSML, số và năm đọc sai kiểu → chuẩn hoá số thành chữ trước khi sinh; viết tắt bị đánh vần; từ đơn và câu rất ngắn đôi khi kém tự nhiên → nghe duyệt riêng phần từ vựng, có thể ép phát âm bằng cú pháp `[word](/IPA/)`. Kokoro **không có tiếng Việt chính thức**.
- **Audio VI — VieNeu-TTS (chốt 1/11):** VieNeu-TTS v3 Turbo ONNX fp32 (`vieneu` 3.8.3, model ghim bản `61b85e3`), Apache-2.0, chạy offline trên CPU qua môi trường `uv` Python 3.12, gọi từ `content-cli tts --lang vi` (SK-024). **Giọng chốt Kim Thanh** (nữ miền Nam, tốc độ mặc định): chấm bằng máy ở SK-023, Duy nghe bài 1 và chốt 1/11. Dự phòng: giọng Đức Trí (nam miền Nam).
  - Hạn chế đã biết: không có tham số tốc độ; câu hỏi không lên giọng (VieNeu đổi "?" thành "."); giọng Nam đọc "gi" gần "d", "ây" gần "ay". Clip sinh trên máy khác nhau có thể khác nhau, nên máy Mac của Duy là máy sinh chính.
  - Lịch sử: Duy đưa giọng VI lên ưu tiên ngày 31/10 (làm ngay, không chờ 17/11), chọn thử VieNeu-TTS, chỉ giọng Nam; lần này không thử Google, FPT, Azure.
  - Việc chia thành 3 ticket: listening test và chốt giọng ([SK-023](docs/backlog/SK-023-tts-vi-listening-test.md)); `content-cli tts` cho VI ([SK-024](docs/backlog/SK-024-content-cli-tts-vi.md)); app phát VI ([SK-025](docs/backlog/SK-025-ios-vi-voice.md)).
  - Bộ thử: 30 câu + 30 từ đơn, có số, đơn vị và tên khoa học (`content/tts-vi/listening-set.md`). Chấm mù theo phiếu của biên tập; Duy và biên tập viên chấm.
  - Trước khi sinh mẫu, dev xác minh giấy phép của đúng bản model.
  - Nếu không giọng Nam nào đạt, hỏi lại Duy theo thứ tự còn lại của danh sách dưới (2, rồi 3).

  Danh sách ứng viên lập 28/10:
  1. **VieNeu-TTS v3 Turbo** (mã nguồn mở, Apache-2.0, 25 giọng Bắc/Trung/Nam, chạy CPU qua ONNX, `pip install vieneu`): ứng viên chính nếu muốn pipeline hoàn toàn offline và miễn phí. Tránh bản 0.3B cũ (CC-BY-NC).
  2. **Google Cloud TTS vi-VN Chirp 3 HD** (30 giọng, 1 triệu ký tự miễn phí mỗi tháng — toàn bộ pilot Year 3 ước dưới 300k ký tự): phương án thương mại ít rủi ro.
  3. **FPT.AI Ban Mai** hoặc **Azure HoaiMy**: giọng Bắc quen tai người Việt, rẻ (FPT ~13 USD/1M ký tự, free 100k/tháng; Azure ~15 USD/1M, free 0,5M/tháng).
  Dự phòng: Kokoro-Vietnamese (fine-tune cộng đồng, cùng runtime với Kokoro, Apache-2.0 nhưng dữ liệu huấn luyện chưa rõ giấy phép → phải xác minh trước khi ship). Loại: viXTTS, F5-TTS Vietnamese (giấy phép phi thương mại), MMS-TTS (giọng máy), ElevenLabs (đắt, giọng VI chưa ổn định).
- **Chuẩn hoá text trước TTS** (cả hai thứ tiếng, trong `content-cli`): số → chữ, đơn vị và viết tắt → đọc đầy đủ, tên khoa học Latin có phiên âm kèm; biên tập viết câu theo quy tắc "nghe xuôi". Kho nguồn lưu AAC/M4A mono ~64 kbps (`content/.audio`, giữ nguyên); clip nào đã có (cùng nội dung + giọng + phiên bản model) thì dùng lại theo hash. **Bản đưa vào gói (Duy chốt 06/12/2026, SK-119):** chuyển mã từ m4a nguồn, cắt khoảng lặng (ngưỡng |mẫu| > 300 trên 16-bit, giữ 50 ms trước / 150 ms sau, fade 10 ms), Opus 16 kbps mono `-application voip`; iOS vỏ `.caf`, Android về sau vỏ `.ogg` cùng luồng Opus; cache theo hash, không tổng hợp lại TTS. Trước đó gói chứa m4a 64 kbps (~1,47 GB audio).
- **Duyệt audio:** bản publish đầu của mỗi bài phải có người nghe hết phần VI và phần từ vựng EN; câu sai thì sửa cách viết rồi sinh lại.
- **Trước đây chốt không TTS tiếng Việt (21/10); đổi 28/10/2026** vì bé 5–7 chưa đọc được chữ tiếng Việt.

## B10. Tài khoản và đăng nhập

```mermaid
sequenceDiagram
  autonumber
  participant P as Bố mẹ
  participant A as App
  participant S as Supabase Auth/DB
  participant RC as RevenueCat
  P->>A: Mở app lần đầu
  A->>S: signInAnonymously()
  A->>S: create_child_profile(Minh) — tối đa 1 hồ sơ
  Note over A,S: Bé học ở chế độ khách, tiến độ gắn user khách
  P->>A: Chạm chủ đề Premium → câu đố cho bố mẹ
  A->>S: Liên kết danh tính vào user khách (email OTP / Apple / Google)
  S-->>A: Cùng user_id, giờ là tài khoản phụ huynh
  A->>S: tạo parent_accounts (consent)
  A->>RC: logIn(user_id) → hiện gói → mua
  RC->>S: webhook → billing_entitlements = active
  A->>S: get_entitlement() → Premium
  A->>S: create_child_profile(Su) — được phép vì Premium
```

*(17/12, SK-182)* Sơ đồ trên là bản 28/10 (hồ sơ thứ 2 qua Premium). Luồng MVP hiện hành:

```mermaid
sequenceDiagram
  autonumber
  participant P as Bố mẹ
  participant A1 as Máy 1
  participant A2 as Máy 2
  participant S as Supabase Auth/DB
  P->>A1: Mở app lần đầu
  A1->>S: signInAnonymously() + create_child_profile(Minh) — khách tối đa 1
  P->>A1: Thêm hồ sơ → cổng phụ huynh → email
  A1->>S: updateUser(email) → verifyOTP(email_change, mã 6 số)
  S-->>A1: Cùng user_id, không còn ẩn danh
  A1->>S: create_child_profile(Su) — tài khoản tối đa 2 (app_config.profile_limits)
  P->>A2: Chào mừng → Đã có tài khoản? Đăng nhập
  A2->>S: signInWithOTP(email, shouldCreateUser: false) → verifyOTP(email)
  A2->>S: list_child_profiles() → get_home(Minh), get_home(Su)
  Note over A1,A2: Máy 1 chơi Minh, máy 2 chơi Su cùng lúc; submit_attempts idempotent theo id
```

- **Chế độ khách:** Supabase anonymous sign-in. JWT có `is_anonymous = true`. *(17/12)* Giới hạn hồ sơ đọc `auth.users.is_anonymous` thay cho claim, vì claim cũ còn tới lần làm mới token sau khi liên kết email.
- **Nâng cấp không mất dữ liệu:** email dùng `updateUser({ email })` + xác minh OTP, OAuth dùng `linkIdentity` → giữ nguyên `user_id`, nên mọi hồ sơ và tiến độ đi theo. Liên kết OAuth cần bật **Manual Linking** trong Supabase Auth (đang beta, tắt mặc định); trước khi bật phải đọc khuyến cáo bảo mật của Supabase về chiếm tài khoản qua manual linking (mã ANT-2026-7WJV60DR) và xác nhận đã vá.
- **Spike cần làm sớm:** `supabase-kt` đã có `linkIdentityWithIdToken` (từ 3.2.4); `supabase-swift` có thay đổi tương tự nhưng chưa thấy tài liệu chính thức, nên rủi ro nằm ở iOS. Nếu iOS không liên kết được bằng id token native, đăng nhập tạo user mới rồi gọi `merge-guest` để chuyển dữ liệu (hàm này vẫn cần cho trường hợp đăng nhập tài khoản đã có trên máy mới).
- **Đăng nhập trên máy thứ hai:** máy mới bắt đầu ở chế độ khách; đăng nhập tài khoản có sẵn → nếu user khách chưa có tiến độ thì bỏ, nếu có thì hỏi "gộp vào hồ sơ nào" → `merge-guest`. *(17/12)* SK-182: màn Chào mừng có lối đăng nhập trước khi tạo hồ sơ khách; máy đã có hồ sơ khách thì hỏi phụ huynh trước khi thay (mặc định Huỷ, xác nhận hai lần nếu hồ sơ đã có bài), chưa gộp. `merge-guest` ở SK-183.
- **Email OTP và cấu hình Auth (17/12):** mẫu email "Magic Link" và "Change Email Address" phải có `{{ .Token }}` để gửi mã 6 số; mã sống mặc định 1 giờ, gửi lại tối thiểu sau 60 giây. SMTP mặc định của Supabase chỉ gửi tới email thành viên project và vài email mỗi giờ: đủ cho Duy thử, beta cần SMTP riêng (dịch vụ ngoài, Duy quyết; `docs/cho-duy.md` mục 21).
- **PIN Góc phụ huynh:** lưu theo máy (Keychain/Keystore); quên PIN thì xác thực lại bằng tài khoản phụ huynh, hoặc ở chế độ khách thì qua câu đố + cài lại (câu hỏi còn mở ở PRD mục 6).
- **Xoá tài khoản:** trong Góc phụ huynh, gọi `delete-account` (bắt buộc theo App Store). *(17/12, SK-183)* Góc phụ huynh › Tài khoản › Xoá tài khoản → cổng → màn nói rõ mất gì → nhập lại mã email → RPC `delete_my_account` → máy xoá dữ liệu tài khoản (như đăng xuất) và về Chào mừng. Xoá ngay, không xoá mềm. Khách: "Xoá dữ liệu của bé" xoá cả user ẩn danh trên server, không cần mã. Máy khác nhận `account_not_found` ở lần gọi kế thì đăng xuất sạch.
- **Gộp hồ sơ khách (17/12, SK-183):** máy có hồ sơ khách đăng nhập tài khoản có sẵn → trước khi xác minh mã, app gửi hết hàng đợi khách và gọi `create_merge_ticket` bằng session khách → xác minh mã (session tài khoản) → màn chọn "Thêm thành hồ sơ mới" (nếu còn chỗ) / "Gộp vào hồ sơ <tên>" / "Bỏ tiến độ trên máy này" → `merge_guest`. Thay hộp thoại SK-182 Quyết định 6.

## B11. Thanh toán

- **Tạm tắt (9/11, Duy):** gói trả phí vẫn có trong sản phẩm nhưng tạm tắt; bản build test mở toàn bộ, không có cổng trả phí, không nhãn Free; chủ đề miễn phí chọn sau. Việc kỹ thuật bên dưới (RevenueCat, `billing-webhook`, Storage RLS cho gói premium) vẫn trong kế hoạch GĐ 1 để bật lại được. Thời điểm bật lại chờ Duy (A8). *(đề xuất)* Trong lúc tắt, mọi gói publish vào chỗ của gói free.
- **Đề xuất:** RevenueCat bọc StoreKit 2 và Google Play Billing. Lý do: quyền Premium dùng chung iOS/Android theo user, webhook sẵn, khôi phục giao dịch, giảm nhiều việc xác minh biên lai. App user id của RevenueCat = `user_id` phụ huynh (chỉ có sau khi đăng ký, khớp với quy tắc "đăng ký trước khi trả tiền").
- **Phương án tự làm:** StoreKit 2 + App Store Server API / Server Notifications v2, Play Billing + Play Developer API / RTDN, xác minh trong Edge Function. Không phụ thuộc bên thứ ba nhưng tốn khoảng 2–3 tuần làm và bảo trì.
- **Sản phẩm:** `premium_monthly`, `premium_yearly` trong một subscription group; giá chưa chốt.
- **Quyền:** `billing_entitlements.status ∈ {active, grace, billing_retry, expired, revoked}`; app coi `active` và `grace` là Premium.
- **Hết hạn Premium:** giữ dữ liệu mọi hồ sơ; hành vi cụ thể với hồ sơ thứ 2 trở đi đang chờ quyết định (PRD mục 6). Kỹ thuật: `child_profiles` có thêm `locked_reason`, RPC `get_home` trả trạng thái khoá.
- **Chưa có xác nhận chính thức từ Apple** rằng RevenueCat hợp Kids Category; chỉ có kinh nghiệm cộng đồng (nhiều app trẻ em dùng, phải tắt AdSupport/IDFA và mọi attribution). Google Families chỉ bắt chứng nhận SDK quảng cáo. Coi đây là **giả định cần kiểm** trong spike GĐ 0; phương án tự làm là đường lui.

## B12. Bảo mật, quyền riêng tư và yêu cầu của store

| Hạng mục | Cách làm |
| --- | --- |
| Dữ liệu tối thiểu | Hồ sơ con chỉ có tên gọi, avatar có sẵn, lớp, chế độ ngôn ngữ. Không ngày sinh, ảnh, giọng nói, vị trí, danh bạ. Không dùng micro, camera. *(17/12, SK-182)* Tài khoản phụ huynh thu email phụ huynh, chỉ nằm ở `auth.users`, không chép sang bảng khác; chính sách quyền riêng tư và App Privacy phải khai báo. *(17/12, SK-185)* Tài khoản phụ huynh gửi số giây dùng app theo hồ sơ, ngày và máy (`usage_days`), không lưu phiên hay giờ cụ thể, giữ 90 ngày; khách chỉ đếm trên máy. Chính sách quyền riêng tư, App Privacy ("Product Interaction") và `PrivacyInfo.xcprivacy` chờ Duy (`docs/cho-duy.md` 22a) |
| Quy định | COPPA (US), GDPR-K (EU), Luật Bảo vệ dữ liệu cá nhân và Nghị định 13/2023/NĐ-CP (VN: dữ liệu trẻ từ 7 tuổi cần đồng ý của cả trẻ và phụ huynh). **Cần luật sư rà**, nhất là việc chế độ khách lưu tiến độ trước khi có đồng ý của phụ huynh |
| Đồng ý | Lưu `consent_version`, `consent_at` khi đăng ký; trang chính sách quyền riêng tư song ngữ. *(17/12)* SK-182 chưa ghi đồng ý vì chưa có chính sách; thêm ở SK-183 khi Duy có chính sách |
| App Store Kids Category | Không quảng cáo, không analytics bên thứ ba; cổng phụ huynh trước link ngoài và mua hàng; xoá tài khoản trong app |
| Google Play Families | Khai báo đối tượng trẻ em, Data safety form, chỉ dùng SDK tuân thủ chính sách Families |
| Bảo mật | RLS mọi bảng; RPC `SECURITY DEFINER` + `search_path = ''`; service key chỉ ở Edge Functions, CLI publish (máy Duy) và sau này server CMS; signed URL sống ngắn cho gói premium; rate limit `log_events` và RPC ghi |
| Vị trí dữ liệu | Supabase region Singapore (gần VN); backup hằng ngày (PITR nếu gói Supabase cho phép) |
| Quyền của phụ huynh | Xem, xoá dữ liệu của gia đình trong app; xuất dữ liệu qua email hỗ trợ ở MVP. *(17/12, SK-183)* Xoá cả tài khoản (nhập lại mã email), xoá hẳn một hồ sơ đã ẩn, khách xoá dữ liệu cả trên server; xoá ngay, bản sao lưu Supabase còn tới hết chu kỳ backup (chính sách quyền riêng tư phải nêu, `docs/cho-duy.md` 21c) |
| Checklist nộp store | Age rating, URL chính sách quyền riêng tư và điều khoản (song ngữ), nút Restore purchases, Sign in with Apple trên Android cần Services ID + domain xác minh, Data safety form (Google), App Privacy (Apple) |

## B13. Analytics và chỉ số

First-party: app ghi sự kiện vào hàng đợi, gửi theo lô qua `log_events`. Không SDK analytics bên thứ ba ở MVP.

| Sự kiện | Thuộc tính chính | Dùng cho |
| --- | --- | --- |
| `app_open` | `is_guest`, `profiles_count` | DAU, D7 |
| `onboarding_step` | `step` | Phễu onboarding |
| `lesson_start` / `lesson_step` / `lesson_complete` | `lesson_id`, `step`, `duration_s`, `score` | North star, hoàn thành bài đầu trong 24h |
| `quiz_answer` | `item_id`, `correct`, `tries`, `hint_used` | Điểm quiz, hiệu chỉnh `p_correct` |
| `vocab_mark` | `term_id`, `status` | Từ "đã nhớ"/tháng |
| `paywall_view` / `signup_start` / `signup_done` / `purchase_done` | `entry` (topic · add_profile · parent) | Chuyển đổi |
| `parent_report_view` | `child_id`, ~~`week`~~ `range` *(17/12, SK-185)* | % phụ huynh mở báo cáo. Chưa đo được tới khi có `log_events` (SK-185 không làm analytics) |
| `time_limit_hit` | `minutes` | Kiểm soát thời gian |

View `kpi_weekly` tính các chỉ số ở A7; dashboard nội bộ ở MVP là Supabase SQL editor; GĐ 2 làm trang Báo cáo trong CMS.

## B14. Môi trường, CI/CD, phát hành, giám sát

- **Môi trường:** `local` (`supabase start`), `staging` (Supabase project free thứ hai + R2 bucket staging + bản app TestFlight / Play internal), `prod`.
- **Giữ Supabase free không chết (28/10):** GitHub Actions cron mỗi ngày gọi một query nhỏ để project không bị tạm dừng vì 7 ngày không hoạt động, và chạy `pg_dump` đẩy lên R2 (backup tự làm, vì gói free không có backup). Lên Supabase Pro (25 USD/tháng) khi có người trả tiền đầu tiên hoặc khi vào beta nếu muốn chắc.
- **CI (GitHub Actions):**
  - `packages/*`: lint, test, validate fixtures với JSON Schema, kiểm tra code Swift/Kotlin/CSS sinh ra đã cập nhật.
  - `database/`: chạy migrations trên Postgres tạm, `supabase db lint`, pgTAP cho RPC/RLS, sinh lại kiểu TypeScript.
  - `apps/cms`: lint, type-check, test, build (Vercel preview cho mỗi PR).
  - `apps/ios`: build + unit test + snapshot test (macOS runner hoặc Xcode Cloud), fastlane đẩy TestFlight.
  - `apps/android`: Gradle build + unit test + screenshot test, đẩy Play internal testing.
- **Phát hành:** migration (staging do agent tự apply bằng `scripts/db-apply.mjs`; production Duy chạy tay; tương thích ngược) → gói nội dung (CLI) → app. App bật tính năng mới qua `app_config`. Gói nội dung publish độc lập, không cần ra app.
- **Giám sát:** log Supabase và Edge Functions; crash qua Xcode Organizer và Play Console vitals ở MVP; cân nhắc Sentry (lọc PII) sau khi luật sư đồng ý cho app trẻ em.

## B15. Kiểm thử

| Tầng | Cách test |
| --- | --- |
| Engine (Swift, Kotlin, SQL) | Test vector chung: chấm quiz, sao, chuỗi ngày có ngày nghỉ, mâm cơm, thí nghiệm công bằng, câu khởi động |
| Database | pgTAP cho RPC (giới hạn hồ sơ, idempotent, tính sao) và RLS (user A không đọc được dữ liệu user B, khách không gọi được tính năng Premium). Giả lập user trong test bằng `set_config('request.jwt.claims', …)` với `sub` và `is_anonymous` |
| Nội dung | CI validate mọi gói trước publish; test render từng `type` block bằng fixtures |
| UI | Snapshot các thành phần DesignSystem theo nhóm tuổi; UI test luồng vàng: khách → bài 1 → thưởng; mở khoá → đăng ký → mua (sandbox, khi bật gói trả phí); thêm hồ sơ thứ 2; offline rồi đồng bộ. *(9/11)* Hành trình hiện đủ chủ đề và bài theo danh mục, bài chưa soạn báo chưa có nội dung, không còn khoá hay nhãn Free (SK-030) |
| Thiết bị | Ma trận nhỏ: iPhone SE, iPhone đời mới, iPad; Android rẻ (RAM 3–4 GB), Android tầm trung, tablet |
| Beta | 50 gia đình; theo dõi gate ở A7; khảo sát phụ huynh |

## B16. Kế hoạch triển khai

Sửa 28/10 sau review: tách rõ ai làm gì, thêm buffer và Tết, không lên lịch cho người chưa có.

### GĐ 0 · song song với soạn nội dung (T11/2026 – 16/1/2027)

Soạn nội dung bắt đầu 10/11 ([syllabus.md](syllabus.md) mục 10; *(9/11)* pilot là 6 chủ đề đầu Discoverer, 38 bài, mục 8) trước khi CMS sẵn sàng, nên **biên tập viết bằng markdown theo khung ở `content/`** (khung = schema v1 diễn đạt bằng chữ). **CMS lùi sang GĐ 2 (28/10):** MVP dùng markdown trong repo + CLI publish, review bằng pull request trên GitHub; khi có CMS thì nhập từ markdown.

| Việc | Ai | Thời gian | Kết quả |
| --- | --- | --- | --- |
| Chốt content schema v1 + luật chấm (B4.4) + khung markdown cho biên tập | Duy + biên tập | 4/11 – 14/11 | `packages/content-schema`, fixtures bài mẫu |
| Dựng Kokoro EN trong CLI | dev | đã dựng 28/10 (SK-014, đang review) | Giọng EN `af_heart` |
| Listening test TTS VI: VieNeu-TTS, giọng Nam (Duy chọn 31/10). **Duy ưu tiên 31/10: làm ngay, không chờ 17/11** | dev sinh mẫu, biên tập soạn bộ câu, Duy + biên tập chấm | từ 31/10, thay lịch 17/11 – 28/11 | Chốt giọng VI (B18 #3, SK-023): **xong 1/11, Kim Thanh** |
| Sinh audio VI bài 1 và app phát VI | dev, ios-dev | ngay sau listening test (SK-024, SK-025) | Bản thử iOS có giọng VI |
| Luật quiz theo nhóm tuổi trong `content-cli` cho cả 3 nhóm, 6 format v1: chạy trên JSON trong `validate` và `build`, chặn format app chưa hiện được *(1/11, Duy chốt SK-026)* | dev | trước khi biên tập soạn bài 2–5 của chủ đề 1 (*Ăn uống lành mạnh*, từ 9/11 là Discoverer #9) | Bài pilot lệch quy tắc bị báo lỗi ngay |
| `content-cli`: parse markdown → JSON, validate schema + quy tắc quiz, báo lỗi dễ đọc *(2/11, Duy giao SK-027: kéo lên làm ngay, thay lịch 1/12 – 12/12 của Duy)* | dev | từ 2/11, xong trước 10/11 (bắt đầu soạn bài 2) | Biên tập chạy `validate` trên markdown, lỗi chỉ về file và dòng; từ bài 2 nội dung đi markdown → `import` → `tts` → `build` |
| Migration đầu: `content_publishes`, `app_config` + RLS (bảng `cms_*` là GĐ 2) | Duy | 24/11 – 30/11 | DB staging |
| Danh mục syllabus và bỏ khoá *(9/11, SK-030)*: schema + test cho `content/syllabus.json` (dev); app hiện đủ 45 chủ đề, 384 bài từ bundle, bỏ khoá và nhãn Free (ios-dev); tên VI cho 347 bài (content-editor) | dev, ios-dev, content-editor | từ 9/11 | Bản test trên iPhone của Duy hiện đủ danh mục, 2 bài đã soạn chơi được |
| `content-cli`: sinh TTS EN (Kokoro) + VI, build gói, upload, ghi `content_publishes`, cập nhật manifest | Duy | 15/12 – 9/1 | Gói chủ đề pilot đầu tiên chạy được |
| Spike iOS: liên kết user ẩn danh với Apple/Google; RevenueCat sandbox | Mobile dev iOS (nếu đã có) hoặc Duy, ≤ 3 ngày | 15/12 – 19/12 | Chốt B18 #1 và B10 |
| Spike Android: hiệu năng giấy trên máy rẻ | Mobile dev Android, khi có | T1/2027 | Số đo trên máy thật |
| Script soạn nháp bằng Claude (`content-cli draft`) | Duy | sau 16/1, không chặn gate | Tuỳ chọn |

Bỏ CMS khỏi GĐ 0 giảm tải việc của Duy xuống khoảng 6 tuần trong 10 tuần lịch; xem trước bài ở sprint 2 bằng app TestFlight. Nếu trượt thì cắt script soạn nháp bằng Claude.

### GĐ 1 · MVP (19/1 – 29/5/2027, 8 sprint 2 tuần + 1 tuần Tết + 1 tuần buffer)

**Chốt 28/10: iOS trước, iPad ngay từ đầu; Android lùi.** Điều kiện bắt đầu: 1 iOS dev (hoặc Duy tự làm iOS nếu chưa thuê). Hai luồng song song: **iOS** và **backend + nội dung** (Duy). Android bắt đầu khi iOS vào beta (≈ T6/2027), ước 5–6 sprint vì schema, engine, test vector, tokens và RPC đã có; Android closed testing 12 tester/14 ngày tính vào lịch đó.

| Sprint | iOS (iPhone + iPad) | Backend + nội dung (Duy) |
| --- | --- | --- |
| S1 · 19/1 | Khung app universal, DesignSystem + `LayoutMetrics` theo size class, chế độ khách, tải manifest/gói | Migrations app data, `rules`, `get_home`, `create_child_profile` |
| Tết · 8/2 – 14/2 | nghỉ | nghỉ |
| S2 · 16/2 | LessonPlayer + block học, audio EN + VI | `submit_attempts` + pgTAP, test vector chấm điểm |
| S3 · 2/3 | Mini-game ~~`build_tray`~~ (bỏ 28/11, SK-078), `sort_into_groups` (*rà 28/11 tối:* đã xong GĐ 0, SK-071 bước 1; S3 chỉ còn "từng giỏ một" bước 2 nếu chưa xong), `arrange_board` (SK-080; đợt 0–1 theo SK-080, không chờ S3) | `get_warmup_items`, publish chủ đề 2–3 |
| S4 · 16/3 | QuizEngine đủ dạng Discoverer, khởi động, hàng đợi sync | `log_events`, rate limit, cron dọn user ẩn danh |
| S5 · 30/3 | Thưởng, Bộ thẻ, Huy hiệu, Từ vựng | Thẻ trong RPC, huy hiệu mạch suy từ tiến độ (không bảng riêng; thử thách tuần ngoài MVP, đổi 01/12/2026, SK-086), `get_parent_report` *(17/12: làm sớm ở SK-185, GĐ 0, cùng `submit_usage`)* |
| S6 · 13/4 | Hồ sơ con, chọn hồ sơ, Góc phụ huynh, giới hạn phút | `billing-webhook`, `billing_entitlements`, Storage RLS premium |
| S7 · 27/4 | Đăng ký phụ huynh, mở khoá, RevenueCat, xoá tài khoản, i18n giao diện | `merge-guest`, `delete-account`, chính sách quyền riêng tư |

*(9/11)* Phần trả phí ở S6–S7 giữ trong kế hoạch vì gói trả phí vẫn có trong sản phẩm, chỉ tạm tắt; beta có bật hay không chờ Duy (A8).
| S8 · 11/5 | Trợ năng, iPad Split View, sửa lỗi, nộp TestFlight | Store listing, App Privacy |
| Buffer · 25/5 – 29/5 | Sửa lỗi review nội bộ | — |

Beta 50 gia đình chạy **4 tuần (1/6 – 26/6)** để đo D7 và ≥ 3 bài/tuần; gate GĐ 1 vì vậy rơi vào **cuối T6/2027**, không phải T4 như PRD mục 9 — **PRD cần sửa roadmap** (GĐ 2 bắt đầu T7, lên store sớm nhất T9/2027). Xét duyệt Kids Category có thể mất 1–3 tuần, tính vào GĐ 2.

Explorer và Scientist (GĐ 2) chủ yếu là block/mini-game mới (`hotspot_image`, `timeline_slider`, `fair_test`, `label_diagram`) và tokens theo nhóm tuổi; nền tảng giữ nguyên. Thêm *(1/11, Duy chốt SK-026)*:
- format quiz mới `sort_into_groups`, `fill_blank_free`, `evidence_choice`;
- cách hiện quiz theo nhóm: Explorer không cần đọc chữ (chạm thẻ là trả lời, tự đọc gợi ý và giải thích, Đúng/Sai bằng biểu tượng, không hiện số câu đúng hay XP); Scientist không tự đọc, có nút nghe;
- giọng đọc cho chữ giao diện của Explorer.

## B17. Rủi ro kỹ thuật

| Rủi ro | Mức | Giảm thiểu |
| --- | --- | --- |
| 2 app native trong 4 tháng với đội nhỏ (PRD mới tính 1 biên tập + 1 hoạ sĩ + bạn làm backend và CLI) | Cao | Chốt người làm iOS/Android trước T1/2027; engine + vector chung; làm iOS trước 1 sprint rồi Android theo sau nếu thiếu người |
| Hai nền tảng lệch hành vi | Trung bình | Test vector chung, luật chốt ở server, cùng tokens |
| Duy một mình gánh schema, migrations, CLI publish, TTS trong GĐ 0 | Trung bình (đã giảm khi lùi CMS sang GĐ 2) | Biên tập viết markdown, review bằng PR; CLI chỉ làm validate → TTS → build → upload, không UI |
| Biên tập không quen git/markdown | Trung bình | Khung markdown đơn giản, `content-cli validate` báo lỗi rõ; Duy hướng dẫn 1 buổi; GĐ 2 có CMS |
| `supabase-kt` là thư viện cộng đồng, ít người bảo trì | Trung bình | Bọc sau interface; sẵn sàng chuyển sang REST thuần |
| Lạm dụng đăng nhập ẩn danh (tạo user hàng loạt, ghi rác) | Trung bình | Rate limit theo `owner_id`, nâng giới hạn IP có kiểm soát, cron dọn, theo dõi số user ẩn danh mỗi ngày |
| Liên kết tài khoản khách với Apple/Google native không như mong đợi | Trung bình | Spike ở GĐ 0; có `merge-guest` làm phương án |
| Style giấy nặng trên Android rẻ | Trung bình | Bóng/vân vẽ sẵn, đo sớm, giảm lớp khi máy yếu |
| Pháp lý dữ liệu trẻ (chế độ khách lưu tiến độ trước khi có đồng ý) | Trung bình | Luật sư rà trước beta; giữ dữ liệu khách tối thiểu |
| Schema nội dung thay đổi sau khi đã soạn nhiều bài | Trung bình | Chốt v1 với bài mẫu, migrate gói bằng script, `schema_version` |
| App bị từ chối ở Kids Category | Thấp–trung bình | Rà guideline từ đầu, không SDK bên thứ ba ngoài thanh toán |

## B18. Quyết định kỹ thuật cần chốt

| # | Câu hỏi | Đề xuất |
| --- | --- | --- |
| 1 | Thanh toán: RevenueCat hay tự làm? | RevenueCat cho MVP |
| 2 | Bản iOS tối thiểu | iOS 17 (chốt kèm quyết định universal app); iPadOS 17 |
| 16 | Thứ tự nền tảng | **Chốt 28/10:** iOS + iPad trước, Android sau beta |
| 17 | Backend | **Chốt 28/10:** Supabase (free tới beta, tự ping và pg_dump) + Cloudflare R2 |
| 3 | TTS tiếng Việt (EN đã chốt Kokoro) | **Chốt 1/11: VieNeu-TTS v3 Turbo, giọng Kim Thanh (nữ miền Nam), tốc độ mặc định** (SK-023). Dự phòng giọng Đức Trí; nếu bỏ VieNeu thì hỏi lại Duy: Google Chirp 3 HD (free 1M ký tự/tháng), rồi FPT/Azure |
| 4 | Lưu trữ local | GRDB (iOS), Room (Android) |
| 5 | Monorepo | Turborepo + Yarn workspaces cho phần JS; iOS/Android dùng code sinh ra đã commit |
| 6 | Crash/monitoring bên thứ ba | Chưa dùng ở MVP; xem lại sau khi luật sư rà |
| 7 | Báo cáo phụ huynh trên web | Ngoài MVP; Góc phụ huynh nằm trong app |
| 8 | Ngưỡng đạt, sao 3 mức, huy hiệu theo mạch | Ngưỡng đạt, sao 3 mức: làm tham số trong `rules` để chốt muộn được. **Huy hiệu chốt 01/12/2026 (SK-086, PM chế độ tự chạy, Duy xem lại):** theo 6 mạch, tính tự động từ tiến độ như app đã làm ở SK-035; không huy hiệu chủ đề, không Big Questions, không bảng `cms_badges`/`child_badges` |
| 9 | Số hồ sơ tối đa Premium, xử lý khi hết hạn | Chờ PRD mục 6; kỹ thuật đã chừa `locked_reason`. *(17/12)* Mức miễn phí: khách 1, tài khoản 2 (`app_config.profile_limits`, SK-182); Premium từ 2 trở lên |
| 10 | Đặt tài liệu vào `docs/` khi bắt đầu code | Đề xuất chuyển `prd.md`, `syllabus*.md`, `technical-plan.md` vào `docs/` |
| 11 | Tiến độ chế độ khách: chỉ trên máy (PRD) hay cả server dưới user ẩn danh (plan)? | Server, vì nâng cấp không mất dữ liệu và hai máy; đổi lại phải rà pháp lý |
| 12 | Góc phụ huynh web có trong MVP không? | Không; trong app đủ cho beta |
| 13 | Phạm vi gamification MVP: có XP, thẻ sưu tầm, thử thách tuần như canvas không? | Có thẻ sưu tầm (động lực chính của pilot); XP có thể lùi GĐ 2 nếu thiếu thời gian. **Chốt 01/12/2026 (SK-086, PM chế độ tự chạy, Duy xem lại):** thẻ sưu tầm + huy hiệu 6 mạch; thử thách tuần ngoài MVP (không bảng `weekly_challenges`, canvas giữ làm ý tưởng) |
| 14 | Onboarding cho chọn Lớp 1–5 nhưng MVP chỉ có nội dung pilot Discoverer | Cho chọn đủ lớp. *(9/11)* App hiện đủ danh mục của cả 3 nhóm, xem được nhóm khác; bài chưa soạn hiện tên và "Chưa có nội dung" (SK-030). Thay đề xuất cũ "nhóm chưa có nội dung hiện sắp ra mắt" |
| 15 | Roadmap PRD (gate GĐ 1 T4/2027) không khớp B16 (cuối T6/2027) | Sửa PRD theo B16 sau khi có mobile dev |
| 18 | Bản web | **Duy giao 22/12:** làm từ nội dung app hiện tại. Phiên chính và PM chốt cách làm: Next.js xuất tĩnh, chế độ khách, nội dung tách khỏi app, audio `.ogg` với đường lui `.caf` ([docs/web-plan.md](docs/web-plan.md)). **Còn mở, chờ Duy:** hosting, tên miền, mức công khai, chính sách quyền riêng tư (`docs/cho-duy.md` 23) |

## B19. Chi phí vận hành ước tính (chưa gồm người)

| Khoản | Ước tính/tháng | Ghi chú |
| --- | --- | --- |
| Supabase | 0 ở GĐ 0 và beta (free: 500 MB DB, 1 GB storage, 5 GB egress, 50k MAU, tự lo ping + pg_dump); Pro 25 USD/tháng khi có doanh thu | Pro gồm backup 7 ngày, không tạm dừng, 250 GB egress |
| Cloudflare R2 + Pages | 0 (R2 10 GB, egress 0; Pages băng thông không giới hạn, cho phép thương mại) | Asset, gói free, backup DB, trang chính sách |
| Vercel Pro | 0 ở MVP (chưa có CMS); ~20 USD khi có CMS ở GĐ 2 | Trang chính sách quyền riêng tư host free ở GitHub Pages hoặc Cloudflare Pages |
| RevenueCat | 0 | Miễn phí tới 2.500 USD doanh thu/tháng |
| TTS | EN: 0 (Kokoro offline). VI: 0 nếu VieNeu hoặc trong hạn mức free của Google (1M ký tự/tháng); FPT/Azure vài USD cho cả pilot | Theo ký tự; chốt ở GĐ 0 |
| Claude API (soạn nháp) | vài chục USD/chủ đề | Có cache và batch; không chạy cho trẻ |
| Apple Developer + Google Play | 99 USD/năm + 25 USD một lần | |

Con số là ước lượng để lập ngân sách, cần kiểm lại khi chốt gói.

## B20. Stack chốt và free tier (28/10/2026)

| Lớp | Chọn | Free? | Điều phải nhớ |
| --- | --- | --- | --- |
| Backend | **Supabase** (Postgres, Auth ẩn danh + email OTP (17/12, SK-182; Apple sau ở SK-183, không Google), Storage cho gói premium, Edge Functions, cron), region Singapore | Free tới beta; Pro 25 USD/tháng khi có doanh thu. *(17/12)* Beta cần SMTP riêng cho email mã (dịch vụ ngoài, Duy quyết) | Tự ping + `pg_dump` lên R2 khi còn free; bật Manual Linking (beta) sau khi kiểm khuyến cáo ANT-2026-7WJV60DR, chỉ link provider trả email đã xác thực; project mới cần GRANT tường minh |
| File tĩnh | **Cloudflare R2** (asset, gói free, backup) + **Cloudflare Pages** (trang chính sách quyền riêng tư) | Free, egress 0, cho phép thương mại | Thay Supabase Storage cho phần nặng; Vercel chỉ dùng khi có CMS ở GĐ 2 |
| Đã cân nhắc và không chọn | Firebase (Storage/Functions ép lên Blaze kèm thẻ, Auth đặt ở US, Analytics kéo advertising-ID dễ bị Families từ chối); Cloudflare toàn bộ (phải tự ghép auth); Convex (không có Singapore, egress file 1 GB); Appwrite (đóng băng khi chạm quota); Neon/PocketBase (chỉ giải quyết DB) | | |
| Nội dung | Markdown trong repo + `tools/content-cli` (Node/TS); review bằng PR; CMS Next.js ở GĐ 2 | Free | |
| Soạn nháp | Claude API (`claude-opus-5-5`), tuỳ chọn | Trả theo token, vài chục USD/chủ đề | Không chạy cho trẻ |
| TTS | EN: **Kokoro** offline. VI: **VieNeu-TTS giọng Kim Thanh** (Duy chốt 1/11, SK-023); dự phòng Google Chirp 3 HD, rồi FPT/Azure | Free hoặc trong hạn mức free | Chuẩn hoá số/viết tắt trước khi sinh; nghe duyệt từ đơn; xác minh giấy phép đúng bản model |
| Thiết kế | **Claude Design** cho toàn bộ màn hình và hình minh hoạ SVG giấy cắt; design tokens xuất bằng script | Theo gói Claude | Không Figma |
| App iOS | Swift 6, SwiftUI, GRDB, `supabase-swift`, AVFoundation, StoreKit 2 | Xcode free; Apple Developer 99 USD/năm | Kids Category; cần Sign in with Apple khi có Google; liên kết id token native cần spike |
| App Android | Kotlin, Compose, Room, Hilt, `supabase-kt`, Media3, Credential Manager, Play Billing | Android Studio free; Google Play 25 USD một lần | Tài khoản cá nhân mới phải closed testing ≥ 12 tester trong 14 ngày; Families policy; `supabase-kt` là thư viện cộng đồng |
| Thanh toán | RevenueCat | Free tới 2.500 USD doanh thu/tháng | Kids Category chưa có xác nhận chính thức; tắt IDFA/attribution |
| CI | GitHub Actions (Android, DB, CLI) + Xcode Cloud (iOS, 25 giờ/tháng kèm Developer Program) | Free trong hạn mức | macOS runner của Actions tính gấp 10 phút |
| Font | Phudu, Be Vietnam Pro (OFL) | Free | Đóng gói trong app |
| Giám sát | Supabase logs, Xcode Organizer, Play vitals | Free | Chưa dùng Sentry (app trẻ em) |

Chi phí bắt buộc trước khi có doanh thu: Apple 99 USD/năm, Google 25 USD, domain ~15 USD/năm, luật sư rà dữ liệu trẻ em. Mọi thứ khác 0 đồng tới hết beta nếu giữ kỷ luật ping/backup.
