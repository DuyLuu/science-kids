---
id: 9a91c0e2-0d63-4f75-99e2-eb8b79e217af
topic: bao-ve-thien-nhien
slug: san-moi-va-can-bang-tu-nhien
order: 2
stage: core
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
thinking_tool: feedback_loop
---

## Tiêu đề
en: Predators, prey and balance
vi: Săn mồi và cân bằng tự nhiên
> Khớp từng chữ danh mục (`content/syllabus.json`, key `living-things-and-the-environment`, bài 2).

## Mục tiêu
en: I can explain how predators and prey stay in balance.
vi: Em giải thích được con săn mồi và con mồi giữ cân bằng cho nhau thế nào.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-098, ngày 03/12/2026. Mọi dòng `id:` để trống.
> Lesson Oak *predators-and-prey-in-a-food-chain* (chỉ lấy mục tiêu). Góc bài theo bản rà 20/11 mục 8.1: nhiều thỏ thì thú săn có nhiều mồi, thú săn tăng thì thỏ giảm; dẫn vào bài 3.
> Giọng: không cảnh săn, không con mồi bị bắt, không máu. Con săn mồi chụp chân dung; vòng thỏ và linh miêu vẽ giấy cắt, chỉ khác số con.

## Ý chính
1.en: Predators hunt animals for food. Those animals are prey.
1.vi: Con săn mồi săn con vật khác để ăn. Con vật bị săn là con mồi.
2.en: More prey means more food, so predators grow in number.
2.vi: Nhiều con mồi thì nhiều thức ăn, nên con săn mồi đông lên.
3.en: With predators around, prey cannot eat every plant. That is balance.
3.vi: Có con săn mồi, con mồi không ăn hết cây cỏ. Đó là sự cân bằng.
> Từ cụ thể (ai săn ai) tới quan hệ số lượng, rồi tới cân bằng của cả nơi sống. Năm và bốn; mười; tám và ba từ.
> [CẦN KIỂM] Số thỏ tuyết và linh miêu Canada lên xuống theo chu kỳ khoảng mười năm (số liệu mua lông thú của công ty Vịnh Hudson); chu kỳ còn do thức ăn của thỏ, bài chỉ nói phần thú săn. Nguồn (chưa mở): Encyclopaedia Britannica, "Population ecology: predator-prey cycles"; U.S. National Park Service, "Canada lynx and snowshoe hare".

## Khởi động

> Hai câu, DOK một, hai format. Bài này là bài thứ chín mươi ba của Discoverer.
> - w1 ôn bài 1 (hôm trước): sinh vật sản xuất.
> - w2 ôn *Cá voi và rùa biển đi xa* (bốn mươi hai bài trước, rất xa).

### w1
id: 47656b16-8bba-4534-8b66-1967869b85a7
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: bao-ve-thien-nhien/luoi-thuc-an
prompt.en: Which one is a producer?
prompt.vi: Sinh vật nào là sinh vật sản xuất?
image.brief: Dùng lại hình `tray_grass` ở bài `bao-ve-thien-nhien/luoi-thuc-an`. Từ khoá tìm ảnh (EN): green grass meadow close up sunny
image.alt.en: Thick green grass in the sun
image.alt.vi: Cỏ xanh mọc dày dưới nắng
hint.en: Which one needs only sunlight, water and air?
hint.vi: Sinh vật nào chỉ cần nắng, nước và không khí?
explanation_correct.en: Yes! A water lily makes food in its leaves.
explanation_correct.vi: Đúng rồi! Hoa súng làm ra thức ăn trong lá.
explanation_wrong.en: The answer is the water lily. Plants are producers.
explanation_wrong.vi: Đáp án là hoa súng. Cây là sinh vật sản xuất.
> Ba ảnh mượn từ Chơi bài 1, `alt` chép đúng chỗ gốc. Hình câu hỏi app ẩn.

#### option w1_lily
correct: true
label.en: a water lily
label.vi: hoa súng
image.brief: Dùng lại hình `tray_lily` ở bài `bao-ve-thien-nhien/luoi-thuc-an`. Từ khoá tìm ảnh (EN): water lily flower pond leaves
image.alt.en: A water lily flower among round, flat leaves
image.alt.vi: Bông hoa súng giữa những lá tròn, phẳng

#### option w1_caterpillar
correct: false
feedback.en: A caterpillar eats leaves. It cannot make food.
feedback.vi: Sâu bướm ăn lá. Nó không tự làm ra thức ăn.
label.en: a caterpillar
label.vi: sâu bướm
image.brief: Dùng lại hình `tray_caterpillar` ở bài `bao-ve-thien-nhien/luoi-thuc-an`. Từ khoá tìm ảnh (EN): caterpillar eating leaf close up
image.alt.en: A caterpillar eating the edge of a leaf
image.alt.vi: Con sâu bướm gặm mép lá

#### option w1_heron
correct: false
feedback.en: A heron catches fish and frogs to eat.
feedback.vi: Con diệc bắt cá và ếch để ăn.
label.en: a heron
label.vi: con diệc
image.brief: Dùng lại hình `tray_heron` ở bài `bao-ve-thien-nhien/luoi-thuc-an`. Từ khoá tìm ảnh (EN): grey heron standing shallow water
image.alt.en: A grey heron standing in shallow water
image.alt.vi: Con diệc xám đứng trong nước nông

### w2
id: 8645e978-ba3e-45a2-8079-4617b31c9513
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: dai-duong/ca-voi-va-rua-bien-di-xa
prompt.en: Humpback whales swim to warm seas to have babies.
prompt.vi: Cá voi lưng gù bơi tới biển ấm để sinh con.
image.brief: Dùng lại hình `explore_humpback` ở bài `dai-duong/ca-voi-va-rua-bien-di-xa`. Từ khoá tìm ảnh (EN): humpback whale mother calf underwater NOAA
image.alt.en: A big whale and a baby whale swimming
image.alt.vi: Cá voi mẹ và cá voi con bơi cạnh nhau
answer: true
hint.en: Remember the long journey of the humpbacks.
hint.vi: Em nhớ chuyến đi xa của cá voi lưng gù.
explanation_correct.en: Yes! They feed in cold seas. Babies are born in warm seas.
explanation_correct.vi: Đúng rồi! Chúng kiếm ăn ở biển lạnh. Cá voi con chào đời ở biển ấm.
explanation_wrong.en: It is true. Whale calves are born in warm seas.
explanation_wrong.vi: Câu này đúng. Cá voi con được sinh ra ở biển ấm.
feedback_false.en: Where do the whale mothers go to give birth?
feedback_false.vi: Cá voi mẹ đi tới đâu để sinh con?
> Câu là ý chính hai của bài gốc, viết gọn. Bài này không dùng ý cá voi; câu chỉ để ôn giãn cách.

## Học

> Bốn ô: ai săn ai (ý một), số lượng lên xuống (ý hai), cân bằng cả nơi sống (ý ba), thợ săn tí hon trong vườn (ví dụ gần bé, đứng cạnh ví dụ Bắc Mỹ).
> Ghép ý chính với ô: ý một ghép ô Predator and prey; ý hai ghép ô Up and down; ý ba ghép ô Balance (đều nguyên câu). Nhờ dev chạy `validate --key-points`.

### explore
id: b1c0c2be-fc3c-4260-87a8-7136cf1aea7b
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_hunt
label.en: Predator and prey
label.vi: Con săn mồi và con mồi
color: do_son
sentence.en: Predators hunt animals for food. Those animals are prey.
sentence.vi: Con săn mồi săn con vật khác để ăn. Con vật bị săn là con mồi.
fact.en: A lynx's big, furry feet work like snowshoes.
fact.vi: Bàn chân to, nhiều lông của linh miêu giúp nó đi trên tuyết không bị lún.
> [CẦN KIỂM] Linh miêu Canada có bàn chân to, phủ lông, đi trên tuyết xốp. Nguồn (chưa mở): U.S. Fish and Wildlife Service, "Canada lynx"; National Park Service, "Canada lynx", https://www.nps.gov/. VI không dịch "snowshoes" (giày đi tuyết là vật lạ với bé), nói thẳng việc nó làm.
image.brief: [ảnh] Một con linh miêu Canada đứng hay bước trên tuyết trong rừng thông, thấy rõ bàn chân to, chụp ngang; không con mồi, không người, không chuồng, không vòng cổ theo dõi, không chữ. Thẻ từ `q1_predator` dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): Canada lynx walking in snow
image.alt.en: A lynx walking on snow with big, furry feet
image.alt.vi: Con linh miêu bước trên tuyết, bàn chân to nhiều lông
examples.1.en: a lynx hunts snowshoe hares
examples.1.vi: linh miêu săn thỏ tuyết
examples.2.en: an owl hunts mice at night
examples.2.vi: cú săn chuột ban đêm
examples.3.en: a heron hunts fish in a pond
examples.3.vi: con diệc săn cá trong ao

#### group explore_numbers
label.en: Up and down
label.vi: Lên rồi xuống
color: vang_hoe
sentence.en: More prey means more food, so predators grow in number.
sentence.vi: Nhiều con mồi thì nhiều thức ăn, nên con săn mồi đông lên.
fact.en: Snowshoe hares turn white in winter and brown in summer.
fact.vi: Thỏ tuyết có bộ lông trắng vào mùa đông và nâu vào mùa hè.
> [CẦN KIỂM] Thỏ tuyết thay lông theo mùa. Nguồn (chưa mở): U.S. Fish and Wildlife Service, "Snowshoe hare"; Encyclopaedia Britannica, "Snowshoe hare".
image.brief: [ảnh] Một con thỏ tuyết lông trắng ngồi trên tuyết hay dưới bụi cây mùa đông, chụp ngang; không người, không tay, không chữ. Thẻ từ `q1_prey` và từ `prey` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): snowshoe hare white winter coat
image.alt.en: A white snowshoe hare sitting in the snow
image.alt.vi: Con thỏ tuyết lông trắng ngồi trên tuyết
examples.1.en: many hares mean lots of food for lynx
examples.1.vi: nhiều thỏ là nhiều thức ăn cho linh miêu
examples.2.en: then lynx have more babies
examples.2.vi: rồi linh miêu đẻ nhiều con hơn
examples.3.en: soon there are fewer hares again
examples.3.vi: ít lâu sau thỏ lại ít đi

#### group explore_balance
label.en: Balance
label.vi: Cân bằng
color: gi_dong
sentence.en: With predators around, prey cannot eat every plant. That is balance.
sentence.vi: Có con săn mồi, con mồi không ăn hết cây cỏ. Đó là sự cân bằng.
fact.en: In Yellowstone, wolves helped young willow trees grow back.
fact.vi: Ở Yellowstone, sói đã giúp những cây liễu non mọc lại.
> [CẦN KIỂM] Sau khi sói về lại Yellowstone, nai sừng tấm ít đứng ăn lâu một chỗ, liễu và dương ven suối mọc lại ở nhiều nơi. **Nguồn đỡ một phần:** các nhà khoa học còn bàn mức tác động của sói (thêm hải ly, hạn hán). Nguồn (chưa mở): U.S. National Park Service, "Wolf restoration", https://www.nps.gov/yell/learn/nature/wolf-restoration.htm; Ripple và Beschta 2012, "Trophic cascades in Yellowstone", Biological Conservation. Nếu chuyên gia thấy chưa chắc, đổi `fact` thành "Wolves keep elk moving, so they do not eat in one spot."
image.brief: [ảnh] Một con sói xám đi trên tuyết ở Yellowstone, chụp ngang từ xa (NPS phạm vi công cộng); không vòng cổ theo dõi (nếu khó tìm, vòng cổ nhỏ không rõ chữ cũng được, ghi ở file chọn ảnh), không con mồi, không người, không xe, không chữ. Khác ảnh sói đang tru `tray_wolf` của #13/1 và ảnh bầy sói ở thẻ `wolf_card`. Hình câu q5 và từ `balance` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): grey wolf walking snow Yellowstone NPS
image.alt.en: A grey wolf walking through the snow
image.alt.vi: Con sói xám đi trên tuyết
examples.1.en: wolves came back to a big park
examples.1.vi: sói trở về một công viên lớn
examples.2.en: elk stopped eating every young tree
examples.2.vi: nai sừng tấm thôi ăn hết cây non
examples.3.en: trees grew, and birds and beavers returned
examples.3.vi: cây mọc lên, chim và hải ly trở về

#### group explore_small
label.en: Tiny hunters
label.vi: Thợ săn tí hon
color: cham
sentence.en: Ladybirds eat aphids, so garden plants stay healthy.
sentence.vi: Bọ rùa ăn rệp, nên cây trong vườn khoẻ mạnh.
fact.en: A ladybird can eat dozens of aphids in a day.
fact.vi: Một con bọ rùa có thể ăn vài chục con rệp mỗi ngày.
> [CẦN KIỂM] Bọ rùa trưởng thành ăn khoảng năm mươi con rệp mỗi ngày (con số chỉ ở ghi chú). Nguồn (chưa mở): Encyclopaedia Britannica, "Ladybird beetle"; Royal Horticultural Society, "Ladybirds".
image.brief: [ảnh] Một con bọ rùa đỏ đang ăn đám rệp xanh trên ngọn cây non hay thân hoa hồng, chụp macro; không tay, không bình xịt, không chữ. Khác ảnh bọ rùa `q3_ladybird` của bài 1. Hình câu q1 dùng lại (app ẩn) (hai chỗ). Từ khoá tìm ảnh (EN): ladybird eating aphids stem macro
image.alt.en: A ladybird eating tiny green aphids on a stem
image.alt.vi: Con bọ rùa ăn những con rệp xanh nhỏ trên thân cây
examples.1.en: aphids suck juice from young leaves
examples.1.vi: rệp hút nhựa của lá non
examples.2.en: ladybirds eat the aphids
examples.2.vi: bọ rùa ăn rệp
examples.3.en: frogs in rice fields eat insects too
examples.3.vi: ếch ngoài ruộng lúa cũng ăn sâu bọ

### new_words
id: 0ed99313-3d67-443c-a785-1d53b2e44a7a
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: predator, prey, balance

## Chơi

> Ráp vòng `arrange_board` `cycle` "Thỏ và linh miêu" (`feedback_loop`), bậc 1: bốn ô, ô mốc "Lots of hares", ba thẻ bé đặt, **không nhãn mũi tên**. Theo chiều mũi tên: Rất nhiều thỏ → Linh miêu đông lên → Thỏ ít đi → Linh miêu ít đi → quay về Rất nhiều thỏ (cỏ, cành non mọc lại, thỏ đẻ thêm).
> Nền giấy cắt style E khung 5:6 (rừng thông phủ tuyết). Bốn thẻ giấy cắt vuông 1:1 cùng cảnh, **chỉ khác số thỏ và số linh miêu** (không số, không chữ): bé đếm bằng mắt.
> Kiểm trùng Quiz: câu q4 xếp chuyện bọ rùa trong vườn, không xếp vòng thỏ và linh miêu.

### arrange
id: 1935d626-da6f-47e8-b633-7370739c57b4
type: arrange_board
version: 1
layout: cycle
prompt.en: Finish the loop of hares and lynx.
prompt.vi: Em ghép tiếp vòng của thỏ tuyết và linh miêu.
fixed: arrange_s1
background_image.brief: [hình vẽ] Giấy cắt style E (SK-098), khung 5:6: rừng thông phủ tuyết dưới trời xám nhạt; hàng thông đậm dọc mép dưới và hai bên, tuyết trắng ngà; vài bụi cành non nhô khỏi tuyết; giữa khung để trống cho vòng. Không chữ, không mũi tên, không số, không người, không con vật.
background_image.alt.en: A snowy pine forest
background_image.alt.vi: Rừng thông phủ tuyết
messages.start.en: The hares card is set. What happens next?
messages.start.vi: Thẻ nhiều thỏ đã đặt sẵn. Tiếp theo là gì?
messages.done.en: Great! Hares and lynx rise and fall in turn.
messages.done.vi: Tuyệt! Thỏ và linh miêu lần lượt đông lên rồi ít đi.
> `prompt` bảy từ; `start` năm và bốn từ; `done` chín từ. Chữ mới, **cần clip** EN và VI.

#### slot arrange_s1
answer: arrange_many_hares

#### slot arrange_s2
answer: arrange_more_lynx

#### slot arrange_s3
answer: arrange_fewer_hares

#### slot arrange_s4
answer: arrange_fewer_lynx

#### card arrange_fewer_lynx
label.en: Fewer lynx
label.vi: Linh miêu ít đi
feedback.en: Few hares are left. Can every lynx find food?
feedback.vi: Chỉ còn ít thỏ. Con linh miêu nào cũng tìm được mồi sao?
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ vuông 1:1, cùng cảnh rừng thông tuyết: một con linh miêu nâu xám ngồi ở bìa rừng; hai con thỏ tuyết trắng; vài cành non xanh nhô lên khỏi tuyết. Không chữ, không mũi tên, không số.
image.alt.en: One lynx, two hares and young plants
image.alt.vi: Một con linh miêu, hai con thỏ và cây non

#### card arrange_many_hares
label.en: Lots of hares
label.vi: Rất nhiều thỏ
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ vuông 1:1, cùng cảnh: sáu con thỏ tuyết trắng gặm cành non rải khắp khung; một con linh miêu nhỏ ở góc xa. Không chữ, không mũi tên, không số. Từ `hare` dùng lại (hai chỗ).
image.alt.en: Many white hares and one lynx far away
image.alt.vi: Nhiều thỏ trắng và một con linh miêu ở xa
> Thẻ ô mốc, không cần `feedback`.

#### card arrange_fewer_hares
label.en: Fewer hares
label.vi: Thỏ ít đi
feedback.en: Many lynx are hunting now. What happens to hares?
feedback.vi: Giờ nhiều linh miêu đi săn. Số thỏ sẽ ra sao?
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ vuông 1:1, cùng cảnh: ba con linh miêu; chỉ còn hai con thỏ trắng nấp dưới bụi; không cảnh linh miêu vồ thỏ. Không chữ, không mũi tên, không số.
image.alt.en: Three lynx and only two hares hiding
image.alt.vi: Ba con linh miêu và chỉ hai con thỏ đang nấp

#### card arrange_more_lynx
label.en: More lynx
label.vi: Linh miêu đông lên
feedback.en: Lots of hares means lots of food. Who gains?
feedback.vi: Nhiều thỏ là nhiều thức ăn. Con nào được lợi?
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ vuông 1:1, cùng cảnh: vẫn nhiều thỏ trắng; nay có ba con linh miêu (một con mẹ, hai con non) ở bìa rừng. Không chữ, không mũi tên, không số.
image.alt.en: Many hares and three lynx at the forest edge
image.alt.vi: Nhiều thỏ và ba con linh miêu ở bìa rừng
> `feedback` mọi thẻ tối đa mười từ, không gọi tên ô. Thẻ xếp lẫn trong kho.

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Năm format: `fill_blank_bank` (q1), `single_choice` (q2), `multi_choice` (q3, **một** đáp án đúng), `order_sequence` (q4, ba thẻ giấy cắt), `true_false` (q5 Đúng, q6 **Đúng** lời Na). Dãy q1 tới q4 khác bài 1 (bài 1 bắt đầu `single_choice`).
> Ảnh hiện trong lượt không lặp: w1 ba ảnh bài 1; w2 `explore_humpback`; q1 ba thẻ; q2 ba ảnh; q3 ba ảnh; q4 ba thẻ giấy cắt; q5 `explore_balance`; q6 `q6` (bài 1, ảnh cáo đỏ).

### q1
id: 5e14544f-f7d2-44d5-b904-e204aa132c70
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `explore_small`. Từ khoá tìm ảnh (EN): ladybird eating aphids stem macro
image.alt.en: A ladybird eating tiny green aphids on a stem
image.alt.vi: Con bọ rùa ăn những con rệp xanh nhỏ trên thân cây
sentence.en: An animal that is hunted for food is called {1}.
sentence.vi: Con vật bị săn để làm thức ăn được gọi là {1}.
answers: q1_prey
hint.en: Think of the snowshoe hare and the lynx.
hint.vi: Em nghĩ tới thỏ tuyết và linh miêu.
explanation_correct.en: Yes! The hare is prey. The lynx hunts it.
explanation_correct.vi: Đúng rồi! Thỏ tuyết là con mồi. Linh miêu săn nó.
explanation_wrong.en: The answer is prey. Prey animals get hunted.
explanation_wrong.vi: Đáp án là con mồi. Con mồi là con vật bị săn.
> Câu Từ mới (SK-047): ô trống là từ core `prey`. Ba thẻ cùng là danh từ. Hình câu hỏi app ẩn. DOK 1, câu đầu Quiz.

#### bank q1_prey
label.en: prey
label.vi: con mồi
image.brief: Dùng lại hình `explore_numbers`. Từ khoá tìm ảnh (EN): snowshoe hare white winter coat
image.alt.en: A white snowshoe hare sitting in the snow
image.alt.vi: Con thỏ tuyết lông trắng ngồi trên tuyết

#### bank q1_predator
label.en: predator
label.vi: con săn mồi
feedback.en: A predator is the hunter, not the hunted.
feedback.vi: Con săn mồi là con đi săn, không phải con bị săn.
image.brief: Dùng lại hình `explore_hunt`. Từ khoá tìm ảnh (EN): Canada lynx walking in snow
image.alt.en: A lynx walking on snow with big, furry feet
image.alt.vi: Con linh miêu bước trên tuyết, bàn chân to nhiều lông

#### bank q1_producer
label.en: producer
label.vi: sinh vật sản xuất
feedback.en: A producer makes its own food. Nobody hunts it.
feedback.vi: Sinh vật sản xuất tự làm ra thức ăn. Không ai săn nó.
image.brief: Dùng lại hình `explore_producers` ở bài `bao-ve-thien-nhien/luoi-thuc-an`. Từ khoá tìm ảnh (EN): giant kelp forest underwater sunlight
image.alt.en: Tall kelp under the sea with sunlight shining through
image.alt.vi: Rừng tảo bẹ cao dưới biển, nắng rọi qua

### q2
id: bb5fadcd-b70a-417c-8121-70f40dd78f01
format: single_choice
version: 1
dok: 1
prompt.en: Which one is a predator?
prompt.vi: Con nào là con săn mồi?
image.brief: Dùng lại hình `q4_zebra` ở bài `bao-ve-thien-nhien/luoi-thuc-an`. Từ khoá tìm ảnh (EN): zebra grazing savanna side view
image.alt.en: A zebra grazing on the savanna
image.alt.vi: Con ngựa vằn gặm cỏ trên đồng cỏ
hint.en: Think about what each one eats.
hint.vi: Em nghĩ xem mỗi con ăn gì.
explanation_correct.en: Yes! Eagles hunt fish, rabbits and snakes.
explanation_correct.vi: Đúng rồi! Đại bàng săn cá, thỏ và rắn.
explanation_wrong.en: The answer is the eagle. It hunts other animals.
explanation_wrong.vi: Đáp án là đại bàng. Đại bàng săn con vật khác.
> DOK 1: nhớ ý chính một. Hình câu hỏi app ẩn.

#### option q2_eagle
correct: true
label.en: an eagle
label.vi: đại bàng
image.brief: [ảnh] Đại bàng vàng lượn, cánh dang rộng trên trời xanh (phạm vi công cộng hay CC BY); không con mồi, không người, không chữ. Không mượn `q3_eagle` của #13/1 nữa (ảnh dọc, cánh dựng đứng, không cắt được khung ngang); `q2_eagle` và từ `predator` cùng ảnh, mỗi chỗ một crop. Từ khoá tìm ảnh (EN): golden eagle soaring wings spread blue sky
image.alt.en: An eagle soaring with its wings held out
image.alt.vi: Đại bàng lượn trên trời, cánh dang thẳng

#### option q2_giraffe
correct: false
feedback.en: A giraffe eats leaves. It does not hunt.
feedback.vi: Hươu cao cổ ăn lá. Nó không đi săn.
label.en: a giraffe
label.vi: hươu cao cổ
image.brief: Dùng lại hình `explore_consumers` ở bài `bao-ve-thien-nhien/luoi-thuc-an`. Từ khoá tìm ảnh (EN): giraffe eating acacia leaves tongue
image.alt.en: A giraffe eating leaves from a tall tree
image.alt.vi: Hươu cao cổ ăn lá trên cây cao

#### option q2_bee
correct: false
feedback.en: A bee drinks nectar from flowers.
feedback.vi: Ong hút mật hoa.
label.en: a honeybee
label.vi: ong mật
image.brief: Dùng lại hình `explore_vibration` ở bài `am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong`. Từ khoá tìm ảnh (EN): honeybee in flight blurred wings flower
image.alt.en: A honeybee flying, its wings a blur
image.alt.vi: Con ong mật đang bay, cánh nhòe đi

### q3
id: 224c77b4-4e75-485f-9534-cc738d7dce8e
format: multi_choice
version: 1
dok: 2
prompt.en: Too many rabbits and no foxes. What could happen?
prompt.vi: Quá nhiều thỏ mà không có cáo. Chuyện gì có thể xảy ra?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng
image.brief: Dùng lại hình `explore_recall` ở bài `bao-ve-thien-nhien/luoi-thuc-an`. Từ khoá tìm ảnh (EN): wild rabbit eating grass meadow
image.alt.en: A wild rabbit nibbling grass in a field
image.alt.vi: Con thỏ hoang gặm cỏ ngoài đồng
hint.en: Think about what lots of hungry rabbits eat.
hint.vi: Em nghĩ xem thật nhiều thỏ đói sẽ ăn gì.
explanation_correct.en: Yes! With no foxes, rabbits can eat the grass bare.
explanation_correct.vi: Đúng rồi! Không có cáo, thỏ có thể gặm trụi cỏ.
explanation_wrong.en: The grass gets eaten down. Nothing keeps the rabbits balanced.
explanation_wrong.vi: Cỏ bị gặm trụi. Không có gì giữ số thỏ cân bằng.
> DOK 2: áp ý chính ba vào tình huống mới. **Một đáp án đúng.** Hình câu hỏi app ẩn.
> [CẦN KIỂM] Ở nơi thỏ không có thú săn (ví dụ thỏ châu Âu ở Úc), thỏ gặm trụi cỏ và cây non. Nguồn (chưa mở): Australian Government, Department of Climate Change, Energy, the Environment and Water, "European rabbit"; CSIRO, "Rabbits".

#### option q3_bare
correct: true
label.en: The grass gets eaten down
label.vi: Cỏ bị gặm trụi
image.brief: [ảnh] Một bãi đất cỏ bị thỏ gặm trụi sát gốc, lộ đất, có vài lỗ hang thỏ, chụp ngang tầm; không con thỏ chết, không người, không hàng rào, không chữ. Từ khoá tìm ảnh (EN): rabbit warren grazed bare ground burrows
image.alt.en: Bare, nibbled ground with rabbit holes
image.alt.vi: Bãi đất bị gặm trụi, có những lỗ hang thỏ

#### option q3_grass
correct: false
feedback.en: More rabbits means more mouths eating the grass.
feedback.vi: Nhiều thỏ hơn là nhiều miệng ăn cỏ hơn.
label.en: The grass grows thicker
label.vi: Cỏ mọc dày hơn
image.brief: Dùng lại hình `tray_grass` ở bài `bao-ve-thien-nhien/luoi-thuc-an`. Từ khoá tìm ảnh (EN): green grass meadow close up sunny
image.alt.en: Thick green grass in the sun
image.alt.vi: Cỏ xanh mọc dày dưới nắng

#### option q3_flowers
correct: false
feedback.en: Hungry rabbits nibble flowers too.
feedback.vi: Thỏ đói gặm cả hoa nữa.
label.en: More wild flowers grow
label.vi: Hoa dại mọc nhiều hơn
image.brief: Dùng lại hình `explore_fewer` ở bài `cay-song-the-nao/ong-buom-giup-hoa`. Từ khoá tìm ảnh (EN): wildflower strip field edge bees
image.alt.en: A strip of wild flowers beside a field
image.alt.vi: Một dải hoa dại bên cánh đồng
> `q3_grass` cũng là hình câu w1 (ẩn). Hình ẩn không tính trong lượt; bài có hai chỗ.

### q4
id: c42c2e23-5061-4adc-a60e-7eb8c57394e1
format: order_sequence
version: 1
dok: 2
prompt.en: Ladybirds come to a garden. Put the pictures in order.
prompt.vi: Bọ rùa tới khu vườn. Em xếp các hình theo thứ tự.
image.brief: Dùng lại hình `q4_aphids` (giấy cắt, cùng kiểu với ba thẻ; app ẩn hình câu hỏi).
image.alt.en: A rose stem covered in tiny green aphids
image.alt.vi: Cành hồng phủ đầy rệp xanh nhỏ
answer: q4_aphids, q4_arrive, q4_healthy
hint.en: Think about what ladybirds like to eat.
hint.vi: Em nghĩ xem bọ rùa thích ăn gì.
explanation_correct.en: Yes! Ladybirds eat the aphids, so the plant grows well.
explanation_correct.vi: Đúng rồi! Bọ rùa ăn rệp, nên cây lớn tốt.
explanation_wrong.en: Aphids first, then ladybirds, then a healthy plant.
explanation_wrong.vi: Rệp trước, rồi bọ rùa tới, rồi cây khoẻ lại.
> DOK 2: áp ý chính một và ba vào chuyện nhỏ trong vườn. Ba thẻ giấy cắt cùng cảnh (một câu một kiểu hình). Thẻ xếp lẫn (app xáo).

#### item q4_healthy
label.en: Few aphids, new leaves
label.vi: Ít rệp, lá non mọc
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ dọc khoảng 0,72:1: cùng cành hồng; chỉ còn hai con rệp nhỏ, một con bọ rùa; lá non xanh tươi và một nụ hoa hồng. Không chữ, không mũi tên, không số.
image.alt.en: A healthy rose stem with new leaves and a bud
image.alt.vi: Cành hồng khoẻ có lá non và nụ hoa

#### item q4_aphids
label.en: Many aphids on a rose
label.vi: Nhiều rệp trên cành hồng
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ dọc khoảng 0,72:1: một cành hồng có lá hơi quăn; rất nhiều chấm giấy xanh nhạt nhỏ (rệp) phủ ngọn cành; chưa có bọ rùa. Không chữ, không mũi tên, không số.
image.alt.en: A rose stem covered in tiny green aphids
image.alt.vi: Cành hồng phủ đầy rệp xanh nhỏ

#### item q4_arrive
label.en: Ladybirds arrive
label.vi: Bọ rùa bay tới
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ dọc khoảng 0,72:1: cùng cành hồng còn nhiều rệp; hai con bọ rùa đỏ chấm đen, một con đang bay tới, một con đã đậu trên lá. Không chữ, không mũi tên, không số.
image.alt.en: Two ladybirds landing on the stem with aphids
image.alt.vi: Hai con bọ rùa đậu xuống cành còn nhiều rệp

### q5
id: 32c31d9c-5e45-438c-a761-6c1a43254f6c
format: true_false
version: 1
dok: 2
prompt.en: Without wolves, elk can eat too many young trees.
prompt.vi: Không có sói, nai sừng tấm có thể ăn quá nhiều cây non.
image.brief: Dùng lại hình `explore_balance`. Từ khoá tìm ảnh (EN): grey wolf walking snow Yellowstone NPS
image.alt.en: A grey wolf walking through the snow
image.alt.vi: Con sói xám đi trên tuyết
answer: true
hint.en: Remember the wolves and the willow trees.
hint.vi: Em nhớ chuyện sói và những cây liễu.
explanation_correct.en: Yes! Wolves keep elk from eating every young tree.
explanation_correct.vi: Đúng rồi! Sói giữ cho nai không ăn hết cây non.
explanation_wrong.en: It is true. Wolves help young trees grow.
explanation_wrong.vi: Câu này đúng. Sói giúp cây non lớn lên.
feedback_false.en: With no wolves near, what eats the young trees?
feedback_false.vi: Không có sói ở gần, con gì ăn cây non?
> DOK 2: áp ý chính ba vào một nơi thật. "Elk" là từ mới, có trong ví dụ ô Balance; bé nghe "nai sừng tấm" ở VI.

### q6
id: 8b0abb65-878c-44e1-bcd5-a957e2eee942
format: true_false
version: 1
dok: 3
misconception: predators_are_bad
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Without foxes, rabbits could eat too much grass.
statement.vi: Không có cáo, thỏ có thể ăn quá nhiều cỏ.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: true
image.brief: Dùng lại hình `q6` ở bài `bao-ve-thien-nhien/luoi-thuc-an`. Từ khoá tìm ảnh (EN): red fox standing meadow
image.alt.en: A red fox standing in a meadow
image.alt.vi: Con cáo đỏ đứng giữa đồng cỏ
hint.en: Think of the hares when lynx were few.
hint.vi: Em nghĩ tới đàn thỏ khi linh miêu còn ít.
explanation_correct.en: Predators help keep nature in balance.
explanation_correct.vi: Con săn mồi giúp giữ thiên nhiên cân bằng.
explanation_wrong.en: Na is right. Foxes keep rabbits from eating everything.
explanation_wrong.vi: Na nói đúng. Cáo giữ cho thỏ không ăn hết mọi thứ.
feedback_false.en: With no foxes, what stops rabbits eating all the grass?
feedback_false.vi: Không có cáo, cái gì ngăn thỏ ăn hết cỏ?
> DOK 3: **Na nói đúng** (như bài 2 của #13). Bé còn giữ ý "con săn mồi có hại" sẽ chọn "Na chưa đúng". `explanation_correct` đúng chữ `correction` của `predators_are_bad`. Lời Na tám từ.

## Từ vựng

### predator
id: 116e8a7d-c882-4e1f-8d3e-71b5f93e4fe3
tier: core
term.en: predator
term.vi: con săn mồi
example.en: Eagles are predators. They hunt for food.
example.vi: Đại bàng là con săn mồi. Chúng đi săn để ăn.
image.brief: [ảnh] Đại bàng vàng lượn, cánh dang rộng trên trời xanh (phạm vi công cộng hay CC BY); không con mồi, không người, không chữ. Không mượn `q3_eagle` của #13/1 nữa (ảnh dọc, cánh dựng đứng, không cắt được khung ngang); `q2_eagle` và từ `predator` cùng ảnh, mỗi chỗ một crop. Từ khoá tìm ảnh (EN): golden eagle soaring wings spread blue sky
image.alt.en: An eagle soaring with its wings held out
image.alt.vi: Đại bàng lượn trên trời, cánh dang thẳng

### prey
id: 55c02a14-8185-4470-b1f5-a80a6f175dcb
tier: core
term.en: prey
term.vi: con mồi
example.en: A hare is prey for the lynx.
example.vi: Thỏ tuyết là con mồi của linh miêu.
image.brief: Dùng lại hình `explore_numbers`. Từ khoá tìm ảnh (EN): snowshoe hare white winter coat
image.alt.en: A white snowshoe hare sitting in the snow
image.alt.vi: Con thỏ tuyết lông trắng ngồi trên tuyết

### balance
id: 82932208-a3a4-46ac-86a1-f91e3f5aaf96
tier: core
term.en: balance
term.vi: sự cân bằng
example.en: Predators and prey keep nature in balance.
example.vi: Con săn mồi và con mồi giữ thiên nhiên cân bằng.
image.brief: Dùng lại hình `explore_balance`. Từ khoá tìm ảnh (EN): grey wolf walking snow Yellowstone NPS
image.alt.en: A grey wolf walking through the snow
image.alt.vi: Con sói xám đi trên tuyết

### hare
id: 5b26203c-4e14-4323-819d-e49a6d9979f6
tier: extra
term.en: hare
term.vi: thỏ rừng
example.en: A hare has long ears and strong back legs.
example.vi: Thỏ rừng có tai dài và chân sau khoẻ.
image.brief: Dùng lại hình `arrange_many_hares`.
image.alt.en: Many white hares and one lynx far away
image.alt.vi: Nhiều thỏ trắng và một con linh miêu ở xa
> "predator" đã là thẻ sai ở câu q2 bài 1 (chưa là từ mới); bài này dạy làm từ `core`. Không lấy "hunt" (từ `core` Explorer *Con vật kiếm ăn thế nào?*) làm từ mới.

## Thưởng

### wolf_card
id: 1bba31d5-16c6-4550-83c7-8c27cad2efa6
set: nature_keepers
rarity: common
name.en: Grey wolf
name.vi: Sói xám
tag.en: A hunter that brings balance
tag.vi: Thợ săn giữ cân bằng
fact.en: Wolves live and hunt together in family groups.
fact.vi: Sói sống và đi săn cùng nhau theo bầy gia đình.
image.brief: [ảnh] Một bầy ba tới năm con sói xám đi nối nhau trên tuyết, chụp từ xa (NPS Yellowstone phạm vi công cộng hay CC BY); không con mồi, không xác, không người, không xe, không chữ. Thẻ vuông. Khác ảnh `explore_balance` (một con) và `tray_wolf` của #13/1. Từ khoá tìm ảnh (EN): wolf pack walking snow Yellowstone
image.alt.en: A family of grey wolves walking in the snow
image.alt.vi: Một bầy sói xám đi trên tuyết
> [CẦN KIỂM] Bầy sói thường là một gia đình (bố mẹ và con các lứa). Nguồn (chưa mở): U.S. National Park Service, "Wolves in Yellowstone"; International Wolf Center, "Wolf packs".

## Ghi chú cho hoạ sĩ

- **Hình giấy cắt style E (tám):**
  - Nền Chơi khung 5:6: rừng thông tuyết, giữa để trống.
  - Chơi, bốn thẻ vuông 1:1 cùng cảnh, chỉ khác số con: `arrange_many_hares` (sáu thỏ, một linh miêu xa), `arrange_more_lynx` (vẫn nhiều thỏ, ba linh miêu), `arrange_fewer_hares` (ba linh miêu, hai thỏ nấp), `arrange_fewer_lynx` (một linh miêu, hai thỏ, cành non mọc). Không cảnh vồ mồi.
  - Câu q4, ba thẻ dọc khoảng 0,72:1 cùng cành hồng: nhiều rệp; bọ rùa tới; ít rệp, lá non và nụ.
  - **Không mũi tên, không chữ, không số.** Thỏ tuyết trắng, linh miêu nâu xám có chỏm lông tai đen để bé nhận ra.
- **Ảnh mới cần tìm (tám):** ô Học `explore_hunt` (linh miêu trên tuyết), `explore_numbers` (thỏ tuyết lông trắng), `explore_balance` (sói xám Yellowstone), `explore_small` (bọ rùa ăn rệp); lựa chọn `q3_bare` (đất bị thỏ gặm trụi có hang), `q2_eagle` (đại bàng vàng lượn, cũng là từ `predator`); thẻ `wolf_card` (bầy sói).
- **Ảnh mượn:** `tray_lily`, `tray_caterpillar`, `tray_heron`, `explore_producers`, `explore_consumers`, `explore_recall`, `q4_zebra`, `q6` (bài 1, cáo đỏ), `tray_grass` (bài 1, gốc chuyển từ *Sinh vật phù du* ở SK-117); `explore_humpback` (*Cá voi và rùa biển đi xa*); `explore_vibration` (#13/1); `explore_fewer` (*Ong bướm giúp hoa*).
- **Số chỗ dùng mỗi ảnh (tối đa ba):** `explore_numbers` ba (ô Học, thẻ từ q1, từ prey); `explore_balance` ba (ô Học, hình câu q5, từ balance); `explore_hunt` hai (ô Học, thẻ từ q1); `explore_small` hai (ô Học, hình câu q1 ẩn); `q2_eagle` hai (lựa chọn q2, từ predator); `tray_grass` (mượn) hai (hình câu w1 ẩn, lựa chọn q3); `arrange_many_hares` hai (thẻ Chơi, từ hare).
- **Đúng khoa học, giọng:** linh miêu đúng loài Canada (Lynx canadensis), thỏ đúng thỏ tuyết (Lepus americanus) lông trắng mùa đông; không ảnh con mồi bị bắt.
- **Màu:** Học: Con săn mồi và con mồi `do_son`, Lên rồi xuống `vang_hoe`, Cân bằng `gi_dong`, Thợ săn tí hon `cham`.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm, có `fact`), `word_list` (predator, prey, balance).
  - Chơi: `arrange_board` `layout: cycle`, bốn ô, `fixed: arrange_s1`, ba thẻ bé đặt, không `arrow.*`, có `background_image`. `thinking_tool: feedback_loop`.
  - Khởi động: w1 `single_choice` (trỏ bài 1), w2 `true_false` Đúng (trỏ *Cá voi và rùa biển đi xa*).
  - Quiz: `fill_blank_bank` (q1), `single_choice` (q2, ba lựa chọn), `multi_choice` (q3, ba lựa chọn, **một** đúng), `order_sequence` (q4, ba thẻ giấy cắt), `true_false` (q5 Đúng; q6 **Đúng**, `speaker: na`, `misconception: predators_are_bad`). DOK 1, 1, 2, 2, 2, 3.
- **Màn Chơi, ví dụ để kiểm:** đặt "Fewer lynx" ở ô hai → Kiểm tra → thẻ về kho, in `feedback` "Few hares are left. Can every lynx find food?"; đặt đúng ba ô → `done`.
- **Giọng đọc:** nghe thử VI "linh miêu", "thỏ tuyết", "nai sừng tấm", "Yellowstone", "rệp"; EN "lynx", "snowshoe", "elk", "aphids", "Yellowstone".
- **Từ EN có thể ngoài Starters/Movers:** predator, prey, balance, lynx, hare, snowshoe, elk, willow, aphid, ladybird, humpback, eagle, nectar.
