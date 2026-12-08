# SK-140 · Lô D4b Discoverer: viết lại #6 *Đá và đất* bài 08–14 (đất, bên dưới lớp đất) theo rubric K1–K16 (SK-125 giai đoạn 2)

Trạng thái: **done `0fe51ca`** (08/12, pm nghiệm thu cuối file) · Ngày: 2026-12-08 · Phụ trách: content-editor (I: bài 08–11; J: bài 12–14) → designer (ảnh mới nếu cần) → dev (pipeline) → ios-dev (test) · Tester: tester
Nguồn: như SK-139; thêm `docs/audit/sk-125-ra-mau-discoverer.md` (bài 14 *Xuống tới lõi Trái Đất* là bài rà mẫu, gợi ý tốt "Think of the egg white in the egg model." `da-va-dat/14:58` nên giữ); `content/discoverer/be-mat-trai-dat/03` (SK-131 đã dạy vỏ, manti, nhân bằng mô hình quả trứng).

## Mục tiêu
Bé Discoverer đọc 7 bài sau của *Đá và đất* là hiểu: mỗi bài có câu hỏi trục, ô Học mở bằng thứ quen, ý trước tên sau; ý khó thấy (đất là đá vụn trộn xác cây con vật mục, đất hình thành rất chậm, mỗi loại đất có hạt khác nhau, sinh vật trong đất làm lá mục thành mùn, nước thấm qua đất cát nhanh hơn đất sét, dưới đất là đá, vỏ dưới biển mỏng hơn vỏ dưới đất liền, sóng động đất cho biết nhân ra sao) có so sánh đời thường đúng khoa học; gợi ý và giải thích Quiz nói vì sao.

## Phạm vi
- 7 bài đang dùng `content/discoverer/da-va-dat/08-dat-gom-nhung-gi`, `09-cac-loai-dat-o-viet-nam` (tên bài đã chung: "Các loại đất: cát, sét, phù sa, đất đỏ"; không đổi slug), `10-the-nao-la-dat-tot` (*Sự sống trong đất*), `11-nuoc-tham-qua-dat-nao-nhanh-hon` (thí nghiệm công bằng, q4 biểu đồ cột), `12-duoi-lop-dat-la-gi`, `13-vo-trai-dat`, `14-xuong-toi-loi-trai-dat` (bài cuối chủ đề, Chơi `stack` 5 tầng).
- `_topic.md`: I sửa khối misconception và `## Lộ trình` của bài 08–11, J của bài 12–14; **đọc lại file ngay trước mỗi lần sửa**, không sửa phần chung (đề xuất ghi Thảo luận → G ở SK-139).
- **G4 với *Bề mặt Trái Đất* 03 (J):** bài 13, 14 dạy lại vỏ, manti, nhân mà Discoverer #1 bài 3 đã dạy. Các từ này là "đã học" (K14 không tính). Ô đầu nhắc lại ngắn (mô hình quả trứng), rồi đào sâu điều #1 chưa dạy (vỏ dày mỏng khác nhau, đá gốc dưới lớp đất, sóng động đất là manh mối); không dạy lại cùng mức. Ghi ở dòng tự chấm.
- **Bài 08 nối bài 06 (I):** đất có đá vỡ vụn từ phong hoá (bài 06, SK-139). Nếu H đổi tên/ý ở bài 06 (ví dụ bỏ chữ "weathering"), I theo; hai bên ghi Thảo luận ticket mình.
- **Bài 09 (I), G5:** ví dụ chung thế giới (đất cát, đất sét, đất phù sa ven sông lớn); đất đỏ ba-dan, phù sa sông Hồng/Mê Kông đứng cạnh, không là ví dụ duy nhất.
- Không sửa bài lưu kho. Chấm K1–K16, xếp bậc, sửa theo bậc. Ảnh: **chữ đổi, ảnh giữ** (như SK-139).
- Pipeline chung với SK-138, SK-139.

## Ngoài phạm vi
- Bài 01–07 (SK-139), chủ đề khác, bài lưu kho. Đổi thứ tự, tên, số bài; đổi `format`/DOK (trừ khi dựng lại cần, ghi lý do); đổi dạng Chơi `stack` bài 14 (test SK-117).

## Luật soạn (bắt buộc)
Như SK-139 mục "Luật soạn" (trần Discoverer K14 ≤ 3, core 2–4, câu ≤ 10 từ, ≤ 3 ví dụ mỗi ô, K16 ≤ 1 số mỗi ô, giải thích/gợi ý/`feedback` ≤ 10 từ mỗi câu, câu hỏi trục, ghép ý chính, miễn SK-135, bài học lô D1–D3, `[CẦN KIỂM]`, G1–G5). Dòng tự chấm ghi `> K1–K16 (SK-140, 08/12): …`. "Đã học" của K14: Discoverer #1–#5 và *Đá và đất* bài 01–07 (bản mới của SK-139; nếu G, H bỏ một từ bài sau cần, ghi Thảo luận và dạy lại tại chỗ).

## Tiêu chí nghiệm thu
- [x] 7/7 bài có dòng tự chấm và `> Câu hỏi trục:`; **tester chấm lại 2 bài trước TTS** (một của I, một của J; gồm bài 14) đủ K1–K16 và soát K5, K8, K10, K13 các bài còn lại; không trượt tiêu chí nặng.
- [x] `content-cli terms`: không bài 08–14 K14 máy > 3, hoặc phần vượt pm nhận có lý do; bảng trước → sau ở Thảo luận; `terms` cả nhóm Discoverer: không bài ngoài lô tăng K14 (hoặc pm nhận).
- [x] `validate` toàn kho 0 lỗi; `--key-points` 0 `key_point_picture` ở bài 08–14; `rubric_*` trước → sau ở Thảo luận; `rubric_axis_question` = 0 ở bài 08–14; `age_words_en`, `hint_too_long`, `hint_names_position` mới = 0 **trước TTS**.
- [x] Không `id:` cũ bị đổi/xoá ngoài khối bỏ có lý do; `version` đúng quy ước.
- [x] Bài 13, 14 có dòng tự chấm ghi cách xử G4 với *Bề mặt Trái Đất* 03 (nhắc lại ngắn, đào sâu gì).
- [x] Ảnh mới (nếu có) đúng giấy phép, credit, không AI; không khoá mồ côi, không con trỏ chết.
- [x] `tts` EN + VI (VI trên đầu ra EN), `build`, `check-pack`, `check-bundle` exit 0 (chung SK-138, SK-139); số clip mới ở Thảo luận; cờ ASR VI vào `cho-duy.md` mục 8. (pm 08/12: theo log dev B1 lần 2 và B2.)
- [x] Test iOS xanh: `KeyPointPicturesTests` (dòng `da-va-dat/dat-gom-nhung-gi`, `the-nao-la-dat-tot`, `duoi-lop-dat-la-gi`, `vo-trai-dat`, `xuong-toi-loi-trai-dat`, và bài 09, 11 nếu đổi ô ghép), `SK047FlowUITests` (`nuoc-tham-qua-dat-nao-nhanh-hon` q4 biểu đồ cột; `xuong-toi-loi-trai-dat` ~486), `SK117DiscovererPlayUITests.testRocksLesson14StackFiveToReward` (bài 14 `stack` 5 tầng, có ảnh nền), `SK047ShotsUITests` (bài 11 q4 nếu chạy), `SK089DeviceGapsUITests` nếu chạm; iPhone 16 (tắt tiếng) chơi trọn **một bài** của lô (đề xuất bài 14). Swap < 0,5 GB thì ghi nợ "chưa chạy simulator".
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận → pm cộng vào `cho-duy.md` mục 9.

## Phụ thuộc
- SK-139 (bài 06 → bài 08; từ đã học bài 01–07), SK-138 song song; một lần build, một lượt simulator chung. SK-141 trước pha A.
- Test ghi cứng chữ/khoá: `QuizWaveOneTests.swift` ~617–629 (`KeyPointPicturesTests`); `SK047FlowUITests.swift` ~230–256 (bài 11 q4 `picture_bar_chart`), ~486 (bài 14); `SK047ShotsUITests.swift` ~77–79; `SK117DiscovererPlayUITests.swift` ~38, ~180–182 (bài 14 `stack`); `SK089DeviceGapsUITests.swift` ~76.

## Quyết định đã ghi
- (pm 08/12) Chia lô D4 và chép luật K14, `age_words_en`: xem SK-139 "Quyết định đã ghi".
- (pm 08/12) Hai content-editor: I bài 08–11, J bài 12–14.
- (pm 08/12, sau dev pha A) **Bài 14 `earthquake waves`: nhận ở mức bài** (máy 4 / thật 3). Cụm ghép từ hai từ đã học/đời thường (`earthquake` dạy ở *Bề mặt Trái Đất* 05, `waves`), nghĩa tự hiểu được ("sóng từ trận động đất"), chỉ là nhãn ô. J ghi lý do ở dòng tự chấm. Luật máy "cụm toàn từ đã gặp thì không tính" ghi nợ cho dev (không làm ở lô này).
- (pm 08/12, sau dev pha A) **Ngoài lô:** `cay-song-the-nao/04` K14 1 → 2 (`nutrients` nay gặp lần đầu ở đó vì bài 10 bỏ `nutrient`), trong trần, nhận. `anh-sang-bong-va-cau-vong/06` 2 → 1, không việc.
- (pm 08/12, sau dev pha A) **Ghép ý chính:** `dat-gom-nhung-gi` [1,4,3] → [2,3,4]; thêm `cac-loai-dat-o-viet-nam` [1,2,4] (→ ios-dev). Lỗi trước TTS: `age_words_en` `08:549`, `11:413`, `11:435` (I), `13:206` (J); alt VI ô `explore_black` bài 09 "đất sẫm màu" (I).
- (pm 08/12, sau tester chấm lại) **Vòng 3 sửa theo tester:** sửa hết 6 lỗi nặng (06 q4 K10, 08 w1 "resin" K10, 09 q6 K10, 02 ý 1 K8, 02 ô Lỗ K1/K3, 02 ô cuối K5) và các lỗi nhẹ chỉ đổi chữ (`07:571` `age_words_en`, `12:235`/`12:412` `alt_words_en`, `14:549`, hint trùng `14:456`/`14:609`, `13:550`, `11:180`, K13, K9). Lỗi nhẹ cần ảnh mới thì giữ, ghi nợ (như SK-137). Nhận đổi brief w1 bài 08 sang `tray_amber_group` (content-editor vòng 2), designer trỏ `same_as` theo.
- (pm 08/12, sau dev đo lại vòng 3) **Ngoài lô đổi K14, nhận cả bốn** (đều ≤ 3): Discoverer #7 bài 03 (`gas`), #10 bài 03 (`deltas`, vì bài 09 đổi "delta" → "plain"), #11 bài 04 (`nutrients`), #12 bài 06 (bớt `length`). Bài vượt trần cả nhóm Discoverer 25 → 20. Trước TTS sửa `vocab_item_uses_lesson_word` `14:553` (q5 điền "mantle", từ của bài trước).
- (pm 08/12, designer hỏi) **Cảnh báo `images check` có từ trước** (`red_soil`, `earthworm`, `humus`, ảnh bài 14 hiện hai lần): designer sửa ở vòng này nếu chỉ cần trỏ sang ảnh khác đã có trong kho (không ảnh mới); không thì ghi nợ.
- (pm 08/12) **Bài 13, 14 không bị coi là trùng G4 nếu đào sâu**: #1 bài 3 dạy ba lớp và mô hình quả trứng; *Đá và đất* 13 dạy vỏ dày mỏng khác nhau, 14 dạy cách nhà khoa học biết bên trong (sóng động đất). Giữ hai bài (Oak *rocks-and-soils* không có hai bài này nhưng danh mục SK-062/SK-063 đã thêm, không đổi số bài ở lô viết lại).

## Câu hỏi còn mở

## Thảo luận

### dev số trước (HEAD 3a98ec3)
(dev 08/12) Đo trên bản chép `git archive HEAD content tools/content-cli/data` ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk138-140/head/` (không đụng `content/` đang sửa), bằng `content-cli` **sau SK-141** (đã bỏ `plate` khỏi `common-words-en.txt`, K8 có dạng không mạo từ), `--content-root` trỏ vào bản chép. `terms` bỏ qua bài lưu kho. Lệnh chạy lại sau khi sửa, từ `tools/content-cli`: `node src/cli.ts validate ../../content/<nhóm>/<chủ đề> --min-app-version 0.4.0 --key-points` và `node src/cli.ts terms ../../content/<nhóm>/<chủ đề>`; cả nhóm: `node src/cli.ts terms ../../content/<nhóm>`. Bản lưu cả nhóm để pha A so "ngoài lô có bài nào đổi K14": `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk138-140/pre/terms-group-scientist.txt` (426 dòng), `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk138-140/pre/terms-group-discoverer.txt` (685 dòng), `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk138-140/pre/terms-group-explorer.txt` (456 dòng).
**Toàn kho `validate` (HEAD + SK-141): 0 lỗi · 959 cảnh báo · miễn 14 chỗ bằng `>` (rubric_lead_sentence 13, rubric_number_density 1).** (959 = 955 trước SK-141 + 3 `rubric_key_point_name` mới + 1 `rubric_lead_sentence` mới ở `be-mat-trai-dat/05` vì `plates` nay là từ mới.) Số bài vượt trần K14: Scientist 15, Discoverer 25.

#### Discoverer #6 `da-va-dat` (14 bài đang dùng; bài 01–07 thuộc SK-139, 08–14 thuộc SK-140; bài lưu kho `04-thang-do-cung-mohs`, `06-da-dung-lam-gi`, `09-nhieu-cach-tao-thanh-hoa-thach`, `10-mary-anning-nguoi-san-hoa-thach`, `15-nha-dia-chat-lam-gi` bị bỏ qua)
`validate --min-app-version 0.4.0 --key-points`: 0 lỗi · 62 cảnh báo (cả chủ đề); theo mã: `rubric_axis_question` 14 · `rubric_key_point_name` **2** (K8 mới của SK-141) · `rubric_lead_sentence` 4 · `rubric_number_density` 0 · `rubric_sentence_length` 0 · `rubric_term_ceiling` 6 (tổng `rubric_*` = **26**) · `read_paragraph_chars` 0 · `age_words_en` 1 · `hint_too_long` 0 · `hint_names_position` 0 · `key_point_picture` 4. Mã khác ≠ 0: `md_needs_check` 15 · `topic_play_repeat` 8 · `topic_quiz_same_sequence` 5 · `alt_words_en` 2 · `vocab_item_uses_lesson_word` 1. Chỗ miễn bằng dòng `>`: 0.
Theo bài (`rubric_*`): **SK-139 (01–07):** 01 axis 1, key_point_name 1, lead 1, term_ceiling 1 · 02 axis 1, lead 1 · 03 axis 1 · 04 axis 1, term_ceiling 1 · 05 axis 1 · 06 axis 1 · 07 axis 1, term_ceiling 1. **SK-140 (08–14):** 08 axis 1, term_ceiling 1 · 09 axis 1, lead 1, term_ceiling 1 · 10 axis 1 · 11 axis 1 · 12 axis 1, lead 1 · 13 axis 1 · 14 axis 1, key_point_name 1, term_ceiling 1.
`rubric_key_point_name` mới (SK-141, dạng không mạo từ): `01-lam-quen-voi-da.md:29` ý 2 "Rock is natural. It comes from inside Earth." (`natural` là từ in đậm/từ vựng; ý này mô tả tính chất, có thể miễn `> K8:` hay đổi chữ) · `14-xuong-toi-loi-trai-dat.md:30` ý 2 "At the very centre, the inner core is solid metal." (`solid metal`/`inner core` là thuật ngữ mở vị ngữ).
`key_point_picture` (4): `01:27` ý 1 và 3 cùng nhắm ô 4 (điểm 2, 5), app cho ý 1 → ô 1 · `02:30` ý 3 chung 0–1 từ, thẻ Tổng kết lấy ô 3 "Holes" · `09:25` ý 1 và 3 cùng nhắm ô 1 (6, 2), ý 3 → ô 3 · `11:26` ý 1 và 3 cùng nhắm ô 3 (2, 5), ý 1 → ô 1 "Plan". `age_words_en` (1): `14:555` quiz 4 explanation_wrong 11 từ ("The mantle is hot rock between the crust and the core."). Bài vượt trần K14 (trần 3): **01, 04, 07, 08, 09, 14** (6 bài).
K14 máy (`terms`):
- SK-139: bài 01: **4 (!)** material, natural, cliff, quarry · 02: 3 magnifying glass, granite, pumice · 03: 3 properties, hardness, scratch test · 04: **4 (!)** pressure, igneous rock, sedimentary rock, metamorphic rock · 05: 2 permeable, impermeable · 06: 3 erosion, natural forces, cave · 07: **6 (!)** minerals, imprint, amber, resin, decay, sediment
- SK-140: bài 08: **4 (!)** organic matter, jar test, silt, prediction · 09: **4 (!)** sandy soil, alluvial soil, texture, loam · 10: 3 tunnels, humus, nutrient · 11: 3 fair test, measure, data · 12: 3 topsoil, bedrock, subsoil · 13: 1 ocean floor · 14: **4 (!)** outer core, liquid, inner core, earthquake waves
<details><summary>--key-points (ghép ý chính với ô Học, bản HEAD, 14 bài đang dùng; 5 bài lưu kho đã lược)</summary>

```
Ghép ý chính với ô Học (KeyPointPictures.match, validate --key-points):
01-lam-quen-voi-da.md
  ô: 1 "Mountains and cliffs" · 2 "Rivers and seas" · 3 "From the ground" · 4 "Made slowly by nature"
  ý 1 → ô 1 "Mountains and cliffs" · 1 từ chung (rock) · điểm theo ô [1, 1, 1, 2]
  ý 2 → ô 3 "From the ground" · 4 từ chung (rock, natural, insid, earth) · điểm theo ô [1, 1, 4, 1]
  ý 3 → ô 4 "Made slowly by nature" · 5 từ chung (rock, form, slowly, long, tim) · điểm theo ô [1, 1, 1, 5]
02-nhin-ky-cac-loai-da.md
  ô: 1 "Look closely" · 2 "Grains" · 3 "Holes" · 4 "Layers"
  ý 1 → ô 1 "Look closely" · 6 từ chung (magnify, glas, help, look, closely, rock) · điểm theo ô [6, 1, 0, 1]
  ý 2 → ô 2 "Grains" · 2 từ chung (rock, grain) · điểm theo ô [1, 2, 1, 2]
  ý 3 → ô 3 "Holes" · 0 từ chung · điểm theo ô [1, 1, 0, 1]
03-da-nao-cung-hon.md
  ô: 1 "Scratch test" · 2 "Soft rocks" · 3 "Hard rocks" · 4 "Properties"
  ý 1 → ô 1 "Scratch test" · 3 từ chung (test, rock, scratch) · điểm theo ô [3, 2, 2, 1]
  ý 2 → ô 2 "Soft rocks" · 4 từ chung (soft, rock, scratch, easily) · điểm theo ô [2, 4, 3, 1]
  ý 3 → ô 4 "Properties" · 5 từ chung (hardnes, property, use, group, rock) · điểm theo ô [1, 1, 1, 5]
04-da-sinh-ra-the-nao.md
  ô: 1 "From melted rock" · 2 "From layers" · 3 "Changed rock" · 4 "Clues in rock"
  ý 1 → ô 1 "From melted rock" · 3 từ chung (rock, melt, cool) · điểm theo ô [3, 1, 2, 2]
  ý 2 → ô 2 "From layers" · 5 từ chung (layer, sand, mud, pres, rock) · điểm theo ô [1, 5, 1, 1]
  ý 3 → ô 3 "Changed rock" · 4 từ chung (heat, pressur, chang, rock) · điểm theo ô [1, 1, 4, 1]
05-da-nao-tham-nuoc.md
  ô: 1 "Water test" · 2 "Permeable" · 3 "Bubbles" · 4 "Impermeable"
  ý 1 → ô 1 "Water test" · 5 từ chung (drop, water, rock, watch, closely) · điểm theo ô [5, 2, 2, 2]
  ý 2 → ô 2 "Permeable" · 5 từ chung (permeabl, rock, let, water, soak) · điểm theo ô [2, 5, 3, 2]
  ý 3 → ô 4 "Impermeable" · 4 từ chung (impermeabl, rock, keep, water) · điểm theo ô [2, 2, 3, 4]
06-da-bi-bao-mon-theo-thoi-gian.md
  ô: 1 "Natural forces" · 2 "Weathering" · 3 "Erosion" · 4 "Slowing it down"
  ý 1 → ô 1 "Natural forces" · 7 từ chung (rain, wind, heat, root, chang, rock, slowly) · điểm theo ô [7, 1, 0, 1]
  ý 2 → ô 2 "Weathering" · 5 từ chung (weather, break, rock, smaller, piec) · điểm theo ô [1, 5, 0, 0]
  ý 3 → ô 3 "Erosion" · 5 từ chung (erosion, carry, away, new, plac) · điểm theo ô [0, 1, 5, 1]
07-hoa-thach-hinh-thanh-the-nao.md
  ô: 1 "Not just dinosaurs" · 2 "Turned to rock" · 3 "Imprint" · 4 "In amber"
  ý 1 → ô 2 "Turned to rock" · 6 từ chung (mineral, slowly, turn, bon, shell, rock) · điểm theo ô [1, 6, 1, 0]
  ý 2 → ô 3 "Imprint" · 3 từ chung (fossil, imprint, shap) · điểm theo ô [1, 0, 3, 0]
  ý 3 → ô 4 "In amber" · 6 từ chung (sticky, resin, trap, small, animal, amber) · điểm theo ô [0, 0, 0, 6]
08-dat-gom-nhung-gi.md
  ô: 1 "Jar test" · 2 "Bits of rock" · 3 "Organic matter" · 4 "Tiny spaces"
  ý 1 → ô 1 "Jar test" · 4 từ chung (water, soil, settl, layer) · điểm theo ô [4, 0, 1, 2]
  ý 2 → ô 4 "Tiny spaces" · 4 từ chung (soil, tiny, air, water) · điểm theo ô [2, 3, 1, 4]
  ý 3 → ô 3 "Organic matter" · 4 từ chung (soil, organic, matter, dead) · điểm theo ô [1, 0, 4, 1]
09-cac-loai-dat-o-viet-nam.md
  ô: 1 "Sand and clay" · 2 "Alluvial soil" · 3 "Red soil" · 4 "Black soil"
  ý 1 → ô 1 "Sand and clay" · 6 từ chung (sandy, soil, big, grain, clay, tiny) · điểm theo ô [6, 1, 1, 2]
  ý 2 → ô 2 "Alluvial soil" · 4 từ chung (river, mak, alluvial, soil) · điểm theo ô [1, 4, 4, 1]
  ý 3 → ô 3 "Red soil" · 1 từ chung (soil) · điểm theo ô [2, 1, 1, 1]
10-the-nao-la-dat-tot.md
  ô: 1 "Living in soil" · 2 "Tunnels" · 3 "Roots" · 4 "Humus"
  ý 1 → ô 1 "Living in soil" · 6 từ chung (worm, ant, plant, root, liv, soil) · điểm theo ô [6, 2, 2, 1]
  ý 2 → ô 2 "Tunnels" · 6 từ chung (worm, ant, tunnel, let, air, water) · điểm theo ô [2, 6, 0, 0]
  ý 3 → ô 4 "Humus" · 5 từ chung (dead, leav, rot, dark, humu) · điểm theo ô [1, 0, 3, 5]
11-nuoc-tham-qua-dat-nao-nhanh-hon.md
  ô: 1 "Plan" · 2 "Keep it fair" · 3 "Results" · 4 "Do it better"
  ý 1 → ô 1 "Plan" · 0 từ chung · điểm theo ô [0, 0, 2, 0]
  ý 2 → ô 2 "Keep it fair" · 3 từ chung (fair, chang, thing) · điểm theo ô [0, 3, 0, 1]
  ý 3 → ô 3 "Results" · 5 từ chung (water, through, big, grain, tiny) · điểm theo ô [0, 0, 5, 0]
12-duoi-lop-dat-la-gi.md
  ô: 1 "Topsoil" · 2 "Subsoil" · 3 "Broken rock" · 4 "Bedrock"
  ý 1 → ô 1 "Topsoil" · 5 từ chung (topsoil, top, dark, full, humu) · điểm theo ô [5, 2, 0, 0]
  ý 2 → ô 2 "Subsoil" · 3 từ chung (below, paler, soil) · điểm theo ô [0, 3, 2, 1]
  ý 3 → ô 4 "Bedrock" · 5 từ chung (bottom, bedrock, solid, rock, piec) · điểm theo ô [0, 0, 1, 5]
13-vo-trai-dat.md
  ô: 1 "Under your feet" · 2 "Thin as an eggshell" · 3 "Thick and thin" · 4 "The deepest hole"
  ý 1 → ô 2 "Thin as an eggshell" · 3 từ chung (crust, thin, earth) · điểm theo ô [2, 3, 2, 0]
  ý 2 → ô 3 "Thick and thin" · 4 từ chung (crust, land, thicker, sea) · điểm theo ô [2, 1, 4, 0]
  ý 3 → ô 4 "The deepest hole" · 6 từ chung (deepest, hol, peopl, drill, get, through) · điểm theo ô [0, 0, 0, 6]
14-xuong-toi-loi-trai-dat.md
  ô: 1 "Two parts" · 2 "Outer core" · 3 "Inner core" · 4 "Earthquake waves"
  ý 1 → ô 2 "Outer core" · 5 từ chung (outer, cor, hot, liquid, metal) · điểm theo ô [2, 5, 2, 0]
  ý 2 → ô 3 "Inner core" · 4 từ chung (inner, cor, solid, metal) · điểm theo ô [2, 2, 4, 0]
  ý 3 → ô 4 "Earthquake waves" · 2 từ chung (earthquak, wav) · điểm theo ô [0, 0, 0, 2]
```
</details>

### content-editor J (bài 12–14, 08/12, nháp AI)
Chỉ sửa 3 bài `12`, `13`, `14`, khối misconception (`soil_goes_down_forever`, `crust_same_thickness`, `cannot_know_core`) và `## Lộ trình` bài 12–14 trong `_topic.md`, ticket này. Không chạy lệnh: số đếm tay (từ, K14, ghép ý chính); chưa `validate`/`terms`/`--key-points` (→ dev pha A, tester).

| Bài | Bậc | Mức sửa | Trượt trước → sau (tay) | K14 tay |
| --- | --- | --- | --- | --- |
| 12 `duoi-lop-dat-la-gi` | viết lại chữ (đếm luật ra "dựng lại": K1, K3, K4, K5, K8 = 5 nặng, nhưng K1/K3/K8 chung gốc "mở bằng tên"; không đổi thứ tự ô, Chơi, format → pm xác nhận bậc) | trục; ô đầu mở bằng khu vườn; ý chính tả trước, tên sau; ví dụ ≤ 3 mỗi ô; so sánh "kem trên bánh"; giải thích, gợi ý Khởi động, Quiz | nặng 5 (K1, K3, K4, K5, K8) + nhẹ 2 (K13, K15) → 0 | 3 (topsoil, subsoil, bedrock) |
| 13 `vo-trai-dat` | viết lại chữ | trục hai vế; ô đầu nhắc mô hình quả trứng (G4); câu hỏi dẫn ở ô 2; so sánh "rễ núi"; bỏ số "hai mươi năm"; giải thích, gợi ý | nặng 2 (K4, K5) + K1 sát ngưỡng + nhẹ 2 (K13, K15) → 0 | 2 (ocean floor, drill); thick, thin tính từ thường |
| 14 `xuong-toi-loi-trai-dat` | dựng lại theo luật đếm (6 nặng: K1, K3, K4, K5, K8, K14), mức sửa thực là viết lại chữ sâu; giữ thứ tự ô, Chơi `stack` 5 tầng, format và đáp án 6 câu Quiz | trục "How do we know…?"; ô đầu mô hình quả trứng; ý chính 1, 2 viết lại; so sánh "xe buýt", "gõ dưa"; mọi giải thích, gợi ý | nặng 6 + nhẹ 4 (K7, K11, K12, K13, K15) → 0 nặng; K11 nhẹ còn 1 (q5 "định nghĩa → tên", xem dưới) | 3 (outer core, inner core, liquid); máy HEAD 4 gồm `earthquake waves` |

**Cách xử G4 (đã ghi ở dòng tự chấm từng bài):** bài 13, 14 ô đầu chỉ nhắc mô hình quả trứng ("In the egg model, we stand on the outside layer"; "In the egg model, the core is the yolk"), không dạy lại tên ba lớp. Đào sâu điều #1 chưa dạy: bài 13 = vỏ dày mỏng khác nhau (dày dưới núi, mỏng dưới biển), đá gốc là phần trên của vỏ, hố khoan sâu nhất chưa xuyên hết vỏ; bài 14 = nhân hai phần (ngoài chảy chậm, trong bị ép chặt nên rắn) và sóng động đất là manh mối biết bên trong. Bài 12 không chạm #1.

**Id bỏ:** không (không xoá khối nào; chỉ bỏ ví dụ `examples.N` thừa, không có `id:`). **Version tăng:** không (mọi thay đổi là chữ cùng nghĩa, cùng đáp án, cùng lựa chọn). **Khối mới `id:` trống:** không. **Format/DOK/đáp án/Chơi giữ nguyên** (kể cả `q5` bài 14 `version: 3`).

**Giữ gợi ý tốt:** w1 bài 14 "Think of the egg white in the egg model." (`14:58`) giữ nguyên, thêm vào đó q5 bài 14 gợi ý cùng khuôn "Think of the egg white under the shell."

**Chữ đổi cần clip mới (EN + VI), ước lượng cận trên:** bài 12 ≈ 40 chuỗi (ý chính, 4 câu chính, ví dụ, 3 w, Quiz giải thích/gợi ý/feedback); bài 13 ≈ 35 (ý chính giữ; 4 ô, ví dụ, w, Quiz, "skin"); bài 14 ≈ 45 (ý chính 1, 2, 4 ô, ví dụ, w, Quiz). Chưa so chuỗi với cache; → dev đo.

**Ảnh → designer:** không ảnh mới, không brief mới (ảnh giữ). Phải đổi chữ `alt` EN q5 bài 13 ("peel" → "skin", "rind" → "skin") đã sửa trong file. Lưu ý với designer: (1) bài 13 ô 1 "Under your feet" hình `explore_under_feet` nay đi với câu "In the egg model, we stand on the outside layer": hình mặt cắt có bạn nhỏ đứng trên đất vẫn hợp, không cần đổi; (2) bài 12 w1 dùng lại `q4_pale`, `q4_dark` của bài 09 (SK-140 I có thể đổi/bỏ ảnh bài 09: I báo nếu đổi key), cùng với `explore_organic`, `explore_jar`, `q6`, `clay`, `tray_*` của bài 08 và `earthworm`, `explore_roots`, `explore_humus` của bài 10; nếu I bỏ khoá nào thì brief "Dùng lại hình" của bài 12 gãy.

**Tác động test → ios-dev:** (tính tay theo `KeyPointPictures.match` mẫu `--key-points` HEAD ở trên; chưa chạy) `KeyPointPicturesTests` giữ **`duoi-lop-dat-la-gi` [1, 2, 4], `vo-trai-dat` [2, 3, 4], `xuong-toi-loi-trai-dat` [2, 3, 4]**. Điểm dự kiến [ô1..ô4]: bài 12 ý 1 → [≥5, 1, 0, 0], ý 2 → [1, 6, 0, 0], ý 3 → [0, 0, 1, ≥6]; bài 13 ý 1 → [0, 3, 2, 0] (ô 2 vẫn thắng, sát nên tester chạy `--key-points`), ý 2, 3 giữ; bài 14 ý 1 → [1, ≥7, 3, 0], ý 2 → [1, 3, ≥6, 0], ý 3 → [0, 0, 0, 2]. `SK117…testRocksLesson14StackFiveToReward`, `SK047FlowUITests` ~486 (bài 14) không ghi cứng chữ, chỉ chơi theo gói: không cần sửa; Chơi, nhãn thẻ, số tầng không đổi.

**`[CẦN KIỂM]` mới (→ pm cộng `cho-duy.md` mục 9):** (1) bài 12: "đất mỏng như lớp kem phủ trên bánh" (độ mỏng của lớp đất so với đá gốc bên dưới); "lớp đất dưới nhạt màu vì ít mùn, chặt hơn". (2) bài 13: "phần vỏ dày dưới núi vươn xuống như rễ"; "dưới biển vỏ là đá dung nham sẫm màu" (cũ, giữ); "gần hơn lớp manti" (cũ). (3) bài 14: "nhân trong bị ép chặt như người trên xe buýt đông" (điểm khác: xe buýt không nóng, người vẫn cựa); "sóng động đất như gõ vào quả dưa để nghe bên trong"; "một số sóng dừng lại ở phần nhân lỏng" (cũ: sóng ngang không qua chất lỏng).

**Chưa chắc / đề xuất:**
1. `earthquake waves` (nhãn ô 4 và ý chính 3 bài 14): HEAD máy đếm 4 (outer core, liquid, inner core, earthquake waves). Sau viết lại vẫn 4. Đề nghị pm/dev nhận hoặc thêm `earthquake waves` (dòng nhiều từ đúng nhãn, không là khối từ vựng) vào `non-concept-words-en.txt`; `earthquake` đã học ở #1 bài 5.
2. Bài 14 q5 (`fill_blank_bank`, "The hot rock under the crust is the {1}") còn là câu "định nghĩa → tên" thứ hai ở Quiz (K11 nhẹ; q2 là câu tính chất). Đổi sang dạng khác phải đổi đáp án/ảnh, ngoài mức "viết lại chữ"; để pm quyết (giữ, hay đổi ở lượt sau).
3. Bài 12 cần `humus` còn là từ ở bài 10 (I) và `fair test` ở bài 11 (w1 hint); bài 12 w2 đã bỏ chữ "weathering" nên không phụ thuộc cách đặt tên của bài 06 (H).
4. Bài 13 q5: "peel", "rind" → "skin" (nhãn/giải thích/alt) để bớt từ lạ; VI giữ "vỏ cam", "vỏ dưa hấu". Thẻ Thưởng `mountain_roots_card` giờ lặp ý "rễ núi" của ô Chỗ dày chỗ mỏng (vẫn đúng, "Em có biết?" nhắc lại); không đổi.
5. Phần chung `_topic.md` (Câu hỏi lớn): không cần đổi chữ (đề xuất → G).
6. Chưa có TTS/ASR; câu VI mới viết theo luật TTS (số bằng chữ, không ký hiệu). "xe buýt" và "manti" có thể cần nghe thử.

### content-editor I (bài 08–11, 08/12, nháp AI)
Chỉ sửa 4 bài `08`–`11`, khối misconception `soil_was_always_there` (giữ), `all_soil_is_same`, `all_soil_drains_same`, `dead_leaves_rot_alone` (chỉ `note`/`correction` chỗ cần) và `## Lộ trình` bài 08–11 trong `_topic.md`, ticket này. Không chạy lệnh: số đếm tay (từ, K14, ghép ý chính); chưa `validate`/`terms`/`--key-points` (→ dev pha A, tester). Chi tiết trượt trước → sau nằm ở dòng `> K1–K16 (SK-140, 08/12)` và `> Soát K5, K8, K10, K13` của từng bài.

| Bài | Bậc | Mức sửa | Trượt trước → sau (tay) | K14 tay |
| --- | --- | --- | --- | --- |
| 08 `dat-gom-nhung-gi` | viết lại chữ | trục "What is hiding in a handful of soil?"; ô cuối "Spaces" trả lời; ý chính viết lại, khớp ô [2,3,4]; ví dụ ≤ 3 mỗi ô; w1, w2 giải thích; mọi hint/explanation/feedback Quiz ≤ 10 từ, có "so" hay so sánh; w2 bỏ chữ "weathering" | trục, ghép ý chính, K13, K14 (có `prediction`) → 0 nặng | 3 (silt, clay, organic matter); bỏ `prediction` |
| 09 `cac-loai-dat-o-viet-nam` | viết lại chữ | trục "How do soils differ from place to place?"; ví dụ thế giới trước, đất phù sa sông Hồng, Cửu Long và đất đỏ ba-dan đứng cạnh (G5); ô 4 đổi nhãn "Black soil" → "Dark soil" (key `explore_black` giữ); "delta" → "plain"; ý chính khớp ô [1,2,4]; K10 thêm ví dụ "small, fine grains that crumble" ở ô 3 | trục, ghép ý chính, K13, K14 (`texture`, `loam`) → 0 nặng | 3 (sandy soil, alluvial soil, red soil); bỏ `texture`, `loam` |
| 10 `the-nao-la-dat-tot` | viết lại chữ | trục "What lives in soil, and what does it do?"; ô cuối trả lời; ý chính 2 và 3 viết lại (tả trước, "We call them tunnels"/"We call it humus" sau); mọi hint/explanation/feedback Quiz | trục, K13, K14 (`nutrient`) → 0 nặng | 3 (earthworm, tunnel, humus); `organic matter` ôn từ bài 8; bỏ `nutrient` |
| 11 `nuoc-tham-qua-dat-nao-nhanh-hon` | viết lại chữ | trục "How can we be sure which soil is fastest?"; ô cuối trả lời; ý chính 1, 2 viết lại; ô 1–4 còn 3 ví dụ (bỏ ví dụ an toàn, G3); so sánh cuộc đua công bằng; ô Results thêm "garden soil has smaller grains than sand" (K10 cho q6); mọi giải thích/gợi ý | trục, K3, K10 (q6), K13, K15 (ô 4 ví dụ) → 0 nặng | 3 (fair test, bar chart, data) |

**Id bỏ:** bài 08 `prediction` (f9821301-0dbc-4199-8716-5a574a6e88db); bài 09 `texture` (89388d64-3e4a-4ee2-b5d4-32c66e4ab8c9), `loam` (4ac2b0e0-55e9-4d22-8509-2dee6304e177); bài 10 `nutrient` (deb17c51-1283-4b8c-835f-5d184e417f9c); bài 11 không.
**Version tăng:** bài 08 `explore` 1→2, w2 1→2 (bỏ "weathering"; xem bài 08 file); bài 09 `explore` 2→3; bài 10 `explore` 2→3, q1 2→3; bài 11 `explore` 1→2, w1 2→3, w2 1→2, q1 1→2. Còn lại giữ.
**Khối mới `id:` trống:** bài 09 extra `silt`; bài 10 extra `organic_matter`. Bài 08, 11 không.

**Ảnh → designer (chữ đổi, ảnh giữ; không ảnh mới):** (1) chủ sở hữu ảnh dời: bài 08 `prediction` bỏ nên `same_as` gốc chuyển sang `q1` của bài 08 (hình vẽ lọ vừa lắc, brief đầy đủ trong file); bài 09 `texture` bỏ nên gốc chuyển sang `q1` của bài 09; bài 09 w1 dùng lại `q1` bài 08; bài 10 `nutrient` bỏ (ảnh `tray_rotting_leaves` mất một chỗ dùng, vẫn còn thẻ và q1), extra `organic_matter` dùng lại `explore_organic` bài 08. (2) `alt` có chữ "delta" ở bài 09 và bài 10 w1 (nhãn "a rice field on a plain"): kiểm tên file/alt. (3) bài 09 ô 4 nhãn VI "Đất sẫm màu": ảnh cũ giữ, `alt` kiểm xem còn nói "đen".

**Tác động test → ios-dev (`KeyPointPicturesTests`, tính tay theo `KeyPointPictures.match`, chưa chạy):** `dat-gom-nhung-gi` [1,4,3] → **[2,3,4]**; `cac-loai-dat-o-viet-nam` [1,2,3] → **[1,2,4]** (ô 3 nay không khớp ý nào, ô 4 ứng ý 3); `the-nao-la-dat-tot` giữ **[1,2,4]**; `nuoc-tham-qua-dat-nao-nhanh-hon` giữ **[1,2,3]**. Bài 11 q4 `picture_bar_chart` giữ nguyên bar, option, `chart.unit`, key nên `SK047FlowUITests` không đổi. Tester chạy `--key-points` xác nhận (đếm tay có thể lệch 1 điểm ở bài 08 ý 1 ↔ ô 2 và bài 09 ý 3 ↔ ô 4).

**Phụ thuộc chéo:** (1) bài 08 w2 dùng lại ý "roots push into cracks" của bài 06 (H) và w1 dùng amber/lớp của bài 07 (H); nếu H đổi, báo I. (2) `recall_from` các bài ngoài chủ đề đang dùng slug 08–11 (`cay-song-the-nao` 01, 02, 04; `song-ho…` 03; `scientist/da-dang-su-song` 06): giữ ý (humus, tiny spaces, fair test), slug không đổi. (3) Bài 12 (J) dùng lại ảnh 08, 09, 10 và ý `humus`, `fair test`: các khoá ảnh giữ trừ `prediction`, `texture`, `nutrient` (không J nào dùng).

**`[CẦN KIỂM]` mới (→ pm `cho-duy.md` mục 9):** bánh quy (so sánh mảnh đá vụn), vỏ chuối mục, bi trong lọ (khe hở), đường và bột mì (cỡ hạt), gỉ trên đinh cũ (đất đỏ), cành cây đảo ngược (rễ như cành), bùn ao (lắng), "fine grains" của đất đỏ, giun và sinh vật nhỏ "ăn" lá, cuộc đua công bằng (so sánh trẻ Việt quen), "garden soil has smaller grains than sand" và các ví dụ cũ về đất sét. Chuột chũi (bài 10 q3) có ở Việt Nam, [CẦN KIỂM].

**TTS (→ dev):** chạy lại cho mọi hint/explanation/feedback Quiz và Khởi động của 4 bài; Mục tiêu, trục, ý chính, câu chính và ví dụ ô Học đổi; từ mới `silt` (bài 09), `organic_matter` (bài 10); nhãn ô bài 09 "Dark soil". Nghe thử "humus" (dễ nghe thành "hummus").

**Chưa chắc / đề xuất:**
1. Phần chung `_topic.md` (→ G): bảng Từ vựng (dòng 811, 827, 903, 904, 958, 960) còn `prediction`, `texture`, `loam`, `nutrient`; Câu hỏi lớn có thể thêm trục mới nếu G muốn đồng bộ. Tôi không sửa.
2. Bài 11 ô Do it better bỏ dặn găng tay, rửa tay (G3). Nếu PM muốn giữ an toàn trong bài, đưa vào ô "Cùng người lớn" (hiện chỉ có ở mục Thí nghiệm ở nhà của Ghi chú cho dev).
3. Ý chính 2 bài 08, 10, 11 dùng "We call it/them X" sau lời tả, không là "X is called Y"; nếu tester đọc rubric nghiêm hơn thì sửa thành lời tả + tên ở ô.
4. Bài 08 và 10 có "organic matter" ở ý chính, dạng "We call it organic matter" (bài 08), nên ô Học là nơi giới thiệu; bài 10 chỉ ôn, đừng tính K14 mới.

### dev pha A (08/12; swap đầu lượt 12,96 / 14 GB used, free 1,38 GB; cuối lượt 13,66 GB, free 1,70 GB; chưa TTS, chưa build, chưa images fetch)
(dev 08/12; `content-cli` sau SK-141; "trước" = mục `dev số trước` ở trên. Phần này là *Đá và đất* **cả 14 bài**: 01–07 → SK-139, 08–14 → SK-140; SK-139 chỉ trỏ về đây. Cây làm việc chỉ chạm `ids`. Số "sau" đo trên bản chép ở scratchpad; ở chủ đề này không cần vá gì, bản chép chỉ để gom chung với Scientist #4, nên số này là số thật.) Phần Scientist ghi ở `SK-138` (có **14 lỗi chặn** của content-editor E, không phải của chủ đề này).

**LỖI CHẶN ở *Đá và đất*: không.** `validate --min-app-version 0.4.0 --key-points`: **0 lỗi · 37 cảnh báo** (62 trước). Không `md_ref_unknown`, không vocab < 4, không `image_reuse_target_missing`.

**`ids`:** 3 id mới điền ở chủ đề này: bài 04 `magma` (`303df641-a746-49af-86e8-9bcc0fe591fa`, dòng 635; G, SK-139) · bài 09 `silt` (`c1cdc34f-91ff-4242-bec0-6ddb49df90c9`, dòng 710; I) · bài 10 `organic_matter` (`4e689936-7331-4ff6-88c6-97900f2a2958`, dòng 704; I). Bỏ id (`git diff` dòng `-id:`) 11, **đúng từng id danh sách G, H, I**: G `cliff` (01), `property` (03), `igneous_rock`, `sedimentary_rock`, `metamorphic_rock` (04) · H `decay`, `minerals` (07) · I `prediction` (08), `texture`, `loam` (09), `nutrient` (10). F và J không bỏ id. **Không dòng nào ngoài danh sách.**

**Cảnh báo theo mã, trước (HEAD) → sau (cả chủ đề 14 bài; số trước từ `dev số trước`):** 62 → 37.
| mã | trước → sau | SK-139 (01–07) | SK-140 (08–14) |
| --- | --- | --- | --- |
| `rubric_axis_question` | 14 → 0 | 7 → 0 | 7 → 0 |
| `rubric_key_point_name` (K8) | 2 → 0 | 1 → 0 (01:29) | 1 → 0 (14:30) |
| `rubric_lead_sentence` | 4 → 0 | 2 → 0 | 2 → 0 |
| `rubric_term_ceiling` | 6 → **2** | 3 → **1** (07) | 3 → **1** (14) |
| `rubric_number_density`, `rubric_sentence_length` | 0 → 0 | | |
| `age_words_en` (Discoverer trần 10 từ) | 1 → **4** | 0 | **4** |
| `key_point_picture` | 4 → 0 | 2 → 0 | 2 → 0 |
| `read_paragraph_chars`, `hint_too_long`, `hint_names_position` | 0 → 0 | | |
| `alt_words_en` | 2 → 2 (cùng 2 dòng ở bài 12) | 0 | 2 |
| `md_needs_check` / `topic_play_repeat` / `topic_quiz_same_sequence` / `vocab_item_uses_lesson_word` | 15 / 8 / 5 / 1 → 15 / 8 / 5 / 1 | | |
Tổng `rubric_*` 26 → **2**. `age_words_en` tăng vì J, I viết hint/explanation dài hơn 10 từ; còn lại:
- `rubric_term_ceiling` 07:165 (4 > 3: imprint, amber, resin, sediment) → H · 14:210 (4 > 3: outer core, inner core, earthquake waves, liquid) → J. Xem mục "Từ vượt trần".
- `age_words_en` (11 từ, trần 10): **08:549** q5 `explanation_wrong` "Air sat in the dry spaces, so water pushed it out." → I · **11:413** "A bar chart shows results, but it is not a test." (feedback bank 3 q2) → I · **11:435** "Only the kind of soil changes, so keep the rest same." (q3 `explanation_wrong`) → I · **13:206** "Next to all of Earth, the rocky crust is very thin." (câu chính ô 2) → J. (Bài 14 không còn `age_words_en`: 555 cũ đã gọn.)
- `alt_words_en` 12:235 và 12:412 (11 từ "A cut in the ground, the solid rock at the bottom") → J (có trước SK-140, cùng chữ) · `vocab_item_uses_lesson_word` 14:551 (q5 "mantle" không là từ mới của bài; J xác nhận giữ q5) → J/pm.
- `hint_too_long`, `hint_names_position`, `key_point_picture`, `image_reuse_target_missing`, `md_ref_unknown`: **0**.

**Ghép ý chính (`--key-points`) sau, 14 bài, so `KeyPointPicturesTests` (`QuizWaveOneTests.swift` ~601–629):**
01 [1,3,4] · 02 [1,2,4] · 03 [1,2,4] · 04 [1,2,3] · 05 [1,2,4] · 06 [1,2,3] · 07 [2,3,4] · 08 [2,3,4] · 09 [1,2,4] · 10 [1,2,4] · 11 [1,2,3] · 12 [1,2,4] · 13 [2,3,4] · 14 [2,3,4].
**Dòng phải đổi trong `table` (3):**
1. `da-va-dat/dat-gom-nhung-gi`: [1,4,3] → **[2,3,4]** (I dự kiến đúng).
2. `da-va-dat/nhin-ky-cac-loai-da`: **thêm** [1,2,4] (đang mặc định [1,2,3]; ý 3 nay ghép ô 4 "Names"; G dự kiến đúng).
3. `da-va-dat/cac-loai-dat-o-viet-nam`: **thêm** [1,2,4] (đang mặc định [1,2,3], dòng cũ đã rời bảng ở SK-063; ô 3 "Red soil" không còn ghép ý nào).
Còn lại giữ nguyên: 01 [1,3,4], 03 [1,2,4], 05 [1,2,4], 07 [2,3,4], 10 [1,2,4], 12 [1,2,4], 13 [2,3,4], 14 [2,3,4] (có dòng), 04, 06, 11 mặc định [1,2,3]. Không dòng nào mới ngoài ba dòng này. Các bài lưu kho không đổi.
**Ý sát ngưỡng (best/hạng nhì):** 01 ý 1 **hoà 4/4** giữa ô 1 và ô 2 (app lấy ô nhỏ; hiện đúng nhưng mong manh) · 02 ý 2 **hoà 2/2** giữa ô 2 và ô 3, ý 3 (2/1) · 03 ý 1, ý 3 (3/2) · 04 ý 1 (3/2) · 05 ý 3 (4/3) · 08 ý 1 (3/2) · 09 ý 2 (4/3) · 13 ý 1 (3/2) · 14 ý 3 (2, không đối thủ). Nếu chữ sau này đổi mà máy báo lệch, sửa câu đầu hay nhãn ô, không đổi ý chính.

**K14 máy (`terms`, trần 3 Discoverer) mỗi từ, chỗ xuất hiện (label = nhãn ô/thẻ; vocab = khối từ vựng; bold+vocab trong Học Discoverer không có; Quiz không phát sinh thêm):**
- **SK-139:** 01: 3: `material` (:19, vocab), `natural` (:19, vocab), `quarry` (:179, vocab) · 02: 3: `magnifying glass` (:26 vocab), `granite` (:152 vocab), `pumice` (:170 vocab) · 03: 2: `hardness` (:14 vocab), `scratch test` (:133 label); `chalk`, `marble`, `granite` đã gặp (G đếm tay 3: hardness, chalk, marble) · 04: 1: `pressure` (:31 vocab); `magma` đã gặp (khớp G) · 05: 2: `permeable`, `impermeable` (:19, label+vocab); `bubbles`, `sandstone`, `slate` đã gặp (H đếm tay 3, gồm `bubble`; `dropper` **không** bị đếm, chỉ một nhãn :433) · 06: 3: `erosion` (:14 label+vocab), `natural forces` (:185 label), `cave` (:704 vocab); `weathering`, `crack` đã gặp (H đếm tay 3: weathering, erosion, crack) · 07: **4 (!)**: `imprint` (:30 label+vocab), `amber` (:32 label+vocab), `resin` (:32 vocab), `sediment` (:165 vocab); `fossil`, `pressure` đã gặp.
- **SK-140:** 08: 3: `organic matter` (:27 label+vocab), `jar test` (:138 label), `silt` (:167 vocab); `clay` đã gặp (I đếm tay: silt, clay, organic matter) · 09: 2: `sandy soil` (:138 vocab), `alluvial soil` (:203 label+vocab); `silt`, `red soil` đã gặp (I: 3 gồm red soil) · 10: 2: `tunnels` (:29 label+vocab), `humus` (:31 label+vocab); `earthworm`, `organic matter`, `roots` đã gặp (I: 3) · 11: 3: `fair test` (:19 vocab), `measure` (:145 vocab), `data` (:180 vocab); `permeable`, `results` đã gặp; `Plan` bị bỏ (từ thường); `bar chart` không bị đếm (I đếm tay có bar chart, thiếu `measure`) · 12: 3: `topsoil` (:19 label+vocab), `bedrock` (:19 label+vocab), `subsoil` (:29 label+vocab); `layer`, `rock`, `humus` đã gặp (khớp J) · 13: 1: `ocean floor` (:404 vocab); `crust`, `drill` đã gặp (J đếm tay 2) · 14: **4 (!)**: `outer core` (:28 label+vocab), `inner core` (:30 label+vocab), `earthquake waves` (:32 label), `liquid` (:210 vocab); `mantle`, `metal`, `solid`, `earthquake`, `crust`, `soil` đã gặp (J đếm tay 3: outer core, inner core, liquid).
Lệch tay ↔ máy ngoài ra: không (các lệch trên đều trong trần). Bài ở trần đúng 3 (một từ nữa là vượt): 01, 02, 06, 08, 11, 12.

**Từ vượt trần cần pm quyết (kèm grep toàn kho: nó có là khối `### <từ>` hay in đậm ở bài khác không):**
Luật `non-concept-words-en.txt` (SK-128) chỉ bỏ cụm khi **mọi từ trong cụm** là từ thường/không khái niệm; một cụm hai từ có từ khái niệm (như `earthquake`, đã học) thì **không loại được bằng file đó**.
1. **Bài 07 (4 > 3): `resin`** (:32, khối từ vựng `resin`; tên chất liệu quen, ví dụ ở ô "In amber"). Khối `### resin`/term.en `resin` còn ở **bài lưu kho** `09-nhieu-cach-tao-thanh-hoa-thach` (archived, không vào thư viện); không in đậm ở bài nào; một nhãn ở bài lưu kho `10-mary-anning`. Nếu pm nhận `resin` là từ đời thường (thêm vào `non-concept-words-en.txt`: **dev làm sau khi tester xong SK-141**) → 07 còn 3. Cách khác: H bỏ khối từ vựng `resin` (từ giữ trong chữ).
2. **Bài 14 (4 > 3): `earthquake waves`** (:32 nhãn ô 4 và ý chính 3; không là khối từ vựng, không in đậm ở bài nào; chỉ nhãn ở 14:32, :236, :467). Đã học `earthquake` (#1 bài 5, Thời tiết). Không loại được bằng file từ thường. Hai cách: (a) pm nhận ở mức bài (K14 thật 3: outer core, inner core, liquid; cụm gồm từ đã học) · (b) J đổi nhãn ô 4 thành "Waves" hoặc "Shaking" (đổi `key`/ghép ý chính 14 ý 3 phải chạy lại: hiện ý 3 → ô 4 điểm 2). (c) dev thêm luật "cụm mà mọi từ đã gặp ở bài trước thì không tính cụm" (đổi `tools/content-cli`, sau SK-141). Khuyến nghị: (c) hoặc (a).
3. **Bài 06 (đúng trần 3): `cave`** (:704, khối từ vựng, chỉ ở thẻ Phong Nha). Từ đời thường; còn là khối từ vựng ở Explorer `nui-song-va-bien/06-hang-dong` (đã học nhóm Explorer, nhưng K14 Discoverer đếm trong nhóm). Không in đậm. Nếu bỏ → 2; không bắt buộc (không vượt).
4. **Tên mẫu đá (G): `granite`, `pumice`** (bài 02 vocab; máy đếm, bài 02 đang đúng trần 3: nếu pm nhận "tên mẫu đá có ảnh" như tên sinh vật → 02 còn 1). `chalk`, `marble` (vocab ở 03), `sandstone`, `slate` (vocab ở 05) máy **không** đếm (đã gặp ở nhãn bài 02, 03); `basalt`, `soapstone` chỉ là nhãn; `limestone` vocab ở bài lưu kho `06-da-dung-lam-gi`. Không bold ở bài nào. Không vượt trần nên không bắt buộc.
5. **`dropper`** (H lo, bài 05): máy **không** đếm (chỉ nhãn :433). **`measure`** (bài 11, vocab, đúng trần 3; còn là khối từ vựng ở bài lưu kho `thoi-tiet-va-thien-tai/02-do-thoi-tiet`): từ đời thường, nhận được thì 11 còn 2.
Quyết định của pm cần: (1), (2) bắt buộc (hai bài vượt trần); (3)–(5) tuỳ.

**`terms` cả nhóm Discoverer so trước (`pre/terms-group-discoverer.txt`):** 97 bài, **25 → 21 bài vượt trần** (4 bài của *Đá và đất*: 01, 04, 08, 09 ra khỏi danh sách; còn 07, 14). **Bài ngoài lô đổi K14: 2:**
- `cay-song-the-nao` bài 04: 1 → 2 (`fertiliser` → `nutrients, fertiliser`): `nutrient` không còn là từ mới ở *Đá và đất* 10 (I bỏ khối), nên bài này là chỗ đầu tiên của nhóm → +1, vẫn ≤ 3.
- `anh-sang-bong-va-cau-vong` bài 06: 2 → 1 (`sundial, length` → `sundial`): `length` giờ xuất hiện ở *Đá và đất* 11 (feedback "A ruler shows length, not time.") nên ở bài 06 này là "đã gặp" → −1.
Explorer 20 bài vượt trần như trước, Scientist 15 như trước (SK-138 không đổi bài ngoài chủ đề).

**Ước lượng clip mới** (chuỗi Spoken duy nhất đổi so HEAD, đã `import` ra scratchpad, không TTS; đối chiếu `content/.audio/index.json` cho EN/VI): *Đá và đất* **≈ 422 chuỗi EN mới, ≈ 406 chuỗi VI mới** (không có trong cache.text: 421 EN, 405 VI). Chia (EN mới/tổng bài · VI mới/tổng bài): SK-139: 01 25/128 · 25/127; 02 15/120 · 15/121; 03 21/112 · 21/113; 04 18/118 · 18/118; 05 20/134 · 20/133; 06 19/132 · 19/131; 07 28/126 · 26/125 (cộng bài 01–07 ≈ 146 EN, 144 VI, trước khi gộp chuỗi trùng). SK-140: 08 47/121 · 46/121; 09 50/130 · 46/132; 10 43/134 · 42/132; 11 35/127 · 32/126; 12 41/112 · 41/112; 13 25/128 · 21/128; 14 40/125 · 40/124 (cộng ≈ 281 EN, 268 VI). Bài lưu kho 0 chuỗi đổi. Cận trên: VI cần chọn biến thể `tts-vi/variants.json`; mỗi lần content-editor sửa chữ để vá `age_words_en` ở trên sẽ thêm vài clip (08, 11, 13).

### designer 08/12 (lô 4)
(designer 08/12) Chỉ sửa `content/images/discoverer/da-va-dat/*.json`; không ảnh mới, không sửa `.md`, không chạy `images fetch`/`build`/`tts`. Đã grep `same_as` chéo (xem SK-139: 0 `same_as` chết toàn kho). Giữ nguyên tên file JPEG `b11-prediction.jpg`, `b12-texture.jpg` (khoá cache `content/.images/index.json` theo đường dẫn), chỉ đổi khoá mục.

**Dời chủ ảnh:**
- 08: mục `vocab.prediction` (lọ nước đục vừa lắc) thành mục `q1`; `q4` nay `same_as q1`; xoá `vocab.prediction`.
- 09: `w1` `same_as prediction` → `q1` của bài `da-va-dat/dat-gom-nhung-gi`.
- 09: mục `vocab.texture` (ngón tay đeo găng xoa đất) thành mục `q1`; xoá `vocab.texture` và `vocab.loam` (không có hình riêng, trỏ `soil`).
**Khoá thêm (dùng lại, không vẽ):** 09 `vocab.silt` → ảnh `vocab.silt` của bài 08 (bùn lòng hồ cũ, Robert Ashworth, CC BY 2.0, `license_url` đã có ở mục gốc); 10 `vocab.organic_matter` → `explore_organic` của bài 08 (mặt cắt đất mặt sẫm có rễ và vụn lá).
**Khoá gỡ:** 10 `vocab.nutrient` (ảnh `tray_rotting_leaves` giữ ở thẻ và `q1`).
**Title sửa theo `alt.en` mới (ảnh giữ):** 13 `q5_orange` ("…with its skin"), `q5_melon` ("…with its skin").

**Kiểm "delta" và "Dark soil":** JSON mục chọn ảnh không còn chữ "delta" ở `title` nào của hai bài 09, 10 (chữ "Mekong Delta" chỉ nằm ở `Từ khoá tìm ảnh` trong `.md`, không đổi được ở đây). Ô `explore_black` bài 09: ảnh `Schwarzerde Acker bei Asel` (Axel Hindemith, CC BY 3.0) là cánh đồng đất sẫm vừa cày: hợp nhãn "Dark soil". → content-editor I: `image.alt.vi` của ô đó (dòng ~252) vẫn "Cánh đồng đất đen vừa cày", đổi thành "đất sẫm màu" cho khớp nhãn VI mới (alt EN đã "dark, ploughed soil").

**Cảnh báo `images check` (đã có trước lượt này, ngoài phạm vi ảnh):** bài 09 `red_soil` 5 chỗ (3 ảnh nhỏ 499×228), bài 10 `earthworm` 4 chỗ (hiện hai lần Khởi động + Quiz: `w3_earthworm` và `q3_earthworm`) và `explore_humus` 4 chỗ, bài 14 `q2_liquid`/`q5_outer` và `q2_solid`/`q5_inner` hiện hai lần. → pm quyết có sửa ở SK-140 hay không (cần I, J đổi chỗ dùng; ảnh `earthworm`, `red_soil` không đổi được bằng JSON).
**Việc còn:** → dev pha B: `images fetch` chạy lại cho 08, 09, 10, 13 (khoá, title đổi).

### content-editor vòng 2 (08/12, nháp AI)
Chỉ sửa đúng các chỗ pm giao, trong `content/discoverer/da-va-dat/`. Không chạy lệnh: đếm tay, chưa `validate`/`terms`/`--key-points` (→ dev, tester). Không đổi `id:`; `version` không đổi ở đâu cả (mọi sửa là chữ cùng nghĩa, cùng đáp án).

1. **Bài 07 `resin` (SK-139):** bỏ khối từ vựng `resin`, **id bị xoá `d1547bd4-5dea-4d2d-bff8-587c86a4ae99`**. Bỏ mọi chữ `resin` trong chữ trẻ đọc: ý chính 3 (`07:32`) và câu chính ô "In amber" (`07:194`) thành "Sticky sap from a tree can trap a small animal."; ví dụ 2 ô đó (`07:201`) "only sap from trees hardens into amber"; ví dụ từ `amber` "Amber is sticky tree sap that hardened long ago."; q5 `explanation_correct`, `explanation_wrong`, nhãn `q5_resin` ("stuck in tree sap"), `alt`, feedback `q5_honey`; `alt.en` giỏ "In amber" ("Sap on a pine tree"). Không có in đậm `resin`. VI giữ "nhựa cây (dính)". `new_words` không đổi tập từ (đã là sediment, imprint, amber) nên `version` 3 giữ; từ vựng còn **năm khối** (sediment, imprint, amber, fossil, pressure), không thêm khối mới, không `id:` trống mới. K14 bài 07 tay = máy = 3 (sediment, imprint, amber); dòng tự chấm K14 đã cập nhật.
2. **`age_words_en`** (đếm tay, ≤ 10): `08:549` "Air sat in dry spaces, so water pushed it out." (10) · `11:413` "A bar chart shows results, not a test." (8) · `11:435` "Only the soil changes, so keep the rest the same." (10) · `13:206` "Next to the whole Earth, the rocky crust is thin." (10). VI giữ nguyên (cùng nghĩa).
3. **Bài 09 ô `explore_black`:** `image.alt.vi` (`09:252`) "Cánh đồng đất sẫm màu vừa cày".
4. **Ghép ý chính hoà điểm (không đổi ô ghép):** bài 01 câu chính ô Núi và vách đá (`01:139`) thêm "that lies below" (VI "đá nằm bên dưới"), chung từ "lie" với ý chính 1: ô Núi 5, ô Sông và biển 4, ghép [1,3,4] giữ. Bài 02 **ý chính 2** (`02:28`) thêm "you can see" (VI "hạt nhìn thấy được"), chung "see" với câu chính ô Hạt: ô Hạt 3, ô Lỗ 2, ghép [1,2,4] giữ. Tay đếm; tester/dev chạy `--key-points` xác nhận.
5. **Dòng tự chấm:** bài 14 thêm lý do K14 "máy 4 / thật 3, `earthquake waves` là cụm từ đã học, pm nhận 08/12" (`14:35`); bài 07 K14 cập nhật (mục 1).
6. **`_topic.md`:** bảng "Từ vựng bài mới, bài sửa" viết lại cho cả 14 bài theo `term_keys` và khối từ vựng từng file (bỏ `property`, `igneous/sedimentary/metamorphic_rock`, `decay`, `minerals`, `resin`, `prediction`, `texture`, `loam`, `nutrient`, `cliff`; thêm `magma` bài 4, `silt` bài 9, `organic_matter` bài 10); bảng "Tên gọi bổ sung" (dark soil, sap, magma, silt, organic matter; gạch `minerals`); hai dòng chỉ dẫn đầu mục "Kế hoạch từng bài" và "Từ vựng cả chủ đề" (bản cũ, đừng soạn theo); dòng Lộ trình bài 07, 08. Không đổi misconception. Hai bảng cũ nhiều dòng (Tên gọi thống nhất, Kế hoạch từng bài) giữ làm lịch sử.

**Ngoài danh sách nhưng cần để hết lỗi tham chiếu (1 dòng, xin pm nhận):** `08-dat-gom-nhung-gi` w1 `w1_resin` `image.brief` đổi "Dùng lại hình `resin`" thành "`tray_amber_group`" (cùng bài 07), vì `vocab.resin` hết chỗ. Chữ w1 bài 08 ("tree resin", "Resin hardens…") giữ: là nhãn đáp án, không in đậm, không khối từ vựng.

**Ảnh → designer:** (1) `hoa-thach-hinh-thanh-the-nao.json`: mục `vocab.resin` thừa; chuyển chủ ảnh nhựa thông sang `tray.tray_amber_group` (brief giỏ nay là brief đầy đủ [ảnh], cùng file ảnh, `source`/`license` chép theo) rồi xoá `vocab.resin`; `tray.tray_amber_group` đang `same_as vocab.resin`. (2) `dat-gom-nhung-gi.json`: `w1.w1_resin` đang `same_as vocab.resin` bài 07, đổi sang `tray.tray_amber_group` bài 07. (3) `q5.q5_resin` bài 07: `title` "…tree resin" đổi theo `alt.en` mới "…tree sap". (4) Bài 09 `explore_black`: không cần đổi JSON.

**TTS → dev:** clip mới EN: ý chính 3, câu ô "In amber", ví dụ 2 ô đó, ví dụ từ `amber`, q5 (hai giải thích, nhãn `q5_resin`, feedback `q5_honey`) bài 07; `08:549`; `11:413`, `11:435`; `13:206`; bài 01 câu ô Núi; bài 02 ý chính 2. VI mới: bài 01 câu ô Núi; bài 02 ý chính 2; VI các chỗ khác giữ. Bỏ clip khối `resin` (EN, VI) khỏi gói.

**[CẦN KIỂM] mới:** không có. Số từ EN ở mục 2 đếm tay, tính cả mạo từ.

### tester chấm lại rubric (08/12, trước TTS)
Kết luận: **SK-140 (bài 08–14): PHẢI SỬA** (2 lỗi nặng K10: `08` w1, `09` q6; còn lại nhẹ). **SK-139 (bài 01–07, chấm chung ở đây): PHẢI SỬA** (nặng: `06` K10 q4; `02` K8/K1-K3/K5 biên; nhẹ nhiều). Không trượt K14 nặng nào ngoài `14` (máy 4, pm đã nhận "thật 3", không báo lại). Chỉ đọc + `validate --key-points` + `terms`; không sửa `content/`, không TTS/build, không simulator, không commit. Không báo lại các việc content-editor vòng 2 đang làm (bỏ khối `resin` bài 07, `age_words_en` 08/11/13, alt VI bài 09, hoà điểm ghép 01/02, `_topic.md`, dòng lý do K14 bài 14).

**Số máy (cây thật, sau vòng 2):** `validate --key-points`: **0 lỗi**, 33 cảnh báo; `key_point_picture` **0**; `rubric_axis_question` 0; `rubric_key_point_name` 0; `rubric_lead_sentence` 0; `hint_too_long` 0; `hint_names_position` 0; `rubric_term_ceiling` chỉ `14`. Mới (không có trong danh sách vòng 2): **`age_words_en` `07:571`** (q5_honey feedback "Honey is not tree sap, so it never turns to amber." 11 từ) và **`alt_words_en` `12:235`, `12:412`** (alt EN 11 từ, trần 10), **`vocab_item_uses_lesson_word` `14:551`** (q5 điền "mantle" không phải từ mới của bài). `terms`: 01..14 = 3·3·2·1·2·3·3·3·2·2·3·3·1·**4** (07 nay 3). Ghép ý chính: mọi bài 01–14 mỗi ý có ô thắng rõ (01 ý 3 4 > 2; 02 ý 3 chỉ 2 > 1, mỏng nhưng không hoà).

## A. Chấm đủ K1–K16 bốn bài

**04 `da-sinh-ra-the-nao` (G): ĐẠT (không trượt nặng).**
- K1 đạt `04:140` (ô một mở "Lava and magma cool…", dung nham đã học); K2 đạt (ô mỗi ý một); K3 đạt (ý chính 1–3 không tên; `pressure` đứng sau "press" ở ô hai `04:166`); K4 đạt (sức ép như tay ấn bột `04:166`; đá đổi mà không chảy như đất sét nung `04:183`, có [CẦN KIỂM]); K5 đạt (trục `04:121`; ô một ví dụ 1 `04:145` "what happens when lava cools?" là câu hỏi dẫn, VI cũng hỏi; ô cuối "Clues in rock" `04:191` trả lời vế "dấu vết nào"); K6 đạt (câu chính ≤ 9 từ); K7 đạt; K8 đạt (`04:27–31` ba ý tả trước, không "X is Y"); K9 đạt; K10 đạt (q1←ô một; q2←ô hai ví dụ 3, ô ba; q3←ô một, ô bốn; q4←ô bốn ví dụ 3; q5←ô hai; q6←ô hai ví dụ 2; w1←bài 03; w2←*Núi lửa*); K11 đạt (hai câu định nghĩa→tên: q1, q2 mức cho phép); K12 đạt; K13 đạt (q1, q2, q3, q4, q5, q6 có so/nên/like); K14 đạt (máy 1); K15 đạt (≤ 3 ví dụ mỗi ô); K16 đạt (không số).
- Nhẹ: K10 `04:551` nhãn q5 "sand settles **on the sea floor**": ô hai chỉ nói "pile up", "sea shells"; bỏ "on the sea floor" (hoặc thêm vào ví dụ 2 ô hai). K10/K13 `04:432` q3 `explanation_correct` "gas holes": ô nói "tiny holes", "gas" chưa dạy; đổi "tiny holes". K13 `04:490` q4 `explanation_wrong` "Heat and pressure deep down bent these bands." chép ô bốn, thêm "so" hoặc so sánh.

**06 `da-bi-bao-mon-theo-thoi-gian` (H): PHẢI SỬA (1 nặng K10).**
- K1 đạt `06:188` (ô một "Rain, wind, heat and roots…"); K2 đạt; K3 đạt (`06:206` "Rock breaks into small pieces…" tả trước; tên ở ý chính 2, 3 `06:28`, `06:30`); K4 đạt (bậc đá cũ mòn `06:195`, rễ nâng vỉa hè `06:215`, rễ như tấm lưới `06:255`, có [CẦN KIỂM]); K5 đạt (trục `06:170`; ví dụ 3 ô một `06:197` "does rock stay the same forever?" là câu hỏi dẫn; ô cuối `06:246` "Yes! Plants and stone banks slow erosion down." trả lời "chậm lại được không"); K6, K7, K9 đạt; K8 đạt (`06:28`, `06:30` "We call it weathering/erosion" sau phần tả); K11 đạt (nhẹ ở dưới); K12 đạt; K14 đạt (máy 3: erosion, natural forces, cave); K15 đạt; K16 đạt.
- **K10 (nặng) `06:539` q4 + `06:546`:** "What made new land at the river mouth?" đáp án erosion, giải thích "River mud built the Nile and Mekong deltas this way." Ô Xói mòn chỉ có "a river carries mud to the sea" (`06:232`); bùn đọng lại thành đất mới ở cửa sông, tên sông Nin/Cửu Long, không có ở ô nào. Bé phải biết ngoài bài. Sửa (một trong hai): đổi q4 thành "What carries mud down the river to the sea?" (đáp án erosion, lựa chọn giữ); hoặc thêm vào ô Xói mòn một ví dụ "mud piles up at the river mouth: new land" (thay ví dụ 2 `06:234` "wind blows sand away" nếu ô đã đủ 3) rồi giữ q4.
- **Chỗ nối *Thời tiết* 05: ĐẠT đúng quyết định pm.** Ô Xói mòn ví dụ 3 `06:236` "a landslide in heavy rain is much faster" so với câu chính "slowly carries… away" (`06:226`); trong trần 3 ví dụ. **w3 `06:118–161`:** `recall_from` `thoi-tiet-va-thien-tai/sat-lo-dat-va-lu-quet`, câu "What holds the soil on a steep slope?" đáp án "tree roots"; *Thời tiết* 05 vẫn dạy điều đó ở ô "Rễ cây" (`thoi 05:201` "Tree roots hold the soil together.", ví dụ 1–2), "steep slope" cũng còn ở ô Sạt lở (`thoi 05:164`); hai lựa chọn sai (mưa lớn, đất ướt lỏng) là điều ô "Sạt lở" nói. w3 chỉ hỏi điều *Thời tiết* 05 còn dạy: đạt K10.
- Nhẹ: K13 `06:546`, `06:492` giải thích q4, q3 `explanation_correct` không vì/nên (q3 "The broken bits stay put until erosion moves them." tạm chấp nhận). K11 `06:643` q6 câu Na có "not erosion" (phủ định trong câu hỏi); đổi "Rock cracked by roots is weathering." (đáp án Đúng giữ, giải thích đã nói "not erosion"). K12 `06:490` q3 hint "Did the rock break, or was it carried away?" gần như hai câu chính ô hai, ba; đổi sang cảnh quen ("Think of a pavement lifted by roots").

**08 `dat-gom-nhung-gi` (I): PHẢI SỬA (1 nặng K10).**
- K1 đạt `08:141` (nước ao đục để yên); K2, K6, K7, K9 đạt; K3 đạt (silt, clay đứng sau danh sách cỡ hạt `08:167`; organic matter sau "Dead leaves and roots… rot" `08:178`); K4 đạt (bánh quy vụn `08:165`, vỏ chuối thâm `08:183`, khe giữa bi `08:201`); K5 đạt (trục `08:118`; ví dụ 2 ô một `08:148` "so what sinks, and what floats?" câu hỏi dẫn; ô cuối `08:196` "Soil also holds air and water in tiny spaces." hoàn tất "có những gì"); K8 đạt (`08:27` "…rot into soil. We call it organic matter."); K11 đạt; K12 đạt; K13 đạt; K14 đạt (máy 3); K15 đạt (ô hai ví dụ 2 là một danh sách 4 cỡ hạt, chấp nhận); K16 đạt.
- **K10 (nặng) `08:57`, `08:59`, `08:76` w1:** đáp án "tree resin", giải thích "Resin hardens slowly…", "Resin is sticky…". Bài 07 nay không còn chữ `resin` (đổi thành "sticky sap from a tree", `07:32`, `07:194`, `07:201`), nên câu Khởi động hỏi chữ mà bài được trỏ không dùng; content-editor ghi "giữ vì là nhãn đáp án" nhưng K10 đòi cả chữ trong lựa chọn đúng đã được giải thích ở bài đó. Sửa 3 chỗ (EN; VI "nhựa cây" giữ): "tree sap", "Sap hardens slowly, so it can become amber.", "Sap is sticky and slowly hardens, so it becomes amber."; `alt` hình đã là "Sap on a pine tree" nhưng `08:79` alt còn "Resin on a pine tree" (đổi theo). → designer/dev: nhãn `w1_resin` đổi tên cho khớp.
- Nhẹ: K4 `08:159` "Over a very long time" (ý "rất lâu" không có so sánh; ví dụ 1 bánh quy so cách vỡ, không so thời gian: thêm "like old stone steps worn down" hay bỏ "very long time" nếu q6 vẫn đạt). K13 `08:393` q2 `explanation_correct` "Clay is the tiniest, finer even than silt." chép ý ô hai, không vì/nên (nối "so it settles last").

**14 `xuong-toi-loi-trai-dat` (J): ĐẠT (K14 pm đã nhận; nhẹ).**
- K1 đạt `14:187` (ô một "In the egg model, the core is the yolk."); K2 đạt; K3 đạt (`14:28`, `14:30`: tả rồi "We call it the outer/inner core"); K4 đạt (kim loại chảy như sắt nóng chảy `14:210`; ép chặt như người trên xe buýt đầy `14:227`; gõ dưa nghe bên trong `14:244`; "gần bằng bề mặt Mặt Trời" `14:229`, có [CẦN KIỂM]); K5 đạt (trục `14:169`; ví dụ 3 ô hai `14:214` "so what is in the middle?" và ô ba `14:231` "nobody has been there, so how do we know?" là câu hỏi dẫn; ô cuối `14:239` "Earthquake waves that cross Earth show what is inside." trả lời đúng trục); K6 đạt; K7 đạt; K8 đạt (`14:28`, `14:30` tả trước; `14:32` "Nobody has been there. Earthquake waves tell us what it is like." che cụm đã học vẫn còn ý); K9 đạt; K10 đạt (q1←ô hai ví dụ 1; q2←ô ba; q3←ô bốn; q4←ô một; q6←ô ba, ô bốn; q5 xem nhẹ); K11 đạt (nhẹ ở dưới); K12 đạt (nhẹ); K13 đạt (q1–q6 đều có so/like/nên); K14 máy 4 / thật 3 (pm đã nhận, không báo lại); K15 đạt (ô bốn ví dụ 3 thêm một sự kiện nhẹ); K16 đạt (không số, Mặt Trời làm mốc).
- **G4 với *Bề mặt Trái Đất* 03: ĐẠT.** *Bề mặt Trái Đất* 03 (`be-mat-trai-dat/03:159–205`) dạy vỏ như vỏ trứng, manti như lòng trắng, lõi như lòng đỏ, "lõi nóng hơn manti". Bài 14 ô một `14:187` chỉ nhắc quả trứng ("the core is the yolk") và mở điều bài đó chưa dạy ("the real core has two parts" `14:192`); ba ô sau đào sâu (nhân ngoài chảy, nhân trong ép chặt, sóng động đất); không nhắc lại tên ba lớp. Dòng `> G4` ở `14:198` và dòng tự chấm đủ. Bài 13 `13:200` cũng có dòng G4 (nhắc trứng rồi nối bài 12).
- Nhẹ: K10 `14:549` q5 điền "mantle" (máy `vocab_item_uses_lesson_word`): ô Học không giải thích lớp manti là đá nóng dưới vỏ, chỉ w1 `14:54` ôn; chấp nhận vì `stage: review` và w1 cùng lượt, hoặc đổi chỗ trống sang từ của bài (solid/liquid). K12/SK-047 `14:456` q3 và `14:609` q6 cùng hint "Think of tapping a melon to hear inside." gần như trỏ đáp án "sóng"; q3 đổi "Think how scientists hear inside Earth" hay một cảnh khác, q6 giữ. K11 `14:126`, `14:549`, `14:355` có tới ba câu "định nghĩa → tên" (w3 bedrock, q5 mantle, q1 phần lỏng) trong một lượt (trần hai ở Khởi động + Quiz): đổi q1 hỏi "Which part flows?" hay w3 sang dạng khác. K15 `14:248` ví dụ 3 "some waves stop at the liquid part" thêm sự kiện (sóng ngang) bé không có nền; bỏ hoặc thay "waves cross all the way through Earth". Góp ý: "earthquake waves" ở *Bề mặt Trái Đất* 05 `be-mat-trai-dat/05:34` là sóng biển (tsunami); ở bài 14 là sóng rung đi qua đất: ô bốn nên có một chữ nói "shaking" (ví dụ 2 "machines far away record the shaking").

## B. Soát nhanh K5, K8, K10, K13 mười bài còn lại (+ K11, khoa học, G1–G5)

| Bài | K5 | K8 | K10 | K13 | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| 01 (G) | đạt: trục `01:122`, ô ba "Who makes rock?" `01:175`, ô cuối trả lời "how fast" | đạt (`01:30` "We call it natural" sau phần tả) | đạt | đạt | nhẹ dưới |
| 02 (G) | **biên** | **trượt** `02:26` | đạt | đạt (q2 nhẹ) | **K1/K3 `02:171`** |
| 03 (G) | đạt: trục `03:119`; ô cuối `03:192` "We can group rocks by how hard they are." | đạt (`03:32`) | đạt | đạt | không có lỗi |
| 05 (H) | đạt: trục `05:171`; ô cuối `05:242` "No! Some rocks keep water out." | đạt (`05:28`, `05:30`) | đạt | đạt | nhẹ dưới |
| 07 (H) | đạt: trục `07:123`; ví dụ 3 ô cuối `07:203` "so, three ways: rock, imprint, amber" trả lời | đạt (`07:28–32`) | đạt | nhẹ (q2) | `07:571` age_words |
| 09 (I) | đạt: trục `09:168`; ví dụ 1 ô phù sa `09:211` câu hỏi dẫn; ô cuối `09:248` | đạt | **trượt** `09:650` q6 | đạt | |
| 10 (I) | đạt: trục `10:182`; ô cuối `10:252` "what does it do" | đạt (`10:29`, `10:31`) | đạt (q3 nhẹ) | đạt | |
| 11 (I) | đạt: trục `11:119`; ví dụ 1 ô cuối `11:193` trả lời | đạt (`11:28`, `11:30`) | đạt (q4 nhẹ) | đạt | nhẹ dưới |
| 12 (J) | đạt: trục `12:167`; ví dụ 3 ô một `12:194` hỏi dẫn; ô cuối `12:232` | đạt (`12:27–31`) | đạt | đạt | alt_words_en |
| 13 (J) | đạt: trục `13:169`; ví dụ 3 ô hai `13:215`; ô cuối `13:241–250` | đạt (`13:27`) | đạt | đạt (q3 nhẹ) | |

Khoa học so sánh mới: không thấy sai nặng. Đạt: bùn, bọt biển, áo mưa, băng keo dính ruồi, xe buýt đầy, gõ dưa, vỏ trứng. Lưu ý `13:550` q5 feedback "Orange skin is thick next to the fruit." chỉ đúng tương đối (vỏ cam mỏng hơn vỏ sò, không dày hơn Trái Đất theo tỉ lệ); đổi "Orange skin is thicker than Earth's crust, next to the fruit" hay bỏ "thick", thêm [CẦN KIỂM]. G1–G5: ví dụ chung thế giới, Việt Nam đứng cạnh nơi khác (09: Nin/Ai Cập, Mekong/Sông Hồng, Tây Nguyên, Brazil/Ấn Độ; 10, 11, 12 không đẩy Việt Nam lên đầu); không bài an toàn/nghề/dụng cụ ngoài Thí nghiệm ở nhà; đạt.

## C. Danh sách PHẢI SỬA

**Nặng (K1, K3, K4, K5, K8, K10, K14):**
1. `06:539`, `06:546` (K10) q4 hỏi/giải thích "new land… Nile and Mekong deltas" ô Xói mòn không nói → đổi câu hỏi sang "What carries mud to the sea?" hoặc thêm ví dụ "mud piles up at the river mouth: new land" vào ô Xói mòn.
2. `08:57`, `08:59`, `08:76`, `08:79` (K10) w1 đáp án/giải thích "resin" trong khi bài 07 chỉ còn "sap" → đổi "tree sap", "Sap hardens slowly…", alt cho khớp.
3. `09:650`–`09:667` (K10) q6 "Rough soil that dries fast must be sandy soil" + "Wide gaps let water drain": ô Cát và sét chỉ nói "rough, with wide gaps" (`09:195`), không nói nước thoát/khô nhanh (chữ `drain` chỉ ở q6) → thêm vào ví dụ ô một "water drains fast through wide gaps" (thay `09:193` hay `09:197`), hoặc đổi q6 sang điều ô nói.
4. `02:26` (K8) ý chính 1 mở bằng cụm mới "A magnifying glass helps you look closely at rocks." (thuật ngữ làm chủ ngữ, đứng trước phần tả) → "Tiny things look bigger with a magnifying glass. Use it on rocks." hoặc ý 1 không có cụm (ví dụ "Look closely, and rocks look different.").
5. `02:171` (K1, K3) câu chính ô Lỗ mở bằng tên mới "Pumice has tiny holes and was once hot lava." → theo khuôn ô Hạt `02:153`: "Some rocks have tiny holes, like pumice." (ví dụ nói "once hot lava"); ghép ý chính [1,2,4] cần chạy lại `--key-points`.
6. `02:199`, `02:190` (K5, biên) ô cuối "Layers" kết bằng "so each kind has its own name", không trả lời "làm sao nhận ra loại đá" → ví dụ 3: "so look for grains, holes and layers" (VI cũng vậy). Biên: pm xếp nhẹ cũng chấp nhận.

**Nhẹ (sửa trước TTS khi có `age_words_en`/alt; còn lại tuỳ pm):**
- `07:571` (age_words_en) feedback q5_honey 11 từ → "Honey is not sap, so it never turns to amber." (9).
- `12:235`, `12:412` (alt_words_en) alt EN bedrock 11 từ → rút còn ≤ 10.
- `04:551` K10 "on the sea floor"; `04:432` K10/K13 "gas holes"; `04:490` K13.
- `06:643` K11 "not erosion" trong câu Na; `06:490` K12 hint chép định nghĩa; `06:546`, `06:492` K13.
- `02:392–394` K13 q2 giải thích không vì/nên; `02:26`, `02:28` K9 (ý 2 gộp hạt và lỗ).
- `01:28` K9 ý chính 1 hai điều (núi là đá; đá ở sông, biển) và `01:32` "very" lặp; `01:182` K2/K15 ví dụ 2 ô ba định nghĩa "material" (ý khác ô).
- `05:26` K9 ý chính 1 là câu mệnh lệnh ("Drop water on a rock and watch closely.") không nói điều xảy ra; chấp nhận như giữ cũ, nên đổi "A drop of water on rock shows if it soaks in."
- `07:392`–`07:399` K13 q2 giải thích chép định nghĩa sediment.
- `08:159` K4 "very long time"; `08:393` K13.
- `09:27` K9 ý chính 2 gộp hai nguồn (phù sa, dung nham).
- `10:498` K10 q3 đáp án "mole" ô Đường hầm chỉ nói giun, kiến (suy ra từ "sống dưới đất"); thêm "moles" vào ví dụ 1 ô hai hoặc chấp nhận DOK 2. K11 `10:461`, `10:478` lựa chọn sai lấp chỗ ("leaves are not holes").
- `11:180` K3 "write down your data" dùng `data` chưa tả → "write down what you measured: your data". `11:424` K11 q3 "which soil holds water" lệch với bài "lets water through fastest". `11:489` q4 hint "More water makes a taller bar." thêm kiến thức (K12): đổi "Look at which bar is tallest."
- `13:433` K13 q3 `explanation_correct` chép câu chính ô ba; `13:550` khoa học so sánh tương đối (trên).
- `14:456`, `14:609`, `14:126`, `14:248`, `14:549` như mục A.

**Không phải sửa (xác nhận):** K14 mọi bài trừ 14; `key_point_picture` 0; `rubric_axis_question` 0; G4 bài 13, 14; chỗ nối *Thời tiết* 05; w3 bài 06; `vocab.palaeontologist`/`resin` ngoài phạm vi chấm này.

### content-editor vòng 3 (08/12, nháp AI)
Chỉ sửa `content/discoverer/da-va-dat/`. Không chạy lệnh: đếm từ tay (tính cả mạo từ), chưa `validate`, `--key-points`, `terms` (→ dev, tester). Không đổi `id:`. Chi tiết nằm ở các dòng `> Vòng 3` trong từng bài.

**Nặng (đã sửa hết)**
- `06:539`, `06:546` K10: ô Xói mòn ví dụ một thành "a river carries mud, and it builds new land" (9 từ); giải thích q4 bỏ tên sông Nin, Cửu Long: "River mud built new land, so the shore grew." (có "so", K13). q4 hỏi/lựa chọn giữ. G5 (Nin cạnh Cửu Long) vẫn ở bài 09.
- `08:57`, `08:59`, `08:76`, `08:79` K10: w1 EN "tree sap", "Sap hardens slowly, so it can become amber.", "Sap is sticky and hardens, so it becomes amber.", alt "Sap on a pine tree". VI "nhựa cây" giữ. Khoá `w1_resin` giữ (đổi tên được: → dev/designer).
- `09:650`, `09:663` K10: thêm vào ô Cát và sét ví dụ hai "lots of sand: rough, wide gaps, water drains fast" (9 từ); q6 giữ.
- `02:26` K8: ý chính 1 "Look closely, and rocks look different." (kính lúp vẫn ở ví dụ một ô Nhìn kỹ).
- `02:171` K1/K3: câu chính ô Lỗ "Many tiny holes dot pumice." (tả lỗ trước, tên sau; không dùng "Some rocks have…" vì chung `rock` với ý chính 2 gây hoà 3/3 với ô Hạt). Ghép giữ [1,2,4]: ý 1 ↔ ô Nhìn kỹ (look, closely, rock = 3), ý 2 ↔ ô Hạt 3 > ô Lỗ 2. Cần `--key-points` xác nhận.
- `02:199` K5: ví dụ ba ô Lớp "look for grains, holes, layers: each kind has a name" (10 từ).

**Nhẹ (đã sửa)**
- `07:571` "Honey is not sap, so it never turns to amber." (9); `12:235`, `12:412` alt EN "A cut in the ground, solid rock at the bottom" (10).
- `14`: q3 hint "Think how scientists hear inside Earth." (hết trùng q6); ô Sóng động đất ví dụ hai "record the shaking", ví dụ ba "the waves bring clues from deep inside" (bỏ sự kiện sóng dừng, K15).
- `13:550` feedback "Next to the fruit, orange skin is thicker than eggshell."
- `11`: ví dụ ba ô Kết quả "write what you measure (your data); draw a bar chart" (tả trước, "data" sau); q3 câu hỏi "Testing how fast water goes through, what stays the same?" (khớp bài); q4 hint "Look at which bar is tallest."
- `06`: q3 hint "Think of a pavement lifted by a tree." và giải thích có "so"; q6 bỏ "not erosion" trong câu Na (đáp án Đúng giữ).
- `04`: q3 "gas holes" → "tiny holes" (VI "lỗ nhỏ"); q4 giải thích sai có "so"; q5 nhãn "sand settles down" (bỏ "on the sea floor").
- `08`: q2 giải thích đúng thêm "so" (K13).

**Version tăng:** `06` explore 3 → 4; `09` explore 3 → 4; `08` w1 2 → 3; `11` q3 2 → 3; `02` explore 1 → 2; `14` explore 1 → 2; `04` q5 2 → 3. Các bài còn lại không đổi.

**Nợ giữ lại (không sửa trong vòng này):** `08:159` K4 "Over a very long time" chưa có ví dụ so sánh (ô đủ 3 ví dụ, q6 dựa vào câu); `14` q5 điền "mantle" (`vocab_item_uses_lesson_word`, `stage: review`, tester cho chấp nhận) và K11 ba câu "định nghĩa → tên"; `13:433` K13 q3 giải thích chép câu ô ba; `02` K9 ý 2 gộp hạt và lỗ, K13 q2; `01:28`, `01:182`; `05:26`; `07:392` K13; `09:27` K9; `10:498` K10 q3 "mole", `10:461`/`10:478`; `11:424` còn lệch nhỏ nếu thấy cần (đã đổi câu hỏi); `06:490` (hint q3 đã đổi). Không có lỗi nào cần ảnh mới.

**TTS → dev:** clip EN mới: `02` ý chính 1 và câu ô Lỗ, ví dụ ba ô Lớp; `04` q3, q4 giải thích sai, q5 nhãn; `06` ví dụ một ô Xói mòn, giải thích q4, giải thích q3, hint q3, câu Na q6; `07` feedback q5_honey; `08` w1 hai giải thích, nhãn, q2 giải thích; `09` ví dụ hai ô Cát và sét; `11` ví dụ ba ô Kết quả, câu q3, hint q4; `13` feedback q5_orange; `14` hint q3, ví dụ hai, ba ô Sóng động đất. VI mới tương ứng.

**[CẦN KIỂM] mới:** `13` vỏ cam (cả cùi) dày hơn vỏ trứng so với cả quả. Các mục khác không thêm thuật ngữ, K14 giữ 3·3·2·1·2·3·3·3·2·2·3·3·1·4.

**Ảnh → designer:** không cần ảnh mới. Lưu ý: `08` w1 `w1_resin` alt EN đổi "Sap on a pine tree"; `07` `q5_resin` title theo alt (đã ghi ở vòng 2); ảnh `02` ô Lỗ giữ `pumice`; `04` q5 thẻ `q5_settle` alt giữ ("sea floor" vẫn đúng với hình).

### tester kiểm vòng 2 rubric (08/12)
Kết luận: **ĐẠT RUBRIC (cho phép TTS).** Chỉ đọc + `validate --key-points` + `terms`; không sửa `content/`. Số máy: `validate` 14 bài + topic (cả cây `da-va-dat` 19 bài) **0 lỗi, 34 cảnh báo** (nhẹ). Câu giải thích, gợi ý, feedback EN: không câu nào > 10 từ (đếm máy). K14 máy: 13 bài ≤ 3; bài 14 = 4 (pm đã nhận, giữ).
Lỗi nặng đã ghi, đều **đạt**:
- `06` q4 K10: ô Xói mòn `06:233` "a river carries mud, and it builds new land", hỏi `06:541` "What made new land at the river mouth?", giải thích `06:548` (đã bỏ Nin, Cửu Long). Khớp.
- `08` w1 K10: `08:58`–`08:80` nay "tree sap"/"Sap…", khớp bài 07.
- `09` q6 K10: `09:195` ô Cát "rough, wide gaps, water drains fast" nay là chỗ dựa cho `09:664`.
- `02` ý 1 K8: `02:26` "Look closely, and rocks look different." (không thuật ngữ làm chủ ngữ). Ô Lỗ K1/K3 `02:172` "Many tiny holes dot pumice." (tả trước, tên sau). Ô cuối K5 `02:200` "look for grains, holes, layers: each kind has a name" trả lời trục. Ghép ý máy [1,2,4] (ý 1 = 3 điểm ô 1; ý 2 = 3 vs ô Lỗ 2; ý 3 = 2 vs 1), đạt.
- Không thấy lỗi mới ở K10 (so sánh, kiến thức mới), K8, K5. Khoa học: vỏ cam dày hơn vỏ trứng so với cả quả (`13:550`) đúng ở điểm được so; mật ong/hạt đậu là SK-138.
Còn lại (nhẹ, không chặn TTS), đồng ý nợ content-editor: `08:159` K4; `14` q5 "mantle" và K11 ba câu định nghĩa → tên; `13:433`, `02` K9 ý 2 và K13 q2, `01:28`, `01:182`, `05:26`, `07:392`, `09:27`, `10:498`, `10:461`, `10:478`, `11:424`. Không cần ảnh mới (đồng ý). `[CẦN KIỂM]` vỏ cam đã nêu cho Duy.

### designer vòng 2 (08/12)
(designer 08/12) Chỉ sửa `content/images/discoverer/da-va-dat/*.json`; không ảnh mới, không `images fetch`/`build`/`tts`. Cả hai chủ đề *Đá và đất* (SK-139, SK-140).
1. **`vocab.resin` bài 07:** xoá. Chủ ảnh nhựa thông dời sang `tray.tray_amber_group` (bài 07; cùng ảnh USDA, public domain, cùng crop top 0.3 cao 0.5, title "Sap on a tree trunk"). Bài 08 `w1.w1_resin` nay `same_as tray.tray_amber_group` (lesson bài 07). Title `q5.q5_resin` bài 07 thành "An ant in a drop of tree sap". Bài lưu kho 09 và `mary-anning` có mục `resin` riêng (không trỏ chéo sang bài 07): không đụng. Kiểm: 0 `same_as` chết toàn kho, 0 khoá `vocab.*` mồ côi (khớp đủ 14 bài với khối từ vựng, bài 07 có `fossil`).
2. **Cảnh báo `images check`** (19 file: nhỏ 8, dùng lại 14): sửa được 2: bài 10 `q3.q3_earthworm` trỏ `tray.tray_earthworm` (cùng giun đất, hình vẽ khác) hết hiện hai lần Khởi động + Quiz, `earthworm` còn 3 chỗ; `q5_forest` thử trỏ `q6` (lá rụng) nhưng trùng câu q6 nên giữ nguyên. **Ghi nợ, cần .md hoặc ảnh mới:** bài 09 `red_soil` 5 chỗ + ảnh 499×228 (kho chỉ có một ảnh đất đỏ, `da-dung-lam-gi`/`nui-lua` không có ảnh khác hợp); bài 10 `humus` 4 chỗ (bỏ `q3` ẩn hoặc `q5_forest` → content-editor); bài 14 `q2_liquid`/`q5_outer`, `q2_solid`/`q5_inner` 4 chỗ (đổi q5 sang hình khác); bài 12 `q1`↔`q4` (3 lựa chọn dùng chung hình, luật 7); bài 03 `q3_chalk`/`q6`, bài 05 `q3_sandstone`/`q6`, bài 02 `granite` 5 chỗ, `pumice` 4 chỗ; ảnh nhỏ bài 01 `tray_brick`, bài 07 `q2_soil`, bài 13 `w2`. Đều là cảnh báo, không chặn.
3. **Soát vòng 3 (ảnh):** giữ hết. Ô Xói mòn bài 06 (sông và bờ lở, "builds new land" chỉ ở ví dụ một), ô Cát và sét bài 09 (nắm đất cát hạt to; "water drains fast" là ví dụ, chữ nói), q4 bài 06, 04 q3 ("tiny holes" khớp ảnh đá bazan có lỗ), 04 q5 (`q5_settle`), 02 ô Lỗ (`pumice`), ô Lớp, 08 w1 (nhựa thông trên thân cây khớp "tree sap"), 13 `q5_orange`/`q5_melon`, 14 ô Sóng động đất: ảnh vẫn khớp chủ thể ô.
4. **Khoá `vocab.*`:** khớp 1–1 với khối từ vựng có ảnh ở cả 14 bài. → dev pha B: `images fetch` lại bài 07, 08, 10 (khoá đổi).

### dev đo lại sau vòng 3 (08/12; swap đầu lượt 12,73 / 13,31 GB used; chưa TTS, chưa build, chưa images fetch)
(dev 08/12; `content-cli` sau SK-141; cây thật sau content-editor vòng 2 + 3; cây chỉ chạm `ids` = 0 id mới. Phần này là *Đá và đất* cả 14 bài, SK-139 trỏ về đây; Scientist #4 ở SK-138. Số ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk138-140/post/`.)

**`ids`:** 0 id mới. `-id:` 12 = 11 id của danh sách G, H, I như pha A (`cliff`, `property`, `igneous_rock`, `sedimentary_rock`, `metamorphic_rock`, `decay`, `minerals`, `prediction`, `texture`, `loam`, `nutrient`) **cộng `resin` bài 07 (`d1547bd4-5dea-4d2d-bff8-587c86a4ae99`)** đúng là khối content-editor bỏ ở vòng 2. `+id:` vẫn 3 (`magma`, `silt`, `organic_matter`). Không dòng nào ngoài danh sách; F không bỏ id. Grep `text.vi:` có `**`: 0.
**`validate`:** toàn kho **0 lỗi · 1173 cảnh báo**. *Đá và đất* `--min-app-version 0.4.0 --key-points`: **0 lỗi · 30 cảnh báo** (HEAD 62 → pha A 37 → nay 30): `md_needs_check` 15 · `topic_play_repeat` 8 · `topic_quiz_same_sequence` 5 (3 mã này y HEAD) · `rubric_term_ceiling` 1 (`14:211`) · `vocab_item_uses_lesson_word` 1 (`14:553`, q5 điền "mantle" không phải từ mới của bài; tới nay còn). **0:** `rubric_axis_question` (14), `rubric_key_point_name` (2), `rubric_lead_sentence` (4), `rubric_sentence_length`, `rubric_number_density`, `read_paragraph_chars`, `age_words_en` (1), `alt_words_en` (2; `12:235`, `12:412` hết), `hint_too_long`, `hint_names_position`, `hint_reveals_answer`, `key_point_picture` (4). Tổng `rubric_*` 26 → **1**. Miễn bằng `>` 0.

**Ghép ý chính, 14 bài đang dùng (ô thắng; khớp bảng mong đợi cả 14):** 01 [1,3,4] · 02 [1,2,4] · 03 [1,2,4] · 04 [1,2,3] · 05 [1,2,4] · 06 [1,2,3] · 07 [2,3,4] · 08 [2,3,4] · 09 [1,2,4] · 10 [1,2,4] · 11 [1,2,3] · 12 [1,2,4] · 13 [2,3,4] · 14 [2,3,4]. Không ý nào hoà. Ý sát ngưỡng (điểm thắng/hạng nhì): **01 ý 1 5/4** (hiệu 1) · **02 ý 3 2/1** (hiệu 1), 02 ý 2 3/2, ý 1 3/1 · 03 ý 1 3/2, ý 2 4/3, ý 3 3/2 · 04 ý 1 3/2 · 05 ý 3 4/3 · 08 ý 1 3/2 · 13 ý 1 3/2 · 14 ý 3 2/0 (mỏng nhưng không đối thủ). (`02` ý 3, `01` ý 1 là chỗ mỏng nhất; tester kiểm tay.) 5 bài lưu kho còn trong thư mục không tính.

**K14 máy (`terms`, trần 3):** 01 3 · 02 3 · 03 2 · 04 1 · 05 2 · 06 3 · 07 3 (hết 4 ở pha A: `resin` bỏ, nay `imprint`, `amber`, `sediment`) · 08 3 · 09 2 · 10 2 · 11 3 · 12 3 · 13 1 · **14 = 4 (!)** (`outer core`, `inner core`, `earthquake waves` label 14:32, `liquid` 14:211; pm đã nhận thật 3). Không bài nào khác vượt. **`terms ../../content/discoverer` (cả nhóm 97 bài): 25 → 20 bài vượt trần** (pha A 21; 07 xuống ≤ 3). **Bài ngoài lô có đổi K14: 4**, đều ≤ 3 nên không vượt: `#7 he-mat-troi` 03 (0 → 1, `gas`), `#10 song-ho-va-vong-tuan-hoan-nuoc` 03 (0 → 1, `deltas`), `#11 cay-song-the-nao` 04 (1 → 2, `nutrients` thêm vì `nutrient` không còn ở *Đá và đất* 10; `fertiliser`), `#12 anh-sang-bong-va-cau-vong` 06 (2 → 1, bớt `length`). Pha A chỉ ghi 2 bài; 2 bài mới này đều do vòng 2/3 đổi từ vựng và không bài nào ngoài chủ đề vượt trần: pm nhận hay không đều không chặn. Nhóm Scientist không đổi bài ngoài lô.

**Ước lượng clip mới (chuỗi Spoken duy nhất đổi so HEAD; không TTS):** *Đá và đất* **≈ 440 chuỗi EN mới, ≈ 419 VI mới** (không trong cache: 440 EN, 419 VI; pha A 422/406). Theo bài (EN mới/tổng · VI mới/tổng): 01 25/128 · 25/127; 02 17/120 · 17/121; 03 21/112 · 21/113; 04 20/118 · 20/118; 05 20/134 · 20/133; 06 23/132 · 23/131; 07 32/124 · 26/123; 08 48/121 · 46/121; 09 50/130 · 46/132; 10 43/134 · 42/132; 11 37/127 · 34/126; 12 41/112 · 41/112; 13 25/128 · 22/128; 14 42/126 · 42/125; topic 0. Cận trên (VI còn phụ thuộc `tts-vi/variants.json`).

### content-editor vòng 4 (08/12, nháp AI) — bài 14
`14-xuong-toi-loi-trai-dat.md` q5 (~`:541–586`), `version` 3 → 4, `id:` giữ, không cần ảnh mới (đáp án `q5_outer` dùng lại thẻ `tray_molten_iron`): câu điền nay hỏi từ mới của bài, "The core layer of liquid metal is the {1}." / "Phần nhân làm bằng kim loại lỏng là {1}." (9 từ EN, mantle không còn là đáp án). Gợi ý, giải thích đúng, giải thích sai viết lại (mỗi câu ≤ 10 từ). Feedback chuyển theo: `q5_outer` bỏ feedback (là đáp án), `q5_inner` "…solid, so it cannot flow.", `q5_mantle` thêm "The mantle is hot rock, not liquid metal." (nhãn thẻ mantle giữ làm đáp án nhiễu). Cần chạy lại `tts` cho chuỗi q5 mới. Ghi chú Đổi 06/12 dưới q5 nay lỗi thời (nói về manti); không sửa vì là lịch sử.

### dev pha B1 (08/12; DỪNG, chưa TTS; swap đầu lượt 12,9 / 14,3 GB used, free 1,4 GB)
- **Kiểm đầu lượt đạt:** `pgrep xcodebuild` rỗng; `ids` 0 id mới; `validate` toàn kho 0 lỗi. *Đá và đất* `--min-app-version 0.4.0 --key-points` exit 0: `key_point_picture` 0, bảng ghép **khớp 14 bài** (01 [1,3,4] · 02 [1,2,4] · 03 [1,2,4] · 04 [1,2,3] · 05 [1,2,4] · 06 [1,2,3] · 07 [2,3,4] · 08 [2,3,4] · 09 [1,2,4] · 10 [1,2,4] · 11 [1,2,3] · 12 [1,2,4] · 13 [2,3,4] · 14 [2,3,4]); `rubric_*` chỉ còn `rubric_term_ceiling` bài 14 (đã nhận); `age_words_en`, `hint_*`, `read_paragraph_chars`, `vocab_item_uses_lesson_word` 0 (bài 14 q5 vòng 4 đã hết cảnh báo từ vựng). `import` đã ghi `content/.build/json/discoverer/da-va-dat` (19 bài gồm 5 bài lưu kho).
- **Dừng vì chung lượt với SK-138:** Scientist #4 có hai đoạn > 250 ký tự (xem SK-138, mục `dev pha B1`), theo lệnh lượt này không TTS cả hai chủ đề cho tới khi content-editor sửa hoặc pm nhận mốc. *Đá và đất* không có mốc ký tự riêng. Chưa TTS, `build`, `check-pack`, `images fetch`; không commit, không R2; `variants.json` chưa đụng. SK-139 trỏ về đây.

### dev pha B1 lần 2 (08/12; TTS; swap đầu lượt 12,5 / 13,3 GB used, free 0,8 GB; cuối lượt 15,8 / 16,4 GB, free 0,55 GB; EN rồi VI tuần tự, chung SK-138)
- **Kiểm lại:** như SK-138 (`pgrep xcodebuild` rỗng, `validate` toàn kho 0 lỗi). `import` lại `content/.build/json/discoverer/da-va-dat` (19 bài + topic, gồm 5 bài lưu kho).
- **Chạy:** `import` → `tts` EN `--no-review` → `tts` VI `--no-review` **trên đầu ra EN** (`content/.build/tts/discoverer/da-va-dat`). Đầu ra VI còn `audio.en` (mỗi bài có khối `audio` cả `en` và `vi`).
- **EN:** 2043 clip khác nhau, **443 clip mới**, dùng lại 1600; 7 phút 37 s.
- **VI:** 2024 clip khác nhau, **422 clip mới**, dùng lại 1602; 80 phút 8 s (tự kiểm 73 phút 28 s). Tự kiểm 1958 clip: đánh dấu lần đầu 177, đổi seed 63, **còn cờ 112 trong cả chủ đề; trong 422 clip mới: 29 còn cờ (29 `asr`, 0 `long_pause`)**. Báo cáo: `content/.audio/report-da-va-dat-01_02_03_04_04_05_06_06_07_08_09_09_10_10_11_12_13_14_15-vi.json` (EN cùng tên không hậu tố `-vi`).
- **Đáng nghe nhất:** (1) "Dung nham nóng nguội đi và cứng lại, nên thành đá mới." ("dung nham" nghe "dùng nham", lặp 4 clip); (2) "Không ai làm ra hòn cuội, nên nó có sẵn trong tự nhiên." ("cuội" nghe "cụi", lặp 4 clip); (3) "Nhiều lỗ nhỏ li ti chi chít trên đá bọt." ("li ti" nghe "ly ti"); (4) "Dung nham nguội và cứng lại, nên thành đá ba-dan." (nghe "ba giang"); (5) "Sức nóng và sức ép làm đá bị ép chặt, nên các dải đá uốn cong." ("dải" nghe "giải", "uốn" nghe "uống"); (6) "Hạt cát to hơn, nên sờ thấy ráp." ("sờ" nghe "sợ"); (7) "đất đồng cỏ sẫm màu và tơi xốp" ("xốp" nghe "sốt", lặp 2 clip bài 08); (8) "Chuột chũi sống dưới đất, nên nó cũng đào đường hầm." ("chũi" nghe "chuỗi", lặp 2 clip); (9) "Nhân trong là kim loại rắn, nên không chảy được." ("trong" nghe "trồng/trông", lặp 2 clip bài 14); (10) "Mác-ma là đá nóng chảy sâu dưới lòng đất." ("magma").
- **Đề xuất → content-editor (không bắt buộc):** bốn chữ máy nghe sai ở mọi seed: "hòn cuội" (cụi), "dung nham" (dùng nham), "tơi xốp" (sốt), "chuột chũi" (chuỗi). Là cặp dấu thanh/âm của máy, đã nghe tay ở lô trước phần lớn đọc đúng; nếu muốn chắc thì đổi "hòn cuội" thành "hòn sỏi"/"viên đá nhỏ", "tơi xốp" thành "tơi mềm", nhưng không bắt buộc. Không tự sửa chữ.
- **File git theo dõi bị TTS đổi:** `tools/content-cli/tts-vi/variants.json` (+2991 dòng, chung SK-138). Chưa `build`, `check-pack`, `images fetch`; không commit, không R2. SK-139 trỏ về đây.

### ios-dev chuẩn bị (08/12, chưa biên dịch)
Chi tiết, lệnh cho tester ở `### ios-dev chuẩn bị (08/12, chưa biên dịch)` trong SK-138 (chung lượt). Phần này:
- **Test bài 14**: `SK117DiscovererPlayUITests/testRocksLesson14StackFiveToReward` nay kiểm Tổng kết bằng `PackPlay.recapToRewardCheckingPack` (từ outer_core, inner_core, liquid, solid). Đáp án q5 mới `q5_outer` không bị test nào hard-code.
- **`KeyPointPicturesTests`**:
  - `dat-gom-nhung-gi` [1,4,3] → [2,3,4].
  - **Thêm** `cac-loai-dat-o-viet-nam` [1,2,4].
  - Các dòng 10, 12, 13, 14 chuyển khối, số giữ.
- **Test cũ chạy lại, không sửa:**
  - `SK047FlowUITests/testChartQuestionShowsItsBars` (bài 11, đọc từ gói).
  - `SK117…/testEveryBatch5LessonOpensItsPlay` (bảng 03, 12, 13, 14).
  - `SK116` quét `rocks-and-soils` (4 bảng).

### dev pha B2 (08/12; images, build, check-pack; chung SK-138, SK-139)
Số chung, `content_version`, `version` 4 chủ đề đóng sẵn, bundle (0 byte đổi), sự cố title ảnh Torrey Pines và các exit của build/check-pack: xem mục `dev pha B2` ở `SK-138`. Phần *Đá và đất* (`da-va-dat`, bài 01–15):
- `ids` 0 id mới; `validate` 0 lỗi; `--key-points` `key_point_picture` 0. `version` chủ đề `da-va-dat` `2a195b4eecbf` → **`0db442ffbe82`**.
- **Ảnh:** `images fetch` cả `content/images/discoverer/da-va-dat/` (19 file, gồm `mary-anning-nguoi-san-hoa-thach.json`) và `khung-long/hoa-thach-ke-chuyen-khung-long.json`: **0 lỗi**, 2 ảnh tải mới trong cả lượt ba ticket (Commons CC0/CC BY, ghi nguồn trong file chọn ảnh), 14 hình tự vẽ xử lý mới. `images check`: **lệch khung 0, `same_as` chết 0**. Cảnh báo (không chặn): *Đá và đất* **`image_small` 8**, **`image_reused` 14** (places_in_lesson 7, option_and_card 3, twice_in_run 4; bài 02, 03, 05, 09, 10, 12, 14); *Khủng long* `image_small` 12, `image_reused` 9 (cũ). Ảnh nhỏ: `vocab.red_soil` 384×228 và các chỗ dùng lại ảnh đất đỏ 499×228 (bài 09), `q2_soil` 499×228 (bài 07), `tray_brick` 461×408 (bài 01), `w2` 595×595 (bài 13), `q4_hen_eggs` 348×435 (khung-long 03). → designer/content-editor nếu muốn dọn (có thể `images fetch --larger` từng chủ đề, chưa chạy).
- `image_reused` còn lại ở bài 14: `q2_liquid`/`q5_outer` và `q2_solid`/`q5_inner` cùng một ảnh (twice_in_run); bài 12: ảnh lớp đất vừa là lựa chọn q1 vừa là thẻ q4.
- **File git theo dõi do B2 đổi:** `content/images/discoverer/da-va-dat/nha-dia-chat-lam-gi.json` (một `title`).

### tester 08/12 (nghiệm thu)
(tester 08/12, chung SK-138, SK-139, SK-142.)

**A (không simulator).** `validate` toàn kho **0 lỗi, 884 cảnh báo**; `--key-points` *Đá và đất*: 0 `key_point_picture`; `rubric_axis_question`, `age_words_en`, `hint_too_long`, `hint_names_position` = 0. `terms` bài 08–14: K14 máy 3·2·2·3·3·1·**4**; bài 14 máy 4 / thật 3, pm đã nhận. Nhóm Discoverer ngoài lô: xem SK-139 (4 bài đổi, trong trần). `-id:` bỏ ở bài 08–10: `prediction`, `texture`, `loam`, `nutrient` (4 id), `+id:` `silt`, `organic_matter`: đúng danh sách I. Bài 13, 14 có dòng G4 (`13:35`, `14:37`). Ảnh mới của lô nằm ở SK-139 (hai ảnh PD ở trên, ảnh hũ mật ong CC0 đã có từ trước). Review diff test: `QuizWaveOneTests` (bảng ghép 08–14) và `SK117` bài 14 `stack` thêm `checkRecap`, không bỏ kiểm.

**B (một lượt, chung SK-138/139/140/142).** Swap trước boot: free 1 378,94 M (used 12 957 M, ≥ 0,5 GB); sau lượt free 915 M. Chỉ iPhone 16 `3E0435D8-…`, một lượt, tắt tiếng bằng `TEST_RUNNER_SK_MUTE_AUDIO=1` (không có tool điều khiển simulator nên không bấm VOLUME_DOWN), không build lại (không file nào của gói hay `apps/ios` mới hơn `.xctestrun` 20:32), đã `simctl shutdown` đúng máy này. Lệnh nguyên văn mục "ios-dev chuẩn bị" SK-138 (log `apps/ios/build/sk138-140.log`). Kết quả: `** TEST EXECUTE SUCCEEDED **`; 17 test XCTest (UI) pass, 0 fail; Swift Testing 13 suite ✔, 0 ✘ (LaunchOptions, BundledContent, ContentPack, Journey, LessonCovers, ArrangeFit, ArrangePack, PackVoice, PlayPack, OrderLock, Recap, KeyPointPictures, WordFitLayout) và `✔ Test unwrittenTopicsLayNothingWritten()` (cú pháp `()` chạy được). `DOES NOT FIT`: 0. `SK102 fit summary, 35 paragraphs`: mọi gap ≥ 30,3 pt; 5 đoạn chặt nhất (gap 30,3 pt, đều cùng thẻ 174–732): bài 1 đoạn 5 (EN 240 / VI 237), bài 2 đoạn 2 (238 / 240), bài 7 đoạn 1 (240 / 235), bài 7 đoạn 4 (234 / 224), bài 7 đoạn 5 (238 / 239); (các đoạn khác gap 40,7 pt, như bài 3 đoạn 5 243 / 236). `SK116 sweep scientist: 7 boards, 65 names, 0 problems`; `discoverer: 4 boards, 30 names, 0 problems` (env tới runner). Test chơi trọn đều pass: SK105 (bài 4, 6, 7, bản đồ, fit 35 đoạn), SK117 bài 7 giỏ và bài 14 `stack`, SK047Flow order và chart, Onboarding 2 test, golden path. Test đường bay giỏ (4 file chờ Duy) không đỏ: `testRocksLesson7BasketsToReward` pass 106 s.

**Kết luận: ĐẠT** phần nội dung và test. `tts`/`build`/`check-pack`: theo log dev pha B2. Nợ K11 cần ảnh mới (pm đã ghi).

### pm nghiệm thu (08/12)
- 9/9 tiêu chí đạt. Commit `0fe51ca` (tester; gồm `QuizWaveOneTests.swift`, `SK117DiscovererPlayUITests.swift`). `[CẦN KIỂM]` mới (I, J, vòng 3 vỏ cam) đã vào `docs/cho-duy.md` mục 9; TTS *Đá và đất* cả chủ đề EN 443 / VI 422 clip mới, 29 clip VI mới còn cờ `asr` đã vào mục 8.
- Rubric: trượt khoảng 38/112 → khoảng 3/112 (nhẹ). K14 máy 4·4·3·3·3·1·4 → 3·2·2·3·3·1·4 (bài 14 máy 4 / thật 3, đã nhận). Nhóm Discoverer vượt trần (máy) 25 → 20. Simulator: đã chạy, không nợ.
- Nợ chuyển SK-125 lô 4: `08:159` K4 (`explore_rock_bits`), `13:433` K9/K13, `14` q5 K11 (cần ảnh mới); `image_small` 8, `image_reused` 14 (đất đỏ, mùn, bài 12, 14); dev: cụm nhiều từ mà mọi từ đã gặp thì không đếm K14 (`earthquake waves`).
