---
id: 59d9d765-e3f1-4349-be51-58423e32bc46
topic: goi-ten-va-nhom-dong-vat
slug: dong-vat-co-vu
order: 2
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: Naming mammals
vi: Động vật có vú
> Giữ đúng tên ở `content/syllabus.json` (`naming-and-grouping-animals`, bài số hai).

## Mục tiêu
en: I can name animals that are mammals.
vi: Em gọi tên được những con vật là động vật có vú.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-041, ngày 12/11/2026. Mọi dòng `id:` để trống; chạy `ids` sau bài một (Khởi động trỏ về bài một).
> Sửa `people_not_animals` ở ý chính ba, ô Học "People" và câu q6 (gắn key). Đặt nền cho `water_animals_are_fish` (bài bốn): cá heo ở ô "Big and small" (từ SK-070 lô 1 là `fact` "Baby dolphins drink milk under the water."; trước là ví dụ bốn), món cá heo ở phần Chơi.

## Ý chính
1.en: Mammals have hair or fur.
1.vi: Động vật có vú có lông hoặc có tóc.
2.en: Baby mammals drink milk from their mother.
2.vi: Con non của động vật có vú bú sữa mẹ.
3.en: People are mammals, too.
3.vi: Con người cũng là động vật có vú.
> Từ cụ thể tới trừu tượng: điều bé sờ, thấy được (lông), điều bé biết qua mèo, trâu ở nhà (bú sữa), rồi tự xếp mình vào nhóm (con người là động vật có vú).
> Bỏ "máu nóng" và "có xương sống" của sườn (mục Lệch so với sườn ở `_topic.md`).

## Khởi động

> Hai câu, đều ôn bài một (bài trước, khoảng một ngày). Chủ đề Explorer đầu tiên nên chưa có bài cách một tuần.

### w1
id: 922da2aa-b43a-4c5f-837b-776f6b96cc75
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha
prompt.en: A goldfish can be a pet.
prompt.vi: Cá vàng có thể là thú cưng.
image.brief: Dùng lại hình `tray_goldfish` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): goldfish aquarium plants side view
image.alt.en: A goldfish in a tank
image.alt.vi: Cá vàng trong bể
answer: true
hint.en: Look where this goldfish lives.
hint.vi: Em nhìn xem cá vàng đang sống ở đâu nhé.
explanation_correct.en: Yes! Goldfish live in tanks at home.
explanation_correct.vi: Đúng rồi! Cá vàng sống trong bể ở nhà.
explanation_wrong.en: This is true. Pets can swim.
explanation_wrong.vi: Câu này đúng. Thú cưng có con biết bơi.
feedback_false.en: A goldfish lives in a tank at home.
feedback_false.vi: Cá vàng sống được trong bể ở nhà.
> Ôn `pets_have_four_legs` (câu q6 bài một), không gắn key.

### w2
id: daa483c5-9bc3-466b-be55-e7421e8114b5
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha
prompt.en: Which one is a farm animal?
prompt.vi: Con nào là vật nuôi trong chuồng?
image.brief: [ảnh] Bầu trời chiều màu cam phía trên một rặng cây đen in bóng; không có con vật, không có chim, không có người, không có dây điện, không có chữ. Từ khoá tìm ảnh (EN): dusk sky bamboo silhouette
image.alt.en: The evening sky over the trees
image.alt.vi: Trời chiều trên rặng cây
hint.en: Which one lives in a shed or yard?
hint.vi: Con nào sống ở chuồng hay ngoài sân?
explanation_correct.en: Yes! A buffalo helps on the farm.
explanation_correct.vi: Đúng rồi! Trâu là vật nuôi, giúp nhà nông cày ruộng.
explanation_wrong.en: The answer is the buffalo. It lives in a shed.
explanation_wrong.vi: Đáp án là con trâu. Trâu sống ở chuồng.
> Ôn ô Học "Farm animals" bài một (nhóm bài một không hỏi ở quiz). Ba lựa chọn đúng ba nhóm của bài một: động vật hoang dã, vật nuôi trong chuồng, thú cưng. Ba ảnh đều đã có ở bài một.
> Hình câu hỏi là trời chiều trung tính; không dùng ruộng lúa hay sân nhà, vì hai cảnh đó gợi con trâu.
> Hình gốc (trời chiều), dùng lại ở bài ba q3. Rà chữ tester 12/11 (N1, n13): `[ảnh]` chuyển từ câu q5 lên đây; q5 không dùng trời chiều nữa vì cảnh chạng vạng gợi con dơi.

#### option w2_douc
correct: false
feedback.en: A douc lives free in the forest.
feedback.vi: Voọc sống tự do trong rừng.
label.en: douc
label.vi: con voọc
image.brief: Dùng lại hình `explore_wild` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): red-shanked douc langur tree
image.alt.en: A douc in a tree
image.alt.vi: Con voọc trên cây

#### option w2_buffalo
correct: true
label.en: buffalo
label.vi: con trâu
image.brief: Dùng lại hình `w1_buffalo` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): water buffalo drinking stream horns
image.alt.en: A buffalo drinking at a stream
image.alt.vi: Con trâu uống nước bên suối
> SK-054 (đợt 4): `alt.vi` cũ "Con trâu" trùng nhãn của đáp án đúng, VoiceOver đọc ra đúng tên đáp án mà không tả hình. `alt` mới tả hình, giống mọi chỗ dùng ảnh này trong chủ đề.

#### option w2_parakeet
correct: false
feedback.en: A parakeet is a pet in our home.
feedback.vi: Vẹt yến phụng là thú cưng trong nhà.
label.en: parakeet
label.vi: vẹt yến phụng
image.brief: Dùng lại hình `tray_parakeet` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): budgerigar perch cage green
image.alt.en: A parakeet on a perch
image.alt.vi: Con vẹt yến phụng đậu trên thanh gỗ

## Học

> Bốn ô, từ cụ thể tới trừu tượng: lông (sờ, thấy được), sữa, động vật có vú to nhỏ đủ kiểu (dơi biết bay, cá heo sống dưới biển), con người.
> Ô "Big and small" có dơi và cá heo để bé thấy động vật có vú không chỉ là con bốn chân trên cạn (sườn: dùng thật nhiều loài, cả thú hoang). Hai con này có ảnh ở phần Chơi.
> SK-070 lô 1 (25/11, nháp AI): mỗi ô có thêm `fact` ("Bé có biết?"); ô có `fact` thì app không đọc `examples` nữa. Ý "phần lớn động vật có vú đẻ con, không đẻ trứng" (ví dụ ba ô "Milk", câu q3) nay ở `fact` ô "Milk". Cá heo (nền cho `water_animals_are_fish` bài bốn; câu w2 bài 5 *Những nơi sống trên Trái Đất*) nay ở `fact` ô "Big and small" (cá heo con bú sữa). Dơi chỉ còn ở kệ Chơi, câu q5 và thẻ thưởng; câu q5 là DOK 2 (bé nhìn lông). Bảng hệ quả ở SK-070 mục "Content-editor lô 1".

### explore
id: 36c5bab9-7893-488a-a61d-ce09bca4725e
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_fur
label.en: Hair or fur
label.vi: Lông hoặc tóc
color: vang_hoe
sentence.en: Mammals have hair or fur.
sentence.vi: Động vật có vú có lông hoặc có tóc.
fact.en: A rabbit has thick fur under its feet.
fact.vi: Thỏ có một lớp lông dày ngay dưới bàn chân.
> Đã kiểm E2 (nguồn đã dẫn): Lòng bàn chân thỏ không có đệm thịt, chỉ có lớp lông dày. Nguồn (đã mở 25/11): Vennen K.M., Mitchell M.A., "Rabbits", *Manual of Exotic Pet Practice* (Elsevier, 2009), bản trên PubMed Central, https://pmc.ncbi.nlm.nih.gov/articles/PMC7152457 ("Unlike dogs and cats, rabbits lack footpads" · "their feet are covered with thick coarse fur that protects the plantar and palmar surfaces"); phụ: House Rabbit Society, "Treating sore hocks", https://rabbit.org/treating-sore-hocks/ ("they rely almost exclusively on a thick pad of wool to protect them from impact and friction."; trang này có lúc hết giờ với máy).
> `fact` đổi 25/11 (chốt nguồn): bản trước "Whiskers help a rabbit feel in the dark." · "Bộ ria giúp thỏ dò đường trong bóng tối." không có trang tổ chức nào mở được nói riêng về ria thỏ. Câu mới nối ý chính một (lông) với chỗ bé không ngờ (dưới bàn chân). Ảnh thỏ ngồi trên cỏ, lòng bàn chân không thấy (luật 7). Chữ in mười ba từ.
image.brief: [ảnh] Một con thỏ lông trắng ngồi trên bãi cỏ, nhìn nghiêng, thấy rõ bộ lông mềm và cả con; không có chuồng, không có người, không có chữ. Từ khoá tìm ảnh (EN): white rabbit sitting grass
image.alt.en: A white rabbit on the grass
image.alt.vi: Con thỏ trắng trên cỏ
examples.1.en: a rabbit's soft fur
examples.1.vi: bộ lông mềm của con thỏ
examples.2.en: a buffalo's short hair
examples.2.vi: lông ngắn của con trâu
examples.3.en: the hair on your head
examples.3.vi: tóc trên đầu em
> Hình gốc, dùng lại ở từ `mammal`, bài ba q3, bài sáu.
> [CẦN KIỂM] Trâu có lông thưa, ngắn. Chữ VI dùng "lông" cho động vật có vú, "lông vũ" cho chim (bảng Tên gọi).

#### group explore_milk
label.en: Milk
label.vi: Sữa
color: cham
sentence.en: Baby mammals drink milk from their mother.
sentence.vi: Con non của động vật có vú bú sữa mẹ.
fact.en: Only a few mammals lay eggs.
fact.vi: Chỉ có rất ít động vật có vú đẻ trứng.
> Đã kiểm E2 (nguồn đã dẫn): Phần lớn động vật có vú đẻ con; chỉ thú mỏ vịt và thú lông nhím đẻ trứng. Nguồn (đã mở 25/11): San Diego Zoo Wildlife Alliance, "Platypus", https://animals.sandiegozoo.org/animals/platypus ("Platypuses and echidnas are the only living mammals that lay eggs."); phụ: Animal Diversity Web, "Mammalia", https://animaldiversity.org/accounts/Mammalia/ ("Monotremes (Prototheria) lay eggs…").
> Đổi 25/11 theo tester lô 1 (Nên sửa 2): bản trước "Most mammals have babies, not eggs." · "Phần lớn động vật có vú đẻ con, không đẻ trứng." chép từng chữ ví dụ ba. Câu mới nói điều bất ngờ (có thú đẻ trứng) mà vẫn cho q3 chỗ dựa: trâu là thú, gần như thú nào cũng đẻ con. Không nêu tên thú mỏ vịt (để dành *Sinh sản ở động vật*, Scientist). Chữ in mười ba từ.
> `fact` mang ý của ví dụ ba ("most mammals have babies, not eggs"), viết lại: câu q3 ("A baby buffalo comes from an egg.", Sai), câu w1 bài một *Cơ thể của em* ("A mother dog lays eggs.", Sai) và câu w1 bài bốn cần (ngoại lệ luật 4).
image.brief: [ảnh] Một con mèo mẹ nằm nghiêng cho đàn mèo con bú, chụp ngang tầm thấp, thấy rõ mèo mẹ và các con; nền chăn hoặc sàn trơn; không có người, không có chữ. Từ khoá tìm ảnh (EN): mother cat nursing kittens
image.alt.en: A cat feeding her kittens
image.alt.vi: Mèo mẹ cho mèo con bú
examples.1.en: kittens drink milk
examples.1.vi: mèo con bú sữa
examples.2.en: a baby buffalo drinks milk
examples.2.vi: nghé con bú sữa trâu mẹ
examples.3.en: most mammals have babies, not eggs
examples.3.vi: phần lớn động vật có vú đẻ con, không đẻ trứng
examples.4.en: human babies drink milk, too
examples.4.vi: em bé cũng bú sữa mẹ
> Đã kiểm E2 (nguồn San Diego Zoo ở dòng `fact` ô này): Ví dụ ba nói "phần lớn" vì thú mỏ vịt và thú lông nhím đẻ trứng; bài không nói tên hai loài này (để dành *Sinh sản ở động vật*, Scientist số một).
> Ảnh mèo mẹ cho con bú không dùng ở câu hỏi nào (là bằng chứng của q2).

#### group explore_big_small
label.en: Big and small
label.vi: To và nhỏ
color: gi_dong
sentence.en: Mammals can be big or small.
sentence.vi: Động vật có vú có con to, có con nhỏ.
fact.en: Baby dolphins drink milk under the water.
fact.vi: Cá heo con bú sữa mẹ ngay dưới nước.
> [CẦN KIỂM] Cá heo là động vật có vú; cá heo con bú sữa mẹ dưới nước. Nguồn (đã mở 25/11): SeaWorld Parks, "Bottlenose dolphin: Care of young", https://seaworld.org/animals/all-about/bottlenose-dolphin/care-of-young/ ("Calves nurse below water, close to the surface."); phụ: NOAA Fisheries, "Common bottlenose dolphin", https://www.fisheries.noaa.gov/species/common-bottlenose-dolphin ("Once calves are born, they nurse for approximately 20 months…"). Vế "dưới nước" chỉ có ở trang SeaWorld (thuỷ cung, không phải cơ quan khoa học nhà nước), nên người duyệt xem. SK-111 giữ cờ: nguồn đỡ một phần (vế "dưới nước" chỉ có SeaWorld; SK-082 đã liệt kê).
> `fact` mang ý của ví dụ bốn ("a dolphin swims in the sea"), cụ thể hơn: cá heo sống dưới nước mà vẫn bú sữa, nên là động vật có vú. Câu w2 bài 5 *Những nơi sống trên Trái Đất* ("A baby dolphin drinks milk from its mum.") và nền của câu q6 bài bốn (`water_animals_are_fish`) cần (ngoại lệ luật 4). Câu không nói thẳng "cá heo không phải cá", để câu q6 bài bốn vẫn phải suy. Luật 7: ảnh con voi, không thấy cá heo.
image.brief: [ảnh] Một con voi châu Á trưởng thành đứng dưới nước, thấy cả con và vòi, cắt riêng một con từ ảnh cả đàn; không có chuồng, hàng rào, người, chữ. Từ khoá tìm ảnh (EN): Asian elephant standing in water
image.alt.en: An elephant in the water
image.alt.vi: Con voi dưới nước
examples.1.en: a big elephant
examples.1.vi: con voi to lớn
examples.2.en: a tiny mouse
examples.2.vi: con chuột nhỏ xíu
examples.3.en: a bat flies at night
examples.3.vi: con dơi bay ban đêm
examples.4.en: a dolphin swims in the sea
examples.4.vi: cá heo bơi dưới biển
> Theo hình designer chọn (designer 12/11): ảnh voi của *Khủng long* (`w1_elephant`) thấy rõ hàng cọc dây thép của chuồng, nên chủ đề này có ảnh voi riêng, gốc ở ô này. Mọi chỗ voi (q4 bài này, bài năm `explore_special` và từ `trunk` (giỏ "Four legs" bài năm thôi dùng ảnh voi từ 28/11), bài sáu q3, thẻ Chơi và từ `herbivore`) trỏ về đây.

#### group explore_people
label.en: People
label.vi: Con người
color: do_son
sentence.en: People are mammals, too.
sentence.vi: Con người cũng là động vật có vú.
fact.en: Tiny hairs cover almost all of your body.
fact.vi: Những sợi lông tơ nhỏ phủ gần khắp người em.
> Đã kiểm E2 (nguồn đã dẫn): Lông tơ mọc gần khắp cơ thể người, trừ lòng bàn tay, lòng bàn chân, môi. Nguồn (đã mở 25/11): KidsHealth, "Your Hair", https://kidshealth.org/en/kids/hair.html ("Hair grows all over the human body except on the palms of the hands, soles of the feet, and lips.").
> `fact` thay ví dụ một ("we have hair") bằng một điều bé tò mò hơn, để câu q6 ("You have hair, so you are a mammal.") có chỗ dựa mà không chép chữ câu hỏi. Ý "em bé bú sữa" (ví dụ hai) bé nghe ở câu chính ô "Milk" và gợi ý câu q6. Luật 7: ảnh bàn tay em bé, lông tơ khó thấy.
image.brief: [ảnh] Bàn tay một em bé nắm lấy ngón tay của người lớn, chụp cận, chỉ thấy hai bàn tay; không thấy mặt, không có nhẫn hay đồng hồ có chữ, không có chữ. Từ khoá tìm ảnh (EN): baby hand holding adult finger
image.alt.en: A baby's hand holding a finger
image.alt.vi: Bàn tay em bé nắm ngón tay người lớn
examples.1.en: we have hair
examples.1.vi: mình có tóc
examples.2.en: babies drink milk
examples.2.vi: em bé bú sữa
examples.3.en: we are animals, too
examples.3.vi: mình cũng là động vật
> Trả lời câu "Em nghĩ sao?" của bài một (Ghi chú cho dev bài một). Bài sáu hỏi lại ở Khởi động w3.

### new_words
id: 31d6b513-fa4f-4dda-a044-e4361cfdb3a7
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: mammal, milk, fur

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 1, 27/11, nháp AI): bé xếp bốn con vật có vú vào ba giỏ theo nơi sống: trên cạn (trâu, mèo), trên trời (dơi), dưới nước (cá heo). Thẻ sai không vào giỏ; xếp hết bốn thẻ là xong.
> Dùng ngay ô "Big and small": bé tự đặt dơi vào giỏ "Trên trời" và cá heo vào giỏ "Dưới nước", nên thấy động vật có vú không chỉ là con bốn chân trên cạn. Ý này SK-072 làm yếu đi; giỏ lấy lại trọn. Cá heo ở giỏ "Dưới nước" đặt nền cho câu q6 bài bốn (`water_animals_are_fish`).
> **Bỏ ba món bẫy** (chim sẻ, thằn lằn, cá vàng; nhóm "Not a mammal"), theo Duy chốt 25/11. Ý "có phải động vật có vú không" của bẫy cũ đã có ở Quiz: câu q1 (con nào có bộ lông mềm: ếch, thằn lằn, mèo), q5 (con nào là động vật có vú: dơi, chim sẻ, cò). Không cần đề xuất câu mới.
> Ảnh giỏ là ảnh cảnh, không phải ảnh con vật: giỏ nói nơi sống, và không có con vật nào làm ảnh giỏ được. Ô Học "Big and small" là voi đứng dưới nước (bé sẽ hiểu voi sống dưới nước), ô "Milk" là mèo (trùng thẻ), ô "Hair or fur" là thỏ (con vật có vú, cạnh hai giỏ cảnh sẽ lệch kiểu). Không có con có vú nào khác biết bay ngoài dơi. Ba ảnh cảnh có sẵn, không có con vật: đồng cỏ khô vàng (`noi-song-tren-trai-dat/dong-co-xavan`), trời chiều trên rặng cây (câu w2 bài này), mặt biển xanh (bài tám câu q3). Đổi 28/11 sau tester đợt 4 (cũ: góc vườn có hàng rào tre bài một, ao làng bài bốn); lý do dưới từng giỏ.
> **Thứ tự giỏ** (ghi 29/11 chiều, tester SK-071 "Lô nội dung 2" mục d; thứ tự không đổi): "On land" mở trước: trâu, mèo là con có vú bé gặp hằng ngày, sống trên cạn, dễ thấy nhất. Rồi "In the air" (dơi), "In water" cuối (cá heo). Lúc giỏ "On land" mở, chạm dơi hay cá heo thì thẻ về kệ: bé thấy con có vú không chỉ sống trên cạn (ý chính của ô "Big and small").

### tray
id: bce0543d-3327-4040-a7ee-366533aa4dd4
type: sort_into_groups
version: 1
prompt.en: Put each mammal in its basket.
prompt.vi: Em xếp mỗi con vật có vú vào đúng giỏ nhé.
messages.start.en: Where does each mammal live?
messages.start.vi: Mỗi con vật có vú sống ở đâu nhỉ?
messages.done.en: Great! Mammals live in many places.
messages.done.vi: Tuyệt! Động vật có vú sống ở nhiều nơi.
> `prompt` sáu từ, `start` năm từ, `done` sáu từ (chữ của `balanced` cũ).

#### group tray_land
label.en: On land
label.vi: Trên cạn
color: gi_dong
image.brief: Dùng lại hình `explore_dry` ở bài `noi-song-tren-trai-dat/dong-co-xavan`. Cắt vuông lấy phần đồng cỏ khô vàng và mặt đất, ít trời; trong khung không có con vật nào (có thì cắt bỏ; không cắt được thì báo). Từ khoá tìm ảnh (EN): savanna dry season
image.alt.en: A field of dry yellow grass
image.alt.vi: Cánh đồng cỏ khô vàng
> SK-071 sau tester đợt 4 (28/11): ảnh cũ là hàng rào tre trước khu vườn (`con-vat-nuoi-trong-nha/w1`), vốn là hình giữ chỗ trung tính của hình câu hỏi bị ẩn ở rất nhiều bài (SK-070 Quyết định 42), và cùng ngả xanh lá với ảnh giỏ "In water" cũ nên cặp "trên cạn, dưới nước" khó tách. Ảnh mới là đồng cỏ khô màu vàng: khác màu hẳn biển xanh của giỏ "In water" và trời chiều của giỏ "In the air"; trâu (thẻ) ăn cỏ nên bé nối được. Ảnh cảnh, không con vật: khác loài với mọi thẻ. Không dùng trong lượt của bài này.
> Phương án dự phòng (ảnh xavan có con vật không cắt được): con đường đất đỏ khô dưới nắng, `explore_dry_season` ở bài `thoi-tiet-va-cac-mua/mua-mua-va-mua-kho`, `alt` "A dry dirt road" · "Con đường đất khô".

#### group tray_air
label.en: In the air
label.vi: Trên trời
color: vang_hoe
image.brief: Dùng lại hình `w2`. Từ khoá tìm ảnh (EN): dusk sky bamboo silhouette
image.alt.en: The evening sky over the trees
image.alt.vi: Trời chiều trên rặng cây

#### group tray_water
label.en: In water
label.vi: Dưới nước
color: cham
image.brief: Dùng lại hình `q2` ở bài `noi-song-tren-trai-dat/bien-va-dai-duong` (sóng trên mặt biển; designer 28/11: ảnh bãi biển `q3` của bài 8 thu về khung giỏ chỉ còn mảng cát xám, không rõ là nước). Từ khoá tìm ảnh (EN): sea waves blue water
image.alt.en: Waves on the sea
image.alt.vi: Sóng trên mặt biển
> SK-071 sau tester đợt 4 (28/11): ảnh cũ là ao làng phủ kín bèo tấm (`ca-va-luong-cu/q1`); thu về cỡ giỏ thì thành một mảng xanh lá, trông như bãi cỏ, không đọc ra "dưới nước". Ảnh mới là mặt biển xanh vắng: nước rõ, khác màu hẳn đồng cỏ khô của giỏ "On land"; cá heo (thẻ) nhảy khỏi mặt biển nên bé nối được. Ảnh cảnh, không con vật, không người: khác loài với mọi thẻ. Không dùng trong lượt của bài này.

#### item tray_buffalo
label.en: Buffalo
label.vi: Con trâu
group: tray_land
image.brief: Dùng lại hình `explore_plants` ở bài `goi-ten-va-nhom-dong-vat/con-vat-an-gi`. Từ khoá tìm ảnh (EN): water buffalo grazing grass field
image.alt.en: A buffalo eating grass
image.alt.vi: Con trâu gặm cỏ
feedback.en: Look at its legs and hooves.
feedback.vi: Em nhìn chân và móng của nó nhé.
> Đổi ảnh 27/11 (đợt 4): ảnh trâu uống nước bên suối dễ làm bé xếp trâu vào giỏ "Dưới nước"; ảnh trâu gặm cỏ trên đồng (bài sáu) thấy rõ bốn chân trên mặt đất. Ảnh trâu bên suối còn ở câu w2.

#### item tray_cat
label.en: Cat
label.vi: Con mèo
group: tray_land
image.brief: Dùng lại hình `w3_cat` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): tabby cat on step side view
image.alt.en: A cat on a step
image.alt.vi: Con mèo trên bậc thềm
feedback.en: Look at its four paws.
feedback.vi: Em nhìn bốn bàn chân của nó nhé.

#### item tray_bat
label.en: Bat
label.vi: Con dơi
group: tray_air
image.brief: [ảnh] Một con dơi quả treo ngược trên cành cây, thấy rõ đôi cánh da khép quanh thân, mặt và bộ lông nâu; nền lá xanh; không có người, không có chữ. Từ khoá tìm ảnh (EN): fruit bat hanging tree branch
image.alt.en: A bat hanging from a branch
image.alt.vi: Con dơi treo trên cành
feedback.en: Look at its big wings of skin.
feedback.vi: Em nhìn đôi cánh da to của nó nhé.
> Hình gốc, dùng lại ở thẻ thưởng, bài ba và các chủ đề khác. Câu q5 và từ `bat` dùng một ảnh dơi khác (designer chọn, file chọn ảnh).
> [CẦN KIỂM] Dơi quả có ở Việt Nam (biên tập nhớ loài dơi quả, dơi chó). Ảnh dơi đang bay lúc chạng vạng thường nhoè, nên chọn ảnh dơi treo; giỏ "Trên trời" dựa vào hiểu biết "dơi biết bay" của ô Học. `feedback` chỉ vào đôi cánh, vì ảnh dơi đang treo, không đang bay.

#### item tray_dolphin
label.en: Dolphin
label.vi: Cá heo
group: tray_water
image.brief: [ảnh] Một con cá heo nhảy lên khỏi mặt biển xanh, thấy cả con; chụp ngoài biển, không phải cá heo biểu diễn ở bể; không có người, không có tàu, không có chữ. Ưu tiên ảnh NOAA trên Commons, không kèm logo cơ quan. Từ khoá tìm ảnh (EN): dolphin jumping out of sea NOAA
image.alt.en: A dolphin jumping out of the sea
image.alt.vi: Cá heo nhảy lên khỏi mặt biển
feedback.en: Look at its fins and tail.
feedback.vi: Em nhìn vây và đuôi của nó nhé.
> Hình gốc, dùng lại ở bài bốn (câu q6), bài tám (câu q4), giỏ "Swims" bài một, giỏ "No legs" bài năm. [CẦN KIỂM] Cá heo là động vật có vú (như `water_animals_are_fish` ở `_topic.md`).
> `feedback` bốn thẻ năm đến bảy từ EN, chỉ chỗ cần nhìn (chân, cánh, vây), không gọi tên giỏ.

## Quiz

> Hình tư duy: spectrum (lộ trình ở `_topic.md`).
> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1 ba lựa chọn, q5 hai lựa chọn), `true_false` (q2, q3, q6), `order_sequence` (q4, ba thẻ).

### q1
id: f60bf09b-705b-440a-824e-4f7c4e429040
format: single_choice
version: 1
dok: 1
prompt.en: Which animal has fur?
prompt.vi: Con nào có bộ lông mềm?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for soft hair on its body.
hint.vi: Em tìm con có lông mềm trên mình nhé.
explanation_correct.en: Yes! A cat has fur. It is a mammal.
explanation_correct.vi: Đúng rồi! Mèo có bộ lông mềm. Mèo là động vật có vú.
explanation_wrong.en: The answer is the cat. It has fur.
explanation_wrong.vi: Đáp án là con mèo. Mèo có lông.
> Không đặt con gà trong câu này: tiếng Việt gọi lông gà cũng là "lông", bé nghe VI dễ chọn gà. Ba lựa chọn: ếch (da trơn), thằn lằn (vảy), mèo (lông). VI câu hỏi viết "bộ lông mềm" để rõ nghĩa "fur".

#### option q1_frog
correct: false
feedback.en: A frog has smooth skin, no fur.
feedback.vi: Ếch có da trơn, không có lông.
label.en: frog
label.vi: con ếch
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước

#### option q1_lizard
correct: false
feedback.en: A lizard has scales, not fur.
feedback.vi: Thằn lằn có vảy, không có lông.
label.en: lizard
label.vi: thằn lằn
image.brief: Dùng lại hình `w3_lizard` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): common sun skink Eutropis multifasciata on rock
image.alt.en: A lizard on a rock
image.alt.vi: Con thằn lằn trên hòn đá

#### option q1_cat
correct: true
label.en: cat
label.vi: con mèo
image.brief: Dùng lại hình `w3_cat` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): tabby cat on step side view
image.alt.en: A cat on a step
image.alt.vi: Con mèo trên bậc thềm

### q2
id: 1b52b5ba-bf8c-4117-9409-5980759b7b11
format: true_false
version: 1
dok: 1
prompt.en: A kitten drinks milk from its mum.
prompt.vi: Mèo con bú sữa mẹ.
image.brief: Dùng lại hình `q4` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): kitten sitting floor looking up
image.alt.en: A kitten looking up
image.alt.vi: Mèo con ngẩng đầu nhìn lên
answer: true
hint.en: Remember the mother cat and her kittens.
hint.vi: Em nhớ lại mèo mẹ và đàn mèo con nhé.
explanation_correct.en: Yes! Kittens drink their mother's milk.
explanation_correct.vi: Đúng rồi! Mèo con bú sữa của mèo mẹ.
explanation_wrong.en: This is true. Kittens drink milk.
explanation_wrong.vi: Câu này đúng. Mèo con bú sữa mẹ.
feedback_false.en: A mother cat feeds her kittens milk.
feedback_false.vi: Mèo mẹ cho mèo con bú sữa.
> Hình câu hỏi là mèo con một mình, không phải ảnh mèo mẹ cho con bú của ô Học (bằng chứng của đáp án).

### q3
id: c9cad192-6a06-4ba5-9612-28b3953a83eb
format: true_false
version: 1
dok: 1
prompt.en: A baby buffalo comes from an egg.
prompt.vi: Nghé con nở ra từ quả trứng.
image.brief: [ảnh] Một con nghé (trâu con) đứng phía trước trên bãi cỏ, nhìn ngang, thấy cả con; phía sau chỉ thấy chân trâu mẹ và một sợi dây thép rào bãi cỏ, đầu trâu mẹ đã cắt khỏi khung; không có người, không có chữ. Từ khoá tìm ảnh (EN): water buffalo calf standing field
image.alt.en: A baby buffalo in a field
image.alt.vi: Nghé con trên đồng
answer: false
hint.en: Remember: a buffalo is a mammal.
hint.vi: Em nhớ nhé: trâu là động vật có vú.
explanation_correct.en: A mother buffalo has a baby. No egg!
explanation_correct.vi: Trâu mẹ đẻ ra nghé con, không đẻ trứng.
explanation_wrong.en: This is false. Buffaloes have babies.
explanation_wrong.vi: Câu này sai. Trâu đẻ con, không đẻ trứng.
feedback_true.en: A mother buffalo has a baby calf.
feedback_true.vi: Trâu mẹ đẻ ra một chú nghé con.
> Câu nhớ lại `fact` ô "Milk" (từ SK-070 lô 1; trước là ví dụ ba, nay app không đọc). Đáp án Sai nên giải thích khi đúng không mở đầu bằng "Yes!". Gợi ý cho bé một mắt xích (trâu là động vật có vú), bé phải tự nối với "đẻ con".
> Hình gốc, dùng lại ở câu w3 bài bốn.

### q4
id: 33db1c10-bd6b-4474-893f-03f3cb4dedc0
format: order_sequence
version: 1
dok: 2
prompt.en: Tap from smallest to biggest.
prompt.vi: Em chạm từ con nhỏ nhất tới con to nhất.
image.brief: Dùng lại hình `w1` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): rice field wind waves Vietnam
image.alt.en: Wind blowing over a rice field
image.alt.vi: Gió thổi trên cánh đồng lúa
answer: q4_kitten, q4_buffalo, q4_elephant
hint.en: Think how big each one really is.
hint.vi: Em nghĩ xem ngoài đời mỗi con to cỡ nào nhé.
explanation_correct.en: Yes! Kitten, buffalo, then elephant.
explanation_correct.vi: Đúng rồi! Mèo con, rồi trâu, rồi voi.
explanation_wrong.en: The order is kitten, buffalo, elephant.
explanation_wrong.vi: Thứ tự là mèo con, trâu, voi.
> SK-077 phần C (đợt 4): thẻ mèo đổi sang mèo con, thẻ trâu đổi sang ảnh trâu gặm cỏ. Ảnh mèo cũ vừa là lựa chọn câu q1 vừa là thẻ câu này (`option_and_card`), và dùng bốn chỗ trong bài; ảnh trâu bên suối vừa là lựa chọn câu w2 vừa là thẻ câu này. Thứ tự đúng không đổi (con nhỏ nhất vẫn là con mèo).
> DOK 2: so sánh theo hiểu biết ngoài đời (ô "Big and small"). Ba ảnh phải cho con vật cùng cỡ trong khung, để bé không xếp theo cỡ hình (Ghi chú cho hoạ sĩ). Thẻ trong file không theo thứ tự đúng.
> Gợi ý nói "ngoài đời" để bé không nhìn cỡ hình.

#### item q4_elephant
label.en: elephant
label.vi: con voi
image.brief: Dùng lại hình `explore_big_small`. Từ khoá tìm ảnh (EN): Asian elephant standing in water
image.alt.en: An elephant in the water
image.alt.vi: Con voi dưới nước

#### item q4_kitten
label.en: kitten
label.vi: mèo con
image.brief: Dùng lại hình `q4` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): kitten sitting floor looking up
image.alt.en: A kitten looking up
image.alt.vi: Mèo con ngẩng đầu nhìn lên

#### item q4_buffalo
label.en: buffalo
label.vi: con trâu
image.brief: Dùng lại hình `explore_plants` ở bài `goi-ten-va-nhom-dong-vat/con-vat-an-gi`. Từ khoá tìm ảnh (EN): water buffalo grazing grass field
image.alt.en: A buffalo eating grass
image.alt.vi: Con trâu gặm cỏ

### q5
id: e948aba8-74db-48a3-a0df-0f2d3df72dc0
format: single_choice
version: 1
dok: 2
prompt.en: A bat can fly. What makes it a mammal?
prompt.vi: Dơi biết bay. Điều gì làm dơi là động vật có vú?
image.brief: Dùng lại hình `q3` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): village house yard Vietnam morning
image.alt.en: A yard in a village
image.alt.vi: Sân nhà ở làng quê
hint.en: Do birds have this, too?
hint.vi: Chim có cái này không nhỉ?
explanation_correct.en: Yes! A bat has fur, so it is a mammal.
explanation_correct.vi: Đúng rồi! Dơi có bộ lông mềm, nên dơi là động vật có vú.
explanation_wrong.en: The answer is fur. Birds have wings, too.
explanation_wrong.vi: Đáp án là bộ lông mềm. Chim cũng có cánh mà.
> E2 (content-editor 29/11 tối, nháp AI; SK-082 danh sách E2 #1 bài 2 · q5): câu cũ "Which one is a mammal?" (dơi, chim sẻ, cò) đổi thành câu hỏi đặc điểm, để từ core `fur` là nhãn đáp án và `mammal` ở câu hỏi. Giữ ô q5, `single_choice`, DOK 2 (Lộ trình khoá câu 5 là `true_false` khi Chơi đổi sang `axis`; tới lúc đó giữ `single_choice` như dòng "Hiện tại"). DOK 2: dơi có cả lông lẫn cánh; bé phải chọn đặc điểm của nhóm động vật có vú, bỏ qua việc biết bay (cò cũng có cánh). Hai lựa chọn: cả hai ảnh bé đã gặp (dơi ở Chơi, cò ở bài một).
> Khoá `q5_bat` giữ (từ `bat` và mục chọn ảnh dùng ảnh dơi thứ hai này). Bỏ lựa chọn chim sẻ (`q5_sparrow`, dùng lại ảnh *Hô hấp*, không chỗ nào trỏ khoá này).
> Rà chữ tester 12/11 (N1): hình câu hỏi đổi từ trời chiều (gợi con dơi bay đêm) sang sân nhà làng quê (hình vẽ của *Hô hấp*, chỉ làm hình câu hỏi).

#### option q5_bat
correct: true
label.en: fur
label.vi: bộ lông mềm
image.brief: Dùng lại hình `tray_bat`. Từ khoá tìm ảnh (EN): fruit bat hanging tree branch
image.alt.en: A bat hanging from a branch
image.alt.vi: Con dơi treo trên cành

#### option q5_egret
correct: false
feedback.en: Birds have wings, too. Look at the body.
feedback.vi: Chim cũng có cánh. Em nhìn thân con vật nhé.
label.en: wings
label.vi: đôi cánh
image.brief: Dùng lại hình `tray_egret` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): white egret flying over grass
image.alt.en: An egret flying over the grass
image.alt.vi: Con cò bay trên bãi cỏ

### q6
id: ae453796-762c-41d9-8734-62507ba54aed
format: true_false
version: 1
dok: 2
misconception: people_not_animals
prompt.en: You have hair, so you are a mammal.
prompt.vi: Em có tóc, vậy em là động vật có vú.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
answer: true
hint.en: What did you drink as a baby?
hint.vi: Hồi còn nhỏ xíu, em bú gì?
explanation_correct.en: Yes! You are a mammal, like a cat.
explanation_correct.vi: Đúng rồi! Em là động vật có vú, giống con mèo.
explanation_wrong.en: This is true. People are mammals, too.
explanation_wrong.vi: Câu này đúng. Con người cũng là động vật có vú.
feedback_false.en: People have hair and drink milk as babies.
feedback_false.vi: Người có tóc, hồi bé cũng bú sữa mẹ.
> Câu misconception (`people_not_animals`): bé nghe câu nói về chính mình và áp ý "có lông hoặc tóc". Bé nghĩ "người không phải động vật" sẽ chạm ngón cái xuống.
> Hình câu hỏi (designer 12/11, main session chốt): không có ảnh hợp lệ mái tóc bạn nhỏ từ phía sau (chỉ có ảnh người lớn, lộ mặt, hoặc nguồn ngoài danh sách), nên dùng lại cảnh trung tính góc vườn của bài một. Không dùng ảnh lông thỏ (`explore_fur`): bé nhìn con thỏ có thể chạm ngón cái lên vì "thỏ là động vật có vú" mà không áp vào chính mình, thành lối tắt. Không dùng ảnh bàn tay em bé (`explore_people`): đó là ô Học "People are mammals, too", bằng chứng của đáp án.
> DOK 2: áp một đặc điểm vào chính mình (tình huống mới: ô Học nói về em bé, câu này nói về chính bé). Câu EN tám từ, có "so" nối hai vế, vẫn là một câu khẳng định.
> Gợi ý hướng bé sang dấu hiệu thứ hai (bú sữa), không nói Đúng hay Sai.

## Từ vựng

### mammal
id: b6e0e40d-d99a-4f1b-8113-31fa920a0ef6
tier: core
term.en: mammal
term.vi: động vật có vú
example.en: A rabbit is a mammal.
example.vi: Con thỏ là động vật có vú.
image.brief: Dùng lại hình `explore_fur`. Từ khoá tìm ảnh (EN): white rabbit sitting grass
image.alt.en: A white rabbit on the grass
image.alt.vi: Con thỏ trắng trên cỏ

### milk
id: 6c55adc3-274d-4883-b245-a26441402dae
tier: core
term.en: milk
term.vi: sữa
example.en: Kittens drink their mother's milk.
example.vi: Mèo con bú sữa mẹ.
image.brief: Dùng lại hình `explore_milk`. Từ khoá tìm ảnh (EN): mother cat nursing kittens
image.alt.en: A cat feeding her kittens
image.alt.vi: Mèo mẹ cho mèo con bú

### fur
id: fb3f0dda-5687-4516-8368-1802c60990ce
tier: core
term.en: fur
term.vi: bộ lông
example.en: A cat has soft fur.
example.vi: Con mèo có bộ lông mềm.
image.brief: Dùng lại hình `w3_cat` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): tabby cat on step side view
image.alt.en: A cat on a step
image.alt.vi: Con mèo trên bậc thềm

### bat
id: cc52eb9b-8eba-4638-a3bf-4b257ea48f7f
tier: extra
term.en: bat
term.vi: con dơi
example.en: A bat is a mammal that flies.
example.vi: Dơi là động vật có vú biết bay.
image.brief: Dùng lại hình `tray_bat`. Từ khoá tìm ảnh (EN): fruit bat hanging tree branch
image.alt.en: A bat hanging from a branch
image.alt.vi: Con dơi treo trên cành

## Thưởng

### bat_card
id: 3e720cc1-14e2-41b5-8389-a63141a5b5bc
set: animals
rarity: common
name.en: Bat
name.vi: Con dơi
tag.en: A flying mammal
tag.vi: Động vật có vú biết bay
fact.en: Bats are the only mammals that really fly.
fact.vi: Dơi là loài động vật có vú duy nhất bay được thật sự.
image.brief: Dùng lại hình `tray_bat`. Từ khoá tìm ảnh (EN): fruit bat hanging tree branch
image.alt.en: A bat hanging from a branch
image.alt.vi: Con dơi treo trên cành
> Đã kiểm E2 (kiến thức phổ thông): Dơi là nhóm động vật có vú duy nhất bay chủ động; sóc bay, chồn bay chỉ lượn. Câu EN tám từ. Bài ba dùng dơi làm lựa chọn sai ở câu q6 ("Which one is a bird?"), thẻ này giúp bé nhớ.

## Ghi chú cho hoạ sĩ

- **Loại hình:** toàn ảnh chụp thật. Không có hình tự vẽ mới. Hình câu q5 dùng lại hình vẽ sân nhà của *Hô hấp* (hình câu hỏi).
- **Ảnh cần tìm (tám):**
  - Khởi động (một): trời chiều trên rặng tre (w2; rà chữ tester 12/11 N1 chuyển từ q5 lên).
  - Học (ba): thỏ trắng trên cỏ; mèo mẹ cho con bú; bàn tay em bé nắm ngón tay người lớn.
  - Chơi (hai): dơi quả treo trên cành; cá heo nhảy khỏi mặt biển.
  - Quiz (một): nghé con (q3). Hình câu q6 dùng lại góc vườn bài một (designer 12/11: không có ảnh mái tóc hợp lệ).
  - Voi: ảnh riêng ở ô "Big and small" (designer 12/11), thay ảnh voi *Khủng long* có chuồng.
- **Dùng lại:** từ bài một (`tray_goldfish`, `explore_wild`, `tray_parakeet`, `q4`, `w1`); từ chủ đề *Khủng long* (`w3_cat`, `w3_lizard`, `q4_frog`, `w1_buffalo`); từ *Hô hấp* (`tray_sparrow`, `tray_egret`, `w1`, `q3`).
- **q4 (`order_sequence`):** ba ảnh dùng lại (mèo con, trâu gặm cỏ, voi; đổi 27/11) có cỡ con vật trong khung khác nhau. Designer cắt lại cho cả ba con chiếm cùng một phần khung (ghi `crop` trong file chọn ảnh), để bé không xếp theo cỡ hình.
- **Màn giỏ (SK-071, đợt 4; đổi 28/11 sau tester đợt 4):** ba ảnh giỏ là ảnh cảnh không có con vật (đồng cỏ khô vàng, trời chiều, mặt biển xanh), bốn thẻ là ảnh con vật. Ảnh giỏ không giống thẻ nào. Ảnh cảnh khung `tray_item` (1:1): designer cắt sao cho nhìn là biết "đất", "trời", "nước", và ba giỏ khác màu nhau (vàng, cam chiều, xanh biển). Ảnh biển: lấy phần mặt nước là chính, ít cát. Ảnh đồng cỏ: không con vật trong khung. Cũ: góc vườn có hàng rào tre (hình giữ chỗ của hình câu hỏi bị ẩn), ao làng phủ bèo (ở cỡ giỏ trông như bãi cỏ).
- **Người trong hình:** chỉ bàn tay (ô "People"); không thấy mặt.
- **Màu:** Học: lông `vang_hoe`, sữa `cham`, to và nhỏ `gi_dong`, con người `do_son`. Giỏ: trên cạn `gi_dong`, trên trời `vang_hoe`, dưới nước `cham`.
- **Số chỗ dùng mỗi ảnh trong bài** (dự kiến theo brief, đợt 4; chốt sau `images check`):

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ | Hiện trong lượt |
  | --- | --- | --- | --- |
  | `w3_cat` mèo | thẻ `tray_cat`, q1_cat, từ `fur` | 3 | 1 |
  | `con-vat-nuoi-trong-nha/w1` góc vườn | q1 (bị ẩn), q6 | 2 | 1 |
  | `explore_fur` thỏ | ô Học, từ `mammal` | 2 | 0 |
  | `explore_milk` mèo mẹ | ô Học, từ `milk` | 2 | 0 |
  | `explore_big_small` voi | ô Học, q4_elephant | 2 | 1 |
  | `explore_plants` trâu gặm cỏ (bài sáu) | thẻ `tray_buffalo`, q4_buffalo | 2 | 1 |
  | `con-vat-nuoi-trong-nha/q4` mèo con | q2, q4_kitten | 2 | 2 (q2 "mèo con bú sữa"; q4 xếp theo cỡ) |
  | `w2` trời chiều | w2 (bị ẩn), giỏ "In the air" | 2 | 0 |
  | `tray_bat` dơi treo | thẻ, thẻ thưởng | 2 | 0 |
  | ảnh dơi thứ hai (designer đã chọn) | q5_bat, từ `bat` | 2 | 1 |
  | `w1_buffalo` trâu bên suối | w2_buffalo | 1 | 1 |
  | `noi-song-tren-trai-dat/dong-co-xavan` `explore_dry` đồng cỏ khô | giỏ "On land" | 1 | 0 |
  | `oc-bach-tuoc-va-con-vat-bien/q3` bãi biển vắng | giỏ "In water" | 1 | 0 |
  | `tray_dolphin` cá heo | thẻ | 1 | 0 |
  | các ảnh còn lại (cá vàng, voọc, vẹt, ếch, thằn lằn, nghé, chim sẻ, cò, bàn tay, ruộng lúa, sân nhà) | một chỗ mỗi ảnh | 1 | ≤ 1 |

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm), `word_list` (mammal, milk, fur).
  - Chơi: `sort_into_groups` (SK-071 đợt 4): ba giỏ (`tray_land`, `tray_air`, `tray_water`), bốn thẻ, không món bẫy.
  - Khởi động: `true_false` (w1, Đúng), `single_choice` (w2, ba lựa chọn). Cả hai `recall_from.lesson: goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`.
  - Quiz: `single_choice` (q1, q5), `true_false` (q2 Đúng, q3 Sai, q6 Đúng), `order_sequence` (q4, ba thẻ). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`people_not_animals`).
  - `order_sequence` cần renderer của SK-040 (bản 0.1.0 chưa hiện được; `build --min-app-version 0.1.0` sẽ báo `format_not_rendered`).
- **Vị trí đáp án đúng:** hết hiệu lực 15/11 (SK-047, app xáo lựa chọn và thẻ xếp thứ tự). q4 thứ tự đúng: mèo con, trâu, voi.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, SK-071):** mở màn → `start`; Con dơi vào giỏ "Trên cạn" → trượt về kệ, đọc `feedback` của dơi; Cá heo vào "Dưới nước" → nằm trong giỏ, đọc tên giỏ; xếp xong bốn thẻ → `done`.
- **Từ EN có thể ngoài Starters/Movers:** mammal, fur, bat, dolphin, kitten, sparrow, egret.
