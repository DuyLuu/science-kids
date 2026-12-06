# SK-107 · Scientist #8 *Đa dạng sự sống: phân loại sinh vật* (Variety of life, 8 bài)

Trạng thái: done `2406be2` (05/12, lượt 9; gói `cc7854f05ce4`, `SK107ScientistTopic6UITests` 3/3) · Ngày: 2026-12-04 · Phụ trách: content-editor → designer → dev → ios-dev → tester · Tester: tester
Nguồn: `syllabus.md` mục 5 (Scientist #8, thứ tự học 6, Mức 4, mạch Thực vật & động vật); `content/scientist/da-dang-su-song/_topic.md` (khung SK-100, có 2 bài vi sinh vật Duy giữ 02/12, `cho-duy.md` mục 12); `content/syllabus.json` khoá `why-we-group-and-classify-living-things`; `content/TEMPLATE.md` Scientist; khuôn [SK-106](SK-106-scientist-vong-doi-va-sinh-san.md) (done `0ed178a`); chính sách hình; G1–G5.

## Mục tiêu
Bé 9–11 học trọn chủ đề Scientist thứ sáu theo thứ tự học (8 bài): vì sao xếp nhóm, có/không xương sống, thực vật, vi sinh vật, khoá phân loại, loài mới; đủ hình và clip EN + VI.

## Phạm vi
- content-editor: `_topic.md` đủ mục như SK-106 (Câu hỏi lớn có sẵn, misconception có `statement`, Lộ trình tám khối `###`, An toàn, Quy ước hình, bộ thẻ); 8 bài theo TEMPLATE Scientist; bài 8 capstone bậc 4; Khởi động ôn Explorer *Gọi tên và nhóm động vật*, *Cây quanh em*, Discoverer *Đá và đất* (bài 6) qua `recall_from`.
- designer, dev, ios-dev (`SK107ScientistTopic6UITests`), tester: như SK-106.
- **Luật riêng của chủ đề:** bài 5, 6 vi sinh vật theo giới hạn ở `_topic.md` Lộ trình (không bài vệ sinh, rửa tay, bảo quản thức ăn, thuốc; không virus trừ một câu [CẦN KIỂM]; kính hiển vi không là ý chính). Bài 8 không xoay quanh một nhà khoa học (G2), sao la, mang lớn đứng cạnh loài mới ở nơi khác (G5).
- **Nhãn thẻ Chơi (SK-116 chưa xong):** băng 5–6 thẻ dùng EN ≤ 18, VI ≤ 17 ký tự cho tới khi SK-116 chốt luật mới.

## Ngoài phạm vi
Di truyền, tiến hoá (Scientist #6); thí nghiệm nuôi mốc/men (bỏ theo `_topic.md` Lệch Oak); publish; nghe VI, chuyên môn (ghi `cho-duy.md`).

## Tiêu chí nghiệm thu
- [ ] 8/8 bài, tên EN/VI khớp `_topic.md` và `syllabus.json`; có `lesson_id`.
- [ ] `validate --min-app-version 0.4.0 --topic-summary --key-points` 0 lỗi; `experiment_topic_count` không cảnh báo; route 0; bài 8 capstone bậc 4.
- [ ] Mọi câu, lựa chọn, đoạn đọc, bước thí nghiệm có hình; CC0/PD/CC BY, không AI, không chữ/nhãn hiệu/dấu ngày giờ trong ảnh; `image_small` 0, `image_reused` 0; một câu một kiểu hình. Ảnh kính hiển vi chỉ từ nguồn PD/CC (CDC PHIL, NIH, Commons CC BY), không ảnh vết thương, bệnh nhân.
- [ ] Clip EN + VI đủ; `check-pack` exit 0, ảnh lỗi 0; cờ VI ghi `cho-duy.md` mục 8.
- [ ] Thí nghiệm 1–3/8: không lửa, dao, nước nóng, hoá chất; không nếm/ngửi/ăn; không nuôi vi sinh vật, mốc; không bắt/nuôi động vật sống.
- [ ] Nhãn thẻ Chơi trong giới hạn tạm ở Phạm vi; tester xem ảnh màn Chơi ≥ 2 bài không có "…".
- [ ] iPhone 16: chủ đề mở, 8 bài đúng thứ tự; ≥ 2 bài chơi trọn (một thí nghiệm, một capstone); mọi bài decode.

## Phụ thuộc
Soạn và hình không chặn; pipeline sau SK-106 (done).

## Quyết định đã ghi
- (pm 04/12) Dùng lại quyết định SK-102–SK-106 (thang bậc, bộ thẻ "… cards" · "Thẻ …", ảnh cùng nguồn cùng `credit.title`, alt EN ≤ 10 từ, hint một câu ≤ 15 từ).
- (pm 04/12) Hai content-editor: A `_topic.md` + bài 1–4, B bài 5–8. Bài 3 không ghi `oak_lesson_ref` trùng bài 2 (lỗi `syllabus_duplicate`); ghi ở bài 2.
- (content-editor A 04/12) Viết lại `_topic.md` đủ mục như SK-106. Danh mục, thứ tự, tám tên giữ đúng `syllabus.json`, không có đề xuất đổi. Có bốn misconception (`flying_animals_one_group`, `whales_are_fish`, `spiders_are_insects`, `every_plant_has_flowers`), `id` để trống. Lộ trình 05–08 chỉ là khung cho B.
- (content-editor A 04/12) Chơi và bậc của bài 1–4:
  - Bài 1 `axis` bậc 1, có mốc: giống sư tử ít → nhiều.
  - Bài 2 `row` bậc 1, có mốc: thu hẹp dần tới cá heo.
  - Bài 3 `cycle` bậc 2, có mốc: cua lột xác.
  - Bài 4 `axis` bậc 2, không mốc: có rễ, hạt, hoa.
  - Lý do chọn như vậy: không có layout `tree`, nên nhóm lồng nhau dựng bằng `axis` và `row`. Explorer bài 7 đã đếm chân, nên bài 3 chơi vòng lột xác, còn đếm chân chuyển sang câu q3 `order_sequence`.
- (content-editor A 04/12) Thí nghiệm duy nhất ở bài 1–4 là "Sort your leaves" của bài 1 (`leaf`, `paper`, `pencil`). B được thêm tối đa hai; `_topic.md` gợi ý bài 7.
- (content-editor A 04/12) Số đáp án đúng của câu `multi_choice`: bài 1 có hai, bài 2 có ba, bài 4 có một, bài 3 không có câu `multi_choice`. Bốn format bắt buộc của chủ đề đã đủ ngay trong bài 1–4.
- (content-editor A 04/12) Bộ thẻ `variety_of_life`, tên "Variety of life cards" · "Thẻ đa dạng sự sống". Bốn thẻ: `okapi` (rare), `whale_shark`, `coconut_crab`, `bristlecone_pine`. B thêm tối đa một thẻ rare nữa.
- (content-editor B 04/12) Viết bài 5–8 (`ai_draft: true`, `id` trống), tên EN/VI khớp `_topic.md` và `syllabus.json`. Chơi và bậc:
  - Bài 5 `stack` bậc 2, không mốc, không nhãn tầng: phóng to dần, giun đất → bọ rùa → tảo → nấm men → vi khuẩn. Lúc đầu soạn `axis`, đổi 05/12 vì bài 4 của A là `axis`.
  - Bài 6 `cycle` bậc 2, mốc ô một: lá rụng quay về đất.
  - Bài 7 `stack` bậc 2, năm tầng, nhãn tầng là câu hỏi có hay không: bé đặt mỗi sinh vật (vi khuẩn, dương xỉ, nấm mũ, ếch, nhện) vào câu đầu tiên nó trả lời "có". Khung của A gợi `row`; giữ `stack` vì `row` không có nhãn ô nên không hiện được câu hỏi của khoá.
  - Bài 8 `axis` bậc 4 capstone, sáu thẻ không mốc: sinh vật → động vật → có xương sống → thú → họ trâu bò → sao la. Bé chuyển chuỗi của con hổ (đoạn năm) sang loài mới. Không dùng `stack` vì bài 7 là `stack`.
  - Dãy cả chủ đề: axis · row · cycle · axis · stack · cycle · stack · axis. Hai bài liền nhau không trùng dạng; có bốn dạng; bậc không giảm.
- (content-editor B 04/12) Dãy format Quiz: bài 5 tf·sc·fbb·mc·sc·tf; bài 6 sc·fbb·tf·mc·sc·tf; bài 7 tf·os·fbb·mc·sc·tf; bài 8 tf·fbb·os·sc·sc·tf. Không bài nào trùng bài liền trước. `multi_choice` có số đáp án đúng: bài 5 hai, bài 6 ba, bài 7 một. Cả chủ đề có ba câu một đáp án đúng, hai câu hai đáp án, hai câu ba đáp án, nên không số nào quá một nửa.
- (content-editor B 04/12) Năm misconception, thêm cuối mục Misconceptions của `_topic.md` sau key của A: `microbes_not_alive` (bài 5 q6), `fungi_are_plants` (bài 6 q3, câu `true_false` không phải lời Na), `all_microbes_harmful` (bài 6 q6), `only_one_key` (bài 7 q6), `all_species_known` (bài 8 q6).
- (content-editor B 04/12) Thí nghiệm: chỉ bài 7 có, "Build a seed key" (`seeds`, `plate`, `paper`, `pencil`). Bé dựng khoá có hay không cho bốn loại hạt khô, rồi người nhà chọn thầm một hạt và trả lời. Dự đoán và Quan sát hỏi câu nào ai cũng trả lời giống nhau: dẹt, đẹp hay sẫm màu. Bản đầu dùng lá, đổi sang hạt khô 05/12 vì bài 1 đã có thí nghiệm xếp lá. Cả chủ đề có hai thí nghiệm trên tám bài. Bài 5, 6 không nuôi vi sinh vật, mốc hay men.
- (content-editor B 04/12) Giới hạn vi sinh vật (bài 5, 6):
  - Không bài vệ sinh, rửa tay, bảo quản thức ăn, thuốc. Không dạy virus. Chỉ có một đoạn ở mức sinh học: "ít loài gây bệnh, phần lớn vô hại".
  - Kính hiển vi chỉ là một câu và một từ vựng, không là ý chính.
  - Ảnh kính hiển vi chỉ lấy CC0, PD, CC BY; không mẫu bệnh phẩm; `credit.title` không mang tên bệnh.
- (content-editor B 04/12) Thẻ thưởng: `watermelon_snow` (bài 5), `lichen` (bài 6), `leafy_seadragon` (bài 7) đều common; `olinguito` (bài 8) rare, là thẻ rare thứ hai của chủ đề.
- (content-editor B 05/12) Đối chiếu Ranh giới của A: `fungus` là từ core bài 1. Bài 6 bỏ `fungus` khỏi Từ vựng và không in đậm nữa, còn bốn từ core: algae, decompose, mould, yeast.
- (content-editor B 04/12) Bài 8 theo G2, G5:
  - Không nêu tên nhà khoa học nào; ý tên hai phần dạy qua hổ và sư tử.
  - Sao la, mang lớn đứng cạnh ếch tí hon ở Pa-pua Niu Ghi-nê.
  - Không bản đồ. Sao la và mang lớn vẽ giấy cắt, vì hiếm ảnh có giấy phép tự do.

- (pm 05/12) Trả lời A, B: (1) Thuật ngữ VI và số liệu [CẦN KIỂM] giữ cờ, không chặn pipeline, gom vào `cho-duy.md` mục chuyên môn. (2) Giữ mức đơn giản hoá: ba giới quen thuộc (thực vật, động vật, nấm) + vi sinh vật, năm nhóm có xương sống, hạt hay bào tử. (3) "tiny algae" bài 6 **không** gộp vi khuẩn lam, không nhắc vi khuẩn lam. (4) Tên Latinh: chữ trên màn giữ *Panthera tigris*; dòng Spoken VI đọc phiên âm ("Pan-te-ra ti-grít", "Pan-te-ra lê-ô"), EN đọc nguyên. (5) Nhận lệch khung của B (bài 7 `stack`, bài 8 `axis`); A sửa khối Lộ trình 07, 08 + dòng Dạng Chơi, Thí nghiệm theo yêu cầu của B.
- (content-editor A 05/12) `_topic.md` khớp bài thật 5–8: khối Lộ trình 05–08 (07 `layer`/`stack`, 08 `spectrum`/`axis` bậc 4 capstone), Dạng Chơi, Thí nghiệm (bài 1, bài 7), dãy format, `multi_choice` (một, hai, ba đáp án: mỗi loại hai câu; B ghi "ba câu một đáp án" là đếm nhầm), câu dẫn Misconceptions, Ranh giới, thẻ, bản đồ. Ba điểm ôn chéo của B đúng với bài 1–3. Quyết định (4): định dạng không có dòng chữ đọc riêng, nên ghi cách đọc ở bài 8 (ghi chú đoạn bốn, Ghi chú cho dev) để dev thêm `READINGS` `panthera`, `tigris`; `leo` không thêm một mình vì trùng chữ Việt "leo".
- (content-editor 05/12) Sửa brief, alt EN/VI, ghi chú hoạ sĩ khớp hình thật theo designer 1, 2: bài 1 `w2_maple` ("A green maple leaf in sunlight"), q3 khung 4:3 → 1:1; bài 2 `q3_bat` ("A bat flying with its wings spread"); bài 3 `read_p4` ("A snail with its shell on damp soil", sửa cả ba chỗ dùng chung); bài 4 `q1_rose`, `q3_petals`, `q4_coconut` theo alt đề xuất, w2 ghi chép nguyên mục ảnh; bài 5 `read_p1` ("A mossy rotting log on the damp forest floor", ba chỗ), từ `microscope` đổi sang giấy cắt (giữ alt), w1 ghi chép entry; bài 6 `read_p4` ("A puffy ball of risen bread dough", hai chỗ), `q3` ("An orange covered in blue-green mould"), w1 ghi chép entry; bài 7 `q6` đổi sang giấy cắt (giữ alt). Bài 8 không lệch. Chữ Spoken không đổi: bài 6 q3 vẫn nói "quả cam rụng" vì ảnh không cho thấy chỗ quả nằm, câu không sai. Sửa thêm: bài 6 dòng Kề nhau "bài 5 `axis`" → `stack`; bài 7 w1 `prompt.vi` → "Mọi con vật có xương sống được gọi chung là động vật có xương sống." và `explanation_wrong.vi` bỏ câu lặp. Không đổi khoá hình, `id:`, DOK, đáp án.
- (content-editor 05/12) sửa cảnh báo chữ validate của dev (13/13), không đổi khoá, `id:`, DOK, đáp án:
  - Alt EN ≤ 10 từ (8 chỗ): bài 6 `read_p5` và `q4` (dùng chung) "A tree, a cow and a bird among microbes"; bài 6 `q4_yoghurt` "Thick white yoghurt beside a jug of milk"; bài 7 `q3_identify` "A beetle and a key that ends at it" (VI "Con bọ và khoá dẫn tới nó"); `q4_backbone` "A frog and a lizard with pale spine stripes" (VI "Ếch và thằn lằn có dải nhạt dọc lưng"); `q5` "A bee, a butterfly, a spider and a scorpion" (VI "Ong, bướm, nhện và bọ cạp"); bài 8 `arrange_living` "A tree, mushroom, microbes, fish, bird and saola"; `arrange_animals` "A fish, bee, bird, frog and small saola".
  - Nhãn thẻ "Vertebrates" → "Has a backbone" (bài 2 và bài 8 `arrange_vertebrates`; khớp VI "Có xương sống"). Bài 8 sửa ghi chú độ dài nhãn (dài nhất EN mười bốn ký tự).
  - Lời Chơi: bài 2 `messages.done.en` → "Yes! Animals, vertebrates, mammals, whales and dolphins, then one kind." (70 ký tự; VI giữ); bài 8 `arrange_cattle` `feedback.en` → "The cattle family holds cows, goats and antelopes. It is one mammal family." (75).
  - Bài 7 `w2` hint không lộ "nấm": EN "Think about which group cannot make food from sunlight and feeds on other things." · VI "Em nghĩ xem nhóm nào không tự làm thức ăn từ ánh nắng, mà ăn những thứ khác."
  - Cờ VI máy nghe: không sửa "Nấm và tảo sống chung làm một" và "Ánh nắng sưởi ấm lưng bò…", vì chữ đúng, không gây đọc sai ("là một", "sửi" là máy nghe).
  - **Chữ Spoken đã đổi (dev sinh clip lại):** EN bài 2 `arrange.messages.done.en`; EN nhãn `arrange_vertebrates` bài 2 và bài 8 ("Has a backbone"); EN bài 8 `arrange_cattle.feedback.en`; EN + VI bài 7 `w2.hint`. Alt nếu pipeline có đọc thì thêm 8 alt EN và 3 alt VI ở trên.
- (content-editor 05/12) Lỗi tester 2: bài 4 `q1.q1_mango` giữ ảnh *CSIRO ScienceImage 2310* (xoài chín vỏ đỏ tím), đổi alt cho khớp ảnh, dùng đúng câu bốn chỗ khác đang dùng ảnh này (`cay-song-the-nao` 03 `explore_store`, 06 `q3_mango`; `bao-ve-thien-nhien` 01 `w2_food`, 04 `q2_food`): EN "Ripe mangoes hanging among green leaves" · VI "Những quả xoài chín treo giữa lá xanh"; brief sửa "chùm quả chín… alt không nói màu quả", từ khoá tìm ảnh "ripe mangoes hanging on tree leaves". Nhãn "Mango tree" / "Cây xoài" và `feedback` không nói màu, không đổi; bốn chỗ kia đã đúng ảnh, không sửa. `read_p5`: designer chưa ghi alt đề xuất ở Thảo luận, nên giữ nguyên alt hiện tại (vẫn khớp brief dương xỉ dưới thông). Chữ Spoken: không đổi (chỉ alt, brief).

## Câu hỏi còn mở
—

## Thảo luận

- (content-editor A 04/12) → dev:
  - Chạy `ids` theo thứ tự `_topic` → bài 1 → 2 → 3 → 4. Bài 3 mượn ảnh `read_p4` của bài 2.
  - Bold khác dạng từ: `**fungi**{fungus}`, `**warm-blooded**` (key `warm_blooded`), `**non-flowering**` (key `non_flowering`), `**Arachnids**`.
  - Nhờ máy đếm lại ký tự đoạn 4 bài 1 và đoạn 2 bài 3, vì đếm tay thấy sát mức 290.
  - Khối Lộ trình 05–08 chỉ là khung, nên có thể báo cảnh báo route cho tới khi B viết xong.
- (content-editor A 04/12) → designer: kit giấy cắt mới của chủ đề gồm `featureRing`, `threeKingdoms`, `flyersTrio`, `twoSorts`, `pondMix`, `spineCat`, `animalCluster`, `crab(size, trạng thái vỏ)`, `fern(...)`, `seabedPale`, `forestFloor`. Ảnh khó tìm:
  - nhện chân dài (harvestman);
  - bọ cuộn (không nhầm cuốn chiếu);
  - nang rêu;
  - mặt dưới lá dương xỉ có ổ bào tử;
  - xương rồng không có hoa;
  - đầu lá dương xỉ cuộn;
  - thông lông cứng (tránh ảnh CC BY-SA).
- (content-editor A 04/12) → ios-dev: thêm string key `collectible.set.variety_of_life` ("Variety of life cards" · "Thẻ đa dạng sự sống").
- (content-editor A 04/12) → pm: cần người chuyên môn chốt các tên VI sau (đều ghi [CẦN KIỂM] trong file bài): "hằng nhiệt", "giới", "lớp hình nhện", "giáp xác", "bọ cuộn" (woodlouse), "lá dương xỉ" (frond), "nón", "thông lông cứng". Bài đang đơn giản hoá thành ba giới quen thuộc, năm nhóm động vật có xương sống, và hai cách tạo cây mới (hạt hay bào tử); cũng cần chốt mức đơn giản hoá này. Không có đề xuất đổi danh mục bài.
- (content-editor B 05/12) → content-editor A: nhờ sửa hai khối Lộ trình trong `_topic.md` cho khớp bài thật (B không sửa vùng Lộ trình):
  - `07-khoa-phan-loai`: `thinking_tool: layer`, `play: arrange_board/stack`.
  - `08-tim-loai-moi`: `thinking_tool: spectrum`, `play: arrange_board/axis` (giữ `tier: 4`, `capstone: true`).
  - Dòng "Dạng Chơi" đổi thành: axis · row · cycle · axis · stack · cycle · stack · axis.
  - Dòng "Thí nghiệm" thêm: bài 7 "Build a seed key" (`seeds`, `plate`, `paper`, `pencil`).
  - Phần văn của khối 05–08 nên tóm tắt bài thật: Chơi, từ core, misconception, thẻ thưởng. Tóm tắt có ở mục "Quyết định đã ghi" của B.
  - Năm misconception của B đã thêm sau `every_plant_has_flowers`. Nhờ A xem lại câu dẫn ở đầu mục: câu "Ứng viên còn lại cho người B" giờ đã soạn xong.
  - Ôn chéo, nhờ A xác nhận:
    - Bài 7 w1 ôn bài 2 bằng câu "Animals with a backbone are called vertebrates."
    - Bài 8 w3 ôn Explorer `dong-vat-co-vu`; dơi là thú, nối với `flying_animals_one_group`.
    - Bài 7, 8 dùng `arachnid`, `crustacean` của bài 3, không in đậm.
- (content-editor B 05/12) → dev:
  - Chạy `ids` theo thứ tự bài 1 → 8.
  - Bài 6 mượn `read_p2` của bài 5. Bài 7 mượn `arrange_decompose` của bài 6. Bài 8 mượn `read_p4` của bài 7 và `read_p5` của bài 5.
  - Bold khác dạng từ: `**splits**` (key `split`), `**relatives**{relative}`, `**scientific name**` (key `scientific_name`), `**classification key**` (key `classification_key`).
  - Nhãn Dự đoán, Quan sát ở thí nghiệm bài 7 là câu hỏi trong ngoặc kép, ví dụ `"Is it flat?"`. Nếu parser không nhận dấu ngoặc kép đầu giá trị thì báo, B sẽ bỏ ngoặc.
  - Nhờ máy đếm lại ký tự đoạn hai, ba bài 8 và đoạn một, bốn bài 6, vì đếm tay thấy sát mức 290 / 270.
- (content-editor B 05/12) → ios-dev: nhãn tầng `stack` bài 7 là câu hỏi, dài nhất "Grows in one spot?" (mười tám ký tự). Nhờ xem nhãn tầng trái có vừa trên iPhone 16 không.
- (content-editor B 05/12) → designer:
  - Kit giấy cắt mới:
    - Bài 5: `microbeDisc`, `swimBacteria`, `greenPond`, `cowBelly`.
    - Bài 6: `microbeGroups`, `leafCycle`, `forestThree`, `manyHelpers`.
    - Bài 7: `keySplit`, `threeFrogs`, `leafKey`, `seedTraits`, `stackKey`, `frogLizard`, `fourBugs`.
    - Bài 8: `newFinds`, `museumDrawer`, `newBeetle`, `bigCats`, `nestedCount`.
  - Ảnh kính hiển vi (vi khuẩn đất, tảo silic) chỉ lấy CC0, PD, CC BY. Phải khác ảnh tảo silic đã dùng ở Discoverer *Đại dương* bài 8.
  - Ảnh khó tìm:
    - suối nước nóng nhiều màu (NPS);
    - tuyết dưa hấu;
    - rồng biển lá (tránh CC BY-SA);
    - olinguito (nếu không có ảnh CC BY thì vẽ giấy cắt).
  - Sao la, mang lớn vẽ giấy cắt, không chép ảnh.
- (content-editor B 05/12) → pm: các tên VI sau đều ghi [CẦN KIỂM] trong file bài, cần người chuyên môn chốt:
  - "vi sinh vật", "nấm mốc", "nấm men", "tảo tí hon", "địa y", "khoá phân loại", "bọ chân chạy" (ground beetle), "chi" (genus), "mẫu vật", "họ trâu bò", "chồn olinguito".
  - Cần chốt thêm: chữ "tiny algae" ở bài 6 đang gộp cả vi khuẩn lam (tảo làm ra khoảng một nửa lượng ô-xi).
  - Cần chốt thêm: giọng VI đọc tên Latinh "Panthera tigris", "Panthera leo".
- (designer 1, 05/12) → content-editor: ảnh bài 1–4 lệch brief, nhờ sửa brief và alt trong `.md`:
  - Bài 2 `q3.q3_bat`: brief "dơi bay trên trời chiều"; ảnh thật là dơi dang cánh bay trước vách hang tối (PD, không có ảnh trời chiều hợp giấy phép). Alt đề xuất: "A bat flying with its wings spread".
  - Bài 3 `learn.read.read_p4`: brief "ốc sên trên lá ướt"; ảnh thật là ốc sên bò trên đất ẩm có cỏ non. Alt đề xuất: "A snail with its shell on damp soil".
  - Bài 4 `q1.q1_rose`: brief "bụi hồng có hoa và nụ"; ảnh thật là một bông hồng đỏ giữa lá, không nụ. Alt đề xuất: "A red rose among green leaves".
  - Bài 4 `q3.q3_petals`: brief "cánh hoa hồng phấn"; ảnh thật là cánh hoa tím hồng rụng trên cỏ. Alt đề xuất: "Purple petals fallen on the ground".
  - Bài 4 `q4.q4_coconut`: brief "thấy chùm quả dưới tán"; ảnh thật là hàng dừa trên bãi cát, quả nhỏ khó thấy. Alt đề xuất: "Coconut palms growing on a sandy beach".
  - Bài 1 `w2.w2_maple`: lá xanh ngược sáng, thuỳ nông hơn lá phong đỏ quen thuộc. Alt đề xuất: "A green maple leaf in sunlight".
  - Bài 1 `q3`: brief từng thẻ ghi "khung 4:3" nhưng `bank_item` là 1:1; hình đã vẽ 1:1. Nhờ sửa chữ "khung 4:3" trong brief.
  - Bài 4 `w2`: `same_as` sang bài Discoverer `cay-song-the-nao/re-hut-nuoc` không chạy được (same_as chỉ trỏ trong cùng nhóm tuổi), nên designer chép nguyên mục ảnh "A cushion of green moss on a rock" (CC0) vào file chọn ảnh; câu "Dùng lại hình" trong brief vẫn đúng ý.
- (designer 2 05/12) → content-editor: hình bài 5–8 lệch brief (khoá · brief cũ · hình thực tế · alt EN đề xuất):
  - Bài 5 `w1` · dùng lại `explore_drift` của *Đại dương* · same_as khác nhóm tuổi không được nên chép nguyên entry (ảnh NOAA giáp xác phù du) · giữ alt.
  - Bài 5 `learn.read.read_p1` · nền rừng ẩm, đất, rêu, lá mục · khúc gỗ mục phủ rêu trên nền lá rừng · "A mossy rotting log on the damp forest floor".
  - Bài 5 `vocab.microscope` · [ảnh] kính hiển vi trên bàn · giấy cắt (ảnh Commons đều có số khắc trên vật kính) · giữ alt.
  - Bài 6 `w1` · dùng lại `tray_rotting_leaves` của *Đá và đất* · chép entry hình vẽ cũ (khác nhóm tuổi) · giữ alt.
  - Bài 6 `learn.read.read_p4` · bột nở trong bát trơn · khối bột nở có lẫn nam việt quất khô, không thấy bát · "A puffy ball of risen bread dough".
  - Bài 6 `q3` · quả cam rụng trên cỏ, mảng mốc xanh · cận cảnh quả cam phủ mốc trắng xanh, không thấy cỏ · "An orange covered in blue-green mould".
  - Bài 7 `q6` · [ảnh] bốn lá rụng trên nền gỗ · giấy cắt bốn lá khác hình trên nền gỗ (không có ảnh hợp lệ) · giữ alt.
- **dev (05/12, pipeline 1):** không chạy `build`, `check-pack` (theo pm). Không có tiến trình content-cli/xcodebuild khác khi chạy.
  - `ids` theo thứ tự `_topic` → bài 1 → 8 (topic đã có id, 9 id mới cho khối con; bài 1–8: 19 · 18 · 19 · 18 · 18 · 18 · 20 · 19 id). Gắn 8 `lesson_id` vào `content/syllabus.json` khoá `why-we-group-and-classify-living-things` (bài 1 `4e4ad115…`, 2 `8f8f4038…`, 3 `81750c70…`, 4 `303252b1…`, 5 `1024beec…`, 6 `92a6a020…`, 7 `4d6e4679…`, 8 `bd5777b4…`); tên EN/VI 8 bài khớp từng chữ với `## Tiêu đề` của file bài.
  - `validate content/scientist/da-dang-su-song --min-app-version 0.4.0 --topic-summary --key-points`: **0 lỗi**, 22 cảnh báo = 9 `md_needs_check` + 13 cảnh báo chữ (→ content-editor bên dưới). Lộ trình: axis · row · cycle · axis · stack · cycle · stack · axis, bậc 1·1·2·2·2·2·2·4, dãy Quiz trùng 0, 0 cảnh báo cấp chủ đề (khối 05–08 của A đã khớp). `--key-points` 24/24 ghép đúng ô. Nhãn có ngoặc kép ở thí nghiệm bài 7 (`"Is it flat?"`) parser nhận, không lỗi.
  - Máy đếm ký tự đoạn Đọc (EN/VI, mức 300/280 theo `rules.json`; mức 290/270 là mức tự đặt của biên tập): bài 1 đoạn 4 **281/263**; bài 3 đoạn 2 **261/242**; bài 6 đoạn 1 **259/249**, đoạn 4 **250/253**; bài 8 đoạn 2 **268/263**, đoạn 3 **247/261**. Đều dưới mức. Sát nhất cả chủ đề: bài 5 đoạn 4 VI 271, đoạn 5 VI 270 (dưới 280).
  - `import` 0 lỗi. `images fetch` 8 file **tuần tự**: 0 lỗi (2 ảnh tải mới, còn lại có sẵn). `images check content/images/scientist/da-dang-su-song`: **lệch khung 1** · image_small 0 · image_reused 0. Lệch: bài 1 `vocab.characteristic` `same_as` `q2.q2_feathers` (hình tự vẽ 820×1024, 4:5) đặt vào thẻ từ vựng 4:3, lệch ×1,67 (→ designer). Không sửa cơ học credit nào (fetch không báo lệch nguồn).
  - Bảng đọc VI (`tools/content-cli/src/normalize/vi.ts`, test ở `test/normalize-vi.test.ts`): `panthera` → "pan te ra", `tigris` → "ti gơ rít" ("grít" không là một âm tiết Việt nên engine sẽ đoán kiểu Anh và validate báo `loanword`; viết "gơ rít" thì hết). Thêm `PHRASE_READINGS` (khớp theo cụm, không phân biệt hoa thường): "Panthera leo" → "pan te ra lê ô", "tigris và leo" → "ti gơ rít và lê ô"; "leo" một mình giữ nguyên (test "Con mèo leo lên cây."). Thêm `olinguito` → "ô lin ghi tô" (thẻ thưởng bài 8, trước đó `loanword`, máy nghe "trồn all in gitu"). Không chủ đề nào khác có các chữ này trong Spoken (chỉ trong brief ảnh), nên không clip cũ nào đổi hash.
  - TTS `--no-review` 9 file: EN **881 clip sinh mới** (941 clip khác nhau, 60 dùng lại), 0 cảnh báo chuẩn hoá. VI **872 + 1 clip sinh mới** (937 clip khác nhau, 65 dùng lại); lượt đầu tự thử 4 seed cho 193 clip có cờ; lượt hai `--recheck` 10 câu `--max-variants 8`: sạch "Một thìa đất…", "Chú cá trông như rong biển", "Em nghĩ tới điều mọi sinh vật đều làm…"; vẫn còn cờ ba câu Panthera (máy nghe "bán te ra", ý đúng), "Chồn olinguito" ("trộn ô linh ghi tô"), "Ánh nắng sưởi ấm…" ("sửi"), "Nấm và tảo sống chung làm một" ("là một"). Còn **84 clip VI có cờ** (82 chỉ ở chủ đề này; 2 dùng chung "Từ vựng", "Giun đất"), đa số là máy nghe viết khác ("lông mau", "vẫy", "vì sinh vật", "tạo", "ông", "hưu"). Danh sách: `content/.build/tts/vi-asr-flags-sk107.md`. Cảnh báo chuẩn hoá VI lượt cuối: 0.
  - Test: `tools/content-cli` `npm test` **631/631 đạt**, `tsc` 0 lỗi. `packages/content-schema` `npm test`: **1 đỏ** `SK-100: Scientist theo thứ tự học…` (`test/syllabus.test.mjs:426`): câu cuối test vẫn khẳng định chỉ bài 4 chủ đề 1 có `lesson_id` (ghi từ SK-100b), trong khi SK-102…SK-106 và lượt này đã gắn `lesson_id` cho 5 chủ đề; các phần còn lại của test (thứ tự chủ đề, `oak_lessons` của chủ đề này) đều qua. → tester: đổi câu đó thành "mỗi `lesson_id` trỏ đúng `id:` của file bài cùng số" hoặc danh sách đầy đủ hiện tại.
  - Log: scratchpad phiên dev (`v107.log`, `tts-en.log`, `tts-vi.log`, `tts-vi-recheck.log`). Không commit.
- (dev 05/12) → content-editor, cảnh báo chữ của validate (không sửa `.md`):
  - `02-dong-vat-co-xuong-song.md:219` `play.messages.done.en` 82 > 78 ký tự: bớt 4 ký tự (vd bỏ một tính từ hay "and").
  - `02-dong-vat-co-xuong-song.md:245` và `08-tim-loai-moi.md:318` nhãn thẻ xếp "Vertebrates" 11 > 10 ký tự/từ (gãy giữa từ trên thẻ): "Backbone" / "With backbone" hoặc "Has a backbone".
  - `06-xep-nhom-vi-sinh-vat.md:197` và `:442` alt `read_p5`/`q4` 11 từ "A tree, a cow and a bird among many tiny microbes": vd "A tree, a cow and a bird among microbes" (8).
  - `06-xep-nhom-vi-sinh-vat.md:474` alt `q4_yoghurt` 11 từ: vd "Thick white yoghurt beside a jug of milk" (7).
  - `07-khoa-phan-loai.md:80` `w2` `hint.vi` gọi tên đáp án "Nấm": bỏ "và có cả nấm mũ", vd "Em nghĩ xem nhóm nào không tự làm thức ăn từ ánh nắng."
  - `07-khoa-phan-loai.md:561` alt `q3_identify` 11 từ: vd "A beetle on a log at the end of a key" (10) hay "A key that ends at a beetle" (6).
  - `07-khoa-phan-loai.md:627` alt `q4_backbone` 13 từ: vd "A frog and a lizard with pale spine stripes" (8).
  - `07-khoa-phan-loai.md:668` alt `q5` 12 từ: vd "A bee, a butterfly, a spider and a scorpion" (8; bỏ "in a row").
  - `08-tim-loai-moi.md:294` alt `arrange_living` 11 từ: vd "A tree, a mushroom, microbes, a fish, a bird" hoặc gom "Six living things: tree, mushroom, microbes, fish, bird, saola" (cần ≤ 10).
  - `08-tim-loai-moi.md:305` `arrange_cattle` `feedback.en` 79 > 78: bớt 1 ký tự.
  - `08-tim-loai-moi.md:312` alt `arrange_animals` 12 từ: vd "A fish, a bee, a bird, a frog, a saola" (10).
  - Nghe tai nhờ kiểm (xem `content/.build/tts/vi-asr-flags-sk107.md`): ba câu "Panthera" (đọc "Pan-te-ra ti-gơ-rít"/"lê-ô"; nếu muốn đúng "ti-grít" hơn thì báo, dev đổi bảng đọc), "Chồn olinguito" (đọc "ô-lin-ghi-tô"), "Ánh nắng sưởi ấm lưng bò…", "Nấm và tảo sống chung làm một".
- (dev 05/12) → designer: `images check` lệch khung 1: bài 1 `vocab.characteristic` dùng `same_as: q2.q2_feathers` (giấy cắt 4:5, 820×1024) cho thẻ từ vựng 4:3 (×1,67, mất ~40% ảnh). Gợi ý: thêm mục riêng `vocab.characteristic` vẽ lại lông vũ khung 4:3 (vd `R43` trong `bai1.mjs`), rồi dev chạy lại `images fetch` + `check`. Bản check trên thư mục tạm trước đây không thấy lỗi này có lẽ vì `vocab` chưa có id.

- (ios-dev 05/12) Đã thêm (chưa build, chưa chạy): `SK107ScientistTopic6UITests` (8 bài đúng thứ tự, thí nghiệm ở bài [1, 7]; bài 7 `stack` vật liệu `seeds, plate, paper, pencil` tới Thưởng; bài 8 capstone `axis` tới Thưởng); `ContentPackTests` sàn ≥ 31 chủ đề / ≥ 218 bài + `da-dang-su-song` = 8; chuỗi `collectible.set.variety_of_life` "Variety of life cards" · "Thẻ đa dạng sự sống" + `InfoPlistTests`; `MaterialIconTests.varietyOfLifeMaterials` (`leaf`, `paper`, `pencil`, `seeds`, `plate` đều có `Material-<id>` và trong `rules.json`). → tester: khi gói SK-107 build xong, `KeyPointPicturesTests.designerTableOnThePack` có thể đỏ ở các bài `da-dang-su-song` lệch 1-2-3; ios-dev thêm dòng vào bảng sau khi đối chiếu gói (không ghim trước khi có gói).
- (designer 1, 05/12) → dev: đã vẽ riêng `vocab.characteristic` 4:3 (cùng lông vũ xanh lam, `bai1.mjs`, `content/images/own/da-dang-su-song/vi-sao-xep-nhom.vocab.characteristic.jpg` 1024×768), bỏ `same_as` trong `vi-sao-xep-nhom.json`; `images fetch` file đó 0 lỗi, `images check content/images/scientist/da-dang-su-song` trên repo: lệch khung 0 · image_small 0 · image_reused 0.
- (dev 05/12, pipeline 2) chạy chung với SK-117 lô 1–2, sau khi content-editor sửa cảnh báo bài 2, 6, 7, 8:
  - `validate content/scientist/da-dang-su-song`: 0 lỗi, 9 cảnh báo (`md_needs_check` và `format_not_rendered` đã biết, `build` dùng `--min-app-version 0.4.0`); `import` 9 JSON. `images check` 8 file chọn ảnh: lệch khung 0 · image_small 0 · image_reused 0.
  - TTS EN bài 2, 6, 7, 8: 3 clip mới (bài 2, 7, 8 mỗi bài 1). TTS VI `--no-review`: bài 2: 0, bài 6: 0, **bài 7: 1 clip mới**, **bài 8: 0** (chữ đổi ở bài 8 trùng clip đã có). Cờ máy nghe gom ở `content/.build/tts/vi-asr-flags-sk107-sk117.md` (bản trước `vi-asr-flags-sk107.md` vẫn giữ); các câu "Pan te ra", "Chồn ô lin ghi tô", "vảy" / "lông mao" còn cờ kiểu Whisper nghe "vẫy" / "mau", không đổi.
  - `build` lần đầu báo 2 lỗi "đổi nguồn hoặc giấy phép sau lần fetch trước" ở `vi-sao-xep-nhom.json` `read_p1` (và `q4` `same_as`). Nguyên nhân: ảnh *Sea fans coral reef Pagan 2022* dùng chung với 9 chỗ khác (*Âm thanh dưới nước*, *Hô hấp* 01 và 04, *Sinh vật sống ở đâu* 04, 06, 07, *Biển và đại dương*, *Đồng cỏ xavan*…), file SK-107 ghi `title` "Sea fans coral reef Pagan 2022" còn mọi chỗ khác ghi "Sea fans on a coral reef"; cache ảnh giữ một bản credit theo sha nên fetch file nào thì file kia lệch. **Quyết định dev:** sửa đúng một trường `title` trong `content/images/scientist/da-dang-su-song/vi-sao-xep-nhom.json` thành "Sea fans on a coral reef" (khớp 9 chỗ, cùng nguồn, cùng giấy phép PD) và fetch lại 9 file chọn ảnh kia (0 lỗi, không file nào đổi nội dung). → designer: ảnh dùng lại nhớ chép nguyên `title` của mục gốc.
  - Gói chung `content_version` **44778bfee12d**: `da-dang-su-song` vào gói mới, `version` **0d9eb7cd636d** (8 bài). Số liệu cả gói, check-pack: xem SK-117 Thảo luận `dev (05/12) lô 1–2`.
- (designer 2, 05/12, lỗi tester 1) → dev, tester: bài 4 `learn.read.read_p5` (2 chỗ dùng: `read_p5` và `vocab` `non_flowering`) thay tranh Levitan bằng ảnh chụp *Close-Knit (1)* của Nicholas_T (Flickr 9499807178, CC BY 2.0, đã mở trang gốc): rừng thông trắng, dương xỉ dày dưới gốc, thảm lá thông; phóng 4 góc không chữ, chữ ký, watermark hay người; 1024×683 cùng khung 3:2. Alt giữ nguyên (ảnh khớp "Green ferns growing under tall pine trees"). `images fetch` file đó 1 tải mới, 0 lỗi; `images check content/images/scientist/da-dang-su-song`: lệch khung 0 · image_small 0 · image_reused 0. Chờ build kèm SK-108.

## Kết quả designer bài 1–4 (05/12)
- 65 hình giấy cắt (bài 1: 26, bài 2: 17, bài 3: 14, bài 4: 8); mã `design/illustrations/da-dang-su-song/{kit14,bai1,bai2,bai3,bai4}.mjs`, SVG ở `svg/`, JPEG ở `content/images/own/da-dang-su-song/`. `kit14.mjs` dùng chung với designer 2.
- 94 ảnh thật (19 · 22 · 25 · 28) (CC0, PD, CC BY; không BY-SA), đã mở trang gốc, xem góc ảnh không chữ hay watermark; ảnh dùng lại chép nguyên credit. File chọn ảnh: `content/images/scientist/da-dang-su-song/{vi-sao-xep-nhom,dong-vat-co-xuong-song,dong-vat-khong-xuong-song,xep-nhom-thuc-vat}.json`.
- `images fetch` 4 file: 0 lỗi. `.md` chưa có id nên `images check` chạy trên bản chép đã `ids` (thư mục tạm): cả 4 file lệch khung 0 · image_small 0 · image_reused 0. Dev chạy `ids` xong thì check lại trên repo.

## Kết quả designer bài 5–8 (05/12)

- File chọn ảnh: `content/images/scientist/da-dang-su-song/{vi-sinh-vat,xep-nhom-vi-sinh-vat,khoa-phan-loai,tim-loai-moi}.json`, đủ 45/49/62/50 khoá.
- 22 ảnh Commons (CC0, PD, CC BY; đã mở trang gốc; credit lấy đúng như `images fetch` kiểm). Ảnh hiển vi: E. coli NIAID, tảo silic NOAA (crop bỏ thước "50 µm"), khác ảnh tảo silic của *Đại dương*. Tuyết dưa hấu, rồng biển lá, olinguito (CC0) dùng ảnh thật; sao la, mang lớn vẽ giấy cắt.
- 145 hình giấy cắt: `design/illustrations/da-dang-su-song/bai5.mjs`…`bai8.mjs`, mảnh riêng ở `kit58.mjs` (import kit14, không đổi chữ ký kit14); JPEG ở `content/images/own/da-dang-su-song/<slug>.<khoá>.jpg`.
- Mượn hình đúng như B ghi: bài 6 w2 ← bài 5 read_p2; bài 7 w2 ← bài 6 arrange_decompose; bài 8 w1 ← bài 7 read_p4, w2 ← bài 5 read_p5.
- `images fetch` từng file: 0 lỗi. `images check` (trên bản sao đã chạy `ids`, vì bài thật còn `id:` trống nên check bỏ qua): lệch khung 0, image_small 0, image_reused 0 cả bốn bài.
- Lưu ý dev/designer 1: chạy `images fetch` song song hai file làm mất mục trong `content/.images/index.json` (ghi đè); đã fetch lại khi máy rảnh.

## Tester (05/12, vòng 1)

Kết luận: **chưa đạt tiêu chí 3 (hình), không commit SK-107 lượt này.** Mọi bộ máy và pipeline đều xanh; chặn ở **một hình sai loại** và **một alt lệch ảnh**, cả hai sửa ở vùng designer / content-editor. Gói `44778bfee12d`. Một máy iPhone 16 `3E0435D8…`, một lượt chung với SK-116 và SK-117, `simctl shutdown` sau khi xong. Swap trống trước lượt 1,57 GB.

### Tiêu chí nghiệm thu

- [x] **8/8 bài, tên khớp, có `lesson_id`.** Đối chiếu máy: 8 `lesson_id` trong `content/syllabus.json` trỏ đúng `id:` của 8 file bài cùng số; `content-schema` `npm test` **225/225 đạt** (tester sửa `test/syllabus.test.mjs` dòng 426 — câu ghim "chỉ bài 4 chủ đề 1 có lesson_id" sai từ SK-102 — thành luật "mỗi `lesson_id` trỏ đúng file bài cùng số").
- [x] **`validate --min-app-version 0.4.0 --topic-summary` 0 lỗi.** 9 file · **0 lỗi** · 9 cảnh báo (toàn `md_needs_check`). Lộ trình trong bài trùng khít lộ trình: axis · row · cycle · axis · stack · cycle · stack · axis (4 dạng), bậc 1·1·2·2·2·2·2·4, bài 8 capstone bậc 4; dãy Quiz trùng bài liền trước **0 cặp**; **0 cảnh báo cấp chủ đề** (không có `experiment_topic_count`). 0 cảnh báo `arrange_label_long` / `play_message_long`.
- [ ] **Hình: CC0/PD/CC BY, không AI, không chữ trong ảnh — CHƯA ĐẠT, xem lỗi 1 và 2.** Giấy phép đọc máy 116 mục: CC BY 2.0 32, PD 30, CC0 28, CC BY 4.0 15, CC BY 3.0 9, CC BY 2.5 1, CC BY 3.0 us 1 — **0 mục BY-SA / NC / ND**. `image_small` 0, `image_reused` 0 (dev). Xem mắt **28 ảnh thật** (cả 16 ảnh bài 5–6, gồm toàn bộ ảnh hiển vi) + mẫu bài 1–4, 7–8.
- [x] **Clip EN + VI đủ; `check-pack` exit 0, ảnh lỗi 0.** `check-pack`: **exit 0 · OK** — 48859 file khớp manifest, en 21880 / vi 22285 hash, thiếu file 0, **ảnh 4663 kiểm · lỗi 0** (36 phút 46). Pack của chủ đề: `0d9eb7cd636d`, 8 bài, 2058 chỗ dùng audio / 1877 hash, 0 `brief`.
- [x] **Thí nghiệm an toàn (2/8 bài).** Bài 1 "Sort your leaves" (`leaf`, `paper`, `pencil`), bài 7 "Build a seed key" (`seeds`, `plate`, `paper`, `pencil`): không lửa, dao, nước nóng, hoá chất, không nếm/ngửi/ăn, không nuôi vi sinh vật; bài 7 có dòng `safety` "Never put seeds in your mouth, nose or ears".
- [x] **Luật vi sinh vật bài 5–6.** Đọc cả hai bài: không rửa tay, vệ sinh, bảo quản thức ăn, thuốc, kháng sinh, cách lây; **không có chữ "virus"** trong chữ trẻ đọc; đúng một câu mức sinh học ở đoạn 5 bài 6 ("Only a few kinds … multiply inside a plant or animal"). Kính hiển vi chỉ một câu đoạn 2 + một từ vựng. Ảnh hiển vi (E. coli NIAID CC BY 2.0, tảo silic PD, phù du NOAA CC BY 2.0, tuyết dưa hấu CC BY 2.0): phóng bốn góc — **không thước đo, không chữ, không watermark, không mẫu bệnh phẩm**; `credit.title` không mang tên bệnh.
- [x] **Nhãn thẻ Chơi trong EN ≤ 18 / VI ≤ 17.** 45 nhãn thẻ và ô của 8 bài: dài nhất EN 18 (`arrange_bottlenose` "Bottlenose dolphin", `arrange_decompose` "Mould and bacteria", ô `arrange_s3` "Grows in one spot?"), VI 17. Quét cả gói trên iPhone 16: **0 nhãn cắt** ở chủ đề này. Ảnh `sk107-l7-02-play`, `sk107-l8-02-play`: không "…".
- [x] **iPhone 16: chủ đề mở, 8 bài đúng thứ tự, 2 bài chơi trọn.** `SK107ScientistTopic6UITests` **3/3 đạt**: 8 bài đúng thứ tự, thí nghiệm ở bài [1, 7]; bài 7 (stack, `seeds, plate, paper, pencil`) và bài 8 (capstone axis) chơi tới Thưởng. `ContentPackTests` 15/15 (≥ 31 chủ đề / ≥ 218 bài, `da-dang-su-song` = 8), `InfoPlistTests` + `MaterialIconTests` 15/15 (chuỗi `collectible.set.variety_of_life`, 5 vật liệu). `KeyPointPicturesTests` **xanh** với 7 dòng mới của chủ đề.

### Lỗi

**1. Bài 4 `learn.read.read_p5` dùng một bức tranh sơn dầu có chữ ký hoạ sĩ, trong khi brief đòi ảnh chụp không chữ** (`content/images/scientist/da-dang-su-song/xep-nhom-thuc-vat.json:99–104`, brief ở `content/scientist/da-dang-su-song/04-xep-nhom-thuc-vat.md:199`)
- Tái hiện: mở asset của khoá `learn.read.read_p5` trong gói (`content/.build/pack/assets/94e3ae1c8eae…jpg`) hay trang nguồn Commons *Fern in forest by I. Levitan (1895, N. Novgorod)*.
- Mong đợi (brief + tiêu chí 3): "[ảnh] Một khoảng rừng thông, dưới gốc thông mọc dày dương xỉ xanh… Không người, không đường mòn có biển, **không chữ**".
- Thực tế: ảnh chụp **một bức tranh sơn dầu năm 1895** trong bảo tàng — thấy nét cọ, mép khung ở đáy ảnh và **chữ ký hoạ sĩ ở góc dưới bên trái**. Không phải ảnh thật (chính sách hình: ảnh thật CC0/PD/CC BY), và chữ ký là chữ trong ảnh. Dùng **2 chỗ**: `read_p5` và mục dùng lại ở dòng 622 (`vocab` `non_flowering`).
- Đề nghị → designer: thay bằng ảnh chụp dương xỉ dưới tán thông (NPS / USFS / Commons CC0, CC BY), giữ nguyên khoá và `alt`; đi cùng lượt build kế (SK-108) để khỏi build lại gói riêng.

**2. Bài 4 `q1.q1_mango`: alt nói xoài xanh, ảnh là xoài tím sẫm** (`content/scientist/da-dang-su-song/04-xep-nhom-thuc-vat.md:325–326`, ảnh *CSIRO ScienceImage 2310 Mangoes on the Tree*, CC BY 3.0)
- Mong đợi: brief "chùm quả **xanh** treo giữa lá", `alt.en` "Green mangoes hanging among the leaves".
- Thực tế: ba quả xoài **tím sẫm/đỏ nâu** trên cành. VoiceOver sẽ đọc sai màu quả bé đang nhìn; ảnh dùng chung với chủ đề khác nên sửa `alt` phải sửa mọi chỗ dùng.
- Đề nghị → content-editor + designer: đổi `alt` thành "Ripe mangoes hanging among the leaves" (và `alt.vi` theo), hoặc đổi ảnh sang xoài xanh; sửa cả brief.

### Góp ý (không chặn)

- Ảnh `read_p2` bài 5 dùng *E. coli* (NIAID): đúng giấy phép và không mang tên bệnh, nhưng ghi chú của bài ưu tiên vi khuẩn đất (*Bacillus subtilis*). Nếu tìm được ảnh SEM vi khuẩn đất CC0/PD thì hợp ý bài hơn; không bắt buộc.
- Ảnh tuyết dưa hấu (thẻ thưởng bài 5) đỏ khá đậm, nhìn thoáng dễ liên tưởng vết máu; `alt` đã nói rõ "pink snow … tiny algae", nên chỉ ghi nhận.
- Ảnh ao tảo (bài 5 `q5`) có đường dây điện ở mép trên và một sàn gỗ nhỏ bên phải; không vi phạm luật nào, chỉ hơi nhiễu nền.

### Vòng kế

Lỗi 1 → **designer** (đổi ảnh `read_p5`), lỗi 2 → **content-editor** (alt/brief `q1_mango`, mọi chỗ dùng chung). Sửa xong thì dev chạy lại `images fetch` + `images check` + build kèm lượt SK-108, tester kiểm lại đúng hai chỗ này rồi commit SK-107. Các file app của SK-107 (`SK107ScientistTopic6UITests`, `Localizable.xcstrings`, `InfoPlistTests`, `MaterialIconTests`, `ContentPackTests`) và `tools/content-cli/src/normalize/vi.ts` giữ nguyên, chưa commit cùng lý do.

## Tester (05/12, vòng 2 — lượt tự chạy 9)

Kết luận: **đạt, đã commit SK-107.** Chỉ kiểm hai chỗ chặn của vòng 1 cộng chạy lại bộ app trên gói mới. Gói `cc7854f05ce4` (32 chủ đề / 225 bài), chủ đề này `1c7e291e031e`. Một máy iPhone 16 `3E0435D8…`, **một lượt**, không chạy lại; `xcrun simctl shutdown` sau khi xong; iPhone 16 Pro của Duy để nguyên (không đụng). Swap trống trước lượt **0,97 GB** (`vm.swapusage: free = 993.12M`). Phiên này không có tool điều khiển simulator nên không bấm VOLUME_DOWN; tắt tiếng bằng `TEST_RUNNER_SK_MUTE_AUDIO=1` + `SKApp.make()`.

### Hai lỗi vòng 1 — đã hết

1. **Bài 4 `learn.read.read_p5` (tranh sơn dầu có chữ ký) → đã thay.** Ảnh mới trong gói là *Close-Knit (1)* của Nicholas_T (Flickr 9499807178, **CC BY 2.0**, 1024×683): **ảnh chụp thật** rừng thông, dương xỉ dày dưới gốc, thảm lá kim; xem toàn khung và phóng góc dưới: **không chữ, không chữ ký, không watermark, không người, không mép khung tranh**. Gói trỏ đúng asset `76b60ebe…` ở **cả hai chỗ** dùng (`/learn/0/paragraphs/4/image` và `/vocab/0/image`), alt giữ "Green ferns growing under tall pine trees" · "Dương xỉ xanh mọc dưới những cây thông cao" — khớp ảnh.
2. **Bài 4 `q1.q1_mango` alt lệch ảnh → đã sửa.** Ảnh vẫn là *CSIRO ScienceImage 2310* (CC BY 3.0, ba quả xoài chín tím sẫm treo giữa lá xanh); alt nay "Ripe mangoes hanging among green leaves" · "Những quả xoài chín treo giữa lá xanh" — **không nói màu quả**, khớp ảnh. Đối chiếu máy: **cả 6 chỗ dùng ảnh này** trong repo (`da-dang-su-song/04`, `cay-song-the-nao/03` hai chỗ, `cay-song-the-nao/06`, `cay-song-the-nao/08`, `bao-ve-thien-nhien/01`, `/04`) đều cùng một câu alt, không chỗ nào còn "Green mangoes".

### Bộ đã chạy (một lượt chung với SK-108 và SK-116)

| Bộ | Kết quả |
| --- | --- |
| `SK107ScientistTopic6UITests` | **3/3 đạt** (8 bài đúng thứ tự, thí nghiệm ở bài [1, 7], bài 7 `stack` và bài 8 capstone `axis` chơi tới Thưởng) |
| `ContentKitTests/ContentPackTests` | **15/15 đạt** (sàn ≥ 32 chủ đề / ≥ 225 bài; `da-dang-su-song` = 8) |
| `ScienceKidsTests` (InfoPlist + MaterialIcon) | **17/17 đạt** (có `collectible.set.variety_of_life`, 5 vật liệu) |
| `validate content/scientist/da-dang-su-song` | 0 lỗi (kèm trong lượt `validate` cả `content/`) |
| Gói: asset của chủ đề | 1877 audio + 328 ảnh, **thiếu 0**, `brief` lọt gói **0**, mọi khối audio có đủ `en` và `vi` |

### Góp ý (không chặn, giữ từ vòng 1)

- Ảnh `read_p2` bài 5 vẫn là *E. coli* (NIAID) thay vì vi khuẩn đất; ảnh tuyết dưa hấu đỏ đậm; ảnh ao tảo bài 5 `q5` có dây điện ở mép trên. Không vi phạm luật nào.
- `images check` lượt này không chạy lại cho chủ đề (dev đã chạy sau khi đổi ảnh: lệch khung 0 · small 0 · reused 0); tester chỉ đối chiếu gói.
