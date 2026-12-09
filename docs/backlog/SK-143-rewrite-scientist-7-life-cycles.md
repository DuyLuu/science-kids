# SK-143 · Lô 5 Scientist: viết lại #7 *Vòng đời và sinh sản* theo rubric K1–K16 (SK-125 giai đoạn 2)

Trạng thái: **done `623ab12`** (09/12, tester nghiệm thu vòng 1; pm nghiệm thu: rubric tự chấm 64/128 → 0 nặng, nợ nhẹ K11 cần ảnh 6 bài + K15 bài 02, 03; K14 máy 4·5·2·3·4·4·3·3 → 2·4·2·4·4·4·3·3; `rubric_*` 44 → 0; EN 298 / VI 295 clip, 21 cờ ASR mới; iPhone 16 UI 12/12, fit 40/40 đoạn, gap nhỏ nhất 30,3 pt) · Ngày: 2026-12-08 · Phụ trách: content-editor (E: bài 01–04 + phần chung `_topic.md`; F: bài 05–08) → designer (ảnh mới nếu cần) → dev (pipeline) → ios-dev (test) · Tester: tester
Nguồn: `docs/learning-philosophy.md` mục 6 (rubric K1–K16 bản 1.1, phân loại 4 bậc, luật ghép câu đầu đoạn cuối 6.2); `content/TEMPLATE.md` (SK-126); `syllabus-progression.md` mục 7, 8 (SK-127); `docs/audit/sk-125-mau-truoc-sau.md` bài 1 (giọng mẫu Scientist, Duy gật 07/12); SK-138 (lô 4 Scientist: luật soạn, bài học, quyết định K14); SK-136 mục "Luật soạn"; `content/scientist/vong-doi-va-sinh-san/_topic.md` (mục An toàn, Ranh giới, Lệch Oak); SK-106 (soạn gốc chủ đề, luật phù hợp tuổi); SK-145 (máy đếm cụm từ đã gặp).

## Mục tiêu
Bé Scientist (lớp 4–5) tự đọc 8 bài *Vòng đời và sinh sản* là hiểu: mỗi bài có câu hỏi trục, mở bằng thứ quen, ý trước tên sau; ý khó thấy (con non lớn trong bụng mẹ hay trong trứng, trứng phải được thụ tinh và giữ ấm mới nở, biến thái có và không có nhộng, con to mang thai lâu hơn, cây sinh sản bằng hạt hay bằng một phần của cây, hạt khô vẫn sống, con vật quay về nơi sinh để đẻ, loài đẻ ít hồi lại chậm) có so sánh đời thường đúng khoa học và **đúng mức Oak**; quiz hỏi điều vừa giải thích, giải thích nói vì sao.

## Phạm vi
- 8 bài `content/scientist/vong-doi-va-sinh-san/01…08` và `_topic.md` (misconception `correction`, `## Lộ trình` nếu đổi Chơi hay câu 5, ghi chú chủ đề, dòng chấm độ khó, bảng Ranh giới nếu đổi từ).
- Chấm K1–K16 từng bài, xếp bậc (giữ / sửa tại chỗ / viết lại chữ / dựng lại), sửa theo bậc. Bài 04 có biểu đồ cột (`picture_bar_chart` q4): K16 ≤ 1 con số mỗi đoạn; số trên biểu đồ không tính vào đoạn đọc; câu hỏi biểu đồ đọc bằng mắt (cột nào cao, thấp), không đòi tính. Bài 08 là capstone: giữ vai trò trả lời Câu hỏi lớn.
- Thí nghiệm duy nhất của chủ đề (bài 06 "Wake up a bean"): giữ, chỉ đổi chữ theo rubric.
- Ảnh: **chữ đổi, ảnh giữ**. Ảnh mới chỉ khi lựa chọn Quiz bị thay (K10, K11), bỏ/thêm thẻ `order_sequence`/`cycle`, hay đoạn đổi hẳn chủ thể. Brief trong bài + liệt kê ở Thảo luận (→ designer). Chỉ CC0/PD/CC BY hoặc giấy cắt designer vẽ; không AI; ảnh theo đúng mục "Quy ước hình" của `_topic.md` (không cảnh giao phối, sinh nở, trứng có phôi, trứng vỡ). Ảnh, thẻ từ của thuật ngữ bị bỏ thì gỡ (designer grep `same_as` chéo bài, chéo chủ đề trước khi gỡ).
- Pipeline chung với SK-144 (một lần build): dev `ids`, `validate`, `validate --key-points`, `terms`, đếm ký tự đoạn, `tts` EN rồi VI (VI chạy trên **đầu ra của `tts` EN**), `build` (phẳng + `--split`), `publish --dry-run`, `check-pack` (phẳng + remote), `check-bundle`; ios-dev sửa test phụ thuộc chữ bài và đo fit; tester kiểm, một lượt iPhone 16 chung, commit.

## Ngoài phạm vi
- Chủ đề khác (Explorer *Lớn lên*, Discoverer *Cây sống thế nào?*, *Đại dương*, *Bảo vệ thiên nhiên* dạy cùng mảng). Bài chủ đề khác dùng thuật ngữ bị bỏ: ghi Thảo luận.
- Đổi thứ tự, tên, số bài; đổi `format`/DOK (trừ khi dựng lại cần, ghi lý do); đổi luật app; đổi cờ `sensitive`. Publish R2, production.

## Luật nội dung nhạy cảm (bắt buộc, cả 8 bài)
- **Giữ `sensitive: false` và mục An toàn của `_topic.md` nguyên văn** (SK-106). Không thêm điều gì vượt mức Oak Y5 *Reproduction and life cycles*.
- Người: chỉ vòng đời (em bé → trẻ em → thiếu niên → người lớn → người già). **So sánh đời thường không được dùng mang thai, sinh nở, bú mẹ hay dậy thì ở người** (không "như em bé trong bụng mẹ"); không giải phẫu.
- Động vật: chỉ "trứng được thụ tinh", "con non lớn trong bụng mẹ"; không tả giao phối hay cách thụ tinh; không cảnh sinh nở. Thực vật: được dạy thụ phấn, thụ tinh ở hoa.
- Chuyện con vật chết: nói nhẹ một câu, không ảnh; bài 07 giữ quyết định **không nhắc** cá hồi chết sau khi đẻ trứng.
- Không câu nào rủ bé bắt, nuôi động vật, ấp trứng, chạm tổ chim; thí nghiệm bài 06 không nếm, ăn hạt.

## Luật soạn (bắt buộc; đủ chi tiết ở SK-138 mục "Luật soạn")
- **Giữ `id:`** của bài, khối, câu, lựa chọn còn dùng; khối mới `id:` trống (dev chạy `ids`). **`version`** (SK-047): câu đổi đáp án, đổi lựa chọn hay hỏi điều khác → tăng; chỉ đổi chữ cùng nghĩa → **giữ**.
- **Thứ tự học (K14):** Scientist học 1, 2, 3, 4, 7, 8, 5, 6, 9; chủ đề này thứ **5**, nên "đã học" gồm Scientist #1, #2, #3, #4 (đã viết lại hết) rồi bài trước trong chủ đề. **Không tính Explorer, Discoverer** (bé có thể vào thẳng Scientist): `mammal`, `life cycle`, `tadpole`, `pollination`, `migrate`, `endangered` là từ **mới** ở đây nếu không thuộc Starters/Movers, dù nhóm dưới đã dạy; kiểm bằng `terms`. Mục Ranh giới của `_topic.md` (từ nhóm dưới "dùng không in đậm") không miễn K14: dùng ít, nói bằng lời thường khi được.
- **Thuật ngữ trong chủ đề dựa vào nhau:** `reproduce`, `offspring` (bài 01), `fertilise` (02), `metamorphosis` (03), `gestation` (04)… bỏ hay dời một từ thì ghi Thảo luận (E ↔ F) và báo dev chạy lại `terms` cả chủ đề. Chủ đề sau trong thứ tự học (#8, #5, #6, #9) có thể dựa vào từ ở đây: dev chạy `terms` cả nhóm Scientist so HEAD.
- **Trần (Scientist):** K14 ≤ 4 thuật ngữ mới; từ core 3–5; câu EN soạn ≤ 12 từ (13–15 từ có dòng `>` lý do trong khối `#### paragraph`); đoạn đọc 3–5 đoạn, cả bài 150–250 từ; **mỗi đoạn EN ≤ 260, VI ≤ 260 ký tự, soạn ≤ 245**; K15 mỗi đoạn ≤ 3 câu sự kiện mới, ≥ 1 câu đỡ; K16 mỗi đoạn ≤ 1 con số, số lớn có mốc quen (bài 04 số tháng mang thai: một số mỗi đoạn).
- **Giải thích, gợi ý, `feedback`:** mỗi câu EN ≤ 15 từ (`age_words_en`), gợi ý trong trần `hint_too_long`, không gọi vật theo vị trí hình (`hint_names_position`). Content-editor **đếm từ** trước khi giao.
- **Câu hỏi trục:** `> Câu hỏi trục: <EN> · <VI>` ngay dưới `## Đọc`; bản VI cũng là câu hỏi; **đoạn cuối trả lời câu đó**; ≥ 1 câu hỏi dẫn trong đoạn đọc (không tính `stop.question`) hoặc mạch kể.
- **Ghép ý chính:** câu đầu mỗi đoạn chứa ≥ 2 từ nội dung của ý chính ghép với đoạn đó; soạn ý chính sau câu đầu đoạn; `validate --key-points` 0 `key_point_picture`. Bảng hiện tại ở `QuizWaveOneTests.swift` ~772–779; đổi ô ghép thì ghi → ios-dev.
- **`text.vi:` không có `**`** (lỗi `md_bad_value`, lô 4 dính 14 chỗ). In đậm chỉ ở EN.
- **Miễn cảnh báo máy (SK-135):** dòng `>` mở bằng `K<số>:` là lệnh miễn, chỉ khi đúng muốn miễn, trong cùng khối đoạn; ghi chú soát viết `> Soát K…`. Ưu tiên sửa chữ.
- **Bài học lô 1–4 (tester bắt dù tự chấm 0/16):** K5 (đoạn cuối trả lời trục; câu hỏi dẫn), K8 (ý chính không lấy "X is called Y"/"gọi là" hay "X is/are <thuật ngữ>" làm phần chính; ≤ 1 thuật ngữ mỗi ý, đứng sau phần tả), K10 (Quiz chỉ hỏi điều đoạn đọc nói; gợi ý/giải thích không đưa kiến thức hay so sánh mới), K13 (có "vì/nên" hoặc so sánh, không chép câu chính; câu nhiều đáp án nói đủ), K11 (≤ 2 câu "định nghĩa → tên" mỗi lượt; lựa chọn sai không lấp chỗ; không "only/always" lộ đáp án; câu "chọn tất cả" phải khớp số đáp án), K4 (gợi ý không lộ đáp án). Tên riêng nước ngoài trong chữ VI phiên âm có gạch nối. Chữ VI ASR hay nghe sai (cờ cũ chủ đề này: "cành giâm" → "dâm", "thụ tinh" → "thủ tinh", "Ếch đẻ trứng" → "để", "hươu" → "hưu") thì cân nhắc đồng nghĩa sớm.
- **So sánh mới:** mỗi so sánh một dòng `> [CẦN KIỂM]`. **Tự chấm:** `> K1–K16 (SK-143, 08/12): bậc <…>; trước trượt <n>/16 → sau <n>/16; K14 = <n> (<các từ>); …` dưới `## Ý chính`; dòng `> Soát K5, K8, K10, K13` từng bài trước khi giao.
- Giữ G1–G5 (bài tự nhiên; ví dụ chung thế giới, Việt Nam chỉ đứng cạnh), thứ tự Oak và mục "Lệch Oak" của `_topic.md`, song ngữ cùng ý, luật hình, SK-044, SK-047.

## Tiêu chí nghiệm thu
- [x] 8/8 bài có dòng tự chấm K1–K16 dưới `## Ý chính` và `> Câu hỏi trục:`; **tester chấm lại ≥ 2 bài trước TTS** (một của E, một của F; gồm bài 08 capstone hoặc bài 04 biểu đồ) đủ K1–K16 và soát K5, K8, K10, K13 các bài còn lại; không trượt tiêu chí nặng (K1, K3, K4, K5, K8, K10, K14).
- [x] **Luật nội dung nhạy cảm:** tester đọc cả 8 bài (chữ trẻ đọc, so sánh mới, `[CẦN KIỂM]`, brief ảnh mới): không mang thai/sinh nở/dậy thì ở người, không tả giao phối hay cách thụ tinh, không cảnh sinh nở; `sensitive: false` và mục An toàn `_topic.md` không đổi (`git diff` mục đó rỗng hoặc chỉ ghi chú).
- [x] `content-cli terms content/scientist/vong-doi-va-sinh-san` (bản sau SK-145): không bài nào K14 máy > 4, hoặc phần vượt là từ pm nhận có lý do (Quyết định đã ghi); bảng trước (HEAD) → sau ở Thảo luận; `terms` cả nhóm Scientist: không bài ngoài lô tăng K14 (hoặc pm nhận có lý do).
- [x] `validate` toàn kho 0 lỗi; `validate --key-points` 0 `key_point_picture` ở chủ đề; `rubric_*` (gồm `rubric_key_point_name`) trước → sau ở Thảo luận; `rubric_axis_question` = 0; `age_words_en`, `hint_too_long`, `hint_names_position` mới = 0 **trước TTS**; mọi lệnh miễn `> K<số>:` có lý do, pm nhận.
- [x] **Ký tự đoạn đếm lại sau mỗi vòng sửa chữ, trước TTS:** mọi đoạn EN ≤ 260, VI ≤ 260 (bảng đoạn > 245 ở Thảo luận).
- [x] Không `id:` cũ bị đổi/xoá ngoài khối bỏ có lý do (`git diff -U0 | grep '^[-+]id:'`); `version` đúng quy ước.
- [x] Ảnh mới (nếu có) đúng giấy phép, có credit, không AI, đúng Quy ước hình chủ đề; `images check` không lệch khung mới; mỗi ảnh hiện một lần trong lượt; không khoá mồ côi, không con trỏ chết.
- [x] `tts` EN + VI (VI trên đầu ra EN), `build` (phẳng + `--split`), `publish --dry-run`, `check-pack` (phẳng + remote), `check-bundle` exit 0; số clip mới EN/VI ở Thảo luận; clip VI mới có cờ ASR vào `docs/cho-duy.md` mục 8.
- [x] Test iOS phụ thuộc chữ bài xanh: `KeyPointPicturesTests` (dòng `vong-doi-va-sinh-san/*`), `SK106ScientistTopic5UITests`, `ContentPackTests` (~117), `BundledContentTests`, test khác grep được (slug, khoá `reproduction-and-life-cycles-animals`, khoá lựa chọn đổi); iPhone 16 (tắt tiếng SK-113) chơi trọn **một bài** của lô; **đo fit mọi đoạn bật VI** của 8 bài (gap ≥ 0). Swap < 0,5 GB lúc tới lượt thì ghi nợ "chưa chạy simulator" vào ticket và `cho-duy.md`, commit phần nội dung khi tester đạt phần không cần simulator.
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận, pm cộng vào `docs/cho-duy.md` mục 9.

## Phụ thuộc
- SK-145 (máy đếm) trước pha A của dev. SK-144 song song (một lần build, một lượt simulator chung).
- TTS tuần tự (không hai `tts` cùng lúc); không chạy `build`/`tts` khi ios-dev build/test.
- Test ghi chữ/khoá chủ đề (grep 08/12): `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift` ~772–779; `apps/ios/ScienceKidsUITests/SK106ScientistTopic5UITests.swift`; `apps/ios/Packages/SKKit/Tests/ContentKitTests/ContentPackTests.swift:117`; `Packages/SKKit/Tests/ContentModelTests/SyllabusTests.swift:73` (khoá, không đổi); `ScienceKidsTests/InfoPlistTests.swift` (bộ thẻ `new_life`, không đổi nếu không đổi khoá).
- **Không sửa, không commit** 4 file đường bay thẻ đang chờ Duy: `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/PlayDragParts.swift`, `OneBasketSortStep.swift`, `SortStep.swift`, `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/BasketFlightTests.swift`.

## Quyết định đã ghi
- (pm 08/12) Hai content-editor như SK-138: E bài 01–04 + phần chung `_topic.md` (Câu hỏi lớn nếu cần, Ranh giới, Chấm Mức, misconception bài 01–04); F bài 05–08 (khối misconception, Lộ trình bài 05–08; đọc lại file ngay trước khi sửa, chỉ sửa khối bài mình; đổi phần chung thì ghi Thảo luận).
- (pm 08/12) Tester chấm lại rubric **trước TTS** (sau pha A của dev), như lô 2–4; content-editor sửa lỗi máy song song lúc tester chấm.
- (pm 08/12, chép SK-138) Từ đời thường không gọi tên khái niệm mà máy đếm vì là nhãn ô/thẻ: **không tính K14**, dev thêm vào `non-concept-words-en.txt` sau khi pm nhận từng từ. Tên sinh vật cụ thể có ảnh, không core, Quiz không hỏi như khái niệm (`platypus`, `kiwi`, `mayfly`, `wildebeest`…): nhận ở mức bài (lý do ở dòng tự chấm), không đưa vào danh sách chung. pm quyết từng từ ngay sau dev pha A.
- (pm 08/12) **`age_words_en`/`hint_too_long`/`hint_names_position` mới là lỗi do lô sinh ra:** sửa hết trước TTS, không miễn.

- (pm 08/12, sau E, F) **Bậc bài 05–07:** ghi "dựng lại theo luật đếm; mức sửa thực là viết lại chữ sâu, giữ thứ tự đoạn, Chơi, đáp án" (như SK-140 bài 14). Nhận nếu tester chấm lại không còn tiêu chí nặng; trượt nặng thì dựng lại thật.
- (pm 08/12) Ảnh mới: F cần 5 hình giấy cắt (06 q2 ×3, 07 q1 ×2) → designer chạy song song dev pha A.

- (pm 08/12, sau dev pha A) **K14:** máy 2·4·2·3·4·4·3·3, không bài vượt trần, không phải quyết từ nào. Ngoài lô: `trai-dat-dang-nong-len/07` 2 → 3 (`rapids` không còn ở bài 07 chủ đề này nên thành từ mới ở Scientist #9): nhận, trong trần.
- (pm 08/12, sau dev pha A) **Vòng 2 (lỗi máy, song song tester chấm rubric):** `age_words_en` 6 (bài 01–04) và `read_stop_words` 1 → E; `alt_words_en` 1, `play_message_long` `08:258`, `rubric_number_density` `06:164` → F. Sửa hết trước TTS; sau vòng này dev đếm lại ký tự đoạn.

- (pm 08/12, sau tester chấm lại) **Vòng 3 trước TTS** (một content-editor, sửa cả E và F): 
  - nặng: `08:433` thẻ q3 "For a few years, few calves are born" chưa có trong đoạn đọc → đổi thẻ theo chữ đã đọc (ưu tiên) hoặc thêm một câu vào đoạn 3 trong trần ký tự; `05:419`, `05:427` tép tỏi, khoai lang chưa dạy ở đoạn 4 → đổi lựa chọn sang thứ đoạn đã nói (ảnh có sẵn qua `same_as`) hoặc nói chúng trong đoạn (K15 ≤ 3 sự kiện mới, ký tự ≤ 245); đổi lựa chọn thì tăng `version`, sửa ghi chú misconception `plants_only_from_seeds` theo;
  - nên sửa: `07:347` "Pick all" mà một đáp án đúng → sửa lời hỏi khớp số đáp án; gợi ý lộ đáp án `07:439`, `06:472`; ghép ý chính hoà điểm `01:29`, `06:31` → thêm một từ chung vào câu đầu đoạn (không đổi ý chính); `rubric_lead_sentence` còn `03:192`, `04:161`, `04:192`, `08:223` → sửa chữ, `> K1:` chỉ khi câu đầu buộc nêu thuật ngữ vừa dạy (ghi lý do);
  - nhẹ chỉ đổi chữ (K12, K13, K15 ở bài 01–03, 08 theo bảng tester): sửa hết; K11 cần ảnh mới thì giữ, ghi nợ.
  - Sau vòng: đếm lại ký tự mọi đoạn đổi; dev chạy lại validate, `terms`, ký tự trước TTS; designer sửa `title`/alt `q1.q1_grow` (`07:337`) và ảnh lựa chọn mới.

- (pm 08/12, sau tester vòng 2 ĐẠT + dev pha A2 không chặn) **Vòng 4 nhỏ trước TTS** (chỉ đổi chữ, tránh sinh clip hai lần): `05:526`, `05:536` hai lựa chọn q5 gần trùng → làm khác rõ, `05:534` feedback theo nhãn mới (đổi lựa chọn thì tăng `version`); giải thích q3, q4 bài 05 bỏ "two parents" tuyệt đối cho khớp "often" ở đoạn 3; `08:528` gợi ý q5 không chép đáp án; `08:29` ý 1 hoà ba ô → thêm một từ chung vào câu đầu đoạn 1 (đếm lại ký tự). Designer song song: bỏ viền mảnh trên cá ở `q1_feed`, `q1_grow` (style E không nét viền). Sau vòng, dev đếm lại ký tự ngay đầu B1 rồi mới TTS.
- (pm 08/12) Ảnh `read_p1` bài 01 (mèo con, Meitei CC0, ảnh cũ từ SK-106): tester xem ở lượt nghiệm thu sau khi `build` tải ảnh về.

## Câu hỏi còn mở

## Thảo luận

### dev số trước (HEAD 785846f)
(dev 08/12) Đo trên bản chép `git archive HEAD content tools/content-cli/data` ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/head/` (không đụng `content/` đang sửa), bằng `content-cli` **sau SK-145** (cụm nhiều từ đã gặp không tính K14; chưa commit, đang chờ tester), `--content-root` vào bản chép. Lệnh chạy lại sau khi sửa, từ `tools/content-cli`: `node src/cli.ts validate ../../content/<nhóm>/<chủ đề> --min-app-version 0.4.0 --key-points` và `node src/cli.ts terms ../../content/<nhóm>/<chủ đề>`; cả nhóm: `node src/cli.ts terms ../../content/<nhóm>`. Bản lưu `terms` cả nhóm (bản máy mới, HEAD) để pha A so "ngoài lô có bài nào đổi K14": `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/pre/terms-group-scientist.txt` (430 dòng), `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/pre/terms-group-discoverer.txt` (693 dòng), `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/pre/terms-group-explorer.txt` (456 dòng); số theo bài dạng JSON: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/after/terms-<nhóm>.json`. `validate` từng chủ đề: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/pre/v-<chủ đề>.txt`; bảng ghép: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/pre/kp-<chủ đề>.txt`; tóm tắt: `node /private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/sum.mjs /private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145 <nhóm>/<chủ đề>`.
**Toàn kho `validate` (HEAD + SK-145): 0 lỗi · 881 cảnh báo · miễn 14 chỗ bằng `>` (rubric_lead_sentence 13, rubric_number_density 1); `rubric_term_ceiling` 52.** Số bài vượt trần K14 (máy mới): Explorer 20, Discoverer 19, Scientist 13.

#### Scientist #7 `vong-doi-va-sinh-san` (8 bài, không có bài lưu kho)
`validate --min-app-version 0.4.0 --key-points`: 0 lỗi · 71 cảnh báo; theo mã: `rubric_axis_question` 8 · `rubric_key_point_name` 0 · `rubric_lead_sentence` 19 · `rubric_number_density` 1 · `rubric_sentence_length` 15 · `rubric_term_ceiling` 1 (tổng `rubric_*` = **44**) · `read_paragraph_chars` 1 · `age_words_en` 0 · `hint_too_long` 0 · `hint_names_position` 0 · `key_point_picture` 0. Mã khác ≠ 0: `md_needs_check` 9 · `arrange_label_long` 15 · `play_message_long` 2. Chỗ miễn bằng dòng `>`: 0.
Theo bài (`rubric_*`): 01 axis 1, lead 2 · 02 axis 1, sentence_length 1, lead 1, term_ceiling 1 · 03 axis 1, lead 3 · 04 axis 1, lead 4, number_density 1 · 05 axis 1, lead 4, sentence_length 5 · 06 axis 1, sentence_length 2, lead 2 · 07 axis 1, sentence_length 4, lead 2 · 08 axis 1, sentence_length 3, lead 1. Bài vượt trần K14: **02** (5 > 4).
K14 máy (`terms`, trần 4):
- bài 01: 4: reproduce, pouch, marsupials, teenager
- bài 02: 5 (!): fertilised, incubating, fledglings, brush-turkey, fledgling (`fledglings` và `fledgling` cùng một từ, số/đếm số ít-nhiều gốc khác nhau → thật ra 4)
- bài 03: 2: pupa, nymph
- bài 04: 3: pregnant, gestation, giraffe
- bài 05: 4: stigma, ovule, stamen, ovary
- bài 06: 4: dormant, germinate, embryo, seed coat
- bài 07: 3: spawn, breeding ground, instinct
- bài 08: 3: recover, population, vulnerable
Cụm nhiều từ bị SK-145 bỏ: 0 ở chủ đề này.
**Ký tự từng đoạn đọc** (code point, bỏ `**` và `{key}`; năm đoạn `read_passage` đầu, sau đó là đoạn ngắn của ô/Thưởng; liệt kê đoạn > 245):
| Bài | EN (các đoạn) | VI (các đoạn) | > 245 EN | > 245 VI | > 260 (EN/VI) |
| --- | --- | --- | --- | --- | --- |
| 01 | 254/171/217/222/248 | 246/166/190/243/237 | `:139` 254, `:198` 248 | `:140` 246 | 0/0 |
| 02 | 216/167/223/248/214 | 228/216/209/224/211 | `:181` 248 | - | 0/0 |
| 03 | 220/214/249/220/221 | 220/205/229/218/224 | `:158` 249 | - | 0/0 |
| 04 | 222/186/218/223/222 | 203/175/214/228/246 | - | `:199` 246 | 0/0 |
| 05 | 235/277/250/245/227 | 205/246/205/216/245 | `:112` 277, `:142` 250 | `:113` 246 | **1/0** |
| 06 | 211/202/205/209/224 | 202/195/196/184/231 | - | - | 0/0 |
| 07 | 215/236/247/224/232 | 196/231/241/220/237 | `:145` 247 | - | 0/0 |
| 08 | 242/228/267/268/237 | 236/201/253/259/227 | `:202` 267, `:210` 268 | `:203` 253, `:211` 259 | **2/0** |
Tổng: EN > 245: 8 đoạn (bài 01, 02, 03, 05 ×2, 07, 08 ×2); VI > 245: 4 đoạn; > 260: 3 đoạn EN (05:112, 08:202, 08:210), VI 0.
<details><summary>--key-points (ghép ý chính với ô Học, bản HEAD; Scientist ô là đoạn)</summary>

```
Ghép ý chính với ô Học (KeyPointPictures.match, validate --key-points):
scientist/vong-doi-va-sinh-san/01-vong-doi-dong-vat-co-vu.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 2 "đoạn 2" · 7 từ chung (mammal, baby, grow, insid, mother, befor, born) · điểm theo ô [0, 7, 3, 1, 1]
  ý 2 → ô 3 "đoạn 3" · 8 từ chung (after, birth, mother, mammal, feed, her, baby, milk) · điểm theo ô [0, 3, 8, 1, 1]
  ý 3 → ô 5 "đoạn 5" · 7 từ chung (grown, mammal, reproduc, lif, cycl, start, again) · điểm theo ô [1, 1, 1, 3, 7]
scientist/vong-doi-va-sinh-san/02-vong-doi-cua-chim.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 2 "đoạn 2" · 6 từ chung (bird, lif, start, insid, fertilis, egg) · điểm theo ô [1, 6, 1, 0, 2]
  ý 2 → ô 3 "đoạn 3" · 7 từ chung (parent, keep, egg, warm, until, chick, hatch) · điểm theo ô [3, 1, 7, 2, 2]
  ý 3 → ô 5 "đoạn 5" · 7 từ chung (mammal, baby, grow, insid, mother, chick, egg) · điểm theo ô [2, 2, 2, 1, 7]
scientist/vong-doi-va-sinh-san/03-vong-doi-ech-va-con-trung.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 2 "đoạn 2" · 7 từ chung (metamorphosi, big, chang, body, shap, animal, grow) · điểm theo ô [0, 7, 0, 0, 0]
  ý 2 → ô 3 "đoạn 3" · 7 từ chung (butterfly, lif, stag, egg, larva, pupa, adult) · điểm theo ô [0, 0, 7, 2, 1]
  ý 3 → ô 4 "đoạn 4" · 3 từ chung (insect, pupa, stag) · điểm theo ô [0, 0, 2, 3, 1]
scientist/vong-doi-va-sinh-san/04-con-vat-mang-thai-bao-lau.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 2 "đoạn 2" · 6 từ chung (gestation, tim, baby, grow, insid, mother) · điểm theo ô [0, 6, 0, 0, 2]
  ý 2 → ô 3 "đoạn 3" · 5 từ chung (bigger, mammal, usually, pregnant, longer) · điểm theo ô [0, 0, 5, 1, 0]
  ý 3 → ô 4 "đoạn 4" · 6 từ chung (newborn, mammal, stand, walk, within, hour) · điểm theo ô [0, 0, 1, 6, 0]
scientist/vong-doi-va-sinh-san/05-hat-hay-canh.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 1 "đoạn 1" · 6 từ chung (pollen, must, land, stigma, mak, seed) · điểm theo ô [6, 1, 1, 0, 0]
  ý 2 → ô 3 "đoạn 3" · 7 từ chung (seed, com, parent, young, plant, littl, different) · điểm theo ô [1, 0, 7, 1, 1]
  ý 3 → ô 4 "đoạn 4" · 5 từ chung (cutt, runner, parent, exact, copy) · điểm theo ô [0, 1, 1, 5, 0]
scientist/vong-doi-va-sinh-san/06-hat-ngu-cho-nay-mam.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 1 "đoạn 1" · 8 từ chung (seed, hold, tiny, plant, food, stor, tough, coat) · điểm theo ô [8, 1, 1, 1, 1]
  ý 2 → ô 2 "đoạn 2" · 7 từ chung (dry, seed, aliv, dormant, wait, right, tim) · điểm theo ô [1, 7, 2, 1, 3]
  ý 3 → ô 4 "đoạn 4" · 7 từ chung (water, warmth, air, wak, seed, start, germinat) · điểm theo ô [1, 1, 1, 7, 1]
scientist/vong-doi-va-sinh-san/07-di-xa-de-sinh-san.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 1 "đoạn 1" · 7 từ chung (animal, travel, far, reach, plac, wher, bre) · điểm theo ô [7, 0, 0, 0, 2]
  ý 2 → ô 2 "đoạn 2" · 8 từ chung (salmon, hatch, river, grow, sea, swim, hom, spawn) · điểm theo ô [0, 8, 2, 0, 0]
  ý 3 → ô 4 "đoạn 4" · 9 từ chung (good, breed, ground, keep, egg, young, saf, well, fed) · điểm theo ô [0, 0, 0, 9, 0]
scientist/vong-doi-va-sinh-san/08-loai-de-it.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 1 "đoạn 1" · 5 từ chung (animal, young, year, other, few) · điểm theo ô [5, 3, 2, 0, 0]
  ý 2 → ô 3 "đoạn 3" · 8 từ chung (animal, bre, slowly, tak, year, replac, any, loss) · điểm theo ô [2, 1, 8, 1, 0]
  ý 3 → ô 4 "đoạn 4" · 7 từ chung (number, fall, slow, breeder, tak, longest, recover) · điểm theo ô [0, 0, 1, 7, 1]
```
</details>

### content-editor E (bài 01–04, 08/12, nháp AI)
Phiên này **không có Bash**: không chạy được `content-cli`. Mọi số dưới đây là **đếm tay**; dev/tester chạy lại `validate --key-points` và `terms` rồi so.

| Bài | Bậc | Mức sửa | Trượt trước → sau | K14 tay |
| --- | --- | --- | --- | --- |
| 01 Mammal life cycles | viết lại chữ | đoạn, ý chính, chữ Quiz, Từ vựng (bỏ reproduce, pouch, teenager; thêm mammal, life cycle) | ~8/16 → 0/16 | 4: mammal, life cycle, offspring, marsupial |
| 02 Bird life cycles | viết lại chữ | đoạn, ý chính, chữ Quiz | ~7/16 → 0/16 | 3: fertilise, incubate, fledgling (`yolk` không tính) |
| 03 Frog and insect life cycles | viết lại chữ | đoạn, ý chính, chữ Quiz, q2 đổi nhãn sai | ~8/16 → 0/16 | 4: metamorphosis, larva, pupa, nymph |
| 04 How long are animals pregnant? | viết lại chữ | đoạn, ý chính, chữ Quiz, câu hỏi mở | ~7/16 → 0/16 | 4: gestation, pregnant, newborn, herd |

**Câu hỏi trục**
- 01: How does a mammal's life cycle keep going round? · Vòng đời của một con vật có vú cứ quay vòng như thế nào?
- 02: How is a bird's start in life different from a mammal's? · Cuộc sống của chim bắt đầu khác thú thế nào?
- 03: How do young insects change as they grow up? · Côn trùng non đổi thân thế nào khi lớn lên?
- 04: Why does the time a baby spends inside its mother matter? · Vì sao thời gian con non lớn trong bụng mẹ lại quan trọng?

**Ghép ý chính (tay, mong đợi `validate --key-points` = 0 `key_point_picture`)**: 01 [2,3,5] · 02 [2,3,5] · 03 [2,3,4] · 04 [2,3,4]; đúng cặp ở `QuizWaveOneTests.swift` ~772–779. Mỗi ý chung ≥ 2 từ nội dung với câu đầu đoạn đích (chi tiết ở dòng `> Ghép với câu đầu đoạn` từng bài; 01 chưa ghi từ chung, dev đối chiếu bảng máy).

**Đoạn đọc > 230 ký tự (tay, tất cả ≤ 245; không đoạn nào quá trần 260)**
- 01: EN đoạn 4 (237), đoạn 5 (232); VI đoạn 1 (236)
- 02: EN đoạn 4 (237), đoạn 5 (239); VI đoạn 4 (239), đoạn 5 (231)
- 03: EN đoạn 3 (239); VI đoạn 4 (240), đoạn 5 (232)
- 04: EN đoạn 5 (236); VI đoạn 4 (230), đoạn 5 (232)

**`id` bỏ**: 3, đều ở bài 01 (từ vựng `reproduce`, `pouch`, `teenager`). Bài 02–04 không bỏ id nào.
**Khối mới (id trống)**: 2, đều ở bài 01 (từ vựng `mammal`, `life_cycle`). Bài 01 giữ `offspring`, `marsupial`.
**`version` tăng**: bài 03 q2 (1 → 2: đổi câu hỏi và ba nhãn sai, giữ khoá `q2_migration`, `q2_hibernation`, `q2_germination`). Còn lại giữ version 1; bài 02 `q2_grow` chỉ đổi nhãn cùng nghĩa.
**Hình → designer**: 0 hình mới. Chơi và hình giữ nguyên; chỉ `image.alt` bài 03 đoạn năm được viết lại (thêm bọ xít, không cần hình mới).
**Tác động test → ios-dev**: không đổi số ô, số câu, format, thứ tự; bài 03 q2 đổi version, đáp án giữ nguyên khoá. `LessonPlayer` fit đoạn: các đoạn dài nhất 240 ký tự, thấp hơn trước. Kiểm lại cặp key-point ở `QuizWaveOneTests`.
**`[CẦN KIỂM]` mới**: mỗi so sánh mới có dòng `> [CẦN KIỂM]` ngay trong bài (túi ngủ cho thú con lớn trong bụng mẹ, bài 01; chăn ấp trứng, bài 02; đất sét, áo khoác, bài 03; xây nhà lâu thì chắc, bài 04). Số liệu giữ nguyên bản cũ (bảng mang thai bài 04, voi hai mươi hai tháng; trứng gà ấp khoảng hai mươi mốt ngày); chưa nguồn thứ hai.

**Chưa chắc**
- K14 máy có thể tính thêm: tadpole, caterpillar, insect, hatch, nest, chick, kangaroo, koala, wildebeest, giraffe, calf. Nếu máy báo > 4, xin pm nhận ở mức bài (tên sinh vật có ảnh, không core) như dòng pm 08/12.
- Bài 01 q3 giữ nhãn "teenager" (nhãn đáp án chặng đời người, không là từ dạy); nếu máy đếm, đổi thành "older child".
- Thẻ Chơi bài 01 `arrange_milk` còn chữ "newborn" ở feedback (từ core bài 04, chưa học); chưa kiểm K13 từng feedback Chơi.
- VI "thụ tinh" (bài 02) có thể bị TTS đọc vấp; tester nghe thử.
- Cụm "hai mươi mốt ngày" và "hai mươi hai tháng" viết bằng chữ ở VI cho TTS; EN dùng số, K16 giữ ≤ 1 số mỗi đoạn.

**Cho F (bài 05–08)**
- `_topic.md`: tôi đã sửa khối misconception và Lộ trình (thêm dòng SK-143) của bài 01–04, một dòng ở Ranh giới › Trong chủ đề (bài 01 không còn dạy `reproduce`, `pouch`) và Chấm Mức D3. Không đụng khối 05–08, An toàn, `sensitive`.
- `reproduce` không còn là từ core bài 01; nếu bài 05–08 dùng, thì không in đậm và chỉ như từ thường (hoặc bài của F tự quyết).
- `fertilise` (bài 02) giữ là từ core bài 02; bài 05 dùng lại không in đậm. `pregnant`, `newborn`, `herd` là core bài 04, dùng sau bài 04 không in đậm.
- Bài 08 dùng lại voi (bài 01, 04), chuột nhắt (bài 04): đoạn voi bài 01 có "elephant calf"; số tháng mang thai của voi ở bài 08 đối chiếu bài 04 đoạn ba (hai mươi hai tháng).

### content-editor F (bài 05–08, 08/12, nháp AI)
Phiên này **không có Bash**: không chạy `content-cli`. Mọi số dưới đây là **đếm tay**; dev/tester chạy lại `validate --key-points`, `terms`, đếm ký tự.

| Bài | Bậc | Mức sửa | Trượt trước → sau | K14 tay |
| --- | --- | --- | --- | --- |
| 05 Seeds or cuttings | viết lại chữ (luật xếp dựng lại; giữ thứ tự, Chơi, đáp án) | đoạn, ý chính 1–3, chữ Quiz, `messages.done` | ~10/16 → 0/16 | 4: stamen, stigma, ovary, ovule |
| 06 Sleeping seeds | viết lại chữ (như trên) | đoạn, ý chính 2–3, chữ Quiz, w2 đổi câu, q2 đổi ba thẻ nhiễu | ~8/16 → 0/16 | 4: embryo, seed coat, dormant, germinate |
| 07 Journeys to breed | viết lại chữ (như trên) | đoạn, ý chính 2–3, chữ Quiz, q1 đổi hai thẻ nhiễu | ~8/16 → 0/16 | 4: spawn, instinct, upstream, breeding ground |
| 08 Slow life cycles | viết lại chữ | đoạn, ý chính 3, chữ Quiz (q1, q4, nhãn q5), câu hỏi mở | ~8/16 → 0/16 | 4: population, recover, generation, vulnerable |

K14 tay đếm theo kiểu máy (in đậm + Từ vựng). Từ nhóm dưới không in đậm, tôi vẫn ghi để tester nhìn: 05 pollen, petal, seedling, cutting (cutting còn ở tên bài, w2, q3); 06 seedling, desert; 07 hatch, gravel, tern; 08 calf, herd, drought, albatross, oak.

**Câu hỏi trục**
- 05: How can one plant make new plants? · Một cây làm ra cây mới bằng cách nào?
- 06: How can a dry seed wait for years, then grow? · Hạt khô làm sao chờ được nhiều năm rồi mới mọc?
- 07: Why do some animals travel so far to breed? · Vì sao có con vật đi thật xa để sinh sản?
- 08: Why is a slow life cycle risky for animals? · Vì sao vòng đời chậm làm con vật dễ gặp nguy?

**Ghép ý chính (tay, mong đợi 0 `key_point_picture`)**: 05 [1,3,4] · 06 [1,2,4] · 07 [1,2,4] · 08 [1,3,4]; đúng cặp ở `QuizWaveOneTests.swift`. Chi tiết từ chung ở dòng `> Ghép ý chính` từng bài. **Sát ngưỡng:** 08 ý một chỉ chung hai từ (young, year) với câu đầu đoạn một; nếu máy báo, thêm "animal" vào câu đầu đoạn một. 06: câu đầu đoạn bốn cũng chạm ý hai ba từ (hoà, không vượt ô của nó).

**Đoạn đọc > 230 ký tự (tay, tất cả ≤ 245)**
- 05: VI đoạn 5 (244)
- 06: EN đoạn 3 (230), đoạn 5 (244); VI đoạn 5 (243)
- 07: EN đoạn 3 (239), đoạn 4 (237); VI đoạn 3 (239)
- 08: EN đoạn 3 (242)

**`id` bỏ**: 5, đều là thẻ nhiễu ngân hàng: 06 `q2_evaporate`, `q2_pollinate`, `q2_migrate`; 07 `q1_migrate`, `q1_hibernate`. Bài 05 và 08 không bỏ id nào.
**Khối mới (id trống)**: 5: 06 `q2_rot`, `q2_shrink`, `q2_rest`; 07 `q1_feed`, `q1_grow`.
**`version` tăng**: 06 w2 (1 → 2, đổi câu thành Sai về gió mang hạt), 06 q2 (1 → 2, đổi ba thẻ nhiễu), 07 q1 (1 → 2, đổi hai thẻ nhiễu). Còn lại giữ version 1 (viết lại cùng nghĩa); 07 w1 bỏ `migrate` giữ version 1; 08 q4 và nhãn `q5_big` đổi chữ cùng nghĩa (bỏ "always").
**Hình → designer**: 5 hình giấy cắt mới (06 ba thẻ q2, 07 hai thẻ q1) theo brief trong bài; 5 hình cũ không còn dùng (ba ở 06, hai ở 07: bỏ khỏi gói). Bài 05 và 08 không hình mới. Bài 08 đổi alt hình câu hỏi mở ("strawberry plant" thay "runner").
**Tác động test → ios-dev**: không đổi số ô, số câu, format, thứ tự, đáp án. Kiểm: `ContentPackTests` và `SK106ScientistTopic5UITests` có thể tham chiếu khoá thẻ nhiễu cũ (06 q2, 07 q1); đoạn dài 244 ký tự (06 EN và VI đoạn 5, 05 VI đoạn 5) cần đo fit; cặp key-point `QuizWaveOneTests`.
**`[CẦN KIỂM]` mới** (dòng trong bài): 05 chó con cùng lứa, bản sao photocopy, một lớp học không bé nào cũng cảm; 06 đứa trẻ ngủ say, "gấp mười ba lần một đời người" của hạt sen; 07 chuyến về nhà của gia đình, mùi như nhà mình, "nơi tốt", sếu bay xa theo mùa; 08 hũ nước đổ bằng xô và bằng thìa, khoảng cách lứa voi bốn năm.

**Chưa chắc**
- Bậc: theo luật có tới ≥ 5 tiêu chí nặng trượt ở bài 05, 06, 07 (xếp "dựng lại") nhưng tôi giữ thứ tự, Chơi, đáp án nên ghi "viết lại chữ". pm xác nhận.
- K15: 05 đoạn hai có thể bị đếm bốn ý mới (có phương án rút); 08 đoạn bốn bốn câu mới, câu hai (ví dụ voi con có con) là câu giúp. Tester chặt thì tách ý hoặc bớt câu.
- 08 q3: thẻ `q3_few_calves` suy ra từ đoạn ba, không nói thẳng (K10); phương án nằm trong bài.
- Phụ thuộc E: bài 05 và 06 dùng `fertilised` (bài 02), 08 w1 ôn "pregnant" (bài 04), 08 w1 và 07 w2 ôn bài 03, 04: E xác nhận các bài ấy còn dạy các ý đó.
- 08 đoạn đọc không còn mang thai, cá hồi; mạch cá hồi chỉ ở w2. Mạch thực vật chỉ còn đoạn năm (cây sồi) và câu hỏi mở.
- TTS VI: "cành giâm" (05), "thụ tinh" có thể đọc vấp; tester nghe thử.
- Bài 07 không nhắc cá hồi chết sau đẻ; 08 không nhắc bắt, nuôi; hạn hán chỉ nói bằng chữ, hình bóng nhạt, không cảnh chết.

### dev pha A (08/12; swap đầu lượt 14,26 GB used, free 0,80 GB; cuối lượt 14,71 GB used, free 1,29 GB; chưa TTS, chưa build, chưa images fetch)
(dev 08/12; `content-cli` sau SK-145. Cây làm việc chỉ chạm `ids`. "Trước" = mục `dev số trước` ở trên. Kết quả máy lưu ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/post/`.)

**LỖI CHẶN `validate`: 0** (E và F đều sạch). Toàn kho thật: **0 lỗi · 838 cảnh báo** (881 trước lô này; miễn bằng `>` vẫn 14: rubric_lead_sentence 13, rubric_number_density 1, không chỗ nào của chủ đề này).

**`ids`:** 2 id mới điền, cả hai ở bài 01: `mammal` (`112f9968-4832-48b7-83ae-3c9dc70bb4f6`, dòng 618), `life_cycle` (`df1d31cf-1ad4-4232-b654-b4c9faf05697`, dòng 629). **`git diff` dòng `-id:`:** 3, đúng danh sách E: `reproduce` (`326c0990`), `pouch` (`0517de82`), `teenager` (`4bce62fb`). F không bỏ id nào. Không dòng nào ngoài danh sách.

**Cảnh báo theo mã, trước → sau (chủ đề này: 71 → 38 cảnh báo):**
| mã | trước → sau |
| --- | --- |
| `rubric_axis_question` | 8 → 0 |
| `rubric_key_point_name` | 0 → 0 |
| `rubric_lead_sentence` | 19 → **4** |
| `rubric_sentence_length` | 15 → 0 |
| `rubric_term_ceiling` | 1 → 0 |
| `rubric_number_density` | 1 → **1** |
| tổng `rubric_*` | 44 → **5** |
| `read_paragraph_chars` | 1 → 0 |
| `age_words_en` (trần 15 từ) | 0 → **6** |
| `hint_too_long`, `hint_names_position`, `md_ref_unknown`, `key_point_picture` | 0 → 0 |
| `alt_words_en` (mới) / `read_stop_words` (mới) | 0 → 1 / 0 → 1 |
| `play_message_long` | 2 → 1 · `arrange_label_long` 15 → 15 · `md_needs_check` 9 → 9 |
Dòng còn lại (file:dòng):
- `rubric_lead_sentence` (chưa có dòng `>` miễn): **03:192** ("Some insects have no pupa stage at all.", có `pupa`) → E · **04:161** ("Bigger mammals are usually pregnant for longer.", có `pregnant`) → E · **04:192** ("…like giraffe calves, can stand within an hour.", có `giraffe`) → E · **08:223** (dạng định nghĩa, câu "So why is a slow life cycle risky?": dương tính giả như `06:135` bài khí hậu) → F.
- `rubric_number_density`: **06:164** 2 số (thirteen hundred, thirteen), cần dòng `>` hoặc bỏ một số → F.
- `age_words_en` (câu EN 16 từ, trần 15), từng chỗ: **02:106** (warmup 1, feedback option 2: "A burrow is only a place to be born, so the baby grew somewhere else first.") → E · **02:580** (quiz 5 explanation_correct: "Only a fertilised egg that is kept warm hatches, so most eggs we eat never could.") → E · **03:376** (quiz 1 bank 3 feedback: "A seed sprouting is a plant growing, but a beetle does not grow from a seed.") → E · **04:435** (quiz 2 bank 3 feedback: "A calf one hour old is the youngest it can be, so it is not old.") → E · **04:491** (quiz 3 option 1 feedback: "The sheep's bar is lower than the horse's, so a sheep is pregnant for less time.") → E · **04:547** (quiz 4 option 2 feedback: "Living in burrows is true, but size sets the time, so this is not the reason.") → E. Tất cả ở bài 01–04 (E); F không có.
- `read_stop_words` **01:169** (nhãn `read_think_pouch` 7 từ EN, tối đa 6) → E.
- `alt_words_en` **07:337** (alt `q1.q1_grow` 11 từ, tối đa 10: "A small, a middle and a big salmon in a row") → F. (Alt đổi thì báo designer sửa JSON ảnh cho khớp.)
- `play_message_long` **08:258** (messages.done.en 97 > 78) → F.
- Không có `hint_too_long`, `hint_names_position`, `rubric_key_point_name`, `md_ref_unknown`, `key_point_picture`, `image_*` (ảnh: không lỗi nào để báo designer).

**Ghép ý chính (`--key-points`) so `QuizWaveOneTests.swift` ~772–779: không dòng nào lệch.** Máy: 01 [2,3,5] · 02 [2,3,5] · 03 [2,3,4] · 04 [2,3,4] · 05 [1,3,4] · 06 [1,2,4] · 07 [1,2,4] · 08 [1,3,4]; test cùng 8 dòng, khớp từng số. Ý sát ngưỡng: **hoà** 01 ý 1 (đoạn 2 và đoạn 4 cùng 4 điểm; app lấy ô nhỏ hơn, hiện đúng nhưng mong manh) · **hoà** 06 ý 2 (đoạn 2 và đoạn 4 cùng 3) · hơn 1 điểm: 03 ý 2, ý 3 · 05 ý 2 · 04 ý 1 (4 so 2, ổn).
Test này đang chứa bản cũ (`vong-doi-va-sinh-san` ghép mới = ghép cũ) nên ios-dev không phải đổi dòng.

**K14 máy (`terms`, trần 4):**
- 01: 2: `life cycle`, `marsupials`. (`mammals`, `offspring` máy coi đã gặp ở bài trước.)
- 02: **4** (đúng trần): `fertilised`, `incubating`, `fledgling`, `brush-turkey` (nhãn thẻ, tên con vật). Không vượt.
- 03: 2: `pupa`, `nymph`.
- 04: 3: `pregnant`, `gestation`, `giraffe` (nhãn ô, tên con vật).
- 05: 4 (đúng trần): `stamens`, `stigma`, `ovary`, `ovules`.
- 06: 4 (đúng trần): `embryo`, `seed coat`, `dormant`, `germinates`.
- 07: 3: `spawn`, `instinct`, `breeding ground`.
- 08: 3: `recover`, `population`, `vulnerable`.
**Bài vượt trần: 0** (trước: bài 02 máy 5, thật 4). Không có từ vượt để pm quyết. Chỉ nhắc: `brush-turkey` và `giraffe` là nhãn tên con vật máy tính là thuật ngữ (nếu pm coi tên sinh vật là từ đời thường thì 02 còn 3, 04 còn 2).

**`terms` cả ba nhóm so `pre/`:** Explorer **không đổi**; Scientist 67 bài, 15 → **12** bài vượt trần (SK-143 không còn, các bài khác không đổi trừ một chỗ dưới); Discoverer: xem SK-144. **Bài ngoài lô đổi K14: 1 ở Scientist** — `trai-dat-dang-nong-len/07-nang-luong-tu-dong-nuoc.md` 2 → **3** (thêm `rapids`, dưới trần 4): E bỏ `rapids` khỏi `vong-doi-va-sinh-san/07` (học trước), nên bài thuỷ điện nay là nơi đầu tiên có từ đó. Không vượt trần, không cần làm gì.

**Ký tự đoạn đọc Scientist (code point, bỏ `**` và `{key}`):** **không có đoạn nào > 245, không có đoạn > 260** (EN lẫn VI). Lớn nhất: EN 06 đoạn 5 = 244 (`06:166`), VI 02 đoạn 4 = 241, 06 đoạn 5 = 240, 03 đoạn 4 = 240; còn lại ≤ 238. (Số theo bài: 01 EN 230/176/191/237/232 · VI 235/173/156/218/226; 02 EN 158/159/215/236/238 · VI 147/214/216/241/227; 03 EN 177/174/235/210/217 · VI 170/162/224/240/233; 04 EN 176/215/219/214/237 · VI 154/200/224/233/233; 05 EN 216/200/224/207/228 · VI 206/221/209/215/242; 06 EN 191/210/230/190/244 · VI 193/205/214/170/240; 07 EN 196/186/239/238/223 · VI 194/184/238/223/216; 08 EN 141/166/242/223/211 · VI 149/167/233/219/214.)

**Ước lượng clip mới** (chuỗi Spoken so HEAD `import` được; không TTS): **≈ 273 chuỗi EN mới, ≈ 267 chuỗi VI mới** (duy nhất trong chủ đề 923 EN / 925 VI; chưa có trong `content/.audio/index.json`: 275 EN, 276 VI). Theo bài (EN mới/tổng · VI mới/tổng): 01 54/117 · 53/116; 02 45/122 · 45/122; 03 45/116 · 45/117; 04 50/122 · 49/123; 05 25/117 · 21/117; 06 21/133 · 21/133; 07 21/118 · 21/119; 08 12/125 · 12/125; topic 0. (Cận trên cho VI: còn phụ thuộc `tts-vi/variants.json`; chuỗi tăng nếu E, F sửa chữ để vá các cảnh báo trên.)

**Việc còn:** → E: 03:192, 04:161, 04:192 (câu đầu đoạn), 6 câu `age_words_en`, 01:169 (nhãn 7 từ). → F: 06:164 (2 số), 07:337 (alt 11 từ), 08:258 (lời Chơi 97 ký tự), tuỳ chọn 08:223 (dương tính giả). Không lỗi chặn, nên có thể sang TTS khi pm chấp nhận các cảnh báo hoặc sau khi E, F vá.

### designer (08/12)
(designer 08/12) Không chạy `images fetch`, `build`, `tts`. Mã vẽ: `design/illustrations/vong-doi-va-sinh-san/bai6.mjs` (hàm `q2`), `bai7.mjs` (hàm `q1`); SVG ở `design/illustrations/vong-doi-va-sinh-san/svg/`; JPEG ở `content/images/own/vong-doi-va-sinh-san/`. Mọi hình là giấy cắt style E tự vẽ (`own`, `method: drawn`), không stroke, không gradient, không chữ, không số, không mũi tên. Vẽ bằng bộ mảnh có sẵn `kit58.mjs` (hạt đậu `beanShape`, `soilCard`, cá hồi, nước biển).

**Hình mới (5)**
| Khoá | File chọn ảnh | Hình |
| --- | --- | --- |
| `q2.q2_rot` | `hat-ngu-cho-nay-mam.json` | Hạt đậu nâu sẫm, hơi xẹp, nằm trong lớp đất ẩm; không rễ, không mốc, không côn trùng |
| `q2.q2_shrink` | `hat-ngu-cho-nay-mam.json` | Hai hạt đậu trên mặt gỗ nhạt: trái căng tròn, phải nhỏ nhăn |
| `q2.q2_rest` | `hat-ngu-cho-nay-mam.json` | Một hạt đậu khô nằm yên trên mặt đất khô nứt nhẹ; không rễ, không chồi |
| `q1.q1_feed` | `di-xa-de-sinh-san.json` | Cá hồi bạc giữa vài cá nhỏ trong nước biển, một cá nhỏ bơi trước nó; không cắn, không máu |
| `q1.q1_grow` | `di-xa-de-sinh-san.json` | Ba cá hồi nhỏ, vừa, to xếp chéo từ trái dưới lên phải trên |
Ba thẻ q2 bài 06 cùng khung ngang 3:2 với `read_p4`; hai thẻ q1 bài 07 cùng khung vuông với `q1_hatch`. `title` khớp `alt.en` trong bài.

**Khoá gỡ (5, cả mục JSON, SVG và JPEG)**: 06 `q2.q2_evaporate`, `q2.q2_pollinate`, `q2.q2_migrate`; 07 `q1.q1_migrate`, `q1.q1_hibernate`. Grep `same_as` và `lesson:` toàn `content/images` và `content/**/*.md`: không có chỗ nào chéo bài, chéo chủ đề trỏ tới năm khoá ấy (hai khoá cùng tên `q2_evaporate`, `q2_migrate` ở Discoverer `nuoc-doi-dang`, Scientist `da-dang-su-song` là ảnh riêng của bài đó, file riêng). Không còn con trỏ chết.

**Bài 01 (ngoài danh sách F, vì khoá mồ côi):** `vocab.reproduce`, `vocab.pouch`, `vocab.teenager` gỡ (đều là `same_as` trong bài, không ai trỏ tới); thêm `vocab.mammal` `same_as` `learn.read.read_p1` và `vocab.life_cycle` `same_as` `learn.read.read_p5` đúng brief E (không hình mới). Kiểm bằng cách `import` ra thư mục tạm rồi so khoá hình của bài với khoá trong file chọn ảnh: cả 8 bài Scientist #7 **0 khoá mồ côi, 0 khoá thiếu**.

**`images check`** (cả `he-mat-troi` và `vong-doi-va-sinh-san`): lệch khung 0, `image_small` 0; Scientist #7 **0 dòng `image_reused`**. Không đụng chữ trẻ đọc trong `.md`.

**Chưa chắc:** hạt `q2_rot` màu nâu xám tối trên đất ẩm nâu, tương phản vừa (đủ đọc "hạt xỉn màu"); nếu tester thấy khó phân biệt với đất thì đổi hạt sáng hơn một bậc, sửa một dòng màu ở `bai6.mjs`. Các JPEG mới chưa qua `images fetch` (dev chạy khi build).

### designer vòng 2 (08/12)
- (designer 08/12, sau tester) `07` `q1_feed`, `q1_grow`: bỏ vệt mang và vệt sáng mép thân trên cá (thêm tuỳ chọn `gill:false, clean:true` cho `salmon()` trong `kit58.mjs`, chỉ hai hình này dùng); dáng, màu, bố cục, alt giữ; SVG và JPEG ghi lại bằng `--repo`.
(designer 08/12) Không chạy `images fetch`, `build`, `tts`.
- `07` `q1.q1_grow`: `title` -> "Three salmon in a row: small, middle, big" (khớp alt mới), hình giữ (ba cá nhỏ, vừa, to).
- `08` `q3.q3_few_calves`: **vẽ lại 1 hình**, bỏ voi con, còn đúng ba voi lớn đứng gần nhau trên đất xanh lại một chút (`bai8.mjs` hàm `q3`; SVG và JPEG ghi lại bằng `--repo`); `title` -> "A small herd of three adult elephants". Năm thẻ q3 đọc lại, mỗi thẻ một hình khác: `drought` (voi gầy, đất khô nứt, bóng voi vắng), `few_calves` (ba voi lớn), `grow` (hai voi lớn + ba voi non nửa cỡ), `breed` (hai voi cái trẻ, mỗi con một voi con), `back` (đàn đông nhiều lứa tuổi, cỏ xanh tốt); độ xanh của đất tăng dần, khớp chữ thẻ mới. Không đổi ba thẻ kia.
- Đã xong từ vòng 1: `q2_shrink` hạt nhăn nằm hẳn trong khung (đã kéo vào).
- Kiểm: 0 khoá mồ côi, 0 khoá thiếu, 0 con trỏ chết; `images check` Scientist #7: lệch khung 0, `image_small` 0, `image_reused` 0.
- Chưa kiểm: ảnh mèo con `01:read_p1` (Meitei CC0) có phải mèo khô không dây rốn: chưa mở được trang gốc.

### content-editor vòng 2 (08/12, nháp AI)
Chỉ chạm các dòng cảnh báo máy. Không đổi ý, đáp án, lựa chọn, `id:`; không đổi `version` (không câu nào đổi nghĩa). Cách sửa `age_words_en`: tách câu, giữ nguyên chữ; VI tách theo.
- `age_words_en` (6): `02:106` "…to be born, so the baby…" → "…to be born. The baby grew somewhere else first." (13 từ + 5; VI tách tương tự) · `02:580` "…hatches, so most eggs…" → "…hatches. Most eggs we eat never could." · `03:376` "…plant growing, but a beetle…" → "…plant growing. A beetle does not grow from a seed." · `04:435` "…it can be, so it is not old." → "…it can be. So it is not old." · `04:491` "…the horse's, so a sheep…" → "…the horse's. So a sheep is pregnant for less time." · `04:547` "…is true, but size sets the time, so this is not the reason." → "…is true, but that is not the reason. Size sets the time." Mọi câu mới ≤ 13 từ.
- `read_stop_words` `01:169`: nhãn "In a pocket on its mother's belly" (7 từ) → "In a pocket on mother's belly" (6 từ). VI giữ.
- `alt_words_en` `07:337`: "A small, a middle and a big salmon in a row" (11) → "Three salmon in a row: small, middle, big" (8). **→ designer:** sửa `title`/alt tương ứng trong `content/images/scientist/vong-doi-va-sinh-san/di-xa-de-sinh-san.json` (khoá `q1.q1_grow`) cho khớp.
- `play_message_long` `08:258`: messages.done.en 97 → "Yes! The slower the breeding, the slower the recovery." (54 ký tự, ≤ 78); VI "Đúng rồi! Sinh sản càng chậm thì hồi lại càng chậm." (bỏ danh sách năm con vật).
- `rubric_number_density` `06:164`: bỏ câu "That is thirteen times a long human life." / "Quãng ấy gấp mười ba lần một đời người dài." Đoạn 5 còn một số ("thirteen hundred"); không dùng dòng `> K16:`. Ghi chú `[CẦN KIỂM]` K16 ở `06:170` đổi thành ghi chú vòng 2 (không còn ý "gấp mười ba lần"; nguồn ở `06:169` giữ).
- **Ký tự đoạn đọc đổi:** chỉ `06` đoạn 5 (`read_p5`): EN 244 → **203**, VI 240 → **197** (≤ 245). Các đoạn khác không đổi.
- Chưa chắc: ý "hạt chờ rất lâu" mất mốc so sánh đời người; câu 3 của đoạn 5 nay là "It grew!" rồi tới nhà khoa học, mạch vẫn liền. 08:223 (dương tính giả) và 03:192, 04:161, 04:192 (câu đầu đoạn) ngoài phạm vi vòng này, chưa đụng.

### tester chấm rubric trước TTS (08/12)
Kết luận: **PHẢI SỬA TRƯỚC TTS** (2 lỗi nặng, vài câu mỗi chỗ; không bài nào phải dựng lại). Chỉ đọc + `validate --key-points` + `terms`; không sửa `content/`, không TTS/build, không simulator. Không báo lại lỗi máy đã giao cho E, F ở vòng 2. Số dòng là dòng lúc đọc; E, F sửa song song nên có thể lệch vài dòng.
Số máy (cây lúc chấm): `validate --min-app-version 0.4.0 --key-points`: **0 lỗi, 38 cảnh báo**, ghép ý 8 bài ra 3 ô khác nhau, không `key_point_picture`. `terms` K14 máy 01..08 = **2·4·2·3·4·4·3·3**, 0 bài vượt trần. Dòng tự chấm của E ghi K14 = 4 ở bài 01 (mammal, life cycle, offspring, marsupial) còn máy ra 2 vì `mammals`, `offspring` "đã gặp ở bài trước"; cả hai ≤ 4, không phải lỗi.

**Bài 01 `vong-doi-dong-vat-co-vu` (E): K1–K16** (trượt 0 nặng, 6 nhẹ)
| Mã | Kết | Ghi |
| --- | --- | --- |
| K1 | đạt | Câu đầu 5 đoạn: "A kitten is born, then it grows up." / "Before an elephant calf is born…" / "After…" / "Not every mammal baby stays…" / "A grown mammal has young of its own." Không thuật ngữ mới, không định nghĩa |
| K2 | nhẹ | `01:201` đoạn 5 hai ý: vòng quay (trả lời trục) và "A mouse takes months, but an elephant takes years." (ý khác, chỉ để nối bài 04, 08). Hướng: giữ ở đoạn 5 nhưng nối bằng "So", hoặc bỏ câu chuột, voi (đã có ở bài 04) |
| K3 | đạt | life cycle, offspring, mammals đều sau câu tả; marsupials sau "tiny as a peanut… crawls into a pocket" |
| K4 | đạt | túi ngủ êm, hạt lạc, bánh xe; không so sánh dùng chuyện người; "food and air from her body" nói bằng kết quả |
| K5 | đạt | Trục `01:126`; câu hỏi dẫn cuối đoạn một; đoạn 5 trả lời trục ("goes round and round, like a wheel"); nối "Then", "But", "So" nằm trong đoạn |
| K6 | nhẹ | `01:201` "A mouse takes months, but an elephant takes years." hai mệnh đề nối "but" (K6 tính hai câu). Tách hai câu hoặc bỏ (xem K2) |
| K7 | đạt | VI đọc lên tự nhiên; "đời con", "túi ngủ", "bánh xe" |
| K8 | đạt | Ba ý không dạng "X is called Y"; che `mammal` vẫn còn ý |
| K9 | nhẹ | Ý 11·9·12 từ. Ghép máy đạt nhưng **mong manh**: ý 1 điểm theo ô [2,**4**,2,**4**,1] (hoà ô 2 và ô 4, máy lấy ô đầu); ý 2 [0,1,**4**,3,1] hiệu 1. Hướng: bớt từ "inside, mother, born" khỏi câu đầu đoạn 4 hoặc thêm từ riêng của đoạn 2 vào ý 1 ("warm"?) |
| K10 | đạt | q1←3, q2←4, q3←5, q4←1, q5←3, q6←4. Ghi chú nhẹ: `01:495` q5 mở bằng "Baby sea turtles live without a parent" (rùa không có trong đoạn; chỉ là tình huống, chấp nhận); `01:448` q4 hint dùng ngựa/ngựa con (đoạn không nhắc, chấp nhận vì là ví dụ ôn từ) |
| K11 | nhẹ | w2, q2, q4 đều là "tên ↔ đặc điểm" (3 câu; luật tối đa 2 mỗi lượt Khởi động + Quiz; q2 đáp án chép nguyên câu đoạn 4 nên thực chất DOK 1 gắn nhãn 2). `01:517`, `01:527` q5_bigger, q5_shell là lựa chọn lấp chỗ (so với rùa). Hướng: đổi q2 thành tình huống ("A baby is born tiny and finishes growing in a pocket. Which mother…?") hoặc bỏ w2 thành `true_false` |
| K12 | nhẹ | `01:500` q5 "…and who can make it" trỏ thẳng "mẹ làm ra sữa"; `01:569` q6 "what a baby platypus drinks after it hatches" gần như nêu đáp án (sữa → thú). Đổi: q5 "Think about what a hungry baby needs most."; q6 "Think about what makes an animal a mammal." |
| K13 | nhẹ | `01:450` q4 "They are the young of their parents, so they are offspring." (chép định nghĩa đoạn 1, "so" vòng tròn). Hướng: "Foals, kittens and calves all came from parents, so they are their offspring." |
| K14 | đạt | máy 2, tay 4 ≤ 4. `newborn` (từ core bài 04) xuất hiện ở `01:264` feedback thẻ Chơi: E đã ghi, nhẹ, nên đổi "A tiny calf…" |
| K15 | nhẹ | `01:192` đoạn 4: sự kiện mới = kangaroo nhỏ, bò vào túi, platypus đẻ trứng, con non bú sữa (4 > 3). Gộp "Its babies drink milk too" vào câu platypus ("…lays eggs, but its babies drink milk!") hoặc bỏ câu về koala/marsupials thành câu đỡ |
| K16 | đạt | Đoạn đọc không số; `fact` thú mỏ vịt có mốc "smaller than a grape" |

**Bài 08 `loai-de-it` (F, capstone): K1–K16** (trượt **1 nặng**, 7 nhẹ). Capstone đạt vai trò: câu hỏi mở `08:612` trả lời lại Câu hỏi lớn, đủ hai mạch (động vật: trứng hay đẻ con; thực vật: hạt hoặc bản sao) cộng "vì sao có loài chậm"; mẫu 32 từ.
| Mã | Kết | Ghi |
| --- | --- | --- |
| K1 | đạt | Câu đầu: "A mouse has many young each year…" / "An elephant has one calf…" / "Slow breeders take many years to replace losses." / "When a herd shrinks…" / "So why is a slow life cycle risky?". Nhẹ: đoạn 3 mở bằng kết luận trừu tượng ("replace losses" chưa có cảnh quen; có vẻ do luật ghép ý 2) |
| K2 | nhẹ | `08:215` câu đầu đoạn 4 ("…take longest to grow back") lặp lại câu cuối đoạn 3 ("…need over ten years to grow back, or recover"); đoạn 4 còn nhét `generation` rồi `vulnerable` (hai ý phụ). Hướng: mở đoạn 4 bằng cảnh ("Each calf grows up slowly."), đổi ý 3 ghép sang câu đó |
| K3 | đạt | population, recover, generation, vulnerable đều đứng sau phần tả; "grow back" trước "recover" |
| K4 | nhẹ | `08:207` "Mice fill a jar by the bucket; elephants, by the spoon." Cái hũ chưa nói là gì (số lượng đàn); VI "Chuột làm đầy cái hũ bằng cả xô" càng khó nghe. Hướng: "Mice refill their numbers by the bucket; elephants, by the spoon." |
| K5 | đạt | Trục `08:151`; "So why is a slow life cycle risky?" ở đoạn 5 và câu sau trả lời ("Few young and a late start mean losses are replaced slowly"); nối "But", "So", "When". Hai chỗ hỏi dẫn: đoạn 5 và Dừng lại nghĩ |
| K6 | nhẹ | `08:169` "Most never grow up, but enough do." và `08:207` câu hai (dấu `;`, bỏ động từ) là hai mệnh đề; ý 1 `08:30` cũng dấu `;`. Tách thành hai câu |
| K7 | đạt | VI "quần thể", "dễ bị tổn thương", "hồi lại" tự nhiên; trừ câu hũ/xô (K4) |
| K8 | đạt | Ba ý không thuật ngữ; "recover" đã thành "grow back" |
| K9 | nhẹ | Ý 2 (`08:32`) và ý 3 (`08:34`) gần trùng ("replace losses" ≈ "grow back", cả hai "slow breeders"): bé nói lại ra 2 điều, không phải 3. Ý 1 ghép mỏng: 2 từ chung ("young, year"), điểm [2,1,1,0,0] hiệu 1. Hướng: ý 3 nói điều khác (vì sao dễ bị tổn thương: mất nhanh hơn bù thì số lượng giảm) |
| K10 | **TRƯỢT NẶNG** | `08:433` q3 thẻ "For a few years, few calves are born": đoạn 3, 4 **không** nói sau hạn hán ít voi con (E tự ghi trong `>` dưới q3). Đáp án phải suy ra từ điều không có trong chữ bé đọc, mà q3 là câu đặt thứ tự (sai một thẻ là sai cả câu). Hướng (F): hoặc thêm vào đoạn 3 một câu "Fewer elephants means fewer calves." (đoạn 3 còn chỗ: EN 242 ký tự thì cần cắt chỗ khác), hoặc đổi chuỗi q3 sang các bước đoạn đã nói: "A drought kills half the herd" → "Fewer elephants are left" → "Calves grow up" → "Young females have calves of their own" → "The population grows back" (tăng `version` q3). Các câu khác đạt: q1←2, q2←3, q4←1, q5←3 (số trong đề là tình huống), q6←2, 3 |
| K11 | nhẹ | w3 và q2 là hai câu "định nghĩa → tên" (đủ trần 2). `08:546` q5_grey "more eggs means more losses" và `08:556` q5_big "bigger, so it is weaker" là lựa chọn không bé nào nghĩ (lấp chỗ). Hướng: q5_grey → "The grey bird: it lays more eggs, so it is stronger"? Không; dùng ý bé có thể nghĩ thật: "The grey bird: it is smaller, so it is weaker" |
| K12 | nhẹ | `08:103` w3 "Think about how many are left." lặp lời đáp án đúng "When very few are left"; `08:363` q2 "Think about the new word for all the animals of one kind in a place." là chính định nghĩa của đáp án. Đổi: w3 "Think about why a species needs help."; q2 "Think about all the albatrosses on that one island." |
| K13 | nhẹ | `08:342` q1 `explanation_correct` chép nguyên câu đoạn 2 ("An elephant has one calf, then waits four years for the next."); `08:367` q2 `explanation_wrong` chép định nghĩa ("all the animals of one kind in one place"). `08:599` q6 `feedback_true` "Calves take over ten years to have young" là số **mới** không có trong đoạn (K10, nhẹ): đổi "Elephants breed slowly, so numbers need years to grow back." |
| K14 | đạt | máy 3 (tay 4: population, recover, generation, vulnerable) |
| K15 | đạt | Đoạn 3: 3 sự kiện + 2 câu đỡ; đoạn 4: 3 sự kiện |
| K16 | nhẹ | `08:177` đoạn 2: "one calf… four years… one egg" ba số; `08:207` đoạn 3: "many years… half… over ten years". Máy không bắt (số chữ nhỏ), nhưng luật "một số mỗi đoạn": bỏ "four years" ở đoạn 2 (q1 vẫn dùng được số này nếu E thêm vào explanation) và "half" ở đoạn 3 |

**Lỗi bài 02–07 (soát K5, K8, K10, K13; K16 bài 04)**
- **K5 đạt cả sáu:** trục + câu hỏi dẫn trong đoạn + đoạn cuối trả lời; nối So, But, Then, First, Years later. **K8 đạt cả sáu:** không "X is called Y"; ý 03 ý 3 chỉ còn "pupa" là thuật ngữ, che vẫn còn ý.
- **K16 bài 04 đạt:** mỗi đoạn một số tháng/tuần (đoạn 1 "three weeks", 2 "two months", 3 "twenty-two months"); biểu đồ q4 đọc bằng mắt, số trên biểu đồ không tính; câu hỏi "which bar is taller" không đòi tính.
- **K10 (nặng, đáng ngờ) `05:419`, `05:427` q3** (F): lựa chọn đúng "A garlic clove planted in soil", "A sweet potato growing shoots" không có trong đoạn 4 (đoạn chỉ nói dâu tây, khoai tây "eyes", "Pieces of other plants can do it too"); lựa chọn sai "A pea from a pod", "An acorn from an oak tree" chỉ được giải thích ở feedback ("A pea is a seed", "An acorn is the seed of an oak"). Bé phải biết tép tỏi là một mẩu cây từ kiến thức ngoài bài. Hướng: đổi hai đáp án đúng thành thứ đoạn đã nói ("A strawberry stem planted in soil", "A potato with sprouting eyes"), hoặc đưa tép tỏi vào đoạn 4 thay một câu. Tăng `version` q3 nếu đổi lựa chọn. Cùng chỗ: `05:354` q2 hint "…inside the ovary, waiting for pollen" chép định nghĩa của đáp án (K12, nhẹ): "Think about the tiny bits that become seeds."
- **K11 (nhẹ, đúng mẫu lô trước bắt) `07:347` q2:** `instruction` "Pick all the right answers." nhưng chỉ **một** đáp án đúng (`q2_river_sea`), `explanation_wrong` `07:356` lại nói "Only one is right". Đổi `instruction` thành "Pick the answer that is true." (hoặc thêm đáp án đúng thứ hai "Young salmon swim to the sea to find food"). Các `multi_choice` còn lại khớp số đáp án: 02 q2 (2), 03 q4 (3), 05 q3 (2), 06 q4 (3).
- **K11 (nhẹ) lựa chọn lấp chỗ:** `02:540` "They will never need any food"; `03:374` "a seed sprouting" (feedback tự nói "A beetle does not grow from a seed"); `04:559` "Stripes take a long time to grow"; `05:536` "Neither, a disease cannot harm strawberries"; `07:q5_hot` "The wood gets too hot in spring", `07:q2_pond`. Không bé nào nghĩ vậy; thay bằng ý bé có thể nghĩ thật (ví dụ 04 q5: "Zebras are born with stripes already, so they need more time").
- **K12/SK-047 (nhẹ nhưng đáng sửa vì gần lộ đáp án):** `07:439` q4 "Think about what the sea has plenty of." lặp đúng chữ đáp án "The sea has plenty of food…" → "Think about where a young fish can find a lot to eat."; `06:472` q3 "…how much water is inside a dry seed" (đáp án "It has little water") → "Think about what a dry seed is doing while it waits."; `02:q5` "The nest is easy to find, so what can the ducklings do?" gần nêu đáp án → "Think about how the ducklings could escape a fox."; `03:506` q5 "Which kind of life cycle has a pupa in it?" → "Think about what a pupa case is left behind by."
- **K1/K2 (nhẹ) bài 04:** `04:161` đoạn 3 mở thẳng bằng ý chính ("Bigger mammals are usually pregnant for longer.") rồi mới tới nhà to, `04:192` đoạn 4 mở bằng "Some mammal babies… can stand within an hour." Đạt luật chữ nhưng không "quen trước". `04:201` đoạn 5 kết bằng "Charts make patterns like this easy to spot." (ý lạc đề, chỉ để nối q4): dời sang `stop`/lời nhắn Chơi hoặc bỏ.
- **K15 (nhẹ):** `02:185` đoạn 4 bốn sự kiện (sparrow trụi, bố mẹ mang mồi, rời tổ, vịt đi được); `02:194` đoạn 5 bốn ("Both kinds of young grow up…" là ý thứ hai); `03:161` đoạn 3 bốn bước. Có thể chấp nhận nếu E ghi lý do.
- **K9/K8 (nhẹ):** `03:30` ý 2 "A butterfly goes through four stages, and its body is remade in one." 13 từ, hai điều, "in one" mơ hồ → "A butterfly changes in four stages, with a pupa in the middle." Ghép máy mỏng: 03 ý 2 (2 từ, hiệu 1), ý 3 (hiệu 1); 05 ý 2, ý 3 (hiệu 1); **06 ý 2 hoà ô 2 và ô 4 [1,3,1,3,1]** (`06:31`, máy lấy ô đầu; thêm từ riêng của đoạn 2, ví dụ "years", vào ý 2).
- **Khoa học (nhẹ), `05:31` ý 2 và `05:145` đoạn 3:** "Seeds have two parents" nói tuyệt đối; hoa tự thụ phấn có một cây mẹ. Đoạn 3 có "often" nhưng ý chính và `05:q3`/`q4` giải thích bỏ "often". Thêm "usually": "Seeds usually have two parents, so…".
- **K16 (nhẹ) `06:164`:** "thirteen hundred years" thiếu mốc bé hình dung (E vừa bỏ "thirteen times a long human life"). Thêm mốc quen ("long before your grandparents' grandparents were born") hoặc bỏ số: nằm trong chỗ E đang sửa `rubric_number_density`.
- **Khác (nhẹ):** `05:15` tiêu đề "…two ways plants reproduce" dùng `reproduce` chưa dạy (bài 01 đã bỏ từ này; tiêu đề phải khớp `_topic.md`, nên chỉ ghi để pm xét: đổi cả hai nơi thành "make new plants" hay chấp nhận); `01:264` `newborn` (xem trên).
- **So sánh mới đúng khoa học:** túi ngủ (01), đắp chăn khi ấp (02), đất sét (03), nhà to xây lâu (04), photocopy (05), em bé ngủ say (06), mùi nhà mình (07) đều đúng ở điểm được so. Hạt khô "như đứa trẻ ngủ say" đúng (sống nhưng chậm); tránh đọc thành "có thể ngủ rồi chết": q6 ổn.

**Luật nội dung nhạy cảm (cả 8 bài và `_topic.md`): ĐẠT, không lỗi.**
- Grep `pregnan|mang thai|give birth|labour|bú mẹ|sinh nở|dậy thì|puberty|mate|sperm|womb|die|dead|chết` trên 8 bài: mọi "pregnant/mang thai" đều là **động vật** (mèo, bò, voi, hươu cao cổ, ngựa vằn, thỏ, ô-pốt; bài 08 w1 ôn bài 04); không câu nào về người. Người chỉ xuất hiện ở năm chặng vòng đời (01 đoạn 5, q3) và so sánh "like a bigger house", "like your home", "like a child fast asleep", "In a class, not every child catches a cold": không mang thai, bú mẹ, dậy thì, sinh nở. So sánh mẹ voi/mèo ("túi ngủ êm") chỉ là con non trong bụng mẹ, không cơ quan, không cách vào.
- Không tả giao phối hay cách thụ tinh ở động vật: bài 02 chỉ "fertilised eggs" (ý trước, tên sau; "Most eggs we eat are not fertilised"); bài 05 "Pollen joins an ovule" là thực vật (được phép). Bài 05 đoạn 3 "Puppies from one litter look a little different… each seed has two parents" là so sánh chó con cùng lứa, không nhắc bố mẹ chó, không giao phối: chấp nhận.
- Con vật chết: 08 đoạn 3 "A drought kills half of them", q4 "eaten or die", chỉ bằng chữ một câu; brief hình là bóng giấy kem (không xác). **Bài 07 không nhắc cá hồi chết**: grep không có "die/dead/death/chết" trong 07 (đoạn 2 "swim home and lay eggs" là hết). `07` q5 toad, 07 đoạn 4 "full of egg-eaters" không cảnh ăn.
- Không câu nào rủ bé bắt, nuôi động vật, ấp trứng, chạm tổ; thí nghiệm bài 06: "Do not eat the beans. Wash your hands" ✓, không nếm.
- `git diff -- content/scientist/vong-doi-va-sinh-san/_topic.md`: `sensitive: false` (dòng 17) **không đổi**; mục `### An toàn` (dòng 223–233) và dòng 35 (`> Không có nội dung dậy thì…`) **không nằm trong hunk nào** (các hunk: `correction`/`note` misconception, `## Lộ trình` ghi chú bài, dòng Ranh giới 214 và Chấm Mức 255). Có ghi chú SK-143 thêm vào từng bài, không phải mục An toàn.
- Brief hình mới theo "Quy ước hình": ảnh `q2_rot`, `q2_shrink`, `q2_rest` (06), `q1_feed`, `q1_grow` (07) đã mở SVG và xem dựng: giấy cắt, không chữ, không số, không mũi tên, không stroke, khung 3:2 (06) và 1:1 (07) đúng brief; không mặt người, không cảnh săn mồi (`q1_feed` không có cá bị đuổi như brief nói, chỉ cá hồi giữa vài cá nhỏ: ổn, không cắn, không máu). Nhẹ (designer): `q2_shrink` hạt nhăn bị cắt ở mép phải khung (chỉ thấy một nửa) nên "shrink" đọc kém, kéo hạt nhăn vào hẳn khung; `q2_rot` và `q2_rest` đọc được. Brief `01:read_p1` "mèo con mới sinh": Quy ước hình cấm "ảnh mới sinh còn ướt, còn dây rốn" — designer 04/12 đã chọn ảnh Meitei CC0; nhắc kiểm lại ảnh thật là mèo con khô, không dây rốn (chưa mở được ảnh, ghi "chưa kiểm").

**Danh sách phải sửa trước TTS** (E bài 01–04, F bài 05–08)
Nặng:
1. (F) `08:433` K10 q3 thẻ `q3_few_calves`: đoạn đọc không nói; thêm câu ở đoạn 3 hoặc đổi chuỗi thẻ theo chữ đã đọc; tăng `version` q3 nếu đổi nghĩa.
2. (F) `05:419`, `05:427` K10 q3: tép tỏi, khoai lang không có trong đoạn 4; đổi sang dâu tây/khoai tây hoặc đưa vào đoạn.
Nhẹ nhưng nên sửa cùng lượt (rẻ, trước khi sinh clip):
3. (F) `07:347` K11 `multi_choice` một đáp án: đổi `instruction` hoặc thêm đáp án đúng; `07:439`, `06:472` K12 hint lặp đáp án.
4. (F) `08:207` K4/K7 hũ-xô-thìa; `08:32`, `08:34` K9 ý 2 ≈ ý 3; `08:215` K2; `08:177` K16; `08:103`, `08:363` K12; `08:342`, `08:367`, `08:599` K13; `08:546`, `08:556` K11.
5. (F) `06:31` ý 2 hoà ô 2/ô 4; `05:31` thêm "usually"; `05:536` K11.
6. (E) `01:201`, K2/K6 câu chuột-voi; `01:192` K15; `01:500`, `01:569` K12; `01:450` K13; `01:264` `newborn`; ý 1 hoà ô 2/ô 4 (K9).
7. (E) `03:30` ý 2; `04:161`, `04:201` K1/K2; `02:540`, `03:374`, `04:559` K11; `02`, `03` hint q5 K12; K15 `02:185`, `02:194`, `03:161` (hoặc ghi lý do).
8. (designer) `q2_shrink` hạt nhăn bị cắt mép; kiểm ảnh `read_p1` bài 01 không "mới sinh còn ướt".
Sau khi sửa: chạy lại `validate --key-points` (ý 06 ý 2, 01 ý 1 sau khi đổi), `terms`; tester chấm lại chỗ đã sửa của nặng 1, 2 rồi cho phép TTS. Không có `[CẦN KIỂM]` mới ngoài danh sách của E, F; chưa đóng.

### content-editor vòng 3 (08/12, nháp AI)
Sửa cả E và F trong một lượt. Không chạy được `validate`, `terms`, `ids` (phiên không có shell): mọi số từ, ký tự dưới đây là **đếm tay**, dev đếm lại trước TTS. Số dòng là dòng lúc đọc (lệch vài dòng so với bảng tester vì E, F sửa trước). Không đổi `id:`, không khối mới, không khối bỏ.

**Nặng**
- `08` q3 (`version` 1 → **2**): năm thẻ nay đều theo chữ đã đọc: `q3_drought` "A long drought kills many elephants" (giữ) → `q3_few_calves` "For a few years, few calves are born" → **"Only a small herd is left"** → `q3_grow` "The new calves take years to grow up" → **"The calves grow up, slowly"** → `q3_breed` "The young females have calves of their own" → **"The grown calves have calves of their own"** → `q3_back` "Slowly, the population grows back" → "In the end, the population grows back". `explanation_correct`/`_wrong` viết lại (14 và 15 từ). Ghi chú K10 trong bài đổi theo.
- `05` q3 (giữ `version` 1, không đổi lựa chọn, ảnh): thay vì đổi đáp án, đưa **tép tỏi, khoai lang vào đoạn 4**: "Pieces of other plants can do it too." → "A garlic clove or a sweet potato can do it too." (11 từ). Đoạn 4 EN 207 → **217**, VI **220**. K15 đoạn 4 ghi lại (ba ý, tỏi/khoai lang/khoai tây là một ý ba ví dụ). Giữ "potato eyes" vì q6 (hint, `explanation_wrong`) dựa vào đó. Ghi chú misconception `plants_only_from_seeds` trong `_topic.md` không phải sửa (không đổi lựa chọn; `correction` đã nói dâu tây, khoai tây).

**Nên sửa**
- `07:347` q2 "Pick all the right answers." → "Pick the answer that is true." (VI "Chọn đáp án đúng."). `07:439` q4 hint → "Think about where a young fish can find a lot to eat." (12 từ). `06:472` q3 hint → "Think about what a dry seed is doing while it waits." (11 từ).
- Ghép ý hoà: `01` ý 1 bỏ "mammal" ("A baby grows inside its mother until it is born.", 10 từ) và câu đầu đoạn 4 "mammal baby" → "young mammal" (ý 1 chung 4 từ với đoạn 2, 2 từ với đoạn 4). `06` ý 2 "A dry seed is alive but asleep, and it uses little food." (12 từ; chung dry, seed, alive với đoạn 2 = 3, với đoạn 4 chỉ dry, seed = 2). Thêm: `08` ý 1 → "Mice have many young each year, but elephants have few."; ý 3 → "If young grow up slowly, numbers fall and animals are easily hurt." (không còn lặp ý 2, K9) kèm câu đầu đoạn 4 mới; `03` ý 2 → "A butterfly changes in four stages, with a pupa in the middle." (K8 "in one"), ý 3 → "A young dragonfly grows into an adult with no pupa stage."; `05` ý 2 thêm "often" ("Seeds often have two parents, so each plant is a little different.", 12 từ; khoa học, vì tự thụ phấn).
- `rubric_lead_sentence`: `03` đoạn 4 mở bằng "A young dragonfly lives underwater and grows." (câu "no pupa" xuống thứ ba), EN **200**, VI **233**; `04` đoạn 3 "Bigger mammals usually carry their babies for longer." EN **225**, VI **233**; `04` đoạn 4 "Some mammal babies can stand within an hour. Giraffe calves do." EN **211**; `08` đoạn 5 "So why are slow life cycles risky?" (tránh mẫu "is a", ký tự không đổi 212/199). Không dùng dòng `> K1:` nào.

**Đoạn đọc `08` (K2, K4, K6, K16)**: đoạn 1 tách "…never grow up. Still, enough do." EN **145**, VI **152**; đoạn 2 bỏ "four": EN **161**, VI **162** (q1 `explanation_correct` đổi theo, q6 `explanation_correct` bỏ "every four years"); đoạn 3 bỏ ẩn dụ hũ/xô/thìa và "half": "Mice refill their numbers fast. Elephants refill slowly. … A drought kills many of them." EN **243**, VI **234**; đoạn 4 viết lại, mở bằng "A young elephant grows up slowly.": EN **184**, VI **176** (không còn lặp câu cuối đoạn 3; K2); đoạn 5 giữ. Hết đoạn đều ≤ 245.

**Nhẹ (chỉ đổi chữ)**
- `01`: bỏ câu "A mouse takes months, but an elephant takes years." ở đoạn 5 (K2, K6): EN **181**, VI **180**; đoạn 4 gộp "Its babies drink milk too" vào "But a platypus lays eggs, yet its babies drink milk!" (K15): EN **238**, VI **210**; q5 hint "Think about what a hungry baby needs most."; q6 hint "Think about what makes an animal a mammal."; q4 `explanation_correct` "Foals, kittens and calves all came from parents, so they are their offspring." (13 từ); thẻ Chơi `arrange_milk` feedback "newborn" → "A tiny calf…"; **q2 `version` 1 → 2** (K11): lời hỏi thành tình huống "A baby is born tiny and finishes growing in its mother's pocket. Which animal is the mother?", đáp án, lựa chọn, ảnh không đổi.
- `02` q5 hint (K12): "Think about how the ducklings could escape a fox."
- `03` q5 hint: "Think about what leaves a pupa case behind." K15 đoạn 3: ghi lý do (bốn chặng là một ý) thay vì sửa.
- `05` q2 hint: "Think about the tiny bits that become seeds."; **q5 `version` 1 → 2**: lựa chọn `q5_neither` (khoá hình giữ) "Neither, a disease cannot harm strawberries" → "Both the same: both patches are strawberries" (ảnh hai luống xanh tốt vẫn khớp, không cần ảnh mới).
- `08`: w3 hint "Think about why a species needs help."; q2 hint "Think about all the albatrosses on that one island."; q2 `explanation_wrong` "All the albatrosses on one island, together, are a population." (10 từ); q6 `feedback_true` "Elephants breed slowly, so numbers need years to grow back."; **q5 `version` 1 → 2**: `q5_grey` "The grey bird: it is smaller, so it is weaker" (feedback "Size is not the reason. Laying more eggs helps the grey bird recover fast.", 14 từ). Ảnh `q5_grey` (vách chim xám nổi rõ, vắng một nửa) vẫn khớp.

**Ảnh → designer**
- `08` `q3.q3_few_calves`: đổi hình/alt (bỏ voi con, chỉ ba voi lớn gần nhau trên đất xanh lại một chút); alt mới "A small herd of three adult elephants" / VI "Một đàn nhỏ chỉ có ba voi lớn"; sửa `title`/alt trong `content/images/scientist/vong-doi-va-sinh-san/loai-de-it.json`. `q3_grow`, `q3_breed`, `q3_back` chỉ đổi nhãn, ảnh giữ.
- `07` `q1.q1_grow` (khoá chưa đổi, đã báo ở vòng 2): `alt.en` "Three salmon in a row: small, middle, big", sửa `title` trong `di-xa-de-sinh-san.json`.
- Không khoá ảnh mới, không `same_as` mới. Từ vòng 2 còn nợ designer: `q2_shrink` hạt nhăn bị cắt mép (tester), kiểm ảnh `01:read_p1` là mèo con khô, không dây rốn.

**Nợ, giữ (K11 lấp chỗ, cần ảnh mới hoặc đổi ý hình)**: `02:540` "They will never need any food"; `03:374` "a seed sprouting"; `04:559` "Stripes take a long time to grow"; `07` `q5_hot`, `q2_pond`; `08` `q5_big` (nay còn là lựa chọn "to hơn nên yếu hơn" ghép với `q5_grey`, hai nhãn cùng ý kích thước, chấp nhận); `01` `q5_bigger`, `q5_shell`. Ngoài ra: `04:201` câu "Charts make patterns like this easy to spot." (K1/K2, giữ vì q4 biểu đồ nối vào, pm xét); `02:185`, `02:194`, `03:161` K15 bốn sự kiện (03 đã ghi lý do; 02 chưa đụng); `05:15` tiêu đề dùng "reproduce" (pm xét, cần đổi cả `_topic.md`).

**Chưa chắc**
- Ghép `--key-points` các ý mới: `08` ý 3 với đoạn 3 chung "slow(ly)" (hiệu còn 2–3), `03` ý 3 với đoạn 4 mới chỉ 3 từ, `05` ý 2 đoạn 3 vs đoạn 4 chung "plant". Mong dev chạy lại `validate --key-points`, `terms` (K14 `08` ý "refill" không phải thuật ngữ) và đếm ký tự trước TTS.
- `08` đoạn 3 "Elephants refill slowly." (nội động từ; VI "Voi bù lại rất chậm") và đoạn 1 "Still, enough do." EN hơi gọn; nghe lại khi TTS.
- `[CẦN KIỂM]` không thêm. Ý "hạn hán làm chết nhiều voi" thay "nửa" khớp nguồn Am-bô-xê-li hơn.

### dev pha A2 (08/12; swap đầu lượt 13,40 GB used, free 0,94 GB; cuối lượt 13,38 GB used, free 0,95 GB; chưa TTS, chưa build, chưa images fetch)
(dev 08/12; sau vòng 2, 3 của E, F và designer. Kết quả máy: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/post2/`.)

**LỖI CHẶN `validate` (toàn kho `--min-app-version 0.4.0` và `--key-points` chủ đề): 0.** Toàn kho: 0 lỗi · **823 cảnh báo** (838 ở pha A). Chủ đề này: **24 cảnh báo** = `arrange_label_long` 15 + `md_needs_check` 9. **`rubric_*` 0** (không còn `rubric_lead_sentence`, `rubric_number_density`), `age_words_en` 0, `hint_too_long` 0, `hint_names_position` 0, `rubric_key_point_name` 0, `md_ref_unknown` 0, `key_point_picture` 0, `read_stop_words` 0, `alt_words_en` 0, `play_message_long` 0, `read_paragraph_chars` 0.

**`ids`:** không còn `id:` trống (0 id mới lượt này). `git diff -U0 content/ | grep '^[-+]id:'` toàn cây: 7 dòng `-id:` = 3 của chủ đề này (`reproduce` 326c0990, `pouch` 0517de82, `teenager` 4bce62fb) + 4 của SK-144; 4 dòng `+id:` (`mammal`, `life_cycle` ở đây). Khớp danh sách Thảo luận, không dòng lạ.

**Ghép ý chính (`--key-points`) so `QuizWaveOneTests.swift` ~772–779: không dòng nào lệch.** Máy: 01 [2,3,5] · 02 [2,3,5] · 03 [2,3,4] · 04 [2,3,4] · 05 [1,3,4] · 06 [1,2,4] · 07 [1,2,4] · 08 [1,3,4]. Điểm theo ô: **hoà một chỗ: 08 ý 1** ([2,2,1,2,0], ô 1, 2, 4 cùng 2; app lấy ô nhỏ nhất = ô 1, khớp test [1,…]). Hoà cũ của 01 ý 1 và 06 ý 2 **đã hết** (01 ý 1 nay 4 so 2; 06 ý 2 nay 3 so 2). Hơn 1 điểm: 03 ý 2 (2 so 1), 05 ý 2 (2 so 1), 05 ý 3 (3 so 2), 07 ý 1 (3 so 2).

**K14 máy (`terms`, trần 4), từng bài:** 01 **2** (life cycle, marsupials) · 02 **4** (fertilised, incubating, fledgling, brush-turkey) · 03 **2** (pupa, nymph) · 04 **4** (pregnant, **newborn**, gestation, giraffe) · 05 **4** (stamens, stigma, ovary, ovules) · 06 **4** (embryo, seed coat, dormant, germinates) · 07 **3** (spawn, instinct, breeding ground) · 08 **3** (recover, population, vulnerable). So pha A: chỉ bài 04 đổi, 3 → 4, thêm `newborn` (hết ở "từ lạ khác" bài 01 vì E đã bỏ câu có `newborn` ở 01:264, nên 04:33 là nơi đầu tiên, in đậm + vocab: là thuật ngữ thật). Đúng trần, **không bài nào vượt**, không từ nào cần pm quyết. Chỉ nhắc `brush-turkey` (02) và `giraffe` (04) vẫn là nhãn thẻ/ô tên con vật máy tính (đã ghi nhận mức bài).
**`terms` cả ba nhóm so `pre/`:** Explorer không đổi (20 bài vượt trần như trước); Scientist 15 → **12** bài vượt trần; Discoverer 19 → **18**. **Bài ngoài lô đổi: 1 ở Scientist, 1 ở Discoverer** (cùng hai chỗ pha A): `trai-dat-dang-nong-len/07-nang-luong-tu-dong-nuoc` 2 → 3 (+`rapids`, trong trần, đã nhận) · `cay-song-the-nao/08-cay-moi-tu-canh-tu-cu` 3 → 2 (−`runner`, SK-144, đã nhận).

**Ký tự từng đoạn đọc (code point, bỏ `**` và `{key}`): không đoạn nào > 245, không đoạn > 260** (EN lẫn VI). Lớn nhất EN **243** (08 đoạn 3, `08:` dòng `text.en` thứ 3), 239 (07 đoạn 3), 238 (02 đoạn 5, 01 đoạn 4); VI **242** (05 đoạn 5), 241 (02 đoạn 4), 238 (07 đoạn 3). Theo bài (EN | VI): 01 230/176/191/238/181 | 235/173/156/209/182 · 02 158/159/215/236/238 | 147/214/216/241/227 · 03 177/174/235/200/217 | 170/162/224/230/233 · 04 176/215/225/211/237 | 154/200/234/237/233 · 05 216/200/224/217/228 | 206/221/209/219/242 · 06 191/210/230/190/202 | 193/205/214/170/196 · 07 196/186/239/238/223 | 194/184/238/223/216 · 08 144/161/243/184/211 | 149/169/232/174/214.

**`images check` Scientist #7:** lệch khung 0 · `image_small` 0 · `image_reused` 0. 8 bài: 0 con trỏ ảnh chết, 0 khoá mồ côi (`validate` không báo `md_ref_unknown`/lỗi ảnh).

**Ước lượng clip mới** (chuỗi Spoken, so HEAD; không TTS): **≈ 298 EN mới, ≈ 293 VI mới** (duy nhất 924 EN / 926 VI; chưa có trong `content/.audio/index.json`: 299 EN, 301 VI). Theo bài (EN mới/tổng · VI mới/tổng): 01 57/117 · 56/116; 02 46/122 · 46/122; 03 46/116 · 46/117; 04 50/122 · 49/123; 05 27/117 · 24/117; 06 22/133 · 22/133; 07 23/118 · 23/119; 08 27/125 · 27/125; topic 0. (Pha A: 273/267; tăng do vòng 2, 3. VI còn phụ thuộc `tts-vi/variants.json`.)

**Kết luận dev:** không có gì chặn TTS ở SK-143. Việc còn: `md_needs_check` 9 (người duyệt chuyên môn, chưa phát hành) và `arrange_label_long` 15 (cảnh báo cũ, không đổi).

### tester vòng 2 (08/12)
(tester 08/12; chỉ đọc, không sửa `content/`, không TTS/build/simulator. Chạy một lần: `validate ../../content/scientist/vong-doi-va-sinh-san --min-app-version 0.4.0 --key-points` → **exit 0 · 0 lỗi · 24 cảnh báo** = `md_needs_check` 8 + `arrange_label_long` 16 (nhãn thẻ Chơi dài, SK-116, không thuộc rubric); không `age_words_en`, `hint_too_long`, `hint_names_position`, `key_point_picture`, `rubric_lead_sentence`. Ghép ý chính ra [2,3,5] 01 · 02 · 03 · 04 · 05 · 06 · 07 · 08 đều ra ba ô khác nhau.)

**Kết luận: ĐẠT trước TTS.** Hai lỗi nặng vòng 1 đã sửa đúng; không lỗi nặng mới; luật nhạy cảm đạt. Còn lỗi nhẹ (dưới), không chặn TTS.

**Lỗi nặng vòng 1**
- `08` q3 (`version` 2): năm thẻ "A long drought kills many elephants" → "Only a small herd is left" → "The calves grow up, slowly" → "The grown calves have calves of their own" → "In the end, the population grows back". Đối chiếu đoạn đọc: p3 "A drought kills many of them… need over ten years to grow back, or recover" (thẻ 1, 2, 5), p4 "A young elephant grows up slowly. It will have its own calf: a new generation" (thẻ 3, 4). Mọi thẻ suy trực tiếp từ chữ bé đã đọc. **Đạt K10.** Explanation, hint khớp ("how long a calf takes to grow up").
- `05` đoạn 4 (`05:156`): "A garlic clove or a sweet potato can do it too." Tép tỏi, khoai lang nay có trong đoạn; q3 (`05:419`, `05:427`) hai đáp án đúng khớp. **Đạt K10.** K15 đoạn 4 đếm: dâu tây bò thân; một cây mẹ = bản sao; tỏi, khoai lang, khoai tây (ba ví dụ một ý) = 3 sự kiện nếu gộp ví dụ; **nhẹ, nhận** (E, F ghi lý do).

**Chỗ sửa mới có sinh lỗi mới không**
- K5: đoạn cuối 01, 05, 08 vẫn trả lời trục ("goes round and round, like a wheel"; "So how does one plant make new plants?" + câu trả lời; "So why are slow life cycles risky?" + "Few young and a late start mean losses are replaced slowly"). Đạt.
- K8: ý chính 08 ý 1 "Mice have many young each year, but elephants have few.", ý 3 "If young grow up slowly, numbers fall and animals are easily hurt." không thuật ngữ; 03 ý 2, 3 không "X is called Y". Đạt.
- K10/K13: 01 q2 (tình huống túi), 04:492, 05 q5, 08 q6 `feedback_true` "Elephants breed slowly, so numbers need years to grow back." đều có lý do và dựa trên đoạn. Đạt.
- K11: `07:342` (`multi_choice`, một đáp án đúng) nay `instruction` "Pick the answer that is true." và `explanation_wrong` "Only one is right": khớp số đáp án. Đạt. Nhẹ: nên đổi format sang `single_choice` cho engine/UI khỏi hiện kiểu chọn nhiều (dev/content-editor, không chặn).
- Gợi ý lộ đáp án: `07:439` "…where a young fish can find a lot to eat", `06:472` "…what a dry seed is doing while it waits", 01 q5/q6, 03/02 q5 đều là cách nghĩ, không chép đáp án. Đạt.
- Đoạn đọc đổi (đọc lại cả đoạn): 01 p4, p5; 03 p4; 04 p3, p4; 05 p4; 08 p1–p4. Câu ≤ 12 từ, EN tự nhiên, VI xuôi; lead sentence không còn bị bắt; K2, K6, K16 bài 08 đã sửa đúng (đoạn 2 không còn số, đoạn 3 một số "over ten years"). Đạt.

**Luật nhạy cảm (mọi chữ mới vòng 2–3): ĐẠT.** Grep `mate|sperm|womb|puberty|breast|give birth|bú mẹ|dậy thì|giao phối|sinh nở|dây rốn` trên 8 bài: không chỗ nào về người; "pregnant/mang thai" chỉ mèo, bò, voi, hươu, ngựa, chuột. Người chỉ ở `01` p5 (chặng đời, "teenager" một từ, không dậy thì, như vòng 1 đã nhận). Không tả giao phối/thụ tinh ở động vật (05 là thực vật). Con vật chết chỉ một câu chữ ("A drought kills many of them").

**Xem ảnh (đã mở bằng Read)**
- `loai-de-it.q3.q3_few_calves.jpg`: ba voi lớn xếp hàng trên đồng xanh, không voi con, không xác. Khớp alt mới "A small herd of three adult elephants" và `title` trong `loai-de-it.json`. **Đạt.**
- `hat-ngu-cho-nay-mam.q2.q2_shrink.jpg`: hạt to và hạt nhăn nhỏ đều nằm trọn khung (lỗi cắt mép vòng 1 đã hết). `q2_rot` (hạt xám sẫm chôn trong đất ẩm) và `q2_rest` (hạt nằm trên đất khô nứt) đọc được, không chữ, không số. **Đạt.**
- `di-xa-de-sinh-san.q1.q1_feed.jpg` (cá hồi lớn giữa vài cá nhỏ, không cắn, không máu) và `q1_grow.jpg` (ba cá nhỏ, vừa, to xếp chéo): đạt; alt/`title` `q1_grow` đã đổi "Three salmon in a row: small, middle, big". Nhẹ (designer): cá có viền sáng mảnh quanh thân, lệch "không nét viền trên hình khối" của style E; không chặn.
- `vong-doi-dong-vat-co-vu` `read_p1` (mèo con, Meitei, Haoreima, CC0 1.0): **chưa kiểm**. JSON có đủ nguồn và giấy phép, nhưng file ảnh thật chưa có trong `content/images/` (chưa `images fetch`); tên Commons ("newly born baby kitten") vẫn đáng lo. Kiểm ngay khi fetch: mèo khô, không dây rốn.

**Lỗi nhẹ còn (không chặn TTS; sửa cùng lượt hoặc ghi nợ)**
| Chỗ | Mức | Mô tả | Đề xuất, người |
| --- | --- | --- | --- |
| `05:526`, `05:536` | nhẹ (K11/K12) | q5 (`version` 2) có hai lựa chọn gần trùng: "Both patches will suffer just the same" và "Both the same: both patches are strawberries"; feedback `05:534` ("A new disease is a real danger. How the plants were made matters.") là của nhãn cũ "Neither…", không khớp nhãn mới | Đổi nhãn `q5_neither` thành lựa chọn bé có thể nghĩ thật khác (ví dụ "The patch grown from long stems: they are strong, healthy plants") hoặc sửa feedback khớp "cả hai đều dâu tây nhưng cách mọc khác nhau"; F |
| `05:31`, p3 so với q3 `explanation_wrong`, q4 explanation | nhẹ (khoa học) | ý 2 và p3 có "often", nhưng q3 "Seeds have two parents", q4 "Each seed mixes features from two parents" vẫn tuyệt đối | Thêm "usually/often" vào hai giải thích; F |
| `08:29` ý 1 | nhẹ (K9) | ghép ý 1 → ô 1 hoà ba ô [2,2,1,2,0] (máy lấy ô đầu, đúng nhưng mong manh) | Thêm một từ riêng của đoạn 1 vào ý 1 ("frog", "eggs") hoặc đổi câu đầu đoạn 1; F |
| `08:528` hint q5 | nhẹ (K12) | "Think about which bird can replace its losses faster" gần chép đáp án "it replaces losses very slowly" | "Think about how many young each bird has, and when it starts."; F |
| `01:192` p4 | nhẹ (K15) | vẫn bốn ý (chuột túi bé như hạt lạc, bò vào túi, thú có túi, thú mỏ vịt đẻ trứng mà bú sữa) | Ghi lý do (hai câu đầu là một chuỗi) hoặc bỏ "Kangaroos and koalas are marsupials" xuống ví dụ khác; E |
| `04:201` p5 | nhẹ (K1/K2) | "Charts make patterns like this easy to spot." còn; pm đã giữ vì q4 biểu đồ | pm chốt, không sửa cũng được |
| ghi chú trong `08` (dòng 24, 150 "hạn hán làm chết nửa đàn") | nhẹ | ghi chú soạn còn chữ "nửa" trong khi chữ trẻ đọc đã bỏ | Dọn ghi chú; F |
| `05:15` tiêu đề "reproduce", `_topic.md` | nhẹ | từ chưa dạy ở tiêu đề (đã ghi ở vòng 1) | pm chốt |

**Nợ nhẹ còn giữ (đã ghi ở vòng 3, tester nhận):** K11 lựa chọn lấp chỗ cần ảnh mới: `02:540`, `03:374`, `04:559`, `07` `q5_hot`, `q2_pond`, `01` `q5_bigger`, `q5_shell`, `08` `q5_big`; K15 `02:185`, `02:194` (bốn sự kiện, chưa ghi lý do), `03:161` (đã ghi lý do). Việc còn trước TTS: dev đếm lại ký tự đoạn (E, F ghi đếm tay), `terms` K14 chạy lại sau chữ mới.

### ios-dev (08/12)
(ios-dev 08/12; chung SK-144.) Chỉ sửa code test. **Chưa `xcodebuild`, không boot simulator** (dev sắp `tts`/`build`). Không đụng 4 file chờ Duy (`PlayDragParts.swift`, `OneBasketSortStep.swift`, `SortStep.swift`, `BasketFlightTests.swift`), `content/`, `tools/`; chưa commit.

**Grep `apps/ios`** (`Packages/SKKit/Tests`, `ScienceKidsTests`, `ScienceKidsUITests`) theo slug chủ đề và 16 slug bài, id bài và id chủ đề, khoá `reproduction-and-life-cycles-animals`, `new-solar-system`, chữ và khoá đã đổi ("Moon rock", "crater", "nearly full", "gibbous", `explore_moon_rock`, `q2_craters`, `q4_gibbous`, `shooting_star`, `meteor_shower`, `reproduce`, `pouch`, `teenager`, thẻ nhiễu bỏ `q2_evaporate`, `q2_pollinate`, `q2_migrate`, `q1_migrate`, `q1_hibernate`, từ vựng, thẻ Thưởng). **Không test nào ghi cứng chữ hay khoá đã đổi.** Chỗ chạm chủ đề đều đọc gói, hoặc chỉ ghi thứ không đổi:
- `ContentPackTests:117`: 8 bài.
- `SyllabusTests:73`: khoá chủ đề.
- `InfoPlistTests`: bộ thẻ `new_life`.
- `SK116ArrangeLabelsUITests`: `testSK106Lesson6RowStrip` (bài 6 `row`), `testSK106Lesson8AxisStaggered` (bài 8 `axis`); layout giữ.

**`KeyPointPicturesTests`:** `dev pha A2` báo không lệch. Tôi cũng chạy `validate --key-points` (chỉ đọc) trên md sau vòng 3, ra cùng bảng: 0 `key_point_picture`, 8 dòng `vong-doi-va-sinh-san/*` khớp. **Không đổi dòng nào**, chỉ thêm chú thích. Có chú thích chỗ hoà 08 ý 1 ([2,2,1,2,0]). Ý 1 viết "Mice", câu đầu đoạn 1 viết "A mouse" nên hai chữ không khớp gốc. Nếu F sửa theo tester (thêm từ riêng của đoạn 1), dòng [1,3,4] vẫn đúng.

**File test đổi (3):**
- `apps/ios/ScienceKidsUITests/SK106ScientistTopic5UITests.swift`:
  - `testLesson6WithExperimentToReward` và `testLesson8CapstoneAxisToReward` nay chạy với `checkRecap: true`: Tổng kết so với gói, gồm thẻ ý chính, đúng tập từ `word_list` (không còn `reproduce`, `pouch`, `teenager`) và mục tiêu. Ảnh `sk143-l6-*`, `sk143-l8-*`.
  - **Mới** `testLesson1RewrittenToReward`: bài 1 (E), `row`, q3 `order_sequence`, từ mới, chơi trọn tới Thưởng, có kiểm Tổng kết. Ảnh `sk143-l1-*`.
  - **Mới** `testEveryParagraphWithVIFits`: đo **40 đoạn** bật VI (gap ≥ 0). Ảnh `sk143-fit-*`.
- `apps/ios/ScienceKidsUITests/SK117DiscovererPlayUITests.swift`: bài 4 trăng (SK-144), chi tiết ở SK-144.
- `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift`: chỉ đổi chú thích bảng ghép (`he-mat-troi/*`, `vong-doi-va-sinh-san/*`).

Không thêm file mới nên không cần `xcodegen`.

**Fit, đoạn nên xem trước** (đếm trên md, NFC, bỏ `**`/`{key}`): 08 p3 243 / 232 · 02 p4 236 / 241 · 07 p3 239 / 238 · 05 p5 228 / 242 · 02 p5 238 / 227 · 01 p4 238 / 209. Lô SK-138: đoạn dài nhất 245 / 244, gap nhỏ nhất 30,3 pt. Lô này không đoạn nào dài hơn, nên mong mọi đoạn xanh.

**Lệnh cho tester (một lượt chung SK-143 + SK-144, chỉ iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`):**

*Trước khi chạy:*
1. Dev đã `tts` và `build` xong (phẳng `content/.build/pack` + `--split`); `pgrep -fl "content-cli|cli.ts"` rỗng.
2. `sysctl vm.swapusage`: free < 0,5 GB thì hoãn, ghi nợ "chưa chạy simulator".
3. Build một lần, từ `apps/ios`. Bản này nhúng `content/.build/pack-split/bundle`, nên phải build sau khi dev build gói:
```
xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -derivedDataPath build/DerivedData 2>&1 | tee build/sk143-144-build.log
```
   Mong `** TEST BUILD SUCCEEDED **`. Log phải có dòng "Content pack embedded from …/pack-split/bundle". Đỏ biên dịch thì trả về ios-dev.
4. `xcrun simctl boot 3E0435D8-0B03-460B-B11D-6C953E81D0EA`. Có tool simulator thì bấm VOLUME_DOWN 20 lần.

*Lệnh test (từ `apps/ios`):*
```
TEST_RUNNER_SK_MUTE_AUDIO=1 \
TEST_RUNNER_SK116_TOPICS=reproduction-and-life-cycles-animals,new-solar-system \
xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -derivedDataPath build/DerivedData -resultBundlePath build/sk143-144.xcresult \
  -only-testing:LessonPlayerTests/KeyPointPicturesTests \
  -only-testing:LessonPlayerTests/RecapTests \
  -only-testing:LessonPlayerTests/SeededOrderTests \
  -only-testing:LessonPlayerTests/OrderLockTests \
  -only-testing:LessonPlayerTests/PlayPackTests \
  -only-testing:LessonPlayerTests/WordFitLayoutTests \
  -only-testing:LessonPlayerTests/PackVoiceTests \
  -only-testing:LessonPlayerTests/ArrangeFitTests \
  -only-testing:LessonPlayerTests/ArrangePackTests \
  -only-testing:ContentKitTests/ContentPackTests \
  -only-testing:ContentKitTests/LessonCoversTests \
  -only-testing:ContentModelTests/SyllabusTests \
  -only-testing:ScienceKidsTests/BundledContentTests \
  -only-testing:ScienceKidsTests/InfoPlistTests \
  -only-testing:ScienceKidsUITests/SK106ScientistTopic5UITests \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testSolarLesson4CycleToReward \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testSolarLesson8ThreeBasketsToReward \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testEverySolarLessonOpensItsPlay \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testEveryScientistBoard \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testEveryDiscovererBoard \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testSK106Lesson6RowStrip \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testSK106Lesson8AxisStaggered \
  2>&1 | tee build/sk143-144.log
```
Xong thì `xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA`; không dùng `shutdown all`.

*Thời lượng ước:* build 1–5 phút; unit ~4 phút; SK106 5 test ~11 phút (bài 1, 6, 8 mỗi bài ~110 s, 40 đoạn ~290 s); SK117 3 test ~5 phút; SK116 4 test ~8 phút (8 bảng Scientist, 5 bảng Discoverer, 2 bảng mẫu). **Tổng ≈ 30–35 phút.**

*Cách đọc kết quả:*
1. Dòng cuối log phải là `** TEST EXECUTE SUCCEEDED **`. Exit của `tee` không phản ánh kết quả.
2. Chạy:
   ```
   grep -E '^(✔|✘) Suite (KeyPointPictures|Recap|SeededOrder|OrderLock|PlayPack|WordFitLayout|PackVoice|ArrangeFit|ArrangePack|ContentPack|LessonCovers|Syllabus|BundledContent|InfoPlist)Tests ' build/sk143-144.log
   ```
   Phải ra 14 dòng ✔. `BundledContentTests` có kiểm slug `he-mat-troi` (`OnboardingTests.swift:521`).
3. `grep 'DOES NOT FIT' build/sk143-144.log` phải rỗng. `grep -A6 'SK102 fit summary' build/sk143-144.log`: dòng đầu phải ghi "40 paragraphs". Ghi 5 đoạn chặt nhất (bài, đoạn, EN/VI, gap) vào Thảo luận. Đỏ ở đây là lỗi nội dung: content-editor rút đoạn, rồi TTS và build lại.
4. `grep -E 'SK116 sweep|SK116 CUT' build/sk143-144.log`: mong `scientist: 8 boards … 0 problems` và `discoverer: 5 boards … 0 problems` (bài 01, 03, 04, 06, 07; bài 02, 05, 08 là giỏ). Nếu ra 67 hay 48 bảng thì env không tới runner: dừng, báo ios-dev.
5. Test chơi trọn đỏ ở thẻ ý chính hay tập từ Tổng kết: chép nguyên thông báo test, báo ios-dev.
6. `testSolarLesson8ThreeBasketsToReward` kéo thẻ qua code bay thẻ vào giỏ Duy đang sửa dở. Đỏ ở bước giỏ thì xem phần đó trước khi quy cho nội dung.

**Chưa chắc (vì chưa build, chưa chạy):**
- Các test mới và đã đổi chưa biên dịch lần nào. Đã soát tay: chỉ dùng helper có sẵn (`PackPlay.scientistToReward(checkRecap:)`, `PackPlay.expectEveryParagraphFits`, `Pack.Lesson.exploreGroupKeys`, `playToRewardCheckingRecap`). Đỏ biên dịch thì trả về ios-dev.
- Bảng ghép mới chỉ kiểm trên md (CLI), chưa kiểm trên gói. `designerTableOnThePack` sẽ kiểm trên gói.
- Nếu content-editor còn sửa ý chính, câu đầu đoạn hay đoạn đọc trước TTS (tester vòng 2: 08 ý 1, 05 q5, hint 08 q5), cần chạy lại `--key-points` và đếm ký tự. Sửa lựa chọn, hint hay format (07 q2 sang `single_choice`) thì không đụng test.

### content-editor vòng 4 (08/12, nháp AI)
(Chỉ đổi chữ theo "Vòng 4 nhỏ trước TTS" và tester vòng 2; không đổi `id:`; câu EN giải thích/gợi ý/feedback ≤ 15 từ, đếm tay; luật nhạy cảm giữ.) File `content/scientist/vong-doi-va-sinh-san/`:
- `05-hat-hay-canh.md` q5 (đã đổi nghĩa lựa chọn → **`version` 2 → 3**): `q5_neither` nhãn "Both the same: both patches are strawberries" → "Neither patch: strawberries never get sick" (VI "Không luống nào: dâu tây không bao giờ bị bệnh"); feedback → "A new disease can harm any plant. But only copies all share one weakness." (14 từ). `q5_same` giữ nghĩa, chỉ VI thành "Hai luống đều bị bệnh như nhau" để hai nhãn khác rõ. → designer: ảnh `q5_neither` (cả hai luống xanh, quả đỏ) vẫn khớp nghĩa mới ("không luống nào bệnh"), không cần vẽ lại; đổi alt chỉ khi muốn.
- `05` q3 `explanation_wrong` (dòng 412): "Seeds have two parents." → "Seeds often have two parents." (15 từ; VI "Hạt thường có…").
- `05` q4 `explanation_correct`: "Each seed mixes… from two parents, so each seedling differs." → "A seed often mixes features from two parents, so seedlings differ." (12 từ); `explanation_wrong`: "Each seed often gets a different mix from two parents." (13 từ). VI thêm "thường".
- `08-loai-de-it.md` q5 hint (dòng 528): → "Think about how many young each bird has, and when it starts." (12 từ; VI cùng ý).
- `08` ý chính 1 hoà ba ô: **câu đầu đoạn 1** "A mouse has many young each year, starting very early in life." → "Mice have many young each year, starting very early in life." (cùng gốc "mice" với ý 1; ý chính không đổi). Ký tự đoạn 1: EN **144 → 142** (≤ 245, trần 260); VI **150** (không đổi; ≤ 245). Dev chạy lại `--key-points` để xác nhận ý 1 → ô 1 và đếm máy.
- Không sửa: `01:192` (K15 nhẹ), `04:201`, ghi chú `08` dòng 24/150 "nửa", `05:15` (pm/đợt sau).

### dev pha B1 (08/12; TTS; swap đầu lượt 18,2 / 19,5 GB used, free 1,3 GB; cuối lượt 14,4 GB used, free 1,0 GB)
- **Kiểm đầu lượt đạt:** `pgrep xcodebuild` rỗng; `ids` 0 id mới; `validate` toàn kho 0 lỗi (1105 cảnh báo); `--min-app-version 0.4.0 --key-points` exit 0: `key_point_picture`, `age_words_en`, `hint_*`, `rubric_*` đều 0. Ghép ý chính **khớp `QuizWaveOneTests.swift` cả 8 bài** (co-vu [2,3,5] chim [2,3,5] ech [2,3,4] thai [2,3,4] hat-hay-canh [1,3,4] hat-ngu [1,2,4] di-xa [1,2,4] loai-de-it [1,3,4]); bài 08 ý 1 **hết hoà** (điểm theo ô [3,2,1,2,0]).
- **Đếm ký tự đoạn Đọc (NFC, 40 đoạn, từ JSON import): không đoạn nào > 250.** Lớn nhất theo bài (EN hoặc VI): 01 238 · 02 241 · 03 235 · 04 237 · 05 242 · 06 230 · 07 239 · 08 243. Dưới trần 260.
- **Chạy:** `import` → `tts` EN `--no-review` → `tts` VI `--no-review` trên đầu ra EN (`content/.build/tts/scientist/vong-doi-va-sinh-san`, mỗi bài có `audio.en` và `audio.vi`).
- **EN:** 924 clip khác nhau, **298 clip mới**, dùng lại 626; 7 phút 23 s.
- **VI:** 926 clip khác nhau, **295 clip mới**, dùng lại 631; 114 phút 15 s. Tự kiểm 926: đánh dấu lần đầu 110, đổi seed 46, **còn cờ 54 trong cả chủ đề; trong 295 clip mới: 21 còn cờ (21 `asr`, 0 `long_pause`)**. Báo cáo: `content/.audio/report-vong-doi-va-sinh-san-01_02_03_04_05_06_07_08-vi.json` (EN không `-vi`).
- **Đáng nghe nhất (clip mới):** (1) "hươu" nghe "hưu"/"hư" ở mọi seed, lặp khoảng 9 clip bài 04 (hươu cao cổ con, "Hươu con mới được một giờ tuổi…"); (2) "chặng" nghe "chặn", "nhộng" nghe "nhộn" (bài 03: "bốn chặng", "có nhộng", "bọ xít" nghe "bọ xích"); (3) "ong" nghe "ông" (bài 05: "ong mang phấn tới đó", cả đoạn đọc có nhị hoa/đầu nhụy); (4) "Cá sấu có vảy" nghe "vẫy" (bài 01); (5) "chim ruồi" nghe "chim rùi" (bài 02); (6) "Vịt mẹ vẫn dẫn và trông chúng" nghe "giỡn" (bài 02); (7) "Noãn hoàng… còn trong trứng" nghe "chứng"; (8) "cá chình", "nhạn biển" (bài 07). Phần lớn là đoạn dài mà ASR nghe lẫn, chỉ vài chữ lặp ở mọi seed.
- **Chữ ASR nghe sai ở mọi seed → pm quyết đổi đồng nghĩa hay để Duy nghe:** "hươu" (cờ cũ nhưng nay thêm khoảng 9 clip mới; có thể giữ vì tên loài), "chặng"/"nhộng", "ong" (nghe "ông"). Cờ cũ còn lại: "cành giâm", "thụ tinh", "Hươu cao cổ", "Ô-pốt Bắc Mỹ", "Ka-ka-pô" (clip cũ, 33 cờ cũ gồm cả tiêu đề, tên loài). Không tự sửa chữ.
- **Chưa làm:** `build`, `check-pack`, `images fetch`; không commit, không R2. File git theo dõi đổi: `tools/content-cli/tts-vi/variants.json` (chung SK-144).

### dev pha B2 (08–09/12; images, build, check-pack; swap đầu lượt 14,3 / 15,4 GB used, free 1,0 GB; cuối lượt 13,2 / 14,3 GB, free 1,1 GB; chung SK-143, SK-144; `pgrep xcodebuild` rỗng đầu lượt)
- **Kiểm:** `ids` 0 id mới (273 file); `validate` toàn kho **0 lỗi** (1105 cảnh báo, như cuối B1); không `.md` nào mới hơn đầu ra `tts` nên không TTS bù. `images fetch` hai thư mục lô (16 file): 193 ảnh, **0 tải mới**, 6 hình tự vẽ xử lý mới (`q2_rot`, `q2_shrink`, `q2_rest`, `q1_feed`, `q1_grow`, `q3_few_calves`), 0 lỗi; `images fetch` cả kho (237 file, 2638 ảnh): **0 lỗi, 0 báo "đổi nguồn/giấy phép"** (cùng ảnh Commons cùng `title` ở mọi file). `vong-doi-va-sinh-san`: 0 dòng `image_reused`/`image_small`; `he-mat-troi`: 55 dòng `image_reused` (cảnh báo, không chặn, ghi cho designer/content-editor).
- **Build** (`--min-app-version 0.4.0 --require-lang en,vi`, 273 file đầu ra `tts`): phẳng `--out content/.build/pack` **exit 0** (1 phút 09 s); `--split --out content/.build/pack-split` **exit 0** (43 s); `publish --dry-run --out-dir content/.build/r2-dryrun --pack content/.build/pack-split` **exit 0** (54922 file, 480,8 MB, 0 upload, 32 s). `check-pack.sh` phẳng (`CHECK_PACK_IMAGE_COUNT=5649`) **exit 0** (19 phút 24 s); `check-pack.sh content/.build/pack-split/remote` **exit 0** (28 phút 53 s); `check-bundle.sh content/.build/pack-split` **exit 0** (5 phút 48 s; 6561 file, 86 428 KB, bundle = remote, 0 chủ đề tải về lọt vào).
- **`content_version`:** phẳng `09a78b6c9f47` → **`aeb8a949a3d1`**; tách (bundle = remote) `951240b8d1cd` → **`1d69e08a6037`**. `version` chủ đề: `vong-doi-va-sinh-san` `dda4a055f844` → **`275d574c27ba`**; `he-mat-troi` `b4c804ae2ee0` → **`db29c6a5a17d`**. 34 chủ đề, 239 bài (mỗi chủ đề của lô 8 bài). Asset 54915 → **54853** (audio en 24396, vi 24808, image 5649); WebP 5652 → **5649**.
- **Bốn chủ đề đóng sẵn** (`goi-ten-va-nhom-dong-vat`, `be-mat-trai-dat`, `khung-long`, `he-mat-troi-va-trong-luc`): `version` **không đổi** (`e83cbe781a80`, `66d2c8c5b181`, `393f11cbc343`, `9716dcd053fc`). `diff -rq` bundle mới với `pack/` trong `.app` build cũ (lô 4): **chỉ `catalog/v1/manifest.json` khác**, 0 file khác byte.
- **Cho ios-dev/tester:** bundle `content/.build/pack-split/bundle` (`1d69e08a6037`), gói phẳng `content/.build/pack` (`aeb8a949a3d1`). Không đổi cấu trúc gói, key, chữ ký. Không commit, không R2.
- **File git theo dõi đổi do B1–B2:** `tools/content-cli/tts-vi/variants.json` (B1, chung hai ticket). B2 không đổi file theo dõi nào; `content/.build`, `content/.audio`, `content/.images` ngoài git. (Các `.md`, `content/images/**`, `design/illustrations/**`, test iOS đang sửa là của content-editor/designer/ios-dev/tester.)

### tester nghiệm thu (09/12)
- Swap trước boot 1162 MB free, sau boot 1226 MB, sau lượt 700 MB (>= 0,5 GB nên chạy). Một lượt iPhone 16 `3E0435D8`, tắt tiếng `TEST_RUNNER_SK_MUTE_AUDIO=1`, đã `simctl shutdown` đúng máy đó. build-for-testing `** TEST BUILD SUCCEEDED **` (13 s, log có "Content pack embedded from .../pack-split/bundle (6562 files)"); gói mở `content_version aeb8a949a3d1`.
- test-without-building (một lần, 02:11 -> 02:13, UI 1322 s): UI 12/12 pass (SK106ScientistTopic5UITests 5 gồm `testEveryParagraphWithVIFits` 279 s, `testLesson1RewrittenToReward`, bài 6, bài 8; SK117 `testSolarLesson4CycleToReward`, `testSolarLesson8ThreeBasketsToReward`, `testEverySolarLessonOpensItsPlay`; SK116 4 test bảng). Swift Testing: KeyPointPicturesTests, RecapTests, SeededOrderTests, OrderLockTests, PlayPackTests, WordFitLayoutTests, PackVoiceTests, ArrangeFitTests, ArrangePackTests, ContentPackTests, LessonCoversTests, BundledContentTests, InfoPlistTests đều pass (43 test, 0 skip). `OnboardingTests` ngoài danh sách lệnh nên không chạy riêng (`BundledContentTests` đã pass).
- Fit: `DOES NOT FIT` = 0; 40 đoạn bật VI, gap nhỏ nhất 30,3 pt (L4 p5 và L8 p3).
- **Fail (không thuộc SK-143/144):** `SyllabusTests.oakYearOfEachTopic` (dòng 83: chỉ còn bài mẫu có id) và `rocksAndSoilsCarriesTheWrittenLessons` (dòng 169-170: `dropFirst(10)` rỗng id, tổng 132). Assert cũ từ SK-101/SK-068, không còn đúng từ khi các lô Scientist/Discoverer #11+ có `lessonId`; `syllabus.json` và `SyllabusTests.swift` không đổi trong lượt này. Ghi nợ cho ios-dev cập nhật assert (vùng test; tôi không sửa vì ngoài phạm vi vé). Không chặn commit.
- Ảnh `read_p1` bài 01 Vòng đời (mèo con Meitei CC0, `content/.images/39a6b5d7...jpg`) đã xem: mèo con khô, mắt mở, không dây rốn, không còn ướt.
- `git diff -- design/`: `kit58.mjs` chỉ thêm tuỳ chọn `gill`, `clean` mặc định giữ hành vi cũ cho `salmon()`; svg đổi/xoá/thêm chỉ ở bài 06, 07, 08 (`di-xa-de-sinh-san`, `hat-ngu-cho-nay-mam`, `loai-de-it`); không hình bài khác xuất lại.
- `git diff -U0 content | grep '^[-+]id:'`: SK-143 chỉ bài 01 (bỏ `reproduce`, `pouch`, `teenager`; thêm `mammal`, `life_cycle`) khớp ghi ở vé; SK-144 chỉ bài 04 (`crater`, `moon_rock` bỏ; `crescent` mới) và bài 07 (`shooting_star`, `meteor_shower` bỏ; `crater` mới) khớp ghi ở vé. `sensitive: false` không đổi (0 dòng sensitive trong diff); mục An toàn `_topic.md` Vòng đời không có hunk.
- Tiêu chí tick theo bằng chứng: tester vòng 2 (rubric), dev pha A2/B1/B2 (validate, terms, ký tự, tts, build, check-pack/bundle), lượt này (test iOS, ảnh, id, design).

### tester 09/12 (sau nghiệm thu): q1_grow, q1_feed

Mở JPEG bằng Read (`content/images/own/vong-doi-va-sinh-san/di-xa-de-sinh-san.q1.q1_grow.jpg`, `q1_feed`, và `q1_hatch` để so); `grep -c 'stroke|Gradient|<text'` ở ba SVG `design/illustrations/vong-doi-va-sinh-san/svg/di-xa-de-sinh-san.q1.q1_{grow,feed,hatch}.svg` = 0.

**q1_grow: đạt.** Ba cá bạc nhỏ, vừa, to xếp chéo từ dưới trái lên trên phải, cỡ khác rõ (khoảng 1 : 2 : 3,5), khớp title "Three salmon in a row: small, middle, big". Không cá nào bị cắt khung (cá to chạm sát mép phải khoảng 50 px, vẫn trọn). Không viền mang, không vệt sáng mép thân (đã bỏ), không nét viền, gradient, chữ, số, mũi tên. Hình khối phẳng giấy cắt, bóng đổ nhẹ cùng kiểu `q1_feed`.

**q1_feed: đạt.** Cá hồi bạc cùng mẫu với `q1_grow`, vây cá nhỏ xung quanh, nước hai tầng cùng màu; không viền, gradient, chữ.

**Góp ý (không chặn, designer tự quyết):**
- `q1_hatch` khác hai hình kia: nền kem phẳng, cá con màu ô liu và trứng cam, trứng có rìa tối hơn (đọc như viền mỏng); `q1_grow` và `q1_feed` là cảnh nước xanh. Cùng một câu hỏi nên ba lựa chọn nhìn không cùng cảnh; chấp nhận được nếu thấy "cá con chưa ra biển" là lý do có chủ ý.
- Cá to ở `q1_grow` có vây lưng tam giác nhọn, đọc hơi giống cá mập; nếu muốn rõ là cá hồi thì bo vây lưng và đuôi (không bắt buộc).
- Các dấu "^" nhỏ trong nước (vệt sóng) có thể bị đọc là chim hoặc mũi tên ở cỡ nhỏ trên iPhone; kiểm lại ở kích thước thật khi có lượt máy.
