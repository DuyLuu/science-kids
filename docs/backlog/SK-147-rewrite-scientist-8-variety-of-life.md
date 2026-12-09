# SK-147 · Lô 6 Scientist: viết lại #8 *Đa dạng sự sống* theo rubric K1–K16 (SK-125 giai đoạn 2)

Trạng thái: done (09/12, commit `1e3a240`) · Ngày: 2026-12-09 · Phụ trách: content-editor (E: bài 01–04 + phần chung `_topic.md`; F: bài 05–08) → designer (ảnh mới nếu cần) → dev (pipeline) → ios-dev (test) · Tester: tester
Nguồn: `docs/learning-philosophy.md` mục 6 (rubric K1–K16 bản 1.1, phân loại 4 bậc, luật ghép câu đầu đoạn cuối 6.2); `content/TEMPLATE.md` (SK-126); `syllabus-progression.md` mục 7, 8 (SK-127); `docs/audit/sk-125-mau-truoc-sau.md` bài 1 (giọng mẫu Scientist, Duy gật 07/12); SK-143 (lô 5 Scientist: luật soạn, bài học, quyết định K14); SK-138 mục "Luật soạn"; `content/scientist/da-dang-su-song/_topic.md` (Ranh giới, An toàn, Quy ước hình, Lệch Oak); SK-107 (soạn gốc chủ đề); SK-100b (Duy 02/12 "Giữ cả 2" bài vi sinh vật); SK-149 (máy đếm K14 bản mới).

## Mục tiêu
Bé Scientist (lớp 4–5) tự đọc 8 bài *Đa dạng sự sống* là hiểu: mỗi bài có câu hỏi trục, mở bằng thứ quen, ý trước tên sau; ý khó thấy (xếp nhóm theo đặc điểm kiểm được chứ không theo việc con vật làm, nhóm lớn chia thành nhóm nhỏ, năm nhóm có xương sống, bộ khung ngoài không lớn theo nên phải thay, cây có hoa và không có hoa, vi sinh vật tí hon mà vẫn sống, phần lớn vi sinh vật vô hại hay có ích, khoá hỏi có/không, vẫn còn loài chưa ai biết) có so sánh đời thường đúng khoa học và **đúng mức Oak**; quiz hỏi điều vừa giải thích, giải thích nói vì sao.

## Phạm vi
- 8 bài `content/scientist/da-dang-su-song/01…08` và `_topic.md` (misconception `correction`, `## Lộ trình` nếu đổi Chơi hay câu 5, bảng Ranh giới › Trong chủ đề nếu đổi từ dạy, dòng chấm Mức D nếu đổi tải từ).
- Chấm K1–K16 từng bài, xếp bậc (giữ / sửa tại chỗ / viết lại chữ / dựng lại), sửa theo bậc. Bài 08 là capstone: đoạn cuối và Câu hỏi mở trả lời lại Câu hỏi lớn của chủ đề.
- Thí nghiệm bài 01 (xếp lá rụng) và bài 07 (khoá hạt khô): giữ, chỉ đổi chữ theo rubric.
- Ảnh: **chữ đổi, ảnh giữ**. Ảnh mới chỉ khi lựa chọn Quiz bị thay (K10, K11), bỏ/thêm thẻ Chơi hay `order_sequence`, hay đoạn đổi hẳn chủ thể. Brief trong bài + liệt kê ở Thảo luận (→ designer). Chỉ CC0/PD/CC BY (không BY-SA) hoặc giấy cắt designer vẽ; không AI; đúng "Quy ước hình" của `_topic.md` (ảnh kính hiển vi chỉ CDC PHIL/NIH/Commons, không chữ, thang đo, mũi tên; không sơ đồ tiến hoá; không bản đồ). Ảnh, thẻ từ của thuật ngữ bị bỏ thì gỡ (designer grep `same_as` chéo bài, chéo chủ đề trước khi gỡ).
- Pipeline chung với SK-148 (một lần build): dev `ids`, `validate`, `validate --key-points`, `terms`, đếm ký tự đoạn, `tts` EN rồi VI (VI chạy trên **đầu ra của `tts` EN**), `build` (phẳng + `--split`), `publish --dry-run`, `check-pack` (phẳng + remote), `check-bundle`; ios-dev sửa test phụ thuộc chữ bài và đo fit; tester kiểm, một lượt iPhone 16 chung (kèm SK-146), commit.

## Ngoài phạm vi
- Chủ đề khác (Explorer *Gọi tên và nhóm động vật*, *Cây quanh em*; Discoverer *Cây sống thế nào?*, *Bảo vệ thiên nhiên*, *Đại dương*). Bài chủ đề khác dùng thuật ngữ bị bỏ: ghi Thảo luận.
- Đổi thứ tự, tên, số bài; bỏ hay gộp hai bài vi sinh vật (Duy 02/12 "Giữ cả 2"); đổi `format`/DOK (trừ khi dựng lại cần, ghi lý do); đổi luật app; đổi cờ `sensitive`. Publish R2, production.

## Luật nội dung bài vi sinh vật (bắt buộc, bài 05, 06; soát thêm mọi chỗ khác nhắc vi sinh vật, nấm mốc)
- **Đúng mức Oak**, không hơn: Y6 *Why we group and classify living things* lesson 4 (vi sinh vật là sinh vật sống: ăn, lớn, sinh sản; rất nhỏ, phần lớn phải phóng to mới thấy) và lesson 5 (xếp nhóm vi sinh vật: vi khuẩn, nấm như nấm men, nấm mốc, tảo tí hon; có loài có ích, có loài có hại). Không cấu trúc tế bào chi tiết, không virus (TEMPLATE và mục An toàn: virus không dạy), không kháng sinh, miễn dịch, lây nhiễm.
- **Không doạ trẻ:** không tên bệnh, không ví dụ người hay con vật bị ốm, không cảnh hay ảnh bệnh nhân, vết thương, mẫu bệnh phẩm; không bài vệ sinh, rửa tay, thuốc, bảo quản hay thức ăn hỏng (G3, mục An toàn `_topic.md`). Chữ bé đọc không dùng "dangerous", "deadly", "kill", "dirty", "nguy hiểm", "chết người", "giết", "bẩn" cho vi sinh vật. Ý "một số gây bệnh" nói **tối đa một câu** ở mức sinh học (sống và sinh sôi trong cơ thể sinh vật khác), luôn đứng cạnh "phần lớn vô hại hoặc có ích". "Germ" · "mầm bệnh" chỉ được ở lời Na sai (misconception `all_microbes_harmful`), không là từ dạy.
- **So sánh "rất nhỏ"** dùng vật trung tính bé biết (hạt cát, sợi tóc, đầu kim, dấu chấm); không so với bụi bẩn, đồ ăn thiu, nhà vệ sinh. Nhắc vi sinh vật trong cơ thể người thì chỉ ở ý có ích, một câu, không tả bộ phận.
- Kính hiển vi không là ý chính (G2): được nói "phải phóng to mới thấy", không dạy cách dùng kính.
- Tester đọc **cả hai bài 05, 06** theo luật này (ngoài 2 bài chấm đủ K1–K16), kèm khối misconception `microbes_not_alive`, `fungi_are_plants`, `all_microbes_harmful`.

## Luật soạn (bắt buộc; đủ chi tiết ở SK-143, SK-138 mục "Luật soạn")
- **Giữ `id:`** của bài, khối, câu, lựa chọn còn dùng; khối mới `id:` trống (dev chạy `ids`). **`version`** (SK-047): câu đổi đáp án, đổi lựa chọn hay hỏi điều khác → tăng; chỉ đổi chữ cùng nghĩa → **giữ**.
- **Thứ tự học (K14):** Scientist học 1, 2, 3, 4, 7, 8, 5, 6, 9; chủ đề này thứ **6**, nên "đã học" gồm Scientist #1, #2, #3, #4, #7 (đã viết lại hết; ví dụ `mammal`, `life cycle`, `offspring`, `marsupial`, `metamorphosis`, `embryo`, `fertilise`, `plate`, `core`, `climate`…: kiểm bằng `terms`) rồi bài trước trong chủ đề. **Không tính Explorer, Discoverer** (bé có thể vào thẳng Scientist): `reptile`, `amphibian`, `insect`, `spider`, `fern`, `moss`, `species`, `skeleton`, `plankton`, `pollen` là từ **mới** ở đây nếu không thuộc Starters/Movers và chưa dạy ở Scientist trước, dù mục Ranh giới ghi nhóm dưới đã dạy. Mục Ranh giới (từ nhóm dưới "dùng không in đậm") không miễn K14: dùng ít, nói bằng lời thường khi được.
- **Bài dễ vượt trần (đọc trước khi soạn):** bài 02 (vertebrate, warm-blooded, moist, blowhole + tên năm nhóm), bài 03 (invertebrate, exoskeleton, moult, arachnid, crustacean), bài 04 (non-flowering, cone, spore, frond + moss, fern), bài 08 (relative, specimen, scientific name, genus + species). Cách giảm trước khi xin pm nhận: từ không cần cho ý chính nói bằng lời thường không in đậm, không khối từ vựng (moist → "ẩm", blowhole → "lỗ thở trên đầu", moult → "thay vỏ", crustacean → "cua, tôm", frond → "lá dương xỉ"); hạ từ core về mức dưới 3 (TEMPLATE). Tên năm nhóm có xương sống và tên giới là khái niệm Oak bắt buộc: nếu vẫn vượt, pm quyết ở mức bài sau dev pha A.
- **Thuật ngữ trong chủ đề dựa vào nhau** (Ranh giới › Trong chủ đề): `classify`, `characteristic`, `kingdom`, `fungus` (bài 01) … `relative`, `specimen`, `scientific name`, `genus` (08). Bỏ hay dời một từ thì ghi Thảo luận (E ↔ F) và báo dev chạy lại `terms` cả chủ đề. Chủ đề học sau (#5, #6, #9) có thể dựa vào từ ở đây: dev chạy `terms` cả nhóm Scientist so HEAD.
- **Trần (Scientist):** K14 ≤ 4 thuật ngữ mới; từ core 3–5; câu EN soạn ≤ 12 từ (13–15 từ có dòng `>` lý do trong khối `#### paragraph`); đoạn đọc 3–5 đoạn, cả bài 150–250 từ; **mỗi đoạn EN ≤ 260, VI ≤ 260 ký tự, soạn ≤ 245**; K15 mỗi đoạn ≤ 3 câu sự kiện mới, ≥ 1 câu đỡ; K16 mỗi đoạn ≤ 1 con số, số lớn có mốc quen (bài 08 số loài: "hàng triệu" chỉ một lần, có mốc).
- **Giải thích, gợi ý, `feedback`:** mỗi câu EN ≤ 15 từ (`age_words_en`), gợi ý trong trần `hint_too_long`, không gọi vật theo vị trí hình (`hint_names_position`). Content-editor **đếm từ** trước khi giao.
- **Câu hỏi trục:** `> Câu hỏi trục: <EN> · <VI>` ngay dưới `## Đọc`; bản VI cũng là câu hỏi; **đoạn cuối trả lời câu đó**; ≥ 1 câu hỏi dẫn trong đoạn đọc (không tính `stop.question`) hoặc mạch kể.
- **Ghép ý chính:** câu đầu mỗi đoạn chứa ≥ 2 từ nội dung của ý chính ghép với đoạn đó; soạn ý chính sau câu đầu đoạn; `validate --key-points` 0 `key_point_picture`; tránh hoà điểm giữa hai đoạn (lô 5 dính 3 chỗ). Bảng hiện tại ở `QuizWaveOneTests.swift` ~788–797 (7 dòng, thiếu `xep-nhom-vi-sinh-vat`); đổi ô ghép thì ghi → ios-dev.
- **`text.vi:` không có `**`** (lỗi `md_bad_value`). In đậm chỉ ở EN.
- **Miễn cảnh báo máy (SK-135):** dòng `>` mở bằng `K<số>:` là lệnh miễn, chỉ khi đúng muốn miễn, trong cùng khối đoạn; ghi chú soát viết `> Soát K…`. Ưu tiên sửa chữ.
- **Bài học lô 1–5 (tester bắt dù tự chấm 0/16):** K5 (đoạn cuối trả lời trục; câu hỏi dẫn), K8 (ý chính không lấy "X is called Y"/"gọi là" hay "X is/are <thuật ngữ>" làm phần chính; ≤ 1 thuật ngữ mỗi ý, đứng sau phần tả), K10 (Quiz, thẻ Chơi, lựa chọn đúng chỉ dùng điều đoạn đọc đã nói; gợi ý/giải thích không đưa kiến thức hay so sánh mới), K13 (có "vì/nên" hoặc so sánh, không chép câu chính; câu nhiều đáp án nói đủ), K11 (≤ 2 câu "định nghĩa → tên" mỗi lượt; lựa chọn sai không lấp chỗ; hai lựa chọn không gần trùng; không "only/always" lộ đáp án; "chọn tất cả" khớp số đáp án), K4 (gợi ý không lộ đáp án). Tên riêng nước ngoài trong chữ VI phiên âm có gạch nối. Chữ VI ASR hay nghe sai thì đổi đồng nghĩa sớm.
- **So sánh mới:** mỗi so sánh một dòng `> [CẦN KIỂM]`. **Tự chấm:** `> K1–K16 (SK-147, 09/12): bậc <…>; trước trượt <n>/16 → sau <n>/16; K14 = <n> (<các từ>); …` dưới `## Ý chính`; dòng `> Soát K5, K8, K10, K13` từng bài trước khi giao.
- Giữ G1–G5 (bài tự nhiên; ví dụ chung thế giới, Việt Nam chỉ đứng cạnh: sao la, mang lớn ở bài 08 đứng cạnh loài nơi khác), G2 (bài 08 không xoay quanh một nhà khoa học; khoá phân loại là cách suy luận, không là dụng cụ), thứ tự Oak và mục "Lệch Oak" của `_topic.md`, mục An toàn (không bắt, chạm con vật; thí nghiệm lá chỉ nhặt lá rụng), song ngữ cùng ý, luật hình, SK-044, SK-047.

## Tiêu chí nghiệm thu
- [x] 8/8 bài có dòng tự chấm K1–K16 dưới `## Ý chính` và `> Câu hỏi trục:`; **tester chấm lại ≥ 2 bài trước TTS** (một của E, một của F; gồm bài 05 hoặc 06 vi sinh vật) đủ K1–K16 và soát K5, K8, K10, K13 các bài còn lại; không trượt tiêu chí nặng (K1, K3, K4, K5, K8, K10, K14).
- [x] **Luật nội dung bài vi sinh vật:** tester đọc cả bài 05, 06 và ba khối misconception liên quan: đúng mức Oak (không virus, không cấu trúc tế bào chi tiết), không tên bệnh, không vệ sinh/thuốc/thức ăn hỏng, không từ doạ, "gây bệnh" tối đa một câu đứng cạnh "phần lớn vô hại/có ích"; ảnh mới (nếu có) không bệnh nhân, vết thương, mẫu bệnh phẩm, chữ trên ảnh.
- [x] `content-cli terms content/scientist/da-dang-su-song` (bản sau SK-149): không bài nào K14 máy > 4, hoặc phần vượt là từ pm nhận có lý do (Quyết định đã ghi); bảng trước (HEAD) → sau ở Thảo luận; `terms` cả nhóm Scientist: không bài ngoài lô tăng K14 (hoặc pm nhận có lý do).
- [x] `validate` toàn kho 0 lỗi; `validate --key-points` 0 `key_point_picture` ở chủ đề; `rubric_*` (gồm `rubric_key_point_name`) trước → sau ở Thảo luận; `rubric_axis_question` = 0; `age_words_en`, `hint_too_long`, `hint_names_position` mới = 0 **trước TTS**; mọi lệnh miễn `> K<số>:` có lý do, pm nhận.
- [x] **Ký tự đoạn đếm lại sau mỗi vòng sửa chữ, trước TTS:** mọi đoạn EN ≤ 260, VI ≤ 260 (bảng đoạn > 245 ở Thảo luận).
- [x] Không `id:` cũ bị đổi/xoá ngoài khối bỏ có lý do (`git diff -U0 | grep '^[-+]id:'`); `version` đúng quy ước.
- [x] Ảnh mới (nếu có) đúng giấy phép, có credit, không AI, đúng Quy ước hình chủ đề; `images check` không lệch khung mới; mỗi ảnh hiện một lần trong lượt; không khoá mồ côi, không con trỏ chết.
- [x] `tts` EN + VI (VI trên đầu ra EN), `build` (phẳng + `--split`), `publish --dry-run`, `check-pack` (phẳng + remote), `check-bundle` exit 0; số clip mới EN/VI ở Thảo luận; clip VI mới có cờ ASR vào `docs/cho-duy.md` mục 8.
- [x] Test iOS phụ thuộc chữ bài xanh: `KeyPointPicturesTests` (dòng `da-dang-su-song/*`, đủ 8 bài), `SK107ScientistTopic6UITests`, `ContentPackTests` (~119), `BundledContentTests`, `InfoPlistTests` (`variety_of_life`), test khác grep được (slug, khoá `why-we-group-and-classify-living-things`, khoá lựa chọn đổi); iPhone 16 (tắt tiếng SK-113) chơi trọn **một bài** của lô; **đo fit mọi đoạn bật VI** của 8 bài (gap ≥ 0). Swap < 0,5 GB lúc tới lượt thì ghi nợ "chưa chạy simulator" vào ticket và `cho-duy.md`, commit phần nội dung khi tester đạt phần không cần simulator.
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận, pm cộng vào `docs/cho-duy.md` mục 9.

## Phụ thuộc
- SK-149 (máy đếm) trước pha A của dev; dev đo "số trước" trên bản chép HEAD bằng bản máy mới. SK-148 song song (một lần build, một lượt simulator chung, kèm SK-146).
- TTS tuần tự (không hai `tts` cùng lúc); không chạy `build`/`tts` khi ios-dev build/test.
- Test ghi chữ/khoá chủ đề (grep 09/12): `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift` ~788–797; `apps/ios/ScienceKidsUITests/SK107ScientistTopic6UITests.swift`; `apps/ios/Packages/SKKit/Tests/ContentKitTests/ContentPackTests.swift:119`; `Packages/SKKit/Tests/ContentModelTests/SyllabusTests.swift:73` (khoá, không đổi); `ScienceKidsTests/InfoPlistTests.swift:237` (bộ thẻ `variety_of_life`, không đổi nếu không đổi khoá).
- **Không sửa, không commit** 4 file đường bay thẻ đang chờ Duy: `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/PlayDragParts.swift`, `OneBasketSortStep.swift`, `SortStep.swift`, `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/BasketFlightTests.swift`.

## Quyết định đã ghi
- (pm 09/12) Hai content-editor như SK-143: E bài 01–04 + phần chung `_topic.md` (Câu hỏi lớn nếu cần, Ranh giới, Chấm Mức, misconception bài 01–04); F bài 05–08 (khối misconception, Lộ trình bài 05–08; đọc lại file ngay trước khi sửa, chỉ sửa khối bài mình; đổi phần chung thì ghi Thảo luận).
- (pm 09/12) Tester chấm lại rubric **trước TTS** (sau pha A của dev), như lô 2–5; content-editor sửa lỗi máy song song lúc tester chấm.
- (pm 09/12, chép SK-143) Từ đời thường không gọi tên khái niệm mà máy đếm vì là nhãn ô/thẻ: **không tính K14**, dev thêm vào `non-concept-words-en.txt` sau khi pm nhận từng từ. Tên sinh vật cụ thể có ảnh, không core, Quiz không hỏi như khái niệm (`okapi`, `olinguito`, `harvestman`…): nhận ở mức bài (lý do ở dòng tự chấm), không đưa vào danh sách chung. pm quyết từng từ ngay sau dev pha A.
- (pm 09/12) **`age_words_en`/`hint_too_long`/`hint_names_position` mới là lỗi do lô sinh ra:** sửa hết trước TTS, không miễn.
- (pm 09/12) Hai bài vi sinh vật có mục luật riêng ở trên (Duy giao 09/12 "giữ đúng mức của Oak, không doạ trẻ"); làm như mục "Luật nội dung nhạy cảm" của SK-143 (bài học lô 5: mục riêng + tester đọc cả phần liên quan đủ để không phát sinh lỗi).

- (pm 09/12, sau E, F) **Bậc:** nhận bậc E, F tự xếp (01, 02 sửa tại chỗ; 03, 04 viết lại chữ; 05 dựng lại theo luật vì đổi thẻ Chơi; 06, 07 sửa tại chỗ; 08 viết lại chữ). Tester chấm lại quyết.
- (pm 09/12, sau E, F) **`version`:** bài 05 khối Chơi (`arrange`) đổi thẻ và thứ tự → **tăng 1 → 2**; bài 07 q3 đổi hai thẻ sai (`pollinate`, `hibernate` → `germinate`, `reproduce`) → **tăng q3**. Bài 03 q2, q4 E đã tăng: nhận. F sửa ở vòng 2.
- (pm 09/12, sau E, F) **K14 tên con vật ở nhãn thẻ:** `eagle` (bài 01), `bottlenose dolphin` (bài 02) nhận ở mức bài (tên con vật có ảnh, không core, Quiz không hỏi như khái niệm), **không** thêm vào `non-concept-words-en.txt` (luật SK-143: tên sinh vật không vào danh sách chung). E ghi lý do ở dòng tự chấm. Các từ khác (bài 08 `saola`, `family`; bài 07 `reproduce`) quyết sau dev pha A.
- (pm 09/12) Bài 05 Chơi xếp theo cỡ có "hạt cát" (không phải sinh vật) làm mốc cỡ: nhận như so sánh K4 (đoạn hai so vi khuẩn với hạt cát), tester soát K10/K11 (bé có hiểu đây là xếp theo cỡ, không phải "sinh vật nào"). Ảnh hai thẻ mới cùng kiểu hình với các thẻ còn lại (luật "một kệ một kiểu hình").
- (pm 09/12) E báo `crustacean` không còn dạy ở bài 03: F bỏ chữ đó khỏi dòng Lộ trình bài 07 và mọi chữ bé đọc ở bài 05–08 (vòng 2).
- (pm 09/12) Bảng `KeyPointPicturesTests` chỉ ghi bài lệch 1-2-3 (ios-dev 09/12): tiêu chí "đủ 8 bài" đọc là "cả 8 bài được kiểm", bài 06 giữ 1-2-3 nên không có dòng.

- (pm 09/12, sau dev pha A) **K14:** máy 5·4·4·3·2·2·3·3; chỉ bài 01 vượt (máy 5 / **thật 4**, `eagle` nhãn thẻ tên con vật, đã nhận ở mức bài). `bottlenose dolphin` (02), `saola`, `cattle family` (08) là nhãn tên con vật, không làm vượt trần: nhận ở mức bài. Ngoài lô Scientist: 0 bài đổi.
- (pm 09/12, sau dev pha A) **Vòng 2 (lỗi máy, song song tester chấm rubric), một content-editor cho cả E và F:**
  - chặn `08:646` `## Từ vựng` còn 3 khối (schema ≥ 4): thêm một khối, ưu tiên từ đã học hoặc từ thường để K14 bài 08 vẫn ≤ 4; nếu dùng lại `relative` thì giữ id cũ `2dc663ea-0621-4e02-a74f-34d6498103e8`;
  - `rubric_lead_sentence` E: `02:150`, `03:151`, `03:182`, `03:191`, `03:200`; F: `05:154`, `06:144`, `06:174`, `07:168`, `07:175`, `08:211` → sửa chữ (câu đầu đoạn không chứa thuật ngữ mới, vẫn đủ ≥ 2 từ của ý chính ghép); `> K1:` chỉ khi câu đầu buộc nêu thuật ngữ vừa dạy ở đoạn trước, ghi lý do;
  - `rubric_sentence_length` `05:162` (13 từ) → ≤ 12 hoặc dòng `>` lý do; `alt_words_en` `07:582` (11 từ) → ≤ 10, báo designer sửa `title`;
  - `version`: bài 05 `arrange` 1 → 2, bài 07 q3 tăng (Quyết định trên); `crustacean` ra khỏi dòng Lộ trình bài 07 và chữ bé đọc bài 05–08; alt/brief nền Chơi bài 05 (~193) khớp hình mới (chỉ dải cuối là vòng kính), báo designer sửa `title` `arrange.background_image`;
  - dòng tự chấm bài 01 ghi lý do nhận `eagle`; sau vòng: đếm lại ký tự đoạn đổi (≤ 245), ghép ý không đổi ô (sát ngưỡng 01 ý 1, 05 ý 2: không làm yếu thêm).

- (pm 09/12, sau tester chấm lại + vòng 2) **Nhận đổi nhãn q5 bài 08** "Crustaceans, like crabs" → "Crabs and shrimps" giữ `version` (cùng ý, đáp án không đổi).
- (pm 09/12) ~~**`02:27` ý 1 (vertebrates, amphibians, reptiles):** máy coi `amphibian`, `reptile` đã gặp ở Scientist #7, nên K8 đạt, không sửa.~~ **Đính chính sau dev pha A2:** máy không đếm hai từ này vì chúng không in đậm, không phải vì đã gặp (Scientist #7 không có chữ bé đọc nào chứa chúng). Theo định nghĩa rubric (K14 tính mọi chữ bé đọc, in đậm hay không), bài 02 thật có 5 thuật ngữ mới (vertebrate, warm-blooded, blowhole, amphibian, reptile; `moist` là tính từ thường, không tính) và ý 1 có 3 (K8 trượt). **Quyết (vòng 4, trước TTS):** bỏ chữ `blowhole` khỏi mọi chữ bé đọc (nói "lỗ trên đỉnh đầu" · "lỗ thở trên đầu"), bỏ khối từ vựng `blowhole`; thêm khối từ vựng `amphibian` (khái niệm bài dạy, in đậm một lần, tả trước tên sau), giữ ≥ 4 khối; `new_words` `version` HEAD + 1; ý 1 viết lại ≤ 1 thuật ngữ mới, không dạng "X are <thuật ngữ>", vẫn ghép đoạn 2. K14 thật bài 02 = 4 (vertebrate, warm-blooded, amphibian, reptile). Lý do: tên năm nhóm có xương sống là khái niệm Oak bắt buộc nên giữ; bớt thuật ngữ phụ (`blowhole`) cho vừa trần; khai từ vựng trung thực để máy đếm đúng.
- (pm 09/12) **`08:530` q5 dựa vào bài 03 (lớp hình nhện):** nhận cho capstone ôn trong chủ đề; thêm dòng `> dựa trên bài 03 đoạn <n> (capstone ôn)`.
- (pm 09/12) **Bài 08 K5:** câu hỏi trục phải là câu đoạn cuối trả lời. Đổi câu hỏi trục sang câu nối với Câu hỏi lớn và ý sai `all_species_known` (gợi ý "Have scientists found every kind of living thing yet?" · "Các nhà khoa học đã tìm ra mọi loài sinh vật chưa?"); mạch tìm → kiểm → đặt tên ở các đoạn giữa là câu hỏi dẫn/mạch kể; đoạn cuối trả lời trục và Câu hỏi lớn.
- (pm 09/12) **Vòng 3 trước TTS** (một content-editor, sửa cả E và F; đọc file hiện tại vì vòng 2 đã đổi câu đầu đoạn):
  - nặng: `03:29` ý 2 hai thuật ngữ → ≤ 1 (K8); K3 `03:182`, `03:151`, `01:143` (nếu vòng 2 chưa sửa: tả trước, tên sau); K10 `03` q4 "centipede" và `01` q4 "sea sponge" chưa có trong đoạn đọc → nhắc chúng trong đoạn liên quan (một ví dụ, ≤ 245 ký tự, K15 ≤ 3 sự kiện mới) **hoặc** đổi đáp án sang con vật đoạn đã nói (ảnh có sẵn, tăng `version`); K10 `04:357` "cactus" → câu/lựa chọn chỉ cần điều bài nói; `05:231` feedback "Nothing here is bigger" sai khi có thẻ bò → sửa; K3 `05:108`, `05:116` (`cell`, `bacteria`: tả trước, tên sau; `cell` thêm dòng `>` lối thoát K4 nếu không có so sánh an toàn); K8 `07:30` ý 1 hai thuật ngữ → ≤ 1; K5 bài 08 như dòng trên; **luật vi sinh vật** `06:198–199` "gây bệnh" hai câu → một câu, đứng cạnh "phần lớn vô hại/có ích";
  - nhẹ chỉ đổi chữ, sửa hết: 23 chỗ K13 theo bảng tester; `07:601` "Pick all" mà một đáp án → sửa lời hỏi; Chơi bài 05 VI `05:192` "sinh vật to nhất" và `messages.start` `05:196–197` → nói rõ xếp theo cỡ (hạt cát không phải sinh vật); tuỳ chọn hint q1 bài 08 thêm một loài nơi khác (G5). K11 cần ảnh mới thì giữ, ghi nợ;
  - sau vòng: đếm lại ký tự mọi đoạn đổi, đếm từ câu mới; dev chạy lại validate, `--key-points`, `terms`, ký tự (pha A2).
- (pm 09/12, sau tester vòng 2 ĐẠT + dev pha A2 0 lỗi chặn) **Vòng 4 nhỏ trước TTS** (chỉ đổi chữ; rẻ hơn sinh clip hai lần): bài 02 như dòng đính chính trên; `03:201` câu 13 từ → ≤ 12 (sửa dòng `>` ghi sai số từ); `03` q1 `explanation_correct` thêm lý do thật; `03` đoạn 2 năm số chân: thêm dòng `> K16:` lý do (số chân nhỏ, đếm được trên ảnh, là đặc điểm phân loại) — không cần bỏ số; `05` q1 hint bỏ định nghĩa đoạn 1 đã bỏ; `05:108` "a billion" → có mốc bé hình dung hoặc bỏ số (K16); `06` q4 `explanation_correct` thêm lý do; `07` câu đầu đoạn 1 thêm một từ chung với ý 1 (máy 4 so 3, làm chắc); ghi chú lỗi thời `05:181-184`, `05:659` (nấm men, tảo). Không đổi: `08` Mục tiêu "find, check and name" (Mục tiêu nói bài dạy gì, khớp `syllabus.json`; câu hỏi trục là câu dẫn của đoạn đọc, hai thứ cùng tồn tại). Sau vòng: dev pha A3 (validate, `--key-points`, `terms`, ký tự) rồi TTS.
- (pm 09/12) **Ngoài lô, do lô gây ra:** `discoverer/nuoc-doi-dang/06-suong-may-va-giot-nuoc.md:336` brief `q1.q1_salt` còn trỏ khoá `crystal` đã gỡ → đổi brief trỏ `q2_salty` (*Ánh sáng* `can-anh-sang-de-nhin-thay`), chỉ dòng brief. `image_reused` `08:215` (`read_p4` 4 chỗ sau khi thêm `vocab.relative`) → designer đổi `same_as` của `vocab.relative` sang ảnh khác của bài (≤ 2 lần dùng).
- (pm 09/12, sau content-editor + designer vòng 4) **Nhận** hai đổi thêm ở `02` đoạn 2 ("leathery shells" → "lay eggs on land", khớp q2 con trăn; bỏ "in water" ở câu cá): cùng nghĩa, đoạn vừa 240 ký tự, `[CẦN KIỂM]` `02:159` đã cập nhật. **`gills`** (`02` đoạn 2, q1 "breathes with gills all its life") lần đầu trong nhóm Scientist ở bài này: nhận ở **mức bài** cùng `scales`, `feathers` (tên bộ phận cơ thể thấy trên ảnh, là đặc điểm để xếp nhóm mà bài dạy, không phải khái niệm trừu tượng); K14 bài 02 = 4 thuật ngữ khái niệm (vertebrate, warm-blooded, amphibian, reptile) + tên bộ phận/tên con vật nhận mức bài. Tester soát lại ở lượt nghiệm thu. Designer đổi `vocab.relative` sang `read_think_compare` (`read_p4` còn 3 chỗ, `images check` `image_reused` 0): nhận; câu ví dụ `relative` đổi sang bọ cánh cứng cho khớp ảnh ("Scientists compare a new beetle with its close relatives."), không đổi `version` (khối từ vựng không có đáp án).
- (pm 09/12, sau tester nghiệm thu vòng 1/3) **Lỗi chặn fit `06` đoạn 2** (EN 245 / VI 239; thẻ tràn hàng nút 3 pt khi bật VI, `testEveryParagraphWithVIFits`): content-editor rút đoạn còn EN ≤ 225, VI ≤ 220 ký tự, giữ nguyên câu đầu (ghép ý 2) và hai chữ in đậm `mould`, `decompose`; dev chạy lại validate, `--key-points`, ký tự, TTS (chỉ chuỗi đổi), build, check; tester build-for-testing + chạy lại test fit và các suite đọc gói, rồi commit SK-147. Bài học: đoạn 245 ký tự EN vẫn có thể tràn khi bản VI có chữ dài (ở lô 5 đoạn 245/244 vừa với gap 30 pt); từ lô 7 soạn ≤ 235 cho đoạn có nhiều từ VI dài. Tiêu chí "gap ≥ 0" đọc là "thẻ không tràn hàng nút, không cần cuộn" (đúng điều test kiểm). `moist`: giữ quyết định là từ thường (tính từ, không tên khái niệm; rubric mục 6 "fuel, squeeze, swell" không tính dù in đậm), K14 thật bài 02 vẫn 4.
- (pm 09/12) **Ảnh (designer vòng 2, song song vòng 3):** `title` khớp alt mới `q3_germinate` (`07`), `arrange.background_image` (`05`); `vocab.relative` `same_as` `read_p4` (`08`); `arrange_sand` dễ đọc thành hạt đậu/sỏi → làm rõ là hạt cát (nhiều hạt nhỏ sáng màu, có thể thêm nền cát), `arrange_cow` sửa cổ khối và một sừng; ảnh q3 bài 06 (mốc trên quả cam): nếu ảnh là thức ăn trong bếp/đĩa thì thay bằng quả rụng ngoài trời hoặc nấm mốc trên gỗ/lá (CC0/PD/CC BY), không thì giữ và ghi lý do.

## Nợ nhẹ sửa sau khi đóng (lượt 09/12 lô 7, pm)
Chỉ sửa khi làm được **bằng chữ** (không ảnh mới, không đổi Chơi); không được thì để nợ. Commit **riêng** mã SK-147 (không gộp SK-151), vì nợ thuộc ticket này và file khác hẳn lô 7; TTS và build đi chung pipeline lô 7.
- [x] `03` w2 `feedback_false` "like a whale" và `05` w1 hint "biggest whale": Khởi động phải dùng điều **bài được trỏ** (`recall_from`) đã nói (K10). Bài được trỏ không nói cá voi thì đổi chữ sang vật bài đó nói; nói rồi thì ghi `> dựa trên <bài> đoạn <n>`. (tester 09/12 đạt.)
- [x] `03` q4 lựa chọn nhiễu "sên" (sửa thành "sên trần" có trong đoạn 4, ảnh giữ; tester vòng 2 + nghiệm thu đạt): lựa chọn sai phải là ý sai bé nghĩ thật hoặc ý của bài đặt sai chỗ (K11). Sửa bằng chữ nếu được (đổi nhãn sang con vật đoạn đã nói **mà ảnh hiện có vẫn đúng**, hoặc thêm một ví dụ vào đoạn liên quan trong trần ký tự ≤ 235 và K15); đổi lựa chọn → tăng `version` q4 chỉ khi chưa HEAD + 1 (q4 đã tăng ở lô 6 thì giữ). Cần ảnh mới thì để nợ.
- [x] dev `validate` + `--key-points` + `terms` chủ đề + ký tự đoạn đổi; TTS chuỗi đổi; tester kiểm trong lượt nghiệm thu lô 7; commit `git commit -- <đường dẫn>` message `SK-147: …`, dòng cuối `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` (đổi theo phiên chính 09/12). (dev A3: EN 2 / VI 4 clip mới, 0 cờ; `da-dang-su-song` `e105dcb97e49` → `d6f1a0ed61b1`; commit `fd89440`. Còn nợ cũ: bài 05 K14 máy 5 sau SK-153, như HEAD.)

## Câu hỏi còn mở

## Thảo luận

### ios-dev 09/12 (KeyPointPictures thiếu dòng)

Bảng `KeyPointPicturesTests.table` (`apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift` 788–797) có 7 dòng `da-dang-su-song`, không có `xep-nhom-vi-sinh-vat`: **cố ý, không phải sót.**
- Bảng chỉ ghi bài có ý chính n **không** ghép đoạn/nhóm n (doc comment dòng 586–587: "Every other lesson keeps 1, 2, 3"). Bài vắng mặt được `designerTableOnThePack` coi là `Array(1...keyPoints.count)`.
- Dòng 788–790 ghi rõ: SK-107 (gói `44778bfee12d`, 05/12), đối chiếu `keyPointPictures` của `reference-engine.mjs` trên mọi bài, "lesson 6 `xep-nhom-vi-sinh-vat` keeps 1, 2, 3". Cùng ghi ở `docs/backlog/SK-116-play-card-labels-truncated.md:384` ("thêm 7 dòng … bài 6 giữ 1-2-3"; 154 bài lệch = 154 dòng). Vào cây ở commit `b694bf3` (05/12, commit SK-116 gom cả dòng SK-107); `git log -S'da-dang-su-song/xep-nhom-vi-sinh-vat' -- apps/ios` rỗng: chưa bao giờ có dòng này.
- **Không được thêm dòng `[1, 2, 3]`** cho bài giữ 1-2-3: test cuối `#expect(moved == Self.table.count)` sẽ đỏ (dòng thừa không tính là "moved").

Cho lô 6: tiêu chí "`KeyPointPicturesTests` (dòng `da-dang-su-song/*`, đủ 8 bài)" nên đọc là **8 bài đều được kiểm** (có dòng nếu lệch 1-2-3, không dòng nếu giữ 1-2-3), không phải 8 dòng. Sau khi lô viết lại và dev chạy `validate --key-points`/`reference-engine` trên gói mới, ios-dev cập nhật bảng theo kết quả: bài nào chuyển sang lệch thì thêm dòng, bài nào về 1-2-3 thì bỏ dòng (→ pm, tester).

### dev số trước (HEAD 1445b00)
(dev 09/12) Đo trên bản chép `git archive HEAD content tools/content-cli/data` ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk147-149/head/` (không đụng `content/` đang sửa; không chạy `ids`, `tts`, `build`), bằng `content-cli` **sau SK-149** (nhãn có dấu phẩy tách; nhãn cắt đuôi thành cả nhãn; "đã gặp" của luật cụm = đã dạy; chưa commit, chờ tester), `--content-root` vào bản chép. Lệnh chạy lại sau khi sửa, từ `tools/content-cli`: `node src/cli.ts validate ../../content/scientist/da-dang-su-song --min-app-version 0.4.0 --key-points` và `node src/cli.ts terms ../../content/scientist/da-dang-su-song`; cả nhóm: `node src/cli.ts terms ../../content/scientist`. Bản lưu `terms` cả ba nhóm (bản máy mới, HEAD) để pha A so "bài ngoài lô đổi K14": `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk147-149/pre/terms-group-scientist.txt`, `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk147-149/pre/terms-group-discoverer.txt`, `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk147-149/pre/terms-group-explorer.txt` (và `terms-<nhóm>.json` cùng thư mục, số theo bài). `validate` chủ đề: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk147-149/pre/v-da-dang-su-song.txt`; bảng ghép đã trích: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk147-149/pre/kp-da-dang-su-song.txt`; ký tự đoạn: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk147-149/pre/para-da-dang-su-song.txt` (script `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk147-149/para.ts`). Toàn kho (HEAD + SK-149): 0 lỗi · 823 cảnh báo; `rubric_term_ceiling` 50; số bài vượt trần K14 (máy mới): Explorer 20, Discoverer 18, Scientist 12.

#### Scientist #8 `da-dang-su-song` (8 bài, không có bài lưu kho)
`validate --min-app-version 0.4.0 --key-points`: 0 lỗi · 50 cảnh báo; theo mã: `rubric_axis_question` 8 · `rubric_key_point_name` 0 · `rubric_lead_sentence` 20 · `rubric_number_density` 1 · `rubric_sentence_length` 7 · `rubric_term_ceiling` 2 (tổng `rubric_*` = **38**) · `read_paragraph_chars` 3 · `age_words_en` 0 · `hint_too_long` 0 · `hint_names_position` 0 · `key_point_picture` 0. Mã khác ≠ 0: `md_needs_check` 9 (8 bài + `_topic.md`). Chỗ miễn bằng dòng `>`: 0.
Theo bài (`rubric_*` và `read_paragraph_chars`): 01 axis 1, lead 2, term_ceiling 1, read_paragraph_chars 1 · 02 axis 1, lead 2 · 03 axis 1, lead 4, number_density 1, term_ceiling 1 · 04 axis 1, lead 2 · 05 axis 1, lead 4, sentence_length 1, read_paragraph_chars 2 · 06 axis 1, lead 2 · 07 axis 1, lead 2, sentence_length 3 · 08 axis 1, lead 2, sentence_length 3. `read_paragraph_chars` (ngưỡng validate EN 270, VI 265): `01:185` EN 281, `05:152` VI 271, `05:160` VI 270. Bài vượt trần K14: **01** (6 > 4), **03** (5 > 4).
K14 máy (`terms`, trần 4):
- bài 01: 6 (!): characteristics, classify, kingdoms, fungi, eagle, fungus (`fungi` và `fungus` cùng một từ, hai gốc → thật ra 5)
- bài 02: 4: vertebrate, warm-blooded, blowhole, bottlenose dolphin (máy trước SK-149: 5, thêm `whales, dolphins` do nhãn có dấu phẩy)
- bài 03: 5 (!): invertebrate, exoskeleton, moults, arachnids, crustaceans
- bài 04: 3: non-flowering, spores, frond
- bài 05: 3: microorganisms, microscope, yeast cell
- bài 06: 1: decompose
- bài 07: 3: classification key, identify, observable
- bài 08: 3: saola, specimen, cattle family (máy trước ghi `cattle`: đổi tên, số không đổi)
Cụm nhiều từ bị SK-145/SK-149 bỏ: 0 ở chủ đề này.
**Ký tự từng đoạn đọc** (code point, bỏ `**` và `{key}`; năm đoạn `read_passage` mỗi bài; liệt kê đoạn > 245; nhắc: ngưỡng validate EN 270, VI 265):
| Bài | EN (các đoạn) | VI (các đoạn) | > 245 EN | > 245 VI | > 260 (EN/VI) |
| --- | --- | --- | --- | --- | --- |
| 01 | 225/265/235/281/236 | 240/242/237/263/238 | `:147` 265, `:185` 281 | `:186` 263 | **2/1** |
| 02 | 220/259/244/233/239 | 224/216/215/200/238 | `:146` 259 | - | 0/0 |
| 03 | 242/261/236/259/264 | 258/242/236/242/262 | `:147` 261, `:187` 259, `:196` 264 | `:139` 258, `:197` 262 | **2/1** |
| 04 | 259/261/240/261/265 | 229/234/239/238/253 | `:139` 259, `:148` 261, `:188` 261, `:197` 265 | `:198` 253 | **3/0** |
| 05 | 244/233/241/262/229 | 248/227/244/271/270 | `:151` 262 | `:106` 248, `:152` 271, `:160` 270 | **1/2** |
| 06 | 259/255/192/250/222 | 249/248/221/253/228 | `:140` 259, `:170` 255, `:186` 250 | `:141` 249, `:171` 248, `:187` 253 | 0/0 |
| 07 | 216/247/211/234/214 | 209/234/217/224/210 | `:172` 247 | - | 0/0 |
| 08 | 246/268/247/245/235 | 252/263/261/233/215 | `:162` 246, `:170` 268, `:200` 247 | `:163` 252, `:171` 263, `:201` 261 | **1/2** |
Tổng: EN > 245: 18 đoạn; VI > 245: 13 đoạn; > 260: EN 9, VI 6.
<details><summary>--key-points (ghép ý chính với ô Học, bản HEAD; Scientist ô là đoạn)</summary>

```
Ghép ý chính với ô Học (KeyPointPictures.match, validate --key-points):
scientist/da-dang-su-song/01-vi-sao-xep-nhom.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 2 "đoạn 2" · 6 từ chung (scientist, group, liv, thing, characteristic, check) · điểm theo ô [0, 6, 2, 3, 4]
  ý 2 → ô 4 "đoạn 4" · 7 từ chung (big, group, split, smaller, liv, thing, alik) · điểm theo ô [0, 3, 1, 7, 3]
  ý 3 → ô 5 "đoạn 5" · 8 từ chung (group, help, scientist, learn, about, liv, thing, easily) · điểm theo ô [0, 4, 1, 3, 8]
scientist/da-dang-su-song/02-dong-vat-co-xuong-song.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 2 "đoạn 2" · 8 từ chung (vertebrat, sort, group, fish, amphibian, reptil, bird, mammal) · điểm theo ô [0, 8, 2, 0, 1]
  ý 2 → ô 3 "đoạn 3" · 8 từ chung (bird, mammal, warm, blood, body, stay, cold, day) · điểm theo ô [0, 2, 8, 0, 0]
  ý 3 → ô 4 "đoạn 4" · 4 từ chung (scientist, look, characteristic, together) · điểm theo ô [0, 0, 0, 4, 1]
scientist/da-dang-su-song/03-dong-vat-khong-xuong-song.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 1 "đoạn 1" · 3 từ chung (kind, animal, backbon) · điểm theo ô [3, 1, 0, 1, 1]
  ý 2 → ô 3 "đoạn 3" · 3 từ chung (exoskeleton, cannot, grow) · điểm theo ô [1, 1, 3, 0, 0]
  ý 3 → ô 5 "đoạn 5" · 8 từ chung (scientist, group, invertebrat, body, featur, leg, part, shell) · điểm theo ô [0, 2, 1, 3, 8]
scientist/da-dang-su-song/04-xep-nhom-thuc-vat.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 1 "đoạn 1" · 5 từ chung (scientist, sort, plant, flower, non) · điểm theo ô [5, 1, 0, 1, 1]
  ý 2 → ô 2 "đoạn 2" · 8 từ chung (conifer, pin, mak, seed, insid, con, instead, flower) · điểm theo ô [1, 8, 2, 0, 2]
  ý 3 → ô 5 "đoạn 5" · 6 từ chung (plant, group, mak, new, seed, spor) · điểm theo ô [1, 2, 2, 1, 6]
scientist/da-dang-su-song/05-vi-sinh-vat.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 1 "đoạn 1" · 7 từ chung (microorganism, liv, thing, small, see, eye, alon) · điểm theo ô [7, 1, 3, 1, 2]
  ý 2 → ô 3 "đoạn 3" · 6 từ chung (liv, thing, microorganism, feed, grow, reproduc) · điểm theo ô [3, 0, 6, 1, 2]
  ý 3 → ô 5 "đoạn 5" · 8 từ chung (microorganism, liv, almost, everywher, soil, air, deep, sea) · điểm theo ô [2, 0, 2, 1, 8]
scientist/da-dang-su-song/06-xep-nhom-vi-sinh-vat.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 1 "đoạn 1" · 8 từ chung (scientist, sort, microorganism, group, bacteria, tiny, fungi, alga) · điểm theo ô [8, 2, 2, 1, 1]
  ý 2 → ô 2 "đoạn 2" · 8 từ chung (bacteria, fungi, decompos, dead, thing, return, nutrient, soil) · điểm theo ô [2, 8, 0, 1, 0]
  ý 3 → ô 3 "đoạn 3" · 7 từ chung (tiny, alga, mak, food, sunlight, giv, oxygen) · điểm theo ô [2, 0, 7, 3, 0]
scientist/da-dang-su-song/07-khoa-phan-loai.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 1 "đoạn 1" · 7 từ chung (classification, key, use, question, identify, liv, thing) · điểm theo ô [7, 1, 0, 1, 1]
  ý 2 → ô 2 "đoạn 2" · 6 từ chung (question, split, group, using, observabl, featur) · điểm theo ô [1, 6, 0, 1, 0]
  ý 3 → ô 4 "đoạn 4" · 7 từ chung (good, key, ask, about, clear, featur, chang) · điểm theo ô [1, 1, 0, 7, 1]
scientist/da-dang-su-song/08-tim-loai-moi.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 1 "đoạn 1" · 7 từ chung (scientist, still, find, thousand, new, specy, year) · điểm theo ô [7, 1, 3, 1, 0]
  ý 2 → ô 3 "đoạn 3" · 7 từ chung (show, specy, new, scientist, compar, known, relativ) · điểm theo ô [3, 0, 7, 2, 0]
  ý 3 → ô 4 "đoạn 4" · 7 từ chung (specy, get, part, scientific, nam, show, group) · điểm theo ô [1, 0, 2, 7, 1]
```
</details>
Ghép máy (ý 1, 2, 3 → ô): 01 [2,4,5] · 02 [2,3,4] · 03 [1,3,5] · 04 [1,2,5] · 05 [1,3,5] · 06 [1,2,3] · 07 [1,2,4] · 08 [1,3,4]; bài giữ 1-2-3 duy nhất: 06 (→ ios-dev, `KeyPointPicturesTests`).

### content-editor F (bài 05–08, 09/12, nháp AI)

Làm trong `content/scientist/da-dang-su-song/05…08` và các khối của tôi trong `_topic.md` (misconception `all_microbes_harmful`; Lộ trình 05, 06, 07, 08). **Không chạy lệnh nào** (không có Bash): mọi số đếm là đếm tay, cần dev chạy `validate --key-points` và `terms` rồi tester đếm lại. Chưa commit. Phần của người E (bài 01–04) không đụng.

**Bảng bài**

| Bài | Bậc | Mức sửa | Trượt trước → sau (tay) | K14 tay |
| --- | --- | --- | --- | --- |
| 05 vi-sinh-vat | dựng lại chữ (Đọc, Chơi, mấy câu Quiz và Khởi động chạm yeast, alga, plankton) | lớn | K1, K3, K4, K5, K8, K14 nặng; K15, K16, K12 nhẹ (9) → 0 | 4 (microorganism, bacteria, cell, microscope). Máy HEAD đếm 3 gồm `yeast cell` (nhãn thẻ Chơi): đã bỏ thẻ |
| 06 xep-nhom-vi-sinh-vat | sửa tại chỗ | vừa | K5 (thiếu trục), K15 (ba đoạn > 245), K12 nhẹ, luật vi sinh vật ở q6 ("germs", "ill") → 0 | 4 (algae, decompose, mould, yeast) |
| 07 khoa-phan-loai | sửa tại chỗ | vừa | K5, K15, câu EN > 12 từ (đoạn hai, bốn), q3 dùng từ Discoverer → 0 | 4 (classification key, identify, split, observable) |
| 08 tim-loai-moi | viết lại chữ (giữ khung, Chơi, Quiz) | vừa | K5, K14, K15 (ba đoạn), K16, câu > 12 từ → 0 | 3 bold/vocab (specimen, scientific name, genus); máy đếm thêm `saola`, `cattle family` (nhãn thẻ Chơi) = 5 theo cách máy, xem nghi vấn 1 |

**Câu hỏi trục** (dưới `## Đọc`; đoạn cuối trả lời; câu dẫn trong đoạn):
- 05: Can something so tiny be alive? · Một thứ tí hon thế có thể là sinh vật sống không? (dẫn cuối đoạn hai; đáp đoạn năm)
- 06: What do tiny living things do in nature? · Sinh vật tí hon làm gì trong tự nhiên? (dẫn cuối đoạn một; đáp đoạn năm)
- 07: How can a few questions name any living thing? · Làm sao vài câu hỏi có thể gọi tên một sinh vật bất kỳ? (dẫn "Does it have six legs?"; đáp đoạn năm)
- 08: How do scientists find, check and name a new species? · Các nhà khoa học tìm, kiểm tra và đặt tên một loài mới thế nào? (dẫn cuối đoạn một; đoạn năm đáp lại Câu hỏi lớn "sort millions of species, group by group")

**Ghép ý chính ↔ đoạn dự kiến** (lead mỗi đoạn tôi viết trùng nguyên câu ý chính nếu có, để tránh hoà): 05 [1, 3, 5] · 06 [1, 2, 3] · 07 [1, 2, 4] · 08 [1, 3, 4]. Không đổi so với bản HEAD, nên **bảng `KeyPointPicturesTests` không cần thêm hay bỏ dòng**: 05, 07, 08 giữ dòng hiện có; 06 vẫn không dòng (giữ 1-2-3, như ios-dev ghi). Hãy kiểm sau `validate --key-points`. Ý chính hai bài 08 đổi chữ ("Scientists compare a new species with all its known relatives."); ý chính 05 đổi cả ba (không còn từ khó).

**Đoạn > 230 ký tự** (đếm tay, cần máy đếm lại; ngưỡng mềm 245): 05 đoạn ba EN ~240, bốn ~226; 06 đoạn hai EN ~241, bốn ~236, VI đoạn bốn ~239; 08 đoạn một EN ~240, bốn EN 245 và VI ~240 (đoạn này tôi không sửa chữ, nằm sát trần), năm EN ~240; 07 đoạn năm EN ~236, VI ~237. Không đoạn nào dự kiến > 245; chỗ sát nhất: 08 đoạn bốn (245).

**`id` bỏ:** 08 khối từ vựng `relative` (`2dc663ea-0621-4e02-a74f-34d6498103e8`) đã xoá; `term_keys` bài 08 còn specimen, scientific_name, genus. Không khối mới có `id` rỗng ngoài hai thẻ Chơi 05 (thẻ không mang `id`).

**Khối mới / đổi lớn:**
- 05: thẻ Chơi `arrange_cow` (thay `arrange_yeast`), `arrange_sand` (thay `arrange_alga`); slot s1 s3 s4 đổi đích; thứ tự mới bò → giun đất → bọ rùa → hạt cát → vi khuẩn. Nhãn thẻ vẫn ≤ 18 ký tự.
- 07: hai thẻ q3 sai đổi `pollinate`, `hibernate` thành `germinate`, `reproduce` (từ Scientist đã dạy).
- 06: lời Na q6 và giải thích đổi sang "harm", bỏ "germs", "ill", "ốm", "mầm bệnh".

**`version`:** không bump chỗ nào. Các thay đổi chữ giữ nghĩa và đáp án (05 w1 bỏ chữ "plankton" nhưng cùng ý; 05 thẻ Chơi đổi thẻ: bài `arrange_board` đổi **thẻ và thứ tự**, nghĩa bài đổi; dev/pm cân nhắc bump `arrange` của bài 05 từ 1 lên 2 theo SK-047 vì đáp án đổi, tôi chưa tự sửa để theo lệnh "giữ id, version theo SK-047": **đề xuất bump `arrange` 05 lên 2**). Lời Na q6 bài 06 đổi chữ, đáp án Sai giữ: không bump.

**Ảnh → designer:**
- 05: thẻ Chơi mới "Con bò" (cùng kiểu con bò q2) và "Hạt cát" (hạt cát vàng nâu, vài hạt nhỏ quanh); hình nền Chơi chỉ còn dải cuối là vòng kính (brief đã ghi trong bài). Bỏ hai hình thẻ nấm men, tảo; mẫu `microbeDisc` còn vi khuẩn, thẻ q3. Từ `cell` dùng lại `read_p4` (nay 3 chỗ). Ảnh p2 (vi khuẩn dưới kính) giữ nguyên. Thẻ thưởng 05: chữ đổi "sinh vật tí hon", ảnh giữ.
- 07: hai hình giấy cắt mới (hạt đậu nảy mầm; gà mái với ba gà con).
- 06, 08: không hình mới.

**Ảnh ảnh hưởng test → ios-dev:** (1) bảng ghép ý chính: không đổi (xem trên), kiểm lại sau `validate --key-points`. (2) Bài 05: `arrange` đổi đáp án slot; test engine/UI nào hard-code thứ tự `earthworm, ladybird, alga, yeast, bacterium` hay id `arrange_alga`, `arrange_yeast` phải đổi (tôi không có quyền sửa `apps/`).

**`[CẦN KIỂM]` mới:** 05 đoạn hai ("hundreds of bacteria fit across one grain of sand": hạt cát rộng khoảng nửa mi-li-mét, vi khuẩn một tới hai mi-crô-mét; thay [CẦN KIỂM] số mi-li-mét cũ). Các [CẦN KIỂM] khác giữ.

**Nghi vấn mở (cần pm, tester, người có chuyên môn):**
1. K14 bài 08: máy HEAD đếm `saola`, `specimen`, `cattle family`. `saola` là tên con vật có hình (pm đã nói tên con vật có hình không là từ core), `cattle family` là nhãn thẻ Chơi mà "family" là xếp hạng phân loại lần đầu. Tôi không đổi nhãn (đổi sẽ ảnh hưởng chuỗi sinh học của Chơi). Xin pm nhận bài 08 với 3 khái niệm in đậm + `family` chữ thường.
2. K14 bài 05: tôi cố ý dùng tên vật quen (cow, earthworm, ladybird, grain of sand) làm nhãn thẻ Chơi để không có thẻ khái niệm mới; nếu máy mới vẫn đếm hơn 4 do nhãn hai từ ("Grain of sand" ba từ nên chắc không tính), báo lại.
3. Máy chưa chạy: chưa xác nhận `rubric_lead_sentence` (20 cảnh báo ban đầu): tôi chỉ nhắm lead trùng ý chính, không thể xác minh qua máy.
4. Giới hạn từ trong gợi ý và giải thích (≤ 15 từ EN) tôi đếm tay cho chỗ tôi sửa; chỗ không sửa tôi không đếm lại.
5. 06: đoạn một bỏ câu "Bacteria are the smallest and simplest" nên vi khuẩn chỉ còn nhắc ở tên nhóm; Chơi và q-hỏi về vi khuẩn không bị ảnh hưởng, nhưng nếu tester thấy mất ý "khác nhau giữa ba nhóm" thì đề xuất thêm câu ở đoạn một bằng cách bỏ "They compare features".
6. 05 đoạn năm: "In a cow's stomach, they help break down tough grass" giữ nghĩa nhưng nay ở dạng "Inside a cow"; q2 vẫn đúng.
7. 06 K14: "nutrients", "oxygen", "humus" đã dạy ở Discoverer; nếu máy không coi các từ Discoverer là "đã gặp" thì máy có thể đếm thêm.

### content-editor E (bài 01–04, 09/12, nháp AI)

Làm trong `content/scientist/da-dang-su-song/01…04` và các phần chung của tôi ở `_topic.md` (Lộ trình 01–04, Ranh giới › Trong chủ đề). **Không chạy lệnh nào** (không có Bash): mọi số là đếm tay, cần dev chạy `validate --key-points`, `terms`, đếm ký tự đoạn; tester đếm lại. Chưa commit. Bài 05–08 của F, `sensitive`, An toàn không đụng.

**Bảng bài**

| Bài | Bậc | Trượt trước (tay) | K14 máy (dev HEAD → sau, tay) | K14 tay | Ảnh mới | `version` |
| --- | --- | --- | --- | --- | --- | --- |
| 01 vi-sao-xep-nhom | sửa tại chỗ | K5, K8, K10 (3 nặng) | 6 → 5 (characteristics, classify, kingdoms, fungus, `eagle`) | 4 | 0 | giữ |
| 02 dong-vat-co-xuong-song | sửa tại chỗ | K5, K8, K10 | 4 → 4 (vertebrate, warm-blooded, blowhole, `bottlenose dolphin`) | 4 (thêm moist) | 0 | giữ |
| 03 dong-vat-khong-xuong-song | viết lại chữ | K5, K8, K10, K14 (4 nặng) | 5 → 4 (invertebrate, exoskeleton, moults, arachnids) | 4 | 0 | q2 → 2, q4 → 2 |
| 04 xep-nhom-thuc-vat | viết lại chữ | K5, K8, K10, K14 tay (4 nặng) | 3 → 3 (non-flowering, spores, frond) | 3 (cone, conifer, moss đã gặp); 4 nếu máy không tính `cone` | 0 | giữ |

**Câu hỏi trục** (dưới `## Đọc`; đoạn năm trả lời; câu hỏi dẫn trong đoạn đọc):
- 01: Why do scientists put living things in groups? · Vì sao các nhà khoa học xếp sinh vật vào nhóm? (dẫn đoạn một "So how do scientists keep track?")
- 02: How do scientists sort vertebrates into groups? · … xếp động vật có xương sống vào nhóm thế nào? (dẫn đoạn bốn "Is a dolphin a fish?")
- 03: How do scientists sort invertebrates into groups? · … xếp động vật không xương sống … (dẫn đoạn ba "So how can the animal grow?")
- 04: How do scientists sort plants into groups? · … xếp thực vật … (dẫn đoạn ba "Where are a fern's spores?")

**Ý chính đổi chữ (soạn sau câu đầu đoạn):**
- 01: ý hai "Big groups split into smaller groups that are more alike." (bỏ "of living things" cho câu đầu đoạn bốn ≤ 12 từ).
- 02: ý hai "Birds and mammals keep their bodies warm on cold days." (bỏ "are warm-blooded:" khỏi ý chính; tên `warm-blooded` ra ở câu hai đoạn ba).
- 03: ý một "Most kinds of animals have no backbone." (bỏ "they are invertebrates", dạng K8).
- 04: ý một "Scientists sort plants by whether they grow flowers."; ý ba "Plants are grouped by how they make new plants." (bỏ `non-flowering`, bỏ "with seeds or with spores" khỏi ý chính; hai ý đó ở đoạn một, năm).
Ghép dự kiến (không đổi so với HEAD): 01 [2,4,5] · 02 [2,3,4] · 03 [1,3,5] · 04 [1,2,5]. Câu đầu mỗi đoạn trùng nguyên ý chính ghép (01 đoạn hai chỉ chung 5 từ thay vì nguyên câu). → ios-dev: **bảng `KeyPointPicturesTests` không đổi**, nhưng nhờ kiểm lại sau `validate --key-points` (đặc biệt 01 đoạn hai, 03 đoạn hai/ba).

**Đoạn đọc, đếm tay ký tự EN (dưới 245 mọi đoạn):** 01 238 · 237 · 223 · 234 · 237; 02 226 · 244 · 236 · 236 · 239; 03 215 · 231 · 218 · 242 · 223; 04 241 · 226 · 234 · 217 · 219. Chỗ sát nhất: 02 đoạn hai (244), 03 đoạn bốn (242), 04 đoạn một (241), 01 đoạn một/hai (238/237). VI đếm tay thấp hơn hoặc ngang (≤ 245), riêng 01 đoạn một ~236, 03 đoạn năm ~239. **Nhờ dev đếm lại bằng máy trước khi tin các số này.** Mọi câu EN trong phần Đọc ≤ 12 từ (đã tách các câu 13–14 từ của 01 đoạn ba, 02 đoạn năm, 03 đoạn bốn, 04 đoạn hai, năm).

**Số lớn (K16):** 03 đoạn một "nineteen in every twenty" thành "Over nine in every ten" (hai số ≥ 10 trong một đoạn → một số); đổi theo ở `explanation_wrong` q1 (chữ cùng nghĩa).

**Giảm thuật ngữ (K14):**
- 03: bỏ `crustacean` (extra, mọi chỗ) và chữ `mollusc`. Đoạn hai chỉ nói "Crabs have ten legs"; đoạn năm bọ cuộn "cousin of the crab"; đoạn bốn "Snails have soft bodies and shells, but octopuses have no shell". q2: hai thẻ sai đổi nhãn "crustaceans" → "shrimps", "molluscs" → "mussels" (ảnh tôm, vẹm giữ; **`version` 2**). q4: đổi đáp án đúng từ con sên (cần chữ `mollusc`) sang **con rết** ("Which of these animals has jointed legs and a hard exoskeleton?"), lựa chọn sên, sứa, sao biển thành sai; **`version` 2**; ảnh cũ giữ (rết đã có ảnh); hình câu hỏi ẩn đổi từ `read_p4` sang `read_p2` (cua; nay `read_p2` 3 chỗ). Thẻ thưởng cua dừa: tag đổi "arthropod" thành "land animal with jointed legs". Từ vựng khối `crustacean` xoá (id `85420cf0-…` bỏ).
- 04: bỏ `capsule`, `hips`, `speck` (chữ thường mà máy tay thấy là từ chưa gặp): q3 "capsules" thành "pods" (VI "nang" thành "túi"), q1_rose bỏ "called hips", `read_think_spores` "specks" thành "dots". Giữ bốn từ core (non-flowering, cone, spore, frond); `cone` không in thêm ngoài đoạn hai và vocab.
- 02: giữ bốn từ (đúng trần). 01: đoạn bốn đổi `**fungi**{fungus}` thành `**fungus**` (một gốc thay vì hai: máy HEAD đếm `fungi` và `fungus` riêng).

**Đề xuất pm nhận (K14):**
1. Bài 01 `eagle` (nhãn thẻ Chơi, tên con vật có ảnh, Quiz không hỏi khái niệm): nhận ở mức bài → máy 5 còn lại là 4 khái niệm + 1 tên con vật; dev thêm `eagle` vào `non-concept-words-en.txt` nếu pm đồng ý (như SK-143). Nếu không nhận, đổi nhãn sẽ đổi cả chuỗi sinh học của Chơi (đại bàng là nấc "thêm xương sống"), tôi xin giữ.
2. Bài 02 `bottlenose dolphin` (nhãn thẻ Chơi cuối): đang ở đúng trần bốn cùng ba từ core; tên loài có ảnh, Quiz không hỏi. Xin nhận như `eagle`, để bài 02 có chỗ trống cho `moist` (tay) nếu máy đổi.
3. Chưa có "máy 4 → 3" nào dựa vào nhận định này; nếu pm không nhận cả hai, bài 01 máy 5 và 02 máy 4 vẫn không vượt hơn HEAD (01 giảm 1).

**Ảnh → designer:** **0 ảnh mới.** Đổi nhãn không đổi ảnh: 03 q2 (shrimps, mussels, dùng ảnh tôm sống, vẹm đã có), 04 `read_think_spores` (chữ nhãn). Chỉ đổi brief nhẹ 03 `q4_centipede` ("thấy rõ nhiều chân và các đốt cứng", ảnh cùng loại). Designer **gỡ** không cần: từ `crustacean` (khối vocab) dùng lại `q2_crustaceans` nên nay ảnh đó chỉ còn một chỗ (thẻ q2); không ảnh nào mồ côi. 03: `read_p4` giảm một chỗ dùng (q4 đã chuyển sang `read_p2`).

**`[CẦN KIỂM]` mới (pm cộng vào `docs/cho-duy.md` mục 9):**
- 03 q4: rết (lớp Chân môi, ngành Chân khớp) có bộ xương ngoài ki-tin, chân có khớp; sên trần, sứa, sao biển không có chân có khớp.
- 03 đoạn năm: "A woodlouse … a cousin of the crab" (bọ cuộn là giáp xác bộ Chân đều, cùng nhóm với cua).
- 03 đoạn một: "Over nine in every ten kinds of animals" (95 tới 97 phần trăm số loài động vật đã mô tả); [CẦN KIỂM] cũ giữ nguồn.
- 01 đoạn bốn: "A fungus … often feeds on dead leaves and wood" (nhiều loài nấm sống nhờ chất hữu cơ chết; có loài cộng sinh hay ký sinh; chữ "often").
- Các [CẦN KIỂM] khác giữ như bản cũ (không có so sánh mới ngoài các dòng trên).

**Test iOS ảnh hưởng → ios-dev:** (1) bảng ghép ý chính: không đổi, kiểm lại; (2) 03 q2, q4 đổi nhãn/đáp án: test nào grep `q4_slug`, `mollusc`, `q2_molluscs` hay đáp án q4 là sên phải đổi (đáp án q4 mới `q4_centipede`); (3) 03 không còn khối từ `crustacean`: `term_keys` bài 03 còn `invertebrate, exoskeleton, moult, arachnid`.

**`_topic.md` (phần của tôi):** sửa Lộ trình 03 (bỏ extra `crustacean`, ghi q2/q4 đổi), Lộ trình 01, 02, 04 (thêm câu hỏi trục), Ranh giới › Trong chủ đề (bỏ `crustacean` bài 3). Misconception 01–04 (`correction`) giữ nguyên (đúng, ngắn). Chấm Mức D3: giữ (không nhắc `crustacean`); Câu hỏi lớn: giữ. **→ F / pm:** Lộ trình 07 (khối của F) còn dòng "`arachnid`, `crustacean` của bài 3 dùng không in đậm"; `crustacean` không còn là từ dạy của bài 3, và bài 07 nếu còn dùng chữ này thì nó là từ mới cho K14. F kiểm bài 07 (q, đoạn) và sửa dòng đó.

**Điểm tôi không chắc, nhờ máy/tester:** (a) luật `rubric_lead_sentence` "từ mới" trong câu đầu: 02 đoạn hai mở bằng "Vertebrates are sorted into five groups: …" (có chữ `Vertebrates` đã dạy ở đoạn một, không in đậm) và 04 đoạn hai mở bằng "Conifers, like pines, make seeds inside cones …": nếu máy báo, đổi câu đầu và ý chính theo; (b) 04 K14 tay có thể thêm `cone`, `conifer`, `moss` nếu máy không coi là "đã gặp"; (c) 02, 04 q hint ≤ 15 từ đếm tay, nhờ `validate`; (d) hoà điểm key-point 01 đoạn hai/đoạn ba; (e) 02 đoạn ba bỏ "lay eggs with hard shells" của chim: các chỗ khác không còn dựa vào câu đó (câu hỏi mở vẫn nói trứng vỏ cứng ở bản mẫu).

### dev pha A (09/12; swap đầu lượt 12,66 GB used, free 1,34 GB; cuối lượt 12,64 GB used, free 1,36 GB; chưa TTS, chưa build, chưa images fetch)
(dev 09/12; `content-cli` sau SK-149 + dòng `shooting star`. Cây làm việc chỉ chạm `ids`. "Trước" = mục `dev số trước`. Kết quả máy ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk147-149/post/`.)

**LỖI CHẶN `validate`: 1.** `content/scientist/da-dang-su-song/08-tim-loai-moi.md:646 /vocab [schema] ## Từ vựng: cần ít nhất 4 từ (###), đang có 3` → **F** (F bỏ `relative` còn 3 từ; schema đòi ≥ 4: khôi phục một khối từ vựng, hay thêm từ khác, hay xin pm hạ luật; nếu khôi phục `relative` thì K14 bài 08 vẫn 3 vì máy đếm theo chữ in đậm/nhãn, nên nên đo lại). Hệ quả: `validate` dừng ở bước 2 cho cả chủ đề (không chạy luật theo tuổi) và `validate` toàn kho **1 lỗi**. Để vẫn đo được, tôi chạy mọi số dưới đây trên **bản chép** `.../sk147-149/tmpc/content` có thêm một khối từ vựng giả (`dummy`) ở cuối bài 08 (không đụng `content/`); khối giả chỉ sinh thêm hai cảnh báo (`image_brief_keywords` 08:690) và vài chuỗi TTS, bỏ qua. Số dòng bài thật trùng bản chép (khối giả ở sau dòng 646).

**`ids`:** 0 id mới, không có id trống (đúng: F báo không có khối mới; hai thẻ Chơi 05 không mang `id`). **`git diff -U0 | grep '^[-+]id:'`:** 2 dòng `-id:`, 0 dòng `+id:`: `relative` (`2dc663ea-0621-4e02-a74f-34d6498103e8`, 08, F báo) và `crustacean` (`85420cf0-b673-4325-9b93-f9412e4053eb`, 03; E báo "bỏ `crustacean` (extra, mọi chỗ)"). Không dòng nào ngoài danh sách.

**Cảnh báo theo mã, trước → sau (chủ đề: 38 `rubric_*` → 13; không tính khối giả):**
| mã | trước → sau |
| --- | --- |
| `rubric_axis_question` | 8 → 0 |
| `rubric_lead_sentence` | 20 → **11** |
| `rubric_sentence_length` | 7 → **1** |
| `rubric_term_ceiling` | 2 → **1** (bài 01) |
| `rubric_number_density` | 1 → 0 |
| `rubric_key_point_name` | 0 → 0 |
| tổng `rubric_*` | 38 → **13** |
| `read_paragraph_chars` | 3 → 0 |
| `alt_words_en` | 0 → **1** |
| `age_words_en`, `hint_too_long`, `hint_names_position`, `key_point_picture`, `md_ref_unknown`, `read_stop_words`, `play_message_long` | 0 → 0 |
| `md_needs_check` | 9 → 9 |
Toàn kho với bản chép đã vá khối giả (app 0.4.0): **0 lỗi · 791 cảnh báo** (823 ở HEAD + SK-149; gồm 2 cảnh báo của khối giả); miễn bằng `>`: lead_sentence 12, number_density 1.

**Dòng còn lại, người sửa:**
- **E (bài 01–04):**
  - `rubric_term_ceiling` **01:269** (K14 máy 5, trần 4: characteristics 01:27, classify 01:142, kingdoms 01:189, fungus 01:189, eagle 01:269).
  - `rubric_lead_sentence` **02:150** (read_p2, `Vertebrates` chưa in đậm, "Vertebrates are sorted into five groups: …"; đúng chỗ (a) E đã lo) · **03:151** (read_p2, "Many invertebrates have jointed legs …") · **03:182** (read_p3, "An exoskeleton protects the body, but it cannot grow.") · **03:191** (read_p4, "Other invertebrates have soft bodies …") · **03:200** (read_p5, "Scientists group invertebrates by body features, …"). Bốn câu 03 đều mở bằng `invertebrate`/`exoskeleton` (K1, K3); sửa thì giữ ghép ý chính 03 [1,3,5].
- **F (bài 05–08):**
  - `rubric_lead_sentence` **05:154** (read_p4, "Microorganisms show other signs of life, too.") · **06:144** (read_p1, in đậm `algae`) · **06:174** (read_p2, in đậm `decompose`) · **07:168** (read_p1, `classification key`, `identify`) · **07:175** (read_p2, `splits`, `observable`) · **08:211** (read_p4, in đậm `scientific name`).
  - `rubric_sentence_length` **05:162** (câu EN 13 từ "So yes, something tiny can be alive, and it can be useful too.", cần ≤ 12 hoặc dòng `>` lý do).
  - `alt_words_en` **07:582** (`q3.q3_germinate` 11 từ, tối đa 10: "A bean seed with a tiny root and a green shoot"; đổi alt thì báo designer khớp JSON ảnh).
  - Lỗi chặn **08:646** (đầu mục).
- `md_needs_check` 9 (chủ đề, `_topic.md` và các dòng `[CẦN KIỂM]`): giữ, chuyển `cho-duy.md` mục 9 ở cuối lô.
- Không còn `age_words_en`, `hint_*`, `key_point_picture`, `read_paragraph_chars` (so lô 5: sạch hơn).

**Ghép ý chính (`--key-points`) so `QuizWaveOneTests.swift` ~788–797: không dòng nào lệch.** Máy: 01 [2,4,5] · 02 [2,3,4] · 03 [1,3,5] · 04 [1,2,5] · 05 [1,3,5] · 06 [1,2,3] (bài không có dòng, mặc định 1-2-3, đúng) · 07 [1,2,4] · 08 [1,3,4]; 7 dòng test đều khớp, bảng không đổi. 0 hoà điểm. Sát ngưỡng (hơn ô kế **1 điểm**): **01 ý 1** (ô 2: 5, ô 5: 4) · **05 ý 2** (ô 3: 5, ô 5: 4). Hơn 2 điểm: 01 ý 3 là 8 so 4 (ổn); 03 ý 1 (3 so 0, ít từ chung nhưng không có đối thủ), ý 2 (3 so 1), ý 3 (8 so 3); 04 ý 3 (4 so 1); 02 ý 3 (4 so 1). Các ý khác ≥ 5 điểm cách xa.

**K14 máy (`terms`, trần 4), trước → sau:**
| Bài | trước → sau | Từ mới (sau) |
| --- | --- | --- |
| 01 | 6 → **5** (vượt) | characteristics, classify, kingdoms, fungus, `eagle` (nhãn thẻ, tên con vật) |
| 02 | 4 → 4 | vertebrate, warm-blooded, blowhole, `bottlenose dolphin` (nhãn thẻ, tên con vật) |
| 03 | 5 → **4** | invertebrate, exoskeleton, moults, arachnids |
| 04 | 3 → 3 | non-flowering, spores, frond |
| 05 | 3 → 2 | microorganisms, microscope |
| 06 | 1 → 2 | decompose, yeast |
| 07 | 3 → 3 | classification key, identify, observable |
| 08 | 3 → 3 | `saola` (nhãn thẻ, tên con vật), specimen, `cattle family` (nhãn thẻ, tên nhóm con vật) |
**Bài vượt trần: 1 (bài 01, 5).** → pm quyết: `eagle` là nhãn thẻ tên con vật (nếu pm coi tên sinh vật quen là từ đời thường thì 01 còn 4, đạt trần); `fungus` và `kingdoms` cùng dòng 189, `fungus` là tên giới trong câu giới thiệu giới (khái niệm thật, E nên cân nhắc bỏ in đậm hay bỏ một trong hai). `saola`, `cattle family` (08) và `bottlenose dolphin` (02) là nhãn con vật, không vượt trần, chỉ để pm biết. Không có từ đời thường nào cần ghi vào `non-concept-words-en.txt` ở chủ đề này.

**`terms` ba nhóm so `pre/`:** Explorer: không đổi (64 bài, 20 vượt). Scientist 67 bài: **12 → 11** vượt trần; chỉ bài trong lô đổi (01 6 → 5, 03 5 → 4, 05 3 → 2, 06 1 → 2). **Bài ngoài lô đổi K14: 0** ở Scientist. (Dòng `shooting star` chỉ đổi `discoverer/he-mat-troi/07` 4 → 3; Discoverer ghi ở SK-148.)

**Ký tự đoạn đọc (code point, bỏ `**` và `{key}`): không có đoạn nào > 245, không có đoạn > 260** (EN lẫn VI). Lớn nhất: EN 08 đoạn 4 = **245** (đúng ngưỡng, không vượt), EN 02 đoạn 2 = 244, EN 03 đoạn 4 = 243, EN 06 đoạn 2 = 243, EN 08 đoạn 5 = 241; VI lớn nhất 239 (06 đoạn 4), rồi 238 (01 đoạn 5, 02 đoạn 5). Theo bài (EN · VI, năm đoạn): 01 238/233/228/213/236 · 237/209/237/202/238; 02 220/244/233/234/239 · 224/196/199/207/238; 03 216/228/215/243/222 · 217/228/205/215/234; 04 240/222/232/217/217 · 232/196/227/194/200; 05 226/151/240/222/230 · 210/161/221/236/230; 06 216/243/192/236/222 · 212/231/221/239/228; 07 216/228/211/216/237 · 209/210/217/221/234; 08 223/227/221/245/241 · 231/225/224/233/215. (Bản trước: 18 đoạn EN > 245, 9 > 260.)

**Ước lượng clip mới** (chuỗi Spoken khác HEAD `import`, trừ 2 EN + 2 VI của khối giả; không TTS): **≈ 82 chuỗi EN mới, ≈ 79 chuỗi VI mới** (duy nhất trong chủ đề 937 EN / 934 VI; chưa có trong `content/.audio/index.json`, so chữ nguyên: ≈ 87 EN, ≈ 89 VI). Theo bài (EN mới/tổng · VI mới/tổng): 01 5/141 · 4/140; 02 4/118 · 4/116; 03 19/118 · 19/117; 04 10/119 · 9/117; 05 25/116 · 24/116; 06 8/120 · 8/120; 07 6/150 · 6/151; 08 5/125 · 5/125 (đã trừ khối giả); topic 0/2 · 0/2. Cận trên: sẽ tăng nếu E, F sửa chữ để vá các cảnh báo trên; VI còn phụ thuộc `tts-vi/variants.json`.

**Ảnh (`images check`, 03:04 theo đồng hồ máy, chạy trên bản chép vì markdown thật đang có lỗi chặn; cache `content/.images`; designer đang sửa `content/images/**` song song nên số này là của thời điểm đó):** lệch khung 0 · `image_small` 0 · `image_reused` 0 (8 file chọn ảnh). Chạy lại sau khi F vá 08:646 và designer xong.

**Việc còn:** F: 08:646 (chặn), 05:154, 05:162, 06:144, 06:174, 07:168, 07:175, 07:582, 08:211. E: 01:269 (K14 5), 02:150, 03:151, 03:182, 03:191, 03:200. pm: nhận hay không `eagle` (01). ios-dev: bảng ghép không đổi; test grep `q4_slug`/`mollusc`/`arrange_alga` như E, F đã ghi. Chưa nên TTS cho tới khi hết lỗi chặn.

### designer (09/12)
(designer 09/12) Không chạy `images fetch`, `build`, `tts`; không đụng chữ trẻ đọc trong `.md`. Mã vẽ: `design/illustrations/da-dang-su-song/bai5.mjs` (hàm `cowCard`, `sandCard`, `background`), `bai7.mjs` (hàm `bank`, `henStand`, `chickStand`); SVG ở `design/illustrations/da-dang-su-song/svg/`, JPEG ở `content/images/own/da-dang-su-song/`. Cả bốn hình mới là giấy cắt style E tự vẽ (`own`, `method: drawn`, không ảnh thật nên không cần giấy phép/credit): không stroke, không gradient, không chữ, số, mũi tên; `title` = `alt.en` trong bài. Không ảnh AI.

**Hình mới (4) + 1 hình vẽ lại**
| Khoá | File chọn ảnh | Hình (kiểu hình của kệ/câu) |
| --- | --- | --- |
| `arrange.arrange_cow` | `vi-sinh-vat.json` | Con bò nâu đứng nhìn nghiêng trên cỏ, cùng con bò ở q2 (thay `arrange_yeast`). Kệ Chơi bài 05 cả năm thẻ là giấy cắt vuông nền kem |
| `arrange.arrange_sand` | `vi-sinh-vat.json` | Một hạt cát vàng nâu to giữa thẻ, sáu hạt nhỏ hơn quanh, nền kem trên dải cát (thay `arrange_alga`) |
| `arrange.background_image` | `vi-sinh-vat.json` | **Vẽ lại theo F:** năm dải giấy; chỉ dải cuối (vi khuẩn) có vòng kính sáng, bốn dải trên là giấy đất, lá, cát (trước đây ba dải dưới có vòng). Khoá, kích thước 5:6 giữ |
| `q3.q3_germinate` | `khoa-phan-loai.json` | Hạt đậu nứt vỏ trong đất ẩm, rễ trắng đi xuống, mầm xanh cong nhô lên (thay `q3_pollinate`) |
| `q3.q3_reproduce` | `khoa-phan-loai.json` | Gà mái nâu đứng nhìn nghiêng với ba gà con vàng trên cỏ; không ổ, không trứng, không ấp (thay `q3_hibernate`). Mỗi câu một kiểu hình: bốn thẻ q3 đều giấy cắt vuông, đáp án đúng (`q3_identify`) cũng giấy cắt |

**Khoá gỡ (cả mục JSON, SVG, JPEG):** `vi-sinh-vat` `arrange.arrange_yeast`, `arrange.arrange_alga`; `khoa-phan-loai` `q3.q3_pollinate`, `q3.q3_hibernate`; `dong-vat-khong-xuong-song` `vocab.crustacean`; `tim-loai-moi` `vocab.relative`. **Đổi con trỏ (không gỡ):** `vi-sinh-vat` `vocab.cell` `same_as` `arrange_yeast` → `learn.read.read_p4` (đúng brief F, nay 3 chỗ); `dong-vat-khong-xuong-song` hình câu hỏi ẩn `q4` `same_as` `read_p4` → `read_p2` (đáp án `q4_centipede` đã có ảnh, giữ). Grep `same_as` và `lesson:` toàn `content/images` (script quét 4411 con trỏ, cả `lesson` chéo chủ đề, khớp theo hậu tố khoá như `findRef`) và brief `.md`: không con trỏ nào trỏ tới sáu khoá gỡ ngoài hai chỗ trong chính bài; 0 con trỏ chết.

**Kiểm:** `import` 16 bài ra thư mục tạm rồi so khoá hình của từng bài với khoá trong file chọn ảnh: Scientist #8 **0 khoá mồ côi, 0 khoá thiếu, 0 con trỏ chết, 0 file `own` mất**. Phải chạy trên bản chép có thêm một khối từ vựng giả `relative` ở bài 08 (xem Thảo luận dưới, `08:646` vẫn là lỗi chặn của F: schema đòi ≥ 4 từ, bài 08 còn 3); khoá giả đó chỉ báo "thiếu" trong bản chép, bản thật 0. `images check` Scientist #8 (trên bản chép, cache `content/.images`): lệch khung **0**, `image_small` **0**, `image_reused` **0**; ba hình mới + nền vẽ lại chưa qua `images fetch` nên `check` bỏ qua (dev fetch khi build; chúng là file trong repo, vuông 1024 như thẻ cùng kệ, nền 853×1024 như cũ).

**Chưa chắc**
- Hạt `q3_germinate` dùng mảnh `germBean` "shoot" của Scientist #7 (có rễ con hai bên), nhiều chi tiết hơn brief ("rễ trắng nhỏ"); nếu tester thấy rối cho một thẻ từ thì đổi sang chặng "root" (chỉ rễ, không mầm) hoặc rút rễ ngắn, sửa một dòng ở `bai7.mjs`.
- Gà mái: dáng thân tròn, chân hơi mảnh so với thân; đủ đọc là gà mái, chưa chỉnh thêm.
- Alt nền Chơi bài 05 trong `.md` vẫn "Five paper layers, the lower ones like bright lenses" (và brief dòng 193 còn "ba dải dưới là vòng tròn sáng"), không còn đúng với hình mới (chỉ dải cuối là vòng kính). **→ content-editor F:** đổi alt (EN, VI) và brief thành "chỉ dải cuối là vòng kính"; sau đó designer sửa `title` khoá `arrange.background_image` cho khớp (hiện giữ nguyên để khớp alt cũ).
- Tiêu đề (`title`) của chín hình tự vẽ ở các bài không thuộc lô này lệch chữ so với `alt.en` hiện tại (vd `xep-nhom-vi-sinh-vat` `read_p5`, `q4_yoghurt`; `khoa-phan-loai` `q3_identify`, `q4_backbone`, `q5`; `tim-loai-moi` `arrange_living`, `arrange_animals`). Có từ trước lô, không đụng để khỏi buộc fetch lại; nếu pm muốn đồng bộ thì báo.

### content-editor vòng 2 (09/12, nháp AI)
Sửa chữ trong `content/scientist/da-dang-su-song/`; không có Bash, mọi số là **đếm tay**, dev chạy lại `validate --key-points`, `terms`, đếm ký tự. Không đổi ô ghép, đáp án, `id:`. Ký tự = EN / VI, đã bỏ `**` (nếu không ghi lại: đoạn không đổi so với số dev pha A).

| Chỗ | Cũ → mới | Ký tự đoạn (EN / VI) |
| --- | --- | --- |
| 08:646 (chặn) | Thêm khối `### relative` (core, id cũ `2dc663ea-0621-4e02-a74f-34d6498103e8`, ví dụ "The lion is a close relative of the tiger."), `term_keys` thêm `relative`, ảnh dùng lại `read_p4`. Từ thường (không in đậm) nên K14 máy dự kiến vẫn 3, tệ nhất 4 | - |
| 08:211 (`read_p4`) | Câu đầu "Each species gets a two-part **scientific name** that shows its group." → "Each species gets a two-part name that shows its group."; `scientific name` in đậm chuyển xuống câu cuối "Scientists in every country use the same **scientific name**."; VI "một tên khoa học gồm…" → "một cái tên gồm…", câu cuối VI "mọi nước… cùng một tên khoa học" | 232 / 221 (trước 245 / 233) |
| 08 q5 (`q5_crustaceans`) | nhãn sai "Crustaceans, like crabs" → "Crabs and shrimps" · "Giáp xác, như cua" → "Cua và tôm" (bỏ `crustacean` khỏi chữ bé đọc; `version` giữ, cùng ý) | - |
| 05:154 (`read_p4`) | "Microorganisms show other signs of life, too." → "Tiny things show other signs of life, too."; VI "Vi sinh vật còn có…" → "Sinh vật tí hon còn có…" | ~219 / ~240 |
| 05:162 (`read_p5`) | "So yes, something tiny can be alive, and it can be useful too." (13 từ) → "So yes, something tiny can be alive. It can be useful too." (7 + 5 từ); VI tách hai câu | ~226 / 230 |
| 05 `arrange` | `version` 1 → **2** | - |
| 05 nền Chơi (~193) | brief: "bốn dải trên là giấy màu đất, lá, cát (kem, xanh lá nhạt, nâu đất nhạt, vàng cát), chỉ dải cuối có vòng tròn sáng"; alt EN "Five paper layers, only the last one a bright lens" (10 từ) · VI "Năm lớp giấy, chỉ lớp cuối là vòng kính sáng" | - |
| 06:144 (`read_p1`) | "Scientists sort microorganisms into groups: bacteria, tiny fungi and tiny **algae**. They compare features. …" → "Scientists sort microorganisms into groups: bacteria and tiny fungi. A third group is tiny **algae**. …" (bỏ "They compare features."; câu đầu giữ 7 từ chung ý chính một) ; VI cùng ý | 210 / 206 |
| 06:174 (`read_p2`) | câu đầu "…**decompose** dead things…" → "Bacteria and fungi break down dead things, returning nutrients to the soil."; `decompose` in đậm chuyển xuống "Then they **decompose** the leaf into humus." (bỏ "dark" để giữ ≤ 245); VI câu đầu "làm xác sinh vật mục ra", câu bốn "Rồi chúng phân huỷ chiếc lá thành mùn." | 244 / 240 (sát trần, tester đếm lại) |
| 07:168 (`read_p1`) | câu đầu `classification key`/`identify` → "You can use yes-or-no questions to name a living thing."; "A **classification key** does this." ở câu hai; `identify` ở câu cuối "Your answers help you **identify** it." (tách câu cuối để câu ≤ 12 từ); VI cùng ý | 230 / 239 |
| 07:175 (`read_p2`) | câu đầu "Each question divides a group in two, using clear features." (bỏ `splits`, `observable`); câu hai "**Observable** features, like legs or wings, can be seen or counted."; `splits` xuống câu cuối "Step by step, the group **splits** and gets smaller."; VI cùng ý | 239 / 234 |
| 07 q3 | `version` 1 → **2** (hai thẻ sai đổi) | - |
| 07:582 (`q3_germinate`) | alt EN "A bean seed with a tiny root and a green shoot" (11) → "A bean seed with a white root and green shoot" (10 từ) | - |
| 02:150 (`read_p2`) | câu đầu "Vertebrates are sorted into five groups: …" → "Five groups of animals have backbones: …" (12 từ; VI giữ) | ~242 / 224 |
| 03:151 (`read_p2`) | "Many invertebrates have jointed legs …" → "Many of them have jointed legs …" | ~222 / 228 (VI không đụng) |
| 03:182 (`read_p3`) | "An exoskeleton protects the body, but it cannot grow." → "An animal's hard case protects it, but the case cannot grow." (11 từ; giữ `animal`, `cannot`, `grow` chung ý hai); VI "Lớp vỏ cứng của con vật che chở nó, nhưng lớp vỏ không lớn lên được." | ~222 / ~217 |
| 03:191 (`read_p4`) | "Other invertebrates have soft bodies …" → "Other animals have soft bodies …" | ~237 / 215 |
| 03:200 (`read_p5`) | "Scientists group invertebrates by body features, …" → "Scientists group these animals by body features, …" (cùng độ dài; còn chung 7 từ với ý ba) | 222 / 234 |
| 01 dòng tự chấm | thêm dòng "K14 máy 5 / thật 4" và lý do nhận `eagle` | - |
| `_topic.md` | dòng Lộ trình bài 07: "`arachnid`, `crustacean` của bài 3…" → "`arachnid` của bài 3… (bỏ `crustacean`)". Đã soát `crustacean`/"giáp xác" trong chữ bé đọc bài 05–08: hết (chỉ còn ở ghi chú nguồn/brief ảnh, không bé đọc) | - |

Mọi đoạn đổi ≤ 245 theo đếm tay; chỗ sát nhất **06 đoạn hai EN 244**. Câu EN mới đều ≤ 12 từ. Dòng `> K1:` miễn: không dùng (0). Ghép ý chính: không đổi ô; **cần dev kiểm lại `--key-points`**: 02 ý 1 (lead mất `vertebrate`, `sort`; còn group, fish, amphibian, reptil, bird, mammal), 03 ý 2 (lead còn animal, cannot, grow = 3 từ; trước 3), 06 ý 1/2, 07 ý 1 (lead còn use, question, living, thing), ý 2 (question, group, using, feature), 08 ý 3 (species, get, part, name, show, group), 05 ý 2 (không đổi, lead p4 nay "Tiny things" chỉ chung tiny, thing với ý hai = 2, thấp hơn ô 3).

**→ designer:**
- `title` (alt) mới cần khớp: `khoa-phan-loai` `q3.q3_germinate` alt.en = "A bean seed with a white root and green shoot" (10 từ).
- Nền Chơi bài 05 (`arrange.background_image`): alt.en = "Five paper layers, only the last one a bright lens", alt.vi = "Năm lớp giấy, chỉ lớp cuối là vòng kính sáng"; brief đã sửa.
- Bài 08: khoá ảnh mới **`vocab.relative`** (khối `### relative`), đề xuất `same_as` `read_p4` (hổ và sư tử; alt "A tiger and a lion standing side by side"); bài 08 `q5.q5_crustaceans` đổi nhãn nhưng ảnh (con cua) giữ, alt giữ.
- Từ 08 `vocab.scientific_name` giữ.

### tester chấm rubric trước TTS (09/12)
Kết luận: **PHẢI SỬA TRƯỚC TTS** (11 lỗi nặng, mỗi lỗi sửa vài câu; không bài nào phải dựng lại; E: 5, F: 6). Chỉ đọc + `validate --key-points` + `terms`; không sửa `content/`, không TTS/build, không simulator. Không báo lại lỗi máy đã giao ở "Vòng 2". Số dòng là dòng lúc đọc (E, F sửa song song nên có thể lệch vài dòng).
Số máy (cây lúc chấm, sau khi F thêm khối từ vựng thứ 4 cho bài 08): `validate --min-app-version 0.4.0 --key-points` **0 lỗi · 11 cảnh báo** (9 `md_needs_check`, `rubric_term_ceiling` 01 = `eagle` đã nhận, `rubric_sentence_length` `03:200` 13 từ: vòng 2 còn); không `key_point_picture`; `terms` K14 máy 01..08 = **5·4·4·3·2·2·3·3**, chỉ 01 vượt (đã nhận). Ghép ý chính 8 bài ra 3 ô khác nhau; **sát ngưỡng (hơn ô kế 1 điểm): 01 ý 1 (5 so 4), 03 ý 2 (2 so 1), 05 ý 2 (5 so 4)**, các ý khác hơn ≥ 2.

**Lỗi nặng (phải sửa trước TTS)**
| # | Người | Mã | Chỗ | Trích | Hướng sửa |
| --- | --- | --- | --- | --- | --- |
| 1 | E | K8 | `03:29` ý 2 | "An exoskeleton cannot grow, so the animal moults to get bigger." | Hai thuật ngữ mới trong một ý, che cả hai thì mất nghĩa. Một thuật ngữ: "A hard outer case cannot grow, so the animal moults to get bigger." Giữ "cannot grow" để ý 2 vẫn ghép đoạn 3 (ghép đang sát: 2 so 1), chạy lại `--key-points` |
| 2 | E | K3 | `03:182` đoạn 3 · `03:151` đoạn 2 · `01:143` đoạn 1 | "It **moults**: it splits its old case and climbs out." · "**Arachnids**, like spiders and scorpions, have eight legs…" · "They **classify** them, which means they sort them into groups." | Tên đứng trước ý (ý tả sau tên, cùng câu). Đảo: "It splits its old case and climbs out. We call this **moulting**." · "Spiders and scorpions have eight legs and two body parts. They are **arachnids**." · "So scientists sort them into groups. We call this **classifying**." (`01:190` "A **fungus**, like a mushroom, often feeds…" cùng kiểu, nhẹ hơn) |
| 3 | E | K10 | `03:444`–`03:454` q4 | "Which of these animals has jointed legs and a hard exoskeleton?" đáp án "Centipede"; giải thích "A centipede has a hard outer case and many jointed legs." | Đoạn đọc không nhắc con rết; tính chất của đáp án đúng là kiến thức mới (loại trừ sên, sứa, sao biển chỉ suy được từ đoạn 4, còn "rết có vỏ cứng và chân có khớp" thì không). Đổi đáp án sang con đoạn 2 đã nói (bọ cạp, cua, kiến) hoặc thêm "Centipedes have many more" vào đoạn 2 (đoạn 2 EN còn chỗ? đếm lại). Hint `03:449` "hard case and bendy legs" lặp đề, đổi "Think of the animals in the first part of the lesson." `version` q4 đã 2, đổi đáp án thì không cần tăng thêm |
| 4 | E | K10 | `01:572`, `01:589` q4 | đáp án đúng "Sea sponge"; "Jellyfish and sea sponges eat tiny bits of food, so they are animals." | Đoạn 4 không nhắc bọt biển; bé không suy ra bọt biển là động vật. Thay bằng con đã có trong bài (ong, dơi: đoạn 3) |
| 5 | E | K10 | `04:357` q2 | "A cactus is a flowering plant." (đáp án Đúng) | Đoạn đọc chỉ nêu xoài, lúa, hoa hồng; xương rồng có hoa là kiến thức ngoài bài (hint dẫn thanh long, cũng mới). Đổi sang cây có trong đoạn hoặc đổi vế sang tình huống dùng quy tắc đoạn nói ("A plant that grows fruit with seeds inside is a flowering plant"). Hint `04:306` q1 "needle-shaped leaves" là chi tiết mới (nhẹ) |
| 6 | F | **Sai dữ kiện** | `05:231` thẻ `arrange_earthworm` | `feedback.en`: "An earthworm can be longer than your finger. Nothing here is bigger." (VI: "Không sinh vật nào ở đây to hơn.") | Thẻ bò (to nhất) đã vào bộ, câu này sai. Bé đặt giun lên đầu sẽ được nghe điều trái sự thật. Đổi: "An earthworm is far smaller than a cow, but bigger than a ladybird." |
| 7 | F | K3 (+K4 nhẹ) | `05:108` đoạn 1 · `05:116` đoạn 2 | "Most are just one **cell**. A cell is the smallest living part of every living thing." · "Hundreds of **bacteria** fit across one grain of sand." | `cell` ra tên trước, định nghĩa ở câu sau; `bacteria` bé chưa được nghe là gì (đoạn đọc không nói "một loại vi sinh vật"). Đổi: "Each is made of a tiny living part, a **cell**. Most have just one." · "Take **bacteria**, one kind of microorganism. Hundreds fit across one grain of sand." (≤ 245 ký tự, đếm lại; ghép ý 1 và 2 không dựa chữ này) |
| 8 | F | K8 | `07:30` ý 1 | "A classification key uses yes-or-no questions to identify a living thing." | Hai thuật ngữ mới (classification key, identify) trong một ý. Một thuật ngữ, tả trước: "A classification key asks yes-or-no questions to name a living thing." Ý 1 ghép đoạn 1 (4 so 3): đoạn 1 lead đã có "yes-or-no questions", `--key-points` lại |
| 9 | F | K5 | `08:149` trục · `08:219` đoạn 5 | Trục "How do scientists find, check and name a new species?"; đoạn 5 "…So scientists sort millions of species, group by group." | Đoạn cuối trả lời Câu hỏi lớn chủ đề nhưng không trả lời trục bài (tìm, kiểm tra, đặt tên). Hoặc đổi trục thành "…find a new species and put it in its group?", hoặc thêm câu đỡ cuối đoạn 5: "So scientists find it, check it, and name it to fit its group." (đoạn 5 EN 241, đếm lại) |
| 10 | F (pm nhận được) | K10 | `08:530` q5 | "…a new tiny animal. It has eight legs and no wings. Which group should they compare it with first?" đáp án "Arachnids, like spiders" | Cả câu dựa vào bài 03 (chân của lớp hình nhện, côn trùng), đoạn đọc bài 08 không nhắc. Nếu pm coi bài 08 là capstone ôn bài 03 thì ghi dòng `> ôn bài 03` và để vào Khởi động; không thì thêm vào đoạn 3 một câu ví dụ "A new animal with eight legs is compared first with spiders" hay đổi câu sang chuỗi đoạn đã nói. Chưa kiểm HEAD có câu này không (hình như không đổi ở lô này) |
| 11 | F | Luật vi sinh vật | `06:198` (VI `:199`) đoạn 5 | "Only a few kinds of microorganisms cause illness. They multiply inside a plant or animal and harm it." | "Gây bệnh" nói **hai câu** (luật: tối đa một câu). Gộp một câu, bỏ chữ "illness": "Only a few kinds live inside a plant or animal and harm it." / "Chỉ có ít loài sống bên trong cây hay con vật và làm hại sinh vật đó." Vẫn đứng liền "Most … harmless, and many … helpful" |

Điều kiện pm: **02 ý 1** `02:27` "Vertebrates are sorted into five groups: fish, amphibians, reptiles, birds and mammals." có 3 chữ ngoài đời thường (vertebrates, amphibians, reptiles); tên năm nhóm là khái niệm Oak bắt buộc (ticket "Bài dễ vượt trần"). Nếu pm nhận tên nhóm là lệ ngoại thì K8 02 đạt; nếu không: "Animals with a backbone fall into five groups: fish, amphibians, reptiles, birds and mammals." (còn 2 chữ nhóm). Máy `terms` 02 = 4 vì `amphibians`, `reptiles` không in đậm; theo mục "Luật soạn" dòng 29 hai chữ này là từ mới ở Scientist, **tay K14 02 = 5–6**: pm ghi nhận ở mức bài.

**Bài 03 `dong-vat-khong-xuong-song` (E): K1–K16** (trượt 3 nặng: K3, K8, K10; 7 nhẹ)
| Mã | Kết | Ghi |
| --- | --- | --- |
| K1 | đạt | Câu đầu 5 đoạn: "Most kinds of animals have no backbone." / "Many of them have jointed legs and a hard outer case." / "An animal's hard case protects it, but the case cannot grow." / "Other animals have soft bodies…" / "Scientists group these animals by…". Không thuật ngữ mới, không định nghĩa (E đã bỏ `exoskeleton` khỏi câu đầu đoạn 3) |
| K2 | nhẹ | `03:151` đoạn 2 hai ý: bộ xương ngoài là gì, và số chân ba nhóm. Tách: để số chân của cua sang đoạn 5 |
| K3 | **trượt** | Lỗi nặng 2 |
| K4 | đạt | "Over nine in every ten" có mốc; cua chật vỏ, bơm phồng, vỏ cứng lại là hình bé thấy được. Góp ý (không trượt): "bộ xương ngoài không giãn" chưa có so sánh áo chật; thêm "like a tight shirt" cần dòng `> [CẦN KIỂM]` |
| K5 | đạt | Trục `03:125`; "So how can the animal grow?" đoạn 3; đoạn 5 trả lời; nối "But", "So", "Other", "So" |
| K6 | nhẹ | `03:182` "The animal swells up, and then the new case hardens." và `03:191` "Snails have soft bodies and shells, but octopuses have no shell." mỗi câu hai mệnh đề; `03:182` "It moults: it splits … and climbs out" hai vị ngữ. Tách |
| K7 | đạt | VI đọc lên tự nhiên; "lột xác", "bộ xương ngoài", "lớp hình nhện" sau khi ý đã nói |
| K8 | **trượt** | Lỗi nặng 1 (ý 1 và 3 đạt) |
| K9 | đạt (mong manh) | Ý 11·11·12 từ. Ghép 3 ô khác nhau nhưng ý 2 chỉ hơn 1 điểm (2 so 1). Sửa lỗi 1 xong chạy lại |
| K10 | **trượt** | Lỗi nặng 3. Nhẹ: `03:317`, `03:323` q1 hint "Compare how many kinds of insects there are with kinds of mammals." và feedback "Insects alone have far more kinds than all the vertebrates together." đưa so sánh mới không có trong đoạn 1; `03:369` q2 feedback "Shrimps have ten legs or more" (số mới); q3, q5, q6 đạt |
| K11 | nhẹ | `03:527` q5 "It has lost its legs" lựa chọn lấp chỗ (feedback tự nói "climbs out with all its legs"); q2 đạt (một câu "định nghĩa → tên"), q4 đổi thì kiểm lại |
| K12 | nhẹ | `03:449` q4 hint lặp đề; `03:317` q1 hint đưa so sánh mới; q2, q3, q5, q6 hint tốt (đếm chân, vỏ mới ngay sau khi chui ra) |
| K13 | nhẹ | `03:319` q1 `explanation_correct` chép ý chính 1; `03:451` q4 lặp đề; `03:577` q6 chép câu đoạn 5, không vì/nên. q2, q5 có "so"/"like" |
| K14 | đạt | Máy 4 (invertebrate, exoskeleton, moults, arachnids); tên vật (centipede, harvestman, scorpion, woodlouse, mussels) không in đậm, không core |
| K15 | nhẹ | `03:151` 4 sự kiện (chân khớp, côn trùng 6, nhện 8, cua 10; câu "That case is an exoskeleton" là câu đỡ), `03:182` 4, `03:191` 4 (giun, ốc và bạch tuộc, sứa, sao biển; câu đầu là sự kiện): hạ còn 3 hoặc ghi lý do |
| K16 | nhẹ | `03:151` sáu, ba, tám, hai, mười: 5 số trong một đoạn; `03:200` tám, hai, mười bốn. Số chân là nội dung bài và q3, nên nhận bằng dòng `> K16:` ghi lý do, hoặc bớt ở đoạn 2 |
Khoa học (nhẹ): `03:545` q5_old feedback "the crab does not use it again" không đúng cho một số loài cua (ăn lại vỏ cũ, E tự ghi `[CẦN KIỂM]`); dùng chữ thay thế E đã soạn: "The old shell is empty. Guarding it would not keep the crab safe."

**Bài 05 `vi-sinh-vat` (F, dựng lại): K1–K16** (trượt 1 nặng K3 + 1 lỗi sai dữ kiện; 8 nhẹ)
| Mã | Kết | Ghi |
| --- | --- | --- |
| K1 | đạt | Câu đầu: "Some living things are too small to see with our eyes alone." / "How small are they?" / "Every living thing feeds, grows and makes more of itself." / "Microorganisms show other signs of life, too." / "Tiny living things live almost everywhere, even in a cow's stomach." Máy 0 `rubric_lead_sentence` |
| K2 | nhẹ | `05:108` đoạn 1: vi sinh vật ở khắp nơi và "tế bào là gì" là hai câu hỏi. Dời định nghĩa tế bào sang đoạn 3 (nơi nói "tế bào xanh") |
| K3 | **trượt** | Lỗi nặng 7 |
| K4 | đạt | Ý "rất nhỏ": hạt cát (đúng bậc độ lớn, `[CẦN KIỂM]` đã ghi, hạt cát trung tính). Nhẹ: `cell` ("phần sống nhỏ nhất", `05:108`) không so sánh và không dòng `> không có so sánh an toàn`; thêm dòng đó (không dạy cấu trúc tế bào, đúng luật) |
| K5 | đạt | Trục `05:92`; "Can something so tiny be alive?" cuối đoạn 2; đoạn 5 trả lời ("So yes, something tiny can be alive"); nối "So", "Soon", "too" |
| K6 | nhẹ | `05:162` "Some live in hot springs; others live in polar ice." (dấu `;` = hai câu). Còn lại ≤ 12 từ (câu 13 từ `:162` đã giao vòng 2) |
| K7 | đạt | VI tự nhiên; "tí hon", "vi sinh vật", "hạt cát" |
| K8 | đạt | Ba ý không thuật ngữ, che đi không mất ý; 12·11·11 từ |
| K9 | đạt (mong manh) | Ghép [1,3,5]; ý 2 hơn ô 5 một điểm (5 so 4): đừng thêm từ chung "living, thing, grow" vào lead đoạn 5 |
| K10 | đạt, nhẹ | Mọi câu đều trỏ đoạn đọc: q1←1, q2←5, q3←1–2, q4←3–4, q5←3, q6←3–4; Chơi: thứ tự bò, giun, bọ rùa là kích cỡ bé thấy hằng ngày, "hạt cát to hơn vi khuẩn" là đoạn 2. Nhẹ: `05:301` q2 `explanation_correct` "Billions of microorganisms…" (số mới); `05:358` q3 hint "the commonest one-celled living things" (chữ và ý không có trong đoạn); q4 áp đoạn 3 (tảo tách đôi) vào vi khuẩn: chấp nhận vì đoạn 3 mở bằng "Every living thing feeds, grows and makes more of itself" |
| K11 | nhẹ | q3 lựa chọn đạt (hạt, côn trùng, tinh thể là ý bé có thể nghĩ); `05:325` q2 "Sunlight shining on its back" lấp chỗ; Chơi: xem mục "Chơi" dưới đây |
| K12 | nhẹ | `05:358` q3 hint dùng định nghĩa ("new word for…"); `05:476` q5 hint "a sign of life that dye could never show" gần chỉ thẳng lựa chọn duy nhất là dấu hiệu sự sống, đổi "Think about what a living thing does that paint never does."; q4, q6 hint tốt |
| K13 | nhẹ | `05:284` q1 `explanation_wrong` chép ý chính 1; `05:301` q2 chép câu đoạn 5 + số mới. q5, q6, q1 correct có lý do ("yet", "could never", "so") |
| K14 | đạt | Máy 2 (microorganisms, microscope); tay 4 (cell, bacteria "đã gặp" theo máy); nhãn thẻ bò, giun đất, bọ rùa, hạt cát: tên vật quen, `Cow` bị máy bỏ qua |
| K15 | nhẹ | `05:108` đoạn 1: 4 sự kiện (nhỏ, khắp nơi, một tỉ, một tế bào) + câu đặt tên; hạ còn 3 khi dời định nghĩa tế bào (K2) |
| K16 | nhẹ | `05:108` "a billion" không mốc bé hình dung (thìa đất có sẵn mốc "spoonful", nhưng "một tỉ" thì chưa): "more than all the people on Earth" cần `[CẦN KIỂM]`, hoặc "millions" bỏ số. `05:146` đoạn 3 "Two become four, then eight" ba số nhỏ minh hoạ: chấp nhận |

**Chơi bài 05 (câu hỏi 4)**
- `05:192` prompt.vi "Đặt **sinh vật** to nhất ở trên cùng, nhỏ nhất ở dưới cùng." sai nghĩa: hạt cát không phải sinh vật. Bản EN ("Put the biggest at the top, the smallest at the bottom") đúng. Sửa VI: "Đặt vật to nhất ở trên cùng, nhỏ nhất ở dưới cùng."
- `05:196`–`197` `messages.start` hỏi "Which of these can you see with your eyes alone?" / "Sinh vật nào em nhìn thấy được bằng mắt thường?" là một câu hỏi khác nhiệm vụ (không nói xếp theo cỡ), VI lại nói "sinh vật". Bé đặt thẻ hạt cát có thể thắc mắc "cát có phải sinh vật không". Sửa: "Which is the biggest? Which is the smallest? Sort them by size." / "Cái nào to nhất, cái nào nhỏ nhất? Em xếp theo cỡ."
- Phần còn lại đủ rõ: `messages.done` ghi "from biggest to smallest"; feedback thẻ cát "You can just see a grain of sand, but bacteria are far smaller." giải thích mốc; q4_tiny "A grain of sand is tiny too, and sand is not alive" cũng dạy bé phân biệt. K10: chỉ có hạt cát so vi khuẩn là điều đoạn đọc nói (đoạn 2); to nhỏ của bò, giun, bọ rùa là đời thường. Sau sửa hai dòng trên, **đạt**.
- Ghi chú soạn lỗi thời (nhẹ, F): `05:181`–`183`, `05:193` ("ba dải dưới là vòng tròn sáng"; vòng 2 đã giao), `05:260` ("Yeast cell", "Tế bào nấm men"), `05:657`–`661` (`microbeDisc` còn tế bào nấm men, tảo; "ba thẻ vi sinh vật").

**Soát K5, K8, K10, K13 cả 8 bài**
| Bài | K5 | K8 | K10 | K13 (nhẹ, các chỗ) |
| --- | --- | --- | --- | --- |
| 01 | đạt | đạt | **trượt** `01:572`/`589` q4 bọt biển (lỗi 4); nhẹ `01:457` q2 hint đưa luôn tiêu chí "stays the same", `01:573` q5 feedback nền platypus | `01:439`, `01:441` q1 chép ý chính; q3 `explanation_correct` không vì |
| 02 | đạt | đạt có điều kiện pm (ý 1) | đạt; nhẹ `02:459` q4 giải thích "take in air" (mới) | `02:362` q2, `02:580` q6 lặp đề, không vì |
| 03 | đạt | **trượt** (lỗi 1) | **trượt** (lỗi 3) | `03:319`, `03:451`, `03:577` |
| 04 | đạt | đạt | **trượt** `04:357` q2 xương rồng (lỗi 5) | `04:308` q1, `04:389` q3 chép đoạn |
| 05 | đạt | đạt | đạt, nhẹ (xem bảng) | `05:284`, `05:301` |
| 06 | đạt (đoạn 5 trả lời "Life on Earth needs them to recycle dead things and make oxygen") | đạt | đạt; nhẹ `06:419` q3: đáp án cần "mould is a fungus", đoạn 2 chỉ nói "mould threads"; thêm "Mould is a fungus" vào đoạn 2 hoặc Từ vựng `mould` | `06:313` q1 (chép "Yeast is a fungus with just one cell."), `06:372` q2 (chép đoạn 2), `06:580` q6 (chép đoạn 5), q4 liệt kê lại lựa chọn |
| 07 | đạt | **trượt** (lỗi 8) | đạt (q2 xếp bước từ đoạn 5, q5 cánh ong, bướm); nhẹ q4 dựa bài 02 (da khô có vảy), chấp nhận | `07:498` q2, `07:554` q3, `07:744` q6 chép đoạn |
| 08 | **trượt** (lỗi 9) | đạt | **trượt** (lỗi 10); nhẹ `08:609` q6 feedback "found about thirty years ago" (số mới), `08:448` q3: đoạn 3 viết "compare" trước "specimen" mà đáp án xếp specimen trước compare | `08:351` q1, `08:426` q3, `08:537` q5, `08:605` q6 chép câu đoạn |
K13 tổng: 01·3, 02·2, 03·3, 04·2, 05·2, 06·4, 07·3, 08·4 = 23 chỗ nhẹ (không có "vì/nên" hay so sánh, hoặc chép câu đoạn). Sửa một lượt: mỗi `explanation_correct` thêm một lý do ("so", "because") thay chép nguyên câu đoạn; không chặn TTS nếu pm muốn nhận, nhưng sửa trước TTS rẻ hơn (clip VI mỗi chỗ).
K11 (nhẹ, ngoài K11 đã ghi ở từng bài): `07:601` q4 `instruction` "Pick all the right answers." nhưng chỉ **một** đáp án đúng (`q4_scales`) và `07:610` giải thích "Only one question works": đúng mẫu lỗi lô 5; đổi `instruction` thành "Pick the question that works." (F). `06` w2 lựa chọn "Lots of tiny bones", "Many little leaves" vô lý; `06:q5_oxygen` "All the oxygen in the air is gone at once" lấp chỗ.

**Luật vi sinh vật (bài 05, 06, ba khối misconception, grep cả chủ đề): ĐẠT trừ lỗi 11 và một ảnh**
- **Mức Oak:** đạt. Không virus, không kháng sinh, không lây nhiễm, không cấu trúc tế bào chi tiết (tế bào chỉ là "phần sống nhỏ nhất", không nhân, màng, roi bằng chữ kỹ thuật; "flagellum" chỉ trong ghi chú). Đủ ý Oak lesson 4 (ăn, lớn, sinh sản; rất nhỏ) và lesson 5 (vi khuẩn, nấm men, nấm mốc, tảo; có ích, có hại). Nhẹ: `06:339` q1_bacterium feedback "the smallest and simplest cells" (so sánh cấu trúc nhẹ, bé không cần): bỏ "and simplest".
- **Từ doạ (grep `dangerous|deadly|kill|dirty|germ|nguy hiểm|chết người|giết|bẩn|ốm|bệnh|illness|disease|virus|sick|wash|rửa|thuốc|harm|hại` trên chữ bé đọc, 8 bài + `_topic.md`):** 0 chữ doạ. "Germ"/"mầm bệnh" chỉ ở ghi chú `[CẦN KIỂM]` và ghi chú dev (`06:149`, `06:203`, `06:721`, `06:722`, `_topic.md:97`), không phải chuỗi bé đọc; dev nhớ **không đưa dòng 721 "nghe thử mầm bệnh" vào TTS** và F xoá dòng ghi chú lỗi thời. "bệnh/illness" chỉ ở `06:198`–`199` (lỗi 11). "harm/hại": `06:198` đoạn 5, q6 (`06:567`–`585`), `_topic.md:93`–`96` (lời Na và `correction`, đúng chỗ cho phép), đều liền "most are harmless, and many are helpful".
- **Gây bệnh ≤ 1 câu cạnh "phần lớn vô hại/có ích":** trượt (hai câu), lỗi 11.
- **Vệ sinh, thuốc, thức ăn hỏng, bảo quản:** chữ bé đọc 0 chỗ (bài 01 có `safety` "Wash your hands afterwards" của thí nghiệm lá, hợp mục An toàn `_topic.md:227`, không là bài vệ sinh). **Một ảnh (nhẹ, trước khi `images fetch`):** `06:421` brief q3 "Cận cảnh một quả cam phủ mốc trắng xanh" (alt "An orange covered in blue-green mould") là hình trái cây mốc, đúng hình thức ăn hỏng; đổi sang mốc trên lá rụng hoặc khúc gỗ (đoạn 2 đã nói lá, gỗ) và đổi chữ câu q3 `06:419`/`_topic.md` `fungi_are_plants` "fallen orange" thành "fallen leaf"; Từ vựng `mould` `06:653` "old leaves and fruit" bỏ "fruit".
- **So sánh "rất nhỏ":** hạt cát (đoạn 2, thẻ Chơi), "a spoonful of soil" (đoạn 1); không bụi bẩn (`05:q5_float` nhắc "dust and pollen float" chỉ để nói nổi không là sống). Vi sinh vật trong cơ thể: chỉ dạ dày bò, ý có ích, một câu (`05:162`). Kính hiển vi: một câu đoạn 2 + một từ vựng, không dạy cách dùng (G2).
- **Ba khối misconception** (`_topic.md:~75`–`96`): `microbes_not_alive`, `fungi_are_plants`, `all_microbes_harmful` đúng khoa học, không từ doạ, `correction` ngắn (≤ 2 câu), "Only a few kinds cause harm. Most are harmless, and many are helpful" đúng khuôn.

**Hình giấy cắt mới (đã mở JPEG, 5 file ở `content/images/own/da-dang-su-song/`)**
| Hình | Style E | Đúng nghĩa thẻ | Ghi |
| --- | --- | --- | --- |
| `vi-sinh-vat.arrange.arrange_cow.jpg` | đạt (không viền, không chữ, không mũi tên; bóng mờ như các thẻ cũ) | đạt, bò nâu nhìn nghiêng trên cỏ | nhẹ (designer): cổ bò là một hình chữ nhật dính vào thân, chỉ thấy một sừng; kiểm cùng con bò q2 |
| `…arrange_sand.jpg` | đạt | **đạt có điều kiện**: một khối nâu vàng bóng bầu dục + sáu hạt nhỏ, dễ đọc là hạt đậu, viên sỏi hay quả trứng nếu không có nhãn "Hạt cát" | nhẹ (designer): mép gồ ghề, thêm vài chấm sẫm li ti, bớt ánh bóng; nhãn thẻ đã đủ cứu nghĩa |
| `…arrange.background_image.jpg` | đạt | đạt: năm dải, chỉ dải cuối có vòng kính sáng, khớp alt mới | không |
| `khoa-phan-loai.q3.q3_germinate.jpg` | đạt | đạt: hạt nứt vỏ trong đất, rễ trắng đi xuống, mầm xanh cong nhô lên | không (alt 10 từ khớp) |
| `…q3.q3_reproduce.jpg` | đạt | đạt: gà mái và ba gà con trên cỏ, không ổ, không trứng | nhẹ: chân gà mái mảnh, đọc được |
Không hình nào chứa chữ, số, mũi tên, nét viền, mẫu bệnh phẩm, vết thương. Cả ba thẻ q3/Chơi cùng kiểu giấy cắt vuông với thẻ cùng kệ.

**G2, G5 bài 08 và An toàn bài 01 (đạt)**
- 08 G2: không nhà khoa học nào làm trung tâm; khoá phân loại và tên khoa học là cách suy luận. G5: `08:173` "the saola in the forests of Vietnam and Laos … the giant muntjac … In Papua New Guinea, a frog smaller than a fingernail" đứng cạnh loài nơi khác (đoạn 1 còn bọ cánh cứng, nấm, vi sinh vật; hổ, sư tử ở đoạn 4); không bản đồ (`08:714` brief ghi rõ, hình `newFinds` là ba ô nền rừng). Góp ý (không trượt): Chơi và q6, q1 dùng sao la làm ví dụ duy nhất (`08:246`, `:609`, `:349`); nếu thêm một loài nơi khác vào hint q1 thì cân hơn.
- 01 An toàn: thí nghiệm lá chỉ nhặt lá rụng, không cho vào miệng, rửa tay sau; không bẻ cành, hái lá; không bắt con vật. Khớp `_topic.md:227`.

**Việc còn (đủ để cho phép TTS)**
- E: lỗi 1, 2, 3, 4, 5; K13/K12/K15/K16/K6 nhẹ ở 01–04 nếu muốn gom một lượt (liệt kê trên). Ghi lại ghép ý 03 ý 2 sau lỗi 1.
- F: lỗi 6, 7, 8, 9, 10, 11; Chơi 05 hai dòng; ảnh cam mốc 06; K11 `07:601`; K13 nhẹ 05–08.
- pm: lỗi 10 (ôn bài 03 có chấp nhận không), 02 ý 1 (tên nhóm), nhận `eagle` bài 01 (đã nhận).
- dev: sau khi E, F sửa chạy lại `validate --key-points`, `terms`, đếm ký tự đoạn (đoạn 05:108, 05:116, 03:151/182/200, 08:219 sát 245); ghép ý chính 01 ý 1, 03 ý 2, 05 ý 2 phải còn hơn ô kế ≥ 1.
- tester: chấm lại các chỗ nặng (1–11) sau khi sửa rồi cho phép TTS; chưa kiểm: iOS/simulator, `images check`, clip TTS.

### designer vòng 2 (09/12)
Không `images fetch`, `build`, `tts`; không sửa `.md`. Mã: `design/illustrations/da-dang-su-song/bai5.mjs` (`cowCard`, `sandCard`), `design/illustrations/vong-doi-va-sinh-san/kit14.mjs` (`cow` thêm hai tuỳ chọn mặc định tắt `twoHorns`, `softNeck`; các chỗ khác gọi `cow` không đổi), `kit58.mjs` (xuất thêm `poly`). JPEG/SVG chạy lại bằng `node design/illustrations/da-dang-su-song/bai5.mjs --repo arrange_`.
- **`title`:** `khoa-phan-loai` `q3.q3_germinate` = "A bean seed with a white root and green shoot"; `vi-sinh-vat` `arrange.background_image` = "Five paper layers, only the last one a bright lens" (chép đúng alt trong bài 07:582, 05:194).
- **`tim-loai-moi`:** `vocab.relative` `same_as` `learn.read.read_p4` (cùng bài, hổ và sư tử).
- **`arrange_sand`:** vẽ lại: một hạt cát to trong, sáng, có cạnh phẳng (mặt sáng, mặt nghiêng, vệt sáng), chín hạt nhỏ cùng kiểu, nền cát hai dải và chấm li ti; không còn khối bầu dục nâu giống hạt đậu/sỏi. Vẫn vuông 1024, giấy cắt, không nét, không chữ.
- **`arrange_cow`:** cổ là hình giấy thon dần từ vai về đầu, có yếm (không còn dải chữ nhật), đủ hai sừng (sừng xa hơi thấp, tối hơn). Cùng con bò kiểu q2.
- **Ảnh q3 bài 06 (`xep-nhom-vi-sinh-vat` `q3`): GIỮ.** Mở ảnh gốc (Commons "Penicillium digitatum 75779358", megachile, CC0 1.0): cận cảnh một quả cam phủ mốc xanh trắng lấp đầy khung, không thấy bếp, đĩa, bàn, hộp, tay, chữ. Không phải cảnh thức ăn trong bếp, đúng brief "khung chỉ có quả cam", nên không đổi chủ thể; chữ câu q3 ("quả cam rụng") và alt không phải sửa.
- **Vòng 3 (đã thấy trong `.md`, chưa có mục ticket):** bài 01 q4 `q4_sponge` → `q4_bat`: gỡ mục `q4.q4_sponge` ở `vi-sao-xep-nhom.json` (ảnh bọt biển CC0, không còn chỗ dùng), thêm `q4.q4_bat` `same_as` `learn.read.read_p3` (con dơi bay đã có). Không con trỏ nào khác trỏ `q4_sponge` (grep `content/images/scientist/da-dang-su-song`). Nếu content-editor vòng 3 ghi thêm `→ designer`, cần đọc lại.
- **Kiểm** (`node src/cli.ts import ../../content/scientist/da-dang-su-song --out <tạm>`, rồi so khoá hình của 8 bài với 8 file chọn ảnh bằng `imageRefs` của `src/images/slots.ts`): **0 khoá mồ côi, 0 khoá thiếu, 0 `same_as` chết, 0 file `own` mất**; import xong (chỉ cảnh báo, không lỗi). `node src/cli.ts images check <tạm>/json/scientist/da-dang-su-song`: lệch khung **0** · `image_small` **0** · `image_reused` **0** (9 file chọn ảnh; hình vẽ lại chưa vào cache nên `check` chưa đo, vuông 1024 như thẻ cùng kệ; dev `images fetch` khi build).

### content-editor vòng 3 (09/12, nháp AI)
Sửa chữ trong `content/scientist/da-dang-su-song/` (01–08 và `_topic.md`); không có Bash, mọi số là **đếm tay**, dev chạy lại `validate --key-points`, `terms`, đếm ký tự. Không đổi `id:`. Câu EN mới ≤ 12 từ (đoạn), giải thích, gợi ý ≤ 15 từ. Đọc lại ticket trước khi ghi (đã thấy mục designer vòng 2, `q4_sponge` → `q4_bat`: khớp).

**Lỗi nặng**
| # | Lỗi tester | Đã sửa thế nào | Chỗ mới |
| --- | --- | --- | --- |
| 1 | K8 `03:29` ý 2 | "A hard case cannot grow, so the animal moults to get bigger." (bỏ `exoskeleton`, chỉ còn `moults`); VI "Lớp vỏ cứng không lớn lên được…". Ghép: câu đầu đoạn ba chung animal, hard, case, cannot, grow = 5; đoạn hai chỉ hard, case = 2 (hơn 3, trước chỉ hơn 1) | `03:29`, `03:32` |
| 2 | K3 `03:182`, `03:151`, `01:143` | 03 đoạn ba: "It splits its old case and climbs out. We call this **moulting**{moult}." (+ tách "swells up. Then the case hardens"); 03 đoạn hai: "Spiders and scorpions have eight legs and two body parts. They are **arachnids**."; 01 đoạn một: "They sort them into groups. We call this **classifying**{classify}."; (thêm 01 đoạn bốn "A mushroom often feeds… It is a **fungus**." cho `01:190`) | `03:182`, `03:151`, `01:143`, `01:190` |
| 3 | K10 `03` q4 rết | Đáp án đổi sang **cua** (đoạn hai nói cua có chân khớp và vỏ cứng; đoạn bốn nói ốc, giun, sứa, sao biển mềm); ảnh lựa chọn dùng lại `read_p2`; hình câu hỏi ẩn `read_p2` → `read_p3`; hint "Think of the animals in the first part of the lesson."; giải thích có "but the others are soft". `version` giữ 2 (một lần tăng so HEAD) | `03:439–480` |
| 4 | K10 `01` q4 bọt biển | Đáp án đúng "Sea sponge" → "Bat" (con dơi, đoạn ba); ảnh dùng lại `read_p3`; giải thích "A bat and a jellyfish both eat food, so they are animals."; **`version` 1 → 2** | `01:558–594` |
| 5 | K10 `04:357` q2 xương rồng | "A cactus makes seeds inside a fruit, so it is a flowering plant." (tiền đề trong câu, luật ở đoạn một); hint, giải thích, feedback bỏ quả thanh long; ảnh giữ; **`version` 1 → 2** (đổi lời hỏi, đáp án vẫn Đúng) | `04:353–375` |
| 6 | Sai dữ kiện `05:231` | "An earthworm is far smaller than a cow, but bigger than a ladybird." · "Giun đất nhỏ hơn con bò nhiều, nhưng to hơn bọ rùa." | `05:231–232` |
| 7 | K3 `05:108`, `05:116` | Đoạn một: "Each is made of a tiny living part, a **cell**. Most have just one."; đoạn hai: "Take **bacteria**, one kind of microorganism. Hundreds fit across one grain of sand."; thêm dòng `> K3… K4:` (không có so sánh an toàn cho `cell`, luật vi sinh vật) | `05:108–110`, `05:116` |
| 8 | K8 `07:30` ý 1 | "A classification key asks yes-or-no questions to name a living thing." (một thuật ngữ); ghép ý một ↔ đoạn một: yes, question, name, living, thing = 5; đoạn bốn chỉ key, ask = 2 | `07:30–31` |
| 9 | K5 bài 08 | Trục: "Have scientists found every kind of living thing yet?" · "Các nhà khoa học đã tìm ra mọi loài sinh vật chưa?"; đoạn năm viết lại: hổ → họ mèo → thú → có xương sống, "Animals, plants, fungi and microorganisms are living things.", "Many species are still unknown.", "Scientists keep finding them and sorting them, group by group." (bỏ "Groups fit inside bigger groups" để đủ chỗ); `_topic.md` Lộ trình 08 ghi trục mới | `08:149`, `08:220`, `_topic.md:194` |
| 10 | K10 `08:530` q5 | Thêm dòng `> dựa trên bài 03 đoạn hai và đoạn năm (capstone ôn; pm nhận 09/12)`; đáp án không đổi | `08:543` |
| 11 | Luật vi sinh vật `06:198–199` | Đoạn năm còn **một** câu về loài làm hại: "Most microorganisms are harmless, and many are helpful. Only a few kinds live inside a plant or animal and harm it. Life on Earth needs microorganisms to recycle dead things and make oxygen." (bỏ "illness"/"gây bệnh"); câu cuối vẫn trả lời trục; bỏ "mầm bệnh", "germs", "illness" khỏi ghi chú dev (dòng giọng đọc, từ ngoài danh sách) và `_topic.md` [CẦN KIỂM] `all_microbes_harmful` | `06:198–199`, `06:204`, `06:721–724` |

**Lỗi nhẹ (chữ)**
- **K13 23 chỗ** (mỗi `explanation_correct` thêm lý do "so/because", không chép câu đoạn): 01 q1 (correct, wrong), q3 · 02 q2, q6 · 03 q1, q4 (nằm trong lỗi 3), q6 · 04 q1, q3 · 05 q1 (wrong), q2 · 06 q1, q2, q4, q6 · 07 q2, q3, q6 · 08 q1, q3, q5, q6. Thêm cùng đợt: 03 q1 hint, feedback_true (bỏ so sánh mới "far more kinds"), 03 q2 feedback tôm ("more than eight legs", bỏ số mười), 03 q5_old feedback ("Guarding it would not keep the crab safe", bỏ "does not use it again"), 05 q3 hint, q5 hint ("Think about what a living thing does that paint never does."), 06 q1_bacterium bỏ "and simplest", vocab `mould` thêm "Mould is a fungus" (K10 q3) và bỏ "fruit", 08 q6 feedback_true bỏ "thirty years" (số mới), 08 hint q1 đổi ("the tiny frog and the many small beetles", G5).
- `07:601` q4 `instruction` → "Pick the question that works." · "Chọn câu hỏi tách được." (một đáp án; `format` `multi_choice` giữ).
- Chơi 05: `prompt.vi` bỏ "sinh vật" ("Đặt vật to nhất…"); `messages.start` "Which is biggest? Which is smallest? Sort by size." · "Cái nào to nhất, cái nào nhỏ nhất? Em xếp theo cỡ."; sửa ghi chú lỗi thời (nhãn "Yeast cell").

**`version` đổi (SK-047):** 01 q4 **1 → 2**; 04 q2 **1 → 2**; 03 q4 giữ 2 (đã tăng ở E; đổi đáp án lần hai, nhận một lần tăng so HEAD, tester kiểm); mọi chỗ khác giữ (chỉ đổi chữ cùng nghĩa). Không `id:` nào đổi.

**Ký tự đoạn đổi (EN / VI, đếm tay, bỏ `**`, `{key}`; dev đếm lại bằng máy)**
| Đoạn | EN | VI | Ghi |
| --- | --- | --- | --- |
| 01 p1 | 232 | ~242 | sát nhất VI |
| 01 p4 | 213 | ~212 | |
| 03 p2 | ~229 | ~235 | |
| 03 p3 | ~229 | ~239 | sát nhất |
| 05 p1 | ~208 | ~218 | |
| 05 p2 | ~182 | ~190 | |
| 06 p5 | ~190 | ~200 | |
| 08 p5 | ~238 | ~236 | sát nhất EN |
Không đoạn nào > 245. Câu EN mới ≤ 12 từ (03 p3 "The new case is soft at first, so the animal swells up." đúng 12).

**K14:** không từ mới in đậm. Máy dự kiến không đổi (01: 5 máy / 4 thật, 02: 4, 03: 4, 04: 3, 05: 2, 06: 2, 07: 3, 08: 3); dạng `**classifying**{classify}`, `**moulting**{moult}` có khoá rõ. Tên con vật mới trong chữ bé đọc: `cua` (đoạn đã có), `bat` (đoạn ba); **không** thêm `centipede`, `sea sponge` nào (đã bỏ). `K14` bài 08 đoạn năm dùng `vertebrates`, `microorganisms` không in đậm (đã gặp trong chủ đề).

**→ designer**
- `vi-sao-xep-nhom` q4: đã làm theo mục "designer vòng 2" (`q4_sponge` gỡ, `q4_bat` `same_as` `read_p3`); khớp chữ vòng 3. alt `q4_bat` = "A bat flying with its wings spread wide".
- **`dong-vat-khong-xuong-song` q4: mới.** Gỡ khoá lựa chọn `q4.q4_centipede` (ảnh rết, không còn chỗ dùng; grep `same_as` trước khi gỡ), thêm `q4.q4_crab` `same_as` `learn.read.read_p2` (cua mai cứng, alt "A crab with a hard shell and jointed legs"); hình câu hỏi ẩn của q4 đổi `same_as` từ `learn.read.read_p2` sang `learn.read.read_p3` (xác ve sầu). Hết lượt dùng: `read_p2` 3 chỗ (đoạn, hình q2 ẩn, `q4_crab`), `read_p3` 3 chỗ (đoạn, từ `moult`, hình q4 ẩn).
- Bài 06 q3: **giữ** ảnh quả cam (theo kết luận designer vòng 2); tôi đã đổi rồi hoàn lại chữ ("fallen orange"), không cần việc gì.
- Không ảnh mới nào. Không đổi alt, `title` các ảnh khác.

**→ ios-dev:** bảng `KeyPointPicturesTests` không đổi theo tính tay (01 [2,4,5], 03 [1,3,5], 05 [1,3,5], 07 [1,2,4], 08 [1,3,4]); kiểm lại sau `validate --key-points`. Test grep `q4_sponge` (01), `q4_centipede` (03) phải đổi sang `q4_bat`, `q4_crab`; đáp án q4 bài 03 nay `q4_crab`; q2 bài 04 là `true_false` đổi lời hỏi (đáp án vẫn true); 08 `Câu hỏi trục` đổi (nếu test đọc).

**Ghép ý chính, sát ngưỡng (tay):** 01 ý 1 (ô 2: 5, ô 5: 4) **không đổi**, không đụng câu đầu đoạn hai, hai; 03 ý 2 tăng biên từ 1 lên 3 (đã nêu); 05 ý 2 (5 so 4) **không đổi**, không đụng câu đầu đoạn ba, năm; 07 ý 1 tính lại: 5 so 2; 08 ý 1, 3 không đổi (đoạn năm đổi lead nhưng chung ≤ 1 từ với ý nào).

**`[CẦN KIỂM]` mới:** (1) 03 q4: cua có chân khớp và vỏ cứng (ngành Chân khớp, bộ xương ngoài bằng ki-tin); sên trần, sứa, sao biển không có (đã ghi ở bài; thay dòng `[CẦN KIỂM]` rết). (2) 04 q2: xương rồng tạo hạt trong quả nên là cây có hoa (đúng; quả thanh long là quả xương rồng, bỏ khỏi chữ). (3) 03 q2 feedback: tôm có nhiều hơn tám chân (tôm có mười chân đi và bơi; chữ chỉ nói "more than eight"). (4) 08 đoạn năm: "Many species are still unknown" (cùng [CẦN KIỂM] số loài ở 08 đoạn một; không số mới). (5) 01 q4: sứa là động vật (đã ghi từ trước). Không so sánh mới nào thêm ngoài danh sách này.

**Chưa sửa và lý do**
- `02:27` ý 1 (pm: K8 đạt) giữ; `08:530` chỉ thêm dòng.
- K11: 03 q5 "It has lost its legs", 06 w2 "Lots of tiny bones", "Many little leaves", 06 q5_oxygen, 05 q2 "Sunlight shining on its back": lựa chọn lấp chỗ, đổi cần ảnh mới → **ghi nợ** (pm quyết).
- K2/K15/K16 nhẹ: 03 đoạn hai (năm số chân: nội dung bài và q3 cần), 05 đoạn một "a billion" (mốc K16 chưa có, cần [CẦN KIỂM] nếu thêm "more than all the people on Earth"), 03 đoạn bốn K6/K15; 04 hint q1 "needle-shaped leaves"; 01 q2 hint, 01 q5 feedback; 02 q4 giải thích "take in air": nhẹ, chưa đụng để giữ số clip.
- 03 đoạn ba: K15 còn 3 sự kiện ghi trong ghi chú bài; K4 "like a tight shirt" chưa thêm (cần [CẦN KIỂM], không bắt buộc).
- Mục tiêu bài 08 vẫn "find, check and name"; trục đổi theo pm. Nếu tester thấy mục tiêu lệch trục thì đề xuất đổi (đổi Mục tiêu cần pm vì khớp `syllabus.json`).

**Việc cho dev (pha A2):** `ids` (không khối mới, 0 id trống), `validate --key-points`, `terms` (K14 máy kỳ vọng như trên), ký tự đoạn (mọi đoạn đổi ở bảng; sát: 01 p1 VI, 03 p3 VI, 08 p5 EN), `age_words_en`/`hint_too_long`, `git diff -U0 | grep '^[-+]id:'` (kỳ vọng như pha A), chạy `tts` EN rồi VI sau cùng. Chuỗi Spoken mới: ~60 EN (đoạn 8, giải thích/gợi ý/feedback ~50) và VI tương ứng.

### designer vòng 3 (09/12)
- `content/images/scientist/da-dang-su-song/dong-vat-khong-xuong-song.json`: gỡ `q4.q4_centipede` (ảnh rết Commons; grep: không `same_as` hay `lesson:` nào khác trỏ tới, chỉ còn chữ "centipede" trong bài Explorer 07 là văn bản); thêm `q4.q4_crab` `same_as` `learn.read.read_p2` (alt khớp bài: "A crab with a hard shell and jointed legs"); hình câu hỏi ẩn `q4` đổi `same_as` sang `learn.read.read_p3`.
- Luật một ảnh một lần trong lượt: q4 hiện `read_p2` (cua) ở đáp án, hình ẩn `read_p3`, không trùng ảnh khác cùng câu (`twice_in_run` 0). `read_p2` 3 chỗ, `read_p3` 3 chỗ, đúng bảng của content-editor.
- Kiểm: `import` 8 bài ra thư mục tạm, không khoá mồ côi/thiếu/`same_as` chết (chỉ cảnh báo thường: `[CẦN KIỂM]`, `format_not_rendered`, K14 bài 01, câu 13 từ bài 03 đoạn 5). `images check` 8 file: lệch khung 0, `image_small` 0, `image_reused` 1 và không liên quan vòng này: bài 08 `read_p4` ở 4 chỗ (tối đa 3; hình ẩn q4, vocab.genus, vocab.relative) → content-editor/designer xem lại nếu muốn về 0. Không ảnh mới, không fetch/build/tts, không `.md`.

### dev pha A2 (09/12; swap đầu lượt 12,38 GB used, free 1,62 GB; cuối lượt 12,36 GB used, free 1,64 GB; chưa TTS, chưa build, chưa images fetch)
(dev 09/12; sau content-editor vòng 2, 3 và designer vòng 2, 3; `content-cli` ở `e3537cd` (SK-149). `pgrep xcodebuild` rỗng. Cây làm việc chỉ chạm `ids`. Kết quả máy: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk147-149/post2/`.)

**LỖI CHẶN: 0.** `validate` toàn kho `--min-app-version 0.4.0`: **0 lỗi · 773 cảnh báo** (791 ở pha A, có 2 cảnh báo của khối giả; 823 ở HEAD). `08:646` hết lỗi (khối `### relative` đã có lại). Chủ đề (`--min-app-version 0.4.0 --key-points`): **0 lỗi · 11 cảnh báo** = `md_needs_check` 9 + `rubric_term_ceiling` 1 + `rubric_sentence_length` 1.

**`ids`:** 0 id mới, không id trống. `git diff -U0 content | grep '^[-+]id:'` toàn cây: 6 dòng `-id:` (`plain` 156073bd, `crystal` a0099b63, `algae` 1df7e3d9, `magnify` f6ea210d của SK-148; `crustacean` 85420cf0 ở `03`; `relative` 2dc663ea ở `08`) và **1 dòng `+id:`: `relative` 2dc663ea-0621-4e02-a74f-34d6498103e8**, đúng id cũ. Khớp danh sách Thảo luận, không dòng lạ.

**Cảnh báo theo mã, HEAD → pha A → nay (chủ đề):**
| mã | HEAD | pha A | nay |
| --- | --- | --- | --- |
| `rubric_lead_sentence` | 20 | 11 | **0** |
| `rubric_sentence_length` | 7 | 1 | **1** (`03:201`, mới do vòng 2) |
| `rubric_term_ceiling` | 2 | 1 | **1** (`01:271`) |
| `rubric_axis_question`, `rubric_number_density`, `rubric_key_point_name` | 8 · 1 · 0 | 0 | 0 |
| `age_words_en`, `hint_too_long`, `hint_names_position`, `read_*` (`read_paragraph_chars` 3 ở HEAD), `alt_words_en` (1 ở pha A), `play_message_long`, `image_reuse_target_missing`, `key_point_picture`, `md_ref_unknown` | | | **0** |
| `md_needs_check` | 9 | 9 | 9 |
Miễn bằng `>` toàn kho: lead_sentence 12, number_density 1 (như pha A).

**Dòng còn lại, người sửa:**
- **E** `rubric_sentence_length` **03:201** (`read_p5`, câu EN 13 từ, soạn ≤ 12, không có dòng `>`): "Scientists group these animals by body features, like legs, body parts and shells." (K6; E đổi ở vòng 2). Bớt một từ hoặc thêm dòng `>` lý do. Không đổi ghép ý ba (đang 7 điểm so 2).
- **E** `rubric_term_ceiling` **01:271** (K14 máy 5, trần 4: characteristics 27, classifying 144, kingdoms 191, fungus 191, `eagle` 271 nhãn thẻ tên con vật). `eagle` đã nhận ở mức bài (pm 09/12) → thật 4, đạt. Không việc gì nếu pm giữ quyết định đó.
- `md_needs_check` 9 (`_topic.md` + 8 bài): giữ, chuyển `cho-duy.md` mục 9.
- Không còn dòng `rubric_*` nào khác, không `age_words_en`, `hint_too_long`, `hint_names_position`, `read_*`, `alt_words_en`, `play_message_long`.

**Ghép ý chính (`--key-points`) so `QuizWaveOneTests.swift` 791–797: không dòng nào lệch.** Máy: 01 [2,4,5] · 02 [2,3,4] · 03 [1,3,5] · 04 [1,2,5] · 05 [1,3,5] · 06 [1,2,3] (không dòng trong bảng, mặc định đúng) · 07 [1,2,4] · 08 [1,3,4]. 0 hoà điểm. **Sát ngưỡng (hơn ô kế 1 điểm):** 01 ý 1 ([0,5,1,1,4]: ô 2 so ô 5) · 05 ý 2 ([2,0,5,2,4]: ô 3 so ô 5) · **07 ý 1 ([4,1,0,2,3]: ô 1 so ô 5; mới, pha A chưa nêu, vì lead đoạn một nay chỉ còn use, question, living, thing)**. 03 ý 2 nay [1,2,5,1,1] (hơn 3 điểm, hết sát); 08 ý 3 [1,0,1,6,0] (hơn 5). Không ý nào hoà; ba chỗ sát ngưỡng vẫn đúng ô, đừng làm yếu thêm (đừng bỏ từ chung ở câu đầu đoạn).

**K14 máy (`terms`, trần 4), từng bài:** 01 **5** (characteristics, classifying, kingdoms, fungus, `eagle` nhãn thẻ) · 02 **4** (vertebrate, warm-blooded, blowhole, `bottlenose dolphin` nhãn thẻ) · 03 **4** (invertebrate, moulting, exoskeleton, arachnids) · 04 **3** (non-flowering, spores, frond) · 05 **2** (microorganisms, microscope) · 06 **2** (decompose, yeast) · 07 **3** (classification key, identify, observable) · 08 **3** (`saola` nhãn thẻ, specimen, `cattle family` nhãn thẻ; `relative` là từ vựng nhưng không in đậm, máy không đếm). **Vượt trần: 1 (bài 01, 5; thật 4).** So pha A: 03 `moults` → `moulting` (E, cùng số), không bài nào đổi số.
**`terms` ba nhóm so `pre/` (HEAD trước cả lô):** Explorer 64 bài, vượt trần 20 → 20, **0 bài đổi**. Scientist 67 bài: vượt **12 → 11**; chỉ 4 bài trong lô đổi (01 6 → 5, 03 5 → 4, 05 3 → 2, 06 1 → 2); **bài ngoài lô đổi: 0**. Discoverer: 97 bài, 18 → 16 (ghi ở SK-148; ngoài lô SK-147/148 chỉ `he-mat-troi/07` 4 → 3 và `song-ho-va-vong-tuan-hoan-nuoc/07` 2 → 3, đã nhận).

**`amphibian`, `reptile` ở bài 02 (cho pm, đính chính):** máy **không** coi hai từ này "đã gặp ở Scientist #7". `vong-doi-va-sinh-san` không có chữ bé đọc nào chứa chúng (chỉ ghi chú nguồn/dev, `03:619` dặn "không in đậm"). Trong nhóm Scientist theo thứ tự học: `amphibian` lần đầu ở chính `02:27` (Ý chính 1) rồi `02:151`, `02:367`; `reptile` lần đầu ở **`lich-su-trai-dat-va-su-song/04:535`** (nhãn Quiz "A huge sea reptile that hunts big fish", không dạy) rồi `02:27`, `02:50` (Khởi động), `02:58`, `02:60`, `02:151`. Lý do chúng không vào K14 máy: máy chỉ đếm từ **in đậm, ở `## Từ vựng`, nhãn thẻ Chơi, nhãn ô Học**; ở bài 02 chỉ `vertebrate`, `warm-blooded`, `blowhole` được in đậm (+ `bottlenose dolphin` nhãn thẻ). Hai từ chỉ hiện ở "từ lạ khác" (`amphibians` 02:27 có trong danh sách 16 từ lạ; `reptile` đã thấy ở bài lịch sử nên không còn). Có ở Explorer (`lon-len/03`, `04`; `amphibian` là core Explorer *Lớn lên* bài 4 theo `vong-doi-va-sinh-san/_topic.md:216`), nhưng `terms` mặc định chỉ tính trong nhóm. **Hệ quả:** "đã gặp ở #7" không đúng; K8 ý 1 (`02:27`) vẫn đạt vì máy và luật chỉ đếm `vertebrate` là thuật ngữ in đậm mới, tên năm nhóm không in đậm. Nếu pm muốn ghi lý do K8 thì ghi theo hướng "tên nhóm là khái niệm Oak, đã có ở Explorer, không in đậm" chứ không phải "đã gặp ở #7".

**Ký tự từng đoạn đọc (code point, bỏ `**` và `{key}`): không đoạn > 245, không đoạn > 250 EN lẫn VI**; > 260: 0. Lớn nhất: EN **245** (06 đoạn 2, đúng ngưỡng, không vượt), 242 (02 đoạn 2), 240 (04 đoạn 1, 05 đoạn 3); VI **241** (01 đoạn 1), 240 (05 đoạn 4), 239 (06 đoạn 2, 4). Theo bài (EN | VI): 01 232/233/228/213/236 | 241/209/237/212/238 · 02 220/242/233/234/239 | 224/196/199/207/238 · 03 216/225/229/237/222 | 217/235/233/215/234 · 04 240/222/232/217/217 | 232/196/227/194/200 · 05 208/181/240/219/226 | 217/196/221/240/230 · 06 210/245/192/236/190 | 206/239/221/239/202 · 07 230/239/211/216/237 | 237/230/217/221/234 · 08 223/227/221/232/239 | 231/225/224/221/229. (Pha A: 245 là mốc 08 đoạn 4; hai đoạn sát nhất nay là 06 đoạn 2 EN 245 và 01 đoạn 1 VI 241.)

**`images check` Scientist #8 (trên `content/images/scientist/da-dang-su-song`, cache `content/.images`):** 8 file chọn ảnh · lệch khung **0** · `image_small` **0** · `image_reused` **1** (`places_in_lesson`): **`08-tim-loai-moi.md:215`** (`read_p4` một ảnh ở 4 chỗ, tối đa 3: `learn.read.read_p4`, `q4` (hình câu ẩn), `vocab.genus`, `vocab.relative`), đúng như designer vòng 3 báo. → designer/content-editor chọn: đổi `same_as` của `vocab.relative` (hay `genus`) sang ảnh khác để về 3, hoặc nhận nợ. Ba hình vẽ lại/mới (`arrange_cow`, `arrange_sand`, `q3_germinate`, `q3_reproduce`, nền Chơi 05) chưa qua `images fetch` nên `check` bỏ qua, dev fetch khi build.

**Ước lượng clip mới** (chuỗi Spoken, import `content-cli` hiện hành; không TTS): so HEAD **≈ 128 EN mới, ≈ 127 VI mới** (duy nhất trong chủ đề 938 EN / 935 VI); **chưa có trong `content/.audio/index.json`: ≈ 132 EN, ≈ 135 VI** (đây là cận trên TTS, kể cả chuỗi trùng bài ngoài lô). Theo bài (EN mới/tổng · VI mới/tổng, so HEAD): 01 10/141 · 9/140; 02 6/118 · 6/116; 03 25/117 · 25/116; 04 17/119 · 16/117; 05 31/116 · 31/116; 06 14/120 · 14/120; 07 12/150 · 12/151; 08 13/127 · 14/127; topic 0/2. (Pha A: ≈ 82/79; tăng do vòng 2, 3. VI còn phụ thuộc `tts-vi/variants.json`.)

**Việc còn:** E: `03:201` (13 từ). pm: xác nhận `eagle` (01 vượt trần máy, thật 4) và lý do K8 `02:27` (đính chính ở trên). designer/content-editor: `08:215` `image_reused`. ios-dev: bảng `KeyPointPicturesTests` không đổi; test grep `q4_sponge` (01) → `q4_bat`, `q4_centipede` (03) → `q4_crab` theo vòng 3. Không còn lỗi chặn TTS.


### tester vòng 2 (09/12)
**ĐẠT** (cho phép TTS). 0 lỗi chặn, 0 lỗi nặng còn lại; 11/11 lỗi nặng vòng 1 đã sửa đúng, không sinh lỗi nặng mới. Còn 9 nhẹ chỉ đổi chữ ở dưới, pm quyết có làm vòng nhỏ trước TTS không. Chỉ đọc + `validate --key-points` + `terms` (cây lúc chấm, sau dev pha A2); không ghi `content/`, không TTS/build/simulator/commit.

**Số máy:** `validate --min-app-version 0.4.0 --key-points` **0 lỗi · 11 cảnh báo** (9 `md_needs_check`, `rubric_term_ceiling` 01 = `eagle` đã nhận, `rubric_sentence_length` `03:201` 13 từ). `terms` K14 máy 01..08 = **5·4·4·3·2·2·3·3** (như vòng 1). Ghép ý chính 8 bài ra ô khác nhau; mọi đoạn đọc ≤ 245 ký tự (tôi đếm lại EN và VI: lớn nhất 06 p2 EN 245, 03 p3 và p2 không quá 240). Hơn ô kế: 03 ý 2 **5 so 2** (trước 2 so 1, đã chắc), 07 ý 1 **4 so 3** (máy; content-editor đếm tay 5 so 2 là lệch, nhưng vẫn đúng ô), sát nhất còn 01 ý 1 (5 so 4) và 05 ý 2 (5 so 4), không đổi so vòng 1.

**11 lỗi nặng**
| # | Kiểm | Kết |
| --- | --- | --- |
| 1 K8 `03:29` | "A hard case cannot grow, so the animal moults to get bigger." một thuật ngữ (`moults`) | đạt |
| 2 K3 `03:182`, `03:151`, `01:143`, `01:190` | "It splits its old case and climbs out. We call this **moulting**." · "Spiders and scorpions have eight legs and two body parts. They are **arachnids**." · "They sort them into groups. We call this **classifying**." · "A mushroom often feeds… It is a **fungus**." tả trước, tên sau | đạt (cả bốn) |
| 3 K10 `03` q4 | đáp án **cua**; "Crabs have ten legs" + ảnh vỏ cứng chân khớp ở đoạn 2, sứa, sao biển, ốc ở đoạn 4; hint "Think of the animals in the first part"; `version` 2 (HEAD 1 + 1); ảnh `q4.q4_crab` `same_as` `learn.read.read_p2` (alt "A crab with a hard shell and jointed legs" khớp), hình câu hỏi ẩn `read_p3` | đạt. Nhẹ: lựa chọn sai "sên" (`q4_slug`) không có trong đoạn đọc, chỉ làm lựa chọn nhiễu |
| 4 K10 `01` q4 | đáp án **dơi** (đoạn 3: "A bat has fur… mammal") + sứa; giải thích "A bat and a jellyfish both eat food, so they are animals"; `version` 2; ảnh `q4.q4_bat` `same_as` `learn.read.read_p3` (alt "A bat flying with its wings spread wide" khớp ảnh đoạn 3), `q4_sponge` đã gỡ khỏi `.json` và `.md`; không file nguồn nào (apps, tools, packages) còn `q4_sponge`/`q4_centipede` (chỉ `content/.build/` là bản build cũ) | đạt. Góp ý: sứa không có trong bài 01 (chỉ suy từ "động vật ăn thức ăn" ở đoạn 4); chấp nhận |
| 5 K10 `04` q2 | "A cactus makes seeds inside a fruit, so it is a flowering plant." tiền đề trong câu, luật ở đoạn 1 ("its flowers make seeds. The seeds grow inside a fruit"); hết thanh long; `version` 2 | đạt |
| 6 `05:231` thẻ giun | "An earthworm is far smaller than a cow, but bigger than a ladybird." | đạt, đúng dữ kiện |
| 7 K3 `05:108`, `05:116` | "Each is made of a tiny living part, a **cell**. Most have just one." · "Take **bacteria**, one kind of microorganism. Hundreds fit across one grain of sand."; có dòng `> K3… K4` lối thoát | đạt |
| 8 K8 `07:30` | "A classification key asks yes-or-no questions to name a living thing." một thuật ngữ | đạt |
| 9 K5 bài 08 | trục "Have scientists found every kind of living thing yet?" (EN, VI đều là câu hỏi); câu dẫn "What else is still hidden?" cuối đoạn 1; đoạn 5 trả lời ("Many species are still unknown. Scientists keep finding them and sorting them, group by group."); `_topic.md:194` ghi trục mới | đạt. Góp ý: `## Mục tiêu` bài vẫn "find, check and name a new species" (khớp `syllabus.json`), lệch trục; đoạn 3, 4 vẫn dạy kiểm tra và đặt tên nên không trượt |
| 10 K10 `08` q5 | có `> dựa trên bài 03 đoạn hai và đoạn năm (capstone ôn; pm nhận 09/12)` (đúng khuôn pm quyết) | đạt. Nhẹ: "no wings" (prompt, giải thích) bài 03 không dạy |
| 11 luật vi sinh vật `06:199` | "Most microorganisms are harmless, and many are helpful. **Only a few kinds live inside a plant or animal and harm it.** Life on Earth needs…" một câu, liền "phần lớn vô hại/có ích"; hết "illness/bệnh"; VI "Chỉ có ít loài sống bên trong cây hay con vật và làm hại sinh vật đó" | đạt |

**Bài 03, 05, 08 đọc lại trọn K1–K16**
- **03:** K1 đạt (lead 5 đoạn không thuật ngữ). K3, K8, K10 đạt (trên). K5 đạt. K13 `03:` q1 xem nhẹ #1. K14 máy 4, tay 4. K6/K15/K16 nhẹ như vòng 1 (đoạn 2 có 5 số chân, đoạn 5 lead 13 từ). Không lỗi mới: bỏ "exoskeleton" khỏi ý 2 không làm mất ghép (5 so 2).
- **05:** K1 đạt; K3 đạt; K4 đạt (dòng `>` lối thoát cho `cell`); K5, K8, K9 đạt; K10 đạt; Chơi: prompt.vi "Đặt vật to nhất…", `messages.start` "Cái nào to nhất, cái nào nhỏ nhất? Em xếp theo cỡ." đạt; thẻ giun, bò, cát khớp; K14 máy 2, tay 4. Nhẹ #3, #4, #5 dưới.
- **08:** K1 đạt (lead đoạn 5 "The tiger belongs to the cat family."); K5, K8, K10, K13 đạt; câu EN ≤ 12 từ; đoạn 5 EN 239 ký tự. K2 nhẹ: đoạn 5 hai ý (chuỗi nhóm; còn nhiều loài chưa biết); chấp nhận vì cùng trả lời trục. Bỏ "Groups fit inside bigger groups" nên chỉ còn chuỗi hổ → họ mèo → thú → có xương sống làm mẫu cho Chơi: đủ.
- **06 theo luật vi sinh vật:** grep chữ doạ (`dangerous|deadly|kill|dirty|germ|illness|disease|sick|wash|thuốc|bệnh|ôi|thiu…`) trên chữ bé đọc 05, 06, `_topic.md`: 0 chữ doạ; "harm/hại" chỉ ở `06:199`/`200`, q6 (`06:564`–`586`) và `_topic.md:93`–`96`, đều liền "phần lớn vô hại, nhiều loài có ích". Không virus, kháng sinh, vệ sinh, bảo quản. Sữa chua và men nở bột là dùng có ích, không phải thức ăn hỏng.

**K13 23 chỗ:** 21 có "so/because/but/yet" hoặc đối chiếu. Còn **2 nhẹ:** `03` q1 `explanation_correct` ("…have no backbone, and they are so many." chỉ nhấn mạnh, câu EN lạ với bé) và `06` q4 `explanation_correct` ("Each group does its own job, from…" liệt kê lại lựa chọn).

**Ảnh:** `q4` bài 01 (dơi) và bài 03 (cua): đáp án có trong đoạn đọc (xem #3, #4), khoá ảnh đúng `designer vòng 2/3`. Ảnh q3 bài 06 (mốc trên quả cam, designer giữ): đúng tiêu chí pm đặt ra (không bếp, đĩa); góp ý cho pm, alt "An orange covered in blue-green mould" vẫn có thể đọc như trái cây mốc; không chặn, ảnh chưa `images fetch` nên tôi chưa mở lại.

**Nhẹ còn lại (chỉ đổi chữ; pm quyết có vòng nhỏ trước TTS không; mỗi chỗ đổi EN thì thêm clip EN và VI)**
1. `03:201` (người sửa E) lead đoạn 5 EN 13 từ ("Scientists group these animals by body features, like legs, body parts and shells."), dòng `>` ghi "mười hai từ" sai; bỏ "these" thành "Scientists group them by…" hoặc ghi lý do (máy đã cảnh báo, dev A2 đã liệt kê).
2. `03` q1 `explanation_correct` (`03:`~`319`) K13: "Insects, worms, snails and spiders have no backbone, so most animals have none." (E).
3. `06` q4 `explanation_correct` K13: thêm lý do, ví dụ "…so microorganisms do many useful jobs." (F).
4. `05` q1 hint "Think about the smallest living part of every living thing." (định nghĩa mà đoạn 1 đã bỏ): đổi "Think about what makes up each tiny living thing." (F, `05:`~`275`).
5. `05:108` K16 "a billion" chưa có mốc bé hình dung (vòng 1 đã nêu, chưa sửa): đổi "millions" hoặc nhận bằng dòng `> K16:` có `[CẦN KIỂM]` (F).
6. `03` đoạn 2 (5 số chân), đoạn 4 K6 "Snails have soft bodies and shells, but octopuses have no shell.": chưa thêm dòng `> K16:` ghi lý do (E, chấp nhận nếu pm nhận).
7. Ghi chú lỗi thời không vào TTS: `05:181`–`184` ("ba vi sinh vật vẽ trong vòng tròn sáng", "nấm men to hơn vài lần…"), `05:659` (`microbeDisc` còn nấm men, tảo) (F, nên xoá để người sau không vẽ lại).
8. `08` Mục tiêu "find, check and name" lệch trục mới: đổi cần pm vì khớp `syllabus.json`; để vậy cũng được.
9. `03` q4 lựa chọn nhiễu "sên"/`07` ý 1 (ghi nhận số đếm tay sai 5 so 2, máy 4 so 3): chỉ góp ý.

**Chưa kiểm:** iOS/simulator, `images check` ảnh vẽ lại (arrange_cow, arrange_sand, germinate, reproduce), clip TTS, `KeyPointPicturesTests` bảng ghép (ios-dev xác nhận 01 [2,4,5], 03 [1,3,5], 05 [1,3,5], 07 [1,2,4], 08 [1,3,4] khớp máy: máy ra đúng các ô này).

### designer vòng 4 (09/12)
Chỉ sửa file chọn ảnh JSON, không vẽ mới, không sửa `.md`, không chạy build/tts/fetch.
- **Bài 02** `content/images/scientist/da-dang-su-song/dong-vat-co-xuong-song.json`: gỡ `vocab.blowhole` (grep `vocab.blowhole` toàn `content/images` và `content/**/*.md`: chỉ có đúng mục này, không chỗ nào khác trỏ tới; khối `### blowhole` ở `.md` content-editor xoá). Thêm `vocab.amphibian` `same_as` `learn.read.read_p2` (ếch trong ao, Public domain, GlacierNPS). Số chỗ dùng `read_p2` = **3** (`learn.read.read_p2`, `q4` hình câu ẩn, `vocab.amphibian`), đạt ≤ 3. `learn.read.read_p4` (cá heo): `title` là tiêu đề gốc Commons ("Tursiops truncatus 01-cropped", NASA), giữ nguyên; alt mới "A dolphin breathing through a hole on its head" nằm ở `.md`, không phải ở JSON.
- **Bài 08** `.../tim-loai-moi.json`: `vocab.relative` `same_as` đổi từ `learn.read.read_p4` sang `learn.read.read_think_compare` (con bọ xanh cạnh hàng bọ giống nó: "các loài gần nhau"). Thử `q4.q4_genus` (hổ và sư tử, hợp nghĩa nhất) trước nhưng ảnh 820×1024 dọc, lệch khung 4:3 của thẻ từ vựng ×1,67 nên bỏ. Sau đổi `read_p4` còn 3 chỗ (`learn.read.read_p4`, `q4`, `vocab.genus`) và `read_think_compare` 2 chỗ (đoạn đọc `read_think_compare`, `vocab.relative`).
- **`images check`** trên `content/images/scientist/da-dang-su-song` (chỉ đọc cache, không mạng): 8 file · lệch khung **0** · `image_small` **0** · `image_reused` **0**. Không báo khoá `vocab.amphibian` thiếu ở `.md` (có thể content-editor đã thêm); dev vẫn chạy lại ở pha A3.
- **→ content-engineer/content-editor:** `08-tim-loai-moi.md` khối `### relative` có `image.brief: Dùng lại hình read_p4.` (dòng ~693) và alt cũ về hổ và sư tử: đổi brief thành "Dùng lại hình `read_think_compare`." và alt đề xuất **"A blue beetle beside a row of similar beetles"** (alt của `read_think_compare` ở JSON). Câu ví dụ lion/tiger của `relative` vẫn đứng được, hình chỉ minh hoạ "loài gần nhau".

### content-editor vòng 4 (09/12, nháp AI)
Chỉ đổi chữ. Đọc lại từng file trước khi sửa. Không đổi `id:` nào; khối mới `id:` trống. `version` chỉ đổi một chỗ: `02` `new_words` 1 → 2. Số từ và ký tự dưới đây là đếm tay (bỏ `**`).

**A. Bài 02 `02-dong-vat-co-xuong-song.md` (K14/K8)**
| Chỗ | EN cũ → mới | VI cũ → mới |
| --- | --- | --- |
| `02:27` ý 1 | "Vertebrates are sorted into five groups: fish, amphibians, reptiles, birds and mammals." → "Animals with a backbone fall into five groups by their features." (11 từ) | "Động vật có xương sống chia thành năm nhóm: cá, lưỡng cư, bò sát, chim và thú." → "Động vật có xương sống chia thành năm nhóm theo đặc điểm." |
| `read_p2` (`02:~151`) | "Five groups of animals have backbones: fish, amphibians, reptiles, birds and mammals. Fish breathe with gills in water. Amphibians, like frogs, have **moist** skin and lay eggs in water. Reptiles have dry scales and lay eggs with leathery shells." → "Animals with backbones fall into five groups. Fish breathe with gills. Frogs have **moist** skin and lay eggs in water. They are **amphibians**. Snakes have dry scales and lay eggs on land. They are reptiles. Birds and mammals are the other groups." | "Động vật có xương sống chia thành năm nhóm: cá, lưỡng cư, bò sát, chim và thú. Cá thở bằng mang dưới nước. Lưỡng cư, như ếch, có da ẩm và đẻ trứng trong nước. Bò sát có vảy khô và đẻ trứng vỏ dai." → "Động vật có xương sống chia thành năm nhóm. Cá thở bằng mang. Ếch có da ẩm và đẻ trứng trong nước. Chúng là lưỡng cư. Rắn có vảy khô và đẻ trứng trên cạn. Chúng là bò sát. Chim và thú là hai nhóm còn lại." |
| `read_p4` (`02:~184`) | "…But it breathes air through a **blowhole** on its head. …" → "…But it breathes air through a hole on its head. …" (10 từ); các câu khác giữ | giữ nguyên ("…qua lỗ thở trên đầu") |
| `read_p4` `image.alt` (`02:~187`) | "A dolphin breathing at the surface through its blowhole" → "A dolphin breathing through a hole on its head" (9 từ) | giữ ("Cá heo nhô lên mặt nước thở qua lỗ thở") |
| `new_words` | `term_keys: vertebrate, warm_blooded, moist, blowhole` → `vertebrate, warm_blooded, moist, amphibian`; `version` 1 → **2** | |
| Khối `### blowhole` | **xoá**, id cũ `3beda0a6-25ac-4138-9920-45af3bcb5346` (dev đối chiếu `-id:`) | |
| Khối `### amphibian` | **mới**, `id:` trống, `tier: core`, `term.en: amphibian`, `example.en: An amphibian, like a frog, has moist skin and lays eggs in water.` (13 từ), image.brief "Dùng lại hình `read_p2`.", alt "A frog sitting in a shallow pond" | `term.vi: lưỡng cư`, `example.vi: Lưỡng cư, như ếch, có da ẩm và đẻ trứng trong nước.`, alt "Con ếch ngồi trong ao nước nông" |

- Ký tự: `read_p2` EN **240** (cũ 244), VI **204** (cũ 205); `read_p4` EN **230** (cũ 236), VI 232 không đổi. Câu EN dài nhất đoạn hai 9 từ ("Frogs have moist skin and lay eggs in water." · "Snakes have dry scales and lay eggs on land."); mọi câu ≤ 12 từ. `text.vi` không có `**`.
- Đoạn hai: câu đầu không thuật ngữ mới; tả ếch rồi mới gọi **amphibians** (in đậm một lần), tả rắn rồi mới gọi reptiles (không in đậm); `moist` vẫn in đậm. K15: ba câu sự kiện mới (cá, ếch, rắn), bốn câu đỡ (khung, hai câu gọi tên, chim và thú). Đủ năm nhóm (chim, thú chỉ nêu tên, đoạn ba nói tiếp).
- Đổi ngoài yêu cầu, cần dev/tester biết: "lay eggs with leathery shells" → "lay eggs on land" (khớp thẳng câu q2 "lays eggs on land", bỏ "vỏ dai"); bỏ "in water" ở câu cá (đủ chỗ ký tự; q1 vẫn có "gills" + "water" ở giải thích). Hai chữ này không đổi đáp án câu nào, `version` các khối đó giữ. [CẦN KIỂM] dòng ghi chú bò sát đẻ trứng cập nhật ở `02:159` (rùa biển lên bãi cát đẻ; một số rắn, thằn lằn đẻ con).
- K14 tay bài 02 = **4** (vertebrate, warm-blooded, amphibian, reptile); `bottlenose dolphin` nhãn thẻ Chơi nhận mức bài, `moist` từ thường (vẫn có khối từ vựng). Máy (in đậm + Từ vựng) dự kiến 3–4.
- Ghép ý bài 02 dự kiến **[2,3,4]** (không đổi): ý 1 ↔ đoạn hai (câu đầu "Animals with backbones fall into five groups.": chung animals, backbone, fall, five, groups = 5; đoạn một 0 — "back" khác "backbone"; đoạn bốn 0; đoạn năm chỉ group = 1); ý 2 ↔ đoạn ba; ý 3 ↔ đoạn bốn (không đổi).
- K10: rà Khởi động, Chơi, Quiz, Câu hỏi mở: không câu nào cần chữ "blowhole"; q2 "lays eggs on land" nay có trong đoạn hai, q1 "gills" có, q4 "moist" có. Alt/brief còn chữ `blowhole` chỉ ở `image.brief` dòng ~186 và từ khoá tìm ảnh (cho hoạ sĩ, không phải chữ bé đọc/nghe): giữ.
- Ghi chú đã cập nhật ở `02`: dòng 24 (Ranh giới: `amphibian`, `reptile` tính K14 ở Scientist), 33–35 (ý 1, ghép, dòng tự chấm vòng 4), 126, 131 (từ in đậm), 157–159, new_words, `## Từ vựng` (đầu mục và bảng số chỗ ảnh: `read_p2` 3 chỗ, `read_p4` 1 chỗ), Ghi chú cho dev (số liệu, giọng đọc, từ EN ngoài danh sách).

**B. Bài 03 `03-dong-vat-khong-xuong-song.md`**
| Chỗ | EN cũ → mới | VI cũ → mới |
| --- | --- | --- |
| `03:111` w2 `image.alt` | "A dolphin breathing at the surface through its blowhole" → "A dolphin breathing through a hole on its head" (9 từ) | giữ |
| `03:120` w2 `feedback_false` | "A dolphin has fins, but it breathes through a blowhole like a whale." → "A dolphin has fins, but it breathes air, like a whale." (11 từ) | "Cá heo có vây, nhưng nó thở qua lỗ thở như cá voi." → "Cá heo có vây, nhưng nó thở không khí, như cá voi." |
| `read_p5` câu đầu (`03:201`) | "Scientists group these animals by body features, like legs, body parts and shells." (13 từ) → "Scientists group animals by body features, like legs, body parts and shells." (**12 từ**) | giữ |
| q1 `explanation_correct` (`03:~320`) | "Right. Insects, worms, snails and spiders have no backbone, and they are so many." → "Right. Insects, worms, snails and spiders have no backbone, and they make up most animals." (câu hai 14 từ) | "Đúng. Côn trùng, giun, ốc và nhện đều không có xương sống, mà chúng rất nhiều loài." → "Đúng. Côn trùng, giun, ốc và nhện đều không có xương sống, và chúng chiếm phần lớn các loài động vật." |
- Ký tự `read_p5` EN **217** (cũ 223); VI giữ 239. Dòng `>` của đoạn năm sửa (12 từ đúng nay); dòng 127 cập nhật. Từ chung với ý 3: scientists, group, body, features, legs, parts, shells = 7 (đoạn hai chỉ legs); ghép ý bài 03 dự kiến **[1,3,5]** không đổi.
- Thêm `> Soát K16:` dưới đoạn hai (số chân nhỏ, đếm được trên ảnh, là đặc điểm dùng xếp nhóm và là nội dung q3); không dùng `> K16:`.
- K14 tay bài 03 = **4** (invertebrate, exoskeleton, moult, arachnid) nếu bỏ "blowhole" (đã bỏ); `amphibian` ở `w1_frog` feedback là từ bài 02 đã dạy trong chủ đề nên không tính mới. Máy dự kiến 4.

**C. Bài 05 `05-vi-sinh-vat.md`**
| Chỗ | EN cũ → mới | VI cũ → mới |
| --- | --- | --- |
| q1 `hint` (`05:~282`) | "Think about the smallest living part of every living thing." → "Think about what makes up each tiny living thing." (9 từ) | "Em nghĩ tới phần sống nhỏ nhất của mọi sinh vật." → "Em nghĩ xem mỗi sinh vật tí hon được tạo nên từ gì." |
| `read_p1` (`05:109`) | "A spoonful of soil can hold a billion of them." → "A spoonful of soil can hold millions of them." | "Một thìa đất có thể chứa tới một tỉ con." → "Một thìa đất có thể chứa hàng triệu con." |
- Ký tự `read_p1` EN **226** (cũ 227), VI ~215 (cùng độ dài). Vẫn một con số trong đoạn. Ghi chú sửa: `05:23`, `05:95`, `[CẦN KIỂM]` `05:115` ("can hold millions", thấp hơn số đo), `05:94`.
- Ghi chú lỗi thời đã sửa theo Chơi hiện tại (bò, giun đất, bọ rùa, hạt cát, vi khuẩn): `05:184` (căn cứ xếp), `05:185` (chỉ thẻ vi khuẩn trong vòng sáng), `microbeDisc` ở Ghi chú hoạ sĩ (bỏ nấm men, tảo; chỉ một thẻ Chơi dùng vòng). Có chạm nhẹ vào câu "q3 và q4 có thể thêm hình khác theo ghi chú từng câu" ở mô tả `microbeDisc`: designer đọc lại cho khớp hình thật.

**D. Bài 06 `06-xep-nhom-vi-sinh-vat.md`** q4 `explanation_correct` (`06:452`): "Yes. Each group does its own job, from breaking down leaves to making oxygen and yoghurt." → "Yes. Each group does its own job, so microorganisms do many useful jobs." (câu hai 13 từ) · "Đúng rồi. Mỗi nhóm có việc riêng, từ phân huỷ lá tới làm ra ô-xi và sữa chua." → "Đúng rồi. Mỗi nhóm có việc riêng, nên vi sinh vật làm được nhiều việc có ích."

**E. Bài 07 `07-khoa-phan-loai.md`** câu đầu `read_p1` (`07:169`): "You can use yes-or-no questions to name a living thing." → "You can ask yes-or-no questions to name a living thing." (11 từ, 55 ký tự, đoạn không đổi độ dài) · "Em có thể dùng những câu hỏi có hay không để gọi tên một sinh vật." → "Em có thể hỏi những câu có hay không để gọi tên một sinh vật." Lý do: "ask" ↔ "asks" của ý 1 chỉ có lợi nếu máy ghép theo gốc từ; nếu ghép theo chữ nguyên thì vẫn 4 so 3 như cũ, không yếu đi, ý 2, 3 không đổi (không thêm chữ chung nào). Chưa chắc tăng; ghi vào đây để dev báo số máy sau khi chạy `--key-points`. Ghép dự kiến **[1,2,4]** không đổi. Không dùng "key" trong câu đầu để không nêu thuật ngữ trước khi định nghĩa (K3).

**F. `_topic.md` (Scientist)** dòng 145 (dòng chấm Mức bài 2: "Từ core vertebrate, warm-blooded, moist, amphibian"; `blowhole` bỏ) và 222 (Ranh giới › Trong chủ đề); `_topic.md:52` ("thở bằng phổi qua lỗ thở") là ghi chú người soạn, giữ.

**H. Bài 08 `08-tim-loai-moi.md` khối `### relative` (09/12, theo designer vòng 4: `read_p4` không quá 3 chỗ)**
- `image.brief`: "Dùng lại hình `read_p4`." → "Dùng lại hình `read_think_compare`."
- `image.alt.en`: "A tiger and a lion standing side by side" → "A blue beetle beside a row of similar beetles" (9 từ, y nguyên alt của `read_think_compare`); `image.alt.vi`: "Hổ và sư tử đứng cạnh nhau" → "Con bọ xanh lam bên hàng bọ trông gần giống" (y nguyên alt VI của `read_think_compare`).
- Giữ `example` ("The lion is a close relative of the tiger."): chữ không nói tới hình, nhưng nay ảnh là bọ, không còn hổ và sư tử; nếu designer/pm muốn khớp hẳn thì đổi sang câu bọ → pm quyết. Không đổi `id:`, `version`; dòng bảng số chỗ ảnh (`read_p4` 3 chỗ) đã đúng.
- pm đã quyết (09/12), `example` khối `relative`: "The lion is a close relative of the tiger." → "Scientists compare a new beetle with its close relatives." (9 từ); VI "Sư tử là họ hàng gần của hổ." → "Các nhà khoa học so con bọ mới với họ hàng gần của nó." (nháp AI)

**G. Discoverer *Đại dương* (không vào TTS):** `03-song-va-thuy-trieu.md:25` và `:122` sửa cho khớp vòng K15 (bỏ "nhắc bào mòn một ví dụ"); `_topic.md:310` cột Bài 3 bỏ "nhắc bào mòn một ví dụ". Không đổi chữ bé đọc.

**H. Ngoài lô:** `discoverer/nuoc-doi-dang/06-suong-may-va-giot-nuoc.md:336` `image.brief` → "Dùng lại hình `q2_salty` ở bài `anh-sang-bong-va-cau-vong/can-anh-sang-de-nhin-thay`. Từ khoá tìm ảnh (EN): salt crystals macro cubes"; dòng 620 "*Đại dương* bài 2 `crystal`" → "*Ánh sáng, bóng và cầu vồng* bài 1 `q2_salty`". Chỉ hai dòng này.

**Chuỗi đổi chữ bé nghe (để dev ước clip, EN mới / VI mới):** 02: ý 1; `read_p2` (cả đoạn, EN + VI); `read_p4` (EN; VI giữ); khối `amphibian` (ví dụ EN + VI; thêm `term` EN/VI); bỏ khối `blowhole` (clip cũ không dùng nữa). 03: w2 `feedback_false` (EN + VI); `read_p5` (EN, câu đầu); q1 `explanation_correct` (EN + VI). 05: q1 hint (EN + VI); `read_p1` (EN + VI). 06: q4 `explanation_correct` (EN + VI). 07: `read_p1` câu đầu (EN + VI). Alt (02, 03) không đọc thành tiếng nhưng có chữ mới.

**`[CẦN KIỂM]` mới:** không thêm khối mới; một dòng cập nhật ở `02:159` (bò sát đẻ trứng trên cạn; rùa biển lên bãi cát đẻ, một số rắn, thằn lằn đẻ con); `05:115` ("hàng triệu con" mỗi thìa đất, thấp hơn số đo một trăm triệu tới một tỉ).

**Chưa làm, → pm:** (1) designer vòng 4 yêu cầu sửa `08-tim-loai-moi.md` khối `### relative` (brief và alt trỏ `read_think_compare`); việc này ngoài danh sách file của vòng này nên tôi không sửa, cần giao lại (dev chạy `images check` sẽ báo lệch alt/brief). (2) `03` đoạn bốn K6 ("Snails have soft bodies and shells, but octopuses have no shell.") và `03` q4 lựa chọn nhiễu "sên": không nằm trong yêu cầu vòng này, giữ như tester ghi (nhẹ).

### ios-dev lô 6 (09/12)
(ios-dev 09/12; chung SK-148, kèm SK-146.) Chỉ sửa code test trong `apps/ios`. Không simulator, không `xcodebuild test`, không `simctl`. Không đụng 4 file chờ Duy (`PlayDragParts.swift`, `OneBasketSortStep.swift`, `SortStep.swift`, `BasketFlightTests.swift`), `content/`, `tools/`; chưa commit. Không thêm file nên không cần `xcodegen`.

**Grep `apps/ios`** (`Packages/SKKit/Tests`, `ScienceKidsTests`, `ScienceKidsUITests`, `.xcstrings`) theo slug chủ đề và 8 slug bài, khoá `why-we-group-and-classify-living-things`, bộ thẻ `variety_of_life`, và khoá/chữ đổi (`q4_sponge`, `q4_bat`, `q4_crab`, `q4_centipede`, `q4_slug`, `crustacean`, `mollusc`, `arrange_alga`, `arrange_yeast`, `arrange_sand`, `arrange_cow`, `blowhole`, `amphibian`, `warm_blooded`, `pollinate`, `hibernate`, `germinate`, `moult`, `arachnid`, `yeast`, `bacteria`…). **Không test nào ghi cứng chữ hay khoá đã đổi.** Chỗ chạm chủ đề chỉ ghi thứ không đổi: `ContentPackTests.swift:119–120` (slug, 8 bài), `SyllabusTests.swift:125` (khoá), `InfoPlistTests.swift:237–238` (`variety_of_life`, `set:` trong bài không đổi), `MaterialIconTests.swift:32` (vật liệu bài 1, 7 không đổi), `SK107ScientistTopic6UITests` (đọc gói).

**`KeyPointPicturesTests`** (`Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift`): tôi chạy lại `validate --key-points` (chỉ đọc) trên md sau vòng 4: 0 lỗi, 0 `key_point_picture`, 01 [2,4,5] · 02 [2,3,4] · 03 [1,3,5] · 04 [1,2,5] · 05 [1,3,5] · 06 [1,2,3] (không dòng) · 07 [1,2,4] · 08 [1,3,4], khớp 7 dòng `:803–809`. **Không đổi dòng nào**, chỉ thêm chú thích `:798–802` (ghi ba chỗ sát ngưỡng hơn ô kế 1 điểm: 01 ý 1, 05 ý 2, 07 ý 1).

**File test đổi:**
- `apps/ios/ScienceKidsUITests/SK107ScientistTopic6UITests.swift`:
  - `:57` `testLesson7WithExperimentToReward` và `:67` `testLesson8CapstoneAxisToReward`: `scientistToReward(…, shotPrefix: "sk107-l7"/"sk107-l8")` → `(…, shotPrefix: "sk147-l7"/"sk147-l8", checkRecap: true)`, thêm kiểm `words` không rỗng. Tổng kết so với gói: thẻ ý chính đúng chữ, đúng tập từ `word_list`, mục tiêu.
  - **Mới** `:78` `testLesson5RebuiltStackToReward`: bài 5 (dựng lại; `stack` có hình nền, thẻ `arrange_cow`, `arrange_sand` mới) chơi trọn tới Thưởng, có kiểm Tổng kết. Ảnh `sk147-l5-*`.
  - **Mới** `:88` `testEveryParagraphWithVIFits`: đo **40 đoạn** bật VI (gap ≥ 0), cách của SK-143 (`PackPlay.expectEveryParagraphFits`). Ảnh `sk147-fit-*`, tóm tắt `sk147-fit-summary`.
  - Chú thích đầu file thêm mục SK-147.
- `apps/ios/Packages/SKKit/Tests/ContentModelTests/SyllabusTests.swift` (SK-146): đọc lại, không sửa. Không thấy lỗi biên dịch; build dưới đây biên dịch file này sạch.

**Fit, đoạn nên xem trước** (đếm lại bằng `para.ts` của dev trên md hiện tại; NFC, bỏ `**`/`{key}`; không đoạn > 245): 06 p2 245 / 239 · 02 p5 239 / 238 · 01 p5 236 / 238 · 06 p4 236 / 239 · 01 p1 232 / 241 · 07 p5 237 / 234. Lô SK-143: đoạn dài nhất 245 / 244, gap nhỏ nhất 30,3 pt; lô này không dài hơn, nên mong mọi đoạn xanh.

**Compile (một lần, 09/12):** `pgrep -fl "cli.ts|content-cli|xcodebuild"` rỗng, swap free 1,69 GB, không máy nào boot. Từ `apps/ios`: `xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'generic/platform=iOS Simulator' -derivedDataPath build/DerivedData` → **`** TEST BUILD SUCCEEDED **`**, exit 0, 0 `error:`, không cảnh báo ở 4 file test đã đổi (log `apps/ios/build/sk147-148-compile.log`). Bản này nhúng gói cũ (`pack-split/bundle`, 6562 file) nên **không** thay cho build của tester sau `tts`/`build`. Sau build tôi chỉ sửa chú thích ở `QuizWaveOneTests.swift`.

**Lệnh cho tester (một lượt chung SK-146 + SK-147 + SK-148, chỉ iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`):**

*Trước khi chạy:*
1. Dev đã `tts` và `build` xong (phẳng + `--split`); `pgrep -fl "content-cli|cli.ts"` rỗng.
2. `sysctl vm.swapusage`: free < 0,5 GB thì hoãn, ghi nợ "chưa chạy simulator".
3. Build một lần, từ `apps/ios` (phải sau khi dev build gói, vì app nhúng `content/.build/pack-split/bundle`):
```
xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -derivedDataPath build/DerivedData 2>&1 | tee build/sk147-148-build.log
```
   Mong `** TEST BUILD SUCCEEDED **` và dòng "Content pack embedded from …/pack-split/bundle". Đỏ biên dịch thì trả về ios-dev.
4. `xcrun simctl boot 3E0435D8-0B03-460B-B11D-6C953E81D0EA`; có tool simulator thì bấm VOLUME_DOWN 20 lần.

*Lệnh test (từ `apps/ios`):*
```
TEST_RUNNER_SK_MUTE_AUDIO=1 \
TEST_RUNNER_SK116_TOPICS=why-we-group-and-classify-living-things,new-oceans \
xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -derivedDataPath build/DerivedData -resultBundlePath build/sk147-148.xcresult \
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
  -only-testing:ScienceKidsTests/OnboardingModelTests \
  -only-testing:ScienceKidsTests/AppModelTests \
  -only-testing:ScienceKidsTests/BundledContentTests \
  -only-testing:ScienceKidsTests/ContentTextTests \
  -only-testing:ScienceKidsTests/ArtTests \
  -only-testing:ScienceKidsTests/InfoPlistTests \
  -only-testing:ScienceKidsTests/MaterialIconTests \
  -only-testing:ScienceKidsUITests/SK107ScientistTopic6UITests \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testOceansLesson8RowToReward \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testEveryLessonOfBothTopicsOpensItsPlay \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testEveryScientistBoard \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testEveryDiscovererBoard \
  2>&1 | tee build/sk147-148.log
```
Năm suite `OnboardingModelTests`, `AppModelTests`, `BundledContentTests`, `ContentTextTests`, `ArtTests` là cả file `OnboardingTests.swift` (SK-148 yêu cầu chạy; dòng 523–526 nằm trong `BundledContentTests.packLessonsTakeTheirSlots`). Xong thì `xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA`; không `shutdown all`, không đụng iPhone 16 Pro.

*Thời lượng ước:* build 1–5 phút; unit ~5 phút; SK107 5 test ~12 phút (bản đồ ~40 s, bài 7 có thí nghiệm ~150 s, bài 5, 8 mỗi bài ~110 s, 40 đoạn ~290 s); SK117 2 test ~6 phút (bài 8 ~110 s, mở Chơi 15 bài); SK116 2 test ~8 phút (8 bảng Scientist, 5 bảng Discoverer). **Tổng ≈ 30–35 phút.**

*Cách đọc kết quả:*
1. Dòng cuối log phải là `** TEST EXECUTE SUCCEEDED **` (exit của `tee` không phản ánh kết quả).
2. `grep -E '^(✔|✘) Suite (KeyPointPictures|Recap|SeededOrder|OrderLock|PlayPack|WordFitLayout|PackVoice|ArrangeFit|ArrangePack|ContentPack|LessonCovers|Syllabus|OnboardingModel|AppModel|BundledContent|ContentText|Art|InfoPlist|MaterialIcon)Tests ' build/sk147-148.log` phải ra 19 dòng ✔. `SyllabusTests` là phần SK-146 (lượt SK-143 đỏ `oakYearOfEachTopic`, `rocksAndSoilsCarriesTheWrittenLessons`; nay phải xanh).
3. `grep 'DOES NOT FIT' build/sk147-148.log` phải rỗng; `grep -A6 'SK102 fit summary' build/sk147-148.log` dòng đầu ghi "40 paragraphs". Ghi 5 đoạn chặt nhất (bài, đoạn, EN/VI, gap) vào Thảo luận. Đỏ ở đây là lỗi nội dung: content-editor rút đoạn, rồi TTS và build lại.
4. `grep -E 'SK116 sweep|SK116 CUT' build/sk147-148.log`: mong `scientist: 8 boards … 0 problems` và `discoverer: 5 boards … 0 problems` (*Đại dương* bài 02, 03, 05, 06, 08; bài 01, 04, 07 là giỏ). Ra 67 hay 48 bảng là env không tới runner: dừng, báo ios-dev.
5. Test chơi trọn đỏ ở thẻ ý chính hay tập từ Tổng kết: chép nguyên thông báo, báo ios-dev (có thể là gói chưa build lại sau vòng 4).
6. Xem bằng mắt ảnh `sk147-l5-02-play` (bảng `stack`, thẻ bò và hạt cát mới, nền chỉ dải cuối là vòng kính) và `sk147-l5-06-recap1`.

**Chưa chắc:** test mới/đã đổi mới qua biên dịch, chưa chạy lần nào. Bảng ghép mới kiểm trên md; `designerTableOnThePack` kiểm lại trên gói. Nếu content-editor còn sửa ý chính hay câu đầu đoạn (bài 02 ý 1, đoạn 2) sau lúc tôi chạy `--key-points`, cần chạy lại `--key-points` và đếm ký tự trước lượt máy; đổi ô ghép thì báo ios-dev.

### dev pha A3 + B1 + B2 (09/12; swap đầu lượt B1 free 0,56 GB, cuối lượt B2 13,78 GB used / free 1,58 GB; chung SK-147, SK-148; `pgrep xcodebuild` rỗng)
- **A3 (chép từ báo cáo trước):** id `amphibian` 9f86eb47-9309-4405-a71f-f000feb8b8c1, `-id` blowhole 3beda0a6-25ac-4138-9920-45af3bcb5346; `validate` toàn kho 0 lỗi 771 cảnh báo, không mã mới; `--key-points` khớp bảng, 0 hoà; `terms` Sci 02 = 4, 03 = 4, vượt trần Sci 12 -> 11, Disc 18 -> 16, ngoài lô tăng 0; đoạn <= 245 ký tự; `images check` Sci reused 0.
- **B1 TTS** (một script tách phiên `post3/run-tts.sh`, import -> EN -> VI trên đầu ra EN, `--no-review`; lượt trước chết giữa EN nên chạy lại, cache giữ clip):
  - EN: 939 clip khác nhau, **111 clip mới**, dùng lại 828; 3 phút 20 s, exit 0. Báo cáo `content/.audio/report-da-dang-su-song-01_02_03_04_05_06_07_08.json`.
  - VI: 936 clip khác nhau, **128 clip mới**, dùng lại 808; 78 phút 37 s (tự kiểm 73 phút), exit 0. Tự kiểm 929 clip: đánh dấu lần đầu 107, đổi seed 23, **còn cờ 80 trong cả chủ đề** (80 `asr`, 0 `long_pause`); **trong 128 clip mới còn 15 cờ `asr`**, 0 `long_pause`. Báo cáo `content/.audio/report-da-dang-su-song-01_02_03_04_05_06_07_08-vi.json`. 0 cảnh báo chuẩn hoá.
  - 15 cờ ở clip mới (file:khoá, máy nghe ra): 01 p0 "Trái Đất có rất nhiều sự sống…" (máy không ra chữ nào, nên nghe tay đầu tiên); 01 p1 "lông mao" -> "lông mau" (cả 01 quiz/0 explanation_correct và explanation_wrong); 02 p1, p2 (đoạn dài, "vảy" -> "vẫy"); 02 quiz/1 correct ("vảy", "trăn" -> "chăn"); 04 p1 (cây lá kim, "vảy"), 04 p2 ("dương xỉ" -> "dương sỉ", "li ti" -> "ly ti"), 04 stop_and_think "Từ những chấm li ti dưới lá"; 06 p1 ("xác" -> "sát"), 06 quiz/4 correct ("chất đống" -> "chất đóng"), 06 quiz/5 correct ("tảo" -> "tạo", "ô-xi" -> "oxy"); 08 p1 (sao la, mang lớn, Pa-pua Niu Ghi-nê) và 08 p3 (tên khoa học "Pan te ra ti gơ rít", đã viết phiên âm). Đa số là máy nghe lệch ở từ hay gặp (vảy, lông mao, tảo, li ti), chưa chắc là đọc sai; nên nghe tay: 01 p0, 08 p1, 08 p3, 04 p2.
  - Cờ cũ cùng chủ đề (clip dùng lại, 65 cờ): giun đất ("dung đất"), bọ cuộn, "Chồn ô lin ghi tô", "thằng lằn", "lông mao", "vi sinh vật" (nghe "vì"), "tí hon", "dơi"...; trùng loại cờ đã nghe tay ở các lô trước.
- **B2:**
  - `ids` 0 id mới (273 file); `validate` toàn kho **0 lỗi**; `images fetch` hai thư mục lô (16 file): 269 ảnh, **1 tải mới**, 0 lỗi, 5 hình tự vẽ xử lý mới, 1 hình ghép xử lý mới; `images fetch` cả kho (237 file, 2636 ảnh): 0 tải mới, 0 lỗi (sau sửa dưới đây).
  - **Lỗi chặn build, đã sửa 1 dòng:** `content/images/scientist/trai-dat-dang-nong-len/rung-va-bien-giu-carbon.json` (SK-110, đã commit) chép nguyên hình ghép `explore_two_kinds` của `discoverer/dai-duong/sinh-vat-phu-du.json`, mà SK-148 đổi `title` hình đó từ "magnified many times" thành "made many times bigger" (đổi từ khó cho Discoverer); `images fetch` báo "cùng file ghép nhưng khác title" và `build` từ chối (ảnh `w2` của bài 08 Trái Đất nóng lên). Tôi đổi đúng `title` của mục `w2` trong file Sci cho khớp (không đổi thành phần, crop, giấy phép). -> designer: biết có hai nơi chép nguyên; đổi title ở một nơi thì đổi nơi kia.
  - **Build** (`--min-app-version 0.4.0 --require-lang en,vi`, 273 file đầu ra `tts`): phẳng `--out content/.build/pack` **exit 0** (61 s); `--split --out content/.build/pack-split` **exit 0** (42 s); `publish --dry-run --out-dir content/.build/r2-dryrun --pack content/.build/pack-split` **exit 0** (54867 file, 480,3 MB, 0 upload, 32 s). `check-pack.sh` phẳng (`CHECK_PACK_IMAGE_COUNT=5647`) **exit 0** (19 phút 15 s); `check-pack.sh content/.build/pack-split/remote` **exit 0** (28 phút 39 s); `check-bundle.sh content/.build/pack-split` **exit 0** (5 phút 44 s; 6561 file, 86 412 KB, 0 chủ đề tải về lọt vào bundle).
  - **`content_version`:** phẳng `aeb8a949a3d1` -> **`1fdd0c5611d2`**; tách (bundle = remote) `1d69e08a6037` -> **`8ec494e7dedd`**. `version` chủ đề: `da-dang-su-song` -> **`f602ac345dec`**, `dai-duong` -> **`d0c4f56253f8`**. 34 chủ đề, 239 bài. Asset 54798 (audio en 24366, vi 24785, image 5647); WebP 5649 -> 5647. 58 Image chưa có ảnh (app vẽ hình giữ chỗ), 1129 cảnh báo build (`image_reused`, `arrange_label_long`...; không chặn).
  - **Chủ đề đóng sẵn không đổi `version`:** `goi-ten-va-nhom-dong-vat` e83cbe781a80, `be-mat-trai-dat` 66d2c8c5b181, `khung-long` 393f11cbc343, `he-mat-troi-va-trong-luc` 9716dcd053fc, `he-mat-troi` db29c6a5a17d, `vong-doi-va-sinh-san` 275d574c27ba (hai chủ đề lô 5 giữ nguyên).
  - **Cho ios-dev/tester:** bundle `content/.build/pack-split/bundle` (`8ec494e7dedd`), gói phẳng `content/.build/pack` (`1fdd0c5611d2`); `da-dang-su-song` và `dai-duong` không đóng sẵn trong bundle nên test chơi đọc `content/.build/pack`. Không đổi cấu trúc gói, key, chữ ký. Không commit, không R2.
  - **File git theo dõi đổi do B1-B2:** `tools/content-cli/tts-vi/variants.json` (chung SK-148; diff còn lẫn biến thể của các lô trước chưa commit), `content/images/scientist/trai-dat-dang-nong-len/rung-va-bien-giu-carbon.json` (1 dòng title, nói trên). `content/.build`, `content/.audio`, `content/.images` ngoài git.

### tester nghiệm thu (09/12)
Cùng một lượt máy với SK-146, SK-148 (iPhone 16 `3E0435D8`, swap boot free 755 MB, xong free 1275 MB, cờ SK-113, log `apps/ios/build/sk147-148.log`; đã `simctl shutdown`).

**Soát chữ vòng 4 (đọc file, trước máy): không lỗi nặng.** Bài 02: ý 1 mới không thuật ngữ, đoạn 2 tả ếch rồi mới gọi `amphibians`, tả rắn rồi mới `reptiles`; không còn `blowhole` ở chữ bé đọc, Quiz, Khởi động (chỉ ở dòng `>`); khối `amphibian` mới, `blowhole` bỏ, `new_words` version 2 (`term_keys: vertebrate, warm_blooded, moist, amphibian`). Bài 03 `feedback_false` cá heo, lead đoạn 5 đúng 12 từ, q1 có lý do, dòng `> Soát K16`. Bài 05 hint q1, "millions of them" có mốc "a spoonful of soil". 06 q4, 07 lead, 08 khối `relative` (id cũ `2dc663ea` giữ, ví dụ con bọ), `nuoc-doi-dang/06`, `_topic.md:310` đúng. Luật bài vi sinh vật (05, 06): grep chữ cấm (dangerous, kill, dirty, bệnh, thuốc, rửa, thiu…) không trúng chữ bé đọc; "harm" chỉ một câu ở 06:199 đứng cạnh "Most … harmless"; không virus, không tên bệnh.
Góp ý nhẹ (không chặn): `moist` vẫn in đậm và có khối từ vựng nên đọc như thuật ngữ (K14 thật có thể 5); 03 `w2` `feedback_false` "like a whale" và 05 `w1` hint "biggest whale" nhắc cá voi mà đoạn đọc của bài đó không nói (là câu ôn, nhẹ).

**Kết quả đo:**
- `validate` toàn kho 0 lỗi · 771 cảnh báo; `key_point_picture` 0 ở chủ đề; `rubric_term_ceiling` chỉ bài 01 (máy 5, thật 4, pm nhận). `KeyPointPicturesTests` ✔.
- Suite swift-testing 19/19 ✔ (`SyllabusTests` 6/6, `BundledContentTests`, `ContentPackTests` 53,6 s, `InfoPlistTests`, `OnboardingModelTests`…).
- `SK107ScientistTopic6UITests` **4/5**: ✔ `testTopicOnTheMapEightLessonsInOrder` (24 s), `testLesson5RebuiltStackToReward` (105 s), `testLesson7WithExperimentToReward` (137 s), `testLesson8CapstoneAxisToReward` (122 s); **✘ `testEveryParagraphWithVIFits`** (285 s).
- SK116: `scientist: 8 boards, 76 names measured, 0 problems, 0 names cut` ✔ (`testEveryScientistBoard` 246 s).
- **Lỗi (nặng, chặn commit): bài 06 đoạn 2 không vừa màn iPhone 16 khi bật VI.** `SK102 fit … why-we-group-and-classify-living-things lesson 6 paragraph 2 (EN 245 / VI 239 chars) + VI: card 164–748, subtitle bottom 730, bottom row top 745, gap 14.7 pt, DOES NOT FIT` → `SK107ScientistTopic6UITests.swift:89 failed - needs a scroll at the default text size`. Thẻ đoạn kéo xuống 748, vượt đáy hàng nút (745) 3 pt; phụ đề thấp hơn 16 pt so với các đoạn khác (714). 39 đoạn còn lại vừa, chặt nhất gap 30,3 pt (01 đoạn 1, 01 đoạn 5, 02 đoạn 5, 03 đoạn 2, 07 đoạn 1, 2, 5). Mong đợi: gap ≥ 30,3 như các đoạn khác (hay ít nhất không "needs a scroll"); thực tế: 14,7 pt kèm DOES NOT FIT. Đoạn: `content/scientist/da-dang-su-song/06-xep-nhom-vi-sinh-vat.md` `#### paragraph read_p2` (EN 245: "Bacteria and fungi break down dead things, returning nutrients to the soil. When a leaf falls, **mould** threads spread through it. Bacteria feed on it too. Then they **decompose** the leaf into humus. Without them, dead leaves would pile up everywhere."). Người sửa: **content-editor** rút đoạn (đề xuất ≤ 225 ký tự EN, bỏ một câu hoặc rút câu đầu, ví dụ bỏ "returning nutrients to the soil"), rồi dev chạy lại `ids`/validate/TTS/build, ios-dev (hoặc tester) chạy lại `testEveryParagraphWithVIFits`. Vòng 1/3.
- Mục ticket "gap ≥ 0" lệch với test: test đỏ khi thẻ tràn đáy hàng nút (cần cuộn), không chỉ khi gap < 0 ; ios-dev ghi lại ngưỡng cho rõ.
Kết luận: **chưa đạt**: 8/10 mục đánh [x] (mục test iOS chưa đạt, mục `[CẦN KIỂM]` pm). **Không commit SK-147** vòng này.

### content-editor vòng 5 (09/12, nháp AI)
Sửa lỗi chặn fit bài 06 `read_p2` (`06-xep-nhom-vi-sinh-vat.md`). Chỉ đổi đoạn này và một dòng ghi chú `>` (số ký tự); không đổi `id:`, `version`, ảnh.

- **EN cũ (245):** "Bacteria and fungi break down dead things, returning nutrients to the soil. When a leaf falls, **mould** threads spread through it. Bacteria feed on it too. Then they **decompose** the leaf into humus. Without them, dead leaves would pile up everywhere."
- **EN mới (221 ký tự, bỏ `**`):** "Bacteria and fungi break down dead things, returning nutrients to the soil. When a leaf falls, **mould** threads and bacteria spread through it. Then they **decompose** the leaf into humus. Without them, dead leaves would pile up."
- **VI cũ (239):** "Vi khuẩn và nấm làm xác sinh vật mục ra, trả chất dinh dưỡng về cho đất. Khi một chiếc lá rụng, sợi nấm mốc lan khắp chiếc lá. Vi khuẩn cũng ăn chiếc lá. Rồi chúng phân huỷ chiếc lá thành mùn. Không có chúng, lá rụng sẽ chất đống khắp nơi."
- **VI mới (219 ký tự):** "Vi khuẩn và nấm làm xác sinh vật mục ra, trả chất dinh dưỡng về cho đất. Khi một chiếc lá rụng, sợi nấm mốc và vi khuẩn lan khắp chiếc lá. Rồi chúng phân huỷ chiếc lá thành mùn. Không có chúng, lá rụng sẽ chất đống."
- **Số từ EN từng câu:** 12 · 11 · 7 · 7 (câu một và câu hai giữ ≤ 12). Số ký tự EN: 75 · 64 · 40 · 39 (cộng ba dấu cách = 221). VI: 73 · 67 · 39 · 37 (cộng ba dấu cách = 219). Đếm tay; máy đếm lại khi `validate`.
- **Giữ:** câu đầu EN và VI nguyên chữ; `**mould**`, `**decompose**` (mould vẫn được tả "threads … spread through it" trước khi `decompose` xuất hiện, K3); VI không `**`. Đổi: gộp "vi khuẩn" vào chủ ngữ câu hai (nên "They" ở câu ba nay chỉ rõ nấm mốc và vi khuẩn), bỏ câu "Bacteria feed on it too.", bỏ "everywhere" / "khắp nơi" ở câu cuối.
- **K10 đã rà (Quiz, Khởi động, Chơi, Câu hỏi mở, think):** không câu nào dựa vào câu "Bacteria feed on it too" hay chữ "everywhere"; ý "vi khuẩn ăn lá" còn nguyên ở câu hai (spread through it) và ở Chơi `arrange_decompose` / `arrange_mould`. q5 chỉ cần "pile up" và "nutrients", vẫn có trong đoạn. Ba hình `think` ("Big animals eat every leaf") vẫn được đoạn hai trả lời. Không có chỗ nào mất chỗ dựa.
- Ghi chú `>` dòng 130 cập nhật số ký tự đoạn hai (241 → 221 EN, 232 → 219 VI). Bản ghi cũ ở dòng 36 giữ (lịch sử).
- Việc kế: dev chạy lại `ids`/validate/TTS (đoạn hai đổi chữ nên audio EN và VI cần sinh lại), rồi chạy lại `testEveryParagraphWithVIFits`.

### dev vòng 5 (09/12; swap đầu lượt used 13 893 MB / free 1467 MB, cuối used 14 266 MB / free 1094 MB; `pgrep xcodebuild` rỗng trước TTS và cuối)
Chạy lại pipeline cho `read_p2` bài 06 (content-editor vòng 5). Script/log: `scratchpad/sk147-149/post4/` (`run.sh`, `progress.txt`, `validate-all.txt`, `tts-en.log`, `tts-vi.log`) và `scratchpad/sk147-149/b2/` (build, check-pack).
- **validate** `--min-app-version 0.4.0` toàn kho: **0 lỗi · 771 cảnh báo**, bảng mã cảnh báo giống hệt lượt trước (không mã mới). `--key-points` chủ đề: 06 vẫn ý 1 -> ô 1, ý 2 -> ô 2, ý 3 -> ô 3, không hoà. `ids`: 0 id mới.
- **Ký tự máy** (`para.ts`, bỏ `**`): 06 đoạn 2 **EN 222, VI 215** (đếm tay 221 / 219; máy VI ít hơn tay 4); cả chủ đề không đoạn nào > 245 (lớn nhất EN 240, VI 240). `terms` bài 06 không đổi: K14 máy 2 (decompose, yeast).
- **TTS** (một script, `import` -> EN -> VI trên đầu ra EN, `--no-review`): EN **1 clip mới** (14,3 s, 7 s chạy, exit 0), 938 dùng lại. VI **1 clip mới** (16,7 s, 2 phút 22 s, exit 0), 935 dùng lại; tự kiểm 929 clip, đổi seed 0, còn cờ 80 cả chủ đề (như trước). **Clip mới bị cờ `asr`** (thử thêm 4 seed vẫn giữ biến thể 0; máy nghe "xác" -> "sát", "mùn" -> "mùng", "chất đống" -> "chất đóng"; cùng loại lệch như 06 p1/q4 đã ghi ở B1) -> nên nghe tay 06 p2 VI. 0 cảnh báo chuẩn hoá.
- **Build** `--min-app-version 0.4.0 --require-lang en,vi` (273 file): phẳng exit 0 (44 s); `--split` exit 0 (49 s); `publish --dry-run` exit 0 (54867 file, 480,3 MB, 0 upload); `check-pack.sh` phẳng (`CHECK_PACK_IMAGE_COUNT=5647`) exit 0 (19 phút 55 s); `check-pack.sh pack-split/remote` exit 0 (31 phút 10 s); `check-bundle.sh` exit 0 (6 phút 11 s; 0 chủ đề tải về lọt vào bundle, bundle 86 412 KB).
- **`content_version`:** phẳng `1fdd0c5611d2` -> **`44f9b2226d69`**; tách `8ec494e7dedd` -> **`0da566c33437`**. `version` chủ đề `da-dang-su-song` `f602ac345dec` -> **`e105dcb97e49`**; `dai-duong` không đổi `d0c4f56253f8`.
- **Lưu ý script:** lần đầu `build` exit 1 vì chạy `b2.sh` bằng `sh` (`$files` mảng chỉ lấy phần tử đầu); chạy lại bằng `zsh` thì đạt. Không phải lỗi nội dung.
- **File git theo dõi đổi thêm:** không có (`variants.json` không đổi lượt này, vì đổi seed 0; diff còn lại là của các lô trước). `content/.build`, `content/.audio` ngoài git. Không commit, không R2, không đổi `content/**/*.md`, `apps/ios`.
- **Cho tester/ios-dev:** gói phẳng `content/.build/pack` (`44f9b2226d69`), bundle `content/.build/pack-split/bundle` (`0da566c33437`); chạy lại `testEveryParagraphWithVIFits` (đọc gói phẳng cho `da-dang-su-song`).

### tester nghiệm thu vòng 2 (09/12)

**Đạt.** Lỗi chặn vòng 1 (`06` đoạn 2 tràn hàng nút) đã hết.

- **Đọc diff `06`:** K1 đạt (đoạn hai còn EN 222 / VI 215 ký tự; câu đầu đoạn giữ nguyên, ghép ý 2 không đổi). K3 đạt: "break down" (EN) / "làm xác sinh vật mục ra" tả việc trước, rồi "**decompose**" xuất hiện ở câu sau; `mould` có vocab "Mould is a fungus" và đoạn đứng cạnh "fungi". K10 đạt: quiz và Chơi vẫn có chỗ dựa (q1 nấm men, q3 gỗ mục, q5 lá chất đống nhắc lại "Without them"; hai chữ in đậm vẫn có). Luật vi sinh vật đạt: "gây bệnh" chỉ một câu ở đoạn năm, liền sau "Most microorganisms are harmless, and many are helpful"; không còn germs, ill, mầm bệnh trong chữ trẻ đọc. Song ngữ cùng ý ở mọi câu đổi (không câu nào lệch ý). Góp ý nhẹ: "mould threads and bacteria" khiến "mould" chưa được gọi là nấm ngay trong đoạn, nhưng câu trước có "fungi" và vocab bù.
- **Simulator (một lượt, chỉ iPhone 16 `3E0435D8`):** swap free trước build 1242,7 MB, trước boot 1152,1 MB, sau khi xong 1207,6 MB. `pgrep` rỗng. `build-for-testing` exit 0, nhúng `pack-split/bundle` 6562 file. `test-without-building` exit 0, `** TEST EXECUTE SUCCEEDED **`; shutdown đúng máy, không máy nào còn boot.
  - `SK107ScientistTopic6UITests/testEveryParagraphWithVIFits`: passed (280,7 s); 40 đoạn, 0 dòng `DOES NOT FIT`; min gap 30,3 pt (bài 01 đoạn 1, 5; bài 02 đoạn 5; bài 03 đoạn 2; bài 07 đoạn 1, 2, 5); **bài 06 đoạn 2: EN 222 / VI 215, gap 58,0 pt** (vòng 1: 14,7 pt, tràn).
  - `ContentPackTests` 16 test passed; `KeyPointPicturesTests` 2 test passed; `BundledContentTests` 11 test passed.
- Log: `apps/ios/build/sk147-r2-build.log`, `apps/ios/build/sk147-r2-test.log`, `apps/ios/build/sk147-r2.xcresult`.

### content-editor 09/12 (nợ lô 6, nháp AI)

Ba việc, chỉ bằng chữ; không ảnh mới, không đổi Chơi, không đổi `id:`. Số là đếm tay (không có Bash); dev/tester đếm lại.

1. **`03` w2 `feedback_false`** (`03-dong-vat-khong-xuong-song.md` dòng 120–121). Bài được trỏ `da-dang-su-song/dong-vat-co-xuong-song` không nói cá voi trong phần Đọc (đoạn 4 chỉ nói cá heo có vây, sống ở biển, thở không khí, là thú) nên đổi chữ sang cá heo.
   - EN cũ "A dolphin has fins, but it breathes air, like a whale." → mới "A dolphin has fins and lives in the sea, but it breathes air. So it is a mammal." (12 + 5 từ).
   - VI cũ "Cá heo có vây, nhưng nó thở không khí, như cá voi." → mới "Cá heo có vây và sống ở biển, nhưng nó thở không khí. Vì vậy cá heo là thú."
   - Thêm dòng `> dựa trên … đoạn 4`. `version` w2 giữ 1 (cùng nghĩa, chỉ đổi chữ).
2. **`05` w1 hint** "biggest whale": bài được trỏ `dai-duong/sinh-vat-phu-du` có đúng câu "Many sea animals eat plankton, even the biggest whale." (ý chính 3, ô Học 3, câu q6). Không đổi chữ; chỉ thêm dòng `> dựa trên bài dai-duong/sinh-vat-phu-du ô Học 3` (`05-vi-sinh-vat.md` sau dòng 65). `version` giữ.
3. **`03` q4 lựa chọn nhiễu "sên"**: ảnh `q4_slug` là sên trần không vỏ nên không đổi nhãn sang con vật khác được; thêm ví dụ vào đoạn thì đoạn bốn vượt trần. Chọn cách thứ ba: trong đoạn bốn (`read_p4`, dòng 193–194) thay "octopuses" bằng "slugs" (octopus chỉ xuất hiện ở đoạn này, không câu nào hỏi tới).
   - EN cũ "Snails have soft bodies and shells, but octopuses have no shell." → mới "…but slugs have no shell."
   - VI cũ "Ốc có thân mềm và vỏ, còn bạch tuộc không có vỏ." → mới "Ốc có thân mềm và vỏ, còn sên không có vỏ."
   - Ký tự đoạn bốn: EN khoảng 237 → **233**; VI khoảng 234 → **228** (cả hai ≤ 235; ghi chú cũ ghi EN 242 theo cách đếm khác, dev đếm lại bằng máy). K15: vẫn 4 con vật, không thêm sự kiện mới. Câu dài nhất vẫn 11 từ.
   - Ảnh đoạn bốn (ốc sên có vỏ) và ảnh `q4_slug` giữ nguyên. `q4` giữ `version: 2` (đã tăng ở lô 6; lựa chọn q4 không đổi, chữ đoạn đổi). `read` giữ `version: 1`.
   - Dòng `> Ghi chú` cũ ở `03` đoạn bốn đã thêm một dòng "Nợ lô 6". Còn chữ "bạch tuộc"/"octopus" ở ghi chú nội bộ (dòng 23, 128, 199) là ghi chú soạn, không phải chữ bé đọc; không sửa.

**Nợ còn lại:** không. **Chuỗi cần TTS lại:** `03` w2 `feedback_false` (EN + VI); `03` đoạn `read_p4` (EN + VI). `05` w1 không đổi chữ. Dev chạy lại `validate --key-points`, `terms` chủ đề (K14 `03` giữ 4; không từ mới) và đếm ký tự đoạn `03` p4.

### tester 09/12 (nợ lô 6)

Kiểm ba sửa của content-editor (lượt "nợ lô 6") bằng `git diff` hai file và đọc bài được trỏ; chạy `content-cli validate --key-points` và `terms` chủ đề (chỉ đọc), không `tts`/`build`/simulator, không sửa `content/`.

**Kết luận: đạt cả ba; không tạo lỗi K mới.** `validate` chủ đề: 0 lỗi, 14 cảnh báo (cùng loại với trước: `md_needs_check`, `rubric_term_ceiling` 01 · 05 · 08, `rubric_lead_sentence` 04 · 06; không cảnh báo mới ở `03`, `05`, không `read_paragraph_chars`, không `age_words_en`); `--key-points` không `key_point_picture`; `terms`: `03` K14 máy 4 (trần 4, `slugs` chỉ vào "từ lạ khác", không tính), `05` giữ 5 như trước lượt này (không do sửa).

1. **`03` w2 `feedback_false` (`03-dong-vat-khong-xuong-song.md:120–121`): đạt.** Bài được trỏ `02-dong-vat-co-xuong-song.md` `read_p4` (dòng 186) có đúng chuỗi "It has fins and lives in the sea. But it breathes air… So a dolphin is a mammal." nên "fins", "lives in the sea", "breathes air", "mammal" đều là điều bài đó đã nói; "whale" đã bỏ; có "So" (K13); khớp ảnh w2 (cá heo thở qua lỗ thở). VI cùng ý ("Vì vậy cá heo là thú"). Dòng `> dựa trên … đoạn 4` có. Nhẹ: dòng `>` ghi "Câu một 12 từ" nhưng đếm được **13** từ ("A dolphin has fins and lives in the sea, but it breathes air."); không cảnh báo máy, nên chỉ sửa số ghi hoặc tách thành hai câu.
2. **`03` `read_p4` "slugs" thay "octopuses" (dòng 194–195): đạt.** EN 233 / VI 209 ký tự (đếm lại bằng script, bỏ `**`; ≤ 245, máy không báo); câu dài nhất 11 từ; vẫn 4 con vật (giun, ốc, sứa, sao biển) nên K15 giữ; ý nhóm thân mềm không mất (ốc có vỏ, sên không vỏ vẫn là hai thân mềm); ảnh đoạn (ốc sên có vỏ, `alt` "A snail with its shell") khớp câu "Snails have soft bodies and shells"; lựa chọn nhiễu `q4_slug` ("Slug", ảnh sên trần, dòng 470–478) nay có chỗ dựa trong đoạn đọc, K10 và K11 đạt. `version` đúng: `read` 1, w2 1, `q4` 2, không đổi so HEAD (chỉ đổi chữ ví dụ, không đổi đáp án/lựa chọn; pm xác nhận nếu muốn tăng `read`). Góp ý nhẹ VI: "sên" đứng một mình (dòng 195) dễ bị đọc là "ốc sên" (chính alt ảnh đoạn dòng 198 gọi con ốc là "ốc sên"), trái với "không có vỏ"; nên "sên trần" ở đoạn và ở `q4_slug` (dòng 475).
3. **`05` w1 hint "biggest whale" (dòng 65–66): đạt.** `dai-duong/08-sinh-vat-phu-du.md` ô Food for many (`:233`) và ý chính ba (`:32`) có đúng "Many sea animals eat plankton, even the biggest whale."; dòng `> dựa trên` có. Nhẹ: dòng ghi "ô Học 3" nhưng ô đó là ô thứ **5** của bài (nhãn Food for many; "3" là số của ý chính); sửa thành "ô Food for many". Hint không lộ đáp án (Đúng của câu "tí hon trôi theo nước biển").

**Chuỗi cần TTS lại (xác nhận):** `03` w2 `feedback_false` EN + VI; `03` `read_p4` EN + VI. `05` w1 không đổi chữ, không TTS.

### content-editor 09/12 (nợ lô 6, vòng 2, nháp AI)
Không chạy lệnh (không có Bash). Không commit. Sửa ba chỗ nhẹ tester nêu:
- `03-dong-vat-khong-xuong-song.md` `read_p4` VI (dòng 195): "còn sên không có vỏ" → "còn sên trần không có vỏ" (VI khoảng 214 ký tự, ≤ 235). EN giữ.
- `03` `q4_slug` `label.vi` (dòng 475): "Con sên" → "Con sên trần".
- `03` dòng `>` w2 (dòng 122): số từ câu một sửa 12 → 13 (≤ 15 Scientist), câu hai 5.
- `05-vi-sinh-vat.md` dòng `>` w1 (dòng 66): "ô Học 3" → "ô Food for many".
`version`: không đổi (chữ cùng nghĩa). **Cần TTS lại:** `03` `read_p4` VI; `03` `q4_slug` `label.vi` VI. Không chuỗi EN nào đổi.

### content-editor vòng 4 (09/12, nháp AI) — trả lời hai nhẹ của mục tester dưới
Đã làm ở `da-dang-su-song/03-dong-vat-khong-xuong-song.md`: `q4_slug` `feedback.vi` "Con sên trần mềm khắp người…"; đoạn 4 tách câu "but" thành "Snails have soft bodies and shells. Slugs have no shell." (EN khoảng 229, VI khoảng 210) và sửa dòng `>` (câu dài nhất là câu một, chín từ). `version` không đổi. Cần TTS lại `read_p4` (EN + VI) và `q4_slug` feedback VI. Chi tiết ở SK-151 Thảo luận `### content-editor vòng 4`.

### tester 09/12 (nợ lô 6, đọc lại sau vòng 2)
(tester 09/12, chỉ đọc) **Đạt.** `da-dang-su-song/03`: VI "sên trần" đã sửa ở `read_p4` (`03:195`) và `q4_slug` `label.vi` (`03:475`); dòng `>` w2 (`03:122`) "Câu một 13 từ, câu hai 5 từ" đúng với `feedback_false` mới (13 và 5 từ); w2 `feedback_false` không còn "like a whale", có "So it is a mammal" (K10, K13 đạt). `05`: dòng `>` w1 (`05:66`) nay "ô Food for many", khớp bài `dai-duong/sinh-vat-phu-du`. Nhẹ, cho vòng 4 nếu tiện (không chặn): (1) `03:473` `q4_slug` `feedback.vi` "Con sên mềm khắp người…" còn "sên" trong khi nhãn là "Con sên trần" (dễ nghe thành ốc sên; đổi "Con sên trần mềm khắp người…"); (2) dòng `>` `03:200` "Câu dài nhất mười một từ (câu một)": câu 11 từ là câu ba ("Snails have soft bodies and shells, but slugs have no shell"; câu một 9 từ), và câu đó hai mệnh đề nối "but" (K6, ghi lý do giữ hoặc tách).

### tester nghiệm thu nợ nhẹ lô 6 (09/12)
(tester 09/12.) Đã đọc `git diff` `da-dang-su-song/03`, `05`: sên trần (`read_p4` tách "Snails have soft bodies and shells. Slugs have no shell.", `q4_slug` label/feedback VI "sên trần"), w2 `feedback_false` "dolphin" thay "whale", dòng `>` w1 "ô Food for many". `validate` chủ đề 0 lỗi, 14 cảnh báo (như trước, không mới ở 03, 05); `terms`: 03 = 4, 05 = 5 (đã có từ trước, 01 = 6 và 08 = 5 cũng cũ; nợ, không do lượt này). Gói `8016008f0063` chạy `BundledContentTests`, `ContentPackTests` ✔ trong lượt simulator lô 7. **Đạt.**
