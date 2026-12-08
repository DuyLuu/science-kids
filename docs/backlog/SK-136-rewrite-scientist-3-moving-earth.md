# SK-136 · Lô 3 Scientist: viết lại #3 *Trái Đất chuyển động* theo rubric K1–K16 (SK-125 giai đoạn 2)

Trạng thái: done `703ba65` (tester 08/12, nghiệm thu vòng 1; rubric 2 vòng, chữ 3 vòng) · Ngày: 2026-12-08 · Phụ trách: content-editor (E: bài 1–4 + `_topic.md`; F: bài 5–7) → designer (ảnh mới nếu cần) → dev (pipeline) → ios-dev (test) · Tester: tester
Nguồn: `docs/learning-philosophy.md` mục 6 (rubric K1–K16 bản 1.1, phân loại 4 bậc, luật ghép câu đầu đoạn cuối 6.2); `content/TEMPLATE.md` (SK-126); `syllabus-progression.md` mục 7, 8 (SK-127); `docs/audit/sk-125-ra-mau-scientist.md` (bài 07 *Chu trình đá* là B2 của đợt rà mẫu, xếp "dựng lại"); `docs/audit/sk-125-mau-truoc-sau.md` bài 1 (giọng mẫu Scientist, Duy gật 07/12); SK-130, SK-133 (lô 1, 2 Scientist: cách làm, bài học); `content/scientist/trai-dat-chuyen-dong/_topic.md`; SK-128 (`content-cli terms`, cảnh báo `rubric_*`), SK-129 (trần ký tự), SK-135 (miễn bằng dòng `>`, cảnh báo K8).

## Mục tiêu
Bé Scientist (lớp 4–5) tự đọc 7 bài *Trái Đất chuyển động* là hiểu: mỗi bài có câu hỏi trục, mở bằng thứ quen, ý trước tên sau, ý không thấy được (đá rắn mà chảy, mảng trôi vài xăng-ti-mét, đá đổi dạng qua hàng triệu năm) có so sánh đời thường đúng khoa học, quiz hỏi điều vừa giải thích và giải thích nói vì sao.

## Phạm vi
- 7 bài `content/scientist/trai-dat-chuyen-dong/01…07` và `_topic.md` (misconception `correction`, Lộ trình nếu đổi Chơi hay câu 5, ghi chú chủ đề).
- Chấm K1–K16 từng bài, xếp bậc (giữ / sửa tại chỗ / viết lại chữ / dựng lại), sửa theo bậc. Bài 07 *Chu trình đá* có kết quả rà mẫu sẵn (B2, "dựng lại": không chữ "like" nào, gợi ý lộ đáp án `07:604`); giữ cấu trúc capstone (Chơi `cycle`, câu hỏi mở trả lời lại Câu hỏi lớn của chủ đề).
- Bài 05 *Đứt gãy và động đất* có thí nghiệm tại nhà (`rubber_band`, test `SK104ScientistTopic3UITests`): giữ thí nghiệm, chỉ đổi chữ theo rubric trừ khi rubric bắt dựng lại (ghi lý do).
- Ảnh: **chữ đổi, ảnh giữ** (như SK-130, SK-133). Ảnh mới chỉ khi lựa chọn Quiz bị thay (K10, K11), bỏ/thêm thẻ `order_sequence`/`cycle`, hay ô/đoạn đổi hẳn chủ thể. Brief trong bài + liệt kê ở Thảo luận (→ designer). Chỉ CC0/PD/CC BY hoặc giấy cắt designer vẽ; không AI. Ảnh và thẻ từ của thuật ngữ bị bỏ thì gỡ (designer grep `same_as` chéo bài, chéo chủ đề trước khi gỡ).
- Pipeline chung với SK-137: dev `ids`, `validate`, `validate --key-points`, `terms`, `tts` EN + VI (chỉ clip đổi), `build` (phẳng + `--split`), `check-pack` (phẳng + remote), `check-bundle` (chủ đề **không** nằm trong bundle đóng sẵn `tools/content-cli/bundle-topics.json`, nhưng `check-bundle` vẫn chạy); ios-dev sửa test phụ thuộc chữ bài và đo fit; tester kiểm, một lượt iPhone 16 chung với SK-137, commit.

## Ngoài phạm vi
- Chủ đề khác (kể cả Discoverer *Bề mặt Trái Đất*, *Đá và đất* dạy cùng mảng). Bài chủ đề khác dùng thuật ngữ bị bỏ: ghi Thảo luận để lô của chủ đề đó xử.
- Đổi thứ tự, tên, số bài; đổi `format`/DOK của câu (trừ khi dựng lại cần, ghi lý do); đổi luật app.
- Publish R2, production.

## Luật soạn (bắt buộc)
- **Giữ `id:`** của bài, khối, câu, lựa chọn còn dùng. Khối mới để `id:` trống (dev chạy `ids`).
- **`version`** (SK-047, ghi ở SK-125): câu đổi đáp án, đổi lựa chọn hay hỏi điều khác → tăng `version` câu đó; chỉ đổi chữ cùng nghĩa (diễn đạt, gợi ý, giải thích, `feedback`) → **giữ**.
- **Thứ tự học (K14):** Scientist học theo 1, 2, 3, 4, 7, 8, 5, 6, 9; chủ đề này thứ **3**, nên "đã học" chỉ gồm Scientist #1 *Hệ Mặt Trời và trọng lực* và #2 *Các vì sao và vũ trụ* (cả hai đã viết lại ở SK-133, SK-130), rồi bài trước trong chủ đề. **Không tính Discoverer** (bé có thể vào thẳng Scientist). Vì vậy bài 01 `crust`, `mantle`, `core`, `layer` đều là từ mới dù Discoverer *Bề mặt Trái Đất* bài 3 đã dạy: bài 01 sát trần, không thêm thuật ngữ nào khác (tả bằng lời thường, đẩy tên sang bài sau, hoặc lý do "từ thường" nếu máy đếm). Từ đã học ở Scientist #1, #2 dùng tự do (ví dụ `gravity`, `liquid`, `temperature`, `surface`).
- **Thuật ngữ trong chủ đề dựa vào nhau:** bài sau dùng từ bài trước dạy (ví dụ `plate` bài 2 → bài 3, 4, 5; `magma`, `lava` → bài 4, 7; `mineral`, `crystal` bài 6 → bài 7). Bỏ hay dời một từ thì ghi Thảo luận để người kia biết (E ↔ F) và dev chạy lại `terms` cả chủ đề. Chủ đề Scientist sau (#4 *Khí hậu*, #5 *Lịch sử Trái Đất*…) có thể dựa vào từ ở đây: dev chạy `terms` cả nhóm Scientist so HEAD.
- **Trần (Scientist):** K14 ≤ 4 thuật ngữ mới (đếm tay theo luật 1.1, đối chiếu `content-cli terms`); từ core 3–5; câu EN soạn ≤ 12 từ, 13–15 từ phải có dòng `>` lý do **trong khối `#### paragraph`**; đoạn đọc 3–5 đoạn, cả bài 150–250 từ; **mỗi đoạn EN ≤ 260 ký tự và VI ≤ 260 ký tự** (SK-129), đoạn sát 250 có thể tràn khi bật VI tuỳ chỗ xuống dòng (SK-133 bài 05 đoạn 5 EN 247 / VI 256 tràn): soạn đoạn ≤ 245 nếu được; K15 mỗi đoạn ≤ 3 câu sự kiện mới và ≥ 1 câu đỡ; K16 mỗi đoạn ≤ 1 con số, số lớn có mốc quen (tốc độ mảng "cỡ móng tay mọc mỗi năm", "hàng triệu năm").
- **Giải thích, gợi ý, `feedback` (bài học lô 2):** mỗi câu EN ≤ 15 từ (`age_words_en`), gợi ý trong trần `hint_too_long`. Thêm "so …/because …" (K13) đừng đẩy câu qua trần: tách hai câu. Content-editor **đếm từ** từng `explanation_*`, `hint`, `feedback` trước khi giao.
- **Câu hỏi trục:** dòng `> Câu hỏi trục: <EN> · <VI>` ngay dưới `## Đọc`; bản VI cũng là câu hỏi; **đoạn cuối trả lời câu đó** (K5; lô 2 trượt nhiều nhất ở đây); ≥ 1 câu hỏi dẫn trong đoạn đọc hoặc mạch kể.
- **Ghép ý chính:** câu đầu mỗi đoạn chứa ≥ 2 từ nội dung của ý chính ghép với đoạn đó; soạn ý chính sau câu đầu đoạn; `validate --key-points` 0 `key_point_picture`.
- **Miễn cảnh báo máy bằng dòng `>` (cú pháp SK-135):** dòng `>` mở bằng `K<số>:` (`> K1:`, `> K3:`, `> K16:`, `> K8:`) **là lệnh miễn**, chỉ dùng khi đúng là muốn miễn, đặt trong cùng khối đoạn. Ghi chú soát viết kiểu khác: `> Soát K16: …`, `> Soát K10: dựa trên đoạn n`. Ưu tiên sửa chữ hơn là miễn.
- **Bài học lô 1, 2 (tester bắt dù tự chấm 0/16):**
  - **K5:** mỗi bài ≥ 1 câu hỏi dẫn trong đoạn đọc (không tính `stop.question`); đoạn cuối trả lời câu hỏi trục.
  - **K8:** ý chính không lấy "X is called Y" / "gọi là" làm phần chính; che thuật ngữ vẫn còn một điều bé hiểu; ≤ 1 thuật ngữ mỗi ý, đứng sau phần tả.
  - **K10:** câu Khởi động/Quiz chỉ hỏi điều đoạn đọc đã nói (hoặc `recall_from` bài trước); gợi ý/giải thích không đưa kiến thức mới hay so sánh mới khác đoạn đọc.
  - **K13:** giải thích có "vì/nên" hoặc so sánh, không chép câu chính; câu nhiều đáp án đúng thì giải thích nói đủ các đáp án.
  - **K11:** tối đa hai câu "định nghĩa → tên" mỗi lượt; lựa chọn sai không lấp chỗ; không chữ tuyệt đối ("only", "always") làm lộ đáp án.
- **So sánh mới:** mỗi so sánh một dòng `> [CẦN KIỂM]`.
- **Tự chấm:** dòng `> K1–K16 (SK-136, 08/12): bậc <…>; trước trượt <n>/16 → sau <n>/16; K14 = <n> (<các từ>); …` dưới `## Ý chính`. Content-editor **tự soát K5, K8, K10, K13** từng bài trước khi giao.
- Giữ G1–G5 (bài tự nhiên, không bài an toàn: động đất, núi lửa nói như hiện tượng, không hướng dẫn trú ẩn; ví dụ chung thế giới, Việt Nam chỉ đứng cạnh theo G5), thứ tự Oak, luật `_topic.md`, song ngữ cùng ý, luật hình, SK-044, SK-047 (gợi ý không lộ đáp án).

## Tiêu chí nghiệm thu
- [x] 7/7 bài có dòng tự chấm K1–K16 dưới `## Ý chính` và dòng `> Câu hỏi trục:`; **tester chấm lại 2 bài trước TTS** (một bài của E, một bài của F; gồm bài 07) đủ K1–K16 và soát K5, K8, K10 mọi bài; không trượt tiêu chí nặng (K1, K3, K4, K5, K8, K10, K14).
- [x] `content-cli terms content/scientist/trai-dat-chuyen-dong`: không bài nào K14 máy > 4 (bài 01 kiểm riêng: crust, mantle, core, layer); bảng trước (HEAD) → sau ở Thảo luận. `terms` cả nhóm Scientist: không bài ngoài lô tăng K14.
- [x] `validate` toàn kho 0 lỗi; `validate --key-points` 0 `key_point_picture` ở chủ đề; cảnh báo `rubric_*` (gồm mã K8 `rubric_key_point_name`) trước → sau ở Thảo luận; `rubric_axis_question` = 0; `age_words_en`, `hint_too_long` mới = 0 **trước TTS**; mọi lệnh miễn `> K<số>:` có lý do, pm nhận.
- [x] Không `id:` cũ bị đổi/xoá ngoài khối bỏ có lý do (tester `git diff -U0 | grep '^[-+]id:'`); câu đổi đáp án/lựa chọn tăng `version`, câu chỉ đổi chữ giữ `version`.
- [x] Ảnh mới (nếu có) đúng giấy phép, có credit, không AI; `images check` không lệch khung mới; mỗi ảnh hiện một lần trong lượt; không khoá mồ côi, không con trỏ chết.
- [x] `tts` EN + VI, `build` (phẳng + `--split`), `publish --dry-run`, `check-pack` (phẳng + remote), **`check-bundle` exit 0**; số clip mới EN/VI ở Thảo luận; clip VI mới có cờ ASR vào `docs/cho-duy.md` mục 8.
- [x] Test iOS phụ thuộc chữ bài xanh: `KeyPointPicturesTests` (dòng `trai-dat-chuyen-dong/*` trong `QuizWaveOneTests.swift`, ~789–795), `SK104ScientistTopic3UITests`, `ContentPackTests` (~109), `BundledContentTests`, test khác grep được (theo slug và khoá chủ đề `new-moving-earth`); iPhone 16 (tắt tiếng SK-113) chơi trọn **một bài** của lô; **đo fit mọi đoạn bật VI** của 7 bài (`gap` ≥ 0, không đoạn nào phải cuộn).
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận, pm cộng vào `docs/cho-duy.md` mục 9.

## Phụ thuộc
- SK-137 (lô D3) chạy song song; TTS tuần tự (không chạy hai `tts` cùng lúc); **một** lần `build --split` + `check-pack` + `check-bundle` chung.
- Không chạy `build`/`tts` cùng lúc với lúc ios-dev build/test.
- Test ghi chữ/khoá chủ đề (grep 08/12): `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift` ~789–795 (`KeyPointPicturesTests`: 7 dòng `trai-dat-chuyen-dong/*`); `apps/ios/ScienceKidsUITests/SK104ScientistTopic3UITests.swift` (bản đồ 7 bài, bài 5 thí nghiệm `rubber_band` + Chơi `row`, bài 7 Chơi `cycle`); `apps/ios/Packages/SKKit/Tests/ContentKitTests/ContentPackTests.swift:109`.

## Quyết định đã ghi
- (pm 08/12) Chia hai content-editor như SK-133: E bài 1–4 + `_topic.md`; F bài 5–7 (F ghi đề xuất sửa `_topic.md` phần bài 5–7 vào Thảo luận hoặc sửa thẳng đúng phần đó sau khi đọc lại file; không sửa phần bài 1–4).
- (pm 08/12) Tester chấm lại rubric **trước TTS** (sau pha A của dev), như SK-133.
- (pm 08/12, chép SK-134) Từ đời thường không gọi tên khái niệm mà máy đếm vì là nhãn ô/thẻ: **không tính K14**, dev thêm vào `tools/content-cli/data/non-concept-words-en.txt` (từ lẻ, hoặc dòng nhiều từ = miễn đúng nhãn đó) sau khi pm nhận từng từ. Tên sinh vật/địa danh cụ thể có ảnh, không core, Quiz không hỏi như khái niệm: nhận ở mức bài (lý do ở dòng tự chấm), **không** đưa vào danh sách chung.
- (pm 08/12, chép SK-133) **`age_words_en`/`hint_too_long` mới là lỗi do lô sinh ra:** sửa hết trước TTS, không miễn.
- (pm 08/12, sau bản nháp E) **`plate` không phải từ thường.** "Mảng" là khái niệm chính của chủ đề (bài 2–5 dựa vào). Bài 1 in đậm `plate` mà K14 đã đủ 4 (layer, crust, mantle, core), nên nếu máy đếm 5 thì bài 1 tả "những mảnh lớn" không in đậm, không đặt tên, để bài 2 dạy `plate`; không nhận lý do "từ thường".
- (pm 08/12) **Bài 4 chỉ dạy `magma`** (E); `lava`, `volcano`, `earthquake` là chữ bé gặp. Bài 7 (F) dùng các từ này: nếu `terms` đếm chúng là mới ở bài 4 hay bài 7 thì cùng xử như từ thường của chủ đề (tả ý tại chỗ), báo số máy ở pha A trước khi quyết.
- (pm 08/12, sau dev pha A + tester chấm lại; **thay** quyết định "`plate` không đặt tên ở bài 1" ngay trên) **Dạy `plate` ở bài 1.** Máy cho thấy `layer` đã gặp ở Scientist #1 (không mới), nên K14 bài 1 = crust, mantle, core, plate = **4** (layer ghi "đã gặp ở Scientist #1" ở dòng tự chấm). Bài 2 đã đủ 4 (continent, fossil, supercontinent, mid-ocean ridge), thêm `plate` ở đó thành 5. Cách này giữ thẻ `plate` ở q2, q5 bài 1 (không ảnh mới, không đổi `version`). Việc: bài 1 thêm khối từ vựng `plate` (hết `md_ref_unknown` 01:167); bài 2 bỏ in đậm `**plates**` ở 02:157 (từ đã học). `plate` vẫn **không** phải từ thường (máy bỏ qua vì `plate` có trong `common-words-en.txt`, nên đếm tay là chuẩn cho từ này).
- (pm 08/12) **Bài 06 từ thứ tư:** khôi phục `quartz` (giữ `id` cũ trong `git show HEAD:`) hoặc `particle`; K14 máy 3 → 4, vẫn trong trần. Designer gắn lại khoá `vocab.*`.
- (pm 08/12) **Bài 07 `erosion`:** thẻ nhiễu `q2_erosion` (07:406) làm K14 tay 5. Thay bằng một từ đã học trong chủ đề (`magma` bài 4, `fossil` bài 2 hay `crystal` bài 6), `version` q2 giữ 2 (đã tăng ở lượt này). Designer trỏ ảnh. Phần Quiz bài 07 (gợi ý, giải thích) viết lại theo K12/K13; gợi ý q6 07:613 hết lộ đáp án (SK-047).
- (pm 08/12) **Bài 02 K10 q3** ("rock layers" chỉ có ở Thí nghiệm): thêm ý vào đoạn đọc (rẻ hơn đổi lựa chọn).
- (pm 08/12) **Ngoài lô:** `scientist/lich-su-trai-dat-va-su-song/04-nhung-lan-tuyet-chung-lon` K14 máy 3 → 4 (bỏ lựa chọn `q2_eruption` ở bài 07 nên `eruptions` hết "đã gặp"). Trong trần, nhận; lô Scientist #5 xem lại.
- (pm 08/12) **`rubric_lead_sentence` 7 chỗ** (01:116, 05:117, 06:150/159/191/203, 07:226): sửa chữ là chính; `> K1:` chỉ khi câu đầu buộc phải nêu thuật ngữ vừa dạy ở đoạn trước, có lý do.
- (pm 08/12, sau F vòng 2) **Bài 07 q5 giữ hai lựa chọn** "Rivers carried it up there", "It grew upwards like a crystal" (K11 nhẹ, ít thuyết phục): đổi thì tăng `version` và vẽ hai ảnh mới. Ghi nợ cho lượt soi lại, như K11 nhẹ của SK-137.
- (pm 08/12) **Dòng chấm độ khó `_topic.md` (D3)** còn nêu `convection`, `dense`: giữ mức D3, content-editor E sửa danh sách từ theo bộ từ mới ở vòng 2 (layer, crust, mantle, supercontinent, mid-ocean ridge, subduction, trench, fault, mineral, crystal, igneous, sedimentary, metamorphic).

## Câu hỏi còn mở

## Thảo luận

### dev số trước (HEAD 2bb0918)
(dev 08/12) Đo trên bản chép `git archive HEAD content tools/content-cli/data` ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/head/` (không đụng `content/` đang sửa), bằng `content-cli` của cây làm việc (có SK-135 và `non-concept-words-en.txt` lô 2), `--content-root` trỏ vào bản chép. `terms` bỏ qua bài lưu kho. Lệnh chạy lại sau khi sửa (so sánh), từ `tools/content-cli`: `node src/cli.ts validate ../../content/<nhóm>/<chủ đề> --min-app-version 0.4.0 --key-points` và `node src/cli.ts terms ../../content/<nhóm>/<chủ đề>`; cả nhóm: `node src/cli.ts terms ../../content/<nhóm>`. Bản lưu cả nhóm để pha A so "ngoài lô có bài nào đổi K14": `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk136-137/terms-group-scientist.txt` (429 dòng) và `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk136-137/terms-group-discoverer.txt` (685 dòng).

#### Scientist #3 `trai-dat-chuyen-dong` (7 bài)
`validate --min-app-version 0.4.0 --key-points`: 0 lỗi · 73 cảnh báo; theo mã: `rubric_axis_question` 7 · `rubric_key_point_name` 0 · `rubric_lead_sentence` 17 · `rubric_number_density` 1 · `rubric_sentence_length` 19 · `rubric_term_ceiling` 4 (tổng `rubric_*` = 48) · `read_paragraph_chars` 3 · `age_words_en` 0 · `hint_too_long` 0 · `key_point_picture` 0. Mã khác ≠ 0: `arrange_label_long` 13 · `md_needs_check` 8 · `play_message_long` 1. Chỗ miễn bằng dòng `>`: 0.
Theo bài (`rubric_*`): 01 axis 1, lead 4, sentence_length 2, term_ceiling 1 · 02 axis 1, lead 2, number_density 1, sentence_length 5 · 03 axis 1, lead 2, sentence_length 3 · 04 axis 1, lead 2, sentence_length 3 · 05 axis 1, lead 3, sentence_length 3, term_ceiling 1 · 06 axis 1, lead 4, sentence_length 3, term_ceiling 1 · 07 axis 1, term_ceiling 1. `read_paragraph_chars`: 02:146 (275 ký tự VI), 04:149 (278), 04:195 (266; trần 265). `rubric_number_density`: 02:183 (millions, thousands). Bài vượt trần K14: 01, 05, 06, 07.
K14 máy (`terms`):
- bài 01: K14 máy 5 (!) (trần 4): crust, molten, outer core, inner core, convection
- bài 02: K14 máy 2 (trần 4): supercontinent, mid-ocean ridge
- bài 03: K14 máy 4 (trần 4): collide, folds, uplift, mountain ranges
- bài 04: K14 máy 4 (trần 4): ring of fire, boundaries, subduction, trench
- bài 05: K14 máy 5 (!) (trần 4): fault, friction, seismic waves, epicentre, aftershocks
- bài 06: K14 máy 5 (!) (trần 4): minerals, crystals, particles, quartz, geode
- bài 07: K14 máy 5 (!) (trần 4): rock cycle, sedimentary rock, igneous rock, metamorphic rock, deposition
<details><summary>--key-points (ghép ý chính với ô Học, bản HEAD)</summary>

```
Ghép ý chính với ô Học (KeyPointPictures.match, validate --key-points):
content/scientist/trai-dat-chuyen-dong/01-cac-lop-cua-trai-dat.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 1 "đoạn 1" · 2 từ chung (earth, crust) · điểm theo ô [2, 1, 0, 0, 1]
  ý 2 → ô 3 "đoạn 3" · 2 từ chung (solid, flow) · điểm theo ô [1, 1, 2, 1, 2]
  ý 3 → ô 4 "đoạn 4" · 3 từ chung (heat, cor, warm) · điểm theo ô [1, 1, 0, 3, 1]
content/scientist/trai-dat-chuyen-dong/02-cac-mang-troi-cham.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 1 "đoạn 1" · 4 từ chung (coast, africa, south, america) · điểm theo ô [4, 0, 0, 0, 0]
  ý 2 → ô 2 "đoạn 2" · 2 từ chung (fossil, continent) · điểm theo ô [0, 2, 0, 0, 0]
  ý 3 → ô 4 "đoạn 4" · 2 từ chung (plat, drift) · điểm theo ô [0, 0, 1, 2, 1]
content/scientist/trai-dat-chuyen-dong/03-nui-moc-len-the-nao.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 2 "đoạn 2" · 2 từ chung (plat, rock) · điểm theo ô [1, 2, 1, 1, 0]
  ý 2 → ô 3 "đoạn 3" · 3 từ chung (million, year, push) · điểm theo ô [1, 1, 3, 1, 1]
  ý 3 → ô 5 "đoạn 5" · 6 từ chung (rain, ice, wind, wear, mountain, down) · điểm theo ô [0, 0, 0, 1, 6]
content/scientist/trai-dat-chuyen-dong/04-vanh-dai-lua.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 2 "đoạn 2" · 2 từ chung (plat, meet) · điểm theo ô [1, 2, 1, 1, 2]
  ý 2 → ô 3 "đoạn 3" · 3 từ chung (heavy, ocean, plat) · điểm theo ô [0, 1, 3, 2, 1]
  ý 3 → ô 4 "đoạn 4" · 5 từ chung (sink, plat, carry, water, down) · điểm theo ô [0, 1, 2, 5, 1]
content/scientist/trai-dat-chuyen-dong/05-dut-gay-va-dong-dat.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 1 "đoạn 1" · 2 từ chung (crack, crust) · điểm theo ô [2, 2, 0, 0, 0]
  ý 2 → ô 2 "đoạn 2" · 3 từ chung (keep, fault, rock) · điểm theo ô [0, 3, 1, 0, 0]
  ý 3 → ô 4 "đoạn 4" · 4 từ chung (slip, start, deep, underground) · điểm theo ô [0, 0, 0, 4, 1]
content/scientist/trai-dat-chuyen-dong/06-khoang-vat-va-tinh-the.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 1 "đoạn 1" · 2 từ chung (speckl, granit) · điểm theo ô [2, 1, 0, 0, 0]
  ý 2 → ô 3 "đoạn 3" · 6 từ chung (insid, crystal, tiny, particl, lin, pattern) · điểm theo ô [0, 0, 6, 2, 1]
  ý 3 → ô 4 "đoạn 4" · 3 từ chung (crystal, grow, layer) · điểm theo ô [0, 0, 1, 3, 2]
content/scientist/trai-dat-chuyen-dong/07-chu-trinh-da.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 1 "đoạn 1" · 2 từ chung (rock, kind) · điểm theo ô [2, 1, 1, 1, 1]
  ý 2 → ô 2 "đoạn 2" · 2 từ chung (melt, rock) · điểm theo ô [1, 2, 1, 1, 1]
  ý 3 → ô 4 "đoạn 4" · 3 từ chung (mov, plat, rock) · điểm theo ô [1, 3, 1, 3, 1]
```
</details>

### content-editor F (bài 5–7, 08/12, nháp AI)
Nháp do AI soạn, chưa duyệt; không có shell nên mọi số đếm là đếm tay, dev chạy lại `validate`, `validate --key-points`, `terms`.

| Bài | Bậc | Trượt trước → sau | K14 tay · từ | Đoạn / từ EN | Dài nhất EN · VI (ký tự, ước) |
| --- | --- | --- | --- | --- | --- |
| 05 | viết lại chữ | ≈ 6 → 0 | 4 (fault, friction, epicentre, seismic wave) | 5 đoạn / 182 | 225 · 233 |
| 06 | viết lại chữ | ≈ 6 → 0 | 3 (mineral, crystal, geode) | 5 đoạn / 187 | 224 · 242 |
| 07 | dựng lại | 12 → 0 | 4 (rock cycle, igneous rock, sedimentary rock, metamorphic rock) | 5 đoạn / 189 | 230 · 232 |

- **`id:` bỏ:** bài 5 từ `aftershock` (`395b1118-1348-4dc9-b227-332f461959fa`); bài 6 từ `particle` (`b8481743-79e4-468a-8fc9-62e0dd200b08`) và `quartz` (`56731be6-4eb8-42a1-9a5e-0a284351914b`); bài 7 từ `deposition` (`a32a0fca-ec18-4d41-9431-312826447abb`). Bài 7 q2 bỏ ba khối bank `q2_deposition`, `q2_eruption`, `q2_melting` (khối bank không có `id:`). Các `id:` khác giữ nguyên.
- **`version` tăng:** bài 5 q4 → 2; bài 7 q2 → 2 (đáp án đổi từ `deposition` sang `sedimentary rock`, bank đổi). Mọi câu khác chỉ đổi chữ cùng nghĩa, giữ `version`.
- **Khối mới `id:` trống:** bài 7 bank `q2_sedimentary`, `q2_igneous`, `q2_metamorphic` (khối bank không có `id:`, nên thực chất không có `id:` mới nào cần cấp). Không khối nào khác thêm mới.
- **Ảnh (→ designer):** bài 7 ảnh mới một: `q2_metamorphic` (ảnh thật mẫu đá có dải uốn lượn, USGS/NPS/CC0). `q2_sedimentary` dùng lại `read_p3`, `q2_igneous` dùng lại `read_p2` (mỗi ảnh còn ba chỗ, trong lượt không trùng vì hình câu q4, q5 là ẩn). Thừa, cất: `q2_deposition`, `q2_eruption`, `q2_melting` (bài 7); ảnh `aftershock` (bài 5); ảnh `particle`, `quartz` (bài 6). Grep `same_as` chéo bài trước khi gỡ. Đoạn đọc ba bài đổi chữ nhưng ảnh giữ.
- **[CẦN KIỂM] mới (đã ghi tại chỗ trong bài, mỗi so sánh một dòng):** bài 5 "thanh thước cong" (tích năng lượng; thả ra thì bật lại); bài 5 gợn sóng trên ao so với sóng địa chấn; bài 6 "viên gạch xếp thành tường" cho tinh thể; bài 7 "chồng sách" cho lớp ép lớp, "đất sét ấm" cho đá biến chất; bài 7 `fact` Grand Canyon "cổ hơn cả khủng long" (lớp trên cùng khoảng hai trăm bảy mươi triệu năm; số cần người có chuyên môn xác nhận). Bài 6 `fact` đá vỏ chai "no crystals at all".
- **Test (→ ios-dev):** `SK104ScientistTopic3UITests` bài 7 q2 (khoá bank `q2_deposition`, `q2_eruption`, `q2_melting` mất; đáp án mới `q2_sedimentary`); bài 5 q4 đổi lựa chọn nên test chọn theo khoá cần xem lại; bài 5 thí nghiệm `rubber_band` và Chơi `row` giữ. `KeyPointPicturesTests` (7 dòng `trai-dat-chuyen-dong/*`) có thể đổi ghép ô. Đo lại fit mọi đoạn bật VI của bài 5–7 (bài 6 đoạn năm VI ≈ 242, bài 5 đoạn ba VI ≈ 233 là sát nhất).
- **`_topic.md`:** chỉ thêm ba dòng `> SK-136` cuối khối Lộ trình bài 5, 6, 7 (từ core, `version`, ảnh). Không đổi misconception, Chơi, dãy format, `multi_choice` số đáp án.
- **Cho dev (K14 chéo):** `deposition`, `aftershock`, `particle`, `quartz` không còn là từ của chủ đề này; Scientist #5 *Lịch sử Trái Đất* bài 3 (`lich-su-trai-dat-va-su-song`) có thể dùng `sedimentary_rock`/`deposition`: dev chạy `terms` cả nhóm Scientist so HEAD để xem bài đó có thêm K14 không (bài đó không nằm trong lô).
- **Chưa chắc:** (1) `validate --key-points` sát ngưỡng ở bài 5 ý ba (ba từ chung so với hai), bài 6, 7 chỉ vừa đủ hai từ chung; (2) bài 6 đoạn năm VI ≈ 242 ký tự: sát mức tràn SK-133 (247/256); (3) bài 7 q2 dùng bank bốn thẻ ảnh chụp, thẻ `q2_metamorphic` chưa có ảnh thật; (4) bài 5, 6, 7 giữ bài 4 của E có `magma`, `lava`, `earthquake`, `volcano`, bài 7 dựa vào đó; nếu E bỏ từ nào, báo F; (5) "viết lại chữ" bài 5, 6 theo tự đánh giá, tester chấm lại.

### content-editor E (bài 1–4 và _topic.md, 08/12, nháp AI)
Nháp do AI soạn, chưa duyệt; không có shell nên mọi số đếm là đếm tay, dev chạy lại `validate`, `validate --key-points`, `terms`. Mỗi bài có dòng `> K1–K16 (SK-136, 08/12)` dưới `## Ý chính` và `> Câu hỏi trục` dưới `## Đọc`; ghi chú soát viết `> Soát K…`, không dòng nào dùng `> K<số>:` (không xin miễn).

| Bài | Bậc | Trượt trước (cảnh báo `rubric_*` máy, HEAD) → sau | K14 tay · từ | Đoạn / từ EN | Dài nhất EN · VI (ký tự, ước) |
| --- | --- | --- | --- | --- | --- |
| 01 | 1, viết lại chữ | 8 → 0 | 4 (layer, crust, mantle, core) | 5 đoạn / 175 | 211 · khoảng 235 |
| 02 | 1, viết lại chữ | 9 → 0 | 4 (continent, fossil, supercontinent, mid-ocean ridge) | 5 đoạn / 194 | 240 · khoảng 242 |
| 03 | 2, viết lại chữ (đoạn hai, bốn, năm) | 6 → 0 | 4 (collide, fold, uplift, mountain range) | 5 đoạn / 189 | 241 · khoảng 235 |
| 04 | 2, viết lại chữ | 6 → 0 | 4 (subduction, trench, magma, earthquake; Ring of Fire là tên riêng) | 5 đoạn / 205 | 244 · khoảng 241 |

- **`id:` bỏ (khối vocab; khối bank/option không có `id:`):** bài 1 `molten` (159be768…), `flow` (cec3f035…), `dense` (4f50aa3b…), `convection` (39365d5e…): đổi sang từ vựng `layer`, `crust`, `mantle`, `core` (K14). Bài 2 `evidence` (379c8760…), `drift` (64244d15…): `evidence` thành "clues", `drift` là từ thường. Bài 3 không bỏ id. Bài 4 `boundary` (75956788…): thành "edges". Dev tìm đủ 36 ký tự trong `git show HEAD:<file>`.
- **`version` tăng:** bài 1 w2 → 2 (đổi sang `true_false`, hỏi ý khác) và q2 → 2 (câu Từ mới hỏi từ khác); bài 2 q2 → 2 (Từ mới `supercontinent`, bank đổi); bài 3 w2 → 2 (đổi nhãn lựa chọn "volcano"); bài 4 q3 → 2 (thẻ `crater` thành `hill`). Mọi khối khác chỉ đổi chữ cùng nghĩa, giữ `version`.
- **Khối mới `id:` trống:** bài 1 bốn vocab (`layer`, `crust`, `mantle`, `core`); bài 2 hai vocab (`continent`, `fossil`); bài 4 một vocab (`magma`). Bank/option mới không có `id:` nên không cần cấp.
- **Ảnh (→ designer):** mới chỉ một: bài 4 thẻ `q3_hill` (đồi cỏ tròn, giấy cắt, cùng kiểu thẻ từ `q3_valley`). Thừa, cất: bài 1 các lựa chọn w2 cũ (đã bỏ); bài 2 `q2_evidence`, `q2_drift` (thẻ từ), bài 4 `q3_crater`. Ảnh dùng lại thêm: bài 1 w2 mượn `read_p1` của `he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat`; bài 2 `q2_continent` mượn `arrange_joined`, `q2_fossil` mượn `read_p2`; bài 4 vocab `magma` mượn `w1_magma`. Bảng "Số chỗ dùng mỗi ảnh" của bài 2, 4 đã cập nhật (mỗi ảnh ≤ ba chỗ). Grep `same_as` chéo trước khi gỡ.
- **[CẦN KIỂM] mới (mỗi so sánh một dòng tại chỗ trong bài):** bài 1 các so sánh "củ hành", "sông băng", "nồi canh nóng", "móng tay mọc" và câu về lớp manti gần như rắn; bài 4 "nước làm đá manti nóng chảy" (nước hạ nhiệt độ nóng chảy, cách nói gọn), "Few happen in the middle of plates" (còn điểm nóng). Bài 3 bỏ câu "crack and slide" nên [CẦN KIỂM] đoạn hai chỉ còn ý uốn nếp.
- **Test (→ ios-dev):** `SK104ScientistTopic3UITests`: bài 1 Khởi động w2 đổi từ `single_choice` sang `true_false`; q2 (bài 1, 2) đổi bank (bài 2 khoá `q2_evidence`, `q2_drift` mất; thêm `q2_supercontinent`, `q2_continent`, `q2_fossil`); bài 3 w2 đổi nhãn một lựa chọn (khoá `w2_melted` giữ); bài 4 q3 khoá `q3_crater` mất, thêm `q3_hill`; bài 4 vocab `boundary` mất. Bài 2 q2 `answers` đổi sang `q2_supercontinent`. `KeyPointPicturesTests` (dòng `trai-dat-chuyen-dong/01..04`): ý chính bài 1 và 2 đổi chữ nên ghép ô cần đo lại; bài 3 (ý 1 ↔ đoạn 2, ý 2 ↔ 3, ý 3 ↔ 5) và bài 4 (ý 1 ↔ 2, ý 2 ↔ 3, ý 3 ↔ 4) giữ ghép cũ theo tính tay.
- **`_topic.md`:** sửa `correction` của `mantle_is_lava_sea` (creeps, river of ice, cùng ý, giữ key); thêm bốn dòng `> SK-136` cuối khối Lộ trình bài 1–4; viết lại dòng "Trong chủ đề" ở Ranh giới (từ core theo bài) và hai chỗ cũ không còn đúng (bài 1 dạy lại `crust`, `mantle`, `core`; bài 4 in đậm `magma`). Không đổi Chơi, dãy format, `multi_choice`, thứ tự bài. Dòng D3 ở cuối file (liệt kê `convection`, `dense`) chưa sửa: vùng chấm bậc của pm.
- **Cho F (bài 5–7):** bài 1 dạy `crust`, `mantle`, `core`, `layer` và `plate` (đoạn năm, từ thường); bài 2 dạy `continent`, `fossil`, `supercontinent`, `mid-ocean ridge`; bài 3 dạy `collide`, `fold`, `uplift`, `mountain range`; bài 4 chỉ định nghĩa `magma` (từ vựng) và `subduction`, `trench`, `Ring of Fire`. `lava`, `volcano`, `earthquake` xuất hiện trong chữ bài 4 nhưng không định nghĩa; nếu bài 7 cần định nghĩa thì tự thêm. Bài 4 không còn câu Iceland, `boundary`, `dense`.
- **Chưa chắc:** (1) cách `terms` tính từ Discoverer: số liệu HEAD bài 2 (chỉ 2 từ) cho thấy `continent`, `fossil` có thể không bị tính; nếu máy không tính, K14 bài 2 là 4 hoặc thấp hơn, bài 4 `magma` cũng vậy; nhưng không thể vượt 4 theo tay đếm; (2) `ash`, `crater`... các từ lạ ở lựa chọn Khởi động bài 4 (`ash`) và bài 3 chưa kiểm với `common-words-en.txt`, dev đối chiếu; (3) bài 1 và bài 4 VI đoạn một sát 241 ký tự: đo fit; (4) bài 4 đoạn năm bỏ ý "hot rock rising" nên ảnh Ha-oai chỉ minh hoạ "far from the ring"; (5) bài 3 q4 mục "uncovered" dựa suy luận từ đoạn một và năm (đã ghi `Soát K10`); (6) "viết lại chữ" theo tự đánh giá, tester chấm lại.

### dev pha A (08/12; chưa TTS, chưa build; swap đầu lượt 14,8 / 16 GB, free 1,2 GB)
(dev 08/12, `content-cli` có SK-135 K8; "trước" = mục `dev số trước` ở trên. Số "sau" đo trên cây làm việc lúc 08/12 chiều. Chữ trong `content/` chỉ chạm `ids`. Bản vá để đo (bỏ in đậm `plates`, thêm vocab giả) nằm ở scratchpad `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk136-137/work/`, không đụng repo.)

**LỖI CHẶN `validate` (chủ đề này, 3; → content-editor E, F / pm):**
1. `01-cac-lop-cua-trai-dat.md:167` (`read_p5`) `**plates**` [md_ref_unknown]: không có từ vựng `plate`. pm 08/12 đã quyết `plate` không in đậm ở bài 1 (chỉ tả "những mảnh lớn") và bài 1 đã in đậm; bỏ `**` hoặc thêm vocab (nhưng K14 bài 1 khi đó 4/4).
2. `02-cac-mang-troi-cham.md:157` (`read_p3`) `**plates**` cùng lỗi; bài 2 là bài dạy `plate` nhưng vocab bài 2 chỉ có continent, fossil, supercontinent, mid-ocean ridge. Hoặc bỏ in đậm, hoặc thêm vocab `plate`. Thêm vocab `plate` **không** làm K14 máy tăng: máy xếp `plates` vào "bỏ qua (từ thường)" ở cả bài 1 và bài 2 (`plate` nằm trong `common-words-en.txt`), nên pm không cần dòng nào trong `non-concept-words-en.txt` và quyết định "`plate` không phải từ thường" của pm không đổi kết quả đếm.
3. `06-khoang-vat-va-tinh-the.md:622` `## Từ vựng` chỉ còn 3 từ (mineral, crystal, geode) [schema, cần ≥ 4]; hiện bị che bởi lỗi 1, 2 (validate dừng ở bước markdown). F bỏ `particle`, `quartz`; cần từ thứ tư (K14 máy bài 6 đang 3, nên thêm một từ thật vẫn ≤ 4).
Toàn kho `validate` hôm nay: **4 lỗi** (hai lỗi trên cộng 2 lỗi vocab < 4 của SK-137), 1173 cảnh báo (HEAD: 0 lỗi, 1305); vì 3 chủ đề dừng sớm nên số cảnh báo toàn kho thiếu. Số "sau" bên dưới đo trên bản vá nên là **dự báo khi 3 lỗi trên được sửa**.

**`ids`:** 7 id mới, đúng 7 khối vocab mới của E: bài 01 `crust` (`de1a38cc-59e0-47b8-95c6-24acf6b41fe1`), `mantle` (`4b9b3d56-17cb-43f4-92bf-63ee956327c7`), `core` (`9b199b24-bf8e-4f85-88ac-12dce4369638`), `layer` (`cfdf92a4-ac59-439c-9de6-198a3cdc454a`); bài 02 `continent` (`1463d95a-3851-46cf-8960-63e6882005e6`), `fossil` (`89151fb9-300b-490b-85bc-53288c134be7`); bài 04 `magma` (`66bc2d7f-16df-49b2-88c9-8050c027532b`). Hai chủ đề Discoverer: 0 id mới. **`git diff` dòng `-id:` của chủ đề: 11 id, đúng danh sách bỏ của E (molten, flow, dense, convection, evidence, drift, boundary = 7) và F (aftershock, particle, quartz, deposition = 4). Không dòng `-id:` nào ngoài danh sách.**

**Cảnh báo theo mã, trước (HEAD) → sau (bản vá, 0 lỗi; tổng 73 → 33, trong đó 1 là vocab giả):**
| mã | trước | sau |
| --- | --- | --- |
| `rubric_axis_question` | 7 | 0 |
| `rubric_key_point_name` (K8) | 0 | 0 |
| `rubric_lead_sentence` | 17 | **7** |
| `rubric_number_density` | 1 | 0 |
| `rubric_sentence_length` | 19 | 0 |
| `rubric_term_ceiling` | 4 | 0 |
| `read_paragraph_chars` | 3 | 0 |
| `age_words_en` (trần Scientist 15 từ) | 0 | 0 |
| `hint_too_long` | 0 | 0 |
| `key_point_picture` | 0 | 0 |
| `arrange_label_long` | 13 | 15 (mới: `01:238` arrange_flowing label.vi 22 > 21, `01:247` arrange_outer label.en 26 > 22) |
| `alt_words_en` | 0 | 1 (`01:564` open_response alt.en 11 từ, trần 10, gạch nối tính hai) |
| `md_needs_check`, `play_message_long` | 8, 1 | 8, 1 |
Số miễn bằng `>`: toàn kho 11 chỗ (rubric_lead_sentence 10, rubric_number_density 1), **y như HEAD**: lô này không thêm lệnh miễn nào.

**file:dòng còn lại:** `rubric_lead_sentence` (7): `01:116` read_p2 ("Far below the mines, Earth is like an onion, made of layers.": có `layers` in đậm); `05:117` read_p2 ("Rough rocks at a fault grip each other.": `fault` là từ mới); `06:150` read_p2 ("You meet minerals every day."); `06:159` read_p3 ("Why is a grain of salt a tiny cube?": máy đọc nhầm là dạng định nghĩa "is a …"); `06:191` read_p4 ("Crystals grow as bits join on…"); `06:203` read_p5 ("Big crystals need lots of time to grow."); `07:226` read_p5 ("What keeps the rock cycle going?"). Các mã khác (`rubric_*` còn lại, `age_words_en`, `hint_too_long`, `read_paragraph_chars`, `key_point_picture`): **0 dòng**. Không có chỗ `rubric_key_point_name` (K8).

**K14 máy (`terms`, trần 4), trước → sau:** 01: 5 → **3** (mantle, core, crust; `layers` "đã gặp"; `plates` bị bỏ qua) · 02: 2 → **4** (continents, fossils, supercontinent, mid-ocean ridge) · 03: 4 → 4 (collide, folds, uplift, mountain ranges) · 04: 4 → 4 (ring of fire, magma, subduction, trench) · 05: 5 → **4** (fault, friction, epicentre, seismic waves) · 06: 5 → **3** (mineral, crystals, geode) · 07: 5 → **4** (rock cycle, sedimentary rock, igneous rock, metamorphic rock). **Không bài nào > 4.**
Máy đếm mà E/F không đếm: bài 01 máy 3, E tay 4 (E đếm `layer`; máy coi `layers` đã gặp ở Scientist #1) · bài 04 máy đếm `ring of fire` (E coi tên riêng), không đếm `earthquake` (E đếm) · bài 02, 03, 05, 06, 07 máy = tay (F tay: 05 "seismic wave" khớp, 06 3, 07 4).

**Ngoài lô (nhóm Scientist, 67 bài, so file HEAD):** **một bài ngoài lô tăng K14: `scientist/lich-su-trai-dat-va-su-song/04-nhung-lan-tuyet-chung-lon.md`, 3 → 4** (trần 4, chưa vượt): `eruptions` trước là "đã gặp ở bài trước" vì Scientist #3 HEAD bài 07 có chữ `eruption` (`07:389`, lựa chọn bank `q2_eruption`); F bỏ bank đó nên #5 bài 4 phải tự đếm `eruptions` (bold + vocab). Không bài nào khác ngoài lô đổi. Bài vượt trần cả nhóm: **19 → 15** (bốn bài của lô thôi vượt; 15 bài còn lại ở chủ đề khác, nợ cũ). Đề nghị pm: #5 bài 4 giữ (4/4) hay thả một từ; không việc cho lô này.

**Danh sách từ thường (`non-concept-words-en.txt`):** không thêm gì cho SK-136 (pm không giao từ nào cho chủ đề này; `plate` máy đã bỏ qua nên không cần). Chạy lại `terms` cả nhóm sau khi (không) thêm: không bài nào mất khái niệm.

**Ghép ý chính (`validate --key-points`, 0 `key_point_picture`; `*` = sát ngưỡng: điểm thắng ≤ 2 hoặc ô khác bằng điểm):**
| Bài | ý 1 → ô (điểm) | ý 2 → ô | ý 3 → ô | Mảng `KeyPointPicturesTests` | so HEAD |
| --- | --- | --- | --- | --- | --- |
| 01 | 1 (4) | 3 (3) | 4 (3) | [1,3,4] khớp | điểm đổi, ô giữ |
| 02 | 1 (4) | 2 (3) | 4 (3) | [1,2,4] khớp | điểm đổi (ý 3 từ 2 → 3), ô giữ |
| 03 | 2 (3) | 3 (3) | 5 (6) | [2,3,5] khớp | giữ |
| 04 | 2 (2)* **hoà ô 5** | 3 (3)* **hoà ô 5** | 4 (5) | [2,3,4] khớp | ý 2 trước 3 vs 2, nay hoà 3 với ô 5 (chọn ô 3) |
| 05 | 1 (2)* | 2 (3)* | 4 (3)* | [1,2,4] khớp | giữ ô |
| 06 | 1 (2)* | 3 (3) | **5 (5)** | [1,3,4] **LỆCH** → [1,3,5] | **ý 3 đổi ô 4 → 5** |
| 07 | 1 (2)* | **3 (3)** | **5 (4)** | [1,2,4] **LỆCH** → [1,3,5] | **ý 2 ô 2 → 3, ý 3 ô 4 → 5** |
→ ios-dev: sửa dòng `trai-dat-chuyen-dong/khoang-vat-va-tinh-the` thành [1, 3, 5] và `trai-dat-chuyen-dong/chu-trinh-da` thành [1, 3, 5] trong `QuizWaveOneTests.swift` (~789–795) khi ba lỗi chặn đã sửa (chữ có thể còn đổi, đo lại). Bài 04 ý 1 hoà (ô 2 và ô 5, điểm 2) có từ HEAD; ý 2 hoà mới.

**Ước lượng clip mới (so chuỗi Spoken bản mới với HEAD cùng chủ đề, chuỗi duy nhất, cận trên vì chưa chuẩn hoá):** EN ≈ **170** (tổng 832 chuỗi) · VI ≈ **169** (tổng 831). Theo cache `content/.audio/index.json`: 164 EN / 164 VI chưa có. (Ba chủ đề SK-136 + SK-137 cộng: ≈ 330 EN / 321 VI so HEAD; 334 / 326 theo cache.)

**→ ios-dev:** dòng test `KeyPointPicturesTests` ở trên; `SK104ScientistTopic3UITests` (khoá bài 7 q2, bài 5 q4, bài 4 q3, bài 2 q2: xem F, E ở trên). **→ designer:** `images fetch` vào cache chung chưa chạy (việc của pha B).

### designer 08/12 (ảnh Scientist #3)
**File đã sửa:** `content/images/scientist/trai-dat-chuyen-dong/{cac-lop-cua-trai-dat, cac-mang-troi-cham, vanh-dai-lua, dut-gay-va-dong-dat, khoang-vat-va-tinh-the, chu-trinh-da}.json` (`nui-moc-len-the-nao.json` không đổi); `design/illustrations/trai-dat-chuyen-dong/{bai1,bai2,bai4}.mjs`; ảnh own mới `content/images/own/trai-dat-chuyen-dong/{vanh-dai-lua.q3.q3_hill, vanh-dai-lua.vocab.magma, cac-lop-cua-trai-dat.vocab.core, cac-mang-troi-cham.vocab.fossil}.jpg` cùng bốn `.svg` ở `design/illustrations/trai-dat-chuyen-dong/svg/`; xoá own + svg của `q3_crater`, `w2_{waves,dig,drill,space}`, `vocab.molten` (`bai1.mjs` bỏ hàm `w2`, `molten` và năm dòng `run`; `bai4.mjs` bỏ `craterCard`).

**Ảnh mới (5):**
- Bài 04 `q3.q3_hill`: giấy cắt style E, đồi tròn cỏ, một cây trên đỉnh, cùng bầu trời và đồi xa với `q3_valley` (1024×1024). Thay `q3_crater`.
- Bài 07 `q2.q2_metamorphic`: Wikimedia Commons "Gneiss 2 (33239757534)", James St. John, **CC BY 2.0** (fetch đã kiểm lại ở nguồn), https://commons.wikimedia.org/wiki/File:Gneiss_2_(33239757534).jpg. Mẫu đá gneiss xám trắng có dải uốn lượn trên nền đen, không người, không tay, không chữ. `crop` `{left 0.22, top 0, width 0.695, height 0.93}` (gốc 2651×1980 cắt vuông 1:1, bỏ mảnh nhãn trắng ở mép dưới; ra 1024×1024). Ứng viên khác (số 0, 2–8 của `images search`) đều CC BY 2.0 cùng tác giả, không có CC0/PD hợp hơn.
- Ba hình từ vựng 4:3 **vẽ mới vì mượn thì phạm khung hoặc quá ba chỗ** (md ghi "Dùng lại", tôi đổi, alt giữ đúng): bài 04 `vocab.magma` (mặt cắt núi lửa có túi đá nóng chảy; `w1_magma` 4:5 lệch khung thẻ từ ×1,67); bài 01 `vocab.core` (quả cầu kim loại sáng; `arrange_inner` đã ở bốn chỗ: Chơi, `q2_core`, hình câu q4, từ); bài 02 `vocab.fossil` (hai bờ, mỗi bờ một hoá thạch; `q3_fossils` 4:5 lệch khung, `read_p2` đã ba chỗ). Thử mượn trước, `images check` báo thì mới vẽ.

**Khoá gỡ (đã grep `same_as` toàn `content/images/**`, kể cả chéo bài, chéo chủ đề, và md `lich-su-trai-dat-va-su-song`):** bài 01 `w2.w2_waves/dig/drill/space`, `q2.q2_flow/melt/sink/crack`, `vocab.molten/flow/dense/convection` · bài 02 `q2.q2_evidence/drift`, `vocab.evidence/drift` · bài 04 `q3.q3_crater`, `vocab.boundary` · bài 05 `vocab.aftershock` · bài 06 `vocab.particle/quartz` · bài 07 `q2.q2_deposition/eruption/melting`, `vocab.deposition`. Chỉ có con trỏ cùng bài (`w2` → `w2_waves`, `vocab.dense` → `q2_sink`, `vocab.deposition` → `q2_deposition`), cũng gỡ; không bài nào ở chủ đề khác (Scientist #5, Discoverer) trỏ vào. **Giữ lý do:** không khoá nào phải giữ. Ảnh thật của `q2_melt` (CC BY 4.0), `q2_sink` (CC BY 2.0), `q2_crack` (PD), `q2_deposition`/`q2_eruption`/`q2_melting` (PD) chỉ nằm trong cache `content/.images`, không gỡ (mục cache dư vô hại).
**Khoá thêm / đổi con trỏ:** bài 01 `w2` = `same_as learn.read.read_p1` + `lesson he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat` (trước là `w2_waves`); `q2` = `read_p3` (trước `arrange_flowing`, theo md); `q2.q2_mantle/crust/core/plate` = `arrange_flowing/arrange_crust/arrange_inner/read_p5`; `vocab.crust/mantle` = `arrange_crust/arrange_flowing`, `vocab.layer` = `read_p1` · bài 02 `q2.q2_continent` = `arrange_joined`, `q2.q2_fossil` = `read_p2`, `vocab.continent` = `read_p1` · bài 07 `q2.q2_sedimentary` = `read_p3`, `q2.q2_igneous` = `read_p2`.

**Đối chiếu khoá md ↔ file chọn ảnh** (script scratchpad `keys136.mjs`: `checkMarkdown` + `imageRefs`): json HEAD vs md mới thiếu 17, thừa 25 → **sau: cả 7 bài thiếu 0, thừa 0, con trỏ chết 0** (số khoá: 01 43 · 02 57 · 03 57 · 04 48 · 05 54 · 06 47 · 07 50).

**`images check` (bản chép ở scratchpad `sk136img/{before,after}`, cache chép bằng clone, không ghi `content/.images`):** chủ đề HEAD: lệch khung 0 · image_small 0 · image_reused 0 → sau: **lệch khung 0 · image_small 0 · image_reused 0** (places_in_lesson 0, option_and_card 0, twice_in_run 0). Lượt đầu (trước ba hình 4:3) báo lệch khung 2 (`vocab.fossil`, `vocab.magma`) và image_reused 1 (`arrange_inner` ở 4 chỗ), đã sửa như trên.

**Cần dev (trước `build`):** chạy `node src/cli.ts images fetch ../../content/images/scientist/trai-dat-chuyen-dong` trên cache chung `content/.images` (cần mạng): tải **một ảnh** `q2_metamorphic` (CC BY 2.0, đã tải thử OK ở bản chép) và xử lý bốn hình own mới (không cần mạng). Lệnh gọn cho riêng bài: `images fetch content/images/scientist/trai-dat-chuyen-dong/chu-trinh-da.json`.

**Đề xuất cho content-editor (không sửa md):** (1) **Chặn validate, dòng 167 bài 01 và dòng 157 bài 02:** `**plates**` in đậm nhưng `plate` không có ở `## Từ vựng` (`md_ref_unknown`); bỏ `**` hoặc thêm từ. (2) **Chặn schema, bài 06:** `## Từ vựng` chỉ có 3 từ (mineral, crystal, geode), schema đòi ≥ 4; cần từ thứ tư (lưu ý trần K14). (Hai lỗi này tôi vá riêng trên bản chép để `images check` đọc được md; repo không đổi.) (3) Brief ở md còn ghi mượn ảnh nay đã đổi: bài 01 `vocab.core` ("Dùng lại `arrange_inner`" → hình vẽ mới 4:3), bài 02 `vocab.fossil` ("Dùng lại `q3_fossils`" → hình vẽ mới 4:3), bài 04 `vocab.magma` ("Dùng lại `w1_magma`" → hình vẽ mới 4:3), bài 07 `q2_metamorphic` (ảnh chọn: gneiss CC BY 2.0, đã chọn); và các bảng "Số chỗ dùng mỗi ảnh" cập nhật theo. (4) Bài 01 w2 mượn `read_p1` Scientist #1 là nền chàm vũ trụ, khung 3:2; hợp `true_false`, không lệch.

### tester chấm lại rubric (08/12, trước TTS)
Kết luận: **PHẢI SỬA.** Bài 01 trượt K14 (nặng) và còn hai lỗi chặn `validate`; bài 07 trượt K14 (nặng, từ `erosion`), K5 (nặng, thiếu từ nối đoạn) và **gợi ý q6 vẫn lộ đáp án đúng như bản rà mẫu đã bắt (SK-047)**; bài 02 trượt K10 q3 và đụng K14 nếu `plate` được dạy ở đây. Chưa chạy `tts`/`build`; không sửa `content/`; không simulator. Chỉ đọc + `validate --key-points` + `terms`. Chạy trên cây thật (dev đã chạy `ids`) và trên bản chép ở scratchpad `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/cr/` (bỏ `**plates**`, thêm vocab giả bài 06, chỉ để đo; kết quả: `.../scratchpad/v2-trai-dat-chuyen-dong.txt`).

**Số máy.**
- `validate` cây thật: **2 lỗi** (`01:167`, `02:157` `**plates**` md_ref_unknown) và 1 lỗi bị che (`06:622` vocab 3 < 4). Dừng ở bước 1 nên `rubric_*`, `key_point_picture` chưa in. Trên bản vá: **0 lỗi, 32 cảnh báo**: `rubric_lead_sentence` 7 (`01:116`, `05:117`, `06:150`, `06:159`, `06:191`, `06:203`, `07:226`), `rubric_axis_question` 0, `rubric_key_point_name` 0, `rubric_term_ceiling` 0, `rubric_sentence_length` 0, `rubric_number_density` 0, `age_words_en` 0, `hint_too_long` 0, **`key_point_picture` 0**, `arrange_label_long` 15, `alt_words_en` 1 (`01:564`), `play_message_long` 1 (`07:310`), `md_needs_check` 8. Không có dòng `> K<số>:` nào trong 7 bài (grep cả dạng `K1, K3:` và tên mã): không lệnh miễn vô tình.
- `terms`: bài 01..07 = 3·4·4·4·4·3·4 (không bài vượt 4). **Máy thấp hơn đếm tay theo luật pm** ở bài 01, 02, 07 (xem dưới).

**Bài 01 `cac-lop-cua-trai-dat` (K1–K16): trượt K14 (nặng).**
- **Lỗi chặn + K14 (nặng), `01:167`, `01:377`, `01:468`–`477`:** quyết định pm "`plate` không phải từ thường; bài 1 tả 'những mảnh lớn', không in đậm, không đặt tên, để bài 2 dạy" **chưa được làm**: đoạn năm còn "cracked into giant pieces called **plates**" (md_ref_unknown), q2 còn thẻ `plate` (01:377) và feedback "A plate is a piece…", q5 hỏi "What would happen to the plates?" (01:468, 475, 477), ý chính/đoạn cuối dựa vào chữ đó. Đếm tay theo pm: layer, crust, mantle, core, plate = **5 > 4**. Máy đếm 3 vì `plate` nằm trong `common-words-en.txt`; dev ghi (pha A) rằng quyết định pm "không đổi kết quả đếm", nhưng bài tiêu chí là đếm tay theo luật 1.1 và quyết định pm. Hướng: đoạn năm "…cracked into giant pieces. When the mantle creeps, the pieces move too"; q2 thay thẻ `plate` bằng thẻ khác (không là tên khái niệm mới, ví dụ "ocean" hoặc một lớp đã học); q5 hỏi "What would happen to the pieces of the hard outside?" hoặc "to the ground"; Quiz không cần chữ `plates` (bài 2 dạy).
- K7/K14 (nhẹ), `01:493` (feedback.vi q5_faster): "không gì làm nên vòng đối lưu" mang lại thuật ngữ `đối lưu`, bài đã bỏ `convection` (K14). Đổi "vòng chuyển động".
- K1/K3 (nhẹ), `01:116`: câu đầu đoạn hai có `**layers**` in đậm (máy báo). Câu tả củ hành đứng trước tên nên K3 đạt; chuyển phần in đậm xuống câu hai hoặc thêm `> K1:` có lý do.
- Ghi chú cũ (nhẹ, không phải chữ trẻ đọc), `01:665`, `01:682`–`683`: còn bảng "từ `convection`" và danh sách từ EN `molten, dense, convection, glacier, satellite`; designer/dev đọc nhầm. content-editor E dọn.
- Đạt: K1 (đoạn một mỏ sâu, đoạn bốn nồi canh, đoạn năm nối về đá trườn), K2, K3, **K4** (củ hành, sông băng, nồi canh, móng tay mọc đều có `[CẦN KIỂM]`; nhân trong rắn tả bằng kết quả, có dòng soát), **K5** (trục 01:89; câu hỏi dẫn "So what is down there?" 01:107 trong đoạn một; đoạn năm trả lời trục "So heat deep inside Earth slowly moves the ground under your feet"; từ nối So, Yet, So), K6 (không `rubric_sentence_length`), **K8** (ba ý 10·9·12 từ; che `creeps`, `core` vẫn còn ý), K9, **K10** (q1 ← đoạn hai; q2 ← đoạn hai; q3 ← đoạn bốn; q4 ← hai, ba; q5 ← bốn, năm; q6 ← ba; w1, w2 có `recall_from`), K11 (một câu "định nghĩa → tên" q2; lựa chọn sai là ý của bài đặt sai chỗ), K12, **K13** (q1–q6 có so/because/so sánh; q4 nêu đủ hai đáp án), K15, K16 (không con số trong đoạn).

**Bài 07 `chu-trinh-da` (K1–K16, bài capstone): trượt K14, K5 (nặng); K12/SK-047 (nặng theo luật cứng); nhẹ K2, K6, K7, K9, K11, K13.** Rà mẫu B2 (`docs/audit/sk-125-ra-mau-scientist.md`) xếp "dựng lại"; phần Đọc đã dựng lại (mỗi đoạn một tên, "stacked books", "warm clay", bỏ `deposition`) nhưng **phần Quiz và đoạn năm hầu như giữ nguyên chữ bản HEAD**, nên các lỗi B2 ở đó còn nguyên.
- **K14 (nặng), `07:406`–`407` (bank `q2_erosion`, VI "sự xói mòn"):** `erosion` là tên một khái niệm, hiện ở lựa chọn sai và feedback "Erosion wears bits away. It is a process…" (dạy chữ mới ngay trong feedback). Luật lô: Scientist không tính Discoverer là "đã học", nên đếm tay = rock cycle, igneous rock, sedimentary rock, metamorphic rock, **erosion = 5 > 4**. Máy xếp `erosion` vào "từ lạ khác" (07:407) nên báo 4. Hướng: thay thẻ bằng từ đã học trong chủ đề (ví dụ `magma`, hoặc `fault`), feedback "Magma is melted rock, not a kind of rock."; đổi bank thì tăng `version` q2 (đã 2; giữ 2 nếu chưa phát hành).
- **K5 (nặng), `07:173`, `182`, `217`, `226`:** đoạn hai tới bốn không từ nối nào mở câu (chỉ "There,", "Deeper still"; không So/But/Then), rubric Scientist đòi ≥ 2 chỗ nối đoạn có từ nối (bản rà mẫu đã ghi "không từ nối"). Câu hỏi dẫn (07:170 "Can one kind turn into another?") và trục (07:148) có. Đoạn năm (07:226) mở bằng "What keeps the rock cycle going?", hỏi khác với trục ("What makes one kind of rock turn into another?"); ý trả lời vẫn đủ. Hướng rẻ: "Then rain and ice wear rocks away into bits." (đoạn ba; giữ hai từ chung cho ghép ý 2), "But some rock gets buried deep as plates move." (đoạn bốn), và đổi trục thành "What keeps rocks changing from one kind to another?" (hoặc câu hỏi đoạn năm thành câu về "turn into another"); nhớ `validate --key-points` (dev đo: ý 2 ô 3, ý 3 ô 5).
- **K12/SK-047 (nặng, luật cứng), `07:613`:** hint q6 "Think about igneous rock that melts again, or gets worn away." **giống từng chữ bản HEAD `:604` mà rà mẫu đã ghi "lộ đáp án (SK-047)"**: nó nêu đúng hai đường tắt phản bác lời Na. Giải thích/feedback q6 (07:615, 619) cũng giữ nguyên. Hướng: trỏ cảnh quen, ví dụ "Think of a pebble in a river. Does it only go one way?" hoặc "Think about what rain does to a mountain, and what heat does deep down." (không nêu loại đá).
- K2 (nhẹ), `07:226`: đoạn năm trả lời hai câu hỏi (cái gì giữ vòng quay; đá không đi một đường). Có thể giữ vì capstone; ghi vào dòng soát hoặc đưa "Rocks do not follow one fixed path" thành câu đỡ của ý một.
- K6 (nhẹ), `07:226`: "Heat inside Earth moves the plates, and sunshine drives the rain and wind." 13 từ, hai mệnh đề nối "and" (đúng câu B2 đã bắt). Tách hai câu.
- K7/K9 (nhẹ), `07:30` (ý 2): "Wearing away, settling in layers and squeezing change rocks." vẫn là ba quá trình trong một ý (B2: người lớn không nhớ lại được); VI "Bị bào mòn, lắng thành lớp và bị ép làm đá đổi thay" gần như giữ nguyên chữ B2. Hướng: một ý một quá trình, hoặc "Three things change rocks. We can follow one rock through all three." và để đoạn kể.
- K11 (nhẹ), `07:602`, `576`, `586`: lời Na "Every rock goes round the cycle in the same order. It can't skip a step." (chữ tuyệt đối báo trước "Na chưa đúng"); lựa chọn sai q5 "Rivers carried it up there", "It grew upwards like a crystal" không bé nào nghĩ vậy (B2 đã bắt, chưa đổi). Hướng q5: lấy ý bé có thể tin thật ("Lava flowed out on top of the mountain" đã có, "Ice made it" …) thay hai lựa chọn lấp chỗ.
- K13 (nhẹ), `07:353`: q1 `explanation_correct` "Yes. Over millions of years, each kind of rock can become another." chép lại câu hỏi và ý chính một (đúng câu B2 đã bắt); `07:615` chỉ nêu "Rocks take shortcuts". K12 (nhẹ), `07:351`: gợi ý q1 "Think about the word 'cycle'" trỏ vào thuật ngữ vừa dạy; `07:373` gợi ý q2 lặp lại vế đề.
- K10 (nhẹ), q4/q5 feedback: `q4_crystals` ("Crystals grow in melted rock or water") và `q5_lava` ("tiny crystals") dùng kiến thức bài 6 chứ không phải bài này; chấp nhận vì cùng chủ đề đã học, nhưng không phải `recall_from`.
- Đạt: K1 (đoạn một "Rocks come in different kinds."; hai, ba, bốn nối về bài 1, 3, 4), K3 (bốn tên đều đứng sau lời tả), **K4** (chồng sách, đất sét ấm, đều `[CẦN KIỂM]`), K8 (ba ý 11·9·11 từ; ý ba che `rock cycle` vẫn còn ý), K10 (q1 ← đoạn một; q2 ← đoạn ba; q3 ← hai, ba, bốn; q4 ← ba; q5 ← hai, ba; q6 ← năm), K15, K16 ("millions" có mốc "too slow to watch"; fact Grand Canyon bỏ số). Hai câu "định nghĩa → tên" của lượt (w3 + q2) = đúng trần.

**Bài 02 (soát nhanh, đủ rubric đoạn):**
- **K10 (nặng), `02:523`, `02:498`, `500`:** q3 có lựa chọn đúng "Matching rock layers on both sides" và giải thích "rock layers all match"; **không có chữ này ở phần Đọc** (chỉ ở lời giải thích Thí nghiệm `02:312`, một bước tuỳ chọn tại nhà). Hướng: thêm "and rock layers" vào đoạn hai hoặc năm ("Clues on land and at sea agree"), hoặc đổi lựa chọn thành thứ đoạn đã nói (ví dụ "Plates still move today").
- **K14 (nặng nếu pm dạy `plate` ở đây), `02:157`:** `**plates**` không có vocab (lỗi chặn). Nếu thêm vocab `plate` (cách duy nhất giữ in đậm), đếm tay = continents, fossils, supercontinent, mid-ocean ridge, plate = **5**; máy vẫn 4. pm quyết: (a) nhận `continent` là từ thường (tên địa lý quen, bé 9–11 đã gặp trên bản đồ; đề xuất của tester), hoặc (b) bỏ một khái niệm (ví dụ không đặt tên `mid-ocean ridge`, tả "a long mountain chain under the sea", đổi q5).
- K15 (nhẹ), `02:148`: đoạn hai 5 câu sự kiện mới (loài nhỏ sống ở hai nơi; xương hoá đá; xương nằm cả hai nơi; không bơi qua biển; hai vùng từng nối); trần 3 và ≥ 1 câu đỡ. Cân nhắc tách hoặc bỏ "Scientists measure this" ở đoạn bốn.
- Đạt: K5 (trục 02:124; "Could they once have been joined?"; đoạn năm "Clues on land and at sea agree: continents move"; So ở đoạn hai, bốn), K8, K13 (trừ 02:498 liệt kê), K16.

**Soát nhanh bài 03, 04, 05, 06 (K5, K8, K10, K13):**
- **K5 đạt cả bốn:** trục + câu hỏi dẫn trong đoạn (03: "So how did rock … end up so high?" 03:139; 04: "Why do they line up?" 04:140; 05: "Why does the ground shake?" 05:108; 06: "Why is a grain of salt a tiny cube?" 06:159) + đoạn cuối trả lời trục. Bài 06 (nhẹ, `06:203`): đoạn năm kết bằng "So tiny ones had very little time." đứng sau câu geode ("A hollow rock lined with crystals is a geode.") nên "So" nối nhầm; đưa câu đó lên ngay sau "Big crystals need lots of time to grow." và để geode ở cuối (hoặc bỏ geode khỏi đoạn năm, K2).
- **K8 đạt cả bốn** (ba ý mỗi bài không dạng "X is called Y"; che thuật ngữ còn ý).
- **K10 đạt** theo quét từ (không lựa chọn/giải thích nào đưa chữ ngoài bài trừ 02:523 ở trên); 04 q2, q3 feedback "ridge", "valley" là ôn bài 2, bài 1 (nhẹ).
- **K13 (nhẹ), cụm giải thích DOK 2–3 chỉ nêu sự kiện, không vì/so sánh:** `03:476`, `554`, `601`; `04:373`, `433`, `487`, `574` (q2, q3, q4, q6; `04:373` còn chép định nghĩa "subduction" của đoạn bốn); bài 05, 06 đạt. Sửa theo mẫu "…, so …".
- K16 (nhẹ), `04:198`: "About nine in every ten earthquakes happen there." một số tỉ lệ không mốc; thêm mốc hoặc bỏ (ghi `fact`).

**Ghép ý chính (máy, bản vá):** [1,3,4], [1,2,4], [2,3,5], [2,3,4], [1,2,4], [1,3,5], [1,3,5] cho bài 01..07: 0 `key_point_picture`. Lệch với `KeyPointPicturesTests` ở bài 06, 07 (dev đã ghi). Bài 05 sát ngưỡng (điểm 2·3·3 thắng 1).

**Cần sửa trước TTS (theo thứ tự):**
1. (chặn, E/F) bỏ `**plates**` ở `01:167`, `02:157` **hoặc** pm quyết `plate` được dạy ở bài 2 và thêm vocab `plate` (xử K14 bài 2 như trên); bài 06 thêm từ vựng thứ tư (`06:622`; schema đòi ≥ 4 từ ở `## Từ vựng`, K14 máy bài 6 đang 3 nên thêm một từ thật vẫn ≤ 4, ví dụ `quartz` hay `particle` F vừa bỏ nhưng là tên khái niệm bài 6 dạy).
2. (nặng) 01: gỡ `plate` khỏi chữ bài 1 theo quyết định pm (đoạn năm, q2 bank, q5); `01:493` "đối lưu".
3. (nặng) 07: `erosion` (K14); từ nối đoạn (K5); hint q6 `07:613` (SK-047).
4. (nặng) 02: K10 q3 `02:523`; K14 nếu thêm `plate`.
5. (nhẹ) K2/K6/K7/K9/K11/K12/K13 ở trên; `01:665`, `682`–`683`; `04:198`; `06:203`.
Sau khi sửa: tester chấm lại 01, 07 (và 02 nếu đổi), chạy lại `validate --key-points` và `terms` cả chủ đề; dev chạy lại `terms` cả nhóm Scientist nếu đổi `erosion`/`plate`.

### content-editor E vòng 2 (08/12, nháp AI)
Nháp do AI soạn, chưa duyệt; không có shell, mọi số đếm là đếm tay, dev và tester chạy lại `validate`, `validate --key-points`, `terms`. Chỉ sửa bài 01–04, `_topic.md`; không dòng `> K<số>:` nào thêm (không xin miễn).

**Bài 01** (`01-cac-lop-cua-trai-dat.md`)
- Khối vocab `plate` mới (sau `layer`, trước `## Thưởng`): `id:` trống (dev chạy `ids`), tier core, "A plate is a giant piece of Earth's hard outside." / "Mảng là một mảnh khổng lồ của lớp cứng ngoài cùng Trái Đất." `term_keys` nay `crust, mantle, core, plate, layer` (hết `md_ref_unknown` ở `**plates**` đoạn năm). Giữ thẻ `q2_plate` và q5, không đổi `version`.
- K14 tay = crust, mantle, core, plate (4); `layer` ghi "đã gặp ở Scientist #1" (dòng tự chấm, dòng "Từ in đậm", ghi chú đoạn năm, Từ vựng, Ghi chú dev, Ranh giới đã cập nhật).
- Đoạn hai (`read_p2`): "Far below the mines, Earth is like an onion, made of **layers**." tách thành "...like an onion. It is made of **layers**." (VI "Nó gồm nhiều lớp."); câu đầu hết chữ in đậm (xử `rubric_lead_sentence` bằng chữ, không miễn). EN khoảng 207 ký tự, VI khoảng 230; vẫn 3 câu sự kiện + câu đỡ.
- `q5_faster` feedback.vi: "vòng đối lưu" → "vòng chuyển động".
- `open` image.alt.en: "A river of ice, and hot rock moving in slow loops" (11 từ) → "Ice flowing, and hot rock moving in slow loops" (9 từ), hết `alt_words_en`.
- Ghi chú: bảng "Số chỗ dùng mỗi ảnh" bỏ `convection`, `flow`, `dense`, `w2_waves`, `q2_sink`; giọng đọc và danh sách từ EN bỏ molten, dense, convection, glacier, satellite; dòng `vocab.molten` ở danh sách hình sửa thành `vocab.core`, `vocab.plate`.

**Bài 02** (`02-cac-mang-troi-cham.md`)
- `read_p3`: bỏ in đậm `**plates**` (đã học ở bài 1); ghi chú "Từ in đậm" và dòng K14 sửa theo.
- K10 q3: đoạn một thêm câu "Their rock layers match, too." (VI "Các lớp đá của chúng cũng khớp nhau.") đặt trước câu hỏi dẫn; `q3_rocks` nay có căn cứ trong đoạn đọc. Đoạn một khoảng 186 ký tự EN, 201 VI (ý chính một vẫn ghép đoạn một: câu đầu không đổi).
- K15 (nhẹ): bỏ "Scientists measure this every year." (VI cũng bỏ) ở đoạn bốn; "So the Atlantic Ocean gets..." vẫn nối được. Không đổi `id`, `version`.

**Bài 03:** `explanation_correct` q (03:476) thêm "so ... must have" (có lý do); 03:554 "Plates lifted the buried shell up high, so weather could then uncover it"; 03:601 "Mountain B is older, so rain, ice and wind have worn it down longer". Đều ≤ 15 từ/câu, giữ `version`.

**Bài 04:** 04:198 đoạn năm "About nine in every ten earthquakes happen there." → "Most of the world's earthquakes happen there." (bỏ số không mốc, K16; VI theo); `explanation_correct` 04:373, 433, 487, 574 viết lại có "so/nên", không chép định nghĩa đoạn bốn (≤ 15 từ, giữ `version`).

**`_topic.md`:** dòng `> SK-136` bài 1 (118) và hai chỗ Ranh giới (196, 202) sửa theo `plate` dạy ở bài 1, `layer` không tính; dòng chấm D3 (231) giữ mức, danh sách từ: layer, crust, mantle, plate, supercontinent, mid-ocean ridge, subduction, trench, fault, mineral, crystal, igneous, sedimentary, metamorphic.

**id/version:** không đổi `id` nào, không đổi `version` nào. Khối mới `id:` trống: vocab `plate` bài 01.

**→ designer:** khoá `vocab.plate` bài 01: md ghi hình vẽ mới khung 4:3 (hai tấm mảng cạnh nhau trên manti, cùng bộ màu `read_p5`) vì `read_p5` đã ba chỗ (đoạn năm, `q2_plate`, hình câu q5); nếu muốn mượn thì chọn ảnh khác còn dưới ba chỗ. Bảng chỗ dùng ảnh bài 01 đã sửa (bỏ khoá `w2_waves`, `q2_sink`, `convection`, `flow`, `dense`).

**Tự soát K5, K8, K10, K13 bốn bài (08/12):** K5: giữ nguyên, bài 01 đoạn hai vẫn có câu dẫn "So what is down there?" ở đoạn một, đoạn cuối trả lời trục; bài 02 thêm câu ở đoạn một không đụng câu hỏi dẫn. K8: ý chính không đổi chữ. K10: q3 bài 02 đã có căn cứ; bài 03, 04 chỉ thêm "so/nên" dựa trên đoạn đọc (04 q4 "more easily" khớp "helps ... melt" ở đoạn bốn). K13: bài 03 (476, 554, 601) và bài 04 (373, 433, 487, 574) đã có "so/nên".

**Chưa chắc:** (1) đếm tay K14 bài 01 = 4 nhưng `plate` máy bỏ qua; pm đã nhận. (2) VI đoạn hai bài 01 khoảng 230 ký tự, cần đo fit. (3) Bảng ảnh bài 01 thêm `vocab.core` (4:3, designer đã vẽ mới), chưa đối chiếu hết các dòng "Ghi chú cho hoạ sĩ" cũ ở đầu mục. (4) 04 "Most of the world's earthquakes" bỏ số, cần `[CẦN KIỂM]` đã có ở ghi chú đoạn năm (90%). (5) 02 đoạn hai còn 5 câu sự kiện (nhẹ, tester nêu): chưa tách, xin tester/pm xem có cần.

### content-editor F vòng 2 (08/12, nháp AI)
Nháp do AI soạn, chưa duyệt; không có shell, số đếm là đếm tay, dev/tester chạy lại `validate`, `validate --key-points`, `terms`. Không dòng `> K<số>:` nào thêm. Chỉ sửa bài 05–07 và dòng bài 6, 7 của `_topic.md`.

**Bài 05** (`05-dut-gay-va-dong-dat.md`): 05:117 câu đầu `read_p2` "Rough rocks at a fault grip each other." → "Rough rocks on both sides grip each other." (VI "…hai bên bám chặt nhau"; bỏ `fault` khỏi câu đầu; ghép ý hai giữ rough, rock, grip, each, other). Không đổi `id`, `version`. Góp ý nhẹ khác của tester không có mục riêng cho bài 05 ngoài `rubric_lead_sentence`.

**Bài 06** (`06-khoang-vat-va-tinh-the.md`)
- Khôi phục khối vocab `quartz` (cuối `## Từ vựng`, sau `geode`): `id: 56731be6-4eb8-42a1-9a5e-0a284351914b` (id cũ lấy từ mục F vòng 1), tier core, "quartz / thạch anh", ví dụ "Quartz is clear, with flat faces and a pointed top."; `term_keys` thêm `quartz` (4 từ, hết lỗi schema 06:622). `**quartz**` in đậm một lần ở `read_p2`, sau lời tả "the clear, pointed stone in this photo. It is called". K14 tay = mineral, crystal, geode, quartz = 4.
- `rubric_lead_sentence` (06:150, 159, 191, 203): p2 "You meet minerals every day." → "Some of these grains are all around you."; p3 "Why is a grain of salt a tiny cube?" → "Why does a grain of salt look like a tiny cube?"; p4 "Crystals grow as bits join on, like bricks added to a wall." → "A grain grows as bits join on, like new bricks in a wall."; p5 "Big crystals need lots of time to grow." → "Big grains need lots of time to grow." Đoạn năm đổi thứ tự: "Tiny ones had very little time." lên câu hai, câu geode ở cuối (hết "So" nối nhầm); VI đoạn năm khoảng 234 ký tự (trước 242).
- Giữ `id`, `version` mọi khối; ý chính không đổi. Ghép ý ba ↔ đoạn năm còn big, lot, time, grow (4), dev đo lại; ghép [1,3,5] kỳ vọng giữ.
- Sửa `rubric_sentence_length` 06:191 (`read_p4`, câu đầu, 13 → 11 từ): "A grain grows as bits join on, like new bricks in a wall." → "A grain grows as bits join on, like bricks in a wall." (VI giữ nguyên "Một hạt lớn lên khi thêm mẩu nhỏ gắn vào, như thêm gạch vào tường."; bỏ `new`, không đụng từ ghép grow, big, time; đoạn vẫn ≤ 260 ký tự; dev đo lại.)

**Bài 07** (`07-chu-trinh-da.md`)
- Bank q2: thẻ `q2_erosion` (07:406) → `q2_magma` (label "magma / mác-ma", feedback "Magma is melted rock, not a kind of rock."). `version` q2 giữ 2. K14 tay bài 7 = 4. Gợi ý, giải thích q2 viết lại (hint "Think about the three kinds of rock. Which one is made from bits?"; explanation_correct "…The bits came from other rock, so this is sedimentary, not igneous."; explanation_wrong có "because").
- K5: từ nối đầu đoạn: p2 "First,", p3 "Then rain and ice…", p4 "But some rock…", p5 "So what keeps rocks going round the cycle?"; trục 07:148 đổi thành "What keeps rocks changing from one kind to another?" (VI "Điều gì giữ cho đá cứ đổi từ loại này sang loại khác?"). Câu đầu p5 hết `rock cycle` (hết `rubric_lead_sentence` 07:226). K6: p5 tách hai câu "Heat inside Earth moves the plates. Sunshine drives the rain and wind."
- K7/K9: ý chính 2 (07:30) "Wearing away, settling in layers and squeezing change rocks." → "Bits of rock settle in layers and press into new rock." (VI "Mảnh đá vụn lắng thành lớp rồi bị ép thành đá mới.").
- Quiz viết lại K12/K13 (mỗi câu EN ≤ 15 từ, đếm tay): q1 hint "Think about how long rain, heat and squeezing have to work." (hết trỏ chữ "cycle"), explanation_correct "Yes. Tiny changes add up, so over millions of years one kind becomes another." (14 từ), explanation_wrong "…Rock changes little by little, so it can become a new kind." (15); q3 explanation_correct/wrong có "so" (14, 14); q4 explanation_wrong "Stripes show layers, because bits settled one load after another." (10); q5 explanation_correct "…Plates lifted the granite, so weather could wear away the rock above it." (14); q6 hint "Think about what rain does to a mountain, and what heat does deep down." (14, không nêu loại đá, hết lộ đáp án SK-047), explanation_correct "Right. Any rock can be worn away, squeezed or melted, so rocks can skip steps." (15), explanation_wrong "Not always. Heat and rain can change any rock, so it can skip steps." (14). Lời Na q6 bỏ câu "It can't skip a step." (K11; đáp án giữ `false`, không đổi `version`).
- Giữ Chơi `cycle`, câu hỏi mở, bài 07 `id`; `version` chỉ q2 (đã 2) và q4 bài 5 (đã 2).

**Ý chính ghép (dev đo lại):** bài 06 [1,3,5]; bài 07 [1,3,5] nhưng ý 2 SÁT: ý hai mới chỉ chung rock, bit với câu đầu đoạn ba (2), đoạn hai/bốn chung rock (1). Ý ba ↔ đoạn năm 4 (keep, rock, cycle, go), đoạn hai 3 (inside, Earth, rock). Nếu máy lệch, báo F (đổi ý hai thành "Rain and ice wear rock away into bits." sẽ ghép chắc, nhưng bỏ "lắng và ép").

**→ designer:** (1) bài 6 khoá `vocab.quartz` trở lại: md ghi "Dùng lại `read_p2`" (cụm thạch anh, khung 4:3; `read_p2` còn ba chỗ: đoạn hai, `q2_crystal`, từ), `id` cũ. (2) bài 7 thẻ `q2_magma` thay `q2_erosion`: dùng lại hình mác-ma có sẵn (`vocab.magma` bài 4 hoặc `arrange_magma`; tránh `arrange_magma` nếu Chơi hiện cùng lượt); cất ảnh `q2_erosion`; không ảnh mới.

**→ ios-dev:** `SK104ScientistTopic3UITests` bài 7 q2 khoá bank `q2_erosion` mất, thêm `q2_magma`; dòng `KeyPointPicturesTests` bài 06, 07 = [1,3,5] như dev ghi.

**Tự soát K5, K8, K10, K13 ba bài:** K5 đạt (05, 06: câu hỏi dẫn + đoạn cuối trả lời trục; 07: First/Then/But/So + câu hỏi dẫn đoạn một). K8 đạt (ý 07:2 không thuật ngữ; ý bài 05, 06 không đổi). K10 đạt (q2 bài 7 `magma` đã có ở đoạn hai; hint q6 chỉ dùng mưa với núi, sức nóng, có trong đoạn hai, ba, năm). K13 đạt (mọi explanation bài 7 q1–q6 có "so/because" hoặc "not always").

**Chưa chắc:** (1) ghép ý hai bài 07 sát (trên). (2) q5 bài 7 lựa chọn "Rivers carried it up there", "It grew upwards like a crystal" (K11 nhẹ của tester) CHƯA đổi vì đổi lựa chọn kéo theo `version` 2 và hai ảnh mới; xin pm quyết. (3) K10 nhẹ q4/q5 feedback dùng kiến thức bài 6: giữ. (4) Đoạn hai bài 7 thêm "First," nên EN dài thêm 7 ký tự (khoảng 197), VI đoạn hai khoảng 202, vẫn dưới 245. (5) Câu "A grain grows as bits join on" ở bài 6 gọi tinh thể là "grain" (đã nối ở đoạn ba "mineral grains… crystals"): tester xem có rõ không. (6) [CẦN KIỂM] không thêm mới.

### designer vòng 2 (08/12)
**File đã sửa:** `content/images/scientist/trai-dat-chuyen-dong/{cac-lop-cua-trai-dat, khoang-vat-va-tinh-the, chu-trinh-da}.json`; `design/illustrations/trai-dat-chuyen-dong/bai1.mjs` (thêm `plateVocab`); hình own mới `content/images/own/trai-dat-chuyen-dong/cac-lop-cua-trai-dat.vocab.plate.jpg` và `design/illustrations/trai-dat-chuyen-dong/svg/cac-lop-cua-trai-dat.vocab.plate.svg`.
- **Bài 01 `vocab.plate`:** vẽ mới giấy cắt style E, 4:3 (1024×768), hai tấm mảng cạnh nhau trên manti, cùng bộ màu `read_p5` (đồi và cây), không chữ, không mũi tên. Không mượn vì `read_p5` đã ba chỗ.
- **Bài 06 `vocab.quartz`:** khôi phục `same_as learn.read.read_p2` (đúng con trỏ ở HEAD; cụm thạch anh 4:3, `read_p2` nay ba chỗ: đoạn hai, `q2_crystal`, từ). Không cần file own.
- **Bài 07:** `q2.q2_erosion` đổi thành `q2.q2_magma` = `same_as arrange.arrange_magma` (thẻ vuông như `q2_deposition` trước đây; `images check` không báo `option_and_card`/`twice_in_run`; nếu muốn tránh trùng thẻ Chơi thì đổi sang `q3.q3_melt`). Khoá `q2_erosion` đã gỡ, grep toàn `content/` không còn ai trỏ; ảnh bờ sông chỉ ở cache, không gỡ.
- **Kiểm:** khoá md ↔ json cả 7 bài thiếu 0, thừa 0, con trỏ chết 0 (01 44 · 02 57 · 03 57 · 04 48 · 05 54 · 06 48 · 07 50). `images check` trên bản chép scratchpad: lệch khung 0 · image_small 0 · image_reused 0 (places_in_lesson 0, option_and_card 0, twice_in_run 0).
- **Cho dev:** không tải ảnh thật mới; xử lý một hình own mới bằng `node src/cli.ts images fetch ../../content/images/scientist/trai-dat-chuyen-dong/cac-lop-cua-trai-dat.json` (không cần mạng; lệnh cả chủ đề ở mục designer 08/12 vẫn dùng được).

### dev đo lại sau vòng 2 (08/12)
(dev 08/12, sau content-editor E, F vòng 2 và designer vòng 2; chưa TTS, chưa build, chưa xcodebuild, chưa `images fetch`; swap đầu lượt 15,0 / 16 GB. Chỉ chạm `content/` bằng `ids`. Bản lưu số đo ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk136-137/after2/`: `validate-all.txt`, `validate-<chủ đề>.txt`, `terms-<chủ đề>.txt`, `terms-group-scientist.txt`, `kp-<chủ đề>.txt`.)

**Kết luận: `validate` hết lỗi chặn.** Chủ đề `--min-app-version 0.4.0 --key-points`: **0 lỗi**, 24 cảnh báo (pha A dự báo 33 gồm 1 vocab giả; HEAD 73). Toàn kho: **0 lỗi · 1238 cảnh báo** (HEAD 0 · 1305), miễn bằng `>` **14 chỗ** (rubric_lead_sentence 13, rubric_number_density 1; HEAD và pha A 11).

**`ids`:** đã chạy, 1 id mới đúng 1 khối trống: vocab `plate` bài 01 (`01-cac-lop-cua-trai-dat.md:635`, `5cb1b924-7510-44f7-b3e9-3643cdf94caa`). `git diff` dòng `-id:` của chủ đề: **10** (so pha A 11): molten, flow, dense, convection (01), evidence, drift (02), boundary (04), aftershock (05), particle (06), deposition (07); `quartz` (`56731be6-4eb8-42a1-9a5e-0a284351914b`, `06:661`) khôi phục nên hết dòng `-` và hết `+`. 7 dòng `+id:` có giá trị (crust, mantle, core, layer, continent, fossil, magma) như pha A, cộng `plate`. Không dòng lệch ngoài danh sách của E, F.

**Cảnh báo theo mã (HEAD → pha A bản vá → nay):**
| mã | HEAD | pha A | nay |
| --- | --- | --- | --- |
| `rubric_axis_question` | 7 | 0 | 0 |
| `rubric_key_point_name` (K8) | 0 | 0 | 0 |
| `rubric_lead_sentence` | 17 | 7 | **0** (không thêm `> K1:`: E, F sửa chữ) |
| `rubric_number_density` | 1 | 0 | 0 |
| `rubric_sentence_length` | 19 | 0 | **1** (mới): `06-khoang-vat-va-tinh-the.md:191` read_p4 "A grain grows as bits join on, like new bricks in a wall." 13 từ (soạn ≤ 12, trần 15), chưa có dòng `>`; → content-editor F: bỏ 1 từ (vd bỏ "new") hoặc `> K6:` |
| `rubric_term_ceiling` | 4 | 0 | 0 |
| `read_paragraph_chars`, `age_words_en`, `hint_too_long`, `hint_reveals_answer`, `hint_names_position`, `key_point_picture`, `image_reuse_target_missing`, `alt_words_en` | 3, 0, 0, 0, 0, 0, 0, 0 | 0, 0, 0, 0, 0, 0, 0, 1 | **0** (hết `alt_words_en` 01:564 nhờ E đổi alt) |
| `arrange_label_long` | 13 | 15 | 15 (nợ pha A: `01:238`, `01:247` mới so HEAD; chưa ai sửa) |
| `md_needs_check`, `play_message_long` | 8, 1 | 8, 1 | 8, 1 |
Dòng miễn `> K1:` mới có hiệu lực trong chủ đề này: **0**.

**K14 máy (`terms`, trần 4) HEAD → pha A → nay:** 01: 5 → 3 → **3** (mantle, core, crust; `plate` máy bỏ qua như dự báo, `layers` đã gặp) · 02: 2 → 4 → **4** (continents, fossils, supercontinent, mid-ocean ridge) · 03: 4 → 4 → **4** (collide, folds, uplift, mountain ranges) · 04: 4 → 4 → **4** (ring of fire, magma, subduction, trench) · 05: 5 → 4 → **4** (fault, friction, epicentre, seismic waves) · 06: 5 → 3 → **4** (mineral, crystals, quartz, geode; `quartz` khôi phục tăng 3 → 4) · 07: 5 → 4 → **4** (rock cycle, sedimentary rock, igneous rock, metamorphic rock). Không bài nào > 4: `terms` chủ đề "0 bài vượt trần".
Cả nhóm Scientist (67 bài) so file HEAD: bài vượt trần **19 → 15**; **một bài ngoài lô đổi** y như pha A: `lich-su-trai-dat-va-su-song/04-nhung-lan-tuyet-chung-lon.md` 3 → 4 (eruptions, trần 4, chưa vượt; pm quyết giữ hay thả). Không bài nào khác ngoài lô đổi.

### content-editor E vòng 3 (08/12, nháp AI)
Nháp do AI soạn, chưa duyệt. Dev pha B1 báo máy đọc "trườn" thành "trường". Đổi mọi chữ VI trẻ nghe/đọc "trườn" sang "bò" (cùng nghĩa với EN "creeps", dễ đọc đúng, không gợi "chảy" nên không củng cố misconception manti là biển lỏng). Chỉ VI; không đổi EN, `id`, `version`; ghép ý chính dùng EN nên không đổi; mỗi đoạn VI ngắn đi hoặc bằng nhau (đoạn ba bài 1: "trườn" → "bò chậm", thêm 2 ký tự, vẫn xa trần 260).
- `01-cac-lop-cua-trai-dat.md:30` ý chính 2: "Đá rắn nóng trườn chậm, như…" → "Đá rắn nóng bò chậm, như…"
- `01:138` image.alt.vi: "cong nhẹ và trườn dần" → "cong nhẹ và bò dần"
- `01:150` đoạn ba: "vẫn trườn chậm xuống dốc" → "vẫn bò chậm xuống dốc"; "cũng trườn như vậy" → "cũng bò chậm như vậy"
- `01:168` đoạn năm: "Khi lớp manti trườn đi" → "Khi lớp manti bò đi"
- `01:244` feedback thẻ: "nó trườn chầm chậm" → "nó bò chầm chậm"
- `01:544` explanation_correct: "nó chỉ trườn đi" → "nó chỉ bò đi"
- `01:548` feedback_true: "Nó chỉ trườn đi." → "Nó chỉ bò đi."
- `01:571` sample.vi: "có thể trườn chậm" → "có thể bò chậm"
- `01:576` text.vi (open_flow): "Đá rắn nóng trườn chậm" → "Đá rắn nóng bò chậm"
- `02-cac-mang-troi-cham.md:54` hint.vi: "lớp trườn chậm" → "lớp bò chậm"
- `02:56` explanation_correct.vi: "nó trườn đi" → "nó bò đi"
- `02:58` explanation_wrong.vi: "nó trườn đi" → "nó bò đi"
- `02:64` label.vi: "Đá manti trườn chậm" → "Đá manti bò chậm"
- `_topic.md:40` correction.vi: "nó trườn rất chậm" → "nó bò rất chậm"
Cố ý giữ "trườn" ở dòng ghi chú soạn và `image.brief` cho hoạ sĩ (không đọc, không TTS): `01:24, 91, 95, 136, 173, 240`, `04:288`. `05:154` chỉ là "trường hợp", đúng chữ, không đổi. Grep lại `content/scientist/trai-dat-chuyen-dong/` các trường VI: còn 0 "trườn". Dev cần chạy lại TTS cho các dòng trên (đổi chữ nên đổi seed/hash).

**Ghép ý chính (`validate --key-points`; `*` = sát: điểm thắng ≤ 2 hoặc ô khác bằng điểm; "đổi" = so pha A; "test" = `KeyPointPicturesTests`, `QuizWaveOneTests.swift` 789–795):**
| Bài | ý 1 → ô (điểm) | ý 2 | ý 3 | test | đổi so pha A |
| --- | --- | --- | --- | --- | --- |
| 01 | 1 (4) | 3 (3) | 4 (3) | [1,3,4] khớp | không |
| 02 | 1 (4) | 2 (3) | 4 (3) | [1,2,4] khớp | không |
| 03 | 2 (3) | 3 (3) | 5 (6) | [2,3,5] khớp | không |
| 04 | 2 (2)* hoà ô 5 | 3 (3)* hoà ô 5 | 4 (5) | [2,3,4] khớp | không |
| 05 | 1 (2)* | 2 (3)* | 4 (3)* | [1,2,4] khớp | không |
| 06 | 1 (2)* | 3 (3)* | **5 (4)** | [1,3,4] **LỆCH** → [1,3,5] | điểm đổi (ý 3 ô 5 từ 5 → 4, ô 4 từ 2 → 1; ý 1, 2 ô khác tăng), ô giữ |
| 07 | 1 (2)* | **3 (2)*** | **5 (4)** | [1,2,4] **LỆCH** → [1,3,5] | ý 2 điểm 3 → 2 (sát, ô 3 vẫn thắng; ô khác 1); ô giữ |
→ **ios-dev:** `trai-dat-chuyen-dong/khoang-vat-va-tinh-the` → [1, 3, 5] và `trai-dat-chuyen-dong/chu-trinh-da` → [1, 3, 5] (hai dòng như pha A, vẫn chưa sửa); `SK104ScientistTopic3UITests` bài 7 q2 `q2_erosion` → `q2_magma` (F, designer). → **F:** bài 07 ý 2 sát; nếu muốn chắc đổi thành "Rain and ice wear rock away into bits." như F đã ghi.

**Ước lượng clip mới (chuỗi Spoken duy nhất, bản mới so với HEAD cùng chủ đề; cận trên, bài lưu kho loại; `import` bản hiện tại vào scratchpad, không `tts`):** EN ≈ **189** (tổng 834) · VI ≈ **189** (tổng 833); theo cache `content/.audio/index.json` chưa có: **183 EN / 184 VI**. Pha A 170 / 169 (tăng ~19: E, F viết lại explanation, hint, câu đầu đoạn). Ba chủ đề SK-136 + SK-137 cộng: EN ≈ **363** / VI ≈ **355** (HEAD), cache 366 / 359.

**Việc còn lại cho chủ đề này:** (1) F xử `06:191`; (2) ios-dev hai dòng test ghép ý; (3) nợ `arrange_label_long` 15 dòng (không chặn). `images fetch` bài 01 (hình `vocab.plate` mới) chạy ở pha B, chưa chạy.

### tester kiểm vòng 2 rubric (08/12)
**ĐẠT RUBRIC** (trước TTS). Chỉ đọc + `validate --min-app-version 0.4.0 --key-points` + `terms`; không sửa `content/`, không `tts`/`build`/xcodebuild/simulator. Số máy chạy lại trên cây thật, khớp dev "đo lại sau vòng 2".

**Máy.** `validate` Scientist #3: **0 lỗi, 24 cảnh báo**; 0 `key_point_picture`, 0 `age_words_en`, 0 `hint_too_long`, 0 `rubric_sentence_length` (F đã sửa `06:191`), 0 `rubric_lead_sentence`, 0 mọi `rubric_*` khác kể cả `rubric_term_ceiling`. Còn lại: `arrange_label_long` 15, `md_needs_check`, `play_message_long` 1 (nợ cũ, không chặn). `terms`: bài 01..07 = 3·4·4·4·4·4·4, 0 bài vượt trần 4 (khớp dev).

**Lượt trước đã hết.**
- 01: `plate` có khối vocab (`01:634`), K14 tay = crust, mantle, core, plate = 4 (`layer` đã gặp ở Scientist #1, ghi ở dòng tự chấm); `md_ref_unknown` hết; VI q5_faster hết "đối lưu" (còn chữ đó chỉ ở ghi chú nội bộ `01:163`, `554`); đoạn hai tách "It is made of **layers**.", hết `rubric_lead_sentence`.
- 02: `plates` không còn in đậm; K10 q3 có căn cứ ở Đọc (`02:141` "Their rock layers match, too."); "Scientists measure this" đã bỏ.
- 07: `q2_magma` thay `erosion`; K5 mạch kể First/Then/But/So, trục `07:149` "What keeps rocks changing…", câu đầu đoạn năm hỏi lại đúng trục và đoạn trả lời; K12/K13 Quiz viết lại (q1, q3, q4, q5, q6 có so/because); gợi ý q6 `07:614` "what rain does to a mountain, and what heat does deep down" không nêu loại đá, không lộ đáp án; K6 đoạn năm tách hai câu; ý chính 2 một quá trình (K7/K9); lời Na bỏ "can't skip a step".
- 03, 04: explanation K13 có so/nên; 04 bỏ số "nine in ten" (K16).

**K5 cả 16 bài đạt:** 16/16 trục dạng câu hỏi EN + VI, ≥ 1 câu hỏi dẫn trong ô/đoạn, đoạn/ô cuối trả lời trục (đã đọc 01, 06, 07 lại sau sửa; 02–05 giữ từ lượt trước). **K10** các bài đổi Quiz (03, 04, 07) đạt: q2 bài 07 `magma` có ở đoạn hai; hint q6 chỉ dùng mưa/núi/sức nóng đã có ở đoạn hai, ba, năm.

**`> K<số>:`:** trong 7 bài Scientist **không** dòng nào xin miễn (chỉ có dòng tự chấm `> K1–K16`, không có hiệu lực miễn; `rubric_lead_sentence` = 0 nhờ sửa chữ).

**id/version (`git diff -U0`):** khớp danh sách E/F/dev. `-id:` 10 = molten, flow, dense, convection (01), evidence, drift (02), boundary (04), aftershock (05), particle (06), deposition (07); `quartz` khôi phục (không dòng diff); `+id:` 8 = crust, mantle, core, layer (01), continent, fossil (02), magma (04), `plate` (01, `5cb1b924…`). `version` tăng 7 chỗ đúng câu đổi đáp án/lựa chọn: 01 w2 và q2, 02 q2, 03 w2, 04 q3, 05 q4, 07 q2; không chỗ nào khác (06, `_topic.md` không đổi).

**Góp ý nhẹ còn lại (không chặn TTS).**
- Nợ K11 `07` q5 (hai lựa chọn "Rivers carried it up there", "It grew upwards like a crystal"): pm đã ghi nợ, đổi thì tăng `version` + ảnh mới.
- `06:191`: "grain" gọi tinh thể (đã nối ở đoạn ba); ổn, chỉ cần nghe thử TTS.
- Ghép ý chính `07` ý 2 sát (điểm 2, ô khác 1) và `05` sát; ios-dev cập nhật `KeyPointPicturesTests` bài 06, 07 = [1,3,5] và `SK104ScientistTopic3UITests` bài 7 q2 `q2_magma` (việc đã giao, chưa làm).
- `K10` q4/q5 bài 07 dùng kiến thức bài 6 (cùng chủ đề), giữ.
- Ghi chú dọn `01:665`, `682`–`683` (bảng `convection`, danh sách từ cũ) đã được E dọn; không thấy còn trong chữ trẻ đọc.

### ios-dev chuẩn bị (08/12, chưa biên dịch)
(ios-dev 08/12, chung SK-136 + SK-137.) Chỉ sửa code test; **chưa biên dịch, chưa `xcodebuild`, chưa simulator** (dev đang chạy `tts`, máy thiếu swap). Gói mới chưa build: mọi số dưới đây đọc từ md của cây làm việc, lượt sau đối chiếu với gói. Không đụng 4 file chờ Duy (`PlayDragParts.swift`, `OneBasketSortStep.swift`, `SortStep.swift`, `BasketFlightTests.swift`), không sửa `content/`, `tools/`. Chưa commit.

**File đổi (5)**
- `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift` (`KeyPointPicturesTests`)
- `apps/ios/ScienceKidsUITests/SK104ScientistTopic3UITests.swift` (SK-136: 2 test mới, 1 test thêm kiểm Tổng kết)
- `apps/ios/ScienceKidsUITests/SK102ScientistTopic1UITests.swift` (`PackPlay`: `scientistToReward(…, checkRecap:)`, helper mới `recapToRewardCheckingPack`)
- `apps/ios/ScienceKidsUITests/SK117DiscovererPlayUITests.swift` (SK-137: 2 test mới; `playToRewardCheckingRecap` gọi helper chung, ý kiểm và tên ảnh giữ nguyên)
- `apps/ios/ScienceKidsUITests/SK116ArrangeLabelsUITests.swift` (lọc quét theo chủ đề bằng env `SK116_TOPICS`, mặc định quét như cũ)

**1. `KeyPointPicturesTests`.** 13 dòng ba chủ đề dời xuống khối chú thích SK-136 / SK-137 cuối bảng (chỗ cũ để dòng trỏ, như lô 2); bỏ chú thích cũ "Weak but not wrong" của `giac-quan-cua-con-vat`. Đổi đúng 3 dòng theo bảng dev "đo lại sau vòng 2": `trai-dat-chuyen-dong/khoang-vat-va-tinh-the` [1, 3, 4] → **[1, 3, 5]**, `trai-dat-chuyen-dong/chu-trinh-da` [1, 2, 4] → **[1, 3, 5]**, `nao-bo-va-giac-quan/giac-quan-cua-con-vat` [1, 4, 3] → **[2, 3, 4]**; 10 dòng giữ số (Scientist #3 01–05; nao 01, 02; thoi 01, 02, 03); nao 03, thoi 04, thoi 05 giữ 1, 2, 3 (không vào bảng). Bảng vẫn 177 dòng, không khoá trùng (luật `moved == table.count` giữ). Kiểm chéo: chép `KeyPointPictures.match` (tách từ, cắt đuôi, xếp cặp) sang Python, chạy trên md 16 bài (`/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/ios136/kp.py`): **điểm từng ô và kết quả khớp bảng dev 16/16**. Chú thích ghi từ chung của các dòng đổi và các ô yếu (hai từ chung hoặc hoà điểm): `vanh-dai-lua` ý 1, 2 hoà đoạn 5; `dut-gay` 1; `khoang-vat` 1; `chu-trinh-da` 1, 2 {bit, rock}; `nao-dieu-khien` 1, 3; `giac-quan-cua-con-vat` 3 {feel, warmth}.

**2. Test ghi cứng chữ/khoá** (grep `apps/ios` theo 16 slug bài, khoá `new-moving-earth`, `new-brain`, `new-weather`, và khoá/chữ cũ: `q3_crater`, `q2_deposition`, `q2_eruption`, `q2_melting`, `q2_erosion`, `q2_evidence`, `q2_drift`, `boundary`, `backbone`, `sniff`, `spin`, `calm`, `slope`, `aftershock`, `particle`, `quartz`, `molten`, `convection`, `w2_waves/dig/drill/space`, "In your head", "blue lines"): **0 chỗ ghi cứng chữ hay khoá của bài trong test**; ngoài `KeyPointPicturesTests` không test nào phải sửa.
- *Scientist #3:* `SK104ScientistTopic3UITests` **đọc gói** (mọi khoá, đáp án, thẻ lấy từ `Pack`: bài 1 w2 `true_false` mới, q2 `q2_plate`; bài 2 q2 `q2_supercontinent`; bài 4 q3 `q3_hill`; bài 5 q4; bài 7 q2 `q2_sedimentary/igneous/metamorphic/magma` đều không ghi trong test); chỉ thêm test (mục 3, 4). `ContentPackTests:109` đọc gói, vẫn 7 bài: không đổi. `SyllabusTests:72` (khoá syllabus), `OnboardingTests:215` (fixture): không đổi.
- *Não bộ:* `SK071PackPlayThroughUITests.testDiscovererRealBasketsToReward` (`nao-bo/01` giỏ tới Thưởng, XP theo `rules`) đọc gói; md mới vẫn `sort_into_groups`: không đổi. `SK047FlowUITests:357` `testOneLessonOfEveryOtherDiscovererTopic` (nao 01, thoi 01) chỉ cần nút gợi ý q1, không so chữ gợi ý; md mới nao 01 q1 có gợi ý "Remember where you touched in the lesson.", thoi 01 q1 "Look for something the wind is pushing.": không đổi. `SK047FlowUITests:469` `testSK062RunThrough` đọc gói, bỏ qua khi không có `SK_SHOT_DIR`. `SK079DiscovererSortUITests`, `DiscovererSortTests` (cùng `SK078BasketCarryOverUITests`, `SK112PlayIPadUITests` phần giỏ) dùng **fixture** `apps/ios/TestContent/discoverer/fixture-discoverer-sort` (chữ nao 01 chép ngày 29/11), không đọc gói: không đổi. `SK117` lô 5 (`new-brain` bài 2, `new-weather` bài 4, mở Chơi) đọc gói; md mới vẫn `row` cả hai. `SK124DownloadUITests` dùng `new-brain` làm chủ đề không đóng sẵn, không đọc chữ: không đổi.
- *Thời tiết:* `SK047ShotsUITests.testWeather02` trỏ `do-thoi-tiet` (lưu kho) nên tự bỏ qua; còn lại như trên.
- `RecapTests`: không dòng nào chạm ba chủ đề. `BundledContentTests`: bundle 4 chủ đề, không có ba chủ đề này.
- **Nợ cũ, ngoài lô (→ pm/tester):** `OnboardingUITests.testEveryGroupAndAnUnwrittenTopic` (`:264`, `:276`) đòi một chủ đề Discoverer chưa soạn và `new-moving-earth` chưa soạn; nay cả 33 chủ đề syllabus đều có `lesson_id` nên, theo đọc code (chưa chạy), test này đỏ từ trước lô (không do SK-136/137). Không sửa, không đưa vào lượt test; cần ticket riêng (chọn cách kiểm "Sắp có" khác).

**3. Test chơi trọn (Khởi động → Thưởng, Tổng kết so với gói).** Helper chung `PackPlay.recapToRewardCheckingPack` (chuyển từ `SK117.playToRewardCheckingRecap` của SK-134, cùng ý kiểm): trang 1 mỗi ý chính một thẻ, chữ = ý chính EN của gói, không thừa thẻ; trang 2 đúng tập từ `word_list` của gói (từ đã bỏ không được hiện), mục tiêu; rồi Thưởng. `PackPlay.scientistToReward` thêm `checkRecap:` (mặc định `false`, các test cũ không đổi).
- *Scientist #3:* `SK104.testLesson7CapstoneCycleToReward` nay `checkRecap: true` (bài dựng lại; ảnh đổi tiền tố `sk136-l7-*`); **mới** `SK104.testLesson1ToReward` (w2 `true_false`, 5 từ crust, mantle, core, plate, layer; 4 từ cũ phải không còn; Chơi `axis`). Bài 5 (`rubber_band`, `row`) chơi trọn bằng test cũ.
- *Não bộ:* **mới** `SK117.testBrainLesson2RowToReward` (bài 2, Chơi `row`, không qua code giỏ).
- *Thời tiết:* **mới** `SK117.testWeatherLesson3BasketsToReward` (bài 3 dựng lại, 2 giỏ, kéo thẻ bằng `PlayDrag.sortAll`, tức chạy qua phần bay thẻ vào giỏ Duy đang sửa dở: đỏ ở bước giỏ thì xem phần đó trước khi quy cho nội dung).

**4. Đo fit Scientist #3.** **Mới** `SK104.testEveryParagraphWithVIFits` gọi `PackPlay.expectEveryParagraphFits` (35 đoạn, bật VI; mỗi đoạn một dòng `SK102 fit …`, tóm tắt `sk136-fit-summary`; đỏ nếu đoạn nào phải cuộn). Ký tự đo trên md (bỏ dấu `**`): dài nhất bài 02 đoạn 5 EN 240 / VI 250, bài 01 đoạn 5 211 / 247, bài 04 đoạn 4 244 / 222, bài 04 đoạn 1 217 / 242, bài 03 đoạn 3 241 / 222. Mốc lô 2: 247 / 256 tràn 8 pt, 246–254 khác vừa (gap 30 pt); bài 02 đoạn 5 là đoạn cần xem đầu tiên.

**5. Quét nhãn Chơi của lô.** `SK116ArrangeLabelsUITests` thêm env `SK116_TOPICS` (không đặt thì quét cả nhóm như cũ). Lô này: `TEST_RUNNER_SK116_TOPICS=new-moving-earth,new-brain,new-weather` với `testEveryScientistBoard` (7 bảng) và `testEveryDiscovererBoard` (2 bảng `row`: nao 02, thoi 04), để đo hai `arrange_label_long` mới của bài 01 (`01:238` `arrange_flowing` VI 22, `01:247` `arrange_outer` EN 26): tiêu chí `fit85=whole`, `word85=fits` như SK-116. Đỏ ở đây là việc của content-editor (rút nhãn).

**Lượt sau (khi `tts` xong, gói đã `build`):**
1. `sysctl vm.swapusage` trước; không chạy cùng `content-cli build/tts`.
2. `keyPointPictures` của `reference-engine.mjs` trên mọi bài đang hiện của gói phẳng mới, so bảng Swift: mong **0 dòng khác** (177 dòng). Lệch thì sửa bảng theo gói, ghi lý do.
3. Đối chiếu gói với điều test giả định: `Pack.lessons(ofTopic:)` trả `new-brain` bài 2 = `day-than-kinh-truyen-tin` (`row`), `new-weather` bài 3 = `mua-mua-bao` (giỏ), Scientist #3 bài 1 có w2 `true_false` và `word_list` 5 từ, bài 7 `word_list` 4 từ; nao 01 vẫn giỏ, q1 nao 01 và thoi 01 có gợi ý.
4. `xcodebuild build-for-testing` (như lô 2, `-derivedDataPath build/DerivedData`, iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`), dán kết quả; rồi đưa lệnh `test-without-building` cho tester: unit `KeyPointPicturesTests`, `RecapTests`, `PlayPackTests`, `WordFitLayoutTests`, `PackVoiceTests`, `ArrangeFitTests`, `ArrangePackTests`, `ContentPackTests`, `LessonCoversTests`, `BundledContentTests`; UI `SK104ScientistTopic3UITests` (cả lớp: bản đồ, bài 5, 7, 1, fit), `SK117…/testBrainLesson2RowToReward`, `…/testWeatherLesson3BasketsToReward`, `…/testEveryBatch5LessonOpensItsPlay`, `SK047FlowUITests/testOneLessonOfEveryOtherDiscovererTopic`, `SK071PackPlayThroughUITests/testDiscovererRealBasketsToReward`, `SK116ArrangeLabelsUITests/testEveryScientistBoard` + `testEveryDiscovererBoard` (với `TEST_RUNNER_SK116_TOPICS` ở trên). Ước tính ≈ 40 phút.

**Chưa chắc.** (1) Cả 5 file mới chỉ soát bằng mắt, chưa biên dịch lần nào; lỗi biên dịch (nếu có) sửa ở lượt sau trước khi giao tester. (2) Kiểm Tổng kết trên bài Scientist là lần đầu (lô 2 chỉ chạy trên Discoverer): cùng view trang 1, 2 (`RecapStep` không Explorer), lưới từ không lười, nên 5 từ của bài 01 (xuống hai hàng) vẫn đọc được; đỏ ở phép so tập từ thì báo. (3) Bảng ghép ý chính dựa trên md lúc 08/12 chiều; content-editor sửa câu đầu đoạn hay ô Học sau giờ này thì phải đo lại.

### dev pha B1 (08/12; TTS; swap đầu lượt 15,4 / 16 GB, free 1,0 GB, cuối lượt 13,4 / 14,3 GB, free 0,9 GB; EN rồi VI, tuần tự, cùng lượt với SK-137)
- **Kiểm đầu lượt:** `ids` 0 id mới. `validate` toàn kho **0 lỗi** (1237 cảnh báo; số đo sau vòng 2 là 1238, ít hơn 1, vô hại). `validate trai-dat-chuyen-dong --min-app-version 0.4.0 --key-points`: **`key_point_picture` = 0**.
- **`import`** ghi đúng `content/.build/json/scientist/trai-dat-chuyen-dong/` (không lồng; 7 bài + topic). `tts` trỏ đúng input này, `--no-review`, cache dùng lại.
- **EN:** 834 clip khác nhau, **181 clip mới**, dùng lại 653; 5 phút 16 s.
- **VI:** 833 clip khác nhau, **182 clip mới**, dùng lại 651; 86 phút 5 s (tự kiểm 79 phút 38 s). Tự kiểm 830 clip: đánh dấu lần đầu 146, đổi seed 46, **còn cờ 106 trong cả chủ đề; trong 182 clip mới: 27 còn cờ (27 `asr`, trong đó 1 có thêm `long_pause`)**. Báo cáo: `content/.audio/report-trai-dat-chuyen-dong-01_02_03_04_05_06_07-vi.json` (EN: `…-01_02_03_04_05_06_07.json`).
- **Đáng nghe nhất (máy nghe khác chữ):** (1) "Trước hết, sâu trong lòng Trái Đất, đá nóng có thể chảy thành mác-ma…" (nghe "magma", "magma ngụy" thay "mác-ma nguội"); (2) "Một hạt lớn lên khi thêm mẩu nhỏ gắn vào… Mác-ma nguội…" (bài 06; "mẩu" nghe "mẫu", "mác" nghe "mát"); (3) "Các mảng chìm bao quanh Thái Bình Dương…" (nghe "mãng", "Ha-oai" nghe "hawaii"); (4) "Khi mảng chìm xuống, nó mang theo nước biển…" (nghe "mãn chìm"); (5) "Đánh dấu mọi núi lửa đang hoạt động lên quả địa cầu…" (đoạn Vành đai lửa, `asr` + `long_pause`); (6) "Mưa, băng và gió từ từ bào mòn núi…" (Hi-ma-lay-a, Áp-pa-lát nghe thành chữ Latin); (7) "Một dòng sông băng trên núi là chất rắn… trườn chậm" (3 clip có "trườn" nghe "trường"); (8) "Trong nồi đang đun, nước canh nóng nổi lên…" (nghe "tự nhân", "dân"); (9) "Dưới Đại Tây Dương, một dãy núi dài…" ("dâng" nghe "dân", "manh" nghe "mành"); (10) "Đúng rồi. Núi B già hơn…" (nghe "bê").
- **Đề xuất → content-editor (không bắt buộc):** `trườn` lặp ở 3 đoạn và máy nghe "trường" ở cả hai seed; nếu bớt được thì đổi "trườn chậm" thành "bò chậm"/"chảy chậm" ở bài 01, hoặc để như vậy và nghe tay (tên riêng nước ngoài đã có phiên âm gạch nối nên chỉ là cách máy viết lại, không phải lỗi đọc). Các cờ còn lại là cặp dấu thanh (mảng/mãng, nguội/ngụy) hay phiên âm kiểu máy, đổi chữ không đỡ.
- **File git theo dõi bị TTS đổi (chung SK-137):** `tools/content-cli/tts-vi/variants.json` (thêm 2239 dòng). `content/.audio`, `content/.build` ngoài git. Chưa `build`, `check-pack`, `images fetch`; không commit, không R2.

### dev pha B2 (08/12; TTS bù, images, build, check-pack; swap đầu lượt 12,5 / 14,0 GB, free 1,50 GB, cuối lượt 12,6 / 13,0 GB, free 0,44 GB; tuần tự, chung SK-137)
- **Kiểm:** `ids` 0 id mới (273 file). `validate` toàn kho **0 lỗi** (1237 cảnh báo). `--min-app-version 0.4.0 --key-points` ba chủ đề (`trai-dat-chuyen-dong`, `nao-bo-va-giac-quan`, `thoi-tiet-va-thien-tai`): exit 0 cả ba, **`key_point_picture` 0**. Bảng ghép Scientist #3 **không đổi** so với bảng vòng 3 của content-editor E ([1,3,4], [1,2,4], [2,3,5], [2,3,4], [1,2,4], [1,3,5], [1,3,5]; điểm khớp từng ô).
- **TTS bù (sau E vòng 3, "trườn" → "bò"):** `import` lại `trai-dat-chuyen-dong` (7 bài + topic) → `tts` EN `--no-review`: 834 khác nhau, **0 clip mới**, dùng lại 834. VI `--no-review`: 833 khác nhau, **12 clip mới**, dùng lại 821; 8 phút 18 s; tự kiểm 830, **còn cờ 105 trong cả chủ đề** (106 → 105). **Cờ ASR trong 12 clip mới: 2** (cả hai `asr`, lành: đoạn ba bài 01 "Một dòng sông băng… bò chậm như vậy" và đoạn năm bài 01/02 "Đá manti nóng tới mức có thể bò chậm… chìm xuống"; máy nghe khác ở vài âm, đọc đúng; ba câu "bò" còn lại sạch). Báo cáo: `content/.audio/report-trai-dat-chuyen-dong-01_02_03_04_05_06_07-vi.json` (EN không hậu tố).
- **Cả lượt (B1 + B2), clip mới:** Scientist #3 EN **181**, VI **194** (182 + 12); cờ ASR trong clip mới cả lượt **≤ 29** (27 ở B1 + 2 ở B2; vài clip B1 có "trườn" đã bị thay nên số thật còn thấp hơn một chút). Não bộ EN 81 / VI 76, cờ trong clip mới 10. Thời tiết EN 92 / VI 90, cờ 6 (xem SK-137). Cộng ba chủ đề: EN 354, VI 360.
- **Sự cố đã xử:** B1 chạy VI từ JSON `import` (không phải từ đầu ra EN) nên đầu ra `content/.build/tts/discoverer/nao-bo-va-giac-quan` và `…/thoi-tiet-va-thien-tai` mất `audio.en` (build báo 1542 lỗi "thiếu audio.en", chưa ghi gì). Sửa bằng `import` lại, `tts` EN (0 clip mới, dùng lại hết) rồi `tts` VI trên chính đầu ra EN (0 clip mới; cờ giữ 32 và 46 như B1). Lần sau: VI phải chạy trên đầu ra của EN. Không đổi gì ở Scientist #3.
- **Ảnh:** `images fetch` 9 file chọn ảnh (cả thư mục `scientist/trai-dat-chuyen-dong`, `giac-quan-gui-tin-ve-nao.json`, `nang-mua-gio-may.json`): 69 ảnh khác nhau, **1 tải mới** (`chu-trinh-da` `q2_metamorphic`, Commons CC BY 2.0, 1024×1024), **6 hình tự vẽ xử lý mới** (`vocab.core`, `vocab.plate` bài 01; `vocab.fossil` bài 02; `q3_hill`, `vocab.magma` bài 04; `q2_veins` Não bộ bài 03), 0 lỗi. `images check` ba chủ đề: **lệch khung 0, image_small 6, image_reused 22** (places_in_lesson 9, option_and_card 4, twice_in_run 9); **Scientist #3: 0 dòng cả hai mã**; 6 image_small và 16 image_reused ở Não bộ, 6 image_reused ở Thời tiết (cảnh báo, không chặn; Não bộ bài 03 còn 4 dòng `image_reused`, → designer nếu muốn dọn). Fetch còn nhắc 1 ảnh Commons có bản lớn hơn dùng `--larger` (chưa chạy, không chặn).
- **Build:** bash, `--min-app-version 0.4.0 --require-lang en,vi`, 273 file JSON đầu ra `tts`. Phẳng `--out content/.build/pack` **exit 0**; `--split --out content/.build/pack-split` **exit 0**; `publish --dry-run --out-dir content/.build/r2-dryrun --pack content/.build/pack-split` **exit 0** (55011 file, 480,6 MB, không mạng, 0 upload). `check-pack.sh` phẳng với `CHECK_PACK_IMAGE_COUNT=5655` **exit 0**; `check-pack.sh content/.build/pack-split/remote` **exit 0**; `check-bundle.sh content/.build/pack-split` **exit 0** (6561 file, 86 456 KB, sha256 đủ, bundle và remote giống từng byte, 0 chủ đề tải về lọt vào).
- **`content_version`:** phẳng `38b2872f7752` → **`f4a748d74ea9`**; tách (bundle và remote giống nhau) `005edad8ddf5` → **`a3ae0e1fc31b`**. `version` chủ đề: `trai-dat-chuyen-dong` `6eb59dc80288` → **`ea386414e564`**; `nao-bo-va-giac-quan` `0dfedbf7fb29` → **`272668c42d5d`**; `thoi-tiet-va-thien-tai` `8d297cc2126d` → **`b46eba3e64e4`**. 34 chủ đề, 239 bài. Asset 55018 → **54942** (audio en 24433, vi 24854, image 5655); ảnh WebP 5658 → **5655** (đặt vào `CHECK_PACK_IMAGE_COUNT`). 4 chủ đề đóng sẵn (`goi-ten-va-nhom-dong-vat`, `be-mat-trai-dat`, `khung-long`, `he-mat-troi-va-trong-luc`): `version` **không đổi** (`e83cbe781a80`, `66d2c8c5b181`, `393f11cbc343`, `9716dcd053fc`), chỉ `content_version` của gói đổi.
- **Cho ios-dev:** bundle `content/.build/pack-split/bundle` (`content_version` `a3ae0e1fc31b`; 6561 file, 75 567 619 byte); gói phẳng `content/.build/pack` (`f4a748d74ea9`). Bundle ba chủ đề này không có trong 4 chủ đề đóng sẵn, nên `BundledContentTests` không đổi theo chữ mới; test đọc gói phẳng/`remote` thì dùng số mới. Không đổi cấu trúc gói, key hay chữ ký nào. Không commit, không upload R2.
- **File git theo dõi do B2 đổi:** chỉ `tools/content-cli/tts-vi/variants.json` (12 clip VI mới). `content/.build`, `content/.audio`, `content/.images` ngoài git.

### ios-dev 08/12 (đối chiếu gói, build)
(ios-dev 08/12, chung SK-137; gói phẳng `f4a748d74ea9`, tách `a3ae0e1fc31b`.) **Swap đầu lượt: total 13 312 M, used 12 982 M, free 330 M (< 0,5 GB)** → theo luật lượt này **không biên dịch, không `xcodebuild`, không simulator**; chỉ đọc gói bằng `node`. Đo lại cuối lượt: total 14 336 M, used 13 559 M, free 777 M (free lên vì macOS thêm swapfile, used vẫn tăng; không tính là đủ chỗ). Không đụng 4 file chờ Duy, `content/`, `tools/`. Chưa commit.

**1. `KeyPointPicturesTests` so với gói: 0 dòng khác.** `keyPointPictures` của `reference-engine.mjs` chạy trên mọi bài đang hiện của gói phẳng (34 chủ đề, 228 bài; 11 bài `archived`/`sensitive` bỏ ra như `ContentPack`), so thẳng với `static let table` trong `QuizWaveOneTests.swift` (script `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/ios136b/kpcmp.mjs`): engine 177 dòng, Swift 177 dòng, **0 khác**, không khoá trùng (luật `moved == table.count` giữ). Ba chủ đề: Scientist #3 01–07 [1,3,4] [1,2,4] [2,3,5] [2,3,4] [1,2,4] [1,3,5] [1,3,5]; Não bộ 01 [1,2,4], 02 [1,2,4], 03 giữ 1,2,3, 04 [2,3,4]; Thời tiết 01 [1,3,4], 02 [1,3,4], 03 [2,3,4], 04 và 05 giữ 1,2,3. Bảng không đổi số; chỉ sửa chú thích khối SK-136 / SK-137 ("pack not built yet" → đã kiểm trên gói `f4a748d74ea9`).

**2. Đối chiếu test chơi trọn / fit với gói: không giả định nào sai** (đọc `pack.json` + `syllabus.json` như `Pack.lessons(ofTopic:)`, script `…/ios136b/facts.mjs`).
- *Scientist #3 (`new-moving-earth`):* số bài 1…7 đủ. Bài 1 `cac-lop-cua-trai-dat`: Chơi `axis` (4 chỗ trống), không thí nghiệm, Khởi động 2 câu đều `true_false`, `word_list` crust, mantle, core, plate, layer (5, đều có trong `vocab`), 3 ý chính, 5 đoạn, Câu hỏi mở 3 ý. Bài 5 `dut-gay-va-dong-dat`: thí nghiệm `book`, `string`, `rubber_band` (4 bước, đoán 3, thấy 3), Chơi `row` (5 chỗ). Bài 7 `chu-trinh-da`: `cycle` (5 chỗ), không thí nghiệm, `word_list` 4 từ (rock_cycle, igneous_rock, sedimentary_rock, metamorphic_rock), 3 ý chính. Mỗi bài 5 đoạn, có Dừng lại nghĩ (3 lựa chọn): **35 đoạn** (vòng lặp Đọc 14 lượt dư). Format câu hỏi của 7 bài: `true_false`, `single_choice`, `fill_blank_bank`, `multi_choice`, `order_sequence`, đều có nhánh trong `PackPlay.answerRight`.
- *Ký tự đoạn trên gói (EN / VI), để đọc dòng fit:* bài 02 đoạn 5 **240 / 250** (dài nhất, xem đầu tiên), bài 04 đoạn 1 217 / 242, bài 04 đoạn 4 244 / 222, bài 01 đoạn 5 211 / 244 (md đo 247), bài 03 đoạn 3 241 / 222, bài 05 đoạn 3 225 / 241, bài 06 đoạn 3 234 / 241, bài 04 đoạn 2 240 / 236, bài 07 đoạn 5 235 / 236.
- *Não bộ (`new-brain`):* bài 1 vẫn giỏ (`sort_into_groups`, 3 giỏ, 6 thẻ); bài 2 = `day-than-kinh-truyen-tin`, `row` (3 chỗ, ô đầu cố định), `word_list` **3 từ** nerve, message, spinal_cord: `brain` là thẻ `vocab` thứ tư (`tier: extra`) nhưng không vào `word_list`, nên Tổng kết trang 2 phải hiện đúng 3 từ (`LessonRecap` đọc `word_list`, test so cùng nguồn). Sửa chú thích `SK117` cho khớp (chỉ chú thích).
- *Thời tiết (`new-weather`):* bài 3 = `mua-mua-bao`, giỏ `tray_stronger`, `tray_weaker`, 8 thẻ, `word_list` typhoon, eye, hurricane (`calm` chỉ ở `vocab`); bài 4 `lu-lut-va-han-han` `row` (lô 5 SK-117, quét SK-116).
- *`SK047…/testOneLessonOfEveryOtherDiscovererTopic`:* q1 của 4 bài đều có `hint` (nao 01 "Remember where you touched in the lesson.", thoi 01 "Look for something the wind is pushing."). *`SK116` với `SK116_TOPICS=new-moving-earth,new-brain,new-weather`:* 7 bảng Scientist (axis 1, 3; row 2, 5; stack 4, 6; cycle 7) và 2 bảng Discoverer (nao 02, thoi 04).
- Ba gói cùng `version` chủ đề (`ea386414e564`, `272668c42d5d`, `b46eba3e64e4`); `remote` = `bundle` = `a3ae0e1fc31b`. UI test đọc chữ từ gói phẳng (`Pack.load`), app chạy trên `pack-split/remote` (`SK_CONTENT_PACK`, `SKApp.make()`).

**3. Build: chưa chạy (swap).** Bản app cũ trong `apps/ios/build/DerivedData` (08/12 08:58) nhúng `content_version` **`005edad8ddf5`** (bundle cũ) và test chưa biên dịch: **tester không được `test-without-building` trên bản này**. Lượt sau (free đầu lượt ≥ 0,5 GB, không chạy cùng `content-cli`): `xcodebuild build-for-testing` như đã ghi (iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`, `-derivedDataPath build/DerivedData`, log `apps/ios/build/sk136-137-build.log`), kiểm app nhúng `a3ae0e1fc31b` (`project.yml` `SK_CONTENT_PACK_DIR` = `pack-split/bundle`), rồi đưa lệnh `test-without-building` cho tester theo danh sách ở mục "ios-dev chuẩn bị" bước 4.

**File test đổi (để tester commit theo ticket; 5 file, chung SK-136 + SK-137):**
- `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift`
- `apps/ios/ScienceKidsUITests/SK102ScientistTopic1UITests.swift`
- `apps/ios/ScienceKidsUITests/SK104ScientistTopic3UITests.swift`
- `apps/ios/ScienceKidsUITests/SK116ArrangeLabelsUITests.swift`
- `apps/ios/ScienceKidsUITests/SK117DiscovererPlayUITests.swift`

Không thuộc lô (đừng commit cùng): `PlayDragParts.swift`, `OneBasketSortStep.swift`, `SortStep.swift`, `BasketFlightTests.swift` (chờ Duy).

**Chưa chắc.** Cả 5 file vẫn chưa biên dịch lần nào (lượt này chỉ sửa chú thích); lỗi biên dịch, nếu có, sửa ở lượt build trước khi giao tester.

### ios-dev build (08/12)
(ios-dev 08/12, chung SK-137; gói phẳng `f4a748d74ea9`, tách `a3ae0e1fc31b`.) Lượt này chỉ build, không sửa code (5 file test biên dịch sạch). Không đụng 4 file chờ Duy, `content/`, `tools/`; không boot simulator, không chạy test. Chưa commit.

**1. Swap.** Trước build: total 15 360 M, used 14 134 M, **free 1 226 M** (≥ 0,5 GB), không có `content-cli`/`xcodebuild` nào đang chạy. Ngay sau build: total 15 360 M, used 13 846 M, **free 1 514 M**. Đo lại lúc ghi ticket: total 16 384 M, used 15 052 M, free 1 332 M.

**2. Build.** `cd apps/ios && xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' -derivedDataPath build/DerivedData 2>&1 | tee build/sk136-137-build.log` (chạy dưới `pipefail` để lấy exit của `xcodebuild`) → **`** TEST BUILD SUCCEEDED **`, exit 0** (14:11:33–14:12:02, build tăng dần; log `apps/ios/build/sk136-137-build.log`, 1821 dòng).
- Biên dịch lại đủ 5 file của lô (`QuizWaveOneTests.swift` trong `LessonPlayerTests`; `SK102…`, `SK104…`, `SK116…`, `SK117…` trong `ScienceKidsUITests`): **0 lỗi, 0 cảnh báo ở 5 file**. Cả log: 0 `error:`, 4 cảnh báo `appintentsmetadataprocessor` "Metadata extraction skipped" (có từ các lô trước). Không phải sửa gì.
- Nhúng: log ghi "Content pack embedded from …/content/.build/pack-split/bundle (6562 files)". `ScienceKids.app/pack/catalog/v1/manifest.json`: **`content_version` `a3ae0e1fc31b`** (đúng mong đợi), 34 chủ đề, `trai-dat-chuyen-dong` `ea386414e564`, `nao-bo-va-giac-quan` `272668c42d5d`, `thoi-tiet-va-thien-tai` `b46eba3e64e4`. `diff -rq ScienceKids.app/pack content/.build/pack-split/bundle`: 0 file khác. `pack-split/remote` cũng `a3ae0e1fc31b`; gói phẳng (`Pack.load()` của UI test) `f4a748d74ea9`.
- `.xctestrun` của lượt này: `build/DerivedData/Build/Products/ScienceKids_iphonesimulator18.4-arm64.xctestrun` (14:12). Bản `…-arm64-x86_64.xctestrun` (06/12) là cũ, đừng dùng.
- Bản build có 4 file sửa dở của Duy (bay thẻ vào giỏ) vì chúng nằm ở cây làm việc.

**3. Lệnh cho tester (một lượt, iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`, không iPhone 16 Pro).**
1. `sysctl vm.swapusage` (free < 0,5 GB thì hoãn). Không chạy `content-cli build`/`tts` trong lượt. Gói (`content/.build/pack`, `pack-split`) hay code `apps/ios` đổi sau 14:12 08/12 thì chạy lại lệnh build ở mục 2 trước. Lúc ghi mục này máy đang bật sẵn **iPhone 16 Pro (iOS 27.2) `56112E68-55E7-4FB7-93AB-87EE14A334B9`**, máy Duy dùng cho app khác, không thuộc lô: không tắt, không dùng.
2. `xcrun simctl boot 3E0435D8-0B03-460B-B11D-6C953E81D0EA`; có tool simulator thì bấm VOLUME_DOWN 20 lần (không tăng). Tắt tiếng SK-113: UI test tự bật qua `SKApp.make()`; unit test chạy trong app host nhận `TEST_RUNNER_SK_MUTE_AUDIO=1` ở lệnh dưới.
3. Từ `apps/ios` (không cần server):
```
TEST_RUNNER_SK_MUTE_AUDIO=1 \
TEST_RUNNER_SK116_TOPICS=new-moving-earth,new-brain,new-weather \
xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -derivedDataPath build/DerivedData -resultBundlePath build/sk136-137.xcresult \
  -only-testing:LessonPlayerTests/KeyPointPicturesTests \
  -only-testing:LessonPlayerTests/RecapTests \
  -only-testing:LessonPlayerTests/PlayPackTests \
  -only-testing:LessonPlayerTests/WordFitLayoutTests \
  -only-testing:LessonPlayerTests/PackVoiceTests \
  -only-testing:LessonPlayerTests/ArrangeFitTests \
  -only-testing:LessonPlayerTests/ArrangePackTests \
  -only-testing:ContentKitTests/ContentPackTests \
  -only-testing:ContentKitTests/LessonCoversTests \
  -only-testing:ScienceKidsTests/BundledContentTests \
  -only-testing:ScienceKidsUITests/SK104ScientistTopic3UITests \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testBrainLesson2RowToReward \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testWeatherLesson3BasketsToReward \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testEveryBatch5LessonOpensItsPlay \
  -only-testing:ScienceKidsUITests/SK047FlowUITests/testOneLessonOfEveryOtherDiscovererTopic \
  -only-testing:ScienceKidsUITests/SK071PackPlayThroughUITests/testDiscovererRealBasketsToReward \
  -only-testing:ScienceKidsUITests/SK071PackPlayThroughUITests/testDiscovererBasketsHintLines \
  -only-testing:ScienceKidsUITests/SK071PackPlayThroughUITests/testDiscovererBasketsHintLinesOneLanguage \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testEveryScientistBoard \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testEveryDiscovererBoard \
  -only-testing:ScienceKidsUITests/LessonUITests/testGoldenPathAllRight \
  2>&1 | tee build/sk136-137.log
```
   Kết quả đọc ở dòng `** TEST EXECUTE SUCCEEDED **` / `FAILED **` cuối log (exit của `tee` không phản ánh test).
   - `SK104ScientistTopic3UITests` cả lớp = 5 test: bản đồ 7 bài; bài 5 (thí nghiệm `rubber_band`, `row`) tới Thưởng; bài 7 (`cycle`, Tổng kết so với gói, ảnh `sk136-l7-*`); **mới** bài 1 (Khởi động `true_false`, `axis`, Tổng kết 5 từ crust, mantle, core, plate, layer); **mới** fit 35 đoạn bật VI.
   - `SK117`: **mới** *Não bộ* 02 (`row`, Tổng kết đúng 3 từ nerve, message, spinal cord, không có brain); **mới** *Thời tiết* 03 (2 giỏ, 8 thẻ, Tổng kết typhoon, eye, hurricane); lô 5 mở Chơi (nao 02, thoi 04).
   - `SK047Flow` chỉ một test chạm hai chủ đề (nao 01, thoi 01 và hai chủ đề cũ, có nút gợi ý q1, Tổng kết, Thưởng). `SK071PackPlayThrough` chỉ 3 test Discoverer (cả ba chơi nao 01: giỏ tới Thưởng kèm XP theo `rules`, hai câu gợi ý giỏ); bỏ `testOneExplorerLessonPerTopicPlaysThrough` (10 chủ đề Explorer, không chạm lô).
   - **Swift Testing (10 suite unit):** một lệnh chạy được khi tiền tố target đúng (lượt đầu SK-133 chạy 10 suite trong một lệnh; vòng 2 SK-133 phải gọi lại riêng vì viết `ScienceKidsTests/KeyPointPicturesTests`, sai target). Kiểm: `grep -E '^(✔|✘) Suite (KeyPointPictures|Recap|PlayPack|WordFitLayout|PackVoice|ArrangeFit|ArrangePack|ContentPack|LessonCovers|BundledContent)Tests ' build/sk136-137.log` phải ra 10 dòng. Thiếu suite nào thì gọi riêng đúng suite đó theo target (`LessonPlayerTests/…` cho 7 suite đầu, `ContentKitTests/ContentPackTests`, `ContentKitTests/LessonCoversTests`, `ScienceKidsTests/BundledContentTests`), cùng máy, `-resultBundlePath build/sk136-137-unit.xcresult`, `| tee build/sk136-137-unit.log`; không chạy lại suite đã có kết quả.
4. **Thời lượng ước tính** (theo log các lô trước trên cùng máy): unit ~3 phút (`ContentPackTests` ~55–65 s); SK104 ~10 phút (bản đồ ~8 s, bài 5, 7, 1 mỗi bài ~100–120 s, fit 35 đoạn ~255 s theo 40 đoạn 288 s của SK-133); SK117 3 test ~4 phút (`row` ~80 s, giỏ ~115 s, lô 5 ~35 s); SK047Flow 1 test ~5,5 phút (lần trước 319 s); SK071 3 test ~5 phút (ước); SK116 9 bảng ~5 phút; `LessonUITests` ~1,5 phút. **Tổng ≈ 35–45 phút.**
5. **Đo fit Scientist #3:** `grep 'DOES NOT FIT' build/sk136-137.log` phải rỗng. Năm đoạn chặt nhất: `grep -A5 'SK102 fit summary' build/sk136-137.log` (dòng đầu phải ghi "35 paragraphs"; đính kèm `sk136-fit-summary` trong xcresult có cùng nội dung). Mỗi dòng dạng `SK102 fit (window …) new-moving-earth lesson N paragraph M (EN a / VI b chars) + VI: card …, subtitle bottom …, bottom row top …, gap x pt`; ghi 5 dòng đó (bài, đoạn, ký tự EN/VI, gap) vào Thảo luận. Đoạn nên xem đầu: bài 02 đoạn 5 (EN 240 / VI 250), bài 01 đoạn 5 (211 / 244), bài 04 đoạn 1 (217 / 242). Mốc SK-133: đoạn 247 / 256 tràn 8 pt (gap 10), các đoạn 246–254 khác gap ~30 pt. Đỏ ở đây là lỗi nội dung (→ content-editor rút đoạn, rồi TTS + build lại), không phải lỗi test.
6. **Đọc thêm:** (a) `grep -E 'SK116 sweep|SK116 CUT' build/sk136-137.log` → mong `SK116 sweep scientist: 7 boards, …, 0 problems` và `SK116 sweep discoverer: 2 boards, …, 0 problems`. Ra 67 / 48 bảng nghĩa là env không tới runner (quét cả nhóm, ~34 phút cho Scientist): dừng, báo ios-dev. Đỏ ở nhãn (`fit85` không trọn) → content-editor rút nhãn (`01:238` `arrange_flowing` VI 22, `01:247` `arrange_outer` EN 26). (b) `grep 'SK-079 nao-dieu-khien-co-the reward' build/sk136-137.log`: XP thực tế và XP mong đợi theo `rules`. (c) Test chơi trọn mới đỏ ở thẻ ý chính hay tập từ trang 2 Tổng kết: chép nguyên thông báo test (có nhãn thực tế) và báo ios-dev. (d) Giỏ: `testWeatherLesson3BasketsToReward`, `SK071…RealBaskets`, `SK047Flow` (nao 01) kéo thẻ qua code bay thẻ vào giỏ Duy đang sửa dở; đỏ ở bước giỏ thì xem có phải phần đó trước khi quy cho nội dung. (e) Không chạy `OnboardingUITests.testEveryGroupAndAnUnwrittenTopic` (nợ cũ, đỏ từ trước lô, xem mục "ios-dev chuẩn bị").
7. Xong: `xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA` (không `shutdown all`, không đụng iPhone 16 Pro `56112E68-…`).

**Chưa chắc.** Các test mới (SK104 bài 1 và fit 35 đoạn; SK117 nao 02, thoi 03; kiểm Tổng kết trên bài Scientist) mới biên dịch, chưa chạy lần nào; đỏ ở phần test (không phải nội dung) thì trả về ios-dev trước khi chạy lại.

### tester 08/12 (nghiệm thu)
(tester 08/12, chung SK-137.) **Swap** trước chạy: free 1 375 M (≥ 0,5 GB). Chỉ iPhone 16 `3E0435D8-…`, một lượt, đã `simctl shutdown` (iPhone 16 Pro của Duy không đụng). Không build lại (gói/code không đổi sau 14:12).

**A (không simulator).** `validate` toàn kho: 0 lỗi, 955 cảnh báo. `--key-points` chủ đề này: 0 `key_point_picture`. `terms`: 7 bài, 0 bài vượt trần (K14 máy 3·4·4·4·4·4·4). Ảnh `q2_metamorphic` (chu-trinh-da.json): Commons "Gneiss 2 (33239757534).jpg", James St. John, CC BY 2.0; kiểm API Commons: LicenseShortName "CC BY 2.0", AttributionRequired true; tác giả/giấy phép/license_url có trong file chọn ảnh. Năm hình giấy cắt mới (`q3_hill`, `vocab.magma`, `vocab.core`, `vocab.fossil`, `vocab.plate`): SVG 0 `<text>`, 0 `<image>` (không chữ, không ảnh nhúng, vẽ tay). E vòng 3: grep "trườn" trong chủ đề chỉ còn ở ghi chú soạn/`image.brief` (không hiển thị cho trẻ); chữ VI trẻ đọc đã là "bò", cùng nghĩa "creeps". Review 5 file test: dòng ghim ghép ý chính chuyển khối, 3 dòng đổi số có lý do đọc lại; `recapToRewardCheckingPack` giữ nguyên mọi ý kiểm của SK-134 (một thẻ mỗi ý chính, đúng chữ EN, không thẻ thừa, từ trang 2 đúng tập `words`, mục tiêu, Thưởng); `checkRecap` mặc định false nên không đổi hành vi test khác; `SK116_TOPICS` chỉ thu hẹp khi có env, rỗng = quét cả nhóm. Không bị yếu đi.

**B (một lượt).** `** TEST EXECUTE SUCCEEDED **`: 15 test XCTest (UI) pass, 0 fail, 1 728 s; Swift Testing 10 suite pass (ContentPackTests, LessonCoversTests, ArrangeFitTests, ArrangePackTests, PackVoiceTests, PlayPackTests, RecapTests, KeyPointPicturesTests, WordFitLayoutTests, BundledContentTests), 0 `✘`. SK104 cả 5 test pass (bản đồ, bài 1, 5, 7, fit 35 đoạn); SK116 sweep scientist 7 bảng 67 tên 0 vấn đề, discoverer 2 bảng 15 tên 0 vấn đề (env tới runner). Fit: 35 đoạn, **0 "DOES NOT FIT"**. Năm đoạn chặt nhất (gap pt): bài 4 đoạn 2 30,3 · bài 2 đoạn 2 40,7 · bài 2 đoạn 5 40,7 · bài 3 đoạn 3 40,7 · bài 7 đoạn 4 40,7. Log: `apps/ios/build/sk136-137-run.log`, `apps/ios/build/sk136-137.xcresult`.

**Kết luận: ĐẠT.** Ghi nhận: K11 nhẹ bài 07 q5 là nợ cho lượt soi lại (pm đã ghi).

### pm nghiệm thu (08/12)
Đối chiếu 8 tiêu chí với các mục trên: đủ, tick hết. Done `703ba65`. Số liệu chốt: trượt K tự chấm 45/112 → 1/112 (K11 nhẹ 07 q5); K14 máy 5·2·4·4·5·5·5 → 3·4·4·4·4·4·4; `rubric_*` 48 → 0; clip mới EN 181 / VI 194, cờ ASR trong clip mới ≤ 29 (→ `cho-duy.md` mục 8); `[CẦN KIỂM]` → mục 9. Nợ chuyển SK-125: K11 07 q5; `lich-su-trai-dat-va-su-song/04` K14 3 → 4 (do `plate` dạy ở bài này, nhận); `plate` nằm trong `common-words-en.txt` nên máy không đếm (dev xem lại danh sách ở lượt sau).
