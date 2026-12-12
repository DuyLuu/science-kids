---
id: 02609387-ad90-4c33-a39e-4928ea7fde5c
topic: khung-long
slug: hoa-thach-ke-chuyen-khung-long
order: 3
stage: core
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: What fossils tell us about dinosaurs
vi: Hoá thạch kể chuyện khủng long
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-032, ngày 9/11/2026. Bài ba sau khi Duy đổi chỗ bài ba và bài bốn (9/11): bài này là bài `core` về hoá thạch, bài bốn là bài vận dụng. Đã sửa theo rà chữ tester 9/11 (ticket SK-032, mục "Sửa theo rà chữ").

## Mục tiêu
en: I can say how a fossil forms.
vi: Em kể được hoá thạch hình thành ra sao.

## Ý chính
1.en: Very old bones and teeth are found in rock. We call them fossils.
1.vi: Xương và răng rất xưa được tìm thấy trong đá. Ta gọi chúng là hoá thạch.
2.en: Over millions of years, buried bones slowly turn to rock.
2.vi: Qua hàng triệu năm, xương bị vùi trong bùn cát dần hoá thành đá.
3.en: Scientists study fossils to learn about dinosaurs.
3.vi: Các nhà khoa học nghiên cứu hoá thạch để tìm hiểu về khủng long.
> SK-134 (08/12): ý một viết lại (trước: "Fossils are bones, teeth, eggs and footprints from long ago."): tả trước ("very old bones and teeth are found in rock"), tên sau ("We call them fossils", K3, K8; che "fossils" thì vẫn còn một điều bé hiểu). Trứng và dấu chân chuyển sang ô Dấu chân và trứng (ý một ghép ô Xương và răng, như `KeyPointPicturesTests` [1, 3, 4]). Ý hai, ý ba giữ nguyên.
> Ý một nói "từ thời xa xưa", ý hai nói "hoá thành đá". Bé cần cả hai điều kiện: một khúc xương chỉ cũ thôi thì chưa phải hoá thạch (`fossil_is_old_bone`, câu q6).
> Chủ đề này đứng trước *Đá và đất*, nên bài tự giới thiệu ý nền về đá: bùn cát phủ lên xương, rồi cả xương lẫn bùn dần hoá thành đá (ô Học thứ ba). Không dùng tên "đá trầm tích", không nói khuôn, bản đúc, chất khoáng (để dành *Đá và đất*, mục "Để dành cho chủ đề khác" ở `_topic.md`). Không dạy tiến hoá.
> Chữ "hoá thạch" là từ Hán Việt, nghĩa đen là "hoá thành đá". Phụ đề tiếng Việt nhắc "hoá thành đá" ở ý hai, phần Chơi, câu q1 và câu q6 để bé nghe ra nghĩa của chính tên gọi.
> K1–K16 (SK-134, 08/12): bậc dựng lại theo luật 6 (tự chấm trước: trượt 7 tiêu chí nặng K1, K3, K4, K5, K8, K10, K14); làm ở mức viết lại chữ Học, ý chính một, giải thích và gợi ý Quiz, bỏ một từ vựng (`palaeontologist`); giữ Chơi, ảnh, đáp án, lựa chọn, thứ tự ô; trước trượt 12/16 (K1, K2, K3, K4, K5, K8, K10, K12, K13, K14, K15, K16; chưa có số máy) → sau 0/16. K14 tay = 3 (fossil, skeleton, footprint); `museum` là từ quen, tên khủng long có hình (T. rex, Triceratops) là tên riêng. K4: ô Hình thành không có so sánh an toàn (có dòng `>` ghi lý do), "cứng và nặng như hòn đá" (ô Xương và răng) và mốc "nhiều ngày hơn em đếm được" thay cho số. K8: ý một tả trước, "We call them fossils" sau (kiểu bản đạt của lô D1); ý hai, ba không thuật ngữ mới. K10: q1 ← ô Hình thành; q2 ← ô cuối ví dụ hai (bảo tàng); q3 ← ô Hình thành ví dụ một; q4 ← ô Xương và răng, ô Dấu chân và trứng; q5 ← ô Hình thành ví dụ một ("giữ cho xương an toàn"); q6 ← ô Hình thành. K13: mọi giải thích có "vì/nên", cũ-mới hoặc so sánh, không chép câu chính. K16: "millions of years" duy nhất một lần ở ô Hình thành, có mốc "nhiều ngày hơn em có thể đếm" nối với bài một; các ô khác không có số.
> Tự chấm vòng 2 (08/12): K13 q2 ("Museums keep fossils safe, so everyone can see them.") và q5 ("Mud soon covers it, so it may turn to rock.") nay có "so" nối lý do, không chép ví dụ ô nữa. Không đổi đáp án, lựa chọn; `version` giữ.
> Ghép ý chính (đếm tay, nhãn + câu chính của ô; Test `KeyPointPicturesTests` [1, 3, 4]): ý 1 ↔ ô Bones and teeth (năm từ chung: old, bone, tooth, find, rock); ô Footprints and eggs chỉ một (fossil); ý 2 ↔ ô How fossils form (câu giống hệt, bảy từ); ý 3 ↔ ô Where pictures come from (năm: scientist, study, fossil, learn, dinosaur).

## Khởi động

> Hai câu ôn bài hai (bài trước, khoảng một ngày), một câu ôn bài một (cách hai bài, để giãn cách), đúng bảng Khởi động ở `_topic.md`. Rà chéo 9/11 đã đối chiếu với hai bài thật: bài hai dạy thằn lằn bay, bò sát biển không phải khủng long (ý ba, câu q6) và có loài nhỏ cỡ con gà (ý một, phần Chơi); bài một dạy ếch đã có từ thời khủng long, voi ma mút và con trâu có muộn hơn nhiều (phần Chơi, câu q3). Hình của ba câu dùng lại hình bài một, bài hai.
> w1 ôn ý ba bài hai (thằn lằn bay, bò sát biển không phải khủng long). w2 ôn ý một bài hai (có loài khủng long nhỏ cỡ con gà), đáp án Đúng theo bảng Đáp án Đúng/Sai. w3 ôn bài một: ếch đã có từ thời khủng long (điều bất ngờ ở phần Chơi bài một), voi ma mút và con trâu có muộn hơn nhiều (nhóm `limit` bài một).
> Vì sao ôn mấy ý này: bài này nói "hoá thạch khủng long" và "hàng triệu năm", nên bé cần nhớ khủng long là gì (bài hai) và thời khủng long xa tới đâu (bài một).

### w1
id: e49d1650-e2de-4b51-b2b7-bf5763afc653
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: khung-long/khung-long-la-gi
prompt.en: Which one was a dinosaur?
prompt.vi: Con nào là khủng long?
image.brief: [ảnh] Bờ biển ngày nay lúc hoàng hôn (Oregon, Mỹ): một hòn đảo phủ cây, mặt biển và bầu trời rộng; không có dương xỉ, vạn tuế như brief đầu; không có con vật, không có người, không có chữ. Cảnh có cả đất, trời, biển để bé tự nghĩ con nào sống ở đâu, nhưng không lộ đáp án. Ảnh chụp thay tranh bờ biển thời khủng long (chưa có tranh hợp giấy phép). Từ khoá tìm ảnh (EN): coast island sea sky sunset
image.alt.en: Land, sea and sky
image.alt.vi: Đất liền, biển và bầu trời
hint.en: Look at each one. How did it move around?
hint.vi: Em nhìn từng con nhé. Con đó di chuyển bằng cách nào?
explanation_correct.en: Its legs stood under it, so it walked on land.
explanation_correct.vi: Chân nó thẳng dưới thân, nên nó đi trên cạn.
explanation_wrong.en: One flew and one swam. Dinosaurs walked on land.
explanation_wrong.vi: Một con bay, một con bơi. Khủng long đi trên cạn.
> Câu phân loại (luật rà chéo 9/11, `_topic.md` mục "Khi soạn năm bài"): nhãn và `alt` của ba lựa chọn tả cách di chuyển, không ghi tên. Bản trước để nhãn "khủng long ba sừng", nên phụ đề tiếng Việt tự nói đáp án. Nhãn "walked on strong legs" lấy từ giải thích của câu q2 bài hai ("Dinosaurs walked on strong legs."). Giải thích sau khi bé chọn vẫn gọi tên ba con vật.
> Rà chữ tester 9/11 (N2): gợi ý cũ "Khủng long là bò sát sống trên cạn. Em nhìn chân của từng con nhé." nhắc đúng tiêu chí của nhãn đáp án ("đi bằng những đôi chân khoẻ"). Gợi ý mới chỉ cách nghĩ: nhìn từng con, tự hỏi con đó di chuyển ra sao; bé phải tự nhớ khủng long sống ở đâu (bài hai). Giải thích không nói "thằn lằn bay không đi trên mặt đất", vì thằn lằn bay cũng đi được trên mặt đất; nhãn "flew with big wings" chỉ nói cách nó di chuyển chủ yếu.
> Ba hình dùng lại ba tranh nền kem ở kệ Chơi bài hai: cùng kiểu, cùng cỡ, bé nhận ra ba con vật đã gặp.
#### option w1_flying
correct: false
feedback.en: This one flew, so it was a flying reptile.
feedback.vi: Con này bay, nên là thằn lằn bay.
label.en: flew with big wings
label.vi: bay bằng đôi cánh lớn
image.brief: Dùng lại hình `khung-long-la-gi/tray_pterosaur`
image.alt.en: A painting of an animal with big wings
image.alt.vi: Tranh vẽ một con vật có đôi cánh lớn

#### option w1_triceratops
correct: true
label.en: walked on strong legs
label.vi: đi bằng những đôi chân khoẻ
image.brief: Dùng lại hình `khung-long-la-gi/tray_triceratops`
image.alt.en: A painting of an animal with three horns
image.alt.vi: Tranh vẽ một con vật có ba sừng

#### option w1_sea
correct: false
feedback.en: This one swam, so it was a sea reptile.
feedback.vi: Con này bơi, nên là bò sát biển.
label.en: swam with flippers
label.vi: bơi bằng chân chèo
image.brief: Dùng lại hình `khung-long-la-gi/tray_sea_reptile`
image.alt.en: A painting of an animal with flippers
image.alt.vi: Tranh vẽ một con vật có chân chèo

### w2
id: ad44b22e-6ed0-4aaa-b616-426ac0a47a4d
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: khung-long/khung-long-la-gi
prompt.en: Some dinosaurs were as small as a chicken.
prompt.vi: Có loài khủng long chỉ nhỏ cỡ con gà.
image.brief: Dùng lại hình `khung-long-la-gi/w3_hen`
image.alt.en: A hen
image.alt.vi: Con gà mái
answer: true
hint.en: Remember the three dinosaurs you found last lesson.
hint.vi: Em nhớ lại ba con khủng long em đã tìm ở bài trước nhé.
explanation_correct.en: A chicken is small, and so were some dinosaurs.
explanation_correct.vi: Con gà nhỏ, và có loài khủng long cũng nhỏ như vậy.
explanation_wrong.en: Dinosaurs came in many sizes, from bus to chicken.
explanation_wrong.vi: Khủng long có đủ cỡ, từ to cỡ xe buýt tới nhỏ cỡ con gà.
feedback_false.en: Dinosaurs came in many sizes, big and small.
feedback_false.vi: Khủng long có đủ cỡ, to có, nhỏ có.
> [CẦN KIỂM] Như `dinosaurs_all_alike` ở `_topic.md`: một số loài khủng long ăn thịt nhỏ dài khoảng một mét tính cả đuôi, nặng vài ki-lô-gam, cỡ con gà (biên tập nhớ ví dụ Compsognathus).
> Rà chữ tester 9/11 (N2): gợi ý cũ "Khủng long nào cũng khổng lồ sao?" đã nói ý trả lời. Gợi ý mới chỉ chỗ cần nhớ: phần Chơi "Tìm ba con khủng long khác nhau" của bài hai (có nhóm khủng long nhỏ), không nêu đáp án. Hình là con gà mái, vật để so, không lộ đáp án.

### w3
id: 5a37e064-8846-4619-9505-eaee5d0cd621
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: khung-long/trai-dat-rat-lau-ve-truoc
prompt.en: Which animal lived in dinosaur times?
prompt.vi: Con nào đã có từ thời khủng long?
image.brief: Dùng lại hình `trai-dat-rat-lau-ve-truoc/q3_cycad`
image.alt.en: A cycad tree
image.alt.vi: Cây vạn tuế
hint.en: Think of the timeline. Which animals came much later?
hint.vi: Em nhớ lại trục thời gian. Con nào có muộn hơn nhiều?
explanation_correct.en: Frogs are on the timeline with dinosaurs. Mammoths come later.
explanation_correct.vi: Ếch có mặt cùng thời khủng long. Voi ma mút đến sau.
explanation_wrong.en: Frogs were there long before mammoths and buffaloes.
explanation_wrong.vi: Ếch có từ lâu, trước voi ma mút và trâu.
> [CẦN KIỂM] Như bảng Tên gọi ở `_topic.md`: ếch đã có từ thời khủng long; họ hàng của cây vạn tuế đã có từ thời khủng long. Voi ma mút và trâu có muộn hơn rất nhiều.

#### option w3_frog
correct: true
label.en: frog
label.vi: con ếch
image.brief: Dùng lại hình `trai-dat-rat-lau-ve-truoc/q3_frog`
image.alt.en: A frog
image.alt.vi: Con ếch

#### option w3_mammoth
correct: false
feedback.en: Mammoths came long after the dinosaurs.
feedback.vi: Voi ma mút có rất lâu sau khủng long.
label.en: mammoth
label.vi: voi ma mút
image.brief: Dùng lại hình `trai-dat-rat-lau-ve-truoc/tray_mammoth`
image.alt.en: A model of a mammoth
image.alt.vi: Mô hình voi ma mút

#### option w3_buffalo
correct: false
feedback.en: Buffaloes came much later, close to our time.
feedback.vi: Trâu có muộn hơn nhiều, gần thời của mình.
label.en: buffalo
label.vi: con trâu
image.brief: Dùng lại hình `trai-dat-rat-lau-ve-truoc/w1_buffalo`
image.alt.en: A water buffalo
image.alt.vi: Con trâu

## Học

> Câu hỏi trục: How do we know about dinosaurs? · Làm sao mình biết về khủng long?
> SK-134 (08/12): bốn ô, thứ tự giữ (test `KeyPointPicturesTests` [1, 3, 4] và `SK047ShotsUITests`). Ô Dấu chân và trứng đặt câu hỏi dẫn ("nhưng làm sao chúng vào trong đá?"), ô Hình thành trả lời bằng ba bước (bùn cát phủ kín, giữ an toàn, dần hoá đá), ô cuối trả lời câu hỏi trục (nhà khoa học đào, nghiên cứu hoá thạch). Bỏ từ `palaeontologist` (K14: fossil, skeleton, footprint = 3).
> Bốn ô, từ cụ thể tới trừu tượng: ô Xương và răng, ô Dấu chân và trứng (ý một, vật nhìn thấy được), ô Hoá thạch hình thành ra sao (ý hai, quá trình hàng triệu năm), ô Hình khủng long từ đâu mà có (ý ba, cách các nhà khoa học dùng hoá thạch).
> Ô thứ ba là chỗ sửa `fossil_is_old_bone` lần đầu: món ví dụ kể quá trình theo thứ tự, và nói cả xương lẫn bùn dần hoá thành đá. Ô thứ tư sửa `dinosaur_pictures_are_photos`, không gắn key ở câu nào (theo `_topic.md`).
> Không dùng `sentence_card`: app 0.1.0 chỉ hiện `explore_groups` đầu tiên và `word_list` đầu tiên ở màn Học.

### explore
id: dc19c2e5-cac2-443e-8dfa-22940a634775
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_bones
label.en: Bones and teeth
label.vi: Xương và răng
color: nau_dat
sentence.en: Very old bones and teeth are found in rock.
sentence.vi: Xương và răng rất xưa được tìm thấy trong đá.
> SK-134 (08/12): câu chính nay là câu đầu của ý chính một; tên "fossils" đứng sau, ở ví dụ một (K1, K3).
image.brief: Dùng lại hình `trai-dat-rat-lau-ve-truoc/t_rex`, không thêm nhãn chữ (Duy 10/11: hình không có chữ)
image.alt.en: A T. rex skeleton in a museum
image.alt.vi: Bộ xương khủng long bạo chúa trong bảo tàng
examples.1.en: we call them fossils
examples.1.vi: ta gọi chúng là hoá thạch
examples.2.en: all the bones together: a skeleton
examples.2.vi: tất cả xương ghép lại: một bộ xương
examples.3.en: hard and heavy, like a stone
examples.3.vi: cứng và nặng, như hòn đá
> SK-134 (08/12): ba ví dụ (trước bốn, K15). Bỏ "leg bone" (thừa) và "răng cỡ quả chuối" (thêm một sự kiện và một phép so kích thước không phục vụ ý; [CẦN KIỂM] cũ về chiếc răng bỏ theo, hình bộ xương vẫn thấy răng). Ví dụ hai tả trước (xương ghép lại) rồi mới đặt tên "skeleton" (K3).
> [CẦN KIỂM] "Cứng và nặng như đá": theo ghi chú của `fossil_is_old_bone` ở `_topic.md`. Món này là chỗ để gợi ý câu q1 trỏ về.
> Hình là ảnh bộ xương khủng long bạo chúa của thẻ thưởng bài một (dựng kiểu mới, thấy rõ hàng răng). Từ `skeleton` dùng lại cùng ảnh này. Từ 10/11 tối câu q2 (ảnh hộp sọ riêng) và lựa chọn q3_museum (hình tự vẽ) không dùng ảnh này nữa. Từ 10/11 hình không có nhãn chữ "skeleton", "tooth"; hai tên này có ở món ví dụ của ô.

#### group explore_tracks
label.en: Footprints and eggs
label.vi: Dấu chân và trứng
color: gi_dong
sentence.en: Footprints and eggs can be fossils, too.
sentence.vi: Dấu chân và trứng cũng có thể thành hoá thạch.
image.brief: Dùng lại hình `hoa-thach-ke-chuyen-khung-long/tray_rock_trackway`, không thêm nhãn chữ (Duy 10/11: hình không có chữ)
image.alt.en: A line of fossil footprints in rock
image.alt.vi: Đường dấu chân hoá thạch trên đá
examples.1.en: a line of footprints in rock
examples.1.vi: một đường dấu chân in trên đá
examples.2.en: eggs in a nest, turned to rock
examples.2.vi: trứng trong tổ đã hoá thành đá
examples.3.en: but how did they get into rock?
examples.3.vi: nhưng làm sao chúng vào trong đá?
> SK-134 (08/12): ví dụ ba là câu hỏi dẫn sang ô Hình thành (K5). Ví dụ một, hai nói rõ "trong đá", "hoá thành đá" để câu q4 (trứng trong đá) dựa vào ô này (K10).
> [CẦN KIỂM] Cách nói giản lược: con vật giẫm lên bùn mềm, dấu chân được phủ kín rồi dần hoá thành đá; trứng cũng có thể hoá thạch. Bài bốn dùng tiếp "trứng trong tổ" (ý một bài bốn), nên ở đây chỉ nói trứng là một loại hoá thạch, chưa nói khủng long con nở ra.
> Rà chữ 9/11 (tester n11, SK-033): bản trước ghép hai hình dùng lại (đường dấu chân và ổ trứng) vào một `image`, mà một `image` chỉ có một ảnh. Biên tập chọn một ảnh, đường dấu chân `tray_rock_trackway`, vì:
> - dấu chân là loại hoá thạch khó tin nhất với trẻ (không phải một phần thân con vật), và được hỏi lại ở bài bốn (w2) và bài năm (w3);
> - trứng hoá thạch vẫn có trong câu và ví dụ ba của ô này, có hai món ở kệ Chơi, và có cả một ô Học riêng với ảnh ổ trứng ở bài bốn (`explore_eggs`).
> Không tách thành hai ô Học: bài đã có bốn ô, mức tối đa.

#### group explore_forms
label.en: How fossils form
label.vi: Hoá thạch hình thành ra sao
color: vang_hoe
sentence.en: Over millions of years, buried bones slowly turn to rock.
sentence.vi: Qua hàng triệu năm, xương bị vùi dần hoá thành đá.
> SK-044 (14/11, A2): câu VI cũ mười lăm tiếng, nay mười một, khớp câu EN ("buried bones"); "bùn cát" có trong ba khung hình.
image.brief: [hình vẽ] Hình vuông designer tự vẽ gần thực tế (Duy 10/11), ba khung nối bằng mũi tên đơn giản trên nền trơn. Khung một: vài khúc xương lớn nằm nửa chìm trong bùn nâu ven một con sông thời xa xưa, bờ có dương xỉ; chỉ có xương sạch, không có thịt, không có xác con vật. Khung hai: cùng chỗ đó nhìn cắt ngang lòng đất, nhiều lớp bùn và cát màu khác nhau phủ dày lên trên xương. Khung ba: rất lâu sau, vách đá nhiều lớp, bàn tay nhà cổ sinh vật học (chỉ thấy tay) cầm chổi nhỏ chải lộ ra khúc xương nâu sẫm trong đá. Không có chữ, không ghi nhãn dưới khung. Khung một và khung hai có file vẽ riêng cho câu q3 và câu q1. Từ khoá tìm ảnh (EN): fossil formation stages illustration, bones buried sediment layers cross section, palaeontologist brushing fossil bone in rock
image.alt.en: How a bone becomes a fossil, in three steps
image.alt.vi: Ba bước một khúc xương thành hoá thạch
examples.1.en: mud and sand cover bones, keeping them safe
examples.1.vi: bùn và cát phủ kín xương, giữ cho xương an toàn
examples.2.en: more days than you could ever count
examples.2.vi: nhiều ngày hơn em có thể đếm
examples.3.en: bones and mud slowly turn to rock
examples.3.vi: xương và bùn dần hoá thành đá
> Không có so sánh an toàn (K4) cho việc xương hoá thành đá (nước và chất khoáng thấm vào xương; bùn khô cứng không giống vậy), nên ô tả bằng kết quả bé hình dung được: ba khung hình xương nằm trong bùn, bùn cát phủ kín, rất lâu sau xương nằm trong đá. Mốc cho "hàng triệu năm" (K16): ví dụ hai, "nhiều ngày hơn em có thể đếm", nối với phép đếm ở bài một. SK-134 (08/12): ba ví dụ (trước bốn, K15); bỏ "nhà cổ sinh vật học đào xương lên" (từ `palaeontologist` bỏ ở K14; ý "đào lên" chuyển xuống ô cuối).
> [CẦN KIỂM] "Xương hoá thành đá" là cách nói giản lược đã ghi ở `fossil_is_old_bone` (nước ngấm vào, chất khoáng lấp đầy hoặc thay dần phần xương). Món ba thêm "bùn cũng dần hoá thành đá" để bé hiểu vì sao về sau người ta đào thấy xương trong đá; đây là ý nền duy nhất về đá của bài, không đặt tên loại đá. Chuyên môn xác nhận cách nói này dùng được cho trẻ bảy đến chín tuổi.
> Khung một chỉ vẽ xương, không vẽ con vật vừa chết, theo mục An toàn của `_topic.md`.

#### group explore_pictures
label.en: Where pictures come from
label.vi: Hình khủng long từ đâu mà có
color: do_son
sentence.en: Scientists study fossils to learn what dinosaurs looked like.
sentence.vi: Nhờ hoá thạch, nhà khoa học biết khủng long trông ra sao.
> SK-044 (14/11, A2): câu VI cũ mười lăm tiếng, nay mười hai; câu EN giữ nguyên.
image.brief: [ảnh] Một ảnh trong bảo tàng ở London: bộ xương khủng long ba sừng trên nền trắng và một mô hình nhỏ khủng long ba sừng đứng cạnh, cùng hướng nhìn ngang; không có người; tấm biển nhỏ cạnh đế mô hình có chữ, không đọc được ở cỡ ô; không thêm nhãn chữ (Duy 10/11: hình không có chữ; "model", "skeleton" có ở món ví dụ và `alt`). Một ảnh có đủ ý của ô, không ghép hai ảnh như brief đầu, không dùng lại mô hình ở công viên của bài một. Từ khoá tìm ảnh (EN): Triceratops skeleton and model museum
image.alt.en: A Triceratops skeleton next to a model
image.alt.vi: Bộ xương khủng long ba sừng bên cạnh mô hình
examples.1.en: scientists dig fossils out of rock
examples.1.vi: nhà khoa học đào hoá thạch ra khỏi đá
examples.2.en: museums show fossils and models
examples.2.vi: bảo tàng trưng bày hoá thạch và mô hình
examples.3.en: no one took photos of living dinosaurs
examples.3.vi: chưa ai chụp ảnh khủng long còn sống
> SK-134 (08/12): ba ví dụ (trước bốn, K15). Ví dụ một, hai là chỗ dựa của q2 (bảo tàng) và q3 (đào lên từ đá), trước đây hai câu này hỏi điều Học chưa nói (K10). Bỏ "tranh vẽ theo hoá thạch" (ý nằm trong câu chính) và "màu là đoán" (thêm một sự kiện, K15; [CẦN KIỂM] về màu bên dưới giữ làm ghi chú, không còn trong chữ cho trẻ).
> [CẦN KIỂM] Theo `dinosaur_pictures_are_photos` ở `_topic.md`: màu da, màu lông của hầu hết khủng long là phỏng đoán; với vài loài có lông vũ, các nhà khoa học tìm ra màu nhờ dấu vết rất nhỏ trong hoá thạch. Chữ cho trẻ nói "hầu hết", không nói "tất cả".
> Hình ô này là bộ xương đặt cạnh mô hình của chính loài đó, để bé thấy mô hình được làm theo bộ xương. `alt` nói rõ "model", "skeleton" theo Quy ước hình mục năm.

### new_words
id: a89ccfd6-0449-4d33-9d3e-d402d26d76a2
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: fossil, skeleton, footprint

## Chơi

> Xếp vào hai giỏ cùng lúc (`sort_into_groups`, SK-079, 29/11, nháp AI; thay khay `build_tray` đã bỏ ở SK-078). **Chia giỏ lại** theo bảng rà SK-079: "Fossils" · "Hoá thạch" (năm thẻ: xương đùi, dấu chân, đường dấu chân, quả trứng, ổ trứng) và "Not fossils" · "Không phải hoá thạch" (ba thẻ: xương gà, dấu chân chó trên cát ướt, khủng long đồ chơi). Tám thẻ (trần Discoverer). Thẻ sai không vào giỏ; xếp hết tám thẻ là xong.
> - Trò chơi dùng ngay ý một và ý hai, và là bước sửa thứ hai của `fossil_is_old_bone` trước câu q6: bé phải tự phân biệt xương đã hoá thành đá với xương gà trong mâm cơm. **Nhóm `limit` cũ thành giỏ thật** (PM chốt qua đêm, Duy xem lại): ba món "không phải hoá thạch" chính là chỗ sửa `fossil_is_old_bone`, nên thành giỏ, không bỏ. Không còn món bẫy. Ba nhóm khay cũ (xương và răng, dấu chân, trứng) gộp thành giỏ "Hoá thạch": cả năm thẻ vẫn trải đủ ba loại của ý chính một.
> - Mỗi thẻ "Không phải hoá thạch" vẫn giống một loại hoá thạch (xương gà với xương đùi, dấu chân chó với dấu chân trong đá, đồ chơi với khủng long). Bé không xếp được theo hình dáng; bé phải hỏi "thứ này có từ thời xa xưa và đã hoá thành đá chưa" (lời `start`).
> - Bỏ thẻ "Tooth in rock" (`tray_rock_tooth`; không bài nào dùng lại) để tổng là tám; lệch 5·3. Răng vẫn có ở ô Học "Xương và răng".
> - Nhãn thẻ giữ nguyên (không thẻ nào có chữ "fossil" · "hoá thạch"; thẻ đúng nói "in rock", "turned to rock" là tiêu chí, như khay cũ).
> - Ảnh giỏ: "Hoá thạch" lấy ảnh ô Học `explore_bones` (bộ xương khủng long bạo chúa trong bảo tàng, ảnh gốc `t_rex` của bài một; khác ảnh thẻ xương đùi). "Không phải hoá thạch": ô Học không có ảnh thứ ngày nay; lấy ảnh con mèo `w3_cat` của bài hai (con vật đang sống hôm nay, không giống thẻ nào, không là lựa chọn Quiz của bài này). Không trùng ảnh thẻ.

### tray
id: 0a9b1553-38be-4498-90d1-6d4d9a260c2b
type: sort_into_groups
version: 1
prompt.en: Which ones are fossils? Sort them.
prompt.vi: Thứ nào là hoá thạch? Em xếp vào đúng giỏ nhé.
messages.start.en: Look closely. Has it turned to rock?
messages.start.vi: Em nhìn kỹ nhé. Thứ này đã hoá thành đá chưa?
messages.done.en: Great! You found three kinds of fossils. All of them turned to rock.
messages.done.vi: Tuyệt! Em đã tìm đủ ba loại hoá thạch. Tất cả đều đã hoá thành đá.
> `prompt` sáu từ, `start` hai câu hai và năm từ (hỏi đúng tiêu chí, không chỉ thẻ nào vào giỏ nào), `done` mười hai từ. `done` giữ chữ `balanced` của khay cũ (clip có sẵn, chỉ đổi khoá): giỏ "Hoá thạch" vẫn có đủ ba loại (xương, dấu chân, trứng), "All of them" nói về thứ trong giỏ đó. **Chạy lại `tts`** cho `prompt`, `start`.
> Bỏ `capacity`, `success_when`, `messages.full`, `messages.has_limited`, `messages.missing.*`. Ba nhóm cũ `tray_bones`, `tray_tracks`, `tray_eggs` gộp thành `tray_fossils`; nhóm `tray_not_fossils` bỏ `role: limit`, thành giỏ.

#### group tray_fossils
label.en: Fossils
label.vi: Hoá thạch
color: nau_dat
image.brief: Dùng lại hình `t_rex` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): Tyrannosaurus rex skeleton museum mount side view horizontal posture
image.alt.en: A T. rex skeleton in a museum
image.alt.vi: Bộ xương khủng long bạo chúa trong bảo tàng
> Cùng ảnh với ô Học `explore_bones`. `alt` chép đúng gốc. Màu nâu đất như nhóm xương và răng cũ.

#### group tray_not_fossils
label.en: Not fossils
label.vi: Không phải hoá thạch
color: cham
image.brief: Dùng lại hình `w3_cat` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): tabby cat on step side view
image.alt.en: A cat on a step
image.alt.vi: Con mèo trên bậc thềm
> `alt` chép đúng gốc. Nhãn VI hai mươi ký tự (vừa trần designer).

#### item tray_chicken_bone
label.en: Chicken bone
label.vi: Xương gà
group: tray_not_fossils
image.brief: [ảnh] Một khúc xương gà sạch thịt nằm trên mặt đất, chụp gần sát đất, giống kiểu chụp xương hoá thạch; không có đĩa, bát cơm, đôi đũa như brief đầu (không có ảnh mâm cơm Việt Nam hợp giấy phép); không có người, không có chữ. Từ khoá tìm ảnh (EN): chicken bone on ground close up
image.alt.en: A chicken bone
image.alt.vi: Khúc xương gà
feedback.en: Did this bone come from long ago, or today?
feedback.vi: Khúc xương này có từ xa xưa, hay mới hôm nay?

#### item tray_rock_print
label.en: Footprint in rock
label.vi: Dấu chân in trên đá
group: tray_fossils
feedback.en: Was this print made in soft mud or hard rock?
feedback.vi: Dấu chân này in trên bùn mềm hay trên đá cứng?
image.brief: [ảnh] Một dấu chân ba ngón của khủng long in lõm trên mặt đá phẳng màu xám, chụp thẳng từ trên xuống, dấu chân chiếm gần hết khung; không có người, không có bàn chân hay vật để so kích thước, không có chữ. Từ vựng `footprint` dùng lại ảnh này. Từ khoá tìm ảnh (EN): dinosaur footprint fossil three toed rock top view
image.alt.en: A dinosaur footprint in rock
image.alt.vi: Dấu chân khủng long in trên đá

#### item tray_rock_egg
label.en: Egg turned to rock
label.vi: Trứng đã hoá thành đá
group: tray_fossils
feedback.en: Could this egg still hatch today? Why?
feedback.vi: Quả trứng này còn nở được không? Vì sao?
image.brief: [ảnh] Một quả trứng khủng long hoá thạch to, vỏ nứt thành nhiều mảnh nhỏ màu xám nâu như đá, chụp gần; không có thước, không có nhãn hay chữ. Trứng Dendroolithus (Tây Hạp, Trung Quốc), chưa rõ loài khủng long nào đẻ, không phải trứng khủng long cổ dài như brief đầu ưu tiên (không có ảnh trứng khủng long cổ dài hợp giấy phép). Từ khoá tìm ảnh (EN): Dendroolithus dinosaur egg fossil
image.alt.en: A dinosaur egg turned to rock
image.alt.vi: Quả trứng khủng long đã hoá thành đá
> Hình gốc, dùng lại ở bài bốn (nửa trái thẻ `long_neck_egg`). Câu q1 bài bốn thôi dùng hình này (rà chữ tester 9/11 n10).
> SK-033: ảnh Duy duyệt không phải trứng khủng long cổ dài, nên thẻ `long_neck_egg` của bài bốn chưa ghép được với ảnh này; cách xử lý ghi ở thẻ đó.

#### item tray_sand_prints
label.en: Footprints in wet sand
label.vi: Dấu chân trên cát ướt
group: tray_not_fossils
feedback.en: What will the waves do to these prints?
feedback.vi: Sóng biển sẽ làm gì những dấu chân này?
image.brief: [ảnh] Nhiều dấu chân con chó in rõ đệm chân và các ngón tròn trên cát bãi biển, chụp thẳng từ trên xuống, cùng kiểu chụp với món `tray_rock_print`; nhiều dấu lẫn nhau, không thành một đường; cát hơi khô, không thấy mép sóng; không thấy con chó, không có người, không có chữ. Từ khoá tìm ảnh (EN): dog paw prints sand beach top view
image.alt.en: Dog footprints in wet sand
image.alt.vi: Dấu chân chó trên cát ướt
> Rà chữ tester 9/11 (N4): bản trước là dấu chân chim ba ngón, đặt cạnh dấu chân khủng long ba ngón thì trẻ dễ hỏi "chim giống khủng long à?", ngược quyết định Duy 9/11 (không nhắc chim là khủng long). Đổi sang dấu chân con chó, con vật quen với trẻ Việt Nam. Món vẫn là bẫy tốt: cũng là dấu chân, cùng góc chụp với `tray_rock_print`; điểm khác là cát ướt, mới in, sóng sẽ xoá, chưa hoá thành đá. Nhãn món giữ nguyên.

#### item tray_rock_bone
label.en: Bone turned to rock
label.vi: Xương đã hoá thành đá
group: tray_fossils
feedback.en: Is this bone light, or heavy like rock?
feedback.vi: Khúc xương này nhẹ, hay nặng như đá?
image.brief: [ảnh] Một khúc xương đùi hoá thạch khủng long rất lớn, màu xám nâu nhạt, nằm ngang trên giá trưng bày trong tủ kính bảo tàng; nền sáng, không phải nền tối như brief đầu; đã cắt bỏ mép tủ phía trên; không có người, không thấy biển tên. Từ khoá tìm ảnh (EN): dinosaur femur fossil museum display
image.alt.en: A dinosaur leg bone in a museum
image.alt.vi: Xương chân khủng long trong bảo tàng

#### item tray_toy
label.en: Plastic dinosaur
label.vi: Khủng long đồ chơi bằng nhựa
group: tray_not_fossils
feedback.en: Who made this toy, and from what?
feedback.vi: Ai làm ra đồ chơi này, làm bằng gì?
image.brief: Dùng lại hình `q6` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): plastic toy dinosaur on table
image.alt.en: A plastic toy dinosaur
image.alt.vi: Khủng long đồ chơi bằng nhựa
> SK-033 (10/11): file chọn ảnh dùng nguyên ảnh câu q6 bài một (một con khủng long bọc giáp đồ chơi bằng nhựa trên mặt bàn), không cắt, không tìm ảnh riêng. Brief cũ tả khủng long ba sừng đồ chơi màu xanh lá, nay bỏ. Alt giữ: ảnh vẫn là khủng long đồ chơi bằng nhựa. Lựa chọn w1_toy bài bốn cũng trỏ thẳng về ảnh này.

#### item tray_rock_trackway
label.en: Line of footprints in rock
label.vi: Đường dấu chân trên đá
group: tray_fossils
feedback.en: How long ago were these footprints made?
feedback.vi: Những dấu chân này có từ bao giờ?
image.brief: [ảnh] Một đường nhiều dấu chân ba ngón của một con khủng long nối tiếp nhau trên mặt đá rộng ở Mill Canyon (Utah, Mỹ), chụp chéo từ trên cao; có vài dấu lẻ hai bên nhưng đường chính rõ; đã cắt bỏ phần xa phía trên; không có người, không có biển chữ. Chỉ một đường dấu chân, không phải nhiều đường song song (bài bốn dùng "dấu chân cả đàn"). Ô Học `explore_tracks` dùng lại ảnh này. Từ khoá tìm ảnh (EN): dinosaur trackway fossil rock surface single track
image.alt.en: A line of dinosaur footprints in rock
image.alt.vi: Đường dấu chân khủng long trên đá

#### item tray_rock_nest
label.en: Eggs in rock
label.vi: Ổ trứng trong đá
group: tray_fossils
feedback.en: These eggs sit in rock. How old are they?
feedback.vi: Ổ trứng này nằm trong đá. Nó có từ bao giờ?
image.brief: [ảnh] Một ổ gồm nhiều quả trứng khủng long hoá thạch dài, xếp thành vòng tròn trên khối đá nâu đỏ; chụp chéo từ trên xuống; có một tấm nhãn nhỏ ở giữa ổ, chữ không đọc được ở cỡ ô, không cắt được vì nằm giữa. Bài bốn dùng lại ảnh này cho ô Học `explore_eggs`. Từ khoá tìm ảnh (EN): dinosaur egg clutch fossil nest in rock
image.alt.en: A nest of eggs in rock
image.alt.vi: Ổ trứng trong đá
> SK-079: `alt` ba thẻ giỏ "Hoá thạch" bỏ chữ "fossil" · "hoá thạch" (tên giỏ), để VoiceOver không đọc sẵn giỏ (SK-054): `tray_rock_egg`, `tray_rock_bone`, `tray_rock_nest`. Ảnh không đổi; chỗ dùng lại ở bài bốn giữ `alt` riêng. Chạy lại `tts` cho `alt` nếu `alt` có tiếng.
> `feedback` tám thẻ bảy tới mười từ EN, không có chữ của nhãn giỏ đúng ("fossil", "not"; VI "hoá thạch", "không phải"), chỉ trỏ cách nghĩ: cứng hay mềm, nặng hay nhẹ, có từ bao giờ, ai làm ra.

## Quiz

### q1
id: bc334c38-675d-47ef-afd3-26d703e4000c
format: single_choice
version: 1
dok: 1
prompt.en: What do buried bones slowly turn into?
prompt.vi: Xương bị vùi kín sẽ dần hoá thành gì?
image.brief: [hình vẽ] Khung hai của hình vẽ `explore_forms`, designer vẽ thành file riêng (10/11): mặt cắt lòng đất, nhiều lớp bùn và cát phủ dày trên mấy khúc xương; xương vẫn màu trắng ngà, chưa vẽ thành đá, để không lộ đáp án; không có chữ
image.alt.en: Bones buried under mud and sand
image.alt.vi: Xương bị vùi dưới bùn và cát
hint.en: What else is hard and heavy like fossil bones?
hint.vi: Còn thứ gì cứng và nặng như xương hoá thạch?
explanation_correct.en: Bones turned to rock, so they feel hard and heavy.
explanation_correct.vi: Xương đã hoá thành đá, nên sờ vào cứng và nặng.
explanation_wrong.en: Mud and sand cover bones. The bones then turn to rock.
explanation_wrong.vi: Bùn và cát phủ lên xương. Rồi xương hoá thành đá.
> DOK 1: nhớ lại ý hai. Hai lựa chọn sai là bùn và cát, chính là hai thứ phủ lên xương ở ô Học thứ ba; bé nhớ nhầm bước thì chọn hai thứ này. Gợi ý trỏ về món "hard and heavy like rock" ở ô Xương và răng, không nói thẳng đáp án.
#### option q1_rock
correct: true
label.en: rock
label.vi: đá
image.brief: [ảnh] Một tảng đá granite xám, cứng, mặt sần, đứng trên bãi cỏ, phía sau thấy đường và cây; không phải nền trơn như brief đầu; không phải hoá thạch, không có chữ. Từ khoá tìm ảnh (EN): grey granite boulder
image.alt.en: A grey rock
image.alt.vi: Hòn đá xám

#### option q1_sand
correct: false
feedback.en: Sand only covers the bones at first.
feedback.vi: Cát chỉ phủ lên xương lúc đầu thôi.
label.en: sand
label.vi: cát
image.brief: [ảnh] Một đống cát mịn màu vàng nhạt, chụp gần; không có chữ. Từ khoá tìm ảnh (EN): heap of fine sand close up
image.alt.en: A pile of sand
image.alt.vi: Một đống cát

#### option q1_mud
correct: false
feedback.en: Mud covers the bones first, like a blanket.
feedback.vi: Bùn phủ lên xương trước, như tấm chăn.
label.en: mud
label.vi: bùn
image.brief: [ảnh] Bùn nâu ướt, bóng nước, có gợn sóng, chụp gần, bùn lấp đầy khung (cắt dải giữa của một ảnh dọc); không có chữ. Từ khoá tìm ảnh (EN): wet brown mud texture close up
image.alt.en: Wet brown mud
image.alt.vi: Bùn nâu ướt

### q2
id: 685413df-21da-419d-b7cf-ff22203514af
format: single_choice
version: 1
dok: 1
prompt.en: Where can you see a dinosaur skeleton today?
prompt.vi: Ngày nay em xem xương khủng long ở đâu?
> SK-044 (14/11, A2): câu VI cũ mười hai tiếng, nay chín.
image.brief: [ảnh] Hộp sọ hoá thạch khủng long bạo chúa (của cùng bộ xương ở Bảo tàng Naturkunde, Berlin, như thẻ thưởng `t_rex` bài một, nhưng là một ảnh khác), chụp gần, thấy rõ hàm và hàng răng; designer cắt sát hộp sọ, làm tối hết phần ngoài (đèn phản chiếu, mép tủ kính, bảng chữ) và đặt trên nền tối trơn hình vuông; không thấy phòng trưng bày, không có người, không có chữ. Từ khoá tìm ảnh (EN): Tyrannosaurus rex skull museum dark background
image.alt.en: A T. rex skull
image.alt.vi: Hộp sọ khủng long bạo chúa
> SK-033 (10/11 tối): ảnh riêng thay bản tách nền của ảnh `t_rex` (ảnh đó thấy cả phòng trưng bày, lộ đáp án "museum"). File chọn ảnh ghi là hình ghép một phần vì designer làm tối nền; brief giữ nhãn `[ảnh]` vì hình vẫn là một ảnh chụp. Alt đổi theo ảnh (trước: "A T. rex skeleton" · "Bộ xương khủng long bạo chúa").
> Câu hỏi "Where can you see a dinosaur skeleton today?" vẫn hợp: hộp sọ là một phần của bộ xương, hình cho thấy vật được hỏi mà không cho thấy nơi trưng bày, nên không lộ đáp án; giải thích nói "skeletons and fossils". Nếu PM muốn hình khớp từng chữ với câu hỏi (từ `skeleton` dạy "tất cả các khúc xương"), đổi câu hỏi thành "Where can you see dinosaur fossils today?" · "Ngày nay, em có thể xem hoá thạch khủng long ở đâu?" (cần sinh lại hai clip); biên tập đề xuất giữ.
hint.en: Where do people keep very old things to show?
hint.vi: Người ta giữ và trưng bày những đồ vật rất xưa ở đâu?
explanation_correct.en: Museums keep fossils safe, so everyone can see them.
explanation_correct.vi: Bảo tàng giữ hoá thạch an toàn, nên ai cũng xem được.
explanation_wrong.en: Zoos and fields are for living things. Museums keep old fossils.
explanation_wrong.vi: Sở thú và ruộng là nơi của vật còn sống. Bảo tàng giữ hoá thạch xưa.
> DOK 1: nhớ lại ô Xương và răng và từ `museum`. Câu hỏi nói "skeleton" nhưng không lựa chọn nào có chữ "skeleton" hay "bộ xương", để bé không đọc nhãn mà đoán. Hình câu hỏi là vật được hỏi (hộp sọ của một bộ xương), không thấy phòng trưng bày để không lộ đáp án; hình lựa chọn bảo tàng không có bộ xương khủng long.
> Lựa chọn sở thú bắt ý ngây thơ "khủng long còn sống ở đâu đó". Câu này cũng nối mục An toàn ở `_topic.md`: khuyến khích bé xem hoá thạch ở bảo tàng cùng gia đình.
#### option q2_zoo
correct: false
feedback.en: A zoo keeps living animals, like zebras.
feedback.vi: Sở thú nuôi con vật còn sống, như ngựa vằn.
label.en: zoo
label.vi: sở thú
image.brief: [ảnh] Ba con ngựa vằn trong khu nuôi của sở thú, có tường đá và chuồng; không có người, không có biển chữ. Từ khoá tìm ảnh (EN): zebras zoo enclosure
image.alt.en: Zebras at a zoo
image.alt.vi: Ngựa vằn ở sở thú

#### option q2_field
correct: false
feedback.en: Farmers grow rice in a field.
feedback.vi: Ở ruộng, nhà nông trồng lúa.
label.en: rice field
label.vi: cánh đồng lúa
image.brief: Dùng lại hình `trai-dat-rat-lau-ve-truoc/q2_rice`
image.alt.en: A green rice field
image.alt.vi: Cánh đồng lúa xanh

#### option q2_museum
correct: true
label.en: museum
label.vi: bảo tàng
image.brief: [ảnh] Phòng trưng bày khoáng vật của một bảo tàng thiên nhiên (Royal Ontario Museum, Canada): tủ kính, bệ trưng bày những hòn đá, ánh đèn dịu; không thấy bộ xương khủng long; không có người; vài tấm bảng chữ nhỏ trên tường, không đọc được ở cỡ ô. Từ khoá tìm ảnh (EN): natural history museum gallery interior display cases
image.alt.en: Inside a museum
image.alt.vi: Bên trong bảo tàng
> [CẦN KIỂM] Bảo tàng ở Việt Nam có trưng bày hoá thạch hoặc bộ xương khủng long (biên tập nhớ Bảo tàng Thiên nhiên Việt Nam, Bảo tàng Địa chất ở Hà Nội, chưa kiểm, theo `_topic.md`). Chữ cho trẻ không nêu tên bảo tàng.

### q3
id: d8d5f596-9863-43ce-baec-4e489cbcc704
format: single_choice
version: 1
dok: 2
prompt.en: What happened next to these bones in the mud?
prompt.vi: Xương nằm trong bùn, chuyện gì xảy ra tiếp?
> SK-044 (14/11, A2): câu cũ hai câu, mười một từ, mười lăm tiếng; nay một câu chín từ, mười tiếng. Ảnh xương trong bùn ven sông giữ ngữ cảnh "ven sông".
image.brief: [hình vẽ] Khung một của hình vẽ `explore_forms`, designer vẽ thành file riêng (10/11): vài khúc xương sạch nằm nửa chìm trong bùn nâu ven sông, bờ có dương xỉ; không có thịt, không có xác con vật, không có chữ
image.alt.en: Bones in mud by a river
image.alt.vi: Xương nằm trong bùn ven sông
hint.en: What must happen before bones can turn to rock?
hint.vi: Muốn hoá thành đá, trước hết xương phải ra sao?
explanation_correct.en: Covered bones stay safe, so they can turn to rock.
explanation_correct.vi: Xương được phủ kín thì giữ nguyên, nên mới có thể hoá đá.
explanation_wrong.en: Bones must be covered before they can turn to rock.
explanation_wrong.vi: Xương phải được phủ kín trước rồi mới hoá đá.
> DOK 2: xếp thứ tự các bước, thay cho câu `order_sequence` mà app 0.1.0 chưa hiện được. Ba lựa chọn đều là bước thật của câu chuyện hoá thạch; bé phải chọn bước ngay sau, không chọn bước muộn hơn.
> Lựa chọn đúng dùng cùng khung tranh với hình câu q1. Đây là chủ ý cho nhất quán, không phải lộ đáp án: câu q1 hỏi xương hoá thành gì, câu này hỏi thứ tự.

#### option q3_dig
correct: false
feedback.en: Digging came millions of years later.
feedback.vi: Hàng triệu năm sau mới có người đào lên.
label.en: dug out of rock
label.vi: được đào lên từ đá
image.brief: [hình vẽ] Khung ba của hình vẽ `explore_forms`, designer xuất thành file riêng (10/11 tối): vách đá nhiều lớp, khúc xương hoá thạch nâu sẫm lộ ra trong đá, bàn tay nhà cổ sinh vật học cầm chổi nhỏ chải đá (chỉ thấy bàn tay và tay áo, không thấy mặt); không có chữ
image.alt.en: A palaeontologist digging out a fossil
image.alt.vi: Nhà cổ sinh vật học đào hoá thạch
> SK-033 (10/11 tối): hình vẽ thay ảnh chụp bàn tay đào hoá thạch ở Utah, để ba lựa chọn của câu q3 cùng là hình vẽ (`q3_covered` là khung hai). Ảnh chụp đó nay là hình riêng của từ `palaeontologist`. Alt giữ.

#### option q3_covered
correct: true
label.en: covered by mud and sand
label.vi: bùn và cát phủ lên
image.brief: Dùng lại hình `hoa-thach-ke-chuyen-khung-long/q1` (hình vẽ khung hai của explore_forms: lớp bùn cát phủ dày trên xương, không có chữ)
image.alt.en: Bones buried under mud and sand
image.alt.vi: Xương bị vùi dưới bùn và cát

#### option q3_museum
correct: false
feedback.en: The museum is the very last step.
feedback.vi: Vào bảo tàng là bước sau cùng.
label.en: in a museum
label.vi: trong bảo tàng
image.brief: [hình vẽ] Khung thứ tư cùng nét với ba khung của hình `explore_forms`: khúc xương hoá thạch nâu sẫm của khung ba đặt trên hai giá đỡ trong tủ kính, trên bệ trắng, đèn chiếu từ trên xuống, tường xanh xám; không có bảng chữ, không có người, không có chữ
image.alt.en: A fossil bone in a museum
image.alt.vi: Xương hoá thạch trong bảo tàng
> SK-033 (10/11 tối): hình tự vẽ thay ảnh bộ xương `t_rex` của bài một, để ba lựa chọn cùng là hình vẽ. Alt đổi theo hình (trước: "A T. rex skeleton in a museum" · "Bộ xương khủng long bạo chúa trong bảo tàng"). Ba lựa chọn nay là ba bước của cùng một câu chuyện hoá thạch, cùng nét vẽ (khung hai, khung ba, khung bốn), nên câu hỏi về thứ tự rõ hơn.

### q4
id: 983a5ce1-2c14-4e5d-bf55-197aba0d94d3
format: multi_choice
version: 1
dok: 2
prompt.en: Which ones are dinosaur fossils?
prompt.vi: Những thứ nào là hoá thạch khủng long?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng
image.brief: [ảnh] Bộ dụng cụ của nhà cổ sinh vật học bày trên nền trắng: búa địa chất, cái đục, que nạy, chổi nhỏ; không có vách đá bãi đào như brief đầu (không có ảnh bãi đào không người hợp giấy phép); không có hoá thạch, không có người; đã cắt bỏ nửa dưới có cuộn thước in chữ. Từ khoá tìm ảnh (EN): paleontology tools hammer chisel brush
image.alt.en: Tools for finding fossils
image.alt.vi: Dụng cụ tìm hoá thạch
> Hình gốc, dùng lại ở bài bốn (hình câu w1 và q2: dụng cụ tìm hoá thạch, không có hoá thạch).
hint.en: Which ones feel hard and heavy, like a stone?
hint.vi: Thứ nào sờ vào cứng và nặng như hòn đá?
explanation_correct.en: Both are in rock, so they are fossils.
explanation_correct.vi: Cả hai nằm trong đá, nên là hoá thạch.
explanation_wrong.en: A model and hen's eggs are new, not fossils.
explanation_wrong.vi: Mô hình và trứng gà là đồ mới, không phải hoá thạch.
> DOK 2: phân loại bốn vật mới, không trùng hình phần Chơi. Mỗi món sai giống một món đúng: trứng gà giống trứng trong đá; mô hình khủng long trông giống khủng long hơn cả hộp sọ. Món mô hình là lựa chọn sai nối với `dinosaur_pictures_are_photos` (mô hình do người làm, không phải hoá thạch); không gắn key, vì Discoverer chỉ có một câu gắn misconception.
> Hình câu hỏi là bộ dụng cụ tìm hoá thạch, không có hoá thạch, theo Quy ước hình mục bốn.
> Câu phân loại (luật rà chéo 9/11): nhãn và `alt` của bốn lựa chọn tả đặc điểm, không có chữ "fossil" · "hoá thạch" hay "dinosaur" · "khủng long", vì câu hỏi chính là "những thứ nào là hoá thạch khủng long". Nhãn tả đặc điểm ("in rock", "in a park").
> Rà chữ tester 9/11 (N7): bản trước `alt` ba lựa chọn gọi tên ("Hộp sọ khủng long ba sừng trong đá", "Mô hình khủng long cổ dài", "Trứng khủng long trong đá"), riêng "Trứng gà trong rổ" không có chữ "khủng long", nên VoiceOver và phụ đề lộ khác biệt. Biên tập sửa `alt` cho đúng luật, không sửa ghi chú ở `_topic.md`, vì luật câu phân loại có lý do (phụ đề không được lộ đáp án) và các bài khác đã theo. `alt` của mô hình vẫn nói "model" · "mô hình" (Quy ước hình mục năm).
> Rà chữ tester 9/11 (n4): câu hỏi tiếng Việt đổi "Cái nào" thành "Những thứ nào", vì câu có nhiều đáp án, như các câu `multi_choice` khác.

#### option q4_skull
correct: true
label.en: skull in rock
label.vi: hộp sọ trong đá
image.brief: [ảnh] Hộp sọ hoá thạch khủng long ba sừng đặt lẫn trong nền đá có cây nhỏ, dựng như lúc mới tìm thấy, trưng bày trong tủ ở bảo tàng (không phải ngoài bãi đào như brief đầu), thấy rõ sừng và diềm cổ; đã cắt bỏ bảng chữ ở góc trên bên phải; không có người. Từ khoá tìm ảnh (EN): Triceratops skull fossil museum display rock
image.alt.en: A skull with horns, partly in rock
image.alt.vi: Hộp sọ có sừng, một phần còn trong đá

#### option q4_model
correct: false
feedback.en: A model is new, made by people.
feedback.vi: Mô hình là đồ mới, do người làm ra.
label.en: model in a park
label.vi: mô hình ở công viên
image.brief: Dùng lại hình `trai-dat-rat-lau-ve-truoc/tray_longneck`
image.alt.en: A model of an animal with a long neck
image.alt.vi: Mô hình một con vật cổ dài

#### option q4_hen_eggs
correct: false
feedback.en: Hen's eggs are new, not turned to rock.
feedback.vi: Trứng gà là trứng mới, chưa hoá đá.
label.en: hen's eggs
label.vi: trứng gà
image.brief: [ảnh] Mấy quả trứng gà nâu xếp trên rơm, chụp gần, cắt sát đám trứng (`Eggs (5237987733).jpg`, Wikimedia Commons, CC BY 2.0); không có tay người, không có chữ. (SK-168 A9, theo SK-166 G2: ảnh mới thay ảnh cũ "rổ mây lót vải đỏ" bị nhỏ.) Từ khoá tìm ảnh (EN): chicken eggs in straw
image.alt.en: Brown eggs in straw
image.alt.vi: Trứng nâu trên rơm

#### option q4_rock_eggs
correct: true
label.en: eggs in rock
label.vi: trứng trong đá
image.brief: [ảnh] Mấy quả trứng khủng long hoá thạch tròn lộ ra trên vách đá nâu đỏ ở nơi tìm thấy (công viên khủng long Tây Hạp, Trung Quốc); ảnh mới, khác ảnh `tray_rock_nest`; không có người, không có chữ. Từ khoá tìm ảnh (EN): dinosaur eggs fossil in situ rock
image.alt.en: Round eggs in rock
image.alt.vi: Những quả trứng tròn trong đá

### q5
id: 59f4a63f-c0e2-49f3-9641-c200c59b6867
format: single_choice
version: 1
dok: 2
prompt.en: Which bone is most likely to become a fossil?
prompt.vi: Khúc xương nào dễ thành hoá thạch nhất?
image.brief: [hình vẽ] Một khúc xương đùi to màu trắng ngà, sạch, đặt trên nền trơn, vẽ nhìn ngang, bóng mềm, gần như thật; không có chữ. Lựa chọn q5_mud vẽ cùng khúc xương này. Từ khoá tìm ảnh (EN): large animal bone isolated white background
image.alt.en: A big bone
image.alt.vi: Một khúc xương to
hint.en: Think of the first steps of how a fossil forms.
hint.vi: Em nhớ lại những bước đầu tiên khi hoá thạch hình thành nhé.
explanation_correct.en: Mud soon covers it, so it may turn to rock.
explanation_correct.vi: Bùn sớm phủ kín nó, nên nó có thể hoá thành đá.
explanation_wrong.en: Only the bone in river mud gets covered quickly.
explanation_wrong.vi: Chỉ khúc xương trong bùn sông được phủ kín sớm.
> DOK 2: áp dụng ý hai vào tình huống mới, ở thời nay. Ba lựa chọn là cùng một khúc xương ở ba chỗ; chỉ một chỗ có bùn phủ lên. Câu này cũng cho bé thấy chuyện hoá thạch không chỉ xảy ra thời khủng long, mà không nói tới tiến hoá hay loài nào khác.
> Rà chữ tester 9/11 (N1): câu cũ hỏi "could become a fossil" · "có thể thành hoá thạch", nên "trên bãi cỏ khô" cũng hợp lý (xương trên cỏ bị lũ hay đất phủ lên vẫn có thể thành hoá thạch). Câu mới hỏi "most likely" · "dễ thành hoá thạch nhất", chỉ còn một đáp án; hai giải thích nhấn ý "bùn phủ kín sớm".
> [CẦN KIỂM] Cách nói giản lược: xương được bùn cát phủ kín sớm thì dễ thành hoá thạch hơn; xương nằm phơi nắng trên mặt đất thường nứt vỡ, mục dần; xương bị con vật gặm thì vỡ vụn. Chuyên môn xác nhận nói với trẻ "một khúc xương ngày nay vùi trong bùn, sau hàng triệu năm có thể thành hoá thạch" là đúng.
#### option q5_grass
correct: false
feedback.en: In sun and wind, this bone cracks and breaks.
feedback.vi: Nắng gió làm khúc xương này nứt vỡ dần.
label.en: on dry grass
label.vi: trên bãi cỏ khô
image.brief: [hình vẽ] Cùng khúc xương to màu trắng ngà của hình câu q5, nằm trên bãi cỏ khô vàng dưới nắng, cỏ che một phần chân xương; vẽ nhìn ngang, gần như thật; không có con vật, không có người, không có chữ. Từ khoá tìm ảnh (EN): old bone lying on dry grass sunlight
image.alt.en: A bone on dry grass
image.alt.vi: Khúc xương trên bãi cỏ khô
> SK-033 (10/11 tối): hình tự vẽ thay ảnh chụp, để ba lựa chọn của câu q5 cùng là hình vẽ và cùng một khúc xương, đúng ý brief đầu. Alt giữ.

#### option q5_dog
correct: false
feedback.en: The dog will chew this bone to bits.
feedback.vi: Con chó sẽ gặm khúc xương này vụn ra.
label.en: in a dog's mouth
label.vi: trong miệng con chó
image.brief: [hình vẽ] Một con chó lông vàng nằm trên sàn, hai chân trước giữ khúc xương trắng ngà, đầu cúi gặm một đầu xương; vẽ gần như thật, cùng nét với hai lựa chọn kia; không có vòng cổ, không có người, không có chữ. Từ khoá tìm ảnh (EN): dog chewing big bone
image.alt.en: A dog chewing a bone
image.alt.vi: Con chó đang gặm xương
> SK-033 (10/11 tối): hình tự vẽ thay ảnh chụp con chó gặm xương trên thảm, để ba lựa chọn cùng là hình vẽ. Alt giữ.

#### option q5_mud
correct: true
label.en: in river mud
label.vi: trong bùn ở lòng sông
image.brief: [hình vẽ] Cùng khúc xương to màu trắng ngà của hình câu q5, nằm nửa chìm trong bùn ở lòng một con suối cạn, nước đục chảy qua, bùn đang phủ lên; vẽ nhìn ngang, gần như thật; không có người, không có chữ. Từ khoá tìm ảnh (EN): bone half buried in river mud
image.alt.en: A bone half buried in river mud
image.alt.vi: Khúc xương vùi nửa trong bùn lòng sông

### q6
id: 1c9527b2-5eef-452c-b396-5bb95500979a
format: true_false
version: 1
dok: 3
misconception: fossil_is_old_bone
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: A fossil bone is just an old bone, not rock.
statement.vi: Xương hoá thạch chỉ là xương cũ, không phải đá.
> SK-044 (14/11, A2): lời Na gộp thành một câu (mười từ, mười một tiếng).
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
image.brief: [ảnh] Một khúc xương đùi hoá thạch khủng long cổ dài màu nâu nằm trong vách đá xám ở mỏ hoá thạch (Dinosaur National Monument, Mỹ), thấy rõ đá bao quanh; không có người, không có chữ. Từ vựng `fossil` dùng lại ảnh này. Từ khoá tìm ảnh (EN): sauropod femur fossil in rock wall quarry
image.alt.en: A fossil bone in rock
image.alt.vi: Khúc xương hoá thạch trong đá
answer: false
hint.en: Remember the steps of how a fossil forms.
hint.vi: Em nhớ lại các bước hoá thạch hình thành nhé.
> SK-047 (15/11, nháp AI): gợi ý cũ hỏi "khúc xương đã thay đổi ra sao", câu trả lời ("hoá thành đá") chính là lời bác bỏ. Gợi ý mới trỏ cả quá trình (ô Hoá thạch hình thành ra sao, câu q3), bé tự tìm bước quyết định.
explanation_correct.en: The bone was buried, so it slowly turned to rock.
explanation_correct.vi: Khúc xương bị vùi kín, nên dần hoá thành đá.
explanation_wrong.en: Over a long time, buried bones turn into hard rock.
explanation_wrong.vi: Qua thời gian rất dài, xương bị vùi dần hoá thành đá cứng.
feedback_true.en: A fossil bone feels hard and heavy, like rock.
feedback_true.vi: Xương hoá thạch sờ thấy cứng và nặng như đá.
> DOK 3: bắt lỗi một lời nói bằng bằng chứng trong bài (ô Hoá thạch hình thành ra sao, phần Chơi). Lời Na đúng theo `_topic.md` mục "Câu sáu, lời Na". Đáp án Sai theo bảng Đáp án Đúng/Sai.
> Giải thích khi đúng không mở đầu bằng "Yes!" · "Đúng rồi!", vì đáp án là "No". Gợi ý hỏi về quá trình, không nói thẳng "hoá thành đá".
> [CẦN KIỂM] Như `fossil_is_old_bone`: có hoá thạch vẫn còn một phần chất của xương; với trẻ bảy đến chín tuổi, câu "Xương hoá thạch chỉ là xương cũ, không phải đá" được coi là sai. "Cứng và nặng như đá" cần chuyên môn xác nhận.

## Từ vựng

### fossil
id: bb1cc34a-7ab0-4b5c-8e57-d1c83f67a41d
tier: core
term.en: fossil
term.vi: hoá thạch
example.en: This fossil bone turned to rock long ago.
example.vi: Khúc xương hoá thạch này đã hoá thành đá từ rất lâu.
image.brief: Dùng lại hình `hoa-thach-ke-chuyen-khung-long/q6`
image.alt.en: A fossil bone in rock
image.alt.vi: Khúc xương hoá thạch trong đá

### skeleton
id: efbf8e8f-2c13-4b94-b6a4-1c43aa61e29d
tier: core
term.en: skeleton
term.vi: bộ xương
example.en: A skeleton is all the bones of an animal.
example.vi: Bộ xương là tất cả các khúc xương của một con vật.
image.brief: Dùng lại hình `trai-dat-rat-lau-ve-truoc/t_rex`
image.alt.en: A T. rex skeleton in a museum
image.alt.vi: Bộ xương khủng long bạo chúa trong bảo tàng

### footprint
id: c42e05f5-515a-4c6f-b732-f18dd62a33cb
tier: core
term.en: footprint
term.vi: dấu chân
example.en: A dinosaur footprint in mud turned to rock.
example.vi: Dấu chân khủng long trên bùn đã hoá thành đá.
image.brief: Dùng lại hình `hoa-thach-ke-chuyen-khung-long/tray_rock_print`
image.alt.en: A dinosaur footprint in rock
image.alt.vi: Dấu chân khủng long in trên đá
> [CẦN KIỂM] Giản lược như ô Dấu chân và trứng: dấu chân in trên bùn mềm, được phủ kín, rồi dần hoá thành đá.

> SK-134 (08/12): bỏ từ vựng `palaeontologist` (id `9f0a1bc2-ff14-41e3-bb6c-52e2827c36e1`, extra; ảnh bàn tay nhà cổ sinh vật học ở mục chọn ảnh `vocab.palaeontologist` thành mồ côi, designer gỡ). Lý do K14: từ không còn ở Học (ô Hình thành bỏ ví dụ "a palaeontologist digs them up") và là thuật ngữ thứ tư của bài. *Đá và đất* tự dạy từ này ở bài của nó.

### museum
id: 730bc015-7d13-48c9-86fd-b353b8c25862
tier: extra
term.en: museum
term.vi: bảo tàng
example.en: You can see fossils at a museum with your family.
example.vi: Em có thể cùng gia đình đi xem hoá thạch ở bảo tàng.
image.brief: Dùng lại hình `hoa-thach-ke-chuyen-khung-long/q2_museum`
image.alt.en: Inside a museum
image.alt.vi: Bên trong bảo tàng
> Câu ví dụ theo mục An toàn của `_topic.md`: khuyến khích bé xem hoá thạch ở bảo tàng cùng gia đình, không khuyên bé tự đào hay mang hoá thạch về nhà.

## Thưởng

### fossil_poop
id: 4ae4690a-fbe3-4482-bd6b-0609cffa9de1
set: dinosaurs
rarity: common
name.en: Fossil poop
name.vi: Phân hoá thạch
tag.en: Turned to rock
tag.vi: Đã hoá thành đá
fact.en: Scientists study fossil dinosaur poop. It shows what they ate.
fact.vi: Các nhà khoa học nghiên cứu cả phân khủng long hoá thạch. Nó cho biết khủng long đã ăn gì.
image.brief: [ảnh] Một khối phân khủng long hoá thạch màu nâu xám, mặt sần, trông như một hòn đá dài, chụp gần trên nền trơn; cắt bỏ nhãn, thước đo và chữ. Từ khoá tìm ảnh (EN): coprolite fossil dinosaur dung specimen
image.alt.en: Fossil dinosaur poop
image.alt.vi: Phân khủng long hoá thạch
> [CẦN KIỂM] Phân hoá thạch (coprolite) cho các nhà khoa học biết con vật đã ăn gì, ví dụ có mảnh xương hay mảnh thực vật bên trong (biên tập nhớ, chưa tra nguồn). Thẻ nối sang bài bốn (khủng long ăn gì).
> Thẻ theo `_topic.md` mục "Thẻ thưởng". Nếu Duy thấy chữ "poop" · "phân" không hợp, thay bằng thẻ dấu chân hoá thạch. `rarity: common` như mặc định; PM chốt nếu bộ `dinosaurs` cần thẻ hiếm.

## Ghi chú cho hoạ sĩ

- **Loại hình** theo Quy ước hình của `_topic.md` (Duy 9/11, chốt thêm 10/11): ảnh chụp thật, ảnh mô hình, tranh phục dựng khoa học, sơ đồ ghép ảnh. Đồ vật không có ảnh miễn phí hợp lệ thì designer vẽ minh hoạ gần thực tế (hình tự vẽ, `[hình vẽ]`, credit "Science Kids"). Không hoạt hình, không giấy cắt cho hình nội dung; không lấy hình AI từ nguồn ngoài. Hình không có chữ, kể cả nhãn chữ song ngữ ở phần Học. Na và giao diện vẫn theo phong cách E. Bài này có chín hình tự vẽ:
  - designer vẽ 10/11: `explore_forms` (ba khung), câu q1 (khung hai), câu q3 (khung một), câu q5 và lựa chọn q5_mud (cùng một khúc xương);
  - 10/11 tối: lựa chọn q3_dig (khung ba, xuất thành file riêng), q3_museum (khung thứ tư: xương hoá thạch trong tủ kính), q5_grass, q5_dog (cùng khúc xương của câu q5).
  - Câu q2 (hộp sọ khủng long bạo chúa trên nền tối) là ảnh designer làm tối nền; file chọn ảnh ghi là hình ghép một phần, brief giữ nhãn `[ảnh]`.
- **Hoá thạch dùng thật hay bản đúc đều được.** `alt` không nói "xương thật". Mô hình và tranh có `alt` nói rõ "A model of…", "A painting of…".
- **An toàn:**
  - khung một của `explore_forms` chỉ có xương sạch nằm trong bùn, không có thịt, không có xác con vật;
  - không có người và khủng long còn sống trong cùng một hình; người chỉ có ở khung ba của `explore_forms`, hình q3_dig (cùng khung ba) và ảnh từ `palaeontologist` (nhà cổ sinh vật học, chỉ thấy bàn tay);
  - không có trẻ em nhận ra được; hình con chó, ảnh xương gà, trứng gà không có người;
  - khủng long đồ chơi và mô hình ở công viên không thấy nhãn hiệu; không dùng hình từ phim.
- **Đúng khoa học:**
  - bộ xương khủng long bạo chúa dựng lưng nằm ngang, đuôi không chạm đất; tránh bộ xương dựng kiểu cũ đứng thẳng như người;
  - thằn lằn bay và bò sát biển (câu w1) mỗi con một hình riêng trên nền trơn, không đặt chung cảnh với khủng long, không có nhãn "khủng long";
  - mô hình bên phải ô `explore_pictures` phải đúng loài và cùng tư thế với bộ xương bên trái.
- **Hình không lộ đáp án:**
  - hình câu hỏi không có chữ; cắt hoặc che mọi biển tên trong bảo tàng;
  - câu q2: hình câu hỏi là hộp sọ khủng long bạo chúa trên nền tối, không thấy phòng trưng bày (10/11 tối); hình lựa chọn bảo tàng không có bộ xương khủng long;
  - câu q4: hình câu hỏi là bộ dụng cụ tìm hoá thạch trên nền trắng, không có hoá thạch (ảnh Duy duyệt, SK-033);
  - khung một và khung hai của `explore_forms` có file vẽ riêng (câu q3, câu q1), không có chữ.
- **Cùng khung, cùng kiểu trong một câu:** q1 (cát, bùn, đá trên nền trơn), q5 (cùng một khúc xương ở ba chỗ), các lựa chọn của w1 (ba tranh nền kem của kệ Chơi bài hai).
  - Câu q3 và q5 (10/11): trước đây đáp án đúng là hình vẽ duy nhất giữa hai ảnh chụp. Đã xử lý 10/11 tối: designer vẽ thêm q3_dig, q3_museum, q5_grass, q5_dog cùng nét, nên ba lựa chọn của mỗi câu đều là hình vẽ. Chữ của hai câu không đổi; alt q3_museum đổi theo hình.
- **Kệ Chơi** chín hình cùng khung, mỗi hình một vật (SK-079: còn tám thẻ, bỏ `tray_rock_tooth`). Ba thẻ giỏ "Không phải hoá thạch" (trước là món bẫy) cố ý giống thẻ hoá thạch: dấu chân chó trên cát ướt chụp cùng góc từ trên xuống như `tray_rock_print` (không dùng dấu chân chim, rà chữ tester 9/11 N4); xương gà chụp gần như xương hoá thạch. Đừng vẽ ba món bẫy khác hẳn kiểu.
- **Gần với trẻ Việt Nam:** cây vạn tuế (w3), ếch trên lá sen, con trâu, xương gà, trứng gà trong ổ rơm (SK-168), cánh đồng lúa Việt Nam. Ảnh Duy duyệt (SK-033) không có sân chùa, mâm cơm hay rặng tre như brief đầu. Ảnh bảo tàng ở Việt Nam nếu có ảnh dùng được [CẦN KIỂM].
- **Ảnh cần tìm (hai mươi bảy; rà chéo 9/11):**
  - Khởi động (một): cảnh bờ biển thời khủng long (câu w1). Ba lựa chọn w1, con gà (w2), cây vạn tuế và ba lựa chọn w3 đều dùng lại bài một, bài hai.
  - Học (hai): ba khung `explore_forms` (tính một bức; designer tự vẽ 10/11); bộ xương khủng long ba sừng cho nửa trái `explore_pictures`. `explore_bones` dùng lại bộ xương khủng long bạo chúa của bài một; `explore_tracks` dùng lại một ảnh của kệ Chơi (`tray_rock_trackway`), không còn ghép hai ảnh (rà chữ 9/11, tester n11).
  - Chơi (chín): cả chín món. SK-079 còn tám thẻ (bỏ răng trong đá); ảnh giỏ đều dùng lại.
  - Quiz (mười bốn): ba lựa chọn q1; q2_museum, q2_zoo; hình câu hỏi q4, q4_skull, q4_hen_eggs, q4_rock_eggs; hình câu hỏi và ba lựa chọn q5 (hình câu hỏi và q5_mud là hình tự vẽ 10/11; q5_grass, q5_dog là hình tự vẽ 10/11 tối); hình câu q6. Từ 10/11 tối thêm ba hình không có trong danh sách 9/11: ảnh hộp sọ (câu q2), hình vẽ q3_dig và q3_museum.
  - Thưởng (một): phân hoá thạch.
- **Dùng lại trong bài** (`brief` ghi "Dùng lại hình `hoa-thach-ke-chuyen-khung-long/<key>`"):
  - khung một, hai của `explore_forms`: từ 10/11 là hai file vẽ riêng, hình câu q3 (khung một) và hình câu q1 (khung hai); lựa chọn q3_covered dùng lại hình câu q1; lựa chọn q3_dig là khung ba xuất thành file riêng (10/11 tối); từ vựng `palaeontologist` nay là ảnh chụp riêng (ảnh cũ của q3_dig), không dùng lại hình nào;
  - `tray_rock_trackway` cho `explore_tracks`; `tray_rock_print` cho từ vựng `footprint`; ảnh câu q6 cho từ vựng `fossil`; `q2_museum` cho từ vựng `museum`.
- **Dùng lại từ bài khác:**
  - bài một: bộ xương khủng long bạo chúa `t_rex` (`explore_bones`, từ `skeleton`; từ 10/11 tối câu q2 và q3_museum không dùng ảnh này nữa); con trâu `w1_buffalo`, mô hình voi ma mút `tray_mammoth`, ếch `q3_frog`, cây vạn tuế `q3_cycad` (câu w3); ruộng lúa `q2_rice` (q2_field); mô hình khủng long cổ dài `tray_longneck` (q4_model); khủng long đồ chơi `q6` (món `tray_toy`, dùng nguyên ảnh). `explore_pictures` nay là một ảnh riêng có cả bộ xương và mô hình (SK-033), không dùng lại `w1_triceratops`;
  - bài hai: ba tranh nền kem `tray_pterosaur`, `tray_sea_reptile`, `tray_triceratops` (ba lựa chọn w1); gà mái `w3_hen` (câu w2); con mèo `w3_cat` (giỏ "Không phải hoá thạch", SK-079).
  - bài một (SK-079): `t_rex` thêm chỗ dùng ở giỏ "Hoá thạch".
- **Bài bốn dùng lại hình của bài này** (bảng hình dùng chung ở `_topic.md`): `tray_rock_print`, `tray_sand_prints`, `tray_rock_bone`, `tray_rock_egg`, `tray_rock_nest`, câu q4 (dụng cụ ở bãi đào). Khủng long đồ chơi (lựa chọn w1_toy bài bốn) trỏ thẳng về ảnh gốc `q6` bài một, không qua món `tray_toy`. Thẻ thưởng bài bốn ("Trứng khủng long", key `long_neck_egg`) dùng nguyên ảnh `tray_rock_egg` (trứng Dendroolithus), không ghép với vật nào để so kích thước (Duy chốt 10/11).
- **Màu:**
  - Học: xương và răng `nau_dat`, dấu chân và trứng `gi_dong`, hoá thạch hình thành `vang_hoe`, hình khủng long `do_son`.
  - Chơi (giỏ, SK-079): Hoá thạch `nau_dat`, Không phải hoá thạch `cham`.
- **Màn giỏ (SK-079):** hai giỏ, tám thẻ (kệ ba hàng, spec designer). Ảnh giỏ: "Hoá thạch" bộ xương khủng long bạo chúa (ảnh `t_rex` bài một, cùng ảnh ô Học `explore_bones`); "Không phải hoá thạch" con mèo `w3_cat` của bài hai. Không trùng ảnh thẻ, không ảnh mới. Bỏ thẻ `tray_rock_tooth` (không bài nào trỏ; mục chọn ảnh `tray.tray_rock_tooth` không còn chỗ trỏ, designer bỏ được).
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ; SK-079, dự kiến theo brief, chốt sau khi chạy `images check`):

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `trai-dat-rat-lau-ve-truoc/t_rex` bộ xương khủng long bạo chúa | ô Học `explore_bones`, từ `skeleton`, giỏ | 3 |
  | `tray_rock_trackway` đường dấu chân | thẻ, ô Học `explore_tracks` | 2 |
  | `tray_rock_print` dấu chân trong đá | thẻ, từ `footprint` | 2 |
  | `khung-long-la-gi/w3_cat` con mèo | giỏ | 1 |
  | `tray_rock_egg`, `tray_rock_nest`, `tray_rock_bone`, `tray_chicken_bone`, `tray_sand_prints`, `trai-dat-rat-lau-ve-truoc/q6` (thẻ `tray_toy`) | thẻ | 1 mỗi ảnh |
- **Nguồn ảnh** theo SK-033: ghi nguồn, tác giả, giấy phép; ưu tiên kho mở và bộ sưu tập mở của bảo tàng. Pinterest chỉ để tham khảo, không làm nguồn.
- Ý chính chưa có trường hình trong schema v1. Gợi ý nếu sau này có màn tóm tắt: (1) ổ trứng và dấu chân trong đá; (2) ba khung `explore_forms`; (3) bộ xương cạnh mô hình.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (`explore`, bốn nhóm), `word_list` (`new_words`, ba từ core).
  - Chơi: `sort_into_groups` (`tray`, SK-079): **hai** giỏ cùng lúc (`tray_fossils` năm thẻ, `tray_not_fossils` ba thẻ), **tám thẻ**, không món bẫy; giỏ và thẻ có nhãn chữ EN/VI; mọi thẻ có `feedback`. Khoá giỏ `tray_fossils` mới (ba nhóm cũ gộp lại).
  - Khởi động: `single_choice` (w1), `true_false` (w2, đáp án Đúng, có hình), `single_choice` (w3). Mọi câu có hình ở câu hỏi, mọi lựa chọn có hình.
  - Quiz: `single_choice` ×4 (q1, q2, q3, q5), `multi_choice` (q4), `true_false` (q6, `speaker: na`, đáp án Sai). Ba format, đều hiện được ở app 0.1.0. Không dùng `fill_blank_bank` (Duy 9/11, thẻ từ chưa có hình).
  - DOK q1 đến q6: 1, 1, 2, 2, 2, 3 (Discoverer 2·3·1). Câu có `misconception`: q6, key `fossil_is_old_bone`.
- **Luật hình (Duy 9/11) máy chưa kiểm:** `content/rules.json` của Discoverer để `image_required: []`. Biên tập đã tự kiểm: ba câu Khởi động, sáu câu Quiz đều có `image` ở câu hỏi; hai mươi hai lựa chọn đều có `image`; tám thẻ và hai giỏ Chơi (SK-079), bốn ô Học, năm từ vựng, một thẻ đều có `image`.
- **Tham chiếu:**
  - `topic: khung-long` → `topic_id`.
  - w1, w2: `recall_from.lesson: khung-long/khung-long-la-gi` → `lesson_id` của bài hai. w3: `recall_from.lesson: khung-long/trai-dat-rat-lau-ve-truoc` → `lesson_id` của bài một. Hai bài đã có id; slug đúng (rà chéo 9/11).
  - `misconception: fossil_is_old_bone` → `misconception_id` trong `_topic.md` (đã có id).
  - `group:` trỏ giỏ của `tray`; `term_keys` trỏ Từ vựng. Mọi key duy nhất trong bài.
- **Vị trí đáp án đúng:** hết hiệu lực 15/11 (SK-047, app xáo lựa chọn và kệ Chơi).
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, SK-079):** mở màn → tự đọc `start`; Xương gà vào giỏ "Hoá thạch" → thẻ trượt về kệ, hiện `feedback` "Did this bone come from long ago, or today?"; sai lần hai → giỏ "Không phải hoá thạch" sáng; Xương đã hoá thành đá vào "Hoá thạch" → thẻ vào giỏ, đọc tên giỏ; xếp hết tám thẻ → `done`, mũi tên sang Quiz. Kệ tám thẻ: ba hàng.
- **Số từ EN trên một màn** (đếm như bài mẫu: trạng thái nhiều chữ nhất):
  - Học khoảng ba mươi tám từ: mục tiêu 7, hướng dẫn 3, bốn nhãn 13, câu dài nhất 10 (ô Hoá thạch hình thành ra sao), ô Từ mới 5. Vượt ba mươi vì có ô thứ tư, như `_topic.md` đã dự kiến. Cách giảm nhẹ nhất: bỏ `title` của `word_list` (bớt 2), đổi nhãn ô bốn thành "Models and pictures" (bớt 1).
  - Khởi động: mọi màn dưới ba mươi từ.
  - Quiz: q3 và q4 nhiều nhất, khoảng ba mươi hai từ. q3: câu hỏi 11, ba nhãn 12, gợi ý 9. q4: câu hỏi 5, hướng dẫn 5, bốn nhãn 12, gợi ý 10. Nếu PM muốn đúng ba mươi, q3 đổi nhãn "dug out of rock" thành "dug up" · "được đào lên". Các câu khác từ hai mươi mốt đến ba mươi.
  - Chơi (giỏ, SK-079) khoảng bốn mươi từ: tám tên thẻ 25, hai tên giỏ 3, lời dài nhất 12 (`done`), lệnh 6. Cả hai thứ tiếng in nhãn EN trên thẻ (spec designer), nên tên thẻ dài nhất "Line of footprints in rock" (năm từ) cần xem hai dòng trên ô 108.
- **Đếm câu bằng máy:** `sentencesOf` tách câu sau dấu chấm của "T." trong "T. rex", nên số từ đếm ra ít hơn thật; mọi câu có "T. rex" vẫn dưới mười từ khi đếm tay. [Nghe thử] giọng EN đọc "T. rex" liền một hơi (bảng Tên gọi).
- **Từ EN có thể ngoài Starters/Movers** (theo trí nhớ của biên tập, cần đối chiếu danh sách Cambridge):
  - từ mới của bài: fossil, skeleton, footprint, palaeontologist, museum;
  - từ của chủ đề: dinosaur, reptile, Triceratops, T. rex, mammoth, buffalo, timeline;
  - từ khác: buried, millions, skull, model, painting, guess, colours, study, scientists, covered, digging, kept, plastic, poop, hen's, safe, heavy.

  Phần lớn có hình đi kèm hoặc là từ mới của bài.
- **Chính tả Anh:** palaeontologist, colours.
- **Không dùng dấu "—"** và không có ký hiệu trong chuỗi tiếng Việt; không có chữ tiếng Anh trong chuỗi VI.
- **Bộ thẻ `set: dinosaurs`:** ios-dev đã thêm khoá `collectible.set.dinosaurs` "Dinosaur cards" · "Thẻ khủng long" (SK-033, 9/11).
- **Câu w1 đã đổi nhãn** (rà chéo 9/11, luật câu phân loại): ba nhãn tả cách di chuyển ("flew with big wings", "walked on strong legs", "swam with flippers", theo thứ tự trong file), `alt` tả đặc điểm; key lựa chọn và đáp án không đổi. Ghi chú vị trí đáp án của rà chữ 9/11: hết hiệu lực 15/11 (SK-047, app xáo). Ba hình dùng lại ba tranh nền kem của bài hai.
- **Đề xuất khi app hiện được `order_sequence`** (GĐ 1 S4): câu q3 nên đổi thành câu sắp thứ tự ba thẻ, dùng ba khung của `explore_forms`: "bones in mud" · "covered by mud and sand" · "dug out of rock". Khi đổi thì tăng `version`.
- **Asset:** không có audio và `asset` trong markdown; máy điền khi chạy `tts` và `assets`. Na là asset chung của app.
