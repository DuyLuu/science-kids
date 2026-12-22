---
id: 7bcc8a68-8778-4cf3-abbc-bdda934f0ee6
topic: anh-sang-bong-va-cau-vong
slug: bong-tu-dau-ra
order: 5
stage: core
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
thinking_tool: spectrum
---

## Tiêu đề
en: Where do shadows come from?
vi: Bóng từ đâu ra?
> Khớp từng chữ danh mục (`content/syllabus.json`, key `introduction-to-light-and-shadows`, bài 5).

## Mục tiêu
en: I can explain how a shadow forms and changes size.
vi: Em giải thích được bóng hình thành thế nào và đổi cỡ ra sao.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-096, ngày 03/12/2026. Mọi dòng `id:` để trống.
> Lesson Oak *making-shadows*, cộng ý "gần nguồn sáng thì bóng to" của nhóm *shadow-size* (chỉ lấy mục tiêu). Ví dụ tự nhiên: cây trên thảo nguyên, bóng mây trên đồi, bóng lạc đà trên cát, bướm đêm và đèn pin trong hang.
> Đèn pin chỉ ở bài này (mục Chữ cấm của `_topic.md`), luôn đặt trên tảng đá, chiếu vào vách hang, không ai cầm, không chiếu vào mắt.
> Không dạy: bóng đổi theo giờ (bài 6), vùng nửa tối (penumbra).

## Ý chính
1.en: A shadow forms when something blocks light.
1.vi: Bóng hình thành khi có vật chắn ánh sáng.
2.en: A shadow has the same shape as the thing.
2.vi: Bóng có hình dạng giống như vật.
3.en: Closer to the light, a shadow grows bigger.
3.vi: Vật càng gần nguồn sáng, bóng càng to.
> Từ cách bóng hình thành, tới hình dạng, tới cỡ. Bảy; chín; tám từ.
> K1–K16 (SK-158, 10/12, content-editor N): K1 đạt (w1 nhắc vật chắn sáng; ô đầu nói điều bé đã thấy dưới tán cây); K3 đạt (ý chính hai nay nói "shape" bằng lời thường, `outline` chỉ đặt tên ở ví dụ của ô ba sau khi ý đã tả); K5 đạt (ô cuối "Closer to light" trả lời câu trục, ví dụ một là câu hỏi dẫn); K8 đạt (không "called"); K9 đạt; K10 đạt (mỗi câu có dòng `dựa trên ô`; ba lời giải thích sai của q3 chỉ dùng "opaque" và "blocks light" của ô một); K13 đạt (q1, q3, q5 có "vì/nên" hay so sánh, không chép câu chính); K14 tự đếm 2 (outline, cast; `shade` là từ thường, `moth` là tên con vật, không in đậm, không hỏi như khái niệm); K15 ≤ 3 ví dụ mỗi ô; K16 không số. Đèn pin chỉ ở bài này, đặt trên đá, chiếu vào vách. Ghép ý chính (tính tay): ý hai ghép ô Same shape (nguyên câu); ý một, ba giữ như cũ.
> [CẦN KIỂM] Bóng là vùng ánh sáng bị vật chắn sáng chặn; với nguồn sáng nhỏ, vật càng gần nguồn thì bóng càng to. Bóng có thể bị kéo dài, méo khi ánh sáng chiếu xiên (bài 6), nên ý hai nói "đường viền", không nói "y hệt". Nguồn: BBC Bitesize KS2 "How are shadows formed?"; Institute of Physics, "Shadows".

## Khởi động

> Hai câu, DOK một, hai format. Bài này là bài thứ tám mươi mốt của Discoverer.
> - w1 ôn *Vật nào cho ánh sáng đi qua?* (hôm trước): vật chắn sáng. Mở đường cho ý chính một.
> - w2 ôn *Thí nghiệm: cây thiếu một thứ thì sao?* (mười bài trước): thử nghiệm công bằng đổi một thứ. Mở đường cho Chơi (chỉ đổi khoảng cách).
> w1 toàn ảnh chụp; w2 giấy cắt (khớp bài gốc).

### w1
id: 0aea008e-7d48-45c3-b874-e4333b174e7b
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: anh-sang-bong-va-cau-vong/vat-nao-cho-anh-sang-di-qua
prompt.en: Which one is opaque?
prompt.vi: Vật nào là vật chắn sáng?
image.brief: Dùng lại hình `explore_opaque` ở bài `anh-sang-bong-va-cau-vong/vat-nao-cho-anh-sang-di-qua`. Từ khoá tìm ảnh (EN): round boulder yellow lichen dry grass
image.alt.en: A round rock with yellow lichen in dry grass
image.alt.vi: Tảng đá tròn phủ địa y vàng giữa cỏ khô
hint.en: Which one lets no light through at all?
hint.vi: Vật nào không cho chút ánh sáng nào qua?
explanation_correct.en: Yes! A thick tree trunk blocks all light.
explanation_correct.vi: Đúng rồi! Thân cây to chặn hết ánh sáng.
explanation_wrong.en: The answer is the tree trunk. It blocks all light.
explanation_wrong.vi: Đáp án là thân cây. Thân cây chặn hết ánh sáng.
> Ba ảnh chụp mượn từ bài 4, `alt` chép đúng chỗ gốc. Hình câu hỏi app ẩn.
> dựa trên bài `vat-nao-cho-anh-sang-di-qua` (ô Opaque: vật chắn sáng không cho ánh sáng qua).

#### option w1_jelly
correct: false
feedback.en: We can see through a jellyfish. It is transparent.
feedback.vi: Ta nhìn xuyên qua được con sứa. Sứa trong suốt.
label.en: a jellyfish
label.vi: con sứa
image.brief: Dùng lại hình `explore_jelly` ở bài `anh-sang-bong-va-cau-vong/vat-nao-cho-anh-sang-di-qua`. Từ khoá tìm ảnh (EN): transparent jellyfish blue water moon jelly
image.alt.en: A see-through jellyfish in blue water
image.alt.vi: Con sứa trong suốt trong làn nước xanh

#### option w1_wing
correct: false
feedback.en: Light passes through these thin wings.
feedback.vi: Ánh sáng đi qua đôi cánh mỏng này.
label.en: a dragonfly wing
label.vi: cánh chuồn chuồn
image.brief: Dùng lại hình `tray_wing` ở bài `anh-sang-bong-va-cau-vong/vat-nao-cho-anh-sang-di-qua`. Từ khoá tìm ảnh (EN): dragonfly clear wings close up leaf behind
image.alt.en: A dragonfly with clear wings on a twig
image.alt.vi: Con chuồn chuồn cánh trong suốt đậu trên cành

#### option w1_trunk
correct: true
label.en: a tree trunk
label.vi: thân cây
image.brief: Dùng lại hình `tray_trunk` ở bài `anh-sang-bong-va-cau-vong/vat-nao-cho-anh-sang-di-qua`. Từ khoá tìm ảnh (EN): thick old tree trunk bark forest
image.alt.en: A thick old tree trunk in a forest
image.alt.vi: Thân cây cổ thụ to trong rừng

### w2
id: 8d136181-2d16-4ffa-9892-2a1dc8b773f8
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-song-the-nao/thi-nghiem-cay-thieu-mot-thu-thi-sao
prompt.en: A fair test changes only one thing.
prompt.vi: Thử nghiệm công bằng chỉ đổi một thứ.
image.brief: Dùng lại hình `explore_fair` ở bài `cay-song-the-nao/thi-nghiem-cay-thieu-mot-thu-thi-sao` (giấy cắt).
image.alt.en: Two matching bean plants, one in a dark box
image.alt.vi: Hai cây đậu giống nhau, một cây trong hộp tối
answer: true
hint.en: What was different about the two bean plants?
hint.vi: Hai cây đậu khác nhau ở điểm nào?
explanation_correct.en: Yes! Only the light was changed.
explanation_correct.vi: Đúng rồi! Chỉ có ánh sáng là được đổi.
explanation_wrong.en: It is true. We change one thing, then compare.
explanation_wrong.vi: Câu này đúng. Ta đổi một thứ, rồi so sánh.
feedback_false.en: Look: the plants match. Only one thing differs.
feedback_false.vi: Em nhìn: hai cây giống nhau. Chỉ khác một thứ.
> dựa trên bài `cay-song-the-nao/thi-nghiem-cay-thieu-mot-thu-thi-sao` (ô Fair test: đổi một thứ, giữ nguyên phần còn lại).

## Học

> Câu hỏi trục: How can we make a shadow bigger? · Làm sao để bóng to hơn?

> Bốn ô, từ ví dụ quen tới quy luật. Ô cuối "Closer to light" trả lời câu trục.
> - Chắn ánh sáng (ý chính một): cây keo và bóng trên thảo nguyên.
> - Bóng mây (ví dụ thêm): bóng mây trên đồi.
> - Đường viền (ý chính hai): bóng lạc đà trên cát.
> - Gần nguồn sáng (ý chính ba): giấy cắt, bướm đêm ở hai khoảng cách tới đèn pin.
> Ghép ý chính với ô: ý một ghép ô Blocking light; ý hai ghép ô Same shape; ý ba ghép ô Closer to light (đều nguyên câu). Nhờ dev chạy `validate --key-points`.

### explore
id: f8415cd0-d3f1-4da8-a9c5-ce18839980db
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_block
label.en: Blocking light
label.vi: Chắn ánh sáng
color: vang_hoe
sentence.en: A shadow forms when something blocks light.
sentence.vi: Bóng hình thành khi có vật chắn ánh sáng.
fact.en: Many animals rest in shadows to keep cool.
fact.vi: Nhiều con vật nghỉ trong bóng râm cho mát.
> [CẦN KIỂM] Chỗ bóng râm mát hơn chỗ nắng vì ánh nắng bị chắn. Nguồn (chưa mở): National Geographic Kids, "Animals and heat"; Encyclopaedia Britannica, "Shade" / "Thermoregulation".
image.brief: [ảnh, đã chọn 03/12] Một cây keo (acacia) đứng một mình giữa đồng khô dưới nắng, bóng vừa phải dưới tán, chụp ngang tầm; không người, không xe, không chữ. Lựa chọn `q1_block` và từ `shadow` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): lone acacia tree savanna shadow sunny
image.alt.en: A lone acacia tree and its shadow on dry land
image.alt.vi: Cây keo đứng một mình và bóng của nó trên đồng khô
examples.1.en: the tree blocks sunlight, so the ground is dark
examples.1.vi: cây chắn ánh nắng, nên mặt đất bên dưới tối
examples.2.en: with no light, there is nothing to block
examples.2.vi: không có ánh sáng thì không có gì để chắn
examples.3.en: opaque things make the darkest shadows
examples.3.vi: vật chắn sáng tạo ra bóng tối nhất

#### group explore_cloud
label.en: Cloud shadows
label.vi: Bóng mây
color: cham
sentence.en: Clouds block sunlight too, and cast shadows on hills.
sentence.vi: Mây cũng chắn ánh nắng và đổ bóng xuống đồi.
fact.en: Cloud shadows move as fast as the clouds above.
fact.vi: Bóng mây chạy nhanh đúng bằng đám mây trên trời.
> [CẦN KIỂM] Bóng mây di chuyển cùng tốc độ gió ở độ cao của mây. Nguồn (chưa mở): UK Met Office, "Clouds"; NOAA SciJinks, "What are clouds?", https://scijinks.gov/.
image.brief: [ảnh, đã chọn 03/12] Những mảng bóng mây tối loang lổ trên đồi nâu khô đầy nắng, chụp xa; không người, không nhà, không đường, không chữ. Hình câu q3 và từ `cast` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): cloud shadows on dry brown hills
image.alt.en: Dark cloud shadows on dry brown hills
image.alt.vi: Bóng mây tối trên đồi nâu khô
examples.1.en: when a cloud passes, the field goes dim
examples.1.vi: khi mây trôi qua, cánh đồng tối đi
examples.2.en: the shadow slides along with the cloud
examples.2.vi: bóng trượt theo đám mây
examples.3.en: thick clouds cast darker shadows
examples.3.vi: mây dày đổ bóng tối hơn

#### group explore_shape
label.en: Same shape
label.vi: Cùng hình dạng
color: nau_dat
sentence.en: A shadow has the same shape as the thing.
sentence.vi: Bóng có hình dạng giống như vật.
fact.en: Shadows are dark, even when the thing is colourful.
fact.vi: Bóng luôn tối, dù vật có nhiều màu sắc.
> [CẦN KIỂM] Bóng là nơi thiếu ánh sáng nên không mang màu của vật (ánh sáng xung quanh có thể làm bóng hơi xanh). Nguồn (chưa mở): Institute of Physics, "Shadows"; BBC Bitesize KS2 "Shadows".
image.brief: [ảnh] Đoàn lạc đà đi trên cát sa mạc lúc chiều, bóng lạc đà dài in rõ hình cổ, bướu, chân trên cát, chụp từ trên cao; không người cưỡi rõ mặt, không chữ. Nếu chỉ có ảnh có người cưỡi thì chọn ảnh người rất nhỏ, không làm chủ thể. Thẻ `q2_outline` và từ `outline` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): camel shadows on desert sand aerial
image.alt.en: Camels and their long shadows on the sand
image.alt.vi: Đàn lạc đà và những cái bóng dài trên cát
examples.1.en: we can tell a camel from its shadow
examples.1.vi: nhìn bóng là ta biết đó là lạc đà
examples.2.en: the edge of the shadow is its outline
examples.2.vi: mép của bóng chính là đường viền của nó
examples.3.en: we cannot see eyes or colours in it
examples.3.vi: trong bóng ta không thấy mắt hay màu sắc

#### group explore_closer
label.en: Closer to light
label.vi: Gần nguồn sáng
color: do_son
sentence.en: Closer to the light, a shadow grows bigger.
sentence.vi: Vật càng gần nguồn sáng, bóng càng to.
fact.en: Near the wall, a shadow's edges look sharper.
fact.vi: Khi vật sát vách, mép bóng trông sắc nét hơn.
> [CẦN KIỂM] Với nguồn sáng có kích thước, vật càng xa nguồn (gần màn) thì vùng nửa tối càng hẹp, mép bóng nét hơn. Nguồn (chưa mở): Institute of Physics, "Shadows: umbra and penumbra"; Physics Classroom, "Shadows". Không nói "penumbra" cho bé.
image.brief: [hình vẽ] Giấy cắt style E (SK-096), khung 4:3, chia hai nửa cùng cảnh: một đèn pin nằm trên tảng đá bên trái, chiếu một dải giấy vàng hoe tới vách hang bên phải. Nửa trên: bướm đêm nâu bay sát đèn pin, bóng bướm trên vách rất to. Nửa dưới: bướm đêm bay sát vách, bóng nhỏ cỡ con bướm. Không tay, không người, không chữ, không mũi tên, không số.
image.alt.en: A moth near a torch, then near the wall
image.alt.vi: Bướm đêm gần đèn pin, rồi gần vách hang
examples.1.en: what if a moth flies close to the light?
examples.1.vi: nếu bướm đêm bay sát nguồn sáng thì sao?
examples.2.en: its shadow on the wall is huge
examples.2.vi: bóng của nó trên vách rất to
examples.3.en: near the wall, its shadow is small
examples.3.vi: khi ở sát vách, bóng của nó nhỏ

### new_words
id: b8dfd874-7d70-4b7f-a2e1-b30482d7d260
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: shadow, outline, cast

## Chơi

> `arrange_board` `axis` "Small shadow → Big shadow". Bốn ô, ô một là ô mốc (bướm đêm đậu sát vách), ba thẻ bé đặt: bướm gần vách, bướm ở giữa, bướm sát đèn pin. Bậc 2 theo lộ trình: thẻ **không vẽ bóng**; bé phải suy cỡ bóng từ khoảng cách tới đèn pin (ý chính ba). Mọi thứ khác giữ nguyên (nối "đổi một thứ" của w2).
> Bốn thẻ giấy cắt cùng cảnh, vuông 1:1: đèn pin nằm trên tảng đá bên trái, vách hang bên phải, dải sáng vàng hoe. Không tay, không người.

### arrange
id: 3070bdd3-9062-48ad-acf8-61d6c6cc7a7f
type: arrange_board
version: 1
layout: axis
prompt.en: Order the moths from smallest shadow to biggest shadow.
prompt.vi: Em xếp các con bướm từ bóng nhỏ nhất tới bóng to nhất.
fixed: arrange_s1
axis.low.en: Small shadow
axis.low.vi: Bóng nhỏ
axis.high.en: Big shadow
axis.high.vi: Bóng to
messages.start.en: Look how far each moth is from the torch.
messages.start.vi: Em nhìn xem mỗi con bướm cách đèn pin bao xa.
messages.done.en: Great! Closer to the light, the shadow grows bigger.
messages.done.vi: Tuyệt! Càng gần nguồn sáng, bóng càng to.
> `prompt` chín từ; `start` chín từ; `done` chín từ. Chữ mới, **cần clip**.

#### slot arrange_s1
answer: arrange_wall

#### slot arrange_s2
answer: arrange_near_wall

#### slot arrange_s3
answer: arrange_middle

#### slot arrange_s4
answer: arrange_torch

#### card arrange_wall
label.en: On the wall
label.vi: Đậu trên vách
image.brief: [hình vẽ] Giấy cắt style E (SK-096), thẻ vuông 1:1, cảnh chung: đèn pin trên tảng đá bên trái, vách hang bên phải, dải sáng vàng hoe; con bướm đêm nâu đậu sát trên vách. **Không vẽ bóng.** Không tay, không chữ, không mũi tên, không số.
image.alt.en: A moth resting on the cave wall
image.alt.vi: Bướm đêm đậu sát trên vách hang
> Thẻ ô mốc, không cần `feedback`.

#### card arrange_torch
label.en: By the torch
label.vi: Sát đèn pin
feedback.en: This moth is closest to the light. Big or small?
feedback.vi: Con bướm này gần đèn nhất. Bóng to hay nhỏ?
image.brief: [hình vẽ] Giấy cắt style E (SK-096), thẻ vuông 1:1, cùng cảnh: bướm đêm bay sát ngay trước đèn pin, xa vách. **Không vẽ bóng.** Không tay, không chữ, không mũi tên, không số.
image.alt.en: A moth flying right by the torch
image.alt.vi: Bướm đêm bay sát đèn pin

#### card arrange_near_wall
label.en: Near the wall
label.vi: Gần vách
feedback.en: It is far from the torch. Is its shadow big?
feedback.vi: Nó ở xa đèn pin. Bóng có to không?
image.brief: [hình vẽ] Giấy cắt style E (SK-096), thẻ vuông 1:1, cùng cảnh: bướm đêm bay gần vách, cách vách một đoạn ngắn. **Không vẽ bóng.** Không tay, không chữ, không mũi tên, không số.
image.alt.en: A moth flying a little way from the wall
image.alt.vi: Bướm đêm bay cách vách một đoạn ngắn

#### card arrange_middle
label.en: Halfway
label.vi: Ở giữa
feedback.en: Halfway between. Bigger than near the wall?
feedback.vi: Ở khoảng giữa. Bóng to hơn khi gần vách không?
image.brief: [hình vẽ] Giấy cắt style E (SK-096), thẻ vuông 1:1, cùng cảnh: bướm đêm bay ở khoảng giữa đèn pin và vách. **Không vẽ bóng.** Không tay, không chữ, không mũi tên, không số.
image.alt.en: A moth halfway between the torch and wall
image.alt.vi: Bướm đêm ở khoảng giữa đèn pin và vách
> `feedback` không nói ô đúng.

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Năm format: `single_choice` (q1), `fill_blank_bank` (q2), `multi_choice` (q3, **một** đáp án đúng), `order_sequence` (q4), `true_false` (q5 Sai, q6 Sai lời Na).
> Kiểu hình: q4, q5 toàn giấy cắt; mọi câu khác toàn ảnh chụp.
> Ảnh hiện trong lượt không lặp: w1 bốn ảnh của bài 4 (`explore_opaque`, `explore_jelly`, `tray_wing`, `tray_trunk`), w2 `explore_fair`; q3 dùng `tray_tortoise`, `q3_ice`, `tray_mist` và lá ngược nắng (không trùng w1).

### q1
id: d45db26a-f03c-459c-aba7-2c7052d5d1e6
format: single_choice
version: 1
dok: 1
prompt.en: What makes a shadow?
prompt.vi: Thứ gì tạo ra bóng?
image.brief: Dùng lại hình `arrange_noon` ở bài `anh-sang-bong-va-cau-vong/can-anh-sang-de-nhin-thay`. Từ khoá tìm ảnh (EN): bright midday sun green field trees blue sky
image.alt.en: A bright green field under the midday sun
image.alt.vi: Cánh đồng xanh dưới nắng giữa trưa
hint.en: Think of the lone tree in the sun.
hint.vi: Em nghĩ tới cái cây đứng một mình dưới nắng.
explanation_correct.en: Yes! Something blocks the light, and a shadow forms.
explanation_correct.vi: Đúng rồi! Có vật chắn ánh sáng thì có bóng.
explanation_wrong.en: A shadow forms when something blocks light.
explanation_wrong.vi: Bóng hình thành khi có vật chắn ánh sáng.
> DOK 1: nhớ lại ý chính một. Hình câu hỏi app ẩn.
> dựa trên ô Blocking light (cây chắn nắng nên bóng tối; nước, gió không chắn được ánh sáng).

#### option q1_block
correct: true
label.en: something blocking light
label.vi: vật chắn ánh sáng
image.brief: Dùng lại hình `explore_block`. Từ khoá tìm ảnh (EN): lone acacia tree savanna shadow sunny
image.alt.en: A lone acacia tree and its shadow on dry land
image.alt.vi: Cây keo đứng một mình và bóng của nó trên đồng khô

#### option q1_water
correct: false
feedback.en: Puddles are wet, not shadows. Shadows need blocked light.
feedback.vi: Vũng nước thì ướt, không phải bóng. Bóng cần vật chắn sáng.
label.en: water on the ground
label.vi: nước trên mặt đất
image.brief: Dùng lại hình `tray_rain` ở bài `nuoc-doi-dang/nuoc-bay-hoi`. Từ khoá tìm ảnh (EN): raindrops puddle rings
image.alt.en: Raindrops falling into a puddle, making rings
image.alt.vi: Giọt mưa rơi xuống vũng nước thành những vòng tròn

#### option q1_wind
correct: false
feedback.en: Wind moves grass. It cannot block light.
feedback.vi: Gió làm cỏ lay động. Gió không chắn được ánh sáng.
label.en: the wind
label.vi: gió
image.brief: Dùng lại hình `tray_air` ở bài `cay-song-the-nao/la-lam-thuc-an-cho-cay`. Từ khoá tìm ảnh (EN): tall grass blowing in wind hillside
image.alt.en: Tall grass bending in the wind
image.alt.vi: Cỏ cao ngả rạp theo gió

### q2
id: 9c382ce6-e0b1-43f2-8959-43a46a17b046
format: fill_blank_bank
version: 3
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `arrange_starry` ở bài `anh-sang-bong-va-cau-vong/can-anh-sang-de-nhin-thay`. Từ khoá tìm ảnh (EN): starry night sky dark trees silhouette no moon
image.alt.en: Stars above dark trees on a moonless night
image.alt.vi: Sao trên hàng cây tối trong đêm không trăng
sentence.en: You draw along the edge of a shadow. That is its {1}.
sentence.vi: Em vẽ men theo mép của cái bóng. Đó là {1} của nó.
answers: q2_outline
hint.en: Think of the camels' long necks on the sand.
hint.vi: Em nghĩ tới những cái cổ dài của lạc đà trên cát.
explanation_correct.en: Yes! The edge of a shadow is its outline.
explanation_correct.vi: Đúng rồi! Mép của bóng là đường viền của nó.
explanation_wrong.en: The answer is outline. Colour and size are not the edge.
explanation_wrong.vi: Đáp án là đường viền. Màu sắc và kích thước không phải là mép bóng.
> Câu Từ mới (SK-047): ô trống là từ core `outline`. Ba thẻ cùng là danh từ. Hình câu hỏi app ẩn.
> dựa trên ô Same shape (ví dụ hai: "the edge of the shadow is its outline"; ví dụ ba: bóng không có màu). `version` 1 → 2 (SK-158): câu hỏi đổi từ "same {1} as the thing" sang "edge of a shadow is its {1}" vì ô ba nay tả hình dạng trước, đặt tên `outline` sau. Đáp án vẫn `q2_outline`, ba thẻ giữ.

#### bank q2_outline
label.en: outline
label.vi: đường viền
image.brief: Dùng lại hình `explore_shape`. Từ khoá tìm ảnh (EN): camel shadows on desert sand aerial
image.alt.en: Camels and their long shadows on the sand
image.alt.vi: Đàn lạc đà và những cái bóng dài trên cát

#### bank q2_colour
label.en: colour
label.vi: màu sắc
feedback.en: A red flower still has a dark shadow.
feedback.vi: Bông hoa đỏ vẫn có cái bóng tối.
image.brief: Dùng lại hình `q1_flower` ở bài `cay-song-the-nao/re-hut-nuoc`. Từ khoá tìm ảnh (EN): red flower green plant
image.alt.en: A red flower on a green plant
image.alt.vi: Bông hoa đỏ trên cây xanh

#### bank q2_size
label.en: size
label.vi: kích thước
feedback.en: Size is how big a shadow is, not its edge.
feedback.vi: Kích thước là bóng to hay nhỏ, không phải mép bóng.
image.brief: Dùng lại hình `explore_closer` (giấy cắt: bướm đêm gần đèn pin, bóng to; gần vách, bóng nhỏ; ô Closer to light dạy bóng to nhỏ đổi theo khoảng cách). Nếu `images check` báo vượt ba chỗ trong bài (và bài `06` mượn) thì vẽ một hình giấy cắt khác cùng ý: hai cái bóng cùng một vật, một to một nhỏ, không chữ. Từ khoá tìm ảnh (EN): small and large shadow of same object
image.alt.en: A moth near a torch, then near the wall
image.alt.vi: Bướm đêm gần đèn pin, rồi gần vách hang
> Thay thẻ "smell" (SK-168 B7, K11: bóng "có mùi" vô nghĩa, bé gạt được không cần học; câu hỏi nay chọn giữa mép/màu/kích thước của bóng, cùng loại). "Size" nối ô Closer to light (bóng to nhỏ theo khoảng cách); câu chính ô ghi "bigger" nên giải thích dùng "how big". Khoá cũ `q2_smell` (cáo đánh hơi) còn **bài 06 mượn** (`06` `q2_smell`, B8 cũng đổi): designer giữ khoá cho tới khi 06 xong. `version` 2 → 3.

### q3
id: 9540b3f0-b8c8-4649-9746-ce781d2b053d
format: multi_choice
version: 2
dok: 2
prompt.en: In the sun, which one makes the darkest shadow?
prompt.vi: Ngoài nắng, thứ nào tạo ra bóng tối nhất?
instruction.en: Pick the right answer or answers.
instruction.vi: Chọn đáp án đúng, có thể hơn một.
> version giữ (SK-168): chỉ đổi instruction (SK-166 `multi_choice_single_correct`).
image.brief: Dùng lại hình `explore_cloud`. Từ khoá tìm ảnh (EN): cloud shadows on dry brown hills
image.alt.en: Dark cloud shadows on dry brown hills
image.alt.vi: Bóng mây tối trên đồi nâu khô
hint.en: Which one blocks the most light?
hint.vi: Thứ nào chắn được nhiều ánh sáng nhất?
explanation_correct.en: Yes! The opaque shell blocks all the light.
explanation_correct.vi: Đúng rồi! Mai rùa chắn sáng, chặn hết ánh sáng.
explanation_wrong.en: Only the tortoise shell is opaque. It blocks all light.
explanation_wrong.vi: Chỉ có mai rùa là vật chắn sáng. Mai rùa chặn hết ánh sáng.
> DOK 2: nối bài 4 với bóng (vật chắn sáng cho bóng tối nhất, vật trong mờ cho bóng nhạt, vật trong suốt gần như không có bóng). **Một đáp án đúng.** Hình câu hỏi app ẩn.
> dựa trên ô Blocking light (ví dụ ba: "opaque things make the darkest shadows"; ví dụ một: vật chắn ánh nắng thì bóng tối). Ba gợi ý sai chỉ nói "not opaque", đúng chữ của ô. `hint` đổi để không lộ "no light through at all" (K4).

#### option q3_tortoise
correct: true
label.en: a tortoise shell
label.vi: mai rùa
image.brief: Dùng lại hình `tray_tortoise` ở bài `anh-sang-bong-va-cau-vong/vat-nao-cho-anh-sang-di-qua`. Từ khoá tìm ảnh (EN): tortoise walking on grass shell sunlight
image.alt.en: A tortoise with a thick shell on the grass
image.alt.vi: Con rùa có mai dày trên bãi cỏ

#### option q3_ice
correct: false
feedback.en: Clear ice is not opaque. Its shadow is very faint.
feedback.vi: Băng trong không phải vật chắn sáng. Bóng của nó rất nhạt.
label.en: a clear icicle
label.vi: cột băng trong
image.brief: Dùng lại hình `tray_icicle` ở bài `anh-sang-bong-va-cau-vong/vat-nao-cho-anh-sang-di-qua` (SK-168 B3: bài `02` đổi lựa chọn, chủ ảnh cột băng chuyển về bài `04`). Từ khoá tìm ảnh (EN): clear icicle hanging from branch sunlight
image.alt.en: A clear icicle sparkling in the sun
image.alt.vi: Cột băng trong suốt lấp lánh dưới nắng

#### option q3_leaf
correct: false
feedback.en: A thin leaf is not fully opaque. Its shadow is pale.
feedback.vi: Lá mỏng không chắn hết ánh sáng. Bóng của nó nhạt.
label.en: a thin leaf
label.vi: chiếc lá mỏng
image.brief: Dùng lại hình `explore_recall` ở bài `cay-song-the-nao/la-lam-thuc-an-cho-cay`. Từ khoá tìm ảnh (EN): backlit green leaf veins sunlight
image.alt.en: A green leaf with its veins lit by the sun
image.alt.vi: Chiếc lá xanh có gân lá sáng lên dưới nắng

#### option q3_fog
correct: false
feedback.en: Fog is not opaque. It makes no dark shadow.
feedback.vi: Sương mù không phải vật chắn sáng. Nó không tạo bóng tối rõ.
label.en: thick fog
label.vi: sương mù dày
image.brief: Dùng lại hình `tray_mist` ở bài `anh-sang-bong-va-cau-vong/vat-nao-cho-anh-sang-di-qua`. Từ khoá tìm ảnh (EN): foggy pine forest trees fading into mist
image.alt.en: Trees fading into thick fog in a forest
image.alt.vi: Hàng cây nhoè dần trong sương mù dày

### q4
id: af61e4ae-04f3-4b45-8ece-5b0ba0299d38
format: order_sequence
version: 1
dok: 2
prompt.en: A cloud drifts over a field. Put the pictures in order.
prompt.vi: Một đám mây trôi qua cánh đồng. Em xếp các hình theo thứ tự.
image.brief: [hình vẽ] Giấy cắt style E (SK-096), khung 4:3: một cánh đồng xanh rộng có một cái cây nhỏ ở giữa, trời xanh, Mặt Trời ở góc trên; chưa có mây. Không chữ, không mũi tên, không số.
image.alt.en: A sunny green field with a small tree
image.alt.vi: Cánh đồng xanh đầy nắng có một cái cây nhỏ
answer: q4_sunny, q4_cloud, q4_patch, q4_gone
hint.en: The cloud moves one way. Its shadow follows it.
hint.vi: Đám mây trôi về một phía. Bóng mây đi theo.
explanation_correct.en: Yes! The shadow slides along under the cloud.
explanation_correct.vi: Đúng rồi! Bóng trượt theo bên dưới đám mây.
explanation_wrong.en: The cloud comes, covers the tree, then moves away.
explanation_wrong.vi: Mây tới, che cái cây, rồi trôi đi.
> DOK 2: áp ý chính một vào vật đang chuyển động. Bốn thẻ dọc khoảng 0,72:1, cùng cảnh; mây trôi từ trái sang phải, bóng mây luôn ngay bên dưới đám mây, ngả đúng phía ngược Mặt Trời. Thẻ trong file không theo thứ tự đúng. Câu EN hai câu, sáu và năm từ.
> dựa trên ô Cloud shadows (ví dụ hai: "the shadow slides along with the cloud"; ví dụ một: mây tới thì cánh đồng tối).

#### item q4_patch
label.en: the shadow covers the tree
label.vi: bóng mây che cái cây
image.brief: [hình vẽ] Giấy cắt style E (SK-096), thẻ dọc khoảng 0,72:1, cùng cảnh: đám mây trắng ở ngay trên cái cây; bóng mây xanh sẫm phủ lên cái cây. Không chữ, không mũi tên, không số.
image.alt.en: A cloud above the tree, its shadow covering it
image.alt.vi: Mây ngay trên cái cây, bóng mây phủ lên cây

#### item q4_sunny
label.en: the cloud is far away
label.vi: mây còn ở xa
image.brief: [hình vẽ] Giấy cắt style E (SK-096), thẻ dọc khoảng 0,72:1, cùng cảnh: đám mây trắng ở mép trái, bóng mây ở mép trái đồng; cái cây đầy nắng. Không chữ, không mũi tên, không số.
image.alt.en: A cloud at the far left, the tree in sun
image.alt.vi: Mây ở mép trái, cái cây đầy nắng

#### item q4_gone
label.en: the cloud moves away
label.vi: mây trôi đi
image.brief: [hình vẽ] Giấy cắt style E (SK-096), thẻ dọc khoảng 0,72:1, cùng cảnh: đám mây trắng ở mép phải, bóng mây ở mép phải đồng; cái cây lại đầy nắng. Không chữ, không mũi tên, không số.
image.alt.en: A cloud far right, the tree sunny again
image.alt.vi: Mây ở mép phải, cái cây lại đầy nắng

#### item q4_cloud
label.en: the shadow comes closer
label.vi: bóng mây tới gần
image.brief: [hình vẽ] Giấy cắt style E (SK-096), thẻ dọc khoảng 0,72:1, cùng cảnh: đám mây trắng ở giữa bên trái, bóng mây sát bên trái cái cây. Không chữ, không mũi tên, không số.
image.alt.en: A cloud's shadow just left of the tree
image.alt.vi: Bóng mây ngay bên trái cái cây

### q5
id: d5dbd261-a1c5-4ff3-93c6-c690cd9a76eb
format: true_false
version: 1
dok: 2
prompt.en: A frog sits right by a torch. Its shadow is small.
prompt.vi: Con ếch ngồi sát đèn pin. Bóng của nó nhỏ.
image.brief: [hình vẽ] Giấy cắt style E (SK-096), khung 4:3, cùng bộ cảnh Chơi: đèn pin trên tảng đá bên trái chiếu dải sáng vàng hoe tới vách hang bên phải; một con ếch xanh ngồi trên tảng đá ngay sát trước đèn pin, quay lưng về đèn. **Không vẽ bóng.** Không tay, không chữ, không mũi tên, không số.
image.alt.en: A frog sitting right in front of a torch
image.alt.vi: Con ếch ngồi ngay trước đèn pin
answer: false
hint.en: Remember the moth right by the torch.
hint.vi: Em nhớ con bướm đêm sát đèn pin.
explanation_correct.en: Yes! Close to the light, its shadow is big.
explanation_correct.vi: Đúng rồi! Gần nguồn sáng thì bóng to.
explanation_wrong.en: It is not true. Near the light, shadows grow big.
explanation_wrong.vi: Câu này chưa đúng. Gần nguồn sáng thì bóng to ra.
feedback_true.en: Think of the moth game. Close means big or small?
feedback_true.vi: Em nghĩ tới trò bướm đêm. Gần thì to hay nhỏ?
> DOK 2: áp ý chính ba vào con vật khác. Đèn pin chiếu vào vách, ếch quay lưng về đèn (không chiếu vào mắt).
> dựa trên ô Closer to light (câu chính; ví dụ một, hai: bướm sát đèn thì bóng trên vách rất to). Đèn pin ở đây là hình của ô, chỉ ở bài 05.

### q6
id: 8675e979-427c-4575-aadc-5feec5ad14ca
format: true_false
version: 1
dok: 3
misconception: shadow_without_light
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Bats live in dark caves. They have shadows there, too.
statement.vi: Dơi sống trong hang tối. Ở đó dơi cũng có bóng.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Một đàn dơi treo ngược trên trần hang đá, chụp có ánh sáng dịu; không người, không đèn trong khung, không chữ. Từ khoá tìm ảnh (EN): bats hanging upside down cave ceiling colony
image.alt.en: Bats hanging upside down in a cave
image.alt.vi: Đàn dơi treo ngược trong hang
hint.en: What does a shadow need first?
hint.vi: Muốn có bóng thì trước hết cần gì?
explanation_correct.en: Shadows need light. No light means no shadow.
explanation_correct.vi: Bóng cần có ánh sáng. Không có ánh sáng thì không có bóng.
explanation_wrong.en: Na mixed it up. In total darkness, there are no shadows.
explanation_wrong.vi: Na nhầm rồi. Trong bóng tối hoàn toàn, không có bóng.
feedback_true.en: A shadow is blocked light. Is there light to block?
feedback_true.vi: Bóng là chỗ ánh sáng bị chắn. Có ánh sáng để chắn không?
> dựa trên ô Blocking light (ví dụ hai: "with no light, there is nothing to block"; câu chính: bóng hình thành khi vật chắn ánh sáng).
> DOK 3: bắt lỗi "bóng là thứ vật luôn mang theo". Lời Na hai câu, sáu và năm từ. `explanation_correct` đúng chữ `correction` của `shadow_without_light`. Ảnh chụp dơi cần có ánh sáng để chụp; brief không vẽ bóng dơi rõ để khỏi mâu thuẫn.

## Từ vựng

### shadow
id: 934a5ed7-4c1d-4bce-9b6e-a9ceb0f788d3
tier: core
term.en: shadow
term.vi: bóng
example.en: The tree makes a dark shadow.
example.vi: Cái cây tạo ra một cái bóng tối.
image.brief: Dùng lại hình `explore_block`. Từ khoá tìm ảnh (EN): lone acacia tree savanna shadow sunny
image.alt.en: A lone acacia tree and its shadow on dry land
image.alt.vi: Cây keo đứng một mình và bóng của nó trên đồng khô

### outline
id: e9c4f6af-a055-49d5-82cf-4a4459b75840
tier: core
term.en: outline
term.vi: đường viền
example.en: The shadow shows the camel's outline.
example.vi: Cái bóng cho thấy đường viền của con lạc đà.
image.brief: Dùng lại hình `explore_shape`. Từ khoá tìm ảnh (EN): camel shadows on desert sand aerial
image.alt.en: Camels and their long shadows on the sand
image.alt.vi: Đàn lạc đà và những cái bóng dài trên cát

### cast
id: f9087b5b-5914-40ee-8c1a-f266588a47b7
tier: core
term.en: cast
term.vi: đổ (bóng)
example.en: Clouds cast shadows on the hills.
example.vi: Mây đổ bóng xuống những ngọn đồi.
image.brief: Dùng lại hình `explore_cloud`. Từ khoá tìm ảnh (EN): cloud shadows on dry brown hills
image.alt.en: Dark cloud shadows on dry brown hills
image.alt.vi: Bóng mây tối trên đồi nâu khô

### shade
id: d26ad51b-0816-4234-a563-22d8912b9228
tier: extra
term.en: shade
term.vi: bóng râm
example.en: Cows rest in the shade of a tree.
example.vi: Đàn bò nghỉ trong bóng râm của cái cây.
image.brief: [ảnh] Mấy con bò nằm nghỉ dưới bóng râm một cây to giữa đồng cỏ nắng, chụp ngang tầm; không người, không chữ. Từ khoá tìm ảnh (EN): cows resting in shade under tree sunny pasture
image.alt.en: Cows resting in the shade of a tree
image.alt.vi: Đàn bò nằm nghỉ dưới bóng râm của cây

## Thưởng

### black_heron_card
id: ddbca916-df4f-4064-80ef-5422b330d72d
set: light_colour
rarity: common
name.en: Black heron
name.vi: Diệc đen
tag.en: Makes its own shade
tag.vi: Tự che bóng râm
fact.en: It spreads its wings like an umbrella to spot fish.
fact.vi: Nó xoè cánh như chiếc ô để dễ nhìn thấy cá.
image.brief: [ảnh] Một con diệc đen (Egretta ardesiaca) đứng trong nước nông, xoè cánh thành vòm như chiếc ô che xuống mặt nước, chụp ngang tầm; không người, không chữ. Thẻ vuông. Từ khoá tìm ảnh (EN): black heron canopy feeding umbrella wings Egretta ardesiaca
image.alt.en: A black heron making an umbrella with its wings
image.alt.vi: Con diệc đen xoè cánh thành chiếc ô
> [CẦN KIỂM] Diệc đen châu Phi xoè cánh tạo bóng râm để giảm loá trên mặt nước và có thể để dụ cá. Nguồn (chưa mở): Cornell Lab, "Birds of the World: Black Heron"; Encyclopaedia Britannica, "Heron".

## Ghi chú cho hoạ sĩ

- **Hình giấy cắt style E:** ô Học `explore_closer` (4:3, hai nửa); bốn thẻ Chơi vuông (bướm đêm ở bốn khoảng cách, **không vẽ bóng**); hình câu q4 và bốn thẻ `q4_*` (mây trôi qua đồng, bóng mây ngay bên dưới, mây trôi trái sang phải); hình câu q5 (ếch sát đèn pin, không vẽ bóng). Đèn pin luôn **nằm trên tảng đá**, không tay cầm, chiếu vào vách.
- **Ảnh mới cần tìm (bảy):** ô Học `explore_block` (cây keo giữa đồng khô), `explore_cloud` (bóng mây trên đồi nâu khô), `explore_shape` (bóng lạc đà); thẻ `q2_smell` (cáo đánh hơi; SK-168 B7 đổi thẻ q2 thành `q2_size` mượn `explore_closer`, giữ khoá `q2_smell` tới khi bài 06 xong B8); hình câu q6 (đàn dơi); từ `shade` (bò nghỉ dưới bóng cây); thẻ `black_heron_card`.
- **Ảnh mượn:** bài 4 `explore_opaque`, `explore_jelly`, `tray_wing`, `tray_trunk`, `tray_tortoise`, `tray_mist`, `tray_icicle` (SK-168: trước mượn `q3_ice` bài 2); bài 1 `arrange_noon`, `arrange_starry`; *Thí nghiệm: cây thiếu một thứ* `explore_fair`; *Nước bay hơi* `tray_rain`; *Lá làm thức ăn cho cây* `tray_air`, `explore_recall`; *Rễ hút nước* `q1_flower`.
- **Số chỗ dùng mỗi ảnh (tối đa ba):** `explore_block` ba (ô Học, lựa chọn q1, từ shadow); `explore_shape` ba (ô Học, thẻ q2, từ outline); `explore_cloud` ba (ô Học, hình câu q3 ẩn, từ cast). Mọi ảnh khác một chỗ.
- **Ảnh khó:** bóng lạc đà chụp từ trên cao (nhiều ảnh có người cưỡi; chọn ảnh người rất nhỏ hay thay bằng bóng hươu cao cổ); diệc đen xoè cánh (ảnh Commons có, xem giấy phép).
- **Đúng khoa học:** bóng ngả ngược phía Mặt Trời; bóng mây nằm ngay dưới mây theo hướng nắng; dơi trong ảnh có ánh sáng (ảnh chụp cần ánh sáng) nhưng câu nói về hang tối hoàn toàn.
- **Màu:** Học: Chắn ánh sáng `vang_hoe`, Bóng mây `cham`, Cùng đường viền `nau_dat`, Gần nguồn sáng `do_son`.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm, có `fact`), `word_list` (shadow, outline, cast).
  - Chơi: `arrange_board` `layout: axis`, bốn ô, ô mốc `arrange_s1`, ba thẻ bé đặt, thẻ giấy cắt. `axis.low` "Small shadow", `axis.high` "Big shadow". `thinking_tool: spectrum`.
  - Khởi động: w1 `single_choice` (trỏ bài 4), w2 `true_false` Đúng (giấy cắt).
  - Quiz: `single_choice` (q1, ba lựa chọn), `fill_blank_bank` (q2), `multi_choice` (q3, bốn lựa chọn, **một** đúng), `order_sequence` (q4, bốn thẻ), `true_false` (q5 Sai; q6 Sai, `speaker: na`, `misconception: shadow_without_light`). DOK 1, 1, 2, 2, 2, 3.
- **Màn Chơi, ví dụ để kiểm:** đặt Sát đèn pin ở ô hai → Kiểm tra → thẻ về kho, in `feedback` "This moth is closest to the light. Big or small?"; đặt lại đúng → `done`.
- **Giọng đọc:** nghe thử VI "đổ bóng", "bóng râm", "đường viền", "diệc đen", "đánh hơi"; EN "outline", "cast", "torch", "heron".
- **Từ EN có thể ngoài Starters/Movers:** shadow, outline, cast, shade, torch, moth, camel, heron, drift.
