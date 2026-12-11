---
id: 86501543-271f-4091-91e7-f7c694ea7220
topic: co-the-cua-em
slug: nam-giac-quan-cua-em
order: 4
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Body parts for our senses
vi: Năm giác quan của em
> Giữ đúng tên ở `content/syllabus.json` (key `human-body-parts`, bài số bốn).

## Mục tiêu
en: I can match senses to body parts.
vi: Em ghép được mỗi giác quan với một bộ phận cơ thể.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Soi lại lô E2 Explorer, ticket SK-162, ngày 10/12/2026 (content-editor V2; bậc ở dòng K1–K16 dưới Ý chính). Ticket gốc SK-049, ngày 17/11/2026.
> Sườn: lesson 4 `body-parts-for-our-senses` (`docs/oak/human-body-parts.md`). Dùng ý, viết lại; không chép câu quiz (không "nghe chim hót, nhìn tranh, ăn táo, sờ đá trơn, ngửi hoa"). Mẹo "cho trẻ nếm, ngửi thật" không vào app; thay bằng hình và lời dặn "chỉ nếm thứ người lớn đưa cho".
> Sửa `touch_only_hands` ở ý chính ba, ô Học "Touch" (ảnh bàn chân trần trên cỏ; ví dụ bàn chân, má, từ SK-070 lô 2 không còn được đọc) và câu q6 (gắn key).

## Ý chính
1.en: Eyes see and ears hear.
1.vi: Mắt nhìn và tai nghe.
> [CẦN KIỂM] "Năm giác quan chính" là cách dạy lớp một (Tự nhiên và Xã hội lớp một). Khoa học kể thêm cảm giác thăng bằng, nóng lạnh, đau. Bài nói "chính", không nói "người chỉ có năm giác quan".
2.en: Your nose smells and your tongue tastes.
2.vi: Mũi em ngửi và lưỡi em nếm.
> Vòng 2 (L5, 11/12): ý 1, 2 đổi để chung ≥ 2 từ với ô See/Hear và Smell/Taste (ý "năm giác quan" nằm ở `fact` ô Touch và Từ vựng `sense`). Dev đo lại; ios-dev sửa `KeyPointPicturesTests` dòng `nam-giac-quan-cua-em`. K10 q5 (chỗ mắt, mũi, lưỡi trên đầu): **miễn, giữ** vì bé nhìn mặt mình trong gương và ba thẻ có hình rõ; pm nhận (nợ nhẹ, ghi lại).
3.en: Skin all over your body can feel.
3.vi: Da khắp cơ thể em đều cảm nhận được.
> [CẦN KIỂM] Da cảm nhận được ở khắp cơ thể (độ nhạy khác nhau, đầu ngón tay nhạy nhất). Bài chỉ nói da người.
> K1–K16 (SK-162, 10/12): bậc **sửa tại chỗ** (trước: K10 q3 ("sense") và các câu thiếu `> dựa trên`; `kp_pic` ý 1, 3; `fact` ô Taste là lời dặn không phải điều thú vị về lưỡi; chữ "cheeks" ngoài danh sách; hint w1 nhắc "skull" đã bỏ ở bài 3; K5 chưa có câu trục) → nay 0/16 (tự soát, chưa chạy máy). K1: câu chính ô See "You see with your eyes." không từ mới. K3: bốn ô đầu là hình đúng bộ phận; ô Touch là ảnh bàn chân trần. K14: `sense` (nghe ở `fact` ô Touch "five senses", sau năm ô), `sour` nay chỉ ở `examples` (app không đọc) và ô tiếng Việt: máy có thể vẫn đếm, dev báo. "Sense" được tả bằng năm ô trước khi nêu tên (K3). `kp_pic` ý 1, 3 chưa đổi (chờ số dev A1). K13: giải thích q3 nhắc "five main senses" là điều học ở Ý chính, đạt. Không bump `version` (chỉ `fact`, hint, giải thích).
> Từ cụ thể tới trừu tượng: đếm và gọi tên các giác quan, ghép mỗi giác quan với một bộ phận nhìn thấy được, rồi ý "da phủ khắp người nên chỗ nào cũng cảm nhận được" (sửa misconception).

## Khởi động

> Hai câu DOK 1: w1 ôn bài trước (bộ phận bên trong, bộ não nằm trong đầu); w2 ôn bài 1 cách ba bài (con người là động vật có vú).

### w1
id: 35881e67-8160-406f-875c-e76626c57834
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: co-the-cua-em/bo-phan-ben-trong-co-the
> ôn bài bo-phan-ben-trong-co-the, ô Brain
prompt.en: Which part is inside your head?
prompt.vi: Bộ phận nào nằm trong đầu em?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Remember touching your head.
hint.vi: Em nhớ lại lúc em sờ lên đầu mình nhé.
explanation_correct.en: Yes! Your brain helps you think.
explanation_correct.vi: Đúng rồi! Bộ não giúp em suy nghĩ.
explanation_wrong.en: The answer is the brain. It is inside your head.
explanation_wrong.vi: Đáp án là bộ não. Bộ não nằm trong đầu em.
> "Trong đầu" (bộ não), không "trên đầu" (bảng Tên gọi). SK-162 (10/12): gợi ý trỏ tới `fact` mới ô Brain bài 3 ("Touch your head. Your brain is inside."), thay hint "skull" (đã bỏ ở bài 3); không nhắc việc "suy nghĩ" (câu chính của ô đó).

#### option w1_lungs
correct: false
feedback.en: Your lungs are inside your chest.
feedback.vi: Phổi nằm trong lồng ngực em.
label.en: lungs
label.vi: phổi
image.brief: Dùng lại hình `tray_lungs` ở bài `ho-hap/duong-di-cua-khong-khi`.
image.alt.en: Two lungs
image.alt.vi: Hai lá phổi

#### option w1_brain
correct: true
label.en: brain
label.vi: bộ não
image.brief: Dùng lại hình `q2_brain` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`.
image.alt.en: A brain
image.alt.vi: Bộ não

### w2
id: 1d6104bd-8a33-4fbf-a9e4-15d68e578cd3
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: co-the-cua-em/con-nguoi-cung-la-dong-vat
> ôn bài con-nguoi-cung-la-dong-vat, ô Mammals
prompt.en: A dog and a person are both mammals.
prompt.vi: Chó và con người đều là động vật có vú.
image.brief: Dùng lại hình `explore_pets` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): yellow dog lying porch Vietnam
image.alt.en: A dog lying on the floor
image.alt.vi: Chú chó nằm trên sàn nhà
answer: true
hint.en: Think about what puppies and babies drink.
hint.vi: Em nghĩ xem chó con và em bé uống gì nhé.
explanation_correct.en: Yes! People are animals, like dogs.
explanation_correct.vi: Đúng rồi! Con người cũng là động vật, như con chó.
explanation_wrong.en: This is true. Dogs and people are mammals.
explanation_wrong.vi: Câu này đúng. Chó và con người đều là động vật có vú.
feedback_false.en: A dog has fur, and you have hair.
feedback_false.vi: Chó có lông, còn em có tóc.
> Hai dấu hiệu của động vật có vú như bài 1 (bú sữa mẹ ở gợi ý, lông hoặc tóc ở phản hồi), không lặp ý nhau. Không "máu nóng", không "đẻ con".

## Học

> Câu hỏi trục: Which body part do we use for each sense? · Mỗi giác quan dùng bộ phận cơ thể nào?
> Năm ô, mỗi ô một giác quan (`_topic.md` mục Ô Học, Còn mở 3 đã chốt năm ô). Bốn ô đầu là hình vẽ bộ phận của Discoverer; ô Touch là ảnh bàn chân trần trên cỏ, cố ý không phải bàn tay, để sửa `touch_only_hands` ngay từ hình.
> Ô Taste có ví dụ dặn an toàn "chỉ nếm thứ người lớn đưa cho". Không bản đồ lưỡi, không "mũi giúp nếm", không dây thần kinh, không "tin gửi về não".
> SK-070 lô 2 (26/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Lời dặn an toàn bắt buộc ô Taste ("taste only what grown-ups give") nay là `fact` ô đó, nói bằng lý do (luật 5, Quyết định 22). Ý "da khắp cơ thể" (ví dụ một ô Touch; ý chính ba, câu q6 `touch_only_hands`) không đưa vào `fact`, để câu q6 (DOK 2) không thành nhớ lại: ảnh ô Touch là bàn chân trần (không phải bàn tay), câu chính nói "with your skin", gợi ý q6 trỏ ảnh đó. Câu q2 (hoa nhài) và q3 (trống trường) dựa vào câu chính và hình câu hỏi; ví dụ "jasmine flowers", "the school drum" không còn được đọc. Bảng hệ quả ở SK-070 mục "Content-editor lô 2".

### explore
id: b848ff5a-9977-4300-9254-425b04b7dce0
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_see
label.en: See
label.vi: Nhìn
color: cham
sentence.en: You see with your eyes.
sentence.vi: Em nhìn bằng mắt.
fact.en: Your eyes need light to see anything.
fact.vi: Mắt em cần có ánh sáng mới nhìn thấy được.
> Đã kiểm SK-111 (Royal Museums Greenwich, trang KS2 đã dẫn) Mắt nhìn thấy nhờ ánh sáng chiếu vào mắt; trong bóng tối hoàn toàn thì không thấy gì. Nguồn (đã mở 26/11): Royal Museums Greenwich, KS2 "How Do We See Things?" (PDF), https://www.rmg.co.uk/sites/default/files/KS2%20How%20Do%20We%20See%20Things.pdf ("We see things when light enters our eyes."); Oak National Academy, bài "Light enters our eyes" (khoa học tiểu học KS2), https://www.thenational.academy/teachers/programmes/science-primary-ks2/units/light-and-how-it-travels/lessons/light-enters-our-eyes ("We need light to see things." · "We see things when light enters the eye."; tester lô 2 đã mở, 200). Phụ: US National Eye Institute, "How the Eyes Work", https://www.nei.nih.gov/learn-about-eye-health/healthy-vision/how-eyes-work (đỡ một phần).
> Không trùng `fact` thẻ mắt (chớp mắt). Khớp gợi ý câu q1 ("Close this part and everything goes dark."). Hợp hình con mắt.
image.brief: Dùng lại hình `w1_eye` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`.
image.alt.en: An eye
image.alt.vi: Một con mắt
examples.1.en: see the colours of a rainbow
examples.1.vi: nhìn thấy màu cầu vồng
examples.2.en: see your friend wave hello
examples.2.vi: nhìn thấy bạn vẫy chào em
examples.3.en: look at a picture book
examples.3.vi: xem tranh trong sách

#### group explore_hear
label.en: Hear
label.vi: Nghe
color: vang_hoe
sentence.en: You hear with your ears.
sentence.vi: Em nghe bằng tai.
fact.en: Your ears help you keep your balance.
fact.vi: Đôi tai giúp em giữ thăng bằng.
> Đã kiểm SK-111 (KidsHealth, NIDCD) Phần tai trong giúp giữ thăng bằng. Nguồn (đã mở 26/11): KidsHealth (Nemours), "Your Ears", https://kidshealth.org/en/kids/ears.html ("It's their job to help you balance.", nói về ống bán khuyên ở tai trong); US National Institute on Deafness and Other Communication Disorders, "Balance Disorders", https://www.nidcd.nih.gov/health/balance-disorders ("The part of the ear that assists in balance is known as the vestibular system").
> Ý bất ngờ: tai không chỉ để nghe. Không chữ "tai trong" (khái niệm mới). Không trùng câu ví dụ từ `sense`. Câu q3 (tai nghe tiếng trống) vẫn dựa vào câu chính.
image.brief: Dùng lại hình `w1_ear` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`.
image.alt.en: An ear
image.alt.vi: Một cái tai
examples.1.en: the school drum
examples.1.vi: tiếng trống trường
examples.2.en: a rooster crowing
examples.2.vi: tiếng gà gáy
examples.3.en: rain on the roof
examples.3.vi: tiếng mưa trên mái nhà

#### group explore_smell
label.en: Smell
label.vi: Ngửi
color: gi_dong
sentence.en: You smell with your nose.
sentence.vi: Em ngửi bằng mũi.
fact.en: Smells travel through the air to your nose.
fact.vi: Mùi hương bay trong không khí tới mũi em.
> Đã kiểm SK-111 (KidsHealth, University of Washington) Mùi là những hạt rất nhỏ bay ra từ đồ vật, theo không khí vào mũi. Nguồn (đã mở 26/11): KidsHealth (Nemours), "Your Nose", https://kidshealth.org/en/kids/nose.html ("special receptors that are sensitive to odor molecules that travel through the air."); University of Washington, Neuroscience for Kids, "Smell", https://faculty.washington.edu/chudler/nosek.html ("The sense of smell … involves the detection and perception of chemicals floating in the air.").
> Không nói "mũi giúp nếm". Không trùng `fact` thẻ mũi bài 5. Hợp hình cái mũi.
image.brief: Dùng lại hình `tray_nose` ở bài `ho-hap/duong-di-cua-khong-khi`.
image.alt.en: A nose
image.alt.vi: Cái mũi
examples.1.en: jasmine flowers
examples.1.vi: mùi hoa nhài
examples.2.en: lemongrass
examples.2.vi: mùi sả
examples.3.en: the ground after rain
examples.3.vi: mùi đất sau cơn mưa
> [CẦN KIỂM] "Hoa nhài" (Bắc) hay "hoa lài" (Nam); phiên chính chốt giữ "hoa nhài".
> [CẦN KIỂM] Đất khô gặp mưa có mùi riêng, dễ nhận ra.

#### group explore_taste
label.en: Taste
label.vi: Nếm
color: nau_dat
sentence.en: You taste with your tongue.
sentence.vi: Em nếm bằng lưỡi.
fact.en: Your tongue helps you eat and talk.
fact.vi: Lưỡi giúp em ăn và nói.
> SK-162 (10/12): `fact` cũ "Ask a grown-up, because some things are unsafe." bỏ (lời dặn an toàn, không phải điều thú vị về lưỡi; G1 không làm bài an toàn). Lời dặn nếm đồ lạ còn ở `examples` ô này (app không đọc) và ô "Ask first" bài 6 (**lệch Luật 5, Quyết định 22 "lời dặn bắt buộc ở ô Taste": báo pm**). `fact` mới: kiến thức phổ thông, bé tự thấy. [Đã bỏ khỏi chữ bé nghe; dòng nguồn để lưu] Lời dặn an toàn: trẻ không tự nếm đồ lạ; nhiều thứ trong nhà (thuốc, hoá chất, quả lạ) trông như đồ ăn mà không an toàn. Nguồn (đã mở 26/11): KidsHealth (Nemours), "Preventing Poisonings", https://khpi.kidshealth.org/en/parent/2063.html ("Teach kids to never put anything but food in their mouths without permission from an adult."); Minnesota Poison Control System, "Lesson 4: We Ask First!" (PDF), https://training.mnpoison.org/wp-content/uploads/2025/02/MN-Lesson-4-We-Ask-First.pdf ("you should never touch or taste anything unless you ask a grown-up/adult first."). Đỡ đủ, nhưng là lời khuyên an toàn, không phải sự thật về tự nhiên (giữ có lý do, ticket mục "Chốt nguồn 26/11"). SK-111 giữ cờ: dòng an toàn, chờ người kiểm.
> Lời dặn an toàn bắt buộc của ô (trước là ví dụ ba "taste only what grown-ups give"), nói bằng lý do (luật 5, Quyết định 22); không khuôn "look, but never touch". Không nhắc thuốc, hoá chất trong chữ bé nghe. *Nếm và sờ* (bài 6) có ô "Ask first" nói lại bằng một lý do khác.
image.brief: Dùng lại hình `q1_tongue` ở bài `nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao`.
image.alt.en: A tongue
image.alt.vi: Cái lưỡi
examples.1.en: sweet sugar
examples.1.vi: đường ngọt
examples.2.en: sour lime
examples.2.vi: chanh chua
examples.3.en: taste only what grown-ups give
examples.3.vi: chỉ nếm thứ người lớn đưa cho em

#### group explore_touch
label.en: Touch
label.vi: Sờ
color: do_son
sentence.en: You feel things with your skin.
sentence.vi: Em cảm nhận mọi thứ bằng da.
fact.en: Eyes, ears, nose, tongue, skin: five senses.
fact.vi: Mắt, tai, mũi, lưỡi, da: năm giác quan.
> [Đã bỏ khỏi chữ bé nghe, SK-162: `fact` mồ hôi đã thay bằng "five senses"; nguồn để lưu] Đã kiểm SK-111 (MedlinePlus, KidsHealth) Da tiết mồ hôi, mồ hôi bay hơi làm cơ thể mát đi. Nguồn (đã mở 26/11): MedlinePlus (US National Library of Medicine), "Sweat", https://medlineplus.gov/sweat.html ("Sweating is how your body cools itself."); KidsHealth (Nemours), "Your Skin", https://kidshealth.org/en/kids/skin.html (da "helps control body temperature through sweating when we're hot.").
> Không nói "skin all over your body" (câu q6, DOK 2) và không nói "da lớn nhất" (tester 17/11 N5, chữ "organ" cấm của chủ đề). Không trùng `fact` thẻ da bài 6 ("from head to toe") và câu ví dụ từ `skin`. Không "nóng" như cảm giác chạm (câu nói cơ thể mát đi). Luật 7: ảnh bàn chân trần trên cỏ, không thấy mồ hôi.
image.brief: [ảnh] Đôi bàn chân trần của một bạn nhỏ đứng trên bãi cỏ xanh, chụp thấp từ một bên, chỉ thấy bàn chân, cổ chân và cỏ; không thấy mặt, không giày dép, không vết thương, không chữ; ảnh ngang có khoảng trống quanh bàn chân (dùng ở khung vuông ô Học, thẻ từ hai một, hình câu đúng sai bốn ba của bài 6 câu q5 và thẻ thưởng `skin_card` bài 6). Từ khoá tìm ảnh (EN): child bare feet grass
image.alt.en: Bare feet on the grass
image.alt.vi: Đôi bàn chân trần trên bãi cỏ
examples.1.en: skin covers all of your body
examples.1.vi: da bao phủ khắp cơ thể em
examples.2.en: feet feel a cool floor
examples.2.vi: bàn chân thấy nền gạch mát
examples.3.en: your face feels the wind
examples.3.vi: mặt em thấy gió thổi
> Hình gốc của cả chủ đề (bảng Hình dùng chung ở `_topic.md`): bài 6 dùng lại ở câu q5 và thẻ `skin_card`. Không "nóng" trong ví dụ sờ.
> Ô dùng `do_son` vì năm ô cần năm màu (`_topic.md` mục Ô Học); từ SK-071 Chơi không còn nhóm `limit`.

### new_words
id: 96656436-b2d4-433e-92ea-6a3506308f01
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: sense, tongue, skin

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): ba giỏ theo giác quan, "Hear" · "Nghe" (gà trống gáy, mưa trên mái nhà), "Taste" · "Nếm" (quả chanh, đường), "Smell" · "Ngửi" (hoa nhài). Năm thẻ, hai, hai, một. Thẻ sai không vào giỏ; xếp hết năm thẻ là xong.
> **Lấy lại ý chính hai (SK-072 làm yếu):** ba nhóm `required` cũ thành ba giỏ; mỗi thứ vào đúng giác quan của nó. Nhóm `limit` "Only see it" (cầu vồng, mây trắng) không phải ý chính, bỏ; ý "nhìn bằng mắt" có ở ô See và câu q1.
> Ảnh giỏ không lấy hình tai, mũi, lưỡi của ô Học: ba hình đó đã dùng ba chỗ trở lên trong bài (ô Học, câu q1, q3, q4, q5, từ `tongue`). Ảnh giỏ là một thứ của giác quan đó, khác mọi thẻ: trống trường (`explore_send` của *Não bộ và giác quan* bài ba) cho "Hear"; bát mì nước nóng (`explore_taste` cùng bài; ảnh gốc bát phở) cho "Taste"; bó sả tươi (ảnh gốc của bài này, thẻ cũ thành ảnh giỏ) cho "Smell". Hai ảnh Discoverer là ảnh ô Học, không phải món kệ (không mồ côi khi SK-079 đổi khay).
> Thứ tự giỏ: "Hear" trước (tiếng kêu khác hẳn mùi và vị); "Taste" thứ hai; "Smell" là giỏ cuối. Lý do: quả chanh cũng có mùi, nên nếu giỏ "Smell" mở trước giỏ "Taste", bé chạm quả chanh sẽ bị từ chối dù nghĩ có lý. Hoa nhài không nếm, nên bị từ chối ở giỏ "Taste" là đúng.
> Thẻ sả bỏ (thành ảnh giỏ; sả cũng nếm được trong món ăn). Nhãn thẻ chỉ còn tên vật ("Lime", "Jasmine"), không còn chữ "smell", "sour", "sweet": app chấm theo giỏ, nhãn không cần nói giác quan.

### tray
id: 04dd482a-d352-441f-addb-516087b3c836
type: sort_into_groups
version: 1
prompt.en: Put each one in its basket.
prompt.vi: Em xếp mỗi thứ vào đúng giỏ nhé.
messages.start.en: Hear it, taste it, or smell it?
messages.start.vi: Em nghe, nếm hay ngửi thứ này?
messages.done.en: Great! Each sense uses a body part.
messages.done.vi: Tuyệt! Mỗi giác quan dùng một bộ phận cơ thể.
> **E2 29/11 tối:** `messages.start.en` rút từ chín từ ("Do you hear it, taste it, or smell it?", cảnh báo `age_words_en`) còn sáu từ; VI giữ. Cần `tts` lại `messages.start.en`.
> `prompt` sáu từ, `start` sáu từ, `done` bảy từ EN. `done` là ý chính hai. Lời `balanced`, `has_limited` cũ bỏ (khay SK-072).

#### group tray_hear
label.en: Hear
label.vi: Nghe
color: vang_hoe
image.brief: Dùng lại hình `explore_send` ở bài `nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao`. Từ khoá tìm ảnh (EN): Vietnamese school drum wooden stand
image.alt.en: A school drum
image.alt.vi: Chiếc trống trường

#### group tray_taste
label.en: Taste
label.vi: Nếm
color: nau_dat
image.brief: Dùng lại hình `explore_taste` ở bài `nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao`. Từ khoá tìm ảnh (EN): pho bowl steaming Vietnamese noodle soup
image.alt.en: A hot bowl of noodle soup
image.alt.vi: Bát mì nước nóng
> version giữ 1 (SK-164): `alt` giỏ Taste đổi từ "A hot bowl of pho" · "Bát phở nóng" (G5; nhất quán với `ct/06`); chỉ đổi nhãn VoiceOver, không đổi điều hỏi, đáp án, lựa chọn, thẻ của khối `tray`.

#### group tray_smell
label.en: Smell
label.vi: Ngửi
color: gi_dong
image.brief: [ảnh] Một bó sả tươi (thân trắng xanh, lá dài) trên mặt bàn hay rổ tre, chụp gần, ảnh ngang; không người, không nhãn, không chữ. Từ khoá tìm ảnh (EN): lemongrass stalks bundle
image.alt.en: Fresh lemongrass
image.alt.vi: Bó sả tươi
> Ba tên giỏ là ba chữ của ô Học (See, Hear, Smell, Taste, Touch), cùng dạng, bé vừa gặp. Màu khớp ô Học cùng ý. Ảnh giỏ "Hear" là hình vẽ (trống trường), hai ảnh giỏ kia là ảnh chụp; kệ thẻ vẫn một loại hình (năm ảnh chụp). Nếu designer thấy lệch, phương án thay là ảnh chụp một cái trống hay cái chuông không chữ (ảnh thật miễn phí cho phép thương mại, không AI), báo content-editor.
#### item tray_rooster
label.en: Rooster crowing
label.vi: Gà trống gáy
group: tray_hear
image.brief: Dùng lại hình `w1` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`. Từ khoá tìm ảnh (EN): rooster crowing farm yard
image.alt.en: A rooster crowing
image.alt.vi: Con gà trống đang gáy
feedback.en: Listen! What sound does it make?
feedback.vi: Em lắng tai nhé! Nó kêu thế nào?

#### item tray_lime
label.en: Lime
label.vi: Quả chanh
group: tray_taste
image.brief: Dùng lại hình `q1` ở bài `nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao`. Từ khoá tìm ảnh (EN): lime cut in half wooden board
image.alt.en: A lime cut in half
image.alt.vi: Quả chanh cắt đôi
feedback.en: Think of eating it. Sour or sweet?
feedback.vi: Em nghĩ lúc ăn nó. Chua hay ngọt?
> Khoá `tray_lime` giữ: `cay-quanh-em/rau-qua-ta-an-la-phan-nao-cua-cay` câu w2 trỏ "Dùng lại hình `tray_lime` ở bài `co-the-cua-em/nam-giac-quan-cua-em`".

#### item tray_jasmine
label.en: Jasmine
label.vi: Hoa nhài
group: tray_smell
image.brief: Dùng lại hình `w2` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`. Từ khoá tìm ảnh (EN): jasmine flowers white close up
image.alt.en: White jasmine flowers
image.alt.vi: Những bông hoa nhài trắng
feedback.en: Bring it near your nose. Nice?
feedback.vi: Em đưa lại gần mũi. Thơm không?

#### item tray_sugar
label.en: Sugar
label.vi: Đường
group: tray_taste
image.brief: [ảnh] Một bát nhỏ đựng đường cát trắng, có chiếc thìa, chụp gần chếch từ trên, nền trơn; không bao bì, không nhãn, không chữ; ảnh ngang có khoảng trống quanh bát (dùng ở khung vuông kệ Chơi, thẻ ba lựa chọn năm hai và hình câu đúng sai bốn ba ở bài 6). Từ khoá tìm ảnh (EN): white sugar bowl spoon
image.alt.en: A bowl of sugar
image.alt.vi: Bát đường
feedback.en: Think of a spoonful. How is it?
feedback.vi: Em nghĩ tới một thìa đầy. Vị thế nào nhỉ?
> Hình gốc của cả chủ đề: bài 6 dùng lại ở câu q1 (`q1_sugar`) và q2. Giữ là thẻ, khoá không đổi. Kệ này không có muối (bát đường và bát muối trông giống nhau).

#### item tray_rain
label.en: Rain on the roof
label.vi: Mưa trên mái nhà
group: tray_hear
image.brief: Dùng lại hình `tray_rain_roof` ở bài `nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao`. Từ khoá tìm ảnh (EN): rain on corrugated metal roof close up
image.alt.en: Rain on a roof
image.alt.vi: Mưa rơi trên mái nhà
feedback.en: Close your eyes and listen. What falls?
feedback.vi: Em nhắm mắt lại, lắng tai. Cái gì đang rơi?
> `feedback` sáu tới bảy từ EN, gợi bé nghĩ tới việc làm (lắng tai, ăn, đưa lại gần mũi, nhắm mắt), không chứa chữ của tên giỏ đúng ở EN lẫn VI ("hear", "nghe"; "taste", "nếm"; "smell", "ngửi"). Thẻ bé có thể chạm sai: chanh, đường, hoa nhài khi giỏ "Hear" mở; hoa nhài khi giỏ "Taste" mở. Hai thẻ giỏ đầu không bao giờ sai ở chế độ từng giỏ một.
> Bỏ thẻ `tray_rainbow` (trỏ `q1_rainbow` của bài năm; không chỗ nào trỏ khoá này của bài này), `tray_clouds` (dùng lại `q2` của *Hô hấp*, `alt` riêng). Thẻ `tray_lemongrass` thành ảnh giỏ `tray_smell` (brief gốc chuyển theo; không chỗ nào trỏ `tray_lemongrass`). Đã grep cả `content/`.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q3, q4; ba lựa chọn), `true_false` (q2 Đúng, q6 Sai), `order_sequence` (q5, ba thẻ).
> Hình câu `single_choice` và `order_sequence` là hàng rào tre trung tính (app Explorer ẩn hình câu hỏi khi mọi lựa chọn có hình). Câu nào cũng tự đủ nghĩa khi chỉ nghe.
> Mọi lựa chọn và thẻ là hình vẽ bộ phận cùng bộ của Discoverer (mắt, tai, mũi, lưỡi, bàn tay): một câu một loại hình.

### q1
id: f6781fd0-07b4-4c6a-a7b7-50e8de9c0e54
format: single_choice
version: 1
dok: 1
> dựa trên ô See (câu chính "You see with your eyes.")
prompt.en: Which part do you see with?
prompt.vi: Em nhìn bằng bộ phận nào?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Close this part and everything goes dark.
hint.vi: Em nhắm bộ phận này lại thì mọi thứ tối đen.
explanation_correct.en: Yes! Your eyes see colours and shapes.
explanation_correct.vi: Đúng rồi! Mắt giúp em thấy màu sắc và hình dạng.
explanation_wrong.en: The answer is the eye. You see with eyes.
explanation_wrong.vi: Đáp án là mắt. Em nhìn bằng mắt.
> DOK 1: nhớ lại câu chính ô "See". Gợi ý là một trải nghiệm quen (nhắm mắt), không trỏ tới ô Học.

#### option q1_ear
correct: false
feedback.en: Your ears hear the school drum.
feedback.vi: Tai giúp em nghe tiếng trống trường.
label.en: ear
label.vi: tai
image.brief: Dùng lại hình `w1_ear` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`.
image.alt.en: An ear
image.alt.vi: Một cái tai

#### option q1_eye
correct: true
label.en: eye
label.vi: mắt
image.brief: Dùng lại hình `w1_eye` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`.
image.alt.en: An eye
image.alt.vi: Một con mắt

#### option q1_nose
correct: false
feedback.en: Your nose smells jasmine flowers.
feedback.vi: Mũi giúp em ngửi mùi hoa nhài.
label.en: nose
label.vi: mũi
image.brief: Dùng lại hình `tray_nose` ở bài `ho-hap/duong-di-cua-khong-khi`.
image.alt.en: A nose
image.alt.vi: Cái mũi

### q2
id: ca539652-4f12-44de-aff6-8beb88c76416
format: true_false
version: 1
dok: 1
> dựa trên ô Smell (câu chính "You smell with your nose.")
prompt.en: You smell flowers with your nose.
prompt.vi: Em ngửi mùi hoa bằng mũi.
image.brief: Dùng lại hình `w2` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`. Từ khoá tìm ảnh (EN): jasmine flowers white close up
image.alt.en: White jasmine flowers
image.alt.vi: Những bông hoa nhài trắng
answer: true
hint.en: Think of walking past a jasmine bush.
hint.vi: Em nghĩ tới lúc đi ngang khóm hoa nhài nhé.
explanation_correct.en: Yes! Your nose smells lemongrass, too.
explanation_correct.vi: Đúng rồi! Mũi em cũng ngửi được mùi sả.
explanation_wrong.en: This is true. Your nose smells flowers.
explanation_wrong.vi: Câu này đúng. Em ngửi mùi hoa bằng mũi.
feedback_false.en: Jasmine flowers smell nice to your nose.
feedback_false.vi: Hoa nhài toả mùi thơm, mũi em ngửi thấy.
> DOK 1: nhớ lại câu chính và ví dụ "jasmine flowers" của ô "Smell" (từ SK-070 lô 2 ví dụ không còn được đọc; câu chính "You smell with your nose." đủ cho câu này). Hình là đúng vật được nói tới (hoa nhài), không có mũi hay người.

### q3
id: 0233cd62-8f6f-448c-96e3-50ee06f1e25b
format: single_choice
version: 1
dok: 1
> dựa trên ô Touch (`fact` "Eyes, ears, nose, tongue, skin: five senses."), năm ô Học
prompt.en: Which one is one of your senses?
prompt.vi: Đâu là một giác quan của em?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Remember the five pictures you tapped.
hint.vi: Em nhớ lại năm hình vừa chạm nhé.
explanation_correct.en: Yes! Hearing is one of five main senses.
explanation_correct.vi: Đúng rồi! Nghe là một trong năm giác quan chính.
explanation_wrong.en: The answer is hear. You hear with your ears.
explanation_wrong.vi: Đáp án là nghe. Em nghe bằng tai.
> **E2 29/11 tối (SK-082 danh sách Quiz Explorer, #6 4·q3):** câu cũ "Which part hears the school drum?" (ý 4.2, đã hỏi năm lần) thay bằng câu hỏi ý chính một (4.1, chưa hỏi), có từ `core` "sense". Cùng ô, cùng SC, cùng DOK 1; `## Lộ trình` chỉ khoá câu 5 (OS) và câu 6. Câu thay, giữ `id` cũ của ô (gắn lại 29/11 đêm), cần `tts` `prompt`, `hint`, giải thích, nhãn và `feedback` ba lựa chọn.
> DOK 1: nhớ lại năm ô Học (mỗi ô một giác quan, tên ô là động từ "See", "Hear"…). Nhãn lựa chọn là việc làm, như tên ô; hình là bộ phận làm việc đó, cùng bộ hình vẽ. Suy nghĩ (bộ não, bài 3) và co duỗi (đầu gối, bài 2) là việc của cơ thể nhưng không phải giác quan. Đáp án đúng vẫn ở chỗ ba trong file.

#### option q3_think
correct: false
feedback.en: Your brain helps you think.
feedback.vi: Bộ não giúp em suy nghĩ.
label.en: think
label.vi: suy nghĩ
image.brief: Dùng lại hình `q2_brain` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`.
image.alt.en: A brain
image.alt.vi: Bộ não

#### option q3_bend
correct: false
feedback.en: Your knees help you bend your legs.
feedback.vi: Đầu gối giúp em co chân.
label.en: bend
label.vi: co duỗi
image.brief: Dùng lại hình `tray_knee` ở bài `co-the-cua-em/bo-phan-ben-ngoai-co-the`.
image.alt.en: A knee
image.alt.vi: Đầu gối

#### option q3_hear
correct: true
label.en: hear
label.vi: nghe
image.brief: Dùng lại hình `w1_ear` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`.
image.alt.en: An ear
image.alt.vi: Một cái tai

### q4
id: 9cdbc0f0-c9cf-49e2-ab54-6e49107bafde
format: single_choice
version: 1
dok: 2
> dựa trên ô Taste (câu chính "You taste with your tongue.")
prompt.en: Which part tells you a mango is sweet?
prompt.vi: Bộ phận nào cho em biết xoài có vị ngọt?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of sweet sugar in your mouth.
hint.vi: Em nghĩ tới lúc đường ngọt ở trong miệng nhé.
explanation_correct.en: Yes! Your tongue tastes sweet and sour.
explanation_correct.vi: Đúng rồi! Lưỡi nếm được vị ngọt và vị chua.
explanation_wrong.en: The answer is the tongue. It tastes food.
explanation_wrong.vi: Đáp án là lưỡi. Lưỡi nếm vị thức ăn.
> DOK 2: xoài không có trong ví dụ ô "Taste"; bé áp ý "lưỡi nếm vị" vào một quả mới. Mắt là bẫy (xoài vàng trông chín, nhưng vị ngọt do lưỡi nếm); bàn tay là bẫy thứ hai (cầm quả xoài). Không đặt mũi làm lựa chọn (tránh chạm `taste_only_tongue` của Discoverer).
> Câu hỏi về xoài do người lớn đưa cho; không rủ bé tự nếm.

#### option q4_tongue
correct: true
label.en: tongue
label.vi: lưỡi
image.brief: Dùng lại hình `q1_tongue` ở bài `nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao`.
image.alt.en: A tongue
image.alt.vi: Cái lưỡi

#### option q4_eye
correct: false
feedback.en: Your eyes see the mango is yellow.
feedback.vi: Mắt chỉ thấy quả xoài màu vàng.
label.en: eye
label.vi: mắt
image.brief: Dùng lại hình `w1_eye` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`.
image.alt.en: An eye
image.alt.vi: Một con mắt

#### option q4_hand
correct: false
feedback.en: Your hand feels how big it is.
feedback.vi: Bàn tay cảm nhận quả xoài to hay nhỏ.
label.en: hand
label.vi: bàn tay
image.brief: Dùng lại hình `q5_hand` ở bài `nao-bo-va-giac-quan/day-than-kinh-truyen-tin`.
image.alt.en: A hand
image.alt.vi: Một bàn tay

### q5
id: 66b9ffe3-2123-4c61-9174-12391c7432b1
format: order_sequence
version: 1
dok: 2
> dựa trên ô See, ô Smell, ô Taste (tên ba bộ phận); chỗ trên đầu bé tự biết, không ô nào dạy (nợ nhẹ, ghi Thảo luận)
prompt.en: Order from top to bottom on your head.
prompt.vi: Xếp từ trên xuống dưới trên đầu em.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
answer: q5_eye, q5_nose, q5_tongue
hint.en: Think where your eyes are.
hint.vi: Em nghĩ xem mắt nằm ở đâu trên đầu nhé.
explanation_correct.en: Yes! Your eyes sit above your nose.
explanation_correct.vi: Đúng rồi! Mắt nằm phía trên mũi em.
explanation_wrong.en: The order is eye, nose, then tongue.
explanation_wrong.vi: Thứ tự là mắt, mũi, rồi lưỡi.
> DOK 2: xếp ba bộ phận giác quan theo chỗ trên đầu (nói "trên đầu", không "trên khuôn mặt", vì lưỡi nằm trong miệng; tester 17/11 mục N2). Không đặt tai (ngang mắt), để chỉ một thứ tự đúng. Gợi ý chỉ nhắc một đầu dải (mắt), không gọi tên cả ba. Thẻ trong file không theo thứ tự đúng.
> [CẦN KIỂM] Trên đầu, mắt ở trên mũi, mũi ở trên miệng.

#### item q5_tongue
label.en: tongue
label.vi: lưỡi
image.brief: Dùng lại hình `q1_tongue` ở bài `nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao`.
image.alt.en: A tongue
image.alt.vi: Cái lưỡi

#### item q5_eye
label.en: eye
label.vi: mắt
image.brief: Dùng lại hình `w1_eye` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`.
image.alt.en: An eye
image.alt.vi: Một con mắt

#### item q5_nose
label.en: nose
label.vi: mũi
image.brief: Dùng lại hình `tray_nose` ở bài `ho-hap/duong-di-cua-khong-khi`.
image.alt.en: A nose
image.alt.vi: Cái mũi

### q6
id: b56bdd5a-d565-4e98-b6e7-f7d25a6be47c
format: true_false
version: 1
dok: 2
misconception: touch_only_hands
> dựa trên ô Touch (câu chính "You feel things with your skin.", ảnh bàn chân trần)
prompt.en: Only the skin on your hands can feel.
prompt.vi: Chỉ có da ở bàn tay mới cảm nhận được.
image.brief: Dùng lại hình `q5_hand` ở bài `nao-bo-va-giac-quan/day-than-kinh-truyen-tin`.
image.alt.en: A hand
image.alt.vi: Một bàn tay
answer: false
hint.en: Think about bare feet on the grass.
hint.vi: Em nghĩ tới đôi bàn chân trần trên bãi cỏ nhé.
explanation_correct.en: Skin all over your body can feel.
explanation_correct.vi: Da khắp cơ thể em đều cảm nhận được.
explanation_wrong.en: This is false. Your feet and face feel, too.
explanation_wrong.vi: Câu này sai. Bàn chân và mặt em cũng cảm nhận được.
feedback_true.en: Your face feels the wind, too.
feedback_true.vi: Mặt em cũng thấy gió thổi.
> Câu misconception (`touch_only_hands`), bằng hình, DOK 2: bé còn nghĩ "chỉ sờ bằng bàn tay" sẽ chạm Đúng. Bé áp ý chính ba và ô "Touch" (bàn chân, má) để bác câu nói. Từ SK-070 lô 2 ví dụ ô "Touch" không còn được đọc và cố ý không đưa vào `fact` (bài học lô 1 mục 6): bé dựa vào ảnh bàn chân trần và câu chính "with your skin" (app không đọc câu ví dụ từ vựng; tester lô 2 Nên sửa 1). Câu chỉ kiểm một việc: ngoài bàn tay, chỗ khác trên cơ thể có cảm nhận được không.
> Hình là bàn tay xoè (đúng vật được nói tới), không làm bằng chứng cho phía nào. Gợi ý trỏ tới ảnh ô "Touch" (bằng chứng); phản hồi nói một chỗ khác (má), không lặp ý gợi ý.
> `explanation_correct` đứng một mình cho thẻ "Ý sai → Ý đúng": "Only the skin on your hands can feel." → "Skin all over your body can feel.".
> **E2 29/11 tối (SK-082 danh sách Quiz Explorer, #6 4·q6):** giữ ý 4.3, key `touch_only_hands`, format, DOK và đáp án Sai; `prompt` thêm từ `core` "skin" (trước "Only your hands can feel things.", từ "skin" chưa có trong Quiz). Câu vẫn là câu khẳng định, tám từ EN. Cần `tts` lại `prompt.en`, `prompt.vi` (id giữ: cùng câu, chỉ đổi chữ). Câu q5 `order_sequence` (vị trí mắt, mũi, lưỡi; không gắn ý chính) giữ là OS cũ, ngoại lệ đã ghi ở SK-082.

## Từ vựng

### sense
id: 70bc14f0-9aac-43f3-bc5a-1e16b2c7decb
tier: core
term.en: sense
term.vi: giác quan
example.en: Seeing is one of your senses.
example.vi: Nhìn là một giác quan của em.
image.brief: Dùng lại hình `explore_five` ở bài `nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao`.
image.alt.en: An eye, ear, nose, tongue and hand
image.alt.vi: Mắt, tai, mũi, lưỡi và bàn tay

### tongue
id: 4ddf5954-4ccc-4266-974a-f335fb48f157
tier: core
term.en: tongue
term.vi: lưỡi
example.en: Your tongue is inside your mouth.
example.vi: Lưỡi nằm trong miệng em.
image.brief: Dùng lại hình `q1_tongue` ở bài `nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao`.
image.alt.en: A tongue
image.alt.vi: Cái lưỡi

### skin
id: 12a168d4-68ce-4caf-8850-398075c4c55f
tier: core
term.en: skin
term.vi: da
example.en: Your skin feels the soft wind.
example.vi: Da em cảm nhận làn gió nhẹ.
image.brief: Dùng lại hình `explore_touch`. Từ khoá tìm ảnh (EN): child bare feet grass
image.alt.en: Bare feet on the grass
image.alt.vi: Đôi bàn chân trần trên bãi cỏ

### feel
id: 7f1688ce-2c9a-412d-a3a2-aa3eaed1f6ad
tier: extra
term.en: feel
term.vi: cảm nhận
example.en: Your hands feel the cool water.
example.vi: Đôi bàn tay em thấy nước mát.
image.brief: Dùng lại hình `tray_water` ở bài `nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao`. Từ khoá tìm ảnh (EN): hands under running water close up
image.alt.en: Hands under running water
image.alt.vi: Đôi tay hứng dòng nước
> `alt.vi` chép đúng gốc ("Đôi tay"); bảng Tên gọi muốn "bàn tay" thay "tay" đứng một mình. Nếu phiên chính đồng ý, đổi `alt.vi` thành "Đôi bàn tay hứng dòng nước" ở đây và thêm vào bảng "alt riêng" của `_topic.md`.

## Thưởng

### eyes_card
id: 2035d345-e3df-4356-b621-137ca4c58933
set: body
rarity: common
name.en: Eyes
name.vi: Đôi mắt
tag.en: See colours and shapes
tag.vi: Nhìn màu sắc và hình dạng
fact.en: Blinking keeps your eyes clean and wet.
fact.vi: Chớp mắt giúp mắt em sạch và ẩm.
> [CẦN KIỂM] Chớp mắt dàn nước mắt, làm sạch và giữ ẩm mắt.
image.brief: Dùng lại hình `w1_eye` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`.
image.alt.en: An eye
image.alt.vi: Một con mắt
> Bộ `set: body` của Discoverer *Não bộ và giác quan* (Brain, Nerves, Tongue, Helmet); thẻ Eyes chưa có.

## Ghi chú cho hoạ sĩ

- **Ảnh mới (ba):** `explore_touch` (đôi bàn chân trần trẻ em trên cỏ, không mặt, không giày dép, không vết thương), `tray_sugar` (bát đường cát trắng có thìa, không bao bì), `tray_lemongrass` (bó sả tươi). `explore_touch` và `tray_sugar` là hình gốc của cả chủ đề (bài 6 dùng lại): giữ đúng key.
- **Hình vẽ mới:** không có.
- **Hình dùng lại:**
  - *Não bộ và giác quan* bài 1 `nao-dieu-khien-co-the`: `w1_eye` (ô See, q1, q3, q4, q5, thẻ), `w1_ear` (ô Hear, q1, q3), `q2_brain` (w1), `w1` gà trống (kệ), `w2` hoa nhài (q2, kệ).
  - *Não bộ và giác quan* bài 2 `day-than-kinh-truyen-tin`: `q5_hand` (q4, q6).
  - *Não bộ và giác quan* bài 3 `giac-quan-gui-tin-ve-nao`: `q1_tongue` (ô Taste, q3, q4, q5, từ `tongue`), `explore_five` (từ `sense`), `q1` chanh (kệ), `tray_rainbow` (kệ), `tray_rain_roof` (kệ), `tray_water` (từ `feel`).
  - *Hô hấp*: `tray_nose`, `tray_lungs` ở bài `duong-di-cua-khong-khi` (ô Smell, q1, q5, w1); `q2` ở bài `giu-phoi-khoe` (kệ, mây trắng, `alt` riêng).
  - *Gọi tên và nhóm động vật* bài 1: `w1` hàng rào tre (hình câu w1, q1, q3, q4, q5), `explore_pets` (w2).
- **Crop riêng:** `tray_clouds` vuông chỉ trời và mây (bỏ ngọn cây). Hình vẽ bộ phận của Discoverer (1024×768 nền kem) dùng ở thẻ ba lựa chọn năm hai, thẻ hai lựa chọn mười bảy mười và thẻ từ hai một: làm mục riêng đệm nền kem hai bên, không cắt mất bộ phận. `q5_hand` dùng cả ở hình câu đúng sai bốn ba (q6). `explore_touch` dùng ở khung vuông, thẻ từ hai một, và bài 6 ở khung bốn ba.
- **Một câu một loại hình:** q1, q3, q4, q5 toàn hình vẽ bộ phận; kệ Chơi toàn ảnh chụp.
- **Màu:** Học: See `cham`, Hear `vang_hoe`, Smell `gi_dong`, Taste `nau_dat`, Touch `do_son`. Chơi (giỏ, SK-071): Nghe `vang_hoe`, Nếm `nau_dat`, Ngửi `gi_dong` (khớp ô Học).
- **Chơi từ SK-071 bước 2 (29/11, nháp AI):** ba giỏ. "Hear" là hình vẽ trống trường `explore_send`, "Taste" là ảnh bát phở `explore_taste` (cả hai ô Học của *Não bộ và giác quan* bài ba), "Smell" là ảnh bó sả (ảnh gốc bài này, thẻ cũ thành ảnh giỏ). Thẻ: gà trống gáy, mưa trên mái nhà; quả chanh, đường; hoa nhài (năm ảnh chụp). Bỏ thẻ cầu vồng, mây trắng (cùng `crop` riêng của mây). Không cần ảnh mới. Mục chọn ảnh (designer): `tray.tray_lemongrass` → `tray.tray_smell` (cùng ảnh, crop vuông); thêm `tray.tray_hear` (`same_as` `explore_send`), `tray.tray_taste` (`same_as` `explore_taste`) của `nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao`, crop vuông; bỏ `tray.tray_rainbow`, `tray.tray_clouds` nếu không còn chỗ trỏ. Giữ `tray.tray_lime` (bài khác trỏ) và `tray.tray_sugar` (hình gốc). Ảnh phở: bát phở không đũa, thìa có chữ (brief gốc).
- **Số chỗ dùng mỗi ảnh (luật 7, sau SK-071; chốt sau `images check`):** `explore_send`, `explore_taste`, bó sả, `q1` chanh, `tray_sugar`, `w1` gà trống, `tray_rain_roof` mỗi ảnh một chỗ; `w2` hoa nhài (thẻ, q2) hai; `q1_rainbow` không còn dùng ở bài này. Ảnh tai, mũi, lưỡi không thêm chỗ (đã ba chỗ trở lên từ trước, SK-077).

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` năm nhóm + `word_list` (sense, tongue, skin). Chơi `sort_into_groups` (SK-071 bước 2, từng giỏ một): ba giỏ (`tray_hear`, `tray_taste`, `tray_smell`, theo thứ tự mở), năm thẻ (hai, hai, một), không món bẫy. Khởi động `single_choice` (w1, hai lựa chọn), `true_false` (w2 Đúng). Quiz `single_choice` (q1, q3, q4; ba lựa chọn), `true_false` (q2 Đúng, q6 Sai), `order_sequence` (q5, ba thẻ). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`touch_only_hands`). Không có `labels` ở câu `true_false`.
- **Thứ tự trong file** (app xáo, SK-047): w1 đáp án chỗ hai, q1 chỗ hai, q3 chỗ ba, q4 chỗ một. `order_sequence` q5 đúng: `q5_eye`, `q5_nose`, `q5_tongue` (thẻ trong file: lưỡi, mắt, mũi).
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** giỏ "Hear" mở trước. Chạm Quả chanh → thẻ lắc, về kệ, đọc "Think of eating it. Sour or sweet?". Chạm Gà trống gáy, Mưa trên mái nhà → giỏ đóng, giỏ "Taste" mở. Chạm Hoa nhài → về kệ, đọc "Bring it near your nose. Nice?". Chạm Quả chanh, Đường → giỏ đóng, giỏ "Smell" mở. Chạm Hoa nhài → `messages.done` "Great! Each sense uses a body part.", mũi tên sang Quiz.
- **Khởi động trỏ bài khác:** w1 → `co-the-cua-em/bo-phan-ben-trong-co-the`, w2 → `co-the-cua-em/con-nguoi-cung-la-dong-vat` (hai bài cùng chủ đề, do biên tập viên khác viết song song; chạy `ids` cho bài 1 đến 3 trước bài này).
- **Từ EN có thể ngoài Starters/Movers:** sense, senses, tongue, skin, lemongrass, jasmine, rooster, crowing, skull, lungs, brain, mammals, puppies, cheeks, bush, blinking. Nghe thử giọng EN đọc "tongue", "lemongrass", "jasmine"; VI "lưỡi", "mùi sả".
