---
id: d44ea8c9-6060-4a83-bdcc-76c4c8d4676a
slug: da-dang-su-song
age_group: scientist
order: 6
strand: plants_animals
level: 4
difficulty:
  abstraction: 2
  prior_knowledge: 3
  misconception: 2
  vocabulary: 3
  science_skill: 2
prerequisites: []
is_free: false
oak_unit_ref: why-we-group-and-classify-living-things
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: Variety of life: classifying living things
vi: Đa dạng sự sống: phân loại sinh vật
> Tên theo `syllabus.md` mục 5, Scientist #8 (#8 là mã chủ đề; thứ tự học là 6, pm chốt 02/12 ở SK-100); khớp `syllabus.json` khoá `why-we-group-and-classify-living-things`. Slug rút gọn `da-dang-su-song`.

## Câu hỏi lớn
en: How do scientists sort millions of different living things?
vi: Các nhà khoa học xếp hàng triệu loài sinh vật thành nhóm thế nào?
> Giữ nguyên câu của SK-100. Bài 1 trả lời "vì sao" và "theo gì" (đặc điểm kiểm tra được, nhóm lớn chia thành nhóm nhỏ); bài 2, 3 cho động vật (có và không có xương sống); bài 4 cho thực vật (có hoa, không có hoa; hạt hay bào tử); bài 5, 6 cho vi sinh vật; bài 7 cách dùng khoá có hay không cho mọi nhóm; bài 8 (capstone) vẫn còn loài chưa ai biết, tìm và đặt tên loài mới. Câu hỏi mở bài 8 nên trả lời lại câu này.

## Misconceptions

> Chín key, nháp AI, `id` trống cho dev chạy `ids` (SK-107). Bốn key đầu của bài 1–4 (người A, 04/12). Năm key sau của bài 5–8 (người B, 05/12): `microbes_not_alive` (bài 5), `fungi_are_plants` và `all_microbes_harmful` (bài 6), `only_one_key` (bài 7), `all_species_known` (bài 8). Mỗi bài có đúng một câu q6 lời Na bắt ý sai; riêng `fungi_are_plants` bắt ở câu q3 `true_false` bài 6, không phải lời Na.
> Không có nội dung dậy thì; `sensitive: false`. Luật riêng của hai bài vi sinh vật ở mục Ghi chú › An toàn.

### flying_animals_one_group
id: b5570d8e-6bdb-445e-8bd0-e4e145fd596a
statement.en: Bats, birds and bees can all fly, so they belong in one group.
statement.vi: Dơi, chim và ong đều biết bay, nên chúng thuộc cùng một nhóm.
correction.en: Scientists group living things by body characteristics, not by one skill. A bat is a mammal, and a bee is an insect.
correction.vi: Các nhà khoa học xếp nhóm sinh vật theo đặc điểm cơ thể, không theo một việc chúng làm được. Dơi là thú, còn ong là côn trùng.
> [CẦN KIỂM] Dơi (bộ Dơi, lớp Thú), chim (lớp Chim), ong (lớp Côn trùng) bay bằng ba kiểu cánh khác nhau: màng da căng giữa các ngón tay, lông vũ trên chi trước, cánh mỏng không có xương. Nguồn (chưa mở): Natural History Museum (London), "How did flight evolve?"; Encyclopaedia Britannica, "Flight (animal locomotion)". Ý sai sinh ra vì trẻ quen xếp con vật theo việc làm (bay, bơi, bò) ở Explorer *Gọi tên và nhóm động vật* bài 5.
note: Bài 1 (đoạn ba bác; Dừng lại nghĩ sau đoạn hai; câu q6 lời Na). Thêm 04/12 cho SK-107, nháp AI.

### whales_are_fish
id: c6c91265-2b6e-42c8-9569-1721ba54a778
statement.en: A whale lives in the sea and swims with fins, so it is a fish.
statement.vi: Cá voi sống ở biển và bơi bằng vây, nên cá voi là cá.
correction.en: Whales and dolphins breathe air with lungs and feed their young milk. They are mammals.
correction.vi: Cá voi và cá heo thở không khí bằng phổi và nuôi con bằng sữa. Chúng là thú.
> [CẦN KIỂM] Cá voi, cá heo (bộ Cá voi) là thú: thở bằng phổi qua lỗ thở, con non bú sữa, con non mới sinh có vài sợi lông quanh mõm. Nguồn (chưa mở): NOAA Fisheries, "Bottlenose dolphin"; Natural History Museum (London), "Are whales fish?". Ý sai sinh ra vì tên tiếng Việt có chữ "cá" và vì con vật sống ở biển, có vây.
note: Bài 2 (đoạn bốn bác; Dừng lại nghĩ sau đoạn ba; Chơi `row` thu hẹp tới cá heo; câu q6 lời Na). Thêm 04/12 cho SK-107, nháp AI.

### spiders_are_insects
id: 81e848b5-47be-4390-962c-123c75a1c2ec
statement.en: A spider is an insect, because it is small and has no backbone.
statement.vi: Nhện là côn trùng, vì nhện nhỏ và không có xương sống.
correction.en: A spider has eight legs and two body parts. Insects have six legs and three body parts. Spiders are arachnids.
correction.vi: Nhện có tám chân và hai phần cơ thể. Côn trùng có sáu chân và ba phần cơ thể. Nhện thuộc lớp hình nhện.
> [CẦN KIỂM] Lớp hình nhện (Arachnida): tám chân, cơ thể hai phần (đầu ngực, bụng), không có râu, không có cánh; gồm nhện, bọ cạp, ve, bét, nhện chân dài (harvestman). Côn trùng: sáu chân, ba phần (đầu, ngực, bụng), có râu. Nguồn (chưa mở): Australian Museum, "Spiders"; Natural History Museum (London), "What is an arachnid?". Ý sai sinh ra vì trẻ gọi chung mọi con vật nhỏ nhiều chân là "côn trùng", "bọ".
note: Bài 3 (đoạn hai, năm bác; câu q2, q3; câu q6 lời Na). Thêm 04/12 cho SK-107, nháp AI.

### every_plant_has_flowers
id: 3a71a047-0075-43b9-8598-42210a0b3558
statement.en: Every plant grows flowers. Some just have not bloomed yet.
statement.vi: Cây nào cũng ra hoa. Có cây chỉ là chưa tới lúc nở.
correction.en: Mosses, ferns and conifers never grow flowers. Mosses and ferns spread by spores, and conifers make seeds in cones.
correction.vi: Rêu, dương xỉ và cây lá kim không bao giờ ra hoa. Rêu và dương xỉ phát tán nhờ bào tử, còn cây lá kim tạo hạt trong nón.
> [CẦN KIỂM] Thực vật không có hoa: rêu (Bryophyta), dương xỉ (Pteridophyta) sinh sản bằng bào tử; cây hạt trần (thông, tùng, bách) có hạt trong nón, không có hoa, không có quả thật. Nguồn (chưa mở): Royal Botanic Gardens Kew, "Ferns and lycophytes"; Encyclopaedia Britannica, "Gymnosperm". Ý sai sinh ra vì trẻ học "cây có hoa: rễ, thân, lá, hoa" ở Explorer *Cây quanh em* bài 4 như mẫu chung của mọi cây.
note: Bài 4 (đoạn hai, ba, bốn bác; Chơi `axis`; câu q4, q5; câu q6 lời Na). Thêm 04/12 cho SK-107, nháp AI.

### microbes_not_alive
id: 54280a3f-e967-4c4b-8f1e-e39e31903120
statement.en: Microorganisms are far too tiny to be real living things.
statement.vi: Vi sinh vật nhỏ quá, không thể là sinh vật sống thật.
correction.en: Microorganisms feed, grow and reproduce, like all living things. Many also move, sense food and give out waste.
correction.vi: Vi sinh vật ăn, lớn lên và sinh sản, giống mọi sinh vật. Nhiều loài còn di chuyển, nhận biết thức ăn và thải chất thải.
> [CẦN KIỂM] Vi khuẩn, nấm men, tảo đơn bào là tế bào sống: hấp thụ chất dinh dưỡng, lớn lên, phân đôi hay nảy chồi; nhiều vi khuẩn bơi nhờ roi về phía thức ăn. Nguồn (chưa mở): Microbiology Society, "Microbes: what are they?"; Encyclopaedia Britannica, "Bacteria". Ý sai sinh ra vì trẻ gắn "sống" với thứ thấy được, cử động được bằng mắt thường.
note: Bài 5 (đoạn ba, bốn bác; câu q4, q5; câu q6 lời Na). Thêm 05/12 cho SK-107 (người B), nháp AI.

### fungi_are_plants
id: 26d091ad-0eea-4d0d-a2a5-57618f048ad1
statement.en: The green mould on a fallen orange is a tiny plant.
statement.vi: Lớp mốc xanh trên quả cam rụng là một cái cây tí hon.
correction.en: Mould is a fungus. Fungi cannot make food from sunlight; they feed on other things.
correction.vi: Nấm mốc là nấm. Nấm không dùng ánh nắng làm ra thức ăn; nấm ăn những thứ khác.
> [CẦN KIỂM] Nấm không có diệp lục, không quang hợp, hấp thụ chất dinh dưỡng từ xác sinh vật hay vật chủ; nấm là giới riêng, gần động vật hơn thực vật. Nguồn (chưa mở): Encyclopaedia Britannica, "Fungus"; Royal Botanic Gardens Kew, "State of the World's Plants and Fungi". Ý sai sinh ra vì mốc có màu xanh, mọc yên một chỗ, và nấm mũ trông như cây con.
note: Bài 6 (đoạn một, bốn bác; câu q1; câu q3 `true_false` không phải lời Na). Thêm 05/12 cho SK-107 (người B), nháp AI.

### all_microbes_harmful
id: f26db159-90d2-40fa-903d-e00c5fb8e7d4
statement.en: Every microorganism harms the living things around it.
statement.vi: Vi sinh vật nào cũng làm hại những sinh vật quanh nó.
correction.en: Only a few kinds cause harm. Most are harmless, and many are helpful: they recycle dead things and make oxygen.
correction.vi: Chỉ ít loài gây hại. Phần lớn vô hại, nhiều loài có ích: chúng tái chế xác sinh vật và làm ra khí ô-xi.
> [CẦN KIỂM] Phần lớn vi sinh vật vô hại hay có ích; chỉ một phần nhỏ sống trong sinh vật khác và làm hại nó. Nguồn (chưa mở): Microbiology Society, "Microbes and disease"; American Society for Microbiology, "Microbes are everywhere". Giữ mức sinh học (An toàn): không ví dụ bệnh người, không rửa tay, không thuốc. Ý sai sinh ra vì trẻ nghe "vi khuẩn" gần như chỉ trong lời dặn giữ vệ sinh.
note: Bài 6 (đoạn hai, ba, năm bác; câu q4; câu q6 lời Na). Thêm 05/12 cho SK-107 (người B), nháp AI.

### only_one_key
id: 7813ec37-291d-4b35-bb08-cb077781f3a0
statement.en: There is only one correct key for any group of living things.
statement.vi: Mỗi nhóm sinh vật chỉ có đúng một khoá phân loại đúng.
correction.en: Different keys can sort the same group, as long as each question uses clear, observable features.
correction.vi: Nhiều khoá khác nhau có thể xếp cùng một nhóm, miễn mỗi câu hỏi dùng đặc điểm rõ ràng, quan sát được.
> [CẦN KIỂM] Khoá hai nhánh có thể dựng theo nhiều thứ tự đặc điểm; khoá tốt là khoá mà người khác dùng lại được cho cùng kết quả. Nguồn (chưa mở): Field Studies Council, "Identification keys"; Encyclopaedia Britannica, "Dichotomous key". Ý sai sinh ra vì trẻ quen bài tập chỉ có một đáp án đúng.
note: Bài 7 (đoạn năm bác; thí nghiệm "Build a seed key"; câu q2; câu q6 lời Na). Thêm 05/12 cho SK-107 (người B), nháp AI.

### all_species_known
id: 564a5cef-3479-43e4-8967-c780a725c184
statement.en: Scientists have already found and named every kind of living thing.
statement.vi: Các nhà khoa học đã tìm ra và đặt tên mọi loài sinh vật rồi.
correction.en: Thousands of new species are named every year, and many more are still waiting to be found.
correction.vi: Mỗi năm có hàng nghìn loài mới được đặt tên, và còn rất nhiều loài chờ được tìm ra.
> [CẦN KIỂM] Khoảng hai triệu loài đã được mô tả; ước tính tổng số loài lớn hơn nhiều lần. Nguồn (chưa mở): Mora và cộng sự (2011), PLOS Biology; SUNY ESF, "State of Observed Species". Ý sai sinh ra vì trẻ thấy sách, phim tài liệu gọi tên mọi con vật quen thuộc.
note: Bài 8 (đoạn một, hai bác; câu q1; câu q6 lời Na). Thêm 05/12 cho SK-107 (người B), nháp AI.

## Lộ trình

> Nháp content-editor 04/12 (SK-107, người A soạn bài 1–4, người B bài 5–8). Cả tám khối khớp bài thật (khối 05–08 sửa theo bài của B ngày 05/12). Luật giữ: hai bài liền nhau không cùng dạng Chơi, dãy format sáu câu không lặp y hệt bài liền trước, bậc không giảm, bài 8 bậc 4 `capstone: true`.
> Mạch ý: vì sao xếp nhóm, xếp theo đặc điểm kiểm tra được, nhóm lớn chia thành nhóm nhỏ (bài 1) → năm nhóm động vật có xương sống, xem nhiều đặc điểm cùng lúc (bài 2) → phần lớn loài động vật không có xương sống; bộ xương ngoài, lột xác; nhóm theo chân, phần cơ thể, vỏ (bài 3) → thực vật có hoa và không có hoa; hạt trong quả, hạt trong nón, bào tử (bài 4) → vi sinh vật là sinh vật sống tí hon (bài 5) → ba nhóm vi sinh vật và việc của chúng trong tự nhiên (bài 6) → khoá phân loại có hay không cho mọi nhóm (bài 7) → loài mới vẫn đang được tìm ra và đặt tên (bài 8, capstone).
> Stage: bài 1 opener; bài 2 tới 6 core; bài 7 apply; bài 8 review, capstone.
> **Kỹ năng Scientist:** phân loại theo đặc điểm kiểm tra được (bài 1 Chơi, thí nghiệm, câu q2; bài 2 câu q5 "bằng chứng nào"; bài 4 câu q5); dùng nhiều đặc điểm cùng lúc (bài 2 đoạn bốn); xếp nhóm lồng nhau (bài 1 Chơi `axis`, bài 2 Chơi `row`, bài 8 Chơi `axis`); dùng bằng chứng để quyết một vật có sống không (bài 5); dựng và dùng khoá có hay không (bài 7 Chơi, thí nghiệm).
> **Dạng Chơi** (hai bài liền nhau không trùng; cả chủ đề ít nhất ba dạng): axis · row · cycle · axis · stack · cycle · stack · axis. Bốn dạng.
> **Bậc** (cột Scientist bảng bậc SK-081): bài 1, 2 bậc 1 (`axis`/`row` có ô mốc, không nhãn mũi tên, không số đo); bài 3 tới 7 bậc 2 (bài 3 `cycle` có mốc; bài 4 `axis` **không** mốc; bài 5 `stack` không mốc; bài 6 `cycle` có mốc; bài 7 `stack` không mốc, nhãn tầng là câu hỏi); bài 8 bậc 4, `capstone: true` (`axis` sáu ô, không mốc). Bậc không giảm.
> **Thí nghiệm** (hai trên tám bài): bài 1 "Sort your leaves" · "Xếp nhóm lá cây" (`leaf`, `paper`, `pencil`: nhặt tám lá rụng, xếp hai lần theo hai đặc điểm, so hai cách xếp); bài 7 "Build a seed key" · "Dựng khoá cho hạt khô" (`seeds`, `plate`, `paper`, `pencil`: dựng khoá có hay không cho bốn loại hạt khô, rồi người nhà chọn thầm một hạt và trả lời từng câu). Bài 2–6 và 8 **không** thí nghiệm (không bắt, nuôi, chạm con vật sống). Bài 5, 6 **không** thí nghiệm nuôi vi sinh vật, nuôi mốc, ủ men, ủ sữa chua (ticket SK-107, `_topic.md` Lệch Oak). Không lửa, dao, nước nóng, hoá chất; không nếm, ngửi, ăn; không bắt, nuôi động vật sống.
> **Format bắt buộc của chủ đề** (`single_choice`, `true_false`, `fill_blank_bank`, `order_sequence`): đã đủ ở bài 1–4 (bài 3 câu q3 `order_sequence`; câu Từ mới `fill_blank_bank` ở mọi bài 1–4). Bài 5–8 không bắt buộc thêm.
> Câu q5 `single_choice` DOK 3, câu q6 `true_false` lời Na (bắt ý sai) ở mọi bài 1–4. Dãy format sáu câu: bài 1 tf·sc·fbb·mc·sc·tf; bài 2 sc·tf·mc·fbb·sc·tf; bài 3 tf·fbb·os·sc·sc·tf; bài 4 sc·tf·fbb·mc·sc·tf; bài 5 tf·sc·fbb·mc·sc·tf; bài 6 sc·fbb·tf·mc·sc·tf; bài 7 tf·os·fbb·mc·sc·tf; bài 8 tf·fbb·os·sc·sc·tf. Không bài nào trùng dãy bài liền trước.
> `multi_choice`: bài 1 **hai** đáp án đúng, bài 2 **ba**, bài 4 **một**, bài 5 **hai**, bài 6 **ba**, bài 7 **một** (bài 3, 8 không có). Cả chủ đề: hai câu một đáp án, hai câu hai đáp án, hai câu ba đáp án; không số nào quá một nửa (SK-047).

### 01-vi-sao-xep-nhom
thinking_tool: spectrum
play: arrange_board/axis
q5: single_choice
q6: true_false
tier: 1
> Bậc 1 (soạn 04/12): Chơi `axis` năm ô "giống sư tử ít → nhiều" (cây xoài làm ô mốc → bọ cánh cứng → đại bàng → con chó → con hổ), bé đặt bốn thẻ, hai nhãn đầu trục, không số đo. Ý: hai sinh vật chung càng nhiều nhóm thì càng giống nhau. Khởi động w1 ôn Explorer *Gọi tên và nhóm động vật* bài 6, w2 ôn Explorer *Cây quanh em* bài 6. Từ core classify, characteristic, kingdom, fungus. Câu hỏi trục (09/12 SK-147) "Why do scientists put living things in groups?". Misconception `flying_animals_one_group`; `multi_choice` hai đáp án đúng. **Thí nghiệm duy nhất của bài 1–4:** "Sort your leaves". Thẻ thưởng `okapi` (`rare`). Khớp bài thật.

### 02-dong-vat-co-xuong-song
thinking_tool: sequence
play: arrange_board/row
q5: single_choice
q6: true_false
tier: 1
> Bậc 1 (soạn 04/12): Chơi `row` năm ô "thu hẹp từ nhóm lớn tới một loài" (động vật làm ô mốc → có xương sống → thú → cá voi, cá heo → cá heo mũi chai), bé đặt bốn thẻ, không nhãn mũi tên. Năm nhóm có xương sống, hằng nhiệt, cá heo là thú. Khởi động w1 ôn Explorer *Gọi tên và nhóm động vật* bài 3, w2 ôn bài 1 chủ đề này. Từ core vertebrate, warm-blooded, moist, amphibian (SK-147 vòng 4 đổi `blowhole` thành `amphibian`; `reptile` nói không in đậm, K14 tính). Câu hỏi trục (09/12 SK-147) "How do scientists sort vertebrates into groups?". Misconception `whales_are_fish`; `multi_choice` ba đáp án đúng. Không thí nghiệm. Thẻ thưởng `whale_shark` (common). Khớp bài thật.

### 03-dong-vat-khong-xuong-song
thinking_tool: feedback_loop
play: arrange_board/cycle
q5: single_choice
q6: true_false
tier: 2
> Bậc 2 (soạn 04/12): Chơi `cycle` năm ô "cua lớn lên" (vỏ vừa khít làm ô mốc → vỏ chật dần → vỏ cũ nứt ra → cua chui ra → vỏ mới cứng lại → về ô đầu), bé đặt bốn thẻ, có hình nền, không nhãn mũi tên. G4: Explorer *Gọi tên và nhóm động vật* bài 7, 8 đã đếm chân côn trùng, nhện, cua và gọi tên thân mềm; bài này đào sâu: phần lớn loài động vật không có xương sống, bộ xương ngoài và lột xác, nhóm theo chân, phần cơ thể, vỏ. Câu q3 `order_sequence` xếp năm con vật theo số chân (giun đất → kiến → nhện → cua → bọ cuộn), khác chuỗi Chơi. Từ core invertebrate, exoskeleton, moult, arachnid (09/12 SK-147: bỏ extra `crustacean` và chữ `mollusc` để K14 không quá bốn; q2 đổi hai thẻ sai thành "shrimps", "mussels"; q4 đổi đáp án đúng, `version` 2: vòng 3 09/12 từ con rết sang con cua vì rết không có trong đoạn đọc). Câu hỏi trục "How do scientists sort invertebrates into groups?". Misconception `spiders_are_insects`. Không thí nghiệm, không bắt, nuôi con vật. Thẻ thưởng `coconut_crab` (common). Khớp bài thật.

### 04-xep-nhom-thuc-vat
thinking_tool: spectrum
play: arrange_board/axis
q5: single_choice
q6: true_false
tier: 2
> Bậc 2 (soạn 04/12): Chơi `axis` bốn ô **không ô mốc** "có rễ, hạt, hoa: không có cái nào → có đủ cả ba" (rêu → dương xỉ → cây thông → hoa hướng dương), bé đặt bốn thẻ, hai nhãn đầu trục, không số đo. Cây có hoa, cây không có hoa; hạt trong quả, hạt trong nón, bào tử. Khởi động w1 ôn Explorer *Cây quanh em* bài 4, w2 ôn Discoverer *Cây sống thế nào?* bài 1 (rêu không có rễ thật). Từ core non-flowering, cone, spore, frond (`conifer` đã là core Scientist *Khí hậu trên Trái Đất* bài 7, dùng không in đậm). Câu hỏi trục (09/12 SK-147) "How do scientists sort plants into groups?". Misconception `every_plant_has_flowers`; `multi_choice` **một** đáp án đúng. Không thí nghiệm. Thẻ thưởng `bristlecone_pine` (common). Khớp bài thật.

### 05-vi-sinh-vat
thinking_tool: layer
play: arrange_board/stack
q5: single_choice
q6: true_false
tier: 2
> Bậc 2 (người B soạn 04–05/12): Chơi `stack` năm tầng "phóng to dần", **không ô mốc**, không nhãn tầng (con bò → giun đất → bọ rùa → hạt cát → vi khuẩn; đổi 09/12 SK-147, bỏ nấm men và tảo vì là từ core bài 6), bé đặt năm thẻ, to nhất ở trên. Căn cứ xếp là đoạn hai (hàng trăm vi khuẩn xếp vừa ngang một hạt cát) và điều bé thấy hằng ngày. Vi sinh vật là sinh vật sống tí hon; bằng chứng chúng sống; chúng ở khắp nơi. Câu hỏi trục "Can something so tiny be alive?". Kính hiển vi chỉ một câu và một từ vựng (G2). Khởi động w1 ôn Discoverer *Đại dương* bài 8 (sinh vật tí hon trôi theo nước, không còn chữ "plankton" trong câu), w2 ôn Discoverer *Cây sống thế nào?* bài 3 (lá làm thức ăn). Từ core microorganism, bacteria, cell, microscope; không dạy yeast, alga ở bài này. Misconception `microbes_not_alive`; `multi_choice` hai đáp án đúng. Không thí nghiệm, không nuôi vi sinh vật. Thẻ thưởng `watermelon_snow` (common). Khớp bài thật.

### 06-xep-nhom-vi-sinh-vat
thinking_tool: feedback_loop
play: arrange_board/cycle
q5: single_choice
q6: true_false
tier: 2
> Bậc 2 (người B soạn 04–05/12): Chơi `cycle` năm ô "lá rụng quay về đất", **có ô mốc** ở ô một (lá trên cây làm ô mốc → lá rụng → mốc và vi khuẩn phân huỷ → đất màu mỡ hơn → rễ hút vào → về ô đầu), bé đặt bốn thẻ. Ba nhóm vi sinh vật (vi khuẩn, nấm tí hon, tảo tí hon); phân huỷ; tảo làm thức ăn và ô-xi; nấm không phải cây; chỉ ít loài gây bệnh, nói ở mức sinh học (một câu ở đoạn năm; lời Na và giải thích q6 dùng "harm", không dùng "germs"/"ill", SK-147 09/12). Câu hỏi trục "What do tiny living things do in nature?". "Tiny algae" không gộp vi khuẩn lam (pm 05/12). Khởi động w1 ôn Discoverer *Đá và đất* bằng `recall_from.lesson: da-va-dat/the-nao-la-dat-tot` (bài "Life in the soil", file số 10), w2 ôn bài 5. `fungus` là từ core bài 1, bài 6 dùng không in đậm. Từ core algae, decompose, mould, yeast. Hai misconception: `fungi_are_plants` (câu q3 `true_false`), `all_microbes_harmful` (câu q6 lời Na); `multi_choice` ba đáp án đúng. Không thí nghiệm ủ men, ủ sữa chua, nuôi mốc. Thẻ thưởng `lichen` (common). Khớp bài thật.

### 07-khoa-phan-loai
thinking_tool: layer
play: arrange_board/stack
q5: single_choice
q6: true_false
tier: 2
> Bậc 2 (người B soạn 04–05/12): Chơi `stack` năm tầng **không ô mốc**, nhãn tầng là câu hỏi có hay không; bé chạy khoá từ trên xuống, đặt mỗi sinh vật vào câu đầu tiên nó trả lời "có" (vi khuẩn "Too small to see?" → dương xỉ "Makes own food?" → nấm mũ "Grows in one spot?" → ếch "Has a backbone?" → nhện "Has eight legs?"). Năm sinh vật lấy từ năm nhóm của bài 2 tới 6. Chọn `stack` thay `row` của khung vì `row` không có nhãn ô, không hiện được câu hỏi của khoá (pm nhận 05/12); layout `tree` chưa có (SK-080). Khoá dùng cho mọi nhóm, câu hỏi về đặc điểm quan sát được, không đổi; nhiều khoá đều đúng. Câu hỏi trục "How can a few questions name any living thing?" (09/12 SK-147; q3 sai chọn từ Scientist: germinate, reproduce). Khởi động w1 ôn bài 2 (`vertebrate`), w2 ôn bài 6 (nấm men, nấm mốc là nấm), w3 ôn Explorer *Gọi tên và nhóm động vật* bài 7 (nhện tám chân). Từ core classification key, identify, split, observable; `arachnid` của bài 3 dùng không in đậm (vòng 2 SK-147: bỏ `crustacean`, bài 3 không còn dạy từ này). Misconception `only_one_key`; `multi_choice` một đáp án đúng. **Thí nghiệm** "Build a seed key" (`seeds`, `plate`, `paper`, `pencil`). Thẻ thưởng `leafy_seadragon` (common). Khớp bài thật.

### 08-tim-loai-moi
thinking_tool: spectrum
play: arrange_board/axis
q5: single_choice
q6: true_false
tier: 4
capstone: true
> Bậc 4, capstone (người B soạn 04–05/12): ráp hình lớn `axis` sáu ô **không ô mốc**, hai nhãn đầu trục "Biggest group" → "One species"; bé đặt sáu thẻ nhóm lồng nhau của sao la (sinh vật → động vật → có xương sống → thú → họ trâu bò → sao la), chuyển chuỗi của con hổ ở đoạn năm sang loài mới, có một tầng chưa học (họ). Nối hai mạch: động vật (bài 2, 3) với thực vật, nấm, vi sinh vật (bài 1, 4, 5, 6), cùng cách suy luận của bài 7. Không dùng `stack` của khung vì bài 7 là `stack` (pm nhận 05/12). Loài mới vẫn được tìm ra mỗi năm; so với họ hàng, mẫu vật; tên khoa học hai phần (hổ *Panthera tigris*, sư tử *Panthera leo*; giọng VI đọc phiên âm, pm 05/12). G2: không nêu tên nhà khoa học nào; G5: sao la, mang lớn đứng cạnh ếch tí hon ở Pa-pua Niu Ghi-nê; không bản đồ. Khởi động w1 ôn bài 7, w2 ôn bài 5, w3 ôn Explorer *Gọi tên và nhóm động vật* bài 2 (dơi là thú, nối `flying_animals_one_group`). Từ core specimen, scientific name, genus (09/12 SK-147 bỏ `relative` khỏi từ core, "relatives" là chữ thường). Câu hỏi trục (vòng 3, 09/12) "Have scientists found every kind of living thing yet?" (đoạn năm trả lời; trước đó "How do scientists find, check and name a new species?" không được đoạn cuối trả lời). Đoạn năm chuyển chuỗi hổ → họ mèo → thú → có xương sống rồi nói còn nhiều loài chưa ai biết. Misconception `all_species_known`; không `multi_choice`. Không thí nghiệm. Câu hỏi mở trả lời lại Câu hỏi lớn. Thẻ thưởng `olinguito` (`rare`, thẻ rare thứ hai). Khớp bài thật.

## Ghi chú

> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-100 (khung danh mục, 01/12/2026); SK-107 (soạn bài, 04/12/2026): người A soạn `_topic.md` và bài 1–4, người B bài 5–8.

### Danh sách bài (8)

| # | File | EN | VI | Nguồn | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| 1 | `01-vi-sao-xep-nhom` | Why do we group living things? | Vì sao xếp nhóm sinh vật? | Oak `comparing-characteristics-of-living-things`; Y4 *Living things and the environment* lesson 1 | Đặc điểm kiểm tra được, nhóm lồng nhau, ba giới quen thuộc; thí nghiệm xếp lá. Đã soạn 04/12 |
| 2 | `02-dong-vat-co-xuong-song` | Animals with backbones | Động vật có xương sống | Oak `how-and-why-we-group-animals`; Y4 lesson 2 | Năm nhóm, hằng nhiệt, cá heo là thú. `oak_lessons` ghi ở bài này. Đã soạn 04/12 |
| 3 | `03-dong-vat-khong-xuong-song` | Animals without backbones | Động vật không xương sống | Mới (một phần ý của `how-and-why-we-group-animals`) | `syllabus.json` để `oak_lessons: []` (tránh `syllabus_duplicate`); không đổi. Đã soạn 04/12 |
| 4 | `04-xep-nhom-thuc-vat` | Grouping plants | Xếp nhóm thực vật | Oak `how-and-why-we-group-plants`; Y4 lesson 3 | Có hoa, không có hoa; quả, nón, bào tử. Đã soạn 04/12 |
| 5 | `05-vi-sinh-vat` | Microorganisms: tiny living things | Vi sinh vật: những sinh vật tí hon | Oak `micro-organisms-are-living-things` [CẦN KIỂM slug] | **Mới thêm 02/12** (Duy "Giữ cả 2"). Người B soạn 04/12 |
| 6 | `06-xep-nhom-vi-sinh-vat` | Grouping microorganisms | Xếp nhóm vi sinh vật | Oak `grouping-micro-organisms` [CẦN KIỂM slug] | **Mới thêm 02/12.** Người B soạn 04/12 |
| 7 | `07-khoa-phan-loai` | Classification keys | Khoá phân loại: hỏi có hay không | Y4 *Living things and the environment* lesson 4 tới 7 | Khoá là cách suy luận, không coi là dụng cụ (G2); thí nghiệm khoá hạt khô. Người B soạn 04/12 |
| 8 | `08-tim-loai-moi` | Discovering new species | Tìm ra loài mới | Oak `discovering-and-naming-new-species` | Capstone; G2, G5. Người B soạn 05/12 |

> Tên EN/VI tám bài khớp từng chữ `syllabus.json` (đã kiểm 04/12). Người A giữ nguyên danh mục, thứ tự, tên; không có đề xuất đổi. Slug bài 5–8 trong bảng là slug dự kiến của khung SK-100; người B đổi slug thì sửa tên khối `###` ở Lộ trình theo.

### Ranh giới (G4: mỗi ý dạy một lần)

- **Explorer *Gọi tên và nhóm động vật*:** `mammal`, `milk`, `fur` (bài 2), `bird`, `reptile`, `feathers`, `scales`, `egg` (bài 3), `fish`, `amphibian`, `gills`, `tadpole` (bài 4), `herbivore`, `carnivore`, `omnivore` (bài 6), `backbone`, `insect`, `spider`, `crab`, `arthropod` (bài 7), `octopus`, `starfish`, `jellyfish`, `sea sponge`, `mollusc` (bài 8) là từ core. Chủ đề này dùng các từ đó **không in đậm**; đào sâu: chọn đặc điểm để xếp nhóm và nhóm lồng nhau (bài 1), năm nhóm có xương sống và hằng nhiệt (bài 2), bộ xương ngoài, lột xác, lớp hình nhện (bài 3). Explorer bài 7 đã đếm chân (sáu, tám, mười, rất nhiều): bài 3 không lấy đếm chân làm Chơi, chỉ dùng ở câu q3 để áp dụng.
- **Explorer *Cây quanh em*:** `flowering plant`, `flower`, `stem` (bài 4), `leaf`, `shape` (bài 6), `fern` (bài 7) là từ core. **Discoverer *Cây sống thế nào?*:** `moss` (bài 1), `pollen`, `pollination` (bài 5). **Scientist *Khí hậu trên Trái Đất* bài 7:** `conifer`. Bài 4 dùng các từ đó không in đậm; từ mới là non-flowering, cone, spore, frond.
- **Discoverer *Bảo vệ thiên nhiên* bài 3:** `species` đã là từ core; bài 1–4 dùng không in đậm (bài 8 của người B cũng vậy). **Discoverer *Đại dương*:** `skeleton` (bài 4), `plankton`, `magnify` (bài 8).
- **Scientist *Vòng đời và sinh sản* (học ngay trước):** `reproduce`, `offspring`, `marsupial` (bài 1), `metamorphosis` (bài 3), `embryo` (bài 6) đã là từ core; bài 2 nhắc thú mỏ vịt (đẻ trứng mà vẫn là thú) ở câu q5 bài 1, không dạy lại.
- **Scientist *Di truyền và thích nghi*, *Lịch sử Trái Đất và sự sống* (học sau):** chủ đề này **không** dạy tiến hoá, họ hàng theo thời gian, cây phát sinh; bài 4 xếp rêu → dương xỉ → thông → cây có hoa theo **số bộ phận**, không nói loài nào có trước.
- **Trong chủ đề:** `classify`, `characteristic`, `kingdom`, `fungus` là từ core bài 1; `vertebrate`, `warm-blooded`, `moist`, `amphibian` bài 2 (SK-147 vòng 4: bỏ `blowhole`; `reptile` nói không in đậm); `invertebrate`, `exoskeleton`, `moult`, `arachnid` bài 3 (09/12 SK-147: bỏ extra `crustacean`); `non-flowering`, `cone`, `spore`, `frond` bài 4; `microorganism`, `bacteria`, `cell`, `microscope` bài 5; `algae`, `decompose`, `mould`, `yeast` bài 6; `classification key`, `identify`, `split`, `observable` bài 7; `relative`, `specimen`, `scientific name`, `genus` bài 8. Bài sau dùng không in đậm.

### An toàn

- **Không bắt, nuôi, chạm con vật sống:** không câu nào rủ bé bắt nhện, cua, sâu, ốc để đếm chân, hay lật đá tìm con vật. Bài 3 chỉ đếm chân qua ảnh.
- **Thí nghiệm bài 1:** chỉ nhặt lá đã rụng (không bẻ cành, hái lá), có người lớn đi cùng ra ngoài; không đưa lá vào miệng; rửa tay sau khi xếp. Đồ trong `material_ids` (`leaf`, `paper`, `pencil`).
- **Con vật nguy hiểm:** bọ cạp, sứa, nhện chỉ nói đặc điểm cơ thể; không cảnh cắn, chích, không ảnh vết thương. Sứa: chữ "stinging arms" · "tua có thể chích" là đặc điểm, không kể chuyện bị chích.
- **Nấm:** bài 1 nói nấm sống nhờ lá mục, gỗ mục; không nói nấm nào ăn được, không rủ bé hái nấm. Ảnh nấm là ảnh nấm mọc trên khúc gỗ ngoài rừng.
- **Hai bài vi sinh vật (người B, luật ticket SK-107):** kiến thức tự nhiên; không bài vệ sinh, rửa tay, bảo quản thức ăn, thuốc; "một số gây bệnh" chỉ ở mức sinh học (sống và sinh sôi trong cơ thể sinh vật khác), không ảnh bệnh nhân, vết thương. Virus không dạy; nếu cần một câu thì `[CẦN KIỂM]` với người có chuyên môn. Kính hiển vi không là ý chính (G2).
- **Bài 8 (người B):** không xoay quanh một nhà khoa học (G2); sao la, mang lớn đứng cạnh loài mới ở nơi khác (G5). Bản đồ nơi tìm ra loài (nếu có) theo luật bản đồ của repo (nguồn nhà nước, có Hoàng Sa, Trường Sa); tốt nhất không dùng bản đồ.

### Quy ước hình

- **Ảnh thật trước:** Commons CC0, CC BY (không CC BY-SA), USFWS, NPS, NOAA, USDA (phạm vi công cộng khi trang gốc ghi do cơ quan đó tạo). Không ảnh AI, không rawpixel. Designer mở trang gốc từng ảnh; con vật, cây đúng loài (luật khung 10): rêu là rêu thật (không địa y), dương xỉ thấy rõ chấm bào tử khi brief cần, nhện chân dài (harvestman) không nhầm nhện.
- **Ảnh kính hiển vi (bài 5, 6):** chỉ từ nguồn PD/CC (CDC PHIL, NIH, Commons CC BY) như ticket ghi; không ảnh vết thương, bệnh nhân, mẫu bệnh phẩm; không chữ, thang đo, mũi tên in trên ảnh (cắt bỏ được thì cắt, không thì đổi ảnh hay vẽ giấy cắt).
- **Ảnh con vật:** con vật ngoài tự nhiên hay trang trại; không người làm chủ thể, không tay cầm con vật (nhất là nhện, cua, ốc), không lồng, bể kính có nhãn, biển chữ vườn thú. Không cảnh săn mồi, cắn, chích.
- **Giấy cắt style E (SK-107):** dùng cho sơ đồ nhóm lồng nhau (thẻ Chơi bài 2: mỗi thẻ là một chùm con vật nhỏ dần), ba giới (đoạn bốn bài 1), chuỗi lột xác của cua (Chơi bài 3, cùng một con cua, cùng nền), hạt và bào tử (đoạn năm bài 4), các bước thí nghiệm bài 1, lựa chọn trừu tượng (câu q2, q5 bài 1; câu q5 bài 2, 3, 4). Không mũi tên, không chữ, không số; nhóm lồng nhau thể hiện bằng số con vật ít dần, không vẽ vòng tròn lồng có nhãn.
- **Không sơ đồ tiến hoá, cây phát sinh:** không vẽ cây có cành nối các nhóm, không vẽ "thang" từ cá lên thú. Chơi bài 4 là bốn ảnh cây đứng riêng.
- **Bản đồ:** không bản đồ ở cả tám bài (bài 8 nói nơi tìm ra sao la bằng chữ, không vẽ bản đồ, không cờ).
- Một kệ Chơi, một câu quiz: một kiểu hình (cùng ảnh chụp hay cùng giấy cắt), kể cả hình câu hỏi bị ẩn. Đáp án đúng không là kiểu hình duy nhất.

### Thẻ thưởng

- Bộ thẻ mới `variety_of_life`, tên bộ "Variety of life cards" · "Thẻ đa dạng sự sống" (mẫu pm "… cards" · "Thẻ …"); ios-dev thêm khoá `collectible.set.variety_of_life`. Tám thẻ, mỗi bài một thẻ; `rare` tối đa hai cho cả chủ đề.
- Bài 1 `okapi` (`rare`, hươu đùi vằn: sọc như ngựa vằn mà là họ hàng hươu cao cổ), bài 2 `whale_shark` (common, cá lớn nhất), bài 3 `coconut_crab` (common, chân khớp trên cạn lớn nhất), bài 4 `bristlecone_pine` (common, cây lá kim già nhất), bài 5 `watermelon_snow` (common, tảo tí hon làm tuyết hồng), bài 6 `lichen` (common, nấm và tảo sống chung), bài 7 `leafy_seadragon` (common, rồng biển lá), bài 8 `olinguito` (`rare`, loài thú nằm nhầm tên trong bảo tàng). Hai thẻ `rare`: `okapi`, `olinguito`. `fact` thẻ không trùng `fact` hay câu đoạn đọc.

### Lệch Oak

- Ghép unit Y6 *Why we group and classify living things* với lesson 1 tới 7 của unit Y4 *Living things and the environment* (phân loại, khoá phân loại). Phần còn lại của unit Y4 thuộc Discoverer *Bảo vệ thiên nhiên*.
- Số lesson theo danh sách 13 lesson của unit ở `syllabus-lessons.md` mục 13 (7 bắt buộc: 1, 2, 3, 4, 5, 12, 13).
- **Hai lesson bắt buộc về vi sinh vật giữ đủ** (Duy chốt 02/12, `docs/cho-duy.md` mục 12): lesson 4, 5 thành bài 5, 6. Thứ tự Oak giữ: lesson 1 → 2 → 3 → 4 → 5 → 13. Lesson 12 (*Carl Linnaeus*) bỏ vì G2 (một người); ý tên khoa học hai phần vào bài 8.
- Chèn bài 3 (không xương sống, mới) và bài 7 (khoá phân loại, lấy từ unit Y4) vào giữa; khoá phân loại đứng sau hai bài vi sinh vật để dùng cho mọi nhóm đã học.
- Bỏ lesson không bắt buộc: lesson 6 và 11 (vi sinh vật trên thức ăn, G3 bảo quản thức ăn), lesson 7 (*The 5 Rs*, G3 lối sống), lesson 8 (ý tự nhiên của nó vào bài 6), lesson 9, 10 (nuôi men).
- Bài 1 thêm thí nghiệm xếp lá (không có trong lesson Oak); bài 3 thêm ý lột xác (bộ xương ngoài không lớn được) cho góc Scientist.

### Chấm Mức (tạm)

A2 · B3 · C2 · D3 · E2 = mười hai điểm, Mức 4. B3: cần Explorer *Gọi tên và nhóm động vật* và *Cây quanh em*. D3: classify, characteristic, kingdom, vertebrate, invertebrate, exoskeleton, arachnid, spore; hai bài vi sinh vật thêm microorganism, bacteria, decompose. E2: phân loại theo đặc điểm, nhóm lồng nhau; khoá phân loại ở bài 7. Thứ tự học đã đổi (pm chốt 02/12, SK-100): học thứ sáu, trước hai chủ đề Mức 5 mã #5, #6, nên Mức không còn giảm. `prerequisites` để trống: chỉ cần Explorer, không cần chủ đề Scientist nào trước.
