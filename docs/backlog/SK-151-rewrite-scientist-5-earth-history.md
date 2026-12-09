# SK-151 · Lô 7 Scientist: viết lại #5 *Lịch sử Trái Đất và sự sống* theo rubric K1–K16 (SK-125 giai đoạn 2)

Trạng thái: done (09/12, commit `3c5f095`; pm nghiệm thu) · Ngày: 2026-12-09 · Phụ trách: content-editor (E: bài 01–04 + phần chung `_topic.md`; F: bài 05–07) → designer (ảnh mới nếu cần) → dev (pipeline) → ios-dev (test) · Tester: tester
Nguồn: `docs/learning-philosophy.md` mục 6 (rubric K1–K16 bản 1.1, phân loại 4 bậc, luật ghép câu đầu đoạn cuối 6.2); `content/TEMPLATE.md` (SK-126); `syllabus-progression.md` mục 7, 8 (SK-127); `docs/audit/sk-125-mau-truoc-sau.md` bài 1 (giọng mẫu Scientist, Duy gật 07/12); SK-147 mục "Luật soạn" và Quyết định đã ghi (lô 6, bài học nặng nhất); SK-143 (lô 5, luật nội dung nhạy cảm); `content/scientist/lich-su-trai-dat-va-su-song/_topic.md` (Ranh giới, An toàn, Quy ước hình, Thẻ thưởng, Lệch Oak); SK-108 (soạn gốc chủ đề); SK-150 (máy đếm K14 bản mới).

## Mục tiêu
Bé Scientist (lớp 4–5) tự đọc 7 bài *Lịch sử Trái Đất và sự sống* là hiểu: mỗi bài có câu hỏi trục, mở bằng thứ quen, ý trước tên sau; ý khó thấy (thời gian rất dài, Trái Đất non nóng chảy, sự sống đầu tiên tí hon trong biển, lớp đá dưới cũ hơn lớp trên, nhiều lần tuyệt chủng lớn với nguyên nhân khác nhau, băng hà và mực nước biển, người cổ qua bằng chứng, sinh vật đổi dần qua rất nhiều thế hệ) có so sánh đời thường đúng khoa học; quiz hỏi điều vừa giải thích, giải thích nói vì sao và đúng dữ kiện.

## Phạm vi
- 7 bài `content/scientist/lich-su-trai-dat-va-su-song/01-trai-dat-ra-doi`, `02-su-song-dau-tien`, `03-doc-lich-su-trong-lop-da`, `04-nhung-lan-tuyet-chung-lon`, `05-thoi-ky-bang-ha`, `06-con-nguoi-xuat-hien`, `07-sinh-vat-thay-doi-qua-thoi-gian` và `_topic.md` (misconception `correction`, `## Lộ trình` nếu đổi Chơi hay câu 5, Ranh giới › Trong chủ đề nếu đổi từ dạy, Chấm Mức nếu đổi tải từ).
- Chấm K1–K16 từng bài, xếp bậc (giữ / sửa tại chỗ / viết lại chữ / dựng lại), sửa theo bậc. Bài 07 là capstone: đoạn cuối và Câu hỏi mở trả lời lại Câu hỏi lớn; cầu sang *Di truyền và thích nghi* (không dạy chọn lọc tự nhiên, ADN).
- Thí nghiệm bài 03 (lọ nhiều lớp) và bài 05 (băng trên đất tan): giữ, chỉ đổi chữ theo rubric.
- Ảnh: **chữ đổi, ảnh giữ**. Ảnh mới chỉ khi lựa chọn Quiz bị thay (K10, K11), bỏ/thêm thẻ Chơi hay `order_sequence`, hay đoạn đổi hẳn chủ thể. Brief trong bài + liệt kê ở Thảo luận (→ designer). Chỉ CC0/PD/CC BY (không BY-SA) hoặc giấy cắt style E; không AI; đúng "Quy ước hình" của `_topic.md` (không bản đồ, không sơ đồ tiến hoá, không người phục dựng có mặt, không xác con vật). Ảnh, thẻ từ của thuật ngữ bị bỏ thì gỡ (designer grep `same_as` chéo bài, chéo chủ đề trước khi gỡ).
- Pipeline chung với SK-152 (một lần build): dev `ids`, `validate`, `validate --key-points`, `terms`, ký tự đoạn, `tts` EN rồi VI (VI trên **đầu ra của `tts` EN**), `build` (phẳng + `--split`), `publish --dry-run`, `check-pack` (phẳng + remote), `check-bundle`; ios-dev sửa test phụ thuộc chữ bài và test fit; tester kiểm, một lượt iPhone 16 chung, commit.

## Ngoài phạm vi
- Chủ đề khác (Discoverer *Khủng long*, *Đá và đất*, *Bảo vệ thiên nhiên*, *Nước đổi dạng*; Scientist *Trái Đất chuyển động*, *Đa dạng sự sống*, *Di truyền và thích nghi*). Bài chủ đề khác dùng thuật ngữ bị bỏ: ghi Thảo luận.
- Đổi thứ tự, tên, số bài; đổi `format`/DOK (trừ khi dựng lại cần, ghi lý do); đổi luật app; đổi cờ `sensitive`. Publish R2, production.

## Luật nội dung nhạy cảm (bắt buộc; tester đọc cả 7 bài theo mục này)
- **Tuyệt chủng (bài 04, và mọi chỗ khác nhắc):** nói ở mức loài ("died out", "disappeared" · "chết hết", "biến mất"); không cảnh chết chóc, xác, con vật nằm, săn, cắn, đánh nhau; không chữ "kill", "killed", "giết", "chết thảm", "doom", "destroy" cho sinh vật; xương chỉ là hoá thạch trong đá hay bảo tàng. So sánh mới không được gợi cảnh đau đớn.
- **Không nói ngày nay** (thuộc *Trái Đất đang nóng lên*): không tuyệt chủng ngày nay, biến đổi khí hậu ngày nay, loài nguy cấp; bài 04, 05 chỉ kể quá khứ.
- **Bài 06 người cổ:** theo bằng chứng (hộp sọ, răng, dấu chân, công cụ đá), giọng trung tính, `sensitive: false` giữ; không đụng niềm tin tôn giáo, không "ai giỏi hơn / thông minh hơn / tiến bộ hơn" giữa các nhóm người cổ hay người nay; không "người từ khỉ mà ra" (ý sai phổ biến: nếu nhắc thì sửa bằng "họ hàng chung xa"); không hình người phục dựng có mặt.
- **Bài 07:** không "thang" từ cá lên người, không "cao hơn / thấp hơn"; sinh vật đổi dần qua rất nhiều thế hệ, không ai "muốn" đổi (không nhân hoá mục đích: "giraffes wanted longer necks" chỉ được ở lời Na sai nếu có).
- **Số năm (K16 + `_topic.md`):** mọi số năm có dòng `> [CẦN KIỂM]`; VI viết số bằng chữ; mỗi đoạn ≤ 1 con số, số lớn có mốc bé hình dung được (so sánh thời gian sâu: mỗi so sánh mới một dòng `[CẦN KIỂM]`, đúng tỉ lệ khi có tỉ lệ); không hai số lớn ở hai đoạn liền nhau; số "không ngờ" đưa vào `fact` kèm mốc.

## Luật soạn (bắt buộc; đủ chi tiết ở SK-147 mục "Luật soạn", SK-143)
- **Giữ `id:`** của bài, khối, câu, lựa chọn còn dùng; khối mới `id:` trống (dev chạy `ids`). **`version`** (SK-047): câu đổi đáp án, đổi lựa chọn hay hỏi điều khác → tăng; chỉ đổi chữ cùng nghĩa → **giữ**. Mỗi khối **chỉ HEAD + 1** trong cả lô, dù sửa nhiều vòng.
- **Thứ tự học (K14):** Scientist học 1, 2, 3, 4, 7, 8, 5, 6, 9; chủ đề này thứ **7**, nên "đã học" gồm Scientist #1, #2, #3, #4, #7, #8 (đã viết lại hết; kiểm bằng `terms`) rồi bài trước trong chủ đề. **Không tính Explorer, Discoverer** (bé có thể vào thẳng Scientist): `extinct`, `asteroid`, `mammoth`, `dinosaur`?, `glacier`, `species`, `skull`… là từ **mới** ở đây nếu không thuộc Starters/Movers và chưa dạy ở Scientist trước, **dù dùng không in đậm** (bài học lô 6: `amphibian`, `reptile`). Từ SK-150 máy đếm cả chữ không in đậm; content-editor vẫn tự đếm tay trước khi giao.
- **Bài dễ vượt trần (đọc trước khi soạn):** bài 05 (ice age, ice sheet, sea level, land bridge, tusk), bài 06 (early human, braincase, brow ridge, stone tool, hand axe), bài 07 (ancestor, descendant, generation, evolve, hoof), bài 01 (billion, clump, impact, iron), bài 02 (single-celled, stromatolite, many-celled, ancient), bài 03 (bury, trilobite, ammonite, fossil record), bài 04 (mass extinction, eruption, survivor, spread). Cách giảm trước khi xin pm nhận: từ không cần cho ý chính nói bằng lời thường, không in đậm, không khối từ vựng (brow ridge → "gờ xương trên mắt" bằng lời; clump, bury, spread, survivor là động/danh từ thường nếu không làm tên khái niệm); hạ từ core về mức dưới 3 (TEMPLATE). Tên sinh vật cụ thể có ảnh, không core, Quiz không hỏi như khái niệm (trilobite, ammonite, glyptodon…) pm nhận ở mức bài nếu cần, sau dev pha A.
- **Thuật ngữ trong chủ đề dựa vào nhau** (Ranh giới › Trong chủ đề). Bỏ hay dời một từ thì ghi Thảo luận (E ↔ F) và báo dev chạy lại `terms` cả chủ đề. Chủ đề học sau (#6 *Di truyền*, #9) có thể dựa vào từ ở đây (`ancestor`, `generation`, `evolve`): dev chạy `terms` cả nhóm Scientist so HEAD.
- **Trần (Scientist):** K14 ≤ 4; từ core 3–5; câu EN soạn ≤ 12 từ (13–15 từ có dòng `>` lý do); đoạn đọc 3–5 đoạn, cả bài 150–250 từ; **mỗi đoạn EN ≤ 260, VI ≤ 260 ký tự, soạn ≤ 245, và ≤ 235 khi bản VI ≥ 235** (bài học lô 6: đoạn 245 EN vẫn tràn khi VI nhiều chữ dài); K15 mỗi đoạn ≤ 3 câu sự kiện mới, ≥ 1 câu đỡ; K16 như mục trên.
- **Giải thích, gợi ý, `feedback`:** mỗi câu EN ≤ 15 từ (`age_words_en`), gợi ý trong trần `hint_too_long`, không gọi vật theo vị trí hình (`hint_names_position`). **Đếm từ** trước khi giao.
- **Câu hỏi trục:** `> Câu hỏi trục: <EN> · <VI>` ngay dưới `## Đọc`; bản VI cũng là câu hỏi; **đoạn cuối trả lời câu đó**; ≥ 1 câu hỏi dẫn trong đoạn đọc (không tính `stop.question`) hoặc mạch kể (chủ đề này hợp mạch kể theo thời gian).
- **Ghép ý chính:** câu đầu mỗi đoạn chứa ≥ 2 từ nội dung của ý chính ghép với đoạn đó; soạn ý chính sau câu đầu đoạn; `validate --key-points` 0 `key_point_picture`; tránh hoà điểm giữa hai đoạn. Bảng hiện tại ở `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift` ~811–820 (7 dòng); đổi ô ghép thì ghi → ios-dev.
- **`text.vi:` không có `**`** (lỗi `md_bad_value`). In đậm chỉ ở EN.
- **Miễn cảnh báo máy (SK-135):** dòng `>` mở bằng `K<số>:` là lệnh miễn, chỉ khi đúng muốn miễn, trong cùng khối đoạn; ghi chú soát viết `> Soát K…`. Ưu tiên sửa chữ.
- **Bài học lô 1–6 (tester bắt dù tự chấm 0/16; lô 6 Scientist 11 lỗi nặng):**
  - K3: mọi từ in đậm đứng **sau** câu tả ý; soát từng từ in đậm, cả câu đầu đoạn.
  - K8: ý chính ≤ 1 thuật ngữ mới, đứng sau phần tả; không "X is called Y"/"gọi là", không "X is/are <thuật ngữ>" làm phần chính; tên nhóm/sinh vật dùng không in đậm cũng là thuật ngữ.
  - K10: Quiz, Khởi động, thẻ Chơi, **lựa chọn đúng và cả con vật/vật trong lựa chọn sai, `feedback`, gợi ý** chỉ dùng điều đoạn đọc **của bài này** đã nói (Khởi động: bài được trỏ). Thêm dòng `> dựa trên đoạn <n>` từng câu và tự kiểm chữ đó có trong đoạn n.
  - Feedback, giải thích **đúng dữ kiện** của câu và của hình (lô 6: "Nothing here is bigger" khi có thẻ bò).
  - K5: đoạn cuối trả lời câu hỏi trục (đọc riêng đoạn cuối rồi đọc trục).
  - K13: có "vì/nên" hoặc so sánh, không chép câu chính; câu nhiều đáp án nói đủ. K11: ≤ 2 câu "định nghĩa → tên" mỗi lượt; lựa chọn sai không lấp chỗ; không "only/always" lộ đáp án; "chọn tất cả" khớp số đáp án. K4: gợi ý không lộ đáp án.
  - Tên riêng nước ngoài trong chữ VI phiên âm có gạch nối; chữ VI ASR hay nghe sai thì đổi đồng nghĩa sớm.
- **So sánh mới:** mỗi so sánh một dòng `> [CẦN KIỂM]`. **Tự chấm:** `> K1–K16 (SK-151, 09/12): bậc <…>; trước trượt <n>/16 → sau <n>/16; K14 = <n> (<các từ>); …` dưới `## Ý chính`; dòng `> Soát K3, K5, K8, K10, K13` từng bài trước khi giao.
- Giữ G1–G5 (bài tự nhiên; ví dụ chung thế giới, Việt Nam chỉ đứng cạnh), thứ tự Oak và mục "Lệch Oak" của `_topic.md`, mục An toàn, song ngữ cùng ý, luật hình, SK-044, SK-047.

## Tiêu chí nghiệm thu
- [x] 7/7 bài có dòng tự chấm K1–K16 dưới `## Ý chính` và `> Câu hỏi trục:`; **tester chấm lại đủ K1–K16 cả 7 bài trước TTS** (bài học lô 6), soi riêng K3, K8, K10 (đáp án, lựa chọn, feedback có trong đoạn đọc) và feedback đúng dữ kiện; không trượt tiêu chí nặng (K1, K3, K4, K5, K8, K10, K14). (pm 09/12: tester vòng 1 bắt 16 nặng, vòng 2 bắt 1 nặng mới 2 chỗ; vòng 4 sửa; tester nghiệm thu xác nhận 0 nặng.)
- [x] **Luật nội dung nhạy cảm:** tester đọc cả 7 bài và khối misconception theo mục trên; grep chữ cấm ("kill", "giết", "climate change", "biến đổi khí hậu", "endangered", "nguy cấp", "from monkeys", "từ khỉ") chỉ còn ở dòng `>`/ghi chú hoặc lời Na sai có lý do.
- [x] `content-cli terms content/scientist/lich-su-trai-dat-va-su-song` (bản sau SK-150): không bài nào K14 máy > 4, hoặc phần vượt là từ pm nhận có lý do; bảng trước (HEAD) → sau ở Thảo luận; `terms` cả nhóm Scientist: không bài ngoài lô tăng K14 (hoặc pm nhận).
- [x] `validate` toàn kho 0 lỗi; `validate --key-points` 0 `key_point_picture` ở chủ đề; `rubric_*` trước → sau ở Thảo luận; `rubric_axis_question` = 0; `age_words_en`, `hint_too_long`, `hint_names_position` mới = 0 **trước TTS**; mọi lệnh miễn `> K<số>:` có lý do, pm nhận.
- [x] **Ký tự đoạn đếm lại sau mỗi vòng sửa chữ, trước TTS:** mọi đoạn EN ≤ 260, VI ≤ 260; bảng đoạn > 235 ở Thảo luận.
- [x] Không `id:` cũ bị đổi/xoá ngoài khối bỏ có lý do (`git diff -U0 | grep '^[-+]id:'`); `version` đúng quy ước (HEAD + 1). (dev A2, A3: `id:` bỏ khớp danh sách có lý do; không khối nào > HEAD + 1; `06` Chơi `arrange`, `05` w2 = 2.)
- [x] Ảnh mới (nếu có) đúng giấy phép, có credit, không AI, đúng Quy ước hình; `images check` không lệch khung mới; mỗi ảnh hiện một lần trong lượt; không khoá mồ côi, không con trỏ chết. (designer vòng 2, 3 + dev A2: lệch khung 0, `image_small` 0, `image_reused` 0; hình mới là giấy cắt tự vẽ; nợ nhẹ: mục thừa `vocab.ancient` trong `su-song-dau-tien.json`.)
- [x] `tts` EN + VI (VI trên đầu ra EN, chạy tách phiên), `build` (phẳng + `--split`), `publish --dry-run`, `check-pack` (phẳng + remote), `check-bundle` exit 0; số clip mới EN/VI ở Thảo luận; clip VI mới có cờ ASR vào `docs/cho-duy.md` mục 8. (dev A3: EN 329 / VI 322, 35 cờ `asr`; VI 125 phút tách phiên; gói phẳng `9214f26ca30d`, tách `8016008f0063`; sáu bước exit 0.)
- [x] Test iOS phụ thuộc chữ bài xanh: `KeyPointPicturesTests` (dòng `lich-su-trai-dat-va-su-song/*`: bài lệch 1-2-3 có dòng, bài giữ 1-2-3 không dòng), `SK108ScientistTopic7UITests`, `ContentPackTests` (~121), `InfoPlistTests` (bộ thẻ `earth_history`), test khác grep được (slug, khoá chủ đề, khoá lựa chọn đổi); iPhone 16 (tắt tiếng SK-113) chơi trọn **một bài** của lô; **đo fit mọi đoạn bật VI** của 7 bài (35 đoạn; thẻ không tràn hàng nút). Swap < 0,5 GB lúc tới lượt thì ghi nợ "chưa chạy simulator" vào ticket và `cho-duy.md`, commit phần nội dung khi tester đạt phần không cần simulator.
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận, pm cộng vào `docs/cho-duy.md` mục 9.
- [x] Commit một lần bằng `git commit -- <đường dẫn>`, message có `SK-151`, dòng cuối `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` (đổi từ Fable 5.2 theo phiên chính 09/12). (`3c5f095`, 133 file.)

## Phụ thuộc
- SK-150 (máy đếm) trước pha A của dev; dev đo "số trước" trên bản chép HEAD bằng bản máy mới. SK-152 song song (một lần build, một lượt simulator chung).
- TTS tuần tự (không hai `tts` cùng lúc); không chạy `build`/`tts` khi ios-dev build/test, và không trong khoảng phiên chính build bản máy thật đầu lượt.
- Test ghi chữ/khoá chủ đề (grep 09/12; ios-dev grep lại): `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift` ~811–820; `apps/ios/ScienceKidsUITests/SK108ScientistTopic7UITests.swift`; `apps/ios/Packages/SKKit/Tests/ContentKitTests/ContentPackTests.swift:121`; `apps/ios/ScienceKidsTests/InfoPlistTests.swift` (bộ `earth_history`).
- **Không sửa, không commit** 4 file đường bay thẻ đang chờ Duy: `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/PlayDragParts.swift`, `OneBasketSortStep.swift`, `SortStep.swift`, `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/BasketFlightTests.swift`.

## Quyết định đã ghi
- (pm 09/12) Hai content-editor như SK-147: E bài 01–04 + phần chung `_topic.md` (Câu hỏi lớn nếu cần, Ranh giới, Chấm Mức, misconception bài 01–04); F bài 05–07 (misconception, Lộ trình bài 05–07; đọc lại file ngay trước khi sửa, chỉ sửa khối bài mình; đổi phần chung thì ghi Thảo luận).
- (pm 09/12) **Tester chấm lại đủ K1–K16 cả 7 bài trước TTS** (không chỉ 2 bài). Lý do: lô 6 Scientist tự chấm 0 trượt vẫn có 11 lỗi nặng; Scientist #5 nhiều số năm, nhiều thuật ngữ, có bài người cổ nên rủi ro cao hơn.
- (pm 09/12, chép SK-143/SK-147) Từ đời thường không gọi tên khái niệm mà máy đếm vì là nhãn ô/thẻ: không tính K14, dev thêm vào `non-concept-words-en.txt` sau khi pm nhận từng từ. Tên sinh vật cụ thể có ảnh, không core, Quiz không hỏi như khái niệm: nhận ở mức bài, không đưa vào danh sách chung. pm quyết từng từ ngay sau dev pha A.
- (pm 09/12) `age_words_en`/`hint_too_long`/`hint_names_position` mới là lỗi do lô sinh ra: sửa hết trước TTS, không miễn.

- (pm 09/12, sau E, F) **Nhận bậc** E, F tự xếp (01–04 viết lại chữ; 05 sửa tại chỗ + viết lại chữ Đọc; 06, 07 viết lại chữ). Tester chấm lại quyết.
- (pm 09/12) **K14, quyết trước pha A (máy xác nhận sau):**
  - từ thường, không tính: `clump`, `shell`, `mat`, `burrowing`, `bugs`, `chipped pebble` (nhãn tả); `dinosaur(s)` là từ đời thường bé biết (đồ chơi, phim), không gọi tên khái niệm: không tính, máy đếm thì dev thêm `dinosaur` vào `non-concept-words-en.txt` (một dòng, đi cùng commit SK-151);
  - tên sinh vật cụ thể có ảnh, không core, Quiz không hỏi như khái niệm: nhận ở mức bài: `mammoth` (05), `woolly rhino`, `giant deer` (05 đoạn bốn; K15 đoạn đó vẫn ≤ 3 sự kiện mới), `sponge` (02), `trilobite` nếu không core;
  - tính: `skull` (06, khối từ vựng core), `iron` (01), `billion` theo dòng tự chấm E (trong trần).
- (pm 09/12) **Từ vựng ≥ 4 khối (schema; lô 6 `08:646` là lỗi chặn):** bài 02 thêm khối `cell` (đã dạy Scientist #8 bài 05; `same_as` ảnh có sẵn), bài 03 thêm khối `fossil` (đã dạy Scientist #3; `same_as` `vocab.fossil`); `id:` trống, `new_words` `version` HEAD + 1 (02, 03 đã tăng thì giữ). Không thêm thuật ngữ mới.
- (pm 09/12) **Nhận bỏ `ammonite`** ở bài 03 (thẻ từ, ảnh thẻ từ): K14. Dev grep `ammonite`/`cúc đá` cả chủ đề sau pha A (bài 04, 07, `_topic.md` Quy ước hình "Dáng thống nhất", Thẻ thưởng `nautilus`): chữ bé đọc còn thì vòng 2 sửa; designer grep `same_as` trước khi gỡ ảnh.
- (pm 09/12) **Nhận bài 04 q5 đổi "Which animal" → "Which one"** với lựa chọn sai `q5_plant`, khi lựa chọn cây là ý sai bé nghĩ thật hoặc ý của bài đặt sai chỗ (K11); tester soát.
- (pm 09/12) **Nhận 06 q5** ba lựa chọn sai là đá vỡ tự nhiên (nứt vì băng giá, cuội sông, đá rơi): đó là ý sai bé nghĩ thật ("đá vỡ nào cũng là công cụ"), không phải lựa chọn lấp chỗ. Điều kiện K10: đoạn bốn phải nói **dấu hiệu** phân biệt đá người cổ đẽo (nhiều vết đập, cạnh sắc làm có chủ ý) bằng lời bé đọc; không nói thì vòng 2 thêm (≤ 235 ký tự, K15).
- (pm 09/12) Nhận 05 w2 "Ice floating at sea" thay `iceberg`; 07 w3 dùng `species`, `genus`, `relative` (ôn *Đa dạng sự sống* bài 08, học trước) khi chữ câu khớp điều bài 08 **nay** dạy (K10, tester soát).
- (pm 09/12) **Ảnh mới:** 17 hình theo danh sách E, F (01 `q2_crash`, `q4_iron`, `q4_moon`; 02 `q2_mats`, `q2_cells`, `q2_sponges`, `q4_trees`, `q5_sponges`; 03 `q2_dinosaurs`, `q2_mammals`, `q2_fossils`, `q4_older`; 04 `q5_plant`; 05 `q3_grassland`; 06 `q2_dinosaur`, `q1_middle`; 07 `q3_layers`). Designer **ưu tiên dùng lại** hình có sẵn trong chủ đề hay Scientist trước (`same_as`) khi đúng nội dung và cùng kiểu hình với các lựa chọn cùng câu; vẽ giấy cắt style E khi không có. Hai designer chia bài 01–02 / 03–07.

- (pm 09/12, sau dev pha A) **Thứ tự học thật của Scientist = trường `order`** (`vong-doi` 5, `da-dang` 6, chủ đề này 7, `di-truyen` 8, `nong-len` 9). Máy đang áp danh sách mã "1, 2, 3, 4, 7, 8, 5, 6, 9" lên `order`, nên coi *Vòng đời*, *Đa dạng sự sống* học **sau** chủ đề này: lỗi máy từ SK-128, sửa ở [SK-153](SK-153-terms-scientist-learning-order.md) (dev → tester, commit riêng) trước pha A2. Theo thứ tự đúng, `bacteria`, `genus`, `scientific name`, `relatives`, `sponge` (dạy ở *Đa dạng sự sống*) là đã học: 07 w3 ôn bài 08 *Đa dạng sự sống* hợp lệ.
- (pm 09/12, sau dev pha A) **Từ vựng ≥ 4 khối (lỗi chặn 02, 03, 05, 06, 07):** 02 `cell`, 03 `fossil` (như trên; designer đã ghi `same_as`); 05, 06, 07 thêm một khối là **từ đã học ở Scientist trước** (theo thứ tự đúng, gồm *Vòng đời*, *Đa dạng sự sống*) hoặc **từ thường**, ảnh `same_as` hình có sẵn trong bài, K14 không tăng. Gợi ý: 05 `climate` (Scientist #4 bài 1), 06 `bone` (từ thường) hoặc từ đã học hợp bài, 07 `species` (*Đa dạng sự sống* bài 08; bài 07 nói loài đổi dần). Pha A2 kiểm K14 không tăng.
- (pm 09/12, sau dev pha A) **K14 nhận thêm:** `layered mounds` (02, nhãn thẻ Chơi tả gò đá) nhận mức bài như nhãn tả; `herds`, `traps` (05) từ thường; `steaming volcanoes` (01, nhãn tả) nhận mức bài; `disaster` (04) từ thường. K14 cuối đo lại sau SK-153.
- (pm 09/12, sau dev pha A) **Ngoài lô `trai-dat-dang-nong-len/03` 3 → 5** (`sea ice`, `glaciers`; vì bài 05 bỏ `ice sheet`/`glacier`): không kéo lại vào bài 05 (K14 bài 05 vừa trần). Ghi nợ cho lô Scientist #9 (thứ tự học 9, lô viết lại sau): dạy hoặc nói bằng lời thường ở đó. Đo lại sau SK-153.
- (pm 09/12) **Vòng 2 (lỗi máy + quyết pm; một content-editor cả E và F; song song tester chấm rubric):** khối từ vựng như trên; `age_words_en` 06:639; `alt_words_en` 03:644 (designer đã rút `q4_older`, kiểm lại); `open_response_point_words` 07:635; `key_point_picture` 04:28 (ý 3 hoà ô 2/ô 5: sửa câu đầu đoạn 5 hoặc ý 3, hơn ≥ 2 điểm); hoà điểm 02 ý 2 (ô 4/ô 5), 07 ý 1 (ô 1/ô 5) và gap 1 ở 03 ý 1, ý 2, 05 ý 1: làm chắc ≥ 2; `rubric_lead_sentence` 04:185, 04:205, 06:177, 06:185, 07:207, 07:215, 07:224; `rubric_sentence_length` 06:215, 06:225; VI đoạn 02:188 (259) và 03:241 (257) → ≤ 240; 06 q5 điều kiện K10 (đoạn bốn nói dấu hiệu đá đẽo); "Dừng lại nghĩ" bài 07 khớp đoạn một mới; alt `q4_hand_axe` bài 06 bớt lặp "shaped"; brief 04:299 (`arrange_new`) và `_topic.md:208` "Dáng thống nhất" bỏ cúc đá. Sau vòng: đếm lại ký tự mọi đoạn đổi, đếm từ câu mới.

- (pm 09/12, sau SK-153) K14 lô 7 theo thứ tự học đúng: 2·4·2·3·3·4·2 (05 `--unbold group` 4 vì `traps`, từ thường); không bài vượt trần. `trai-dat-dang-nong-len/03` đo lại ở pha A2.
- (pm 09/12, sau tester rubric vòng 1: 01–04 4 nặng + ~24 nhẹ; 05–07 12 nặng + 20 nhẹ; luật nhạy cảm đạt) **Vòng 3 trước TTS** (hai content-editor: S1 bài 01–04 + phần chung, S2 bài 05–07; chỉ đổi chữ, ảnh giữ trừ khi ghi rõ):
  - nặng 01–04: K4 `01` đoạn 3 va chạm sinh nhiệt → thêm so sánh đời thường (xoa hai bàn tay thấy ấm; `[CẦN KIỂM]`); K10 `01` q5 feedback `q5_star` "do not match the young Sun" → chỉ điều đoạn 4 nói; K10 `02` q4 ô-xi (đoạn 4 nói cây cũng làm ô-xi nên "Grass and trees" thành đúng) → hỏi "ô-xi đầu tiên, rất lâu trước khi có cây" và đoạn 4 phải nói rõ thứ tự (sinh vật tí hon trước, cây sau), bỏ gợi ý "Think of plants"; giữ ảnh `q4_trees` nếu vẫn là lựa chọn sai đúng nghĩa; K4 `04` đoạn 3 biển mất ô-xi → câu đỡ "cá cần ô-xi trong nước, như ta cần không khí" (`[CẦN KIỂM]`), cắt chỗ khác cho đoạn ≤ 235 EN / ≤ 240 VI;
  - nặng 05–07: `05` "ice sheet" còn ở gợi ý Câu hỏi mở và alt (05:768, 05:171, 05:483) → lời thường ("lớp băng dày phủ đất"); `05` q2 feedback `q2_drift` "Nothing moved the land." trái *Trái Đất chuyển động* → nói đúng điều đoạn đọc (đất liền nối nhau khi mực nước biển hạ); `05` Chơi lời nhắn/nhãn ("A colder Earth comes before any snow…", "Snow never melts") → khớp điều đoạn 1–2 nói; `05` w1 "furry mammals", "related to elephants" → chỉ điều bài Discoverer được trỏ nói; `05` feedback "too wide to swim", "One year is far too short…" → chỉ dữ kiện của đoạn; `06` w1 "Dinosaur fossils lie in much older rock layers…" và w2 "ribs", "No bone wraps around it" → chỉ điều bài được trỏ nói (bỏ `ribs`); `07` w3 bỏ "ancestors" (chưa dạy; bài 08 *Đa dạng* không có); `07` q4 feedback `q4_colours` mâu thuẫn đoạn 4 và hình → sửa đúng dữ kiện; `07` ý 3 (K8: che `ancestors` thì hết nghĩa) → tả trước, tên sau hoặc không thuật ngữ; `07` đoạn 4 "small differences add up" (K4) → so sánh đời thường đúng (ví dụ nhiều bước nhỏ đi rất xa; `[CẦN KIỂM]`), không nhân hoá, không chọn lọc tự nhiên;
  - nhận "biên" của tester là **nhẹ**: `06` q4 lựa chọn sai "dinosaur egg", "fern leaf" là hoá thạch thời khác, ý của chủ đề đặt sai chỗ (K11 đạt), bé loại được bằng điều đoạn đọc nói về bằng chứng người cổ; giữ;
  - nhạy cảm (góp ý tester, sửa hết): `07:50` "to keep warm" → bỏ ý mục đích; alt `07:554` "stretching" → bỏ gợi ý kéo dài cổ; `06:310` "great skill… came late" → trung tính; `06:185` so các loại người cổ với "chó và mèo cùng làng" → so sánh không đặt người cạnh con vật (ví dụ anh chị em họ trong một đại gia đình; `[CẦN KIỂM]`);
  - nhẹ, chỉ đổi chữ, sửa hết theo bảng tester: K12 gợi ý lộ đáp án (`04` q2, `03` q5, `02` q6), K13 giải thích chép đoạn/nhãn → có vì/nên, K15 đoạn bốn câu sự kiện (`04` p3, p4, p5; `02` p3) → ≤ 3, K11 lựa chọn vô lý (`04` `q4_plants`, `03` `q4_sound`: đổi nhãn nếu ảnh vẫn đúng, không thì nợ), K9 `03` ý 3 nói vừa đúng đoạn đọc, `04` q1 "One old animal dies" bớt cảnh chết; và các mục nhẹ của 05–07 trong bảng tester;
  - sau vòng: đếm lại ký tự mọi đoạn đổi (EN ≤ 235 khi VI ≥ 235; VI ≤ 240), đếm từ câu mới; không làm yếu ghép ý chính (câu đầu đoạn đổi thì giữ ≥ 2 từ chung); `version` HEAD + 1; dev pha A2; tester vòng 2 chấm lại mọi lỗi nặng.
- (pm 09/12) Ảnh cho khối từ vựng mới vòng 2: designer thêm mục chọn ảnh `vocab.climate` (05), `vocab.fossil` (06), `vocab.species` (07) theo `same_as` content-editor ghi; kiểm `vocab.cell` (02), `vocab.fossil` (03).

- (pm 09/12, sau vòng 3 S1, S2 + designer vòng 2) **Nhận:** `03` `q4_sound` giữ (hình khủng long há miệng buộc nhãn; K11 nhẹ, nợ); K2 đoạn 5 của 05 và 07 (đoạn cuối gom lại để trả lời trục, nhẹ); K5 nối đoạn 05 như thiết kế; 07 so sánh "giọt nước làm đầy cốc" (`[CẦN KIỂM]`), 06 "anh chị em họ trong một đại gia đình"; ví dụ `species` 07 đổi hổ và sư tử cho khớp ảnh. `read_p1` bài 01 (Mặt Trời non trong đĩa bụi) giữ: hình không sai, chỉ thêm chi tiết.
- (pm 09/12) **Designer vòng 3:** `read_p4` bài 04 bỏ nửa hình băng (đoạn 4 không còn nói băng) cho khớp chữ, giữ kiểu giấy cắt; `07` `q5_one_animal` nếu dáng vươn cổ/chân thì vẽ lại dáng đứng thường (không gợi ý Lamarck); `06` `vocab.fossil` lệch khung ×1,67: cắt khung 4:3 mới từ cùng nguồn (cùng giấy phép) hoặc `same_as` hình hoá thạch 4:3 có sẵn mà vẫn khớp ví dụ — không để lệch khung mới.
- (pm 09/12) Instruction "Pick the right answer or answers" (02 q4, 07 q4): dev/ios-dev grep test còn gắn "Pick all the right answers" cho hai câu này.
- (pm 09/12) Pha A2 (dev) + tester vòng 2 chạy song song (A2 chỉ `ids` và đo, không đổi chữ). Lỗi máy A2 và lỗi tester vòng 2 gom vào **vòng 4 nhỏ** trước TTS.
- (pm 09/12, sau tester rubric vòng 2 — 16 nặng vòng 1 đã sửa, 1 nặng mới 2 chỗ — và dev pha A2 — 0 lỗi, K14 2·4·2·3·3·4·2) **Vòng 4 nhỏ trước TTS** (một content-editor cho cả lô 7 và nợ SK-147; chỉ đổi chữ):
  - nặng (K10 dữ kiện, nhạy cảm): `06` q6 `feedback_true` "Those people lived at the same time as us." và `07` w2 `feedback_false` "…yet those people lived at our time." → "…lived long ago, alongside our kind." (không ngụ ý ngày nay còn nhóm người khác);
  - máy: `03` đoạn 4 VI 242 → ≤ 240; `version` `06` Chơi `arrange` 1 → 2 (đổi thẻ `arrange_hand_axe` → `arrange_shaped_stone`), `05` w2 1 → 2 (đổi điều hỏi);
  - nhẹ: `02` q4 bỏ "long before any tree grew" (tự loại `q4_trees`; hỏi "ô-xi đầu tiên của Trái Đất", đoạn 4 đã nói tí hon trước, cây sau); `04` "Fish need oxygen, just like us" → nói "trong nước … như ta cần không khí"; `04` "plant in a dark box stops growing" → nói đúng (cây để trong tối yếu dần vì không làm được thức ăn; `[CẦN KIỂM]`); `04` hai câu nối "and" (K6) tách; `07` đoạn 4 thêm dòng `>` chỗ so sánh giọt nước khác thật; `07` q2, `06` q5 gợi ý bớt lộ (K12); `06` q3 "so older things lie deeper" → lý do theo đúng vế trước (K13); `05` mẫu Câu hỏi mở bỏ "joined many islands" (ngoài đoạn); `06` "simplest" (đoạn và thẻ `arrange_pebble`) → "oldest"/trung tính; tuỳ chọn `03` ý 3 gap 1 → 2.
  - Sau vòng: dev pha A3 (validate, `--key-points`, `terms`, ký tự, grep hai chuỗi nặng) rồi TTS. Tester kiểm chỗ nặng này ở lượt nghiệm thu.
- (pm 09/12, sau vòng 4 + 4b) **Nhận:** `04` "Fish need oxygen in water." bỏ "just like us" (giữ VI ≤ 240; ý đỡ vẫn đủ); `07` so sánh giọt nước giữ chữ, có dòng `>` ghi chỗ khác thật; `03` ý 3 gap 1 để nợ nhẹ (đổi ý chính tốn hơn lợi); `04` đoạn 5 câu đầu "Some kinds lived on and spread out." (bỏ "after each extinction" để EN ≤ 235; đoạn vẫn nói rõ sau các lần tuyệt chủng). Dev pha A3 xác nhận hết hoà ghép `04` ý 3 rồi mới TTS.
- (pm 09/12, sau dev A3 + TTS + build) **Nhận:** `images fetch` dev chạy thêm để build (chỉ tải về 4 ảnh Commons đã chọn, không gửi dữ liệu nào đi; đúng đường ảnh của mọi lô trước; phạm vi `lich-su-trai-dat-va-su-song`, `nuoc-doi-dang`, `di-truyen-va-thich-nghi` vì `title` hình `w2_toes` đổi). Mục thừa `vocab.ancient` trong `su-song-dau-tien.json`: nợ nhẹ (không chặn, không build lại cho nó). Cờ ASR VI 35 (Scientist #5) + 9 (Discoverer #9) → `cho-duy.md` mục 8. `variants.json` đi commit chốt lượt (như lô 6).
- (pm 09/12, theo phiên chính) Lượt simulator chung của lô chạy thêm `BasketFlightTests`, `SK071OneBasketUITests`, `SK089DeviceGapsUITests` (bản animation đã commit `ac525b2`, Duy thử máy thật: mượt); đỏ thì ghi ticket sửa, không đổi hành vi animation. Mọi file lô 7 phải nằm trong commit trước khi đóng lượt. Dòng cuối commit từ giờ: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Câu hỏi còn mở

## Thảo luận


### dev số trước (HEAD e23590c)
(dev 09/12) Đo trên bản chép `git archive HEAD content tools/content-cli/data` ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk150-152/head/` (không đụng `content/` đang sửa; không chạy `ids`, `tts`, `build`), bằng `content-cli` **sau SK-150** (thuật ngữ dùng không in đậm, phạm vi mặc định `--unbold topic` = cùng chủ đề; gộp gốc khác hậu tố; `tail` là từ thường; chưa commit, chờ tester), `--content-root` vào bản chép. Lệnh chạy lại sau khi sửa, từ `tools/content-cli`: `node src/cli.ts validate ../../content/scientist/lich-su-trai-dat-va-su-song --min-app-version 0.4.0 --key-points` và `node src/cli.ts terms ../../content/scientist/lich-su-trai-dat-va-su-song`; cả nhóm: `node src/cli.ts terms ../../content/scientist`. Bản lưu `terms` cả ba nhóm (bản máy mới, HEAD e23590c, phạm vi `topic`; thêm `.../u-group/`, `.../u-all/` cho `--unbold group|all`) để pha A so "bài ngoài lô đổi K14": `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk150-152/terms-head-new/terms-{explorer,discoverer,scientist}.json|txt`. Bảng đổi K14 của SK-150 (40 bài toàn kho) ở Thảo luận SK-150 mục `### dev 09/12`; **bài của chủ đề này đổi so với máy SK-149: không có (cả bảy bài 01–07 giữ K14 như máy SK-149)**.

#### Scientist #5 `lich-su-trai-dat-va-su-song` (7 bài, không có bài lưu kho)
`validate --min-app-version 0.4.0 --key-points`: 8 file markdown (1 topic, 7 bài) · nhóm scientist · 0 lỗi · 53 cảnh báo; theo mã: `rubric_axis_question` 7 · `rubric_key_point_name` 0 · `rubric_lead_sentence` 16 · `rubric_number_density` 4 · `rubric_sentence_length` 8 · `rubric_term_ceiling` 4 · `read_paragraph_chars` 5 · `age_words_en` 0 · `hint_too_long` 0 · `hint_names_position` 0 · `key_point_picture` 0 (tổng `rubric_*` = **39**). Mã khác ≠ 0: `md_needs_check` 8 · `experiment_material_count` 1. Chỗ miễn bằng dòng `>`: 0.
Theo bài (mọi mã ≠ md_needs_check): 01 axis_question 1, lead_sentence 4 · 02 axis_question 1, lead_sentence 2, read_paragraph_chars 1, number_density 1, term_ceiling 1 · 03 axis_question 1, lead_sentence 1 · 04 axis_question 1, lead_sentence 2, number_density 2, read_paragraph_chars 2 · 05 axis_question 1, sentence_length 5, lead_sentence 2, term_ceiling 1, experiment_material_count 1 · 06 axis_question 1, sentence_length 1, read_paragraph_chars 2, lead_sentence 2, term_ceiling 1, number_density 1 · 07 axis_question 1, sentence_length 2, lead_sentence 3, term_ceiling 1
K14 máy (`terms`, bản máy SK-150, trần 4; "(không in đậm)" = nguồn plain):
- bài 01: 2: impact, steaming volcanoes
- bài 02: 6 (!): single-celled, stromatolites, many-celled, ancient, sponges, layered mounds
- bài 03: 4: trilobites, ammonites, fossil record, mammal bones | cụm bị bỏ: dinosaur bones
- bài 04: 4: mass extinction, survivors, eruptions, disaster
- bài 05: 5 (!): ice age, ice sheets, sea level, land bridges, tusks
- bài 06: 6 (!): early humans, stone tools, braincase, brow ridge, hand axes, chipped pebble | cụm bị bỏ: bone needle, clay pot
- bài 07: 5 (!): generations, ancestor, hoof, evolves, descendants
Bài vượt trần K14: **02**, **05**, **06**, **07**.
**Ký tự từng đoạn đọc** (code point, bỏ `**` và `{key}`; năm đoạn `read_passage` mỗi bài; liệt kê đoạn > 245; nhắc: ngưỡng validate EN 270, VI 265):
| Bài | EN (các đoạn) | VI (các đoạn) | > 245 EN | > 245 VI | > 260 (EN/VI) |
| --- | --- | --- | --- | --- | --- |
| 01 | 190/237/218/193/225 | 198/245/198/201/229 | - | - | 0/0 |
| 02 | 193/246/250/257/266 | 198/253/275/260/265 | `:148` 246, `:179` 250, `:188` 257, `:197` 266 | `:149` 253, `:180` 275, `:189` 260, `:198` 265 | **1/2** |
| 03 | 211/216/236/247/237 | 209/212/250/231/251 | `:222` 247 | `:215` 250, `:232` 251 | 0/0 |
| 04 | 213/212/263/204/263 | 229/239/275/240/279 | `:179` 263, `:197` 263 | `:180` 275, `:198` 279 | **2/2** |
| 05 | 229/260/243/206/239 | 231/241/237/207/250 | `:191` 260 | `:220` 250 | 0/0 |
| 06 | 252/225/251/277/218 | 273/233/248/256/228 | `:163` 252, `:179` 251, `:209` 277 | `:164` 273, `:180` 248, `:210` 256 | **1/1** |
| 07 | 220/253/206/266/267 | 228/262/209/245/241 | `:191` 253, `:207` 266, `:216` 267 | `:192` 262 | **2/1** |
Tổng: EN > 245: 14 đoạn; VI > 245: 13 đoạn; > 260: EN 6, VI 6.
<details><summary>--key-points (ghép ý chính với ô Học, bản HEAD; Scientist ô là đoạn)</summary>

```
Ghép ý chính với ô Học (KeyPointPictures.match, validate --key-points):
content/scientist/lich-su-trai-dat-va-su-song/01-trai-dat-ra-doi.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 2 "đoạn 2" · 9 từ chung (earth, form, dust, rock, clump, together, around, young, sun) · điểm theo ô [1, 9, 2, 1, 1]
  ý 2 → ô 3 "đoạn 3" · 8 từ chung (young, earth, hot, melt, heavy, iron, sank, centr) · điểm theo ô [1, 2, 8, 1, 1]
  ý 3 → ô 5 "đoạn 5" · 8 từ chung (earth, cool, rain, fell, long, tim, fill, ocean) · điểm theo ô [1, 1, 1, 1, 8]
content/scientist/lich-su-trai-dat-va-su-song/02-su-song-dau-tien.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 2 "đoạn 2" · 7 từ chung (first, liv, thing, sea, tiny, singl, cell) · điểm theo ô [0, 7, 2, 2, 0]
  ý 2 → ô 4 "đoạn 4" · 9 từ chung (tiny, sea, lif, slowly, fill, air, oxygen, using, sunlight) · điểm theo ô [0, 2, 3, 9, 1]
  ý 3 → ô 5 "đoạn 5" · 6 từ chung (billion, year, lif, becam, bigger, vari) · điểm theo ô [0, 0, 1, 1, 6]
content/scientist/lich-su-trai-dat-va-su-song/03-doc-lich-su-trong-lop-da.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 2 "đoạn 2" · 5 từ chung (layer, rock, lower, usually, older) · điểm theo ô [2, 5, 1, 1, 1]
  ý 2 → ô 3 "đoạn 3" · 5 từ chung (fossil, layer, show, liv, tim) · điểm theo ô [1, 1, 5, 1, 1]
  ý 3 → ô 5 "đoạn 5" · 6 từ chung (sam, order, fossil, appear, rock, world) · điểm theo ô [1, 1, 1, 0, 6]
content/scientist/lich-su-trai-dat-va-su-song/04-nhung-lan-tuyet-chung-lon.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 2 "đoạn 2" · 7 từ chung (mas, extinction, kind, liv, thing, die, quickly) · điểm theo ô [0, 7, 1, 0, 2]
  ý 2 → ô 3 "đoạn 3" · 8 từ chung (great, extinction, different, caus, volcano, ice, spac, rock) · điểm theo ô [2, 1, 8, 0, 1]
  ý 3 → ô 5 "đoạn 5" · 8 từ chung (after, extinction, survivor, spread, new, kind, slowly, appear) · điểm theo ô [0, 2, 1, 0, 8]
content/scientist/lich-su-trai-dat-va-su-song/05-thoi-ky-bang-ha.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 1 "đoạn 1" · 8 từ chung (ice, age, thick, sheet, cover, larg, part, land) · điểm theo ô [8, 1, 1, 0, 2]
  ý 2 → ô 3 "đoạn 3" · 9 từ chung (woolly, mammoth, thick, fur, small, ear, fat, keep, warm) · điểm theo ô [1, 0, 9, 2, 0]
  ý 3 → ô 5 "đoạn 5" · 8 từ chung (ice, age, com, earth, climat, chang, long, tim) · điểm theo ô [2, 2, 0, 0, 8]
content/scientist/lich-su-trai-dat-va-su-song/06-con-nguoi-xuat-hien.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 1 "đoạn 1" · 6 từ chung (human, appear, lat, earth, long, history) · điểm theo ô [6, 0, 1, 1, 0]
  ý 2 → ô 3 "đoạn 3" · 7 từ chung (fossil, skull, show, several, kind, early, human) · điểm theo ô [1, 1, 7, 3, 0]
  ý 3 → ô 4 "đoạn 4" · 8 từ chung (ston, tool, show, early, human, skill, chang, tim) · điểm theo ô [1, 0, 3, 8, 0]
content/scientist/lich-su-trai-dat-va-su-song/07-sinh-vat-thay-doi-qua-thoi-gian.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 1 "đoạn 1" · 7 từ chung (fossil, show, liv, thing, chang, million, year) · điểm theo ô [7, 0, 0, 3, 2]
  ý 2 → ô 4 "đoạn 4" · 5 từ chung (liv, thing, chang, slowly, generation) · điểm theo ô [3, 0, 0, 5, 2]
  ý 3 → ô 5 "đoạn 5" · 6 từ chung (liv, thing, today, ancestor, long, ago) · điểm theo ô [2, 0, 1, 2, 6]
```
</details>

### content-editor F (bài 05–07, 09/12, nháp AI)
Đã sửa `05-thoi-ky-bang-ha.md`, `06-con-nguoi-xuat-hien.md`, `07-sinh-vat-thay-doi-qua-thoi-gian.md` và các khối của F trong `_topic.md` (3 misconception, Lộ trình 05–07). Không có Bash: mọi số dưới đây là đếm tay (±3 ký tự), dev/tester đo lại bằng máy.

**Bảng bài** (K1–K16 tự chấm; "trước" theo máy dev ở trên và đọc tay; K14 tay gồm cả từ không in đậm)
| Bài | Bậc | Trượt trước → sau | K14 tay (từ) |
| --- | --- | --- | --- |
| 05 | sửa tại chỗ + viết lại chữ phần Đọc | ~7 → 0 (K3 `glacier/iceberg` ở Khởi động, K5, K8 ý 2, K10 q2/q4/q5/q6, K14 = 5, K15 đoạn bốn, K16) | 4: ice age, sea level, land bridge, mammoth (đã học Discoverer; không in đậm). Bỏ `ice sheet`, `tusk`, `glacier`, `iceberg` |
| 06 | viết lại chữ | ~9 → 0 (K1 đoạn một, K5, K8, K10 q1/q2/q5/q6, K14 = 6, K16 `million/thousand`) | 4: early human, stone tool, skull (không in đậm), chipped pebble (nhãn thẻ). Bỏ `braincase`, `brow ridge`, `hand axe`, `species`, `Neanderthal` |
| 07 | viết lại chữ (capstone) | ~8 → 0 (K1, K3, K5, K8, K10, K14 = 7, K15, K16) | 3: ancestor, generation, evolve. Bỏ `descendant`, `hoof`, `species`, `Neanderthal` |

**Câu hỏi trục** (dưới `## Đọc` mỗi bài)
- 05: How did an ice age change the land, the sea and the animals?
- 06: How do we know that early humans lived long ago, and how did they change?
- 07: How do fossils show that living things change over time?
Đoạn cuối mỗi bài trả lời lại; bài 07 nối lại Câu hỏi lớn của chủ đề và hỏi cầu sang *Di truyền và thích nghi* ("Why is each young animal a little different?"), không dạy chọn lọc tự nhiên, ADN.

**Ghép ý chính (đếm tay, dev chạy `--key-points` kiểm lại)**: 05 ý 1↔đoạn 1, ý 2↔đoạn 3, ý 3↔đoạn 5; 06 ý 1↔đoạn 1, ý 2↔đoạn 3, ý 3↔đoạn 4; 07 ý 1↔đoạn 1, ý 2↔đoạn 4, ý 3↔đoạn 5. Ý 07-2 sát (2 từ chung với đoạn bốn, các đoạn khác 0); nếu máy báo hoà, đổi chữ câu đầu đoạn bốn.

**Đoạn > 235 ký tự (tay)**: không đoạn EN nào > 235. VI sát: 07 đoạn một (~235), đoạn hai (~233); 05 đoạn hai VI (~236?). Máy đếm lại, sửa nếu > 245.

**Bỏ id / khối mới**
- Bỏ: 05 từ `ice_sheet` (`c7ef712a-…`), `tusk` (`a045baed-…`), thẻ `q3_tusk`; 06 từ `braincase` (`8137e6dc-…`), `brow_ridge` (`b378b082-…`), `hand_axe` (`58713242-…`), lựa chọn `q2_brow_ridge`, `q2_braincase`; 07 từ `descendant` (`04d45175-…`), `hoof` (`3ce16340-…`), thẻ `q3_descendants`.
- Mới (`id:` trống, chạy `ids`): 05 thẻ `q3_grassland`; 06 từ `skull`, thẻ `q2_dinosaur`, lựa chọn `q1_middle`, lựa chọn đổi id `q4_hand_axe`/`q5_hand_axe` (`q5_shaped`); 07 thẻ `q3_layers`, lựa chọn `q5_group`. Id Chơi đổi tên: 06 `arrange_hand_axe` → `arrange_shaped_stone`.

**`version` tăng (đáp án/lựa chọn/điều hỏi đổi)**: 05 q1, q2, q3 → 2; 06 q1, q2, q5 → 2; 07 q3, q5 → 2. Còn lại giữ.

**Ảnh mới cần (→ designer)**: 05 `q3_grassland` (thẻ bank vuông, đồng cỏ); 06 `q2_dinosaur` (thẻ bank vuông), `q1_middle` (dải thời gian, chấm ở giữa); 07 `q3_layers` (thẻ bank vuông, ba lớp đá). Gỡ: 05 `ice_sheet`/`tusk` term cards và `q3_tusk`; 06 `q2_brow_ridge`, term cards braincase/brow ridge/hand axe (`q2_braincase` đổi tên `q2_skull`, dùng cho thẻ từ `skull`); 07 `q3_descendants`, thẻ từ `descendant`/`hoof`. Hình `read_*` giữ, chỉ đổi alt khi chữ đổi.

**`[CẦN KIỂM]` mới/đổi**: 05 p1 "hai mươi nghìn năm trước, trước nông nghiệp và thành phố" (mốc); 06 `fact` đoạn bốn (công cụ đá cổ nhất hơn ba triệu năm, gấp mười lần tuổi loài ta, so với khoảng ba trăm nghìn năm [CẦN KIỂM]); 07 `fact` đoạn hai (ngựa sớm ~năm mươi lăm triệu năm, khủng long biến mất ~sáu mươi sáu triệu năm, cách ~mười một triệu năm), "con vật nhỏ cỡ con cáo", định nghĩa "một thế hệ = bố mẹ và con" (đơn giản hoá).

**Câu hỏi cho pm / E**
- → E (phần chung `_topic.md`): dòng Ranh giới "Trong chủ đề" (line 194) còn liệt kê từ cũ bài 5, 6, 7 (ice sheet, tusk, braincase, brow ridge, hand axe, descendant, hoof); Chấm Mức D3 liệt kê "ice sheet, ancestor"; xin sửa thành: bài 5 ice age, sea level, land bridge; bài 6 early human, skull, stone tool; bài 7 ancestor, generation, evolve. Câu "bài 7 ... hàng triệu năm" ở Câu hỏi lớn (line 29): bài 7 nay nói "thời gian rất dài", nên đổi "hàng triệu năm" nếu muốn nhất quán.
- → pm: (1) `dinosaur`, `mammoth`, `skull` đã học Discoverer: nhận không tính K14? (2) tên sinh vật `woolly rhino`, `giant deer` (05 đoạn bốn) nhận ở mức bài? (3) 06 q5: ba lựa chọn sai (đá nứt vì băng giá, cuội sông, đá rơi) là vật thường ngày ngoài đoạn bốn, xin nhận (K10 chặt). (4) 05 Khởi động w2 "Ice floating at sea" thay `iceberg`.
- → E: bài 04/03 có dùng "species" ở q6 bài 07 w3 (đã học Scientist #8): bài 07 w3 vẫn dùng `species`, `genus`, `relative` (ôn bài 8 *Đa dạng sự sống*), không tính K14 nếu pm nhận.
- Bài 06: giọng trung tính, "loại người", không "tiến bộ hơn", không hình người phục dựng; bài 07: không thang, không "cao/thấp hơn" giữa sinh vật, "bigger" chỉ cỡ.

### content-editor E (bài 01–04, 09/12, nháp AI)
Đã sửa `01-trai-dat-ra-doi.md`, `02-su-song-dau-tien.md`, `03-doc-lich-su-trong-lop-da.md`, `04-nhung-lan-tuyet-chung-lon.md` và các khối của E trong `_topic.md`. Không có Bash, không commit: mọi số dưới đây là đếm tay (±3 ký tự), dev/tester đo lại bằng máy. Cả bốn bài thêm `> Câu hỏi trục`, `> K1–K16 (SK-151, 09/12)`, `> Soát K3, K5, K8, K10, K13` dưới `## Ý chính` và `> dựa trên` ở mọi câu Khởi động, Quiz, câu hỏi mở.

**Bảng bài** (K1–K16 tự chấm; K14 tay gồm cả từ không in đậm)
| Bài | Bậc | Trượt trước → sau | K14 tay (từ) |
| --- | --- | --- | --- |
| 01 | viết lại chữ (Ý chính, 5 đoạn, Quiz q2/q4/q5) | 7 → 0 (K1, K3, K4, K5, K8, K10, K16) | 4: billion, clump, impact, iron (`clump`, `iron` là từ thường, xin pm nhận). Bỏ `crust`, `disc`, `molten` |
| 02 | viết lại chữ | 8 → 0 (K1, K3, K4, K5, K10, K14 = 6 theo máy, K15, K16) | 3: single-celled, stromatolite, many-celled. Bỏ `ancient`, `layered mounds`; `sponge`, `shell`, `mat` là từ thường, xin pm nhận |
| 03 | viết lại chữ | 8 → 0 (K1, K3, K4, K5, K8, K10, K14 sát, K16) | 3: trilobite, fossil record, `dinosaur` (Discoverer đã học; xin pm nhận). Bỏ `ammonite`; `bury` là động từ thường |
| 04 | viết lại chữ | 9 → 0 (K1, K3, K4, K5, K8, K10, K14 sát, K15, K16) | 4: mass extinction, eruption, survivors, spread (+ `dinosaurs`, đã học Discoverer; `burrowing`, `bugs` là từ thường). Bỏ khỏi chữ: `Ordovician`, `shallow`, `migration`, `reptile`, `hunter` |

**Câu hỏi trục** (dưới `## Đọc`; đoạn cuối mỗi bài trả lời)
- 01: How did a cloud of dust turn into a world with oceans?
- 02: How did life begin, and how did it change?
- 03: How can rocks show which living things came first?
- 04: How did life come back after the great extinctions?

**Ghép ý chính (đếm tay, dev chạy `--key-points` kiểm lại)**: 01 ý 1↔đoạn 2, ý 2↔đoạn 3, ý 3↔đoạn 5; 02 ý 1↔đoạn 2, ý 2↔đoạn 4, ý 3↔đoạn 5; 03 ý 1↔đoạn 2, ý 2↔đoạn 3, ý 3↔đoạn 5; 04 ý 1↔đoạn 2, ý 2↔đoạn 3, ý 3↔đoạn 5. Ý chính cả bốn bài không còn thuật ngữ (K8). Chỗ sát: 02 ý 3 (đoạn 5 chung "very, long, time, life"; đoạn 4 chung "very, long, time"?); 03 ý 1 đoạn 2 chung 2 từ (bottom, layer) so với 1 từ ở các đoạn khác; 04 ý 2 đoạn 4 chung "ice" = 1. Nếu máy báo hoà, đổi chữ câu đầu đoạn tương ứng, không đổi ý chính.

**Đoạn > 235 ký tự (tay)**: 01 đoạn 5 VI 235 (EN 218); 02 đoạn 2 EN 235, đoạn 3 EN 234 (VI ≤ 235); 03 đoạn 4 EN 233 / VI ~245, đoạn 5 VI ~244 (EN 226); 04 đoạn 3 EN 233 / VI ~241, đoạn 5 VI 235. Mọi đoạn EN ≤ 235 khi VI ≥ 235 (tay); không đoạn nào > 260. Máy đếm lại, sửa nếu > 245.

**Bỏ id / khối mới**
- Bỏ: 02 từ `ancient` (`id` khối `### ancient` trong bài 02); 03 từ `ammonite` (`29d40bd1-…`), lựa chọn `q2_ammonites`, `q2_jellyfish`, `q2_sponges` (bài 03), `q3_fish_first`, `q3_fern_first`, `q4_gone`; 01 `q2_moon`, `q4_snow`, `q4_plants`; 02 `q2_volcanoes`, `q2_crystals`, `q2_icebergs`, `q4_volcano`, `q5_volcano`; 04 `q5_sea_reptile`.
- Mới (`id:` trống nếu là khối có id; option/bank chỉ cần key): 01 `q2_crash`, `q4_iron`, `q4_moon`; 02 `q2_mats`, `q2_cells`, `q2_sponges` (bài 02), `q4_trees`, `q5_sponges`; 03 `q2_dinosaurs`, `q2_mammals`, `q2_fossils`, `q3_trilobites_first`, `q3_mammals_first`, `q4_older`; 04 `q5_plant`. Đổi tên key (hình giữ): 04 `q5_hunter` → `q5_big`.

**`version` tăng (đáp án/lựa chọn/điều hỏi đổi)**: 01 q2, q4, q5 → 2; 02 q2, q4, q5 → 2, `new_words` → 2; 03 q2, q3, q4, q5 → 2, `new_words` → 2; 04 q4, q5, `open` → 2. Còn lại giữ (đổi chữ cùng nghĩa: hint, explanation, feedback, nhãn Chơi, nhãn thẻ q3 của bài 04).

**Ảnh mới cần (→ designer)**: 01 `q2_crash`, `q4_iron`, `q4_moon`; 02 `q2_mats`, `q2_cells`, `q2_sponges`, `q4_trees`, `q5_sponges`; 03 `q2_dinosaurs`, `q2_mammals`, `q2_fossils`, `q4_older`; 04 `q5_plant`. Tất cả giấy cắt style E, brief ngay trong bài; không ảnh người, không bản đồ, không phục dựng người. Sửa brief, hình giữ hoặc chỉnh nhẹ: 03 `read_p4` (lớp dưới cùng có gò đá, bỏ cúc đá), `read_p5`, `q3_trilobites_first`/`q3_mammals_first` (thay cá/dương xỉ bằng bọ ba thuỳ/xương hàm thú), `q4_order`, hình câu hỏi mở; 04 `read_p4` (thêm đốm bụi), `read_p5` (đồng cỏ vắng, con vật nhỏ ở miệng hang), `q4_survivors` (alt), `q5_big` (từ `q5_hunter`, bỏ nhấn ăn thịt). Gỡ: thẻ từ `ammonite` (bài 03); designer kiểm `same_as` chéo bài với thẻ `nautilus` và thẻ từ chủ đề khác.

**`[CẦN KIỂM]` mới/đổi** (tất cả ở dòng `>` của từng đoạn/câu):
- 01: so sánh cây cổ nhất với bốn tỉ rưỡi năm (và "gấp khoảng chín trăm nghìn lần"), bụi dưới gầm giường thành cục xốp, vật nặng chìm trong ao, đá ném vào vũng nước bắn tung, hơi nước trên nắp nồi thành giọt; cách nói giả thuyết va chạm khổng lồ ("Scientists think…").
- 02: nước ao có sinh vật nhỏ không nhìn thấy; chồng bánh kếp từng lớp so với gò đá; sinh vật nhỏ trong biển tạo ô-xi như cây; "ít nhất ba tỉ rưỡi năm trước" (một số, có mốc).
- 03: bánh nhiều lớp và dấu chân trong bùn (so sánh mới); kệ sách ở xa xếp cùng thứ tự; "Moving rock can flip layers upside down, but not often"; thứ tự từ dưới lên gò đá sinh vật tí hon, bọ ba thuỳ, khủng long, thú (xương thú "gần trên cùng": thú có từ thời khủng long, hỏi người chuyên môn có nên viết "many mammal bones").
- 04: so sánh ao đầy cá, ếch, ốc (hình dung); "vài nghìn năm" dài hơn đời một người; con vật nhỏ đào hang, ăn hạt hay côn trùng có tỉ lệ sống sót cao; câu `fact` mới của thẻ `nautilus` ("many shelled sea animals vanished"). Số năm lớn (252, 445, 66 triệu) đã bỏ khỏi chữ bé đọc, còn ở dòng `[CẦN KIỂM]` cũ.

**Đổi `_topic.md` (phần của E, cộng yêu cầu của F)**: misconception `first_life_animals` correction bỏ "billions of years later"; `extinction_only_once` statement/correction khớp q6 mới (die out → vanished, "at least five" → "five great disasters"); Lộ trình 02 bỏ `ancient`, 03 bỏ `ammonite`, 04 đổi chữ Chơi và q3; Ranh giới "Trong chủ đề" khớp bảng từ của F (bài 5 ice age, sea level, land bridge; bài 6 early human, skull, stone tool; bài 7 ancestor, generation, evolve) và bỏ `ancient`, `ammonite`; Chấm Mức D3 đổi `ice sheet` → `ice age`; Câu hỏi lớn bỏ "hàng triệu năm" ở bài 7; Ranh giới ý "bài 4, 7 … qua hàng triệu năm" sửa; dòng thẻ thưởng `nautilus` bỏ ý "họ hàng cúc đá". Không đổi Câu hỏi lớn, `Danh sách bài`, thứ tự, số bài.

**Câu hỏi cho pm / F / dev**
- → pm: (1) nhận các từ thường không tính K14: `clump`, `iron`, `sponge`, `shell`, `mat`, `burrowing`, `bugs`, và `dinosaur(s)` (đã học Discoverer)? (2) Bài 02 và 03 còn **ba** từ vựng (bài 02: single-celled, stromatolite, many-celled; bài 03: bury, trilobite, fossil record), đúng mức core 3–5 trong ticket nhưng thấp hơn "4–8 từ" của khung bài; nếu muốn đủ bốn, đề nghị thêm từ thường (`mat` ở bài 02, `layer` ở bài 03) thay vì thêm thuật ngữ. (3) Bài 03 đoạn bốn bỏ `ammonite` kéo theo bỏ ảnh thẻ từ; chấp nhận? (4) Bài 04 q5: lựa chọn sai `q5_plant` ("A tall plant…") là cây, câu hỏi "Which one" thay "Which animal"; chấp nhận?
- → dev/ios-dev: key-points table trong `QuizWaveOneTests.swift` (~811–820) và `KeyPointPicturesTests` có thể có chữ cũ của bài 01–04; chạy `ids` cho các khối mới; chạy lại `validate --key-points`, `terms` cho cả chủ đề.
- → F: nhận lời nhắc của bạn ở `_topic.md` (line 194, Chấm Mức D3, Câu hỏi lớn) và đã sửa; xin xem lại bảng từ bài 5–7 có khớp không.
- Bài 04 giọng nhạy cảm: giữ ở mức loài ("kinds vanished"), không "kill", không xác, không săn mồi, không nói tuyệt chủng ngày nay; q1 còn lựa chọn sai "One old animal dies" (con voi đứng nghỉ, hình đã duyệt) nếu pm muốn đổi thành "One old animal rests" thì báo.

### designer A (bài 01–02, 09/12)
(designer A 09/12) Không chạy `images fetch`, `build`, `tts`; không sửa chữ trẻ đọc trong `.md`. Cả tám hình mới là giấy cắt style E tự vẽ (`own`, `method: drawn`, không ảnh thật nên không cần giấy phép/credit): không stroke, không gradient, không chữ, số, mũi tên; `title` = `alt.en` trong bài. Mã: `design/illustrations/lich-su-trai-dat-va-su-song/bai1.mjs` (hàm `q2("crash")`, `q4("iron")`, `q4("moon")`), `bai2.mjs` (hàm `q2new`, `q4("trees")`, `q5("sponges")`); SVG ở `design/illustrations/lich-su-trai-dat-va-su-song/svg/`, JPEG ở `content/images/own/lich-su-trai-dat-va-su-song/`. Dùng lại các mảnh kit14 sẵn có (`planetBall`, `moltenHalf`, `moonBall`, `rockBits`, `shallowWater`, `greenMat`, `microbes`, `sponge`, `stromatolite`, `leafyTree`) nên dáng thống nhất với phần cũ.

| Khoá | Vẽ mới / dùng lại | File ảnh | Ghi chú kiểu hình |
| --- | --- | --- | --- |
| 01 `q2.q2_crash` | vẽ mới (thay `q2_moon`) | `own/…/trai-dat-ra-doi.q2.q2_crash.jpg` 820×1024 | quả cầu đá xám cùng cỡ và nền vũ trụ với ba lựa chọn kia, hai khối đá nhỏ bay tới; chưa cam đỏ, chưa giọt sắt |
| 01 `q4.q4_iron` | vẽ mới (thay `q4_snow`) | `…q4.q4_iron.jpg` 820×1024 | trời xám cùng hai thẻ steam/rain; quả cầu bổ đôi cam đỏ, giọt sắt chìm về lõi; khác `read_p3` (nền xám, không đá bay tới, không vũ trụ) |
| 01 `q4.q4_moon` | vẽ mới (thay `q4_plants`) | `…q4.q4_moon.jpg` 820×1024 | trời xám; mặt trăng nhỏ trên cao, quả cầu đá sẫm dưới, hàng mảnh đá bay lên; khác `read_p4` |
| 02 `q2.q2_mats` | vẽ mới | `su-song-dau-tien.q2.q2_mats.jpg` 1024² | nước nông xanh, thảm xanh lục mỏng trên đáy cát, vài hạt cát; không gò đá |
| 02 `q2.q2_cells` | vẽ mới | `…q2.q2_cells.jpg` 1024² | bốn tế bào tròn/que to, thưa, trôi riêng rẽ (khác `arrange_cells` 7 cái, `read_p2` nhiều và nhỏ) |
| 02 `q2.q2_sponges` | vẽ mới | `…q2.q2_sponges.jpg` 1024² | hai bọt biển ống cao thấp khác nhau, đáy cát, không sóng nắng (khác `arrange_sponges` 3 cái) |
| 02 `q4.q4_trees` | vẽ mới | `…q4.q4_trees.jpg` 820×1024 | mỏm đất cắt ngang nhô khỏi mặt nước, cỏ và hai cây lá xanh; cùng nước xanh với ba thẻ kia |
| 02 `q5.q5_sponges` | vẽ mới | `…q5.q5_sponges.jpg` 820×1024 | gò đá thấp (không thảm) và hai bọt biển nhỏ bên phải, nước không nắng như q5 cũ |
| 02 `vocab.cell` | dùng lại (khối từ vựng content-editor sẽ thêm) | không file mới | `{"same_as": "learn.read.read_p4", "lesson": "da-dang-su-song/vi-sinh-vat"}` (ảnh vi khuẩn que có đuôi của Scientist #8 bài 05; khoá đã ghi sẵn trong `su-song-dau-tien.json`) |

**Không dùng lại được `same_as`:** hình có sẵn trong chủ đề/Scientist #1–3, #8 không đúng nội dung các lựa chọn mới (đá bay tới, giọt sắt nền xám, mặt trăng nền xám, thảm trên cát, cây trên mỏm) hoặc khác kiểu hình với các lựa chọn còn lại của câu.

**Khoá gỡ (mục JSON, SVG, JPEG, job trong `bai1/bai2.mjs`):** bài 01 `q2.q2_moon`, `q4.q4_snow`, `q4.q4_plants`; bài 02 `q2.q2_volcanoes`, `q2.q2_crystals`, `q2.q2_icebergs`, `q4.q4_volcano`, `q5.q5_volcano` (md đã bỏ các lựa chọn này; grep `same_as`, `lesson:` trong `content/images/scientist/lich-su-trai-dat-va-su-song` và md chủ đề: 0 con trỏ trỏ tới chúng; các `q2_moon`, `q4_snow`, `q4_plants` ở chủ đề khác là hình riêng của họ, không đụng).

**Kiểm:** mỗi câu một kiểu hình (giấy cắt cả bốn lựa chọn, giữ khung 4:5 hay vuông như thẻ kia); đáp án đúng không là hình khác kiểu duy nhất. Mỗi hình mới đúng một chỗ trong bài; `q2_sponges`, `q4_sponge`, `q5_sponges`, `arrange_sponges` là bốn hình bọt biển khác bố cục, ở bốn khung khác nhau, không cùng một lượt trên cùng một chỗ. Quét khoá: mọi `option`/`bank` của q ở hai bài đều có mục trong file chọn ảnh, 0 file `own` mất, 0 khoá q thừa. `images check` (chạy trên bản chép ở thư mục tạm vì md thật còn thiếu khối `cell` cho bài 02 và khối từ vựng thứ 4 của bài 03/05/06/07, nên `validate` chặn; thêm khối giả `cell`, không đụng file thật): lệch khung **0** · `image_small` **0** · `image_reused` **0**. Lưu ý `check` chỉ đo ảnh trong cache `content/.images`; ảnh `own` chưa qua `images fetch` nên khung đo bằng kích thước file: 820×1024 (4:5) cho hình dọc, 1024×1024 cho thẻ vuông, đúng khung của chỗ dùng. Số chính thức do dev đo sau khi fetch.

**Đề xuất chữ (→ content-editor):**
- 02 khối `cell`: thêm `### cell` ở `## Từ vựng` với `image.brief: Dùng lại hình read_p4 ở bài da-dang-su-song/vi-sinh-vat` và `image.alt` đúng như `vi-sinh-vat` (`Rod-shaped bacteria with thin tails swimming towards food`, VI "Vi khuẩn hình que có đuôi mảnh bơi về phía thức ăn"); id mới qua `ids`. Nếu muốn ảnh khớp câu ví dụ "one living cell" hơn (một tế bào đứng riêng), báo designer vẽ `vocab.cell` mới thay `same_as`; `vocab.single_celled` đã là một tế bào que phóng to nên khuyên dùng `same_as` như trên cho khỏi trùng.
- 02 q4 `q4_trees`: brief nói "nước biển", hình là mỏm đất cắt ngang có phần chìm dưới nước; `alt` "Grass and two trees on a small island" vẫn đúng, không cần đổi.
- 02 các dòng ghi chú còn nhắc `q4_sponge` ở brief `vocab.many_celled` ("khác ảnh bọt biển ở Đa dạng sự sống bài 1 `q4_sponge`") và brief q2 sponges ("khác `arrange_sponges`, `q4_sponge`"): đúng, `q4_sponge` còn nguyên trong bài.
- 01 q4 `q4_iron`: đã vẽ nhiều giọt hơn để thấy "chìm về giữa"; `alt` giữ.

### dev pha A (09/12; phần Scientist #5 + nợ SK-147)
(dev 09/12) Chạy trên cây làm việc, `content-cli` bản có SK-150, không sửa chữ `content/` (chỉ `ids`), không `tts`/`build`/`images fetch`, không đụng `apps/ios`. Đầu ra ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk150-152/phaA/` (`validate-*.txt`, `terms-*.txt`, `para-sci5.txt`). `ids` chạy đúng một lần cho cả hai chủ đề lô 7: 2 id mới (Scientist: `06` dòng 693 = khối `skull`; Discoverer: `06` dòng 570 = khối `cloud`).

**1. Chặn: `validate` toàn kho 5 lỗi, cả năm ở chủ đề này (schema "## Từ vựng: cần ít nhất 4 từ", đang có 3):** `02-su-song-dau-tien.md:632`, `03-doc-lich-su-trong-lop-da.md:781`, `05-thoi-ky-bang-ha.md:787`, `06-con-nguoi-xuat-hien.md:676`, `07-sinh-vat-thay-doi-qua-thoi-gian.md:641`. Quyết định của pm chỉ đã nêu 02 (`cell`) và 03 (`fossil`); **05, 06, 07 cũng 3 từ, chưa có quyết** (05 ice age, sea level, land bridge; 06 early human, stone tool, skull; 07 ancestor, generation, evolve) → pm/E, F. Gợi ý không tăng K14: thêm từ đã học ở Scientist (`fossil` same_as `vocab.fossil` cho 06 hay 07, `species`, `cell`, `mammal`); `mammoth` làm khối từ vựng thì thành ứng viên K14 (05 lên 4 = trần). Vì lỗi schema dừng ở bước 2, số `rubric_*` dưới đây đo trên **bản chép ở scratchpad** (thêm một khối `zzdummy` vào năm file đó, không đụng `content/`; `zzdummy` làm dư 1 K14 ở bài 02).

**2. Bảng mã cảnh báo trước (HEAD) → sau, theo bài** (chỉ mã ≠ `md_needs_check`; `rubric_axis_question` 7 → **0**; tổng `rubric_*` 39 → **10**; `read_paragraph_chars` 5 → **0**; `rubric_number_density` 4 → 0; `hint_too_long`, `hint_names_position`, `md_bad_value`, `md_ref_unknown` 0)
| Bài | trước | sau |
| --- | --- | --- |
| 01 | axis 1, lead 4 | 0 |
| 02 | axis 1, lead 2, chars 1, density 1, ceiling 1 | ceiling 1 (K14 thật 5, xem mục 3) |
| 03 | axis 1, lead 1 | **mới** `alt_words_en` 1: `03:644` `alt.en` q4_older 11 từ (tối đa 10) |
| 04 | axis 1, lead 2, density 2, chars 2 | lead_sentence 2 (`:185` read_p3, `:205` read_p5, từ `disaster`); **mới** `key_point_picture` 1 (`:28`, xem mục 5) |
| 05 | axis 1, length 5, lead 2, ceiling 1, experiment 1 | experiment_material_count 1 (`:335`, 5 món, như HEAD) |
| 06 | axis 1, length 1, chars 2, lead 2, ceiling 1, density 1 | lead_sentence 2 (`:177` read_p2, `:185` read_p3, từ `skull`); sentence_length 2 (`:215` 14 từ, `:225` 13 từ); **mới** `age_words_en` 1 (`:639` q5 feedback_true 16 từ, tối đa 15) |
| 07 | axis 1, length 2, lead 3, ceiling 1 | lead_sentence 3 (`:207` ancestor, `:215` dạng định nghĩa "is a little different from its parents", `:224` ancestor); **mới** `open_response_point_words` 1 (`:635` 7 từ, tối đa 6) |
Phải sửa trước TTS (do lô sinh ra): `age_words_en` 06:639, `alt_words_en` 03:644, `key_point_picture` 04:28, `open_response_point_words` 07:635. `rubric_lead_sentence` 7 và `rubric_sentence_length` 2 (06:215, 06:225) là cảnh báo K1/K6, tester chấm.

**3. K14 máy (`terms`, phạm vi `topic`, trước → sau; trần 4)**
| Bài | trước | sau (từ) |
| --- | --- | --- |
| 01 | 2 | 2: impact, steaming volcanoes (nhãn) |
| 02 | 6 | **5**: single-celled, stromatolites, many-celled, sponges (nhãn), layered mounds (nhãn Chơi `arrange_mounds`) |
| 03 | 4 | 3: trilobites, mammal bones (nhãn), fossil record |
| 04 | 4 | 4: disaster (nhãn), mass extinction, eruption, survivors |
| 05 | 5 | 3: ice age, sea level, land bridge |
| 06 | 6 | 4: early humans, stone tools, skull, chipped pebble (nhãn) |
| 07 | 5 | 3: ancestor, generations, evolves |
`terms --unbold group` chênh so `topic` (từ dùng không in đậm mà nhóm dạy): 02 +`bacteria` (6; ví dụ khối `single-celled`, dạy ở `da-dang-su-song/05`); 05 +`herds`, +`traps` (5; `herds` dạy ở `vong-doi-va-sinh-san/04`, `traps` ở `trai-dat-dang-nong-len/02`); 07 +`genus`, +`scientific name`, +`relatives` (6; dạy ở `da-dang-su-song/08`). Bài 01, 03, 04, 06 không chênh. **Phát hiện cần pm:** thứ tự học Scientist của máy (`LEARNING_ORDER` 1,2,3,4,7,8,5,6,9) đặt `lich-su-trai-dat` (order 7) **trước** `vong-doi-va-sinh-san` (5), `da-dang-su-song` (6) và `trai-dat-dang-nong-len` (9), nên các từ trên là dùng **trước khi dạy**, không phải "học trước" như quyết định "07 w3 ôn *Đa dạng sự sống* bài 08, học trước" nói. Xin pm xác nhận thứ tự học thật; nếu máy đúng thì 07 w3 (`genus`, `scientific name`, `relatives` ở `:94`, `:99`, `:101`) là tham chiếu tới bài sau.
Từ chưa có quyết của pm → pm: `layered mounds` (02, nhãn thẻ Chơi tả vật; nếu nhận cùng `sponge` thì 02 = 3); `steaming volcanoes` (01), `mammal bones` (03), `disaster` (04) đều trong trần, không cần quyết; `bacteria`, `herds`, `traps` (từ thường dùng chữ thường; `traps` là động từ "fur traps warmth"). Đã khớp quyết: `iron` (máy "đã gặp", không tính), `billion`/`clumped` (từ thường), `chipped pebble` (06, nhận), `skull` (06, tính), `dinosaur(s)` (máy **không đếm**: 03 cụm `dinosaur bones` bị luật cụm bỏ, 07 "đã gặp"), `mammoth`, `woolly rhino`, `giant deer` (từ lạ, không đếm), `ammonite` (hết).
**Bài ngoài lô đổi K14 (`terms` cả nhóm so HEAD lưu):** Explorer không đổi; Discoverer `anh-sang-bong-va-cau-vong/04` 4 → 3 (`blurry` nay "đã gặp" vì *Nước đổi dạng* 06 dùng "goes blurry"; giảm); **Scientist `trai-dat-dang-nong-len/03` 3 → 5 (vượt trần 4)**: thêm `sea ice`, `glaciers` (HEAD hai từ này "đã gặp" ở `lich-su` bài 05 `ice sheet`/`glacier`, nay đã bỏ). Số bài vượt trần Scientist 11 → 9. → pm: nhận `trai-dat-dang-nong-len/03` (bài đã đóng; ghi nợ `autopilot.md` A5) hay đổi chỗ khác.
**Bước 7 (non-concept):** pm quyết thêm `dinosaur` nếu máy đếm; máy không đếm → **không sửa** `non-concept-words-en.txt`, không bài nào đổi.

**4. Ký tự đoạn sau sửa** (code point, bỏ `**` và `{key}`; EN ≤ 235 cả 35 đoạn, **không đoạn nào > 260**, không đoạn EN > 245). VI > 235: `02:188` đoạn 3 **259**; `03:241` đoạn 5 **257**; `03` đoạn 4 242; `04` đoạn 3 244, đoạn 5 241; `05` đoạn 1 237; `07` đoạn 1 237. VI > 245: 02 đoạn 3 (259), 03 đoạn 5 (257). Đủ bảng: 01 EN 188/229/169/216/218 · VI 182/229/144/233/234; 02 206/230/234/185/222 · 206/233/259/190/210; 03 215/224/180/232/226 · 211/211/187/242/257; 04 131/223/233/217/221 · 128/234/244/231/241; 05 225/233/192/171/206 · 237/211/184/175/219; 06 230/194/186/235/191 · 227/221/187/229/222; 07 224/220/194/231/188 · 237/235/210/210/194. (ngưỡng validate VI 265 nên máy không báo.)
**Nợ SK-147:** `da-dang-su-song/03` đoạn 4: EN **233**, VI **209** (editor ghi 228; máy đếm 209); cả năm đoạn 03 EN 216/225/229/233/216, VI 217/235/233/209/234; `05` 207/181/240/219/226 · 217/196/221/240/230; không đoạn > 245.

**5. Ghép ý chính sau sửa (`validate --key-points`; "gap" = điểm ô chọn trừ điểm ô cao kế)**
| Bài | ô ghép | điểm theo ô; gap | dự kiến E, F | `QuizWaveOneTests` 811–820 |
| --- | --- | --- | --- | --- |
| 01 | [2,3,5] | gap 3, 2, 3 | khớp | khớp |
| 02 | [2,4,5] | ý 2: [0,1,0,2,2] **hoà ô 4 với ô 5 (gap 0)**; ý 1 gap 2, ý 3 gap 2 | khớp | khớp |
| 03 | [2,3,5] | ý 1 2 điểm vs 1 (**gap 1**), ý 2 2 vs 1 (**gap 1**), ý 3 2 vs 0 | khớp | khớp |
| 04 | máy: ý 1 → ô 2, ý 3 → ô 2 (**same_best_group**) | ý 3: [0,2,0,1,2] **hoà ô 2 với ô 5 (gap 0)**; ý 1 gap 4, ý 2 gap 6 | dự kiến [2,3,5]: không ra | bảng [2,3,5] sẽ lệch matcher |
| 05 | [1,3,5] | ý 1: 3 vs 2 (**gap 1**); ý 2 gap 2; ý 3 gap 5 | khớp | khớp |
| 06 | [1,3,4] | gap 2, 4, 2 | khớp | khớp |
| 07 | [1,4,5] | ý 1: [3,0,0,0,3] **hoà ô 1 với ô 5 (gap 0)**; ý 2 gap 2; ý 3 gap 5 | khớp (F nói 07-2 sát: nay gap 2) | khớp |
→ content-editor E: sửa chữ câu đầu đoạn 5 bài 04 hay ý chính 3 (chung chỉ `kind`, `liv`) để hơn ô 2 ít nhất 2 điểm (lỗi `key_point_picture`). Hoà (gap 0) bài 02 ý 2, 07 ý 1 và gap 1 (03 ý 1, ý 2; 05 ý 1) nên nâng lên ≥ 2 nếu làm được bằng chữ. → ios-dev: nếu giữ nguyên chữ thì bảng Scientist #5 **không đổi dòng nào** (đã trùng); nếu E sửa 04 thì vẫn [2,3,5]. Dòng Discoverer cần đổi nằm ở SK-152.

**6. Grep phụ**
- `ammonite`/`cúc đá` chữ bé đọc cả chủ đề: **0 dòng** (không dòng nào ngoài `>`). Còn ở `image.brief` `04:299` (thẻ Chơi `arrange_new`: "cúc đá, cá kiểu khác, san hô kiểu khác" → designer đổi nếu muốn bỏ hẳn), ghi chú soạn `03:838` (cũ: "từ `trilobite`, `ammonite` hoá thạch") và `_topic.md:208` "Dáng thống nhất: bọ ba thuỳ, cúc đá, gò đá…" (E đổi, chưa sửa); `_topic.md:217` nautilus đã bỏ ý họ hàng cúc đá.
- `**` trong `text.vi`/mọi `*.vi`: 0. `md_bad_value`, `md_ref_unknown`: 0.
- Chữ cấm của luật nhạy cảm (kill, giết, doom, destroy, chết thảm, climate change, biến đổi khí hậu, endangered, nguy cấp, from monkeys, từ khỉ, wanted, muốn, primitive, advanced…) trong chữ bé đọc: 0.
- `id:` đổi/xoá: 9 dòng `-id:` và 1 dòng `+id:` trong lô Scientist, **khớp danh sách bỏ có lý do** của E, F: `ancient` (02 `0c6d9a3c`), `ammonite` (03 `29d40bd1`), `ice_sheet` `c7ef712a`, `tusk` `a045baed` (05), `braincase` `8137e6dc`, `brow_ridge` `b378b082`, `hand_axe` `58713242` (06), `descendant` `04d45175`, `hoof` `3ce16340` (07); thêm `+id` `skull` (06 `d9565f5f`); không id nào ngoài danh sách. Hai bài nợ SK-147 không đổi id.
- `version` mỗi khối ≤ HEAD + 1: đúng và khớp dự kiến (01 q2, q4, q5; 02 new_words, q2, q4, q5; 03 new_words, q2–q5; 04 q4, q5, open; 05 q1–q3; 06 q1, q2, q5; 07 q3, q5). Nợ SK-147: không đổi `version` nào.

**7. Nợ SK-147 (`da-dang-su-song/03`, `05`)**: `validate` 0 lỗi; cảnh báo chủ đề chỉ còn `rubric_term_ceiling` của `01` như HEAD (`03`, `05` không cảnh báo nào); `--key-points` `03` [1,3,5] và `05` [1,3,5] không đổi so bảng `QuizWaveOneTests` (05 ý 2 gap 1, đã ghi "weak" ở test); `terms` `03` = 4 (invertebrate, moulting, exoskeleton, arachnids), `05` = 2: **giữ như HEAD**, không từ mới. Chữ nợ có mặt: `03` `feedback_false` w2 "dolphin … breathes air. So it is a mammal." (dòng 120–121; đối chiếu `02` đoạn 4 dòng 186 có cá heo, vây, biển, thở không khí, thú), có `> dựa trên … đoạn 4`; `05` w1 hint "biggest whale" có `> dựa trên` dòng 66; `03` p4 "slugs" (EN `:194`, VI `:195`). Ảnh `read_p4` `03`: `alt` "A snail with its shell on damp soil" / "Con ốc sên mang vỏ…" và brief "ốc sên … vỏ xoắn" **vẫn khớp** (chữ nay nói snails có vỏ, slugs không vỏ; không còn octopus trong alt/brief). Chuỗi cần TTS lại: `03` w2 `feedback_false` (EN+VI), `03` `read_p4` (EN+VI). `git diff -U0` nợ: không `id:`/`version:` nào đổi.

### designer B (bài 03–07, 09/12)
(designer B 09/12) Không chạy `images fetch` (thật), `build`, `tts`; không sửa chữ trẻ đọc. Ngoài vùng: chỉ sửa khối `image` (brief, `alt` ở hai chỗ ghi dưới) trong bài 03, 04, 06 và các file chọn ảnh. Mọi hình mới là giấy cắt style E tự vẽ (`own`, `drawn`, không cần giấy phép/credit; `title` = `alt.en`), mã trong `design/illustrations/lich-su-trai-dat-va-su-song/bai3.mjs` … `bai7.mjs` (dùng kit14/kit57 sẵn, không thêm hàm vào kit; designer A đang sửa `bai1/bai2`, không đụng). `run()` chặn stroke, gradient, chữ, marker. Không mũi tên, chữ, số, vạch đo; dải thời gian bằng vị trí chấm. SVG ở `design/illustrations/lich-su-trai-dat-va-su-song/svg/`, JPEG ở `content/images/own/lich-su-trai-dat-va-su-song/`.

**Dùng lại (`same_as`) đã tìm trước khi vẽ:** không có hình đúng nội dung và cùng kiểu với lựa chọn khác của câu. Đã soát: thẻ `arrange_*` của chính bài 03 (hiện hai lần trong lượt nếu dùng lại ở q2), `w1`/`q3_dinosaurs` bài 06 (khác khung, và cùng lượt), `arrange_flat`/`arrange_sedimentary` của Scientist #3 (bốn lớp/biển, khác kiểu thẻ), hình đồng cỏ có thú ở bài 05 `read_p4` và *Vòng đời và sinh sản* `loai-de-it` (có con vật; brief đòi không con vật). Nên vẽ mới. Chỉ `vocab.fossil` là dùng lại (dưới).

| Bài · khoá | Việc | Ghi chú |
| --- | --- | --- |
| 03 `q2.q2_dinosaurs`, `q2_mammals`, `q2_fossils` | vẽ mới | bốn thẻ vuông cùng kiểu "hoá thạch trong phiến đá" (xương đùi + hai đốt sống đá nâu đỏ; hàm thú đá be; vỏ ốc, xương, lá dương xỉ đá xám, không bọ ba thuỳ); bố cục khác `arrange_*` |
| 03 `q2.q2_trilobites` | vẽ lại, **đổi kiểu** | cũ là bọ ba thuỳ sống trên cát: đứng một mình khác kiểu ba thẻ mới, đáp án đúng sẽ là thẻ lạ. Nay là hoá thạch bọ ba thuỳ trong đá xám xanh. **Sửa `brief` và `alt`** ("A segmented sea animal fossil in blue-grey rock" · "Hoá thạch con vật biển chia đốt trong đá xám xanh"; alt vẫn không gọi tên) |
| 03 `q3.q3_trilobites_first`, `q3_mammals_first` | vẽ mới (đổi tên từ `q3_fish_first`, `q3_fern_first`) | cùng vách năm lớp: bọ ba thuỳ lớp hai từ dưới, hàm thú lớp bốn; sáng/mờ theo lựa chọn |
| 03 `q3_same`, `q3_nothing`, `q4.q4_order` | vẽ lại cùng vách / bỏ cúc đá | `q4_order` nay: bọ ba thuỳ, xương đùi khủng long, hàm thú (ba dải) |
| 03 `q4.q4_older` | vẽ mới | hai dải đá, vỏ ốc dưới, xương trên, thẻ kem 4:5; **`alt` rút còn 10 từ** ("Two rock bands: a shell below, a bone above", `validate` báo `alt_words_en` 11 từ) |
| 03 `read_p4`, `read_p5`, `open` | vẽ lại | `read_p4`: lớp dưới cùng có gò đá, lớp ba trơn, lớp bốn xương đùi, lớp năm hàm và răng thú, không cúc đá; `read_p5` hai vách bỏ cúc đá; `open` thay cúc đá bằng xương đùi. Brief của ba hình đã khớp sẵn, `alt` giữ |
| 03 `vocab.fossil` | **dùng lại** | `{"same_as": "vocab.fossil", "lesson": "trai-dat-chuyen-dong/cac-mang-troi-cham"}` (Scientist #3, hình giấy cắt "cùng một hoá thạch nhỏ ở mỗi bờ", file `own/trai-dat-chuyen-dong/cac-mang-troi-cham.vocab.fossil.jpg`). **Đã ghi trong `doc-lich-su-trong-lop-da.json` trước khi khối có trong `.md`** (tới khi có sẽ báo khoá thừa) → content-editor: `### fossil`, `image.brief: Dùng lại hình `vocab.fossil` ở bài `trai-dat-chuyen-dong/cac-mang-troi-cham`.`, `alt` đúng như bài đó ("The same small fossil on each coast" · cần chép đúng alt VI ở bài kia) |
| 03 gỡ | `q2_ammonites`, `q2_jellyfish`, `q2_sponges`, `q3_fish_first`, `q3_fern_first`, `q4_gone`, `vocab.ammonite` | `vocab.ammonite` là ảnh thật (Flickr, CC BY 2.0), bỏ cả mục; grep `same_as`, `lesson:` toàn `content/images` và md: 0 con trỏ tới các khoá này (các `q4_gone` ở *Ánh sáng*, *Đá và đất* là hình riêng); xoá SVG, JPEG, job trong `bai3.mjs` |
| 04 `q5.q5_plant` | vẽ mới (thay `q5_sea_reptile`, đã gỡ cả file) | cây cao lá rộng, trời xám nhạt, không con vật; cùng cỏ và khung 4:5 với ba lựa chọn kia |
| 04 `q5.q5_big` | đổi tên từ `q5_hunter`, hình giữ | khủng long lớn đứng yên, miệng khép, không con mồi; `title` "A large dinosaur standing still" |
| 04 `read_p4` | vẽ lại + **sửa brief** | nửa trên bờ biển phủ băng (bỏ ý nước rút), nửa dưới thêm Mặt Trời mờ bị đám bụi xám che gần hết cạnh vệt đá vũ trụ; `alt` giữ |
| 04 `read_p5` | vẽ lại | đồng cỏ vắng, hai cây rìa, ba cây non, chồn ở miệng hang, hai con vật nhỏ đi vào chỗ trống, hộp sọ ở góc; bỏ con thú cỡ hươu. `title` đổi theo alt |
| 05 `q3.q3_grassland` | vẽ mới | đồng cỏ rộng, vài cụm cỏ vàng, trời nhạt, không tuyết, không con vật, cùng khung vuông với ba thẻ kia |
| 05 gỡ | `q3_tusk`, `vocab.tusk` (→ `q3_tusk`), `vocab.ice_sheet` (→ `read_p1`) | `read_p1` còn đoạn một và hình câu q1 (2 chỗ); 0 con trỏ ngoài |
| 06 `q1.q1_middle` | vẽ mới (thay `q1_300m`, đã gỡ) | cùng dải `timeStrip` khung tròn, chấm ở giữa dải |
| 06 `q1.q1_last_seconds`, `q2.q2_skull`, `arrange.arrange_shaped_stone`, `q5.q5_shaped` | đổi tên khoá (từ `q1_300k`, `q2_braincase`, `arrange_hand_axe`, `q5_hand_axe`), hình giữ | file đổi tên theo khoá, `title` đổi theo alt mới ("A stone shaped on both sides", "A neat, even shaped stone on gravel") |
| 06 `q2.q2_dinosaur` | vẽ mới | khủng long cổ dài nhìn sang trái (khác `w1` quay phải) giữa dương xỉ, thẻ vuông nền kem như `q2_skull` |
| 06 `vocab.skull` | dùng lại trong bài | `{"same_as": "q2.q2_skull"}` (đã có khối trong `.md`) |
| 06 gỡ | `q2_brow_ridge`, `vocab.braincase`, `vocab.brow_ridge`, `vocab.hand_axe` (file riêng) | 0 con trỏ ngoài; `q4_hand_axe` giữ (còn lựa chọn q4), chỉ đổi `title` |
| 07 `q3.q3_layers` | vẽ mới (thay `q3_descendants`) | ba lớp đá nâu, vàng, xám nằm ngang chồng nhau, không hoá thạch, trong khung `storyCard` như ba thẻ mèo/hoá thạch kia |
| 07 `q5.q5_group` | đổi tên từ `q5_descendant`, hình giữ | hai lớp, con nhỏ dưới, con chân dài trên |
| 07 gỡ | `q3_descendants`, `vocab.descendant` (→ `read_p5`), `vocab.hoof` (file riêng) | `read_p5` còn đoạn năm; 0 con trỏ ngoài; `q4_*` còn nguyên cho `thich-nghi-tot-thi-song-sot` trỏ vào |

**`title` đồng bộ `alt.en` (ảnh vẽ tay):** 04 `read_p5`, `q4_survivors`; 05 `arrange_ice`; 06 `read_p4`, `q4_hand_axe`, `open`; 07 `q4_toes`, `open`; 03 `q2_trilobites`, `q4_older`.

**Kiểm:** `validate` (bản chép thư mục tạm, thêm một khối từ vựng giả để qua lỗi "cần ít nhất 4 từ" của 02, 03, 05, 06, 07 vì md thật chưa có): 0 `alt_words_en`, 0 `image_*` ở Scientist #5. `images fetch` vào **cache tạm** (không đụng `content/.images`) rồi `images check` trên bản chép đó: 7 file chọn ảnh · lệch khung **0** · `image_small` **0** · `image_reused` **0**. Quét khoá md ↔ file chọn ảnh cho năm bài: 0 khoá thiếu, 0 khoá thừa (trừ `vocab.fossil` đã nói), 0 file `own` mất, 0 `same_as` chết. Số chính thức trên md thật chỉ có sau khi content-editor vòng 2 thêm khối từ vựng thứ 4 và dev `fetch`. **→ dev:** `images fetch` chủ đề này trước `build` (`title`, `own.file` đổi; hình mới/đổi của cả hai designer).

**Đề xuất chữ (→ content-editor):**
- 03 `q2`: chữ `> dựa trên` nói thẻ "giấy cắt cùng nền đáy biển" và dòng `bank q2_*` của Ghi chú cho hoạ sĩ còn ghi nền đáy biển; nay bốn thẻ là hoá thạch trong phiến đá.
- 06 `q4_hand_axe` alt "A teardrop-shaped shaped stone" lặp "shaped"; đề xuất "A teardrop-shaped stone".
- 06 `arrange_shaped_stone`/`q5_shaped`/`q4_hand_axe`: hình vẫn là rìu giọt nước (đúng nghĩa "đá đẽo hai mặt"); nếu muốn bỏ hẳn dáng rìu thì báo.
- 07 `q5_group` brief nhắc "vài mảnh lá rụng giữa hai lớp": hình giữ có vài vết nhỏ, không rõ là lá; có thể bỏ ý này khỏi brief.
- `_topic.md` mục "Dáng thống nhất" vẫn nhắc cúc đá; bài 03, 07 không còn cúc đá trong hình (bài 04 `arrange_new` vẫn có).

### dev SK-153 (K14 lô 7 theo thứ tự đúng)
Máy `terms` đã học Scientist theo `order` 1…9 (Lịch sử là thứ 7, sau Vòng đời và Đa dạng sự sống). Chạy trên cây làm việc `content/scientist/lich-su-trai-dat-va-su-song` (chỉ đọc, 7 bài, trần 4), 09/12:

| Bài | K14 (`topic` = `group`) | Thuật ngữ mới |
| --- | --- | --- |
| 01 | 2 | impact, steaming volcanoes |
| 02 | 4 | stromatolites, many-celled, sponges, layered mounds |
| 03 | 2 | trilobites, fossil record |
| 04 | 3 | disaster, mass extinction, eruption |
| 05 | 3 (`topic`) · 4 (`group`) | ice age, sea level, land bridge; `group` thêm traps |
| 06 | 4 | early humans, stone tools, skull, chipped pebble |
| 07 | 2 | ancestor, evolves |

Không bài nào vượt trần 4 ở cả hai chế độ (`--unbold topic` mặc định và `--unbold group`); chỉ bài 05 khác nhau (traps không in đậm ở chủ đề khác cùng nhóm). Bài 02, 06 chạm đúng trần 4, bài 05 chạm 4 ở `group`.

### tester rubric vòng 1 (bài 01–04, 09/12)
(tester 09/12, độc lập, không tin dòng tự chấm; chấm bản file lúc đọc, chưa chạy `build`/`tts`/simulator; `terms` chỉ đọc; dòng `:n` là dòng file lúc đọc, có thể lệch sau vòng 2. Không báo lại các mục "Vòng 2" của pm: `rubric_lead_sentence` 04:185, 04:205, hoà/gap ghép ý, `alt_words_en`, ký tự VI, khối từ vựng thứ 4.)

**Bảng bài** (nặng = K1, K3, K4, K5, K8, K10, K14)
| Bài | Trượt nặng | Trượt nhẹ | Đạt nặng | Bậc theo luật 6 |
| --- | --- | --- | --- | --- |
| 01 | 2: K4, K10 | 6: K2, K6, K11, K12, K13, K16 | K1, K3, K5, K8, K14 (máy 2) | viết lại chữ (như E tự xếp) |
| 02 | 1: K10 (đáp án q4 không duy nhất) | 4: K12, K13, K15, K10 phụ | K1, K3, K4, K5, K8, K14 (máy 4, chạm trần) | sửa tại chỗ (một câu Quiz) |
| 03 | 0 | 7: K6, K9/K10 phụ, K11, K12, K13 | K1, K3, K4, K5, K8, K10 (đáp án), K14 (máy 2) | giữ / sửa tại chỗ (nhẹ > 2) |
| 04 | 1: K4 | 7: K2, K11, K12, K13, K15 | K1 (ngoài mục vòng 2), K3, K5, K8, K10, K14 (máy 3) | viết lại chữ (đoạn ba) |
Đạt cả bốn bài: K3 (mọi từ in đậm đứng sau câu tả ý), K5 (trục + câu hỏi dẫn + đoạn cuối trả lời), K8 (ý chính không thuật ngữ, không "X is <thuật ngữ>"), K14 (máy 2 · 4 · 2 · 3, trần 4). Grep chữ cấm trong chữ bé đọc (kill, giết, doom, destroy, chết thảm, climate change, biến đổi khí hậu, endangered, nguy cấp, from monkeys, từ khỉ, wanted, primitive, advanced, săn, cắn, hunt): 0. Chỉ có "died/dies" (xem bài 04), không "ngày nay" nói về tuyệt chủng.

**Lỗi nặng**
1. K4 nặng · 01 `:185` read_p3 "Each crash, or **impact**, made heat." Ý "va chạm sinh nhiệt" (năng lượng, bé không thấy) không có so sánh; đoạn khác của bài đều có (ao, nắp nồi, vũng nước). Đây là chỗ khiến Trái Đất non nóng chảy, đáp án q3. Hướng sửa: một so sánh quen (hai bàn tay xoa mạnh vào nhau thì nóng; búa đập đinh thì nóng), thêm `> [CẦN KIỂM]`; hoặc tả bằng kết quả bé hình dung được và ghi "không có so sánh an toàn".
2. K10 nặng · 01 `:538` (q5_star feedback) "Moon rocks match Earth's rocks. They do not match the young Sun." Đoạn đọc không nói gì về đá của Mặt Trời non (đoạn một chỉ có "a young Sun was wrapped in gas and dust"). Hướng sửa: "Moon rocks match Earth's rocks, so the Moon did not come from the Sun." hoặc chỉ lấy điều đoạn bốn nói (đá giống đá trong lòng Trái Đất).
3. K10 nặng · 02 q4 `:456` "Which of these gave out the oxygen that filled Earth's air?" kèm lựa chọn sai `q4_trees` `:479-484` "Grass and trees", trong khi read_p4 `:198` nói "Plants use sunlight and fill the air with oxygen." Từ chính chữ đoạn, "cỏ và cây" cũng là đáp án đúng; chỉ loại được nhờ đoạn một (chưa có cây) mà câu hỏi không nhắc thời điểm. Gợi ý `:463` "Think of plants. Which ones use sunlight, as plants do?" còn đẩy bé về phía cây. Hướng sửa: hỏi "gave out the first oxygen" (hay "long before any tree grew"), hoặc thay `q4_trees` bằng lựa chọn không là nguồn ô-xi; gợi ý bỏ "Think of plants".
4. K4 nặng · 04 `:185` read_p3 "Gases made the air and seas hot. The water lost oxygen, and most sea life vanished." Hai ý ẩn (nước mất ô-xi; vì sao sinh vật biển cần ô-xi trong nước) không có so sánh và đoạn không nói sinh vật biển cần ô-xi (bài 02 chỉ nói con vật thở ô-xi trong không khí). Bé không nối được "mất ô-xi" với "biến mất". Hướng sửa: thêm câu đỡ "Fish need oxygen in the water, like us in the air." (hoặc ao cá đầy lúc nóng bí; `> [CẦN KIỂM]`), giữ đoạn ≤ 235 ký tự (đang 233 EN, VI 244: phải cắt chỗ khác).

**Lỗi nhẹ (theo bài)**
- 01
  - K2 `:142` p1 hai ý: tuổi Trái Đất, rồi "Before Earth, a young Sun was wrapped in gas and dust." (ý mới). Chuyển câu cuối sang đoạn hai hoặc bỏ.
  - K16 `:683` fact "Tiny zircon crystals from Australia are about four point four billion years old." không mốc; 13 từ (> 12, không dòng `>` lý do K6). Thêm mốc ("almost as old as Earth") hoặc rút ≤ 12 từ. `:142` mốc "Even the oldest tree is tiny beside that." không giúp hình dung (bé không biết cây già nhất bao nhiêu tuổi): góp ý.
  - K10 phụ `:341-343` hint và explanation "stone sinking in a pond"/"Like a stone in a pond" (đoạn ba nói "Heavy things sink to the bottom of a pond", không nói đá); `:419` q3_cloud "A cloud is made of tiny drops.", `:437` q3_volcano "A volcano is a mountain on a planet." và `:578` hint q6 "what liquid water needs", `:605-606` câu hỏi mở hint 2 và câu mẫu "living things need water": đoạn đọc chưa nói các ý này. Dùng "heavy things", "steam", hoặc thêm một câu đỡ.
  - K11 `:351` đáp án đúng q2 là lựa chọn dài nhất và duy nhất có "so": "The rock was melted, so heavy iron could sink". Rút các lựa chọn sai cho dài ngang.
  - K12 `:402` q3 hint "Look for the word for the moment two things hit each other." là định nghĩa của từ cần điền.
  - K13 `:325` q1 `explanation_wrong` "It is true. Earth is about four and a half billion years old." chép lại câu hỏi, không lý do; `:459` q4 `explanation_wrong` chép nhãn lựa chọn.
  - K6 `:683` xem trên.
- 02
  - K10 phụ `:328` q1 `explanation_correct` "the air had no oxygen" (đoạn một: "almost no oxygen", `:144`); `:491` q4_shelled "Animals with shells eat food." (đoạn không nói).
  - K15 `:187` read_p3 bốn câu sự kiện mới: mounds do sinh vật xây; thảm giữ cát; thảm mới mọc lên trên; gò cổ là manh mối (> 3). Gộp "trapped sand… new mats grew" thành một.
  - K12 `:587` q6 hint "How many cells did it have?" gần như nói đáp án (một tế bào, không là con vật); `:463` xem lỗi 3.
  - K13 `:330` q1 `explanation_wrong` "The answer is the sea. The first tiny life lived in water." không lý do (đoạn hai nói sinh vật đầu tiên giống sinh vật nước ao, chưa nói biển; q1 dựa đoạn một và ba).
- 03
  - K10 phụ `:505` q2 hint "Remember the animals in the deep layers." và `:507` "Trilobites lie in the deep layers": đoạn bốn `:231` nói "The deepest layers hold only tiny life… Above them lie sea animals with hard, jointed shells", nên lớp sâu nhất là sinh vật tí hon, không phải bọ ba thuỳ. `:502` "crawled on the seabed": đoạn không có "crawled", "seabed".
  - K12 `:668` q5 hint "…What can happen to layers?" chỉ thẳng câu cuối đoạn hai (đáp án); `:615` q4 hint "what bones and shells in rock can keep, and what they cannot" trỏ vào lựa chọn sai `q4_sound`.
  - K11 `:647-652` q4_sound ("The exact sound each animal made") là lựa chọn vô lý, một sai trên bốn, bé loại không cần đọc đoạn; `:597` q3_nothing "We cannot tell anything" tuyệt đối, loại ngay.
  - K13 `:672` q5 `explanation_wrong` và `:619` q4 `explanation_wrong` chép lại đáp án, không lý do.
  - K9 `:31` ý chính 3 "In rocks all over the world, fossils lie in the same order." quá mạnh so với đoạn năm `:240` ("can hold", chỉ một cặp bọ ba thuỳ/khủng long) và trái q5 (lớp bị lật). Thêm "usually"/"often".
  - K6 `:188` "Moving rock can flip layers upside down, but not often." hai mệnh đề nối "but".
  - Góp ý K1 `:221` đoạn ba mở bằng chính ý chính 2 (máy không báo; đứng sau câu hỏi Dừng lại nghĩ nên tạm chấp nhận).
- 04
  - K15 `:195` read_p4 bốn sự kiện mới (băng lan; đá vũ trụ đâm; cây ngừng lớn, con vật to thiếu thức ăn; khủng long biến mất) và không câu đỡ; `:185` p3 bốn (nguyên nhân; núi lửa; khí làm nóng; mất ô-xi, sinh vật biến mất); `:205` p5 bốn. Cắt hoặc thêm câu đỡ.
  - K2 `:195` p4 hai ý: băng hà là một lần; đá vũ trụ, bụi, khủng long là lần khác. Câu "Another time… ice spread" cũng không nói gì biến mất (khác lời đoạn ba "ice… caused a great disaster").
  - K12 `:381` q2 hint "Think about the worst one. What did the giant volcanoes pour out?" lộ đáp án (có núi lửa nên không phải chỉ đá vũ trụ), trái SK-047; `:504` q5 hint "…which animal still has food?" loại luôn lựa chọn cây (pm đã đổi câu hỏi thành "Which one"); `:452` q4 hint là định nghĩa của từ cần điền.
  - K11 `:485-489` q4_plants: "They were plants" mâu thuẫn câu trước "Small burrowing animals…", vô lý; `:521-536` q5_giant và q5_big gần cùng một ý ("animal lớn cần nhiều thức ăn").
  - K13 `:383` q2 `explanation_correct` "Volcanoes, ice and a space rock each caused a great disaster." chép nguyên câu đoạn ba; `:454` q4 và `:574` q6 `explanation_correct` chép lại đoạn, không "vì/nên".
  - Nhạy cảm (nhẹ, không vi phạm chữ cấm): `:344-345` lựa chọn sai "One old animal dies" (E đã hỏi pm; đề xuất "One old animal rests", hình đã là con voi nghỉ); `:51`, `:61` "many plants died" (ôn Discoverer, chấp nhận); `:195` "big animals ran short of food" (đoạn bốn, đủ nhẹ).

**Đã kiểm, đạt (để vòng sau khỏi soi lại):** nhạy cảm bài 04 (mức loài, không xác, không săn, không ngày nay; thẻ `nautilus` ổn); thí nghiệm bài 03 (giải thích khớp bước: hạt đậu nằm giữa gạo và đất trên); `feedback` và giải thích khớp hình đã đọc `alt` (trừ các mục trên); khối từ vựng bài 01, 04 đủ bốn khối; q1 bài 01–04 đều DOK 1 và hỏi điều đoạn đã nói; ≤ 2 câu "định nghĩa → tên" mỗi lượt cả bốn bài.

### tester rubric vòng 1 (bài 05–07, 09/12)
(tester 09/12) Chấm độc lập K1–K16 trên bản file lúc 09/12 (dòng trích theo bản đó; content-editor đang sửa vòng 2 nên dòng có thể lệch vài dòng). Không báo lại các mục "Vòng 2" (lỗi máy, 06 q5 điều kiện K10, `rubric_lead_sentence`, `rubric_sentence_length`, ghép ý chính, alt `q4_hand_axe`, brief 04:299, `_topic.md:208`). Chạy chỉ đọc: `terms` (K14 máy 05 = 3, 06 = 4, 07 = 2, 0 bài vượt trần); `validate` còn 3 lỗi schema "cần ít nhất 4 từ" (05:787, 06:676, 07:641, vòng 2 đã biết). Chưa chạy `tts`, `build`, simulator.

**Bảng bài** (Nặng = K1, K3, K4, K5, K8, K10, K14; "biên" = tester thấy trượt nhưng xin pm xét)
| Bài | Nặng | Nhẹ | Kết luận trước TTS |
| --- | --- | --- | --- |
| 05 | 5 (K10 ×4, K3/K14 ×1) | 7 | **chưa đạt**; sửa 5 chỗ nặng rồi chấm lại |
| 06 | 3 (K10 ×3, một chỗ biên) | 5 | **chưa đạt** |
| 07 | 4 (K10 ×2, K8 biên, K4 biên) | 8 | **chưa đạt** |

**Lỗi nặng**
- 05 · K3/K14 · `05:768` `hints.1.en: Think about where the water for the ice sheets came from.` Câu hỏi mở dùng `ice sheets`, từ F đã bỏ khỏi bài (tự chấm ghi "bỏ khỏi chữ bé đọc"); bé chưa được học, máy `terms` không bắt vì nằm ở gợi ý. Cũng còn ở alt EN `05:171` (read_p1) và `05:483` (q1) "A vast white ice sheet". Sửa: "the thick ice" / "the ice"; alt "a vast sheet of white ice" hoặc "white ice stretching to the horizon".
- 05 · K10 (dữ kiện sai) · `05:545` q2_drift `feedback.en: Nothing moved the land. The sea dropped instead.` (VI `:546`). Bé đã học ở Scientist *Trái Đất chuyển động* rằng các mảng chuyển động; "không có gì làm đất dịch chuyển" mâu thuẫn, và đoạn đọc không nói gì về mảng. Sửa: "Land does not slide together this fast. The sea dropped instead." hoặc chỉ "The land stayed where it was. The sea dropped instead." (nói đúng chuyện hai bờ không xích lại).
- 05 · K10 (biên) · Chơi `05:303` arrange_cool `feedback.en: A colder Earth comes before any snow can pile up.` và `05:321` arrange_snow "Snow stays all summer only after the weather turns colder.", nhãn `05:317` "Snow never melts". Đoạn một, hai không nói Trái Đất lạnh đi trước, cũng không nói tuyết ngừng tan; chỉ có "stayed frozen on land" (p2) và "coldest" (p1). Hai thẻ đầu chuỗi là suy luận ngoài đoạn. Sửa: thêm vào đoạn hai một vế ("The Earth turned colder, so snow did not melt.", cẩn thận K15 và 245 ký tự) hoặc đổi nhãn/feedback chỉ dùng "snow stayed frozen on land"; bỏ "never" ở nhãn.
- 05 · K10 (Khởi động) · `05:57-59` w1 `explanation_correct.en: Mammoths were furry mammals.` và `explanation_wrong.en: It is false. A mammoth was a mammal, related to elephants.` Bài trỏ (Discoverer *Khủng long* bài 2) chỉ dạy "mammoths had fur, not scales", "came much later"; không có "mammal", "related to elephants". Sửa: "Mammoths had fur, not scales. They lived long after the dinosaurs."
- 05 · K10 (feedback ngoài đoạn) · `05:535` q2_swim `The sea was too wide to swim.`; `05:694` q5_river `One year is far too short to carve a wide valley.` Đoạn hai, năm không nói biển rộng cỡ nào, cũng không nói "một năm". Sửa theo điều có trong đoạn: q2_swim "Animals walked on dry land that showed up when the sea sank."; q5_river "Moving ice carved the wide valley long ago. A river did not."

- 06 · K10 (Khởi động) · `06:62` w1 `feedback_true.en: Dinosaur fossils lie in much older rock layers than any human fossil.` Discoverer *Khủng long* bài 1 chỉ dạy dòng thời gian "people came much later", không nói lớp đá hay hoá thạch người. Sửa: "Dinosaurs died out long before people came."
- 06 · K10 + K14 sát trần · `06:96`, `06:106`, `06:116` w2 feedback: "Your ribs protect it.", "behind your ribs.", "No bone wraps around it." Bài trỏ (Discoverer *Não bộ* bài 1) chỉ có "Your heart sits in your chest, far from your skull" (và ghi rõ đã bỏ `ribs`); `terms` liệt `ribs` ở "từ lạ", nên K14 thật là 4 + `ribs`. Sửa theo câu bài trỏ: "Your heart sits in your chest, far from your skull."
- 06 · K10 (biên, pm đã nhận kiểu này ở q5, chưa nhận ở q4) · `06:539` q4_dino_egg `A fossil dinosaur egg`, `06:549` q4_fern `A fossil fern leaf`: đoạn một chỉ nhắc skulls, footprints, tools, dinosaurs; "egg", "fern leaf" không có trong đoạn bài này. Sửa: đổi hai lựa chọn sai thành thứ đoạn một có: "A fossil dinosaur bone" + "A fossil dinosaur footprint" (cảnh `dinosaur` đã có ở đoạn một), hoặc pm nhận.

- 07 · K10 (Khởi động) + K3 · `07:101` w3 `explanation_correct.en: Yes. Close relatives share a genus, because they share recent ancestors.` Bài 08 *Đa dạng sự sống* chỉ dạy genus = nhóm nhỏ họ hàng gần; không nói "ancestors", và `ancestor` là từ mới của chính bài 07 (đoạn hai in đậm), dùng trước khi dạy. Sửa: bỏ vế "because…", dùng "Yes. Tigers and lions are in one small group of close relatives."
- 07 · K10 (dữ kiện, mâu thuẫn đoạn bốn) · `07:492` q4_colours `feedback.en: Horses in one herd differ in colour, but that is not change over time.` Đoạn bốn (`07:215`) nói "Each young animal is a little different from its parents… small differences add up", và hình đoạn bốn (`foalFamily`) vẽ ngựa con khác màu. Bé đọc xong thấy "màu khác nhau" chính là ví dụ của bài, rồi feedback nói "không phải thay đổi". Sửa: đổi lựa chọn sai sang ý không dính đoạn bốn (vd "Horses have four legs", "A horse can be tamed") hoặc feedback: "Colours differ between horses today. The question asks about horses long ago." (hỏi đúng điều "so ngựa ở thời khác nhau").
- 07 · K8 (biên) · `07:32` ý 3 `Every living thing today comes from ancestors of long ago.` Phép thử che thuật ngữ: che "ancestors" thì câu hết nghĩa; phần chính của ý là "comes from <thuật ngữ>". Sửa: "Every living thing today comes from animals and plants that lived long ago." (thuật ngữ rời ý chính, ancestor vẫn ở đoạn hai, năm).
- 07 · K4 (biên) · `07:215` p4 `After many generations, small differences add up.` Ý trừu tượng chính của bài (khác biệt nhỏ cộng dồn qua rất nhiều thế hệ) không có so sánh đời thường nào ở chữ; chỉ có hình `foalFamily`. Sửa: một câu đỡ như "Like copying a drawing again and again, small slips add up." (cần `[CẦN KIỂM]`, và nhớ so sánh chép tranh chỉ đúng ở điểm "lỗi nhỏ cộng dồn", không nói mục đích).

**Lỗi nhẹ**
- 05 · K11 · Khởi động + Quiz có 3 câu "định nghĩa → tên": w2 `05:73` ("a huge mass of ice that slides slowly downhill"), w3 `05:132` ("Climate is the usual weather…"), q3 `05:563` (Từ mới). Mức tối đa 2. Sửa: đổi w3 sang câu dùng khí hậu ("A rainy day tells us the climate. Đúng/Sai").
- 05 · K12 · `05:78` w2 hint "Think about ice that slides down a mountain very slowly." lặp gần nguyên câu hỏi; `05:675` q5 hint "Think about what could move across rock and scrape it." gần như nói đáp án "moving ice scraped". Sửa: w2 "Think about where ice lies on high mountains." ; q5 "Think about what could leave long scratches in a hard rock."
- 05 · K13 · `05:489` q1 `explanation_correct` ("Thick ice covered the cold lands, but warm lands stayed free."), `05:745` q6 `explanation_correct`: chép câu đoạn một, không có lý do. q6 chấp nhận vì khớp `correction`; q1 nên thêm "vì".
- 05 · K10 nhẹ · `05:599` q3 thẻ `grassland` và feedback "A grassland is where mammoths ate grass": đoạn bốn nói "cold plains", không "grassland". Sửa: thẻ `plains`.
- 05 · K11 · `05:712` q5_always label "It has always looked like this": chữ "always" báo trước "sai" (Na không nói) → "It has looked like this for a very long time".
- 05 · K2 · p5 (`05:226`) trả lời ba câu hỏi: thời kỳ lạnh lặp lại; băng để lại dấu vết; voi ma mút biến mất. Có thể tách ý "mammoths died out" khỏi dấu vết băng hoặc để như vậy nếu pm nhận.
- 05 · K5 (góp ý) · nối đoạn chủ yếu bằng câu hỏi; chỗ p2→p3 ("A thick fur coat keeps an animal warm.") và p4→p5 không có từ nối; chỉ "So" ở cuối p5. Máy không bắt, tester để mức nhẹ.
- 06 · K12 · `06:78` w2 hint "Think about what sits inside your head." (nói đáp án); `06:401` q2 hint "Think about which clue has a face and a rounded top." (tả đúng hộp sọ, lộ đáp án; SK-047). `06:565` q5 hint "which shape could not happen by chance" (gần đáp án "planned"). Sửa: w2 "Remember where your skull is."; q2 "Think about what part of the body scientists study the shape of."
- 06 · K13 · `06:456` q3 `explanation_correct.en: Yes. Dinosaurs died out, early people made tools, our kind began, then painted caves.` chỉ liệt kê, không lý do. Sửa: "…because older things lie in deeper layers" hoặc "each came after the one before".
- 06 · K16 · `06:724` thẻ Laetoli `fact`: "over three million years ago!" không mốc; `06:217` fact đoạn bốn "ten times older than our kind" mà đoạn đã bỏ "ba trăm nghìn năm" nên bé không biết "our kind" bao nhiêu tuổi (mốc rỗng). Sửa: thêm mốc "That is long before cave art or farms" hoặc nối "one-day picture": "That is a few minutes before the last seconds of Earth's day."
- 06 · K4 (góp ý, nhạy cảm) · `06:185` "That is like dogs and cats living in one village." Loại người cổ gần nhau hơn nhiều so với chó và mèo; ví dụ hợp ý "cùng thời" nhưng làm bé hiểu "rất khác nhau", và đặt người cạnh vật nuôi. Đề nghị so sánh hai loài chim cùng cây ("like two kinds of birds in one tree") hoặc để `[CẦN KIỂM]` pm nhận.
- 07 · K13 · `07:359` q1, `07:533` q5, `07:600` q6 `explanation_correct` chép câu đoạn hai / đoạn năm ("Fossils show that living things have changed slowly over a very long time." = p5), không lý do. Sửa q6 thêm vế "Whales once had legs, so they have changed".
- 07 · K11 · `07:469` q4 `instruction.en: Pick all the right answers.` mà chỉ một đáp án đúng, `explanation_wrong` nói "Only one is right". Luật lô 6: "chọn tất cả" khớp số đáp án (SK-047 giữ chữ nhưng nên báo "Pick the right answer(s)" hoặc đổi thành `single_choice`, pm quyết).
- 07 · K12 · `07:378` q2 hint "where whale ancestors lived first: on land or at sea" nói luôn thẻ đầu chuỗi.
- 07 · K15 · `07:197` p2: bốn sự kiện mới (con vật cỡ cáo bốn ngón ở rừng; ngựa nay từ nó mà ra; ngựa ở lớp trẻ hơn to hơn, ít ngón hơn; ngựa nay chạy bằng một ngón) trong khi chỉ cho ≤ 3. Sửa: bỏ "Today's horse runs on one toe." (bài q4 vẫn dựa "fewer toes").
- 07 · K16 · `07:197` p2 có "four", "one" và `fact` "fifty-five million" (ba con số trong một đoạn); mốc "soon after the dinosaurs died out" đúng nhưng bài này chưa dạy khủng long mất khi nào. Sửa: bỏ "four front toes" khỏi đoạn (q1 dùng "fox-sized" đủ) hoặc nhận số đếm nhỏ không tính.
- 07 · K2 · p5 `07:224` gộp: mọi sinh vật có tổ tiên, mèo nhà từ mèo hoang, hoá thạch cho thấy đổi chậm, câu hỏi cầu. Để như thiết kế capstone nếu pm nhận.

**Góp ý (không chấm điểm)**
- 07 `07:50` w1 "Woolly mammoths had thick fur and small ears to keep warm." "to keep warm" là cách nói mục đích; bài 05 dùng "keeps … warm". Đề nghị "…had thick fur and small ears. They kept the animals warm." (luật bài 07: không nhân hoá mục đích).
- 07 `07:554` + brief q5_one_animal "stretching its legs… như đang cố vươn": hình minh hoạ đúng ý sai Lamarck, nằm ở lựa chọn sai (không phải lời Na). Chấp nhận được nhưng alt nên bỏ "stretching" ("The same animal in two layers, legs the same").
- 07 `07:626` câu mẫu "…and people came last." dễ đọc thành đích; đề nghị "…and people came very late."
- 06 `06:310` arrange_needle "A tiny needle needs great skill, so it came late." ngụ ý người sau giỏi hơn; Ý chính ghi "tay nghề đổi thay". Đề nghị "A tiny needle is made of a thin bone, so it came late." hoặc "People made new kinds of tools later."
- 06 `06:185` "several kinds of people" dễ nhầm với các nhóm người ngày nay (ở chỗ nhạy cảm); VI "loại người" nên đi cùng "đã biến mất" ở câu liền sau, hoặc "những loài người cổ".
- 07 Chơi capstone dùng mốc bài 1–6 (sự sống đầu tiên, động vật biển cổ): đúng thiết kế capstone, K10 chặt "chỉ đoạn bài này" không áp được; pm ghi nhận là ngoại lệ.
- `_topic.md:79` note `ice_age_whole_earth_frozen` còn ghi "đoạn ba, bốn bác"; bài 05 q6 nay dựa trên đoạn một, bốn.

**Kết quả luật nội dung nhạy cảm (đọc cả bài 05–07 và ba khối misconception trong `_topic.md`):** **Đạt**, kèm 4 góp ý trên.
- Grep chữ cấm trong chữ bé đọc (kill, giết, doom, destroy, chết thảm, climate change, biến đổi khí hậu, endangered, nguy cấp, from monkeys, từ khỉ, monkey, ape, vượn, wanted, muốn, primitive, advanced, smart, thông minh, tiến bộ, giỏi hơn, cao hơn/thấp hơn giữa sinh vật, ladder, thang): **0** (chỉ "cao hơn/thấp hơn" ở lớp đá và mực nước; "to keep warm" ghi góp ý).
- Tuyệt chủng chỉ ở mức loài ("died out", "vanished", "biến mất", "tuyệt chủng" cho khủng long, voi ma mút, người cổ khác), không xác, không cảnh chết chóc; "today" chỉ cho dấu vết băng, ngựa, cá voi, loài người còn lại, không nói tuyệt chủng/khí hậu ngày nay.
- Bài 06 theo bằng chứng (hộp sọ, dấu chân, công cụ), không "tiến bộ/thông minh hơn", không "từ khỉ", không tôn giáo, hình không người phục dựng. Bài 07: không thang, không cành tiến hoá, không chọn lọc tự nhiên/ADN; "No one animal changes to fit its home" đúng chỗ.
- Ba misconception (`_topic.md:72`, `:81`, `:90`): statement và correction khớp q6 từng bài, giọng trung tính, đúng khoa học.

### content-editor vòng 2 (09/12, nháp AI)
(content-editor 09/12, một người cả E và F; không Bash, không chạy máy: mọi số ký tự và số từ dưới đây là đếm tay ±5, dev/tester đo lại. Chỉ sửa danh sách "Vòng 2" của pm; **chưa** sửa các lỗi tester vòng 1 ngoài danh sách đó, chờ pm giao.)

**Việc → đã sửa**
- Khối từ vựng thứ tư, `id:` trống, `term_keys` thêm khoá mới. 02 `### cell` (`same_as` `vocab.cell` đã có trong json); 03 `### fossil` (`same_as` `vocab.fossil` bài `trai-dat-chuyen-dong/cac-mang-troi-cham`, đã có trong json, alt chép đúng); 05 `### climate` (Scientist *Khí hậu*, ví dụ "In an ice age, the climate was much colder."; ảnh `read_p1`); 06 `### fossil` (ví dụ hộp sọ hoá thạch; ảnh `q4_skull`); 07 `### species` (ngựa và ngựa vằn; ảnh `read_p4`). Cả năm `tier: extra`, không in đậm ở Đọc, không tăng K14. **→ designer/dev: json còn thiếu `vocab.climate` (05, `same_as` `learn.read.read_p1`), `vocab.fossil` (06, `same_as` `q4.q4_skull`), `vocab.species` (07, `same_as` `learn.read.read_p4`).**
- `new_words` `version`: 05, 06, 07 **1 → 2** (HEAD 1, theo dòng F ghi; dev kiểm bằng `git diff` nếu HEAD khác); 02, 03 giữ 2.
- `age_words_en` 06 q6 `feedback_true`: tách "Some old skulls differ from ours. Those people lived at the same time as us." (6 + 9 từ).
- `alt_words_en` 03 q4_older: `alt.en` hiện "Two rock bands: a shell below, a bone above" = 9 từ (designer đã rút), không sửa thêm.
- `open_response_point_words` 07: "Life came, changed, then died out" (6 từ; VI "Sự sống xuất hiện, đổi thay, rồi biến mất").
- `key_point_picture` 04:28: sửa **câu đầu** đoạn 3 và 5, giữ ý chính. p3 "Volcanoes, ice and a space rock each caused a great extinction." (thay `disaster`; trùng ý 2 với 6 từ). p5 "Some kinds lived on after each extinction, and slowly new kinds appeared." (12 từ; chung ý 3: kind, liv, slow, new, appear = 5 so với ô 2 = 2, gap ≥ 3); phần còn lại đoạn năm: "…We call them survivors. …spread out. So life came back." (bỏ "Slowly, new kinds appeared, and" vì đã lên câu đầu).
- Hoà/gap: **02 ý 2** p4 câu đầu "Plants use sunlight and fill the air with oxygen." (chung sunlight, fill, air, oxygen; ô 5 vẫn 2); câu 4 "Little by little, it built up." **07 ý 1** p1 câu đầu "Fossils in rock layers show how living things changed." (chung fossil, show, living, thing, changed = 5; p5 câu đầu "Every living thing today comes from life long ago." chung living, thing = 2); stop.question khớp ("Fossils in old and young rocks look different. Would a horse fossil differ too?"). **03 ý 1** p2 câu đầu "Rock layers are like a cake: the bottom layer goes in first." (rock, layer, bottom; 12 từ; bỏ câu "pile up the same way"). **03 ý 2** p3 câu đầu = ý chính "A fossil is as old as the layer it sits in." rồi "A footprint in mud is the same." **05 ý 1** p1 câu đầu "Thick ice covers the cold walls of a freezer." (thick, ice, cover, cold). **06 ý 3** p4 câu đầu "Deeper layers hold older tools that show people's skills." (older, tools, show, people, skills). Dev chạy lại `--key-points` xác nhận; ô ghép không đổi ([2,4,5], [2,3,5], [2,3,5], [1,3,5], [1,3,4], [1,4,5]), `QuizWaveOneTests` không phải đổi.
- `rubric_lead_sentence`: 04 p3, p5 (bỏ `disaster`, xem trên); 06 p2 "How can old bones tell us who lived long ago?" rồi "Look at the shape of a skull."; 06 p3 "Old fossils show that several kinds of people once lived." (bỏ `skull`; `explanation_wrong` q6 đổi theo: "Old fossils show…", VI "Hoá thạch cổ cho thấy…"); 07 p3 "Did whales once live on land?"; 07 p4 "Young animals differ a little from their parents." (hết dạng định nghĩa); 07 p5 "Every living thing today comes from life long ago." (bỏ `ancestor` khỏi câu đầu; ý 3 vẫn có `ancestors`, tester K8 xem).
- `rubric_sentence_length` 06: p4 viết lại, mọi câu ≤ 12 từ (9, 9, 5, 10, 9); p5 "Our kind began in Africa, in the last few seconds." (10 từ, bỏ "of Earth's day").
- VI 02 p3 (259 → 235): bỏ "một", "những", "từng"…; 03 p5 (257 → 233): "Kệ sách ở xa nhau có thể giữ cùng sách, theo cùng thứ tự." và "Nhờ vậy, nhà khoa học xếp…".
- 06 q5 K10: đoạn bốn nay nói dấu hiệu: "The oldest are pebbles chipped to a sharp edge." và "Later came stones with many neat chips on both sides." (nhiều vết ghè đều, hai mặt, cạnh sắc); câu cũ "Older tools usually lie in deeper layers" gộp thành câu đầu ("Deeper layers hold older tools…"); bỏ câu hỏi đầu đoạn. VI đoạn bốn: "Sau đó có đá đẽo, nhiều vết ghè đều ở cả hai mặt."
- "Dừng lại nghĩ" 07: xem `stop.question` ở trên. Alt `q4_hand_axe` 06 → "A teardrop-shaped stone" (VI giữ). Brief 04 `arrange_new`: "ốc kiểu khác, bọt biển kiểu khác, san hô kiểu khác; không cúc đá"; ghi chú hoạ sĩ 04 bỏ ý "cúc đá vẫn được". `_topic.md` "Dáng thống nhất": bỏ cúc đá.

**Ký tự đoạn đổi (EN/VI, đếm tay ±5; ngưỡng ≤ 245, và EN ≤ 235 khi VI ≥ 235)**
| Đoạn | EN | VI |
| --- | --- | --- |
| 02 p3 | 234 (giữ) | 235 |
| 02 p4 | 188 | 203 |
| 03 p2 | 189 | 187 |
| 03 p3 | 169 | 167 |
| 03 p5 | 226 (giữ) | 233 |
| 04 p3 | 229 | 236 |
| 04 p5 | 225 | 235 |
| 05 p1 | 221 | 236 |
| 06 p2 | 207 | 228 |
| 06 p3 | 184 | 183 |
| 06 p4 | 237 (VI 234 < 235 nên không áp luật 235; sát, dev đo) | 234 |
| 06 p5 | 176 | 201 |
| 07 p1 | 200 | 231 |
| 07 p3 | 189 | 204 |
| 07 p4 | 222 | 212 |
| 07 p5 | 180 | 190 |
Nếu máy đo 06 p4 EN > 235 thì cắt "many" hoặc "clay" ở EN.

**Số từ câu mới (EN):** 02 p4: 9 / 6 từ ("Plants use sunlight and fill the air with oxygen."; "Little by little, it built up."); 03 p2 câu đầu 12; 03 p3 11 và 7; 04 p3 câu đầu 11; 04 p5 câu đầu 12; 05 p1 câu đầu 9; 06 p2 10 và 6; 06 p3 câu đầu 10; 06 p4 9 · 9 · 5 · 10 · 9; 06 p5 10; 07 p1 9; 07 p3 6; 07 p4 8; 07 p5 9. `stop.question` 07: 7 và 6 từ. 06 q6 `feedback_true`: 6 và 9.

**`[CẦN KIỂM]`:** không có so sánh mới. Bánh nhiều lớp (03 p2), kệ sách (03 p5) đã có dòng `[CẦN KIỂM]` từ vòng 1. Mới ở khối từ vựng: 07 `species` (ngựa và ngựa vằn là hai loài khác nhau).

**`version`:** `new_words` 05, 06, 07 → 2. Không `version` Quiz nào đổi vòng này (chỉ đổi chữ cùng nghĩa; q6 06 `explanation_wrong` cùng nghĩa). Không đổi `id:` nào; ba khối mới (06, 07, 05 từ vựng) và hai khối 02, 03 `id:` trống, dev chạy `ids` (5 khối).

**Lưu ý cho pm / tester (chưa sửa, ngoài danh sách vòng 2):** các lỗi nặng tester vòng 1 chờ giao, đặc biệt 02 q4 `q4_trees` (K10: đoạn bốn nay nói "Plants … fill the air with oxygen", hint "Think of plants"; chữ đoạn đã vậy từ trước, vòng này chỉ thêm "fill the air"), 06 q4 hai lựa chọn sai trứng, dương xỉ, 07 ý 3 K8. Vòng này thêm một việc cho dev: ý 3 bài 07 vẫn chứa `ancestors` trong khi câu đầu đoạn năm không còn; nếu tester muốn đổi ý 3 (K8) thì ghép lại với câu đầu mới ("life long ago").

### designer vòng 2 (09/12)
(designer 09/12) Không vẽ mới, không `images fetch`/`build`/`tts`; chỉ sửa file chọn ảnh `content/images/scientist/lich-su-trai-dat-va-su-song/` và khối `image` của `07 species`.

| Khoá | Nguồn `same_as` | Ghi chú |
| --- | --- | --- |
| 02 `vocab.cell` | đã có: `learn.read.read_p4` bài `da-dang-su-song/vi-sinh-vat` | khớp khối `### cell` (brief, alt đúng); không đổi |
| 03 `vocab.fossil` | đã có: `vocab.fossil` bài `trai-dat-chuyen-dong/cac-mang-troi-cham` | khớp khối `### fossil` (brief, alt); không lệch khung |
| 05 `vocab.climate` | **thêm** `learn.read.read_p1` (băng phủ trắng tới chân trời) | đúng nội dung ví dụ "ice age ... climate colder"; `read_p1` hiện 3 chỗ (đọc, `q1`, từ): đủ trần |
| 06 `vocab.fossil` | **thêm** `q4.q4_skull` (hộp sọ hoá thạch nâu trên đá) | đúng ví dụ "fossil skull"; khác `vocab.skull` (`q2_skull`); 2 chỗ (lựa chọn q4, từ). **Lệch khung**, xem nợ |
| 07 `vocab.species` | **thêm** `read_p4` bài `da-dang-su-song/tim-loai-moi` (hổ và sư tử đứng cạnh nhau) | **không dùng `read_p4` của bài 07** (ngựa mẹ với đàn con mỗi con hơi khác = thay đổi trong một loài, dễ hiểu nhầm với "hai loài"). Hình hổ, sư tử là hai loài khác nhau, đúng ý từ; 2 chỗ (w3 Khởi động, từ), khác lượt |

**Sửa khối `image` ở `07 ### species`:** brief "Dùng lại hình `read_p4` ở bài `da-dang-su-song/tim-loai-moi`", alt EN "A tiger and a lion standing side by side", VI "Hổ và sư tử đứng cạnh nhau" (chép đúng alt bài nguồn). **→ content-editor:** `example` hiện nói "A horse and a zebra are two different species." / "Ngựa và ngựa vằn ..." không khớp hình hổ, sư tử; sửa ví dụ thành "A tiger and a lion are two different species." / "Hổ và sư tử là hai loài khác nhau." (cùng nghĩa, w3 bài đã dạy hai loài này; dùng chữ thật ít thay đổi nhất), hoặc báo tôi nếu muốn giữ ngựa và ngựa vằn (khi đó dùng ảnh ngựa vằn của `da-dang-su-song/vi-sao-xep-nhom` w1, nhưng chỉ có một con ngựa vằn, không có ngựa). Dòng `[CẦN KIỂM]` Equus đổi theo ví dụ.

**`images check` (thư mục chọn ảnh Scientist #5, cache sẵn):** 7 file · lệch khung **1** · `image_small` **0** · `image_reused` **0**.
**Nợ (1):** 06 `vocab.fossil` ← `q4_skull` là hình 4:5 dọc, khung từ vựng 4:3 (lệch ×1,67, giới hạn vocab 1,6): cảnh báo không chặn. Chưa có hình hoá thạch có sẵn khác đúng ví dụ "hộp sọ hoá thạch" ở khung vừa (`q2_skull` đã dùng cho `vocab.skull`; `q4_fern`, `q4_dino_egg` cũng 4:5 và không phải sọ). Cách trả nợ: vẽ một hộp sọ hoá thạch 4:3 riêng cho `vocab.fossil` (ảnh mới giấy cắt, pm cho phép lượt sau), hoặc content-editor đổi ví dụ sang vật hoá thạch trùng khung. **→ content-editor** (brief): khối `### fossil` của 06 giữ "Dùng lại hình `q4_skull`" cho tới khi trả nợ; không sửa gì thêm.
Quét: `same_as` mới trỏ đúng khoá có thật; `validate` chủ đề chỉ còn 5 lỗi `md_id_missing` ở `vocab/3/id` (dev chạy `ids`); 0 khoá thiếu, thừa ở bốn khối mới.

### content-editor vòng 3 S2 (bài 05–07, 09/12, nháp AI)
(content-editor S2 09/12; không Bash, không chạy máy: ký tự và số từ là đếm tay ±5, dev/tester đo lại. Chỉ sửa chữ; ảnh giữ. Dòng tester ghi lúc đọc nên tìm theo chữ trích; file:dòng dưới là bản hiện tại, có thể lệch vài dòng khi S1 sửa `_topic.md`.)

**Lỗi nặng → đã sửa**
- 05 K3/K14 `ice sheet(s)`: gợi ý Câu hỏi mở `hints.1` → "…the water for the thick ice came from." (VI "lớp băng dày ấy"); alt `read_p1`, q1, từ `climate` → "White ice stretching away to the horizon" (7 từ).
- 05 K10 q2_drift: "The land stayed where it was. The sea dropped instead." (không còn "Nothing moved the land").
- 05 K10 Chơi: `arrange_cool` feedback "An ice age is a cold time. What does cold do to snow?"; nhãn `arrange_snow` "Snow stays frozen" · "Tuyết đóng băng" (bỏ "never"), feedback "Snow fell and stayed frozen on land. What kept it frozen?"; `arrange_ice` feedback "Thick ice came from snow that stayed frozen on land." Cách chọn: không thêm vào đoạn hai (đoạn hai sát trần K15 và 245 ký tự), chỉ đổi nhãn/feedback sang chữ đoạn một, hai. `_topic.md` Lộ trình 05 đổi "tuyết không tan" → "tuyết đóng băng".
- 05 K10 w1: "Mammoths had fur, not scales. They came long after the dinosaurs died out." (explanation_correct), "…had fur, not scales, and came much later." (wrong), "…thick fur, not scales. They came much later than dinosaurs." (feedback_true): đúng bài Discoverer *Khủng long* bài 2 ("fur, not scales", "came much later", "long after the dinosaurs died out"); bỏ "furry mammals", "related to elephants".
- 05 K10 q2_swim "Animals walked on dry land that showed up when the sea sank."; q5_river "Moving ice carved the wide valley long ago. A river did not." (bỏ "too wide to swim", "One year is far too short").
- 06 K10 w1 `feedback_true` "Dinosaurs died out long before people came." (Discoverer *Khủng long* bài 1).
- 06 K10 w2: bỏ `ribs`, "No bone wraps around it"; heart "…sits in your chest, far from your skull."; lungs "Your chest holds your heart and lungs, far from your skull."; stomach "Your tummy holds your stomach, for food."; explanation "Your brain is in your head, safe under your skull." (đều chữ Discoverer *Não bộ* bài 1).
- 07 K10/K3 w3 `explanation_correct` "Yes. Tigers and lions are in one small group of close relatives." (bỏ "ancestors"). Designer vòng 2: ví dụ `species` đổi hổ và sư tử cho khớp ảnh `same_as`.
- 07 K10 q4_colours `feedback`: "Colours differ between horses today. The clue must compare horses from different times." (hình `foalFamily` đoạn bốn và feedback không còn mâu thuẫn).
- 07 K8 ý 3: "Every living thing today comes from life long ago." (không thuật ngữ; chung 8 từ với câu đầu đoạn năm, 2 với đoạn một); `ancestor` còn ở đoạn hai.
- 07 K4 đoạn bốn: "After many generations, small differences add up like drops in a cup." · "…cộng lại, như giọt nước làm đầy cốc." Bỏ "their" ở "Parents and young are two generations" và "A group that changes like this evolves" → "Groups that change like this evolve" để cắt ký tự.

**Nhạy cảm (4 góp ý) → đã sửa**
- 07 w1 "to keep warm" → "Thick fur and small ears kept woolly mammoths warm." · "Lông dày và tai nhỏ giữ ấm cho voi ma mút lông xoăn."
- 07 alt `q5_one_animal` "stretching" → "The same animal in two rock layers" · "Cùng một con vật ở hai lớp đá"; brief bỏ "cố vươn". **Nợ → designer:** nếu ảnh hiện có đã vẽ dáng duỗi chân thì vẽ lại dáng đứng thường (chữ không còn gợi, hình thì chưa biết). Cũng đổi câu mẫu Câu hỏi mở "people came last" → "people came very late".
- 06 `arrange_needle` feedback "A tiny needle needs great skill, so it came late" → "People made new kinds of tools later. Is a needle the newest?"
- 06 đoạn ba: "like dogs and cats living in one village" → "like cousins living in one big family" · "Giống như anh chị em họ sống trong một đại gia đình"; thêm "and the others died out" · "các loại khác đã biến mất" để "several kinds of people" đi cùng "đã biến mất". `_topic.md` ghi chú misconception `only_one_kind_of_human` cập nhật.

**Lỗi nhẹ → đã sửa**
- 05 K11 w3: đổi sang "One cold week does not change the climate of a place." (Đúng; `version` 1 → 2, hỏi điều khác); còn 2 câu "định nghĩa → tên" (w2, q3). K12: w2 hint "Think about where ice lies on high mountains."; q5 hint "Think about what could leave long scratches in a hard rock." K13: q1 `explanation_correct` "Yes. It was cold there, so thick ice covered those lands." (q6 giữ = `correction`, miễn K13 theo quyết định pm SK-152). K10 q3: thẻ `grassland` → `plains` (id `q3_grassland` và ảnh giữ; alt "A wide grassy plain under a pale sky"). K11 q5_always: "It has looked the same for ages" · "Nó giữ nguyên dáng đó từ rất lâu". `_topic.md` note `ice_age_whole_earth_frozen` "đoạn ba, bốn" → "đoạn một, bốn".
- 06 K12: w2 hint "Remember where your skull is."; q2 "Think about what part of the body scientists study the shape of."; q5 "Think about what rivers, frost and falling rocks do to stones." K13 q3 "Yes. Each came after the one before, so older things lie deeper." K16: `fact` đoạn bốn → mốc đồng hồ một ngày "On Earth's one-day clock, that is about a minute before the end!" (bỏ "ten times older than our kind", mốc rỗng); thẻ Laetoli thêm "That is long before any cave art!". Đoạn bốn bỏ "many" ở "many neat chips" (EN) và "nhiều" (VI) để cắt ký tự; dấu hiệu "neat chips on both sides" vẫn đủ cho q5.
- 07 K13: q1 "Yes. Fossils in younger rocks show bigger horses, so the oldest were small."; q5 thêm "New layers pile on top, so the higher fossil is younger."; q6 giữ (= `correction`). K11 q4 `instruction` "Pick the right answer or answers." · "Chọn đáp án đúng, một hay nhiều." (chỉ một đáp án đúng). K12 q2 hint "Think about what happens to legs over many generations." K15/K16 đoạn hai bỏ "four front toes" và "Today's horse runs on one toe"; q1 `explanation_correct` và q6 `explanation_wrong` ("early horses were fox-sized") bỏ "four toes".
- **Giữ, có lý do:** 06 q4 hai lựa chọn sai (trứng, dương xỉ): pm nhận biên là nhẹ. 06 "several kinds of people" giữ EN. K2 05 p5 và 07 p5, K5 05 (nối đoạn bằng câu hỏi): để như thiết kế, xin pm nhận (tester xếp nhẹ, góp ý). 07 Chơi capstone dùng mốc bài 1–6: ngoại lệ K10 đã ghi. 06 `vocab.fossil` lệch khung (designer vòng 2): không đổi, chờ designer.

**Ký tự đoạn đổi (EN/VI, đếm tay ±5; ngưỡng EN ≤ 235 khi VI ≥ 235, VI ≤ 240)**
| Đoạn | EN | VI |
| --- | --- | --- |
| 06 p3 | ~206 | ~215 |
| 06 p4 | ~232 (trước ~237) | ~228 (trước ~234) |
| 07 p2 | ~168 (trước ~215) | ~178 (trước ~215) |
| 07 p4 | ~234 | ~230 |
Mọi đoạn khác không đổi. Câu mới ≤ 12 từ: 06 p3 "Today, only our kind is left, and the others died out." 11 · "That is like cousins living in one big family." 9; 07 p4 "After many generations, small differences add up like drops in a cup." 12 · "Groups that change like this evolve." 6; 07 p2 câu cuối 9. Giải thích/gợi ý/feedback mới ≤ 15 từ (dài nhất 13: 07 q4_colours câu hai; 05 `arrange_snow` 11; 07 q5 câu một 11).

**`version` đổi (HEAD + 1):** 05 w3 `1 → 2` (hỏi điều khác). Không đổi nơi khác (chỉ đổi chữ cùng nghĩa); 05 q1, q2, q3, 06 q1, q2, q5, 07 q3, q5 đã tăng từ vòng 1 giữ nguyên, 05/06/07 `new_words` giữ 2.

**`[CẦN KIỂM]` mới:** (1) 07 đoạn bốn: so sánh giọt nước làm đầy cốc (cộng dồn nhỏ thành lớn; không nói mục đích, không chọn lọc tự nhiên); (2) 06 đoạn ba: các loại người cổ như anh chị em họ trong một đại gia đình (họ hàng gần, cùng thời); (3) 06 `fact` đoạn bốn: ba triệu ba trăm nghìn năm ≈ sáu mươi ba giây trên đồng hồ một ngày, "khoảng một phút trước lúc hết ngày"; (4) 06 thẻ Laetoli: dấu chân ba triệu sáu trăm nghìn năm so với tranh hang bốn mươi lăm tới năm mươi mốt nghìn năm; (5) 07 `species`: hổ và sư tử cùng chi *Panthera*, hai loài (thay ví dụ ngựa). Pm cộng vào `docs/cho-duy.md` mục 9.

**Cho dev/tester/designer:** (a) chạy lại `ids` không cần thêm khối; (b) 07 q4 `instruction` đổi chữ: dev grep test gắn "Pick all the right answers" cho bài 07; (c) 05 `arrange_snow` nhãn mới (EN 17, VI 15 ký tự) và `q3_grassland` nhãn "plains": designer kiểm ảnh vẫn đúng; (d) ghép ý chính: đổi ý 3 bài 07 và câu đầu đoạn năm giữ nguyên nên ô ghép giữ [2,4,5] cho 07; dev chạy `--key-points` kiểm 05 ý 1, 07 ý 2; (e) `terms`: bỏ "ancestors" khỏi w3 và ý 3 bài 07, không từ mới nào thêm; K14 tay giữ 05 = 4 (như SK-153: 3 máy), 06 = 4, 07 = 2; (f) các số ký tự trên là đếm tay: đoạn 07 p4 (234) sát 235, nếu máy đo > 235 thì bỏ "a" hoặc "Groups that" ở EN.

### content-editor vòng 3 S1 (bài 01–04, 09/12, nháp AI)
(content-editor S1 09/12; không Bash, không chạy máy: ký tự và số từ là đếm tay ±5, dev/tester đo lại. Chỉ đổi chữ; ảnh giữ. Tìm theo chữ trích; file:dòng là bản hiện tại. `_topic.md` không phải sửa: grep "gas and dust", "băng lan", "ô-xi" ở Lộ trình, misconception, Ranh giới không còn chữ cũ.)

**Lỗi nặng → đã sửa**
- 01 K4 đoạn ba "Each crash, or impact, made heat.": thêm câu đỡ "Rub your hands hard and they warm up too." · "Em xoa mạnh hai bàn tay thì tay cũng ấm lên." (9 từ; `[CẦN KIỂM]` mới). K15 vẫn ba câu sự kiện, hai câu đỡ.
- 01 K10 q5 feedback `q5_star`: "Moon rocks are like Earth's rocks. Rock from Earth became the Moon." (chỉ điều đoạn bốn nói).
- 02 K10 q4 ô-xi: prompt "Which of these gave out the first oxygen, long before any tree grew?" · "…ô-xi đầu tiên, từ rất lâu trước khi có cây?"; đoạn bốn câu hai "Tiny sea life did the same, long before any tree grew." (thứ tự sinh vật tí hon trước, cây sau; `[CẦN KIỂM]` mốc cây gỗ ba trăm tám mươi triệu năm); hint "Think about what lived on Earth before any tree grew." (bỏ "Think of plants"). Lựa chọn `q4_trees` giữ nhãn "Grass and trees", hình giữ (vẫn lựa chọn sai đúng nghĩa: cây có sau). `instruction` đổi "Pick the right answer or answers." (chỉ một đáp án đúng, như S2 làm cho 07 q4) → dev grep test gắn "Pick all the right answers" cho bài 02.
- 04 K4 đoạn ba "The water lost oxygen, and most sea life vanished.": thêm câu đỡ "Fish need oxygen, just like us." · "Cá cũng cần ô-xi như ta." và gộp "hot seas lost oxygen": đoạn ba nay S1 (ý hai) · "…lava and hot gas." · "We call this an eruption." · "Fish need oxygen, just like us." · "Hot seas lost oxygen, so most sea life vanished." (`[CẦN KIỂM]` mới). Cắt: "Gases made the air and seas hot", "The water lost oxygen". q3 nhãn `q3_warm` "Air and seas get hot" → "The seas get hot" · "Biển nóng lên" (khớp "Hot seas").

**Lỗi nhẹ → đã sửa**
- 01: K2 đoạn một bỏ câu "Before Earth, a young Sun was wrapped in gas and dust." (một ý: tuổi); kéo theo `arrange_cloud` nhãn "Gas and dust" → "A cloud of dust" · "Đám mây bụi", `messages.start` bỏ "gas", alt bỏ "gas" (hình giữ); đoạn hai câu "In space," → "Around the young Sun, dust and rock did the same." (nhận "young Sun" ở đây; VI "Quanh Mặt Trời non"). **Nợ → designer:** hình `read_p1` còn Mặt Trời non trong đĩa bụi, chữ đoạn một không còn nói; đổi hình hay pm nhận giữ. K16 thẻ zircon `fact` "Tiny zircon crystals in Australia are almost as old as Earth." (11 từ, bỏ số, mốc "gần bằng tuổi Trái Đất"); mốc "cây già nhất" ở đoạn một giữ (góp ý tester, đổi kéo theo q1 ba chỗ), xin pm nhận. K10 phụ: q2 hint/giải thích/feedback `q2_frozen` "stone" → "heavy things" (đoạn ba nói "Heavy things sink to the bottom of a pond"); q3_cloud "Steam turned into clouds later…", q3_volcano "Volcanoes puff out steam…" (đoạn năm); q6 hint "…and when it cooled."; câu hỏi mở hints.2 "Was there any ocean yet?" và câu mẫu "…and life came much later" (bỏ "living things need water", "liquid water"). K11 q2: đáp án đúng "The rock was melted, so iron could sink" (8 từ; bỏ "heavy"), `q2_crash` "Rocks crashed in hard, so iron moved inward" (cũng có "so"). K12 q3 hint "Think about what made young Earth hot." K13 q1 `explanation_wrong` "Earth is far older than any tree, about four and a half billion years."; q4 `explanation_wrong` "Steam from volcanoes turned into clouds, and rain filled the oceans."
- 02: K15 đoạn ba "Sticky mats trapped sand, layer after layer." (bỏ "and new mats grew on top": ba câu sự kiện); đoạn bốn gộp "gave out" và "built up": "For ages, they gave out oxygen, and it slowly built up." (ba câu sự kiện + một câu đỡ). K10 phụ q1 `explanation_correct` "almost no oxygen"; `q4_shelled` "Animals with shells came later. They breathe oxygen in, not out." K12 q6 hint "Remember the pond water and the first living things." K13 q1 `explanation_wrong` "The land was bare, but tiny sea life built rock mounds."
- 03: K9 ý chính 3 "…fossils usually lie in the same order." · "…thường nằm theo cùng một thứ tự." (câu đầu đoạn năm không đổi; điểm ghép giữ). K6 đoạn hai "Moving rock rarely flips layers upside down." (một mệnh đề, bảy từ). K10 phụ q2: câu "Sea animals with hard, jointed shells lie above the deepest layers. They are {1}." (bỏ "crawled", "seabed"), hint "Remember what lies just above the tiny life.", giải thích "Trilobites lie below dinosaur bones, so they lived earlier."; thẻ `q2_fossils` feedback "These animals are trilobites." K11 `q3_nothing` "We cannot tell which lived first" · "Không biết cái nào sống trước" (bớt tuyệt đối, ảnh sương vẫn đúng). K12 q4 hint "Think about what bones and shells in layers show about the past."; q5 hint "Trilobites lie below dinosaurs in other cliffs. What could be different here?" K13 q4 `explanation_wrong` "Layers keep fossils in order, so they show what lived and which is older."; q5 `explanation_wrong` "The answer is moving rock. Elsewhere trilobites lie below dinosaurs, so these layers were flipped."
- 04: K15 đoạn bốn (ba câu sự kiện + một câu đỡ): bỏ "Another time, Earth grew cold, and ice spread." và "Later" (đồng thời hết K2 hai ý); thêm câu đỡ "A plant in a dark box stops growing, too." · "Cây đặt trong hộp tối cũng ngừng lớn." (`[CẦN KIỂM]` mới); đoạn năm gộp "…spread out, so life came back." (ba câu sự kiện). K12 q2 hint "Think back to the causes of the great extinctions."; q4 hint "Remember the small burrowing animals. What did we call them?"; q5 hint "Follow the food. Think about what each one needs to live." K13 q2 `explanation_correct` "Volcanoes and ice caused some, so a space rock was not the only cause."; q4 `explanation_correct` "Survivors lived on, so they could spread into the empty places."; q6 `explanation_correct` giữ (= `correction`, miễn K13 theo quyết SK-152). K11 `q4_plants`: câu "Some kinds lived on after the disaster. They were {1}, …" (bỏ "Small burrowing animals" để cây không còn vô lý), feedback "Plants stopped growing when dust hid the Sun."; `q4_giants` feedback "Big animals ran short of food after the dust."; `q4_fossils` feedback "Fossils stay in rock. They are not kinds that lived on."; `q5_big` nhãn "A big animal that does not burrow" · "Con vật to không đào hang" (khác `q5_giant`; hình khủng long đứng yên giữ đúng). K9 q1 "One old animal dies" → "One old animal rests alone" · "Một con vật già đứng nghỉ một mình" (hình con voi nghỉ).
- **Giữ, có lý do:** 03 `q4_sound` (hình khủng long há miệng kêu buộc nhãn; "tiếng kêu của khủng long" là điều bé hay nghĩ hoá thạch cho biết → xin pm nhận như 06 q5; nếu không, nợ designer vẽ lại + đổi nhãn). 01 đoạn một mốc "oldest tree" (góp ý). 03 K1 góp ý đoạn ba mở bằng ý chính 2 (tạm chấp nhận, đứng sau câu hỏi "Dừng lại nghĩ").

**Ký tự đoạn đổi (EN/VI, đếm tay ±5; EN ≤ 235 khi VI ≥ 235; VI ≤ 240)**
| Đoạn | EN | VI |
| --- | --- | --- |
| 01 p1 | ~134 (trước ~188) | ~120 (trước ~182) |
| 01 p2 | ~232 (trước ~229) | ~235 (trước ~229) |
| 01 p3 | ~211 (trước ~169) | ~188 (trước ~144) |
| 02 p3 | ~227 (trước ~234) | ~235 (giữ) |
| 02 p4 | ~189 (trước ~185) | ~206 (trước ~190) |
| 03 p2 | ~182 (trước ~189) | ~179 (trước ~187) |
| 04 p3 | ~230 (trước ~229) | ~236 (trước ~236; sát 240, đo lại) |
| 04 p4 | ~205 (trước ~217) | ~208 (trước ~231) |
| 04 p5 | ~217 (giữ) | ~234 (trước ~235) |
Mọi đoạn khác không đổi. Câu mới ≤ 12 từ: 01 p2 "Around the young Sun, dust and rock did the same." 10; 01 p3 9; 02 p3 7; 02 p4 11 và 11; 03 p2 7; 04 p3 11 · 6 · 9; 04 p4 11 · 10 · 9 · 8; 04 p5 12. Giải thích/gợi ý/feedback mới ≤ 15 từ (dài nhất 14: 01 q1 `explanation_wrong` câu hai; 03 q4 `explanation_wrong` câu hai; 02 q1 `explanation_wrong` câu hai 11).

**Ghép ý chính (đếm tay, dev chạy `--key-points`)**: câu đầu đoạn đổi chỉ 01 p2 (giữ "First, under a bed, bits of dust stick together into fluffy balls."), 04 p4 (câu đầu mới "A space rock hit, and dust hid the Sun for months." chung "space, rock" = 2 với ý hai, so p3 = 7; không chung với ý một, ba); 02 p4 và 04 p3, p5 câu đầu giữ nguyên; 03 ý 3 thêm "usually" (không làm yếu). Ô ghép [2,3,5] cả bốn bài như cũ.

**`version` đổi:** không đổi khối nào (mọi khối đổi nghĩa đã tăng ở vòng 1: 01 q2, q4, q5; 02 q2, q4, q5, `new_words`; 03 q2–q5, `new_words`; 04 q4, q5, `open`). Đổi chữ cùng nghĩa giữ: 01 q1, q3, q6, `open` (hints.2, câu mẫu: cùng ý hỏi, đáp án); 02 q1, q6; 03 q1…; 04 q1, q2, q3, Chơi. Dev kiểm `git diff` nếu HEAD khác.

**`[CẦN KIỂM]` mới:** (1) 01 đoạn ba: xoa mạnh hai bàn tay thì ấm, giống va chạm toả nhiệt; (2) 02 đoạn bốn: "long before any tree grew" (sinh vật tí hon thải ô-xi sớm hơn cây gỗ đầu tiên rất nhiều); (3) 04 đoạn ba: cá cần ô-xi như người (cá lấy ô-xi hoà tan trong nước, nước ấm giữ ít ô-xi hơn); (4) 04 đoạn bốn: cây trong hộp tối ngừng lớn, giống bụi che Mặt Trời. Pm cộng vào `docs/cho-duy.md` mục 9.

**Cho dev/tester/designer:** (a) 01 K14 tay: bỏ "gas" khỏi đoạn một không đổi từ mới; `young Sun` không phải thuật ngữ. 02: `tree` thêm vào đoạn bốn là từ thường. Không từ in đậm đổi; `terms` không cần đổi so SK-153 (01 = 2, 02 = 4, 03 = 2, 04 = 3), dev chạy lại kiểm. (b) 02 q4 `instruction` đổi (grep test). (c) Ảnh: 01 `arrange_cloud` alt; 04 `q3_warm` nhãn; 04 `q5_big` nhãn; 03 `q3_nothing` nhãn: designer kiểm hình còn khớp (đều khớp theo chữ tôi đọc: sương che lớp, khủng long đứng yên, bờ biển cam). Nợ: 01 `read_p1`; 04 `read_p4` (nửa trên băng; chữ đoạn bốn bỏ băng). (d) Chơi 01 `arrange_cloud` chữ đổi cùng nghĩa (đám mây bụi): `version` Chơi giữ. (e) 04 q3 `q3_erupt` brief/alt còn "lava" (chữ đoạn có "lava and hot gas": khớp).

### designer vòng 3 (09/12)
(designer 09/12) Không `images fetch`/`build`/`tts`; chỉ sửa khối ảnh, JSON chọn ảnh, mã `bai4.mjs`, `bai6.mjs`, SVG/JPEG.
- **04 `read_p4`: vẽ lại.** Bỏ nửa băng; một khung 3:2: trời tối, vệt đá vũ trụ rơi, Mặt Trời mờ sau bụi xám, đất xám với vài bụi cây thấp, không con vật. Khớp chữ đoạn bốn (đá đâm, bụi che nắng, cây ngừng lớn). Brief, `alt` (EN "A space rock falling and dust hiding the Sun" · VI "Đá vũ trụ rơi và bụi che Mặt Trời") và `title` đổi theo. **→ content-editor/pm:** alt hình `read_p4` ở file khác trỏ tới nó nếu có (q2 dùng hình riêng, không ảnh hưởng).
- **07 `q5_one_animal`: giữ.** Mở hình: cùng một con thằn lằn nhỏ, dáng đứng bình thường (chân thẳng, đầu ngang), ở hai lớp đá, không duỗi, không vươn. Không gợi "tự kéo dài". Brief, alt hiện tại khớp.
- **06 `vocab.fossil`: hết lệch khung.** Vẽ bản 4:3 (hộp sọ hoá thạch nâu như `q4_skull`, nằm giữa phiến đá be), hàm `vocabFossil` trong `bai6.mjs`, file `own/…con-nguoi-xuat-hien.vocab.fossil.jpg` 1024×768; JSON `vocab.fossil` đổi từ `same_as` sang `own` (`drawn`, không giấy phép). Brief khối `### fossil` đổi sang "[hình vẽ]", alt giữ; khớp ví dụ "fossil skull". `q4_skull` nay chỉ còn một chỗ.
- `images check`: Scientist #5 7 file · lệch khung **0** · `image_small` 0 · `image_reused` 0; Discoverer #9 7 file · 0 · 0 · 0 (dev báo số chính thức).


### tester rubric vòng 2 (09/12)
(tester 09/12; đọc lại mọi chữ đổi ở vòng 2, 3 trên bản file lúc đọc, dòng `file:n` theo bản đó; không sửa `content/`, không `build`/`tts`/simulator. Chạy chỉ đọc: `terms` Scientist #7 = 2·4·2·3·3·4·2, 0 bài vượt trần; `validate --key-points` ghép ý chính 05, 06, 07 đều có ô hơn ≥ 2 điểm. Grep chữ cấm trong chữ bé đọc (kill, giết, doom, destroy, chết thảm, climate change, biến đổi khí hậu, endangered, nguy cấp, from monkeys, từ khỉ, wanted, muốn, primitive, advanced, smart, thông minh, tiến bộ, giỏi hơn, ladder, thang, săn, cắn, hunt, ice sheet, ammonite, cúc đá, ribs, "to keep warm", "stretching" kéo dài cổ): **0**.)

**Kết luận: KHÔNG ĐẠT, chỉ vì 1 lỗi nặng mới (2 chỗ, mỗi chỗ một câu feedback).** 16 lỗi nặng vòng 1 (trừ mục pm đã nhận) và 4 góp ý nhạy cảm: **đã sửa đúng cả**. Không lỗi nặng mới nào từ chữ vòng 3.

**Đã kiểm, sửa đúng (để vòng sau khỏi soi lại)**
- 01 K4 đoạn ba (`01:186`) "Rub your hands hard and they warm up too." đúng ở điểm "chuyển động mạnh bị cản thì nóng"; không suy ra điều sai đáng kể (xoa tay là ma sát, va chạm thiên thạch là đập; câu sau không nói khác, góp ý, không đòi sửa). 01 q5 `q5_star` feedback (`01:541`) "Moon rocks are like Earth's rocks. Rock from Earth became the Moon." chỉ dùng điều đoạn bốn nói. Zircon `fact` (`01:685`) 11 từ, có mốc.
- 02 K10 q4 (`02:460`, `02:467`, `02:200`): đoạn bốn nay nói "Tiny sea life did the same, long before any tree grew"; chỉ một đáp án đúng; hint không còn "Think of plants".
- 04 K4 đoạn ba (`04:186`): có câu đỡ "Fish need oxygen, just like us." trước "Hot seas lost oxygen, so most sea life vanished." (xem lỗi nhẹ 2); luật nhạy cảm đạt (mức loài, "vanished", không cảnh chết).
- 05: `ice sheet` còn 0 ở chữ bé đọc, alt đã là "White ice stretching away to the horizon"; q2_drift (`05:547`) "The land stayed where it was. The sea dropped instead."; Chơi `arrange_cool/snow/ice` feedback chỉ dùng "snow stayed frozen on land" của đoạn một, hai; w1 chỉ "fur, not scales", "came much later"; q2_swim, q5_river chỉ điều đoạn nói. K11 w3 đã đổi, còn 2 câu "định nghĩa → tên".
- 06: w1 `feedback_true` "Dinosaurs died out long before people came."; w2 bỏ `ribs`, chỉ chữ bài *Não bộ*; đoạn bốn có dấu hiệu đá đẽo ("neat chips on both sides") cho q5; 06 `fact` đoạn bốn đúng tỉ lệ (3,3 triệu năm trên 4,54 tỉ năm x 86 400 s ≈ 63 giây).
- 07: w3 hết `ancestors`, khớp bài 08 *Đa dạng sự sống* (bài 08 có đúng "Tigers live in Asia and most lions live in Africa", `genus` = nhóm nhỏ họ hàng gần); q4_colours (`07:493`) không còn mâu thuẫn đoạn bốn; ý 3 (`07:32`) không thuật ngữ; q4 `instruction` "Pick the right answer or answers." (chỉ một đáp án đúng).
- Nhạy cảm (4 góp ý): `07` w1 "Thick fur and small ears kept woolly mammoths warm." (hết "to keep warm"); alt `q5_one_animal` "The same animal in two rock layers" (hết "stretching"); `06` `arrange_needle` "People made new kinds of tools later. Is a needle the newest?" (hết "great skill"); `06` đoạn ba "like cousins living in one big family" + "the others died out" (không đặt người cạnh con vật, không "hơn/kém"). Ví dụ "anh chị em họ": đúng ở điểm "họ hàng gần, cùng thời", không gợi điều sai; chấp nhận. "Cây trong hộp tối", "giọt nước làm đầy cốc": xem lỗi nhẹ 3, 5.

**Lỗi nặng mới (cần vòng 4)**
1. **K10 (feedback sai dữ kiện) + nhạy cảm · 06 q6 `feedback_true`** `06-con-nguoi-xuat-hien.md:641` "Some old skulls differ from ours. Those people lived at the same time as us." (VI `:642` "Những người ấy từng sống cùng thời với ta."). Bé chọn "Yes" (chỉ một loại người) nhận câu này; "at the same time as us" đọc thành **bây giờ**, mâu thuẫn đoạn ba ("Today, only our kind is left") và `explanation_correct` ngay trên ("Only our kind is left"); lại dễ nghe như còn nhóm người khác ngày nay (luật bài 06). Đoạn ba nói đúng là "Some lived at the same time as people like us" (cùng thời với loại người của ta, trong quá khứ). Hướng sửa: "Some old skulls differ from ours. Those people lived long ago, alongside our kind." (VI "…từng sống rất xưa, cùng thời với loại người của ta").
2. **Cùng lỗi · 07 w2 `feedback_false`** `07-sinh-vat-thay-doi-qua-thoi-gian.md:84` "Some old skulls look different from ours, yet those people lived at our time." (VI cùng nghĩa). Hướng sửa như trên: "…yet those people lived long ago, alongside our kind."

**Lỗi nhẹ cần vòng 4 (nên sửa cùng lượt, mỗi chỗ một câu)**
1. K11/K12 · 02 q4 `:460` "Which of these gave out the first oxygen, long before any tree grew?": cụm "long before any tree grew" tự loại `q4_trees` "Grass and trees" (`:485`), lựa chọn sai không còn là ý bé nghĩ thật. Hướng: hỏi "Which of these gave out the first oxygen?" (đoạn bốn đã nói thứ tự), để cụm "trước khi có cây" ở giải thích.
2. K4 · 04 đoạn ba `:186` "Fish need oxygen, just like us." Thiếu "trong nước": bé có thể hiểu cá thở ô-xi trong không khí như ta, rồi "Hot seas lost oxygen" không có chỗ bám. Hướng: "Fish need oxygen in the water, as we need it in the air." (≤ 12 từ; cắt chỗ khác cho ≤ 235 EN, VI ≤ 240; đã có `[CẦN KIỂM]`).
3. K4/đúng dữ kiện · 04 đoạn bốn `:198` "A plant in a dark box stops growing, too." Cây mầm trong tối vẫn mọc vống một thời gian (bé từng trồng giá đỗ trong tủ sẽ thấy); điểm cần so là "không nắng thì cây không làm ra thức ăn" (đúng như w1). Hướng: "A plant in a dark box cannot make food, too." hoặc "…soon stops growing". 
4. K6 · 04 `:198` câu đầu "A space rock hit, and dust hid the Sun for months." và `:210` "Some kinds lived on after each extinction, and slowly new kinds appeared." hai mệnh đề nối "and" (luật K6: là hai câu). Tách hoặc bỏ "and".
5. K4 (khác thật chưa nói) · 07 đoạn bốn `:216` "small differences add up like drops in a cup." Giọt nước giống nhau và cùng một hướng, cốc có đáy "đầy"; khác biệt thật ngẫu nhiên, không có đích (VI "làm đầy cốc" nghe như có mức phải tới). pm đã nhận; xin thêm một dòng `>` ghi chỗ khác (K4: "chỗ so sánh khác thật thì ghi lý do giữ") hoặc đổi "làm đầy cốc" thành "góp thành một cốc nước".
6. K12 · 07 q2 hint `:379` "Think about what happens to legs over many generations." gần như nói đáp án (chân ngắn dần); 06 q5 hint `:566` "Think about what rivers, frost and falling rocks do to stones." liệt kê đúng ba lựa chọn sai. Hướng: 07 "Think about the oldest whale fossils first."; 06 "Think about which clue needs a plan."
7. K13 · 06 q3 `explanation_correct` `:457` "Each came after the one before, so older things lie deeper." (câu hỏi xếp sự kiện theo thời gian, không phải theo lớp đá; "so… lie deeper" không theo từ vế trước). Hướng: "Each came after the one before, so we put the oldest first."
8. K10 phụ · 05 Câu hỏi mở `sample.en` "Land bridges joined many islands to the mainland": đoạn hai chỉ nói "Dry land then joined two shores"; đoạn bốn "land bridges to new lands". Đổi "many islands to the mainland" thành "lands that the sea splits today".
9. Góp ý (nhạy cảm, không bắt buộc) · 06 `:258` "Think about which find is the simplest to make." / thẻ `arrange_pebble` "the simplest tool of all": "simplest" nghe như người xưa kém; đổi "the oldest kind of tool" ("công cụ cổ nhất").

**Chưa kiểm:** `tts`, `build`, simulator, ảnh thực (chỉ đọc `alt`); VI của mọi câu chỉ đọc lẫn với EN ở các chỗ trích, không chấm K7 lại cả bài.

### dev pha A2 (09/12; Scientist #5 + nợ SK-147; chưa `tts`, chưa `build`, chưa `images fetch`, không đụng `apps/ios`)
(dev 09/12) HEAD `1609111` (có SK-150, SK-153), cây làm việc sau vòng 3 và designer vòng 3. Không sửa chữ `content/` (chỉ `ids`). Đầu ra ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk150-152/phaA2/` (`validate-*.txt`, `terms-*.txt`, `para-sci7.txt`, `version-*.txt`, `images-check-*.txt`).

**1. `ids` (một lần, cả hai chủ đề lô 7):** 5 id mới trong 5 file: `02:676` `cell`, `03:823` `fossil`, `05:829` `climate`, `06:717` `fossil`, `07:681` `species`; `06` `skull` (`d9565f5f`) giữ từ pha A; Discoverer không id mới (`cloud` bài 06 có từ pha A). `id:` đổi/xoá so HEAD: chỉ `ancient` (02), `ammonite` (03), `ice_sheet`, `tusk` (05), `braincase`, `brow_ridge`, `hand_axe` (06), `descendant`, `hoof` (07) bị bỏ, khớp danh sách bỏ có lý do; không id nào ngoài danh sách. Hai bài nợ SK-147: không đổi id.

**2. `validate --min-app-version 0.4.0 --key-points`: toàn kho 0 lỗi** (732 cảnh báo, HEAD 782; `read_paragraph_chars` 14 → 9, `image_reuse_target_missing` 7 → 6, `rubric_term_ceiling` 55 → 52, `age_words_en` 14, `hint_too_long` 6, `alt_words_en` 15, `key_point_picture` 33 không đổi: không cái nào ở lô 7). Chủ đề Scientist #5: 0 lỗi, 9 cảnh báo, **không** `rubric_*`, `read_paragraph_chars`, `age_words_en`, `hint_too_long`, `hint_names_position`, `alt_words_en`, `open_response_point_words`, `key_point_picture`, `image_reuse_target_missing` (pha A: 10 `rubric_*` + 4 mã mới → 0). Còn: `md_needs_check` (07 còn 11 dòng `[CẦN KIỂM]`) và **`experiment_material_count` `05-thoi-ky-bang-ha.md:337`** (5 món, như HEAD; ghi chú ngay dưới `## Thí nghiệm` giữ lý do "thiếu món nào cũng không làm được", không phải lỗi mới). Nợ SK-147: `da-dang-su-song/03` 0 cảnh báo ngoài `md_needs_check`; **`05-vi-sinh-vat.md:201` `rubric_term_ceiling` K14 = 5** (`microorganisms`, `cell`, `bacteria`, `microscope`, `bacterium`): **giống HEAD `1609111`** (pha A ghi 2 vì lúc đó còn thứ tự học cũ; SK-153 làm lộ ra), không do chữ nợ; chữ nợ không đổi từ. → pm: nhận như nợ lô 6 hay ghi A5.

**3. K14 máy (`terms`; trần 4), theo thứ tự học đúng (SK-153)**
| Bài | `topic` (mặc định) | `--unbold group` | từ (mặc định) |
| --- | --- | --- | --- |
| 01 | 2 | 2 | impact, steaming volcanoes |
| 02 | 4 | 4 | stromatolites, many-celled, sponges, layered mounds |
| 03 | 2 | 2 | trilobites, fossil record |
| 04 | 3 | 3 | disaster, mass extinction, eruption |
| 05 | 3 | **4** | ice age, sea level, land bridge (+ `traps` ở `:624`, từ thường, đã dạy `trai-dat-dang-nong-len/02`) |
| 06 | 4 | 4 | early humans, stone tools, skull, chipped pebble |
| 07 | 2 | 2 | ancestor, evolve |
Khớp quyết pm 2·4·2·3·3·4·2 (05 `--unbold group` 4 vì `traps`). Không bài vượt trần; `cell`, `climate`, `fossil`, `species` (khối từ vựng mới) đều "đã gặp", K14 không tăng. Ngoài lô so bản HEAD `1609111`: Scientist chỉ **`trai-dat-dang-nong-len/03` 3 → 5 (`sea ice`, `glaciers`; vượt trần 4)** (HEAD hai từ đã gặp ở `lich-su` 05 `ice sheet`/`glacier`, nay bỏ); `da-dang-su-song` giữ nguyên (03 = 4, 05 = 5 như HEAD); số bài Scientist vượt trần 13 → 11 (lô 7 hết 02, 05, 06 vượt). Discoverer: `anh-sang-bong-va-cau-vong/04` 4 → 3 (`blurry` đã gặp; giảm); Explorer không đổi. → pm: ghi nợ `trai-dat-dang-nong-len/03` (đã nhận ở Quyết định "Ngoài lô").

**4. Ký tự đoạn (code point, bỏ `**` và `{key}`)**
| Bài | EN (5 đoạn) | VI (5 đoạn) |
| --- | --- | --- |
| 01 | 133/233/211/216/218 | 119/235/189/233/234 |
| 02 | 206/230/227/191/222 | 206/233/234/206/210 |
| 03 | 215/179/169/232/226 | 211/175/167/**242**/231 |
| 04 | 131/223/230/205/225 | 128/234/232/212/233 |
| 05 | 221/233/192/171/206 | 237/211/184/175/219 |
| 06 | 230/207/206/231/176 | 227/230/216/226/204 |
| 07 | 199/168/189/234/180 | 229/182/204/229/190 |
Không đoạn EN > 235 khi VI ≥ 235 (sát nhất: 01 đoạn 2 EN 233 / VI 235; 05 đoạn 1 VI 237, EN 221); không EN > 245; không > 260. **Chỉ một đoạn vượt: `03-doc-lich-su-trong-lop-da.md:234` đoạn 4 VI 242 (> 240, ≤ 245).** Sát trần: 07 đoạn 4 EN 234 (VI 229), 04 đoạn 2 VI 234, 01 đoạn 4/5 VI 233/234. Nợ SK-147: `da-dang-su-song/03` đoạn 4 EN **233**, VI **214** (cả năm đoạn EN 216/225/229/233/216, VI 217/235/233/214/234); `05` EN 207/181/240/219/226, VI 217/196/221/240/230 (đoạn 3 EN 240 nhưng VI 221, không đoạn nào > 245), không đoạn nào vượt luật.

**5. Ghép ý chính (`--key-points`; gap = điểm ô chọn trừ ô cao kế)**
| Bài | ô ghép | gap ý 1, 2, 3 | `QuizWaveOneTests.swift` |
| --- | --- | --- | --- |
| 01 | [2,3,5] | 3, 2, 3 | 814 khớp |
| 02 | [2,4,5] | 2, 2, 2 | 815 khớp |
| 03 | [2,3,5] | 2, 3, **1** | 816 khớp |
| 04 | [2,3,5] | 4, 4, 3 | 817 khớp |
| 05 | [1,3,5] | 2, 2, 5 | 818 khớp |
| 06 | [1,3,4] | 2, 5, 3 | 819 khớp |
| 07 | [1,4,5] | 2, 2, 5 | 820 khớp |
→ **ios-dev: Scientist #5 không đổi dòng nào (814–820 đã trùng máy).** Không hoà (gap 0) và không `key_point_picture`; vòng 3 đã gỡ các hoà ở pha A (02 ý 2, 07 ý 1, 04 ý 3). Còn **một gap 1: `03` ý 3** (ô 5 hơn ô 2/ô 3 một điểm; chung `sam`, `order`; E vòng 3 đổi ý 3 và thêm "usually"): không đổi ô ghép, nên nâng lên ≥ 2 ở vòng 4 nhỏ nếu làm được bằng chữ. Nợ SK-147: `da-dang-su-song/03` [1,3,5] gap 2, 3, 5 khớp dòng 805; `05` [1,3,5] gap 4, **1**, 6 khớp dòng 807 (ý 2 sát, test đã ghi "weak").

**6. `version` và `id:`** (`git diff HEAD`, từng khối): **không khối nào vượt HEAD + 1** (không `>HEAD+1`, không giảm). Khối đã tăng (HEAD + 1): 01 q2, q4, q5; 02 `new_words`, q2, q4, q5; 03 `new_words`, q2, q3, q4, q5; 04 q4, q5, `open`; 05 `new_words`, w3, q1, q2, q3; 06 `new_words`, q1, q2, q5; 07 `new_words`, q3, q5. **Đổi nghĩa chữ mà chưa tăng (pm/E quyết, cái nào cùng nghĩa thì giữ):**
- `06` Chơi `arrange` v1: **khoá thẻ đổi** (`arrange_hand_axe` → `arrange_shaped_stone`, nhãn "Hand axe" → "Shaped stone", ô `arrange_s4` đáp án theo) mà `version` giữ 1 → nên tăng lên 2 (khoá thẻ là dữ liệu bài).
- `05` w2 Khởi động v1: điều hỏi đổi từ gọi tên ("Which of these is a glacier?") sang tả ("a huge mass of ice that slides slowly downhill"), nhãn sai "An iceberg at sea" → "Ice floating at sea": cùng đáp án, đề nên cân nhắc tăng 1 → 2.
- Còn lại chỉ đổi lời cùng nghĩa, giữ: `03` q1 ("lower" → "bottom"), `04` q1/q3/q6 (nhãn "die" → "vanish", "Air and seas get hotter" → "The seas get hot"…; đáp án và thứ tự y nguyên), `05` q5 nhãn `q5_always`, Chơi 01 `arrange_cloud`, 04 `arrange_few`, 05 `arrange_snow`/`arrange_ice`, `06` q3/q4 (nhãn `q4_hand_axe` "A stone hand axe" → "A stone shaped on both sides", `q4_footprints`), `07` w1, w2, q4 (đổi `instruction` thành "Pick the right answer or answers." + "a very long time"; đáp án y nguyên), ba `open` (`sample`). Nợ SK-147: `03` `read_p4` text và `q4_slug` `label.vi` ("sên" → "sên trần") đổi, `version` giữ (cùng nghĩa); `05` không đổi gì ở khối có `version`.

**7. Test iOS gắn chữ lô 7 (`apps/ios`, chỉ đọc):** **không test nào gắn chữ trẻ đọc, nhãn thẻ hay khoá ảnh đã đổi**: grep `Pick all the right answers` chỉ ra `TestContent/scientist/fixture-scientist-blocks/01-fixture-scientist-blocks-lesson.json:875` (fixture riêng, không phải 02 q4 hay 07 q4); `A cloud of dust`, `Gas and dust`, `plains`, `arrange_cloud`, `q5_big`, `q3_warm`, `arrange_hand_axe`, `q1_300k`, `q4_gone`, `ammonite`, `tusk`, `braincase`, `vocab.degree/droplet/mist`, `Snow never melts`, `q2_blue`, `q3_rocks`, `q3_cloud`…: 0 dòng (`TestContent/discoverer/fixture-discoverer-arrange/01-…json:385` "Grass and trees" là fixture, không liên quan). Chỗ test dính lô: `QuizWaveOneTests.swift:723–729, 805, 807, 814–820` (xem mục 5 và SK-152), `SK108ScientistTopic7UITests.swift:44–55` (bài 5 `row`, đồ thí nghiệm `glass_jar, cup, water, ice, sticky_tape`, bài 7 `axis` còn ô trống: nội dung hiện **khớp**), `SK117DiscovererPlayUITests.swift:153–154` (Discoverer bài 6 `stack` có `background_image`: **khớp**), `ContentPackTests.swift:121–122` (7 bài), `OnboardingTests.swift:529`. Khoá ảnh đổi/gỡ (cho ios-dev biết, không test nào dùng): 01 `q2.q2_moon`→`q2_crash`, `q4.q4_plants/q4_snow`→`q4_iron/q4_moon`; 02 `q2_crystals/icebergs/volcanoes`, `q4_volcano`, `q5_volcano` → `q2_cells/mats/sponges`, `q4_trees`, `q5_sponges`, `vocab.cell`; 03 `q2_ammonites/jellyfish/sponges` → `q2_dinosaurs/fossils/mammals`, `q3_fern_first/fish_first` → `q3_mammals_first/trilobites_first`, `q4_gone` → `q4_older`, `vocab.ammonite` → `vocab.fossil`; 04 `q5_hunter/sea_reptile` → `q5_big/q5_plant`; 05 `q3_tusk` → `q3_grassland`, `vocab.ice_sheet/tusk` → `vocab.climate`; 06 `arrange_hand_axe`, `q1_300k/300m`, `q2_braincase/brow_ridge`, `q5_hand_axe`, `vocab.braincase/brow_ridge/hand_axe` → `arrange_shaped_stone`, `q1_last_seconds/q1_middle`, `q2_dinosaur/q2_skull`, `q5_shaped`, `vocab.skull`, `vocab.fossil` (hình vẽ riêng 4:3); 07 `q3_descendants`, `q5_descendant`, `vocab.descendant/hoof` → `q3_layers`, `q5_group`, `vocab.species`. Ảnh `own/…con-nguoi-xuat-hien.*` cũ bị xoá khỏi cây (`git status` D) và 26 file mới chưa theo dõi: designer/pm gom commit.

**8. `images check` Scientist #5:** 7 file · lệch khung **0** · `image_small` **0** · `image_reused` **0** (`places_in_lesson` 0, `option_and_card` 0, `twice_in_run` 0). `vocab.fossil` bài 06 đã xong (hình vẽ riêng `own/…vocab.fossil.jpg`, 4:3, hết lệch khung ×1,67).

**Phải sửa trước TTS (vòng 4 nhỏ), tổng kết:** (a) `03:234` đoạn 4 VI 242 → ≤ 240; (b) `06` Chơi `arrange` và `05` w2: tăng `version` hoặc ghi lý do giữ; (c) `03` ý 3 nâng gap 1 → 2 (nhẹ, tuỳ chọn); (d) `da-dang-su-song/05` K14 5 (như HEAD, nợ nhẹ). Không lỗi chặn nào.

### content-editor vòng 4 (09/12, nháp AI)
(content-editor 09/12; chỉ đổi chữ `content/`; đọc lại từng chỗ ngay trước khi Edit; không chạy lệnh, không `tts`; số ký tự đếm tay theo hiệu so với số máy của dev pha A2, máy đếm lại ở pha A3. Dòng `file:n` theo bản trước vòng 4, tìm theo chữ.) Đường dẫn gốc `content/scientist/lich-su-trai-dat-va-su-song/`.

**SK-151 nặng (2)**
- `06-con-nguoi-xuat-hien.md` q6 `feedback_true`: "Some old skulls differ from ours. Those people lived **long ago, alongside our kind**." (6 + 8 từ) · VI "…Những người ấy từng sống **rất xưa, cùng thời với loại người của ta**."
- `07-sinh-vat-thay-doi-qua-thoi-gian.md` w2 `feedback_false`: cùng chữ như trên (tách "yet" thành hai câu: 6 + 8 từ, hết 16 từ); VI cùng ý. Không còn "same time as us" / "at our time" ở hai chỗ.

**SK-151 máy**
- `03-doc-lich-su-trong-lop-da.md` đoạn 4 VI: "Mỗi lớp đá giữ **xương và vỏ riêng** của nó." (bỏ "những chiếc"): 242 → khoảng 230. EN không đổi (232).
- `version`: `06` Chơi `arrange` 1 → 2; `05` w2 1 → 2. (Cả hai = HEAD + 1; khối khác không đụng.)
- Tuỳ chọn `03` ý 3 gap 1 → 2: **không làm** (cần đổi ý chính, ngoài phạm vi chữ; gap 1 vẫn khớp test, không hoà).

**SK-151 nhẹ**
- `02-su-song-dau-tien.md` q4: `prompt` "Which of these gave out the first oxygen?" (bỏ "long before any tree grew"; VI cùng ý); `explanation_correct` "Yes. Tiny sea life used sunlight and gave out oxygen, long before trees." (13 từ; VI "…từ rất lâu trước khi có cây."). `hint` giữ.
- `04-nhung-lan-tuyet-chung-lon.md` đoạn 3: "Fish need oxygen in water." (EN) · "Cá cần ô-xi trong nước." (VI); bỏ "just like us" vì thêm so sánh "như ta cần không khí" làm VI vượt 240 (ghi lý do ở dòng `>`). EN khoảng 225, VI khoảng 231.
- `04` đoạn 4: tách "A space rock hit. Dust hid the Sun for months." (VI "Một khối đá vũ trụ đâm xuống. Bụi che Mặt Trời nhiều tháng."); "A plant in a dark box stops growing, too." → "In a dark box, a plant cannot make food." (VI "Cây trong hộp tối không làm ra được thức ăn."; nói đúng điều cần so, có `[CẦN KIỂM]` mới ở dòng `>`). EN khoảng 200, VI khoảng 215.
- `04` đoạn 5: tách "Some kinds lived on after each extinction. Slowly, new kinds appeared." (7 + 5 từ; VI "…vẫn sống tiếp. Loài mới dần xuất hiện."). EN khoảng 222, VI khoảng 230. Câu đầu ý ba vẫn chung Some, kinds, lived, on, new, kinds, slowly, appeared.
- `07` đoạn 4: **không đổi chữ**; thêm dòng `>` "K4 giữ có lý do" (giọt nước giống nhau, cùng hướng, cốc có mức đầy; khác biệt thật ngẫu nhiên, không có đích; "No one animal changes to fit its home" đã đứng cạnh; đổi VI sang "góp thành một cốc nước" làm đoạn vượt 240). pm đổi ý thì báo.
- `07` q2 `hint`: "Think about the oldest whale fossils first." · "Em nghĩ tới hoá thạch cá voi cổ nhất trước."
- `06` q5 `hint`: "Think about which clue needs a plan." · "Em nghĩ xem dấu vết nào cần có kế hoạch."
- `06` q3 `explanation_correct`: "Yes. Each came after the one before, so we put the oldest first." · "…nên ta xếp cái cổ nhất lên đầu."
- `05-thoi-ky-bang-ha.md` Câu hỏi mở `sample`: "…Land bridges joined **lands that the sea splits today**, and mammoths walked across." · VI "Cầu đất nối **những vùng đất mà ngày nay biển ngăn cách**, và voi ma mút đi bộ sang."
- `06` "simplest": Chơi `messages.start` "Think about which find is the oldest kind of tool." · "Em nghĩ xem đồ vật nào là loại công cụ cổ nhất."; thẻ `arrange_pebble` `feedback` "A chipped pebble is the oldest kind of tool. Where do the oldest lie?" · "Hòn cuội ghè là loại công cụ cổ nhất. Đồ cổ nhất nằm ở đâu?". Hết "simplest" trong cả chủ đề (grep 0).

**SK-152** (`content/discoverer/nuoc-doi-dang/`)
- `05-nuoc-bay-hoi.md` q6 `hint`: "Think about the air above the drying puddle." · "Em nghĩ tới không khí phía trên vũng nước đang cạn nhé."
- `02-khong-khi-o-quanh-ta.md` q4: `explanation_correct` "Yes! Water needs room. Air bubbles out as water comes in." (3 + 7 từ) · "Đúng rồi! Nước cần chỗ. Không khí sủi bọt ra khi nước vào."; `explanation_wrong` "Air bubbles out as water fills the shell." · "Không khí sủi bọt ra khi nước vào đầy vỏ ốc." (hết "first"/"before"; khớp ví dụ hai "as").
- `04-nong-len-lanh-di.md` q3 `instruction`: "Pick the right answer or answers." · "Chọn đáp án đúng, một hay nhiều." (cùng VI với Scientist 02 q4, 07 q4). Chưa Discoverer nào có chữ này trước, nên đây là lần đầu ở nhóm.
- Ví dụ ba ô Zero degrees (K2 nhẹ): pm đã nhận, giữ; `04:193` đã có dòng `>` cầu nối, không đổi.

**SK-147** (`content/scientist/da-dang-su-song/03-dong-vat-khong-xuong-song.md`)
- `q4_slug` `feedback.vi`: "**Con sên trần** mềm khắp người và không có chân có khớp."
- Đoạn 4: tách câu ba (K6): "Snails have soft bodies and shells. Slugs have no shell." · "Ốc có thân mềm và vỏ. Sên trần không có vỏ."; dòng `>` ghi lại đúng: sáu câu chín · năm · sáu · bốn · tám · bảy từ, câu dài nhất là câu một (chín từ), dòng cũ "mười một từ (câu một)" sai (mười một từ là câu ba cũ). EN khoảng 229, VI khoảng 210 (dev đo 233 / 214 trước vòng).

**Bảng ký tự đoạn đổi (code point, đếm tay theo hiệu; máy đếm lại pha A3)**
| Đoạn | EN trước → sau | VI trước → sau | Luật |
| --- | --- | --- | --- |
| Scientist #5 `03` đoạn 4 | 232 → 232 | 242 → ~230 | VI ≤ 240 đạt |
| `04` đoạn 3 | 230 → ~225 | 232 → ~231 | EN ≤ 235 đạt |
| `04` đoạn 4 | 205 → ~200 | 212 → ~215 | đạt |
| `04` đoạn 5 | 225 → ~222 | 233 → ~230 | đạt |
| SK-147 `da-dang-su-song/03` đoạn 4 | 233 → ~229 | 214 → ~210 | đạt |
Mọi câu đoạn đổi ≤ 12 từ; mọi câu giải thích, gợi ý, phản hồi đổi ≤ 15 từ (Discoverer ≤ 10 từ: câu dài nhất 7 từ). `text.vi` không `**`; `id:` giữ.

**`version` đổi:** `06` Chơi `arrange` 1 → 2; `05` w2 1 → 2. Không khối nào khác.

**Chuỗi đổi cần TTS (sau vòng này)**
- EN và VI: `03` p4 (chỉ VI), `04` p3, p4, p5 (cả hai), `06` q6 `feedback_true`, `07` w2 `feedback_false`, `06` q5 `hint`, `06` q3 `explanation_correct`, `06` Chơi `start` và `feedback` thẻ `arrange_pebble`, `07` q2 `hint`, `02` q4 `prompt` và `explanation_correct`, `05` Câu hỏi mở `sample`.
- Discoverer: `05` q6 `hint`, `02` q4 `explanation_correct` và `explanation_wrong`, `04` q3 `instruction` (cả hai).
- SK-147: `da-dang-su-song/03` `read_p4` (cả hai), `q4_slug` `feedback` (VI).
- Hình: không đổi alt/brief; `06` thẻ `arrange_pebble` không đổi hình.
**Chưa làm / nhắn pm:** `03` ý 3 gap; `da-dang-su-song/05` K14 5 (nợ lô 6, không đụng chữ). Chưa chạy `validate`, `terms`, ký tự máy: dev pha A3.

### ios-dev 09/12 (test lô 7)
(ios-dev 09/12; chung SK-151 + SK-152. Chỉ sửa `apps/ios`, chỉ code: **chưa build, chưa chạy test, không simulator** vì dev sắp `tts`/`build`. Không đụng 4 file chờ Duy (`PlayDragParts.swift`, `OneBasketSortStep.swift`, `SortStep.swift`, `BasketFlightTests.swift`), không `build/device`, không `Local.xcconfig`. Không commit.)

**File đổi (3)**
- `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift` (`KeyPointPicturesTests.table`): `nuoc-doi-dang/khong-khi-o-quanh-ta`, `bang-tan-nuoc-dong-bang`, `nuoc-bay-hoi`, `bang-o-hai-cuc-va-tren-nui-cao` `[2, 3, 4]` → `[2, 3, 5]` (nay dòng 736, 737, 739, 741); `the-ran-long-va-khi`, `suong-may-va-giot-nuoc` giữ `[2, 3, 4]`, `nong-len-lanh-di` giữ `[3, 4, 5]`; chú thích SK-152 (thứ tự ô Học mới từng bài). Scientist #5 bảy dòng giữ, thêm chú thích SK-151 (bài nào sát). Luật bảng giữ: chỉ bài lệch 1-2-3 có dòng (14 bài đều lệch).
- `apps/ios/ScienceKidsUITests/SK108ScientistTopic7UITests.swift`: chú thích SK-151 (khoá đổi, vì sao 3 test cũ giữ nguyên); **mới** `testLesson6RewrittenStackToReward` (bài 06 *Con người xuất hiện*, bài đổi nhiều nhất: thẻ `arrange_shaped_stone` trên `stack` có nền, q1, q2, q5 lựa chọn mới, đủ 6 dạng câu; chơi trọn tới Thưởng, `checkRecap: true` so Tổng kết với gói; ảnh `sk151-l6-*`); **mới** `testEveryParagraphWithVIFits` (kiểm 7 bài × 5 đoạn = 35 trong gói, rồi `PackPlay.expectEveryParagraphFits`: bật VI từng đoạn, đỏ nếu thẻ tràn hàng nút; tóm tắt `sk151-fit-summary`). Ba test cũ (`:44–55` bản trước) đọc lại với md: bài 3, 5 có thí nghiệm, bài 5 `row` + 5 món `glass_jar, cup, water, ice, sticky_tape`, bài 7 `axis` có ô trống: **khớp, không sửa**.
- `apps/ios/ScienceKidsUITests/SK117DiscovererPlayUITests.swift`: `testWaterLesson6StackToReward` còn đúng (bài 06 vẫn `stack` 3 tầng có `background_image`, khoá thẻ giữ) nhưng nâng lên `playToRewardCheckingRecap` (như SK-148 làm cho *Đại dương* bài 8): kiểm thêm 3 tầng, có nhóm Học, có từ mới, rồi Tổng kết so với gói (thẻ ý chính theo thứ tự mới; trang từ chỉ `condense, dew, fog, cloud`, không còn `droplet`, `mist`). Ảnh đổi tiền tố `sk117-w6-*` → `sk152-w6-*`. Chú thích SK-152 đầu file.

**Grep lại (`apps/ios`: test, `TestContent`, app):** slug, khoá chủ đề, id 14 bài, bộ thẻ `earth_history`/`water_states`, 1195 chuỗi EN/VI bị xoá trong `git diff` hai chủ đề, khoá lựa chọn/thẻ/từ bị bỏ: **không chỗ nào khác gắn chữ cũ**. `ContentPackTests:121–122` (7 bài), `InfoPlistTests` (`earth_history`, `water_states` giữ), `OnboardingTests:527–529`, `SyllabusTests:198–211` (7 id bài nước giữ, tên bài 3 "Melting and freezing" giữ), `JourneySegmentTests:81`: đúng như cũ. "Pick all the right answers" chỉ còn ở fixture riêng `TestContent/scientist/fixture-scientist-blocks/…:875` (không phải bài lô 7). `SK116ArrangeLabelsUITests` đọc gói, không sửa; nhãn thẻ đổi (`arrange_shaped_stone` "Shaped stone", 01 `arrange_cloud`, 05 `arrange_snow`…) được quét khi chạy.

**Ghép ý chính sau vòng 4 (chạy `keyPointPictures` của `reference-engine.mjs` trên md hiện tại, script `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/ios-lo7/kp.mjs`):** 14 bài ra đúng bảng test; nợ SK-147 `da-dang-su-song/03`, `05` [1,3,5] giữ. **→ content-editor / dev (pha A3): vòng 4 tách câu đầu đoạn 5 bài `04` làm ý 3 hoà** — câu đầu nay "Some kinds lived on after each extinction." chỉ chung {kind, live} (2 điểm) với ý 3, bằng đúng đoạn 2 ("Many kinds of living things…"). App vẫn ra [2,3,5] (ý 1 giữ đoạn 2 với 6 điểm) nên test không đổi, nhưng `keyPointWarnings` báo `same_best_group` ô 2 cho ý 1 và ý 3, tức `validate --key-points` sẽ ra **1 `key_point_picture`** ở `04` (trái tiêu chí 0). Sửa bằng chữ, ví dụ câu đầu đoạn 5 "Some kinds lived on and spread out after each extinction." (thêm `spread` → 3 điểm), hay đưa "new kinds" vào câu đầu. Sửa xong không cần ios-dev nếu ô ghép vẫn [2,3,5].

**Fit, đoạn nên xem trước** (đếm trên md sau vòng 4, code point, bỏ `**` và `{key}`; khớp số dev): 01 p2 233/235 · 07 p4 234/229 · 05 p1 221/237 · 03 p4 232/230 · 02 p2 230/233 · 02 p3 227/234 · 04 p2 223/234. Không đoạn nào > 240 (lô 6 tràn 3 pt ở 245/239; lô 5 vừa ở 245/244), nên mong 35/35 xanh.

**Lệnh cho tester (một lượt chung SK-151 + SK-152, chỉ iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`, không iPhone 16 Pro)**

*Trước khi chạy:* dev đã `tts` + `build` xong (phẳng + `--split`), `pgrep -fl "content-cli|cli.ts"` rỗng; `sysctl vm.swapusage` free ≥ 0,5 GB (không đủ thì ghi nợ "chưa chạy simulator"). Build một lần từ `apps/ios` (sau khi dev build gói, vì app nhúng `content/.build/pack-split/bundle`):
```
xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -derivedDataPath build/DerivedData 2>&1 | tee build/sk151-152-build.log
```
Mong `** TEST BUILD SUCCEEDED **`. Đỏ biên dịch ở 3 file trên thì trả ios-dev (chưa biên dịch lần nào). Rồi `xcrun simctl boot 3E0435D8-0B03-460B-B11D-6C953E81D0EA`; có tool simulator thì VOLUME_DOWN 20 lần.

*Test (từ `apps/ios`):*
```
TEST_RUNNER_SK_MUTE_AUDIO=1 \
TEST_RUNNER_SK116_TOPICS=new-earth-history-and-life,introduction-to-states-of-matter-and-changing-states \
xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -derivedDataPath build/DerivedData -resultBundlePath build/sk151-152.xcresult \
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
  -only-testing:ContentKitTests/JourneySegmentTests \
  -only-testing:ContentModelTests/SyllabusTests \
  -only-testing:ScienceKidsTests/OnboardingModelTests \
  -only-testing:ScienceKidsTests/AppModelTests \
  -only-testing:ScienceKidsTests/BundledContentTests \
  -only-testing:ScienceKidsTests/ContentTextTests \
  -only-testing:ScienceKidsTests/ArtTests \
  -only-testing:ScienceKidsTests/InfoPlistTests \
  -only-testing:ScienceKidsTests/MaterialIconTests \
  -only-testing:ScienceKidsUITests/SK108ScientistTopic7UITests \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testWaterLesson6StackToReward \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testEveryLessonOfBothTopicsOpensItsPlay \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testEveryScientistBoard \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testEveryDiscovererBoard \
  2>&1 | tee build/sk151-152.log
```
Năm suite `OnboardingModelTests` … `ArtTests` là cả file `OnboardingTests.swift` (dòng 527–529 slug nước). Xong `xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA` (không `shutdown all`).

*Thời lượng ước:* build 1–5 phút; unit ~5 phút; SK108 5 test ~12 phút (bản đồ ~40 s, bài 5 có thí nghiệm ~150 s, bài 6 và 7 mỗi bài ~110 s, 35 đoạn ~260 s); SK117 2 test ~6 phút (bài nước 6 ~100 s, mở Chơi 15 bài); SK116 2 test ~6 phút (7 bảng Scientist, 4 bảng Discoverer). **Tổng ≈ 30 phút.** Nếu thiếu giờ, tối thiểu: `KeyPointPicturesTests`, `ContentPackTests`, `SK108…/testLesson6RewrittenStackToReward`, `SK108…/testEveryParagraphWithVIFits`, `SK117…/testWaterLesson6StackToReward`.

*Đọc kết quả:*
1. Dòng cuối log `** TEST EXECUTE SUCCEEDED **` (exit của `tee` không phản ánh kết quả).
2. `grep -E '^(✔|✘) Suite (KeyPointPictures|Recap|SeededOrder|OrderLock|PlayPack|WordFitLayout|PackVoice|ArrangeFit|ArrangePack|ContentPack|LessonCovers|JourneySegment|Syllabus|OnboardingModel|AppModel|BundledContent|ContentText|Art|InfoPlist|MaterialIcon)Tests ' build/sk151-152.log` ra 20 dòng ✔. `KeyPointPicturesTests.designerTableOnThePack` đỏ ở dòng nào thì chép tên bài và mảng thực, báo ios-dev (bảng đã kiểm trên md, chưa trên gói).
3. `grep 'DOES NOT FIT' build/sk151-152.log` rỗng; `grep -A8 'SK102 fit summary' build/sk151-152.log` dòng đầu "35 paragraphs"; ghi 5 đoạn chặt nhất (bài, đoạn, EN/VI, gap) vào Thảo luận. Đỏ ở đây là lỗi nội dung → content-editor rút đoạn, TTS và build lại.
4. `grep -E 'SK116 sweep|SK116 CUT' build/sk151-152.log`: mong `scientist: 7 boards … 0 problems` (cả 7 bài là `arrange_board`) và `discoverer: 4 boards … 0 problems` (*Nước đổi dạng* 02, 04, 06, 07; 01, 03, 05 là giỏ). Ra số bảng lớn hơn nhiều là env không tới runner: dừng, báo ios-dev.
5. Test chơi trọn đỏ ở thẻ ý chính hay tập từ Tổng kết: chép nguyên thông báo, báo ios-dev (có thể gói chưa build lại sau vòng 4/A3).
6. Xem bằng mắt `sk151-l6-02-play` (bảng `stack` nền nền hang, thẻ "Shaped stone"), `sk151-l6-06-recap1`, `sk152-w6-00-board`, `sk152-w6-02-recap1`.

**Chưa chắc:** 3 file chưa biên dịch, chưa chạy lần nào (luật lượt này). Bảng ghép mới kiểm trên md; `designerTableOnThePack` kiểm lại trên gói. Nếu vòng sau đổi ý chính hay câu đầu đoạn/ô Học (kể cả sửa hoà `04` ý 3 ở trên) mà ô ghép đổi thì báo ios-dev.

- (content-editor 09/12, vòng 4b) `04-nhung-lan-tuyet-chung-lon.md` câu đầu đoạn 5: "Some kinds lived on after each extinction." → "Some kinds lived on and spread out." (bảy từ; VI "Sau mỗi lần tuyệt chủng, một số loài vẫn sống tiếp." → "Một số loài vẫn sống tiếp và lan rộng ra."). Chung với ý 3 ("Some kinds lived on, spread out, and new kinds slowly appeared.") theo gốc từ: some, kind, live, spread, out = 5 (trước 3; chỉ {kind, live} ở máy), hơn đoạn 2 (chung kind, live = 2) từ 3 điểm trở lên. Không thuật ngữ mới (spread đã in đậm ở câu cuối đoạn). Bỏ "after each extinction" vì thêm "and spread out" làm EN vượt 235; ý "sau mỗi lần" vẫn có ở q4 và Chơi. Ký tự đoạn 5 (bỏ `**`, `{key}`): EN 222 → 215 (≤ 235), VI khoảng 230 → khoảng 219 (≤ 240); máy đếm lại. `version` giữ (đổi chữ cùng nghĩa). Ghi chú "Câu đầu ghép ý ba" trong md vẫn đúng. Ô ghép dự kiến vẫn [2,3,5]; ios-dev chạy lại `keyPointPictures` nếu muốn xác nhận hết hoà.

### dev pha A3 + TTS + build (09/12; Scientist #5 + nợ SK-147; swap đầu lượt used 14 260 MB / free 1100 MB, cuối used 11 089 MB / free 1199 MB; `pgrep xcodebuild` rỗng)
(dev 09/12) **A3 sạch** (không đỏ): `validate --min-app-version 0.4.0 --key-points` toàn kho 0 lỗi · 732 cảnh báo; ba chủ đề 0 lỗi; lô 7 không còn `rubric_*`, `read_paragraph_chars`, `age_words_en`, `hint_*`, `alt_words_en`, `key_point_picture` (Scientist 04 ý 3 nay [0,2,0,0,3] hết hoà). `terms` Scientist 2·4·2·3·3·4·2, Discoverer 1·1·1·2·1·2·2. Đoạn: không đoạn nào lô 7 hoặc `da-dang-su-song/03` vi phạm (03 đoạn 4 VI 242 → 230; 04 đoạn 3/4/5 EN 225/200/215). `grep` hai chuỗi nặng trong `content/**/*.md`: 0 (chỉ còn ở `.build`/`.audio` cũ). `version`: không khối nào > HEAD + 1; `06` Chơi `arrange` = 2, `05` w2 = 2. Đầu ra: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk150-152/phaA3/`.
**TTS (tách phiên, `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk150-152/phaA3/run-tts.sh`, log `tts-*.log`; `import` → EN → VI trên đầu ra EN, `--no-review`; xong 13:32, mọi bước exit 0):**
- EN: Scientist #5 **329** clip mới (dùng lại 529; 8 phút 27 s), `da-dang-su-song` **2** (dùng lại 937).
- VI: Scientist #5 **322** clip mới (dùng lại 523; 125 phút 30 s, tự kiểm 115 phút), `da-dang-su-song` **4** (dùng lại 932; 2 phút 46 s), 0 cảnh báo chuẩn hoá. Tự kiểm cả chủ đề Scientist #5: 842 clip · đánh dấu lần đầu 132 · đổi seed 68 · còn cờ 66; `da-dang-su-song`: còn cờ 80 như trước (clip cũ), **0 cờ trong 4 clip mới** (`read_p4` VI, `q4_slug` VI).
- **Cờ `asr` trong 322 clip VI mới của Scientist #5: 35** (0 `long_pause`); chi tiết `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk150-152/phaA3/flags.txt`. Theo bài: 01 **6** (đoạn 1, đoạn 2, thẻ Chơi `feedback`, q1 `explanation_correct`/`wrong`, q2 feedback "sắt"), 02 **9** (đoạn 1, 2, 4; q1 explanation; q2 feedback; q6 explanation; Câu hỏi mở `sample`), 03 **3** ("Bọ ba thuỳ": Chơi feedback, q2 explanation), 04 **0**, 05 **10** (voi ma mút: máy nghe lệch "vảy", Khởi động w1, đoạn 3, 4, q4, q6, vocab `land_bridge`), 06 **5** (đoạn 2, đoạn 3, Chơi feedback `arrange_pebble`, q2 explanation, q2 `sentence`), 07 **2** (`key_points/2`, q5 explanation_wrong). Đa số là máy nghe lệch ở từ hay gặp (vảy, tỉ/tỷ, ô-xi/oxy, trơ trụi, sắt/sắc), chưa chắc đọc sai; nên nghe tay: 01 đoạn 1, 02 đoạn 1, 05 đoạn 3 và 4, 06 đoạn 2 (đoạn dài).
- `tools/content-cli/tts-vi/variants.json` **đổi** (+2572 dòng so lúc đầu lượt: biến thể seed của clip mới; chung với SK-152; diff so HEAD còn lẫn biến thể các lô trước chưa commit): **đi cùng commit lô 7**.
**Build** (`--min-app-version 0.4.0 --require-lang en,vi`, 273 file đầu ra `tts`): trước đó phải chạy `images fetch` (build từ chối "ảnh chưa có trong content/.images"): `images fetch` ba thư mục (`lich-su-trai-dat-va-su-song`, `nuoc-doi-dang`, `di-truyen-va-thich-nghi`, cái sau vì đổi `title` hình tự vẽ `w2_toes`): 20 file · 228 ảnh · **4 tải mới (ảnh Commons, chỉ tải về)** · 43 hình tự vẽ xử lý mới · 0 lỗi (đã báo pm trong báo cáo cuối). Rồi:
- phẳng `--out content/.build/pack` **exit 0** (128 s); `--split --out content/.build/pack-split` **exit 0** (47 s); `publish --dry-run --out-dir content/.build/r2-dryrun --pack content/.build/pack-split` **exit 0** (54796 file, 479,7 MB, 0 upload); `check-pack.sh` phẳng (`CHECK_PACK_IMAGE_COUNT=5645`) **exit 0** (20 phút 10 s); `check-pack.sh content/.build/pack-split/remote` **exit 0** (34 phút 20 s); `check-bundle.sh content/.build/pack-split` **exit 0** (6 phút 13 s; 6561 file, 86 392 KB, 0 chủ đề tải về lọt vào bundle).
- **`content_version`:** phẳng `44f9b2226d69` → **`9214f26ca30d`**; tách (bundle = remote) `0da566c33437` → **`8016008f0063`**. 34 chủ đề, 239 bài. Asset 54727 (WebP 5647 → 5645).
- **`version` chủ đề đổi (chỉ ba):** `lich-su-trai-dat-va-su-song` `c1ecfade2a8a` → **`efdc18f9b42f`**, `nuoc-doi-dang` `d6527426675d` → **`b78f288457ed`**, `da-dang-su-song` `e105dcb97e49` → **`d6f1a0ed61b1`** (nợ SK-147). 31 chủ đề còn lại giữ nguyên `version` (kể cả `trai-dat-dang-nong-len`, `di-truyen-va-thich-nghi`).
- Cảnh báo build 1119 (`image_reused`, `arrange_label_long`…; không chặn; 0 `image_reused` ở lô 7 theo `images check` pha A2). 58 Image chưa có ảnh (như lô trước; không thuộc lô 7). Cảnh báo riêng lô: `ai_draft = true` 16 file (bản nháp, như mọi lô) và `su-song-dau-tien.json /images/vocab.ancient` không còn hình mang khoá này (khoá đã bỏ khỏi bài; mục thừa trong file chọn ảnh, **→ designer**: xoá dòng `vocab.ancient` khi tiện, không chặn).
- **Cho ios-dev/tester:** bundle `content/.build/pack-split/bundle` (`8016008f0063`), gói phẳng `content/.build/pack` (`9214f26ca30d`); `ios-dev` chạy build-for-testing sau mục này. Không đổi cấu trúc gói, key, chữ ký. Không commit, không R2.
- File git theo dõi đổi do lượt này: `tools/content-cli/tts-vi/variants.json`; ngoài git: `content/.build`, `content/.audio`, `content/.images`. Không sửa chữ `content/*.md`.
- Đầu ra A3 và build: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk150-152/phaA3/` (`validate-*.txt`, `terms-*.txt`, `para.txt`, `version.txt`, `flags.txt`, `build-*.log`, `check-*.log`, `build-progress.txt`).

### tester nghiệm thu (09/12)
(tester 09/12, lượt simulator chung lô 7.) Simulator iPhone 16 `3E0435D8` (tắt tiếng `TEST_RUNNER_SK_MUTE_AUDIO=1`; không có tool VOLUME nên không bấm; swap lúc boot used 11 156 MB / free 1 132 MB; `pgrep xcodebuild|content-cli` rỗng trước chạy; đã `simctl shutdown`). Build-for-testing: `** TEST BUILD SUCCEEDED **`; `test-without-building`: `** TEST EXECUTE SUCCEEDED **`, xcresult 156 test, 0 fail, 0 skip (`apps/ios/build/sk151-152.xcresult`, log `build/sk151-152.log`). 21 suite ✔ (20 theo ios-dev + `BasketFlightTests`); `KeyPointPicturesTests` ✔ trên gói; UI 14/14 pass: SK108 5 (bản đồ 7 bài, bài 5 thí nghiệm, bài 6 `stack` tới Thưởng có Tổng kết, bài 7 `axis`, 35 đoạn fit), SK117 2, SK116 2, SK071OneBasket 3, SK089DeviceGaps 2. Fit: `DOES NOT FIT` 0; "35 paragraphs"; 5 đoạn chặt nhất (cửa sổ 393x852, gap tới hàng nút): bài 2 đoạn 3 (EN 227/VI 234) 30,3 pt · bài 7 đoạn 4 (234/229) 30,3 pt · bài 3 đoạn 4 (232/230) 50,7 pt · bài 3 đoạn 5 (226/231) 57,3 pt · bài 5 đoạn 1 (221/237) 57,3 pt; không đoạn nào gap < 30 pt. SK116: `scientist: 7 boards, 69 names, 0 problems, 0 names cut`; `discoverer: 4 boards, 32 names, 0 problems, 0 names cut`. Ảnh chụp đã xem: `sk151-l6-02-play` (bảng stack nền lớp đất, 5 thẻ gồm "Shaped stone", đúng), `sk151-l6-06-recap1` (3 thẻ ý chính đúng thứ tự gói), `sk152-w6-00-board` (3 nhãn song ngữ + 3 ảnh Fog, Dew, Cloud), `sk152-w6-02-recap1` (3 thẻ ý chính có ảnh). Animation thẻ bay vào chậu: `BasketFlightTests` ✔, `SK071OneBasketUITests` 3/3 ✔, `SK089DeviceGapsUITests` 2/2 ✔ (kể cả `testZoomPickFliesIntoBasketWithMotion`). Chưa kiểm: iPad (bản animation và lô 7), máy khác iPhone 16, VoiceOver, nghe tay cờ ASR VI.

Chạy lại chỉ đọc: `validate --min-app-version 0.4.0 --key-points` chủ đề: **0 lỗi**, 9 cảnh báo (8 `md_needs_check`, 1 `experiment_material_count`), 0 `key_point_picture`, 0 `rubric_*`, 0 `age_words_en`/`hint_*`. `terms` 2·4·2·3·3·4·2, 0 bài vượt trần 4. Grep chữ cấm (kill, giết, climate change, biến đổi khí hậu, endangered, nguy cấp, from monkeys, từ khỉ) trong chữ bé đọc: 0 (còn khớp "skill" và dòng `>`/mục ghi chú `_topic.md:200`). Hai lỗi nặng vòng 2 đã sửa đúng: `06` q6 `feedback_true` (`06:641`) và `07` w2 `feedback_false` (`07:84`) nay "…lived long ago, alongside our kind." (VI "từng sống rất xưa, cùng thời với loại người của ta"); `06` lời mở Chơi "oldest kind of tool" (`06:258`) và `04` "A plant in a dark box" đã tách câu theo vòng 4.

**Kết luận: ĐẠT** phần tester kiểm được (nội dung đọc + simulator). Không lỗi chặn, không lỗi. Góp ý: (1) `sk151-l6-02-play` hàng ô trống phía dưới bảng `stack` có ô đầu bị cắt mép trái màn hình (có thể là hàng cuộn ngang; test vẫn xanh) → ios-dev xem khi tiện; (2) `di-truyen-va-thich-nghi`: `git status` không có file ảnh/JSON đổi (title `w2_toes` không ở diff), nên không có gì để stage. Id đổi/xoá: 15 dòng `±id:` đúng danh sách bỏ có lý do của dev (đọc ở mục dev pha A); tôi không soát lại giấy phép ảnh Commons mới (dev nói chỉ tải về, `images check` 0 lỗi).
Tiêu chí chưa tick: giấy phép/credit ảnh mới và `version` HEAD+1 (tester chưa soát tay lượt này, dựa báo cáo dev), TTS/build/check-pack (kết quả của dev, tester không chạy lại; không đỏ ở app), cờ ASR VI vào `cho-duy.md` mục 8 và `[CẦN KIỂM]` mục 9 (việc của pm), dòng commit (message theo lệnh pm: Co-Authored-By Claude Opus 5.5, khác dòng trong ticket).
