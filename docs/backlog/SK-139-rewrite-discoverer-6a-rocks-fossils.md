# SK-139 · Lô D4a Discoverer: viết lại #6 *Đá và đất* bài 01–07 (đá, hoá thạch) theo rubric K1–K16 (SK-125 giai đoạn 2)

Trạng thái: **done `dee6e31`** (08/12, pm nghiệm thu cuối file) · Ngày: 2026-12-08 · Phụ trách: content-editor (G: bài 01–04 + phần chung `_topic.md`; H: bài 05–07) → designer (ảnh mới nếu cần; `vocab.palaeontologist`) → dev (pipeline) → ios-dev (test) · Tester: tester
Nguồn: `docs/learning-philosophy.md` mục 6 (rubric K1–K16 bản 1.1); `content/TEMPLATE.md` (SK-126); `syllabus-progression.md` mục 7, 8; `docs/audit/sk-125-mau-truoc-sau.md` bài 2 (giọng mẫu Discoverer, bài trăng, Duy gật 07/12); SK-131, SK-134, SK-137 (lô D1–D3: luật soạn đầy đủ, bài học); `content/discoverer/da-va-dat/_topic.md`; SK-128, SK-135, SK-141. Nợ chuyển từ SK-137: *Thời tiết* 05 bỏ ví dụ nối bài 06; nợ SK-134: `vocab.palaeontologist`.

## Mục tiêu
Bé Discoverer (lớp 2–4) đọc 7 bài đầu *Đá và đất* là hiểu: mỗi bài có câu hỏi trục, ô Học mở bằng thứ quen, ý trước tên sau; ý khó thấy (đá là vật liệu tự nhiên, đá cứng mềm khác nhau, đá sinh ra theo ba cách, nước thấm vào đá có lỗ nhỏ, đá vỡ dần và bị mang đi, sinh vật thành hoá thạch) có so sánh đời thường đúng khoa học; gợi ý và giải thích Quiz nói vì sao.

## Phạm vi
- 7 bài đang dùng `content/discoverer/da-va-dat/01-lam-quen-voi-da`, `02-nhin-ky-cac-loai-da`, `03-da-nao-cung-hon`, `04-da-sinh-ra-the-nao`, `05-da-nao-tham-nuoc`, `06-da-bi-bao-mon-theo-thoi-gian`, `07-hoa-thach-hinh-thanh-the-nao`.
- `_topic.md`: G sửa phần chung (Câu hỏi lớn nếu cần, dòng chấm độ khó, ghi chú chung) và các khối misconception, `## Lộ trình` của bài 01–04; H sửa khối của bài 05–07. SK-140 (I, J) sửa khối bài 08–14 cùng file. **Mỗi người đọc lại file ngay trước mỗi lần sửa, chỉ sửa khối của bài mình**; đổi phần chung thì ghi Thảo luận của ticket mình.
- **Không sửa** 5 bài lưu kho (`04-thang-do-cung-mohs`, `06-da-dung-lam-gi`, `09-nhieu-cach-tao-thanh-hoa-thach`, `10-mary-anning-nguoi-san-hoa-thach`, `15-nha-dia-chat-lam-gi`; `archived: true`).
- **Nối *Thời tiết* 05 (H, bài 06):** SK-137 bỏ ví dụ "rain also wears soil away slowly" ở `thoi-tiet-va-thien-tai/05`. Bài 06 nay giữ chỗ nối (xem Quyết định đã ghi).
- **`vocab.palaeontologist` (H + designer):** xem Quyết định đã ghi.
- Chấm K1–K16 từng bài, xếp bậc, sửa theo bậc. Số "trước" do content-editor chấm và dev đo trên HEAD.
- Ảnh: **chữ đổi, ảnh giữ**. Ảnh mới chỉ khi lựa chọn bị thay, thẻ `order_sequence` đổi hay ô đổi hẳn chủ thể. Chỉ CC0/PD/CC BY hoặc giấy cắt; không AI.
- Pipeline chung với SK-138, SK-140 (một lần build). *Đá và đất* **không** nằm trong bundle đóng sẵn; `check-bundle` vẫn chạy. ios-dev sửa test ghi cứng chữ (Phụ thuộc).

## Ngoài phạm vi
- Bài 08–14 (SK-140), chủ đề khác (trừ dòng `>` ghi chú ở `thoi-tiet-va-thien-tai/05` nói chỗ nối nay ở *Đá và đất* 06: chỉ ghi chú, không đổi chữ trẻ đọc, không sinh clip).
- Đổi thứ tự, tên, số bài; đổi `format`/DOK (trừ khi dựng lại cần, ghi lý do); bài lưu kho.

## Luật soạn (bắt buộc; đủ chi tiết ở SK-137 mục "Luật soạn")
- Giữ `id:`; khối mới `id:` trống. `version` theo SK-047: đổi đáp án/lựa chọn/hỏi điều khác → tăng; chỉ đổi chữ cùng nghĩa → **giữ**.
- **Trần (Discoverer):** K14 ≤ 3 thuật ngữ mới mỗi bài. "Đã học" tính trong Discoverer theo `order` chủ đề rồi số bài: *Đá và đất* tính sau #1 *Bề mặt Trái Đất* (đã dạy `crust`, `mantle`, `core`, `magma`, `volcano`…: kiểm bằng `terms`), #2 *Khủng long* (`fossil`, `skeleton`, `footprint`), #3 *Hô hấp*, #4 *Não bộ*, #5 *Thời tiết*. Từ core 2–4; câu chính và ví dụ EN ≤ 10 từ, ví dụ nên ≤ 8; K15 câu chính một sự kiện, **≤ 3 ví dụ mỗi ô** (ví dụ Việt Nam theo G5 không tính); K16 ≤ 1 số mỗi ô, số có mốc quen.
- **Giải thích, gợi ý, `feedback`:** mỗi câu EN ≤ 10 từ (`age_words_en` Discoverer); gợi ý trong trần `hint_too_long`; gợi ý không gọi vật theo vị trí hình (`hint_names_position`, app xáo thứ tự). **Đếm từ** trước khi giao.
- **Câu hỏi trục:** `> Câu hỏi trục: <EN> · <VI>` ngay dưới `## Học`; bản VI cũng là câu hỏi; **ô cuối (không tính ô "Cùng người lớn") trả lời câu đó**; ≥ 1 câu hỏi dẫn ở câu chính hoặc ví dụ, hoặc mạch kể.
- **Ghép ý chính:** ghép với nhãn + câu chính của ô; `validate --key-points` 0 `key_point_picture`; ý chính ≤ 2 câu, mỗi câu ≤ 10 từ (K9). Đổi thứ tự ô hay ô ghép thì ghi → ios-dev (`KeyPointPicturesTests`).
- **Miễn cảnh báo máy (SK-135):** dòng `>` mở bằng `K<số>:` là lệnh miễn, chỉ khi đúng muốn miễn; ghi chú soát viết `> Soát K…`. Ưu tiên sửa chữ.
- **Bài học lô D1–D3:** K5 (ô cuối trả lời trục), K8 (ý chính tả trước, tên sau: "Deep under the ground, hot melted rock waits. We call it magma."; không "X is called Y", không "X is/are <thuật ngữ>"), K10 (Quiz chỉ hỏi điều ô Học nói; gợi ý/giải thích không thêm kiến thức), K13 (có "vì/nên" hoặc so sánh, không chép câu chính; câu nhiều đáp án nói đủ). Từ vựng ≥ 4 khối (bỏ từ thì thêm từ đã học hay từ máy không đếm). Chữ VI ASR hay nghe sai thì đổi đồng nghĩa sớm.
- So sánh mới: `> [CẦN KIỂM]`. Tự chấm: `> K1–K16 (SK-139, 08/12): …` dưới `## Ý chính`; tự soát K5, K8, K10, K13 từng bài.
- Giữ G1–G5 (bài tự nhiên về đá, hoá thạch; không bài công dụng đồ vật: bài *Đá dùng làm gì?* đã lưu kho; ví dụ chung thế giới, Việt Nam đứng cạnh), thứ tự Oak, luật `_topic.md` (bộ mẫu đá, luật hình hoá thạch), song ngữ, luật hình, SK-044, SK-047.

## Tiêu chí nghiệm thu
- [x] 7/7 bài có dòng tự chấm và `> Câu hỏi trục:`; **tester chấm lại 2 bài trước TTS** (một của G, một của H; gồm bài 06 hoặc 07) đủ K1–K16 và soát K5, K8, K10, K13 các bài còn lại; không trượt tiêu chí nặng.
- [x] `content-cli terms` chủ đề: không bài 01–07 K14 máy > 3, hoặc phần vượt chỉ là từ đời thường / tên sinh vật pm nhận có lý do; bảng trước → sau ở Thảo luận; `terms` cả nhóm Discoverer: không bài ngoài lô tăng K14 (hoặc pm nhận).
- [x] `validate` toàn kho 0 lỗi; `validate --key-points` 0 `key_point_picture` ở bài 01–07; `rubric_*` trước → sau ở Thảo luận; `rubric_axis_question` = 0 ở bài 01–07; `age_words_en`, `hint_too_long`, `hint_names_position` mới = 0 **trước TTS**.
- [x] Không `id:` cũ bị đổi/xoá ngoài khối bỏ có lý do; `version` đúng quy ước.
- [x] Bài 06 có chỗ nối *Thời tiết* 05 đúng Quyết định đã ghi; câu Khởi động trỏ `recall_from` `thoi-tiet-va-thien-tai/sat-lo-dat-va-lu-quet` chỉ hỏi điều bài đó còn dạy sau SK-137.
- [x] `vocab.palaeontologist`: xử đúng Quyết định đã ghi; `khung-long/03` không còn khoá ảnh mồ côi; bài lưu kho không có `image_reuse_target_missing` mới; `validate` 0 lỗi.
- [x] Ảnh mới (nếu có) đúng giấy phép, credit, không AI; không khoá mồ côi, không con trỏ chết (grep `same_as` chéo chủ đề trước khi gỡ).
- [x] `tts` EN + VI (VI trên đầu ra EN), `build` (phẳng + `--split`), `check-pack`, `check-bundle` exit 0; số clip mới ở Thảo luận; cờ ASR VI vào `docs/cho-duy.md` mục 8. (pm 08/12: theo log dev B1 lần 2 ở SK-140 và B2 ở SK-138.)
- [x] Test iOS xanh: `KeyPointPicturesTests` (dòng `da-va-dat/lam-quen-voi-da`, `da-nao-cung-hon`, `da-nao-tham-nuoc`, `hoa-thach-hinh-thanh-the-nao`, và bài 02, 04, 06 nếu đổi ô ghép), `QuizWaveOneTests` (`hoa-thach-hinh-thanh-the-nao` q4 `order_sequence`), `SK047FlowUITests` (q4 bài 07), `SK047ShotsUITests` (`da-nao-cung-hon` nếu chạy), `SK116` quét bảng Discoverer của chủ đề; iPhone 16 (tắt tiếng) chơi trọn **một bài** của lô. Swap < 0,5 GB thì ghi nợ "chưa chạy simulator".
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận → pm cộng vào `cho-duy.md` mục 9.

## Phụ thuộc
- SK-138, SK-140 song song; một lần build, một lượt simulator chung. SK-141 (máy đếm) trước pha A.
- Test ghi cứng chữ/khoá (grep 08/12; ios-dev grep lại theo slug và khoá chủ đề `rocks-and-soils`): `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift` ~215–247 (`hoa-thach-hinh-thanh-the-nao` q4: snail, layers, decay, found), ~601–629 (`KeyPointPicturesTests`); `apps/ios/ScienceKidsUITests/SK047FlowUITests.swift` ~186–221 (q4 bài 07); `SK047ShotsUITests.swift` ~72–74 (`da-nao-cung-hon` Học); `SK089DeviceGapsUITests.swift` (mở chủ đề, seed 10 bài); `SK117DiscovererPlayUITests.swift` (chủ đề *Đá và đất*); `WordFitLayoutTests.swift` (chú thích).

## Quyết định đã ghi
- (pm 08/12) **Chia lô D4 thành hai ticket 7 + 7 theo mạch:** SK-139 bài 01–07 (đá, hoá thạch), SK-140 bài 08–14 (đất, bên dưới lớp đất). Lý do: 14 bài một ticket quá lớn cho một vòng chấm lại; hai mạch ít dựa từ vào nhau (bài 08 nối bài 06 qua "đá vỡ vụn", ghi ở SK-140). Bốn content-editor (G, H, I, J), một lần build.
- (pm 08/12) **Nối *Thời tiết* 05 ở bài 06, không sửa lại *Thời tiết* 05.** *Đá và đất* đứng sau *Thời tiết* nên bài sau nối về bài trước: ô xói mòn (hay ô mưa) của bài 06 có **một** ví dụ hoặc câu hỏi dẫn nhắc mưa lớn trên sườn đồi (sạt lở, *Thời tiết* 05) để so: xói mòn thường mang đất đá đi **từ từ**, sạt lở là **rất nhanh, cùng lúc**. Ví dụ này nằm trong trần ≤ 3 ví dụ mỗi ô. Câu Khởi động w3 (`recall_from` *Thời tiết* 05) giữ nếu còn hỏi điều bài đó dạy (sạt lở, rễ giữ đất); không thì đổi hỏi (tăng `version`). H sửa thêm dòng `>` ghi chú ở `thoi-tiet-va-thien-tai/05` (dòng ~23, ~148, ~212) cho đúng: chỗ nối nay ở *Đá và đất* 06. Không đổi chữ trẻ đọc ở *Thời tiết* 05 (không sinh clip). Lý do: *Thời tiết* đã commit, nghiệm thu (SK-137); sửa lại phải TTS và test lại.
- (pm 08/12) **`palaeontologist` không dạy ở bài đang dùng của Discoverer.** *Khủng long* 03 đã bỏ từ (K14); bài 07 *Hoá thạch hình thành thế nào?* nói bằng lời thường ("scientists who study fossils", "nhà khoa học nghiên cứu hoá thạch") nếu cần, không in đậm, không khối từ vựng, trừ khi K14 bài 07 còn chỗ và Quiz cần từ này (H ghi lý do). **Ảnh `vocab.palaeontologist`**: chỉ còn ba bài lưu kho (09, 10, 15) trỏ tới. Designer chuyển chủ ảnh từ mục chọn ảnh `khung-long/hoa-thach-ke-chuyen-khung-long` sang mục chọn ảnh của bài lưu kho `da-va-dat/mary-anning-nguoi-san-hoa-thach` (bài có khối `### palaeontologist`), trỏ 09, 15 về đó; không ảnh mới, không sửa file `.md` bài lưu kho. Nếu công cụ không cho chuyển mà không sửa `.md` lưu kho, giữ ảnh ở *Khủng long* kèm ghi chú `>` "giữ cho bài lưu kho *Đá và đất* 09, 10, 15" và ghi Thảo luận; pm nhận.
- (pm 08/12, chép SK-137) **K14 máy vượt trần:** từ đời thường không gọi tên khái niệm, máy đếm vì là nhãn ô/thẻ → không tính, dev thêm `non-concept-words-en.txt` (từ lẻ chỉ khi không là khối từ vựng/in đậm ở bài nào; còn lại dòng nhiều từ đúng nhãn). Tên sinh vật cụ thể có ảnh, chỉ là ví dụ/thẻ Chơi, không core, Quiz không hỏi như khái niệm → nhận ở mức bài (lý do ở dòng tự chấm, tester xác nhận bằng đọc). pm quyết từng từ ngay sau dev pha A.
- (pm 08/12, chép SK-137) **`age_words_en`/`hint_too_long`/`hint_names_position` mới phải sửa trước TTS**; không miễn.
- (pm 08/12, sau dev pha A) **Bài 07 `resin`: bỏ khối từ vựng.** Máy 4 (sediment, imprint, amber, resin). `resin` không phải từ đời thường của bé 7–9 tuổi (không Starters/Movers) và là khối từ vựng được dạy, nên không nhận "từ thường", không thêm danh sách chung. Giữ `sediment` (từ Oak lesson *how fossils are formed*), `imprint`, `amber`. Chữ nói bằng lời thường "sticky sap from a tree" / "nhựa cây dính", không in đậm. Từ vựng vẫn ≥ 4 (thêm từ đã học như `fossil` nếu thiếu). Ảnh `vocab.resin` thành khoá thừa → designer gỡ sau khi grep `same_as` (bài lưu kho 09 có khối `resin` riêng).
- (pm 08/12, sau dev pha A) Từ đúng trần không phải xử: `cave` (06), `granite`/`pumice` (02). Tên mẫu đá `chalk`, `marble`, `sandstone`, `slate` máy không đếm.
- (pm 08/12, sau dev pha A) **Ghép ý chính:** thêm dòng `nhin-ky-cac-loai-da` [1,2,4] (→ ios-dev). Bài 01 ý 1, 02 ý 2 hoà điểm: G thêm một từ chung nếu rẻ để bảng bền.
- (pm 08/12) **`_topic.md` bảng chung** (bảng Từ vựng/"Tên gọi", "Kế hoạch từng bài") còn từ đã bỏ (`prediction`, `texture`, `loam`, `nutrient`, `cliff`, `property`, ba tên loại đá): G sửa theo bộ từ mới của cả 14 bài (đọc mục I, J ở SK-140).

## Câu hỏi còn mở

## Thảo luận

### dev số trước (HEAD 3a98ec3)
(dev 08/12) Số trước, K14 từng bài, ghép ý chính và `rubric_*` của *Đá và đất* **cả 14 bài** nằm ở mục `### dev số trước (HEAD 3a98ec3)` của SK-140 (bài 01–07 thuộc ticket này: `rubric_*` 01 axis/key_point_name/lead/term_ceiling, 02 axis/lead, 03 axis, 04 axis/term_ceiling, 05 axis, 06 axis, 07 axis/term_ceiling; K14 vượt trần ở 01, 04, 07).

### content-editor H (bài 05–07, 08/12, nháp AI)
Đã sửa trên file: `content/discoverer/da-va-dat/05-da-nao-tham-nuoc.md`, `06-da-bi-bao-mon-theo-thoi-gian.md`, `07-hoa-thach-hinh-thanh-the-nao.md`; `_topic.md` (ghi chú trong khối `rocks_never_soak_water`, `weathering_is_erosion`, `only_dinosaurs_fossils`, và dòng `>` `## Lộ trình` bài 05–07); `thoi-tiet-va-thien-tai/05-sat-lo-dat-va-lu-quet.md` (ba dòng `>` ghi chú, không đổi chữ trẻ đọc). Chưa chạy lệnh nào; số đếm là đếm tay.

| Bài | Bậc | Mức sửa | Trượt trước → sau (tay) | K14 tay |
| --- | --- | --- | --- | --- |
| 05 `da-nao-tham-nuoc` | viết lại chữ | Ý chính 2, 3 (tả trước, tên sau); câu chính ô 2, 3, 4; ví dụ cả bốn ô (≤ 3); trục mới; gợi ý/giải thích q3, q4, q5, w1, q2 | 9 → 0 (K3, K4, K5, K8, K10, K12, K13, K14, K15) | 3: permeable, impermeable, bubble (`sandstone`, `slate`, `chalk`, `marble` đã gặp ở bài 02, 03; `dropper` tên dụng cụ có ảnh, máy có thể đếm thành 4) |
| 06 `da-bi-bao-mon-theo-thoi-gian` | viết lại chữ | Ý chính 2, 3; câu chính ô 2, 3, 4; ví dụ cả bốn ô (≤ 3); chỗ nối *Thời tiết* 05; trục mới; gợi ý/giải thích q1, q2, q5, q6, w2 | 8 → 0 (K3, K4, K5, K8, K10, K12, K13, K15) | 3: weathering, erosion, crack (`landslide`, `roots` đã học ở *Thời tiết* 05; `cave` extra, từ đời thường, chỉ ở thẻ Phong Nha, máy có thể đếm thành 4) |
| 07 `hoa-thach-hinh-thanh-the-nao` | viết lại chữ (bỏ 2 khối từ) | Ý chính cả ba; câu chính ô 2, 4; ví dụ cả bốn ô (≤ 3); trục mới; thẻ q4 `q4_decay`; gợi ý/giải thích/feedback q1, q3, q4, q5, q6, w2 | 10 → 0 (K3, K4, K5, K8, K10, K12, K13, K14, K15, K16) | 3: sediment, imprint, amber (+ `resin` tên chất liệu quen, extra, máy đếm 4; `fossil`, `pressure` đã học) |

**Nối *Thời tiết* 05 (bài 06).** Ví dụ ba ô "Erosion": "a landslide in heavy rain is much faster" · "sạt lở khi mưa lớn thì nhanh hơn nhiều", cùng chữ "slowly" ở câu chính ô đó ("Water or wind slowly carries broken bits away."): xói mòn từ từ so với sạt lở rất nhanh. Trong trần 3 ví dụ; `landslide`, `heavy rain` đã học ở *Thời tiết* 05 ô "Sạt lở đất". Câu Khởi động w3 (`recall_from` `thoi-tiet-va-thien-tai/sat-lo-dat-va-lu-quet`, "What holds the soil on a steep slope?") **giữ nguyên, không tăng `version`**: bài đó còn dạy rễ giữ đất (ô "Rễ cây": "Tree roots hold the soil together."). Dòng `>` ở `thoi-tiet-va-thien-tai/05` sửa ở ba chỗ: dòng 23 (Mục tiêu), dòng 148 (ghi chú ô Học), dòng 212 (ghi chú ví dụ ô Rễ cây): chỗ nối nay ở *Đá và đất* 06. Không đổi chữ trẻ đọc, không sinh clip.

**`palaeontologist` (bài 07).** Không dạy: K14 bài đã đủ ba khái niệm (sediment, imprint, amber), Quiz không cần từ đó, chữ trẻ đọc không nhắc "scientists who study fossils" (ô một chỉ nói "people dig fossils out of rock"). Bài 07 không có khối từ vựng `palaeontologist`; ghi chú ở khối `fossil`. Ảnh `vocab.palaeontologist` → designer xử như Quyết định của pm (chuyển chủ ảnh sang bài lưu kho `mary-anning-nguoi-san-hoa-thach`); không liên quan file của H.

**`id:` bỏ.** Bài 07: hai khối từ vựng `decay` (`0e0983ac-1a70-4f66-be20-4cfed3927856`) và `minerals` (`218ba122-c7c8-4a33-a8fb-1428be0a581c`). Lý do: K14 (decay thành "rot", minerals không còn dạy). Không `id:` cũ nào khác bị đổi hay xoá.

**`version` tăng.** Bài 05: `explore` 1 → 2. Bài 06: `explore` 2 → 3. Bài 07: `explore` 2 → 3, `new_words` 2 → 3 (bỏ hai từ), q4 2 → 3 (chữ thẻ `q4_decay`: "decays away" → "rots away"; khoá thẻ và thứ tự đáp án giữ). Còn lại chỉ đổi chữ cùng nghĩa (gợi ý, giải thích, feedback, ví dụ vi) nên giữ `version`. **Khối mới `id:` trống: không có.**

**Ảnh → designer.** Không ảnh mới, không đổi `alt`. Ảnh ô Học và Chơi các bài 05–07 giữ. Bài 07: bỏ mục chọn ảnh `vocab.decay` (trỏ `q4_decay`) và `vocab.minerals` (trỏ `tray_stone_wood`); hai hình vẫn có ở thẻ q4 và thẻ Chơi, giờ mỗi hình một chỗ. Bài 05: ví dụ "wet patch spreads" bỏ khỏi chữ, nhưng ảnh ô Thấm nước vẫn vẽ vết ướt loang (giữ).

**Tác động test → ios-dev.**
- `KeyPointPicturesTests`: giữ ghép `da-nao-tham-nuoc` [1,2,4] và `hoa-thach-hinh-thanh-the-nao` [2,3,4] (đếm tay: mỗi ý chính vẫn ghép đúng ô cũ, ≥ 2 từ chung với nhãn + câu chính; chạy `validate --key-points` để máy xác nhận); bài 06 mặc định [1,2,3], giữ.
- `QuizWaveOneTests` (~215–247) q4 bài 07: khoá `q4_snail, q4_decay, q4_layers, q4_found` và thứ tự giữ; **chữ thẻ `q4_decay` EN đổi** ("its soft body rots away"), kiểm nếu test so chữ. `version` q4 = 3.
- `SK047FlowUITests` (~186–221, q4 bài 07): nếu bấm theo nhãn chữ thì đổi "decays" thành "rots".
- Nhãn thẻ Chơi (sort) của ba bài không đổi.

**Từ bài 08 có thể dựa vào (→ I).** Từ bài 06: xói mòn là nước, gió mang các mảnh vụn (đất, đá) đi nơi khác, thường từ từ; phong hoá là đá to vỡ thành mảnh nhỏ tại chỗ (rễ cây, mưa); rễ cây giữ đất như tấm lưới; cây cỏ, kè đá làm xói mòn chậm lại; sông mang bùn ra biển; sạt lở khi mưa lớn nhanh hơn xói mòn. Từ bài 07: lớp bùn cát (trầm tích), phần mềm mục đi trước, lớp đè ép thành đá. Từ bài 05: đá có loại thấm nước (khe nhỏ như bọt biển) và không thấm (như áo mưa); `permeable`, `impermeable`.

**`[CẦN KIỂM]` mới (→ pm cộng vào `cho-duy.md` mục 9).**
1. Bài 05: sa thạch có khe nhỏ như miếng bọt biển (giống ở điểm "có khe cho nước vào"); thả bọt biển vào nước cũng nổi bọt khí; đá không thấm giữ nước ở ngoài như áo mưa.
2. Bài 06: đá chịu mưa gió lâu năm mòn dần như bậc đá cũ; rễ cây làm nứt, nâng vỉa hè giống rễ làm nứt đá; xói mòn thường chậm còn sạt lở khi mưa lớn rất nhanh (so sánh tốc độ giản lược).
3. Bài 07: bùn cát đè lên vỏ giống cuốn sách đè lên bông hoa ép (chỉ ở điểm "bị đè phẳng"); nhựa cây dính giữ côn trùng như băng keo dính ruồi; chữ cho trẻ không còn nói "chất khoáng" nên mất chi tiết cơ chế hoá thạch (cố ý giản lược).

**Chưa chắc / việc cho người khác.**
- K14 máy có thể vẫn báo 4 ở bài 05 (`dropper`), 06 (`cave`), 07 (`resin`): tên dụng cụ/chất liệu quen, có ảnh, Quiz không hỏi như khái niệm; xin pm nhận ở mức bài sau khi dev chạy `terms`, hoặc quyết bỏ khối từ vựng `cave` (thay bằng từ đã học như `roots`).
- Bài 05 Khởi động w1 (kim cương) phụ thuộc ví dụ ba ô "Hard rocks" của bài 03 ("diamond is the hardest thing in nature") → G: giữ ví dụ đó khi sửa bài 03. w2 (hạt đá hoa cương) phụ thuộc bài 02 ô "Grains"; w3 phụ thuộc bài 04 ô "Changed rock" (đá vôi thành đá cẩm thạch); nếu G đổi, báo H.
- Bài 06 w2 gợi ý đổi "ba nhóm đá ở trò chơi bài ba" thành "hòn đá cứng và cái thìa" vì Chơi bài 03 nay là trục Mềm → Cứng, không còn ba nhóm.
- Bài 07 ô cuối "In amber" ví dụ ba "so, three ways: rock, imprint, amber" là cách K5 hoàn tất trục "In what ways…"; nếu tester thấy chưa đủ "trả lời", thêm một câu nối ở câu chính ô cuối (không đổi ghép [2,3,4]).
- Chỗ chưa kiểm VI TTS: "Mary Anning" (bài 07, `READINGS`), "trầm tích", "áo mưa".

### content-editor G (bài 01–04 và phần chung _topic.md, 08/12, nháp AI)
Đã sửa: `content/discoverer/da-va-dat/01-lam-quen-voi-da.md`, `02-nhin-ky-cac-loai-da.md`, `03-da-nao-cung-hon.md`, `04-da-sinh-ra-the-nao.md`; `_topic.md` (ghi chú ở khối `bricks_are_rocks`, `neat_rocks_made_by_people`, `all_rocks_from_lava` và một dòng `>` SK-139 G đầu `## Ghi chú`). Chưa chạy lệnh nào; mọi số đếm là đếm tay.

| Bài | Bậc | Mức sửa | Trượt trước → sau (tay) | K14 tay |
| --- | --- | --- | --- | --- |
| 01 `lam-quen-voi-da` | viết lại chữ | Trục mới; ý chính 2, 3; câu chính ô 3, 4; ví dụ cả bốn ô (≤ 3); giải thích/gợi ý/feedback w1, w2, q1–q6; bỏ khối từ `cliff` | 6 → 0 (K3, K5, K8, K10, K13, K15) | 3: material, natural, quarry |
| 02 `nhin-ky-cac-loai-da` | viết lại chữ | Trục mới; ý chính 2, 3; câu chính ô 1; ví dụ ô 1, 4; giải thích w1, q1–q6 | 6 → 0 (K1, K5, K9, K10, K13, K15) | 3: magnifying glass, granite, pumice (khái niệm mới tay: 1) |
| 03 `da-nao-cung-hon` | viết lại chữ | Trục mới; ý chính 3; nhãn + câu chính ô 4 ("Ways to group"); ví dụ ô 1, 3, 4; gợi ý q3; giải thích w1, w2, q1, q3–q6; bỏ khối từ `property` | 6 → 0 (K5, K8, K10, K13, K14, K15) | 3: hardness, chalk, marble |
| 04 `da-sinh-ra-the-nao` | viết lại chữ | Trục mới; ví dụ cả bốn ô (≤ 3); giải thích w1, q1–q6; bỏ ba khối từ tên nhóm đá, thêm `magma` | 6 → 0 (K4, K5, K10, K13, K14 máy 4, K15) | 1 tay: pressure (từ đã học: heat, form) |

**`id:` bỏ.** Bài 01 `cliff` `a013f21f-ad3e-40dd-9d9a-24e6796bc8f4` (K14; thành chữ thường). Bài 03 `property` `7b0c792e-e46a-45a1-81d5-e7e0cca6c39e` (K14; ô bốn không còn dạy từ này). Bài 04 `igneous_rock` `b5f801a9-9125-406e-95b0-202bcf52e871`, `sedimentary_rock` `9ce16f86-ae4e-44b6-b266-141d10fad7dd`, `metamorphic_rock` `25f13bf1-e930-4bda-b78a-54abf55343c7` (K14; trẻ học bằng mô tả "from lava / layers / heat and pressure", không học ba tên).

**`version` tăng.** Bài 03 `new_words` 1 → 2 (còn hai thẻ: hardness, scratch). Các khối khác chỉ đổi chữ cùng nghĩa (giải thích, gợi ý, feedback, ví dụ), giữ `version`; đáp án và lựa chọn mọi câu Quiz giữ.

**Khối mới `id:` trống.** Bài 04: khối từ vựng `magma` (extra; ảnh dùng lại `nui-lua/q4_underground`).

**Ảnh → designer.** Không ảnh mới, không đổi `alt`. Bỏ mục chọn `vocab.cliff` (bài 01), `vocab.property` (bài 03), ba ảnh alias vocab nhóm đá (bài 04). Thêm mục `vocab.magma` trỏ `q4_underground` (bài 04). Ảnh ô Học và Chơi giữ.

**Tác động test → ios-dev.**
- `KeyPointPicturesTests` (đếm tay, chạy `validate --key-points` để xác nhận): `lam-quen-voi-da` [1,3,4] giữ; `da-nao-cung-hon` [1,2,4] giữ; **`nhin-ky-cac-loai-da` đổi từ mặc định [1,2,3] sang [1,2,4]** (ý chính 3 nay ghép ô 4 "Names"); `da-sinh-ra-the-nao` [1,2,3] giữ và nay ghép thật.
- Chơi bài 03 `axis` (SK-117/SK-116): giữ nguyên, thứ tự Mềm → Cứng không đổi.
- Bài 03 `new_words` còn hai thẻ; nếu test đếm thẻ thì đổi.

**Từ bỏ / dời cho H, I, J.** `property` không còn dạy ở bài 03; igneous, sedimentary, metamorphic không còn dạy ở bài 04 (bài 07 vẫn dạy `sediment`; I ở bài 08–10 đừng dựa vào ba tên đó). Câu mở "dưới lớp đất là gì" bỏ khỏi bài 01 → J (bài 12). `cliff` chỉ là chữ thường. H: ba điểm phụ thuộc ở mục H đều giữ nguyên (bài 03 ví dụ "diamond is the hardest thing in nature"; bài 02 ô "Grains"; bài 04 ô "Changed rock" có "limestone becomes marble"). Bài 06 w2 của H còn nhắc "ba nhóm đá ở trò chơi bài ba": đồng ý đổi như H đề xuất.

**`[CẦN KIỂM]` mới (→ pm cộng vào `cho-duy.md` mục 9).** Bài 04: "sức nặng ép như bàn tay ép bột" (hands on dough) và "đá không tan chảy, như đất sét nung cứng" (clay baked hard).

**Chưa chắc / việc cho người khác.**
- Ghép ý chính bài 02 (ý 2 ↔ ô 2, ý 3 ↔ ô 4) là mô phỏng tay; ý 3 từng hoà điểm với ô 1 nên đã bỏ chữ "look". Dev chạy `validate --key-points` xác nhận.
- Máy có thể đếm `cliff`, `chalk`, `marble` hoặc tên mẫu đá (granite, pumice, basalt, sandstone, slate, soapstone, limestone) thành khái niệm: → pm nhận "tên mẫu đá có ảnh" ở mức bài như tên sinh vật. Nếu pm không nhận, `chalk`/`marble` bài 03 bỏ được (bài 03 còn hai khối từ), nhưng bài 05 H đang dùng cả hai.
- Bảng "Tên gọi" và "Kế hoạch từng bài" cũ trong `_topic.md` còn nhắc `property`, igneous, sedimentary, metamorphic, `cliff` → pm cân nhắc cập nhật.
- Cần sinh lại clip TTS cho chữ đổi ở bài 01–04 (EN và VI).

### dev pha A (08/12)
(dev 08/12) Số liệu pha A của *Đá và đất* 01–07 nằm trong `### dev pha A` của `SK-140` (bảng chia rõ 01–07 → SK-139, 08–14 → SK-140). Tóm: `ids` điền 1 id (bài 04 `magma`), 0 lỗi chặn ở chủ đề này, `rubric_*` 01–07 còn 1 (07 `rubric_term_ceiling`, 4 > 3, ứng viên `resin`); `KeyPointPicturesTests` phải **thêm** dòng `nhin-ky-cac-loai-da` [1,2,4].

### designer 08/12 (lô 4)
(designer 08/12) Chỉ sửa file mục chọn ảnh `content/images/discoverer/da-va-dat/*.json` và `content/images/discoverer/khung-long/hoa-thach-ke-chuyen-khung-long.json`; không ảnh mới, không sửa `.md`, không chạy `images fetch`/`build`/`tts`. Đã grep `same_as` chéo bài, chéo chủ đề (cả `lesson:` có tiền tố số `nn-`, cả `parts` của hình ghép, cả bài lưu kho) trước mỗi lần gỡ; toàn kho `content/images` chạy kiểm: 0 `same_as` chết, 0 file `own` thiếu.

**Khoá gỡ:** 01 `vocab.cliff` (ảnh `q3_cliff` giữ, còn là lựa chọn; `thac-nuoc-va-hem-nui` và bài lưu kho `mary-anning` có `vocab.cliff` riêng của họ); 03 `vocab.property`; 04 `vocab.igneous_rock`, `vocab.sedimentary_rock` (bản mục `vocab.metamorphic_rock` cũ được thay bằng khoá mới dưới đây); 07 `vocab.decay`, `vocab.minerals` (hai hình còn ở thẻ `q4_decay` và thẻ Chơi, mỗi hình một chỗ).
**Khoá thêm:** 04 `vocab.magma` → `q4_underground` của *Núi lửa* (`be-mat-trai-dat/nui-lua`), đúng brief G; trong bài 04 chưa chỗ nào khác dùng hình đó.

**`vocab.palaeontologist` đã chuyển chủ (làm được, không cần ghi chú `>` ở *Khủng long*):** mục ảnh thật (Hanksville-Burpee Quarry, BLMUtah, phạm vi công cộng, `license_url` trang Commons, crop giữ nguyên) nay nằm ở `da-va-dat/mary-anning-nguoi-san-hoa-thach.json` khoá `vocab.palaeontologist`; đã xoá khỏi `khung-long/hoa-thach-ke-chuyen-khung-long.json`. Bài lưu kho 09 (`explore_palaeo`, `vocab.palaeontology`, `q2_palaeontology`) và 15 (`q2_palaeontology`) đổi `lesson` sang `da-va-dat/mary-anning-nguoi-san-hoa-thach` (một bước, không `same_as` hai tầng). Ghi chú nguồn (`note`) có thêm lý do chuyển. Brief trong `.md` các bài lưu kho 09, 10, 15 vẫn ghi "ở bài `khung-long/hoa-thach-ke-chuyen-khung-long`" vì không được sửa `.md` lưu kho: chỉ là chữ, JSON mới là chỗ máy đọc; pm nhận.

**Việc còn:** → dev pha B: ở ticket này chỉ `vocab.palaeontologist` đổi vị trí (cùng `file_url` nên cache dùng lại); `vocab.magma` trỏ ảnh đã có. → H, G: không còn việc ảnh.

### content-editor vòng 2 (08/12, nháp AI)
Chi tiết ở `### content-editor vòng 2` trong `SK-140` (một chỗ cho cả 14 bài). Phần của ticket này: bài 07 bỏ khối `resin` (id `d1547bd4-5dea-4d2d-bff8-587c86a4ae99`, chữ nói "sticky sap from a tree", `version` không đổi, còn năm khối từ vựng, K14 = 3); bài 01 câu ô Núi (`01:139`) và bài 02 ý chính 2 (`02:28`) thêm một từ chung để hết hoà ghép ý chính; `_topic.md` bảng Từ vựng, Tên gọi. Khoá ảnh thừa → designer: `vocab.resin` bài 07 (chuyển chủ sang `tray.tray_amber_group`; bài 08 w1 trỏ theo).

### tester chấm lại rubric (08/12, trước TTS)
Chi tiết ở `### tester chấm lại rubric (08/12, trước TTS)` trong `SK-140` (một chỗ cho cả 14 bài). Kết luận bài 01–07: **PHẢI SỬA.** Đã chấm đủ K1–K16 bài 04 (G, ĐẠT, nhẹ) và 06 (H, PHẢI SỬA: K10 `06:539`/`06:546` q4 "new land… deltas" ô Xói mòn không nói; chỗ nối *Thời tiết* 05 và w3 ĐẠT), soát K5/K8/K10/K13 bài 01, 02, 03, 05, 07. **Nặng:** `06:539`,`06:546` (K10); `02:26` (K8 ý chính 1 mở bằng "magnifying glass"); `02:171` (K1/K3 ô Lỗ mở bằng "Pumice"); `02:199` (K5 biên, ô cuối chưa trả lời "làm sao nhận ra"). **Nhẹ/máy:** `07:571` `age_words_en` (11 từ), `04:551`, `04:432`, `04:490`, `06:643`, `06:490`, `02:392`, `01:28`, `01:182`, `05:26`, `07:392`. 03 và 05: không lỗi nặng. Số máy: `validate --key-points` 0 lỗi, `key_point_picture` 0; `terms` bài 01–07 = 3·3·2·1·2·3·3 (07 nay 3).

### content-editor vòng 3 (08/12, nháp AI)
Chi tiết ở `### content-editor vòng 3` trong `SK-140`. Phần ticket này: `06` q4 (ô Xói mòn ví dụ một "builds new land", giải thích q4 bỏ tên sông; explore v4), q3, q6; `02` ý chính 1, câu ô Lỗ, ví dụ ba ô Lớp (explore v2; cần `--key-points` xác nhận [1,2,4]); `07:571`; `04` q3, q4, q5 (v3). Không cần ảnh mới.

### tester kiểm vòng 2 rubric (08/12)
ĐẠT RUBRIC (cho phép TTS) cho phần SK-139 (`06`, `02`, `04`, `07`); chi tiết ở `### tester kiểm vòng 2 rubric (08/12)` trong `SK-140`.

### dev pha B1 (08/12; DỪNG, chưa TTS)
Xem `### dev pha B1` trong SK-140 (chung lượt; dừng vì hai đoạn Scientist #4 > 250 ký tự, ghi ở SK-138). Kiểm đầu lượt phần này đạt.

### ios-dev chuẩn bị (08/12, chưa biên dịch)
Chi tiết, lệnh cho tester ở `### ios-dev chuẩn bị (08/12, chưa biên dịch)` trong SK-138 (chung lượt). Phần này:
- **Test mới** `SK117DiscovererPlayUITests/testRocksLesson7BasketsToReward`: 3 giỏ, `order_sequence` q4, từ sediment/imprint/amber, chơi tới Thưởng, Tổng kết so với gói.
- **`KeyPointPicturesTests`**:
  - 4 dòng `da-va-dat` 01, 03, 05, 07 chuyển sang khối SK-138/139/140, số giữ.
  - **Thêm** `nhin-ky-cac-loai-da` [1,2,4].
  - Bài 04 và 06 khớp thứ tự gốc nên không cần dòng.
- **`OrderLockTests`**: chỉ thêm chú thích (bài 07 `q4_decay` đổi chữ, `version` 3), khoá và thứ tự giữ.

### dev pha B2 (08/12)
Chung SK-138 và SK-140: xem `dev pha B2` ở `SK-138` (số chung, `content_version` phẳng `09a78b6c9f47` / tách `951240b8d1cd`, bundle không đổi byte) và `SK-140` (*Đá và đất*, `version` `da-va-dat` `0db442ffbe82`, ảnh, cảnh báo `image_small`/`image_reused`).

### tester 08/12 (nghiệm thu)
(tester 08/12, chung SK-138, SK-140, SK-142; chi tiết bài 08–14 ở SK-140.)

**A (không simulator).** `validate` toàn kho **0 lỗi, 884 cảnh báo**; `--key-points` *Đá và đất*: 0 `key_point_picture`; `rubric_axis_question`, `age_words_en`, `hint_too_long`, `hint_names_position` = 0. `terms` bài 01–07: K14 máy 3·3·2·1·2·3·3 (≤ 3, không vượt). `terms` cả nhóm Discoverer so HEAD: ngoài lô có 4 bài đổi K14, trong trần 3: `he-mat-troi/03` 0 → 1, `song-ho-va-vong-tuan-hoan-nuoc/03` 0 → 1, `cay-song-the-nao/04` 1 → 2 (tăng), `anh-sang-bong-va-cau-vong/06` 2 → 1 (giảm); xin pm nhận (có thể do từ Discoverer của *Đá và đất* nay có/bỏ; không vượt trần). `-id:` 12 (11 + `resin`) đúng danh sách G/H/I, `+id:` `magma` mới. Ảnh mới: hai ảnh Commons đều ghi **Public domain** (không phải CC0): `Cedar_Fire-California_(20160824-FS-LSC-1116).jpg` (USDAgov, hũ nhựa cây, dùng cho `tray_amber_group` và `w1_resin`) và `Hanksville-Burpee_Quarry_(26136937265).jpg` (BLMUtah, `vocab.palaeontologist`), có `author`, `license`, `license_url`, `source_url`; hợp luật CC0/PD/CC BY, không AI. Review diff test: `QuizWaveOneTests` (ghi chú `q4_decay`, bảng ghép), `SK117` (bài 7 giỏ) mạnh hơn, không yếu đi.

**B (một lượt, chung SK-138/139/140/142).** Swap trước boot: free 1 378,94 M (used 12 957 M, ≥ 0,5 GB); sau lượt free 915 M. Chỉ iPhone 16 `3E0435D8-…`, một lượt, tắt tiếng bằng `TEST_RUNNER_SK_MUTE_AUDIO=1` (không có tool điều khiển simulator nên không bấm VOLUME_DOWN), không build lại (không file nào của gói hay `apps/ios` mới hơn `.xctestrun` 20:32), đã `simctl shutdown` đúng máy này. Lệnh nguyên văn mục "ios-dev chuẩn bị" SK-138 (log `apps/ios/build/sk138-140.log`). Kết quả: `** TEST EXECUTE SUCCEEDED **`; 17 test XCTest (UI) pass, 0 fail; Swift Testing 13 suite ✔, 0 ✘ (LaunchOptions, BundledContent, ContentPack, Journey, LessonCovers, ArrangeFit, ArrangePack, PackVoice, PlayPack, OrderLock, Recap, KeyPointPictures, WordFitLayout) và `✔ Test unwrittenTopicsLayNothingWritten()` (cú pháp `()` chạy được). `DOES NOT FIT`: 0. `SK102 fit summary, 35 paragraphs`: mọi gap ≥ 30,3 pt; 5 đoạn chặt nhất (gap 30,3 pt, đều cùng thẻ 174–732): bài 1 đoạn 5 (EN 240 / VI 237), bài 2 đoạn 2 (238 / 240), bài 7 đoạn 1 (240 / 235), bài 7 đoạn 4 (234 / 224), bài 7 đoạn 5 (238 / 239); (các đoạn khác gap 40,7 pt, như bài 3 đoạn 5 243 / 236). `SK116 sweep scientist: 7 boards, 65 names, 0 problems`; `discoverer: 4 boards, 30 names, 0 problems` (env tới runner). Test chơi trọn đều pass: SK105 (bài 4, 6, 7, bản đồ, fit 35 đoạn), SK117 bài 7 giỏ và bài 14 `stack`, SK047Flow order và chart, Onboarding 2 test, golden path. Test đường bay giỏ (4 file chờ Duy) không đỏ: `testRocksLesson7BasketsToReward` pass 106 s.

**Kết luận: ĐẠT** phần nội dung và test. `tts`/`build`/`check-pack`: theo log dev pha B2, tester không chạy lại.

### pm nghiệm thu (08/12)
- 10/10 tiêu chí đạt. Commit `dee6e31` (tester; gồm ghi chú `thoi-tiet-va-thien-tai/05`, file chọn ảnh `khung-long`, `mary-anning`, sửa `title` `nha-dia-chat-lam-gi.json`). `[CẦN KIỂM]` mới (H 3 mục, G 1 mục) đã vào `docs/cho-duy.md` mục 9; cờ ASR VI tính chung *Đá và đất* (29 clip mới còn cờ) đã vào mục 8.
- Rubric: trượt 51/112 → 0/112. K14 máy 4·3·3·4·2·3·6 → 3·3·2·1·2·3·3 (không bài vượt trần 3). Ngoài lô 4 bài Discoverer đổi K14 trong trần, đã nhận (SK-140 Quyết định đã ghi). Chỗ nối *Thời tiết* 05 ở bài 06: đã nối lại (nợ lô 3 đóng). `vocab.palaeontologist`: không dạy ở bài đang hiện, ảnh dời về bài lưu kho `mary-anning`. Simulator: đã chạy, không nợ.
- Nợ chuyển SK-125 lô 4: `image_small`/`image_reused` của chủ đề (tính chung với SK-140).
