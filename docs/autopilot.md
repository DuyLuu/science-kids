# Autopilot · hàng đợi chế độ tự chạy

Bắt đầu: 01/12/2026 · Điều phối: pm · Luật: `CLAUDE.md` mục "Chế độ tự chạy" · Việc cần Duy: [cho-duy.md](cho-duy.md)

**Đích (Duy 01/12):** "output là xong hết tất cả topics và lessons ở cả 3 category". Nghĩa là mọi chủ đề và bài theo `syllabus.md` mục 1: Explorer 10 chủ đề / 64 bài, Discoverer 14 / 97, Scientist 9 / 67 (02/12: Duy giữ 2 bài vi sinh vật ở #8; trước 65). Một bài "xong" khi: soạn theo `content/TEMPLATE.md` hiện hành, có ảnh (CC0/PD/CC BY, không AI), clip EN + VI, nằm trong gói build, app mở và chơi trọn trên iPhone 16, tester đạt. Phần "người nghe clip VI", "chuyên môn đọc `[CẦN KIỂM]`" và "Duy thử máy thật" không chặn mốc của agent; ghi ở `cho-duy.md`.

Thứ tự: (P0) việc làm bản Explorer trên máy tốt hơn (Duy đang review trên iPhone) → (P1) đề xuất SK-085, SK-086, không chặn nội dung → (P2) hoàn tất Discoverer → (P3) Scientist: nền tảng format và engine trước, rồi từng chủ đề → (P4) phần còn lại → (cuối) SK-087.

Trạng thái: `todo` · `đang làm` · `done <hash>` · `chờ Duy` (xem `cho-duy.md`) · `agent xong, chờ Duy` (phần agent đã commit, chỉ còn tiêu chí máy thật / nghe / chuyên môn).

## Mốc nội dung (số bài xong / tổng)

**06/12 (lượt 10): ĐÃ CHẠM ĐÍCH.** Gói `8c007520b447` (34 chủ đề / 239 bài, check-pack exit 0): Explorer **10/64**, Discoverer **14/97** (Chơi mới **97/97**, 0 khay), Scientist **9/67**; khớp `syllabus.md` mục 1 (tester đếm manifest, trừ chủ đề/bài archived). iPhone 16 chơi trọn mỗi nhóm một bài (Explorer `SK084ExplorerHintUITests`, Discoverer `SK117DiscovererPlayUITests` lô 4–5, Scientist `SK110ScientistTopic9UITests`). Commit `942cad0` (SK-110), `944e440` (SK-117 lô 4–5). Còn lại thuộc Duy: máy thật, nghe clip VI, chuyên môn `[CẦN KIỂM]` (`cho-duy.md` mục 7–9); nợ chất lượng xếp ở P2/P4.

## Ưu tiên sau đích (lượt 11, 06/12)

| # | Ticket | Việc | Agent | Trạng thái |
| --- | --- | --- | --- | --- |
| A1 | [SK-118](backlog/SK-118-image-debt-after-target.md) | 9 brief con trỏ ảnh, `vocab.resin` crop, `tray_book` + `tray_blocked` vẽ/cắt lại, luật `cover_image_alt_missing` | dev, content-editor, designer, tester | **done `35e9a00`** (validate 0 lỗi, images lệch 28 → 27; lượt iPhone 16 đầu hỏng do CoreSimulator chết, phần SK-118 đạt trong lượt chung với SK-119) |
| A2 | [SK-119](backlog/SK-119-audio-opus-trim-silence.md) | **Duy ưu tiên 06/12:** audio gói cắt lặng + Opus 16 kbps (`.caf`), ≤ 350 MB (từ 1.466 MB) | dev, ios-dev, tester | **done `e4d9ab5`** (2 vòng; gói `5689896353cb`; audio 1.537.590.753 → 297.840.331 byte, `pack/` 1,96 → 0,72 GB; iPhone 16: UI 9/9 + package 27/27, clip caf của gói `prepareToPlay` EN + VI). Nợ nhỏ: `ui-voice` còn m4a, README Opus, dọn cache bước 1 |
| A3 | [SK-120](backlog/SK-120-shrink-images-heic.md) | **Duy ưu tiên 06/12:** thu nhỏ ảnh trong gói | dev, designer, ios-dev, tester | **done `c1f14a8`** (lượt 12, tester 1 vòng; WebP theo vai trò 800/640/512, gói `1aabbff1478e`, ảnh 392,6 → 158,7 MB, `pack/` 724,7 → 490,8 MB, `.app` Debug 880 → 657 MiB; chưa xem iPad 13") |
| A3b | [SK-122](backlog/SK-122-audio-ui-voice-opus-cleanup.md) | Nợ SK-119: README Opus + WebP, dọn cache bước 1 (−818 MB đĩa), `ui-voice` giữ m4a (0,77 MB) | dev, tester | **done `697e633`** (lượt 12) |
| A4 | [SK-121](backlog/SK-121-download-pack-per-topic.md) | Tách gói tải theo chủ đề (epic). **Duy chốt 06/12: Cloudflare R2** | dev, ios-dev, designer, content-editor, tester | đang làm (lượt 13) |
| A4a | [SK-123](backlog/SK-123-pack-split-r2-publish.md) | `build --split` → `bundle/` (4 chủ đề, 71,2 MB) + `remote/` (479,9 MB); manifest `bundled`/`files_path`/`files_sha256`/`download_bytes`; `publish` R2 (SigV4 tự ký) `--dry-run`/`--out-dir`/`--confirm` | dev, tester | **done `a91cdcc`** (tester vòng 1; content-cli 692/692, check-bundle 0 lỗi; chưa upload R2, chờ Duy `cho-duy.md` 1c) |
| A4b | [SK-124](backlog/SK-124-ios-topic-downloader.md) | App tải theo chủ đề (`SK_CONTENT_BASE_URL`, sha, nguyên tử, tải tiếp mức file, offline, hết chỗ) + trạng thái thẻ | designer, content-editor, ios-dev, tester | **done `28ca674`** (07/12, tester đạt vòng 2/3: ScienceKidsTests 108/108, SK124DownloadUITests 4/4) |
| A5 | — | Nợ chất lượng còn lại: SK-112 mục E; 27 lệch khung; `image_small` 43; `last_not_capstone`, `topic_play_variety`; xoá `own/` lô 4 | | todo, sau A2 (Duy: không mở ticket nợ mới trước audio) |
| A6 | [SK-125](backlog/SK-125-kid-friendly-explanations-rubric.md) | **Duy 07/12:** lời giải thích khó hiểu, viết cho học sinh lớp 5. GĐ 1: nguyên tắc 8 + "Bé là ai" + rubric K1–K16 (`learning-philosophy.md` mục 1.3, 3.2, 3.3, 6), rà mẫu 12 bài, 2 bài mẫu trước/sau (`docs/audit/sk-125-*`). GĐ 2: sửa hàng loạt Discoverer 97, Scientist 67, rồi soi Explorer, khoảng 23 lô | pm, content-editor (GĐ 2 thêm dev, designer, ios-dev, tester) | **GĐ 1 done `4806a59`** (07/12; Duy "Đúng, sửa hàng loạt": 13a gật, 13b–13e team quyết theo khuyến nghị). **GĐ 2 đang làm: 30/164 bài** (Scientist 16/67, Discoverer 14/97; 08/12 lô 2 xong); bước 0 xong; lô 1, 2 xong (dòng A6a–A6j) |
| A6a | [SK-126](backlog/SK-126-template-kid-friendly-rubric.md) | Bước 0: `content/TEMPLATE.md` theo rubric K1–K16 (6.5) + hạ mức dưới core 2–4 / 3–5; trần ký tự đoạn đọc 260/260 | content-editor → tester | **done `5320488`** |
| A6b | [SK-127](backlog/SK-127-progression-rubric-language.md) | Bước 0: `syllabus-progression.md` mục 7, 8 (K3, K4, K6, K14, 13e) | pm → tester | **done `fcefa58`** |
| A6c | [SK-128](backlog/SK-128-content-cli-terms-report-rubric-warnings.md) | Bước 0: `content-cli terms` (K14 theo thứ tự học) + 5 cảnh báo `rubric_*` (warning); `rules.json` trần ký tự en 270 / vi 265 | dev → tester | **done `7dd9a71`** (2 vòng; npm test 722/722). Nợ: miễn bằng dòng `>` cho `rubric_lead_sentence`/`number_density`, cảnh báo K8, `LEARNING_ORDER` vào `syllabus.json`, chuyển sang error sau các lô |
| A6d | [SK-129](backlog/SK-129-scientist-read-vi-char-ceiling.md) | Bước 0: đo lại trần ký tự đoạn đọc Scientist → EN ≈ ≤ 260, VI ≈ ≤ 260 | designer → pm | **done `7dd9a71`** (máy thật 40/40 đoạn vừa, gap nhỏ nhất 30,3 pt) |
| A6e | [SK-130](backlog/SK-130-rewrite-scientist-2-stars.md) | Lô 1 Scientist: #2 *Các vì sao và vũ trụ*, 8 bài | content-editor ×2, designer, dev, ios-dev, tester | **done `87c40a0`** (1 vòng; trượt K 88 → 2 nhẹ; 6 hình giấy cắt mới; EN 199 / VI 198 clip; iPhone 16 UI 16 pass / 0 fail) |
| A6f | [SK-131](backlog/SK-131-rewrite-discoverer-1-earth-surface.md) | Lô 1 Discoverer: #1 *Bề mặt Trái Đất*, 5 bài | content-editor, designer, dev, ios-dev, tester | **done `100c039`** (2 vòng: K8 bài 04; trượt K 43 → 0; EN 107 / VI 108 clip; gói `be8983b93a53`) |
| A6g | [SK-132](backlog/SK-132-red-tests-after-sk124.md) | Nợ test đỏ: `PlayPackTests` (2, từ SK-117), `WordFitLayoutTests` (1, ghim số câu), `LessonCoversTests` (sha trước SK-120) | tester xác nhận → ios-dev | **done `e91cb76`** (08/12; PlayPack 3/3, WordFitLayout 2/2, LessonCovers 7/7 trên iPhone 16; test không còn ghim số/sha theo gói) |
| A6h | [SK-133](backlog/SK-133-rewrite-scientist-1-solar-system-gravity.md) | Lô 2 Scientist: #1 *Hệ Mặt Trời và trọng lực*, 8 bài | content-editor ×2, designer, dev, ios-dev, tester | **done `e390a26`** (08/12, tester 2 vòng: vòng 1 đỏ fit bài 05 đoạn 5, rút đoạn; trượt K 68/128 → 1/128 nhẹ; K14 máy 33 → 25, 3 bài vượt → 0; EN 256 / VI 250 clip; fit 40/40, gap nhỏ nhất 30,3 pt) |
| A6i | [SK-134](backlog/SK-134-rewrite-discoverer-2-3-dinosaurs-breathing.md) | Lô D2 Discoverer: #2 *Khủng long* + #3 *Hô hấp*, 9 bài (lô #3 phải sửa test từ `ho-hap/01`, `03` trong `QuizWaveOneTests.swift`) | content-editor ×2, designer, dev, ios-dev, tester | **done `29cedbd`** (08/12, tester 2 vòng: vòng 1 đỏ 4 UI test cũ chưa theo bảng kéo SK-117, ios-dev sửa; trượt K 70/144 → 0; EN 229 / VI 230 clip; gói `38b2872f7752` / tách `005edad8ddf5`) |
| A6j | [SK-135](backlog/SK-135-content-cli-rubric-exemptions-k8.md) | Nợ SK-128: miễn `rubric_lead_sentence`/`rubric_number_density` bằng dòng `>` (`> K1:`, `> K16:`), cảnh báo K8 cho ý chính; số "trước" HEAD của lô 2 | dev → tester | **done `503c519`** (08/12; npm test 722 → 731; miễn nhận 8/9 chỗ lô 1, chỗ thứ 9 sửa ở SK-133; mã K8 `rubric_key_point_name` 0 toàn kho) |
| A6k | SK-136 (mở khi tới lượt) | Lô 3 Scientist: #3 *Trái Đất chuyển động* (thứ tự học 3), 7 bài | như SK-133 | todo (kế) |
| A6l | SK-137 (mở khi tới lượt) | Lô D3 Discoverer: #4 *Não bộ và giác quan* + #5 *Thời tiết và thiên tai* | như SK-134 | todo (kế) |

Cập nhật sau mỗi chủ đề. "Có Chơi mới" = Chơi theo giỏ hoặc `arrange_board` (khay bỏ ở SK-078).

| Nhóm | # | Chủ đề | Bài | Trạng thái 01/12 |
| --- | --- | --- | --- | --- |
| Explorer | 1–10 | 10 chủ đề | 64 | **64/64** trong gói `674f5b5283b2` (SK-111, `df9c230`), 64/64 có Chơi mới, 10/10 `## Lộ trình`, ảnh thiếu 0; iPhone 16 xanh. Còn: máy thật, nghe VI, chuyên môn (chờ Duy) |
| Discoverer | 1–6 | pilot | 37 | soạn 37/37; Chơi mới: 25 bài (a) giỏ + *Sông hồ* (không thuộc pilot); bài (b) pilot chờ SK-080 đợt 2; `fact` (SK-076 D0–D3) chưa; `## Lộ trình` 6/6 (`fc72e94`); khay cũ còn 12 bài cần Chơi mới (02/12) |
| Discoverer | 7 | Hệ Mặt Trời | 8 | soạn 8/8 (`edcae64`); Chơi mới chưa đổi; `fact` chưa; lộ trình chưa |
| Discoverer | 8 | Đại dương | 8 | soạn 8/8 (`cceed3a`); như #7 |
| Discoverer | 9 | Nước đổi dạng | 7 | soạn 7/7 (`cceed3a`); như #7 |
| Discoverer | 10 | Sông, hồ và vòng tuần hoàn nước | 7 | soạn 7/7; Chơi mới 6/7 (bài 7 chờ `table`); `## Lộ trình` có |
| Discoverer | 11 | Cây sống thế nào? | 9 | **9/9 xong** (SK-095 `cc3b191`, 03/12): gói `3d5e5f925b61`, validate 0 lỗi, lộ trình 0 lệch, 9/9 Chơi mới, iPhone 16 bài 1 + 9 chơi trọn |
| Discoverer | 12 | Ánh sáng, bóng và cầu vồng | 8 | **8/8 xong** (SK-096 `6d3674b`, 03/12) |
| Discoverer | 13 | Âm thanh quanh ta | 7 | **7/7 xong** (SK-097 `8d85536`, 03/12) |
| Discoverer | 14 | Bảo vệ thiên nhiên | 6 | **6/6 xong** (SK-098 `56b7021`, 04/12). **Discoverer đủ 14/14 chủ đề, 97/97 bài trong gói**; còn 35 bài cũ cần Chơi mới (P2 #11–#13) |
| Discoverer | #7–#9 Chơi mới (05/12) | SK-117 | 36 | **06/12 lượt 10: lô 4 + lô 5 (13 bài) done `944e440` → Chơi mới 97/97, ticket done** (gói `8c007520b447`, route 0 ở 14/14, `SK117DiscovererPlayUITests` lô 4–5 4/4, quét nhãn Discoverer 0 cắt). Ghi cũ: **Lượt 9: lô 3 #7 *Hệ Mặt Trời* 8/8 done `bdef03b`** (gói `a4640f32a8dd`, route 0, `SK117DiscovererPlayUITests` 6/6) → Chơi mới **84/97**; còn 13 bài: lô 4 #1 + #2 + #3 (6), lô 5 #4 + #5 + #6 + *Sông hồ* bài 7 (7). **[SK-117](backlog/SK-117-discoverer-play-remaining-35.md)** (gộp SK-079 phần còn + SK-099 đếm): bảng rà 34 (a) + 2 (c), 0 cần `table`/`tree`/`groups` → không mở SK-080 đợt 2. **Lô 1 #8 *Đại dương* 8/8 + lô 2 #9 *Nước đổi dạng* 7/7 done `84b8e17`** (gói `44778bfee12d`, route 0, `SK117DiscovererPlayUITests` 3/3). Còn 21 bài: lô 3 #7 (8), lô 4 #1 + #2 + #3 (6), lô 5 #4 + #5 + #6 + *Sông hồ* bài 7 (7) |
| Scientist | 1–9 | 9 chủ đề | 67 | **06/12 (lượt 10): 67/67** — SK-110 #9 8/8 done `942cad0` (gói `8c007520b447`, `SK110ScientistTopic9UITests` 3/3, fit85 Scientist 0 cắt). Ghi cũ: **06/12 (lượt 9): 59/67 đã commit** — SK-107 #8 8/8 `2406be2`, SK-108 #5 7/7 `4b97543`, SK-109 #6 6/6 `28e5976` (gói `7880853e65ce`, 33 chủ đề / 231 bài). Còn **SK-110 #9 8 bài**: soạn + hình xong, `ids` có (trừ 2 khối Khởi động mới bài 7 `w3`, bài 8 `w1`), validate 0 lỗi, images lệch khung 0; còn designer 8 hình lựa chọn Khởi động mới (`windCause` ×4, `airJars` ×4) → dev ids, validate, images, tts, `lesson_id` vào `syllabus.json`, build, check-pack → ios-dev → tester → commit = **67/67**. Ghi cũ: **05/12 (lượt 8): vẫn 38/67 đã commit.** SK-107 #8 8/8 soạn + hình + clip + trong gói `44778bfee12d`, tester đạt mọi tiêu chí trừ 2 ảnh (đã sửa: thay tranh Levitan, alt xoài) → commit sau build chung với SK-108. SK-108 #5 7/7 soạn + hình + ids + clip EN/VI (bài 6 clip chờ sửa câu mở, đã sửa), chưa build. **38/67** (04/12, gói `4f574e0bd696`, 30 chủ đề / 210 bài): #1 8 (`2180eec`), #2 8 (SK-103 `6d72a21`), #3 7 (SK-104 `57e1be6`), #4 7 (SK-105 `9edd1cc`), #7 8 (SK-106 `0ed178a`). Kế theo thứ tự học: #8 *Đa dạng sự sống* (SK-107), #5 *Lịch sử Trái Đất* (SK-108), #6 *Di truyền* (SK-109), #9 *Trái Đất đang nóng lên* (SK-110). Ghi cũ: **8/67** (03/12: #1 *Hệ Mặt Trời và trọng lực* 8/8, SK-102 `2180eec`, gói `3d5e5f925b61`). #2 *Các vì sao và vũ trụ* (SK-103, lượt 6): soạn 8/8, ảnh 8/8, có id; validate 1 lỗi `arrange_card_count` bài 7 đã sửa (thẻ thứ 5 vẽ xong) + 70 cảnh báo đã sửa, chưa chạy lại; chưa tts, build. Ghi cũ: **1/67** (#1 bài 4 *Vì sao có mùa?*, gói `2159434a3473`, chơi trọn iPhone 16 + iPad Air, `7026a85`); danh mục 67 bài (`e8b2066` + `7026a85`); format SK-101 done `7026a85`. **Lượt 5:** SK-102 #1 nháp đủ 7 bài còn lại (bài 1–3, 5–8, có id), bài 4 đoạn 5 rút chữ; validate 1 lỗi (`08:152`); chưa ảnh (~200 hình vẽ + ~40 ảnh thật), chưa clip, chưa build → vẫn 1/67 xong |

Số Chơi mới theo chủ đề Discoverer cần dev đếm lại bằng `validate --topic-summary` ở lượt build đầu (SK-099).

## P0 · Explorer trên máy

| # | Ticket | Việc | Agent | Trạng thái | Phụ thuộc |
| --- | --- | --- | --- | --- | --- |
| 0 | [SK-113](backlog/SK-113-mute-audio-in-agent-runs.md) | Cờ DEBUG `-SKMuteAudio YES` / env `SK_MUTE_AUDIO=1`: app không phát tiếng; mọi UI test chạy tắt tiếng qua `SKApp.make()` | ios-dev → tester | **done `2f1c2a0`** (unit 633, UI 80 pass / 0 fail, iPhone 16; Release không có cờ). Góp ý tester 1 (clip hỏng không còn làm đỏ `AudioUITests`) gộp vào SK-091 | — |
| 1 | [SK-089](backlog/SK-089-check-0696bc3-device-gaps.md) | Kiểm phần chưa ai xem của bản 0696bc3: iPad, iPhone nhỏ, VoiceOver, Giảm chuyển động, Đúng/Sai Discoverer, đường bay vào giỏ ở 3 chỗ, cuộn tới bài kế; gộp lượt chạy lại bộ UI của SK-060 | tester → ios-dev | **done `2aeec42`** (3 vòng; L1–L6 sửa; G1, G4 trong `8e5dda9`). Còn: VoiceOver thật, màn 375×667 (máy không có iPhone SE) | — |
| 2 | [SK-090](backlog/SK-090-basket-flight-numbers-review.md) | Designer duyệt số đo đường bay vào giỏ, ghi vào SK-071, SK-079 | designer | **done `2aeec42`** (đổi: iPad 420 ms, đĩa bay vào không `pop`; nảy về đúng 1) | — |
| 2b | [SK-112](backlog/SK-112-ipad-own-layouts.md) | Epic layout iPad riêng dọc + ngang (Duy 01/12); iPhone giữ khoá dọc | designer → ios-dev → tester | canvas A–E + token **`8e5dda9`**; **mục B done `8e5dda9`**; **mục C + T1–T3, T5–T9 done `831b925`** (2 vòng; iPad 6/7 + 256 unit, iPhone 10/10). **mục D done `cdcbbe4`** (lượt 3, 2 vòng; iPad DesignSystem 67, LessonPlayer 264, `IPadLayoutUITests` 4/4, `SK084ExplorerHintUITests` 2/2; `SK112QuizIPadUITests` 0/2 do lỗi của test T19, T20, tester đã sửa, chưa chạy lại → chạy đầu D2; iPhone 16 `LessonUITests` 8 + 1 skip, SK084 2/2). **D2 done `1e8ef6c`** (02/12, 3 vòng: T22 iPhone đứng 12,5 s, T27 iPad đứng khi máy cạn swap; vòng 3 iPad `SK084ExplorerHintUITests` 2/2, `SK112QuizIPadUITests` 2/2 lần đầu chạy hết, LessonPlayer 267; iPhone SK084 2/2, `testAccessibilityAudit` pass; design-tokens 10/10). **Mục A + T30, T31 done `f3cbd73`** (03/12, 3 vòng: A-1 là khung a11y TextField nới 7 pt, app đúng, test đo lại bằng avatar; iPad `SK112HomeIPadUITests` 4/4, `LayoutMetricsTests` 15/15; iPhone `OnboardingUITests` 10 + 1 skip, `InfoPlistTests` 13/13). Kế: mục E; góp ý tester (nút Tiếp Chào mừng dọc nhô khỏi cột 560, dải tab đáy che thẻ cuối Trang chủ dọc, `if start.exists` ở test). Ghi cũ: **Mục A (lượt 5): ios-dev code xong, tester vòng 1 KHÔNG ĐẠT** (A-1 chặn: Hồ sơ iPad dọc cột 654 > 640 `SK112HomeIPadUITests.swift:71`, Trang chủ + Chủ đề iPad chưa đo; A-2: `OnboardingUITests.swift:199` mong đợi cũ "Scientist học thử Discoverer"); chưa commit. Kế: ios-dev vòng 2 A-1, A-2 → tester (lệnh ở ticket) → commit; rồi E | sau #1 |
| 3 | [SK-091](backlog/SK-091-audio-never-freezes-app.md) | Phát clip không làm đứng app khi CoreAudio kẹt | ios-dev | todo | sau #1 (cùng simulator) |
| 4 | [SK-093](backlog/SK-093-lesson-chrome-follows-learning-language.md) | Chữ khung màn bài học theo chế độ học (phương án B), gộp nhãn VoiceOver thẻ thưởng song ngữ (mã SK-092 không dùng, gộp vào đây) | content-editor → dev (ui-voice) → ios-dev | todo | sau #3 |
| 5 | [SK-094](backlog/SK-094-composed-image-credit-parts.md) | Màn Nguồn hình hiện tác giả của ảnh ghép CC BY (`credit.parts`) | tester kiểm → ios-dev sửa nếu thiếu | todo | — |
| 6 | SK-054 | Máy quét `alt` của tester; sửa `alt` máy báo | tester, content-editor | todo (phần app agent xong) | — |
| 7 | [SK-111](backlog/SK-111-explorer-polish-after-device-build.md) | Explorer: `[CẦN KIỂM]` có nguồn, `image_small`, 3 hình 5:2, ảnh Openverse, lộ trình #1 | content-editor, designer, dev build | **đang làm, chưa commit**: A (799 → 653 cờ), D (5 → 3 dự tính), B (`image_small` 49 → 0), C (Openverse lệch 0) xong trên file. Còn: content-editor sửa brief/ghi chú tả ảnh cũ (Quy Nhơn, đồi chè, Phan Xi Păng) + số tim chuột `co-the-cua-em/03:146`; dev mục E (build lại toàn Explorer vì cache ảnh đổi); tester rà mẫu 20 dòng A (ưu tiên 13 dòng "lời trang") + ảnh mới | — |
| 7a | SK-111 | (xem dòng 7) | | **done `df9c230`** (2 vòng; lỗi chặn mặt trẻ ở `tray_school` sửa bằng ảnh mới; gói `674f5b5283b2`, check-pack OK 2417 ảnh lỗi 0; cờ 799 → 653; `image_small` Explorer 49 → 0; `topic_route_mismatch` 5 → 3) | — |
| 7b | [SK-114](backlog/SK-114-explorer-polish-round-f.md) (trước gọi "SK-111 F") | *Gọi tên* bài 2, 5, 7 Chơi sang `arrange_board/axis` để `topic_route_mismatch` về 0. Gộp: `tray_hill` vs `tray_grass_hills` quá giống (đổi một ảnh); `tray_hat` nhãn số ít mà ảnh ~12 nón; `explore_sandy` `alt.vi` + nhãn "White sand · Cát trắng" sang "màu nhạt" (sinh lại clip); `fact` chè ở `02-nui-va-doi` đổi sang ý về đồi; `feedback` "Is the sky bright here?" ở `02-ngay-va-dem:311` không soi được vào ảnh; thẻ Village nửa dưới ruộng giống thẻ Rice field; `q4_school` trống nửa phải; `tray_fish` (*Gọi tên* 08) cá quá nhỏ. Ngoài Explorer: ảnh "Qui Nhon Beach" lệch tên tác giả ở 3 file Discoverer (`dai-duong/bien-sau-toi-tam.json:252`, `dai-duong/ca-voi-va-rua-bien-di-xa.json:383`, `nuoc-doi-dang/bang-o-hai-cuc-va-tren-nui-cao.json:144`) → SK-079/SK-077 Discoverer | content-editor, designer → dev build → tester | **done `a74af9a`** (lượt 3: gói `f5e36eb59c87`, `topic_route_mismatch` Explorer 0, `image_small` 0, clip mới EN 35 / VI 30, check-pack OK 2413 ảnh lỗi 0; *Gọi tên* 2/5/7 chơi trọn iPhone 16). Góp ý ảnh cho lượt sau (→ designer: tôm bài 7 khó đếm chân, nhện q4 nhỏ, chó con có chân chó khác; → content-editor: `explanation_wrong` dơi "It has fur" mà ảnh ngược sáng). Trước đó: content-editor 2 vòng (F1 trục bài 2/5/7, q4 sang `single_choice`, F3–F6, F8 `alt.vi` Discoverer), designer 2 vòng (ảnh F1/F2/F7/F8, q4 mới; `image_small` 0). Còn: content-editor sửa `alt`/brief dơi bay (`q4_bat` bài 5, `q5_bat` + từ `bat` bài 2) và `alt` số ít ảnh nón ở chỗ khác → dev F9 (`ids` trước vì block `arrange` mới id trống; validate, images check, tts ~27 cặp + 6 dòng EN, build) khi không có xcodebuild → tester (check-pack, ảnh, *Gọi tên* 2/5/7 chơi trọn iPhone 16) → commit | sau SK-111 |
| 7c | [SK-115](backlog/SK-115-explorer-image-notes-after-sk114.md) | Góp ý ảnh sau SK-114: tôm, nhện, chó con, dơi | designer, content-editor → dev build chung SK-102 → tester | **done `2180eec`** (03/12, chung SK-102). Ghi cũ: designer đổi 3 ảnh (fetch xong, `image_small` 0); còn content-editor sửa brief/alt 3 ảnh + câu dơi (đề xuất ở Thảo luận), clip dơi, build, tester | — |
| 8 | SK-077 (phần Explorer) | Ảnh theo luật 6–13 ở Explorer | designer, content-editor | todo | gộp vào #7 |

## P1 · Đề xuất không chặn nội dung

| # | Ticket | Việc | Agent | Trạng thái |
| --- | --- | --- | --- | --- |
| 9 | [SK-086](backlog/SK-086-collectibles-vs-badges.md) | Chốt C' giữ hiện trạng: thẻ + huy hiệu mạch tính tự động (đã có từ SK-035), không thêm huy hiệu chủ đề, thử thách tuần ngoài MVP | pm | **done `008aba6`**: đã sửa `prd.md` mục 3, 5, 8 và `technical-plan.md` A2, A3, A5, A8, B4.1, B5, B5.5, S5, QĐ 8, 13; Explorer đọc to tên mạch → SK-112 E |
| 10 | [SK-085](backlog/SK-085-quiz-engagement-research.md) | Bảng tham số nhịp quiz; đo A làm luôn; B, playtest → Duy | pm → dev, ios-dev | **đề xuất 01/12**; ticket con dev/ios-dev ở P4 sau SK-083; còn nguồn nghiên cứu (cần agent web) |

## P2 · Hoàn tất Discoverer (mở lại sau P0)

| # | Ticket | Việc | Agent | Trạng thái | Phụ thuộc |
| --- | --- | --- | --- | --- | --- |
| 11 | SK-099 (tạo khi tới lượt) | Discoverer chạy trên máy: câu gợi ý bị cắt (hướng 3), `check_all`, giỏ Discoverer trên gói thật; đếm Chơi mới theo chủ đề | ios-dev, dev, tester | todo | P0 xong |
| 12 | SK-080 đợt 2 | `table`, `tree`, `groups` (+ `axis`, `stack` nếu chưa đủ); bài (b) pilot | dev, tester, designer, ios-dev | todo | #11 |
| 13 | SK-079 phần còn | Bài (b) pilot; #7–#10 bài (a) đổi giỏ; *Sông hồ* bài 7 `table` | content-editor, designer | todo | #12 cho (b) |
| 14 | SK-081 phần Discoverer | `## Lộ trình` 10 chủ đề Discoverer; sửa Khởi động *Sông hồ* | content-editor | **done `fc72e94`** (lượt 4): lộ trình #1–#9, `topic_route_missing` 0, `mismatch` 0 ở #1–#9 (6 còn ở *Sông hồ* chờ Chơi mới); Khởi động *Sông hồ* đã đủ ≥ 2 dạng. Còn: chép `thinking_tool` lên frontmatter 60 bài ở lượt mở bài kế; danh sách lệch R1–R5 theo bài ở ticket → SK-079/SK-080/SK-082. **Chơi mới còn thiếu 35/60 bài** (#1 2, #2 2, #3 2, #4 1, #5 1, #6 4, #7 8, #8 8, #9 7) + *Sông hồ* bài 7 | — |
| 15 | SK-082 phần Discoverer | Giải 120 ô `[?]` #7–#9; danh sách sửa Quiz theo bài | content-editor | todo | — |
| 16 | SK-076 + SK-074 đợt 5–12 | `fact` Discoverer D0–D3 (pilot trước), ảnh pilot theo chủ đề (SK-077 phần B), máy báo, rà từ EN | content-editor, designer, dev | todo | #13 cho từng chủ đề (giỏ trước `fact`) |
| 17 | [SK-095](backlog/SK-095-discoverer-11-how-plants-live.md) | Discoverer #11 *Cây sống thế nào?* (9 bài) | content-editor, designer, dev, tester | **done `cc3b191`** (03/12). Ghi cũ: `_topic.md` + bài 1–3 nháp, có id, `syllabus.json` gắn `topic_id`; validate 1 lỗi; câu pm ở Thảo luận (bài 9 giỏ ở bậc 4, từ "photosynthesis", khoá `collectible.set.plant_life` → ios-dev). Kế: sửa lỗi, bài 4–9, ảnh | TEMPLATE hiện hành |
| 18 | [SK-096](backlog/SK-096-discoverer-12-light-shadows-rainbows.md) | Discoverer #12 *Ánh sáng, bóng và cầu vồng* (8) | như trên | **done `6d3674b`** (03/12, lượt 7; iPhone 16 `SK096LightUITests` 3/3) | #17 |
| 19 | [SK-097](backlog/SK-097-discoverer-13-sounds-in-nature.md) | Discoverer #13 *Âm thanh quanh ta* (7) | như trên | **done `8d85536`** (03/12; `SK097SoundsUITests` 3/3) | #18 |
| 20 | [SK-098](backlog/SK-098-discoverer-14-caring-for-nature.md) | Discoverer #14 *Bảo vệ thiên nhiên* (6) | như trên | **done `56b7021`** (04/12, tester 2 vòng: vòng 1 chặn ảnh chai có nhãn hiệu; nhãn thẻ bài 4, 6 rút ≤ 18 ký tự; `SK098NatureUITests` 3/3) | #19 |
| 20b | [SK-116](backlog/SK-116-play-card-labels-truncated.md) | Nhãn thẻ Chơi + bong bóng mascot bị cắt trên iPhone 16 (Scientist nhãn 25–45 ký tự; `stack` 5 thẻ che ảnh) | designer → ios-dev → tester | **done `d4f8284`** (lượt 9: 43 nhãn rút, quét `fit85` cả gói 95 bảng / 755 tên / 0 cắt; luật validate giữ warning, 106 `arrange_label_long` máy đo không cắt). Ghi cũ: **vòng 2 commit `b694bf3`** (05/12: băng cuộn, `axis` so le, `stack` ngang ảnh 100 %, bong bóng 4 + 4 dòng 0 cắt trên 88 bảng, luật validate `arrange_label_long`/`arrange_word_long`/`play_message_long` warning 22/21; UI 20/20, unit xanh). Còn: quét `fit85` báo 43 thẻ / 19 bài cắt → content-editor đã rút trên file (chưa clip/build); quét lại xanh thì done, pm chuyển luật sang error khi validate 0 | — |
| 21 | SK-063, SK-064, SK-062 phần agent | tester rà lượt sửa N1–N5 (SK-063); so artboard bản đồ với app, chụp bản đồ Scientist (SK-064); `IPadLayoutUITests` (SK-062) | tester | todo | — |

Ticket SK-095–SK-098 tạo khi tới lượt (mẫu SK-068). Ticket chủ đề mới soạn thẳng theo TEMPLATE hiện hành: Chơi mới, `fact`, `## Lộ trình`, `thinking_tool`.

## P3 · Scientist (nền tảng trước, nội dung sau)

| # | Ticket | Việc | Agent | Trạng thái | Phụ thuộc |
| --- | --- | --- | --- | --- | --- |
| 22 | [SK-100](backlog/SK-100-scientist-catalog.md) | Danh mục Scientist 9 / 65 theo `syllabus.md` mục 5 và bản rà 18/11 mục 4.3; tên bài EN/VI; `_topic.md` khung | pm, content-editor, dev (danh mục) | **done `e8b2066`** (lượt 4): 9 chủ đề / 65 bài trong `syllabus.json` (cả app 33 / 226), thứ tự học 1, 2, 3, 4, 7, 8, 5, 6, 9; 4 icon mới, 11 icon nghỉ; `syllabus.md` mục 5 sửa; validate 0 lỗi, schema 209, cli 588, iOS 644/645 (1 đỏ có sẵn `LessonCoversTests`, → ios-dev). #8 vi sinh vật: **Duy 02/12 "Giữ cả 2"** → SK-100b (content-editor thêm 2 bài vào `_topic.md`, dev `syllabus.json` 67 / cả app 228, ios-dev test đếm, tester) | — |
| 23 | [SK-101](backlog/SK-101-scientist-lesson-format.md) | Format Scientist: đoạn đọc dài, thí nghiệm tại nhà, câu hỏi mở; schema, `rules.json › scientist`, vector, canvas, app | pm (spec) → designer, dev, tester, ios-dev | **done `7026a85`** (lượt 4, chung SK-100b, tester 3 vòng; iPhone 16 swift-testing 90/90 + UI 3/3, iPad Air 10 + UI 3/3; vector 236/236, Swift `lesson-xp` 14/14; content-schema 225, content-cli 625, design-tokens 10). Nợ ghi ở ticket dòng trạng thái | #22 song song |
| 24 | [SK-102](backlog/SK-102-scientist-he-mat-troi-va-trong-luc.md) → SK-110 | 9 chủ đề Scientist, mỗi chủ đề một ticket, thứ tự học 1, 2, 3, 4, 7, 8, 5, 6, 9 | content-editor, designer, dev, tester | **04/12: SK-103 `6d72a21`, SK-104 `57e1be6`, SK-105 `9edd1cc`, SK-106 `0ed178a` done; kế SK-107 (#8 *Đa dạng sự sống*, thứ tự học 6).** **SK-102 done `2180eec`** (03/12). **[SK-103](backlog/SK-103-scientist-cac-vi-sao-va-vu-tru.md) Scientist #2 đang làm (lượt 6)**: soạn + ảnh xong, id có, khoá `collectible.set.universe` (chưa commit). Kế như SK-096; rồi SK-104 (#3 thứ tự học). Ghi cũ SK-102 lượt 5: 7 bài nháp + id; thí nghiệm bài 2, 4, 6; validate 1 lỗi `md_bad_value` `08-sao-hoa-co-su-song-khong.md:152`. Kế: content-editor sửa lỗi + câu pm ở Thảo luận → designer hình (bài 1, 2, 5 trước vì bài khác mượn ảnh; giấy phép NASA/JPL, HiRISE) → dev images, tts `--no-review`, build `--min-app-version 0.4.0`, check-pack → tester. SK-103 trở đi todo | #23 |

## P4 · Phần còn lại

| # | Ticket | Việc | Agent | Trạng thái |
| --- | --- | --- | --- | --- |
| 25 | SK-083 | Quiz engine (spec, `plan`, `check`, `report`); tham số SK-085 sống ở đây | dev, content-editor, designer, tester | todo (4 câu mục 8 PM chốt trong lượt này) |
| 26 | SK-056 → SK-055 | `images fetch` thumbnail Commons; mục cắt khung thẻ từ | dev → designer | todo |
| 27 | SK-020 phần kỹ thuật | Chuẩn bị TestFlight không tốn tiền: scheme Release, `ExportOptions`, kiểm `Info.plist`, privacy manifest, tài liệu bước. Tài khoản, chứng chỉ → Duy | ios-dev | todo |
| 28 | SK-088 phần kỹ thuật | StoreKit 2 với file `.storekit` cục bộ, `billing_entitlements` + RLS trên staging, màn khoá + cổng phụ huynh (tắt bằng cờ). Giá, gói, thời điểm bật → Duy | designer, dev, ios-dev, tester | todo |
| 29 | SK-019 | Luồng vàng: thu về iPhone 16 (một simulator), iPad chỉ một lượt trong SK-089 | tester | todo |
| 30 | SK-034, SK-043, SK-044, SK-057 | PM rà tiêu chí còn lại và đóng; SK-057 sửa chữ "khi SK-057/SK-061 xong" thành hiện hành | pm | todo |
| 31 | Bố cục chip nhóm, lỗi kệ sức chứa 4 | `docs/tasks.md` mục 4 (chỉ còn ở Discoverer) | designer, ios-dev | todo (xem lại sau SK-078, có thể hết hiệu lực) |
| 32 | SK-024 | `content-cli tts` VI: đã làm thực tế (VieNeu chạy trong pipeline); PM đối chiếu và đóng | pm | todo |
| 99 | SK-087 | Hai bé cùng lúc | pm | **sau release v1 (Duy 30/11), không làm** |

## Đối chiếu ticket cũ (01/12)

Cây làm việc sạch (`git status` 0 dòng); mọi việc tới `0696bc3` đã commit. Vì vậy các ticket "chờ Duy commit" thật ra đã commit; chỗ còn lại chỉ là tiêu chí máy thật, nghe clip hoặc chuyên môn.

| Nhóm | Ticket | Đánh giá | Lý do |
| --- | --- | --- | --- |
| Done thật (agent) | SK-001–SK-018, SK-021, SK-022, SK-025, SK-029 | agent xong, chờ Duy | Nền GĐ 0 (schema, engine, app khung, TTS, gói); app đang chạy trên đó từ 11/2026; còn lại là đánh dấu đóng, không có việc agent |
| Done | SK-023, SK-026 (GĐ 0), SK-027, SK-028, SK-065, SK-066, SK-067, SK-068 | done | Đã ghi done trong ticket; commit `edcae64`, `cceed3a`, `935e278` |
| Agent xong, chờ Duy | SK-031, SK-032, SK-036–SK-039, SK-041, SK-045, SK-046, SK-048–SK-051, SK-053, SK-058, SK-061 | agent xong, chờ Duy | Bài đã soạn, vào gói, chơi được (64/64 Explorer, pilot Discoverer); còn tên/ảnh Duy chọn, nghe VI, chuyên môn. SK-051 dòng trạng thái ghi `todo` là sai: bài đã vào gói (`docs/tasks.md` mục 1) |
| Agent xong, chờ Duy | SK-030, SK-033, SK-035, SK-040, SK-042, SK-047, SK-059, SK-060, SK-062, SK-064, SK-069, SK-070, SK-072, SK-073, SK-075, SK-078, SK-084 | agent xong, chờ Duy | Đã commit (`2a13db4` … `0696bc3`); còn máy thật (VoiceOver, iPad, Giảm chuyển động), publish canvas. SK-072, SK-073: tiêu chí khay hết hiệu lực từ SK-078 |
| Còn việc agent | SK-054, SK-071, SK-074, SK-076, SK-077, SK-079, SK-080, SK-081, SK-082 | xếp trong P0/P2 | Xem các dòng trên |
| Còn việc agent | SK-034, SK-043, SK-044, SK-057, SK-024 | P4 dòng 30, 32 | PM rà và đóng |
| Chờ Duy | SK-020, SK-088 (phần tiền/Apple), SK-085 (đo lên server, playtest) | chờ Duy | `cho-duy.md` |
| Sau v1 | SK-087 | không làm | Duy 30/11 |

## Nhật ký lượt chạy

| Ngày | Ticket | Kết quả | Commit |
| --- | --- | --- | --- |
| 01/12 | — | Lập hàng đợi, `cho-duy.md`, ticket SK-089–SK-094, SK-100, SK-101, SK-111, SK-112 | `2aeec42` (kèm) |
| 01/12 | SK-089, SK-090 | tester 3 vòng; iPhone 16 19 UI + 256 unit, iPad 6 UI xanh | `2aeec42` |
| 01/12 | SK-112 canvas + B | 28 artboard iPad A–E, token `layout.ipad.*`, app Học/Tổng kết/Thưởng iPad; iPad UI 5/5, DesignSystem 67, design-tokens 10/10 | `8e5dda9` |
| 01/12 | SK-111 A–D | xong trên file, chờ E + tester | — |
| 01/12 | SK-085, SK-086 | đề xuất PM ghi ở ticket | — |
| 01/12 (lượt 2) | SK-113 | cờ tắt tiếng DEBUG; unit 633, UI 80 xanh iPhone 16 (bộ đầy đủ ~110 phút) | `2f1c2a0` |
| 01/12 (lượt 2) | SK-086 | sửa `prd.md`, `technical-plan.md` | `008aba6` |
| 01/12 (lượt 2) | SK-111 | content-editor ghi chú ảnh, designer thay 3 ảnh (mặt trẻ, núi), dev build 2 lần, tester 2 vòng | `df9c230` |
| 01/12 (lượt 2) | SK-112 C | ios-dev 2 vòng, tester chạy test (ios-dev bị ngắt giữa lượt test dài) | `831b925` |

| 01/12 (lượt 3) | SK-112 D | tester vòng 2 đạt (T13–T15) | `cdcbbe4` |
| 01/12 (lượt 3) | SK-114 | content-editor vòng 3, dev F9, tester chơi trọn 3 bài | `a74af9a` |
| 02/12 (lượt 3) | SK-112 D2 | designer token T18, ios-dev 3 vòng (T22, T27), tester 3 lượt | `1e8ef6c` |
| 02/12 (lượt 3) | SK-100 | content-editor 9 `_topic.md`, pm chốt; chưa commit | — |
| 02/12 (lượt 4) | SK-081 Discoverer | content-editor lộ trình #1–#9, tester validate | `fc72e94` |
| 02/12 (lượt 4) | SK-100 | content-editor order, dev danh mục, designer 4 icon, ios-dev test + asset, tester | `e8b2066` |
| 02/12 (lượt 5) | SK-102, SK-095, SK-115, SK-112 A | 2 content-editor 7 bài Scientist #1; content-editor #11 bài 1–3; designer 3 ảnh + T30/T31; ios-dev mục A + nợ SK-101; dev ids + validate; tester mục A vòng 1 không đạt. Dừng theo lời Duy (reset máy) | xem progress |
| 03/12 (lượt 6) | SK-112 A | ios-dev 2 vòng (sửa test), tester 2 vòng | `f3cbd73` |
| 03/12 (lượt 6) | SK-102 + SK-115 | content-editor, 2 designer, dev pipeline, ios-dev test nghiệm thu, tester | `2180eec` |
| 03/12 (lượt 6) | SK-095 | content-editor bài 4–9, 3 designer, dev, tester | `cc3b191` |
| 03/12 (lượt 6) | SK-103, SK-096 | soạn + ảnh xong; dev pipeline bị ngắt giữa tts; chưa commit | — |
| 03/12 (lượt 7) | SK-103, SK-096 | dev tts VI + build `f454106ff4ce`, ios-dev test, tester 39/39 | `6d72a21`, `6d3674b` |
| 03/12 (lượt 7) | SK-104, SK-097 | 2 + 1 content-editor, 4 designer, dev `4bf4fcdeb163`, tester 6 UI + 30 unit | `57e1be6`, `8d85536` |
| 04/12 (lượt 7) | SK-105 | 2 content-editor, 2 designer (1 bị ngắt, làm lại), dev `330c8d3d4f14`, tester | `9edd1cc` |
| 04/12 (lượt 7) | SK-098 | content-editor, 2 designer (bị ngắt, làm lại), tester 2 vòng (ảnh chai nhãn hiệu, nhãn thẻ cắt) | `56b7021` |
| 04/12 (lượt 7) | SK-106 | 2 content-editor, 2 designer, dev `c0db1e5d1c43` → `4f574e0bd696`, tester 2 vòng (2 ảnh có chữ) | `0ed178a` |
| 05/12 (lượt 8) | SK-116 vòng 2 | designer spec C + A, ios-dev 2 vòng, dev luật validate, tester 2 vòng | `b694bf3` |
| 05/12 (lượt 8) | SK-117 lô 1–2 | content-editor rà 36 bài + 2 lô, 2 designer, dev (2 lượt, 1 bị ngắt), tester | `84b8e17` |
| 05/12 (lượt 8) | SK-107, SK-108 | SK-107 tester vòng 1 chặn 2 ảnh (đã sửa); SK-108 soạn + hình + clip; chưa commit | — |
| 05/12 (lượt 9) | SK-107, SK-108, SK-116 | dev pipeline (2 lần, lần 1 bị ngắt giữa tts) gói `cc7854f05ce4`, ios-dev test, tester 45 pass / 1 lớp đỏ ngoài bộ (`KeyPointPicturesTests` thiếu dòng SK-108, ios-dev đã sửa) | `2406be2`, `4b97543`, `d4f8284` |
| 05/12 (lượt 9) | SK-117 lô 3 | content-editor, designer, dev gói `a4640f32a8dd`, ios-dev, tester | `bdef03b` |
| 05–06/12 (lượt 9) | SK-109 | 2 content-editor, 2 designer, dev 2 lượt, ios-dev, tester 2 vòng (vòng 1 chặn `syllabus.json` thiếu `lesson_id`). Commit ghi đồng tác giả "Claude Opus 5" (cấu hình phiên tester), không amend | `28e5976` |
| 05–06/12 (lượt 9) | SK-110 | 2 content-editor, 3 lượt designer, dev ids + validate; chưa tts/build | — |
| 06/12 (lượt 11) | SK-118, SK-119 | SK-118: dev liệt kê, content-editor 9 brief, designer 3 ảnh, dev luật + build `0c8f9aab8c8f`; lượt iPhone 16 đầu CoreSimulator chết. SK-119 (Duy ưu tiên): dev Opus + build, ios-dev sniff `.caf`, tester vòng 1 bắt clip gói không phát (967 frames/packet), dev vòng 2, tester đạt | `35e9a00`, `e4d9ab5` |
| 06/12 (lượt 12) | SK-120, SK-122 | SK-120: dev đo + 30 mẫu × 7 phương án, ios-dev đo khung theo vai trò, designer chọn 800/640/512 WebP, pm chốt, dev pipeline + gói `1aabbff1478e`, ios-dev test WebP + build, tester đạt vòng 1. SK-122: dev README + dọn cache, ui-voice giữ m4a | `c1f14a8`, `697e633` |
| 06/12 (lượt 13) | SK-121 → SK-123, SK-124 | Duy chốt R2. pm tách epic, sửa `technical-plan.md` B4.3/B6/B8.0, `cho-duy.md` 1c (hướng dẫn tạo bucket + `.env`). SK-123: dev build split + publish R2, tester đạt. SK-124: designer spec + 5 SVG, content-editor 22 khoá chữ, ios-dev downloader + UI (sửa thêm chủ đề archived lọt hành trình); tester review diff đạt, lượt simulator hoãn vì thiếu RAM | `a91cdcc` |
| 06/12 (lượt 10) | SK-110, SK-117 lô 4–5 | designer 8 hình Khởi động; 2 content-editor + 1 sửa con trỏ/q5; 2 designer (4 + 8 hình mới, 2 nền, ~35 bản cắt); dev SK-110 tts (EN 902 / VI 896), pipeline lô 4–5 + build `8c007520b447` (34/239), check-pack exit 0; ios-dev test; tester 12 UI + 14 Swift Testing pass / 0 fail. **Chạm đích 3 nhóm** | `942cad0`, `944e440` |
| 07/12 | SK-125 GĐ 1 | pm: nguyên tắc 8, sửa "Bé là ai" Discoverer/Scientist, rubric K1–K16 (bản 1.1 sau rà mẫu), ước lượng GĐ 2; 3 content-editor song song: rà 6 bài Discoverer (trung bình trượt 8,5/16), rà 6 bài Scientist (12/16), 2 bài mẫu trước/sau (bài sao 16 → 0 trượt, 8 → 3 thuật ngữ; bài trăng 11 → 0). Chờ Duy gật (`cho-duy.md` mục 13) | — |
| 07/12 (lượt 2) | SK-125 GĐ 1 → GĐ 2 | Duy "Đúng, sửa hàng loạt" (13a gật; 13b–13e team quyết theo khuyến nghị). pm đóng GĐ 1, mở SK-126–SK-132; tester commit docs GĐ 1 (`git status content/` rỗng trước commit) | `4806a59` |
| 07/12 (lượt 2) | SK-126–SK-131 (SK-125 GĐ 2 bước 0 + lô 1) | content-editor TEMPLATE; pm progression; dev `terms` + 5 cảnh báo; designer đo trần ký tự (260/260); 3 content-editor viết lại 13 bài, vòng 2 sửa lỗi validate + ảnh, vòng 3 K8; 2 lượt designer (6 hình giấy cắt); dev pha A/B/vòng 3 (TTS VI 92 + 16 phút, 2 lần build + check-pack); ios-dev 5 test mới + `KeyPointPicturesTests` 2 dòng; tester 1 lượt iPhone 16 (22 phút, UI 16 pass / 0 fail / 1 skip, fit 40/40) + 2 vòng commit | `5320488`, `fcefa58`, `87c40a0`, `100c039`, `7dd9a71` |
| 08/12 | SK-132–SK-135 (SK-125 GĐ 2 lô 2) | pm mở SK-133–SK-135; 4 content-editor song song (Scientist #1 A/B, *Khủng long*, *Hô hấp*) + dev SK-135 + ios-dev SK-132; dev pha A, designer (ảnh táo PD, gỡ 13 khoá mồ côi), tester chấm lại rubric **trước TTS** (6 bài đủ + K8 11 bài; bắt K5 ở 4 bài, K10, K14, `key_point_picture`, `age_words_en` 0 → 44); 4 content-editor vòng 2, tester vòng 2 đạt rubric; dev B1 TTS (VI Scientist 203 phút); vòng 3 sửa nhỏ, designer vòng 2; dev B2 build; ios-dev test; tester vòng 1 (SK-132 đạt; SK-133 đỏ fit, SK-134 đỏ 4 UI test cũ); content-editor vòng 4 + ios-dev vòng 2 + dev vòng 4; tester vòng 2 đạt | `503c519`, `e91cb76`, `e390a26`, `29cedbd` |
| 02/12 (lượt 4) | SK-101 + SK-100b | designer 9 artboard, 15 token, 45 icon đồ dùng, 39 hình bài mẫu; dev schema + 17 mã + vector + gói `2159434a3473`; content-editor TEMPLATE + bài mẫu + #8 thêm 2 bài (Duy "Giữ cả 2"); ios-dev 3 vòng; tester 3 vòng | `7026a85` |

**Ghi chú điều phối (lượt 3):** máy Mac cạn swap ở lượt test D2 vòng 2 (mọi test chậm 5–10 lần, một lượt ~4 giờ, hai lỗi treo không tái hiện ở vòng 3). Tester nay đo `sysctl vm.swapusage` trước mỗi lượt. Biến `TEST_RUNNER_SK_SCREENSHOT_DIR` không tới runner khi gọi `xcodebuild test` kiểu hiện tại: ảnh lấy bằng `xcresulttool export attachments`.

**Ghi chú điều phối (lượt 2):** agent ios-dev và dev hay bị buộc bàn giao khi lệnh dài (xcodebuild test, check-pack) còn chạy nền, lệnh bị ngắt. Cách làm đang chạy được: ios-dev chỉ code + `build-for-testing`; tester chạy lượt test foreground và commit. Hai tester commit song song dùng `git commit -- <paths>`. Dòng đồng tác giả commit `2f1c2a0` ghi "Claude Opus 5" (cấu hình attribution của phiên tester), không amend.

**Luật âm lượng (Duy 01/12):** simulator vừa boot phải bấm VOLUME_DOWN 20 lần bằng tool `mcp__Claude_Code_iOS_Simulator__control`. Agent tester không có tool này; ios-dev có nhưng lần iPad bị chờ cấp quyền. Lượt test của agent con phần lớn chạy âm lượng mặc định.
