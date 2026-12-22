---
id: 5baed54e-4d19-4d7a-b7c2-307dbd8e0887
topic: chuoi-thuc-an
slug: con-vat-kiem-an-the-nao
order: 1
stage: opener
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: How animals get food
vi: Con vật kiếm ăn thế nào?
> Giữ đúng tên ở `content/syllabus.json` (`introduction-to-food-chains`, bài số một).

## Mục tiêu
en: I can tell how animals get their food.
vi: Em kể được các con vật kiếm thức ăn bằng cách nào.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Soi rubric Explorer lô E1 (SK-161, content-editor T, 10/12): bậc sửa tại chỗ; chưa có người duyệt.
> Bài mở chủ đề. Chưa có chuỗi thức ăn; bé học ba cách kiếm ăn (gặm cỏ, săn mồi, được người cho ăn) để bài hai nối chúng thành chuỗi. Sửa `people_feed_all_animals` ở ý chính hai và ba, ba ô Học, phần Chơi, câu q5 và câu q6 (gắn key).

## Ý chính
1.en: Animals need food to live and grow.
1.vi: Con vật cần thức ăn để sống và lớn lên.
2.en: A buffalo grazes. An owl hunts.
2.vi: Trâu gặm cỏ. Cú săn mồi.
3.en: People feed pets and farm animals.
3.vi: Người cho thú cưng và vật nuôi trong chuồng ăn.
> K1–K16 (SK-161, 10/12): bậc sửa tại chỗ. Ý 2 đổi từ "Some animals graze. Some animals hunt." (chỉ chung một từ `graze` hay `hunt` với mỗi ô, `key_point_picture`) sang hai con bé thấy ở hai ô: "buffalo", "graze" khớp ô Graze; "owl", "hunt" khớp ô Hunt; hoà thì về ô trước (Graze). Ý 1 → ô Need food, ý 2 → ô Graze, ý 3 → ô Fed by people; bảng ios-dev `KeyPointPicturesTests.table` cho bài này: [1,2,4] (ô Hunt không có ý chính riêng, được phép). K14 dự kiến 2 (`graze`, `hunt`; `food` là chữ thường; tên con vật là tên nhìn thấy). K8 ba ý ≤ 2 câu, mỗi câu ≤ 8 từ. K16 không số. Hai ô khác (Need, Fed) có ≤ 15 từ chữ in kèm `fact`. Ý 3 VI giữ.
> Từ cụ thể tới trừu tượng: con vật bé thấy đang ăn, hai cách tự kiếm ăn, rồi cách thứ ba (người cho ăn) để so với con vật hoang dã. Vế "dùng mắt, tai, mũi" của sườn nằm ở ô Học "Hunt".

## Khởi động

> Ba câu ôn chủ đề số một: w1 bài sáu (ăn thực vật), w2 bài một (thú cưng được người chăm), w3 bài bảy (côn trùng sáu chân; châu chấu sẽ vào chuỗi ở bài hai).

### w1
id: a6cc90fe-2155-40e9-9bd6-ceda0bb4f83f
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/con-vat-an-gi
prompt.en: Which one eats only plants?
prompt.vi: Con nào chỉ ăn thực vật?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look at the grass in the picture.
hint.vi: Em nhìn đám cỏ trong hình nhé.
explanation_correct.en: Yes! A rabbit eats grass and leaves.
explanation_correct.vi: Đúng rồi! Thỏ ăn cỏ và lá rau.
explanation_wrong.en: A rabbit nibbles grass and leaves.
explanation_wrong.vi: Thỏ gặm cỏ và lá rau.
> ôn bài con-vat-an-gi, ô Plant-eaters
> SK-161 (K12): gợi ý cũ nhắc tên ô ("Plant-eaters"), lặp lại đề; gợi ý mới chỉ vào vật nhìn thấy (cỏ quanh con thỏ).

#### option w1_croc
correct: false
feedback.en: A crocodile eats fish and other animals.
feedback.vi: Cá sấu ăn cá và những con vật khác.
label.en: crocodile
label.vi: cá sấu
image.brief: Dùng lại hình `q1_reptiles` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): Siamese crocodile basking riverbank side view
image.alt.en: A crocodile on a riverbank
image.alt.vi: Con cá sấu trên bờ sông

#### option w1_rabbit
correct: true
label.en: rabbit
label.vi: con thỏ
image.brief: Dùng lại hình `explore_fur` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): white rabbit sitting grass
image.alt.en: A white rabbit on the grass
image.alt.vi: Con thỏ trắng trên cỏ

### w2
id: 25a75dc6-9cf2-488a-bf62-583f93c578d3
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha
prompt.en: People feed a pet goldfish.
prompt.vi: Cá vàng nuôi trong nhà được người cho ăn.
image.brief: Dùng lại hình `tray_goldfish` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): goldfish aquarium plants side view
image.alt.en: A goldfish in a tank
image.alt.vi: Cá vàng trong bể
answer: true
hint.en: Look at the goldfish in its tank.
hint.vi: Em nhìn con cá vàng trong bể nhé.
explanation_correct.en: Yes! We drop food into its tank.
explanation_correct.vi: Đúng rồi! Mình thả thức ăn vào bể cho cá.
explanation_wrong.en: We drop food into its tank.
explanation_wrong.vi: Mình thả thức ăn vào bể cho cá.
feedback_false.en: A goldfish in a tank waits for food.
feedback_false.vi: Cá vàng trong bể chờ người cho ăn.
> ôn bài con-vat-nuoi-trong-nha, ô Pets
> Ôn ý "thú cưng được người chăm sóc" của chủ đề số một bài một; mở đường cho ô Học "Fed by people".

### w3
id: 7ce87fd0-42db-41e4-8e8c-204a7ba1f490
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan
prompt.en: A grasshopper has eight legs.
prompt.vi: Con châu chấu có tám chân.
image.brief: Dùng lại hình `explore_insects` ở bài `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`. Từ khoá tìm ảnh (EN): grasshopper on leaf side view
image.alt.en: A grasshopper on a leaf
image.alt.vi: Con châu chấu trên lá
answer: false
hint.en: Count the legs on the grasshopper.
hint.vi: Em đếm chân con châu chấu nhé.
explanation_correct.en: A grasshopper is an insect. It has six legs.
explanation_correct.vi: Châu chấu là côn trùng. Châu chấu có sáu chân.
explanation_wrong.en: This is false. A grasshopper has six legs.
explanation_wrong.vi: Câu này sai. Châu chấu có sáu chân.
feedback_true.en: Spiders have eight legs, grasshoppers six.
feedback_true.vi: Nhện có tám chân, châu chấu có sáu.
> ôn bài con-trung-va-con-vat-nhieu-chan, ô Insects
> Ôn bài bảy của chủ đề số một (côn trùng sáu chân, nhện tám chân). Châu chấu là con vật chính của chuỗi ở bài hai. Hình là chính con châu chấu, đếm được chân (DOK 1 quan sát, như bài bảy q3 của chủ đề số một).
> Đáp án Sai: giải thích khi đúng không mở đầu bằng "Yes!".

## Học

> Câu hỏi trục: How do animals get food? · Con vật kiếm ăn bằng cách nào?
> Trật tự ô (K5): chuỗi kể: con vật nào cũng cần ăn (Need food), rồi ba cách kiếm ăn: tự gặm cỏ (Graze), tự săn mồi (Hunt), được người cho ăn (Fed by people).
> Bốn ô: cần thức ăn, gặm cỏ, săn mồi, được người cho ăn. Ô "Hunt" nói cả giác quan (cú lắng nghe tiếng chuột; ví dụ ba: mắt, tai, mũi).
> Tên ô là chữ dễ; câu của ô có từ mới (graze, hunt, feed) ngay cạnh hình.
> SK-070 lô 2 (26/11, nháp AI): mỗi ô có thêm `fact` ("Bé có biết?"); ô có `fact` thì app không đọc `examples` nữa. Ý "con vật cần thức ăn để lớn" (ý chính một, trước ở ví dụ một ô "Need food") nay ở `fact` ô đó, kèm ý "chim sẻ non ăn côn trùng" giúp câu q4 bài hai (từ chốt nguồn 26/11 câu nói "insects", không nói "caterpillars"). Ví dụ ba ô "Hunt" (mắt, tai, mũi) không chuyển: câu chính đã có "lắng nghe", `fact` nói thêm về tai cú. Câu q4 (cò kiếm ăn giống cú, DOK 2) và câu q5 (gà vừa tự bới giun vừa được cho thóc, DOK 2) không dựa vào ví dụ nữa: q4 bé suy từ `fact` "Crocodiles and egrets like to eat fish." của *Gọi tên và nhóm động vật* bài sáu; q5 bé thấy bàn tay rải thóc cho gà trong ảnh ô "Fed by people". Bảng hệ quả ở SK-070 mục "Content-editor lô 2".

### explore
id: 87f7163a-475e-466e-9645-b0708b99e5fb
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_need
label.en: Need food
label.vi: Cần thức ăn
color: nau_dat
sentence.en: All animals need food to live.
sentence.vi: Con vật nào cũng cần thức ăn để sống.
fact.en: Baby sparrows eat insects to grow.
fact.vi: Chim sẻ non ăn côn trùng để lớn lên.
> Đã kiểm E2 (nguồn đã dẫn): Sẻ cây lớn ăn hạt là chính, nhưng chim non được mớm toàn côn trùng, nhện trong hai tuần đầu. Nguồn (đã mở 26/11): Woodland Trust, "Tree sparrow", https://www.woodlandtrust.org.uk/trees-woods-and-wildlife/animals/birds/tree-sparrow/ ("The young are fed on a diet made up entirely of insects and spiders for their first two weeks."); Game & Wildlife Conservation Trust, "Tree sparrow", https://gwct.org.uk/farming/big-farmland-bird-count/farmland-birds-to-count/tree-sparrow/ (chicks "are entirely dependent upon insects and spiders for the first two weeks of life.").
> Đổi 26/11 (chốt nguồn): bản trước "Baby sparrows eat caterpillars to grow." · "Chim sẻ non ăn sâu để lớn lên."; hai nguồn nói côn trùng và nhện, không nói riêng sâu bướm. `fact` mang ý "lớn lên" của ý chính một (trước chỉ ở ví dụ một; ngoại lệ hai luật 4, nói cụ thể bằng một con vật). Câu q4 bài hai (lá cải, sâu, chim sẻ) vẫn xếp được: bé biết chim sẻ ăn côn trùng (ở đây) và sâu ăn lá cải (câu chính bài hai). Luật 7: ảnh chim sẻ lớn mổ thóc, không thấy chim non.
image.brief: [ảnh] Một con chim sẻ đứng trên mặt đất hoặc sân gạch, cúi mổ hạt thóc rơi vãi, nhìn ngang, thấy cả con; ảnh ngang, nền đơn giản; không có người, không có chữ. Từ khoá tìm ảnh (EN): tree sparrow pecking rice grains ground
image.alt.en: A sparrow pecking at rice
image.alt.vi: Chim sẻ mổ thóc
examples.1.en: food helps animals grow
examples.1.vi: thức ăn giúp con vật lớn lên
examples.2.en: food helps animals run and fly
examples.2.vi: thức ăn giúp con vật chạy nhảy, bay lượn
examples.3.en: food keeps animals healthy
examples.3.vi: thức ăn giúp con vật khoẻ mạnh
> Hình gốc. Chỉ dùng ở ô này và từ `food`; không dùng ở câu "con nào ăn lúa" của bài bốn (ảnh mổ thóc là bằng chứng của đáp án).

#### group explore_graze
label.en: Graze
label.vi: Gặm cỏ
color: gi_dong
sentence.en: A buffalo grazes on grass in the field.
sentence.vi: Trâu gặm cỏ ngoài đồng.
fact.en: A buffalo has no top front teeth.
fact.vi: Con trâu không có răng cửa ở hàm trên.
> Đã kiểm SK-111 (Animal Diversity Web, Mississippi State Extension) Trâu, bò (họ Trâu bò) không có răng cửa hàm trên, chỉ có một lớp đệm cứng. Nguồn (đã mở 26/11): Animal Diversity Web, "Bovidae", https://animaldiversity.org/accounts/Bovidae/ ("Their upper incisors are absent…" · "Instead of upper incisors, bovids have an area of tough, thickened tissue known as the dental pad"); Mississippi State University Extension, P2779 "Estimating Cattle Age Using Dentition", https://extension.msstate.edu/sites/default/files/publications/P2779_web.pdf ("The front of the upper jaw is a hard dental pad without teeth"; trang nói bò nhà, ADW nói cả họ gồm trâu).
> Luật 7: ảnh trâu cúi gặm cỏ, không thấy răng; câu không trái ảnh. Không trái giải thích câu q1 ("big, flat teeth": răng hàm).
image.brief: Dùng lại hình `explore_plants` ở bài `goi-ten-va-nhom-dong-vat/con-vat-an-gi`. Từ khoá tìm ảnh (EN): water buffalo grazing grass field
image.alt.en: A buffalo eating grass
image.alt.vi: Con trâu gặm cỏ
examples.1.en: a cow grazes in the field
examples.1.vi: bò gặm cỏ ngoài bãi
examples.2.en: a goat grazes on the hill
examples.2.vi: dê gặm cỏ trên đồi
examples.3.en: they eat the grass around them
examples.3.vi: chúng ăn cỏ mọc quanh chỗ mình
> Không dùng ở câu hỏi nào (là bằng chứng của q1). Câu q1 dùng ảnh trâu bên suối.

#### group explore_hunt
label.en: Hunt
label.vi: Săn mồi
color: vang_hoe
sentence.en: An owl hunts. It listens for mice.
sentence.vi: Cú săn mồi. Cú lắng nghe tiếng chuột.
fact.en: Its face helps it hear tiny sounds.
fact.vi: Khuôn mặt giúp cú nghe được những tiếng rất nhỏ.
> Đã kiểm E2 (nguồn đã dẫn): Lông quanh mặt cú tạo thành một cái đĩa hứng và dồn tiếng vào tai, nên cú nghe được tiếng rất nhỏ. Nguồn (đã mở 26/11): Barn Owl Trust, "Barn owl hearing", https://www.barnowltrust.org.uk/barn-owl-facts/barn-owl-hearing/ ("The feathers on the edge of a Barn Owl's heart shaped face create a disc, which works to trap and focus sound" · "so the owl can listen out for tiny sounds"); Audubon, "10 Fun Facts About the American Barn Owl", https://www.audubon.org/magazine/10-fun-facts-about-american-barn-owl ("It functions as the owl's satellite dish, funneling sound towards the ears."). **Đỡ một phần** nếu ảnh chọn là cú mèo (hai nguồn nói cú lợn).
> Đổi 26/11 (chốt nguồn): bỏ chữ "round" · "tròn" (nguồn tả mặt cú lợn hình trái tim). Không cảnh bắt mồi. Không trùng `fact` thẻ cú (quay đầu ra sau). Tiếp câu chính "listens for mice".
image.brief: [ảnh] Một con cú (cú lợn hoặc cú mèo) đậu trên một cành cây ngang hoặc cọc tre, mắt mở to, nhìn thẳng; ảnh ngang, chụp hơi xa để cả con cú và một đoạn cành nằm gọn giữa khung, thấy từ đầu tới chân; nền lá mờ; không có con mồi, không có máu, không có lồng, không có găng tay hay người, không có chữ. Từ khoá tìm ảnh (EN): owl perched branch wild
image.alt.en: An owl on a branch
image.alt.vi: Con cú đậu trên cành
examples.1.en: a cat watches for mice
examples.1.vi: mèo rình chuột
examples.2.en: an egret looks for fish
examples.2.vi: cò rình bắt cá
examples.3.en: they use eyes, ears and nose
examples.3.vi: chúng dùng mắt, tai và mũi để tìm mồi
> [CẦN KIỂM] Cú săn chuột chủ yếu nhờ nghe (biên tập nhớ: cú lợn bắt được chuột trong bóng tối nhờ tai). Ví dụ ba là ý "dùng giác quan" của sườn.
> Hình gốc cho cả chủ đề (hai mươi chỗ dùng lại, kể cả từ `compare` bài bốn). Thẻ 3 lựa chọn là khung 5:2: con cú đứng cao nên phải chụp xa, hoặc designer chọn thêm một ảnh cú dáng ngang cho thẻ 5:2 (SK-043). Không dùng ảnh cú bay ngậm mồi.

#### group explore_fed
label.en: Fed by people
label.vi: Được người cho ăn
color: cham
sentence.en: People feed farm animals and pets.
sentence.vi: Người cho vật nuôi và thú cưng ăn.
fact.en: Silkworms need people to look after them.
fact.vi: Con tằm cần con người chăm sóc.
> Đã kiểm SK-111 (Saint Louis Zoo, NIH PMC) Tằm dâu (*Bombyx mori*) là côn trùng được thuần hoá hoàn toàn, không còn tự sống được ngoài tự nhiên. Nguồn (đã mở 26/11): Saint Louis Zoo, "Silkworm", https://stlzoo.org/animals/invertebrates/silkworm ("They have been so genetically altered by humans that they can no longer survive independently in nature."); NIH PubMed Central, KAIKObase (Nucleic Acids Research 2009), https://pmc.ncbi.nlm.nih.gov/articles/PMC2770533 ("As the only truly domesticated insect, it is completely dependent on humans for survival and reproduction.").
> Đổi 26/11 (chốt nguồn): bản trước "Silkworms need people to bring them leaves." · "Con tằm cần người mang lá tới cho ăn."; ý "mang lá" là suy ra, câu mới sát hai nguồn.
> Luật 7: ảnh bàn tay rải thóc cho gà, không thấy tằm. Ý "gà ăn thóc mình rải cho" (ví dụ một, câu q5) bé thấy ngay trong ảnh, nên không chuyển vào `fact`.
image.brief: [ảnh] Một bàn tay người rải thóc cho đàn gà trong sân đất, chỉ thấy bàn tay và cổ tay ở mép khung, đàn gà đang mổ thóc; ảnh ngang; không thấy mặt người, không có chữ, không có bao bì có nhãn. Từ khoá tìm ảnh (EN): hand feeding chickens grain yard
image.alt.en: A hand feeding rice to hens
image.alt.vi: Bàn tay rải thóc cho gà
examples.1.en: hens eat the rice we give
examples.1.vi: gà ăn thóc mình rải cho
examples.2.en: a dog eats from its bowl
examples.2.vi: chó ăn trong bát của nó
examples.3.en: silkworms eat mulberry leaves we pick
examples.3.vi: tằm ăn lá dâu do người hái
> Ví dụ ba là cảnh quen ở làng nghề dâu tằm. Câu q5 dùng ý gà vừa được cho ăn vừa tự bới giun.
> Nếu không có ảnh tay rải thóc mà không thấy mặt, phương án thay: đàn gà mổ thóc trong máng gỗ (không có người).

### new_words
id: 3700c6c6-931a-4b7c-b00c-98bafa1ef4a8
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: food, hunt, graze

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): ba giỏ là ba cách kiếm ăn của ô Học (gặm cỏ, săn mồi, được người cho ăn), đúng ý chính hai, ba và mục tiêu "kể được các con vật kiếm thức ăn bằng cách nào". Năm thẻ: cá vàng, chó (được người cho ăn); ngựa vằn (gặm cỏ); cò, cá sấu (săn mồi). Thẻ sai không vào giỏ; xếp hết năm thẻ là xong. Lấy lại ý "đủ ba cách kiếm ăn" mà khay SK-072 làm mất.
> **Giỏ theo ba nhóm `required` cũ, đúng luật ticket.** Nhóm `limit` "Không phải vật sống" (cánh diều, vịt cao su) không phải ý của bài (chỉ nối sang chủ đề *Sinh vật sống ở đâu?*), nên bỏ cả hai món bẫy, không thành giỏ (SK-071 Quyết định 2). Quiz bài này không câu nào hỏi "thứ không sống thì không ăn"; ý đó là của *Sinh vật sống ở đâu?* bài một, nên không đề xuất câu mới (ghi ở SK-071 "Lô bước 2").
> **Đổi thẻ (PM chốt qua đêm, Duy xem lại):** ba ảnh giỏ lấy đúng ba ô Học (trâu gặm cỏ, cú, bàn tay rải thóc cho gà). Con trong ảnh giỏ phải khác loài với mọi thẻ (TEMPLATE), nên bỏ thẻ trâu và thẻ cú: thay trâu bằng thỏ (thỏ là con gặm cỏ ở câu w1, q4 của bài; 29/11 thỏ đổi tiếp thành ngựa vằn, xem dòng dưới), thay cú bằng cá sấu (con săn mồi ở câu w1, "eats fish and other animals"). Cú vẫn là con chính của giỏ "Hunts" qua ảnh giỏ. Khoá ảnh `tray_owl` không còn trong bài nhưng thẻ thưởng và bài ba, bốn trỏ tới: designer giữ mục ảnh.
> Thứ tự giỏ (sửa theo tester 29/11, PM chốt qua đêm, Duy xem lại): "Fed by people" trước (chó, cá vàng là con bé gặp hằng ngày: dễ thấy nhất; bé tách ngay con vật nuôi khỏi con hoang dã, sửa `people_feed_all_animals`); "Grazes" giữa; "Hunts" là giỏ cuối. Bản trước mở "Grazes" trước để tránh chỗ nước đôi của thẻ thỏ (thỏ nuôi trong nhà cũng được người cho ăn). Nay giỏ người cho ăn mở đầu, thẻ thỏ sẽ bị từ chối dù bé nghĩ có lý, nên **thẻ thỏ đổi thành ngựa vằn** (con hoang dã gặm cỏ, không ai cho ăn; ảnh có sẵn ở *Những nơi sống trên Trái Đất* bài sáu). Thỏ vẫn ở câu w1, q4.
> Tên giỏ: "Grazes", "Hunts" (động từ, như "Walks"); "Fed by people" giữ đúng tên ô Học bé vừa nghe. VI cả ba là cụm động từ.

### tray
id: 9dd3f315-6420-4ea0-9806-cd1b8c114f57
type: sort_into_groups
version: 1
prompt.en: Put each animal in its basket.
prompt.vi: Em xếp mỗi con vật vào đúng giỏ nhé.
messages.start.en: How does each animal get food?
messages.start.vi: Mỗi con vật kiếm ăn bằng cách nào nhỉ?
messages.done.en: Great! Animals get food in many ways.
messages.done.vi: Tuyệt! Con vật kiếm ăn bằng nhiều cách.
> `prompt` sáu từ, `start` sáu từ, `done` bảy từ (giữ câu `balanced` cũ, đúng với cả bộ thẻ). Lời `balanced`, `has_limited` của khay bỏ.

#### group tray_fed
label.en: Fed by people
label.vi: Được người cho ăn
color: cham
image.brief: Dùng lại hình `explore_fed`. Từ khoá tìm ảnh (EN): hand feeding chickens grain yard
image.alt.en: A hand feeding rice to hens
image.alt.vi: Bàn tay rải thóc cho gà

#### group tray_graze
label.en: Grazes
label.vi: Gặm cỏ
color: gi_dong
image.brief: Dùng lại hình `explore_graze`. Từ khoá tìm ảnh (EN): water buffalo grazing grass field
image.alt.en: A buffalo eating grass
image.alt.vi: Con trâu gặm cỏ

#### group tray_hunt
label.en: Hunts
label.vi: Săn mồi
color: vang_hoe
image.brief: Dùng lại hình `explore_hunt`. Từ khoá tìm ảnh (EN): owl perched branch wild
image.alt.en: An owl on a branch
image.alt.vi: Con cú đậu trên cành
> Thứ tự giỏ là thứ tự mở (sửa 29/11): "Fed by people", "Grazes", "Hunts".

#### item tray_zebra
label.en: Zebra
label.vi: Ngựa vằn
group: tray_graze
image.brief: Dùng lại hình `tray_zebra` ở bài `noi-song-tren-trai-dat/dong-co-xavan`. Từ khoá tìm ảnh (EN): zebra Serengeti
image.alt.en: A zebra on the plain
image.alt.vi: Ngựa vằn trên đồng rộng
feedback.en: Look around it. Is anyone bringing it food?
feedback.vi: Em nhìn quanh nó. Có ai mang thức ăn tới cho nó không?
> Thay thẻ thỏ (29/11, sửa theo tester). Câu cũ của thỏ "What does it like to nibble?" · "Nó thích gặm gì nhỉ?" có chữ "gặm", lộ tên giỏ "Gặm cỏ". Ngựa vằn chỉ bị từ chối ở giỏ đầu "Fed by people": câu mới (tám từ) chỉ bé nhìn quanh con vật, không nói cỏ, không nói tên giỏ. Ngựa vằn là con của chủ đề kế (*Những nơi sống trên Trái Đất* bài sáu); ở đây bé chỉ cần thấy nó sống ngoài trời hoang, không ai cho ăn. **Chạy lại `tts`** cho nhãn và câu này.

#### item tray_egret
label.en: Egret
label.vi: Con cò
group: tray_hunt
image.brief: Dùng lại hình `tray_egret` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): white egret flying over grass
image.alt.en: An egret flying over the grass
image.alt.vi: Con cò bay trên bãi cỏ
feedback.en: Look! What does it catch in fields?
feedback.vi: Em nhìn xem, nó bắt gì ngoài đồng?

#### item tray_goldfish
label.en: Goldfish
label.vi: Cá vàng
group: tray_fed
image.brief: Dùng lại hình `tray_goldfish` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): goldfish aquarium plants side view
image.alt.en: A goldfish in a tank
image.alt.vi: Cá vàng trong bể
feedback.en: Can it leave its tank to find food?
feedback.vi: Nó có tự ra khỏi bể đi tìm thức ăn được không?

#### item tray_croc
label.en: Crocodile
label.vi: Cá sấu
group: tray_hunt
image.brief: Dùng lại hình `q1_reptiles` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): Siamese crocodile basking riverbank side view
image.alt.en: A crocodile on a riverbank
image.alt.vi: Con cá sấu trên bờ sông
feedback.en: Look at its teeth. What does it eat?
feedback.vi: Em nhìn răng của nó. Nó ăn gì nhỉ?

#### item tray_dog
label.en: Dog
label.vi: Con chó
group: tray_fed
image.brief: Dùng lại hình `explore_pets` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): yellow dog lying porch Vietnam
image.alt.en: A dog lying on the floor
image.alt.vi: Chú chó nằm trên sàn nhà
feedback.en: Who fills its bowl every day?
feedback.vi: Ai đổ thức ăn vào bát cho nó mỗi ngày?
> `feedback` sáu tới tám từ EN, không gọi tên giỏ (không nói "graze", "hunt", "feed", "people"). Ngựa vằn: chỉ chỗ cần nhìn (quanh con vật không có người, không có bát). Cò: gợi `fact` *Gọi tên và nhóm động vật* bài sáu ("Crocodiles and egrets like to eat fish."). Cá vàng: cùng ý gợi ý câu w2. Cá sấu: ảnh cá sấu phơi nắng trên bờ, miệng thường hé thấy răng; nếu ảnh không thấy răng, designer báo để đổi câu thành "Does anyone feed it in the river?" (bảy từ).
> Ở chế độ từng giỏ một, `feedback` chỉ phát khi bé chạm một thẻ không thuộc giỏ đang mở (thứ tự mở từ 29/11): cá vàng, chó không bao giờ sai (giỏ đầu); ngựa vằn chỉ sai được ở giỏ "Fed by people"; cò, cá sấu sai được ở hai giỏ đầu (câu của hai con này hỏi con mồi, đúng cho cả hai lần). Vẫn viết đủ năm câu (luật `sort_feedback_required`).

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format: `single_choice` (q1, q3, q4; ba lựa chọn), `true_false` (q2, q5, q6). Bài này chưa có chuỗi nên không dùng `order_sequence`.

### q1
id: ba94c6a4-48cb-4e57-9f6f-b29fad517d06
format: single_choice
version: 2
dok: 1
prompt.en: Which animal grazes on grass?
prompt.vi: Con nào gặm cỏ?
image.brief: Dùng lại hình `q3` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): village house yard Vietnam morning
image.alt.en: A yard in a village
image.alt.vi: Sân nhà ở làng quê
hint.en: Look for an animal in a field.
hint.vi: Em tìm con vật đang ở ngoài đồng nhé.
explanation_correct.en: Yes! Buffalo chew grass with flat teeth.
explanation_correct.vi: Đúng rồi! Trâu nhai cỏ bằng những chiếc răng phẳng.
explanation_wrong.en: A buffalo chews grass in the field.
explanation_wrong.vi: Trâu nhai cỏ ngoài đồng.
> dựa trên ô Graze
> SK-161: q1 lên version 2 (lựa chọn `q1_goldfish` đổi thành `q1_dog` để cá vàng không xuất hiện ba lần trong lượt Khởi động + Quiz: w2, q1, q3). Gợi ý cũ nhắc tên ô ("Graze"), nay chỉ vào vật nhìn thấy.
> Lựa chọn đúng là ảnh trâu bên suối, không phải ảnh trâu gặm cỏ của ô Học (bằng chứng). Ba con khác nhau rõ: trâu, cú, cá vàng.
> [CẦN KIỂM] Răng hàm của trâu to và phẳng để nghiền cỏ (biên tập nhớ; trâu không có răng cửa hàm trên). Câu EN tám từ, tính "big, flat" là hai từ.

#### option q1_buffalo
correct: true
label.en: buffalo
label.vi: con trâu
image.brief: Dùng lại hình `w1_buffalo` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): water buffalo drinking stream horns
image.alt.en: A water buffalo
image.alt.vi: Con trâu

#### option q1_owl
correct: false
feedback.en: An owl hunts mice at night.
feedback.vi: Cú săn chuột vào ban đêm.
label.en: owl
label.vi: con cú
image.brief: Dùng lại hình `explore_hunt`. Từ khoá tìm ảnh (EN): owl perched branch wild
image.alt.en: An owl on a branch
image.alt.vi: Con cú đậu trên cành

#### option q1_dog
correct: false
feedback.en: A pet dog eats food from people.
feedback.vi: Chó nhà ăn thức ăn người cho.
label.en: dog
label.vi: con chó
image.brief: Dùng lại hình `explore_pets` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): yellow dog lying porch Vietnam
image.alt.en: A dog lying on the floor
image.alt.vi: Chú chó nằm trên sàn nhà
> SK-161: thay `q1_goldfish` (cá vàng ba lần trong lượt). Ảnh có sẵn (cùng ảnh thẻ `tray_dog`, lựa chọn `q4_dog`); chó chỉ hai lần trong lượt (q1, q4, hai câu hỏi khác nhau). Designer: bỏ mục ảnh `q1_goldfish` nếu chỉ còn bài này dùng.

### q2
id: 93b00572-78dc-4e30-8389-2f18e24ff34b
format: single_choice
version: 2
dok: 1
> dựa trên ô Need food (`fact` "Baby sparrows eat insects to grow.")
> SK-193 (22/12): câu đúng/sai thứ ba, đổi sang chọn hình.
prompt.en: What does a baby sparrow eat to grow?
prompt.vi: Chim sẻ con ăn gì để lớn?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of a tiny animal that hops.
hint.vi: Em nghĩ tới con vật bé xíu biết nhảy nhé.
explanation_correct.en: Yes! Insects help baby sparrows grow fast.
explanation_correct.vi: Đúng rồi! Côn trùng giúp chim sẻ con mau lớn.
explanation_wrong.en: Baby sparrows eat insects, like grasshoppers.
explanation_wrong.vi: Chim sẻ con ăn côn trùng, như châu chấu.

#### option q2_grass
correct: false
feedback.en: Buffaloes graze on grass.
feedback.vi: Trâu mới gặm cỏ.
label.en: grass
label.vi: cỏ
image.brief: Dùng lại hình `q4_grass` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): fresh green grass
image.alt.en: Fresh green blades
image.alt.vi: Những ngọn xanh tươi

#### option q2_grasshopper
correct: true
label.en: grasshopper
label.vi: châu chấu
image.brief: Dùng lại hình `q3_grasshopper` ở bài `chuoi-thuc-an/chuoi-thuc-an-la-gi`. Từ khoá tìm ảnh (EN): grasshopper
image.alt.en: A green and yellow bug on a leaf
image.alt.vi: Con vật xanh vàng đậu trên lá

#### option q2_fish
correct: false
feedback.en: An egret catches small fish.
feedback.vi: Cò mới bắt cá nhỏ.
label.en: small fish
label.vi: cá nhỏ
image.brief: Dùng lại hình `q4_fish` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): small fish
image.alt.en: Tiny swimmers over the sand
image.alt.vi: Đàn con bé xíu bơi trên cát

### q3
id: 33f6d9d4-d711-4aea-bdb5-bcd687b7b9f2
format: single_choice
version: 2
dok: 1
prompt.en: Which one do people feed?
prompt.vi: Con nào được người cho ăn?
image.brief: Dùng lại hình `w1` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): rice field wind waves Vietnam
image.alt.en: Wind blowing over a rice field
image.alt.vi: Gió thổi trên cánh đồng lúa
hint.en: Think of a yard in the village.
hint.vi: Em nghĩ tới cái sân trong làng nhé.
explanation_correct.en: Yes! Hens eat the rice people give.
explanation_correct.vi: Đúng rồi! Gà ăn thóc mà người rải cho.
explanation_wrong.en: Farm animals eat what people give.
explanation_wrong.vi: Vật nuôi trong chuồng ăn thứ người cho.
> dựa trên ô Fed by people (hình bàn tay rải thóc cho gà; câu chính "People feed farm animals and pets.")
> T vòng 2 (SK-161, L4/K10, K13 tester): đáp án đổi từ cá vàng sang gà mái (con bé thấy ngay ở ảnh ô Fed by people); `q3_goldfish` → `q3_hen`. q3 đã version 2 ở vòng 1 nên không bump thêm. Giải thích cũ "Give a goldfish just a little food." là lời dặn, không phải lý do (K13). Dòng [CẦN KIỂM] về cho cá vàng ăn ít bỏ vì hết chỗ dùng. → designer: `q3_hen` `same_as` `moi-loai-mot-vai/q1.q1_hen` (gà mái, crop 5:2), bỏ `q3.q3_goldfish`; cá vàng còn ở w2 và thẻ Chơi.
> SK-161: q3 lên version 2: lựa chọn `q3_owl` đổi thành `q3_zebra` (cú xuất hiện ba lần trong lượt: q1_owl, q3_owl, ảnh câu q4). Ngựa vằn là con tự gặm cỏ, ảnh `tray_zebra` có sẵn ở giỏ Chơi (không phải ảnh của lựa chọn nào trong Quiz).
> Hình câu hỏi là ruộng lúa, không phải ao hay sân nhà (hai cảnh đó đẩy bé về phía đáp án). Hai lựa chọn sai là hai con tự kiếm ăn (cò tự bắt cá, ngựa vằn tự tìm cỏ), bé vừa gặp ở Học và Chơi.

#### option q3_egret
correct: false
feedback.en: An egret catches fish in the field.
feedback.vi: Cò tự bắt cá ngoài đồng.
label.en: egret
label.vi: con cò
image.brief: Dùng lại hình `tray_egret` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): white egret flying over grass
image.alt.en: An egret flying over the grass
image.alt.vi: Con cò bay trên bãi cỏ

#### option q3_zebra
correct: false
feedback.en: A zebra finds its own grass.
feedback.vi: Ngựa vằn tự tìm cỏ để ăn.
label.en: zebra
label.vi: ngựa vằn
image.brief: Dùng lại hình `tray_zebra` ở bài `noi-song-tren-trai-dat/dong-co-xavan`. Từ khoá tìm ảnh (EN): zebra Serengeti
image.alt.en: A zebra on the plain
image.alt.vi: Ngựa vằn trên đồng rộng

#### option q3_hen
correct: true
label.en: hen
label.vi: con gà mái
image.brief: Dùng lại hình `q1_hen` ở bài `chuoi-thuc-an/moi-loai-mot-vai` (gà mái, crop ngang 5:2; cùng ảnh `w3_hen` của `khung-long/khung-long-la-gi`). Từ khoá tìm ảnh (EN): brown hen standing farmyard side view
image.alt.en: A hen in a yard
image.alt.vi: Con gà mái trong sân

### q4
id: f9a8e394-e1bd-4f69-8ff2-f44fef179224
format: single_choice
version: 1
dok: 2
prompt.en: Which one gets food like an owl?
prompt.vi: Con nào kiếm ăn giống con cú?
image.brief: Dùng lại hình `explore_hunt`. Từ khoá tìm ảnh (EN): owl perched branch wild
image.alt.en: An owl on a branch
image.alt.vi: Con cú đậu trên cành
hint.en: Remember how the owl listens.
hint.vi: Em nhớ lại cách con cú lắng nghe nhé.
explanation_correct.en: Yes! An egret hunts fish and frogs.
explanation_correct.vi: Đúng rồi! Cò săn cá và ếch nhái.
explanation_wrong.en: An egret catches fish in the field.
explanation_wrong.vi: Cò bắt cá ngoài đồng.
> dựa trên ô Hunt (cú săn mồi) và bài con-vat-an-gi, ô Meat-eaters (cò ăn cá)
> DOK 2: so sánh cách kiếm ăn của hai con vật khác nhau (cú và cò không giống nhau về hình dáng). Ba lựa chọn là ba cách kiếm ăn của bài: thỏ gặm cỏ, cò săn mồi, chó được cho ăn. Cả ba ảnh bé đã gặp (thỏ ở Khởi động, cò và chó ở phần Chơi).
> SK-070 lô 2: ví dụ hai ô "Hunt" ("an egret looks for fish") không còn được đọc. Bé suy "cò tự bắt cá" từ `fact` "Crocodiles and egrets like to eat fish." (*Gọi tên và nhóm động vật* bài sáu) và "Egrets can walk in water and fly." (*Sinh vật sống ở đâu?* bài hai); câu vẫn là DOK 2. Không đưa ý cò vào `fact` bài này.
> Hình câu hỏi là con cú của câu hỏi, không phải đáp án.

#### option q4_rabbit
correct: false
feedback.en: A rabbit nibbles grass and leaves.
feedback.vi: Thỏ gặm cỏ và lá rau.
label.en: rabbit
label.vi: con thỏ
image.brief: Dùng lại hình `explore_fur` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): white rabbit sitting grass
image.alt.en: A white rabbit on the grass
image.alt.vi: Con thỏ trắng trên cỏ

#### option q4_egret
correct: true
label.en: egret
label.vi: con cò
image.brief: Dùng lại hình `tray_egret` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): white egret flying over grass
image.alt.en: An egret flying over the grass
image.alt.vi: Con cò bay trên bãi cỏ

#### option q4_dog
correct: false
feedback.en: A pet dog eats from its bowl.
feedback.vi: Chó nhà ăn trong bát người cho.
label.en: dog
label.vi: con chó
image.brief: Dùng lại hình `explore_pets` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): yellow dog lying porch Vietnam
image.alt.en: A dog lying on the floor
image.alt.vi: Chú chó nằm trên sàn nhà

### q5
id: eafb759e-bc16-4c2d-a139-ae3d6ec63b74
format: true_false
version: 1
dok: 2
prompt.en: A hen finds worms. We give it rice, too.
prompt.vi: Gà tự bới giun. Người còn cho gà ăn thóc.
image.brief: Dùng lại hình `w3_hen` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): brown hen standing farmyard side view
image.alt.en: A hen in a yard
image.alt.vi: Con gà mái trong sân
answer: true
hint.en: Think of the hand with rice.
hint.vi: Em nghĩ tới bàn tay đang rải thóc nhé.
explanation_correct.en: Yes! Some animals get food two ways.
explanation_correct.vi: Đúng rồi! Có con kiếm ăn bằng hai cách.
explanation_wrong.en: A hen scratches worms and eats rice.
explanation_wrong.vi: Gà bới giun và ăn thóc người rải.
> dựa trên ô Fed by people
feedback_false.en: A hen scratches the ground for worms.
feedback_false.vi: Gà bới đất tìm giun.
> DOK 2: ghép hai cách kiếm ăn ở một con vật quen. Hai câu EN bốn và năm từ, cả màn chín từ. Bé thấy bàn tay rải thóc cho gà ở ảnh ô "Fed by people" (từ SK-070 lô 2 ví dụ một "hens eat the rice we give" không còn được đọc); ý gà tự bới giun là hiểu biết đời thường của bé, gợi ý và giải thích dạy lại.
> [CẦN KIỂM] Gà nhà vừa được cho thóc, vừa tự bới giun, sâu (biên tập nhớ).

### q6
id: 799db186-99eb-418a-ae86-25f73bba348c
format: true_false
version: 1
dok: 2
misconception: people_feed_all_animals
prompt.en: People feed the douc in the forest.
prompt.vi: Người cho con voọc trong rừng ăn.
image.brief: Dùng lại hình `explore_wild` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): red-shanked douc langur tree
image.alt.en: A douc in a tree
image.alt.vi: Con voọc trên cây
answer: false
hint.en: Look at where the douc lives.
hint.vi: Em nhìn xem con voọc đang ở đâu nhé.
explanation_correct.en: A wild douc finds its own leaves.
explanation_correct.vi: Voọc hoang dã tự tìm lá cây để ăn.
explanation_wrong.en: A douc picks leaves from the trees.
explanation_wrong.vi: Voọc tự hái lá trên cây.
> dựa trên ô Wild animals của bài goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha (`fact`: con voọc tự tìm hết thức ăn; ảnh ô là con voọc trên cây); đối lại ô Fed by people của bài này (con vật nuôi mới được người cho ăn)
> T vòng 3 (G1 tester): trỏ đúng ô; trâu ở ô Graze là vật nuôi nên bỏ khỏi căn cứ.
feedback_true.en: Wild animals in the forest feed themselves.
feedback_true.vi: Động vật hoang dã trong rừng tự kiếm ăn.
> Câu misconception (`people_feed_all_animals`), bằng hình: bé còn nghĩ "con nào cũng được người cho ăn" sẽ chạm ngón cái lên. DOK 2: áp ý "động vật hoang dã tự kiếm ăn" (chủ đề số một bài một) vào một con vật bé đã gặp.
> [CẦN KIỂM] Voọc chà vá chân nâu ăn chủ yếu lá non, cả quả và hạt (biên tập nhớ).
> Câu này cũng dạy không cho thú hoang ăn. Đáp án Sai: giải thích khi đúng không mở đầu bằng "Yes!".

## Từ vựng

### food
id: fc23ecb8-e5ce-4443-ad31-f533b0eb8aca
tier: core
term.en: food
term.vi: thức ăn
example.en: Animals need food to live.
example.vi: Con vật cần thức ăn để sống.
image.brief: Dùng lại hình `explore_need`. Từ khoá tìm ảnh (EN): tree sparrow pecking rice grains ground
image.alt.en: A sparrow pecking at rice
image.alt.vi: Chim sẻ mổ thóc

### hunt
id: c6cb25a3-6f8a-4c44-9ed0-f569db3260a7
tier: core
term.en: hunt
term.vi: săn mồi
example.en: An owl hunts mice at night.
example.vi: Cú săn chuột vào ban đêm.
image.brief: Dùng lại hình `explore_hunt`. Từ khoá tìm ảnh (EN): owl perched branch wild
image.alt.en: An owl on a branch
image.alt.vi: Con cú đậu trên cành

### graze
id: 21122d33-3072-4b73-b77d-9b9a8f8f83d6
tier: core
term.en: graze
term.vi: gặm cỏ
example.en: Buffaloes graze in the field.
example.vi: Trâu gặm cỏ ngoài đồng.
image.brief: Dùng lại hình `explore_plants` ở bài `goi-ten-va-nhom-dong-vat/con-vat-an-gi`. Từ khoá tìm ảnh (EN): water buffalo grazing grass field
image.alt.en: A buffalo eating grass
image.alt.vi: Con trâu gặm cỏ

### feed
id: 4aee7fd4-d2ff-4d56-b324-a01b83b57235
tier: extra
term.en: feed
term.vi: cho ăn
example.en: We feed the hens rice.
example.vi: Mình cho gà ăn thóc.
image.brief: Dùng lại hình `explore_fed`. Từ khoá tìm ảnh (EN): hand feeding chickens grain yard
image.alt.en: A hand feeding rice to hens
image.alt.vi: Bàn tay rải thóc cho gà

## Thưởng

### owl_card
id: a80126b3-2b94-4e5f-af7e-07edfab4b2e7
set: animals
rarity: common
name.en: Owl
name.vi: Con cú
tag.en: A night hunter
tag.vi: Thợ săn ban đêm
fact.en: An owl turns its head to look back.
fact.vi: Cú quay được đầu ra tận phía sau lưng.
image.brief: Dùng lại hình `explore_hunt`. Từ khoá tìm ảnh (EN): owl perched branch wild
image.alt.en: An owl on a branch
image.alt.vi: Con cú đậu trên cành
> [CẦN KIỂM] Cú xoay đầu được khoảng hai trăm bảy mươi độ (biên tập nhớ), nên nhìn được ra sau lưng mà không quay người. Câu EN tám từ.

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q2, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** toàn ảnh chụp thật; hình câu q1 là hình vẽ sân nhà dùng lại của *Hô hấp* (hình câu hỏi, Explorer ẩn ở câu có thẻ).
- **Ảnh cần tìm (ba):**
  - Học (ba): chim sẻ mổ thóc; con cú đậu trên cành ngang (hình gốc của cả chủ đề); bàn tay rải thóc cho gà.
- **Ảnh khó:** cú dáng ngang cho thẻ 5:2 (q1, q3; bài 2 q5; bài 3 q1, q4; bài 4 q3), xem ghi chú ở ô `explore_hunt`; bàn tay rải thóc không thấy mặt (phương án thay ghi ở ô `explore_fed`).
- **SK-161 (10/12) cho designer:** mục ảnh `q1.q1_goldfish` thành `q1.q1_dog` (`same_as` `tray.tray_dog` hoặc `explore_pets`); `q3.q3_owl` thành `q3.q3_zebra` (`same_as` `tray.tray_zebra`). Không ảnh mới.
- **q1, q3, q4:** ba lựa chọn mỗi câu là ba con khác hẳn nhau, cùng cỡ con vật trong khung, cùng kiểu nền thật.
- **Màu:** Học: cần thức ăn `nau_dat`, gặm cỏ `gi_dong`, săn mồi `vang_hoe`, được người cho ăn `cham`. Giỏ: gặm cỏ `gi_dong`, săn mồi `vang_hoe`, được người cho ăn `cham` (cùng màu ô Học).
- **Màn giỏ (SK-071 bước 2):** ba ảnh giỏ là ba ảnh ô Học, không có con nào của thẻ: "Fed by people" là bàn tay rải thóc cho gà (thẻ: cá vàng, chó); "Grazes" là trâu gặm cỏ (thẻ: ngựa vằn, từ 29/11 thay thỏ); "Hunts" là cú đậu cành (thẻ: cò, cá sấu). Việc designer 29/11: thêm mục `tray.tray_zebra` (cùng ảnh `noi-song-tren-trai-dat/dong-co-xavan` `tray.tray_zebra`, chép mục; crop vuông kệ), bỏ mục `tray.tray_rabbit`. Ảnh giỏ khung gần 4:3 (~93×74), trỏ thẳng ảnh 4:3 của ô Học; trâu phải thấy đang cúi gặm cỏ. Không ảnh mới. Ảnh bàn tay rải thóc có hai bàn tay làm chủ thể (TEMPLATE luật hình 9 ra sau ảnh này): nếu SK-077 thay ảnh ô Học "Fed by people", giỏ đổi theo, không cần sửa chữ. Thẻ mới thỏ, cá sấu dùng lại ảnh đã có trong bài (w1); mục ảnh `tray.tray_rabbit`, `tray.tray_croc`, ba mục giỏ là mục mới designer thêm (`same_as`). Giữ mục `tray.tray_owl` (thẻ thưởng, bài ba, bài bốn trỏ tới); bỏ `tray.tray_kite`, `tray.tray_rubber_duck`, `tray.tray_buffalo` nếu không chỗ nào khác trỏ tới.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; chốt sau khi phiên chính chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `explore_graze` trâu gặm cỏ | ô Học "Graze", giỏ "Grazes", từ `graze` | 3 |
  | `explore_fed` bàn tay rải thóc | ô Học "Fed by people", giỏ "Fed by people", từ `feed` | 3 |
  | `explore_hunt` cú | ô Học "Hunt", giỏ "Hunts", q1_owl, q2, q4, từ `hunt`, thẻ thưởng | 7 (SK-161: bỏ `q3_owl`; trong lượt Khởi động + Quiz còn hai lần: q1_owl, ảnh câu q4) |
  | `explore_fur` thỏ | w1_rabbit, q4_rabbit (thẻ thỏ bỏ 29/11) | 2 |
  | `dong-co-xavan/tray_zebra` ngựa vằn | thẻ, q3_zebra (SK-161) | 2 |
  | `tray_egret` cò | thẻ, q3_egret, q4_egret | 3 |
  | `q1_reptiles` cá sấu | thẻ, w1_croc | 2 |
  | `explore_pets` chó | thẻ, q1_dog, q4_dog (SK-161) | 3 |
  | `tray_goldfish` cá vàng | thẻ, w2, q3_goldfish | 3 (SK-161: bỏ `q1_goldfish`; trong lượt còn hai lần: w2, q3) |
  | `w1_buffalo` trâu bên suối | q1_buffalo (thẻ trâu bỏ) | 1 |

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm), `word_list` (food, hunt, graze).
  - Chơi: `sort_into_groups` (SK-071 bước 2): ba giỏ (`tray_fed`, `tray_graze`, `tray_hunt`, theo thứ tự mở; đổi 29/11), năm thẻ (hai, một, hai), không món bẫy.
  - Khởi động: `single_choice` (w1, hai lựa chọn, ôn chủ đề số một bài sáu), `true_false` (w2 Đúng, ôn chủ đề số một bài một; w3 Sai, ôn chủ đề số một bài bảy).
  - Quiz: `single_choice` (q1, q3, q4), `true_false` (q2 Đúng, q5 Đúng, q6 Sai). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`people_feed_all_animals`).
- **Vị trí đáp án đúng:** hết hiệu lực 15/11 (SK-047, app xáo lựa chọn).
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Fed by people" mở; chạm Ngựa vằn → thẻ về kệ, đọc `feedback` ("Look around it. Is anyone bringing it food?"); chạm Cá vàng, Con chó → giỏ đóng, giỏ "Grazes" mở; chạm Con cò → thẻ về kệ, đọc `feedback` ("Look! What does it catch in fields?"); chạm Ngựa vằn → giỏ đóng, giỏ "Hunts" mở; chạm Con cò, Cá sấu → `done` và mũi tên sang Quiz. (Đổi 29/11 theo thứ tự giỏ mới.)
- **Chạy `ids`:** sau `_topic.md`. Bài 2, 3 trỏ Khởi động về bài này.
- **Từ EN có thể ngoài Starters/Movers:** graze, hunt, owl, egret, douc, silkworm, mulberry, flat, quietly, scratches, nibble.
