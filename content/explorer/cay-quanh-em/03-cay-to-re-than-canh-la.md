---
id: cabbfa16-cfc0-4755-ae13-5a1841e78145
topic: cay-quanh-em
slug: cay-to-re-than-canh-la
order: 3
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Parts of a tree
vi: Cây to: rễ, thân, cành, lá
> Giữ đúng tên ở `content/syllabus.json` (key `identifying-plants-and-their-basic-parts`, bài số ba). Tên VI có dấu hai chấm: nghe thử giọng VI đọc tên bài.

## Mục tiêu
en: I can name the parts of a tree.
vi: Em gọi tên được các bộ phận của cây to.
> Trạng thái: **nháp do AI soạn, chưa duyệt.** Soi Explorer lô E3 (SK-163, content-editor W, 11/12): sửa tại chỗ (tự chấm, câu hỏi trục, dòng `>` cho mọi câu, hint q4). Ticket gốc SK-051 (18/11/2026). Mọi dòng `id:` để trống; chạy `ids` sau bài 2 (câu w1 trỏ bài 2).
> Sườn: Oak Y1 L2 `structure-of-a-tree` (`docs/oak/identifying-plants-and-their-basic-parts.md`). Bỏ phần in vỏ cây bằng bút sáp và đi xem cây ngoài trời; thay bằng ảnh. Câu "hình cây thiếu rễ, chọn phần thiếu" của sườn không làm được vì app ẩn hình câu hỏi khi mọi lựa chọn có hình (SK-043); thay bằng câu q1 và câu q4 (`_topic.md` mục Lệch).
> Sửa `trees_not_plants` ở ý chính một, ô Học A tree is a plant và câu q6 (gắn key).
> Hình chính là cây bàng, không phải cây đa (rễ phụ thòng xuống dễ làm bé nghĩ rễ không ở dưới đất). Không gọi cây chuối là cây to.

## Ý chính
1.en: A tree is a big plant, too.
1.vi: Cây to cũng là thực vật.
2.en: Roots hide under the ground.
2.vi: Rễ cây nằm dưới đất.
3.en: The trunk holds up the branches and leaves.
3.vi: Thân cây đỡ cành và lá.
> K1–K16 (SK-163, 11/12): K1 Đạt (ô đầu cây bàng cả cây); K2 Đạt; K3 Đạt (tên thấy được root, trunk, branch, bark đi cùng hình); K4 Đạt; K5 Đạt (mạch từ cả cây xuống rễ, thân, cành và lá); K6 Đạt (ô nhiều nhất 13 từ); K7 Đạt; K8–K9 Đạt (ý 3 trùng nguyên câu chính ô Trunk nên ghép ô đó, không ghép ô Branches); K10 thêm dòng `>`; K11 Đạt; K12 sửa hint q4 (không nói tên thẻ cuối); K13 Đạt; K14 ≤ 2 (tree, plant đã học; bộ phận cây là tên thấy được); K15 Đạt; K16 Đạt.
> version giữ 1 (SK-163): chỉ đổi lời (hint q4; vòng 2: ý chính 1 thêm "big" để tên thuật ngữ không mở vị ngữ; `fact` thẻ kapok "bloom" thành "open"); đáp án, lựa chọn, điều được hỏi không đổi.
> Từ ý xếp nhóm (cây to là thực vật) xuống từng bộ phận, theo thứ tự từ dưới lên: rễ, thân, cành và lá. Ý một đặt trước vì là misconception của bài.

## Khởi động

> Hai câu. w1 ôn bài 2 (bài trước): thiếu ánh sáng, lá vàng nhợt. w2 ôn *Sinh vật sống ở đâu?* bài 6 (mốc dài; ô On a tree trunk), nối sang chữ "thân cây" hôm nay.

### w1
id: bdb1663c-6ce7-4a0b-b06a-542c5dfbf4ad
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-quanh-em/cay-can-gi-de-lon
> ôn bài cay-quanh-em/cay-can-gi-de-lon, ô No light (câu chính "leaves turn pale", hình giá đỗ trắng)
prompt.en: Bean sprouts grow green in the dark.
prompt.vi: Giá đỗ ủ trong tối có màu xanh lá.
image.brief: Dùng lại hình `explore_dark` ở bài `cay-quanh-em/cay-can-gi-de-lon`. Từ khoá tìm ảnh (EN): bean sprouts
image.alt.en: A handful of bean sprouts
image.alt.vi: Một nắm giá đỗ
answer: false
hint.en: Look at the colour of the stems.
hint.vi: Em nhìn màu của thân giá nhé.
explanation_correct.en: With no light, bean sprouts stay pale.
explanation_correct.vi: Thiếu ánh sáng, giá đỗ có màu trắng nhợt.
explanation_wrong.en: This is false. They grow white and pale.
explanation_wrong.vi: Câu này sai. Giá đỗ trắng và nhợt.
feedback_true.en: These stems are white, not green.
feedback_true.vi: Thân giá màu trắng, không có màu xanh.
> `alt` riêng ở chỗ này (`alt` gốc "White bean sprouts" nói sẵn đáp án). Ảnh, key, `brief` giữ như hình gốc.

### w2
id: f4581b29-7f17-4ba4-a0b4-29c1ee4eaa42
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: sinh-vat-song-o-dau/nhung-noi-song-nho-xiu
> ôn bài sinh-vat-song-o-dau/nhung-noi-song-nho-xiu, ô On a tree trunk (kiến bò trên thân cây)
prompt.en: Ants can live on a tree trunk.
prompt.vi: Kiến có thể sống trên thân cây.
image.brief: Dùng lại hình `explore_trunk` ở bài `sinh-vat-song-o-dau/nhung-noi-song-nho-xiu`. Từ khoá tìm ảnh (EN): ants trail on tree bark
image.alt.en: Ants on a tree trunk
image.alt.vi: Kiến bò trên thân cây
answer: true
hint.en: Look closely at the bark.
hint.vi: Em nhìn kỹ vỏ cây nhé.
explanation_correct.en: Yes! Beetles hide under the bark, too.
explanation_correct.vi: Đúng rồi! Bọ cánh cứng cũng trốn dưới vỏ cây.
explanation_wrong.en: This is true. Ants walk up and down trunks.
explanation_wrong.vi: Câu này đúng. Kiến bò lên bò xuống thân cây.
feedback_false.en: A tree trunk is a home for ants.
feedback_false.vi: Thân cây là nơi sống của kiến.
> Câu viết lại câu chính ô `explore_trunk` của bài nguồn ("Ants walk up and down tree trunks."), không chép. `explanation_correct` dùng lại ý ví dụ hai ô đó (từ SK-070 lô 1 app không đọc ví dụ này; giải thích bé nghe sau khi chọn nên vẫn dạy được ý mới).

## Học

> Câu hỏi trục: Cây to có những bộ phận nào, mỗi bộ phận ở đâu? (ô cuối "Branches and leaves" và các ô rễ, thân trả lời)
> Bốn ô: cây to là thực vật (cây bàng cả cây), rễ, thân cây, cành và lá. Đi từ cả cây tới từng bộ phận, từ dưới lên.
> Ví dụ ba ô Roots là lời dặn rửa tay sau khi sờ đất (một lần trong chủ đề, SK-051). Ví dụ một ô Branches and leaves là câu duy nhất trong chủ đề về "lá làm thức ăn" (SK-051 cho phép một câu, không giải thích).
> SK-070 lô 3 (26/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Lời dặn rửa tay (SK-051 tiêu chí An toàn bắt buộc) chuyển vào `fact` ô Roots, nói kèm lý do (Quyết định 29; câu an toàn duy nhất của bài). Câu "lá làm thức ăn" chuyển vào `fact` ô Branches and leaves (vẫn là câu duy nhất của chủ đề, không giải thích). Ý câu q2 ("vỏ cây bọc thân", ví dụ một ô Trunk) nay ở `fact` ô Trunk; ý câu q3 ("cành mọc ra từ thân", ví dụ ba ô Trunk) dựa vào câu chính ô Trunk và ảnh thân cây có cành toả ra. Bảng hệ quả ở SK-070 mục "Content-editor lô 3".

### explore
id: b8a12afa-d090-40e3-8fe4-a13ccec939f1
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_tree
label.en: A tree is a plant
label.vi: Cây to là thực vật
color: gi_dong
sentence.en: A tree is a plant, too.
sentence.vi: Cây to cũng là thực vật.
fact.en: Indian almond branches grow out like steps.
fact.vi: Cành bàng mọc toả ra như những bậc thang.
> Đã kiểm SK-111 (NParks Singapore, UF IFAS) Cây bàng (*Terminalia catappa*) có cành mọc ngang thành từng tầng (tán hình tháp, như bậc thang). Nguồn (đã mở 26/11): National Parks Board Singapore, Flora & Fauna Web, "Terminalia catappa", https://www.nparks.gov.sg/florafaunaweb/flora/3/1/3181 ("Plant Shape Tiered" · "It is a pagoda-shaped tree"); University of Florida IFAS, Center for Aquatic and Invasive Plants, "Terminalia catappa", https://plant-directory.ifas.ufl.edu/plant-directory/terminalia-catappa/ ("Branches conspicuously whorled and horizontally tiered, spreading to 10 m.").
> K1, K3: `explore_tree` cho thấy cả cây bàng ở bãi biển với gốc, thân, cành toả ngang; câu chính xếp cây to vào thực vật khi bé đang nhìn một cây thật.
> Luật 7 (sửa 27/11, SK-070 lô 4, "Designer lô 4"): khung ảnh (cây bàng đứng riêng trên bãi biển Anse de Nogent) thấy cành toả ngang thành một tán rộng, không thấy tầng; câu không trái ảnh. Giữ câu (PM, "Nghiệm thu PM lô 3" mục 3). Nếu PM muốn câu khớp hẳn ảnh: câu thay "Indian almond trees often grow near the sea." (cần nguồn mới). `fact` không nói mệnh đề sửa của câu q6 (`trees_not_plants`, Quyết định 26). Không trùng `fact` thẻ cây gạo (cành trơ lá).
image.brief: [ảnh] Cả một cây bàng to đứng riêng ở sân trường, công viên hay ven đường, thấy gốc, thân, các cành toả ngang thành tầng và tán lá to; chụp từ xa vừa, trời sáng; không trẻ em nhìn rõ mặt, không biển, không chữ. Không dùng cây đa. Ảnh ngang (khung vuông ô Học, thẻ ba lựa chọn 5:2 câu q5, khung 4:3 câu q6, thẻ từ 2:1). Hình gốc của cả chủ đề (bài 6 câu w2 dùng lại). Từ khoá tìm ảnh (EN): Terminalia catappa tree; Indian almond tree whole; tropical almond tree
image.alt.en: An Indian almond tree
image.alt.vi: Cây bàng
examples.1.en: it is alive and it grows
examples.1.vi: cây sống và lớn lên
examples.2.en: Indian almond trees in the schoolyard
examples.2.vi: cây bàng ở sân trường
examples.3.en: it has roots, a trunk, branches and leaves
examples.3.vi: cây có rễ, thân, cành và lá
> Ô sửa `trees_not_plants`: câu chính là đúng câu `correction` ở `_topic.md`. Ví dụ ba giới thiệu bốn bộ phận của ba ô sau.
> [CẦN KIỂM] Cây bàng quen ở sân trường cả ba miền; cành bàng mọc ngang thành tầng.

#### group explore_roots
label.en: Roots
label.vi: Rễ
color: nau_dat
sentence.en: Roots hide under the ground.
sentence.vi: Rễ cây nằm dưới đất.
fact.en: Soil can have germs, so wash your hands.
fact.vi: Trong đất có thể có vi trùng, nên em nhớ rửa tay.
> [CẦN KIỂM] Đất có thể có vi trùng; rửa tay sau khi làm vườn, sờ đất. Nguồn (đã mở 26/11): Centers for Disease Control and Prevention, "Preventing Giardia", https://www.cdc.gov/giardia/prevention/index.html ("Giardia germs can be in soil, so wash your hands after activities like gardening, landscaping, or field work."); Penn State Extension, "Home Garden Food Safety: Protecting Produce from Contamination", https://extension.psu.edu/home-garden-food-safety-protecting-produce-from-contamination ("Hands should be washed … after working with compost, manure, or soil."). SK-111 giữ cờ: dòng an toàn; nguồn CDC, Penn State đỡ đúng câu, chờ người kiểm.
> Lời dặn an toàn bắt buộc của chủ đề (SK-051 tiêu chí "có lời rửa tay sau khi sờ đất, một lần trong chủ đề"), trước ở ví dụ ba; nói kèm lý do (Quyết định 22, 29). Câu an toàn duy nhất của bài. Không rủ bé đào đất. Không trùng câu chính, câu ví dụ từ vựng.
image.brief: [ảnh] Gốc một cây to có vài rễ to trồi lên mặt đất rồi chui xuống đất, toả ra quanh gốc; chụp thấp, thấy gốc thân và mặt đất; không phải cây đa có rễ phụ thòng từ cành, không người, không chữ. Ảnh ngang (khung vuông ô Học, món Chơi, thẻ `order_sequence`, thẻ ba lựa chọn 5:2). Hình gốc của cả chủ đề (bài 4 câu q5, bài 7 câu w2 dùng lại). Từ khoá tìm ảnh (EN): tree roots exposed; surface roots tree base; tree roots ground
image.alt.en: Big roots at the bottom of a tree
image.alt.vi: Rễ to ở gốc cây
examples.1.en: roots hold the tree up
examples.1.vi: rễ giữ cho cây đứng vững
examples.2.en: they spread out wide
examples.2.vi: rễ toả rộng ra xung quanh
examples.3.en: wash your hands after touching soil
examples.3.vi: sờ đất xong, em rửa tay nhé
> `alt` không có chữ "under", "ground" (ảnh là đáp án câu q1). Ảnh thấy một phần rễ trồi lên; câu chính vẫn nói rễ nằm dưới đất (phần lớn rễ). Không nói "rễ hút nước" (ranh giới SK-051).
> [CẦN KIỂM] Rễ giữ cây đứng vững và toả rộng dưới đất; phần lớn rễ cây to nằm dưới đất, đôi khi rễ to trồi lên ở gốc.

#### group explore_tree_trunk
label.en: Trunk
label.vi: Thân cây
color: vang_hoe
sentence.en: The trunk holds up the branches and leaves.
sentence.vi: Thân cây đỡ cành và lá.
fact.en: Bark is like a tree's skin.
fact.vi: Lớp vỏ cây giống như làn da của cây.
> Đã kiểm SK-111 (WSU Ask Dr. Universe, Arbor Day Foundation) Vỏ cây là lớp ngoài bọc và bảo vệ thân cây (thường được so với da). Nguồn (đã mở 26/11): Washington State University, Ask Dr. Universe, "Why do trees have bark?", https://askdruniverse.wsu.edu/2024/10/17/why-do-trees-have-bark/ ("Bark is like our skin," Adams said.); Arbor Day Foundation, "Anatomy of a Tree", https://www.arborday.org/tree-guide/anatomy-tree ("The outer bark is the tree's protection from the outside world.").
> Mang ý ví dụ một ("bark covers the trunk"; câu q2, DOK 1), thêm hình ảnh bất ngờ (như làn da). Câu chính tám từ nên `fact` sáu từ (chữ in mười bốn). Gần ý câu ví dụ từ `tree_trunk` ("Bark covers the tree trunk."), khác chữ; app không đọc câu ví dụ từ vựng. Hợp ảnh thân cây vỏ sần.
image.brief: [ảnh] Một thân cây to, thẳng, vỏ sần sùi màu nâu xám, chụp từ gốc nhìn lên thấy các cành to toả ra ở phía trên; không người, không vật treo trên thân, không chữ khắc, không chữ. Ảnh vuông hoặc ngang (khung vuông ô Học, món Chơi, thẻ `order_sequence`, thẻ ba lựa chọn 5:2, thẻ từ 2:1). Hình gốc của cả chủ đề (bài 4 câu w1 dùng lại). Từ khoá tìm ảnh (EN): tree trunk bark; thick tree trunk looking up; tree trunk branches
image.alt.en: A thick tree trunk
image.alt.vi: Thân cây to
examples.1.en: bark covers the trunk
examples.1.vi: vỏ cây bọc quanh thân
examples.2.en: a trunk is thick and strong
examples.2.vi: thân cây to và chắc
examples.3.en: branches grow out from the trunk
examples.3.vi: cành mọc ra từ thân cây
> Ví dụ một dạy trước câu q2, ví dụ ba dạy trước câu q3 (từ SK-070 lô 3: q2 dựa vào `fact` ô này, q3 vào câu chính và ảnh). "Trunk" ở bài này là thân cây (key từ vựng `tree_trunk`); vòi voi đã là từ `trunk` ở *Gọi tên và nhóm động vật* bài 5.

#### group explore_branches
label.en: Branches and leaves
label.vi: Cành và lá
color: cham
sentence.en: Branches hold leaves, flowers and fruit.
sentence.vi: Cành cây mang lá, hoa và quả.
fact.en: Leaves are like kitchens that make food.
fact.vi: Lá cây giống như căn bếp làm ra thức ăn.
> Đã kiểm SK-111 (Illinois Extension, ASU Ask A Biologist) Lá làm ra thức ăn cho cây (cách nói cho trẻ, không nói quang hợp). Nguồn (đã mở 26/11): University of Illinois Extension, The Great Plant Escape, https://web.extension.illinois.edu/gpe/case1/c1facts2c.html ("Leaves are the food making factories of green plants."); Arizona State University, Ask A Biologist, "Snacking on Sunlight", https://askabiologist.asu.edu/explore/snacking-sunlight ("Instead of going to the kitchen, … they get food using a process called photosynthesis."). Phụ: Oak National Academy, "The function of leaves", https://www.thenational.academy/teachers/programmes/science-primary-ks2/units/what-plants-do-and-what-they-need/lessons/the-function-of-leaves ("Plants make food in their leaves"). "Như căn bếp" là phép so sánh, ASU cũng so với nhà bếp.
> Mang ví dụ một ("leaves help the tree make food"), câu duy nhất của chủ đề về ý này (SK-051 cho phép một câu, không giải thích; không chữ "quang hợp", "diệp lục"). Hình so sánh "như căn bếp" là ẩn dụ dễ, không thêm khái niệm. Chung ba chữ với ví dụ một (leaves, make, food), đúng nửa, không quá nửa. Không câu hỏi nào cần ý này. Hợp ảnh cành xoài có lá.
image.brief: Dùng lại hình `mango_card` ở bài `thoi-tiet-va-cac-mua/mua-mua-va-mua-kho`. Từ khoá tìm ảnh (EN): mango tree fruit
image.alt.en: Mangoes on a tree
image.alt.vi: Những quả xoài trên cây
examples.1.en: leaves help the tree make food
examples.1.vi: lá giúp cây làm ra thức ăn
examples.2.en: leaves make cool shade
examples.2.vi: lá che bóng mát
examples.3.en: birds build nests in branches
examples.3.vi: chim làm tổ trên cành cây
> Ảnh chùm xoài trên cành, lá dài quanh chùm (hình của #5 bài 4): thấy cành mang lá và quả. Ví dụ một là câu "lá làm thức ăn" duy nhất của chủ đề, không giải thích, không nói "quang hợp" (ranh giới SK-051).
> [CẦN KIỂM] Cành mang lá, hoa, quả; "lá giúp cây làm ra thức ăn" là cách nói chấp nhận được với trẻ năm tới bảy tuổi.

### new_words
id: 9782f49a-e944-4c7a-b0c1-b2272874440d
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: tree, tree_trunk, branch

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): ba giỏ "Leaves" · "Lá" (lá bàng xanh, lá bàng đỏ), "Roots" · "Rễ" (rễ to ở gốc), "Trunk" · "Thân cây" (vỏ cây). Bốn thẻ, hai, một, một. Thẻ sai không vào giỏ; xếp hết bốn thẻ là xong.
> **Lấy lại ý SK-072 làm mất:** khay cũ cho chọn vỏ cây, thân cây, lá mà bỏ sót rễ; nay mỗi bộ phận là một giỏ, bé phải xếp đủ rễ, thân, lá (mục tiêu "name the parts of a tree", ý chính hai, ba). Theo luật: ba nhóm `required` thành ba giỏ.
> **Bỏ nhóm `limit` "Animals on trees"** (chim sẻ, con ve), theo SK-071 Quyết định 2: không phải ý chính. Ý "con vật đến chơi trên cây, không phải bộ phận của cây" không câu Quiz nào hỏi; không là ý chính (câu w2 có kiến trên thân cây, theo chiều "thân cây là nơi sống"). Không đề xuất câu mới. Hai khoá bỏ đều là "Dùng lại hình" (`tray_sparrow` gốc ở *Gọi tên và nhóm động vật* bài 2, `tray_cicada` gốc ở *Thời tiết và các mùa* bài 2); đã grep cả `content/`: không chỗ nào trỏ khoá của bài này.
> **Ảnh giỏ:** "Trunk" là ô Học `explore_tree_trunk` (thẻ cũ "Thick trunk" thành ảnh giỏ, số chỗ không đổi); thẻ còn lại là vỏ cây chụp cận: bé phải biết vỏ cây bọc thân (`fact` ô Trunk, câu q2). "Roots" là chùm rễ nhỏ của khóm cây vừa nhổ (E2 29/11 tối, xem dòng `>` ở giỏ; 29/11 chiều là rễ đước, trước nữa rễ cây bám bờ đất của Discoverer, cả hai trông giống thẻ rễ to); ô Học `explore_roots` của bài này giữ làm thẻ (ảnh quen từ ô Học, câu q1, q4). "Leaves" là lá phượng của bài 6 (`explore_flame_leaf`; ô Học "Branches and leaves" là chùm xoài `mango_card` đã ba chỗ, hai ảnh lá bàng là thẻ). Ảnh giỏ khác cây với mọi thẻ; cùng loại bộ phận vì tên giỏ chính là bộ phận (như cò với sếu ở *Nơi sống trên Trái Đất* bài 4).
> Thứ tự giỏ: "Leaves" trước (dễ thấy nhất), rồi "Roots", "Trunk" cuối. Thẻ rễ to có thấy gốc thân: giỏ "Roots" mở trước "Trunk" nên rễ vào giỏ đúng trước khi giỏ "Trunk" mở.
> Nhãn thẻ "Green leaves", "Red leaves", "Big roots" (VI "Lá bàng xanh", "Lá bàng đỏ", "Rễ to ở gốc") có chữ của tên giỏ: bài dạy gọi tên bộ phận, nên tên bộ phận là chữ bé cần nghe. Giữ; PM chọn nếu muốn bỏ (ví dụ "Indian almond, green" · "Bàng xanh"), như nhãn "Sandy beach" ở *Núi, sông và biển* bài 5.
> Khay cũ (lịch sử trước 29/11): ba nhóm Roots, Trunk, Leaves và nhóm `limit` Animals on trees (chim sẻ, con ve), bảy món, `fill_no_limit`.

### tray
id: 8749887f-df1e-4427-b2c3-9158708161da
type: sort_into_groups
version: 1
prompt.en: Put each part in its basket.
prompt.vi: Em xếp mỗi bộ phận vào đúng giỏ nhé.
messages.start.en: Look closely. Which part of a tree?
messages.start.vi: Em nhìn kỹ nhé. Đây là bộ phận nào của cây?
messages.done.en: Great! You found the parts of a tree.
messages.done.vi: Tuyệt! Em đã tìm ra các bộ phận của cây.
> `prompt` sáu từ, `start` bảy từ, `done` tám từ EN. `start` nói cách nghĩ, không nêu tên giỏ. `done` đúng với cả bộ thẻ. Lời `has_limited` cũ bỏ (khay SK-072).

#### group tray_leaves
label.en: Leaves
label.vi: Lá
color: gi_dong
image.brief: Dùng lại hình `explore_flame_leaf` ở bài `cay-quanh-em/la-cay-nhieu-hinh-nhieu-co`. Từ khoá tìm ảnh (EN): Delonix regia leaves
image.alt.en: A leaf made of tiny leaves
image.alt.vi: Chiếc lá gồm nhiều lá li ti

#### group tray_root
label.en: Roots
label.vi: Rễ
color: nau_dat
image.brief: Dùng lại hình `explore_roots` ở bài `da-va-dat/the-nao-la-dat-tot`. Từ khoá tìm ảnh (EN): plant roots in soil close up
image.alt.en: Plant roots spreading through soil
image.alt.vi: Rễ cây len trong đất
> **E2 29/11 tối (PM chốt sau E1 mục 5; tester SK-071 E1e mục 4):** rễ đước vẫn là rễ cây gỗ to, cong, trên mặt đất, trông gần thẻ "Big roots". Đổi sang **ảnh chụp có sẵn** chùm rễ nhỏ, mảnh, chằng chịt của một khóm cây vừa nhổ còn bám đất (Flickr "9: Uprooted plant ready to be plated", CC BY 2.0, fra-NCIS; mục `learn.explore.explore_roots` của Discoverer *Đá và đất* bài mười). Giỏ "Roots" vẫn phải là rễ (tên giỏ là bộ phận, như giỏ "Leaves" là một chiếc lá khác loài), nhưng nay khác loài, khác cỡ, khác dáng hẳn thẻ rễ to ở gốc cây. `same_as` không qua nhóm tuổi: designer **chép mục ảnh** đó sang `tray.tray_root`, crop vuông **chỉ lấy phần rễ** (không lấy lá, thân khóm cây, để khỏi lẫn giỏ "Leaves"). Không cần `tts` (nhãn giỏ giữ).
> *(Trước E2:)* rễ đước, `alt` "Mangrove roots in the mud" · "Rễ cây đước trên bùn".
> Sửa 29/11 chiều (tester "Lô nội dung 2" mục a): ảnh cũ rễ cây bám bờ đất trông giống thẻ "Big roots" (cùng là rễ cây to trên đất). Nay là rễ đước chằng chịt trên bùn (mục `tray.tray_mangrove` crop vuông ở `sinh-vat-song-o-dau/noi-song-cua-cay`, cùng ảnh ô Học `noi-song-cua-con-vat`): khác cây, khác dáng rễ (rễ cong như chân, đứng trên bùn), vẫn là rễ. `alt` riêng ở chỗ này nói "roots" vì tên giỏ là "Roots". Bé gặp ảnh này ở chủ đề số hai.

#### group tray_trunk
label.en: Trunk
label.vi: Thân cây
color: vang_hoe
image.brief: Dùng lại hình `explore_tree_trunk`. Từ khoá tìm ảnh (EN): tree trunk bark
image.alt.en: A thick tree trunk
image.alt.vi: Thân cây to
> Thẻ cũ `tray_big_trunk` thành ảnh giỏ (cùng ảnh, cùng crop vuông). Khoá giỏ giữ `tray_trunk` (khoá nhóm cũ).

#### item tray_green_leaves
label.en: Green leaves
label.vi: Lá bàng xanh
group: tray_leaves
image.brief: Dùng lại hình `explore_alive` ở bài `sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song`. Từ khoá tìm ảnh (EN): Terminalia catappa green leaves branch
image.alt.en: Green leaves on a branch
image.alt.vi: Lá xanh trên cành cây
feedback.en: Look up high. Where does it grow?
feedback.vi: Em nhìn lên cao. Nó mọc ở đâu?

#### item tray_roots
label.en: Big roots
label.vi: Rễ to ở gốc
group: tray_root
image.brief: Dùng lại hình `explore_roots`. Từ khoá tìm ảnh (EN): tree roots exposed
image.alt.en: Big roots at the bottom of a tree
image.alt.vi: Rễ to ở gốc cây
feedback.en: Look low, near the ground.
feedback.vi: Em nhìn xuống thấp, sát mặt đất nhé.

#### item tray_bark
label.en: Bark
label.vi: Vỏ cây
group: tray_trunk
image.brief: [ảnh] Cận cảnh vỏ một thân cây to, sần sùi, nứt thành từng mảng, kín khung, không thấy lá; không rêu phủ kín, không kiến hay côn trùng, không chữ khắc, không chữ. Ảnh vuông (món Chơi, khung 4:3 câu q2, thẻ từ 2:1). Từ khoá tìm ảnh (EN): tree bark close-up; rough tree bark texture
image.alt.en: Rough tree bark
image.alt.vi: Vỏ cây sần sùi
feedback.en: What does this bark wrap around?
feedback.vi: Lớp vỏ này bọc quanh cái gì nhỉ?

#### item tray_red_leaves
label.en: Red leaves
label.vi: Lá bàng đỏ
group: tray_leaves
image.brief: Dùng lại hình `almond_card` ở bài `sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song`. Từ khoá tìm ảnh (EN): Terminalia catappa red leaves
image.alt.en: Red leaves on an Indian almond tree
image.alt.vi: Lá bàng chuyển màu đỏ
feedback.en: Look at its shape, not its colour.
feedback.vi: Em nhìn hình dáng, đừng nhìn màu nhé.
> `feedback` năm tới bảy từ EN, gợi chỗ cần nhìn (cao, thấp, hình dáng) hay việc cần nghĩ (vỏ bọc quanh cái gì), không chứa chữ của tên giỏ đúng ở EN lẫn VI ("leaves", "lá"; "roots", "rễ"; "trunk", "thân", "cây"). Thẻ rễ có thể bị chạm sai khi giỏ "Leaves" mở; thẻ vỏ cây khi giỏ "Leaves" hay "Roots" mở. Hai thẻ lá không bao giờ bị từ chối (giỏ đầu).
> `tray_bark` là hình gốc của bài (câu q2, từ `bark` dùng lại): khoá giữ, vẫn là thẻ.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q2, q5; ba lựa chọn), `true_false` (q3 Đúng, q6 Sai), `order_sequence` (q4, ba thẻ).
> Hình câu `single_choice` và `order_sequence` là hàng rào tre trung tính. Câu nào cũng tự đủ nghĩa khi chỉ nghe.

### q1
id: 3527c27b-54a9-4e48-aacc-4dc28eefc0c5
format: single_choice
version: 1
dok: 1
> dựa trên ô Roots (câu chính "Roots hide under the ground.", hình rễ ở gốc cây)
prompt.en: Which part is under the ground?
prompt.vi: Bộ phận nào nằm dưới đất?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of digging in the soil.
hint.vi: Em nghĩ tới lúc đào đất nhé.
explanation_correct.en: Yes! Roots spread out under the soil.
explanation_correct.vi: Đúng rồi! Rễ toả rộng dưới đất.
explanation_wrong.en: The answer is the roots. They hide underground.
explanation_wrong.vi: Đáp án là rễ. Rễ nằm dưới đất.
> DOK 1: nhớ lại ý chính hai. Thay câu "hình cây thiếu rễ" của sườn (không làm được vì app ẩn hình câu hỏi). Ba lựa chọn là ba bộ phận của cây, khác nhau rõ bằng mắt.

#### option q1_leaves
correct: false
feedback.en: Leaves grow up on the branches.
feedback.vi: Lá mọc trên cành cây.
label.en: leaves
label.vi: lá cây
image.brief: Dùng lại hình `explore_alive` ở bài `sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song`. Từ khoá tìm ảnh (EN): Terminalia catappa green leaves branch
image.alt.en: Green leaves on a branch
image.alt.vi: Lá xanh trên cành cây

#### option q1_roots
correct: true
label.en: roots
label.vi: rễ cây
image.brief: Dùng lại hình `explore_roots`. Từ khoá tìm ảnh (EN): tree roots exposed
image.alt.en: Big roots at the bottom of a tree
image.alt.vi: Rễ to ở gốc cây

#### option q1_trunk
correct: false
feedback.en: The trunk stands up above the ground.
feedback.vi: Thân cây đứng trên mặt đất.
label.en: trunk
label.vi: thân cây
image.brief: Dùng lại hình `explore_tree_trunk`. Từ khoá tìm ảnh (EN): tree trunk bark
image.alt.en: A thick tree trunk
image.alt.vi: Thân cây to

### q2
id: 466c2b4a-b5f7-418e-b695-35230288e84f
format: single_choice
version: 2
dok: 1
> dựa trên ô Trunk (câu chính "The trunk holds up the branches and leaves.", hình thân cây to)
prompt.en: Which one has a thick trunk?
prompt.vi: Cái nào có thân to và chắc?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for one thick, hard part.
hint.vi: Em tìm phần thân to, cứng nhé.
explanation_correct.en: Yes! An almond tree has a thick trunk.
explanation_correct.vi: Đúng rồi! Cây bàng có thân to và chắc.
explanation_wrong.en: The answer is the almond tree. Its trunk is thick.
explanation_wrong.vi: Đáp án là cây bàng. Thân cây bàng rất to.
> DOK 1: nhận ra thân cây ở một cây (cây bàng). Prompt dùng "which one", không dùng chữ "plant" để không lộ câu q6. SK-193: thay câu "Bark covers a tree trunk." (Đúng, khó ai cãi).

#### option q2_rice
correct: false
feedback.en: Rice has thin, soft stems.
feedback.vi: Cây lúa thân nhỏ và mềm.
label.en: rice
label.vi: cây lúa
image.brief: Dùng lại hình `tray_rice` ở bài `sinh-vat-song-o-dau/noi-song-cua-cay`.
image.alt.en: Young rice in a wet field
image.alt.vi: Lúa non trên ruộng nước

#### option q2_tree
correct: true
label.en: Indian almond tree
label.vi: cây bàng
image.brief: Dùng lại hình `explore_tree`.
image.alt.en: An Indian almond tree
image.alt.vi: Cây bàng

#### option q2_lotus
correct: false
feedback.en: A lotus stalk is thin and soft.
feedback.vi: Cuống sen nhỏ và mềm.
label.en: lotus
label.vi: hoa sen
image.brief: Dùng lại hình `w1_lotus` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`.
image.alt.en: A lotus flower on a pond
image.alt.vi: Bông hoa sen trên mặt ao

### q3
id: 6896a830-4bc5-4073-a64c-fa5a397e07bc
format: true_false
version: 2
dok: 1
> dựa trên ô Trunk (câu chính "The trunk holds up the branches and leaves.", hình cành toả ra từ thân)
prompt.en: Branches grow out of the trunk.
prompt.vi: Cành cây mọc ra từ thân cây.
image.brief: Dùng lại hình `mango_card` ở bài `thoi-tiet-va-cac-mua/mua-mua-va-mua-kho`. Từ khoá tìm ảnh (EN): mango tree fruit
image.alt.en: Mangoes on a tree
image.alt.vi: Những quả xoài trên cây
answer: true
hint.en: Think of the tree, from roots to top.
hint.vi: Em nghĩ cây từ gốc lên ngọn nhé.
explanation_correct.en: Yes! Branches grow out from the trunk.
explanation_correct.vi: Đúng rồi! Cành cây mọc ra từ thân.
explanation_wrong.en: This is true. The trunk holds the branches.
explanation_wrong.vi: Câu này đúng. Thân cây đỡ các cành.
feedback_false.en: Roots stay under the ground.
feedback_false.vi: Rễ nằm dưới mặt đất.
> DOK 1: nhớ lại câu chính ô Trunk. Bé nghĩ cành mọc từ rễ sẽ chạm Sai. SK-193: câu cũ "Branches grow out of the roots." (Sai) đổi thành câu đúng để cân đúng, sai. Hình là cành mang quả, không thấy gốc.

### q4
id: d6e1b9a1-e430-4a6c-b4d4-76231bcc5ae0
format: order_sequence
version: 1
dok: 2
> dựa trên ô Roots, Trunk, Branches and leaves (rễ dưới đất, thân đỡ cành và lá; thấy ở hình ba ô)
prompt.en: Start at the ground. Go up the tree.
prompt.vi: Bắt đầu từ dưới đất. Em xếp dần lên ngọn cây nhé.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
answer: q4_roots, q4_trunk, q4_leaves
hint.en: Think of what grows highest on a tree.
hint.vi: Em nghĩ xem bộ phận nào mọc cao nhất trên cây nhé.
explanation_correct.en: Yes! The trunk joins the roots and leaves.
explanation_correct.vi: Đúng rồi! Thân cây nối rễ với lá.
explanation_wrong.en: The order is roots, trunk, then leaves.
explanation_wrong.vi: Thứ tự là rễ, thân, rồi lá.
> DOK 2: xếp ba bộ phận theo chỗ trên cây, từ dưới lên (SK-051). Đúng một thứ tự. `prompt` nêu đầu dưới; gợi ý chỉ nhắc đầu trên (Lỗi hay gặp số mười ba). Thẻ trong file không theo thứ tự đúng.
> Ba thẻ cùng kiểu ảnh thật, khung vuông; cắt sao cho mỗi thẻ chỉ thấy rõ một bộ phận.

#### item q4_trunk
label.en: trunk
label.vi: thân cây
image.brief: [ảnh] Ảnh thật khác `explore_tree_trunk`: thân một cây to vỏ xám sần, chụp gần, kín khung ngang, không người, không chữ (Bark Trunk Acer Rubrum, CC0). Từ khoá tìm ảnh (EN): tree trunk bark
image.alt.en: A thick tree trunk
image.alt.vi: Thân cây to

#### item q4_leaves
label.en: leaves
label.vi: lá cây
image.brief: Dùng lại hình `explore_alive` ở bài `sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song`. Từ khoá tìm ảnh (EN): Terminalia catappa green leaves branch
image.alt.en: Green leaves on a branch
image.alt.vi: Lá xanh trên cành cây

#### item q4_roots
label.en: roots
label.vi: rễ cây
image.brief: [ảnh] Ảnh thật khác `explore_roots`: rễ cây xoài trồi lên mặt đất ở gốc, cắt vừa phần rễ, không người, không chữ (Exposed mango tree roots, CC BY 2.0). Từ khoá tìm ảnh (EN): tree roots exposed
image.alt.en: Big roots at the bottom of a tree
image.alt.vi: Rễ to ở gốc cây

### q5
id: fa7d2681-2aa8-41cc-b6ba-31911c5d9097
format: single_choice
version: 1
dok: 2
> dựa trên ô Branches and leaves (câu chính "Branches hold leaves, flowers and fruit.", hình chùm xoài trên cành)
prompt.en: Oranges grow on a tree. Which part holds them?
prompt.vi: Quả cam mọc trên cây. Bộ phận nào giữ quả cam?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Fruit hangs up high, above the trunk.
hint.vi: Quả treo trên cao, phía trên thân cây.
explanation_correct.en: Yes! Branches hold leaves, flowers and fruit.
explanation_correct.vi: Đúng rồi! Cành cây giữ lá, hoa và quả.
explanation_wrong.en: The answer is branches. Fruit hangs from branches.
explanation_wrong.vi: Đáp án là cành cây. Quả treo trên cành.
> **E2 29/11 tối (SK-082 danh sách Quiz Explorer, #7 3·q5):** câu cũ "Which plant has a big, strong trunk?" (ý 3.1) thay bằng câu hỏi ý chính ba (3.3, trước chỉ có câu DOK 1), nhãn đáp án "branches" (từ `core` `branch` chưa kiểm). `## Lộ trình` ghi câu 5 là `single_choice`: câu mới **giữ đúng SC**, không đổi khoá format; không chuyển sang ô khác vì ô DOK 2 còn lại là q4 (`order_sequence` cũ, ý 3.2) và q6 (misconception). Câu thay, giữ `id` cũ của ô (gắn lại 29/11 đêm), cần `tts` `prompt`, `hint`, giải thích, nhãn và `feedback` ba lựa chọn.
> DOK 2: áp câu chính ô "Branches and leaves" ("Branches hold leaves, flowers and fruit.", ảnh chùm xoài) vào một quả khác (cam). Ba lựa chọn là ba bộ phận bé vừa học; rễ và thân là bộ phận thật của cây nhưng không giữ quả. Đáp án đúng vẫn ở chỗ hai trong file.
> [CẦN KIỂM] Quả cam mọc trên cành nhỏ, không mọc trên thân hay rễ (khác quả mít mọc cả trên thân; vì vậy câu không dùng mít).
> 29/11 đêm: `hint` cũ "Think of mangoes hanging on a tree." trỏ thẳng vào ảnh lựa chọn đúng (chùm xoài trên cành), đổi sang cách nghĩ "quả treo trên cao, phía trên thân" (loại rễ, loại thân, không gọi tên cành). Cần `tts` `hint` (EN, VI). Số chỗ dùng ảnh trong bài tăng vì câu mới (vượt trần luật 7, PM xem): `mango_card` bốn (ô Học, q3, q5, từ `branch`), `explore_tree_trunk` sáu, `explore_roots` năm; không có ảnh cành, rễ, thân khác trong bài để thay.

#### option q5_roots
correct: false
feedback.en: Roots are down in the soil.
feedback.vi: Rễ ở dưới đất.
label.en: roots
label.vi: rễ cây
image.brief: Dùng lại hình `explore_roots`. Từ khoá tìm ảnh (EN): tree roots exposed
image.alt.en: Big roots at the bottom of a tree
image.alt.vi: Rễ to ở gốc cây

#### option q5_branches
correct: true
label.en: branches
label.vi: cành cây
image.brief: Dùng lại hình `mango_card` ở bài `thoi-tiet-va-cac-mua/mua-mua-va-mua-kho`. Từ khoá tìm ảnh (EN): mango tree fruit
image.alt.en: Mangoes hanging among green leaves
image.alt.vi: Xoài treo lủng lẳng giữa lá xanh

#### option q5_trunk
correct: false
feedback.en: The trunk holds up the branches.
feedback.vi: Thân cây đỡ các cành.
label.en: trunk
label.vi: thân cây
image.brief: Dùng lại hình `explore_tree_trunk`. Từ khoá tìm ảnh (EN): tree trunk bark
image.alt.en: A thick tree trunk
image.alt.vi: Thân cây to

### q6
id: 4c70da92-413e-4c35-984c-f2e239383b66
format: true_false
version: 1
dok: 2
misconception: trees_not_plants
> dựa trên ô A tree is a plant (câu chính "A tree is a plant, too.", hình cây bàng)
prompt.en: Trees and plants are two different things.
prompt.vi: Cây to và thực vật là hai thứ khác nhau.
image.brief: Dùng lại hình `explore_tree`. Từ khoá tìm ảnh (EN): Terminalia catappa tree
image.alt.en: An Indian almond tree
image.alt.vi: Cây bàng
answer: false
hint.en: Look at its roots, trunk and leaves.
hint.vi: Em nhìn rễ, thân và lá của cây nhé.
explanation_correct.en: A tree is a plant, too.
explanation_correct.vi: Cây to cũng là thực vật.
explanation_wrong.en: This is false. A tree is a plant.
explanation_wrong.vi: Câu này sai. Cây to là thực vật.
feedback_true.en: A tree has roots and leaves, like plants.
feedback_true.vi: Cây to cũng có rễ và lá như các cây khác.
> Câu misconception (`trees_not_plants`), DOK 2: bé nghĩ "cây to quá, khác cây cỏ, cây hoa" sẽ chạm Đúng. Bé áp ý chính một và các bộ phận vừa học để bác câu nói. Câu chỉ kiểm một việc: cây to có là thực vật không. Câu khẳng định, như câu q6 "People and animals are different groups." của *Cơ thể của em* bài 1.
> Hình là cây bàng (vật được nói tới). `explanation_correct` là đúng câu `correction` ở `_topic.md`.

## Từ vựng

### tree
id: de22d440-d3b1-498f-ba88-945f4c080e65
tier: core
term.en: tree
term.vi: cây to
example.en: A tree has a big, strong trunk.
example.vi: Cây to có thân to và chắc.
image.brief: Dùng lại hình `explore_tree`. Từ khoá tìm ảnh (EN): Terminalia catappa tree
image.alt.en: An Indian almond tree
image.alt.vi: Cây bàng

### tree_trunk
id: eabc9077-67fd-45fa-8c72-3f1183e49173
tier: core
term.en: trunk
term.vi: thân cây
example.en: Bark covers the tree trunk.
example.vi: Vỏ cây bọc quanh thân cây.
image.brief: Dùng lại hình `explore_tree_trunk`. Từ khoá tìm ảnh (EN): tree trunk bark
image.alt.en: A thick tree trunk
image.alt.vi: Thân cây to
> Key `tree_trunk` vì "trunk" đã là vòi voi (key `trunk`) ở *Gọi tên và nhóm động vật* bài 5 (`goi-ten-va-nhom-dong-vat/co-the-cac-con-vat`). Chữ "trunk" ở đây nghĩa là thân cây; câu ví dụ có chữ "tree" để rõ nghĩa. Tab Từ vựng của app chia bộ thẻ theo bài và nhận thẻ theo `id`, không gộp theo chữ (`WordDecks.swift`), nên hai thẻ "trunk" nằm ở hai bộ khác nhau.

### branch
id: a979b577-227e-4b10-8ee2-2db2907cf426
tier: core
term.en: branch
term.vi: cành cây
example.en: Mangoes hang from the branch.
example.vi: Xoài treo trên cành cây.
image.brief: Dùng lại hình `mango_card` ở bài `thoi-tiet-va-cac-mua/mua-mua-va-mua-kho`. Từ khoá tìm ảnh (EN): mango tree fruit
image.alt.en: Mangoes on a tree
image.alt.vi: Những quả xoài trên cây

### bark
id: 3e44abd8-0e1a-4ae5-9756-baf937497f50
tier: extra
term.en: bark
term.vi: vỏ cây
example.en: Bark is rough and hard.
example.vi: Vỏ cây sần sùi và cứng.
image.brief: Dùng lại hình `tray_bark`. Từ khoá tìm ảnh (EN): tree bark close-up
image.alt.en: Rough tree bark
image.alt.vi: Vỏ cây sần sùi
> "Bark" cũng là tiếng chó sủa; câu ví dụ nói rõ nghĩa vỏ cây.

## Thưởng

### kapok_card
id: 411dbd4a-41bc-4067-9f79-af8877c89da4
set: plants
rarity: rare
name.en: Kapok tree
name.vi: Cây gạo
tag.en: A tall tree by the village
tag.vi: Cây cao đầu làng
fact.en: Its red flowers open on bare branches.
fact.vi: Hoa gạo đỏ nở trên cành trơ lá.
image.brief: [ảnh] Một cây gạo cao đang nở hoa đỏ rực trên các cành trụi lá, nền trời xanh, chụp từ xa vừa thấy thân và cả tán; không người nhìn rõ mặt, không chữ. Loài phải là *Bombax ceiba* (không lẫn cây vông, cây phượng). Ảnh vuông được. Từ khoá tìm ảnh (EN): Bombax ceiba tree flowers; red silk cotton tree bloom
image.alt.en: Red flowers on a bare tree
image.alt.vi: Hoa đỏ trên cây trụi lá
> Thẻ hiếm: cây to quen ở làng quê miền Bắc, thấy rõ thân, cành; hoa nở khi cành chưa có lá (nối ý chính ba: cành mang hoa).
> [CẦN KIỂM] Cây gạo ra hoa đỏ khi cành trụi lá (khoảng tháng Ba ở miền Bắc); tên EN "kapok tree" (cũng gọi "red silk cotton tree"; "kapok" còn là tên cây gòn *Ceiba pentandra*: người chuyên môn chọn tên).

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q2, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** toàn ảnh chụp thật. Hình chính không phải cây đa. Không trẻ em nhìn rõ mặt ở sân trường.
- **Ảnh mới, hình gốc của cả chủ đề (giữ đúng key, `alt`, truy vấn đầu ở `_topic.md`):** cây bàng cả cây (`explore_tree`), rễ to ở gốc cây (`explore_roots`), thân cây to nhìn từ gốc lên (`explore_tree_trunk`).
- **Ảnh mới chỉ dùng ở bài này:** vỏ cây cận cảnh (`tray_bark`), cây gạo nở hoa (`kapok_card`).
- **Ảnh dùng lại:** bài 2 `explore_dark` (w1, `alt` riêng); *Sinh vật sống ở đâu?* bài 1 `explore_plants` (q5), bài 3 `explore_alive` (món Chơi, q1, q4), `almond_card` (món Chơi), bài 6 `explore_trunk` (w2); *Thời tiết và các mùa* bài 2 `tray_cicada` (món Chơi), bài 4 `mango_card` (ô Branches and leaves, q3, từ `branch`; cả ba chỗ trỏ thẳng về `mango_card`, sửa 18/11 theo rà chữ tester C1); *Gọi tên và nhóm động vật* bài 3 `tray_sparrow` (món Chơi; trỏ thẳng về ảnh gốc, không qua *Chuỗi thức ăn* bài 4, sửa 18/11 C1); *Gọi tên và nhóm động vật* bài 1 `w1` (hàng rào tre), `w1_lotus` (q5).
- **Ảnh q2 (SK-193):** thẻ đáp án là cây bàng, dùng chung ảnh của câu q6 (4:3, thấy rõ thân); ảnh hiện hai lần trong lượt, ở hai câu hỏi hai điều khác nhau.
- **`alt` riêng:** w1 dùng `explore_dark` với `alt` "A handful of bean sprouts" · "Một nắm giá đỗ".
- **Ảnh khó:** rễ cây to trồi lên ở gốc mà không phải cây đa hay rễ phụ; ba thẻ q4 (rễ, thân, lá) cắt vuông, mỗi thẻ chỉ một bộ phận; cây gạo đúng loài.
- **Màu:** Học: cây to là thực vật `gi_dong`, rễ `nau_dat`, thân cây `vang_hoe`, cành và lá `cham`. Giỏ: lá `gi_dong`, rễ `nau_dat`, thân cây `vang_hoe` (nhóm `limit` `do_son` cũ đã bỏ).
- **Màn giỏ (SK-071 bước 2, 29/11; E2 29/11 tối đổi ảnh giỏ "Roots" sang chùm rễ nhỏ `da-va-dat/the-nao-la-dat-tot` `explore_roots`, chép mục ảnh; phần dưới là trước E2):** giỏ "Leaves" là lá phượng `cay-quanh-em/la-cay-nhieu-hinh-nhieu-co` `explore_flame_leaf` (thẻ: lá bàng xanh, lá bàng đỏ); giỏ "Roots" là rễ đước chằng chịt trên bùn, `sinh-vat-song-o-dau/noi-song-cua-cay` `tray.tray_mangrove` (crop vuông có sẵn; từ 29/11 chiều, thay rễ cây bám bờ đất của Discoverer vì giống thẻ; thẻ: rễ to ở gốc `explore_roots` của bài này); giỏ "Trunk" là thân cây to `explore_tree_trunk` (thẻ cũ `tray_big_trunk` thành ảnh giỏ, cùng ảnh, cùng crop; thẻ: vỏ cây `tray_bark`). Ảnh giỏ khung vuông. Bỏ thẻ chim sẻ (`tray_sparrow`, gốc ở *Gọi tên và nhóm động vật*), con ve (`tray_cicada`, gốc ở *Thời tiết và các mùa*). Không ảnh mới. Dòng "Ảnh dùng lại" ở trên là trước SK-071.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; chốt sau khi phiên chính chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `explore_tree_trunk` thân cây to | ô Học, giỏ "Trunk", q1, q4, từ `tree_trunk` | 5 (từ trước, thẻ cũ thành giỏ; SK-077) |
  | `explore_roots` rễ to ở gốc | ô Học, thẻ, q1, q4 | 4 (từ trước; SK-077) |
  | `sinh-vat-song-o-dau/noi-song-cua-cay` `tray_mangrove` rễ đước | giỏ "Roots" | 1 |
  | `la-cay-nhieu-hinh-nhieu-co/explore_flame_leaf` lá phượng | giỏ "Leaves" | 1 |
  | `dang-song-da-chet-chua-tung-song/explore_alive` lá bàng xanh | thẻ, q1, q4 | 3 |
  | `dang-song-da-chet-chua-tung-song/almond_card` lá bàng đỏ | thẻ | 1 |
  | `tray_bark` vỏ cây | thẻ, q2, từ `bark` | 3 |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (tree, tree_trunk, branch). Chơi `sort_into_groups` (SK-071 bước 2): ba giỏ (`tray_leaves`, `tray_root`, `tray_trunk`, theo thứ tự mở), bốn thẻ, không món bẫy. Khởi động `true_false` (w1 Sai, w2 Đúng). Quiz (SK-193) `single_choice` (q1, q2, q5; ba lựa chọn), `true_false` (q3 Đúng, q6 Sai), `order_sequence` (q4). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`trees_not_plants`). Không có `labels` ở câu `true_false`.
- **`order_sequence` q4:** thứ tự đúng `q4_roots`, `q4_trunk`, `q4_leaves`.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Leaves" mở; chạm Vỏ cây → thẻ về kệ, đọc `feedback` ("What does this bark wrap around?"); chạm Lá bàng xanh, Lá bàng đỏ → giỏ đóng, giỏ "Roots" mở; chạm Vỏ cây → về kệ, đọc `feedback`; chạm Rễ to ở gốc → giỏ đóng, giỏ "Trunk" mở; chạm Vỏ cây → `done` và mũi tên sang Quiz.
- **Khay cũ (lịch sử, `fill_no_limit`, SK-072):** ba nhóm `required`, nhóm `limit` Animals on trees, bảy món; ví dụ kiểm cũ không còn dùng.
- **Khoá Chơi đổi 29/11 (SK-071 bước 2):** thẻ `tray_big_trunk` thành ảnh giỏ `tray_trunk` (cùng ảnh `explore_tree_trunk`); bỏ `tray_sparrow`, `tray_cicada`; khoá giỏ `tray_root`, `tray_trunk`, `tray_leaves` là khoá nhóm cũ.
- **Khởi động trỏ:** w1 → `cay-quanh-em/cay-can-gi-de-lon` (bài 2 phải có id trước), w2 → `sinh-vat-song-o-dau/nhung-noi-song-nho-xiu` (đã có id).
- **Từ vựng:** key `tree_trunk`, `term.en` "trunk". Không trùng key `trunk` của *Gọi tên và nhóm động vật* bài 5 (key chỉ cần duy nhất trong bài; đặt khác để dễ tra).
- **Từ EN có thể ngoài Starters/Movers:** trunk, branch, bark, roots, shade, nests, Indian almond, kapok, beetles, cicada, sparrow, bare, underground.
