---
id: d1a3fdbe-ae0a-488b-82de-849b421980da
topic: sinh-vat-song-o-dau
slug: vat-song-hay-khong-song
order: 1
stage: opener
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Living or non-living
vi: Vật sống hay không sống?
> Giữ đúng tên ở `content/syllabus.json` (`living-things-and-where-they-live`, bài số một).

## Mục tiêu
en: I can sort living and non-living things.
vi: Em xếp được vật sống và vật không sống.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Soi rubric Explorer lô E1 (SK-161, content-editor T, 10/12): bậc sửa tại chỗ; chưa có người duyệt.
> Bài mở màn: chia hai nhóm sống, không sống. Theo `[CẦN KIỂM]` của sườn, bài này **không** đưa vật đã chết (lá rụng, cành khô, vỏ sò) vào câu hỏi nào; để dành bài ba. Mọi vật không sống trong bài là nhựa, thuỷ tinh, đá (không gỗ, giấy, vải bông, vì các thứ đó làm từ vật từng sống).
> Sửa `plants_not_alive` ở ô Học "Plants", phần Chơi (giỏ "Vật sống" có hai cây; SK-071 bước 2) và câu q6 (gắn key).

## Ý chính
1.en: People, animals and plants are alive.
1.vi: Con người, con vật và cây đều là vật sống.
2.en: Animals and plants grow and need water.
2.vi: Con vật và cây lớn lên và cần nước.
3.en: Non-living things do not grow.
3.vi: Vật không sống không lớn lên.
> Từ cụ thể tới trừu tượng: những vật sống bé biết, dấu hiệu chung của vật sống, rồi nhóm ngược lại.
> K11: "non-living" (ý chính 3 "Non-living things do not grow.", `prompt` q4 "Which one is non-living?") có tiền tố phủ định: đó là nhãn nhóm Học (ô "Non-living things"), giỏ Chơi và từ vựng `non-living` của chính bài (pm nhận 10/12, như sv/03); các câu true_false 0 phủ định. Ý chính 3 "do not grow" là mô tả của chính nhóm, không phải đề.
> Ý hai không nói "cây cần thức ăn" để khỏi gieo quan niệm sai "cây lấy thức ăn từ đất"; ô Học "Plants" nói cây cần nước và ánh sáng.
> K1–K16 (SK-161, 10/12): bậc sửa tại chỗ. K14 dự kiến 1 (non-living; living thing, plastic máy không tính theo danh sách mới; dev đo lại). K8 ba ý một câu ≤ 8 từ. K16 0 số đo. Ý chính 2 đổi (SK-161): bỏ "Living things" vì cụm này chung ba từ với ô "Non-living things" (lỗi `same_best_group`); `air` vẫn ở `fact` ô People. Ý chính → ô dự kiến: ý 1 → ô 1 People (hoà 2-2-2, ô đầu thắng), ý 2 → ô 3 Plants (plant, grow; 2-1), ý 3 → ô 4 Non-living things (4-1) = [1,3,4]; bảng ios-dev hiện [1,2,4] → **đổi thành [1,3,4]** nếu dev đo ra đúng vậy.

## Khởi động

> Hai câu, cả hai ôn chủ đề *Gọi tên và nhóm động vật* (mốc giãn cách dài, theo rà chữ tester SK-041 n15): w1 ôn bài bốn, w2 ôn bài một.

### w1
id: 0b75c6a5-fc59-47cc-a3b8-908c7f6c8eb1
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/ca-va-luong-cu
prompt.en: Which one lives in water and on land?
prompt.vi: Con nào sống được cả dưới nước và trên cạn?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for one with legs.
hint.vi: Em tìm con có chân nhé.
explanation_correct.en: Yes! A frog swims and hops on land.
explanation_correct.vi: Đúng rồi! Ếch bơi dưới nước và nhảy trên bờ.
explanation_wrong.en: The answer is the frog. It swims and hops.
explanation_wrong.vi: Đáp án là con ếch. Ếch biết bơi và biết nhảy.
> ôn bài ca-va-luong-cu, ô Amphibians
> Câu nối sang chủ đề này: lưỡng cư sống được ở hai nơi (bài bốn sẽ nói về nơi sống). Hình câu hỏi là góc vườn, không phải ao (ao gợi cả hai con).

#### option w1_goldfish
correct: false
feedback.en: A goldfish lives only in water.
feedback.vi: Cá vàng chỉ sống dưới nước.
label.en: goldfish
label.vi: cá vàng
image.brief: Dùng lại hình `tray_goldfish` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): goldfish aquarium plants side view
image.alt.en: A goldfish in a tank
image.alt.vi: Cá vàng trong bể

#### option w1_frog
correct: true
label.en: frog
label.vi: con ếch
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước

### w2
id: 918c31b4-d2d4-476d-89bd-c91717e596f3
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha
prompt.en: Wild animals find their own food.
prompt.vi: Động vật hoang dã tự tìm thức ăn.
image.brief: Dùng lại hình `explore_wild` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): red-shanked douc langur tree
image.alt.en: A douc in a tree
image.alt.vi: Con voọc trên cây
answer: true
hint.en: Think of a monkey in the forest.
hint.vi: Em nghĩ tới con khỉ trong rừng nhé.
explanation_correct.en: Yes! Nobody feeds a douc in the forest.
explanation_correct.vi: Đúng rồi! Trong rừng, không ai cho voọc ăn cả.
explanation_wrong.en: This is true. A douc picks its own leaves.
explanation_wrong.vi: Câu này đúng. Voọc tự hái lá cây để ăn.
feedback_false.en: A douc finds leaves to eat by itself.
feedback_false.vi: Voọc tự tìm lá cây để ăn.
> ôn bài con-vat-nuoi-trong-nha, ô Wild animals
> Ôn câu q3 bài một chủ đề trước ("Pets find their own food.", Sai) theo chiều ngược lại. Ảnh voọc ngồi trên cây là chính vật được nói tới, không cho thấy cảnh kiếm ăn.

## Học

> Câu hỏi trục: Which things are alive? · Những vật nào là vật sống?
> Trật tự ô (K5): khuôn song song "X is alive" ở ba ô đầu (em, con vật, cây), ô cuối đối chiếu "A ball is not alive. It never grows." Cả bốn ô cùng trả lời trục.
> Bốn ô, từ gần bé nhất tới khó nhất: em, con vật, cây (dễ bị coi là không sống vì đứng yên), vật không sống.
> Ô "Plants" sửa `plants_not_alive`: cây lớn lên, cần nước, ánh sáng.
> SK-070 lô 1 (25/11, nháp AI): mỗi ô có thêm `fact` ("Bé có biết?"); ô có `fact` thì app đọc tên ô, câu chính, rồi `fact`, không đọc `examples` nữa (vẫn giữ trong dữ liệu). Ý chính hai (cần nước và không khí) trước chỉ có ở `examples`: "không khí" nay ở `fact` ô "People", "cần nước" ở `fact` ô "Plants" (câu q3, câu q6, bài hai w1, bài ba w2 cần). Bảng hệ quả ở SK-070 mục "Content-editor lô 1". Nguồn của `fact` do agent có web mở 25/11 (`docs/backlog/SK-070-lo1-nguon.md`).

### explore
id: da5caff7-7eaf-466c-93f9-c292a0ed87c2
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_people
label.en: People
label.vi: Con người
color: vang_hoe
sentence.en: You are alive. You grow every day.
sentence.vi: Em là vật sống. Em lớn lên mỗi ngày.
fact.en: You breathe air, even when you sleep.
fact.vi: Em hít thở không khí, cả khi em đang ngủ.
> Đã kiểm SK-111 (NHLBI, NICHD) Người thở tự động, không cần nghĩ, cả khi ngủ. Nguồn (đã mở 25/11, ghép hai trang NIH): National Heart, Lung, and Blood Institute, "How the Body Controls Breathing", https://www.nhlbi.nih.gov/health/lungs/body-controls-breathing (trang nói thở thường không cần nghĩ: "Your breathing usually does not require any thought."); NICHD, "Sleep", https://www.nichd.nih.gov/health/topics/factsheets/sleep (trang nói khi ngủ sâu nhịp thở chậm lại, tức vẫn thở).
> `fact` mang ý "vật sống cần không khí" của ý chính hai (trước chỉ ở ví dụ hai "you breathe air"), nói cụ thể hơn (cả khi ngủ), không chép chữ ý chính (ngoại lệ hai của luật 4).
image.brief: Dùng lại hình `explore_people` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): baby hand holding adult finger
image.alt.en: A baby's hand holding a finger
image.alt.vi: Bàn tay em bé nắm ngón tay người lớn
examples.1.en: you eat and drink
examples.1.vi: em ăn và uống
examples.2.en: you breathe air
examples.2.vi: em hít thở không khí
examples.3.en: you grow taller
examples.3.vi: em cao lên

#### group explore_animals
label.en: Animals
label.vi: Con vật
color: gi_dong
sentence.en: Animals are alive. They eat and drink.
sentence.vi: Con vật là vật sống. Con vật ăn và uống.
fact.en: Chicks walk and peck on their first day.
fact.vi: Những chú gà con mới nở một ngày đã biết đi và biết mổ.
> Đã kiểm SK-111 (Cornell Vet Med) Gà con mới nở đi lại và tự mổ thức ăn ngay trong ngày đầu. Nguồn (đã mở 25/11): Cornell University College of Veterinary Medicine, "Mother nature didn't put all her eggs in the same basket", https://www.vet.cornell.edu/about-us/news/20251027/mother-nature-didnt-put-all-her-eggs-same-basket (trang nói "Ducklings and chickens can walk and feed independently within hours of hatching.").
> Ảnh gà mẹ và gà con bới đất tìm ăn: câu khớp ảnh. Ảnh này dùng ở ba ô Học của hai chủ đề; `fact` mỗi ô khác nhau (#1 bài một: gà mẹ gọi con; #1 bài sáu: gà nuốt sỏi).
> VI đổi 25/11 theo tester lô 1 (Whisper nghe "gà con" thành "già con" ở bản "Ngay ngày đầu tiên, gà con đã biết đi và biết mổ."): thêm "những chú" trước "gà con" để giọng đọc có ngữ cảnh. EN không đổi. Vẫn ghi vào danh sách nghe.
image.brief: Dùng lại hình `explore_animals` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): hen with chicks pecking yard
image.alt.en: A hen and chicks looking for food
image.alt.vi: Gà mẹ và gà con tìm thức ăn
examples.1.en: chicks grow bigger
examples.1.vi: gà con lớn dần
examples.2.en: a frog breathes air
examples.2.vi: ếch hít thở không khí
examples.3.en: a cat drinks water
examples.3.vi: mèo uống nước

#### group explore_plants
label.en: Plants
label.vi: Cây
color: cham
sentence.en: Plants are alive, too. They grow.
sentence.vi: Cây cũng là vật sống. Cây lớn lên.
fact.en: A thirsty plant droops until it gets water.
fact.vi: Cây khát nước sẽ rũ xuống, cho tới khi có nước.
> Đã kiểm SK-111 (NParks Singapore) Cây thiếu nước thì héo rũ; tưới nước kịp thì cây tươi lại. Nguồn (đã mở 25/11): National Parks Board Singapore, Gardening Resource Library, "Wilting", https://gardeningsg.nparks.gov.sg/gardening-resource-library/wilting/ (trang nói héo luôn là dấu hiệu mất nước, và "many plants can bounce back if the wilting is treated within a day or two").
> `fact` mang ý "cây cần nước" của ví dụ một (câu q3, gợi ý câu q6, bài hai w1, bài ba w2 cần), nói bằng điều bé thấy được ở nhà (rau héo). Không nói rễ (bộ phận cây để dành *Cây quanh em*). Luật 7: ảnh là cây non tươi trên đất ẩm, không có cây héo; câu nói lúc cây khát nước, không tả ảnh.
image.brief: [ảnh] Một hàng cây rau non xanh (cải hoặc rau muống) vừa mọc trên luống đất nâu ở vườn rau, ảnh ngang, chụp thấp gần mặt đất, thấy rõ lá non và đất; không có người, không có tay, không có dụng cụ, không có chữ. Từ khoá tìm ảnh (EN): young vegetable seedlings soil row
image.alt.en: Young plants in the soil
image.alt.vi: Cây non mọc trên đất
examples.1.en: plants need water
examples.1.vi: cây cần nước
examples.2.en: plants need light
examples.2.vi: cây cần ánh sáng
examples.3.en: a rice plant grows tall
examples.3.vi: cây lúa lớn lên cao
> Hình gốc, dùng lại ở món Chơi, câu q5, từ `grow`, và các bài hai, ba. Ảnh ngang tự nhiên (một hàng cây thấp), hợp cả thẻ lựa chọn rất ngang.

#### group explore_things
label.en: Non-living things
label.vi: Vật không sống
color: nau_dat
sentence.en: A ball is not alive. It never grows.
sentence.vi: Quả bóng không phải vật sống. Quả bóng không bao giờ lớn lên.
fact.en: A ball bounces, but it never eats.
fact.vi: Quả bóng nảy được, nhưng không bao giờ biết ăn.
> Đã kiểm SK-111 (Arizona-Sonora Desert Museum, National Park Service) Vật không sống không ăn, không lớn. Nguồn (đã mở 25/11): Arizona-Sonora Desert Museum, thẻ từ vựng mẫu giáo, https://desertmuseum.org/wbs/docs/Kindergarten_Unit_1_Vocabulary_Cards.pdf ("Nonliving: Something that cannot grow, move, have babies, use nutrients, or breathe."); phụ: National Park Service (Zion), giáo án "Living, Non-Living", https://www.nps.gov/common/uploads/teachers/lessonplans/3rd%20Lesson%20Plan%20Living,%20Non-Living.pdf ("Living things also all need food and water…").
> Thẻ nguồn nói vật không sống "không tự di chuyển". Câu chỉ nói bóng nảy (khi bị ném, đập), không nói bóng tự di chuyển; giải thích, phản hồi trong bài không được nói bóng "tự" chạy hay nảy (đã soát 25/11: q1, q2, q5 không nói vậy).
> Luật 7: ảnh quả bóng nằm yên; câu nói bóng nảy (khi bị ném), không tả ảnh, không trái ảnh (tester lô 1, góp ý).
> Chữ in trang này mười lăm từ (câu chính tám, `fact` bảy). Không lặp câu q2 ("A ball needs food and water."): `fact` nói "ăn", câu q2 hỏi "cần thức ăn và nước".
image.brief: Dùng lại hình `w1_ball` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): ball plastic toy colorful
image.alt.en: A round ball
image.alt.vi: Quả bóng tròn
examples.1.en: a stone
examples.1.vi: hòn đá
examples.2.en: a glass marble
examples.2.vi: viên bi thuỷ tinh
examples.3.en: a toy car
examples.3.vi: chiếc ô tô đồ chơi
> Ví dụ chỉ là nhựa, thuỷ tinh, đá. Không dùng cái ghế gỗ, quyển vở, áo bông (làm từ vật từng sống; xem `_topic.md`, mục Đúng khoa học).

### new_words
id: 6a57f760-e231-41a9-9379-985b2f1c75ea
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: living_thing, non_living

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 28–29/11, nháp AI; chế độ từng giỏ một): hai giỏ "Alive" · "Vật sống" (gà mái, cây non, hoa sen) và "Not alive" · "Vật không sống" (khủng long đồ chơi, ô tô đồ chơi, bình tưới cây). Ba thẻ mỗi giỏ. Thẻ sai không vào giỏ; xếp hết sáu thẻ là xong.
> **Giỏ đặt theo ý chính của bài, không theo hai nhóm `required` cũ** (con vật, cây). Mục tiêu bài là "xếp được vật sống và vật không sống", nên ranh giới giữa hai giỏ phải là sống / không sống (TEMPLATE: "giữ ý chính của bài ở ranh giới giữa các giỏ"). Nhóm `limit` cũ thành giỏ thật: mọi thẻ đều có giỏ, nên **không còn món bẫy** (SK-071 Quyết định 2). Lệch luật "mỗi nhóm `required` một giỏ" (PM chốt qua đêm, Duy xem lại).
> Lấy lại trọn ý mà SK-072 làm yếu: giỏ "Vật sống" chỉ đóng khi có đủ cả gà mái lẫn hai cây, nên bé phải tự đặt cây vào giỏ vật sống (`plants_not_alive`). Ba đồ vật giống vật sống (khủng long đồ chơi trông như con vật, ô tô chạy được, bình tưới đi cùng cây): bé chạm nhầm ở giỏ một thì nghe `feedback` hỏi "nó có lớn lên không" (ý chính ba).
> Bỏ thẻ ếch (kệ cũ bảy món, giỏ tối đa sáu thẻ, chia đều ba và ba). Ếch còn ở câu q4.
> **Thứ tự giỏ:** giỏ một là "Alive" · "Vật sống": bé tìm con vật, cây trước (dễ thấy hơn "không lớn lên"; giỏ khẳng định đứng trước giỏ phủ định). Giỏ hai "Not alive" là giỏ cuối, ba đồ vật còn lại bé chạm từng cái (Quyết định 9). *(Nhãn "Thứ tự giỏ" thêm 29/11 chiều theo tester SK-071 mục d; thứ tự không đổi.)*

### tray
id: 601b2fab-cb58-4848-97ef-71dfd942b4b6
type: sort_into_groups
version: 1
prompt.en: Put each one in its basket.
prompt.vi: Em xếp mỗi thứ vào đúng giỏ nhé.
messages.start.en: Ask yourself: does it grow?
messages.start.vi: Em tự hỏi nhé: nó có lớn lên không?
messages.done.en: Great! Animals and plants grow. Things do not.
messages.done.vi: Tuyệt! Con vật và cây lớn lên. Đồ vật thì không.
> `prompt` sáu từ, `start` năm từ, `done` tám từ. `start` nói cách nghĩ (ý chính ba), không nêu tên giỏ. `done` đúng với cả bộ thẻ và nhắc lại "cây cũng lớn lên" (`plants_not_alive`). Lời `balanced`, `has_limited` cũ bỏ (khay SK-072).
> Ảnh giỏ: "Vật sống" là bàn tay em bé của ô Học "People" (người không là thẻ nào; ảnh gà mẹ của ô "Animals" giống thẻ gà mái, ảnh cây non là thẻ). "Vật không sống" **không** lấy ảnh quả bóng của ô "Non-living things": ảnh đó đã dùng sáu chỗ trong bài (ô Học, q1, q2, q3, q5, từ `non_living`; luật 7 tối đa ba). Dùng ảnh hòn đá cuội, cũng là ví dụ một của ô đó ("a stone"); đá không là thẻ, không là lựa chọn Quiz của bài này.

#### group tray_alive
label.en: Alive
label.vi: Vật sống
color: gi_dong
image.brief: Dùng lại hình `explore_people`. Từ khoá tìm ảnh (EN): baby hand holding adult finger
image.alt.en: A baby's hand holding a finger
image.alt.vi: Bàn tay em bé nắm ngón tay người lớn

#### group tray_not
label.en: Not alive
label.vi: Vật không sống
color: nau_dat
image.brief: Dùng lại hình `w1_stone` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): smooth pebble stone sand
image.alt.en: A smooth stone
image.alt.vi: Hòn đá cuội

#### item tray_hen
label.en: Hen
label.vi: Con gà mái
group: tray_alive
image.brief: Dùng lại hình `w3_hen` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): brown hen standing farmyard side view
image.alt.en: A hen in a yard
image.alt.vi: Con gà mái trong sân
feedback.en: Does it eat and grow bigger?
feedback.vi: Nó có ăn và lớn lên không nhỉ?

#### item tray_dinosaur
label.en: Toy dinosaur
label.vi: Khủng long đồ chơi
group: tray_not
image.brief: Dùng lại hình `q6` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): plastic toy dinosaur on table
image.alt.en: A toy dinosaur on a table
image.alt.vi: Khủng long đồ chơi trên bàn
feedback.en: It looks like an animal. Does it grow?
feedback.vi: Nó trông giống con vật. Nhưng nó có lớn lên không?
> Không dùng vịt đồ chơi (sườn ghi đó là ví dụ trong quiz của nguồn tham khảo). Bé Explorer chưa học chủ đề *Khủng long*; ở đây chỉ là một món đồ chơi hình con vật.

#### item tray_seedlings
label.en: Young plants
label.vi: Cây non
group: tray_alive
image.brief: Dùng lại hình `explore_plants`. Từ khoá tìm ảnh (EN): young vegetable seedlings soil row
image.alt.en: Young plants in the soil
image.alt.vi: Cây non mọc trên đất
feedback.en: Look! Will these little plants get taller?
feedback.vi: Em nhìn xem, cây nhỏ này có cao lên không?

#### item tray_car
label.en: Toy car
label.vi: Ô tô đồ chơi
group: tray_not
image.brief: [ảnh] Một chiếc ô tô đồ chơi bằng nhựa màu đỏ đặt trên sàn gạch, nhìn ngang thấy cả xe; không có logo, không có biển số, không có chữ, không có người, không có tay. Từ khoá tìm ảnh (EN): red plastic toy car side view
image.alt.en: A red toy car
image.alt.vi: Chiếc ô tô đồ chơi màu đỏ
feedback.en: It can roll. But does it grow?
feedback.vi: Nó chạy được. Nhưng nó có lớn lên không?
> Hình gốc, dùng lại ở câu q5, câu q6 và bài hai, ba. Xe nằm ngang, hợp thẻ rất ngang.

#### item tray_can
label.en: Watering can
label.vi: Bình tưới cây
group: tray_not
image.brief: [ảnh] Một bình tưới cây bằng nhựa màu xanh lá đặt trên nền gạch hoặc nền đất, nhìn ngang, thấy vòi dài; không có cây trong khung, không có nhãn hiệu, không có chữ, không có người. Từ khoá tìm ảnh (EN): green plastic watering can side view
image.alt.en: A green watering can
image.alt.vi: Bình tưới cây màu xanh
feedback.en: Does a watering can grow bigger?
feedback.vi: Bình tưới cây có lớn lên không nhỉ?

#### item tray_lotus
label.en: Lotus
label.vi: Hoa sen
group: tray_alive
image.brief: Dùng lại hình `w1_lotus` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): pink lotus flower pond
image.alt.en: A lotus flower on a pond
image.alt.vi: Bông hoa sen trên mặt ao
feedback.en: Does a lotus need water to grow?
feedback.vi: Hoa sen có cần nước để lớn lên không?
> `feedback` năm tới tám từ EN, hỏi đúng một điều (lớn lên, ăn, cần nước), không gọi tên giỏ. Ba đồ vật nói điều làm bé nhầm trước (giống con vật, chạy được) rồi hỏi "có lớn lên không".

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format: `single_choice` (q1, q3, q4, q5, q6; ba lựa chọn), `true_false` (q2). Bài này không dùng `order_sequence`: hai nhóm sống, không sống không có thứ tự tự nhiên.
> Hình câu hỏi của các câu có thẻ hình là góc vườn trung tính (app Explorer ẩn hình này khi mọi lựa chọn có hình).

### q1
id: b8e1c3f0-4060-44a7-b922-d49dda56556a
format: single_choice
version: 1
dok: 1
prompt.en: Which one is alive?
prompt.vi: Cái nào là vật sống?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for one that eats and drinks.
hint.vi: Em tìm cái biết ăn và biết uống nhé.
explanation_correct.en: Yes! A cat eats, drinks and grows.
explanation_correct.vi: Đúng rồi! Mèo biết ăn, biết uống và lớn lên.
explanation_wrong.en: The answer is the cat. It eats and grows.
explanation_wrong.vi: Đáp án là con mèo. Mèo biết ăn và lớn lên.
> dựa trên ô Animals

#### option q1_ball
correct: false
feedback.en: A ball does not eat or drink.
feedback.vi: Quả bóng không ăn, không uống.
label.en: ball
label.vi: quả bóng
image.brief: Dùng lại hình `w1_ball` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): ball plastic toy colorful
image.alt.en: A round ball
image.alt.vi: Quả bóng tròn

#### option q1_cat
correct: true
label.en: cat
label.vi: con mèo
image.brief: Dùng lại hình `w3_cat` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): tabby cat on step side view
image.alt.en: A cat on a step
image.alt.vi: Con mèo trên bậc thềm

#### option q1_sandals
correct: false
feedback.en: Sandals do not eat or grow.
feedback.vi: Đôi dép không ăn, không lớn lên.
label.en: sandals
label.vi: đôi dép
image.brief: [ảnh] Một đôi dép nhựa màu xanh đặt cạnh nhau trên nền gạch, ảnh ngang, chụp chếch từ trên xuống; không có chân người, không có logo, không có chữ. Từ khoá tìm ảnh (EN): pair of plastic sandals floor
image.alt.en: A pair of plastic sandals
image.alt.vi: Đôi dép nhựa
> Hình gốc, dùng lại ở câu q3. Đáp án (mèo) là ảnh bé đã gặp nhiều ở chủ đề trước; quả bóng bé vừa thấy ở Học; dép là ảnh mới nhưng là lựa chọn sai.

### q2
id: d8896331-7ab2-4c99-b9f0-f4124ba6d814
format: true_false
version: 1
dok: 1
prompt.en: A ball needs food and water.
prompt.vi: Quả bóng cần thức ăn và nước.
image.brief: Dùng lại hình `w1_ball` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): ball plastic toy colorful
image.alt.en: A round ball
image.alt.vi: Quả bóng tròn
answer: false
hint.en: Think of a ball on the floor.
hint.vi: Em nghĩ tới quả bóng nằm trên sàn nhé.
explanation_correct.en: A ball is non-living. It needs no food.
explanation_correct.vi: Quả bóng là vật không sống. Quả bóng không cần ăn.
explanation_wrong.en: This is false. A ball never eats.
explanation_wrong.vi: Câu này sai. Quả bóng không bao giờ ăn.
feedback_true.en: A ball never eats or drinks.
feedback_true.vi: Quả bóng không bao giờ ăn, uống.
> dựa trên ô Non-living things

### q3
id: 04e5adb3-8133-4df9-8b8e-100d8af23956
format: single_choice
version: 3
dok: 1
> dựa trên ô Animals (câu chính "Animals are alive. They eat and drink.") và ô Plants
> SK-193 (22/12): câu cũ có lựa chọn vô lý (hòn đá, dép).
prompt.en: What do cats and lotuses both need?
prompt.vi: Mèo và hoa sen đều cần gì?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of what they both drink.
hint.vi: Em nghĩ xem cả hai cùng uống gì nhé.
explanation_correct.en: Yes! Every living thing needs water.
explanation_correct.vi: Đúng rồi! Mọi vật sống đều cần nước.
explanation_wrong.en: The answer is water. Plants and animals need it.
explanation_wrong.vi: Đáp án là nước. Cây và con vật đều cần nước.

#### option q3_fish
correct: false
feedback.en: A cat eats fish. A lotus does not.
feedback.vi: Mèo ăn cá, còn sen thì không.
label.en: small fish
label.vi: cá nhỏ
image.brief: Dùng lại hình `q4_fish` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): small fish
image.alt.en: Tiny swimmers over the sand
image.alt.vi: Đàn con bé xíu bơi trên cát

#### option q3_water
correct: true
label.en: glass of water
label.vi: cốc nước
image.brief: [ảnh] Cốc nước trên bàn (ảnh đã có của câu này). Từ khoá tìm ảnh (EN): glass of water
image.alt.en: A clear glass on a table
image.alt.vi: Chiếc cốc trong suốt trên bàn

#### option q3_sand
correct: false
feedback.en: A lotus cannot grow in dry sand.
feedback.vi: Hoa sen không mọc được trên cát khô.
label.en: dry sand
label.vi: cát khô
image.brief: Dùng lại hình `q4_dunes` ở bài `sinh-vat-song-o-dau/noi-song-cua-con-vat`. Từ khoá tìm ảnh (EN): sand dunes
image.alt.en: Yellow hills under a blue sky
image.alt.vi: Những đồi vàng dưới trời xanh

### q4
id: 91d86575-0da6-4bb5-b4a4-a1dc26cb9166
format: single_choice
version: 1
dok: 2
prompt.en: Which one is non-living?
prompt.vi: Cái nào là vật không sống?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Animals and plants eat, drink and grow.
hint.vi: Con vật và cây có ăn, có uống, có lớn lên.
explanation_correct.en: Yes! A toy dinosaur never eats or grows.
explanation_correct.vi: Đúng rồi! Khủng long đồ chơi không ăn, không lớn lên.
explanation_wrong.en: The answer is the toy dinosaur. It never eats.
explanation_wrong.vi: Đáp án là khủng long đồ chơi. Nó không bao giờ ăn.
> dựa trên ô Non-living things (tên khủng long đồ chơi đã gặp ở thẻ Chơi của bài)
> DOK 2: món đồ chơi trông như con vật; bé phải dùng dấu hiệu "ăn, lớn lên", không dùng dáng. Hai lựa chọn sai là hai vật sống bé vừa gặp hôm nay (hoa sen ở giỏ Chơi, ếch ở câu w1; SK-071 bước 2 bỏ thẻ ếch).

#### option q4_dinosaur
correct: true
label.en: toy dinosaur
label.vi: khủng long đồ chơi
image.brief: Dùng lại hình `q6` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): plastic toy dinosaur on table
image.alt.en: A toy dinosaur on a table
image.alt.vi: Khủng long đồ chơi trên bàn

#### option q4_frog
correct: false
feedback.en: A frog is an animal that eats.
feedback.vi: Ếch là con vật, ếch biết ăn.
label.en: frog
label.vi: con ếch
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước

#### option q4_lotus
correct: false
feedback.en: A lotus is a plant that grows.
feedback.vi: Hoa sen là cây, sen lớn lên được.
label.en: lotus
label.vi: hoa sen
image.brief: Dùng lại hình `w1_lotus` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): pink lotus flower pond
image.alt.en: A lotus flower on a pond
image.alt.vi: Bông hoa sen trên mặt ao

### q5
id: ec1f9bea-d875-4326-93ba-f5069193435d
format: single_choice
version: 2
dok: 2
prompt.en: Which one will grow bigger?
prompt.vi: Cái nào sẽ lớn lên?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of a seed in wet soil.
hint.vi: Em nghĩ tới hạt giống trong đất ẩm nhé.
explanation_correct.en: Yes! Young plants grow big and tall.
explanation_correct.vi: Đúng rồi! Cây non sẽ lớn lên, cao dần.
explanation_wrong.en: The answer is the young plants. They grow taller.
explanation_wrong.vi: Đáp án là cây non. Cây non cao dần lên.
> dựa trên ô Plants
> Version 2 (SK-161): đổi lựa chọn `q5_ball` thành `q5_stone` (ảnh quả bóng chỉ còn q1, q2).
> DOK 2: áp dấu hiệu "lớn lên" vào cây (cây đứng yên nhưng lớn lên). Ba hình bé đều đã gặp hôm nay.

#### option q5_car
correct: false
feedback.en: A toy car stays the same size.
feedback.vi: Ô tô đồ chơi lúc nào cũng to như thế.
label.en: toy car
label.vi: ô tô đồ chơi
image.brief: Dùng lại hình `tray_car`. Từ khoá tìm ảnh (EN): red plastic toy car side view
image.alt.en: A red toy car
image.alt.vi: Chiếc ô tô đồ chơi màu đỏ

#### option q5_seedlings
correct: true
label.en: young plants
label.vi: cây non
image.brief: Dùng lại hình `explore_plants`. Từ khoá tìm ảnh (EN): young vegetable seedlings soil row
image.alt.en: Young plants in the soil
image.alt.vi: Cây non mọc trên đất

#### option q5_stone
correct: false
feedback.en: A stone stays the same size.
feedback.vi: Hòn đá lúc nào cũng to như thế.
label.en: stone
label.vi: hòn đá
image.brief: [ảnh] Hòn đá nhẵn trên cát. Từ khoá tìm ảnh (EN): smooth pebble stone sand
image.alt.en: A pebble on the sand
image.alt.vi: Hòn cuội trên cát

### q6
id: 507ea072-ad34-4ab9-b740-019290e4979e
format: single_choice
version: 1
dok: 2
misconception: plants_not_alive
prompt.en: Which one is alive, like you?
prompt.vi: Cái nào là vật sống, giống em?
image.brief: Dùng lại hình `explore_people` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): baby hand holding adult finger
image.alt.en: A baby's hand holding a finger
image.alt.vi: Bàn tay em bé nắm ngón tay người lớn
hint.en: Look for one that grows and drinks.
hint.vi: Em tìm cái biết lớn lên và biết uống nước nhé.
explanation_correct.en: Yes! A lotus grows, so it is alive.
explanation_correct.vi: Đúng rồi! Hoa sen lớn lên, nên là vật sống.
explanation_wrong.en: The answer is the lotus. It grows and drinks.
explanation_wrong.vi: Đáp án là hoa sen. Sen lớn lên và hút nước.
> dựa trên ô Plants (tên hoa sen đã gặp ở thẻ Chơi của bài)
> Câu misconception (`plants_not_alive`), bằng hình: hai lựa chọn sai là hai vật **cử động** được (bóng bay bay lên, ô tô chạy), đáp án là cây đứng yên. Bé nghĩ "cây không sống vì không cử động" sẽ chọn vật cử động.
> DOK 2: áp dấu hiệu "lớn lên, cần nước" vào một cây, bỏ qua dấu hiệu "cử động". Hình câu hỏi là bàn tay em bé (phía "like you" của câu), không phải vật nào trong lựa chọn.

#### option q6_balloon
correct: false
feedback.en: A balloon floats, but it never grows.
feedback.vi: Bóng bay bay lên được, nhưng không bao giờ lớn lên.
label.en: balloon
label.vi: quả bóng bay
image.brief: Dùng lại hình `w1_balloon` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): red balloon plain background
image.alt.en: A red balloon
image.alt.vi: Quả bóng bay màu đỏ

#### option q6_car
correct: false
feedback.en: A toy car rolls, but never eats.
feedback.vi: Ô tô đồ chơi chạy được, nhưng không biết ăn.
label.en: toy car
label.vi: ô tô đồ chơi
image.brief: Dùng lại hình `tray_car`. Từ khoá tìm ảnh (EN): red plastic toy car side view
image.alt.en: A red toy car
image.alt.vi: Chiếc ô tô đồ chơi màu đỏ

#### option q6_lotus
correct: true
label.en: lotus
label.vi: hoa sen
image.brief: Dùng lại hình `w1_lotus` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): pink lotus flower pond
image.alt.en: A lotus flower on a pond
image.alt.vi: Bông hoa sen trên mặt ao
> Hoa sen bé đã gặp ở chủ đề trước và ở kệ Chơi hôm nay; bóng bay là ảnh bé chưa gặp ở chủ đề Explorer nào (ảnh của *Hô hấp*), nhưng là lựa chọn sai, nên đáp án không phải "hình lạ".

## Từ vựng

### living_thing
id: 0bd0e87d-a843-451a-813e-7d42d3c417a8
tier: core
term.en: living thing
term.vi: vật sống
example.en: A frog is a living thing.
example.vi: Con ếch là một vật sống.
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước

### non_living
id: 9ed36451-2fa9-4a74-a3c7-d50b323e2211
tier: core
term.en: non-living
term.vi: không sống
example.en: A ball is non-living.
example.vi: Quả bóng là vật không sống.
image.brief: Dùng lại hình `w1_ball` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): ball plastic toy colorful
image.alt.en: A round ball
image.alt.vi: Quả bóng tròn

### air
id: fb895d1c-40d2-45b7-a1b7-c1759ce67e5a
tier: extra
term.en: air
term.vi: không khí
example.en: Living things need air.
example.vi: Vật sống cần không khí.
image.brief: Dùng lại hình `w1` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): rice field wind waves Vietnam
image.alt.en: Wind blowing over a rice field
image.alt.vi: Gió thổi trên cánh đồng lúa

### grow
id: f98aeff8-6891-4d9e-b796-4444f6afb0e9
tier: extra
term.en: grow
term.vi: lớn lên
example.en: Young plants grow every day.
example.vi: Cây non lớn lên mỗi ngày.
image.brief: Dùng lại hình `explore_plants`. Từ khoá tìm ảnh (EN): young vegetable seedlings soil row
image.alt.en: Young plants in the soil
image.alt.vi: Cây non mọc trên đất

## Thưởng

### bamboo_card
id: 2b061493-c50f-477a-8044-f89033434f3a
set: living_things
rarity: common
name.en: Bamboo
name.vi: Cây tre
tag.en: A fast grower
tag.vi: Cây lớn rất nhanh
fact.en: Some bamboo grows a lot in one day.
fact.vi: Có loài tre mỗi ngày lớn thêm rất nhiều.
image.brief: [ảnh] Một bụi tre xanh ở làng quê, thấy các thân tre và vài cây măng non nhú lên ở gốc, chụp ngang tầm, ảnh vuông được; không có người, không có nhà, không có chữ. Từ khoá tìm ảnh (EN): bamboo clump shoots Vietnam village
image.alt.en: A clump of green bamboo
image.alt.vi: Bụi tre xanh
> [CẦN KIỂM] Một số loài tre, nhất là lúc còn là măng, lớn rất nhanh trong một ngày (biên tập nhớ có loài gần một mét mỗi ngày). Câu cho bé không nêu con số. Thẻ nối ý "cây lớn lên, nên là vật sống". Hình gốc, bài năm dùng lại (món Chơi, câu q3).

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q3, q5, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** toàn ảnh chụp thật. Thẻ ba lựa chọn rất ngang (khung 5:2): ảnh mới chọn ảnh ngang, vật nằm ngang hoặc thấp; tránh ảnh dọc.
- **Ảnh cần tìm (năm):** hàng cây rau non trên luống (ô Học "Plants"); ô tô đồ chơi đỏ; bình tưới cây nhựa xanh; đôi dép nhựa; bụi tre có măng (thẻ).
- **Ảnh khó:** đồ chơi, dép, bình tưới thường có logo hay chữ in; chọn ảnh không thấy chữ hoặc cắt bỏ phần đó. Bóng bay (dùng lại của *Hô hấp*) là vật tròn có dây, trong thẻ 5:2 cần đặt vừa khung, không cắt mất bóng.
- **Dùng lại:** chủ đề *Gọi tên và nhóm động vật* (`w1`, `w1_lotus`, `explore_animals`, `explore_wild`, `tray_goldfish`, `explore_people`); *Khủng long* (`w3_cat`, `w3_hen`, `q4_frog`, `q6` khủng long đồ chơi); *Hô hấp* (`w1_water`, `w1_balloon`, `w1` cánh đồng lúa); *Bề mặt Trái Đất* (`w1_ball`).
- **Người trong hình:** chỉ hai bàn tay (ô "People", hình câu q6).
- **Màu:** Học: con người `vang_hoe`, con vật `gi_dong`, cây `cham`, vật không sống `nau_dat`. Giỏ (SK-071 bước 2): vật sống `gi_dong`, vật không sống `nau_dat` (cùng màu ô Học).
- **Màn giỏ (SK-071 bước 2):** giỏ "Alive" là bàn tay em bé (ô Học "People"; thẻ: gà mái, cây non, hoa sen); giỏ "Not alive" là hòn đá cuội của *Hô hấp* (thẻ: khủng long đồ chơi, ô tô đồ chơi, bình tưới cây). Ảnh giỏ khung vuông `tray_item`: hòn đá phải thấy rõ là một hòn đá (không chỉ một mảng xám). Không ảnh mới.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), chỉ các ảnh của màn giỏ; chốt sau khi phiên chính chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `explore_people` bàn tay em bé (chủ đề trước) | ô Học, hình câu q6, giỏ "Alive" | 3 |
  | `ho-hap/w1_stone` hòn đá cuội | giỏ "Not alive" | 1 |
  | `w3_hen` gà mái | thẻ | 1 |
  | `explore_plants` cây non | ô Học, thẻ, q5_seedlings, từ `grow` | 4 (quá luật 7 từ trước, không do giỏ; SK-077) |
  | `w1_lotus` hoa sen | thẻ, q4_lotus, q6_lotus | 3 |
  | `q6` khủng long đồ chơi | thẻ, q4_dinosaur | 2 |
  | `tray_car` ô tô đồ chơi | thẻ, q5_car, q6_car | 3 |
  | `tray_can` bình tưới cây | thẻ | 1 |
  | `w1_ball` quả bóng (không dùng ở giỏ) | ô Học, q1, q2, từ `non_living` | 4 (SK-161: q3, q5 đổi sang hòn đá; trong lượt hiện hai lần: q1, q2, hết `twice_in_run`) |
  | `ho-hap/w1_stone` hòn đá cuội | giỏ "Not alive", `q3_stone`, `q5_stone` | 3 (SK-161; lượt: q3, q5 = hai lần, hai điều khác nhau) |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (living thing, non-living). Chơi `sort_into_groups` (SK-071 bước 2): hai giỏ (`tray_alive`, `tray_not`), sáu thẻ, ba thẻ mỗi giỏ, không món bẫy. Khởi động `single_choice` (w1, hai lựa chọn), `true_false` (w2 Đúng). Quiz `single_choice` (q1, q3, q4, q5, q6), `true_false` (q2 Sai). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`plants_not_alive`).
- **Vị trí đáp án đúng:** hết hiệu lực 15/11 (SK-047, app xáo lựa chọn).
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, rồi giỏ "Alive" mở; chạm Khủng long đồ chơi → thẻ về kệ, đọc `feedback` ("It looks like an animal. Does it grow?"); chạm Con gà mái, Cây non, Hoa sen → vào giỏ, giỏ đóng, giỏ "Not alive" mở; chạm ba đồ vật còn lại → `done` và mũi tên sang Quiz.
- **Câu hỏi chiều phủ định** (rà chữ tester 14/11 n4): q4 "Which one is non-living?" · "Cái nào là vật không sống?" không viết khẳng định được; đề xuất ios-dev cho giọng đọc chậm và nhấn "non-living" · "không" (như SK-041 13/11 n13).
- **Thẻ thưởng:** bộ mới `set: living_things`; đề xuất khoá `collectible.set.living_things` "Living things cards" · "Thẻ sinh vật".
- **Từ EN có thể ngoài Starters/Movers:** living thing, non-living, alive, grow, sandals, toy dinosaur, watering can, lotus, bamboo, seedlings (không dùng trong chữ bé nghe, chỉ trong từ khoá tìm ảnh).
