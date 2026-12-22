---
id: 81d513cd-6c98-48e6-8262-90af1d046274
topic: bao-ve-thien-nhien
slug: luoi-thuc-an
order: 1
stage: opener
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Food webs
vi: Lưới thức ăn
> Khớp từng chữ danh mục (`content/syllabus.json`, key `living-things-and-the-environment`, bài 1).

## Mục tiêu
en: I can show how food chains make a food web.
vi: Em chỉ ra được các chuỗi thức ăn nối với nhau thành lưới thức ăn.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-098, ngày 03/12/2026. Mọi dòng `id:` để trống.
> Lesson Oak *simple-food-chains*, *producers-in-a-food-chain*, *consumers-in-a-food-chain*, *creating-food-chains*, *comparing-different-food-chains*, *presenting-food-chains* (chỉ lấy mục tiêu). Explorer *Chuỗi thức ăn* đã dạy chuỗi đơn (bài 2–4); bài này nhắc lại một ô rồi đào sâu: sinh vật sản xuất, sinh vật tiêu thụ, nhiều chuỗi nối thành lưới (bản rà 20/11 mục 8.1).
> Giọng: tò mò, không cảnh săn mồi chi tiết, không xác con vật. Con săn mồi chỉ chụp chân dung (sư tử gầm, cáo đứng).

## Ý chính
1.en: Plants and seaweeds make their own food. They are producers.
1.vi: Cây và rong biển tự làm ra thức ăn. Chúng là sinh vật sản xuất.
2.en: Animals eat plants or other animals. They are consumers.
2.vi: Con vật ăn cây hay ăn con vật khác. Chúng là sinh vật tiêu thụ.
3.en: Many food chains join together to make a food web.
3.vi: Nhiều chuỗi thức ăn nối với nhau thành một lưới thức ăn.
> Từ cụ thể (ai làm ra thức ăn, ai ăn) tới khái niệm chung (lưới). Bảy và ba; sáu và ba; mười từ.
> [CẦN KIỂM] Rong biển (tảo) không phải thực vật nhưng cũng quang hợp, là sinh vật sản xuất. Nguồn (chưa mở): National Geographic Education, "Food web"; NOAA Ocean Service, "What is kelp?".
> K1–K16 (SK-160, 10/12): bậc **sửa tại chỗ** (trước trượt K5 chưa có câu trục; K14 máy 5 vì `kelp` ở fact và `predator` ở bank q2; K10 bank q2 `predator`, q1 feedback ếch và cú nói điều ô Học chưa nói, q5 "đại bàng" chưa có ở ô; K15 fact răng thỏ không nối ý ô; K16 tag thẻ "a whole sea"; "must/phải" ở q3) → sau 0/16 (tự soát, chưa chạy máy). K14 dự kiến **3** (food web, producers, consumers; `kelp` đổi "seaweed", bỏ `predator` khỏi bank). Tự soát K3, K5, K8, K10, K13 đạt. Câu chính ≤ 10 từ; ví dụ ≤ 8; ≤ 3 ví dụ mỗi ô. Ví dụ: hươu cao cổ, ngựa vằn, sư tử (châu Phi), krill (Nam Cực), rong biển (Thái Bình Dương), cây lúa (châu Á), thỏ, cáo, cú, sồi (châu Âu, Bắc Mỹ).

## Khởi động

> Ba câu, DOK một, hai format (w1, w3 `true_false`; w2 `single_choice`). Bài này là bài thứ chín mươi hai của Discoverer.
> - w1 ôn *Tiếng vọng trong hang và trong núi* (hôm trước).
> - w2 ôn *Lá làm thức ăn cho cây* (hai mươi hai bài trước, rất xa): lá làm ra thức ăn, mở đường cho "sinh vật sản xuất".
> - w3 ôn *Sinh vật phù du* (ba mươi chín bài trước, rất xa): chuỗi thức ăn ở biển, mở đường cho lưới thức ăn.

### w1
id: 85037e3f-2485-49c1-b9d8-bf22a8eed048
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: am-thanh-quanh-ta/tieng-vong-trong-hang-va-trong-nui
prompt.en: Soft snow soaks up sound.
prompt.vi: Tuyết mềm hút bớt âm thanh.
image.brief: Dùng lại hình `explore_soft` ở bài `am-thanh-quanh-ta/tieng-vong-trong-hang-va-trong-nui`. Từ khoá tìm ảnh (EN): Denali first snow spruce forest
image.alt.en: Spruce trees covered in fresh snow
image.alt.vi: Rừng vân sam phủ tuyết mới
answer: true
hint.en: Remember the quiet, snowy forest.
hint.vi: Em nhớ khu rừng tuyết yên tĩnh.
explanation_correct.en: Yes! Soft snow soaks up sound, so echoes fade.
explanation_correct.vi: Đúng rồi! Tuyết mềm hút âm thanh, nên tiếng vọng mất dần.
explanation_wrong.en: It is true. Soft things soak up sound.
explanation_wrong.vi: Câu này đúng. Vật mềm hút bớt âm thanh.
feedback_false.en: Is a snowy forest loud or very quiet?
feedback_false.vi: Rừng tuyết ồn ào hay rất yên tĩnh?

### w2
id: ca141360-b8d9-4e26-aeb0-72cfa1edb2fd
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-song-the-nao/la-lam-thuc-an-cho-cay
prompt.en: What do green leaves make with sunlight?
prompt.vi: Lá xanh dùng ánh nắng để làm ra gì?
image.brief: Dùng lại hình `explore_sun` ở bài `cay-song-the-nao/la-lam-thuc-an-cho-cay`. Từ khoá tìm ảnh (EN): sunlight through green leaves canopy
image.alt.en: Green leaves glowing in bright sunlight
image.alt.vi: Lá xanh sáng lên dưới nắng
hint.en: Think of the sugar stored in fruit.
hint.vi: Em nghĩ tới đường cây cất trong quả.
explanation_correct.en: Yes! Leaves make food. Plants store some in fruit.
explanation_correct.vi: Đúng rồi! Lá làm ra thức ăn. Cây cất một phần trong quả.
explanation_wrong.en: The answer is food. Leaves make sugar for the plant.
explanation_wrong.vi: Đáp án là thức ăn. Lá làm ra đường cho cây.
> Ba ảnh mượn, `alt` chép đúng chỗ gốc. Hình câu hỏi app ẩn.

#### option w2_food
correct: true
label.en: food
label.vi: thức ăn
image.brief: Dùng lại hình `tray_makes` ở bài `cay-song-the-nao/la-lam-thuc-an-cho-cay`. Từ khoá tìm ảnh (EN): ripe mangoes hanging on tree leaves
image.alt.en: Ripe mangoes hanging among green leaves
image.alt.vi: Những quả xoài chín treo giữa lá xanh

#### option w2_stone
correct: false
feedback.en: Stones are not alive. Leaves cannot make them.
feedback.vi: Đá không phải vật sống. Lá không làm ra đá được.
label.en: stones
label.vi: đá
image.brief: Dùng lại hình `w1_stone` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): smooth pebble stone sand
image.alt.en: A smooth stone
image.alt.vi: Hòn đá cuội

#### option w2_rain
correct: false
feedback.en: Rain falls from clouds. Leaves drink it, not make it.
feedback.vi: Mưa rơi từ mây. Lá dùng nước mưa, không làm ra mưa.
label.en: rain
label.vi: mưa
image.brief: Dùng lại hình `q2_rain` ở bài `nuoc-doi-dang/nong-len-lanh-di`. Từ khoá tìm ảnh (EN): raindrops puddle rings
image.alt.en: Raindrops making rings on water
image.alt.vi: Giọt mưa rơi tạo vòng tròn trên mặt nước

### w3
id: 18676db2-f643-4233-8f92-39aba993a1f6
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: dai-duong/sinh-vat-phu-du
prompt.en: Many sea animals eat plankton, even the biggest whale.
prompt.vi: Nhiều con vật biển ăn sinh vật phù du, kể cả con cá voi to nhất.
image.brief: Dùng lại hình `explore_eaters` ở bài `dai-duong/sinh-vat-phu-du`. Từ khoá tìm ảnh (EN): blue whale surfacing aerial NOAA
image.alt.en: A huge blue whale at the top of the sea
image.alt.vi: Con cá voi xanh khổng lồ nổi trên mặt biển
answer: true
hint.en: Remember the tiny life drifting in the sea.
hint.vi: Em nhớ những sinh vật tí hon trôi trong biển.
explanation_correct.en: Yes! Tiny plankton feed fish, krill and huge whales.
explanation_correct.vi: Đúng rồi! Sinh vật phù du tí hon nuôi cá, tôm krill và cả cá voi khổng lồ.
explanation_wrong.en: It is true. Even blue whales eat tiny sea life.
explanation_wrong.vi: Câu này đúng. Đến cá voi xanh cũng ăn sinh vật biển tí hon.
feedback_false.en: What does the giant blue whale eat?
feedback_false.vi: Cá voi xanh khổng lồ ăn gì?
> Câu là ý chính ba của bài gốc (nguyên chữ). Mở đường cho ô Food web (tôm krill).

## Học

> Câu hỏi trục: How are food chains joined together? · Các chuỗi thức ăn nối với nhau thế nào?

> Bốn ô, từ chuỗi quen tới lưới. Ô cuối (Food web) trả lời câu trục. Câu hỏi dẫn ở ví dụ một ô Food web ("who hunts rabbits?").
> - Ô nhắc lại (Explorer *Chuỗi thức ăn*, G5: bé có thể chưa học): chuỗi cho biết ai ăn gì.
> - Sinh vật sản xuất (ý chính một): rừng tảo bẹ.
> - Sinh vật tiêu thụ (ý chính hai): hươu cao cổ ăn lá.
> - Lưới thức ăn (ý chính ba): hình giấy cắt, nhiều chuỗi nối nhau.
> Ghép ý chính với ô: ý một ghép ô Producers; ý hai ghép ô Consumers; ý ba ghép ô Food web (đều nguyên câu). Ô Who eats what chỉ chung "food" với ý một. Nhờ dev chạy `validate --key-points`.

### explore
id: 05c8e573-6156-4d10-962f-f6c447adf527
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_recall
label.en: Who eats what
label.vi: Ai ăn gì
color: cham
sentence.en: A food chain shows who eats what.
sentence.vi: Chuỗi thức ăn cho biết ai ăn gì.
fact.en: A rabbit nibbles grass many times a day.
fact.vi: Một con thỏ gặm cỏ nhiều lần mỗi ngày.
> [CẦN KIỂM] SK-160 (K15): fact đổi từ răng thỏ sang chuyện thỏ ăn cỏ để nối ý ô "ai ăn gì"; không số. Thỏ ăn cỏ là phần chính trong khẩu phần, gặm nhiều lần trong ngày. Nguồn (chưa mở): RSPCA, "Rabbit diet"; Encyclopaedia Britannica, "Rabbit".
image.brief: [ảnh] Một con thỏ hoang (thỏ châu Âu) đang gặm cỏ ngoài đồng, chụp ngang tầm, thấy rõ miệng chạm cỏ; không chuồng, không người, không tay, không chữ. Hình câu q1 (app ẩn) và hình câu q5 dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): wild rabbit eating grass meadow
image.alt.en: A wild rabbit nibbling grass in a field
image.alt.vi: Con thỏ hoang gặm cỏ ngoài đồng
examples.1.en: grass is eaten by a rabbit
examples.1.vi: cỏ bị thỏ ăn
examples.2.en: the rabbit is eaten by a fox
examples.2.vi: thỏ bị cáo ăn
examples.3.en: each chain starts with a plant
examples.3.vi: chuỗi nào cũng bắt đầu từ cây

#### group explore_producers
label.en: Producers
label.vi: Sinh vật sản xuất
color: vang_hoe
sentence.en: Plants and seaweeds make their own food. They are producers.
sentence.vi: Cây và rong biển tự làm ra thức ăn. Chúng là sinh vật sản xuất.
fact.en: Seaweed grows where sunlight reaches, so it can make food.
fact.vi: Rong biển mọc ở nơi có ánh nắng chiếu tới, nên nó tự làm ra thức ăn.
> version giữ (SK-168): chỉ đổi fact (D2) cho khớp ý ô "tự làm ra thức ăn"; fact cũ nói chiều cao rong biển, lệch ý ô.
> [CẦN KIỂM] SK-168 (D2): rong biển (tảo lớn) quang hợp nên chỉ sống ở vùng nước nông có ánh sáng tới được; câu nói gọn "mọc ở nơi nắng chiếu tới". Ghi chú cũ SK-160 (K14, bỏ "kelp" khỏi fact): tảo bẹ khổng lồ (Macrocystis pyrifera) dài tới khoảng bốn mươi lăm mét. Nguồn (chưa mở): NOAA Ocean Service, "What is kelp?", https://oceanservice.noaa.gov/facts/kelp.html; Monterey Bay Aquarium, "Giant kelp".
image.brief: [ảnh] Rừng tảo bẹ khổng lồ dưới biển, nắng rọi xuống qua các dải tảo vàng nâu đứng thẳng, chụp dưới nước, vài con cá nhỏ; không thợ lặn, không người, không chữ. Khác ảnh ô Học bài 3 (bài 3 là nhím biển giữa tảo). Giỏ `tray_producer` và thẻ từ `q2_producer` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): giant kelp forest underwater sunlight
image.alt.en: Tall seaweed under the sea with sunlight shining through
image.alt.vi: Rừng rong biển cao dưới biển, nắng rọi qua
examples.1.en: grass makes food from sunlight
examples.1.vi: cỏ làm ra thức ăn từ ánh nắng
examples.2.en: trees and rice plants are producers
examples.2.vi: cây gỗ và cây lúa là sinh vật sản xuất
examples.3.en: seaweed feeds many sea animals
examples.3.vi: rong biển nuôi nhiều con vật biển

#### group explore_consumers
label.en: Consumers
label.vi: Sinh vật tiêu thụ
color: do_son
sentence.en: Animals eat plants or other animals. They are consumers.
sentence.vi: Con vật ăn cây hay ăn con vật khác. Chúng là sinh vật tiêu thụ.
fact.en: A giraffe eats leaves, because it cannot make food.
fact.vi: Hươu cao cổ ăn lá cây, vì nó không tự làm ra thức ăn.
> version giữ (SK-168): chỉ đổi fact (D2) cho khớp ý ô "ăn cây hay ăn con vật khác"; fact cũ nói cái lưỡi, lệch ý ô.
> [CẦN KIỂM] SK-168 (D2): hươu cao cổ là loài ăn cây (lá, chồi), động vật không tự quang hợp. Ghi chú cũ: lưỡi hươu cao cổ dài, cuốn được lá cây keo có gai. Nguồn (chưa mở): San Diego Zoo Wildlife Alliance, "Giraffe", https://animals.sandiegozoo.org/animals/giraffe; Smithsonian's National Zoo, "Giraffe".
image.brief: [ảnh] Một con hươu cao cổ đang ăn lá trên ngọn cây keo ở đồng cỏ châu Phi, thấy rõ lưỡi hay miệng chạm lá, chụp ngang; không xe, không người, không chuồng, không chữ. Giỏ `tray_consumer` và thẻ từ `q2_consumer` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): giraffe eating acacia leaves tongue
image.alt.en: A giraffe eating leaves from a tall tree
image.alt.vi: Hươu cao cổ ăn lá trên cây cao
examples.1.en: a giraffe eats leaves
examples.1.vi: hươu cao cổ ăn lá
examples.2.en: zebras eat grass; lions hunt zebras
examples.2.vi: ngựa vằn ăn cỏ; sư tử săn ngựa vằn
examples.3.en: consumers cannot make their own food
examples.3.vi: sinh vật tiêu thụ không tự làm ra thức ăn

#### group explore_web
label.en: Food web
label.vi: Lưới thức ăn
color: gi_dong
sentence.en: Many food chains join together to make a food web.
sentence.vi: Nhiều chuỗi thức ăn nối với nhau thành một lưới thức ăn.
fact.en: In the Antarctic, many whales, seals and penguins eat krill.
fact.vi: Ở Nam Cực, nhiều loài cá voi, hải cẩu và chim cánh cụt ăn tôm krill.
> [CẦN KIỂM] Tôm krill Nam Cực là thức ăn chính của cá voi tấm sừng, hải cẩu ăn cua, chim cánh cụt Adélie. Nguồn (chưa mở): Australian Antarctic Division, "Krill: the powerhouse of the Southern Ocean"; NOAA Fisheries, "Antarctic krill".
image.brief: [hình vẽ] Giấy cắt style E (SK-098), khung Học dọc: một đồng cỏ có bìa rừng; ở dưới là cỏ, cây sồi, bụi quả mọng; ở giữa là thỏ, chuột, châu chấu, ếch; ở trên là cáo, cú. Các con vật nối với nhau bằng những dải giấy mảnh màu nhạt đan chéo như mạng nhện, **không đầu mũi tên**. Không chữ, không số, không cảnh đang ăn thịt. Từ `food_web` dùng lại (hai chỗ).
image.alt.en: Plants and animals joined by many thin paper strips
image.alt.vi: Cây và con vật nối với nhau bằng nhiều dải giấy mảnh
examples.1.en: who hunts rabbits? foxes, owls and eagles
examples.1.vi: ai săn thỏ? cáo, cú và đại bàng
examples.2.en: a fox eats mice and berries too
examples.2.vi: cáo còn ăn cả chuột và quả mọng
examples.3.en: the chains cross and make a web
examples.3.vi: các chuỗi đan nhau thành lưới

### new_words
id: 1b085e69-d140-41d1-9653-2d45a57a0dd0
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: food_web, producer, consumer

## Chơi

> Xếp vào hai giỏ (`sort_into_groups`): "Producer" · "Sinh vật sản xuất" và "Consumer" · "Sinh vật tiêu thụ". Sáu thẻ, ba và ba, toàn ảnh chụp. Bậc 1 theo lộ trình: một tiêu chí, ô Học làm mẫu cả hai giỏ.
> Thẻ khó: hải quỳ (trông như bông hoa nhưng là con vật bắt mồi), hoa súng (sống dưới nước nhưng là cây).
> Ảnh giỏ là ảnh ô Học (tảo bẹ, hươu cao cổ); không thẻ nào là tảo hay hươu.

### tray
id: e66057e2-623e-4ac2-a9be-924d45fc5204
type: sort_into_groups
version: 1
prompt.en: Does it make food or eat food?
prompt.vi: Sinh vật này tự làm thức ăn hay ăn thức ăn?
messages.start.en: Look at each one. Does it eat others?
messages.start.vi: Em nhìn từng sinh vật. Nó có ăn sinh vật khác không?
messages.done.en: Great! Producers make food. Consumers eat it.
messages.done.vi: Tuyệt! Sinh vật sản xuất làm ra thức ăn. Sinh vật tiêu thụ ăn thức ăn đó.
> `prompt` bảy từ; `start` bốn và bốn từ; `done` bảy từ. Chữ mới, **cần clip**.

#### group tray_producer
label.en: Producer
label.vi: Sinh vật sản xuất
color: vang_hoe
image.brief: Dùng lại hình `explore_producers`. Từ khoá tìm ảnh (EN): giant kelp forest underwater sunlight
image.alt.en: Tall seaweed under the sea with sunlight shining through
image.alt.vi: Rừng rong biển cao dưới biển, nắng rọi qua

#### group tray_consumer
label.en: Consumer
label.vi: Sinh vật tiêu thụ
color: do_son
image.brief: Dùng lại hình `explore_consumers`. Từ khoá tìm ảnh (EN): giraffe eating acacia leaves tongue
image.alt.en: A giraffe eating leaves from a tall tree
image.alt.vi: Hươu cao cổ ăn lá trên cây cao

#### item tray_grass
label.en: Grass
label.vi: Cỏ
group: tray_producer
feedback.en: Does grass eat anything? Think about sunlight.
feedback.vi: Cỏ có ăn gì không? Em nghĩ tới ánh nắng.
image.brief: [ảnh] Bãi cỏ xanh mọc dày ngoài đồng, chụp gần ngang mặt cỏ, trời nắng; không người, không con vật, không hàng rào, không chữ. Hình câu hỏi q2 bài này, bài *Săn mồi và cân bằng tự nhiên*, *Khi một loài biến mất* dùng lại. Gốc chuyển từ món kệ `tray_grass` bài `dai-duong/sinh-vat-phu-du` (SK-117, 05/12: khay đó đã bỏ); cùng khoá `tray_grass`, designer chuyển mục chọn ảnh sang bài này. Từ khoá tìm ảnh (EN): green grass meadow close up sunny
image.alt.en: Thick green grass in the sun
image.alt.vi: Cỏ xanh mọc dày dưới nắng

#### item tray_lily
label.en: Water lily
label.vi: Hoa súng
group: tray_producer
feedback.en: Its flat leaves lie in the sun. What do leaves make?
feedback.vi: Lá súng nằm phơi nắng. Lá làm ra gì?
image.brief: [ảnh] Hoa súng nở trên mặt ao giữa những lá tròn phẳng, chụp ngang tầm hay hơi cao; không ếch, không người, không thuyền, không chữ. Thẻ vuông 1:1. Bài 2 câu w1 dùng lại. Từ khoá tìm ảnh (EN): water lily flower pond leaves
image.alt.en: A water lily flower among round, flat leaves
image.alt.vi: Bông hoa súng giữa những lá tròn, phẳng

#### item tray_oak
label.en: Oak tree
label.vi: Cây sồi
group: tray_producer
feedback.en: Where does a big tree get its food?
feedback.vi: Một cây lớn lấy thức ăn từ đâu?
image.brief: [ảnh] Một cây sồi lớn đứng một mình giữa đồng cỏ mùa hè, tán lá xanh rộng, chụp từ xa thấy cả cây; không người, không hàng rào, không chữ. Thẻ vuông 1:1. Hình câu q4 (app ẩn) và từ `producer` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): lone oak tree summer meadow
image.alt.en: A big oak tree standing in a green meadow
image.alt.vi: Cây sồi lớn đứng giữa đồng cỏ xanh

#### item tray_anemone
label.en: Sea anemone
label.vi: Hải quỳ
group: tray_consumer
feedback.en: It looks like a flower. What do its arms grab?
feedback.vi: Nó trông như bông hoa. Những xúc tu của nó tóm lấy gì?
image.brief: [ảnh] Một con hải quỳ màu sặc sỡ dưới nước, xúc tu xoè ra như cánh hoa, chụp gần; không cá hề (để bé không nhìn con cá), không tay, không thợ lặn, không chữ. Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): sea anemone tentacles underwater close
image.alt.en: A sea anemone with its arms spread out
image.alt.vi: Con hải quỳ xoè các xúc tu

#### item tray_caterpillar
label.en: Caterpillar
label.vi: Sâu bướm
group: tray_consumer
feedback.en: Look at the leaf. Who is munching it?
feedback.vi: Em nhìn chiếc lá. Ai đang gặm nó?
image.brief: [ảnh] Một con sâu bướm đang gặm mép lá xanh, thấy rõ lá bị khuyết, chụp gần; không tay, không chữ. Thẻ vuông 1:1. Bài 2 câu w1 và từ `consumer` dùng lại. Từ khoá tìm ảnh (EN): caterpillar eating leaf close up
image.alt.en: A caterpillar eating the edge of a leaf
image.alt.vi: Con sâu bướm gặm mép lá

#### item tray_heron
label.en: Heron
label.vi: Con diệc
group: tray_consumer
feedback.en: What does a heron wait for in the water?
feedback.vi: Con diệc đứng chờ gì dưới nước?
image.brief: [ảnh] Một con diệc xám đứng trong nước nông ven hồ, cổ vươn, đang rình (không ngậm cá), chụp ngang; không người, không chữ. Thẻ vuông 1:1. Bài 2 câu w1 dùng lại. Từ khoá tìm ảnh (EN): grey heron standing shallow water
image.alt.en: A grey heron standing in shallow water
image.alt.vi: Con diệc xám đứng trong nước nông
> `feedback` mọi thẻ tối đa mười từ, không gọi tên giỏ.

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Năm format: `single_choice` (q1), `fill_blank_bank` (q2), `multi_choice` (q3, **hai** đáp án đúng), `order_sequence` (q4, ba ảnh chụp), `true_false` (q5 Đúng, q6 Sai lời Na).
> Ảnh hiện trong lượt không lặp: w1 `explore_soft` (#13/7); w2 ba ảnh; w3 `explore_eaters`; q1 ba ảnh; q2 ba thẻ; q3 bốn ảnh; q4 ba ảnh; q5 `explore_recall`; q6 `q6` (ảnh cáo đỏ).

### q1
id: 9c00c17c-1fda-42d0-b470-20ad42218962
format: single_choice
version: 1
dok: 1
prompt.en: Which one makes its own food?
prompt.vi: Sinh vật nào tự làm ra thức ăn?
image.brief: Dùng lại hình `q1_sunflower` (hình câu hỏi ẩn; trước là `explore_recall`, đổi để `explore_recall` chỉ hiện một lần trong lượt Quiz, ở q5). Từ khoá tìm ảnh (EN): sunflower plant field blue sky
image.alt.en: A tall sunflower under a blue sky
image.alt.vi: Cây hướng dương cao dưới trời xanh
hint.en: Think of grass in the sun.
hint.vi: Em nghĩ tới cỏ dưới nắng.
explanation_correct.en: Yes! Sunflowers use sunlight to make their own food.
explanation_correct.vi: Đúng rồi! Hoa hướng dương dùng ánh nắng để tự làm thức ăn.
explanation_wrong.en: The answer is the sunflower. Plants are producers.
explanation_wrong.vi: Đáp án là cây hướng dương. Cây là sinh vật sản xuất.
> DOK 1: nhớ ý chính một. Hình câu hỏi app ẩn.
> dựa trên ô Producers (cây tự làm ra thức ăn) và ô Consumers (con vật ăn cây hay con vật khác).

#### option q1_sunflower
correct: true
label.en: a sunflower
label.vi: cây hướng dương
image.brief: [ảnh] Một cây hướng dương nở to giữa ruộng, mặt hoa hướng về nắng, trời xanh, chụp ngang; không người, không ong to che hoa, không chữ. Từ khoá tìm ảnh (EN): sunflower plant field blue sky
image.alt.en: A tall sunflower under a blue sky
image.alt.vi: Cây hướng dương cao dưới trời xanh

#### option q1_frog
correct: false
feedback.en: A frog eats other animals for food.
feedback.vi: Ếch ăn con vật khác để lấy thức ăn.
label.en: a frog
label.vi: con ếch
image.brief: Dùng lại hình `explore_animal` ở bài `am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong`. Từ khoá tìm ảnh (EN): marsh frog calling vocal sacs inflated
image.alt.en: A frog calling with its throat sacs puffed up
image.alt.vi: Con ếch đang kêu, túi kêu phồng to

#### option q1_owl
correct: false
feedback.en: An owl eats other animals for food.
feedback.vi: Cú ăn con vật khác để lấy thức ăn.
label.en: an owl
label.vi: con cú
image.brief: Dùng lại hình `q3_owl` ở bài `am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong`. Từ khoá tìm ảnh (EN): barn owl flying over bushes
image.alt.en: A barn owl flying low over bushes
image.alt.vi: Cú lợn bay thấp trên bụi cây

### q2
id: 0d830a56-1009-4ba1-be14-70fc6ea2244b
format: fill_blank_bank
version: 3
> `version` 1 → 2 (SK-160 vòng 1): thẻ sai `q2_predator` (con săn mồi, từ của bài 2, K10 và K14) thay bằng `q2_chain` (chuỗi thức ăn, ô Who eats what).
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `tray_grass`. Từ khoá tìm ảnh (EN): green grass meadow close up sunny
image.alt.en: Thick green grass in the sun
image.alt.vi: Cỏ xanh mọc dày dưới nắng
sentence.en: Seaweed uses sunlight to make food. It is a {1}.
sentence.vi: Rong biển dùng ánh nắng làm ra thức ăn. Nó là một {1}.
answers: q2_producer
hint.en: Does it eat others, or make its own food?
hint.vi: Nó đi ăn hay tự làm ra thức ăn?
explanation_correct.en: Yes! Producers like seaweed start many food chains.
explanation_correct.vi: Đúng rồi! Sinh vật sản xuất như rong biển mở đầu nhiều chuỗi thức ăn.
explanation_wrong.en: The answer is producer. Producers make their own food.
explanation_wrong.vi: Đáp án là sinh vật sản xuất. Sinh vật sản xuất tự làm ra thức ăn.
> Câu Từ mới (SK-047): ô trống là từ core `producer`. Câu không chứa gốc từ của đáp án. Ba thẻ cùng là danh từ số ít. Hình câu hỏi app ẩn.
> dựa trên ô Producers (cây tự làm ra thức ăn) và ô Who eats what (chuỗi thức ăn).

#### bank q2_producer
label.en: producer
label.vi: sinh vật sản xuất
image.brief: Dùng lại hình `explore_producers`. Từ khoá tìm ảnh (EN): giant kelp forest underwater sunlight
image.alt.en: Tall seaweed under the sea with sunlight shining through
image.alt.vi: Rừng rong biển cao dưới biển, nắng rọi qua

#### bank q2_consumer
label.en: consumer
label.vi: sinh vật tiêu thụ
feedback.en: A consumer eats other living things.
feedback.vi: Sinh vật tiêu thụ ăn sinh vật khác.
image.brief: Dùng lại hình `explore_consumers`. Từ khoá tìm ảnh (EN): giraffe eating acacia leaves tongue
image.alt.en: A giraffe eating leaves from a tall tree
image.alt.vi: Hươu cao cổ ăn lá trên cây cao

#### bank q2_chain
label.en: food chain
label.vi: chuỗi thức ăn
feedback.en: A food chain has many living things, not one.
feedback.vi: Chuỗi thức ăn có nhiều sinh vật, không phải một.
image.brief: Dùng lại hình `explore_web` (giấy cắt dải nối cây và thú). Thay hình sói `tray_wolf` mượn của #13/1; SK-160 A3: trước trỏ `explore_recall`, đổi vì `explore_recall` đã là hình câu q5 trong cùng lượt Quiz (luật 11).
image.alt.en: Plants and animals joined by many thin paper strips
image.alt.vi: Cây và con vật nối với nhau bằng nhiều dải giấy mảnh

### q3
id: f1d1573b-d158-43cb-8ab8-50b6bbee8b08
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these are consumers?
prompt.vi: Những sinh vật nào là sinh vật tiêu thụ?
instruction.en: Pick the right answer or answers.
instruction.vi: Chọn đáp án đúng, có thể hơn một.
image.brief: Dùng lại hình `tray_heron`. Từ khoá tìm ảnh (EN): grey heron standing shallow water
image.alt.en: A grey heron standing in shallow water
image.alt.vi: Con diệc xám đứng trong nước nông
hint.en: Look for living things that need to find food.
hint.vi: Em tìm những sinh vật cần đi tìm thức ăn.
explanation_correct.en: Yes! Ladybirds and whale sharks eat other living things.
explanation_correct.vi: Đúng rồi! Bọ rùa và cá mập voi ăn sinh vật khác.
explanation_wrong.en: The ladybird and the whale shark. They eat to live.
explanation_wrong.vi: Đáp án là bọ rùa và cá mập voi. Chúng cần ăn để sống.
> DOK 2: áp ý chính hai vào sinh vật mới, ở đất liền và ở biển. **Hai đáp án đúng**, khác hẳn nhau (con bọ nhỏ trên lá, con cá khổng lồ dưới biển). Hình câu hỏi app ẩn.
> dựa trên ô Consumers (con vật ăn cây hay ăn con vật khác).
> [CẦN KIỂM] Cá mập voi lọc sinh vật phù du và cá nhỏ để ăn. Nguồn (chưa mở): NOAA Fisheries, "Whale shark"; Australian Institute of Marine Science, "Whale sharks".

#### option q3_ladybird
correct: true
label.en: a ladybird
label.vi: con bọ rùa
image.brief: [ảnh] Một con bọ rùa đỏ chấm đen bò trên lá xanh, chụp cận; không tay, không chữ. Khác ảnh ô Học bài 2 (bài 2 là bọ rùa đang ăn rệp). Từ khoá tìm ảnh (EN): ladybird red black spots on green leaf
image.alt.en: A red ladybird with black spots on a leaf
image.alt.vi: Con bọ rùa đỏ chấm đen trên lá

#### option q3_whaleshark
correct: true
label.en: a whale shark
label.vi: cá mập voi
image.brief: [ảnh] Một con cá mập voi bơi gần mặt nước, thấy rõ thân có chấm trắng, chụp dưới nước (NOAA hay CC BY); không thợ lặn, không người, không thuyền, không chữ. Từ khoá tìm ảnh (EN): whale shark swimming underwater spots
image.alt.en: A spotted whale shark swimming in blue water
image.alt.vi: Cá mập voi có chấm bơi trong nước xanh

#### option q3_moss
correct: false
feedback.en: Moss is green. It makes food from sunlight.
feedback.vi: Rêu màu xanh. Rêu làm ra thức ăn từ ánh nắng.
label.en: moss
label.vi: rêu
image.brief: Dùng lại hình `explore_moss` ở bài `cay-song-the-nao/re-hut-nuoc`. Từ khoá tìm ảnh (EN): soft green moss cushion on rock
image.alt.en: A soft green cushion of moss on a rock
image.alt.vi: Đệm rêu xanh mềm trên hòn đá

#### option q3_bamboo
correct: false
feedback.en: Bamboo grows tall using sunlight, water and air.
feedback.vi: Tre lớn cao nhờ ánh nắng, nước và không khí.
label.en: bamboo
label.vi: cây tre
image.brief: Dùng lại hình `arrange_stem` ở bài `cay-song-the-nao/nuoc-di-trong-than-cay`. Từ khoá tìm ảnh (EN): green bamboo stem close up
image.alt.en: A straight green bamboo stem
image.alt.vi: Thân tre xanh thẳng

### q4
id: 54b417bd-175e-4b82-aa93-7019d490d454
format: order_sequence
version: 1
dok: 2
prompt.en: Put this grassland food chain in order.
prompt.vi: Em xếp chuỗi thức ăn ở đồng cỏ này theo thứ tự.
image.brief: Dùng lại hình `tray_oak`. Từ khoá tìm ảnh (EN): lone oak tree summer meadow
image.alt.en: A big oak tree standing in a green meadow
image.alt.vi: Cây sồi lớn đứng giữa đồng cỏ xanh
answer: q4_grass, q4_zebra, q4_lion
hint.en: Start with the one that makes food.
hint.vi: Em bắt đầu từ sinh vật tự làm ra thức ăn.
explanation_correct.en: Yes! Grass feeds the zebra. The zebra feeds the lion.
explanation_correct.vi: Đúng rồi! Cỏ nuôi ngựa vằn. Ngựa vằn là mồi của sư tử.
explanation_wrong.en: Grass first, then the zebra, then the lion.
explanation_wrong.vi: Cỏ trước, rồi ngựa vằn, rồi sư tử.
> DOK 2: dựng một chuỗi ở nơi mới, bắt đầu từ sinh vật sản xuất. Ba ảnh chụp đồng cỏ cùng kiểu. Thẻ trong file không theo thứ tự đúng (app xáo). Hình câu hỏi app ẩn. Kiểm trùng Chơi: Chơi phân giỏ, không xếp chuỗi.
> dựa trên ô Who eats what (chuỗi cho biết ai ăn gì, chuỗi nào cũng bắt đầu từ cây) và ô Producers (cỏ là sinh vật sản xuất).

#### item q4_lion
label.en: Lion
label.vi: Sư tử
image.brief: Dùng lại hình `tray_lion` ở bài `am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong`. Từ khoá tìm ảnh (EN): male lion roaring savanna
image.alt.en: A lion roaring on dry grass
image.alt.vi: Sư tử gầm trên đồng cỏ khô

#### item q4_grass
label.en: Dry grass
label.vi: Cỏ khô
image.brief: [ảnh] Đồng cỏ cao vàng ở xavan châu Phi, vài cây keo xa xa, chụp ngang; không con vật, không xe, không người, không chữ. Thẻ dọc khoảng 0,72:1. Từ `grassland` dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): savanna tall golden grass acacia
image.alt.en: Tall golden grass on a wide savanna
image.alt.vi: Cỏ vàng cao trên đồng cỏ xavan rộng

#### item q4_zebra
label.en: Zebra
label.vi: Ngựa vằn
image.brief: [ảnh] Một con ngựa vằn cúi gặm cỏ trên đồng cỏ, chụp ngang; không xe, không người, không chữ. Thẻ dọc khoảng 0,72:1. Từ khoá tìm ảnh (EN): zebra grazing savanna side view
image.alt.en: A zebra grazing on the savanna
image.alt.vi: Con ngựa vằn gặm cỏ trên đồng cỏ

### q5
id: 8b59dac4-10e6-4d8f-96d2-aa2b405eb897
format: true_false
version: 1
dok: 2
prompt.en: A rabbit can be part of many food chains.
prompt.vi: Một con thỏ có thể nằm trong nhiều chuỗi thức ăn.
image.brief: Dùng lại hình `explore_recall`. Từ khoá tìm ảnh (EN): wild rabbit eating grass meadow
image.alt.en: A wild rabbit nibbling grass in a field
image.alt.vi: Con thỏ hoang gặm cỏ ngoài đồng
answer: true
hint.en: Think of who comes near a rabbit.
hint.vi: Em nghĩ xem ai đến gần con thỏ.
explanation_correct.en: Yes! Foxes, owls and eagles all hunt rabbits.
explanation_correct.vi: Đúng rồi! Cáo, cú và đại bàng đều săn thỏ.
explanation_wrong.en: It is true. Many chains pass through the rabbit.
explanation_wrong.vi: Câu này đúng. Nhiều chuỗi thức ăn đi qua con thỏ.
feedback_false.en: Who hunts rabbits? Is it only one animal?
feedback_false.vi: Ai săn thỏ? Chỉ có một con vật thôi sao?
> DOK 2: áp ý chính ba (một con vật ở chỗ nhiều chuỗi gặp nhau).
> dựa trên ô Food web (ai săn thỏ: cáo, cú, đại bàng).

### q6
id: 03fdd4d7-e330-4d0a-b7ff-c62d92ae7019
format: true_false
version: 1
dok: 3
misconception: one_food_only
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: There are no rabbits today. So this fox stays hungry.
statement.vi: Hôm nay không có thỏ. Vậy con cáo này nhịn đói rồi.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Một con cáo đỏ đứng trên đồng cỏ hay bìa rừng, nhìn về phía máy ảnh, chụp ngang; không con mồi trong miệng, không người, không chữ. Từ khoá tìm ảnh (EN): red fox standing meadow
image.alt.en: A red fox standing in a meadow
image.alt.vi: Con cáo đỏ đứng giữa đồng cỏ
hint.en: Think of all the paths in a food web.
hint.vi: Em nghĩ tới mọi đường nối trong lưới thức ăn.
explanation_correct.en: Most animals eat many kinds of food.
explanation_correct.vi: Phần lớn con vật ăn nhiều loại thức ăn.
explanation_wrong.en: Na mixed it up. Foxes also eat mice and berries.
explanation_wrong.vi: Na nhầm rồi. Cáo còn ăn chuột và quả mọng.
feedback_true.en: Could a hungry fox also find mice or berries?
feedback_true.vi: Một con cáo đói có thể tìm chuột hay quả mọng không?
> DOK 3: bắt lỗi "một con vật chỉ ăn một món". Lời Na hai câu, ba và bốn từ. `explanation_correct` đúng chữ `correction` của `one_food_only`.
> dựa trên ô Food web (cáo còn ăn chuột và quả mọng).
> [CẦN KIỂM] Cáo đỏ ăn tạp: thỏ, chuột, chim, côn trùng, quả mọng. Nguồn (chưa mở): Encyclopaedia Britannica, "Red fox"; The Wildlife Trusts, "Red fox".

## Từ vựng

### food_web
id: 29569127-f45d-4bbc-acd5-6e937da6c079
tier: core
term.en: food web
term.vi: lưới thức ăn
example.en: A food web shows many chains joined together.
example.vi: Lưới thức ăn cho thấy nhiều chuỗi nối với nhau.
image.brief: Dùng lại hình `explore_web`.
image.alt.en: Plants and animals joined by many thin paper strips
image.alt.vi: Cây và con vật nối với nhau bằng nhiều dải giấy mảnh

### producer
id: cc2f28e0-4c18-4ad1-80cf-0511d7c3d224
tier: core
term.en: producer
term.vi: sinh vật sản xuất
example.en: An oak tree is a producer.
example.vi: Cây sồi là một sinh vật sản xuất.
image.brief: Dùng lại hình `tray_oak`. Từ khoá tìm ảnh (EN): lone oak tree summer meadow
image.alt.en: A big oak tree standing in a green meadow
image.alt.vi: Cây sồi lớn đứng giữa đồng cỏ xanh

### consumer
id: 8cf6164f-6c67-42e1-a6f4-becd46012ffc
tier: core
term.en: consumer
term.vi: sinh vật tiêu thụ
example.en: A caterpillar is a consumer. It eats leaves.
example.vi: Sâu bướm là sinh vật tiêu thụ. Nó ăn lá.
image.brief: Dùng lại hình `tray_caterpillar`. Từ khoá tìm ảnh (EN): caterpillar eating leaf close up
image.alt.en: A caterpillar eating the edge of a leaf
image.alt.vi: Con sâu bướm gặm mép lá

### grassland
id: dd17fd15-35a1-4ada-a304-c9a6f74a2748
tier: extra
term.en: grassland
term.vi: đồng cỏ
example.en: Zebras and lions live on the grassland.
example.vi: Ngựa vằn và sư tử sống trên đồng cỏ.
image.brief: Dùng lại hình `q4_grass`. Từ khoá tìm ảnh (EN): savanna tall golden grass acacia
image.alt.en: Tall golden grass on a wide savanna
image.alt.vi: Cỏ vàng cao trên đồng cỏ xavan rộng
> Không lấy "food chain" (từ `core` *Sinh vật phù du*, Explorer *Chuỗi thức ăn là gì?*) làm từ mới lần hai.

## Thưởng

### krill_card
id: 19101d4f-d60b-409f-a9ed-749e105f872d
set: nature_keepers
rarity: common
name.en: Krill
name.vi: Tôm krill
tag.en: Tiny food for many sea animals
tag.vi: Món ăn nhỏ nuôi nhiều con vật biển
fact.en: Krill can glow with tiny lights on their bodies.
fact.vi: Tôm krill có thể phát sáng nhờ những đốm sáng nhỏ trên thân.
image.brief: [ảnh] Một con tôm krill Nam Cực chụp cận dưới nước, thân hồng trong suốt, thấy mắt đen và chân; ảnh NOAA, cơ quan Nam Cực Úc hay CC BY (loại CC BY-SA); không tay, không thước, không chữ. Thẻ vuông. Khác ảnh đàn tôm `q1_food` của *Cá voi và rùa biển đi xa*. Từ khoá tìm ảnh (EN): Antarctic krill close up underwater
image.alt.en: A see-through pink krill up close
image.alt.vi: Con tôm krill hồng trong suốt chụp gần
> [CẦN KIỂM] Tôm krill có cơ quan phát sáng (photophore) trên thân. Nguồn (chưa mở): Australian Antarctic Division, "Krill biology"; NOAA Fisheries, "Antarctic krill". Tên VI "tôm krill" là tên hay gặp, [CẦN KIỂM] tên quen dùng.

## Ghi chú cho hoạ sĩ

- **Hình giấy cắt style E (một):** ô Học `explore_web`: đồng cỏ và bìa rừng, cây ở dưới, con ăn cây ở giữa, cáo và cú ở trên, nối bằng nhiều dải giấy mảnh đan chéo. **Không mũi tên, không chữ, không số**, không cảnh đang ăn thịt. Dải giấy không có đầu nhọn: lưới cho thấy "ai nối với ai", chiều ăn để bài 2, 3 nói bằng lời.
- **Ảnh mới cần tìm (mười lăm):** ô Học `explore_recall` (thỏ gặm cỏ), `explore_producers` (rừng tảo bẹ), `explore_consumers` (hươu cao cổ ăn lá); thẻ Chơi `tray_lily`, `tray_oak`, `tray_anemone`, `tray_caterpillar`, `tray_heron`; lựa chọn `q1_sunflower`, `q3_ladybird`, `q3_whaleshark`; thẻ `q4_grass`, `q4_zebra`; hình câu `q6` (cáo đỏ); thẻ `krill_card`.
- **Ảnh mượn:** `explore_soft` (#13/7); `explore_sun`, `explore_store` (*Lá làm thức ăn cho cây*); `w1_stone` (*Vì sao ta phải thở*); `q2_rain` (*Nóng lên, lạnh đi*); `explore_eaters` (*Sinh vật phù du*); `tray_grass` nay là ảnh gốc của bài này (SK-117, 05/12, chuyển từ *Sinh vật phù du*); `explore_animal`, `q3_owl`, `tray_lion` (#13/1; SK-160: bỏ mượn `tray_wolf`); `explore_moss` (*Rễ hút nước*); `arrange_stem` (*Nước đi trong thân cây*).
- **Số chỗ dùng mỗi ảnh (tối đa ba):** `explore_recall` hai (ô Học, hình câu q5 ẩn; SK-160: hình câu q1 ẩn đổi sang `q1_sunflower`, thẻ `q2_chain` đổi sang `explore_web`); `explore_producers` ba (ô Học, giỏ, thẻ từ q2); `explore_consumers` ba (ô Học, giỏ, thẻ từ q2); `tray_oak` ba (thẻ Chơi, hình câu q4 ẩn, từ producer); `tray_caterpillar` hai (thẻ Chơi, từ consumer); `tray_heron` hai (thẻ Chơi, hình câu q3 ẩn); `tray_grass` (mượn) hai (thẻ Chơi, hình câu q2 ẩn); `explore_web` ba (ô Học, từ food_web, thẻ `q2_chain`); `q4_grass` hai (thẻ q4, từ grassland).
- **Ảnh giỏ khác loài với thẻ:** giỏ Sinh vật sản xuất là tảo bẹ, thẻ là cỏ, hoa súng, cây sồi; giỏ Sinh vật tiêu thụ là hươu cao cổ, thẻ là hải quỳ, sâu bướm, diệc.
- **Đúng khoa học, giọng:** không ảnh con vật đang ăn thịt, không xác; diệc đứng rình, không ngậm cá; sư tử chỉ gầm; hải quỳ không có cá hề (để bé xét chính con hải quỳ).
- **Màu:** Học: Ai ăn gì `cham`, Sinh vật sản xuất `vang_hoe`, Sinh vật tiêu thụ `do_son`, Lưới thức ăn `gi_dong`. Giỏ: Sinh vật sản xuất `vang_hoe`, Sinh vật tiêu thụ `do_son`.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm, có `fact`), `word_list` (food_web, producer, consumer).
  - Chơi: `sort_into_groups` (`tray`), hai giỏ, sáu thẻ (ba và ba). `thinking_tool: cluster`.
  - Khởi động: w1 `true_false` Đúng (trỏ #13/7), w2 `single_choice` (trỏ *Lá làm thức ăn cho cây*), w3 `true_false` Đúng (trỏ *Sinh vật phù du*).
  - SK-160: q2 `version` 2, thẻ sai `q2_predator` thành `q2_chain` (khoá ảnh đổi, xem brief); `explore_producers` đổi chữ `alt` "kelp" thành "seaweed" (ba chỗ trong bài; 02 `q1_producer`, 03 `q5` chép theo).
  - Quiz: `single_choice` (q1, ba lựa chọn), `fill_blank_bank` (q2), `multi_choice` (q3, bốn lựa chọn, **hai** đúng), `order_sequence` (q4, ba thẻ), `true_false` (q5 Đúng; q6 Sai, `speaker: na`, `misconception: one_food_only`). DOK 1, 1, 2, 2, 2, 3.
- **Key từ `food_web`** có gạch dưới; `term.en` là "food web".
- **Thẻ thưởng:** bộ mới `nature_keepers` (khoá `collectible.set.nature_keepers`, xem `_topic.md`).
- **Màn Chơi, ví dụ để kiểm:** kéo Hải quỳ vào "Producer" → thẻ nảy về, in `feedback` "It looks like a flower. What do its arms grab?"; đặt vào "Consumer" → vào giỏ; xếp hết → `done`.
- **Giọng đọc:** nghe thử VI "sinh vật sản xuất", "sinh vật tiêu thụ", "tảo bẹ", "hải quỳ", "tôm krill", "xavan"; EN "producer", "consumer", "anemone", "krill", "Antarctic".
- **Từ EN có thể ngoài Starters/Movers:** producer, consumer, food web, seaweed, kelp, giraffe, anemone, caterpillar, heron, ladybird, whale shark, moss, bamboo, zebra, grassland, krill, Antarctic.
