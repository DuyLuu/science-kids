---
id: b29fc80d-ca47-4d18-81be-62187220d4d9
topic: chuoi-thuc-an
slug: chuoi-thuc-an-la-gi
order: 2
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Introduction to food chains
vi: Chuỗi thức ăn là gì?
> Giữ đúng tên ở `content/syllabus.json` (`introduction-to-food-chains`, bài số hai).

## Mục tiêu
en: I can put a food chain in order.
vi: Em xếp được cây và con vật theo đúng thứ tự của một chuỗi thức ăn.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Soi rubric Explorer lô E1 (SK-161, content-editor T, 10/12): bậc sửa tại chỗ; chưa có người duyệt.
> Bài giới thiệu chuỗi thức ăn và mũi tên. Chuỗi chính: cỏ → châu chấu → ếch. Sửa `arrow_means_eats` ở ý chính ba, ô Học "Arrow" và câu q6 (gắn key).

## Ý chính
1.en: Animals eat plants or other animals.
1.vi: Con vật ăn cây hoặc ăn con vật khác.
2.en: A food chain starts with a plant.
2.vi: Chuỗi thức ăn bắt đầu từ một cây.
3.en: The arrow goes from food to eater.
3.vi: Mũi tên đi từ thức ăn tới con vật ăn nó.
> K1–K16 (SK-161, 10/12): bậc sửa tại chỗ. Ghép ý chính → ô (tính theo `KeyPointPictures`, không đổi chữ, `--key-points` không báo bài này): ý 1 → Food from plants (hoà với Food from animals, về ô trước), ý 2 → Food chain, ý 3 → Arrow; bảng ios-dev: [1,4,3]. K14 dự kiến 2 (`food chain`, `arrow`; `caterpillar`, `grasshopper` là tên nhìn thấy). Câu w2 bỏ chữ "mammal" (khái niệm thứ ba của bài, thuộc chủ đề trước) để K14 không vượt 2. K6 chữ in kèm `fact` mỗi ô ≤ 15 từ (ô Food chain đúng 15). K8 ba ý ≤ 8 từ. K16 không số. K11 q6 "This arrow starts at the food." khẳng định; không phủ định trong đề.
> Từ cụ thể tới trừu tượng: hai loại thức ăn bé thấy được, rồi chuỗi, rồi quy ước mũi tên. Cách đọc mũi tên dùng nhất quán "là thức ăn của" (ô Học "Arrow"); ý chính ba nói chiều mũi tên để bé không đọc mũi tên là "ăn".

## Khởi động

> Hai câu: w1 bài một (săn mồi), w2 chủ đề số một bài hai (động vật có vú; giới thiệu con chuột cho bài ba).
> Chủ đề *Sinh vật sống ở đâu?* chưa có file khi soạn; khi có `id`, đề xuất thêm w3 ôn bài "Vật sống hay không sống?" (xem `_topic.md`, mục Khởi động).

### w1
id: 534453ea-30b7-4bdb-ae75-d821f537049f
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: chuoi-thuc-an/con-vat-kiem-an-the-nao
prompt.en: Which one hunts for its food?
prompt.vi: Con nào tự săn mồi?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of the owl on the branch.
hint.vi: Em nghĩ tới con cú đậu trên cành nhé.
explanation_correct.en: Yes! An egret hunts in the rice field.
explanation_correct.vi: Đúng rồi! Cò săn mồi ngoài ruộng lúa.
explanation_wrong.en: An egret hunts fish and frogs.
explanation_wrong.vi: Cò săn cá và ếch nhái.
> ôn bài con-vat-kiem-an-the-nao, ô Hunt

#### option w1_rabbit
correct: false
feedback.en: A rabbit nibbles grass and leaves.
feedback.vi: Thỏ gặm cỏ và lá rau.
label.en: rabbit
label.vi: con thỏ
image.brief: Dùng lại hình `explore_fur` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): white rabbit sitting grass
image.alt.en: A white rabbit on the grass
image.alt.vi: Con thỏ trắng trên cỏ

#### option w1_egret
correct: true
label.en: egret
label.vi: con cò
image.brief: Dùng lại hình `tray_egret` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): white egret flying over grass
image.alt.en: An egret flying over the grass
image.alt.vi: Con cò bay trên bãi cỏ

### w2
id: 114f5f97-fd76-457d-9470-cc61b76663b1
format: true_false
version: 2
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/dong-vat-co-vu
prompt.en: A mouse has fur.
prompt.vi: Con chuột có lông.
image.brief: [ảnh] Một con chuột đồng lông nâu xám ngồi trên đất khô hoặc gốc rạ ngoài ruộng, nhìn nghiêng, thấy cả con và đuôi; ảnh ngang, chuột nằm gọn giữa khung; chuột sống, sạch, không có bẫy, không có lồng, không có tay người, không có máu, không có chữ. Từ khoá tìm ảnh (EN): rice field rat sitting ground
image.alt.en: A mouse on the ground
image.alt.vi: Con chuột trên mặt đất
answer: true
hint.en: Look at the mouse's body.
hint.vi: Em nhìn thân con chuột nhé.
explanation_correct.en: Yes! Mice have fur, like cats.
explanation_correct.vi: Đúng rồi! Chuột có lông, giống con mèo.
explanation_wrong.en: Its body is covered in soft fur.
explanation_wrong.vi: Thân chuột phủ lớp lông mềm.
feedback_false.en: A mouse has fur, like a cat.
feedback_false.vi: Chuột có lông, giống con mèo.
> ôn bài dong-vat-co-vu, ô Hair or fur
> SK-161: w2 lên version 2: câu cũ "A mouse is a mammal." · "Con chuột là động vật có vú." (chữ "mammal" là khái niệm thứ ba của bài, K14) đổi thành "A mouse has fur." (cùng đáp án Đúng, cùng ô ôn "Hair or fur"). Hình gốc của con chuột cho cả chủ đề (bài ba, bài bốn dùng lại): ảnh không đổi.
> [CẦN KIỂM] Ảnh là chuột đồng (loài chuột hại lúa, tiếng Anh gọi rice field rat); chữ cho bé dùng "mouse" (từ Starters) và "con chuột". Người chọn ảnh ghi tên loài.

## Học

> Câu hỏi trục: What is a food chain? · Chuỗi thức ăn là gì?
> Trật tự ô (K5): chuỗi kể: cây là thức ăn (Food from plants), con vật cũng là thức ăn (Food from animals), mũi tên chỉ ai ăn ai (Arrow), rồi cả chuỗi (Food chain).
> Bốn ô: thức ăn từ cây, thức ăn từ con vật, mũi tên (hai món), chuỗi thức ăn (ba món).
> Ô "Arrow" và "Food chain" là hình ghép từ ảnh đã có, mũi tên chỉ sang phải (`_topic.md`, Quy ước hình mục hai). Câu của ô "Arrow" là câu đọc mũi tên: "Grass is food for the grasshopper."
> Rà chữ tester 14/11 (n1): nhãn EN đổi "The arrow" thành "Arrow", khớp gợi ý "Remember the Arrow picture." ở bài ba w1, bài bốn w2 và cùng dạng ba ô kia (không mạo từ).
> SK-070 lô 2 (26/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Ý quiz cần đã chuyển: chiều mũi tên (ví dụ một, hai ô "Arrow"; câu q6, ý chính ba) vào `fact` ô "Arrow", không chép chữ "starts at the food" của q6; "cò ăn ếch" (ví dụ hai ô "Food from animals"; câu q2 bài bốn) vào `fact` ô đó. "Chim sẻ ăn sâu" (ví dụ ba ô "Food from animals"; câu q4): `fact` ô "Need food" bài một nói chim sẻ non ăn côn trùng (chốt nguồn 26/11). Ví dụ ba ô "Food chain" ("rice, a mouse, then an owl") không chuyển: câu q5 thành DOK 2 thật (bé biết cú săn chuột từ bài một). Bảng hệ quả ở SK-070 mục "Content-editor lô 2".

### explore
id: eaeb1dde-8fe8-463d-a4bd-c6e48fcf18e7
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_plant_food
label.en: Food from plants
label.vi: Thức ăn từ cây
color: gi_dong
sentence.en: A caterpillar eats cabbage leaves.
sentence.vi: Con sâu ăn lá cải.
fact.en: Many caterpillars eat their own eggshell first.
fact.vi: Nhiều chú sâu ăn vỏ trứng của mình trước tiên.
> Đã kiểm SK-111 (Florida Museum, Maryland Extension) Nhiều loài sâu bướm vừa nở ăn vỏ trứng của mình làm bữa đầu tiên (sâu bướm cải trắng cũng vậy). Nguồn (đã mở 26/11): Florida Museum of Natural History, "Butterfly life cycle", https://www.floridamuseum.ufl.edu/educators/resource/butterfly-life-cycle/ ("Its first meal is usually the eggshell, which provides it with important nutrients."); University of Maryland Extension, FS-1144 (bướm vua), https://extension.umd.edu/sites/extension.umd.edu/files/publications/Metamorphosis-Life-Stages-Monarch-Butterfly-Milkweed_FS-1144_ada.pdf ("a larva (caterpillar) hatches and eats the egg shell for nourishment").
> Không trùng `fact` thẻ sâu (hoá thành bướm). *Lớn lên* bài bốn (lô 3) dùng đúng loài này: lô 3 không lặp ý vỏ trứng. Luật 7: ảnh sâu trên lá cải, không thấy vỏ trứng.
image.brief: [ảnh] Một con sâu xanh của bướm cải trắng bò trên lá cải, lá có vài lỗ thủng do sâu ăn, chụp cận, sâu chiếm phần lớn khung; ảnh ngang; không có tay người, không có thuốc trừ sâu, không có chữ. Từ khoá tìm ảnh (EN): cabbage white caterpillar eating leaf
image.alt.en: A caterpillar on a cabbage leaf
image.alt.vi: Con sâu trên lá cải
examples.1.en: a grasshopper eats grass
examples.1.vi: châu chấu ăn cỏ
examples.2.en: a mouse eats rice
examples.2.vi: chuột ăn lúa
examples.3.en: a buffalo eats grass
examples.3.vi: trâu ăn cỏ
> [CẦN KIỂM] Sâu xanh trên lá cải là sâu bướm cải trắng, lớn lên thành bướm (thẻ thưởng). Người chọn ảnh ghi tên loài; không lấy ảnh sâu tơ, sâu khoang (sâu của bướm đêm).
> Hình gốc; dùng lại ở thẻ `q4_caterpillar`, từ `caterpillar`, thẻ thưởng và hình ghép bài bốn.

#### group explore_animal_food
label.en: Food from animals
label.vi: Thức ăn từ con vật
color: vang_hoe
sentence.en: A frog eats grasshoppers.
sentence.vi: Ếch ăn châu chấu.
fact.en: Some birds wade in fields to eat frogs.
fact.vi: Có loài chim lội ruộng tìm ếch để ăn.
> T vòng 2 (SK-161, L6): "Egrets" → "Some birds" (ảnh ô là con ếch, không hiện cò). Câu q2 bài bốn "A frog is food for an egret" vẫn dựa được vì ý "chim ăn ếch"; cò có ảnh ở q2 bài bốn.
> Đã kiểm SK-111 (Animal Diversity Web, Audubon) Cò ăn cá là chính, ăn cả ếch nhái, lội nước nông để kiếm ăn. Nguồn (đã mở 26/11): Animal Diversity Web, "Ardea alba" (cò ngàng lớn), https://animaldiversity.org/accounts/Ardea_alba/ ("Frogs, snakes, crayfish, fish, mice, crickets…" · "Wading slowly through the water, they are extremely successful at striking and catching fish or insects."); Audubon, "Great Egret", https://www.audubon.org/field-guide/bird/great-egret ("Mostly fish" … "frogs, salamanders" · "Also forages in open fields"). Hai nguồn nói cò ngàng lớn, ăn cá là chính; ếch là một phần thức ăn. Câu nói "Egrets" chung, không nói ếch là món chính.
> `fact` mang ý ví dụ hai ("an egret eats frogs"): câu q2 bài bốn ("A frog is food for an egret.", DOK 1) cần (ngoại lệ một luật 4). Chi tiết mới: con ếch vừa ăn vừa là thức ăn, báo trước vai "giữa chuỗi" của bài ba. Nói "ăn", không cảnh bắt mồi. Luật 7: ảnh con ếch, không thấy cò.
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước
examples.1.en: an owl eats mice
examples.1.vi: cú ăn chuột
examples.2.en: an egret eats frogs
examples.2.vi: cò ăn ếch
examples.3.en: a sparrow eats caterpillars
examples.3.vi: chim sẻ ăn sâu
> [CẦN KIỂM] Ếch đồng ăn châu chấu và côn trùng; chim sẻ bắt sâu, nhất là khi nuôi chim non (biên tập nhớ).

#### group explore_arrow
label.en: Arrow
label.vi: Mũi tên
color: cham
sentence.en: Grass is food for the grasshopper.
sentence.vi: Cỏ là thức ăn của châu chấu.
fact.en: The arrow shows where the food goes.
fact.vi: Mũi tên cho em thấy thức ăn đi về đâu.
> Đã kiểm E2 (kiến thức phổ thông): Mũi tên trong chuỗi thức ăn chỉ đường thức ăn (năng lượng) đi: từ con bị ăn tới con ăn nó. Nguồn (đã mở 26/11): Science Learning Hub (New Zealand), "Marine food webs", https://www.sciencelearn.org.nz/resources/143-food-webs ("The arrows represent the transfer of energy and always point from the organism being eaten"); CK-12 (LibreTexts K12), "12.18 Food Chain", https://k12.libretexts.org/Bookshelves/Science_and_Technology/Life_Science_for_Middle_School_(CK-12)/12%3A_Ecology/12.18%3A_Food_Chain ("The arrow points from the organism being eaten to the organism that eats it."). "Food goes" là cách nói cho trẻ của "transfer of energy".
> Đổi 26/11 (tester lô 2 Nên sửa 4): bản trước "The arrow always points to the eater." · "Mũi tên luôn chỉ tới con vật ăn nó." gần nguyên văn ví dụ hai ("the arrow points to the eater"). Câu mới mang ý của quy tắc (ý chính ba, câu q6 `arrow_means_eats` DOK 2 cần; ngoại lệ một luật 4) bằng một góc nhìn mới: mũi tên là đường thức ăn đi (cỏ vào bụng châu chấu), chi tiết bất ngờ theo Quyết định 21. Không dùng chữ "starts at" của q6: bé vẫn phải nhìn hình ngược và tự hỏi "thức ăn có đi từ châu chấu sang cỏ không". EN bảy từ, chữ in mười ba. Khác câu ví dụ từ `arrow` ("The arrow goes from grass to grasshopper."; app không đọc câu này).
image.brief: [sơ đồ ghép ảnh] Khung 4:3, hai ảnh vuông cùng cỡ xếp một hàng: bên trái là cỏ (`goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha/q4_grass`), bên phải là châu chấu (`goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan/explore_insects`, cắt vuông thấy cả con); ở giữa là một mũi tên đậm chỉ sang phải, từ cỏ tới châu chấu; nền giấy trơn; không có chữ, không có số.
image.alt.en: Grass, an arrow, then a grasshopper
image.alt.vi: Cỏ, mũi tên, rồi con châu chấu
examples.1.en: the arrow starts at the food
examples.1.vi: mũi tên bắt đầu từ thức ăn
examples.2.en: the arrow points to the eater
examples.2.vi: mũi tên chỉ tới con vật ăn nó
examples.3.en: say: grass is food for the grasshopper
examples.3.vi: em nói: cỏ là thức ăn của châu chấu
> Cách đọc mũi tên của sườn ("is food for" · "là thức ăn của"), cho bé nghe đọc to. Không câu nào đọc mũi tên là "ăn".
> Kiểu mũi tên dùng chung cho sáu hình ghép của chủ đề.

#### group explore_chain
label.en: Food chain
label.vi: Chuỗi thức ăn
color: nau_dat
sentence.en: A food chain starts with a plant.
sentence.vi: Chuỗi thức ăn bắt đầu từ một cây.
fact.en: Grasshoppers jump far with their long back legs.
fact.vi: Châu chấu nhảy thật xa nhờ đôi chân sau dài.
> Đã kiểm E2 (kiến thức phổ thông): Châu chấu có đôi chân sau to, dài, dùng để bật nhảy xa. Nguồn (đã mở 26/11): BioKIDS (University of Michigan), "Acrididae", https://biokids.umich.edu/critters/Acrididae (grasshoppers have "long hind legs for jumping."); University of St Andrews, "How the legs work", https://www.st-andrews.ac.uk/~wjh/jumping/leg-work.html ("Long legs are an advantage for jumping, because they increase the distance over which the jumper can push on the ground.").
> Hợp ảnh: châu chấu ở giữa hình ghép, thấy chân sau. Không trùng câu ví dụ từ `grasshopper` ("A grasshopper is food for a frog.").
image.brief: [sơ đồ ghép ảnh] Khung 4:3, ba ảnh vuông cùng cỡ xếp một hàng từ trái sang phải: cỏ (`goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha/q4_grass`), châu chấu (`goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan/explore_insects`), ếch (`khung-long/khung-long-la-gi/q4_frog`); giữa hai ảnh là mũi tên chỉ sang phải, cùng kiểu với `explore_arrow`; nền giấy trơn; không có chữ, không có số.
image.alt.en: Grass, a grasshopper, then a frog
image.alt.vi: Cỏ, con châu chấu, rồi con ếch
examples.1.en: grass is food for the grasshopper
examples.1.vi: cỏ là thức ăn của châu chấu
examples.2.en: the grasshopper is food for the frog
examples.2.vi: châu chấu là thức ăn của ếch
examples.3.en: rice, a mouse, then an owl
examples.3.vi: lúa, con chuột, rồi con cú
> Hình gốc; dùng lại ở bài ba q6, bài bốn q6 và hình ghép `explore_same` bài bốn. Ví dụ ba chuẩn bị câu q5.

### new_words
id: eede80b3-66e1-4b2f-9a9b-389361f77ed4
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: food_chain, arrow

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): mỗi giỏ là một con vật ăn, mỗi thẻ là thức ăn của con đó, dùng ngay cách đọc "là thức ăn của" của ô "Arrow". Ba giỏ: thức ăn của ếch (châu chấu, giun), của sâu (lá cải), của trâu (cỏ, rơm). Năm thẻ. Thẻ sai không vào giỏ; xếp hết năm thẻ là xong. Lấy lại ý "thức ăn của từng con" mà khay SK-072 làm mất; ranh giới giữa giỏ ếch và hai giỏ kia cũng là ý chính một (con vật ăn cây hoặc ăn con vật khác).
> **Giỏ theo ba nhóm `required` cũ, đúng luật ticket.** Nhóm `limit` "Không phải thức ăn" (nón lá, châu chấu lá dừa) không phải ý của bài, nên bỏ cả hai món bẫy, không thành giỏ (SK-071 Quyết định 2). Quiz không câu nào hỏi "đồ vật không phải thức ăn"; ý đó không là ý chính, không đề xuất câu mới (ghi ở SK-071 "Lô bước 2"). Khoá ảnh `tray_hat` không còn trong bài nhưng bốn bài *Thời tiết và các mùa* trỏ tới: designer giữ mục ảnh.
> Thứ tự giỏ: ếch trước (bé tách hai con vật khỏi ba thứ là cây: khác nhau dễ thấy nhất); sâu giữa (một thẻ, đúng câu chính ô "Food from plants": "A caterpillar eats cabbage leaves."); trâu là giỏ cuối (cỏ, rơm). Đặt sâu trước trâu để lá cải đã vào giỏ trước khi giỏ trâu mở: trâu cũng có thể ăn lá rau, bé không bị từ chối một ý có lý.
> Ảnh giỏ là chính con vật ăn, khác loài với mọi thẻ. "Food for frogs" dùng ảnh ếch của ô Học "Food from animals". "Food for buffaloes" dùng ảnh trâu bên suối của câu q5 (ô Học không có trâu). "Food for caterpillars" **cần ảnh mới**: ảnh sâu duy nhất của bài đã dùng bốn chỗ (ô Học, q4, từ `caterpillar`, thẻ thưởng; luật 7 tối đa ba), và ảnh đó có lá cải, giống thẻ lá cải. Brief ở giỏ và ở Ghi chú cho hoạ sĩ.
> Tên giỏ đổi "Food for the frog" thành "Food for frogs" (bỏ mạo từ; "Food for the caterpillar" hai mươi bốn ký tự, quá dài cho giỏ). VI giữ.

### tray
id: f33899a0-4688-4b24-9d6d-f3898d1c954e
type: sort_into_groups
version: 1
prompt.en: Put each food in its basket.
prompt.vi: Em xếp mỗi món ăn vào đúng giỏ nhé.
messages.start.en: Who is this food for?
messages.start.vi: Món này là thức ăn của con nào nhỉ?
messages.done.en: Great! Plants and animals can be food.
messages.done.vi: Tuyệt! Cây và con vật đều có thể là thức ăn.
> `prompt` sáu từ, `start` năm từ (cách đọc "là thức ăn của"), `done` bảy từ (ý chính một, đúng với cả bộ thẻ: ba thẻ là cây, hai thẻ là con vật). Lời `balanced`, `has_limited` của khay bỏ.

#### group tray_frog
label.en: Frog food
label.vi: Thức ăn của ếch
color: vang_hoe
image.brief: Dùng lại hình `explore_animal_food`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước

#### group tray_caterpillar
label.en: Caterpillar food
label.vi: Thức ăn của sâu
color: gi_dong
image.brief: [ảnh] Một con sâu xanh của bướm cải trắng, chụp cận nhìn nghiêng, sâu nằm ngang giữa khung, thấy cả con từ đầu tới đuôi; nền xanh mờ, lá chỉ là một vệt nhỏ dưới thân, không thấy rõ hình lá cải; khác ảnh ô Học `explore_plant_food`; không có tay người, không có chữ. Ảnh thật miễn phí cho phép thương mại (CC0, PD, CC BY), không ảnh AI. Từ khoá tìm ảnh (EN): Pieris rapae caterpillar close up; cabbage white caterpillar macro
image.alt.en: A green caterpillar
image.alt.vi: Con sâu xanh
> Hình gốc (mới), chỉ dùng ở giỏ. Cùng loài bướm cải trắng với ô Học và thẻ thưởng (`_topic.md`, Tên gọi). Khung giỏ gần 4:3; sâu phải rõ ở cỡ nhỏ (~93×74). Không tìm được ảnh hợp lệ thì designer báo; phương án thay: bản cắt sát con sâu từ một ảnh bướm cải trắng khác, không dùng lại ảnh `explore_plant_food`.

#### group tray_buffalo
label.en: Buffalo food
label.vi: Thức ăn của trâu
color: cham
image.brief: Dùng lại hình `w1_buffalo` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): water buffalo drinking stream horns
image.alt.en: A water buffalo
image.alt.vi: Con trâu
> Sửa 29/11 chiều (tester SK-071 "Lô nội dung 2" mục c): "Food for caterpillars" hai mươi mốt ký tự, quá quy ước khoảng hai mươi. Đổi cả ba tên EN sang cùng dạng hai từ: "Frog food", "Caterpillar food" (mười sáu ký tự), "Buffalo food"; không mạo từ, không số nhiều khó đọc ("buffaloes"). Tên VI giữ ("Thức ăn của …", đọc trơn). Cần sinh lại clip ba nhãn giỏ EN. Các dòng `>` phía trên còn ghi tên cũ là lịch sử.

#### item tray_grasshopper
label.en: Grasshopper
label.vi: Con châu chấu
group: tray_frog
image.brief: Dùng lại hình `explore_insects` ở bài `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`. Từ khoá tìm ảnh (EN): grasshopper on leaf side view
image.alt.en: A grasshopper on a leaf
image.alt.vi: Con châu chấu trên lá
feedback.en: Is it a plant or an animal?
feedback.vi: Nó là cây hay con vật nhỉ?

#### item tray_cabbage
label.en: Cabbage leaf
label.vi: Lá cải
group: tray_caterpillar
image.brief: [ảnh] Một cây cải hoặc một lá cải xanh còn tươi trong vườn rau, chụp cận, lá chiếm phần lớn khung; ảnh vuông hoặc ngang; không có con sâu, không có lỗ thủng to, không có tay người, không có chữ. Từ khoá tìm ảnh (EN): green cabbage leaf vegetable garden
image.alt.en: A green cabbage leaf
image.alt.vi: Lá cải xanh
feedback.en: Who makes little holes in these leaves?
feedback.vi: Con nào ăn lá này thủng lỗ chỗ nhỉ?
> Hình gốc; dùng lại ở q1, q3, q4 và bài bốn. Không có sâu trên lá, để thẻ này khác thẻ sâu ở q4.

#### item tray_worm
label.en: Worm
label.vi: Con giun
group: tray_frog
image.brief: Dùng lại hình `q1_worm` ở bài `goi-ten-va-nhom-dong-vat/con-vat-an-gi`. Từ khoá tìm ảnh (EN): earthworm on moist soil
image.alt.en: A worm on the soil
image.alt.vi: Con giun trên đất
feedback.en: It wriggles. Is it an animal?
feedback.vi: Nó ngọ nguậy. Nó có phải con vật không?
> [CẦN KIỂM] Ếch đồng ăn cả giun đất (biên tập nhớ).

#### item tray_grass
label.en: Grass
label.vi: Cỏ
group: tray_buffalo
image.brief: Dùng lại hình `q4_grass` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): bundle fresh green grass
image.alt.en: Fresh green grass
image.alt.vi: Cỏ tươi
feedback.en: Who chews this in the field?
feedback.vi: Con nào nhai thứ này ngoài đồng nhỉ?

#### item tray_straw
label.en: Rice straw
label.vi: Rơm
group: tray_buffalo
image.brief: [ảnh] Một đống rơm khô vàng ở sân hoặc ngoài ruộng sau mùa gặt, thấy rõ sợi rơm; ảnh vuông hoặc ngang; không có người, không có trâu, không có chữ. Từ khoá tìm ảnh (EN): rice straw pile Vietnam
image.alt.en: A pile of rice straw
image.alt.vi: Đống rơm khô
feedback.en: Farmers give this to a big animal.
feedback.vi: Nhà nông cho một con vật to ăn thứ này.
> [CẦN KIỂM] Nhà nông cho trâu ăn rơm, nhất là mùa đông ít cỏ (biên tập nhớ).
> `feedback` sáu, bảy từ EN, không gọi tên giỏ (không nói "frog", "caterpillar", "buffalo"). Châu chấu, giun: bé nhìn là biết con vật, đúng ý chính một. Lá cải: gợi câu giải thích q1 ("makes holes in leaves") và ô "Food from plants". Cỏ: gợi câu chính ô "Graze" bài một ("A buffalo grazes on grass in the field."). Rơm: gợi điều bé thấy ở quê, không gọi tên con vật.
> Ở chế độ từng giỏ một: châu chấu, giun không bao giờ sai (giỏ đầu), câu `feedback` vẫn viết đủ (luật `sort_feedback_required`); lá cải sai được ở giỏ ếch; cỏ, rơm sai được ở giỏ ếch và giỏ sâu.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q3, q5; ba lựa chọn), `true_false` (q2, q6), `order_sequence` (q4, ba thẻ).

### q1
id: f90a9a06-55f7-43eb-b0ee-667403ec9c2c
format: single_choice
version: 1
dok: 1
prompt.en: What is food for a caterpillar?
prompt.vi: Đâu là thức ăn của con sâu?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of a leaf with holes.
hint.vi: Em nghĩ tới chiếc lá bị thủng lỗ chỗ nhé.
explanation_correct.en: Yes! A caterpillar makes holes in leaves.
explanation_correct.vi: Đúng rồi! Sâu ăn lá cải thủng lỗ chỗ.
explanation_wrong.en: Caterpillars chew leaves into holes.
explanation_wrong.vi: Sâu nhai lá cho thủng lỗ chỗ.
> dựa trên ô Food from plants
> Câu hỏi dùng đúng cách nói "là thức ăn của". Hai lựa chọn sai là thức ăn của con vật khác (cá nhỏ của cò, giun của ếch), bé đã gặp ở chủ đề số một và phần Chơi.

#### option q1_cabbage
correct: true
label.en: cabbage leaf
label.vi: lá cải
image.brief: Dùng lại hình `tray_cabbage`. Từ khoá tìm ảnh (EN): green cabbage leaf vegetable garden
image.alt.en: A green cabbage leaf
image.alt.vi: Lá cải xanh

#### option q1_fish
correct: false
feedback.en: Small fish are food for egrets.
feedback.vi: Cá nhỏ là thức ăn của cò.
label.en: small fish
label.vi: cá nhỏ
image.brief: Dùng lại hình `q4_fish` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): small fish swimming shallow water
image.alt.en: Small fish in water
image.alt.vi: Cá nhỏ dưới nước

#### option q1_worm
correct: false
feedback.en: A worm is food for frogs and hens.
feedback.vi: Giun là thức ăn của ếch và gà.
label.en: worm
label.vi: con giun
image.brief: Dùng lại hình `q1_worm` ở bài `goi-ten-va-nhom-dong-vat/con-vat-an-gi`. Từ khoá tìm ảnh (EN): earthworm on moist soil
image.alt.en: A worm on the soil
image.alt.vi: Con giun trên đất

### q2
id: 85ae072a-e869-448b-873b-bb3a2e8f95ba
format: true_false
version: 1
dok: 1
prompt.en: A food chain starts with a plant.
prompt.vi: Chuỗi thức ăn bắt đầu từ một cây.
image.brief: Dùng lại hình `q1` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): village pond duckweed bank
image.alt.en: A pond in a village
image.alt.vi: Cái ao ở làng quê
answer: true
hint.en: Think of the grass and the grasshopper.
hint.vi: Em nghĩ tới cỏ và con châu chấu nhé.
explanation_correct.en: Yes! A plant is the first food.
explanation_correct.vi: Đúng rồi! Cây là thức ăn đầu tiên.
explanation_wrong.en: Grass comes first in a chain.
explanation_wrong.vi: Trong chuỗi, cỏ đứng đầu tiên.
> dựa trên ô Food chain
feedback_false.en: Grass comes first, then the grasshopper.
feedback_false.vi: Cỏ đứng trước, rồi mới tới châu chấu.
> Hình là ao làng (cảnh trung tính), không phải hình chuỗi (bằng chứng).

### q3
id: 09c02699-82b8-4b65-8291-4e3f5fe45509
format: single_choice
version: 1
dok: 1
prompt.en: What is food for a frog?
prompt.vi: Đâu là thức ăn của con ếch?
image.brief: Dùng lại hình `q1` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): village pond duckweed bank
image.alt.en: A pond in a village
image.alt.vi: Cái ao ở làng quê
hint.en: Remember the frog and its food.
hint.vi: Em nhớ lại con ếch và thức ăn của nó nhé.
explanation_correct.en: Yes! A frog catches insects with its tongue.
explanation_correct.vi: Đúng rồi! Ếch bắt côn trùng bằng lưỡi.
explanation_wrong.en: Frogs eat insects, like grasshoppers.
explanation_wrong.vi: Ếch ăn côn trùng, như châu chấu.
> dựa trên ô Food from animals
> Hai lựa chọn sai là cây (cỏ, lá cải): bé phải nhớ ếch ăn con vật. Ba thẻ khác nhau rõ.
> Rà chữ tester 14/11 (N1): `feedback` của thẻ cỏ không còn nói "cỏ là thức ăn của châu chấu" (gọi tên đáp án), chỉ nói cỏ là cây.
> Đã kiểm E2 (kiến thức phổ thông): Ếch phóng lưỡi dính để bắt côn trùng (biên tập nhớ). Câu EN tám từ.

#### option q3_grass
correct: false
feedback.en: Grass is a plant, not an animal.
feedback.vi: Cỏ là cây, không phải con vật.
label.en: grass
label.vi: cỏ
image.brief: Dùng lại hình `q4_grass` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): bundle fresh green grass
image.alt.en: Fresh green grass
image.alt.vi: Cỏ tươi

#### option q3_cabbage
correct: false
feedback.en: A cabbage leaf is food for caterpillars.
feedback.vi: Lá cải là thức ăn của sâu.
label.en: cabbage leaf
label.vi: lá cải
image.brief: Dùng lại hình `tray_cabbage`. Từ khoá tìm ảnh (EN): green cabbage leaf vegetable garden
image.alt.en: A green cabbage leaf
image.alt.vi: Lá cải xanh

#### option q3_grasshopper
correct: true
label.en: grasshopper
label.vi: con châu chấu
image.brief: Dùng lại hình `explore_insects` ở bài `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`. Từ khoá tìm ảnh (EN): grasshopper on leaf side view
image.alt.en: A grasshopper on a leaf
image.alt.vi: Con châu chấu trên lá

### q4
id: c37ec573-5607-42bc-ae52-c0b6c96c981a
format: order_sequence
version: 1
dok: 2
prompt.en: Tap the food chain in order.
prompt.vi: Em chạm theo thứ tự của chuỗi thức ăn nhé.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
answer: q4_cabbage, q4_caterpillar, q4_sparrow
hint.en: Start with the plant.
hint.vi: Em bắt đầu từ cây nhé.
explanation_correct.en: Yes! Sparrows feed caterpillars to their babies.
explanation_correct.vi: Đúng rồi! Chim sẻ bắt sâu cho chim non ăn.
explanation_wrong.en: A plant first, then two eaters.
explanation_wrong.vi: Cây đứng đầu, rồi đến hai con ăn.
> dựa trên ô Food from plants (sâu ăn lá cải), ô Food chain (chuỗi bắt đầu từ cây) và bài con-vat-kiem-an-the-nao, ô Need food (chim sẻ non ăn côn trùng)
> DOK 2: xếp một chuỗi mới (ở vườn rau), không phải chuỗi của ô Học. Bé dùng hai điều vừa học: chuỗi bắt đầu từ cây; sâu ăn lá (câu chính ô "Food from plants"), chim sẻ ăn côn trùng (từ SK-070 lô 2: `fact` ô "Need food" bài một "Baby sparrows eat insects to grow."; ví dụ ba ô "Food from animals" không còn được đọc). Bé phải tự nối "con sâu là con bọ nhỏ, chim sẻ ăn được", và cây luôn đứng đầu; câu vẫn là DOK 2. Giải thích khi đúng ("Sparrows feed caterpillars to their babies.") đúng ý nguồn (côn trùng gồm cả sâu), giữ. Thẻ trong file không theo thứ tự đúng.
> [CẦN KIỂM] Chim sẻ bắt sâu cho chim non ăn (biên tập nhớ).

#### item q4_sparrow
label.en: sparrow
label.vi: chim sẻ
image.brief: Dùng lại hình `tray_sparrow` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): Eurasian tree sparrow perched branch
image.alt.en: A sparrow on a branch
image.alt.vi: Chim sẻ đậu trên cành

#### item q4_cabbage
label.en: cabbage leaf
label.vi: lá cải
image.brief: [ảnh] Cả một cây cải bắp xanh mọc trên ruộng rau, thấy cả cụm lá ôm quanh, thẻ dọc khoảng 0,72:1; khác ảnh `tray_cabbage` (một chiếc lá chụp cận); không có con sâu, không có tay người, không có chữ. Từ khoá tìm ảnh (EN): whole cabbage plant field vertical
image.alt.en: A whole cabbage plant in a field
image.alt.vi: Cả cây cải bắp trên ruộng
> SK-161: thẻ `q4_cabbage` có ảnh riêng vì `tray_cabbage` đã là lựa chọn `q1_cabbage`, `q3_cabbage`; một ảnh không vừa là lựa chọn vừa là thẻ xếp (`option_and_card`) và không hiện ba lần trong lượt (`twice_in_run`). Chữ, đáp án giữ.

#### item q4_caterpillar
label.en: caterpillar
label.vi: con sâu
image.brief: Dùng lại hình `explore_plant_food`. Từ khoá tìm ảnh (EN): cabbage white caterpillar eating leaf
image.alt.en: A caterpillar on a cabbage leaf
image.alt.vi: Con sâu trên lá cải
> Designer cắt vuông sát con sâu (ghi `crop`), để thẻ này khác hẳn thẻ lá cải.

### q5
id: bf54a74a-c863-48a6-a920-f6a6291274b5
format: single_choice
version: 1
dok: 2
prompt.en: Rice, then a mouse. Who comes next?
prompt.vi: Lúa, rồi đến con chuột. Tiếp theo là con nào?
image.brief: Dùng lại hình `w1` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): rice field wind waves Vietnam
image.alt.en: Wind blowing over a rice field
image.alt.vi: Gió thổi trên cánh đồng lúa
hint.en: Think of who hunts at night.
hint.vi: Em nghĩ xem ai săn mồi vào ban đêm nhé.
explanation_correct.en: Yes! Owls help farmers by eating mice.
explanation_correct.vi: Đúng rồi! Cú bắt chuột, giúp nhà nông giữ lúa.
explanation_wrong.en: An owl hunts mice in the fields.
explanation_wrong.vi: Cú săn chuột ngoài đồng.
> dựa trên ô Food chain (chuỗi bắt đầu từ cây); ý cú săn chuột ôn từ bài con-vat-kiem-an-the-nao, ô Hunt
> DOK 2: nối thêm một mắt xích cho chuỗi bé nghe bằng lời. Bé biết cú săn chuột (bài một, câu chính ô "Hunt"); từ SK-070 lô 2 ví dụ ba ô "Food chain" ("lúa, con chuột, rồi con cú") không còn được đọc, nên câu là suy luận thật, gợi ý "Who is the mouse food for?" dẫn bé. Hai lựa chọn sai là con ăn cây (trâu, châu chấu): bé chọn theo "con to" sẽ chọn trâu.
> Hai câu EN ba và bốn từ, cả màn bảy từ.
> [CẦN KIỂM] Cú bắt chuột đồng, có nơi nhà nông làm tổ cho cú để diệt chuột (biên tập nhớ).

#### option q5_owl
correct: true
label.en: owl
label.vi: con cú
image.brief: Dùng lại hình `explore_hunt` ở bài `chuoi-thuc-an/con-vat-kiem-an-the-nao`. Từ khoá tìm ảnh (EN): owl perched branch wild
image.alt.en: An owl on a branch
image.alt.vi: Con cú đậu trên cành

#### option q5_buffalo
correct: false
feedback.en: A buffalo eats grass, not mice.
feedback.vi: Trâu ăn cỏ, không ăn chuột.
label.en: buffalo
label.vi: con trâu
image.brief: Dùng lại hình `w1_buffalo` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): water buffalo drinking stream horns
image.alt.en: A water buffalo
image.alt.vi: Con trâu

#### option q5_grasshopper
correct: false
feedback.en: A grasshopper eats leaves, not mice.
feedback.vi: Châu chấu ăn lá, không ăn chuột.
label.en: grasshopper
label.vi: con châu chấu
image.brief: Dùng lại hình `explore_insects` ở bài `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`. Từ khoá tìm ảnh (EN): grasshopper on leaf side view
image.alt.en: A grasshopper on a leaf
image.alt.vi: Con châu chấu trên lá

### q6
id: fab6cb8b-95ca-464c-ade8-58e5c2ad57ed
format: true_false
version: 1
dok: 2
misconception: arrow_means_eats
prompt.en: This arrow starts at the food.
prompt.vi: Mũi tên này bắt đầu từ thức ăn.
image.brief: [sơ đồ ghép ảnh] Cùng khung, cùng kiểu mũi tên, cùng hai ảnh của `explore_arrow` nhưng đổi chỗ: bên trái là châu chấu (`goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan/explore_insects`), bên phải là cỏ (`goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha/q4_grass`), mũi tên vẫn chỉ sang phải (từ châu chấu tới cỏ); nền giấy trơn; không có chữ, không có dấu tích, dấu nhân hay màu đỏ báo sai.
image.alt.en: A grasshopper, an arrow, then grass
image.alt.vi: Con châu chấu, mũi tên, rồi cỏ
answer: false
hint.en: Look at the grass and the grasshopper.
hint.vi: Em nhìn cỏ và con châu chấu nhé.
explanation_correct.en: Grass is food, so the arrow starts there.
explanation_correct.vi: Cỏ là thức ăn, nên mũi tên phải đi từ cỏ.
explanation_wrong.en: The grasshopper eats the grass.
explanation_wrong.vi: Châu chấu ăn cỏ.
> dựa trên ô Arrow (`fact`: mũi tên cho thấy thức ăn đi về đâu)
feedback_true.en: The grasshopper is not food for grass.
feedback_true.vi: Châu chấu không phải thức ăn của cỏ.
> Câu misconception (`arrow_means_eats`), bằng hình: chuỗi đặt ngược (châu chấu rồi cỏ). Bé đọc mũi tên là "ăn" sẽ đọc hình thành "châu chấu ăn cỏ", thấy hình hợp lý nên chạm ngón cái lên. Bé nắm quy ước thấy mũi tên bắt đầu từ châu chấu, không phải từ thức ăn, và chạm ngón cái xuống.
> Rà chữ tester 14/11 (N2): câu hỏi dùng đúng chữ của ví dụ một ô "Arrow" ("the arrow starts at the food"), không dùng "đúng chiều" (chữ chưa dạy). Từ SK-070 lô 2 ví dụ không còn được đọc; bé nghe quy tắc ở `fact` ô "Arrow" ("The arrow shows where the food goes.", đổi 26/11 theo tester lô 2), chữ khác câu hỏi, nên câu vẫn là DOK 2 (bé tự đối chiếu với hình ngược). Main session chốt giữ hình chuỗi đặt ngược (Còn mở 3 đã đóng).
> DOK 2: bắt lỗi một chuỗi bằng quy ước vừa học, như việc sửa chuỗi sai của bạn trong sườn.
> Đáp án Sai: giải thích khi đúng không mở đầu bằng "Yes!".
> E2 (content-editor 29/11 tối; tester E1e SK-071 mục 1, PM chốt sau E1 điểm 3): "The arrow…" → "This arrow…". Bản cũ thiếu chữ chỉ định nên nghe thành luật chung ("mũi tên bắt đầu từ thức ăn", đúng với bài) mà đáp án lại là Sai; VI đã có "này". Nay EN khớp VI: câu nói về mũi tên trong hình ngược. Cần clip EN mới cho `prompt`.

## Từ vựng

### food_chain
id: 3b8f7a54-e180-475b-a2ce-a611e8600770
tier: core
term.en: food chain
term.vi: chuỗi thức ăn
example.en: Grass, grasshopper, frog is a food chain.
example.vi: Cỏ, châu chấu, ếch là một chuỗi thức ăn.
image.brief: Dùng lại hình `explore_chain`.
image.alt.en: Grass, a grasshopper, then a frog
image.alt.vi: Cỏ, con châu chấu, rồi con ếch
> Hình gốc là hình ghép, mọi phần là ảnh dùng lại, nên không có dòng từ khoá để chép. Nếu `validate` cảnh báo thiếu từ khoá ở chỗ dùng lại hình ghép, phiên chính báo lại để hỏi dev.

### arrow
id: faa74f82-39f0-4131-874a-77a0829f2e95
tier: core
term.en: arrow
term.vi: mũi tên
example.en: The arrow goes from grass to grasshopper.
example.vi: Mũi tên đi từ cỏ sang châu chấu.
image.brief: Dùng lại hình `explore_arrow`.
image.alt.en: Grass, an arrow, then a grasshopper
image.alt.vi: Cỏ, mũi tên, rồi con châu chấu

### caterpillar
id: b1e9cb72-1431-4a9e-9a37-14b0f8b1f01f
tier: extra
term.en: caterpillar
term.vi: con sâu
example.en: A caterpillar eats leaves.
example.vi: Con sâu ăn lá.
image.brief: Dùng lại hình `explore_plant_food`. Từ khoá tìm ảnh (EN): cabbage white caterpillar eating leaf
image.alt.en: A caterpillar on a cabbage leaf
image.alt.vi: Con sâu trên lá cải

### grasshopper
id: a522e9a2-4592-4c61-8c57-d2333046a89a
tier: extra
term.en: grasshopper
term.vi: con châu chấu
example.en: A grasshopper is food for a frog.
example.vi: Châu chấu là thức ăn của ếch.
image.brief: Dùng lại hình `explore_insects` ở bài `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`. Từ khoá tìm ảnh (EN): grasshopper on leaf side view
image.alt.en: A grasshopper on a leaf
image.alt.vi: Con châu chấu trên lá

## Thưởng

### caterpillar_card
id: efaca1df-8817-467c-9025-4c4406f78764
set: animals
rarity: common
name.en: Caterpillar
name.vi: Con sâu
tag.en: A leaf eater
tag.vi: Ăn lá
fact.en: This caterpillar will turn into a butterfly.
fact.vi: Con sâu này lớn lên sẽ hoá thành bướm.
image.brief: Dùng lại hình `explore_plant_food`. Từ khoá tìm ảnh (EN): cabbage white caterpillar eating leaf
image.alt.en: A caterpillar on a cabbage leaf
image.alt.vi: Con sâu trên lá cải
> [CẦN KIỂM] Sâu bướm cải trắng hoá nhộng rồi thành bướm cải trắng. Câu nói "con sâu này" vì không phải con sâu nào cũng thành bướm (nhiều loài thành bướm đêm); người chọn ảnh phải ghi đúng loài. Vòng đời đầy đủ để dành chủ đề *Lớn lên* (Explorer số 8 trong danh mục; bài 4 dùng đúng loài bướm cải trắng cho trứng, sâu, nhộng, bướm).

## Ghi chú cho hoạ sĩ

- **Loại hình:** ảnh chụp thật, cộng ba hình ghép từ ảnh đã có (`explore_arrow`, `explore_chain`, `q6`).
- **Ảnh cần tìm (năm):**
  - Khởi động (một): chuột đồng (`w2`, hình gốc cho bài ba, bốn).
  - Học (một): sâu bướm cải trắng trên lá cải.
  - Chơi (ba): lá cải (không có sâu); đống rơm; sâu xanh bướm cải trắng cho giỏ "Food for caterpillars" (mới, SK-071 bước 2, brief ở `#### group tray_caterpillar`). Châu chấu đan lá dừa bỏ cùng món bẫy (ảnh đã có, mục ảnh xem dòng "Màn giỏ").
- **Hình ghép (ba):** mỗi món một ảnh vuông cùng cỡ, mũi tên đậm chỉ sang phải, khung 4:3, không chữ (`_topic.md`, Quy ước hình mục hai). `q6` là `explore_arrow` đổi chỗ hai ảnh, mũi tên giữ nguyên chiều; không thêm dấu gì báo sai.
- **Ảnh khó:** chuột đồng sống, sạch, không bẫy; sâu đúng loài bướm cải trắng (cả ảnh giỏ mới).
- **q4 (`order_sequence`):** lá cải, sâu, chim sẻ cắt vuông, cùng cỡ vật trong khung. Thẻ sâu cắt sát con sâu, thẻ lá cải không có sâu.
- **Màu:** Học: thức ăn từ cây `gi_dong`, thức ăn từ con vật `vang_hoe`, mũi tên `cham`, chuỗi thức ăn `nau_dat`. Giỏ: thức ăn của ếch `vang_hoe`, của sâu `gi_dong`, của trâu `cham`.
- **Màn giỏ (SK-071 bước 2):** ảnh giỏ là con vật ăn, khác loài với mọi thẻ: "Food for frogs" là ếch nhìn thẳng của ô Học "Food from animals" (thẻ: châu chấu, giun); "Food for caterpillars" là ảnh sâu mới (thẻ: lá cải; ảnh giỏ không được thấy rõ lá cải); "Food for buffaloes" là trâu bên suối của câu q5 (thẻ: cỏ, rơm). Ảnh giỏ khung gần 4:3 (~93×74). Mục ảnh mới designer thêm: `tray.tray_frog` (`same_as` ô Học), `tray.tray_buffalo` (`same_as` `q5.q5_buffalo`), `tray.tray_caterpillar` (ảnh mới). Giữ `tray.tray_hat` (bốn bài *Thời tiết và các mùa* trỏ tới); bỏ `tray.tray_toy_grasshopper` nếu không chỗ nào khác trỏ tới. Giỏ sâu xanh và thẻ giun cùng thân dài, mềm: sâu xanh lá, giun hồng nâu trên đất, không lẫn ở cỡ thẻ; designer xem lại khi có ảnh.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; chốt sau khi phiên chính chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `q4_frog` ếch nhìn thẳng | ô Học "Food from animals", giỏ "Food for frogs" (cộng phần ghép trong `explore_chain`) | 2 |
  | sâu xanh mới | giỏ "Food for caterpillars" | 1 |
  | `w1_buffalo` trâu bên suối | q5_buffalo, giỏ "Food for buffaloes" | 2 |
  | `explore_plant_food` sâu trên lá cải (không dùng ở giỏ) | ô Học, q4_caterpillar, từ `caterpillar`, thẻ thưởng | 4 (quá luật 7 từ trước; SK-077) |
  | `tray_cabbage` lá cải | thẻ, q1_cabbage, q3_cabbage (cộng phần ghép bài bốn) | 3 (SK-161: thẻ `q4_cabbage` có ảnh riêng, xem brief ở thẻ; mục ảnh `q4.q4_cabbage` đổi từ `same_as` sang ảnh mới) |
  | `explore_insects` châu chấu | thẻ, q3_grasshopper, q5_grasshopper, từ `grasshopper` (cộng ba hình ghép) | 4 (quá luật 7 từ trước; SK-077) |
  | `q1_worm` giun | thẻ, q1_worm | 2 |
  | `tray_grass` cỏ | thẻ, q3_grass (cộng ba hình ghép) | 2 |
  | `tray_straw` rơm | thẻ | 1 |

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm), `word_list` (food_chain, arrow).
  - Chơi: `sort_into_groups` (SK-071 bước 2): ba giỏ (`tray_frog`, `tray_caterpillar`, `tray_buffalo`, theo thứ tự mở), năm thẻ (hai, một, hai), không món bẫy.
  - Khởi động: `single_choice` (w1, hai lựa chọn, ôn bài một), `true_false` (w2 Đúng, ôn chủ đề số một bài hai).
  - Quiz: `single_choice` (q1, q3, q5), `true_false` (q2 Đúng, q6 Sai), `order_sequence` (q4). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`arrow_means_eats`).
- **Vị trí đáp án đúng:** hết hiệu lực 15/11 (SK-047, app xáo lựa chọn và thẻ xếp thứ tự). q4 thứ tự đúng: lá cải, sâu, chim sẻ.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Frog food" mở; chạm Lá cải → thẻ về kệ, đọc `feedback` ("Who makes little holes in these leaves?"); chạm Con châu chấu, Con giun → giỏ đóng, giỏ "Caterpillar food" mở; chạm Cỏ → thẻ về kệ, đọc `feedback` ("Who chews this in the field?"); chạm Lá cải → giỏ đóng, giỏ "Buffalo food" mở; chạm Cỏ, Rơm → `done` và mũi tên sang Quiz.
- **SK-081 (đề xuất cho PM):** mục tiêu bài này là "xếp chuỗi theo thứ tự". Nếu luật R2 (hai bài liền nhau không cùng dạng Chơi) buộc bài một và bài hai khác dạng, bài này hợp `arrange_board/row` (cỏ, châu chấu, ếch). Giỏ hiện tại dùng được tới khi đó.
- **`order_sequence` Explorer:** đề xuất ô đặt thẻ có mũi tên chỉ sang phải giữa các ô (`_topic.md`, Đề xuất cho ios-dev). Nếu app xáo thẻ thì càng tốt.
- **q6 dùng hình câu hỏi:** câu `true_false` Explorer hiện hình câu (khung 4:3), nên hình chuỗi ngược phải hiện đủ. Nhờ kiểm trên iPhone nhỏ: ba món nhỏ vẫn nhận ra được.
- **Từ EN có thể ngoài Starters/Movers:** food chain, arrow, grasshopper, caterpillar, cabbage, sparrow, egret, straw, tongue, eater, wriggles, farmers.
