# SK-152 · Lô D7 Discoverer: viết lại #9 *Nước đổi dạng* theo rubric K1–K16 (SK-125 giai đoạn 2)

Trạng thái: done (09/12, commit `7374c3c`; pm nghiệm thu) · Ngày: 2026-12-09 · Phụ trách: content-editor (G: bài 01–04 + phần chung `_topic.md`; H: bài 05–07) → designer (ảnh mới nếu cần) → dev (pipeline) → ios-dev (test) · Tester: tester
Nguồn: `docs/learning-philosophy.md` mục 6 (rubric K1–K16 bản 1.1); `content/TEMPLATE.md` (SK-126); `syllabus-progression.md` mục 7, 8; `docs/audit/sk-125-mau-truoc-sau.md` bài 2 (giọng mẫu Discoverer, bài trăng); SK-148 (lô D6: luật soạn, quyết định K14, `version`); SK-144, SK-139, SK-140 (lô D4–D5); `content/discoverer/nuoc-doi-dang/_topic.md` (Kế hoạch bảy bài, Luật chung, **Tên gọi thống nhất**, Ranh giới, **Chữ cấm**, An toàn, Quy ước hình, Hình dùng chung, Ghép ý chính, Khởi động, Đáp án Đúng/Sai); SK-067 (soạn gốc chủ đề), SK-117 lô 2 (Chơi mới của chủ đề); SK-150 (máy đếm K14 bản mới).

## Mục tiêu
Bé Discoverer (lớp 2–4) đọc 7 bài *Nước đổi dạng* là hiểu: mỗi bài có câu hỏi trục, ô Học mở bằng thứ quen, ý trước tên sau; ý khó thấy (vật rắn giữ hình, chất lỏng chảy theo vật chứa, chất khí lan đầy chỗ trống; không khí không thấy mà chiếm chỗ; băng và nước là cùng một thứ; nước đổi dạng ở mức nóng nhất định; hơi nước không thấy mà vẫn còn; hơi nước gặp lạnh thành giọt; băng trên núi trượt chậm, băng nổi) có so sánh đời thường đúng khoa học; gợi ý và giải thích Quiz nói vì sao, đúng dữ kiện.

## Phạm vi
- 7 bài `content/discoverer/nuoc-doi-dang/01-the-ran-long-va-khi`, `02-khong-khi-o-quanh-ta`, `03-bang-tan-nuoc-dong-bang`, `04-nong-len-lanh-di`, `05-nuoc-bay-hoi`, `06-suong-may-va-giot-nuoc`, `07-bang-o-hai-cuc-va-tren-nui-cao`.
- `_topic.md`: G sửa phần chung (Câu hỏi lớn nếu cần, "Kế hoạch bảy bài", "Tên gọi thống nhất", "Ghép ý chính với ô Học", "Khởi động", "Đáp án Đúng/Sai", `multi_choice`, Chấm Mức nếu đổi tải từ) và misconception, `## Lộ trình` bài 01–04; H sửa khối bài 05–07. **Đọc lại file ngay trước mỗi lần sửa, chỉ sửa khối của mình**; đổi phần chung thì ghi Thảo luận.
- Chấm K1–K16 từng bài, xếp bậc, sửa theo bậc. Bài 07 (`review`) giữ vai trò ôn và trả lời Câu hỏi lớn.
- Ảnh: **chữ đổi, ảnh giữ**. Ảnh mới chỉ khi lựa chọn bị thay, thẻ Chơi/`order_sequence` đổi hay ô đổi hẳn chủ thể. Chỉ CC0/PD/PDM/CC BY hoặc giấy cắt style E; không AI, không BY-SA, không bản đồ; đúng "Quy ước hình" `_topic.md` (không nhiệt kế có vạch/số, không làn khói cho "hơi nước", không mô hình hạt, không nhãn hiệu).
- Pipeline chung với SK-151 (một lần build). *Nước đổi dạng* **không** nằm trong bundle đóng sẵn; `check-bundle` vẫn chạy. ios-dev sửa test ghi cứng chữ (Phụ thuộc).

## Ngoài phạm vi
- Chủ đề khác (Discoverer #3 *Hô hấp*, #5 *Thời tiết*, #6 *Đá và đất*, #7 *Hệ Mặt Trời*, #8 *Đại dương*, #10 *Sông hồ*; Scientist #9). Câu Khởi động trỏ `recall_from` sang chủ đề khác chỉ đổi phía bài này.
- Đổi thứ tự, tên, số bài; đổi dạng Chơi (SK-117); đổi `format`/DOK (trừ khi dựng lại cần, ghi lý do).

## Luật soạn (bắt buộc; đủ chi tiết ở SK-148, SK-144)
- Giữ `id:`; khối mới `id:` trống. `version` theo SK-047: đổi đáp án/lựa chọn/hỏi điều khác → tăng; chỉ đổi chữ cùng nghĩa → **giữ**. Mỗi khối **chỉ HEAD + 1** trong cả lô.
- **Trần (Discoverer):** K14 ≤ 3 thuật ngữ mới mỗi bài. "Đã học" tính trong Discoverer theo `order` chủ đề rồi số bài: *Nước đổi dạng* đứng sau #1–#8 (đã viết lại hết; kiểm bằng `terms`). **Không tính Explorer.** Từ SK-150 máy đếm cả thuật ngữ dùng không in đậm; content-editor vẫn đếm tay trước khi giao. Từ core 2–4; câu chính và ví dụ EN ≤ 10 từ, ví dụ nên ≤ 8; K15 câu chính một sự kiện, **≤ 3 ví dụ mỗi ô** (ví dụ Việt Nam theo G5 không tính); K16 ≤ 1 số mỗi ô, số có mốc quen ("không độ C", "một trăm độ C" theo Quyết định 4 của chủ đề).
- **Bài dễ vượt trần (đọc trước khi soạn):** bài 04 (temperature, thermometer, boil + degree, heat), bài 05 (evaporate, water vapour + salt flat, puddle), bài 06 (condense, dew, droplet + fog, mist), bài 07 (glacier, iceberg, float + pole), bài 01 (solid, liquid, gas: kiểm `terms` xem *Đá và đất* 14, *Hệ Mặt Trời* đã dạy chưa). Cách giảm: từ `extra` không cần cho ý chính nói bằng lời thường, không khối từ vựng; từ thường (shape, pour, dry, heat, snow) pm xét không tính.
- **Chữ cấm** ở `_topic.md` (mục "Ranh giới với các nhóm khác", khối "Chữ cấm trong chữ bé nghe"): particle, molecule, atom, phân tử, nguyên tử, melting point, boiling point, điểm nóng chảy, điểm sôi, energy, năng lượng nhiệt, pressure, áp suất; water cycle, vòng tuần hoàn, precipitation; climate change, global warming, sea level rise, pollution, endangered (trừ một câu cầu nối bài 07); dissolve, hoà tan; steam; dry ice, liquid nitrogen; data logger; tên người; map, bản đồ, Biển Đông, Hoàng Sa, Trường Sa. Giữ nguyên ở mọi chữ bé đọc hay nghe, **kể cả so sánh mới**. Theo đúng bảng "Tên gọi thống nhất" (vật rắn/chất lỏng/chất khí; băng vs nước đá; "hơi nước" luôn kèm "không nhìn thấy được" lần đầu mỗi bài; không "vô hình", không "chất rắn").
- **So sánh mới phải đúng ở điểm được so (K4):** không mô hình hạt; hơi nước không so với khói hay làn trắng trên nồi (làn trắng là giọt nước nhỏ); băng nổi không giải thích bằng "nhẹ hơn" sai khoa học (nếu cần: "băng chiếm nhiều chỗ hơn nước cùng lượng", `[CẦN KIỂM]`); không khí chiếm chỗ nói bằng cảnh bé làm được.
- **An toàn:** ô "Cùng người lớn" chỉ ở bài 04 (giữ câu chính, nhãn, vị trí ô cuối khối `explore`, màu `nau_dat`); bài 5, 6, 7 cố ý không có ô an toàn; không câu Khởi động/Quiz nào hỏi đun nước, bếp, lửa, an toàn. Nhiệt kế đúng một ô Học (G2).
- **Giải thích, gợi ý, `feedback`:** mỗi câu EN ≤ 10 từ (`age_words_en` Discoverer); gợi ý trong trần `hint_too_long`; không gọi vật theo vị trí hình. **Đếm từ** trước khi giao.
- **Câu hỏi trục:** `> Câu hỏi trục: <EN> · <VI>` ngay dưới `## Học`; bản VI cũng là câu hỏi; **ô cuối (không tính ô "Cùng người lớn") trả lời câu đó**; ≥ 1 câu hỏi dẫn ở câu chính hoặc ví dụ, hoặc mạch kể.
- **Ghép ý chính:** ghép với nhãn + câu chính của ô; `validate --key-points` 0 `key_point_picture`; ý chính ≤ 2 câu, mỗi câu ≤ 10 từ (K9). Bảng hiện tại ở `QuizWaveOneTests.swift` ~723–729; đổi ô ghép thì ghi → ios-dev và sửa bảng "Ghép ý chính với ô Học" của `_topic.md`.
- **`text.vi:` không có `**`**. **Miễn cảnh báo máy (SK-135):** dòng `>` mở bằng `K<số>:` là lệnh miễn; ghi chú soát viết `> Soát K…`. Ưu tiên sửa chữ.
- **Bài học lô D1–D6:** K5 (ô cuối trả lời trục), K8 (ý chính tả trước, tên sau; không "X is called Y", không "X is/are <thuật ngữ>"), K10 (Quiz, Khởi động, thẻ Chơi, lựa chọn đúng chỉ hỏi điều ô Học **của bài này** nói; gợi ý/giải thích không thêm kiến thức; dòng `> dựa trên ô <nhãn>` từng câu), K13 (có "vì/nên" hoặc so sánh, không chép câu chính), K4 (gợi ý không lộ đáp án), K11 ("chọn tất cả" khớp số đáp án; hai lựa chọn không gần trùng), feedback đúng dữ kiện của câu và hình. Từ vựng ≥ 4 khối (bỏ từ thì thêm từ đã học hay từ máy không đếm). Chữ VI ASR hay nghe sai (danh sách "Đọc bằng máy" của `_topic.md`) thì cân nhắc đồng nghĩa sớm.
- **Câu Khởi động trỏ bài đã viết lại:** soát mọi `recall_from` sang #1–#8 (ví dụ bài 01 w3 ↔ *Đá và đất* bài 14 nhân ngoài lỏng; bài 03 w2 ↔ *Thời tiết* bài 2 mưa đá; bài 04 w2 ↔ *Hệ Mặt Trời* Mặt Trời là khí nóng; bài 05 ↔ *Đại dương* bài 02 muối ở lại khi nước khô đi) còn hỏi đúng điều bài kia **nay** dạy; không thì đổi (tăng `version`).
- So sánh mới: `> [CẦN KIỂM]`. Tự chấm: `> K1–K16 (SK-152, 09/12): …` dưới `## Ý chính`; tự soát K3, K5, K8, K10, K13 từng bài.
- Giữ G1–G5 (bài tự nhiên; ví dụ tự nhiên trước, đồ vật sau; ví dụ chung thế giới, Việt Nam đứng cạnh), luật `_topic.md`, song ngữ, luật hình, SK-044, SK-047.

## Tiêu chí nghiệm thu
- [x] 7/7 bài có dòng tự chấm và `> Câu hỏi trục:`; **tester chấm lại ≥ 3 bài trước TTS** đủ K1–K16 (một của G, một của H, gồm bài 05 bay hơi hoặc 06 ngưng tụ, và bài 04) và soát K3, K5, K8, K10, K13 các bài còn lại; không trượt tiêu chí nặng. (pm 09/12: tester vòng 1 chấm đủ 02, 04, 06, bắt 1 nặng `04` q5/q6; vòng 2 ĐẠT.)
- [x] Chữ cấm của `_topic.md`: tester grep cả chủ đề (chữ bé đọc, nghe; trừ dòng `>`, `image.brief`, `note`, mục Ghi chú), đọc từng chỗ còn lại; so sánh mới không trái mục K4 ở trên. (tester vòng 1, 2: 0; pm grep lại sau vòng 4 trên `0*.md`, đủ danh sách Luật soạn + "vô hình", "chất rắn": mọi chỗ khớp đều ở dòng `>`, `image.brief` hay danh sách "Không dùng" của Quy ước hình; chữ bé đọc, nghe 0.)
- [x] `content-cli terms` chủ đề (bản sau SK-150): không bài K14 máy > 3, hoặc phần vượt chỉ là từ đời thường / tên vật cụ thể pm nhận có lý do; bảng trước → sau ở Thảo luận; `terms` cả nhóm Discoverer: không bài ngoài lô tăng K14 (hoặc pm nhận).
- [x] `validate` toàn kho 0 lỗi; `validate --key-points` 0 `key_point_picture` ở chủ đề; `rubric_*` trước → sau ở Thảo luận; `rubric_axis_question` = 0; `age_words_en`, `hint_too_long`, `hint_names_position` mới = 0 **trước TTS**.
- [x] Không `id:` cũ bị đổi/xoá ngoài khối bỏ có lý do; `version` đúng quy ước (HEAD + 1). (dev A2, A3: 0 lệch; `04 new_words` = 2.)
- [x] Ảnh mới (nếu có) đúng giấy phép, credit, không AI; ảnh bỏ đã grep `same_as` chéo chủ đề; không khoá mồ côi, không con trỏ chết. (designer vòng 2: 0 ảnh mới, 4 chỗ `image_reused` đổi sang ảnh có sẵn kèm credit CC0 / CC BY 2.0 / CC BY 4.0; `images check` 0 / 0 / 0.)
- [x] `tts` EN + VI (VI trên đầu ra EN), `build` (phẳng + `--split`), `check-pack`, `check-bundle` exit 0; số clip mới ở Thảo luận; cờ ASR VI vào `docs/cho-duy.md` mục 8. (dev A3: EN 143 / VI 140, 9 cờ `asr`; `nuoc-doi-dang` `d6527426675d` → `b78f288457ed`; exit 0.)
- [x] Test iOS xanh: `KeyPointPicturesTests` (dòng `nuoc-doi-dang/*`), `SK117DiscovererPlayUITests` (bài *Nước đổi dạng*, gồm `testWaterLesson6StackToReward`), `OnboardingTests` (~529, slug), test khác grep được theo slug, khoá chủ đề và chữ ghi cứng; `SK116` quét bảng Discoverer của chủ đề; iPhone 16 (tắt tiếng) chơi trọn **một bài** của lô. Swap < 0,5 GB thì ghi nợ "chưa chạy simulator".
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận → pm cộng vào `cho-duy.md` mục 9.
- [x] Commit một lần bằng `git commit -- <đường dẫn>`, message có `SK-152`, dòng cuối `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` (đổi từ Fable 5.2 theo phiên chính 09/12). (`7374c3c`, 15 file.)

## Phụ thuộc
- SK-150 (máy đếm) trước pha A. SK-151 song song; một lần build, một lượt simulator chung.
- Test ghi cứng chữ/khoá (grep 09/12; ios-dev grep lại theo slug và khoá chủ đề): `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift` ~723–729; `apps/ios/ScienceKidsTests/OnboardingTests.swift:529`; `apps/ios/ScienceKidsUITests/SK117DiscovererPlayUITests.swift` (lô 2 *Nước đổi dạng*); `apps/ios/ScienceKidsUITests/SK061SkyRunUITests.swift`, `SK116ArrangeLabelsUITests.swift` (grep `water_states`/slug); `InfoPlistTests.swift` (bộ `water_states`).
- **Không sửa, không commit** 4 file đường bay thẻ đang chờ Duy (`PlayDragParts.swift`, `OneBasketSortStep.swift`, `SortStep.swift`, `BasketFlightTests.swift`).

## Quyết định đã ghi
- (pm 09/12) **Một ticket 7 bài, hai content-editor (G 01–04, H 05–07)** như SK-148. Lý do: TTS VI Discoverer 7–8 bài khoảng 25–40 phút (lô 6 *Đại dương* 36 phút).
- (pm 09/12) Tester chấm đủ **3 bài** (thay 2): lô 6 cho thấy tự chấm 0 vẫn sót lỗi nặng; bài 04 có ô an toàn và nhiệt kế (G2, G3) nên chấm đủ.
- (pm 09/12, chép SK-148) K14 máy vượt trần: từ đời thường không gọi tên khái niệm → không tính (dev thêm `non-concept-words-en.txt` sau khi pm nhận từng từ); tên vật, nơi chốn cụ thể có ảnh, không core, không hỏi như khái niệm → nhận ở mức bài. pm quyết từng từ ngay sau dev pha A.
- (pm 09/12) `age_words_en`/`hint_too_long`/`hint_names_position` mới phải sửa trước TTS; không miễn.

- (pm 09/12, sau G, H) **Nhận bậc và cấu trúc:** 01, 04, 05, 06, 07 viết lại chữ; 02, 03 dựng lại; đổi thứ tự ô để ô cuối trả lời trục (ghép dự kiến 02 [2,3,5], 03 [2,3,5], 05 [2,3,5], 06 [2,3,4] và đổi thứ tự ý chính, 07 [2,3,5]); bỏ khối từ vựng `degree` (04), `droplet`, `mist` (06), thêm `cloud` (06). Máy xác nhận ở pha A; ios-dev sửa `QuizWaveOneTests` theo máy.
- (pm 09/12) **K14, quyết trước pha A:**
  - từ thường, không tính: `container`, `breeze`, `snow`, `shape`, `pour`, `dry`, `heat`; `droplet(s)` (tên bài 06 khớp `syllabus.json`, không đổi được) là "giọt nhỏ", từ tả, không tính; máy đếm thì dev thêm vào `non-concept-words-en.txt` sau khi pm thấy số;
  - tên vật cụ thể có ảnh, không core: `icicle`, `meltwater stream` (nhãn thẻ Chơi 07; nếu luật cụm SK-145 đã bỏ vì `melt`, `water`, `stream` đều đã dạy thì thôi) nhận ở mức bài;
  - `degrees Celsius` (04): đơn vị đo, K16 lo; nếu máy đếm `degree` thì nhận ở mức bài (khối từ vựng đã bỏ, ô Nhiệt kế nói bằng "không độ C", "một trăm độ C").
- (pm 09/12) Nhận ô cầu nối "Tan nhanh hơn" bài 07 đứng trước ô cuối (ô cuối Tảng băng trôi trả lời trục); câu cầu nối là ngoại lệ duy nhất của chữ cấm (Quyết định 6 của chủ đề), tester soát chữ.
- (pm 09/12) `water vapour` ở bài 01 giữ (Ranh giới cho phép nhắc hơi nước là chất khí không nhìn thấy ở bài 1; bài 06 w2 dựa vào). Bài 05 vì thế gặp lại từ này, không tính K14 lần hai.
- (pm 09/12) **Phần chung `_topic.md` H đề xuất mà chưa ai sửa** (Kế hoạch bảy bài dòng 5–7, Ghép ý chính dòng 05–07, Đáp án Đúng/Sai bài 05 q1, `multi_choice` bài 05): content-editor vòng 2 chép theo chữ H ghi ở Thảo luận. Câu hỏi của H cho G (bài 01 câu cát, bài 03 "băng và nước cùng một thứ", bài 04 "zero degrees Celsius"): vòng 2 đối chiếu chữ G hiện tại với Khởi động bài 05 w1, 06 w2, 07 w2, w3; lệch thì sửa phía Khởi động.
- (pm 09/12) Ảnh: không hình mới. Designer gỡ khoá `vocab.degree`, `vocab.droplet`, `vocab.mist` (grep `same_as` chéo chủ đề trước), sửa `title` theo `alt` mới (`q3_iceberg` bài 03, "pond" bài 05/06 w1, "white breath" bài 06); khối `cloud` mới `same_as` ảnh mây có sẵn trong chủ đề hay *Thời tiết*.

- (pm 09/12, sau dev pha A) **K14 máy 1·1·1·2·1·2·2, không bài vượt trần.** Nhận: `zero degrees` (04, nhãn ô, đơn vị; K16 lo), `icicle` (03), `meltwater stream` (07) mức bài; `noon`, `blurry` (chênh `--unbold group`) là từ thường. `dinosaur`, `droplet` máy không đếm: không thêm `non-concept-words-en.txt`. Ngoài lô Discoverer chỉ `anh-sang-bong-va-cau-vong/04` 4 → 3 (giảm): nhận.
- (pm 09/12, sau dev pha A) **Ghép máy khớp dự kiến:** `QuizWaveOneTests` ~723–729 đổi 02, 03, 05, 07 sang [2,3,5]; 01, 04, 06 giữ (→ ios-dev).
- (pm 09/12) **Vòng 2 (một content-editor, cả G và H; song song tester chấm rubric):** 04 `new_words` `version` 1 → 2 (G đổi khối mà chưa tăng); brief `06:273` (`image_reuse_target_missing`, `q2_cloud` đã gỡ) → trỏ ảnh còn có; phần chung `_topic.md` theo chữ H đề xuất (Kế hoạch bảy bài dòng 5–7, Ghép ý chính 05–07, Đáp án Đúng/Sai bài 05 q1, `multi_choice` bài 05); đối chiếu chữ G hiện tại với Khởi động 05 w1, 06 w2, 07 w2, w3 (câu cát bài 01, "băng và nước cùng một thứ" bài 03, "không độ C" bài 04); tuỳ chọn rút ví dụ 9–10 từ về ≤ 8 khi không mất ý (28 chỗ, mục tiêu mềm).
- (pm 09/12) `image_reused` `twice_in_run` 4 chỗ (02 w2/`q2_blue`; 05 w2/`q3_rocks`, `q3_waterhole`/q6; 06 w3/`q3_cloud`) có từ trước lô: không chặn; vòng 2 đổi brief "Dùng lại" sang ảnh khác **có sẵn** nếu được mà không đổi ý câu, không thì ghi nợ A5 (như *Đại dương* lô 6).

- (pm 09/12, sau vòng 2) `image_reused` 4 chỗ: content-editor không đổi được vì ảnh do `same_as` trong `content/images/` quyết → **designer** làm trong lượt này (đổi `same_as` sang ảnh khác có sẵn cùng nội dung, sửa brief cho khớp; đề xuất của content-editor: 06 `q3_cloud` → `q4_cloudy` hoặc `reward.big_cloud`, 05 q6 dùng ảnh/cắt khác, 02 `q2_blue`, 05 `q3_rocks` designer chọn). Không có ảnh thay hợp thì nợ A5. 28 ví dụ 9–10 từ: giữ (mục tiêu mềm), không nợ.
- (pm 09/12, sau tester rubric vòng 1: 1 nặng, 02 và 06 đạt K1–K16) **Vòng 3 trước TTS** (một content-editor, cả G và H, kèm nhẹ của nợ SK-147):
  - nặng: `04` q5, q6 hỏi luật thí nghiệm công bằng ("Both cubes must be the same size") mà không ô Học nào bài 04 nói → thêm một ví dụ vào ô liên quan (giữ ≤ 3 ví dụ mỗi ô, ≤ 10 từ; ví dụ: hai viên băng cùng cỡ, một ở nắng một ở bóng râm) và bỏ gợi ý tự nói luật ("Remember: a fair test changes only one thing.") → gợi ý trỏ cảnh quen;
  - nhẹ, chỉ đổi chữ, sửa hết: K13 `02:501`, `02:542`, `04:64` → có vì/nên; K2 `02:172` "wind is air that is moving" (đưa về đúng ý ô hoặc tách); K11 `04` lựa chọn "wind", "rain" cho "Ice melts when the {1} rises above zero" → lựa chọn sai bé nghĩ thật (ví dụ "sunlight", "water"?) nếu ảnh/khối cho phép, không thì giữ; K16 `04:182–189` lặp "zero" → còn một số mỗi ô; `06:530` hint "empty cold glass from the fridge" mâu thuẫn `06:536` → sửa khớp; `06:19` Mục tiêu VI "hơi nước" kèm "không nhìn thấy được"; K11 `06:435` "river", `07:361`, `07:379` ("sandy beach", "rice field") → lựa chọn sai bé nghĩ thật nếu đổi nhãn mà ảnh vẫn đúng, không thì nợ; K3 `03:197` "freezing cold" trước ô Đóng băng → "very cold"; `04:80` "burning rock" → "very hot rock"; alt `06:301` nói trước đáp án q1 → tả cảnh không lộ;
  - **K13 với q6** (`explanation_correct` = `correction` theo SK-047 ở 01–06): **miễn K13** cho `explanation_correct` của q6 khi chữ là `correction` (thẻ ôn "Ý sai → Ý đúng" cần câu đúng ngắn, SK-047); `explanation_wrong` q6 vẫn phải có lý do. Áp cả SK-151.
  - nợ SK-147 (nhẹ, chỉ chữ): VI "sên" → "sên trần" ở `da-dang-su-song/03` (dòng ~195, ~475); dòng `>` "câu một 12 từ" sửa số đúng; `05` w1 dòng `>` "ô Học 3" → "ô Food for many".
  - sau vòng: dev pha A2 (validate, `--key-points`, `terms`, ký tự); tester vòng 2 chấm lại lỗi nặng `04`.
- (pm 09/12, sau vòng 3 + designer vòng 2) **Nhận nợ K11 nhẹ cần ảnh mới:** `04` q2 "wind", "rain"; `06` q3 "river"; `07` q1 "sandy beach", "rice field" (nhãn gắn ảnh có sẵn; đổi nhãn làm ảnh sai) → A5. `image_reused` 4 chỗ designer đã đổi sang ảnh có sẵn: hết nợ. Vòng 4 nhỏ: `05` q6 `hint` "dry pond" → "drying puddle" (ảnh mới là vũng nước trên đường); `title` alt w1 bài 06 (designer).
- (pm 09/12, sau tester rubric vòng 2 **ĐẠT** và dev pha A2 0 lỗi, K14 1·1·1·2·1·2·2) **Vòng 4 nhỏ** (cùng content-editor với SK-151): `05` q6 hint "drying puddle"; `02` q4 `explanation`/feedback "air bubbled out first" → theo đúng ô ("as"/cùng lúc; K13); `04` q3 "Pick all…" một đáp án → "Pick the right answer or answers" (như SK-151). **Nhận** `04` ví dụ ba (thí nghiệm công bằng) mở ý khác trong ô (K2 nhẹ): q5, q6 cần luật này ở ô Học; một câu ví dụ là cách nhẹ nhất. Title w1 bài 06: ảnh Commons giữ tên gốc theo luật `fetch`; alt mới không lộ đáp án: xong.
- (pm 09/12) ios-dev: `QuizWaveOneTests.swift` dòng 724, 725, 727, 729 → `[2, 3, 5]` (dev pha A2); 723, 726, 728 giữ.

## Câu hỏi còn mở

## Thảo luận

### content-editor H (bài 05–07, 09/12, nháp AI)

Đã sửa `05-nuoc-bay-hoi.md`, `06-suong-may-va-giot-nuoc.md`, `07-bang-o-hai-cuc-va-tren-nui-cao.md` và ba khối misconception của H trong `_topic.md` (xem dưới). Không chạy lệnh nào (không có Bash): số từ, K14, ghép ý chính đều **đếm tay**, máy ở pha A kiểm lại. Không commit.

**Bảng bài**

| Bài | Bậc | Trượt trước (tự chấm) → sau | K14 tay (từ) |
| --- | --- | --- | --- |
| 05 | viết lại chữ | K1, K3, K4, K5, K8, K10 (q1, q3, q5), K13, K15 → 0 | 3 (evaporate, water vapour, salt flat). `puddle`, `drought`, `salt`, `shade`, `invisible` đã học; `dry` từ thường; `waterhole` bỏ khỏi chữ bé đọc, nói "pond" |
| 06 | viết lại chữ | K3, K4, K5, K8, K10 (q6), K13, K14 (máy 5), K15 → 0 | 3 (condense, dew, fog). `water vapour`, `evaporate` học ở bài 05; `cloud` học ở *Thời tiết* bài 1. Bỏ `droplet`, `mist` khỏi chữ bé đọc. **Rủi ro:** tên bài có "droplets" (không đổi được); nếu máy đếm tiêu đề thì 4 |
| 07 | viết lại chữ | K3, K4, K5, K8, K10 (q5, q6), K13, K14 (máy 4), K15 → 0 | 3 (glacier, iceberg, pole). `float` đã học ở *Cây sống thế nào* bài 7; `snow`, `ice` học ở bài 03; bỏ "frost" (nói "thin ice") |

Cả ba bài không trượt K1–K16 nào sau sửa theo đếm tay; dòng `> K1–K16 (SK-152, 09/12)` và `> Soát K3, K5, K8, K10, K13` nằm dưới `## Ý chính` mỗi bài. Câu chính, ví dụ, `explanation_*`, `hint`, `feedback` mới: ≤ 10 từ EN, đếm tay từng câu; ≤ 3 ví dụ mỗi ô (không tính ví dụ Việt Nam). Mỗi câu Khởi động và Quiz có dòng `> dựa trên …`.

**Câu hỏi trục (ô cuối trả lời)**
- 05: "Where does puddle water go when it dries?" · "Nước trong vũng đi đâu khi vũng khô đi?" Ô cuối: Vẫn còn đó.
- 06: "Where do dew and clouds come from?" · "Sương và mây từ đâu mà có?" Ô cuối: Ngưng tụ.
- 07: "How does ice travel from a mountain to the sea?" · "Băng đi từ trên núi xuống biển thế nào?" Ô cuối: Tảng băng trôi. Bài ôn trả lời Câu hỏi lớn ở mức ôn qua ô Nước đóng băng (băng ↔ nước), ba câu Khởi động và bảng Chơi sáu ô (đủ ba thể); không đổi Câu hỏi lớn.

**Ghép ý chính dự kiến (cần ios-dev sửa `QuizWaveOneTests` ~723–729, `KeyPointPicturesTests`)**
- 05: ô mới theo thứ tự Muối còn lại · Bay hơi · Nhanh hơn · Cánh đồng muối · Vẫn còn đó → ghép **[2, 3, 5]** (trước [2, 3, 4]).
- 06: ô mới Bay vào không khí · Sương · Mây và sương mù · Ngưng tụ; **ý chính cũng đổi thứ tự** (sương, mây và sương mù, ngưng tụ) → ghép **[2, 3, 4]** (trước ý một ghép ô 2, ý hai ô 3, ý ba ô 4 nhưng theo thứ tự ý cũ: ngưng tụ, sương, mây).
- 07: ô mới Nước đóng băng · Băng quanh năm · Sông băng · Tan nhanh hơn · Tảng băng trôi → ghép **[2, 3, 5]** (trước [2, 3, 4]).
- Nội dung ý chính mới: 05 ý một "Puddle water goes up into the air. We say it evaporates." ý hai giữ, ý ba "The water is still there, a gas we cannot see. We call it water vapour."; 06 ý một "In the early morning, drops form on leaves and webs. We call them dew." ý hai "Clouds and fog are made of tiny drops of water." ý ba "Water vapour meets something cold and turns into drops. We say it condenses."; 07 ý một giữ, ý hai "Thick ice slides slowly down a mountain. We call it a glacier." ý ba "Big pieces of ice float, with most underwater. We call them icebergs." Mỗi ý trùng nguyên câu chính ô. Số điểm ghép đếm tay nằm ở dòng `>` đầu mục Học mỗi bài.

**`id` bỏ / khối mới.** Bỏ khối từ vựng bài 06 `droplet` (`11098fa6-ec69-4589-b1c8-4b7d3b1f670d`) và `mist` (`2a3e9acb-d47f-4233-8b34-7b719fca5e5c`) vì K14; thêm `cloud` (từ đã học, `id:` trống) để còn đủ bốn khối. Không `id` nào khác bị đổi hay xoá.

**`version` (HEAD đều là 1, chỉ HEAD + 1).** 05: `explore` 2, `q3` 2 (hai lựa chọn đổi nhãn: "a pond in the hot season", "wet rocks by the sea"). 06: `explore` 2, `new_words` 2. 07: `explore` 2. Chữ cùng nghĩa giữ `version` 1: mọi Khởi động, Quiz còn lại (q1, q2, q4, q5, q6 bài 05; q1 đến q6 bài 06 và 07), `new_words` bài 05, 07, Chơi cả ba bài.

**Khởi động đổi vì `recall_from` (soát 09/12).** 05: w1 ↔ bài 04 (G viết ý chính "Water freezes and ice melts at zero degrees Celsius.", cùng nghĩa, giữ); w2 ↔ *Đại dương* bài 7 (bài đó còn "at low tide, the sun dries the rocks", ốc "shuts its shell to stay wet"; đổi `explanation_correct` cho khớp "stay wet"); w3 ↔ *Thời tiết* bài 4 (ô Hạn hán nay không còn "the ground dries and cracks"; đổi `feedback_true` và `explanation_correct` sang "too little rain"). Bài *Đại dương* bài 2 nói "khô đi, muối ở lại", không "bay hơi": ô Muối còn lại bài 05 khớp. 06: w1 đổi gợi ý (cũ lộ đáp án); w3 ↔ *Thời tiết* bài 1 ("Clouds are made of tiny drops of water." còn đúng chữ), đổi gợi ý (bỏ "fog") và `explanation_correct`. 07: không đổi chữ câu nào; w1 ↔ bài 06 ô Sương (khớp bản mới); w2 giữ câu cát theo yêu cầu; w3 giữ.

**Ảnh cần mới:** không có. Chữ đổi, ảnh giữ; Chơi giữ. Chỉ đổi `alt` (designer ghi lại): "waterhole" → "pond" (05 ô Nhanh hơn, lựa chọn `q3_waterhole`, hình q6; 06 hình w1); "white mist" → "white breath" (06 ô Ngưng tụ, lựa chọn `q3_breath`). Ảnh các ô chỉ đổi thứ tự trong khối, không đổi ảnh nào. 07 không đổi `alt`.

**`[CẦN KIỂM]` mới (pm cộng vào `cho-duy.md` mục 9).** (1) 05: so sánh "like air, we cannot see it, but it is there" cho hơi nước; quần áo ướt khô nhanh hơn khi có nắng và gió. (2) 06: làn trắng của hơi thở ngày lạnh là "giọt nước nhỏ màu trắng"; cốc lạnh đọng nước ở mặt ngoài là nước từ không khí. (3) 07: so sánh "snow piles up and presses into ice, like a snowball"; sông băng "like a river, but too slow for us to see" (NSIDC "slow rivers of ice"); viên nước đá nổi trong cốc có phần lớn (khoảng chín phần mười) dưới mặt nước, giống tảng băng trôi; `correction` mới của `ice_sinks_in_water`. Đều đã ghi ở dòng `>` trong bài.

**`_topic.md`: H đã sửa** `note` ba key (`evaporated_water_is_gone`, `cold_glass_leaks`, `ice_sinks_in_water`) và `correction` của `ice_sinks_in_water` (giữ ý, thêm so sánh viên nước đá; bản cũ "Ice floats on water. Most of an iceberg is underwater."). `## Lộ trình` 05–07 **không đổi** (`play`, `q5`, `q6`, `tier` y nguyên). **Phần chung chưa sửa, → G (hoặc pm), đề xuất để khớp bài 05–07:**
- "Kế hoạch bảy bài": dòng 05 ý chính theo ba ý mới ở trên; dòng 06 từ `core` · `extra` thành "condense, dew · fog, cloud" (bỏ droplet, mist), ý chính theo thứ tự mới; dòng 07 ý chính hai, ba theo chữ mới.
- "Ghép ý chính với ô Học" dòng 5, 6, 7 theo số tay ở dòng `>` đầu mục Học mỗi bài.
- "Đáp án Đúng/Sai": dòng 5 q1 đổi chữ thành "We can see water vapour in the air." (đáp án vẫn Sai).
- "`multi_choice`": 05 q3 lựa chọn đúng nay "pond in the hot season", "salt flat", "wet rocks by the sea" (sai: mưa, thác nước; vẫn ba đúng); 06, 07 không đổi.
- "Tên gọi thống nhất": không đổi. "Hình dùng chung": không đổi key.

**Câu hỏi.**
- → pm: (a) máy SK-150 có đếm chữ trong tên bài ("Dew, clouds and droplets") vào K14 bài 06 không? Nếu có, K14 = 4 và cần pm nhận hoặc bỏ `fog`/`dew` khỏi core; (b) nhãn thẻ Chơi bài 07 `arrange_meltwater` "Meltwater stream" có thể bị đếm `meltwater` (ghép từ); nếu máy báo, đổi nhãn (hạn 17 ký tự, clip mới) hoặc pm nhận; (c) pm nhận bài 05 ví dụ Việt Nam: giữ "ruộng muối" ở ô Cánh đồng muối (đã là ví dụ thứ ba, không tính K15); (d) ô Tan nhanh hơn (câu cầu nối) bài 07 đứng giữa (trước ô cuối), không cuối; pm xác nhận theo Quyết định 6.
- → G: (a) bài 06 w2 ("Water vapour is a liquid", đáp án Sai) trỏ bài 01: bài 01 cần còn nói hơi nước là nước ở thể khí (ví dụ ba ô Chất khí bản hiện tại); nếu bỏ, báo H đổi `recall_from` sang bài 05; (b) bài 07 w2 giữ câu cát ("Sand pours, but each grain of sand is solid.") ↔ bài 01 `correction` của `pours_so_liquid`; (c) bài 07 w3 ↔ bài 03 ("Ice and water are two different things.", đáp án Sai) cần bài 03 còn dạy băng và nước là cùng một thứ; (d) bài 04 ý chính một giữ nghĩa "zero degrees Celsius" cho bài 05 w1; (e) nếu G sửa các bảng phần chung ở trên, dùng chữ H đã ghi.


### dev số trước (HEAD e23590c)
(dev 09/12) Đo trên bản chép `git archive HEAD content tools/content-cli/data` ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk150-152/head/` (không đụng `content/` đang sửa; không chạy `ids`, `tts`, `build`), bằng `content-cli` **sau SK-150** (thuật ngữ dùng không in đậm, phạm vi mặc định `--unbold topic` = cùng chủ đề; gộp gốc khác hậu tố; `tail` là từ thường; chưa commit, chờ tester), `--content-root` vào bản chép. Lệnh chạy lại sau khi sửa, từ `tools/content-cli`: `node src/cli.ts validate ../../content/discoverer/nuoc-doi-dang --min-app-version 0.4.0 --key-points` và `node src/cli.ts terms ../../content/discoverer/nuoc-doi-dang`; cả nhóm: `node src/cli.ts terms ../../content/discoverer`. Bản lưu `terms` cả ba nhóm (bản máy mới, HEAD e23590c, phạm vi `topic`; thêm `.../u-group/`, `.../u-all/` cho `--unbold group|all`) để pha A so "bài ngoài lô đổi K14": `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk150-152/terms-head-new/terms-{explorer,discoverer,scientist}.json|txt`. Bảng đổi K14 của SK-150 (40 bài toàn kho) ở Thảo luận SK-150 mục `### dev 09/12`; **bài của chủ đề này đổi so với máy SK-149: `01-the-ran-long-va-khi` 0 → 1 (+`water vapour`, không in đậm, [a]); bài 02–07 không đổi**.

#### Discoverer #9 `nuoc-doi-dang` (7 bài, không có bài lưu kho)
`validate --min-app-version 0.4.0 --key-points`: 8 file markdown (1 topic, 7 bài) · nhóm discoverer · 0 lỗi · 24 cảnh báo; theo mã: `rubric_axis_question` 7 · `rubric_key_point_name` 0 · `rubric_lead_sentence` 0 · `rubric_number_density` 0 · `rubric_sentence_length` 0 · `rubric_term_ceiling` 0 · `read_paragraph_chars` 0 · `age_words_en` 0 · `hint_too_long` 0 · `hint_names_position` 0 · `key_point_picture` 0 (tổng `rubric_*` = **7**). Mã khác ≠ 0: `md_needs_check` 8 · `topic_quiz_same_sequence` 3 · `warmup_same_format` 5 · `image_reuse_target_missing` 1. Chỗ miễn bằng dòng `>`: 0.
Theo bài (mọi mã ≠ md_needs_check): 01 warmup_same_format 1, axis_question 1 · 02 axis_question 1 · 03 axis_question 1 · 04 warmup_same_format 1, axis_question 1 · 05 warmup_same_format 1, axis_question 1 · 06 warmup_same_format 1, axis_question 1, image_reuse_target_missing 1 · 07 warmup_same_format 1, axis_question 1
K14 máy (`terms`, bản máy SK-150, trần 3; "(không in đậm)" = nguồn plain):
- bài 01: 1: water vapour (không in đậm)
- bài 02: 1: invisible
- bài 03: 1: icicle | cụm bị bỏ: icy poles
- bài 04: 3: zero degrees, temperature, degree
- bài 05: 1: evaporating
- bài 06: 3: dew, droplet, condensing
- bài 07: 2: glaciers, meltwater stream | cụm bị bỏ: icy peak
Bài vượt trần K14: không.
**Ký tự từng ô Học** (câu chính EN/VI · ví dụ EN, code point, bỏ `**`; Discoverer không có đoạn đọc nên không có `read_paragraph_chars`; script `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk150-152/cells.ts`):
| Bài | Ô (nhãn): câu chính EN/VI · ví dụ EN (ký tự) |
| --- | --- |
| 01 | All around us: 38/40 · [30,25,39] ; Solids: 28/36 · [21,37,37] ; Liquids: 52/52 · [23,39,28,30] ; Gases: 36/34 · [12,36,32,28] ; Water's three forms: 40/48 · [23,25,30,36] |
| 02 | Breathing: 30/26 · [26,42,24] ; Air is a gas: 42/71 · [34,23,30,28] ; Takes up space: 59/74 · [40,43,35,34] ; Signs of air: 47/55 · [36,42,34,26] ; Air in soil: 35/39 · [30,43,28,29] |
| 03 | Icy poles: 45/32 · [34,32,35,29] ; Melting: 40/31 · [46,27,31,29] ; Freezing: 47/42 · [43,48,36,26] ; Same water: 52/44 · [27,34,39] ; Rock melts too: 48/58 · [26,28,27,38] |
| 04 | Melt and freeze: 50/53 · [21,21,17] ; Thermometer: 49/50 · [35,28,29,32] ; Zero degrees: 52/40 · [36,34,31,29] ; Boiling: 50/37 · [26,51,33] ; Not all the same: 48/38 · [25,30,28,19] ; With grown-ups: 45/46 · [34,36,38] |
| 05 | Salt left behind: 45/43 · [26,27,24] ; Evaporating: 59/65 · [36,45,38,40] ; Faster: 49/47 · [45,34,46,49] ; Still there: 53/51 · [36,46,48,41] ; Salt flats: 54/54 · [37,47,47,44] |
| 06 | Into the air: 57/61 · [29,37,28,37] ; Condensing: 76/65 · [47,37,31,46] ; Dew: 51/51 · [35,41,46,39] ; Clouds and fog: 56/60 · [34,43,48,44] |
| 07 | Frozen water: 47/34 · [39,40,34,29] ; Ice all year: 52/59 · [34,49,41,44] ; Glaciers: 51/56 · [57,33,37,32] ; Icebergs: 57/62 · [40,40,40,34] ; Melting faster: 56/52 · [40] |
<details><summary>--key-points (ghép ý chính với ô Học, bản HEAD)</summary>

```
Ghép ý chính với ô Học (KeyPointPictures.match, validate --key-points):
content/discoverer/nuoc-doi-dang/01-the-ran-long-va-khi.md
  ô: 1 "All around us" · 2 "Solids" · 3 "Liquids" · 4 "Gases" · 5 "Water's three forms"
  ý 1 → ô 2 "Solids" · 4 từ chung (solid, keep, own, shap) · điểm theo ô [1, 4, 1, 0, 1]
  ý 2 → ô 3 "Liquids" · 5 từ chung (liquid, flow, tak, shap, container) · điểm theo ô [1, 1, 5, 0, 2]
  ý 3 → ô 4 "Gases" · 5 từ chung (gas, spread, fill, any, spac) · điểm theo ô [1, 0, 0, 5, 1]
content/discoverer/nuoc-doi-dang/02-khong-khi-o-quanh-ta.md
  ô: 1 "Breathing" · 2 "Air is a gas" · 3 "Takes up space" · 4 "Signs of air" · 5 "Air in soil"
  ý 1 → ô 2 "Air is a gas" · 4 từ chung (air, gas, invisibl, everywher) · điểm theo ô [1, 4, 1, 1, 1]
  ý 2 → ô 3 "Takes up space" · 7 từ chung (air, tak, spac, thing, look, empty, full) · điểm theo ô [1, 1, 7, 1, 2]
  ý 3 → ô 4 "Signs of air" · 5 từ chung (see, sign, air, bubbl, wind) · điểm theo ô [1, 1, 1, 5, 1]
content/discoverer/nuoc-doi-dang/03-bang-tan-nuoc-dong-bang.md
  ô: 1 "Icy poles" · 2 "Melting" · 3 "Freezing" · 4 "Same water" · 5 "Rock melts too"
  ý 1 → ô 2 "Melting" · 5 từ chung (ice, get, warm, melt, water) · điểm theo ô [1, 5, 3, 2, 1]
  ý 2 → ô 3 "Freezing" · 5 từ chung (water, get, cold, freez, ice) · điểm theo ô [1, 3, 5, 2, 0]
  ý 3 → ô 4 "Same water" · 6 từ chung (ice, water, sam, stuff, different, form) · điểm theo ô [1, 2, 2, 6, 0]
content/discoverer/nuoc-doi-dang/04-nong-len-lanh-di.md
  ô: 1 "Melt and freeze" · 2 "Thermometer" · 3 "Zero degrees" · 4 "Boiling" · 5 "Not all the same" · 6 "With grown-ups"
  ý 1 → ô 3 "Zero degrees" · 7 từ chung (water, freez, ice, melt, zero, degr, celsiu) · điểm theo ô [4, 0, 7, 3, 1, 1]
  ý 2 → ô 4 "Boiling" · 6 từ chung (water, hot, boil, hundr, degr, celsiu) · điểm theo ô [1, 1, 3, 6, 0, 3]
  ý 3 → ô 5 "Not all the same" · 4 từ chung (different, thing, melt, temperatur) · điểm theo ô [2, 0, 2, 0, 4, 0]
content/discoverer/nuoc-doi-dang/05-nuoc-bay-hoi.md
  ô: 1 "Salt left behind" · 2 "Evaporating" · 3 "Faster" · 4 "Still there" · 5 "Salt flats"
  ý 1 → ô 2 "Evaporating" · 5 từ chung (water, evaporat, turn, vapour, air) · điểm theo ô [1, 5, 2, 2, 1]
  ý 2 → ô 3 "Faster" · 7 từ chung (sun, warmth, wind, mak, water, evaporat, faster) · điểm theo ô [1, 2, 7, 1, 1]
  ý 3 → ô 4 "Still there" · 5 từ chung (cannot, see, water, vapour, still) · điểm theo ô [1, 2, 1, 5, 0]
content/discoverer/nuoc-doi-dang/06-suong-may-va-giot-nuoc.md
  ô: 1 "Into the air" · 2 "Condensing" · 3 "Dew" · 4 "Clouds and fog"
  ý 1 → ô 2 "Condensing" · 9 từ chung (water, vapour, meet, someth, cold, turn, drop, say, condens) · điểm theo ô [2, 9, 0, 2]
  ý 2 → ô 3 "Dew" · 6 từ chung (early, morn, dew, form, leav, web) · điểm theo ô [0, 0, 6, 0]
  ý 3 → ô 4 "Clouds and fog" · 7 từ chung (cloud, fog, tiny, droplet, mad, water, vapour) · điểm theo ô [2, 2, 0, 7]
content/discoverer/nuoc-doi-dang/07-bang-o-hai-cuc-va-tren-nui-cao.md
  ô: 1 "Frozen water" · 2 "Ice all year" · 3 "Glaciers" · 4 "Icebergs" · 5 "Melting faster"
  ý 1 → ô 2 "Ice all year" · 6 từ chung (pol, high, mountain, ice, stay, year) · điểm theo ô [1, 6, 1, 1, 1]
  ý 2 → ô 3 "Glaciers" · 6 từ chung (glacier, thick, ice, slid, slowly, downhill) · điểm theo ô [1, 1, 6, 1, 1]
  ý 3 → ô 4 "Icebergs" · 6 từ chung (ice, float, water, iceberg, hid, underwater) · điểm theo ô [2, 1, 1, 6, 1]
```
</details>

### content-editor G (bài 01–04, 09/12, nháp AI)

Đã sửa `01-the-ran-long-va-khi.md`, `02-khong-khi-o-quanh-ta.md`, `03-bang-tan-nuoc-dong-bang.md`, `04-nong-len-lanh-di.md` và phần chung của `_topic.md` (Kế hoạch bảy bài, Ghép ý chính, Tên gọi thống nhất, `note` ba key misconception 02–04, Lộ trình 01–04, một dòng câu hỏi trục). Không chạy lệnh nào (không có Bash): mọi số **đếm tay**, máy ở pha A kiểm lại. Không commit. Mỗi bài có dòng `> K1–K16 (SK-152, 09/12)` và `> Soát K3, K5, K8, K10, K13` dưới `## Ý chính`, dòng `> Câu hỏi trục` dưới `## Học`, và dòng `> dựa trên ô …` ở mọi câu Khởi động, Quiz.

**Bảng bài**

| Bài | Bậc | Trượt trước (tự chấm) → sau | K14 tay (từ) |
| --- | --- | --- | --- |
| 01 | viết lại chữ | K3, K4, K8, K10, K13 → 0 | 1 (water vapour, gọi tên ở ô Ba dạng); 2 nếu máy đếm `container` |
| 02 | dựng lại (đổi thứ tự ô) | K3, K4, K5, K8, K10, K13 → 0 | 1 (invisible); 2 nếu máy đếm `breeze` |
| 03 | dựng lại (đổi thứ tự ô) | K3, K5, K8, K10, K13, K15 → 0 | 3 (melt, freeze, ice); `icicle`, `snow` xin pm nhận (tên vật có ảnh) |
| 04 | viết lại chữ | K3, K5, K8, K13, K15, K16, K14 (4) → 0 | 3 (temperature, thermometer, boil); `heat` đã học; bỏ `degree` |

**Câu hỏi trục (ô cuối trả lời)**
- 01: "Is water a solid, a liquid or a gas?" · "Nước là vật rắn, chất lỏng hay chất khí?" Ô cuối: Ba dạng của nước.
- 02: "Is anything really empty?" · "Có chỗ nào thật sự trống rỗng không?" Ô cuối: Chiếm chỗ (đã chuyển xuống cuối).
- 03: "Are ice and water the same stuff?" · "Băng và nước có phải là cùng một thứ không?" Ô cuối: Cùng là nước (đã chuyển xuống cuối).
- 04: "How warm is warm enough to melt something?" · "Phải ấm đến mức nào thì một thứ mới tan?" Ô cuối (không tính "Cùng người lớn"): Mỗi thứ một khác.

**Ghép ý chính dự kiến (cần ios-dev sửa `QuizWaveOneTests` ~723–729, `KeyPointPicturesTests`)**
- 01: [2, 3, 4], giữ (ý chính không đổi chữ).
- 02: ô mới Thở · Không khí là chất khí · Dấu vết · Đất · Chiếm chỗ; ý một "We cannot see air, but it is everywhere. Air is an invisible gas." → ô 2 (năm điểm); ý hai dấu vết → ô 3; ý ba "Air takes up space…" → ô 5. Ghép **[2, 3, 5]** (trước [2, 3, 4]); ý hai, ba đổi chỗ.
- 03: ô mới Cực băng · Tan chảy · Đóng băng · Tan cả đá · Cùng là nước; ý một "Warm ice turns into water. We call this melting." → ô 2; ý hai "Very cold water turns into ice. We call this freezing." → ô 3; ý ba → ô 5. Ghép **[2, 3, 5]** (trước [2, 3, 4]).
- 04: ý một → ô 3 (giữ); ý hai "Very hot water bubbles hard. It boils at a hundred degrees Celsius." → ô 4; ý ba → ô 5. Ghép **[3, 4, 5]** giữ. Số điểm đếm tay ở `_topic.md` mục "Ghép ý chính" và dòng `>` đầu mục Học mỗi bài; máy kiểm lại bằng `validate --key-points`.

**`id` bỏ / khối mới.** Bỏ khối từ vựng bài 04 `degree` (`adcc99cd-5571-4567-b8c0-dc183d9b5537`, K14). Không khối mới. Không `id` nào khác bị đổi hay xoá. Hai ô bài 02 và 03 chỉ đổi vị trí trong khối `explore`, `id` ô và ảnh giữ nguyên.

**`version` (HEAD đều 1, chỉ HEAD + 1).** 01: `explore` 2. 02: `explore` 2. 03: `explore` 2, `q3` 2 (lựa chọn `q3_iceberg` đổi nhãn "iceberg" → "huge ice in the sea"; từ vựng `ice` đổi câu ví dụ theo). 04: `explore` 2, `new_words` 2. Chữ cùng nghĩa giữ 1: Chơi cả bốn bài; Khởi động, Quiz còn lại.

**Khởi động đổi vì `recall_from` (soát 09/12).** 02: w1 ↔ bài 01 (ôn "A gas keeps its own shape", đổi `explanation_correct` sang "spreads out"); w2 ↔ *Đại dương* bài sóng (đổi `explanation_wrong`, "strong wind pushes more water"). 03: w2 ↔ *Thời tiết* bài giông (đổi `explanation_correct`, "ice bumps around in the cloud"). 04: w1 ↔ bài 03 ô Cùng là nước (đổi `explanation_wrong`, kể hai chiều đổi); w2 ↔ *Mặt Trời là ngôi sao gần ta nhất* (đổi `explanation_correct` sang ví dụ hai của ô A star); w3 ↔ *Nắng, mưa, gió, mây* (đổi `explanation_correct`, bỏ "melt ice and snow"). Bài 01 w1–w3: chỉ thêm dòng "dựa trên"; w2, w3 đổi giải thích.

**Ảnh cần mới (→ designer):** không có; chữ đổi, ảnh giữ. Việc cần designer: (1) bài 04 `vocab.degree` gỡ khoá (ảnh gốc `explore_freeze` bài 03 giữ, grep `same_as` trước khi gỡ); (2) bài 03 `q3_iceberg` đổi `alt` thành "huge ice in the sea" (hình giữ); (3) bài 04 ô Nước sôi không còn nói hơi nước: hình `explore_boil` giữ nguyên, làn trắng mỏng vẫn đúng.

**`[CẦN KIỂM]` mới (pm cộng vào `cho-duy.md` mục 9).** (1) 01: mùi cơm nấu lan khắp nhà là ví dụ chất khí lan ra. (2) 02: quả bóng bay phồng lên khi thổi không khí vào. (3) 03: bỏ chữ "iceberg" khỏi q3, dùng "huge ice in the sea"; không đổi nghĩa khoa học. (4) 04: so sánh nhiệt kế "like a ruler for hot and cold" (nhiệt kế đo mức nóng lạnh, không nói đo "nhiệt"); câu chính "a tube with red liquid" khớp hình giấy cắt, thực tế có nhiệt kế cột bạc. Đều ghi ở dòng `>` trong bài.

**`_topic.md` G đã sửa:** `Kế hoạch bảy bài` dòng 2, 3, 4 (ý chính, từ `core`); `Ghép ý chính` dòng 2–4 và ba dòng chú; `Tên gọi thống nhất` (hơi nước, nhiệt kế, độ C); ba `note` misconception (02, 03, 04); bảng `Bài 1–4 không dạy` (hơi nước bài 4); `Lộ trình` 01–04 mỗi bài một dòng `> SK-152`; một dòng câu hỏi trục. `Khởi động` (bảng), `Đáp án Đúng/Sai` và `multi_choice` **không đổi** (câu hỏi giữ chữ); chỉ q3 bài 03 đổi nhãn lựa chọn, `multi_choice` của bài 03 không liệt kê nhãn nên không sửa bảng. Phần chung của H (dòng 5, 6, 7 ở "Kế hoạch bảy bài", "Ghép ý chính", Đáp án Đúng/Sai q1 bài 05, `multi_choice` bài 05) **G chưa sửa**, để H hoặc pm theo chữ H đã ghi ở trên (tránh sửa chồng).

**Câu hỏi.**
- → pm: (a) `icicle`, `snow` (bài 03, K14 máy đếm từ thường có ảnh) và `container` (bài 01), `breeze` (bài 02) có tính không; (b) "degrees Celsius" đi cùng số ở bài 04 có bị máy đếm `degree` thành từ thứ tư; (c) bài 01 phải giữ "water vapour" (bài 06 w2 của H dựa vào đây; đã giữ ở ô Ba dạng ví dụ ba).
- → H: bài 05 w1 ↔ bài 04 ý chính một "Water freezes and ice melts at zero degrees Celsius." giữ nguyên chữ; bài 07 w3 ↔ bài 03 "Ice and water are two different things." vẫn đúng (ô Cùng là nước, ý chính ba giữ); bài 07 w2 ↔ bài 01 `pours_so_liquid`, `correction` giữ; bài 04 ô Nước sôi **không còn** "water vapour", bài 05 không được dựa vào đó.
- → ios-dev: `QuizWaveOneTests` ~723–729 bài 02, 03 đổi [2, 3, 4] → [2, 3, 5]; nhãn "iceberg" ở q3 bài 03 → "huge ice in the sea"; cảnh báo `warmup_same_format` (01, 04) không đổi.

### dev pha A (09/12; phần Discoverer #9 *Nước đổi dạng*)
(dev 09/12) Cây làm việc, `content-cli` có SK-150, không sửa chữ `content/` (chỉ `ids` một lần: khối `cloud` bài 06 dòng 570 nhận `a022933c-9862-41ec-a9c9-33ebb36edeab`), không `tts`/`build`, không đụng `apps/ios`. Đầu ra: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk150-152/phaA/` (`validate-disc9.txt`, `terms-disc9-{topic,group}.txt`, `cells-disc9.txt`).

**1. `validate --min-app-version 0.4.0 --key-points`: chủ đề 0 lỗi, 17 cảnh báo (HEAD 24); toàn kho 5 lỗi, cả năm ở Scientist #5 (xem SK-151), không lỗi chặn ở *Nước đổi dạng*.** Theo mã trước → sau: `rubric_axis_question` 7 → **0**, `rubric_*` tổng 7 → **0**, `age_words_en`, `hint_too_long`, `hint_names_position`, `key_point_picture`, `md_bad_value`, `md_ref_unknown` 0 → 0. Còn như HEAD (không do lô này sinh ra, ngoài `rubric`): `warmup_same_format` 5 (01 `:39`, 04 `:42`, 05 `:42`, 06 `:42`, 07 `:41`: ba câu Khởi động cùng `true_false`), `topic_quiz_same_sequence` 3 (`_topic.md:124`, `:133`, `:158`: 03–02, 04–03, 07–06 cùng dãy format; R3), `image_reuse_target_missing` 1 (06 `:273` `arrange_cloud` dùng lại `q2_cloud` ở `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`, hình đó không còn → designer/E trỏ lại), `md_needs_check` 8 file. Theo bài: 01 warmup 1; 02, 03 0; 04 warmup 1; 05 warmup 1; 06 warmup 1, image_reuse 1; 07 warmup 1.

**2. K14 máy (`terms`, `topic`; trần 3), trước → sau**
| Bài | trước | sau (từ) |
| --- | --- | --- |
| 01 | 1 | 1: water vapour (không in đậm; `container` không đếm) |
| 02 | 1 | 1: invisible |
| 03 | 1 | 1: icicle |
| 04 | 3 | **2**: zero degrees (nhãn ô "Zero degrees"), temperature; `degree` hết; `thermometer` "đã gặp" |
| 05 | 1 | 1: evaporating |
| 06 | 3 | **2**: dew, condensing; `droplet` hết (tên bài không bị đếm) |
| 07 | 2 | 2: glaciers, meltwater stream (nhãn Chơi, như HEAD) |
Không bài vượt trần. `terms --unbold group` chênh so `topic`: 04 +`noon` (hint w2 "a road feels at noon", dạy ở `anh-sang-bong-va-cau-vong/06`, order 12 là **bài sau** → 3 = trần); 06 +`blurry` (ví dụ ô Ngưng tụ/Mây "goes blurry", dạy ở `anh-sang-bong-va-cau-vong/04` order 12, bài sau → 3 = trần); bài 01, 02, 03, 05, 07 không chênh. → pm: `noon`, `blurry` là từ thường dùng chữ thường, dạy sau; nhận ở mức bài hay đổi chữ (06 đang đúng trần 3). Từ chưa có quyết: `zero degrees` (nhãn ô, đơn vị đo; Quyết định K14 nói nhận nếu máy đếm `degree`: máy đếm cụm nhãn, trong trần, đề nghị nhận), `meltwater stream`, `icicle` (đã nhận ở mức bài). `droplet(s)`: máy **không đếm** → **không thêm** `non-concept-words-en.txt` (bước 7), không bài nào đổi. Câu hỏi (a) của H: máy không đếm tiêu đề bài (06 = 2). Câu hỏi (b): máy không đếm `meltwater` riêng, chỉ cụm nhãn `meltwater stream` (07 = 2).
**Bài ngoài lô đổi K14:** `anh-sang-bong-va-cau-vong/04` 4 → 3 (`blurry` nay "đã gặp"; giảm; số bài Discoverer vượt trần 19 → 18); Explorer không đổi; chi tiết Scientist ở SK-151 (`trai-dat-dang-nong-len/03` 3 → 5).

**3. Ký tự và độ dài từng ô Học** (câu chính EN/VI · ví dụ EN, code point; Discoverer không có đoạn đọc): câu chính dài nhất 87 ký tự (07 Icebergs, VI), mỗi **câu** ≤ 10 từ (máy đếm: không câu chính nào có câu > 10 từ; ô 05 Still there 15 từ gồm hai câu, 06 Dew 14, 06 Condensing 13, 07 Glaciers 12, 07 Icebergs 12, 02 Takes up space 12, 05 Evaporating 11 từ cả ô); ví dụ EN ≤ 10 từ ở mọi ô, ví dụ > 8 từ: 28 cái (nhiều nhất 04 Thermometer 9/10/9 từ, 07 Ice all year 10/10, 05 Still there 10/9, 05 Faster 10); ví dụ nên ≤ 8 là mục tiêu mềm → G, H xem nếu muốn. ≤ 3 ví dụ mỗi ô trừ 07 Ice all year có 4 (ví dụ 4 là ví dụ Việt Nam, không tính). Bảng đầy đủ ở `cells-disc9.txt`.

**4. Ghép ý chính sau sửa (`--key-points`; gap = điểm ô chọn trừ ô cao kế)**
| Bài | ô ghép | gap | dự kiến G, H | `QuizWaveOneTests` ~723–729 | ios-dev |
| --- | --- | --- | --- | --- | --- |
| 01 | [2,3,4] | 3, 3, 4 | [2,3,4] | [2,3,4] | giữ |
| 02 | **[2,3,5]** | 3, 3, 5 | [2,3,5] | [2,3,4] | **đổi** |
| 03 | **[2,3,5]** | 2, 2, 4 | [2,3,5] | [2,3,4] | **đổi** |
| 04 | [3,4,5] | 3, 2, 2 | [3,4,5] | [3,4,5] | giữ |
| 05 | **[2,3,5]** | 4, 5, 6 | [2,3,5] | [2,3,4] | **đổi** |
| 06 | [2,3,4] | 7, 4, 7 | [2,3,4] | [2,3,4] | giữ (thứ tự ý đổi, ô ghép như cũ) |
| 07 | **[2,3,5]** | 4, 6, 5 | [2,3,5] | [2,3,4] | **đổi** |
Không gap ≤ 1, không hoà, không `key_point_picture`. Vậy ios-dev sửa bốn dòng 02, 03, 05, 07 thành [2, 3, 5] (và câu chú thích ở ~716–722 "takes groups 2, 3, 4" cũ). Dòng `QuizWaveOneTests` ~811–820 là Scientist (SK-151).

**5. Grep phụ**
- Chữ cấm của `_topic.md` (particle, molecule, atom, phân tử, nguyên tử, melting/boiling point, energy, pressure, water cycle, precipitation, climate change, global warming, sea level rise, pollution, endangered, dissolve, hoà tan, steam, dry ice, liquid nitrogen, data logger, map, bản đồ, Biển Đông, Hoàng Sa, Trường Sa, "chất rắn", "vô hình") trong chữ bé đọc/nghe (không tính `>`, `image.brief`, `image.alt`): **0** (ba dòng còn lại là mục "Không dùng" ở cuối bài 05, 06, 07, ghi chú soạn).
- `**` trong `text.vi`/`*.vi`: 0. `md_bad_value`, `md_ref_unknown`: 0.
- `id:` đổi/xoá: `degree` bài 04 `adcc99cd`, `droplet` `11098fa6` và `mist` `2a3e9acb` bài 06 bị bỏ, `cloud` bài 06 thêm; **khớp** danh sách G, H, không id nào khác.
- `version` ≤ HEAD + 1: đúng cả; khớp dự kiến (explore 2 ở 01–07; 03 q3 2; 05 q3 2; 06 new_words 2) **trừ một chỗ lệch: bài 04 `new_words` còn `version: 1` (`04:252`) trong khi G ghi "04: `explore` 2, `new_words` 2" (khối `degree` đã bỏ nên tập từ vựng đổi)** → G tăng `new_words` lên 2 (hoặc ghi lý do giữ).
- Ảnh: alt "waterhole" → "pond", "white mist" → "white breath", `q3_iceberg` "huge ice in the sea" là việc designer; `image_reuse_target_missing` 06 `:273` còn như HEAD.

### designer (09/12)
(designer 09/12) Không vẽ mới, không `images fetch`/`build`/`tts`, không đụng chữ trẻ đọc. Chỉ sửa file chọn ảnh `content/images/discoverer/nuoc-doi-dang/`.

**Khoá gỡ (cả mục JSON):**
- bài 04 `nong-len-lanh-di` `vocab.degree` (ảnh Commons PD "Frozen Lake Superior shoreline", cắt riêng từ `explore_freeze` của bài 03): `grep` `same_as`, `lesson:` toàn `content/images` và md: 0 con trỏ; ảnh gốc `explore_freeze` bài 03 giữ.
- bài 06 `suong-may-va-giot-nuoc` `vocab.mist` (ảnh Commons PD bison thở ra làn trắng, cắt riêng từ `explore_condense`): 0 con trỏ; ảnh gốc `explore_condense` giữ (còn ô Ngưng tụ, lựa chọn `q3_breath`).
- bài 06 `vocab.droplet` (`same_as` `explore_cloudy` ở `thoi-tiet-va-thien-tai/nang-mua-gio-may`): 0 con trỏ; **mục này chuyển thành khoá mới `vocab.cloud`** (cùng con trỏ, xem dưới).

**Khối `cloud` mới (bài 06):** `{"same_as": "learn.explore.explore_cloudy", "lesson": "thoi-tiet-va-thien-tai/nang-mua-gio-may"}` (ảnh thật Openverse/Flickr "Cumulus cloud formation over rural landscape", kewl, CC BY 2.0, credit đã có ở mục gốc của *Thời tiết và thiên tai*). Khớp brief content-editor H đã viết ("Dùng lại hình `explore_cloudy` ở bài `thoi-tiet-va-thien-tai/nang-mua-gio-may`", alt "White and grey clouds over the fields"). Số chỗ dùng của ảnh này trong bài 06: w3, `q3_cloud`, `vocab.cloud` = 3 (`places_in_lesson` 0).

**`title` khớp `alt`:** chỉ ảnh **vẽ tay** (`own`, `composed`) có `title` = `alt.en`; ảnh thật (`q3_iceberg` bài 03 StockSnap "Iceberg Ocean", hồ "Walden Pond" bài 03 q2, vũng nước Okaukuejo ở bài 05 `explore_faster`/`q6` và bài 06 `w1`, bison "Bison breath on a cool morning" ở bài 06) giữ `title` là tên gốc ở nguồn, vì `images fetch` kiểm lại tên này ở nguồn và báo lỗi nếu lệch; chữ "pond", "white breath", "huge ice in the sea" nằm ở `alt` trong `.md` (content-editor đã đổi), không cần đổi `title`. Quét toàn 7 file chọn ảnh: mục `own`/`composed` có `title` không khớp alt nào trong bài: **một**, `04` `learn.explore.explore_boil` ("Water boiling hard in a glass pot" → "Water boiling hard with big bubbles"), đã sửa.

**Kiểm (`images check content/images/discoverer/nuoc-doi-dang`, cache `content/.images`, 09/12):** 7 file chọn ảnh · lệch khung **0** · `image_small` **0** · `image_reused` **4** (`places_in_lesson` 0, `option_and_card` 0, `twice_in_run` 4): `02:79` w2 và `q2.q2_blue`; `05:84` w2 và `q3.q3_rocks`; `05:442` `q3.q3_waterhole` và `q6`; `06:107` w3 và `q3.q3_cloud`. Cả bốn là cùng một ảnh hiện ở Khởi động và Quiz do brief "Dùng lại" của chữ, không do việc gỡ/thêm ở trên (`06` w3 và `q3_cloud` dùng chung `explore_cloudy` từ trước lô; ghi chú "Dùng lại trong bài" của H cũng liệt kê). Không sửa ở lượt này vì đổi ảnh một chỗ là đổi brief ngoài việc được giao; **→ pm quyết**: chấp nhận hay giao designer thay ảnh (đề xuất: `06` `q3_cloud` đổi sang ảnh mây khác của *Thời tiết* như `q4_cloudy`/`reward.big_cloud`, hay `05` `q6` cắt khác cho khỏi trùng `q3_waterhole`). Khoá md ↔ file chọn ảnh của `vocab.*`: 0 thiếu, 0 thừa.

**Việc ngoài danh sách, thấy khi kiểm → content-editor H:** `06:273` (`arrange.arrange_cloud`) brief còn "Dùng lại hình `q2_cloud` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`" (bài đó không còn khoá này: `validate` báo `image_reuse_target_missing`, như HEAD). Hình thật của thẻ là ảnh Commons "Cumulus congestus clouds" nằm ngay trong file chọn ảnh bài 06, nên chỉ cần sửa brief thành brief ảnh thật (mây trắng cumulus giữa nền trời xanh, cắt vuông 1:1).

### content-editor vòng 2 (09/12, nháp AI)
Không chạy lệnh (không có Bash). Không commit. Chỉ sửa `content/discoverer/nuoc-doi-dang/` và mục này.

**Từng việc**
- 04 `new_words` `version` 1 → 2: xong (`04-nong-len-lanh-di.md:252`).
- Brief `06:273` (`arrange.arrange_cloud`): xong; nay là brief ảnh thật "[ảnh] đám mây trắng cumulus giữa nền trời xanh, vuông 1:1, chỉ thấy trời", ghi ảnh Commons CC0 "Cumulus congestus clouds" như file chọn ảnh. Hết `image_reuse_target_missing` (dự kiến, dev chạy lại `validate`).
- `_topic.md` phần chung: xong. "Kế hoạch bảy bài" dòng 5, 6, 7 (ý chính tả trước, tên sau; dòng 6 `core · extra` = "condense, dew · fog, cloud", ý đổi thứ tự); "Ghép ý chính với ô Học" dòng 5, 6, 7 (ô mới, ghép 05 [2,3,5], 06 [2,3,4], 07 [2,3,5], điểm theo dòng `>` của H) và câu "dòng yếu nhất" (ghi gap máy pha A); "Đáp án Đúng/Sai" bài 05 q1 = "We can see water vapour in the air." (vẫn Sai); `multi_choice` bài 05 q3 = ao nước vào mùa nóng, cánh đồng muối, đá ướt ven biển (vẫn ba đúng). Dòng 01–04 G đã khớp máy: 01 [2,3,4]; 02, 03 [2,3,5]; 04 [3,4,5]; không phải sửa.
- Đối chiếu Khởi động của H với chữ G hiện tại: **không lệch, không sửa Khởi động nào, không đổi `version` nào.** 05 w1 ↔ 04 ý chính một "Water freezes and ice melts at zero degrees Celsius." (đúng chữ). 06 w2 ("Water vapour is a liquid.", Sai) ↔ 01 ô Chất khí ví dụ ba "water in air is a gas you cannot see" và ô Ba dạng ví dụ ba "water as a gas is called water vapour" (còn đủ). 07 w2 (cát) ↔ 01 ô Vật rắn ví dụ ba "sand pours, but each grain is a solid" (còn). 07 w3 ("Ice and water are two different things.", Sai) ↔ 03 ý chính ba và ô Cùng là nước (còn, ô cuối). Dòng `> dựa trên` của 05 w1, 06 w2, 07 w2, w3 đúng với chữ trên.
- `image_reused` `twice_in_run` 4 chỗ: **không đổi, ghi nợ (A5)**. Lý do: ảnh dùng thật do file chọn ảnh (`same_as` ở `content/images/`, vùng designer) quyết; đổi chữ "Dùng lại" ở brief mà không đổi `same_as` sẽ làm brief và ảnh lệch nhau, và tôi không kiểm được ảnh thay thế có cùng nội dung, đúng khung, không là thẻ Chơi/lựa chọn câu khác. Đề xuất cho designer (giữ ý câu): 06 `q3_cloud` → ảnh mây khác của *Thời tiết* (`q4_cloudy` hay `reward.big_cloud`, designer đã nêu); 05 `q6` cắt khác `q3_waterhole` hay đổi sang ảnh vũng nước `explore_evaporate`; 02 `q2_blue` (biển xanh, đang `same_as` `tray_deep_ocean`) và 05 w2/`q3_rocks` (`q3_low_rocks`) cần ảnh thay do designer chọn. Không chặn nghiệm thu (pm 09/12).
- Rút ví dụ 9–10 từ về ≤ 8: **không làm** (tuỳ chọn, mục tiêu mềm). Lý do: mỗi ví dụ đổi thì VI và clip TTS đổi theo và có chỗ mất ý (ví dụ 04 Thermometer, 07 Ice all year, 05 Still there); chưa có tester nào yêu cầu. Nợ mềm 28 ví dụ.

**Khởi động đổi:** không. **`version` đổi:** chỉ 04 `new_words` 1 → 2 (vòng 2); các `version` khác như dòng G, H trên.
**Nợ còn:** 4 chỗ `image_reused` (designer, xem trên); 28 ví dụ 9–10 từ; `[CẦN KIỂM]` như G, H đã liệt kê (không thêm mới).

### tester rubric vòng 1 (09/12)

Chấm độc lập trên bản `content/` lúc 09/12 (đã gồm sửa vòng 2 tới thời điểm đọc); chưa chạy `tts`/`build`/simulator, không sửa `content/`. Đọc từng chữ EN của ô Học, Khởi động, Quiz (alt, feedback, hint), đối chiếu bài được trỏ ở `recall_from` bằng cách mở file bài đó. `content-cli validate --key-points` chủ đề: 0 lỗi, 16 cảnh báo (`warmup_same_format` 5, `topic_quiz_same_sequence` 3, `md_needs_check` 8), `rubric_*` = 0, `key_point_picture` = 0. `terms`: 1·1·1·2·1·2·2, không bài vượt trần.

**Kết luận: 1 lỗi nặng (K10 bài 04), còn lại nhẹ.** Bài 04 chưa đạt tiêu chí nghiệm thu "không trượt tiêu chí nặng"; bài 02, 06 đạt; 01, 03, 05, 07 đạt K3, K5, K8, K10, K13.

**Lỗi nặng**
- **K10 · 04 q5, q6 (`04:535–549`, `04:558–581`).** Cả hai câu hỏi luật thí nghiệm công bằng ("Both cubes must be the same size"; "Na changed size and place, so the test was unfair"), và gợi ý `04:541` "Remember: a fair test changes only one thing." tự nói luật ra. Không ô Học nào của bài 04 nói điều này (grep `fair|one thing|same size` ở phần Học: 0). Dòng `> dựa trên` trỏ ô Zero degrees ví dụ hai, ba (`04:189`, `04:191`) nhưng hai ví dụ đó chỉ nói "băng to hay nhỏ đều tan ở không độ C, khối to tan lâu hơn", không nói giữ cùng cỡ. Luật nằm ở *Đá và đất* bài 11 (ý chính hai), là bài khác, và q5, q6 là Quiz chứ không phải Khởi động. Bài 05 làm đúng chỗ này (ô Faster ví dụ ba `05:188` "to test sun, keep the dishes and water the same", q5 dựa vào đó). Hướng sửa: thêm vào ô Zero degrees hoặc Not all the same một ví dụ nói giữ cùng cỡ, chỉ đổi chỗ (gộp ví dụ ba để còn ≤ 3, K15), hoặc đổi q5, q6 sang điều ô nói; nếu giữ nguyên thì pm ghi quyết định chấp nhận "Quiz ôn kỹ năng từ bài trước" kèm lý do.

**Lỗi nhẹ (sửa tại chỗ, không đổi cấu trúc)**
- K13 · `02:501` q4 `explanation_correct` "Yes! Water got in only after the air bubbled out." (kể lại ví dụ hai ô Chiếm chỗ, không lý do); `02:542` q5 "Yes! Water pushes out the air hiding in the soil." (chép ví dụ ba ô Không khí trong đất "the water pushes the air out"); `04:64` w1 "Yes! Melt ice and you get water back." (chép ví dụ bài 3). Thêm "so/because" hoặc so sánh.
- K13 · q6 `explanation_correct` đúng chữ `correction` (luật SK-047) không có lý do/so sánh ở `02:575`, `04:575`, `06:532`, `05:593`, `03:619`, `01:569` (07:579 có "Like an ice cube" nên đạt). Chép nguyên câu của ô ví dụ (02:243 trùng cả `statement` 02:562). Đề xuất pm: miễn K13 cho q6 hoặc thêm câu thứ hai nói vì sao (không đổi `correction`).
- Dữ kiện · `06:530` hint "Think of an empty cold glass from the fridge." mâu thuẫn `06:536` feedback_false "Glass has no holes. Water inside cannot get out." (cốc rỗng thì không có nước bên trong; alt `06:528` không nói đầy hay rỗng). Đổi feedback: "Glass has no holes. The drops came from the air."
- Tên gọi · `06:19` Mục tiêu "water vapour" lần đầu của bài không kèm "không nhìn thấy được" (bảng Tên gọi thống nhất). Các bài 05, 07 đạt (`05:32`, `07:64`).
- K11 · lựa chọn sai vô lý, lấp chỗ: `04:406`, `04:422` q2 "Ice melts when the {1} rises above zero" với "wind", "rain"; `06:435` q3 "river" cho "tiny water drops floating in air"; `07:361`, `07:379` q1 "sandy beach", "rice field" cho "where does ice stay all year". Đổi sang ý bé có thể nghĩ thật (vd q2: "sun"; q1: "a cold lake").
- K2 · `02:172` ô Breathing ví dụ một "wind is air that is moving" mở ý gió trong ô hít thở (cần cho q3, giữ được nếu pm chấp nhận như câu nối); `06:151`, `06:153` ô Into the air ví dụ một, hai là ý ngưng tụ, mây (chủ ý làm câu dẫn K5, nên chỉ ghi nhận).
- K16 · `04:182`, `04:187`, `04:189` ô Zero degrees lặp "zero" 3 lần trong ô (cùng một con số, không trượt chặt).
- K3 · `03:197` ô Icy poles ví dụ một "it is freezing cold there all year" dùng "freezing" trước ô Freezing tả ý; đổi "very cold".

**Góp ý (không chặn)**
- `02:441` hình câu q3 (cá heo ngoi lên thở) không liên quan câu hỏi "pushed by moving air"; `04:440` hình q3 trùng hình q1 `04:344` (tuyết tan), gợi tuyết tan dễ.
- `02:443` q3 hint "Think what wind can lift or carry." gần như nêu đáp án; `01:108` w3 hint "only one part of the core is solid" lộ đáp án (SK-047).
- `04:80` w2 prompt "a huge ball of burning rock" (câu sai, ôn *Mặt Trời*): `_topic.md` của chủ đề đó cấm "fire/lửa" cho sao, "burning" gần nghĩa; nên "glowing". `06:301` alt VI "cánh đồng sương" nói trước đáp án q1 "sương" cho người dùng VoiceOver.
- `02` q3 lựa chọn "dandelion seeds" (ô nói "seeds"): tên "dandelion" chưa có trong ô.

**Đạt, kèm bằng chứng chính**
- **02 (dựng lại):** K1, K3 (câu chính "We cannot see air, but it is everywhere." trước, "invisible gas" ở ví dụ một `02:189`), K4 (bóng bay `02:247`, "like every gas" `02:193`), K5 (trục `02:145` "Is anything really empty?", ô cuối Takes up space `02:238` trả lời; câu dẫn `02:176`), K8 (ý một tả trước tên sau; ba ý ≤ 10 từ), K10 (q1–q6 đều có dòng dựa trên ô; q3 hạt cây có ở `02:209`; w3 đối chiếu *Vì sao ta phải thở* ô Animals), K15 (≤ 3 ví dụ mỗi ô), không số (K16), chữ cấm 0.
- **04:** ô an toàn một ô, cuối khối `explore`, câu chính "Only grown-ups boil water. Hot mist can burn." (`04:236`); nhiệt kế một ô (G2; `thermometer` chỉ thêm ở hint `04:396`, từ vựng, alt hình q4); không câu Khởi động, Quiz nào hỏi đun nước, bếp, lửa; "hơi nước" không xuất hiện (G); K3, K5 (trục `04:123`, ô cuối trước "Cùng người lớn" là Not all the same), K8, K16 (một số mỗi ô, 0 độ và 100 độ ở hai ô), K14 máy 2. Trừ K10 q5, q6 ở trên.
- **06:** K3, K8 (ý một, ba tả "drops form… We call them dew", "meets something cold… We say it condenses"), K4 (không so với khói; hơi thở = "tiny white drops"; cốc lạnh), K5 (trục `06:124`, ô cuối Ngưng tụ trả lời), K10 (q1–q6, w1–w3 khớp bài được trỏ: w1 ↔ bài 05 ô Vẫn còn đó, w2 ↔ bài 01 ô Chất khí ví dụ ba, w3 ↔ *Nắng, mưa, gió, mây* ô Mây), K13, K15, K16.
- **01, 03, 05, 07 (soát K3, K5, K8, K10, K13):** đạt. 05 q5 tự có chỗ dựa (xem trên); 03 q3 nhãn "huge ice in the sea" đã bỏ "iceberg"; 07 q2, q4, q6 khớp ví dụ ô Glaciers, Icebergs.

**Chữ cấm của `_topic.md` (cả 7 bài, chữ bé đọc/nghe, trừ dòng `>`, `image.brief`, `note`, mục Ghi chú; thêm "chất rắn", "vô hình", "fire", "smoke"):** 0 chỗ vi phạm. Chỗ còn lại đã đọc: "smoke", "fire" (01 w2 `01:78`, `01:88`; 06 w3 `06:117`) chỉ để bác quan niệm mây là khói, không nói về hơi nước; "stove", "kettle", "hot mist" chỉ ở ô Cùng người lớn bài 04 (`04:239–243`); "mist" ở alt hình (06). Câu cầu nối bài 07 đúng Quyết định 6: duy nhất `07:202` "Today, ice in many places is melting faster than before." / VI `07:203`, một ví dụ `07:207` "when you are older, you can find out why", không nguyên nhân, không số, không từ cấm, không ở ý chính/Quiz/Khởi động; ô đứng trước ô cuối Icebergs.

**Chưa kiểm:** `tts`, `build`, `check-pack`, `check-bundle`, test iOS, simulator; `version` HEAD + 1 từng khối (chỉ soát thấy `new_words` 04 và các `explore` tăng đúng dòng dev đã nêu); ảnh mới/`image_reused` (designer).

### content-editor vòng 3 (09/12, nháp AI)
Không chạy lệnh (không có Bash); đếm tay. Không commit. Chỉ sửa 02, 03, 04, 06 của chủ đề và hai file SK-147. Dòng số theo bản sau sửa.

**Nặng**
- K10 `04` q5, q6: **đã sửa.** Ô Zero degrees (`04:187–192`) nay: ví dụ một "colder than that, water freezes; warmer, ice melts" (bỏ "zero" lặp); ví dụ hai gộp "big or small, ice melts at zero; big takes longer"; **ví dụ ba mới "ice cubes the same size make a fair test"** (9 từ EN, dạy luật cho q5, q6). Vẫn 3 ví dụ. q5 hint (`04:541`) → "Picture two ice cubes, one in sun, one in shade." (trỏ cảnh, không nói luật); dòng `> dựa trên` q5, q6 trỏ ô Zero degrees ví dụ hai, ba; dòng `>` q1 và phần mô tả ô cập nhật.

**Nhẹ**
- K13: `02` q4 (`02:501`) "Yes! Water needs room, so the air bubbled out first."; `02` q5 (`02:542`) "Yes! Air fills the gaps, so water pushes it out."; `04` w1 (`04:64`) "Yes! Melted ice gives water, so they are one stuff." (đều ≤ 10 từ, có "so"). q6 `explanation_correct` = `correction`: miễn, không sửa.
- K2 `02:172`: ví dụ một ô Breathing đổi sang "we breathe air in and out all day" (ý gió, không khí chuyển động còn ở ô Signs of air, ví dụ hai, ba, đủ cho q3).
- K16 `04`: ô Zero degrees còn "zero" ở câu chính và ví dụ hai (trước ba lần, cùng một mốc).
- `06` hint/feedback: feedback_false q6 (`06:536`) → "Glass has no holes. The drops came from the air." (hết mâu thuẫn "cốc rỗng"); hint giữ.
- `06:19` Mục tiêu VI: "hơi nước, thứ ta không nhìn thấy được, trở lại thành giọt nước thế nào."
- K3: `03:197` "freezing cold" → "very cold" (VI "rất lạnh"); `04:80` w2 "burning rock" → "very hot rock" (VI "rất nóng", đáp án Sai giữ).
- alt `06:301` bỏ "misty"/"sương": "A pink sky over fields at dawn" · "Trời hồng trên cánh đồng lúc bình minh" (designer cần biết, chữ alt trong .md).
- **Nợ (không đổi được vì nhãn gắn ảnh hiện có):** K11 `04` q2 "wind" (ảnh cánh đồng lúa gió), "rain" (ảnh mưa); `06` q3 "river" (ảnh sông có đò); `07` q1 "sandy beach", "rice field" (ảnh bãi cát, ruộng lúa). Muốn đổi cần ảnh mới (ví dụ q2 "sunlight", q3 "a stream or a pond"): designer, hoặc pm nhận nợ.

**`version` đổi:** không khối nào đổi thêm. 04 `explore` vẫn 2 (HEAD + 1; nội dung đổi nằm trong khối đã tăng); 04 q5 chỉ đổi hint (chữ gợi ý, cùng điều hỏi và đáp án) nên giữ 1; các chữ khác cùng nghĩa giữ.

**Chuỗi cần TTS (EN + VI mỗi chuỗi):** `02` explore Breathing ví dụ một; `02` q4, q5 `explanation_correct`; `03` Icy poles ví dụ một; `04` w1 `explanation_correct`; `04` w2 prompt; `04` Zero degrees ví dụ một, hai, ba; `04` q5 hint; `06` Mục tiêu VI (nếu TTS đọc); `06` q6 `feedback_false`.

**Tự soát K3, K5, K8, K10, K13 câu đã đổi:** đạt. K3 (ví dụ ba 04 không thêm thuật ngữ; "fair test" dùng chữ thường); K5 (không đổi ô cuối); K8 (không đổi ý chính); K10 (q5, q6 nay có chỗ dựa trong bài; hint và giải thích không thêm kiến thức); K13 (các giải thích đổi đều có "so"). K14 04: thêm "cubes", "fair test" là từ thường, máy kiểm lại ở pha A2. Ghép ý chính 04 ý một (ô Zero degrees) vẫn giữ các từ chung ở câu chính; ví dụ hai gộp thêm "big, takes, longer" không ảnh hưởng ý hai, ba.
**Việc cho designer:** chỉ alt `06` w1 như trên; `[CẦN KIỂM]` không thêm mới.

### designer vòng 2 (09/12)
(designer 09/12) Không vẽ mới, không ảnh ngoài kho, không `images fetch`/`build`/`tts`. Chỉ sửa file chọn ảnh `content/images/discoverer/nuoc-doi-dang/` và khối `image` (brief, alt) trong bài; không sửa chữ trẻ đọc. Cả bốn ảnh thay là ảnh có sẵn trong kho, chép nguyên credit (đã mở trang gốc từ lượt trước), cắt riêng theo khung.

| Chỗ | Trước | Sau | Giấy phép |
| --- | --- | --- | --- |
| 02 `q2.q2_blue` (thẻ bank 1:1) | `tray_deep_ocean` (trùng w2) | bầu trời xanh `w1_sky` bài `be-mat-trai-dat/cac-chau-luc-va-dai-duong`, cắt vuông; alt "A blue sky" | CC0 1.0 |
| 05 `q3.q3_rocks` (lựa chọn 4:5) | `q3_low_rocks` (trùng w2) | ghềnh đá đen ướt `tray_shore_rocks` bài `be-mat-trai-dat/nui-lua`, cắt 4:5; alt "Dark wet rocks beside the sea" | CC BY 2.0 (Gành Đá Đĩa) |
| 05 `q6` (hình câu 4:3) | `explore_faster` (trùng `q3_waterhole`) | vũng nước đọng trên đường đất, ảnh của từ `puddle` của chính bài, cắt 4:3; alt "A puddle on a flat dirt path" | Commons (credit đã có ở `vocab.puddle`) |
| 06 `q3.q3_cloud` (lựa chọn 4:5) | `explore_cloudy` (trùng w3) | mây trắng xốp `q1_white` bài `thoi-tiet-va-thien-tai/giong-sam-va-set`, cắt 4:5; alt "Small white clouds in a blue sky" | CC BY 4.0 |

Brief, alt trong `.md` đã sửa khớp, kèm các dòng ghi chú "Dùng lại trong bài" (02 dòng 657, 05 dòng 686, 06 dòng 618) và nhắc "bãi đá phủ rong" ở ghi chú DOK 05 q3. Giấy phép lượt trước đã kiểm, không thêm ảnh ngoài. Mỗi ảnh mới hiện đúng một chỗ trong Khởi động + Quiz.
**`images check` (thư mục chọn ảnh *Nước đổi dạng*): 7 file · lệch khung 0 · `image_small` 0 · `image_reused` 0 (`places_in_lesson` 0, `option_and_card` 0, `twice_in_run` 0)**; `validate` chủ đề 0 lỗi.
**→ content-editor:** (1) 05 q6 `hint.en` "Think about the air above the dry pond." (VI "vũng nước đã cạn") vẫn nói ao, nhưng hình nay là vũng nước đọng trên đường: sửa "dry pond" thành "drying puddle" cho khớp, hoặc báo tôi nếu muốn lại ảnh ao. Câu hỏi và ý không đổi. (2) 05 q3 nhãn "wet rocks by the sea" vẫn đúng với hình mới (đá đen ướt cạnh biển); ví dụ của ô Muối còn lại ("sea water dries on a rock") không mâu thuẫn.
**Nợ:** không còn nợ `image_reused`. 28 ví dụ 9–10 từ vẫn của content-editor (không nợ).
- (designer 09/12, vòng 3) Bài 06 w1: ảnh thật Commons CC0 (Waterhole Okaukuejo Camp), `title` giữ tên gốc theo luật `fetch`, không đổi; `alt` mới "A small pond with cracked mud around it" không lộ đáp án. `images check` Discoverer #9: 0 lệch khung, 0 small, 0 reused.


### tester rubric vòng 2 (09/12)
(tester 09/12; đọc lại bài 04 và mọi chữ đổi ở vòng 2, 3 trên bản file lúc đọc; không sửa `content/`, không `build`/`tts`/simulator. Chạy chỉ đọc: `terms` Discoverer #9 = 1·1·1·2·1·2·2, 0 bài vượt trần. Grep chữ cấm của `_topic.md` (particle, molecule, atom, năng lượng, pressure, water cycle, climate change, dissolve, steam, dry ice, data logger, map, Hoàng Sa, Trường Sa, vô hình, chất rắn…) ở chữ bé đọc, trừ `>`/`image.brief`/ghi chú: **0**; "smoke"/"fire" chỉ ở `01:78–90`, `06:117` để bác quan niệm mây là khói.)

**Kết luận: ĐẠT.** Lỗi nặng vòng 1 (K10 `04` q5, q6) **đã sửa đúng**; không lỗi nặng mới.

**Đã kiểm, sửa đúng**
- 04 q5, q6: ô Zero degrees ví dụ ba (`04:191`) "ice cubes the same size make a fair test" dạy luật trong bài; q5 hint (`04:542`) "Picture two ice cubes, one in sun, one in shade." trỏ cảnh, không nói luật; q6 dựa vào ví dụ hai ("big takes longer", `04:189`) và ví dụ ba, `explanation_correct` = `correction`. Ô vẫn đủ ba ví dụ ≤ 10 từ.
- Chữ đổi vòng 2, 3 đã đọc: 02 Breathing ví dụ một (`02:172`), q5 `explanation_correct` (`02:543` khớp ví dụ ba ô Air in soil); 03 Icy poles "very cold" (`03:197`); 04 w1/w2 (`04:64`, `04:80` "very hot rock"), q4/q5/q6; 06 Mục tiêu VI "hơi nước, thứ ta không nhìn thấy được…" (`06:20`), q6 `feedback_false` "Glass has no holes. The drops came from the air." (`06:537`, hết mâu thuẫn "cốc rỗng"); alt w1 (`06:60`) không lộ đáp án.

**Lỗi nhẹ (cho vòng 4, chỉ chữ)**
1. K13/đúng dữ kiện · 02 q4 `explanation_correct` `:502` "Yes! Water needs room, so the air bubbled out first." và `explanation_wrong` `:504` "Air must bubble out before water can fill the shell.": ô Takes up space ví dụ hai (`:246`) nói "water fills a shell **as** the air bubbles out" (cùng lúc, không "trước"). Hướng: "Yes! Water needs room, so air bubbles out as water comes in."
2. K2 · 04 ô Zero degrees ví dụ ba `:191` mở ý khác (thí nghiệm công bằng) trong ô ý "không độ C". Chấp nhận để q5, q6 có chỗ dựa; xin một dòng `>` ghi "ví dụ ba là cầu nối luật thí nghiệm công bằng" (đã có ở `04:193`, chỉ cần nói rõ là giữ có lý do K2).
3. K11 (nhẹ, nợ) · 02 q4 không liên quan; 04 q3 `:438` instruction "Pick all the right answers." trong khi chỉ một đáp án đúng: SK-151 vòng 3 đã đổi cùng tình huống sang "Pick the right answer or answers." (`07` q4, `02` q4 Scientist); nên thống nhất cho Discoverer (hoặc pm ghi giữ theo SK-047 như `04:450`).
4. Nợ đã nhận (không báo lại): K11 `04` q2 "wind", "rain"; `06` q3 "river"; `07` q1 "sandy beach", "rice field"; `05` q6 hint `05:591` "the dry pond" (vòng 4 nhỏ của pm: "drying puddle").
5. Góp ý (như vòng 1, không chặn): 02 q3 hint "Think what wind can lift or carry." gần nêu đáp án; `01` w3 hint "only one part of the core is solid".

**Chưa kiểm:** `tts`, `build`, simulator, ảnh thực (chỉ đọc `alt`); VI chỉ đọc cạnh EN ở các chỗ trích.

### content-editor vòng 4 (09/12, nháp AI)
Đã làm, chi tiết ở SK-151 Thảo luận `### content-editor vòng 4`: `05` q6 `hint` "drying puddle"; `02` q4 `explanation_correct`/`explanation_wrong` đổi theo ví dụ hai ("Air bubbles out as water comes in/fills the shell"); `04` q3 `instruction` "Pick the right answer or answers." (VI "Chọn đáp án đúng, một hay nhiều."). Không `version` nào đổi. Cần TTS lại các chuỗi này.

### dev pha A2 (09/12; Discoverer #9 *Nước đổi dạng*; chưa `tts`, chưa `build`, chưa `images fetch`, không đụng `apps/ios`)
(dev 09/12) HEAD `1609111`, cây làm việc sau vòng 3 và designer vòng 2, 3. Không sửa chữ `content/` (chỉ `ids`, cùng lượt với SK-151: Discoverer không id mới, `cloud` bài 06 có từ pha A). Đầu ra: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk150-152/phaA2/` (`validate-nuoc-doi-dang.txt`, `terms-nuoc-doi-dang-{topic,group}.txt`, `cells-table-disc9.txt`, `version-disc.txt`, `images-check-nuoc-doi-dang.txt`). Chi tiết toàn kho, `terms` cả nhóm và test iOS ở SK-151 (cùng lượt).

**1. `validate --min-app-version 0.4.0 --key-points`: toàn kho 0 lỗi; chủ đề 0 lỗi, 16 cảnh báo** (pha A 17): không `rubric_*`, `age_words_en`, `hint_too_long`, `hint_names_position`, `alt_words_en`, `key_point_picture`, `read_paragraph_chars`, `open_response_point_words`, **`image_reuse_target_missing` hết** (`06:273` đã trỏ ảnh còn có). Còn như HEAD, không do lô sinh ra: `warmup_same_format` 5 (`01:39`, `04:42`, `05:42`, `06:42`, `07:41`, ba câu Khởi động cùng `true_false`), `topic_quiz_same_sequence` 3 (`_topic.md:124`, `:133`, `:158`: 03–02, 04–03, 07–06 cùng dãy 6 dạng), `md_needs_check`.

**2. K14 (`terms`; trần 3):** mặc định 1·1·1·2·1·2·2 (water vapour · invisible · icicle · zero degrees, temperature · evaporating · dew, condensing · glaciers, meltwater stream); `--unbold group`: 04 = **3** (+`noon`, dạy ở `anh-sang-bong-va-cau-vong/06`) và 06 = **3** (+`blurry`, `anh-sang-bong-va-cau-vong/04`), còn lại như mặc định; không bài vượt trần. Đúng quyết pm (`noon`, `blurry` từ thường, dạy sau, nhận). `droplet`, `degree` hết. Ngoài lô Discoverer: `anh-sang-bong-va-cau-vong/04` 4 → 3 (giảm); số bài Discoverer vượt trần 19 → 18; Explorer không đổi; Scientist `trai-dat-dang-nong-len/03` 3 → 5 (SK-151 mục 3).

**3. Ô Học (Discoverer không đoạn đọc):** câu chính dài nhất 76 ký tự; **không câu nào > 10 từ**; ví dụ EN ≤ 10 từ mọi ô, **ví dụ > 8 từ: 30** (pha A 28; mục tiêu mềm, không nợ); ô nhiều ví dụ: chỉ 07 `explore_all_year` có 4 (ví dụ 4 là ví dụ Việt Nam). Ô 04 Zero degrees: 9/10/9 từ, ví dụ 3 mới ("fair test") 9 từ.

**4. Ghép ý chính (`--key-points`)**
| Bài | ô ghép | gap ý 1, 2, 3 | `QuizWaveOneTests.swift` | ios-dev |
| --- | --- | --- | --- | --- |
| 01 | [2,3,4] | 3, 3, 4 | 723 `[2,3,4]` | giữ |
| 02 | **[2,3,5]** | 3, 3, 5 | 724 `[2,3,4]` | **đổi 724** |
| 03 | **[2,3,5]** | 2, 2, 4 | 725 `[2,3,4]` | **đổi 725** |
| 04 | [3,4,5] | 3, 2, 2 | 726 `[3,4,5]` | giữ |
| 05 | **[2,3,5]** | 4, 5, 6 | 727 `[2,3,4]` | **đổi 727** |
| 06 | [2,3,4] | 7, 4, 7 | 728 `[2,3,4]` | giữ |
| 07 | **[2,3,5]** | 4, 6, 5 | 729 `[2,3,4]` | **đổi 729** |
→ **ios-dev sửa bốn dòng 724, 725, 727, 729 thành `[2, 3, 5]`** (và câu chú thích ngay trên 723 "takes groups 2, 3, 4" cho bốn bài đó). Không hoà, không gap ≤ 1, không `key_point_picture`.

**5. `version` và `id:`:** không khối nào vượt HEAD + 1. Đã tăng: explore 01–07 (1 → 2); `03` q3, `05` q3; `04` `new_words` **1 → 2 (đã sửa, hết lệch pha A)**; `06` `new_words` 2. Chưa tăng mà chữ đổi: `04` w2 (prompt "burning rock" → "very hot rock") và `05` q1 (prompt "like a white cloud" → "in the air") **cùng đáp án (Sai/Đúng y nguyên), cùng ý: giữ**; `06` Chơi `arrange` chỉ đổi `image.brief` của thẻ `arrange_cloud`; `02` q2, `05` q6, `06` q3 chỉ đổi ảnh (brief, alt, `same_as`): giữ. `id:` đổi: `degree` (04), `droplet`, `mist` (06) bỏ, `cloud` (06) thêm, khớp danh sách bỏ có lý do.

**6. Test iOS gắn chữ lô 9:** **không test nào gắn chữ trẻ đọc, nhãn thẻ hay khoá ảnh đã đổi**: grep `A cloud of dust`, `plains`, `q3_warm`, `arrange_cloud`, `q2_blue`, `q3_rocks`, `q3_cloud`, `vocab.degree/droplet/mist`, `droplet`, `Zero degrees`… 0 dòng. Dính lô: `QuizWaveOneTests.swift:723–729` (mục 4), `SK117DiscovererPlayUITests.swift:153–154` (bài 6 `stack` + `background_image`: nội dung **khớp**), `OnboardingTests.swift:527–529` (slug), `ContentPackTests`. Khoá ảnh đổi/gỡ: `02 q2.q2_blue` (đổi nguồn), `04 vocab.degree` (gỡ; `learn.explore.explore_boil` đổi nguồn), `05 q3.q3_rocks`, `q6` (đổi nguồn), `06 vocab.droplet`, `vocab.mist` (gỡ), `vocab.cloud` (thêm), `q3.q3_cloud` (đổi nguồn).

**7. `images check` Discoverer #9:** 7 file · lệch khung **0** · `image_small` **0** · `image_reused` **0** (`places_in_lesson` 0, `option_and_card` 0, `twice_in_run` 0).

**8. Còn sửa (vòng 4 nhỏ, đã có trong Quyết định):** `05` q6 `hint.en` `:591` "Think about the air above the **dry pond**." vẫn nói ao trong khi hình là vũng nước đọng → "drying puddle" (VI "vũng nước đang cạn"). Không lỗi chặn nào; không cảnh báo nào phải sửa trước TTS ngoài việc này.

### ios-dev 09/12 (test lô 7)
Chung với SK-151, xem SK-151 Thảo luận `### ios-dev 09/12 (test lô 7)`: `QuizWaveOneTests` bốn dòng 02, 03, 05, 07 → `[2, 3, 5]` (khớp máy, cả sau vòng 4); `SK117…/testWaterLesson6StackToReward` còn đúng, nâng lên kiểm Tổng kết so với gói (ảnh `sk152-w6-*`); grep không còn chỗ gắn chữ cũ; lệnh build-for-testing + `-only-testing` cho tester ở đó. Chưa build, chưa chạy.

### dev pha A3 + TTS + build (09/12; Discoverer #9 *Nước đổi dạng*)
(dev 09/12) Chi tiết chung ở SK-151 `### dev pha A3 + TTS + build (09/12)`. **A3 sạch:** `validate --min-app-version 0.4.0 --key-points` chủ đề 0 lỗi, 16 cảnh báo, không `rubric_*`, `read_paragraph_chars`, `age_words_en`, `hint_*`, `alt_words_en`, `key_point_picture` (`05` q6 hint, `02` q4, `04` q3 `instruction` đã vào); `terms` mặc định 1·1·1·2·1·2·2; `version` không khối nào > HEAD + 1.
- **TTS:** EN **143** clip mới (dùng lại 636; 2 phút 45 s); VI **140** clip mới (dùng lại 632; 25 phút 12 s, tự kiểm 22 phút 33 s). Tự kiểm cả chủ đề: 771 clip · cờ lần đầu 65 · đổi seed 19 · còn cờ 46. **Cờ `asr` trong clip VI mới: 9** (0 `long_pause`): 01 **3** ("hòn cuội" nghe "cụi", q2 explanation_correct/wrong), 02 **1** (q3 explanation, "cánh diều" nghe "dìu"), 03 **1** (ví dụ "viên nước đá… đang tan chảy"), 04 **2** (w3 explanation, q4 explanation_wrong: "sưởi" nghe "sử", "dung nham" nghe "dùng"), 05 **1** (q2 explanation_wrong "sưởi" → "sửa"), 06 **1** (ví dụ "cốc lạnh đọng nước…"), 07 **0**. Máy nghe lệch ở từ hay gặp, chưa chắc đọc sai; nên nghe tay 01 q2 (cả hai) và 04 w3. `variants.json` đổi (chung SK-151).
- **Build/gói:** như SK-151: `nuoc-doi-dang` `d6527426675d` → **`b78f288457ed`**; gói phẳng `44f9b2226d69` → **`9214f26ca30d`**, tách `0da566c33437` → **`8016008f0063`**; build phẳng, `--split`, `publish --dry-run`, `check-pack` phẳng và remote, `check-bundle` đều exit 0. `images fetch` thư mục chủ đề trước build: các ảnh `q2_blue`, `q3_rocks`, `q3_cloud`, `q6` (Commons, chỉ tải về) và hình tự vẽ `explore_boil`/`vocab.boil` (đổi `title`) xử lý mới; 0 lỗi.
- **Cho ios-dev/tester:** bundle `content/.build/pack-split/bundle` (`8016008f0063`), gói phẳng `content/.build/pack`. Không đổi cấu trúc gói, key, chữ ký. Không commit, không R2.

### tester nghiệm thu (09/12)
(tester 09/12, lượt simulator chung lô 7.) Simulator iPhone 16 `3E0435D8` (tắt tiếng `TEST_RUNNER_SK_MUTE_AUDIO=1`; không có tool VOLUME nên không bấm; swap lúc boot used 11 156 MB / free 1 132 MB; `pgrep xcodebuild|content-cli` rỗng trước chạy; đã `simctl shutdown`). Build-for-testing: `** TEST BUILD SUCCEEDED **`; `test-without-building`: `** TEST EXECUTE SUCCEEDED **`, xcresult 156 test, 0 fail, 0 skip (`apps/ios/build/sk151-152.xcresult`, log `build/sk151-152.log`). 21 suite ✔ (20 theo ios-dev + `BasketFlightTests`); `KeyPointPicturesTests` ✔ trên gói; UI 14/14 pass: SK108 5 (bản đồ 7 bài, bài 5 thí nghiệm, bài 6 `stack` tới Thưởng có Tổng kết, bài 7 `axis`, 35 đoạn fit), SK117 2, SK116 2, SK071OneBasket 3, SK089DeviceGaps 2. Fit: `DOES NOT FIT` 0; "35 paragraphs"; 5 đoạn chặt nhất (cửa sổ 393x852, gap tới hàng nút): bài 2 đoạn 3 (EN 227/VI 234) 30,3 pt · bài 7 đoạn 4 (234/229) 30,3 pt · bài 3 đoạn 4 (232/230) 50,7 pt · bài 3 đoạn 5 (226/231) 57,3 pt · bài 5 đoạn 1 (221/237) 57,3 pt; không đoạn nào gap < 30 pt. SK116: `scientist: 7 boards, 69 names, 0 problems, 0 names cut`; `discoverer: 4 boards, 32 names, 0 problems, 0 names cut`. Ảnh chụp đã xem: `sk151-l6-02-play` (bảng stack nền lớp đất, 5 thẻ gồm "Shaped stone", đúng), `sk151-l6-06-recap1` (3 thẻ ý chính đúng thứ tự gói), `sk152-w6-00-board` (3 nhãn song ngữ + 3 ảnh Fog, Dew, Cloud), `sk152-w6-02-recap1` (3 thẻ ý chính có ảnh). Animation thẻ bay vào chậu: `BasketFlightTests` ✔, `SK071OneBasketUITests` 3/3 ✔, `SK089DeviceGapsUITests` 2/2 ✔ (kể cả `testZoomPickFliesIntoBasketWithMotion`). Chưa kiểm: iPad (bản animation và lô 7), máy khác iPhone 16, VoiceOver, nghe tay cờ ASR VI.

Chạy lại chỉ đọc: `validate --min-app-version 0.4.0 --key-points` chủ đề: **0 lỗi**, 16 cảnh báo (8 `md_needs_check`, 5 `warmup_same_format`, 3 `topic_quiz_same_sequence`: cùng loại như trước, cấp chủ đề, không chặn), 0 `key_point_picture`, 0 `rubric_*`. `terms` 1·1·1·2·1·2·2, 0 bài vượt trần 3.

**Kết luận: ĐẠT.** Không lỗi chặn, không lỗi. Góp ý: `02-khong-khi-o-quanh-ta.md:439` còn instruction "Pick all the right answers." (nhẹ, K11 đã nêu ở vòng 2 mục 3; pm có thể ghi giữ theo SK-047). `testWaterLesson6StackToReward` chơi trọn bài 06 tới Thưởng, Tổng kết so với gói xanh (trang từ `condense, dew, fog, cloud`).
Tiêu chí chưa tick: ảnh mới/giấy phép, `version`, TTS/build/check-pack (dev), cờ ASR vào `cho-duy.md`, `[CẦN KIỂM]`, dòng commit (như SK-151).
