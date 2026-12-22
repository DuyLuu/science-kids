---
id: a6158007-2b79-4a79-8246-490116338df9
topic: bao-ve-thien-nhien
slug: con-nguoi-thay-doi-noi-song
order: 4
stage: core
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
thinking_tool: spectrum
---

## Tiêu đề
en: People change habitats
vi: Con người thay đổi nơi sống: rừng, sông, biển
> Khớp từng chữ danh mục (`content/syllabus.json`, key `living-things-and-the-environment`, bài 4).

## Mục tiêu
en: I can describe how people change forests, rivers and seas.
vi: Em kể được con người làm rừng, sông và biển thay đổi thế nào.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-098, ngày 03/12/2026. Mọi dòng `id:` để trống.
> Lesson Oak *changing-environments-land-development-and-deforestation*, *changing-environments-waste-creation-and-pollution* (chỉ lấy mục tiêu). Bài gộp phá rừng, rác và ô nhiễm (bản rà 20/11 mục 4, gộp ô nhiễm của #8, #9 về đây). Explorer *Bảo vệ những nơi sống nhỏ* đã nói rác hại nơi sống nhỏ; bài này nói nơi sống lớn: rừng, sông, biển.
> Giọng (ticket SK-098): nói việc xảy ra, không đổ lỗi cho bé hay gia đình, không chữ "bad people", không kêu gọi mua bán, quyên góp. Không ảnh cháy rừng có lửa, không bãi rác, không biển đầy rác, không con vật mắc rác. Ô cuối là chuyện sông sạch lại, con vật quay về.

## Ý chính
1.en: Food, water and a hiding place make a habitat.
1.vi: Thức ăn, nước và chỗ nấp tạo nên một nơi sống.
> SK-168 (D3, K1): ý chính một không còn mở bằng thuật ngữ "habitat"; câu nói trước ba thứ cụ thể, rồi mới đặt tên. Ô Habitats giữ câu cái ao (K3: tả cảnh quen trước, đặt tên sau), nên ý một ghép ô theo ba từ chung "food, water, hiding place", không nguyên câu; dev chạy lại `validate --key-points`.
2.en: When forests are cut down, animals lose their homes.
2.vi: Khi rừng bị chặt, con vật mất nhà.
3.en: Rubbish and dirty water can harm rivers and seas.
3.vi: Rác và nước bẩn có thể làm hại sông và biển.
> Từ khái niệm nơi sống tới hai cách con người làm nơi sống thay đổi: lấy đất (rừng) và làm bẩn (sông, biển). Chín; chín; chín từ.
> K1–K16 (SK-160, 10/12): K3 ô Học mở bằng cái ao, rừng mưa quen thuộc; K5 câu hỏi dẫn ở ví dụ 1 ô Habitats ("where do orangutans live?"), mạch kể từ ô một tới ô cuối, ô cuối "Getting better" trả lời câu trục (sông sạch thì cá, chim, rái cá quay về); mọi câu Quiz có dòng `> dựa trên ô` (8/8, SK-160 vòng 2); K8 ô đầu tả cái ao trước, "habitat" nói sau ở ví dụ và nhãn; K10 mọi lựa chọn dùng điều ô Học bài này đã nói; K13 q2, q3, q4, q6 có "vì/nên" hay chuỗi; K14 dự kiến 3 (habitat, litter, pollution; bỏ `shelter`, nói "a hiding place"; `bare` từ thường); K15 một sự kiện mỗi câu; K16 không chữ số, fact không đơn vị. Giọng: không tên nước, không "you/em" ở việc hại; ô hồi phục `explore_better`.
> [CẦN KIỂM] Mất nơi sống là mối đe doạ lớn nhất với các loài trên cạn; rác nhựa và nước bẩn hại sông, biển. Nguồn (chưa mở): IUCN, "Habitat loss"; NOAA Marine Debris Program, "What is marine debris?", https://marinedebris.noaa.gov/.

## Khởi động

> Hai câu, DOK một, hai format. Bài này là bài thứ chín mươi lăm của Discoverer.
> - w1 ôn bài 3 (hôm trước): rái cá biển ăn nhím biển, không ăn tảo bẹ (đáp án Sai, cân Đúng/Sai cả chủ đề).
> - w2 ôn *Hồ, đầm và vùng ngập nước* (ba mươi mốt bài trước, rất xa): vùng ngập nước là nơi sống của chim di cư. Mở đường cho ý chính một.

### w1
id: ebeeb7a4-f3c8-4479-9f24-e7dbd57f9f45
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: bao-ve-thien-nhien/khi-mot-loai-bien-mat
prompt.en: Sea otters eat kelp.
prompt.vi: Rái cá biển ăn tảo bẹ.
image.brief: Dùng lại hình `explore_species` ở bài `bao-ve-thien-nhien/khi-mot-loai-bien-mat`. Từ khoá tìm ảnh (EN): sea otter floating on back
image.alt.en: A sea otter floating on its back
image.alt.vi: Con rái cá biển nằm ngửa nổi trên mặt nước
answer: false
hint.en: Remember the kelp forest chain.
hint.vi: Em nhớ chuỗi ở rừng tảo bẹ.
explanation_correct.en: Sea otters eat sea urchins. Urchins eat kelp.
explanation_correct.vi: Rái cá biển ăn nhím biển. Nhím biển ăn tảo bẹ.
explanation_wrong.en: Otters eat urchins, so the kelp can grow.
explanation_wrong.vi: Rái cá ăn nhím biển, nhờ vậy tảo bẹ mọc được.
feedback_true.en: Who nibbles the kelp, and who eats them?
feedback_true.vi: Ai gặm tảo bẹ, và ai ăn con vật đó?

### w2
id: 657850b3-c81e-404b-a952-0335e0fbda9c
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: song-ho-va-vong-tuan-hoan-nuoc/ho-dam-va-vung-ngap-nuoc
prompt.en: Where do migrating birds stop to rest and feed?
prompt.vi: Chim di cư dừng chân nghỉ và kiếm ăn ở đâu?
image.brief: Dùng lại hình `explore_hollow` ở bài `song-ho-va-vong-tuan-hoan-nuoc/ho-dam-va-vung-ngap-nuoc`. Từ khoá tìm ảnh (EN): Crater Lake Oregon caldera NPS
image.alt.en: A deep blue lake inside a round, rocky rim
image.alt.vi: Hồ xanh thẫm nằm trong vành đá tròn
hint.en: Think of shallow water full of plants and insects.
hint.vi: Em nghĩ tới vùng nước nông nhiều cây cỏ và sâu bọ.
explanation_correct.en: Yes! Wetlands give birds food and a safe rest.
explanation_correct.vi: Đúng rồi! Vùng ngập nước cho chim thức ăn và chỗ nghỉ an toàn.
explanation_wrong.en: The wetland. Birds rest and feed there.
explanation_wrong.vi: Đáp án là vùng ngập nước. Chim nghỉ và kiếm ăn ở đó.
> Ba ảnh mượn, `alt` chép đúng chỗ gốc. Hình câu hỏi app ẩn; hình là hồ miệng núi lửa, không phải vùng ngập nước, để không tả sẵn đáp án.

#### option w2_wetland
correct: true
label.en: a wetland
label.vi: vùng ngập nước
image.brief: Dùng lại hình `explore_birds` ở bài `song-ho-va-vong-tuan-hoan-nuoc/ho-dam-va-vung-ngap-nuoc`. Từ khoá tìm ảnh (EN): cranes resting shallow wetland USFWS
image.alt.en: A big flock of cranes resting in a shallow wetland
image.alt.vi: Đàn sếu lớn nghỉ chân trong vùng ngập nước nông

#### option w2_desert
correct: false
feedback.en: A desert has little water or food for birds.
feedback.vi: Sa mạc có rất ít nước và thức ăn cho chim.
label.en: a dry desert
label.vi: sa mạc khô
image.brief: Dùng lại hình `explore_recall` ở bài `cay-song-the-nao/cay-thich-nghi-voi-noi-kho`. Từ khoá tìm ảnh (EN): dry desert few yellow flowers
image.alt.en: A dry desert with a few yellow flowers
image.alt.vi: Sa mạc khô có vài khóm hoa vàng

#### option w2_glacier
correct: false
feedback.en: A glacier is ice. Birds find little food there.
feedback.vi: Sông băng toàn là băng. Chim khó tìm thức ăn ở đó.
label.en: a glacier
label.vi: sông băng
image.brief: Dùng lại hình `explore_glacier` ở bài `nuoc-doi-dang/bang-o-hai-cuc-va-tren-nui-cao`. Từ khoá tìm ảnh (EN): valley glacier Alaska NPS
image.alt.en: A wide band of ice between mountains
image.alt.vi: Dải băng rộng nằm giữa những ngọn núi

## Học

> Câu hỏi trục: How do people change animal homes? Can they get better? · Con người làm nơi ở của con vật thay đổi thế nào? Chúng có tốt lên được không?

> Bốn ô: nơi sống là gì (ý một), rừng bị chặt (ý hai), sông và biển bị bẩn (ý ba), sông sạch lại (ví dụ hy vọng, nối sang bài 6). Ô cuối Getting better trả lời nửa sau câu trục: sông sạch lại thì cá, chim, rái cá quay về.
> Ghép ý chính với ô: ý một ghép ô Habitats (ô tả cái ao trước, ý chính nói "habitat" sau; chung food, water, hiding place); ý hai ghép ô Forests; ý ba ghép ô Rivers and seas (đều nguyên câu). Ô Getting better chung "river" với ý ba (một từ). Nhờ dev chạy lại `validate --key-points` (SK-160 đổi câu ô một).
> Ví dụ khắp thế giới: rừng mưa A-ma-dôn, Bóc-nê-ô (đười ươi), sông ở châu Âu (rái cá quay về); ví dụ gần bé (ruộng, ao, sông quê) ở ô và câu hỏi.

### explore
id: 445b77bc-8109-49a9-8a2c-a2d0dbb93d3a
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_habitat
label.en: Habitats
label.vi: Nơi sống
color: cham
sentence.en: A pond gives frogs food, water and a hiding place.
sentence.vi: Cái ao cho ếch thức ăn, nước và chỗ nấp.
fact.en: A big rainforest tree can be home to many insects.
fact.vi: Một cây to trong rừng mưa có thể là nhà của rất nhiều loài sâu bọ.
> [CẦN KIỂM] Một cây gỗ lớn trong rừng mưa có thể có hàng trăm loài côn trùng (số chỉ ở ghi chú). Nguồn (chưa mở): Smithsonian Tropical Research Institute, "Insects in the canopy"; Erwin 1982, "Tropical forests: their richness in Coleoptera", The Coleopterists Bulletin.
image.brief: [ảnh] Một con suối nhỏ chảy giữa rừng mưa nhiệt đới rậm, cây cao, dây leo, dương xỉ, chụp ngang tầm; không người, không cầu, không lối đi, không chữ. Thẻ từ `q1_habitat` và từ `habitat` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): rainforest stream lush ferns tall trees
image.alt.en: A small stream running through a thick rainforest
image.alt.vi: Con suối nhỏ chảy giữa rừng mưa rậm rạp
examples.1.en: where do orangutans live? in a rainforest
examples.1.vi: đười ươi sống ở đâu? trong rừng mưa
examples.2.en: a coral reef is a habitat for fish
examples.2.vi: rạn san hô là nơi sống của cá
examples.3.en: a hollow tree is a home for owls
examples.3.vi: hốc cây là nhà của cú

#### group explore_forest
label.en: Forests
label.vi: Rừng
color: nau_dat
sentence.en: When forests are cut down, animals lose their homes.
sentence.vi: Khi rừng bị chặt, con vật mất nhà.
fact.en: Orangutans need big forests to find enough fruit.
fact.vi: Đười ươi cần những khu rừng rộng mới tìm đủ quả để ăn.
> [CẦN KIỂM] Đười ươi đi xa trong rừng để tìm cây có quả chín. Nguồn (chưa mở): WWF, "Orangutan"; Smithsonian's National Zoo, "Orangutan" (WWF hay chặn máy, cần nguồn thứ hai mở được).
image.brief: [ảnh] Chụp từ trên cao: mép rừng nhiệt đới xanh thẫm giáp những ô ruộng, đồi trồng thẳng hàng; ranh giới rõ; không lửa, không khói, không gốc cây bị chặt cận cảnh, không máy móc, không người, không chữ. Lựa chọn `q2_lose` dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): rainforest edge farmland aerial view
image.alt.en: Thick forest next to fields where forest once grew
image.alt.vi: Rừng rậm nằm sát những cánh đồng từng là rừng
examples.1.en: forests are cleared for farms and roads
examples.1.vi: rừng bị phát quang để làm ruộng, làm đường
examples.2.en: birds lose their nesting trees
examples.2.vi: chim mất cây làm tổ
examples.3.en: monkeys cannot cross wide fields
examples.3.vi: khỉ không vượt qua được những cánh đồng rộng

#### group explore_water
label.en: Rivers and seas
label.vi: Sông và biển
color: do_son
sentence.en: Rubbish and dirty water can harm rivers and seas.
sentence.vi: Rác và nước bẩn có thể làm hại sông và biển.
fact.en: Some sea turtles mistake floating plastic bags for jellyfish.
fact.vi: Có những con rùa biển tưởng túi ni lông trôi nổi là sứa.
> [CẦN KIỂM] Rùa da và nhiều loài rùa biển ăn sứa, có thể nuốt nhầm túi nhựa. Nguồn (chưa mở): NOAA Marine Debris Program, "Sea turtles and marine debris"; Schuyler và cộng sự 2014, Conservation Biology. Ảnh ô không có rùa (không con vật mắc rác).
image.brief: [ảnh] Một chai nhựa mắc trong cỏ ở mép sông, nước vẫn trong, chụp gần ngang mặt nước (ảnh đã chọn có một chai); **ít rác**, không bãi rác, không con vật, không người, không nhãn hiệu đọc được, không chữ. Thẻ từ `q1_litter` và từ `litter` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): plastic bottle caught riverbank grass
image.alt.en: A plastic bottle caught in grass at the river's edge
image.alt.vi: Một chai nhựa mắc trong cỏ ở mép sông
examples.1.en: like leaf boats, rubbish floats out to sea
examples.1.vi: như những chiếc thuyền lá, rác trôi theo sông ra biển
> version giữ (SK-168 D7, K4): ví dụ 1 thêm so sánh đời thường (thuyền lá thả xuống dòng nước).
> [CẦN KIỂM] SK-168 (D7): chỗ khác thật của so sánh thuyền lá: thuyền lá nhẹ, mềm, tan theo thời gian; rác nhựa thì không tan, có thể trôi rất xa và ở lại lâu. Bé chỉ cần ý "dòng nước cuốn đồ trôi đi".
examples.2.en: mud from bare hills makes rivers cloudy
examples.2.vi: đất từ đồi trọc làm sông đục
examples.3.en: dirty water is hard for fish to breathe
examples.3.vi: nước bẩn làm cá khó thở

#### group explore_better
label.en: Getting better
label.vi: Tốt dần lên
color: vang_hoe
sentence.en: Clean rivers bring fish and birds back.
sentence.vi: Sông sạch trở lại thì cá và chim quay về.
fact.en: Otters returned to many rivers once the water was cleaned.
fact.vi: Rái cá đã quay về nhiều dòng sông sau khi nước được làm sạch.
> [CẦN KIỂM] Rái cá Á-Âu quay lại hầu hết các sông ở Anh sau khi nước sông sạch hơn từ những năm 1980. Nguồn (chưa mở): Environment Agency (UK), "Otters return to every county in England"; The Wildlife Trusts, "Eurasian otter".
image.brief: [ảnh] Một con chim bói cá đậu bên dòng sông nước trong, chụp ngang; không người, không rác, không chữ. Ảnh đã chọn: chim đậu trên bờ dốc sát sông, không phải trên cành. Hình câu q5 dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): kingfisher perched clear river bank
image.alt.en: A kingfisher sitting beside a clear river
image.alt.vi: Chim bói cá đậu bên dòng sông trong
examples.1.en: trees planted on the banks hold the soil
examples.1.vi: cây trồng ở hai bờ giữ đất lại
examples.2.en: rubbish is picked out of the water
examples.2.vi: rác được vớt khỏi mặt nước
examples.3.en: fish, otters and kingfishers come back
examples.3.vi: cá, rái cá và bói cá quay về

### new_words
id: 577aa95c-734e-4847-ab46-72bc3a8c65b5
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: habitat, pollution, litter

## Chơi

> Trục `arrange_board` `axis` (`spectrum`), bậc 2: "Fewest animals" → "Most animals", bốn ô, ô mốc cuối (rừng tự nhiên), ba thẻ bé đặt. Bốn ảnh chụp cảnh, không con vật trong ảnh: bé suy số con vật từ số loại cây, nước, chỗ nấp (ý chính một), không đếm con vật trên hình.
> Thẻ khó: ruộng một loại cây (xanh tốt nhưng chỉ một loại cây) và công viên có cây và ao.
> Kiểm trùng Quiz: câu q4 xếp đường đi của chai nhựa, không xếp nơi sống.
> [CẦN KIỂM] Thứ tự đa dạng sinh vật: đất trống < ruộng độc canh < công viên có cây và ao < rừng tự nhiên. Nguồn (chưa mở): Royal Society for the Protection of Birds, "Gardens and parks for wildlife"; Encyclopaedia Britannica, "Biodiversity loss: agriculture".

### arrange
id: b834693f-bdf6-46cf-a7b4-c7a584dfd54a
type: arrange_board
version: 1
layout: axis
prompt.en: Order these places by how many animals live there.
prompt.vi: Em xếp các nơi theo số con vật sống ở đó.
fixed: arrange_s4
axis.low.en: Fewest animals
axis.low.vi: Ít con vật nhất
axis.high.en: Most animals
axis.high.vi: Nhiều con vật nhất
messages.start.en: The wild forest is set. Where do fewer live?
messages.start.vi: Rừng tự nhiên đã đặt sẵn. Nơi nào có ít con vật hơn?
messages.done.en: Great! Wild places are home to the most life.
messages.done.vi: Tuyệt! Nơi hoang dã là nhà của nhiều sinh vật nhất.
> `prompt` chín từ; `start` năm và bốn từ; `done` chín từ. Chữ mới, **cần clip**.

#### slot arrange_s1
answer: arrange_bare

#### slot arrange_s2
answer: arrange_field

#### slot arrange_s3
answer: arrange_park

#### slot arrange_s4
answer: arrange_wild

#### card arrange_park
label.en: Park with a pond
label.vi: Công viên có ao
feedback.en: Trees, bushes and a pond. Who might live here?
feedback.vi: Có cây, bụi và ao. Những ai có thể sống ở đây?
image.brief: [ảnh] Một công viên có cây to, bụi cây, một cái ao có lau sậy ven bờ, chụp ngang; không người, không ghế, biển, đèn có chữ, không chữ. Thẻ vuông 1:1. Hình câu q1 dùng lại (app ẩn) (hai chỗ). Từ khoá tìm ảnh (EN): park pond reeds trees bushes no people
image.alt.en: A park with big trees, bushes and a reedy pond
image.alt.vi: Công viên có cây to, bụi cây và ao lau sậy

#### card arrange_wild
label.en: Wild forest
label.vi: Rừng tự nhiên
image.brief: [ảnh] Rừng mưa tự nhiên nhiều tầng: cây cao, cây nhỡ, dây leo, cây bụi, chụp từ trong rừng hay bìa rừng; không người, không lối đi, không chữ. Thẻ vuông 1:1. Khác ảnh `explore_habitat` (không có suối). Hình câu q2 (app ẩn) dùng lại (hai chỗ); 05 w1 mượn. Từ khoá tìm ảnh (EN): tropical rainforest layers interior
image.alt.en: A thick, wild rainforest with many layers
image.alt.vi: Rừng mưa hoang dã rậm rạp, nhiều tầng cây
> Thẻ ô mốc, không cần `feedback`.

#### card arrange_bare
label.en: Bare ground
label.vi: Bãi đất trống
feedback.en: Is there anything to eat or hide under here?
feedback.vi: Ở đây có gì để ăn hay để nấp không?
image.brief: [ảnh] Một bãi đất trống vừa san phẳng, đất nâu đỏ, không cây cỏ, phía xa có đồi, chụp ngang; không máy móc, không người, không biển báo, không rác, không chữ. Thẻ vuông 1:1. Bài 5 câu w1 và từ `bare` dùng lại. Từ khoá tìm ảnh (EN): bare cleared land red soil no vegetation
image.alt.en: Flat, bare ground with no plants
image.alt.vi: Bãi đất bằng phẳng, trơ trụi, không cây cỏ

#### card arrange_field
label.en: Field of one crop
label.vi: Ruộng một loại cây
feedback.en: Only one kind of plant grows here. Who can live?
feedback.vi: Ở đây chỉ trồng một loại cây. Những ai sống được?
image.brief: [ảnh] Một cánh đồng ngô (hay lúa mì) rộng, cây cùng một loại trồng thẳng hàng tới chân trời, chụp ngang; không người, không máy, không hàng rào có biển, không chữ. Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): cornfield rows to horizon single crop
image.alt.en: Long, straight rows of one crop
image.alt.vi: Những hàng dài thẳng tắp của một loại cây trồng
> `feedback` mọi thẻ tối đa mười từ, không nói ô đúng.

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Năm format: `fill_blank_bank` (q1), `single_choice` (q2), `multi_choice` (q3, **hai** đáp án đúng), `order_sequence` (q4, ba thẻ giấy cắt), `true_false` (q5 Đúng, q6 Sai lời Na). Dãy q1 tới q4 FB·SC·MC·OS khác bài 3 (SC·FB·MC·SC) và bài 5 (SC·FB·MC·SC). Trùng bài 2 nhưng không liền nhau.
> Ảnh hiện trong lượt không lặp: w1 `explore_species` (bài 3); w2 ba ảnh; q1 ba thẻ; q2 ba ảnh; q3 bốn ảnh; q4 ba thẻ giấy cắt; q5 `explore_better`; q6 `explore_recall` (*Sông bắt đầu từ đâu?*).

### q1
id: 1db0b4a6-d2bf-4da7-8dad-e09ca0e6d089
format: fill_blank_bank
version: 2
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
> `version` 1 → 2 (SK-168 D5, K11): thẻ sai `q1_rock` "rock" (lấp chỗ, chưa dạy) đổi thành `q1_predator` "predator" (từ cốt lõi bài 2, cùng loại danh từ). Ticket gợi "food web" nhưng "a pond is the food web of frogs" nghe gần đúng nên đổi sang "predator" (sai rõ). Thẻ đúng `q1_habitat`, thẻ `q1_litter` giữ.
image.brief: Dùng lại hình `arrange_park`. Từ khoá tìm ảnh (EN): park pond reeds trees bushes no people
image.alt.en: A park with big trees, bushes and a reedy pond
image.alt.vi: Công viên có cây to, bụi cây và ao lau sậy
sentence.en: A pond is the {1} of frogs and dragonflies.
sentence.vi: Cái ao là {1} của ếch và chuồn chuồn.
answers: q1_habitat
hint.en: Think of what a pond gives the frogs.
hint.vi: Em nghĩ xem cái ao cho ếch những gì.
explanation_correct.en: Yes! A pond gives frogs food, water and a hiding place.
explanation_correct.vi: Đúng rồi! Cái ao cho ếch thức ăn, nước và chỗ nấp.
explanation_wrong.en: The answer is habitat. A habitat is a home.
explanation_wrong.vi: Đáp án là nơi sống. Nơi sống là nhà của sinh vật.
> dựa trên ô Habitats (cái ao cho ếch thức ăn, nước, chỗ nấp).
> Câu Từ mới (SK-047): ô trống là từ core `habitat`. Ba thẻ cùng là danh từ số ít. Hình câu hỏi app ẩn.

#### bank q1_habitat
label.en: habitat
label.vi: nơi sống
image.brief: Dùng lại hình `explore_habitat`. Từ khoá tìm ảnh (EN): rainforest stream lush ferns tall trees
image.alt.en: A small stream running through a thick rainforest
image.alt.vi: Con suối nhỏ chảy giữa rừng mưa rậm rạp

#### bank q1_litter
label.en: litter
label.vi: rác
feedback.en: Litter is rubbish. It is not a home.
feedback.vi: Rác là đồ bỏ đi. Rác không phải là nhà.
image.brief: Dùng lại hình `explore_water`. Từ khoá tìm ảnh (EN): plastic bottle caught riverbank grass
image.alt.en: A plastic bottle caught in grass at the river's edge
image.alt.vi: Một chai nhựa mắc trong cỏ ở mép sông

#### bank q1_predator
label.en: predator
label.vi: con săn mồi
feedback.en: A predator hunts other animals. A pond does not.
feedback.vi: Con săn mồi đi săn con vật khác. Cái ao thì không.
image.brief: Dùng lại hình `explore_hunt` ở bài `bao-ve-thien-nhien/san-moi-va-can-bang-tu-nhien` (linh miêu bước trên tuyết). Từ khoá tìm ảnh (EN): Canada lynx walking in snow
image.alt.en: A lynx walking on snow with big, furry feet
image.alt.vi: Con linh miêu bước trên tuyết, bàn chân to nhiều lông

### q2
id: c0635273-fac1-4c56-9b7e-9cb11a77ade8
format: single_choice
version: 2
dok: 1
prompt.en: This forest became a farm. What about its orangutans?
prompt.vi: Khu rừng này thành nông trại. Đười ươi trong rừng thì sao?
image.brief: Dùng lại hình `arrange_wild`. Từ khoá tìm ảnh (EN): tropical rainforest layers interior
image.alt.en: A thick, wild rainforest with many layers
image.alt.vi: Rừng mưa hoang dã rậm rạp, nhiều tầng cây
hint.en: Think of the orangutan and its forest.
hint.vi: Em nghĩ tới đười ươi và khu rừng của nó.
explanation_correct.en: Yes! Animals lose their homes and their food.
explanation_correct.vi: Đúng rồi! Con vật mất nhà và mất cả thức ăn.
explanation_wrong.en: They lose their homes. The forest was their habitat.
explanation_wrong.vi: Đáp án là chúng mất nhà. Rừng là nơi sống của chúng.
> dựa trên ô Forests (rừng bị chặt thì con vật mất nhà; đười ươi cần rừng rộng để tìm quả).
> DOK 1: nhớ ý chính hai. Hình câu hỏi app ẩn.

#### option q2_lose
correct: true
label.en: They lose their homes
label.vi: Chúng mất nhà
image.brief: Dùng lại hình `explore_forest`. Từ khoá tìm ảnh (EN): rainforest edge farmland aerial view
image.alt.en: Thick forest next to fields where forest once grew
image.alt.vi: Rừng rậm nằm sát những cánh đồng từng là rừng

#### option q2_food
correct: false
feedback.en: Cut trees mean less fruit and fewer leaves to eat.
feedback.vi: Cây bị chặt thì ít quả, ít lá để ăn hơn.
label.en: They get more food
label.vi: Chúng có thêm thức ăn
image.brief: Dùng lại hình `tray_makes` ở bài `cay-song-the-nao/la-lam-thuc-an-cho-cay`. Từ khoá tìm ảnh (EN): ripe mangoes hanging on tree leaves
image.alt.en: Ripe mangoes hanging among green leaves
image.alt.vi: Những quả xoài chín treo giữa lá xanh

#### option q2_rain
correct: false
feedback.en: Cutting trees does not bring more rain.
feedback.vi: Chặt cây không làm mưa nhiều hơn.
label.en: More rain falls on them
label.vi: Trời mưa nhiều hơn
image.brief: Dùng lại hình `q2_rain` ở bài `nuoc-doi-dang/nong-len-lanh-di`. Từ khoá tìm ảnh (EN): raindrops puddle rings
image.alt.en: Raindrops making rings on water
image.alt.vi: Giọt mưa rơi tạo vòng tròn trên mặt nước

### q3
id: 42cdad6a-3caa-4d15-8038-8b6208ac252a
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these can harm a river?
prompt.vi: Những điều nào có thể làm hại dòng sông?
instruction.en: Pick the right answer or answers.
instruction.vi: Chọn đáp án đúng, có thể hơn một.
image.brief: Dùng lại hình `explore_better`. Từ khoá tìm ảnh (EN): kingfisher perched clear river bank
image.alt.en: A kingfisher sitting beside a clear river
image.alt.vi: Chim bói cá đậu bên dòng sông trong
hint.en: Think of clear water and muddy water.
hint.vi: Em nghĩ tới nước trong và nước đục.
explanation_correct.en: Yes! Rubbish and mud both make river water dirty.
explanation_correct.vi: Đúng rồi! Rác và bùn đất đều làm nước sông bẩn.
explanation_wrong.en: Rubbish and mud from bare land. Both dirty the water.
explanation_wrong.vi: Đáp án là rác và bùn từ đất trống. Cả hai làm bẩn nước.
> dựa trên ô Rivers and seas (rác làm hại sông; đất từ đồi trọc làm sông đục). Hai lựa chọn sai: ếch bên sông (cư dân của nơi sống, ô Habitats) và hàng cây ven bờ (ô Getting better).
> DOK 2: áp ý chính ba cho cảnh mới. **Hai đáp án đúng**, trông khác nhau (rác mắc ở mép suối, nước bùn chảy tràn từ đất trống). Hình câu hỏi app ẩn.
> [CẦN KIỂM] Đất từ đồi trọc trôi xuống làm nước đục, phủ lên chỗ cá đẻ; cây ven sông giữ đất bờ. Nguồn (chưa mở): U.S. Environmental Protection Agency, "Sediments"; USGS Water Science School, "Sediment and suspended sediment".

#### option q3_litter
correct: true
label.en: Rubbish thrown in
label.vi: Rác bị vứt xuống
image.brief: [ảnh] Ít rác nhựa mắc trong lá ở mép một con suối, chụp gần; **ít rác**, không bãi rác, không con vật, không người, không nhãn hiệu đọc được, không chữ. Ảnh đã chọn: mẩu nhựa mắc trong lá, không phải vỏ lon. Khác ảnh `explore_water`. Từ khoá tìm ảnh (EN): plastic litter caught stream edge leaves
image.alt.en: A little rubbish caught at a stream's edge
image.alt.vi: Ít rác mắc ở mép suối

#### option q3_frogs
correct: false
feedback.en: Frogs belong in a river habitat.
feedback.vi: Ếch là cư dân của nơi sống ven sông.
label.en: Frogs calling by the water
label.vi: Ếch kêu bên bờ nước
image.brief: Dùng lại hình `explore_animal` ở bài `am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong`. Từ khoá tìm ảnh (EN): marsh frog calling vocal sacs inflated
image.alt.en: A frog calling with its throat sacs puffed up
image.alt.vi: Con ếch đang kêu, túi kêu phồng to

#### option q3_muddy
correct: true
label.en: Mud washed off bare land
label.vi: Bùn đất trôi từ đất trống
image.brief: [ảnh] Nước bùn nâu chảy tràn từ đất trống lộ đất sau cơn mưa, chụp ngang; không người, không nhà, không máy, không chữ. Ảnh đã chọn: nước bùn tràn qua đất trống giữa ruộng, không thấy đồi, nên nhãn nói "bare land", "đất trống". Khác ảnh sông phù sa `explore_recall` của *Sông bồi đất*. Từ `pollution` dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): muddy runoff bare soil erosion
image.alt.en: Muddy water running off bare ground
image.alt.vi: Nước bùn chảy tràn từ đất trống

#### option q3_trees
correct: false
feedback.en: Tree roots hold the bank. Leaves give shade.
feedback.vi: Rễ cây giữ đất bờ. Lá cây cho bóng mát.
label.en: Trees along the banks
label.vi: Hàng cây dọc bờ sông
image.brief: [ảnh] Hàng cây xanh (liễu hay cây bụi) mọc dọc hai bờ một con sông nước trong, chụp ngang; không người, không thuyền, không rác, không chữ. Khác ảnh `explore_better` (không có chim). Từ khoá tìm ảnh (EN): clear river tree lined banks willows
image.alt.en: Green trees growing along both banks of a river
image.alt.vi: Hàng cây xanh mọc dọc hai bờ sông

### q4
id: 3602efb2-b892-4b73-b0df-a43c5fd22eee
format: order_sequence
version: 1
dok: 2
prompt.en: A bottle is dropped by a river. Put it in order.
prompt.vi: Một chiếc chai bị bỏ lại bên sông. Em xếp theo thứ tự.
image.brief: Dùng lại hình `q4_bank` (giấy cắt, cùng kiểu với ba thẻ; app ẩn hình câu hỏi).
image.alt.en: A plastic bottle lying on a grassy riverbank
image.alt.vi: Chiếc chai nhựa nằm trên bờ sông có cỏ
answer: q4_bank, q4_float, q4_sea
hint.en: Which way does a river flow?
hint.vi: Dòng sông chảy về đâu?
explanation_correct.en: Yes! Rivers carry rubbish on, often to the sea.
explanation_correct.vi: Đúng rồi! Dòng sông mang rác đi tiếp, thường ra tới biển.
explanation_wrong.en: Riverbank first, then down the river, then the sea.
explanation_wrong.vi: Bờ sông trước, rồi trôi theo dòng sông, rồi ra biển.
> dựa trên ô Rivers and seas (rác trên sông thường trôi ra biển).
> DOK 2: áp ý chính ba thành chuỗi (sông chảy ra biển, ôn *Sông bắt đầu từ đâu?*). Ba thẻ giấy cắt cùng một chai, cùng màu. Thẻ xếp lẫn (app xáo). Câu này dựng sẵn bằng chứng cho câu q6.

#### item q4_sea
label.en: Washed up by the sea
label.vi: Dạt vào bờ biển
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ dọc khoảng 0,72:1: bãi cát và sóng biển; chiếc chai xanh nhạt nằm ở mép sóng; một con cua nhỏ ở xa (không chạm chai). Không chữ, không mũi tên, không số.
image.alt.en: The bottle lying where the waves meet the sand
image.alt.vi: Chiếc chai nằm ở mép sóng trên bãi cát

#### item q4_bank
label.en: On the riverbank
label.vi: Trên bờ sông
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ dọc khoảng 0,72:1: bờ sông có cỏ và một cây nhỏ; chiếc chai nhựa xanh nhạt nằm nghiêng trên cỏ sát mép nước; dòng sông chảy sang phải. Không chữ, không mũi tên, không số, không người.
image.alt.en: A plastic bottle lying on a grassy riverbank
image.alt.vi: Chiếc chai nhựa nằm trên bờ sông có cỏ

#### item q4_float
label.en: Floating down the river
label.vi: Trôi theo dòng sông
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ dọc khoảng 0,72:1: khúc sông rộng hơn giữa đồng; cùng chiếc chai nổi giữa dòng; xa xa thấy dải biển xanh. Không chữ, không mũi tên, không số.
image.alt.en: The bottle floating in the middle of a river
image.alt.vi: Chiếc chai nổi giữa dòng sông

### q5
id: 0170706b-e0ee-4ec6-b10a-6b6836df0dc7
format: true_false
version: 1
dok: 2
prompt.en: Planting trees along a river helps fish and birds.
prompt.vi: Trồng cây dọc bờ sông giúp ích cho cá và chim.
image.brief: Dùng lại hình `explore_better`. Từ khoá tìm ảnh (EN): kingfisher perched clear river bank
image.alt.en: A kingfisher sitting beside a clear river
image.alt.vi: Chim bói cá đậu bên dòng sông trong
answer: true
hint.en: Think of what roots do to the soil.
hint.vi: Em nghĩ rễ cây làm gì với đất.
explanation_correct.en: Yes! Roots hold the soil, so the water stays clean.
explanation_correct.vi: Đúng rồi! Rễ giữ đất, nên nước sông sạch hơn.
explanation_wrong.en: It is true. Tree roots help keep rivers clean.
explanation_wrong.vi: Câu này đúng. Rễ cây giúp giữ cho sông sạch.
feedback_false.en: Think of the clean river where otters came back.
feedback_false.vi: Em nghĩ tới dòng sông sạch, nơi rái cá đã quay về.
> dựa trên ô Getting better (cây trồng ở hai bờ giữ đất lại; sông sạch thì cá và chim quay về). "Rễ giữ đất, nên nước sạch hơn" nối ví dụ 1 của ô; DOK 2 áp quy luật cho cảnh mới (tiền lệ SK-159).
> DOK 2: áp ý chính ba theo chiều ngược (việc làm sông tốt lên); nối câu q3 (bùn từ đồi trọc). Mở đường cho bài 6.
> [CẦN KIỂM] Dải cây ven sông giữ đất bờ, lọc bùn, che nắng giữ nước mát cho cá. Nguồn (chưa mở): U.S. Department of Agriculture, "Riparian forest buffers"; Woodland Trust, "Trees and rivers".

### q6
id: 0c079872-899c-4ed4-8f79-97f116bf3898
format: true_false
version: 1
dok: 3
misconception: litter_disappears
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: The bottle floated away down the river. So it is gone.
statement.vi: Chiếc chai đã trôi xa theo dòng sông. Vậy là nó biến mất rồi.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `explore_recall` ở bài `song-ho-va-vong-tuan-hoan-nuoc/song-bat-dau-tu-dau`. Từ khoá tìm ảnh (EN): river winding green valley from above
image.alt.en: A river winding through green fields and forest
image.alt.vi: Dòng sông uốn khúc qua đồng cỏ và rừng xanh
hint.en: Where does a river end up?
hint.vi: Dòng sông cuối cùng chảy về đâu?
explanation_correct.en: Rubbish in rivers flows on, often to the sea.
explanation_correct.vi: Rác trên sông trôi đi tiếp, thường ra tới biển.
explanation_wrong.en: Na mixed it up. The bottle floats on to the sea.
explanation_wrong.vi: Na nhầm rồi. Chiếc chai trôi tiếp ra biển.
feedback_true.en: Where does the river carry the bottle next?
feedback_true.vi: Dòng sông mang chiếc chai đi tiếp tới đâu?
> dựa trên ô Rivers and seas (rác trên sông thường trôi ra biển, không tự biến mất).
> DOK 3: bắt lỗi "trôi khỏi mắt là biến mất". Lời Na hai câu, bảy và bốn từ. `explanation_correct` đúng chữ `correction` của `litter_disappears`. Ảnh câu là dòng sông sạch (không rác) để không có cảnh rác đầy.

## Từ vựng

### habitat
id: 9362e7c6-5abe-4c95-a5a4-c93062d058d7
tier: core
term.en: habitat
term.vi: nơi sống
example.en: A rainforest is a habitat for many animals.
example.vi: Rừng mưa là nơi sống của nhiều con vật.
image.brief: Dùng lại hình `explore_habitat`. Từ khoá tìm ảnh (EN): rainforest stream lush ferns tall trees
image.alt.en: A small stream running through a thick rainforest
image.alt.vi: Con suối nhỏ chảy giữa rừng mưa rậm rạp

### pollution
id: fba5a81f-8241-45c2-962f-49a7c3b70b5a
tier: core
term.en: pollution
term.vi: sự ô nhiễm
example.en: Mud and rubbish in a river are pollution.
example.vi: Bùn đất và rác trên sông là ô nhiễm.
image.brief: Dùng lại hình `q3_muddy`. Từ khoá tìm ảnh (EN): muddy runoff bare soil erosion
image.alt.en: Muddy water running off bare ground
image.alt.vi: Nước bùn chảy tràn từ đất trống

### litter
id: 99beb587-7fa5-4d6b-8737-9f8b84a6a11b
tier: core
term.en: litter
term.vi: rác
example.en: Litter is rubbish left in the wrong place.
example.vi: Rác là đồ bỏ đi nằm sai chỗ.
image.brief: Dùng lại hình `explore_water`. Từ khoá tìm ảnh (EN): plastic bottle caught riverbank grass
image.alt.en: A plastic bottle caught in grass at the river's edge
image.alt.vi: Một chai nhựa mắc trong cỏ ở mép sông

### bare
id: ce9cd1e5-acb9-497e-9b00-1edb497f34ed
tier: extra
term.en: bare
term.vi: trơ trụi
example.en: A bare hill has no trees or grass.
example.vi: Ngọn đồi trơ trụi không có cây hay cỏ.
image.brief: Dùng lại hình `arrange_bare`. Từ khoá tìm ảnh (EN): bare cleared land red soil no vegetation
image.alt.en: Flat, bare ground with no plants
image.alt.vi: Bãi đất bằng phẳng, trơ trụi, không cây cỏ
> SK-160: thay khối từ `shelter` (extra, từ mới thứ tư của máy K14) bằng `bare` (từ thường; chữ "shelter" bỏ khỏi bài, nói "a hiding place"). Giữ `id:` khối cũ vì khối chỉ đổi từ; dev kiểm khoá term `shelter` không còn chỗ trỏ.
> "habitat" là từ Explorer (*Nơi sống của con vật*, *Mỗi con vật một nơi sống*); Discoverer chưa dạy làm từ mới, bài này dạy lại ở mức "nơi sống cho thức ăn, nước, chỗ nấp" (G5: bé có thể chưa học Explorer). `pollution` chưa xuất hiện câu Từ mới; câu q1 hỏi `habitat`. SK-160: bỏ `shelter` (nói "a hiding place"), khối thứ tư là `bare`.

## Thưởng

### beaver_card
id: 9a3ac5f3-f5a3-4962-a391-f468351e184d
set: nature_keepers
rarity: common
name.en: Beaver
name.vi: Hải ly
tag.en: Nature's pond builder
tag.vi: Thợ xây ao của thiên nhiên
fact.en: Beaver dams make ponds where frogs and fish can live.
fact.vi: Đập của hải ly tạo ra ao cho ếch và cá sinh sống.
image.brief: [ảnh] Một con hải ly bơi trên mặt ao, chụp ngang (USFWS, NPS phạm vi công cộng hay CC BY); không người, không bẫy, không chữ. Thẻ vuông. Ảnh đã chọn không thấy đập; `fact` về đập vẫn giữ (kể việc loài làm, không tả ảnh). Từ khoá tìm ảnh (EN): beaver swimming pond
image.alt.en: A beaver swimming in its pond
image.alt.vi: Con hải ly bơi trong ao của nó
> [CẦN KIỂM] Đập hải ly tạo vùng ngập nước, nhiều loài ếch, cá, chim, côn trùng sống ở đó. Nguồn (chưa mở): U.S. Fish and Wildlife Service, "Beavers: nature's engineers"; National Park Service, "Beaver".

## Ghi chú cho hoạ sĩ

- **Hình giấy cắt style E (ba):** câu q4, ba thẻ dọc khoảng 0,72:1 cùng một chiếc chai nhựa xanh nhạt: nằm trên bờ sông có cỏ; nổi giữa dòng sông, xa xa thấy biển; nằm ở mép sóng trên bãi cát (cua nhỏ ở xa, không chạm chai). **Không mũi tên, không chữ, không số**, không người. Chai không có nhãn.
- **Ảnh mới cần tìm (mười hai):** ô Học `explore_habitat` (suối trong rừng mưa), `explore_forest` (mép rừng giáp ruộng chụp từ trên cao), `explore_water` (một chai mắc trong cỏ ở mép sông), `explore_better` (bói cá bên sông trong); thẻ Chơi `arrange_bare`, `arrange_field`, `arrange_park`, `arrange_wild`; lựa chọn `q3_litter`, `q3_muddy`, `q3_trees`; thẻ `beaver_card`.
- **Ảnh mượn:** `explore_species` (bài 3); `explore_hollow`, `explore_birds` (*Hồ, đầm và vùng ngập nước*); `explore_recall` (*Cây thích nghi với nơi khó*); `explore_glacier` (*Băng ở hai cực và trên núi cao*); `w1_stone` (*Vì sao ta phải thở*); `explore_store` (*Lá làm thức ăn cho cây*); `q2_rain` (*Nóng lên, lạnh đi*); `explore_animal` (#13/1); `explore_recall` (*Sông bắt đầu từ đâu?*).
- **Số chỗ dùng mỗi ảnh (tối đa ba):** `explore_habitat` ba (ô Học, thẻ từ q1, từ habitat); `explore_water` ba (ô Học, thẻ từ q1, từ litter); `arrange_wild` hai (thẻ Chơi, hình câu q2 ẩn; 05 w1 mượn); `arrange_bare` ba (thẻ Chơi, từ bare; 05 w1 mượn); `explore_better` ba (ô Học, hình câu q3 ẩn, hình câu q5); `explore_forest` hai (ô Học, lựa chọn q2); `arrange_park` hai (thẻ Chơi, hình câu q1 ẩn); `q3_muddy` hai (lựa chọn q3, từ pollution).
- **Giọng hình (ticket SK-098):** không lửa, không khói, không gốc cây chặt cận cảnh, không máy ủi; rác chỉ vài món, không bãi rác, không biển đầy rác, không con vật mắc rác; không người làm chủ thể.
- **Bốn thẻ Chơi** cùng là ảnh cảnh chụp ngang, ánh sáng ban ngày, **không con vật trong ảnh** (bé suy, không đếm). Đất trống không có rác, không có máy.
- **Màu:** Học: Nơi sống `cham`, Rừng `nau_dat`, Sông và biển `do_son`, Tốt dần lên `vang_hoe`.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm, có `fact`), `word_list` (habitat, pollution, litter).
  - Chơi: `arrange_board` `layout: axis`, bốn ô, `fixed: arrange_s4` (ô mốc ở **cuối** trục), ba thẻ bé đặt, có `axis.low`/`axis.high`, không `tick.*`. `thinking_tool: spectrum`.
  - Khởi động: w1 `true_false` Sai (trỏ bài 3), w2 `single_choice` (trỏ *Hồ, đầm và vùng ngập nước*).
  - Quiz: `fill_blank_bank` (q1), `single_choice` (q2, ba lựa chọn), `multi_choice` (q3, bốn lựa chọn, **hai** đúng), `order_sequence` (q4, ba thẻ giấy cắt), `true_false` (q5 Đúng; q6 Sai, `speaker: na`, `misconception: litter_disappears`). DOK 1, 1, 2, 2, 2, 3.
- **Hai key `explore_recall` khác bài trong một bài** (*Cây thích nghi với nơi khó* ở w2, *Sông bắt đầu từ đâu?* ở câu q6): cùng key, khác bài, khác ảnh.
- **Màn Chơi, ví dụ để kiểm:** đặt "Park with a pond" ở ô một → Kiểm tra → thẻ về kho, in `feedback` "Trees, bushes and a pond. Who might live here?"; đặt đúng ba ô → `done`.
- **Giọng đọc:** nghe thử VI "đười ươi", "bói cá", "hải ly", "đồi trọc", "chuồn chuồn"; EN "habitat", "pollution", "litter", "orangutan", "kingfisher", "beaver".
- **Từ EN có thể ngoài Starters/Movers:** habitat, pollution, litter, bare, rubbish, orangutan, kingfisher, otter, dragonfly, crop, beaver, dam, jellyfish, plastic.
