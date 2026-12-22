---
id: 6519effd-2611-4489-8f11-3853a88185b8
topic: noi-song-tren-trai-dat
slug: bien-va-dai-duong
order: 5
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Oceans
vi: Biển và đại dương
> Giữ đúng tên ở `content/syllabus.json` (key `new-habitats-around-the-world`, bài số năm).

## Mục tiêu
en: I can name reef and deep-sea animals.
vi: Em kể được tên con vật ở rạn san hô và biển sâu.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Lô E2 (SK-162), sửa tại chỗ nặng 10/12/2026: Ý chính một đổi sang điều ô Học dạy (biển nông gần bờ), câu chính ô Open sea nói "far from land … deep" để q4 xếp nông tới sâu có căn cứ (bỏ rạn san hô khỏi q4: rạn nông như vùng gần bờ), ô Deep sea thêm so sánh "dark, like night", `fact` ô Coral reef bỏ rùa biển (hình ô là rạn, không có rùa). Ticket gốc SK-048.
> Bài ngoài sườn Oak Địa lý KS1 (biển chỉ có ở mức vị trí trên bản đồ); mục tiêu, ý chính theo `_topic.md`. Không bản đồ, không tên đại dương.
> Biển bé đã gặp ở chủ đề số một (bài tám, con vật biển) và số hai (bài bốn, ô "Sea"). Ý mới của bài: biển có nhiều vùng khác nhau, từ nông tới sâu, mỗi vùng có con vật riêng. Không làm lại "cá heo là cá", "sao biển là cá", "biển mặn, ao ngọt" thành câu hỏi riêng.
> Sửa `sea_same_everywhere` ở bốn ô Học (biển nông, rạn san hô, biển khơi, biển sâu), phần Chơi, câu q3, q4, q5 và câu q6 (gắn key).

## Ý chính
1.en: Near the beach, the sea is shallow.
1.vi: Gần bãi biển, nước biển nông.
2.en: Coral reefs are warm and full of fish.
2.vi: Rạn san hô ấm và có rất nhiều cá.
3.en: The deep sea is dark and cold.
3.vi: Biển sâu tối và lạnh.
> Từ cụ thể tới trừu tượng: cả đại dương (rộng, mặn), rồi hai vùng đối nhau mà bé so được bằng mắt (rạn san hô sáng, ấm; biển sâu tối, lạnh). Ý "biển chỗ nào cũng khác" là kết luận bé tự rút ở câu q6.
> [CẦN KIỂM] Biển sâu tối và lạnh; rạn san hô (loại bé thấy trong ảnh) ở vùng nước nông, ấm. Có san hô nước lạnh ở biển sâu, nhưng bài không nói tới.
> K1–K16 (SK-162, 10/12): K1 ô đầu `explore_beach` bãi biển bé quen, câu chính nói "shallow" thấy được; K2 mỗi ô một ý; K3 tên `coral reef` đi cùng hình rạn, `whale` cùng hình cá voi; K4 (SK-164: bỏ so sánh "like night"; "tối và lạnh" gộp một `[CẦN KIỂM]` ở ô Deep sea); K5 mạch từ nông tới sâu (bốn ô theo thứ tự q4); K6 câu ≤ 8 từ; K8, K9 Ý chính một ghép ô Shallow water (đã đổi, trước nói "ocean huge and salty" mà không ô nào nói); K10 mọi câu có dòng dựa trên; K11 không phủ định; K12 hint không "?", bỏ "Remember: a dolphin is a mammal." (nói nhóm đáp án) và "boat leaving the beach" (nêu thẻ đầu); K13 q4 giải thích sai có câu quan hệ; K14 = 2 (ocean, coral reef; ocean chỉ ở khối Từ vựng, câu hỏi dùng "sea"); K15 `fact` một ý; K16 không số.

## Khởi động

> Hai câu: w1 ôn bài 4 (bài trước, đầm lầy nước ngọt); w2 ôn *Gọi tên và nhóm động vật* bài hai (mốc dài), dẫn tới cá heo, con vật ở kệ Chơi hôm nay.

### w1
id: 037cf723-b6f1-4698-b62a-a33639c9d011
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: noi-song-tren-trai-dat/rung-ngap-man-va-dam-lay
prompt.en: Swamp water is salty, like the sea.
prompt.vi: Nước đầm lầy mặn như nước biển.
image.brief: Dùng lại hình `explore_swamp` ở bài `noi-song-tren-trai-dat/rung-ngap-man-va-dam-lay` (đầm sen rộng, xanh tốt; manifest `w1` = `same_as learn.explore.explore_swamp` + `lesson` bài 4; SK-179). Từ khoá tìm ảnh (EN): freshwater marsh lotus
image.alt.en: A swamp with lotus plants
image.alt.vi: Đầm lầy có cây sen
answer: false
hint.en: Think about rain falling on the swamp.
hint.vi: Em nghĩ tới mưa rơi xuống đầm lầy nhé.
explanation_correct.en: Swamp water is fresh, like rain water.
explanation_correct.vi: Nước đầm lầy là nước ngọt, như nước mưa.
explanation_wrong.en: This is false. Swamp water is fresh.
explanation_wrong.vi: Câu này sai. Nước đầm lầy là nước ngọt.
feedback_true.en: Lotus plants grow in fresh swamp water.
feedback_true.vi: Cây sen mọc trong nước ngọt của đầm lầy.
> SK-179 (content-editor 15/12): chọn hướng A. Ảnh đầm sen rộng khớp `alt` "A swamp with lotus plants" (trước trỏ lá sen cận cảnh nên VoiceOver đọc lệch ảnh); chữ không đổi, không clip mới. Khác bài 4 nên không tăng số chỗ dùng `explore_swamp` trong bài 5; ảnh xanh tốt, không con vật, không làm bằng chứng cho nước mặn hay ngọt.
> Ôn ý chính hai của bài 4, từ phía ngược lại (câu bài 4 q2 đáp án Đúng, câu này đáp án Sai). Mở đường cho ý chính một hôm nay: nước biển mặn.
> `explanation_correct` đứng một mình được (không "Yes!").
> ôn bài rung-ngap-man-va-dam-lay, ô Swamp (câu chính "Swamp water is fresh, like a pond.")

### w2
id: 7bca0548-38b8-4079-9cd4-d645c8f6aa87
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/dong-vat-co-vu
prompt.en: A baby dolphin drinks milk from its mum.
prompt.vi: Cá heo con bú sữa mẹ.
image.brief: Dùng lại hình `tray_dolphin` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): dolphin jumping out of sea NOAA
image.alt.en: A dolphin jumping out of the sea
image.alt.vi: Cá heo nhảy lên khỏi mặt biển
answer: true
hint.en: Think about a baby and its mum.
hint.vi: Em nghĩ tới em bé và mẹ của nó nhé.
explanation_correct.en: Yes! A dolphin comes up to breathe air.
explanation_correct.vi: Đúng rồi! Cá heo ngoi lên mặt nước để thở.
explanation_wrong.en: This is true. Baby mammals drink their mum's milk.
explanation_wrong.vi: Câu này đúng. Con non của động vật có vú bú sữa mẹ.
feedback_false.en: A mother dolphin feeds her baby milk.
feedback_false.vi: Cá heo mẹ cho cá heo con bú sữa.
> **Lệch `_topic.md`:** câu EN đổi "A dolphin drinks milk from its mum." thành "A baby dolphin drinks milk from its mum." (tám từ). Lý do: khớp phụ đề VI "Cá heo con" (luật EN và VI cùng nội dung); cá heo lớn không bú sữa. Đáp án vẫn Đúng. Phiên chính sửa dòng bài 5 ở Khung Quiz và bảng Đúng/Sai.
> Ôn ý chính hai của bài đó ("Baby mammals drink milk from their mother.") với một con vật biển; không hỏi lại "cá heo có phải cá không". Ảnh một con cá heo nhảy, không có cá heo con, không làm bằng chứng.
> ôn bài dong-vat-co-vu, ô Milk (con non của động vật có vú bú sữa mẹ). SK-162: hint cũ "Remember: a dolphin is a mammal." nói nhóm của đáp án (K12).

## Học
> Câu hỏi trục: How is the sea different from place to place? · Biển mỗi chỗ khác nhau thế nào?

> Bốn ô xếp từ nông tới sâu, đúng thứ tự câu q4: biển nông gần bờ, rạn san hô, biển khơi, biển sâu. Mỗi ô có con vật của vùng đó, để phần Chơi (ba vùng) và câu q5 có chỗ dựa.
> Ví dụ ô rạn san hô có "sea turtles rest on the reef", để món rùa biển ở nhóm rạn san hô không nước đôi. Ví dụ ô biển khơi có "dolphins swim here, too" cho món cá heo.
> Không cá lồng đèn, không bò biển. Không nói rác biển, san hô bị hại, con vật gặp nguy.
> SK-070 (25/11, nháp AI): mỗi ô có thêm `fact` ("Bé có biết?"); ô có `fact` thì app không đọc `examples` nữa. Ý quiz và Chơi cần đã chuyển sang `fact`: nắng chiếu tới đáy cát (gợi ý câu q2, q3; câu q4) ở ô "Shallow water"; rùa biển ở rạn san hô (nhóm món rùa biển ở Chơi; bài 8 câu q3) ở ô "Coral reef"; cá heo ở biển khơi (nhóm món cá heo ở Chơi) ở ô "Open sea"; sứa ở biển sâu (câu q5; nhóm món sứa) ở ô "Deep sea". Cá hề ở rạn san hô: ảnh món Chơi thấy cá hề trong hải quỳ, lời nhắn `missing.tray_reef` dẫn bé. Bảng hệ quả ở SK-070. (SK-071 29/11: lời `missing.*` đã bỏ từ SK-072; nay cá hề là thẻ của giỏ "Coral reef", mở đầu tiên, và `feedback` của thẻ trỏ màu sắc rực rỡ quanh nó, như câu chính ô "Coral reef". Dòng hệ quả "cá hề bài 5" của SK-070 lô 0 vẫn đúng.)

### explore
id: 653b5999-813f-42be-b6d7-e2b6f67dcbdd
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_beach
label.en: Shallow water
label.vi: Biển nông
color: nau_dat
sentence.en: Near the beach, the water is shallow.
sentence.vi: Gần bãi biển, nước biển nông.
fact.en: Sunlight shines all the way to the sand.
fact.vi: Ánh nắng chiếu xuyên xuống tận lớp cát dưới đáy.
> K1, K3: `explore_beach` là bãi biển vắng bé quen; "shallow" thấy được (đáy cát sáng) và nằm ngay trong câu chính.
> [CẦN KIỂM] Ở chỗ nước nông gần bờ, ánh nắng xuyên tới đáy; càng xuống sâu càng ít ánh sáng. Nguồn: NOAA Ocean Service, "How far does light travel in the ocean?", https://oceanservice.noaa.gov/facts/light_travel.html · SK-111 giữ cờ: nguồn chỉ có tên trang, không câu trích hay lời trang.
> `fact` mang ý của ví dụ một, vì gợi ý câu q2, q3 và câu q4 (xếp từ nông tới sâu, tối dần) dựa vào ý "chỗ nông có nắng tới đáy" (SK-070 B4).
image.brief: Dùng lại hình `q3` ở bài `goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien`. Từ khoá tìm ảnh (EN): empty beach blue sea
image.alt.en: A beach by the sea
image.alt.vi: Bãi biển vắng
examples.1.en: sunlight reaches the sandy bottom
examples.1.vi: ánh nắng chiếu tới tận đáy cát
examples.2.en: small fish swim near the beach
examples.2.vi: cá nhỏ bơi gần bãi biển
examples.3.en: long, sandy beaches in Vietnam
examples.3.vi: Việt Nam có những bãi biển cát dài
> Ví dụ một đặt nền cho ý "càng sâu càng tối" (đối với ô "Deep sea").
> [CẦN KIỂM] Ở chỗ nước nông gần bờ, ánh nắng chiếu tới đáy cát.

#### group explore_reef
label.en: Coral reef
label.vi: Rạn san hô
color: vang_hoe
sentence.en: Coral reefs are warm and full of fish.
sentence.vi: Rạn san hô ấm và có rất nhiều cá.
fact.en: Small fish hide between the corals.
fact.vi: Cá nhỏ trốn giữa những cụm san hô.
> SK-162 (K3, L6): `fact` cũ "Sea turtles sleep underwater on the reef." nói tên `sea turtle` khi hình ô là rạn san hô không có rùa (hình rùa chỉ ở thẻ Chơi). Câu mới nói điều thấy trong hình rạn (cá nhỏ, cụm san hô). Thẻ rùa biển ở Chơi giữ, `feedback` đổi trỏ nước nắng quanh rùa; giỏ "Coral reef" mở trước giỏ "Open sea" nên rùa vào giỏ rạn không bị từ chối. Bài 8 không còn dựa vào `fact` rùa (câu q3 bài 8 đã đổi từ 29/11).
> [CẦN KIỂM] Cá rạn nhỏ trú trong kẽ san hô, nhất là khi gặp nguy hiểm hay ban đêm; điều này thấy được trong nhiều ảnh rạn san hô.
> [CẦN KIỂM] Rùa biển xanh ngủ dưới nước nhiều giờ, thường nằm dưới gờ đá ở rạn san hô. Nguồn (đã mở 25/11): NOAA Fisheries, "10 tremendous turtle facts", https://www.fisheries.noaa.gov/feature-story/10-tremendous-turtle-facts (trang nói rùa biển ngủ cả dưới nước) và NOAA Office of National Marine Sanctuaries, "Green sea turtle", https://sanctuaries.noaa.gov/vr/hawaii-humpback-whale/green-sea-turtle (trang nói rùa xanh kiếm ăn quanh rạn san hô, thỉnh thoảng nằm nghỉ dưới gờ đá hay trong hốc). **Nguồn đỡ một phần:** không trang nào nói trọn "ngủ dưới nước, trên rạn san hô"; câu ghép hai trang (ngủ dưới nước, nghỉ ở rạn). Người duyệt chuyên môn xem. SK-111 giữ cờ: nguồn đỡ một phần (ghép hai trang).
> `fact` mang ý của ví dụ ba ("sea turtles rest on the reef"): món rùa biển ở kệ Chơi thuộc nhóm "Coral reef", bài 8 câu q3 hỏi rùa biển sống ở đâu (SK-070 B4). Không trùng `fact` thẻ rùa biển ("Sea turtles swim very far across the sea.").
image.brief: Dùng lại hình `q4` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): coral reef underwater fish NOAA
image.alt.en: A coral reef under the sea
image.alt.vi: Rạn san hô dưới biển
examples.1.en: bright colours everywhere
examples.1.vi: màu sắc rực rỡ khắp nơi
examples.2.en: clownfish live here
examples.2.vi: cá hề sống ở đây
examples.3.en: sea turtles rest on the reef
examples.3.vi: rùa biển nghỉ trên rạn san hô
> Câu chính có đúng chữ "warm and full of fish" mà câu q3 hỏi (dòng "Chữ cần dạy trước khi hỏi" ở `_topic.md`). Ví dụ một là nửa đầu của chữ sửa misconception ("Reefs are bright").
> Cá hề chỉ ở Học, Chơi và làm lựa chọn sai câu q5; không câu nào hỏi "cá hề sống ở đâu" (mục Ranh giới).
> [CẦN KIỂM] Cá hề sống trong hải quỳ ở rạn san hô; rùa biển xanh nghỉ, kiếm ăn quanh rạn san hô.

#### group explore_open_sea
label.en: Open sea
label.vi: Biển khơi
color: gi_dong
sentence.en: Far from land, the open sea is deep.
sentence.vi: Xa đất liền, biển khơi rất sâu.
fact.en: Whales come up to breathe air.
fact.vi: Cá voi ngoi lên mặt nước để thở.
> SK-162 (K10, câu q4 xếp nông tới sâu): bản cũ "Whales swim in the wide open sea." không nói độ sâu nên không ô nào cho biết biển khơi sâu hơn biển nông. `fact` rút còn một ý về cá voi trong hình (nằm trong 15 từ của ô: 8 + 6 = 14); ý cá heo thở không khí còn ở câu w2 và thẻ Chơi.
> [CẦN KIỂM] Biển khơi (xa bờ) thường sâu hơn vùng nước gần bờ; lớp nước mặt vẫn có nắng. Câu nói "sâu hơn biển nông", không nói độ sâu cụ thể.
> Đã kiểm SK-111 (NOAA Fisheries, NOAA; dòng ghi lại lời trang) Cá voi, cá heo là động vật có vú, thở bằng phổi, phải ngoi lên mặt nước để hít không khí. Nguồn (đã mở 25/11): NOAA Fisheries, "11 Cool Facts About Whales, Dolphins, and Porpoises", https://www.fisheries.noaa.gov/feature-story/11-cool-cetaceans-facts (trang nói cá voi và cá heo vẫn cần hít thở không khí) và NOAA, "Marine mammals", https://www.noaa.gov/resource-collections/marine-mammals (trang nói thú biển thở không khí bằng phổi).
> `fact` gộp ví dụ hai ("dolphins swim here, too") và ba ("whales come up to breathe air"): món cá heo ở kệ Chơi thuộc nhóm "Open sea" (SK-070 B4). Nối với câu w2 (cá heo là động vật có vú).
image.brief: Dùng lại hình `tray_pacific` ở bài `be-mat-trai-dat/cac-chau-luc-va-dai-duong`. Từ khoá tìm ảnh (EN): humpback whale breaching ocean
image.alt.en: A whale in a wide blue ocean
image.alt.vi: Cá voi giữa đại dương xanh
examples.1.en: deep blue water, far from land
examples.1.vi: nước xanh thẫm, rất xa đất liền
examples.2.en: dolphins swim here, too
examples.2.vi: cá heo cũng bơi ở đây
examples.3.en: whales come up to breathe air
examples.3.vi: cá voi ngoi lên mặt nước để thở
> Ảnh cá voi lưng gù; chữ cho bé chỉ nói "whale" · "cá voi" (mục Tên gọi).
> [CẦN KIỂM] Cá heo sống ngoài biển khơi (nhiều loài); cá voi ngoi lên mặt nước để thở.

#### group explore_deep
label.en: Deep sea
label.vi: Biển sâu
color: cham
sentence.en: The deep sea is dark and cold.
sentence.vi: Biển sâu tối và lạnh.
fact.en: Some jellyfish glow like lamps.
fact.vi: Có loài sứa phát sáng như những ngọn đèn.
> SK-164 (P, 11/12): câu chính cũ "The deep sea is dark, like night. It is cold." hai câu hai ý (K15). Nay một câu "dark and cold", y nguyên ý chính ba và câu q2. Bỏ so sánh "like night" (và `[CẦN KIỂM]` K4 của SK-162): không còn so sánh mới. Ô 6 + 7 = 13 từ. version giữ 1 (SK-164): đổi lời ô Học; q2, q4, q5, q6 cùng điều hỏi, đáp án, lựa chọn (chỉ sửa dòng `> dựa trên`).
> [CẦN KIỂM] Nhiều loài sứa biển sâu tự phát sáng (phát quang sinh học). Nguồn: NOAA Ocean Exploration, "What is bioluminescence?", https://oceanexplorer.noaa.gov/facts/bioluminescence.html · SK-111 giữ cờ: nguồn chỉ có tên trang, không câu trích hay lời trang.
> `fact` mang ý của ví dụ ba và gọi tên con sứa trên ô "Deep sea": câu q5 ("Which animal lives in the dark deep sea?") và món sứa ở nhóm "Deep sea" cần nối sứa với biển sâu, mà câu chính không nhắc sứa (SK-070 B4). "Some" vì chưa chắc con sứa trong ảnh NOAA phát sáng.
image.brief: [ảnh] Một con sứa biển sâu trong suốt trôi giữa làn nước tối gần như đen, ảnh NOAA (phạm vi công cộng), trang gốc ghi độ sâu hoặc ghi là sứa biển sâu; thấy rõ thân sứa và tua, sứa sáng lên trên nền tối; ảnh ngang, sứa ở giữa có khoảng trống xung quanh (dùng cả khung vuông ở Học, kệ Chơi, thẻ sắp thứ tự câu q4 và thẻ ba lựa chọn rất ngang câu q3, q5); không có máy móc, dây cáp, thước đo, chữ, logo, rác. Không dùng sứa ở vùng nước nông, sứa dạt bãi biển, sứa trong bể kính; không dùng cá lồng đèn; không đặt cạnh ảnh sứa `explore_jelly` của chủ đề số một. Từ khoá tìm ảnh (EN): deep sea jellyfish NOAA; Okeanos Explorer jellyfish
image.alt.en: A see-through jellyfish
image.alt.vi: Con sứa trong suốt
examples.1.en: far, far below the waves
examples.1.vi: tít tận bên dưới những con sóng
examples.2.en: almost no sunlight down here
examples.2.vi: dưới này gần như không có ánh nắng
examples.3.en: some jellyfish glow in the dark
examples.3.vi: có loài sứa phát sáng trong bóng tối
> Hình gốc của cả chủ đề: giữ đúng key, `alt` và truy vấn đầu. `alt` không có chữ "dark" (ảnh là đáp án câu q5 "the dark deep sea").
> [CẦN KIỂM] Biển sâu tối và lạnh (gần như không có ánh nắng, nước rất lạnh); nhiều loài sứa biển sâu phát sáng; con sứa trong ảnh NOAA chọn được sống ở tầng sâu (designer ghi độ sâu từ trang gốc). SK-164: cùng ý với dòng `[CẦN KIỂM]` ở Ý chính (dòng 35, giữ vì thêm ý rạn ấm); đã bỏ dòng so sánh "like night" (đã bỏ); nguồn đề xuất NOAA Ocean Exploration (trang ánh sáng và nhiệt độ vùng nước sâu), chưa mở trang.
> `brief` sửa 16/11 theo ảnh thật (designer): bỏ "do tàu lặn không người lái chụp" và tên chương trình Okeanos Explorer. Ảnh đã chọn là sứa *Bathykorus bouilloni* trong suốt trên nền đen, NOAA Hidden Ocean 2005; trang gốc ghi "deep-sea" nhưng không nói chụp tại chỗ dưới biển hay trong bể trên tàu (PM quyết có đổi sang ảnh chắc chắn chụp dưới biển hay không; phương án của designer là sứa màu hồng, khi đó `alt` phải bỏ "see-through"). `alt` giữ.

### new_words
id: 9f4f39f0-19f7-46fd-976d-a7c40ee1f71e
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: ocean, coral_reef

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): ba giỏ là ba vùng biển, đúng ba nhóm `required` cũ: "Coral reef" · "Rạn san hô" (cá hề, rùa biển), "Open sea" · "Biển khơi" (cá heo), "Deep sea" · "Biển sâu" (con sứa). Bốn thẻ. Thẻ sai không vào giỏ; xếp hết bốn thẻ là xong.
> Giỏ lấy lại phần sửa `sea_same_everywhere` mà SK-072 làm mất: mỗi vùng biển có con vật riêng (`done` nói lại ý này). Theo luật ticket (mỗi nhóm `required` một giỏ). Nhóm `limit` "Not a sea animal" (cá chép, ếch, cá sấu: con vật nước ngọt) không phải ý chính của bài, nên bỏ cả ba món bẫy, không thành giỏ. Ý của bẫy cũ (con vật nước ngọt không sống ở biển) vẫn ở câu q1 (lựa chọn sai cá chép, cá thòi lòi).
> Ảnh giỏ: "Open sea" lấy đúng ảnh ô Học "Open sea" (cá voi lưng gù), nên bỏ thẻ cá voi; ảnh này đã bốn chỗ từ trước, thẻ cũ thành ảnh giỏ nên số chỗ không tăng. "Coral reef" không lấy ảnh ô Học (rạn san hô `q4` đã bốn chỗ): dùng ảnh rạn san hô nông có nắng, không con vật, của ô Học *Rạn san hô* (Discoverer). "Deep sea" không lấy ảnh ô Học (là con sứa, cùng loài thẻ): dùng ảnh bạch tuộc biển sâu màu nhạt trong nước tối, của ô Học *Biển sâu tối tăm* (Discoverer), khác loài và khác dáng con sứa.
> Thứ tự giỏ theo ô Học, từ nông tới sâu: "Coral reef" mở trước (màu sắc rực rỡ, dễ thấy nhất), rồi "Open sea", "Deep sea" là giỏ cuối. Lúc giỏ "Coral reef" mở, chạm cá heo hay con sứa thì thẻ về kệ và bé nghe `feedback` của thẻ.
> Bỏ thẻ cá chép: khoá `tray_carp` còn được *Bờ biển và vùng triều* (Discoverer) trỏ tới bằng "Dùng lại hình `tray_carp`"; content-editor không sửa Discoverer. Designer giữ mục ảnh `tray.tray_carp`; đề xuất PM sửa chỗ đó trỏ thẳng ảnh gốc (`explore_fish` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`), ghi ở SK-071 mục "Lô bước 2".

### tray
id: bf4258c1-c023-4ba5-8100-569888931c35
type: sort_into_groups
version: 1
prompt.en: Put each animal in its basket.
prompt.vi: Em xếp mỗi con vật vào đúng giỏ nhé.
messages.start.en: Where in the sea does it live?
messages.start.vi: Con này sống ở vùng biển nào nhỉ?
messages.done.en: Great! Each part of the sea has different animals.
messages.done.vi: Tuyệt! Mỗi vùng biển có những con vật riêng.
> E2 (29/11 tối; tester E1e SK-071 mục 8, `age_words_en`): `done` câu sau chín từ → tám ("its own" → "different", cùng ý). VI không đổi. Cần clip EN mới cho `done`.
> `prompt` sáu từ, `start` bảy từ, `done` mười từ (sửa `sea_same_everywhere`, đúng với cả bộ thẻ). Lời `balanced`, `has_limited` của khay SK-072 bỏ. Sinh lại clip `prompt`, `start`, `done` EN và VI.

#### group tray_reef
label.en: Coral reef
label.vi: Rạn san hô
color: vang_hoe
image.brief: Dùng lại hình `explore_warm` ở bài `dai-duong/ran-san-ho`. Từ khoá tìm ảnh (EN): shallow coral reef sunlight clear water
image.alt.en: A sunny reef in clear, shallow water
image.alt.vi: Rạn san hô trong làn nước nông, trong, đầy nắng

#### group tray_open
label.en: Open sea
label.vi: Biển khơi
color: gi_dong
image.brief: Dùng lại hình `tray_pacific` ở bài `be-mat-trai-dat/cac-chau-luc-va-dai-duong`. Từ khoá tìm ảnh (EN): humpback whale breaching ocean
image.alt.en: A whale in a wide blue ocean
image.alt.vi: Cá voi giữa đại dương xanh

#### group tray_deep
label.en: Deep sea
label.vi: Biển sâu
color: cham
image.brief: Dùng lại hình `explore_cold` ở bài `dai-duong/bien-sau-toi-tam`. Từ khoá tìm ảnh (EN): dumbo octopus deep sea NOAA
image.alt.en: A soft, pale octopus with fins like ears
image.alt.vi: Con bạch tuộc mềm, màu nhạt, có vây như đôi tai

#### item tray_clownfish
label.en: Clownfish
label.vi: Cá hề
group: tray_reef
image.brief: [ảnh] Một hoặc hai con cá hề màu cam sọc trắng bơi giữa các tua của hải quỳ, nhìn ngang, thấy cả con cá; ảnh dưới nước ngoài biển tự nhiên, nước sáng; ảnh ngang có khoảng trống quanh cá (dùng cả khung vuông kệ Chơi và thẻ ba lựa chọn rất ngang câu q5); không phải cá trong bể kính, không có thợ lặn, người, tay người, chữ hay logo. Ảnh chụp ở Nha Trang thì tốt; nếu ảnh không chụp ở đó thì bỏ tên nơi. Từ khoá tìm ảnh (EN): clownfish anemone; Amphiprion ocellaris
image.alt.en: A clownfish in an anemone
image.alt.vi: Cá hề trong hải quỳ
feedback.en: Look at the bright colours around it.
feedback.vi: Em nhìn những màu sắc rực rỡ quanh nó nhé.
> Hình gốc của cả chủ đề: giữ đúng key, `alt` và truy vấn đầu.

#### item tray_jellyfish
label.en: Jellyfish
label.vi: Con sứa
group: tray_deep
image.brief: Dùng lại hình `explore_deep`. Từ khoá tìm ảnh (EN): deep sea jellyfish NOAA
image.alt.en: A see-through jellyfish
image.alt.vi: Con sứa trong suốt
feedback.en: Look! Is the water around it dark?
feedback.vi: Em nhìn xem, nước quanh nó có tối không?

#### item tray_sea_turtle
label.en: Sea turtle
label.vi: Rùa biển
group: tray_reef
image.brief: [ảnh] Một con rùa biển xanh đang bơi trong nước biển xanh trong, nhìn ngang hoặc hơi chếch từ trên xuống, thấy cả mai, bốn chân chèo và đầu; ưu tiên ảnh rùa bơi ngang qua hoặc nằm nghỉ trên rạn san hô, không có thì ảnh rùa bơi giữa nước xanh cũng được; ảnh ngang có khoảng trống quanh con vật (dùng cả khung vuông kệ Chơi, từ `sea_turtle`, thẻ thưởng và thẻ ba lựa chọn rất ngang câu q5; bài 7 còn dùng); không có thợ lặn, người, tay người, thiết bị gắn trên mai, lưới, rác, túi ni lông, chữ hay logo; không phải rùa nằm trên bãi cát. Ảnh chụp ở Côn Đảo thì tốt; nếu ảnh không chụp ở đó thì bỏ tên nơi. Từ khoá tìm ảnh (EN): Chelonia mydas; green sea turtle swimming
image.alt.en: A sea turtle swimming
image.alt.vi: Rùa biển đang bơi
feedback.en: Look at the sunny water around it.
feedback.vi: Em nhìn làn nước đầy nắng quanh nó nhé.
> Hình gốc của cả chủ đề: giữ đúng key, `alt` và truy vấn đầu. Rùa biển cũng bơi ra biển khơi; giỏ của thẻ này dựa vào `fact` ô "Coral reef" (từ SK-070; trước là ví dụ ba), và `feedback` gợi bé nhớ đúng câu đó. Giỏ "Coral reef" mở trước "Open sea", nên rùa biển vào giỏ rạn san hô trước khi giỏ biển khơi mở: không có lần từ chối nào trái với ý có lý của bé.

#### item tray_dolphin
label.en: Dolphin
label.vi: Cá heo
group: tray_open
image.brief: Dùng lại hình `tray_dolphin` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): dolphin jumping out of sea NOAA
image.alt.en: A dolphin jumping out of the sea
image.alt.vi: Cá heo nhảy lên khỏi mặt biển
feedback.en: Remember who swims with the whales.
feedback.vi: Em nhớ lại con nào bơi cùng cá voi nhé.
> `feedback` năm tới bảy từ EN, không gọi tên giỏ (không nói "reef", "open", "deep"). Cá heo: gợi `fact` ô "Open sea" ("Whales and dolphins breathe air"). Bỏ thẻ cá sấu (khoá gốc `tray_croc` ở bài 1 còn nguyên).

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q3, q5; ba lựa chọn), `true_false` (q2 Đúng, q6 Sai), `order_sequence` (q4, ba thẻ, một thứ tự đúng).
> Hình câu `single_choice` và `order_sequence` là hàng rào tre trung tính (như *Sinh vật sống ở đâu?* bài năm q4). Câu nào cũng tự đủ nghĩa khi chỉ nghe.
> Mỗi câu `single_choice` có lựa chọn sai bé đã gặp; đáp án là ảnh bé vừa xem ở Học, không phải ảnh mới duy nhất. Không hai con sứa, không hai cảnh giống nhau trong một câu.

### q1
id: a5897b2a-7fcc-4aec-8135-313248b76d3c
format: single_choice
version: 1
dok: 1
prompt.en: Which animal lives in the open sea?
prompt.vi: Con nào sống ở biển khơi?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think about who needs the most room.
hint.vi: Em nghĩ xem con nào cần nhiều chỗ nhất nhé.
explanation_correct.en: Yes! Whales swim far from land.
explanation_correct.vi: Đúng rồi! Cá voi bơi rất xa đất liền.
explanation_wrong.en: The answer is the whale. It swims far from land.
explanation_wrong.vi: Đáp án là cá voi. Cá voi bơi rất xa đất liền.
> version giữ 1 (SK-162): chỉ đổi lời, cùng điều hỏi (con vật ở biển khơi), cùng đáp án cá voi, cùng ba lựa chọn.
> SK-162: prompt đổi từ "wide open ocean" (chữ `ocean` chỉ có ở khối Từ vựng, K10, K14) sang "open sea" đúng nhãn ô. Giữ điều được hỏi (con vật ở biển khơi), không bump.
> dựa trên ô Open sea (nhãn "Open sea", hình cá voi, `fact` "Whales come up to breathe air.").
> DOK 1: nhớ lại câu chính ô "Open sea". Hai lựa chọn sai là cá bé đã gặp (cá chép ở chủ đề số một; cá thòi lòi ở chủ đề số hai, bài 1, bài 4), đều sống ở nước ngọt hay bùn ven biển. Gợi ý là cách nghĩ (con to cần chỗ rộng), không trỏ tới ô Học.

#### option q1_carp
correct: false
feedback.en: A carp swims in a fresh pond.
feedback.vi: Cá chép bơi trong ao nước ngọt.
label.en: carp
label.vi: cá chép
image.brief: Dùng lại hình `explore_fish` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): common carp swimming underwater side view
image.alt.en: A carp swimming
image.alt.vi: Con cá chép đang bơi

#### option q1_mudskipper
correct: false
feedback.en: A mudskipper hops on mangrove mud.
feedback.vi: Cá thòi lòi nhảy trên bùn rừng ngập mặn.
label.en: mudskipper
label.vi: cá thòi lòi
image.brief: Dùng lại hình `mudskipper` ở bài `sinh-vat-song-o-dau/noi-song-cua-con-vat`. Từ khoá tìm ảnh (EN): mudskipper on mud Periophthalmus
image.alt.en: A mudskipper by the water
image.alt.vi: Cá thòi lòi bên mép nước
> `alt` riêng của chủ đề (designer 16/11): ảnh thật là cá thòi lòi trên mỏm đá bùn ven nước; `alt` gốc ở *Sinh vật sống ở đâu?* bài bốn chưa đổi.

#### option q1_whale
correct: true
label.en: whale
label.vi: cá voi
image.brief: Dùng lại hình `tray_pacific` ở bài `be-mat-trai-dat/cac-chau-luc-va-dai-duong`. Từ khoá tìm ảnh (EN): humpback whale breaching ocean
image.alt.en: A big whale
image.alt.vi: Con cá voi lớn
> **Lệch `_topic.md` (chỉ ở chỗ này):** `alt` gốc "A whale in a wide blue ocean" có chữ "wide" của câu hỏi (mục Lỗi hay gặp, số mười hai); TEMPLATE cho sửa `alt` ở chỗ dùng lại để khỏi lộ đáp án. Các chỗ khác giữ `alt` gốc.

### q2
id: 7d31f4f8-4094-4eb2-8a9f-9a38484f74b7
format: true_false
version: 2
dok: 1
prompt.en: A diver needs a lamp down deep.
prompt.vi: Thợ lặn xuống sâu cần đèn soi.
image.brief: [ảnh] Nhìn từ dưới biển lên: chỉ còn chút nắng, xung quanh tối. Từ khoá tìm ảnh (EN): underwater looking up dark sea
image.alt.en: Dark water with a little light above
image.alt.vi: Dưới nước tối, chỉ có chút sáng ở trên
answer: true
hint.en: Think how far down sunlight can go.
hint.vi: Em nghĩ xem ánh nắng xuống sâu được bao xa nhé.
explanation_correct.en: Yes! Sunlight cannot reach that far down.
explanation_correct.vi: Đúng rồi! Ánh nắng không xuống được sâu tới vậy.
explanation_wrong.en: This is true. It is dark there.
explanation_wrong.vi: Câu này đúng. Dưới đó tối om.
feedback_false.en: Far below the waves, the water is dark.
feedback_false.vi: Tít dưới những con sóng, nước biển tối om.
> dựa trên ô Deep sea (câu chính "The deep sea is dark and cold.").
> DOK 1: nhớ lại ý chính ba (câu chính ô "Deep sea"). Hình là mặt đại dương có sóng, không phải ảnh biển sâu, nên không làm bằng chứng cho phía nào. Phản hồi nói "tối", giải thích khi sai nói "lạnh": hai câu app đọc liền không lặp ý.

### q3
id: 05fd6399-f810-47bd-90d9-1f5eec441081
format: single_choice
version: 1
dok: 1
prompt.en: Which place is warm and full of fish?
prompt.vi: Nơi nào ấm và có rất nhiều cá?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think about where sunlight warms the water.
hint.vi: Em nghĩ xem ánh nắng sưởi ấm nước biển ở đâu nhé.
explanation_correct.en: Yes! Many fish swim in the warm water.
explanation_correct.vi: Đúng rồi! Rất nhiều cá bơi trong làn nước ấm.
explanation_wrong.en: The answer is the coral reef. Its water is warm.
explanation_wrong.vi: Đáp án là rạn san hô. Nước ở đó ấm.
> DOK 1: nhớ lại câu chính ô "Coral reef". Ba cảnh khác nhau rõ bằng mắt: nước tối có con sứa (biển sâu, ô Học hôm nay), rạn san hô nhiều màu, băng biển trắng (bài 1). Gợi ý nối với `fact` ô "Shallow water" (nắng chiếu tới đáy; trước SK-070 là ví dụ một), không trỏ tới ô "Coral reef".
> `alt` của đáp án không có chữ "warm", "fish".
> dựa trên ô Coral reef (câu chính "Coral reefs are warm and full of fish.").
> SK-162: giải thích đúng đổi từ "Clownfish and sea turtles live there." (điều ở thẻ Chơi, không ở ô Học) sang lý do thấy được trong hình rạn (nhiều cá, nước ấm).

#### option q3_deep
correct: false
feedback.en: The deep sea is dark and cold.
feedback.vi: Biển sâu tối và lạnh.
label.en: deep sea
label.vi: biển sâu
image.brief: Dùng lại hình `explore_cold` ở bài `dai-duong/bien-sau-toi-tam`. Từ khoá tìm ảnh (EN): dumbo octopus deep sea NOAA
image.alt.en: A soft, pale octopus with fins like ears
image.alt.vi: Con bạch tuộc mềm, màu nhạt, có vây như đôi tai
> SK-162: đổi từ hình sứa `explore_deep` sang hình bạch tuộc biển sâu của giỏ "Deep sea" ở Chơi, để sứa chỉ còn ở câu q5 (`option_and_card` q3_deep, q4_deep, q5_jellyfish = 3 chỗ trước đây).

#### option q3_reef
correct: true
label.en: coral reef
label.vi: rạn san hô
image.brief: Dùng lại hình `q4` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): coral reef underwater fish NOAA
image.alt.en: A coral reef under the sea
image.alt.vi: Rạn san hô dưới biển

#### option q3_ice
correct: false
feedback.en: Sea ice floats on a very cold sea.
feedback.vi: Băng biển nổi trên mặt biển rất lạnh.
label.en: sea ice
label.vi: băng biển
image.brief: Dùng lại hình `explore_ice` ở bài `noi-song-tren-trai-dat/bac-cuc`. Từ khoá tìm ảnh (EN): Arctic sea ice
image.alt.en: Sea ice on a cold sea
image.alt.vi: Băng nổi trên biển lạnh

### q4
id: e88e370e-3824-4a17-b329-0923bc875106
format: order_sequence
version: 2
dok: 2
prompt.en: Order from shallow to deep.
prompt.vi: Xếp từ nông tới sâu.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
answer: q4_beach, q4_open, q4_deep
hint.en: Think of a boat going far from land.
hint.vi: Em tưởng tượng một chiếc thuyền đi thật xa đất liền nhé.
explanation_correct.en: Yes! The water gets deeper and darker.
explanation_correct.vi: Đúng rồi! Nước càng lúc càng sâu, càng tối.
explanation_wrong.en: The order is shallow, open, then deep. The water gets deeper.
explanation_wrong.vi: Thứ tự là nông, khơi, rồi sâu. Nước càng lúc càng sâu.
> **SK-162 (10/12): q4 đổi ba thẻ (bump 1 → 2; pm chốt (c)).** Bản cũ xếp "shallow water, coral reef, deep sea": không ô nào nói độ sâu của rạn san hô, mà rạn nằm ở nước nông như vùng gần bờ, nên vị trí hai thẻ đầu không có căn cứ (K10, khoa học). Nay xếp biển nông (ô Shallow water: "the water is shallow"), biển khơi (ô Open sea: "Far from land, the open sea is deep"), biển sâu (ô Deep sea: "dark, like night"). DOK 2: so ba vùng theo độ sâu. Hint chỉ nói "đi xa đất liền", không nêu thẻ đầu (bản cũ "boat leaving the beach" nêu bãi biển).
> dựa trên ô Shallow water (câu chính "Near the beach, the water is shallow."), ô Open sea (câu chính "Far from land, the open sea is deep.") và ô Deep sea (nhãn "Deep sea", câu chính "The deep sea is dark and cold.").
> Đúng một thứ tự đúng; thẻ trong file không theo thứ tự đúng. Ba thẻ cắt vuông cùng cỡ cảnh (Ghi chú cho hoạ sĩ). Câu `order_sequence` chưa có `feedback` (SK-044); dùng `hint`.
> [CẦN KIỂM] Vùng nước xa bờ (biển khơi) thường sâu hơn vùng nước gần bờ, và biển sâu còn sâu hơn; lớp nước mặt biển khơi vẫn có nắng. Bài chỉ nói thứ tự, không nói độ sâu cụ thể.

#### item q4_open
label.en: open sea
label.vi: biển khơi
image.brief: [ảnh] Mặt nước biển khơi xa đất liền, chỉ thấy phần mặt nước gợn sóng màu xám sẫm (đã cắt bỏ chân trời, thuyền, bờ); không người, tàu, giàn khoan hay chữ; không phải ảnh cá voi (đã dùng ở câu q1), không phải sóng lớn của `tray_atlantic` (đã dùng ở câu q2, q6), không phải băng. Cắt 5:2 cùng cỡ hai thẻ còn lại. Ảnh đã chọn: File:Ocean water surface.jpg (Florence Lilly, phạm vi công cộng). Từ khoá tìm ảnh (EN): ocean water surface; open sea waves
image.alt.en: Dark waves far from land
image.alt.vi: Sóng sẫm màu xa bờ

#### item q4_deep
label.en: deep sea
label.vi: biển sâu
image.brief: [ảnh] Một con hải sâm biển sâu trong suốt (chi Peniagone) trôi giữa nền nước tối gần như đen, thấy rõ thân và các tua; không phải con sứa (sứa đã dùng ở ô Học và câu q5), không máy móc, dây cáp, thước đo, người hay chữ; cắt 5:2 cùng cỡ hai thẻ còn lại (designer chọn, NOAA, phạm vi công cộng; thay ảnh tuyết biển `Marinesnow-splash.jpg` trông như "tuyết"/"sao bay", SK-164). Từ khoá tìm ảnh (EN): Peniagone sea cucumber deep sea NOAA
image.alt.en: A see-through sea cucumber in dark water
image.alt.vi: Con hải sâm trong suốt trong làn nước tối

#### item q4_beach
label.en: shallow water
label.vi: biển nông
image.brief: Dùng lại hình `q3` ở bài `goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien`. Từ khoá tìm ảnh (EN): empty beach blue sea
image.alt.en: A beach by the sea
image.alt.vi: Bãi biển vắng

### q5
id: f40b9429-d1ed-4ce4-8438-76775ed485bc
format: single_choice
version: 1
dok: 2
prompt.en: Which animal lives in the dark deep sea?
prompt.vi: Con nào sống ở biển sâu tối om?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look at the water around each animal.
hint.vi: Em nhìn làn nước quanh mỗi con vật nhé.
explanation_correct.en: Yes! Some jellyfish glow in the dark.
explanation_correct.vi: Đúng rồi! Có loài sứa phát sáng trong bóng tối.
explanation_wrong.en: The answer is the jellyfish. It lives far down.
explanation_wrong.vi: Đáp án là con sứa. Sứa sống ở tít dưới sâu.
> DOK 2: xếp ba con vật biển vào đúng vùng (rạn san hô sáng hay biển sâu tối), dựa vào ô Học và phần Chơi; bé so nền nước trong ảnh với điều đã học. Ba con khác nhau rõ bằng mắt. Không có ảnh sứa nào khác trong câu.
> [CẦN KIỂM] Rùa biển phải ngoi lên mặt nước để thở; rùa biển xanh sống ở vùng nước nông, ven bờ (một số loài rùa biển khác lặn sâu, nhưng không sống ở biển sâu).
> dựa trên ô Deep sea (nhãn "Deep sea", câu chính "The deep sea is dark and cold.", `fact` "Some jellyfish glow like lamps.").

#### option q5_jellyfish
correct: true
label.en: jellyfish
label.vi: con sứa
image.brief: Dùng lại hình `explore_deep`. Từ khoá tìm ảnh (EN): deep sea jellyfish NOAA
image.alt.en: A see-through jellyfish
image.alt.vi: Con sứa trong suốt

#### option q5_clownfish
correct: false
feedback.en: A clownfish lives in a sunny reef.
feedback.vi: Cá hề sống ở rạn san hô đầy nắng.
label.en: clownfish
label.vi: cá hề
image.brief: Dùng lại hình `tray_clownfish`. Từ khoá tìm ảnh (EN): clownfish anemone
image.alt.en: A clownfish in an anemone
image.alt.vi: Cá hề trong hải quỳ

#### option q5_turtle
correct: false
feedback.en: A sea turtle swims up to breathe air.
feedback.vi: Rùa biển bơi lên mặt nước để thở.
label.en: sea turtle
label.vi: rùa biển
image.brief: Dùng lại hình `tray_sea_turtle`. Từ khoá tìm ảnh (EN): Chelonia mydas
image.alt.en: A sea turtle swimming
image.alt.vi: Rùa biển đang bơi

### q6
id: 7b2a32fc-8f05-4f83-93bf-18d7e8ee780e
format: true_false
version: 2
dok: 2
misconception: sea_same_everywhere
prompt.en: Reefs are dark, like the deep sea.
prompt.vi: Rạn san hô cũng tối om như biển sâu.
image.brief: Dùng lại hình `explore_reef`. Từ khoá tìm ảnh (EN): coral reef sea fans
image.alt.en: Yellow corals and small fish
image.alt.vi: San hô vàng và đàn cá nhỏ
answer: false
hint.en: Look at the colours in this picture.
hint.vi: Em nhìn màu sắc trong hình này nhé.
explanation_correct.en: Reefs are bright. The deep sea is dark.
explanation_correct.vi: Rạn san hô sáng sủa. Biển sâu thì tối om.
explanation_wrong.en: This is false. Sunlight reaches a reef.
explanation_wrong.vi: Câu này sai. Nắng chiếu tới rạn san hô.
feedback_true.en: The deep sea is darker than a reef.
feedback_true.vi: Biển sâu tối hơn rạn san hô.
> Câu misconception (`sea_same_everywhere`), bằng hình, DOK 2: bé chỉ thấy mặt biển xanh ngoài bãi tắm sẽ nghĩ biển chỗ nào cũng thế và chạm ngón cái lên. Bé áp điều đã học (bốn ô Học, ba giỏ vùng biển ở Chơi, câu q4) để bác câu nói. Câu khẳng định, không chữ phủ định; chỉ kiểm một việc.
> Hình là mặt đại dương có sóng: không thấy đáy, không thấy rạn san hô hay nước tối, nên không làm bằng chứng cho phía nào. Gợi ý trỏ tới cả bốn ô, không gọi tên ô nào.
> dựa trên ô Coral reef (câu chính "warm and full of fish") và ô Deep sea (câu chính "The deep sea is dark and cold."); K13: giải thích đúng nói hai điều thấy được ("Reefs are bright. The deep sea is dark.").
> `explanation_correct` đứng một mình được cho thẻ "Ý sai → Ý đúng" ở bước Tổng kết: "The sea is the same everywhere." → "Reefs are bright. The deep sea is dark." Chữ sửa của key ở `_topic.md` ("Reefs are bright, but the deep sea is dark.") có chín từ, quá giới hạn tám từ, nên ở đây tách hai câu.

## Từ vựng

### ocean
id: 266935ea-3aa8-4777-8bee-87e7261a26ca
tier: core
term.en: ocean
term.vi: đại dương
example.en: Big waves roll across the ocean.
example.vi: Sóng lớn cuộn trên đại dương.
image.brief: Dùng lại hình `tray_atlantic` ở bài `be-mat-trai-dat/cac-chau-luc-va-dai-duong`. Từ khoá tìm ảnh (EN): Atlantic Ocean waves
image.alt.en: Big waves on a wide ocean
image.alt.vi: Sóng lớn giữa đại dương rộng
> Bảng Hình dùng chung chưa ghi hình cho từ `ocean`; chọn `tray_atlantic` (đã dùng ở q2, q6) vì là ảnh đại dương rộng, không con vật. Phiên chính thêm "từ `ocean`" vào dòng `tray_atlantic` của bảng.

### coral_reef
id: e56c64a4-d740-472c-91be-547dbf5f4c17
tier: core
term.en: coral reef
term.vi: rạn san hô
example.en: Many fish swim around the coral reef.
example.vi: Rất nhiều cá bơi quanh rạn san hô.
image.brief: Dùng lại hình `q4` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): coral reef underwater fish NOAA
image.alt.en: A coral reef under the sea
image.alt.vi: Rạn san hô dưới biển

### deep_sea
id: c1667378-9734-4598-9a00-db032f600972
tier: extra
term.en: deep sea
term.vi: biển sâu
example.en: The deep sea is far below the waves.
example.vi: Biển sâu ở tít bên dưới những con sóng.
image.brief: Dùng lại hình `explore_deep`. Từ khoá tìm ảnh (EN): deep sea jellyfish NOAA
image.alt.en: A see-through jellyfish
image.alt.vi: Con sứa trong suốt

### whale
id: 1827dc64-42b0-4664-9690-a98c689cc541
tier: extra
term.en: whale
term.vi: cá voi
example.en: Whales swim far across the ocean.
example.vi: Cá voi bơi rất xa qua đại dương.
image.brief: Dùng lại hình `tray_pacific` ở bài `be-mat-trai-dat/cac-chau-luc-va-dai-duong`. Từ khoá tìm ảnh (EN): humpback whale breaching ocean
image.alt.en: A whale in a wide blue ocean
image.alt.vi: Cá voi giữa đại dương xanh
> [CẦN KIỂM] Cá voi lưng gù bơi đường rất xa giữa các vùng biển.

### sea_turtle
id: 338e1c72-fa6d-4b47-9faf-d7a9bc9ecc8e
tier: extra
term.en: sea turtle
term.vi: rùa biển
example.en: A sea turtle rests on the reef.
example.vi: Rùa biển nghỉ trên rạn san hô.
image.brief: Dùng lại hình `tray_sea_turtle`. Từ khoá tìm ảnh (EN): Chelonia mydas
image.alt.en: A sea turtle swimming
image.alt.vi: Rùa biển đang bơi
> Không lẫn với từ "turtle · con rùa" của chủ đề số một (mục Tên gọi).

## Thưởng

### sea_turtle_card
id: 16117dde-202a-425f-8c7b-44ddedf000ca
set: animals
rarity: common
name.en: Sea turtle
name.vi: Rùa biển
tag.en: Swims in Vietnam's seas
tag.vi: Bơi ở biển Việt Nam
fact.en: Sea turtles swim very far across the sea.
fact.vi: Rùa biển bơi rất xa, qua nhiều vùng biển.
image.brief: Dùng lại hình `tray_sea_turtle`. Từ khoá tìm ảnh (EN): Chelonia mydas
image.alt.en: A sea turtle swimming
image.alt.vi: Rùa biển đang bơi
> [CẦN KIỂM] Rùa biển xanh có ở biển Việt Nam (Côn Đảo); rùa biển bơi đường rất xa giữa nơi kiếm ăn và bãi đẻ (thẻ không nói chuyện đẻ trứng).
> Bộ `set: animals` đã có (chủ đề số một); rùa biển chưa có thẻ. Thẻ không nói "quý hiếm", "sắp tuyệt chủng", "bị săn bắt".

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q2, q6, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** toàn ảnh chụp thật. Không bản đồ, không quả địa cầu, không ảnh Trái Đất từ vũ trụ. Ảnh dưới nước: không thợ lặn, người, thuyền, rác, lưới, chữ, logo; con vật hoang dã, không bể kính.
- **Ảnh mới (ba):** sứa biển sâu trong nước tối, ảnh NOAA (`explore_deep`); rùa biển xanh đang bơi (`tray_sea_turtle`); cá hề trong hải quỳ (`tray_clownfish`). Cả ba là hình gốc của chủ đề (bảng Hình dùng chung ở `_topic.md`): giữ đúng key, `alt` và truy vấn đầu.
- **Ảnh dùng lại:**
  - *Bề mặt Trái Đất* (Discoverer) bài hai: `tray_pacific` cá voi lưng gù (ô Học, kệ Chơi, q1, từ `whale`), `tray_atlantic` sóng giữa đại dương (q2, q6, từ `ocean`).
  - *Hô hấp* (Discoverer): `q4` rạn san hô NOAA (ô Học, q3, q4, từ `coral_reef`).
  - *Gọi tên và nhóm động vật*: `oc-bach-tuoc-va-con-vat-bien` `q3` bãi biển vắng (ô Học, q4); `dong-vat-co-vu` `tray_dolphin` (w2, kệ Chơi); `ca-va-luong-cu` `explore_fish` cá chép (kệ Chơi, q1); `con-vat-nuoi-trong-nha` `w1` hàng rào tre (hình câu q1, q3, q4, q5).
  - *Khủng long* (Discoverer): `q4_frog` (kệ Chơi).
  - *Sinh vật sống ở đâu?* bài bốn: `mudskipper` (q1).
  - Chủ đề này: bài 1 `explore_ice` (q3), `tray_croc` cá sấu Xiêm (kệ Chơi; từ 16/11 thay `q1_reptiles` của *Khủng long*); bài 4 `explore_swamp` (w1; manifest `same_as learn.explore.explore_swamp`, SK-179).
- **`alt` khác ở chỗ dùng lại:** q1_whale ("A big whale" · "Con cá voi lớn"), để `alt` của đáp án không có chữ "wide" của câu hỏi; q1_mudskipper ("A mudskipper by the water" · "Cá thòi lòi bên mép nước", 16/11), để khớp ảnh thật.
- **Câu q4 (sắp thứ tự):** ba thẻ vuông cùng cỡ cảnh: bãi biển nông thấy nước trong; rạn san hô dưới nước; nước tối có con sứa. Cắt sao cho bé không xếp theo màu sáng tối của khung cắt mà theo cảnh (cả ba vẫn thấy rõ là biển).
- **Một ảnh, nhiều khung:** sứa biển sâu, rùa biển, cá hề dùng ở khung vuông (Học, kệ Chơi, thẻ q4, từ, thẻ thưởng) và thẻ ba lựa chọn rất ngang 5:2 (q3, q5). Chọn ảnh ngang có khoảng trống quanh con vật; làm mục `crop` riêng cho từng khung.
- **Ảnh khó:**
  - biển sâu: Commons khoảng sáu ảnh sứa biển sâu NOAA, chỉ khoảng hai ảnh "biển sâu tối" đúng nghĩa; ảnh phải tối mà vẫn nhận ra con sứa; không dùng cá lồng đèn (nhiều ảnh mẫu chết, trông đáng sợ);
  - rùa biển: tránh ảnh có thợ lặn, thiết bị gắn trên mai, rùa vướng lưới, rác;
  - cá hề: nhiều ảnh chụp trong bể kính; chọn ảnh ngoài biển;
  - ảnh mang tên nơi (Côn Đảo, Nha Trang): trang gốc phải ghi đúng nơi; không thì bỏ tên nơi.
- **Cần kiểm thêm (xong 16/11):** ảnh `q1_reptiles` há miệng thấy răng; designer đã đổi sang ảnh cá sấu Xiêm miệng khép (`tray_croc` ở bài 1).
- **Còn mở (PM):** ảnh `explore_deep` (NOAA Hidden Ocean 2005) có thể chụp trong bể trên tàu; trang gốc không nói (ghi chú dưới ô "Deep sea").
- **Màu:** Học: biển nông `nau_dat`, rạn san hô `vang_hoe`, biển khơi `gi_dong`, biển sâu `cham`. Giỏ (SK-071, 29/11): rạn san hô `vang_hoe`, biển khơi `gi_dong`, biển sâu `cham` (cùng màu với ô Học). (Khay cũ có thêm nhóm không sống ở biển `do_son`.)
- **Màn giỏ (SK-071 bước 2):** "Coral reef" là ảnh rạn san hô nông có nắng của ô Học `explore_warm` bài *Rạn san hô* (Discoverer; thẻ: cá hề, rùa biển), khung vuông `tray_item` thấy san hô và nước trong, không con vật nổi bật; "Open sea" là ảnh cá voi lưng gù của ô Học "Open sea" (thẻ: cá heo), dùng mục `crop` vuông cũ của thẻ cá voi; "Deep sea" là ảnh bạch tuộc biển sâu của ô Học `explore_cold` bài *Biển sâu tối tăm* (Discoverer; thẻ: con sứa), khung vuông thấy con bạch tuộc trên nền tối. Mục ảnh `tray.tray_whale` của bài này đổi thành mục giỏ `tray.tray_open` (cùng ảnh, cùng crop). **Giữ** mục `tray.tray_carp` (Discoverer *Bờ biển và vùng triều* trỏ tới); `tray.tray_frog`, `tray.tray_croc` của bài này không còn chỗ nào trỏ tới.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; chốt sau khi phiên chính chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `dai-duong/ran-san-ho/explore_warm` rạn san hô nông | giỏ "Coral reef" | 1 |
  | `dai-duong/bien-sau-toi-tam/explore_cold` bạch tuộc biển sâu | giỏ "Deep sea" | 1 |
  | `be-mat-trai-dat/tray_pacific` cá voi | ô Học, giỏ "Open sea", q1_whale, từ `whale` | 4 (thẻ cũ thành ảnh giỏ, không tăng; quá luật 7 từ trước, SK-077) |
  | `tray_clownfish` cá hề | thẻ, q5_clownfish | 2 |
  | `tray_sea_turtle` rùa biển | thẻ, q5_turtle, từ `sea_turtle`, thẻ thưởng | 4 (quá luật 7 từ trước; SK-077) |
  | `goi-ten…/tray_dolphin` cá heo | w2, thẻ | 2 |
  | `explore_deep` con sứa | ô Học, thẻ, q3, q4, q5, từ `deep_sea` | 6 (quá luật 7 từ trước; SK-077) |
  | `ho-hap/q4` rạn san hô | ô Học, q3, q4, từ `coral_reef` | 4 (không dùng ở giỏ; SK-077) |
  | `goi-ten…/explore_fish` cá chép | q1_carp | 1 (bỏ thẻ) |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (ocean, coral_reef). Chơi `sort_into_groups` (SK-071 bước 2): ba giỏ (`tray_reef`, `tray_open`, `tray_deep`, theo thứ tự mở), bốn thẻ (hai, một, một), không món bẫy. Khởi động `true_false` (w1 Sai, w2 Đúng). Quiz `single_choice` (q1, q3, q5; ba lựa chọn), `true_false` (q2 Đúng, q6 Sai), `order_sequence` (q4, ba thẻ, `answer: q4_beach, q4_reef, q4_deep`). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`sea_same_everywhere`). Không có `labels` ở câu `true_false`.
- **Thứ tự lựa chọn trong file** (theo bảng ở `_topic.md`; app xáo trên màn, SK-047): q1 đáp án ở chỗ ba, q3 chỗ hai, q5 chỗ một. Thẻ q4 trong file: rạn san hô, biển sâu, biển nông (không theo thứ tự đúng).
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Coral reef" mở; chạm Con sứa → thẻ về kệ, đọc `feedback` ("Look! Is the water around it dark?"); chạm Cá hề, Rùa biển → giỏ đóng, giỏ "Open sea" mở; chạm Cá heo → giỏ đóng, giỏ "Deep sea" mở; chạm Con sứa → `done` và mũi tên sang Quiz.
- **Khởi động trỏ sang bài khác:** w1 → `noi-song-tren-trai-dat/rung-ngap-man-va-dam-lay` (bài 4 phải có id trước khi chạy `ids` bài này); w2 → `goi-ten-va-nhom-dong-vat/dong-vat-co-vu` (đã có id).
- **Từ EN có thể ngoài Starters/Movers:** ocean, coral reef, reef, deep sea, open sea, shallow, sandy, bottom, colours, clownfish, sea turtle, whale, dolphin, mammal, breathe, jellyfish, glow, waves, swamp, lotus, carp, mudskipper, mangrove, crocodile, sea ice, sunlight, darker. Nghe thử giọng EN đọc "clownfish", "jellyfish", "coral reef"; giọng VI đọc "rạn san hô", "biển khơi".
