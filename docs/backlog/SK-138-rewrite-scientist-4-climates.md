# SK-138 · Lô 4 Scientist: viết lại #4 *Khí hậu trên Trái Đất* theo rubric K1–K16 (SK-125 giai đoạn 2)

Trạng thái: **done `8c4d063`** (08/12, pm nghiệm thu cuối file) · Ngày: 2026-12-08 · Phụ trách: content-editor (E: bài 1–4 + `_topic.md`; F: bài 5–7) → designer (ảnh mới nếu cần) → dev (pipeline) → ios-dev (test) · Tester: tester
Nguồn: `docs/learning-philosophy.md` mục 6 (rubric K1–K16 bản 1.1, phân loại 4 bậc, luật ghép câu đầu đoạn cuối 6.2); `content/TEMPLATE.md` (SK-126); `syllabus-progression.md` mục 7, 8 (SK-127); `docs/audit/sk-125-ra-mau-scientist.md` (bài 06 *Dòng hải lưu* là bài rà mẫu, xếp "dựng lại"; ví dụ trượt K3 `06:130` "**Cold currents** flow from the poles towards the equator."); `docs/audit/sk-125-mau-truoc-sau.md` bài 1 (giọng mẫu Scientist, Duy gật 07/12); SK-133, SK-136 (lô 2, 3 Scientist: cách làm, bài học, luật soạn đầy đủ); `content/scientist/khi-hau-tren-trai-dat/_topic.md`; SK-128, SK-129, SK-135, SK-141 (máy đếm sau lô này).

## Mục tiêu
Bé Scientist (lớp 4–5) tự đọc 7 bài *Khí hậu trên Trái Đất* là hiểu: mỗi bài có câu hỏi trục, mở bằng thứ quen, ý trước tên sau; ý khó thấy (khí hậu là "thời tiết thường gặp nhiều năm", nắng xiên trải rộng nên yếu, gió đổi chiều theo mùa, không khí đi xuống thì khô, dòng biển chở hơi ấm) có so sánh đời thường đúng khoa học; quiz hỏi điều vừa giải thích, giải thích nói vì sao.

## Phạm vi
- 7 bài `content/scientist/khi-hau-tren-trai-dat/01…07` và `_topic.md` (misconception `correction`, `## Lộ trình` nếu đổi Chơi hay câu 5, ghi chú chủ đề, dòng chấm độ khó).
- Chấm K1–K16 từng bài, xếp bậc (giữ / sửa tại chỗ / viết lại chữ / dựng lại), sửa theo bậc. Bài 06 có kết quả rà mẫu sẵn ("dựng lại"). Bài 07 là bài cuối chủ đề: giữ vai trò capstone (trả lời Câu hỏi lớn).
- Bài 01 có biểu đồ khí hậu (đọc số): K16 ≤ 1 con số mỗi đoạn; số trên biểu đồ không tính vào đoạn đọc, nhưng câu Quiz hỏi biểu đồ phải đọc được bằng mắt (cao/thấp, tháng nào nhiều mưa), không đòi tính.
- Thí nghiệm tại nhà (nếu bài có): giữ, chỉ đổi chữ theo rubric trừ khi rubric bắt dựng lại (ghi lý do).
- Ảnh: **chữ đổi, ảnh giữ** (như SK-130, SK-133, SK-136). Ảnh mới chỉ khi lựa chọn Quiz bị thay (K10, K11), bỏ/thêm thẻ `order_sequence`/`cycle`, hay đoạn đổi hẳn chủ thể. Brief trong bài + liệt kê ở Thảo luận (→ designer). Chỉ CC0/PD/CC BY hoặc giấy cắt designer vẽ; không AI. Ảnh, thẻ từ của thuật ngữ bị bỏ thì gỡ (designer grep `same_as` chéo bài, chéo chủ đề trước khi gỡ).
- Pipeline chung với SK-139, SK-140 (một lần build): dev `ids`, `validate`, `validate --key-points`, `terms`, `tts` EN rồi VI (VI chạy trên **đầu ra của `tts` EN**), `build` (phẳng + `--split`), `publish --dry-run`, `check-pack` (phẳng + remote), `check-bundle` (chủ đề không nằm trong bundle đóng sẵn, `check-bundle` vẫn chạy); ios-dev sửa test phụ thuộc chữ bài và đo fit; tester kiểm, một lượt iPhone 16 chung, commit.

## Ngoài phạm vi
- Chủ đề khác (kể cả Discoverer *Thời tiết và thiên tai* dạy cùng mảng). Bài chủ đề khác dùng thuật ngữ bị bỏ: ghi Thảo luận để lô của chủ đề đó xử.
- Đổi thứ tự, tên, số bài; đổi `format`/DOK (trừ khi dựng lại cần, ghi lý do); đổi luật app. Publish R2, production.

## Luật soạn (bắt buộc; đủ chi tiết ở SK-136 mục "Luật soạn")
- **Giữ `id:`** của bài, khối, câu, lựa chọn còn dùng; khối mới `id:` trống (dev chạy `ids`). **`version`** (SK-047): câu đổi đáp án, đổi lựa chọn hay hỏi điều khác → tăng; chỉ đổi chữ cùng nghĩa → **giữ**.
- **Thứ tự học (K14):** Scientist học 1, 2, 3, 4, 7, 8, 5, 6, 9; chủ đề này thứ **4**, nên "đã học" gồm Scientist #1 *Hệ Mặt Trời và trọng lực*, #2 *Các vì sao*, #3 *Trái Đất chuyển động* (cả ba đã viết lại), rồi bài trước trong chủ đề. **Không tính Discoverer** (bé có thể vào thẳng Scientist): `weather`, `climate`, `monsoon`, `desert` là từ mới ở đây dù Discoverer đã dạy. Từ đã học ở #1–#3 dùng tự do (ví dụ `axis`, `orbit`, `season`, `equator` nếu #1 đã dạy: kiểm bằng `terms`).
- **Thuật ngữ trong chủ đề dựa vào nhau:** bỏ hay dời một từ thì ghi Thảo luận (E ↔ F) và báo dev chạy lại `terms` cả chủ đề. Chủ đề Scientist sau (#7, #8, #5, #6, #9) có thể dựa vào từ ở đây: dev chạy `terms` cả nhóm Scientist so HEAD.
- **Trần (Scientist):** K14 ≤ 4 thuật ngữ mới; từ core 3–5; câu EN soạn ≤ 12 từ (13–15 từ có dòng `>` lý do trong khối `#### paragraph`); đoạn đọc 3–5 đoạn, cả bài 150–250 từ; **mỗi đoạn EN ≤ 260, VI ≤ 260 ký tự, soạn ≤ 245 nếu được** (SK-133 bài 05: đoạn EN 247 / VI 256 tràn 8 pt); K15 mỗi đoạn ≤ 3 câu sự kiện mới, ≥ 1 câu đỡ; K16 mỗi đoạn ≤ 1 con số, số lớn có mốc quen.
- **Giải thích, gợi ý, `feedback`:** mỗi câu EN ≤ 15 từ (`age_words_en`), gợi ý trong trần `hint_too_long`; thêm "so …/because …" thì tách hai câu. Content-editor **đếm từ** từng `explanation_*`, `hint`, `feedback` trước khi giao.
- **Câu hỏi trục:** `> Câu hỏi trục: <EN> · <VI>` ngay dưới `## Đọc`; bản VI cũng là câu hỏi; **đoạn cuối trả lời câu đó**; ≥ 1 câu hỏi dẫn trong đoạn đọc (không tính `stop.question`) hoặc mạch kể.
- **Ghép ý chính:** câu đầu mỗi đoạn chứa ≥ 2 từ nội dung của ý chính ghép với đoạn đó; soạn ý chính sau câu đầu đoạn; `validate --key-points` 0 `key_point_picture`.
- **Miễn cảnh báo máy (SK-135):** dòng `>` mở bằng `K<số>:` là lệnh miễn, chỉ dùng khi đúng là muốn miễn, trong cùng khối đoạn; ghi chú soát viết `> Soát K…`. Ưu tiên sửa chữ.
- **Bài học lô 1–3 (tester bắt dù tự chấm 0/16):** K5 (ô/đoạn cuối trả lời trục; câu hỏi dẫn), K8 (ý chính không lấy "X is called Y"/"gọi là" hay "X is/are <thuật ngữ>" làm phần chính; che thuật ngữ còn ý; ≤ 1 thuật ngữ mỗi ý, đứng sau phần tả), K10 (Quiz chỉ hỏi điều đoạn đọc nói; gợi ý/giải thích không đưa kiến thức hay so sánh mới), K13 (giải thích có "vì/nên" hoặc so sánh, không chép câu chính; câu nhiều đáp án nói đủ), K11 (≤ 2 câu "định nghĩa → tên" mỗi lượt; lựa chọn sai không lấp chỗ; không "only/always" lộ đáp án). Tên riêng nước ngoài trong chữ VI phiên âm có gạch nối; chữ VI ASR hay nghe sai ở mọi seed thì đổi từ đồng nghĩa sớm.
- **So sánh mới:** mỗi so sánh một dòng `> [CẦN KIỂM]`. **Tự chấm:** `> K1–K16 (SK-138, 08/12): bậc <…>; trước trượt <n>/16 → sau <n>/16; K14 = <n> (<các từ>); …` dưới `## Ý chính`; tự soát K5, K8, K10, K13 từng bài trước khi giao.
- Giữ G1–G5 (bài tự nhiên; ví dụ chung thế giới, Việt Nam chỉ đứng cạnh: gió mùa có Ấn Độ, Đông Nam Á; sa mạc Sahara, Atacama…), thứ tự Oak, luật `_topic.md`, song ngữ cùng ý, luật hình, SK-044, SK-047.

## Tiêu chí nghiệm thu
- [x] 7/7 bài có dòng tự chấm K1–K16 dưới `## Ý chính` và `> Câu hỏi trục:`; **tester chấm lại 2 bài trước TTS** (một bài của E, một của F; gồm bài 06) đủ K1–K16 và soát K5, K8, K10, K13 các bài còn lại; không trượt tiêu chí nặng (K1, K3, K4, K5, K8, K10, K14).
- [x] `content-cli terms content/scientist/khi-hau-tren-trai-dat`: không bài nào K14 máy > 4, hoặc phần vượt là từ pm nhận có lý do (Quyết định đã ghi); bảng trước (HEAD) → sau ở Thảo luận; `terms` cả nhóm Scientist: không bài ngoài lô tăng K14 (hoặc pm nhận có lý do).
- [x] `validate` toàn kho 0 lỗi; `validate --key-points` 0 `key_point_picture` ở chủ đề; cảnh báo `rubric_*` (gồm K8 `rubric_key_point_name`) trước → sau ở Thảo luận; `rubric_axis_question` = 0; `age_words_en`, `hint_too_long` mới = 0 **trước TTS**; mọi lệnh miễn `> K<số>:` có lý do, pm nhận.
- [x] Không `id:` cũ bị đổi/xoá ngoài khối bỏ có lý do (`git diff -U0 | grep '^[-+]id:'`); `version` đúng quy ước.
- [x] Ảnh mới (nếu có) đúng giấy phép, có credit, không AI; `images check` không lệch khung mới; mỗi ảnh hiện một lần trong lượt; không khoá mồ côi, không con trỏ chết.
- [x] `tts` EN + VI (VI trên đầu ra EN), `build` (phẳng + `--split`), `publish --dry-run`, `check-pack` (phẳng + remote), `check-bundle` exit 0; số clip mới EN/VI ở Thảo luận; clip VI mới có cờ ASR vào `docs/cho-duy.md` mục 8. (pm 08/12: theo log dev pha B1 lần 2 và B2; tester không chạy lại check-pack, nhận vì bundle nhúng khớp từng file và `BundledContentTests` pass.)
- [x] Test iOS phụ thuộc chữ bài xanh: `KeyPointPicturesTests` (dòng `khi-hau-tren-trai-dat/*`, `QuizWaveOneTests.swift` ~776–782), `SK105ScientistTopic4UITests`, `ContentPackTests` (~113), `BundledContentTests`, test khác grep được (slug và khoá `new-climates-of-the-world`); iPhone 16 (tắt tiếng SK-113) chơi trọn **một bài** của lô; **đo fit mọi đoạn bật VI** của 7 bài (gap ≥ 0). Swap < 0,5 GB lúc tới lượt thì ghi nợ "chưa chạy simulator" (luật lượt 08/12), commit phần nội dung khi tester đạt phần không cần simulator.
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận, pm cộng vào `docs/cho-duy.md` mục 9.

## Phụ thuộc
- SK-139, SK-140 song song (một lần build, một lượt simulator chung). SK-141 (máy đếm) chạy trước pha A nên số "trước" và "sau" đo cùng một bản `content-cli`.
- TTS tuần tự (không hai `tts` cùng lúc); không chạy `build`/`tts` khi ios-dev build/test.
- Test ghi chữ/khoá chủ đề (grep 08/12): `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift` ~776–782; `apps/ios/ScienceKidsUITests/SK105ScientistTopic4UITests.swift`; `apps/ios/Packages/SKKit/Tests/ContentKitTests/ContentPackTests.swift:113`; `ScienceKidsTests/InfoPlistTests.swift` (bộ thẻ `climates`, không đổi nếu không đổi khoá).

## Quyết định đã ghi
- (pm 08/12) Hai content-editor như SK-136: E bài 1–4 + `_topic.md`; F bài 5–7 (F sửa thẳng phần `_topic.md` của bài 5–7 sau khi đọc lại file ngay trước khi sửa, hoặc ghi đề xuất ở Thảo luận; không sửa phần bài 1–4).
- (pm 08/12) Tester chấm lại rubric **trước TTS** (sau pha A của dev), như lô 2, 3.
- (pm 08/12, chép SK-136) Từ đời thường không gọi tên khái niệm mà máy đếm vì là nhãn ô/thẻ: **không tính K14**, dev thêm vào `tools/content-cli/data/non-concept-words-en.txt` sau khi pm nhận từng từ (từ lẻ chỉ khi không là khối từ vựng hay từ in đậm ở bài nào; còn lại dòng nhiều từ đúng nhãn). Tên sinh vật/địa danh cụ thể có ảnh, không core, Quiz không hỏi như khái niệm: nhận ở mức bài (lý do ở dòng tự chấm), không đưa vào danh sách chung. pm quyết từng từ ngay sau dev pha A.
- (pm 08/12) **`age_words_en`/`hint_too_long` mới là lỗi do lô sinh ra:** sửa hết trước TTS, không miễn.
- (pm 08/12, sau dev pha A) **K14 bài 03:** máy 5 vì nhãn "Temperate: mild" (`03:266`) bị đếm riêng, trùng khái niệm `temperate`. **Nhận ở mức bài** (máy 5 / thật 4: climate zone, tropical, temperate, altitude); giữ nhãn vì "mild" giải nghĩa cho bé. E ghi lý do ở dòng tự chấm. Không thêm vào danh sách chung.
- (pm 08/12, sau dev pha A) **Ghép ý chính bài 04 (`gio-mua`):** máy ra [2,3,1], test ghim [2,3,5]. **Sửa chữ** (ý 3 hoặc câu đầu đoạn 5) cho ý 3 ghép đoạn 5, không sửa test; `key_point_picture` `04:29` cũng sửa chữ. Bài 04 ý 1 hoà điểm: E làm rõ thêm một từ chung nếu rẻ.
- (pm 08/12, sau tester chấm lại) **Vòng 3 sửa theo tester:** sửa hết lỗi nặng (K4 `02:156`, `02:164`, `06:166`; gợi ý lộ đáp án `02:559`, `03:368`, `03:430`, `07:596`) và lỗi nhẹ chỉ đổi chữ (K11 "only/always", K2, K9, K10, K13); câu `04:511`, `07:457` ghi "chọn tất cả" mà chỉ một đáp án đúng: sửa lời hỏi cho khớp số đáp án (đổi lựa chọn/đáp án thì tăng `version`). K11 cần ảnh mới thì giữ, ghi nợ. Thêm: đoạn `06:120` VI 263 > 260 phải rút.
- (pm 08/12, sau dev đo lại vòng 3 + tester vòng 2 ĐẠT) **Vòng 4 nhỏ trước TTS:** đoạn `03:198` VI 253 → ≤ 245 (nguy cơ tràn fit như SK-133); `rubric_sentence_length` `01:182`, `02:156` → cắt câu ≤ 12 từ (hoặc dòng `>` lý do trong khối đoạn nếu câu 13–15 từ là cần); `rubric_lead_sentence` `01:173`, `01:190`, `04:190`, `06:135` → sửa chữ, chỉ dùng `> K1:` khi câu đầu buộc nêu thuật ngữ vừa dạy (ghi lý do). `rubric_term_ceiling` `03:266` đã nhận. Sau vòng này dev kiểm lại ngay đầu pha B1 rồi mới TTS.
- (pm 08/12, sau dev pha A) **Lỗi chặn trước mọi bước:** 14 `md_bad_value` (`**` trong `text.vi:` bài 01–04, danh sách ở dev pha A) → bỏ `**` ở dòng VI (in đậm chỉ ở EN theo TEMPLATE); `age_words_en` `03:167`, `03:317`; `read_paragraph_chars` F: `05:166` (271), `06:128` (285), `06:136` (274), `07:222` (267) → rút về ≤ 245 nếu được, trần 260. Brief `vocab.weather` bài 01 theo ảnh designer chọn (`read_think_weather`).

## Câu hỏi còn mở

## Thảo luận

### dev số trước (HEAD 3a98ec3)
(dev 08/12) Đo trên bản chép `git archive HEAD content tools/content-cli/data` ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk138-140/head/` (không đụng `content/` đang sửa), bằng `content-cli` **sau SK-141** (đã bỏ `plate` khỏi `common-words-en.txt`, K8 có dạng không mạo từ), `--content-root` trỏ vào bản chép. `terms` bỏ qua bài lưu kho. Lệnh chạy lại sau khi sửa, từ `tools/content-cli`: `node src/cli.ts validate ../../content/<nhóm>/<chủ đề> --min-app-version 0.4.0 --key-points` và `node src/cli.ts terms ../../content/<nhóm>/<chủ đề>`; cả nhóm: `node src/cli.ts terms ../../content/<nhóm>`. Bản lưu cả nhóm để pha A so "ngoài lô có bài nào đổi K14": `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk138-140/pre/terms-group-scientist.txt` (426 dòng), `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk138-140/pre/terms-group-discoverer.txt` (685 dòng), `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk138-140/pre/terms-group-explorer.txt` (456 dòng).
**Toàn kho `validate` (HEAD + SK-141): 0 lỗi · 959 cảnh báo · miễn 14 chỗ bằng `>` (rubric_lead_sentence 13, rubric_number_density 1).** (959 = 955 trước SK-141 + 3 `rubric_key_point_name` mới + 1 `rubric_lead_sentence` mới ở `be-mat-trai-dat/05` vì `plates` nay là từ mới.) Số bài vượt trần K14: Scientist 15, Discoverer 25.

#### Scientist #4 `khi-hau-tren-trai-dat` (7 bài, không có bài lưu kho)
`validate --min-app-version 0.4.0 --key-points`: 0 lỗi · 76 cảnh báo; theo mã: `rubric_axis_question` 7 · `rubric_key_point_name` 0 · `rubric_lead_sentence` 13 · `rubric_number_density` 0 · `rubric_sentence_length` 18 · `rubric_term_ceiling` 1 (tổng `rubric_*` = **39**) · `read_paragraph_chars` 5 · `age_words_en` 0 · `hint_too_long` 0 · `hint_names_position` 0 · `key_point_picture` 0. Mã khác ≠ 0: `arrange_label_long` 23 · `md_needs_check` 8 · `play_message_long` 1. Chỗ miễn bằng dòng `>`: 0.
Theo bài (`rubric_*`): 01 axis 1, lead 4, sentence_length 1 · 02 axis 1, sentence_length 6 · 03 axis 1, lead 2, sentence_length 1, term_ceiling 1 · 04 axis 1, lead 3, sentence_length 2 · 05 axis 1, lead 1, sentence_length 3 · 06 axis 1, lead 3, sentence_length 3 · 07 axis 1, sentence_length 2. Bài vượt trần K14: **03** (5 > 4).
K14 máy (`terms`, trần 4):
- bài 01: K14 máy 4: climate, climate graph, average, rainfall
- bài 02: K14 máy 3: latitude, absorb, polar night
- bài 03: K14 máy 5 (!): climate zones, tropical, temperate, altitude, `temperate: mild` (một nhãn có dấu hai chấm bị đếm riêng, trùng gốc `temperate`; thật ra 4)
- bài 04: K14 máy 4: monsoon, moist, reverses, downpour
- bài 05: K14 máy 3: arid, rain shadow, polar desert
- bài 06: K14 máy 4: ocean currents, warm currents, cold currents, deep current
- bài 07: K14 máy 3: biome, conifer, tundra
Ghi chú: `climate zones`, `ocean currents`, `warm/cold currents` đều là cụm máy đếm một từ mới mỗi cụm (không tách `current`); bài 06 vừa đủ trần.
<details><summary>--key-points (ghép ý chính với ô Học, bản HEAD; Scientist ô là đoạn)</summary>

```
Ghép ý chính với ô Học (KeyPointPictures.match, validate --key-points):
scientist/khi-hau-tren-trai-dat/01-thoi-tiet-va-khi-hau.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 1 "đoạn 1" · 4 từ chung (weather, air, right, now) · điểm theo ô [4, 2, 1, 0, 0]
  ý 2 → ô 2 "đoạn 2" · 5 từ chung (climat, usual, weather, plac, year) · điểm theo ô [1, 5, 2, 1, 1]
  ý 3 → ô 4 "đoạn 4" · 7 từ chung (climat, graph, show, averag, temperatur, rainfall, month) · điểm theo ô [0, 1, 1, 7, 1]
scientist/khi-hau-tren-trai-dat/02-vi-sao-xich-dao-nong.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 2 "đoạn 2" · 7 từ chung (near, equator, midday, sun, high, sky, year) · điểm theo ô [0, 7, 1, 0, 1]
  ý 2 → ô 3 "đoạn 3" · 9 từ chung (earth, round, sunlight, reach, plac, near, pol, low, slant) · điểm theo ô [2, 1, 9, 2, 1]
  ý 3 → ô 4 "đoạn 4" · 4 từ chung (pol, slant, light, spread) · điểm theo ô [1, 0, 2, 4, 1]
scientist/khi-hau-tren-trai-dat/03-cac-doi-khi-hau.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 1 "đoạn 1" · 4 từ chung (scientist, sort, climat, zon) · điểm theo ô [4, 2, 1, 2, 1]
  ý 2 → ô 3 "đoạn 3" · 5 từ chung (zon, form, rough, band, equator) · điểm theo ô [2, 2, 5, 2, 1]
  ý 3 → ô 5 "đoạn 5" · 6 từ chung (mountain, sea, wind, chang, plac, climat) · điểm theo ô [2, 1, 1, 2, 6]
scientist/khi-hau-tren-trai-dat/04-gio-mua.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 2 "đoạn 2" · 6 từ chung (land, heat, cool, down, faster, sea) · điểm theo ô [0, 6, 1, 2, 1]
  ý 2 → ô 3 "đoạn 3" · 7 từ chung (summer, moist, wind, blow, sea, bring, rain) · điểm theo ô [1, 1, 7, 1, 3]
  ý 3 → ô 5 "đoạn 5" · 7 từ chung (winter, monsoon, revers, dry, wind, blow, sea) · điểm theo ô [1, 1, 3, 0, 7]
scientist/khi-hau-tren-trai-dat/05-sa-mac-hinh-thanh.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 1 "đoạn 1" · 5 từ chung (desert, get, littl, rain, snow) · điểm theo ô [5, 1, 0, 2, 3]
  ý 2 → ô 2 "đoạn 2" · 5 từ chung (mountain, stop, land, behind, rain) · điểm theo ô [3, 5, 2, 0, 1]
  ý 3 → ô 4 "đoạn 4" · 7 từ chung (dry, air, sink, high, abov, hot, desert) · điểm theo ô [1, 1, 0, 7, 2]
scientist/khi-hau-tren-trai-dat/06-dong-hai-luu.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 1 "đoạn 1" · 7 từ chung (ocean, current, hug, river, flow, through, sea) · điểm theo ô [7, 2, 1, 2, 2]
  ý 2 → ô 3 "đoạn 3" · 6 từ chung (warm, current, carry, heat, toward, pol) · điểm theo ô [1, 2, 6, 4, 2]
  ý 3 → ô 5 "đoạn 5" · 6 từ chung (cold, salty, water, sink, near, pol) · điểm theo ô [2, 1, 1, 2, 6]
scientist/khi-hau-tren-trai-dat/07-khi-hau-va-su-song.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 1 "đoạn 1" · 5 từ chung (warmth, water, decid, plant, grow) · điểm theo ô [5, 1, 2, 0, 0]
  ý 2 → ô 4 "đoạn 4" · 5 từ chung (tall, mountain, trip, toward, pol) · điểm theo ô [0, 0, 0, 5, 1]
  ý 3 → ô 5 "đoạn 5" · 7 từ chung (plac, similar, climat, lif, even, far, apart) · điểm theo ô [1, 1, 0, 0, 7]
```
</details>

### content-editor F (bài 5–7, 08/12, nháp AI)
Sửa 3 bài `05-sa-mac-hinh-thanh.md`, `06-dong-hai-luu.md`, `07-khi-hau-va-su-song.md` và khối bài 05–07 của `_topic.md` (misconception `deserts_always_hot` bỏ "và Gô-bi"; ghi chú `## Lộ trình` 05–07). Không chạy lệnh (không có shell): mọi số đếm là **đếm tay**, tester/dev chạy lại. Giọng theo bản mẫu bài 1: mở bằng cảnh quen hay câu hỏi, ý trước tên sau, một so sánh đời thường cho ý ẩn.

| Bài | Bậc | Mức sửa | Trượt trước → sau (tự chấm) | K14 tay |
| --- | --- | --- | --- | --- |
| 05 Sa mạc hình thành thế nào? | viết lại chữ | viết lại 5 đoạn + ý chính + chữ Quiz/Khởi động; đổi 3 lựa chọn bank q1 và 1 lựa chọn q3; giữ ảnh đoạn, Chơi, thẻ thưởng | 7 → 0 (K1, K3, K4, K5, K8 một phần, K10, K13) | 4: arid, rain shadow, inland, polar desert |
| 06 Dòng hải lưu | dựng lại (theo rà mẫu B3; thứ tự đoạn, Chơi, thí nghiệm giữ) | viết lại 5 đoạn từ câu đầu, ý chính, chữ Quiz/Khởi động; đổi 1 lựa chọn q2 và 1 đáp án q4 | 8 → 0 (K1, K3, K4, K5, K8, K10, K13, K16) | 4: ocean current, warm current, cold current, deep current |
| 07 Khí hậu quyết định nơi sống | viết lại chữ (capstone) | viết lại 5 đoạn + ý chính + chữ Quiz; đổi lựa chọn w2 (ba), bank q2 (hai), thẻ q3 (một); giữ Chơi, thẻ thưởng, Câu hỏi mở | 7 → 0 (K1, K3, K5, K10, K11, K13, K14 tay) | 4: biome, conifer, tundra, cloud forest |

"Đã học" tính Scientist #1 đến #3 và bài 01–04 (đã đối chiếu bản E đang sửa: còn `monsoon`, `climate_zone`, `tropical`, `altitude`, `latitude`, `reflect`). Lựa chọn sai ở bài 05 (q1, bài 07 w2, q2) dùng từ bài 3 đến 6: `monsoon`, `climate zone`, `polar desert`, `rain shadow`; **nếu E bỏ `monsoon` hay `climate zone` khỏi bài 3, 4 thì báo F** (đổi lựa chọn). Không dùng "glacier", "valley", "canyon", "tide", "savanna", "rainforest" làm lựa chọn nữa (từ chưa học hoặc lấp chỗ, K11, K14). "rainforest" vẫn nằm trong đoạn hai bài 07 (từ Explorer, không in đậm, không thuật ngữ in đậm): ghi để tester xem ("từ lạ" ở `terms`).

**Câu hỏi trục và đoạn cuối trả lời** (K5): 05 "Why do some places get almost no rain?" (đoạn năm: "every desert is a place that wet air rarely reaches"); 06 "How does the sea carry heat round the world?" (đoạn năm: "surface and deep currents carry heat round the world"); 07 "How does climate decide what lives where?" (đoạn năm: "life changes from place to place because climate does"). Câu hỏi dẫn trong đoạn đọc: 05 đoạn 1, 2, 4, 5; 06 đoạn 2, 3, 4; 07 cả năm đoạn.

**Ghép ý chính dự kiến** (đếm tay theo câu đầu đoạn; dev chạy `validate --key-points`): 05 [1, 2, 4] · 06 [1, 3, 5] · 07 [1, 4, 5], **trùng bảng `KeyPointPicturesTests` hiện tại, ios-dev không phải sửa dòng test nào**. Điểm dự kiến (từ chung, ghi tay): 05 ý một 4 (đoạn 1; đoạn 4 và 5 một từ), ý hai 3 (đoạn 2), ý ba 4 (đoạn 4; đoạn 1 hai từ); 06 ý một 4, ý hai 4 (đoạn 3; đoạn 4 một từ), ý ba 5 (đoạn 5; đoạn 3 hai từ); 07 ý một 3, ý hai 5, ý ba 3. Sát ngưỡng: 05 ý ba (đoạn 4 thắng đoạn 1 bốn so hai), 07 ý một và ý ba (ba từ chung, ô khác một từ). Nếu máy báo `key_point_picture`, đổi câu đầu đoạn (không đổi ý chính).

**id bỏ** (lý do: lựa chọn lấp chỗ hay chữ không có trong đoạn đọc, K10, K11, K14):
- 05: bank `q1_glacier`, `q1_valley`, `q1_canyon`; option `q3_trees`.
- 06: bank `q2_tide`.
- 07: option `w2_glacier`, `w2_valley`, `w2_canyon`; bank `q2_savanna`, `q2_rainforest`; item `q3_hunters` (đổi thành `q3_biome`).
Mọi `id:` cấp bài, khối, câu giữ nguyên. **Khối mới `id:` trống (dev chạy `ids`):** 05 bank `q1_polar_desert`, `q1_monsoon`, `q1_climate_zone`, option `q3_climbing`; 06 bank `q2_cold_current`; 07 option `w2_polar_desert`, `w2_monsoon`, `w2_climate_zone`, bank `q2_polar_desert`, `q2_conifer`, item `q3_biome`. (Option/bank/item trong repo mẫu không có dòng `id:` riêng, chỉ khoá `#### …`; dev xem lại nếu `ids` cần gì thêm.)

**`version` tăng (đổi đáp án, lựa chọn hay hỏi điều khác):** 05 q1 1 → 2, q3 1 → 2; 06 q2 1 → 2, q4 1 → 2 (đáp án "đưa nước lạnh về xích đạo" thành "làm lạnh không khí phía trên một bờ biển"); 07 w2 1 → 2, q2 1 → 2, q3 1 → 2. **Giữ 1:** 05 q2, q4, q5, q6, w1, w2; 06 q1, q3, q5, q6, w1, w2; 07 q1, q4 (đổi chữ một lựa chọn, cùng nghĩa), q5, q6, w1, w3; Chơi, thí nghiệm, Câu hỏi mở các bài không đổi (chỉ đổi chữ cùng nghĩa ở gợi ý, giải thích).

**Ảnh → designer** (chữ đổi, ảnh giữ; chỉ giấy cắt mới, không AI; mỗi brief đã ở bài):
1. 05 bank `q1_polar_desert` (mặt băng phẳng), `q1_monsoon` (gió từ biển vào đất liền), `q1_climate_zone` (quả cầu ba dải); 05 option `q3_climbing` (gió dày leo đồi, mây mưa phía trên). Bốn hình giấy cắt mới; gỡ `q1_glacier`, `q1_valley`, `q1_canyon`, `q3_trees` (đã grep: bài 7 w2 từng mượn ba hình đầu; nay bài 7 mượn ba hình mới).
2. 06 bank `q2_cold_current` (dải nước lạnh sẫm sát mặt biển); gỡ `q2_tide`. Một hình giấy cắt mới.
3. 07: `q3_biome` giữ hình báo/linh dương của `q3_hunters`, thêm Mặt Trời và mây mưa nhỏ (brief ở item); `q2_polar_desert` mượn `read_p5` bài 5 (thêm một chỗ dùng, ảnh đó đang ba chỗ ở bảng bài 5: **designer kiểm lại số chỗ**, nếu quá ba thì chọn ảnh khác cho bank này); `q2_conifer` mượn hình từ vựng `conifer` (hai chỗ); gỡ hai ảnh thật `q2_savanna`, `q2_rainforest`.
4. Mọi ảnh đoạn đọc, ba `think`, thẻ Chơi, hình nền Chơi, thẻ thưởng: giữ. Đoạn ba bài 05 (Gô-bi giấy cắt có tuyết mỏng) giữ dù chữ đoạn không còn nói mùa đông (cảnh vẫn hợp "xa biển"). Đoạn bốn bài 07 không còn câu "đỉnh phủ băng" (ngọn núi `lifeMountain` giữ nguyên, đỉnh băng chỉ còn ở Chơi).

**Tác động test → ios-dev:**
- `KeyPointPicturesTests` (`QuizWaveOneTests.swift` 776–782): giữ nguyên 05 [1, 2, 4], 06 [1, 3, 5], 07 [1, 4, 5] nếu máy xác nhận như trên.
- `SK105ScientistTopic4UITests`: grep không thấy chữ hay khoá lựa chọn của bài 05–07 bị đổi (không đổi Chơi, thí nghiệm, số câu). Chỉ cần chạy lại.
- Đo fit mọi đoạn bật VI của 05, 06, 07 (đoạn dài nhất soạn: EN ≈ 245 ký tự bài 07 đoạn một, VI ≈ 245 bài 06 đoạn ba, bài 07 đoạn một và năm; ước tay, **chưa đo**). Không thêm `fact` mới (đoạn một bài 05 giữ `fact`).
- Số clip mới: gần như toàn bộ chữ đoạn đọc, ý chính, giải thích, gợi ý, feedback của 05–07 đổi (dev ước lượng lại sau `ids`).

**`[CẦN KIỂM]` mới (đã ghi dưới đoạn, pm cộng vào `docs/cho-duy.md` mục 9):**
1. 05 đoạn ba: "xô thủng cạn nước" cho gió mất dần hơi nước trên đường dài qua đất liền.
2. 05 đoạn hai: "ly nước đá đọng nước bên ngoài" cho không khí lạnh đi thì hơi nước ngưng lại (cùng nguyên lý với không khí leo núi lạnh đi).
3. 06 đoạn một: "biển cũng có những dòng sông của riêng nó"; đoạn năm "dòng chảy như một dòng sông rất chậm" (dòng sâu chảy vài xăng-ti-mét mỗi giây).
4. 06 đoạn ba: "ngoài khơi miền đông Ca-na-đa, gần xích đạo hơn, băng vẫn hình thành" (biển La-bra-đo có băng mùa đông); thay câu nói cả nước Ca-na-đa.
5. 07 đoạn bốn: "leo núi giống như một chuyến đi về phía một cực" (cùng điểm "lạnh dần, cây đổi dần"; không giống ở độ dài ngày).

**Chưa chắc / đề xuất:**
- Đoạn ba bài 05 bỏ câu "mùa hè nóng, mùa đông lạnh buốt" của Gô-bi (K15: bốn sự kiện mới trong một đoạn); đổi theo: feedback q4 bỏ nhắc mùa đông, `correction` của `deserts_always_hot` bỏ "và Gô-bi". Nếu pm muốn giữ Gô-bi lạnh, cách ít tốn nhất là thêm `fact` ngắn ở đoạn ba (kéo theo đo fit).
- Bài 06 đoạn hai (hạt trôi) và đoạn một đều giữ hạt "đậu biển" làm bằng chứng; ý "dòng lạnh chảy từ hai cực về xích đạo" (câu trượt K3 ở rà mẫu) **bỏ** khỏi đoạn bốn, nên q4 đổi đáp án như trên.
- Bài 06 và 07 dùng "denser" (06) và "rainforest" (07) không in đậm: "denser" học ở Scientist #3 bài 1 (`dense`; đã đối chiếu tên từ, **chưa mở bài 1 #3 kiểm chữ**), "rainforest" thuộc Explorer; nếu `terms` báo thành K14 mới ở 07 thì đổi "rainforest" thành "thick forest".
- Bài 05 w2 và bài 06 w2 dùng "slant", "spread thin", "equator ... straight on" của bài 2 và 3 do E đang sửa: E đổi cách nói thì sửa giúp cho khớp (đã thấy bài 02 còn dùng "slant").
- Chưa đo ký tự VI bằng máy; ba đoạn VI sát mức (06 đoạn ba, 07 đoạn một, đoạn năm khoảng 245) có thể vượt 260 nếu đếm có dấu cách khác. Nếu tràn, ưu tiên cắt câu đỡ (câu đặt tên) chứ không cắt câu hỏi dẫn.

### content-editor E (bài 1–4 và _topic.md, 08/12, nháp AI)
Sửa 4 bài `01-thoi-tiet-va-khi-hau.md`, `02-vi-sao-xich-dao-nong.md`, `03-cac-doi-khi-hau.md`, `04-gio-mua.md` và phần dùng chung + khối 01–04 của `_topic.md` (misconception `same_latitude_same_climate` bỏ "và gió"; dòng Ranh giới "Trong chủ đề" và "reflect/absorb"; Chấm Mức D2; mỗi khối Lộ trình 01–04 thêm một dòng SK-138; Lộ trình Play/q5 không đổi). Không chạy lệnh: mọi số đếm là **đếm tay**, tester/dev chạy lại. Mỗi bài có hai dòng tự chấm ("K1–K16 (SK-138, 08/12)" và "Soát K5, K8, K10, K13") dưới `## Ý chính`.

| Bài | Bậc | Mức sửa | Trượt trước → sau (tự chấm) | K14 tay |
| --- | --- | --- | --- | --- |
| 01 Thời tiết và khí hậu | viết lại chữ (6 nặng trượt, sát ngưỡng dựng lại; giữ thứ tự đoạn, Chơi, ảnh) | viết lại 5 đoạn + ý chính + chữ Quiz/Khởi động; thêm từ `weather`, bỏ `rainfall` | 9 → 0 | 4: weather, climate, average, climate graph |
| 02 Vì sao xích đạo nóng | viết lại chữ | viết lại 5 đoạn + ý chính + Quiz; thêm `reflect`, bỏ `absorb`; q5 suy từ "bounce" | 9 → 0 | 4: latitude, reflect, midnight sun, polar night |
| 03 Các đới khí hậu | viết lại chữ | viết lại 5 đoạn + ý chính + Quiz; bỏ `desert` (cả alt, Chơi, fact); bỏ điều không có trong đoạn (sương giá, rừng thông, "không khí ít nước") | 9 → 0 | 4: climate zone, tropical, temperate, altitude |
| 04 Gió mùa | viết lại chữ | viết lại 5 đoạn + ý chính + Quiz + giải thích thí nghiệm; bỏ vapour, condense; giữ thí nghiệm, Chơi | 9 → 0 | 4: monsoon, moist, downpour, reverse |

"Đã học" tính Scientist #1 đến #3 và bài trước trong chủ đề (Discoverer không tính). Câu hỏi trục: 01 "How are weather and climate different?"; 02 "Why are the poles cold, even when the Sun never sets?"; 03 "What pattern do climates follow, and what bends it?"; 04 "Why does a monsoon bring rain in summer but not in winter?". Đoạn cuối mỗi bài trả lời câu trục; câu hỏi dẫn trong đoạn đọc ở cả bốn bài (01 đoạn 4; 02 đoạn 1, 5; 03 đoạn 3; 04 đoạn 1).

**Ghép ý chính dự kiến** (đếm tay theo câu đầu đoạn; dev chạy `validate --key-points`): 01 [1,2,4] · 02 [2,3,4] · 03 [1,3,5] · 04 [2,3,5], **trùng bảng `KeyPointPicturesTests` hiện tại, ios-dev không phải sửa dòng test nào** nếu máy xác nhận. Câu đầu đoạn dự kiến: 01 đoạn 1 "A sunny morning can turn into a stormy afternoon.", đoạn 2 "But a place is usually warm, or usually cool, year after year.", đoạn 4 "Scientists draw bars to show how warm and wet each month usually is."; 04 đoạn 2 "At the beach, the sand heats up faster than the sea.", đoạn 3 "In summer, wind blows in from the sea to the hot land.", đoạn 5 "In winter, the land cools faster, so the wind turns around." Sát ngưỡng: 01 ý hai/đoạn 2 và 04 ý hai/đoạn 2 (ít từ chung, ghi tay); nếu máy báo `key_point_picture`, đổi câu đầu đoạn, không đổi ý chính.

**id bỏ:**
- 01: vocab `rainfall` (id a52a9567-6627-4557-bea9-f5d01ae679d6; từ thứ năm, K14 ≤ 4, đoạn đọc không còn dạy).
- 02: vocab `absorb` (id 2b59386a-25a2-48a7-8089-d111bea15b8d; bỏ ý đất sẫm hấp thụ, K14; thay bằng `reflect`).
- 03, 04: không bỏ id.
Mọi `id:` cấp bài, khối, câu khác giữ nguyên.

**`version` tăng:** 01 q2 1 → 2 (nhãn bank `q2_rainfall` thành "rain"); 03 q2, q3, q4 1 → 2 (q2 hai nhãn "Cool winter days", "Four seasons in a year"; q3 bỏ "pine forests" khỏi câu hỏi; q4 đáp án nói "dry zone"); 04 w2 1 → 2 (nhãn "It turns into cloud drops", bỏ water vapour/condense), q3 1 → 2 (đáp án "The monsoon wind reverses" thay "Rivers shrink"). Giữ 1: các câu còn lại (chỉ đổi giải thích, gợi ý, feedback); 02 q5 giữ 1 (đáp án vẫn đúng, chỉ đổi lý do từ absorb sang bounce).

**Khối mới `id:` trống (dev chạy `ids`):** 01 vocab `weather`; 02 vocab `reflect`.

**Ảnh → designer:**
1. 04 option `q3_dry_river` (key giữ để khỏi vỡ test): hình giấy cắt mới, hai dải gió ngược chiều (brief ở bài, thay hình sông cạn). Gỡ hình sông cạn cũ.
2. 03 bank `q2_autumn` (nhãn nay là "Four seasons in a year"): hình lá thu cũ vẫn dùng được; nếu muốn khớp hơn, mượn kiểu "cây bốn mùa" của Scientist #1 bài 2 `q2_season`. Không bắt buộc.
3. Mồ côi sau khi bỏ từ: 01 hình từ vựng `rainfall`; 02 hình từ vựng `absorb` (đá bazan sẫm). Designer gỡ hoặc dùng lại cho `weather`/`reflect` nếu hợp (hình mới cho hai từ này: brief đã ở bài).
4. Mọi ảnh đoạn đọc, `think`, thẻ Chơi, hình nền Chơi, thẻ thưởng: giữ. Alt của hình đoạn 3 bài 03 và hình q2 bài 04 đã đổi chữ (không còn desert, vapour).

**Tác động test → ios-dev:**
- `KeyPointPicturesTests`: giữ nguyên bốn dòng, như trên.
- Khoá lựa chọn đổi nghĩa nhưng key giữ: 01 `q2_rainfall` (nhãn "rain"); 03 `q2_frost`, `q2_autumn`; 04 `q3_dry_river`; 04 w2 nhãn. Nếu UI test nào grep chữ nhãn cũ ("Rivers shrink", "Frost", "pine"), cần cập nhật (em chưa grep thư mục `apps/ios`, ngoài vùng sửa).
- Từ vựng: 01 `rainfall` → `weather`; 02 `absorb` → `reflect` (kiểm test đếm thẻ từ vựng, nếu có).
- Đo fit mọi đoạn bật VI của 01–04 (đoạn dài nhất EN ≈ 248 ký tự bài 03 đoạn 5; ước tay, **chưa đo**). Số clip mới: gần như toàn bộ chữ đoạn đọc, ý chính, giải thích, gợi ý, feedback đổi.

**Cho F (bài 05–07):** các từ F dùng từ bài 1–4 vẫn còn được dạy: `monsoon`, `moist` (04), `climate zone`, `tropical`, `altitude` (03), `latitude`, `reflect` (02). Hai từ bỏ: `rainfall` (01), `absorb` (02): F đừng dùng làm lựa chọn "đã học". Bài 03 giờ chỉ nói núi và biển bẻ dải khí hậu (không gió). "slant" còn ở ý chính bài 02 ("low slant"); "spread thin" của bài 02/03 nay là "spreads out" (bài 02 ý 3), F nếu đang mượn "spread thin" ở w2/bài 05 thì đổi theo. `desert` không dạy ở 01–04 (bài 03 gọi "dry zone"), F tự do dùng ở bài 05.

**`[CẦN KIỂM]` mới (đã ghi dưới đoạn):**
1. 01: "giá trị thường gặp, the average" (đơn giản hoá cho trẻ); so sánh "một bài kiểm tra tệ so với điểm cả năm" cho thời tiết so với khí hậu.
2. 02: so sánh bóng đổ dài/ngắn (nắng xiên/thẳng); so sánh chùm đèn pin loe rộng.
3. 03: giữ các dòng cũ; thêm không gì khác ngoài đơn giản hoá "bốn mùa ở đới ôn hoà".
4. 04: chỉ giữ và làm gọn các dòng cũ (gió mùa tên gọi, đất–biển, mô hình đơn giản); bỏ ý "hàng tỉ người".

**Chưa chắc:**
- K14 tay so với máy: `weather`, `average`, `reflect`, `moist`, `downpour`, `reverse` là từ khá thường, máy có thể không tính là khái niệm (thì K14 còn thấp hơn, tốt) hoặc ngược lại tính thêm từ ứng viên trong đoạn (vd `polar`, `rainforest`, `savanna`, `Sahara`, `Amazon`, `Congo`, `Indonesia`); em nhận ở mức bài, chờ pm xác nhận.
- Độ dài ký tự: bài 03 đoạn 5 EN ≈ 248 và VI sát 245; nếu máy báo quá 260 thì cắt câu đỡ.
- 01 xếp "viết lại chữ" hay "dựng lại chữ" tuỳ pm đếm nặng trượt; thứ tự đoạn và Chơi giữ nên em chọn mức nhẹ hơn.
- 04 `q3_dry_river`: giữ key cũ nhưng nghĩa mới; nếu muốn sạch thì dev đổi thành `q3_reverses` kèm test.
- Số từ tổng bài (150–250): 01–04 soạn trong khoảng 195–215 (đếm tay).

### dev pha A (08/12; swap đầu lượt 12,96 / 14 GB used, free 1,38 GB; cuối lượt 13,66 GB, free 1,70 GB; chưa TTS, chưa build, chưa images fetch)
(dev 08/12; `content-cli` sau SK-141. "Trước" = mục `dev số trước` ở trên. Cây làm việc chỉ chạm `ids`. Số "sau" đo trên **bản chép ở scratchpad đã bỏ dấu `**` ở 14 dòng VI bị lỗi chặn** (bên dưới), vì bản thật dừng ở bước 1 và chưa chạy luật tuổi/rubric; số này là dự báo khi E sửa xong.) Phần *Đá và đất* (cả 14 bài) ghi ở `SK-140`.

**LỖI CHẶN `validate` (14 lỗi, cùng mã `md_bad_value` → content-editor E, 4 bài 01–04):** `text.vi: chỉ in đậm từ vựng ở text.en (phụ đề tiếng Việt không có từ chạm được); bỏ dấu **`. Bài 05–07 (F) không có. Mỗi dòng là đoạn đọc VI còn `**`: `01-thoi-tiet-va-khi-hau.md` 141, 151, 183 · `02-vi-sao-xich-dao-nong.md` 157, 165, 189 · `03-cac-doi-khi-hau.md` 141, 149, 159, 198 · `04-gio-mua.md` 142, 183, 191, 199. Chỉ cần xoá `**` trong `text.vi:` (không đổi chữ). Toàn kho thật: **14 lỗi · 867 cảnh báo** (khi-hau dừng bước 1 nên chưa tính hết); dự báo sau khi sửa: **0 lỗi · 905 cảnh báo** (959 trước; miễn bằng `>` vẫn 14: rubric_lead_sentence 13, rubric_number_density 1).

**`ids`:** 2 id mới điền: `01` `weather` (`610bdb1d-8063-4b9c-ad14-327c1e9d06f4`, dòng 604), `02` `reflect` (`549c91f8-053b-49ce-b70e-b9e1764ebb0a`, dòng 620). **`git diff` dòng `-id:`:** 2, đúng danh sách E: `rainfall` (01), `absorb` (02). F không bỏ id nào. Không dòng nào ngoài danh sách.

**Cảnh báo theo mã, trước (HEAD) → sau (dự báo):** 76 → 46.
| mã | trước → sau |
| --- | --- |
| `rubric_axis_question` | 7 → 0 |
| `rubric_key_point_name` | 0 → 0 |
| `rubric_lead_sentence` | 13 → **4** |
| `rubric_sentence_length` | 18 → **2** |
| `rubric_term_ceiling` | 1 → **1** (bài 03, xem dưới) |
| `rubric_number_density` | 0 → 0 |
| `read_paragraph_chars` (VI > 265) | 5 → **4** |
| `age_words_en` (Scientist trần 15 từ) | 0 → **2** |
| `key_point_picture` | 0 → **1** |
| `hint_too_long`, `hint_names_position` | 0 → 0 |
| `image_reuse_target_missing`, `md_ref_unknown` | 0 → 0 |
| `arrange_label_long` / `md_needs_check` / `play_message_long` | 23 → 23 / 8 → 8 / 1 → 1 (không đổi) |
Tổng `rubric_*` 39 → **7**.
Dòng còn lại (file:dòng): `rubric_lead_sentence` 01:173 (`climate`), 01:190 (`climate`), 04:190 (`moist`) → E; 06:135 (dạng định nghĩa, câu "Why is a coast beside a cold sea so dry?") → F · `rubric_sentence_length` (13 từ, cần dòng `>` lý do hoặc rút) 01:182 → E, 07:213 → F · `age_words_en` 03:167 (17 từ), 03:317 (16 từ) → E · `read_paragraph_chars` (VI > 265) **05:166 = 271, 06:128 = 285, 06:136 = 274, 07:222 = 267** → F (F ước tay ≈ 245, thực tế vượt) · `key_point_picture` 04:29 → E (xem mục ghép ý chính).
**Đoạn ≥ 240 ký tự (EN/VI, không tính `**`; \* = vượt trần VI 265):** 02:148 VI 240 · 02:188 EN 241 · 03:197 EN 243 · 03:198 VI 253 · 05:166 VI 271\* · 06:120 VI 263 (sát) · 06:127 EN 250 · 06:128 VI 285\* · 06:135 EN 258 · 06:136 VI 274\* · 06:166 EN 240 · 06:167 VI 255 · 07:166 EN 240 · 07:183 VI 240 · 07:222 VI 267\*. Bài 01 không có đoạn nào ≥ 240. ios-dev đo fit trên các dòng này.

**Ghép ý chính (`--key-points`) sau, so `KeyPointPicturesTests` (`QuizWaveOneTests.swift` ~776–782):** 01 [1,2,4] · 02 [2,3,4] · 03 [1,3,5] · **04 [2,3,1]** · 05 [1,2,4] · 06 [1,3,5] · 07 [1,4,5].
- **Dòng phải đổi hoặc chữ phải sửa: `gio-mua`.** Máy ra [2,3,**1**], test đang [2,3,5]. Ý 2 và ý 3 cùng nhắm đoạn 3 (4 điểm so 3), ý 3 hoà đoạn 3 với đoạn 5 (3/3) nên app đẩy ý 3 về đoạn 1. Cách rẻ: E sửa chữ ý 3 hoặc câu đầu đoạn 5 cho thêm ≥ 2 từ chung (đoạn 5 "In winter, the land cools faster, so the wind turns around." với ý 3; chữ như `winter`, `monsoon`, `dry`); khi đó giữ [2,3,5] và không sửa test. Nếu pm chọn giữ chữ, ios-dev đổi dòng thành [2,3,1] (hình thẻ Tổng kết ý 3 sẽ là đoạn 1: sai nghĩa, không khuyến nghị).
- Mọi dòng khác giữ y nguyên (E, F dự báo đúng).
- Ý sát ngưỡng (hiệu ≤ 1 hay chỉ 2 điểm): 01 ý 1 (2/1) và ý 2 (3/2) · 03 ý 3 (3/2) · **04 ý 1 hoà 3/3 giữa đoạn 2 và đoạn 5** (app lấy ô nhỏ hơn, hiện đúng nhưng mong manh) · 07 ý 3 (3/2).

**K14 máy (`terms`, trần 4), mỗi từ và chỗ xuất hiện (bold+vocab = in đậm trong đoạn và khối từ vựng; label = nhãn ô/thẻ):**
- 01: 3: `climate` (:15, bold+vocab), `climate graph` (:21, bold+vocab), `average` (:150, bold+vocab). `weather` máy coi là đã gặp ở bài trước (không tính); E đếm tay 4 gồm `weather`.
- 02: 2: `latitude` (:156, bold+vocab), `polar night` (:188, bold+vocab). `reflect`, `midnight sun` máy coi đã gặp (E đếm tay 4).
- 03: **5 (!)**: `climate zones` (:15), `tropical` (:148), `temperate` (:158), `altitude` (:197) đều bold+vocab, và **`temperate: mild` (:266, label)** = nhãn thẻ "Temperate: mild" bị đếm riêng, trùng gốc `temperate`. **Thật là 4**, E đếm 4. Đề xuất cho pm: (a) E đổi nhãn thành "Mild" hay "Temperate" (hết dấu hai chấm) hoặc (b) dev tách nhãn ở dấu `:` trong `terms` (nhưng `tools/content-cli` đang do tester giữ SK-141: ghi đề xuất, không sửa). Lệch với E: không có.
- 04: 4: `monsoon` (:15), `moist` (:71), `downpour` (:190), `reverses` (:198) đều bold+vocab. Khớp E.
- 05: 3: `arid` (:109), `rain shadow` (:119), `polar desert` (:165), đều bold+vocab. `inland` máy coi đã gặp (bài 03 hay ngoài chủ đề), F đếm tay 4.
- 06: 4: `ocean current` (:15), `warm current` (:127), `cold current` (:135), `deep current` (:166), đều bold+vocab. Khớp F; đúng trần, không dư.
- 07: 3: `biome` (:166), `conifer` (:182), `tundra` (:182), đều bold+vocab. `cloud forest` máy "bỏ qua (từ thường)" (F đếm tay 4, bold ở :213 và nhãn :395 và khối từ vựng).
**Bài vượt trần: chỉ 03 (máy 5, thật 4).** Không ứng viên "từ đời thường / tên sinh vật" cần pm quyết ở Scientist. (`rainforest` ở 07, F lo thành K14: máy không đếm; nằm ở "từ lạ khác" nếu có.)

**`terms` cả nhóm Scientist so trước (`pre/terms-group-scientist.txt`):** 67 bài, 15 bài vượt trần như trước; **không bài nào ngoài chủ đề này đổi K14.**

**Ước lượng clip mới** (chuỗi Spoken đổi so HEAD, không có trong `content/.audio/index.json`; đã `import` ra scratchpad, không TTS): Scientist #4 **≈ 244 chuỗi EN mới, ≈ 242 chuỗi VI mới** (duy nhất trong chủ đề; trong đó chưa có trong cache: 241 EN, 239 VI). Theo bài (EN mới/tổng · VI mới/tổng): 01 35/118 · 35/118; 02 26/119 · 26/119; 03 40/117 · 40/117; 04 29/140 · 29/139; 05 38/116 · 38/116; 06 33/133 · 33/130; 07 47/125 · 45/124; topic 0. (Ước lượng cận trên: VI còn phụ thuộc `tts-vi/variants.json`, và chuỗi tăng nếu E, F sửa chữ để vá các lỗi trên.)

### designer 08/12 (lô 4)
(designer 08/12) Làm trên file mục chọn ảnh `content/images/scientist/khi-hau-tren-trai-dat/*.json`, mã vẽ `design/illustrations/khi-hau-tren-trai-dat/bai4.mjs`, `bai5.mjs`, `bai6.mjs`, `bai7.mjs`; JPEG ở `content/images/own/khi-hau-tren-trai-dat/`, SVG ở `design/illustrations/khi-hau-tren-trai-dat/svg/`. Không chạy `images fetch`, `build`, `tts`. `images check` chạy được nhưng chưa kiểm được chủ đề này (`.md` còn `id:` trống, chờ `ids`). Mọi hình mới là giấy cắt tự vẽ (`own`, `method: drawn`, tác giả/giấy phép "Science Kids"), không ảnh AI, không chữ, không stroke.

**Hình mới (6 file, mỗi file một SVG + một JPEG):**
- 05 bank `q1.q1_polar_desert` (mặt băng phẳng), `q1.q1_monsoon` (biển trái, đất phải, một dải gió dày vào đất, hai đám mây xám, không mưa để khác `w1`), `q1.q1_climate_zone` (vòm quả cầu ba dải ôn hoà · khô · nhiệt đới, không châu lục); cả ba khung ngang 3:2 như `q1_rain_shadow`. Thay ba thẻ cũ.
- 05 option `q3.q3_climbing` (khung tròn, gió dày leo sườn đồi, đám mây đang mưa ngay trên đồi). Thay `q3_trees`.
- 06 bank `q2.q2_cold_current` (dải nước xanh sẫm sát mặt biển, bờ cát nâu ở xa; khung vuông như `q2_warm_current`, `q2_wave`). Thay `q2_tide`.
- 04 option `q3.q3_dry_river`: **khoá giữ**, hình mới (hai dải gió kem ngược chiều trên sơ đồ đất–biển trung tính, không Mặt Trời, không mây). Khác `q4_reverses` (nền trời, không đất biển). Title đổi theo `alt.en` mới.
- 07 option `q3.q3_biome`: không vẽ lại. Hình `q3_hunters` cũ đã có Mặt Trời, mây mưa nhỏ, báo và hai linh dương (cùng bộ `lifeLadder` với ba thẻ kia), nên đổi khoá thành `q3_biome`, đổi title theo `alt.en` mới, vẽ lại cùng hình qua `bai7.mjs`.

**Khoá gỡ (đã grep `same_as` chéo bài, chéo chủ đề, cả bài lưu kho: không chỗ nào khác trỏ tới):** 01 `vocab.rainfall` (ảnh `q2_rainfall` giữ vì còn là thẻ q2); 02 `vocab.absorb` (ảnh Flickr đá ba-dan, CC BY, James St. John: bỏ khỏi mục chọn); 05 `q1_glacier`, `q1_valley`, `q1_canyon`, `q3_trees` (xoá luôn JPEG và SVG); 06 `q2_tide` (xoá JPEG, SVG); 07 `w2_glacier/valley/canyon` (nay `w2_polar_desert`, `w2_monsoon`, `w2_climate_zone` mượn `q1_*` mới của bài 05), `q2_savanna`, `q2_rainforest` (hai ảnh Commons gỡ khỏi mục chọn, nay `q2_polar_desert` mượn `read_p5` bài 05 và `q2_conifer` mượn `vocab.conifer`), `q3_hunters` → `q3_biome`.
**Khoá thêm:** 01 `vocab.weather` → `read_think_weather` (cây cọ có một đám mây mưa đi qua; **khác brief E** ghi `read_p1`, xem dưới); 02 `vocab.reflect` → `arrange_reflect` (đúng brief).
**Title sửa theo `alt.en` mới (ảnh giữ):** 03 `read_p4`, 04 `w2_cloud`, 06 `q4_cold`.

**Số chỗ dùng:** `read_p5` bài 05 hiện 3 (đoạn năm, câu hỏi mở, `vocab.polar_desert`); thêm `q2_polar_desert` bài 07 thành 4 trên hai bài. `images check` đếm `image_reused` theo từng bài dùng (bài 05: 3, bài 07: 1), và trong bài 07 `w2_polar_desert` (hình giấy cắt) khác `q2_polar_desert` (ảnh thật) nên không hiện hai lần: giữ như F. Nếu pm muốn mỗi ảnh nhiều nhất 3 chỗ tính cả hai bài, đổi brief `vocab.polar_desert` bài 05 (dòng ~632) sang `q1_polar_desert`, rồi báo designer sửa một dòng JSON. `read_p1` bài 01 đã 3 chỗ (đoạn, w2 ẩn, q1): `vocab.weather` mượn nó sẽ thành 4 nên em chọn `read_think_weather` (một chỗ).

**Việc còn:**
- → content-editor E: sửa brief `vocab.weather` ở `01-thoi-tiet-va-khi-hau.md` (dòng ~610) thành "Dùng lại hình `read_think_weather`." (hiện ghi `read_p1`); alt EN hiện ghi "Dark storm clouds rolling over a sunny field" nên đổi thành "A palm tree with one small rain cloud passing" (alt của hình đó).
- → content-editor F (không bắt buộc): xem mục số chỗ dùng ở trên.
- → dev pha B: `images fetch` sáu `own` mới và các title sửa (title/`own.file` đổi so với lần fetch trước nên fetch lại); các khoá gỡ không còn trong JSON nên cache cũ thành mồ côi (không cần xoá tay).
- → ios-dev: grep `apps/` không thấy chỗ nào ghi cứng khoá bị gỡ; `q3_dry_river` giữ khoá.

### content-editor vòng 2 (08/12, nháp AI)
(content-editor 08/12; không chạy lệnh, mọi số là **đếm tay**; không đổi ý, đáp án, `id:`, `version`; ảnh và test không đụng.) Số dòng dưới là dòng hiện tại (không đổi vì chỉ sửa trong dòng).

1. **Lỗi chặn `md_bad_value`:** bỏ `**` ở 14 dòng `text.vi:` (đoạn đọc VI): 01:141, 151, 183 · 02:157, 165, 189 · 03:141, 149, 159, 198 · 04:142, 183, 191, 199. Grep lại `text.vi:`/`.vi:` có `**` trong cả 7 bài: 0 chỗ (05–07 sạch). In đậm chỉ còn ở EN.
2. **`age_words_en`:** 03:167 (17 từ) → "A dry graph has tall orange bars but tiny blue bars. Little rain falls." (câu dài nhất 10 từ; VI 03:168 tách hai câu theo). 03:317 (16 từ) → "The word is tropical. That zone is near the equator, so it is hot all year." (câu dài nhất 12 từ; VI 03:318 tách theo). Không còn câu EN > 15 từ ở hai chỗ này.
3. **Bài 04 ghép ý chính:** (a) ý 3 EN dòng 31 thêm "around": "In winter, the wind turns around, and dry air blows out to sea." (13 từ); (b) câu đầu đoạn 5 (04:198) thành "In winter, the land cools faster, so the dry wind turns around." (12 từ; thêm "dry"), câu ba đoạn 5 "Dry wind now blows out to sea." đổi "Now it blows out to sea." (tránh lặp), VI 04:199 theo ("nên gió khô quay ngược lại … Giờ gió thổi ra biển."); (c) câu đầu đoạn 2 (04:151) thành "At the beach, sand heats and cools faster than the sea." (11 từ; VI "cát nóng lên và nguội đi nhanh hơn biển"). **Ghép dự kiến (tay):** ý 1 → đoạn 2 (heat, cool, faster, sea = 4; đoạn 5 = 3, hơn 1) · ý 2 → đoạn 3 (summer, wind, blow, sea = 4) · ý 3 → đoạn 5 (winter, wind, turn, around, dry = 5; đoạn 3 = 3, hơn 2) = **[2,3,5]** khớp test. Dòng ghi chú ghép ở 04:36 đã cập nhật. Dev chạy lại `--key-points` để xác nhận (đặc biệt ý 1, hơn 1 điểm).
4. **`read_paragraph_chars` (VI, đếm tay có dấu cách, không `**`):** 05:166 271 → **244** (bỏ "Qua nhiều năm", "được", "là nơi") · 06:128 285 → **244** (rút "băng qua"→"qua", "của nó", "các", "đúng như vậy"; giữ đủ bốn ý và câu đặt tên) · 06:136 274 → **239** (câu hỏi dẫn rút "một vùng … như vậy"; bỏ "được", "hình thành") · 07:222 267 → **241** (câu hỏi dẫn "Hai nơi xa nhau, cùng khí hậu, có giống nhau không?"; bỏ "đều"; câu cuối "…vì khí hậu cũng đổi"). Giữ câu hỏi dẫn, câu đầu đoạn (EN không đổi nên ghép ý chính bài 05–07 không đổi), câu đỡ. EN các đoạn này không đổi: 05:165 = 235; 06:127 = 250; 06:135 = 258; 07:221 (không ≥ 240 theo dev).
   **Đo lại mọi đoạn ≥ 240 ký tự (số dev, chưa đo lại bằng máy; chỗ tay sửa ghi số mới):** 02:148 VI 240 · 02:188 EN 241 · 03:197 EN 243 · 03:198 VI 253 · 06:120 VI 263 · 06:127 EN 250 · 06:135 EN 258 · 06:166 EN 240 · 06:167 VI 255 · 07:166 EN 240 · 07:183 VI 240 · hết (bốn chỗ đã rút ở trên). Bài 04 đoạn 2 và 5 sau sửa EN khoảng 211 và 219, VI khoảng 202 và 222 (dưới 240). **Chưa rút, ngoài danh sách, báo pm:** 06:120 VI 263 (> trần 260 của ticket, dưới ngưỡng máy 265) và 06:135 EN 258, 06:127 EN 250, 06:167 VI 255 sát trần; nếu pm muốn, rút tiếp ở vòng 3.
5. **Brief `vocab.weather` bài 01 (dòng 610–612):** "Dùng lại hình `read_think_weather`", từ khoá "palm tree passing rain cloud illustration", alt EN "A palm tree with one small rain cloud passing", alt VI "Một cây cọ, một đám mây mưa nhỏ đang trôi qua" (đúng alt hình của designer).
6. **Bài 03 dòng tự chấm (03:33):** thêm lý do K14 "máy 5 / thật 4: nhãn Temperate: mild trùng `temperate`; giữ vì 'mild' giải nghĩa cho bé; pm nhận 08/12 ở mức bài, không thêm danh sách chung".
Chưa chắc: dòng tự chấm bài 04 (04:33) chưa nhắc thay đổi ý 3 và câu đầu đoạn 5, 2 (chỉ ghi ở 04:36); số "VI khoảng …" ở dòng 126 bài 04 là bản trước vòng 2.

### tester chấm lại rubric (08/12, trước TTS)
Kết luận: **PHẢI SỬA** (4 mục nặng, sửa vài câu mỗi mục; không bài nào phải viết lại). Chỉ đọc + `validate --key-points` + `terms`; không sửa `content/`, không TTS/build, không simulator. Không báo lại các lỗi máy đã biết (`**` VI, `age_words_en` 03, ghép ý bài 04, đoạn quá ký tự, brief `vocab.weather`).

**Số máy (cây thật, lúc chấm).** `validate`: **0 lỗi, 43 cảnh báo**, ghép ý chính 7 bài đều ra 3 ô khác nhau (không `key_point_picture`). `terms` K14 máy: 01..07 = 3·2·**5**·4·3·4·3. Bài 03 "5" là **dương tính giả của máy**: dòng đếm thừa là `temperate: mild` (nhãn thẻ Chơi `03:266` "Temperate: mild" bị tách thành thuật ngữ riêng); đếm tay = climate zone, tropical, temperate, altitude = 4, đạt. → dev: bỏ vế sau dấu ":" của nhãn thẻ khỏi bộ đếm (hoặc content-editor đổi nhãn). Đếm tay các bài khác ≤ 4 (02: latitude, reflect, midnight sun, polar night = 4; 06 = 4).

**Bài 06 `dong-hai-luu` (F, bài dựng lại): K1–K16.** Đạt K1, K2 (đoạn năm sát: chìm, bò, trồi, rồi kết luận; chấp nhận), K3, K5 (trục 06:92; câu hỏi dẫn đoạn hai, ba, bốn; đoạn năm trả lời trục; từ nối chỉ nằm trong đoạn: "So where seeds land", "Yet", "So surface and deep"), K6, K7, K8 (ba ý 12·11·12 từ, che thuật ngữ vẫn còn ý), K9, K10 (q1 ← 1; q2 ← 5; q3 ← 5; q4 ← 2, 3, 4; q5 ← 3; q6 ← 1, 2), K13 (q1–q6 có so/because/so sánh sông), K14 (=4), K15, K16 (không số trong đoạn). Lỗi:
- **K4 (nặng, đáng ngờ), `06:166`:** "That makes it denser, so it sinks and creeps along the floor." Ý "lạnh và mặn thì đặc hơn" là ý ẩn, không có so sánh đời thường; gợi ý q3 `06:~540` ("heavy things") chỉ nhắc, đoạn đọc không có. Hướng: một vế so sánh quen ("heavier, like a wet sponge sinks") hoặc dòng `>` "không có so sánh an toàn", tả bằng kết quả bé thấy (thí nghiệm đá xanh chìm).
- K11 (nhẹ), `06:583` "Only flow during big storms" (chữ "only" lộ đáp án sai); `06:432` "Fish swimming" lựa chọn lấp chỗ.
- K10 (nhẹ), `06:458`: q2 dùng "Antarctica", đoạn năm chỉ nói "the poles"; đổi "Near a pole".
- K5 (ghi chú, không trượt): chuyển đoạn 2→3→4→5 chỉ bằng câu hỏi, không từ nối đầu đoạn; thêm một "So"/"But" mở đoạn năm nếu tiện.

**Bài 02 `vi-sao-xich-dao-nong` (E, bài trừu tượng nhất): K1–K16.** Đạt K1, K3, K5 (trục 02:124; "So where on Earth…?" đoạn một; đoạn năm "So why are the poles cold?" trả lời trục; So ở đoạn hai, năm), K7, K8, K10, K14 (=4 tay), K16. Lỗi:
- **K4 (nặng), `02:156` và `02:164`:** "Every place is about equally far from the Sun." (rất xa, không so sánh) và "It also crosses more air, which soaks up some of it." (ý bên trong, không so sánh, không dòng `>` lối thoát). Hướng: "From the Sun, Earth is a tiny dot, like a pea 15 metres from a lamp" (cần `[CẦN KIỂM]` tỉ lệ) hoặc bỏ ý khỏi đoạn ba và để q6 giải thích; câu "crosses more air" thêm so sánh hay xoá (ý chính 3 không cần).
- **K12/SK-047 (nặng theo luật cứng), `02:559`:** hint q6 "…how far away the Sun is, compared with Earth's size" nói thẳng ý đáp án (khoảng cách không đáng kể). Đổi sang cảnh quen: "Think of standing next to a campfire: does one step change how warm you feel?" hoặc "Think about what is different at noon and at dusk."
- K2 (nhẹ), `02:156`: đoạn ba ba ý (vì sao cực xiên; định nghĩa vĩ độ; vĩ độ cao thì mát; mọi nơi cách Mặt Trời như nhau). Chuyển câu cuối sang đoạn một/q6.
- K9/K6 (nhẹ), `02:31` ý 3 hai điều ("spreads out, and bright ice bounces…"): tách hoặc bỏ nửa sau (ý chính ghép máy vẫn đạt).
- K11 (nhẹ), `02:454` "Cold wind blows in from space" lựa chọn lấp chỗ. K13 (nhẹ), `02:362` explanation_correct q2 chép câu định nghĩa đoạn ba.

**Soát K5, K8, K10, K13 năm bài còn lại.**
- **K5 đạt cả năm** (trục + câu hỏi dẫn trong đoạn + đoạn cuối trả lời; từ nối So/But/Then/First-Next-Last): 01 ("So how are weather and climate different?"), 03, 04, 05, 07. Nhẹ, `05:165`: "So every desert is a place that wet air rarely reaches." đứng sau câu băng tích lại, "So" nối nhầm và ý không khớp lý do cực (không khí lạnh giữ ít nước); đổi "So a desert is a place with very little rain or snow." và dời câu "Over ages…" lên trước.
- **K8 đạt cả năm** (không "X is called Y"/"X is <thuật ngữ>"; ý 01..07 đều che thuật ngữ vẫn còn ý).
- **K10 đạt**, nhẹ: `04:583` q4 "Twice a year" (đoạn chưa nói); `07:397` "A cloud forest has tall trees" (đoạn bốn không nói cây cao); `07:530` q5 dùng dòng lạnh của bài 6 (capstone, chấp nhận; thêm `recall_from` nếu muốn).
- **K13 đạt**; nhẹ `03:~430` explanation_correct q3 chỉ "fit the cold zone" không nói vì sao ngoài thứ tự.
- **K12/SK-047 (nặng theo luật cứng):** `03:430` hint q3 "…which zone comes after the temperate zones" và `03:368` hint q2 "…comes after the dry zones" tra thẳng thứ tự đoạn ba ra đáp án; `07:596` hint q6 "…it is hot, but is it full of life?" là câu có/không quyết định đáp án. Hướng: 03 "Think about how long winter lasts and how warm summer gets"; 07 "Think about a plant that is warm but never gets watered."
- **K11 (nhẹ):** `01:516` "It always rains there in that month" ("always" báo sai); `04:611`, `04:620` (đông cứng/xoay vòng: không bé nào nghĩ); `05:450` "Its sand soaks up the clouds"; `07:502` "Rainforest grows on the very top"; `04:567` q3 "The monsoon wind reverses" không rõ sai trong câu hỏi "mùa hè" (đảo chiều xảy ra lúc chuyển mùa; đổi nhãn thành "Dry wind blows in from the land").
- **Định dạng (nhẹ):** `04:511` và `07:457` `multi_choice` ghi "Pick all the right answers" nhưng chỉ một đáp án đúng (04 q3, 07 q4); thêm đáp án đúng thứ hai hoặc đổi thành `single_choice` ("Which one…").
- **Đúng khoa học so sánh mới:** cái kính lạnh đổ mồ hôi (05), cái xô thủng (05), "like a torch beam on a wall" (02), đoạn "trip towards a pole" (07), dòng sông trong biển (06) đều đúng ở điểm được so; xô thủng (gió mất nước dần) chỉ ẩn dụ, giữ. `[CẦN KIỂM]` đã có cho các so sánh mới; số liệu Mô-xin-ram 12 m, "một phần năm sa mạc có cát" ổn.
- Máy (nhẹ): `07:213` câu EN 13 từ chưa có dòng `>` lý do (K6); `06:135` `rubric_lead_sentence` là dương tính giả (câu hỏi "Why is a coast…").

**Danh sách phải sửa.**
Nặng:
1. `02:156`, `02:164` K4: so sánh cho "mọi nơi cách Mặt Trời như nhau" và "đi qua nhiều không khí" (hoặc dòng `>` lối thoát/ bỏ ý).
2. `06:166` K4: so sánh hay lối thoát cho "lạnh và mặn nên đặc hơn, chìm".
3. `02:559`, `03:368`, `03:430`, `07:596` K12/SK-047: hint nêu đáp án hoặc hỏi có/không; đổi sang cảnh đời thường (không đổi `version` nếu chưa phát hành).
Nhẹ: K11 (`06:583`, `06:432`, `02:454`, `04:611`, `04:620`, `05:450`, `07:502`, `01:516`, `04:567`); K2 `02:156`, `05:165`; K9 `02:31`; K13 `02:362`; K10 `06:458`, `04:583`, `07:397`; định dạng `04:511`, `07:457`; K6 `07:213`; dev: bộ đếm K14 nhãn "X: Y" (`03:266`).
Sau khi sửa: chạy lại `validate --key-points` (nhớ ghép ý bài 02 ý 2, ý 3), rồi `terms`.

### content-editor vòng 3 (08/12, nháp AI)
(content-editor 08/12; không chạy lệnh, mọi số là **đếm tay**, `id:` giữ nguyên. Số dòng dưới là dòng trước khi sửa trong tài liệu tester; dòng đổi vì thêm `>` ở bài 02, 06, 07.)

**Nặng**
1. **K4 `02:156`** (đoạn ba, "mọi nơi cách Mặt Trời như nhau"): thay bằng "If the Sun is a lamp, Earth is a pea 100 metres away. No place is nearer." (12 và 4 từ). VI: "Nếu Mặt Trời là cái đèn, Trái Đất là hạt đậu cách một trăm mét. Không nơi nào gần hơn." K16 một số. `[CẦN KIỂM]` tỉ lệ (dòng `>` ngay dưới đoạn ba).
2. **K4 `02:164`** (đoạn bốn, "đi qua nhiều không khí"): "It also crosses more air, which dims it like fog." (10 từ); VI "…nên mờ đi như trong sương mù." Giữ ý cho thẻ Chơi và câu mẫu mở. `[CẦN KIỂM]` sương mù (dòng `>` dưới đoạn bốn).
3. **K4 `06:166`** (đoạn năm): "That makes it denser, like honey, so it sinks." Câu "creeps … deep current" tách ra: "It creeps along the floor like a slow river, a deep current." (12 từ). VI "như mật ong". `[CẦN KIỂM]` (dòng `>` dưới `text.vi`). Gợi ý q3 `06:516` đổi theo: "Think about what honey does when you drop it into water."
4. **Gợi ý lộ đáp án:** `02:559` → "Think about where on Earth the sunlight comes in straight." (nhắc đoạn một, hai, không nói đáp án) · `03:368` → "Think about what changes through the year in mild places." · `03:430` → "Think about how long winter lasts and how warm summer gets." (kèm `explanation_correct` q3 `03:432`, K13: "Winters this long and snowy mean a cold zone, not a mild one.") · `07:596` → "Think about a plant in a warm place that never gets watered." Mọi gợi ý ≤ 15 từ, VI theo.

**Nhẹ (chỉ đổi chữ)**
- K11: `01:516` "That month is rainy there every year" (bỏ "always") · `06:583` "Start flowing when a big storm comes" (bỏ "only") · `07:502` "Thick forest grows above the clouds" (feedback theo; hình jungle trên đỉnh tuyết vẫn khớp) · `04:567` "Dry wind blows in from the land" (rõ sai trong câu hỏi mùa hè).
- K9 `02:31` ý chính 3 chỉ còn "Slanted light spreads out over more ground." (bỏ nửa băng; ghép đoạn bốn vẫn do câu đầu "Slanted light spreads out…", dự kiến [2,3,4] giữ).
- K13 `02:362` `explanation_correct` q2: "Yes. Latitude grows as you leave the equator, so the Sun sits lower." (không chép câu định nghĩa); `03:432` (xem trên).
- K10: `06:458` "Near a pole" (hết "Antarctica") · `04:583` "In winter, the monsoon {1}…" (đoạn năm nói mùa đông, bỏ "Twice a year") · `07:397` feedback "wrapped in mist" (bỏ "tall").
- K2 `05:165`: dời "Over ages…" lên trước câu đặt tên; "We call such a place a polar desert."; câu cuối "So a desert is a place with very little rain or snow." (hết "So" nối nhầm). Câu đầu đoạn không đổi.
- K6 `07:213`: thêm dòng `>` lý do cho câu 13 từ (máy).
- Định dạng: `04:511` (q3) và `07:457` (q4) vẫn `multi_choice` một đáp án nhưng lời hỏi/chỉ dẫn khớp: "Pick the answer that is true." / "Chọn đáp án đúng."; q3 bài 04 hỏi số ít ("happens").
- Đoạn `06:120` VI 263 → khoảng **239** (bỏ "một", "đi", "của", "nổi", "trời").

**Version tăng:** chỉ `04` q3 `version` 2 → 3 (đổi nghĩa lựa chọn `q3_dry_river`). Các câu khác đổi chữ cùng nghĩa hoặc chỉ đổi gợi ý, lời chỉ dẫn: giữ.

**Nợ giữ lại:** K11 cần ảnh mới (đều là lựa chọn sai lấp chỗ): `02:454` "Cold wind blows in from space", `06:432` "Fish swimming", `04:611` "freezes", `04:620` "spins", `05:450` "Its sand soaks up the clouds". Hình `q3_dry_river` (04) vẽ hai dải ngược chiều, nên đổi thành một dải từ đất liền ra (designer, nhẹ). K5 gợi ý `06` đoạn năm mở bằng "So": chưa làm (không trượt). `07:530` q5 thêm `recall_from`: chưa làm. Dev: bộ đếm K14 nhãn "X: Y" (`03:266`).

**`[CẦN KIỂM]` mới (pm cộng vào `docs/cho-duy.md` mục 9):** (1) `02` đoạn ba: Mặt Trời là cái đèn, Trái Đất là hạt đậu cách một trăm mét (tỉ lệ khoảng 11.700 lần đường kính; hạt 8 mm ứng khoảng 94 m). (2) `02` đoạn bốn: nắng qua nhiều không khí mờ đi như đèn qua sương mù. (3) `06` đoạn năm: nước lạnh, mặn đặc hơn nên chìm, như mật ong trong nước.

**Ký tự các đoạn đổi (đếm tay):** 02 đoạn ba EN ~243 / VI ~247 · 02 đoạn bốn EN ~190 / VI ~207 · 05 đoạn năm EN ~242 / VI ~243 · 06 đoạn hai VI ~239 (EN 250, không đổi) · 06 đoạn năm EN ~236 / VI ~254 (sát trần 260, đã nêu; nếu máy báo > 245 thì pm cho rút tiếp). Không `**` trong `text.vi`. Dòng tự chấm đã cập nhật ở bài 02, 04, 06 (bài 04 nay nhắc cả đổi vòng 2). Dev chạy lại `validate --key-points` (bài 02 ý 3, bài 06) và `terms`.

### tester kiểm vòng 2 rubric (08/12)
Kết luận: **ĐẠT RUBRIC (cho phép TTS).** Chỉ đọc + `validate --key-points` + `terms`; không sửa `content/`. Số máy: `validate` 7 bài + topic **0 lỗi, 62 cảnh báo** (toàn nhẹ: nhãn thẻ dài, format chưa render, [CẦN KIỂM]); ghép ý 7 bài ra 3 ô khác nhau (02 = [2,3,4], 04 = [2,3,5], đúng dự kiến). Câu giải thích, gợi ý, feedback EN: không câu nào > 15 từ (đếm máy).
Lỗi nặng đã ghi, đều **đạt**:
- K4 `02:156` "If the Sun is a lamp, Earth is a pea 100 metres away. No place is nearer." (so sánh quen; 94 m ứng hạt 8 mm, ổn; có [CẦN KIỂM]). `02:164` "…dims it like fog" (so sánh quen, ổn). `06:166` "denser, like honey, so it sinks" + "like a slow river" (ổn; mật ong đặc nhờ đường, nước biển chỉ hơn ~2%, đã ghi ở [CẦN KIỂM]).
- Gợi ý: `02:561`, `03:368`, `03:430` (+ giải thích `03:432` có lý do), `07:597` hết lộ đáp án. `06:516` hỏi "honey rơi vào nước" bám đúng so sánh ở đoạn năm, chấp nhận.
- Không phát sinh lỗi mới ở K8, K5 (`05:165`), K10 (`06:458`, `04:583`, `07:397`), K11 đã đổi (`01:516`, `06:583`, `07:502`, `04:567`).
Còn lại (nhẹ, không chặn TTS):
- `02:156` máy cảnh báo câu 13 từ "không có dòng `>` lý do" (K6): thêm dòng `>` đúng khuôn máy nhận, hoặc cắt "away" (12 từ).
- K14 máy: bài 03 vẫn "5 (!)" do nhãn thẻ "Temperate: mild" (`03:266`); đếm tay = 4, đạt. → dev sửa bộ đếm. Bài 04 = 4 (trần), đạt.
- Đồng ý nợ content-editor: K11 cần ảnh mới (`02:454`, `06:432`, `04:611`, `04:620`, `05:450`), hình `q3_dry_river`, `07:530` `recall_from`, `06` mở đoạn năm bằng "So". Đều không trượt.
- `[CẦN KIỂM]` mới (hạt đậu 100 m, sương mù, mật ong) đã vào danh sách cho Duy; chưa đóng.

### designer vòng 2 (08/12)
(designer 08/12) Soát vòng 3: không việc ảnh. Hạt đậu, đèn, mật ong ở bài 02 và 06 chỉ là chữ trong đoạn và gợi ý, không có hình tương ứng; không sửa file chọn ảnh Scientist. Nợ K11 ảnh mới và `q3_dry_river` (04) giữ như content-editor ghi.

### dev đo lại sau vòng 3 (08/12; swap đầu lượt 12,73 / 13,31 GB used; chưa TTS, chưa build, chưa images fetch)
(dev 08/12; `content-cli` sau SK-141; đo trên cây thật sau content-editor vòng 2 + 3; cây chỉ chạm `ids` = 0 id mới. Số tính ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk138-140/post/`. Phần *Đá và đất* ở SK-140.)

**`ids`:** 0 id mới. `git diff` dòng `-id:` ở Scientist #4: 2, đúng `rainfall` (01), `absorb` (02); thêm `weather`, `reflect`. Không id nào ngoài danh sách. Grep `text.vi:` có `**` ở hai chủ đề: 0 (14 lỗi chặn đã hết).
**`validate` toàn kho** (không `--min-app-version`): **0 lỗi · 1173 cảnh báo** (905 dự báo pha A), miễn bằng `>` 14 (lead 13, number_density 1). **Chủ đề, `--min-app-version 0.4.0 --key-points`: 0 lỗi · 39 cảnh báo** (HEAD 76 → pha A dự báo 46 → nay 39): `arrange_label_long` 23 · `md_needs_check` 8 · `rubric_lead_sentence` 4 (HEAD 13) · `rubric_sentence_length` 2 (18) · `rubric_term_ceiling` 1 · `play_message_long` 1 · `rubric_axis_question` 0 (7) · `read_paragraph_chars` 0 (5 → 4) · `age_words_en` 0 (0 → 2) · `key_point_picture` 0 (0 → 1) · `hint_too_long`, `hint_names_position`, `hint_reveals_answer` 0 · `alt_words_en` 0.
Còn lại (đều là cảnh báo, không chặn TTS): `01:173` (`climate` ở câu đầu đoạn 3), `01:190` (`climate`, đoạn 5), `04:190` (`moist`), `06:135` (dạng định nghĩa "Why is a coast…") → rubric_lead_sentence, K1/K3, nhẹ; `01:182`, `02:156` câu 13 từ không dòng `>` lý do (K6: thêm dòng `>` đúng khuôn hoặc rút 1 từ); `03:266` K14 máy 5 do nhãn "Temperate: mild" (thật 4, xem dưới).

**Ghép ý chính (`--key-points`), 7 bài: khớp bảng mong đợi cả 7:** 01 [1,2,4] · 02 [2,3,4] · 03 [1,3,5] · 04 [2,3,5] · 05 [1,2,4] · 06 [1,3,5] · 07 [1,4,5]. Bài 04 đã sửa (nay [2,3,5], ý 3 ô 5 điểm 5 so 3; hết lệch [2,3,1]). Ý sát ngưỡng (hiệu ≤ 1): 04 ý 1 → ô 2 điểm 4 so 3 (hết hoà 3/3); còn lại hiệu ≥ 2 nhưng mỏng: 01 ý 1 (2/1 → hiệu 1), 01 ý 2 (3/2), 03 ý 3 (3/2), 07 ý 3 (3/2). Không ý nào hoà.

**Ký tự mọi đoạn Đọc (EN/VI, đo như `read_paragraph_chars`, NFC, không `**`; trần EN 270, VI 265):** đoạn ≥ 235 ở bất kỳ thứ tiếng nào (EN/VI): 01 p2 229/239, p5 224/236 · 02 p2 238/240, **p3 242/247**, p5 241/225 · 03 p1 236/226, p3 239/226, **p5 243/253** · 04 p1 235/203 · 05 p2 224/239, p5 241/242 · 06 p1 219/235, p2 239/239, **p3 236/247**, p4 244/241, p5 237/166 · 07 p1 240/235, p3 226/240, p5 238/239. **Đoạn > 250: chỉ `03:198` (VI 253, EN `03:197` 243)**; không đoạn nào vượt trần 265/270, `read_paragraph_chars` = 0. Gần 250: `02:157` VI 247 (EN `02:156` 242), `06:128` VI 247 (EN `06:127` 236). Bài 04 và đoạn mở bài 01 đều dưới 235 cả hai tiếng ngoài p1/p5 kể trên. → ios-dev đo fit trên `03:198`, `02:157`, `06:128` (nguy cơ tràn, như SK-133 247/256).

**K14 máy (`terms`, trần 4):** 01 **3** · 02 **2** · 03 **5 (!)** · 04 **4** · 05 **3** · 06 **4** · 07 **3** (pha A cũng 3·2·5·4·3·4·3, không đổi). Từ vượt trần: bài 03 do nhãn thẻ `temperate: mild` (`03:266`) đếm thêm bên cạnh `temperate`; thật 4 (pm đã nhận). Vẫn nợ: dev tách nhãn ở dấu `:` trong `terms` hoặc E đổi nhãn (đề xuất ghi từ pha A, `tools/content-cli` thuộc SK-141). `terms ../../content/scientist` (cả nhóm 67 bài): **15 bài vượt trần như trước, không bài ngoài chủ đề này đổi K14** (bảng giống hệt `pre/terms-group-scientist.txt`).

**Ước lượng clip mới** (chuỗi Spoken duy nhất đổi so HEAD, `import` ra scratchpad, không TTS): Scientist #4 **≈ 252 chuỗi EN mới, ≈ 250 VI mới** (không có trong cache `content/.audio/index.json`: 249 EN, 247 VI; pha A 244/242). Theo bài (EN mới/tổng · VI mới/tổng): 01 36/118 · 36/118; 02 27/119 · 27/119; 03 40/117 · 40/117; 04 32/140 · 32/139; 05 38/116 · 38/116; 06 35/133 · 35/130; 07 49/125 · 47/124; topic 0. Cận trên (VI còn phụ thuộc `tts-vi/variants.json`).

### content-editor vòng 4 (08/12, nháp AI)
Sửa 6 chỗ theo pm, không đổi `id:`, không đổi ảnh. Máy đếm lại. Ký tự là đếm tay, ước lượng.
- `03-cac-doi-khi-hau.md:198` (read_p5) VI 253 → khoảng 236: "Chiều cao ấy gọi là độ cao." và "Các đới là quy luật chung, không hoàn hảo."; câu đầu và câu đỡ giữ. EN không đổi.
- `02-vi-sao-xich-dao-nong.md:156` (read_p3) hết câu 13 từ: tách "If the Sun is a lamp, Earth is a pea. It sits 100 metres away." (10 + 4 từ). VI tách theo ("Nó cách đèn một trăm mét."), bỏ "của nơi ấy" để giữ khoảng 243 ký tự.
- `01-thoi-tiet-va-khi-hau.md:182` (read_p4) bỏ "usually" → 12 từ; VI bỏ "thường" (câu đầu vẫn có bars, show, warm, wet, month).
- `01:173` (read_p3) lead: "So one cold week does not change a place's usual pattern." (11 từ), VI "…không đổi được kiểu thời tiết quen thuộc của một nơi"; "climate" xuống câu sau.
- `01:190` (read_p5) lead: "So how is today's sky different from a place's usual sky?"; VI "Vậy bầu trời hôm nay khác gì bầu trời thường thấy của một nơi?"; câu trả lời "Weather is… Climate is…" giữ. Đoạn 3, 5 không ghép ý chính.
- `04-gio-mua.md:190` (read_p4) lead: "Air full of water rises over the land, and it cools." (VI "Không khí đầy nước…"); `moist` chỉ còn ở đoạn 3.
- `06-dong-hai-luu.md:135` (read_p4) lead: "What if cold water flowed past a coast?" (VI "Nếu nước lạnh chảy qua một bờ biển thì sao?"), cùng khuôn đoạn 3; không dùng `>` K1.
Không có `version` đổi (đoạn đọc, không đổi đáp án).

### dev pha B1 (08/12; DỪNG, chưa TTS; swap đầu lượt 12,9 / 14,3 GB used, free 1,4 GB)
- **Kiểm đầu lượt đạt:** `pgrep xcodebuild` rỗng. `ids ../../content` 0 id mới. `validate` toàn kho **0 lỗi** (1166 cảnh báo). `--min-app-version 0.4.0 --key-points` Scientist #4 exit 0: `key_point_picture` 0; bảng ghép **khớp bảng mong đợi cả 7** ([1,2,4] [2,3,4] [1,3,5] [2,3,5] [1,2,4] [1,3,5] [1,4,5]). `rubric_*` chỉ còn `rubric_term_ceiling` bài 03 (đã nhận); `age_words_en`, `hint_*`, `read_paragraph_chars`, `vocab_item_uses_lesson_word` 0. `import` đã chạy (ghi `content/.build/json/scientist/khi-hau-tren-trai-dat` và `discoverer/da-va-dat`), không sinh clip.
- **Không đạt, dừng trước TTS:** đo ký tự (NFC, 35 đoạn Đọc, từ JSON import) có **hai đoạn > 250**: **`01-thoi-tiet-va-khi-hau.md` read_p5 (`:190`) EN 240 / VI 255** (vòng 4 đổi câu đầu thêm chữ; trước vòng 4 là 236 VI) và **`02-vi-sao-xich-dao-nong.md` read_p3 (`:156`) EN 251 / VI 244** (vòng 4 tách câu "If the Sun is a lamp, Earth is a pea. It sits 100 metres away." làm EN dài thêm). Cả hai dưới trần 270/265 nên `read_paragraph_chars` = 0, nhưng vượt mốc 250 của lượt này. `03` read_p5 nay EN 243 / VI 236 (đã dưới 250, đạt). Các đoạn ≥ 235 khác: 01 p2 229/239, p3 218/248 · 02 p2 238/240, p5 241/225 · 03 p1 236/226, p3 239/226 · 04 p1 235/203 · 05 p2 224/239, p5 241/242 · 06 p1 219/235, p2 239/239, p3 236/247, p4 243/246, p5 237/166 · 07 p1 240/235, p3 226/240, p5 238/239.
- **Đề xuất → content-editor (hoặc pm nhận mốc):** rút `01:190` VI còn ≤ 250 (bớt khoảng 5 ký tự, ví dụ "của một nơi" → "của nơi ấy"), rút `02:156` EN còn ≤ 250 (bớt 1–2 ký tự, ví dụ "100 metres" → giữ nhưng bỏ một từ nối); hoặc pm cho phép tới trần 265/270 thì báo dev chạy TTS ngay. Dev không tự sửa chữ. Chữ đổi sẽ đổi đúng 2–4 chuỗi nên chạy TTS sau khi sửa không tốn thêm.
- **Chưa làm:** TTS EN/VI, `build`, `check-pack`, `images fetch`. Không commit, không R2. File git theo dõi đổi: không (`variants.json` chưa đụng).

### dev pha B1 lần 2 (08/12; TTS; swap đầu lượt 12,5 / 13,3 GB used, free 0,8 GB; cuối lượt 15,8 / 16,4 GB, free 0,55 GB; EN rồi VI tuần tự, chung SK-140)
- **Kiểm lại:** `pgrep xcodebuild` rỗng. `validate` toàn kho **0 lỗi** (884 cảnh báo). `--min-app-version 0.4.0 --key-points` Scientist #4: bài 01 **[1,2,4]**, bài 02 **[2,3,4]** vẫn đúng ô (cả 7 bài khớp bảng cũ). Đo lại 35 đoạn Đọc từ JSON import: **0 đoạn > 250** (lớn nhất EN 245 ở bài 02 đoạn 3, VI 248 ở bài 01 đoạn 3 và 06 đoạn 3 247; `01` p5 nay EN 240 / VI 237, `02` p3 EN 245 / VI 244).
- **Chạy:** `import` lại → `tts` EN `--no-review` (cache dùng lại) → `tts` VI `--no-review` **trên chính đầu ra EN** (`content/.build/tts/scientist/khi-hau-tren-trai-dat`). Đầu ra VI còn `audio.en` (kiểm: mỗi bài có đủ khối `audio` với cả `en` và `vi`).
- **EN:** 820 clip khác nhau, **249 clip mới**, dùng lại 571; 6 phút 41 s.
- **VI:** 816 clip khác nhau, **247 clip mới**, dùng lại 569; 101 phút 5 s (tự kiểm 92 phút 53 s). Tự kiểm 816 clip: đánh dấu lần đầu 77, đổi seed 31, **còn cờ 51 trong cả chủ đề; trong 247 clip mới: 31 còn cờ (30 `asr`, 1 `long_pause`)**. Báo cáo: `content/.audio/report-khi-hau-tren-trai-dat-01_02_03_04_05_06_07-vi.json` (EN: `…-01_02_03_04_05_06_07.json`).
- **Đáng nghe nhất (máy nghe khác chữ):** (1) "Nắng chiếu thẳng làm một vùng đất nhỏ ấm nhanh. Nắng chiếu xiên trải rộng…" (bài 02, `asr` nhẹ "làm" nghe "là"); (2) "Trái Đất tròn, nên nắng tới hai cực ở góc rất xiên…" (**`long_pause`**, nghe tay đoạn này); (3) "Gần xích đạo, Mặt Trời buổi trưa ở cao quanh năm…"; (4) "Đúng rồi. Gió đẩy được con diều…" và "Đáp án là không khí đang chuyển động…" ("diều" nghe "dìu" ở cả hai); (5) "Không khí trên cao lạnh, nên nước nguội đi." ("nguội" nghe "ngủi", lặp ở 3 clip: bài 04); (6) "Cột xanh lam của Mát-xcơ-va thấp quanh năm…" (nghe "mark edgar va"); (7) "Mùa đông, đất liền nguội nhanh hơn, nên gió khô quay ngược lại…" ("ngủi"); (8) "Nếu nước ấm chảy qua một bờ biển lạnh thì sao? Dòng Gơn-xtrim…" ("extreme"); (9) "Gió mất nước trên đường dài, nên rất ít mưa tới được Gô-bi."; (10) "Leo núi giống như một chuyến đi về phía một cực…" ("lèo núi"). Tên riêng nước ngoài (Xin-ga-po, Mum-bai, Rô-ma, Ca-na-đa, Công-gô, Xa-ha-ra) máy viết lại theo chữ Latin: không phải lỗi đọc.
- **Đề xuất → content-editor (không bắt buộc):** "nguội" nghe "ngủi" ở mọi seed (bài 04, ba clip và cả "đất liền nguội"/"nguội đi" ở bài 04, 05); đã gặp ở các chủ đề khác và là cặp dấu thanh của máy, nên chỉ nghe tay; đổi "nguội" thành "lạnh đi" nếu muốn chắc. Không bắt buộc, không tự sửa chữ.
- **File git theo dõi bị TTS đổi (chung SK-140):** `tools/content-cli/tts-vi/variants.json` (+2991 dòng, cả hai chủ đề). `content/.audio`, `content/.build` ngoài git. Chưa `build`, `check-pack`, `images fetch`; không commit, không R2.

### ios-dev chuẩn bị (08/12, chưa biên dịch)
(ios-dev 08/12 16:10; chung SK-139, SK-140, kèm 4 test SK-142.) Chỉ sửa code test, **chưa `xcodebuild`** vì dev đang trong lượt TTS. Không boot simulator, không đụng 4 file chờ Duy, `content/`, `tools/`; chưa commit.

**File đổi (3, đều trong `apps/ios`):**
- `Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift`
  - `KeyPointPicturesTests`: dời 9 dòng `da-va-dat/*` và 7 dòng `khi-hau-tren-trai-dat/*` vào một khối chú thích "SK-138 / SK-139 / SK-140" ở cuối bảng. Đổi `dat-gom-nhung-gi` [1,4,3] → [2,3,4]; thêm `nhin-ky-cac-loai-da` [1,2,4] và `cac-loai-dat-o-viet-nam` [1,2,4]. Scientist #4 giữ 7 dòng theo bảng dev (01 [1,2,4] · 02 [2,3,4] · 03 [1,3,5] · 04 [2,3,5] · 05 [1,2,4] · 06 [1,3,5] · 07 [1,4,5]). Bảng tăng từ 177 lên 179 dòng, không trùng khoá.
  - Kiểm bằng port matcher trên md lúc 16:05 (sau vòng 4): 228 bài, 179 bài đổi ô, **0 khác bảng**. Đối chiếu trên gói bằng `reference-engine.mjs` sau khi build.
  - `OrderLockTests`: chỉ thêm chú thích cho bài 07 q4 (`q4_decay` đổi chữ "rots away", `version` 3). Khoá và thứ tự giữ, assert không đổi.
- `ScienceKidsUITests/SK105ScientistTopic4UITests.swift`
  - Bài 4 và bài 7 nay chạy với `checkRecap: true` (Tổng kết so với gói) và đòi `words` không rỗng.
  - **Mới** `testLesson6RebuiltWithExperimentToReward`: bài có thí nghiệm (vật liệu có `ice`), bảng `cycle`, chơi tới Thưởng, có kiểm Tổng kết.
  - **Mới** `testEveryParagraphWithVIFits`: đo 35 đoạn.
  - Ảnh: `sk138-l4/l6/l7-*`, `sk138-fit-*`.
- `ScienceKidsUITests/SK117DiscovererPlayUITests.swift`
  - **Mới** `testRocksLesson7BasketsToReward` (SK-139): 3 giỏ, có `order_sequence`, từ sediment/imprint/amber, chơi tới Thưởng, có kiểm Tổng kết. Ảnh `sk139-r7-*`.
  - `testRocksLesson14StackFiveToReward` (SK-140) nay kiểm Tổng kết bằng `PackPlay.recapToRewardCheckingPack`. Ảnh `sk140-r14-03..05`.
  - `quizToReward` thêm tham số `checkRecap`, mặc định false, nên các test khác không đổi hành vi.

**Grep các test khác chạm hai chủ đề, không cần sửa:**
- `SK047FlowUITests`: bài 07 order và bài 11 chart đều đọc khoá từ gói.
- `SK047ShotsUITests`: `testRocks03` và `testRocks14Chart` chỉ chụp màn.
- `SK089DeviceGapsUITests`: chỉ cuộn.
- `SK116ArrangeLabelsUITests`: lọc theo env.
- `ContentPackTests`: Scientist #4 vẫn 7 bài.
- `testSK062RunThrough`: tự bỏ qua khi không có `SK_SHOT_DIR`.
- Không test nào hard-code đáp án q5 bài 14 (vòng 4 đổi sang `q5_outer`).

**Fit: đoạn nên xem trước** (đo md lúc 16:05, NFC):
- **01 p5: EN 240 / VI 255 (`01:191`).** Mốc SK-133 là đoạn VI 256 tràn 8 pt, nên đoạn này **nhiều khả năng đỏ** nếu chưa rút.
- 02 p3: EN 251 / VI 244.
- 01 p3: VI 248. 06 p3: VI 247. 06 p4: EN 243 / VI 246.

Nếu content-editor đổi câu đầu `02:156` (đoạn 3 ghép ý 2) thì báo ios-dev chạy lại matcher. Đổi đoạn 01 p5 thì không ảnh hưởng bảng (đoạn này không ghép ý chính).

**Lệnh cho tester (một lượt, chỉ iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`, không đụng iPhone 16 Pro):**

*Trước khi chạy:*
1. TTS và `build` xong; `pgrep -fl content-cli` rỗng. Manifest gói hiện có (13:06) là bản trước vòng 4, không dùng được.
2. `sysctl vm.swapusage`: free < 0,5 GB thì hoãn.
3. Build một lần, từ `apps/ios`: `xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' -derivedDataPath build/DerivedData 2>&1 | tee build/sk138-140-build.log`. Lượt này không thêm file mới nên không cần `xcodegen`. Đỏ biên dịch thì báo ios-dev.
4. `xcrun simctl boot 3E0435D8-…`. Có tool simulator thì bấm VOLUME_DOWN 20 lần.

*Lệnh test:*
```
TEST_RUNNER_SK_MUTE_AUDIO=1 \
TEST_RUNNER_SK116_TOPICS=new-climates-of-the-world,rocks-and-soils \
xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -derivedDataPath build/DerivedData -resultBundlePath build/sk138-140.xcresult \
  -only-testing:LessonPlayerTests/KeyPointPicturesTests \
  -only-testing:LessonPlayerTests/OrderLockTests \
  -only-testing:LessonPlayerTests/RecapTests \
  -only-testing:LessonPlayerTests/PlayPackTests \
  -only-testing:LessonPlayerTests/WordFitLayoutTests \
  -only-testing:LessonPlayerTests/PackVoiceTests \
  -only-testing:LessonPlayerTests/ArrangeFitTests \
  -only-testing:LessonPlayerTests/ArrangePackTests \
  -only-testing:ContentKitTests/ContentPackTests \
  -only-testing:ContentKitTests/LessonCoversTests \
  -only-testing:'ContentKitTests/JourneyTests/unwrittenTopicsLayNothingWritten()' \
  -only-testing:ScienceKidsTests/BundledContentTests \
  -only-testing:ScienceKidsTests/LaunchOptionsTests \
  -only-testing:ScienceKidsUITests/SK105ScientistTopic4UITests \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testRocksLesson7BasketsToReward \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testRocksLesson14StackFiveToReward \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testEveryBatch5LessonOpensItsPlay \
  -only-testing:ScienceKidsUITests/SK047FlowUITests/testOrderSequenceLocksCardsInPlace \
  -only-testing:ScienceKidsUITests/SK047FlowUITests/testChartQuestionShowsItsBars \
  -only-testing:ScienceKidsUITests/SK047ShotsUITests/testRocks03 \
  -only-testing:ScienceKidsUITests/SK089DeviceGapsUITests/testTopicScrollsToFarNextLesson \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testEveryScientistBoard \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testEveryDiscovererBoard \
  -only-testing:ScienceKidsUITests/OnboardingUITests/testEveryGroupAndAnUnwrittenTopic \
  -only-testing:ScienceKidsUITests/OnboardingUITests/testEnglishInterface \
  -only-testing:ScienceKidsUITests/LessonUITests/testGoldenPathAllRight \
  2>&1 | tee build/sk138-140.log
```
Xong thì `xcrun simctl shutdown 3E0435D8-…`; không dùng `shutdown all`.

*Thời lượng ước* (theo log lô trước):
- Build ~1–5 phút.
- Unit ~4 phút.
- SK105 5 test ~10,5 phút: bài 4, 6, 7 mỗi bài ~100–120 s, fit 35 đoạn ~255 s.
- SK117 3 test ~4,5 phút.
- SK047Flow 2 test ~3,5 phút.
- Shots, SK089 ~1 phút.
- SK116 11 bảng ~6 phút.
- Onboarding 2 test ~1,5 phút.
- Golden path ~1,5 phút.
- **Tổng ≈ 35–40 phút.**

*Cách đọc kết quả:*
1. Đọc dòng `** TEST EXECUTE SUCCEEDED / FAILED **` cuối log. Exit của `tee` không phản ánh kết quả test.
2. `grep -E '^(✔|✘) Suite (KeyPointPictures|OrderLock|Recap|PlayPack|WordFitLayout|PackVoice|ArrangeFit|ArrangePack|ContentPack|LessonCovers|BundledContent|LaunchOptions)Tests ' build/sk138-140.log` phải ra 12 dòng.
3. `grep 'unwrittenTopicsLayNothingWritten' build/sk138-140.log` phải có dòng `✔ Test`. Cú pháp lọc một hàm Swift Testing bằng `()` chưa thử ở repo này. Nếu không có dòng nào, gọi riêng `-only-testing:ContentKitTests/JourneyTests` (cả suite, nhanh).
4. `grep 'DOES NOT FIT' build/sk138-140.log` phải rỗng. Chạy `grep -A5 'SK102 fit summary' build/sk138-140.log`: dòng đầu phải ghi "35 paragraphs"; ghi 5 đoạn chặt nhất (bài, đoạn, EN/VI, gap) vào Thảo luận. Đỏ ở đây là lỗi nội dung: content-editor rút đoạn, rồi TTS và build lại.
5. `grep -E 'SK116 sweep|SK116 CUT' build/sk138-140.log`: mong `scientist: 7 boards … 0 problems` và `discoverer: 4 boards … 0 problems`. Nếu ra 67 / 48 bảng thì env không tới runner: dừng, báo ios-dev.
6. Test chơi trọn đỏ ở thẻ ý chính hay tập từ Tổng kết: chép nguyên thông báo test và báo ios-dev.
7. `testRocksLesson7BasketsToReward` kéo thẻ qua code bay thẻ vào giỏ mà Duy đang sửa dở. Đỏ ở bước giỏ thì xem phần đó trước khi quy cho nội dung.

**Chưa chắc:**
- Các test mới chưa biên dịch, chưa chạy lần nào. Đỏ ở phần test thì trả về ios-dev trước khi chạy lại.
- Bảng ghép mới kiểm trên md, chưa kiểm trên gói.

### content-editor vòng 5 (08/12, nháp AI)
- `01` read_p5 VI: câu cuối "Trong chủ đề này, em sẽ tìm hiểu vì sao." → "Em sẽ tìm hiểu vì sao." VI 255 → **237** (đếm tay: 62+33+56+60+22 và bốn dấu cách). EN giữ 240. Câu đầu không đổi; đoạn vẫn trả lời câu hỏi trục.
- `02` read_p3 EN: "reaches" → "hits"; "a cooler place" → "cooler places"; "It sits 100 metres away" → "It is 100 metres away". EN 251 → **245** (đếm tay: 58+52+37+22+19+56 và năm dấu cách, không tính bốn dấu sao). VI giữ 244. Câu đầu có `sunlight`, `poles` (ý 2) không đổi ý; so sánh hạt đậu và đèn giữ; mỗi câu ≤ 12 từ.
- Không đổi `version`, đáp án, bảng ghép. Dev chạy TTS lại hai đoạn này.

### dev pha B2 (08/12; images, build, check-pack; swap đầu lượt 15,8 / 16,4 GB used, free 0,59 GB; cuối lượt 13,1 / 14,3 GB, free 1,27 GB; chung SK-139, SK-140; `pgrep xcodebuild` rỗng đầu và cuối)
- **Kiểm:** `ids` **0 id mới** (273 file). `validate` toàn kho **0 lỗi** (1166 cảnh báo). `--min-app-version 0.4.0 --key-points` Scientist #4 và *Đá và đất*: exit 0, **`key_point_picture` 0**. Nội dung không đổi sau B1 (không có `.md` mới hơn đầu ra `tts`) nên không TTS bù.
- **Ảnh (Scientist #4, cả thư mục `scientist/khi-hau-tren-trai-dat`, chạy chung 27 file chọn ảnh của ba ticket):** 303 ảnh khác nhau, **2 tải mới** (Commons CC0, xem SK-140), 301 đã có, **14 hình tự vẽ xử lý mới** (gồm 6 hình giấy cắt mới của designer: `q1_polar_desert`, `q1_monsoon`, `q1_climate_zone`, `q3_climbing`, `q2_cold_current`, `q3_biome`, và `q3_dry_river` vẽ lại), 0 lỗi. `images check` ba chủ đề: **lệch khung 0**, `same_as` chết 0; **Scientist #4: 0 dòng `image_small`, 0 dòng `image_reused`**.
- **Build** (bash, `--min-app-version 0.4.0 --require-lang en,vi`, 273 file đầu ra `tts`): phẳng `--out content/.build/pack` **exit 0**; `--split --out content/.build/pack-split` **exit 0**; `publish --dry-run --out-dir content/.build/r2-dryrun --pack content/.build/pack-split` **exit 0** (54984 file, 481,2 MB, không mạng, 0 upload). `check-pack.sh` phẳng `CHECK_PACK_IMAGE_COUNT=5652` **exit 0**; `check-pack.sh content/.build/pack-split/remote` **exit 0**; `check-bundle.sh content/.build/pack-split` **exit 0** (6561 file, 86 448 KB, sha256 đủ, bundle = remote từng byte, 0 chủ đề tải về lọt vào). Mỗi lần `check-pack` chạy ~20 phút (giải mã ảnh): lần sau chạy nền.
- **`content_version`:** phẳng `f4a748d74ea9` → **`09a78b6c9f47`**; tách (bundle = remote) `a3ae0e1fc31b` → **`951240b8d1cd`**. `version` chủ đề: `khi-hau-tren-trai-dat` `34d1b754732a` → **`909a2fddab95`**; `da-va-dat` `2a195b4eecbf` → **`0db442ffbe82`**. 34 chủ đề, 239 bài. Asset 54942 → **54915** (audio en 24425, vi 24838, image 5652); WebP 5655 → **5652** (đã đặt vào `CHECK_PACK_IMAGE_COUNT`). 4 chủ đề đóng sẵn (`goi-ten-va-nhom-dong-vat`, `be-mat-trai-dat`, `khung-long`, `he-mat-troi-va-trong-luc`): `version` **không đổi** (`e83cbe781a80`, `66d2c8c5b181`, `393f11cbc343`, `9716dcd053fc`). `khung-long` đổi file chọn ảnh (`vocab.palaeontologist` dời) nhưng ảnh và `pack.json` chủ đề giữ nguyên, nên `version` giữ.
- **Bundle:** so với `.app` cũ (`a3ae0e1fc31b`) bundle mới có **cùng 6561 file, 0 file khác byte** (ảnh bundle không đổi byte); chỉ `catalog/v1/manifest.json` đổi (`content_version` mới và `version` của hai chủ đề tải về). `BundledContentTests` không đổi theo chữ.
- **Sự cố đã xử:** build lần đầu lỗi 1 (`scientist/lich-su-trai-dat-va-su-song/03…` `/quiz/5/image` "đổi nguồn hoặc giấy phép sau lần fetch trước"). Nguyên nhân: cùng một ảnh Commons (Torrey Pines, CC0) có hai `title` khác nhau trong `da-va-dat/nha-dia-chat-lam-gi.json` (`tray.tray_rock_layers`: "Layered rock in a sea cliff") và các file khác ("Layered sandstone strata in a sea cliff, Torrey Pines State Beach, California"); cache theo sha nên fetch sau ghi đè. Sửa **một dòng `title`** trong `nha-dia-chat-lam-gi.json` cho khớp tên Commons (vùng content-editor/designer, ghi ở đây để biết), `images fetch` lại hai file, build sạch. Bài 15 chưa vào ca nghiệm thu, không đổi chữ trẻ đọc.
- **Cho ios-dev:** bundle `content/.build/pack-split/bundle` (`951240b8d1cd`); gói phẳng `content/.build/pack` (`09a78b6c9f47`). Không đổi cấu trúc gói, key hay chữ ký nào. Không commit, không upload R2.
- **File git theo dõi do B2 đổi:** `content/images/discoverer/da-va-dat/nha-dia-chat-lam-gi.json` (một `title`; file này cũng đang có sửa `same_as` của designer từ trước). `content/.build`, `content/.audio`, `content/.images` ngoài git.

### ios-dev build (08/12)
(ios-dev 08/12 20:31; chung SK-139, SK-140, kèm 4 test SK-142; gói phẳng `09a78b6c9f47`, tách `951240b8d1cd`.) Lượt này không sửa code (3 file test của lô biên dịch sạch). Không boot simulator, không chạy test; không đụng 4 file chờ Duy, `content/`, `tools/`. Chưa commit.

**1. Đối chiếu gói (node, không biên dịch): không giả định nào sai.**
- **`KeyPointPicturesTests` so với gói: 0 dòng khác.** `keyPointPictures` của `reference-engine.mjs` chạy trên mọi bài đang hiện của gói phẳng (34 chủ đề, 228 bài; 11 bài `archived`/`sensitive` bỏ ra), so thẳng với `static let table` (script `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/ios136b/kpcmp.mjs`): engine 179 dòng, Swift 179 dòng, **0 khác**, không khoá trùng. Scientist #4 01–07: [1,2,4] [2,3,4] [1,3,5] [2,3,5] [1,2,4] [1,3,5] [1,4,5]. *Đá và đất*: ba dòng đổi/mới của lượt chuẩn bị khớp (02 `nhin-ky-cac-loai-da` [1,2,4], 08 `dat-gom-nhung-gi` [2,3,4], 09 `cac-loai-dat-o-viet-nam` [1,2,4]); 04, 06, 11 giữ 1,2,3 nên không có dòng.
- **Giả định test so với `pack.json`** (đọc `pack.json` + `syllabus.json` như `Pack.lessons(ofTopic:)`, script `…/scratchpad/ios138/facts.mjs`):
  - *SK105 (`new-climates-of-the-world`):* 7 bài, số 1…7. Bài 4 `gio-mua`: thí nghiệm cup, soil, water, timer; `cycle` (5 chỗ, 4 tự điền); words monsoon, moist, downpour, reverse. Bài 6 `dong-hai-luu`: thí nghiệm ice, food_colouring, cup, water; `cycle`; words ocean_current, warm_current, cold_current, deep_current. Bài 7 `khi-hau-va-su-song`: không thí nghiệm, `stack` 5 chỗ đều tự điền; words biome, conifer, tundra, cloud_forest. Mọi `word_list` nằm trong `vocab`; mỗi bài 3 ý chính, có `objective`. Format Khởi động và quiz chỉ có `true_false`, `single_choice`, `fill_blank_bank`, `multi_choice`, `order_sequence` (đều có nhánh trong `PackPlay.answerRight`). Mỗi bài 5 đoạn, có Dừng lại nghĩ: **35 đoạn**.
  - *SK117 (`rocks-and-soils`, 14 bài):* bài 7 `hoa-thach-hinh-thanh-the-nao`: `sort_into_groups`, 3 giỏ (`tray_rock_group`, `tray_imprint_group`, `tray_amber_group`), 6 thẻ; q4 `order_sequence`; words sediment, imprint, amber. Bài 14 `xuong-toi-loi-trai-dat`: `stack` 5 tầng, có `background_image`; words outer_core, inner_core, liquid, solid; q5 `fill_blank_bank` (bank q5_outer, q5_inner, q5_mantle; `version` 4). Lô 5 (bài 3, 12, 13, 14) vẫn là `arrange_board`.
  - *`hoa-thach` q4* (`OrderLockTests`, `SK047FlowUITests.testOrderSequenceLocksCardsInPlace`): 4 thẻ, đáp án q4_snail, q4_decay, q4_layers, q4_found (khớp `OrderLockTests.answer`); q4_decay "its soft body rots away", `version` 3.
  - *SK047Flow chỗ chạm hai chủ đề:* `testChartQuestionShowsItsBars` có bài 11 q4 `picture_bar_chart`. `testOrderSequenceLocksCardsInPlace` chơi bài 7 bằng giỏ (`PlayDrag.sortAll`, đi qua code bay thẻ Duy đang sửa). `testSK062RunThrough` vẫn thấy 14 chủ đề Discoverer, `rocks-and-soils` 14 bài (tự bỏ qua khi không có `SK_SHOT_DIR`).
  - *SK116 với `SK116_TOPICS=new-climates-of-the-world,rocks-and-soils`:* 7 bảng Scientist (axis 1, row 2, stack 3, cycle 4, row 5, cycle 6, stack 7) và 4 bảng Discoverer (axis 3, stack 12, axis 13, stack 14).
- **Ký tự đoạn Scientist #4 trên gói** (NFC, EN / VI, dài nhất trước): 01 p3 218 / 248 · 06 p3 236 / 247 · 06 p4 243 / 246 · 02 p3 245 / 244 · 03 p5 243 / 236 · 05 p5 241 / 242 · 02 p5 241 / 225 · 01 p5 240 / 237 · 02 p2 238 / 240 · 07 p1 240 / 235 · 07 p3 226 / 240 · 01 p2 229 / 239. **0 đoạn > 250** (vòng 5 đã rút 01 p5 VI 255 → 237, 02 p3 EN 251 → 245). Mốc so sánh: SK-133 đoạn 247 / 256 tràn 8 pt; SK-136 đoạn 240 / 250 gap 40,7 pt.

**2. Build.**
- **Swap:** đầu lượt total 14 336 M, used 13 069 M, **free 1 267 M**. Ngay trước build free 1 275 M; `pgrep content-cli|xcodebuild` rỗng; không simulator nào bật. Sau build free 1 331 M.
- **Lệnh:** `cd apps/ios && xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' -derivedDataPath build/DerivedData 2>&1 | tee build/sk138-140-build.log`, chạy dưới `pipefail`. Kết quả **`** TEST BUILD SUCCEEDED **`, exit 0** (20:31:53–20:32:07, build tăng dần). Log `apps/ios/build/sk138-140-build.log`, 1697 dòng.
- **Biên dịch:** 3 file của lô (`QuizWaveOneTests.swift` trong `LessonPlayerTests`; `SK105…`, `SK117…` trong `ScienceKidsUITests`) biên dịch lại: **0 lỗi, 0 cảnh báo**. Cả log: 0 `error:`, 4 cảnh báo `appintentsmetadataprocessor` "Metadata extraction skipped" (có từ trước). 6 file SK-142 không phải biên dịch lại: đã biên dịch ở lượt SK-142 và chưa đổi từ đó, nằm trong sản phẩm build này. Không phải sửa gì.
- **Nhúng gói:** log ghi "Content pack embedded from …/content/.build/pack-split/bundle (6562 files)". `ScienceKids.app/pack/catalog/v1/manifest.json`: **`content_version` `951240b8d1cd`**, 34 chủ đề, `khi-hau-tren-trai-dat` `909a2fddab95`, `da-va-dat` `0db442ffbe82`. `diff -rq ScienceKids.app/pack content/.build/pack-split/bundle`: **0 file khác**. `find -type f` đếm 6562 file mỗi bên; `check-bundle` của dev ghi 6561, cách đếm khác, như lô 3. `pack-split/remote` cũng là `951240b8d1cd`; gói phẳng (`Pack.load()` của UI test) là `09a78b6c9f47`.
- **`.xctestrun`:** `build/DerivedData/Build/Products/ScienceKids_iphonesimulator18.4-arm64.xctestrun` (20:32). Bản `…-arm64-x86_64.xctestrun` (06/12) là cũ, đừng dùng.
- Bản build có 4 file sửa dở của Duy (bay thẻ vào giỏ) vì chúng nằm ở cây làm việc.

**3. Lệnh cho tester:** dùng nguyên lệnh `test-without-building` và cách đọc kết quả ở mục "ios-dev chuẩn bị". Lệnh đó đã có `-resultBundlePath build/sk138-140.xcresult`, log `build/sk138-140.log` và 4 test SK-142 (`OnboardingUITests/testEveryGroupAndAnUnwrittenTopic`, `OnboardingUITests/testEnglishInterface`, `ScienceKidsTests/LaunchOptionsTests`, `ContentKitTests/JourneyTests/unwrittenTopicsLayNothingWritten()`). Đổi bốn chỗ:
1. Bỏ bước 1 và 3 của "Trước khi chạy": gói đã build, app đã build lúc 20:32 trên đúng gói. Chỉ chạy lại lệnh build ở mục 2 khi gói (`content/.build/pack`, `pack-split`) hoặc code `apps/ios` đổi sau 20:32 08/12. Vẫn giữ bước 2 (swap) và bước 4 (boot iPhone 16, VOLUME_DOWN 20 lần).
2. Với `-project/-scheme/-derivedDataPath`, `test-without-building` dùng `.xctestrun` arm64 ghi ở trên.
3. Fit: bỏ cảnh báo "01 p5 VI 255". Đoạn nên xem đầu: 01 p3 (218 / 248), 06 p3 (236 / 247), 06 p4 (243 / 246), 02 p3 (245 / 244).
4. `OnboardingUITests` chạy trong lượt này. Lô 3 phải để ra ngoài vì là nợ cũ; SK-142 đã sửa.

**File test đổi trong lô (để tester commit theo ticket):**
- SK-138, SK-139 và SK-140 dùng chung các file sau:
  - `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift`. Bảng ghép: 7 dòng Scientist #4 thuộc SK-138, dòng `da-va-dat` 01–07 thuộc SK-139, 08–14 thuộc SK-140. Chú thích `OrderLockTests` thuộc SK-139.
  - `apps/ios/ScienceKidsUITests/SK105ScientistTopic4UITests.swift` (SK-138).
  - `apps/ios/ScienceKidsUITests/SK117DiscovererPlayUITests.swift` (bài 7 thuộc SK-139, bài 14 thuộc SK-140).
- SK-142:
  - test: `apps/ios/ScienceKidsUITests/OnboardingUITests.swift`, `apps/ios/ScienceKidsTests/LaunchOptionsTests.swift`, `apps/ios/Packages/SKKit/Tests/ContentKitTests/JourneyTests.swift`;
  - mã: `apps/ios/Packages/SKKit/Sources/ContentKit/Journey.swift`, `apps/ios/ScienceKids/App/LaunchOptions.swift`, `apps/ios/ScienceKids/Content/BundledContent.swift`.
- Không thuộc lô, đừng commit cùng: `PlayDragParts.swift`, `OneBasketSortStep.swift`, `SortStep.swift`, `BasketFlightTests.swift` (chờ Duy).

**Chưa chắc:**
- Các test mới (SK105 bài 6 và fit 35 đoạn; SK117 bài 7; kiểm Tổng kết bài 4, 7 và *Đá và đất* 14) mới biên dịch, chưa chạy lần nào. Đỏ ở phần test (không phải nội dung) thì trả về ios-dev trước khi chạy lại.
- Cú pháp `-only-testing:'…/unwrittenTopicsLayNothingWritten()'` chưa thử ở repo này. Cách xử khi không ra dòng `✔ Test` ghi ở bước đọc kết quả 3 của mục chuẩn bị.

### tester 08/12 (nghiệm thu)
(tester 08/12, chung SK-139, SK-140, SK-142.)

**A (không simulator).** `validate` toàn kho: **0 lỗi, 884 cảnh báo** (miễn `>` 14 chỗ như HEAD). `--key-points` chủ đề: 0 `key_point_picture`. Chủ đề: `rubric_axis_question` 0, `age_words_en` 0, `hint_too_long` 0, `hint_names_position` 0. `terms`: K14 máy 3·2·**5**·4·3·4·3; bài 03 vượt 5 > 4 do nhãn `temperate: mild` (máy 5 / thật 4), pm đã nhận ở mức bài. `terms` cả nhóm Scientist so bản HEAD (`sk138-140/pre`): không bài ngoài lô đổi K14. `git diff -U0 | grep '^-id:'` toàn kho 14 dòng = đúng danh sách bỏ có lý do: bài 01 `rainfall`, bài 02 `absorb` (SK-138) và 12 id của SK-139/140; 3 `+id:` ở bài khác đều có trong danh sách; không id cũ bị đổi. Ảnh: 6 hình giấy cắt mới + `q3_dry_river` vẽ lại; SVG mới không có `<text>`, không có `<image>` (grep); ảnh `.jpg` tự vẽ cũ bị gỡ/mới nằm trong `content/images/own/khi-hau-tren-trai-dat/` (được git theo dõi). Scientist #4 không có ảnh Commons mới. Review diff test: `QuizWaveOneTests` chỉ dời và sửa dòng ghép ý chính, không bỏ kiểm; `SK105` thêm bài 6, fit 35 đoạn và `checkRecap` (mạnh hơn, không yếu đi).

**B (một lượt, chung SK-138/139/140/142).** Swap trước boot: free 1 378,94 M (used 12 957 M, ≥ 0,5 GB); sau lượt free 915 M. Chỉ iPhone 16 `3E0435D8-…`, một lượt, tắt tiếng bằng `TEST_RUNNER_SK_MUTE_AUDIO=1` (không có tool điều khiển simulator nên không bấm VOLUME_DOWN), không build lại (không file nào của gói hay `apps/ios` mới hơn `.xctestrun` 20:32), đã `simctl shutdown` đúng máy này. Lệnh nguyên văn mục "ios-dev chuẩn bị" SK-138 (log `apps/ios/build/sk138-140.log`). Kết quả: `** TEST EXECUTE SUCCEEDED **`; 17 test XCTest (UI) pass, 0 fail; Swift Testing 13 suite ✔, 0 ✘ (LaunchOptions, BundledContent, ContentPack, Journey, LessonCovers, ArrangeFit, ArrangePack, PackVoice, PlayPack, OrderLock, Recap, KeyPointPictures, WordFitLayout) và `✔ Test unwrittenTopicsLayNothingWritten()` (cú pháp `()` chạy được). `DOES NOT FIT`: 0. `SK102 fit summary, 35 paragraphs`: mọi gap ≥ 30,3 pt; 5 đoạn chặt nhất (gap 30,3 pt, đều cùng thẻ 174–732): bài 1 đoạn 5 (EN 240 / VI 237), bài 2 đoạn 2 (238 / 240), bài 7 đoạn 1 (240 / 235), bài 7 đoạn 4 (234 / 224), bài 7 đoạn 5 (238 / 239); (các đoạn khác gap 40,7 pt, như bài 3 đoạn 5 243 / 236). `SK116 sweep scientist: 7 boards, 65 names, 0 problems`; `discoverer: 4 boards, 30 names, 0 problems` (env tới runner). Test chơi trọn đều pass: SK105 (bài 4, 6, 7, bản đồ, fit 35 đoạn), SK117 bài 7 giỏ và bài 14 `stack`, SK047Flow order và chart, Onboarding 2 test, golden path. Test đường bay giỏ (4 file chờ Duy) không đỏ: `testRocksLesson7BasketsToReward` pass 106 s.

**Kết luận: ĐẠT** phần nội dung và test. Ghi nhận: K11 cần ảnh mới là nợ (pm đã ghi); `tts`/`build`/`check-pack` (tiêu chí 6) tester không chạy lại (check-pack ~20 phút), lấy theo log dev pha B2 và bundle nhúng được `BundledContentTests` pass; `[CẦN KIỂM]` (tiêu chí 8) chờ pm cộng vào `cho-duy.md` mục 9.

### pm nghiệm thu (08/12)
- 8/8 tiêu chí đạt. Commit `8c4d063` (tester). Tiêu chí 6 nhận theo log dev (B1 lần 2: EN 249 / VI 247 clip mới; B2: build phẳng + `--split`, dry-run, `check-pack` phẳng + remote, `check-bundle` đều exit 0); tiêu chí 8: `[CẦN KIỂM]` mới (E 4 mục, F 5 mục, vòng 3 thêm 3) đã vào `docs/cho-duy.md` mục 9; 31 clip VI mới còn cờ đã vào mục 8.
- Rubric: trượt 58/112 → 4/112 (nhẹ, K11 cần ảnh mới). K14 máy 4·3·5·4·3·4·3 → 3·2·5·4·3·4·3 (bài 03 máy 5 / thật 4, đã nhận). `rubric_*` chủ đề 39 → 1. Simulator: đã chạy, không nợ.
- Nợ chuyển sang SK-125 (mục "Kết quả lượt 08/12 (lô 4)"): K11 cần ảnh mới `02:454`, `04:611`, `04:620`, `05:450`, `06:432`; "nguội" ASR nghe "ngủi" ở bài 04, 05 (nghe tay hoặc đổi "lạnh đi" ở lần sửa sau).
