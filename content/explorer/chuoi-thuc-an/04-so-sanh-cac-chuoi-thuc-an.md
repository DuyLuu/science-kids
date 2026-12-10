---
id: 686a74bf-bdc9-4cb0-91f4-162c462ebedf
topic: chuoi-thuc-an
slug: so-sanh-cac-chuoi-thuc-an
order: 4
stage: review
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Comparing food chains
vi: So sánh các chuỗi thức ăn
> Giữ đúng tên ở `content/syllabus.json` (`introduction-to-food-chains`, bài số bốn).

## Mục tiêu
en: I can compare two food chains.
vi: Em so sánh được hai chuỗi thức ăn, giống nhau ở đâu, khác nhau ở đâu.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Soi rubric Explorer lô E1 (SK-161, content-editor T, 10/12): bậc sửa tại chỗ; chưa có người duyệt.
> Bài cuối chủ đề (`review`): gom các chuỗi của bài hai, ba để so sánh. Ý mới: một cây hay con vật có mặt trong nhiều chuỗi; mỗi chuỗi chỉ cho thấy một món con vật ăn. Sửa `chain_shows_all_food` ở ô Học "Eats many foods", "Food for many" và câu q6 (gắn key).

## Ý chính
1.en: Every food chain starts with a plant.
1.vi: Chuỗi thức ăn nào cũng bắt đầu từ một cây.
2.en: A plant is food for many animals.
2.vi: Một cây là thức ăn của nhiều con vật.
3.en: Compare: find what is the same and different.
3.vi: So sánh là tìm chỗ giống nhau và chỗ khác nhau.
> Từ cụ thể tới trừu tượng: điểm giống bé đã biết (cây đứng đầu), rồi một cây là thức ăn của nhiều con (một mắt xích có mặt trong nhiều chuỗi), rồi cách so sánh (kỹ năng khoa học của sườn).
> K1–K16 (SK-161, 10/12): bậc sửa tại chỗ. **Ý chính hai đổi** (`key_point_picture`): bản cũ "One animal can be in many chains." · "Một con vật có thể có mặt trong nhiều chuỗi." chỉ chung với ô nào đúng một hai từ (`chain`, `animal`; "one", "can", "many" bị bỏ vì là chữ chức năng) nên không ghép được ô nào. Bản mới chung "food", "animals" với ô "Food for many" ("Rice is food for many animals.") và không chung đủ hai từ với ô khác. Ý "một con vật có mặt trong nhiều chuỗi" vẫn dạy ở `fact` ô "Compare" và câu q2, q4, q5; Mục tiêu bài không đổi. Ghép: ý 1 → Same start (`chain`, `start`, `plant`), ý 2 → Food for many, ý 3 → Compare (`compare`, `same`, `different`); bảng ios-dev [1,2,4]. K14 dự kiến 2 (`compare`, `food chain`; `same`, `different`, `both` là chữ thường theo pm 10/12). K6 chữ in kèm `fact` mỗi ô ≤ 15 từ (ô Eats many foods, Compare đúng 15). K8 ba ý ≤ 2 câu, ≤ 8 từ. K16 không số. K11: "only" ở q6, q4_buffalo là khẳng định (cho phép như q6 đã ghi). Ảnh: sửa `twice_in_run` (châu chấu ba lần: w2, q4, thẻ q5) và `option_and_card` (lúa w1_rice với thẻ q5_rice; châu chấu `q4_grasshopper` với thẻ q5).

## Khởi động

> Ba câu ôn trộn: w1 bài ba (thức ăn của chuột, đặt con cú làm lựa chọn để bắt lỗi đảo chiều), w2 bài hai (đọc mũi tên), w3 chủ đề số một bài sáu (cú ăn thịt).

### w1
id: b55d030d-362c-49b6-80ad-f76f1c37bc66
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: chuoi-thuc-an/moi-loai-mot-vai
prompt.en: What does a mouse eat?
prompt.vi: Chuột ăn gì?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Remember the Middle picture.
hint.vi: Em nhớ lại ô Giữa chuỗi nhé.
explanation_correct.en: Yes! A mouse nibbles rice grains.
explanation_correct.vi: Đúng rồi! Chuột gặm hạt thóc.
explanation_wrong.en: Mice nibble rice grains.
explanation_wrong.vi: Chuột gặm hạt thóc.
> ôn bài moi-loai-mot-vai, ô Middle
> Lựa chọn sai là con cú: bé đọc ngược chiều (cú và chuột) sẽ chọn cú.

#### option w1_owl
correct: false
feedback.en: The owl is the one that eats mice.
feedback.vi: Cú mới là con ăn chuột.
label.en: owl
label.vi: con cú
image.brief: Dùng lại hình `explore_hunt` ở bài `chuoi-thuc-an/con-vat-kiem-an-the-nao`. Từ khoá tìm ảnh (EN): owl perched branch wild
image.alt.en: An owl on a branch
image.alt.vi: Con cú đậu trên cành

#### option w1_rice
correct: true
label.en: rice
label.vi: cây lúa
image.brief: Dùng lại hình `explore_start` ở bài `chuoi-thuc-an/moi-loai-mot-vai`. Từ khoá tìm ảnh (EN): ripe rice ears close up paddy
image.alt.en: Ripe rice in a field
image.alt.vi: Bông lúa chín ngoài đồng

### w2
id: 1e188665-9828-4d22-9ee2-a14fdaa46744
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: chuoi-thuc-an/chuoi-thuc-an-la-gi
prompt.en: Grass is food for a grasshopper.
prompt.vi: Cỏ là thức ăn của châu chấu.
image.brief: Dùng lại hình `explore_insects` ở bài `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`. Từ khoá tìm ảnh (EN): grasshopper on leaf side view
image.alt.en: A grasshopper on a leaf
image.alt.vi: Con châu chấu trên lá
answer: true
hint.en: Remember the Arrow picture.
hint.vi: Em nhớ lại ô Mũi tên nhé.
explanation_correct.en: Yes! The arrow goes from grass to grasshopper.
explanation_correct.vi: Đúng rồi! Mũi tên đi từ cỏ sang châu chấu.
explanation_wrong.en: A grasshopper nibbles grass.
explanation_wrong.vi: Châu chấu gặm cỏ.
> ôn bài chuoi-thuc-an-la-gi, ô Arrow
feedback_false.en: A grasshopper nibbles grass and leaves.
feedback_false.vi: Châu chấu gặm cỏ và lá cây.

### w3
id: 7efadf98-2778-4f81-8e89-32aba56d071e
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/con-vat-an-gi
prompt.en: An owl eats grass.
prompt.vi: Con cú ăn cỏ.
image.brief: Dùng lại hình `explore_hunt` ở bài `chuoi-thuc-an/con-vat-kiem-an-the-nao`. Từ khoá tìm ảnh (EN): owl perched branch wild
image.alt.en: An owl on a branch
image.alt.vi: Con cú đậu trên cành
answer: false
hint.en: Think of what an owl catches at night.
hint.vi: Em nghĩ xem ban đêm cú bắt con gì nhé.
explanation_correct.en: An owl is a meat-eater. It eats mice.
explanation_correct.vi: Cú là con vật ăn thịt. Cú ăn chuột.
explanation_wrong.en: An owl hunts mice at night.
explanation_wrong.vi: Cú săn chuột vào ban đêm.
> ôn bài con-vat-an-gi, ô Meat-eaters
> SK-161 (K12): gợi ý cũ nhắc tên ô "Meat-eaters", là nhóm của đáp án; gợi ý mới chỉ vào việc cú làm ban đêm.
feedback_true.en: An owl hunts mice, not grass.
feedback_true.vi: Cú săn chuột, không ăn cỏ.
> Gợi ý nhắc tên ô Học của chủ đề số một, bài sáu ("Meat-eaters" · "Ăn thịt"). Đáp án Sai: giải thích khi đúng không mở đầu bằng "Yes!".

## Học

> Câu hỏi trục: How are food chains the same and different? · Các chuỗi thức ăn giống và khác nhau thế nào?
> Trật tự ô (K5): chuỗi kể: hai chuỗi giống nhau ở chỗ bắt đầu từ cây (Same start), một cây nuôi nhiều con (Food for many), một con ăn nhiều thứ (Eats many foods), rồi cách so sánh (Compare).
> Bốn ô: cùng bắt đầu từ cây (hai chuỗi khác nhau), một cây là thức ăn của nhiều con, một con ăn nhiều thứ, so sánh hai chuỗi cùng có lúa và chuột. Hai ô "Same start" và "Compare" là hình ghép hai hàng.
> SK-070 lô 2 (26/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Ý quiz cần đã chuyển: "chim sẻ ăn lúa" (ví dụ hai ô "Food for many"; câu q3) vào `fact` ô đó; ý chính hai "một con vật có mặt trong nhiều chuỗi" (trước chỉ ở ví dụ ba ô "Compare") vào `fact` ô "Compare" bằng con chuột (ngoại lệ hai luật 4). "Cò ăn ếch" (câu q2) nay ở `fact` ô "Food from animals" bài hai. Ví dụ bốn ô "Eats many foods" ("one chain shows just one food") không chuyển: câu chính "A frog eats many kinds of insects." đủ để bác câu q6; giải thích q6 dạy lại. Bảng hệ quả ở SK-070 mục "Content-editor lô 2".

### explore
id: ac4d1bd9-5e2a-449d-a67d-66f35f9090c4
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_same
label.en: Same start
label.vi: Cùng bắt đầu
color: gi_dong
sentence.en: Both chains start with a plant.
sentence.vi: Cả hai chuỗi đều bắt đầu từ một cây.
fact.en: In the sea, chains start with tiny plants.
fact.vi: Dưới biển, chuỗi thức ăn bắt đầu từ cây tí hon.
> Đã kiểm SK-111 (NOAA Ocean Service, NASA Earth Observatory) Ở biển, chuỗi thức ăn bắt đầu từ thực vật phù du (sinh vật nhỏ xíu giống cây, sống nhờ nắng). Nguồn (đã mở 26/11): NOAA Ocean Service, "What are phytoplankton?", https://oceanservice.noaa.gov/facts/phyto.html ("Phytoplankton are microscopic marine algae." · "Phytoplankton is the base of several aquatic food webs."); NASA Earth Observatory, "What are Phytoplankton?", https://science.nasa.gov/earth/earth-observatory/what-are-phytoplankton ("most are single-celled plants" · "Phytoplankton are the foundation of the aquatic food web"). NOAA gọi là tảo; "tiny plants" là cách nói cho trẻ, NASA đỡ.
> Ví dụ chung của thế giới (G5). Luật 7: hình ghép hai chuỗi trên cạn, không thấy biển. Cùng khuôn "start with" với câu chính và câu ví dụ từ `same` ("Both chains start with rice."), có chủ ý: bé nghe cùng một quy tắc ở nơi khác.
image.brief: [sơ đồ ghép ảnh] Khung 4:3, hai hàng thẳng cột. Hàng trên dùng lại nguyên `chuoi-thuc-an-la-gi/explore_chain` (cỏ, châu chấu, ếch). Hàng dưới cùng kiểu: lá cải (`chuoi-thuc-an-la-gi/tray_cabbage`), sâu (`chuoi-thuc-an-la-gi/explore_plant_food`, cắt sát con sâu), chim sẻ (`ho-hap/vi-sao-ta-phai-tho/tray_sparrow`); mũi tên chỉ sang phải; nền giấy trơn; không có chữ, không có số.
image.alt.en: Two food chains, each starting with a plant
image.alt.vi: Hai chuỗi thức ăn, chuỗi nào cũng bắt đầu từ cây
examples.1.en: grass, grasshopper, frog
examples.1.vi: cỏ, châu chấu, ếch
examples.2.en: cabbage, caterpillar, sparrow
examples.2.vi: lá cải, con sâu, chim sẻ
examples.3.en: the same: a plant comes first
examples.3.vi: giống nhau: cây đứng đầu
> Hai chuỗi bé đã gặp ở bài hai (ô Học và câu q4).

#### group explore_many
label.en: Food for many
label.vi: Thức ăn của nhiều con
color: vang_hoe
sentence.en: Rice is food for many animals.
sentence.vi: Lúa là thức ăn của nhiều con vật.
fact.en: Birds come in big groups to eat rice.
fact.vi: Chim kéo đến thành đàn đông để ăn lúa.
> T vòng 2b (SK-161, 10/12): designer không có ảnh chim sẻ hợp giấy phép; ảnh ô là chú chim ăn thóc trên bông lúa chín (CC BY 2.0), nên `fact` đổi "Sparrows" → "Birds". Ý chim kéo đàn ăn lúa vẫn đúng chung (nguồn HKBWS, IRRI ở trên). Alt ảnh ô: "A bird eating ripe rice in a field" · "Chú chim ăn thóc trên ruộng lúa chín" (designer ghi ở mục ảnh).
> Đã kiểm SK-111 (HKBWS, IRRI Rice Today) Chim sẻ cây kiếm ăn theo đàn, ăn thóc lúa ngoài đồng. Nguồn (đã mở 26/11): Hong Kong Bird Watching Society, "Eurasian Tree Sparrow", https://avifauna.hkbws.org.hk/species/0430/052700 ("Larger aggregations of up to around 200 birds are sometimes found at sites where food is abundant … such as at Long Valley when the rice crop is ripe"); IRRI, Rice Today, "Don't scare away the birds", https://ricetoday.irri.org/dont-scare-away-the-birds/ ("Although these birds eat rice grains in at least part of the year"). Ý "đàn lớn" chỉ ở trang HKBWS.
> `fact` mang ý ví dụ hai ("rice is food for sparrows"): câu q3 ("Which one eats rice, like a mouse?", DOK 1) cần (ngoại lệ một luật 4); chi tiết mới: chim sẻ đến theo đàn. Khớp giỏ Chơi (chim sẻ ở giỏ "Eats rice"; SK-071 bước 2). Luật 7: ảnh bông lúa, không thấy chim.
image.brief: Dùng lại hình `explore_start` ở bài `chuoi-thuc-an/moi-loai-mot-vai`. Từ khoá tìm ảnh (EN): ripe rice ears close up paddy
image.alt.en: A bird eating ripe rice in a field
image.alt.vi: Chú chim ăn thóc trên ruộng lúa chín
> (đã xong, xem dòng T vòng 2b ở trên) T vòng 2 (SK-161, L6, `→ designer`): `fact` ô này nói "Sparrows" mà ảnh chỉ có bông lúa. Tên chim sẻ là cốt lõi của ô (câu q3 hỏi chim sẻ ăn lúa), nên không bỏ tên. Đề nghị: đổi ảnh ô thành bông lúa chín có vài chú chim sẻ đậu ăn thóc (chim sẻ nhìn rõ, ảnh ngang). Nếu không có ảnh hợp giấy phép, báo T để đổi `fact` thành "Birds" và q3 thành câu khác.
examples.1.en: rice is food for mice
examples.1.vi: lúa là thức ăn của chuột
examples.2.en: rice is food for sparrows
examples.2.vi: lúa là thức ăn của chim sẻ
examples.3.en: rice is food for grasshoppers
examples.3.vi: lúa là thức ăn của châu chấu
> Ba ví dụ là ba thẻ của giỏ "Eats rice" ở phần Chơi (chuột, chim sẻ, châu chấu; SK-071 bước 2).

#### group explore_many_foods
label.en: Eats many foods
label.vi: Ăn nhiều thứ
color: cham
sentence.en: A frog eats many kinds of insects.
sentence.vi: Ếch ăn nhiều loại côn trùng.
fact.en: A frog uses its eyes to help swallow.
fact.vi: Con ếch dùng mắt để giúp nuốt thức ăn.
> Đã kiểm SK-111 (Museum of Science Boston, SICB) Khi nuốt, ếch rụt hai mắt vào trong, giúp đẩy thức ăn xuống họng. Nguồn (đã mở 26/11): Museum of Science (Boston), "Can frogs swallow using their eyeballs?", https://www.mos.org/video/can-frogs-swallow-using-their-eyeballs ("frogs have specialized muscles that retract their eyes into their throat to help push food down"); Society for Integrative and Comparative Biology, tóm tắt Levine, Monroy & Brainerd, https://sicb.org/?p=34751 ("Most frogs retract their eyes during swallowing." · eye retraction "may aid swallowing by helping to push food toward the esophagus").
> Đổi 26/11 (chốt nguồn): bản trước "A frog blinks to help it swallow food." · "Con ếch chớp mắt để giúp nuốt thức ăn xuống."; nguồn nói "rụt mắt", không phải chớp mắt. EN tám từ, chữ in mười lăm.
> Không trùng chữ câu q6 ("only grasshoppers"). Không nhắc lưỡi (giải thích câu q3 bài hai đã nói lưỡi dài).
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước
examples.1.en: a frog eats grasshoppers
examples.1.vi: ếch ăn châu chấu
examples.2.en: a frog eats flies
examples.2.vi: ếch ăn ruồi
examples.3.en: a frog eats worms, too
examples.3.vi: ếch ăn cả giun
examples.4.en: one chain shows just one food
examples.4.vi: mỗi chuỗi chỉ cho thấy một món ăn
> [CẦN KIỂM] Ếch đồng ăn châu chấu, ruồi, giun đất, cả cua, ốc nhỏ (biên tập nhớ). Ví dụ bốn là ý sửa `chain_shows_all_food`.

#### group explore_compare
label.en: Compare
label.vi: So sánh
color: nau_dat
sentence.en: What is the same? What is different?
sentence.vi: Cái gì giống nhau? Cái gì khác nhau?
fact.en: Mice are part of lots of food chains.
fact.vi: Loài chuột có mặt trong rất nhiều chuỗi thức ăn.
> Đã kiểm E2 (kiến thức phổ thông): Chuột là thức ăn của nhiều con vật (cú, rắn, mèo, cò, chim ưng), nên có mặt trong nhiều chuỗi. Nguồn (đã mở 26/11): Animal Diversity Web, "Mus musculus", https://animaldiversity.org/accounts/Mus_musculus/ ("House mice are eaten by a wide variety of small predators throughout the world"); Missouri Department of Conservation, "Deer Mouse", https://mdc.mo.gov/discover-nature/field-guide/deer-mouse ("minks, badgers, bobcats, domestic cats, hawks, owls, and snakes" · "Deer mice are very important as a prey species for carnivorous animals.").
> **Ngoại lệ ghi ở TEMPLATE** (ngoại lệ hai luật 4): ý chính hai ("One animal can be in many chains.") trước chỉ ở ví dụ ba ô này ("the mouse is food for both"). Câu chính là hai câu hỏi của kỹ năng so sánh, không thêm được. `fact` nói cụ thể bằng con chuột, không chép chữ ý chính. Không gọi tên con mèo, nên câu q4 ("Who else eats mice?", DOK 2) bé vẫn phải nhìn hình ghép để tìm.
image.brief: [sơ đồ ghép ảnh] Khung 4:3, hai hàng thẳng cột. Hàng trên dùng lại nguyên `moi-loai-mot-vai/explore_whole` (lúa, chuột, cú). Hàng dưới cùng kiểu: lúa (`moi-loai-mot-vai/explore_start`), chuột (`chuoi-thuc-an-la-gi/w2`), mèo (`khung-long/khung-long-la-gi/w3_cat`, cắt vuông thấy cả con); mũi tên chỉ sang phải; nền giấy trơn; không có chữ, không có số, không đánh dấu chỗ giống, chỗ khác.
image.alt.en: Two food chains with rice and a mouse
image.alt.vi: Hai chuỗi thức ăn cùng có lúa và chuột
examples.1.en: same: rice and the mouse
examples.1.vi: giống nhau: lúa và con chuột
examples.2.en: different: the owl and the cat
examples.2.vi: khác nhau: con cú và con mèo
examples.3.en: the mouse is food for both
examples.3.vi: chuột là thức ăn của cả cú lẫn mèo
> Mẹo của sườn khi so sánh: hỏi "cái gì giống, cái gì khác". Câu của ô là hai câu hỏi đó.
> Đã kiểm E2 (kiến thức phổ thông): Mèo bắt chuột (biên tập chắc). Mèo đứng cuối chuỗi, không bị ăn (`_topic.md`, An toàn).

### new_words
id: 83358196-1ed1-460c-954a-4608dcddf87e
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: compare, same, different

## Chơi

> **Bài ráp hình lớn của chủ đề** (SK-081, content-editor 29/11 tối, nháp AI; kế hoạch `docs/explorer-device-plan.md` E1a; lộ trình ở `_topic.md`, khối 04, bậc 4, `capstone`). Xếp vào giỏ (`sort_into_groups`, chế độ từng giỏ một): ba giỏ là ba vai trong chuỗi thức ăn bé đã học ở bài hai, ba, "Plants" · "Cây" (lá cải, cỏ), "Eats plants" · "Ăn cây cỏ" (châu chấu, chuột), "Eats animals" · "Ăn con vật khác" (cú, cò). Sáu thẻ, hai mỗi giỏ, đều lấy từ bài trước: lá cải, cỏ, chuột (bài hai), châu chấu (bài hai, ba), cú, cò (bài một). Thẻ sai không vào giỏ; xếp hết sáu thẻ là xong.
> Ráp lại cả chủ đề: con vật kiếm ăn thế nào (bài một), thức ăn đi từ cây sang con vật (bài hai), mỗi loài một vai (bài ba). `done` là ý chính một của bài này ("Every food chain starts with a plant."). Ý "một con vật có mặt trong nhiều chuỗi" (ý chính hai) ở câu q2, q4, q5, q6.
> *(Lịch sử, giỏ SK-071 bước 2, 29/11 sáng tới 29/11 tối: hai giỏ "Eats rice" (châu chấu, chuột, chim sẻ) và "Eats only meat" (cú, cò), năm thẻ. Đổi sang ba giỏ để thành bài ráp hình lớn; thẻ chim sẻ bỏ (chim sẻ ăn cả thóc lẫn sâu, nước đôi giữa hai giỏ ăn), ý "lúa là thức ăn của nhiều con" còn ở ô Học "Food for many" và câu q3. Các dòng `>` dưới về giỏ cũ giữ làm lịch sử.)*
> **Lệch luật "mỗi nhóm `required` một giỏ" (PM chốt qua đêm, Duy xem lại).** Ba nhóm `required` cũ (côn trùng, động vật có vú, chim) chỉ là phần ôn chủ đề số một: mọi con trong đó đều ăn lúa, nên chia giỏ theo chúng thì Chơi không còn ý "lúa là thức ăn của nhiều con". Nhóm `limit` "Chỉ ăn thịt" (cú, cò) chính là ranh giới của ý đó, nên **thành giỏ thật**; ba nhóm `required` gộp thành giỏ "Eats rice". Mọi thẻ đều có giỏ: không còn món bẫy (SK-071 Quyết định 2). Phần ôn cách nhóm con vật không còn ở Chơi; không cần câu Quiz mới cho phần này (ôn, không phải ý của bài). Ý của bẫy cũ (cú, cò không ăn lúa) nay là giỏ, và câu q3 ("Which one eats rice, like a mouse?", lựa chọn sai cú, cò) vẫn hỏi.
> Bỏ thẻ gà mái, vịt (hai giỏ: hai tới ba thẻ mỗi giỏ). Giữ một con mỗi loại, đúng ba ví dụ của ô "Food for many" (chuột, chim sẻ, châu chấu). Không dùng con mèo (nhiều nhà cho mèo ăn cơm trộn cá).
> Thứ tự giỏ: "Eats rice" trước (ý của bài, nói điều có, bé vừa nghe ở ô "Food for many"); "Eats only meat" là giỏ cuối (cú, cò). Đặt giỏ lúa trước còn tránh một chỗ nước đôi: chim sẻ (chim non ăn côn trùng, `fact` bài một) đã vào giỏ lúa trước khi giỏ thịt mở.
> Ảnh giỏ. "Eats rice": ảnh ruộng lúa nghiêng theo gió (`ho-hap/vi-sao-ta-phai-tho` w1, đã dùng ở bài một q3, bài hai q5), không lấy ảnh bông lúa của ô Học "Food for many": ảnh đó đã dùng bốn chỗ trong bài (w1_rice, ô Học, q5_rice, từ `same`; luật 7 tối đa ba). "Eats only meat": ảnh ếch của ô Học "Eats many foods" (ếch ăn côn trùng, khác loài với cú, cò).
> Tên giỏ cùng dạng "Eats …"; "Eats only meat" · "Chỉ ăn thịt" giữ tên nhóm cũ (câu khẳng định, `_topic.md`).

### tray
id: fc1613b8-84d0-4ee4-a39d-09ad2f641d19
type: sort_into_groups
version: 1
prompt.en: Put each one in its basket.
prompt.vi: Em xếp mỗi hình vào đúng giỏ nhé.
messages.start.en: Is it a plant? What does it eat?
messages.start.vi: Đây là cây, hay con vật? Nó ăn gì nhỉ?
messages.done.en: Great! Every food chain starts with a plant.
messages.done.vi: Tuyệt! Chuỗi thức ăn nào cũng bắt đầu từ cây.
> `prompt` sáu từ, `start` bảy từ, `done` tám từ EN (`done` là ý chính một). "One" vì có cả cây lẫn con vật. Chữ mới **cần clip** EN và VI: `prompt`, `start`, `done`, ba nhãn giỏ, hai nhãn thẻ mới ("Cabbage leaf", "Grass"), hai `feedback` mới.

#### group tray_plants
label.en: Plants
label.vi: Cây
color: gi_dong
image.brief: Dùng lại hình `w1` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): rice field wind waves Vietnam
image.alt.en: Wind blowing over a rice field
image.alt.vi: Gió thổi trên cánh đồng lúa

#### group tray_eats_plants
label.en: Eats plants
label.vi: Ăn cây cỏ
color: vang_hoe
image.brief: Dùng lại hình `explore_plants` ở bài `goi-ten-va-nhom-dong-vat/con-vat-an-gi`. Từ khoá tìm ảnh (EN): water buffalo grazing grass field
image.alt.en: A buffalo eating grass
image.alt.vi: Con trâu gặm cỏ
> E2 (29/11 tối, đề xuất designer SK-071 "designer 29/11 tối · ảnh Explorer" mục 4): brief trỏ thẳng ảnh gốc trâu gặm cỏ (`explore_plants` bài *Con vật ăn gì?*). Brief cũ trỏ `explore_graze` bài một chủ đề này, mà mục đó tự là "Dùng lại hình" sang ảnh gốc trên (hai bước, `images fetch` lỗi). Cùng ảnh, không đổi chữ trẻ đọc.

#### group tray_meat
label.en: Eats animals
label.vi: Ăn con vật khác
color: cham
image.brief: Dùng lại hình `explore_many_foods`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước
> Ba tên giỏ là ba vai bé đã gặp: cây đứng đầu chuỗi (bài hai ô "Food chain", bài ba ô "Start"), con ăn cây (bài một ô "Graze"), con ăn con vật khác (bài hai ô "Food from animals"). Khoá giỏ thịt giữ `tray_meat`. Ảnh giỏ khác loài với mọi thẻ: ruộng lúa (thẻ là lá cải, cỏ), trâu gặm cỏ (thẻ là châu chấu, chuột), ếch (thẻ là cú, cò). Ảnh trâu có cỏ dưới chân; thẻ cỏ vào giỏ "Plants" mở trước, nên không có lần từ chối trái mắt.
> Thứ tự giỏ: "Plants" trước (cây không có mắt, không có chân, dễ thấy nhất), rồi "Eats plants", "Eats animals" là giỏ cuối.

#### item tray_cabbage
label.en: Cabbage leaf
label.vi: Lá cải
group: tray_plants
image.brief: Dùng lại hình `tray_cabbage` ở bài `chuoi-thuc-an/chuoi-thuc-an-la-gi`. Từ khoá tìm ảnh (EN): green cabbage leaf vegetable garden
image.alt.en: A green cabbage leaf
image.alt.vi: Lá cải xanh
feedback.en: It grows from the soil, in the sun.
feedback.vi: Nó mọc lên từ đất, nhờ có nắng.

#### item tray_grass
label.en: Grass
label.vi: Cỏ
group: tray_plants
image.brief: Dùng lại hình `q4_grass` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): bundle fresh green grass
image.alt.en: Fresh green grass
image.alt.vi: Cỏ tươi
feedback.en: Look! Does it have eyes or legs?
feedback.vi: Em nhìn xem, nó có mắt hay có chân không?

#### item tray_grasshopper
label.en: Grasshopper
label.vi: Con châu chấu
group: tray_eats_plants
image.brief: Dùng lại hình `explore_insects` ở bài `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`. Từ khoá tìm ảnh (EN): grasshopper on leaf side view
image.alt.en: A grasshopper on a leaf
image.alt.vi: Con châu chấu trên lá
feedback.en: Where does it hop? What does it munch?
feedback.vi: Nó nhảy ở đâu? Nó gặm gì nhỉ?

#### item tray_owl
label.en: Owl
label.vi: Con cú
group: tray_meat
image.brief: Dùng lại hình `explore_hunt` ở bài `chuoi-thuc-an/con-vat-kiem-an-the-nao`. Từ khoá tìm ảnh (EN): owl perched branch wild
image.alt.en: An owl on a branch
image.alt.vi: Con cú đậu trên cành
feedback.en: What does it catch at night?
feedback.vi: Ban đêm nó bắt con gì nhỉ?

#### item tray_mouse
label.en: Mouse
label.vi: Con chuột
group: tray_eats_plants
image.brief: Dùng lại hình `w2` ở bài `chuoi-thuc-an/chuoi-thuc-an-la-gi`. Từ khoá tìm ảnh (EN): rice field rat sitting ground
image.alt.en: A mouse on the ground
image.alt.vi: Con chuột trên mặt đất
feedback.en: What does it nibble in the field?
feedback.vi: Nó gặm gì ngoài đồng nhỉ?

#### item tray_egret
label.en: Egret
label.vi: Con cò
group: tray_meat
image.brief: Dùng lại hình `tray_egret` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): white egret flying over grass
image.alt.en: An egret flying over the grass
image.alt.vi: Con cò bay trên bãi cỏ
feedback.en: What does it catch in the water?
feedback.vi: Nó bắt con gì dưới nước nhỉ?

> [CẦN KIỂM] Chuột đồng ăn thóc, châu chấu ăn lá lúa, cỏ (ăn cây cỏ); cú ăn chuột, cò ăn cá, ếch, tôm, côn trùng (ăn con vật khác) (biên tập nhớ). Ếch trưởng thành (ảnh giỏ) ăn côn trùng, giun.
> `feedback` sáu tới tám từ EN, không gọi tên giỏ (không nói "plant", "cây", "animal", "con vật"). Lá cải, cỏ: chỉ điều cây có (mọc từ đất, nhờ nắng; không mắt, không chân). Cú: gợi câu chính ô "Hunt" bài một (cú bắt chuột ban đêm). Cò: gợi `fact` ô "Food from animals" bài hai (cò lội ruộng tìm ếch).
> Ở chế độ từng giỏ một: lá cải, cỏ không bao giờ sai (giỏ đầu); châu chấu, chuột sai được ở giỏ "Plants"; cú, cò ở giỏ "Plants" hay "Eats plants". Vẫn viết đủ sáu câu (luật `sort_feedback_required`). Thẻ chim sẻ (29/11 sáng) bỏ 29/11 tối.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q2, q4; ba lựa chọn), `true_false` (q3, q6), `order_sequence` (q5, ba thẻ). *(q3 đổi SC → TF 29/11 tối, SK-081; q2 đổi TF → SC 29/11 tối, E2.)*

### q1
id: a604a726-29f9-4f7c-b577-44e9efdc280a
format: single_choice
version: 1
dok: 1
prompt.en: Which one can start a food chain?
prompt.vi: Đâu có thể đứng đầu một chuỗi thức ăn?
image.brief: Dùng lại hình `q3` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): village house yard Vietnam morning
image.alt.en: A yard in a village
image.alt.vi: Sân nhà ở làng quê
hint.en: Look for the plant.
hint.vi: Em tìm cái cây nhé.
explanation_correct.en: Yes! Cabbage starts many garden food chains.
explanation_correct.vi: Đúng rồi! Cây cải đứng đầu nhiều chuỗi thức ăn ngoài vườn.
explanation_wrong.en: Cabbage is a plant. Plants come first.
explanation_wrong.vi: Cải là cây. Cây đứng đầu chuỗi.
> dựa trên ô Same start

#### option q1_frog
correct: false
feedback.en: A frog needs to eat insects first.
feedback.vi: Ếch cần ăn côn trùng trước đã.
label.en: frog
label.vi: con ếch
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước

#### option q1_sparrow
correct: false
feedback.en: A sparrow eats seeds and insects.
feedback.vi: Chim sẻ ăn hạt và côn trùng.
label.en: sparrow
label.vi: chim sẻ
image.brief: Dùng lại hình `tray_sparrow` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): Eurasian tree sparrow perched branch
image.alt.en: A sparrow on a branch
image.alt.vi: Chim sẻ đậu trên cành

#### option q1_cabbage
correct: true
label.en: cabbage leaf
label.vi: lá cải
image.brief: Dùng lại hình `tray_cabbage` ở bài `chuoi-thuc-an/chuoi-thuc-an-la-gi`. Từ khoá tìm ảnh (EN): green cabbage leaf vegetable garden
image.alt.en: A green cabbage leaf
image.alt.vi: Lá cải xanh

### q2
id: ed693420-24b5-49b9-bf7a-87610f41d050
format: single_choice
version: 1
dok: 1
prompt.en: A grasshopper eats grass. Who eats the same?
prompt.vi: Châu chấu ăn cỏ. Con nào cũng ăn cỏ giống vậy?
image.brief: Dùng lại hình `explore_insects` ở bài `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`. Từ khoá tìm ảnh (EN): grasshopper on leaf side view
image.alt.en: A grasshopper on a leaf
image.alt.vi: Con châu chấu trên lá
hint.en: Think of grass in the field.
hint.vi: Em nghĩ tới đám cỏ ngoài đồng nhé.
explanation_correct.en: Yes! Buffaloes and grasshoppers both eat grass.
explanation_correct.vi: Đúng rồi! Trâu và châu chấu đều ăn cỏ.
explanation_wrong.en: A buffalo grazes on grass, too.
explanation_wrong.vi: Trâu cũng gặm cỏ.
> dựa trên ô Same start (so sánh chỗ giống nhau); ý trâu gặm cỏ ôn từ bài con-vat-kiem-an-the-nao, ô Graze, và cỏ là thức ăn của châu chấu từ bài chuoi-thuc-an-la-gi, ô Arrow
> E2 (content-editor 29/11 tối, nháp AI; SK-082 danh sách E2 #3 bài 4 · q2): câu cũ "A frog is food for an egret." (`true_false`; ý của bài hai, không gắn ý nào của bài này) đổi sang ý ba (so sánh: tìm chỗ giống nhau), đưa từ core `same` vào câu hỏi. Giữ ô q2, DOK 1; format đổi `true_false` → `single_choice` theo danh sách E2 (không đụng câu 5 Lộ trình). Dãy bài này thành SC · SC · TF · SC · OS · TF, khác bài ba (SC · TF · SC · SC · OS · TF). Ba lựa chọn: trâu (lựa chọn sai câu q4: hai lần trong lượt, hai điều khác nhau), ếch (lựa chọn sai câu q1: như trên), cò (ảnh câu cũ). Hình câu hỏi là châu chấu (vật được nói tới), app Explorer ẩn khi mọi lựa chọn có hình. Ý "ếch là thức ăn của cò" còn ở `feedback` thẻ cò của Chơi và `fact` bài hai. Đổi cả câu; mọi chữ cần clip mới.

#### option q2_buffalo
correct: true
label.en: buffalo
label.vi: con trâu
image.brief: Dùng lại hình `w1_buffalo` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): water buffalo drinking stream horns
image.alt.en: A water buffalo
image.alt.vi: Con trâu

#### option q2_frog
correct: false
feedback.en: A frog eats insects, like grasshoppers.
feedback.vi: Ếch ăn côn trùng, như châu chấu.
label.en: frog
label.vi: con ếch
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước

#### option q2_egret
correct: false
feedback.en: An egret eats frogs and fish.
feedback.vi: Cò ăn ếch và cá.
label.en: egret
label.vi: con cò
image.brief: Dùng lại hình `tray_egret` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): white egret flying over grass
image.alt.en: An egret flying over the grass
image.alt.vi: Con cò bay trên bãi cỏ

### q3
id: 77eecd2e-dbb3-4423-a269-da4616a2d547
format: true_false
version: 2
dok: 1
prompt.en: A bird eats rice, like a mouse.
prompt.vi: Chim cũng ăn lúa, giống con chuột.
image.brief: Dùng lại hình `explore_many` của bài này (chú chim ăn thóc trên bông lúa chín). Từ khoá tìm ảnh (EN): bird eating ripe rice paddy
image.alt.en: A bird eating ripe rice in a field
image.alt.vi: Chú chim ăn thóc trên ruộng lúa chín
answer: true
hint.en: Look at the ripe rice ears.
hint.vi: Em nhìn những bông lúa chín nhé.
explanation_correct.en: Yes! Birds peck rice grains in the field.
explanation_correct.vi: Đúng rồi! Chim mổ thóc ngoài đồng.
explanation_wrong.en: Birds peck rice grains.
explanation_wrong.vi: Chim mổ hạt thóc.
> dựa trên ô Food for many (`fact`: chim kéo đàn ăn lúa; ảnh ô là chú chim ăn thóc)
> T vòng 2b: q3 lên version 2 (đổi điều được hỏi từ chim sẻ sang "a bird", ảnh câu là ảnh ô); `tray_sparrow` chỉ còn ở q1_sparrow và hình ghép ô Compare.
feedback_false.en: Birds come in big groups to eat rice.
feedback_false.vi: Chim kéo đến thành đàn đông để ăn lúa.
> SK-081 (29/11 tối, nháp AI): đổi `single_choice` (ba con chim: cú, cò, chim sẻ) → `true_false`, cùng ý, cùng vai (Hiểu, DOK 1), để dãy sáu format khác bài ba (trước đây cả hai bài là SC · TF · SC · SC · OS · TF; `topic_quiz_same_sequence`). Câu khẳng định, đáp án Đúng (bài có q2 Đúng, q6 Sai). Ảnh chim sẻ đậu trên cành, không phải ảnh mổ thóc (bằng chứng). `feedback_false` là `fact` ô "Food for many". Chữ mới **cần clip**: `prompt`, `explanation_wrong`, `feedback_false` (EN, VI).

### q4
id: dbede660-be63-4417-a723-32aac47992f4
format: single_choice
version: 1
dok: 2
prompt.en: A mouse is food for an owl. Who else eats mice?
prompt.vi: Chuột là thức ăn của cú. Còn con nào ăn chuột nữa?
image.brief: Dùng lại hình `q3` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): village house yard Vietnam morning
image.alt.en: A yard in a village
image.alt.vi: Sân nhà ở làng quê
hint.en: Remember the second chain with the mouse.
hint.vi: Em nhớ lại chuỗi thứ hai có con chuột nhé.
explanation_correct.en: Yes! The mouse is in both chains.
explanation_correct.vi: Đúng rồi! Con chuột có mặt trong cả hai chuỗi.
explanation_wrong.en: Cats catch mice at home.
explanation_wrong.vi: Mèo bắt chuột trong nhà.
> dựa trên ô Compare (hình ghép hai chuỗi, `fact` chuột có mặt trong nhiều chuỗi)
> DOK 2: so sánh hai chuỗi (ô "Compare") để thấy một con vật là thức ăn của nhiều con. Hai câu EN bảy và bốn từ, cả màn mười một từ. Hai lựa chọn sai là con ăn cây (trâu, châu chấu).

#### option q4_cat
correct: true
label.en: cat
label.vi: con mèo
image.brief: Dùng lại hình `w3_cat` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): tabby cat on step side view
image.alt.en: A cat on a step
image.alt.vi: Con mèo trên bậc thềm

#### option q4_buffalo
correct: false
feedback.en: A buffalo eats only plants.
feedback.vi: Trâu chỉ ăn thực vật.
label.en: buffalo
label.vi: con trâu
image.brief: Dùng lại hình `w1_buffalo` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): water buffalo drinking stream horns
image.alt.en: A water buffalo
image.alt.vi: Con trâu

#### option q4_grasshopper
correct: false
feedback.en: A grasshopper eats leaves, not mice.
feedback.vi: Châu chấu ăn lá, không ăn chuột.
label.en: grasshopper
label.vi: con châu chấu
image.brief: Dùng lại hình `explore_insects` ở bài `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`. Từ khoá tìm ảnh (EN): grasshopper on leaf side view
image.alt.en: A grasshopper on a leaf
image.alt.vi: Con châu chấu trên lá

### q5
id: dc03716c-6e67-46a8-adeb-545ae7ff7e41
format: order_sequence
version: 2
dok: 2
prompt.en: Tap the food chain in order.
prompt.vi: Em chạm theo thứ tự của chuỗi thức ăn nhé.
image.brief: Dùng lại hình `q3` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): village house yard Vietnam morning
image.alt.en: A yard in a village
image.alt.vi: Sân nhà ở làng quê
answer: q5_rice, q5_mouse, q5_owl
hint.en: Follow who eats whom.
hint.vi: Em theo dõi con nào ăn con nào nhé.
explanation_correct.en: Yes! Mice eat rice. Owls eat mice.
explanation_correct.vi: Đúng rồi! Chuột ăn lúa. Cú ăn chuột.
explanation_wrong.en: Rice first, then two eaters.
explanation_wrong.vi: Cây lúa đứng đầu, rồi đến hai con ăn.
> dựa trên ô Compare (hình ghép hai chuỗi có chuột và cú; `fact` chuột có mặt trong nhiều chuỗi) và ô Same start (chuỗi bắt đầu từ cây)
> T vòng 2 (SK-161, L4/K10, tester): q5 lên version 2. Bản cũ lúa, châu chấu, gà: gà không có ở ô Học nào. Nay lúa, chuột, cú: chuột và cú nằm ở hình ô Compare, chuột ăn lúa ở thẻ Chơi bài này và ô Middle bài ba. `[→ designer: xác nhận hình ghép ô Compare có cả chuột lẫn cú; nếu không, báo T để đổi]`. Chuỗi này trùng chuỗi ở màn Chơi bài ba (Make the food chain) nhưng khác câu Quiz bài ba (lúa, châu chấu, ếch). Thẻ không theo thứ tự đúng. Gà bỏ khỏi bài này; châu chấu bỏ khỏi thẻ q5 (còn ở w2, q4).
> DOK 2: sắp xếp một chuỗi ba mắt xích có "con ăn con" ở cuối; gợi ý chỉ nói "theo dõi ai ăn ai", không nêu mắt xích nào.

#### item q5_mouse
label.en: mouse
label.vi: con chuột
image.brief: Dùng lại hình thẻ `tray_mouse` của phần Chơi bài này (thẻ dọc). Từ khoá tìm ảnh (EN): field mouse on rice stalk
image.alt.en: A mouse on a rice stalk
image.alt.vi: Con chuột trên cây lúa
> → designer: `q5_mouse` thay `q5_grasshopper` (ảnh riêng đó bỏ). Nếu `tray_mouse` đã là ảnh lựa chọn của một câu Quiz hay Khởi động, ghi `crop` khác hoặc chọn ảnh khác để không vi phạm `option_and_card`, `twice_in_run`.

#### item q5_owl
label.en: owl
label.vi: con cú
image.brief: Ảnh thẻ `q5_owl` do designer chọn (cú sừng lớn, thẻ dọc). Từ khoá tìm ảnh (EN): great horned owl perched
image.alt.en: A great horned owl perched
image.alt.vi: Con cú sừng lớn đậu trên cành
> T vòng 2b: designer chọn cú sừng lớn (khác loài cú ở ảnh ô Compare, vẫn là "owl"); chấp nhận. alt/brief khớp ảnh, designer cập nhật lại nếu loài đổi.

#### item q5_rice
label.en: rice
label.vi: cây lúa
image.brief: Dùng lại hình `q5_rice` ở bài `chuoi-thuc-an/moi-loai-mot-vai` (khóm lúa xanh, thẻ dọc). Từ khoá tìm ảnh (EN): green rice plant tillering paddy vertical
image.alt.en: A green rice plant in a paddy
image.alt.vi: Cây lúa xanh ngoài ruộng
> SK-161: trước dùng `explore_start` (bông lúa chín), cũng là ảnh lựa chọn `w1_rice` (`option_and_card`). Nay mượn thẻ `q5_rice` của bài ba (ảnh mới ở đó), không thêm ảnh.

### q6
id: 8b337ad2-ed50-409a-a4f1-01a4b7f00fd9
format: true_false
version: 1
dok: 2
misconception: chain_shows_all_food
prompt.en: A frog eats only grasshoppers.
prompt.vi: Ếch chỉ ăn châu chấu.
image.brief: Dùng lại hình `explore_chain` ở bài `chuoi-thuc-an/chuoi-thuc-an-la-gi`.
image.alt.en: Grass, a grasshopper, then a frog
image.alt.vi: Cỏ, con châu chấu, rồi con ếch
answer: false
hint.en: Think of a frog's meals in the field.
hint.vi: Em nghĩ tới các bữa ăn của con ếch ngoài đồng nhé.
explanation_correct.en: A chain shows one food. Frogs eat many.
explanation_correct.vi: Mỗi chuỗi chỉ cho thấy một món. Ếch ăn nhiều món.
explanation_wrong.en: Frogs also eat flies and worms.
explanation_wrong.vi: Ếch còn ăn cả ruồi và giun.
> dựa trên ô Eats many foods
feedback_true.en: A frog eats flies and worms, too.
feedback_true.vi: Ếch còn ăn cả ruồi và giun.
> Câu misconception (`chain_shows_all_food`), bằng hình: hình chuỗi chỉ có châu chấu là thức ăn của ếch. Bé còn nghĩ "chuỗi cho thấy hết mọi thứ con vật ăn" sẽ chạm ngón cái lên.
> DOK 2: suy ra từ ô "Eats many foods" (câu chính "many kinds of insects"; từ SK-070 lô 2 ví dụ bốn "one chain shows just one food" không còn được đọc) rằng hình chuỗi chỉ là một phần. "Only" là câu khẳng định, không phải phủ định; nghe thử giọng VI nhấn chữ "chỉ".
> Hình gốc là hình ghép nên không có dòng từ khoá để chép. Đáp án Sai: giải thích khi đúng không mở đầu bằng "Yes!".

## Từ vựng

### compare
id: c1937fc5-dd00-4662-a468-e1422a923d46
tier: core
term.en: compare
term.vi: so sánh
example.en: Compare the owl and the cat.
example.vi: So sánh con cú với con mèo.
image.brief: Dùng lại hình `explore_hunt` ở bài `chuoi-thuc-an/con-vat-kiem-an-the-nao`. Từ khoá tìm ảnh (EN): owl perched branch wild
image.alt.en: An owl on a branch
image.alt.vi: Con cú đậu trên cành
> Rà chữ tester 14/11 (N4): thẻ Từ mới là khung 2:1 nhỏ (khoảng 153 × 76 pt), hình ghép hai hàng sáu ảnh bị cắt mất một hàng. Đổi sang ảnh đơn dáng ngang. Thẻ `compare` (cú) đi cặp với thẻ `different` (mèo): hai con ở cuối hai chuỗi của ô "Compare".

### same
id: c5ed2626-9def-446c-9cc8-38a0222baa19
tier: core
term.en: same
term.vi: giống nhau
example.en: Both chains start with rice.
example.vi: Cả hai chuỗi đều bắt đầu từ lúa.
image.brief: Dùng lại hình `explore_start` ở bài `chuoi-thuc-an/moi-loai-mot-vai`. Từ khoá tìm ảnh (EN): ripe rice ears close up paddy
image.alt.en: Ripe rice in a field
image.alt.vi: Bông lúa chín ngoài đồng
> Rà chữ tester 14/11 (N4): ảnh đơn bông lúa (chỗ giống nhau của hai chuỗi ở ô "Compare") thay hình ghép hai hàng.

### different
id: b97e22f6-f6ad-49d1-9770-c1cefdc3f603
tier: core
term.en: different
term.vi: khác nhau
example.en: Owls and cats look different.
example.vi: Cú và mèo trông khác nhau.
image.brief: Dùng lại hình `w3_cat` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): tabby cat on step side view
image.alt.en: A cat on a step
image.alt.vi: Con mèo trên bậc thềm

### both
id: d5816070-fbfb-46c3-8091-cf2c4f61de3a
tier: extra
term.en: both
term.vi: cả hai
example.en: The mouse is in both chains.
example.vi: Con chuột có mặt trong cả hai chuỗi.
image.brief: Dùng lại hình `w2` ở bài `chuoi-thuc-an/chuoi-thuc-an-la-gi`. Từ khoá tìm ảnh (EN): rice field rat sitting ground
image.alt.en: A mouse on the ground
image.alt.vi: Con chuột trên mặt đất

## Thưởng

### egret_card
id: ef06ce5b-3e7f-4169-a0e5-8a933942b976
set: animals
rarity: common
name.en: Egret
name.vi: Con cò
tag.en: In many food chains
tag.vi: Có mặt trong nhiều chuỗi
fact.en: An egret follows buffaloes to catch insects.
fact.vi: Con cò hay đi theo trâu để bắt côn trùng.
image.brief: [ảnh] Một con cò lông trắng (cò ruồi, loài cò trắng hay theo trâu) đứng trên lưng con trâu hoặc đi cạnh chân trâu ngoài đồng cỏ, ảnh vuông hoặc ngang, thấy cả con cò và một phần thân trâu; không có người, không có chữ. Từ khoá tìm ảnh (EN): cattle egret on water buffalo
image.alt.en: An egret beside a buffalo
image.alt.vi: Con cò bên cạnh con trâu
> [CẦN KIỂM] Cò ruồi theo trâu, bò để bắt côn trùng bị khua bay lên khỏi cỏ (biên tập nhớ). Thẻ cuối chủ đề: con cò ăn cá, ếch, côn trùng, nên có mặt trong nhiều chuỗi. Cảnh cò trên lưng trâu là cảnh đồng quê quen thuộc.
> Rà chữ tester 14/11 (n8): tên cho bé thống nhất "Egret" · "Con cò" như cả chủ đề; "cò ruồi" chỉ còn trong `brief` để người chọn ảnh tìm đúng loài. Người chọn ảnh nên chọn ảnh cò cho `ho-hap/vi-sao-ta-phai-tho` `tray_egret` và thẻ này trông cùng một loài cò trắng.

## Ghi chú cho hoạ sĩ

- **Loại hình:** ảnh chụp thật, cộng hai hình ghép hai hàng (`explore_same`, `explore_compare`). Hình câu q1, q3, q4, q5 là hình vẽ sân nhà dùng lại của *Hô hấp* (hình câu hỏi, Explorer ẩn ở câu có thẻ).
- **Ảnh cần tìm (một):** thẻ thưởng: con cò trắng (cò ruồi) trên lưng trâu hoặc cạnh trâu.
- **Từ vựng `compare`, `same`** (rà chữ tester 14/11, N4): không dùng hình ghép hai hàng nữa; dùng lại ảnh đơn cú (`con-vat-kiem-an-the-nao/explore_hunt`) và bông lúa (`moi-loai-mot-vai/explore_start`), cắt khung 2:1.
- **Hình ghép (hai):** hai hàng thẳng cột, mỗi hàng là một chuỗi ba món; hàng trên dùng lại nguyên hình ghép đã có (`explore_chain` bài hai, `explore_whole` bài ba). Không đánh dấu chỗ giống, chỗ khác (bé tự tìm).
- **q1, q3, q4:** ba lựa chọn cùng cỡ vật trong khung 5:2; q3 ba con chim cùng kiểu chụp (đậu hoặc bay, nền thật). Chim sẻ dùng ảnh đậu trên cành, không dùng ảnh mổ thóc.
- **q5 (`order_sequence`):** lúa, châu chấu, gà mái cắt vuông, cùng cỡ. **SK-161:** thẻ `q5_rice` mượn ảnh khóm lúa xanh của `moi-loai-mot-vai/q5_rice` (`same_as`); thẻ `q5_grasshopper` là ảnh mới (châu chấu bám dọc thân cỏ, dọc 0,72:1); gà mái giữ.
- **Màu:** Học: cùng bắt đầu từ cây `gi_dong`, thức ăn của nhiều con `vang_hoe`, ăn nhiều thứ `cham`, so sánh `nau_dat`. Giỏ: ăn lúa `vang_hoe`, chỉ ăn thịt `cham` (cùng màu hai ô Học "Food for many", "Eats many foods").
- **Màn giỏ (SK-071 bước 2):** năm thẻ đều là ảnh đã có; chim sẻ dùng ảnh đậu trên cành. Hai ảnh giỏ không có con nào của thẻ: "Eats rice" là ruộng lúa nghiêng theo gió (cùng ảnh `q3` bài một, `q5` bài hai; thẻ: châu chấu, chuột, chim sẻ); "Eats only meat" là ếch nhìn thẳng của ô Học "Eats many foods" (thẻ: cú, cò). Ảnh giỏ khung gần 4:3 (~93×74); ruộng lúa phải thấy rõ là lúa ở cỡ nhỏ. Không ảnh mới. Mục ảnh mới designer thêm: `tray.tray_eats_rice` (chép mục `q5` của `chuoi-thuc-an-la-gi`, hay `same_as` tới đó), `tray.tray_meat` (`same_as` ô Học `explore_many_foods`). Bỏ `tray.tray_hen`, `tray.tray_duck` của bài này nếu không chỗ nào khác trỏ tới.
- **Màn giỏ SK-081 (29/11 tối, bài ráp hình lớn), không ảnh mới:** giỏ "Plants" (ruộng lúa `ho-hap` `w1`, khoá mục đổi `tray.tray_eats_rice` → `tray.tray_plants`), "Eats plants" (trâu gặm cỏ `explore_graze` của bài một, mục mới `tray.tray_eats_plants`), "Eats animals" (ếch, mục `tray.tray_meat` giữ); thẻ mới `tray.tray_cabbage` (dùng lại `tray_cabbage` bài hai), `tray.tray_grass` (dùng lại `q4_grass` của *Gọi tên và nhóm động vật* bài một), crop gần 4:3 như các thẻ khác; bỏ `tray.tray_sparrow`. Câu q3 nay là `true_false` với hình chim sẻ (khung 4:3; mục `q3.q3` mới, bỏ ba mục lựa chọn `q3.q3_owl`, `q3.q3_egret`, `q3.q3_sparrow`). Bảng dưới là trước 29/11 tối: `tray_egret` còn hai chỗ (thẻ, q2), `explore_hunt` còn bốn (thẻ, w1_owl, w3, từ `compare`), `tray_sparrow` hai (q1_sparrow, q3).
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; chốt sau khi phiên chính chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `ho-hap/w1` ruộng lúa | giỏ "Eats rice" | 1 |
  | `q4_frog` ếch nhìn thẳng | ô Học "Eats many foods", q1_frog, giỏ "Eats only meat" | 3 |
  | `explore_start` bông lúa (không dùng ở giỏ) | w1_rice, ô Học "Food for many", từ `same` (cộng hình ghép) | 3 (SK-161: thẻ `q5_rice` mượn ảnh khóm lúa xanh `moi-loai-mot-vai/q5_rice`) |
  | `explore_hunt` cú | thẻ, w1_owl, w3, q3_owl, từ `compare` (cộng hình ghép) | 5 (quá luật 7 từ trước; SK-077) |
  | `tray_egret` cò | thẻ, q2, q3_egret | 3 |
  | `tray_sparrow` chim sẻ | thẻ, q1_sparrow, q3_sparrow (cộng hình ghép) | 3 |
  | `w2` chuột | thẻ, từ `both` (cộng hình ghép) | 2 |
  | `explore_insects` châu chấu | thẻ, w2, q4_grasshopper | 3 (SK-161: thẻ `q5_grasshopper` có ảnh mới, châu chấu bám dọc thân cỏ, dọc 0,72:1) |
  | `w3_hen` gà mái | q5_hen (thẻ gà bỏ) | 1 |

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm), `word_list` (compare, same, different).
  - Chơi: `sort_into_groups` (SK-081, 29/11 tối, bài ráp hình lớn): ba giỏ (`tray_plants`, `tray_eats_plants`, `tray_meat`, theo thứ tự mở), sáu thẻ (hai, hai, hai), không món bẫy; `thinking_tool: cluster` ở frontmatter.
  - Khởi động: `single_choice` (w1, hai lựa chọn, ôn bài ba), `true_false` (w2 Đúng, ôn bài hai; w3 Sai, ôn chủ đề số một bài sáu).
  - Quiz: `single_choice` (q1, q4), `true_false` (q2 Đúng, q3 Đúng, q6 Sai), `order_sequence` (q5). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`chain_shows_all_food`).
- **Vị trí đáp án đúng:** hết hiệu lực 15/11 (SK-047, app xáo lựa chọn và thẻ xếp thứ tự). q5 thứ tự đúng: lúa, châu chấu, gà mái.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Plants" mở; chạm Con cú → thẻ về kệ, đọc `feedback` ("What does it catch at night?"); chạm Lá cải, Cỏ → giỏ đóng, giỏ "Eats plants" mở; chạm Con cò → về kệ; chạm Con châu chấu, Con chuột → giỏ "Eats animals" mở; chạm Con cú, Con cò → `done` và mũi tên sang Quiz.
- **Từ EN có thể ngoài Starters/Movers:** compare, different, egret, grasshopper, insect, mammal, peck, grains, munch, nibble.
