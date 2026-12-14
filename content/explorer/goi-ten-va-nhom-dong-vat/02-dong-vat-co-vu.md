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
thinking_tool: spectrum
---

## Tiêu đề
en: Naming mammals
vi: Động vật có vú
> Giữ đúng tên ở `content/syllabus.json` (`naming-and-grouping-animals`, bài số hai).

## Mục tiêu
en: I can name animals that are mammals.
vi: Em gọi tên được những con vật là động vật có vú.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Soi lại lô E1 Explorer, ticket SK-161, ngày 10/12/2026 (content-editor S; bậc ghi ở dòng K1–K16 dưới Ý chính). Ticket gốc SK-041, ngày 12/11/2026.
> Sửa `people_not_animals` ở ý chính ba, ô Học "People" và câu q6 (gắn key). Đặt nền cho `water_animals_are_fish` (bài bốn): cá heo ở ô "Big and small" (từ SK-070 lô 1 là `fact` "Baby dolphins drink milk under the water."; trước là ví dụ bốn), thẻ cá heo ở phần Chơi (từ SK-114 là ô thứ ba của trục nhỏ tới to).

## Ý chính
1.en: Mammals have hair or fur.
1.vi: Động vật có vú có lông hoặc có tóc.
2.en: Baby mammals drink milk from their mother.
2.vi: Con non của động vật có vú bú sữa mẹ.
3.en: People are mammals, too.
3.vi: Con người cũng là động vật có vú.
> Từ cụ thể tới trừu tượng: điều bé sờ, thấy được (lông), điều bé biết qua mèo, trâu ở nhà (bú sữa), rồi tự xếp mình vào nhóm (con người là động vật có vú).
> Bỏ "máu nóng" và "có xương sống" của sườn (mục Lệch so với sườn ở `_topic.md`).
> K1–K16 (SK-161, 10/12): bậc **sửa tại chỗ** (trước trượt K5 chưa có câu trục; K10 chưa có `> dựa trên ô`; K12 hint q3 nhắc đáp án ("a buffalo is a mammal"), hint w2, q5 chép lại hay có/không; K13 explanation_wrong q2, q6 chép câu hỏi, explanation_correct q5 chín từ (`age_words_en`), q1, q3, q4 kèm kết luận; K14 máy 5) → sau 0/16 (tự soát, chưa chạy máy). K14 dự kiến **1** (mammal). fur (ô Hair or fur có ảnh thỏ, thẻ từ vựng mèo), bat (từ vựng `bat` có ảnh dơi bay, thẻ Chơi), dolphin (thẻ Chơi có ảnh; ở `fact` ô "Big and small" ảnh là con voi: nếu tester không nhận là tên thấy được thì K14 = 2, vẫn ≤ 2), scales (feedback q1 chọn thằn lằn, ảnh thằn lằn hiện) là tên thấy được; human, milk chữ thường. K6: câu chính + `fact` 13, 13, 13, 13 từ; không câu EN > 8 từ (`gn/02:460` sửa). K5 mạch kể (lông, sữa, to nhỏ, con người), câu hỏi trục ở ô cuối trả lời. K15: 4 ô một ý. K16: 0 số (số đo ở ghi chú `>` không phải chữ bé nghe; "dài hơn người lớn" của thẻ cá heo giữ `[CẦN KIỂM]`). K10 q4: "mouse" bé nghe ở ví dụ ô "Big and small" (app không đọc khi có `fact`) và thấy ảnh chuột ở lựa chọn; điều cần chọn (có lông) ở ô Hair or fur. Giữ khoá `q6` (26 chỗ mượn), `tray_bat`, `tray_dolphin`, `explore_fur`, `explore_big_small`, `q4_elephant`; không đổi đáp án, lựa chọn, điều được hỏi nên không bump `version`.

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
> ôn bài con-vat-nuoi-trong-nha, ô Pets (`fact` "Fish can be pets.").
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
hint.en: Remember the Animals in the yard picture.
hint.vi: Em nhớ hình Vật nuôi trong chuồng nhé.
explanation_correct.en: Yes! A buffalo helps on the farm.
explanation_correct.vi: Đúng rồi! Trâu là vật nuôi, giúp nhà nông cày ruộng.
explanation_wrong.en: The answer is the buffalo. It lives in a shed.
explanation_wrong.vi: Đáp án là con trâu. Trâu sống ở chuồng.
> ôn bài con-vat-nuoi-trong-nha, ô Animals in the yard (nhãn cũ "Farm animals", đổi ở SK-161 vòng 2; sống ở chuồng hay ngoài sân).
> Ôn ô Học "Animals in the yard" bài một (nhóm bài một không hỏi ở quiz). Ba lựa chọn đúng ba nhóm của bài một: động vật hoang dã, vật nuôi trong chuồng, thú cưng. Ba ảnh đều đã có ở bài một.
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

> Câu hỏi trục: Which animals are mammals? · Những con vật nào là động vật có vú?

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
> K1, K3: `explore_fur` cho thấy bộ lông mềm của thỏ; câu chính "Mammals have hair or fur." nói dấu hiệu ngay, tên ô "Hair or fur" là phần tả (K3 b). (Dòng chuyển từ đầu bài xuống ô đầu theo L1, S vòng 2.)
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
> Theo hình designer chọn (designer 12/11): ảnh voi của *Khủng long* (`w1_elephant`) thấy rõ hàng cọc dây thép của chuồng, nên chủ đề này có ảnh voi riêng, gốc ở ô này. Mọi chỗ voi (q4 bài này tới 01/12, bài năm `explore_special` và từ `trunk` (giỏ "Four legs" bài năm thôi dùng ảnh voi từ 28/11), bài sáu q3, thẻ Chơi và từ `herbivore`) trỏ về đây.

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

> SK-114 F1 (content-editor 01/12, nháp AI): Chơi đổi từ giỏ (`sort_into_groups`, ba giỏ theo nơi sống) sang ráp hình `arrange_board` `axis` "nhỏ tới to", đúng lộ trình ở `_topic.md` (khối 02, bậc 1, hình tư duy `spectrum`, có ô mốc). Bốn ô từ trái sang phải: dơi · mèo · cá heo · voi. Ô bốn (voi) là ô mốc, đặt sẵn; bé đặt ba thẻ (dơi, mèo, cá heo), đúng "bậc 1–2 ba thẻ". Explorer không chữ hai đầu trục: app vẽ cái nêm giấy có chấm nhỏ ở đầu trái, chấm to ở đầu phải.
> **Con vật khác dòng "Đích" cũ của lộ trình** (chuột · chó · voi; pm chốt 01/12 chấp nhận, dòng Đích ở `_topic.md` đã sửa thành dơi · mèo · cá heo · voi, nay khớp): giữ ý (trục nhỏ tới to, ba thú có vú, có ô mốc) nhưng đổi con vật để Chơi vẫn làm việc của ô Học "Big and small": dơi biết bay và cá heo sống dưới biển là thú có vú, nên bé thấy động vật có vú không chỉ là con bốn chân trên cạn. Hai ảnh này lại là hình gốc mà bảy bài khác "Dùng lại hình" (khoá `tray_bat`, `tray_dolphin`), nên giữ ở đây khỏi phải chuyển gốc. Designer đề xuất (SK-114 Thảo luận) chuột · chó · voi với ô mốc chuột; content-editor giữ dơi, cá heo vì hai lý do trên, lấy ảnh voi xavan designer chọn. Không cần tìm ảnh mới.
> **Cỡ thật, mỗi bậc hơn nhau rất xa** (để bậc 1 không có cặp mập mờ): dơi quả nặng khoảng một lạng tới một cân; mèo nhà khoảng bốn cân; cá heo mũi chai trưởng thành hai tới bốn mét, hơn một tạ; voi châu Á vài tấn. Ảnh không cho thấy cỡ (cùng cỡ con vật trong khung), nên bé xếp theo hiểu biết. Đã kiểm E2 (kiến thức phổ thông).
> `feedback` của cá heo "dài hơn người lớn": **tìm nguồn lượt SK-114 vòng 2 (01/12) nhưng không mở được trang nào** (phiên biên tập này không có công cụ mở web), nên **giữ [CẦN KIỂM]**. Trang đề nghị người duyệt mở: NOAA Fisheries, "Common bottlenose dolphin", https://www.fisheries.noaa.gov/species/common-bottlenose-dolphin (mục "Appearance"; biên tập nhớ trang ghi chiều dài cá heo mũi chai trưởng thành tính bằng bộ, khoảng hai tới bốn mét, chưa đối chiếu con số); phụ: Animal Diversity Web, "Tursiops truncatus", https://animaldiversity.org/accounts/Tursiops_truncatus/. Câu đúng nếu trang ghi chiều dài nhỏ nhất của con trưởng thành từ khoảng hai mét trở lên (người lớn cao khoảng một mét rưỡi tới một mét tám). Nếu không mở được nguồn nào ghi chiều dài, phương án thay chữ vẫn gợi cỡ mà không cần so với người lớn: "A dolphin is much bigger than you." · "Cá heo to hơn em nhiều." (cần clip mới).
> Ô mốc ở đầu to (voi, con bé vừa gặp ở ô Học "Big and small"; thẻ dùng ảnh một con voi xavan cho rõ cả con) cho bé một mốc quen, và để ô sáng đầu tiên là ô nhỏ nhất: bé tìm con nhỏ nhất trước. `start` nhắc ô mốc, không nói con nào nhỏ nhất.
> **Bỏ giỏ cũ** (ba giỏ Trên cạn · Trên trời · Dưới nước, bốn thẻ trâu, mèo, dơi, cá heo). Ý "động vật có vú sống ở nhiều nơi" nay nằm ở ba thẻ dơi, mèo, cá heo trên cùng một trục và ở câu `done`. Ba ảnh giỏ (đồng cỏ khô, trời chiều, mặt biển) ra khỏi bài; ảnh trời chiều còn ở câu w2. Thẻ trâu bỏ (ảnh trâu gặm cỏ ở câu q4 cũng bỏ ở SK-114 vòng 2).
> **Trùng với câu q4: đã gỡ** (SK-114 vòng 2, pm chốt 01/12): câu q4 cũ `order_sequence` "Tap from smallest to biggest." (mèo con, trâu, voi) hỏi cùng thứ tự nhỏ tới to; nay q4 là `single_choice` "Which small animal is a mammal?" (chuột, kiến, cá vàng), không xếp thứ tự, không con nào trùng bảng.

### arrange
id: 6f6a702b-b6c0-4723-a00c-1671dcdf1428
type: arrange_board
version: 1
layout: axis
prompt.en: Put them from small to big.
prompt.vi: Em xếp từ con nhỏ tới con to nhé.
fixed: arrange_s4
messages.start.en: The elephant is the biggest. Find the smallest.
messages.start.vi: Con voi to nhất. Em tìm con nhỏ nhất nhé.
messages.done.en: Mammals can be big or small!
messages.done.vi: Động vật có vú có con to, có con nhỏ!
> `prompt` sáu từ, `start` hai câu năm và ba từ, `done` sáu từ (cùng ý câu chính ô "Big and small"); `prompt` cộng `start` mười bốn từ, dưới mức mười lăm từ một màn. Chữ mới, **cần clip** EN và VI: `prompt`, `start`, `done`, bốn `label` (khoá mới, kể cả `label` dơi, cá heo, mèo cùng chữ với thẻ giỏ cũ), ba `feedback`.

#### slot arrange_s1
answer: tray_bat

#### slot arrange_s2
answer: arrange_cat

#### slot arrange_s3
answer: tray_dolphin

#### slot arrange_s4
answer: arrange_elephant

#### card tray_bat
label.en: Bat
label.vi: Con dơi
image.brief: [ảnh] Một con dơi quả treo ngược trên cành cây, thấy rõ đôi cánh da khép quanh thân, mặt và bộ lông nâu; nền lá xanh; không có người, không có chữ. Từ khoá tìm ảnh (EN): fruit bat hanging tree branch
image.alt.en: A bat hanging from a branch
image.alt.vi: Con dơi treo trên cành
feedback.en: A bat can hang from a thin twig.
feedback.vi: Dơi treo mình được trên một cành cây mảnh.
> Hình gốc, dùng lại ở thẻ thưởng, bài ba và các chủ đề khác. Khoá `tray_bat` giữ (không đổi sang `arrange_bat`) vì bảy bài khác trỏ "Dùng lại hình `tray_bat` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`"; TEMPLATE cho giữ khoá cũ khi món đổi chỗ. Câu q5 và từ `bat` dùng một ảnh dơi khác (designer chọn, file chọn ảnh).
> [CẦN KIỂM] Dơi quả có ở Việt Nam (biên tập nhớ loài dơi quả, dơi chó). `feedback` gợi cỡ bằng điều bé hình dung được (cành mảnh đỡ được dơi), không nói "nhỏ nhất", không nói ô.

#### card arrange_cat
label.en: Cat
label.vi: Con mèo
image.brief: Dùng lại hình `w3_cat` ở bài `khung-long/khung-long-la-gi`. Cắt vuông lấy cả con mèo, con vật chiếm phần lớn khung. Từ khoá tìm ảnh (EN): tabby cat on step side view
image.alt.en: A cat on a step
image.alt.vi: Con mèo trên bậc thềm
feedback.en: A cat can sit on your lap.
feedback.vi: Mèo ngồi gọn được trong lòng em.

#### card tray_dolphin
label.en: Dolphin
label.vi: Cá heo
image.brief: [ảnh] Một con cá heo nhảy lên khỏi mặt biển xanh, thấy cả con; chụp ngoài biển, không phải cá heo biểu diễn ở bể; không có người, không có tàu, không có chữ. Ưu tiên ảnh NOAA trên Commons, không kèm logo cơ quan. Từ khoá tìm ảnh (EN): dolphin jumping out of sea NOAA
image.alt.en: A dolphin jumping out of the sea
image.alt.vi: Cá heo nhảy lên khỏi mặt biển
feedback.en: A dolphin is longer than a grown-up.
feedback.vi: Cá heo dài hơn cả người lớn.
> Hình gốc, dùng lại ở bài một (giỏ "Swims"), bài bốn (câu q6), bài tám (câu q4) và các chủ đề khác. Khoá `tray_dolphin` giữ, cùng lý do thẻ dơi. [CẦN KIỂM] Cá heo là động vật có vú (như `water_animals_are_fish` ở `_topic.md`).
> Cá heo ở bảng này vẫn đặt nền cho câu q6 bài bốn (`water_animals_are_fish`): bé đặt cá heo cùng một trục với mèo và voi, giữa các con có vú.

#### card arrange_elephant
label.en: Elephant
label.vi: Con voi
image.brief: Dùng lại hình `tray_elephant` ở bài `goi-ten-va-nhom-dong-vat/con-vat-an-gi` (SK-162: bài `noi-song-tren-trai-dat/dong-co-xavan` bỏ thẻ voi; designer trỏ `same_as` của `arrange.arrange_elephant` trong JSON sang khoá này; ảnh thật "Elephants with calf", voi mẹ và voi con trên cạn — designer vòng 2, alt sửa theo). Cắt vuông lấy cả con voi, thấy vòi và bốn chân. Từ khoá tìm ảnh (EN): African elephant savanna
image.alt.en: An elephant and her calf
image.alt.vi: Voi mẹ và voi con
> Thẻ ô mốc, không cần `feedback`. Ảnh một con voi xavan (designer đề xuất ở SK-114 mục Thảo luận), khác ảnh voi dưới nước của ô Học (ảnh đó có hai con). Từ SK-114 vòng 2 câu q4 không còn thẻ voi.
> `feedback` ba thẻ bảy hoặc tám từ EN ("grown-up" một từ): mỗi câu cho bé một điều để hình dung cỡ con vật ngoài đời, không so với con khác, không nói ô.

## Quiz

> Hình tư duy: spectrum (lộ trình ở `_topic.md`).
> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format: `single_choice` (q1, q4 ba lựa chọn; q5 hai lựa chọn), `true_false` (q2, q3, q6). *(01/12, SK-114 vòng 2: câu q4 đổi từ `order_sequence` sang `single_choice` vì trùng bảng Chơi `axis`.)*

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
explanation_correct.en: Yes! A cat has soft fur.
explanation_correct.vi: Đúng rồi! Mèo có bộ lông mềm.
explanation_wrong.en: The answer is the cat. It has fur.
explanation_wrong.vi: Đáp án là con mèo. Mèo có lông.
> dựa trên ô Hair or fur (động vật có vú có lông hoặc có tóc; thỏ có bộ lông mềm).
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
explanation_wrong.en: This is true. Baby mammals drink milk.
explanation_wrong.vi: Câu này đúng. Con non của động vật có vú bú sữa.
> dựa trên ô Milk (mèo mẹ cho mèo con bú; con non bú sữa mẹ).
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
hint.en: Remember the Milk picture.
hint.vi: Em nhớ hình Sữa nhé.
explanation_correct.en: A buffalo has a calf, not an egg.
explanation_correct.vi: Trâu đẻ ra nghé con, không đẻ trứng.
explanation_wrong.en: This is false. A buffalo has a calf, not an egg.
explanation_wrong.vi: Câu này sai. Trâu đẻ ra nghé con, không đẻ trứng.
> dựa trên ô Milk (`fact`: chỉ có rất ít động vật có vú đẻ trứng; con non bú sữa mẹ). SK-161 (S): hint cũ "Remember: a buffalo is a mammal." nhắc đáp án (K12), đổi sang tên ô bé đã nghe.
feedback_true.en: A mother buffalo has a baby calf.
feedback_true.vi: Trâu mẹ đẻ ra một chú nghé con.
> Câu nhớ lại `fact` ô "Milk" (từ SK-070 lô 1; trước là ví dụ ba, nay app không đọc). Đáp án Sai nên giải thích khi đúng không mở đầu bằng "Yes!". Gợi ý cho bé một mắt xích (trâu là động vật có vú), bé phải tự nối với "đẻ con".
> Hình gốc, dùng lại ở câu w3 bài bốn.

### q4
id: 33db1c10-bd6b-4474-893f-03f3cb4dedc0
format: single_choice
version: 1
dok: 2
prompt.en: Which small animal is a mammal?
prompt.vi: Con vật nhỏ nào là động vật có vú?
image.brief: Dùng lại hình `w1` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): rice field wind waves Vietnam
image.alt.en: Wind blowing over a rice field
image.alt.vi: Gió thổi trên cánh đồng lúa
hint.en: Small or big, a mammal has fur.
hint.vi: Dù nhỏ hay to, động vật có vú đều có lông.
explanation_correct.en: Yes! A mouse has fur.
explanation_correct.vi: Đúng rồi! Con chuột có bộ lông.
explanation_wrong.en: The answer is the mouse. It has fur.
explanation_wrong.vi: Đáp án là con chuột. Chuột có lông.
> dựa trên ô Hair or fur (động vật có vú có lông) và ô Big and small (có con nhỏ, có con to).
> SK-114 (content-editor 01/12, vòng 2, nháp AI; pm chốt 01/12 điểm 1, ngoại lệ có lý do với luật "lượt đổi Chơi không sửa Quiz"): câu cũ `order_sequence` "Tap from smallest to biggest." (mèo con, trâu, voi) làm đúng việc của bảng Chơi `axis` nhỏ tới to, nên đổi sang `single_choice` như bài bốn (SK-081). Giữ vai câu q4 (áp dụng) và DOK 2 (`syllabus-progression.md` mục 7, Explorer 3·3·0: q4 là câu DOK 2 đầu).
> DOK 2: bé áp dấu hiệu "có lông" (ô "Hair or fur") vào một con vật chưa học là động vật có vú, và bỏ qua cỡ con vật (ô "Big and small": động vật có vú có con nhỏ). Ba con đều nhỏ, nên bé không chọn được theo "con to là thú". Câu không hỏi lại thứ tự to nhỏ của bảng Chơi.
> Ba lựa chọn: chuột (đáp án, ảnh mới với bé), kiến (ảnh mới với bé, bài bảy), cá vàng (bé đã gặp ở bài một và câu w1 hôm nay). Đúng luật hình chủ đề (`_topic.md` mục Quy ước hình, luật 6): đáp án không là ảnh mới duy nhất, có một lựa chọn sai bé đã gặp. Không dùng thằn lằn, ếch (lựa chọn sai câu q1 cùng lý do "không có lông").
> Chữ "lông" ở đây là lông thú (bảng Tên gọi); không lựa chọn nào là chim, nên không lẫn với lông vũ. Câu w2 bài hai *Chuỗi thức ăn* ("A mouse is a mammal.") nay là câu nhớ lại đúng câu này.
> Gợi ý nói luật chung (nhỏ hay to đều có lông), không gọi tên con nào. Hình câu hỏi giữ (ruộng lúa trong gió; câu `single_choice` có lựa chọn bằng hình thì app ẩn hình câu hỏi).
> Đã kiểm E2 (kiến thức phổ thông): chuột là động vật có vú, có lông; kiến là côn trùng, không có lông; cá vàng có vảy.

#### option q4_mouse
correct: true
label.en: mouse
label.vi: con chuột
image.brief: Dùng lại hình `w2` ở bài `chuoi-thuc-an/chuoi-thuc-an-la-gi`. Từ khoá tìm ảnh (EN): rice field rat sitting ground
image.alt.en: A mouse on the ground
image.alt.vi: Con chuột trên mặt đất

#### option q4_ant
correct: false
feedback.en: An ant is tiny. It has no fur.
feedback.vi: Kiến nhỏ xíu. Kiến không có lông.
label.en: ant
label.vi: con kiến
image.brief: Dùng lại hình `tray_ant` ở bài `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`. Từ khoá tìm ảnh (EN): weaver ant on leaf close up
image.alt.en: An ant on a leaf
image.alt.vi: Con kiến trên lá

#### option q4_goldfish
correct: false
feedback.en: A goldfish has scales, not fur.
feedback.vi: Cá vàng có vảy, không có lông.
label.en: goldfish
label.vi: cá vàng
image.brief: Dùng lại hình `tray_goldfish` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): goldfish aquarium plants side view
image.alt.en: A goldfish in a tank
image.alt.vi: Cá vàng trong bể
> `alt` ba lựa chọn tả đồng đều (tên con vật, chỗ ở), không tả lông. Ba khoá lựa chọn mới; ảnh đều có sẵn trong gói (designer thêm crop 5:2 cho khung ba lựa chọn). Bỏ ba thẻ cũ `q4_kitten`, `q4_buffalo`, `q4_elephant` (designer: mục `q4.q4_elephant` đang là gốc `same_as` của `tray_elephant` ở `con-vat-an-gi` và `nhung-noi-song-nho-xiu`, cần trỏ lại).

### q5
id: e948aba8-74db-48a3-a0df-0f2d3df72dc0
format: single_choice
version: 2
dok: 2
prompt.en: Which one do all mammals have?
prompt.vi: Cái nào động vật có vú nào cũng có?
> SK-161 vòng 2 (S, 10/12, L9): `version` 1 → 2. Câu cũ "A bat can fly. What makes it a mammal?" hai cách đọc (cánh cũng là điều dơi có; nhưng cánh không làm dơi là động vật có vú). Câu mới hỏi thẳng điều mọi động vật có vú có; đáp án vẫn "fur" (dơi, ảnh `q5_bat`), lựa chọn giữ. Cần clip EN+VI mới cho prompt, hint, giải thích khi sai.
image.brief: Dùng lại hình `q3` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): village house yard Vietnam morning
image.alt.en: A yard in a village
image.alt.vi: Sân nhà ở làng quê
hint.en: Think how a cat feels to touch.
hint.vi: Em nghĩ xem sờ vào con mèo thấy thế nào nhé.
explanation_correct.en: Yes! A rabbit has soft fur.
explanation_correct.vi: Đúng rồi! Con thỏ có bộ lông mềm.
> dựa trên ô Hair or fur (câu chính "Mammals have hair or fur."; ảnh thỏ thấy bộ lông). Dơi bé đã gặp ở thẻ Chơi. SK-161 (S): hint cũ "Do birds have this, too?" là câu có/không (SK-047, K12); hint vòng 1 "Remember the Hair or fur picture." trùng đáp án (`hint_reveals_answer`), vòng 2 trỏ hình con thỏ.
explanation_wrong.en: The answer is fur. Mammals have hair or fur.
explanation_wrong.vi: Đáp án là bộ lông mềm. Động vật có vú có lông hoặc tóc.
> E2 (content-editor 29/11 tối, nháp AI; SK-082 danh sách E2 #1 bài 2 · q5): câu cũ "Which one is a mammal?" (dơi, chim sẻ, cò) đổi thành câu hỏi đặc điểm, để từ core `fur` là nhãn đáp án và `mammal` ở câu hỏi. Giữ ô q5, `single_choice`, DOK 2 (lộ trình từ SK-111 ghi câu 5 `single_choice`, nên khi Chơi đổi sang `axis` ở SK-114 câu này giữ nguyên). DOK 2: dơi có cả lông lẫn cánh; bé phải chọn đặc điểm của nhóm động vật có vú, bỏ qua việc biết bay (cò cũng có cánh). Hai lựa chọn: cả hai ảnh bé đã gặp (dơi ở Chơi, cò ở bài một).
> Khoá `q5_bat` giữ (từ `bat` và mục chọn ảnh dùng ảnh dơi thứ hai này). Bỏ lựa chọn chim sẻ (`q5_sparrow`, dùng lại ảnh *Hô hấp*, không chỗ nào trỏ khoá này).
> Rà chữ tester 12/11 (N1): hình câu hỏi đổi từ trời chiều (gợi con dơi bay đêm) sang sân nhà làng quê (hình vẽ của *Hô hấp*, chỉ làm hình câu hỏi).

#### option q5_rabbit
correct: true
label.en: fur
label.vi: bộ lông mềm
image.brief: Dùng lại hình `explore_fur` (thỏ trắng ngồi trên cỏ, thấy rõ bộ lông mềm); crop khung ba lựa chọn 5:2 lấy thân thỏ. Từ khoá tìm ảnh (EN): white rabbit sitting grass
image.alt.en: A white rabbit on the grass
image.alt.vi: Con thỏ trắng trên cỏ
> SK-161 vòng 3 (S, 10/12, M2): lựa chọn "fur" trước là ảnh dơi dang cánh (`q5_bat`), cạnh ảnh cò bay của "wings": bé nhìn hình thấy cả hai đều có cánh nên không phân biệt được. Nay "fur" là ảnh thỏ của ô Hair or fur, "wings" vẫn là cò bay: hai hình khác hẳn nhau. Điều được hỏi, đáp án (nhãn "fur"), nhãn không đổi; q5 đã bump 2 ở vòng 2 nên không bump thêm. → designer: thêm khoá `q5.q5_rabbit` `same_as` `explore_fur` (crop 5:2); KHÔNG xoá `q5.q5_bat` (gốc `same_as` của từ `bat` bài này, `q4_bat` bài năm, `q6_bat` bài ba, w2 bài bảy), chỉ là q5 không còn dùng. Ảnh thỏ nay thêm một chỗ dùng (ô Học, từ `mammal`, bài ba q3, bài sáu, lựa chọn này): designer kiểm trần ba chỗ.
> (Lịch sử) lựa chọn cũ `q5_bat`: ảnh dơi quả đang bay dang cánh da. SK-114 vòng 3 (content-editor 01/12, nháp AI): brief và `alt` sửa theo ảnh thật. Từ SK-043 (13/11) mục chọn ảnh `q5.q5_bat` là ảnh dơi quả Seychelles đang bay (designer đổi vì ảnh dơi treo sai hướng khung), không còn là ảnh dơi treo `tray_bat`. Đây là hình gốc của ảnh dơi bay: từ `bat` bài này, q4_bat bài năm dùng lại; q6_bat bài ba và w2 bài bảy chép cùng ảnh.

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
image.brief: Dùng lại hình `explore_milk`. Từ khoá tìm ảnh (EN): mother cat nursing kittens
image.alt.en: A cat feeding her kittens
image.alt.vi: Mèo mẹ cho mèo con bú
answer: true
hint.en: Remember the People picture.
hint.vi: Em nhớ hình Con người nhé.
explanation_correct.en: Yes! You have hair, like a cat.
explanation_correct.vi: Đúng rồi! Em có tóc, giống con mèo có lông.
explanation_wrong.en: This is true. A baby drinks milk, like a kitten.
explanation_wrong.vi: Câu này đúng. Em bé bú sữa mẹ, giống mèo con.
> dựa trên ô People (con người cũng là động vật có vú; lông tơ phủ khắp người) và ô Milk (em bé bú sữa).
feedback_false.en: People have hair and drink milk as babies.
feedback_false.vi: Người có tóc, hồi bé cũng bú sữa mẹ.
> Câu misconception (`people_not_animals`): bé nghe câu nói về chính mình và áp ý "có lông hoặc tóc". Bé nghĩ "người không phải động vật" sẽ chạm ngón cái xuống.
> SK-177 (content-editor 14/12): app luôn hiện ảnh câu `true_false`, nên hàng rào tre giữ chỗ bị bỏ; nay dùng lại `explore_milk` (mèo mẹ cho con bú; ảnh có sẵn của chủ đề, không ảnh mới). `alt` không lộ đáp án. Đánh đổi: ảnh là thú có vú, bé có thể đoán "Đúng" theo ảnh; chấp nhận vì ảnh không phải bàn tay em bé (bằng chứng ô People) và không phải lông thỏ, và hợp ý gợi ý (bú sữa) và giải thích "giống mèo con". Ảnh không còn là "không dùng ở câu hỏi nào" như ghi ở ô Milk.
> Hình câu hỏi (designer 12/11, main session chốt; đã thay ở trên): không có ảnh hợp lệ mái tóc bạn nhỏ từ phía sau (chỉ có ảnh người lớn, lộ mặt, hoặc nguồn ngoài danh sách), nên dùng lại cảnh trung tính góc vườn của bài một. Không dùng ảnh lông thỏ (`explore_fur`): bé nhìn con thỏ có thể chạm ngón cái lên vì "thỏ là động vật có vú" mà không áp vào chính mình, thành lối tắt. Không dùng ảnh bàn tay em bé (`explore_people`): đó là ô Học "People are mammals, too", bằng chứng của đáp án.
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
image.brief: Ảnh dơi quả đang bay dang cánh (mục chọn ảnh `vocab.bat`, cùng ảnh `q5.q5_bat` giữ trong JSON; SK-161 vòng 3: lựa chọn q5 nay là `q5_rabbit`). Từ khoá tìm ảnh (EN): fruit bat flying open wings
image.alt.en: A bat flying with open wings
image.alt.vi: Con dơi đang bay, dang rộng cánh
> SK-114 vòng 3 (01/12): brief trỏ `q5_bat` (ảnh dơi bay, mục chọn ảnh `vocab.bat` cùng ảnh từ SK-043), không còn trỏ `tray_bat` dơi treo. Ảnh dơi đang bay khớp câu ví dụ "a mammal that flies".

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
- **q4 (`single_choice`, từ SK-114 vòng 2, 01/12), không ảnh mới:** ba lựa chọn khung 5:2, toàn ảnh chụp có sẵn trong gói, con vật cùng cỡ trong khung: `q4_mouse` (chuột đồng, hình gốc `w2` của `chuoi-thuc-an/chuoi-thuc-an-la-gi`), `q4_ant` (kiến trên lá, `tray_ant` bài bảy), `q4_goldfish` (cá vàng, `tray_goldfish` bài một). Designer: thêm ba mục `q4.q4_mouse`, `q4.q4_ant`, `q4.q4_goldfish` (crop 5:2); bỏ `q4.q4_kitten`, `q4.q4_buffalo`, `q4.q4_elephant`; **`q4.q4_elephant` là gốc `same_as` của `tray.tray_elephant` ở `con-vat-an-gi` và `sinh-vat-song-o-dau/nhung-noi-song-nho-xiu`**: trỏ hai mục đó sang ảnh voi khác hoặc chép mục.
- *(Lịch sử)* q4 `order_sequence` (tới 01/12): mèo con, trâu gặm cỏ, voi, cắt cùng cỡ trong khung.
- **Chơi `arrange_board` `axis` (SK-114 F1, 01/12), không ảnh mới:** bốn thẻ crop vuông 1:1 (khung `arrange_card`), toàn ảnh chụp, **mỗi con vật chiếm cùng một phần khung** (như q4), để bé không xếp theo cỡ hình: `tray_bat` (dơi treo, cắt cận thân và cánh khép), `arrange_cat` (mèo `w3_cat`), `tray_dolphin` (cá heo nhảy, cắt chặt quanh thân, ít mặt biển), `arrange_elephant` (ô mốc, một con voi xavan, ảnh `tray_elephant` của `noi-song-tren-trai-dat/dong-co-xavan`, theo đề xuất designer 01/12). Designer: chuyển mục `tray.tray_bat` → `arrange.tray_bat`, `tray.tray_dolphin` → `arrange.tray_dolphin` (cùng ảnh, thêm crop vuông nếu chưa vuông); thêm `arrange.arrange_cat`, `arrange.arrange_elephant` (dùng lại ảnh có sẵn); bỏ `tray.tray_land`, `tray.tray_air`, `tray.tray_water`, `tray.tray_buffalo`, `tray.tray_cat`. Mục `bat_card` (thẻ thưởng) tách khỏi `same_as tray.tray_bat` từ SK-043, không đổi.
- *(Lịch sử)* Màn giỏ SK-071 đợt 4 (27/11 tới 01/12): ba giỏ ảnh cảnh (đồng cỏ khô vàng, trời chiều, mặt biển xanh), bốn thẻ trâu, mèo, dơi, cá heo. Bỏ 01/12 (SK-114).
- **Người trong hình:** chỉ bàn tay (ô "People"); không thấy mặt.
- **Màu:** Học: lông `vang_hoe`, sữa `cham`, to và nhỏ `gi_dong`, con người `do_son`. Bảng ráp hình không có màu nhóm (app lo).
- **Số chỗ dùng mỗi ảnh trong bài** (cập nhật SK-114 vòng 2, 01/12; chốt sau `images check`):

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ | Hiện trong lượt |
  | --- | --- | --- | --- |
  | `w3_cat` mèo | thẻ Chơi `arrange_cat`, q1_cat, từ `fur` | 3 | 1 |
  | `con-vat-nuoi-trong-nha/w1` góc vườn | q1 (bị ẩn) | 1 | 0 |
  | `explore_fur` thỏ | ô Học, từ `mammal` | 2 | 0 |
  | `explore_milk` mèo mẹ | ô Học, q6, từ `milk` | 3 | 1 (q6) |
  | `explore_big_small` voi | ô Học | 1 | 0 |
  | `noi-song-tren-trai-dat/dong-co-xavan` `tray_elephant` voi xavan | thẻ ô mốc `arrange_elephant` | 1 | 0 |
  | `con-vat-nuoi-trong-nha/q4` mèo con | q2 | 1 | 1 |
  | `con-vat-nuoi-trong-nha/tray_goldfish` cá vàng | w1, q4_goldfish | 2 | 2 (w1 "cá vàng là thú cưng"; q4 "không có lông") |
  | `chuoi-thuc-an/chuoi-thuc-an-la-gi` `w2` chuột đồng | q4_mouse | 1 | 1 |
  | `con-trung-va-con-vat-nhieu-chan/tray_ant` kiến | q4_ant | 1 | 1 |
  | `w2` trời chiều | w2 (bị ẩn) | 1 | 0 |
  | `tray_bat` dơi treo | thẻ Chơi, thẻ thưởng | 2 | 0 |
  | `q5_bat` dơi quả đang bay, dang cánh (ảnh dơi thứ hai, designer chọn SK-043) | q5_bat, từ `bat` (cùng ảnh ở bài 3 q6_bat, bài 5 q4_bat, bài 7 w2) | 2 | 1 |
  | `w1_buffalo` trâu bên suối | w2_buffalo | 1 | 1 |
  | `tray_dolphin` cá heo | thẻ Chơi | 1 | 0 |
  | các ảnh còn lại (voọc, vẹt, ếch, thằn lằn, nghé, cò, bàn tay, ruộng lúa, sân nhà) | một chỗ mỗi ảnh | 1 | ≤ 1 |

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm), `word_list` (mammal, milk, fur).
  - Chơi (SK-114 F1, 01/12): `arrange_board` (`arrange`), `layout: axis`, bốn ô, `fixed: arrange_s4` (voi), ba thẻ bé đặt (`tray_bat`, `arrange_cat`, `tray_dolphin`), không `axis.*` (Explorer không chữ hai đầu trục); Explorer `one_slot_at_a_time`; `thinking_tool: spectrum` ở frontmatter. Block mới, `id` để trống: chạy `ids`. Hai thẻ giữ khoá `tray_` vì bài khác trỏ tới (dòng `>` dưới thẻ).
  - Khởi động: `true_false` (w1, Đúng), `single_choice` (w2, ba lựa chọn). Cả hai `recall_from.lesson: goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`.
  - Quiz: `single_choice` (q1, q4 ba lựa chọn; q5 hai lựa chọn), `true_false` (q2 Đúng, q3 Sai, q6 Đúng). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`people_not_animals`). Câu q4 đổi từ `order_sequence` sang `single_choice` ở SK-114 vòng 2 (01/12): giữ `id`, đổi `format`, bỏ `answer` và ba `item`, thêm ba `option` (`q4_mouse` đúng, `q4_ant`, `q4_goldfish`); clip cũ của câu q4 hết chỗ dùng.
- **Vị trí đáp án đúng:** hết hiệu lực 15/11 (SK-047, app xáo lựa chọn). Bài không còn câu `order_sequence`.
- **Màn Chơi, ví dụ để kiểm (từng ô một):** ô bốn (voi) hiện sẵn có ghim; đọc `start`; ô một sáng; chạm Cá heo → nảy về, đọc "A dolphin is longer than a grown-up."; chạm Con mèo → nảy về (lần hai) → thẻ Con dơi sáng; chạm Con dơi → vào ô một, ô hai sáng; chạm Con mèo, rồi Cá heo → đọc `done`, mũi tên sang Quiz. Không nút Xong. Reduce Motion: không nảy.
- *(Lịch sử)* Chơi 27/11 tới 01/12: `sort_into_groups` ba giỏ (`tray_land`, `tray_air`, `tray_water`), bốn thẻ.
- **Từ EN có thể ngoài Starters/Movers:** mammal, fur, bat, dolphin, kitten, sparrow, egret.
