---
id: 5b7aed1b-bd3b-48fb-a17d-01332900dda5
slug: di-truyen-va-thich-nghi
age_group: scientist
order: 8
strand: plants_animals
level: 5
difficulty:
  abstraction: 3
  prior_knowledge: 3
  misconception: 3
  vocabulary: 3
  science_skill: 3
prerequisites: [vong-doi-va-sinh-san, lich-su-trai-dat-va-su-song]
is_free: false
oak_unit_ref: evolution-and-inheritance
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: Inheritance and adaptation
vi: Di truyền và thích nghi
> Tên theo `syllabus.md` mục 5, Scientist #6 (#6 là mã chủ đề; thứ tự học là 8, pm chốt 02/12 ở SK-100). Khớp từng chữ `content/syllabus.json` khoá `evolution-and-inheritance` (đã kiểm 05/12).

## Câu hỏi lớn
en: Why do living things look like their parents, and how do they fit their homes?
vi: Vì sao con giống bố mẹ, và sinh vật hợp với nơi sống thế nào?
> Giữ nguyên câu của SK-100 (mười bốn từ). Bài 1 trả lời "con thừa hưởng đặc điểm từ cả bố và mẹ, nên giống mà không y hệt"; bài 2 tách đặc điểm do di truyền và đặc điểm do môi trường; bài 3 con vật có đặc điểm thích nghi được thừa hưởng; bài 4 cây cũng vậy; bài 5 bằng chứng mỏ chim trên các đảo; bài 6 (capstone) khác biệt cộng chọn lọc qua nhiều thế hệ. Câu hỏi mở bài 6 trả lời lại câu này.

## Misconceptions

> Nháp AI, `id` trống cho dev chạy `ids` (SK-109). Sáu key theo thứ tự bài: ba key bài 1–3 (người A), ba key bài 4–6 (người B), cùng 05/12. Mỗi bài có đúng một câu q6 lời Na bắt ý sai; key ở q6 mỗi bài khớp key dưới đây (người A rà chéo 05/12, lượt 9).
> Không nội dung dậy thì; `sensitive: false`. Luật riêng ở mục Ghi chú › An toàn.

### offspring_identical
id: 55f65d9f-9b38-4a91-b513-f8531deb6012
statement.en: Kittens from the same two parents always look exactly alike.
statement.vi: Mèo con của cùng một cặp bố mẹ lúc nào cũng giống hệt nhau.
correction.en: Each kitten gets its own mix from both parents, so kittens in a litter differ.
correction.vi: Mỗi mèo con nhận một kiểu pha trộn riêng từ cả bố và mẹ, nên các mèo con cùng lứa khác nhau.
> [CẦN KIỂM] Con sinh ra từ sinh sản hữu tính nhận một nửa thông tin di truyền từ mỗi bên bố mẹ, theo tổ hợp khác nhau ở mỗi con, nên anh chị em cùng lứa khác nhau (trừ sinh đôi cùng trứng, không nói tới). Nguồn (chưa mở): Natural History Museum (London), "What is DNA?" phần inheritance; BBC Bitesize KS2 Science, "Inheritance". Ý sai sinh ra vì trẻ thấy con non "giống bố mẹ" và nghĩ là bản sao.
note: Bài 1 (đoạn ba bác, đoạn năm nhắc; Chơi `axis` mèo con; thí nghiệm hạt đậu; câu q6 lời Na). Thêm 05/12 cho SK-109 (người A), nháp AI. SK-154 09/12: `correction` đổi cho khớp `explanation_correct` q6 mới (một câu, có "so"); hình ảnh nắm hạt cườm ở đoạn hai.

### acquired_traits_inherited
id: 91cff0b5-f67e-4481-a73a-ce90788b852f
statement.en: A tree bent by strong wind will make seeds that grow into bent trees.
statement.vi: Cây bị gió mạnh uốn cong sẽ cho hạt mọc thành cây cong.
correction.en: Wind bent this tree during its life, so the bend is not passed on.
correction.vi: Gió uốn cong cây này trong đời nó, nên chỗ cong không truyền sang con.
> [CẦN KIỂM] Đặc điểm có được trong đời (sẹo, thân cong vì gió, màu hồng do thức ăn của hồng hạc) không truyền sang con; cây con mọc từ hạt cây cong vì gió, trồng ở chỗ kín gió, mọc thẳng. Nguồn (chưa mở): BBC Bitesize KS2 Science, "Inherited and environmental characteristics"; UCMP Berkeley, "Understanding Evolution: Misconceptions" (mục acquired characteristics). Ý sai gần "cố gắng thì đổi", có nghiên cứu ghi nhận ở trẻ tiểu học.
note: Bài 2 (đoạn bốn bác; Chơi `row` hồng hạc; câu q5, q6 lời Na). Thêm 05/12 cho SK-109 (người A), nháp AI. SK-154 09/12: `correction` đổi cho khớp `explanation_correct` q6 mới, một câu có "nên"; ví dụ cây cong vì gió vẫn chỉ ở q6, không có trong đoạn đọc (bé suy ra từ ngựa có sẹo ở đoạn bốn).

### adapt_by_wanting
id: a021b8d9-e2c6-4e7f-b20a-30cd43c65b3d
statement.en: If its pond dries up, a fish will grow legs to walk to water.
statement.vi: Nếu ao cạn nước, con cá sẽ mọc chân để đi tìm nước.
correction.en: No animal grows new parts because it needs them. Changes take many generations.
correction.vi: Không con vật nào mọc bộ phận mới chỉ vì nó cần. Thay đổi cần rất nhiều thế hệ.
> [CẦN KIỂM] Đặc điểm thích nghi được thừa hưởng, hình thành chậm qua nhiều thế hệ; cá thể không mọc bộ phận mới theo nhu cầu (quan niệm "nhu cầu sinh ra thay đổi", có nghiên cứu ghi nhận). Có loài cá sống qua mùa cạn bằng cách vùi mình trong bùn (cá phổi), đó là đặc điểm thích nghi có sẵn, không phải mọc ra lúc cần. Nguồn (chưa mở): UCMP Berkeley, "Understanding Evolution: Misconceptions about evolution"; Natural History Museum (London), "What is an adaptation?".
note: Bài 3 (đoạn năm bác; câu q3 lựa chọn `q3_grew`; câu q5 lựa chọn `q5_grow_thin`; câu q6 lời Na). Thêm 05/12 cho SK-109 (người A), nháp AI. SK-154 09/12: `correction` đổi cho khớp `explanation_correct` q6 mới (bỏ "adaptations").

### plants_grow_features_when_needed
id: 18878b3e-117d-437c-95a1-d62a94ad1662
statement.en: Put any plant in poor soil, and it will start catching insects.
statement.vi: Trồng cây nào vào đất nghèo chất, cây đó cũng sẽ bắt đầu bắt côn trùng.
correction.en: A plant cannot grow a new feature when it needs one. Its features come from its parent plants.
correction.vi: Cây không thể mọc thêm đặc điểm mới khi cần. Đặc điểm của cây đến từ cây bố mẹ.
> [CẦN KIỂM] Cây ăn thịt có đặc điểm bẫy côn trùng được thừa hưởng, hình thành qua rất nhiều thế hệ ở nơi đất nghèo đạm (đầm lầy, đất chua); một cây thường trồng vào đất nghèo chỉ còi cọc, không mọc bẫy. Viết theo góc cây để không lặp `adapt_by_wanting` (bài 3, góc con vật). Nguồn (chưa mở): Royal Botanic Gardens, Kew, "Carnivorous plants"; UCMP Berkeley, "Understanding Evolution: Misconceptions about evolution".
note: Bài 4 (đoạn năm bác; câu q5 lựa chọn `q5_grew`; câu q6 lời Na). Thêm 05/12 cho SK-109 (người B), nháp AI.

### beaks_grew_in_drought
id: 742a04e6-389f-4273-9751-098c55c2c2a2
statement.en: In the drought, each finch's beak grew bigger so it could crack hard seeds.
statement.vi: Trong năm hạn hán, mỏ của từng con chim sẻ to ra để bổ được hạt cứng.
correction.en: Beaks did not grow to fit the food. Finches born with bigger beaks survived and passed them on.
correction.vi: Mỏ không tự lớn cho hợp thức ăn. Chim sẻ sinh ra đã có mỏ to hơn thì sống sót và truyền lại cho con.
> [CẦN KIỂM] Nghiên cứu dài hạn trên đảo Daphne Major (Peter và Rosemary Grant): sau đợt hạn năm một nghìn chín trăm bảy mươi bảy, chim sẻ đất cỡ vừa có mỏ to hơn sống sót nhiều hơn; thế hệ con sinh ra có mỏ trung bình to hơn. Mỏ của từng con trưởng thành không đổi theo thức ăn. Nguồn (chưa mở): HHMI BioInteractive, "The Origin of Species: The Beak of the Finch"; Grant và Grant, *Science* (2002), "Unpredictable evolution in a thirty-year study of Darwin's finches".
note: Bài 5 (đoạn bốn, năm bác; câu q5 lựa chọn `q5_shrink`; câu q6 lời Na). Thêm 05/12 cho SK-109 (người B), nháp AI.

### fittest_means_strongest
id: 69552a92-559f-4699-b748-e34eb644b42b
statement.en: In nature, only the biggest and strongest animals survive.
statement.vi: Trong tự nhiên, chỉ những con vật to nhất, khoẻ nhất mới sống sót.
correction.en: The best-suited are not always the strongest. A small hidden one can do better.
correction.vi: Con thích nghi nhất không luôn là con khoẻ nhất. Con nhỏ mà ẩn mình có thể sống tốt hơn.
> [CẦN KIỂM] "Survival of the fittest" nghĩa là hợp với môi trường nhất (để lại nhiều con nhất), không phải mạnh nhất; đây là ý sai phổ biến. Nguồn (chưa mở): UCMP Berkeley, "Understanding Evolution: Misconceptions about natural selection"; Natural History Museum (London), "What is natural selection?". Không ví dụ người, không ưu sinh (luật riêng SK-109).
note: Bài 6 (đoạn ba bác; câu q6 lời Na). Thêm 05/12 cho SK-109 (người B), nháp AI.

## Lộ trình

> Nháp content-editor 05/12 (SK-109; người A soạn `_topic.md` và bài 1–3, người B bài 4–6). Khối 01–03 khớp bài thật của A; khối 04–06 chép đúng đề xuất của B ở mục Thảo luận, pm nhận ngày 05/12 (lượt 9), khớp bài thật của B.
> Luật giữ: hai bài liền nhau không cùng dạng Chơi; cả chủ đề ít nhất ba dạng; dãy format sáu câu không lặp y hệt bài liền trước; bậc không giảm; bài 6 bậc 4 `capstone: true`.
> Mạch ý: con giống bố mẹ nhưng không y hệt, có biến dị (bài 1) → đặc điểm do di truyền, do môi trường, hay cả hai; đặc điểm có được trong đời không truyền sang con (bài 2) → con vật có đặc điểm thích nghi được thừa hưởng: bộ phận cơ thể và tập tính (bài 3) → cây cũng có đặc điểm thích nghi, hình thành qua nhiều thế hệ (bài 4) → bằng chứng thật: mỏ chim trên những hòn đảo (bài 5) → tổng kết: biến dị cộng chọn lọc qua nhiều thế hệ (bài 6, capstone).
> Stage: bài 1 opener; bài 2 tới 5 core; bài 6 review, capstone.
> **Kỹ năng Scientist:** so sánh và sắp theo một đặc điểm đo được (bài 1 Chơi, thí nghiệm đo hạt đậu); lập chuỗi nhân quả (bài 2, bài 5 Chơi); thiết kế phép thử công bằng, giữ mọi thứ khác như nhau (bài 1 câu q5, bài 2 câu q3, q5); suy luận từ bằng chứng là đặc điểm cơ thể (bài 3 Chơi, câu q5); nối điều kiện sống với đặc điểm (bài 4 Chơi); mô hình hoá một quá trình qua nhiều thế hệ (bài 6 Chơi, thí nghiệm bọ giấy).
> **Dạng Chơi:** axis · row · axis · stack · row · cycle (bốn dạng; không hai bài liền nhau cùng dạng).
> **Bậc** (cột Scientist bảng bậc SK-081): 1 · 1 · 2 · 2 · 2 · 4. Bài 1, 2 bậc 1 (`axis`, `row` có ô mốc); bài 3 bậc 2 (`axis` bốn thẻ, không mốc); bài 4 bậc 2 (`stack` bốn tầng, không mốc); bài 5 bậc 2 (`row` sáu ô, không mốc; pm 05/12 hạ từ khung tạm bậc 3 vì `row` không có dạng bậc 3 riêng); bài 6 bậc 4, `capstone: true` (`cycle` sáu ô, ô một đặt sẵn).
> **Thí nghiệm** (hai trên sáu bài): bài 1 "Measure a handful of beans" · "Đo một nắm hạt đậu" (`seeds`, `ruler`, `squared_paper`, `pencil`; bé đo mười hạt đậu khô cùng một loại, xếp từ ngắn tới dài, thấy biến dị); bài 6 "Hidden beetles" (`paper`, `crayons`, `soil`, `tray`; bé tô bọ giấy nhiều màu, rải trên khay đất, người nhặt nhanh tới khi còn mười, mỗi con còn lại thêm một con cùng màu, ba vòng; mô hình chọn lọc, người nhặt chứ không phải chim ăn). Bài 2 tới 5 không thí nghiệm. Không nuôi, không bắt, không chạm con vật thật; không nếm; không lửa, dao, điện, nước nóng, hoá chất.
> **Format bắt buộc của chủ đề** (`single_choice`, `true_false`, `fill_blank_bank`, `order_sequence`): `order_sequence` ở bài 2 câu q3 (các bước một phép thử công bằng) và bài 6 câu q2 (bốn thế hệ bọ cánh cứng); `fill_blank_bank` ở cả sáu bài.
> Câu q5 `single_choice` DOK 3, câu q6 `true_false` lời Na (bắt ý sai) ở cả sáu bài. Dãy format sáu câu: bài 1 tf·sc·fbb·mc·sc·tf; bài 2 sc·tf·os·fbb·sc·tf; bài 3 tf·fbb·sc·mc·sc·tf; bài 4 sc·fbb·tf·mc·sc·tf; bài 5 tf·sc·fbb·mc·sc·tf; bài 6 tf·os·fbb·mc·sc·tf. Không bài nào lặp y hệt bài liền trước.
> `multi_choice`: bài 1 **hai** đáp án đúng, bài 3 **ba**, bài 4 **ba**, bài 5 **một**, bài 6 **hai** (bài 2 không có). Cả chủ đề: hai × 2, ba × 2, một × 1; không số nào quá một nửa (SK-047).

### 01-con-giong-bo-me
thinking_tool: spectrum
play: arrange_board/axis
q5: single_choice
q6: true_false
tier: 1
> Bậc 1 (người A soạn 05/12): Chơi `axis` năm ô "ít trắng → nhiều trắng", ô ba (mèo mẹ) đặt sẵn, bé đặt bốn mèo con cùng lứa. Ý: con thừa hưởng đặc điểm từ cả bố và mẹ; con cùng bố mẹ khác nhau (biến dị); cây gia đình của con vật cho thấy đặc điểm truyền qua các thế hệ. Khởi động w1 ôn Explorer *Lớn lên* bài 4, w2 ôn Scientist *Vòng đời và sinh sản* bài 5 (cành giâm là bản sao). Từ core inherit, variation, litter, family tree. Misconception `offspring_identical`; `multi_choice` hai đáp án đúng. **Thí nghiệm** đo hạt đậu. Thẻ thưởng `white_lion` (`rare`). Khớp bài thật.

### 02-di-truyen-hay-moi-truong
thinking_tool: causal_chain
play: arrange_board/row
q5: single_choice
q6: true_false
tier: 1
> Bậc 1 (người A soạn 05/12): Chơi `row` năm ô "hồng hạc chuyển hồng thế nào", ô một (chim non xám nở ra) đặt sẵn, bé đặt bốn thẻ: ăn tôm nhỏ và tảo → chim non ửng hồng → chim lớn hồng tươi → con của nó nở ra màu xám. Ý: đặc điểm di truyền; đặc điểm do môi trường (thức ăn, ánh sáng, vết thương); đặc điểm có được trong đời không truyền sang con; nhiều đặc điểm do cả hai. Câu q3 `order_sequence` các bước phép thử công bằng (khác chuỗi Chơi). Khởi động w1 ôn bài 1, w2 ôn Explorer *Sinh vật sống ở đâu?* bài 5 (cây cần ánh sáng). Từ core environment, diet, pigment, scar. Misconception `acquired_traits_inherited`; không `multi_choice`. Không thí nghiệm. Thẻ thưởng `hydrangea` (common). Khớp bài thật.

### 03-dong-vat-thich-nghi
thinking_tool: spectrum
play: arrange_board/axis
q5: single_choice
q6: true_false
tier: 2
> Bậc 2 (người A soạn 05/12): Chơi `axis` bốn ô "nơi lạnh hơn → nơi nóng hơn", **không ô mốc**, bé đặt bốn loài cáo theo cỡ tai và độ dày lông (cáo Bắc Cực → cáo đỏ → cáo kit → cáo fennec). Ý: đặc điểm thừa hưởng giúp con vật sống ở nơi sống của nó; có đặc điểm là bộ phận cơ thể, có đặc điểm là việc con vật làm; hình thành qua nhiều thế hệ, không trong một đời. Khởi động w1 ôn Explorer *Nơi sống trên Trái Đất* bài 1, w2 ôn Scientist *Lịch sử Trái Đất* bài 7. Từ core adaptation, camouflage; hai khối ôn `extra` generation, inherit (SK-154 09/12: bỏ `blubber`, `behaviour` thành lời thường "thick fat under the skin", "something an animal does"; K14 = 3 gồm tên cáo fennec). Misconception `adapt_by_wanting`; `multi_choice` ba đáp án đúng. Không thí nghiệm. Thẻ thưởng `wood_frog` (common). Khớp bài thật.
> G4: Explorer *Nơi sống trên Trái Đất* bài 1, 7 và Discoverer *Âm thanh quanh ta* bài 2 đã so hai con cáo (tai nhỏ giữ ấm, tai to toả nhiệt). Bài này đào sâu: một dải bốn loài, bé suy ra nơi sống từ đặc điểm, và nói rõ đặc điểm ấy được thừa hưởng.

### 04-thuc-vat-thich-nghi
thinking_tool: layer
play: arrange_board/stack
q5: single_choice
q6: true_false
tier: 2
> Bậc 2 (người B soạn 05/12): Chơi `stack` bốn tầng rừng mưa từ trên xuống, **không ô mốc** (cây vươn khỏi tán → lan biểu sinh trên cành → lá mũi nhỏ giọt dưới tán → cây non nền rừng), nền `rainLayers`. Ý: lá mũi nhỏ giọt, cây biểu sinh, cây ăn thịt ở đất nghèo; cây hợp nơi sống cho nhiều hạt nên đặc điểm lan qua nhiều thế hệ. Khởi động w1 ôn Discoverer *Cây sống thế nào?* bài 9 (rừng ngập mặn), w2 ôn Scientist *Vòng đời và sinh sản* bài 5. Từ core drip tip, epiphyte, carnivorous và `generation` (đã học, khối ôn) (SK-154 09/12: bỏ `canopy` và extra `pitcher plant` để K14 = 3; "pitcher plant" chỉ còn là tên thẻ thưởng). Misconception `plants_grow_features_when_needed`; `multi_choice` ba đáp án đúng. Không thí nghiệm. Thẻ thưởng `nepenthes_rajah` (common). Khớp bài thật.
> Góc Scientist theo pm 05/12: vì sao cây có đặc điểm ấy qua nhiều thế hệ; rễ thở, thân trữ nước, lá gai của Discoverer *Cây sống thế nào?* bài 9 chỉ được ôn ở Khởi động.

### 05-mo-chim-tren-dao
thinking_tool: causal_chain
play: arrange_board/row
q5: single_choice
q6: true_false
tier: 2
> Bậc 2 (người B soạn 05/12; pm hạ từ khung tạm bậc 3): Chơi `row` sáu ô, **không ô mốc**, chuỗi mùa hạn trên đảo: hạn hán → hạt nhỏ hết → còn hạt cứng → mỏ to tách được → chim mỏ to sống sót → đẻ con mỏ to. Ý: mỏ khác hợp thức ăn khác; hạn hán thì chim mỏ to sống sót và đẻ con; qua nhiều thế hệ một loài thành nhiều loài. Darwin đúng một câu trong đoạn đọc (G2). Khởi động w1 ôn Scientist *Lịch sử Trái Đất và sự sống* bài 7, w2 ôn bài 4. Từ core finch, beak, crack, record. Misconception `beaks_grew_in_drought`; `multi_choice` một đáp án đúng. Không thí nghiệm. Thẻ thưởng `woodpecker_finch` (common). Khớp bài thật.

### 06-thich-nghi-tot-thi-song-sot
thinking_tool: feedback_loop
play: arrange_board/cycle
q5: single_choice
q6: true_false
tier: 4
capstone: true
> Bậc 4, capstone (người B soạn 05/12): Chơi `cycle` sáu ô, ô một đặt sẵn, vòng chọn lọc của bọ cánh cứng (nhiều con non → khác nhau chút ít → con hợp nơi sống → sống sót → truyền đặc điểm → cả nhóm đổi dần, rồi lại nhiều con non), nền `selectionRing`. Ý: sinh nhiều con hơn số sống được, mỗi con khác chút ít; con hợp nhất sống sót và truyền đặc điểm (chọn lọc tự nhiên); qua nhiều thế hệ sinh vật tiến hoá. Khởi động w1 ôn bài 5, w2 ôn Scientist *Lịch sử Trái Đất và sự sống* bài 7, w3 ôn *Vòng đời và sinh sản* bài 8. Từ core compete, natural selection, pass on, evolution (extra best-suited). Misconception `fittest_means_strongest`; `multi_choice` hai đáp án đúng; câu q2 `order_sequence`. **Thí nghiệm** "Hidden beetles". Thẻ thưởng `peppered_moth` (**rare**). Câu hỏi mở trả lời lại Câu hỏi lớn. Không cảnh săn mồi có máu. Khớp bài thật. (SK-154 09/12: ý chính không còn thuật ngữ; từ in đậm vẫn compete, pass on, natural selection, best-suited, evolution; K14 = 3.)
> Bướm sâu đo bạch dương là bằng chứng chọn lọc **chỉ ở bài này** (đoạn bốn, câu q4, q5, thẻ thưởng). Bài 3 dạy nguỵ trang bằng bọ que, bọ lá, cú, bướm lá; không dùng bướm đêm trên vỏ cây (người A đổi 05/12, lượt 9).

## Ghi chú

> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-100 (khung danh mục, 01/12/2026); SK-109 (soạn bài, 05/12/2026): người A soạn `_topic.md` và bài 1–3, người B bài 4–6.

### Danh sách bài (6)

| # | File | EN | VI | Nguồn | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| 1 | `01-con-giong-bo-me` | Offspring: alike but not the same | Con giống bố mẹ nhưng không y hệt | Oak `offspring-similar-but-not-identical`, `family-trees-non-statutory` | Cây gia đình chỉ của con vật. Thí nghiệm đo hạt đậu. Người A soạn 05/12 |
| 2 | `02-di-truyen-hay-moi-truong` | Inherited or from the environment? | Do di truyền hay do môi trường? | Oak `inherited-characteristics` | Người A soạn 05/12 |
| 3 | `03-dong-vat-thich-nghi` | How animals adapt | Động vật thích nghi thế nào? | Oak `animal-adaptations` | Người A soạn 05/12 |
| 4 | `04-thuc-vat-thich-nghi` | How plants adapt | Thực vật thích nghi thế nào? | Oak `plant-adaptations`, `more-about-plant-adaptations` | pm 05/12: giữ, không gộp bài 3. Góc Scientist: vì sao cây có đặc điểm ấy, qua nhiều thế hệ. Người B |
| 5 | `05-mo-chim-tren-dao` | Finch beaks on islands | Mỏ chim sẻ trên những hòn đảo | Oak `charles-darwin-and-finches` | Đổi tên ở SK-100 (G2). Darwin nhắc một câu trong đoạn đọc. Người B |
| 6 | `06-thich-nghi-tot-thi-song-sot` | The best-suited survive | Thích nghi tốt thì sống sót | Oak `the-survival-of-the-fittest`, `evolution-presentation` | Capstone. Người B |

> Tên EN/VI sáu bài khớp từng chữ `syllabus.json` (đã kiểm 05/12). Người A giữ nguyên danh mục, thứ tự, tên; không đề xuất đổi.

### Ranh giới (G4: mỗi ý dạy một lần)

- **Scientist *Vòng đời và sinh sản*:** `offspring`, `reproduce` (bài 1), "hạt từ hai bố mẹ nên mỗi cây con hơi khác; cành giâm một bố mẹ nên là bản sao" (bài 5), `generation`, `population` (bài 8). Chủ đề này dùng không in đậm; bài 1 không dạy lại hạt và cành giâm (chỉ ôn ở Khởi động w2), mà đào sâu sang con vật, lứa con, cây gia đình, từ `variation`.
- **Scientist *Lịch sử Trái Đất và sự sống* bài 7:** `ancestor`, `descendant`, `evolve`, "không con vật nào tự đổi cơ thể". Bài 3 ôn ở w2, rồi nói rõ vì sao (đặc điểm thích nghi được thừa hưởng); chọn lọc tự nhiên để bài 6.
- **Scientist *Đa dạng sự sống*:** `characteristic` (bài 1), `algae` (bài 6). Dùng không in đậm.
- **Explorer *Nơi sống trên Trái Đất*:** "lông dày và mỡ giữ ấm" (bài 1), cáo fennec tai to (bài 7), "con vật có cơ thể giúp sống ở nơi đó" (bài 8); `habitat` (bài 8). **Explorer *Lớn lên* bài 4:** "có con non giống bố mẹ". **Discoverer *Khủng long* bài 5:** `survive`. **Discoverer *Bảo vệ thiên nhiên*:** `predator`, `prey` (bài 2), `habitat` (bài 4), `litter` nghĩa **rác** (bài 4; bài 1 ở đây dùng `litter` nghĩa **lứa con**, khác nghĩa, ghi rõ ở từ vựng). **Discoverer *Cây sống thế nào?* bài 9:** `adapted`, rễ thở, thân trữ nước, lá gai (bài 4 của B chỉ ôn). **Discoverer *Cây sống thế nào?* bài 4, *Đá và đất* bài 11:** `fair test`. Dùng không in đậm.
- **Trong chủ đề:** `inherit`, `variation`, `litter`, `family tree` bài 1; `environment`, `diet`, `pigment`, `scar` bài 2; `adaptation`, `camouflage` bài 3 (extra ôn `generation`, `inherit`); `drip tip`, `epiphyte`, `carnivorous` bài 4 (ôn `generation`); `finch`, `beak`, `crack`, `record` bài 5; `compete`, `natural selection`, `pass on`, `evolution` bài 6 (extra `best-suited`). SK-154 09/12: bài 3 bỏ `blubber`, `behaviour` (nay là lời thường); bài 4 bỏ `canopy`, extra `pitcher plant` (F làm). Khối từ vựng còn hai mươi hai từ core, không từ nào lặp giữa hai bài; K14 (từ mới học ở Scientist) đo riêng từng bài: bài 1 = 4, bài 2 = 4, bài 3 = 3. Bài sau dùng không in đậm. [pm nhờ F xác nhận: coordinator nói bài 5 dạy `finch`, bài 6 dạy `natural selection`, `compete`, `best-suited`; khối từ vựng ở file 05 và 06 vẫn còn `beak`, `crack`, `record`, `pass on`, `evolution` là core; nếu F đã bỏ thì dòng này cần sửa lại.]
- **Trùng chữ khác nghĩa với nhóm tuổi khác:** `litter` (bài 1, lứa con; Discoverer *Bảo vệ thiên nhiên* bài 4, rác) và `crack` (bài 5, động từ tách vỏ hạt; Discoverer *Đá và đất* bài 6, khe nứt). Key riêng mỗi bài; pm 05/12 giữ `litter`.
- **Ngoài phạm vi:** gen, ADN, nhiễm sắc thể, trội lặn, xác suất di truyền (chỉ "thông tin truyền từ bố mẹ", mức Oak Y6); biến đổi khí hậu ngày nay (SK-110).

### An toàn

- **Không ví dụ người trong gia đình bé (ticket SK-109 Luật riêng):** không bắt bé vẽ cây gia đình của chính mình, không hỏi "em giống bố hay mẹ", không ví dụ con người (con nuôi, gia đình một bố hoặc một mẹ). Mọi ví dụ là con vật và cây; cây gia đình chỉ vẽ cho ngựa, mèo, chó.
- **Không gen, ADN chi tiết:** chữ trẻ đọc chỉ nói "information passed from parents" · "thông tin truyền từ bố mẹ".
- **Không ưu sinh, không chủng tộc:** không xếp hạng con người, không gắn đặc điểm người với nhóm dân tộc, không nói giống vật "tốt hơn". Không nói chuyện người chọn giống vật nuôi.
- **Không cảnh săn mồi có máu:** nguỵ trang, việc con vật làm (trốn hang, vùi bùn) nói là "giúp trốn", "giúp tìm thức ăn"; hình không có con vật bị ăn, bị thương. Vết sẹo vẽ là một đường nhạt đã lành, không máu.
- **Thí nghiệm:** bài 1 chỉ đồ khô (hạt đậu, thước, giấy, bút chì); không bỏ hạt đậu vào miệng, mũi, tai; hạt đậu khô sống không ăn được. Bài 6 bọ giấy tự tô, bút sáp, đất khô trong khay; không dùng bọ thật; không cho đất vào miệng, mắt. Rửa tay sau khi làm. Không nuôi, không bắt, không chạm con vật thật.

### Quy ước hình

- **Giấy cắt style E (SK-109)** cho sơ đồ và cảnh không chụp được: bộ ba bò mẹ, bò bố, bê (bài 1 đoạn hai); cây gia đình ngựa (bài 1 đoạn bốn); lứa mèo con theo lượng lông trắng (bài 1 Chơi); hạt đậu trên giấy kẻ ô (thí nghiệm bài 1); chuỗi hồng hạc (bài 2 Chơi); hai chậu cành giâm nắng và râm, ngựa có sẹo và ngựa con, hai cây hướng dương (bài 2); bốn loài cáo cùng dáng (bài 3 Chơi); ếch trong buồng bùn, ba đời lạc đà (bài 3). Không mũi tên, không chữ, không số; đường nối cây gia đình là dải giấy mảnh.
- **Mẫu dùng chung** (designer dựng một lần): `kittenLitter` (mèo mẹ đen trắng và bốn mèo con, lượng lông trắng khác nhau; bài 1 Chơi, Dừng lại nghĩ), `horseTree` (bài 1 đoạn bốn, câu hỏi mở), `beanPaper` (bài 1 thí nghiệm), `flamingoStory` (bài 2 Chơi, câu q4), `twoPots` (bài 2 đoạn ba, câu q2), `foxFour` (bài 3 Chơi: bốn đầu cáo cùng cỡ đầu, cùng góc nghiêng, chỉ khác cỡ tai và độ dày lông); của người B: `rainLayers` (bài 4 nền `stack` bốn tầng rừng mưa), `islandFinch` (bài 5 chuỗi sáu ô mùa hạn, cùng một con chim sẻ đất), `selectionRing` (bài 6 nền `cycle`), `beetleSoil` (bài 6 bọ cánh cứng nâu, xanh trên đất nâu; Chơi, đoạn hai, thí nghiệm, câu q2).
- **Bướm:** bướm sâu đo bạch dương (nhạt và sẫm trên vỏ cây) chỉ ở bài 6. Bài 3 thẻ `camouflage` câu q2 là bướm lá khép cánh giữa lá khô, không vẽ bướm đêm trên vỏ cây.
- **Ảnh thật:** Commons CC0, CC BY (không CC BY-SA), NPS, USFWS, NOAA, Smithsonian Open Access CC0. Con vật hoang dã: không chuồng, lưới, vòng cổ, thẻ tai; con vật nuôi: không dây dắt có chữ, không người, không tay. Không ảnh AI, không rawpixel.
- **Không người:** không ảnh hay hình người, kể cả trẻ em, tay, bóng người. Không bản đồ (bài 3 nói Việt Nam, Úc bằng chữ, hình là cảnh chung).
- Một kệ Chơi, một câu quiz: một kiểu hình (cùng ảnh chụp hay cùng giấy cắt), kể cả hình câu hỏi bị ẩn. Mỗi ảnh tối đa ba chỗ trong bài; trong một lượt mỗi ảnh hiện một lần.

### Thẻ thưởng

- Bộ thẻ mới `adaptations`, tên bộ "Adaptation cards" · "Thẻ thích nghi"; ios-dev thêm khoá `collectible.set.adaptations`. Sáu thẻ, mỗi bài một thẻ; `rare` đúng hai cho cả chủ đề.
- Bài 1 `white_lion` (`rare`, sư tử trắng: hai sư tử vàng có thể sinh con trắng), bài 2 `hydrangea` (common, cẩm tú cầu đổi màu theo đất), bài 3 `wood_frog` (common, ếch rừng đông cứng qua mùa đông), bài 4 `nepenthes_rajah` (common, cây nắp ấm khổng lồ), bài 5 `woodpecker_finch` (common, chim sẻ gõ kiến), bài 6 `peppered_moth` (`rare`, thẻ capstone). Cả sáu thẻ `set: adaptations`; hai `rare`: `white_lion`, `peppered_moth` (người A rà 05/12, lượt 9). `fact` thẻ không trùng câu đoạn đọc.

### Lệch Oak

- Unit Oak *Evolution and inheritance* (Y6, mười ba lesson) chia hai chủ đề: lesson 1 tới 4 ở *Lịch sử Trái Đất và sự sống*, lesson 5 tới 13 ở đây.
- Bài 1 gộp hai lesson (con giống bố mẹ; cây gia đình, không bắt buộc); cây gia đình chỉ dùng cho con vật (ticket SK-109 Luật riêng). Thêm thí nghiệm đo hạt đậu (không có trong lesson Oak).
- Thứ tự: Oak dạy lesson 9 (Darwin và chim sẻ) trước lesson 10, 11 (thực vật thích nghi). Ở đây thực vật (bài 4) đứng trước chim sẻ (bài 5), để hai bài thích nghi đi liền nhau rồi mới tới bằng chứng.
- Không bỏ lesson nào của phần này.

### Prerequisites (đổi 02/12, theo thứ tự học mới)

- Thêm `vong-doi-va-sinh-san` (mã #7, thứ tự 5): bài 1 dựa trên ý sinh sản, con non, hạt và cành giâm; Oak cũng dạy sinh sản (Y5) trước di truyền (Y6). Giữ `lich-su-trai-dat-va-su-song` (mã #5, thứ tự 7, học ngay trước, bài 7 là cầu sang đây).

### Chấm Mức (tạm)

A3 · B3 · C3 · D3 · E3 = mười lăm điểm, Mức 5. A3: thông tin truyền qua thế hệ, thích nghi qua nhiều thế hệ. B3: cần *Vòng đời và sinh sản*, *Lịch sử Trái Đất*, Explorer *Nơi sống trên Trái Đất*. C3: ba ý sai bền ("con là bản sao", "đặc điểm có được thì truyền", "cần thì mọc"). D3: inherit, variation, environment, pigment, adaptation, camouflage (SK-154 09/12: tải từ bài 3 giảm từ năm xuống ba, vẫn D3; tổng điểm không đổi, Mức 5). E3: phép thử công bằng, suy luận từ bằng chứng.
