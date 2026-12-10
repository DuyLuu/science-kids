---
id: c015c65b-d621-4aa0-ae30-9915e51aba9d
topic: cay-song-the-nao
slug: hoa-va-su-thu-phan
order: 5
stage: core
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Flowers and pollination
vi: Hoa và sự thụ phấn
> Khớp từng chữ danh mục (`content/syllabus.json`, key `what-plants-do-and-what-they-need`, bài 5).

## Mục tiêu
en: I can tell how flowers help a plant make seeds.
vi: Em kể được hoa giúp cây tạo ra hạt thế nào.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-095 lượt 6, ngày 02/12/2026. Mọi dòng `id:` để trống.
> Mở chặng "sinh ra cây mới" của Câu hỏi lớn. Ba lesson Oak (việc của hoa, bộ phận hoa, thụ phấn): chỉ lấy ý. Bộ phận hoa ở mức cánh hoa, phấn hoa, "phần giữa của hoa"; không "anther", "stigma", "ovary" (mục Chữ cấm).
> Ranh giới: ong, bướm và vì sao chúng ít dần là bài 6; ở đây con vật chỉ là một trong hai cách mang phấn. Không vẽ lại vòng đời cây (Explorer *Lớn lên* bài 5).
> G1–G5: hướng dương, táo, ngô, cây bạch dương (nhiều châu lục) đứng cạnh dâm bụt, sen, lúa (gần bé). Không rủ bé hái hoa, chạm ong (mục An toàn).

## Ý chính
1.en: A flower is the part that makes seeds.
1.vi: Hoa là bộ phận làm ra hạt.
2.en: Pollen must reach the middle of a flower.
2.vi: Phấn hoa phải tới được phần giữa của một bông hoa.
3.en: Animals or the wind carry pollen from flower to flower.
3.vi: Con vật hay gió mang phấn từ hoa này sang hoa khác.
> Ba ý đi từ thấy được (quả non mọc ở chỗ hoa vừa tàn) tới nhỏ li ti (phấn hoa) rồi tới cách phấn đi (con vật, gió). Tám, tám và mười từ.
> K1–K16 (SK-157, 10/12, content-editor L): K1 đạt (ô đầu nhắc quả táo, bé đã thấy); K3 đạt (tả ý rồi mới đặt tên "pollen"); K5 đạt (ô cuối, "Carrying pollen", trả lời câu trục); K8 đạt; K9 đạt (ba ý một câu, ≤ 10 từ); K10, K13 soát rồi; K14 tự đếm 3 (pollen, pollination, nectar; petal đã học ở Explorer); K15 ≤ 3 ví dụ mỗi ô; K16 không số. Ghép ý chính (tính tay): ý một ghép ô Seeds from flowers (chung flower, part, make, seed; ô Pollen chỉ chung flower, hơn ≥ 2); ý hai ghép ô Pollen (pollen, reach, middle, flower; ô Carrying pollen chỉ chung pollen, flower, hơn 2); ý ba ghép ô Carrying pollen (hơn ô Wind ≥ 2). Đổi chữ ý hai và câu chính ô Pollen để gap không còn 1 Ô Gió nay đứng trước ô Mang phấn → ios-dev: dòng `cay-song-the-nao/hoa-va-su-thu-phan` là [1, 2, 4] (thêm mới; dev A5 đã báo thiếu dòng này).
> [CẦN KIỂM] Thụ phấn: phấn từ nhị tới đầu nhuỵ; sau thụ tinh, bầu nhuỵ thành quả, noãn thành hạt. Nhiều cây cần phấn của hoa khác (thụ phấn chéo), một số tự thụ phấn. Nguồn: Royal Botanic Gardens Kew, "Pollination"; U.S. Forest Service, "What is pollination?". Chữ cho bé nói "a flower's middle", "from flower to flower".

## Khởi động

> Hai câu, DOK một, hai dạng (w1 `true_false`, w2 `single_choice`). Bài này là bài thứ bảy mươi hai.
> - w1 ôn bài 4 (hôm trước): chất khoáng không phải thức ăn. Đáp án Sai.
> - w2 ôn bài 2 (ba bài trước): thân đưa nước lên tới hoa. Lệch mốc "khoảng một tuần" (năm tới mười bài): bài 2 là bài gần nhất nói nước tới hoa, nối thẳng vào bài này.

### w1
id: 63e8ca99-b04f-4f66-8a03-2c218b4251b2
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-song-the-nao/thi-nghiem-cay-thieu-mot-thu-thi-sao
prompt.en: Nutrients from the soil are a plant's food.
prompt.vi: Chất khoáng trong đất là thức ăn của cây.
image.brief: Dùng lại hình `explore_nutrients` ở bài `cay-song-the-nao/thi-nghiem-cay-thieu-mot-thu-thi-sao`. Từ khoá tìm ảnh (EN): rotting leaves forest floor dark soil
image.alt.en: Brown leaves rotting into dark soil
image.alt.vi: Lá nâu đang mục dần thành đất sẫm màu
answer: false
hint.en: Remember where a plant makes its food.
hint.vi: Em nhớ lại cây làm thức ăn ở đâu nhé.
explanation_correct.en: Leaves make a plant's food. Nutrients keep it healthy.
explanation_correct.vi: Lá làm ra thức ăn cho cây. Chất khoáng giúp cây khoẻ.
explanation_wrong.en: Nutrients are like vitamins. Leaves make the food.
explanation_wrong.vi: Chất khoáng giống như vitamin. Lá mới làm ra thức ăn.
feedback_true.en: Nutrients help like vitamins. Food is made in leaves.
feedback_true.vi: Chất khoáng giúp cây như vitamin. Thức ăn được làm ở lá.
> Đáp án Sai; `explanation_correct` đứng một mình được. Không gắn `misconception:` (giống `plants_eat_soil` đã gắn ở bài 3).

### w2
id: 129a6cb5-676b-4e45-83b3-be1d138dd961
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-song-the-nao/nuoc-di-trong-than-cay
prompt.en: Which part carries water up to the flowers?
prompt.vi: Bộ phận nào đưa nước lên tới hoa?
image.brief: Dùng lại hình `explore_tubes` ở bài `cay-song-the-nao/nuoc-di-trong-than-cay`.
image.alt.en: A stem cut open, with thin tubes inside
image.alt.vi: Thân cây cắt dọc, bên trong có những ống mảnh
hint.en: Think which part joins the roots to the flowers.
hint.vi: Em nghĩ xem bộ phận nào nối rễ với hoa nhé.
explanation_correct.en: Yes! Water travels up the stem to every flower.
explanation_correct.vi: Đúng rồi! Nước đi lên theo thân tới từng bông hoa.
explanation_wrong.en: The answer is the stem. Its tiny tubes carry water.
explanation_wrong.vi: Đáp án là thân cây. Ống nhỏ trong thân dẫn nước.
> Hình câu hỏi app ẩn (giấy cắt; mọi lựa chọn là ảnh chụp). `alt` rút gọn so với chỗ gốc (bỏ "running up") cho khỏi lộ đáp án. Ba lựa chọn ảnh chụp bài 2.

#### option w2_stem
correct: true
label.en: the stem
label.vi: thân cây
image.brief: Dùng lại hình `explore_up` ở bài `cay-song-the-nao/nuoc-di-trong-than-cay`. Từ khoá tìm ảnh (EN): sunflower stem from below leaves sky
image.alt.en: Tall green corn stems reaching up to leaves
image.alt.vi: Thân ngô xanh cao vươn lên tới lá

#### option w2_roots
correct: false
feedback.en: Roots take water in. They stay in the soil.
feedback.vi: Rễ lấy nước vào. Rễ nằm lại trong đất.
label.en: the roots
label.vi: rễ
image.brief: Dùng lại hình `explore_anchor` ở bài `cay-song-the-nao/re-hut-nuoc` (designer 02/12: đổi từ `q3_roots` bài 2 vì khung 5:2). Từ khoá tìm ảnh (EN): exposed tree roots gripping bank soil
image.alt.en: Thick tree roots gripping a bank of soil
image.alt.vi: Rễ cây to bám chặt bờ đất

#### option w2_leaves
correct: false
feedback.en: Leaves get water from the stem, too.
feedback.vi: Lá cũng nhận nước từ thân.
label.en: the leaves
label.vi: lá
image.brief: Dùng lại hình `arrange_leaves` ở bài `cay-song-the-nao/nuoc-di-trong-than-cay`. Từ khoá tìm ảnh (EN): big green leaves canopy close up
image.alt.en: Big green leaves in bright light
image.alt.vi: Những chiếc lá xanh to dưới nắng

## Học

> Câu hỏi trục: Who carries pollen from flower to flower? · Ai mang phấn từ bông hoa này sang bông hoa khác?

> Bốn ô ứng với ba ý chính; ý ba có hai ô (gió mang phấn, rồi con vật mang phấn) để chuẩn bị Chơi. Ô cuối "Carrying pollen" trả lời câu trục.
> - Hạt từ hoa (ý chính một): cành táo, cánh hoa vừa rụng, quả non nhú ra.
> - Phấn hoa (ý chính hai): cận cảnh phấn vàng giữa hoa.
> - Mang phấn (ý chính ba): ong lấm tấm phấn trên hoa.
> - Gió (ví dụ của ý ba): cỏ tung phấn trong gió.
> Ghép ý chính với ô (tính tay): ý một ghép ô Seeds from flowers (nguyên câu); ý hai ghép ô Pollen (nguyên câu; ô Seeds from flowers chung ba từ: make, seed, flower); ý ba ghép ô Carrying pollen (nguyên câu; ô Wind chung ba từ: wind, carry, pollen). Nhờ phiên chính chạy `validate --key-points`.
> `fact` (SK-076): không câu nào nói "hoa giúp cây tạo hạt" bằng chữ của ý sửa câu q6.

### explore
id: e7636c23-d52d-4eae-aaf6-5e31ba7bbfc2
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_seeds
label.en: Seeds from flowers
label.vi: Hạt từ hoa
color: vang_hoe
sentence.en: A flower is the part that makes seeds.
sentence.vi: Hoa là bộ phận làm ra hạt.
fact.en: An apple grows from the middle of a flower.
fact.vi: Quả táo lớn lên từ phần giữa của một bông hoa.
> [CẦN KIỂM] Quả táo phát triển từ bầu nhuỵ (và đế hoa) sau khi hoa được thụ phấn; hạt táo nằm trong lõi. Nguồn (chưa mở): Royal Horticultural Society, "Apple pollination", https://www.rhs.org.uk/; Encyclopaedia Britannica, "Apple: fruit", https://www.britannica.com/plant/apple-fruit-and-tree. **Nguồn đỡ một phần:** phần thịt táo phần lớn từ đế hoa; câu nói "from the middle of a flower" ở mức chung.
image.brief: [ảnh] Một cành táo vừa tàn hoa: ở chỗ hoa cũ nhú ra những quả táo non bé xíu xanh, đầu quả còn đài hoa khô, chụp cận ngang tầm; không tay, không người, không chữ. (Designer 02/12: ảnh chọn không còn cánh hoa sót, chỉ còn đài khô.) Hình câu q1 dùng lại. Từ khoá tìm ảnh (EN): apple blossom petals falling tiny fruit
image.alt.en: Tiny new apples where the flowers were
image.alt.vi: Những quả táo non nhú ra ở chỗ hoa vừa tàn
examples.1.en: the petals dry up and fall
examples.1.vi: cánh hoa khô đi rồi rụng
examples.2.en: the middle of the flower swells into a fruit
examples.2.vi: phần giữa của hoa phình lên thành quả
examples.3.en: seeds grow inside the fruit
examples.3.vi: hạt lớn lên bên trong quả

#### group explore_pollen
label.en: Pollen
label.vi: Phấn hoa
color: gi_dong
sentence.en: Pollen must reach the middle of a flower.
sentence.vi: Phấn hoa phải tới được phần giữa của một bông hoa.
fact.en: Pollen grains are so tiny they look like dust.
fact.vi: Hạt phấn hoa nhỏ tới mức trông như bụi.
> [CẦN KIỂM] Hạt phấn thường cỡ vài phần trăm mi-li-mét, mắt thường thấy như bột mịn. Nguồn (chưa mở): Encyclopaedia Britannica, "Pollen", https://www.britannica.com/science/pollen; U.S. Forest Service, "Pollen", https://www.fs.usda.gov/wildflowers/pollinators/. Không có số.
image.brief: [ảnh] Cận cảnh nhị một bông hoa (hoa loa kèn, hoa dâm bụt hay hoa bí) phủ phấn vàng như bột, thấy rõ phần giữa của hoa, chụp macro; không tay, không côn trùng, không chữ. Thẻ từ `q2_pollen` và từ `pollen` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): flower stamens yellow pollen macro
image.alt.en: Yellow pollen dusting the middle of a flower
image.alt.vi: Phấn vàng phủ phần giữa của bông hoa
examples.1.en: pollen is a fine yellow powder
examples.1.vi: phấn hoa là thứ bột vàng mịn
examples.2.en: it is made on thin stalks inside the flower
examples.2.vi: phấn được tạo ra trên những cọng mảnh trong hoa
examples.3.en: often it must reach another flower
examples.3.vi: thường phấn phải tới được một bông hoa khác

#### group explore_wind
label.en: Wind
label.vi: Gió
color: cham
sentence.en: Grasses let the wind carry their pollen.
sentence.vi: Các loài cỏ để gió mang phấn của chúng đi.
fact.en: Wind flowers are often small, green and plain.
fact.vi: Hoa nhờ gió thụ phấn thường nhỏ, màu xanh và giản dị.
> [CẦN KIỂM] Hoa thụ phấn nhờ gió thường nhỏ, không cánh hoa sặc sỡ, không mùi, không mật, làm rất nhiều phấn nhẹ. Nguồn (chưa mở): U.S. Forest Service, "Wind and water pollination", https://www.fs.usda.gov/wildflowers/pollinators/; Encyclopaedia Britannica, "Pollination: wind". Câu tám từ.
image.brief: [hình vẽ] Giấy cắt style E (SK-095): bông cỏ đang trổ, bao phấn nhỏ treo lủng lẳng ngoài bông, phấn bay theo gió; không người, không chữ, không mũi tên. (Designer 02/12: Commons không có ảnh hợp giấy phép, đã vẽ thay.) Không phải cờ ngô (thẻ Chơi `tray_corn`). Từ `pollination` dùng lại (hai chỗ); giỏ `tray_wind` là ảnh chụp riêng (designer lượt 6). Từ khoá tìm ảnh (EN): grass flowers anthers pollen close up
image.alt.en: Grass flowers with tiny pollen sacs hanging out
image.alt.vi: Bông cỏ có những túi phấn nhỏ treo lủng lẳng
examples.1.en: corn, rice and grasses use the wind
examples.1.vi: ngô, lúa và các loài cỏ nhờ gió
examples.2.en: they make lots of light pollen
examples.2.vi: chúng làm ra rất nhiều phấn nhẹ
examples.3.en: their flowers need no bright petals
examples.3.vi: hoa của chúng không cần cánh rực rỡ
> [CẦN KIỂM] Lúa là cây họ cỏ, hoa nhờ gió nhưng phần lớn tự thụ phấn trong hoa. Nguồn: International Rice Research Institute, "Rice flower and pollination". Chữ cho bé chỉ nói lúa "dùng gió", không nói "chỉ nhờ gió".
> Đổi thứ tự (SK-157): ô Gió lên trước ô Mang phấn để ô cuối trả lời câu trục (K5). Ví dụ một có ngô (châu Mỹ), lúa (châu Á), cỏ (khắp nơi): G5 đạt.

#### group explore_animals
label.en: Carrying pollen
label.vi: Mang phấn
color: do_son
sentence.en: Animals or the wind carry pollen from flower to flower.
sentence.vi: Con vật hay gió mang phấn từ hoa này sang hoa khác.
fact.en: Some flowers have lines that guide insects to the middle.
fact.vi: Có loài hoa có những đường vân dẫn côn trùng vào giữa hoa.
> [CẦN KIỂM] Nhiều hoa có "vệt dẫn mật" (nectar guides), có vệt chỉ thấy dưới tia cực tím mà ong nhìn được. Nguồn (chưa mở): U.S. Forest Service, "Pollinator syndromes", https://www.fs.usda.gov/wildflowers/pollinators/syndromes.shtml; Encyclopaedia Britannica, "Nectar guide". Câu mười từ, không nói tia cực tím.
image.brief: [ảnh] Một con ong nghệ (bumblebee) lấm tấm phấn vàng đang đậu giữa một bông hoa vàng, chụp cận (designer 02/12: ảnh chọn là hoa vàng, không phải hoa tím); không tay, không tổ ong nuôi có chữ, không chữ. Giỏ `tray_animals` dùng lại; hình câu q2 dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): bumblebee covered pollen purple flower
image.alt.en: A bee dusted with yellow pollen on a flower
image.alt.vi: Con ong lấm tấm phấn vàng đậu trên hoa
examples.1.en: bees, butterflies and birds visit flowers
examples.1.vi: ong, bướm và chim tới thăm hoa
examples.2.en: pollen sticks to them and rides along
examples.2.vi: phấn dính vào mình chúng và đi theo
examples.3.en: bright petals help animals find flowers
examples.3.vi: cánh hoa rực rỡ giúp con vật tìm ra hoa

### new_words
id: 9c82bbab-7e83-4afb-902b-337e7a54b891
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: pollen, petal, pollination

## Chơi

> Xếp vào hai giỏ cùng lúc (`sort_into_groups`): "Animals carry it" · "Con vật mang phấn" và "Wind carries it" · "Gió mang phấn". Sáu thẻ, ba mỗi giỏ. Bậc 2 theo lộ trình (giỏ giữa chủ đề, tiêu chí phải nghĩ): thẻ chỉ có hoa, **không có con vật trong ảnh**, bé dựa vào dáng hoa (cánh to rực rỡ hay hoa nhỏ giản dị) để suy ra ai mang phấn.
> Trò chơi dùng ngay ý chính ba và ô Gió. Toàn ảnh chụp ngoài trời.
> Ảnh giỏ khác vật với mọi thẻ: giỏ con vật là ong trên hoa tím (`explore_animals`); giỏ gió là ảnh chụp bông cỏ lá ngón (`tray_wind`, ảnh riêng). Thẻ: hướng dương, dâm bụt, sen · cờ ngô, bông lúa, hoa bạch dương.

### tray
id: 31fc1543-24fa-42fe-9530-f11b98c6adcf
type: sort_into_groups
version: 1
prompt.en: Who carries this flower's pollen? Sort the flowers.
prompt.vi: Ai mang phấn cho hoa này? Em xếp hoa vào đúng giỏ nhé.
messages.start.en: Big bright petals, or small plain flowers?
messages.start.vi: Cánh hoa to rực rỡ, hay hoa nhỏ giản dị?
messages.done.en: Great! Bright flowers call animals. Plain ones use wind.
messages.done.vi: Tuyệt! Hoa rực rỡ gọi con vật tới. Hoa giản dị nhờ gió.
> `prompt` hai câu năm và ba từ; `start` bảy từ; `done` hai câu ba và năm từ. Chữ mới, **cần clip** EN và VI.

#### group tray_animals
label.en: Animals carry it
label.vi: Con vật mang phấn
color: do_son
image.brief: Dùng lại hình `explore_animals`. Từ khoá tìm ảnh (EN): bumblebee covered pollen purple flower
image.alt.en: A bee dusted with yellow pollen on a flower
image.alt.vi: Con ong lấm tấm phấn vàng đậu trên hoa

#### group tray_wind
label.en: Wind carries it
label.vi: Gió mang phấn
color: cham
image.brief: [ảnh] Bông cỏ lá ngón đang trổ, bao phấn treo lủng lẳng ngoài bông, nền trời xanh, crop 1:1 bỏ phần ngón tay cầm; không chữ. Không dùng lại hình vẽ `explore_wind` (luật một câu một kiểu hình). Từ khoá tìm ảnh (EN): grass flower head anthers dangling
image.alt.en: A grass flower head with dangling pollen sacs
image.alt.vi: Bông cỏ trổ, túi phấn nhỏ treo lủng lẳng

#### item tray_sunflower
label.en: Sunflower
label.vi: Hướng dương
group: tray_animals
feedback.en: Its bright petals are easy to spot from far away.
feedback.vi: Cánh hoa rực rỡ của nó nhìn thấy được từ rất xa.
image.brief: Dùng lại hình `tray_sunflower` ở bài `cay-song-the-nao/re-hut-nuoc`. Từ khoá tìm ảnh (EN): single sunflower plant growing field soil
image.alt.en: A tall sunflower growing in a field
image.alt.vi: Cây hướng dương cao mọc trên ruộng

#### item tray_hibiscus
label.en: Hibiscus
label.vi: Dâm bụt
group: tray_animals
feedback.en: Big red petals and sweet nectar. Who comes visiting?
feedback.vi: Cánh hoa đỏ to và mật ngọt. Ai sẽ tới thăm?
image.brief: [ảnh] Một bông dâm bụt hồng hay cam nở to trên cành, thấy rõ cánh hoa và nhuỵ dài ở giữa, chụp cận; khác ảnh `q1_flower` (hoa đỏ) của bài 1; không côn trùng, không tay, không chữ. Thẻ vuông 1:1. Thẻ từ `q2_petals` và từ `petal` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): pink hibiscus flower open close up
image.alt.en: A big pink flower with wide petals
image.alt.vi: Bông hoa hồng to có cánh rộng

#### item tray_lotus
label.en: Lotus
label.vi: Sen
group: tray_animals
feedback.en: Look at its big pink petals. Who would visit?
feedback.vi: Em nhìn những cánh sen hồng to. Ai sẽ tới thăm?
image.brief: [ảnh] Một bông sen hồng nở trên mặt ao, chụp ngang tầm hoa; không côn trùng, không người, không thuyền, không chữ. Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): pink lotus flower pond bloom
image.alt.en: A pink lotus flower open above a pond
image.alt.vi: Bông sen hồng nở trên mặt ao
> [CẦN KIỂM] Hoa sen thụ phấn nhờ côn trùng (bọ cánh cứng, ong). Nguồn: Encyclopaedia Britannica, "Lotus (Nelumbo)".

#### item tray_corn
label.en: Corn
label.vi: Ngô
group: tray_wind
feedback.en: These tassels shake out pollen when the plants sway.
feedback.vi: Cờ ngô rung ra phấn khi cây đung đưa.
image.brief: [ảnh] Những cờ ngô (bông hoa đực trên ngọn cây ngô) vàng nhạt trên ruộng ngô, chụp ngang tầm ngọn, nền trời; không người, không chữ. Thẻ vuông 1:1. Hình câu q4 dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): corn tassels top of plants sky
image.alt.en: Pale corn tassels at the top of tall plants
image.alt.vi: Cờ ngô vàng nhạt trên ngọn cây ngô cao
> [CẦN KIỂM] Ngô thụ phấn nhờ gió: phấn từ cờ rơi xuống râu ngô. Nguồn: Encyclopaedia Britannica, "Corn: pollination"; Iowa State University Extension, "Corn pollination".

#### item tray_rice
label.en: Rice
label.vi: Lúa
group: tray_wind
feedback.en: Its tiny flowers have no bright petals.
feedback.vi: Hoa lúa nhỏ xíu, không có cánh rực rỡ.
image.brief: [ảnh] Cận cảnh bông lúa đang trổ hoa, thấy những bao phấn trắng nhỏ thò ra khỏi hạt lúa xanh, chụp macro; không người, không chữ. Khác ảnh ruộng lúa `q3_rice` của bài 1. Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): rice flowering anthers panicle close up
image.alt.en: Rice in flower, with tiny white pollen sacs
image.alt.vi: Bông lúa trổ hoa, có túi phấn trắng nhỏ

#### item tray_birch
label.en: Birch catkins
label.vi: Hoa cây bạch dương
group: tray_wind
feedback.en: These dangling tassels hang out in the breeze.
feedback.vi: Những chùm hoa thõng xuống này đung đưa trong gió.
image.brief: [ảnh] Những chùm hoa đuôi sóc (catkin) vàng nâu thõng xuống từ cành cây bạch dương hay cây phỉ đầu xuân, chụp cận, nền trời; không người, không chữ. Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): birch catkins hanging branch spring
image.alt.en: Long catkins hanging from a bare branch
image.alt.vi: Những chùm hoa dài thõng từ cành cây trơ lá
> [CẦN KIỂM] Bạch dương, phỉ thụ phấn nhờ gió. Nguồn: Royal Botanic Gardens Kew, "Betula pendula"; Woodland Trust, "Silver birch".
> `feedback` mọi thẻ tối đa mười từ, không gọi tên giỏ. Ba thẻ mỗi giỏ (luật chia đều).

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Năm format: `single_choice` (q1), `fill_blank_bank` (q2), `multi_choice` (q3, hai đáp án đúng), `true_false` (q4 Sai, q6 Sai lời Na), `order_sequence` (q5). Dãy format khác bài 4 và bài 6.
> Kiểu hình: q5 toàn giấy cắt; mọi câu khác toàn ảnh chụp.
> Ảnh hiện trong lượt không lặp (luật ảnh 11): w1 `explore_nutrients` bài 4; w2 ba ảnh bài 2; q1 ba ảnh mượn; q2 `explore_pollen`, `q2_seeds`, `q2_petals`; q3 bốn ảnh; q4 `tray_corn`; q5 bốn thẻ giấy cắt; q6 ảnh mới. Hình câu w2, q1, q2, q3, q5 app ẩn.

### q1
id: b0f97592-9a3f-4cbc-b3ef-6d74ac1d8edb
format: single_choice
version: 1
dok: 1
prompt.en: Which part of a plant makes seeds?
prompt.vi: Bộ phận nào của cây làm ra hạt?
image.brief: Dùng lại hình `explore_seeds`. Từ khoá tìm ảnh (EN): apple blossom petals falling tiny fruit
image.alt.en: A branch in spring, close up
image.alt.vi: Một cành cây mùa xuân, chụp gần
hint.en: Think where new fruit first appears on a tree.
hint.vi: Em nghĩ xem quả non nhú ra ở chỗ nào trên cây nhé.
explanation_correct.en: Yes! Seeds grow inside the flower's middle.
explanation_correct.vi: Đúng rồi! Hạt lớn lên ở phần giữa của hoa.
explanation_wrong.en: The answer is the flower. Its middle grows into seeds.
explanation_wrong.vi: Đáp án là hoa. Phần giữa của hoa lớn lên thành hạt.
> DOK 1: nhớ lại ý chính một. Hình câu hỏi app ẩn; `alt` viết lại không nói "hoa", "quả" (không lộ đáp án). Ba ảnh chụp mượn.

#### option q1_flower
correct: true
label.en: the flower
label.vi: hoa
image.brief: Dùng lại hình `q3_flower` ở bài `cay-song-the-nao/nuoc-di-trong-than-cay`. Từ khoá tìm ảnh (EN): white flower open close up plant
image.alt.en: A large white flower, wide open
image.alt.vi: Bông hoa trắng to đang nở

#### option q1_roots
correct: false
feedback.en: Roots take up water. They do not make seeds.
feedback.vi: Rễ hút nước. Rễ không làm ra hạt.
label.en: the roots
label.vi: rễ
image.brief: Dùng lại hình `explore_roots` ở bài `da-va-dat/the-nao-la-dat-tot`. Từ khoá tìm ảnh (EN): plant roots in soil close up
image.alt.en: Plant roots spreading through soil
image.alt.vi: Rễ cây len trong đất

#### option q1_leaves
correct: false
feedback.en: Leaves make food. Seeds come from another part.
feedback.vi: Lá làm ra thức ăn. Hạt đến từ bộ phận khác.
label.en: the leaves
label.vi: lá
image.brief: Dùng lại hình `q1_leaves` ở bài `cay-song-the-nao/re-hut-nuoc`. Từ khoá tìm ảnh (EN): green leaves on branch close up
image.alt.en: Fresh green leaves on a branch
image.alt.vi: Cành lá xanh tươi

### q2
id: 43007072-c637-4a4f-b51a-0f141755cd29
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `explore_animals`. Từ khoá tìm ảnh (EN): bumblebee covered pollen purple flower
image.alt.en: A bee on a purple flower
image.alt.vi: Con ong đậu trên bông hoa tím
sentence.en: The wind and bees carry {1} between flowers.
sentence.vi: Gió và ong mang {1} đi giữa các bông hoa.
answers: q2_pollen
hint.en: Think of the yellow dust on a bee.
hint.vi: Em nghĩ tới lớp bụi vàng trên mình con ong nhé.
explanation_correct.en: Yes! Pollen rides on bees and on the wind.
explanation_correct.vi: Đúng rồi! Phấn hoa theo con ong và theo gió đi xa.
explanation_wrong.en: The answer is pollen. Bees and wind carry it.
explanation_wrong.vi: Đáp án là phấn hoa. Ong và gió mang phấn đi.
> Câu Từ mới (SK-047): ô trống là từ core `pollen`. Câu EN, VI không chứa gốc từ của đáp án. Ba thẻ cùng là danh từ (pollen không đếm được; seeds, petals số nhiều: SK-047 cho "cùng loại từ chỉ vật"), cùng ảnh chụp cận. Hình câu hỏi app ẩn, `alt` viết lại bỏ chữ "pollen".

#### bank q2_seeds
label.en: seeds
label.vi: hạt
feedback.en: Seeds come later, after the pollen arrives.
feedback.vi: Hạt có sau, khi phấn hoa đã tới.
image.brief: [ảnh] Một nhúm hạt đậu xanh khô, chụp cận (designer 02/12: `Pasulj_mung.JPG`, PD; không dùng lại `q2_seeds` bài 1 vì hình đó là giấy cắt). Từ khoá tìm ảnh (EN): mung bean seeds close up
image.alt.en: A small pile of dry mung beans
image.alt.vi: Một nhúm hạt đậu xanh khô

#### bank q2_pollen
label.en: pollen
label.vi: phấn hoa
image.brief: Dùng lại hình `explore_pollen`. Từ khoá tìm ảnh (EN): flower stamens yellow pollen macro
image.alt.en: Yellow pollen dusting the middle of a flower
image.alt.vi: Phấn vàng phủ phần giữa của bông hoa

#### bank q2_petals
label.en: petals
label.vi: cánh hoa
feedback.en: Petals stay on the flower. They do not travel.
feedback.vi: Cánh hoa ở lại trên bông hoa. Cánh hoa không đi xa.
image.brief: Dùng lại hình `tray_hibiscus`. Từ khoá tìm ảnh (EN): pink hibiscus flower open close up
image.alt.en: A big pink flower with wide petals
image.alt.vi: Bông hoa hồng to có cánh rộng

### q3
id: 5ecf6077-4d3f-4938-9f63-59ad52df30f7
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these carry pollen between flowers?
prompt.vi: Những gì mang phấn đi giữa các bông hoa?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng
image.brief: Dùng lại hình `tray_lotus`. Từ khoá tìm ảnh (EN): pink lotus flower pond bloom
image.alt.en: A pink lotus flower open above a pond
image.alt.vi: Bông sen hồng nở trên mặt ao
hint.en: Think what moves from flower to flower.
hint.vi: Em nghĩ xem thứ gì đi từ hoa này sang hoa khác nhé.
explanation_correct.en: Yes! Butterflies and wind both move pollen around.
explanation_correct.vi: Đúng rồi! Bướm và gió đều đưa phấn hoa đi.
explanation_wrong.en: Butterflies and wind carry pollen. Worms and fish cannot.
explanation_wrong.vi: Bướm và gió mang phấn hoa. Giun và cá thì không.
> DOK 2: phân loại theo ý chính ba (con vật bay tới hoa, gió). **Hai đáp án đúng**, trông khác hẳn nhau (bướm cận cảnh; đồi cỏ rạp gió). Bẫy giun (sống trong đất), cá (sống dưới nước). Bốn ảnh chụp. Hình câu hỏi app ẩn.

#### option q3_butterfly
correct: true
label.en: a butterfly
label.vi: con bướm
image.brief: [ảnh] Một con bướm (bướm phượng hay bướm vua) đậu trên chùm hoa, cánh xoè, chụp cận; không tay, không chữ. Từ `nectar` dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): butterfly on flowers wings open close up
image.alt.en: A butterfly with open wings on some flowers
image.alt.vi: Con bướm xoè cánh đậu trên chùm hoa

#### option q3_wind
correct: true
label.en: the wind
label.vi: gió
image.brief: Dùng lại hình `tray_air` ở bài `cay-song-the-nao/la-lam-thuc-an-cho-cay`. Từ khoá tìm ảnh (EN): tall grass blowing in wind hillside
image.alt.en: Tall grass bending in the wind
image.alt.vi: Cỏ cao ngả rạp theo gió

#### option q3_worm
correct: false
feedback.en: Earthworms live in soil, far from flowers.
feedback.vi: Giun đất sống trong đất, xa những bông hoa.
label.en: an earthworm
label.vi: con giun đất
image.brief: Dùng lại hình `earthworm` ở bài `da-va-dat/the-nao-la-dat-tot` (designer 02/12). Từ khoá tìm ảnh (EN): earthworm damp soil
image.alt.en: An earthworm on damp soil
image.alt.vi: Con giun đất trên đất ẩm

#### option q3_fish
correct: false
feedback.en: Fish swim in rivers. They never visit flowers.
feedback.vi: Cá bơi dưới sông. Cá không bao giờ tới thăm hoa.
label.en: fish
label.vi: cá
image.brief: Dùng lại hình `explore_fresh` ở bài `song-ho-va-vong-tuan-hoan-nuoc/sinh-vat-o-song-va-ho`. Từ khoá tìm ảnh (EN): freshwater fish underwater river plants pebbles
image.alt.en: Many salmon swimming over pebbles in a clear river
image.alt.vi: Đàn cá hồi bơi trên nền sỏi trong dòng sông trong

### q4
id: cb4877e9-e717-43c7-9812-6a3d3722c043
format: true_false
version: 1
dok: 2
prompt.en: Corn has big, bright flowers to call in bees.
prompt.vi: Cây ngô có hoa to, rực rỡ để gọi ong tới.
image.brief: Dùng lại hình `tray_corn`. Từ khoá tìm ảnh (EN): corn tassels top of plants sky
image.alt.en: Pale corn tassels at the top of tall plants
image.alt.vi: Cờ ngô vàng nhạt trên ngọn cây ngô cao
answer: false
hint.en: Look at the corn's flowers at the very top.
hint.vi: Em nhìn hoa ngô trên tận ngọn cây nhé.
explanation_correct.en: Corn flowers are plain. The wind carries their pollen.
explanation_correct.vi: Hoa ngô giản dị. Gió mang phấn của hoa ngô đi.
explanation_wrong.en: Corn tassels are plain. Wind shakes their pollen loose.
explanation_wrong.vi: Cờ ngô giản dị. Gió lay cho phấn rơi ra.
feedback_true.en: Look again: no bright petals, just dangling tassels.
feedback_true.vi: Em nhìn lại nhé: không có cánh rực rỡ, chỉ có cờ ngô thõng xuống.
> DOK 2: áp ô Gió vào một cây quen (bé nhìn hình để kiểm lời khẳng định). Đáp án Sai; `explanation_correct` đứng một mình được. Ảnh là thẻ Chơi (không thuộc lượt), hiện một lần trong lượt.

### q5
id: 987edfaa-954c-4391-a91c-2167d55bd238
format: order_sequence
version: 1
dok: 2
prompt.en: Put these in order, from flower to seeds.
prompt.vi: Em xếp theo thứ tự, từ hoa tới hạt.
image.brief: [hình vẽ] Giấy cắt style E (SK-095), khung 4:3: một cành táo nở vài bông hoa trắng hồng, lá xanh, nền trời nhạt; chưa có ong, chưa có quả. Không mũi tên, không chữ, không số. Cùng bộ mảnh với bốn thẻ.
image.alt.en: An apple branch with white flowers
image.alt.vi: Cành táo có hoa trắng
answer: q5_visit, q5_next, q5_swell, q5_fruit
hint.en: Pollen comes first. Seeds come last.
hint.vi: Phấn hoa đi trước. Hạt có sau cùng.
explanation_correct.en: Yes! Pollen arrives, then the flower turns into fruit.
explanation_correct.vi: Đúng rồi! Phấn hoa tới, rồi hoa thành quả.
explanation_wrong.en: Bee visits, next flower, petals fall, then fruit with seeds.
explanation_wrong.vi: Ong tới hoa, sang hoa khác, cánh rụng, rồi thành quả có hạt.
> DOK 2: xếp bốn khung cùng cành (ý chính một, hai, ba). Thẻ dọc khoảng 0,72:1, giấy cắt cùng bộ mảnh, chỉ khác điều đang xảy ra (luật ảnh 8). Thẻ trong file không theo thứ tự đúng. Hình câu hỏi app ẩn.
> Ong trong hình là ong giấy cắt bay, không đậu trên tay ai.

#### item q5_swell
label.en: petals fall, the middle swells
label.vi: cánh rụng, phần giữa phình lên
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ dọc khoảng 0,72:1, cùng cành táo: cánh hoa đã rụng (hai cánh rơi dưới cành), phần giữa của hoa phình thành một quả xanh nhỏ; không ong. Không mũi tên, không chữ, không số.
image.alt.en: Petals gone, a tiny green fruit growing
image.alt.vi: Cánh đã rụng, quả xanh nhỏ đang lớn

#### item q5_visit
label.en: a bee picks up pollen
label.vi: ong dính phấn
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ dọc khoảng 0,72:1, cùng cành táo: một con ong giấy cắt đậu giữa bông hoa thứ nhất, mình lấm tấm chấm vàng hoe (phấn). Không mũi tên, không chữ, không số.
image.alt.en: A bee in a flower, getting yellow pollen
image.alt.vi: Con ong trong bông hoa, dính phấn vàng

#### item q5_fruit
label.en: a fruit with seeds inside
label.vi: quả có hạt bên trong
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ dọc khoảng 0,72:1, cùng cành: một quả táo đỏ chín treo trên cành, bên cạnh là nửa quả bổ đôi (giấy cắt) thấy năm hạt nâu ở lõi. Không dao, không tay, không mũi tên, không chữ, không số.
image.alt.en: A ripe apple and a half showing seeds
image.alt.vi: Quả táo chín và nửa quả thấy hạt bên trong

#### item q5_next
label.en: the bee visits the next flower
label.vi: ong sang bông hoa khác
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ dọc khoảng 0,72:1, cùng cành táo: con ong lấm tấm phấn vàng đã sang đậu ở bông hoa thứ hai, phần giữa bông hoa này có vài chấm vàng hoe. Không mũi tên, không chữ, không số.
image.alt.en: The pollen-dusted bee in a second flower
image.alt.vi: Con ong dính phấn đậu ở bông hoa thứ hai

### q6
id: 9dc78313-f898-41a1-87bc-ef90baa879cc
format: true_false
version: 1
dok: 3
misconception: flowers_only_pretty
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Flowers smell nice and look pretty. That is all they do.
statement.vi: Hoa thơm và đẹp. Hoa chỉ làm có vậy thôi.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Một luống hoa cúc vạn thọ cam vàng nở rộ ngoài vườn, chụp ngang tầm; không người, không lọ, không biển, không chữ. (Designer 02/12: phía sau luống có hàng cọc tre; chấp nhận, alt không cần nhắc.) Từ khoá tìm ảnh (EN): marigold flowers garden bloom
image.alt.en: A bed of bright orange marigold flowers
image.alt.vi: Luống hoa cúc vạn thọ màu cam rực rỡ
hint.en: Think where an apple's seeds first came from.
hint.vi: Em nghĩ xem hạt táo lúc đầu đến từ đâu nhé.
explanation_correct.en: Flowers help a plant make seeds.
explanation_correct.vi: Hoa giúp cây tạo ra hạt.
explanation_wrong.en: Na mixed it up. Without flowers, there would be no seeds.
explanation_wrong.vi: Na nhầm rồi. Không có hoa thì không có hạt.
feedback_true.en: Bright petals call bees, so pollen can travel.
feedback_true.vi: Cánh hoa rực rỡ gọi ong tới, nhờ đó phấn hoa đi được.
> DOK 3: bắt lỗi lời Na bằng ý chính một, hai và câu q5. Lời Na hai câu, sáu và năm từ. `explanation_correct` đúng chữ `correction` của `flowers_only_pretty`, đứng một mình được. `feedback_true` cho bé thấy chính vẻ đẹp cũng có việc (gọi con vật).
> Hình là tình huống (luống hoa đẹp), không phải bằng chứng.

## Từ vựng

### pollen
id: ef724d84-1e50-493b-aab0-0003b1783bc5
tier: core
term.en: pollen
term.vi: phấn hoa
example.en: Bees carry pollen from flower to flower.
example.vi: Ong mang phấn hoa từ hoa này sang hoa khác.
image.brief: Dùng lại hình `explore_pollen`. Từ khoá tìm ảnh (EN): flower stamens yellow pollen macro
image.alt.en: Yellow pollen dusting the middle of a flower
image.alt.vi: Phấn vàng phủ phần giữa của bông hoa

### petal
id: 06320e00-1fdb-4d75-b38d-2665621da17a
tier: core
term.en: petal
term.vi: cánh hoa
example.en: Bright petals help bees find a flower.
example.vi: Cánh hoa rực rỡ giúp ong tìm ra bông hoa.
image.brief: Dùng lại hình `tray_hibiscus`. Từ khoá tìm ảnh (EN): pink hibiscus flower open close up
image.alt.en: A big pink flower with wide petals
image.alt.vi: Bông hoa hồng to có cánh rộng
> Dùng lại từ core Explorer (*Hoa nhiều màu, nhiều hình*, luật Discoverer cho phép): ở đây nghĩa sâu hơn (cánh hoa có việc: gọi con vật). Ngân sách core ba (pollen, petal, pollination).

### pollination
id: 93e2c971-5603-4cbc-9ca0-a21351db89ca
tier: core
term.en: pollination
term.vi: sự thụ phấn
example.en: Pollination happens when pollen reaches a flower's middle.
example.vi: Sự thụ phấn xảy ra khi phấn hoa tới phần giữa của hoa.
image.brief: Dùng lại hình `explore_wind`. Từ khoá tìm ảnh (EN): grass flowers anthers pollen close up
image.alt.en: Grass flowers with tiny pollen sacs hanging out
image.alt.vi: Bông cỏ có những túi phấn nhỏ treo lủng lẳng
> Từ dài (bốn âm tiết): nghe thử clip EN. Câu ví dụ chín từ.

### nectar
id: da6293ed-a4eb-47b9-8eab-efcdbeb7d3d3
tier: extra
term.en: nectar
term.vi: mật hoa
example.en: Butterflies sip sweet nectar from flowers.
example.vi: Bướm hút mật hoa ngọt từ những bông hoa.
image.brief: Dùng lại hình `q3_butterfly`. Từ khoá tìm ảnh (EN): butterfly on flowers wings open close up
image.alt.en: A butterfly with open wings on some flowers
image.alt.vi: Con bướm xoè cánh đậu trên chùm hoa
> Từ đọc thêm, **khối dạy duy nhất** của `nectar` trong chủ đề (SK-157). Bài 6 bỏ khối `nectar` riêng, dùng chữ thường "nectar" trong câu (không in đậm, không khối từ vựng).

## Thưởng

### corpse_flower_card
id: 033729e3-6049-4432-91c2-0a46f7cdcf08
set: plant_life
rarity: common
name.en: Titan arum
name.vi: Hoa xác thối
tag.en: A giant, smelly flower
tag.vi: Bông hoa khổng lồ, mùi rất hôi
fact.en: Its stinky smell brings flies, which carry its pollen.
fact.vi: Mùi hôi của nó gọi ruồi tới, ruồi mang phấn đi.
image.brief: [ảnh] Một cụm hoa titan arum (Amorphophallus titanum) đang nở: mo hoa đỏ tía xoè rộng, trụ hoa vàng cao vút ở giữa, chụp cả cây; ảnh vườn thực vật thì cắt bỏ người, lan can, biển tên; không chữ. Thẻ vuông. Từ khoá tìm ảnh (EN): Amorphophallus titanum titan arum bloom
image.alt.en: A huge purple and yellow flower, taller than a door
image.alt.vi: Bông hoa tím và vàng khổng lồ, cao hơn cả cửa ra vào
> [CẦN KIỂM] Titan arum (rừng mưa Sumatra) có cụm hoa không phân nhánh lớn nhất, cao tới khoảng ba mét, toả mùi như thịt thối để gọi ruồi, bọ cánh cứng thụ phấn. Nguồn (chưa mở): Royal Botanic Gardens Kew, "Titan arum", https://www.kew.org/plants/titan-arum; Smithsonian Gardens / U.S. Botanic Garden, "Corpse flower", https://www.usbg.gov/. Tên EN dùng "Titan arum" (tránh chữ "corpse"); key giữ `corpse_flower_card` theo kế hoạch. Tên VI "hoa xác thối" là tên quen gọi. `alt` so với cửa ra vào [CẦN KIỂM] theo ảnh thật. Key không trùng thẻ đã có (grep 02/12).
> `fact` khác `fact` các ô Học; nối ý chính ba (con vật mang phấn). Không tả mùi chi tiết.

## Ghi chú cho hoạ sĩ

- **Hình giấy cắt style E (năm, SK-095), cùng bộ mảnh "cành táo":** hình câu q5 (4:3, cành có hoa, chưa ong) và bốn thẻ q5 dọc khoảng 0,72:1 (ong dính phấn ở hoa thứ nhất; ong sang hoa thứ hai; cánh rụng, quả non; quả chín và nửa quả thấy hạt). Không mũi tên, không chữ, không số, không tay, không dao.
- **Ảnh mới cần tìm (mười một):** ô Học `explore_seeds` (cành táo có quả non), `explore_pollen` (phấn vàng macro), `explore_animals` (ong nghệ dính phấn trên hoa tím), `explore_wind` (bông cỏ có bao phấn); thẻ Chơi `tray_hibiscus`, `tray_lotus`, `tray_corn`, `tray_rice`, `tray_birch`; lựa chọn `q3_butterfly`; hình câu q6 (luống cúc vạn thọ); thẻ `corpse_flower_card`.
- **Ảnh mượn:** bài 4 `explore_nutrients` (w1); bài 2 `explore_tubes` (hình câu w2, app ẩn), `explore_up`, `q3_roots`, `arrange_leaves` (w2), `q3_flower` (q1); bài 1 `tray_sunflower` (thẻ Chơi), `q1_leaves` (q1), `q2_seeds` (q2); bài 3 `tray_air` (q3); *Thế nào là đất tốt* `explore_roots` (q1); *Nước thấm qua đất* `w1_earthworm` (q3); *Sinh vật ở sông và hồ* `explore_fresh` (q3).
- **Số chỗ dùng mỗi ảnh trong bài (tối đa ba; không ảnh nào hiện hai lần trong lượt):**
  - `explore_seeds`: ô Học, hình câu q1 (app ẩn) (hai).
  - `explore_pollen`: ô Học, thẻ từ `q2_pollen`, từ `pollen` (ba).
  - `explore_animals`: ô Học, giỏ `tray_animals`, hình câu q2 (app ẩn) (ba).
  - `explore_wind` (giấy cắt): ô Học, từ `pollination` (hai).
  - `tray_wind` (ảnh chụp bông cỏ lá ngón): giỏ Chơi (một).
  - `tray_hibiscus`: thẻ Chơi, thẻ từ `q2_petals`, từ `petal` (ba).
  - `tray_lotus`: thẻ Chơi, hình câu q3 (app ẩn) (hai).
  - `tray_corn`: thẻ Chơi, hình câu q4 (hai).
  - `q3_butterfly`: lựa chọn q3, từ `nectar` (hai).
  - Mọi ảnh khác: một chỗ.
- **Đúng khoa học (luật ảnh 10):** `explore_wind` phải thấy bao phấn treo ngoài bông cỏ (hoa thụ phấn nhờ gió), không phải bông cỏ đã khô hạt; `tray_rice` thấy bao phấn trắng lúc lúa trổ, không phải bông lúa chín vàng; `tray_birch` là hoa đuôi sóc (catkin), không nhầm quả; ong ở `explore_animals` là ong thật (ong nghệ hay ong mật), không nhầm ruồi giả ong. Thẻ hoa ở giỏ "Animals carry it" **không có con vật** trong ảnh.
- **Màu:** Học: Hạt từ hoa `vang_hoe`, Phấn hoa `gi_dong`, Mang phấn `do_son`, Gió `cham`. Chơi: giỏ con vật `do_son`, giỏ gió `cham`.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (`explore`, bốn nhóm, mỗi nhóm có `fact`), `word_list` (`new_words`, ba từ core: pollen, petal, pollination).
  - Chơi: `sort_into_groups` (`tray`), hai giỏ mở cùng lúc, sáu thẻ (ba mỗi giỏ). `thinking_tool: cluster`.
  - Khởi động: w1 `true_false` Sai (`cay-song-the-nao/thi-nghiem-cay-thieu-mot-thu-thi-sao`), w2 `single_choice` ba lựa chọn (`cay-song-the-nao/nuoc-di-trong-than-cay`). DOK 1.
  - Quiz: `single_choice` (q1, ba lựa chọn), `fill_blank_bank` (q2, ba thẻ), `multi_choice` (q3, bốn lựa chọn, hai đúng), `true_false` (q4 Sai; q6 Sai, `speaker: na`, `misconception: flowers_only_pretty`), `order_sequence` (q5, bốn thẻ). Năm format. DOK 1, 1, 2, 2, 2, 3.
- **Tham chiếu:** chạy `ids` sau bài 4 (w1 trỏ bài 4). Bài 6 trỏ bài này ở Khởi động.
- **Màn Chơi, ví dụ để kiểm:** mở màn → app đọc `start`; bé thả Sen vào "Wind carries it" → thẻ nảy về, app in `feedback`; thả vào "Animals carry it" → khoá; xếp năm thẻ còn lại → `done`, +10 XP.
- **Số từ EN trên một màn:** Học khoảng hai mươi tám ở ô Mang phấn (nhãn hai, câu mười, `fact` mười); Quiz nhiều chữ nhất q6 (khoảng hai mươi lăm).
- **Giọng đọc:** chuỗi VI không chữ số, không ký hiệu. Nghe thử VI "thụ phấn", "phấn hoa", "cờ ngô", "bạch dương", "cúc vạn thọ", "hoa xác thối". Nghe thử EN "pollination", "catkins", "tassels", "titan arum", "hibiscus".
- **Từ EN có thể ngoài Starters/Movers:** pollen, petal, pollination, nectar, swell, tassels, catkins, hibiscus, lotus, birch, plain, dangling, breeze, earthworm, salmon, titan arum, stinky.
