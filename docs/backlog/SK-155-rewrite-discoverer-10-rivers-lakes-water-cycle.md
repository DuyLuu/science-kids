# SK-155 · Lô D8 Discoverer: viết lại #10 *Sông, hồ và vòng tuần hoàn nước* theo rubric K1–K16 (SK-125 giai đoạn 2)

Trạng thái: done (10/12; pm nghiệm thu; commit: phiên chính điền hash) · Ngày: 2026-12-09 · Sửa: 2026-12-10 · Phụ trách: content-editor (G: bài 01–04 + phần chung `_topic.md`; H: bài 05–07) → designer (ảnh mới nếu cần) → dev (pipeline) → ios-dev (test) · Tester: tester
Nguồn: `docs/learning-philosophy.md` mục 6 (rubric K1–K16 bản 1.1); `content/TEMPLATE.md` (SK-126); `syllabus-progression.md` mục 7, 8; `docs/audit/sk-125-mau-truoc-sau.md` bài 2 (giọng mẫu Discoverer, bài trăng); SK-152 (lô D7: luật soạn, quyết định K14, `version`); SK-148, SK-144 (lô D5–D6); `content/discoverer/song-ho-va-vong-tuan-hoan-nuoc/_topic.md` (Chốt sớm, **Tên gọi thống nhất**, Ranh giới, **Chữ cấm**, An toàn, Quy ước hình, Hình dùng chung, Ghép ý chính, Khởi động, Đáp án Đúng/Sai); SK-068 (soạn gốc chủ đề); SK-150 (máy đếm K14 bản mới).

## Mục tiêu
Bé Discoverer (lớp 2–4) đọc 7 bài *Sông, hồ và vòng tuần hoàn nước* là hiểu: mỗi bài có câu hỏi trục, ô Học mở bằng thứ quen, ý trước tên sau; ý khó thấy (nước sông từ mưa, tuyết tan và mạch nước ở nơi cao; nước chảy mang cát bào mòn đá làm thác và hẻm núi; sông cũng bồi đất làm đồng bằng và châu thổ; hồ phần lớn là tự nhiên, do sông băng, núi lửa hay dòng sông tạo; nước ngầm nằm trong khe nhỏ giữa cát và đá chứ không phải hồ ngầm; nước đi vòng mãi: bay hơi, thành mây, mưa, chảy về biển; sinh vật nước ngọt thích nghi với nước xiết hay nước lặng) có so sánh đời thường đúng khoa học; gợi ý và giải thích Quiz nói vì sao, đúng dữ kiện.

## Phạm vi
- 7 bài `content/discoverer/song-ho-va-vong-tuan-hoan-nuoc/01-song-bat-dau-tu-dau`, `02-thac-nuoc-va-hem-nui`, `03-song-boi-dat`, `04-ho-dam-va-vung-ngap-nuoc`, `05-nuoc-ngam`, `06-vong-tuan-hoan-cua-nuoc`, `07-sinh-vat-o-song-va-ho`.
- `_topic.md`: G sửa phần chung (Câu hỏi lớn nếu cần, "Tên gọi thống nhất", "Ghép ý chính với ô Học", "Khởi động", "Đáp án Đúng/Sai", `multi_choice`, Chấm Mức nếu đổi tải từ) và misconception, `## Lộ trình` bài 01–04; H sửa khối bài 05–07. **Đọc lại file ngay trước mỗi lần sửa, chỉ sửa khối của mình**; đổi phần chung thì ghi Thảo luận.
- Chấm K1–K16 từng bài, xếp bậc, sửa theo bậc. Bài 07 (`review`) giữ vai trò ôn và trả lời Câu hỏi lớn.
- Ảnh: **chữ đổi, ảnh giữ**. Ảnh mới chỉ khi lựa chọn bị thay, thẻ Chơi/`order_sequence` đổi hay ô đổi hẳn chủ thể. Chỉ CC0/PD/PDM/CC BY hoặc giấy cắt style E; không AI, không BY-SA, không bản đồ; đúng "Quy ước hình" `_topic.md` (không mũi tên, không chữ, không số; không đập, nhà máy thuỷ điện, kênh bê tông; không người câu cá, tắm, bơi).
- Pipeline chung với SK-154 (một lần build). *Sông, hồ và vòng tuần hoàn nước* **không** nằm trong bundle đóng sẵn; `check-bundle` vẫn chạy. ios-dev sửa test ghi cứng chữ (Phụ thuộc).

## Ngoài phạm vi
- Chủ đề khác (Discoverer #1–#9, #11–#14; Scientist). Câu Khởi động trỏ `recall_from` sang chủ đề khác chỉ đổi phía bài này.
- Đổi thứ tự, tên, số bài; đổi dạng Chơi (SK-117); đổi `format`/DOK (trừ khi dựng lại cần, ghi lý do).

## Chữ cấm (bắt buộc; tester grep cả chủ đề)
Danh sách từ `_topic.md` mục "Chữ cấm trong chữ bé nghe" (áp cho mọi chữ bé đọc, nghe; trừ dòng `>`, `image.brief`, `note`, mục Ghi chú, mục Tiêu đề file `_topic.md`):
- Để #14: "pollution", "ô nhiễm", "rubbish", "trash", "rác", "dam", "đập", "hydropower", "thuỷ điện", "reservoir", "hồ chứa", "sand mining", "hút cát", "khai thác", "subsidence", "sụt lún", "endangered", "nguy cấp", "climate change", "biến đổi khí hậu", "nước biển dâng", "xâm nhập mặn".
- Mức hiểu, để Scientist: "aquifer", "tầng chứa nước", "tầng ngậm nước", "water table", "mực nước ngầm", "transpiration", "thoát hơi nước", "deposition", "bồi tụ", "particle", "phân tử", "pressure", "áp suất", "dissolve", "hoà tan".
- "precipitation".
- **"water cycle", "vòng tuần hoàn" ở bài 1–5** (chỉ từ bài 6).
- "steam".
- Ngoài ô "Cùng người lớn": "drown", "đuối nước", "chết đuối".
- Pháp lý: "map", "bản đồ", "Biển Đông", "Hoàng Sa", "Trường Sa"; thác Bản Giốc.
- Bài 1, 3: "flood", "lũ". Bài 1–4: viết EN "rainy season" thay "high-water season".
- **So sánh mới không trái Quy ước hình và An toàn:** không máu, không làn khói, không mô hình hạt; hơi nước không so với khói hay làn trắng trên nồi.

## Luật soạn (bắt buộc; đủ chi tiết ở SK-152, SK-148)
- Giữ `id:`; khối mới `id:` trống. `version` theo SK-047: đổi đáp án/lựa chọn/hỏi điều khác → tăng; chỉ đổi chữ cùng nghĩa → **giữ**. Mỗi khối **chỉ HEAD + 1** trong cả lô.
- **Trần (Discoverer):** K14 ≤ 3 thuật ngữ mới mỗi bài. "Đã học" tính trong Discoverer theo `order` chủ đề rồi số bài: *Sông, hồ và vòng tuần hoàn nước* đứng sau #1–#9 (đã viết lại hết; kiểm bằng `terms`). **Không tính Explorer.** Từ SK-150 máy đếm cả thuật ngữ dùng không in đậm; content-editor vẫn đếm tay trước khi giao. Từ core 2–4; câu chính và ví dụ EN ≤ 10 từ, ví dụ nên ≤ 8; K15 câu chính một sự kiện, **≤ 3 ví dụ mỗi ô** (ví dụ Việt Nam theo G5 không tính); K16 ≤ 1 số mỗi ô, số có mốc quen.
- **Bài dễ vượt trần (đọc trước khi soạn):** bài 02 (waterfall, gorge, wear away + rapids, basalt), bài 04 (wetland, migrate + crater lake, marsh, reed), bài 05 (groundwater, spring, well + limestone), bài 06 (evaporate, water cycle, condense + rainfall), bài 07 (gills, current + otter, kingfisher, dragonfly). Cách giảm: từ `extra` không cần cho ý chính nói bằng lời thường; từ thường (rock, rain, cloud, mud) pm xét không tính.
- **Tên gọi thống nhất** (bảng trong `_topic.md`): dùng đúng bảng. Ví dụ: "source" (nguồn sông), "mouth" (cửa sông), "silt" (phù sa), "settle" (lắng); "rainy season" (bài 1–4, không "high-water season"); "water vapour" nói "không nhìn thấy được" lần đầu mỗi bài; không "chất rắn", không "vô hình".
- **Giải thích, gợi ý, `feedback`:** mỗi câu EN ≤ 10 từ (`age_words_en` Discoverer); gợi ý trong trần `hint_too_long`; không gọi vật theo vị trí hình. **Đếm từ** trước khi giao.
- **Câu hỏi trục:** `> Câu hỏi trục: <EN> · <VI>` ngay dưới `## Học`; bản VI cũng là câu hỏi; **ô cuối (không tính ô "Cùng người lớn") trả lời câu đó**; ≥ 1 câu hỏi dẫn ở câu chính hoặc ví dụ, hoặc mạch kể.
- **Ghép ý chính:** ghép với nhãn + câu chính của ô; `validate --key-points` 0 `key_point_picture`; ý chính ≤ 2 câu, mỗi câu ≤ 10 từ (K9). Đổi ô ghép thì ghi → ios-dev và sửa bảng "Ghép ý chính với ô Học" của `_topic.md`.
- **`text.vi:` không có `**`**. **Miễn cảnh báo máy (SK-135):** dòng `>` mở bằng `K<số>:` là lệnh miễn; ghi chú soát viết `> Soát K…`. Ưu tiên sửa chữ.
- **Bài học lô D1–D7:** K5 (ô cuối trả lời trục), K8 (ý chính tả trước, tên sau; không "X is called Y", không "X is/are <thuật ngữ>"), K10 (Quiz, Khởi động, thẻ Chơi, lựa chọn đúng chỉ hỏi điều ô Học **của bài này** nói; gợi ý/giải thích không thêm kiến thức; dòng `> dựa trên ô <nhãn>` từng câu), K13 (có "vì/nên" hoặc so sánh, không chép câu chính), K4 (gợi ý không lộ đáp án), K11 ("chọn tất cả" khớp số đáp án; hai lựa chọn không gần trùng), feedback đúng dữ kiện của câu và hình. Từ vựng ≥ 4 khối (bỏ từ thì thêm từ đã học hay từ máy không đếm). Chữ VI ASR hay nghe sai (danh sách "Đọc bằng máy" của `_topic.md`) thì cân nhắc đồng nghĩa sớm.
- **Câu Khởi động trỏ bài đã viết lại:** soát mọi `recall_from` sang #1–#9 (ví dụ bài 01 w3 ↔ *Đá và đất* bài 14; bài 02 w1 ↔ *Đá và đất* bài 06; bài 03 w1 ↔ *Đá và đất* bài 10 phù sa; bài 04 w2 ↔ *Đại dương* bài 05 dòng biển; bài 05 w1 ↔ *Đá và đất* bài 11 nước thấm; bài 06 w1 ↔ *Nước đổi dạng* bài 05 bay hơi, w2 ↔ *Nước đổi dạng* bài 06 ngưng tụ; bài 07 w1 ↔ *Hô hấp* bài 04 cá thở mang) còn hỏi đúng điều bài kia **nay** dạy; không thì đổi (tăng `version`).
- **An toàn:** ô "Cùng người lớn" bắt buộc ở bài 02 (thác) và bài 04 (hồ) (`_topic.md` mục An toàn dòng 391–392, và "Danh sách hình giấy cắt" dòng 412, 418; cả hai bài có khối `explore_grown_up`); giữ câu chính, nhãn, vị trí ô cuối khối `explore`, màu `nau_dat`. Không câu Khởi động/Quiz nào hỏi về an toàn, bơi, lội, đuối nước.
- So sánh mới: `> [CẦN KIỂM]`. Tự chấm: `> K1–K16 (SK-155, 09/12): …` dưới `## Ý chính`; tự soát K3, K5, K8, K10, K13 từng bài.
- Giữ G1–G5 (bài tự nhiên; ví dụ tự nhiên trước, đồ vật sau; ví dụ chung thế giới, Việt Nam đứng cạnh), luật `_topic.md`, song ngữ, luật hình, SK-044, SK-047.

## Tiêu chí nghiệm thu
- [x] 7/7 bài có dòng tự chấm và `> Câu hỏi trục:`; **tester chấm lại ≥ 3 bài trước TTS** đủ K1–K16 (một của G, một của H, gồm bài 05 nước ngầm hoặc 06 vòng tuần hoàn, và bài 02 thác nước) và soát K3, K5, K8, K10, K13 các bài còn lại; không trượt tiêu chí nặng. (pm 10/12: grep 7/7 bài có cả hai dòng; tester chấm đủ **5 bài** 02, 03, 05, 06, 07 (Quyết định sau G/H), soát 01, 04; vòng 1: 06, 07 trượt nặng, 05 một K10 → vòng 2 sửa; tester vòng 2 **ĐẠT** theo báo của phiên chính 10/12. Bảng chấm vòng 2 không chép vào ticket, xem mục "pm nghiệm thu".)
- [x] **Chữ cấm** của `_topic.md`: tester grep cả chủ đề (chữ bé đọc, nghe; trừ dòng `>`, `image.brief`, `note`, mục Ghi chú), đọc từng chỗ còn lại; "water cycle" và "vòng tuần hoàn" chỉ từ bài 06; so sánh mới không trái K4 ở trên. (dev A mục 8, A2 mục 4: 0 dòng chữ bé đọc dính, chỉ slug `ho-dam-…`; "water cycle"/"vòng tuần hoàn" 0 dòng ở bài 01–05, có ở 06 và 07 đúng luật; tester vòng 2 đạt; so sánh mới (bàn chải cứng, bọt biển, chạy vòng quanh sân) không trái An toàn và Quy ước hình.)
- [x] `content-cli terms` chủ đề (bản sau SK-150): không bài K14 máy > 3, hoặc phần vượt chỉ là từ đời thường / tên vật cụ thể pm nhận có lý do; bảng trước → sau ở Thảo luận; `terms` cả nhóm Discoverer: không bài ngoài lô tăng K14 (hoặc pm nhận). (dev A2 mục 2: 1·1·1·2·1·1·3, không vượt; ngoài lô 0 bài đổi cả `topic` và `group`; Discoverer vượt trần giữ 18.)
- [x] `validate` toàn kho 0 lỗi; `validate --key-points` 0 `key_point_picture` ở chủ đề; `rubric_*` trước → sau ở Thảo luận; `rubric_axis_question` = 0; `age_words_en`, `hint_too_long`, `hint_names_position` mới = 0 **trước TTS**. (dev A2 mục 1: `rubric_*` 7 → 0, `age_words_en` 16 → 0, không cảnh báo nào do lô; dev A3: đạt, cảnh báo `alt_words_en` `tray.tray_falls` (có từ HEAD) cũng đã sửa.)
- [x] **Ký tự đoạn đếm lại sau mỗi vòng sửa chữ, trước TTS:** mọi đoạn EN ≤ 260, VI ≤ 260; bảng đoạn > 235 ở Thảo luận. (Discoverer không có đoạn đọc; dev A mục 4 đo ô Học: câu chính ≤ 10 từ, dài nhất EN 85 / VI 83 ký tự; không chỗ nào > 235; A3 đếm lại sau vòng 3 đạt.)
- [x] Không `id:` cũ bị đổi/xoá ngoài khối bỏ có lý do; `version` đúng quy ước (HEAD + 1). (dev A2 mục 3: chỉ bỏ `05` `well`, khớp Quyết định; mọi khối ≤ HEAD + 1.)
- [x] Ảnh mới (nếu có) đúng giấy phép, credit, không AI; ảnh bỏ đã grep `same_as` chéo chủ đề; không khoá mồ côi, không con trỏ chết. (dev A2 mục 6: 0 lệch khung, 0 `image_small`, 0 `image_reused`, 0 thiếu, 0 mồ côi, 0 con trỏ chết; ảnh mới `arrange_wet_sand` là ảnh Commons CC BY 2.0 Ruth Hartnup, designer đã mở trang gốc (`nuoc-ngam.json`); `vocab.well` gỡ sau khi grep `same_as` = 0 con trỏ.)
- [x] `tts` EN + VI (VI trên đầu ra EN), `build` (phẳng + `--split`), `publish --dry-run`, `check-pack` (phẳng + remote), `check-bundle` exit 0; số clip mới ở Thảo luận; cờ ASR VI vào `docs/cho-duy.md` mục 8. (dev A3 + TTS + build: EN 258 / VI 257 clip mới, VI 4 855 s; 13 clip VI có cờ `asr`, 0 `long_pause`; sáu bước exit 0; gói như SK-154; pm cộng vào `cho-duy.md` mục 8 ngày 10/12.)
- [x] Test iOS xanh: `KeyPointPicturesTests` (dòng `song-ho-va-vong-tuan-hoan-nuoc/*`), `ContentPackTests`, `InfoPlistTests`, test khác grep được theo slug và khoá chủ đề; iPhone 16 (tắt tiếng SK-113) chơi trọn **một bài** của lô. Swap < 0,5 GB thì ghi nợ. (tester nghiệm thu 10/12: 137 test, 0 fail; `testRiversLesson6CycleToReward` bài 06 tới Thưởng có Tổng kết, `testEveryRiversLessonOpensItsPlay` 7 bài; SK116 Discoverer 4 bảng 0 cắt; swap trống 775 MB.)
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận → pm cộng vào `cho-duy.md` mục 9. (pm 10/12: mục "pm nghiệm thu (10/12)" dưới đây; `cho-duy.md` mục 9 dòng "lô 8".)
- [ ] Commit một lần bằng `git commit -- <đường dẫn>`, message có `SK-155`, dòng cuối `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. (Chưa: phiên chính commit sau nghiệm thu này rồi điền hash vào dòng Trạng thái.)

## Phụ thuộc
- SK-150 (máy đếm) trước pha A. SK-154 song song; một lần build, một lượt simulator chung.
- SK-152 (lô D7, Discoverer #9 *Nước đổi dạng*) đã done: chủ đề học trước, bài 05 bay hơi và bài 06 ngưng tụ là tiền đề cho bài 06 ở đây (vòng tuần hoàn). Kiểm chữ câu Khởi động trỏ vào khớp điều *Nước đổi dạng* nay dạy.
- Test ghi cứng chữ/khoá (ios-dev grep theo slug và khoá chủ đề): `QuizWaveOneTests.swift`, `OnboardingTests.swift`, `InfoPlistTests.swift`; chủ đề không trong bundle → không có UI test riêng kiểu `SK117` (trừ khi ios-dev thêm).
- **Không sửa, không commit** 4 file đường bay thẻ đang chờ Duy.

## Quyết định đã ghi
- (pm 09/12) **Một ticket 7 bài, hai content-editor (G 01–04, H 05–07)** như SK-152. TTS VI Discoverer 7–8 bài khoảng 25–40 phút.
- (pm 09/12) Tester chấm đủ **3 bài** (lô D7 cho thấy tự chấm 0 vẫn sót lỗi nặng): bài 02 có ô an toàn, bài 05 hoặc 06 khó, và một bài của G.
- (pm 09/12, chép SK-152) K14 máy vượt trần: từ đời thường không gọi tên khái niệm → không tính; tên vật, nơi chốn cụ thể có ảnh, không core, không hỏi như khái niệm → nhận ở mức bài. pm quyết từng từ ngay sau dev pha A.
- (pm 09/12) `age_words_en`/`hint_too_long`/`hint_names_position` mới phải sửa trước TTS; không miễn.
- (phiên chính 09/12, sau G và H) G: 01–04 viết lại chữ, trượt 5·6·6·6 → 0, K14 1·1·1·2, không ảnh mới, bỏ 5 tên sông nước ngoài khỏi chữ bé đọc. H: 05 và 07 **dựng lại** (đổi thứ tự ô), 06 viết lại chữ; trượt 7·5·4 → 0, K14 3·1·3. Vì có hai bài dựng lại, **tester chấm 5 bài**: 02 (ô an toàn), 03 (của G), 05, 06, 07. Tester soát thêm G5 sau khi bỏ tên sông nước ngoài: ô nào còn ví dụ Việt Nam thì phải có ví dụ nơi khác đứng cạnh.
- (phiên chính 09/12, trả lời câu hỏi H):
  1. Phần chung `_topic.md` đã lỗi thời (kế hoạch 7 bài, bảng "Ghép ý chính" dòng bài 05–07, bảng "Sáu ý bắt buộc", chữ `multi_choice` bài 05 q3): vòng 2 cập nhật cho khớp chữ mới.
  2. **Sáu ý bắt buộc của Oak lesson 14 ở bài 06 là tiêu chí cứng** (SK-068 mục A2; luật theo đúng Oak). Ý 6 "vòng chạy cả khi trời lạnh" phải trở lại bài 06 ở một ô Học (ví dụ ô Bay hơi hoặc ô Vòng tuần hoàn; giữ ≤ 3 ví dụ mỗi ô, ≤ 10 từ). Bài 07 w1 hỏi đúng điều bài 06 nói khi đó; bảng ý → ô ở cuối bài 06 và ở `_topic.md` cập nhật.
  3. Chơi bài 07 có thẻ thác và hồ (bài 02, 04 dạy): nhận, không đổi ảnh, **với điều kiện** ô Học bài 07 (ô "Xiết hay lặng") nói bằng chữ nước chảy xiết ở thác/sông dốc và nước lặng ở hồ, ao (K10). Chưa nói thì vòng 2 thêm.
  4. 07 q2, q3 nhãn sai `tide`, `wave`, `tide pool`, `open sea`: là ý của *Đại dương* (#8, đã học) đặt sai chỗ, bé loại được bằng ô "Nước ngọt"; tính K11 đạt, K10 nhẹ (tiền lệ SK-151 `06` q4); giữ nhãn và ảnh, `feedback` nói vì sao.
  - G hỏi: `04` ô Hồ và đầm lầy có ví dụ thứ tư là câu hỏi dẫn → nhận (câu hỏi dẫn không tính là ví dụ cho K15); tester chấm lại.
  - G hỏi: ý chính đổi chữ `02` ý 3, `03` ý 3, `04` ý 2; H đổi ô ghép 05, 06, 07 → [2, 3, 5]: ios-dev sửa `QuizWaveOneTests`, `KeyPointPicturesTests` sau dev pha A.
  - Phụ thuộc chéo: `07` w2 và ví dụ hai ô đầu `06` dựa trên ý chính bài 01; `05` w1 dựa trên ý chính hai bài 04 (G đã đổi chữ) → vòng 2 soát lại.
  - (phiên chính 09/12, sau dev pha A + tester rubric vòng 1: 06, 07 trượt; 02, 03 đạt; 05 một K10; 01, 04 đạt phần soát) **Vòng 2 trước TTS** (một content-editor cả 7 bài; chỉ đổi chữ; ảnh do designer B làm song song, không đụng trường hình):
    - nặng `06`: đưa lại **ý 6 Oak**: ô Bay hơi ví dụ 1 (`06:194`, đang lặp câu chính) → "On a cold day, water still evaporates, just more slowly." (≤ 10 từ; tester gợi ý), tăng `version` khối `explore`; có một câu hỏi lại ý này: 07 w1 Sai "In winter, the water cycle stops." (bài 06 nói ý đó; `version` HEAD + 1); cập nhật bảng "Sáu ý" `06:815` và `_topic.md:198-216`. `06:375` `q1_peaks` "It only lands on mountains" sai → "It may pile up on mountains." / "Tuyết có thể phủ trắng đỉnh núi."
    - nặng `07`: ô "Xiết hay lặng" (`07:237-251`) ví dụ 1 → "A fast current rushes down waterfalls; some fish cling to rocks." (tả `current` trước khi dùng; ≤ 10 từ, chia hai câu nếu cần), ví dụ 2 → "Still lakes and ponds have many snails." Khi đó điều kiện cho thẻ Chơi thác/hồ đạt. q2 đáp án theo đúng chữ ô (bám đá, không "bơi ngược"). q3 `pond`: thêm ao vào ô Nước ngọt ("rivers, lakes and ponds"), không đổi nhãn/ảnh. **K8 `07:28`** ý 1 "Rivers and lakes are fresh water" → tả trước, tên sau (ví dụ "River and lake water is not salty. It is fresh water."), giữ ghép ô ≥ 2.
    - nặng `05`: w3 feedback granite "almost no gaps" ngoài bài được trỏ → chỉ dùng điều *Đá nào thấm nước* nói (đổi lựa chọn sang `slate` nếu ảnh có sẵn, hoặc bỏ lý do ngoài bài; đổi lựa chọn thì `version` HEAD + 1 và báo designer).
    - máy (dev pha A): 16 câu `age_words_en` 11 từ (`02:79`, `04:621`, `05:463,522,605,607`, `06:180,416,418,573,575,655,657`, `07:87,139,536`) → ≤ 10 từ.
    - nhẹ, sửa hết: G5 `01:235` sông Hồng đứng một mình → thêm ví dụ nơi khác ("the Amazon and the Red River both reach the sea"); G5 `07:250` suối Việt Nam cùng cách; `01:189-196` ô có 4 ví dụ → ≤ 3; `03:198` nhãn "High water" → "Rainy season"; `03:135` "So…" không lý do; `02:578`, `05:84`, `06:113`, `07:61` gợi ý gần lộ đáp án; `05:67` "for weeks" ngoài bài 04; `05:301` nhãn "Tầng nước ngầm" → "Nước ngầm"; `05:86` thêm lý do (K13); `06` q5 axis xếp giọt/vũng/ao/hồ theo cỡ: ô Học phải nói cỡ, hoặc đổi trục theo điều ô nói; `06:426` feedback cầu vồng bỏ phần ngoài ô; `07` q1 "carp" → nhãn theo chữ ô ("A fish"), hoặc ô nhắc cá chép; `07:214` không mời bé ra mép nước (G3): đổi thành "nhìn ảnh"; `07:232` hà mã "rest" khớp câu chính "feed"; `04` nhãn `q3_bien_ho` khớp chữ ô; `04:587` giải thích lặp vòng; feedback `q1_peaks`, `q1_dunes` bài 04 bỏ lý do ngoài ô; K11 chữ tuyệt đối ("never", "every", "only ever") ở lời Na sai 03, 04, 07 → cân bằng, để bé không đoán theo chữ; bảng "Ghép ý chính" `_topic.md` cập nhật theo chữ mới.
    - Sau vòng: đếm từ câu mới; dev pha A2; tester vòng 2 chấm lại 06, 07 và mọi lỗi nặng.
  - Cho designer: gỡ khoá `nuoc-ngam.vocab.well` sau khi grep `same_as` chéo bài, chéo chủ đề.

## Câu hỏi còn mở

## Thảo luận

### dev số trước (HEAD a5b88a1)
(phiên chính 09/12) K14 máy (`terms`, bản máy SK-150, trần 3):
- bài 01: 1: source
- bài 02: 1: canyons
- bài 03: 1: deltas
- bài 04: 2: wetland, marsh
- bài 05: 2: oases, oasis (đo trước khi thêm dòng same-root)
- bài 06: 1: water cycle
- bài 07: 3, chạm trần: otter, current, freshwater
Bài vượt trần K14: không.

### dev pha A (09/12; Discoverer #10 *Sông, hồ và vòng tuần hoàn nước*)
(dev 09/12) Cây làm việc, `content-cli` bản SK-150 (`same-root-en.txt` đã có `oasis oases`), `pgrep xcodebuild` rỗng trước khi chạy. Không sửa chữ `content/` (chỉ `ids`), không `tts`/`build`/`images fetch`, không đụng `apps/ios`. "Trước" = bản chép HEAD `a5b88a1` chạy bằng cùng máy hiện hành. Đầu ra: `/private/tmp/claude-501/s/235946646309/scratchpad/A/` (`validate-two-{head,after}.txt`, `terms-discoverer-{topic,group}-{head,after}.txt`, `forbid-disc.txt`, `images-song-ho-va-vong-tuan-hoan-nuoc.txt`).

**1. `ids`:** 0 id mới (không khối nào `id:` trống ở chủ đề này).

**2. `validate content --min-app-version 0.4.0 --key-points`: toàn kho 0 lỗi** (273 file, 708 cảnh báo). Chủ đề: 0 lỗi, 34 cảnh báo (HEAD 25). Theo mã, trước → sau: `rubric_axis_question` 7 → **0**; `rubric_*` tổng 7 → **0**; `age_words_en` 0 → **16**; `hint_too_long`, `hint_names_position`, `key_point_picture`, `md_bad_value`, `md_ref_unknown` 0 → 0; `alt_words_en` 1 → 1 (như HEAD, `02:291` tray_falls 12 từ); `image_reuse_target_missing` 2 → 2 (như HEAD, `01:414`, `06:330`, cùng chỗ trỏ `q2_cloud` của *Đất và nước trên Trái Đất*); `arrange_label_long` 3, `arrange_layout_mismatch` 2 (`06:568` q5, `07:278` Chơi), `topic_quiz_same_sequence` 2 (04↔03, 05↔04), `md_needs_check` 8 file: như HEAD.
**Phải sửa trước TTS (`age_words_en` mới, mỗi câu EN tối đa 10 từ; 15/16 là câu "… , so …" đúng 11 từ):**
| Dòng | Chỗ | Câu (11 từ) |
| --- | --- | --- |
| `02:79` | w1 option feedback | "A glacier is thick ice, so it is not running water." |
| `04:621` | q6 feedback_true | "Crater Lake sits in an old volcano, so nobody dug it." |
| `05:463` | q3 explanation_correct | "Sand and pebbles have big gaps, so water slips through fast." |
| `05:522` | q4 explanation_correct | "Rain soaks in, so it can go deep, then flow out." |
| `05:605` | q6 explanation_wrong | "The water sits in sand gaps, so there is no lake." |
| `05:607` | q6 feedback_false | "It fills tiny gaps, so it is not a big lake." |
| `06:180` | ô recall "Vapour and drops" (`learn/0/groups/0`) ví dụ 3 | "so where does rain come from, and where does it go?" |
| `06:416` | q2 explanation_correct | "It goes round and round, so it is the water cycle." |
| `06:418` | q2 explanation_wrong | "The water goes round, so we call it the water cycle." |
| `06:573` | q5 explanation_correct | "A lake is the biggest, so it holds the most water." |
| `06:575` | q5 explanation_wrong | "A bigger place holds more water, so the lake is last." |
| `06:655` | q6 explanation_wrong | "It evaporated from seas or land, so it is old water." |
| `06:657` | q6 feedback_true | "Clouds form from vapour, so they do not make new water." |
| `07:87` | w2 explanation_wrong | "Rain, snow and springs feed rivers, so they begin up high." |
| `07:139` | w3 explanation_wrong | "It sits in tiny gaps, so it is not a lake." |
| `07:536` | q4 explanation_wrong | "The pond bar is tallest, so it has the most snails." |
(Cách chữa chung: bỏ "it is"/"so" thành hai câu ngắn, hoặc bỏ một từ. Lô TTS EN đổi theo; `version` giữ nếu cùng nghĩa.) → content-editor G (01–04), H (05–07).
Còn lại: không `rubric_*` nào, `key_point_picture` 0, `hint_*` 0. Không dòng miễn `> K<số>:` nào trong chủ đề.

**3. K14 máy (`terms`, trần 3; `--unbold topic` và `group`), trước → sau**
| Bài | trước | sau (từ) |
| --- | --- | --- |
| 01 | 1 | 1: source |
| 02 | 1 | 1: canyons |
| 03 | 1 | 1: deltas |
| 04 | 2 | 2: wetland, marsh |
| 05 | 1 | 1: oasis (gộp `oases`; bảng trước ghi `oases`, cùng 1 từ) |
| 06 | 1 | 1: water cycle |
| 07 | 3 | 3: otter, current, freshwater (chạm trần, như HEAD) |
`--unbold group` chênh so `topic`: chỉ **06 +`rainbow`** (2: water cycle, rainbow; từ thường dùng chữ thường, được dạy ở `anh-sang-bong-va-cau-vong`, học sau) → trong trần; còn lại không chênh. Không bài nào vượt trần. `otter`, `freshwater` (07, 3 từ sát trần) là tên sinh vật/nhãn, pm không cần nhận vì trong trần. Bảng HEAD = sau cho 6 bài (chữ đổi nhưng thuật ngữ không đổi).
**Bài ngoài lô đổi K14 so HEAD (`terms --group discoverer`, 97 bài):** **không bài nào** (cả `topic` lẫn `group`, chỉ dòng 05 của chủ đề này đổi `oases` → `oasis`). Số bài Discoverer vượt trần giữ **18**. Ví dụ bài học sau: `bao-ve-thien-nhien/06` 4 (!) như HEAD (nợ cũ).

**4. Ô Học (Discoverer không có đoạn đọc; đo từ JSON `import`)**
- Câu chính: **mọi câu ≤ 10 từ** (dài nhất 10: 01 Where rivers begin, Streams join; 02 Waterfalls; 03 High water; 04 Like a sponge; 05 Springs; 06 Evaporating, Three forms; 07 Along the banks); ký tự EN dài nhất 85 (04 How lakes form), VI dài nhất 83 (04 Like a sponge).
- Ví dụ: **1 ví dụ > 10 từ** (`06:180`, 11 từ, cũng là `age_words_en` ở mục 2); **24 ví dụ 9–10 từ** (01 ×2, 02 ×4, 03 ×3, 04 ×6, 05 ×3, 06 ×4, 07 ×2; ví dụ nên ≤ 8, mục tiêu mềm, nợ như lô D7).
- Số ví dụ: 8 ô có 4 ví dụ (01 Where rivers begin/Streams join/Downhill; 02 Waterfalls, Canyons; 03 Deltas; 04 recall, How lakes form): ở 7 ô, ví dụ thứ tư là ví dụ Việt Nam (Mê Kông, sông Hồng, Dray Nur, Tu San, các châu thổ, Ba Bể, Biển Hồ) nên **≤ 3 ví dụ khi không tính G5**; ô `04` recall có Ba Bể + câu hỏi dẫn "but how did each lake get there?" (nhận theo quyết định của phiên chính).

**5. Ghép ý chính (`--key-points`; gap = điểm ô chọn − ô cao kế): 0 `key_point_picture`, không hoà, gap thấp nhất 2**
| Bài | ô ghép | gap | `QuizWaveOneTests` ~748–754 |
| --- | --- | --- | --- |
| 01 | [2,3,4] | 6, 6, 5 | khớp |
| 02 | [2,3,4] | 4, 7, 7 | khớp |
| 03 | [2,3,4] | 4, 6, 5 | khớp |
| 04 | [2,3,4] | 7, 7, 5 | khớp |
| 05 | **[2,3,5]** | 5, 5, 4 | `[2,3,4]` → **đổi** |
| 06 | **[2,3,5]** | 4, 4, 5 | `[2,3,4]` → **đổi** |
| 07 | **[2,3,5]** | 7, 6, 6 | `[2,3,4]` → **đổi** |
→ ios-dev: `QuizWaveOneTests.swift` dòng 752 (`nuoc-ngam`), 753 (`vong-tuan-hoan-cua-nuoc`), 754 (`sinh-vat-o-song-va-ho`) đổi `[2, 3, 4]` → `[2, 3, 5]`; dòng 748–751 giữ. (Khớp dự kiến của H.)

**6. `images check`:** 7 file chọn ảnh · lệch khung **0** · `image_small` **1** (`05:320` `arrange.arrange_roots` 599×599, dưới 600 px; thẻ có từ HEAD, file chọn ảnh không đổi) · `image_reused` **0**. So khoá ảnh trong bài với file chọn ảnh và `same_as` (chéo chủ đề): **0 con trỏ chết**; ngược lại, mọi `same_as` từ chủ đề khác vào chủ đề này (`cay-song-the-nao`, `am-thanh-quanh-ta`, `bao-ve-thien-nhien`) còn trỏ đúng khoá. `vocab.well` (05) còn mục chọn ảnh mà chữ không còn khối `well`: grep `same_as`/`lesson:` toàn `content/images` = 0 con trỏ tới nó.
Hình **thiếu**: `05` `arrange.arrange_wet_sand` (thẻ Chơi, "ảnh mới cần tìm", thiếu từ HEAD) → designer. Khoá **mồ côi** (designer gỡ): `05` `vocab.well`; `06` `q5` (mục `same_as` `explore_freeze`, mồ côi từ HEAD khi q5 thành `arrange_board`).

**7. `id:` và `version`**
- `-id:` 1, `+id:` 0 trong chủ đề: bỏ `05` `well` (`471a63f0`), **khớp** danh sách bỏ có lý do (H dựng lại bài 05, ticket đã ghi gỡ khoá `nuoc-ngam.vocab.well`). Không id nào khác đổi.
- `version`: không khối nào > HEAD + 1 hay giảm. `explore` 1 → 2 ở cả 7 bài; `07` w1 1 → 2. Không có `new_words` hay câu Quiz đổi `version` (H dựng lại 05, 07 và đổi ý 6 ở 06 nhưng không khối Quiz nào tăng `version`; máy không so được nghĩa, **tester soát** các câu Quiz mà `_topic.md` ghi chữ/đáp án đổi, như `05` q3, xem có cần `version` 2).

**8. Chữ cấm (`_topic.md` "Chữ cấm trong chữ bé nghe"; bỏ dòng `>`, `brief`, `note`, mục Ghi chú/Tiêu đề, dòng `- **`):** quét toàn bộ danh sách ticket (pollution, ô nhiễm, rubbish, trash, rác, dam, đập, hydropower, thuỷ điện, reservoir, hồ chứa, sand mining, hút cát, khai thác, subsidence, sụt lún, endangered, nguy cấp, climate change, biến đổi khí hậu, nước biển dâng, xâm nhập mặn, aquifer, tầng chứa/ngậm nước, water table, mực nước ngầm, transpiration, thoát hơi nước, deposition, bồi tụ, particle, phân tử, pressure, áp suất, dissolve, hoà tan, precipitation, steam, drown, đuối nước, chết đuối, map, bản đồ, Biển Đông, Hoàng Sa, Trường Sa, Bản Giốc, flood, lũ, high-water):
- **0 dòng chữ bé đọc dính** (chỉ trúng `dam` trong slug `ho-dam-va-vung-ngap-nuoc` ở `slug:` và `recall_from.lesson:` và tiêu đề trong `_topic.md`).
- "water cycle"/"vòng tuần hoàn": **chỉ ở bài 06** (ý chính 3, nhãn ô, câu chính, Chơi, Quiz q2, từ vựng, ví dụ; 17 dòng); **0 dòng ở bài 01–05**.
- Không "high-water season" ở bài 1–4 (0), không "flood"/"lũ" ở bài 1, 3 (0).

**9. Test iOS còn gắn chữ/khoá cũ:** `QuizWaveOneTests.swift:752–754` (mục 5). Không test nào khác trong `apps/ios` đòi chuỗi cũ của chủ đề này (grep slug: `OnboardingTests`, `InfoPlistTests`, `ContentPackTests`, `SK071RealLessonUITests` chỉ nhắc slug, chủ đề không trong bundle).

### dev pha A2 (09/12; Discoverer #10; chưa `tts`, chưa `build`, không đụng `apps/ios`)
(dev 09/12) `pgrep xcodebuild` rỗng. `ids`: 0 id mới. Đầu ra: `/private/tmp/claude-501/s/235946646309/scratchpad/A2/`.
**1. `validate` toàn kho: 0 lỗi** (686 cảnh báo). Chủ đề, HEAD → pha A → A2: `rubric_*` 7 → 0 → 0; `age_words_en` 0 → **16** → **0**; `hint_too_long`, `hint_names_position`, `key_point_picture`, `md_bad_value`, `md_ref_unknown` 0 → 0 → 0; `alt_words_en` 1 → 1 → 1 (như HEAD: `02:291` tray_falls 12 từ, không do lô); `image_reuse_target_missing` 2 → 2 → 2 (như HEAD: `01:410`, `06:330`, brief trỏ `q2_cloud` của *Đất và nước trên Trái Đất*); `arrange_label_long` 3, `arrange_layout_mismatch` 2, `topic_quiz_same_sequence` 2, `md_needs_check` 8 file: như HEAD. Không cảnh báo nào do lô sinh ra.
**2. K14 máy (`topic` và `group`):** 01 1 (source) · 02 1 (canyons) · 03 1 (deltas) · 04 2 (wetland, marsh) · 05 1 (oasis) · 06 1 (water cycle; `group` 2: +rainbow) · 07 3 (otter, current, freshwater). Không vượt trần. **Bài ngoài lô: không bài nào đổi so HEAD** (cả `topic` và `group`; chỉ dòng 05 `oases` → `oasis`). Discoverer vượt trần 18 (mặc định) như HEAD. `--unbold group` chênh so `topic` ở chủ đề: chỉ 06 `rainbow`.
**3. `id:`/`version`:** `-id` 1: 05 `well` (khớp ticket). `version` ≤ HEAD + 1 mọi khối; tăng 1 → 2: `explore` ở cả 7 bài; 05 w3; 07 w1, q2.
**4. Chữ cấm:** danh sách `_topic.md`: **0 dòng chữ bé đọc** (chỉ slug `ho-dam-…`). "water cycle"/"vòng tuần hoàn": **0 dòng ở bài 01–05**; bài 06 (nhiều dòng, đúng) và **bài 07** (`07:56-57` w? "On a cold day, the water cycle stops.", `07:67` explanation) nằm sau bài 06, đúng luật "từ bài 6".
**5. Ghép ý chính (ô; gap):** 01 [2,3,4] (6,6,5) · 02 [2,3,4] (4,7,6) · 03 [2,3,4] (4,6,5) · 04 [2,3,4] (7,7,5) · 05 **[2,3,5]** (5,5,4) · 06 **[2,3,5]** (4,4,5) · 07 **[2,3,5]** (5,7,6). Không hoà, gap thấp nhất 4, 0 `key_point_picture`. → ios-dev: `QuizWaveOneTests.swift` dòng **752** (`nuoc-ngam`), **753** (`vong-tuan-hoan-cua-nuoc`), **754** (`sinh-vat-o-song-va-ho`) đổi `[2, 3, 4]` → `[2, 3, 5]`; dòng 748–751 giữ. `KeyPointPicturesTests`: cùng bảng.
**6. Ảnh:** `images check` 0 lệch khung, **0 `image_small`** (`arrange_roots` đã sửa), 0 `image_reused`; khoá ảnh ↔ file chọn ảnh: **0 thiếu** (`arrange_wet_sand` đã có), **0 mồ côi** (`vocab.well`, `q5` đã gỡ), 0 con trỏ chết.

### dev pha A3 + TTS + build (09/12 đến 10/12; Discoverer #10; **kết quả cuối, xong hết**)
(dev 10/12)
- A3: đạt hết (cảnh báo alt 12 từ ở `tray.tray_falls` đã được sửa). `import` exit 0; `images fetch` exit 0.
- Clip EN: 258 clip mới / 529 dùng lại. Clip VI: 257 mới / 528 dùng lại (785 duy nhất). Thời gian TTS VI: 4 855 s (xong 03:25:27).
- Cờ ASR (clip VI mới, 0 cờ `long_pause`): **13 clip**: bài 01 ×3 (`warmup/2/explanation_wrong`, `learn/0/groups/1/examples/0` 'A-ma-dôn / Mê Kông', `quiz/2/options/1/feedback`), bài 03 ×2 (`learn/0/groups/3/examples/0` 'phù sa chất đống', `quiz/0/explanation_correct`), bài 04 ×4 (`learn/0/groups/1/examples/0` 'Crây-tơ', `quiz/2/explanation_wrong`, `quiz/4/explanation_wrong`, `quiz/5/feedback_true`), bài 05 ×1 (`quiz/2/explanation_correct`), bài 06 ×1 (`quiz/1/bank/0/feedback`), bài 07 ×1 (`quiz/1/bank/2/feedback`). Chữ đầy đủ trong `content/.audio/report-song-ho-va-vong-tuan-hoan-nuoc-01_02_03_04_05_06_07-vi.json`. Bài 04 còn nhắc cảnh báo loanword 'Crây' (phiên âm đã kèm, chỉ cần nghe lại).
- Swap: đầu lượt TTS used 16 790 MB / free 1 642 MB, sau VI used 18 414 MB / free 1 041 MB (total 19 456 MB). `pgrep xcodebuild` rỗng trước build.
- Lúc 23:36 có hai bản `run-vi.sh` chạy trùng. Phiên chính đã dừng cả hai trước khi chúng ghi clip, rồi chạy lại một bản (23:37). Không clip nào bị ghi hai lần.
- `tools/content-cli/tts-vi/variants.json`: +2 133 dòng, 0 dòng xoá (so với `variants.before.json` 133 690 → 135 823 dòng; toàn bộ phần thêm là của lô 8, cả hai chủ đề). `tools/content-cli/data/same-root-en.txt` +2 dòng (đã có sẵn trong cây làm việc, không phải do build).
- Build toàn kho (273 file JSON, `--min-app-version 0.4.0 --require-lang en,vi`): gói phẳng `content_version` **56527c6a175e**; gói tách (`pack-split/remote`) **11c1b0575cde**. Ảnh 5 641 (`CHECK_PACK_IMAGE_COUNT`). Exit code: `build` phẳng 0 · `build --split` 0 · `publish --dry-run` 0 · `check-pack` phẳng 0 · `check-pack` remote 0 · `check-bundle` 0. Không publish thật.
- Mã gói từng chủ đề (sha256 pack.json 12 ký tự đầu · version): phẳng và tách giống nhau.
  - `song-ho-va-vong-tuan-hoan-nuoc`: sha256 **6999549e21b9** · version **9a7239ef5602**

### ios-dev 09/12 (test lô 8)
(ios-dev 09/12; chi tiết, grep và lệnh test chung ở SK-154 mục cùng tên. Chỉ code, chưa build, chưa chạy.)
- `KeyPointPicturesTests` (`QuizWaveOneTests.swift`): `nuoc-ngam`, `vong-tuan-hoan-cua-nuoc`, `sinh-vat-o-song-va-ho` `[2, 3, 4]` → `[2, 3, 5]`; 01–04 giữ `[2, 3, 4]`; đối chiếu lại bằng `keyPointPictures` của `reference-engine.mjs` trên md: khớp dev A2, không hoà.
- `SK117DiscovererPlayUITests.swift`: **mới** `testRiversLesson6CycleToReward` (bài 06 *Vòng tuần hoàn của nước*: 5 ô Học thứ tự mới, `cycle` 4 ô có nền, q5 `arrange_board`, Tổng kết so với gói qua `playToRewardCheckingRecap`, ảnh `sk155-r6-*`); **mới** `testEveryRiversLessonOpensItsPlay` (7 bài mở thẳng Chơi, ảnh `sk117-play-rv1…7`). Chú thích SK-155 đầu file.
- Grep `apps/ios`: không test nào gắn chữ, khoá (`well`, `w3_granite`…) cũ của chủ đề; `rivers_lakes` (`InfoPlistTests`), `OnboardingTests:531–534`, `SyllabusTests:213–224` đúng như cũ; 7 thẻ thưởng không đổi.

### tester nghiệm thu (10/12)
(tester 10/12, một lượt simulator chung SK-154 + SK-155.) iPhone 16 `3E0435D8` duy nhất, tắt tiếng `TEST_RUNNER_SK_MUTE_AUDIO=1`, `TEST_RUNNER_SK116_TOPICS=evolution-and-inheritance,new-rivers-and-lakes`; không tool VOLUME nên không bấm; `pgrep content-cli|xcodebuild` rỗng trước chạy; đã `simctl shutdown`. Swap đầu used 13 560 MB / free 775 MB, cuối used 14 580 MB / free 779 MB (>= 0,5 GB). `build-for-testing`: `** TEST BUILD SUCCEEDED **` (log `apps/ios/build/sk154-155-build.log`). `test-without-building` đúng lệnh ios-dev ghi: `** TEST EXECUTE SUCCEEDED **`, xcresult 137 test, 0 fail, 0 skip (`apps/ios/build/sk154-155.xcresult`, log `build/sk154-155.log`), ~11 phút chạy. Gồm `KeyPointPicturesTests`, `InfoPlistTests`, `ContentPackTests` ✔; UI 9/9: SK109 5 (bản đồ 6 bài, bài 1 và 6 thí nghiệm tới Thưởng, bài 3 `axis` tới Thưởng, 30 đoạn fit), SK117 2 (bài 6 `cycle` tới Thưởng có Tổng kết, mở Chơi 7 bài), SK116 2. Fit: `DOES NOT FIT` 0; "30 paragraphs" (Scientist #6); đoạn chặt nhất gap 30,3 pt (bài 3 đoạn 2 và 5, bài 5 đoạn 3, bài 6 đoạn 3 và 4); không đoạn nào < 30 pt. SK116: `scientist: 6 boards, 57 names, 0 problems, 0 names cut`; `discoverer: 4 boards, 31 names, 0 problems, 0 names cut`.
Không chạy được `swift test` SKKit trên macOS (`Package.swift` báo `Sync` 10.13 vs `Auth` 13.0, lỗi cấu hình có từ trước, không do lô); các test SKKit chạy qua xcodebuild trên simulator như trên.
Chưa kiểm: iPad, máy khác iPhone 16, VoiceOver, ảnh chụp màn hình (chưa mở), chấm lại K1–K16 từng bài, grep chữ cấm, `terms`/`validate` (không thuộc lượt simulator này). Tiêu chí tick được: dòng "Test iOS phụ thuộc chữ bài xanh" phần test/fit/chơi trọn một bài; các ô còn lại chưa tick.
**Kết luận phần test iOS: ĐẠT** (không lỗi chặn, không lỗi).

### pm nghiệm thu (10/12)
(pm 10/12) Đối chiếu 11 tiêu chí: **10/11 đạt**, ô commit để phiên chính tick sau khi commit. Ghi lại:
- Kết quả tester rubric vòng 2 (06, 07 và mọi lỗi nặng) không có trong ticket: ticket chỉ có kết quả vòng 1 (Quyết định "Vòng 2 trước TTS"). pm tick theo báo của phiên chính 10/12 ("tester vòng 2 ĐẠT") cộng bằng chứng gián tiếp: dev A2 0 cảnh báo do lô, ý 6 Oak ở `06:194–200`, `07` w1 hỏi lại ý đó. Lô sau: tester dán bảng chấm vòng 2 vào Thảo luận trước khi pm nghiệm thu.
  - (phiên chính 10/12, bổ sung) Tester rubric vòng 2 (09/12) chấm lại cả hai ticket, kết luận ĐẠT, không còn lỗi nặng; chỉ còn lỗi nhẹ, đã sửa ở vòng 3 (`04:605`, `06:815`, `_topic.md:321` và bảng đáp án bài 6). Báo cáo vòng 2 gửi về phiên chính, không chép vào ticket: đây là thiếu sót ghi chép của phiên chính.
- Vòng 3 (một content-editor chung với SK-154) không ghi mục sửa nào riêng cho chủ đề này; A3 chủ đề này đạt (sửa thêm `alt` `tray.tray_falls`).
- Không nợ mới cho A5 ngoài nợ cũ chủ đề (`arrange_label_long` 3, `arrange_layout_mismatch` 2, `topic_quiz_same_sequence` 2, `image_reuse_target_missing` 2, như HEAD).

**`[CẦN KIỂM]` mới của lô** (so bản chép HEAD `a5b88a1`; 64 → 66 dòng cờ cả chủ đề; dòng cũ đổi chữ không kể):
- `01:196` nguồn sông Mê Kông ở cao nguyên Tây Tạng (thay sông Đa-nuýp; chữ bé đọc không gọi tên nước).
- `02:238` so sánh **"cát của sông cọ vào đá như bàn chải cứng"** (nước bào mòn chủ yếu nhờ cát, sỏi mang theo); hẻm Tu Sản sâu ~700–800 m (nguồn báo du lịch, chưa có nguồn khoa học; chữ bé đọc không có số).
- `03:233` châu thổ hình thành vì sông chậm lại khi ra biển (thay dòng hình dạng châu thổ Nin/Mi-xi-xi-pi).
- `04:223` vùng ngập nước giữ nước mưa **"như miếng bọt biển"**, nhả dần cho sông suối mùa khô (bỏ Pan-ta-nan).
- `05:181` hạt to (cát, sỏi) khe rộng nên nước qua nhanh hơn sét; `05:201` đất có khe nhỏ giữ nước **"như miếng bọt biển ướt"** (không dùng để nói nước ngầm là bọt biển lớn).
- `06:200` **"ngày lạnh nước vẫn bay hơi, chỉ chậm hơn"** (ý 6 Oak lesson 14, đưa lại ở vòng 2); `06:256` vòng tuần hoàn **"như chạy vòng quanh sân"** (không nói nước có đích).
