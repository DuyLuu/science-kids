---
id: 8a682955-d1ef-4b79-9a3e-b23ccbe81568
topic: goi-ten-va-nhom-dong-vat
slug: chim-va-bo-sat
order: 3
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: Naming birds and reptiles
vi: Chim và bò sát
> Giữ đúng tên ở `content/syllabus.json` (`naming-and-grouping-animals`, bài số ba).

## Mục tiêu
en: I can name birds and reptiles.
vi: Em gọi tên được các loài chim và bò sát.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Soi lại lô E1 Explorer, ticket SK-161, ngày 10/12/2026 (content-editor S; bậc ghi ở dòng K1–K16 dưới Ý chính). Ticket gốc SK-041, ngày 12/11/2026.
> Sửa `all_birds_fly` ở ô Học "Some birds cannot fly", phần Chơi (chim cánh cụt vào giỏ "Bird", SK-071 đợt 4) và câu q6 (gắn key). Ý "lưỡng cư và bò sát là một" của sườn: con ếch là lựa chọn sai ở câu q5 (trước còn là món bẫy ở khay; giỏ bỏ bẫy).

## Ý chính
1.en: Birds have feathers, wings and a beak.
1.vi: Chim có lông vũ, có cánh và có mỏ.
2.en: Reptiles have dry skin with scales.
2.vi: Bò sát có da khô phủ vảy.
3.en: Birds lay eggs. Most reptiles do, too.
3.vi: Chim đẻ trứng. Phần lớn bò sát cũng đẻ trứng.
> [CẦN KIỂM] Ý ba viết "phần lớn bò sát" theo ghi chú của sườn: một số loài rắn, thằn lằn đẻ con. Câu hỏi của bài chỉ hỏi cá sấu đẻ trứng (đúng với mọi loài cá sấu).
> Từ cụ thể tới trừu tượng: bộ phận nhìn thấy của chim, da của bò sát, rồi điều chung không thấy ngay (đẻ trứng).
> K1, K3: `explore_birds` (vịt đứng trên cỏ) cho thấy lông vũ, cánh và mỏ; câu chính "Birds have feathers, wings and a beak." nói đúng ba dấu hiệu đó.
> K1–K16 (SK-161, 10/12): bậc **sửa tại chỗ** (trước trượt K5 chưa có câu trục; K10 chưa có `> dựa trên ô`; K12 hint w1 nói tên nhóm của đáp án ("mammal"), q2 "Is a crocodile a reptile?" là câu có/không (SK-047), q3, q5 chép gần nguyên câu chính ô Reptiles; K13 explanation_wrong q1, q2, q5 chép kết luận hay câu hỏi, explanation_correct w1, q5, q6 kèm câu thừa; K15 câu chính ô chim cánh cụt hai câu) → sau 0/16 (tự soát, chưa chạy máy). K14 dự kiến **1** (reptile). bird, egg chữ thường; feathers (ô Birds có ảnh vịt, từ vựng có ảnh chim sẻ), scales (từ vựng có ảnh rắn), shell (chỉ ở ví dụ ô Reptiles không đọc, thẻ Chơi rùa có ảnh), penguin, gecko, beak là tên thấy được. K5 câu trục, ô cuối ("Birds lay eggs. Most reptiles do, too.") trả lời, ô 1, 3 cùng khuôn "X have …". K6: câu chính + `fact` 14, 14, 14, 11 từ (ô Birds 15). K9: ý một ba bộ phận, 0 thuật ngữ khái niệm (bird chữ thường); ý hai "Reptiles" đứng sau không phần tả? (ý hai nói "Reptiles have dry skin with scales", tên nhóm ở đầu câu, dấu hiệu cùng câu; 1 thuật ngữ, đạt ≤ 1). K10: gecko (q3), turtle (q5) bé đã gặp ở thẻ Chơi. K16: 0 số. Không đổi đáp án, lựa chọn, điều được hỏi: không bump `version`. Giữ khoá `tray_*`, `explore_eggs`, `q5`, `w1_chick`, `q3_turtle` bị chủ đề khác mượn.

## Khởi động

> Hai câu: w1 ôn bài hai (bài trước), w2 ôn bài một (hai ngày trước).

### w1
id: 5f7d659b-7974-490c-8055-c5d4aebefed7
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/dong-vat-co-vu
prompt.en: Which baby drinks milk?
prompt.vi: Con non nào bú sữa mẹ?
image.brief: Dùng lại hình `w1` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): rice field wind waves Vietnam
image.alt.en: Wind blowing over a rice field
image.alt.vi: Gió thổi trên cánh đồng lúa
hint.en: Remember the Milk picture.
hint.vi: Em nhớ hình Sữa nhé.
explanation_correct.en: Yes! Kittens drink their mother's milk.
explanation_correct.vi: Đúng rồi! Mèo con bú sữa của mèo mẹ.
explanation_wrong.en: The answer is the kitten. A kitten drinks its mother's milk.
explanation_wrong.vi: Đáp án là mèo con. Mèo con bú sữa của mèo mẹ.
> ôn bài dong-vat-co-vu, ô Milk (con non của động vật có vú bú sữa mẹ). SK-161 (S): hint cũ "Which one is a mammal?" nói tên nhóm của đáp án (K12).
> Hai lựa chọn (Explorer cho phép hai đến ba). Gà con bé gặp lại ở câu q4: gà con nở từ trứng, không bú sữa. Gợi ý không dùng "tìm con có lông": lông tơ gà con trông cũng mềm.

#### option w1_kitten
correct: true
label.en: kitten
label.vi: mèo con
image.brief: Dùng lại hình `q4` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): kitten sitting floor looking up
image.alt.en: A kitten looking up
image.alt.vi: Mèo con ngẩng đầu nhìn lên

#### option w1_chick
correct: false
feedback.en: A chick eats seeds, not milk.
feedback.vi: Gà con ăn thóc, không bú sữa.
label.en: chick
label.vi: gà con
image.brief: [ảnh] Một con gà con lông tơ vàng đứng trên nền đất hoặc nền cỏ, nhìn ngang, thấy cả con; không có gà mẹ, không có vỏ trứng trong hình, không có người, không có chữ. Cùng cỡ trong khung như ảnh mèo con. Từ khoá tìm ảnh (EN): yellow chick standing ground side view
image.alt.en: A yellow chick
image.alt.vi: Gà con lông vàng
> Hình gốc, dùng lại ở câu q4 bài này và câu q3 bài bốn.

### w2
id: f4e1b3b7-472c-4bcf-87a4-5921e6d6bca3
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha
prompt.en: A douc in the forest is a pet.
prompt.vi: Con voọc trong rừng là thú cưng.
image.brief: Dùng lại hình `explore_wild` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): red-shanked douc langur tree
image.alt.en: A douc in a tree
image.alt.vi: Con voọc trên cây
answer: false
hint.en: Look where the douc lives.
hint.vi: Em nhìn xem con voọc sống ở đâu nhé.
explanation_correct.en: A douc is wild. It lives free.
explanation_correct.vi: Voọc là động vật hoang dã. Voọc sống tự do.
explanation_wrong.en: This is false. A douc lives free in the forest.
explanation_wrong.vi: Câu này sai. Voọc sống tự do trong rừng.
> ôn bài con-vat-nuoi-trong-nha, ô Wild animals (sống tự do, xa nhà của người; con voọc trên cây).
feedback_true.en: A douc lives free, far from homes.
feedback_true.vi: Voọc sống tự do, xa nhà của người.
> Đáp án Sai, nên giải thích khi đúng không mở đầu bằng "Yes!". Hình là chính con vật được nói tới (luật Explorer số 5).

## Học

> Câu hỏi trục: What do birds and reptiles have? · Chim và bò sát có những gì?

> Bốn ô, từ cụ thể tới trừu tượng: chim (lông vũ, cánh, mỏ), chim không biết bay (`all_birds_fly`), bò sát (da khô, vảy), trứng.
> SK-070 lô 1 (25/11, nháp AI): mỗi ô có thêm `fact` ("Bé có biết?"); ô có `fact` thì app không đọc `examples` nữa. Ý quiz cần đã chuyển: "cánh giúp chim cánh cụt bơi" (câu w2 bài 2 *Những nơi sống trên Trái Đất*, câu w2 bài một *Thời tiết và các mùa*) vào `fact` ô "Some birds cannot fly"; "cá sấu là bò sát" (câu q2; câu w2 bài sáu đến 27/11, nay w2 bài sáu hỏi thằn lằn) vào `fact` ô "Reptiles"; "gà con chui ra từ trứng" (câu q4) vào `fact` ô "Eggs". Câu q5 (rùa là bò sát) vẫn là DOK 2: bé nhìn da có vảy. Bảng hệ quả ở SK-070 mục "Content-editor lô 1".

### explore
id: f8d87a9a-f3df-48d4-aa44-e073e47296a7
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_birds
label.en: Birds
label.vi: Chim
color: vang_hoe
sentence.en: Birds have feathers, wings and a beak.
sentence.vi: Chim có lông vũ, có cánh và có mỏ.
fact.en: Ducks spread oil on feathers to stay dry.
fact.vi: Vịt chải dầu lên lông để giữ mình khô ráo.
> [CẦN KIỂM] Vịt rỉa lông, phết dầu từ tuyến dầu lên lông; nước trôi khỏi lưng. Nguồn (đã mở 25/11): Missouri Department of Conservation, "Water off a duck's back", https://mdc.mo.gov/blogs/discover-nature-notes/water-ducks-back ("Ducks dip their bills into it and spread it over their feathers from head to tail." · "…keeping them dry, warm, and afloat."). Lưu ý chuyên môn (agent web): có nghiên cứu cho rằng cấu tạo sợi lông mới là lý do chính lông không thấm nước, dầu giúp giữ lông tốt; câu cho bé năm đến bảy tuổi vẫn chấp nhận được, người duyệt xem. SK-111 giữ cờ: nguồn đỡ một phần (vai trò tuyến dầu còn tranh cãi; SK-082 đã liệt kê).
> Ảnh con vịt đứng trên cỏ: câu nói về chính con trong ảnh. Chữ in mười lăm từ.
image.brief: Dùng lại hình `w1_duck` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): duck standing pond bank
image.alt.en: A duck standing on the grass
image.alt.vi: Con vịt đứng trên bãi cỏ
examples.1.en: a hen in the yard
examples.1.vi: con gà trong sân
examples.2.en: a duck on the pond
examples.2.vi: con vịt dưới ao
examples.3.en: a sparrow on a branch
examples.3.vi: chim sẻ trên cành
examples.4.en: an egret in the rice field
examples.4.vi: con cò ngoài ruộng

#### group explore_no_fly
label.en: Some birds cannot fly
label.vi: Có chim không biết bay
color: cham
sentence.en: A penguin is a bird that swims.
sentence.vi: Chim cánh cụt là loài chim biết bơi rất giỏi.
fact.en: Its wings work like paddles in water.
fact.vi: Cánh chim cánh cụt như mái chèo dưới nước.
> Đã kiểm SK-111 (NOAA Ocean Service, Australian Antarctic Division) Chim cánh cụt dùng đôi cánh cứng, dẹt như mái chèo để bơi. Nguồn (đã mở 25/11): SeaWorld Parks, "Penguin: Physical characteristics", https://seaworld.org/animals/all-about/penguin/physical-characteristics/ ("Wings are modified into paddle-like flippers."); NOAA Ocean Service, "Can penguins fly?", https://oceanservice.noaa.gov/facts/penguinsfly.html ("…the wing structures of penguins are evolved for swimming…"); phụ: Australian Antarctic Division, "Penguins", https://www.antarctica.gov.au/about-antarctica/animals/penguins/ ("propel themselves with their flippers").
> `fact` mang ý của ví dụ hai ("its wings help it swim"), thêm cách so với vật quen (mái chèo): câu w2 bài 2 *Những nơi sống trên Trái Đất* ("A penguin uses its wings to swim.") và câu w2 bài một *Thời tiết và các mùa* (giải thích "uses its wings to swim") cần (ngoại lệ luật 4). Ảnh chim cánh cụt bơi, cánh dang như mái chèo: khớp. VI nói rõ "chim cánh cụt" thay chữ "Its". VI rút 25/11 theo tester lô 1 (góp ý): bản trước "Đôi cánh của chim cánh cụt như mái chèo khi ở dưới nước." làm trang VI dài 11,2 s, dài nhất lô.
image.brief: [ảnh] Một con chim cánh cụt đang bơi dưới nước trong xanh, nhìn ngang, thấy cả con và đôi cánh dang ra như mái chèo; không có người, không có kính bể có chữ, không có chữ. Từ khoá tìm ảnh (EN): penguin swimming underwater
image.alt.en: A penguin swimming
image.alt.vi: Chim cánh cụt đang bơi
examples.1.en: it has feathers
examples.1.vi: có lông vũ
examples.2.en: its wings help it swim
examples.2.vi: cánh giúp nó bơi
examples.3.en: it lays eggs
examples.3.vi: đẻ trứng
examples.4.en: an ostrich runs very fast
examples.4.vi: đà điểu chạy rất nhanh
> [CẦN KIỂM] Chim cánh cụt có lông vũ ngắn, dày; dùng cánh để bơi; đẻ trứng. Đà điểu không bay được, chạy nhanh. Xem misconception `all_birds_fly` ở `_topic.md`.
> Ảnh chim cánh cụt bơi chỉ dùng ở ô này. Câu q6 dùng ảnh chim cánh cụt đứng (món Chơi), để đáp án không là ảnh ô Học hôm nay.

#### group explore_reptiles
label.en: Reptiles
label.vi: Bò sát
color: nau_dat
sentence.en: Reptiles have dry skin with scales.
sentence.vi: Bò sát có da khô phủ vảy.
fact.en: Crocodiles are reptiles with big, tough scales.
fact.vi: Cá sấu là bò sát, có lớp vảy to và cứng.
> Đã kiểm E2 (kiến thức phổ thông): Cá sấu là bò sát; da có vảy to, dày, cứng. Nguồn (đã mở 25/11): Animal Diversity Web, "Crocodylia", https://animaldiversity.org/accounts/Crocodylia/ ("heavy scales which function as armor"); Animal Diversity Web, "Crocodylus siamensis", https://animaldiversity.org/accounts/Crocodylus_siamensis/ (cá sấu Xiêm thuộc lớp Reptilia).
> `fact` mang ý của ví dụ bốn ("a crocodile by the river"): câu q2 ("A crocodile lays eggs.", gợi ý "Is a crocodile a reptile?") và câu w2 bài sáu ("Which one is a reptile?", cá sấu) cần (ngoại lệ luật 4). Câu nói cụ thể một con, không chép chữ ý chính hai. Luật 7: ảnh con thằn lằn, không thấy cá sấu. Không trùng `fact` thẻ thạch sùng.
image.brief: Dùng lại hình `w3_lizard` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): common sun skink Eutropis multifasciata on rock
image.alt.en: A lizard on a rock
image.alt.vi: Con thằn lằn trên hòn đá
examples.1.en: a gecko on the wall
examples.1.vi: thạch sùng trên tường
examples.2.en: a snake in the grass
examples.2.vi: con rắn trong bụi cỏ
examples.3.en: a turtle with a hard shell
examples.3.vi: con rùa có mai cứng
examples.4.en: a crocodile by the river
examples.4.vi: cá sấu bên bờ sông
> Thạch sùng là bò sát bé Việt Nam thấy hằng tối trên tường nhà (thẻ thưởng).

#### group explore_eggs
label.en: Eggs
label.vi: Trứng
color: do_son
sentence.en: Birds lay eggs. Most reptiles do, too.
sentence.vi: Chim đẻ trứng. Phần lớn bò sát cũng đẻ trứng.
fact.en: Chicks peck their way out of eggs.
fact.vi: Gà con tự mổ vỏ trứng để chui ra.
> Đã kiểm SK-111 (Extension Foundation Poultry) Gà con dùng mỏ (có "răng trứng" nhỏ ở đầu mỏ) mổ vỡ vỏ để ra ngoài. Nguồn (đã mở 25/11): Extension Foundation (Poultry), "Avian embryology", https://poultry.extension.org/articles/poultry-anatomy/avian-embryology ("breaks through the shell (called pipping) using its 'egg tooth'" · "cuts around the surface of the shell").
> `fact` mang ý của ví dụ ba ("a chick comes out of an egg"), cụ thể hơn: câu q4 (trứng, gà con, gà mái) cần (ngoại lệ luật 4). Câu không nói thứ tự lớn lên, để câu q4 vẫn là DOK 2. Luật 7: ảnh trứng trong ổ rơm, không thấy gà con.
image.brief: [ảnh] Một ổ rơm có ba bốn quả trứng gà màu nâu nhạt, chụp chéo từ trên xuống; không có gà, không có tay người, không có chữ hay số viết trên trứng. Từ khoá tìm ảnh (EN): hen eggs straw nest
image.alt.en: Eggs in a nest of straw
image.alt.vi: Trứng trong ổ rơm
examples.1.en: a hen lays eggs in straw
examples.1.vi: gà đẻ trứng trong ổ rơm
examples.2.en: a turtle lays eggs in sand
examples.2.vi: rùa đẻ trứng trong cát
examples.3.en: a chick comes out of an egg
examples.3.vi: gà con chui ra từ quả trứng
> [CẦN KIỂM] như ý chính ba. Rùa biển, nhiều loài rùa đẻ trứng trong cát hoặc đất (biên tập nhớ).
> Hình gốc, dùng lại ở thẻ q4_egg và từ `egg`.

### new_words
id: 5e5d5c94-662b-43c9-8908-471ae11503d3
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: bird, reptile, feathers

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 1, 27/11, nháp AI): bé xếp năm con vào hai giỏ: chim (chim sẻ, cò, chim cánh cụt), bò sát (thạch sùng, rùa). Thẻ sai không vào giỏ; xếp hết năm thẻ là xong.
> **Lấy lại `all_birds_fly`** (SK-072 làm mất): chim cánh cụt không biết bay mà vẫn phải vào giỏ "Bird", cùng chim sẻ, cò đang bay. Bé còn nghĩ "chim là con biết bay" sẽ ngập ngừng ở thẻ này; `feedback` chỉ vào lông vũ và mỏ.
> **Hai giỏ, không ba** (lệch luật "mỗi nhóm `required` thành một giỏ", có lý do): khay cũ có ba nhóm "Bird that flies", "Bird that swims", "Reptile".
> - Giỏ "Bird that swims" chỉ có một thẻ là chim cánh cụt, nên bé xếp được mà không cần biết chim cánh cụt là chim (giỏ duy nhất "biết bơi"). Ý `all_birds_fly` lại mất.
> - Không có ảnh giỏ hợp lệ cho "Bird that swims" (ảnh ô Học là chim cánh cụt, trùng loài với thẻ) và cho "Bird that flies" (chim sẻ, cò đều là thẻ).
> - Giỏ "Bird" ôm cả chim bay lẫn chim không bay, đúng ý chính một ("Birds have feathers, wings and a beak").
> **Bỏ hai món bẫy** (dơi, ếch; nhóm "Not a bird or reptile"), theo Duy chốt 25/11. Ý của bẫy cũ đã có ở Quiz: dơi không phải chim (câu q6, lựa chọn sai), ếch không phải bò sát (câu q5, lựa chọn sai; câu q1). Không cần đề xuất câu mới.
> Ảnh giỏ: "Bird" là con vịt của ô Học "Birds" (khác loài với chim sẻ, cò, chim cánh cụt). "Reptile" là cá sấu, con vật mà `fact` ô "Reptiles" nói tới ("Crocodiles are reptiles with big, tough scales"), ảnh có ở câu q2. Ảnh ô "Reptiles" là thằn lằn, trông gần giống thẻ thạch sùng, nên không dùng.
> **Thứ tự giỏ** (ghi 29/11 chiều, tester SK-071 "Lô nội dung 2" mục d; thứ tự không đổi): "Bird" mở trước: lông vũ, cánh, mỏ dễ thấy nhất, và giỏ có ba thẻ. Lúc giỏ này mở, bé phải nhận chim cánh cụt là chim (chỗ sửa `all_birds_fly`) và để thạch sùng, rùa lại. "Reptile" là giỏ cuối.

### tray
id: 5517b6e5-f3e3-46c7-b910-64cc8c3fd412
type: sort_into_groups
version: 1
prompt.en: Put each animal in its basket.
prompt.vi: Em xếp mỗi con vật vào đúng giỏ nhé.
messages.start.en: Is it a bird or a reptile?
messages.start.vi: Con này là chim hay bò sát nhỉ?
messages.done.en: Great! Birds have feathers. Reptiles have scales.
messages.done.vi: Tuyệt! Chim có lông vũ. Bò sát có vảy.
> `done` dùng lại câu `balanced` trước 25/11. Tester SK-072 bỏ câu này vì khay đạt cả khi chỉ có chim; ở giỏ, bé xếp xong là đã có cả chim lẫn bò sát, nên câu đúng với bộ bé vừa xếp. `prompt` sáu từ, `start` sáu từ, `done` hai câu bốn từ.
> Rà chữ tester 12/11 (N6) đã bỏ món vịt ở kệ (vịt vừa bay vừa bơi). Ở giỏ, vịt là ảnh giỏ "Bird", không phải thẻ.

#### group tray_bird
label.en: Bird
label.vi: Chim
color: vang_hoe
image.brief: Dùng lại hình `w1_duck` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): duck standing pond bank
image.alt.en: A duck standing on the grass
image.alt.vi: Con vịt đứng trên bãi cỏ
> 28/11 (tester đợt 4 SK-071): bản cũ "Dùng lại hình `explore_birds`", mà `explore_birds` tự nó dùng lại `w1_duck` bài một (trỏ hai chặng, SK-070 Quyết định 52). Nay trỏ thẳng hình gốc; ảnh không đổi.

#### group tray_reptile
label.en: Reptile
label.vi: Bò sát
color: nau_dat
image.brief: Dùng lại hình `q1_reptiles` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): Siamese crocodile basking riverbank side view
image.alt.en: A crocodile on a riverbank
image.alt.vi: Con cá sấu trên bờ sông

#### item tray_sparrow
label.en: Sparrow
label.vi: Chim sẻ
group: tray_bird
image.brief: Dùng lại hình `tray_sparrow` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): Eurasian tree sparrow perched branch
image.alt.en: A sparrow on a branch
image.alt.vi: Chim sẻ đậu trên cành
feedback.en: Look for feathers and a beak.
feedback.vi: Em tìm lông vũ và cái mỏ nhé.

#### item tray_gecko
label.en: Gecko
label.vi: Thạch sùng
group: tray_reptile
image.brief: [ảnh] Một con thạch sùng bám trên bức tường quét vôi màu nhạt, nhìn từ trên xuống, thấy cả con và các ngón chân xoè; không có người, không có chữ, không có ổ điện hay đồ vật có chữ. Từ khoá tìm ảnh (EN): house gecko on wall Hemidactylus
image.alt.en: A gecko on a wall
image.alt.vi: Con thạch sùng trên tường
feedback.en: Look at its skin. Any feathers?
feedback.vi: Em nhìn da của nó. Có lông vũ không?
> Hình gốc, dùng lại ở câu q3 (đáp án) và thẻ thưởng.

#### item tray_egret
label.en: Egret
label.vi: Con cò
group: tray_bird
image.brief: Dùng lại hình `tray_egret` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): white egret flying over grass
image.alt.en: An egret flying over the grass
image.alt.vi: Con cò bay trên bãi cỏ
feedback.en: Look at its wings and long beak.
feedback.vi: Em nhìn đôi cánh và cái mỏ dài của nó nhé.

#### item tray_penguin
label.en: Penguin
label.vi: Chim cánh cụt
group: tray_bird
image.brief: [ảnh] Một con chim cánh cụt đứng trên tảng đá bên bờ biển, nhìn ngang, thấy cả con và hai chân; không có người, không có hàng rào sở thú, không có chữ. Từ khoá tìm ảnh (EN): penguin standing rocks side view
image.alt.en: A penguin on a rock
image.alt.vi: Chim cánh cụt đứng trên tảng đá
feedback.en: Look! Does it have feathers and a beak?
feedback.vi: Em nhìn xem, nó có lông vũ và có mỏ không?
> Hình gốc, dùng lại ở câu q6 bài này, câu q4 bài năm và các chủ đề khác.
> `feedback` tám từ EN: chỉ vào lông vũ và mỏ (dấu hiệu của chim), không nói chuyện bay hay bơi, không gọi tên giỏ.

#### item tray_turtle
label.en: Turtle
label.vi: Con rùa
group: tray_reptile
image.brief: Dùng lại hình `q3_turtle` ở bài `khung-long/vi-sao-khung-long-bien-mat`. Từ khoá tìm ảnh (EN): freshwater turtle walking side view scaly legs
image.alt.en: A turtle walking
image.alt.vi: Con rùa đang bò
feedback.en: Look at its legs. Any feathers?
feedback.vi: Em nhìn chân của nó. Có lông vũ không?

## Quiz

> Hình tư duy: cluster (lộ trình ở `_topic.md`).
> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q3, q5, q6; ba lựa chọn), `true_false` (q2), `order_sequence` (q4).

### q1
id: ed297633-215b-4272-80e2-661da7670d42
format: single_choice
version: 1
dok: 1
prompt.en: Which one has feathers?
prompt.vi: Con nào có lông vũ?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for wings and a beak.
hint.vi: Em tìm con có cánh và có mỏ nhé.
explanation_correct.en: Yes! A sparrow has feathers and a beak.
explanation_correct.vi: Đúng rồi! Chim sẻ có lông vũ và có mỏ.
explanation_wrong.en: The answer is the sparrow. It has feathers and a beak.
explanation_wrong.vi: Đáp án là chim sẻ. Chim sẻ có lông vũ và có mỏ.
> dựa trên ô Birds (chim có lông vũ, có cánh và có mỏ; ảnh vịt).

#### option q1_cat
correct: false
feedback.en: A cat has soft fur, not feathers.
feedback.vi: Mèo có lông mềm, không có lông vũ.
label.en: cat
label.vi: con mèo
image.brief: Dùng lại hình `w3_cat` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): tabby cat on step side view
image.alt.en: A cat on a step
image.alt.vi: Con mèo trên bậc thềm

#### option q1_sparrow
correct: true
label.en: sparrow
label.vi: chim sẻ
image.brief: Dùng lại hình `tray_sparrow` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): Eurasian tree sparrow perched branch
image.alt.en: A sparrow on a branch
image.alt.vi: Chim sẻ đậu trên cành

#### option q1_frog
correct: false
feedback.en: A frog has smooth skin, no feathers.
feedback.vi: Ếch có da trơn, không có lông vũ.
label.en: frog
label.vi: con ếch
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước

### q2
id: cdfd252a-7797-4cb3-a5e4-357806f2b98b
format: true_false
version: 1
dok: 1
prompt.en: A crocodile lays eggs.
prompt.vi: Cá sấu đẻ trứng.
image.brief: Dùng lại hình `q1_reptiles` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): Siamese crocodile basking riverbank side view
image.alt.en: A crocodile on a riverbank
image.alt.vi: Con cá sấu trên bờ sông
answer: true
hint.en: Remember the Eggs picture.
hint.vi: Em nhớ hình Trứng nhé.
explanation_correct.en: Yes! Crocodiles lay eggs, like birds.
explanation_correct.vi: Đúng rồi! Cá sấu đẻ trứng, giống loài chim.
explanation_wrong.en: This is true. Most reptiles lay eggs, too.
explanation_wrong.vi: Câu này đúng. Phần lớn bò sát cũng đẻ trứng.
> dựa trên ô Eggs (chim đẻ trứng, phần lớn bò sát cũng đẻ trứng) và ô Reptiles (`fact`: cá sấu là bò sát). SK-161 (S): hint cũ "Is a crocodile a reptile?" là câu có/không quyết định đáp án (SK-047, K12).
feedback_false.en: A mother crocodile lays eggs on land.
feedback_false.vi: Cá sấu mẹ đẻ trứng trên bờ.
> Đã kiểm E2 (kiến thức phổ thông): Mọi loài cá sấu đều đẻ trứng (biên tập nhớ). Câu hỏi chọn cá sấu để khỏi vướng "phần lớn bò sát".
> Hình là cá sấu không có trứng (không đưa bằng chứng).

### q3
id: d31a4264-47e4-4a4d-8c44-8ec983ba61bc
format: single_choice
version: 1
dok: 1
prompt.en: Which one is a reptile?
prompt.vi: Con nào là bò sát?
image.brief: Dùng lại hình `w2` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): dusk sky bamboo silhouette
image.alt.en: The evening sky over the trees
image.alt.vi: Trời chiều trên rặng cây
hint.en: Look for scales on the skin.
hint.vi: Em tìm con có vảy trên da nhé.
explanation_correct.en: Yes! A gecko has dry, scaly skin.
explanation_correct.vi: Đúng rồi! Thạch sùng có da khô phủ vảy nhỏ.
explanation_wrong.en: The answer is the gecko. It has scales.
explanation_wrong.vi: Đáp án là thạch sùng. Thạch sùng có vảy.
> dựa trên ô Reptiles (bò sát có da khô phủ vảy; ảnh thằn lằn). Tên "thạch sùng" bé đã gặp ở thẻ Chơi bài này. SK-161 (S): hint đổi để không chép nguyên câu chính (K12).
> Rà chữ tester 12/11 (N4): đáp án đổi từ con rắn (ảnh mới duy nhất của câu, hút mắt) sang thạch sùng, món Chơi bé vừa chạm. Cả ba ảnh bé đã gặp: thạch sùng (phần Chơi), gà mái (bài một), thỏ (bài hai). Ba con khác hẳn nhau bằng mắt. Ảnh rắn chuyển sang làm hình gốc ở câu q5.
> [CẦN KIỂM] Da thạch sùng phủ vảy rất nhỏ, nhìn gần mới thấy; người chọn ảnh chọn ảnh đủ nét để thấy da sần.

#### option q3_gecko
correct: true
label.en: gecko
label.vi: thạch sùng
image.brief: Dùng lại hình `tray_gecko`. Từ khoá tìm ảnh (EN): house gecko on wall Hemidactylus
image.alt.en: A gecko on a wall
image.alt.vi: Con thạch sùng trên tường

#### option q3_hen
correct: false
feedback.en: A hen has feathers, not scales.
feedback.vi: Gà mái có lông vũ, không có vảy.
label.en: hen
label.vi: con gà mái
image.brief: Dùng lại hình `w3_hen` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): brown hen standing farmyard side view
image.alt.en: A hen in a yard
image.alt.vi: Con gà mái trong sân

#### option q3_rabbit
correct: false
feedback.en: A rabbit has soft fur, not scales.
feedback.vi: Thỏ có lông mềm, không có vảy.
label.en: rabbit
label.vi: con thỏ
image.brief: Dùng lại hình `explore_fur` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): white rabbit sitting grass
image.alt.en: A white rabbit on the grass
image.alt.vi: Con thỏ trắng trên cỏ

### q4
id: 44956783-8c7b-4dff-a0f2-904fce348388
format: order_sequence
version: 1
dok: 2
prompt.en: How does a hen grow? Tap in order.
prompt.vi: Con gà lớn lên thế nào? Em chạm theo thứ tự nhé.
image.brief: Dùng lại hình `q3` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): village house yard Vietnam morning
image.alt.en: A yard in a village
image.alt.vi: Sân nhà ở làng quê
answer: q4_egg, q4_chick, q4_hen
hint.en: Remember the nest with eggs.
hint.vi: Em nhớ lại ổ trứng ở phần Học nhé.
explanation_correct.en: Yes! Egg, then chick, then hen.
explanation_correct.vi: Đúng rồi! Quả trứng, rồi gà con, rồi gà mái.
explanation_wrong.en: The order is egg, chick, hen. A chick comes out of an egg.
explanation_wrong.vi: Thứ tự là quả trứng, gà con, gà mái. Gà con chui ra từ quả trứng.
> dựa trên ô Eggs (`fact`: gà con mổ vỏ trứng để chui ra; chim đẻ trứng).
> DOK 2: sắp xếp theo ý "chim đẻ trứng" (ý chính ba; `fact` ô "Eggs" "Chicks peck their way out of eggs." từ SK-070 lô 1, trước là ví dụ ba). Không dạy vòng đời đầy đủ (để dành *Lớn lên*, Explorer số 8 trong danh mục). Thẻ trong file không theo thứ tự đúng.
> Hình câu hỏi là sân nhà trống, không dùng ảnh gà mẹ và gà con của bài một (có sẵn hai trong ba thẻ).

#### item q4_chick
label.en: chick
label.vi: gà con
image.brief: Dùng lại hình `w1_chick`. Từ khoá tìm ảnh (EN): yellow chick standing ground side view
image.alt.en: A yellow chick
image.alt.vi: Gà con lông vàng

#### item q4_hen
label.en: hen
label.vi: gà mái
image.brief: Dùng lại hình `w3_hen` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): brown hen standing farmyard side view
image.alt.en: A hen in a yard
image.alt.vi: Con gà mái trong sân

#### item q4_egg
label.en: egg
label.vi: quả trứng
image.brief: Dùng lại hình `explore_eggs`, cắt sát ba quả trứng. Từ khoá tìm ảnh (EN): hen eggs straw nest
image.alt.en: Eggs in a nest of straw
image.alt.vi: Trứng trong ổ rơm
> Nhãn số ít "egg" · "quả trứng" như hai thẻ kia, dù ảnh có vài quả trứng trong ổ. Designer có thể cắt cận một quả cho khớp nhãn (ghi `crop`).

### q5
id: ec68c223-7825-4cd3-8ec0-1168a6f439b3
format: single_choice
version: 1
dok: 2
prompt.en: Which one is a reptile, like a snake?
prompt.vi: Con nào là bò sát, giống con rắn?
image.brief: [ảnh] Một con rắn roi đồng sọc vàng nâu (*Dendrelaphis*, không độc) nằm yên trên lá, thấy rõ vảy trên thân và cả đầu, miệng khép; không có tay người, không có chữ. Từ khoá tìm ảnh (EN): green snake resting on branch
image.alt.en: A snake on the leaves
image.alt.vi: Con rắn nằm trên lá
> Hình gốc (chuyển từ lựa chọn `q3_snake` cũ, rà chữ tester 12/11 N4), dùng lại ở từ `scales`, bài năm (món Chơi), bài sáu (câu w1). Chọn ảnh không đáng sợ: rắn nằm yên, không há miệng, không thè lưỡi dài. [CẦN KIỂM] Người chọn ảnh ghi tên loài để chuyên môn xác nhận không độc.
hint.en: Look for scales on the skin.
hint.vi: Em tìm con có vảy trên da nhé.
explanation_correct.en: Yes! A turtle has scales on its legs.
explanation_correct.vi: Đúng rồi! Rùa có vảy trên chân.
explanation_wrong.en: The answer is the turtle. It has scales on its legs.
explanation_wrong.vi: Đáp án là con rùa. Rùa có vảy trên chân.
> dựa trên ô Reptiles (bò sát có da khô phủ vảy; ảnh thằn lằn và `fact` cá sấu). Tên "rùa" bé đã gặp ở thẻ Chơi bài này; rắn là hình câu hỏi, cũng ở từ vựng `scales`.
> DOK 2: phân loại theo nhóm, không theo dáng. Rùa trông khác hẳn rắn (có mai, có chân), còn ếch trông giống thằn lằn hơn; bé phải dựa vào da và vảy. Câu hỏi bảy từ. Khác câu q3: ở q3 đáp án là con trông "bò sát" nhất; ở đây đáp án trông khác hẳn con được so.
> Hình câu hỏi là con rắn: đó là vật được so, không phải đáp án.
> Gợi ý giống câu q3 có chủ ý: cùng một dấu hiệu, áp vào con vật trông khác hẳn.

#### option q5_frog
correct: false
feedback.en: A frog has smooth, wet skin.
feedback.vi: Ếch có da trơn và ẩm.
label.en: frog
label.vi: con ếch
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước

#### option q5_turtle
correct: true
label.en: turtle
label.vi: con rùa
image.brief: Dùng lại hình `q3_turtle` ở bài `khung-long/vi-sao-khung-long-bien-mat`. Từ khoá tìm ảnh (EN): freshwater turtle walking side view scaly legs
image.alt.en: A turtle walking
image.alt.vi: Con rùa đang đi
> SK-054 (đợt 4): `alt.vi` cũ "Con rùa đang bò" có chữ "bò" của câu hỏi ("bò sát"), chỉ lựa chọn này có. VoiceOver đọc `alt` trước khi bé chọn, nên đổi "bò" thành "đi" (khớp "walking"). Thẻ `tray_turtle` ở kệ giữ "đang bò": app đọc tên thẻ, không đọc `alt`.

#### option q5_cat
correct: false
feedback.en: A cat has fur, not scales.
feedback.vi: Mèo có lông, không có vảy.
label.en: cat
label.vi: con mèo
image.brief: Dùng lại hình `w3_cat` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): tabby cat on step side view
image.alt.en: A cat on a step
image.alt.vi: Con mèo trên bậc thềm

### q6
id: 32d02749-d8ce-42e0-9be4-071ae298cf7e
format: single_choice
version: 1
dok: 2
misconception: all_birds_fly
prompt.en: Which one is a bird?
prompt.vi: Con nào là chim?
image.brief: [ảnh] Một cành cây khô trống vươn ngang trên nền trời xanh có mây trắng; không có chim, không có con vật, không có dây điện, không có chữ. Từ khoá tìm ảnh (EN): bare branch blue sky
image.alt.en: An empty branch under the sky
image.alt.vi: Cành cây trống dưới bầu trời
hint.en: Look for feathers and a beak.
hint.vi: Em tìm con có lông vũ và có mỏ nhé.
explanation_correct.en: Yes! A penguin has feathers and a beak.
explanation_correct.vi: Đúng rồi! Chim cánh cụt có lông vũ và có mỏ.
> dựa trên ô Birds (chim có lông vũ, cánh và mỏ) và ô Some birds cannot fly (chim cánh cụt là chim biết bơi).
explanation_wrong.en: The answer is the penguin. It has feathers.
explanation_wrong.vi: Đáp án là chim cánh cụt. Chim cánh cụt có lông vũ.
> Câu misconception (`all_birds_fly`), bằng hình: hai lựa chọn sai đều biết bay (dơi, chuồn chuồn), đáp án là con chim không biết bay. Bé còn nghĩ "chim là con biết bay" sẽ chọn dơi hoặc chuồn chuồn.
> DOK 2: phân loại theo đặc điểm (lông vũ, mỏ), bỏ qua đặc điểm gây nhiễu (biết bay). Chuồn chuồn là côn trùng, bé thấy ngoài đồng; bài không cần dạy tên nhóm côn trùng.
> Hình câu hỏi là cành cây trống trên trời: chỗ chim hay đậu, gợi "bay" mà không cho thấy con nào.

#### option q6_bat
correct: false
feedback.en: A bat has fur, not feathers.
feedback.vi: Con dơi có lông, không có lông vũ.
label.en: bat
label.vi: con dơi
image.brief: Dùng lại hình `bat` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu` (từ vựng `bat`: ảnh dơi quả đang bay, cùng ảnh mục `q5_bat` cũ; SK-161 vòng 3: q5 bài đó nay là `q5_rabbit`).
image.alt.en: A bat flying with open wings
image.alt.vi: Con dơi đang bay, dang rộng cánh
> SK-114 vòng 3 (content-editor 01/12, nháp AI): mục chọn ảnh `q6.q6_bat` từ SK-043 (13/11) là ảnh dơi quả Seychelles đang bay, dang cánh (cùng ảnh `q5_bat` bài hai), không phải dơi treo; brief và `alt` sửa theo ảnh thật. Dơi đang bay làm lựa chọn sai này hút bé còn nghĩ "chim là con biết bay" hơn, đúng việc của câu misconception; đáp án (chim cánh cụt đứng) không lộ qua tư thế.

#### option q6_dragonfly
correct: false
feedback.en: A dragonfly has thin wings, no feathers.
feedback.vi: Chuồn chuồn có cánh mỏng, không có lông vũ.
label.en: dragonfly
label.vi: chuồn chuồn
image.brief: [ảnh] Một con chuồn chuồn đậu trên ngọn cỏ, nhìn ngang, thấy rõ bốn cánh trong và thân dài; nền xanh mờ; không có người, không có chữ. Chụp cận để chuồn chuồn chiếm phần lớn khung như hai hình kia. Từ khoá tìm ảnh (EN): dragonfly perched grass side view
image.alt.en: A dragonfly on a grass stem
image.alt.vi: Con chuồn chuồn đậu trên ngọn cỏ

#### option q6_penguin
correct: true
label.en: penguin
label.vi: chim cánh cụt
image.brief: Dùng lại hình `tray_penguin`. Từ khoá tìm ảnh (EN): penguin standing rocks side view
image.alt.en: A penguin on a rock
image.alt.vi: Con vật đen trắng đứng trên tảng đá
> SK-054 (đợt 4): `alt.vi` cũ "Chim cánh cụt đứng trên tảng đá" có chữ "chim" của câu hỏi ("Con nào là chim?"), chỉ lựa chọn này có. Tên tiếng Việt của con vật có sẵn chữ "chim", nên `alt.vi` tả màu và chỗ đứng. `alt.en` không vướng ("penguin" không có "bird"), giữ.

## Từ vựng

### bird
id: 029b1dc1-9aec-4912-af8e-0b1d40c89b0e
tier: core
term.en: bird
term.vi: chim
example.en: A duck is a bird.
example.vi: Con vịt là một loài chim.
image.brief: Dùng lại hình `w1_duck` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): duck standing pond bank
image.alt.en: A duck standing on the grass
image.alt.vi: Con vịt đứng trên bãi cỏ

### reptile
id: 5dc11786-8a54-4cc1-8880-3661eca72e23
tier: core
term.en: reptile
term.vi: bò sát
example.en: A lizard is a reptile.
example.vi: Thằn lằn là bò sát.
image.brief: Dùng lại hình `w3_lizard` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): common sun skink Eutropis multifasciata on rock
image.alt.en: A lizard on a rock
image.alt.vi: Con thằn lằn trên hòn đá

### feathers
id: ccbb9f36-b271-4f70-a3db-4ffa7bdaf219
tier: core
term.en: feathers
term.vi: lông vũ
example.en: Birds have feathers.
example.vi: Chim có lông vũ.
image.brief: Dùng lại hình `tray_sparrow` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): Eurasian tree sparrow perched branch
image.alt.en: A sparrow on a branch
image.alt.vi: Chim sẻ đậu trên cành

### scales
id: 1deb6049-1d12-44f3-adea-dd7391663dc2
tier: extra
term.en: scales
term.vi: vảy
example.en: A snake has dry scales.
example.vi: Rắn có lớp vảy khô.
image.brief: Dùng lại hình `q5`. Từ khoá tìm ảnh (EN): green snake resting on branch
image.alt.en: A snake on the leaves
image.alt.vi: Con rắn nằm trên lá
> Bài bốn nói "phần lớn cá có vảy"; từ này ở bài ba gắn với bò sát, bài bốn nhắc lại ở ô "Fish".

### egg
id: fc70607f-93b3-4b2d-962e-84e66c026c6c
tier: extra
term.en: egg
term.vi: quả trứng
example.en: A hen lays an egg.
example.vi: Gà mái đẻ một quả trứng.
image.brief: Dùng lại hình `explore_eggs`. Từ khoá tìm ảnh (EN): hen eggs straw nest
image.alt.en: Eggs in a nest of straw
image.alt.vi: Trứng trong ổ rơm

## Thưởng

### gecko_card
id: 5f64c30d-5962-4315-8be8-e11ba394cfa0
set: animals
rarity: common
name.en: Gecko
name.vi: Thạch sùng
tag.en: Lives in our homes
tag.vi: Sống trong nhà mình
fact.en: A gecko can walk on walls and ceilings.
fact.vi: Thạch sùng bò được lên tường, cả trên trần nhà.
image.brief: Dùng lại hình `tray_gecko`. Từ khoá tìm ảnh (EN): house gecko on wall Hemidactylus
image.alt.en: A gecko on a wall
image.alt.vi: Con thạch sùng trên tường
> [CẦN KIỂM] Thạch sùng bám tường và trần nhà nhờ các nếp nhỏ li ti ở ngón chân (biên tập nhớ). Rà chữ tester 12/11 (n9): EN sửa thành "A gecko can walk on walls and ceilings." (tám từ) cho khớp VI.

## Ghi chú cho hoạ sĩ

- **Loại hình:** toàn ảnh chụp thật; hình câu q4 là hình vẽ sân nhà dùng lại của *Hô hấp* (hình câu hỏi, không phải thẻ).
- **Ảnh cần tìm (tám):**
  - Khởi động (một): gà con lông vàng.
  - Học (hai): chim cánh cụt đang bơi; ổ trứng gà trong rơm.
  - Chơi (hai): thạch sùng trên tường; chim cánh cụt đứng trên đá.
  - Quiz (ba): rắn xanh nằm yên trên cành (hình câu q5); cành cây trống trên trời (q6); chuồn chuồn đậu trên ngọn cỏ.
- **Ảnh khó:** chim cánh cụt không có ở Việt Nam, ảnh thường chụp ở sở thú có hàng rào, biển: chọn ảnh hoang dã (Nam Cực, Nam Phi) trên Commons. Rắn: chọn ảnh hiền, ghi tên loài.
- **q4 (`order_sequence`):** ba ảnh (trứng, gà con, gà mái) cắt cho vật chiếm cùng phần khung; trứng cắt cận một quả nếu được.
- **q6:** dơi treo, chuồn chuồn đậu, chim cánh cụt đứng: cả ba con đang đứng yên, không con nào đang bay, để tư thế không báo đáp án. *(SK-114 vòng 3, 01/12: thực tế từ SK-043 ảnh `q6_bat` là dơi quả **đang bay** dang cánh, vì ảnh dơi treo là ảnh dọc, cắt 5:2 không thấy cả con. Tư thế vẫn không báo đáp án: con đang bay là lựa chọn sai, chỉ làm bẫy misconception `all_birds_fly` mạnh hơn. `alt` đã sửa theo ảnh; giữ ảnh.)*
- **Màn giỏ (SK-071, đợt 4):** hai ảnh giỏ khác loài với mọi thẻ và không giống thẻ nào: giỏ "Bird" là con vịt (thẻ: chim sẻ, cò, chim cánh cụt), giỏ "Reptile" là cá sấu (thẻ: thạch sùng, rùa). Ảnh cá sấu cắt vuông vẫn thấy rõ lớp vảy và cả con.
- **Màu:** Học: chim `vang_hoe`, chim không biết bay `cham`, bò sát `nau_dat`, trứng `do_son`. Giỏ: chim `vang_hoe`, bò sát `nau_dat`.
- **Số chỗ dùng mỗi ảnh trong bài** (dự kiến theo brief, đợt 4; chốt sau `images check`):

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ | Hiện trong lượt |
  | --- | --- | --- | --- |
  | `w1_duck` vịt | ô Học "Birds", giỏ "Bird", từ `bird` | 3 | 0 |
  | `tray_sparrow` chim sẻ | thẻ, q1_sparrow, từ `feathers` | 3 | 1 |
  | `tray_gecko` thạch sùng | thẻ, q3_gecko, thẻ thưởng | 3 | 1 |
  | `explore_eggs` ổ trứng | ô Học, q4_egg, từ `egg` | 3 | 1 |
  | `tray_penguin` chim cánh cụt đứng | thẻ, q6_penguin | 2 | 1 |
  | `q3_turtle` rùa | thẻ, q5_turtle | 2 | 1 |
  | `q1_reptiles` cá sấu | q2, giỏ "Reptile" | 2 | 1 |
  | `w3_lizard` thằn lằn | ô Học "Reptiles", từ `reptile` | 2 | 0 |
  | `q5` rắn | q5 (bị ẩn), từ `scales` | 2 | 0 |
  | `q4_frog` ếch | q1_frog, q5_frog | 2 | 2 (q1 "có lông vũ"; q5 "là bò sát") |
  | `w3_cat` mèo | q1_cat, q5_cat | 2 | 2 (q1 "có lông vũ"; q5 "là bò sát") |
  | `tray_egret` cò bay | thẻ | 1 | 0 |
  | các ảnh còn lại (mèo con, gà con, voọc, chim cánh cụt bơi, gà mái, thỏ, dơi, chuồn chuồn, cảnh câu hỏi) | một chỗ mỗi ảnh (gà mái ở q3, q4 là hai ảnh khác nhau) | 1 | ≤ 1 |

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm), `word_list` (bird, reptile, feathers).
  - Chơi: `sort_into_groups` (SK-071 đợt 4): hai giỏ (`tray_bird`, `tray_reptile`), năm thẻ, không món bẫy.
  - Khởi động: `single_choice` (w1, hai lựa chọn, ôn bài hai), `true_false` (w2, Sai, ôn bài một).
  - Quiz: `single_choice` (q1, q3, q5, q6), `true_false` (q2, Đúng), `order_sequence` (q4). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`all_birds_fly`).
- **Vị trí đáp án đúng:** hết hiệu lực 15/11 (SK-047, app xáo lựa chọn và thẻ xếp thứ tự). q4 thứ tự đúng: trứng, gà con, gà mái.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, SK-071):** mở màn → `start`; Chim cánh cụt vào giỏ "Bò sát" → trượt về kệ, đọc `feedback` của chim cánh cụt; sai lần hai → giỏ "Chim" sáng; xếp xong năm thẻ → `done`.
- **Từ EN có thể ngoài Starters/Movers:** reptile, feathers, scales, beak, penguin, gecko, ostrich, dragonfly, egret.
