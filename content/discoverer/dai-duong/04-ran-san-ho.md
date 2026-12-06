---
id: 3d6b16ed-98ad-46f4-8511-89ed151b411f
topic: dai-duong
slug: ran-san-ho
order: 4
stage: core
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: Coral reefs
vi: Rạn san hô
> Khớp từng chữ danh mục (`new-oceans` bài 4; SK-066 mục A).

## Mục tiêu
en: I can explain how corals build a reef.
vi: Em giải thích được san hô xây rạn thế nào.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-066, ngày 23/11/2026. Mọi dòng `id:` để trống; phiên chính chạy `ids` sau bài 3 (câu w1 trỏ bài 3).
> G1–G5: tên bài, Mục tiêu, ý chính chỉ nói con vật và nơi sống tự nhiên. Ví dụ Việt Nam (Nha Trang, Côn Đảo) đứng cạnh nước Úc, biển Ca-ri-bê, Biển Đỏ.
> Kế thừa: ô Học đầu nhắc lại Explorer #4 bài 5 (rạn san hô ấm, có rất nhiều cá), một ví dụ, rồi đào sâu.
> Không dạy: san hô bị hại, tẩy trắng, nước ấm lên (#14 bài 4, Scientist #9; Quyết định 7, kể cả ô Học); phân loại pô-líp (Scientist #8); san hô sinh sản; quang hợp (Quyết định 13: chỉ một câu "tảo dùng ánh nắng làm thức ăn", không chữ "quang hợp").

## Ý chính
1.en: Corals are tiny animals called polyps. They live together in huge groups.
1.vi: San hô là những con vật tí hon gọi là pô-líp. Chúng sống cùng nhau thành đàn rất đông.
2.en: Each polyp builds a stony skeleton around itself. Skeletons pile up into a reef.
2.vi: Mỗi pô-líp xây quanh mình một bộ khung cứng như đá. Rất nhiều bộ khung chồng lên nhau thành rạn.
3.en: A coral reef is home to many animals. Fish, turtles, shrimp and snails live there.
3.vi: Rạn san hô là nhà của rất nhiều loài vật: cá, rùa, tôm, ốc.
> Ba ý của SK-066 bài 4, sửa chữ, không đổi ý. Mỗi ý hai câu, câu dài nhất tám từ EN. Đi từ con vật tí hon (pô-líp), tới thứ chúng xây (bộ khung, rạn), tới cả một nơi sống (nhà của nhiều loài).
> Ý một dùng từ "polyp" (SK-066 cho chọn "polyp" hay "tiny animal"): một từ ngắn, dễ đọc, là tên đúng; VI viết "pô-líp" để máy đọc đúng.
> [CẦN KIỂM] San hô tạo rạn là động vật; mỗi khối san hô là một tập đoàn gồm rất nhiều pô-líp; pô-líp tiết ra bộ khung đá vôi. Rạn lớn lên chậm, thường vài mi-li-mét tới vài xăng-ti-mét mỗi năm.

## Khởi động

> Ba câu, DOK một, mọi câu có hình ở câu hỏi và mọi lựa chọn (bảng Khởi động ở `_topic.md`):
> - w1 ôn bài 3 (hôm trước): Mặt Trăng kéo nước biển làm ra thuỷ triều.
> - w2 ôn *Mặt Trời là ngôi sao gần ta nhất* (chín bài trước, khoảng một tuần): Mặt Trời cho ánh sáng và hơi ấm. Giải thích khi đúng bắc cầu: san hô cũng cần ánh sáng, hơi ấm đó.
> - w3 ôn ý Explorer #4 bài 5 bằng `prior_knowledge`: rạn san hô ấm và có rất nhiều cá. Câu khẳng định Sai.

### w1
id: e704b09f-3b93-40ca-aebc-1b8039630ade
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: dai-duong/song-va-thuy-trieu
prompt.en: What makes the tide come in each day?
prompt.vi: Cái gì làm nước triều lên mỗi ngày?
image.brief: Dùng lại hình `q5_high` ở bài `dai-duong/song-va-thuy-trieu`. Từ khoá tìm ảnh (EN): Hopewell Rocks high tide summer
image.alt.en: Sea water all around tall rocks at high tide
image.alt.vi: Nước biển dâng quanh các cột đá lúc triều lên
hint.en: Think of high tide on a calm day.
hint.vi: Em nghĩ tới lúc triều lên vào ngày lặng gió nhé.
explanation_correct.en: The Moon pulls on the sea every day.
explanation_correct.vi: Ngày nào Mặt Trăng cũng kéo nước biển.
explanation_wrong.en: The answer is the Moon. Its pull makes tides.
explanation_wrong.vi: Đáp án là Mặt Trăng. Mặt Trăng kéo nước làm ra thuỷ triều.
> Câu nhớ lại ý chính ba bài 3. Ba ảnh chụp, đều đã gặp ở bài 3 (câu q1). Hình câu hỏi là nước triều lên (vật được hỏi), không phải lựa chọn nào.

#### option w1_wind
correct: false
feedback.en: Wind makes waves, but tides come even with no wind.
feedback.vi: Gió làm ra sóng, nhưng không có gió triều vẫn lên.
label.en: the wind
label.vi: gió
image.brief: Dùng lại hình `q3_wind` ở bài `thoi-tiet-va-thien-tai/mua-mua-bao`. Từ khoá tìm ảnh (EN): palm trees bending storm wind beach
image.alt.en: Palm trees bending in strong wind
image.alt.vi: Hàng dừa cong rạp trong gió mạnh

#### option w1_moon
correct: true
label.en: the Moon's pull
label.vi: Mặt Trăng kéo
image.brief: Dùng lại hình `q1_moon` ở bài `he-mat-troi/trai-dat-quay-quanh-mat-troi-mot-nam`. Từ khoá tìm ảnh (EN): full moon sharp black sky NASA
image.alt.en: A bright full Moon in a black sky
image.alt.vi: Trăng tròn sáng trên nền trời đen

#### option w1_rain
correct: false
feedback.en: Rain falls on the sea, but it makes no tide.
feedback.vi: Mưa rơi xuống biển, nhưng không làm ra thuỷ triều.
label.en: rain
label.vi: mưa
image.brief: Dùng lại hình `q1_rain` ở bài `be-mat-trai-dat/nui-lua`. Từ khoá tìm ảnh (EN): heavy rain house garden
image.alt.en: Heavy rain falling
image.alt.vi: Mưa to đang rơi

### w2
id: d0f08131-4910-44df-8bd5-269ecefd26a7
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat
prompt.en: The Sun gives us light and warmth.
prompt.vi: Mặt Trời cho ta ánh sáng và hơi ấm.
image.brief: Dùng lại hình `explore_light` ở bài `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat`. Từ khoá tìm ảnh (EN): sunbeams forest morning light
image.alt.en: Sunbeams shining down through a forest
image.alt.vi: Tia nắng chiếu xuyên qua tán rừng
answer: true
hint.en: Think of a sunny day at the beach.
hint.vi: Em nghĩ tới một ngày nắng ở bãi biển nhé.
explanation_correct.en: Corals need that light and warmth, too.
explanation_correct.vi: San hô cũng cần ánh sáng và hơi ấm đó.
explanation_wrong.en: The Sun gives Earth light and warmth.
explanation_wrong.vi: Mặt Trời cho Trái Đất ánh sáng và hơi ấm.
feedback_false.en: Sunshine lights up the day and warms us.
feedback_false.vi: Nắng làm sáng ngày và sưởi ấm mình.
> Câu đúng chữ câu chính ô `explore_light` của *Mặt Trời là ngôi sao gần ta nhất*; hình là ảnh gốc của ô đó. Giải thích khi đúng dẫn vào ô Biển ấm.

### w3
id: 4047e682-feda-42fa-9fd2-3a7352884675
format: true_false
version: 1
dok: 1
recall_from.kind: prior_knowledge
recall_from.note.en: Prior knowledge. Coral reefs are warm and full of fish.
recall_from.note.vi: Kiến thức nền. Rạn san hô ấm và có rất nhiều cá.
prompt.en: Coral reefs are cold and have few fish.
prompt.vi: Rạn san hô lạnh và có rất ít cá.
image.brief: Dùng lại hình `tray_deep_ocean` ở bài `da-va-dat/vo-trai-dat`. Từ khoá tìm ảnh (EN): open ocean deep blue horizon no land
image.alt.en: Deep blue ocean with no land
image.alt.vi: Đại dương xanh thẫm, không thấy đất liền
answer: false
hint.en: Think of a reef in a picture book.
hint.vi: Em nghĩ tới rạn san hô trong sách tranh nhé.
explanation_correct.en: Coral reefs are warm and full of fish.
explanation_correct.vi: Rạn san hô ấm và có rất nhiều cá.
explanation_wrong.en: Reefs are warm, and busy with fish.
explanation_wrong.vi: Rạn san hô ấm áp, đông vui cá.
feedback_true.en: Reefs grow in warm water, full of life.
feedback_true.vi: Rạn san hô ở vùng nước ấm, đầy sự sống.
> Ý Explorer #4 bài 5 (ý chính hai bài đó) hỏi bằng `prior_knowledge`. Câu khẳng định, đáp án Sai; `explanation_correct` đứng một mình được. Hình là mặt đại dương (không thấy rạn), nên không lộ đáp án.

## Học

> Bốn ô: ô đầu nhắc lại Explorer và nói nơi rạn mọc, ba ô sau ứng với ba ý chính:
> - Biển ấm: nhắc lại Explorer #4 bài 5 (ví dụ một); câu chính là Học gợi ý "san hô cần nước ấm, nông, trong và có nắng"; ví dụ ba là câu duy nhất của bài về tảo (Quyết định 13; nối bài 8); ví dụ bốn là câu hỏi dẫn vào bài và vào câu q6.
> - Con vật tí hon (ý chính một): ảnh cận cảnh pô-líp xoè xúc tu; ví dụ hai là bằng chứng "san hô bắt thức ăn" (gợi ý câu q1, q6 trỏ vào đây).
> - Bộ khung cứng (ý chính hai): ví dụ ba, bốn là Học gợi ý "rạn lớn lên rất chậm, mất rất nhiều năm".
> - Nhà của nhiều loài (ý chính ba): ví dụ ba, bốn đặt Việt Nam cạnh nước Úc, biển Ca-ri-bê, Biển Đỏ (G5).
> Ghép ý chính với ô (`KeyPointPictures.match`, tính tay, bảng ở `_topic.md`): ý một ghép ô Con vật tí hon (coral, tiny, animal, call, polyp), ý hai ghép ô Bộ khung cứng (polyp, build, stony, skeleton, around, itself), ý ba ghép ô Nhà của nhiều loài (coral, reef, hom, animal). Ô Biển ấm không ghép.

### explore
id: 463295ff-c698-47c2-bb05-41821b0e4905
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_warm
label.en: Warm seas
label.vi: Biển ấm
color: cham
sentence.en: Coral reefs grow in warm, shallow, sunny seas.
sentence.vi: Rạn san hô mọc ở vùng biển ấm, nông và nhiều nắng.
image.brief: [ảnh] Rạn san hô nông nhìn sát mặt nước hoặc ngay dưới mặt nước: nước trong xanh ngọc, nắng chiếu thành vệt, thấy mảng san hô nâu, vàng, tím dưới đáy; ưu tiên NOAA hoặc U.S. Fish and Wildlife Service (phạm vi công cộng); không người, không thuyền, không san hô trắng bệch, không rác, không chữ. Khác ảnh `explore_reef_home` (ảnh đó đông cá, có rùa). Thẻ q2 (hình câu hỏi), lựa chọn `q5_warm` dùng lại. Từ khoá tìm ảnh (EN): shallow coral reef sunlight clear water
image.alt.en: A sunny reef in clear, shallow water
image.alt.vi: Rạn san hô trong làn nước nông, trong, đầy nắng
examples.1.en: reefs are full of colour and fish
examples.1.vi: rạn san hô đầy màu sắc và rất nhiều cá
examples.2.en: corals need clear water and sunshine
examples.2.vi: san hô cần nước trong và ánh nắng
examples.3.en: tiny algae inside corals use sunlight for food
examples.3.vi: tảo tí hon sống trong san hô dùng ánh nắng làm thức ăn
examples.4.en: is coral a plant, a rock or an animal?
examples.4.vi: san hô là cây, là đá hay là con vật?
> Ví dụ ba là câu duy nhất về tảo (Quyết định 13): không "photosynthesis", "quang hợp".
> [CẦN KIỂM] San hô tạo rạn ở vùng nhiệt đới sống ở nước ấm (khoảng hai mươi tới ba mươi độ), nông (thường dưới năm mươi mét), trong. Ở biển sâu lạnh cũng có san hô sống không cần nắng, nhưng phần lớn không xây rạn đá mà mọc thành bụi, rừng hình cây, quạt (NOAA Fisheries, deep-sea coral habitat; sửa theo tester SK-066 vòng 3); chữ cho trẻ nói về rạn san hô nước ấm, câu q5 hỏi "most likely".

#### group explore_polyp
label.en: Tiny animals
label.vi: Con vật tí hon
color: do_son
sentence.en: A coral is made of many tiny animals called polyps.
sentence.vi: Mỗi khối san hô gồm rất nhiều con vật tí hon gọi là pô-líp.
image.brief: [ảnh] Chụp rất gần (macro) một mảng san hô sống: thấy rõ nhiều pô-líp nhỏ như những bông hoa đang xoè xúc tu, mỗi con có miệng ở giữa; ưu tiên NOAA (phạm vi công cộng); không tay người, không chữ, thước, số. Lựa chọn `q1_animal` dùng lại. Từ khoá tìm ảnh (EN): coral polyps tentacles close up macro
image.alt.en: Close-up of tiny coral polyps
image.alt.vi: Cận cảnh những pô-líp san hô tí hon
examples.1.en: each polyp has a mouth and tiny arms
examples.1.vi: mỗi pô-líp có một cái miệng và những xúc tu nhỏ
examples.2.en: at night, they catch tiny bits of food
examples.2.vi: ban đêm, chúng bắt những mẩu thức ăn tí hon
examples.3.en: corals look like plants, but they are animals
examples.3.vi: san hô trông như cây, nhưng là con vật
examples.4.en: thousands of polyps live side by side
examples.4.vi: hàng nghìn pô-líp sống sát bên nhau
> Ví dụ hai là bằng chứng cho câu q1, q6 (san hô bắt thức ăn như con vật). Ví dụ ba sửa `coral_is_a_plant` ngay ở ô Học.
> [CẦN KIỂM] Nhiều loài pô-líp san hô xoè xúc tu bắt sinh vật phù du vào ban đêm; một khối san hô có thể có hàng nghìn tới hàng triệu pô-líp.

#### group explore_skeleton
label.en: Stony skeleton
label.vi: Bộ khung cứng
color: nau_dat
sentence.en: Each polyp builds a stony skeleton around itself.
sentence.vi: Mỗi pô-líp xây quanh mình một bộ khung cứng như đá.
image.brief: [ảnh] Cận cảnh một khối san hô cứng còn sống dưới nước (san hô khối hoặc san hô sao), thấy rõ mặt cứng có rất nhiều ô nhỏ tròn hay sao, mỗi ô là chỗ ở của một pô-líp; màu tự nhiên (nâu, vàng, xanh), **không trắng bệch**; ưu tiên NOAA; không tay người, không chữ. Khác ảnh thẻ `brain_coral_card` (san hô não). Thẻ Chơi `tray_hard_coral`, lựa chọn `q3_hard`, từ `skeleton` dùng lại. Từ khoá tìm ảnh (EN): hard coral close up corallites
image.alt.en: Hard coral with many tiny cups
image.alt.vi: San hô cứng có rất nhiều ô nhỏ
examples.1.en: the skeleton is hard, like stone
examples.1.vi: bộ khung cứng như đá
examples.2.en: new polyps build on top of old skeletons
examples.2.vi: pô-líp mới xây tiếp lên trên bộ khung cũ
examples.3.en: a reef grows very slowly, year after year
examples.3.vi: rạn lớn lên rất chậm, năm này qua năm khác
examples.4.en: the biggest reef took thousands of years to grow
examples.4.vi: rạn lớn nhất phải mất hàng nghìn năm mới thành
> Ví dụ ba, bốn là Học gợi ý "rạn lớn lên rất chậm" (so sánh bằng thời gian, không số đo).
> [CẦN KIỂM] Phần rạn san hô Great Barrier đang sống hình thành trong khoảng sáu tới tám nghìn năm qua, trên nền những rạn cũ hơn nhiều. San hô khối lớn lên vài mi-li-mét mỗi năm; san hô nhánh có thể vài xăng-ti-mét.

#### group explore_reef_home
label.en: Busy home
label.vi: Nhà của nhiều loài
color: vang_hoe
sentence.en: A coral reef is home to many sea animals.
sentence.vi: Rạn san hô là nhà của rất nhiều con vật biển.
image.brief: [ảnh] Một rạn san hô sống động dưới nước: nhiều loài san hô màu sắc, đàn cá nhỏ nhiều màu, một con rùa biển đang bơi qua; ưu tiên NOAA hoặc U.S. Fish and Wildlife Service (phạm vi công cộng); không người, không thợ lặn, không thuyền, không san hô trắng bệch, không rác, không chữ. Hình câu q1, q3 dùng lại. Từ khoá tìm ảnh (EN): coral reef fish sea turtle NOAA
image.alt.en: A busy reef with fish and a turtle
image.alt.vi: Rạn san hô đông vui với cá và rùa
examples.1.en: fish hide in its holes and cracks
examples.1.vi: cá trốn trong các hốc, các khe của rạn
examples.2.en: turtles, shrimp and snails live here, too
examples.2.vi: rùa, tôm, ốc cũng sống ở đây
examples.3.en: reefs grow near Australia, the Caribbean and the Red Sea
examples.3.vi: có rạn san hô ở gần nước Úc, ở biển Ca-ri-bê và Biển Đỏ
examples.4.en: Vietnam has reefs at Nha Trang and Con Dao
examples.4.vi: Việt Nam có rạn san hô ở Nha Trang, Côn Đảo
> Ví dụ Việt Nam đứng cạnh ba nơi khác (G5). Côn Đảo là ví dụ ticket nêu (SK-066 mục B bài 4); không đảo xa bờ nào khác.
> [CẦN KIỂM] Rạn san hô Great Barrier (nước Úc) dài hơn hai nghìn ki-lô-mét, là rạn lớn nhất. Vịnh Nha Trang và Côn Đảo có rạn san hô được bảo vệ (biên tập nhớ, chưa tra nguồn).

### new_words
id: eb3750bf-36e5-483e-9450-01356ef805c9
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: coral, reef, polyp

## Chơi

> SK-117 lô 1 (content-editor 05/12, nháp AI): khay cũ `build_tray` đổi sang xếp vào giỏ `sort_into_groups`, ba giỏ mở cùng lúc: "Coral" · "San hô", "Fish" · "Cá", "Other animals" · "Con vật khác". Sáu thẻ ảnh chụp, hai thẻ mỗi giỏ; mọi thẻ là con vật sống ở rạn (ý chính ba).
> Bậc 2: giỏ "Other animals" ngầm nói san hô cũng là con vật (ý chính một, sửa `coral_is_a_plant` ngay ở Chơi); bé phải nghĩ "đây là loại con vật nào", không chỉ nhìn màu. Thẻ khó: cá vẹt (tên gọi như con chim, nhưng có vây, là cá), tôm sọc (sống dưới nước, có râu, chân, không phải cá), san hô cứng (trông như đá).
> Lệch Bảng rà: tên giỏ "Fish" · "Cá" thay "Cá rạn", "Other animals" · "Con vật khác" thay "Con vật khác của rạn": ba tên cùng một dạng (loại con vật), ngắn hơn hai mươi ký tự, không lặp chữ "rạn".
> Bỏ hai món bẫy của khay cũ (gấu trắng, chim cánh cụt: ý "rạn ở biển ấm" đã có ở câu w3, q5). Ảnh giỏ: San hô là ảnh pô-líp xoè xúc tu (`explore_polyp`, khác hẳn hai thẻ san hô nhánh và san hô cứng); Cá là đàn cá giữa biển xanh, không có san hô (lựa chọn `q3_fish` bài 2); Con vật khác là sao biển trên đá (bài 7). Ô Học `explore_reef_home` có cả cá lẫn rùa (giống thẻ) và đã dùng đủ ba chỗ, nên không làm ảnh giỏ. Cả màn là ảnh chụp, không ảnh mới.

### tray
id: 29396ff3-ad08-44e7-ab08-712be35f2549
type: sort_into_groups
version: 1
prompt.en: Which kind of reef animal is each one?
prompt.vi: Mỗi con là loại con vật nào của rạn?
messages.start.en: Look closely. Is it a coral, a fish, or another animal?
messages.start.vi: Em nhìn kỹ nhé. Đó là san hô, là cá, hay con vật khác?
messages.done.en: Great! Corals, fish and many other animals share the reef.
messages.done.vi: Tuyệt! San hô, cá và rất nhiều con vật khác cùng sống ở rạn.
> `prompt` tám từ; `start` hai và tám từ; `done` mười từ. Chữ mới, **cần clip** EN và VI (`prompt`, `start`, `done`, ba tên giỏ mới "Fish", "Other animals" và chữ VI, sáu nhãn thẻ đổi chữ, sáu `feedback`).

#### group tray_coral_group
label.en: Coral
label.vi: San hô
color: do_son
image.brief: Dùng lại hình `explore_polyp`. Từ khoá tìm ảnh (EN): coral polyps tentacles close up macro
image.alt.en: Close-up of tiny coral polyps
image.alt.vi: Cận cảnh những pô-líp san hô tí hon

#### group tray_fish_group
label.en: Fish
label.vi: Cá
color: vang_hoe
image.brief: Dùng lại hình `q3_fish` ở bài `dai-duong/vi-sao-nuoc-bien-man`. Từ khoá tìm ảnh (EN): school of fish blue ocean underwater NOAA
image.alt.en: A school of fish in the blue sea
image.alt.vi: Đàn cá bơi giữa biển xanh

#### group tray_other_group
label.en: Other animals
label.vi: Con vật khác
color: cham
image.brief: Dùng lại hình `tray_starfish` ở bài `dai-duong/bo-bien-va-vung-trieu`. Từ khoá tìm ảnh (EN): sea star clinging rock low tide
image.alt.en: An orange starfish holding on to a wet rock
image.alt.vi: Con sao biển màu cam bám trên tảng đá ướt

#### item tray_branch_coral
label.en: Branching coral
label.vi: San hô nhánh
group: tray_coral_group
feedback.en: It has branches, but tiny animals built it.
feedback.vi: Nó có nhánh, nhưng do những con vật tí hon xây nên.
image.brief: [ảnh] Một khối san hô nhánh còn sống (nhánh như sừng hươu), màu nâu vàng, tím hoặc xanh, dưới nước nông có nắng; **không trắng bệch**; ưu tiên NOAA; không người, không chữ. Lựa chọn `q3_branch`, thẻ `q4_coral`, hình câu q6, từ `coral` dùng lại. Từ khoá tìm ảnh (EN): branching staghorn coral living underwater
image.alt.en: Coral with many branches
image.alt.vi: San hô có nhiều nhánh

#### item tray_reef_fish
label.en: Little bright fish
label.vi: Đàn cá nhỏ sặc sỡ
group: tray_fish_group
feedback.en: Look for fins and a tail. What has those?
feedback.vi: Em tìm vây và đuôi. Con vật nào có những thứ đó?
image.brief: [ảnh] Một đàn cá rạn nhỏ nhiều màu (cá thia, cá bướm, cá bò) bơi quanh san hô, chụp dưới nước; ưu tiên NOAA; không người, không chữ; không cá trong bể nuôi. Lựa chọn `q3_fish`, hình câu q5 dùng lại. Từ khoá tìm ảnh (EN): colorful reef fish around coral NOAA
image.alt.en: Colourful fish around coral
image.alt.vi: Những con cá nhiều màu quanh san hô

#### item tray_turtle
label.en: Sea turtle
label.vi: Rùa biển
group: tray_other_group
feedback.en: It has a shell and flippers. Is it a fish?
feedback.vi: Nó có mai và chân chèo. Nó có phải là cá không?
image.brief: [ảnh] Một con rùa biển xanh đang bơi trên rạn san hô, chụp dưới nước, thấy cả mai và chân chèo; ưu tiên NOAA hoặc U.S. Fish and Wildlife Service; không người chạm, không thợ lặn, không chữ; không rùa trong bể nuôi. Lựa chọn `q3_turtle`, hình câu q4 dùng lại; bài 6 có thể dùng lại. Từ khoá tìm ảnh (EN): green sea turtle swimming coral reef
image.alt.en: A sea turtle swimming over a reef
image.alt.vi: Rùa biển bơi trên rạn san hô

#### item tray_hard_coral
label.en: Hard coral
label.vi: San hô cứng
group: tray_coral_group
feedback.en: It looks like stone. Look at the tiny cups.
feedback.vi: Nó trông như đá. Em nhìn những ô nhỏ xíu kìa.
image.brief: Dùng lại hình `explore_skeleton`. Từ khoá tìm ảnh (EN): hard coral close up corallites
image.alt.en: Hard coral with many tiny cups
image.alt.vi: San hô cứng có rất nhiều ô nhỏ

#### item tray_parrotfish
label.en: Parrotfish
label.vi: Cá vẹt
group: tray_fish_group
feedback.en: Its name sounds like a bird. Does it have fins?
feedback.vi: Tên nó nghe như con chim. Nó có vây không?
image.brief: [ảnh] Một con cá vẹt nhiều màu (xanh lam, xanh lá, hồng) bơi sát san hô, chụp dưới nước, thấy rõ cái miệng như mỏ vẹt; ưu tiên NOAA; không người, không chữ. Từ khoá tìm ảnh (EN): parrotfish coral reef NOAA
image.alt.en: A bright parrotfish by the coral
image.alt.vi: Con cá vẹt sặc sỡ bên san hô
> [CẦN KIỂM] Cá vẹt gặm san hô, thải ra cát trắng; nhiều bãi cát trắng ở vùng rạn có phần do cá vẹt (chỉ ở dòng `>`).

#### item tray_shrimp
label.en: Striped shrimp
label.vi: Tôm sọc
group: tray_other_group
feedback.en: Count its legs and feelers. Does a fish have those?
feedback.vi: Em đếm chân và râu của nó. Cá có những thứ đó không?
image.brief: [ảnh] Một con tôm sọc đỏ trắng (tôm dọn dẹp) đứng trên san hô hoặc hốc đá rạn, chụp gần dưới nước; ưu tiên NOAA; không tay người, không chữ. Từ khoá tìm ảnh (EN): cleaner shrimp coral reef close up
image.alt.en: A striped shrimp on the coral
image.alt.vi: Con tôm sọc trên san hô

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Năm format: `single_choice` (q1, q5), `fill_blank_bank` (q2), `multi_choice` (q3, hai đáp án đúng), `order_sequence` (q4), `true_false` (q6). Mọi câu có hình ở câu hỏi; mọi lựa chọn, thẻ từ, thẻ xếp thứ tự có hình. Cả sáu câu toàn ảnh chụp.
> Câu q1 hỏi thẳng "san hô là gì" (DOK 1), câu q6 bắt lập luận dẫn tới quan niệm sai (DOK 3), như #7 bài 3 (q1 và q6 cùng ý "Mặt Trời là ngôi sao").

### q1
id: 3708e156-9748-4316-a875-f0bff101c551
format: single_choice
version: 1
dok: 1
prompt.en: What is a coral?
prompt.vi: San hô là gì?
image.brief: Dùng lại hình `explore_reef_home`. Từ khoá tìm ảnh (EN): coral reef fish sea turtle NOAA
image.alt.en: A busy reef with fish and a turtle
image.alt.vi: Rạn san hô đông vui với cá và rùa
hint.en: Think about how corals get their food.
hint.vi: Em nghĩ xem san hô kiếm thức ăn thế nào nhé.
explanation_correct.en: Yes! Each coral is made of tiny animals.
explanation_correct.vi: Đúng rồi! Mỗi khối san hô gồm những con vật tí hon.
explanation_wrong.en: The answer is an animal. Corals catch tiny food.
explanation_wrong.vi: Đáp án là con vật. San hô biết bắt thức ăn tí hon.
> DOK 1: nhớ lại ý chính một. Lựa chọn là ảnh của ba loại vật (cỏ biển là cây, pô-líp là con vật, ghềnh đá), như #7 bài 3 câu q1. Ba ảnh chụp, đều đã gặp. Gợi ý trỏ cách nghĩ (kiếm thức ăn), không trỏ ô nào.

#### option q1_plant
correct: false
feedback.en: Plants have roots and leaves. Coral has neither.
feedback.vi: Cây có rễ và lá. San hô thì không có.
label.en: a plant
label.vi: một loài cây
image.brief: Dùng lại hình `tray_seagrass` ở bài `dai-duong/day-bien-co-gi`. Từ khoá tìm ảnh (EN): seagrass meadow shallow water sunlight
image.alt.en: Green seagrass in bright, shallow water
image.alt.vi: Cỏ biển xanh trong làn nước nông, sáng
> [CẦN KIỂM] Cỏ biển là thực vật có hoa, có rễ, thân, lá (khác rong, tảo).

#### option q1_animal
correct: true
label.en: an animal
label.vi: một con vật
image.brief: Dùng lại hình `explore_polyp`. Từ khoá tìm ảnh (EN): coral polyps tentacles close up macro
image.alt.en: Close-up of tiny coral polyps
image.alt.vi: Cận cảnh những pô-líp san hô tí hon

#### option q1_rock
correct: false
feedback.en: A rock cannot grow or catch food.
feedback.vi: Đá không lớn lên, không bắt được thức ăn.
label.en: a rock
label.vi: một hòn đá
image.brief: Dùng lại hình `tray_shore_rocks` ở bài `be-mat-trai-dat/nui-lua`. Từ khoá tìm ảnh (EN): black rocks coast Ly Son Island
image.alt.en: Dark rocks by the sea
image.alt.vi: Ghềnh đá đen ven biển

### q2
id: 6e8642d6-e6f5-4b7b-8eae-71ccad14e27b
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `explore_warm`. Từ khoá tìm ảnh (EN): shallow coral reef sunlight clear water
image.alt.en: A sunny reef in clear, shallow water
image.alt.vi: Rạn san hô trong làn nước nông, trong, đầy nắng
sentence.en: One tiny coral animal is called a {1}.
sentence.vi: Mỗi con vật tí hon của san hô gọi là một {1}.
answers: q2_polyp
hint.en: Think of the close-up photo of coral.
hint.vi: Em nghĩ tới ảnh chụp cận cảnh san hô nhé.
explanation_correct.en: Polyps are tiny, but together they build huge reefs.
explanation_correct.vi: Pô-líp tí hon, nhưng cùng nhau chúng xây nên những rạn rất lớn.
explanation_wrong.en: One tiny coral animal is called a polyp.
explanation_wrong.vi: Mỗi con vật tí hon của san hô gọi là pô-líp.
> Câu Từ mới (SK-047): ô trống là từ core `polyp`. Câu không chứa gốc "polyp". Ba thẻ cùng là danh từ số ít, cùng là ảnh chụp một vật (một pô-líp, một vỏ ốc, một viên sỏi), khớp nhãn số ít. Gợi ý trỏ ảnh ô Con vật tí hon (tên ô không phải đáp án).

#### bank q2_shell
label.en: shell
label.vi: vỏ ốc
feedback.en: A shell is the hard cover of a snail.
feedback.vi: Vỏ ốc là lớp vỏ cứng của con ốc.
image.brief: Dùng lại hình `tray_shell` ở bài `be-mat-trai-dat/nui-lua`. Từ khoá tìm ảnh (EN): seashell white sand
image.alt.en: A seashell on the sand
image.alt.vi: Vỏ ốc biển trên cát

#### bank q2_polyp
label.en: polyp
label.vi: pô-líp
image.brief: [ảnh] Chụp rất gần (macro) **một** pô-líp san hô đơn lẻ đang xoè xúc tu, thấy rõ miệng ở giữa, nền tối hoặc mờ; ưu tiên NOAA (phạm vi công cộng); không chữ, thước, số. Khác ảnh `explore_polyp` (ảnh đó nhiều pô-líp). Thẻ `q4_polyp`, từ `polyp` dùng lại. Từ khoá tìm ảnh (EN): single coral polyp macro tentacles
image.alt.en: One coral polyp, close up
image.alt.vi: Một pô-líp san hô chụp cận

#### bank q2_pebble
label.en: pebble
label.vi: viên sỏi
feedback.en: A pebble is a small stone, not an animal.
feedback.vi: Sỏi là viên đá nhỏ, không phải con vật.
image.brief: [ảnh] Một viên sỏi tròn nhẵn màu xám trên nền trơn, chụp gần; không tay người, không chữ. Từ khoá tìm ảnh (EN): single smooth pebble close up
image.alt.en: A smooth, round pebble
image.alt.vi: Viên sỏi tròn, nhẵn

### q3
id: b35f3d0d-b5f7-41e2-84b9-feec0a7e990d
format: multi_choice
version: 1
dok: 2
prompt.en: Which ones build the reef?
prompt.vi: Những con nào xây nên rạn san hô?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng
image.brief: Dùng lại hình `explore_reef_home`. Từ khoá tìm ảnh (EN): coral reef fish sea turtle NOAA
image.alt.en: A busy reef with fish and a turtle
image.alt.vi: Rạn san hô đông vui với cá và rùa
hint.en: Think about what a reef is made of.
hint.vi: Em nghĩ xem rạn san hô được làm từ gì nhé.
explanation_correct.en: Corals build the reef from their stony skeletons.
explanation_correct.vi: San hô xây rạn bằng bộ khung cứng của mình.
explanation_wrong.en: Only the corals build it. The others live there.
explanation_wrong.vi: Chỉ san hô xây rạn. Các con khác sống ở đó.
> DOK 2: phân loại con vật của rạn thành "thợ xây" (ý chính hai) và "người ở" (ý chính ba); khác giỏ Chơi (ở đó xếp theo loại con vật: san hô, cá, con vật khác; ở đây hỏi việc làm: ai xây rạn). **Hai đáp án đúng** (bảng `multi_choice` ở `_topic.md`): san hô nhánh, san hô cứng. Bốn ảnh chụp, đều đã gặp ở thẻ Chơi hoặc ô Học. Hình câu hỏi không phải lựa chọn nào.

#### option q3_branch
correct: true
label.en: branching coral
label.vi: san hô nhánh
image.brief: Dùng lại hình `tray_branch_coral`. Từ khoá tìm ảnh (EN): branching staghorn coral living underwater
image.alt.en: Coral with many branches
image.alt.vi: San hô có nhiều nhánh

#### option q3_fish
correct: false
feedback.en: Fish live in the reef, but do not build it.
feedback.vi: Cá sống ở rạn, nhưng không xây rạn.
label.en: reef fish
label.vi: cá rạn
image.brief: Dùng lại hình `tray_reef_fish`. Từ khoá tìm ảnh (EN): colorful reef fish around coral NOAA
image.alt.en: Colourful fish around coral
image.alt.vi: Những con cá nhiều màu quanh san hô

#### option q3_hard
correct: true
label.en: hard coral
label.vi: san hô cứng
image.brief: Dùng lại hình `explore_skeleton`. Từ khoá tìm ảnh (EN): hard coral close up corallites
image.alt.en: Hard coral with many tiny cups
image.alt.vi: San hô cứng có rất nhiều ô nhỏ

#### option q3_turtle
correct: false
feedback.en: Turtles visit reefs, but they do not build them.
feedback.vi: Rùa ghé rạn san hô, nhưng không xây rạn.
label.en: sea turtle
label.vi: rùa biển
image.brief: Dùng lại hình `tray_turtle`. Từ khoá tìm ảnh (EN): green sea turtle swimming coral reef
image.alt.en: A sea turtle swimming over a reef
image.alt.vi: Rùa biển bơi trên rạn san hô

### q4
id: df6de543-e7f0-43bf-972a-50b2c2d9dd2f
format: order_sequence
version: 1
dok: 2
prompt.en: Put them in order, from smallest to biggest.
prompt.vi: Xếp theo thứ tự, từ nhỏ nhất tới lớn nhất.
image.brief: Dùng lại hình `tray_turtle`. Từ khoá tìm ảnh (EN): green sea turtle swimming coral reef
image.alt.en: A sea turtle swimming over a reef
image.alt.vi: Rùa biển bơi trên rạn san hô
answer: q4_polyp, q4_coral, q4_reef
hint.en: Think how many polyps each one holds.
hint.vi: Em nghĩ xem mỗi thứ có bao nhiêu pô-líp nhé.
explanation_correct.en: Many polyps make a coral; many corals make a reef.
explanation_correct.vi: Nhiều pô-líp thành một khối san hô, nhiều khối san hô thành rạn.
explanation_wrong.en: A polyp, then a coral, then a whole reef.
explanation_wrong.vi: Một pô-líp, rồi một khối san hô, rồi cả một rạn.
> DOK 2: xếp cỡ bằng hiểu biết, không bằng mắt: ba ảnh chụp cùng chiếm gần kín thẻ, nên ảnh không cho thấy cỡ thật (như #7 bài 3 câu q5). Bé dùng ý chính một, hai (pô-líp thành khối, khối chồng lên thành rạn). Ba ảnh gốc không phải hình ghép; cắt thẻ dọc khoảng 0,72:1. Thẻ trong file không theo thứ tự đúng. `order_sequence` không có `feedback`; app đọc `hint`.

#### item q4_reef
label.en: a whole reef
label.vi: cả một rạn san hô
image.brief: [ảnh] Một rạn san hô nhìn từ trên cao (máy bay, flycam): những mảng rạn nâu xanh kéo dài trong nước xanh ngọc, thấy rõ rạn rộng lớn; ưu tiên rạn ở nước Úc hoặc biển Ca-ri-bê (NOAA, NASA ảnh chụp từ máy bay, phạm vi công cộng); không phải ảnh vệ tinh thấy vùng Đông Nam Á, không bản đồ, không thuyền, không đảo có nhà, không chữ. Từ `reef` dùng lại. Từ khoá tìm ảnh (EN): coral reef aerial view turquoise
image.alt.en: A long reef seen from above
image.alt.vi: Rạn san hô dài nhìn từ trên cao

#### item q4_polyp
label.en: one polyp
label.vi: một pô-líp
image.brief: Dùng lại hình `q2_polyp`. Từ khoá tìm ảnh (EN): single coral polyp macro tentacles
image.alt.en: One coral polyp, close up
image.alt.vi: Một pô-líp san hô chụp cận

#### item q4_coral
label.en: one coral
label.vi: một khối san hô
image.brief: Dùng lại hình `tray_branch_coral`. Từ khoá tìm ảnh (EN): branching staghorn coral living underwater
image.alt.en: Coral with many branches
image.alt.vi: San hô có nhiều nhánh

### q5
id: 4393f78f-8937-4079-b575-93a6e777c742
format: single_choice
version: 1
dok: 2
prompt.en: Where would a coral reef most likely grow?
prompt.vi: Rạn san hô dễ mọc lên ở đâu nhất?
image.brief: Dùng lại hình `tray_reef_fish`. Từ khoá tìm ảnh (EN): colorful reef fish around coral NOAA
image.alt.en: Colourful fish around coral
image.alt.vi: Những con cá nhiều màu quanh san hô
hint.en: Think about what the algae inside corals need.
hint.vi: Em nghĩ xem tảo sống trong san hô cần gì nhé.
explanation_correct.en: Reef corals grow best in warm, clear, sunny seas.
explanation_correct.vi: San hô tạo rạn mọc tốt nhất ở biển ấm, trong và nhiều nắng.
explanation_wrong.en: The answer is the warm, shallow, sunny sea.
explanation_wrong.vi: Đáp án là vùng biển ấm, nông và nhiều nắng.
> DOK 2: áp câu chính ô Biển ấm và ví dụ ba (tảo cần ánh nắng) vào việc chọn nơi. "Most likely" vì ở biển sâu lạnh cũng có san hô xây rạn (dòng `[CẦN KIỂM]` ô Biển ấm). Ba ảnh chụp: đáp án là ảnh ô Học, hai bẫy đã gặp ở #6 và bài 2.

#### option q5_icy
correct: false
feedback.en: Icy water is too cold for reef corals.
feedback.vi: Nước băng giá quá lạnh với san hô tạo rạn.
label.en: icy sea
label.vi: biển băng giá
image.brief: Dùng lại hình `q3_iceberg` ở bài `nuoc-doi-dang/bang-tan-nuoc-dong-bang`. Từ khoá tìm ảnh (EN): iceberg floating sea
image.alt.en: An iceberg floating in the sea
image.alt.vi: Tảng băng trôi trên biển

#### option q5_warm
correct: true
label.en: warm, sunny sea
label.vi: biển ấm, nhiều nắng
image.brief: Dùng lại hình `explore_warm`. Từ khoá tìm ảnh (EN): shallow coral reef sunlight clear water
image.alt.en: A sunny reef in clear, shallow water
image.alt.vi: Rạn san hô trong làn nước nông, trong, đầy nắng

#### option q5_river
correct: false
feedback.en: A river is fresh water, not the salty sea.
feedback.vi: Sông là nước ngọt, không phải biển mặn.
label.en: river
label.vi: dòng sông
image.brief: Dùng lại hình `tray_river` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): river boat countryside Vietnam
image.alt.en: A river with a small boat
image.alt.vi: Dòng sông có con đò nhỏ

### q6
id: c05fcad1-163e-4a50-a465-ee8d21ec1b02
format: true_false
version: 1
dok: 3
misconception: coral_is_a_plant
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Coral stays in one place and has branches. So it is a plant.
statement.vi: San hô đứng yên một chỗ và có nhánh. Vậy san hô là cây.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] San hô sừng hươu sống màu nâu vàng trong nước xanh thẫm, vài con cá nhỏ; NOAA (Florida Keys National Marine Sanctuary), phạm vi công cộng. Ảnh khác `tray_branch_coral` (SK-117: gỡ lỗi ảnh đó dùng năm chỗ trong bài); từ `coral` dùng lại. Từ khoá tìm ảnh (EN): staghorn coral Florida Keys NOAA
image.alt.en: Branching coral with a few small fish
image.alt.vi: San hô nhiều nhánh, có vài con cá nhỏ
hint.en: Think what a polyp does at night.
hint.vi: Em nghĩ xem pô-líp làm gì vào ban đêm nhé.
explanation_correct.en: Coral is made of tiny animals that catch food.
explanation_correct.vi: San hô gồm những con vật tí hon biết bắt thức ăn.
explanation_wrong.en: Coral looks like a plant, but it is tiny animals.
explanation_wrong.vi: San hô trông như cây, nhưng là những con vật tí hon.
feedback_true.en: Staying still does not make it a plant.
feedback_true.vi: Đứng yên một chỗ chưa chắc đã là cây.
> DOK 3: bắt lỗi một lập luận (hai vế đầu đúng điều bé thấy: đứng yên, có nhánh; kết luận sai: vậy là cây). Bé phải dùng ý chính một và bằng chứng "ban đêm pô-líp bắt thức ăn" (ví dụ hai ô Con vật tí hon; gợi ý trỏ vào đây, không trỏ câu chính của ô). Lời Na hai câu, tám và năm từ EN. Cả màn khoảng hai mươi hai từ EN.
> `explanation_correct` đúng chữ `correction` của `coral_is_a_plant`, đứng một mình được. Hình là tình huống (san hô nhánh trông như cây), không phải bằng chứng.

## Từ vựng

### coral
id: bd34803f-e72a-497d-bff8-70d408d710a4
tier: core
term.en: coral
term.vi: san hô
example.en: Coral looks like a plant, but it is an animal.
example.vi: San hô trông như cây, nhưng là con vật.
image.brief: Dùng lại hình `q6`. Từ khoá tìm ảnh (EN): staghorn coral Florida Keys NOAA
image.alt.en: Branching coral with a few small fish
image.alt.vi: San hô nhiều nhánh, có vài con cá nhỏ

### reef
id: cfaf59d0-4fb5-41b2-9779-2c04817fe635
tier: core
term.en: reef
term.vi: rạn san hô
example.en: A reef is built from many coral skeletons.
example.vi: Rạn được xây từ rất nhiều bộ khung san hô.
image.brief: Dùng lại hình `q4_reef`. Từ khoá tìm ảnh (EN): coral reef aerial view turquoise
image.alt.en: A long reef seen from above
image.alt.vi: Rạn san hô dài nhìn từ trên cao
> Explorer #4 bài 5 có từ "coral reef" (mức thấy); ở đây "reef" là từ `core` của bài, nghĩa sâu hơn: thứ do san hô xây.

### polyp
id: 701c34c4-e51f-420e-962e-74326c6b33e2
tier: core
term.en: polyp
term.vi: pô-líp
example.en: A polyp is one tiny coral animal.
example.vi: Pô-líp là một con vật san hô tí hon.
image.brief: Dùng lại hình `q2_polyp`. Từ khoá tìm ảnh (EN): single coral polyp macro tentacles
image.alt.en: One coral polyp, close up
image.alt.vi: Một pô-líp san hô chụp cận
> VI viết "pô-líp" để giọng VI đọc đúng; nghe thử.

### skeleton
id: b017b4c5-f351-4b7c-afce-4503a1b30fbf
tier: extra
term.en: skeleton
term.vi: bộ khung
example.en: A coral's skeleton is hard, like stone.
example.vi: Bộ khung của san hô cứng như đá.
image.brief: [ảnh] Cận cảnh khối san hô sao còn sống, mặt cứng có nhiều ô tròn nhỏ; ảnh khác `explore_skeleton` (SK-117: gỡ lỗi ảnh đó dùng bốn chỗ trong bài). Từ khoá tìm ảnh (EN): Montastraea cavernosa close up
image.alt.en: Close-up of hard coral with many round cups
image.alt.vi: San hô cứng chụp cận, có nhiều ô tròn nhỏ
> *Hoá thạch kể chuyện khủng long* có từ `skeleton` nghĩa bộ xương; ở đây dịch "bộ khung" (tên gọi ở `_topic.md`).

### algae
id: 1df7e3d9-fbb6-4e1f-b59e-55f80e02a237
tier: extra
term.en: algae
term.vi: tảo
example.en: Tiny algae live inside corals and use sunlight.
example.vi: Tảo tí hon sống trong san hô và dùng ánh nắng.
image.brief: Dùng lại hình `tray_green` ở bài `dai-duong/sinh-vat-phu-du`. Từ khoá tìm ảnh (EN): green phytoplankton microscope
image.alt.en: Tiny green algae, magnified many times
image.alt.vi: Tảo xanh tí hon, phóng to nhiều lần
> Đổi hình 23/11 (tester vòng 1 lỗi 14): ảnh rạn san hô cũ không thấy tảo. Ảnh mới là tảo xanh tí hon phóng to của bài 8 (tảo sống tự do, không phải tảo trong san hô); câu ví dụ nói tảo trong san hô vẫn đúng, hình cho bé thấy tảo tí hon trông thế nào.
> Không "photosynthesis", "quang hợp" (Quyết định 13). Bài 8 nối lại (phù du có loại giống cây tí hon dùng ánh nắng).

## Thưởng

### brain_coral_card
id: 410445ae-169e-4f6b-af97-d356ef3d0cc7
set: ocean
rarity: common
name.en: Brain coral
name.vi: San hô não
tag.en: Looks like a brain
tag.vi: Trông như bộ não
fact.en: A big brain coral can be hundreds of years old.
fact.vi: Một khối san hô não lớn có thể đã sống mấy trăm năm.
image.brief: [ảnh] Một khối san hô não tròn còn sống dưới nước, mặt có những rãnh ngoằn ngoèo như nếp não, màu nâu vàng hoặc xanh; **không trắng bệch**; ưu tiên NOAA (phạm vi công cộng); không người, không chữ. Thẻ vuông: khối san hô nằm giữa khung. Từ khoá tìm ảnh (EN): brain coral underwater NOAA
image.alt.en: A round brain coral with winding grooves
image.alt.vi: Khối san hô não tròn có rãnh ngoằn ngoèo
> [CẦN KIỂM] San hô não lớn có thể sống vài trăm năm, có khối được ước chừng tới chín trăm năm (biên tập nhớ, chưa tra nguồn cụ thể).

## Ghi chú cho hoạ sĩ

- **Không có hình vẽ.** Cả bài là ảnh chụp.
- **San hô luôn còn sống, màu tự nhiên; không ảnh san hô trắng bệch** (dễ đọc thành tẩy trắng, Quyết định 7), không ảnh bộ khung san hô chết dạt bờ, không người chạm san hô, không thợ lặn, không con vật trong bể nuôi.
- **Ảnh mới cần tìm (mười ba):** ô Học `explore_warm` (rạn nông đầy nắng), `explore_polyp` (nhiều pô-líp, macro), `explore_skeleton` (san hô cứng có ô nhỏ), `explore_reef_home` (rạn đông cá, có rùa); thẻ Chơi `tray_branch_coral`, `tray_reef_fish`, `tray_turtle`, `tray_parrotfish`, `tray_shrimp`; thẻ q2 `q2_polyp` (một pô-líp), `q2_pebble`; thẻ q4 `q4_reef` (rạn nhìn từ trên cao); thẻ `brain_coral_card`.
- **Ảnh rạn nhìn từ trên cao (`q4_reef`):** ảnh chụp từ máy bay hay flycam; không ảnh vệ tinh, không bản đồ, không thấy vùng Đông Nam Á.
- **Dùng lại từ bài khác:** bài 1 `tray_seagrass`; bài 2 `q3_fish` (ảnh giỏ Cá); bài 3 `q5_high`; bài 7 `tray_starfish` (ảnh giỏ Con vật khác); bài 8 `tray_green` (từ `algae`); *Vỏ Trái Đất* `tray_deep_ocean`, `tray_iceberg`; *Đất và nước trên Trái Đất* `tray_river`; *Núi lửa* `q1_rain`, `tray_shell`, `tray_shore_rocks`; *Trái Đất quay quanh Mặt Trời* `q1_moon`; *Mặt Trời là ngôi sao gần ta nhất* `explore_light`; *Mùa mưa bão* `q3_wind`.
- **Dùng lại trong bài:** `explore_warm` (hình câu q2, lựa chọn q5), `explore_polyp` (lựa chọn q1, ảnh giỏ San hô), `explore_skeleton` (thẻ Chơi, lựa chọn q3), `explore_reef_home` (hình câu q1, q3), `tray_branch_coral` (lựa chọn q3, thẻ q4), `q6` (từ `coral`), `tray_reef_fish` (lựa chọn q3, hình câu q5), `tray_turtle` (lựa chọn q3, hình câu q4), `q2_polyp` (thẻ q4, từ `polyp`), `q4_reef` (từ `reef`).
- **Ảnh mới SK-117 (hai, gỡ lỗi ảnh dùng quá ba chỗ trong bài):** hình câu `q6` (san hô sừng hươu sống, Florida Keys National Marine Sanctuary, NOAA, phạm vi công cộng; từ `coral` dùng lại) thay chỗ `tray_branch_coral` (trước năm chỗ); từ `skeleton` (cận cảnh san hô sao *Montastraea cavernosa*, Ryan McMinds, CC BY 2.0) thay chỗ `explore_skeleton` (trước bốn chỗ).
- **Bài sau dùng lại:** bài 6 có thể dùng `tray_turtle`; bài 8 có thể dùng `explore_polyp`, `explore_warm`.
- **Màu:** Học: Biển ấm `cham`, Con vật tí hon `do_son`, Bộ khung cứng `nau_dat`, Nhà của nhiều loài `vang_hoe`. Chơi: giỏ San hô `do_son`, Cá `vang_hoe`, Con vật khác `cham`.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (`explore`, bốn nhóm), `word_list` (`new_words`, ba từ core: coral, reef, polyp).
  - Chơi: `sort_into_groups` (`tray`, giữ id cũ): ba giỏ có ảnh, sáu thẻ, hai thẻ mỗi giỏ, mỗi thẻ có `feedback`. Không `role`, không thẻ bẫy.
  - Khởi động: `single_choice` (w1, `recall_from.lesson: dai-duong/song-va-thuy-trieu`), `true_false` (w2 Đúng, `recall_from.lesson: he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat`; w3 Sai, `prior_knowledge`). DOK 1.
  - Quiz: `single_choice` (q1, q5), `fill_blank_bank` (q2), `multi_choice` (q3, bốn lựa chọn, hai đúng), `order_sequence` (q4, ba thẻ), `true_false` (q6 Sai, `speaker: na`, `misconception: coral_is_a_plant`). Năm format. DOK 1, 1, 2, 2, 2, 3.
- **Tham chiếu:** câu w1 trỏ bài 3 (bài mới): chạy `ids` cho bài 3 trước bài này.
- **Màn Chơi, ví dụ để kiểm:**
  - kéo Cá vẹt vào giỏ Con vật khác → thẻ bật lại, hiện `feedback` của Cá vẹt; kéo vào giỏ Cá → nằm yên;
  - kéo Tôm sọc vào giỏ Cá → `feedback` của Tôm sọc; kéo San hô cứng vào giỏ Con vật khác → `feedback` của San hô cứng;
  - đủ sáu thẻ đúng giỏ → `done`.
- **Số từ EN trên một màn:** Học khoảng ba mươi bốn từ (mục tiêu tám, hướng dẫn ba, bốn nhãn tám, câu dài nhất mười, ô Từ mới khoảng năm), hơi quá ba mươi (SK-065 Quyết định PM 2). Quiz nhiều chữ nhất: q6 (khoảng hai mươi hai), q3 (câu hỏi năm, hướng dẫn năm, bốn nhãn tám).
- **Từ EN có thể ngoài Starters/Movers:** coral, reef, polyp, skeleton, algae, stony, branching, parrotfish, shrimp, striped, pebble, iceberg, Australia, Caribbean, Red Sea, Nha Trang, Con Dao.
- **Giọng đọc:** chuỗi VI không chữ số, không ký hiệu, không dấu "—". Nghe thử VI "pô-líp", "Ca-ri-bê", "Côn Đảo", "nước Úc". Nghe thử EN "polyp", "algae", "Caribbean", "Con Dao".
- **Bộ thẻ:** `set: ocean`.
