---
id: c22d1f3e-8279-48fa-9d2c-f9afaec9339c
topic: goi-ten-va-nhom-dong-vat
slug: con-vat-an-gi
order: 6
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: What animals eat
vi: Con vật ăn gì?
> Giữ đúng tên ở `content/syllabus.json` (`naming-and-grouping-animals`, bài số sáu).

## Mục tiêu
en: I can sort animals by what they eat.
vi: Em xếp nhóm được các con vật theo thức ăn của chúng.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Soi lại lô E1 Explorer, ticket SK-161, ngày 10/12/2026 (content-editor S; bài **dựng lại**: bỏ thuật ngữ `omnivore`, xem dòng K1–K16 dưới Ý chính). Ticket gốc SK-041, ngày 12/11/2026.
> 13/11: chủ đề thêm bài bảy, tám (động vật không xương sống, Duy yêu cầu), nên bài này đổi `stage` từ `review` sang `core`; bài tám là bài tổng kết. Nội dung không đổi. Khởi động ôn trộn bài năm, ba, hai và hỏi lại câu "Em nghĩ sao?" của bài một (w3). Bài vẫn có ý mới của sườn (ăn thực vật, ăn thịt, ăn tạp). Sửa `all_animals_eat_same` ở ý chính một, bốn ô Học, phần Chơi và câu q6 (gắn key).

## Ý chính
1.en: Animals eat different foods.
1.vi: Các con vật ăn những thức ăn khác nhau.
2.en: Plant-eaters eat only plants. Meat-eaters eat other animals.
2.vi: Con vật ăn thực vật chỉ ăn cây cỏ. Con vật ăn thịt ăn những con vật khác.
3.en: Some animals eat both plants and meat.
3.vi: Có con ăn cả thực vật lẫn thịt.
> Từ cụ thể tới trừu tượng: thức ăn bé nhìn thấy, hai nhóm rõ ràng, rồi nhóm "cả hai" (khó hơn vì phải nghĩ hai điều cùng lúc). Tên nhóm VI "ăn thực vật", không "ăn cỏ" (bảng Tên gọi ở `_topic.md`).
> SK-161 (S, 10/12): ý hai trước có hai thuật ngữ (herbivores, carnivores) trong một ý, trượt K9 (≤ 1 thuật ngữ mỗi ý). Nay ý hai dùng tên nhóm dễ (Plant-eaters, Meat-eaters, trùng nhãn ô Học 2 và 3), hai từ khoa học ở câu chính ô Học và Từ vựng. Ghép ý chính (SK-071 đợt 4): ý một ô "Different food", ý hai ô "Plant-eaters" (hoặc "Meat-eaters"), ý ba ô "Eat both" (nhãn "Eat both" khớp "eat both"); dev chạy `--key-points` kiểm, đổi ô ghép thì báo ios-dev sửa `table` (`QuizWaveOneTests`, hiện [1,2,4]).
> K1–K16 (SK-161, 10/12): bậc **dựng lại** (bỏ thuật ngữ `omnivore` khỏi ô Học 4, Từ vựng, Quiz q5; trước K14 máy 3 khái niệm + "insects" không đậm ở ví dụ ô 1; K5 chưa có câu trục; K9 ý hai hai thuật ngữ; K10 chưa có dòng `> dựa trên ô`; K12, K13 vài chỗ: q2, q3, q4, q5 chép lại câu hỏi hoặc "Yes!" kèm hai câu) → sau 0/16 (tự soát, chưa chạy máy). K14 dự kiến **2** (herbivore, carnivore; plant, meat là chữ thường; "omnivore" bỏ, ô Eat both nói "eat plants and meat"). K1 đạt: ô đầu là gà mẹ và gà con (quen mắt), câu chính "Animals eat different foods." nói điều thấy, không là định nghĩa. K3 đạt: ô Plant-eaters ảnh trâu gặm cỏ + "eat only plants" cùng câu; ô Meat-eaters ảnh cò ngậm cá + "eat other animals". K5 mạch kể "X eat Y" (khuôn song song bốn ô). K6: câu chính + `fact` 8, 12, 12, 12 từ. K8–K9: ý một, ba 0 thuật ngữ; ý hai 0. K15: một ý mỗi câu chính. K16: 0 số. **`version` q5: 1 → 2** (đổi điều được hỏi: bỏ "omnivores"). Không đổi khoá ảnh.

## Khởi động

> Ba câu ôn trộn: w1 bài năm (bài trước), w2 bài ba, w3 bài hai và câu "Em nghĩ sao?" của bài một.

### w1
id: d74a86a3-8b6e-4f73-99de-34c3b0d518ce
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/co-the-cac-con-vat
prompt.en: A snake has four legs.
prompt.vi: Con rắn có bốn chân.
image.brief: Dùng lại hình `q5` ở bài `goi-ten-va-nhom-dong-vat/chim-va-bo-sat`. Từ khoá tìm ảnh (EN): green snake resting on branch
image.alt.en: A snake on the leaves
image.alt.vi: Con rắn nằm trên lá
answer: false
hint.en: Look along the snake's body.
hint.vi: Em nhìn dọc thân con rắn nhé.
explanation_correct.en: A snake slides on its long body.
explanation_correct.vi: Rắn trườn đi trên thân dài của nó.
explanation_wrong.en: This is false. A snake slides on its long body.
explanation_wrong.vi: Câu này sai. Rắn trườn đi trên thân dài của nó.
feedback_true.en: A snake slides along with no legs.
feedback_true.vi: Rắn trườn đi, không có chân.
> ôn bài co-the-cac-con-vat, ô Legs (con vật có số chân khác nhau, rắn không có chân).
> Ôn `all_animals_four_legs` (bài năm q6), không gắn key. SK-161 (S): giải thích đổi sang dấu hiệu thấy được (thân dài), bỏ "no legs" lặp phủ định của câu hỏi (K13).

### w2
id: 08615798-2f0e-4786-9ffd-50c584e9352f
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/chim-va-bo-sat
prompt.en: Which one is a reptile?
prompt.vi: Con nào là bò sát?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for dry skin with scales.
hint.vi: Em tìm con có da khô phủ vảy nhé.
explanation_correct.en: Yes! A lizard has dry, scaly skin.
explanation_correct.vi: Đúng rồi! Thằn lằn có da khô phủ vảy.
explanation_wrong.en: The answer is the lizard. It has scales.
explanation_wrong.vi: Đáp án là thằn lằn. Thằn lằn có vảy.
> ôn bài chim-va-bo-sat, ô Reptiles (da khô phủ vảy).
> Ếch và thằn lằn cùng nhỏ, cùng bốn chân; bé phải nhìn da (ý "lưỡng cư và bò sát là một" của sườn, gặp lại lần ba).
> SK-077 phần C (đợt 4): đáp án đổi từ cá sấu sang thằn lằn (ảnh ô "Reptiles" bài ba). Ảnh cá sấu dùng bốn chỗ trong bài và hiện ba lần trong lượt (câu này, q3, q4). Cá sấu vẫn là thẻ Chơi, đáp án q3, lựa chọn q4.

#### option w2_lizard
correct: true
label.en: lizard
label.vi: thằn lằn
image.brief: Dùng lại hình `w3_lizard` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): common sun skink Eutropis multifasciata on rock
image.alt.en: A lizard on a rock
image.alt.vi: Con thằn lằn trên hòn đá

#### option w2_frog
correct: false
feedback.en: A frog has smooth skin, no scales.
feedback.vi: Ếch có da trơn, không có vảy.
label.en: frog
label.vi: con ếch
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước

### w3
id: 06edef6a-5fba-45f5-971c-97e3f9303474
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/dong-vat-co-vu
prompt.en: People are animals, too.
prompt.vi: Con người cũng là động vật.
image.brief: Dùng lại hình `explore_people` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): baby hand holding adult finger
image.alt.en: A baby's hand holding a finger
image.alt.vi: Bàn tay em bé nắm ngón tay người lớn
answer: true
hint.en: Remember the mammals lesson.
hint.vi: Em nhớ lại bài động vật có vú nhé.
explanation_correct.en: Yes! People move and eat, like animals.
explanation_correct.vi: Đúng rồi! Con người tự đi lại và ăn uống, như các con vật.
explanation_wrong.en: This is true. People move and eat, like animals.
explanation_wrong.vi: Câu này đúng. Con người tự đi lại và ăn uống, như các con vật.
> ôn bài dong-vat-co-vu, ô People (con người cũng là động vật có vú).
feedback_false.en: People are mammals, like cats and dogs.
feedback_false.vi: Con người là động vật có vú, như chó và mèo.
> Hỏi lại ý của câu "Em nghĩ sao?" đề xuất cho bài một (`people_not_animals`, không gắn key). Câu "Em nghĩ sao?" chưa có trong schema (`think_first` là đề xuất), nên chữ cho bé ở đây không nhắc tới câu trả lời lúc đầu (rà chữ tester 12/11 n16). Câu này cũng mở đường cho ô "Eat both" (con người ăn tạp).

## Học

> Câu hỏi trục: What do different animals eat? · Các con vật ăn những gì?

> Bốn ô: thức ăn khác nhau, ăn thực vật, ăn thịt, ăn tạp. Ô "Eat both" dùng mâm cơm gia đình: bé thấy chính mình ăn cả rau lẫn cá (nối `people_not_animals`).
> Tên ô dùng chữ dễ ("Plant-eaters", "Meat-eaters", "Eat both"); câu của hai ô đầu dùng tên khoa học (herbivore, carnivore) để bé nghe từ mới ngay cạnh nghĩa; ô "Eat both" nói "Some animals eat plants and meat." (SK-161: bỏ `omnivore`, K14).
> SK-070 lô 1 (25/11, nháp AI): mỗi ô có thêm `fact` ("Bé có biết?"); ô có `fact` thì app không đọc `examples` nữa. Ý quiz cần đã chuyển: thỏ ăn thực vật (câu q2, câu w1 bài một *Chuỗi thức ăn*) vào `fact` ô "Plant-eaters"; cá sấu ăn cá (câu w2 bài 6 *Những nơi sống trên Trái Đất*) vào `fact` ô "Meat-eaters". Ví dụ bốn ô "Meat-eaters" ("fish is meat, too") không chuyển: câu q5 thành DOK 2 thật (bé suy "cá là con vật, nên là thịt" theo gợi ý). Gà ăn cả thóc lẫn giun (câu q4, DOK 2) là hiểu biết đời thường của bé (gà mổ giun ngoài sân), không đưa vào `fact` để câu q4 không thành nhớ lại. Bảng hệ quả ở SK-070 mục "Content-editor lô 1".

### explore
id: 40158f49-2bc9-4bbf-a367-ef278fac972f
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_food
label.en: Different food
label.vi: Thức ăn khác nhau
color: nau_dat
sentence.en: Animals eat different foods.
sentence.vi: Các con vật ăn những thức ăn khác nhau.
fact.en: Hens even swallow tiny stones to grind food.
fact.vi: Gà còn nuốt cả sỏi nhỏ để nghiền thức ăn.
> Đã kiểm E2 (nguồn đã dẫn): Gà nuốt sạn, sỏi nhỏ; mề có cơ khoẻ nghiền thức ăn cùng sạn. Nguồn (đã mở 25/11): University of Kentucky Cooperative Extension, ASC-203 (PDF), https://publications.mgcafe.uky.edu/sites/publications.ca.uky.edu/files/ASC203.pdf ("When allowed to free-range, chickens will typically eat small stones." · gizzard "made up of two sets of strong muscles which act as the bird's teeth.").
> Ảnh gà mẹ, gà con bới đất tìm ăn: câu nói về con trong ảnh. Câu không nói "mề" (khái niệm mới); "để nghiền thức ăn" đủ cho bé. Chữ in mười hai từ.
image.brief: Dùng lại hình `explore_animals` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): hen with chicks pecking yard
image.alt.en: A hen and chicks looking for food
image.alt.vi: Gà mẹ và gà con tìm thức ăn
examples.1.en: grass and leaves
examples.1.vi: cỏ và lá cây
examples.2.en: seeds and fruit
examples.2.vi: hạt và quả
examples.3.en: fish and worms
examples.3.vi: cá và giun
examples.4.en: snails and ants
examples.4.vi: ốc và kiến

#### group explore_plants
label.en: Plant-eaters
label.vi: Ăn thực vật
color: gi_dong
sentence.en: Herbivores eat only plants.
sentence.vi: Con vật ăn thực vật chỉ ăn cây, lá, cỏ, quả.
fact.en: Rabbits and elephants eat only plants, too.
fact.vi: Thỏ và voi cũng chỉ ăn thực vật.
> Đã kiểm E2 (nguồn đã dẫn): Thỏ và voi là động vật ăn thực vật. Nguồn (đã mở 25/11): Smithsonian's National Zoo, "Asian elephant", https://nationalzoo.si.edu/animals/asian-elephant ("Asian elephants are herbivores."); Animal Diversity Web, "Oryctolagus cuniculus", https://animaldiversity.org/accounts/Oryctolagus_cuniculus/ ("…a generalized herbivore, eating a diverse diet of grasses, leaves…").
> `fact` mang ý của ví dụ hai, ba (thỏ, voi), thêm điều bất ngờ nhỏ (con rất nhỏ và con rất to cùng chỉ ăn cây): câu q2 ("A rabbit eats meat.", Sai), câu w1 bài một *Chuỗi thức ăn* ("Which one eats only plants?", thỏ) và phản hồi con voi ở câu q3 cần (ngoại lệ luật 4). Luật 7: ảnh trâu gặm cỏ, không thấy thỏ, voi.
image.brief: [ảnh] Một con trâu đang cúi gặm cỏ trên cánh đồng xanh, nhìn ngang, thấy cả con; không có người, không có dây buộc mũi nổi bật, không có chữ. Từ khoá tìm ảnh (EN): water buffalo grazing grass field
image.alt.en: A buffalo eating grass
image.alt.vi: Con trâu gặm cỏ
examples.1.en: a buffalo eats grass
examples.1.vi: trâu ăn cỏ
examples.2.en: a rabbit eats leaves
examples.2.vi: thỏ ăn lá rau
examples.3.en: an elephant eats sugar cane
examples.3.vi: voi ăn mía
examples.4.en: a goat eats leaves
examples.4.vi: dê ăn lá cây
> [CẦN KIỂM] Voi ăn cỏ, lá, vỏ cây, mía, chuối (biên tập nhớ). Ví dụ ba cho thấy vì sao không gọi nhóm này là "ăn cỏ".
> Hình gốc, dùng lại ở giỏ "Plant-eater" và từ `herbivore` (thẻ thưởng đổi sang ảnh trâu bên suối, SK-071 đợt 4), bài một (giỏ "Walks"), bài hai (thẻ Chơi, thẻ q4), bài năm (thẻ q4). Không dùng ở câu hỏi nào của bài này (là bằng chứng của q1).

#### group explore_meat
label.en: Meat-eaters
label.vi: Ăn thịt
color: vang_hoe
sentence.en: Carnivores eat other animals.
sentence.vi: Con vật ăn thịt ăn những con vật khác.
fact.en: Crocodiles and egrets like to eat fish.
fact.vi: Cá sấu và cò thích ăn cá.
> Đã kiểm E2 (nguồn đã dẫn): Cá sấu Xiêm và cò ăn nhiều cá. Nguồn (đã mở 25/11): Virginia Zoo, "Siamese crocodile", https://virginiazoo.org/animal/siamese-crocodile/ ("Diet consists of fish, small mammals, and invertebrates."); Audubon, "Great Egret", https://www.audubon.org/field-guide/bird/great-egret (cò đứng trong nước nông "waiting for fish to come near").
> `fact` mang ý của ví dụ một, hai (cò ăn cá, cá sấu ăn cá): câu w2 bài 6 *Những nơi sống trên Trái Đất* ("A crocodile eats grass and leaves.", Sai) cần (ngoại lệ luật 4). Câu q5 ("An egret eats fish, so it eats meat.") vẫn là DOK 2: `fact` chỉ cho vế đầu, bé phải tự nối "cá là con vật, nên là thịt". Không cảnh săn mồi. Ảnh cò ngậm cá nhỏ: khớp vế cò. Bỏ chữ "both" · "đều" 25/11 theo tester lô 1 (Nên sửa 3): ô kế tiếp tên "Eat both" dùng "both" để dạy ăn tạp, hai câu liền nhau cùng khuôn "both … fish" dễ rối. Chữ in mười một từ.
image.brief: [ảnh] Một con cò trắng đứng dưới ruộng nước, mỏ đang ngậm một con cá nhỏ, nhìn ngang, thấy cả con; không có máu, không có người, không có chữ. Từ khoá tìm ảnh (EN): egret catching fish rice paddy
image.alt.en: An egret catching a fish
image.alt.vi: Con cò bắt cá
examples.1.en: an egret eats fish and frogs
examples.1.vi: cò ăn cá và ếch nhái
examples.2.en: a crocodile eats fish
examples.2.vi: cá sấu ăn cá
examples.3.en: a cat catches mice
examples.3.vi: mèo bắt chuột
examples.4.en: fish is meat, too
examples.4.vi: cá cũng là thịt
> [CẦN KIỂM] Cò ăn cá, ếch nhái, tôm tép, côn trùng; mèo là loài ăn thịt (biên tập nhớ). Ví dụ bốn chuẩn bị câu q5.
> Cảnh săn mồi nhẹ nhất (Quy ước hình mục bốn): cá nhỏ trong mỏ, không có máu.

#### group explore_both
label.en: Eat both
label.vi: Ăn tạp
color: cham
sentence.en: Some animals eat plants and meat.
sentence.vi: Có con vật ăn cả thực vật lẫn thịt.
fact.en: Hens eat both seeds and worms.
fact.vi: Gà ăn cả thóc lẫn giun.
> SK-161 vòng 3 (S, 10/12, M3): `fact` đổi từ gấu sang gà để câu q4 (đáp án gà mái) có dấu hiệu ngay trong chữ ô (app không đọc `examples` khi ô có `fact`). Gà mái nhà ăn thóc, giun, côn trùng: kiến thức phổ thông, như ví dụ hai ô. Gà mái và gà con đã hiện ở ô Different food (gà bới đất). Chữ in mười hai từ. Câu q4 không đổi chữ, đáp án, lựa chọn nên không bump. Nguồn gấu bên dưới giữ để người duyệt chép lại nếu cần. (Vòng 1/2: `fact` "Bears eat both berries and fish." · "Gấu ăn cả quả mọng lẫn cá.")
> Đã kiểm E2 (nguồn đã dẫn): Gấu nâu ăn tạp: ăn cây cỏ, quả mọng, cá và thú nhỏ. Nguồn (đã mở 25/11): National Park Service, "Brown bears", https://www.nps.gov/subjects/bears/brown-bears.htm ("Brown bears are omnivorous, eating a mixed diet of plants, berries, fish, and small mammals.").
> Con vật mới, ví dụ chung của thế giới (G2), không lộ đáp án câu q4 (gà). Không trùng câu ví dụ của từ `omnivore` ("People are omnivores."). Luật 7: ảnh đĩa cơm, rau, cá, không thấy gấu. "Quả mọng" nghe thử giọng VI.
image.brief: [ảnh] Một đĩa cơm có đậu xanh (đậu que) và một miếng cá, chụp từ trên xuống; không có người, không có tay, không có nhãn hiệu, không có chữ. Designer 12/11: không có ảnh hợp lệ mâm cơm gia đình Việt Nam không người, nên dùng một đĩa cơm có rau và cá. Từ khoá tìm ảnh (EN): Vietnamese family meal rice fish morning glory
image.alt.en: A meal of rice, greens and fish
image.alt.vi: Mâm cơm có cơm, rau và cá
examples.1.en: people eat rice and fish
examples.1.vi: người ăn cơm và cá
examples.2.en: a hen eats seeds and worms
examples.2.vi: gà ăn thóc và giun
examples.3.en: a duck eats rice and snails
examples.3.vi: vịt ăn thóc và ốc
> Đã kiểm E2 (kiến thức phổ thông): Gà, vịt nhà ăn thóc, giun, ốc, côn trùng (ăn tạp; biên tập nhớ). Con người ăn tạp.
> Hình gốc, dùng lại ở câu q4 (hình câu hỏi) và giỏ "Eats both" (SK-071 đợt 4; từ `omnivore` đổi sang ảnh bàn tay em bé). Ảnh mâm cơm khó tìm không có người và chữ; nếu không có, designer báo để hỏi PM có cho phép `[hình vẽ]` riêng ô này không (ô Học được trộn loại hình, khác lựa chọn trong câu).

### new_words
id: 8613b660-7610-49a6-9366-cc21dd90b2d1
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: herbivore, carnivore
> Hai từ `core` khó đọc; Explorer nghe, không đọc. Nghe thử giọng EN. SK-161 (S, 10/12): bỏ `omnivore` (K14 Explorer ≤ 2 khái niệm); nhóm thứ ba bé gọi bằng nhãn "Eat both" · "Ăn tạp".

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 1, 27/11, nháp AI): bé xếp bốn con vào ba giỏ theo thức ăn: ăn thực vật (thỏ, voi), ăn thịt (cá sấu), ăn tạp (vịt). Thẻ sai không vào giỏ; xếp hết bốn thẻ là xong.
> **Lấy lại ý chính của cả bài** (SK-072 làm mất): khay chỉ còn ý "con vật thật thì ăn"; giỏ lại là trò xếp ba kiểu ăn, đúng Mục tiêu "I can sort animals by what they eat" và `all_animals_eat_same`.
> Ba ảnh giỏ là ba ảnh ô Học: trâu gặm cỏ (ô "Plant-eaters"), cò ngậm cá (ô "Meat-eaters"), đĩa cơm có rau và cá (ô "Eat both"). Ảnh nào cũng cho thấy thức ăn, nên bé so được con vật với thức ăn trên giỏ. Vì vậy thẻ đổi so với kệ cũ, để thẻ khác loài với ảnh giỏ:
> - bỏ thẻ trâu (cùng loài ảnh giỏ "Plant-eater"), thêm thẻ voi: `fact` ô "Plant-eaters" nói "Rabbits and elephants eat only plants, too.";
> - bỏ thẻ cò (cùng loài ảnh giỏ "Meat-eater"); cá sấu còn lại, `fact` ô "Meat-eaters" nói tới cá sấu;
> - bỏ thẻ gà mái: câu q4 hỏi "con nào ăn cả thực vật lẫn thịt giống mình", đáp án gà mái. Bé xếp vịt vào giỏ "Ăn tạp", rồi ở câu q4 tự nghĩ sang con gà (vẫn là DOK 2, không nhớ lại đúng thẻ vừa xếp).
> Bốn thẻ chia hai, một, một. Thêm thẻ ăn thịt thì đụng câu khác (mèo: câu q6 hỏi mèo ăn gì; cò: câu q5), nên để một.
> **Thứ tự giỏ** (ghi 29/11 chiều, tester SK-071 "Lô nội dung 2" mục d; thứ tự không đổi): "Plant-eater" mở trước: ảnh trâu gặm cỏ dễ thấy nhất, giỏ có hai thẻ. Rồi "Meat-eater" (cò ngậm cá), "Eats both" cuối: ăn tạp là ý khó nhất (phải biết con vật ăn cả hai), nên mở sau cùng, khi thẻ vịt là thẻ còn lại.
> **Bỏ hai món bẫy** (tượng sư tử đá, cánh diều; nhóm "Not alive"), theo Duy chốt 25/11. Ý phân biệt của bẫy cũ là "vật không sống thì không ăn". **Quiz bài này chưa có câu nào hỏi ý đó**: đề xuất ở SK-071 mục "Content-editor bước 1 (đợt 4)", không thêm câu.

### tray
id: adf6dfd5-df6b-4484-92da-c144f03e183b
type: sort_into_groups
version: 1
prompt.en: Put each animal in its basket.
prompt.vi: Em xếp mỗi con vật vào đúng giỏ nhé.
messages.start.en: What does each animal eat?
messages.start.vi: Mỗi con vật ăn gì nhỉ?
messages.done.en: Great! Animals eat different foods.
messages.done.vi: Tuyệt! Các con vật ăn những thức ăn khác nhau.
> `done` giữ chữ `balanced` cũ (cũng là ý chính một). `prompt` sáu từ, `start` năm từ, `done` năm từ.

#### group tray_plants
label.en: Plant-eater
label.vi: Ăn thực vật
color: gi_dong
image.brief: Dùng lại hình `explore_plants`. Từ khoá tìm ảnh (EN): water buffalo grazing grass field
image.alt.en: A buffalo eating grass
image.alt.vi: Con trâu gặm cỏ

#### group tray_meat
label.en: Meat-eater
label.vi: Ăn thịt
color: vang_hoe
image.brief: Dùng lại hình `explore_meat`. Từ khoá tìm ảnh (EN): egret catching fish rice paddy
image.alt.en: An egret catching a fish
image.alt.vi: Con cò bắt cá

#### group tray_both
label.en: Eats both
label.vi: Ăn tạp
color: cham
image.brief: Dùng lại hình `explore_both`. Từ khoá tìm ảnh (EN): Vietnamese family meal rice fish morning glory
image.alt.en: A meal of rice, greens and fish
image.alt.vi: Mâm cơm có cơm, rau và cá

#### item tray_rabbit
label.en: Rabbit
label.vi: Con thỏ
group: tray_plants
image.brief: Dùng lại hình `explore_fur` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): white rabbit sitting grass
image.alt.en: A white rabbit on the grass
image.alt.vi: Con thỏ trắng trên cỏ
feedback.en: What does it like to nibble?
feedback.vi: Nó thích gặm gì nhỉ?

#### item tray_elephant
label.en: Elephant
label.vi: Con voi
group: tray_plants
image.brief: Dùng lại hình `explore_big_small` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): Asian elephant standing in water
image.alt.en: An elephant in the water
image.alt.vi: Con voi dưới nước
feedback.en: What does it pick up with its trunk?
feedback.vi: Nó dùng vòi lấy gì để ăn nhỉ?

#### item tray_croc
label.en: Crocodile
label.vi: Cá sấu
group: tray_meat
image.brief: Dùng lại hình `q1_reptiles` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): Siamese crocodile basking riverbank side view
image.alt.en: A crocodile on a riverbank
image.alt.vi: Con cá sấu trên bờ sông
feedback.en: Look at its big, sharp teeth.
feedback.vi: Em nhìn hàm răng to và sắc của nó nhé.

#### item tray_duck
label.en: Duck
label.vi: Con vịt
group: tray_both
image.brief: Dùng lại hình `w1_duck` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): duck standing pond bank
image.alt.en: A duck standing on the grass
image.alt.vi: Con vịt đứng trên bãi cỏ
feedback.en: Think: what does it find to eat?
feedback.vi: Em nghĩ xem nó kiếm được gì để ăn nhé.
> `feedback` bốn thẻ năm đến tám từ EN. Thức ăn không nhìn thấy trên ảnh thẻ, nên `feedback` gợi bé nhớ con vật ăn gì (luật `hint` Explorer: chỉ vào điều nhìn thấy, hoặc điều bé đã học), không nói kiểu ăn, không gọi tên giỏ. Riêng cá sấu chỉ vào hàm răng (thấy được), như gợi ý câu q3.

## Quiz

> Hình tư duy: cluster (lộ trình ở `_topic.md`).
> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format: `single_choice` (q1, q3, q4, q6; ba lựa chọn), `true_false` (q2, q5). Bài này không dùng `order_sequence`: thức ăn không có thứ tự tự nhiên (chuỗi thức ăn để dành *Chuỗi thức ăn*, Explorer số ba).

### q1
id: 9448eddc-4c78-4570-9169-93aecdfa3f62
format: single_choice
version: 1
dok: 1
prompt.en: A buffalo is a herbivore. What does it eat?
prompt.vi: Trâu là con vật ăn thực vật. Trâu ăn gì?
image.brief: Dùng lại hình `w1_buffalo` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): water buffalo drinking stream horns
image.alt.en: A buffalo drinking at a stream
image.alt.vi: Con trâu uống nước bên suối
hint.en: Think of a buffalo in the field.
hint.vi: Em nhớ lại con trâu ngoài đồng nhé.
explanation_correct.en: Yes! A herbivore eats only plants.
explanation_correct.vi: Đúng rồi! Con vật ăn thực vật chỉ ăn cây cỏ.
explanation_wrong.en: The answer is grass. Buffaloes eat plants.
explanation_wrong.vi: Đáp án là bó cỏ. Trâu ăn thực vật.
> dựa trên ô Plant-eaters (herbivore ăn thực vật; trâu gặm cỏ). Tên đáp án "cỏ" bé đã thấy ở ảnh ô đó.
> E2 (content-editor 29/11 tối, nháp AI; SK-082 danh sách E2 #1 bài 6 · q1): thêm từ core `herbivore` vào câu hỏi (câu đầu nói trâu thuộc nhóm nào, câu sau hỏi thức ăn), để bé nghe từ mới ngay cạnh nghĩa. Giữ ý hai, ô q1, `single_choice`, DOK 1, ba lựa chọn. Hai câu EN năm và bốn từ. Đổi chữ: `prompt`, `explanation_correct`.
> Hình câu hỏi là trâu đang uống nước bên suối, không phải ảnh trâu gặm cỏ của ô Học (bằng chứng của đáp án). Khớp ví dụ Đạt ở luật Explorer số 2 của TEMPLATE.

#### option q1_grass
correct: true
label.en: grass
label.vi: bó cỏ
image.brief: Dùng lại hình `q4_grass` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): bundle fresh green grass
image.alt.en: Fresh green grass
image.alt.vi: Cỏ tươi

#### option q1_worm
correct: false
feedback.en: A worm is food for hens and birds.
feedback.vi: Giun là thức ăn của gà và chim.
label.en: worm
label.vi: con giun
image.brief: [ảnh] Một con giun đất hồng nằm trên mặt đất ẩm, chụp cận, thấy cả con; không có tay người, không có chữ. Nếu ảnh giun đất của chủ đề *Đá và đất* (bài *Thế nào là đất tốt*) hợp khung thì dùng lại. Từ khoá tìm ảnh (EN): earthworm on moist soil
image.alt.en: A worm on the soil
image.alt.vi: Con giun trên đất

#### option q1_fish
correct: false
feedback.en: Fish is food for egrets.
feedback.vi: Cá là thức ăn của con cò.
label.en: small fish
label.vi: cá nhỏ
image.brief: Dùng lại hình `q4_fish` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): small fish swimming shallow water
image.alt.en: Small fish in water
image.alt.vi: Cá nhỏ dưới nước
> Rà chữ tester 12/11 (N3): hình gốc chuyển lên bài một (`q4_fish`), chữ brief giữ như cũ.

### q2
id: 293a410b-e366-4c85-9d1f-545b8ef9396b
format: true_false
version: 1
dok: 1
prompt.en: A rabbit eats meat.
prompt.vi: Con thỏ ăn thịt.
image.brief: Dùng lại hình `explore_fur` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): white rabbit sitting grass
image.alt.en: A white rabbit on the grass
image.alt.vi: Con thỏ trắng trên cỏ
answer: false
hint.en: Look at the rabbit on the grass.
hint.vi: Em nhìn con thỏ trên bãi cỏ nhé.
explanation_correct.en: A rabbit eats plants, like leaves.
explanation_correct.vi: Thỏ ăn thực vật, như lá rau.
explanation_wrong.en: This is false. A rabbit eats leaves, not meat.
explanation_wrong.vi: Câu này sai. Thỏ ăn lá rau, không ăn thịt.
feedback_true.en: A rabbit nibbles leaves and carrots.
feedback_true.vi: Thỏ gặm lá rau và củ cà rốt.
> dựa trên ô Plant-eaters (`fact`: thỏ và voi chỉ ăn thực vật).

### q3
id: 5c372132-265e-4694-af00-46442479157e
format: single_choice
version: 1
dok: 1
prompt.en: Which one eats meat?
prompt.vi: Con nào ăn thịt?
image.brief: Dùng lại hình `q1` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): village pond duckweed bank
image.alt.en: A pond in a village
image.alt.vi: Cái ao ở làng quê
hint.en: Look for big, sharp teeth.
hint.vi: Em tìm con có hàm răng to, sắc nhé.
explanation_correct.en: Yes! A crocodile eats fish and other animals.
explanation_correct.vi: Đúng rồi! Cá sấu ăn cá và những con vật khác.
explanation_wrong.en: The answer is the crocodile. It has big, sharp teeth.
explanation_wrong.vi: Đáp án là cá sấu. Cá sấu có hàm răng to và sắc.
> dựa trên ô Meat-eaters (`fact`: cá sấu và cò thích ăn cá). Dấu hiệu thấy được: răng cá sấu trong ảnh (thẻ Chơi cá sấu cũng chỉ vào răng).
> Ba con to: trâu, voi, cá sấu. Hai lựa chọn sai là động vật ăn thực vật to lớn, để bé không nghĩ "con to là ăn thịt". Gợi ý chỉ vào điều thấy được (răng cá sấu lộ ra cả khi miệng khép); người chọn ảnh kiểm thấy răng.

#### option q3_buffalo
correct: false
feedback.en: A buffalo eats grass.
feedback.vi: Trâu ăn cỏ.
label.en: buffalo
label.vi: con trâu
image.brief: Dùng lại hình `w1_buffalo` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): water buffalo drinking stream horns
image.alt.en: A buffalo drinking at a stream
image.alt.vi: Con trâu uống nước bên suối
> SK-054 (đợt 4): `alt.vi` cũ "Con trâu" trùng nhãn lựa chọn. `alt` mới tả hình, như mọi chỗ dùng ảnh này trong chủ đề.

#### option q3_elephant
correct: false
feedback.en: An elephant eats leaves and sugar cane.
feedback.vi: Voi ăn lá cây và mía.
label.en: elephant
label.vi: con voi
image.brief: Dùng lại hình `explore_big_small` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): Asian elephant standing in water
image.alt.en: An elephant in the water
image.alt.vi: Con voi dưới nước

#### option q3_croc
correct: true
label.en: crocodile
label.vi: cá sấu
image.brief: Dùng lại hình `q1_reptiles` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): Siamese crocodile basking riverbank side view
image.alt.en: A crocodile on a riverbank
image.alt.vi: Con cá sấu trên bờ sông

### q4
id: 2ae718a5-7dd3-4a39-a35c-6d09b59d0583
format: single_choice
version: 1
dok: 2
prompt.en: We eat plants and meat. Who else does?
prompt.vi: Mình ăn cả thực vật lẫn thịt. Con nào ăn giống mình?
image.brief: Dùng lại hình `explore_both`. Từ khoá tìm ảnh (EN): Vietnamese family meal rice fish morning glory
image.alt.en: A meal of rice, greens and fish
image.alt.vi: Mâm cơm có cơm, rau và cá
hint.en: Remember the Eat both picture.
hint.vi: Em nhớ lại ô Ăn tạp nhé.
explanation_correct.en: Yes! A hen eats seeds and worms.
explanation_correct.vi: Đúng rồi! Gà ăn cả thóc lẫn giun.
explanation_wrong.en: The answer is the hen. It eats seeds and worms.
explanation_wrong.vi: Đáp án là con gà mái. Gà ăn thóc và giun.
> dựa trên ô Eat both (`fact` "Hens eat both seeds and worms."; mâm cơm) và ô Different food (gà mẹ và gà con tìm ăn).
> DOK 2: so sánh cách ăn của mình (mâm cơm) với con vật. Ba lựa chọn là ba nhóm của bài: thỏ ăn thực vật, gà ăn tạp, cá sấu ăn thịt. Thỏ và cá sấu là thẻ Chơi; gà mái bé đã gặp ở các bài trước (từ SK-071 đợt 4 gà mái không còn là thẻ, để bé tự suy từ con vịt vừa xếp vào giỏ "Ăn tạp").
> Hình câu hỏi là mâm cơm: đó là "mình" của câu hỏi, không phải đáp án. Hai câu EN năm và ba từ.

#### option q4_rabbit
correct: false
feedback.en: A rabbit eats only plants.
feedback.vi: Thỏ chỉ ăn thực vật.
label.en: rabbit
label.vi: con thỏ
image.brief: Dùng lại hình `explore_fur` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): white rabbit sitting grass
image.alt.en: A white rabbit on the grass
image.alt.vi: Con thỏ trắng trên cỏ

#### option q4_hen
correct: true
label.en: hen
label.vi: con gà mái
image.brief: Dùng lại hình `w3_hen` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): brown hen standing farmyard side view
image.alt.en: A hen in a yard
image.alt.vi: Con gà mái trong sân

#### option q4_croc
correct: false
feedback.en: A crocodile eats only meat.
feedback.vi: Cá sấu chỉ ăn thịt.
label.en: crocodile
label.vi: cá sấu
image.brief: Dùng lại hình `q1_reptiles` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): Siamese crocodile basking riverbank side view
image.alt.en: A crocodile on a riverbank
image.alt.vi: Con cá sấu trên bờ sông

### q5
id: 3b80c71c-70c5-414a-a0be-5ef95f2ca691
format: true_false
version: 2
dok: 2
prompt.en: An egret eats plants and meat.
prompt.vi: Cò ăn cả thực vật lẫn thịt.
> SK-161 vòng 2 (S, 10/12, `age_words_en`): câu vòng 1 chín từ ("Egrets eat fish, so they eat plants and meat."); nay sáu từ, cùng ý, đáp án vẫn Sai. Không bump thêm (đã 2 ở vòng 1).
image.brief: Dùng lại hình `tray_egret` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): white egret flying over grass
image.alt.en: An egret flying over the grass
image.alt.vi: Con cò bay trên bãi cỏ
answer: false
hint.en: Remember the egret with a fish.
hint.vi: Em nhớ con cò ngậm cá nhé.
explanation_correct.en: An egret eats fish, not plants.
explanation_correct.vi: Cò ăn cá, không ăn thực vật.
explanation_wrong.en: This is false. An egret eats fish, not plants.
explanation_wrong.vi: Câu này sai. Cò ăn cá, không ăn thực vật.
feedback_true.en: An egret catches fish to eat.
feedback_true.vi: Cò bắt cá để ăn.
> dựa trên ô Meat-eaters (cò ngậm cá, cá sấu và cò thích ăn cá) và ô Eat both (ăn cả thực vật lẫn thịt).
> SK-161 (S, 10/12, dựng lại): câu cũ "…so they are omnivores." bỏ từ `omnivore` (K14 Explorer ≤ 2 khái niệm); câu mới hỏi cùng ý bằng chữ dễ, đáp án vẫn Sai, DOK 2 (bé nhớ cò chỉ ăn cá, không ăn cả hai). Đổi `prompt`, `hint`, `explanation_*`, `feedback_true`; `version` 1 → 2. Ảnh cò bay giữ.
> E2 (content-editor 29/11 tối, nháp AI; SK-082 danh sách E2 #1 bài 6 · q5): câu cũ "An egret eats fish, so it eats meat." (Đúng; ý hai, ý hai đã hỏi sáu lần) đổi sang ý ba (ăn tạp), đưa từ core `omnivore` vào câu. Giữ ô q5, `true_false` (khớp Lộ trình câu 5), DOK 2, cùng ảnh cò bay, cùng khuôn "…, so …". DOK 2: bé phải nhớ ăn tạp là ăn **cả** thực vật lẫn thịt, rồi thấy cò chỉ ăn con vật. Đáp án Sai, nên giải thích khi đúng không mở đầu bằng "Yes!". Ý "cá cũng là thịt" của câu cũ còn ở `feedback` lựa chọn cá của câu q1. Câu EN bảy từ. Đổi cả câu: `prompt`, `answer`, `hint`, hai `explanation`, `feedback_true` (thay `feedback_false`).
> Khoa học: cò là con vật ăn thịt (cá, ếch nhái, tôm tép, côn trùng), như ô "Meat-eaters" và thẻ giỏ "Meat-eater" của bài; nguồn Audubon "Great Egret" đã dẫn ở dòng `>` ô đó (cò rình cá ở nước nông). Không thêm cờ mới.
> Ghi chú câu cũ: DOK 2: suy ra một điều từ một điều đã biết. Bé hay nghĩ "thịt" chỉ là thịt lợn, thịt gà, nên có thể chạm ngón cái xuống. Ví dụ bốn của ô "Meat-eaters" đã nói ý này (từ SK-070 lô 1 app không đọc ví dụ: câu thành suy luận thật, gợi ý "Is a fish an animal?" dẫn bé; giải thích dạy lại "fish is meat, too").
> Hình là cò đang bay, không phải ảnh cò ngậm cá của ô Học (bằng chứng). Từ SK-071 đợt 4 ảnh cò ngậm cá còn là ảnh giỏ "Ăn thịt"; bé đã thấy ảnh đó cạnh nhãn "Meat-eaters" ở màn Học, nên giỏ không cho thêm điều gì. Câu vẫn cần bé tự nối "cá là con vật, nên là thịt".

### q6
id: a3f5ae1f-9f0d-4198-9a4b-5384be600e8e
format: single_choice
version: 2
dok: 2
misconception: all_animals_eat_same
prompt.en: A buffalo eats grass. What does a crocodile eat?
prompt.vi: Trâu ăn cỏ. Còn cá sấu ăn gì?
> SK-161 vòng 2 (S, 10/12, L4 K10): `version` 1 → 2. Câu cũ hỏi mèo; "mèo ăn cá" không nằm ở ô nào của bài (ô Meat-eaters chỉ có cò, cá sấu; mèo chỉ ở ví dụ app không đọc). Nay hỏi cá sấu: `fact` ô Meat-eaters "Crocodiles and egrets like to eat fish." cho đúng dấu hiệu. Đáp án, ba lựa chọn, ý misconception giữ. Cần clip EN+VI mới (prompt, hint, giải thích). → designer: ảnh câu hỏi `w3_cat` (mèo trên bậc thềm) không còn khớp đề; app ẩn hình câu hỏi khi mọi lựa chọn có hình, nếu không ẩn thì thay bằng ảnh trung tính (khoá gốc của hình này có thể bị bài khác mượn, không đổi khoá).
image.brief: Dùng lại hình `q1_reptiles` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): Siamese crocodile basking riverbank side view
image.alt.en: A crocodile on a riverbank
image.alt.vi: Con cá sấu trên bờ sông
hint.en: Remember the Meat-eaters picture.
hint.vi: Em nhớ hình Ăn thịt nhé.
explanation_correct.en: Yes! Crocodiles like to eat fish.
explanation_correct.vi: Đúng rồi! Cá sấu thích ăn cá.
explanation_wrong.en: The answer is the fish. Crocodiles like to eat fish.
explanation_wrong.vi: Đáp án là con cá. Cá sấu thích ăn cá.
> dựa trên ô Meat-eaters (`fact` "Crocodiles and egrets like to eat fish.") và ô Plant-eaters (trâu gặm cỏ); ô Different food (con vật ăn những thức ăn khác nhau).
> Câu misconception (`all_animals_eat_same`), bằng hình: câu mở đầu nói trâu ăn cỏ, rồi hỏi mèo; lựa chọn sai "bó cỏ" đúng là thứ trâu ăn. Bé còn nghĩ "con vật nào cũng ăn như nhau" sẽ chọn bó cỏ. Nải chuối là thức ăn của người và nhiều con vật khác, không phải của mèo.
> DOK 2: so sánh hai con vật. Hai câu EN bốn và năm từ, cả màn chín từ.
> Bài một q4 đã hỏi mèo con ăn gì (cá nhỏ); câu này lặp ý có chủ ý ở bài ôn, có thêm vế so với con trâu (`all_animals_eat_same`). Ba ảnh giống bài một (vị trí đáp án đúng: hết hiệu lực 15/11, SK-047, app xáo).

#### option q6_grass
correct: false
feedback.en: Grass is food for the buffalo.
feedback.vi: Cỏ là thức ăn của con trâu.
label.en: grass
label.vi: bó cỏ
image.brief: Dùng lại hình `q4_grass` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): bundle fresh green grass
image.alt.en: Thin green leaves in a glass box
image.alt.vi: Lá xanh mảnh trong hộp kính
> SK-054 (đợt 4): `alt` cũ "Fresh green grass" · "Cỏ tươi" có chữ "grass" · "cỏ" của câu hỏi ("A buffalo eats grass…" · "Trâu ăn cỏ…"), chỉ lựa chọn này có. VoiceOver đọc ra là bé biết thẻ này nhắc lại vế đã cho, loại được ngay mà không cần nghĩ (câu misconception). `alt` mới tả hình (khay cỏ trong hộp kính, designer 12/11) mà không gọi tên. Câu q1 dùng cùng ảnh giữ `alt` cũ (đề câu q1 không có chữ "cỏ").

#### option q6_banana
correct: false
feedback.en: Bananas are fruit for people.
feedback.vi: Chuối là quả cho người ăn.
label.en: bananas
label.vi: nải chuối
image.brief: Dùng lại hình `q4_banana` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): bunch ripe bananas wooden table
image.alt.en: A bunch of bananas
image.alt.vi: Nải chuối chín

#### option q6_fish
correct: true
label.en: small fish
label.vi: cá nhỏ
image.brief: Dùng lại hình `q4_fish` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): small fish swimming shallow water
image.alt.en: Small fish in water
image.alt.vi: Những con vật nhỏ có vây đang bơi
> Ba lựa chọn đều là ảnh bé đã gặp (bó cỏ và cá nhỏ ở câu q1 và bài một q4, nải chuối ở bài một). Ba ảnh cùng kiểu chụp từ trên xuống.

## Từ vựng

### herbivore
id: 8178328a-e193-4ecd-b3b5-c3577ec3a27c
tier: core
term.en: herbivore
term.vi: con vật ăn thực vật
example.en: A buffalo is a herbivore.
example.vi: Trâu là con vật ăn thực vật.
image.brief: Dùng lại hình `explore_plants`. Từ khoá tìm ảnh (EN): water buffalo grazing grass field
image.alt.en: A buffalo eating grass
image.alt.vi: Con trâu gặm cỏ

### carnivore
id: 4c1e83d8-3848-48bf-9808-379363c0e534
tier: core
term.en: carnivore
term.vi: con vật ăn thịt
example.en: An egret is a carnivore.
example.vi: Cò là con vật ăn thịt.
image.brief: Dùng lại hình `explore_meat`. Từ khoá tìm ảnh (EN): egret catching fish rice paddy
image.alt.en: An egret catching a fish
image.alt.vi: Con cò bắt cá

> SK-161 (S, 10/12): bỏ khối từ vựng `omnivore` (id `7f8b5b91-eeae-46c3-b1a2-e6d788eaf458`, term "omnivore" · "con vật ăn tạp") vì K14 Explorer ≤ 2 khái niệm; không câu Quiz, thẻ hay bài nào khác hỏi lại từ này (grep `omnivore` trong `.md`: chỉ bài này, `gn/08:117` đã sửa và ghi chú `_topic.md`). Khoá ảnh `vocab.omnivore` ở JSON ảnh thành mồ côi → dev/designer (không phải việc của content).

### plant
id: f3d6285b-5d0d-49cc-9b34-caccac61fba8
tier: extra
term.en: plant
term.vi: thực vật
example.en: Grass is a plant.
example.vi: Cỏ là thực vật.
image.brief: Dùng lại hình `q4_grass` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): bundle fresh green grass
image.alt.en: Fresh green grass
image.alt.vi: Cỏ tươi

### meat
id: d69a6686-fa91-4b22-bc11-df5f2c64ed49
tier: extra
term.en: meat
term.vi: thịt
example.en: A cat eats meat and fish.
example.vi: Mèo ăn thịt và cá.
image.brief: Dùng lại hình `w3_cat` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): tabby cat on step side view
image.alt.en: A cat on a step
image.alt.vi: Con mèo trên bậc thềm
> Không dùng ảnh miếng thịt sống (Quy ước hình mục bốn); ảnh mèo đi với câu ví dụ.

## Thưởng

### buffalo_card
id: 6b4d262c-4b01-47b3-aed9-a4f1d3d72ef6
set: animals
rarity: common
name.en: Water buffalo
name.vi: Con trâu
tag.en: A plant-eater
tag.vi: Ăn thực vật
fact.en: A buffalo chews its food again and again.
fact.vi: Trâu nhai lại thức ăn nhiều lần.
image.brief: Dùng lại hình `w1_buffalo` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): water buffalo drinking stream horns
image.alt.en: A buffalo drinking at a stream
image.alt.vi: Con trâu uống nước bên suối
> SK-077 phần C (đợt 4): thẻ đổi từ ảnh trâu gặm cỏ (ô "Plant-eaters"; từ đợt 4 ảnh đó là ô Học, giỏ "Plant-eater", từ `herbivore`, đủ ba chỗ) sang ảnh trâu bên suối (hình câu q1, lựa chọn q3_buffalo).
> Đã kiểm E2 (kiến thức phổ thông): Trâu là loài nhai lại: nuốt cỏ vào dạ cỏ, rồi ợ lên nhai lại (biên tập nhớ). Câu EN tám từ. Thẻ cuối chủ đề là con trâu, con vật gần gũi nhất với bé Việt Nam.

## Ghi chú cho hoạ sĩ

- **Loại hình:** toàn ảnh chụp thật.
- **Ảnh cần tìm (năm):**
  - Học (ba): trâu gặm cỏ; cò ngậm cá nhỏ dưới ruộng; mâm cơm gia đình.
  - Chơi (một): tượng sư tử đá.
  - Quiz (một): giun đất trên đất ẩm (thử dùng lại ảnh của *Đá và đất* trước). Đàn cá nhỏ bơi nay là hình gốc của bài một (`q4_fish`), rà chữ tester 12/11 N3.
- **Ảnh khó:** mâm cơm không có người, không có chữ, không nhãn hiệu (Commons có ảnh mâm cơm Việt Nam; chọn ảnh chụp từ trên xuống); phương án thay ghi ở ô `explore_both`. Cò ngậm cá: không có máu.
- **q1 và q6:** bó cỏ, giun, cá nhỏ, nải chuối đều chụp từ trên xuống hoặc chéo, cùng kiểu nền tự nhiên, cùng cỡ vật trong khung.
- **q3:** trâu, voi, cá sấu là ba con to; cắt cho cùng cỡ trong khung. Kiểm răng cá sấu thấy được (gợi ý nhắc tới răng).
- **Màn giỏ (SK-071, đợt 4):** ba ảnh giỏ là ba ảnh ô Học, mỗi ảnh có thức ăn trong hình: trâu gặm cỏ (giỏ "Plant-eater"; thẻ thỏ, voi), cò ngậm cá (giỏ "Meat-eater"; thẻ cá sấu), đĩa cơm có rau và cá (giỏ "Eats both"; thẻ vịt). Ảnh giỏ khác loài với mọi thẻ và không giống thẻ nào. Cắt vuông vẫn thấy cỏ trong miệng trâu, con cá trong mỏ cò. Ảnh đĩa cơm không có con vật: trên kệ vẫn cùng là ảnh chụp, không lệch kiểu hình. Tượng sư tử đá và cánh diều bỏ khỏi kệ; ảnh tượng đá (hình gốc ở bài này) không chỗ nào khác dùng.
- **Màu:** Học: thức ăn khác nhau `nau_dat`, ăn thực vật `gi_dong`, ăn thịt `vang_hoe`, ăn tạp `cham`. Giỏ: ăn thực vật `gi_dong`, ăn thịt `vang_hoe`, ăn tạp `cham`.
- **Số chỗ dùng mỗi ảnh trong bài** (dự kiến theo brief, đợt 4; chốt sau `images check`):

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ | Hiện trong lượt |
  | --- | --- | --- | --- |
  | `explore_plants` trâu gặm cỏ | ô Học, giỏ "Plant-eater", từ `herbivore` | 3 | 0 |
  | `explore_meat` cò ngậm cá | ô Học, giỏ "Meat-eater", từ `carnivore` | 3 | 0 |
  | `explore_both` đĩa cơm | ô Học, giỏ "Eats both", q4 (bị ẩn) | 3 | 0 |
  | `w1_buffalo` trâu bên suối | q1 (bị ẩn), q3_buffalo, thẻ thưởng | 3 | 1 |
  | `q1_reptiles` cá sấu | thẻ `tray_croc`, q3_croc, q4_croc | 3 | 2 (q3 đáp án "ăn thịt"; q4 lựa chọn sai của "ăn cả hai") |
  | `explore_fur` thỏ | thẻ `tray_rabbit`, q2, q4_rabbit | 3 | 2 (q2 "thỏ ăn thịt", Sai; q4 lựa chọn sai của "ăn cả hai") |
  | `q4_grass` khay cỏ | q1_grass, q6_grass, từ `plant` | 3 | 2 (q1 đáp án "trâu ăn gì"; q6 lựa chọn bẫy của "mèo ăn gì") |
  | `explore_big_small` voi | thẻ `tray_elephant`, q3_elephant | 2 | 1 |
  | `q4_fish` cá nhỏ | q1_fish, q6_fish | 2 | 2 (q1 lựa chọn sai; q6 đáp án) |
  | `explore_people` bàn tay em bé | w3, từ `omnivore` | 2 | 1 |
  | `w3_cat` mèo | q6 (bị ẩn), từ `meat` | 2 | 0 |
  | `explore_animals` gà mẹ, gà con | ô Học "Different food" | 1 | 0 |
  | `w1_duck` vịt | thẻ `tray_duck` | 1 | 0 |
  | các ảnh còn lại (rắn, ếch, thằn lằn, gà mái, cò bay, giun, nải chuối, góc vườn, ao làng) | một chỗ mỗi ảnh | 1 | ≤ 1 |

  Ba ảnh hiện hai lần ở hai câu đã xem bằng mắt: cá sấu, thỏ (lần sau là lựa chọn sai, đáp án câu sau là gà mái, không suy ra từ câu trước); khay cỏ, cá nhỏ (câu q6 cố ý dùng lại "cỏ là thức ăn của trâu" làm lựa chọn bẫy cho `all_animals_eat_same`, đáp án câu q6 là cá, không phải điều câu q1 vừa hỏi).

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm), `word_list` (herbivore, carnivore; SK-161 bỏ omnivore).
  - Chơi: `sort_into_groups` (SK-071 đợt 4): ba giỏ (`tray_plants`, `tray_meat`, `tray_both`), bốn thẻ, không món bẫy.
  - Khởi động: `true_false` (w1 Sai, ôn bài năm), `single_choice` (w2, hai lựa chọn, ôn bài ba), `true_false` (w3 Đúng, ôn bài hai và câu "Em nghĩ sao?" của bài một).
  - Quiz: `single_choice` (q1, q3, q4, q6), `true_false` (q2 Sai, q5 Đúng). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`all_animals_eat_same`).
- **Vị trí đáp án đúng:** hết hiệu lực 15/11 (SK-047, app xáo lựa chọn và thẻ xếp thứ tự).
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, SK-071):** mở màn → `start`; Con vịt vào giỏ "Ăn thực vật" → trượt về kệ, đọc `feedback` của vịt; Con voi vào "Ăn thực vật" → nằm trong giỏ; xếp xong bốn thẻ → `done`.
- **"Em nghĩ sao?" quay lại:** w3 là câu hỏi lại của bài một. Nếu sau này app lưu câu trả lời "Em nghĩ sao?" (đề xuất schema v1.1 `think_first`), màn này có thể nhắc "Lúc đầu em nghĩ…" (đề xuất, chưa có trong schema; không thêm vào chữ cho bé trước khi có `think_first`).
- **Từ EN có thể ngoài Starters/Movers:** herbivore, carnivore, plant-eater, meat-eater, sugar cane, egret, worm, nibble (gợi ý q2).
