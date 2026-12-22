---
id: 895ac6db-2dfe-4031-8867-291ab64dff1c
topic: nui-song-va-bien
slug: bai-bien-dao-va-vinh
order: 5
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Beaches, islands and bays
vi: Bãi biển, đảo và vịnh
> Giữ đúng tên ở `content/syllabus.json` (key `new-mountains-rivers-and-seas`, bài số năm). `id` là `lesson_id` của danh mục.

## Mục tiêu
en: I can name beaches, islands and bays.
vi: Em gọi tên được bãi biển, đảo và vịnh.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ngày 19/11/2026, ticket SK-058; rà lại theo rubric K1–K16 ngưỡng Explorer ở lô SK-163 (11/12/2026, vòng 1, Y). Mọi dòng `id:` khác để trống.
> SK-058 khuyến nghị 3: bài dạy **hình dạng bờ biển** (bãi cát, bãi đá, đảo, vịnh). Không làm lại "biển mặn", rạn san hô, biển sâu, con vật biển (#4 bài 5); con vật chỉ làm cảnh (cua trong khe đá).
> Khuyến nghị 5: đảo chỉ lấy đảo ven bờ (Cát Bà, Phú Quốc, Lý Sơn); không tên biển, không Hoàng Sa, Trường Sa; không bản đồ. Khuyến nghị 6: vịnh Hạ Long chỉ vào chữ bé nghe khi có ảnh đúng nơi, giấy phép hợp lệ. Khuyến nghị 7: một câu an toàn ở ô Học.

## Ý chính
1.en: Beaches can be sandy or rocky.
1.vi: Bãi biển có bãi cát, có bãi đá.
2.en: An island has water all around it.
2.vi: Đảo có nước bao quanh.
3.en: Sea curving into land is a bay.
3.vi: Biển lượn vào đất liền gọi là vịnh.
> K1–K16 (SK-163, 11/12): K1 Đ (ô đầu Sandy beach `> K1, K3:`) · K2 Đ · K3 Đ · K4 Đ (không ý trừu tượng) · K5 Đ (trục; ô Sandy beach, Rocky beach, Island, Bay) · K6 Đ · K7 soát ở tester · K8, K9 Đ (ý 3 viết lại: phần tả trước, "bay" sau, 7 từ; ghép ô Bay: sea, curv, land, bay) · K10 Đ (q4 hỏi đúng câu chính ô Sandy beach; q6 dựa `fact` ô Island; w3 có dòng `> K10:` miễn nhẹ) · K11 Đ · K12 Đ (hint q4 không còn "sandcastle") · K13 Đ (q5 `explanation_correct` đổi, nói điều thấy trong hình) · K14 1 (bay; "hatch" đã học ở #8) · K15 Đ · K16 Đ (thẻ Hạ Long đổi, bỏ "nghìn"). G5: thẻ Hạ Long đổi sang thẻ đảo đá chung; "Cat Ba, Phu Quoc, Ly Son", "Ha Long" chỉ ở `examples` (không đọc).
> version giữ 1 (SK-163): chỉ đổi lời (ý chính 3, `fact` ô Island, hint q4, `explanation_correct` q5, thẻ thưởng); `q4` bump 2 vì đổi điều được hỏi (xem dòng ở q4).
> Từ cụ thể tới trừu tượng: chỗ bé đứng (bãi biển), rồi đất giữa nước (đảo), rồi nước giữa đất (vịnh). Ý chính hai, ba là hai hình dạng ngược nhau, nối với hồ của bài 4 (câu q5).
> Ghép với ô Học (`KeyPointPictures.match`): ý 1 → Sandy beach (hai từ, ô cùng thứ tự; Rocky beach cũng hai từ nhưng không hơn), ý 2 → Island (ba), ý 3 → Bay (bốn). Ô Rocky beach không ghép.

## Khởi động

> Ba câu: w1 ôn bài trước (sông chảy, `river_water_still`); w2 ôn *Lớn lên* bài 3 (rùa biển con trên bãi cát); w3 ôn bài 1 (bãi biển là chỗ đất liền gặp biển, mốc khoảng một tuần; thêm 19/11 theo tester n12). Hai câu sau dẫn vào bãi cát của bài này.

### w1
id: 81885753-1852-4062-b086-207c7ee5d8b7
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: nui-song-va-bien/song-va-ho
> ôn bài nui-song-va-bien/song-va-ho, ô River (câu chính "A river is long. Its water flows.").
prompt.en: Which one has flowing water?
prompt.vi: Ở đâu nước đang chảy?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for ripples on the water.
hint.vi: Em tìm những gợn sóng trên mặt nước nhé.
explanation_correct.en: Yes! A river carries leaves along.
explanation_correct.vi: Đúng rồi! Sông cuốn lá trôi theo dòng nước.
explanation_wrong.en: The answer is the river. Its water flows.
explanation_wrong.vi: Đáp án là dòng sông. Nước sông chảy đi.
> Ôn ý chính một bài 4 (giãn cách cho `river_water_still`). `alt` đáp án ("A wide river with ripples") không có chữ của câu hỏi.

#### option w1_lake
correct: false
feedback.en: This lake water lies calm and still.
feedback.vi: Nước hồ này nằm yên, phẳng lặng.
label.en: lake
label.vi: cái hồ
image.brief: Dùng lại hình `explore_lake` ở bài `nui-song-va-bien/song-va-ho`. Từ khoá tìm ảnh (EN): calm lake trees shore
image.alt.en: Calm water ringed by trees
image.alt.vi: Mặt nước lặng, cây mọc quanh bờ

#### option w1_river
correct: true
label.en: river
label.vi: dòng sông
image.brief: Dùng lại hình `explore_river` ở bài `nui-song-va-bien/song-va-ho`. Từ khoá tìm ảnh (EN): wide river ripples
image.alt.en: A wide river with ripples
image.alt.vi: Dòng sông rộng gợn sóng

### w2
id: 994d4add-706a-4513-ade2-c76f54cec276
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: lon-len/con-vat-de-trung
> ôn bài lon-len/con-vat-de-trung, ô Ducklings (câu chính "Ducklings and baby turtles hatch, too.") cộng thẻ Chơi rùa con trên cát `tray_turtles` (cùng hình câu này).
prompt.en: Baby sea turtles crawl to the sea.
prompt.vi: Rùa biển con bò về phía biển.
image.brief: Dùng lại hình `tray_turtles` ở bài `lon-len/con-vat-de-trung`. Từ khoá tìm ảnh (EN): sea turtle hatchlings beach
image.alt.en: Baby turtles on the sand
image.alt.vi: Rùa con bò trên cát
answer: true
hint.en: Think where sea turtles swim.
hint.vi: Em nghĩ xem rùa biển bơi ở đâu nhé.
explanation_correct.en: Yes! They hatch on the sandy beach first.
explanation_correct.vi: Đúng rồi! Rùa con nở ra trên bãi cát trước.
explanation_wrong.en: This is true. They crawl off into the sea.
explanation_wrong.vi: Câu này đúng. Rùa con bò ra biển.
feedback_false.en: Sea turtles live and swim in the sea.
feedback_false.vi: Rùa biển sống và bơi dưới biển.
> Ôn ví dụ ô Hatch của *Lớn lên* bài 3 ("baby sea turtles crawl to the sea"), mốc khoảng hai tuần. SK-070 lô 3 (26/11): ví dụ đó thật ra ở ô Ducklings (ví dụ hai) và từ lô 3 không còn được đọc; SK-163 vòng 2 (X2) đổi `fact` ô Ducklings sang lông, mỏ vịt con, nên ý này nay ở câu chính ô Ducklings ("Ducklings and baby turtles hatch, too."), cộng ảnh rùa con trên cát ở kệ Chơi bài đó (cũng là hình câu này). Rùa chỉ ở câu ôn, bài này không dạy con vật biển (khuyến nghị 3). Lượt sửa 19/11 (tester n9): `explanation_wrong.vi` bỏ "rồi bơi đi" cho khớp EN.

### w3
id: 0478aa75-7e8c-42b2-92e4-f5968a86be1b
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: nui-song-va-bien/dat-lien-va-bien
> ôn bài nui-song-va-bien/dat-lien-va-bien, ô From up high (ví dụ "the beach is where land meets sea").
> K10: ví dụ này nằm ở `examples` của ô From up high (ô có `fact`, app không đọc), nhưng bé đã nghe lại ở `explanation_correct` câu q4 bài 1 ("The beach is where land meets sea.") và thấy bãi cát gặp nước ở hình q4 bài 1; xin pm nhận, hoặc đổi sang ôn `fact` "In a cup, sea water looks clear." nếu không nhận.
prompt.en: The beach is where land meets sea.
prompt.vi: Bãi biển là chỗ đất liền gặp biển.
image.brief: Dùng lại hình `explore_sandy`. Từ khoá tìm ảnh (EN): white sand beach Vietnam
image.alt.en: Soft, pale sand by calm water
image.alt.vi: Bãi cát mịn, màu nhạt bên làn nước lặng
answer: true
hint.en: Look where the sand meets the water.
hint.vi: Em nhìn chỗ bãi cát gặp nước nhé.
explanation_correct.en: Yes! Waves wash up onto the sand.
explanation_correct.vi: Đúng rồi! Sóng vỗ lên bãi cát.
explanation_wrong.en: This is true. Land meets sea at the beach.
explanation_wrong.vi: Câu này đúng. Đất liền gặp biển ở bãi biển.
feedback_false.en: Sand lies between the land and water.
feedback_false.vi: Bãi cát nằm giữa đất liền và nước.
> SK-070 lô 4 (27/11): ví dụ hai bài 1 thôi được đọc; câu này nay dựa vào ảnh (chỗ cát gặp nước), gợi ý và câu chính ô From up high bài 1 ("we see land and sea"); vẫn là DOK 1 nhìn ảnh.
> Thêm 19/11 (tester n12): ôn ví dụ hai ô From up high của bài 1 (cách bốn bài, mốc khoảng một tuần, `warmup.week`), dẫn thẳng vào ô Sandy beach. Câu mới (bài 1 q4 hỏi bằng hình vẽ).

## Học

> Câu hỏi trục: What do the edges of the sea look like? · Chỗ biển gặp đất trông thế nào?
> Bốn ô: hai loại bãi biển (cát, đá), rồi đảo (đất giữa nước), rồi vịnh (nước giữa đất).
> SK-070 lô 4 (27/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Hai lời dặn của bài (ví dụ ba ô Sandy beach "go to the sea with a grown-up", ví dụ ba ô Rocky beach "rocks can be slippery") gộp vào `fact` ô Rocky beach, kèm lý do (PM xác nhận gộp 27/11, Quyết định 46). Câu q4 (DOK 2, "Where can you build a sandcastle?") trước dựa vào ví dụ hai ô Sandy beach; nay bé suy từ câu chính ("soft, fine sand"), câu chính ô Rocky beach ("big, hard rocks") và gợi ý ("what a sandcastle is made of"). Câu q6 (`islands_float`) trước có ví dụ ba ô Island ("islands stay in one place"); nay `fact` ô Island mang **bằng chứng** (chim biển bay về đúng hòn đảo cũ), không mang câu sửa (Quyết định 26; ngoại lệ Quyết định 33, Quyết định 48). Câu q1 dựa vào câu chính ô Island, câu q3 vào câu chính ô Bay, ảnh và gợi ý (từ 27/11, `fact` ô Bay đổi sang ý sóng tạo vịnh, tester lô 4 Nên sửa 1), câu q2 vào câu chính ô Rocky beach. Câu w3 (ôn bài 1, "The beach is where land meets sea.") nay dựa vào ảnh câu (cát bên nước) và câu chính ô From up high bài 1, vì ví dụ hai bài 1 thôi được đọc. Bảng hệ quả ở SK-070 mục "Content-editor lô 4".
> Chữ cần dạy trước khi hỏi (trước SK-070): "sandcastle" (q4) ở ô Sandy beach; "rocks", "slippery" (q2) ở ô Rocky beach; "by boat", "islands stay in one place" (q1, q6) ở ô Island; "land wraps around the water" (q3) ở ô Bay.
> **Câu an toàn** (khuyến nghị 7): ví dụ ba ô Sandy beach "go to the sea with a grown-up" · "chỉ ra biển cùng người lớn". Không thành câu Khởi động, Quiz.

### explore
id: 5856372e-32f9-4cba-8559-40b811da55fc
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_sandy
label.en: Sandy beach
label.vi: Bãi cát
color: vang_hoe
> K1, K3: `explore_sandy` (bãi cát mịn cạnh nước lặng) là bãi biển bé quen; câu chính tả điều thấy trong ảnh, không thuật ngữ mới ("beach", "sand" là chữ thường).
sentence.en: A sandy beach has soft, fine sand.
sentence.vi: Bãi cát có cát mịn và mềm.
fact.en: Some white sand is made of tiny shells.
fact.vi: Có loại cát trắng làm từ vỏ sò tí xíu.
> Đã kiểm SK-111 (Florida State University, National Park Service) Cát ở nhiều bãi biển nhiệt đới có phần lớn là mảnh vỏ sò, ốc, san hô vụn rất nhỏ. Nguồn (đã mở 27/11): Florida State University, National High Magnetic Field Laboratory, Molecular Expressions, "Sea sand", https://micro.magnet.fsu.edu/optics/olympusmicd/galleries/oblique/seasand1.html ("the white sand beaches are largely derived from bleached and crushed corals and mollusk shell rubble"); National Park Service, "Coastal sediments: parent material", https://home.nps.gov/articles/coastal-sediments-parent-material.htm ("Biogenic sediments are grains derived from the hard parts of organisms, such as skeletal debris, shells, and teeth." · "…often producing beautiful white carbonate beaches…"). National Geographic Education "Sand" trả 404. Khớp, không đổi câu. Câu nói "some" vì cát trắng cũng có thể là cát thạch anh. Agent web gợi ý câu sát nguồn hơn "Some white sand is made of shells and coral." (nguồn nhấn san hô): không dùng, vì "coral" thêm một từ ngoài Starters/Movers (cùng "shells", có thể thành hai, lệch Quyết định 30) và phải sinh lại clip, trong khi câu hiện có đã đỡ đủ (cả hai trang có vỏ sò).
> Khớp ảnh (bãi cát mịn, màu nhạt; ảnh SK-111 cát vàng nhạt, `fact` nói "some white sand" nên không trái ảnh); ảnh không thấy hạt cát. Không chữ "sandcastle", "build", "shape" của câu q4 (DOK 2). Không chép ví dụ ("waves wash onto the sand", "build a sandcastle", "go to the sea with a grown-up"). Lời dặn an toàn ví dụ ba ("go to the sea with a grown-up") chuyển sang `fact` ô Rocky beach (một lời dặn mỗi bài, Quyết định 29; PM xác nhận gộp 27/11, Quyết định 46). Câu chính bảy từ, `fact` tám từ (chữ in mười lăm). Từ ngoài: "shells" (?).
image.brief: [ảnh] Một bãi cát khô, vàng nhạt, mịn cong theo mép nước xanh lặng, hàng dừa và đồi cây phía sau; vắng người, không con vật, không rác, không chữ. Ảnh đã chọn (designer SK-111 C, 01/12; thay ảnh lượt 2 lệch tên tác giả): bãi cát vàng nhạt, mịn, cong theo mép nước xanh trong, lặng, hàng dừa nghiêng phía sau (Wikimedia Commons, Vyacheslav Argenberg, CC BY 4.0); crop bỏ mép có người rất nhỏ ở xa. Ảnh ngang có khoảng trống (khung vuông Học, kệ; thẻ ba lựa chọn 5:2 q1; thẻ hai lựa chọn 17:10 q4; khung 4:3 w3; thẻ từ 2:1; thẻ `order_sequence` vuông bài 6). Từ khoá tìm ảnh (EN): pale sand beach palm trees; empty sandy beach calm water
image.alt.en: Soft, pale sand by calm water
image.alt.vi: Bãi cát mịn, màu nhạt bên làn nước lặng
examples.1.en: waves wash onto the sand
examples.1.vi: sóng vỗ lên bờ cát
examples.2.en: build a sandcastle
examples.2.vi: xây lâu đài cát
examples.3.en: go to the sea with a grown-up
examples.3.vi: chỉ ra biển cùng người lớn
> Hình gốc của chủ đề từ lượt 2 (kệ, q1, q4, w3, từ `beach`, `sand`; bài 6 q4). Trước đây dùng lại ảnh bãi triều ướt của *Gọi tên và nhóm động vật* bài 8 (tester c5: không ra cát mịn). Ví dụ ba là câu an toàn của bài; ví dụ hai dạy trước câu q4. Câu q4 dùng `alt` riêng (`alt` gốc có chữ "cát" trùng câu hỏi "lâu đài cát").

#### group explore_rocky
label.en: Rocky beach
label.vi: Bãi đá
color: nau_dat
sentence.en: A rocky beach has big, hard rocks.
sentence.vi: Bãi đá có nhiều tảng đá to và cứng.
fact.en: Wet rocks are slippery, so stay with grown-ups.
fact.vi: Đá ướt rất trơn, em nhớ ở cạnh người lớn nhé.
> G1: nhận lại (SK-164, phiên chính chốt 11/12): `fact` là lời dặn an toàn, không thấy được trong hình. Giữ theo SK-061 quyết định 3 và Quyết định 22, 29, 46 (một lời dặn có lý do mỗi bài #9 4, 5, 6, như phần an toàn của `co-the-cua-em/05`); không câu Quiz nào dựa vào `fact` này. Không đổi chữ; không clip mới.
> [CẦN KIỂM] Đá ven biển ướt, có rêu tảo thì trơn; trẻ em ra biển luôn đi cùng người lớn. Nguồn (đã mở 27/11): California Academy of Sciences, "Tidepooling 101", https://calacademy.org/community-science/californias-tidepools/tidepooling-101 ("Tidepooling often involves navigating rocky surfaces that can be uneven and slippery." · "Plan your steps carefully, and note that seaweed can be extra slick."); Environment Agency (GOV.UK), "Clacton beach-goers advised to stay off the rocks", https://www.gov.uk/government/news/clacton-beach-goers-advised-to-stay-off-the-rocks ("the rocks are always slippery and covered with shells and sea life" · "asking parents and schools to talk to children about the dangers of playing on rock Groynes"). Vế "cùng người lớn": Met Office, "10 beach safety tips", https://weather.metoffice.gov.uk/warnings-and-advice/seasonal-advice/travel/out-and-about/10-beach-safety-tips ("Children are safest when supervised."); Royal Life Saving Society Australia ("Actively supervise children around water"). RNLI 403 hoặc không có câu đá trơn; Beachsafe chỉ là ứng dụng. Nguồn là một viện bảo tàng khoa học và các cơ quan môi trường, thời tiết, an toàn. Khớp, không đổi câu. SK-111 giữ cờ: dòng an toàn (đá trơn, đi cùng người lớn); nguồn đỡ đúng câu, chờ người kiểm.
> **Lời dặn an toàn bắt buộc** (`_topic.md` An toàn: bài 5 có câu "go to the sea with a grown-up" ở ô Sandy beach và lời nhắc "rocks can be slippery" ở ô Rocky beach), từ SK-070 lô 4 hai ví dụ thôi được đọc; gộp làm một `fact` kèm lý do (Quyết định 22, 29: một câu mỗi bài). **PM xác nhận gộp, giữ nguyên câu (27/11, Quyết định 46).** Không sóng dữ, đuối nước; không rủ bé leo đá. Lý do "trơn" nay chỉ ở bài này: `fact` ô River bài 4 đổi sang lý do "sông có chỗ sâu" (Quyết định 46). Câu chính bảy từ, `fact` tám từ (chữ in mười lăm). Từ ngoài: "slippery".
image.brief: [ảnh] Một bãi biển đầy đá: những tảng đá to tròn hay đá ghềnh nằm sát mép nước, sóng vỗ tung bọt trắng, biển xanh phía sau; chụp ngang từ bờ; không người, không trẻ em leo đá, không sóng dữ, không biển báo, không chữ. Ưu tiên bãi đá miền Trung Việt Nam, `alt` không nêu tên nơi. Ảnh ngang có khoảng trống (khung vuông Học, kệ; thẻ ba lựa chọn 5:2 q1; khung 4:3 q2; thẻ hai lựa chọn 17:10 q4; bài 6 q3). Từ khoá tìm ảnh (EN): rocky beach waves; boulders beach sea; rocky shore Vietnam
image.alt.en: Big round rocks by the sea
image.alt.vi: Tảng đá tròn lớn bên bờ biển
examples.1.en: waves wash between the rocks
examples.1.vi: sóng luồn giữa các tảng đá
examples.2.en: crabs hide between the rocks
examples.2.vi: cua trốn trong khe đá
examples.3.en: rocks can be slippery
examples.3.vi: đá có thể trơn trượt
> Hình gốc của bài (kệ, q1, q2, q4). Phải khác rõ bãi cát (luật Explorer số bảy). Ví dụ ba là lời nhắc an toàn nhẹ.
> Ảnh đã chọn (designer 19/11, lệch 7): Boulders Beach (Nam Phi), tảng đá tròn lớn sát mép nước, nước lặng, ít bọt sóng. `alt` cũ "Big rocks where waves splash" · "Tảng đá lớn nơi sóng vỗ" → "Big round rocks by the sea" · "Tảng đá tròn lớn bên bờ biển"; `feedback` câu q1 cũ "Waves splash on these big rocks." → "These big rocks sit by the water."; thẻ từ `wave` nay có ảnh riêng. Ví dụ một cũ "waves splash white foam" · "sóng tung bọt trắng xoá" → "waves wash between the rocks" · "sóng luồn giữa các tảng đá" (tester c13: ảnh nước lặng).
> [CẦN KIỂM] Cua hay trốn trong khe đá ven biển.

#### group explore_island
label.en: Island
label.vi: Đảo
color: gi_dong
sentence.en: An island has water all around it.
sentence.vi: Đảo có nước bao quanh.
fact.en: An island stays in one place.
fact.vi: Hòn đảo đứng yên một chỗ.
> SK-163 (11/12, K10): `fact` cũ "Seabirds come back to the same island." bỏ; câu q6 (`islands_float`) cần "đảo đứng yên" ở chữ ô đọc được, vì `examples` (ví dụ ba "islands stay in one place") app không đọc khi ô có `fact`. Các dòng `[CẦN KIỂM]` và `>` ngay dưới nói về chim biển là lịch sử. `fact` sáu từ, câu chính bảy từ.
> Đã kiểm SK-111 (Audubon, RSPB, US Fish and Wildlife Service) Nhiều loài chim biển (chim hải âu rụt cổ, chim hải âu lớn…) lớn lên rồi quay về đúng hòn đảo cũ, có khi đúng cái tổ cũ, để làm tổ. Nguồn (đã mở 27/11): National Audubon Society, "Spying on puffins", https://audubon.org/news/spying-puffins ("Once mature they return to the island where they grew up…" · "Puffins have a strong homing instinct, and each spring adults fly back to their birth site after spending the winter at sea."); RSPB, "Help our seabirds" (puffin), https://web-cdn.rspb.org.uk/birds-and-wildlife/puffin/help-our-seabirds ("Here they reunite with their lifelong mates, often going back to the same nest burrows every year."). Thêm: U.S. Fish and Wildlife Service, "World's oldest known wild bird returns to Midway Atoll", https://www.fws.gov/story/2019-11/worlds-oldest-known-wild-bird-returns-midway-atoll-time-thanksgiving ("Wisdom and her mate, like most albatross, return nearly every year to the same nest site."). Trang Project Puffin FAQs cũ chuyển sang trang Seabird Institute. Khớp điều kiện nguồn nhánh chính của Quyết định 48; câu thay "Some islands are just one big rock." không cần.
> Đổi 27/11 (PM, Quyết định 48): bản trước "Seabirds return to the same island each year." · "Chim biển năm nào cũng bay về đúng hòn đảo cũ." có hai từ ngoài ("seabirds", "return"; lệch Quyết định 30). "return" thành "come back" (Starters); bỏ "each year" để câu gọn, VI bỏ "năm nào cũng" cho cùng ý với EN. **Ngoại lệ Quyết định 33, Quyết định 48 (bằng chứng, không phải câu sửa):** câu q6 (`islands_float`, DOK 2) trước có bằng chứng ở ví dụ ba ("islands stay in one place"); câu chính, tên ô và ảnh không mang được ý đảo không trôi. `fact` cho bé một bằng chứng để suy (chim về đúng đảo cũ, vậy đảo vẫn ở chỗ cũ), không nói "đảo đứng trên đáy biển", "đảo không trôi", "đảo đứng yên" hay ý tương đương. Luật 7: ảnh ô là đảo nhỏ có cây giữa biển, không thấy chim (ô ngoài ảnh duy nhất của bài, có câu hỏi cần, Quyết định 40). Không chép ví dụ ("you go there by boat", tên ba đảo). Câu chính bảy từ, `fact` bảy từ (chữ in mười bốn). Từ ngoài: "seabirds" (một từ).
image.brief: [ảnh] Một hòn đảo nhỏ có cây xanh hay đá, nằm giữa biển xanh, chụp từ flycam hay từ trên đồi cao, thấy rõ **nước bao quanh cả bốn phía**; chỉ một đảo trong khung (hay một đảo nổi bật); không ảnh vệ tinh, không thấy bờ biển một vùng; không nhà lớn, không người, không chữ, không cờ. Ưu tiên đảo nhỏ ven bờ Việt Nam; `alt` không nêu tên nơi; tiêu đề ảnh ở nguồn không có tên biển, không "Hoàng Sa", "Trường Sa", "Paracel", "Spratly" (Quy ước hình số bốn). Có thể chép mục `tray_island` của Discoverer `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (đảo nhỏ Hy Lạp, CC BY 2.0). Ảnh ngang có khoảng trống (khung vuông, 5:2, 17:10, 4:3). Từ khoá tìm ảnh (EN): small island aerial; small green island sea; islet aerial view
image.alt.en: A small, green land in the sea
image.alt.vi: Khoảnh đất xanh nhỏ giữa biển
examples.1.en: you go there by boat
examples.1.vi: muốn ra đảo phải đi thuyền
examples.2.en: like Cat Ba, Phu Quoc, Ly Son
examples.2.vi: như Cát Bà, Phú Quốc, Lý Sơn
examples.3.en: islands stay in one place
examples.3.vi: đảo đứng yên một chỗ
> Hình gốc của cả chủ đề (kệ, q1, q3, q6, từ `island`; bài 6 w1). `alt` không có chữ "island" · "đảo" vì câu q1 hỏi "Which one is an island?".
> Ảnh đã chọn (designer 19/11): đảo Mokapu (Hawaii, Mỹ). Chữ bé nghe không nói ảnh là đảo Việt Nam (ví dụ hai là tên đảo chỉ ở lời); khớp.
> Ví dụ hai: ba đảo ven bờ theo khuyến nghị 5, tên chỉ ở lời, không gắn ảnh. Nếu PM áp khuyến nghị 6 cho mọi tên nơi thì đổi thành "some islands are big, some small" · "có đảo to, có đảo nhỏ". Ví dụ ba dạy trước ý sửa `islands_float` (câu q6).
> [CẦN KIỂM] Cát Bà, Phú Quốc, Lý Sơn là đảo ven bờ Việt Nam. Nghe thử EN "Cat Ba, Phu Quoc, Ly Son".

#### group explore_bay
label.en: Bay
label.vi: Vịnh
color: cham
sentence.en: A bay is sea curving into the land.
sentence.vi: Vịnh là chỗ biển lượn vào đất liền.
fact.en: Over many years, waves can make bays.
fact.vi: Qua rất nhiều năm, sóng biển có thể tạo nên vịnh.
> Đã kiểm SK-111 (Royal Geographical Society, Geological Society, National Geographic Education) Nhiều vịnh hình thành vì sóng biển bào mòn đất đá ven bờ qua thời gian rất dài: đá mềm mòn nhanh hơn thành vịnh, đá cứng còn lại nhô ra thành mũi đất (headlands and bays). Câu nói "can", không nói mọi vịnh (có vịnh do thung lũng sông ngập nước, do kiến tạo; vịnh Hạ Long là vùng đá vôi biển tràn vào). Nguồn (đã mở 27/11): Royal Geographical Society, "Lulworth Cove and Durdle Door", https://www.rgs.org/schools/teaching-resources/jurassic-coast-of-dorset-and-east-devon/lulworth-cove-and-durdle-door ("Behind the limestone the sea has carved out the other rocks, as they are less resistant to erosion"; "The processes have been operating over the last 8000 years"); The Geological Society, Geosites "Lulworth", https://www.geolsoc.org.uk/GeositesLulworth ("this has been breached by the sea which has then eaten into the softer Purbeck, Wealden and Greensand sediments."). Chữ "waves": National Geographic Society, Education, "Bay", https://education.nationalgeographic.org/resource/bay/ ("Many bays are formed as the coastline erodes into the ocean.") và "Erosion", https://education.nationalgeographic.org/resource/erosion/ ("During the process of coastal erosion, waves pound rocks into pebbles and pebbles into sand."). Hai nguồn chính nói "the sea" (biển khoét đá mềm thành vịnh, mốc tám nghìn năm đỡ "over many years"); chữ "waves" dựa trên National Geographic (sóng là cách biển bào mòn bờ): nới nhẹ cho trẻ, chấp nhận. Khớp, không đổi câu.
> Đổi 27/11 (tester lô 4, Nên sửa 1): bản trước "This bay is round, like a bowl." · "Vịnh này tròn như một cái bát." trái ảnh (ảnh không phải vịnh tròn) và nguồn tả Lulworth Cove, một vịnh khác. Nguồn cũ (đã mở 27/11, chỉ còn để tra): The Geological Society "Lulworth Cove, Dorset, is a small, almost circular bay with a narrow opening to the sea."; Dorset National Landscape "Lulworth Cove is a near-perfect circular bay…". Câu mới không chỉ trỏ ("this bay"), nên không gắn với một vịnh cụ thể; vẫn bám tên ô (vịnh) và vật trong ảnh (biển, bờ cát cong, mỏm đá nhô ra: đúng kiểu vịnh do sóng bào mòn, nhưng câu không nói ảnh là vịnh nào). Không chữ "sand", "sandcastle", "build", "shape" (q4), "lake", "land … around" (q5), "float", "island", "stay" (q6). Không chép ví dụ ("land wraps around the water", "the water is often calm", "Ha Long Bay has many rocky islands"); không chung chữ nào với ba ví dụ. Không nói Hạ Long (ví dụ ba; `fact` thẻ `ha_long_bay_card`), không tên nơi (G5). Câu q3 (DOK 1, "Which one is a bay?") nay dựa vào câu chính ("sea curving into the land"), ảnh và gợi ý ("land that curves around water"); `fact` mới không giúp nhận hình vịnh như câu cũ, cũng không đụng câu q4, q5, q6 (DOK 2). Câu chính tám từ, `fact` bảy từ (chữ in mười lăm). Từ ngoài: không ("waves" có ở thẻ từ `wave` của bài). Cần sinh lại hai clip (`fact` EN, VI).
> Luật 7 (Quyết định 40): câu không tả ảnh mà nói cách vịnh hình thành; vật nói tới (sóng, biển, vịnh) có trong ảnh, nên không tính là ô "ngoài ảnh" (ô ngoài ảnh của bài vẫn chỉ là Island). Câu dự phòng cũ "Boats often rest in quiet bays." bỏ (trái ảnh: chỉ có một xuồng phao nhỏ; mang ý ví dụ hai "calm").
image.brief: [ảnh] Một vịnh nhỏ chụp từ trên đồi cao hay flycam: đường bờ cong hình vòng cung, hai bên là đồi hay núi đất liền ôm lấy mặt nước, nước trong vịnh lặng, có bãi cát ở trong cùng, phía ngoài mở ra biển; chỉ một đoạn bờ ngắn, không thấy hình dạng cả vùng bờ biển; không ảnh vệ tinh; không thuyền đọc được tên, không resort, không người, không chữ. Ưu tiên vịnh nhỏ miền Trung (Vĩnh Hy, Nha Trang), `alt` không nêu tên nơi. Ảnh ngang có khoảng trống (khung vuông Học, thẻ hai lựa chọn 17:10 q3, thẻ từ 2:1). Từ khoá tìm ảnh (EN): bay aerial curved beach hills; small bay aerial; cove aerial view
image.alt.en: Sea held by curving hills
image.alt.vi: Biển nằm trong vòng đồi
examples.1.en: land wraps around the water
examples.1.vi: đất liền ôm lấy mặt nước
examples.2.en: the water is often calm
examples.2.vi: nước trong vịnh thường lặng
examples.3.en: Ha Long Bay has many rocky islands
examples.3.vi: vịnh Hạ Long có rất nhiều đảo đá
> Ảnh mới (câu q3, từ `bay`). Ảnh dạy hình dạng vịnh (biển lượn vào đất liền), nên không dùng ảnh Hạ Long ở đây (ảnh Hạ Long thấy đảo, khó thấy hình vịnh). `alt` không có chữ "bay" · "vịnh" vì câu q3 hỏi "Which one is a bay?".
> Ảnh đã chọn (designer 19/11): Commons "Huge attractive beach rock (Unsplash)" của Rob Bye (mục `learn.explore.explore_bay` ở `content/images/explorer/nui-song-va-bien/bai-bien-dao-va-vinh.json`). Ghi chú cũ nhận là "vịnh West Lulworth" là sai (sửa 27/11 theo tester lô 4): ảnh trong gói là **một bờ cát cong thoải, một mỏm đá dài nhô ra biển, vịnh mở rộng ra phía ngoài**, không tròn, không giống cái bát; tester nhận là bãi Man O'War cạnh Durdle Door (Dorset, Anh), không phải Lulworth Cove (vịnh tròn cách đó khoảng một ki-lô-mét). Có vài người rất nhỏ trên bãi (không nhận ra mặt). Chữ bé nghe không nói nơi chụp, không chỉ trỏ "vịnh này". Câu chính ("sea curving into the land") tả bờ cong, hợp mô tả của tester. `alt` ("Sea held by curving hills") tester không báo; content-editor chưa tự mở ảnh, nên designer xem lại chữ "hills" khi rà ảnh.
> Ví dụ ba gắn với ảnh vịnh Hạ Long ở món `tray_rock_islands` và thẻ `ha_long_bay_card` của bài này. **Câu dự phòng khi thiếu ảnh đúng nơi:** "some bays have many islands" · "có vịnh có rất nhiều đảo".
> [CẦN KIỂM] Nước trong vịnh thường lặng hơn ngoài biển khơi (vì có đất che; bài không nói vì sao).

### new_words
id: 315d9d70-9fcb-466d-b942-1a3367efc381
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: beach, island, bay

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): ba giỏ "Island" · "Đảo" (đảo xanh, đảo nhỏ), "Sandy beach" · "Bãi cát" (thẻ "Soft sand" · "Cát mịn", trước SK-114 là "White sand" · "Cát trắng"), "Rocky beach" · "Bãi đá" (thẻ "Round rocks" · "Đá tròn"; hai nhãn thẻ đổi 29/11 chiều). Bốn thẻ, hai, một, một. Thẻ sai không vào giỏ; xếp hết bốn thẻ là xong.
> **Lấy lại phần ý SK-072 làm mất:** ba nhóm `required` thành ba giỏ; bé phải tách bãi cát khỏi bãi đá (ý chính một, "Beaches can be sandy or rocky.") và bãi biển khỏi đảo (ý chính hai). Theo luật.
> **Bỏ nhóm `limit` "River or lake"** (dòng sông, cái hồ), theo SK-071 Quyết định 2: ôn bài 4, không là ý chính bài này. Ý "hồ khác đảo" còn ở câu q5 ("A lake is land with water all around.", Sai) và câu w1 (sông, hồ). Không cần đề xuất câu mới. Hai thẻ bỏ là "Dùng lại hình" (gốc ở bài 4), không chỗ nào trỏ vào khoá của bài này.
> Ảnh giỏ: ô Học Sandy beach, Rocky beach, Island là chính ảnh ba thẻ. Giỏ "Island" lấy thẻ cũ đảo đá Hạ Long (`tray_rock_islands`, khoá giữ vì thẻ thưởng `ha_long_bay_card` trỏ tới; cùng ảnh, cùng crop); giỏ "Sandy beach" lấy bãi biển vắng (`goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien` `q3`, như bài 1 w1); giỏ "Rocky beach" lấy ảnh sóng xô vào đá của từ `wave` (từ, giỏ: hai chỗ). Thêm một thẻ đảo nhỏ, chép mục ảnh Discoverer (`discoverer/be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` `q3_island`, lựa chọn câu hỏi, không phải món kệ), để giỏ đảo có hai thẻ và cả màn đủ bốn thẻ. Ảnh giỏ cùng loại với thẻ nhưng khác cảnh (tên giỏ là loại nơi, như cò với sếu ở `noi-song-tren-trai-dat/04`).
> Thứ tự giỏ: "Island" trước (nước bao quanh, dễ thấy nhất), rồi "Sandy beach", "Rocky beach" là giỏ cuối. Ở giỏ đảo, bé để hai bãi biển lại (đất liền, nước chỉ một phía); ở giỏ bãi cát, bé để bãi đá lại.
> Toàn ảnh chụp.

### tray
id: a10b1328-1c6f-4d04-853e-c3ebccb9263c
type: sort_into_groups
version: 1
prompt.en: Put each place in its basket.
prompt.vi: Em xếp mỗi nơi vào đúng giỏ nhé.
messages.start.en: Is it sand, rocks, or water all around?
messages.start.vi: Chỗ này là cát, là đá, hay nước bao quanh nhỉ?
messages.done.en: Great! You know beaches and islands.
messages.done.vi: Tuyệt! Em đã biết bãi biển và hòn đảo.
> `prompt` sáu từ, `start` tám từ, `done` sáu từ EN. `start` là cách nghĩ để xếp (ba điều nhìn thấy), không đọc nguyên tên giỏ. `done` đúng với cả bộ thẻ. Lời `balanced`, `has_limited` cũ bỏ (khay SK-072).

#### group tray_rock_islands
label.en: Island
label.vi: Đảo
color: gi_dong
image.brief: [ảnh] **Cần ảnh đúng vịnh Hạ Long, giấy phép hợp lệ (CC0, PD, PDM, CC BY); thiếu thì bỏ tên** (ảnh nhiều đảo đá vôi giữa biển chung, chữ đổi theo dòng dự phòng). Nhiều đảo đá vôi phủ cây xanh nhô lên khỏi mặt nước xanh ngọc, chụp từ thuyền, từ đỉnh núi trên đảo hay từ trên cao; có thuyền buồm nâu ở xa thì tốt; trang gốc ghi rõ là vịnh Hạ Long; không người nhìn rõ mặt, không biển quảng cáo, không chữ, không số trên thuyền; không bản đồ. Có thể chép mục `ha_long` của Discoverer `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (Ha_Long_Bay.jpg, CC BY 2.5; mở trang gốc kiểm lại). Ảnh vuông hay ngang có khoảng trống (món Chơi vuông, thẻ thưởng vuông). Từ khoá tìm ảnh (EN): Ha Long Bay; Ha Long Bay islands; Halong Bay karst
image.alt.en: Rocky islands in a bay
image.alt.vi: Những đảo đá trong vịnh
> Hình gốc (kệ Chơi, thẻ `ha_long_bay_card`). **Dự phòng khi thiếu ảnh đúng nơi:** `label` giữ "Rocky islands" · "Đảo đá"; `alt` "Rocky islands in the sea" · "Những đảo đá giữa biển"; thẻ đổi theo dòng dự phòng ở mục Thưởng; ví dụ ba ô Bay đổi câu dự phòng.
> SK-071 bước 2 (29/11): thẻ cũ thành **ảnh giỏ "Island"**, khoá và brief gốc giữ (thẻ thưởng trỏ tới). Nhãn thẻ cũ "Rocky islands" · "Đảo đá" thôi dùng; nhãn giỏ là "Island" · "Đảo" (dự phòng thiếu ảnh đúng nơi: nhãn giỏ giữ, chỉ đổi `alt`). Designer đổi mục ảnh từ thẻ sang giỏ, cùng ảnh, cùng crop. Khác hai thẻ đảo (một hòn đảo nhỏ phủ cây, nhìn từ trên cao): ảnh giỏ có nhiều đảo đá dựng đứng.

#### group tray_sandy
label.en: Sandy beach
label.vi: Bãi cát
color: vang_hoe
image.brief: Dùng lại hình `q3` ở bài `goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien`. Từ khoá tìm ảnh (EN): empty beach blue sea
image.alt.en: A beach by the sea
image.alt.vi: Bãi biển vắng
> Ảnh giỏ: bãi biển vắng (bãi cát), khác thẻ bãi cát có hàng dừa (khác bãi, khác góc; ảnh thẻ đổi ở SK-111). Designer kiểm khung vuông: thấy rõ cát, không đá lớn.

#### group tray_rocky
label.en: Rocky beach
label.vi: Bãi đá
color: nau_dat
image.brief: Dùng lại hình `wave`. Từ khoá tìm ảnh (EN): wave splashing rock
image.alt.en: A wave splashing on a rock
image.alt.vi: Con sóng xô vào tảng đá
> Ảnh giỏ: sóng xô vào tảng đá ven biển, khác thẻ bãi đá (đá tròn lớn, nước lặng). Ảnh của thẻ từ `wave` (khung 2:1); giỏ cần khung vuông, designer thêm mục cắt vuông `tray.tray_rocky` (cùng ảnh), thấy rõ tảng đá.

#### item tray_island
label.en: Green island
label.vi: Đảo xanh
group: tray_rock_islands
image.brief: Dùng lại hình `explore_island`. Từ khoá tìm ảnh (EN): small island aerial
image.alt.en: A small, green land in the sea
image.alt.vi: Khoảnh đất xanh nhỏ giữa biển
feedback.en: Look! Is there water all around it?
feedback.vi: Em nhìn xem, nước có bao quanh nó không?

#### item tray_small_island
label.en: Small island
label.vi: Đảo nhỏ
group: tray_rock_islands
image.brief: Dùng lại hình `q3_island` ở bài `discoverer/be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): island small sea aerial
image.alt.en: A small island in the sea
image.alt.vi: Hòn đảo nhỏ giữa biển
feedback.en: Look at the water on every side.
feedback.vi: Em nhìn nước ở mọi phía của nó nhé.
> Thẻ mới (SK-071 bước 2). Ảnh của nhóm Discoverer: `same_as` không sang nhóm tuổi khác, designer **chép mục** (như ô High land bài 1). Ảnh phải khác hẳn `explore_island` (khác đảo, khác file; designer kiểm). `alt` không có chữ "island" · "đảo" thì hợp quy ước hình số mười hơn, nhưng thẻ Explorer chỉ hình, VoiceOver đọc `label`, nên giữ `alt` gốc.

#### item tray_sand_beach
label.en: Soft sand
label.vi: Cát mịn
group: tray_sandy
image.brief: Dùng lại hình `explore_sandy`. Từ khoá tìm ảnh (EN): white sand beach Vietnam
image.alt.en: Soft, pale sand by calm water
image.alt.vi: Bãi cát mịn, màu nhạt bên làn nước lặng
feedback.en: Look at the soft, pale ground here.
feedback.vi: Em nhìn mặt đất mịn, màu sáng ở đây nhé.
> SK-114 F4 (content-editor 01/12, nháp AI): nhãn "White sand" · "Cát trắng" đổi thành "Soft sand" · "Cát mịn". Ảnh `explore_sandy` từ SK-111 C là bãi cát vàng nhạt có hàng dừa, không trắng; nhãn mới tả điều đúng với ảnh (mịn), cùng chữ `alt.en` "Soft, pale sand…" và `feedback` "soft, pale ground". Vẫn không trùng tên giỏ "Sandy beach" · "Bãi cát". `alt.vi` mọi chỗ dùng ảnh này đổi "Bãi cát trắng mịn…" thành "Bãi cát mịn, màu nhạt bên làn nước lặng" (VoiceOver đọc, không sinh clip). Cần sinh lại clip `label` EN và VI của thẻ này.

#### item tray_rock_beach
label.en: Round rocks
label.vi: Đá tròn
group: tray_rocky
image.brief: Dùng lại hình `explore_rocky`. Từ khoá tìm ảnh (EN): rocky beach waves
image.alt.en: Big round rocks by the sea
image.alt.vi: Tảng đá tròn lớn bên bờ biển
feedback.en: Look at the big, round, hard lumps.
feedback.vi: Em nhìn những khối to, tròn và cứng nhé.
> `feedback` bốn thẻ bảy từ EN, chỉ chỗ cần nhìn (nước quanh đảo, mặt đất mịn, khối to cứng), không chứa chữ của tên giỏ đúng ở EN lẫn VI ("island", "đảo"; "sand", "beach", "cát", "bãi"; "rock", "đá"). Hai thẻ đảo thuộc giỏ đầu nên không bao giờ bị từ chối (vẫn cần `feedback`); bãi cát bị chạm sai khi giỏ "Island" mở; bãi đá khi giỏ "Island" hay "Sandy beach" mở.
> **Sửa 29/11 chiều** (tester SK-071 "Lô nội dung 2" mục c: tên giỏ trùng y hệt nhãn thẻ): đổi hai nhãn thẻ theo phương án đã ghi, "White sand" · "Cát trắng" và "Round rocks" · "Đá tròn": tả điều thấy trong ảnh, không còn trùng tên giỏ "Sandy beach" · "Bãi cát", "Rocky beach" · "Bãi đá". Tên giỏ giữ (ý chính một "Beaches can be sandy or rocky."). Cần sinh lại clip hai nhãn thẻ EN và VI. (Lượt trước:) Nhãn thẻ "Sandy beach" · "Bãi cát", "Rocky beach" · "Bãi đá" trùng tên giỏ (quy ước tên giỏ số sáu: tên giỏ không gọi tên một thẻ). Giữ vì tên giỏ là loại nơi và thẻ là một nơi đúng loại đó; nhãn thẻ chỉ đọc khi bé chạm (VoiceOver, tên thẻ khi vào giỏ). PM chọn ở SK-071 nếu muốn đổi nhãn thẻ (ví dụ "White sand" · "Cát trắng", "Round rocks" · "Đá tròn").
> SK-071 bước 2 (29/11): bỏ hai thẻ bẫy `tray_river`, `tray_lake` (dùng lại ảnh bài 4). Designer bỏ hai mục `tray.tray_river`, `tray.tray_lake` trong `bai-bien-dao-va-vinh.json`; thêm `tray.tray_sandy` (`same_as` `goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien` `q3`), `tray.tray_rocky` (cùng ảnh `vocab.wave`, mục cắt vuông), `tray.tray_small_island` (chép mục Discoverer); đổi `tray.tray_rock_islands` từ thẻ sang giỏ.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format: `single_choice` (q1, q3, q4, q6; ba lựa chọn), `true_false` (q2 Đúng, q5 Sai). SK-193 (22/12).
> Hình câu `single_choice` là hàng rào tre trung tính. Mọi lựa chọn là ảnh chụp bé đã gặp hôm nay (ô Học, kệ Chơi).

### q1
id: 4ee3fb09-2f54-43d6-b3db-d41ed2b73147
format: single_choice
version: 1
dok: 1
> dựa trên ô Island (câu chính "An island has water all around it.").
prompt.en: Which one is an island?
prompt.vi: Hình nào là hòn đảo?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look where the water is in each one.
hint.vi: Em nhìn xem nước nằm ở đâu trong mỗi hình nhé.
explanation_correct.en: Yes! You need a boat to get there.
explanation_correct.vi: Đúng rồi! Muốn tới đó phải đi thuyền.
explanation_wrong.en: The answer is the island. Water is all around.
explanation_wrong.vi: Đáp án là hòn đảo. Nước bao quanh đảo.
> DOK 1: nhận ra đảo (ô Island). Ba ảnh: bãi cát, đảo, bãi đá. Gợi ý là cách nhìn (nước nằm ở đâu), không gọi tên đáp án.

#### option q1_sandy
correct: false
feedback.en: This beach is where land meets sea.
feedback.vi: Bãi biển là chỗ đất liền gặp biển.
label.en: sandy beach
label.vi: bãi cát
image.brief: Dùng lại hình `explore_sandy`. Từ khoá tìm ảnh (EN): white sand beach Vietnam
image.alt.en: Soft, pale sand by calm water
image.alt.vi: Bãi cát mịn, màu nhạt bên làn nước lặng

#### option q1_island
correct: true
label.en: island
label.vi: hòn đảo
image.brief: Dùng lại hình `explore_island`. Từ khoá tìm ảnh (EN): small island aerial
image.alt.en: A small, green land in the sea
image.alt.vi: Khoảnh đất xanh nhỏ giữa biển

#### option q1_rocky
correct: false
feedback.en: These big rocks sit by the water.
feedback.vi: Những tảng đá to này nằm sát mép nước.
label.en: rocky beach
label.vi: bãi đá
image.brief: Dùng lại hình `explore_rocky`. Từ khoá tìm ảnh (EN): rocky beach waves
image.alt.en: Big round rocks by the sea
image.alt.vi: Tảng đá tròn lớn bên bờ biển

### q2
id: 47182cea-eb98-4227-a6f8-226460cc1369
format: true_false
version: 1
dok: 1
> dựa trên ô Rocky beach (câu chính "A rocky beach has big, hard rocks.").
prompt.en: Some beaches are covered in rocks.
prompt.vi: Có bãi biển phủ đầy đá.
image.brief: Dùng lại hình `explore_rocky`. Từ khoá tìm ảnh (EN): rocky beach waves
image.alt.en: Big round rocks by the sea
image.alt.vi: Tảng đá tròn lớn bên bờ biển
answer: true
hint.en: Look at what lies by the water.
hint.vi: Em nhìn xem mép nước có gì nhé.
explanation_correct.en: Yes! Rocky beaches can be slippery.
explanation_correct.vi: Đúng rồi! Bãi đá có thể trơn trượt.
explanation_wrong.en: This is true. Some beaches are rocky.
explanation_wrong.vi: Câu này đúng. Có bãi biển toàn đá.
feedback_false.en: Big rocks lie along this beach.
feedback_false.vi: Những tảng đá to nằm dọc bãi biển này.
> DOK 1: nhớ lại ý chính một. Hình là đúng vật được nói tới.

### q3
id: f1b893c0-ca27-4441-af18-941637880226
format: single_choice
version: 2
dok: 1
> dựa trên ô Bay (câu chính "A bay is sea curving into the land.").
> SK-193 (22/12): bỏ dạng "Which one is a...?" (đã có ở q1), thêm lựa chọn hồ. Các dòng `>` cũ phía dưới là lịch sử.
prompt.en: Where do hills hug the sea?
prompt.vi: Ở đâu đồi núi ôm lấy biển?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for land that curves around water.
hint.vi: Em tìm chỗ đất liền cong cong ôm lấy nước nhé.
explanation_correct.en: Yes! Land curves around the calm water.
explanation_correct.vi: Đúng rồi! Đất liền lượn quanh mặt nước lặng.
explanation_wrong.en: The answer is the bay. Land curves around it.
explanation_wrong.vi: Đáp án là vịnh. Đất liền lượn quanh mặt nước.
> DOK 1: nhận ra vịnh (ô Bay). Hai ảnh bé đã gặp hôm nay: vịnh (ô Học), đảo (ô Học, kệ). Hai hình dạng ngược nhau (nước giữa đất, đất giữa nước), khác rõ bằng mắt. Gợi ý chỉ điều nhìn thấy (đường bờ cong), không gọi tên đáp án.

#### option q3_bay
correct: true
label.en: bay
label.vi: vịnh
image.brief: Dùng lại hình `explore_bay`. Từ khoá tìm ảnh (EN): bay aerial curved beach hills
image.alt.en: Blue water in a curved shore
image.alt.vi: Làn nước xanh trong bờ cong

#### option q3_sea
correct: false
feedback.en: This is open water, with no hills.
feedback.vi: Đây là biển khơi, không có đồi.
label.en: open sea
label.vi: biển khơi
image.brief: Dùng lại hình `tray_sea` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): open sea horizon
image.alt.en: Wide blue water to the sky
image.alt.vi: Nước xanh mênh mông tới chân trời

#### option q3_lake
correct: false
feedback.en: Land goes all around this water.
feedback.vi: Đất bao kín quanh chỗ nước này.
label.en: lake
label.vi: cái hồ
image.brief: Dùng lại hình `explore_lake` ở bài `nui-song-va-bien/song-va-ho`. Từ khoá tìm ảnh (EN): calm lake trees shore
image.alt.en: Calm water ringed by trees
image.alt.vi: Mặt nước lặng, cây mọc quanh bờ

### q4
id: 9a7006ad-bae1-4a2b-a83b-00b6651fc1ae
format: single_choice
version: 3
dok: 2
> dựa trên ô Sandy beach (câu chính "A sandy beach has soft, fine sand.") và ô Rocky beach (đá cứng).
> SK-193 (22/12): câu cũ lặp chữ "sandy", "soft sand". Áp ý cát mềm vào việc quen: vẽ bằng que. Các dòng `>` cũ phía dưới là lịch sử.
prompt.en: Where can you draw with a stick?
prompt.vi: Chỗ nào em dùng que vẽ hình được?
> SK-163 (11/12, K10): câu cũ "Where can you build a sandcastle?" dựa vào ví dụ "build a sandcastle", app không đọc khi ô có `fact`. Đổi sang đúng câu chính ô Sandy beach; điều được hỏi đổi nên `version` 1 → 2.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think what a stick can scratch.
hint.vi: Em nghĩ xem que vạch được lên đâu nhé.
explanation_correct.en: Yes! Soft sand keeps the lines.
explanation_correct.vi: Đúng rồi! Cát mềm giữ lại được nét vẽ.
explanation_wrong.en: The answer is the sandy beach. Its sand is soft.
explanation_wrong.vi: Đáp án là bãi cát. Cát ở đó mềm.
> DOK 2: áp ý chính một vào trò chơi quen (xây lâu đài cát, ví dụ hai ô Sandy beach). Hai ảnh bé đã gặp hôm nay. `alt` đáp án (riêng: "A quiet shore by calm water" · "Bờ biển vắng bên làn nước lặng") không có chữ của câu hỏi.

#### option q4_rocky
correct: false
feedback.en: Big, hard rocks cover this beach.
feedback.vi: Bãi này toàn đá to, cứng.
label.en: rocky beach
label.vi: bãi đá
image.brief: [ảnh] Ảnh thật khác `explore_rocky`: những khối đá đen to sát mép nước biển (Gành Đá Đĩa, CC BY 2.0), không người, không chữ. Từ khoá tìm ảnh (EN): rocky beach black rocks sea
image.alt.en: Dark rocks by the sea
image.alt.vi: Những khối đá đen bên bờ biển

#### option q4_river
correct: false
feedback.en: Moving water washes lines away.
feedback.vi: Nước chảy thì nét vẽ trôi mất.
label.en: river
label.vi: dòng sông
image.brief: Dùng lại hình `explore_river` ở bài `nui-song-va-bien/song-va-ho`. Từ khoá tìm ảnh (EN): wide river ripples
image.alt.en: A wide river with ripples
image.alt.vi: Dòng sông rộng gợn sóng

#### option q4_sandy
correct: true
label.en: sandy beach
label.vi: bãi cát
image.brief: [ảnh] Ảnh thật khác `explore_sandy`: bãi biển cát vàng, vài hàng dừa, sóng nhẹ (Đà Nẵng, CC BY 2.0), không người nhìn rõ mặt, không chữ. Từ khoá tìm ảnh (EN): sandy beach palm trees Vietnam
image.alt.en: A long shore with palm trees
image.alt.vi: Bờ biển dài có hàng dừa
> `alt` riêng (lượt 2): `alt` gốc có "sand" · "cát", trùng chữ câu hỏi "sandcastle" · "lâu đài cát". Đồng bộ ảnh vòng 2 (11/12): ảnh mới là bãi biển Đà Nẵng có dừa, `alt` đổi theo, vẫn không có chữ "sand".

### q5
id: dde5fbd7-566b-482d-b0a2-0131c7309456
format: true_false
version: 1
dok: 2
> dựa trên ô Bay (câu chính "A bay is sea curving into the land.").
prompt.en: A bay is land curving into the sea.
prompt.vi: Vịnh là chỗ đất lượn vào biển.
image.brief: Dùng lại hình `explore_bay`. Từ khoá tìm ảnh (EN): bay aerial curved beach hills
image.alt.en: Sea held by curving hills
image.alt.vi: Biển nằm trong vòng đồi
answer: false
hint.en: Look at the sea in this picture.
hint.vi: Em nhìn phần biển trong hình nhé.
explanation_correct.en: Look: the sea reaches into the land.
explanation_correct.vi: Em nhìn xem, biển lượn vào đất liền.
explanation_wrong.en: This is false. The bay is the sea part.
explanation_wrong.vi: Câu này sai. Vịnh là phần biển.
feedback_true.en: Here, the hills curve around the sea.
feedback_true.vi: Ở đây, đồi lượn vòng quanh mặt biển.
> **E2 29/11 tối (SK-082 danh sách Quiz Explorer, #9 5·q5):** câu cũ "A lake is land with water all around." (ý 5.2 đảo, so với hồ bài 4) thay bằng câu hỏi ý chính ba (5.3 vịnh, trước chỉ có câu DOK 1). Cùng ô, `true_false` (đúng khoá câu 5 ở `## Lộ trình`), DOK 2, đáp án Sai. Cùng khuôn câu cũ (đảo ngược đất và nước), nên bé phải nhìn ảnh và nghĩ phần nào là vịnh. Câu thay, giữ `id` cũ của ô (gắn lại 29/11 đêm), cần `tts` `prompt`, `hint`, giải thích, `feedback_true`.
> DOK 2: bé so câu nói với câu chính ô Bay ("A bay is sea curving into the land.") và ảnh (biển nằm trong vòng đồi), nhận ra câu đảo ngược đất và nước. `explanation_correct` đứng một mình (thẻ "Ý sai → Ý đúng"); `explanation_wrong` nói vịnh là phần biển, không gọi đất trên màn là vịnh (bài học tester n4 ở câu cũ).

### q6
id: a2a28e9a-c043-42d4-ae9d-ec12f0a1d58a
format: single_choice
version: 2
dok: 2
misconception: islands_float
> dựa trên ô Island (`fact` "An island stays in one place.").
> SK-193 (22/12): đổi từ câu Đúng/Sai sang ba hình; bé nghĩ đảo nổi sẽ chạm hòn đảo. Các dòng `>` cũ phía dưới là lịch sử.
prompt.en: Which one floats on the water?
prompt.vi: Cái nào trôi nổi được trên nước?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think what the wind can push.
hint.vi: Em nghĩ xem gió đẩy được cái gì nhé.
explanation_correct.en: Yes! A boat drifts. Islands stay put.
explanation_correct.vi: Đúng rồi! Thuyền thì trôi, đảo thì đứng yên.
explanation_wrong.en: The answer is the boat. It floats.
explanation_wrong.vi: Đáp án là chiếc thuyền. Thuyền nổi trên nước.

#### option q6_island
correct: false
feedback.en: An island stays in one place.
feedback.vi: Hòn đảo ở yên một chỗ.
label.en: island
label.vi: hòn đảo
image.brief: Dùng lại hình `explore_island`. Từ khoá tìm ảnh (EN): small island aerial
image.alt.en: A small, green land in the sea
image.alt.vi: Khoảnh đất xanh nhỏ giữa biển

#### option q6_boat
correct: true
label.en: boat
label.vi: chiếc thuyền
image.brief: Dùng lại hình `explore_mekong` ở bài `nui-song-va-bien/song-va-ho`. Từ khoá tìm ảnh (EN): Mekong River boats
image.alt.en: A small boat on a brown river
image.alt.vi: Chiếc thuyền nhỏ trên dòng sông nâu

#### option q6_rocks
correct: false
feedback.en: Heavy rocks stay where they are.
feedback.vi: Đá nặng nằm yên tại chỗ.
label.en: rocks
label.vi: khối đá
image.brief: Dùng lại hình `q4_rocky`. Từ khoá tìm ảnh (EN): rocky beach black rocks sea
image.alt.en: Dark rocks by the sea
image.alt.vi: Những khối đá đen bên bờ biển
> Câu misconception (`islands_float`), bằng hình, DOK 2: bé nghĩ đảo nổi như cái bè sẽ chạm ngón cái lên. Câu chỉ kiểm một việc: đảo có trôi nổi không. Hình là hòn đảo (đúng vật được nói tới). VI dùng "trôi nổi" cho rõ nghĩa (khác "nổi lên giữa biển"). `explanation_correct` là đúng câu `correction` ở `_topic.md`.
> Gợi ý là cách so (thứ nổi thì trôi theo gió, như con thuyền), không trỏ vào ví dụ "islands stay in one place" của ô Island (câu đó chính là phán quyết; SK-047).
> SK-070 lô 4 (27/11): ví dụ ba ô Island thôi được đọc. Bằng chứng ở Học nay là `fact` ô Island "Seabirds come back to the same island." (ngoại lệ Quyết định 33, Quyết định 48): bé suy từ đó và gợi ý (thuyền trôi theo gió) rằng đảo ở yên một chỗ; `fact` không nói câu sửa, nên câu vẫn là DOK 2.
> version giữ 1 (SK-163, vòng 2): chỉ đổi lời `explanation_correct` (bỏ "sea floor", chưa dạy; nay đúng `fact` ô Island "An island stays in one place."), đồng bộ `correction` ở `_topic.md`; câu hỏi, đáp án giữ.
> [CẦN KIỂM] Chân đảo liền với đáy biển; quan niệm "đảo nổi" ở trẻ.

## Từ vựng

### beach
id: cfcba312-b890-4d77-9a96-afa37c1659dc
tier: core
term.en: beach
term.vi: bãi biển
example.en: Waves roll onto the beach.
example.vi: Sóng vỗ vào bãi biển.
image.brief: Dùng lại hình `explore_sandy`. Từ khoá tìm ảnh (EN): white sand beach Vietnam
image.alt.en: Soft, pale sand by calm water
image.alt.vi: Bãi cát mịn, màu nhạt bên làn nước lặng

### island
id: b62c3e30-31da-43e4-a1ce-55cfd9bb17f0
tier: core
term.en: island
term.vi: hòn đảo
example.en: We take a boat to the island.
example.vi: Mình đi thuyền ra đảo.
image.brief: Dùng lại hình `explore_island`. Từ khoá tìm ảnh (EN): small island aerial
image.alt.en: A small, green land in the sea
image.alt.vi: Khoảnh đất xanh nhỏ giữa biển

### bay
id: cb9b156e-3679-4c4e-803b-154b355c2298
tier: core
term.en: bay
term.vi: vịnh
example.en: The water in the bay is calm.
example.vi: Nước trong vịnh phẳng lặng.
image.brief: Dùng lại hình `explore_bay`. Từ khoá tìm ảnh (EN): bay aerial curved beach hills
image.alt.en: Sea held by curving hills
image.alt.vi: Biển nằm trong vòng đồi

### sand
id: c1a9f11a-2fe4-46bd-bbe7-158f5d37617a
tier: extra
term.en: sand
term.vi: cát
example.en: I dig in the soft sand.
example.vi: Em đào cát mềm.
image.brief: Dùng lại hình `explore_sandy`. Từ khoá tìm ảnh (EN): white sand beach Vietnam
image.alt.en: Soft, pale sand by calm water
image.alt.vi: Bãi cát mịn, màu nhạt bên làn nước lặng

### wave
id: 1fc939f3-4446-4a5b-828c-615d7ac83f5e
tier: extra
term.en: wave
term.vi: sóng
example.en: Big waves splash on the rocks.
example.vi: Sóng lớn vỗ vào đá.
image.brief: [ảnh] Một con sóng xô vào tảng đá ven biển, tung bọt trắng, chụp ngang từ bờ; không người, không chữ. Ảnh đã chọn (designer 19/11): sóng xô vào đá ở Heceta (Mỹ), CC0, ảnh riêng của thẻ từ này (trước là dùng lại ảnh bãi đá, nhưng ảnh bãi đá đã chọn có nước lặng). Ảnh ngang (thẻ từ 2:1). Từ khoá tìm ảnh (EN): wave splashing rock; wave crashing rocks; sea spray rock
image.alt.en: A wave splashing on a rock
image.alt.vi: Con sóng xô vào tảng đá

## Thưởng

### rock_islands_card
id: 7ba2451e-11ac-4194-88ff-8ab9ecfd83fd
set: landforms
rarity: rare
name.en: Rocky islands
name.vi: Những đảo đá
tag.en: Rocky islands in the sea
tag.vi: Đảo đá giữa biển
> SK-163 (11/12, G5 và K16): bộ `landforms` 5/6 thẻ là nơi ở Việt Nam, pm chốt tối đa một nửa; thẻ Hạ Long đổi sang thẻ đảo đá chung (thẻ dự phòng đã nêu ở `_topic.md`), key `ha_long_bay_card` → `rock_islands_card`, giữ `id`; bỏ số "over a thousand" (K16). **Dev: grep mọi chỗ trỏ `ha_long_bay_card`.** Ảnh giữ `tray_rock_islands`, chữ bé nghe không nêu tên nơi.
> [CẦN KIỂM] Có những hòn đảo đá dốc đứng mọc thẳng từ mặt biển (đá vôi, như ở vịnh Hạ Long); người chuyên môn xác nhận câu "straight from the sea".
fact.en: Some rocky islands rise straight from the sea.
fact.vi: Có những hòn đảo đá mọc thẳng từ mặt biển lên.
image.brief: Dùng lại hình `tray_rock_islands`. Từ khoá tìm ảnh (EN): limestone islands bay
image.alt.en: Rocky islands in a bay
image.alt.vi: Những đảo đá trong vịnh
> Bộ `set: landforms`. Key khác thẻ `ha_long` (bộ `earth`) của Discoverer *Bề mặt Trái Đất* bài 1.
> **Thẻ dự phòng khi thiếu ảnh đúng nơi:** key `rock_islands_card`, `name` "Rocky islands" · "Đảo đá", `tag` "Rocks rising from the sea" · "Đá nhô lên giữa biển", `fact` "Some bays have many rocky islands." · "Có vịnh có rất nhiều đảo đá.", `alt` theo dòng dự phòng của món `tray_rock_islands`.
> [CẦN KIỂM] Số đảo ở vịnh Hạ Long: khoảng một nghìn sáu trăm (UNESCO), có nguồn ghi gần hai nghìn; "hơn một nghìn" đúng với cả hai (như Discoverer). Nghe thử EN "Ha Long Bay".

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q3, q4, q6, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** toàn ảnh chụp thật (CC0, PD, PDM, CC BY có ghi công). Không hình vẽ.
- **Ảnh mới (sáu, sau lượt 2):** `explore_sandy` (bãi cát có hàng dừa; SK-111 thay ảnh lượt 2), thẻ từ `wave` (sóng xô vào đá, ảnh riêng), `explore_rocky` (bãi đá tròn, nước lặng), `explore_island` (đảo nhỏ, nước bốn phía), `explore_bay` (vịnh nhỏ hình vòng cung), `tray_rock_islands` (**cần ảnh đúng vịnh Hạ Long**; thẻ `ha_long_bay_card` dùng lại). `explore_rocky`, `explore_island` là **hình gốc của cả chủ đề** (bài 6 dùng lại).
- **Pháp lý** (khuyến nghị 5): không bản đồ, không ảnh vệ tinh, không hình dạng cả vùng bờ biển; loại ảnh có tên biển, "Hoàng Sa", "Trường Sa", "Paracel", "Spratly" trong tiêu đề, mô tả ở nguồn. Đảo là đảo nhỏ ven bờ.
- **Tên nơi** (khuyến nghị 6): ảnh Hạ Long phải đúng nơi, giấy phép hợp lệ (phần lớn ảnh Hạ Long trên Commons là BY-SA; Discoverer đã có `Ha_Long_Bay.jpg` CC BY 2.5, mở trang gốc kiểm lại). Thiếu thì dùng ảnh đảo đá chung và các dòng dự phòng; ghi tên nơi bị bỏ ở `_topic.md`.
- **An toàn** (khuyến nghị 7): không người bơi, trẻ em leo đá, sóng dữ đánh vào người.
- **Không con vật biển nổi bật** (khuyến nghị 3): không cá, san hô, rùa trong ảnh bài này (trừ ảnh rùa con của câu ôn w2).
- **Bãi cát (lượt 2):** ảnh mới `explore_sandy` (SK-111 C, 01/12: bãi cát vàng nhạt, hàng dừa nghiêng, Commons CC BY 4.0; thay ảnh lượt 2 lệch tên tác giả), thay ảnh bãi triều của *Gọi tên và nhóm động vật* bài 8; dùng ở ô Học, kệ, q1, q4 (`alt` riêng), w3, từ `beach`, `sand`, bài 6 q4.
- **Dùng lại:** `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha` `w1` (hàng rào tre); `lon-len/con-vat-de-trung` `tray_turtles` (w2); bài 4 `explore_river`, `explore_lake` (w1, kệ, q5). *(SK-071 bước 2: sông, hồ không còn ở Chơi, chỉ còn w1, q5.)*
- **Ảnh giỏ (SK-071 bước 2, 29/11), không ảnh mới:** giỏ "Island" `tray_rock_islands` (thẻ cũ đảo đá Hạ Long thành giỏ, cùng ảnh, cùng crop); giỏ "Sandy beach" bãi biển vắng (`goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien` `q3`); giỏ "Rocky beach" ảnh sóng xô vào đá của từ `wave` (thêm mục cắt vuông). Thẻ mới `tray_small_island` chép mục Discoverer `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` `q3_island` (phải khác file với `explore_island`). Thẻ cùng giỏ: đảo xanh, đảo nhỏ (giỏ đảo); bãi cát (giỏ bãi cát); bãi đá (giỏ bãi đá).
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; chốt sau `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `tray_rock_islands` Hạ Long | giỏ "Island" (trước là thẻ), thẻ thưởng | 2 |
  | `oc-bach-tuoc-va-con-vat-bien/q3` bãi biển vắng | giỏ "Sandy beach" | 1 |
  | `wave` sóng xô vào đá | từ `wave`, giỏ "Rocky beach" | 2 |
  | Discoverer `q3_island` đảo nhỏ | thẻ | 1 |
  | `explore_island` đảo xanh | ô Học, thẻ, q1, q3, q6, từ `island` | sáu (từ trước, không do giỏ; SK-077) |
  | `explore_sandy` bãi cát | ô Học, thẻ, w3, q1, q4, từ `beach`, `sand` | bảy (từ trước; SK-077) |
  | `explore_rocky` bãi đá | ô Học, thẻ, q1, q2, q4 | năm (từ trước; SK-077) |
- **Màu:** Học: Sandy beach `vang_hoe`, Rocky beach `nau_dat`, Island `gi_dong`, Bay `cham`. Giỏ: Đảo `gi_dong`, Bãi cát `vang_hoe`, Bãi đá `nau_dat` (nhóm Sông hoặc hồ `do_son` đã bỏ).

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (beach, island, bay). Chơi `sort_into_groups` (SK-071 bước 2): ba giỏ (`tray_rock_islands`, `tray_sandy`, `tray_rocky`, theo thứ tự mở), bốn thẻ, không món bẫy. Khởi động `single_choice` (w1, hai lựa chọn), `true_false` (w2 Đúng, w3 Đúng). Quiz `single_choice` (q1 ba lựa chọn; q3, q4 hai lựa chọn), `true_false` (q2 Đúng, q5 Sai, q6 Sai). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`islands_float`). Không có `labels` ở câu `true_false`.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Island" mở; chạm Cát mịn → thẻ về kệ, đọc `feedback` ("Look at the soft, pale ground here."); chạm Đảo xanh, Đảo nhỏ → giỏ đóng, giỏ "Sandy beach" mở; chạm Đá tròn → thẻ về kệ, đọc `feedback` ("Look at the big, round, hard lumps."); chạm Cát mịn → giỏ đóng, giỏ "Rocky beach" mở; chạm Đá tròn → `done` và mũi tên sang Quiz.
- **Khoá giỏ `tray_rock_islands`** là khoá thẻ cũ (thẻ thưởng `ha_long_bay_card` trỏ tới); mục ảnh đổi từ thẻ sang giỏ, cùng ảnh. Giỏ `tray_rocky` dùng ảnh của từ `wave` (mục cắt vuông riêng).
- **Khởi động:** w1 → `nui-song-va-bien/song-va-ho` (id có sẵn); w2 → `lon-len/con-vat-de-trung` (đã có id); w3 → `nui-song-va-bien/dat-lien-va-bien` (id có sẵn).
- **Thẻ thưởng:** `ha_long_bay_card` (dự phòng `rock_islands_card`), bộ `landforms`, `rarity: rare`.
- **Từ EN có thể ngoài Starters/Movers:** sandy, rocky, foam, slippery, sandcastle, island, bay, curving, hug, Cat Ba, Phu Quoc, Ly Son, Ha Long, drifting, turtles, hatch. Nghe thử giọng EN đọc "Cat Ba, Phu Quoc, Ly Son", "Ha Long Bay", "sandcastle"; giọng VI đọc "Lý Sơn", "trơn trượt", "lâu đài cát".
