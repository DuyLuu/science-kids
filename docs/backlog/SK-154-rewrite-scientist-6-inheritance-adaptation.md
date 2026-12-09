# SK-154 · Lô 8 Scientist: viết lại #6 *Di truyền và thích nghi* theo rubric K1–K16 (SK-125 giai đoạn 2)

Trạng thái: done (10/12; pm nghiệm thu; commit: phiên chính điền hash) · Ngày: 2026-12-09 · Sửa: 2026-12-10 · Phụ trách: content-editor (E: bài 01–03 + phần chung `_topic.md`; F: bài 04–06) → designer (ảnh mới nếu cần) → dev (pipeline) → ios-dev (test) · Tester: tester
Nguồn: `docs/learning-philosophy.md` mục 6 (rubric K1–K16 bản 1.1, phân loại 4 bậc, luật ghép câu đầu đoạn cuối 6.2); `content/TEMPLATE.md` (SK-126); `syllabus-progression.md` mục 7, 8 (SK-127); `docs/audit/sk-125-mau-truoc-sau.md` bài 1 (giọng mẫu Scientist, Duy gật 07/12); SK-151 mục "Luật soạn" và Quyết định đã ghi (lô 7, bài học nặng nhất); SK-143 (lô 5, luật nội dung nhạy cảm); `content/scientist/di-truyen-va-thich-nghi/_topic.md` (Ranh giới, An toàn, Quy ước hình, Thẻ thưởng, Lệch Oak); SK-109 (soạn gốc chủ đề); SK-150 (máy đếm K14 bản mới).

## Mục tiêu
Bé Scientist (lớp 4–5) tự đọc 6 bài *Di truyền và thích nghi* là hiểu: mỗi bài có câu hỏi trục, mở bằng thứ quen, ý trước tên sau; ý khó thấy (con thừa hưởng đặc điểm từ cả bố và mẹ nên giống mà không y hệt; đặc điểm có được trong đời không truyền sang con; đặc điểm thích nghi hình thành qua rất nhiều thế hệ; cả động vật và thực vật có đặc điểm thích nghi; bằng chứng thực từ mỏ chim trên đảo; sinh nhiều con hơn số sống được, con hợp nhất sống sót và truyền đặc điểm -- chọn lọc tự nhiên) có so sánh đời thường đúng khoa học; quiz hỏi điều vừa giải thích, giải thích nói vì sao và đúng dữ kiện.

## Phạm vi
- 6 bài `content/scientist/di-truyen-va-thich-nghi/01-con-giong-bo-me`, `02-di-truyen-hay-moi-truong`, `03-dong-vat-thich-nghi`, `04-thuc-vat-thich-nghi`, `05-mo-chim-tren-dao`, `06-thich-nghi-tot-thi-song-sot` và `_topic.md` (misconception `correction`, `## Lộ trình` nếu đổi Chơi hay câu 5, Ranh giới > Trong chủ đề nếu đổi từ dạy, Chấm Mức nếu đổi tải từ).
- Chấm K1–K16 từng bài, xếp bậc (giữ / sửa tại chỗ / viết lại chữ / dựng lại), sửa theo bậc. Bài 06 là capstone: đoạn cuối và Câu hỏi mở trả lời lại Câu hỏi lớn; tổng kết biến dị cộng chọn lọc qua nhiều thế hệ.
- Thí nghiệm bài 01 (đo hạt đậu) và bài 06 (bọ giấy): giữ, chỉ đổi chữ theo rubric.
- Ảnh: **chữ đổi, ảnh giữ**. Ảnh mới chỉ khi lựa chọn Quiz bị thay (K10, K11), bỏ/thêm thẻ Chơi hay `order_sequence`, hay đoạn đổi hẳn chủ thể. Brief trong bài + liệt kê ở Thảo luận (→ designer). Chỉ CC0/PD/CC BY (không BY-SA) hoặc giấy cắt style E; không AI; đúng "Quy ước hình" của `_topic.md` (không bản đồ, không ảnh người, không tay người, không con vật bị bắt). Ảnh, thẻ từ của thuật ngữ bị bỏ thì gỡ (designer grep `same_as` chéo bài, chéo chủ đề trước khi gỡ).
- Pipeline chung với SK-155 (một lần build): dev `ids`, `validate`, `validate --key-points`, `terms`, ký tự đoạn, `tts` EN rồi VI (VI trên **đầu ra của `tts` EN**), `build` (phẳng + `--split`), `publish --dry-run`, `check-pack` (phẳng + remote), `check-bundle`; ios-dev sửa test phụ thuộc chữ bài và test fit; tester kiểm, một lượt iPhone 16 chung, commit.

## Ngoài phạm vi
- Chủ đề khác (Discoverer; Scientist #1–#5, #7–#9). Bài chủ đề khác dùng thuật ngữ bị bỏ: ghi Thảo luận.
- Đổi thứ tự, tên, số bài; đổi `format`/DOK (trừ khi dựng lại cần, ghi lý do); đổi luật app; đổi cờ `sensitive`. Publish R2, production.

## Luật nội dung nhạy cảm (bắt buộc; tester đọc cả 6 bài theo mục này)
- **Không ví dụ người trong gia đình bé (SK-109 An toàn):** không bắt bé vẽ cây gia đình của chính mình, không hỏi "em giống bố hay mẹ", không ví dụ con người (con nuôi, gia đình một bố hoặc một mẹ). Mọi ví dụ là con vật và cây; cây gia đình chỉ vẽ cho ngựa, mèo, chó.
- **Không ưu sinh, không chủng tộc:** không xếp hạng con người, không gắn đặc điểm người với nhóm dân tộc, không nói giống vật "tốt hơn". Không nói chuyện người chọn giống vật nuôi.
- **Không Lamarck (bài 03, 04, 06 và mọi chỗ khác):** không "con vật muốn đổi cơ thể", không "cần thì mọc", không nhân hoá mục đích ("giraffes wanted longer necks" chỉ được ở lời Na sai nếu có); đặc điểm thích nghi hình thành qua rất nhiều thế hệ, không trong một đời. So sánh mới không gợi ý sinh vật "cố gắng" đổi.
- **Không cảnh săn mồi có máu (SK-109 An toàn):** nguỵ trang, tập tính nói là "giúp trốn", "giúp tìm thức ăn"; hình không có con vật bị ăn, bị thương. Vết sẹo vẽ là một đường nhạt đã lành, không máu.
- **Chọn lọc tự nhiên (bài 06, và mọi chỗ nhắc):** nói ở mức loài và nhóm; "con hợp nhất sống sót và truyền đặc điểm", không "con yếu bị diệt"; không "cái mạnh thắng"; không sử dụng "survival of the fittest" như "con mạnh nhất" (giá trị của cơ thể là hợp với nơi sống, không phải mạnh); không cảnh chết chóc, con vật chết vì bị loại; "best-suited" là từ đúng, "strongest" là từ sai.
- **Thí nghiệm bài 06 (bọ giấy):** người nhặt chứ không phải chim ăn; không nói "chim ăn" hay "bị ăn"; không dùng bọ thật, không bắt con vật; không cho đất vào miệng, mắt.
- **Darwin (bài 05):** đúng một câu trong đoạn đọc (G2); giọng trung tính, không "vĩ đại", không "phát minh ra tiến hoá"; chỉ nói ông quan sát và ghi chép.

## Luật soạn (bắt buộc; đủ chi tiết ở SK-151 mục "Luật soạn", SK-143)
- **Giữ `id:`** của bài, khối, câu, lựa chọn còn dùng; khối mới `id:` trống (dev chạy `ids`). **`version`** (SK-047): câu đổi đáp án, đổi lựa chọn hay hỏi điều khác → tăng; chỉ đổi chữ cùng nghĩa → **giữ**. Mỗi khối **chỉ HEAD + 1** trong cả lô, dù sửa nhiều vòng.
- **Thứ tự học (K14):** Scientist học 1, 2, 3, 4, 7, 8, 5, 6, 9; chủ đề này thứ **8**, nên "đã học" gồm Scientist #1, #2, #3, #4, #7, #8, #5 (đã viết lại hết; kiểm bằng `terms`) rồi bài trước trong chủ đề. **Không tính Explorer, Discoverer** (bé có thể vào thẳng Scientist). Từ SK-150 máy đếm cả chữ không in đậm; content-editor vẫn tự đếm tay trước khi giao.
- **Bài dễ vượt trần (đọc trước khi soạn):** bài 01 (inherit, variation, litter, family tree), bài 03 (adaptation, blubber, camouflage, behaviour), bài 04 (drip tip, canopy, epiphyte, carnivorous), bài 05 (finch, beak, crack, record), bài 06 (compete, natural selection, pass on, evolution). Cách giảm trước khi xin pm nhận: từ không cần cho ý chính nói bằng lời thường, không in đậm, không khối từ vựng; hạ từ core về mức dưới 3 (TEMPLATE). Tên sinh vật cụ thể có ảnh, không core, Quiz không hỏi như khái niệm: pm nhận ở mức bài nếu cần, sau dev pha A.
- **Thuật ngữ trong chủ đề dựa vào nhau** (Ranh giới > Trong chủ đề). Bỏ hay dời một từ thì ghi Thảo luận (E ↔ F) và báo dev chạy lại `terms` cả chủ đề. Chủ đề học sau (#9 *Trái Đất đang nóng lên*) có thể dựa vào từ ở đây: dev chạy `terms` cả nhóm Scientist so HEAD.
- **Trần (Scientist):** K14 ≤ 4; từ core 3–5; câu EN soạn ≤ 12 từ (13–15 từ có dòng `>` lý do); đoạn đọc 3–5 đoạn, cả bài 150–250 từ; **mỗi đoạn EN ≤ 260, VI ≤ 260 ký tự, soạn ≤ 245, và ≤ 235 khi bản VI ≥ 235** (bài học lô 6: đoạn 245 EN vẫn tràn khi VI nhiều chữ dài); K15 mỗi đoạn ≤ 3 câu sự kiện mới, ≥ 1 câu đỡ; K16 như mục trên.
- **Giải thích, gợi ý, `feedback`:** mỗi câu EN ≤ 15 từ (`age_words_en`), gợi ý trong trần `hint_too_long`, không gọi vật theo vị trí hình (`hint_names_position`). **Đếm từ** trước khi giao.
- **Câu hỏi trục:** `> Câu hỏi trục: <EN> · <VI>` ngay dưới `## Đọc`; bản VI cũng là câu hỏi; **đoạn cuối trả lời câu đó**; ≥ 1 câu hỏi dẫn trong đoạn đọc (không tính `stop.question`) hoặc mạch kể.
- **Ghép ý chính:** câu đầu mỗi đoạn chứa ≥ 2 từ nội dung của ý chính ghép với đoạn đó; soạn ý chính sau câu đầu đoạn; `validate --key-points` 0 `key_point_picture`; tránh hoà điểm giữa hai đoạn. Đổi ô ghép thì ghi → ios-dev.
- **`text.vi:` không có `**`** (lỗi `md_bad_value`). In đậm chỉ ở EN.
- **Miễn cảnh báo máy (SK-135):** dòng `>` mở bằng `K<số>:` là lệnh miễn, chỉ khi đúng muốn miễn, trong cùng khối đoạn; ghi chú soát viết `> Soát K…`. Ưu tiên sửa chữ.
- **Bài học lô 1–7 (tester bắt dù tự chấm 0/16):**
  - K3: mọi từ in đậm đứng **sau** câu tả ý; soát từng từ in đậm, cả câu đầu đoạn.
  - K8: ý chính ≤ 1 thuật ngữ mới, đứng sau phần tả; không "X is called Y"/"gọi là", không "X is/are <thuật ngữ>" làm phần chính; tên nhóm/sinh vật dùng không in đậm cũng là thuật ngữ.
  - K10: Quiz, Khởi động, thẻ Chơi, **lựa chọn đúng và cả con vật/vật trong lựa chọn sai, `feedback`, gợi ý** chỉ dùng điều đoạn đọc **của bài này** đã nói (Khởi động: bài được trỏ). Thêm dòng `> dựa trên đoạn <n>` từng câu và tự kiểm chữ đó có trong đoạn n.
  - Feedback, giải thích **đúng dữ kiện** của câu và của hình.
  - K5: đoạn cuối trả lời câu hỏi trục (đọc riêng đoạn cuối rồi đọc trục).
  - K13: có "vì/nên" hoặc so sánh, không chép câu chính; câu nhiều đáp án nói đủ. K11: ≤ 2 câu "định nghĩa → tên" mỗi lượt; lựa chọn sai không lấp chỗ; không "only/always" lộ đáp án; "chọn tất cả" khớp số đáp án. K4: gợi ý không lộ đáp án.
  - Tên riêng nước ngoài trong chữ VI phiên âm có gạch nối; chữ VI ASR hay nghe sai thì đổi đồng nghĩa sớm.
- **So sánh mới:** mỗi so sánh một dòng `> [CẦN KIỂM]`. **Tự chấm:** `> K1–K16 (SK-154, 09/12): bậc <…>; trước trượt <n>/16 → sau <n>/16; K14 = <n> (<các từ>); …` dưới `## Ý chính`; dòng `> Soát K3, K5, K8, K10, K13` từng bài trước khi giao.
- Giữ G1–G5 (bài tự nhiên; ví dụ chung thế giới, Việt Nam chỉ đứng cạnh), thứ tự Oak và mục "Lệch Oak" của `_topic.md`, mục An toàn, song ngữ cùng ý, luật hình, SK-044, SK-047.

## Tiêu chí nghiệm thu
- [x] 6/6 bài có dòng tự chấm K1–K16 dưới `## Ý chính` và `> Câu hỏi trục:`; **tester chấm lại đủ K1–K16 cả 6 bài trước TTS** (bài học lô 7: Scientist tự chấm 0 vẫn có 11 lỗi nặng), soi riêng K3, K8, K10 (đáp án, lựa chọn, feedback có trong đoạn đọc) và feedback đúng dữ kiện; không trượt tiêu chí nặng (K1, K3, K4, K5, K8, K10, K14). (pm 10/12: grep 6/6 bài có cả hai dòng; tester rubric vòng 1 bắt lỗi nặng ở `01` w1, `01` herd/flock, `04` "Most plants", `05` K3 `crack`/`recorded`, `06` q4 ngoài đoạn, `breed` (Quyết định "Vòng 2"); tester vòng 2 **ĐẠT 6/6** (Quyết định "sau tester vòng 2"); vòng 3 chỉ đổi chữ nhỏ, không chạm tiêu chí nặng.)
- [x] **Luật nội dung nhạy cảm:** tester đọc cả 6 bài và khối misconception theo mục trên; grep chữ cấm ("eugenics", "ưu sinh", "race", "chủng tộc", "breed", "chọn giống", "wanted longer", "muốn đổi", "kill", "giết") chỉ còn ở dòng `>`/ghi chú hoặc lời Na sai có lý do. (tester vòng 2 đạt phần nhạy cảm và dữ kiện; dev A2 mục 5: `breed`/`bred` 0, không `kill`, `giết`, `wanted`, `race`, `eugenics`; còn lại pm nhận ở Quyết định "Vòng 2": "tried harder"/"cố gắng" là lựa chọn sai Lamarck có feedback sửa, `strongest` chỉ ở câu phủ định hoặc lời Na sai, "ăn thịt" là tên cây ăn thịt, `eaten` là hồng hạc ăn tôm.)
- [x] `content-cli terms content/scientist/di-truyen-va-thich-nghi` (bản sau SK-150): không bài nào K14 máy > 4, hoặc phần vượt là từ pm nhận có lý do; bảng trước (HEAD) → sau ở Thảo luận; `terms` cả nhóm Scientist: không bài ngoài lô tăng K14 (hoặc pm nhận). (dev A2 mục 2: 2·3·3·3·1·3, HEAD 2·3·5·5·1·3; ngoài lô chế độ mặc định 0 bài đổi; `--unbold group` `vong-doi-va-sinh-san/08` 5 → 6 (`drought`) pm nhận, nợ A5.)
- [x] `validate` toàn kho 0 lỗi; `validate --key-points` 0 `key_point_picture` ở chủ đề; `rubric_*` trước → sau ở Thảo luận; `rubric_axis_question` = 0; `age_words_en`, `hint_too_long`, `hint_names_position` mới = 0 **trước TTS**; mọi lệnh miễn `> K<số>:` có lý do, pm nhận. (dev A2 mục 1: `rubric_*` 33 → 0 trừ `md_needs_check`; chủ đề 45 → 7 cảnh báo, không cái nào do lô; không lệnh miễn. Dev A3 sau vòng 3: đạt, A3 lần đầu đỏ 3 chỗ, đã sửa, chạy lại đạt.)
- [x] **Ký tự đoạn đếm lại sau mỗi vòng sửa chữ, trước TTS:** mọi đoạn EN ≤ 260, VI ≤ 260; bảng đoạn > 235 ở Thảo luận. (dev A, A2 mục 3: bảng đoạn > 235 trống, sát nhất `02` đoạn 3 VI 235; A3 đếm lại sau vòng 3 đạt; máy thật fit 30/30, gap nhỏ nhất 30,3 pt.)
- [x] Không `id:` cũ bị đổi/xoá ngoài khối bỏ có lý do (`git diff -U0 | grep '^[-+]id:'`); `version` đúng quy ước (HEAD + 1). (dev A2 mục 4: bỏ 8 khối, lý do ở Quyết định "Lý do các khối bỏ" và các Quyết định E/F; không khối nào > HEAD + 1.)
- [x] Ảnh mới (nếu có) đúng giấy phép, có credit, không AI, đúng Quy ước hình; `images check` không lệch khung mới; mỗi ảnh hiện một lần trong lượt; không khoá mồ côi, không con trỏ chết. (dev A2 mục 7: lệch khung 0, `image_small` 0, `image_reused` 0, thiếu 0, mồ côi 0, con trỏ chết 0; hình mới là giấy cắt tự vẽ (`own`, `method: drawn`; pm xem mẫu `q4_foal`, `w1_siblings`, `q2_hump`, `q3_grew`); `q3_grew` vẽ hiền, pm nhận (Quyết định vòng 3); `06` `read_p1` xong trước A3, `images fetch` exit 0.)
- [x] `tts` EN + VI (VI trên đầu ra EN, chạy tách phiên), `build` (phẳng + `--split`), `publish --dry-run`, `check-pack` (phẳng + remote), `check-bundle` exit 0; số clip mới EN/VI ở Thảo luận; clip VI mới có cờ ASR vào `docs/cho-duy.md` mục 8. (dev A3 + TTS + build: EN 269 / VI 261 clip mới, VI 8 821 s; 17 clip VI có cờ `asr`, 0 `long_pause`; sáu bước exit 0; gói phẳng `56527c6a175e`, tách `11c1b0575cde`; pm cộng vào `cho-duy.md` mục 8 ngày 10/12.)
- [x] Test iOS phụ thuộc chữ bài xanh: `KeyPointPicturesTests` (dòng `di-truyen-va-thich-nghi/*`), `SK109ScientistTopic8UITests`, `ContentPackTests`, `InfoPlistTests` (bộ thẻ `adaptations`), test khác grep được (slug, khoá chủ đề, khoá lựa chọn đổi); iPhone 16 (tắt tiếng SK-113) chơi trọn **một bài** của lô; **đo fit mọi đoạn bật VI** của 6 bài (30 đoạn; thẻ không tràn hàng nút). Swap < 0,5 GB lúc tới lượt thì ghi nợ "chưa chạy simulator" vào ticket và `cho-duy.md`, commit phần nội dung khi tester đạt phần không cần simulator. (tester nghiệm thu 10/12: 137 test, 0 fail, 0 skip; UI 9/9 (SK109 5: bài 1, 3, 6 tới Thưởng; SK117 2; SK116 2); fit 30 đoạn, `DOES NOT FIT` 0, gap nhỏ nhất 30,3 pt; swap trống 775 MB. Ngoài tiêu chí: `swift test` SKKit trên macOS không chạy được do `Package.swift` (có từ trước) → nợ A5, ios-dev.)
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận, pm cộng vào `docs/cho-duy.md` mục 9. (pm 10/12: mục "pm nghiệm thu (10/12)" dưới đây; `cho-duy.md` mục 9 dòng "lô 8".)
- [ ] Commit một lần bằng `git commit -- <đường dẫn>`, message có `SK-154`, dòng cuối `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. (Chưa: phiên chính commit sau nghiệm thu này rồi điền hash vào dòng Trạng thái.)

## Phụ thuộc
- SK-150 (máy đếm) trước pha A của dev; dev đo "số trước" trên bản chép HEAD bằng bản máy mới. SK-155 song song (một lần build, một lượt simulator chung).
- TTS tuần tự (không hai `tts` cùng lúc); không chạy `build`/`tts` khi ios-dev build/test.
- SK-151 (lô 7, Scientist #5 *Lịch sử Trái Đất và sự sống*) đã done: bài 07 cầu sang chủ đề này ("Why is each young animal a little different?"); kiểm chữ câu Khởi động trỏ vào bằng chiều bài Scientist #5 nay dạy.
- **Không sửa, không commit** 4 file đường bay thẻ đang chờ Duy: `PlayDragParts.swift`, `OneBasketSortStep.swift`, `SortStep.swift`, `BasketFlightTests.swift`.

## Quyết định đã ghi
- (pm 09/12) Hai content-editor như SK-151: E bài 01–03 + phần chung `_topic.md` (Câu hỏi lớn nếu cần, Ranh giới, Chấm Mức, misconception bài 01–03); F bài 04–06 (misconception, Lộ trình bài 04–06; đọc lại file ngay trước khi sửa, chỉ sửa khối bài mình; đổi phần chung thì ghi Thảo luận).
- (pm 09/12) **Tester chấm lại đủ K1–K16 cả 6 bài trước TTS.** Lý do: lô 7 Scientist tự chấm 0 trượt vẫn có 11 lỗi nặng; chủ đề này có chọn lọc tự nhiên và thí nghiệm mô hình hoá nên rủi ro cao.
- (pm 09/12, chép SK-151/SK-143) Từ đời thường không gọi tên khái niệm mà máy đếm vì là nhãn ô/thẻ: không tính K14, dev thêm vào `non-concept-words-en.txt` sau khi pm nhận từng từ. Tên sinh vật cụ thể có ảnh, không core, Quiz không hỏi như khái niệm: nhận ở mức bài, không đưa vào danh sách chung. pm quyết từng từ ngay sau dev pha A.
- (pm 09/12) `age_words_en`/`hint_too_long`/`hint_names_position` mới là lỗi do lô sinh ra: sửa hết trước TTS, không miễn.
- (phiên chính 09/12) `same-root-en.txt` thêm `bacterium bacteria` (nợ lô 7) và `oasis oases`, đi commit SK-154.
- (phiên chính 09/12) `npm test` content-cli đỏ 3 test "so với mẫu Duy đã nghe" (`test/audio-opus.test.ts:215`, MD5 PCM mẫu VI 1–3). Lỗi có từ `a5b88a1`, khi `docs/audio-samples/` được thêm vào; trước đó test tự bỏ qua. Lỗi không do lô 8: ghi nợ A5, tester không chặn lô vì nó.
- (phiên chính 09/12) Bốn content-editor đã giao: E (bài 01–03 + phần chung), F (bài 04–06), G (SK-155 bài 01–04 + phần chung), H (SK-155 bài 05–07).
- (phiên chính 09/12, trả lời câu hỏi F):
  1. `06` q3 giữ ba thẻ sai `metamorphosis`, `germination`, `pollination`: đây là tên quá trình đã học ở *Vòng đời và sinh sản* (thứ tự học 5), tức ý của chủ đề khác đặt sai chỗ; bé loại được bằng điều đoạn đọc bài 06 nói. Theo tiền lệ SK-151 (`06` q4) thì K11 đạt, K10 tính nhẹ; không vẽ lại. Tester chấm lại.
  2. `06` q4 (chim sẻ mỏ to, hạn hán): bài 06 là capstone nên được ôn ví dụ bài 05, nhưng K10 đòi đoạn đọc **bài 06** phải nhắc. Vòng 2: nếu đoạn nào của 06 còn chỗ (EN ≤ 235) thì thêm một cụm nhắc lại chim sẻ mỏ to sống qua mùa hạn; không còn chỗ thì đổi lựa chọn sang ví dụ đoạn 06 đã nói (`version` HEAD + 1).
  3. "pitcher plant" trong tên/`fact` thẻ thưởng `nepenthes_rajah` nhận: tên sinh vật cụ thể trên thẻ thưởng, không core, Quiz không hỏi. Máy đếm thì pm nhận ở mức bài sau dev pha A.
  4. K15 `04` đoạn 3 (câu đầu là cảnh so sánh, 3 sự kiện mới) nhận tạm; tester chấm lại quyết.
  5. Ranh giới › "Trong chủ đề" và Chấm Mức của `_topic.md` (phần chung): E cập nhật theo từ dạy mới của F (04 `drip tip`, `epiphyte`, `carnivorous`; 05 `finch`; 06 `natural selection`, `compete`, `best-suited`). E chưa làm thì đưa vào vòng 2.
  - Cho designer: ảnh `vocab.canopy` (04) mồ côi → gỡ sau khi grep `same_as` chéo bài, chéo chủ đề; `05` `read_p2` hình ba mỏ trong khi chữ nói hai → vẽ lại cho khớp chữ, hoặc báo lại để vòng 2 sửa chữ cho khớp hình.
- (phiên chính 09/12, sau E) E: 01, 02 viết lại chữ, 03 **dựng lại**; trượt ~8·9·10 → 0; K14 tay 4·4·3. Trả lời câu hỏi E:
  1. Nhận bỏ `blubber`, `behaviour` khỏi bài 03 (lời thường "thick fat under the skin", "something an animal does"). Designer gỡ ảnh thẻ từ hai từ này sau khi grep `same_as`.
  2. `fennec fox`: tên sinh vật cụ thể có ảnh, không core. Nếu Quiz không hỏi như khái niệm thì pm nhận ở mức bài sau dev pha A.
  3. Nhận hai khối `extra` ôn `generation`, `inherit`, dùng lại hình có sẵn (tiền lệ SK-151 thêm khối từ đã học).
  4. `01` máy HEAD 2, tay 4: dev pha A đo lại trên bản mới, rồi pm quyết.
  - Hình mới (→ designer): 02 `w1_siblings`, `q1_shade`; 01 `q2_one`, `q4_foal`; 03 `q2_hump`, `q2_generation`, `q3_grew`, `q5_hump`. Ưu tiên `same_as` hình có sẵn khi đúng nội dung và cùng kiểu hình với các lựa chọn cùng câu, không có thì vẽ giấy cắt style E. `q3_grew` (thằn lằn có thêm đôi chân) vẽ hiền, không dị dạng đáng sợ; nếu không vẽ được như vậy thì báo lại để đổi lựa chọn. Gỡ hình: 03 `q2_blubber`, `q2_diet`, `q3_diet`, `q5_seals`; 01–02 `q2_chose`, `q4_tadpole`, `w1_bed`, `q1_haircut`.
  - Khối từ vựng file 05 (`beak`, `crack`, `record`) và 06 (`pass on`, `evolution`) vẫn còn. Đây không phải lỗi: F tính chúng là từ đã học hoặc từ thường. Dev pha A xác nhận bằng `terms`; Ranh giới ghi đủ mọi từ core.
- (phiên chính 09/12, sau dev pha A + tester rubric vòng 1) **Vòng 2 trước TTS** (một content-editor cả 6 bài; chỉ đổi chữ; ảnh do designer A/B làm song song, không đụng trường hình):
  - nặng: `01` w1 lựa chọn `w1_ladybird_larva` ngoài bài được trỏ (`lon-len/con-vat-doi-hinh-dang` chỉ có nòng nọc, sâu bướm) → thay bằng con non đổi dạng bài đó có, hoặc gỡ lựa chọn (gỡ thì báo designer gỡ hình); `01:547`, `01:556` "herd/flock … grown animals/birds" sai với *Vòng đời* 04 → "A herd is a group of animals living together…"; `04:28`, `04:119`, `04:470` "Rainforest leaves have…"/"Most plants…" → "Many …"; `05:118` `crack`, `05:126` `recorded` in đậm trước câu tả → bỏ in đậm và khối từ vựng (từ thường), giữ ≥ 4 khối (thêm từ đã học nếu thiếu); `06` q4 đáp án "Big-beaked finches survived a drought" ngoài đoạn đọc 06 → đổi sang ví dụ đoạn 2–3 đã nói (bọ nâu trên đất nâu thành phổ biến), `version` HEAD + 1, báo designer hình mới; `06:780` "breed" → "have young"; `05:590` "bred" cùng cách; `06:561` câu 17 từ → ≤ 15.
  - máy (dev pha A): `rubric_sentence_length` `04:127`; `rubric_lead_sentence` `05:118`, `05:126`, `05:155`; `age_words_en` `06:561`.
  - nhẹ, sửa hết: `01` q4 "one kind" → "same parents"; `01` q5 hai lựa chọn sai bị đề tự loại; `02` đoạn 5 hai ý, 4 câu sự kiện, "both" mơ hồ; `02:592` VI "cỡ người" → "kích cỡ cơ thể"; `02` q3 các bước có "gieo hạt, chậu, ba tuần" ngoài đoạn đọc → chỉ dùng điều đoạn nói; `03:385` gợi ý q3 lộ hai lựa chọn; `03:237` "for losing heat" bỏ ý mục đích; `04` đoạn 4 thiếu cầu nối (K1); `04` đoạn 3 câu một 13 từ; `04` w2 "always" lộ đáp án; `04` đoạn 3 thêm dòng `> K15:` lý do (nhận tạm); `05:553` "still alive" → "found enough food"; `05:291` gợi ý q1 chép giải thích; `05:110`, `05:163` 13 từ; `05` q2 lựa chọn sai ngoài đoạn; `06:138` gợi ý w3 "one pond could feed" ngoài bài 8; `06` rùa biển → ếch (rùa biển chết chủ yếu vì kẻ săn mồi, không vì tranh thức ăn); `06` bỏ in đậm và khối `pass_on` (đã dạy bài 02), giữ ≥ 4 khối; `_topic.md` `beaks_grew_in_drought` VI, `fittest_means_strongest` correction khớp q6; `04` ghi lý do bỏ khối `pitcher_plant` (dev pha A).
  - "tried harder"/"cố gắng" ở lựa chọn sai Lamarck (`01:671`, `06:707`): nhận, vì đây là ý sai bé nghĩ thật và câu trả lời sửa nó. "ăn thịt" chỉ dùng cho cây ăn thịt: nhận.
  - Quy ước `version` khối `read`: viết lại chữ cùng ý thì **giữ** (tiền lệ lô 7: `lich-su…/01` khối đọc giữ 1); `03` lên 2 vì dựng lại, vẫn ≤ HEAD + 1. K14 `04`, `06` theo máy (dev pha A: 3 và 3; `rainforest`, `drought`, `survive` đã học ở Scientist trước).
  - Sau vòng: đếm lại ký tự mọi đoạn đổi (EN ≤ 235 khi VI ≥ 235), đếm từ câu mới; dev pha A2; tester vòng 2 chấm lại mọi lỗi nặng.
- (phiên chính 09/12, sau tester vòng 2 ĐẠT 6/6 + dev pha A2: 0 lỗi, cảnh báo do lô 0, K14 2·3·3·3·1·3)
  - **Lý do các khối bỏ** (dev A2 hỏi): `04` `pitcher_plant` (K14 bài 04 vượt trần; F nói bằng tên thường, ảnh lựa chọn q2 giữ); `05` `crack`, `record` (tester vòng 1 K3: từ thường in đậm trước câu tả → bỏ in đậm và khối); `06` `pass_on` (đã dạy ở bài 02 không in đậm, tester vòng 1). Khối thay: `05` `drought`, `survive` (`extra`, từ đã học hoặc từ thường).
  - **Nhận** `vong-doi-va-sinh-san/08` K14 `--unbold group` 5 → 6 (`drought`): `drought` là từ đời thường (hạn hán); bài 05 dạy nó như khối `extra` ôn, không core. Chế độ mặc định không đổi bài nào ngoài lô. Ghi nợ nhẹ A5, soát khi tới lô viết lại *Vòng đời* lần sau.
  - **Vòng 3 nhỏ trước TTS** (một content-editor chung với SK-155; chỉ đổi chữ): `05` q2 nhãn `q2_small_deep` → chữ khớp hình mỏ `stubby` ("A short, thick beak"), `q2_very_big` → nhãn khớp hình, không thêm ý ngoài đoạn (K11); `01` `q5_copy` feedback chỉ dùng chữ đoạn đọc bài 01 (bỏ "exact copy" nếu đoạn không nói); `04` đoạn 4 câu đầu có cầu nối (K1), giữ ghép ý chính; `04` đoạn 3 có dòng `> K15:` lý do. Nhận nhẹ, không sửa: `03` `q3_grew` hình (lựa chọn sai vẽ đúng ý sai, hiền); `05` `read_p2` đã vẽ lại hai mỏ (designer B).
  - Cho dev/ios-dev: `05` q4 instruction đổi thành "Pick the right answer or answers.": grep test còn gắn "Pick all the right answers". `04` `new_words` và q2 `version` 1 → 2.

## Câu hỏi còn mở

## Thảo luận

### dev số trước (HEAD a5b88a1)
(phiên chính 09/12) K14 máy (`terms`, bản máy SK-150, trần 4):
- bài 01: 2: inherit, chin kitten
- bài 02: 3: environment, pigments, diet
- bài 03: 5 (!): adaptation, blubber, camouflage, behaviour, fennec fox
- bài 04: 5 (!): drip tips, carnivorous, canopy, epiphytes, pitcher plant
- bài 05: 1: finches
- bài 06: 3: best-suited, natural selection, compete
Bài vượt trần K14: **03**, **04**.

### dev pha A (09/12; Scientist #6 *Di truyền và thích nghi*)
(dev 09/12) Cây làm việc, `content-cli` bản SK-150 (`same-root-en.txt` đã có `bacterium bacteria`, `oasis oases`), `pgrep xcodebuild` rỗng trước khi chạy. Không sửa chữ `content/` (chỉ `ids`), không `tts`/`build`/`images fetch`, không đụng `apps/ios`. "Trước" = bản chép HEAD `a5b88a1` chạy bằng cùng máy hiện hành. Đầu ra: `/private/tmp/claude-501/s/235946646309/scratchpad/A/` (`validate-two-{head,after}.txt`, `validate-all-after.txt`, `terms-*.txt`, `forbid-sci.txt`, `images-*.txt`).

**1. `ids` (một lần):** 3 id mới, cả ba ở chủ đề này: `03` dòng 649 khối từ vựng `generation` (`7a83e681`), `03` dòng 660 `inherit` (`965367ec`), `04` dòng 626 `generation` (`f6afcfb7`). Không còn `id:` trống.

**2. `validate content --min-app-version 0.4.0 --key-points`: toàn kho 0 lỗi** (273 file, 708 cảnh báo). Chủ đề: 0 lỗi, 13 cảnh báo (HEAD 45). Theo mã, trước → sau: `rubric_axis_question` 6 → **0**; `rubric_lead_sentence` 15 → 3; `rubric_sentence_length` 10 → 1; `rubric_term_ceiling` 2 → **0**; `read_paragraph_chars` 4 → **0**; `rubric_*` tổng 33 → **4**; `hint_too_long`, `hint_names_position`, `key_point_picture`, `md_bad_value`, `md_ref_unknown`, `image_*` 0 → 0; `alt_words_en` 1 → 1 (như HEAD: `06:552` q3 "Deep-beaked finches by big seeds; a small-beaked one leaves" 11 từ; không do lô sinh ra nhưng `06` đã sửa nên nên rút luôn); `md_needs_check` 7 → 7 file. Không có dòng "rubric: miễn" (không chỗ nào được miễn bằng `>`).
**Phải sửa trước TTS (mới do lô sinh ra):**
- `age_words_en` 1: `06:561` q3 `explanation_wrong.en` 17 từ (tối đa 15): "The words are natural selection: the ones that suit their home best survive and pass on features." → content-editor F.
- `rubric_sentence_length` 1: `04:127` read_p3 "Tall trees spread their leaves like a roof, so it is dark below." 13 từ, không dòng `>` lý do (K6): rút còn ≤ 12 từ hoặc ghi `>` trích câu.
- `rubric_lead_sentence` 3, cả ba ở `05` vì từ `finches` (K1, K3): `05:118` read_p2 "Island finches have different beaks…", `05:126` read_p3 "…collected some of these finches.", `05:155` read_p4 "In a drought, finches with bigger beaks…". F đổi câu đầu bằng "birds" hoặc pm nhận `finch` là tên sinh vật cụ thể (đã nhận ở Quyết định 3 phần tên thẻ, chưa nhận cho câu đầu đoạn).

**3. K14 máy (`terms`, trần 4; `--unbold topic` = `group`, hai chế độ cho cùng số), trước → sau**
| Bài | trước (HEAD, máy hiện hành) | sau (từ) |
| --- | --- | --- |
| 01 | 2 | 2: inherits, chin kitten |
| 02 | 3 | 3: environment, pigment, diet |
| 03 | 5 (!) | **3**: adaptation, camouflage, fennec fox |
| 04 | 5 (!) | **3**: drip tip, epiphytes, carnivorous |
| 05 | 1 | 1: finches |
| 06 | 3 | 3: best-suited, natural selection, compete |
Không bài nào vượt trần 4. `fennec fox` (03) còn là từ máy đếm (nhãn thẻ), trong trần, pm chưa cần nhận. `pitcher plant` hết khỏi bài 04 (khối từ vựng `pitcher_plant` bị bỏ, xem mục 6).
**Đối chiếu `01` (E đếm tay 4: inherit, variation, litter, family tree; máy 2):** `variation` và `litter` "đã gặp ở bài trước" (Scientist đã học trước chủ đề này), `family tree` "bỏ qua (từ thường)", `Mum cat`/`spot kitten` không tính. Máy tính `inherits` (bold + từ vựng) và `chin kitten` (nhãn thẻ Chơi). Số máy 2 = HEAD 2; tay 4 > máy do hai từ đã học và một từ thường. → pm quyết: nhận máy 2.
**Bài ngoài lô đổi K14 so HEAD (`terms --group scientist`, 67 bài):** **không bài nào** (chỉ 4 dòng của chủ đề này đổi). `trai-dat-dang-nong-len` (học sau): 01 5, 02 3, **03 5 (!)**, 04 2, 05 1, **06 6 (!)**, 07 3, 08 3, giống hệt HEAD; hai bài 03, 06 vượt trần từ trước (nợ SK-151/A5), không do lô này. Số bài Scientist vượt trần 10 → **8**.

**4. Ký tự từng đoạn đọc (code point, bỏ `**`; trần 260, soạn ≤ 245, EN ≤ 235 khi VI ≥ 235)**
| Bài | EN đoạn 1–5 | VI đoạn 1–5 |
| --- | --- | --- |
| 01 | 140 / 226 / 217 / 215 / 199 | 133 / 201 / 197 / 215 / 212 |
| 02 | 177 / 217 / 231 / 227 / 227 | 175 / 212 / **235** / 233 / 228 |
| 03 | 217 / 234 / 220 / 226 / 233 | 214 / 227 / 226 / 213 / 230 |
| 04 | 186 / 183 / 218 / 190 / 229 | 177 / 175 / 222 / 191 / 210 |
| 05 | 181 / 171 / **236** / 224 / 228 | 179 / 163 / 229 / 210 / 229 |
| 06 | 181 / 197 / 232 / 233 / 221 | 190 / 199 / 233 / 230 / 232 |
Không đoạn nào > 260 hay > 245. Đoạn > 235: `05` đoạn 3 EN 236 (VI 229 < 235, nên đạt luật 245); `02` đoạn 3 VI 235 (EN 231 ≤ 235, đạt). Mọi đoạn còn lại EN và VI ≤ 234.

**5. Ghép ý chính (`--key-points`; gap = điểm ô chọn − ô cao kế): 0 `key_point_picture`**
| Bài | ô ghép | gap |
| --- | --- | --- |
| 01 | [2,3,4] | 4, 3, 2 |
| 02 | **[1,3,4]** | 4, 2, 4 |
| 03 | [2,3,5] | 2, **1**, 2 |
| 04 | [2,4,5] | 8, 6, 6 |
| 05 | [2,4,5] | 4, 4, 4 |
| 06 | [1,3,5] | **1**, 4, 5 |
→ ios-dev: `QuizWaveOneTests.swift:839–844`: chỉ **`di-truyen-hay-moi-truong` dòng 840 đổi `[1, 2, 4]` → `[1, 3, 4]`**; năm dòng còn lại khớp. Gap 1 ở `03` ý 2 và `06` ý 1 (không hoà): nâng lên ≥ 2 nếu E/F còn làm được bằng chữ câu đầu đoạn.

**6. `images check` và khoá ảnh:** 6 file chọn ảnh · lệch khung **0** · `image_small` **0** · `image_reused` **0**. So khoá ảnh trong bài (máy `imageRefs`) với file chọn ảnh, và `same_as`: **0 con trỏ chết** (gồm hai con trỏ trong chủ đề: `05` w2 → `04` read_p4 và `06` w1 → `05` read_p3, còn đúng; không chủ đề khác trỏ vào).
Hình đang **thiếu** (khoá có trong chữ, chưa có mục chọn ảnh) → designer: `01` `q2.q2_one`, `q4.q4_foal`; `02` `w1.w1_siblings`, `q1.q1_shade`; `03` `q2.q2_burrow`, `q2.q2_hump`, `q2.q2_generation`, `q3.q3_grew`, `q4.q4_fat`, `q5.q5_hump`, `vocab.generation`, `vocab.inherit`; `04` `vocab.generation`; `05`, `06` không thiếu. (`q2_burrow`, `q4_fat` không có trong danh sách hình mới của E; designer xem.)
Khoá **mồ côi** (có mục chọn ảnh, chữ không còn) → designer gỡ sau khi grep `same_as` (đã grep: 0 con trỏ tới): `01` `q2.q2_chose`, `q4.q4_tadpole`; `02` `w1.w1_bed`, `q1.q1_haircut`; `03` `q2.q2_blubber`, `q2.q2_behaviour`, `q2.q2_diet`, `q3.q3_diet`, `q4.q4_blubber`, `q5.q5_seals`, `vocab.blubber`, `vocab.behaviour`; `04` `vocab.canopy`, `vocab.pitcher_plant`. Đúng danh sách của E; thêm `q2_burrow`/`q4_fat` thiếu và `vocab.pitcher_plant` (F bỏ khối từ vựng, ticket chưa ghi) mồ côi.

**7. `id:` và `version`**
- `git diff -U0 | grep '^[-+]id:'` chủ đề này: 5 `-id:` và 3 `+id:`. Bị bỏ: `03` `blubber` (`7d994e29`), `behaviour` (`1292ef63`); `04` `canopy` (`db88a7a4`), `pitcher_plant` (`9458a7c7`). Thêm: ba khối trên mục 1. `blubber`, `behaviour`, `canopy` **khớp** quyết định đã ghi; **`04` `pitcher_plant` bị bỏ khối từ vựng không có trong Quyết định/Thảo luận** (F nên ghi lý do; tên thẻ thưởng `nepenthes_rajah` vẫn dùng "pitcher plant" ở `fact`). Không id nào khác đổi.
- `version`: không khối nào quá HEAD + 1 hay giảm. Tăng 1 → 2: `01` q1, q2, q4; `02` w1, q1, q5; `03` read, new_words, q1–q6, open; `04` new_words, q2; `05`, `06` không đổi `version`. Khớp dự kiến E, F (`04` new_words, q2).

**8. Chữ cấm (chữ bé đọc/nghe; bỏ dòng `>`, `brief`, `note`, mục Ghi chú, dòng `- **`)** không có `kill`, `giết`, `wanted`, `gene`, `DNA`, `ADN`, `race`, `chủng tộc`, `eugenics`, `ưu sinh`, `chọn giống`, `climate change`, `biến đổi khí hậu`, `hunt`, `prey`, `bị ăn`, `chim ăn`-nghĩa bị ăn. Còn dính, cần tester/pm đọc:
- `breed`/`bred` (tiêu chí nghiệm thu liệt kê `breed`): `05:590` "Big beaks survived and bred" (`point open_survive` của Câu hỏi mở), `06:780` "Best-suited survive and breed" (`point open_selection`). Nghĩa là chim sinh sản, không phải người chọn giống; F đổi "had young" như đoạn đọc cho sạch grep.
- `tried`/`cố gắng` (lựa chọn sai kiểu Lamarck, có feedback sửa): `01:671-672` "The tallest plants tried harder to grow" / "Cây cao nhất đã cố gắng mọc hơn"; `06:708-709` "Pale moths tried harder to hide" / "Bướm nhạt cố gắng ẩn nấp hơn"; `06:707` feedback "Cố gắng hơn không làm đổi…". Lời lựa chọn sai có lý do (nêu để bé loại), pm nhận theo ngoại lệ "lời Na sai".
- `strongest`: `06:206` đoạn đọc "not always the biggest or strongest" (phủ định), `06:724` + `_topic.md:84` statement Na sai "only the biggest and strongest animals survive" (misconception), `06:737` giải thích "not always the strongest", `_topic.md:86` correction. Đều phủ định hoặc lời Na sai.
- `cao hơn`: `01:670` (cây), `04:242`, `06:655` (`image.alt.vi`, không đọc ra), `04:648` fact thẻ "nắp ấm cao hơn cây thước kẻ": so chiều cao cây/vật, không xếp hạng con người. `ăn thịt` (nghĩa "cây ăn thịt" = carnivorous): `04:161, 372, 374, 618, 620`, `05:75` (nhãn/từ vựng/đoạn VI); tiêu chí liệt kê `ăn thịt` nhưng đây là tên cây bắt côn trùng, không cảnh săn; pm quyết nhận hay đổi "cây bắt côn trùng".
- `eaten` (hồng hạc ăn tôm): `02:273`, `02:591`; không phải bị ăn.
Không có `wanted`, `muốn`, `cần thì mọc`, `survival of the fittest` trong chữ bé đọc.

**9. Test iOS:** không `*.swift`/`.xcstrings` nào gắn chuỗi "Pick all the right answers" cho `05` q4. Chuỗi còn ở `apps/ios/TestContent/scientist/fixture-scientist-blocks/…lesson.json:875` (fixture, không phải bài thật) và `Localizable.xcstrings:4655` là chữ UI "Choose all the right answers." (đúng cho `multi_choice`); không cần sửa. `05` q4 hiện là `multi_choice` một đáp án đúng, `instruction` "Pick the right answer or answers.": không test nào đòi chuỗi cũ. Test cần đổi duy nhất do lô này: `QuizWaveOneTests.swift:840` (mục 5).

### dev pha A2 (09/12; Scientist #6; chưa `tts`, chưa `build`, không đụng `apps/ios`; `06` `read_p1` hình do designer A đang vẽ: bỏ qua)
(dev 09/12) `pgrep xcodebuild` rỗng. `ids`: 0 id mới (không còn `id:` trống). Đầu ra: `/private/tmp/claude-501/s/235946646309/scratchpad/A2/`.
**1. `validate` toàn kho: 0 lỗi** (686 cảnh báo). Chủ đề, HEAD → pha A → A2: `rubric_axis_question` 6 → 0 → 0; `rubric_lead_sentence` 15 → 3 → **0**; `rubric_sentence_length` 10 → 1 → **0**; `rubric_term_ceiling` 2 → 0 → 0; `read_paragraph_chars` 4 → 0 → 0; `age_words_en` 0 → 1 → **0**; `hint_too_long`, `hint_names_position`, `key_point_picture`, `image_*` 0 → 0 → 0; `alt_words_en` 1 → 1 → **0**; còn `md_needs_check` 7 file. Cả chủ đề: 45 → 13 → **7** cảnh báo, không cái nào do lô sinh ra ngoài `[CẦN KIỂM]`.
**2. K14 máy (`terms`; `topic` = `group` cho chủ đề này):** 01 2 (inherits, chin kitten) · 02 3 (environment, pigment, diet) · 03 3 (adaptation, camouflage, fennec fox) · 04 3 (drip tip, epiphytes, carnivorous) · 05 1 (finches) · 06 3 (best-suited, natural selection, compete). Không bài vượt trần. **Bài ngoài lô, `--unbold topic` (mặc định): không đổi so HEAD.** **`--unbold group`:** `vong-doi-va-sinh-san/08` 5 → **6 (!)** (thêm `drought`: nay in đậm/từ vựng ở `05-mo-chim-tren-dao`, bài 08 Vòng đời dùng chữ thường; vượt trần 4, 5 đã vượt từ trước); `cac-vi-sao-va-vu-tru/08` 3 → 2 và `trai-dat-chuyen-dong/01` 4 → 3 (giảm). `trai-dat-dang-nong-len/03`, `/06` như HEAD. → pm: `drought` là từ thường, bài 08 Vòng đời học **trước** chủ đề này (thứ tự 5 < 8) nên thực tế không "chưa học"; nhận hay bỏ.
**3. Ký tự đoạn (EN/VI, code point; không đoạn nào > 235, max 235):** 01 140/133 · 226/201 · 217/197 · 215/215 · 199/212; 02 177/175 · 217/212 · 231/235 · 227/233 · 150/150; 03 217/214 · 234/227 · 220/226 · 226/213 · 233/230; 04 186/177 · 182/178 · 212/222 · 219/225 · 229/210; 05 175/179 · 169/160 · 234/226 · 222/207 · 218/221; 06 175/185 · 197/199 · 232/233 · 233/230 · 221/232. Bảng đoạn > 235: **trống**. Sát trần: `02` đoạn 3 VI 235 (EN 231, đạt), `03` đoạn 2 EN 234, `05` đoạn 3 EN 234.
**4. `id:`/`version`:** `-id` 8, `+id` 5. Bỏ khớp ticket: 03 `blubber`, `behaviour`; 04 `canopy`, `pitcher_plant` (F chưa ghi lý do, như pha A). **Mới ở A2:** 05 bỏ `crack` (`9a50907f`), `record` (`0211d115`), thêm `drought` (`ec51231e`), `survive` (`1310dcaf`); 06 bỏ `pass_on` (`6f0ea794`) → **F/E ghi lý do vào Quyết định** (ticket mới chỉ nói khối từ vựng 05, 06 "còn"). Thêm 03 `generation`, `inherit`, 04 `generation` (pha A). `version`: không khối nào > HEAD + 1; tăng 1 → 2: 01 w1, q1, q2, q4, q5; 02 w1, q1, q3, q5; 03 read, new_words, q1–q6, open; 04 w2, new_words, q2; 05 new_words, q2; 06 new_words, q4.
**5. Chữ cấm:** `breed`/`bred` **hết** (0). Còn như pha A: `tried harder`/`cố gắng` ở hai lựa chọn sai (`01:673-674`, `06:709-710`) + feedback `06:708`; `strongest` phủ định/Na sai (`06:207, 725, 738`, `_topic.md:84,86`); `ăn thịt` = cây ăn thịt (`04:162, 374, 376, 620, 622`, `05:75`); `cao hơn` về cây/vật; `eaten` hồng hạc (`02:273, 592`). Không `kill`, `giết`, `wanted`, `DNA`, `gene`, `race`, `chủng tộc`, `eugenics`.
**6. Ghép ý chính (ô; gap):** 01 [2,3,4] (4,3,2) · 02 [1,3,4] (3,2,5) · 03 [2,3,5] (2,**1**,2) · 04 [2,4,5] (8,2,6) · 05 [2,4,5] (4,4,4) · 06 [1,3,5] (**1**,4,5). 0 `key_point_picture`. → ios-dev: `QuizWaveOneTests.swift:840` `di-truyen-hay-moi-truong` `[1, 2, 4]` → `[1, 3, 4]`; năm dòng còn lại (839, 841–844) khớp. `KeyPointPicturesTests`: so cùng bảng.
**7. Ảnh:** `images check` 0 lệch khung, 0 `image_small`, 0 `image_reused`; khoá ảnh chữ ↔ file chọn ảnh: **0 thiếu, 0 mồ côi, 0 con trỏ chết** cả 6 bài (tính theo chữ hiện tại; `06` `read_p1` sẽ đổi khi designer A xong).

### dev pha A3 + TTS + build (09/12 đến 10/12; Scientist #6; **kết quả cuối, xong hết**)
(dev 10/12)
- A3: đạt hết (3 chỗ đỏ ban đầu đã được content-editor/designer sửa). `import` exit 0; `images fetch` exit 0.
- Clip EN: 269 clip mới / 444 dùng lại. Clip VI: 261 mới / 446 dùng lại (707 duy nhất). Thời gian TTS VI: 8 821 s (xong 02:04:32).
- Cờ ASR (clip VI mới, 0 cờ `long_pause`): **17 clip**: bài 01 ×3 (`learn/0/paragraphs/1`, `learn/0/paragraphs/4`, `quiz/1/explanation_wrong`), bài 02 ×2 (`learn/0/paragraphs/0`, `learn/0/paragraphs/1`), bài 03 ×10 (`learn/0/paragraphs/2`, `play/messages/done`, `quiz/1/hint`, `quiz/1/explanation_correct`, `quiz/1/explanation_wrong`, `quiz/1/bank/2/feedback`, `quiz/2/options/2/feedback`, `quiz/4/options/2/feedback`, `quiz/4/options/3/feedback`, `open_response/sample_answer`), bài 05 ×1 (`learn/0/paragraphs/2`, câu Sác-lơ Đác-uyn), bài 06 ×1 (`play/cards/5/feedback`). Tổng 17 clip có cờ `asr`; chữ đầy đủ trong `content/.audio/report-di-truyen-va-thich-nghi-01_02_03_04_05_06-vi.json` (chạy `flags.mjs`). Cần tai người nghe lại, nhất là bài 03 (cụm 'nguỵ trang', 'bướu').
- Swap: đầu lượt TTS used 16 790 MB / free 1 642 MB, sau VI used 18 414 MB / free 1 041 MB (total 19 456 MB). `pgrep xcodebuild` rỗng trước build.
- Lúc 23:36 có hai bản `run-vi.sh` chạy trùng. Phiên chính đã dừng cả hai trước khi chúng ghi clip, rồi chạy lại một bản (23:37). Không clip nào bị ghi hai lần.
- `tools/content-cli/tts-vi/variants.json`: +2 133 dòng, 0 dòng xoá (so với `variants.before.json` 133 690 → 135 823 dòng; toàn bộ phần thêm là của lô 8, cả hai chủ đề). `tools/content-cli/data/same-root-en.txt` +2 dòng (đã có sẵn trong cây làm việc, không phải do build).
- Build toàn kho (273 file JSON, `--min-app-version 0.4.0 --require-lang en,vi`): gói phẳng `content_version` **56527c6a175e**; gói tách (`pack-split/remote`) **11c1b0575cde**. Ảnh 5 641 (`CHECK_PACK_IMAGE_COUNT`). Exit code: `build` phẳng 0 · `build --split` 0 · `publish --dry-run` 0 · `check-pack` phẳng 0 · `check-pack` remote 0 · `check-bundle` 0. Không publish thật.
- Mã gói từng chủ đề (sha256 pack.json 12 ký tự đầu · version): phẳng và tách giống nhau.
  - `di-truyen-va-thich-nghi`: sha256 **11e8f5ab47ee** · version **b3b718811d4a**

### ios-dev 09/12 (test lô 8)
(ios-dev 09/12; chung SK-154 + SK-155. Chỉ sửa `apps/ios`, chỉ code: **chưa build, chưa chạy test, không simulator** vì dev sắp `tts`/`build`. Không đụng 4 file đường bay thẻ (không có thay đổi chưa commit trong `apps/ios` ngoài 3 file dưới), không `content/`. Không commit.)

**Ghép ý chính đối chiếu:** chạy `keyPointPictures` của `reference-engine.mjs` trên md hiện tại (script `/private/tmp/claude-501/s/235946646309/scratchpad/ios-lo8/kp.mjs`): 13 bài ra đúng bảng dev A2 (Scientist 01 [2,3,4] · 02 [1,3,4] · 03 [2,3,5] · 04 [2,4,5] · 05 [2,4,5] · 06 [1,3,5]; Discoverer 01–04 [2,3,4], 05–07 [2,3,5]). Mọi bài hai chủ đề đều lệch 1-2-3 nên đều có dòng (luật bảng giữ; `moved == table.count` không đổi số). **Lưu ý A3:** nếu content-editor đổi câu đầu `04` `read_p4` (đoạn đang 246/248) thì chạy lại script; ô [2,4,5] đổi thì báo ios-dev.

**File đổi (3)**
- `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift` (`KeyPointPicturesTests.table`): `di-truyen-hay-moi-truong` `[1, 2, 4]` → `[1, 3, 4]`; `song-ho…/nuoc-ngam`, `vong-tuan-hoan-cua-nuoc`, `sinh-vat-o-song-va-ho` `[2, 3, 4]` → `[2, 3, 5]`; chú thích SK-154, SK-155 (nhãn ô theo thứ tự mới, bài nào sát: `dong-vat-thich-nghi` ý 2, `thich-nghi-tot-thi-song-sot` ý 1 hơn một điểm).
- `apps/ios/ScienceKidsUITests/SK109ScientistTopic8UITests.swift`: chú thích SK-154 (khoá đổi; 3 test cũ đọc lại với md: bài 1 thí nghiệm "Measure a handful of beans", 4 món, `axis`; bài 6 "Hidden beetles", 4 món, `cycle`: **khớp, không sửa**). **Mới** `testLesson3RebuiltAxisToReward` (bài 03 dựng lại, `axis` bốn cáo, `checkRecap: true`, ảnh `sk154-l3-*`); **mới** `testEveryParagraphWithVIFits` (6 × 5 = 30 đoạn, `PackPlay.expectEveryParagraphFits`, tóm tắt `sk154-fit-summary`).
- `apps/ios/ScienceKidsUITests/SK117DiscovererPlayUITests.swift`: tóm tắt ở SK-155.

**Grep lại `apps/ios` (test, app; bỏ `TestContent`):** `w1_ladybird_larva`, `q2_flat`, `q2_hooked`, `q4_finches`, `pass_on`, `crack`, `record`, `canopy`, `pitcher_plant`, `blubber`, `behaviour`, `well`, `w3_granite`, "Pick all the right answers": **0 chỗ gắn**. `ContentPackTests:123–124` (6 bài), `InfoPlistTests.collectibleSetNamesScientistLate` (`adaptations` "Adaptation cards"/"Thẻ thích nghi") và `collectibleSetNames` (`rivers_lakes`), `OnboardingTests:531–534` (#10 7 bài), `SyllabusTests:213–224`: đúng như cũ. Bộ thẻ, 13 thẻ thưởng (`id`, `set`) không đổi trong lô.

**Lệnh cho tester (một lượt chung SK-154 + SK-155, chỉ iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`)**

*Trước khi chạy:* dev đã `tts` + `build` xong (phẳng + `--split`), `pgrep -fl "content-cli|cli.ts"` rỗng; swap free ≥ 0,5 GB (không đủ thì ghi nợ "chưa chạy simulator"). Build một lần từ `apps/ios`:
```
xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -derivedDataPath build/DerivedData 2>&1 | tee build/sk154-155-build.log
```
Mong `** TEST BUILD SUCCEEDED **`; đỏ biên dịch ở 3 file trên thì trả ios-dev. Rồi `xcrun simctl boot 3E0435D8-0B03-460B-B11D-6C953E81D0EA`; có tool simulator thì VOLUME_DOWN 20 lần.

*Test (từ `apps/ios`):*
```
TEST_RUNNER_SK_MUTE_AUDIO=1 \
TEST_RUNNER_SK116_TOPICS=evolution-and-inheritance,new-rivers-and-lakes \
xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -derivedDataPath build/DerivedData -resultBundlePath build/sk154-155.xcresult \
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
  -only-testing:ScienceKidsUITests/SK109ScientistTopic8UITests \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testRiversLesson6CycleToReward \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testEveryRiversLessonOpensItsPlay \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testEveryScientistBoard \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testEveryDiscovererBoard \
  2>&1 | tee build/sk154-155.log
```
Xong `xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA` (không `shutdown all`).

*Thời lượng ước:* build 1–5 phút; unit ~5 phút; SK109 5 test ~12 phút (bản đồ ~40 s, bài 1 và 6 có thí nghiệm ~150 s mỗi bài, bài 3 ~110 s, 30 đoạn ~220 s); SK117 2 test ~5 phút (bài 6 ~100 s, mở Chơi 7 bài); SK116 2 test ~5 phút (6 bảng Scientist, 4 bảng Discoverer). **Tổng ≈ 30 phút.** Thiếu giờ thì tối thiểu: `KeyPointPicturesTests`, `ContentPackTests`, `InfoPlistTests`, `SK109…/testLesson3RebuiltAxisToReward`, `SK109…/testEveryParagraphWithVIFits`, `SK117…/testRiversLesson6CycleToReward`.

### tester nghiệm thu (10/12)
(tester 10/12, một lượt simulator chung SK-154 + SK-155.) iPhone 16 `3E0435D8` duy nhất, tắt tiếng `TEST_RUNNER_SK_MUTE_AUDIO=1`, `TEST_RUNNER_SK116_TOPICS=evolution-and-inheritance,new-rivers-and-lakes`; không tool VOLUME nên không bấm; `pgrep content-cli|xcodebuild` rỗng trước chạy; đã `simctl shutdown`. Swap đầu used 13 560 MB / free 775 MB, cuối used 14 580 MB / free 779 MB (>= 0,5 GB). `build-for-testing`: `** TEST BUILD SUCCEEDED **` (log `apps/ios/build/sk154-155-build.log`). `test-without-building` đúng lệnh ios-dev ghi: `** TEST EXECUTE SUCCEEDED **`, xcresult 137 test, 0 fail, 0 skip (`apps/ios/build/sk154-155.xcresult`, log `build/sk154-155.log`), ~11 phút chạy. Gồm `KeyPointPicturesTests`, `InfoPlistTests`, `ContentPackTests` ✔; UI 9/9: SK109 5 (bản đồ 6 bài, bài 1 và 6 thí nghiệm tới Thưởng, bài 3 `axis` tới Thưởng, 30 đoạn fit), SK117 2 (bài 6 `cycle` tới Thưởng có Tổng kết, mở Chơi 7 bài), SK116 2. Fit: `DOES NOT FIT` 0; "30 paragraphs" (Scientist #6); đoạn chặt nhất gap 30,3 pt (bài 3 đoạn 2 và 5, bài 5 đoạn 3, bài 6 đoạn 3 và 4); không đoạn nào < 30 pt. SK116: `scientist: 6 boards, 57 names, 0 problems, 0 names cut`; `discoverer: 4 boards, 31 names, 0 problems, 0 names cut`.
Không chạy được `swift test` SKKit trên macOS (`Package.swift` báo `Sync` 10.13 vs `Auth` 13.0, lỗi cấu hình có từ trước, không do lô); các test SKKit chạy qua xcodebuild trên simulator như trên.
Chưa kiểm: iPad, máy khác iPhone 16, VoiceOver, ảnh chụp màn hình (chưa mở), chấm lại K1–K16 từng bài, grep chữ cấm, `terms`/`validate` (không thuộc lượt simulator này). Tiêu chí tick được: dòng "Test iOS phụ thuộc chữ bài xanh" phần test/fit/chơi trọn một bài; các ô còn lại chưa tick.
**Kết luận phần test iOS: ĐẠT** (không lỗi chặn, không lỗi).

### pm nghiệm thu (10/12)
(pm 10/12) Đối chiếu 11 tiêu chí với bằng chứng ở Quyết định và Thảo luận: **10/11 đạt**, ô commit để phiên chính tick sau khi commit. Ghi lại:
- Chấm rubric: các vòng tester rubric (vòng 1, vòng 2 ĐẠT 6/6) chỉ chép kết luận vào Quyết định, không có mục Thảo luận riêng. Lô sau: tester dán bảng chấm vòng 2 vào Thảo luận.
- Vòng 3, A3: A3 lần đầu đỏ 3 chỗ, sửa xong, A3 chạy lại đạt (validate 0 lỗi, `terms` trong trần, ký tự đoạn, `version`, chữ cấm). Ticket không ghi đủ 3 chỗ đó là gì; không chặn vì A3 lần hai đạt và fit trên máy thật 30/30.
  - (phiên chính 10/12, bổ sung) 3 chỗ đỏ A3 lần đầu, phiên chính sửa (vòng 4): `04` `read_p4` EN 246 / VI 248 + `rubric_lead_sentence` (`epiphytes` ở câu đầu) → trả câu đầu "Soil gives plants nutrients." · "Đất cho cây chất khoáng." (EN 219 / VI 216); `06` `read_p1`/`vocab.compete` `alt_words_en` 11 → "Many tiny young frogs on wet mud by a pond" (9 từ, `title` trong `thich-nghi-tot-thi-song-sot.json` đổi theo); SK-155 `02` `tray.tray_falls` `alt_words_en` 12 → 9 từ. Ghép ý chính bài 04 chạy lại sau sửa vẫn `[2, 4, 5]`.
- Nợ chuyển A5: `vong-doi-va-sinh-san/08` K14 `--unbold group` 6 (`drought`); `swift test` SKKit trên macOS lỗi `Package.swift` (`Sync` macOS 10.13 vs `Auth` macOS 13.0) → ios-dev.

**`[CẦN KIỂM]` mới của lô** (so bản chép HEAD `a5b88a1`; 54 → 59 dòng cờ cả chủ đề; dòng cũ đổi chữ không kể):
- `01:134` so sánh **hạt cườm**: mỗi bên bố mẹ góp một phần đặc điểm, mỗi con nhận phần khác nhau (rủi ro bé hiểu "đặc điểm là vật rời").
- `03:131` hai so sánh: tai to mỏng mất nhiệt nhanh **"như canh trong bát rộng"**; khác biệt nhỏ cộng dồn **"như giọt nước làm đầy cốc"** (dùng lại *Lịch sử Trái Đất* bài 7).
- `04:98` tầng lá **"như căn phòng có mái lá"** (lá vẫn cho lọt ít sáng); cây nhận đặc điểm từ bố mẹ **"như mèo con"**.
- `05:97` **"mỏ như một dụng cụ"**; một loài tách thành nhiều loài **"như một con đường chia thành nhiều lối"** (loài không đi theo đích).
- `06:157` "giọt nước làm đầy cốc" (như trên); `06:176` số liệu mới thay rùa biển: **ếch đẻ hàng trăm tới hàng nghìn trứng, rất ít con sống tới trưởng thành; bồ công anh ~150–200 hạt mỗi bông**. Dòng này còn dẫn nguồn NOAA/USFWS về rùa biển (sót từ bản cũ) → content-editor sửa nguồn ở lần chạm bài kế (nợ nhẹ A5, không ảnh hưởng chữ bé đọc).
