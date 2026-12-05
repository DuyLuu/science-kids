---
id: 587b23df-ec6f-4a75-b249-13e9f6f18e51
topic: di-truyen-va-thich-nghi
slug: thuc-vat-thich-nghi
order: 4
stage: core
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: layer
---

## Tiêu đề
en: How plants adapt
vi: Thực vật thích nghi thế nào?
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (bài 4, khoá `evolution-and-inheritance`).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-109, ngày 05/12/2026 (người B, soạn bài 4–6). Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can explain how plant features suit their homes, and where they come from.
vi: Em giải thích được đặc điểm của cây hợp với nơi sống thế nào, và từ đâu mà có.
> **Góc Scientist** (pm 05/12, SK-109): không dạy lại "cây có đặc điểm hợp nơi khó" ở mức biết (Discoverer *Cây sống thế nào?* bài 9: rễ thở cây ngập mặn, xương rồng trữ nước, lá thành gai, lá súng nổi). Ba ví dụ ấy chỉ xuất hiện ở Khởi động (w1 rễ thở). Ví dụ mới: mũi nhỏ giọt, tầng tán và cây biểu sinh của rừng mưa, cây ăn thịt ở đất lầy nghèo chất. Ý mới của Scientist: **vì sao** cây ở một nơi lại hợp nơi ấy (đoạn năm): hạt nhận đặc điểm từ cây bố mẹ, cây hợp nơi sống cho nhiều hạt hơn, qua nhiều thế hệ đặc điểm ấy lan rộng.
> Ranh giới với bài 6 (capstone): bài này chỉ cho thấy ý ấy ở cây, không gọi tên "chọn lọc tự nhiên", không nói khác biệt giữa các cây con, không nói nơi sống đổi thay. Bài 5 đưa bằng chứng thật (mỏ chim sẻ), bài 6 gom lại và đặt tên.
> G1–G5: rừng mưa (châu Phi, châu Mỹ, châu Á), cây nắp ấm (Đông Nam Á, có ở Việt Nam), cây bẫy ruồi (Bắc Mỹ). Tên bài, Mục tiêu, ý chính không có địa danh.

## Ý chính
1.en: Many rainforest leaves have drip tips, so heavy rain runs off fast.
1.vi: Nhiều lá cây rừng mưa có mũi nhỏ giọt, nên nước mưa to chảy đi nhanh.
2.en: In poor, boggy soil, carnivorous plants catch insects to get nutrients.
2.vi: Ở đất lầy nghèo chất, cây ăn thịt bắt côn trùng để lấy chất khoáng.
3.en: Well-suited plants make more seeds, so their features spread over many generations.
3.vi: Cây hợp nơi sống cho nhiều hạt hơn, nên đặc điểm của chúng lan rộng qua nhiều thế hệ.
> Từ cụ thể tới trừu tượng: một đặc điểm của lá → một đặc điểm cả cây → vì sao cả một nơi đầy cây hợp nơi ấy. Câu EN mười hai, mười một, mười hai từ.
> Ghép ý chính với **câu đầu** đoạn đọc (dev chạy `validate --key-points` và dán bảng): ý một ↔ đoạn hai (trùng nguyên câu, bỏ `**`); ý hai ↔ đoạn bốn (trùng nguyên câu); ý ba ↔ đoạn năm (trùng nguyên câu). Đoạn một là đoạn mở, đoạn ba là tầng rừng (nền cho Chơi).

## Khởi động

> Hai câu `true_false`, DOK một. w1 ôn Discoverer *Cây sống thế nào?* bài 9 (rễ thở của cây ngập mặn: ví dụ Discoverer chỉ dùng ở đây, theo quyết định pm 05/12); w2 ôn Scientist *Vòng đời và sinh sản* bài 5 (hạt có hai cây bố mẹ nên cây con hơi khác nhau; nền cho đoạn năm "hạt nhận đặc điểm từ cây bố mẹ"). Giãn cách: *Vòng đời và sinh sản* học trước khoảng ba chủ đề (thứ tự 5), Discoverer lâu hơn.

### w1
id: 2f301bde-006f-477a-bf08-e65cb29a7bd4
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-song-the-nao/cay-thich-nghi-voi-noi-kho
prompt.en: Some mangrove trees have roots that poke up out of the mud to get air.
prompt.vi: Có loài cây ngập mặn có rễ nhô lên khỏi bùn để lấy không khí.
image.brief: Dùng lại hình `explore_mangrove` ở bài `cay-song-the-nao/cay-thich-nghi-voi-noi-kho`. Từ khoá tìm ảnh (EN): mangrove pneumatophores mud low tide Avicennia
image.alt.en: Many small roots poking up from muddy ground
image.alt.vi: Rất nhiều rễ nhỏ nhô lên khỏi mặt bùn
answer: true
hint.en: Think about what roots need that wet mud has very little of.
hint.vi: Em nghĩ xem rễ cần thứ gì mà bùn ướt có rất ít.
explanation_correct.en: Yes. Mud holds very little air, so these roots reach up into it.
explanation_correct.vi: Đúng rồi. Bùn có rất ít không khí, nên những rễ này vươn lên để lấy.
explanation_wrong.en: It is true. These roots poke up from the mud to get air.
explanation_wrong.vi: Câu này đúng. Những rễ này nhô lên khỏi bùn để lấy không khí.
feedback_false.en: Wet mud has very little air in it. Roots need air too.
feedback_false.vi: Bùn ướt có rất ít không khí. Rễ cây cũng cần không khí.
> Câu EN mười bốn từ. `alt` chép đúng bài gốc. Ảnh hiện một lần trong lượt.

### w2
id: e2206de6-bb0a-44eb-bad5-d5efab92367a
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: vong-doi-va-sinh-san/hat-hay-canh
prompt.en: Seeds from one plant always grow into young plants that are exactly alike.
prompt.vi: Hạt của cùng một cây luôn mọc thành những cây con giống hệt nhau.
image.brief: Dùng lại hình `read_p3` ở bài `vong-doi-va-sinh-san/hat-hay-canh`. Từ khoá tìm ảnh (EN): seedlings from one pod growing differently illustration
image.alt.en: Five seedlings grown from one pod's seeds
image.alt.vi: Năm cây con mọc từ hạt của một quả đậu
answer: false
hint.en: Think about where the pollen for each seed came from.
hint.vi: Em nghĩ xem phấn hoa làm nên mỗi hạt đến từ đâu.
explanation_correct.en: Each seed mixes features from two parent plants, so seedlings differ a little.
explanation_correct.vi: Mỗi hạt pha trộn đặc điểm của hai cây bố mẹ, nên các cây con hơi khác nhau.
explanation_wrong.en: It is false. Seeds have two parents, so each young plant is a little different.
explanation_wrong.vi: Câu này sai. Hạt có hai cây bố mẹ, nên mỗi cây con hơi khác nhau.
feedback_true.en: Pollen often comes from another plant, so each seed is a little different.
feedback_true.vi: Phấn hoa thường đến từ một cây khác, nên mỗi hạt hơi khác nhau.
> `alt` gốc ("Five different seedlings…") nói sẵn đáp án, nên bỏ chữ "different" (luật Dùng lại hình). `explanation_correct` đứng một mình (thẻ ôn). Câu EN mười hai từ.

## Đọc

> Năm đoạn, khoảng hai trăm hai mươi lăm từ EN (đếm tay 05/12: ba mươi tám, bốn mươi bảy, bốn mươi lăm, bốn mươi bảy, năm mươi; "well-suited", "drip-tip" tính một), mỗi câu tối đa mười lăm từ. Ký tự EN (bỏ `**`, `{…}`, đếm tay): khoảng 205 · 225 · 249 · 275 · 275. VI khoảng 200 · 200 · 242 · 254 · 238. Dưới mức soạn 290 / 270; đoạn bốn, năm EN sát nhất, máy đếm lại.
> Mạch: cây không đi được, phải hợp nơi hạt rơi (mở) → mũi nhỏ giọt (mưa nhiều) → tầng tán, lá to dưới bóng, cây biểu sinh (thiếu sáng) → cây ăn thịt (đất nghèo) → vì sao cả một nơi đầy cây hợp nơi ấy (góc Scientist).
> Dừng lại nghĩ sau đoạn hai: dưới tán rừng tối, cây nhỏ vươn tới ánh sáng bằng cách nào; đoạn ba trả lời. Không chấm (D6).
> Từ in đậm: drip tip (đoạn hai), canopy, epiphyte (`{epiphyte}`) (đoạn ba), carnivorous, pitcher plant (`extra`) (đoạn bốn). Đoạn năm không có từ mới: không in đậm "inherit" (từ core của bài 1, người A).
> `fact` ở đoạn ba (cây biểu sinh giữ nước mưa).
> Hình: bốn ảnh thật (cây con trên nền rừng, lá có mũi nhỏ giọt, dương xỉ và rêu trên cành, cây nắp ấm) và một hình giấy cắt (đoạn năm, hạt rơi nhiều chỗ).

### read
id: f459479e-d899-446a-9ce8-c6f071d0dccd
type: read_passage
version: 1
stop.after: 2
stop.question.en: Under the tall trees, it is dark. How could a small plant reach the light?
stop.question.vi: Dưới những cây cao, trời rất tối. Một cây nhỏ có thể vươn tới ánh sáng bằng cách nào?

#### paragraph read_p1
text.en: A plant cannot walk away from heavy rain, deep shade or poor soil. It must live where its seed lands. So each kind of plant has features that suit one kind of home. These features are its adaptations.
text.vi: Cây không thể bỏ đi khỏi mưa to, bóng râm dày hay đất nghèo. Hạt rơi ở đâu, cây phải sống ở đó. Vì vậy mỗi loài cây có những đặc điểm hợp với một kiểu nơi sống. Những đặc điểm ấy là sự thích nghi của cây.
image.brief: [ảnh] Một cây con nhỏ vừa nảy mầm, hai ba lá non, mọc giữa lớp lá mục trên nền rừng ẩm, ánh sáng dịu, chụp gần ngang mặt đất; không tay, không người, không chậu, không nhãn, không chữ. Commons CC0 hay CC BY (không CC BY-SA). Cắt khung 3:2 (khung `read_paragraph`). Từ khoá tìm ảnh (EN): tree seedling sprouting forest floor leaf litter
image.alt.en: A tiny seedling among fallen leaves on a forest floor
image.alt.vi: Một cây con nhỏ xíu mọc giữa lá rụng trên nền rừng
> Từ "adaptations" không in đậm: đã là từ core của bài 3 (người A xác nhận).

#### paragraph read_p2
text.en: Many rainforest leaves have **drip tips**, so heavy rain runs off fast. A drip tip is a long, thin point at the end of a leaf. Rain slides down to it and drips away. The leaf dries quickly, so moss and mould struggle to grow on it.
text.vi: Nhiều lá cây rừng mưa có mũi nhỏ giọt, nên nước mưa to chảy đi nhanh. Mũi nhỏ giọt là một chóp dài, mảnh ở đầu lá. Nước mưa trượt xuống chóp rồi nhỏ đi. Lá mau khô, nên rêu và nấm mốc khó mọc trên lá.
image.brief: [ảnh] Cận cảnh một chiếc lá xanh có chóp dài, mảnh (mũi nhỏ giọt), ví dụ lá cây bồ đề (*Ficus religiosa*) hay lá cây rừng mưa, một giọt nước treo ở đầu chóp, nền lá xanh mờ; không tay, không người, không chữ. Commons CC0 hay CC BY (không CC BY-SA). Cắt khung 3:2. Từ khoá tìm ảnh (EN): leaf drip tip water drop rainforest
image.alt.en: A pointed leaf tip with a raindrop hanging from it
image.alt.vi: Chóp lá nhọn có một giọt mưa treo ở đầu
> [CẦN KIỂM] Mũi nhỏ giọt (drip tip) thường gặp ở lá cây rừng mưa nhiệt đới; giả thuyết được chấp nhận rộng: giúp nước mưa thoát nhanh, lá mau khô, giảm rêu, tảo, nấm bám trên lá. Bằng chứng còn được bàn; chữ cho trẻ nói "struggle to grow", không nói "cannot grow". Nguồn (chưa mở): Encyclopaedia Britannica, "Drip tip"; Royal Botanic Gardens Kew, "Rainforest plant adaptations"; Smithsonian Tropical Research Institute. Tên VI "mũi nhỏ giọt" cần người chuyên môn chốt (có sách gọi "đuôi nhỏ giọt", "mũi lá nhọn").

#### paragraph read_p3
text.en: Tall trees spread their leaves into a thick roof, the **canopy**. A few giant trees poke out above it. Below, it is dark, so many plants grow huge leaves to catch dim light. **Epiphytes**{epiphyte}, like many orchids, grow high on branches without touching the soil.
text.vi: Cây cao xoè lá thành một mái che dày, gọi là tầng tán. Vài cây khổng lồ vươn cao hơn cả tầng tán. Bên dưới trời tối, nên nhiều cây mọc lá thật to để hứng chút ánh sáng yếu. Cây biểu sinh, như nhiều loài phong lan, mọc trên cành cao mà không chạm đất.
image.brief: [ảnh] Dương xỉ và rêu mọc bám trên một cành cây lớn trong rừng mưa, không có phong lan (ảnh đã chọn); không người, không nhãn, không chữ. Commons CC0 hay CC BY (không CC BY-SA). Cắt khung 3:2. Chữ đoạn đọc nhắc phong lan vẫn đúng: dương xỉ cũng là cây biểu sinh. Từ khoá tìm ảnh (EN): epiphytic ferns moss rainforest tree branch
image.alt.en: Ferns and moss growing on a rainforest branch
image.alt.vi: Dương xỉ và rêu mọc trên cành cây trong rừng mưa
fact.en: Some epiphytes hold rainwater in a cup of leaves. Tiny frogs raise tadpoles there!
fact.vi: Có loài cây biểu sinh giữ nước mưa trong một chiếc cốc bằng lá. Ếch tí hon còn nuôi nòng nọc trong đó!
> [CẦN KIỂM] (1) Rừng mưa có tầng tán dày; vài cây vượt tán cao hơn; tầng dưới tối, nhiều cây ưa bóng có lá to. (2) Cây biểu sinh (phong lan, dương xỉ, dứa cảnh) sống bám trên cây khác để gần ánh sáng, lấy nước từ mưa và không khí, không hút nhựa cây chủ. (3) `fact`: cây họ dứa (bromeliad) ở châu Mỹ giữ nước trong nõn lá; một số loài ếch phi tiêu thả nòng nọc vào đó. Nguồn (chưa mở): Smithsonian Tropical Research Institute, "Bromeliads"; Encyclopaedia Britannica, "Epiphyte", "Tropical rainforest: vertical layers"; Smithsonian's National Zoo, "Poison dart frogs". `fact` mười và năm từ. Không trùng `fact` thẻ thưởng.
> Câu "many plants grow huge leaves to catch dim light" là nền cho thẻ Chơi `arrange_leaves` và lựa chọn q4.

#### think read_think_climb
label.en: Climb up towards the light
label.vi: Leo lên phía ánh sáng
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `lightThink` khung tròn nền kem: một thân cây lớn sẫm màu trong rừng tối, một dây leo xanh quấn quanh thân vươn lên, đỉnh khung có vệt sáng vàng. Ba lựa chọn cùng khung tròn, cùng thân cây, cùng vệt sáng. Không mũi tên, không chữ.
image.alt.en: A green vine winding up a dark tree trunk
image.alt.vi: Dây leo xanh quấn quanh một thân cây tối

#### think read_think_perch
label.en: Grow up on a high branch
label.vi: Mọc trên cành cao
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khung tròn: một khóm cây nhỏ có hoa tím đậu trên cành cao của thân cây, gần vệt sáng, không có đất. Không mũi tên, không chữ.
image.alt.en: A small flowering plant sitting on a high branch
image.alt.vi: Khóm cây nhỏ có hoa đậu trên cành cao

#### think read_think_stay
label.en: Stay small on the floor
label.vi: Nằm nhỏ dưới nền rừng
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khung tròn: một cây con nhỏ dưới gốc thân cây, trong bóng tối, vệt sáng ở xa phía trên. Không mũi tên, không chữ.
image.alt.en: A small plant in the shade at the tree's foot
image.alt.vi: Cây nhỏ trong bóng tối dưới gốc cây
> Ba hình là cách nghĩ, không chấm; đoạn ba nói cả leo lẫn mọc trên cành, và có cây vẫn sống dưới nền tối với lá to. Câu hỏi hai câu, bảy và chín từ; lựa chọn dài nhất năm từ.

#### paragraph read_p4
text.en: In poor, boggy soil, **carnivorous** plants catch insects to get nutrients. A **pitcher plant** traps insects in a slippery cup. A Venus flytrap snaps its leaf shut. The insects add nutrients that the soil lacks. These plants still make their own food in their leaves, using sunlight.
text.vi: Ở đất lầy nghèo chất, cây ăn thịt bắt côn trùng để lấy chất khoáng. Cây nắp ấm nhốt côn trùng trong một chiếc cốc trơn. Cây bẫy ruồi gập lá lại thật nhanh. Côn trùng bù chất khoáng mà đất thiếu. Những cây này vẫn tự làm thức ăn trong lá nhờ ánh nắng.
image.brief: [ảnh] Một cây nắp ấm (*Nepenthes*, ví dụ *Nepenthes mirabilis* có ở Đông Nam Á và Việt Nam) với vài chiếc nắp ấm xanh pha đỏ treo ở đầu lá, mọc giữa cỏ ẩm, chụp gần; không côn trùng nhìn rõ trong nắp, không tay, không chậu có nhãn, không chữ. Commons CC0 hay CC BY (không CC BY-SA). Cắt khung 3:2. Từ khoá tìm ảnh (EN): Nepenthes pitcher plant wild pitchers
image.alt.en: A pitcher plant with cup traps hanging from its leaves
image.alt.vi: Cây nắp ấm có những chiếc bẫy hình cốc treo ở đầu lá
> [CẦN KIỂM] Cây ăn thịt thường sống ở đất lầy, đất chua nghèo đạm và lân; côn trùng bổ sung chất khoáng (nhất là đạm), cây vẫn quang hợp để làm thức ăn. Nắp ấm (*Nepenthes*) có miệng trơn, côn trùng trượt vào dịch ở đáy; cây bẫy ruồi (*Dionaea muscipula*) chỉ mọc tự nhiên ở vùng đầm lầy Bắc và Nam Carolina (Mỹ). *Nepenthes mirabilis* có ở Việt Nam. Nguồn (chưa mở): Royal Botanic Gardens Kew, "Carnivorous plants"; U.S. Fish and Wildlife Service, "Venus flytrap"; Encyclopaedia Britannica, "Pitcher plant". Tên VI "cây bẫy ruồi" (có nơi gọi "cây bắt ruồi"), "cây ăn thịt" cần chốt.
> Câu cuối chặn ý sai "cây ăn thịt sống bằng côn trùng" (câu q3).

#### paragraph read_p5
text.en: Well-suited plants make more seeds, so their features spread over many generations. A plant cannot choose its features. Each seed gets them from its parent plants. A seed that lands in the wrong place rarely grows. One that lands in the right place grows, and makes seeds of its own.
text.vi: Cây hợp nơi sống cho nhiều hạt hơn, nên đặc điểm của chúng lan rộng qua nhiều thế hệ. Cây không tự chọn đặc điểm của mình. Mỗi hạt nhận đặc điểm từ cây bố mẹ. Hạt rơi nhầm chỗ thì hiếm khi mọc được. Hạt rơi đúng chỗ thì mọc lên, rồi lại cho hạt.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `seedLanding` khung 3:2 (khung `read_paragraph`) nền kem: ba khung rời ngang hàng, đọc trái sang phải, không nối: trái một cây mẹ lá có mũi nhỏ giọt thả vài hạt; giữa hạt rơi xuống hai chỗ, một chỗ đất rừng ẩm có cây con mọc, một chỗ bãi đá khô hạt nằm trơ; phải chỗ đất rừng ẩm đã có nhiều cây cùng dáng lá mũi nhỏ giọt. Không mũi tên, không chữ, không số.
image.alt.en: Seeds fall; those in damp forest grow into many plants
image.alt.vi: Hạt rơi xuống; hạt ở đất rừng ẩm mọc thành nhiều cây
> Góc Scientist của bài (pm 05/12). Không nói "chọn lọc tự nhiên" (bài 6 đặt tên), không nói khác biệt giữa các cây con (bài 1, bài 6). "Wrong place", "right place" là cách nói cho bé 9–11, nghĩa là nơi đặc điểm của cây không hợp hay hợp.
> [CẦN KIỂM] Cây không tự đổi đặc điểm di truyền theo ý muốn; đặc điểm truyền qua hạt; cây hợp điều kiện sống sinh sản nhiều hơn. (Cây có thể thay đổi một ít trong đời theo môi trường, ví dụ lá ở chỗ râm to hơn; chữ cho trẻ không nói ngược điều này, chỉ nói "cannot choose".) Nguồn (chưa mở): University of California Museum of Paleontology (UCMP), "Understanding Evolution: Natural selection"; Natural History Museum (London), "What is natural selection?".

### new_words
id: 6af0ee43-5383-4647-9da8-18c54acf7b26
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: drip_tip, canopy, epiphyte, carnivorous

## Chơi

> **Ráp hình** `arrange_board` / `stack` (khớp `thinking_tool: layer`): bốn tầng rừng mưa, trên xuống, mỗi tầng một cây hợp lượng ánh sáng ở đó. Bốn ô **không ô mốc**, không nhãn tầng, có hình nền; bé đặt cả bốn thẻ. Chế độ `check_all`.
> Bậc 2 (bảng bậc SK-081, Scientist: `stack` không mốc). Bốn thẻ (trong `arrange_card_count` 4–6). Thẻ dựa vào đoạn ba: cây khổng lồ vượt tán, cây biểu sinh trên cành cao, lá to dưới bóng, cây gỗ con dưới nền tối.
> Bốn thẻ vuông giấy cắt cùng nền kem (một kiểu hình). Nhãn thẻ: EN dài nhất mười tám ký tự ("Orchid on a branch", "Tiny tree seedling"), VI dài nhất mười tám ("Cây gỗ con nhỏ xíu"); từ EN dài nhất tám ký tự ("seedling"). Dưới mức SK-116 (EN 22, VI 21, từ 10).
> Kề nhau: bài 5 `row`. Bài 3 của người A **không** dùng `stack` (đề xuất ở Thảo luận). Không trùng Quiz: q4 hỏi đặc điểm giúp lấy ánh sáng (phân loại), không xếp tầng.

### arrange
id: 9900808d-c6c8-4979-accd-6f39ef0cc289
type: arrange_board
version: 1
layout: stack
prompt.en: Put each plant in its rainforest layer, from the top down.
prompt.vi: Em đặt mỗi cây vào đúng tầng rừng mưa, từ trên xuống.
background_image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `rainLayers` khung 5:6: mặt cắt rừng mưa bốn dải ngang rõ, trên xuống: dải trời xanh sáng có vài ngọn cây khổng lồ nhô lên ở mép; dải tán lá xanh đậm dày; dải dưới tán xanh tối có vài thân cây; dải nền rừng nâu sẫm có lá rụng. Bốn ô trống ở giữa bốn dải. Không cây nào giống thẻ, không con vật, không mũi tên, không chữ.
background_image.alt.en: Four rainforest layers, from bright top to dark floor
background_image.alt.vi: Rừng mưa chia bốn tầng, trên sáng, nền rừng tối
messages.start.en: Think about how much light reaches each layer.
messages.start.vi: Em nghĩ xem mỗi tầng nhận được bao nhiêu ánh sáng.
messages.done.en: Yes! Each layer has plants that suit its light.
messages.done.vi: Đúng rồi! Mỗi tầng rừng có những cây hợp với ánh sáng ở đó.

#### slot arrange_s1
answer: arrange_giant

#### slot arrange_s2
answer: arrange_orchid

#### slot arrange_s3
answer: arrange_leaves

#### slot arrange_s4
answer: arrange_seedling

#### card arrange_leaves
label.en: Huge, wide leaves
label.vi: Lá to bản
image.brief: [hình vẽ] Giấy cắt style E (SK-109), thẻ vuông nền kem mẫu `layerCards`: một cây bụi thấp có ba bốn chiếc lá rất to, rộng hình tim, trong bóng xanh tối, một vệt sáng nhỏ rọi xuống. Bốn thẻ cùng nền kem, cùng khung, cùng cỡ chủ thể. Khác lựa chọn `q4_leaves` (bố cục, dáng lá khác). Không mũi tên, không chữ.
image.alt.en: A low plant with huge, heart-shaped leaves in shade
image.alt.vi: Cây thấp có lá rất to hình tim trong bóng râm
feedback.en: Wide leaves catch the little light that gets through the roof.
feedback.vi: Lá to bản hứng chút ánh sáng lọt qua mái tán.

#### card arrange_seedling
label.en: Tiny tree seedling
label.vi: Cây gỗ con nhỏ xíu
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng thẻ: một cây gỗ con hai lá mọc giữa lá rụng nâu trên đất sẫm, rất ít sáng. Không mũi tên, không chữ.
image.alt.en: A tiny tree seedling among dark fallen leaves
image.alt.vi: Cây gỗ con nhỏ xíu giữa lá rụng sẫm màu
feedback.en: A young tree starts life on the dark ground, waiting for light.
feedback.vi: Cây gỗ con bắt đầu sống trên mặt đất tối, chờ ánh sáng.

#### card arrange_giant
label.en: Giant tree crown
label.vi: Tán cây khổng lồ
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng thẻ: ngọn một cây rất cao xoè tán rộng dưới trời xanh và Mặt Trời, bên dưới chỉ thấy mép những tán lá khác thấp hơn. Không mũi tên, không chữ.
image.alt.en: A huge tree crown in the sunshine above other trees
image.alt.vi: Tán cây khổng lồ dưới nắng, cao hơn các cây khác
feedback.en: This crown is so high that it gets full sun and strong wind.
feedback.vi: Tán cây này cao tới mức đón trọn nắng và gió mạnh.

#### card arrange_orchid
label.en: Orchid on a branch
label.vi: Lan bám trên cành
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng thẻ: một khóm phong lan hoa trắng tím bám trên cành cây giữa tán lá xanh, rễ trắng ôm cành, có nắng xuyên qua lá. Không mũi tên, không chữ.
image.alt.en: An orchid clinging to a branch among sunny leaves
image.alt.vi: Khóm phong lan bám trên cành giữa tán lá có nắng
feedback.en: This plant perches on a branch near the light, with no soil.
feedback.vi: Cây này bám trên cành, gần ánh sáng, không cần đất.
> Thẻ trong file không theo thứ tự đúng. `feedback` nói ánh sáng hay chỗ sống của chính thẻ, không nói tầng số mấy. `prompt` mười một từ; `start` tám từ (bốn mươi bảy ký tự); `done` chín từ (bốn mươi bảy ký tự EN, khoảng năm mươi tám VI); `feedback` dài nhất `arrange_leaves` (sáu mươi mốt ký tự EN), `arrange_orchid` (sáu mươi ba ký tự EN). Dưới bảy mươi tám EN, một trăm VI.
> Nhãn không lộ tầng (không viết "canopy", "floor", "shade"). Tầng hai là cây biểu sinh vì đoạn ba nói "grow high on branches"; tầng ba là lá to vì "below, it is dark… huge leaves".
> [CẦN KIỂM] Bốn tầng rừng mưa: tầng vượt tán (emergent), tầng tán (canopy, nhiều cây biểu sinh nhất), tầng dưới tán (understorey, cây bụi lá to ưa bóng), nền rừng (forest floor, rất ít sáng, cây con chờ khoảng trống). Nguồn (chưa mở): Encyclopaedia Britannica, "Tropical rainforest: vertical layers"; Rainforest Alliance, "Layers of the rainforest"; Mongabay Kids, "Rainforest layers".

## Quiz

> Hình tư duy: layer (lộ trình ở `_topic.md`).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Năm format: `single_choice` bốn lựa chọn (q1, q5), `fill_blank_bank` (q2, câu Từ mới), `true_false` (q3; q6 lời Na), `multi_choice` (q4, năm lựa chọn, **ba** đáp án đúng). Một câu misconception: q6 `plants_grow_features_when_needed` (thêm vào `_topic.md`).
> Dãy format sc · fbb · tf · mc · sc · tf. Khác bài 5 (tf · sc · fbb · mc · sc · tf); bài 3 của người A cần khác dãy này (Thảo luận).
> Kiểu hình: q1, q2, q4, q5 toàn giấy cắt; q3, q6 ảnh thật (một hình mỗi câu).

### q1
id: 13f073e6-3a03-4f15-bf40-caadba5a76a2
format: single_choice
version: 1
dok: 1
prompt.en: What does a drip tip help a rainforest leaf do?
prompt.vi: Mũi nhỏ giọt giúp lá cây rừng mưa làm gì?
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 4:3 nền kem: vài chiếc lá rừng mưa xanh bóng dưới màn mưa, chóp lá không vẽ rõ (che bởi lá khác). Không mũi tên, không chữ.
image.alt.en: Shiny rainforest leaves in the rain
image.alt.vi: Lá rừng mưa xanh bóng dưới mưa
hint.en: Think about what heavy rain does to a leaf every day.
hint.vi: Em nghĩ xem mưa to ngày nào cũng làm gì với chiếc lá.
explanation_correct.en: Yes. Rain runs off the point, so the leaf dries fast.
explanation_correct.vi: Đúng rồi. Nước mưa chảy khỏi chóp lá, nên lá mau khô.
explanation_wrong.en: The answer is letting rain run off fast. Then the leaf dries quickly.
explanation_wrong.vi: Đáp án là cho nước mưa chảy đi nhanh. Nhờ vậy lá mau khô.
> DOK 1: nhớ lại đoạn hai. Bốn lựa chọn giấy cắt khung tròn nền kem, cùng một chiếc lá gốc. Hình câu hỏi app ẩn.

#### option q1_shed
correct: true
label.en: Let rain run off fast
label.vi: Cho nước mưa chảy đi nhanh
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `leafJobs` khung tròn nền kem: một chiếc lá xanh có chóp dài, vài giọt nước trượt dọc gân lá xuống chóp, một giọt đang rơi khỏi chóp. Bốn lựa chọn cùng khung tròn, cùng nền. Không mũi tên, không chữ.
image.alt.en: Water drops sliding off a long leaf tip
image.alt.vi: Giọt nước trượt khỏi chóp lá dài

#### option q1_catch
correct: false
feedback.en: Catching insects is the job of a pitcher plant's slippery cup.
feedback.vi: Bắt côn trùng là việc của chiếc cốc trơn ở cây nắp ấm.
label.en: Catch insects
label.vi: Bắt côn trùng
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khung tròn: một chiếc nắp ấm xanh pha đỏ, một con ruồi nhỏ bay gần miệng nắp. Không mũi tên, không chữ.
image.alt.en: A fly flying near a pitcher plant's cup
image.alt.vi: Con ruồi bay gần miệng nắp ấm

#### option q1_store
correct: false
feedback.en: A drip tip lets water go. It does not keep water in.
feedback.vi: Mũi nhỏ giọt để nước đi. Nó không giữ nước lại.
label.en: Store water inside
label.vi: Trữ nước bên trong
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khung tròn: một chiếc lá dày mọng nước, phồng tròn như cái gối nhỏ. Không mũi tên, không chữ.
image.alt.en: A thick, swollen leaf full of water
image.alt.vi: Chiếc lá dày, mọng đầy nước

#### option q1_climb
correct: false
feedback.en: Climbing plants grip trunks with their stems, not with leaf tips.
feedback.vi: Cây leo bám vào thân cây bằng thân của nó, không bằng chóp lá.
label.en: Hold on to a tree
label.vi: Bám vào thân cây
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khung tròn: tua cuốn xanh của một dây leo quấn chặt quanh một thân cây nâu. Không mũi tên, không chữ.
image.alt.en: A green tendril wrapped around a brown trunk
image.alt.vi: Tua cuốn xanh quấn quanh thân cây nâu

### q2
id: b1fc9312-5adb-4fb6-9735-f0f55c68db6d
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 4:3 nền kem: một cành cây lớn trong rừng mưa, trên cành có hai khóm phong lan hoa trắng, rễ trắng ôm cành, không có đất. Không mũi tên, không chữ.
image.alt.en: Two orchids growing on a big branch
image.alt.vi: Hai khóm phong lan mọc trên một cành lớn
sentence.en: Orchids that grow on high branches, without soil, are {1}.
sentence.vi: Phong lan mọc trên cành cao, không cần đất, là {1}.
answers: q2_epiphytes
hint.en: Think about the plants that perch up in the canopy.
hint.vi: Em nghĩ tới những cây đậu trên cao ở tầng tán.
explanation_correct.en: Yes. Epiphytes perch high up, close to the light.
explanation_correct.vi: Đúng rồi. Cây biểu sinh đậu trên cao, gần ánh sáng.
explanation_wrong.en: The word is epiphytes: plants that grow on other plants, not in soil.
explanation_wrong.vi: Từ cần điền là cây biểu sinh: cây mọc trên cây khác, không mọc trong đất.
> Câu Từ mới (SK-047), DOK 2: áp định nghĩa vào phong lan. Ô trống là từ core `epiphyte` (số nhiều "-s"). Câu không chứa "epiphyte". Bốn thẻ danh từ số nhiều; `drip tips` là từ core, `pitcher plants` là từ `extra`, `seedlings` là từ đã học. Câu mười từ kể `{1}`. Bốn thẻ giấy cắt khung vuông 1:1 (khung `bank`) nền kem. Hình câu hỏi app ẩn.

#### bank q2_epiphytes
label.en: epiphytes
label.vi: cây biểu sinh
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `wordFour` khung vuông 1:1 nền kem: hai khóm cây nhỏ (một dương xỉ, một cây lá dài) bám trên một cành cây, rễ ôm cành, không đất. Bốn thẻ cùng khung vuông, cùng nền. Khác hình câu hỏi (không có hoa lan). Không mũi tên, không chữ.
image.alt.en: A fern and a small plant clinging to a branch
image.alt.vi: Dương xỉ và một cây nhỏ bám trên cành

#### bank q2_drip_tips
label.en: drip tips
label.vi: mũi nhỏ giọt
feedback.en: Drip tips are the pointed ends of leaves, not whole plants.
feedback.vi: Mũi nhỏ giọt là chóp nhọn của lá, không phải cả một cây.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khung: ba chiếc lá xanh có chóp dài, mỗi chóp treo một giọt nước. Khác lựa chọn `q1_shed` (ba lá, không có giọt đang rơi). Không mũi tên, không chữ.
image.alt.en: Three leaves with long tips, each holding a drop
image.alt.vi: Ba chiếc lá chóp dài, mỗi chóp treo một giọt nước

#### bank q2_seedlings
label.en: seedlings
label.vi: cây con
feedback.en: Seedlings are young plants that grow up from the soil.
feedback.vi: Cây con là cây non mọc lên từ đất.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khung: ba cây con hai lá mọc từ đất nâu. Không mũi tên, không chữ.
image.alt.en: Three small seedlings growing from brown soil
image.alt.vi: Ba cây con nhỏ mọc từ đất nâu

#### bank q2_pitcher_plants
label.en: pitcher plants
label.vi: cây nắp ấm
feedback.en: Pitcher plants grow in boggy ground and catch insects in cups.
feedback.vi: Cây nắp ấm mọc ở đất lầy và bắt côn trùng bằng những chiếc cốc.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khung: hai chiếc nắp ấm xanh pha đỏ đứng trên đất lầy ẩm, không côn trùng. Khác lựa chọn `q1_catch` (hai nắp, không ruồi). Không mũi tên, không chữ.
image.alt.en: Two pitcher plant cups on wet, boggy ground
image.alt.vi: Hai chiếc nắp ấm trên đất lầy ẩm

### q3
id: 51fe007d-18be-49ca-a736-286c4c8e56a2
format: true_false
version: 1
dok: 2
prompt.en: A pitcher plant gets all its food from the insects it catches.
prompt.vi: Cây nắp ấm lấy toàn bộ thức ăn từ côn trùng nó bắt được.
image.brief: Dùng lại hình `read_p4`. Từ khoá tìm ảnh (EN): Nepenthes pitcher plant wild pitchers
image.alt.en: A pitcher plant with cup traps hanging from its leaves
image.alt.vi: Cây nắp ấm có những chiếc bẫy hình cốc treo ở đầu lá
answer: false
hint.en: Think about what the plant's green leaves do in sunlight.
hint.vi: Em nghĩ xem lá xanh của cây làm gì dưới ánh nắng.
explanation_correct.en: A pitcher plant makes its food in its leaves; insects only add nutrients.
explanation_correct.vi: Cây nắp ấm tự làm thức ăn trong lá; côn trùng chỉ bù thêm chất khoáng.
explanation_wrong.en: It is false. The plant makes food using sunlight, and insects add nutrients.
explanation_wrong.vi: Câu này sai. Cây làm thức ăn nhờ ánh nắng, còn côn trùng bù chất khoáng.
feedback_true.en: Its green leaves still make food from sunlight. Insects add missing nutrients.
feedback_true.vi: Lá xanh của cây vẫn làm thức ăn nhờ ánh nắng. Côn trùng bù chất khoáng còn thiếu.
> DOK 2: tách "thức ăn" (cây tự làm) với "chất khoáng" (côn trùng bù), áp đoạn bốn và kiến thức lá làm thức ăn (Discoverer *Cây sống thế nào?* bài 3). `explanation_correct` đứng một mình (thẻ ôn), mười hai từ. Ảnh hiện một lần trong lượt (đoạn bốn không tính lượt).

### q4
id: f679cd44-e9ac-4cca-b010-b123f0aab833
format: multi_choice
version: 1
dok: 2
prompt.en: Which features help a plant get more light in a dark forest?
prompt.vi: Những đặc điểm nào giúp cây lấy được nhiều ánh sáng hơn trong rừng tối?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 4:3 nền kem: nền rừng tối, một vệt nắng mảnh rọi xuống giữa các thân cây. Không cây nào giống lựa chọn, không mũi tên, không chữ.
image.alt.en: A thin sunbeam shining into a dark forest
image.alt.vi: Một vệt nắng mảnh rọi vào rừng tối
hint.en: Think about where the light is, and how a plant could reach it.
hint.vi: Em nghĩ xem ánh sáng ở đâu, và cây có thể tới đó bằng cách nào.
explanation_correct.en: Yes. Wide leaves, perching high and climbing all help a plant catch light.
explanation_correct.vi: Đúng rồi. Lá rộng, mọc trên cao và leo lên đều giúp cây hứng ánh sáng.
explanation_wrong.en: Three are right: very wide leaves, growing on a high branch, and climbing a trunk.
explanation_wrong.vi: Có ba đáp án đúng: lá rất rộng, mọc trên cành cao, và leo lên thân cây.
> DOK 2: phân loại đặc điểm theo việc nó giúp (ánh sáng, mưa, chất khoáng), áp đoạn hai tới bốn. `multi_choice` năm lựa chọn, **ba** đáp án đúng (SK-047). Hai lựa chọn sai là hai đặc điểm thật của bài nhưng giúp việc khác. Năm lựa chọn giấy cắt khung tròn nền kem. Hình câu hỏi app ẩn.

#### option q4_leaves
correct: true
label.en: Very wide leaves
label.vi: Lá rất rộng
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `lightFive` khung tròn nền kem: một chiếc lá rất rộng hình bầu dục nằm ngang dưới một vệt sáng nhỏ. Năm lựa chọn cùng khung tròn, cùng nền. Khác thẻ `arrange_leaves` (một lá, không cây bụi). Không mũi tên, không chữ.
image.alt.en: One very wide leaf under a small patch of light
image.alt.vi: Một chiếc lá rất rộng dưới vệt sáng nhỏ

#### option q4_perch
correct: true
label.en: Growing on a high branch
label.vi: Mọc trên cành cao
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khung tròn: một cây biểu sinh lá dài như dải băng mọc trên cành cao, nắng chiếu tới. Khác thẻ `arrange_orchid` (không hoa, lá dải). Không mũi tên, không chữ.
image.alt.en: A strap-leaved plant up on a sunny branch
image.alt.vi: Cây lá dài như dải băng trên cành cao có nắng

#### option q4_climb
correct: true
label.en: Climbing up a trunk
label.vi: Leo lên thân cây
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khung tròn: một dây leo lá tròn bò dọc thân cây lên tới chỗ có nắng. Khác lựa chọn `q1_climb` (thấy cả dây leo, không chỉ tua cuốn). Không mũi tên, không chữ.
image.alt.en: A vine climbing a trunk up into the sunlight
image.alt.vi: Dây leo bò dọc thân cây lên chỗ có nắng

#### option q4_cup
correct: false
feedback.en: A slippery cup helps the plant get nutrients from insects, not light.
feedback.vi: Chiếc cốc trơn giúp cây lấy chất khoáng từ côn trùng, không phải ánh sáng.
label.en: A slippery insect cup
label.vi: Chiếc cốc trơn bắt côn trùng
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khung tròn: một chiếc nắp ấm đứng một mình, miệng bóng loáng. Không côn trùng, không mũi tên, không chữ.
image.alt.en: A single pitcher plant cup with a shiny rim
image.alt.vi: Một chiếc nắp ấm có miệng bóng loáng

#### option q4_tip
correct: false
feedback.en: A drip tip helps with heavy rain, not with reaching light.
feedback.vi: Mũi nhỏ giọt giúp cây với mưa to, không giúp vươn tới ánh sáng.
label.en: A drip tip on each leaf
label.vi: Mũi nhỏ giọt trên mỗi lá
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khung tròn: một cành nhỏ có bốn lá chóp dài, không giọt nước. Không mũi tên, không chữ.
image.alt.en: A twig with four long-tipped leaves
image.alt.vi: Cành nhỏ có bốn chiếc lá chóp dài

### q5
id: 0e7c03f8-cea9-4c67-b3e4-e2b8e91954dd
format: single_choice
version: 1
dok: 3
prompt.en: Most plants in a rainforest have drip-tip leaves. What best explains this?
prompt.vi: Phần lớn cây trong rừng mưa có lá mũi nhỏ giọt. Điều gì giải thích hợp lý nhất?
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 4:3 nền kem: một góc rừng mưa nhiều cây khác nhau, lá cây nào cũng có chóp dài, mưa rơi. Không mũi tên, không chữ.
image.alt.en: Many rainforest plants, all with long-tipped leaves
image.alt.vi: Nhiều cây rừng mưa, lá cây nào cũng có chóp dài
hint.en: Think about where each seed gets its features, and which plants make more seeds.
hint.vi: Em nghĩ xem mỗi hạt nhận đặc điểm từ đâu, và cây nào cho nhiều hạt hơn.
explanation_correct.en: Yes. Drip-tip plants grew well and made more seeds, so the feature spread.
explanation_correct.vi: Đúng rồi. Cây có mũi nhỏ giọt mọc tốt và cho nhiều hạt hơn, nên đặc điểm ấy lan rộng.
explanation_wrong.en: Plants with drip tips made more seeds, and their young had drip tips too.
explanation_wrong.vi: Cây có mũi nhỏ giọt cho nhiều hạt hơn, và cây con cũng có mũi nhỏ giọt.
> DOK 3 "chọn lý do đúng nhất": nối đoạn hai (mũi nhỏ giọt có ích khi mưa nhiều) với đoạn năm (cây hợp nơi sống cho nhiều hạt, đặc điểm truyền qua hạt). Lựa chọn `q5_grew` bắt ý sai cùng họ với q6 nhưng ở dạng khác (cây tự mọc đặc điểm khi bị ướt); câu này không gắn key. Câu hỏi hai câu, chín và năm từ. Bốn lựa chọn giấy cắt khung tròn nền kem. Hình câu hỏi app ẩn.

#### option q5_seeds
correct: true
label.en: Drip-tip plants made more seeds over generations
label.vi: Cây có mũi nhỏ giọt cho nhiều hạt hơn qua nhiều thế hệ
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `tipWhy` khung tròn nền kem: một cây mẹ lá chóp dài, quanh gốc là nhiều cây con cùng dáng lá chóp dài. Bốn lựa chọn cùng khung tròn, cùng nền đất rừng. Không mũi tên, không chữ.
image.alt.en: A drip-tip plant with many young plants like it
image.alt.vi: Cây lá chóp dài cùng nhiều cây con giống nó

#### option q5_grew
correct: false
feedback.en: A plant cannot grow a new feature just because it gets wet.
feedback.vi: Cây không thể mọc đặc điểm mới chỉ vì bị ướt.
label.en: Each plant grew drip tips when it got wet
label.vi: Mỗi cây tự mọc mũi nhỏ giọt khi bị ướt
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khung tròn: một cây lá tròn đứng dưới mưa, một chiếc lá của nó đang kéo dài chóp ra như đang cố vươn. Không mũi tên, không chữ.
image.alt.en: A round-leaved plant in the rain, stretching one leaf
image.alt.vi: Cây lá tròn dưới mưa đang kéo dài một chiếc lá

#### option q5_rain
correct: false
feedback.en: Rain runs off leaves. It cannot pull a leaf into a new shape.
feedback.vi: Nước mưa chảy khỏi lá. Mưa không kéo được lá thành hình mới.
label.en: Rain stretched the leaves into points
label.vi: Mưa kéo lá dài ra thành chóp nhọn
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khung tròn: những vệt mưa xiên rơi lên một chiếc lá tròn. Không mũi tên, không chữ.
image.alt.en: Slanting rain falling on a round leaf
image.alt.vi: Mưa xiên rơi lên một chiếc lá tròn

#### option q5_all
correct: false
feedback.en: Plants in many dry or cold places have no drip tips at all.
feedback.vi: Cây ở nhiều nơi khô hay lạnh hoàn toàn không có mũi nhỏ giọt.
label.en: Every plant on Earth has drip tips
label.vi: Cây nào trên Trái Đất cũng có mũi nhỏ giọt
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khung tròn: ba cây nhỏ đứng cạnh nhau (một cây lá kim, một cây cỏ, một cây lá chóp dài). Không mũi tên, không chữ.
image.alt.en: A needle-leaved tree, grass and a drip-tip plant
image.alt.vi: Cây lá kim, cây cỏ và cây lá chóp dài

### q6
id: 27f6e586-8add-4973-8198-521e89d895d8
format: true_false
version: 1
dok: 3
misconception: plants_grow_features_when_needed
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Put any plant in poor soil, and it will start catching insects.
statement.vi: Trồng cây nào vào đất nghèo chất, cây đó cũng sẽ bắt đầu bắt côn trùng.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Một cây bẫy ruồi (*Dionaea muscipula*) mọc trên đất lầy rêu, vài chiếc bẫy mở có viền gai mềm, chụp gần; không côn trùng nhìn rõ, không tay, không chậu có nhãn, không chữ. Commons CC0 hay CC BY (không CC BY-SA). Cảnh làm Na nghĩ "cây nào ở đất nghèo cũng sẽ thành như vậy", không lộ đáp án. Từ khoá tìm ảnh (EN): Venus flytrap open traps bog
image.alt.en: A Venus flytrap with its traps open
image.alt.vi: Cây bẫy ruồi đang mở bẫy
hint.en: Think about a bean plant growing in poor, sandy soil.
hint.vi: Em nghĩ tới một cây đậu mọc trên đất cát nghèo chất.
explanation_correct.en: A plant cannot grow a new feature when it needs one. Its features come from its parent plants.
explanation_correct.vi: Cây không thể mọc thêm đặc điểm mới khi cần. Đặc điểm của cây đến từ cây bố mẹ.
explanation_wrong.en: Na is not right. Only plants whose parents had traps can catch insects.
explanation_wrong.vi: Na chưa đúng. Chỉ cây có bố mẹ mang bẫy mới bắt được côn trùng.
feedback_true.en: A bean plant in poor soil just grows weakly. It grows no traps.
feedback_true.vi: Cây đậu ở đất nghèo chỉ mọc yếu đi. Nó không mọc ra bẫy.
> DOK 3: bắt lỗi lời Na (ý sai `plants_grow_features_when_needed`: cây mọc đặc điểm khi cần). `explanation_correct` đứng một mình (thẻ ôn), hai câu mười một và bảy từ. Lời Na mười một từ.
> [CẦN KIỂM] Cây không bắt côn trùng thì ở đất nghèo chỉ còi cọc, không phát triển bẫy; bẫy là đặc điểm di truyền của nhóm cây ăn thịt. Nguồn như đoạn bốn và đoạn năm.

## Câu hỏi mở

> DOK 3, góc Scientist của bài: bé nối đoạn năm (hạt nhận đặc điểm từ cây bố mẹ; cây hợp nơi sống cho nhiều hạt) với một ví dụ đoạn hai tới bốn. Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: cce2751b-918b-4929-bb87-dd9c998cac99
type: open_response
version: 1
dok: 3
prompt.en: Why do most plants in a rainforest suit the rainforest so well?
prompt.vi: Vì sao phần lớn cây trong rừng mưa lại hợp với rừng mưa đến vậy?
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung 5:2 (khung `open_response`) nền kem: toàn cảnh rừng mưa ngang, thấy đủ bốn tầng (ngọn cây khổng lồ, tầng tán, cây lá to dưới bóng, nền rừng), mưa nhẹ. Vẽ riêng đúng khung, không dùng lại hình nền Chơi. Không con vật, không mũi tên, không chữ.
image.alt.en: A wide rainforest with tall trees and plants below
image.alt.vi: Toàn cảnh rừng mưa có cây cao và cây bên dưới
hints.1.en: Think about where seeds land, and which ones grow well.
hints.1.vi: Em nghĩ xem hạt rơi ở những đâu, và hạt nào mọc tốt.
hints.2.en: Think about what each seed gets from its parent plants.
hints.2.vi: Em nghĩ xem mỗi hạt nhận được gì từ cây bố mẹ.
sample.en: Seeds land in many places, but only well-suited ones grow well there. They make more seeds with the same features. Over many generations, the place fills with plants that suit it.
sample.vi: Hạt rơi ở nhiều nơi, nhưng chỉ hạt của cây hợp nơi sống mới mọc tốt ở đó. Chúng cho thêm nhiều hạt mang cùng đặc điểm. Qua nhiều thế hệ, nơi ấy đầy những cây hợp với nó.
> Câu hỏi mười hai từ; câu mẫu ba mươi mốt từ (giới hạn bốn mươi), câu dài nhất mười hai từ. Ba ý không trùng chữ gợi ý.

#### point open_suited
text.en: Suited plants grow well
text.vi: Cây hợp nơi sống mọc tốt
#### point open_seeds
text.en: They make more seeds
text.vi: Chúng cho nhiều hạt hơn
#### point open_parents
text.en: Seeds carry parents' features
text.vi: Hạt mang đặc điểm của cây bố mẹ

## Từ vựng

> Bốn từ core (drip tip, canopy, epiphyte, carnivorous) và một từ `extra` (pitcher plant). Cả năm in đậm một lần ở phần Đọc: `**drip tips**` (đoạn hai), `**canopy**`, `**Epiphytes**{epiphyte}` (đoạn ba), `**carnivorous**`, `**pitcher plant**` (đoạn bốn). `nutrient` (Discoverer *Cây sống thế nào?* bài 4), `orchid` (Discoverer *Bảo vệ thiên nhiên* bài 5), `adapted` (Discoverer bài 9), `generation` (Scientist *Lịch sử Trái Đất* bài 7), `seed` không lặp.

### drip_tip
id: 2730447d-3506-45c5-b558-3978ad55e568
tier: core
term.en: drip tip
term.vi: mũi nhỏ giọt
example.en: Rain drips off the drip tip of a rainforest leaf.
example.vi: Nước mưa nhỏ xuống từ mũi nhỏ giọt của lá cây rừng mưa.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: A pointed leaf tip with a raindrop hanging from it
image.alt.vi: Chóp lá nhọn có một giọt mưa treo ở đầu

### canopy
id: db88a7a4-2baf-4ba8-b3fd-5049cc460239
tier: core
term.en: canopy
term.vi: tầng tán
example.en: Many birds and monkeys live high up in the canopy.
example.vi: Nhiều loài chim và khỉ sống trên cao ở tầng tán.
image.brief: [ảnh] Tán rừng mưa nhìn từ trên cao hay từ ngang tầm ngọn cây, một mái lá xanh dày liền nhau, vài ngọn cây nhô cao hơn; không người, không cầu treo, không nhà, không chữ. Commons CC0 hay CC BY (không CC BY-SA). Khung thẻ từ 4:3. Từ khoá tìm ảnh (EN): rainforest canopy from above treetops
image.alt.en: A thick green roof of rainforest treetops
image.alt.vi: Mái lá xanh dày của những ngọn cây rừng mưa

### epiphyte
id: bb42ded9-685e-4127-ac72-719802afc3de
tier: core
term.en: epiphyte
term.vi: cây biểu sinh
example.en: A fern growing on a branch is an epiphyte.
example.vi: Cây dương xỉ mọc trên cành là một cây biểu sinh.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: Ferns and moss growing on a rainforest branch
image.alt.vi: Dương xỉ và rêu mọc trên cành cây trong rừng mưa
> Câu ví dụ đổi phong lan → dương xỉ (05/12, lượt 9) cho khớp ảnh `read_p3` (dương xỉ và rêu, không phong lan).

### carnivorous
id: 370f9896-d012-4b69-8b19-672c8abefca2
tier: core
term.en: carnivorous
term.vi: ăn thịt
example.en: A Venus flytrap is a carnivorous plant.
example.vi: Cây bẫy ruồi là một loài cây ăn thịt.
image.brief: Dùng lại hình `q6`.
image.alt.en: A Venus flytrap with its traps open
image.alt.vi: Cây bẫy ruồi đang mở bẫy

### pitcher_plant
id: 9458a7c7-66fd-4229-a8fd-fbc1a637e795
tier: extra
term.en: pitcher plant
term.vi: cây nắp ấm
example.en: Insects slip into the cup of a pitcher plant.
example.vi: Côn trùng trượt chân rơi vào chiếc cốc của cây nắp ấm.
image.brief: Dùng lại hình `q2_pitcher_plants`.
image.alt.en: Two pitcher plant cups on wet, boggy ground
image.alt.vi: Hai chiếc nắp ấm trên đất lầy ẩm
> Câu ví dụ EN chín, tám, tám, bảy, chín từ.

## Thưởng

### nepenthes_rajah
id: f2ac4f83-4019-4277-a49e-54219e085522
set: adaptations
rarity: common
name.en: Giant pitcher plant
name.vi: Cây nắp ấm khổng lồ
tag.en: The biggest pitchers of all
tag.vi: Những chiếc nắp ấm to nhất
fact.en: Its biggest pitchers are taller than a school ruler and hold two litres!
fact.vi: Chiếc nắp ấm to nhất của nó cao hơn cây thước kẻ ở trường và chứa được hai lít!
image.brief: [ảnh] Cây nắp ấm *Nepenthes rajah* ngoài tự nhiên (Borneo), một hay hai chiếc nắp to màu đỏ tía, nắp đậy hé mở, nằm trên nền đất rừng có rễ và lá (ảnh đã chọn chụp ở Kinabalu); không tay, không người, không thước, không nhãn, không chữ. Commons CC0 hay CC BY (không CC BY-SA). Thẻ vuông. Từ khoá tìm ảnh (EN): Nepenthes rajah giant pitcher
image.alt.en: A huge reddish-purple pitcher on the forest floor
image.alt.vi: Chiếc nắp ấm to màu đỏ tía trên nền rừng
> [CẦN KIỂM] *Nepenthes rajah* (núi Kinabalu, Borneo): nắp cao tới khoảng bốn mươi xăng-ti-mét, chứa tới khoảng ba lít rưỡi nước và dịch. Chữ cho trẻ nói "taller than a school ruler" (thước ba mươi xăng-ti-mét) và "hold two litres" (an toàn dưới mức tối đa). Nguồn (chưa mở): Royal Botanic Gardens Kew, "Nepenthes rajah"; IUCN Red List, "Nepenthes rajah"; Encyclopaedia Britannica, "Pitcher plant". Bộ thẻ `adaptations` ("Adaptation cards" · "Thẻ thích nghi", người A chốt). `fact` không trùng chữ đoạn bốn, không trùng `fact` đoạn ba.

## Ghi chú cho hoạ sĩ

- **Ảnh thật mới:** `read_p1` (cây con trên nền rừng), `read_p2` (lá có mũi nhỏ giọt và giọt nước), `read_p3` (dương xỉ và rêu trên cành, không phong lan; cũng dùng cho từ `epiphyte`), `read_p4` (cây nắp ấm *Nepenthes*), `q6` (cây bẫy ruồi), từ `canopy` (tán rừng mưa), thẻ thưởng (*Nepenthes rajah* trên nền đất rừng có rễ và lá). Không CC BY-SA, không ảnh AI, không rawpixel; không người, không tay, không chữ, không chậu có nhãn. Ảnh nắp ấm, bẫy ruồi không thấy côn trùng chết bên trong.
- **Ảnh đúng khoa học (luật khung 10):** `read_p2` phải là chóp lá dài thật (bồ đề hay lá cây rừng mưa), không phải lá nhọn thường; `read_p3` là cây bám trên cành sống (không phải cây mọc dưới đất cạnh thân); `read_p4` là *Nepenthes* (nắp treo ở đầu tua lá), không phải cây nắp ấm Bắc Mỹ *Sarracenia* (ống đứng từ đất); `q6` là *Dionaea muscipula*.
- **Mẫu giấy cắt của bài (đề xuất tên trong kit chủ đề):**
  - `lightThink`: ba `think` khung tròn (cùng thân cây tối và vệt sáng: dây leo quấn thân; khóm cây có hoa trên cành cao; cây nhỏ dưới gốc).
  - `seedLanding`: đoạn năm, ba khung rời ngang hàng (cây mẹ thả hạt; hạt rơi chỗ ẩm mọc, chỗ đá khô không mọc; chỗ ẩm đầy cây cùng dáng).
  - `rainLayers`: hình nền Chơi `stack` khung 5:6, bốn dải rừng mưa; `layerCards`: bốn thẻ Chơi vuông (tán cây khổng lồ; phong lan trên cành; cây bụi lá to; cây gỗ con).
  - `leafJobs`: bốn lựa chọn q1 khung tròn (giọt trượt khỏi chóp; ruồi gần nắp ấm; lá mọng nước; tua cuốn quấn thân) và hình câu q1.
  - `wordFour`: bốn thẻ q2 khung vuông (dương xỉ và cây nhỏ trên cành; ba lá chóp dài có giọt; ba cây con; hai nắp ấm) và hình câu q2 (hai khóm lan trên cành).
  - `lightFive`: năm lựa chọn q4 khung tròn (lá rất rộng; cây lá dải trên cành; dây leo lên chỗ nắng; nắp ấm một mình; cành bốn lá chóp dài) và hình câu q4 (vệt nắng vào rừng tối).
  - `tipWhy`: bốn lựa chọn q5 khung tròn (cây mẹ và cây con lá chóp dài; cây lá tròn kéo dài lá dưới mưa; mưa xiên lên lá tròn; ba cây khác nhau) và hình câu q5.
  - Câu hỏi mở: rừng mưa toàn cảnh khung 5:2, vẽ riêng (không `same_as` hình nền Chơi 5:6 hay đoạn đọc 3:2, tránh lệch khung như SK-108).
- **Không vẽ** mũi tên, chữ, số; không côn trùng bị nhốt hay chết; không người, không tay.
- **Một kiểu hình mỗi câu, mỗi kệ:** bốn thẻ Chơi cùng giấy cắt; q1, q2, q4, q5 toàn giấy cắt (cả hình câu hỏi bị ẩn); q3, q6 một ảnh thật.
- **Số hình cần làm:** ảnh thật mới bảy; hình giấy cắt mới khoảng ba mươi hai (đoạn năm; ba `think`; hình nền và bốn thẻ Chơi; hình câu và bốn lựa chọn q1; hình câu và bốn thẻ q2; hình câu và năm lựa chọn q4; hình câu và bốn lựa chọn q5; câu hỏi mở). Mượn: w1 (Discoverer `cay-song-the-nao/cay-thich-nghi-voi-noi-kho` `explore_mangrove`), w2 (`vong-doi-va-sinh-san/hat-hay-canh` `read_p3`, alt sửa).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p2` | đoạn hai, từ `drip_tip` | 2 |
| `read_p3` | đoạn ba, từ `epiphyte` | 2 |
| `read_p4` | đoạn bốn, hình câu q3 (hiện) | 2 |
| `q6` | hình câu q6 (hiện), từ `carnivorous` | 2 |
| `q2_pitcher_plants` | thẻ q2 (hiện), từ `pitcher_plant` | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: w1, w2 (mượn), bốn lựa chọn q1, bốn thẻ q2, `read_p4` (q3), năm lựa chọn q4, bốn lựa chọn q5, `q6`, câu hỏi mở. Không ảnh nào hiện hai lần. Thẻ Chơi không trùng ảnh lựa chọn nào (`option_and_card` 0).
- `explore_mangrove` (Discoverer) mượn sang bài này tính một chỗ ở bài này (luật 7 đếm trong một bài); `read_p3` của *Vòng đời* bài 5 cũng vậy.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` ×2 (w1 ôn `cay-song-the-nao/cay-thich-nghi-voi-noi-kho`, w2 ôn `vong-doi-va-sinh-san/hat-hay-canh`). Đọc: `read_passage` (năm đoạn, `stop.after: 2`, ba `think`, một `fact` ở đoạn ba, năm từ in đậm: `**drip tips**`, `**canopy**`, `**Epiphytes**{epiphyte}`, `**carnivorous**`, `**pitcher plant**`), `word_list` (bốn core). Chơi: `arrange_board` `stack` (bốn ô, không ô mốc, không nhãn tầng, có `background_image`). Không thí nghiệm. Quiz: `single_choice` ×2, `fill_blank_bank` (bốn thẻ), `true_false` ×2 (q6 lời Na), `multi_choice` (năm lựa chọn, ba đúng). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `nepenthes_rajah` (`common`, bộ `adaptations`).
- **Khoá từ vựng nhiều chữ:** `drip_tip` (term "drip tip"), `pitcher_plant` (term "pitcher plant"). In đậm `**drip tips**` (số nhiều), `**pitcher plant**`, `**Epiphytes**{epiphyte}` (viết hoa đầu câu, số nhiều).
- **Lộ trình:** khối `04-thuc-vat-thich-nghi` ở `_topic.md` nên là `thinking_tool: layer`, `play: arrange_board/stack`, `q5: single_choice`, `q6: true_false`, `tier: 2`; đề xuất ở ticket cho người A.
- **Recall và ảnh mượn:** w1 trỏ Discoverer `cay-song-the-nao/cay-thich-nghi-voi-noi-kho` (đã có id), w2 trỏ `vong-doi-va-sinh-san/hat-hay-canh` (đã có id). Chạy `ids` sau bài 1–3 của người A (bài 5, 6 trỏ về bài này).
- **Tham chiếu:** `misconception: plants_grow_features_when_needed` (q6) → `_topic.md` (B đã thêm cuối mục Misconceptions).
- **`play_message_long`:** mọi `feedback`, `messages` đếm tay dưới bảy mươi tám ký tự EN, một trăm ký tự VI; dài nhất `arrange_orchid` (sáu mươi ba EN).
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 38 · 47 · 45 · 47 · 50 = 227; câu Dừng lại nghĩ hai câu bảy và chín từ; câu hỏi mở mười hai; câu mẫu ba mươi mốt. Câu EN dài nhất mười lăm từ (gợi ý q5 mười bốn; `explanation_wrong` q4 mười bốn). Ký tự đoạn bốn, năm EN khoảng 275, nhờ máy đếm.
- **Giọng đọc:** VI không chữ số; nghe thử "mũi nhỏ giọt", "tầng tán", "cây biểu sinh", "cây nắp ấm", "cây bẫy ruồi". EN nghe thử "epiphytes", "carnivorous", "Venus flytrap".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** adaptation, rainforest, drip tip, mould, canopy, epiphyte, orchid, boggy, carnivorous, pitcher plant, Venus flytrap, nutrient, well-suited, generation, tendril (chỉ ở alt).
