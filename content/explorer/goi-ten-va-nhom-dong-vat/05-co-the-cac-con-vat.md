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
thinking_tool: spectrum
---

## Tiêu đề
en: Animal structure
vi: Cơ thể các con vật
> Giữ đúng tên ở `content/syllabus.json` (`naming-and-grouping-animals`, bài số năm). Tên EN là tên bài trong danh mục; chữ trong bài không dùng "structure" · "cấu tạo" (bảng Tên gọi ở `_topic.md`).

## Mục tiêu
en: I can compare the body parts of animals.
vi: Em so sánh được bộ phận cơ thể của các con vật.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Soi lại lô E1 Explorer, ticket SK-161, ngày 10/12/2026 (content-editor S; bậc ghi ở dòng K1–K16 dưới Ý chính). Ticket gốc SK-041, ngày 12/11/2026.
> Bài vận dụng (`apply`): dùng những con vật và nhóm của bài hai đến bốn để so sánh bộ phận cơ thể. Sửa `all_animals_four_legs` ở ô Học "Legs", phần Chơi (trục không chân, hai chân, bốn chân; trước SK-114 là ba giỏ) và câu q6 (gắn key). Câu q4 (từ SK-114 vòng 2) so cánh của dơi và chim, không còn đếm chân.

## Ý chính
1.en: Animals have different body parts.
1.vi: Các con vật có những bộ phận cơ thể khác nhau.
2.en: Each body part has a job. Fins help fish swim.
2.vi: Mỗi bộ phận cơ thể làm một việc. Vây giúp cá bơi.
3.en: We can group animals by counting legs.
3.vi: Mình đếm chân để xếp nhóm các con vật.
> Từ cụ thể tới trừu tượng: bộ phận nhìn thấy, việc bộ phận đó làm, rồi dùng bộ phận để xếp nhóm.
> K1–K16 (SK-161, 10/12): bậc **sửa tại chỗ** (trước trượt K5 chưa có câu trục; K10 chưa có `> dựa trên ô`; K11 q4 `prompt` có "not" ("…is not a bird?"); K12 hint w1, w2, q5 là câu hỏi hay chép `prompt`; K13 explanation q2, w1, w2 thừa câu hay chép kết luận; `hint_too_long` q3 hint chín từ nay bảy từ) → sau 0/16 (tự soát, chưa chạy máy). K14 dự kiến **0–1** (body part nếu máy tính; wing, fin, trunk, puppy là tên thấy được: wings ở ô Wings có ảnh cò, fins ở ô Fins and tail có ảnh cá chép, trunk ở ô Special parts có ảnh voi). K1 đạt: ô đầu là chân của con gà mái, câu chính nói việc chân làm. K5 câu trục, ô cuối ("Each part helps the animal do a job.") trả lời, bốn ô cùng khuôn "X help …". K6: câu chính + `fact` 15, 15, 15, 15 từ (sát trần, không vượt). K15: `fact` ô Fins and tail có hai vế tương phản (có vây mà vẫn là thú có vú) là điểm chính của bài, giữ. K16: "two legs" ≤ 10, ảnh vịt, chim sẻ đếm được hai chân. **q4 `version` 1 → 2** (đổi điều được hỏi để bỏ phủ định: "Which animal with wings is a mammal?", đáp án vẫn con dơi). Không đổi khoá ảnh.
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
hint.en: Remember the Gills picture.
hint.vi: Em nhớ hình Mang nhé.
explanation_correct.en: Yes! A goldfish breathes in water with gills.
explanation_correct.vi: Đúng rồi! Cá vàng thở dưới nước bằng mang.
explanation_wrong.en: The answer is the goldfish. Water goes out through its gills.
explanation_wrong.vi: Đáp án là cá vàng. Nước đi ra qua mang của nó.
> ôn bài ca-va-luong-cu, ô Gills (cá thở dưới nước bằng mang; nước vào miệng, ra qua mang).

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
hint.en: Remember the Milk picture.
hint.vi: Em nhớ hình Sữa nhé.
explanation_correct.en: Yes! Kittens drink their mother's milk.
explanation_correct.vi: Đúng rồi! Mèo con bú sữa của mèo mẹ.
explanation_wrong.en: This is true. Baby mammals drink milk.
explanation_wrong.vi: Câu này đúng. Con non của động vật có vú bú sữa.
> ôn bài dong-vat-co-vu, ô Milk (con non của động vật có vú bú sữa mẹ; mèo mẹ cho mèo con bú). SK-161 (S): hint cũ "Is a cat a mammal?" là câu có/không (SK-047, K12).
feedback_false.en: Kittens drink milk from their mother cat.
feedback_false.vi: Mèo con bú sữa của mèo mẹ.
> Hình là mèo con một mình, không phải ảnh mèo mẹ cho con bú của bài hai (bằng chứng của đáp án).

## Học

> Câu hỏi trục: What do animals' body parts do? · Bộ phận cơ thể của con vật làm gì?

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
> `fact` mang ý của ví dụ ba ("a snake has no legs"), thêm cách rắn di chuyển: sửa `all_animals_four_legs` (câu q6 là DOK 2 đếm chân trên ảnh; câu q4 đếm chân tới 01/12) và câu w1 bài sáu ("A snake has four legs.", Sai) cần (ngoại lệ luật 4). Ảnh con gà mái thấy hai chân, nên ý "hai chân" bé thấy được. Chữ in mười lăm từ.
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

> SK-114 F1 (content-editor 01/12, nháp AI): Chơi đổi từ giỏ (`sort_into_groups`, ba giỏ, sáu thẻ) sang ráp hình `arrange_board` `axis` "số chân", đúng lộ trình ở `_topic.md` (khối 05, bậc 2, hình tư duy `spectrum`): ba ô từ trái sang phải, không chân · hai chân · bốn chân (rắn · vịt · chó con). Không ô mốc (lộ trình không ghi mốc); bé đặt cả ba thẻ, đúng "bậc 1–2 ba thẻ". Explorer không chữ hai đầu trục: cái nêm giấy nhỏ bên trái, to bên phải cho bé biết chiều ít tới nhiều.
> Dùng ngay ô "Legs" (`all_animals_four_legs`): bé đếm chân từng con rồi đặt lên một trục, nên thấy đủ ba kiểu chân cạnh nhau (không chân, hai chân, bốn chân). Đúng ý chính ba ("We can group animals by counting legs."). Con chim là vịt, con bốn chân là chó con đứng (designer 01/12, SK-114 Thảo luận: ảnh gà mái và ảnh chó nằm cắt vuông mất chân). Không dùng chim sẻ (đáp án câu q6), chim cánh cụt (lựa chọn câu q4), để bảng và Quiz khác con vật.
> `done` giữ đúng chữ câu `done` của màn giỏ cũ: bé ráp xong là đã thấy đủ ba kiểu chân, câu luôn đúng và nhắc lại `all_animals_four_legs`. `feedback` thẻ rắn, vịt dùng đúng chữ thẻ rắn, gà mái của giỏ cũ; thẻ chó con dùng chữ `feedback` của thẻ ếch cũ (đếm chân trước, chân sau).
> **Bỏ giỏ cũ** (ba giỏ Hai chân · Bốn chân · Không có chân, ảnh giỏ vịt, chó, cá heo; sáu thẻ rắn, cá chép, gà mái, cò, mèo, ếch). Cá chép, cò, mèo, ếch ra khỏi Chơi; ảnh của chúng còn ở ô Học và Quiz (bảng số chỗ dùng ở Ghi chú cho hoạ sĩ). Không khoá nào của giỏ cũ là hình gốc cho bài khác (grep 01/12).
> **Trùng với câu q4: đã gỡ** (SK-114 vòng 2, pm chốt 01/12): câu q4 cũ `order_sequence` "Tap from no legs to four legs." hỏi đúng thứ tự của bảng này; nay q4 là `single_choice` "Which animal with wings is not a bird?" (dơi, cò, chim cánh cụt), không đếm chân.
> *(Lịch sử)* Xếp vào giỏ (`sort_into_groups`, SK-071 bước 1, 27/11 tới 01/12): bé đếm chân rồi xếp sáu con vào ba giỏ, theo thứ tự mở: hai chân (gà mái, cò), bốn chân (mèo, ếch), không có chân (rắn, cá chép).
> **Bỏ hai món bẫy** (ghế đẩu, vịt cao su; nhóm "Not an animal"), theo Duy chốt 25/11. Ý phân biệt của bẫy cũ là "đồ vật có chân, đồ vật giống con vật thì không phải con vật". **Quiz bài này chưa có câu nào hỏi ý đó**: đề xuất ở SK-071 mục "Content-editor bước 1 (đợt 4)", không thêm câu.
> **Khoá `tray_stool`, `tray_rubber_duck` hết trong bài**, mà bốn bài ở chủ đề khác "Dùng lại hình" hai khoá này (`chuoi-thuc-an/01`, `co-the-cua-em/01`, `/02`, `lon-len/01`). Hai brief gốc chép ở đây để các bài đó trỏ lại ở đợt 10; designer giữ nguyên hai mục `tray.tray_stool`, `tray.tray_rubber_duck` trong file chọn ảnh của bài này tới khi đợt 10 xong (ghi ở SK-071):
> - `tray_stool`: [ảnh] Một chiếc ghế đẩu gỗ chân cao trên nền tối, chụp chéo thấy rõ ba chân (chân thứ tư khuất phía sau); không có người, không có nhãn hiệu, không có chữ. Từ khoá tìm ảnh (EN): wooden stool four legs floor. `alt`: "A wooden stool" · "Chiếc ghế đẩu gỗ".
> - `tray_rubber_duck`: [ảnh] Một con vịt cao su màu vàng đặt trên thành chậu nước hoặc nền trơn, nhìn nghiêng; không có nhãn hiệu, không có chữ in trên vịt, không có tay người. Từ khoá tìm ảnh (EN): yellow rubber duck side view. `alt`: "A yellow rubber duck" · "Con vịt cao su màu vàng".
> *(Lịch sử)* Ảnh giỏ của màn giỏ cũ (28/11 tới 01/12): cá heo (không có chân), vịt (hai chân), chó nằm (bốn chân). Bỏ cùng giỏ.

### arrange
id: c9c22b06-7b8f-4fd4-b683-0581d2b966c4
type: arrange_board
version: 1
layout: axis
prompt.en: Order them by how many legs.
prompt.vi: Em xếp các con vật theo số chân nhé.
messages.start.en: Count the legs. Start with the fewest.
messages.start.vi: Em đếm chân nhé. Bắt đầu từ con ít chân nhất.
messages.done.en: Great! Not every animal has four legs.
messages.done.vi: Tuyệt! Đâu phải con nào cũng có bốn chân.
> `prompt` sáu từ, `start` hai câu ba và bốn từ, `done` bảy từ; `prompt` cộng `start` mười ba từ. `start` nói chiều của trục (ít chân trước), không nói con nào. Chữ mới **cần clip** EN và VI: `prompt`, `start`, ba `label` (khoá mới), ba `feedback` (khoá mới; chữ trùng chữ thẻ giỏ cũ, sinh lại nếu clip đặt theo khoá). `done` cùng chữ màn giỏ cũ.

#### slot arrange_s1
answer: arrange_snake

#### slot arrange_s2
answer: arrange_duck

#### slot arrange_s3
answer: arrange_dog

#### card arrange_snake
label.en: Snake
label.vi: Con rắn
image.brief: Dùng lại hình `q5` ở bài `goi-ten-va-nhom-dong-vat/chim-va-bo-sat`. Cắt vuông lấy trọn thân rắn, thấy dọc thân không có chân. Từ khoá tìm ảnh (EN): green snake resting on branch
image.alt.en: A snake on the leaves
image.alt.vi: Con rắn nằm trên lá
feedback.en: Look along its body. Any legs?
feedback.vi: Em nhìn dọc thân nó. Có chân không?

#### card arrange_duck
label.en: Duck
label.vi: Con vịt
image.brief: Dùng lại hình `w1_duck` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Cắt vuông lấy cả con vịt, thấy rõ hai bàn chân cam đứng trên cỏ; không cắt mất chân. Từ khoá tìm ảnh (EN): duck standing pond bank
image.alt.en: A duck standing on the grass
image.alt.vi: Con vịt đứng trên bãi cỏ
feedback.en: Count the legs it stands on.
feedback.vi: Em đếm số chân nó đứng nhé.
> Vịt, không gà mái (designer 01/12, SK-114 Thảo luận): ảnh gà mái cắt vuông chỉ thấy rõ một chân; ảnh vịt designer đã kiểm 28/11 (ảnh giỏ "Two legs" cũ) thấy hai chân. Vịt là lựa chọn q1 (đáp án, nhãn "wings") và q5 (lựa chọn sai, "Which one swims with fins?"): bảng dạy "vịt có hai chân", hai câu hỏi điều khác, nên không lộ đáp án. Ảnh vịt nay ba chỗ trong bài (mức tối đa), hai lần trong lượt.

#### card arrange_dog
label.en: Puppy
label.vi: Chó con
image.brief: [ảnh] Một chú chó con lông trắng đốm đen đứng nghiêng trên bờ đất dưới gốc cây, cả con trong khung, thấy tách rời đủ bốn chân; cắt vuông; không có con vật khác hay chân con khác lọt khung, không tay người, không chữ. Từ khoá tìm ảnh (EN): puppy standing side view
image.alt.en: A spotted puppy standing outside
image.alt.vi: Chú chó con lông đốm đứng ngoài trời
feedback.en: Count its front and back legs.
feedback.vi: Em đếm chân trước và chân sau của nó nhé.
> Chó con đứng, không chó nằm (designer 01/12, SK-114 Thảo luận): ảnh chó nằm của bài một cắt vuông mất chân. SK-115 (02/12): designer đổi sang ảnh chó con đốm riêng của bài (ảnh `explore_grow` cũ lọt chân con vật khác, hai chân sau chập nhau); brief và `alt` theo ảnh mới. `alt` không đọc thành tiếng, không cần clip. Nhãn "Puppy" · "Chó con" cho khớp ảnh (app đọc nhãn sau khi chạm). Khoá giữ `arrange_dog` theo đề xuất designer.
> Không dùng mèo (q6), ếch (q3, q5) cho ô bốn chân (trâu là thẻ q4 tới 01/12).
> `feedback` ba thẻ năm hay sáu từ EN, chỉ chỗ cần nhìn hoặc việc cần làm (đếm chân), không nói số chân, không nói ô.

## Quiz

> Hình tư duy: spectrum (lộ trình ở `_topic.md`).
> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format: `single_choice` (q1, q3, q4, q5, q6; ba lựa chọn), `true_false` (q2). *(01/12, SK-114 vòng 2: câu q4 đổi từ `order_sequence` sang `single_choice` vì trùng bảng Chơi `axis`.)*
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
hint.en: Remember the egret in the sky.
hint.vi: Em nhớ con cò bay trên trời nhé.
explanation_correct.en: Yes! An egret spreads its wings wide.
explanation_correct.vi: Đúng rồi! Con cò dang rộng đôi cánh.
explanation_wrong.en: The answer is wings. See the egret's wings.
explanation_wrong.vi: Đáp án là đôi cánh. Em nhìn đôi cánh của con cò.
> SK-161 vòng 2 (S, 10/12): hint cũ "Remember the Wings picture." trùng đáp án "wings" (`hint_reveals_answer`); giải thích cũ chép câu hỏi (L10). Đọc lại q1: một cách đọc duy nhất (chỉ cánh giúp chim bay; vỏ, chân không), không đổi câu.
> dựa trên ô Wings (cánh giúp chim và dơi bay; ảnh cò bay). Hình vịt ở lựa chọn "wings" bé đã gặp ở bài một.
> E2 (content-editor 29/11 tối, nháp AI; SK-082 danh sách E2 #1 bài 5 · q1): câu cũ "Which animal has wings?" (vịt, cóc, chó) đổi sang hỏi bộ phận, để từ core `wing` là nhãn đáp án và `body part` ở câu hỏi. Giữ ô q1, `single_choice`, DOK 1 (nhớ lại ô "Wings"). Như luật của bài, mỗi lựa chọn là ảnh cả con; nhãn là bộ phận bé nhìn thấy trên con đó. Bỏ hai lựa chọn vịt, cóc (đều dùng lại ảnh, không chỗ nào trỏ khoá `q1_duck`, `q1_toad` của bài này).

#### option q1_wings
correct: true
label.en: wings
label.vi: đôi cánh
image.brief: Dùng lại hình `w1_duck` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): duck standing pond bank
image.alt.en: A duck standing on the grass
image.alt.vi: Con vịt đứng trên bãi cỏ
> Ảnh vịt (như lựa chọn đúng cũ), không dùng ảnh cò bay của ô "Wings": ảnh cò đã ba chỗ trong bài (ô Học, thẻ Chơi, từ `wing`). Ảnh vịt nay ba chỗ (câu này, q5_duck, thẻ Chơi `arrange_duck` từ SK-114; giỏ "Two legs" bỏ).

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
explanation_correct.en: A goldfish has fins and a tail.
explanation_correct.vi: Cá vàng có vây và có đuôi.
explanation_wrong.en: This is false. This goldfish has fins.
explanation_wrong.vi: Câu này sai. Con cá vàng này có vây.
> dựa trên ô Fins and tail (vây và đuôi giúp cá bơi; ảnh cá chép).
feedback_true.en: A fish swims with fins, not legs.
feedback_true.vi: Cá bơi bằng vây, không bằng chân.

### q3
id: cd7d9540-f6b6-4d0b-8d35-71ae6a88facb
format: single_choice
version: 1
dok: 1
prompt.en: Which body part do fish use to swim?
prompt.vi: Cá dùng bộ phận nào để bơi?
> SK-161 vòng 2 (S, 10/12, L9): câu cũ "Fish swim fast. What do they use?" hai cách đọc ("they" là cá, hay con vật trong hình lựa chọn: ếch cũng bơi bằng chân, cánh chim cánh cụt giúp bơi). Câu mới nói rõ cá và bộ phận. Đáp án, lựa chọn, điều được hỏi (cá bơi bằng gì) không đổi nên không bump `version`; cần clip EN+VI mới cho prompt.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look at the fish's sides and back.
hint.vi: Em nhìn hai bên và trên lưng con cá nhé.
explanation_correct.en: Yes! A fish has fins on its sides.
explanation_correct.vi: Đúng rồi! Con cá có vây ở hai bên thân.
explanation_wrong.en: The answer is fins. Look at the fish's sides.
explanation_wrong.vi: Đáp án là vây. Em nhìn hai bên thân con cá.
> dựa trên ô Fins and tail (vây và đuôi giúp cá bơi; ảnh cá chép). Ếch bơi bằng chân: lựa chọn "legs" đúng với ếch (ô Legs: chân giúp con vật đi, chạy, nhảy), sai với cá.
> E2 (content-editor 29/11 tối, nháp AI; SK-082 danh sách E2 #1 bài 5 · q3): câu cũ "Which animal has a hard shell?" (thằn lằn, rùa, gà mái; ý một) đổi sang ý hai (mỗi bộ phận một việc), để từ core `fin` là nhãn đáp án. Giữ ô q3, `single_choice`, DOK 1 (nhớ lại ô "Fins and tail"). Mỗi lựa chọn là ảnh cả con, nhãn là bộ phận con đó dùng để di chuyển. Ếch bơi bằng chân thật, nên lựa chọn "chân" đúng với con ếch mà sai với cá (`feedback` nói rõ). Câu q2 cùng ý ("A fish uses legs to swim.", Sai) hỏi theo chiều ngược, ở dạng Đúng/Sai; câu này bé phải chọn tên bộ phận. Mai rùa chuyển sang lựa chọn sai của câu q1. Bỏ ba lựa chọn cũ (đều dùng lại ảnh, không chỗ nào trỏ khoá `q3_*` của bài này).

#### option q3_fins
correct: true
label.en: fins
label.vi: vây
image.brief: Dùng lại hình `q1_perch` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): climbing perch Anabas testudineus live
image.alt.en: A climbing perch in water
image.alt.vi: Con rô đồng dưới nước
> Ảnh cá rô đồng, không dùng ảnh cá chép: cá chép đã ba chỗ trong bài (ô Học, thẻ Chơi, lựa chọn q5; thẻ Chơi bỏ ở SK-114, nay hai chỗ). Ảnh rô đồng nay một chỗ (thẻ q4 bỏ ở SK-114 vòng 2). Ảnh ếch hai chỗ trong lượt (câu này; lựa chọn q5), hai điều khác nhau.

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
format: single_choice
version: 2
dok: 2
prompt.en: Which animal with wings is a mammal?
prompt.vi: Con vật nào có cánh và là động vật có vú?
image.brief: Dùng lại hình `w1` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): rice field wind waves Vietnam
image.alt.en: Wind blowing over a rice field
image.alt.vi: Gió thổi trên cánh đồng lúa
hint.en: Look for feathers on each one.
hint.vi: Em tìm xem con nào có lông vũ nhé.
explanation_correct.en: Yes! A bat has wings of thin skin.
explanation_correct.vi: Đúng rồi! Cánh dơi là lớp da mỏng.
explanation_wrong.en: The answer is the bat. Its wings are thin skin, not feathers.
explanation_wrong.vi: Đáp án là con dơi. Cánh dơi là lớp da mỏng, không có lông vũ.
> dựa trên ô Wings (cánh giúp chim và dơi bay; dơi bay bằng đôi bàn tay) và ô Hair or fur, ô Milk của bài dong-vat-co-vu (dơi là động vật có vú).
> SK-161 (S, 10/12): `prompt` cũ "Which animal with wings is not a bird?" có "not" (K11, phủ định trong câu hỏi). Câu mới hỏi dương tính cùng ý, đáp án vẫn con dơi, ba lựa chọn và ảnh giữ; đổi `prompt` (EN và VI), `explanation_correct`; `version` 1 → 2. Clip EN + VI mới.
> SK-115 (content-editor 02/12, nháp AI): `explanation_wrong` cũ "It has fur." · "Dơi có lông…" nói điều không thấy trong ảnh (dơi bay ngược sáng, thân tối). Câu mới nói điều thấy được (cánh da mỏng) và khớp `hint` (tìm lông vũ). Chữ Spoken đổi: cần clip EN + VI mới.
> SK-114 (content-editor 01/12, vòng 2, nháp AI; pm chốt 01/12 điểm 1, ngoại lệ có lý do với luật "lượt đổi Chơi không sửa Quiz"): câu cũ `order_sequence` "Tap from no legs to four legs." (cá rô đồng, chim cánh cụt, trâu) làm đúng việc của bảng Chơi `axis` không chân, hai chân, bốn chân, nên đổi sang `single_choice` như bài bốn (SK-081). Giữ vai câu q4 (so sánh) và DOK 2 (`syllabus-progression.md` mục 7).
> DOK 2: so sánh cùng một bộ phận (cánh) trên ba con thuộc hai nhóm, đúng ý chính một ("Animals have different body parts") và câu chính ô "Wings" ("Wings help birds and bats fly."). Bé phải nhớ dơi là động vật có vú (bài hai) và chim cánh cụt vẫn là chim dù không bay (bài ba, `all_birds_fly`, không gắn key ở đây). Câu này song song với `fact` ô "Fins and tail" (cá heo có vây nhưng là động vật có vú): cùng bộ phận không có nghĩa là cùng nhóm. Câu không hỏi số chân, nên không lặp bảng Chơi hay câu q6.
> Ba lựa chọn bé đều đã gặp: dơi (bài hai), cò (ô Học "Wings" hôm nay, lựa chọn sai), chim cánh cụt (bài ba). Đáp án không là hình duy nhất bé thấy ở Học hôm nay (luật 6 ở `_topic.md`).
> Gợi ý trỏ vào dấu hiệu nhìn được (lông vũ của chim), không gọi tên con nào. Nhãn lựa chọn là tên con vật (như q5, q6), không là tên bộ phận.
> Đã kiểm E2 (kiến thức phổ thông): dơi là động vật có vú, có lông, cánh là lớp da (nguồn NPS ở `fact` ô "Wings"); cò và chim cánh cụt là chim, có lông vũ; cánh chim cánh cụt dùng để bơi.

#### option q4_bat
correct: true
label.en: bat
label.vi: con dơi
image.brief: Dùng lại hình `bat` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu` (từ vựng `bat`: ảnh dơi quả đang bay, cùng ảnh mục `q5_bat` cũ; SK-161 vòng 3: q5 bài đó nay là `q5_rabbit`).
image.alt.en: A bat flying through the air
image.alt.vi: Con dơi đang bay giữa không trung
> SK-114 vòng 3 (content-editor 01/12, nháp AI): designer thay ảnh dơi treo (`tray_bat`, ảnh dọc, cánh khép, cắt 5:2 không thấy cánh) bằng ảnh dơi quả đang bay dang cánh da (`q5_bat` bài hai); brief và `alt` sửa theo. Ảnh dơi bay cạnh cò bay: cả hai đều đang bay nên tư thế không báo đáp án; bé phải nhìn cánh da và lông vũ. SK-115 (02/12): giữ ảnh (designer không tìm được ảnh dơi bay thấy rõ lông, hợp lệ); lời giải thích nói cánh da thay vì lông.

#### option q4_egret
correct: false
feedback.en: An egret is a bird. It has feathers.
feedback.vi: Cò là chim. Cò có lông vũ.
label.en: egret
label.vi: con cò
image.brief: Dùng lại hình `tray_egret` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): white egret flying over grass
image.alt.en: An egret flying over the grass
image.alt.vi: Con cò bay trên bãi cỏ

#### option q4_penguin
correct: false
feedback.en: A penguin swims, but it is a bird.
feedback.vi: Chim cánh cụt bơi giỏi, nhưng vẫn là chim.
label.en: penguin
label.vi: chim cánh cụt
image.brief: Dùng lại hình `tray_penguin` ở bài `goi-ten-va-nhom-dong-vat/chim-va-bo-sat`. Từ khoá tìm ảnh (EN): penguin standing rocks side view
image.alt.en: A penguin on a rock
image.alt.vi: Chim cánh cụt đứng trên tảng đá
> Khoá `q4_penguin` giữ (cùng ảnh, nay là lựa chọn khung 5:2 thay thẻ 1:1). Khoá mới `q4_bat`, `q4_egret` dùng lại ảnh có sẵn. Bỏ hai thẻ `q4_perch`, `q4_buffalo` (designer: mục `q4.q4_buffalo` là gốc `same_as` của `tray.tray_buffalo` ở `sinh-vat-song-o-dau/nhung-noi-song-nho-xiu` và `q4.q4_buffalo` ở bài hai đã bỏ; cần trỏ lại hoặc chép mục).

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
hint.en: Remember the Fins and tail picture.
hint.vi: Em nhớ hình Vây và đuôi nhé.
explanation_correct.en: Yes! A carp swims with fins and a tail.
explanation_correct.vi: Đúng rồi! Cá chép bơi bằng vây và đuôi.
explanation_wrong.en: The answer is the carp. Ducks and frogs use feet.
explanation_wrong.vi: Đáp án là cá chép. Vịt và ếch bơi bằng chân.
> dựa trên ô Fins and tail (vây và đuôi giúp cá bơi; ảnh cá chép) và ô Legs (chân giúp con vật đi, chạy, nhảy); vịt bé đã gặp ở bài một, ếch ở bài bốn.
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
> Đáp án là ảnh ô Học "Fins and tail" hôm nay; ếch và vịt bé đã gặp nhiều lần, nên không phải "hình duy nhất bé đã thấy". Cá chép là món Chơi tới 01/12 (SK-114 bỏ khỏi Chơi).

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
> dựa trên ô Legs (gà mái hai chân; rắn không có chân) và thẻ Chơi vịt (hai chân), chó con (bốn chân).
> Câu misconception (`all_animals_four_legs`), bằng hình: hai lựa chọn sai bốn chân, đáp án hai chân. Câu nối chính bé với con vật (bài hai: con người là động vật), nên bé so số chân của mình với con vật.
> DOK 2: so sánh. Chim sẻ không có ở bảng Chơi (con hai chân ở bảng là vịt), để câu không lặp đúng món vừa chọn.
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
- **Cần kiểm trên ảnh dùng lại:** chim sẻ thấy hai chân (q6); ba thẻ Chơi (dưới đây); dơi thấy cánh da ở khung 5:2 (q4). Chỗ nào không thấy rõ thì đã ghi phương án thay ngay dưới thẻ đó.
- **Chơi `arrange_board` `axis` (SK-114 F1, 01/12), không ảnh mới:** ba thẻ crop vuông 1:1 (khung `arrange_card`), toàn ảnh chụp, con vật chiếm cùng một phần khung: `arrange_snake` (rắn của bài ba `q5`, thấy trọn thân), `arrange_duck` (vịt `w1_duck` của bài một, thấy hai chân cam), `arrange_dog` (chó con đứng, thấy đủ bốn chân; từ SK-115, 02/12, là ảnh chó con đốm riêng của bài, thôi dùng `explore_grow` của *Lớn lên*). Ba ảnh phải thấy đếm được số chân, vì bé đếm chân để đặt. Theo bảng designer ở SK-114 Thảo luận. Designer: thêm ba mục `arrange.arrange_snake`, `arrange.arrange_duck`, `arrange.arrange_dog` (dùng lại ảnh có sẵn, thêm crop vuông); bỏ `tray.tray_two`, `tray.tray_four`, `tray.tray_none`, `tray.tray_snake`, `tray.tray_hen`, `tray.tray_carp`, `tray.tray_cat`, `tray.tray_egret`, `tray.tray_frog`; **giữ** `tray.tray_stool`, `tray.tray_rubber_duck` (chủ đề khác còn trỏ, như cũ).
- *(Lịch sử)* Màn giỏ SK-071 đợt 4 (27/11 tới 01/12): ba giỏ ảnh cá heo, vịt, chó nằm; sáu thẻ rắn, cá chép, gà mái, cò, mèo, ếch.
- **q4 (`single_choice`, từ SK-114 vòng 2, 01/12), không ảnh mới:** ba lựa chọn khung 5:2, con vật cùng cỡ trong khung, thấy cánh: `q4_bat` (dơi quả đang bay dang cánh da, ảnh `q5_bat` bài hai; vòng 3 01/12, designer đổi từ ảnh dơi treo `tray_bat` vì cắt 5:2 không thấy cánh), `q4_egret` (cò bay, ảnh `tray_egret` *Hô hấp*, cùng ảnh ô Học "Wings"), `q4_penguin` (chim cánh cụt đứng trên đá, giữ khoá, đổi crop 1:1 → 5:2). Designer: thêm `q4.q4_bat`, `q4.q4_egret`; đổi crop `q4.q4_penguin`; bỏ `q4.q4_perch`, `q4.q4_buffalo` (**`q4.q4_buffalo` là gốc `same_as` của `tray.tray_buffalo` ở `sinh-vat-song-o-dau/nhung-noi-song-nho-xiu`**: trỏ lại hoặc chép mục). Ảnh dơi treo cắt 5:2 không thấy cánh, nên designer đã dùng ảnh dơi thứ hai của bài hai (`q5_bat`, mục `q4.q4_bat` `same_as` `q5.q5_bat`); `alt` đã sửa (vòng 3).
- *(Lịch sử)* q4 `order_sequence` (tới 01/12): cá rô đồng, chim cánh cụt, trâu cùng cỡ trong khung.
- **Người trong hình:** chỉ hai bàn chân (q6).
- **Màu:** Học: chân `gi_dong`, cánh `vang_hoe`, vây và đuôi `cham`, bộ phận đặc biệt `do_son`. Bảng ráp hình không có màu nhóm (app lo).
- **Số chỗ dùng mỗi ảnh trong bài** (cập nhật SK-114, 01/12, gồm cả đổi E2 29/11; chốt sau `images check`). Ảnh gà mái ở ô "Legs", thẻ Chơi, từ `body_part` là một ảnh.

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ | Hiện trong lượt |
  | --- | --- | --- | --- |
  | `w3_cat` mèo | w1_cat, q6_cat | 2 | 2 (w1 "thở bằng mang"; q6 "có hai chân") |
  | gà mái (ảnh ô "Legs") | ô Học, từ `body_part` | 2 | 0 |
  | `tray_egret` cò bay | ô Học "Wings", từ `wing`, q4_egret | 3 | 1 |
  | `dong-vat-co-vu/q5_bat` dơi đang bay | q4_bat | 1 | 1 |
  | `chim-va-bo-sat/tray_penguin` chim cánh cụt | q4_penguin | 1 | 1 |
  | `explore_fish` cá chép | ô Học "Fins and tail", q5_carp | 2 | 1 |
  | `explore_big_small` voi | ô Học "Special parts", từ `trunk` | 2 | 0 |
  | `tray_goldfish` cá vàng | w1_goldfish, q2 | 2 | 2 (w1 "thở bằng mang"; q2 "cá bơi bằng chân") |
  | `w3_lizard` thằn lằn | q6_lizard | 1 | 1 |
  | `w1_duck` vịt | thẻ Chơi `arrange_duck`, q1_wings, q5_duck | 3 | 2 (q1 "bộ phận giúp chim bay"; q5 "bơi bằng vây") |
  | `explore_pets` chó nằm (bài một) | q1_dog | 1 | 1 |
  | `arrange_dog` chó con đốm đứng (ảnh mới SK-115, gốc của bài) | thẻ Chơi `arrange_dog` | 1 | 0 |
  | `q4_frog` ếch | q3_legs, q5_frog | 2 | 2 (q3 "cá bơi bằng gì"; q5 "bơi bằng vây") |
  | `q3_turtle` rùa | q1_shell, từ `shell` | 2 | 1 |
  | `q5` rắn (bài ba) | thẻ Chơi `arrange_snake` | 1 | 0 |
  | `q1_perch` cá rô đồng (bài bốn) | q3_fins | 1 | 1 |
  | `tray_sparrow` chim sẻ (*Hô hấp*) | w1_sparrow, q3_wings | 2 | 2 |
  | `con-vat-nuoi-trong-nha/q4` mèo con | w2 | 1 | 1 |
  | các ảnh còn lại (chim sẻ đứng trên gờ q6, vây cá, bàn chân, chim bói cá, cảnh câu hỏi) | một chỗ mỗi ảnh | 1 | ≤ 1 |

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm), `word_list` (body part, wing, fin).
  - Chơi (SK-114 F1, 01/12): `arrange_board` (`arrange`), `layout: axis`, ba ô, không ô mốc, ba thẻ bé đặt (`arrange_snake`, `arrange_duck`, `arrange_dog`), không `axis.*`; Explorer `one_slot_at_a_time`; `thinking_tool: spectrum` ở frontmatter. Block mới, `id` để trống: chạy `ids`.
  - Khởi động: `single_choice` (w1, ba lựa chọn, ôn bài bốn), `true_false` (w2 Đúng, ôn bài hai).
  - Quiz: `single_choice` (q1, q3, q4, q5, q6), `true_false` (q2 Sai). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`all_animals_four_legs`). Câu q4 đổi từ `order_sequence` sang `single_choice` ở SK-114 vòng 2 (01/12): giữ `id`, đổi `format`, bỏ `answer` và ba `item`, thêm ba `option` (`q4_bat` đúng, `q4_egret`, `q4_penguin`); clip cũ của câu q4 hết chỗ dùng.
- **Vị trí đáp án đúng:** hết hiệu lực 15/11 (SK-047, app xáo lựa chọn). Bài không còn câu `order_sequence`.
- **Màn Chơi, ví dụ để kiểm (từng ô một):** mở màn → đọc `start`; ô một sáng; chạm Chó con → nảy về, đọc "Count its front and back legs."; chạm Con rắn → vào ô một, ô hai sáng; chạm Chó con → nảy về; chạm Chó con lần nữa → nảy về (lần hai) → thẻ Con vịt sáng; chạm Con vịt, rồi Chó con → đọc `done`, mũi tên sang Quiz. Không nút Xong. Reduce Motion: không nảy.
- *(Lịch sử)* Chơi 27/11 tới 01/12: `sort_into_groups` ba giỏ (`tray_two`, `tray_four`, `tray_none`), sáu thẻ; bài này từng là bài kiểm tiêu chí iPad "3 giỏ và 6 thẻ vừa một màn" (tester cần bài giỏ khác cho tiêu chí đó, vd bài 8).
- **Từ EN có thể ngoài Starters/Movers:** body part, wing, fin, shell, trunk, horns, beak, stool, rubber duck, kingfisher, feathers, egret, penguin, bat (ba từ sau bé đã gặp ở bài hai, ba).
