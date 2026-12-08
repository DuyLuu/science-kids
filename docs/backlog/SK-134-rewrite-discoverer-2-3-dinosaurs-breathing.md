# SK-134 · Lô D2 Discoverer: viết lại #2 *Khủng long* và #3 *Hô hấp* theo rubric K1–K16 (SK-125 giai đoạn 2)

Trạng thái: done `29cedbd` (tester 08/12, vòng 2) · Ngày: 2026-12-08 · Phụ trách: content-editor (C: *Khủng long* 5 bài + `_topic.md`; D: *Hô hấp* 4 bài + `_topic.md`) → designer (ảnh mới nếu cần) → dev (pipeline) → ios-dev (test, gồm test chữ `ho-hap/01`, `03`) · Tester: tester
Nguồn: `docs/learning-philosophy.md` mục 6 (rubric K1–K16 bản 1.1, phân loại 4 bậc); `content/TEMPLATE.md` (SK-126); `syllabus-progression.md` mục 7, 8; `docs/audit/sk-125-mau-truoc-sau.md` bài 2 (bản mẫu bài trăng Discoverer, Duy gật 07/12); `docs/audit/sk-125-ra-mau-discoverer.md`; SK-131 (lô D1, cách làm và bài học); `content/discoverer/khung-long/_topic.md`, `content/discoverer/ho-hap/_topic.md`; SK-128, SK-135 (miễn bằng `>`, cảnh báo K8).

## Mục tiêu
Bé Discoverer (lớp 2–4) đọc 9 bài hai chủ đề pilot #2, #3 là hiểu: mỗi bài có câu hỏi trục, ô Học mở bằng thứ quen, ý trước tên sau, ý khó thấy (thời gian hàng triệu năm, hoá thạch thành đá, khí đi vào máu) có so sánh đời thường đúng khoa học; gợi ý và giải thích Quiz nói vì sao.

## Phạm vi
- *Khủng long*: 5 bài `content/discoverer/khung-long/01…05` + `_topic.md`.
- *Hô hấp*: 4 bài đang dùng `content/discoverer/ho-hap/01-vi-sao-ta-phai-tho`, `02-duong-di-cua-khong-khi`, `03-tho-khi-chay-nhay`, `04-moi-loai-tho-mot-kieu` + `_topic.md`. **Không sửa** bài lưu kho `04-giu-phoi-khoe.md` (`archived: true`).
- Chấm K1–K16 từng bài, xếp bậc, sửa theo bậc. Hai chủ đề không có trong đợt rà mẫu: số "trước" do content-editor chấm và dev đo trên HEAD.
- Ảnh: **chữ đổi, ảnh giữ** (như SK-131). Ảnh mới chỉ khi lựa chọn bị thay, thẻ `order_sequence` đổi hay ô đổi hẳn chủ thể. Chỉ CC0/PD/CC BY hoặc giấy cắt; không AI. Ảnh khủng long là tranh phục dựng có giấy phép hoặc giấy cắt, không ảnh AI (luật cũ của chủ đề).
- Pipeline chung với SK-133 (một lần build). *Khủng long* nằm trong **bundle đóng sẵn**: `check-bundle` phải xanh, app build lại trước `BundledContentTests`.
- ios-dev sửa test ghi cứng chữ hai chủ đề (danh sách ở Phụ thuộc).

## Ngoài phạm vi
- Chủ đề #4–#6 (lô D3: #4 + #5; D4: #6). Bài chủ đề khác dùng thuật ngữ bị bỏ: ghi Thảo luận.
- Đổi thứ tự, tên, số bài; đổi `format`/DOK (trừ khi dựng lại cần, ghi lý do); bài lưu kho.

## Luật soạn (bắt buộc)
- Giữ `id:`; khối mới `id:` trống. `version` theo SK-047: đổi đáp án/lựa chọn/hỏi điều khác → tăng; chỉ đổi chữ cùng nghĩa → **giữ**.
- **Trần (Discoverer):** K14 ≤ 3 thuật ngữ mới mỗi bài (đếm tay, đối chiếu `content-cli terms`; "đã học" tính trong Discoverer theo `order` chủ đề rồi số bài, nên *Khủng long* tính sau *Bề mặt Trái Đất*, *Hô hấp* sau *Khủng long*); từ core 2–4; câu chính và ví dụ EN ≤ 10 từ, ví dụ nên ≤ 8; K15 câu chính một sự kiện, **≤ 3 ví dụ mỗi ô** (ví dụ Việt Nam theo G5 không tính; lô 1 bị góp ý ô có 4 ví dụ); K16 (số "hàng triệu năm", "sáu mươi sáu triệu" có mốc quen, ≤ 1 số mỗi ô).
- **Từ đã đổi ở lô D1:** `extinct` không còn ở *Bề mặt Trái Đất* (SK-131 bỏ), nên ở *Khủng long* bài 5 là từ mới, nghĩa "tuyệt chủng". `crater` không dùng (luật chủ đề). `layer`, `melt` không còn là từ vựng ở #1.
- **Câu hỏi trục:** dòng `> Câu hỏi trục: <EN> · <VI>` ngay dưới `## Học`; bản VI cũng là câu hỏi; ô cuối trả lời câu đó. ≥ 1 câu hỏi dẫn ở câu chính hoặc ví dụ, hoặc mạch kể.
- **Ghép ý chính:** Discoverer ghép ý chính với nhãn + câu chính của ô; `validate --key-points` 0 `key_point_picture`. Ý chính ≤ 2 câu, mỗi câu ≤ 10 từ (K9).
- **Miễn cảnh báo máy (cú pháp SK-135):** câu chính ô đầu buộc giữ dạng định nghĩa → dòng `> K1: <lý do>` trong khối ô đó; ô có hơn một con số → `> K16: <lý do>`. Ưu tiên sửa chữ.
- **Bài học lô 1 (tester bắt dù tự chấm 0/16):**
  - **K8:** ý chính không lấy "X is called Y" / "gọi là" làm phần chính (lô D1 trượt "Under the ground, the same rock is called magma."; bản đạt "Deep under the ground, hot melted rock waits. We call it magma."); che thuật ngữ vẫn còn ý.
  - **K10:** Quiz chỉ hỏi điều ô Học đã nói.
  - **K13:** giải thích có "vì/nên" hoặc so sánh, không chép câu chính; câu nhiều đáp án đúng nói đủ các đáp án.
- **Test app đọc chữ hai chủ đề (đổi được, nhưng phải ghi Thảo luận → ios-dev):** `ho-hap/01` câu Na **sai** + từ breathe, oxygen, chest (gills); `ho-hap/03` câu Na **đúng**; `ho-hap/03` q2 lựa chọn `q2_jumps`; `ho-hap/04` q4 lựa chọn sân trường, q5 thẻ hơi nước; `khung-long/01` các trang Học; `khung-long/05` Chơi `axis` 6 ô. Ưu tiên giữ cấu trúc (claim_check, khoá lựa chọn, số ô Chơi); đổi thì ghi rõ cái gì đổi.
- So sánh mới: dòng `> [CẦN KIỂM]`. Tự chấm: dòng `> K1–K16 (SK-134, 08/12): …` dưới `## Ý chính`.
- Giữ G1–G5 (*Hô hấp* là bài tự nhiên, không bài an toàn/vệ sinh/lối sống: bài 04 cũ `giu-phoi-khoe` đã lưu kho vì G1), thứ tự Oak, luật `_topic.md` (tuyệt chủng, khủng long ăn thịt nói nhẹ nhàng), song ngữ, luật hình, SK-044, SK-047.

## Tiêu chí nghiệm thu
- [x] 9/9 bài có dòng tự chấm và `> Câu hỏi trục:`; **tester chấm lại 2 bài mỗi chủ đề** (4 bài), soi kỹ **K8, K10, K13**; không trượt tiêu chí nặng.
- [x] `content-cli terms` hai chủ đề: không bài nào K14 máy > 3, hoặc phần vượt chỉ là từ so sánh đời thường có lý do ở dòng tự chấm (pm nhận, tester xác nhận); bảng trước → sau ở Thảo luận.
- [x] `validate` toàn kho 0 lỗi; `validate --key-points` 0 `key_point_picture` ở hai chủ đề; cảnh báo `rubric_*` (gồm mã K8 của SK-135) trước → sau ở Thảo luận; `rubric_axis_question` = 0.
- [x] Không `id:` cũ bị đổi/xoá ngoài khối bỏ có lý do; `version` đúng quy ước.
- [x] Ảnh mới (nếu có) đúng giấy phép, credit, không AI.
- [x] `tts` EN + VI, `build` (phẳng + `--split`), `check-pack`, **`check-bundle` exit 0**; số clip mới ở Thảo luận; cờ ASR VI vào `docs/cho-duy.md` mục 8.
- [x] Test iOS xanh: `QuizWaveOneTests` (test chữ `ho-hap/01`, `03` ios-dev sửa theo chữ mới; `KeyPointPicturesTests` dòng hai chủ đề), `SK047FlowUITests`, `SK047ShotsUITests` (phần hai chủ đề), `SK117DiscovererPlayUITests` (`khung-long/05`), `BundledContentTests`; iPhone 16 (tắt tiếng) chơi trọn **một bài mỗi chủ đề**.
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận → pm cộng vào `cho-duy.md` mục 9.

## Phụ thuộc
- SK-135 (song song). Không chạy `build`/`tts` cùng lúc với lúc ios-dev build/test; TTS tuần tự sau SK-133 hoặc trước, một lần build chung.
- Test ghi cứng chữ (grep 08/12): `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift` dòng ~70–73 (`ho-hap/01` hai lượt), ~528–545 (`ho-hap/01` Na sai, từ; `ho-hap/03` Na đúng), ~600–620 (`KeyPointPicturesTests`: `khung-long/hoa-thach-ke-chuyen-khung-long`); `ScienceKidsUITests/SK047FlowUITests.swift` (`vi-sao-ta-phai-tho`, `tho-khi-chay-nhay`); `SK047ShotsUITests.swift` (`tho-khi-chay-nhay` q2, `ho-hap/04`, `khung-long/01`); `SK117DiscovererPlayUITests.swift` (`khung-long` bài 5).

## Quyết định đã ghi
- (pm 08/12) Hai content-editor, mỗi người một chủ đề (C *Khủng long*, D *Hô hấp*), mỗi người tự sửa `_topic.md` của chủ đề mình.
- (pm 08/12) Tester chấm lại rubric **trước TTS** (như SK-133).
- (pm 08/12, sau tester chấm lại + dev pha A) **K14 máy vượt trần ở 4 bài, cách xử:**
  - Từ đời thường không gọi tên khái niệm, máy đếm vì là nhãn ô/thẻ: `dust`, `sunlight`, `space rock` (`khung-long/05`), `clue`, `plant-eater(s)` (`khung-long/04`), `faster`, `rest`, `skipping`, `running race` (`ho-hap/03`) → **không tính**; dev thêm vào `tools/content-cli/data/non-concept-words-en.txt` (như `eggshell`, `yolk` ở SK-131) để máy về đúng số.
  - Tên sinh vật cụ thể có ảnh, chỉ là ví dụ hay thẻ Chơi, không phải từ core, Quiz không hỏi như khái niệm: `fern`, `mammoth` (`khung-long/01`) → **không tính**, nhưng **không** đưa vào danh sách chung (ở chủ đề thực vật, phân loại thì chúng là khái niệm); content-editor ghi lý do ở dòng tự chấm, tester xác nhận bằng đọc. Lý do: K14 đo tải khái niệm; thẻ "dương xỉ" có ảnh không làm bài khó hiểu hơn.
  - Sau khi trừ: `khung-long/01` 2 (dinosaurs, timeline), `04` 3 (herbivore, carnivore, herd), `05` 3 (extinct, asteroid, survive), `ho-hap/03` 3 (muscles, heart, blood). Từ nào còn lại ngoài danh sách trên thì phải cắt.
- (pm 08/12) **K5 "ô cuối trả lời câu hỏi trục"** (`khung-long/05`, `ho-hap/01` trượt): content-editor chọn một trong hai: (a) viết lại câu hỏi trục để ô cuối hoàn tất câu trả lời (ví dụ "Why did the dinosaurs die out, but not every animal?" · "Vì sao khủng long biến mất, mà vài loài vẫn sống?"), hoặc (b) đổi thứ tự ô cho ô trả lời đứng cuối. Không đổi Chơi. Đổi thứ tự ô thì ghi → ios-dev (`KeyPointPicturesTests`).
- (pm 08/12) **Dòng `>` bắt đầu bằng `K<số>:` để dành cho lệnh miễn** (SK-135: `> K1:`, `> K3:`, `> K8:`, `> K16:`). Ghi chú giải thích viết kiểu khác (ví dụ `> Soát K16: …`). Tester thấy `khung-long/01:235` đang vô tình tắt K16; sửa lại.
- (pm 08/12) **`age_words_en` mới (0 → 6) và `hint_too_long` mới (`ho-hap/04:465`) phải sửa trước TTS** (câu EN ≤ 10 từ ở Discoverer, gợi ý theo trần cũ); không miễn.

## Câu hỏi còn mở

## Thảo luận

### dev số trước (HEAD, SK-135 mục C)
(dev 08/12) Đo trên bản chép `git archive HEAD content` ở scratchpad (không đụng `content/` đang sửa), bằng `content-cli` đã có mã K8 `rubric_key_point_name` (0 ca K8 ở cả ba chủ đề). Lệnh chạy lại sau khi sửa (so sánh): `npm --prefix tools/content-cli run terms -- ../../content/<nhóm>/<chủ đề>` và `npm --prefix tools/content-cli run validate -- ../../content/<nhóm>/<chủ đề> --key-points`. Cú pháp miễn: `> K1:`/`> K3:` (câu đầu), `> K16:` (số), `> K8:` dưới `## Ý chính`, đặt trong cùng khối đoạn/ô (README content-cli).

#### Discoverer #2 `khung-long` (5 bài)
`validate`: 0 lỗi · 28 cảnh báo; theo mã: `rubric_axis_question` 5 · `rubric_key_point_name` 0 · `rubric_lead_sentence` 2 · `rubric_number_density` 0 · `rubric_sentence_length` 0 · `rubric_term_ceiling` 4. Chỗ miễn bằng dòng `>`: 0.
K14 máy (`terms`):
- bài 01: K14 máy 4 (!) (trần 3): dinosaurs, fern, mammoth, timeline
- bài 02: K14 máy 3 (trần 3): sea reptile, scales, pterosaur
- bài 03: K14 máy 4 (!) (trần 3): fossil, footprint, palaeontologist, museum
- bài 04: K14 máy 5 (!) (trần 3): clue, plant-eaters, herd, herbivore, carnivore
- bài 05: K14 máy 6 (!) (trần 3): dust, sunlight, space rock, extinct, asteroid, survive
<details><summary>--key-points (ghép ý chính với ô Học, bản HEAD)</summary>

```
Ghép ý chính với ô Học (KeyPointPictures.match, validate --key-points):
content/discoverer/khung-long/01-trai-dat-rat-lau-ve-truoc.md
  ô: 1 "Long ago" · 2 "Dinosaurs" · 3 "People" · 4 "How long?"
  ý 1 → ô 1 "Long ago" · 2 từ chung (long, ago)
  ý 2 → ô 2 "Dinosaurs" · 5 từ chung (dinosaur, liv, earth, million, year)
  ý 3 → ô 3 "People" · 5 từ chung (peopl, cam, long, after, dinosaur)
content/discoverer/khung-long/02-khung-long-la-gi.md
  ô: 1 "Many kinds" · 2 "Land reptiles" · 3 "Not dinosaurs"
  ý 1 → ô 1 "Many kinds" · 4 từ chung (kind, dinosaur, big, small)
  ý 2 → ô 2 "Land reptiles" · 6 từ chung (dinosaur, land, reptil, leg, straight, body)
  ý 3 → ô 3 "Not dinosaurs" · 4 từ chung (fly, reptil, sea, dinosaur)
content/discoverer/khung-long/03-hoa-thach-ke-chuyen-khung-long.md
  ô: 1 "Bones and teeth" · 2 "Footprints and eggs" · 3 "How fossils form" · 4 "Where pictures come from"
  ý 1 → ô 1 "Bones and teeth" · 5 từ chung (fossil, bon, teeth, long, ago)
  ý 2 → ô 3 "How fossils form" · 7 từ chung (million, year, buri, bon, slowly, turn, rock)
  ý 3 → ô 4 "Where pictures come from" · 5 từ chung (scientist, study, fossil, learn, dinosaur)
content/discoverer/khung-long/04-khung-long-an-gi-song-ra-sao.md
  ô: 1 "Eggs and nests" · 2 "Plant-eaters" · 3 "Meat-eaters" · 4 "Staying safe"
  ý 1 → ô 1 "Eggs and nests" · 5 từ chung (baby, dinosaur, hatch, egg, nest)
  ý 2 → ô 2 "Plant-eaters" · 3 từ chung (dinosaur, ate, plant)
  ý 3 → ô 3 "Meat-eaters" · 1 từ chung (teeth)
content/discoverer/khung-long/05-vi-sao-khung-long-bien-mat.md
  ô: 1 "Space rock" · 2 "Dust" · 3 "Little food" · 4 "Lived on"
  ý 1 → ô 1 "Space rock" · 5 từ chung (giant, rock, spac, hit, earth)
  ý 2 → ô 2 "Dust" · 3 từ chung (dust, block, sunlight)
  ý 3 → ô 3 "Little food" · 4 từ chung (littl, food, dinosaur, died)
```
</details>

#### Discoverer #3 `ho-hap` (4 bài đang dùng; `04-giu-phoi-khoe` đã `archived: true` nên `terms` và `rubric_*` bỏ qua, riêng bảng --key-points vẫn liệt kê nó)
`validate`: 0 lỗi · 22 cảnh báo; theo mã: `rubric_axis_question` 4 · `rubric_key_point_name` 0 · `rubric_lead_sentence` 1 · `rubric_number_density` 0 · `rubric_sentence_length` 0 · `rubric_term_ceiling` 2. Chỗ miễn bằng dòng `>`: 0.
K14 máy (`terms`):
- bài 01: K14 máy 1 (trần 3): oxygen
- bài 02: K14 máy 4 (!) (trần 3): lungs, windpipe, nostril, ribs
- bài 03: K14 máy 7 (!) (trần 3): exercise, faster, rest, skipping, heart, blood, running race
- bài 04: K14 máy 2 (trần 3): earthworm, breathing holes
<details><summary>--key-points (ghép ý chính với ô Học, bản HEAD)</summary>

```
Ghép ý chính với ô Học (KeyPointPictures.match, validate --key-points):
content/discoverer/ho-hap/01-vi-sao-ta-phai-tho.md
  ô: 1 "In and out" · 2 "Animals" · 3 "Oxygen" · 4 "Breathing out"
  ý 1 → ô 1 "In and out" · 1 từ chung (breath)
  ý 2 → ô 2 "Animals" · 4 từ chung (animal, breath, fish, water)
  ý 3 → ô 3 "Oxygen" · 3 từ chung (body, oxygen, air)
content/discoverer/ho-hap/02-duong-di-cua-khong-khi.md
  ô: 1 "Nose" · 2 "Windpipe" · 3 "Lungs" · 4 "Food and air"
  ý 1 → ô 1 "Nose" · 2 từ chung (air, nos)
  ý 2 → ô 2 "Windpipe" · 2 từ chung (tub, windpip)
  ý 3 → ô 3 "Lungs" · 2 từ chung (lung, chest)
content/discoverer/ho-hap/03-tho-khi-chay-nhay.md
  ô: 1 "Faster" · 2 "Rest" · 3 "Muscles" · 4 "Count"
  ý 1 → ô 1 "Faster" · 4 từ chung (run, jump, breath, faster)
  ý 2 → ô 2 "Rest" · 4 từ chung (rest, breath, slow, down)
  ý 3 → ô 3 "Muscles" · 4 từ chung (work, muscl, need, oxygen)
content/discoverer/ho-hap/04-giu-phoi-khoe.md
  ô: 1 "Dust" · 2 "Smoke" · 3 "Mask" · 4 "Tiny dust"
  ý 1 → ô 2 "Smoke" · 2 từ chung (smok, lung)
  ý 2 → ô 3 "Mask" · 6 từ chung (mask, help, stop, dust, going, nos)
  ý 3 → ô 4 "Tiny dust" · 3 từ chung (dust, tiny, see)
content/discoverer/ho-hap/04-moi-loai-tho-mot-kieu.md
  ô: 1 "Gills" · 2 "Wet skin" · 3 "Tiny holes" · 4 "Oxygen for all"
  ý 1 → ô 1 "Gills" · 5 từ chung (fish, gill, tak, oxygen, water)
  ý 2 → ô 2 "Wet skin" · 6 từ chung (frog, breath, lung, through, wet, skin)
  ý 3 → ô 3 "Tiny holes" · 7 từ chung (insect, breath, through, tiny, hol, along, body)
```
</details>

### content-editor D (Hô hấp, 08/12, nháp AI)
Viết lại chữ 4 bài + `_topic.md`; chưa chạy `ids`, `validate`, `terms`, `tts`, `build` (không có shell). Số "trượt sau" và K14 là **đếm tay**, dev đo lại bằng máy.

| Bài | Bậc (nặng trượt) | Mức làm | Trượt trước → sau | K14 tay (từ) |
| --- | --- | --- | --- | --- |
| 01 vi-sao-ta-phai-tho | dựng lại (5: K1, K3, K4, K5, K10) | viết lại chữ | 8/16 → 0/16 | 3 (breathe, oxygen, gills) |
| 02 duong-di-cua-khong-khi | dựng lại (6: K1, K3, K5, K8, K10, K14) | viết lại chữ + đổi 2 từ vựng | 8/16 → 0/16 | 3 (windpipe, lungs, food pipe) |
| 03 tho-khi-chay-nhay | dựng lại (5: K1, K3, K4, K5, K14) | viết lại chữ + đổi thứ tự 2 ô + bỏ 1 từ vựng | 7/16 → 0/16 | 3 (muscle, blood, heart) |
| 04 moi-loai-tho-mot-kieu | viết lại chữ (4: K1, K4, K5, K10) | viết lại chữ | 7/16 → 0/16 | 3 (insect, breathing holes, earthworm) |

Chưa đếm vào K14 tay: tên con vật (cá, ếch, kiến...), fins, scales (lựa chọn nhiễu bài 01 q2), "exercise" trong tên bài 03. Tester có thể đếm khác.

**Id bỏ (có lý do, K14):**
- bài 02: `nostril` `974a995c-4601-42d2-9064-ff5cf6e7f3bd`; `ribs` `7d5302f8-c49a-4f98-8c36-a9c63a9a721f`.
- bài 03: `exercise` `8e81f91a-bb93-4a76-8bc3-ffba526d353a`.
- Không bỏ `id:` nào khác.

**Version tăng:** không. Chỉ đổi chữ cùng nghĩa (Na sai/đúng, `q2_jumps`, đáp án, lựa chọn giữ nguyên).

**Khối mới `id:` trống:** bài 02 `### food_pipe` (từ core, dùng lại ảnh `q2_food_pipe`).

**Ảnh mới:** không. Designer (chỉ gỡ/gắn lại, không vẽ mới): gỡ `vocab.nostril`, `vocab.ribs` (bài 02), `vocab.exercise` (bài 03); thêm `vocab.food_pipe` `same_as q2.q2_food_pipe` (bài 02). → designer
- Bài 03 ô Học đổi thứ tự, ảnh theo ô giữ nguyên.

**`[CẦN KIỂM]` mới (đã ghi trong từng bài, pm cộng vào `cho-duy.md` mục 9):**
- So sánh đời thường: đường trong trà (khí tan trong nước, bài 01 và 04); nến tắt khi hết khí (01); ống hút bendy có vòng (02); bọt biển phồng xẹp (02); xe máy chạy nhanh tốn xăng, xe giao hàng (03); ống hút nhỏ cho ống khí côn trùng (04).
- Chữ mới: "mang ở sau mắt" (01); "xương quanh ngực" và "một bộ phận dưới phổi kéo xuống" thay "cơ hoành" (02); sương mù thở ra buổi sáng lạnh (01); rùa biển thở bằng phổi, nòng nọc có mang (04).
- Bỏ ví dụ "tell a grown-up" bài 03 nên mục `[CẦN KIỂM, chuyên môn y khoa]` cũ hết hiệu lực; pm gạch ở `cho-duy.md` và `_topic.md` (đã gạch trong `_topic.md`).
- Giữ nguyên `[CẦN KIỂM]` thứ tự thở nhanh "nhảy dây vs chạy thi" ở Chơi bài 03.

**Thay đổi ảnh hưởng test app → ios-dev:**
- `QuizWaveOneTests` ~539 (`ho-hap/01` Na sai): giải thích đúng q6 cũ "Your breath out is warmer, wetter and has less oxygen." → mới "You keep some oxygen, so the air out has less." (nếu test so chữ).
- `KeyPointPicturesTests`: bài 03 nay ý 3 ứng với ô 4 (ô Học đổi thứ tự Faster, Rest, Count, Muscles), nên hàng bảng của `ho-hap/tho-khi-chay-nhay` là [1,2,4], không còn [1,2,3] (nếu bảng liệt kê bài này). Bài 01, 02, 04: [1,2,3].
- Không đổi: câu Na bài 01 (sai) và bài 03 (đúng), từ breathe/oxygen/chest/gills bài 01, `q2_jumps`, `ho-hap/04` q4/q5 (các test trỏ vào `giu-phoi-khoe` hay khoá ảnh giữ nguyên). Bài 02 bỏ `nostril`, `ribs`, bài 03 bỏ `exercise`: test nào đếm số từ vựng hay trỏ ba khoá đó thì sửa theo.

**Cho C và pm:** w2 bài 01 ôn *Khủng long* bài 5 ô "Lived on" ("Some kinds of animals lived on..."); nếu C đổi ô đó thì ghi lại để D sửa câu ôn. Mục "Còn mở" 2 của `_topic.md` đã sửa.

**Điều chưa chắc:**
- Ghép ý chính tính tay: bài 02 ô 4 cũng chung 3 từ với ý 3 (thấp hơn ô 3, nên vẫn ra [1,2,3]); dev chạy `validate --key-points` để chắc.
- Bài 03 "ô cuối trả lời câu hỏi trục": ô "Muscles" nay ở cuối, tester xem có chấp nhận.
- Độ dài câu EN (≤ 10 từ) đã đếm tay, cần máy kiểm cuối.
- Cần clip TTS mới cho gần hết chữ Học, ý chính 3 bài 01, ý chính 2 và 3 bài 02, 03, 04 và các giải thích đã đổi.

### content-editor C (Khủng long, 08/12, nháp AI)
Viết lại chữ 5 bài `khung-long/01…05` + `_topic.md`; chưa chạy `ids`, `validate`, `terms`, `tts`, `build` (không có shell). Số "trượt" và K14 là **đếm tay**, dev đo lại bằng máy.

| Bài | Bậc (nặng trượt) | Mức làm | Trượt trước → sau | K14 tay (từ) |
| --- | --- | --- | --- | --- |
| 01 trai-dat-rat-lau-ve-truoc | viết lại chữ (K3, K5, K8, K16 nặng 1–4) | viết lại chữ | 8/16 → 0/16 | 3 (dinosaur, million, timeline) |
| 02 khung-long-la-gi | dựng lại (5: K1, K3, K4, K5, K10) | viết lại chữ + đổi 1 lựa chọn (q5) | 8/16 → 0/16 | 3 (reptile, scales, pterosaur) |
| 03 hoa-thach-ke-chuyen | dựng lại (7 nặng) | viết lại chữ + bỏ 1 từ vựng | 12/16 → 0/16 | 3 (fossil, skeleton, footprint) |
| 04 khung-long-an-gi | viết lại chữ (K5, K10) | viết lại chữ (chỉ ví dụ, giải thích, gợi ý) | 6/16 → 0/16 | 2 (herbivore, carnivore) |
| 05 vi-sao-bien-mat | viết lại chữ (K4, K5, K10) | viết lại chữ (nhãn ô, ý chính, câu chính giữ) | 6/16 → 0/16 | 3 (extinct, asteroid, dust) |

Chưa đếm vào K14 tay: tên con vật và cây có ảnh (mammoth, cycad, Triceratops...), và các từ chỉ bộ phận (tusks, plates, armour, nest, hatch). Máy có thể đếm khác.

**Id bỏ (có lý do, K14):** bài 03 từ vựng `palaeontologist` `9f0a1bc2-ff14-41e3-bb6c-52e2827c36e1` (bài đã có 4 từ mới và từ này không còn trong Học). Không bỏ `id:` nào khác.

**Version tăng:** bài 02 q5 1 → 2 (đổi nhãn đáp án đúng `q5_crested` từ "long crest" sang "walked on land, legs under its body": "mào" chưa từng dạy, K10). Không tăng ở chỗ khác.

**Khối mới `id:` trống:** không.

**Ảnh mới:** không. → designer: gỡ ảnh mồ côi `vocab.palaeontologist` (bài 03). Bài 02 `q5_crested` giữ ảnh, đổi nhãn và alt ("A painting of an animal walking on land"); ô `explore_reptiles` đổi nhãn thành "On land" / "Trên cạn", giữ nguyên ảnh. Bài 01 bỏ tên ba kỷ nên ảnh gắn tên kỷ (nếu có) không còn dùng trong Học.

**`[CẦN KIỂM]` mới (đã ghi trong từng bài, pm cộng vào `cho-duy.md` mục 9):**
- Bài 02: "vảy như thằn lằn thì là bò sát"; voi ma mút có lông chứ không có vảy.
- Bài 03: "nhiều ngày hơn em đếm được" làm mốc cho hàng triệu năm; không có so sánh an toàn cho xương hoá thành đá (ghi `Không có so sánh an toàn (K4)`).
- Bài 04: khủng long cổ dài ăn lá trên cao; răng như dao có cạnh răng cưa (T. rex).
- Bài 05: bụi như mây dày che Mặt Trời.

**Thay đổi ảnh hưởng test app → ios-dev:**
- `khung-long/01` chữ Học đổi hết (SK047ShotsUITests chụp màn hình; nếu so chữ thì sửa).
- `khung-long/02` q5: nhãn lựa chọn `q5_crested` đổi chữ, version 2.
- `khung-long/03` ý chính 1 đổi và nay có hai câu; ghép ô vẫn kỳ vọng [1, 3, 4] (`KeyPointPicturesTests`), cần `validate --key-points` xác nhận.
- `khung-long/04`, `khung-long/05`: giữ nhãn ô, câu chính và ý chính nên ghép ô không đổi; Chơi `axis` 6 ô của bài 05 (`SK117DiscovererPlayUITests`) không đụng.
- Bài 03 bỏ từ vựng `palaeontologist`: test đếm từ vựng hay trỏ khoá này thì sửa.

**Ảnh hưởng chủ đề khác:**
- Cho D: ô "Lived on" của bài 05 (nhãn, câu chính "Some kinds of animals lived on...") KHÔNG đổi, chỉ đổi ví dụ ("crocodiles, turtles and frogs"); câu ôn w2 bài `ho-hap/01` vẫn đúng.
- Bài 02 nay nói "reptile" trong Học; chủ đề *Đá và đất* bài 09, 10, 15 tự dạy `palaeontologist`, không phụ thuộc bài 03 này.
- `_topic.md` đã cập nhật: bảng kế hoạch (ý chính bài 01, 02, 03; mô tả Học bài 01), hàng "ba kỷ" trong bảng Tên gọi (không còn trong chữ trẻ đọc), ghi chú `all_dinosaurs_same_time`, thêm một dòng SK-134.

**Điều chưa chắc:**
- Ghép ý chính tính tay: bài 03 ý 1 nay hai câu; bài 04 và 05 ý 2 có thể hoà điểm với ô khác (không đổi so với trước, nhưng chưa đo).
- K5 bài 05: ô cuối là phần kết "sống sót" khép câu hỏi trục; nếu tester đọc K5 chặt thì đề xuất đổi thứ tự ô (sẽ ảnh hưởng Chơi `axis`).
- K14 máy có thể đếm tên con vật; K4 ở bài 03 dùng ngoại lệ "không có so sánh an toàn".
- Vài ghi chú `>` cũ trong bài (về ba kỷ, "ví dụ bốn") để lại như lịch sử, có thể đã lỗi thời.
- Độ dài câu EN (≤ 10 từ) đã đếm tay (bài 01, 02 kỹ; 03 đến 05 soát nhanh), cần máy kiểm.
- Cần clip TTS mới cho gần hết chữ Học, ý chính đã đổi và các giải thích, gợi ý đã viết lại ở cả 5 bài.

### tester chấm lại rubric (08/12, trước TTS)
Kết luận: **PHẢI SỬA** (khung-long 05 và ho-hap 01 trượt K5, khung-long 05 thêm K10; K14 máy vượt trần ở 4 bài chưa có lý do; khung-long 03 và ho-hap 03 đạt). Chưa chạy `tts`/`build`; chưa sửa `content/`. Máy: `validate --key-points` 0 lỗi; **1 `key_point_picture`** (khung-long 04:30); `terms` K14 khung-long 01..05 = 4·3·3·5·6, ho-hap 01..04 = 1·3·7·2.

**Khủng long 03 `hoa-thach-ke-chuyen-khung-long` (chấm đủ K1–K16): đạt, góp ý nhẹ.**
- K13 (nhẹ), 03:457: q2 `explanation_correct` "Museums keep fossils safe and show them to everyone." chép gần ví dụ ô cuối ("museums show fossils and models"), không có vì/nên. 03:615: q5 "Mud covers this bone quickly and keeps it safe." chép gần ví dụ ô Hình thành, không có lý do (nên: "…so it can turn to rock").
- Đạt: K1, K3, **K4** (hard and heavy like a stone; "more days than you could ever count"; ô Hình thành có lối thoát ghi `>`), **K5** (trục 03:165; ô cuối "Where pictures come from" trả lời; ví dụ "but how did they get into rock?" 03:212), K6, **K8** (ý một "Very old bones and teeth are found in rock. We call them fossils.": che fossils còn ý), K9, **K10** (q1, q3, q5 ← ô Hình thành; q2 ← ô cuối; q6 ← ô Hình thành), K11, K12, K14 = 3, K15, K16.

**Khủng long 05 `vi-sao-khung-long-bien-mat` (chấm đủ K1–K16): trượt K5, K10 (nặng), K14 (nặng nếu pm không nhận).**
- **K5 (nặng), 05:157 và 05:236–250:** trục "Why did the dinosaurs die out?"; câu trả lời "vì sao" nằm ở ô 3 "Little food" (05:222); ô cuối "Lived on" (05:240 "Some kinds of animals lived on and still live today.", ví dụ "crocodiles, turtles and frogs", "but the dinosaurs did not live on", "we say the dinosaurs are extinct") nói về ai sống sót, không trả lời "vì sao". Đúng chỗ content-editor C nghi. Hướng ít tốn nhất (không đổi thứ tự ô, không động Chơi `axis`): đổi ví dụ hai thành câu nối lại nguyên nhân ("but the dinosaurs lost their food and died out"), hoặc đổi trục thành câu ô cuối trả lời được; đổi ý chính/nhãn thì nhớ `key-points`.
- **K10 (nặng), 05:475–489 (q3):** "Which reptiles still live today?" cần biết rùa là bò sát có vảy, ếch không có vảy. Ô Lived on (05:246) chỉ liệt kê "crocodiles, turtles and frogs", không nói bò sát hay vảy; dòng tự chấm ghi "rùa là bò sát có vảy: ôn bài hai" nhưng chữ đó không có trong ô. Gợi ý 05:485 "Each one needs scales…" và giải thích 05:487 "Frogs have no scales" tự đưa kiến thức mới. Hướng: đổi câu hỏi thành điều ô đã nói (con nào còn sống đến nay), hoặc thêm vào ví dụ ô "turtles, reptiles with scales"; nếu pm coi q3 là câu ôn bài 2 thì ghi miễn ở Quyết định đã ghi (tester không tự miễn tiêu chí nặng).
- **K14 (nặng nếu không được nhận), 05:250 (máy 6, trần 3):** dust, sunlight, space rock, extinct, asteroid, survive. Dòng tự chấm chỉ giải thích `sunlight`, `survive` (từ thường) và đếm tay 3; `space rock` (nhãn ô 05:176) và `asteroid` (thẻ từ) là hai tên cho một vật; `dust` vừa là nhãn ô vừa thẻ từ. Cần: ghi lý do từng từ ở dòng tự chấm hoặc bỏ nhãn/thẻ thừa (ví dụ nhãn "Space rock" thành "Big rock", bỏ thẻ `survive`), rồi pm nhận.
- K13 (nhẹ), 05:388: q1 `explanation_correct` "The rock was bigger than the tallest mountain." chép ví dụ hai ô Space rock, không nói vì sao đáp án đúng. 05:593 q5 "They found the dust from that time still in rocks." chép ví dụ ba ô Dust, không vì/nên.
- Đạt: K1, K2, K3, K4 (mây dày che Mặt Trời, cây trong tối), K6, K7, **K8** (ba ý: không "X is called Y", không thuật ngữ), K9, K11, K12, K15, K16.

**Hô hấp 01 `vi-sao-ta-phai-tho` (chấm đủ K1–K16): trượt K5 (nặng); góp ý K2, K4, K13.**
- **K5 (nặng), 01:124 và 01:200–213:** trục "Why do we need to breathe?"; câu trả lời ("cơ thể cần ô-xi") ở ô 3 Oxygen (01:185–194); ô cuối "Breathing out" (01:204 "Your body keeps some oxygen from each breath.", ví dụ hơi thở ấm ẩm, giọt nước, sương mù) trả lời "hơi thở ra khác gì hơi thở vào", một câu hỏi khác (đồng thời K2 nhẹ: ví dụ hai, ba lệch khỏi "giữ lại ô-xi"). Hướng: ô cuối kết bằng một câu nối về trục (ví dụ ví dụ ba "so every breath brings the oxygen your body needs"), hoặc đưa ô Oxygen xuống cuối (đụng Chơi, ý chính 3 ghép ô; cân nhắc), hoặc đổi trục thành câu ô cuối trả lời được.
- K4 (nhẹ), 01:204: "keeps some oxygen" là ý ẩn trong cơ thể, chưa có so sánh (dòng tự chấm chỉ kể nến, đường trong trà).
- K13 (nhẹ), 01:394: q2 `explanation_correct` "Gills take the little air that is mixed in water." chép ý ví dụ ba ("air mixes in water") không vì/nên và không dùng lại "sugar in tea". Cùng chỗ: 01:396 "gills on the sides of their head" lệch với ô "behind their eyes" (01:173).
- Đạt: K1 (ô đầu "You breathe in and out, even when you sleep."), K3 (oxygen: "a part of the air" trước, "we call that part oxygen" sau), K6, K7, **K8** (ý ba "Air has a part your body needs. We call it oxygen."; che oxygen còn ý), K9, **K10** (q4 ← Oxygen, q5, q6 ← Breathing out; q3 nêu đủ frog và hen), K11, K12, K14 = 1 (máy), K15, K16.

**Hô hấp 03 `tho-khi-chay-nhay` (chấm đủ K1–K16): đạt tiêu chí nặng về nội dung; còn K14 máy 7 + 1 cảnh báo lead cần xử lý.**
- **K5 đạt** (câu content-editor D nghi): ô cuối Muscles (03:192–205) "Your legs work hard, so they need more oxygen." là lời đáp cho trục 03:118; thứ tự Faster, Rest, Count, Muscles hợp lý, ví dụ "so, why do you breathe faster?" 03:153 là câu hỏi dẫn. Góp ý nhẹ: ô chỉ nói chân cần ô-xi, câu "nên em thở nhanh hơn" chỉ có ở ý chính 3; thêm vào một ví dụ cho bé tự nối.
- **K14 (nặng nếu không được nhận), 03:149 (máy 7, trần 3):** faster, rest, blood, skipping, muscles, heart, running race. Phần "thật" là muscle, blood, heart (đúng như tự chấm); `faster`, `rest`, `running race`, `skipping` là nhãn ô và tên trò chơi quen, nhưng không có lý do ở dòng tự chấm cho `faster`, `rest`, `running race`. Cần ghi lý do hoặc đổi nhãn. **K1/K3, 03:143:** `rubric_lead_sentence` "You breathe faster when you run and jump." (`faster` bị máy coi là thuật ngữ); thêm `> K1:` dưới ô đầu theo SK-135 (báo giả).
- K9 (nhẹ), 03:31: ý ba gộp hai điều (chân cần ô-xi; máu mang tới). Chấp nhận nếu pm cho.
- Đạt: K1, K3, **K4** (xe máy tốn xăng, xe giao hàng), K6, **K8** (ý ba che blood còn "Working legs need more oxygen, so you breathe faster."), **K10** (q4 ← ô Count; q5 ← Rest; q6 ← Muscles), **K13** (q1–q6 có so/nên/vì; q6 dùng lại xe giao hàng), K11, K12, K15, K16.

**Soát nhanh 11 bài còn lại (khung-long 01, 02, 04; ho-hap 02, 04; Scientist xem SK-133):**
- **K8:** ba ý chính của 01, 02, 04, ho-hap 02, 04 đạt. Một ngờ nhẹ: khung-long 04:30 ý ba "Teeth and footprints are clues to how they lived." có dạng "X are <từ vựng>" (che "clues" còn một nửa) và máy báo **`key_point_picture`** (no_shared_words, nhiều nhất 1 từ chung với ô Học; ảnh Tổng kết rơi vào ô 3 "Meat-eaters"). Tiêu chí nghiệm thu đòi 0 `key_point_picture`: sửa ý chính hoặc câu chính ô cho có ≥ 2 từ chung (ví dụ ô cuối nói teeth, footprints, how they lived).
- **K13 (DOK 2–3, `explanation_correct`):** không có từ nối, chỉ nêu sự kiện: khung-long 01:425 (q3 "Frogs, dragonflies and cycads were here before the mammoths."), 02:686 (q6 "Flying reptiles flew, but dinosaurs lived on land." chỉ đối chiếu), 04:588 (q5 "Horns, armour and long necks are clues of plant-eaters."), 04:655 (q6 "T. rex ate meat, but many dinosaurs ate plants."), ho-hap 04:523 (q4 "By a pond, a frog keeps its skin wet." không nối với thở bằng da). Nhẹ cả năm; ho-hap 04:523 đáng sửa nhất (nên: "A frog breathes through wet skin, so it stays near water.").
- **K14 máy vượt trần, chưa có lý do ở dòng tự chấm:** khung-long 01 = 4 (dinosaurs, fern, timeline, mammoth; 01:207), 04 = 5 (clue, plant-eaters, herd, herbivore, carnivore; 04:671; "plant-eaters" và "herbivore" là hai tên một ý), 05 = 6 (trên), ho-hap 03 = 7 (trên). Dòng tự chấm đếm tay 2–3 mỗi bài nhưng không giải thích số chênh. Cần pm nhận từng bài (từ thường/tên con vật) hoặc sửa. Cảnh báo `rubric_lead_sentence` khung-long 01:154 ("In dinosaur times, Earth looked very different.", dinosaurs đã là từ học ở bài này) cần `> K1:` hoặc bỏ.

**Cần sửa trước TTS:** (1) khung-long 05 K5 + K10 q3 + K14; (2) ho-hap 01 K5; (3) khung-long 04 `key_point_picture` ý 3; (4) K14 khung-long 01, 04, ho-hap 03 (lý do hoặc sửa) và `> K1:` cho hai cảnh báo lead; (5) nhẹ: các K13 ở trên. Sau khi sửa, tester chấm lại khung-long 05, ho-hap 01 và chạy lại `validate --key-points`.

### dev pha A (08/12; chưa TTS, chưa build; swap đầu lượt 13,4 / 14 GB, free 0,6 GB)
(dev 08/12, `content-cli` có SK-135 K8; số "trước" là mục `dev số trước` ở trên.)

**`ids`:** `ho-hap/02` 1 id mới từ `food_pipe` (`a1e58b1d-d29f-49cd-8396-ea4a7ae33b9d`, dòng 577); `khung-long` 0 id mới. **`git diff` dòng `-id:`:** đúng 4 id content-editor báo bỏ: palaeontologist (9f0a1bc2, khung-long 03), nostril (974a995c) và ribs (7d5302f8) (ho-hap 02), exercise (8e81f91a, ho-hap 03). Không dòng `-id:` nào khác.

**`validate`:** toàn kho 273 file: 0 lỗi, 1365 cảnh báo. Hai chủ đề (`--min-app-version 0.4.0 --key-points`): **0 lỗi**; khung-long 24 cảnh báo (trước 26), ho-hap 16 (trước 20). Không lỗi "chờ designer" (validate không kiểm khoá ảnh). Còn `image_reuse_target_missing` ở `khung-long/02-khung-long-la-gi.md:502`: brief của `q2.q2_sky` dùng lại `q2_cloud` của bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`, bài đó không còn hình ấy (có từ HEAD; content-editor C chỉnh brief hoặc designer).

**Cảnh báo theo mã, trước → sau:**
| mã | khung-long trước → sau | ho-hap trước → sau |
| --- | --- | --- |
| `rubric_axis_question` | 5 → 0 | 4 → 0 |
| `rubric_key_point_name` (K8) | 0 → 0 | 0 → 0 |
| `rubric_lead_sentence` | 2 → 1 | 1 → 1 |
| `rubric_term_ceiling` | 4 → 3 | 2 → 1 |
| `rubric_number_density`, `rubric_sentence_length`, `read_paragraph_chars` | 0 → 0 | 0 → 0 |
| `age_words_en` (trần 10) | 0 → 5 | 0 → 1 |
| `hint_too_long` | 3 → 3 | 0 → 1 |
| `key_point_picture` | 1 → 1 | 1 → 0 |
| `alt_words_en` | 0 → 0 | 5 → 5 |
Số "miễn" bằng `>`: không dòng `rubric: miễn` ở hai chủ đề (0 chỗ miễn dùng; `> K16:` ở khung-long 01:235 không cần vì không có cảnh báo số).

**`rubric_*` còn lại:**
- `khung-long/01…md:154` `rubric_lead_sentence` (`explore_long_ago`): "In dinosaur times, Earth looked very different." (có "dinosaurs", thuật ngữ mới). Sửa câu hoặc `> K1:`.
- `khung-long/01…md:207` `rubric_term_ceiling`: 4 (dinosaurs, fern, timeline, mammoth).
- `khung-long/04…md:671` `rubric_term_ceiling`: 5 (clue, plant-eaters, herd, herbivore, carnivore); ghi chú của C nói `clue, herd, nest, hatch` là từ thường, máy vẫn đếm `clue`, `herd`; cần bỏ in đậm/`###` hoặc chấp nhận.
- `khung-long/05…md:250` `rubric_term_ceiling`: 6 (dust, sunlight, space rock, extinct, asteroid, survive).
- `ho-hap/03…md:143` `rubric_lead_sentence` (`explore_faster`): "You breathe faster when you run and jump." (có "faster").
- `ho-hap/03…md:149` `rubric_term_ceiling`: 7 (faster, rest, blood, skipping, muscles, heart, running race).

**`age_words_en` (11 từ, trần 10) và `hint_too_long` còn lại:** khung-long 01:118, 02:556, 02:654, 04:109, 05:655 (mỗi chỗ 11 từ) · hint 03:407, 04:55, 04:537 (11 từ, hai câu) · ho-hap 03:317 (11 từ) · hint 04:465 "Think of a fish in a tank. How does it breathe?" (11 từ). Đều lệch một từ.

**`--key-points`: 1 `key_point_picture`:** `khung-long/04…md:30` ý 3 ("Teeth and footprints are clues to how they lived.") chung đúng 1 từ ("teeth") với mọi ô, app lấy ô 3 "Meat-eaters" (có từ HEAD, content-editor C đã ghi giữ nguyên); sửa bằng cách thêm một từ chung vào câu chính ô 3 hoặc đổi ý 3. Ho-hap: 0 (HEAD có 1).
Bảng ghép (điểm; `*` = sát ngưỡng: điểm 2 hoặc hơn ô nhì chỉ 1 hoặc hoà):
| Bài | ý 1 | ý 2 | ý 3 |
| --- | --- | --- | --- |
| khung-long 01 | ô 1 (5) | ô 2 (5)* | ô 3 (7) |
| khung-long 02 | ô 1 (4) | ô 2 (6) | ô 3 (4) |
| khung-long 03 | ô 1 (5) | ô 3 (7) | ô 4 (5) |
| khung-long 04 | ô 1 (5) | ô 2 (3), hoà ô 3 (3)* | ô 3 (1)* `key_point_picture` |
| khung-long 05 | ô 1 (5) | ô 2 (3)* | ô 3 (4) |
| ho-hap 01 | ô 1 (3)* | ô 2 (5) | ô 3 (5) |
| ho-hap 02 | ô 1 (5) | ô 2 (6) | ô 3 (4)* |
| ho-hap 03 | ô 1 (4) | ô 2 (4) | ô 4 (4) |
| ho-hap 04 (`moi-loai-tho`) | ô 1 (6) | ô 2 (6) | ô 3 (5) |
(`ho-hap/04-giu-phoi-khoe` đã archived, bảng vẫn liệt kê, bỏ qua.)

**K14 máy (`terms`) trước → sau:** khung-long (trần 3): 01: 4 → 4 (!) · 02: 3 → 3 · 03: 4 → **3** (fossil, footprint, museum) · 04: 5 → 5 (!) · 05: 6 → 6 (!). ho-hap: 01: 1 → 1 · 02: 4 → **3** (lungs, windpipe, food pipe) · 03: 7 → 7 (!) (faster, rest, blood, skipping, muscles, heart, running race; `exercise` bỏ nhưng `muscles` thêm) · 04: 2 → 2. **Vượt trần còn 4 bài**: khung-long 01 (4), 04 (5), 05 (6), ho-hap 03 (7).

**Nhóm Discoverer (97 bài, so HEAD):** chỉ **một** bài ngoài lô đổi: `thoi-tiet-va-thien-tai/02-giong-sam-va-set` 4 → 3 (lightning, thunderstorm, spark; `hail` nay "đã gặp ở bài trước"). Nguyên nhân không phải từ bị bỏ mà từ mới thêm: `khung-long/05…md:390` `explanation_wrong` có "Storms and hail come from clouds, not from space." nên `hail` bị tính là đã gặp ở bài 05 trước chủ đề thời tiết; giảm trần, không vượt. Không bài nào ngoài lô tăng K14. Từ bỏ lần này (palaeontologist, nostril, ribs, exercise) không đổi số bài nào khác. Số bài vượt trần cả nhóm 32 → 29 (ba bài giảm: khung-long 03, ho-hap 02, thoi-tiet 02).

**Ước lượng clip mới (so chuỗi Spoken bản mới với HEAD, cận trên; `ho-hap/04-giu-phoi-khoe` archived loại):** khung-long EN ≈ 127 / VI ≈ 127 (tổng 590 / 588) · ho-hap EN ≈ 91 / VI ≈ 90 (tổng 444 / 444). Hai chủ đề ≈ 218 EN / 217 VI. Đếm theo cache `content/.audio/index.json`: khung-long 127 EN / 126 VI, ho-hap 95 EN / 94 VI chưa có (≈ 222 EN / 220 VI).

### designer 08/12 (ảnh: gỡ khoá mồ côi, thêm `food_pipe`)
**File đã sửa:** `content/images/discoverer/ho-hap/duong-di-cua-khong-khi.json`, `content/images/discoverer/ho-hap/tho-khi-chay-nhay.json`; xoá `content/images/own/ho-hap/ribs.jpg` (hình vẽ xương sườn, chỉ mục `vocab.ribs` dùng). `khung-long/*.json` không đổi. Không ảnh mới, không vẽ mới.

**Gỡ (3):** `ho-hap/02` `vocab.nostril` (`same_as explore_nose`), `vocab.ribs` (hình vẽ own, đã xoá file) · `ho-hap/03` `vocab.exercise` (`same_as explore_faster`). Đã grep mọi file chọn ảnh và md: không chỗ nào còn trỏ tới ba khoá này. **Thêm (1):** `ho-hap/02` `vocab.food_pipe` = `same_as q2.q2_food_pipe`.

**GIỮ `khung-long/03` `vocab.palaeontologist` (không gỡ như đề nghị của content-editor C):** còn **bốn** chỗ ở Discoverer *Đá và đất* trỏ tới: `nhieu-cach-tao-thanh-hoa-thach` (`explore_palaeo`, `q2_palaeontology`, `vocab.palaeontology`), `mary-anning-nguoi-san-hoa-thach` (`vocab.palaeontologist`), `nha-dia-chat-lam-gi` (`q2.q2_palaeontology`), và md các bài 09, 10, 15 của chủ đề đó viết "Dùng lại hình `palaeontologist` ở bài `khung-long/hoa-thach-ke-chuyen-khung-long`". Gỡ thì bốn bài kia mất ảnh (và `build` Đá và đất lỗi). Đây là ảnh bàn tay đào hoá thạch ở Utah (BLM, PD). Hệ quả: ở `khung-long/03` khoá này không còn hình nào trong bài nên `build` có thể báo một cảnh báo "khoá không còn hình trong bài" (cảnh báo, không chặn). → pm: nếu muốn hết cảnh báo thì mở một việc nhỏ dời mục gốc sang `da-va-dat/nhieu-cach-tao-thanh-hoa-thach` và sửa bốn brief ở Đá và đất (md của content-editor); tôi làm phần file chọn ảnh khi đó.

**Đối chiếu khoá md ↔ file chọn ảnh** (cùng script như SK-133): `ho-hap/02` 37 · 37, `ho-hap/03` 37 · 37, thiếu 0, thừa 0, trỏ chết 0. Các bài còn lại của hai chủ đề **chỉ lệch ở khoá `tray.*` của khay cũ (có từ HEAD, không do lô này, ngoài phạm vi)**: `khung-long/02` thiếu `tray.tray_small` (ảnh nhóm Chơi) và thừa `tray_stegosaurus`, `tray_armoured`; `khung-long/03` thừa `tray_rock_tooth`; `khung-long/04` thừa `tray_horns`, `tray_herd_tracks`; `ho-hap/01` thừa `tray_buffalo`; `ho-hap/04-moi-loai-tho-mot-kieu` thừa `tray_whale`, `tray_turtle`; `ho-hap/giu-phoi-khoe` (lưu kho) thừa tám `tray_*`. Khoá khay cũ giữ vì brief ở chỗ khác còn dùng lại (README mục "legacy tray"); số liệu đúng như HEAD. Riêng `khung-long/02` `tray.tray_small` thiếu có từ HEAD: ghi để pm biết, chưa thấy lỗi trong `images check`.

**`images check` trước (HEAD) → sau (bản chép ở scratchpad, không đụng cache chung):** khung-long: lệch khung 0 → 0 · image_small 12 → 12 · image_reused 9 → 9 (places_in_lesson 3 → 3, option_and_card 0 → 0, twice_in_run 6 → 6). ho-hap: lệch khung 0 → 0 · image_small 7 → 7 · image_reused 3 → 3 (1 → 1, 0 → 0, 2 → 2). Danh sách dòng cảnh báo giống hệt trước (so từng dòng, bỏ số dòng md). Các `image_small`, `twice_in_run` này là nợ cũ (ảnh nhỏ 269×269 của cá, mammoth 449×465; w1/q3 dùng chung ảnh), không thuộc lô SK-134; ho-hap/01 `q2_gills`, `q2_fins`, `q2_scales` dùng một ảnh ba lần trong q2 (twice_in_run 2): content-editor D cân nhắc nếu K11 đòi.

**Cần dev:** không có ảnh mới nên không cần `images fetch` thêm cho hai chủ đề này.

**Đề xuất cho content-editor:** `ho-hap/02` ô vocab `food_pipe` dùng lại hình `q2_food_pipe` (ống thức ăn vẽ giấy cắt); alt của từ có thể giữ nguyên alt của `q2_food_pipe`.

### content-editor D vòng 2 (08/12, nháp AI)
Chưa chạy `validate`, `terms`, `tts` (không có shell); đếm từ bằng tay. Dev đo lại.

**Bài 01 `vi-sao-ta-phai-tho` (K5, K2, K4, K13): cách (a), đổi câu hỏi trục; thứ tự ô KHÔNG đổi.**
- Trục `01:124`: "Why do we need to breathe?" · "Vì sao mình cần phải thở?" → "What does each breath do for your body?" · "Mỗi hơi thở làm gì cho cơ thể em?" (ô cuối "Your body keeps some oxygen from each breath." nay trả lời đúng).
- Ô 1 ví dụ ba `01:157`: "so, why do we need to breathe?" → "so, what does each breath do?"; VI "vậy mỗi hơi thở làm gì cho cơ thể?".
- Ô 4 ví dụ một `01:209`: "your breath out is warm and wet" → "your breath out is warm, wet and has less oxygen" (10 từ); VI "hơi thở ra ấm, ẩm và có ít ô-xi hơn". Sửa K2 (ví dụ nâng đỡ câu chính) và K4 (so sánh vào/ra). Ví dụ hai, ba giữ (q5, hình trâu).
- q2 `01:394`: "Gills take the little air that is mixed in water." → "Water holds a little air, so gills can take it." (VI "Nước có chút không khí hoà vào, nên mang lấy được."). K13.
- q2 `01:396`: "Fish breathe through gills on the sides of their head." → "Fish breathe through gills behind their eyes." (VI "Cá thở bằng mang, ở sau mắt."), khớp ô "behind their eyes".
- Giữ nguyên: câu Na q6 (sai), từ breathe, oxygen, chest, gills, Chơi, đáp án, lựa chọn. Không đổi `version`.
- → ios-dev: không đổi thứ tự ô, bảng `KeyPointPicturesTests` bài 01 vẫn [1,2,3]. Test nào so chữ trục, ví dụ ba ô 1, ví dụ một ô 4, hoặc `explanation_*` q2 thì sửa theo chữ mới. Ghép ý chính: ô 4 giờ có thêm "oxygen, less" nhưng ý 3 vẫn ghép ô 3 (5 từ chung) cao hơn ô 4 (2 từ); dev chạy `--key-points` để chắc.

**Bài 03 `tho-khi-chay-nhay`:**
- K14: dòng tự chấm (đầu mục Tự chấm vòng 2) ghi máy đếm 7, pm nhận faster, rest, skipping, running race là từ thường, còn 3 (muscles, heart, blood). Không đổi chữ.
- `rubric_lead_sentence` `03:143` "You breathe faster when you run and jump.": giữ câu, thêm dòng `> K1:` trong khối ô Faster (đầu khối ghi chú sau ví dụ ba, trước "Các trò chơi quen…").
- K5 bài 03 giữ (tester xác nhận đạt).
- `age_words_en` `03:317` (q1 `explanation_wrong`): "You move the most when you skip, so you breathe fastest." (11 từ) → "You move most when you skip, so you breathe fastest." (10 từ). VI giữ.

**Bài 04 `moi-loai-tho-mot-kieu`:**
- K13 `04:523` q4 `explanation_correct`: "By a pond, a frog keeps its skin wet." → "Frogs breathe through wet skin, so they stay near water."; VI "Bên bờ ao, ếch giữ được làn da luôn ẩm." → "Ếch thở qua da ẩm, nên ếch ở gần nước." (nối với ô "breathe through their wet skin").
- `hint_too_long` `04:465` q3: "Think of a fish in a tank. How does it breathe?" → "Think of a fish. How does it breathe?"; VI "Em nghĩ tới con cá. Cá thở bằng gì?".

**`age_words_en` ở chủ đề: 1 chỗ (03:317), đã rút còn 10 từ.** **Dòng `>` bắt đầu bằng `K<số>:`:** rà 4 bài + `_topic.md`; chỉ còn `> K1:` mới thêm ở bài 03 (đúng lệnh miễn). Các dòng khác bắt đầu "K1–K16 (SK-134…" hoặc "Tự chấm vòng 2"; không dòng nào tắt K16/K8 nhầm. Đã thêm dòng "Tự chấm vòng 2" ở bài 01, 03, 04. Bài 02: không đổi.

**Designer 08/12:** không có đề xuất mới cho md ngoài `food_pipe` (đã xong từ vòng 1, bài 02 `### food_pipe` dùng `q2_food_pipe`; alt giữ).

**`version` đổi:** không (chỉ đổi chữ cùng nghĩa). **`[CẦN KIỂM]` mới:** không. **Clip TTS mới cần:** trục không đọc; ô 1 ví dụ ba, ô 4 ví dụ một (bài 01); q2 hai giải thích (01); q1 giải thích sai (03); q3 hint và q4 giải thích đúng (04).
**Chưa chắc:** (1) trục mới khiến mục tiêu "say why my body needs air" lệch nhẹ khỏi trục (mục tiêu vẫn đúng ở ô Oxygen); tester xem K5 và K2 lại. (2) Dòng tự chấm của `_topic.md` chưa ghi vòng 2 (không có tên trục trong đó). (3) Ví dụ một ô 4 giờ gom "ít ô-xi hơn" nên q6 (K10) vẫn dựa được vào ô này.

### content-editor C vòng 2 (08/12, nháp AI)
Chưa chạy `validate`, `terms`, `tts` (không có shell); đếm từ bằng tay, dev đo lại. Dòng tự chấm mỗi bài đã thêm "Tự chấm vòng 2".

**Bài 05 `vi-sao-khung-long-bien-mat` (K5, K10, K14, K13): K5 theo cách (a); thứ tự ô KHÔNG đổi, Chơi `axis` không đụng.**
- Trục `05:157`: "Why did the dinosaurs die out?" · "Vì sao khủng long tuyệt chủng?" → "Why did dinosaurs die out, but some animals lived on?" · "Vì sao khủng long tuyệt chủng, mà vài loài vật vẫn sống?" (ô cuối "Lived on" nay hoàn tất câu trả lời). Câu hỏi q2 (quiz) giữ chữ cũ.
- K10 ô Sống sót `05:246–251`: ví dụ một "crocodiles, turtles and frogs" → "crocodiles and turtles are reptiles with scales" · "cá sấu và rùa là bò sát có vảy"; ví dụ hai "but the dinosaurs did not live on" → "frogs lived on too, but they have no scales" · "ếch cũng sống sót, nhưng ếch không có vảy"; ví dụ ba "we say the dinosaurs are extinct" → "the dinosaurs did not live on, so they are extinct" · "khủng long không sống sót, nên ta nói chúng đã tuyệt chủng". Nhãn và câu chính ô giữ. Cá sấu, rùa vẫn có nên câu ôn w2 của `ho-hap/01` đứng được (→ content-editor D: không cần sửa). q3 giữ nguyên (đáp án, lựa chọn, `version` 2).
- K14: dòng tự chấm ghi 3 (extinct, asteroid, survive); `dust`, `sunlight`, `space rock` không tính (pm 08/12, dev thêm vào danh sách từ thường). Không đổi thẻ từ.
- K13: q1 `explanation_correct` "The rock was bigger than the tallest mountain." → "It was so big that it changed all of Earth." · "Nó to đến mức làm cả Trái Đất đổi thay."; q5 "They found the dust from that time still in rocks." → "The dust is still in rocks, so scientists know." · "Lớp bụi ấy vẫn còn trong đá, nên nhà khoa học biết."
- `age_words_en` `05:655` q6: "Dust travelled all around Earth, so the whole Earth got dark." → "Dust travelled around Earth, so the whole Earth got dark." (10 từ); VI giữ.

**Bài 04 `khung-long-an-gi-song-ra-sao`:**
- `key_point_picture` ý 3 `04:30`: "Teeth and footprints are clues to how they lived." · "Răng và dấu chân là manh mối cho biết chúng sống ra sao." → "Teeth show what they ate. Footprints show they walked in herds." · "Răng cho biết chúng ăn gì. Dấu chân cho biết chúng đi thành đàn." Câu hai chung footprints, show, walked, herds với câu chính ô 4 "Cách tự vệ" (nhãn "safe"), nên ý 3 nay ghép **ô 4** (trước ô 3). Câu một không có "dinosaurs" để không kéo về ô 2, 3. Đã sửa bảng kế hoạch trong `_topic.md` cho khớp. **→ ios-dev: dòng kỳ vọng ý 3 của bài này trong `KeyPointPicturesTests` đổi từ ô 3 sang ô 4 (nếu có); → dev: chạy lại `validate --key-points` (nhất là điểm ô 4 so ô 3 sát ngưỡng).** Thứ tự ô không đổi; thẻ Tổng kết ý 3 sẽ lấy hình ô Cách tự vệ.
- K14: dòng tự chấm ghi 3 (herbivore, carnivore, herd); `clue`, `plant-eater(s)` không tính.
- K13: q5 `04:588` "Horns, armour and long necks are clues of plant-eaters." → "Plant-eaters had these parts, so we can tell them apart." · "Khủng long ăn thực vật có những bộ phận ấy, nên ta nhận ra chúng."; q6 `04:655` "T. rex ate meat, but many dinosaurs ate plants." → "Many dinosaurs ate plants, so not all ate meat." · "Nhiều loài khủng long ăn thực vật, nên không phải loài nào cũng ăn thịt."
- `age_words_en` `04:109` w2: bỏ "too" ("Footprints and eggs turn to rock, so they are fossils."; VI giữ). Thêm: hint `04:55` "Fossils are very old. Which one is that old?" · "Hoá thạch rất cũ. Cái nào cũ như vậy?"; hint `04:537` "Look at the picture. How many lines of footprints?" (hết `hint_too_long` hai chỗ này).

**Bài 01 `trai-dat-rat-lau-ve-truoc`:**
- K14: dòng tự chấm ghi 2 (dinosaur, timeline); lý do `fern`, `mammoth` không tính (tên sinh vật có ảnh, ví dụ và thẻ Chơi, không core, Quiz chỉ dùng làm lựa chọn "trước hay sau"). Lưu ý: `fern` có thẻ từ `extra`; `mammoth` không có thẻ từ.
- `rubric_lead_sentence` `01:154`: giữ câu, thêm `> K1:` (kèm lý do) ngay dưới ô Long ago.
- `01:235` `> K16:` → `> Soát K16:` (hết vô tình tắt kiểm K16); cũng sửa tham chiếu trong dòng tự chấm.
- K13 q3 `01:425`: "Frogs, dragonflies and cycads were here before the mammoths." → "These lived with dinosaurs, so they came before mammoths." · "Những thứ này sống cùng khủng long, nên có trước voi ma mút."
- `age_words_en` `01:118` w1: "Plates move very slowly, so the land on them moves, too." → "Plates move slowly, so the land on them moves, too." (VI giữ).

**Bài 03 `hoa-thach-ke-chuyen-khung-long`:** K13 q2 `03:457` "Museums keep fossils safe and show them to everyone." → "Museums keep fossils safe, so everyone can see them." · "Bảo tàng giữ hoá thạch an toàn, nên ai cũng xem được."; q5 `03:615` "Mud covers this bone quickly and keeps it safe." → "Mud soon covers it, so it may turn to rock." · "Bùn sớm phủ kín nó, nên nó có thể hoá thành đá."

**Bài 02 `khung-long-la-gi`:** K13 q6 `02:686` "Flying reptiles flew, but dinosaurs lived on land." → "Dinosaurs lived on land, so flying reptiles were not dinosaurs." · "Khủng long sống trên cạn, nên thằn lằn bay không phải khủng long." `age_words_en` `02:556`, `02:654` (q5 lựa chọn sai): "Long hair is not scales…" / "Thick fur is not scales…" → "Hair is not scales, so it is not a reptile." / "Fur is not scales, so it is not a reptile." (VI: "Lông không phải vảy, nên con này không phải bò sát." cả hai). `image_reuse_target_missing` `02:502` (`q2_sky`): brief nay là `[ảnh]` riêng (đám mây trắng lớn trên trời xanh), bỏ "dùng lại" `q2_cloud`; **→ designer:** mục `q2.q2_sky` trong `content/images/discoverer/khung-long/khung-long-la-gi.json` đang `same_as q2.q2_cloud` + `lesson be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`; đổi thành mục riêng (ảnh Commons "Cumulus congestus clouds (27075262952)" đã có ở file bài kia, bài đó nay không còn dùng). Hình, chữ không đổi.

**Tổng 5 `age_words_en`:** 01:118, 02:556, 02:654, 04:109, 05:655, đều ≤ 10 từ. **Dòng `>` bắt đầu bằng `K<số>:`:** còn đúng một dòng mới `> K1:` (01, ô Long ago); `> K16:` cũ đã đổi; các dòng khác bắt đầu "K1–K16 (SK-134…" hoặc "Tự chấm vòng 2".

**`version` đổi:** không (chỉ đổi chữ cùng nghĩa; q3 bài 05 và q5 bài 02 giữ version 2). **`[CẦN KIỂM]` mới:** không. **Id bỏ:** không.
**Clip TTS mới cần (cận trên):** bài 05 trục (không đọc), ô Sống sót ba ví dụ, q1 và q5 giải thích đúng, q6 giải thích đúng; bài 04 ý chính 3, q5 và q6 giải thích đúng, w1 gợi ý, q4 gợi ý, w2 giải thích đúng; bài 01 w1 giải thích đúng, q3 giải thích đúng; bài 03 q2, q5 giải thích đúng; bài 02 q6 giải thích đúng, hai feedback q5 (VI và EN).
**Chưa chắc:** (1) ý 3 bài 04 ghép ô 4 chỉ đếm tay, dev đo `--key-points`; (2) hai ví dụ ô Sống sót nay nhiều chữ "scales" hơn, K15 nhẹ (ô vẫn 3 ví dụ); (3) q5 bài 04 giải thích đúng "these parts" tham chiếu hình/hint, bé có thể thấy mơ hồ, tester xem K13; (4) `fern` có thẻ từ `extra` nên lý do K14 dựa vào quyết định pm, không phải vào việc không có thẻ.

### designer vòng 2 (08/12)
- **`khung-long/02` `q2.q2_sky`:** thôi `same_as` sang `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (hết nợ `image_reuse_target_missing`). Chép mục riêng, ảnh đã có trong repo: "Cumulus congestus clouds (27075262952)", HO JJ from Taipei, CC0 1.0, Wikimedia Commons (không lấy ảnh mới, không AI). Crop 5:2 ngang `{left 0, top 0, width 1, height 0.6}` giữ đỉnh tháp mây, vì thẻ 3 lựa chọn là khung 5:2 (crop 1:1 cũ sẽ báo lệch khung). Không chim, máy bay, chữ.
- **File đổi:** `content/images/discoverer/khung-long/khung-long-la-gi.json` (mục `q2.q2_sky`; thêm: gỡ mục mồ côi `tray.tray_armoured`, md đã bỏ món này; file `content/images/composed/khung-long/khung-long-la-gi.tray.tray_armoured.jpg` giữ nguyên, không ai trỏ, dev/pm xoá nếu muốn).
- **Kiểm (scratchpad):** `images fetch` 0 lỗi, q2_sky OK 1024×410 CC0; `images check`: lệch khung 0 (trước 1), image_small 5 và image_reused 2 giữ nguyên, cả hai đều là voi ma mút (w1_mammoths, tray_mammoth, q3_mammoth, vocab.mammoth: 4 chỗ, hiện hai lần trong lượt; vocab.scales 563×341), không do đổi này. Khoá md ↔ json: thiếu 1 (`tray.tray_small`), thừa 0 thật (`tray.tray_stegosaurus` còn được `q3_stegosaurus`, `tray_giant` trỏ tới).
- **Còn nợ (không làm vòng này, ngoài lệnh):** `tray.tray_small` (ảnh giỏ "Khủng long nhỏ", brief tranh phục dựng Hypsilophodon, md ghi "chưa có"): cần designer ghép/chọn tranh mới (lượt sau, cần lệnh); ảnh voi ma mút nhỏ và dùng 4 chỗ cần pm/content-editor quyết bớt một chỗ.
- **Dev trước build:** `images fetch content/images/discoverer/khung-long/khung-long-la-gi.json` (tải q2_sky crop mới vào `content/.images`).

### tester kiểm vòng 2 rubric (08/12)
Kết luận: **ĐẠT RUBRIC** (không còn lỗi nặng; góp ý nhẹ dưới). Chỉ đọc + `validate --key-points` + `terms`; không chạy `tts`/`build`, không sửa `content/`. Máy: `validate` *Khủng long* 0 lỗi 14 cảnh báo, *Hô hấp* 0 lỗi 12 cảnh báo, **0 `key_point_picture`**. `terms` (sau khi dev thêm `data/non-concept-words-en.txt`, tôi chạy lại lúc xong): khung-long 01..05 = 4·3·3·3·3, ho-hap 01..04 = 1·3·3·2.
- **khung-long/05 hết nặng:** K5 (trục 05:157 "Why did dinosaurs die out, but some animals lived on?", ô cuối "Lived on" trả lời cả hai vế, ví dụ ba "the dinosaurs did not live on, so they are extinct"); K10 q3 (ô Lived on nay nói "crocodiles and turtles are reptiles with scales", "frogs … have no scales"); K13 q1, q5 có "so"; K14 = 3 (extinct, asteroid, survive), `dust`, `sunlight`, `space rock` đã có lý do ở dòng tự chấm (05:44) và nằm trong danh sách dev.
- **ho-hap/01 hết nặng:** K5 (trục "What does each breath do for your body?", ô cuối "Your body keeps some oxygen from each breath." trả lời đúng), K4 (ví dụ 01:211 "warm, wet and has less oxygen" là so sánh vào/ra), K13 q2 (01:397 "…so gills can take it."), 01:399 khớp ô "behind their eyes".
- **khung-long/04 ý 3:** "Teeth show what they ate. Footprints show they walked in herds." che "herds" còn ý; 0 `key_point_picture` (ý 3 → ô 4). Sci 08 ý 2 đã đổi, đạt.
- **K14 bài vượt trần có lý do đúng Quyết định pm:** khung-long 01 máy còn 4 (dinosaurs, timeline, `fern`, `mammoth`): lý do ở 01:36 (tên sinh vật có ảnh, Quiz chỉ dùng làm lựa chọn "trước/sau", không hỏi như khái niệm). Tôi xác nhận bằng đọc: q1, q3, q5 chỉ dùng chúng làm lựa chọn. Đạt. (Dòng 36 nói `mammoth` không có thẻ từ, máy ghi nó ở 01:209 là ví dụ; không ảnh hưởng.)
- **K5 cả 9 bài** (kể cả 17 bài cùng SK-133): mỗi bài có trục EN+VI dạng câu hỏi, ví dụ ba ô một là câu hỏi dẫn ("so what makes a dinosaur?", "so how do we know what they ate?", "so, where does the air go next?", "so, how does an ant breathe?"…), ô cuối trả lời. Đạt. **K10 nhanh** khung-long 01, 02, 04 và ho-hap 02, 04: mọi câu dựa ô Học hoặc `recall_from`. Đạt.
- **`> K<số>:`:** đúng 2 lệnh miễn có lý do: `khung-long/01:157 > K1:` (dinosaurs đã là tên bé biết), `ho-hap/03:156 > K1:` ("faster" từ thường, pm 08/12). Không còn dòng nào vô tình tắt K16/K8. `id`: xem mục SK-133 (12 bỏ + 2 mới, trong đó `food_pipe` ở ho-hap 02:577). `version` tăng đúng khung-long 02 q5, không chỗ nào khác ở hai chủ đề này.

Còn lại (nhẹ, không chặn):
1. **K2/K5 (nhẹ), ho-hap/01:15 Mục tiêu** "I can say why my body needs air." lệch trục mới "What does each breath do for your body?" (ô Oxygen trả lời "vì sao", ô cuối trả lời "làm gì"). Hướng: đổi Mục tiêu "I can say what my body gets from each breath." hoặc giữ nếu pm coi hai câu là một.
2. **K2/K9 (nhẹ), khung-long/05:** trục hai vế (có "some animals lived on") nhưng ý chính 1–3 và Mục tiêu ("say why the dinosaurs died out") chỉ có vế "vì sao"; ý "vài loài sống sót" chỉ ở ô cuối và q3. Hướng: thêm vào Mục tiêu hoặc chấp nhận.
3. **K10 (nhẹ), khung-long/05 q3:** `explanation_wrong` "The other two died out." kể cả "flying reptile"; ô Lived on chỉ nói khủng long và (ngầm) loài còn sống, chưa nói thằn lằn bay đã mất. Đáp án vẫn suy ra được (rùa). Hướng: "Frogs have no scales." giữ, bỏ vế sau hoặc nói "The other two are not here today."
4. **K13 (nhẹ), khung-long/04:588 q5** "Plant-eaters had these parts…": "these parts" tham chiếu hint (teeth, horns, armour), tự đứng một mình hơi mơ hồ; hướng: "Horns and armour belong to plant-eaters, so we can tell them apart."
5. **hint_too_long (nhẹ), khung-long/03:408** "Fossil bones feel hard and heavy. What else feels like that?" (11 từ, 2 câu, trần 10 một câu); hướng: "What else feels hard and heavy like fossil bones?" hoặc rút còn 10 từ.
6. **alt_words_en (nhẹ, cũ):** ho-hap 02:199 (16 từ), 03:593 và 04:239, 04:432, 04:665 (11 từ), trần 10.

### dev pha B1 (08/12; validate, terms, TTS; không build; swap lúc bắt đầu 13,65 / 14 GB, free 0,67 GB; TTS tuần tự)

**Danh sách từ thường (pm quyết, SK-134):** `tools/content-cli/data/non-concept-words-en.txt` thêm `dust`, `sunlight`, `clue`, `fast`, `faster`, `rest`, `skip`, `skipping`. Danh sách chỉ nhận **từng từ** (khoá gốc), mà `plant`, `rock`, `space`, `race`, `running` là từ mang khái niệm ở chủ đề khác, nên **không** thêm từ lẻ: thêm hỗ trợ **dòng nhiều từ = miễn đúng nhãn đó** (dòng có dấu cách; `words.ts` `nonConceptPhrases`, `analyze.ts` một điều kiện) với ba dòng `plant eater`, `space rock`, `running race`. Không thêm `fern`, `mammoth`. `test/terms.test.ts` 13 pass. Chạy `terms` cả nhóm Discoverer + Scientist trước/sau: bài ngoài lô đổi K14 chỉ một: `discoverer/nuoc-doi-dang/07-bang-o-hai-cuc-va-tren-nui-cao` 4 → 3 (bỏ "melting faster"; trần 3, giảm). Scientist: không bài nào đổi. Không từ nào thành mất khái niệm (kiểm tay: bản đầu thêm "plant" lẻ làm nhãn "leafy plant" ở `cay-song-the-nao/08` mất chữ plant, nên đã bỏ).
**`ids`:** ba chủ đề 0 id mới. `git diff -U0` `^[-+]id:` ba chủ đề: 12 dòng `-` (id đã báo bỏ) + 2 dòng `+` (`a1e58b1d…`, `bd938b91…`), không id cũ nào đổi giá trị.
**`validate` toàn kho:** 0 lỗi, 1310 cảnh báo, rubric miễn 11 chỗ (rubric_lead_sentence 10, rubric_number_density 1). Từng chủ đề `--min-app-version 0.4.0 --key-points`: exit 0, **`key_point_picture` = 0** cả ba.
**Cảnh báo theo mã, HEAD → pha A → sau vòng 2 (ba chủ đề cộng, mã còn khác 0):** `rubric_axis_question` 17 → 0 → 0 · `rubric_lead_sentence` 23 → 3 → 0 (nay miễn 2: Scientist `02:174`, Discoverer khung-long `01:157`; ho-hap `03:156` dòng `>` không còn cần, máy không báo) · `rubric_term_ceiling` 9 → 4 → 1 · `rubric_number_density` 2 → 0 → 0 · `rubric_sentence_length` 23 → 0 → 0 · `rubric_key_point_name` 0 → 0 → 0 · `age_words_en` 0 → 44 → 3 · `hint_too_long` 3 → 6 → 1 · `read_paragraph_chars` 6 → 0 → 0 · `key_point_picture` 2 → 1 → 0.
**Còn lại (file:dòng):** `rubric_term_ceiling` khung-long/01:209 (4 > 3: dinosaurs, fern, timeline, mammoth); `age_words_en` he-mat-troi-va-trong-luc 01:627, 06:471, 07:495 (câu `explanation_wrong` 16 từ, tối đa 15); `hint_too_long` khung-long/03:408 (q1 hint 11 từ, 2 câu); ngoài ra `image_brief_keywords` he-mat-troi-va-trong-luc/02:232 (brief hình `arrange.arrange_apple` thiếu "Từ khoá tìm ảnh (EN)"). Không còn `rubric_*` nào khác, không `read_paragraph_chars`.
**K14 máy cuối (trần):** Scientist #1: 4, 4, 3, 4, 2, 2, 2, 4 (trần 4). khung-long: 4 (vượt, trần 3), 3, 3, 3, 3. ho-hap: 1, 3, 3, 2 (cộng bài lưu kho `04-giu-phoi-khoe` không đổi). `cac-vi-sao-va-vu-tru/02-sao-co-nhieu-mau` `read_p2`: **nay được miễn** (validate chủ đề đó: 0 lỗi, rubric miễn 6 chỗ; dòng `>` ở 159 đã đúng khối).
**Dòng `^> K[0-9]+:`:** các dòng `> K10:` (scientist/he-mat-troi 01, 02, 03, 04, nhiều dòng) là ghi chú giải thích K10/K13, **không** là lệnh miễn (máy chỉ đọc K1 và K9 như miễn). Dòng miễn có hiệu lực: scientist/he-mat-troi 02:174 (K1), discoverer/khung-long 01:157 (K1), scientist/cac-vi-sao-va-vu-tru 02:159 (K1); dòng thừa vô hại: discoverer/ho-hap 03:156 (K1; "faster" nay là từ thường nên máy không báo).
**Bảng ghép ý chính (ý 1, 2, 3 → ô Học; * sát ngưỡng). Đổi so với HEAD: `khung-long/04` ý 3 (ô 3 → ô 4 "Staying safe") và `ho-hap/03` ý 3 (ô 3 → ô 4 "Muscles"); các bài khác giữ.**
| Bài | ý 1 | ý 2 | ý 3 |
| --- | --- | --- | --- |
| khung-long 01 | Long ago (5) | Dinosaurs (5; Long ago 4) | People (7) |
| khung-long 02 | Many kinds (4) | On land (6) | Not dinosaurs (4) |
| khung-long 03 | Bones and teeth (5) | How fossils form (7) | Where pictures come from (5) |
| khung-long 04 | Eggs and nests (5) | Plant-eaters (3; **hoà** với Meat-eaters 3)* | Staying safe (4) |
| khung-long 05 | Space rock (5) | Dust (3; Little food... Dust 3 vs 2)* | Little food (4) |
| ho-hap 01 | In and out (3; Animals 2)* | Animals (5) | Oxygen (5) |
| ho-hap 02 | Nose (5) | Windpipe (6) | Lungs (4; Food and air 3)* |
| ho-hap 03 | Faster (4) | Rest (4) | Muscles (4) |
| ho-hap 04 | Gills (6) | Wet skin (6) | Tiny holes (5) |
Ghi chú: `khung-long/04` ý 2 hoà điểm giữa ô 2 và ô 3 (3 và 3), máy chọn ô đứng trước; nếu content-editor muốn chắc thì thêm từ chung với ô Plant-eaters hoặc bớt với Meat-eaters (ios-dev `KeyPointPicturesTests` đọc theo gói nên khớp quy tắc "đầu tiên"). Bài lưu kho `ho-hap/04-giu-phoi-khoe` không đổi (ý 1 ô 2 "Smoke" chỉ 2 từ).
**TTS (cache giữ clip cũ, `--no-review`, VI tự kiểm ASR, chưa build; archived `04-giu-phoi-khoe` đi kèm trong lần chạy, đã có cache):**
- khung-long: EN **133 clip mới** (590 khác nhau, dùng lại 457), 3 phút 8 s; VI **132 clip mới** (587 khác nhau, dùng lại 455), 44 phút 48 s (tự kiểm 41 phút). Tự kiểm: lần đầu đánh dấu 56, đổi seed 19, còn đánh dấu 42 trong cả chủ đề; **trong 132 clip mới 19 còn cờ (toàn `asr`)**. Báo cáo: `content/.audio/report-khung-long-01_02_03_04_05-vi.json` (EN `…-01_02_03_04_05.json`).
- ho-hap: EN **91 clip mới** (534 khác nhau, dùng lại 443), 2 phút; VI **92 clip mới** (536 khác nhau, dùng lại 444), 26 phút 48 s (tự kiểm 24 phút 30 s). Tự kiểm: lần đầu 42, đổi seed 12, còn đánh dấu 29 trong cả chủ đề; **trong 92 clip mới 8 còn cờ (toàn `asr`)**. Báo cáo: `content/.audio/report-ho-hap-01_02_03_04_04-vi.json` (EN `…-01_02_03_04_04.json`; hai số 04 vì có bài lưu kho).
- Đáng nghe nhất (máy nghe khác chữ; nhiều cái là máy nhận sai "vảy" thành "vẫy", "khủng long" thành "khủng lông", chỉ nghe thử cho chắc): "Voi ma mút ở cuối trục thời gian, sau khủng long." (nghe "vòi ma múc"); "Ếch có mặt cùng thời khủng long. Voi ma mút đến sau." (nghe "mà mút"); "Khủng long sống trên cạn, nên thằn lằn bay không phải khủng long." (nghe "thằng lằn"); "Con người đến muộn hơn rất nhiều, sau khủng long rất lâu." (nghe "sao"); "Thợ lặn không thể ngừng thở, nên mang theo không khí." và "thợ lặn mang bình khí để thở" (nghe "thở lặng"); "Leo cầu thang làm chân làm việc nhiều…" (nghe "lêu"); "Không khí làm đầy hai phần mềm trong lồng ngực em." (nghe "lòng"; câu này cũng đáng đọc lại nghĩa, content-editor xem "hai phần mềm"); "hơi thở ra ấm, ẩm và có ít ô-xi hơn" (nghe "oxy", ổn); "Gà mái có lông vũ… Thằn lằn có vảy." (nghe "vẫy").
- **File git theo dõi bị TTS đổi:** `tools/content-cli/tts-vi/variants.json` (+2395 dòng, cả ba chủ đề). `content/.build`, `content/.audio` ngoài git.
Chưa chạy `build`, `check-pack`, `images fetch`.

### content-editor vòng 3 (08/12, nháp AI)
Chỉ đổi chữ cùng nghĩa; không đổi `id`, `version`, ý chính, nhãn ô, câu chính ô (trừ VI mục 1). Mỗi câu đổi cần sinh lại clip.
1. `ho-hap/02` ô Lungs (`sentence.vi`, tìm "phần mềm" cả chủ đề chỉ có chỗ này): "Không khí làm đầy hai phần mềm trong lồng ngực em." → "Không khí làm đầy hai túi mềm trong lồng ngực em." EN giữ "Air fills two soft parts inside your chest."
2. `ho-hap/01` Mục tiêu: "I can say why my body needs air." / "Em nói được vì sao cơ thể em cần không khí." → "I can say what each breath does for me." / "Em nói được mỗi hơi thở làm gì cho cơ thể em."
3. `khung-long/05` Mục tiêu: "I can say why the dinosaurs died out." / "Em kể được vì sao khủng long tuyệt chủng." → "I can tell why dinosaurs died out and others lived." / "Em kể được vì sao khủng long tuyệt chủng, còn vài loài vẫn sống."
   q3 `explanation_wrong`: "Frogs have no scales. The other two died out." / "Ếch không có vảy. Hai con còn lại đã tuyệt chủng." → "Frogs have no scales. Some kinds did not live on." / "Ếch không có vảy. Có những loài đã không sống sót." (chỉ dựa ô Lived on và câu "dinosaurs did not live on").
4. `khung-long/04` q5 `explanation_correct`: "Plant-eaters had these parts, so we can tell them apart." / "Khủng long ăn thực vật có những bộ phận ấy, nên ta nhận ra chúng." → "Horns and armour tell us who ate plants." / "Sừng và giáp cho em biết con nào ăn thực vật."
5. `khung-long/03` q1 `hint`: "Fossil bones feel hard and heavy. What else feels like that?" / "Xương hoá thạch sờ vào thấy cứng và nặng. Còn thứ gì cũng như vậy?" → "What else is hard and heavy like fossil bones?" / "Còn thứ gì cứng và nặng như xương hoá thạch?" (vẫn không nói "rock").
Ghi chú: ghi chú `>` trong `ho-hap/02` ô Lungs (dòng "SK-134: câu chính tả ý ('không khí làm đầy hai phần mềm…')") còn chữ cũ, chỉ là ghi chú, không vào TTS. Cần dev chạy lại TTS cho 7 câu EN/VI trên (clip cũ vẫn trong cache).

### dev pha B2 (08/12; sau vòng 3 content-editor và vòng 2 designer: TTS, images, build, check-pack; swap đầu lượt 14,8 / 16 GB, free 1,56 GB (cuối lượt 14,2 / 15 GB, free 1,15 GB); chạy tuần tự; số chung hai ticket, một lượt build)
- **Kiểm:** `ids` 0 id mới. `validate` toàn kho 0 lỗi. Từng chủ đề `--min-app-version 0.4.0 --key-points`: exit 0, **`key_point_picture` 0** cả hai, bảng ghép **không đổi** so với B1 (khung-long 01..05 và ho-hap 01..04 đúng bảng B1, kể cả khung-long 04 ý 2 hoà 3-3 chọn ô 2 và ho-hap 02 ý 3 ô Lungs 4).
- **Cảnh báo cuối:** `age_words_en` **0**, `hint_too_long` **0** (khung-long/03 q1 hint đã ngắn), `image_brief_keywords` 0, `rubric_*`: chỉ còn **`rubric_term_ceiling` khung-long/01:209** (4 > 3, đã được pm nhận) và `rubric_lead_sentence` 1 miễn (khung-long 01:157). Còn lại khung-long: `md_needs_check` 6, `topic_play_repeat` 2, `topic_format_unused` 1, `topic_quiz_same_sequence` 1; ho-hap: `alt_words_en` 5, `md_needs_check` 5, `topic_format_unused` 1, `topic_last_not_capstone` 1.
- **TTS vòng 3:** khung-long EN **4 clip mới**, VI **4 clip mới** (cờ ASR trong clip mới: 1, "Ếch không có vảy. Có những loài đã không sống sót." máy nghe "vẫy", cùng lỗi vảy/vẫy cũ); ho-hap EN **1 clip mới** ("I can say what each breath does for me."; câu Lungs EN giữ nên dùng lại), VI **2 clip mới** (cờ ASR: 1, "Không khí làm đầy hai túi mềm trong lồng ngực em." máy nghe "lòng ngực", lành). **Cả lượt (B1 + B2): khung-long EN 137, VI 136 clip mới; ho-hap EN 92, VI 94 clip mới.** Cờ còn trong cả chủ đề VI: khung-long 42, ho-hap 29 (số cũ ngang nhau: câu mới thay câu cờ cũ).
- **Ảnh:** `images fetch` khung-long và ho-hap cùng Scientist (xem ticket SK-133): `q2_sky` tải mới, 0 lỗi. `images check`: khung-long **lệch khung 0**, image_small 12, image_reused 9 (voi ma mút ảnh nhỏ, dùng 4 chỗ, nợ đã ghi ở designer vòng 2); ho-hap **lệch khung 0**, image_small 7, image_reused 3.
- **Build, check-pack, `content_version`, asset, ảnh, đường dẫn bundle:** xem mục `dev pha B2` của SK-133 (một lượt build chung ba chủ đề, mọi exit 0: build phẳng, build tách, dry-run, `check-pack.sh` phẳng với `CHECK_PACK_IMAGE_COUNT=5658`, `check-pack.sh pack-split/remote`, `check-bundle.sh pack-split`). `content_version` phẳng `be8983b93a53` → **`090476bfe185`**, tách `33818473a2de` → **`2cddbfc529c1`**. `version` chủ đề: khung-long `77e58bd070a8` → **`393f11cbc343`**; ho-hap `a31e52774c41` → **`cdd44958fb0a`**.
- Test `terms` và file git đã đổi: xem SK-133 (`test/terms.test.ts` 13 → 14 pass). Không commit, không upload R2.

### ios-dev 08/12
Xem mục `ios-dev 08/12 (chung SK-132, SK-133, SK-134)` cuối SK-133: `KeyPointPicturesTests` thêm `khung-long/khung-long-an-gi-song-ra-sao` [1, 2, 4] và `ho-hap/tho-khi-chay-nhay` [1, 2, 4] (bảng 177 dòng, 0 lệch so với gói `090476bfe185`); `RecapTests` `ho-hap/01` đổi giải thích q6 và mục tiêu theo chữ mới; test mới `SK117DiscovererPlayUITests.testDinosaursLesson2BasketsToReward`, `testBreathingLesson2RowToReward` (Tổng kết so với gói); `khung-long/05`, `ho-hap/01` chơi trọn bằng test có sẵn; build-for-testing exit 0, app nhúng bundle `2cddbfc529c1`; lệnh tester một lượt ở đó.

### tester 08/12 (nghiệm thu): KHÔNG ĐẠT theo tiêu chí "SK047Flow/SK047Shots xanh", chưa commit
Kiểm không cần simulator như SK-133 (xem mục tester của SK-133): validate 0 lỗi, `--key-points` 0, `terms` Discoverer (Khủng long 4/3/3/3/3 với `khung-long/01` = 4 do `fern`, `mammoth` pm nhận; Hô hấp 1/3/3/2), vòng 3 (ho-hap 01 Mục tiêu, 02 "hai túi mềm"; khung-long 03 hint q1, 04 q5, 05 Mục tiêu + q3) cùng nghĩa, không lộ đáp án ("hard and heavy" có ở ô Học ví dụ 3, hint không nói "rock"), ảnh `q2_sky` CC0 có credit, `ribs` bỏ khỏi chọn ảnh.
Simulator (một lượt, iPhone 16): pass `QuizWaveOneTests` (`mythCardsOfTheTicketLessons`, `KeyPointPicturesTests.designerTableOnThePack`), `SK117` 4/4 (`khung-long/05` axis, `khung-long/02` 3 giỏ, `ho-hap/02` row, `testEveryBatch4LessonOpensItsPlay`), `SK047Flow.testDiscovererGoldenFlowWithHintAndRecap` (`ho-hap/01`), `testLearnWaitsForTheVoice`, `BundledContentTests`, `SK047ShotsUITests.testBreathing04` skip như trước.
**Đỏ 4 test (→ ios-dev):** `SK047FlowUITests.testClosingAtRecapKeepsTheLesson` (`ho-hap/03`, SK047FlowUITests.swift:614 "the board is not done"), `testOneLessonOfEveryOtherDiscovererTopic` (`khung-long/01`, cùng dòng), `SK047ShotsUITests.testBreathing03` (`ho-hap/03`, SK047ShotsUITests.swift:222 + PlayDrag.swift:84), `testDinosaurs01` (`khung-long/01`: không có nút `lesson.choice.w1_triceratops`, không có mũi tên sau câu hỏi, "không thấy trang Học", rồi "board is not done").
Nguyên nhân: không phải chữ bài mới. `ho-hap/03` (`arrange_board` `axis`) và `khung-long/01` (`row`) đã là bảng kéo từ SK-117 lô 4 (commit 944e440, `git show HEAD:` có `layout: axis` / `row`), mà các test trên vẫn dùng `PlayDrag.arrangeAll` của Explorer (chạm thẻ theo thứ tự, không kéo lên bảng) nên không bao giờ tới `lesson.play.done`; `SK047ShotsUITests` còn dùng trang Học và `lesson.explorer.next` của Explorer cho bài Discoverer. Cả bốn đã lệch từ SK-117, ticket này không gây ra; chưa chạy lại ở HEAD để chứng minh (luật một lượt), bằng chứng là cấu trúc. Bước kéo thẻ vào giỏ không liên quan (bài giỏ `khung-long/02` và `ho-hap/01` đều pass).
Đề xuất: ios-dev đổi bốn test sang helper chơi bảng kéo của `SK117DiscovererPlayUITests` (hoặc bỏ bài này khỏi bốn test); pm quyết định nghiệm thu SK-134 khi đó, hoặc nới tiêu chí dòng 43 chỉ còn các test đã xanh. Commit SK-134 giữ lại cùng SK-133 vì `QuizWaveOneTests.swift` có cả dòng hai ticket.

### ios-dev vòng 2 (08/12): sửa 4 test SK047 đỏ, không do nội dung lô này
**Nguyên nhân (đọc `apps/ios/build/sk133-134.log`, so `git show HEAD:` và gói phẳng `090476bfe185` / tách `2cddbfc529c1`):**
- Cấu trúc hai bài không đổi ở lô này: `khung-long/01` khoá, đáp án, format, bảng Chơi (`row`, `tray_longneck` → `arrange_s1`, `tray_mammoth` → `s2`, `tray_kite` → `s3`) y như HEAD; `w1_triceratops` vẫn là đáp án đúng w1 trong gói. `ho-hap/03` Khởi động, Chơi (`axis`, 4 ô, `arrange_s1` cố định), Quiz giữ khoá và đáp án (q2 vẫn `fill_blank_bank`, thẻ `q2_jumps` còn); chỉ đổi thứ tự nhóm Học (`explore_muscles` xuống cuối) và bỏ từ `exercise` (gói còn `muscle`, `blood`, `heart`, `breath`), bốn test này không đọc hai thứ đó.
- `SK047FlowUITests.testClosingAtRecapKeepsTheLesson` (`ho-hap/03`) và `testOneLessonOfEveryOtherDiscovererTopic` (`khung-long/01`): log cho thấy Khởi động và Học qua hết (5 trang), Chơi mở, rồi `PlayDrag.arrangeAll` (Explorer, một ô một lần) chỉ chạm thẻ vòng này qua vòng khác, không chạm ô, không bấm kiểm, nên không bao giờ có `lesson.play.done` (dòng 614 là chỗ gọi `arrangeAll`). Hai bài là bảng Discoverer từ SK-117 lô 4 (commit 944e440). Lệch từ đó, không phải SK-134.
- `SK047ShotsUITests.testBreathing03`: cùng lỗi `arrangeAll` (dòng 222).
- `SK047ShotsUITests.testDinosaurs01`: lỗi `w1_triceratops`, "không có mũi tên", "không thấy trang Học" là **dây chuyền**, không do khoá đổi. `launch` của file này không reset hồ sơ khi `profile` là `YES`; `testOneLessonOfEveryOtherDiscovererTopic` chạy trước đã đỏ giữa Chơi `khung-long/01` và để lại lượt dở, nên `-SKOpenLesson` mở lại đúng chỗ dừng (B7.6): log chờ `lesson.prompt` 25 s không có, còn `lesson.play.message` có ngay sau 1,1 s (t = 102 s). Sau đó `arrangeAll` đỏ như ba test kia.
- Ghi chú cho tester: Học của Discoverer dùng chung `lesson.learn.page` / `lesson.explorer.next` với Explorer (`A2Lesson.learn` của SK117 cũng vậy; golden `ho-hap/01` pass), nên phần Học của test cũ không sai.

**Sửa (chỉ `apps/ios/ScienceKidsUITests/`):**
- `SK047FlowUITests.swift`: thêm `Pack.ageGroup(of:)` (nhóm tuổi theo `syllabus.json`) và `PackPlay.playBoard(_:of:in:test:)`: Explorer giữ `PlayDrag.arrangeAll`; Discoverer, Scientist dùng `PackPlay.arrangeBoard` (thẻ → ô mọi ô trống, một lần kiểm, rồi mũi tên; helper của SK117/SK102); bài không có trong syllabus thì nhìn màn (`lesson.arrange.check`). `playWarmupLearnPlay` gọi `playBoard`. Ý kiểm của hai test giữ nguyên (đóng ở Tổng kết rồi mở lại là lượt mới; mỗi chủ đề Discoverer khác một bài có gợi ý q1 và Tổng kết). `testSK062RunThrough` (`xuong-toi-loi-trai-dat`, `stack`) cũng được sửa theo.
- `SK047ShotsUITests.swift`: `playTray` gọi `PackPlay.playBoard` (Explorer `ca-va-luong-cu`, `con-trung-…` vẫn một ô một lần); `launch` luôn `-SKResetProfile YES` để lượt dở của test khác không mở lại. Ảnh chụp giữ tên cũ (`kl01-learn*`, `kl01-q4`, `kl01-recap1`, `hh03-q2`), thêm ảnh bảng đã xếp `board-filled-<slug>`.
- Không đụng `PlayDragParts.swift`, `OneBasketSortStep.swift`, `SortStep.swift`, `BasketFlightTests.swift`, `content/`, `tools/`.

**Build:** swap free 1,52 GB lúc bắt đầu. `xcodebuild build-for-testing … -destination 'platform=iOS Simulator,id=3E0435D8-…' -derivedDataPath build/DerivedData` → **exit 0**, `** TEST BUILD SUCCEEDED **`, không cảnh báo mới (log `apps/ios/build/sk134-r2-build.log`); app nhúng bundle `2cddbfc529c1`. Không boot simulator, chưa chạy test (iPhone 16 vẫn Shutdown).

**Cho tester (một lượt, iPhone 16, sau khi dev build lại gói và tester `build-for-testing` lại):**
```
-only-testing:ScienceKidsUITests/SK047FlowUITests/testClosingAtRecapKeepsTheLesson
-only-testing:ScienceKidsUITests/SK047FlowUITests/testOneLessonOfEveryOtherDiscovererTopic
-only-testing:ScienceKidsUITests/SK047ShotsUITests/testBreathing03
-only-testing:ScienceKidsUITests/SK047ShotsUITests/testDinosaurs01
```
Chạy chung lượt với các test khác vẫn được (SK047Shots nay tự reset). Xem thêm ảnh `board-filled-tho-khi-chay-nhay`, `board-filled-trai-dat-rat-lau-ve-truoc` trong xcresult.

### tester vòng 2 (08/12)
Cùng lượt chạy với SK-133 (iPhone 16, bundle `005edad8ddf5`). `SK047FlowUITests/testClosingAtRecapKeepsTheLesson` pass (73,8 s), `testOneLessonOfEveryOtherDiscovererTopic` pass (319,5 s), `SK047ShotsUITests/testBreathing03` pass, `testDinosaurs01` pass. `KeyPointPicturesTests`, `ContentPackTests`, `BundledContentTests` pass (xem SK-133). Review diff hai file UI vòng 1: ý kiểm giữ nguyên. Kết luận: đạt, đóng ticket.
