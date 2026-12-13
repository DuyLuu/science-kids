---
id: 8db91ce2-91ce-42c8-8a9f-cabcae66317d
topic: chuoi-thuc-an
slug: moi-loai-mot-vai
order: 3
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: sequence
---

## Tiêu đề
en: Roles in a food chain
vi: Mỗi loài một vai trong chuỗi thức ăn
> Tên mới, đã vào `content/syllabus.json` (phiên chính đổi 14/11). Tên cũ "Ai ăn ai trong chuỗi thức ăn?" kéo bé về cách đọc mũi tên là "ăn" (misconception của bài hai) và chưa nói tới "vai", trọng tâm của lesson.

## Mục tiêu
en: I can tell each role in a chain.
vi: Em nói được vai của từng cây, từng con vật trong chuỗi thức ăn.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Soi rubric Explorer lô E1 (SK-161, content-editor T, 10/12): bậc sửa tại chỗ; chưa có người duyệt.
> Mục tiêu EN rút còn tám từ (bỏ "food"), vì `validate` 14/11 cảnh báo `age_words_en` (chín từ).
> Ba vai: đầu chuỗi (cây là thức ăn), giữa chuỗi (vừa ăn vừa là thức ăn), cuối chuỗi (ăn con đứng trước). Chuỗi chính: lúa → chuột → cú. Sửa `end_animal_matters_most` ở ý chính ba, ô Học "The whole chain" và câu q6 (gắn key).

## Ý chính
1.en: A plant is food. It starts the chain.
1.vi: Cây là thức ăn. Cây đứng đầu chuỗi.
2.en: The middle animal eats and is food.
2.vi: Con vật ở giữa vừa ăn, vừa là thức ăn.
3.en: Each one needs the one before it.
3.vi: Mỗi con đều cần cây hay con vật đứng trước nó.
> K1–K16 (SK-161, 10/12): bậc sửa tại chỗ. Ý chính không đổi, ghép → ô: ý 1 → Start, ý 2 → Middle, ý 3 → The whole chain; bảng ios-dev [1,2,4] (khớp, `--key-points` không báo). K14 dự kiến 2 (`role`, `food chain`; `mouse`, `owl` là tên nhìn thấy). K6 chữ in kèm `fact` mỗi ô ≤ 15 từ. K8 ba ý ≤ 2 câu, ≤ 8 từ. K16 không số. K11 không phủ định trong đề. Sửa SK-161: ba chỗ ảnh lặp trong lượt (`twice_in_run`: cú ba lần, chuột bốn lần, lúa bốn lần) và thẻ lúa của q5 trùng lựa chọn (`option_and_card`); hint nhắc tên ô ở w2, q3, q4 thành điểm tựa vào vật nhìn thấy (K12); giải thích dài hay chép đề (K13).
> Từ cụ thể tới trừu tượng: vai của cây (thấy được), vai của con ở giữa (phải nghĩ hai việc cùng lúc), rồi ý cả chuỗi dựa vào nhau. Không dùng producer, consumer, predator, prey.

## Khởi động

> Ba câu: w1 bài hai (thức ăn của châu chấu), w2 bài một (gặm cỏ), w3 chủ đề số một bài ba (con cú là chim, có lông vũ).

### w1
id: 71e40147-6d2e-49cf-a4c5-4a10e3944a20
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: chuoi-thuc-an/chuoi-thuc-an-la-gi
prompt.en: What is food for a grasshopper?
prompt.vi: Đâu là thức ăn của con châu chấu?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Remember the Arrow picture.
hint.vi: Em nhớ lại ô Mũi tên nhé.
explanation_correct.en: Yes! A grasshopper nibbles grass and leaves.
explanation_correct.vi: Đúng rồi! Châu chấu gặm cỏ và lá cây.
explanation_wrong.en: Grasshoppers nibble grass and leaves.
explanation_wrong.vi: Châu chấu gặm cỏ và lá cây.
> ôn bài chuoi-thuc-an-la-gi, ô Arrow

#### option w1_grass
correct: true
label.en: grass
label.vi: cỏ
image.brief: Dùng lại hình `q4_grass` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): bundle fresh green grass
image.alt.en: Fresh green grass
image.alt.vi: Cỏ tươi

#### option w1_fish
correct: false
feedback.en: Small fish are food for egrets.
feedback.vi: Cá nhỏ là thức ăn của cò.
label.en: small fish
label.vi: cá nhỏ
image.brief: Dùng lại hình `q4_fish` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): small fish swimming shallow water
image.alt.en: Small fish in water
image.alt.vi: Cá nhỏ dưới nước

### w2
id: ca5b1b0c-6ffc-4f32-a5b3-d26cf46f17c0
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: chuoi-thuc-an/con-vat-kiem-an-the-nao
prompt.en: A buffalo grazes on grass.
prompt.vi: Con trâu gặm cỏ.
image.brief: Dùng lại hình `w1_buffalo` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): water buffalo drinking stream horns
image.alt.en: A water buffalo
image.alt.vi: Con trâu
answer: true
hint.en: Think of the buffalo in the field.
hint.vi: Em nghĩ tới con trâu ngoài đồng nhé.
explanation_correct.en: Yes! A buffalo finds grass in the field.
explanation_correct.vi: Đúng rồi! Trâu tự tìm cỏ ngoài đồng.
explanation_wrong.en: A buffalo finds its own grass.
explanation_wrong.vi: Trâu tự tìm cỏ để ăn.
> ôn bài con-vat-kiem-an-the-nao, ô Graze
feedback_false.en: A buffalo chews grass in the field.
feedback_false.vi: Trâu nhai cỏ ngoài đồng.
> Hình là trâu uống nước bên suối, không phải trâu gặm cỏ (bằng chứng).

### w3
id: 2b1007aa-6a16-4b2f-b754-16a2f67435de
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/chim-va-bo-sat
prompt.en: An owl has fur, like a cat.
prompt.vi: Con cú có lông giống con mèo.
image.brief: Dùng lại hình `explore_hunt` ở bài `chuoi-thuc-an/con-vat-kiem-an-the-nao`. Từ khoá tìm ảnh (EN): owl perched branch wild
image.alt.en: An owl on a branch
image.alt.vi: Con cú đậu trên cành
answer: false
hint.en: Look at the owl's wings.
hint.vi: Em nhìn đôi cánh của con cú nhé.
explanation_correct.en: An owl is a bird. It has feathers.
explanation_correct.vi: Cú là chim. Cú có lông vũ.
explanation_wrong.en: An owl has soft feathers.
explanation_wrong.vi: Cú có lông vũ mềm.
> ôn bài chim-va-bo-sat, ô Birds
feedback_true.en: An owl has soft feathers, like other birds.
feedback_true.vi: Cú có lông vũ mềm, giống các loài chim khác.
> Ôn dấu hiệu "chim có lông vũ" của chủ đề số một bài ba bằng con cú (con vật chính của bài này). Bé hay thấy lông cú mềm, xù như lông mèo. Theo bảng Tên gọi chủ đề số một: "lông" cho thú, "lông vũ" cho chim.
> Đáp án Sai: giải thích khi đúng không mở đầu bằng "Yes!".

## Học

> Câu hỏi trục: What does each one do in a food chain? · Mỗi loài làm gì trong chuỗi thức ăn?
> Trật tự ô (K5): chuỗi kể theo chuỗi lúa → chuột → cú: Start, Middle, End, rồi The whole chain gom lại; mỗi ô trả lời trục bằng một vai.
> Bốn ô theo chuỗi lúa → chuột → cú: đầu chuỗi, giữa chuỗi, cuối chuỗi, cả chuỗi. Ba ô đầu mỗi ô một ảnh; ô cuối là hình ghép cả chuỗi.
> SK-070 lô 2 (26/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Ví dụ ba ô "The whole chain" ("so the owl needs rice, too") nay là `fact` ô đó, nói bằng chữ khác ("Rice even helps feed the owl!"); câu q6 vẫn áp sang chuỗi khác (cỏ, châu chấu, ếch). Các câu khác dựa vào câu chính: q1 (ô "Start"), q2, q3 (ô "End"), q4 (ô "Middle"). Ví dụ ba ô "End" ("nothing eats the owl") chỉ còn ở phản hồi lựa chọn cú câu q4. Bảng hệ quả ở SK-070 mục "Content-editor lô 2".

### explore
id: 2c07e910-67d5-431f-a37b-4724b1339904
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_start
label.en: Start
label.vi: Đầu chuỗi
color: gi_dong
sentence.en: Rice is food. It starts the chain.
sentence.vi: Lúa là thức ăn. Lúa đứng đầu chuỗi.
fact.en: Rice needs lots of sun to grow.
fact.vi: Cây lúa cần thật nhiều nắng để lớn.
> [CẦN KIỂM] Cây lúa cần nhiều ánh nắng để lớn và cho hạt. Nguồn (đã mở 26/11): FAO, AGRIS, Mercado và cộng sự 2018 (nghiên cứu lúa ở Philippines), https://agris.fao.org/search/en/records/64746aea425ec3c088f0576a ("Solar radiation is one of the environmental factors that limit the formation of yield components in rice"); National Geographic Education, "Photosynthesis", https://education.nationalgeographic.org/resource/photosynthesis/ ("plants use sunlight, water, and carbon dioxide to create oxygen and energy in the form of sugar."). Phụ (cùng FAO): https://www.fao.org/4/y5682e/y5682e0g.htm ("This climate is favourable for high photosynthetic rates and high rice yields."). **Nguồn hơi yếu:** trang một là bản tóm tắt nghiên cứu, trang hai nói cây nói chung; câu giữ vì hai trang cùng chiều. Tester mở lại; nếu chưa đủ thì đổi câu. SK-111 giữ cờ: chính dòng này ghi nguồn hơi yếu (tóm tắt nghiên cứu, trang nói cây nói chung).
> Chỉ nói "cây lấy nắng" (brief PM lô 2), không nói "cây tự làm ra thức ăn" (để dành Discoverer, `_topic.md` mục Để dành). Hợp ảnh: lúa chín dưới nắng.
image.brief: [ảnh] Cận cảnh mấy bông lúa chín vàng trĩu hạt trên ruộng, ảnh ngang, nền ruộng lúa mờ; không có người, không có chim, chuột hay côn trùng, không có chữ. Từ khoá tìm ảnh (EN): ripe rice ears close up paddy
image.alt.en: Ripe rice in a field
image.alt.vi: Bông lúa chín ngoài đồng
examples.1.en: every chain starts with a plant
examples.1.vi: chuỗi nào cũng bắt đầu từ cây
examples.2.en: grass starts a chain, too
examples.2.vi: cỏ cũng đứng đầu chuỗi
> Hình gốc cây lúa cho bài ba, bốn (món kệ, thẻ thứ tự, lựa chọn, hình ghép). Ảnh ngang để vừa thẻ 5:2.

#### group explore_middle
label.en: Middle
label.vi: Giữa chuỗi
color: vang_hoe
sentence.en: A mouse eats rice. It is food, too.
sentence.vi: Chuột ăn lúa. Chuột cũng là thức ăn.
fact.en: Mice can squeeze through tiny holes.
fact.vi: Những chú chuột lách được qua lỗ rất nhỏ.
> [CẦN KIỂM] Chuột lách được qua khe hở rất nhỏ (cỡ hơn sáu mi-li-mét). Nguồn (đã mở 26/11): University of California IPM, "House Mouse", https://ipm.ucanr.edu/home-and-landscape/house-mouse/ ("House mice can squeeze under gaps ¼ inch tall, and through openings 3/8 inch wide."); US Centers for Disease Control and Prevention, "How to Seal Up to Prevent Rodents", https://www.cdc.gov/healthy-pets/rodent-control/seal-up.html ("Mice can fit through a hole the width of a pencil"). Chữ bé nghe không có số. SK-111 giữ cờ: dòng số liệu (cỡ khe); nguồn đỡ, chờ người kiểm.
> Không trùng `fact` thẻ chuột (răng cửa mọc suốt đời) và câu ví dụ từ `mouse`. Không rủ bé bắt chuột. Luật 7: ảnh chuột ngồi trên đất, không thấy lỗ.
image.brief: Dùng lại hình `w2` ở bài `chuoi-thuc-an/chuoi-thuc-an-la-gi`. Từ khoá tìm ảnh (EN): rice field rat sitting ground
image.alt.en: A mouse on the ground
image.alt.vi: Con chuột trên mặt đất
examples.1.en: rice is food for the mouse
examples.1.vi: lúa là thức ăn của chuột
examples.2.en: the mouse is food for the owl
examples.2.vi: chuột là thức ăn của cú
examples.3.en: a grasshopper is often in the middle
examples.3.vi: châu chấu cũng hay đứng giữa chuỗi
> Đã kiểm E2 (kiến thức phổ thông): Chuột đồng ăn lúa, hạt và mầm cỏ (biên tập nhớ).

#### group explore_end
label.en: End
label.vi: Cuối chuỗi
color: cham
sentence.en: The owl eats the mouse.
sentence.vi: Cú ăn chuột.
fact.en: An owl sees well in the dark.
fact.vi: Con cú nhìn rõ trong bóng tối.
> Đã kiểm SK-111 (Smithsonian National Zoo, American Bird Conservancy) Cú có đôi mắt rất to, nhìn tốt khi trời tối. Nguồn (đã mở 26/11): Smithsonian's National Zoo, "Barred owl", https://nationalzoo.si.edu/animals/barred-owl ("Like most owls, they have large eyes, allowing them to see well in their nocturnal hunting grounds."); American Bird Conservancy, "Owl Be Seeing You", https://abcbirds.org/news/owl-be-seeing-you-amazing-facts-about-owl-eyes/ ("Owls' enormous eyes help them take in enough light to see, even after the sun sets."). Trang hai cũng nói cú không thấy trong bóng tối hoàn toàn: câu nói "in the dark", không nói "total darkness".
> Không trùng `fact` thẻ cú bài một (quay đầu) và `fact` ô "Hunt" bài một (mặt hứng tiếng). Ảnh cú mắt mở to: khớp.
image.brief: Dùng lại hình `explore_hunt` ở bài `chuoi-thuc-an/con-vat-kiem-an-the-nao`. Từ khoá tìm ảnh (EN): owl perched branch wild
image.alt.en: An owl on a branch
image.alt.vi: Con cú đậu trên cành
examples.1.en: the owl is at the end
examples.1.vi: cú đứng cuối chuỗi
examples.2.en: a frog can be at the end, too
examples.2.vi: ếch cũng có thể đứng cuối chuỗi
examples.3.en: in this chain, nothing eats the owl
examples.3.vi: trong chuỗi này, không con nào ăn cú
> Ví dụ ba nói "trong chuỗi này", vì ở chuỗi khác vẫn có con ăn cú; bài bốn dạy một con vật có mặt trong nhiều chuỗi.

#### group explore_whole
label.en: The whole chain
label.vi: Cả chuỗi
color: nau_dat
sentence.en: Each one needs the one before it.
sentence.vi: Mỗi con đều cần cây hay con vật đứng trước nó.
fact.en: Rice even helps feed the owl!
fact.vi: Cây lúa còn giúp nuôi cả con cú đấy!
> Đã kiểm SK-111 (National Geographic Education, Science Learning Hub) Trong chuỗi lúa, chuột, cú, thức ăn (năng lượng) đi từ cây tới con ăn cuối chuỗi. Nguồn (đã mở 26/11): National Geographic Education, "Food Chain", https://education.nationalgeographic.org/resource/food-chain/ ("Each food chain is a possible pathway that energy and nutrients can follow through the ecosystem."); Science Learning Hub (New Zealand), "Marine food webs", https://www.sciencelearn.org.nz/resources/143-food-webs (top predators are "supported by millions of primary producers from the base of the food web"). Nguyên lý chung; không trang nào nói riêng lúa và cú.
> `fact` mang ý ví dụ ba ("so the owl needs rice, too"), chữ khác, kèm điều bất ngờ (cú không ăn lúa mà vẫn cần lúa). Câu q6 (`end_animal_matters_most`) hỏi cùng ý trên chuỗi khác (ếch cần cỏ), không dùng chữ "needs … too" của `fact`, nên vẫn là áp dụng (DOK 2).
image.brief: [sơ đồ ghép ảnh] Khung 4:3, ba ảnh vuông cùng cỡ xếp một hàng từ trái sang phải: lúa (`explore_start`), chuột (`chuoi-thuc-an-la-gi/w2`), cú (`con-vat-kiem-an-the-nao/explore_hunt`); giữa hai ảnh là mũi tên chỉ sang phải, cùng kiểu với `chuoi-thuc-an-la-gi/explore_arrow`; nền giấy trơn; không có chữ, không có số.
image.alt.en: Rice, a mouse, then an owl
image.alt.vi: Lúa, con chuột, rồi con cú
examples.1.en: the mouse needs rice
examples.1.vi: chuột cần lúa
examples.2.en: the owl needs mice
examples.2.vi: cú cần chuột
examples.3.en: so the owl needs rice, too
examples.3.vi: vậy cú cũng cần lúa
> Câu q6 hỏi cùng ý trên một chuỗi khác (cỏ, châu chấu, ếch), để câu đó là áp dụng, không chỉ nhắc lại ví dụ ba (từ SK-070 lô 2 là `fact` ô này).

### new_words
id: ef9c2a23-db8a-4de7-91b5-f31b738f8211
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: role, mouse

## Chơi

> SK-080 đợt 1 (content-editor 29/11 chiều, nháp AI): ráp hình `arrange_board` `row`, đúng layout ghi chờ ở SK-071 bước 2. Ba ô theo chuỗi chính của bài lúa → chuột → cú, ba thẻ bé đặt, không ô mốc (bậc 2 của Explorer: ba thẻ, có hoặc không mốc; chủ đề bốn bài, bài 3 ở giữa). App tự vẽ hai mũi tên; Explorer không nhãn mũi tên.
> Chế độ từng ô một (`arrange_mode: one_slot_at_a_time`): ô đầu sáng, bé chạm thẻ là thẻ vào ô đang sáng; sai thì thẻ nảy về và app tự đọc `feedback` của thẻ đó; sai hai lần ở một ô thì thẻ đúng sáng lên. Không nút Xong.
> Trò chơi dùng ngay ba ý chính: cây đứng đầu chuỗi, con ở giữa vừa ăn vừa là thức ăn, mỗi con cần con đứng trước. Ba thẻ là ba ảnh ô Học (cùng ảnh chụp).
> Bỏ khay cũ (SK-078). Món bẫy chuột đồ chơi, tượng cú gỗ (hai ảnh mới chỉ ở khay) bỏ; grep 29/11 không bài nào trỏ khoá khay bài này. Cỏ, châu chấu không làm thẻ thừa (Explorer không có thẻ nhiễu, đề xuất SK-080 mục 3); châu chấu vẫn ở câu q5 (`order_sequence` lúa → châu chấu → ếch), cỏ ở câu q3.
> Câu q5 xếp một chuỗi ba thẻ khác (lúa → châu chấu → ếch), nên bảng này không làm sẵn đáp án câu q5; câu q1, q3, q4 dùng lại ba ảnh này (đã như thế từ trước, ảnh của chuỗi chính).

### arrange
id: f68865c0-c581-4945-a5de-3a5dfdce7a67
type: arrange_board
version: 1
layout: row
prompt.en: Make the food chain.
prompt.vi: Em xếp chuỗi thức ăn nhé.
messages.start.en: Tap what starts the chain.
messages.start.vi: Em chạm vào thứ đứng đầu chuỗi.
messages.done.en: Rice, mouse, owl. Each needs the one before.
messages.done.vi: Lúa, chuột, cú. Mỗi con cần cây hay con đứng trước.

#### slot arrange_s1
answer: arrange_rice

#### slot arrange_s2
answer: arrange_mouse

#### slot arrange_s3
answer: arrange_owl

#### card arrange_rice
label.en: Rice plant
label.vi: Cây lúa
image.brief: Dùng lại hình `explore_start`. Từ khoá tìm ảnh (EN): ripe rice ears close up paddy
image.alt.en: Ripe rice in a field
image.alt.vi: Bông lúa chín ngoài đồng
feedback.en: Does rice eat anything?
feedback.vi: Cây lúa có ăn gì không nhỉ?

#### card arrange_mouse
label.en: Mouse
label.vi: Con chuột
image.brief: Dùng lại hình `w2` ở bài `chuoi-thuc-an/chuoi-thuc-an-la-gi`. Từ khoá tìm ảnh (EN): rice field rat sitting ground
image.alt.en: A mouse on the ground
image.alt.vi: Con chuột trên mặt đất
feedback.en: What does a mouse eat?
feedback.vi: Con chuột ăn gì nhỉ?

#### card arrange_owl
label.en: Owl
label.vi: Con cú
image.brief: Dùng lại hình `explore_hunt` ở bài `chuoi-thuc-an/con-vat-kiem-an-the-nao`. Từ khoá tìm ảnh (EN): owl perched branch wild
image.alt.en: An owl on a branch
image.alt.vi: Con cú đậu trên cành
feedback.en: What does an owl eat?
feedback.vi: Con cú ăn gì nhỉ?
> Explorer không đọc chữ: thẻ chỉ có ảnh; `label` là tên app đọc sau khi bé chạm, và là nhãn VoiceOver. `feedback` bốn tới năm từ EN, hỏi điều bé đã học ở ô Học, không nói ô nào. `prompt` bốn từ, `start` năm từ, `done` hai câu ba và sáu từ (màn mười lăm từ trở xuống). Mọi chữ mới trừ ba `label` (đã có clip ở khay cũ), **cần clip** EN và VI.
> Đã kiểm E2 (kiến thức phổ thông): Cú ăn chuột (như ô Học "End"); chuột đồng ăn lúa (biên tập nhớ, đã ghi ở ô "Middle").

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q3, q4; ba lựa chọn), `true_false` (q2, q6), `order_sequence` (q5, ba thẻ).

### q1
id: b40ba846-2a8a-4861-8661-7b221d006024
format: single_choice
version: 2
dok: 1
prompt.en: Which one starts a food chain?
prompt.vi: Đâu là thứ đứng đầu chuỗi thức ăn?
image.brief: Dùng lại hình `q1` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): village pond duckweed bank
image.alt.en: A pond in a village
image.alt.vi: Cái ao ở làng quê
hint.en: Look for the plant.
hint.vi: Em tìm cái cây nhé.
explanation_correct.en: Yes! Rice is food for many animals.
explanation_correct.vi: Đúng rồi! Cây lúa là thức ăn của nhiều con vật.
explanation_wrong.en: A chain starts with a plant.
explanation_wrong.vi: Chuỗi bắt đầu từ một cây.
> dựa trên ô Start
> SK-161: q1 lên version 2: hai lựa chọn con vật là trâu và gà (trước: cú và chuột) để cú và chuột không xuất hiện thêm ở q1; cú chỉ còn w3, q4; chuột chỉ còn q3, q4. Cả hai lựa chọn mới là con vật bé đã gặp (trâu ở w2, gà ở bài con-vat-kiem-an-the-nao).

#### option q1_buffalo
correct: false
feedback.en: A buffalo eats grass in the field.
feedback.vi: Trâu ăn cỏ ngoài đồng.
label.en: buffalo
label.vi: con trâu
image.brief: Dùng lại hình `w1_buffalo` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): water buffalo drinking stream horns
image.alt.en: A water buffalo
image.alt.vi: Con trâu

#### option q1_hen
correct: false
feedback.en: A hen finds worms and seeds.
feedback.vi: Gà bới giun và nhặt hạt.
label.en: hen
label.vi: con gà
image.brief: Dùng lại hình `w3_hen` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): brown hen standing farmyard side view
image.alt.en: A hen in a yard
image.alt.vi: Con gà mái trong sân

#### option q1_rice
correct: true
label.en: rice
label.vi: cây lúa
image.brief: Dùng lại hình `explore_start`. Từ khoá tìm ảnh (EN): ripe rice ears close up paddy
image.alt.en: Ripe rice in a field
image.alt.vi: Bông lúa chín ngoài đồng

### q2
id: 18f4bfac-7f84-4abb-b94f-e77bb55beda5
format: true_false
version: 1
dok: 1
prompt.en: The owl is food for the mouse.
prompt.vi: Cú là thức ăn của chuột.
image.brief: Dùng lại hình `w1` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): rice field wind waves Vietnam
image.alt.en: Wind blowing over a rice field
image.alt.vi: Gió thổi trên cánh đồng lúa
answer: false
hint.en: Remember where the owl is in the chain.
hint.vi: Em nhớ lại con cú đứng ở đâu trong chuỗi nhé.
explanation_correct.en: A mouse is food for the owl.
explanation_correct.vi: Chuột là thức ăn của cú.
explanation_wrong.en: The owl hunts mice at night.
explanation_wrong.vi: Cú săn chuột vào ban đêm.
> dựa trên ô End (cú ăn chuột) và ô Middle (chuột cũng là thức ăn)
> SK-161: ảnh câu đổi từ chuột sang cánh đồng lúa (chuột đã hai lần ở q3, q4); không bump version (chữ, đáp án giữ).
feedback_true.en: An owl catches and eats mice.
feedback_true.vi: Cú bắt chuột để ăn.
> Hỏi lại chiều "là thức ăn của" (`arrow_means_eats` của bài hai, không gắn key) bằng lời: câu đảo vai cú và chuột. Đáp án Sai: giải thích khi đúng không mở đầu bằng "Yes!".

### q3
id: 0fcd2e5a-d3b7-40ce-b72e-2a58bcf3acd2
format: single_choice
version: 2
dok: 1
prompt.en: What is food for the owl?
prompt.vi: Đâu là thức ăn của con cú?
image.brief: Dùng lại hình `q1` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): village pond duckweed bank
image.alt.en: A pond in a village
image.alt.vi: Cái ao ở làng quê
hint.en: Think of what an owl hunts at night.
hint.vi: Em nghĩ xem ban đêm cú săn con gì nhé.
explanation_correct.en: Yes! An owl hunts mice at night.
explanation_correct.vi: Đúng rồi! Cú săn chuột vào ban đêm.
explanation_wrong.en: Owls hunt mice in the field.
explanation_wrong.vi: Cú săn chuột ngoài đồng.
> dựa trên ô End
> Hai lựa chọn sai là hai cây (cỏ, lá cải), để bé phân biệt "cây" với "thức ăn của con cuối".
> SK-161: q3 lên version 2: lựa chọn `q3_rice` đổi thành `q3_cabbage` (lúa xuất hiện bốn lần trong lượt: q1, q3, q4 và thẻ q5). Lá cải là ảnh `tray_cabbage` của bài chuoi-thuc-an-la-gi (bé đã gặp).

#### option q3_mouse
correct: true
label.en: mouse
label.vi: con chuột
image.brief: Dùng lại hình `w2` ở bài `chuoi-thuc-an/chuoi-thuc-an-la-gi`. Từ khoá tìm ảnh (EN): rice field rat sitting ground
image.alt.en: A mouse on the ground
image.alt.vi: Con chuột trên mặt đất

#### option q3_cabbage
correct: false
feedback.en: A cabbage leaf is a plant.
feedback.vi: Lá cải là một loại cây.
label.en: cabbage leaf
label.vi: lá cải
image.brief: Dùng lại hình `tray_cabbage` ở bài `chuoi-thuc-an/chuoi-thuc-an-la-gi`. Từ khoá tìm ảnh (EN): green cabbage leaf vegetable garden
image.alt.en: A green cabbage leaf
image.alt.vi: Lá cải xanh

#### option q3_grass
correct: false
feedback.en: Grass is food for grasshoppers and buffaloes.
feedback.vi: Cỏ là thức ăn của châu chấu và trâu.
label.en: grass
label.vi: cỏ
image.brief: Dùng lại hình `q4_grass` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): bundle fresh green grass
image.alt.en: Fresh green grass
image.alt.vi: Cỏ tươi

### q4
id: c005513d-6f34-4e9e-8ae4-ea024fbd2d28
format: single_choice
version: 1
dok: 2
prompt.en: Rice, mouse, owl. Whose role is to eat and be food?
prompt.vi: Lúa, chuột, cú. Con nào có vai vừa ăn, vừa là thức ăn?
image.brief: Dùng lại hình `q3` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): village house yard Vietnam morning
image.alt.en: A yard in a village
image.alt.vi: Sân nhà ở làng quê
hint.en: Think of what eats the rice.
hint.vi: Em nghĩ xem con nào ăn lúa nhé.
explanation_correct.en: Yes! Mice eat rice. Owls eat mice.
explanation_correct.vi: Đúng rồi! Chuột ăn lúa, rồi cú ăn chuột.
> dựa trên ô Middle
> E2 (content-editor 29/11 tối, nháp AI; SK-082 danh sách E2 #3 bài 3 · q4): thêm từ core `role` vào câu hỏi ("Whose role is…"). Giữ ý hai, ô q4, `single_choice`, DOK 2, ba lựa chọn, đáp án, giải thích. Hai câu EN ba và bảy từ. Đổi chữ: `prompt`.
explanation_wrong.en: It eats rice, and owls eat it.
explanation_wrong.vi: Chuột ăn lúa, và cú ăn chuột.
> DOK 2: nói vai của từng món trong chuỗi bé nghe bằng lời. Hai câu EN ba và sáu từ, cả màn chín từ.
> Thẻ đúng (chuột) đặt thứ ba, không đặt ở giữa: bé vừa nghe "lúa, chuột, cú" sẽ không chọn được theo vị trí.
> SK-047 (15/11): ghi chú vị trí trên hết hiệu lực, app xáo lựa chọn; có lúc thẻ chuột nằm giữa. "in the middle" trong giải thích là giữa chuỗi, không phải giữa màn.

#### option q4_owl
correct: false
feedback.en: In this chain, nothing eats the owl.
feedback.vi: Trong chuỗi này, không con nào ăn cú.
label.en: owl
label.vi: con cú
image.brief: Dùng lại hình `explore_hunt` ở bài `chuoi-thuc-an/con-vat-kiem-an-the-nao`. Từ khoá tìm ảnh (EN): owl perched branch wild
image.alt.en: An owl on a branch
image.alt.vi: Con cú đậu trên cành

#### option q4_rice
correct: false
feedback.en: Rice is a plant and eats nothing.
feedback.vi: Lúa là cây, lúa không ăn gì cả.
label.en: rice
label.vi: cây lúa
image.brief: Dùng lại hình `explore_start`. Từ khoá tìm ảnh (EN): ripe rice ears close up paddy
image.alt.en: Ripe rice in a field
image.alt.vi: Bông lúa chín ngoài đồng
> [CẦN KIỂM] "Cây không ăn" là cách nói cho bé năm tuổi (cây tự làm ra thức ăn, để dành chủ đề Discoverer). Người chuyên môn xem có chấp nhận không.

#### option q4_mouse
correct: true
label.en: mouse
label.vi: con chuột
image.brief: Dùng lại hình `w2` ở bài `chuoi-thuc-an/chuoi-thuc-an-la-gi`. Từ khoá tìm ảnh (EN): rice field rat sitting ground
image.alt.en: A small animal with brown-gray fur
image.alt.vi: Con vật nhỏ, lông nâu xám

### q5
id: 11a0a219-46e7-4a30-a6f7-1623fffc29d4
format: order_sequence
version: 1
dok: 2
prompt.en: Tap the food chain in order.
prompt.vi: Em chạm theo thứ tự của chuỗi thức ăn nhé.
image.brief: Dùng lại hình `q3` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): village house yard Vietnam morning
image.alt.en: A yard in a village
image.alt.vi: Sân nhà ở làng quê
answer: q5_rice, q5_grasshopper, q5_frog
hint.en: Start with the plant.
hint.vi: Em bắt đầu từ cây nhé.
explanation_correct.en: Yes! In rice fields, frogs eat grasshoppers.
explanation_correct.vi: Đúng rồi! Ngoài ruộng lúa, ếch bắt châu chấu.
explanation_wrong.en: Rice first, then two eaters.
explanation_wrong.vi: Cây lúa đứng đầu, rồi đến hai con ăn.
> dựa trên ô Start (cây đứng đầu) và bài chuoi-thuc-an-la-gi, ô Food from animals (ếch ăn châu chấu)
> DOK 2: xếp một chuỗi mới ở ruộng lúa, ghép điều đã học ở bài hai (ếch ăn châu chấu) với cây lúa của bài này. Thẻ trong file không theo thứ tự đúng.
> Đã kiểm E2 (kiến thức phổ thông): Châu chấu ăn lá lúa (biên tập nhớ: châu chấu là loài hại lúa).

#### item q5_frog
label.en: frog
label.vi: con ếch
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước

#### item q5_rice
label.en: rice
label.vi: cây lúa
image.brief: [ảnh] Một khóm lúa xanh đang đẻ nhánh ngoài ruộng, thấy cả thân và lá từ gốc tới ngọn, thẻ dọc khoảng 0,72:1; khác ảnh bông lúa chín `explore_start` (không có bông chín vàng); không có người, không có con vật, không có chữ. Từ khoá tìm ảnh (EN): green rice plant tillering paddy vertical
image.alt.en: A green rice plant in a paddy
image.alt.vi: Khóm lúa xanh non ngoài ruộng
> SK-161: thẻ `q5_rice` có ảnh riêng vì `explore_start` đã là lựa chọn `q1_rice`, `q4_rice` (`option_and_card`; không để ba lần trong lượt). Chữ, đáp án giữ, không bump version.

#### item q5_grasshopper
label.en: grasshopper
label.vi: con châu chấu
image.brief: Dùng lại hình `explore_insects` ở bài `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`. Từ khoá tìm ảnh (EN): grasshopper on leaf side view
image.alt.en: A grasshopper on a leaf
image.alt.vi: Con châu chấu trên lá

### q6
id: ef711562-519c-4949-b261-64cd72daeaf0
format: true_false
version: 1
dok: 2
misconception: end_animal_matters_most
prompt.en: The frog needs the grass, too.
prompt.vi: Con ếch cũng cần có cỏ.
image.brief: Dùng lại hình `explore_chain` ở bài `chuoi-thuc-an/chuoi-thuc-an-la-gi`.
image.alt.en: Grass, a grasshopper, then a frog
image.alt.vi: Cỏ, con châu chấu, rồi con ếch
answer: true
hint.en: Read the picture from left to right.
hint.vi: Em đọc bức hình từ trái sang phải nhé.
explanation_correct.en: Yes! Every one in the chain matters.
explanation_correct.vi: Đúng rồi! Cây và con nào trong chuỗi cũng quan trọng.
explanation_wrong.en: Grasshoppers eat grass. Frogs eat grasshoppers.
explanation_wrong.vi: Châu chấu ăn cỏ. Ếch ăn châu chấu.
> dựa trên ô The whole chain (nguyên tắc "mỗi con cần cái đứng trước nó") và ô Food from animals của bài chuoi-thuc-an-la-gi (ếch ăn châu chấu); hình câu hỏi cho thấy cả chuỗi cỏ, châu chấu, ếch
> T vòng 2 (SK-161, L4/K10): ô The whole chain không có ếch, châu chấu; trỏ thêm ô Food from animals (A frog eats grasshoppers) và hình chuỗi của chính câu hỏi. Lựa chọn, đáp án không đổi, không bump.
feedback_false.en: Grasshoppers need grass, and frogs need grasshoppers.
feedback_false.vi: Châu chấu cần cỏ, ếch cần châu chấu.
> Câu misconception (`end_animal_matters_most`), bằng hình: hình chuỗi cỏ, châu chấu, ếch của bài hai. Bé còn nghĩ "con cuối chuỗi là quan trọng nhất, chỉ cần con ngay trước nó" sẽ chạm ngón cái xuống (ếch không ăn cỏ).
> DOK 2: áp ý "mỗi con cần cái đứng trước nó" (ô "The whole chain", chuỗi lúa, chuột, cú) sang một chuỗi khác.
> Câu `explanation_wrong` EN thứ hai bảy từ. Hình gốc là hình ghép nên không có dòng từ khoá để chép.

## Từ vựng

### role
id: f883f3c8-2773-42b3-9673-8a6704c177e3
tier: core
term.en: role
term.vi: vai trò
example.en: Each one has a role in a chain.
example.vi: Cây và con vật nào cũng có vai trò trong chuỗi.
image.brief: Dùng lại hình `explore_whole`.
image.alt.en: Rice, a mouse, then an owl
image.alt.vi: Lúa, con chuột, rồi con cú

### mouse
id: 610ab4a5-f95c-496f-878d-85ea68124b83
tier: core
term.en: mouse
term.vi: con chuột
example.en: A mouse eats rice in the field.
example.vi: Chuột ăn lúa ngoài đồng.
image.brief: Dùng lại hình `w2` ở bài `chuoi-thuc-an/chuoi-thuc-an-la-gi`. Từ khoá tìm ảnh (EN): rice field rat sitting ground
image.alt.en: A mouse on the ground
image.alt.vi: Con chuột trên mặt đất

### rice
id: e12d7e98-2883-4d9f-8332-80c9efd1e7a5
tier: extra
term.en: rice
term.vi: cây lúa
example.en: Rice is food for mice and birds.
example.vi: Lúa là thức ăn của chuột và chim.
image.brief: Dùng lại hình `explore_start`. Từ khoá tìm ảnh (EN): ripe rice ears close up paddy
image.alt.en: Ripe rice in a field
image.alt.vi: Bông lúa chín ngoài đồng

### field
id: c49a3bba-f407-45df-b51d-fdc781f6188a
tier: extra
term.en: field
term.vi: cánh đồng
example.en: Owls hunt mice in the field.
example.vi: Cú săn chuột ngoài cánh đồng.
image.brief: Dùng lại hình `w1` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): rice field wind waves Vietnam
image.alt.en: Wind blowing over a rice field
image.alt.vi: Gió thổi trên cánh đồng lúa

## Thưởng

### mouse_card
id: 3fb6beb1-e422-4de8-ac2f-89cdf11e46c2
set: animals
rarity: common
name.en: Field mouse
name.vi: Chuột đồng
tag.en: In the middle of the chain
tag.vi: Đứng giữa chuỗi
fact.en: Its front teeth keep growing all its life.
fact.vi: Răng cửa của chuột dài ra suốt đời.
image.brief: Dùng lại hình `w2` ở bài `chuoi-thuc-an/chuoi-thuc-an-la-gi`. Từ khoá tìm ảnh (EN): rice field rat sitting ground
image.alt.en: A mouse on the ground
image.alt.vi: Con chuột trên mặt đất
> Đã kiểm E2 (kiến thức phổ thông): Răng cửa của loài gặm nhấm mọc dài ra liên tục, chuột gặm để mài răng (biên tập nhớ). Câu EN tám từ. Tên thẻ EN "Field mouse" theo cách gọi trong bài; loài trong ảnh là chuột đồng (rice field rat), xem bảng Tên gọi ở `_topic.md`.

## Ghi chú cho hoạ sĩ

- **Loại hình:** ảnh chụp thật, cộng một hình ghép (`explore_whole`). Hình câu q4, q5 là hình vẽ sân nhà dùng lại của *Hô hấp* (hình câu hỏi, Explorer ẩn ở câu có thẻ).
- **Ảnh cần tìm (ba):**
  - Học (một): bông lúa chín (hình gốc cho bài ba, bốn).
  - Chơi: không còn ảnh mới (29/11, SK-080: khay bỏ, hai món bẫy tượng cú gỗ, chuột đồ chơi bỏ; mục ảnh của chúng trong file chọn ảnh không còn dùng).
- **Chơi `arrange_board` (SK-080, 29/11):** ba thẻ là ba ảnh ô Học (lúa, chuột, cú), crop vuông 1:1 (khung `arrange_card`), con vật, bông lúa ở giữa khung, cùng cỡ; không chữ.
- **Hình ghép (một):** lúa, chuột, cú; cùng kiểu mũi tên và khung với hình ghép bài hai.
- **q1, q3, q4:** lúa, chuột, cú (và cỏ) cùng cỡ vật trong khung 5:2; cú dáng ngang (xem bài một). **SK-161:** q1 nay là lúa, trâu, gà; q3 nay là chuột, lá cải, cỏ (khoá mới `q1_buffalo`, `q1_hen`, `q3_cabbage` đều `same_as`; bỏ `q1_owl`, `q3_rice`; ảnh chuột `q1_mouse` chuyển thành `q3_mouse` ở mục ảnh, vì Explorer #1 `dong-vat-co-vu` `q4_mouse` mượn); ảnh câu q2 đổi sang `ho-hap/vi-sao-ta-phai-tho` `w1`.
- **q5 (`order_sequence`):** lúa, châu chấu, ếch cắt vuông, cùng cỡ. **SK-161:** thẻ `q5_rice` là ảnh mới (khóm lúa xanh, dọc 0,72:1, không có bông chín), thay `same_as` `explore_start`; ảnh ngang của `q1_rice`, `q4_rice` giữ.
- **Màu:** Học: đầu chuỗi `gi_dong`, giữa chuỗi `vang_hoe`, cuối chuỗi `cham`, cả chuỗi `nau_dat`. Chơi: bảng `arrange_board` không dùng màu nhóm.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm), `word_list` (role, mouse).
  - Chơi (SK-080, 29/11): `arrange_board` (`arrange`), `layout: row`, ba ô, ba thẻ bé đặt, không `fixed`. Explorer `one_slot_at_a_time`. `thinking_tool: sequence` ở frontmatter.
  - Khởi động: `single_choice` (w1, hai lựa chọn, ôn bài hai), `true_false` (w2 Đúng, ôn bài một; w3 Sai, ôn chủ đề số một bài ba).
  - Quiz: `single_choice` (q1, q3, q4), `true_false` (q2 Sai, q6 Đúng), `order_sequence` (q5). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`end_animal_matters_most`).
- **Vị trí đáp án đúng:** hết hiệu lực 15/11 (SK-047, app xáo lựa chọn và thẻ xếp thứ tự). q5 thứ tự đúng: lúa, châu chấu, ếch.
- **Màn Chơi, ví dụ để kiểm (SK-080, từng ô một):** mở màn → app đọc `start`, ô một sáng; chạm Con chuột → nảy về, đọc "What does a mouse eat?"; chạm Con cú → nảy về (sai lần hai ở ô này) → thẻ Cây lúa sáng; chạm Cây lúa → vào ô một, ô hai sáng; chạm Con chuột → vào ô hai; chạm Con cú → vào ô ba → đọc `done`, mũi tên sang Quiz, `xp_game_complete`. Không nút Xong.
- **Tên bài mới:** đã có trong `content/syllabus.json` (phiên chính đổi 14/11).
- **Từ EN có thể ngoài Starters/Movers:** role, owl, grasshopper, wooden, carved, ripe.
