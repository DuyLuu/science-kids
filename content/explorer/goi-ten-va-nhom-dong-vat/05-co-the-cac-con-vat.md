---
id: c49fbb02-e526-4423-9e05-37b094d4f6b9
topic: goi-ten-va-nhom-dong-vat
slug: co-the-cac-con-vat
order: 5
stage: apply
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: Animal structure
vi: Cơ thể các con vật
> Giữ đúng tên ở `content/syllabus.json` (`naming-and-grouping-animals`, bài số năm). Tên EN là tên bài trong danh mục; chữ trong bài không dùng "structure" · "cấu tạo" (bảng Tên gọi ở `_topic.md`).

## Mục tiêu
en: I can compare the body parts of animals.
vi: Em so sánh được bộ phận cơ thể của các con vật.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-041, ngày 12/11/2026. Mọi dòng `id:` để trống; chạy `ids` sau bài một đến bốn.
> Bài vận dụng (`apply`): dùng những con vật và nhóm của bài hai đến bốn để so sánh bộ phận cơ thể. Sửa `all_animals_four_legs` ở ô Học "Legs", phần Chơi (giỏ không chân, hai chân, bốn chân), câu q4 và câu q6 (gắn key).

## Ý chính
1.en: Animals have different body parts.
1.vi: Các con vật có những bộ phận cơ thể khác nhau.
2.en: Each body part has a job. Fins help fish swim.
2.vi: Mỗi bộ phận cơ thể làm một việc. Vây giúp cá bơi.
3.en: We can group animals by counting legs.
3.vi: Mình đếm chân để xếp nhóm các con vật.
> Từ cụ thể tới trừu tượng: bộ phận nhìn thấy, việc bộ phận đó làm, rồi dùng bộ phận để xếp nhóm.
> Ghép ý chính (SK-071 đợt 4, sửa `same_best_group`; TEMPLATE luật 4): trước 27/11 cả ba ý cùng nhắm ô "Special parts" (chung "animal", "part", "help"). Ý một giữ chữ, ghép ô "Special parts" (con voi). Ý hai thêm ví dụ vây cá, ghép ô "Fins and tail" (con cá chép). Ý ba nói cụ thể cách xếp nhóm của phần Chơi (đếm chân), ghép ô "Legs" (con gà mái). Ý của ba ý chính không đổi. Tính tay theo `key-points.ts`; phiên chính in `validate --key-points` để chốt.

## Khởi động

> Hai câu: w1 ôn bài bốn (bài trước), w2 ôn bài hai (ba ngày trước).

### w1
id: 7ce73f89-b8e3-42d7-b838-bc72da1548f8
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/ca-va-luong-cu
prompt.en: Which one breathes with gills?
prompt.vi: Con nào thở bằng mang?
image.brief: Dùng lại hình `q1` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): village pond duckweed bank
image.alt.en: A pond in a village
image.alt.vi: Cái ao ở làng quê
hint.en: Which one lives in water?
hint.vi: Em nghĩ xem con nào sống dưới nước?
explanation_correct.en: Yes! A goldfish breathes in water with gills.
explanation_correct.vi: Đúng rồi! Cá vàng thở dưới nước bằng mang.
explanation_wrong.en: The answer is the goldfish. It is a fish.
explanation_wrong.vi: Đáp án là cá vàng. Cá thở bằng mang.

#### option w1_cat
correct: false
feedback.en: A cat breathes air with its nose.
feedback.vi: Mèo thở không khí bằng mũi.
label.en: cat
label.vi: con mèo
image.brief: Dùng lại hình `w3_cat` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): tabby cat on step side view
image.alt.en: A cat on a step
image.alt.vi: Con mèo trên bậc thềm

#### option w1_sparrow
correct: false
feedback.en: A sparrow lives in the air, not water.
feedback.vi: Chim sẻ sống trên cạn, không sống dưới nước.
label.en: sparrow
label.vi: chim sẻ
image.brief: Dùng lại hình `tray_sparrow` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): Eurasian tree sparrow perched branch
image.alt.en: A sparrow on a branch
image.alt.vi: Chim sẻ đậu trên cành

#### option w1_goldfish
correct: true
label.en: goldfish
label.vi: cá vàng
image.brief: Dùng lại hình `tray_goldfish` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): goldfish aquarium plants side view
image.alt.en: A goldfish in a tank
image.alt.vi: Cá vàng trong bể

### w2
id: cc7d5056-3f38-4a1b-92af-7183dc03c84b
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/dong-vat-co-vu
prompt.en: A cat feeds its kittens milk.
prompt.vi: Mèo mẹ cho mèo con bú sữa.
image.brief: Dùng lại hình `q4` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): kitten sitting floor looking up
image.alt.en: A kitten looking up
image.alt.vi: Mèo con ngẩng đầu nhìn lên
> SK-077 phần C (đợt 4): hình đổi từ ảnh mèo (dùng bốn chỗ trong bài, hiện ba lần trong lượt: w1, câu này, q6) sang ảnh mèo con một mình. Mèo con không bú trong ảnh, nên không đưa bằng chứng.
answer: true
hint.en: Is a cat a mammal?
hint.vi: Em nghĩ xem mèo có phải động vật có vú không?
explanation_correct.en: Yes! Cats are mammals.
explanation_correct.vi: Đúng rồi! Mèo là động vật có vú.
explanation_wrong.en: This is true. Kittens drink milk.
explanation_wrong.vi: Câu này đúng. Mèo con bú sữa mẹ.
feedback_false.en: Kittens drink milk from their mother cat.
feedback_false.vi: Mèo con bú sữa của mèo mẹ.
> Hình là mèo con một mình, không phải ảnh mèo mẹ cho con bú của bài hai (bằng chứng của đáp án).

## Học

> Bốn ô, mỗi ô một bộ phận và việc nó giúp con vật làm: chân, cánh, vây và đuôi, bộ phận đặc biệt (vòi, mai, mỏ, sừng). Từ cụ thể (chân, ai cũng có) tới ít gặp hơn.
> Ô "Legs" có ví dụ "a snake has no legs", "a hen has two legs" để sửa `all_animals_four_legs`.
> SK-070 lô 1 (25/11, nháp AI): mỗi ô có thêm `fact` ("Bé có biết?"); ô có `fact` thì app không đọc `examples` nữa. Ý "rắn không có chân" (sửa `all_animals_four_legs`, câu w1 bài sáu) nay ở `fact` ô "Legs"; "gà có hai chân" bé thấy trong ảnh ô đó. Ý "voi dùng vòi lấy thức ăn" (câu w2 bài một *Cơ thể của em*) nay ở `fact` ô "Special parts". Mai rùa (câu q3) bé nhìn thấy trong ảnh lựa chọn. Bảng hệ quả ở SK-070 mục "Content-editor lô 1".

### explore
id: fdc34ff5-6ca2-461d-b306-b116d44beced
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_legs
label.en: Legs
label.vi: Chân
color: gi_dong
sentence.en: Legs help animals walk, run and jump.
sentence.vi: Chân giúp con vật đi, chạy và nhảy.
fact.en: Snakes slide along with no legs at all.
fact.vi: Rắn trườn đi mà không có cái chân nào.
> Đã kiểm SK-111 (San Diego Zoo Wildlife Alliance) Rắn không có chân, di chuyển bằng cách co duỗi cơ dọc thân. Nguồn (đã mở 25/11): San Diego Zoo Wildlife Alliance, "Snake", https://animals.sandiegozoo.org/animals/snake ("…lack of legs, eyelids, or ear flaps distinguish snakes…" · "By squeezing and relaxing the muscles down each side of its body, a snake is able to move forward.").
> `fact` mang ý của ví dụ ba ("a snake has no legs"), thêm cách rắn di chuyển: sửa `all_animals_four_legs` (câu q4, q6 là DOK 2 đếm chân trên ảnh) và câu w1 bài sáu ("A snake has four legs.", Sai) cần (ngoại lệ luật 4). Ảnh con gà mái thấy hai chân, nên ý "hai chân" bé thấy được. Chữ in mười lăm từ.
image.brief: Dùng lại hình `w3_hen` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): brown hen standing farmyard side view
image.alt.en: A hen in a yard
image.alt.vi: Con gà mái trong sân
examples.1.en: a dog has four legs
examples.1.vi: chó có bốn chân
examples.2.en: a hen has two legs
examples.2.vi: gà có hai chân
examples.3.en: a snake has no legs
examples.3.vi: rắn không có chân
examples.4.en: long back legs help a frog jump
examples.4.vi: chân sau dài giúp ếch nhảy xa

#### group explore_wings
label.en: Wings
label.vi: Cánh
color: vang_hoe
sentence.en: Wings help birds and bats fly.
sentence.vi: Cánh giúp chim và dơi bay.
fact.en: A bat flies with its hands!
fact.vi: Dơi bay bằng đôi bàn tay của nó!
> Đã kiểm SK-111 (National Park Service) Cánh dơi là lớp da căng giữa các ngón tay rất dài; tên nhóm dơi (Chiroptera) nghĩa là "cánh tay". Nguồn (đã mở 25/11): National Park Service, "How bats fly", https://www.nps.gov/subjects/bats/how-bats-fly.htm ("a bat's wing resembles a modified human hand." · "flexible skin membrane that extends between each long finger bone"; Chiroptera means "hand wing").
> Thay ví dụ hai ("a bat has wings of skin") bằng một điều bất ngờ hơn, không chép. Không trùng `fact` thẻ dơi ở bài hai ("Bats are the only mammals that really fly."). Luật 7: ảnh con cò đang bay, không thấy dơi.
image.brief: Dùng lại hình `tray_egret` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): white egret flying over grass
image.alt.en: An egret flying over the grass
image.alt.vi: Con cò bay trên bãi cỏ
examples.1.en: an egret spreads its wings
examples.1.vi: cò dang rộng đôi cánh
examples.2.en: a bat has wings of skin
examples.2.vi: cánh dơi là một lớp da mỏng
examples.3.en: a penguin's wings help it swim
examples.3.vi: cánh giúp chim cánh cụt bơi
> [CẦN KIỂM] Cánh dơi là lớp da căng giữa các ngón tay dài. Ví dụ ba nối bài ba (`all_birds_fly`).

#### group explore_fins
label.en: Fins and tail
label.vi: Vây và đuôi
color: cham
sentence.en: Fins and a tail help fish swim.
sentence.vi: Vây và đuôi giúp cá bơi.
fact.en: Dolphins have fins, too, but they are mammals.
fact.vi: Cá heo cũng có vây, nhưng cá heo là động vật có vú.
> Đã kiểm E2 (kiến thức phổ thông; nguồn NOAA ở bài 2 ô "Big and small"): Cá heo có vây nhưng là động vật có vú. Nguồn (đã mở 25/11): NOAA Ocean Service, "Is a dolphin a fish?", https://oceanservice.noaa.gov/facts/dolphin.html ("…dolphins are mammals, not fish."); NOAA Fisheries, "Common bottlenose dolphin", https://www.fisheries.noaa.gov/species/common-bottlenose-dolphin ("triangular dorsal fin").
> `fact` mang ý của ví dụ ba ("a dolphin has fins, too") và nói rõ ý ghi chú cũ để ngỏ (cùng bộ phận không có nghĩa là cùng nhóm; ý chính ba). Bé đã học cá heo là động vật có vú ở bài hai, bốn, nên không thêm khái niệm mới. Luật 7: ảnh cá chép, không thấy cá heo. Chữ in mười lăm từ.
image.brief: Dùng lại hình `explore_fish` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): common carp swimming underwater side view
image.alt.en: A carp swimming
image.alt.vi: Con cá chép đang bơi
examples.1.en: a carp moves its tail
examples.1.vi: cá chép quẫy đuôi
examples.2.en: fins help it turn
examples.2.vi: vây giúp cá bơi lượn
examples.3.en: a dolphin has fins, too
examples.3.vi: cá heo cũng có vây
> Ví dụ ba nối bài bốn: cá heo có vây nhưng là động vật có vú. Cùng bộ phận không có nghĩa là cùng nhóm; bài không nói thẳng ý này để giữ câu ngắn.

#### group explore_special
label.en: Special parts
label.vi: Bộ phận đặc biệt
color: do_son
sentence.en: Each part helps the animal do a job.
sentence.vi: Mỗi bộ phận giúp con vật làm một việc.
fact.en: An elephant's trunk smells and grabs food.
fact.vi: Vòi voi vừa để ngửi, vừa để lấy thức ăn.
> Đã kiểm E2 (kiến thức phổ thông): Voi dùng vòi để ngửi và để nhặt thức ăn. Nguồn (đã mở 25/11): National Geographic Kids, "African elephant", https://kids.nationalgeographic.com/animals/mammals/facts/african-elephant ("Like most noses, trunks are for smelling." · voi dùng vòi "picking a berry from the ground or plucking a single leaf off a tree"; sửa câu trích 25/11 theo tester lô 1); phụ: Animal Diversity Web, "Elephas maximus", https://animaldiversity.org/accounts/Elephas_maximus/ ("use their trunk to reach out and smell things"). Trang NatGeo nói voi châu Phi, ADW nói voi châu Á (ảnh ô này).
> `fact` mang ý của ví dụ một ("an elephant's trunk picks up food"), thêm điều bất ngờ (vòi để ngửi): câu w2 bài một *Cơ thể của em* ("Which animal uses its trunk to eat?") cần (ngoại lệ luật 4). Ảnh con voi dưới nước, thấy vòi: khớp. Chữ in mười lăm từ.
image.brief: Dùng lại hình `explore_big_small` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): Asian elephant standing in water
image.alt.en: An elephant in the water
image.alt.vi: Con voi dưới nước
examples.1.en: an elephant's trunk picks up food
examples.1.vi: voi dùng vòi nhặt thức ăn
examples.2.en: a hard shell keeps a turtle safe
examples.2.vi: mai cứng che chở cho rùa
examples.3.en: a duck's beak finds food in mud
examples.3.vi: mỏ vịt mò thức ăn trong bùn
examples.4.en: a buffalo has two horns
examples.4.vi: con trâu có hai cái sừng
> Ảnh voi riêng của chủ đề, gốc ở bài hai `explore_big_small` (designer 12/11: ảnh voi *Khủng long* thấy chuồng).

### new_words
id: ec14fbdb-019b-4e88-9ace-756437d568e9
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: body_part, wing, fin

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 1, 27/11, nháp AI): bé đếm chân rồi xếp sáu con vào ba giỏ, theo thứ tự mở: hai chân (gà mái, cò), bốn chân (mèo, ếch), không có chân (rắn, cá chép). *(29/11 chiều: giỏ "No legs" chuyển từ đầu xuống cuối; xem dòng `>` ở giỏ đó.)* Thẻ sai không vào giỏ; xếp hết sáu thẻ là xong.
> Dùng ngay ô "Legs" (`all_animals_four_legs`): bé phải đếm chân từng con, và tự đặt rắn, cá vào giỏ "No legs", gà, cò vào giỏ "Two legs". Giỏ lấy lại ý "đủ ba kiểu chân" mà SK-072 làm yếu đi. Đúng ý chính ba mới ("We can group animals by counting legs.").
> **Bỏ hai món bẫy** (ghế đẩu, vịt cao su; nhóm "Not an animal"), theo Duy chốt 25/11. Ý phân biệt của bẫy cũ là "đồ vật có chân, đồ vật giống con vật thì không phải con vật". **Quiz bài này chưa có câu nào hỏi ý đó**: đề xuất ở SK-071 mục "Content-editor bước 1 (đợt 4)", không thêm câu.
> **Khoá `tray_stool`, `tray_rubber_duck` hết trong bài**, mà bốn bài ở chủ đề khác "Dùng lại hình" hai khoá này (`chuoi-thuc-an/01`, `co-the-cua-em/01`, `/02`, `lon-len/01`). Hai brief gốc chép ở đây để các bài đó trỏ lại ở đợt 10; designer giữ nguyên hai mục `tray.tray_stool`, `tray.tray_rubber_duck` trong file chọn ảnh của bài này tới khi đợt 10 xong (ghi ở SK-071):
> - `tray_stool`: [ảnh] Một chiếc ghế đẩu gỗ chân cao trên nền tối, chụp chéo thấy rõ ba chân (chân thứ tư khuất phía sau); không có người, không có nhãn hiệu, không có chữ. Từ khoá tìm ảnh (EN): wooden stool four legs floor. `alt`: "A wooden stool" · "Chiếc ghế đẩu gỗ".
> - `tray_rubber_duck`: [ảnh] Một con vịt cao su màu vàng đặt trên thành chậu nước hoặc nền trơn, nhìn nghiêng; không có nhãn hiệu, không có chữ in trên vịt, không có tay người. Từ khoá tìm ảnh (EN): yellow rubber duck side view. `alt`: "A yellow rubber duck" · "Con vịt cao su màu vàng".
> Ảnh giỏ không lấy được từ ô Học: ảnh ô "Legs" (gà mái), "Wings" (cò), "Fins and tail" (cá chép) đều là thẻ. Ba giỏ dùng lại ảnh có sẵn của chủ đề, khác loài với mọi thẻ: cá heo (không có chân, có vây; `fact` ô "Fins and tail" nói tới cá heo), vịt (hai chân) và chó nằm (bốn chân). Không dùng chim sẻ (đáp án câu q6 "con nào có hai chân") và chim cánh cụt (thẻ câu q4). Đổi 28/11 sau tester đợt 4: giỏ "Two legs" vẹt → vịt, giỏ "Four legs" voi (ảnh ô "Special parts") → chó; lý do dưới từng giỏ.

### tray
id: f475a460-e4d7-48b7-91f9-560dcd9eda56
type: sort_into_groups
version: 1
prompt.en: Put each animal in its basket.
prompt.vi: Em xếp mỗi con vật vào đúng giỏ nhé.
messages.start.en: Count the legs on each animal.
messages.start.vi: Em đếm chân của từng con vật nhé.
messages.done.en: Great! Not every animal has four legs.
messages.done.vi: Tuyệt! Đâu phải con nào cũng có bốn chân.
> `done` giữ chữ `balanced` cũ: bé xếp xong là đã thấy đủ ba kiểu chân, câu luôn đúng và nhắc lại `all_animals_four_legs`. `prompt` sáu từ, `start` sáu từ, `done` bảy từ.

#### group tray_two
label.en: Two legs
label.vi: Hai chân
color: vang_hoe
image.brief: Dùng lại hình `w1_duck` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Cắt vuông lấy cả con vịt, thấy rõ hai bàn chân cam đứng trên cỏ; không cắt mất chân. Từ khoá tìm ảnh (EN): duck standing pond bank
image.alt.en: A duck standing on the grass
image.alt.vi: Con vịt đứng trên bãi cỏ
> SK-071 sau tester đợt 4 (28/11, PM chốt): ảnh vẹt yến phụng chỉ thấy một bàn chân (chân kia khuất sau thân), bé không đếm được hai chân. Đổi sang ảnh vịt `w1_duck` (thấy hai chân cam). Không dùng chim cánh cụt: là thẻ giữa của q4 ("Tap from no legs to four legs"), giỏ mang ảnh đó là dạy thẳng đáp án q4. Vịt khác loài với hai thẻ cùng giỏ (gà mái, cò); ở cỡ giỏ vẫn phân biệt được với gà mái (cổ dài, mỏ bẹt; gà mái mào đỏ). `alt` giống mọi chỗ dùng lại ảnh này trong chủ đề.
> Vịt cũng là lựa chọn q1 (đáp án, "Which animal has wings?") và q5 (lựa chọn sai, "Which one swims with fins?"). Giỏ dạy "vịt có hai chân", hai câu hỏi điều khác (có cánh; bơi bằng gì), nên không lộ đáp án. Giỏ không tính vào lượt (lượt = Khởi động + Quiz): ảnh vịt vẫn hai lần trong lượt.

#### group tray_four
label.en: Four legs
label.vi: Bốn chân
color: gi_dong
image.brief: Dùng lại hình `explore_pets` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Cắt vuông lấy cả con chó, thấy đủ bốn chân; không cắt mất chân nào. Từ khoá tìm ảnh (EN): yellow dog lying porch Vietnam
image.alt.en: A dog lying on the floor
image.alt.vi: Chú chó nằm trên sàn nhà
> SK-071 sau tester đợt 4 (28/11, PM chốt): ảnh voi cũ (`explore_big_small` qua `explore_special`, hai chặng) là hai con voi đứng dưới nước, nước ngập quá nửa chân: không đếm được bốn chân, lại có hai con. Đổi sang ảnh chó nằm của bài một, trỏ thẳng hình gốc. Chó không là thẻ của bài (thẻ: rắn, cá chép, gà mái, cò, mèo, ếch). Chó là lựa chọn sai q1 ("Which animal has wings?", `feedback` "A dog has four legs, no wings."): giỏ dạy đúng điều `feedback` đó nói, không lộ đáp án q1.
> Designer kiểm ảnh (cắt gần 4:3, 28/11) thấy đủ bốn chân. Không thấy thì báo content-editor; phương án dự phòng là ảnh rùa đang bò (`q3_turtle` ở bài `khung-long/vi-sao-khung-long-bien-mat`, thấy chân), không dùng trâu (thẻ q4) hay cóc (giống thẻ ếch).

#### group tray_none
label.en: No legs
label.vi: Không có chân
color: cham
image.brief: Dùng lại hình `tray_dolphin` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): dolphin jumping out of sea NOAA
image.alt.en: A dolphin jumping out of the sea
image.alt.vi: Cá heo nhảy lên khỏi mặt biển
> Nhãn "No legs" · "Không có chân" là tên loại, không phải câu phủ định về đáp án.
> **Thứ tự giỏ, đổi 29/11 chiều** (tester SK-071 "Lô nội dung 2" mục d; TEMPLATE: giỏ dễ thấy nhất đứng đầu): giỏ phủ định "No legs" chuyển từ đầu xuống **cuối**. Thứ tự mở: "Two legs" (đếm hai chân dễ nhất, gà mái đứng thấy rõ), "Four legs", "No legs". Bé vẫn phải đếm: lúc hai giỏ đầu mở, chạm rắn hay cá chép thì thẻ về kệ và bé nghe `feedback` ("Look along its body. Any legs?", "Look under its body. Any legs?"); chạm mèo, ếch lúc giỏ "Two legs" mở thì nghe câu đếm chân. `start` "Count the legs on each animal." vẫn đúng.

#### item tray_snake
label.en: Snake
label.vi: Con rắn
group: tray_none
image.brief: Dùng lại hình `q5` ở bài `goi-ten-va-nhom-dong-vat/chim-va-bo-sat`. Từ khoá tìm ảnh (EN): green snake resting on branch
image.alt.en: A snake on the leaves
image.alt.vi: Con rắn nằm trên lá
feedback.en: Look along its body. Any legs?
feedback.vi: Em nhìn dọc thân nó. Có chân không?

#### item tray_hen
label.en: Hen
label.vi: Con gà mái
group: tray_two
image.brief: Dùng lại hình `w3_hen` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): brown hen standing farmyard side view
image.alt.en: A hen in a yard
image.alt.vi: Con gà mái trong sân
feedback.en: Count the legs it stands on.
feedback.vi: Em đếm số chân nó đứng nhé.

#### item tray_carp
label.en: Carp
label.vi: Cá chép
group: tray_none
image.brief: Dùng lại hình `explore_fish` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): common carp swimming underwater side view
image.alt.en: A carp swimming
image.alt.vi: Con cá chép đang bơi
feedback.en: Look under its body. Any legs?
feedback.vi: Em nhìn phía dưới thân nó. Có chân không?

#### item tray_cat
label.en: Cat
label.vi: Con mèo
group: tray_four
image.brief: Dùng lại hình `w3_cat` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): tabby cat on step side view
image.alt.en: A cat on a step
image.alt.vi: Con mèo trên bậc thềm
feedback.en: Count its legs, one by one.
feedback.vi: Em đếm từng cái chân của nó nhé.

#### item tray_egret
label.en: Egret
label.vi: Con cò
group: tray_two
image.brief: Dùng lại hình `tray_egret` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): white egret flying over grass
image.alt.en: An egret flying over the grass
image.alt.vi: Con cò bay trên bãi cỏ
feedback.en: Look below its body. Count the legs.
feedback.vi: Em nhìn phía dưới thân nó, đếm chân nhé.
> Ảnh cò đang bay: hai chân duỗi về phía sau vẫn thấy được. Người chọn ảnh kiểm lại; không thấy rõ chân thì thay món này bằng chim sẻ (`tray_sparrow` của *Hô hấp*, chân bám cành).

#### item tray_frog
label.en: Frog
label.vi: Con ếch
group: tray_four
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước
feedback.en: Count its front and back legs.
feedback.vi: Em đếm chân trước và chân sau của nó nhé.
> `feedback` sáu thẻ năm đến bảy từ EN, chỉ chỗ cần nhìn hoặc việc cần làm (đếm chân), không nói số chân, không gọi tên giỏ.

## Quiz

> Hình tư duy: spectrum (lộ trình ở `_topic.md`).
> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q3, q5, q6; ba lựa chọn), `true_false` (q2), `order_sequence` (q4).
> Mọi lựa chọn là một con vật cả con; câu hỏi nói tới bộ phận, bé nhìn bộ phận trên hình con vật. Không có lựa chọn là ảnh cận một bộ phận rời (khó nhận ra với bé năm tuổi). Từ E2 (29/11 tối) câu q1, q3 có nhãn lựa chọn là tên bộ phận (wings, shell, legs; fins, legs, wings), ảnh vẫn là cả con.

### q1
id: 152a9573-b69b-46d5-a86f-e5ba389074be
format: single_choice
version: 1
dok: 1
prompt.en: Which body part helps a bird fly?
prompt.vi: Bộ phận nào giúp chim bay?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of a bird up in the sky.
hint.vi: Em nghĩ tới con chim bay trên trời nhé.
explanation_correct.en: Yes! Birds flap their wings to fly.
explanation_correct.vi: Đúng rồi! Chim vỗ cánh để bay.
explanation_wrong.en: The answer is wings. Wings help birds fly.
explanation_wrong.vi: Đáp án là đôi cánh. Cánh giúp chim bay.
> E2 (content-editor 29/11 tối, nháp AI; SK-082 danh sách E2 #1 bài 5 · q1): câu cũ "Which animal has wings?" (vịt, cóc, chó) đổi sang hỏi bộ phận, để từ core `wing` là nhãn đáp án và `body part` ở câu hỏi. Giữ ô q1, `single_choice`, DOK 1 (nhớ lại ô "Wings"). Như luật của bài, mỗi lựa chọn là ảnh cả con; nhãn là bộ phận bé nhìn thấy trên con đó. Bỏ hai lựa chọn vịt, cóc (đều dùng lại ảnh, không chỗ nào trỏ khoá `q1_duck`, `q1_toad` của bài này).

#### option q1_wings
correct: true
label.en: wings
label.vi: đôi cánh
image.brief: Dùng lại hình `w1_duck` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): duck standing pond bank
image.alt.en: A duck standing on the grass
image.alt.vi: Con vịt đứng trên bãi cỏ
> Ảnh vịt (như lựa chọn đúng cũ), không dùng ảnh cò bay của ô "Wings": ảnh cò đã ba chỗ trong bài (ô Học, thẻ Chơi, từ `wing`). Ảnh vịt nay hai chỗ (giỏ "Two legs", câu này).

#### option q1_shell
correct: false
feedback.en: A shell keeps a turtle safe.
feedback.vi: Mai cứng che chở cho con rùa.
label.en: shell
label.vi: cái mai
image.brief: Dùng lại hình `q3_turtle` ở bài `khung-long/vi-sao-khung-long-bien-mat`. Từ khoá tìm ảnh (EN): freshwater turtle walking side view scaly legs
image.alt.en: A turtle walking
image.alt.vi: Con rùa đang bò

#### option q1_dog
correct: false
feedback.en: Legs help a dog walk and run.
feedback.vi: Chân giúp chó đi và chạy.
label.en: legs
label.vi: chân
image.brief: Dùng lại hình `explore_pets` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): yellow dog lying porch Vietnam
image.alt.en: A dog lying on the floor
image.alt.vi: Chú chó nằm trên sàn nhà

### q2
id: 4a81627e-bea7-45e4-b67d-83b8b8ae8a86
format: true_false
version: 1
dok: 1
prompt.en: A fish uses legs to swim.
prompt.vi: Cá bơi bằng chân.
image.brief: Dùng lại hình `tray_goldfish` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): goldfish aquarium plants side view
image.alt.en: A goldfish in a tank
image.alt.vi: Cá vàng trong bể
answer: false
hint.en: Look closely at the fish's body.
hint.vi: Em nhìn kỹ thân con cá nhé.
explanation_correct.en: A fish has no legs. It swims with fins.
explanation_correct.vi: Cá không có chân. Cá bơi bằng vây và đuôi.
explanation_wrong.en: This is false. Fish swim with fins.
explanation_wrong.vi: Câu này sai. Cá bơi bằng vây.
feedback_true.en: A fish swims with fins, not legs.
feedback_true.vi: Cá bơi bằng vây, không bằng chân.

### q3
id: cd7d9540-f6b6-4d0b-8d35-71ae6a88facb
format: single_choice
version: 1
dok: 1
prompt.en: Fish swim fast. What do they use?
prompt.vi: Cá bơi nhanh lắm. Cá bơi bằng gì?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look at the sides and back of a fish.
hint.vi: Em nhìn hai bên và trên lưng con cá nhé.
explanation_correct.en: Yes! Fins help fish swim.
explanation_correct.vi: Đúng rồi! Vây giúp cá bơi.
explanation_wrong.en: The answer is fins. Fish swim with fins.
explanation_wrong.vi: Đáp án là vây. Cá bơi bằng vây.
> E2 (content-editor 29/11 tối, nháp AI; SK-082 danh sách E2 #1 bài 5 · q3): câu cũ "Which animal has a hard shell?" (thằn lằn, rùa, gà mái; ý một) đổi sang ý hai (mỗi bộ phận một việc), để từ core `fin` là nhãn đáp án. Giữ ô q3, `single_choice`, DOK 1 (nhớ lại ô "Fins and tail"). Mỗi lựa chọn là ảnh cả con, nhãn là bộ phận con đó dùng để di chuyển. Ếch bơi bằng chân thật, nên lựa chọn "chân" đúng với con ếch mà sai với cá (`feedback` nói rõ). Câu q2 cùng ý ("A fish uses legs to swim.", Sai) hỏi theo chiều ngược, ở dạng Đúng/Sai; câu này bé phải chọn tên bộ phận. Mai rùa chuyển sang lựa chọn sai của câu q1. Bỏ ba lựa chọn cũ (đều dùng lại ảnh, không chỗ nào trỏ khoá `q3_*` của bài này).

#### option q3_fins
correct: true
label.en: fins
label.vi: vây
image.brief: Dùng lại hình `q1_perch` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): climbing perch Anabas testudineus live
image.alt.en: A climbing perch in water
image.alt.vi: Con rô đồng dưới nước
> Ảnh cá rô đồng, không dùng ảnh cá chép: cá chép đã ba chỗ trong bài (ô Học, thẻ Chơi, lựa chọn q5). Ảnh rô đồng nay hai chỗ trong lượt (câu này hỏi vây; thẻ q4 hỏi số chân). Ảnh ếch hai chỗ trong lượt (câu này; lựa chọn q5), hai điều khác nhau.

#### option q3_legs
correct: false
feedback.en: A frog swims with its legs. Fish have no legs.
feedback.vi: Ếch bơi bằng chân. Cá không có chân.
label.en: legs
label.vi: chân
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước

#### option q3_wings
correct: false
feedback.en: A sparrow uses its wings to fly.
feedback.vi: Chim sẻ dùng cánh để bay.
label.en: wings
label.vi: đôi cánh
image.brief: Dùng lại hình `tray_sparrow` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): Eurasian tree sparrow perched branch
image.alt.en: A sparrow on a branch
image.alt.vi: Chim sẻ đậu trên cành
> Ảnh chim sẻ nay hai chỗ trong bài (câu w1, câu này); câu q6 dùng ảnh chim sẻ riêng.

### q4
id: 0729c27b-d45b-4417-951a-9c0eb336a819
format: order_sequence
version: 1
dok: 2
prompt.en: Tap from no legs to four legs.
prompt.vi: Em chạm từ con không có chân tới con có bốn chân.
image.brief: Dùng lại hình `w1` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): rice field wind waves Vietnam
image.alt.en: Wind blowing over a rice field
image.alt.vi: Gió thổi trên cánh đồng lúa
answer: q4_perch, q4_penguin, q4_buffalo
hint.en: Count the legs on each one.
hint.vi: Em đếm số chân của từng con nhé.
explanation_correct.en: Yes! No legs, two legs, four legs.
explanation_correct.vi: Đúng rồi! Không chân, hai chân, bốn chân.
explanation_wrong.en: The order is perch, penguin, buffalo.
explanation_wrong.vi: Thứ tự là cá rô đồng, chim cánh cụt, con trâu.
> SK-077 phần C (đợt 4): thẻ cá vàng đổi sang cá rô đồng (bài bốn). Ảnh cá vàng vừa là lựa chọn câu w1 vừa là thẻ câu này (`option_and_card`).
> DOK 2: so sánh và sắp thứ tự theo một đặc điểm đếm được. Ba con không có ở kệ Chơi bài này (kệ dùng rắn, cá chép, gà, cò, mèo, ếch), nên câu không lặp đúng việc vừa làm. Thẻ trong file không theo thứ tự đúng.

#### item q4_buffalo
label.en: buffalo
label.vi: con trâu
image.brief: Dùng lại hình `explore_plants` ở bài `goi-ten-va-nhom-dong-vat/con-vat-an-gi`. Từ khoá tìm ảnh (EN): water buffalo grazing grass field
image.alt.en: A buffalo eating grass
image.alt.vi: Con trâu gặm cỏ
> Designer 12/11: ảnh trâu bên suối khuất hai chân sau; ảnh trâu gặm cỏ của bài sáu thấy đủ bốn chân.

#### item q4_perch
label.en: climbing perch
label.vi: cá rô đồng
image.brief: Dùng lại hình `q1_perch` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): climbing perch Anabas testudineus live
image.alt.en: A climbing perch in water
image.alt.vi: Cá rô đồng dưới nước

#### item q4_penguin
label.en: penguin
label.vi: chim cánh cụt
image.brief: Dùng lại hình `tray_penguin` ở bài `goi-ten-va-nhom-dong-vat/chim-va-bo-sat`. Từ khoá tìm ảnh (EN): penguin standing rocks side view
image.alt.en: A penguin on a rock
image.alt.vi: Chim cánh cụt đứng trên tảng đá

### q5
id: 4d66f8b8-0ab8-4deb-98c5-aeafbdfed74f
format: single_choice
version: 1
dok: 2
prompt.en: Which one swims with fins?
prompt.vi: Con nào bơi bằng vây?
image.brief: Dùng lại hình `q1` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): village pond duckweed bank
image.alt.en: A pond in a village
image.alt.vi: Cái ao ở làng quê
hint.en: Look at what each one swims with.
hint.vi: Em nhìn xem mỗi con bơi bằng bộ phận nào nhé.
explanation_correct.en: Yes! A carp swims with fins and a tail.
explanation_correct.vi: Đúng rồi! Cá chép bơi bằng vây và đuôi.
explanation_wrong.en: The answer is the carp. Ducks and frogs use feet.
explanation_wrong.vi: Đáp án là cá chép. Vịt và ếch bơi bằng chân.
> DOK 2: cả ba con đều biết bơi ở ao làng; bé phải so bộ phận dùng để bơi. Ếch và vịt là hai con bé hay nghĩ "bơi như cá".

#### option q5_frog
correct: false
feedback.en: A frog swims with its long legs.
feedback.vi: Ếch bơi bằng đôi chân sau dài.
label.en: frog
label.vi: con ếch
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước

#### option q5_duck
correct: false
feedback.en: A duck swims with its flat feet.
feedback.vi: Vịt bơi bằng đôi chân có màng.
label.en: duck
label.vi: con vịt
image.brief: Dùng lại hình `w1_duck` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): duck standing pond bank
image.alt.en: A duck standing on the grass
image.alt.vi: Con vịt đứng trên bãi cỏ

#### option q5_carp
correct: true
label.en: carp
label.vi: cá chép
image.brief: Dùng lại hình `explore_fish` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): common carp swimming underwater side view
image.alt.en: A carp swimming
image.alt.vi: Con chép dưới nước
> SK-054 (đợt 4): `alt.vi` cũ "Con cá chép đang bơi" có chữ "bơi" của câu hỏi ("Con nào bơi bằng vây?") và chữ "cá", chỉ lựa chọn này có. `alt.vi` mới bỏ cả hai. `alt.en` "A carp swimming" có "swimming" nhưng câu hỏi EN là "swims"; máy quét không báo, giữ.
> Đáp án là ảnh ô Học "Fins and tail" hôm nay; ếch và vịt bé đã gặp nhiều lần, nên không phải "hình duy nhất bé đã thấy". Cá chép cũng là món Chơi.

### q6
id: 779198ec-5a01-45f1-965b-0f5cd5db71fd
format: single_choice
version: 1
dok: 2
misconception: all_animals_four_legs
prompt.en: Which animal has two legs, like you?
prompt.vi: Con nào có hai chân, giống em?
image.brief: [ảnh] Ảnh đen trắng hai bàn chân trần của một em bé ngồi trên ghế, chỉ thấy bàn chân và cổ chân; không thấy mặt, không có dép có chữ, không có chữ. Từ khoá tìm ảnh (EN): child bare feet tiled floor
image.alt.en: Two bare feet
image.alt.vi: Hai bàn chân trần
hint.en: Count the legs you can see.
hint.vi: Em đếm số chân em nhìn thấy nhé.
explanation_correct.en: Yes! Birds have two legs, like you.
explanation_correct.vi: Đúng rồi! Chim có hai chân, giống em.
explanation_wrong.en: The answer is the sparrow. It has two legs.
explanation_wrong.vi: Đáp án là chim sẻ. Chim sẻ có hai chân.
> Câu misconception (`all_animals_four_legs`), bằng hình: hai lựa chọn sai bốn chân, đáp án hai chân. Câu nối chính bé với con vật (bài hai: con người là động vật), nên bé so số chân của mình với con vật.
> DOK 2: so sánh. Chim sẻ không có ở kệ Chơi (kệ dùng gà, cò), để câu không lặp đúng món vừa chọn.
> Hình câu hỏi là bàn chân của bé (phía "like you" của câu), không phải con vật nào trong lựa chọn.

#### option q6_lizard
correct: false
feedback.en: A lizard has four legs.
feedback.vi: Thằn lằn có bốn chân.
label.en: lizard
label.vi: thằn lằn
image.brief: Dùng lại hình `w3_lizard` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): common sun skink Eutropis multifasciata on rock
image.alt.en: A lizard on a rock
image.alt.vi: Con thằn lằn trên hòn đá

#### option q6_sparrow
correct: true
label.en: sparrow
label.vi: chim sẻ
image.brief: [ảnh] Một con chim sẻ đứng trên gờ tường hoặc gờ đá, nhìn ngang, thấy rõ hai chân; không có người, không có chữ. Từ khoá tìm ảnh (EN): Eurasian tree sparrow perched branch
image.alt.en: A sparrow standing on a ledge
image.alt.vi: Chim sẻ đứng trên gờ tường
> Designer 12/11: ảnh chim sẻ của *Hô hấp* gần như không thấy chân, nên câu này có ảnh riêng thấy rõ hai chân. Designer đề xuất giữ `alt` cũ, nhưng ảnh mới là chim đứng trên gờ, không đậu trên cành, nên `alt` sửa cho đúng hình (VoiceOver đọc, không phải chữ app tự đọc). Các chỗ chim sẻ khác vẫn dùng ảnh *Hô hấp*.

#### option q6_cat
correct: false
feedback.en: A cat has four legs.
feedback.vi: Mèo có bốn chân.
label.en: cat
label.vi: con mèo
image.brief: Dùng lại hình `w3_cat` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): tabby cat on step side view
image.alt.en: A cat on a step
image.alt.vi: Con mèo trên bậc thềm

## Từ vựng

### body_part
id: 77da26ee-2020-48c5-9511-2186ed00059c
tier: core
term.en: body part
term.vi: bộ phận cơ thể
example.en: Legs and wings are body parts.
example.vi: Chân và cánh là bộ phận cơ thể.
image.brief: Dùng lại hình `w3_hen` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): brown hen standing farmyard side view
image.alt.en: A hen in a yard
image.alt.vi: Con gà mái trong sân

### wing
id: 271d7ce5-708f-448e-a9cc-f088ae6fef66
tier: core
term.en: wing
term.vi: cánh
example.en: An egret has big wings.
example.vi: Con cò có đôi cánh lớn.
image.brief: Dùng lại hình `tray_egret` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): white egret flying over grass
image.alt.en: An egret flying over the grass
image.alt.vi: Con cò bay trên bãi cỏ

### fin
id: ed8d9a52-469a-454f-967e-014b7fcd99f6
tier: core
term.en: fin
term.vi: vây
example.en: A fish swims with its fins.
example.vi: Cá bơi bằng vây.
image.brief: Dùng lại hình `q2_fins` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): carp fin close up
image.alt.en: A close-up of fish fins
image.alt.vi: Cận cảnh vây cá
> Bài bốn đã bỏ từ `fins` (rà chữ tester 12/11 n7); từ "vây" chỉ còn ở đây, là `core`.

### shell
id: 9dc00bde-26e1-490b-9208-5cfee23d9f01
tier: extra
term.en: shell
term.vi: mai
example.en: A turtle has a hard shell.
example.vi: Con rùa có mai cứng.
image.brief: Dùng lại hình `q3_turtle` ở bài `khung-long/vi-sao-khung-long-bien-mat`. Từ khoá tìm ảnh (EN): freshwater turtle walking side view scaly legs
image.alt.en: A turtle walking
image.alt.vi: Con rùa đang bò

### trunk
id: d9dc57da-a0ad-4cb2-981d-70ef9bc93497
tier: extra
term.en: trunk
term.vi: vòi
example.en: An elephant has a long trunk.
example.vi: Con voi có cái vòi dài.
image.brief: Dùng lại hình `explore_big_small` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): Asian elephant standing in water
image.alt.en: An elephant in the water
image.alt.vi: Con voi dưới nước

## Thưởng

### kingfisher_card
id: 4e591be9-77e3-42e8-a396-967ae33a6511
set: animals
rarity: common
name.en: Kingfisher
name.vi: Chim bói cá
tag.en: A fishing bird
tag.vi: Chim bắt cá
fact.en: A kingfisher catches fish with its long beak.
fact.vi: Chim bói cá dùng chiếc mỏ dài để bắt cá.
image.brief: [ảnh] Một con chim bói cá lông xanh lam, ức cam, đậu trên cành cây nhỏ phía trên mặt nước, nhìn nghiêng, thấy rõ chiếc mỏ dài; không có cá trong mỏ, không có người, không có chữ. Từ khoá tìm ảnh (EN): common kingfisher perched branch water
image.alt.en: A kingfisher on a branch
image.alt.vi: Chim bói cá đậu trên cành
> [CẦN KIỂM] Chim bói cá lao xuống nước, dùng mỏ dài, nhọn để bắt cá nhỏ; có ở ao hồ, ruộng Việt Nam (biên tập nhớ). Câu EN tám từ. Thẻ nối ý "bộ phận giúp con vật làm một việc".

## Ghi chú cho hoạ sĩ

- **Loại hình:** toàn ảnh chụp thật.
- **Ảnh cần tìm (bốn):** ghế đẩu gỗ bốn chân; vịt cao su vàng; hai bàn chân trần của bạn nhỏ trên sàn gạch (q6); chim bói cá (thẻ).
- **Cần kiểm trên ảnh dùng lại:** cò đang bay thấy hai chân (món Chơi); trâu bên suối thấy đủ bốn chân (q4); chim sẻ thấy hai chân (q6). Chỗ nào không thấy rõ thì đã ghi phương án thay ngay dưới món hay thẻ đó.
- **Màn giỏ (SK-071, đợt 4):** sáu thẻ và ba ảnh giỏ đều là ảnh chụp con vật. Ảnh giỏ khác loài với mọi thẻ và không giống thẻ nào: giỏ "No legs" là cá heo (thẻ: rắn, cá chép), giỏ "Two legs" là vịt (thẻ: gà mái, cò), giỏ "Four legs" là chó nằm (thẻ: mèo, ếch). Ba ảnh giỏ phải thấy được điều tên giỏ nói: cá heo không có chân; vịt thấy hai chân; chó thấy bốn chân (phương án thay ghi dưới từng giỏ). Đổi 28/11 sau tester đợt 4: vẹt (chỉ thấy một chân) → vịt; voi (ngập nước, hai con) → chó. Hai món bẫy ghế đẩu, vịt cao su đã bỏ khỏi kệ; giữ hai mục ảnh trong file chọn ảnh (chủ đề khác còn trỏ tới).
- **q4 (`order_sequence`):** cá rô đồng (đổi 27/11), chim cánh cụt, trâu cùng cỡ trong khung.
- **Người trong hình:** chỉ hai bàn chân (q6).
- **Màu:** Học: chân `gi_dong`, cánh `vang_hoe`, vây và đuôi `cham`, bộ phận đặc biệt `do_son`. Giỏ: không có chân `cham`, hai chân `vang_hoe`, bốn chân `gi_dong`.
- **Số chỗ dùng mỗi ảnh trong bài** (dự kiến theo file chọn ảnh hiện tại và brief, đợt 4; chốt sau `images check`). Ảnh gà mái ở ô "Legs", thẻ, từ `body_part` là một ảnh; gà mái ở q3 là ảnh khác.

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ | Hiện trong lượt |
  | --- | --- | --- | --- |
  | `w3_cat` mèo | w1_cat, thẻ `tray_cat`, q6_cat | 3 | 2 (w1 "thở bằng mang"; q6 "có hai chân") |
  | gà mái (ảnh ô "Legs") | ô Học, thẻ `tray_hen`, từ `body_part` | 3 | 0 |
  | `tray_egret` cò bay | ô Học "Wings", thẻ, từ `wing` | 3 | 0 |
  | `explore_fish` cá chép | ô Học "Fins and tail", thẻ `tray_carp`, q5_carp | 3 | 1 |
  | `explore_big_small` voi | ô Học "Special parts", từ `trunk` | 2 | 0 |
  | `tray_goldfish` cá vàng | w1_goldfish, q2 | 2 | 2 (w1 "thở bằng mang"; q2 "cá bơi bằng chân") |
  | `w3_lizard` thằn lằn | q3_lizard, q6_lizard | 2 | 2 (q3 "mai cứng"; q6 "hai chân") |
  | `w1_duck` vịt | q1_duck, q5_duck, giỏ "Two legs" | 3 | 2 (q1 "có cánh"; q5 "bơi bằng vây") |
  | `explore_pets` chó (bài một) | q1_dog, giỏ "Four legs" | 2 | 1 |
  | `q4_frog` ếch | thẻ `tray_frog`, q5_frog | 2 | 1 |
  | `q3_turtle` rùa | q3_turtle, từ `shell` | 2 | 1 |
  | `q5` rắn (bài ba) | thẻ `tray_snake` | 1 | 0 |
  | `tray_dolphin` cá heo (bài hai) | giỏ "No legs" | 1 | 0 |
  | `con-vat-nuoi-trong-nha/q4` mèo con | w2 | 1 | 1 |
  | `tray_toad` cóc (bài bốn) | q1_toad | 1 | 1 |
  | `tray_perch` cá rô đồng (bài bốn) | q4_perch | 1 | 1 |
  | các ảnh còn lại (chim sẻ hai ảnh, gà mái q3, chim cánh cụt, trâu gặm cỏ, vây cá, bàn chân, chim bói cá, cảnh câu hỏi) | một chỗ mỗi ảnh | 1 | ≤ 1 |

  E2 (29/11 tối): câu q1, q3 đổi. Khoá mới, đều dùng lại ảnh có sẵn: `q1_wings` (vịt `w1_duck`), `q1_shell` (rùa `q3_turtle` *Khủng long*), `q3_fins` (rô đồng `q1_perch` bài bốn), `q3_legs` (ếch `q4_frog` *Khủng long*), `q3_wings` (chim sẻ `tray_sparrow` *Hô hấp*). Khoá bỏ: `q1_duck`, `q1_toad`, `q3_lizard`, `q3_turtle`, `q3_hen`. Bảng trên chưa cập nhật số chỗ; vịt, ếch, rô đồng mỗi ảnh hai chỗ trong lượt.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm), `word_list` (body part, wing, fin).
  - Chơi: `sort_into_groups` (SK-071 đợt 4): ba giỏ (`tray_two`, `tray_four`, `tray_none`, theo thứ tự mở; đổi 29/11 chiều), sáu thẻ, không món bẫy.
  - Khởi động: `single_choice` (w1, ba lựa chọn, ôn bài bốn), `true_false` (w2 Đúng, ôn bài hai).
  - Quiz: `single_choice` (q1, q3, q5, q6), `true_false` (q2 Sai), `order_sequence` (q4). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`all_animals_four_legs`).
- **Vị trí đáp án đúng:** hết hiệu lực 15/11 (SK-047, app xáo lựa chọn và thẻ xếp thứ tự). q4 thứ tự đúng: cá rô đồng, chim cánh cụt, trâu.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, SK-071):** mở màn → `start`; Con ếch vào giỏ "Hai chân" → trượt về kệ, đọc `feedback` của ếch; Con rắn vào "Không có chân" → nằm trong giỏ; xếp xong sáu thẻ → `done`. Đây là bài có ba giỏ, sáu thẻ: dùng để kiểm tiêu chí iPad "3 giỏ và 6 thẻ vừa một màn".
- **Từ EN có thể ngoài Starters/Movers:** body part, wing, fin, shell, trunk, horns, beak, stool, rubber duck, kingfisher.
