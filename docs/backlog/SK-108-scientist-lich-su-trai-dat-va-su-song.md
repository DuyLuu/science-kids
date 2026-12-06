# SK-108 · Scientist #5 *Lịch sử Trái Đất và sự sống* (Earth's history and life, 7 bài)

Trạng thái: done `4b97543` (05/12, lượt 9; gói `cc7854f05ce4`, `SK108ScientistTopic7UITests` 3/3; nợ: `KeyPointPicturesTests` thiếu 7 dòng của chủ đề → ios-dev lượt 10) · Ngày: 2026-12-05 · Phụ trách: content-editor → designer → dev → ios-dev → tester · Tester: tester
Nguồn: `syllabus.md` mục 5 (Scientist #5, thứ tự học 7, Mức 5); `content/scientist/lich-su-trai-dat-va-su-song/_topic.md` (khung SK-100); `content/syllabus.json`; `content/TEMPLATE.md` Scientist; khuôn [SK-107](SK-107-scientist-da-dang-su-song.md), [SK-106](SK-106-scientist-vong-doi-va-sinh-san.md); chính sách hình; G1–G5.

## Mục tiêu
Bé 9–11 học trọn chủ đề Scientist thứ bảy theo thứ tự học (7 bài): Trái Đất ra đời, sự sống đầu tiên, lớp đá và hoá thạch, tuyệt chủng lớn, băng hà, con người xuất hiện, sinh vật thay đổi qua thời gian; đủ hình và clip EN + VI.

## Phạm vi
- content-editor: `_topic.md` đủ mục như SK-106/SK-107; 7 bài theo TEMPLATE Scientist; bài 7 capstone bậc 4, cầu sang *Di truyền và thích nghi*; Khởi động ôn Discoverer *Khủng long*, *Đá và đất*, Scientist *Trái Đất chuyển động*, *Đa dạng sự sống* (`recall_from`).
- designer, dev, ios-dev (`SK108ScientistTopic7UITests`), tester: như SK-107.
- **Luật riêng:** bài 6 theo bằng chứng (hộp sọ, công cụ đá), giọng trung tính, không gắn cờ nhạy cảm (pm 02/12); không đụng niềm tin tôn giáo, không tranh luận. Không cảnh bạo lực, xác động vật. Dòng thời gian không có số chính xác ngoài các mốc lớn có nguồn ([CẦN KIỂM]).
- Nhãn thẻ Chơi: EN ≤ 18, VI ≤ 17 ký tự, từ EN ≤ 10 (tới khi SK-116 xong).

## Ngoài phạm vi
Di truyền, chọn lọc tự nhiên chi tiết (SK-109); publish; nghe VI, chuyên môn.

## Tiêu chí nghiệm thu
- [ ] 7/7 bài, tên EN/VI khớp `_topic.md` và `syllabus.json`; có `lesson_id`.
- [ ] `validate --min-app-version 0.4.0 --topic-summary --key-points` 0 lỗi; `experiment_topic_count` không cảnh báo; route 0; bài 7 capstone bậc 4.
- [ ] Mọi câu, lựa chọn, đoạn, bước có hình; CC0/PD/CC BY, không AI, không chữ/nhãn hiệu/dấu ngày giờ/thước số; `image_small` 0, `image_reused` 0; một câu một kiểu hình.
- [ ] Clip EN + VI đủ; `check-pack` exit 0, ảnh lỗi 0.
- [ ] Thí nghiệm 1–3/7, an toàn như SK-107.
- [ ] iPhone 16: chủ đề mở, 7 bài đúng thứ tự; ≥ 2 bài chơi trọn (một thí nghiệm, một capstone); mọi bài decode.

## Phụ thuộc
Soạn và hình không chặn; pipeline sau lượt build SK-107 + SK-117 lô 1–2.

## Quyết định đã ghi
- (pm 05/12) Dùng lại quyết định SK-102–SK-107. Hai content-editor: A `_topic.md` + bài 1–4, B bài 5–7.
- (content-editor B 05/12) Viết bài 5–7 (`ai_draft: true`, mọi `id:` trống), tên EN/VI khớp `_topic.md` và `syllabus.json`. Chơi và bậc:
  - Bài 5 `row` bậc 2, không mốc, sáu thẻ (`causal_chain`): Trái Đất lạnh đi → tuyết không tan → băng phủ lan rộng → nước biển hạ → lộ cầu đất → con vật đi sang. Lý do: ý mới của bài là chuỗi "băng lấy nước từ biển", nối thí nghiệm và q2, q3.
  - Bài 6 `stack` bậc 2, không mốc, không nhãn tầng, năm thẻ (`layer`): hố đào nền hang, trên xuống: nồi đất nung → kim xương → mũi nhọn đá → rìu tay → cuội ghè. Lý do: dùng bằng chứng lớp đất (luật lớp chồng bài 3) cho công cụ, đúng giọng "theo bằng chứng". Không chọn `axis` hộp sọ nhỏ → to, vì dễ thành "thang tiến hoá" một đường thẳng.
  - Bài 7 `axis` bậc 4 capstone, sáu thẻ không mốc (`timeline`): sự sống đầu tiên → động vật biển cổ → khủng long → ngựa tí hon cổ → công cụ đá cổ → băng hà gần nhất; mỗi thẻ lấy từ một bài (2, 4, 7, 6, 5). Hai cặp khó: ngựa sau khủng long; công cụ đá trước băng hà gần nhất.
  - Dãy bài 5–7: row · stack · axis; bậc 2 · 2 · 4. Bài 5 khác bài 4 của A hay không: chờ A (Thảo luận).
- (content-editor B 05/12) Dãy format Quiz: bài 5 tf·sc·fbb·mc·sc·tf; bài 6 sc·fbb·os·mc·sc·tf; bài 7 tf·os·fbb·mc·sc·tf. Không bài nào trùng bài liền trước (bài 5 so với bài 4 của A: chờ A). `multi_choice`: bài 5 hai đáp án đúng, bài 6 ba, bài 7 một, mỗi loại một câu.
- (content-editor B 05/12) Ba misconception, thêm cuối mục Misconceptions của `_topic.md` (sau dòng `>` ứng viên của A, chưa đụng phần A): `ice_age_whole_earth_frozen` (bài 5 q6), `only_one_kind_of_human` (bài 6 q6), `species_never_change` (bài 7 q6). Ba ứng viên của A ("người cùng thời khủng long", "sự sống có từ khi Trái Đất ra đời", "tuyệt chủng một lần") để A dùng ở bài 1–4; bài 6 w1 ôn "người cùng thời khủng long" từ Discoverer, không gắn key.
- (content-editor B 05/12) Thí nghiệm: chỉ bài 5 có, "Melting land ice" (`glass_jar` nhãn "plastic", `cup`, `water`, `ice`, `sticky_tape`; năm món, ghi lý do giữ cả năm). Làm chiều ngược băng hà (băng trên đất tan thì mép nước dâng), giải thích nối về chiều băng hà. `minutes: 25` (chờ đá tan). Bài 6, 7 không thí nghiệm. A được thêm tối đa hai ở bài 1–4 (cả chủ đề 1–3 trên 7).
- (content-editor B 05/12) Bài 6 theo luật riêng: bằng chứng hộp sọ, răng, dấu chân, công cụ; `sensitive: false`; không tôn giáo, không "tổ tiên khỉ", không cảnh săn, không người phục dựng có mặt (chỉ hộp sọ, công cụ, dấu chân, hang). "Early humans" · "người cổ" hiểu rộng (gồm họ hàng gần trước chi *Homo*: công cụ Lomekwi, dấu chân Laetoli), ghi [CẦN KIỂM].
- (content-editor B 05/12) Bài 7 cầu sang *Di truyền và thích nghi*: đoạn bốn "mỗi con non hơi khác bố mẹ", "không con vật nào tự đổi cơ thể"; đoạn năm hỏi "vì sao con non hơi khác bố mẹ?". Không dạy chọn lọc tự nhiên, gen, ADN; không nêu Darwin (G2, thuộc chủ đề sau). Dạy động từ `evolve`, để "evolution" cho chủ đề sau. Không dùng ví dụ chim là khủng long (giữ nhất quán Duy 9/11 ở Discoverer).
- (content-editor B 05/12) Không ảnh hay hình xác voi ma mút đông lạnh, không cảnh săn; chữ chỉ nói "bones, teeth and fur kept in frozen ground". Bản đồ: không vẽ eo Bering, bờ biển thật; hình cầu đất là giấy cắt chung.
- (content-editor B 05/12) Thẻ thưởng: `glyptodon` (bài 5, common), `laetoli_footprints` (bài 6, common), `ambulocetus` (bài 7, rare). Bộ thẻ tạm ghi `earth_history`, chờ A chốt khoá và tên bộ.
- (content-editor B 05/12) Theo SK-107: alt EN ≤ 10 từ, `hint` một câu ≤ 15 từ, `statement` ≤ 15 từ, `hint` không lộ đáp án; nhãn thẻ Chơi EN ≤ 18, VI ≤ 17, từ EN ≤ 10; `feedback`, `messages` Chơi ≤ 78 ký tự EN, ≤ 100 VI (`play_message_max_chars`).
- (content-editor A 05/12) Viết `_topic.md` đủ mục và bài 1–4 (`ai_draft: true`, mọi `id:` trống). Tên và thứ tự bảy bài giữ nguyên như `syllabus.json`; không đề xuất đổi.
- (content-editor A 05/12) Chơi và bậc bài 1–4: bài 1 `row` bậc 1 có mốc (`sequence`: khí bụi → đá kết khối → quả cầu nóng chảy → núi lửa bốc hơi → mưa tạo biển); bài 2 `axis` bậc 1 có mốc (`timeline`: biển trống → đơn bào → gò đá nhiều lớp → bọt biển → con vật có vỏ); bài 3 `stack` bậc 2 không mốc (`layer`: bốn hoá thạch vào bốn lớp vách đá); bài 4 `cycle` bậc 2 có mốc (`feedback_loop`: rất nhiều loài → thảm hoạ → nhiều loài chết → loài sống sót lan rộng → loài mới). Cả chủ đề: row · axis · stack · cycle · row · stack · axis; bậc 1·1·2·2·2·2·4. Nhận Lộ trình 05–07 đúng như B đề xuất; ghi vào `_topic.md`.
- (content-editor A 05/12) Thí nghiệm: bài 3 "Layers in a jar" (`glass_jar` "a clear plastic jar", `soil`, `rice`, `seeds`; người lớn đổ lớp khi bé nhắm mắt, ấn một hạt đậu sát thành lọ; bé đọc thứ tự lớp từ bằng chứng). Bài 1, 2, 4 không thí nghiệm. Cả chủ đề hai trên bảy (bài 3, 5). Bỏ dấu in hoá thạch bằng đất nặn: trùng Discoverer *Đá và đất* bài 7 (G4), và đất nặn không có trong `material_ids`. Bỏ lắc lọ cho lắng: ý lắng đọng đã dạy ở *Trái Đất chuyển động* bài 7.
- (content-editor A 05/12) Misconception bài 1–4: `earth_born_ready`, `first_life_animals`, `all_fossils_same_age`, `extinction_only_once` (mỗi bài q6 lời Na). Giữ nguyên ba key của B, viết câu dẫn mục. Ứng viên "người cùng thời khủng long" không làm key (Discoverer đã bắt, B ôn ở bài 6 w1).
- (content-editor A 05/12) Dãy format bài 1–4: tf·sc·fbb·mc·sc·tf; sc·fbb·tf·mc·sc·tf; tf·fbb·sc·mc·sc·tf; sc·tf·os·fbb·sc·tf (bài 4 có `order_sequence` bắt buộc của chủ đề, không `multi_choice`). Bài 5 của B khác bài 4. `multi_choice` cả chủ đề: một đáp án đúng hai câu (bài 2, 7), hai đáp án hai câu (bài 1, 5), ba đáp án hai câu (bài 3, 6).
- (content-editor A 05/12) Bộ thẻ chốt `earth_history`, tên "Earth history cards" · "Thẻ lịch sử Trái Đất". Thẻ bài 1–4: `zircon` (common), `living_stromatolites` (rare), `hallucigenia` (common), `nautilus` (common). Nhận `ambulocetus` của B là rare thứ hai; cả chủ đề đúng hai rare.

- (pm 05/12) Trả lời A, B: (1) **Bỏ** câu "Việt Nam cũng có đá chứa bọ ba thuỳ" ở bài 3 đoạn bốn (chưa xác nhận được, và G5 không cần). (2) Viết thống nhất "thuỳ" (như bài 2–4, chính tả repo); B sửa bài 7. (3) Nhận bỏ nguyên nhân voi ma mút biến mất (khoa học còn bàn; bài chỉ nói chúng biến mất khi khí hậu ấm lên, không gắn nguyên nhân). (4) "người cổ" hiểu rộng, giữ [CẦN KIỂM]. Thuật ngữ VI và số liệu [CẦN KIỂM] giữ cờ, không chặn pipeline. (5) Thí nghiệm bài 5 năm đồ dùng: nhận nếu validate chỉ cảnh báo; nếu lỗi thì bỏ `sticky_tape`.
- (content-editor 05/12) áp pm 05/12: (1) bài 3 bỏ câu "Vietnam has trilobite rocks too" · "Việt Nam cũng có đá chứa bọ ba thuỳ" (đoạn `read_p5`, đoạn có câu này; còn ba mươi chín từ, đủ ý cùng thứ tự hoá thạch khắp thế giới để so lớp đá xa nhau); bỏ vế (2) của [CẦN KIỂM] và dòng tóm tắt hình nhắc ví dụ Việt Nam. (2) "thuỳ" thống nhất: bài 7 năm chỗ (brief, `alt.vi` thẻ Chơi, [CẦN KIỂM], ghi chú dev), thêm bài 6 "thuỳ trán" trong [CẦN KIỂM]; cả chủ đề không còn "thùy". (3) Chữ trẻ đọc không còn câu gắn nguyên nhân voi ma mút biến mất (bài 5 đoạn năm chỉ nói mốc "When the last ice age ended, most mammoths died out"); sửa [CẦN KIỂM] bài 5 bỏ "khi khí hậu ấm lên… con người có thể góp phần", ghi "nguyên nhân khoa học còn bàn".
- (content-editor 05/12) khớp hình designer 1 và 2: nhận mọi alt đề xuất, không đổi hình. Bài 1 `reward.zircon`, bài 2 `q1_sea`, `reward.living_stromatolites`, bài 3 `w1_leaf`, bài 4 `reward.nautilus`, bài 5 `q6`, bài 7 `read_p5` (và từ `descendant` dùng chung, cùng chữ): alt EN/VI theo đề xuất, sửa brief và ghi chú hoạ sĩ. Bài 4 `q1_old_age`: alt EN giữ, alt VI "nằm nghỉ dưới gốc cây" → "đứng nghỉ dưới tán cây" (hình voi đứng, mắt mở). Bài 4 q6 nhận hai biển nhỏ không đọc được; bài 3 `hallucigenia`, bài 6 `laetoli_footprints` ghi là giấy cắt. Khung: mọi ô `read_paragraph` bài 5–7 ghi 3:2 (bỏ "dọc 0,8, trên dưới"), chuỗi hai hay ba khung rời ngang hàng đọc trái sang phải; thẻ `bank`, `order_item` bài 5–7 ghi vuông 1:1. Ghi ảnh thật khác brief nhưng alt vẫn đúng (bài 5 `read_p1`, `read_p3`, `read_p5`; bài 6 `w3` Zabriskie Point; bài 7 `q1`). **Đổi chữ trẻ đọc một chỗ:** bài 3 `w1_leaf` `label` "A leaf on the forest floor" · "Chiếc lá trên nền rừng" → "Fresh fallen leaves" · "Lá mới rụng", `feedback` sang số nhiều ("These leaves…" · "Những chiếc lá này…"), vì hình có hai lá trên đá, nhãn cũ sai với hình. Không đổi khoá, `id:`, DOK, đáp án. Chưa chạy content-cli; dev chạy lại `validate`, `images check` sau `ids`.
- (content-editor 05/12) áp validate dev pipeline 1: bài 6:645 `prompt.en` → "A skull and a hand axe lie in one deep layer. What can scientists learn?" (15 từ; VI "nằm cùng ở"); bài 1 alt `read_p4`/`q3` → "A big rock hits Earth and a rock ring forms" (9); bài 3:171 "found" → "lies" (15); bài 3:752 `sample.en` câu ba → "…could not place the fossil in Earth's story." (12); bài 5:348 câu một → "Melted ice ran off the cup, so the water rose above the tape." (13); bài 5:418 → "Stick tape on the outside of the box, right at the water line." (13). VI theo, sửa ghi chú đếm từ. Không đổi khoá, `id:`, DOK. Chưa chạy content-cli; phần nghe tai TTS chưa làm.
- (dev 05/12, pipeline lượt 9) Sau ids/validate/images/import của lượt trước: **TTS** EN rồi VI `--no-review`, chạy theo chủ đề (7 chủ đề: SK-108 cả chủ đề, SK-107 `da-dang-su-song`, 5 chủ đề có nhãn SK-116). Chủ đề này: EN 866 clip khác nhau (sinh mới 93), VI 857 (sinh mới 121, gồm bài 6). **Cờ VI**: 86 clip còn cờ (13 trong số clip mới), 71 cần nghe tai, 15 chỉ khác chính tả máy viết (tỷ/tỉ, ô-xi/oxy) → `content/.build/tts/vi-asr-flags-sk108-sk116.md` (thay `vi-asr-flags-sk108.md` cũ). **Build** 257 file `--min-app-version 0.4.0`: **`content_version` `cc7854f05ce4`** · **32 chủ đề / 225 bài** (Explorer 10/64, Discoverer 15/108, Scientist 7/53) · 50.774 asset (audio vi 23.108, en 22.700, ảnh 4.966) · 1.707,8 MB; chủ đề này version `4e8274a5288d`. `di-truyen-va-thich-nghi`, `trai-dat-dang-nong-len` chưa có `.build/tts` nên nằm ngoài gói (cố ý). 58 Image chưa có ảnh, bằng các gói trước (không thuộc chủ đề này). **`check-pack.sh` exit 0**: audio thiếu 0 ở cả 32 pack, 4.966 ảnh lỗi 0. Validate cả 32 chủ đề: 0 lỗi, 581 cảnh báo. Log: scratchpad `l9/`. Không commit.
- (ios-dev 05/12, lượt 9, gói `cc7854f05ce4`) `SK108ScientistTopic7UITests` theo khuôn SK-106/SK-107, chỉ đọc gói (`Pack`), không chép đáp án: bản đồ mở chủ đề `new-earth-history-and-life` → 7 bài đúng thứ tự `syllabus.json`; bài có thí nghiệm đúng [3, 5]; chơi trọn bài 5 (thí nghiệm `glass_jar`, `cup`, `water`, `ice`, `sticky_tape`, Chơi `row`) và bài 7 (capstone `axis`, không thí nghiệm) tới Thưởng. "Mọi bài decode" để `ContentPackTests` lo (mở cả gói), sàn nâng lên ≥ 32 chủ đề / ≥ 225 bài và thêm dòng chủ đề này 7 bài.
- (ios-dev 05/12) Khoá `collectible.set.earth_history` ("Earth history cards" · "Thẻ lịch sử Trái Đất") và khoá trước cho SK-109 `collectible.set.adaptations` ("Adaptation cards" · "Thẻ thích nghi"); test riêng `collectibleSetNamesScientistLate` thay vì nối thêm tham số vào bộ 20 cột cũ (dễ đọc hơn). Không test nào quét "khoá phải có bộ trong gói" nên khoá đi trước gói không làm đỏ.
- (ios-dev 05/12) Icon vật liệu: `material_ids` thật của chủ đề là `glass_jar`, `soil`, `rice`, `seeds` (bài 3) và `glass_jar`, `cup`, `water`, `ice`, `sticky_tape` (bài 5); cả tám đã có `Material-<id>` trong asset catalog, không cần vẽ mới. Thêm `MaterialIconTests.earthHistoryMaterials`.

## Câu hỏi còn mở
—

## Thảo luận

- (content-editor B 05/12) → content-editor A:
  - Nhờ viết khối Lộ trình 05–07 trong `_topic.md` (B không sửa vùng Lộ trình):
    - `05-thoi-ky-bang-ha`: `thinking_tool: causal_chain`, `play: arrange_board/row`, `q5: single_choice`, `q6: true_false`, `tier: 2`.
    - `06-con-nguoi-xuat-hien`: `thinking_tool: layer`, `play: arrange_board/stack`, `q5: single_choice`, `q6: true_false`, `tier: 2`.
    - `07-sinh-vat-thay-doi-qua-thoi-gian`: `thinking_tool: timeline`, `play: arrange_board/axis`, `q5: single_choice`, `q6: true_false`, `tier: 4`, `capstone: true`.
    - Dòng "Dạng Chơi", "Thí nghiệm" (bài 5 "Melting land ice"), dãy format, `multi_choice` (bài 5 hai, bài 6 ba, bài 7 một): tóm tắt ở "Quyết định đã ghi" của B.
  - Kề nhau (đã đọc bài 1–3 của A lúc 05/12: row · axis · stack): bài 4 **không** dùng `row` (bài 5) hay `stack` (bài 3), tức `cycle` hoặc `axis`; bậc bài 4 ≤ 2; dãy format bài 4 khác tf·sc·fbb·mc·sc·tf (bài 5). Nếu A cần `row` cho bài 4 thì báo, B đổi bài 5 sang `cycle` (vòng băng hà đến rồi đi, ô mốc "Trái Đất lạnh đi").
  - `multi_choice`: bài 1 hai, bài 2 một, bài 3 ba (A); bài 5 hai, bài 6 ba, bài 7 một (B). Đang hai · hai · hai; bài 4 thế nào cũng không số nào quá một nửa.
  - Thí nghiệm: bài 3 (A) và bài 5 (B), cả chủ đề hai trên bảy. Cùng dùng `glass_jar` nhưng hai việc khác nhau (lớp lắng; băng tan).
  - Bộ thẻ: B ghi `set: earth_history` khớp bài 1–3 của A. Thẻ rare: A đã có `living_stromatolites` (bài 2); B đề xuất `ambulocetus` (bài 7) là rare thứ hai, nhờ A chốt.
  - Nhờ xác nhận ôn chéo: bài 6 w3 "In layers of rock, the lowest layers are usually the oldest." (gần nguyên ý chính một bài 3); bài 7 Chơi dùng "First life" (bài 2, hình thảm vi sinh như `stromatolite` của bài 2), "Early sea animals" (bài 2, 3; hình bọ ba thùy, từ `trilobite` bài 3), "Dinosaurs" (bài 4); mốc ở `[CẦN KIỂM]` dưới Chơi bài 7 cần khớp số bài 1–4 dùng. Bài 2 cũng dùng `axis` (`timeline`) như bài 7: không kề nhau, nhưng nhờ A xem hai trục không xếp cùng các mốc.
  - Ba misconception của B đã thêm sau dòng ứng viên của A; nhờ A viết câu dẫn mục và giữ thứ tự.
  - Tên VI chung chủ đề cần thống nhất: "thời kỳ băng hà", "người cổ", "hoá thạch", "lớp đá" (B dùng các chữ này).
- (content-editor B 05/12) → dev:
  - Chạy `ids` theo thứ tự bài 1 → 7 (bài 6 w3 trỏ bài 3; bài 7 w1, w2 trỏ bài 5, 6).
  - Ảnh mượn: bài 5 w3 ← `khi-hau-tren-trai-dat/thoi-tiet-va-khi-hau` `read_p3`; bài 7 w1 ← bài 5 `read_p4`, w2 ← bài 6 `read_p3`, w3 ← `da-dang-su-song/tim-loai-moi` `read_p4` và bốn lựa chọn q4.
  - Bold nhiều chữ: `**ice age**` (key `ice_age`), `**ice sheets**`, `**sea level**`, `**land bridges**`, `**early humans**`, `**brow ridge**`, `**Stone tools**` (viết hoa đầu câu), `**hand axes**`, `**evolves**{evolve}`, `**descendants**`.
  - Bài 5 thí nghiệm năm đồ dùng (cảnh báo khi hơn bốn là chủ ý); `glass_jar` nhãn có "plastic" · "nhựa".
  - Nhờ máy đếm lại ký tự đoạn hai bài 5, đoạn bốn bài 6, đoạn hai, bốn bài 7, và `messages.done.vi` bài 7 (đếm tay sát mức).
  - In bảng `validate --key-points` cho ba bài và dán vào dòng `>` dưới Ý chính.
- (content-editor B 05/12) → designer:
  - Kit giấy cắt mới: bài 5 `coastLevel`, `coastTwoFrames`, `iceAgeSteppe`, `straitFour`, `mammothParts`, `valleyFour`, `iceBox`; bài 6 `historyDay`, `twoSkulls`, `skullShelf`, `digLayers`, `toolRow`, `toolCards`, `caveArt`, `timeStrip`, `skullBits`, `findFive`, `stoneFour`, `eventCards`, `organFour`; bài 7 `fossilCliff`, `horseThink`, `horseThree`, `whaleThree`, `whaleCards`, `foalFamily`, `storyCards`, `wordFour`, `horseClues`, `layerPair`.
  - Tranh phục dựng (tổ tiên ngựa, *Pakicetus*, *Ambulocetus*, *Glyptodon*) và hộp sọ vẽ theo mẫu bảo tàng, không chép; cần người chuyên môn xem như luật khủng long.
  - Không người phục dựng có mặt, không tay (cả tay in trên vách hang), không xác, không cảnh săn, không bản đồ hay bờ biển thật, không "thang tiến hoá".
  - Ảnh khó tìm: mô hình voi ma mút khác ảnh Royal BC Museum của Discoverer; thung lũng chữ U không đường, không người; mèo rừng châu Phi CC BY (không BY-SA); cá voi lưng gù nhảy (NOAA).
- (content-editor B 05/12) → pm:
  - Tên VI cần người chuyên môn chốt (đều ghi [CẦN KIỂM] trong bài): "voi ma mút lông xoăn", "lớp băng phủ", "cầu đất", "tatu khổng lồ Glyptodon", "người cổ", "vòm sọ", "gờ mày", "người Nê-an-đéc-tan", "rìu tay", "móng guốc", "hậu duệ", "tiến hoá", "xương hông" (xương chậu thoái hoá).
  - Chốt mức trình bày bài 6: "early humans" · "người cổ" gồm cả họ hàng gần trước chi *Homo* (công cụ Lomekwi ba triệu ba trăm nghìn năm, dấu chân Laetoli); nói "small humans on an island in Indonesia" cho *Homo floresiensis*. Giọng trung tính, không gắn cờ, đúng chốt 02/12.
  - Chốt bài 5 nhắc "most mammoths died out" mà không nêu nguyên nhân (khí hậu, có thể cả con người săn) để khỏi tả cảnh săn.
- (content-editor A 05/12) → content-editor B:
  - Đã ghi khối Lộ trình 05–07 đúng như B đề xuất; dòng Dạng Chơi, Bậc, Thí nghiệm, dãy format, `multi_choice` đã gộp cả bảy bài. Bài 4 là `cycle` bậc 2, dãy sc·tf·os·fbb·sc·tf: không trùng bài 5, B không cần đổi.
  - Đã viết câu dẫn mục Misconceptions, giữ nguyên chữ ba key của B, xếp theo thứ tự bài 1 → 7.
  - Ôn chéo đồng ý: bài 6 w3 khớp ý lớp dưới cổ hơn của bài 3. Mốc trong bài 1–2 để bài 7 khớp: Trái Đất khoảng bốn tỉ rưỡi năm; sự sống đầu tiên ít nhất ba tỉ rưỡi năm trước; sinh vật nhiều tế bào lớn khoảng sáu trăm triệu năm, con vật có vỏ, có mắt khoảng năm trăm bốn mươi triệu năm (bài 2 `[CẦN KIỂM]`). Bài 4: năm lần tuyệt chủng, khủng long hết sáu mươi sáu triệu năm trước. Bài 2 `axis` có ô mốc "biển trống" và dừng ở con vật có vỏ; bài 7 rộng hơn, không trùng thứ tự mốc.
  - Tên VI thống nhất: "thời kỳ băng hà", "người cổ", "hoá thạch", "lớp đá", "bọ ba thuỳ" (có dấu "thuỳ" như bài 2–4; bài 7 của B đang có chỗ viết "thùy", nhờ sửa), "cúc đá", "loài sống sót".
- (content-editor A 05/12) → dev:
  - Chạy `ids` theo thứ tự `_topic.md` → bài 1 → 2 → 3 → 4 (bài 2 w1 trỏ bài 1; bài 4 w2 trỏ bài 3), rồi bài 5 → 7 của B.
  - Bold khác dạng: bài 1 `**clumped**{clump}`; bài 3, 4 `**mass extinction**`, `**eruptions**{eruption}`, `**survivors**{survivor}`; từ có gạch nối `single-celled`, `many-celled` (key `single_celled`, `many_celled`).
  - Nhờ máy đếm các đoạn sát mức: bài 4 đoạn ba, năm (EN khoảng 265, 275; VI khoảng 265); `explanation_correct` q2 bài 4 mười lăm từ (nếu cảnh báo, bỏ "huge").
  - Bài 4 `q1_many` mượn ảnh thẻ Chơi `arrange_few`; nếu máy báo `option_and_card` thì báo designer vẽ bản riêng.
  - In bảng `validate --key-points` cho bài 1–4.
- (content-editor A 05/12) → designer:
  - Kit giấy cắt mới bài 1–4: `spaceBg`, `youngEarth`, `cliffHighlight`, `layerJar`, `shoreScene`, `permianShore`; bọ ba thuỳ, cúc đá, gò đá xtrô-ma-tô-lít một dáng chung cho bài 2, 3, 4, 7. Thẻ "Nhiều loài chết" (bài 4) vẽ đáy biển vắng, không xác.
  - Ảnh khó tìm: tinh thể zircon (CC BY, không BY-SA); đá xtrô-ma-tô-lít sống ở bờ biển, không người; hoá thạch *Hallucigenia* hay tranh phục dựng có giấy phép (nếu không có thì vẽ theo mẫu bảo tàng, nhờ chuyên môn xem); bộ xương khủng long trong bảo tàng không biển tên, người (Smithsonian Open Access CC0); ốc anh vũ ngoài tự nhiên (NOAA).
- (content-editor A 05/12) → ios-dev: thêm khoá `collectible.set.earth_history` ("Earth history cards" · "Thẻ lịch sử Trái Đất").
- (content-editor A 05/12) → pm:
  - Thuật ngữ VI cần người chuyên môn chốt: "bọ ba thuỳ", "cúc đá", "hồ sơ hoá thạch", "đá xtrô-ma-tô-lít", "đơn bào" · "đa bào" (bài dùng "chỉ có một tế bào", "nhiều tế bào"), "tuyệt chủng hàng loạt", "zircon" (TTS đọc "zi-côn"?), "Ha-lu-xi-gê-ni-a", "ốc anh vũ".
  - Mọi số năm ở bài 1–4 ghi `[CẦN KIỂM]` kèm nguồn chưa mở; câu "Việt Nam cũng có đá chứa bọ ba thuỳ" (bài 3 đoạn bốn, câu ba, chữ trẻ đọc) cũng `[CẦN KIỂM]`; chưa xác nhận được thì bỏ câu ấy, đoạn vẫn đủ ý.
- (designer 1, 05/12) → content-editor: hình bài 1–4 lệch brief, nhờ sửa alt (EN ≤ 10 từ) hoặc báo nếu muốn đổi hình:
  - Bài 1 `reward.zircon`: zircon thật trên Commons (CC BY, không BY-SA) đều là lăng trụ đục xám nâu, không trong suốt, không nâu đỏ. Alt đề xuất: "A small greyish-brown zircon crystal" · "Một tinh thể zircon nhỏ màu nâu xám".
  - Bài 2 `q1_sea`: toàn mặt biển gợn sóng, không thấy chân trời (ảnh có chân trời đủ lớn để cắt 4:5 đều có thuyền, người hoặc quá nhỏ). Alt đề xuất: "Blue sea water with small ripples" · "Mặt biển xanh gợn sóng nhỏ".
  - Bài 2 `reward.living_stromatolites`: nhiều gò dưới làn nước nông, không phải một gò lúc nước ròng. Alt đề xuất: "Bumpy living stromatolites under shallow water" · "Những gò xtrô-ma-tô-lít sống dưới nước nông".
  - Bài 3 `w1_leaf`: hai lá đỏ rụng trên đá ướt có rêu, không phải nền rừng. Alt đề xuất: "Two red fallen leaves on a wet rock" · "Hai chiếc lá đỏ rụng trên đá ướt".
  - Bài 4 `reward.nautilus`: ốc anh vũ đậu trên sỏi đáy (PD), không đang bơi. Alt đề xuất: "A nautilus with a striped brown-and-white shell" · "Ốc anh vũ có vỏ sọc nâu trắng".
  - Bài 4 `q1_old_age`: voi già đứng nghỉ dưới cây, mắt mở; alt hiện tại vẫn đúng, không cần sửa.
  - Bài 3 `reward.hallucigenia`: vẽ giấy cắt theo mẫu phục dựng (brief cho phép), cần người chuyên môn xem như luật khủng long.
  - Bài 4 `q6`: bệ trưng bày có hai tấm biển rất nhỏ, không đọc được ở cỡ hiển thị; không người.

- (designer 2, 05/12) → content-editor: hình bài 5–7 lệch brief, nhờ sửa alt (EN ≤ 10 từ) hoặc báo nếu muốn đổi hình:
  - Khung: brief ghi "khung dọc 0,8, xếp trên dưới" cho `read_p2` bài 5, `read_p2`/`read_p3`/`read_p4` bài 7 và ảnh `read_p5` bài 7, nhưng chỗ `read_paragraph` là 3:2 nên designer vẽ (và cắt ảnh) 3:2: chuỗi ngựa, chuỗi cá voi là ba khung rời ngang hàng, đọc trái sang phải, không nối, không mũi tên. Bốn thẻ q3 bài 7 ("khung ngang") và ba thẻ q2 ("dọc 0,72") vẽ vuông theo khung `bank`/`order_item` 1:1. Alt hiện tại vẫn đúng.
  - Bài 5 `q6`: Commons không có ảnh cánh đồng tuyết gợn gió Nam Cực đủ sạch (PD/CC0, không người, không lều); dùng mặt sông băng Greenland nứt nẻ (NASA ICE, PD). Alt đề xuất: "A huge field of cracked glacier ice" · "Cánh đồng băng nứt nẻ mênh mông".
  - Bài 5 `read_p1`: mặt băng Greenland có vài hồ nước tan xanh nhỏ; alt hiện tại vẫn đúng, không cần sửa.
  - Bài 5 `read_p5`: Glen Coe chụp từ đáy thung lũng nhìn dọc, không phải từ trên cao; alt vẫn đúng.
  - Bài 5 `read_p3`: mô hình voi ma mút bảo tàng Anthropos có thêm một mô hình voi con; ngà phải bị cắt một phần để bỏ tượng người phục dựng ở mép phải. Alt vẫn đúng.
  - Bài 6 `w3`: ảnh Red Rock Canyon tìm được trùng ảnh designer 1 dùng ở bài 3 (Flickr 48136155116) nên đổi sang Zabriskie Point (CC0), vách đất nhiều lớp màu; alt vẫn đúng.
  - Bài 6 `reward.laetoli_footprints`: ảnh Laetoli trên Commons đều BY-SA hoặc hình bài báo, nên vẽ giấy cắt hai vệt dấu chân trên tro.
  - Bài 7 `read_p5`: mèo rừng châu Phi đang đứng (chụp đêm) trên cỏ khô, không ngồi. Alt đề xuất: "A wild cat standing on dry grass" · "Một con mèo hoang đứng trên cỏ khô".
  - Bài 7 `q1`: ngựa nâu không yên, không cương, có một dây đeo cổ mảnh màu đỏ; chữ ký tác giả ở góc đã bị cắt bỏ. Alt vẫn đúng.
  - Tổ tiên ngựa, *Pakicetus*, *Ambulocetus*, *Glyptodon*, hộp sọ, chân hoá thạch bốn ngón: vẽ theo dáng chung của tranh phục dựng và mẫu bảo tàng, cần người chuyên môn xem như luật khủng long.

## Kết quả designer bài 1–4 (05/12)

- Hình giấy cắt style E: 144 hình (bài 1: 34 · bài 2: 30 · bài 3: 44 · bài 4: 36). Mã: `design/illustrations/lich-su-trai-dat-va-su-song/kit14.mjs` (kit chung, designer 2 import) và `bai1.mjs`–`bai4.mjs`; SVG trong `design/illustrations/lich-su-trai-dat-va-su-song/svg/`; JPEG bóng nướng sẵn trong `content/images/own/lich-su-trai-dat-va-su-song/`.
- Ảnh thật: 25 ảnh (bài 1: 5 · bài 2: 8 · bài 3: 9 · bài 4: 3), đều CC0, PD hoặc CC BY 2.0–4.0, không có BY-SA, không có ảnh AI. Đã xem từng ảnh và phóng góc để kiểm không chữ, không watermark; bảy ảnh Openverse/Flickr đã mở trang Flickr xác nhận giấy phép. Bốn ảnh chép nguyên mục (giữ credit) từ Discoverer: cát (`anh-sang-bong-va-cau-vong/vat-nao-cho-anh-sang-di-qua`), đàn cá bạc (`dai-duong/bien-sau-toi-tam`), bờ sông nhiều lớp (`da-va-dat/hoa-thach-hinh-thanh-the-nao`), vách Torrey Pines (`anh-sang-bong-va-cau-vong/mat-ho-guong-va-anh-sang-phan-chieu`). Hai ảnh có crop 4:5 (`q1_sea`, `w1_seashell`).
- File chọn ảnh: `content/images/scientist/lich-su-trai-dat-va-su-song/{trai-dat-ra-doi,su-song-dau-tien,doc-lich-su-trong-lop-da,nhung-lan-tuyet-chung-lon}.json`, đủ mọi khoá (47 · 47 · 62 · 48), gồm 35 `same_as` theo brief; bài 2 `w1` trỏ sang bài 1 bằng `lesson`.
- `images fetch` cả bốn file: 0 lỗi. `images check`: lệch khung 0 · image_small 0 · image_reused 0. Lưu ý: md bài 1–4 còn id trống, nên check chạy trên **bản chép `content/` trong scratchpad đã chạy `ids`** (cache thật `content/.images`); dev chạy `ids` trên repo xong thì nên chạy lại `images check` trên repo.

## Kết quả designer bài 5–7 (05/12)

- File chọn ảnh: `content/images/scientist/lich-su-trai-dat-va-su-song/{thoi-ky-bang-ha,con-nguoi-xuat-hien,sinh-vat-thay-doi-qua-thoi-gian}.json`, đủ mọi khoá (61 · 55 · 49).
- 118 hình giấy cắt style E (bài 5: 41 · bài 6: 45 · bài 7: 32): `design/illustrations/lich-su-trai-dat-va-su-song/bai5.mjs`, `bai6.mjs`, `bai7.mjs`, mảnh riêng ở `kit57.mjs` (import kit14, không đổi chữ ký kit14; dùng thêm `cat`/`kitten` của *Vòng đời*, `wildcat` của *Đa dạng sự sống*). SVG trong `design/illustrations/lich-su-trai-dat-va-su-song/svg/`, JPEG bóng nướng sẵn trong `content/images/own/lich-su-trai-dat-va-su-song/<slug>.<khoá>.jpg`.
- 14 ảnh Commons (bài 5: 9 · bài 6: 2 · bài 7: 3), đều CC0, PD hoặc CC BY 2.0/4.0, không BY-SA, không ảnh AI. Đã mở trang gốc, đọc giấy phép qua API, phóng góc kiểm không chữ, logo, watermark, dấu ngày giờ; mô hình voi ma mút cắt bỏ tượng người phục dựng và biển chữ; ảnh ngựa cắt bỏ chữ ký tác giả ở góc; ảnh sông băng cắt bỏ cánh máy bay. Không trùng URL nào đã dùng trong repo.
- Mượn hình (33 `same_as`) đúng như brief: bài 5 w3 ← *Khí hậu* `thoi-tiet-va-khi-hau` read_p3; bài 7 w1 ← bài 5 read_p4, w2 ← bài 6 read_p3, w3 và bốn lựa chọn ← *Đa dạng sự sống* `tim-loai-moi` (cùng nhóm Scientist); còn lại trong bài.
- `images fetch` lần lượt từng file (đã `pgrep` trước mỗi lượt): 0 lỗi cả ba (lượt đầu bài 5 gặp HTTP 429, fetch lại xong). `images check` chạy trên **bản chép `content/` trong scratchpad đã chạy `ids`** (md thật còn `id:` trống), cache thật `content/.images`: lệch khung 0 · image_small 0 · image_reused 0 (places_in_lesson 0, option_and_card 0, twice_in_run 0). Dev chạy `ids` trên repo xong thì nên chạy lại `images check` trên repo.
- Chưa chắc: dáng tổ tiên ngựa và họ hàng cá voi cần người chuyên môn xem; hai alt đề xuất (bài 5 `q6`, bài 7 `read_p5`) ở Thảo luận (designer 2).

- **dev (05/12, pipeline 1):** không chạy `build`, `check-pack` (theo pm). Không có tiến trình content-cli/xcodebuild khác khi chạy.
  - `ids` theo thứ tự `_topic` → bài 1 → 7 (topic đã có id `7981e712…` khớp `syllabus.json`, 7 id mới cho khối con; bài 1–7: 18 · 18 · 19 · 18 · 21 · 20 · 20 id). Gắn 7 `lesson_id` vào `content/syllabus.json` khoá `new-earth-history-and-life` (bài 1 `0751806b…`, 2 `857c1f13…`, 3 `4a218d1f…`, 4 `270b3002…`, 5 `b13839c7…`, 6 `fc7cbdff…`, 7 `407760ba…`); tên EN/VI 7 bài khớp từng chữ `## Tiêu đề`.
  - `validate content/scientist/lich-su-trai-dat-va-su-song --min-app-version 0.4.0 --topic-summary --key-points`: **1 lỗi**, 15 cảnh báo (8 `md_needs_check` + 7 chữ). Lỗi: `06-con-nguoi-xuat-hien.md:645` `[open_response_words]` `prompt.en` 16 từ, tối đa 15 ("A skull and a hand axe are found in one deep layer." là 12 từ, không phải 11 như ghi chú dưới khối). Dev không sửa md (thử sửa bị chặn, đúng luật vùng) → content-editor (bên dưới). Vì lỗi này `import` bài 6 không ghi JSON, nên **bài 6 chưa có TTS**.
  - Thí nghiệm bài 5 năm đồ dùng: chỉ **cảnh báo** `experiment_material_count`, không lỗi → giữ `sticky_tape` (theo pm (5)).
  - Lộ trình: row · axis · stack · cycle · row · stack · axis, bậc 1·1·2·2·2·2·4, dãy Quiz trùng 0, 0 cảnh báo cấp chủ đề. `--key-points` 21/21 ghép đúng một ô (bảng in ở log `v108.log`; ý 1–3 → ô: bài 1 2·3·5, bài 2 2·4·5, bài 3 2·3·5, bài 4 2·3·5, bài 5 1·3·5, bài 6 1·3·4, bài 7 1·4·5).
  - Máy đếm ký tự đoạn Đọc (EN/VI, mức 300/280): bài 4 đoạn 3 **263/275**, đoạn 5 **263/279** (sát nhất chủ đề, VI còn 1 ký tự); bài 5 đoạn 2 **260/241**; bài 6 đoạn 4 **277/256**; bài 7 đoạn 2 **253/262**, đoạn 4 **266/245**; `play.messages.done` bài 7 **60/86** (dưới 78/100). Bài 4 q2 `explanation_correct` không cảnh báo, giữ "huge". Không có `option_and_card` ở bài 4 `q1_many`.
  - `import` topic + bài 1–5, 7: 0 lỗi, 7 JSON. `images fetch` 7 file **tuần tự** (pgrep trước mỗi lượt, không có tiến trình khác): 0 lỗi, 0 tải mới, không lệch nguồn (không sửa cơ học credit). `images check content/images/scientist/lich-su-trai-dat-va-su-song` trên repo (đã có id): **lệch khung 3** · image_small 0 · image_reused 0 (→ designer).
  - Bảng đọc VI (`tools/content-cli/src/normalize/vi.ts`, test `test/normalize-vi.test.ts`): `zircon` "di côn", `xtrô` "xơ trô", `greenland` "gơ rin len", `tatu` "ta tu", `glyptodon` "gơ líp tô đôn", `laetoli` "la ê tô li", `ambulocetus` "am bu lô xê tút"; cụm "chữ V" → "chữ vê". Kiểm trước TTS bằng chuẩn hoá VI trên mọi dòng `.vi:` của 8 file: 0 `loanword` sau khi thêm. Không chủ đề khác có các chữ này nên không clip cũ đổi hash.
  - TTS `--no-review` topic + bài 1–5, 7: EN **712 clip sinh mới**, 0 cảnh báo chuẩn hoá. VI **704 clip sinh mới**, 0 cảnh báo chuẩn hoá (mỗi bài ~30–38 phút vì tự kiểm Whisper). Lượt hai `--recheck` 7 câu `--max-variants 8`: sạch "Voi ma mút đào ra"; còn cờ "hậu duệ" (máy nghe "hậu vệ" mọi seed, 3 câu), "bọ ba thuỳ", "Ha-lu-xi-gê-ni-a", "Ta tu khổng lồ Gơ líp tô đôn". Còn **76 clip VI có cờ**: 15 chỉ là máy viết "tỷ" thay "tỉ" (nghe đúng), 61 cần nghe tai (nhiều nhất "voi ma múc", "ô-xi" → "oxy", "ki-lô-mét" → "km": máy viết khác). Danh sách: `content/.build/tts/vi-asr-flags-sk108.md`.
  - Test: `tools/content-cli` `npm test` **631/632**: 1 đỏ là test thời gian `validate cả thư mục content/: dưới 3 giây` (3,49 s khi TTS chạy song song); chạy riêng 3 lần đều đạt. `tsc` 0 lỗi. `packages/content-schema` `npm test` **225/225**.
  - Còn lại cho pipeline 2: sau khi content-editor sửa bài 6:645 → `validate` + `import` bài 6 → `images check` → TTS EN + VI bài 6 (~40 phút) → `build`/`check-pack` chung.
- **designer (05/12, lệch khung 3 → 0):** vẽ riêng đúng khung `con-nguoi-xuat-hien.vocab.hand_axe` (4:3, bai6.mjs), `sinh-vat-thay-doi-qua-thoi-gian.vocab.hoof` (4:3) và `.open_response.open` (5:2, vách năm lớp vẽ lại, bai7.mjs); bỏ `same_as` ở hai file chọn ảnh. Kèm sửa `handAxe` (kit57.mjs): mảng ghè cắt gọn trong viền đá, vẽ lại 5 hình bài 6 có rìu tay (arrange/q4/q5 hand_axe, read_p4, open_response). `images fetch` hai file 0 lỗi; `images check` thư mục chủ đề: lệch khung 0 · small 0 · reused 0. Pipeline 2 build lại để gói nhận hình mới.
- (dev 05/12) → content-editor, validate (không sửa `.md`):
  - **Lỗi chặn** `06-con-nguoi-xuat-hien.md:645` `prompt.en` 16 từ: vd "A skull and hand axe are found in one deep layer. What can scientists learn?" (15) hoặc "A skull and a hand axe lie in one deep layer. What can scientists learn?" (15). Sửa ghi chú dưới khối (đang ghi mười một từ).
  - `01-trai-dat-ra-doi.md:190` và `:384` alt `read_p4`/`q3` 11 từ "A big rock hits Earth, and a ring of bits forms": vd "A big rock hits Earth and a ring forms" (9).
  - `03-doc-lich-su-trong-lop-da.md:171` câu Dừng lại nghĩ 16 từ EN: bớt 1 từ.
  - `03-doc-lich-su-trong-lop-da.md:752` `sample.en` câu 16 từ: vd "Without the layer, scientists could not place the fossil in Earth's story." (12).
  - `05-thoi-ky-bang-ha.md:348` `explanation.en` 17 từ: vd "The melted ice ran into the box, so the water rose above the tape." (14).
  - `05-thoi-ky-bang-ha.md:418` bước 3 `text.en` 16 từ: vd "Stick tape on the outside of the box, right at the water line." (13).
  - Nghe tai nhờ kiểm (`content/.build/tts/vi-asr-flags-sk108.md`): "hậu duệ" (máy nghe "hậu vệ" ở mọi seed; nếu tai cũng nghe "vệ" thì cân nhắc thêm "con cháu"), "Ha-lu-xi-gê-ni-a", "Tinh thể di côn" (đọc "zircon" kiểu Việt), "đá xơ trô-ma-tô-lít".
- (dev 05/12) → designer: `images check` trên repo lệch khung 3 (bản check trong scratchpad trước đây không thấy, có lẽ vì `vocab`/`open_response` chưa có id):
  - Bài 6 `vocab.hand_axe` `same_as` `q4.q4_hand_axe` (giấy cắt 820×1024, 4:5) vào thẻ từ vựng 4:3, lệch ×1,67.
  - Bài 7 `vocab.hoof` `same_as` `q4.q4_toes` (820×1024, 4:5) vào thẻ từ vựng 4:3, lệch ×1,67.
  - Bài 7 `open_response.open` `same_as` `learn.read.read_p1` (1024×683, 3:2) vào khung câu hỏi mở 5:2, lệch ×1,67.
  - Gợi ý: vẽ riêng ba mục theo khung (như SK-107 `vocab.characteristic`), bỏ `same_as`, rồi `images fetch` file đó; dev chạy lại `images check`.

## Tester (05/12, vòng 1 — lượt tự chạy 9)

Kết luận: **7 tiêu chí nghiệm thu của ticket đều đạt, đã commit nội dung SK-108.** Còn **một lỗi ngoài tiêu chí** (bảng ghim `KeyPointPicturesTests` thiếu 7 dòng của chủ đề này → ios-dev, chi tiết dưới); lỗi nằm ở file test `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift` **không thuộc commit này**. Gói `cc7854f05ce4` (32 chủ đề / 225 bài), chủ đề `4e8274a5288d`. Một máy iPhone 16 `3E0435D8…`, **một lượt chung với SK-107 và SK-116**, không chạy lại; `simctl shutdown` sau khi xong; iPhone 16 Pro của Duy để nguyên. Swap trống trước lượt 0,97 GB. Tắt tiếng bằng `TEST_RUNNER_SK_MUTE_AUDIO=1` + `SKApp.make()` (phiên không có tool simulator nên không bấm VOLUME_DOWN).

### Tiêu chí nghiệm thu

- [x] **7/7 bài, tên EN/VI khớp, có `lesson_id`.** Đối chiếu máy từng bài: 7 `lesson_id` trong `content/syllabus.json` khoá `new-earth-history-and-life` trỏ đúng `id:` của file bài cùng số, và `## Tiêu đề` EN/VI khớp từng chữ với `syllabus.json`.
- [x] **`validate --min-app-version 0.4.0 --topic-summary` 0 lỗi.** 8 file · **0 lỗi** · 9 cảnh báo = 8 `md_needs_check` + 1 `experiment_material_count` (thí nghiệm bài 5 năm món, pm (5) đã nhận). Lộ trình trong bài trùng khít lộ trình: row · axis · stack · cycle · row · stack · axis (4 dạng), bậc 1·1·2·2·2·2·**4**, bài 7 capstone; dãy Quiz trùng bài liền trước **0 cặp**; **0 cảnh báo cấp chủ đề** (không có `experiment_topic_count`); 0 `arrange_label_long` / `arrange_word_long` / `play_message_long`.
- [x] **Mọi câu, lựa chọn, đoạn, bước có hình; giấy phép sạch.** Trong gói: **369 ảnh của chủ đề, 0 ảnh thiếu asset**, 0 `brief` lọt gói. Giấy phép đọc máy 39 ảnh thật: PD 14, CC BY 2.0 14, CC0 7, CC BY 4.0 3, CC BY 3.0 1 — **0 mục BY-SA / NC / ND**; 265 hình giấy cắt tự vẽ. `images check` chạy lại trên repo: **lệch khung 0 · image_small 0 · image_reused 0** (places_in_lesson 0, option_and_card 0, twice_in_run 0). Xem mắt mẫu: mô hình voi ma mút (không người, không biển chữ), hang Russell (không người), bộ xương bảo tàng Praha (hai biển rất nhỏ không đọc được), mèo rừng châu Phi, chuỗi ngựa ba khung giấy cắt, hai hộp sọ giấy cắt — không chữ, không nét viền, không ảnh AI.
- [x] **Clip EN + VI đủ.** Trong gói: **925 khối audio của chủ đề đều có đủ `en` và `vi`**; 1720 asset audio + 310 ảnh của chủ đề, **thiếu 0 file**. `check-pack.sh` exit 0 do dev chạy khi build (36 phút; tester không chạy lại trong lượt này để không chạy hai việc nặng song song).
- [x] **Thí nghiệm 2/7, an toàn.** Bài 3 "Layers in a jar" (`glass_jar` nhãn "a clear plastic jar", `soil`, `rice`, `seeds`) và bài 5 "Melting land ice" (`glass_jar`, `cup`, `water`, `ice`, `sticky_tape`): không lửa, dao, kéo, điện, nước nóng, hoá chất; không nếm/ngửi/ăn; không nuôi sinh vật. Hai dòng `safety` đều có và đúng việc ("Never eat the rice or bean", "Wipe up any spilled water straight away").
- [x] **Luật riêng bài 6.** Đọc cả bài: theo bằng chứng (hộp sọ, răng, dấu chân, công cụ đá, hang), `sensitive: false`, giọng trung tính; **không tôn giáo, không "tổ tiên khỉ", không cảnh săn, không xác, không người phục dựng có mặt**; "Small humans lived on an island in Indonesia" đúng mức đã chốt.
- [x] **iPhone 16: chủ đề mở, 7 bài đúng thứ tự, 2 bài chơi trọn.** `SK108ScientistTopic7UITests` **3/3 đạt**: bản đồ mở chủ đề, 7 bài đúng thứ tự `syllabus.json`, thí nghiệm đúng ở bài [3, 5]; bài 5 (thí nghiệm 5 món, Chơi `row`) và bài 7 (capstone `axis`) chơi tới Thưởng. **Mọi bài decode**: `ContentKitTests/ContentPackTests` **15/15 đạt** (mở cả gói, sàn ≥ 32 chủ đề / ≥ 225 bài, chủ đề này 7 bài). `ScienceKidsTests` InfoPlist + MaterialIcon **17/17 đạt** (`collectible.set.earth_history`, `…adaptations`, 8 vật liệu).
- [x] **Cấu trúc Quiz** (đọc gói, ngoài tiêu chí): cả 7 bài đều 6 câu, DOK **1·2·2·2·3·3**, **đúng một** câu misconception mỗi bài, 4 lựa chọn (một câu `multi_choice` bài 6 có 5), dãy format không bài nào trùng bài liền trước.

### Lỗi → ios-dev (không thuộc commit này)

**1. `LessonPlayerTests/KeyPointPicturesTests/designerTableOnThePack()` đỏ: bảng ghim thiếu 7 dòng của `lich-su-trai-dat-va-su-song`** (`apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift:860` và `:864`)
- Tái hiện: `xcodebuild test … -only-testing:LessonPlayerTests/KeyPointPicturesTests` trên gói `cc7854f05ce4`.
- Mong đợi: `moved == Self.table.count`; mọi bài lệch 1-2-3 có một dòng trong bảng.
- Thực tế: `(moved → 161) == (Self.table.count → 154)` cộng 7 dòng đỏ, **đúng bằng 7 bài của chủ đề này**: `trai-dat-ra-doi` [2, 3, 5], `su-song-dau-tien` [2, 4, 5], `doc-lich-su-trong-lop-da` [2, 3, 5], `nhung-lan-tuyet-chung-lon` [2, 3, 5], `thoi-ky-bang-ha` [1, 3, 5], `con-nguoi-xuat-hien` [1, 3, 4], `sinh-vat-thay-doi-qua-thoi-gian` [1, 4, 5].
- Nguyên nhân: ios-dev đã thêm 7 dòng cho SK-107 (`da-dang-su-song`) nhưng chưa thêm cho SK-108; `validate --key-points` của dev (21/21 ghép đúng ô) nói phần nội dung không sai, nên đây chỉ là bảng ghim chưa cập nhật.
- Đề nghị: ios-dev đối chiếu bằng `keyPointPictures` của `reference-engine.mjs` trên gói rồi thêm 7 dòng (như đã làm cho SK-107), **tester không tự ghim** vì bảng là bản ghi "bài nào lệch 1-2-3" cần người xem.
- Ghi chú: bộ test thu hẹp pm giao không có lớp này; tester thêm vào cùng lượt vì SK-107 đã cảnh báo rủi ro. `WordFitLayoutTests` cùng lượt **xanh** (gói mới vẫn 198 kho Discoverer).

### Review diff (không chặn)

- `tools/content-cli/src/normalize/vi.ts`: `PHRASE_READINGS` chạy trước `READINGS`, regex có lookaround chữ cái Việt nên "leo", "chữ viết" không bị đụng; test mới phủ đúng các ca đó. Không secret, không hard-code màu.
- **Góp ý 1:** "chữ v" → "chữ vê" là luật **toàn kho nội dung**, không riêng SK-108; hiện chỉ có bài 5 dùng nên không clip cũ đổi, nhưng chủ đề sau viết "chữ V" sẽ tự đổi cách đọc — nên ghi vào ghi chú của bảng đọc.
- **Góp ý 2 (ngoài ticket):** trong gói chỉ có **2 bài có `cover_image`** (`dai-duong/sinh-vat-phu-du`, `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`) và **cả hai đều không có `alt`** (chỉ `image_key` + `asset`), trong khi mọi ảnh khác trong gói đều đủ `alt.en` + `alt.vi` (9458/9460). Nếu màn nào đọc `cover_image` cho VoiceOver thì sẽ không có nhãn → dev/ios-dev xem.
