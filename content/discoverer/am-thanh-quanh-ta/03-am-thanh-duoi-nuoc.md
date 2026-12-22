---
id: f69628d1-6a45-43f8-a627-e825382d5c16
topic: am-thanh-quanh-ta
slug: am-thanh-duoi-nuoc
order: 3
stage: core
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Sounds under water
vi: Âm thanh dưới nước: cá voi gọi nhau
> Khớp từng chữ danh mục (`content/syllabus.json`, key `introduction-to-sound`, bài 3, bài mở rộng).

## Mục tiêu
en: I can tell how sea animals use sound under water.
vi: Em kể được con vật biển dùng âm thanh dưới nước thế nào.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-097, ngày 03/12/2026. Mọi dòng `id:` để trống.
> Bài mở rộng, không có lesson Oak. Ý nền: âm thanh đi được trong nước (nối bài 2), cá voi và nhiều con vật biển dùng âm thanh để gọi nhau. Dùng tiếng vọng để tìm mồi là của bài 6 (G4): bài này không nói "echo".
> Không nói tiếng ồn tàu thuyền làm hại cá voi (G3, chủ đề #14 lo phần con người tác động).

## Ý chính
1.en: Whales sing and call to each other across the sea.
1.vi: Cá voi hát và gọi nhau qua biển rộng.
2.en: Fish, shrimps and seals make sounds under water too.
2.vi: Cá, tôm và hải cẩu cũng tạo ra âm thanh dưới nước.
3.en: Sound travels well in water, even farther than in air.
3.vi: Âm thanh đi tốt trong nước, còn xa hơn trong không khí.
> Từ con vật bé biết (cá voi) tới nhiều con vật khác, rồi tới quy luật (nước mang âm thanh đi xa). Mười; chín; mười từ.
> [CẦN KIỂM] Âm thanh trong nước đi nhanh hơn khoảng bốn lần và tắt chậm hơn trong không khí, nên đi xa hơn; tiếng cá voi tấm sừng có thể đi hàng trăm ki-lô-mét. Nguồn (chưa mở): NOAA Ocean Explorer, "How far does sound travel in the ocean?", https://oceanexplorer.noaa.gov/facts/sound.html; Discovery of Sound in the Sea (University of Rhode Island), https://dosits.org/.
> K1–K16 (SK-159, 10/12): bậc **sửa tại chỗ** (trước trượt K5 chưa có câu trục và ô cuối là ví dụ rời, K10 feedback sao biển "bò chậm" ngoài ô Học, K13 q1, q3 giải thích không có lý do; `drum` 03:156) → sau 0/16 (tự soát, chưa chạy máy). K14 = 1 (beluga; máy HEAD = 1; `underwater`, `song`, `call` là từ thường). K4: ý "nước mang âm thanh xa hơn không khí" không có so sánh an toàn (không có vật quen nào cho bé nhìn thấy âm thanh đi trong nước); tả bằng kết quả (cá voi nghe nhau từ rất xa), không đòi hiểu cơ chế. Tự soát K3, K5, K8, K10, K13 đạt. Câu chính ≤ 10 từ; ví dụ ≤ 8; ≤ 3 ví dụ mỗi ô. Châu lục: cá voi lưng gù, cá voi xanh (mọi đại dương), hải cẩu Weddell (Nam Cực), chim cánh cụt vua (Nam Đại Dương), cá mú (Đại Tây Dương), ếch, hải âu.

## Khởi động

> Hai câu, DOK một, hai format. Bài này là bài thứ tám mươi bảy của Discoverer.
> - w1 ôn bài 2 (hôm trước): âm thanh đi qua mặt đất. Dựa trên bài 2 ô Through the ground ("Sound also travels through solids, like ground and wood.").
> - w2 ôn *Cá voi và rùa biển đi xa* (ba mươi sáu bài trước, rất xa). Không dùng ảnh cá voi ở w2 để khỏi trùng lượt với câu q6. Dựa trên `dai-duong/ca-voi-va-rua-bien-di-xa` ô Sea turtles ("Mother turtles come to the beach to lay eggs.").

### w1
id: 5e303dbd-90ad-44dc-be12-079541d8bc7d
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: am-thanh-quanh-ta/am-thanh-di-toi-tai
prompt.en: Sound can travel through the ground.
prompt.vi: Âm thanh có thể đi qua mặt đất.
image.brief: Dùng lại hình `explore_ground` ở bài `am-thanh-quanh-ta/am-thanh-di-toi-tai`. Từ khoá tìm ảnh (EN): African elephant herd walking by river
image.alt.en: A herd of elephants walking beside a river
image.alt.vi: Đàn voi đi bên bờ sông
answer: true
hint.en: Remember the elephants' feet.
hint.vi: Em nhớ bàn chân của đàn voi.
explanation_correct.en: Yes! Elephants feel rumbles through the ground.
explanation_correct.vi: Đúng rồi! Voi cảm nhận tiếng gầm trầm qua mặt đất.
explanation_wrong.en: It is true. Sound travels through solids like ground.
explanation_wrong.vi: Câu này đúng. Âm thanh đi qua vật rắn như mặt đất.
feedback_false.en: Think of a woodpecker drumming on a tree.
feedback_false.vi: Em nghĩ tới chim gõ kiến gõ vào thân cây.

### w2
id: ebafd0e0-ebde-43e5-b2a0-14481869d037
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: dai-duong/ca-voi-va-rua-bien-di-xa
prompt.en: Why do mother sea turtles come to the beach?
prompt.vi: Vì sao rùa biển mẹ lên bãi biển?
image.brief: Dùng lại hình `explore_turtle` ở bài `dai-duong/ca-voi-va-rua-bien-di-xa`. Từ khoá tìm ảnh (EN): Chelonia mydas; green sea turtle swimming
image.alt.en: A sea turtle swimming
image.alt.vi: Rùa biển đang bơi
hint.en: What do baby turtles hatch from?
hint.vi: Rùa con nở ra từ cái gì?
explanation_correct.en: Yes! They dig nests in the sand for their eggs.
explanation_correct.vi: Đúng rồi! Rùa mẹ đào tổ trong cát để đẻ trứng.
explanation_wrong.en: The answer is to lay eggs in the sand.
explanation_wrong.vi: Đáp án là để đẻ trứng trong cát.
> Ba ảnh mượn, `alt` chép đúng chỗ gốc. Hình câu hỏi app ẩn.

#### option w2_nest
correct: true
label.en: to lay eggs
label.vi: để đẻ trứng
image.brief: Dùng lại hình `q1_eggs` ở bài `dai-duong/ca-voi-va-rua-bien-di-xa`. Từ khoá tìm ảnh (EN): sea turtle nest eggs sand
image.alt.en: Round white eggs in a hole in the sand
image.alt.vi: Những quả trứng tròn trắng trong hố cát

#### option w2_ice
correct: false
feedback.en: Sea turtles like warm seas, not ice.
feedback.vi: Rùa biển thích biển ấm, không thích băng.
label.en: to find ice
label.vi: để tìm băng
image.brief: Dùng lại hình `q3_ice` ở bài `noi-song-tren-trai-dat/bien-va-dai-duong`. Từ khoá tìm ảnh (EN): Arctic sea ice
image.alt.en: Sea ice on a cold sea
image.alt.vi: Băng nổi trên biển lạnh

#### option w2_desert
correct: false
feedback.en: Turtles stay near the sea, not in deserts.
feedback.vi: Rùa biển ở gần biển, không vào sa mạc.
label.en: to cross a desert
label.vi: để đi qua sa mạc
image.brief: Dùng lại hình `explore_sahara` ở bài `noi-song-tren-trai-dat/sa-mac`. Từ khoá tìm ảnh (EN): Sahara dunes
image.alt.en: Big sand dunes in the Sahara
image.alt.vi: Những đồi cát lớn ở Xa-ha-ra

## Học

> Câu hỏi trục: Do calls travel through water, air, or both? · Tiếng kêu đi qua nước, không khí, hay cả hai?

> Bốn ô: cá voi hát (ý một), rạn san hô ồn ào (ý hai), nước mang âm thanh đi xa (ý ba), trên mặt nước (so sánh với không khí, làm ảnh giỏ "Qua không khí"). Ô cuối trả lời câu trục: ví dụ ba "so calls travel through both water and air". Câu hỏi dẫn là chính câu trục, nối với đề Chơi.
> Ghép ý chính với ô: ý một ghép ô Whale songs; ý hai ghép ô Busy reef; ý ba ghép ô Far and wide (đều nguyên câu). Nhờ dev chạy `validate --key-points`.

### explore
id: f5a4af71-719a-49f4-a255-df565b683b57
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_whale
label.en: Whale songs
label.vi: Bài hát cá voi
color: cham
sentence.en: Whales sing and call to each other across the sea.
sentence.vi: Cá voi hát và gọi nhau qua biển rộng.
fact.en: A humpback's song can last over ten minutes.
fact.vi: Một bài hát của cá voi lưng gù có thể dài hơn mười phút.
> [CẦN KIỂM] Cá voi lưng gù đực hát những bài dài mười tới hai mươi phút, lặp lại nhiều giờ. Nguồn (chưa mở): NOAA Fisheries, "Humpback whale", https://www.fisheries.noaa.gov/species/humpback-whale; Discovery of Sound in the Sea, "Humpback whale".
image.brief: [ảnh] Cá voi lưng gù bơi chếch dưới nước xanh, vây ngực dài trắng dang ra, phía sau có thêm một con thứ hai, chụp dưới nước; không thợ lặn, không người, không thuyền, không chữ. Khác ảnh cá voi mẹ con của *Cá voi và rùa biển đi xa*. Giỏ `tray_water` và thẻ từ `q1_songs` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): humpback whales swimming underwater
image.alt.en: Two humpback whales swimming in blue water
image.alt.vi: Hai con cá voi lưng gù bơi trong nước xanh
examples.1.en: humpback whales sing long, changing songs
examples.1.vi: cá voi lưng gù hát những bài dài, đổi dần
examples.2.en: a calf calls, and its mother answers
examples.2.vi: cá voi con gọi, cá voi mẹ đáp lại
examples.3.en: blue whales make very deep, low calls
examples.3.vi: cá voi xanh kêu những tiếng rất trầm

#### group explore_reef
label.en: Busy reef
label.vi: Rạn san hô ồn ào
color: vang_hoe
sentence.en: Fish, shrimps and seals make sounds under water too.
sentence.vi: Cá, tôm và hải cẩu cũng tạo ra âm thanh dưới nước.
fact.en: Some reef fish grunt and croak like frogs.
fact.vi: Vài loài cá ở rạn san hô kêu ục ục, ộp ộp như ếch.
> [CẦN KIỂM] Nhiều loài cá (cá lù đù, cá grunt, cá mú) tạo tiếng bằng cách rung bong bóng cá. Nguồn (chưa mở): Discovery of Sound in the Sea, "How do fish produce sounds?", https://dosits.org/; Smithsonian Ocean, "Fish sounds".
image.brief: [ảnh] Một rạn san hô đông cá nhiều màu dưới nước trong, có nắng, chụp ngang dưới nước; không thợ lặn, không người, không chữ. Lựa chọn `q3_reef` dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): busy coral reef many fish underwater
image.alt.en: Many colourful fish around a coral reef
image.alt.vi: Rất nhiều cá nhiều màu quanh rạn san hô
examples.1.en: some fish shake a bubble inside them
examples.1.vi: vài loài cá rung cái bong bóng trong bụng để kêu
examples.2.en: tiny shrimps snap their claws with a pop
examples.2.vi: những con tôm nhỏ bập càng kêu tách tách
examples.3.en: seals sing under the ice in winter
examples.3.vi: hải cẩu hát dưới lớp băng vào mùa đông

#### group explore_far
label.en: Far and wide
label.vi: Đi thật xa
color: gi_dong
sentence.en: Sound travels well in water, even farther than in air.
sentence.vi: Âm thanh đi tốt trong nước, còn xa hơn trong không khí.
fact.en: A blue whale's call can travel very far at sea.
fact.vi: Tiếng gọi của cá voi xanh có thể đi rất xa trong biển.
> [CẦN KIỂM] SK-159 vòng 2: fact đổi từ "nhanh hơn bốn lần" (nhanh khác xa, không mốc) sang ví dụ "đi xa". Tiếng gọi tần số thấp của cá voi xanh có thể nghe được ở khoảng cách hàng trăm tới hàng nghìn ki-lô-mét trong điều kiện thuận lợi; "cả một đại dương" là cách nói tròn, cần chuyên môn xem có quá không (nếu quá thì đổi "a very long way"). Nguồn (chưa mở): NOAA Ocean Explorer, "Sound in the sea"; Discovery of Sound in the Sea, "How far does sound travel?". Số cũ (bốn lần, 1 500 so 340 mét mỗi giây) chỉ còn ở dòng này, không còn trong chữ bé đọc. Phiên chính 10/12: chữ bé đọc bỏ cả "cả một đại dương" lẫn số km (Discoverer không dùng đơn vị, `fact_numbers`), chỉ còn "đi rất xa"; số liệu chỉ ở dòng này: nghe được cách hàng trăm km (NOAA, chưa mở).
image.brief: [ảnh] Biển xanh thẳm nhìn dưới nước, một cá voi cỡ vừa giữa khung, nhiều nước xanh quanh nó, chụp rộng; không thợ lặn, không người, không chữ. Khác ảnh `explore_far_below` của *Biển sâu tối tăm*. Lựa chọn `q2_water` và từ `underwater` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): whale open blue ocean underwater
image.alt.en: A whale swimming in wide blue water
image.alt.vi: Một con cá voi bơi giữa làn nước xanh rộng
examples.1.en: how do whales hear each other far away?
examples.1.vi: làm sao cá voi nghe được nhau từ rất xa?
examples.2.en: water carries a whale's call very far
examples.2.vi: nước mang tiếng cá voi đi rất xa
examples.3.en: in the dark sea, sound helps more than eyes
examples.3.vi: ở biển tối, âm thanh giúp ích hơn đôi mắt

#### group explore_above
label.en: Above the waves
label.vi: Trên mặt sóng
color: do_son
sentence.en: Above the waves, seabirds call through the air.
sentence.vi: Trên mặt sóng, chim biển gọi nhau qua không khí.
fact.en: Penguin parents find their chick by its call.
fact.vi: Chim cánh cụt bố mẹ tìm ra con mình nhờ tiếng kêu.
> [CẦN KIỂM] Chim cánh cụt vua, hoàng đế nhận ra con giữa đàn đông nhờ giọng kêu. Nguồn (chưa mở): Australian Antarctic Program, "Penguins"; Jouventin và Aubin 2002, "Acoustic systems are adapted to breeding ecologies", Animal Behaviour.
image.brief: [ảnh] Một đàn chim cánh cụt vua đứng trên bờ tuyết ven biển, chụp ngang (không con nào đang há mỏ kêu); không người, không tàu, không chữ. Giỏ `tray_air` và từ `call` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): king penguins colony snowy shore
image.alt.en: King penguins standing together on a snowy shore
image.alt.vi: Đàn chim cánh cụt vua đứng trên bờ tuyết
examples.1.en: a penguin's call travels through the air
examples.1.vi: tiếng chim cánh cụt đi qua không khí
examples.2.en: gulls call loudly from the rocks
examples.2.vi: hải âu kêu to trên những mỏm đá
examples.3.en: so calls travel through both water and air
examples.3.vi: nên tiếng kêu đi được qua cả nước và không khí

### new_words
id: cdb5c022-4080-44d4-bb55-aa99e10a6828
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: underwater, song, call

## Chơi

> Xếp vào hai giỏ (`sort_into_groups`): "Through water" · "Qua nước" và "Through air" · "Qua không khí". Sáu thẻ, ba và ba, toàn ảnh chụp. Bậc 2: bé xếp theo **chỗ tiếng kêu đi qua**, không theo chỗ con vật sống.
> Thẻ gần ranh giới: con ếch sống bên nước nhưng kêu trong không khí; hải cẩu (dưới nước) và sư tử biển (trên đá) trông giống nhau, chỉ khác chỗ đang kêu.
> Ảnh giỏ là ảnh ô Học (cá voi, chim cánh cụt); không thẻ nào là cá voi hay chim cánh cụt.
> SK-159: không đổi thẻ, nhãn, ảnh. `drum` ở 03:156 (ví dụ ô Busy reef) đã đổi thành "shake"; `drumming` ở feedback w1 (chim gõ kiến) là chỗ cho phép, giữ.

### tray
id: b1aecd0d-854c-4364-9ef1-211acabec136
type: sort_into_groups
version: 1
prompt.en: Does this call travel through water or air?
prompt.vi: Tiếng kêu này đi qua nước hay qua không khí?
messages.start.en: Look: is the animal under the water or above it?
messages.start.vi: Em nhìn xem: con vật đang ở dưới nước hay trên mặt nước?
messages.done.en: Great! Sound travels through both water and air.
messages.done.vi: Tuyệt! Âm thanh đi được qua cả nước và không khí.
> `prompt` tám từ; `start` mười từ; `done` tám từ. Chữ mới, **cần clip**.

#### group tray_water
label.en: Through water
label.vi: Qua nước
color: cham
image.brief: Dùng lại hình `explore_whale`. Từ khoá tìm ảnh (EN): humpback whales swimming underwater
image.alt.en: Two humpback whales swimming in blue water
image.alt.vi: Hai con cá voi lưng gù bơi trong nước xanh

#### group tray_air
label.en: Through air
label.vi: Qua không khí
color: do_son
image.brief: Dùng lại hình `explore_above`. Từ khoá tìm ảnh (EN): king penguins colony snowy shore
image.alt.en: King penguins standing together on a snowy shore
image.alt.vi: Đàn chim cánh cụt vua đứng trên bờ tuyết

#### item tray_beluga
label.en: Beluga
label.vi: Cá voi trắng
group: tray_water
feedback.en: Look where its head is. Water or air?
feedback.vi: Em nhìn đầu nó đang ở đâu. Trong nước hay trong không khí?
image.brief: [ảnh] Một con cá voi trắng (beluga) bơi dưới nước xanh, đầu tròn, chụp dưới nước hoang dã; không bể kính, không thợ lặn, không người, không chữ. Thẻ vuông 1:1. Lựa chọn `q3_beluga` và từ `beluga` dùng lại; bài 6 câu q3 dùng lại. Từ khoá tìm ảnh (EN): beluga whale underwater wild
image.alt.en: A white beluga whale swimming under water
image.alt.vi: Cá voi trắng bơi dưới nước

#### item tray_seal
label.en: Seal under the ice
label.vi: Hải cẩu dưới băng
group: tray_water
feedback.en: It lives on ice, but where is it now?
feedback.vi: Nó sống trên băng, nhưng bây giờ nó đang ở đâu?
image.brief: [ảnh] Một con hải cẩu (hải cẩu Weddell hay hải cẩu râu) bơi dưới lớp băng, thấy trần băng phía trên, chụp dưới nước; không thợ lặn, không người, không chữ. Thẻ vuông 1:1. Hình câu q5 dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): Weddell seal swimming under sea ice
image.alt.en: A seal swimming under a roof of ice
image.alt.vi: Hải cẩu bơi bên dưới lớp băng

#### item tray_grouper
label.en: Big grouper
label.vi: Cá mú lớn
group: tray_water
feedback.en: Fish live under the sea. Where does its boom go?
feedback.vi: Cá sống dưới biển. Tiếng kêu ùm của nó đi đâu?
image.brief: [ảnh] Một con cá mú khổng lồ đứng cạnh xác tàu đắm và cành cây dưới nước, chụp ngang; không thợ lặn, không lưỡi câu, không người, không chữ. Thẻ vuông 1:1. Lựa chọn `q3_grouper` dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): Atlantic goliath grouper underwater wreck
image.alt.en: A huge grouper fish beside an old shipwreck
image.alt.vi: Con cá mú khổng lồ bên xác tàu cũ
> [CẦN KIỂM] Cá mú khổng lồ kêu "ùm" trầm bằng bong bóng cá. Nguồn (chưa mở): Discovery of Sound in the Sea, "Goliath grouper"; Florida Fish and Wildlife Conservation Commission, "Goliath grouper".

#### item tray_frog
label.en: Frog by a pond
label.vi: Ếch bên bờ ao
group: tray_air
feedback.en: It lives by water. Is its head under water now?
feedback.vi: Nó sống gần nước. Lúc này đầu nó có ở dưới nước không?
image.brief: [ảnh] Một con ếch ngồi trên bờ ao hay lá súng, đầu và túi kêu ở trên mặt nước, đang kêu, chụp ngang mặt nước; không tay, không người, không chữ. Khác ếch của bài 1 (`explore_animal`). Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): frog calling at pond edge vocal sac
image.alt.en: A frog calling at the edge of a pond
image.alt.vi: Con ếch đang kêu bên bờ ao

#### item tray_sealion
label.en: Sea lion on a rock
label.vi: Sư tử biển trên đá
group: tray_air
feedback.en: It looks like a seal. Where is it barking?
feedback.vi: Nó trông giống hải cẩu. Nó đang sủa ở đâu?
image.brief: Dùng lại hình `tray_sealion` ở bài `am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong`. Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): sea lion barking on rock
image.alt.en: A sea lion barking on a rock
image.alt.vi: Sư tử biển đang sủa trên mỏm đá

#### item tray_gull
label.en: Gull on a log
label.vi: Hải âu trên khúc gỗ
group: tray_air
feedback.en: It is by the sea. Is it under the water?
feedback.vi: Nó ở cạnh biển. Nó có đang ở dưới nước không?
image.brief: [ảnh] Một con mòng biển (hải âu) đậu trên khúc gỗ nổi giữa nước, chụp ngang; không người, không thức ăn, không chữ. Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): seagull standing on log in water
image.alt.en: A gull standing on a log in the water
image.alt.vi: Hải âu đậu trên khúc gỗ giữa mặt nước
> `feedback` mọi thẻ tối đa mười từ, không gọi tên giỏ.

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Năm format: `fill_blank_bank` (q1), `single_choice` (q2), `multi_choice` (q3, **ba** đáp án đúng), `order_sequence` (q4, bốn thẻ giấy cắt), `true_false` (q5 Đúng, q6 Sai lời Na).
> Ảnh hiện trong lượt không lặp: w1 `explore_ground` (bài 2); w2 ba ảnh *Cá voi và rùa biển đi xa*; q1 ba ảnh; q2 ba ảnh; q3 bốn ảnh; q4 bốn hình giấy cắt; q5 `tray_seal`; q6 `explore_humpback` (mượn).

### q1
id: 040b86cb-0ed0-4376-846f-2af07761ce87
format: fill_blank_bank
version: 2
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `explore_turtle` ở bài `dai-duong/ca-voi-va-rua-bien-di-xa`. Từ khoá tìm ảnh (EN): Chelonia mydas; green sea turtle swimming
image.alt.en: A sea turtle swimming
image.alt.vi: Rùa biển đang bơi
sentence.en: A humpback calls for ten minutes. That is its {1}.
sentence.vi: Cá voi lưng gù kêu suốt mười phút. Đó là {1} của nó.
answers: q1_songs
hint.en: Humpbacks make long, changing sounds. What are they?
hint.vi: Cá voi lưng gù tạo ra những tiếng dài, đổi dần. Đó là gì?
explanation_correct.en: Yes! Humpbacks sing long songs under the sea.
explanation_correct.vi: Đúng rồi! Cá voi lưng gù hát những bài hát dài dưới biển.
explanation_wrong.en: The answer is song. Humpbacks sing long songs under water.
explanation_wrong.vi: Đáp án là bài hát. Cá voi lưng gù hát những bài dài dưới nước.
> Dựa trên ô Whale songs ("humpback whales sing long, changing songs").
> Câu Từ mới (SK-047): ô trống là từ core `song` (số nhiều thêm -s). Ba thẻ cùng là danh từ số nhiều, cùng ảnh chụp. Câu không có "sing". Hình câu hỏi app ẩn.

#### bank q1_songs
label.en: song
label.vi: bài hát
image.brief: Dùng lại hình `explore_whale`. Từ khoá tìm ảnh (EN): humpback whales swimming underwater
image.alt.en: Two humpback whales swimming in blue water
image.alt.vi: Hai con cá voi lưng gù bơi trong nước xanh

#### bank q1_splash
feedback.en: A splash is over in a moment. This goes on and on.
feedback.vi: Cú quẫy nước xong ngay. Tiếng này thì kéo dài mãi.
label.en: splash
label.vi: cú quẫy nước
image.brief: Dùng lại hình `q4_duck` ở bài `anh-sang-bong-va-cau-vong/mat-ho-guong-va-anh-sang-phan-chieu`.
image.alt.en: The duck splashing down onto the lake
image.alt.vi: Con vịt đáp xuống mặt hồ, té nước

#### bank q1_bubbles
feedback.en: Bubbles float up and pop. A call needs a voice.
feedback.vi: Bong bóng nổi lên rồi vỡ. Tiếng gọi thì cần giọng.
label.en: bubbles
label.vi: bong bóng nước
image.brief: Dùng lại hình `q5_oxygen` ở bài `cay-song-the-nao/la-lam-thuc-an-cho-cay`. Từ khoá tìm ảnh (EN): photosynthesis oxygen bubbles water plant underwater
image.alt.en: Water plant with tiny bubbles under water
image.alt.vi: Rong dưới nước có những bọt khí nhỏ

### q2
id: 48ed9604-ed71-41a8-88bd-7905e9a872cf
format: single_choice
version: 1
dok: 1
prompt.en: Where can a whale's call travel farthest?
prompt.vi: Tiếng cá voi đi được xa nhất ở đâu?
image.brief: Dùng lại hình `explore_reef`. Từ khoá tìm ảnh (EN): busy coral reef many fish underwater
image.alt.en: Many colourful fish around a coral reef
image.alt.vi: Rất nhiều cá nhiều màu quanh rạn san hô
hint.en: Think of how whales hear each other far away.
hint.vi: Em nghĩ tới cách cá voi nghe nhau từ rất xa.
explanation_correct.en: Yes! Water carries sound very far.
explanation_correct.vi: Đúng rồi! Nước mang âm thanh đi rất xa.
explanation_wrong.en: The answer is in water. Sound travels far there.
explanation_wrong.vi: Đáp án là trong nước. Âm thanh đi rất xa trong nước.
> Dựa trên ô Far and wide ("water carries a whale's call very far").
> DOK 1: nhớ ý chính ba. Hình câu hỏi app ẩn.

#### option q2_water
correct: true
label.en: in the sea
label.vi: trong nước biển
image.brief: Dùng lại hình `explore_far`. Từ khoá tìm ảnh (EN): whale open blue ocean underwater
image.alt.en: A whale swimming in wide blue water
image.alt.vi: Một con cá voi bơi giữa làn nước xanh rộng

#### option q2_air
correct: false
feedback.en: Air carries sound, but water carries it farther.
feedback.vi: Không khí mang được âm thanh, nhưng nước mang đi xa hơn.
label.en: in the air
label.vi: trong không khí
image.brief: Dùng lại hình `explore_sky` ở bài `nuoc-doi-dang/khong-khi-o-quanh-ta`. Từ khoá tìm ảnh (EN): clear blue sky flat grassy field
image.alt.en: A clear sky over a flat, grassy field
image.alt.vi: Bầu trời trong trên cánh đồng cỏ phẳng

#### option q2_space
correct: false
feedback.en: Space has no air or water to carry sound.
feedback.vi: Vũ trụ không có không khí hay nước để mang âm thanh.
label.en: in space
label.vi: ngoài vũ trụ
image.brief: Dùng lại hình `surface` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): Earth from space blue marble
image.alt.en: Earth seen from space
image.alt.vi: Trái Đất nhìn từ vũ trụ

### q3
id: 4bb416f8-4f4f-41d9-b270-dc97c9c9f4af
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these make sounds under water?
prompt.vi: Những con nào tạo ra âm thanh dưới nước?
instruction.en: Pick the right answer or answers.
instruction.vi: Chọn đáp án đúng, có thể hơn một.
image.brief: Dùng lại hình `explore_migrate` ở bài `dai-duong/ca-voi-va-rua-bien-di-xa`. Từ khoá tìm ảnh (EN): humpback whales migrating ocean
image.alt.en: Whales swimming from a cold sea to a warm sea
image.alt.vi: Cá voi bơi từ biển lạnh tới biển ấm
hint.en: Think of who you sorted in the game.
hint.vi: Em nhớ những con vật em đã xếp trong trò chơi.
explanation_correct.en: Yes! Their bodies shake, so they make sound.
explanation_correct.vi: Đúng rồi! Cơ thể chúng rung, nên chúng tạo ra âm thanh.
explanation_wrong.en: The beluga, grouper and reef fish make sounds.
explanation_wrong.vi: Cá voi trắng, cá mú và cá rạn san hô tạo ra âm thanh.
> Dựa trên ô Whale songs, ô Busy reef ("some fish shake a bubble inside them", "tiny shrimps snap their claws with a pop"). SK-159 (K10): feedback sao biển bỏ "bò chậm"; cá mú nhờ nhãn "reef fish" cùng ô Busy reef.
> DOK 2: áp ý chính một, hai; **ba đáp án đúng**. Sao biển không có cách tạo tiếng kêu. Hình câu hỏi app ẩn.
> [CẦN KIỂM] Sao biển không được ghi nhận là phát tiếng kêu. Nguồn (chưa mở): Discovery of Sound in the Sea, "Marine invertebrate sounds".

#### option q3_beluga
correct: true
label.en: a beluga
label.vi: cá voi trắng
image.brief: Dùng lại hình `tray_beluga`. Từ khoá tìm ảnh (EN): beluga whale underwater wild
image.alt.en: A white beluga whale swimming under water
image.alt.vi: Cá voi trắng bơi dưới nước

#### option q3_starfish
correct: false
feedback.en: A starfish has no voice. It stays quiet.
feedback.vi: Sao biển không có tiếng kêu. Nó im lặng.
label.en: a starfish
label.vi: sao biển
image.brief: Dùng lại hình `tray_starfish` ở bài `dai-duong/bo-bien-va-vung-trieu`. Từ khoá tìm ảnh (EN): sea star clinging rock low tide
image.alt.en: An orange starfish holding on to a wet rock
image.alt.vi: Con sao biển màu cam bám trên tảng đá ướt

#### option q3_grouper
correct: true
label.en: a big grouper
label.vi: cá mú lớn
image.brief: Dùng lại hình `tray_grouper`. Từ khoá tìm ảnh (EN): Atlantic goliath grouper underwater wreck
image.alt.en: A huge grouper fish beside an old shipwreck
image.alt.vi: Con cá mú khổng lồ bên xác tàu cũ

#### option q3_reef
correct: true
label.en: reef fish
label.vi: cá rạn san hô
image.brief: Dùng lại hình `explore_reef`. Từ khoá tìm ảnh (EN): busy coral reef many fish underwater
image.alt.en: Many colourful fish around a coral reef
image.alt.vi: Rất nhiều cá nhiều màu quanh rạn san hô

### q4
id: f1a62e32-66e1-411b-a8cd-c874491e4cf9
format: order_sequence
version: 1
dok: 2
prompt.en: A whale calf calls its mother. Put it in order.
prompt.vi: Cá voi con gọi mẹ. Em xếp theo thứ tự.
image.brief: Dùng lại hình `q4_call` (giấy cắt, cùng kiểu với bốn thẻ; app ẩn hình câu hỏi).
image.alt.en: A whale calf calling, its mother far away
image.alt.vi: Cá voi con đang gọi, cá voi mẹ ở xa
answer: q4_call, q4_travel, q4_hear, q4_swim
hint.en: The sound must reach the mother before she acts.
hint.vi: Âm thanh phải tới được cá voi mẹ thì mẹ mới làm gì.
explanation_correct.en: Yes! The call travels through water to the mother.
explanation_correct.vi: Đúng rồi! Tiếng gọi đi qua nước tới cá voi mẹ.
explanation_wrong.en: Calf calls, sound travels, mother hears, then swims back.
explanation_wrong.vi: Con gọi, âm thanh đi, mẹ nghe thấy, rồi mẹ bơi về.
> Dựa trên ô Whale songs ("a calf calls, and its mother answers") và ô Far and wide.
> DOK 2: áp ý chính một, ba vào một chuỗi. Bốn hình giấy cắt cùng cảnh dưới nước (một kiểu hình), thẻ dọc khoảng 0,72:1. Hình câu hỏi app ẩn.

#### item q4_hear
label.en: The mother hears it
label.vi: Cá voi mẹ nghe thấy
image.brief: [hình vẽ] Giấy cắt style E (SK-097), thẻ dọc khoảng 0,72:1: cùng biển xanh; cá voi mẹ to ở bên phải, quay đầu về phía trái; vài vòng cung giấy mảnh vừa chạm đầu cá voi mẹ; cá voi con nhỏ, mờ, ở xa bên trái. Không chữ, không mũi tên, không số.
image.alt.en: Sound rings reaching the mother whale
image.alt.vi: Những vòng âm thanh chạm tới cá voi mẹ

#### item q4_swim
label.en: The mother swims to her calf
label.vi: Cá voi mẹ bơi về với con
image.brief: [hình vẽ] Giấy cắt style E (SK-097), thẻ dọc khoảng 0,72:1: cùng biển xanh; cá voi mẹ và cá voi con bơi sát bên nhau; không còn vòng cung nào. Không chữ, không mũi tên, không số.
image.alt.en: The mother whale beside her calf
image.alt.vi: Cá voi mẹ bơi sát bên cá voi con

#### item q4_call
label.en: The calf calls
label.vi: Cá voi con gọi
image.brief: [hình vẽ] Giấy cắt style E (SK-097), thẻ dọc khoảng 0,72:1: biển xanh; cá voi con nhỏ ở bên trái, hai vòng cung giấy mảnh sát đầu nó; cá voi mẹ ở xa bên phải, mờ. Không chữ, không mũi tên, không số.
image.alt.en: A whale calf calling, its mother far away
image.alt.vi: Cá voi con đang gọi, cá voi mẹ ở xa

#### item q4_travel
label.en: The call travels through the water
label.vi: Tiếng gọi đi qua nước
image.brief: [hình vẽ] Giấy cắt style E (SK-097), thẻ dọc khoảng 0,72:1: cùng biển xanh; nhiều vòng cung giấy mảnh to dần ở giữa khung, giữa cá voi con (trái) và cá voi mẹ (phải), cả hai nhỏ và mờ ở hai mép. Không chữ, không mũi tên, không số.
image.alt.en: Sound rings spreading through the blue sea
image.alt.vi: Những vòng âm thanh lan qua biển xanh

### q5
id: 92440429-e918-41e1-a526-08204a064ff0
format: true_false
version: 1
dok: 2
prompt.en: Under the ice, seals can still hear each other call.
prompt.vi: Dưới lớp băng, hải cẩu vẫn nghe được nhau gọi.
image.brief: Dùng lại hình `tray_seal`. Từ khoá tìm ảnh (EN): Weddell seal swimming under sea ice
image.alt.en: A seal swimming under a roof of ice
image.alt.vi: Hải cẩu bơi bên dưới lớp băng
answer: true
hint.en: What fills the space under the ice?
hint.vi: Bên dưới lớp băng đầy thứ gì?
explanation_correct.en: Yes! Their calls travel well through the water.
explanation_correct.vi: Đúng rồi! Tiếng gọi của chúng đi tốt qua nước.
explanation_wrong.en: It is true. Water carries their calls far.
explanation_wrong.vi: Câu này đúng. Nước mang tiếng gọi của chúng đi xa.
feedback_false.en: Sound travels well in water. Is there water there?
feedback_false.vi: Âm thanh đi tốt trong nước. Dưới băng có nước không?
> Dựa trên ô Busy reef ("seals sing under the ice in winter") và ô Far and wide. DOK 2: áp ý chính ba vào nơi mới (dưới băng). [CẦN KIỂM] Hải cẩu Weddell hát và gọi nhau dưới băng Nam Cực. Nguồn (chưa mở): Australian Antarctic Program, "Weddell seals"; Discovery of Sound in the Sea, "Weddell seal".

### q6
id: c9542031-74f7-4ac4-8de6-b180ee49ec9a
format: true_false
version: 1
dok: 3
misconception: sea_is_silent
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Whales live deep in the sea. So they live in silence.
statement.vi: Cá voi sống sâu dưới biển. Vậy chúng sống trong im lặng.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `explore_humpback` ở bài `dai-duong/ca-voi-va-rua-bien-di-xa`. Từ khoá tìm ảnh (EN): humpback whale mother calf underwater NOAA
image.alt.en: A big whale and a baby whale swimming
image.alt.vi: Cá voi mẹ và cá voi con bơi cạnh nhau
hint.en: How does a calf find its mother in the sea?
hint.vi: Cá voi con tìm mẹ giữa biển bằng cách nào?
explanation_correct.en: The sea is full of sounds. Sound travels well in water.
explanation_correct.vi: Biển đầy âm thanh. Âm thanh đi tốt trong nước.
explanation_wrong.en: Na mixed it up. Whales sing and call all the time.
explanation_wrong.vi: Na nhầm rồi. Cá voi hát và gọi nhau suốt.
feedback_true.en: Think of the reef fish, the seals and whale songs.
feedback_true.vi: Em nghĩ tới cá rạn san hô, hải cẩu và bài hát cá voi.
> Dựa trên ô Whale songs, ô Busy reef và ô Far and wide.
> DOK 3: bắt lỗi "dưới biển sâu thì im lặng" (từ kinh nghiệm: người lặn xuống nước nghe ít). Lời Na hai câu, bảy và năm từ. `explanation_correct` đúng chữ `correction` của `sea_is_silent`.

## Từ vựng

### underwater
id: a0e40de5-af54-4969-9d19-acef3286ce1e
tier: core
term.en: underwater
term.vi: dưới nước
example.en: Whales can hear each other underwater.
example.vi: Cá voi nghe được nhau dưới nước.
image.brief: Dùng lại hình `explore_far`. Từ khoá tìm ảnh (EN): whale open blue ocean underwater
image.alt.en: A whale swimming in wide blue water
image.alt.vi: Một con cá voi bơi giữa làn nước xanh rộng

### song
id: f40caac7-9004-41a1-802d-2891b8c2936e
tier: core
term.en: song
term.vi: bài hát; tiếng hót
example.en: The humpback sings a long song.
example.vi: Cá voi lưng gù hát một bài hát dài.
image.brief: Dùng lại hình `explore_humpback` ở bài `dai-duong/ca-voi-va-rua-bien-di-xa`. Từ khoá tìm ảnh (EN): humpback whale mother calf underwater NOAA
image.alt.en: A big whale and a baby whale swimming
image.alt.vi: Cá voi mẹ và cá voi con bơi cạnh nhau

### call
id: 93ac90e2-497b-48c5-9ed6-6145239511fd
tier: core
term.en: call
term.vi: tiếng gọi; gọi nhau
example.en: A penguin knows its chick's call.
example.vi: Chim cánh cụt nhận ra tiếng gọi của con mình.
image.brief: Dùng lại hình `explore_above`. Từ khoá tìm ảnh (EN): king penguins colony snowy shore
image.alt.en: King penguins standing together on a snowy shore
image.alt.vi: Đàn chim cánh cụt vua đứng trên bờ tuyết

### beluga
id: a70099f4-5617-406d-98fc-0fd6080cc78c
tier: extra
term.en: beluga
term.vi: cá voi trắng
example.en: Belugas chirp and whistle under the sea.
example.vi: Cá voi trắng kêu líu lo và huýt sáo dưới biển.
image.brief: Dùng lại hình `tray_beluga`. Từ khoá tìm ảnh (EN): beluga whale underwater wild
image.alt.en: A white beluga whale swimming under water
image.alt.vi: Cá voi trắng bơi dưới nước

## Thưởng

### snapping_shrimp_card
id: 23f9f1b1-7399-46b6-a587-9de90cffa677
set: nature_sounds
rarity: common
name.en: Snapping shrimp
name.vi: Tôm gõ mõ
tag.en: A claw that pops
tag.vi: Chiếc càng nổ lách tách
fact.en: Its claw snaps so fast it makes a loud pop.
fact.vi: Càng của nó khép nhanh đến mức tạo ra tiếng nổ to.
image.brief: [ảnh] Một con tôm gõ mõ (họ Alpheidae) trên nền cát dưới nước, thấy rõ một càng to hơn càng kia, cạnh nó là một con cá bống, chụp gần; không tay, không người, không chữ. Thẻ vuông. Từ khoá tìm ảnh (EN): snapping shrimp goby Alpheus
image.alt.en: A shrimp with one huge claw beside a small fish
image.alt.vi: Con tôm có một càng rất to, nằm cạnh một chú cá nhỏ
> [CẦN KIỂM] Càng khép nhanh tạo bọt khí vỡ, tiếng nổ thuộc loại to nhất dưới biển. Nguồn (chưa mở): Discovery of Sound in the Sea, "Snapping shrimp"; Versluis và cộng sự 2000, "How snapping shrimp snap", Science. `fact` mười từ EN.

## Ghi chú cho hoạ sĩ

- **Hình giấy cắt style E (bốn):** câu q4, bốn thẻ dọc khoảng 0,72:1 cùng cảnh biển xanh: cá voi con gọi (hai vòng cung sát đầu), vòng cung lan giữa biển, vòng cung chạm cá voi mẹ, mẹ con bơi sát nhau. Cá voi vẽ hình dáng cá voi lưng gù đơn giản. **Không mũi tên, không chữ, không số.**
- **Ảnh mới cần tìm (mười):** ô Học `explore_whale` (hai cá voi lưng gù bơi chếch), `explore_reef` (rạn san hô), `explore_far` (cá voi cỡ vừa giữa biển xanh), `explore_above` (đàn chim cánh cụt vua trên bờ tuyết); thẻ Chơi `tray_beluga`, `tray_seal`, `tray_grouper`, `tray_frog`, `tray_gull`; thẻ `snapping_shrimp_card`.
- **Ảnh mượn:** `explore_ground`, `tray_sealion` (bài 2, bài 1); `explore_turtle`, `q1_eggs`, `explore_migrate`, `explore_humpback` (*Cá voi và rùa biển đi xa*); `q3_ice` (*Biển và đại dương*, Explorer); `explore_sahara` (*Sa mạc*, Explorer); `w1_stone` (*Vì sao ta phải thở*); `explore_block` (*Bóng từ đâu ra?*); `explore_sky` (*Không khí ở quanh ta*); `surface` (*Đất và nước trên Trái Đất*); `tray_starfish` (*Bờ biển và vùng triều*).
- **Số chỗ dùng mỗi ảnh (tối đa ba):** `explore_whale` ba (ô Học, giỏ, thẻ từ q1); `explore_above` ba (ô Học, giỏ, từ call); `explore_far` ba (ô Học, lựa chọn q2, từ underwater); `explore_reef` ba (ô Học, hình câu q2 ẩn, lựa chọn q3); `tray_beluga` ba (thẻ Chơi, lựa chọn q3, từ beluga); `tray_seal` hai; `tray_grouper` hai; `explore_humpback` hai (hình câu q6, từ song); `explore_turtle` hai (hình câu w2 và q1, đều ẩn); `explore_migrate` một (hình câu q3, ẩn); hình câu q4 (ẩn) dùng lại thẻ `q4_call`.
- **Ảnh giỏ khác loài với thẻ:** giỏ Qua nước là cá voi lưng gù, thẻ là cá voi trắng (trắng, đầu tròn, không vây dài) nên khác hình; giỏ Qua không khí là chim cánh cụt, thẻ chim là hải âu đậu trên khúc gỗ (nhãn đổi thành "Gull on a log" 03/12 cho khớp ảnh).
- **Đúng khoa học:** hải cẩu ở `tray_seal` phải dưới nước; sư tử biển ở `tray_sealion` trên đá; ếch `tray_frog` đầu trên mặt nước; cá voi trắng ảnh hoang dã, không bể.
- **Màu:** Học: Bài hát cá voi `cham`, Rạn san hô ồn ào `vang_hoe`, Đi thật xa `gi_dong`, Trên mặt sóng `do_son`. Giỏ: Qua nước `cham`, Qua không khí `do_son`.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm, có `fact`), `word_list` (underwater, song, call).
  - Chơi: `sort_into_groups` (`tray`), hai giỏ, sáu thẻ (ba và ba). `thinking_tool: cluster`.
  - Khởi động: w1 `true_false` Đúng (trỏ bài 2), w2 `single_choice` (trỏ *Cá voi và rùa biển đi xa*).
  - Quiz: `fill_blank_bank` (q1), `single_choice` (q2, ba lựa chọn), `multi_choice` (q3, bốn lựa chọn, **ba** đúng), `order_sequence` (q4, bốn thẻ giấy cắt), `true_false` (q5 Đúng; q6 Sai, `speaker: na`, `misconception: sea_is_silent`). DOK 1, 1, 2, 2, 2, 3.
- **SK-159:** chỉ đổi chữ (ví dụ, giải thích, feedback); không đổi khối, ảnh, thẻ; `version` giữ. Ô Học đổi ví dụ ô Far and wide (câu hỏi dẫn) và ô Above the waves (ví dụ ba trả lời câu trục).
- **Màn Chơi, ví dụ để kiểm:** kéo Ếch bên bờ ao vào "Through water" → thẻ nảy về, in `feedback` "It lives by water. Is its head under water now?"; đặt vào "Through air" → vào giỏ; xếp hết → `done`.
- **Giọng đọc:** nghe thử VI "cá voi lưng gù", "cá voi trắng", "cá mú", "tôm gõ mõ", "ụt ịt", "Xa-ha-ra"; EN "humpback", "beluga", "grouper", "penguin".
- **Từ EN có thể ngoài Starters/Movers:** underwater, song, call, beluga, humpback, grouper, reef, seal, sea lion, gull, penguin, calf, starfish, shrimp, claw.
