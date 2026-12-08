# SK-137 · Lô D3 Discoverer: viết lại #4 *Não bộ và giác quan* và #5 *Thời tiết và thiên tai* theo rubric K1–K16 (SK-125 giai đoạn 2)

Trạng thái: done `802f204` (tester 08/12, nghiệm thu vòng 1; rubric 2 vòng) · Ngày: 2026-12-08 · Phụ trách: content-editor (G: *Não bộ* 4 bài + `_topic.md`; H: *Thời tiết* 5 bài + `_topic.md`) → designer (ảnh mới nếu cần) → dev (pipeline) → ios-dev (test) · Tester: tester
Nguồn: `docs/learning-philosophy.md` mục 6 (rubric K1–K16 bản 1.1, phân loại 4 bậc); `content/TEMPLATE.md` (SK-126); `syllabus-progression.md` mục 7, 8; `docs/audit/sk-125-ra-mau-discoverer.md` (B2 *Dây thần kinh truyền tin* = *Não bộ* 02; B3 *Mùa mưa bão* = *Thời tiết* 03, xếp "dựng lại"); `docs/audit/sk-125-mau-truoc-sau.md` bài 2 (bản mẫu bài trăng Discoverer, Duy gật 07/12); SK-131, SK-134 (lô D1, D2: cách làm và bài học); `content/discoverer/nao-bo-va-giac-quan/_topic.md`, `content/discoverer/thoi-tiet-va-thien-tai/_topic.md`; SK-128, SK-135.

## Mục tiêu
Bé Discoverer (lớp 2–4) đọc 9 bài hai chủ đề pilot #4, #5 là hiểu: mỗi bài có câu hỏi trục, ô Học mở bằng thứ quen, ý trước tên sau, ý khó thấy (tin đi theo dây thần kinh, não nhận tin từ giác quan, bão hình thành trên biển ấm, đất sạt khi ngấm nước) có so sánh đời thường đúng khoa học; gợi ý và giải thích Quiz nói vì sao.

## Phạm vi
- *Não bộ và giác quan*: 4 bài đang dùng `content/discoverer/nao-bo-va-giac-quan/01-nao-dieu-khien-co-the`, `02-day-than-kinh-truyen-tin`, `03-giac-quan-gui-tin-ve-nao`, `04-giac-quan-cua-con-vat` + `_topic.md`. **Không sửa** bài lưu kho `04-ngu-du-giac-va-doi-mu-bao-hiem.md` (`archived: true`).
- *Thời tiết và thiên tai*: 5 bài đang dùng `content/discoverer/thoi-tiet-va-thien-tai/01-nang-mua-gio-may`, `02-giong-sam-va-set`, `03-mua-mua-bao`, `04-lu-lut-va-han-han`, `05-sat-lo-dat-va-lu-quet` + `_topic.md`. **Không sửa** bài lưu kho `02-do-thoi-tiet.md`, `05-an-toan-khi-co-bao-lu.md` (`archived: true`).
- Chấm K1–K16 từng bài, xếp bậc, sửa theo bậc. *Não bộ* 02 và *Thời tiết* 03 có kết quả rà mẫu sẵn (03 "dựng lại", K14 6 > 3, quiz hỏi điều Học chưa nói: q3 đáp án "big waves"). Bài khác: số "trước" do content-editor chấm và dev đo trên HEAD.
- **Ô "Cùng người lớn"** (*Thời tiết* bài 2–5) theo G3 được phép (pm 07/12, SK-125): giữ ô, rubric vẫn soi chữ trong ô (K6, K9, câu ngắn, không dọa); không câu Khởi động/Quiz nào hỏi về an toàn.
- Ảnh: **chữ đổi, ảnh giữ** (như SK-131, SK-134). Ảnh mới chỉ khi lựa chọn bị thay, thẻ `order_sequence` đổi hay ô đổi hẳn chủ thể. Chỉ CC0/PD/CC BY hoặc giấy cắt; không AI. Ảnh thiên tai: không người bị nạn, không cảnh đau thương, người ở xa (luật `_topic.md`).
- Pipeline chung với SK-136 (một lần build). Hai chủ đề **không** nằm trong bundle đóng sẵn (`tools/content-cli/bundle-topics.json`), nhưng `check-bundle` vẫn chạy.
- ios-dev sửa test ghi cứng chữ hai chủ đề (danh sách ở Phụ thuộc).

## Ngoài phạm vi
- Chủ đề #6 *Đá và đất* (lô D4) và các chủ đề khác. Bài chủ đề khác dùng thuật ngữ bị bỏ: ghi Thảo luận.
- Đổi thứ tự, tên, số bài; đổi `format`/DOK (trừ khi dựng lại cần, ghi lý do); bài lưu kho.

## Luật soạn (bắt buộc)
- Giữ `id:`; khối mới `id:` trống. `version` theo SK-047: đổi đáp án/lựa chọn/hỏi điều khác → tăng; chỉ đổi chữ cùng nghĩa → **giữ**.
- **Trần (Discoverer):** K14 ≤ 3 thuật ngữ mới mỗi bài (đếm tay, đối chiếu `content-cli terms`; "đã học" tính trong Discoverer theo `order` chủ đề rồi số bài: *Não bộ* tính sau *Bề mặt Trái Đất*, *Khủng long*, *Hô hấp*; *Thời tiết* tính sau cả *Não bộ*); từ core 2–4; câu chính và ví dụ EN ≤ 10 từ, ví dụ nên ≤ 8; K15 câu chính một sự kiện, **≤ 3 ví dụ mỗi ô** (ví dụ Việt Nam theo G5 không tính); K16 ≤ 1 số mỗi ô, số có mốc quen.
- **Giải thích, gợi ý, `feedback` (bài học lô 2):** mỗi câu EN ≤ 10 từ (`age_words_en` Discoverer), gợi ý trong trần `hint_too_long`. Content-editor **đếm từ** từng `explanation_*`, `hint`, `feedback` trước khi giao.
- **Từ đã đổi ở lô trước:** *Hô hấp* (SK-134) dạy `oxygen`, `lungs`, `windpipe`, `food pipe`, `muscles`, `heart`, `blood`; bỏ `nostril`, `ribs`, `exercise`. *Khủng long* bài 5 có "Storms and hail come from clouds" nên máy coi `hail` là đã gặp trước *Thời tiết* 02 (SK-134 dev pha A); đừng dựa vào điều này để dạy `hail` không giải thích: bài nào cần `hail` thì vẫn tả ý.
- **Câu hỏi trục:** dòng `> Câu hỏi trục: <EN> · <VI>` ngay dưới `## Học`; bản VI cũng là câu hỏi; **ô cuối (ô tự nhiên cuối, không tính ô "Cùng người lớn") trả lời câu đó**; ≥ 1 câu hỏi dẫn ở câu chính hoặc ví dụ, hoặc mạch kể.
- **Ghép ý chính:** Discoverer ghép ý chính với nhãn + câu chính của ô; `validate --key-points` 0 `key_point_picture`. Ý chính ≤ 2 câu, mỗi câu ≤ 10 từ (K9).
- **Miễn cảnh báo máy (cú pháp SK-135):** dòng `>` mở bằng `K<số>:` là lệnh miễn (`> K1:` câu chính ô đầu buộc giữ dạng định nghĩa; `> K16:` ô có hơn một con số), chỉ dùng khi đúng là muốn miễn, đặt trong cùng khối ô. Ghi chú soát viết `> Soát K…`. Ưu tiên sửa chữ.
- **Bài học lô 1, 2 (tester bắt dù tự chấm 0/16):**
  - **K5:** ô cuối trả lời câu hỏi trục (lô 2 trượt ở `khung-long/05`, `ho-hap/01`). Cách sửa ít tốn: viết lại câu hỏi trục cho ô cuối hoàn tất câu trả lời, hoặc thêm vào ô cuối một câu nối về trục; đổi thứ tự ô thì ghi → ios-dev (`KeyPointPicturesTests`).
  - **K8:** ý chính không lấy "X is called Y" / "gọi là" làm phần chính (bản đạt: "Deep under the ground, hot melted rock waits. We call it magma."); che thuật ngữ vẫn còn ý.
  - **K10:** Quiz chỉ hỏi điều ô Học đã nói; gợi ý/giải thích không tự đưa kiến thức mới.
  - **K13:** giải thích có "vì/nên" hoặc so sánh, không chép câu chính hay ví dụ; câu nhiều đáp án đúng nói đủ các đáp án.
- So sánh mới: dòng `> [CẦN KIỂM]`. Tự chấm: dòng `> K1–K16 (SK-137, 08/12): …` dưới `## Ý chính`. Content-editor **tự soát K5, K8, K10, K13** từng bài trước khi giao.
- Giữ G1–G5 (*Não bộ*: bài tự nhiên về cơ thể, không bài sức khoẻ/an toàn: bài 04 cũ mũ bảo hiểm đã lưu kho; *Thời tiết*: thiên tai nói như hiện tượng tự nhiên, nhẹ nhàng, câu an toàn chỉ ở ô "Cùng người lớn"), thứ tự Oak, luật `_topic.md`, song ngữ, luật hình, SK-044, SK-047.

## Tiêu chí nghiệm thu
- [x] 9/9 bài có dòng tự chấm và `> Câu hỏi trục:`; **tester chấm lại 2 bài mỗi chủ đề trước TTS** (4 bài, gồm *Não bộ* 02 và *Thời tiết* 03) đủ K1–K16 và soát K5, K8, K10 mọi bài; không trượt tiêu chí nặng.
- [x] `content-cli terms` hai chủ đề: không bài nào K14 máy > 3, hoặc phần vượt chỉ là từ đời thường / tên sinh vật có lý do ở dòng tự chấm (pm nhận, tester xác nhận); bảng trước → sau ở Thảo luận; `terms` cả nhóm Discoverer: không bài ngoài lô tăng K14.
- [x] `validate` toàn kho 0 lỗi; `validate --key-points` 0 `key_point_picture` ở hai chủ đề; cảnh báo `rubric_*` (gồm mã K8) trước → sau ở Thảo luận; `rubric_axis_question` = 0; `age_words_en`, `hint_too_long` mới = 0 **trước TTS**.
- [x] Không `id:` cũ bị đổi/xoá ngoài khối bỏ có lý do; `version` đúng quy ước.
- [x] Ảnh mới (nếu có) đúng giấy phép, credit, không AI; không khoá mồ côi, không con trỏ chết (grep `same_as` chéo chủ đề trước khi gỡ).
- [x] `tts` EN + VI, `build` (phẳng + `--split`), `check-pack`, **`check-bundle` exit 0**; số clip mới ở Thảo luận; cờ ASR VI vào `docs/cho-duy.md` mục 8.
- [x] Test iOS xanh: `QuizWaveOneTests` (`KeyPointPicturesTests` dòng hai chủ đề), `SK047FlowUITests` (phần hai chủ đề), `SK071PackPlayThroughUITests` (`nao-bo-va-giac-quan/01`), `SK079DiscovererSortUITests`/`DiscovererSortTests` nếu đọc gói, `SK117DiscovererPlayUITests` (phần hai chủ đề nếu có), `BundledContentTests`; iPhone 16 (tắt tiếng) chơi trọn **một bài mỗi chủ đề**.
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận → pm cộng vào `cho-duy.md` mục 9.

## Phụ thuộc
- SK-136 song song. Không chạy `build`/`tts` cùng lúc với lúc ios-dev build/test; TTS tuần tự, một lần build chung.
- Test ghi cứng chữ/khoá (grep 08/12, ios-dev grep lại theo slug và khoá chủ đề): `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift` ~603–635 (`KeyPointPicturesTests`: `nao-dieu-khien-co-the` [1,2,4], `day-than-kinh-truyen-tin` [1,2,4], `giac-quan-cua-con-vat` [1,4,3], `nang-mua-gio-may` [1,3,4], `mua-mua-bao` [2,3,4], `giong-sam-va-set` [1,3,4], `sat-lo-dat-va-lu-quet` giữ 1,2,3; bài lưu kho trong chú thích); `apps/ios/ScienceKidsUITests/SK047FlowUITests.swift:357` (`nao-dieu-khien-co-the`, `nang-mua-gio-may`), `:469` (`giac-quan-cua-con-vat`, `giong-sam-va-set`, `sat-lo-dat-va-lu-quet`); `SK071PackPlayThroughUITests.swift` (`nao-bo-va-giac-quan/01` giỏ tới Thưởng); `SK079DiscovererSortUITests.swift`, `Packages/SKKit/Tests/LessonPlayerTests/DiscovererSortTests.swift` (từ của `nao-bo-va-giac-quan/01` + hai thẻ nháp: kiểm là fixture hay đọc gói); `SK047ShotsUITests.swift` (`do-thoi-tiet` lưu kho).

## Quyết định đã ghi
- (pm 08/12) Hai content-editor, mỗi người một chủ đề (G *Não bộ*, H *Thời tiết*), mỗi người tự sửa `_topic.md` của chủ đề mình.
- (pm 08/12) Tester chấm lại rubric **trước TTS** (như SK-134).
- (pm 08/12, chép SK-134) **K14 máy vượt trần:** từ đời thường không gọi tên khái niệm, máy đếm vì là nhãn ô/thẻ → **không tính**, dev thêm vào `tools/content-cli/data/non-concept-words-en.txt` (từ lẻ chỉ khi từ đó không mang khái niệm ở chủ đề khác; còn lại dùng dòng nhiều từ = miễn đúng nhãn). Tên sinh vật cụ thể có ảnh, chỉ là ví dụ hay thẻ Chơi, không core, Quiz không hỏi như khái niệm → **không tính** ở mức bài (lý do ở dòng tự chấm, tester xác nhận bằng đọc), **không** đưa vào danh sách chung.
- (pm 08/12, chép SK-134) **`age_words_en`/`hint_too_long` mới phải sửa trước TTS** (câu EN ≤ 10 từ ở Discoverer); không miễn.
- (pm 07/12, SK-125) Ô "Cùng người lớn" ở *Mùa mưa bão* (và bài 2, 4, 5) không trái G3; không sửa vì lý do G3.
- (pm 08/12, đề xuất của G, H) **Danh sách từ thường `non-concept-words-en.txt`:** `scratch`, `crop`, `store`, `mud`, `puddle` được thêm **từ lẻ** nếu dev grep thấy không từ nào là khối từ vựng (`###` trong `## Từ vựng`) hay từ in đậm ở bài nào trong kho; dính ở đâu thì dùng dòng nhiều từ đúng nhãn. **Không thêm** `spark` (khái niệm của *Giông sét*), `shadow` (core ở Discoverer #12 *Ánh sáng, bóng*), `slope`, `steep` (khái niệm của *Sạt lở*): máy đếm thì tính vào K14, vượt trần thì viết lại chữ. Tên sinh vật `mosquito` (*Não bộ* 02), `owl` (04) nhận ở mức bài nếu chỉ là ví dụ có ảnh, Quiz không hỏi như khái niệm (tester xác nhận bằng đọc).
- (pm 08/12, sau dev pha A) Dev không thêm từ nào vào `non-concept-words-en.txt`: cả năm từ (`scratch`, `crop`, `store`, `mud`, `puddle`) đều là khối từ vựng ở bài khác. **pm nhận ở mức bài** (máy vẫn báo `rubric_term_ceiling`, K14 không miễn được bằng `>`; tester đã xác nhận bằng đọc): `nao 02` `mosquito`, `scratches` (còn nerve, message, spinal cord = 3); `nao 04` `owl` (còn warmth, feelers, whiskers = 3); `thoi 04` `crop`, `store` (ví dụ + từ thêm, Quiz không hỏi; còn flood, drought = 2); `thoi 01` `shadow`, `puddle` (máy 3, trong trần).
- (pm 08/12, sau tester chấm lại; **đổi** phần `steep` của quyết định trên) **`thoi 05`: nhận `steep` ở mức bài** (tính từ quen với bé 7–9 tuổi, "dốc"; khái niệm của bài là sạt lở và lũ quét; tester đồng ý), vẫn **không** đưa vào danh sách chung. **Bỏ khối từ vựng `slope`** (từ thứ hai cho cùng ý). K14 còn landslide, flash flood, roots = 3. Từ vựng vẫn phải ≥ 4: thêm từ đã học hoặc từ máy không đếm.
- (pm 08/12) **K8 khuôn "X is <mô tả>"**: `thoi 05` ý 2 (`05:29`, câu q2 `05:449`) **phải** đổi sang tả trước, tên sau ("Rain water rushes down very fast. We call it a flash flood."); `thoi 02:29`, `thoi 04:30` (nhẹ) đổi cùng khuôn cho nhất quán với bản đạt lô 2, giữ ghép ý chính.
- (pm 08/12) **Từ vựng ≥ 4:** `nao 02` thêm `brain` (từ thêm, đã học ở bài 1; không khôi phục `backbone`); `thoi 03` khôi phục `calm` (giữ `id` cũ `2c300bde…`). Designer gắn lại khoá `vocab.*`.
- (pm 08/12, sau G vòng 2) **Gợi ý q1 `nao 01` không nhắc mũ bảo hiểm.** "Think of what a helmet keeps safe." đưa ý ngoài ô Học (K10) và gợi lại chủ đề an toàn của bài 04 cũ đã lưu kho vì G3. Gợi ý dựa vào điều ô Học đã tả (ví dụ chỗ em "nghĩ", "nhớ"), không nói vị trí theo thứ tự hình, không lộ đáp án.
- (pm 08/12) **K11 nhẹ cần ảnh mới thì giữ ở lô này:** `thoi 03` q3 (lava, tro núi lửa), `thoi 05` q3 (ruộng phẳng, hồ lặng). Ghi nợ, không đổi lựa chọn. Các góp ý nhẹ chỉ đổi chữ (K10, K12, K13, K2) thì sửa cùng vòng.

## Câu hỏi còn mở

## Thảo luận

### dev số trước (HEAD 2bb0918)
(dev 08/12) Đo trên bản chép `git archive HEAD content tools/content-cli/data` ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/head/` (không đụng `content/` đang sửa), bằng `content-cli` của cây làm việc (có SK-135 và `non-concept-words-en.txt` lô 2), `--content-root` trỏ vào bản chép. `terms` bỏ qua bài lưu kho. Lệnh chạy lại sau khi sửa (so sánh), từ `tools/content-cli`: `node src/cli.ts validate ../../content/<nhóm>/<chủ đề> --min-app-version 0.4.0 --key-points` và `node src/cli.ts terms ../../content/<nhóm>/<chủ đề>`; cả nhóm: `node src/cli.ts terms ../../content/<nhóm>`. Bản lưu cả nhóm để pha A so "ngoài lô có bài nào đổi K14": `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk136-137/terms-group-scientist.txt` (429 dòng) và `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk136-137/terms-group-discoverer.txt` (685 dòng).

#### Discoverer #4 `nao-bo-va-giac-quan` (4 bài đang dùng; bài lưu kho `04-ngu-du-giac-va-doi-mu-bao-hiem.md` bị bỏ qua)
`validate --min-app-version 0.4.0 --key-points`: 0 lỗi · 24 cảnh báo (cả chủ đề; `validate` không cảnh báo `rubric_*`/`age_words_en` trên bài lưu kho, nên 24 là số của 4 bài + `_topic.md`); theo mã: `rubric_axis_question` 4 · `rubric_key_point_name` 0 · `rubric_lead_sentence` 1 · `rubric_number_density` 0 · `rubric_sentence_length` 0 · `rubric_term_ceiling` 2 (tổng `rubric_*` = 7) · `read_paragraph_chars` 0 · `age_words_en` 0 · `hint_too_long` 0 · `key_point_picture` 2. Mã khác ≠ 0: `md_needs_check` 5 · `alt_words_en` 4 · `topic_quiz_same_sequence` 1 · `topic_play_variety` 1 · `topic_play_repeat` 1 · `topic_last_not_capstone` 1 · `topic_format_unused` 1 · `hint_reveals_answer` 1. Chỗ miễn bằng dòng `>`: 0.
Theo bài (`rubric_*`): 01 axis 1 · 02 axis 1, lead 1, term_ceiling 1 · 03 axis 1 · 04 axis 1, term_ceiling 1. `key_point_picture`: 03:26 (ý 1 chung 1 từ, "sens"), 04:33 (ý 3 chung 0 từ, điểm tối đa 1). `hint_reveals_answer`: 01:383 (q1, hint.vi nói "trong đầu"). Bài vượt trần K14: 02, 04.
K14 máy (`terms`):
- bài 01: K14 máy 2 (trần 3): in charge, heartbeat
- bài 02: K14 máy 5 (!) (trần 3): nerves, backbone, spinal cord, mosquito, scratches
- bài 03: K14 máy 1 (trần 3): blocked nose
- bài 04: K14 máy 5 (!) (trần 3): warmth, feelers, sniff, owl, whiskers
<details><summary>--key-points (ghép ý chính với ô Học, bản HEAD, bài lưu kho `04-ngu-du-giac-va-doi-mu-bao-hiem` đã lược)</summary>

```
Ghép ý chính với ô Học (KeyPointPictures.match, validate --key-points):
content/discoverer/nao-bo-va-giac-quan/01-nao-dieu-khien-co-the.md
  ô: 1 "In your head" · 2 "Think and remember" · 3 "Move" · 4 "All the time"
  ý 1 → ô 1 "In your head" · 4 từ chung (brain, insid, head, skull) · điểm theo ô [4, 1, 1, 1]
  ý 2 → ô 2 "Think and remember" · 4 từ chung (brain, help, think, remember) · điểm theo ô [1, 4, 2, 1]
  ý 3 → ô 4 "All the time" · 2 từ chung (brain, tim) · điểm theo ô [1, 1, 1, 2]
content/discoverer/nao-bo-va-giac-quan/02-day-than-kinh-truyen-tin.md
  ô: 1 "Nerves" · 2 "To the brain" · 3 "From the brain" · 4 "Very fast"
  ý 1 → ô 1 "Nerves" · 4 từ chung (nerv, thin, thread, body) · điểm theo ô [4, 1, 0, 1]
  ý 2 → ô 2 "To the brain" · 4 từ chung (nerv, carry, messag, brain) · điểm theo ô [1, 4, 2, 2]
  ý 3 → ô 4 "Very fast" · 5 từ chung (nerv, messag, fast, faster, blink) · điểm theo ô [1, 2, 1, 5]
content/discoverer/nao-bo-va-giac-quan/03-giac-quan-gui-tin-ve-nao.md
  ô: 1 "Five senses" · 2 "To the brain" · 3 "Put together" · 4 "Nose and taste"
  ý 1 → ô 1 "Five senses" · 1 từ chung (sens) · điểm theo ô [1, 1, 0, 1]
  ý 2 → ô 2 "To the brain" · 6 từ chung (sens, send, messag, brain, along, nerv) · điểm theo ô [1, 6, 2, 0]
  ý 3 → ô 3 "Put together" · 4 từ chung (brain, join, messag, work) · điểm theo ô [0, 2, 4, 0]
content/discoverer/nao-bo-va-giac-quan/04-giac-quan-cua-con-vat.md
  ô: 1 "Like you" · 2 "Strong noses" · 3 "Night eyes" · 4 "Special senses"
  ý 1 → ô 1 "Like you" · 4 từ chung (animal, see, smell, hear) · điểm theo ô [4, 1, 1, 0]
  ý 2 → ô 4 "Special senses" · 2 từ chung (feel, warmth) · điểm theo ô [1, 0, 0, 2]
  ý 3 → ô 3 "Night eyes" · 0 từ chung · điểm theo ô [0, 0, 0, 1]
```
</details>

#### Discoverer #5 `thoi-tiet-va-thien-tai` (5 bài đang dùng; bài lưu kho `02-do-thoi-tiet.md`, `05-an-toan-khi-co-bao-lu.md` bị bỏ qua)
`validate --min-app-version 0.4.0 --key-points`: 0 lỗi · 28 cảnh báo; theo mã: `rubric_axis_question` 5 · `rubric_key_point_name` 0 · `rubric_lead_sentence` 4 · `rubric_number_density` 0 · `rubric_sentence_length` 0 · `rubric_term_ceiling` 2 (tổng `rubric_*` = 11) · `read_paragraph_chars` 0 · `age_words_en` 0 · `hint_too_long` 0 · `key_point_picture` 1. Mã khác ≠ 0: `md_needs_check` 6 · `topic_quiz_same_sequence` 4 · `topic_play_repeat` 2 · `topic_play_variety` 1 · `topic_last_not_capstone` 1 · `topic_format_unused` 1 · `image_reuse_target_missing` 1. Chỗ miễn bằng dòng `>`: 0.
Theo bài (`rubric_*`): 01 axis 1 · 02 axis 1, lead 1 · 03 axis 1, lead 1 · 04 axis 1, lead 1, term_ceiling 1 · 05 axis 1, lead 1, term_ceiling 1. `key_point_picture`: 01:27 (ý 1 chung 1 từ). `image_reuse_target_missing`: 01:697 (`reward.big_cloud` dùng lại `q2_cloud` của `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`, bài đó không còn hình ấy; có từ HEAD). Bài vượt trần K14: 04, 05.
K14 máy (`terms`):
- bài 01: K14 máy 3 (trần 3): weather, shadow, puddle
- bài 02: K14 máy 3 (trần 3): lightning, thunderstorm, spark
- bài 03: K14 máy 2 (trần 3): typhoon, hurricane
- bài 04: K14 máy 4 (!) (trần 3): flood, drought, crop, store
- bài 05: K14 máy 5 (!) (trần 3): landslide, flash flood, steep, roots, slope
<details><summary>--key-points (ghép ý chính với ô Học, bản HEAD, hai bài lưu kho `02-do-thoi-tiet`, `05-an-toan-khi-co-bao-lu` đã lược)</summary>

```
Ghép ý chính với ô Học (KeyPointPictures.match, validate --key-points):
content/discoverer/thoi-tiet-va-thien-tai/01-nang-mua-gio-may.md
  ô: 1 "Sunny" · 2 "Rainy" · 3 "Windy" · 4 "Cloudy"
  ý 1 → ô 1 "Sunny" · 1 từ chung (sunny) · điểm theo ô [1, 1, 1, 1]
  ý 2 → ô 3 "Windy" · 3 từ chung (wind, air, mov) · điểm theo ô [1, 0, 3, 0]
  ý 3 → ô 4 "Cloudy" · 5 từ chung (cloud, mad, tiny, drop, water) · điểm theo ô [0, 2, 0, 5]
content/discoverer/thoi-tiet-va-thien-tai/02-giong-sam-va-set.md
  ô: 1 "Storm clouds" · 2 "Ice inside" · 3 "Lightning" · 4 "Tall things" · 5 "With grown-ups"
  ý 1 → ô 1 "Storm clouds" · 4 từ chung (thunderstorm, cloud, tall, dark) · điểm theo ô [4, 1, 0, 1, 1]
  ý 2 → ô 3 "Lightning" · 4 từ chung (lightn, giant, spark, electricity) · điểm theo ô [0, 1, 4, 1, 0]
  ý 3 → ô 4 "Tall things" · 6 từ chung (lightn, often, strik, tallest, thing, around) · điểm theo ô [0, 0, 1, 6, 0]
content/discoverer/thoi-tiet-va-thien-tai/03-mua-mua-bao.md
  ô: 1 "Typhoon" · 2 "Warm sea" · 3 "The eye" · 4 "Over land" · 5 "With grown-ups"
  ý 1 → ô 2 "Warm sea" · 4 từ chung (typhoon, start, warm, sea) · điểm theo ô [1, 4, 0, 1, 1]
  ý 2 → ô 3 "The eye" · 6 từ chung (strong, wind, spin, around, calm, eye) · điểm theo ô [2, 0, 6, 0, 0]
  ý 3 → ô 4 "Over land" · 5 từ chung (land, typhoon, slowly, get, weaker) · điểm theo ô [1, 1, 0, 5, 1]
content/discoverer/thoi-tiet-va-thien-tai/04-lu-lut-va-han-han.md
  ô: 1 "Flood" · 2 "Drought" · 3 "Rain far away" · 4 "Two seasons" · 5 "With grown-ups"
  ý 1 → ô 1 "Flood" · 6 từ chung (flood, water, cover, land, usually, dry) · điểm theo ô [6, 0, 0, 2, 2]
  ý 2 → ô 2 "Drought" · 5 từ chung (drought, long, tim, littl, rain) · điểm theo ô [0, 5, 1, 1, 0]
  ý 3 → ô 3 "Rain far away" · 4 từ chung (rain, far, away, river) · điểm theo ô [1, 1, 4, 1, 1]
content/discoverer/thoi-tiet-va-thien-tai/05-sat-lo-dat-va-lu-quet.md
  ô: 1 "Landslide" · 2 "Flash flood" · 3 "Roots" · 4 "Steep places" · 5 "With grown-ups"
  ý 1 → ô 1 "Landslide" · 7 từ chung (heavy, rain, mak, steep, hillsid, slid, down) · điểm theo ô [7, 2, 0, 1, 3]
  ý 2 → ô 2 "Flash flood" · 7 từ chung (flash, flood, rain, water, rush, down, fast) · điểm theo ô [2, 7, 0, 0, 1]
  ý 3 → ô 3 "Roots" · 5 từ chung (tre, root, hold, soil, together) · điểm theo ô [0, 0, 5, 0, 0]
```
</details>

### content-editor H (Thời tiết, 08/12, nháp AI)
Đã sửa 5 bài `content/discoverer/thoi-tiet-va-thien-tai/01`–`05` và `_topic.md`. Mọi bài còn là nháp AI; số đếm tay (chưa chạy `validate`, `terms`). Mỗi bài có dòng `> K1–K16 (SK-137, 08/12)`, dòng `> Soát K5, K8, K10, K13` và `> Câu hỏi trục:`.

| Bài | Bậc | Mức sửa | Trượt trước → sau (tự chấm) | K14 tay (từ) |
| --- | --- | --- | --- | --- |
| 01 nắng mưa gió mây | viết lại chữ | ví dụ Học ≤ 3, giải thích q2, q5, q6, trục mới | 5/16 (K4, K5, K10, K13, K15) → 0/16 | 1 (weather) |
| 02 giông sấm và sét | viết lại chữ | ví dụ ≤ 3, giải thích Khởi động w1–w3 và q1–q6, trục mới | 5/16 → 0/16 | 3 (thunderstorm, lightning, electricity) |
| 03 mùa mưa bão | **dựng lại** | ý chính 2, câu chính ô 1 và 3, ví dụ cả 5 ô, từ vựng, giải thích w1, w3, q1–q4, q6 | 11/16 (nặng: K1, K3, K4, K5, K8, K10, K14) → 0/16 | 3 (typhoon, eye, hurricane) |
| 04 lũ lụt và hạn hán | viết lại chữ | ví dụ ≤ 3, ô Mưa ở nơi xa có câu hỏi dẫn và so sánh đường ống, giải thích w1–w3, q1, q2, q5, q6 | 5/16 → 0/16 | 2 (flood, drought) |
| 05 sạt lở đất và lũ quét | viết lại chữ | ví dụ ≤ 3, so sánh bọt biển, giải thích w1–w3, q1–q6, trục mới | 5/16 → 0/16 | 3 (landslide, flash flood, root) |

**Id bị xoá (chỉ bài 03):** từ vựng `spin` (`e96d8f22-3316-4f4b-bf82-fbf5e79c5ea7`), `calm` (`2c300bde-f431-4efd-8c4c-61ec018289c0`); `hurricane` (`787cded8-cfcd-4833-a04f-40f1cb10021c`) chuyển extra → core. Lý do: K14 máy bài 03 6 > 3. Không xoá id nào khác.
**Tăng `version`:** `new_words` bài 03 lên 3 (đổi `term_keys` còn typhoon, eye, hurricane). Mọi khối khác giữ `version` (chỉ đổi chữ cùng nghĩa, không đổi đáp án hay lựa chọn).
**Khối mới `id:` trống:** không có.
**Ảnh → designer:** không thêm ảnh. Bài 03 bỏ hai từ vựng nên hai ảnh `vocab.spin` (dùng lại `q1_storm`) và `vocab.calm` (dùng lại `q6`) thành mồ côi; designer gỡ mục `own`/`same_as` tương ứng sau khi grep chéo chủ đề. Không đổi thẻ `order_sequence`, không đổi lựa chọn nào. Ô 04 "Drought" bỏ ví dụ "ground dries and cracks" nhưng giữ ảnh đất nứt.
**Chữ bỏ khỏi bài 03:** cyclone, satellite, forecasters, "central Vietnam" khỏi ô Học (còn hurricane làm G5); "heavy rain inland" khỏi ô Over land.
**[CẦN KIỂM] mới (pm cộng vào `cho-duy.md` mục 9):**
- 01: so sánh "thổi vào tay: một cơn gió nhỏ".
- 02: so sánh "như chà bóng bay vào tóc"; q4 "mặt trời làm nóng đất ẩm cả ngày thì mây cao lên".
- 04: so sánh sông như một đường ống dài chuyển nước mưa từ xa về.
- 05: so sánh đất ngấm nước nặng như miếng bọt biển ướt.
- 03: giữ các [CẦN KIỂM] cũ về bão và mắt bão; bỏ ghi chú cũ về forecasters.
**Tác động test → ios-dev:** nhãn ô, câu chính ô, thứ tự và khoá ô giữ ở 01, 02, 04, 05 nên `KeyPointPicturesTests` (01 [1,3,4], 02 [1,3,4], 05 [1,2,3]) và `SK047FlowUITests` (01, 02, 05) không đổi. Bài 03 đổi chữ ý chính 2 ("Strong winds spin around a calm middle. We call it the eye.") nhưng vẫn ghép ô 3 "The eye"; [2,3,4] cần dev xác nhận bằng `validate --key-points` (ý 1 và 3 giữ nguyên). Chữ ô 02 "Tall things" đổi ví dụ nên ý 3 vẫn ghép ô 4.
**Tác động chủ đề khác:** *Đá và đất* (#6): bài 05 bỏ ví dụ "rain also wears soil away slowly" (chỗ nối bài 6 *Đá bị bào mòn*); không bài nào của #6 đang trỏ vào câu đó, pm cân nhắc có cần nối lại. Bài 05 w1–w3 vẫn trỏ ba bài đã có id. Không đổi từ vựng ảnh hưởng chủ đề khác.
**Bảng `non-concept-words-en.txt` (đề nghị cho dev, K14):** từ đời thường chỉ là nhãn ô, thẻ hoặc từ vựng extra: `spark` (02), `crop`, `store` (04), `steep`, `slope`, `mud` (05), `shadow`, `puddle` (01 nếu còn tính). Nếu dev đo vẫn > 3 ở 02, 04 hay 05 thì phần vượt chỉ gồm các từ này.
**Chưa chắc:**
1. 03 q3: giữ "lava" và "ash" làm đáp án sai (ý của chủ đề trước đặt sai chỗ, K11); tester xem có coi là filler.
2. 05 ý chính 2 vẫn dạng "A flash flood is …" (câu mô tả chính hiện tượng, không phải "X is called Y"); nếu `rubric_key_point_name` cảnh báo thì ghi miễn hoặc sửa thành "Rain water rushes down very fast. We call it a flash flood." (ý 2 ghép ô 2 vẫn được).
3. 02 q3, ghi chú cũ còn nhắc ví dụ "nóc nhà cao" đã bỏ khỏi ô (chỉ là ghi chú, không phải chữ trẻ đọc).
4. 03 bỏ ví dụ "cyclone, miền Trung" khỏi ô "Bão" nên G5 chỉ còn một ví dụ thế giới (hurricane gần châu Mỹ) trong ô; thẻ thưởng và q5 vẫn có cyclone và Việt Nam. Pm xem có đủ G5.
5. Thẻ thưởng, Chơi, ảnh không đổi nên chưa cần clip TTS mới ngoài các `explanation_*`, `hint`, `feedback`, ví dụ Học và câu ý chính 2 bài 03 đã đổi chữ.

### content-editor G (Não bộ, 08/12, nháp AI)
Đã sửa 4 bài `content/discoverer/nao-bo-va-giac-quan/01`–`04` và `_topic.md`; bài lưu kho `04-ngu-du-giac-va-doi-mu-bao-hiem.md` không đụng. Chưa chạy `ids`, `validate`, `terms`, `tts`, `build` (không có shell): mọi số "trượt sau", K14 tay và ghép ý chính (mô phỏng tay theo `tools/content-cli/src/validate/key-points.ts`) là **đếm tay**, dev đo lại bằng máy. Mỗi bài có `> Câu hỏi trục:` dưới `## Học`, dòng `> K1–K16 (SK-137, 08/12)` và ghi chú soát K5, K8, K10, K13 dưới `## Ý chính`; đếm từ tay mọi `explanation_*`, `hint`, `feedback` đã sửa (mỗi câu EN ≤ 10 từ).

| Bài | Bậc (nặng trượt) | Mức làm | Trượt trước → sau (tay) | K14 tay (từ) · máy HEAD → dự kiến |
| --- | --- | --- | --- | --- |
| 01 nao-dieu-khien-co-the | viết lại chữ (2: K1, K5) | ô 1 mở bằng việc bé làm, ví dụ ≤ 3, trục, giải thích q1, q3, q4, q6 | 5/16 → 0/16 | 3 (brain, skull, heartbeat) · 2 → 2 |
| 02 day-than-kinh-truyen-tin | viết lại chữ (K1, K5, K13, K14 máy; bản rà mẫu B2) | ý chính 1, ô 1, 3, 4, trục, Quiz q1–q6 (gợi ý, giải thích), bỏ 1 từ vựng | 8/16 (B2) + K14 máy 5 → 0/16 | 3 (nerve, message, spinal cord) · 5 → 4 (mosquito, scratch có lý do) |
| 03 giac-quan-gui-tin-ve-nao | viết lại chữ (nặng: K5, K8, K9 key-point, K10) + đổi 1 câu Khởi động | ý chính 1, 4 ô Học, w2, giải thích q1–q6, thẻ thưởng | 7/16 → 0/16 | 3 (sense, veins, taste buds) · 1 → 1 |
| 04 giac-quan-cua-con-vat | viết lại chữ (nặng: K5, K9 key-point, K14, K10 ở w2) + gỡ 1 từ vựng | cả 3 ý chính, 4 ô Học, giải thích Khởi động w1, w2, q1–q4, q6, từ vựng | 7/16 → 0/16 | 3 (whiskers, feelers, warmth) · 5 → 4 (owl có lý do) |

**Id bỏ (có lý do, K14):**
- bài 02: `backbone` `ce01c036-dfa3-42e0-9ee9-d3e5b676a2f2` (extra, từ thứ tư).
- bài 04: `sniff` `fb92c5fa-01e6-4025-ae62-c3f2e18fbe40` (core).
- Không bỏ `id:` nào khác.
**Version tăng:** `giac-quan-gui-tin-ve-nao` w2 (`43ff0d3b-f0d1-4883-969a-b10c55eb75b9`) 1 → 2 (hỏi điều khác: tốc độ tin thay cho gân xanh, vẫn Sai). Mọi khối khác giữ `version` (chỉ đổi chữ cùng nghĩa; không đổi đáp án, lựa chọn). `feelers` bài 04 đổi `tier` extra → core, giữ `id`.
**Khối mới `id:` trống:** không có.
**Ảnh mới:** không. **Ảnh gỡ / đổi chỗ → designer:**
- bài 02: gỡ `vocab.backbone` (dùng lại `q2_back`; `q2_back` vẫn là lựa chọn đúng của q2). Alt EN `spinal_cord` đổi "…inside the back".
- bài 03: câu w2 hình đổi sang `same_as day-than-kinh-truyen-tin.explore_nerves`; **hình gân xanh gốc chuyển từ `w2` sang `q2_veins`** (giữ đúng hình đã vẽ), `q3_veins` `same_as q2.q2_veins`. Grep `same_as` chéo chủ đề trước khi đổi.
- bài 04: gỡ `vocab.sniff` (`same_as explore_nose`; còn 3 chỗ). Alt EN hai hình bìa rừng (q1, giỏ `tray_dark`) "Trees at dusk" → "Trees in the evening" (chỉ alt).
- Ví dụ Học bớt: số chữ trong ô đổi nhưng ảnh ô giữ nguyên.
**`[CẦN KIỂM]` mới (pm cộng vào `cho-duy.md` mục 9):**
- 01: so sánh bộ não không bao giờ nghỉ như tiệm mở suốt đêm.
- 03: so sánh các tin từ ba giác quan như mảnh ghép (ô "Put together", giải thích q5); thẻ thưởng lưỡi "phủ đầy nụ vị giác" (bỏ "hàng nghìn").
- 04: so sánh mắt to đón ánh sáng như cửa sổ rộng (ô "Night eyes"); ria mèo cảm nhận làn gió như lông trên tay (ô "Special senses", giải thích q2). Ý "hố nhỏ cảm nhận hơi ấm" ghi "không có so sánh an toàn" (lối thoát K4, 1.1).
- 02: không so sánh mới (cố ý không dùng "đường xe" vì làm bé nghĩ tin đi chậm, trái q6).
**Tác động test → ios-dev:**
- `KeyPointPicturesTests` (`QuizWaveOneTests` ~603–635): `nao-dieu-khien-co-the` [1,2,4] giữ, `day-than-kinh-truyen-tin` [1,2,4] giữ (mô phỏng tay); **`giac-quan-cua-con-vat` [1,4,3] đổi thành [2,3,4]** (ba ý chính viết lại cho ghép ba ô 2, 3, 4; ý 3 cũ không ghép ô nào, 0 từ chung, là chỗ `key_point_picture` HEAD). Bài 03 [1,2,3] (không có trong bảng test, nếu cần thêm).
- Chữ đổi, khoá/cấu trúc giữ: bài 01 `SK071PackPlayThroughUITests` (giỏ → Thưởng), `SK079DiscovererSortUITests`, `DiscovererSortTests` (thẻ, giỏ, nhãn, đáp án không đổi); `SK047FlowUITests` :357 (bài 01) và :469 (bài 04: gợi ý q1 bài 04 không đổi; Tổng kết bài 04 đổi chữ ý chính). Gợi ý q1 **bài 01** đổi ("Remember the first picture in the lesson."; trước nói "In your head", máy báo `hint_reveals_answer`): test nào so chữ gợi ý q1 bài 01 thì sửa.
- Test đếm số ví dụ mỗi ô hay số thẻ từ: bài 01 ô 4, bài 02 ô 1, 4, bài 03 ô 1, 2, 3, bài 04 ô 2, 4 nay đều ≤ 3 ví dụ; bài 02 còn 3 thẻ từ (bỏ `backbone`), bài 04 còn 3 core + `owl` (bỏ `sniff`).
- `w2` bài 03 đổi chữ (id giữ, version 2): test nào so chữ "blue lines on your wrist" thì sửa.
**Tác động chủ đề khác:** không đổi gì ở *Hô hấp*. Chữ `backbone` không còn ở *Não bộ*; `_topic.md` "Để dành" giữ chỗ dạy xương sống ở *Bộ xương và cơ bắp*. Thẻ thưởng cá trê (bài 04) dùng lại "taste buds" của thẻ lưỡi (bài 03). Bài *Thời tiết* tính "đã học" sau *Não bộ*: từ *Não bộ* nay ít hơn hai (backbone, sniff), không thêm từ mới.
**Đề nghị cho dev (`non-concept-words-en.txt`, K14):** `scratch` (bài 02, động từ đời thường: nhãn thẻ Chơi, lựa chọn q3); nếu máy vẫn đếm `blocked nose` (bài 03, vocab extra) thì dòng nhiều từ `blocked nose` (là nhãn).
**Chưa chắc:**
1. Ghép ý chính 04 [2,3,4] tính tay (ý 1: smell, far, better → ô 2; ý 2: see, well, nearly, dark → ô 3; ý 3: feel, warmth → ô 4, điểm tối thiểu 2, sát ngưỡng); dev chạy `validate --key-points` để chắc cả bốn bài.
2. Bài 04 K5: trục "What can animals sense that we cannot?" ô cuối trả lời bằng rắn và ria mèo, không nhắc mũi hay mắt; tester xem có coi là trả lời đủ.
3. Bài 02 q4 "What carries Nam's brain message to his foot?" vẫn dạng "cái gì mang tin" (K11 nhẹ, ghi ở dòng tự chấm); bài 03 `veins` còn là lựa chọn sai q2, q3 dù ô Học không dạy (đáp án đúng không cần biết).
4. Bài 01 ô 1 câu chính là hai câu ngắn ("Touch your head. What is inside?"); nếu máy báo `rubric_lead_sentence` hay `rubric_sentence_length` thì sửa thành một câu hoặc miễn bằng `> K1:`.
5. Clip TTS mới nhiều: ý chính 02-1, 03-1, 04 (cả ba); chữ Học đổi ở cả bốn bài; w2 bài 03 (cả câu, gợi ý, giải thích); phần lớn `explanation_*` đã đổi; thẻ thưởng bài 03; nhãn thẻ Chơi bài 04 "Snake's heat holes" và `feedback` thẻ rắn. Số clip dev đếm sau `tts`.
6. Bài 01 Khởi động w2 vẫn có chữ "senses" (câu nền "We have five senses.", `prior_knowledge`); nếu máy đếm vào K14 bài 01 thì pm nhận như từ nền lớp một.

### designer 08/12 (ảnh Discoverer #4, #5)
**File đã sửa (5 file chọn ảnh, 1 file hình):** `content/images/discoverer/nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao.json`, `day-than-kinh-truyen-tin.json`, `giac-quan-cua-con-vat.json`; `content/images/discoverer/thoi-tiet-va-thien-tai/mua-mua-bao.json`, `nang-mua-gio-may.json`; đổi tên `content/images/own/nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao.w2.jpg` → `…giac-quan-gui-tin-ve-nao.q2.q2_veins.jpg` (cùng hình, không vẽ mới, không ảnh mới tải). Không đụng md.
- **Não bộ 03:** `w2` thôi là hình gân xanh, nay `same_as day-than-kinh-truyen-tin/learn.explore.explore_nerves`; hình gân xanh gốc (own) chuyển sang `q2.q2_veins`; `q3.q3_veins` `same_as q2.q2_veins` (trước trỏ `w2`). Không file nào ngoài bài 03 trỏ tới `w2` hay `q2_veins` của bài này (đã grep `same_as` cả content/images; các con trỏ tên `w2` ở bài 01, 02 là `w2` của bài họ).
- **Gỡ 4 khoá:** `nao-bo/day-than 02 vocab.backbone`, `nao-bo/cua-con-vat 04 vocab.sniff`, `thoi-tiet/mua-mua-bao 03 vocab.spin` và `vocab.calm`. Grep toàn bộ file chọn ảnh (cả Explorer *Cơ thể của em*, *Thời tiết và các mùa*, Discoverer *Sông hồ*, *Đại dương*, *Nước đóng băng*…) và md: **không chỗ nào trỏ tới bốn khoá này** (chúng chỉ là bên trỏ: `q2_back`, `explore_nose`, `q1_storm` của khung-long, `q6`), nên gỡ không làm mất ảnh nơi khác. Ảnh gốc `q2_back`, `explore_nose`, `q6`, `khung-long q1_storm` vẫn nguyên.
- **Alt "Trees in the evening":** khớp ở md 04:286 (q1) và 04:374 (giỏ `tray_dark`); file chọn ảnh không chứa alt.
- **`image_reuse_target_missing` bài 01 Thời tiết (`reward.big_cloud`):** phần file chọn ảnh làm xong: thôi `same_as be-mat-trai-dat/…/q2_cloud`, chép mục riêng cùng ảnh ("Cumulus congestus clouds", HO JJ, CC0 1.0, Commons), không crop như `q2_cloud` cũ. **Còn cảnh báo vì nó nằm ở md** (brief 01:698 "Dùng lại hình `q2_cloud` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`"; bài đó đã bỏ hình này khỏi md). → content-editor: đổi brief thành mô tả tự đứng (bỏ "Dùng lại…", giữ "Từ khoá tìm ảnh (EN): cloud white blue sky" và alt), hoặc trỏ `khung-long/khung-long-la-gi` `q2_sky`; tôi đã bảo đảm ảnh không phụ thuộc bài kia. (Các bài khác vẫn "Dùng lại `q2_cloud`" bài be-mat-trai-dat: `am-thanh-quanh-ta/02`, `cay-song-the-nao/01, 02`, `anh-sang-bong-va-cau-vong/08`; mục `q2.q2_cloud` ở json bài be-mat-trai-dat giữ nguyên, không đụng.)

**Kiểm (scratchpad, không ghi cache chung, không `fetch`):**
- Khoá md ↔ json (`imageRefs` của `slots.ts`), 9 bài đang dùng: **thiếu 0 do đổi này, con trỏ chết 0**, thừa 0 do đổi này (HEAD thừa 5 khoá `vocab.*`: nay hết). Còn lại là **nợ khay cũ có từ HEAD (đối chiếu bản HEAD, y hệt)**: thiếu 2 khoá nhóm `tray.tray_warmth` (Não bộ 04) và `tray.tray_cloud` (Thời tiết 02), tức ảnh đại diện giỏ, md brief "ảnh mới (SK-079)" chưa có mục; thừa `tray.*` mồ côi: 01 (`tray_fan`, `tray_rain`, `tray_clock`), 03 (`tray_rainbow`, `tray_butterfly`), 04 (`tray_turtle_shell`, `tray_egret_wings`), Thời tiết 01 (`tray_fan`, `tray_shower`, `tray_lamp`), 02 (`tray_fireflies`, `tray_white_cloud`, `tray_sun`), 03 (`tray_dark`, `explore_forecast`, `tray_leaves`, `tray_bend`, `q4.q4_storm`); không dọn vì `tray_dark` (own) còn được `nang-mua-gio-may q2.q2_clouds` mượn file, và `explore_forecast`… cần grep thêm; hai bài lưu kho không đụng.
- `images check` (bản `src/` chép ở scratchpad, markdown đọc ở `--min-app-version 0.4.0` vì bước 2 đọc mặc định 0.1.0 sẽ dừng ở lỗi schema bên dưới): **lệch khung 0 cả hai chủ đề**. HEAD → sau: Não bộ image_small 6 → 6, image_reused 16 → 15 (places 6 → 5, option_and_card 3, twice_in_run 7); Thời tiết image_small 0, image_reused 7 → 6 (places 5 → 4, twice_in_run 2). `image_small` còn là 6 ảnh mèo/ria (435, 410, 384, 538 px) nợ cũ; `twice_in_run` cũ (04 `q1_hen/q3_hen`, `q1_butterfly/q5_butterfly`, `q2_whiskers/tail/paws`, `w1_tongue/q4_tasting`, `w1_ear/q4_hearing`; 03 `q1_tongue/q3_tongue`, `q1_eye/q3_eye`; Thời tiết 03 `w2`/`q1_sea`, 04 `w2_lake`/`q5`) là chọn của content-editor, không do đổi này; "mỗi ảnh một lần trong lượt" chưa đạt ở các chỗ đó (nợ từ HEAD).
- **Ảnh thiên tai:** không đổi ảnh nào, không thêm ảnh người bị nạn.

**LỖI CHẶN, không phải của designer (→ content-editor / pm / dev):** `validate --min-app-version 0.4.0` chủ đề Não bộ và Thời tiết nay **1 lỗi schema mỗi chủ đề, bước 2 dừng**: `02-day-than-kinh-truyen-tin.md:581 /vocab` và `03-mua-mua-bao.md:670 /vocab` "## Từ vựng: cần ít nhất 4 từ (###), đang có 3" (sau khi bỏ `backbone`, `spin`, `calm`; `04-giac-quan-cua-con-vat` còn đủ 4 nhờ `owl`). Schema đòi ≥ 4 thẻ từ, K14 đòi ≤ 3 khái niệm: cách lô 2 làm (ho-hap 02 thêm `food_pipe`) là giữ thẻ thứ tư là từ thường (không tính K14, đưa vào `non-concept-words-en.txt`). Đề xuất: bài 02 thêm một thẻ extra từ thường (vd `scratch`, đã nằm trong đề nghị dev của content-editor G, hình dùng lại `arrange_scratch` hoặc `q3_*` có sẵn), bài Thời tiết 03 thêm một thẻ extra từ thường (vd `storm`, hình dùng lại `q1.q1_storm`… hoặc `explore_season`); hoặc dev hạ `minItems` còn 3 cho nhóm Discoverer. Khi thêm thẻ mới thì báo tôi để thêm mục `vocab.<từ>` (dùng lại) vào file chọn ảnh. Số `images check` ở trên đo trên bản chép có thẻ giả thứ tư (để đủ 4), nên 1–2 ảnh dùng lại có thể xê dịch khi thẻ thật vào.

**Dev, trước build:** `node tools/content-cli/src/cli.ts images fetch content/images/discoverer/nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao.json content/images/discoverer/thoi-tiet-va-thien-tai/nang-mua-gio-may.json` (file own đổi tên cần vào cache; `reward.big_cloud` là mục riêng, tải ảnh CC0 như `q2_sky`).

### dev pha A (08/12; chưa TTS, chưa build; swap đầu lượt 14,8 / 16 GB, free 1,2 GB)
(dev 08/12, `content-cli` có SK-135 K8; "trước" = mục `dev số trước` ở trên. Số "sau" đo trên cây làm việc lúc 08/12 chiều; `content/` chỉ chạm `ids` (không có id nào cần điền ở hai chủ đề này). Bản vá để đo (thêm một vocab giả vào hai bài) ở scratchpad `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk136-137/work/`, không đụng repo. Cùng lượt đo với pha A của SK-136, xem ticket đó cho phần Scientist.)

**LỖI CHẶN `validate` (2; → content-editor G, H / pm):** `--min-app-version 0.4.0` dừng ở bước 2 (content-schema), nên các cảnh báo theo luật tuổi/rubric của hai chủ đề chưa chạy trên bản thật:
1. `nao-bo-va-giac-quan/02-day-than-kinh-truyen-tin.md:581` `## Từ vựng` chỉ còn 3 từ (nerve, message, spinal cord), cần ≥ 4 (G bỏ `backbone`). K14 máy bài 02 đang 5 > 3, nên từ thứ tư cần là từ máy không đếm (ví dụ từ "đã gặp ở bài trước" như `brain`, hoặc từ thường).
2. `thoi-tiet-va-thien-tai/03-mua-mua-bao.md:670` `## Từ vựng` chỉ còn 3 từ (typhoon, eye, hurricane; H bỏ `spin`, `calm`). **Máy chưa bao giờ đếm `spin`, `calm`:** K14 máy bài 03 ở HEAD là 2 (typhoon, hurricane), không phải 6 như tay đếm. Khôi phục một trong hai (hoặc từ khác không đếm) giải được lỗi và K14 vẫn 2.
Số "sau" bên dưới là **dự báo khi hai lỗi trên được sửa** (đo trên bản vá có thêm một vocab giả mỗi bài; đã loại các cảnh báo do vocab giả gây ra).

**`ids`:** 0 id mới (`ids` đọc 6 + 8 file, "không có id trống"). **`git diff` dòng `-id:`:** Não bộ 2, đúng danh sách G: `backbone` `ce01c036-dfa3-42e0-9ee9-d3e5b676a2f2` (02), `sniff` `fb92c5fa-01e6-4025-ae62-c3f2e18fbe40` (04). Thời tiết 2, đúng danh sách H: `spin` `e96d8f22-3316-4f4b-bf82-fbf5e79c5ea7`, `calm` `2c300bde-f431-4efd-8c4c-61ec018289c0` (đều bài 03); `hurricane` `787cded8…` còn nguyên. **Không dòng `-id:` nào ngoài danh sách**, không dòng `+id:`.

**Cảnh báo theo mã, trước (HEAD) → sau (dự báo, bản vá):** Não bộ tổng 24 → 21, Thời tiết 28 → 22.
| mã | Não bộ trước → sau | Thời tiết trước → sau |
| --- | --- | --- |
| `rubric_axis_question` | 4 → 0 | 5 → 0 |
| `rubric_key_point_name` (K8) | 0 → 0 | 0 → 0 |
| `rubric_lead_sentence` | 1 → 0 | 4 → **3** |
| `rubric_number_density`, `rubric_sentence_length` | 0 → 0 | 0 → 0 |
| `rubric_term_ceiling` | 2 → **2** | 2 → **2** |
| `read_paragraph_chars`, `hint_too_long` | 0 → 0 | 0 → 0 |
| `age_words_en` (**trần Discoverer 10 từ**, không phải 15) | 0 → **3** | 0 → 0 |
| `key_point_picture` | 2 → 0 | 1 → **1** |
| `hint_reveals_answer` / `hint_names_position` | 1 → 0 / 0 → **2** | 0 / 0 |
| `alt_words_en` | 4 → 4 | 0 → 0 |
| `image_reuse_target_missing` | 0 → 0 | 1 → 1 (`01:698`, có từ HEAD) |
| `md_needs_check`, `topic_*` (5 mã) | 5, 5 → 5, 5 | 6, 9 → 6, 9 |
Số miễn bằng `>`: toàn kho 11, y như HEAD; hai chủ đề không thêm lệnh miễn. Toàn kho `validate` hôm nay 4 lỗi (hai lỗi trên + hai lỗi `plates` của SK-136; cộng lỗi vocab < 4 của bài 06 Scientist ẩn sau đó) nên số cảnh báo toàn kho (1173, HEAD 1305) chưa đủ.

**file:dòng còn lại:**
- `age_words_en` (3, mỗi câu 11 từ, trần 10): `nao-bo-va-giac-quan/03-giac-quan-gui-tin-ve-nao.md:486` q4 explanation_correct "Her skin felt soft fur, so her brain knew: a kitten."; `04-giac-quan-cua-con-vat.md:63` warmup explanation_correct "Your ears hear the rain, even when your eyes are shut."; `04…:378` q1 explanation_correct "An owl's big eyes catch more light, so it sees well." (→ G sửa trước TTS, không miễn; G ghi "≤ 10 từ" nhưng máy đếm 11).
- `hint_names_position` (mới, 2 dòng, K10/SK-084): `01-nao-dieu-khien-co-the.md:386` (EN "Remember the first picture in the lesson.") và `:387` (VI "hình đầu tiên"): app xáo thứ tự nên gợi ý không được gọi vật theo vị trí; thay bằng tên vật hay điều nhìn thấy (→ G). Thay cho `hint_reveals_answer` ở HEAD.
- `rubric_term_ceiling` (Não bộ 2): `02:199` (K14 máy 5 sau khi trừ vocab giả: nerves, message, mosquito, scratches, spinal cord); `04:233` (4: warmth, feelers, owl, whiskers).
- `rubric_lead_sentence` (Thời tiết 3): `02-giong-sam-va-set.md:166` (câu chính ô đầu có `thunderstorm`); `04-lu-lut-va-han-han.md:192` (ô đầu có `flood`); `05-sat-lo-dat-va-lu-quet.md:163` (ô đầu có `steep`). `rubric_term_ceiling` (Thời tiết 2): `04:259` (4: flood, drought, crop, store); `05:31` (5: landslide, flash flood, steep, roots, slope).
- `key_point_picture` (1): `thoi-tiet-va-thien-tai/01-nang-mua-gio-may.md:27` ý chính 1 chỉ chung 1 từ ("sunny") với ô 1; bốn ô cùng điểm 1; H không đụng ý này (giữ từ HEAD). Sửa ý 1 cho chung ≥ 2 từ với ô "Sunny", hoặc câu chính ô 1.
- `hint_too_long`, `read_paragraph_chars`: **0**.

**K14 máy (`terms`, trần 3), trước → sau:** Não bộ 01: 2 → 2 (in charge, heartbeat; brain, skull "đã gặp") · 02: 5 → **5 (!)** (nerves, message, mosquito, scratches, spinal cord) · 03: 1 → 1 (blocked nose) · 04: 5 → **4 (!)** (warmth, feelers, owl, whiskers). Thời tiết 01: 3 → 3 (weather, shadow, puddle) · 02: 3 → 3 (lightning, thunderstorm, spark) · 03: 2 → 2 (typhoon, hurricane) · 04: 4 → **4 (!)** (flood, drought, crop, store) · 05: 5 → **5 (!)** (landslide, flash flood, steep, roots, slope). **Vượt trần 4 bài** (nao 02, 04; thoi 04, 05).
Máy đếm mà content-editor không đếm: nao 01 `in charge` (G tay đếm brain, skull, heartbeat; máy coi brain, skull đã gặp) · nao 02 `mosquito`, `scratches` (nhãn thẻ Chơi/lựa chọn; G dự kiến 4 "có lý do", máy 5) · nao 03 `blocked nose` (G đếm sense, veins, taste buds; máy không đếm ba từ này) · nao 04 `owl` (vocab; G "có lý do") · thoi 01 `shadow`, `puddle` (H tay 1) · thoi 02 `spark` (H đếm `electricity` mà máy không đếm) · thoi 03 H tay 3 (có `eye`) nhưng máy 2 (`eye` là nhãn/từ thường) · thoi 04 `crop`, `store` (H tay 2) · thoi 05 `steep` (nhãn ô), `slope` (H tay 3).

**Danh sách từ thường (`non-concept-words-en.txt`; pm giao `scratch`, `crop`, `store`, `mud`, `puddle`): KHÔNG thêm từ nào, tệp không đổi (nên không chạy `test/terms.test.ts`, `tsc`).** Lý do (grep kho): cả năm đều là khối `### <từ>` ở bài nào đó: `scratch` ở `da-va-dat/03-da-nao-cung-hon.md:573`; `crop` ở `thoi-tiet-va-thien-tai/04:668`; `store` ở `thoi-tiet-va-thien-tai/04:679` và `cay-song-the-nao/09-cay-thich-nghi-voi-noi-kho.md:610`; `mud` ở `thoi-tiet-va-thien-tai/05:697` và `explorer/noi-song-tren-trai-dat/04-rung-ngap-man-va-dam-lay.md:539`; `puddle` ở `thoi-tiet-va-thien-tai/01:661`, `nuoc-doi-dang/05-nuoc-bay-hoi.md:636`, `explorer/thoi-tiet-va-cac-mua/04-mua-mua-va-mua-kho.md:529`. Một dòng một từ sẽ miễn luôn ở chỗ chúng là từ vựng được dạy, và không có nhãn nhiều từ nào để dùng dòng cụm. Hệ quả nếu pm vẫn muốn miễn: nao 02 → 4, thoi 04 → 2, thoi 05 vẫn 5 (steep, slope không nằm trong danh sách pm giao). Cách khác ở mức bài: pm nhận lý do ở dòng tự chấm, hoặc editor đổi nhãn (mosquito, scratches, steep) / ví dụ.
Chạy lại `terms` cả nhóm Discoverer (97 bài) so file HEAD: **không bài ngoài lô nào đổi K14** (chỉ nao 04: 5 → 4); số bài vượt trần 25 → 25. (Scientist: một bài ngoài lô tăng, xem SK-136.)

**Ghép ý chính (`--key-points`; `*` = sát ngưỡng, điểm thắng ≤ 2 hoặc ô khác bằng điểm):**
| Bài | ý 1 → ô (điểm) | ý 2 | ý 3 | Mảng `KeyPointPicturesTests` (~603–635) | so HEAD |
| --- | --- | --- | --- | --- | --- |
| nao 01 | 1 (2)* | 2 (4) | 4 (2)* | [1,2,4] khớp | ô giữ (điểm ý 1: 4 → 2) |
| nao 02 | 1 (5) | 2 (4) | 4 (5) | [1,2,4] khớp | ô giữ |
| nao 03 | 1 (6) | 2 (6) | 3 (4) | không có dòng ([1,2,3] mặc định) khớp | giữ ô; `key_point_picture` HEAD hết |
| nao 04 | **2 (3)*** | **3 (4)** | **4 (2)*** | [1,4,3] **LỆCH** → [2,3,4] | **cả ba ý đổi ô** (đúng tay G); hết `key_point_picture` |
| thoi 01 | 1 (1)* hoà bốn ô | 3 (3) | 4 (5) | [1,3,4] khớp | giữ, vẫn `key_point_picture` |
| thoi 02 | 1 (4) | 3 (4) | 4 (6) | [1,3,4] khớp | giữ |
| thoi 03 | 2 (4) | 3 (8) | 4 (5) | [2,3,4] khớp | giữ (ý 2: 6 → 8 từ chung, đúng H) |
| thoi 04, 05 | 1 (6), 1 (7) | 2 (5), 2 (7) | 3 (4), 3 (5) | không có dòng ([1,2,3]) khớp | giữ |
→ ios-dev: dòng `nao-bo-va-giac-quan/giac-quan-cua-con-vat` đổi thành [2, 3, 4] (và bỏ chú thích "Weak but not wrong" về ý 3 ~629–631).

**Ước lượng clip mới (so chuỗi Spoken bản mới với HEAD cùng chủ đề, chuỗi duy nhất, cận trên; bài lưu kho loại):** Não bộ EN ≈ **79** (tổng 452) / VI ≈ **73** (tổng 449); Thời tiết EN ≈ **81** (594) / VI ≈ **79** (594). Theo cache `content/.audio/index.json` chưa có: Não bộ 82 EN / 77 VI, Thời tiết 88 EN / 85 VI. Hai chủ đề ≈ 160 EN / 152 VI (so HEAD) hay 170 / 162 (theo cache); với Scientist #3 (170 / 169) cả lô ≈ 330 EN / 321 VI.

### tester chấm lại rubric (08/12, trước TTS)
Kết luận: **PHẢI SỬA.** Hai chủ đề không còn trượt tiêu chí nặng về chữ ở *Não bộ* 02, 04 và *Thời tiết* 03 (đều đạt K1–K16 nặng, có góp ý nhẹ), nhưng: (1) 2 lỗi chặn `validate` (vocab < 4: `nao 02`, `thoi 03`); (2) **`thoi 05` trượt K14 (nặng: máy 5 > 3, `steep`, `slope` pm đã loại khỏi danh sách từ thường) và K8 (ý chính 2 dạng "A flash flood is …")**; (3) 3 `age_words_en` mới (luật pm: sửa trước TTS); (4) 1 `key_point_picture` ở `thoi 01:27` (tiêu chí nghiệm thu đòi 0). Chưa chạy `tts`/`build`; không sửa `content/`; không simulator. Chỉ đọc + `validate --key-points` + `terms`; đo cả trên cây thật và bản chép có vocab giả (scratchpad `.../scratchpad/cr/`, kết quả `.../scratchpad/v2-nao-bo-va-giac-quan.txt`, `v2-thoi-tiet-va-thien-tai.txt`; trùng số liệu dev pha A).

**Số máy (khớp dev pha A).**
- `validate` cây thật: **2 lỗi** (`nao-bo-va-giac-quan/02-day-than-kinh-truyen-tin.md:581` vocab 3 < 4; `thoi-tiet-va-thien-tai/03-mua-mua-bao.md:670` vocab 3 < 4), dừng ở bước 2 nên `rubric_*` thật chưa in. Bản vá: *Não bộ* 0 lỗi, 21 cảnh báo; *Thời tiết* 0 lỗi, 22 cảnh báo (cả hai có `topic_*`, `md_needs_check`, `alt_words_en` từ HEAD).
- `rubric_axis_question` 0 · `rubric_key_point_name` 0 · `rubric_number_density` 0 · `rubric_sentence_length` 0 · `hint_too_long` 0 · **`age_words_en` 3** (`nao 03:486`, `nao 04:63`, `nao 04:378`, mỗi câu 11 từ, trần 10) · **`key_point_picture` 1** (`thoi 01:27`) · **`hint_names_position` 2** (`nao 01:386`, `387`, "first picture") · `rubric_lead_sentence` 3 (`thoi 02:166` `thunderstorm`, `thoi 04:192` `flood`, `thoi 05:163` `steep`) · `rubric_term_ceiling` 4 (`nao 02`, `nao 04`, `thoi 04`, `thoi 05`).
- `terms` (trần 3): nao 01..04 = 2·**5**·1·**4**; thoi 01..05 = 3·3·2·**4**·**5**. Không có dòng `> K<số>:` hay tên mã `rubric_*` trong 9 bài (grep): không lệnh miễn vô tình (và K14 vốn không miễn được bằng `>`).

**Xác nhận K14 ở mức bài (đã đọc; pm quyết "tester xác nhận bằng đọc"):**
- `nao 02` `mosquito` (ví dụ ô 2, thẻ Chơi, lựa chọn q3 `02:420`, `430`), `scratches` (nhãn thẻ Chơi "Hand scratches", lựa chọn q3 "your hand scratches"): tên con vật và động từ đời thường; **không câu Quiz nào hỏi chúng như khái niệm** → nhận. Tính cả `nerve`, `message`, `spinal cord` thì bài còn 3. Việc còn lại: dev nói không thêm `scratch` vào `non-concept-words-en.txt` được (từ này là khối vocab ở bài khác); máy vẫn báo 5, nên pm ghi "nhận ở mức bài" (không có lối miễn bằng `>` cho K14).
- `nao 04` `owl` (vocab extra; q1 đáp án "con nào nhìn rõ khi trời gần tối", không phải câu định nghĩa → tên) → nhận. Còn warmth, feelers, whiskers = 3.
- `thoi 04` `crop`, `store`: chỉ là ví dụ (04:219, 259) và vocab tier extra, Quiz không hỏi → nhận như từ thường; còn flood, drought = 2.
- **`thoi 05` KHÔNG nhận:** `steep`, `slope` pm đã loại ("không thêm… máy đếm thì tính vào K14, vượt trần thì viết lại chữ"). Máy 5 (landslide, flash flood, steep, roots, slope).

**Não bộ 02 `day-than-kinh-truyen-tin` (K1–K16): đạt tiêu chí nặng; một lỗi chặn; góp ý nhẹ.**
- **Lỗi chặn, `02:581`:** `## Từ vựng` còn 3 (nerve, message, spinal cord) sau khi bỏ `backbone`; schema đòi ≥ 4. Từ thứ tư không được thêm K14 (đã có `brain`, `skull` "đã gặp" ở bài 1; hoặc từ thường): thêm vocab `brain` (ảnh dùng lại `nao-dieu-khien-co-the`) là cách rẻ nhất; **không** khôi phục `backbone` (máy đếm).
- K12 (nhẹ), `02:464`: q4 hint "Think of the thin threads that reach your toes." gần như câu chính ô 1 (định nghĩa đáp án); đổi sang cảnh ("Think how a message from your brain reaches your toes").
- K13 (nhẹ), `02:572`: q6 `explanation_correct` "Nerve messages beat a blink, even from your toes." chép ý chính ba, không có vì/nên; nối với `explanation_wrong` ("so") là đủ.
- K2/K15/K10 (nhẹ), `02:164`: ví dụ hai ô 1 "a thick bundle runs down your back" thêm một sự kiện (tuỷ sống); tên `spinal cord` chỉ có ở thẻ từ vựng và giải thích q2 (02:~480), không ở ô Học: bé học một từ mà chữ trong bài không dùng. Chấp nhận (G đã ghi), nhưng nếu pm muốn chặt, bỏ `spinal cord` khỏi q2 hoặc thêm vào ví dụ.
- K1 (góp ý): ô 1 mở bằng lời tả "Thin threads run all over your body." (K3 đạt) nhưng chưa là điều bé đã thấy; ví dụ "all the way to your toes" gỡ được.
- Đạt: **K5** (trục `02:140`; ví dụ ba ô 1 "so, who tells your brain about a mosquito?" là câu hỏi dẫn, VI cũng là câu hỏi; ô cuối "Very fast" trả lời "so fast"), **K8** (ý 1 "Thin threads run all over your body. We call them nerves.": che `nerves` còn ý; ý 2, 3 không "X is called Y"), K6, K9, **K10** (q1 ← ô 2; q2 ← ô 1 ví dụ 2; q3 ← ô 2, 3; q4 ← ô 1, 3; q5 ← ô 1 "toes", ô 4; q6 ← ô 4), K11 (q4 dạng "cái gì mang tin": G ghi, một câu; trong trần hai), K13 (q1, q3, q4, q5 có so/nên), K14 = 3 + hai từ nhận, K15 (≤ 3 ví dụ mỗi ô), K16 (không số).

**Não bộ 04 `giac-quan-cua-con-vat` (K1–K16): K5 ĐẠT (trả lời nghi vấn của G); đạt tiêu chí nặng; 2 `age_words_en`.**
- **K5 (đạt), `04:146`, ô cuối `04:220`–`236`:** trục "What can animals sense that we cannot?"; ô cuối "Special senses" nói đúng điều trục hỏi (rắn cảm nhận hơi ấm, muỗi tìm da ấm, ria cảm nhận làn gió: những thứ người không cảm thấy); ô 2, 3 (mũi, mắt) là "tinh hơn mình", không phải "mình không có", nên không cần nhắc lại ở ô cuối. Ví dụ ba ô 1 (`04:178`) là câu hỏi dẫn, VI cũng hỏi. Góp ý nhẹ: ví dụ `04:178` "so, who senses more than we do?" lệch chữ với trục ("cannot"); đổi "so, who senses things we cannot?".
- **`age_words_en` (3 → nặng theo luật pm, không miễn), `04:63`** (warmup explanation_correct "Your ears hear the rain, even when your eyes are shut." 11 từ) và **`04:378`** (q1 "An owl's big eyes catch more light, so it sees well." 11 từ). Rút ≤ 10 từ ("Ears hear rain, even with eyes shut."; "Big eyes catch more light, so owls see well.").
- K2/K15 (nhẹ), `04:233`: ô 4 ôm hai ý (hơi ấm: rắn, muỗi; làn gió: ria) và `whiskers` (từ core, đáp án q2 `04:425`) chỉ xuất hiện ở ví dụ ba, không nói là ria mèo; q2 hỏi "A cat feels the air move with its {1}" nên bé phải suy "cat". Thêm "cat" vào ví dụ ba ("a cat's whiskers feel air move in the dark, like arm hairs"), hoặc tách ý chính ba (đã gộp hai ý, K9).
- K12 (nhẹ), `04:376`: q1 hint "Think of an animal that hunts at night." chính là định nghĩa của đáp án cú; đổi sang cảnh quen ("Think of an animal awake at night").
- Đạt: K1 (ô 1 nhắc lại năm giác quan), K3, **K4** (cửa sổ rộng, lông trên tay; "hố cảm nhiệt" có dòng lối thoát), **K8** (ba ý 8·8·10 từ, không "X is called Y"; ghép [2,3,4] 0 `key_point_picture`), K9, **K10** (q1 ← ô 3; q2 ← ô 4 ví dụ 3; q3 ← ô 2; q4 ← ô 3 ví dụ 2; q5 ← ô 4; q6 ← ô 2; w1–w3 ôn bài trước/`recall_from`), K11 (hai câu "định nghĩa → tên" ở lượt: q2 và q1 không phải), **K13** (q1, q2, q4, q5 có so/like; q3, q6 nêu đủ), K14 = 3 + `owl` nhận, K15, K16.

**Thời tiết 03 `mua-mua-bao` (K1–K16, bài "dựng lại" từ B3): đạt K1–K16; một lỗi chặn; nhẹ K11.**
- **Lỗi chặn, `03:670`:** vocab còn 3 (typhoon, eye, hurricane). Máy không đếm `spin`, `calm` (K14 máy 2) nên khôi phục một trong hai làm từ thứ tư không tăng K14 (dev đề xuất; tester đồng ý). Nếu khôi phục, giữ `id` cũ (`e96d8f22…` hoặc `2c300bde…`) và `version` `new_words` đúng quy ước.
- K11 (nhẹ), `03:542`, `03:560`: q3 lựa chọn sai "lava", "volcano ash" cho câu "What can a typhoon bring?" là lấp chỗ (không bé nào nghĩ bão mang dung nham); G/H hỏi "filler?": **có**, ghi nhận nhẹ. Lấy ý bé có thể tin thật ("snow", "an earthquake") hoặc ý của bài đặt sai chỗ ("lightning only"); đổi lựa chọn thì ảnh `q3_lava`, `q3_ash` kéo theo.
- Đạt (bản dựng lại): **K1** (ô 1 mở bằng ngày mưa gió quen; ví dụ một "like rainy, windy days"), **K3** (mắt bão: tả "calm middle" rồi "We call it the eye"), **K4** (hơi nước bốc từ nồi; tâm đứng yên của bánh xe quay; mỗi so sánh có `[CẦN KIỂM]`), **K5** (trục `03:146`, hai vế; ví dụ ba ô 1 "so where do typhoons start?"; ô cuối "Over land" trả lời vế "vì sao yếu dần", ví dụ hai "land has no warm water to feed it"), **K8** (ý 2 "Strong winds spin around a calm middle. We call it the eye.": che `eye` còn ý), K9, **K10** (q3 "big waves" nay có ở câu chính ô 1; q4 ← ô 4 ví dụ 2, 3; q5 ← ô 1 ví dụ 2; q6 ← ô 3 ví dụ 3 và ô 4 ví dụ 1; w1–w3 `recall_from`), K13 (q1–q6 có so/because), K14 máy 2 (+ `eye`), K15, K16 (không số). Ô "Cùng người lớn" (G3, soi theo luật lô): câu chính 8 từ, ví dụ ≤ 6 từ, không dọa, giữ K6/K9; **không câu Khởi động/Quiz nào hỏi an toàn** (đã đọc cả 3 + 6 câu). `key_point_picture` 0 ([2,3,4] giữ).

**Thời tiết 05 `sat-lo-dat-va-lu-quet` (K1–K16): trượt K14 và K8 (nặng); nhẹ K10, K11, K13.**
- **K14 (nặng), `05:31` (máy), `05:163`, `05:168`, `05:213` và vocab `slope`:** máy 5 > 3: landslide, flash flood, **steep**, roots, **slope**. pm đã quyết không thêm `steep`, `slope` vào danh sách từ thường ("vượt trần thì viết lại chữ"); H đếm tay 3 và đề nghị thêm hai từ này, đề nghị đã bị từ chối. `steep` nằm ở ý chính 1 (`05:27`), câu chính ô 1 (`05:163`, cũng là chỗ `rubric_lead_sentence`), ví dụ 1 (`05:168`), nhãn ô 4 (`05:213`), q1, q3, q4 và nhiều feedback. Hướng (chọn một, pm quyết): (a) viết lại bằng "high", "tilted" ("Heavy rain can make a hillside slide down", nhãn "Tilted land"), bỏ vocab `slope`; hoặc (b) pm đảo quyết định, nhận `steep` là tính từ thường (tester đồng ý: tính từ quen với bé 7–9 tuổi) và bỏ riêng vocab `slope` (khi đó 3 + `slope` đã bỏ = landslide, flash flood, roots, đạt). Dù chọn (a) hay (b), phải bỏ vocab `slope` (extra, ảnh/ghi chú kéo theo).
- **K8 (nặng), `05:29` (ý chính 2) và `05:449` (câu q2 dùng đúng câu này):** "A flash flood is rain water rushing down very fast." thuật ngữ đứng **trước** phần tả (mục 6.2: "thuật ngữ đứng sau phần tả"). Phép thử phụ (che thuật ngữ) vẫn còn nghĩa nên máy `rubric_key_point_name` không báo; tester xếp nặng vì luật "ý trước, tên sau" mà bản đạt của lô 2 dùng ("Very old bones and teeth are found in rock. We call them fossils."). Sửa: "Rain water rushes down very fast. We call it a flash flood." (ghép ý 2 ↔ ô 2 giữ: còn rain, water, rush, down, fast, flash, flood). Cùng khuôn "X is <mô tả>" ở `thoi 02:29` ("Lightning is a giant spark of electricity.") và `thoi 04:30` ("A drought is a long time with too little rain."): **nhẹ**, che thuật ngữ còn ý; pm quyết có đổi hàng loạt không.
- K10 (nhẹ), `05:599`: q5 "A flash flood can rush down on a sunny day." (Đúng) cần ý "mưa ở nơi xa" của bài bốn; ô Lũ quét cố ý không nói (G/H ghi "để bé tự nối"). Câu hỏi là câu chuyển giao DOK 2 nên chấp nhận, nhưng rubric K10 đòi điều ô nói: thêm vào ví dụ một ô 2 "rain far up the mountain rushes into valleys" để ô có chữ "far up". K10 (nhẹ), `05:559` giải thích q4 "narrow streams" (ô nói "valleys").
- K11 (nhẹ), `05:513`, `05:531`: q3 (một đáp án đúng) lựa chọn sai "flat rice fields", "calm lakes" là lấp chỗ (không bé nào nghĩ sạt lở ở hồ); đổi lấy "a gentle hill", "a flat road under heavy rain" (ý bé có thể nghĩ thật).
- K13 (nhẹ), `05:502`, `05:559`: q3, q4 `explanation_correct` ("Soaked soil slides down steep land…", "Rain rushes down steep land into narrow streams first.") lặp lại ô, không vì/nên.
- Đạt: K1 (ô 1 nhắc Explorer; machine `05:163` do `steep`), **K3** (landslide, roots đứng sau lời tả), **K4** (bọt biển ướt; rễ như tấm lưới), **K5** (trục `05:142`, hai vế "khi nào và ở đâu"; ví dụ ba ô 2 "so what holds the soil in place?" là câu hỏi dẫn; ô cuối "Steep places" trả lời cả hai vế, ví dụ ba "after typhoon rain or long rainy seasons"), K9, K10 (q1, q3, q6 đạt), K13 (q1, q2, q5, q6), K15 (ô 4 ba ví dụ thế giới + một Việt Nam theo G5), K16 (không số). Ô "Cùng người lớn" đạt K6/K9, không dọa, không câu Quiz hỏi an toàn.

**Soát nhanh 5 bài còn lại (nao 01, 03; thoi 01, 02, 04):**
- **K5 đạt cả năm** (trục có; ≥ 1 câu hỏi dẫn ở ô; ô cuối trả lời): nao 03 ô 4 "Nose and taste" (`03:183`–`190`: "then pho tastes plain" trả lời "How does your brain know what you taste?"); thoi 01 ô 4 "Cloudy" ví dụ ba "wind moves clouds, so weather changes" trả lời trục (K5 nhẹ: câu chính ô cuối nói mây gồm giọt nước, chưa trả lời "điều gì làm thời tiết đổi"; đưa ý ví dụ ba lên câu chính hoặc đổi trục); thoi 02 ô 4 "Tall things"; thoi 04 ô 4 "Two seasons" ví dụ một "flood: too much water; drought: too little".
- **K8:** ba ý chính cả năm bài đạt, trừ khuôn nhẹ "X is <mô tả>" đã nói ở thoi 05; `rubric_key_point_name` 0.
- **K10:** quét từ lạ trong Khởi động/Quiz so với Học: không phát hiện chữ ngoài bài đáng ngại (nao 01 q4 "pedal", thoi 01 q3 "chillies, rice" là cảnh đời thường; thoi 02 q5 "sweater's crackle" có ở ô 2 ví dụ 2).
- **K13 (nhẹ):** `explanation_correct` DOK 2–3 chỉ nêu sự kiện, không vì/so sánh: `nao 01` q5 (coconut), `thoi 01` q3, q4 (`01:473`, `530`), `thoi 04` q3, q4, q5 (`04:483`, `539`, `588`: q5 "A lake keeps its water in place; floods spill over." chép ví dụ), `thoi 03` q3, q5 (`03:515`, `627`), `thoi 05` ở trên. Sửa theo mẫu "…, so …".
- **`key_point_picture` thoi 01 (nặng theo tiêu chí nghiệm thu = 0), `thoi 01:27`:** ý 1 "Outside, the weather can be sunny, rainy, windy or cloudy." chỉ chung 1 từ ("sunny") với ô 1; bốn ô cùng điểm 1 (app lấy ô 1 nhưng bảng báo `no_shared_words`). Sửa ý 1 cho chung ≥ 2 từ với ô "Sunny" ("On sunny days, the sun warms the ground and air.") hoặc đổi câu chính ô 1 (ví dụ ý 1 "The weather can be sunny, warm, rainy or windy."; nhớ `KeyPointPicturesTests` `nang-mua-gio-may` [1,3,4]).
- `nao 01:386`–`387` `hint_names_position` (nhẹ nhưng mới): "Remember the first picture in the lesson." app xáo thứ tự; thay bằng điều nhìn thấy ("Remember the picture of a head with a brain inside") rồi kiểm không còn `hint_reveals_answer`.
- Đạt K11 (nao 03, thoi 02) trừ ghi chú; K14 máy nao 01 = 2, nao 03 = 1, thoi 01 = 3 (weather, shadow, puddle; `shadow`, `puddle` còn tính, sát trần), thoi 02 = 3 (lightning, thunderstorm, spark).

**Cần sửa trước TTS (theo thứ tự):**
1. (chặn, G/H) vocab ≥ 4: `nao 02:581` (thêm `brain` hoặc từ không đếm), `thoi 03:670` (khôi phục `spin` hay `calm`, giữ `id` cũ).
2. (nặng) `thoi 05`: K14 (bỏ vocab `slope`; viết lại `steep` hoặc pm nhận `steep`) và K8 ý chính 2 (`05:29`, `05:449`).
3. (luật pm, không miễn) `age_words_en` 3: `nao 03:486`, `nao 04:63`, `nao 04:378` ≤ 10 từ.
4. (nghiệm thu) `key_point_picture` `thoi 01:27`; `hint_names_position` `nao 01:386`–`387`.
5. pm ghi "nhận ở mức bài" (không miễn được bằng `>`): `mosquito`, `scratches` (nao 02), `owl` (nao 04), `crop`, `store` (thoi 04).
6. (nhẹ) K11 `03:542`, `560`, `05:513`, `531`; K12 `02:464`, `04:376`; K13 các dòng trên; K10 `05:599`; K2/K15 `04:233`.
Sau khi sửa: tester chấm lại `thoi 05` (và `nao 02`, `thoi 03` nếu vocab đổi), chạy lại `validate --key-points` và `terms` hai chủ đề; dev chạy lại `terms` cả nhóm Discoverer nếu thêm `brain`/`spin`/`calm`.

### content-editor G vòng 2 (08/12, nháp AI)
Sửa 3 bài và không đụng `_topic.md`. Chưa chạy `validate`, `terms`, `ids` (không có shell); đếm từ bằng tay từng câu đã sửa, mỗi câu ≤ 10 từ EN. Khối `brain` mới có `id:` trống nên **dev chạy `content-cli ids`** để điền.
1. **(chặn)** `nao 02` mục `## Từ vựng` (sau `spinal_cord`, ~dòng 617): thêm `### brain` (`tier: extra`, `id:` trống, "Your brain reads every message from your body.", hình dùng lại `nao-dieu-khien-co-the/q2_brain`). Còn 4 thẻ (nerve, message, spinal cord, brain); không khôi phục `backbone`. `brain` đã học ở bài một nên K14 máy không đếm thêm. Có ghi chú ở cuối mục.
2. **`age_words_en` (≤ 10 từ):** `nao 03:486` "Her skin felt soft fur, so her brain knew: a kitten." (11) → "Her skin felt soft fur, so she knew: a kitten." (10); `nao 04:63` "Your ears hear the rain, even when your eyes are shut." (11) → "Ears hear rain, even with eyes shut." (7); `nao 04:378` "An owl's big eyes catch more light, so it sees well." (11) → "Big eyes catch more light, so owls see well." (9).
3. **`hint_names_position`, `nao 01:386`–`387`:** "Remember the first picture in the lesson." / "hình đầu tiên" → "Think of what a helmet keeps safe." (7) / "Em nghĩ xem mũ bảo hiểm che chở bộ phận nào nhé." Không nói "head"/"đầu" nên không lộ đáp án; **dev kiểm không có `hint_reveals_answer`**.
4. **Góp ý nhẹ:**
   - K12 `nao 02:464` hint q4 "Think of the thin threads that reach your toes." → "Think how a message from your brain reaches your toes." (10).
   - K12 `nao 04:376` hint q1 "Think of an animal that hunts at night." → "Think of an animal awake at night." (7).
   - K13 `nao 02:572` q6 `explanation_correct` "Nerve messages beat a blink, even from your toes." → "Nerve messages beat a blink, so even toes feel fast." (10).
   - K13 `nao 01` q5 `explanation_correct` "A coconut's hard shell guards the soft inside." → "Hard shells guard the inside, so coconuts match skulls." (9).
   - K2/K15 `nao 04:233` ví dụ ba ô 4 "in the dark, whiskers feel air move, like arm hairs" → "a cat's whiskers feel air move, like arm hairs" (9; thêm "cat", bỏ "in the dark" cho đủ trần 10 từ; ý "tối" còn ở câu chính ô 4).
   - K5 `nao 04:178` ví dụ ba ô 1 "so, who senses more than we do?" → "so, who senses things we cannot?" khớp chữ trục.
   - Dòng tự chấm `nao 02` và `nao 04` (trên dòng `> K1–K16`) ghi lý do nhận `mosquito`, `scratches` (02) và `owl` (04) theo pm.
5. **Soát lại:** K5 (trục, ví dụ ba ô 1 là câu hỏi dẫn, ô cuối trả lời) giữ; K8 ba ý không đổi, không "X is called Y"; K10 q1 bài 01 trước nhờ ô 1, nay hint dùng việc mũ bảo hiểm che đầu (đời thường, không có ở ô Học nhưng không cần kiến thức mới); K13 mọi `explanation_correct` DOK 2–3 đã sửa có "so".
**id/version:** không `id:` bị xoá; không đổi `version` (chỉ đổi chữ cùng nghĩa, không đổi đáp án hay lựa chọn). Khối mới: `brain` (nao 02), `id:` trống.
**→ designer:** thêm khoá `vocab.brain` bài `day-than-kinh-truyen-tin` (nao 02), dùng lại `nao-dieu-khien-co-the/q2_brain` (`same_as`); nhãn alt "A brain" / "Một bộ não". Không ảnh mới.
**Tác động test:** ghép ý chính 01 [1,2,4], 02 [1,2,4], 04 [2,3,4] không phá (ý chính không đổi; ví dụ ba ô 4 vẫn có "feel", "air", "move"; ý 3 ghép "feel, warmth" ở câu chính ô 4, không đổi). Test đếm thẻ từ bài 02: 3 → 4. Test so chữ hint q1 bài 01 (SK047 :357) nếu có thì sửa.
**G vòng 2b (08/12, nháp AI):** theo quyết định pm, hint q1 `nao 01` (~dòng 386–387) đổi: "Think of what a helmet keeps safe." / "Em nghĩ xem mũ bảo hiểm che chở bộ phận nào nhé." → "Remember where you touched in the lesson." (7 từ) / "Em nhớ chỗ em đã sờ trong bài học nhé." Dựa vào lời tả ô Học 1 ("Touch your head. What is inside?"), không nói "head"/"đầu", không nêu vị trí theo thứ tự hình, không nhắc mũ bảo hiểm. Giữ `id`, `version`. Dev kiểm `hint_reveals_answer`; clip TTS hint q1 (EN/VI) cần làm lại; mục "Chưa chắc (2)" ngay dưới đã hết hiệu lực.
**Chưa chắc:** (1) ví dụ ba ô 4 mất "in the dark": thẻ giỏ `tray_cat_whiskers` ("In the dark") vẫn có câu chính ô 4 làm chỗ dựa, tester xem K10; (2) hint q1 bài 01 "mũ bảo hiểm" là ý mới ngoài ô Học (K10 nhẹ); (3) clip TTS mới: 01 hint q1 + explanation q5, 02 hint q4 + explanation q6 + từ `brain` (EN/VI), 03 explanation q4, 04 explanation w1, q1, hint q1, ví dụ ba ô 1 và ô 4.

### content-editor H vòng 2 (08/12, nháp AI)
Sửa 5 bài `thoi-tiet-va-thien-tai` 01–05 (không đụng `_topic.md`). Chưa chạy `validate`, `terms`, `ids` (không có shell); đếm tay từng câu EN đã sửa, mỗi câu ≤ 10 từ. Số dòng dưới là gần đúng (đã chèn thêm dòng ghi chú). Không đổi `version` ở đâu cả (chỉ chữ cùng nghĩa; không đổi đáp án, lựa chọn); không `id:` nào bị xoá, chỉ một `id` cũ được khôi phục (`calm`).
1. **(chặn) `03` `## Từ vựng`:** khôi phục `### calm`, `id: 2c300bde-f431-4efd-8c4c-61ec018289c0`, `tier: extra`, "calm" · "lặng gió, yên lặng", ví dụ "The yard is calm after the wind." (7), hình dùng lại `q6`. Còn 4 thẻ (typhoon, eye, hurricane, calm); `term_keys` ô Từ mới giữ ba từ core; K14 máy bài 03 vẫn 2 (dev pha A).
2. **`05` (nặng):** bỏ khối `slope` (id `08f398c0…`), thay bằng ghi chú. Từ vựng vẫn 4 (landslide, flash flood, root, mud) nên **không thêm từ mới** (`mud` máy không đếm vào K14). Dòng tự chấm ghi `steep` nhận ở mức bài theo pm; câu chính ô 1 có `> K1:` (steep là tính từ quen). K8: ý chính 2 (`05:29`) "A flash flood is rain water rushing down very fast." → "Rain water rushes down very fast. We call it a flash flood." (6 + 6 từ); q2 (`05:~455`) "A {1} is rain water rushing down very fast." → "Rain water rushes down very fast. We call it a {1}." (id `b1061644…`, `version` 1 giữ). Ô Lũ quét giữ câu chính định nghĩa (còn chung ≥ 6 từ với ý 2, ghép [1,2,3] giữ).
3. **K8 nhất quán:** `02:29` "Lightning is a giant spark of electricity." → "A giant spark of electricity flashes in the sky. We call it lightning." (9 + 4; chung giant, spark, electricity, lightning với ô Tia sét, ghép [1,3,4] giữ). `04:30` "A drought is a long time with too little rain." → "Too little rain falls for a long time. We call it a drought." (8 + 6; chung too, little, rain, long, time, drought với ô Hạn hán, ghép [1,2,3] giữ). VI đổi theo.
4. **`key_point_picture` `01:27`:** ý 1 "Outside, the weather can be sunny, rainy, windy or cloudy." → "Outside, the sun warms the air on sunny days. Weather can also be rainy, windy or cloudy." (9 + 8; chung với câu chính ô Trời nắng: the, sun, warms, air, on, sunny, days). Giữ ô Học, bảng `nang-mua-gio-may` [1,3,4]; ý 2, 3 không đổi. Đổi kèm trục (K5 nhẹ) thành "How do clouds and wind change the weather?" · "Mây và gió làm thời tiết đổi thế nào?" để ô cuối "Cloudy" trả lời được. Brief `01:~698` (`reward.big_cloud`) bỏ "Dùng lại… `q2_cloud` ở bài `be-mat-trai-dat/…`", viết mô tả tự đứng (đám mây tích trắng, CC0) giữ từ khoá và `alt`; bỏ `q2_cloud` khỏi dòng "Dùng lại" ở ghi chú hoạ sĩ.
5. **`rubric_lead_sentence`:** `02:166` (thunderstorm) và `04:192` (flood): đều **`> K1:`** có lý do: bé đã nghe và thấy giông, lũ ở mùa mưa (Explorer *Thời tiết và các mùa* bài 4), câu vẫn tả điều nhìn thấy, từ đó là từ vựng chính của bài (không sửa chữ vì câu chính ô buộc nêu tên hiện tượng và phải khớp ý chính một, ghép giữ). `05:163` (steep): cũng `> K1:` vì pm nhận `steep` ở mức bài; nếu máy vẫn báo thì tester/pm xem lại.
6. **Góp ý nhẹ (chỉ đổi chữ):** K10 `05` ví dụ một ô Lũ quét "rain on steep mountains rushes into valleys" → "rain far up the mountain rushes into valleys" (7); K10+K13 `05` q4 "Rain rushes down steep land into narrow streams first." → "Rain rushes into valleys, so streams rise first." (8); K13 `05` q3 "Soaked soil slides down steep land, not flat land." → "Soil slides down steep land, so flat land rarely slides." (10); `01` q3 "Dry rice and chillies keep well, but wet ones spoil." → "Rain wets rice and chillies, so they spoil." (8); `01` q4 → "Warm sun helps water leave, so the shirt dries fast." (10); `03` q3 → "Strong wind pushes the sea, so big waves rise." (9); `03` q5 → "Both spin over warm seas, so they are alike." (9); `04` q3 → "Little rain falls, so water in the ground runs low." (10); `04` q4 → "Water runs downhill, so low places fill first." (8); `04` q5 → "A lake keeps its water, but a flood spills over." (10). Không đổi lựa chọn `03` q3, `05` q3 (ghi nợ K11).
7. **Soát lại K5, K8, K10, K13:** K5 giữ (trục 01 đổi như trên; các bài khác không đổi); K8 ba ý chính cả năm bài không còn "X is <mô tả>" ("tên" đứng sau); K10 `05` q4/q5 nay dựa chữ có ở ô; K13 mọi `explanation_correct` DOK 2–3 ở 01, 03, 04, 05 đã sửa có "so" hoặc "but".
**→ designer:** (a) **khoá `vocab.calm` bài `mua-mua-bao`**: gắn lại `same_as` `q6` (hình sân lặng gió), alt "A calm yard after strong wind"; (b) **gỡ `vocab.slope` bài `sat-lo-dat-va-lu-quet`** (ảnh `tray_steep_rock` còn hai chỗ: thẻ, q3_mountain); (c) **bài 05 không từ mới**, không ảnh mới; (d) `reward.big_cloud` bài 01: brief md đã tự đứng, mục riêng trong json của bạn khớp.
**Tác động test/dev:** thẻ từ bài 03: 3 → 4; bài 05: 5 → 4 (4 sau khi bỏ `slope`). Ghép ý chính 01 [1,3,4], 02 [1,3,4], 04 và 05 [1,2,3] không đổi theo đếm từ chung của tôi, **dev chạy lại `validate --key-points` xác nhận**. Clip TTS mới (EN/VI): 01 ý 1, trục không đọc, q3 và q4 explanation; 02 ý 2; 03 explanation q3, q5, từ `calm` (term, ví dụ); 04 ý 2, explanation q3, q4, q5; 05 ý 2, q2 sentence, ví dụ một ô Lũ quét, explanation q3, q4.
**Chưa chắc:** (1) ý 1 bài 01 nay có hai câu và nói về nắng trước, tester xem K9 (một ý một câu) và `key_point_picture`; (2) `> K1:` cho ba câu chính (02, 04, 05): nếu pm muốn sửa chữ thay vì miễn, đề xuất bỏ tên hiện tượng khỏi câu chính ô đầu rồi đổi cả ý chính một; (3) 03 q5 "Both spin over warm seas, so they are alike." mất chữ "giant storms", tester xem K10; (4) "Dùng lại hình `q6`" cho `calm` là cách hợp lệ vì `q6` cùng bài; (5) VI "Ta gọi đó là …" dùng cho tên hiện tượng, cần nghe thử TTS.

### designer vòng 2 (08/12)
**File đã sửa (3 file chọn ảnh, không md, không ảnh mới):** `content/images/discoverer/nao-bo-va-giac-quan/day-than-kinh-truyen-tin.json`, `content/images/discoverer/thoi-tiet-va-thien-tai/mua-mua-bao.json`, `content/images/discoverer/thoi-tiet-va-thien-tai/sat-lo-dat-va-lu-quet.json`.
- **Não bộ 02:** thêm `vocab.brain` = `same_as q2.q2_brain`, `lesson nao-bo-va-giac-quan/nao-dieu-khien-co-the` (đúng cách `vocab.brain` bài 01 đang dùng; hình 4:3 cùng bản gốc, khung thẻ từ không lệch). Số chỗ dùng `q2_brain` trong bài 02: thẻ từ này và `arrange.tray_brain` (bản vuông riêng, file khác) nên không thêm "places" cho bài; `places_in_lesson` 02 còn đúng một dòng là `explore_nerves` (4 chỗ, nợ cũ, không liên quan).
- **Thời tiết 03:** thêm lại `vocab.calm` = `same_as q6` (cùng bài, alt md "A calm yard after strong wind").
- **Thời tiết 05:** gỡ `vocab.slope`. Grep `same_as` toàn `content/images`: không nơi nào trỏ tới khoá này; `tray_steep_rock` vẫn còn ở `tray.tray_steep_rock` và `q3_mountain`. `vocab.*` bài 05 nay đủ bốn: landslide, flash_flood, root, mud.
- **Thời tiết 01 `reward.big_cloud`:** `image_reuse_target_missing` hết (mục riêng từ vòng 1, brief md H đã tự đứng); `images check` không còn dòng nào về nó.
**Kiểm (scratchpad, không ghi cache chung, không `fetch`):** khoá md ↔ json trên 9 bài đang dùng + 2 bài lưu kho: **thiếu 0 do đổi này, thừa 0 do đổi này, con trỏ chết 0**; còn nguyên nợ `tray.*` cũ đã ghi ở mục 08/12 trước (thiếu `tray.tray_warmth` Não bộ 04 và `tray.tray_cloud` Thời tiết 02, thừa `tray.*` mồ côi), không thêm nợ mới; `vocab.*` không thiếu, không thừa ở cả 9 bài. `images check` hai chủ đề trên bản chép (md thật, không còn thẻ giả): **lệch khung 0**; Não bộ image_small 6 (6 ảnh mèo/ria cũ), image_reused 15 (places 5, option_and_card 3, twice_in_run 7), Thời tiết image_small 0, image_reused 6 (places 4, twice_in_run 2): y hệt số vòng 1, thẻ mới không làm thêm cảnh báo.
**Dev:** không cần `images fetch` thêm so với lệnh vòng 1 (`vocab.brain` và `vocab.calm` dùng lại file đã có).

### dev đo lại sau vòng 2 (08/12)
(dev 08/12, sau content-editor G, H vòng 2 và designer vòng 2; chưa TTS, chưa build, chưa xcodebuild, chưa `images fetch`. Chỉ chạm `content/` bằng `ids`. Số đo ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk136-137/after2/`: `validate-nao-bo-va-giac-quan.txt`, `validate-thoi-tiet-va-thien-tai.txt`, `terms-*.txt`, `terms-group-discoverer.txt`, `kp-*.txt`. Phần Scientist #3 xem SK-136.)

**Kết luận: `validate` hết lỗi chặn.** Mỗi chủ đề `--min-app-version 0.4.0 --key-points`: **0 lỗi**; Não bộ 21 → **18** cảnh báo thật (HEAD 24), Thời tiết 22 → **19** (HEAD 28), tính cả `md_needs_check` và `topic_*`. Toàn kho **0 lỗi · 1238 cảnh báo** (HEAD 0 · 1305), miễn `>` **14 chỗ** (HEAD 11): **ba chỗ mới có hiệu lực, đều của H** (`rubric_lead_sentence`): `thoi-tiet-va-thien-tai/02-giong-sam-va-set.md:169` (thunderstorm), `04-lu-lut-va-han-han.md:195` (flood), `05-sat-lo-dat-va-lu-quet.md:166` (steep). Não bộ: 0 dòng miễn.

**`ids`:** chạy, 1 id mới: vocab `brain` (`nao-bo-va-giac-quan/02-day-than-kinh-truyen-tin.md:619`, `8a80e8b1-1bb5-4289-aa3b-225c5664932b`). Thời tiết: 0 id trống. `git diff` dòng `-id:`: Não bộ **2**, như pha A: `backbone` `ce01c036…` (02), `sniff` `fb92c5fa…` (04). Thời tiết **2**: `spin` `e96d8f22…` (03, như pha A) và **`slope` `08f398c0-934c-4ecd-8b71-76c7ed8a09ec` (05, MỚI so pha A, đúng việc H vòng 2 mục 2, bỏ khối `slope`)**. `calm` (`2c300bde…`) được khôi phục nên hết dòng `-`; `hurricane` còn nguyên. Không dòng lệch ngoài danh sách của G, H.

**Cảnh báo theo mã (HEAD → pha A bản vá → nay), Não bộ | Thời tiết:**
| mã | Não bộ | Thời tiết |
| --- | --- | --- |
| `rubric_axis_question` | 4 → 0 → 0 | 5 → 0 → 0 |
| `rubric_key_point_name` (K8) | 0 → 0 → 0 | 0 → 0 → 0 |
| `rubric_lead_sentence` | 1 → 0 → 0 | 4 → 3 → **0** (3 chỗ miễn `> K1:`, trên) |
| `rubric_number_density`, `rubric_sentence_length` | 0 | 0 |
| `age_words_en` (trần 10) | 0 → 3 → **0** (G sửa ba câu) | 0 → 0 → 0 |
| `hint_reveals_answer` | 1 → 0 → 0 | 0 |
| `hint_names_position` | 0 → 2 → **0** (G đổi hint q1 bài 01) | 0 |
| `hint_too_long`, `read_paragraph_chars` | 0 | 0 |
| `key_point_picture` | 2 → 0 → 0 | 1 → 1 → **0** (H sửa ý 1 bài 01) |
| `image_reuse_target_missing` | 0 | 1 → 1 → **0** (`01:698`) |
| `rubric_term_ceiling` | 2 → 2 → **2** | 2 → 2 → **2** |
| `alt_words_en` | 4 → 4 → **4** | 0 |
| `md_needs_check`; `topic_*` (5 mã) | 5; 5 | 6; 9 |
**file:dòng còn lại cần xử (sau miễn):**
- `rubric_term_ceiling` (4): `nao-bo-va-giac-quan/02-day-than-kinh-truyen-tin.md:200` (5: nerves, message, mosquito, scratches, spinal cord); `nao-bo-va-giac-quan/04-giac-quan-cua-con-vat.md:234` (4: warmth, feelers, owl, whiskers); `thoi-tiet-va-thien-tai/04-lu-lut-va-han-han.md:261` (4: flood, drought, crop, store); `thoi-tiet-va-thien-tai/05-sat-lo-dat-va-lu-quet.md:31` (4: landslide, flash flood, steep, roots). G có dòng tự chấm lý do cho 02, 04; H cho 05 (steep nhận mức bài). Cần pm nhận, hoặc đổi nhãn/ví dụ (không có lệnh miễn `>` cho K14).
- `alt_words_en` (4, cùng câu "An eye, an ear, a nose, a tongue and a hand" 11 từ, trần 10, nợ HEAD): `nao-bo-va-giac-quan/03-giac-quan-gui-tin-ve-nao.md:136`, `:403`, `:613`; `04-giac-quan-cua-con-vat.md:173`. → G (bỏ "a"/"and": "An eye, ear, nose, tongue and hand" = 7).
- `age_words_en`, `hint_too_long`, `hint_reveals_answer`, `hint_names_position`, `read_paragraph_chars`, `key_point_picture`, `image_reuse_target_missing`, `rubric_axis_question`, `rubric_lead_sentence`, `rubric_number_density`, `rubric_sentence_length`, `rubric_key_point_name`: **0 dòng** ở cả hai chủ đề.

**K14 máy (`terms`, trần 3) HEAD → nay:** Não bộ 01 2 → **2** (in charge, heartbeat) · 02 5 → **5 (!)** (nerves, message, mosquito, scratches, spinal cord; `brain` đã gặp) · 03 1 → **1** (blocked nose) · 04 5 → **4 (!)** (warmth, feelers, owl, whiskers). Thời tiết 01 3 → **3** (weather, shadow, puddle) · 02 3 → **3** (lightning, thunderstorm, spark) · 03 2 → **2** (typhoon, hurricane; `calm` máy xếp "đã gặp", khôi phục không đổi K14) · 04 4 → **4 (!)** (flood, drought, crop, store) · 05 5 → **4 (!)** (landslide, flash flood, steep, roots; bỏ `slope` giảm 5 → 4, vẫn vượt trần 3). **Vượt trần 4 bài** (nao 02, 04; thoi 04, 05), y như pha A, chỉ thoi 05 xuống 4. Không đổi so pha A.
Cả nhóm Discoverer (97 bài) so file HEAD: **không bài ngoài lô nào đổi**; bài vượt trần 25 → **25** (nao 04 5 → 4, thoi 05 5 → 4 vẫn vượt; nao 02 đổi từ nhưng vẫn 5).

**Ghép ý chính (`*` = sát; "test" = `KeyPointPicturesTests` `QuizWaveOneTests.swift` 603–635):**
| Bài | ý 1 → ô (điểm) | ý 2 | ý 3 | test | đổi so pha A |
| --- | --- | --- | --- | --- | --- |
| nao 01 | 1 (2)* | 2 (4) | 4 (2)* | [1,2,4] khớp | không |
| nao 02 | 1 (5) | 2 (4) | 4 (5) | [1,2,4] khớp | không |
| nao 03 | 1 (6) | 2 (6) | 3 (4) | không dòng ([1,2,3]) khớp | không |
| nao 04 | **2 (3)*** | **3 (4)** | **4 (2)*** | [1,4,3] **LỆCH** → [2,3,4] | không (đúng tay G) |
| thoi 01 | 1 (5) | 3 (3) | 4 (5) | [1,3,4] khớp | **ý 1 điểm 1 → 5** (hết hoà bốn ô, hết `key_point_picture`); ô giữ |
| thoi 02 | 1 (4) | 3 (4) | 4 (6) | [1,3,4] khớp | không (K8 đổi chữ, từ chung giữ) |
| thoi 03 | 2 (4) | 3 (8) | 4 (5) | [2,3,4] khớp | không |
| thoi 04 | 1 (6) | 2 (5) | 3 (4) | không dòng ([1,2,3]) khớp | không |
| thoi 05 | 1 (7) | 2 (7) | 3 (5) | không dòng ([1,2,3]) khớp | không |
→ **ios-dev:** dòng `nao-bo-va-giac-quan/giac-quan-cua-con-vat` → [2, 3, 4] (như pha A, chưa sửa; bỏ chú thích "Weak but not wrong"). Test đếm thẻ từ: nao 02 3 → 4, thoi 03 3 → 4, thoi 05 vẫn 4 (landslide, flash flood, root, mud).

**Ước lượng clip mới (chuỗi Spoken duy nhất so với HEAD; cận trên; bài lưu kho loại; không `tts`):** Não bộ EN ≈ **82** (tổng 453) / VI ≈ **76** (450); theo cache chưa có **85 EN / 80 VI**. Thời tiết EN ≈ **92** (597) / VI ≈ **90** (596); cache **98 / 95**. Hai chủ đề ≈ **174 EN / 166 VI** (cache 183 / 175). Pha A: 79/73 và 81/79 (tăng nhờ G, H viết lại explanation, hint, ý chính 02, 04). Cả lô SK-136 + SK-137: EN ≈ 363, VI ≈ 355 (cache 366 / 359).

**Việc còn lại:** (1) pm nhận hoặc sửa 4 chỗ K14 vượt trần; (2) G sửa `alt_words_en` 4 chỗ (nợ HEAD, không chặn); (3) ios-dev dòng test [2,3,4]; (4) `images fetch` không cần thêm (designer).

### tester kiểm vòng 2 rubric (08/12)
**ĐẠT RUBRIC** (trước TTS). Chỉ đọc + `validate --min-app-version 0.4.0 --key-points` + `terms`; không sửa `content/`, không `tts`/`build`/xcodebuild/simulator. Số máy chạy lại trên cây thật, khớp dev.

**Máy.** *Não bộ*: **0 lỗi, 16 cảnh báo**; *Thời tiết*: **0 lỗi, 17 cảnh báo**. 0 `key_point_picture`, 0 `age_words_en`, 0 `hint_too_long`, 0 `hint_names_position`/`hint_reveals_answer`, 0 mọi `rubric_*` trừ `rubric_term_ceiling` 4 (nao 02:200 máy 5; nao 04:234 máy 4; thoi 04:261 máy 4; thoi 05:31 máy 4) là các bài pm đã nhận ở mức bài. `terms`: nao 01..04 = 2·5·1·4; thoi 01..05 = 3·3·2·4·4 (khớp dev). Còn lại không chặn: `alt_words_en` 4 (`nao 03:136`, `403`, `613`, `nao 04:173`, nợ HEAD), `md_needs_check`, `topic_*`.

**Lượt trước đã hết.**
- Vocab ≥ 4: nao 02 (nerve, message, spinal cord, brain), thoi 03 (typhoon, eye, hurricane, calm; `calm` khôi phục `id` cũ), thoi 05 (landslide, flash flood, root, mud; `slope` bỏ).
- `thoi 05` K14: `steep` nhận ở mức bài theo pm, dòng `> K1:` `05:166` có lý do (tính từ quen, bé đã gặp ở Explorer); K8: ý 2 "Rain water rushes down very fast. We call it a flash flood." và câu q2 `05:452` "…We call it a {1}." đều tả trước, tên sau. `thoi 02` ý 2 và `thoi 04` ý 2 cùng khuôn.
- `thoi 01` `key_point_picture` hết: ý 1 nay chung 5 từ với ô Trời nắng; trục đổi "How do clouds and wind change the weather?"; ô cuối "Cloudy" trả lời qua ví dụ ba.
- `nao 01` gợi ý q1 `01:386` "Remember where you touched in the lesson." / "Em nhớ chỗ em đã sờ trong bài học nhé.": dựa vào ô 1 ("Touch your head. What is inside?", `01:187`), không nói đầu hay vị trí theo thứ tự hình, không nhắc mũ bảo hiểm; `hint_reveals_answer` 0, `hint_names_position` 0; đạt K10, K12.
- `age_words_en` 3 chỗ Não bộ (`nao 03:486`, `nao 04:63`, `04:378`) = 0 (câu ≤ 10 từ).
- K13 các explanation `thoi 01, 03, 04, 05` có so/but; K10 `thoi 05` q4/q5 có "far up the mountain", "valleys" ở ô Lũ quét.

**K5 cả 9 bài đạt** (trục dạng câu hỏi EN + VI, ví dụ ba ô 1 là câu hỏi dẫn, ô cuối trả lời); `nao 04` ví dụ ba đổi "who senses things we cannot?" khớp chữ trục. **K10** các bài đổi Quiz (thoi 01, 03, 04, 05): đạt theo đọc; nhẹ: `thoi 04` q3 "water in the ground", q4 "low places" không nguyên chữ ở ô (ô nói "ponds, rivers and wells run low", "rain runs into streams, then rivers").

**`> K<số>:`:** đúng 3 lệnh miễn K1 có hiệu lực, đều có lý do hợp lệ (từ vựng chính của bài, bé đã nghe/thấy ở Explorer; câu vẫn tả điều nhìn thấy): `thoi 02:169` thunderstorm, `thoi 04:195` flood, `thoi 05:166` steep. Não bộ: 0. Không dòng nào tắt cảnh báo ngoài ba dòng đó (các dòng `> K1–K16` chỉ là tự chấm).

**id/version (`git diff -U0`):** khớp. `-id:` Não bộ 2 = `backbone` (02), `sniff` (04); `+id:` `brain` (`8a80e8b1…`). Thời tiết `-id:` 2 = `spin` (03), `slope` (05); `calm` khôi phục không dòng diff. `version` tăng: nao 03 w2 1 → 2 (đổi điều hỏi, vẫn Sai) và thoi 03 `new_words` 2 → 3 (bỏ `spin`, hurricane lên core); không chỗ nào khác (vòng 2 chỉ đổi chữ cùng nghĩa).

**Góp ý nhẹ còn lại (không chặn TTS).**
- Nợ K11 pm đã ghi: `thoi 03` q3 (lava, volcano ash), `thoi 05` q3 (flat rice fields, calm lakes).
- `thoi 01` ý chính 1 hai câu (K9 nhẹ); câu chính ô "Cloudy" chưa trả lời trục, chỉ ví dụ ba; đạt K5 nhưng nên đưa lên câu chính nếu có dịp.
- `alt_words_en` 4 chỗ "An eye, an ear, a nose, a tongue and a hand" (11 từ): bỏ "a"/"and" cho ≤ 10, nợ HEAD.
- Việc đã giao chưa làm: ios-dev `KeyPointPicturesTests` dòng `nao-bo-va-giac-quan/giac-quan-cua-con-vat` → [2,3,4].

### ios-dev chuẩn bị (08/12, chưa biên dịch)
Phần chung SK-136 + SK-137 ghi ở `docs/backlog/SK-136-rewrite-scientist-3-moving-earth.md`, mục "ios-dev chuẩn bị (08/12, chưa biên dịch)". Riêng SK-137: `KeyPointPicturesTests` dời 6 dòng hai chủ đề xuống khối SK-136 / SK-137, `nao-bo-va-giac-quan/giac-quan-cua-con-vat` → **[2, 3, 4]** (bỏ chú thích "Weak but not wrong" cũ), 5 dòng khác giữ số; test chơi trọn mới `SK117DiscovererPlayUITests.testBrainLesson2RowToReward` (*Não bộ* 02, `row`) và `testWeatherLesson3BasketsToReward` (*Thời tiết* 03, giỏ), cả hai so Tổng kết với gói; test cũ chạm hai chủ đề (`SK071` nao 01, `SK047Flow` nao 01 + thoi 01, `SK117` lô 5) đọc gói, không sửa; `SK079`/`DiscovererSortTests` dùng fixture riêng; `SK047Shots.testWeather02` trỏ bài lưu kho (bỏ qua). Chưa biên dịch, chưa chạy.

### dev pha B1 (08/12; TTS; swap đầu lượt 15,4 / 16 GB, free 1,0 GB, cuối lượt 13,4 / 14,3 GB, free 0,9 GB; EN rồi VI, tuần tự, cùng lượt với SK-136; bài lưu kho đi kèm)
- **Kiểm đầu lượt:** `ids` 0 id mới. `validate` toàn kho **0 lỗi** (1237 cảnh báo). `--min-app-version 0.4.0 --key-points`: **`key_point_picture` = 0** cả hai chủ đề.
- **`import`** ghi đúng `content/.build/json/discoverer/<chủ đề>/` (không lồng). `tts` trỏ input này, `--no-review`, cache dùng lại.
- **Não bộ (`nao-bo-va-giac-quan`, 4 bài + 1 bài lưu kho):** EN 545 clip khác nhau, **81 clip mới**, dùng lại 464; 2 phút 2 s. VI 540 khác nhau, **76 clip mới**, dùng lại 464; 12 phút 5 s (tự kiểm 10 phút 46 s). Tự kiểm 538: đánh dấu lần đầu 46, đổi seed 16, **còn cờ 32 trong cả chủ đề; trong 76 clip mới: 10 còn cờ (10 `asr`)**. Báo cáo: `content/.audio/report-nao-bo-va-giac-quan-01_02_03_04_04-vi.json` (EN `…-01_02_03_04_04.json`).
- **Thời tiết (`thoi-tiet-va-thien-tai`, 5 bài + 2 bài lưu kho):** EN 790 khác nhau, **92 clip mới**, dùng lại 698; 1 phút 43 s. VI 792 khác nhau, **90 clip mới**, dùng lại 702; 20 phút 37 s (tự kiểm 19 phút 2 s). Tự kiểm 792: đánh dấu lần đầu 62, đổi seed 13, **còn cờ 46 trong cả chủ đề; trong 90 clip mới: 6 còn cờ (6 `asr`)**. Báo cáo: `content/.audio/report-thoi-tiet-va-thien-tai-01_02_02_03_04_05_05-vi.json` (EN `…-01_02_02_03_04_05_05.json`).
- **Đáng nghe nhất, Não bộ:** "Da cảm thấy muỗi và mưa, nên tin đi lên não." (nghe "gia", "mũi", "tình"); "Như các mảnh ghép, ba tin khớp với quả dâu tây." (nghe "bà tinh"); "muỗi tìm tới làn da ấm bằng râu" (muỗi → mũi, làn → làng); "Ria cảm nhận làn gió, như lông trên tay mình." (ria → rìa); "vậy ai báo cho não biết về con muỗi?" và "Em nghĩ tới con muỗi. Tin của nó bắt đầu từ đâu nhỉ?" (muỗi → mũi); "Vấp ngón chân là đau ngay, nên tin đi rất nhanh." và "tai em gửi tin đi theo dây thần kinh" (tin → tinh/tình).
- **Đáng nghe nhất, Thời tiết:** "ao, sông và giếng cạn nước" (nghe "diến cản"); "gió đẩy lá cây, cánh diều và cả hàng cây" và "Gió đẩy cả cánh diều và đám mây…" (diều → dìu); "Nắng sưởi ấm mặt đất ẩm cả ngày, nên mây dựng cao." (sưởi → sụi); hai câu có "li ti" (máy viết "ly ti", đọc đúng).
- **Đề xuất → content-editor (không bắt buộc):** cờ Não bộ gần hết là cặp thanh điệu máy hay nhầm (muỗi/mũi, tin/tình, ria/rìa), tính từ trường hợp "tin" lặp nhiều nên khó đổi chữ cho đỡ; nên nghe tay "ba tin khớp với quả dâu tây" và các câu "muỗi" trước khi nhận. Thời tiết: không cần đổi chữ.
- **File git theo dõi bị TTS đổi (chung SK-136):** `tools/content-cli/tts-vi/variants.json`. `content/.audio`, `content/.build` ngoài git. Chưa `build`, `check-pack`, `images fetch`; không commit, không R2.

### dev pha B2 (08/12; chi tiết và số chung ở SK-136 mục "dev pha B2")
- **TTS:** không có clip mới ở pha B2 (nội dung hai chủ đề không đổi sau B1). Cả lượt: Não bộ EN 81 / VI 76 (cờ trong clip mới 10), Thời tiết EN 92 / VI 90 (cờ 6); tự kiểm giữ 32 và 46 cờ cả chủ đề. Phải chạy lại EN rồi VI (cả hai 0 clip mới, dùng cache) vì B1 để VI chạy từ JSON `import` nên đầu ra `tts/discoverer/<chủ đề>` mất `audio.en`; đã sửa, build qua.
- **Ảnh:** `images fetch` `giac-quan-gui-tin-ve-nao.json` (`q2_veins` hình tự vẽ mới) và `nang-mua-gio-may.json` (không ảnh mới), 0 lỗi. `images check`: lệch khung 0; Não bộ image_small 6, image_reused 16; Thời tiết image_small 0, image_reused 6 (cảnh báo, không chặn).
- **`version` chủ đề:** `nao-bo-va-giac-quan` `0dfedbf7fb29` → **`272668c42d5d`**; `thoi-tiet-va-thien-tai` `8d297cc2126d` → **`b46eba3e64e4`**. `content_version` phẳng `38b2872f7752` → `f4a748d74ea9`, tách `005edad8ddf5` → `a3ae0e1fc31b`. `validate --key-points` hai chủ đề: `key_point_picture` 0. build, check-pack phẳng, `remote`, check-bundle, dry-run đều exit 0. Bundle cho ios-dev: `content/.build/pack-split/bundle`. Không commit, không R2.

### ios-dev 08/12 (đối chiếu gói, build; chi tiết ở SK-136 mục cùng tên)
Swap đầu lượt free 330 M (< 0,5 GB): không biên dịch, không simulator. `KeyPointPicturesTests` so với gói phẳng `f4a748d74ea9`: **0 dòng khác** (177 dòng; Não bộ 01 [1,2,4], 02 [1,2,4], 04 [2,3,4]; Thời tiết 01 [1,3,4], 02 [1,3,4], 03 [2,3,4]; còn lại 1,2,3). Gói khớp điều test giả định: nao 01 giỏ, nao 02 `row` với `word_list` 3 từ (nerve, message, spinal_cord; `brain` chỉ là thẻ `vocab`, không lên Tổng kết), thoi 03 `mua-mua-bao` 2 giỏ 8 thẻ (typhoon, eye, hurricane), thoi 04 `row`, q1 nao 01 và thoi 01 có gợi ý. Build và lệnh cho tester: lượt sau (bản app cũ trong `build/DerivedData` nhúng `005edad8ddf5`, không dùng được). File test đổi: xem SK-136.

### tester 08/12 (nghiệm thu)
(tester 08/12, chung SK-136; chi tiết lượt chạy ở mục cùng tên của SK-136.) Swap free 1 375 M, iPhone 16 `3E0435D8-…` một lượt, đã tắt máy.

**A.** `validate` toàn kho 0 lỗi; `--key-points` hai chủ đề: 0 `key_point_picture`. `terms`: Não bộ 2·5·1·4, Thời tiết 3·3·2·4·4; vượt trần 4 bài (nao 02, 04; thoi 04, 05) đều là phần pm nhận ở "Quyết định đã ghi": nao 02 `mosquito`, `scratches` (còn 3), nao 04 `owl` (còn 3), thoi 04 `crop`, `store` (còn 2), thoi 05 `steep` (còn 3, có `> K1:` 05:166). Đã đọc xác nhận: các từ nhận không là khái niệm Quiz hỏi. Không bài ngoài lô nào đổi K14 (theo số dev, cả nhóm). Review test: `SK117` rút khối Tổng kết sang `PackPlay.recapToRewardCheckingPack`, cùng ý kiểm, cùng tên ảnh chụp; hai test mới (nao 02 `row`, thoi 03 giỏ) đọc từ gói; bảng ghép ý chính chuyển khối, ba dòng đổi (`giac-quan-cua-con-vat` [2,3,4]...) có lý do. Không bị yếu đi.

**B.** `SK117` ba test pass (`testBrainLesson2RowToReward` 78 s, `testWeatherLesson3BasketsToReward` 119 s, `testEveryBatch5LessonOpensItsPlay` 38 s); `SK047Flow.testOneLessonOfEveryOtherDiscovererTopic` pass; `SK071PackPlayThrough` 3 test Discoverer pass; `SK116 testEveryDiscovererBoard` pass (2 bảng, 0 vấn đề); Swift Testing 10 suite pass; tổng 15 XCTest pass, 0 fail.

**Kết luận: ĐẠT.** Nợ không chặn: `alt_words_en` 4 chỗ (nợ HEAD).

### pm nghiệm thu (08/12)
Đối chiếu 8 tiêu chí với các mục trên: đủ, tick hết. Done `802f204`. Số liệu chốt: trượt K tự chấm *Não bộ* 28/64 → 0/64, *Thời tiết* 31/80 → 2/80 (K11 nhẹ q3 bài 03, 05); K14 máy *Não bộ* 2·5·1·5 → 2·5·1·4 (thật 2·3·1·3), *Thời tiết* 3·3·2·4·5 → 3·3·2·4·4 (thật 3·3·2·2·3); clip mới EN 81 + 92 / VI 76 + 90, cờ ASR 10 + 6 (→ `cho-duy.md` mục 8); `[CẦN KIỂM]` → mục 9. Nợ chuyển SK-125: K11 nhẹ thoi 03 q3, 05 q3 (cần ảnh mới); `alt_words_en` 4 chỗ *Não bộ*; thoi 01 ý chính 1 hai câu (K9 nhẹ); *Đá và đất* bài 6 mất ví dụ nối "mưa bào mòn đất" (nối lại ở lô D4); `image_small` 6 / `image_reused` 16 ở *Não bộ* (designer dọn khi rảnh).
