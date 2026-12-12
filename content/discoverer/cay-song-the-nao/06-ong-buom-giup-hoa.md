---
id: 987bdfd1-26bc-4fc9-895d-ade990ebaff5
topic: cay-song-the-nao
slug: ong-buom-giup-hoa
order: 6
stage: core
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
thinking_tool: causal_chain
---

## Tiêu đề
en: Bees and butterflies help flowers
vi: Ong, bướm giúp hoa; vì sao chúng ít dần?
> Khớp từng chữ danh mục (`content/syllabus.json`, key `what-plants-do-and-what-they-need`, bài 6; bài mở rộng, không có lesson Oak).

## Mục tiêu
en: I can explain how bees and butterflies help flowers.
vi: Em giải thích được ong, bướm giúp hoa thế nào.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-095 lượt 6, ngày 02/12/2026. Mọi dòng `id:` để trống.
> Bài nối bài 5 (con vật mang phấn) và đào sâu một nhóm con vật thụ phấn. Ý "vì sao ít dần" nói nhẹ, một ô, không giọng doạ: ít hoa dại, ít chỗ làm tổ; không "pesticide", "pollution", "extinct", "climate change" (mục Chữ cấm, để #14). Ví dụ kết thúc bằng điều tốt (trồng hoa dại thì ong quay lại).
> G1–G5: ong mật, ong nghệ, bướm, chim ruồi, táo, bí ngô, xoài (nhiều châu lục). Không rủ bé chạm ong, bướm, không hái hoa (mục An toàn).

## Ý chính
1.en: Bees and butterflies visit flowers to drink nectar.
1.vi: Ong và bướm tới hoa để uống mật hoa.
2.en: Bees carry pollen between flowers, so plants make fruit.
2.vi: Ong mang phấn hoa giữa các bông hoa, nhờ đó cây kết quả.
3.en: With fewer flowers and nests, there are fewer bees.
3.vi: Có ít hoa và ít chỗ làm tổ thì ong cũng ít đi.
> Ba ý đi từ thấy được (bướm hút mật) tới hệ quả (cây kết quả) rồi tới chuỗi nhân quả (ít hoa, ít ong). Tám, chín và chín từ.
> K1–K16 (SK-157, 10/12, content-editor L): K1 đạt (ô đầu nhắc bài 5); K3 đạt ("pollinator" chỉ sau khi tả con vật mang phấn); K5 đạt (ô cuối trả lời câu trục); K8 đạt; K9 đạt; K10, K13 soát rồi; K14 tự đếm 1 từ mới (pollinator; nectar, pollen đã học ở bài 05, `nest` là từ thường), `--unbold group` dự kiến ≤ 3 sau khi bỏ `hive`, `wildflower`, `wild`, nhãn "Fewer bees"; K15 ≤ 3 ví dụ mỗi ô; K16 không số. Giọng không doạ: không "tuyệt chủng", "nguy cấp", "thuốc trừ sâu", "ô nhiễm"; không cảnh ong chết; ô cuối kết bằng hy vọng (hoa mọc lại thì ong quay về). Ghép ý chính (tính tay): ý ba ghép ô Fewer flowers (nguyên câu; chung với ô Sweet nectar chỉ "flowers"); ý một, hai giữ như cũ (gap 4, 4). Ý chính ba không còn "wild", "nesting".
> [CẦN KIỂM] Ong, bướm uống mật và ăn phấn; phấn dính vào lông, chân rồi rơi vào hoa khác. Ở nhiều nơi số ong hoang dã, bướm giảm, một nguyên nhân chính là mất nơi có hoa và chỗ làm tổ. Nguồn: U.S. Forest Service, "Pollinators"; FAO, "Why bees matter" (2018). Chữ cho bé không nói số, không nói "nguy cấp".

## Khởi động

> Hai câu, DOK một, hai dạng (w1 `true_false`, w2 `single_choice`). Bài này là bài thứ bảy mươi ba.
> - w1 ôn bài 5 (hôm trước): gió mang phấn cho một số cây.
> - w2 ôn bài 1 (năm bài trước, khoảng một tuần): rễ giữ cây trong đất.

### w1
id: fbb1258c-fdbe-4092-8160-6a77c5ff934c
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-song-the-nao/hoa-va-su-thu-phan
prompt.en: The wind carries pollen for some plants.
prompt.vi: Gió mang phấn hoa cho một số loài cây.
image.brief: Dùng lại hình `explore_wind` ở bài `cay-song-the-nao/hoa-va-su-thu-phan`. Từ khoá tìm ảnh (EN): grass flowers anthers pollen close up
image.alt.en: Grass flowers with tiny pollen sacs hanging out
image.alt.vi: Bông cỏ có những túi phấn nhỏ treo lủng lẳng
answer: true
hint.en: Think of corn and grasses swaying in the breeze.
hint.vi: Em nghĩ tới ngô và cỏ đung đưa trong gió nhé.
explanation_correct.en: Yes! Today we meet the animals that carry pollen.
explanation_correct.vi: Đúng rồi! Hôm nay mình gặp những con vật mang phấn.
explanation_wrong.en: Corn and grasses let the wind carry their pollen.
explanation_wrong.vi: Ngô và các loài cỏ để gió mang phấn đi.
feedback_false.en: Plain little flowers, like grass flowers, use the wind.
feedback_false.vi: Hoa nhỏ giản dị, như hoa cỏ, nhờ gió mang phấn.
> Câu đúng ô Gió của bài 5. `explanation_correct` móc vào bài.

### w2
id: 4f280aff-2e3b-47d9-82e4-9350a12d6167
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-song-the-nao/re-hut-nuoc
prompt.en: Which part holds a plant firmly in the ground?
prompt.vi: Bộ phận nào giữ cây đứng chắc trong đất?
image.brief: Dùng lại hình `tray_dandelion` ở bài `cay-song-the-nao/re-hut-nuoc`. Từ khoá tìm ảnh (EN): dandelion plant yellow flower lawn ground level
image.alt.en: A yellow dandelion growing in short grass
image.alt.vi: Cây bồ công anh hoa vàng mọc giữa cỏ
hint.en: Think which part grips the soil.
hint.vi: Em nghĩ xem bộ phận nào bám chặt vào đất nhé.
explanation_correct.en: Yes! Roots anchor a plant, even in strong wind.
explanation_correct.vi: Đúng rồi! Rễ giữ chặt cây, cả khi gió mạnh.
explanation_wrong.en: The answer is the roots. They grip the soil.
explanation_wrong.vi: Đáp án là rễ. Rễ bám chặt vào đất.
> Ôn ý chính một bài 1. Hình câu hỏi app ẩn. Ba lựa chọn ảnh chụp bài 1.

#### option w2_roots
correct: true
label.en: the roots
label.vi: rễ
image.brief: Dùng lại hình `explore_anchor` ở bài `cay-song-the-nao/re-hut-nuoc`. Từ khoá tìm ảnh (EN): exposed tree roots gripping bank soil
image.alt.en: Thick tree roots gripping a bank of soil
image.alt.vi: Rễ cây to bám chặt bờ đất

#### option w2_flower
correct: false
feedback.en: A flower sits up high, far from the soil.
feedback.vi: Bông hoa ở trên cao, xa mặt đất.
label.en: a flower
label.vi: bông hoa
image.brief: Dùng lại hình `q1_flower` ở bài `cay-song-the-nao/re-hut-nuoc`. Từ khoá tìm ảnh (EN): red hibiscus flower on plant close up
image.alt.en: A red flower on a green plant
image.alt.vi: Bông hoa đỏ trên cây xanh

#### option w2_leaves
correct: false
feedback.en: Leaves are up in the air. They cannot grip soil.
feedback.vi: Lá ở trên cao. Lá không bám vào đất được.
label.en: the leaves
label.vi: lá
image.brief: Dùng lại hình `q1_leaves` ở bài `cay-song-the-nao/re-hut-nuoc`. Từ khoá tìm ảnh (EN): green leaves on branch close up
image.alt.en: Fresh green leaves on a branch
image.alt.vi: Cành lá xanh tươi

## Học

> Câu hỏi trục: What happens when flowers get fewer? · Điều gì xảy ra khi hoa ít đi?

> Bốn ô: ô đầu nhắc bài 5 (phấn phải đi), ba ô ứng với ba ý chính. Ô cuối "Fewer flowers" trả lời câu trục.
> - Phấn đi đường (nhắc bài 5): chân ong mật đầy phấn.
> - Mật hoa (ý chính một): bướm duỗi vòi hút mật.
> - Quả và hạt (ý chính hai): quả bí bên hoa bí.
> - Ít ong đi (ý chính ba): dải hoa dại bên đồng.
> Ghép ý chính với ô (tính tay): ý một ghép ô Sweet nectar (nguyên câu; ô Pollen on the move chung một từ: flower); ý hai ghép ô Fruit and seeds (nguyên câu; ô Pollen on the move chung một từ: pollen); ý ba ghép ô Fewer bees (nguyên câu). Nhờ phiên chính chạy `validate --key-points`.
> `fact` (SK-076): không câu nào nói "ong mang phấn nên cây kết quả" (ý sửa câu q6).

### explore
id: cb29863e-4017-47e5-8439-80339a17492d
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_recall
label.en: Pollen on the move
label.vi: Phấn hoa lên đường
color: gi_dong
sentence.en: Pollen must travel from flower to flower.
sentence.vi: Phấn hoa phải đi từ hoa này sang hoa khác.
fact.en: Honeybees pack pollen into little baskets on their legs.
fact.vi: Ong mật nén phấn hoa vào những chiếc giỏ nhỏ trên chân.
> [CẦN KIỂM] Ong mật có "giỏ phấn" (lông cứng quanh một chỗ lõm ở chân sau), nén phấn thành viên mang về tổ. Nguồn (chưa mở): U.S. Forest Service, "Bee morphology", https://www.fs.usda.gov/wildflowers/pollinators/; Encyclopaedia Britannica, "Pollen basket", https://www.britannica.com/. Câu chín từ.
image.brief: [ảnh] Cận cảnh một con ong mật đậu trên hoa, hai chân sau mang hai viên phấn vàng cam to, chụp macro; không tay, không tổ ong nuôi có chữ, không chữ. Hình câu q1 (app ẩn), q2 dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): honeybee pollen basket legs macro flower
image.alt.en: A honeybee with balls of yellow pollen on its legs
image.alt.vi: Ong mật có những viên phấn vàng trên chân
examples.1.en: bright petals tell visitors where to go
examples.1.vi: cánh hoa rực rỡ chỉ đường cho khách tới thăm
examples.2.en: some pollen rides on the wind
examples.2.vi: có phấn hoa đi theo gió
examples.3.en: much of it rides on animals
examples.3.vi: rất nhiều phấn hoa đi nhờ con vật

#### group explore_nectar
label.en: Sweet nectar
label.vi: Mật hoa ngọt
color: vang_hoe
sentence.en: Bees and butterflies visit flowers to drink nectar.
sentence.vi: Ong và bướm tới hoa để uống mật hoa.
fact.en: A butterfly senses sweetness with its feet.
fact.vi: Con bướm biết vị ngọt bằng đôi chân.
> [CẦN KIỂM] Bướm có cơ quan cảm nhận vị ở chân, chạm lá, hoa là biết. Nguồn (chưa mở): Smithsonian, "Butterflies taste with their feet", https://www.si.edu/; U.S. Forest Service, "Butterfly facts", https://www.fs.usda.gov/wildflowers/pollinators/. Câu bảy từ. Đổi "tastes" thành "senses sweetness" (SK-157) để tránh chữ "nếm" trong chữ bé nghe (G3).
image.brief: [ảnh] Một con bướm đậu trên hoa, vòi hút mật dài duỗi vào giữa bông hoa, chụp cận nghiêng thấy rõ vòi; khác ảnh `q3_butterfly` của bài 5; không tay, không chữ. Lựa chọn `q1_nectar` và từ `nectar` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): butterfly proboscis drinking nectar flower
image.alt.en: A butterfly sipping nectar from a flower
image.alt.vi: Con bướm đang hút mật hoa
examples.1.en: nectar is a sweet drink inside flowers
examples.1.vi: mật hoa là thứ nước ngọt bên trong hoa
examples.2.en: a butterfly sips it through a long tongue
examples.2.vi: bướm hút mật bằng chiếc vòi dài
examples.3.en: bees turn some nectar into honey
examples.3.vi: ong biến một phần mật hoa thành mật ong

#### group explore_fruit
label.en: Fruit and seeds
label.vi: Quả và hạt
color: do_son
sentence.en: Bees carry pollen between flowers, so plants make fruit.
sentence.vi: Ong mang phấn hoa giữa các bông hoa, nhờ đó cây kết quả.
fact.en: Squash flowers open in the morning and close by noon.
fact.vi: Hoa bí nở buổi sáng và khép lại trước trưa.
> [CẦN KIỂM] Hoa bí (Cucurbita) chỉ nở một buổi sáng, khép lại khoảng giữa trưa; ong phải tới trong lúc ấy. Nguồn (chưa mở): University of Minnesota Extension, "Pollinating squash and pumpkins", https://extension.umn.edu/; U.S. Department of Agriculture, "Squash bees", https://www.usda.gov/. Câu mười từ. Đổi "pumpkin" thành "squash" (02/12) cho khớp ảnh bí non xanh.
image.brief: [ảnh] Một quả bí non xanh đang lớn ngay sau bông hoa bí vàng, lá to xanh, chụp ngang tầm; không người, không dụng cụ, không chữ. (Designer 02/12: ảnh chọn là bí non xanh sau hoa, không phải bí ngô cam; alt nói "bí non".) Hình câu q3 dùng lại (app ẩn) (hai chỗ). Từ khoá tìm ảnh (EN): young squash fruit behind flower
image.alt.en: A young green squash growing behind its flower
image.alt.vi: Quả bí non xanh lớn lên sau bông hoa
examples.1.en: apples, mangoes and pumpkins need visitors
examples.1.vi: táo, xoài và bí ngô cần khách tới thăm hoa
examples.2.en: more visits can mean bigger fruit
examples.2.vi: hoa được thăm nhiều thì quả có thể to hơn
examples.3.en: honey is only one gift from bees
examples.3.vi: mật ong chỉ là một món quà của loài ong
> [CẦN KIỂM] Ví dụ hai: ở nhiều cây ăn quả (táo, dâu tây), hoa được thụ phấn đủ thì quả to và đều hơn. Nguồn: Royal Horticultural Society, "Pollination of fruit". Ví dụ ba không nói ý sửa của câu q6 (`bees_only_make_honey`) bằng chữ của `correction`.

#### group explore_fewer
label.en: Fewer flowers
label.vi: Ít hoa
color: nau_dat
sentence.en: With fewer flowers and nests, there are fewer bees.
sentence.vi: Có ít hoa và ít chỗ làm tổ thì ong cũng ít đi.
fact.en: Many bees live alone and nest in the ground.
fact.vi: Nhiều loài ong sống một mình và làm tổ dưới đất.
> [CẦN KIỂM] Phần lớn loài ong không sống thành đàn; nhiều loài làm tổ trong đất. Nguồn (chưa mở): U.S. Forest Service, "Ground-nesting bees", https://www.fs.usda.gov/wildflowers/pollinators/; Royal Horticultural Society, "Solitary bees", https://www.rhs.org.uk/. Câu chín từ.
image.brief: [ảnh] Một dải hoa dại nhiều màu (cúc trắng, hoa vàng, hoa tím) mọc dọc bờ ruộng hay ven đường quê, chụp ngang tầm; không người, không biển, không chữ. (Designer 02/12: ảnh chọn không thấy ong; alt chỉ tả dải hoa.) Thẻ câu q5 `q5_meadow` dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): wildflower strip field edge bees
image.alt.en: A strip of flowers beside a field
image.alt.vi: Một dải hoa bên cánh đồng
examples.1.en: neat lawns have very few flowers
examples.1.vi: bãi cỏ cắt gọn có rất ít hoa
examples.2.en: bees need flowers from spring to autumn
examples.2.vi: ong cần hoa từ mùa xuân tới mùa thu
examples.3.en: when flowers grow back, bees return
examples.3.vi: hoa mọc lại thì ong quay về
> Ô nhẹ nhàng (mục An toàn): ảnh là nơi ong sống tốt, ví dụ ba kết thúc bằng hy vọng. Đổi nhãn "Fewer bees" thành "Fewer flowers" và bỏ "wild" (SK-157): giảm K14 `--unbold group`, và trả lời đúng câu trục. Ví dụ khắp thế giới: bãi cỏ cắt gọn, đồng hoa ở Âu, Mỹ, Á đều như nhau; không nói riêng nước nào.

### new_words
id: 2ce19d3e-b12d-432c-9176-9c5a24508c22
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: pollinator, nest, visit

## Chơi

> `arrange_board` `row` chuỗi nhân quả "Ít hoa thì ít quả". Năm ô, hai ô mốc hai đầu (Fewer wild flowers · Less fruit), bé đặt ba thẻ ở giữa; mỗi ô từ hai có nhãn mũi tên đi vào (bậc 3 theo lộ trình: `row` gắn tên mũi tên). Nhãn mũi tên là chữ nối, không lộ thẻ.
> Trò chơi dùng ngay ý chính hai, ba (và một). Cả bảng là giấy cắt style E cùng bộ mảnh (một khoảnh vườn), thẻ vuông 1:1: so sánh "ít hơn" cần cùng cảnh (luật ảnh 8). Không có thẻ nào nói thuốc trừ sâu, ô nhiễm (mục Chữ cấm).
> Kiểm trùng Quiz: câu q5 xếp nơi theo số ong (trục), không phải chuỗi.

### arrange
id: 979a8fee-ee02-467c-8180-b28a324fe4ae
type: arrange_board
version: 1
layout: row
prompt.en: Fewer flowers can mean less fruit. Build the chain.
prompt.vi: Ít hoa có thể dẫn tới ít quả. Em ráp chuỗi nhé.
fixed: arrange_s1, arrange_s5
messages.start.en: Both ends are set. What happens in between?
messages.start.vi: Hai đầu đã đặt sẵn. Ở giữa xảy ra điều gì?
messages.done.en: Yes! Flowers feed bees, and bees help make fruit.
messages.done.vi: Đúng rồi! Hoa nuôi ong, và ong giúp cây kết quả.

#### slot arrange_s1
answer: arrange_flowers

#### slot arrange_s2
answer: arrange_nectar
arrow.en: so
arrow.vi: nên

#### slot arrange_s3
answer: arrange_bees
arrow.en: so
arrow.vi: nên

#### slot arrange_s4
answer: arrange_pollen
arrow.en: so
arrow.vi: nên

#### slot arrange_s5
answer: arrange_fruit
arrow.en: so
arrow.vi: nên

#### card arrange_flowers
label.en: Fewer flowers
label.vi: Ít hoa
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ vuông 1:1, bộ mảnh "khoảnh vườn": bãi cỏ xanh cắt ngắn, chỉ còn một bông hoa vàng nhỏ ở góc. Không mũi tên, không chữ, không số, không người.
image.alt.en: Short grass with just one small flower
image.alt.vi: Bãi cỏ ngắn chỉ còn một bông hoa nhỏ

#### card arrange_bees
label.en: Fewer visitors
label.vi: Ít ong, bướm tới
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ vuông 1:1, cùng khoảnh vườn: trời xanh trống, chỉ một con ong nhỏ bay ở xa. Không mũi tên, không chữ, không số. Hình câu q4 (app ẩn) dùng lại.
image.alt.en: An empty sky with only one small bee
image.alt.vi: Bầu trời trống, chỉ có một con ong nhỏ
feedback.en: With little to eat, what happens to the bees?
feedback.vi: Có rất ít thức ăn thì ong sẽ ra sao?

#### card arrange_fruit
label.en: Less fruit and seeds
label.vi: Ít quả và hạt
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ vuông 1:1, cùng khoảnh vườn: một cành táo nhiều lá nhưng chỉ có một quả nhỏ. Không mũi tên, không chữ, không số.
image.alt.en: An apple branch with just one small fruit
image.alt.vi: Cành táo chỉ có một quả nhỏ

#### card arrange_pollen
label.en: Less pollen carried
label.vi: Ít phấn được mang đi
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ vuông 1:1, cùng khoảnh vườn: hai bông hoa táo trắng, phần giữa vẫn sạch, không có chấm phấn vàng hoe nào. Không mũi tên, không chữ, không số.
image.alt.en: Two apple flowers with no pollen in the middle
image.alt.vi: Hai bông hoa táo, phần giữa không có phấn
feedback.en: Who moves the pollen? What if there are fewer?
feedback.vi: Ai mang phấn đi? Nếu chúng ít đi thì sao?

#### card arrange_nectar
label.en: Less nectar to drink
label.vi: Ít mật hoa để uống
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ vuông 1:1, cùng khoảnh vườn: cận cảnh một bông hoa nhỏ duy nhất, giữa hoa chỉ có một giọt mật vàng hoe rất nhỏ. Không mũi tên, không chữ, không số.
image.alt.en: One small flower with a tiny drop of nectar
image.alt.vi: Một bông hoa nhỏ có giọt mật bé xíu
feedback.en: Bees and butterflies eat from flowers. What runs short?
feedback.vi: Ong và bướm lấy thức ăn từ hoa. Thứ gì bị thiếu?
> Thứ tự `#### slot` trái sang phải; ô một và ô năm là ô mốc (`fixed`), thẻ mốc không cần `feedback`. Nhãn mũi tên "so" · "nên" ở bốn ô (mũi tên đi vào ô từ ô trước). Năm thẻ (ba bé đặt), trong `arrange_card_count` Discoverer ba tới sáu. `prompt` hai câu sáu và ba từ, `start` hai câu bốn và bốn từ, `done` chín từ, `feedback` dài nhất chín từ. Chữ mới, **cần clip** EN và VI (cả nhãn "so" · "nên").
> [CẦN KIỂM] Chuỗi đơn giản hoá: ít hoa → ong, bướm thiếu thức ăn → số ong, bướm giảm → ít phấn được mang → ít quả, hạt ở cây cần con vật thụ phấn. Nguồn: FAO, "Why bees matter"; U.S. Forest Service, "Pollinator decline". Người duyệt chuyên môn xem có cần thêm "chỗ làm tổ" vào thẻ đầu không.

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Năm format: `single_choice` (q1), `true_false` (q2 Đúng; q6 Đúng, lời Na), `multi_choice` (q3, **một** đáp án đúng), `fill_blank_bank` (q4), `arrange_board` `axis` (q5). Dãy format khác bài 5 và bài 7.
> Kiểu hình: q4, q5 và các câu khác toàn ảnh chụp (Chơi giấy cắt không thuộc lượt).
> Ảnh hiện trong lượt không lặp (luật ảnh 11): w1 `explore_wind` bài 5; w2 ba ảnh bài 1; q1 `explore_nectar`, `q1_petals` (ảnh mới), `q6` bài 1; q2 `explore_recall`; q3 `explore_store` bài 3, `tray_corn` bài 5, `tray_sugar` bài 3; q4 `q4_pollinators`, `q4_hives`, `tray_hibiscus` bài 5; q5 `q5_lawn`, `q5_few`, `q5_meadow`; q6 ảnh mới. Hình câu w2, q1, q3, q4 app ẩn.
> **Câu q6 Na nói đúng** (như bài 2): bé còn giữ ý "ong chỉ có ích vì mật" sẽ chọn "Na chưa đúng".

### q1
id: 33665844-0029-4c1a-b4de-13e29b412330
format: single_choice
version: 1
dok: 1
prompt.en: Why do bees and butterflies visit flowers?
prompt.vi: Vì sao ong và bướm tới thăm hoa?
image.brief: Dùng lại hình `explore_recall`. Từ khoá tìm ảnh (EN): honeybee pollen basket legs macro flower
image.alt.en: A honeybee on a flower, close up
image.alt.vi: Con ong mật đậu trên hoa, chụp gần
hint.en: Think what the butterfly's long tongue reaches for.
hint.vi: Em nghĩ xem chiếc vòi dài của bướm hút thứ gì nhé.
explanation_correct.en: Yes! Nectar is sweet food for bees and butterflies.
explanation_correct.vi: Đúng rồi! Mật hoa là thức ăn ngọt của ong và bướm.
explanation_wrong.en: The answer is nectar. It is their sweet food.
explanation_wrong.vi: Đáp án là mật hoa. Đó là thức ăn ngọt của chúng.
> DOK 1: nhớ lại ý chính một. Hình câu hỏi app ẩn, `alt` viết lại ngắn. Ba ảnh chụp.

#### option q1_nectar
correct: true
label.en: to drink nectar
label.vi: để uống mật hoa
image.brief: Dùng lại hình `explore_nectar`. Từ khoá tìm ảnh (EN): butterfly proboscis drinking nectar flower
image.alt.en: A butterfly sipping nectar from a flower
image.alt.vi: Con bướm đang hút mật hoa

#### option q1_petals
correct: false
feedback.en: They leave petals whole. They sip instead.
feedback.vi: Chúng để nguyên cánh hoa. Chúng chỉ hút mật.
label.en: to eat the petals
label.vi: để ăn cánh hoa
image.brief: [ảnh] Những cánh hoa đồng tiền hồng đỏ đã bứt rời, nằm rải trên nền trắng, chụp gần, crop 5:2 lấy phần cánh rời; không tay, không chữ. Bài 7 `q2_petals` (crop 1:1 riêng) và bài 8 `q1_petals` dùng lại. Từ khoá tìm ảnh (EN): plucked gerbera petals scattered on white
image.alt.en: Loose pink and red petals
image.alt.vi: Những cánh hoa hồng đỏ rời

#### option q1_rain
correct: false
feedback.en: They visit flowers on sunny days, too.
feedback.vi: Ngày nắng chúng vẫn tới thăm hoa.
label.en: to hide from rain
label.vi: để trú mưa
image.brief: Dùng lại hình `q6` ở bài `cay-song-the-nao/re-hut-nuoc`. Từ khoá tìm ảnh (EN): raindrops on green leaves after rain
image.alt.en: Raindrops sitting on big green leaves
image.alt.vi: Giọt mưa đọng trên những chiếc lá xanh to

### q2
id: bdbeb3ff-5707-494e-9d89-abe3cf40f9ab
format: true_false
version: 1
dok: 1
prompt.en: Pollen sticks to a bee's hairy body.
prompt.vi: Phấn hoa dính vào thân đầy lông của con ong.
image.brief: Dùng lại hình `explore_recall`. Từ khoá tìm ảnh (EN): honeybee pollen basket legs macro flower
image.alt.en: A honeybee with balls of yellow pollen on its legs
image.alt.vi: Ong mật có những viên phấn vàng trên chân
answer: true
hint.en: Look closely at the bee's legs and body.
hint.vi: Em nhìn kỹ chân và thân con ong nhé.
explanation_correct.en: Yes! Then the bee carries it to the next flower.
explanation_correct.vi: Đúng rồi! Rồi ong mang phấn sang bông hoa kế tiếp.
explanation_wrong.en: Pollen sticks to fuzzy bees, then rides along.
explanation_wrong.vi: Phấn hoa dính vào con ong đầy lông, rồi đi theo ong.
feedback_false.en: The yellow balls on its legs are pollen.
feedback_false.vi: Những viên vàng trên chân ong là phấn hoa.
> DOK 1: nhớ lại ý chính hai, có bằng chứng trong hình. Hình hiện (câu `true_false`); hình câu q1 cùng ảnh bị app ẩn, nên trong lượt chỉ hiện một lần.

### q3
id: 435fdcc2-ce46-4463-b31b-a9173619690f
format: multi_choice
version: 2
dok: 2
prompt.en: Which of these grew thanks to animal pollinators?
prompt.vi: Thứ nào lớn lên được là nhờ con vật thụ phấn?
instruction.en: Pick the right answer or answers.
instruction.vi: Em chọn đáp án đúng (có thể nhiều hơn một).
> version giữ (SK-168): chỉ đổi instruction (A8).
image.brief: Dùng lại hình `explore_fruit`. Từ khoá tìm ảnh (EN): young squash fruit behind flower
image.alt.en: A young green squash growing behind its flower
image.alt.vi: Quả bí non xanh lớn lên sau bông hoa
hint.en: Think which fruit needs visitors to its flowers.
hint.vi: Em nghĩ xem quả nào cần khách tới thăm hoa nhé.
explanation_correct.en: Yes! Mango flowers need visitors to make fruit.
explanation_correct.vi: Đúng rồi! Hoa xoài cần khách tới thăm mới kết quả.
explanation_wrong.en: Mangoes need animal visitors. Corn and rice use wind.
explanation_wrong.vi: Xoài cần con vật tới thăm hoa. Ngô và lúa nhờ gió.
> DOK 2: áp ý chính hai và bài 5 (gió hay con vật). **Một đáp án đúng** trong ba (bảng `multi_choice` ở `_topic.md`). Bẫy ngô và lúa (nhờ gió, bài 5; vòng 2 thay mía bằng lúa). Ba ảnh chụp mượn. Hình câu hỏi app ẩn.
> [CẦN KIỂM] Xoài thụ phấn chủ yếu nhờ ruồi, ong; lúa nhờ gió. Nguồn: FAO, "Mango pollination"; IRRI, "Rice flower and pollination".

#### option q3_mango
correct: true
label.en: mangoes
label.vi: quả xoài
image.brief: Dùng lại hình `tray_makes` ở bài `cay-song-the-nao/la-lam-thuc-an-cho-cay`. Từ khoá tìm ảnh (EN): ripe mangoes hanging on tree leaves
image.alt.en: Ripe mangoes hanging among green leaves
image.alt.vi: Những quả xoài chín treo giữa lá xanh

#### option q3_corn
correct: false
feedback.en: Corn pollen rides on the wind, not on animals.
feedback.vi: Phấn ngô bay theo gió, không nhờ con vật.
label.en: corn
label.vi: ngô
image.brief: Dùng lại hình `tray_corn` ở bài `cay-song-the-nao/hoa-va-su-thu-phan`. Từ khoá tìm ảnh (EN): corn tassels top of plants sky
image.alt.en: Pale corn tassels at the top of tall plants
image.alt.vi: Cờ ngô vàng nhạt trên ngọn cây ngô cao

#### option q3_rice
correct: false
feedback.en: Rice flowers are plain. The wind carries their pollen.
feedback.vi: Hoa lúa giản dị. Gió mang phấn của lúa đi.
label.en: rice
label.vi: lúa
image.brief: Dùng lại hình `tray_rice` ở bài `cay-song-the-nao/hoa-va-su-thu-phan`. Từ khoá tìm ảnh (EN): rice flowering anthers panicle close up
image.alt.en: Rice in flower, with tiny white pollen sacs
image.alt.vi: Bông lúa trổ hoa, có túi phấn trắng nhỏ
> SK-157 vòng 2 (K10): thay `q3_sugarcane` (kiến thức bài 08) bằng `q3_rice`, đã dạy ở bài 05 ô Wind. `version` 1 thành 2. Ảnh `tray_rice` có sẵn (mượn từ bài 05), không cần ảnh mới; ảnh `tray_sugar` hết dùng ở bài này → designer: bỏ chỗ dùng. [CẦN KIỂM] lúa thụ phấn nhờ gió: IRRI (đã ghi ở bài 05).

### q4
id: b9ea4969-b101-4546-a043-c8f6fee68041
format: fill_blank_bank
version: 2
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `arrange_bees`.
image.alt.en: An empty sky with only one small bee
image.alt.vi: Bầu trời trống, chỉ có một con ong nhỏ
sentence.en: Bees and butterflies that help flowers are {1}.
sentence.vi: Ong và bướm giúp hoa đều là {1}.
answers: q4_pollinators
hint.en: Think of the new word for flower helpers.
hint.vi: Em nghĩ tới từ mới chỉ những con vật giúp hoa nhé.
explanation_correct.en: Yes! Pollinators carry pollen between flowers.
explanation_correct.vi: Đúng rồi! Con vật thụ phấn mang phấn đi giữa các bông hoa.
explanation_wrong.en: The answer is pollinators. They carry pollen for flowers.
explanation_wrong.vi: Đáp án là con vật thụ phấn. Chúng mang phấn cho hoa.
> DOK 2: câu Từ mới (SK-047), ô trống là từ core `pollinator` (số nhiều); bé phải gom ba con vật khác nhau vào một nhóm theo việc làm. Câu EN, VI không chứa gốc từ của đáp án. Ba thẻ cùng là danh từ số nhiều, cùng ảnh chụp. Hình câu hỏi (thẻ Chơi giấy cắt) app ẩn.
> SK-168 A6 (K10): câu đổi từ "Ong, chim và dơi" sang "Ong và bướm" (ô `explore_nectar` có bướm; ảnh `q4_pollinators` là ong và bướm; dơi chưa dạy ở đâu trong bài, chim ruồi chỉ có ở thẻ thưởng). Bỏ dòng [CẦN KIỂM] dơi vì chữ dơi không còn trong bài. `version` 1 → 2. Không cần ảnh mới.

#### bank q4_hives
label.en: nests
label.vi: tổ ong
feedback.en: A nest is a bee home, not a helper.
feedback.vi: Tổ ong là nhà của ong, không phải con vật giúp hoa.
image.brief: [ảnh] Một tổ ong mật hoang treo dưới cành cây, thấy những tầng sáp vàng phủ ong, chụp từ xa vừa đủ; không thùng ong nuôi có chữ, không người, không tay, không chữ. Từ `nest` dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): wild honeybee comb hanging tree branch
image.alt.en: A bee nest hanging from a branch
image.alt.vi: Tổ ong hoang treo dưới cành cây

#### bank q4_pollinators
label.en: pollinators
label.vi: con vật thụ phấn
image.brief: [ảnh] Một con ong và một con bướm cùng đậu trên một chùm hoa (hoa cúc, hoa oải hương), chụp cận; khác ảnh `explore_nectar`; không tay, không chữ. Từ `pollinator` dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): bee and butterfly on same flower
image.alt.en: A bee and a butterfly on the same flowers
image.alt.vi: Con ong và con bướm cùng đậu trên chùm hoa

#### bank q4_petals
label.en: petals
label.vi: cánh hoa
feedback.en: Petals belong to flowers. They cannot carry pollen.
feedback.vi: Cánh hoa là một phần của hoa. Cánh hoa không mang phấn đi được.
image.brief: Dùng lại hình `tray_hibiscus` ở bài `cay-song-the-nao/hoa-va-su-thu-phan`. Từ khoá tìm ảnh (EN): pink hibiscus flower open close up
image.alt.en: A big pink flower with wide petals
image.alt.vi: Bông hoa hồng to có cánh rộng

### q5
id: d078dad4-1e97-45da-9695-51e3a6bb0554
format: arrange_board
version: 1
dok: 2
layout: axis
prompt.en: Order these places from fewer bees to more bees.
prompt.vi: Em xếp những nơi này từ ít ong tới nhiều ong.
hint.en: Bees go where there are lots of flowers.
hint.vi: Ong tìm tới nơi có thật nhiều hoa.
explanation_correct.en: Yes! More kinds of flowers feed more bees.
explanation_correct.vi: Đúng rồi! Càng nhiều loại hoa thì càng nuôi được nhiều ong.
explanation_wrong.en: A lawn, then a few flowers, then a flower meadow.
explanation_wrong.vi: Bãi cỏ, rồi vườn ít hoa, rồi đồng hoa.
axis.low.en: Fewer bees
axis.low.vi: Ít ong
axis.high.en: More bees
axis.high.vi: Nhiều ong
> DOK 2: so sánh ba nơi trên một thang (ý chính ba), áp vào cảnh mới. Ba thẻ ảnh chụp cùng kiểu (ngoài trời, ngang tầm), crop vuông 1:1. Không có `image.*` của câu (bảng là hình). Thẻ không có `feedback` (app đọc `hint`).
> SK-169 (12/12, pm nhận `arrange_layout_mismatch`; `version` giữ): bài có `thinking_tool: causal_chain` khớp Chơi `row` (chuỗi nhân quả); câu 5 `axis` so sánh ba nơi từ ít ong tới nhiều ong, kỹ năng khác Chơi, không trùng chuỗi Chơi (K10), nên không lệch ý dù validate báo hình `axis` khác `causal_chain`.

#### slot q5_s1
answer: q5_lawn

#### slot q5_s2
answer: q5_few

#### slot q5_s3
answer: q5_meadow

#### card q5_meadow
label.en: Flower meadow
label.vi: Đồng hoa
image.brief: Dùng lại hình `explore_fewer`. Từ khoá tìm ảnh (EN): wildflower strip field edge bees
image.alt.en: A strip of flowers beside a field
image.alt.vi: Một dải hoa bên cánh đồng

#### card q5_lawn
label.en: Short lawn
label.vi: Bãi cỏ cắt ngắn
image.brief: [ảnh] Một bãi cỏ xanh cắt ngắn đều, không có bông hoa nào, chụp ngang tầm; không người, không máy cắt cỏ, không nhà, không chữ. Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): short mown green lawn no flowers
image.alt.en: A short green lawn with no flowers
image.alt.vi: Bãi cỏ xanh cắt ngắn, không có hoa

#### card q5_few
label.en: A few flowers
label.vi: Vườn có ít hoa
image.brief: [ảnh] Một góc vườn cỏ có hai ba khóm hoa nhỏ một màu, còn lại là cỏ, chụp ngang tầm; không người, không chậu có nhãn, không chữ. Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): lawn with a few flowers garden corner
image.alt.en: Grass with a few small flowers
image.alt.vi: Bãi cỏ có vài khóm hoa nhỏ

### q6
id: a19ade26-b928-429a-a94a-4c38da526082
format: true_false
version: 1
dok: 3
misconception: bees_only_make_honey
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Without bees, some fruit trees make much less fruit.
statement.vi: Không có ong, có những cây ăn quả ra ít quả hơn hẳn.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: true
image.brief: [ảnh] Một vườn táo đang nở hoa trắng hồng kín cành mùa xuân, chụp ngang tầm; không người, không thùng ong có chữ, không biển, không chữ. Từ khoá tìm ảnh (EN): apple orchard blossom spring
image.alt.en: Apple trees covered in white blossom
image.alt.vi: Vườn táo nở kín hoa trắng
hint.en: Think what bees carry from flower to flower.
hint.vi: Em nghĩ xem ong mang gì từ hoa này sang hoa khác nhé.
explanation_correct.en: Bees carry pollen, so many plants can make fruit.
explanation_correct.vi: Ong mang phấn hoa đi, nhờ đó nhiều cây kết được quả.
explanation_wrong.en: Na is right. Bees carry pollen, and pollen makes fruit.
explanation_wrong.vi: Na nói đúng. Ong mang phấn hoa, có phấn thì cây mới kết quả.
feedback_false.en: Fruit grows only after pollen reaches the flower.
feedback_false.vi: Quả chỉ lớn lên sau khi phấn hoa tới được hoa.
> DOK 3: kiểm một khẳng định bằng chuỗi nhân quả của Chơi và ý chính hai. **Na nói đúng.** Lời Na chín từ. `explanation_correct` đúng chữ `correction` của `bees_only_make_honey` (chín từ; lượt 6 rút từ mười một từ, sửa cả `_topic.md`), đứng một mình được.
> [CẦN KIỂM] Táo, hạnh nhân, việt quất… cần con vật thụ phấn; thiếu ong thì sản lượng giảm rõ. Nguồn: FAO, "Why bees matter"; Klein và cộng sự 2007, *Proceedings of the Royal Society B*. Chữ "some", "much less", không số.

## Từ vựng

### visit
id: 35acff7b-ffbc-4159-b9ca-67d1f643627d
tier: core
term.en: visit
term.vi: tới thăm
example.en: Butterflies visit flowers to sip nectar.
example.vi: Bướm tới thăm hoa để hút mật hoa.
image.brief: Dùng lại hình `explore_nectar`. Từ khoá tìm ảnh (EN): butterfly proboscis drinking nectar flower
image.alt.en: A butterfly sipping nectar from a flower
image.alt.vi: Con bướm đang hút mật hoa
> SK-157: bỏ khối `nectar` (id `634c3506`) của bài này; `nectar` chỉ còn một khối dạy, ở bài 05 (`da6293ed`, `extra`). Bài 06 dùng "nectar" như chữ thường, không in đậm. Khối `visit` thay chỗ, mượn ảnh `explore_nectar` (vẫn ba chỗ). Lý do bỏ: một từ hai khối khác id làm máy đếm K14 hai lần; bài 05 dạy trước nên đã học.

### pollinator
id: 015528d9-4b83-47bb-a21a-9ced4f786230
tier: core
term.en: pollinator
term.vi: con vật thụ phấn
example.en: A bee is a busy pollinator.
example.vi: Con ong là một con vật thụ phấn chăm chỉ.
image.brief: Dùng lại hình `q4_pollinators`. Từ khoá tìm ảnh (EN): bee and butterfly on same flower
image.alt.en: A bee and a butterfly on the same flowers
image.alt.vi: Con ong và con bướm cùng đậu trên chùm hoa

### nest
id: 47ccc85c-75ad-4c3e-ad5d-f9e2809a9316
tier: core
term.en: nest
term.vi: tổ
example.en: Honeybees live together in a nest.
example.vi: Ong mật sống chung trong một tổ.
image.brief: Dùng lại hình `q4_hives`. Từ khoá tìm ảnh (EN): wild honeybee comb hanging tree branch
image.alt.en: A bee nest hanging from a branch
image.alt.vi: Tổ ong hoang treo dưới cành cây
> SK-157: khối `hive` đổi thành `nest` (từ thường, giữ `id`). `hive` là thuật ngữ mới thứ tư của K14.

### fruit
id: 94d5bdec-0e42-4955-b7dd-1d9f00a133ef
tier: extra
term.en: fruit
term.vi: quả
example.en: Fruit grows after pollen reaches the flower.
example.vi: Quả lớn lên sau khi phấn hoa tới bông hoa.
image.brief: Dùng lại hình `explore_fruit`. Từ khoá tìm ảnh (EN): young squash fruit behind flower
image.alt.en: A young green squash growing behind its flower
image.alt.vi: Quả bí non xanh lớn lên sau bông hoa
> SK-157: khối mới `fruit`, từ thường.

### wildflower
id: 1957b8e5-0335-4a40-b593-88fc2eb8911c
tier: extra
term.en: wildflower
term.vi: hoa dại
example.en: Wildflowers feed bees from spring to autumn.
example.vi: Hoa dại nuôi ong từ mùa xuân tới mùa thu.
image.brief: Dùng lại hình `explore_fewer`. Từ khoá tìm ảnh (EN): wildflower strip field edge bees
image.alt.en: A strip of flowers beside a field
image.alt.vi: Một dải hoa bên cánh đồng
> SK-157 vòng 1b: khôi phục khối `wildflower` (giữ `id` cũ) vì từ `wild` còn được *Bảo vệ thiên nhiên* 02 dùng không in đậm; bỏ khối thì bài đó vượt trần K14. Bài 06 vẫn ≤ 3.

## Thưởng

### hummingbird_card
id: 2641a586-5e34-4b46-a02f-90d694988fa5
set: plant_life
rarity: common
name.en: Hummingbird
name.vi: Chim ruồi
tag.en: A bird that pollinates
tag.vi: Loài chim thụ phấn
fact.en: Hummingbirds carry pollen on their heads as they sip.
fact.vi: Chim ruồi mang phấn trên đầu khi hút mật hoa.
image.brief: [ảnh] Một con chim ruồi đang bay lượn trước một bông hoa, mỏ dài hướng vào hoa, chụp cận; không tay, không máng ăn nhân tạo, không chữ. Thẻ vuông: chim giữa khung. (Designer 02/12: ảnh chọn là chim ruồi ở hoa cúc cam, hoa không có dạng ống; alt nói hoa cam.) Từ khoá tìm ảnh (EN): hummingbird hovering flower
image.alt.en: A hummingbird hovering at an orange flower
image.alt.vi: Chim ruồi bay lượn bên bông hoa cam
> [CẦN KIỂM] Chim ruồi (châu Mỹ) thụ phấn cho nhiều hoa đỏ hình ống; phấn dính lên đầu, mỏ khi chim hút mật. Nguồn (chưa mở): U.S. Forest Service, "Hummingbird pollination", https://www.fs.usda.gov/wildflowers/pollinators/animals/hummingbirds.shtml; Smithsonian's National Zoo, "Hummingbirds". Key không trùng thẻ đã có (grep 02/12).
> `fact` khác `fact` các ô Học; mở rộng "con vật thụ phấn" ra ngoài côn trùng.

## Ghi chú cho hoạ sĩ

- **Hình giấy cắt style E (năm, SK-095), bộ mảnh "khoảnh vườn":** năm thẻ Chơi vuông `arrange_flowers` (cỏ ngắn, một bông hoa), `arrange_nectar` (một bông hoa nhỏ, giọt mật bé), `arrange_bees` (trời trống, một con ong), `arrange_pollen` (hai hoa táo, giữa hoa không phấn), `arrange_fruit` (cành táo một quả nhỏ). Cùng màu nền, cùng cỡ chủ thể; ý "ít" thể hiện bằng số lượng, không bằng màu buồn. Không mũi tên, không chữ, không số, không người, không hình con ong chết.
- **Ảnh mới cần tìm (mười):** ô Học `explore_recall` (ong mật giỏ phấn), `explore_nectar` (bướm duỗi vòi hút mật), `explore_fruit` (bí non xanh sau hoa bí), `explore_fewer` (dải hoa dại ven ruộng); thẻ từ `q4_hives` (tổ ong hoang), `q4_pollinators` (ong và bướm cùng hoa); thẻ q5 `q5_lawn`, `q5_few`; hình câu q6 (vườn táo nở hoa); thẻ `hummingbird_card`.
- **Ảnh mượn:** bài 5 `explore_wind` (w1), `tray_corn` (q3), `tray_hibiscus` (q4); bài 1 `tray_dandelion` (hình câu w2, app ẩn), `explore_anchor`, `q1_flower`, `q1_leaves` (w2), `q6` (q1); `q1_petals` nay là ảnh mới của bài này (designer lượt 6); bài 3 `explore_store`, `tray_sugar` (q3).
- **Số chỗ dùng mỗi ảnh trong bài (tối đa ba; không ảnh nào hiện hai lần trong lượt):**
  - `explore_recall`: ô Học, hình câu q1 (app ẩn), hình câu q2 (ba).
  - `explore_nectar`: ô Học, lựa chọn `q1_nectar`, từ `visit` (ba).
  - `explore_fruit`: ô Học, hình câu q3 (app ẩn), từ `fruit` (ba).
  - `explore_fewer`: ô Học, thẻ `q5_meadow` (hai). Ảnh `q5_meadow` alt đổi "wild flowers" thành "flowers" (SK-157): ảnh giữ.
  - `arrange_bees` (giấy cắt): thẻ Chơi, hình câu q4 (app ẩn) (hai).
  - `q4_hives` (thẻ từ, nhãn nay là "nests"), `q4_pollinators`: thẻ từ, từ vựng (hai mỗi ảnh).
  - Mọi ảnh khác: một chỗ.
- **Đúng khoa học (luật ảnh 10):** `explore_recall` thấy rõ giỏ phấn ở chân sau ong mật; `explore_nectar` thấy vòi bướm cắm vào hoa (không phải bướm đậu lá); `q4_hives` là tổ ong mật hoang (tầng sáp lộ ra), không phải tổ ong vò vẽ giấy xám; chim ruồi là chim ruồi thật (châu Mỹ), không nhầm bướm sphinx (bướm đêm giống chim ruồi).
- **Màu:** Học: Phấn hoa lên đường `gi_dong`, Mật hoa ngọt `vang_hoe`, Quả và hạt `do_son`, Ong ít đi `nau_dat`.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (`explore`, bốn nhóm, mỗi nhóm có `fact`), `word_list` (`new_words`, ba từ core: pollinator, nest, visit; thêm `fruit` extra). SK-157: bỏ khối `nectar` (dạy ở bài 05), `hive` thành `nest`, `wildflower` bỏ.
  - Chơi: `arrange_board` (`arrange`), `layout: row`, năm ô, `fixed: arrange_s1, arrange_s5`, `arrow.*` ở ô hai tới năm. Discoverer `check_all`. `thinking_tool: causal_chain`.
  - Khởi động: w1 `true_false` Đúng (`cay-song-the-nao/hoa-va-su-thu-phan`), w2 `single_choice` ba lựa chọn (`cay-song-the-nao/re-hut-nuoc`). DOK 1.
  - Quiz: `single_choice` (q1), `true_false` (q2 Đúng; q6 Đúng, `speaker: na`, `misconception: bees_only_make_honey`), `multi_choice` (q3, ba lựa chọn, một đúng), `fill_blank_bank` (q4), `arrange_board` `axis` (q5, ba thẻ). Năm format. DOK 1, 1, 2, 2, 2, 3.
- **Tham chiếu:** chạy `ids` sau bài 5. Bài 7 trỏ bài này ở Khởi động.
- **Màn Chơi, ví dụ để kiểm:** mở màn → app đọc `start`; hai ô mốc đã có thẻ; bé đặt Ít ong và bướm ở ô hai, Ít mật hoa ở ô ba, Ít phấn được mang ở ô bốn → kiểm tra: ô bốn khoá, hai thẻ kia về kho, nút loa đọc `feedback`; đặt lại → `done`, +10 XP.
- **Số từ EN trên một màn:** Học khoảng hai mươi tám ở ô Ong ít đi (nhãn hai, câu chín, `fact` mười); Quiz nhiều chữ nhất q3 (prompt bảy, giải thích sai mười một).
- **Giọng đọc:** chuỗi VI không chữ số, không ký hiệu. Nghe thử VI "con vật thụ phấn", "mật hoa", "chim ruồi", "ong nghệ", "giỏ phấn". Nghe thử EN "pollinators", "nectar", "hummingbird", "hive", "wildflower".
- **Từ EN có thể ngoài Starters/Movers:** nectar, pollinator, hive, wildflower, meadow, lawn, nesting, sip, pumpkin, honeybee, hummingbird, pack, baskets, fuzzy.
