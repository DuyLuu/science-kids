---
id: 4c93de3d-2c95-4e53-a9fd-3448379be44b
topic: cay-quanh-em
slug: la-cay-nhieu-hinh-nhieu-co
order: 6
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Leaves of many shapes
vi: Lá cây nhiều hình, nhiều cỡ
> Giữ đúng tên ở `content/syllabus.json` (key `identifying-plants-and-their-basic-parts`, bài số sáu).

## Mục tiêu
en: I can compare leaves of different plants.
vi: Em so sánh được lá của các loại cây.
> Trạng thái: **nháp do AI soạn, chưa duyệt.** Soi Explorer lô E3 (SK-163, content-editor W, 11/12): viết lại chữ (ý chính 2, 3 mỗi ý ghép một ô; giải thích q1, q3, q4 nói dấu hiệu thấy được). Ticket gốc SK-051 (18/11/2026). Mọi dòng `id:` để trống; chạy `ids` sau bài 5 (câu w1 trỏ bài 5, câu w2 trỏ bài 3).
> Sườn: Oak Y1 L3 `naming-trees` (`docs/oak/identifying-plants-and-their-basic-parts.md`). Lá của sườn (sồi, nhựa ruồi, sung dâu) thay bằng lá chuối, lá bàng, lá dừa, lá phượng (SK-051). Kính lúp, tra sách, tra mạng của sườn thành nhìn lá, chọn cây.
> Không gọi cây chuối, cây dừa là "tree" hay "cây to": chữ bé nghe nói "banana plant", "coconut palm". Vì vậy mục tiêu và ý chính ba nói "plant" (sườn và "Bảng soạn" nói "tree").
> Sửa `all_leaves_look_same` ở ý chính một, bốn ô Học, phần Chơi và câu q6 (gắn key). Câu w2 ôn `trees_not_plants` của bài 3 (sườn khuyên lặp ý này ở lesson này), không gắn key.

## Ý chính
1.en: Leaves come in many shapes and sizes.
1.vi: Lá cây có nhiều hình, nhiều cỡ.
2.en: Some leaves are very long. Some are round.
2.vi: Có lá rất dài, có lá tròn.
3.en: Some leaves have many tiny leaves.
3.vi: Có lá gồm nhiều lá nhỏ li ti.
> SK-163 (11/12): ý 2, 3 cũ ("Look closely to compare leaves.", "A leaf can help us name a plant.") không ghép ô Học nào (K8, K9). Mỗi ý nay một việc, ghép đúng ô (Long leaves, Round leaves; Tiny leaves). Nghĩa Oak "nhìn lá để biết tên cây" giữ ở các ô (mỗi ô gọi tên cây theo hình lá), giỏ Chơi và q4, q5. `_topic.md` mục bảng bài 6 đổi cùng vòng.
> K1–K16 (SK-163, 11/12): K1 Đạt (ô đầu lá chuối); K2 Đạt; K3 Đạt; K4 Đạt; K5 Đạt (khuôn song song: dài, tròn, xẻ dải, li ti); K6 Đạt (ô nhiều nhất 14 từ); K7 Đạt; K8–K9 sửa ý 2, 3; K10 thêm dòng `>`; K11 Đạt; K12 Đạt; K13 sửa q1, q3, q4 (lý do là dấu hiệu thấy được); K14 ≤ 2 (`shape`; `leaf` là tên thấy được); K15 Đạt; K16 Đạt.
> version giữ 1 (SK-163): chỉ đổi lời (ý chính, giải thích q1, q3, q4; vòng 2: ý 2 thêm "very" để thuật ngữ `long` không mở vị ngữ, câu chính ô Long leaves nói "shape" để ý 1 chung hai gốc từ `leaf`, `shape` với ô đó, dòng `> dựa trên` q6 ghi tên ô); đáp án, lựa chọn, điều được hỏi không đổi.
> Từ cụ thể tới trừu tượng: nhìn từng loại lá (dài, tròn, xẻ dải, li ti).

## Khởi động

> Hai câu. w1 ôn bài 5 (bài trước): mình ăn lá rau cải. w2 ôn bài 3 (cách hai bài): cây bàng là thực vật (ý `trees_not_plants`, không gắn key), nối sang lá bàng hôm nay.

### w1
id: 09f981b1-e41a-4621-8f31-872597605c6d
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-quanh-em/rau-qua-ta-an-la-phan-nao-cua-cay
> ôn bài cay-quanh-em/rau-qua-ta-an-la-phan-nao-cua-cay, ô Stems and leaves (câu chính "We eat some stems and leaves."; hình bó rau muống)
prompt.en: Which one do we eat the leaves of?
prompt.vi: Rau nào mình ăn lá?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of big, green leaves in soup.
hint.vi: Em nghĩ tới lá xanh to trong bát canh nhé.
explanation_correct.en: Yes! We cook mustard greens in soup.
explanation_correct.vi: Đúng rồi! Rau cải hay được nấu canh.
explanation_wrong.en: The answer is the mustard greens. They are leaves.
explanation_wrong.vi: Đáp án là rau cải. Rau cải là lá.

#### option w1_carrot
correct: false
feedback.en: We eat the root of a carrot.
feedback.vi: Mình ăn rễ của cây cà rốt.
label.en: carrots
label.vi: cà rốt
image.brief: Dùng lại hình `explore_eat_roots` ở bài `cay-quanh-em/rau-qua-ta-an-la-phan-nao-cua-cay`. Từ khoá tìm ảnh (EN): carrot with leaves
image.alt.en: Carrots with green leaves
image.alt.vi: Cà rốt còn lá xanh

#### option w1_mustard
correct: true
label.en: mustard greens
label.vi: rau cải
image.brief: Dùng lại hình `q3_mustard` ở bài `cay-quanh-em/rau-qua-ta-an-la-phan-nao-cua-cay`. Từ khoá tìm ảnh (EN): mustard greens
image.alt.en: Fresh mustard greens
image.alt.vi: Bó cải xanh tươi

### w2
id: fb4c8f04-dd76-4937-95d0-c391e683c015
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-quanh-em/cay-to-re-than-canh-la
> ôn bài cay-quanh-em/cay-to-re-than-canh-la, ô A tree is a plant (câu chính "A tree is a plant, too."; hình cây bàng)
prompt.en: An Indian almond tree is a plant.
prompt.vi: Cây bàng là một loài thực vật.
image.brief: Dùng lại hình `explore_tree` ở bài `cay-quanh-em/cay-to-re-than-canh-la`. Từ khoá tìm ảnh (EN): Terminalia catappa tree
image.alt.en: An Indian almond tree
image.alt.vi: Cây bàng
answer: true
hint.en: Think of its roots, trunk and leaves.
hint.vi: Em nghĩ tới rễ, thân và lá của cây bàng nhé.
explanation_correct.en: Yes! Big trees are plants, too.
explanation_correct.vi: Đúng rồi! Cây to cũng là thực vật.
explanation_wrong.en: This is true. A tree is a plant.
explanation_wrong.vi: Câu này đúng. Cây to là thực vật.
feedback_false.en: It grows roots and leaves, like plants.
feedback_false.vi: Cây bàng có rễ và lá như các cây khác.
> Ôn ý `trees_not_plants` của bài 3 theo chiều khẳng định (không gắn key: mỗi key một câu trong chủ đề). Câu mới, khác câu q6 bài 3.

## Học

> Câu hỏi trục: Lá của các cây khác nhau thế nào? (ô cuối "Tiny leaves" cùng ba ô trước trả lời: dài, tròn, xẻ dải, li ti)
> Bốn ô, bốn kiểu lá khác hẳn nhau: lá chuối (rất dài, to), lá bàng (to, tròn bầu), lá dừa (xẻ thành nhiều lá nhỏ dài), lá phượng (gồm rất nhiều lá li ti). Mỗi ô là một ví dụ sửa `all_leaves_look_same`.
> Nhãn ô Long leaves, Round leaves, Tiny leaves trùng nhãn nhóm phần Chơi (một ý một nhãn).
> SK-070 lô 3 (26/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Ý câu q4 (lá bàng đỏ vẫn là lá bàng, ví dụ một ô Round leaves) dựa vào câu chính *Thời tiết và các mùa* bài 3 ("Indian almond leaves turn red in winter.") và gợi ý "Look at the leaf's shape, not colour."; câu q4 vẫn là DOK 2 (nhận lá theo hình). Không `fact` nào nói "lá có nhiều hình" (mệnh đề sửa câu q6, Quyết định 26). Bảng hệ quả ở SK-070 mục "Content-editor lô 3".

### explore
id: 9ec4919a-699e-4b87-8a24-de87f49f776a
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_banana_leaf
> K1, K3: `explore_banana_leaf` cho thấy một tàu lá chuối rất dài, to; câu chính tả đúng điều bé thấy (dài, rộng) trước khi nhóm "Long leaves" được gọi tên.
label.en: Long leaves
label.vi: Lá dài
color: cham
sentence.en: A banana leaf has a long, wide shape.
sentence.vi: Lá chuối có hình dài và rộng.
fact.en: Banana stems are made of rolled leaves.
fact.vi: Thân cây chuối là do nhiều lớp lá cuộn lại.
> Đã kiểm SK-111 (UF IFAS, Purdue NewCROP) "Thân" cây chuối là thân giả, gồm các bẹ lá cuộn chặt vào nhau. Nguồn (đã mở 26/11): University of Florida IFAS (EDIS), "Banana Growing in the Florida Home Landscape", https://ask.ifas.ufl.edu/publication/MG040 ("pseudostems (upright, trunk-like structures) formed by tightly packed concentric layers of leaf sheaths"); Purdue University NewCROP, J. Morton, "Banana", https://hort.purdue.edu/newcrop/morton/banana.html ("stem (properly "pseudostem") which is a cylinder of leaf-petiole sheaths."). Phụ: ProMusa, "Morphology of banana plant", https://www.promusa.org/Morphology+of+banana+plant ("a compact assemblage of overlapping and spirally arranged leaf sheaths"). "Rolled leaves" là cách nói giản lược cho bẹ lá xếp lớp.
> Câu chính tám từ nên `fact` bảy từ (chữ in mười lăm). Bất ngờ và nối bài 4 (thân). Giữ luật chủ đề: không gọi cây chuối là "tree". Không trùng câu ví dụ từ `long` ("A banana leaf is very long."). Luật 7: ảnh tàu lá chuối, không thấy thân.
image.brief: [ảnh] Một tàu lá chuối xanh tươi, dài và to, còn trên cây chuối, chụp ngang thấy gần hết chiếc lá; lá có thể rách vài đường theo gân; không người, không chữ. Ảnh ngang (khung vuông ô Học, món Chơi, khung 4:3 câu q3, thẻ ba lựa chọn 5:2 câu q5, thẻ từ 2:1, thẻ hai lựa chọn bài 7 câu w1). Hình gốc của cả chủ đề. Từ khoá tìm ảnh (EN): banana leaf; banana plant leaf green; Musa leaf
image.alt.en: A big, long banana leaf
image.alt.vi: Tàu lá chuối to và dài
examples.1.en: it can cover you in the rain
examples.1.vi: lá chuối che mưa được cho em
examples.2.en: it is smooth and bright green
examples.2.vi: lá nhẵn, xanh tươi
examples.3.en: strong wind tears it into strips
examples.3.vi: gió to xé lá thành từng dải
> Không gọi cây chuối là "tree" hay "cây to" (SK-051).
> [CẦN KIỂM] Lá chuối rất to, dài, nhẵn; gió to làm lá rách thành dải theo gân.

#### group explore_almond_leaf
label.en: Round leaves
label.vi: Lá tròn
color: vang_hoe
sentence.en: Indian almond leaves are wide and round.
sentence.vi: Lá bàng to, tròn bầu.
fact.en: Indian almond fruits can float on the sea.
fact.vi: Quả bàng có thể nổi trên mặt biển.
> Đã kiểm SK-111 (NParks Singapore, UF IFAS) Quả bàng nhẹ, nổi được, trôi theo nước biển tới bờ khác (cách cây bàng lan dọc bờ biển). Nguồn (đã mở 26/11): National Parks Board Singapore, BiodiversitySG, "Ketapang", https://biodiversitysg.nparks.gov.sg/our-biodiversity/flowering-plants/trees/ketapang-/ ("The tree's fibrous fruits are highly buoyant, allowing their seeds to fall into the ocean and float on sea currents"); University of Florida IFAS, Center for Aquatic and Invasive Plants, "Terminalia catappa", https://plant-directory.ifas.ufl.edu/plant-directory/terminalia-catappa/ ("fruits may remain viable for a long time, even after floating in salt water").
> Không rủ bé ăn quả bàng. Không nói lá đỏ rồi rụng (ví dụ một; đã là `explanation_correct` câu q1 và `fact` lô 1 #2 bài 3 "Its big leaves turn red, then fall."). Luật 7: ảnh lá bàng xanh, không có quả. Khác `fact` ô A tree is a plant bài 3 (cành bàng).
image.brief: Dùng lại hình `explore_alive` ở bài `sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song`. Từ khoá tìm ảnh (EN): Terminalia catappa green leaves branch
image.alt.en: Green leaves on a branch
image.alt.vi: Lá xanh trên cành cây
examples.1.en: they turn red, then fall
examples.1.vi: lá chuyển đỏ rồi rụng
examples.2.en: thick and shiny
examples.2.vi: lá dày và bóng
examples.3.en: wide like a hand fan
examples.3.vi: to như cái quạt nan
> Ví dụ một dạy trước câu q4 (lá bàng đỏ vẫn là lá bàng; từ SK-070 lô 3 không còn được đọc, xem dòng `>` đầu mục Học). `alt` gốc không có chữ "wide", "round" (ảnh là đáp án câu q1).
> [CẦN KIỂM] Lá bàng to, tròn bầu (rộng ở đầu lá), dày, bóng; lá chuyển đỏ trước khi rụng.

#### group explore_coconut_leaf
label.en: Many strips
label.vi: Lá xẻ nhỏ
color: nau_dat
sentence.en: A coconut leaf splits into many strips.
sentence.vi: Lá dừa xẻ ra thành nhiều lá nhỏ.
fact.en: Coconut palms grow leaves only at the top.
fact.vi: Cây dừa chỉ mọc lá ở trên ngọn.
> Đã kiểm SK-111 (FAO EcoCrop, NTBG) Cây dừa có thân không phân cành, lá mọc thành chùm ở ngọn. Nguồn (đã mở 26/11): FAO EcoCrop, "Cocos nucifera", https://ecocrop.apps.fao.org/ecocrop/srv/en/cropView?id=744 ("It has no bark, branches, cambium or secondary growth." · "topped with a terminal crown of leaves."); National Tropical Botanical Garden, "Cocos nucifera", https://ntbg.org/database/plants/detail/cocos-nucifera ("It has a single trunk" · "The heart is located just below the crown of leaves").
> Không trùng `fact` thẻ dừa ("Its leaves can be longer than a bed."): khác ý (chỗ mọc, không phải độ dài). Không gọi cây dừa là "tree". Luật 7: ảnh một tàu lá dừa trên nền trời, không thấy cả cây.
image.brief: [ảnh] Một tàu lá dừa xanh, thấy rõ cuống dài và rất nhiều lá nhỏ dài, mảnh xếp hai bên, chụp ngang trên nền trời; không người, không quả dừa chiếm khung, không chữ. Ảnh ngang (khung vuông ô Học, thẻ ba lựa chọn 5:2 câu q1, thẻ từ 2:1, thẻ thưởng vuông). Hình gốc của cả chủ đề. Từ khoá tìm ảnh (EN): coconut palm frond; coconut leaf sky; Cocos nucifera leaves
image.alt.en: A coconut leaf with many strips
image.alt.vi: Tàu lá dừa xẻ nhiều lá nhỏ
examples.1.en: each strip is long and thin
examples.1.vi: mỗi lá nhỏ dài và mảnh
examples.2.en: they sway in the wind
examples.2.vi: lá đung đưa trong gió
examples.3.en: coconut palms grow near the sea
examples.3.vi: cây dừa mọc nhiều ở vùng biển
> Không gọi cây dừa là "tree". Ô này không có nhóm ở phần Chơi (lá dừa vừa dài vừa xẻ, sẽ nước đôi giữa hai nhóm).
> [CẦN KIỂM] Lá dừa là một lá xẻ thành nhiều lá nhỏ (lá kép lông chim); cây dừa mọc nhiều ở vùng ven biển, ven sông.

#### group explore_flame_leaf
label.en: Tiny leaves
label.vi: Lá li ti
color: gi_dong
sentence.en: Flame tree leaves are made of tiny leaves.
sentence.vi: Lá phượng gồm rất nhiều lá nhỏ li ti.
fact.en: Flame trees come from a faraway island.
fact.vi: Cây phượng vốn đến từ một hòn đảo xa.
> Đã kiểm SK-111 (NParks Singapore, UF IFAS) Cây phượng (*Delonix regia*) gốc ở đảo Madagascar, nay trồng khắp vùng nhiệt đới. Nguồn (đã mở 26/11): National Parks Board Singapore, Flora & Fauna Web, "Delonix regia", https://www.nparks.gov.sg/florafaunaweb/flora/2/8/2838 ("Native Distribution Madagascar"); University of Florida IFAS, Gardening Solutions, "Royal poinciana", https://gardeningsolutions.ifas.ufl.edu/plants/trees-and-shrubs/trees/royal-poinciana/ ("Native to Madagascar, royal poinciana trees are known for their showy flowers.").
> Câu chính tám từ nên `fact` bảy từ (chữ in mười lăm). Ví dụ thế giới (G5). Không tên riêng khó đọc ("Madagascar") trong chữ bé nghe. Không trùng `fact` lô 2 thẻ phượng ("Students call it the school flower."). Luật 7: ảnh lá phượng, không thấy đảo.
image.brief: [ảnh] Lá phượng chụp gần: một cành lá kép như chiếc lông chim, thấy rõ rất nhiều lá nhỏ li ti xếp hai hàng; nền trời hay tán lá mờ; không hoa đỏ chiếm khung, không người, không chữ. Đúng loài *Delonix regia*. Ảnh vuông hoặc ngang (khung vuông ô Học, món Chơi, thẻ ba lựa chọn 5:2 câu q1, khung 4:3 câu q2, thẻ hai lựa chọn bài 7 câu w1). Hình gốc của cả chủ đề. Từ khoá tìm ảnh (EN): Delonix regia leaves; flame tree leaves close up; royal poinciana foliage
image.alt.en: A leaf made of tiny leaves
image.alt.vi: Chiếc lá gồm nhiều lá li ti
examples.1.en: like a green feather
examples.1.vi: giống chiếc lông chim xanh
examples.2.en: red flowers in summer
examples.2.vi: hoa đỏ rực vào mùa hè
examples.3.en: tiny leaves fall all over the yard
examples.3.vi: lá phượng li ti rụng đầy sân
> Ví dụ hai ôn *Thời tiết và các mùa* bài 2 (hoa phượng mùa hè). Câu chính tám từ.
> [CẦN KIỂM] Lá phượng là lá kép gồm rất nhiều lá chét nhỏ li ti; lá chét rụng đầy sân.

### new_words
id: 1a168af9-5143-43aa-9b0b-0476a75f9863
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: leaf, shape

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): ba giỏ "Long leaves" · "Lá dài" (lá ngô), "Round leaves" · "Lá tròn" (lá bàng xanh, lá bàng đỏ), "Tiny leaves" · "Lá li ti" (lá trinh nữ). Bốn thẻ, một, hai, một. Thẻ sai không vào giỏ; xếp hết bốn thẻ là xong.
> **Lấy lại ý SK-072 làm yếu:** khay cũ cho chọn hai lá bàng và một lá phượng vẫn đạt; nay ba hình lá là ba giỏ, bé phải xếp đủ (ý chính một, sửa `all_leaves_look_same`). Theo luật: ba nhóm `required` thành ba giỏ; tên giỏ trùng nhãn ô Học.
> **Bỏ nhóm `limit` "Not a leaf"** (hoa sen, quả xoài xanh), theo SK-071 Quyết định 2: không phải ý chính. Ý "hoa, quả không phải lá" không câu Quiz nào hỏi; không là ý chính. Không đề xuất câu mới. Hai khoá bỏ đều là "Dùng lại hình" (`w1_lotus` gốc ở *Gọi tên và nhóm động vật* bài 1, `tray_green_mango` gốc ở *Cơ thể của em* bài 6); đã grep cả `content/`: không chỗ nào trỏ khoá của bài này.
> **Ảnh giỏ:** "Long leaves" là lá chuối của ô Học (`explore_banana_leaf`; thẻ cũ thành ảnh giỏ, số chỗ không đổi). "Tiny leaves" là lá phượng của ô Học (`explore_flame_leaf`; thẻ cũ thành ảnh giỏ); thẻ còn lại là lá trinh nữ: khác loài, cùng kiểu lá li ti (tên giỏ chính là hình lá, như cò với sếu ở *Nơi sống trên Trái Đất* bài 4). "Round leaves" là **ảnh mới** lá sen tròn (brief ở dưới): ô Học "Round leaves" là lá bàng xanh, lá bàng đỏ cũng là bàng, nên không lá bàng nào làm ảnh giỏ được.
> **Thẻ mới "Corn leaves" · "Lá ngô"** (ảnh mới, brief ở dưới): lá chuối thành ảnh giỏ nên giỏ "Long leaves" cần một thẻ khác loài. Lá ngô dài, hẹp; lá chuối dài, to bản: bé so được "dài" ở hai dáng khác nhau. Lá dừa vẫn không lên kệ (nước đôi giữa "dài" và "xẻ nhỏ"; ô Học "Many strips" không có giỏ).
> Thứ tự giỏ: "Long leaves" trước (lá chuối to, dài: dễ thấy nhất), rồi "Round leaves", "Tiny leaves" cuối (theo thứ tự ô Học). Không thẻ nào nước đôi giữa hai giỏ.
> Lá trinh nữ vẫn trên kệ (sửa 18/11 lượt 2, tester B2): đáp án câu q5 không là ảnh mới duy nhất. Lá phượng thành ảnh giỏ nên bé vẫn thấy cả hai ảnh của câu q5 ở Chơi.
> Khay cũ (lịch sử trước 29/11): ba nhóm Long, Round, Tiny leaves và nhóm `limit` Not a leaf (hoa sen, quả xoài xanh), bảy món, `fill_no_limit`.

### tray
id: 0d976184-c9d0-4e5c-aa56-91d668facfb9
type: sort_into_groups
version: 1
prompt.en: Put each leaf in its basket.
prompt.vi: Em xếp mỗi chiếc lá vào đúng giỏ nhé.
messages.start.en: Look closely at each leaf's shape.
messages.start.vi: Em nhìn kỹ hình dáng từng chiếc lá nhé.
messages.done.en: Great! Leaves come in many shapes.
messages.done.vi: Tuyệt! Lá cây có nhiều hình dáng.
> `prompt` sáu từ, `start` sáu từ, `done` sáu từ EN. `start` nói cách nghĩ (nhìn hình dáng), không nêu tên giỏ. `done` giữ đúng chữ `balanced` cũ; gần câu `correction` của q6 như trước, không mới. Lời `has_limited` cũ bỏ (khay SK-072).

#### group tray_long
label.en: Long leaves
label.vi: Lá dài
color: cham
image.brief: Dùng lại hình `explore_banana_leaf`. Từ khoá tìm ảnh (EN): banana leaf
image.alt.en: A big, long banana leaf
image.alt.vi: Tàu lá chuối to và dài
> Thẻ cũ `tray_banana_leaf` thành ảnh giỏ (cùng ảnh, cùng crop vuông).

#### group tray_round
label.en: Round leaves
label.vi: Lá tròn
color: vang_hoe
image.brief: [ảnh] Một chiếc lá sen to, tròn, xanh, nổi hay vươn trên mặt ao, chụp gần từ trên chếch xuống thấy rõ cả vành lá tròn; có thể có giọt nước trên lá; không hoa sen, không nụ, không ếch hay con vật, không người, không chữ. Đúng loài *Nelumbo nucifera*. Ảnh vuông (ảnh giỏ). Ảnh mới (SK-071 bước 2): ảnh thật miễn phí cho phép thương mại (CC0, PD, CC BY có ghi công; không BY-SA, NC, ND), không ảnh AI. Từ khoá tìm ảnh (EN): lotus leaf; Nelumbo nucifera leaf; round lotus leaf pond
image.alt.en: A big round leaf on a pond
image.alt.vi: Chiếc lá to, tròn trên mặt ao
> [CẦN KIỂM] Lá sen gần tròn, cuống đính ở giữa lá.
> [CẦN KIỂM] **Loài trong ảnh đã chọn** (E2 29/11 tối, theo đề xuất designer SK-071 mục "designer 29/11 tối · ảnh Explorer" số 3): ảnh Commons "Shinobazu pond @ Ueno Park (14089044089)" (CC BY 2.0, Guilhem Vellut), một lá tròn nổi, mép lượn sóng, có giọt nước tròn trên mặt lá. Designer cho là sen *Nelumbo nucifera* (hồ Shinobazu nổi tiếng trồng sen; giọt nước tròn là hiệu ứng lá sen), nhưng **lá nổi sát mặt nước** cũng có thể là súng (*Nymphaea*, lá có khe xẻ tới cuống) hay lá sen non. Người có chuyên môn xem ảnh: nếu là súng thì đổi `alt` không cần (đã nói chung "A big round leaf on a pond"), chỉ sửa brief "Đúng loài" và ghi loài ở `note` mục ảnh; nếu lá có khe xẻ rõ thì ảnh không còn "tròn" và cần ảnh khác.

#### group tray_tiny
label.en: Tiny leaves
label.vi: Lá li ti
color: gi_dong
image.brief: Dùng lại hình `explore_flame_leaf`. Từ khoá tìm ảnh (EN): Delonix regia leaves
image.alt.en: A leaf made of tiny leaves
image.alt.vi: Chiếc lá gồm nhiều lá li ti
> Thẻ cũ `tray_flame` thành ảnh giỏ (cùng ảnh, cùng crop vuông).
> **E2 29/11 tối, chưa sửa được (tester SK-071 E1e mục 4):** ảnh giỏ lá phượng và thẻ lá trinh nữ trông giống nhau (cả hai là lá kép lông chim gồm nhiều lá li ti). Đã tìm cả `content/` (Explorer, Discoverer): **không có ảnh chụp sẵn nào khác** cho "lá gồm nhiều lá li ti" (chỉ có lá phượng, lá trinh nữ; rêu, dương xỉ ở bài 7 không đúng ý "lá"). Không đổi thẻ (lá trinh nữ là ảnh đáp án câu q5, phải có trên kệ trước câu q5, tester 18/11 B2). Việc cho designer (chờ PM): tìm một ảnh lá li ti **khác dáng lông chim**, ví dụ một cành cây lá nhỏ li ti mọc dày (cây cảnh lá nhỏ, ví dụ hoàng dương *Buxus*; từ khoá "boxwood leaves close up", "tiny leaves branch close up"), rồi content-editor đổi ảnh giỏ; hoặc PM chấp nhận giữ (cùng kiểu lá vì tên giỏ chính là kiểu lá, như ghi ở dòng `>` "Ảnh giỏ" đầu mục Chơi).

#### item tray_corn
label.en: Corn leaves
label.vi: Lá ngô
group: tray_long
image.brief: [ảnh] Mấy cây ngô xanh trên ruộng, chụp gần thấy rõ những chiếc lá dài, hẹp, cong rủ xuống hai bên thân; không bắp ngô to chiếm khung (râu ngô nhỏ thì được), không người, không chữ. Ảnh vuông (thẻ). Ảnh mới (SK-071 bước 2): ảnh thật miễn phí cho phép thương mại (CC0, PD, CC BY có ghi công; không BY-SA, NC, ND), không ảnh AI. Từ khoá tìm ảnh (EN): corn leaves; maize plant leaves; Zea mays leaves field
image.alt.en: Green corn plants in a field
image.alt.vi: Cây ngô xanh trên ruộng
feedback.en: Look from one end to the other.
feedback.vi: Em nhìn từ đầu này tới đầu kia nhé.
> [CẦN KIỂM] Lá ngô dài, hẹp như dải băng. Miền Nam gọi "lá bắp": nghe thử nhãn VI.

#### item tray_red_almond
label.en: Red almond leaves
label.vi: Lá bàng đỏ
group: tray_round
image.brief: Dùng lại hình `almond_card` ở bài `sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song`. Từ khoá tìm ảnh (EN): Terminalia catappa red leaves
image.alt.en: Red leaves on an Indian almond tree
image.alt.vi: Lá bàng chuyển màu đỏ
feedback.en: Look at its shape, not its colour.
feedback.vi: Em nhìn hình dáng, đừng nhìn màu nhé.

#### item tray_green_almond
label.en: Indian almond leaves
label.vi: Lá bàng
group: tray_round
image.brief: Dùng lại hình `explore_alive` ở bài `sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song`. Từ khoá tìm ảnh (EN): Terminalia catappa green leaves branch
image.alt.en: Green leaves on a branch
image.alt.vi: Lá xanh trên cành cây
feedback.en: Is it wide, like a hand fan?
feedback.vi: Nó có to bản như cái quạt nan không?

#### item tray_mimosa
label.en: Sensitive plant leaves
label.vi: Lá trinh nữ
group: tray_tiny
image.brief: Dùng lại hình `q5_mimosa`.
image.alt.en: Tiny leaves on a branch
image.alt.vi: Lá li ti trên cành
feedback.en: Count the little parts. Are there many?
feedback.vi: Em đếm những phần nhỏ xíu. Có nhiều không?
> Thêm 18/11 lượt 2 (tester B2): bé gặp ảnh lá trinh nữ trên kệ trước câu q5, để đáp án q5 không còn là ảnh mới duy nhất giữa hai ảnh quen (Quy ước hình số 6). Nhãn theo tên gọi thống nhất "sensitive plant" · "trinh nữ" (`_topic.md`), cùng chữ với nhãn lựa chọn q5. Ảnh chụp, kệ vẫn toàn ảnh chụp.
> `feedback` sáu tới bảy từ EN, gợi chỗ cần nhìn (từ đầu tới cuối, hình dáng, to bản) hay việc cần làm (đếm), không chứa chữ của tên giỏ đúng ở EN lẫn VI ("long", "round", "tiny", "leaves", "lá", "dài", "tròn", "li ti"). Hai thẻ bàng có thể bị chạm sai khi giỏ "Long leaves" mở; thẻ trinh nữ khi giỏ "Long leaves" hay "Round leaves" mở. Thẻ lá ngô không bao giờ bị từ chối (giỏ đầu).
> `alt` thẻ lá ngô không có chữ "long" (tên giỏ); `alt` thẻ trinh nữ có chữ "tiny" từ trước (`alt` dùng chung với câu q5; VoiceOver đọc nhãn thẻ, không đọc `alt`, SK-054).

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format: `single_choice` (q1, q2, q3, q5; ba lựa chọn), `true_false` (q4 Sai, q6 Đúng).
> Hình câu `single_choice` là hàng rào tre trung tính. Câu nào cũng tự đủ nghĩa khi chỉ nghe.
> Không dùng `order_sequence`: so cỡ lá bằng ảnh không chắc (ảnh chụp gần không cho thấy cỡ thật; lá phượng cả cành có thể dài hơn lá bàng).

### q1
id: 6c39ca4d-5139-4921-a951-d80899fb51d6
format: single_choice
version: 1
dok: 1
> dựa trên ô Round leaves (câu chính "Indian almond leaves are wide and round."; hình lá bàng)
prompt.en: Which leaf is wide and round?
prompt.vi: Lá nào to, tròn bầu?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look at the edges of each leaf.
hint.vi: Em nhìn viền của từng chiếc lá nhé.
explanation_correct.en: Yes! These leaves are wide and round.
explanation_correct.vi: Đúng rồi! Những chiếc lá này rộng và tròn.
> version giữ 1 (SK-163 vòng 3): bỏ cách nói "edges curve round and wide"; cần clip.
explanation_wrong.en: The answer is the Indian almond leaves. They are round.
explanation_wrong.vi: Đáp án là lá bàng. Lá bàng tròn bầu.
> DOK 1: nhớ lại ô Round leaves, nhìn hình lá. Ba kiểu lá khác hẳn nhau (tròn bầu; xẻ nhiều dải; li ti).

#### option q1_coconut
correct: false
feedback.en: A coconut leaf splits into thin strips.
feedback.vi: Lá dừa xẻ thành nhiều lá nhỏ, mảnh.
label.en: coconut leaf
label.vi: lá dừa
image.brief: Dùng lại hình `explore_coconut_leaf`. Từ khoá tìm ảnh (EN): coconut palm frond
image.alt.en: A coconut leaf with many strips
image.alt.vi: Tàu lá dừa xẻ nhiều lá nhỏ

#### option q1_almond
correct: true
label.en: Indian almond leaves
label.vi: lá bàng
image.brief: Dùng lại hình `explore_alive` ở bài `sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song`. Từ khoá tìm ảnh (EN): Terminalia catappa green leaves branch
image.alt.en: Green leaves on a branch
image.alt.vi: Lá xanh trên cành cây

#### option q1_flame
correct: false
feedback.en: A flame tree leaf has tiny leaves.
feedback.vi: Lá phượng gồm nhiều lá li ti.
label.en: flame tree leaf
label.vi: lá phượng
image.brief: Dùng lại hình `explore_flame_leaf`. Từ khoá tìm ảnh (EN): Delonix regia leaves
image.alt.en: A leaf made of tiny leaves
image.alt.vi: Chiếc lá gồm nhiều lá li ti

### q2
id: e570fb0e-c11e-40d8-a3b6-23e422c24272
format: single_choice
version: 2
dok: 1
> dựa trên ô Long leaves (ý lá dài), áp sang cây chưa có trong bài (lúa)
prompt.en: Which plant has long, thin leaves?
prompt.vi: Cây nào có lá dài và hẹp?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for thin leaves like strings.
hint.vi: Em tìm lá dài, mảnh nhé.
explanation_correct.en: Yes! Rice leaves are long and thin.
explanation_correct.vi: Đúng rồi! Lá lúa dài và hẹp.
explanation_wrong.en: The answer is the rice. Its leaves are thin.
explanation_wrong.vi: Đáp án là cây lúa. Lá lúa dài và hẹp.
> DOK 1: nhận ra hình lá ở cây chưa có trong bài.

#### option q2_mustard
correct: false
feedback.en: These leaves are wide, not thin.
feedback.vi: Những lá này rộng, không hẹp.
label.en: mustard greens
label.vi: cải bẹ
image.brief: Dùng lại hình `w1_mustard`.
image.alt.en: Fresh mustard greens
image.alt.vi: Bó cải xanh tươi

#### option q2_rice
correct: true
label.en: rice
label.vi: cây lúa
image.brief: Dùng lại hình `tray_rice` ở bài `sinh-vat-song-o-dau/noi-song-cua-cay`.
image.alt.en: Young rice in a wet field
image.alt.vi: Lúa non trên ruộng nước

#### option q2_seedling
correct: false
feedback.en: Seedling leaves are very short.
feedback.vi: Lá cây mầm rất ngắn.
label.en: seedling
label.vi: cây mầm
image.brief: Dùng lại hình `q5_seedlings` ở bài `sinh-vat-song-o-dau/vat-song-hay-khong-song`.
image.alt.en: Tiny first leaves in the soil
image.alt.vi: Lá non bé xíu trên đất

### q3
id: ceb08dc7-94b8-4af8-b22d-10dc55c5510e
format: single_choice
version: 2
dok: 1
> dựa trên ô Long leaves (câu chính "A banana leaf has a long, wide shape."; hình tàu lá chuối)
prompt.en: Which leaf is the longest?
prompt.vi: Chiếc lá nào dài nhất?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for one very big leaf.
hint.vi: Em tìm một chiếc lá thật to nhé.
explanation_correct.en: Yes! A banana leaf is long and wide.
explanation_correct.vi: Đúng rồi! Lá chuối dài và rộng.
explanation_wrong.en: The answer is the banana leaf. It is huge.
explanation_wrong.vi: Đáp án là lá chuối. Lá chuối rất to.
> DOK 1: nhớ lại ô Long leaves, so ba hình lá.

#### option q3_almond
correct: false
feedback.en: These leaves are round, not long.
feedback.vi: Những lá này tròn, không dài.
label.en: Indian almond leaves
label.vi: lá bàng
image.brief: Dùng lại hình `q1_almond`.
image.alt.en: Green leaves on a branch
image.alt.vi: Lá xanh trên cành cây

#### option q3_banana
correct: true
label.en: banana leaf
label.vi: lá chuối
image.brief: Dùng lại hình `explore_banana_leaf`.
image.alt.en: A banana leaf
image.alt.vi: Tàu lá chuối

#### option q3_flame
correct: false
feedback.en: Its little leaves are tiny.
feedback.vi: Lá nhỏ của nó bé li ti.
label.en: flame tree leaf
label.vi: lá phượng
image.brief: Dùng lại hình `q1_flame`.
image.alt.en: A leaf made of tiny leaves
image.alt.vi: Chiếc lá gồm nhiều lá li ti

### q4
id: a85b0b44-be57-402a-86b7-788389560a94
format: true_false
version: 2
dok: 2
> dựa trên ô Round leaves (câu chính lá bàng to, tròn; thẻ giỏ Round, Many strips) và ô Many strips (lá dừa xẻ nhiều dải)
prompt.en: This leaf is from a coconut palm.
prompt.vi: Chiếc lá này là lá dừa.
image.brief: Dùng lại hình `almond_card` ở bài `sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song`. Từ khoá tìm ảnh (EN): Terminalia catappa red leaves
image.alt.en: Red leaves on a branch
image.alt.vi: Lá đỏ trên cành
answer: false
hint.en: Look at the leaf's shape, not colour.
hint.vi: Em nhìn hình dáng lá, đừng nhìn màu nhé.
explanation_correct.en: This leaf is wide and round.
explanation_correct.vi: Chiếc lá này to và tròn bầu.
explanation_wrong.en: This is false. It is an Indian almond leaf.
explanation_wrong.vi: Câu này sai. Đây là lá bàng.
feedback_true.en: This leaf is one wide, round piece.
feedback_true.vi: Chiếc lá này là một mảnh to, tròn bầu.
> DOK 2: nhìn hình lá để biết tên cây (ý chính ba), với một ảnh lá khác màu ô Học (lá bàng đỏ, không phải lá bàng xanh): bé phải dựa vào hình dáng, không dựa vào màu. Câu "This leaf" dựa vào hình câu `true_false` (luôn hiện ở Explorer).
> `alt` riêng ở chỗ này (`alt` gốc "Red leaves on an Indian almond tree" nói sẵn đáp án). Ảnh, key, `brief` giữ như hình gốc.

### q5
id: d81864e1-854c-40aa-af72-5c38eeb119ec
format: single_choice
version: 1
dok: 2
> dựa trên ô Tiny leaves (câu chính lá phượng gồm nhiều lá li ti) và thẻ Chơi lá trinh nữ (cùng nhiều lá nhỏ)
prompt.en: Which leaves look like flame tree leaves?
prompt.vi: Lá nào trông giống lá phượng?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for many tiny leaves in rows.
hint.vi: Em tìm lá có nhiều lá nhỏ xếp hàng nhé.
explanation_correct.en: Yes! Sensitive plant leaves are tiny, too.
explanation_correct.vi: Đúng rồi! Lá trinh nữ cũng li ti.
explanation_wrong.en: The answer is the sensitive plant leaves. They are tiny.
explanation_wrong.vi: Đáp án là lá trinh nữ. Lá trinh nữ li ti.
> DOK 2: so sánh hình lá trinh nữ với lá phượng, áp ô Tiny leaves (trinh nữ gặp ở *Sinh vật sống ở đâu?* bài 2 vì lá cụp; ảnh lá chụp gần bé thấy ở kệ Chơi bài này, món `tray_mimosa`). Hai lựa chọn sai là lá bé vừa học (to, dài; tròn).
> [CẦN KIỂM] Trinh nữ có lá kép gồm nhiều lá chét nhỏ li ti, giống lá phượng về hình.

#### option q5_banana
correct: false
feedback.en: A banana leaf is one big leaf.
feedback.vi: Lá chuối là một chiếc lá to.
label.en: banana leaf
label.vi: lá chuối
image.brief: Dùng lại hình `explore_banana_leaf`. Từ khoá tìm ảnh (EN): banana leaf
image.alt.en: A big, long banana leaf
image.alt.vi: Tàu lá chuối to và dài

#### option q5_mimosa
correct: true
label.en: sensitive plant leaves
label.vi: lá trinh nữ
image.brief: [ảnh] Lá trinh nữ chụp gần: nhiều lá li ti xếp hai hàng trên cuống, không hoa, không chữ; ảnh ngang (thẻ 5:2). Từ khoá tìm ảnh (EN): Mimosa pudica leaves close up
image.alt.en: Tiny leaves on a branch
image.alt.vi: Lá li ti trên cành
> Sửa 18/11 theo rà chữ tester N5: nhãn gọi tên lá (như hai lựa chọn kia), `alt` nói về lá, không nói hoa.
> Sửa 18/11 (SK-051 quyết định 16): ảnh riêng nét hơn ("Mimosa pudica leaves close up", CC0), không cắt từ `explore_sensitive` nữa (bản cắt quá nhỏ, mờ trên thẻ 5:2). Hình gốc của bài: kệ Chơi `tray_mimosa` dùng lại (lượt 2). Ảnh vuông cho món Chơi, thẻ 5:2 cho câu này.
> Sửa 18/11 lượt 2 (tester B2): bé đã gặp ảnh này ở kệ Chơi (`tray_mimosa`, nhóm Tiny leaves), nên đáp án không còn là ảnh mới duy nhất. Câu vẫn DOK 2: bé so hình lá trinh nữ với lá phượng (hai món cùng nhóm li ti), không chỉ nhớ nhãn.

#### option q5_almond
correct: false
feedback.en: Indian almond leaves are wide and round.
feedback.vi: Lá bàng to, tròn bầu.
label.en: Indian almond leaves
label.vi: lá bàng
image.brief: [ảnh] Ảnh thật khác `explore_alive`: lá bàng to, tròn bầu, xanh, chụp gần, không người, không chữ ("Terminalia catappa near Calibishie (1)", CC BY 4.0). Từ khoá tìm ảnh (EN): Terminalia catappa leaves
image.alt.en: Green leaves on a branch
image.alt.vi: Lá xanh trên cành cây

### q6
id: 4cadca00-6705-4efd-89a7-4dcdc79c8853
format: true_false
version: 2
dok: 2
misconception: all_leaves_look_same
> dựa trên ô Long leaves, Round leaves, Many strips, Tiny leaves (lá chuối dài, lá bàng tròn, lá dừa xẻ dải, lá phượng li ti; thấy ở bốn hình)
prompt.en: These long strips are part of a leaf.
prompt.vi: Những dải dài này là một phần của chiếc lá.
image.brief: Dùng lại hình `explore_coconut_leaf`.
image.alt.en: A coconut leaf with many strips
image.alt.vi: Tàu lá dừa xẻ nhiều lá nhỏ
answer: true
hint.en: Look where the strips join together.
hint.vi: Em nhìn chỗ các dải nối vào nhau nhé.
explanation_correct.en: Yes! One coconut leaf splits into strips.
explanation_correct.vi: Đúng rồi! Một tàu lá dừa xẻ nhiều dải.
explanation_wrong.en: This is true. Coconut leaves have strips.
explanation_wrong.vi: Câu này đúng. Lá dừa xẻ thành nhiều dải.
feedback_false.en: All these strips make one big leaf.
feedback_false.vi: Các dải này hợp thành một tàu lá to.
> Câu misconception (`all_leaves_look_same`), DOK 2: bé quen nghĩ chiếc lá nào cũng là một phiến xanh liền, dễ cho các dải dài không phải là lá và chạm Sai. Câu chỉ kiểm một việc: lá dừa có hình khác hẳn vẫn là lá. Hình là tàu lá dừa (ô Many strips).

## Từ vựng

### leaf
id: d9e9735d-d3b6-445f-8271-997e62a49e43
tier: core
term.en: leaf
term.vi: chiếc lá
example.en: Each plant has its own leaf shape.
example.vi: Mỗi loài cây có hình lá riêng.
image.brief: Dùng lại hình `explore_alive` ở bài `sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song`. Từ khoá tìm ảnh (EN): Terminalia catappa green leaves branch
image.alt.en: Green leaves on a branch
image.alt.vi: Lá xanh trên cành cây
> Trùng có chủ ý với từ `extra` `leaf` của *Sinh vật sống ở đâu?* bài 3 (`sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song`, cùng ảnh); ở bài này nâng lên `core`. App không gộp thẻ theo chữ.

### shape
id: 320d99c0-cfb0-48ec-902c-3a1c0de4f6d5
tier: core
term.en: shape
term.vi: hình dáng
example.en: A coconut leaf has a long shape.
example.vi: Lá dừa có hình dài.
image.brief: Dùng lại hình `explore_coconut_leaf`. Từ khoá tìm ảnh (EN): coconut palm frond
image.alt.en: A coconut leaf with many strips
image.alt.vi: Tàu lá dừa xẻ nhiều lá nhỏ

### long
id: 7fa9f7a8-3a6c-4198-abaf-3c985e1363d4
tier: extra
term.en: long
term.vi: dài
example.en: A banana leaf is very long.
example.vi: Lá chuối rất dài.
image.brief: Dùng lại hình `explore_banana_leaf`. Từ khoá tìm ảnh (EN): banana leaf
image.alt.en: A big, long banana leaf
image.alt.vi: Tàu lá chuối to và dài

### round
id: cbb07205-a0df-4b24-a59e-5c0ab73a84ed
tier: extra
term.en: round
term.vi: tròn
example.en: An Indian almond leaf is round.
example.vi: Lá bàng có hình tròn bầu.
image.brief: Dùng lại hình `explore_alive` ở bài `sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song`. Từ khoá tìm ảnh (EN): Terminalia catappa green leaves branch
image.alt.en: Green leaves on a branch
image.alt.vi: Lá xanh trên cành cây
> Ticket gợi ý `big`, `small`; đổi thành `long`, `round` cho khớp nhãn nhóm phần Chơi.

## Thưởng

### coconut_card
id: 41f043a5-650f-4353-995c-f9cba7804c23
set: plants
rarity: common
name.en: Coconut palm
name.vi: Cây dừa
tag.en: Long leaves in the wind
tag.vi: Lá dài đung đưa trong gió
fact.en: Its leaves can be longer than a bed.
fact.vi: Tàu lá dừa có thể dài hơn cái giường.
image.brief: Dùng lại hình `explore_coconut_leaf`. Từ khoá tìm ảnh (EN): coconut palm frond
image.alt.en: A coconut leaf with many strips
image.alt.vi: Tàu lá dừa xẻ nhiều lá nhỏ
> [CẦN KIỂM] Tàu lá dừa dài khoảng bốn tới sáu mét (dài hơn một cái giường); tên gọi "coconut palm", không "coconut tree" (SK-051).

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q2, q3, q6, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** toàn ảnh chụp thật. Lá chụp gần, rõ hình; không người, không chữ.
- **Ảnh mới, hình gốc của cả chủ đề (giữ đúng key, `alt`, truy vấn đầu ở `_topic.md`):** tàu lá chuối (`explore_banana_leaf`), tàu lá dừa (`explore_coconut_leaf`), lá phượng chụp gần (`explore_flame_leaf`).
- **Ảnh mới chỉ dùng ở bài này:** lá trinh nữ chụp gần (`q5_mimosa`; ứng viên "Mimosa pudica leaves close up", NonNerd, CC0; kiểm CC0 và loài ở trang gốc, không hoa nổi bật, cắt 5:2 cho q5, vuông cho món Chơi `tray_mimosa`). Từ 18/11 không cắt từ `explore_sensitive` nữa (SK-051 quyết định 16). Lượt 2: thêm mục chọn ảnh `tray_mimosa` `same_as q5_mimosa` (designer).
- **Ảnh dùng lại:** bài 3 `explore_tree` (w2); bài 5 `explore_eat_roots`, `q3_mustard` (w1); *Sinh vật sống ở đâu?* bài 3 `explore_alive` (ô Round leaves, món Chơi, q1, q5, q6, từ `leaf`, `round`), `almond_card` (món Chơi, q4); *Cơ thể của em* bài 6 `tray_green_mango` (món Chơi); *Gọi tên và nhóm động vật* bài 1 `w1` (hàng rào tre), `w1_lotus` (món Chơi).
- **Ảnh q2, q3 (SK-193):** q2 dùng lại cải bẹ `w1_mustard`, cây mầm `q5_seedlings` (*Sinh vật sống ở đâu?* bài một), lúa; q3 dùng lại lá bàng, lá chuối, lá phượng `q1_flame`. Hoa sen, hoa bí, rêu không còn trong Quiz.
- **`alt` riêng:** q4 dùng `almond_card` với `alt` "Red leaves on a branch" · "Lá đỏ trên cành".
- **Ảnh khó:** lá phượng đúng loài *Delonix regia*, thấy rõ lá li ti, không bị hoa đỏ che; tàu lá dừa thấy rõ các dải lá trên nền trời; lá chuối thấy gần hết chiếc lá. Ba ảnh lá mới nên cùng kiểu chụp gần để so hình.
- **Màu:** Học: lá dài `cham`, lá tròn `vang_hoe`, lá xẻ nhỏ `nau_dat`, lá li ti `gi_dong`. Giỏ: lá dài `cham`, lá tròn `vang_hoe`, lá li ti `gi_dong` (nhóm `limit` `do_son` cũ đã bỏ).
- **Màn giỏ (SK-071 bước 2, 29/11):** giỏ "Long leaves" là lá chuối `explore_banana_leaf` (thẻ cũ thành ảnh giỏ, cùng ảnh, cùng crop; thẻ: lá ngô, ảnh mới); giỏ "Round leaves" là lá sen tròn (**ảnh mới** `tray_round`; thẻ: lá bàng xanh, lá bàng đỏ); giỏ "Tiny leaves" là lá phượng `explore_flame_leaf` (thẻ cũ thành ảnh giỏ; thẻ: lá trinh nữ). Ảnh giỏ khung vuông. Bỏ thẻ hoa sen (`w1_lotus`, gốc ở *Gọi tên và nhóm động vật*), quả xoài xanh (`tray_green_mango`, gốc ở *Cơ thể của em*). Dòng "Ảnh dùng lại" ở trên là trước SK-071.
- **Ảnh mới (hai):** lá sen tròn (`tray_round`, ảnh giỏ; không hoa, không ếch), cây ngô thấy rõ lá dài, hẹp (`tray_corn`, thẻ; không bắp to chiếm khung). Ảnh thật miễn phí cho phép thương mại, không AI. Kệ thẻ vẫn toàn ảnh chụp.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; chốt sau khi phiên chính chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `explore_banana_leaf` lá chuối | ô Học, giỏ "Long leaves", q3, q5, từ `long` | 5 (từ trước, thẻ cũ thành giỏ; SK-077) |
  | `explore_flame_leaf` lá phượng | ô Học, giỏ "Tiny leaves", q1, q2 | 4 (từ trước, thẻ cũ thành giỏ; SK-077) |
  | `dang-song-da-chet-chua-tung-song/explore_alive` lá bàng | ô Học, thẻ, q1, q5, q6, từ `leaf`, từ `round` | 7 (từ trước; SK-077) |
  | `dang-song-da-chet-chua-tung-song/almond_card` lá bàng đỏ | thẻ, q4 | 2 |
  | `q5_mimosa` lá trinh nữ | thẻ, q5 | 2 |
  | `tray_round` lá sen (mới) | giỏ "Round leaves" | 1 |
  | `tray_corn` lá ngô (mới) | thẻ | 1 |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (leaf, shape). Chơi `sort_into_groups` (SK-071 bước 2): ba giỏ (`tray_long`, `tray_round`, `tray_tiny`, theo thứ tự mở), bốn thẻ, không món bẫy. Khởi động `single_choice` (w1, hai lựa chọn), `true_false` (w2 Đúng). Quiz (SK-193) `single_choice` (q1, q2, q3, q5; ba lựa chọn), `true_false` (q4 Sai, q6 Đúng). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`all_leaves_look_same`). Không có `labels` ở câu `true_false`.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Long leaves" mở; chạm Lá bàng → thẻ về kệ, đọc `feedback` ("Is it wide, like a hand fan?"); chạm Lá ngô → giỏ đóng, giỏ "Round leaves" mở; chạm Lá trinh nữ → về kệ, đọc `feedback` ("Count the little parts. Are there many?"); chạm Lá bàng, Lá bàng đỏ → giỏ đóng, giỏ "Tiny leaves" mở; chạm Lá trinh nữ → `done` và mũi tên sang Quiz.
- **Khay cũ (lịch sử, `fill_no_limit`, SK-072):** ba nhóm `required`, nhóm `limit` Not a leaf, bảy món; ví dụ kiểm cũ không còn dùng.
- **Khoá Chơi đổi 29/11 (SK-071 bước 2):** thẻ `tray_banana_leaf` thành ảnh giỏ `tray_long`, thẻ `tray_flame` thành ảnh giỏ `tray_tiny` (cùng ảnh); bỏ `tray_lotus`, `tray_mango`; thêm thẻ `tray_corn` (ảnh mới); `tray_round` có ảnh mới (lá sen).
- **Khởi động trỏ:** w1 → `cay-quanh-em/rau-qua-ta-an-la-phan-nao-cua-cay` (bài 5 phải có id trước), w2 → `cay-quanh-em/cay-to-re-than-canh-la` (bài 3).
- **Từ EN có thể ngoài Starters/Movers:** shape, round, wide, strips, coconut palm, banana leaf, Indian almond, flame tree, feather, sway, sensitive plant, mustard greens.
