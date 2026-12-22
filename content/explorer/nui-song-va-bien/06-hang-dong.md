---
id: 42deb09b-40dd-46f7-96ff-9ec596c73982
topic: nui-song-va-bien
slug: hang-dong
order: 6
stage: review
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Caves
vi: Hang động
> Giữ đúng tên ở `content/syllabus.json` (key `new-mountains-rivers-and-seas`, bài số sáu). `id` là `lesson_id` của danh mục.

## Mục tiêu
en: I can say what a cave is like.
vi: Em nói được hang động trông như thế nào.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ngày 19/11/2026, ticket SK-058; rà lại theo rubric K1–K16 ngưỡng Explorer ở lô SK-163 (11/12/2026, vòng 1, Y). Mọi dòng `id:` khác để trống.
> Bài `review`: phần mới là hang (khoảng trống lớn trong núi đá, tối và mát); Khởi động ôn trộn bài 5, 2, 3; kệ Chơi và câu q4 ôn cả chủ đề (đất cao, nơi có nước, núi xuống biển).
> Không dạy hang hình thành thế nào, nhũ đá hình thành thế nào (nước bào mòn đá vôi: Discoverer #10, Scientist #3); không tiếng vọng, dơi định vị (Discoverer #13); không thác trong hang. Một câu an toàn ở ô Học (khuyến nghị 7). Tên Phong Nha, Sơn Đoòng chỉ vào chữ bé nghe khi có ảnh đúng nơi (khuyến nghị 6); từ 19/11 chỉ còn Sơn Đoòng (thẻ thưởng), Phong Nha bỏ vì ảnh không chắc đúng nơi.

## Ý chính
1.en: A big space inside rock is a cave.
1.vi: Khoảng trống lớn trong núi đá gọi là hang.
2.en: Caves are dark and cool inside.
2.vi: Trong hang tối và mát.
3.en: Some caves are huge, like a big hall.
3.vi: Có hang rất rộng, như một căn phòng lớn.
> K8: "dark" và "cool" ở ý 2 là tính từ mô tả điều bé thấy và cảm thấy, không đặt tên khái niệm. Phiên chính nhận miễn `rubric_key_point_name` (SK-163, 11/12).
> K1–K16 (SK-163, 11/12): K1 Đ (ô đầu `> K1, K3:`; ảnh cửa hang tối bé thấy được) · K2 Đ · K3 Đ · K4 Đ (ý 3 có so sánh "like a big hall"; ý 2 "cool" nối lời dặn ở ô Cool up high bài 2) · K5 Đ (trục; ô Cave, Dark and cool, Stalactites, Huge caves) · K6 Đ · K7 soát ở tester · K8, K9 Đ (ý 1 viết lại: phần tả trước, "cave" sau, 8 từ; ghép ô Cave: big, spac, insid, rock, cav) · K10 Đ (có dòng; q6 hint không còn dựa vào `examples`) · K11 Đ (q5 dựng lại: hai lựa chọn khác nhau rõ bằng hình, có miệng hang hay vách đá đặc) · K12 Đ (hint q4, q6 đổi) · K13 Đ (q1, q5 đổi) · K14 ≤ 2 (cave; "stalactite" tên thấy được theo pm; "tunnel" đã bỏ) · K15 Đ · K16 Đ.
> version giữ 1 (SK-163): chỉ đổi lời (ý chính 1, hint q4 và q6, giải thích q1); `q5` bump 2 vì đổi lựa chọn và điều được hỏi (dựng lại, xem dòng ở q5).
> Từ cụ thể tới trừu tượng: hang là gì (thấy cửa hang), bên trong ra sao (tối, mát), rồi hang có thể rộng tới mức nào. Ý chính ba mang ý sửa `caves_are_small`.
> Ghép với ô Học (`KeyPointPictures.match`): ý 1 → Cave (năm từ chung), ý 2 → Dark and cool (bốn), ý 3 → Huge caves (bốn). Ô Stalactites không ghép (đổi tên ô 19/11 không làm đổi kết quả ghép: ý 1 với ô này còn một từ chung, trước là hai).
> [CẦN KIỂM] "Hang là khoảng trống lớn trong núi đá": đúng ở mức thấy với hang đá vôi Việt Nam; có hang trong đất, băng, đá núi lửa, bài không nói.

## Khởi động

> Ba câu (bài `review`), ôn trộn ba bài của chủ đề (SK-058): w1 bài 5 (đảo, bài ngay trước), w2 bài 2 (giãn cách `mountain_top_warmer`, cách bốn bài), w3 bài 3 (đồng bằng, cách ba bài). Bài 1, 4 được ôn ở kệ Chơi và câu q4.

### w1
id: b0c33957-c8cd-4c6a-93db-41f64278ec53
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: nui-song-va-bien/bai-bien-dao-va-vinh
> ôn bài nui-song-va-bien/bai-bien-dao-va-vinh, ô Island (câu chính "An island has water all around it.").
prompt.en: An island has water all around it.
prompt.vi: Đảo có nước bao quanh.
image.brief: Dùng lại hình `explore_island` ở bài `nui-song-va-bien/bai-bien-dao-va-vinh`. Từ khoá tìm ảnh (EN): small island aerial
image.alt.en: A small, green land in the sea
image.alt.vi: Khoảnh đất xanh nhỏ giữa biển
answer: true
hint.en: Look at the edges of the land.
hint.vi: Em nhìn quanh mép đất nhé.
explanation_correct.en: Yes! Water is all around an island.
explanation_correct.vi: Đúng rồi! Nước vây quanh một hòn đảo.
> version giữ 1 (SK-163 vòng 3): giải thích đúng điều ô nguồn; cần clip.
explanation_wrong.en: This is true. Water is all around an island.
explanation_wrong.vi: Câu này đúng. Nước bao quanh hòn đảo.
feedback_false.en: Sea surrounds this land on every side.
feedback_false.vi: Biển bao quanh khoảnh đất này ở mọi phía.
> Ôn ý chính hai bài 5.

### w2
id: c8eefad7-4f35-4bd0-9f4b-bd11e950cb98
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: nui-song-va-bien/nui-va-doi
> ôn bài nui-song-va-bien/nui-va-doi, ô Cool up high (câu chính "High on a mountain, the air is cool.").
prompt.en: Mountain tops feel hotter than the plains.
prompt.vi: Trên đỉnh núi nóng hơn ở đồng bằng.
image.brief: Dùng lại hình `explore_cool` ở bài `nui-song-va-bien/nui-va-doi`. Từ khoá tìm ảnh (EN): sea of clouds mountains
image.alt.en: Clouds below the mountain tops
image.alt.vi: Mây trắng dưới các đỉnh núi
answer: false
hint.en: Think of clouds below the mountain tops.
hint.vi: Em nghĩ tới mây trắng dưới các đỉnh núi nhé.
explanation_correct.en: High on a mountain, the air is cooler.
explanation_correct.vi: Lên cao trên núi, không khí mát hơn.
explanation_wrong.en: This is false. Mountain tops are cool.
explanation_wrong.vi: Câu này sai. Trên đỉnh núi trời mát.
feedback_true.en: Clouds and chilly wind wrap these mountain tops.
feedback_true.vi: Mây và gió lạnh bao quanh những đỉnh núi này.
> Ôn `mountain_top_warmer` (giãn cách sau bài 2 q6), câu mới so với đồng bằng (bài 3). `explanation_correct` là đúng câu `correction` ở `_topic.md`. Không gắn `misconception` (chỉ câu q6 của Quiz gắn key).

### w3
id: cc9baf3e-29fb-43ad-9a4d-af2029dbda8a
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: nui-song-va-bien/dong-bang-va-ruong-lua
> ôn bài nui-song-va-bien/dong-bang-va-ruong-lua, ô Plain (câu chính "A plain is wide, flat land.").
prompt.en: Which land is wide and flat?
prompt.vi: Đất nào rộng và bằng phẳng?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for land as flat as a table.
hint.vi: Em tìm chỗ đất phẳng như mặt bàn nhé.
explanation_correct.en: Yes! Many villages sit on plains.
explanation_correct.vi: Đúng rồi! Nhiều làng xóm nằm trên đồng bằng.
explanation_wrong.en: The answer is the plain. It is flat.
explanation_wrong.vi: Đáp án là đồng bằng. Đồng bằng phẳng.
> Ôn ý chính một bài 3. `alt` đáp án ("Fields stretching far away") không có chữ của câu hỏi.

#### option w3_hill
correct: false
feedback.en: These hills slope up and down.
feedback.vi: Những quả đồi này dốc lên rồi dốc xuống.
label.en: hill
label.vi: quả đồi
image.brief: Dùng lại hình `tray_hill` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): round green hill
image.alt.en: A low, round, green slope
image.alt.vi: Sườn đất thấp, tròn, xanh mướt

#### option w3_plain
correct: true
label.en: plain
label.vi: đồng bằng
image.brief: Dùng lại hình `explore_plain` ở bài `nui-song-va-bien/dong-bang-va-ruong-lua`. Từ khoá tìm ảnh (EN): Mekong Delta fields aerial
image.alt.en: Fields stretching far away
image.alt.vi: Ruộng đồng trải dài tít tắp

## Học

> Câu hỏi trục: What is a cave like inside? · Bên trong hang trông thế nào?
> Bốn ô: cửa hang (hang là gì), bên trong hang (tối, mát), nhũ đá (điều bé thấy trong hang), hang rất rộng (sửa `caves_are_small`).
> SK-070 lô 4 (27/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Câu an toàn ô Cave (ví dụ ba) nay ở `fact` kèm lý do (tối); lời nhắc "look, but do not touch" ô Stalactites bỏ (không bắt buộc, không câu nào rủ bé chạm; PM xác nhận bỏ 27/11, Quyết định 46). Câu q1, q5 dựa vào câu chính ô Cave ("a big space inside rock") và ảnh cửa hang đá; câu q2 vào câu chính ô Dark and cool; câu q3 vào câu chính ô Stalactites. Câu q6 (`caves_are_small`) dựa vào câu chính ô Huge caves ("Some caves are huge, like a big hall.") và ảnh người bé xíu; gợi ý q6 (thuyền đi vào hang) là cảnh bé nghe trong gợi ý, không cần ví dụ ba. Câu q4 (đi từ núi xuống biển) ôn bài 1–5. Bảng hệ quả ở SK-070 mục "Content-editor lô 4".
> Chữ cần dạy trước khi hỏi (trước SK-070): "cave mouth", "rocky mountains" (q1; q5 cũ, SK-164: q5 nay ở ô Stalactites) ở ô Cave; "dark", "cool" (q2; SK-163: bỏ "torch") ở ô Dark and cool; "stalactites", "hang down" (q3) ở ô Stalactites; "boats can go into some caves" (q6 gợi ý) ở ô Huge caves.
> **Câu an toàn** (khuyến nghị 7): ví dụ ba ô Cave "go into caves with a grown-up" · "chỉ vào hang cùng người lớn". Lời nhắc giữ hang: ví dụ ba ô Stalactites "look, but do not touch" · "chỉ nhìn, không chạm vào". Không thành câu Khởi động, Quiz.

### explore
id: 753da0d3-e9e8-407b-b090-1bc9be805b3c
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_cave
label.en: Cave
label.vi: Hang
color: nau_dat
> K1, K3: `explore_cave` (miệng hang tối trong vách đá) là cảnh bé nhìn thấy ngay; câu chính tả đúng điều thấy ("a big space inside rock") và đặt tên "cave" cho ô, tên ô là tên thấy được của vật trong ảnh.
sentence.en: A cave is a big space inside rock.
sentence.vi: Hang là khoảng trống lớn trong núi đá.
fact.en: In dark caves, stay with a grown-up.
fact.vi: Trong hang tối, em nhớ ở cạnh người lớn nhé.
> G1: nhận lại (SK-164, phiên chính chốt 11/12): `fact` là lời dặn an toàn, không thấy được trong hình. Giữ theo SK-061 quyết định 3 và Quyết định 22, 29, 46 (lý do "hang tối"); không câu Quiz nào dựa vào `fact` này. Không đổi chữ; không clip mới.
> [CẦN KIỂM] Hang tối, đường đi gồ ghề, dễ lạc; trẻ em chỉ vào hang cùng người lớn, theo lối đi có đèn. Nguồn (đã mở 27/11): National Park Service, Ozark National Scenic Riverways, "Safety", https://www.nps.gov/ozar/learn/education/safety.htm ("Never, ever, go in a cave alone." · "The minimum is four people."); National Speleological Society, "Safety", https://legacy.caves.org/safety/safety.shtml (mở bằng trình duyệt: "NEVER Cave Alone" · "The smallest size group recommend is four people."). Nguồn nói "không vào hang một mình, đi theo nhóm", không nói riêng "người lớn"; với trẻ năm tới bảy tuổi, "đi cùng người lớn" là cách nói của lời dặn (nới, chấp nhận). NPS `subjects/caves/safety.htm` trả 404, caves.org mới 403. Nguồn là tổ chức về hang, an toàn. Khớp, không đổi câu. SK-111 giữ cờ: dòng an toàn; nguồn đỡ một phần (nói đi theo nhóm, không nói người lớn).
> **Lời dặn an toàn bắt buộc** (`_topic.md` An toàn: một câu an toàn ở ô Cave, SK-061 quyết định 3 giữ), trước là ví dụ ba ("go into caves with a grown-up"); đưa vào `fact` kèm lý do (tối), Quyết định 22, 29; một câu mỗi bài. **PM giữ câu 27/11 (Quyết định 46):** lý do nằm ở chữ "dark"; mỗi bài #9 một lý do (bài 4 sông sâu, bài 5 đá ướt trơn, bài 6 hang tối). Lời nhắc nhẹ "look, but do not touch" ở ô Stalactites không bắt buộc (không câu nào rủ bé chạm nhũ đá), bỏ như Quyết định 34, 37. Không nói lạc, ngã (gây sợ). Không chép ví dụ một, hai. Câu chính tám từ, `fact` bảy từ (chữ in mười lăm). Từ ngoài: không.
image.brief: [ảnh] Cửa một hang lớn trong vách núi đá vôi, chụp từ ngoài nhìn vào: miệng hang tối hình vòm, vách đá xám gồ ghề, cây cỏ, dây leo quanh cửa; thấy rõ là hang tự nhiên (không bê tông, không đường nhựa, không cửa sắt, không bậc xây); không thác, không nước chảy mạnh; không người, hay người rất nhỏ ở xa, không nhận ra mặt; không biển tên, chữ, đèn màu. Ưu tiên hang miền Trung, miền Bắc Việt Nam; `alt` không nêu tên nơi. Ảnh ngang có khoảng trống (khung vuông Học, kệ; thẻ ba lựa chọn 5:2 q1; thẻ hai lựa chọn 17:10 q5; khung 4:3 q6; thẻ từ 2:1). Từ khoá tìm ảnh (EN): cave entrance limestone; cave mouth jungle; limestone cave entrance Vietnam
image.alt.en: A dark opening in a rocky hill
image.alt.vi: Cửa tối trong vách núi đá
examples.1.en: the way in is the cave mouth
examples.1.vi: lối vào gọi là cửa hang
examples.2.en: many caves are in rocky mountains
examples.2.vi: nhiều hang nằm trong núi đá
examples.3.en: go into caves with a grown-up
examples.3.vi: chỉ vào hang cùng người lớn
> Hình gốc của bài (kệ, q1, q5, q6, từ `cave`). `alt` không có chữ "cave" · "hang" vì câu q1 hỏi "Which one is a cave?". Phải khác rõ ảnh đường hầm (`q5_tunnel`, trước SK-071 bước 2 là `tray_tunnel`; luật Explorer số bảy): hang có vách đá gồ ghề tự nhiên; đường hầm có vòm bê tông, đường nhựa.
> Ảnh đã chọn (designer 19/11): cửa động Phong Nha (`Phongnhakebang2.jpg`, PD); chữ không nêu tên nơi, khớp.
> Ví dụ ba là câu an toàn của bài.
> [CẦN KIỂM] Nhiều hang ở Việt Nam nằm trong núi đá vôi.

#### group explore_dark
label.en: Dark and cool
label.vi: Tối và mát
color: cham
sentence.en: Inside a cave, it is dark and cool.
sentence.vi: Trong hang tối và mát.
fact.en: Some cave fish have no eyes.
fact.vi: Có loài cá sống trong hang không có mắt.
> Đã kiểm SK-111 (National Park Service Mammoth Cave, National Eye Institute) Có loài cá sống cả đời trong hang tối (ví dụ cá hang Mexico *Astyanax mexicanus*) không có mắt. Nguồn (đã mở 27/11): National Park Service, Mammoth Cave National Park, "Fish", https://www.nps.gov/maca/learn/nature/fish.htm ("Complete darkness has caused them to evolve without eyes and without pigment." · "Eyeless and unpigmented, these fish are found only in two areas of the world."); National Eye Institute (NIH), "Gene found that causes eyes to wither in cavefish", https://www.nei.nih.gov/research-and-training/research-news/gene-found-causes-eyes-wither-cavefish ("a blind, cave-dwelling form without eyes" · "With no need for vision, many of them lost functional eyes."). NPS ghi một loài cá hang còn mắt thoái hoá ẩn dưới da, hợp chữ "some". Animal Diversity Web không có nội dung bài, NPS `cave-life.htm` 404. Khớp, không đổi câu.
> Luật 7: ảnh ô là lối đi trong hang có đèn vàng, không thấy cá (ô ngoài ảnh duy nhất của bài, Quyết định 40). Câu nối với ý "tối" của tên ô. Không nói con vật đáng sợ. Không chép ví dụ ("sunlight does not reach far inside", "water drips from the roof", "the air feels cool and damp"). Câu q2 (DOK 1) dựa vào câu chính. Câu chính tám từ, `fact` sáu từ (chữ in mười bốn). Từ ngoài: không.
image.brief: [ảnh] Bên trong hang: một lối đi giữa hai vách đá, chỉ có ánh đèn trắng hay vàng ấm soi một khoảng, xung quanh tối dần; thấy vách đá ướt, có thể có vài giọt nước; **không thấy nhũ đá rủ từ trần** (ảnh này là lựa chọn sai của câu q3 "What hangs from a cave roof?"); ánh đèn không màu sặc sỡ (không xanh lá, tím); không người, hay người rất nhỏ ở xa quay lưng; không biển chỉ dẫn, chữ, lan can có chữ. Ảnh ngang có khoảng trống (khung vuông Học, khung 4:3 q2, thẻ từ 2:1). Từ khoá tìm ảnh (EN): inside cave lamp path; cave passage light; dark cave interior
image.alt.en: A dim path between rock walls
image.alt.vi: Lối đi mờ tối giữa vách đá
examples.1.en: sunlight does not reach far inside
examples.1.vi: ánh nắng không chiếu vào sâu được
examples.2.en: water drips from the roof
examples.2.vi: nước nhỏ giọt từ trần hang
examples.3.en: the air feels cool and damp
examples.3.vi: không khí mát và ẩm
> Ảnh mới (câu q2, câu q3 lựa chọn sai, từ `dark`). Ví dụ một (SK-163 vòng 2: trước là "bring a torch to see") nay nói ý của hint q2 (ánh nắng); app không đọc `examples` khi ô có `fact`.
> Ảnh đã chọn (designer 19/11, lệch 13): lối đi hang Sửng Sốt (Hạ Long, CC0) có hàng đèn vàng; đã cắt bỏ trần có nhũ đá, mép phải còn vài khối măng đá trắng đứng (không rủ từ trần). Ví dụ hai "water drips from the roof" là lời chung; chữ không nêu tên nơi; khớp.
> [CẦN KIỂM] Trong hang tối, mát, ẩm; nước nhỏ giọt từ trần hang.

#### group explore_rock_icicles
label.en: Stalactites
label.vi: Nhũ đá
color: vang_hoe
sentence.en: Stalactites hang down from the cave roof.
sentence.vi: Nhũ đá rủ xuống từ trần hang.
fact.en: Stalactites grow much slower than your nails.
fact.vi: Nhũ đá lớn chậm hơn móng tay em rất nhiều.
> [CẦN KIỂM] Nhũ đá dài thêm rất chậm (thường dưới một xăng-ti-mét trong cả trăm năm, có khi chỉ vài phần mười mi-li-mét mỗi năm); móng tay người dài thêm khoảng ba mi-li-mét mỗi tháng. Nguồn (đã mở 27/11), mỗi vế hai tổ chức. Nhũ đá: National Speleological Society, *NSS Bulletin* 24(2), Moore 1962, https://legacy.caves.org/pub/journal/PDF/V24/v24n2-Moore.htm (mở bằng trình duyệt: "…the rate of elongation, though variable, averages about a quarter of a millimeter a year."); BBC Science Focus, https://www.sciencefocus.com/planet-earth/how-long-does-it-take-stalagmites-and-stalactites-to-form/ ("Limestone stalactites form extremely slowly – usually less than 10cm every thousand years"). Móng tay: Cleveland Clinic, "Nail anatomy", https://my.clevelandclinic.org/health/body/nail-anatomy ("Fingernails typically grow about 3 millimeters per month."); Harvard Medical School, BioNumbers, https://bionumbers.hms.harvard.edu/bionumber.aspx?id=112380 ("fingernails 3.47mm/month"). Phép so tự suy: khoảng một phần tư mi-li-mét mỗi năm so với khoảng ba mươi sáu mi-li-mét mỗi năm, móng tay nhanh hơn trên trăm lần, nên "much slower" đúng. NPS "Speleothems" không có tốc độ lớn. Khớp, không đổi câu. SK-111 giữ cờ: dòng số liệu (tốc độ lớn); nguồn đỡ, chờ người kiểm.
> Không nói nhũ đá hình thành thế nào (`_topic.md`, Discoverer); câu chỉ nói nhanh chậm, so với vật bé quen (móng tay em, luật 2). Ảnh thấy nhũ đá dài; câu không trái ảnh. Không chép ví dụ ("like long stone drips from the roof", "some are long, some are short", "look, but do not touch"). Không chữ "hangs", "roof" của câu q3 (DOK 1, đáp án ảnh này). Câu chính bảy từ, `fact` bảy từ (chữ in mười bốn). Từ ngoài: "nails" (?).
image.brief: [ảnh] Nhiều khối nhũ đá dài, nhọn rủ xuống từ trần hang, chụp gần dưới ánh đèn trắng hay vàng ấm, thấy rõ đầu nhọn chĩa xuống; không đèn màu sặc sỡ; không người, không tay chạm vào đá, không chữ. Ảnh ngang có khoảng trống (khung vuông Học, kệ; thẻ hai lựa chọn 17:10 q3; thẻ từ 2:1). Từ khoá tìm ảnh (EN): stalactites cave; stalactites lamp light; cave ceiling stalactites
image.alt.en: Long, pointy rocks pointing down
image.alt.vi: Những khối đá dài, nhọn chĩa xuống
examples.1.en: like long stone drips from the roof
examples.1.vi: như những giọt đá dài rủ từ trần hang
examples.2.en: some are long, some are short
examples.2.vi: có khối dài, có khối ngắn
examples.3.en: look, but do not touch
examples.3.vi: chỉ nhìn, không chạm vào
> Ảnh đã chọn (designer 19/11): nhũ đá hang Rawhiti (New Zealand), ánh sáng tự nhiên. Chữ cũ nói "ánh đèn" lệch ảnh: `alt` "Long, pointy rocks in lamp light" · "…dưới ánh đèn" → "Long, pointy rocks pointing down" · "Những khối đá dài, nhọn chĩa xuống"; ví dụ hai "they shine in the lamp light" · "nhũ đá lấp lánh dưới ánh đèn" → "some are long, some are short" · "có khối dài, có khối ngắn"; câu q3 `explanation_correct` "Yes! They shine in the lamp light." → "Yes! They point down, like long drips." · "Đúng rồi! Nhũ đá chĩa xuống như những giọt dài.". Brief trên ghi "ánh đèn" là mô tả lúc tìm ảnh.
> Ảnh mới (kệ, q3, từ `rock`, `stalactite`). `alt` không có chữ "hang", "roof", "stalactite" · "rủ", "trần", "nhũ đá" vì câu q3 hỏi "What hangs from a cave roof?".
> Lượt sửa 19/11 (tester C3, quyết định 4 của phiên chính): thuật ngữ tự đặt "rock icicles" đổi thành từ thật "stalactite" · "nhũ đá" (như "chrysalis" ở *Lớn lên*); lời tả cho trẻ là ví dụ một "like long stone drips from the roof", không dùng "icicle" (cột băng lạ với trẻ Việt Nam). Ví dụ cũ "some reach down to the floor" bỏ. Key hình `explore_rock_icicles` giữ nguyên (designer đang chọn ảnh), chỉ đổi chữ.
> Không nói nhũ đá hình thành thế nào (Discoverer). Ví dụ ba là lời nhắc giữ hang; từ SK-070 lô 4 không còn được đọc và không vào `fact`: bỏ, Quyết định 46 (PM 27/11; khuôn này dừng ở hai lần, Quyết định 22; như Quyết định 34, 37). Không câu nào rủ bé chạm nhũ đá.
> [CẦN KIỂM] "stalactite" vượt danh sách Starters/Movers (từ khoa học của bài, như "chrysalis"); lời tả "giọt đá dài" đúng ở mức thấy; không nên chạm tay vào nhũ đá.

#### group explore_big_cave
label.en: Huge caves
label.vi: Hang rất rộng
color: gi_dong
sentence.en: Some caves are huge, like a big hall.
sentence.vi: Có hang rất rộng, như một căn phòng lớn.
fact.en: People still find new caves every year.
fact.vi: Mỗi năm, người ta vẫn tìm ra những hang mới.
> Đã kiểm SK-111 (Missouri Speleological Survey, Missouri Department of Conservation) Mỗi năm người ta vẫn khám phá thêm hang mới, đoạn hang mới (ví dụ hệ thống hang Mammoth vẫn dài thêm khi có đoạn mới được tìm). Nguồn (đã mở 27/11): Missouri Speleological Survey, "Missouri cave count", https://www.mospeleo.org/missouri-cave-count/ ("On average, we record about 100 new cave locations each year."); Missouri Department of Conservation, *Missouri Conservationist* (3/2023), "Missouri caves", https://mdc.mo.gov/magazines/missouri-conservationist/2023-03/missouri-caves ("With each passing year, more caves are discovered but at present over 7,500 caves are known for Missouri."). Thêm: National Park Service, Mammoth Cave, "Cave mapping", https://home.nps.gov/maca/learn/cave-mapping.htm ("Each year, volunteers from the Cave Research Foundation come to the park to map newly discovered passages"; đoạn hang mới, không phải hang mới). Hai nguồn chính nói một bang của Mỹ; câu nói chung "people still find new caves every year" vẫn đúng. Khớp, không đổi câu EN; câu thay lệch ảnh không cần. VI sửa 27/11 (phiên chính chốt): bản trước "Đến nay, người ta vẫn tìm ra những hang mới." thiếu ý "every year"; nay "Mỗi năm, …" khớp EN, cùng số âm tiết.
> Ảnh ô là lòng hang rất rộng, vài người rất nhỏ trên lối đi gỗ; câu không trái ảnh. Không nói to cỡ nào (câu sửa q6 `caves_are_small` "Some caves are huge, bigger than houses.", Quyết định 26; câu chính đã nói "huge"). Không nói rừng trong hang (`fact` thẻ `son_doong_card`), không tiếng vọng (Discoverer #13). Không chép ví dụ ("bigger than a house", "people look tiny inside", "boats can go into some caves"). Câu chính tám từ, `fact` bảy từ (chữ in mười lăm). Từ ngoài: không.
image.brief: [ảnh] Lòng một hang rất rộng và cao, chữ không nêu tên nơi (từ 19/11). Ảnh lượt 2 (designer 19/11, c14): "Cueva Paraíso, Phong Nha, Vietnam" (CC BY 2.0), lòng hang Thiên Đường rất rộng, cao, đầy khối đá vôi dưới đèn vàng ấm, lối đi gỗ ở góc dưới phải có vài người rất nhỏ; không thấy sông. Tên nơi không vào chữ bé nghe. Vài người rất nhỏ ở xa để thấy hang to cỡ nào, không nhận ra mặt; ánh đèn trắng hay vàng ấm; không thác lớn, không nước xiết; không đèn màu sặc sỡ, không chữ, không biển chỉ dẫn. Ảnh ngang có khoảng trống. Từ khoá tìm ảnh (EN): Phong Nha cave boat; huge cave chamber; giant cave interior people
image.alt.en: A giant rock room with tiny people
image.alt.vi: Khoảng hang khổng lồ, người trông bé xíu
examples.1.en: bigger than a house
examples.1.vi: to hơn cả ngôi nhà
examples.2.en: people look tiny inside
examples.2.vi: người đứng trong đó trông bé xíu
examples.3.en: boats can go into some caves
examples.3.vi: thuyền đi vào được một số hang
> Ảnh mới, chỉ dùng ở ô này. Ô mang ý sửa `caves_are_small`; ví dụ ba dạy trước gợi ý câu q6.
> **Lượt sửa 19/11 theo ảnh thật (designer lệch 9):** ảnh đã chọn là lòng hang rộng, có lối đi gỗ, vài du khách rất nhỏ; trang gốc chỉ ghi "Dong Hoi Phong Nha grotten", không chắc là động Phong Nha (có thể là hang Tiên Sơn) và **không thấy sông**. Dùng phương án không tên: ví dụ hai cũ "Phong Nha has a river inside" · "động Phong Nha có sông chảy bên trong" → "people look tiny inside" · "người đứng trong đó trông bé xíu" (tả đúng ảnh; không dùng câu dự phòng "some caves have rivers inside" vì ảnh không có sông). `alt` "A giant rock room with tiny people" giữ, khớp ảnh. Tên Phong Nha đã ghi vào mục "Tên nơi đã bỏ" ở `_topic.md`. Ví dụ ba "boats can go into some caves" là lời chung, giữ (gợi ý câu q6 dựa vào).

### new_words
id: 209167e2-283c-4ea6-a116-8c5af98a8bef
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: cave, rock

## Chơi

> Bài `review`. Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): ba giỏ "Cave" · "Hang" (cửa hang, nhũ đá), "High land" · "Đất cao" (ngọn núi, quả đồi), "Water" · "Nơi có nước" (dòng sông, biển). Sáu thẻ, hai, hai, hai. Thẻ sai không vào giỏ; xếp hết sáu thẻ là xong.
> **Lấy lại ý SK-072 làm mất** (bài thuộc danh sách lấy lại ý "đủ nhóm"): ba nhóm `required` thành ba giỏ; bé phải xếp đủ hang (phần mới của bài) và ôn đủ đất cao, nơi có nước (bài 1, 2, 4, 5). Theo luật. Nhãn "High land" · "Đất cao", "Water" · "Nơi có nước" đúng chữ giỏ bài 1 (một ý một nhãn).
> **Bỏ nhóm `limit` "Made by people"** (đường hầm, bể bơi), theo SK-071 Quyết định 2: nguyên tắc N1 không là ý chính bài này. Ý "đường hầm do người đào, hang thì không" còn ở câu q5 ("Which one did people make?", đáp án đường hầm). Không cần đề xuất câu mới; nhưng đường hầm nay là ảnh mới duy nhất của câu q5 (dòng `>` dưới lựa chọn `q5_tunnel`). Thẻ đường hầm là **hình gốc của bài**: brief gốc chuyển sang lựa chọn `q5_tunnel`. Thẻ bể bơi là "Dùng lại hình" (nơi giữ brief gốc nay là `q3_pool` ở bài `nui-song-va-bien/song-va-ho`).
> Thứ tự giỏ: "Cave" trước (lỗ tối trong đá, phần mới của bài), rồi "High land", "Water" là giỏ cuối. Cửa hang nằm trong vách núi: nó vào giỏ hang trước khi giỏ "High land" mở, nên không có lần từ chối nào trái với điều bé thấy.
> Ảnh giỏ: ô Học Cave, Stalactites là chính ảnh hai thẻ hang; ô Dark and cool đã bốn chỗ. Nên giỏ "Cave" dùng ô Học Huge caves (`explore_big_cave`, lòng hang khổng lồ có người bé xíu; ô Học, giỏ: hai chỗ); giỏ "High land" dùng biển mây dưới đỉnh núi (`nui-song-va-bien/nui-va-doi` `explore_cool`, như bài 1; w2, giỏ: hai chỗ); giỏ "Water" dùng hồ lặng (`nui-song-va-bien/song-va-ho` `explore_lake`, như bài 1). Cả ba khác mọi thẻ.
> Toàn ảnh chụp.

### tray
id: d31ad335-ce09-4189-877b-8cb720802e10
type: sort_into_groups
version: 1
prompt.en: Put each place in its basket.
prompt.vi: Em xếp mỗi nơi vào đúng giỏ nhé.
messages.start.en: Is it a cave, high land, or water?
messages.start.vi: Chỗ này là hang, đất cao, hay nơi có nước nhỉ?
messages.done.en: Great! Nature made all of these places.
messages.done.vi: Tuyệt! Tự nhiên tạo ra tất cả những nơi này.
> `prompt` sáu từ, `start` tám từ, `done` bảy từ EN. `start` ôn ba loại nơi của cả chủ đề. `done` giữ ý `balanced` cũ (nguyên tắc N1), đúng với cả sáu thẻ. Lời `has_limited` cũ bỏ (khay SK-072).

#### group tray_caves
label.en: Cave
label.vi: Hang
color: gi_dong
image.brief: Dùng lại hình `explore_big_cave`. Từ khoá tìm ảnh (EN): Phong Nha cave boat
image.alt.en: A giant rock room with tiny people
image.alt.vi: Khoảng hang khổng lồ, người trông bé xíu
> Ảnh giỏ: lòng hang rất rộng, khác thẻ cửa hang (nhìn từ ngoài) và thẻ nhũ đá (cận cảnh). Designer crop khung vuông thấy rõ lòng hang và người bé xíu, không chỉ khối đá rủ xuống (giống thẻ nhũ đá).

#### group tray_high
label.en: High land
label.vi: Đất cao
color: nau_dat
image.brief: Dùng lại hình `explore_cool` ở bài `nui-song-va-bien/nui-va-doi`. Từ khoá tìm ảnh (EN): sea of clouds mountains
image.alt.en: Clouds below the mountain tops
image.alt.vi: Mây trắng dưới các đỉnh núi
> Ảnh giỏ như bài 1. Cùng ảnh câu w2 (hình câu, khung 4:3); giỏ khung vuông.

#### group tray_water
label.en: Water
label.vi: Nơi có nước
color: cham
image.brief: Dùng lại hình `explore_lake` ở bài `nui-song-va-bien/song-va-ho`. Từ khoá tìm ảnh (EN): calm lake trees shore
image.alt.en: Calm water ringed by trees
image.alt.vi: Mặt nước lặng, cây mọc quanh bờ
> Ảnh giỏ như bài 1, khác thẻ sông, biển.

#### item tray_cave
label.en: Cave mouth
label.vi: Cửa hang
group: tray_caves
image.brief: Dùng lại hình `explore_cave`. Từ khoá tìm ảnh (EN): cave entrance limestone
image.alt.en: A dark opening in a rocky hill
image.alt.vi: Cửa tối trong vách núi đá
feedback.en: Look at the dark hole in the rock.
feedback.vi: Em nhìn cái lỗ tối trong vách đá nhé.

#### item tray_icicles
label.en: Stalactites
label.vi: Nhũ đá
group: tray_caves
image.brief: Dùng lại hình `explore_rock_icicles`. Từ khoá tìm ảnh (EN): stalactites cave
image.alt.en: Long, pointy rocks pointing down
image.alt.vi: Những khối đá dài, nhọn chĩa xuống
feedback.en: Look! Where do these rocks point?
feedback.vi: Em nhìn xem, những khối đá này chĩa đi đâu?

#### item tray_mountain
label.en: Mountain
label.vi: Ngọn núi
group: tray_high
image.brief: Dùng lại hình `tray_mountain` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): steep mountain peak clouds
image.alt.en: A tall, steep mountain
image.alt.vi: Ngọn núi cao, sườn dốc đứng
feedback.en: Look at its pointy top in the sky.
feedback.vi: Em nhìn đỉnh nhọn vươn lên trời của nó nhé.

#### item tray_hill
label.en: Hill
label.vi: Quả đồi
group: tray_high
image.brief: Dùng lại hình `tray_hill` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): round green hill
image.alt.en: A low, round, green slope
image.alt.vi: Sườn đất thấp, tròn, xanh mướt
feedback.en: Look! It rises up, round and green.
feedback.vi: Em nhìn xem, nó nhô lên, tròn và xanh.

#### item tray_river
label.en: River
label.vi: Dòng sông
group: tray_water
image.brief: Dùng lại hình `explore_river` ở bài `nui-song-va-bien/song-va-ho`. Từ khoá tìm ảnh (EN): wide river ripples
image.alt.en: A wide river with ripples
image.alt.vi: Dòng sông rộng gợn sóng
feedback.en: Look! Can you see ripples moving along?
feedback.vi: Em nhìn xem, có gợn sóng đang trôi đi không?

#### item tray_sea
label.en: Sea
label.vi: Biển
group: tray_water
image.brief: Dùng lại hình `tray_sea` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): open sea horizon
image.alt.en: Wide blue water to the sky
image.alt.vi: Nước xanh mênh mông tới chân trời
feedback.en: Look! Could a boat sail here?
feedback.vi: Em nhìn xem, thuyền đi ở đây được không?
> `feedback` sáu thẻ sáu tới tám từ EN, chỉ chỗ cần nhìn, không chứa chữ của tên giỏ đúng ở EN lẫn VI ("cave", "hang"; "high", "land", "đất", "cao"; "water", "nước"). Câu quả đồi, dòng sông, biển giống bài 1 (cùng ảnh, cùng ý). Hai thẻ hang thuộc giỏ đầu nên không bao giờ bị từ chối (vẫn cần `feedback`); núi, đồi bị chạm sai khi giỏ "Cave" mở; sông, biển khi giỏ "Cave" hay "High land" mở. Câu ngọn núi khác bài 1 ("steep, rocky sides"): ở giỏ hang, chữ "rocky" dễ kéo bé về phía vách đá của hang.
> SK-071 bước 2 (29/11): bỏ hai thẻ bẫy `tray_tunnel` (brief gốc chuyển sang lựa chọn `q5_tunnel`) và `tray_pool`. Designer chuyển mục `tray.tray_tunnel` → `q5.q5_tunnel` (cùng ảnh, cùng crop: ảnh đang có cả khung vuông và 17:10), bỏ `tray.tray_pool`; thêm ba mục giỏ `tray.tray_caves`, `tray.tray_high`, `tray.tray_water`.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q3, q5; ba lựa chọn), `true_false` (q2 Đúng, q6 Sai), `order_sequence` (q4, ôn bài 2, 3, 5). SK-193 (22/12).
> Hình câu `single_choice` và `order_sequence` là hàng rào tre trung tính. Mọi lựa chọn là ảnh chụp bé đã gặp hôm nay (ô Học, kệ Chơi); thẻ câu q4 là ảnh của bài 1, 3, 5.

### q1
id: 9cd10664-1eb4-49de-9cce-aab5de395493
format: single_choice
version: 1
dok: 1
> dựa trên ô Cave (câu chính "A cave is a big space inside rock."; ảnh miệng hang tối).
prompt.en: Which one is a cave?
prompt.vi: Hình nào là hang động?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for a dark way into rock.
hint.vi: Em tìm lối đi tối dẫn vào trong đá nhé.
explanation_correct.en: Yes! You can see a dark way in.
explanation_correct.vi: Đúng rồi! Em thấy một lối tối đi vào trong.
explanation_wrong.en: The answer is the cave. It goes into rock.
explanation_wrong.vi: Đáp án là hang động. Hang ăn sâu vào núi đá.
> DOK 1: nhận ra hang (ô Cave). Ba ảnh khác hẳn nhau: đồi xanh, cửa hang tối, dòng sông. Đường hầm không ở câu này (để câu q5, DOK 2).

#### option q1_hill
correct: false
feedback.en: These hills are round, green land.
feedback.vi: Những quả đồi này là đất tròn, xanh.
label.en: hill
label.vi: quả đồi
image.brief: Dùng lại hình `tray_hill` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): round green hill
image.alt.en: A low, round, green slope
image.alt.vi: Sườn đất thấp, tròn, xanh mướt

#### option q1_cave
correct: true
label.en: cave
label.vi: hang động
image.brief: Dùng lại hình `explore_cave`. Từ khoá tìm ảnh (EN): cave entrance limestone
image.alt.en: A dark opening in a rocky hill
image.alt.vi: Cửa tối trong vách núi đá

#### option q1_river
correct: false
feedback.en: This river flows out in the open.
feedback.vi: Dòng sông này chảy ngoài trời.
label.en: river
label.vi: dòng sông
image.brief: Dùng lại hình `explore_river` ở bài `nui-song-va-bien/song-va-ho`. Từ khoá tìm ảnh (EN): wide river ripples
image.alt.en: A wide river with ripples
image.alt.vi: Dòng sông rộng gợn sóng

### q2
id: 57027b82-5e6d-4e87-9419-b24e3c7c98bb
format: true_false
version: 2
dok: 1
> dựa trên ô Dark and cool (câu chính "Inside a cave, it is dark and cool.").
> SK-193 (22/12): không chép câu Học; hỏi vào ngày nóng để bé phải nghĩ.
prompt.en: A cave stays cool on hot days.
prompt.vi: Ngày nóng, trong hang vẫn mát.
image.brief: Dùng lại hình `explore_dark`. Từ khoá tìm ảnh (EN): inside cave lamp path
image.alt.en: A dim path between rock walls
image.alt.vi: Lối đi mờ tối giữa vách đá
answer: true
hint.en: Think how far sunlight can reach.
hint.vi: Em nghĩ xem ánh nắng chiếu vào được tới đâu nhé.
explanation_correct.en: Yes! Sunlight cannot reach far inside.
explanation_correct.vi: Đúng rồi! Ánh nắng không chiếu vào sâu được.
explanation_wrong.en: This is true. Caves stay cool inside.
explanation_wrong.vi: Câu này đúng. Trong hang vẫn mát.
feedback_false.en: Only lamps light this rocky path.
feedback_false.vi: Chỉ có những ngọn đèn soi lối đi đá này.
> DOK 1: nhớ lại ý chính hai. Hình là đúng vật được nói tới.
> version giữ 1 (SK-163, vòng 2): chỉ đổi lời `explanation_correct` (bỏ "torch", chưa dạy trước câu này; nay nói đúng ý của hint "sunlight"). Dấu hiệu "dark and cool" nằm ở câu chính ô Dark and cool.

### q3
id: d83201b1-fc6f-45ad-a02b-2580cffeb2d8
format: single_choice
version: 2
dok: 1
> dựa trên ô Stalactites (`fact` "Stalactites grow much slower than your nails.").
> SK-193 (22/12): đổi điều được hỏi (q3 và q5 cũ cùng một đáp án, cùng một ý). Các dòng `>` cũ phía dưới là lịch sử.
prompt.en: What grows much slower than nails?
prompt.vi: Cái gì dài ra chậm hơn móng tay nhiều?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of stone growing drip by drip.
hint.vi: Em nghĩ tới đá lớn dần từng giọt nước nhé.
explanation_correct.en: Yes! Stone drips grow very, very slowly.
explanation_correct.vi: Đúng rồi! Những giọt đá dài ra rất chậm.
explanation_wrong.en: The answer is the stalactites. They grow very slowly.
explanation_wrong.vi: Đáp án là nhũ đá. Nhũ đá dài ra rất chậm.
> DOK 1: nhớ lại ô Stalactites. Hai ảnh bé đã gặp hôm nay, cả hai ở **trong hang** (ô Học, kệ Chơi): lối đi dưới nền hang, nhũ đá rủ từ trần. Bé phải nhớ ô Học (cái gì ở trên trần), không loại được chỉ vì "không ở trong hang". Không đặt ảnh dơi (dơi cũng treo mình trên trần hang, nước đôi).
> Lượt sửa 19/11 (tester n11): lựa chọn sai cũ là đỉnh núi `q3_mountain` (ở ngoài hang, quá dễ loại); thay bằng lối đi trong hang `q3_path` (dùng lại `explore_dark`; brief ảnh đó nay dặn không thấy nhũ đá). Tester C3: nhãn "rock icicles" đổi thành "stalactites".

#### option q3_sprouts
correct: false
feedback.en: Bean sprouts grow fast, in days.
feedback.vi: Giá đỗ mọc nhanh, chỉ vài ngày.
label.en: bean sprouts
label.vi: giá đỗ
image.brief: Dùng lại hình `q5_sprouts` ở bài `cay-quanh-em/cay-can-gi-de-lon`. Từ khoá tìm ảnh (EN): mung bean sprouts
image.alt.en: White bean sprouts
image.alt.vi: Những cọng giá trắng

#### option q3_seedlings
correct: false
feedback.en: Young plants grow taller every week.
feedback.vi: Cây non tuần nào cũng cao thêm.
label.en: young plants
label.vi: cây non
image.brief: Dùng lại hình `q5_seedlings` ở bài `sinh-vat-song-o-dau/vat-song-hay-khong-song`. Từ khoá tìm ảnh (EN): seedlings in soil
image.alt.en: Young plants in the soil
image.alt.vi: Cây non mọc trên đất

#### option q3_icicles
correct: true
label.en: stalactites
label.vi: nhũ đá
image.brief: Dùng lại hình `explore_rock_icicles`. Từ khoá tìm ảnh (EN): stalactites cave
image.alt.en: Long, pointy rocks pointing down
image.alt.vi: Những khối đá nhọn treo lơ lửng

### q4
id: 56bc975a-5425-4c43-977c-f214bae7b42c
format: order_sequence
version: 1
dok: 2
> dựa trên ô Mountain (bài 2, núi cao), ô Plain (bài 3, đất bằng) và ô Sandy beach (bài 5, bãi cát cạnh biển); ba hình đã gặp ở các bài đó.
prompt.en: Start high on a mountain. Walk down to the sea.
prompt.vi: Bắt đầu từ trên núi cao. Em đi dần xuống biển nhé.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
answer: q4_mountain, q4_plain, q4_beach
hint.en: Think of walking downhill.
hint.vi: Em nghĩ tới lúc đi xuống dốc nhé.
explanation_correct.en: Yes! The land gets lower near the sea.
explanation_correct.vi: Đúng rồi! Gần biển, đất thấp dần.
explanation_wrong.en: The order is mountain, plain, then beach.
explanation_wrong.vi: Thứ tự là núi, đồng bằng, rồi bãi biển.
> DOK 2, ôn cả chủ đề (bài 2 núi, bài 3 đồng bằng, bài 5 bãi biển): xếp ba nơi từ cao xuống thấp, như hình toàn cảnh bài 1. Đây là đi trên **đất**, không phải đường đi của nước (Discoverer #10 *Sông, hồ và vòng tuần hoàn nước*). `prompt` nêu đầu núi; gợi ý chỉ nhắc đầu kia. Thẻ trong file không theo thứ tự đúng. Ba thẻ là ảnh chụp, khung vuông.
> [CẦN KIỂM] "Gần biển, đất thấp dần" đúng ở mức thấy (núi phía tây, đồng bằng, rồi bờ biển); có nơi núi ra sát biển (bài không nói).

#### item q4_plain
label.en: plain
label.vi: đồng bằng
image.brief: [ảnh] Ảnh thật khác `explore_plain`: đồng cỏ xanh phẳng, có một cái cây lớn đứng riêng, không người, không chữ ("A big tree alone in a green meadow", CC0). Từ khoá tìm ảnh (EN): flat green meadow single tree
image.alt.en: A flat green meadow with one tree
image.alt.vi: Đồng cỏ xanh phẳng có một cái cây

#### item q4_beach
label.en: beach
label.vi: bãi biển
image.brief: Dùng lại hình `explore_sandy` ở bài `nui-song-va-bien/bai-bien-dao-va-vinh`. Từ khoá tìm ảnh (EN): white sand beach Vietnam
image.alt.en: Soft, pale sand by calm water
image.alt.vi: Bãi cát mịn, màu nhạt bên làn nước lặng

#### item q4_mountain
label.en: mountain
label.vi: núi
image.brief: Dùng lại hình `tray_mountain` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): steep mountain peak clouds
image.alt.en: A tall, steep mountain
image.alt.vi: Ngọn núi cao, sườn dốc đứng

### q5
id: 91014189-11ae-406c-bcd0-70b8902f86da
format: single_choice
version: 4
dok: 2
> dựa trên ô Dark and cool (`fact` "Some cave fish have no eyes.").
> SK-193 (22/12): đổi từ câu nhũ đá (trùng q3) sang áp dụng ý cá hang. Các dòng `>` cũ phía dưới là lịch sử.
> K11: "no eyes" là chữ của `fact` ô Dark and cool.
> SK-164 (R vòng 1, 11/12, K5): q5 cũ ("Which one has space inside rock?", ô Cave) lặp q1 ("Which one is a cave?", cùng ô Cave, cùng đáp án ảnh hang). Chuyển sang ô Stalactites (không dùng bởi q1, q2; q3 cũng hỏi ô này ở DOK 1 nhận ra nhũ đá giữa ba hình; q5 DOK 2 áp dụng dấu hiệu "chĩa xuống" vào một ảnh nhũ đá thứ hai và một vách đá đứng). Lựa chọn phân biệt bằng hình: một bên đá dài, nhọn chĩa xuống; một bên vách đá đứng thẳng. Điều được hỏi và lựa chọn đổi nên `version` 2 thành 3. Giữ `id`.
prompt.en: Where might fish with no eyes live?
prompt.vi: Cá không có mắt có thể sống ở đâu?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think where eyes would not help.
hint.vi: Em nghĩ xem ở đâu mắt chẳng giúp được gì.
explanation_correct.en: Yes! It is so dark in there.
explanation_correct.vi: Đúng rồi! Trong đó tối lắm.
explanation_wrong.en: The answer is the cave. Caves are dark.
explanation_wrong.vi: Đáp án là hang động. Trong hang tối.
> SK-164 vòng 1b (11/12): ảnh designer (`Lehman` 531) có cả măng đá dưới đất; lựa chọn là cả ảnh nên được, nhưng giải thích nói rõ nhũ đá rủ từ trần hang để bé không chỉ vào cột đá dưới đất. Chỉ đổi lời, `version` giữ 3.
> **E2 29/11 tối (SK-082 danh sách Quiz Explorer, #9 6·q5):** câu cũ "Which one did people make?" (không gắn ý chính, `—`) thay bằng câu hỏi ý chính một (6.1, trước chỉ có câu DOK 1), có từ `core` "rock". `## Lộ trình` ghi câu 5 là `single_choice`: câu mới **giữ SC**, giữ hai lựa chọn (hang, đường hầm), đáp án đổi sang hang. Câu thay, giữ `id` cũ của ô (gắn lại 29/11 đêm), cần `tts` `prompt`, giải thích, `feedback` (hang nay đúng, không cần `feedback`; đường hầm cần `feedback` mới). Đáp án đúng nay ở chỗ một trong file.
> Lịch sử (trước SK-164, q5 ô Cave): DOK 2 bé nhìn vách, nền để chọn cái có khoảng trống trong đá.
> DOK 2 (SK-164): áp dụng câu chính ô Stalactites vào hai ảnh mới với bé, quyết bằng dấu hiệu thấy được (đá dài chĩa xuống hay vách đá đứng thẳng). K10: điều cần để chọn có ở câu chính ô ("hang down from the cave roof") và ảnh ô. K11: hai hình khác nhau rõ; không phủ định ở `prompt`, nhãn; `feedback` nói dấu hiệu. K12: hint trỏ "rủ từ phía trên", không nói tên đáp án. K13: lý do ≤ 8 từ. Tên "stalactites" đã gặp ở ô Học, kệ Chơi, q3. Đáp án đúng ở chỗ một trong file.

#### option q5_reef
correct: false
feedback.en: Bright sunlight fills this warm sea.
feedback.vi: Vùng biển ấm này đầy ánh nắng.
label.en: coral reef
label.vi: rạn san hô
image.brief: Dùng lại hình `q3_reef` ở bài `noi-song-tren-trai-dat/bien-va-dai-duong`. Từ khoá tìm ảnh (EN): coral reef
image.alt.en: A coral reef under the sea
image.alt.vi: Rạn san hô dưới biển

#### option q5_cave
correct: true
label.en: cave
label.vi: hang động
image.brief: Dùng lại hình `q1_cave`. Từ khoá tìm ảnh (EN): cave entrance limestone
image.alt.en: A dark opening in a rocky hill
image.alt.vi: Cửa tối trong vách núi đá

#### option q5_pond
correct: false
feedback.en: A pond lies open to the sky.
feedback.vi: Ao nằm ngoài trời, sáng sủa.
label.en: pond
label.vi: cái ao
image.brief: Dùng lại hình `q3_pond` ở bài `noi-song-tren-trai-dat/bac-cuc`. Từ khoá tìm ảnh (EN): village pond
image.alt.en: A pond in a village
image.alt.vi: Cái ao ở làng quê
> SK-163 (11/12, dựng lại): thay `q5_tunnel`. **Designer: grep `same_as` và brief "Dùng lại hình" toàn `content/images/` và `content/` cho khoá `q5_tunnel` (và `tray_tunnel` cũ) trước khi bỏ; mục ảnh `q5.q5_tunnel` thành `q5.q5_cliff` ảnh mới.** `alt` không có chữ "space", "inside", "cave".
> Hình gốc của bài (SK-071 bước 2, 29/11: brief gốc chép từ thẻ `tray_tunnel` của khay cũ, đã bỏ). `alt` không có chữ "people", "make" · "người", "làm ra" vì câu hỏi là "Which one did people make?". Designer chuyển mục `tray.tray_tunnel` sang `q5.q5_tunnel`, cùng ảnh.
> SK-071 bước 2: đường hầm không còn ở Chơi, nên đáp án là ảnh mới duy nhất cạnh ảnh hang quen (`_topic.md` Quy ước hình số ba). Không sửa Quiz lượt này; PM chọn ở SK-071 (Lô bước 2, chủ đề `nui-song-va-bien`, mục "Kiểm Quiz"). *(E2 29/11 tối: đáp án nay là hang (ảnh quen), đường hầm là lựa chọn sai, nên hết chỗ "đáp án là ảnh mới duy nhất".)*

### q6
id: 11546322-7c20-446b-a7ee-8e9b1fbcba20
format: true_false
version: 2
dok: 2
misconception: caves_are_small
> dựa trên ô Huge caves (câu chính "Some caves are huge, like a big hall.").
> SK-193 (22/12): bỏ chữ "Every". Các dòng `>` cũ phía dưới là lịch sử.
prompt.en: Caves are too small for grown-ups.
prompt.vi: Hang nhỏ quá so với người lớn.
image.brief: [ảnh] Ảnh thật khác `explore_cave`: bên trong một hang tối có tia nắng chiếu xuống từ cửa ("Sun beam into the Sentinel Cave", CC BY 2.0), không người, không chữ. Từ khoá tìm ảnh (EN): cave interior sun beam
image.alt.en: Sunlight shining into a dark cave
image.alt.vi: Tia nắng chiếu vào hang tối
answer: false
hint.en: Think of a big hall inside rock.
hint.vi: Em nghĩ tới một căn phòng lớn trong đá nhé.
explanation_correct.en: Some caves are huge, like a big hall.
explanation_correct.vi: Có hang rất rộng, như một căn phòng lớn.
explanation_wrong.en: This is false. Some caves are huge.
explanation_wrong.vi: Câu này sai. Có hang rất rộng.
feedback_true.en: Some caves have a whole river inside.
feedback_true.vi: Có hang rộng tới mức có cả dòng sông bên trong.
> version giữ 1 (SK-163, vòng 2): chỉ đổi lời `explanation_correct` (bỏ "bigger than houses", chưa dạy; nay đúng câu chính ô Huge caves), đồng bộ `correction` ở `_topic.md`; câu hỏi, đáp án giữ.
> Câu misconception (`caves_are_small`), bằng hình, DOK 2: bé nghĩ hang là cái lỗ nhỏ trong vách đá sẽ chạm ngón cái lên. Câu chỉ kiểm một việc: hang có thể rất rộng không. Hình là cửa hang (vật bé phải nghĩ tới), không phải ảnh hang khổng lồ, để hình không làm bằng chứng thay cho việc nhớ. `explanation_correct` là đúng câu `correction` ở `_topic.md`. Gợi ý trỏ một cảnh quen của ô Huge caves (thuyền vào hang), không trỏ câu chính ô đó.

## Từ vựng

### cave
id: 0f6e05ac-cdaf-4373-a9d0-be2f5d4098ce
tier: core
term.en: cave
term.vi: hang
example.en: Bats sleep in the dark cave.
example.vi: Dơi ngủ trong hang tối.
image.brief: Dùng lại hình `explore_cave`. Từ khoá tìm ảnh (EN): cave entrance limestone
image.alt.en: A dark opening in a rocky hill
image.alt.vi: Cửa tối trong vách núi đá
> [CẦN KIỂM] Nhiều loài dơi ngủ trong hang (ban ngày). Không dạy dơi định vị (Discoverer #13).

### rock
id: d33baba3-9dc0-4dd2-bb54-40420d62c5eb
tier: core
term.en: rock
term.vi: đá
example.en: The cave walls are hard rock.
example.vi: Vách hang là đá cứng.
image.brief: Dùng lại hình `explore_rock_icicles`. Từ khoá tìm ảnh (EN): stalactites cave
image.alt.en: Long, pointy rocks pointing down
image.alt.vi: Những khối đá dài, nhọn chĩa xuống
> "rock" chưa là từ Explorer nào (Discoverer *Đá và đất* có, nhóm tuổi khác). Không dạy loại đá (Discoverer #6).

### stalactite
id: fb43eb9c-c81e-4c1f-af2e-02221fab7772
tier: extra
term.en: stalactite
term.vi: nhũ đá
example.en: We saw stalactites in the cave.
example.vi: Chúng mình thấy nhũ đá trong hang.
image.brief: Dùng lại hình `explore_rock_icicles`. Từ khoá tìm ảnh (EN): stalactites cave
image.alt.en: Long, pointy rocks pointing down
image.alt.vi: Những khối đá dài, nhọn chĩa xuống
> Thêm 19/11 (tester C3, quyết định 4): từ thật của ô Stalactites, để `extra` (từ khó, không vào `word_list`). Không trùng từ Explorer đã có.

### dark
id: c4e29b0d-a30f-4f06-b914-f95a5aafe8bf
tier: extra
term.en: dark
term.vi: tối
example.en: It is dark inside the cave.
example.vi: Trong hang tối om.
image.brief: Dùng lại hình `explore_dark`. Từ khoá tìm ảnh (EN): inside cave lamp path
image.alt.en: A dim path between rock walls
image.alt.vi: Lối đi mờ tối giữa vách đá

> SK-163 (11/12, vòng 2): khối từ vựng `torch` (id 8994cf81-5719-4b95-94c0-945bd8352617) bỏ có lý do: thẻ từ vựng có hiện cho bé, mà "torch" không còn trong chữ bé nghe (q2 `explanation_correct` đổi; ví dụ một ô Dark and cool đổi) nên thẻ sẽ dạy một từ chưa từng gặp (K14). **Designer:** bỏ mục ảnh `torch` khỏi JSON ảnh bài 6 (chỉ dùng ở thẻ từ này; grep `same_as` trước khi bỏ). **Dev:** bỏ `torch` khỏi từ vựng, `word_list` nếu có.

## Thưởng

### son_doong_card
id: bfbeedc6-d7c2-48f7-b561-b852b4aee7d7
set: landforms
rarity: rare
name.en: Son Doong Cave
name.vi: Hang Sơn Đoòng
tag.en: A forest inside a cave
tag.vi: Có cả rừng trong hang
fact.en: Son Doong has a jungle inside it.
fact.vi: Trong hang Sơn Đoòng có cả một khu rừng.
image.brief: [ảnh] **Cần ảnh đúng hang Sơn Đoòng, giấy phép hợp lệ (CC0, PD, PDM, CC BY); thiếu thì bỏ tên** (thẻ dự phòng dưới đây). Lòng hang khổng lồ, ánh sáng rọi xuống từ hố trần, có cây rừng xanh mọc bên trong; người rất nhỏ ở xa, không nhận ra mặt; không chữ, không logo đơn vị tour. Phần lớn ảnh Sơn Đoòng đẹp có bản quyền riêng: mở trang gốc kiểm giấy phép trước khi chọn. Ảnh vuông hay ngang có khoảng trống (thẻ vuông). Từ khoá tìm ảnh (EN): Son Doong cave; Hang Son Doong; Son Doong doline jungle
image.alt.en: A forest inside a giant cave
image.alt.vi: Khu rừng trong lòng hang khổng lồ
> Bộ `set: landforms`, `rarity: rare`.
> **Thẻ dự phòng một (thiếu ảnh Sơn Đoòng, có ảnh động Phong Nha hợp lệ):** key `phong_nha_card`, `name` "Phong Nha Cave" · "Động Phong Nha", `tag` "A river inside a cave" · "Có sông trong hang", `fact` "Boats carry visitors into Phong Nha." · "Thuyền chở khách vào động Phong Nha.", ảnh lòng hang có thuyền trên sông, `alt` "Boats on a river inside a cave" · "Thuyền trên dòng sông trong hang".
> **Thẻ dự phòng hai (không có ảnh đúng nơi nào):** key `stalactite_card` (đổi 19/11 từ `rock_icicles_card`, tester C3), `name` "Stalactite" · "Nhũ đá", `tag` "Stone hanging from the roof" · "Đá rủ từ trần hang", `fact` "Stalactites grow very, very slowly." · "Nhũ đá lớn lên rất, rất chậm.", hình dùng lại `explore_rock_icicles`.
> [CẦN KIỂM] Hang Sơn Đoòng có rừng mọc trong lòng hang (ở chỗ trần sập, ánh sáng lọt xuống), là một trong những hang lớn nhất thế giới; động Phong Nha có sông ngầm, thuyền chở khách; nhũ đá lớn rất chậm (hàng trăm, hàng nghìn năm; bài không nói số, không nói vì sao). Nghe thử EN "Son Doong", VI "Sơn Đoòng".

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q3, q5, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** toàn ảnh chụp thật (CC0, PD, PDM, CC BY có ghi công). Không hình vẽ.
- **Ảnh mới (sáu):** `explore_cave` (cửa hang tự nhiên), `explore_dark` (lối đi trong hang có hàng đèn), `explore_rock_icicles` (nhũ đá, ánh sáng tự nhiên), `explore_big_cave` (lòng hang rất rộng, lối đi gỗ, du khách bé xíu; chữ không nêu tên nơi), `tray_tunnel` (cửa đường hầm xuyên núi), cộng `son_doong_card` (**cần ảnh đúng hang Sơn Đoòng**; phần lớn ảnh có bản quyền riêng, có thể phải dùng thẻ dự phòng).
- **Hang khác đường hầm rõ bằng mắt** (luật Explorer số bảy): hang có vách đá gồ ghề, cây cỏ quanh cửa, không bê tông; đường hầm có vòm bê tông nhẵn, đường nhựa có vạch. Câu q5 đặt hai ảnh cạnh nhau.
- **Ánh đèn trong hang:** trắng hay vàng ấm; không đèn màu sặc sỡ (Quy ước hình số chín ở `_topic.md`).
- **Không:** thác lớn, nước xiết, người leo vách, trẻ em trong hang không có người lớn, biển chỉ dẫn có chữ; không ảnh dơi ở câu q3 (nước đôi với "treo trên trần hang").
- **An toàn** (khuyến nghị 7): người trong ảnh ở xa, đi theo đoàn trên lối đi có sẵn.
- **Dùng lại trong chủ đề:** bài 1 `tray_mountain`, `tray_hill`, `tray_sea`, `tray_pool`; bài 2 `explore_cool` (w2); bài 3 `explore_plain` (w3, q4); bài 4 `explore_river` (kệ, q1); bài 5 `explore_island` (w1).
- **Dùng lại chủ đề khác:** `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha` `w1` (hàng rào tre); `goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien` `q3` (bãi biển, câu q4).
- **SK-071 bước 2 (29/11):** `tray_pool` không còn dùng ở bài này; ảnh đường hầm nay ở `q5_tunnel` (nơi giữ brief gốc). **Ảnh giỏ, không ảnh mới:** giỏ "Cave" `explore_big_cave` (ô Học; crop thấy lòng hang và người bé xíu); giỏ "High land" `explore_cool` (bài 2, như giỏ bài 1); giỏ "Water" `explore_lake` (bài 4, như giỏ bài 1). Thẻ cùng giỏ: cửa hang, nhũ đá (giỏ hang); ngọn núi, quả đồi (giỏ đất cao); dòng sông, biển (giỏ nước).
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; chốt sau `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `explore_big_cave` lòng hang | ô Học, giỏ "Cave" | 2 |
  | `nui-va-doi/explore_cool` biển mây | w2, giỏ "High land" | 2 |
  | `song-va-ho/explore_lake` hồ lặng | giỏ "Water" | 1 |
  | `explore_cave` cửa hang | ô Học, thẻ, q1, q5, q6, từ `cave` | sáu (từ trước, không do giỏ; SK-077) |
  | `tray_mountain` đỉnh núi | thẻ, q3, q4 | 3 |
  | `tray_hill` quả đồi | thẻ, q1, w3 | 3 |
  | `song-va-ho/explore_river` sông | thẻ, q1 | 2 |
  | `tray_sea` biển | thẻ | 1 |
  | `q5_tunnel` đường hầm (trước `tray_tunnel`) | q5 | 1 (trước hai) |
- **Màu:** Học: Cave `nau_dat`, Dark and cool `cham`, Stalactites `vang_hoe`, Huge caves `gi_dong`. Giỏ: Hang `gi_dong`, Đất cao `nau_dat`, Nơi có nước `cham` (nhóm Do người làm ra `do_son` đã bỏ).

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (cave, rock). Chơi `sort_into_groups` (SK-071 bước 2): ba giỏ (`tray_caves`, `tray_high`, `tray_water`, theo thứ tự mở), sáu thẻ, không món bẫy. Khởi động `true_false` (w1 Đúng, w2 Sai), `single_choice` (w3, hai lựa chọn). Quiz `single_choice` (q1 ba lựa chọn; q3, q5 hai lựa chọn), `true_false` (q2 Đúng, q6 Sai), `order_sequence` (q4, ba thẻ). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`caves_are_small`). Không có `labels` ở câu `true_false`.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Cave" mở; chạm Ngọn núi → thẻ về kệ, đọc `feedback` ("Look at its pointy top in the sky."); chạm Cửa hang, Nhũ đá → giỏ đóng, giỏ "High land" mở; chạm Biển → thẻ về kệ, đọc `feedback` ("Look! Could a boat sail here?"); chạm Ngọn núi, Quả đồi → giỏ đóng, giỏ "Water" mở; chạm Dòng sông, Biển → `done` và mũi tên sang Quiz. Bài ba giỏ, sáu thẻ: dùng được để kiểm iPad.
- **Khoá ảnh đổi chỗ:** `tray_tunnel` → `q5_tunnel` (bài này).
- **Khởi động:** w1 → `nui-song-va-bien/bai-bien-dao-va-vinh`, w2 → `nui-song-va-bien/nui-va-doi`, w3 → `nui-song-va-bien/dong-bang-va-ruong-lua` (ba bài có id sẵn).
- **Thẻ thưởng:** `son_doong_card` (dự phòng `phong_nha_card`, rồi `stalactite_card`), bộ `landforms`, `rarity: rare`.
- **Từ EN có thể ngoài Starters/Movers:** cave, rock, stalactite, stalactites, damp, drips, hall, huge, tunnel, dug, Phong Nha, Son Doong, jungle. Nghe thử giọng EN đọc "Phong Nha", "Son Doong", "stalactites"; giọng VI đọc "Sơn Đoòng", "nhũ đá", "gồ ghề", "nhỏ giọt".
