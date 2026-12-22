---
id: 197e5e88-5b0d-4823-9040-fcabf480d73f
topic: nui-song-va-bien
slug: nui-va-doi
order: 2
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Mountains and hills
vi: Núi và đồi
> Giữ đúng tên ở `content/syllabus.json` (key `new-mountains-rivers-and-seas`, bài số hai). `id` là `lesson_id` của danh mục.

## Mục tiêu
en: I can tell mountains and hills apart.
vi: Em phân biệt được núi và đồi.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ngày 19/11/2026, ticket SK-058; rà lại theo rubric K1–K16 ngưỡng Explorer ở lô SK-163 (11/12/2026, vòng 1, Y). Mọi dòng `id:` khác để trống.
> Ý của SK-058: núi cao, dốc; đồi thấp, tròn; Phan Xi Păng là núi cao nhất Việt Nam. Thêm ý "trên núi cao thì mát" để sửa `mountain_top_warmer` (ô Cool up high, câu q5, q6). Không dạy vì sao có núi, vì sao lên cao thì lạnh (Discoverer #10, Scientist #3); không núi lửa.

## Ý chính
1.en: Mountains are very high and steep.
1.vi: Núi rất cao và dốc.
2.en: Hills are lower and rounder than mountains.
2.vi: Đồi thấp hơn và tròn hơn núi.
3.en: High on a mountain, the air is cool.
3.vi: Lên cao trên núi, không khí mát.
> K1–K16 (SK-163, 11/12): K1 Đ (ô đầu có `> K1, K3:`) · K2 Đ · K3 Đ ("steep" thấy trong ảnh `tray_mountain`) · K4 Đ (ý "mát" bé không thấy; nối w2 "warm coat" vừa ôn, ghi ở ô Cool up high) · K5 Đ (trục; ô Mountain, Hill, Fansipan, Cool up high) · K6 Đ · K7 soát ở tester · K8, K9 Đ (ý ≤ 8 từ; "steep" là chữ thường Explorer theo pm 11/12) · K10 Đ (có dòng `> dựa trên ô`; "even in summer" ở q5: mùa hè đã học ở #5) · K11 Đ · K12 Đ (hint q4 đổi, không nói vị trí) · K13 Đ (q2 `explanation_correct` đổi, không chép câu ô) · K14 ≤ 1 (Fansipan nếu máy tính tên riêng; "peak" đã bỏ khỏi chữ bé nghe, "steep" chữ thường) · K15 Đ · K16 Đ. G5: ô Fansipan (Việt Nam) đứng cạnh ô Mountain, ô Hill chung thế giới.
> version giữ 1 (SK-163): chỉ đổi lời (bỏ "peak" ở ví dụ và nhãn thẻ, gợi ý q4, `explanation_correct` q2); câu hỏi, lựa chọn, đáp án giữ.
> K8: "cool" ở ý 3 là tính từ mô tả điều bé cảm thấy (như "warm" ở bài ôn), không đặt tên khái niệm. Phiên chính nhận miễn `rubric_key_point_name` (SK-163, 11/12).
> Từ cụ thể tới trừu tượng: hình dáng núi, rồi so với đồi, rồi điều cảm thấy khi lên cao.
> Ghép với ô Học (`KeyPointPictures.match`): ý 1 → Mountain (ba từ chung), ý 2 → Hill (bốn), ý 3 → Cool up high (bốn). Ô Fansipan không ghép.

## Khởi động

> Hai câu: w1 ôn bài trước (hình vẽ toàn cảnh); w2 ôn *Thời tiết và các mùa* bài 1 (trời lạnh mặc áo khoác ấm), làm nền cho ô Cool up high (ví dụ "bring a warm coat") và lời khen câu q5.

### w1
id: b094998e-f8d6-4137-9f8f-bea3658290bc
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: nui-song-va-bien/dat-lien-va-bien
> ôn bài nui-song-va-bien/dat-lien-va-bien, ô From up high (câu chính "From a plane, we see land and sea.").
prompt.en: From a plane, we see land and sea.
prompt.vi: Từ máy bay, mình thấy đất liền và biển.
image.brief: Dùng lại hình `q6` ở bài `nui-song-va-bien/dat-lien-va-bien`.
image.alt.en: Land and sea seen from up high
image.alt.vi: Đất liền và biển nhìn từ trên cao
answer: true
hint.en: Think of looking down from up high.
hint.vi: Em nghĩ tới lúc nhìn xuống từ trên cao nhé.
explanation_correct.en: Yes! The sea looks wide and blue.
explanation_correct.vi: Đúng rồi! Biển trông rộng và xanh.
explanation_wrong.en: This is true. We see land and sea.
explanation_wrong.vi: Câu này đúng. Mình thấy cả đất liền và biển.
feedback_false.en: This picture shows land and sea.
feedback_false.vi: Hình này có cả đất liền và biển.
> Ôn câu chính ô From up high bài 1. Hình vẽ toàn cảnh, bản khung 4:3 `q6` của bài 1 (designer 19/11; cùng bản vẽ với `explore_above`). Câu `true_false`, một hình, không trộn loại hình.

### w2
id: af789d9f-151c-4606-a78d-2e19202c6139
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: thoi-tiet-va-cac-mua/thoi-tiet-hom-nay
> ôn bài thoi-tiet-va-cac-mua/thoi-tiet-hom-nay, ô Cold (câu chính "On cold days, we wear a warm coat.").
prompt.en: What do we wear on cold days?
prompt.vi: Trời lạnh, mình mặc gì?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of a chilly, windy morning.
hint.vi: Em nghĩ tới một buổi sáng gió lạnh nhé.
explanation_correct.en: Yes! A thick coat keeps you warm.
explanation_correct.vi: Đúng rồi! Áo khoác dày giữ ấm cho em.
explanation_wrong.en: The answer is the warm coat. It is thick.
explanation_wrong.vi: Đáp án là áo khoác ấm. Áo khoác dày.
> Ôn câu chính ô Cold của #5 bài 1 ("On cold days, we wear a warm coat."). Câu mới, khác q1 "What do we wear on rainy days?" của bài đó. `alt` đáp án ("A warm coat on a hanger") không có chữ của câu hỏi.

#### option w2_coat
correct: true
label.en: warm coat
label.vi: áo khoác ấm
image.brief: Dùng lại hình `explore_cold` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): winter coat hanger
image.alt.en: A warm coat on a hanger
image.alt.vi: Chiếc áo khoác ấm trên móc

#### option w2_tshirt
correct: false
feedback.en: A T-shirt is thin, for hot days.
feedback.vi: Áo cộc tay mỏng, mặc ngày nóng.
label.en: T-shirt
label.vi: áo cộc tay
image.brief: Dùng lại hình `tray_tshirt` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): plain t-shirt
image.alt.en: A short-sleeved T-shirt
image.alt.vi: Chiếc áo cộc tay

## Học

> Câu hỏi trục: How is a mountain different from a hill? · Núi khác đồi ở chỗ nào?
> Bốn ô: núi, đồi (so hình dáng), một ngọn núi Việt Nam (Phan Xi Păng), rồi điều cảm thấy khi lên cao (mát). Lượt sửa 19/11 (tester n2): "mát lạnh" đổi thành "mát" ở sáu chỗ, khớp "cool" và câu `correction` "mát hơn".
> SK-070 lô 4 (27/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Câu q5 (DOK 2, "Where is it cool even in summer?") trước dựa vào ví dụ ba ô Cool up high ("even in summer, it feels cool"); nay dựa vào câu chính ô đó ("High on a mountain, the air is cool.") và ảnh biển mây, nên bé phải áp câu chính sang mùa hè (đúng DOK 2). Câu q3 dựa vào câu chính ô Fansipan; ý "gần Sa Pa" chỉ nghe ở `explanation_correct`. Câu q4 dựa vào câu chính ô Mountain, Hill. Từ `peak`, `steep` (word_list chỉ có mountain, hill): "peak" thôi được đọc ở Học, vẫn có ở thẻ từ. Lời khen q5 ("The wind up there feels chilly.") không cần ví dụ "bring a warm coat". Không `fact` nào nói "trên núi mát hơn" hay "không gần Mặt Trời" (q6 `mountain_top_warmer`, Quyết định 26). Bảng hệ quả ở SK-070 mục "Content-editor lô 4".
> Chữ cần dạy trước khi hỏi (trước SK-070): "steep" (q1) ở ô Mountain (SK-163: bỏ "peak"); "low", "round" (q1, q2) ở ô Hill; "tallest mountain in Vietnam" (q3) ở ô Fansipan; "even in summer, it feels cool" (q5) ở ô Cool up high.
> **Tên nơi** (SK-058 khuyến nghị 6): ô Fansipan cần ảnh đúng đỉnh Phan Xi Păng, giấy phép hợp lệ. Thiếu ảnh thì dùng câu dự phòng ở dòng `>` dưới ô (cùng ảnh núi cao chung), đồng thời đổi câu q3, món `tray_fansipan`, thẻ thưởng như ghi ở từng chỗ.

### explore
id: 1e020c4e-6886-44a6-80ae-6dcd85d4e4bc
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_mountain
label.en: Mountain
label.vi: Núi
color: nau_dat
sentence.en: Mountains are very high, with steep sides.
sentence.vi: Núi rất cao, sườn núi dốc đứng.
> K1, K3: `tray_mountain` (đỉnh núi đá trong mây) cho thấy sườn dốc đứng; câu chính nói "steep sides" ngay khi ảnh hiện, tên ô "Mountain" là tên thấy được của vật trong ảnh.
fact.en: Mountain goats can stand on very steep rocks.
fact.vi: Dê núi đứng vững được trên vách đá rất dốc.
> Đã kiểm E2 (nguồn đã dẫn) Dê núi (*Oreamnos americanus*) leo, đứng được trên vách đá rất dốc nhờ móng có đệm bám. Nguồn (đã mở 27/11): National Park Service, "Mountain Goats", https://www.nps.gov/articles/mountain-goats.htm ("Exceptional climbers, mountain goats are often seen on steep, rocky cliffs." · "…allows the goats to grip the rocky ledges and cliffs they inhabit."); Animal Diversity Web (University of Michigan Museum of Zoology), "Oreamnos americanus", https://animaldiversity.org/accounts/Oreamnos_americanus/ ("Mountain goats prefer steep, rocky areas with cliffs or bluffs in alpine or sub-alpine regions."). Link NPS Glacier cũ trả 404. Khớp, không đổi câu.
> Luật 7: ảnh ô là đỉnh núi đá trong mây, không có dê (một ô duy nhất của bài nói con vật ngoài ảnh, Quyết định 40). Câu nói ý tên ô (núi dốc) bằng một việc con vật làm được; dùng lại từ `steep` của bài. Không chép ví dụ hai ("steep sides are hard to climb": chung một chữ "steep"). Không chữ "highest", "cool", "hot", "summer" của câu q4, q5, q6 (DOK 2). Không nói người leo vách (luật An toàn của chủ đề). Câu chính bảy từ, `fact` tám từ (chữ in mười lăm). Từ ngoài: "goats" (?).
image.brief: Dùng lại hình `tray_mountain` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): steep mountain peak clouds
image.alt.en: A tall, steep mountain
image.alt.vi: Ngọn núi cao, sườn dốc đứng
examples.1.en: the top is very high up
examples.1.vi: chỗ trên cùng ở rất cao
examples.2.en: steep sides are hard to climb
examples.2.vi: sườn dốc rất khó leo
examples.3.en: the north has many mountains
examples.3.vi: miền Bắc có nhiều núi
> Ví dụ hai dạy trước từ `steep`. (SK-163: từ `peak` đã bỏ khỏi chữ bé nghe, ví dụ một chỉ là lời chung "the top is very high up".)
> [CẦN KIỂM] Miền Bắc Việt Nam có nhiều núi (vùng núi phía Bắc, Tây Bắc).

#### group explore_hill
label.en: Hill
label.vi: Đồi
color: gi_dong
sentence.en: Hills are lower and rounder than mountains.
sentence.vi: Đồi thấp hơn và tròn hơn núi.
fact.en: Grass roots hold the soil on hills.
fact.vi: Rễ cỏ giữ cho đất trên đồi khỏi trôi đi.
> SK-114 F5 (content-editor 01/12, nháp AI): `fact` cũ "Tea plants can grow into tall trees." · "Cây chè có thể mọc thành cây cao to." đổi sang một ý về đồi, bám ảnh đồi cỏ tròn (ảnh SK-111 C): bé thấy cỏ phủ kín sườn đồi trong ảnh. Câu EN bảy từ (chữ in với câu chính mười bốn từ); VI thêm "khỏi trôi đi" cho rõ việc rễ làm, không thêm ý. Không so đồi với núi (q2, q4), không chữ "cool", "summer", "high" (q5, q6). Từ ngoài Starters/Movers: "roots", "soil" (?); "soil" là từ `core` của *Cây quanh em* bài 1, bé có thể đã gặp. **Cần clip mới** `fact` EN và VI.
> [CẦN KIỂM] Rễ cỏ và cây phủ trên sườn dốc giữ đất, giảm xói mòn khi mưa (kiến thức phổ thông về chống xói mòn). **SK-114 vòng 2 (01/12): tìm nguồn nhưng không mở được trang nào** (phiên biên tập này không có công cụ mở web), nên **giữ cờ** (pm chốt điểm 8). Trang đề nghị người duyệt mở, theo thứ tự: (1) USDA Natural Resources Conservation Service, chuẩn thực hành "Critical Area Planting" (mã 342), trang chính https://www.nrcs.usda.gov/resources/guides-and-instructions/critical-area-planting-ac-342-conservation-practice-standard (trồng cỏ, cây phủ đất dốc để ổn định đất, giảm xói mòn); (2) FAO Soils Portal, mục chống xói mòn bằng lớp phủ thực vật, https://www.fao.org/soils-portal/soil-degradation-restoration/en/; (3) National Geographic Education, bài "Erosion", https://education.nationalgeographic.org/resource/erosion/ (biên tập nhớ bài có ý rễ cây giữ đất, chưa đối chiếu câu chữ). Đường dẫn ghi theo trí nhớ, có thể đã đổi; người duyệt chép câu trích khi mở được. Câu đạt nếu nguồn nói cỏ hay lớp cây phủ (rễ) giữ đất trên đất dốc; nếu nguồn chỉ nói "cây che phủ" chung, câu vẫn đúng với cỏ. Không mở được nguồn nào thì câu thay không cần nguồn chuyên môn: "Green grass covers these round hills." · "Cỏ xanh phủ kín những quả đồi tròn này." (tả đúng ảnh ô, không nói chung mọi quả đồi; cần clip mới).
> *(Lịch sử)* Đã kiểm SK-111 (WSU Extension, FAO EcoCrop) Cây chè trồng trên đồi được cắt tỉa thấp cho dễ hái; để mọc tự nhiên thì cây chè thành cây gỗ cao nhiều mét. Nguồn (đã mở 27/11): Washington State University, Vegetable Research and Extension, "Tea plant care and maintenance", https://vegetables.wsu.edu/tea-plant-care-and-maintenance/ ("Tea plants naturally grow as a tree with a main leader stem, and if not pruned, the plants can grow 20 to 40 feet tall."); FAO EcoCrop, "Camellia sinensis", https://ecocrop.apps.fao.org/ecocrop/srv/en/cropView?id=599 ("Tea is a woody shrub … under natural conditions reaching a height of 5-15 m." · "In cultivation it is usually trimmed to 1-2 m tall."). Thêm: Penn State University, PlantVillage, "Tea", https://plantvillage.psu.edu/topics/tea/infos ("Tea tree can reach up to 15 m (49 ft) in height…"). WSU mở bằng trình duyệt (máy bị chặn), Britannica 403. Khớp điều kiện nguồn nhánh chính của Quyết định 50 (nguồn nói cây chè để tự nhiên cao nhiều mét), nên không dùng câu thay "Tea plants are cut short for picking." (cũng đỡ đủ: WSU "plucking table", FAO "trimmed to 1-2 m").
> Đổi 27/11 (PM, Quyết định 50): bản trước "Tea bushes can grow into tall trees." · VI không đổi. "Tea bushes" thành "Tea plants" để bớt từ ngoài "bushes". Luật 7: ảnh ô từ SK-111 C (01/12) là nhiều quả đồi cỏ tròn nối nhau, có sương mỏng (thay ảnh đồi chè 19/11); ảnh không thấy chè. Câu nói điều ảnh không thấy (chè để mọc thành cây), không trái ảnh, nhưng không còn chỗ bám vào ảnh: content-editor giữ câu ở SK-111 (đổi `fact` là soạn câu mới, phải sinh lại clip), đề xuất PM xếp lượt sau đổi sang một ý về đồi (xem ticket SK-111). Ý chè trên đồi (ví dụ một "tea grows on green hills") nay nằm ở `fact` ô High land bài 1; câu này khác ý (chè thành cây), PM giữ cả hai (Quyết định 50). Không so đồi với núi (câu q2 "Hills are taller than mountains.", câu q4 xếp cao thấp); chữ "tall" nói về cây. Câu chính bảy từ, `fact` bảy từ (chữ in mười bốn). Từ ngoài: "tea" (?); "plants", "tall", "trees" trong Starters/Movers.
image.brief: Dùng lại hình `tray_hill` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): round green hill
image.alt.en: A low, round, green slope
image.alt.vi: Sườn đất thấp, tròn, xanh mướt
examples.1.en: tea grows on green hills
examples.1.vi: chè mọc trên những quả đồi xanh
examples.2.en: you can walk up a hill
examples.2.vi: em có thể đi bộ lên đồi
examples.3.en: kites fly high on hilltops
examples.3.vi: diều bay cao trên đỉnh đồi
> [CẦN KIỂM] Chè trồng nhiều trên đồi (Mộc Châu, Thái Nguyên).

#### group explore_fansipan
label.en: Fansipan
label.vi: Phan Xi Păng
color: vang_hoe
sentence.en: Fansipan is the tallest mountain in Vietnam.
sentence.vi: Phan Xi Păng là ngọn núi cao nhất Việt Nam.
fact.en: Fansipan stands in a long row of mountains.
fact.vi: Phan Xi Păng nằm giữa một dãy núi dài.
> Đã kiểm SK-111 (KBA Partnership, NBCA) Phan Xi Păng là đỉnh cao nhất của dãy Hoàng Liên Sơn, một dãy núi dài. Nguồn (đã mở 27/11): Key Biodiversity Areas Partnership, site factsheet "Fan Si Pan", https://www.keybiodiversityareas.org/site/factsheet/12060 ("The Nature Reserve is located in the Hoang Lien mountains, which are an extension of the Ailao Shan mountains in China," · "includes Vietnam's highest peak, Mount Fan Si Pan (3,143 m)."); Cục Bảo tồn thiên nhiên và Đa dạng sinh học (NBCA), "Vườn quốc gia Hoàng Liên, Lào Cai", https://en.nbca.gov.vn/vuon-quoc-gia-hoang-lien-lao-cai/ ("many peaks are over 2,000m high" · "the highest is Fansipan peak at 3,143 m high."). Thêm (báo): Tuổi Trẻ News, https://news.tuoitre.vn/what-is-vietnams-highest-mountain-10369761.htm ("Fansipan is the focal point of the 280km Hoang Lien Son mountain range."). Độ dài dãy khác nhau giữa các nguồn (khoảng một trăm tám mươi tới hai trăm tám mươi cây số); câu không nêu số. Britannica 403, ASEAN Centre for Biodiversity 404. Khớp, không đổi câu.
> Khớp ảnh ("Der Fansipan": dãy núi nhiều lớp mờ sương). Không thêm tên nơi mới (G5: không nói tên dãy). Không chép ví dụ ("near Sa Pa", "clouds often cover the top", "it is cold up there"). Không nói tuyết (`fact` thẻ `fansipan_card`), không nói lạnh, mát (q5, q6). Câu dự phòng khi bỏ tên nơi: "Tall mountains often stand in long rows." (bảy từ) · "Núi cao thường đứng thành dãy dài." Câu chính bảy từ, `fact` tám từ (chữ in mười lăm). Từ ngoài: "row" (?).
image.brief: [ảnh] **Cần ảnh đúng đỉnh Phan Xi Păng (Fansipan), giấy phép hợp lệ (CC0, PD, PDM, CC BY); thiếu thì bỏ tên** (dùng ảnh dãy núi cao chung và câu dự phòng). Ảnh đã chọn (designer 19/11): "Der Fansipan", chụp từ Sa Pa, CC0 — dãy núi cao nhiều lớp mờ sương dưới trời xanh, không mây trắng quanh đỉnh, vài công trình rất nhỏ, mờ trên đỉnh (không đọc ra); trang gốc ghi rõ là Fansipan; không cột mốc tam giác có chữ trên đỉnh, không cáp treo, không chùa, tượng, công trình; không người nhìn rõ mặt; không chữ, không tuyết dày kiểu núi ôn đới. Ảnh ngang có khoảng trống (khung vuông ở Học, kệ Chơi, thẻ thưởng; khung 4:3 câu q3). Từ khoá tìm ảnh (EN): Fansipan mountain; Fansipan mountain clouds; Hoang Lien Son range
image.alt.en: Fansipan, tall, with clouds
image.alt.vi: Phan Xi Păng cao vút, có mây
examples.1.en: near Sa Pa, in the north
examples.1.vi: ở gần Sa Pa, miền Bắc
examples.2.en: clouds often cover the top
examples.2.vi: mây thường phủ kín đỉnh núi
examples.3.en: it is cold up there
examples.3.vi: trên đó trời lạnh
> Hình gốc của bài (kệ Chơi `tray_fansipan`, câu q3, thẻ `fansipan_card`; từ `cool` dùng `explore_cool`).
> **Câu dự phòng khi thiếu ảnh đúng nơi** (ảnh núi cao chung giữa mây): `label` "Tall mountains" · "Núi cao"; `sentence` "Some mountains reach above the clouds." · "Có ngọn núi cao vượt lên trên mây."; ví dụ một "the tallest ones are in the north" · "núi cao nhất ở miền Bắc"; ví dụ hai, ba giữ; `alt` "A peak above the clouds" · "Đỉnh núi vượt lên trên mây". Ghép ý chính không đổi (đã tính). Ghi tên nơi bị bỏ ở `_topic.md`.
> [CẦN KIỂM] Phan Xi Păng là núi cao nhất Việt Nam (khoảng ba nghìn một trăm bốn mươi ba mét; bài không nói số), thuộc dãy Hoàng Liên Sơn, gần Sa Pa; mây thường phủ đỉnh. Nghe thử EN "Fansipan", VI "Phan Xi Păng".

#### group explore_cool
label.en: Cool up high
label.vi: Trên cao trời mát
color: cham
sentence.en: High on a mountain, the air is cool.
sentence.vi: Lên cao trên núi, không khí mát.
> K4: ý "mát" bé không thấy trong hình; nối thứ bé vừa ôn ở w2 (trời lạnh thì mặc áo ấm), và ảnh mây dưới đỉnh cho bé thấy "ở rất cao". So sánh mới không thêm, không cần `[CẦN KIỂM]`.
fact.en: Some mountain tops are above the clouds.
fact.vi: Có những đỉnh núi cao hơn cả mây.
> Đã kiểm SK-111 (NASA Earth Observatory, MWIS) Có lúc mây thấp nằm dưới, đỉnh núi nhô lên trên lớp mây (nghịch nhiệt, cloud inversion). Nguồn (đã mở 27/11): NASA Earth Observatory, "Cloudy cloak over the Northwest", https://science.nasa.gov/earth/earth-observatory/cloudy-cloak-over-the-northwest/ ("taller portions of the Olympic Mountains in Washington and the Oregon Coast Range appeared island-like, protruding above the cloud layer"; sửa 27/11 theo tester lô 4 Nên sửa 3: chuỗi trích cũ "Parts of the Olympic Mountains and Oregon Coast Range are visible above the clouds." không có trên trang); Mountain Weather Information Service (Anh), "Wonder of inversions", https://mwis.org.uk/blog/post/wonder-of-inversions ("placing the mountain tops above banks of low level cloud or fog"; bài blog ký tên Garry Nicholson, 15/8/2020). Met Office "cloud inversion" trả 404 ở cả hai địa chỉ; Mount Washington Observatory chặn máy (Cloudflare), không vượt. Câu mô tả, khớp.
> Đổi 27/11 (PM, Quyết định 51): bản trước "People call this a sea of clouds." · "Người ta gọi cảnh này là biển mây." là tên gọi một cảnh, không phải sự thật; chữ "sea" là từ `core` bài 1 (nước mặn), bé dễ hiểu thành "biển trên trời". Câu mới nói điều thấy trong ảnh (ảnh 19/11: một đỉnh tối nhô giữa biển mây; ảnh SK-111 C, 01/12: các đỉnh núi tối nhô lên khỏi biển mây, câu vẫn khớp). Mang ý ví dụ hai ("clouds float below you"), được phép theo Quyết định 51; chung một chữ "clouds", không chung ba chữ liền. Không "sea", "lie", "cool", "cold", "warm", "hot", "summer", "Sun" (q5; q6 `mountain_top_warmer`, Quyết định 26); không nói vì sao trên cao mát. Câu dự phòng ô Fansipan ("Some mountains reach above the clouds.") chưa bật (ảnh đúng nơi đã có, designer 19/11); nếu SK-058 bật câu đó thì viết lại câu ô này (Quyết định 51). Câu chính tám từ, `fact` bảy từ (chữ in mười lăm). Từ ngoài: không ("tops", "above" trong Starters/Movers, ước lượng).
image.brief: [ảnh] Biển mây trắng nằm dưới các đỉnh núi, chụp từ một đỉnh núi hay sườn núi cao lúc sáng sớm, thấy vài đỉnh núi nhô lên khỏi mây; trời xanh nhạt; không người, không lều, không cột mốc, không chữ; không tuyết. Nơi chụp ở đâu cũng được (G5), `alt` không nêu tên nơi. Ảnh ngang có khoảng trống (khung vuông ở Học, thẻ hai lựa chọn 17:10 câu q5, khung 4:3 bài 6 w2). Từ khoá tìm ảnh (EN): sea of clouds mountains; clouds below mountain peaks; cloud sea sunrise mountain
image.alt.en: Clouds below the mountain tops
image.alt.vi: Mây trắng dưới các đỉnh núi
examples.1.en: bring a warm coat
examples.1.vi: mang theo áo ấm
examples.2.en: clouds float below you
examples.2.vi: mây trôi ngay dưới chân
examples.3.en: even in summer, it feels cool
examples.3.vi: mùa hè trên đó vẫn mát
> Ảnh đã chọn (designer SK-111 C, 01/12; thay ảnh 19/11 lệch tên tác giả): biển mây trắng dày, các đỉnh núi tối nhô lên khỏi mây, trời xanh nhạt ở xa (Wikimedia Commons, Graham Lewis, CC BY 2.0; không phải Việt Nam); không tuyết, không người. Khớp chữ (câu chính, `fact`, câu q5), `alt` giữ, không nêu tên nơi.
> Hình gốc của chủ đề (câu q5; bài 6 w2). Ô sửa `mountain_top_warmer`; ví dụ ba dạy trước câu q5, ví dụ một dạy trước lời khen câu q5.
> Không nói vì sao lên cao thì mát (ngoài phạm vi, Discoverer). Không nói số độ.
> [CẦN KIỂM] Không khí trên núi cao mát hơn đồng bằng, kể cả mùa hè (Sa Pa mùa hè mát).

### new_words
id: cfbd6102-4b9e-4cbc-8923-1dab6d1af188
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: mountain, hill

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): ba giỏ "Mountain" · "Núi" (đỉnh núi dốc, Phan Xi Păng), "Hill" · "Đồi" (đồi tròn), "Flat land" · "Đất bằng" (ruộng lúa). Bốn thẻ, hai, một, một. Thẻ sai không vào giỏ; xếp hết bốn thẻ là xong.
> **Lấy lại ý SK-072 làm mất** (bài thuộc danh sách lấy lại ý "đủ nhóm"): ba nhóm `required` thành ba giỏ; giỏ "Mountain" mở đầu, bé phải để quả đồi lại cho giỏ sau (mục tiêu "tell mountains and hills apart"; ý chính một, hai). Theo luật.
> **Bỏ nhóm `limit` "Made by people"** (đống rơm, toà nhà cao), theo SK-071 Quyết định 2: nguyên tắc N1 không là ý chính của bài này. Ý đó đã có ở bài 1 câu q3, q5 (toà nhà cao không phải đất cao); bài này không câu nào hỏi, không đề xuất câu mới (không là ý chính). Hai thẻ bỏ đều là "Dùng lại hình" (gốc ở bài 1, bài `chuoi-thuc-an/chuoi-thuc-an-la-gi`), không chỗ nào trỏ vào thẻ của bài này.
> Ảnh giỏ: ô Học Mountain, Hill là chính ảnh hai thẻ (đỉnh núi dốc, đồi tròn), ô Fansipan là ảnh thẻ Phan Xi Păng. Nên giỏ "Mountain" dùng ô Học Cool up high (biển mây dưới các đỉnh núi; ô Học, q5, giỏ: ba chỗ); giỏ "Hill" dùng thẻ cũ đồi cỏ (`tray_grass_hills`, khoá giữ vì bài 3 và từ `hill` trỏ tới; cùng ảnh, cùng crop); giỏ "Flat land" dùng đồng cỏ xavan (`noi-song-tren-trai-dat/dong-co-xavan` `explore_savanna`, như bài 1). Ảnh giỏ cùng loại địa hình với thẻ nhưng khác cảnh, khác dáng (tên giỏ chính là loại địa hình; như cò với sếu ở `noi-song-tren-trai-dat/04`): chỗ bé cần nghĩ là núi hay đồi.
> Thứ tự giỏ: "Mountain" trước (đỉnh nhọn, dốc, dễ thấy nhất), rồi "Hill", "Flat land" là giỏ cuối.
> Toàn ảnh chụp.

### tray
id: 61de1ad2-f0be-402e-a354-83f74814aa92
type: sort_into_groups
version: 1
prompt.en: Put each place in its basket.
prompt.vi: Em xếp mỗi nơi vào đúng giỏ nhé.
messages.start.en: Is it steep, round, or flat?
messages.start.vi: Chỗ này dốc đứng, tròn, hay bằng phẳng nhỉ?
messages.done.en: Great! Mountains are steep. Hills are round.
messages.done.vi: Tuyệt! Núi thì dốc. Đồi thì tròn.
> `prompt` sáu từ, `start` sáu từ, `done` bảy từ EN. `start` là cách nghĩ để xếp (ba hình dáng), không gọi tên giỏ. `done` nói lại ý chính một, hai, đúng với cả bộ thẻ. Lời `balanced`, `has_limited` cũ bỏ (khay SK-072).

#### group tray_mountains
label.en: Mountain
label.vi: Núi
color: nau_dat
image.brief: Dùng lại hình `explore_cool`. Từ khoá tìm ảnh (EN): sea of clouds mountains
image.alt.en: Clouds below the mountain tops
image.alt.vi: Mây trắng dưới các đỉnh núi
> Ảnh giỏ: nhiều đỉnh núi nhô trên biển mây, khác thẻ đỉnh núi dốc (một đỉnh đá, chụp từ dưới) và thẻ Phan Xi Păng (dãy núi mờ sương, trời xanh). Designer kiểm khung vuông: thấy rõ đỉnh núi, không chỉ mây.

#### group tray_grass_hills
label.en: Hill
label.vi: Đồi
color: gi_dong
image.brief: [ảnh] Một quả đồi tròn đứng riêng, phủ cỏ khô màu nâu mùa khô, chụp ngang từ xa, trời xanh, phía trước là ruộng phẳng; không có núi nhọn cao trong khung; không người, không nhà, không đường dây điện, không chữ. Khác hẳn thẻ `tray_hill` (nhiều quả đồi cỏ xanh nối nhau, có sương): khác màu, khác mùa, một quả đồi riêng. `alt` không nêu tên nơi. Từ khoá tìm ảnh (EN): Bohol hill dry grass; round hill dry season
image.alt.en: A round hill with dry brown grass
image.alt.vi: Quả đồi tròn phủ cỏ khô màu nâu
> Ảnh đã chọn (designer SK-114 F2, 01/12): "Bohol Hill, Philippines", Vyacheslav Argenberg, CC BY 4.0, Wikimedia Commons; một quả đồi tròn cỏ úa nâu, ruộng phẳng phía trước. Thay ảnh đồi cỏ xanh thoai thoải 19/11 (Unsplash) vì quá giống thẻ `tray_hill`. Chữ không nói nơi chụp, khớp.
> SK-114 vòng 2 (content-editor 01/12, nháp AI; pm chốt điểm 7): brief, `alt` đổi theo ảnh mới. `alt` là chữ VoiceOver, không sinh clip; nhãn giỏ "Hill" · "Đồi" giữ. Từ `hill` (bài này) và thẻ bẫy `tray_hill` bài 3 *Đồng bằng và ruộng lúa* **giữ ảnh đồi cỏ xanh cũ** (designer chép mục), nên brief hai chỗ đó không còn "Dùng lại hình `tray_grass_hills`" nữa. Tester xem trên máy: ruộng phẳng nửa dưới khung có làm bé đọc ảnh thành "Đất bằng" không (designer ghi chưa chắc).
> *(Lịch sử, trước SK-114 F2)* SK-071 bước 2 (29/11): thẻ cũ thành **ảnh giỏ "Hill"**, khoá `tray_grass_hills` và brief gốc giữ nguyên (bài `nui-song-va-bien/dong-bang-va-ruong-lua` và từ `hill` trỏ tới; Discoverer `sat-lo-dat-va-lu-quet` chép mục). Designer đổi mục ảnh từ thẻ sang giỏ, cùng ảnh, cùng crop. Khác thẻ đồi tròn bằng cảnh, không còn bằng loại cây: từ SK-111 C (01/12) thẻ `tray_hill` cũng là đồi cỏ tròn (nhiều đồi nối nhau, có sương; ảnh khác), không còn hàng chè. Cùng loại đồi với giỏ là đúng ý giỏ (tên giỏ là loại địa hình); designer xem lại hai ảnh đứng cạnh nhau có quá giống không.

#### group tray_flat
label.en: Flat land
label.vi: Đất bằng
color: vang_hoe
image.brief: Dùng lại hình `explore_savanna` ở bài `noi-song-tren-trai-dat/dong-co-xavan`. Từ khoá tìm ảnh (EN): savanna acacia tree
image.alt.en: A wide plain with a few trees
image.alt.vi: Đồng bằng rộng có vài cây
> Ảnh giỏ như bài 1 (đồng cỏ phẳng tới chân trời), khác thẻ ruộng lúa. Crop khung vuông sao cho đồi xa không nổi rõ.

#### item tray_mountain
label.en: Steep mountain
label.vi: Núi dốc
group: tray_mountains
image.brief: Dùng lại hình `tray_mountain` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): steep mountain peak clouds
image.alt.en: A tall, steep mountain
image.alt.vi: Ngọn núi cao, sườn dốc đứng
feedback.en: Look at its sharp, pointy top.
feedback.vi: Em nhìn cái đỉnh nhọn hoắt của nó nhé.

#### item tray_fansipan
label.en: Fansipan
label.vi: Phan Xi Păng
group: tray_mountains
image.brief: Dùng lại hình `explore_fansipan`. Từ khoá tìm ảnh (EN): Fansipan mountain
image.alt.en: Fansipan, tall, with clouds
image.alt.vi: Phan Xi Păng cao vút, có mây
feedback.en: Look how tall it is. Clouds are near.
feedback.vi: Em nhìn xem, núi cao vút. Mây ở ngay gần.
> Dự phòng khi thiếu ảnh đúng nơi: `label` "Tall mountains" · "Núi cao", `alt` theo ô Học.

#### item tray_hill
label.en: Round hill
label.vi: Đồi tròn
group: tray_grass_hills
image.brief: Dùng lại hình `tray_hill` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): round green hill
image.alt.en: A low, round, green slope
image.alt.vi: Sườn đất thấp, tròn, xanh mướt
feedback.en: Look! Is its top sharp or round?
feedback.vi: Em nhìn xem, đỉnh của nó nhọn hay tròn?
> Thẻ đồi tròn bị chạm sai khi giỏ "Mountain" mở: câu gợi bé so đỉnh (nhọn hay tròn), đúng chỗ khác nhau của núi và đồi. Câu có chữ "round" là một trong hai lựa chọn của câu hỏi, không phải tên giỏ "Hill" · "Đồi".

#### item tray_fields
label.en: Rice fields
label.vi: Ruộng lúa
group: tray_flat
image.brief: Dùng lại hình `q2_rice` ở bài `discoverer/khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): green rice paddy field Vietnam wide view
image.alt.en: A green rice field
image.alt.vi: Ruộng lúa xanh
feedback.en: Look! Is there any slope to climb?
feedback.vi: Em nhìn xem, có con dốc nào phải leo không?
> `feedback` bốn thẻ sáu tới bảy từ EN, chỉ chỗ cần nhìn (đỉnh, độ cao, con dốc), không chứa chữ của tên giỏ đúng ở EN lẫn VI ("mountain", "núi"; "hill", "đồi"; "flat", "bằng", "đất"). Hai thẻ núi thuộc giỏ đầu nên không bao giờ bị từ chối (vẫn cần `feedback`); đồi tròn bị chạm sai khi giỏ "Mountain" mở; ruộng lúa khi giỏ "Mountain" hay "Hill" mở. Câu ruộng lúa giống bài 1 (cùng ảnh, cùng ý).
> SK-071 bước 2 (29/11): bỏ hai thẻ bẫy `tray_straw` (đống rơm, dùng lại ảnh `chuoi-thuc-an/chuoi-thuc-an-la-gi`) và `tray_building` (toà nhà, dùng lại ảnh bài 1). Không chỗ nào trỏ hai khoá này của bài 2; designer bỏ hai mục `tray.tray_straw`, `tray.tray_building` trong `nui-va-doi.json`.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q2, q5; ba lựa chọn), `true_false` (q3 Đúng, q6 Sai), `order_sequence` (q4). SK-193 (22/12).
> Hình câu `single_choice` và `order_sequence` là hàng rào tre trung tính. Mọi lựa chọn, thẻ là ảnh chụp bé đã gặp ở Học hay kệ Chơi.

### q1
id: a9ccc7fe-9193-47b4-b453-542f7547c8b5
format: single_choice
version: 1
dok: 1
> dựa trên ô Mountain (câu chính "Mountains are very high, with steep sides.") và ô Hill (đồi thấp, tròn).
prompt.en: Which one is a mountain?
prompt.vi: Hình nào là ngọn núi?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look at how high each one goes.
hint.vi: Em nhìn xem mỗi nơi cao tới đâu nhé.
explanation_correct.en: Yes! Its steep sides go up high.
explanation_correct.vi: Đúng rồi! Sườn núi dốc, vươn lên rất cao.
explanation_wrong.en: The answer is the mountain. It is very high.
explanation_wrong.vi: Đáp án là ngọn núi. Núi rất cao.
> DOK 1: nhận ra núi (ô Mountain). `alt` đáp án không có chữ "mountain" · "núi".

#### option q1_hill
correct: false
feedback.en: A hill is low, with a round top.
feedback.vi: Quả đồi thấp, đỉnh tròn.
label.en: hill
label.vi: quả đồi
image.brief: Dùng lại hình `tray_hill` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): round green hill
image.alt.en: A low, round, green slope
image.alt.vi: Sườn đất thấp, tròn, xanh mướt

#### option q1_mountain
correct: true
label.en: mountain
label.vi: ngọn núi
image.brief: Dùng lại hình `tray_mountain` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): steep mountain peak clouds
image.alt.en: Tall land with a pointed top and steep sides
image.alt.vi: Khối đất cao, đỉnh nhọn, sườn dốc đứng

#### option q1_fields
correct: false
feedback.en: Rice fields lie on flat land.
feedback.vi: Ruộng lúa nằm trên đất bằng.
label.en: rice fields
label.vi: ruộng lúa
image.brief: Dùng lại hình `q2_rice` ở bài `discoverer/khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): green rice paddy field Vietnam wide view
image.alt.en: A green rice field
image.alt.vi: Ruộng lúa xanh

### q2
id: 80df5434-0e4c-4161-a9b8-fb415ca039b1
format: single_choice
version: 2
dok: 1
> dựa trên ô Hill (`fact` "Grass roots hold the soil on hills.").
prompt.en: Which plant part holds soil on hills?
prompt.vi: Phần nào của cây giữ đất trên đồi?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think what grows down into the ground.
hint.vi: Em nghĩ xem phần nào đâm xuống đất nhé.
explanation_correct.en: Yes! They grip the soil like fingers.
explanation_correct.vi: Đúng rồi! Rễ bám chặt đất như những ngón tay.
explanation_wrong.en: The answer is the roots. They grip soil.
explanation_wrong.vi: Đáp án là rễ cây. Rễ bám giữ đất.
> SK-193: câu Đúng/Sai cũ chép ý chính hai. Ảnh ba bộ phận cây dùng lại của *Cây quanh em*.

#### option q2_leaf
correct: false
feedback.en: A leaf stays up in the air.
feedback.vi: Chiếc lá ở trên cao, ngoài không khí.
label.en: leaf
label.vi: chiếc lá
image.brief: Dùng lại hình `q5_leaf` ở bài `cay-quanh-em/cay-co-hoa-re-than-la-hoa`. Từ khoá tìm ảnh (EN): green leaf close up
image.alt.en: A green leaf
image.alt.vi: Một chiếc lá xanh

#### option q2_roots
correct: true
label.en: roots
label.vi: rễ cây
image.brief: Dùng lại hình `q4_roots` ở bài `cay-quanh-em/cay-to-re-than-canh-la`. Từ khoá tìm ảnh (EN): big tree roots
image.alt.en: Big roots at the bottom of a tree
image.alt.vi: Những chiếc rễ lớn toả ra

#### option q2_flower
correct: false
feedback.en: A flower opens above the ground.
feedback.vi: Bông hoa nở ở phía trên mặt đất.
label.en: flower
label.vi: bông hoa
image.brief: Dùng lại hình `q4_hibiscus` ở bài `cay-quanh-em/hoa-nhieu-mau-nhieu-hinh`. Từ khoá tìm ảnh (EN): red hibiscus flower
image.alt.en: A red hibiscus
image.alt.vi: Bông dâm bụt đỏ

### q3
id: 69b797f5-933c-4336-978f-d372d8d14437
format: true_false
version: 2
dok: 1
> dựa trên ô Cool up high (`fact` "Some mountain tops are above the clouds.").
> SK-193 (22/12): đổi từ câu chép ô Fansipan sang câu Đúng mà bé nghĩ mây luôn ở cao nhất sẽ cãi. Các dòng `>` cũ phía dưới là lịch sử.
prompt.en: Some clouds sit below mountain tops.
prompt.vi: Có đám mây nằm thấp hơn đỉnh núi.
image.brief: Dùng lại hình `explore_cool`. Từ khoá tìm ảnh (EN): sea of clouds mountain tops
image.alt.en: Dark tops above a white blanket
image.alt.vi: Những đỉnh sẫm màu nhô lên trên biển mây trắng
answer: true
hint.en: Think how high a mountain goes.
hint.vi: Em nghĩ xem núi vươn cao tới đâu nhé.
explanation_correct.en: Yes! Very high tops stand above clouds.
explanation_correct.vi: Đúng rồi! Đỉnh núi rất cao nhô lên trên mây.
explanation_wrong.en: This is true. Some tops are above clouds.
explanation_wrong.vi: Câu này đúng. Có đỉnh núi cao hơn mây.
feedback_false.en: Very tall mountains poke up past clouds.
feedback_false.vi: Núi rất cao vươn lên quá những đám mây.
> version giữ 1 (SK-163 vòng 3): "Mist" → "Clouds" (chữ đã dạy); cần clip.
> DOK 1: nhớ lại câu chính ô Fansipan (bé kể được một nơi ở Việt Nam, mục tiêu SK-058). Gợi ý trỏ vào điều thấy trong hình (núi vươn rất cao), không gọi ô Học.
> Lượt sửa 19/11 theo ảnh thật (designer lệch 1: núi mờ sương, không có mây quanh đỉnh): `hint` cũ "Think of the clouds around its top." → "Look how high it rises."; `feedback_false` cũ "Its top often hides in the clouds." → "Mist covers its high, steep slopes.".
> **Câu dự phòng khi thiếu ảnh đúng nơi:** `prompt` "Some mountains reach above the clouds." · "Có ngọn núi cao vượt lên trên mây." (Đúng); `hint` giữ; `explanation_correct` "Yes! From up there, clouds look like a sea." · "Đúng rồi! Từ trên đó, mây trông như biển."; `explanation_wrong` "This is true. Some peaks rise above clouds." · "Câu này đúng. Có đỉnh núi cao hơn cả mây."; `feedback_false` giữ.
> [CẦN KIỂM] Phan Xi Păng là núi cao nhất Việt Nam, gần Sa Pa.

### q4
id: 14660684-400e-417c-9a48-20ff2ea558e2
format: order_sequence
version: 1
dok: 2
> dựa trên ô Mountain, ô Hill (núi cao hơn đồi) và ô Flat land ở bài 1 (đất bằng); ba hình đã gặp ở ô Học và kệ Chơi.
prompt.en: Start with the highest. Put them in order.
prompt.vi: Bắt đầu từ chỗ cao nhất. Em xếp theo thứ tự nhé.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
answer: q4_mountain, q4_hill, q4_fields
hint.en: Look at the tops of the three pictures.
hint.vi: Em nhìn phần trên cùng của ba hình nhé.
explanation_correct.en: Yes! Mountains are the highest of all.
explanation_correct.vi: Đúng rồi! Núi là cao nhất.
explanation_wrong.en: The order is mountain, hill, then flat land.
explanation_wrong.vi: Thứ tự là núi, đồi, rồi đất bằng.
> DOK 2: so độ cao ba loại đất (bài 1 ý chính hai, bài này ý chính một, hai). `prompt` nêu đầu cao; gợi ý chỉ nhắc đầu kia. Thẻ trong file không theo thứ tự đúng. Ba thẻ là ảnh chụp, khung vuông.

#### item q4_hill
label.en: hill
label.vi: đồi
image.brief: [ảnh] Ảnh thật khác `tray_hill`: một quả đồi cỏ xanh tròn, thấp, sườn thoai thoải, trời xanh, không người, không chữ ("Roadtrip", CC0). Từ khoá tìm ảnh (EN): round green hill
image.alt.en: A low, round, green slope
image.alt.vi: Sườn đất thấp, tròn, xanh mướt

#### item q4_fields
label.en: flat land
label.vi: đất bằng
image.brief: [ảnh] Ảnh thật khác `q2_rice`: ruộng lúa xanh phẳng rộng, không người, không chữ (CC BY 3.0). Từ khoá tìm ảnh (EN): green rice paddy field wide view
image.alt.en: A green rice field
image.alt.vi: Ruộng lúa xanh

#### item q4_mountain
label.en: mountain
label.vi: núi
image.brief: [ảnh] Ảnh thật khác `tray_mountain`: một ngọn núi cao, sườn dốc đứng (Cholatse, CC BY 4.0), không người, không chữ; `alt` không nói tuyết. Từ khoá tìm ảnh (EN): steep mountain peak
image.alt.en: A tall, steep mountain
image.alt.vi: Ngọn núi cao, sườn dốc đứng

### q5
id: 0fc15ab2-8e38-4952-97b3-0d6a2c5efe0d
format: single_choice
version: 2
dok: 2
> dựa trên ô Mountain (`fact` "Mountain goats can stand on very steep rocks.")
> SK-193 (22/12): tester vòng 1: câu "nơi nào mát" trả lời luôn câu q6.
prompt.en: A goat climbs steep rocks. Where is it?
prompt.vi: Dê leo trên vách đá dốc. Dê đang ở đâu?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for the steepest place.
hint.vi: Em tìm nơi dốc nhất nhé.
explanation_correct.en: Yes! Mountain sides can be very steep.
explanation_correct.vi: Đúng rồi! Sườn núi có chỗ rất dốc.
explanation_wrong.en: The answer is the mountain. Its sides are steep.
explanation_wrong.vi: Đáp án là ngọn núi. Sườn núi rất dốc.

#### option q5_cool
correct: true
label.en: mountain
label.vi: ngọn núi
image.brief: Dùng lại hình `tray_mountain` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): steep mountain peak
image.alt.en: A sharp peak in the mist
image.alt.vi: Đỉnh nhọn trong sương mù

#### option q5_fields
correct: false
feedback.en: These rice fields lie low and flat.
feedback.vi: Ruộng lúa này nằm thấp và bằng phẳng.
label.en: rice fields
label.vi: ruộng lúa
image.brief: Dùng lại hình `q2_rice` ở bài `discoverer/khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): green rice paddy field Vietnam wide view
image.alt.en: A green rice field
image.alt.vi: Ruộng lúa xanh

#### option q5_beach
correct: false
feedback.en: Beach sand is soft and low.
feedback.vi: Bãi cát thì mềm và thấp.
label.en: sandy beach
label.vi: bãi cát
image.brief: Dùng lại hình `q4_sandy` ở bài `nui-song-va-bien/bai-bien-dao-va-vinh`. Từ khoá tìm ảnh (EN): sandy beach palm trees Vietnam
image.alt.en: A long shore with palm trees
image.alt.vi: Bờ biển dài có hàng dừa

### q6
id: f529f83b-45c3-4c0a-a6d4-2cc2e4b41cad
format: true_false
version: 1
dok: 2
misconception: mountain_top_warmer
> dựa trên ô Cool up high (câu chính "High on a mountain, the air is cool.").
prompt.en: It is hotter on top of a mountain.
prompt.vi: Lên đỉnh núi thì trời nóng hơn.
image.brief: Dùng lại hình `explore_fansipan`. Từ khoá tìm ảnh (EN): Fansipan mountain
image.alt.en: A tall mountain in blue haze
image.alt.vi: Ngọn núi cao trong sương xanh
answer: false
hint.en: Think of clouds and wind up there.
hint.vi: Em nghĩ tới mây và gió trên cao nhé.
explanation_correct.en: High on a mountain, the air is cooler.
explanation_correct.vi: Lên cao trên núi, không khí mát hơn.
explanation_wrong.en: This is false. Mountain tops are cool.
explanation_wrong.vi: Câu này sai. Trên đỉnh núi trời mát.
feedback_true.en: People bring warm coats up mountains.
feedback_true.vi: Người ta mang áo ấm khi lên núi.
> Câu misconception (`mountain_top_warmer`), bằng hình, DOK 2: bé còn nghĩ "lên cao gần Mặt Trời nên nóng" sẽ chạm ngón cái lên. Câu chỉ kiểm một việc: trên núi cao nóng hơn hay mát hơn. Câu không nhắc Mặt Trời (không gợi lý do sai, không bảo bé nhìn Mặt Trời). Hình là đỉnh núi (vật bé phải nghĩ tới), không phải biển mây, để hình không làm bằng chứng thay cho việc nhớ.
> `explanation_correct` là đúng câu `correction` ở `_topic.md`. `feedback_true` (áo ấm) và gợi ý (mây, gió) không lặp ý.
> [CẦN KIỂM] Nhiệt độ không khí giảm khi lên cao.

## Từ vựng

### mountain
id: cabcdd9e-8fca-485f-b7df-98ab82c3af04
tier: core
term.en: mountain
term.vi: núi
example.en: Clouds cover the top of the mountain.
example.vi: Mây phủ kín đỉnh núi.
image.brief: Dùng lại hình `tray_mountain` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): steep mountain peak clouds
image.alt.en: A tall, steep mountain
image.alt.vi: Ngọn núi cao, sườn dốc đứng

### hill
id: e632c6f8-aa41-4360-befe-b270eadfffa4
tier: core
term.en: hill
term.vi: đồi
example.en: We fly kites on the hill.
example.vi: Chúng mình thả diều trên đồi.
image.brief: [ảnh] Vài quả đồi thấp phủ cỏ xanh, đỉnh tròn, sườn thoai thoải nối nhau, chụp ngang từ xa, trời xanh; không có núi nhọn cao trong khung; không người, không nhà lớn, không đường dây điện, không chữ. Ảnh đã chọn (designer 19/11, Unsplash): đồi cỏ xanh thoai thoải; designer giữ mục ảnh này cho từ `hill` khi giỏ `tray_grass_hills` đổi ảnh (SK-114 F2). Từ khoá tìm ảnh (EN): rolling grassy hills
image.alt.en: Soft, grassy slopes
image.alt.vi: Những quả đồi cỏ thoai thoải
> SK-114 vòng 2 (01/12): brief cũ "Dùng lại hình `tray_grass_hills`." không còn đúng (giỏ nay là đồi cỏ khô Bohol); brief chép mô tả ảnh cũ, là hình gốc của bài 3 *Đồng bằng và ruộng lúa* thẻ bẫy `tray_hill`. `alt` giữ, khớp ảnh cũ. Không đổi chữ bé nghe.

### steep
id: 6c3ead86-e477-426f-8452-bb158f30e574
tier: extra
term.en: steep
term.vi: dốc
example.en: This path is very steep.
example.vi: Con đường này rất dốc.
image.brief: Dùng lại hình `tray_mountain` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): steep mountain peak clouds
image.alt.en: A tall, steep mountain
image.alt.vi: Ngọn núi cao, sườn dốc đứng

### cool
id: 016cd3f8-463f-4c00-b365-888e011c7ca4
tier: extra
term.en: cool
term.vi: mát
example.en: It is cool on a mountain.
example.vi: Trên núi trời mát.
image.brief: Dùng lại hình `explore_cool`. Từ khoá tìm ảnh (EN): sea of clouds mountains
image.alt.en: Clouds below the mountain tops
image.alt.vi: Mây trắng dưới các đỉnh núi
> SK-163 (11/12): từ `peak` (id 44898efc-5f47-4568-9dda-242049dae7c7) bỏ khỏi chữ bé nghe theo quyết định pm 0.1 (không nạp `peak`, K14); thay bằng từ `cool` có hình ở ô Cool up high (ý chính 3). Khối `peak` bỏ có lý do này; khối `cool` mới, `id:` để trống.

## Thưởng

### fansipan_card
id: e81e6561-b64e-46a7-a412-42d508c458b9
set: landforms
rarity: common
name.en: Fansipan
name.vi: Núi Phan Xi Păng
tag.en: High in the clouds
tag.vi: Cao tít trong mây
fact.en: Sometimes, snow falls on its top.
fact.vi: Có năm, tuyết rơi trên đỉnh núi.
image.brief: Dùng lại hình `explore_fansipan`. Từ khoá tìm ảnh (EN): Fansipan mountain
image.alt.en: Fansipan, tall, with clouds
image.alt.vi: Phan Xi Păng cao vút, có mây
> Bộ `set: landforms`. Ý "tuyết" khớp với `winter_means_snow` của #5 bài 3 ("tuyết chỉ thỉnh thoảng có ở núi cao phía Bắc").
> **Thẻ dự phòng khi thiếu ảnh đúng nơi:** key `misty_peak_card`, `name` "Misty peak" · "Đỉnh núi mây mù", `tag` giữ, `fact` "Some mountain tops get frost." · "Có đỉnh núi phủ sương giá.", hình dùng lại ảnh núi cao chung của ô Học.
> [CẦN KIỂM] Một số năm có tuyết rơi, băng giá trên đỉnh Phan Xi Păng.

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q2, q3, q5, q6, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** toàn ảnh chụp thật (CC0, PD, PDM, CC BY có ghi công). Hình vẽ toàn cảnh của bài 1 (bản 4:3 `q6`) chỉ ở câu w1 (câu `true_false`, một hình).
- **Ảnh mới (ba):** `explore_fansipan` (đỉnh Phan Xi Păng, **cần ảnh đúng nơi**, mở trang gốc kiểm địa điểm và giấy phép; không cột mốc có chữ, không cáp treo, không chùa), `explore_cool` (biển mây dưới đỉnh núi), `tray_grass_hills` (đồi cỏ thoai thoải).
- **Thiếu ảnh Phan Xi Păng hợp lệ:** dùng ảnh núi cao chung giữa mây cho `explore_fansipan` (giữ key), đổi chữ theo các dòng "Câu dự phòng" (ô Học, món `tray_fansipan`, câu q3, từ `peak`, thẻ `misty_peak_card`), ghi vào mục "Tên nơi đã bỏ" ở `_topic.md`.
- **Dùng lại trong chủ đề (bài 1):** `tray_mountain`, `tray_hill`, `tray_building`, `q6` (hình vẽ toàn cảnh 4:3). *(SK-071 bước 2: `tray_building` không còn dùng ở bài này.)*
- **Dùng lại chủ đề khác:** `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha` `w1` (hàng rào tre); `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay` `explore_cold`, `tray_tshirt` (w2); Discoverer `khung-long/trai-dat-rat-lau-ve-truoc` `q2_rice` (ruộng lúa: kệ, q1, q4, q5; chép mục); `chuoi-thuc-an/chuoi-thuc-an-la-gi` `tray_straw` (kệ). *(SK-071 bước 2: `tray_straw` không còn dùng; thêm `noi-song-tren-trai-dat/dong-co-xavan` `explore_savanna` cho giỏ "Flat land".)*
- **Ảnh giỏ (SK-071 bước 2, 29/11), không ảnh mới:** giỏ "Mountain" `explore_cool` (ô Học bài này); giỏ "Hill" `tray_grass_hills` (thẻ cũ thành giỏ, cùng ảnh, cùng crop); giỏ "Flat land" `explore_savanna` (crop sao cho đồi xa không nổi). Mục ảnh: thêm `tray.tray_mountains` (`same_as` `explore.explore_cool`), `tray.tray_flat` (chép mục hay `same_as` `noi-song-tren-trai-dat/dong-co-xavan` `explore.explore_savanna`); `tray.tray_grass_hills` giữ, đổi từ thẻ sang giỏ. Bỏ `tray.tray_straw`, `tray.tray_building` (không chỗ nào trỏ). Thẻ cùng giỏ: đỉnh núi dốc, Phan Xi Păng (giỏ núi); đồi tròn (giỏ đồi); ruộng lúa (giỏ đất bằng).
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; chốt sau `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `explore_cool` biển mây | ô Học, giỏ "Mountain", q5 | 3 |
  | `tray_grass_hills` đồi cỏ khô (ảnh Bohol, SK-114 F2) | giỏ "Hill" | 1 |
  | đồi cỏ xanh thoai thoải (ảnh giỏ cũ, gốc nay ở từ `hill`) | từ `hill` | 1 |
  | `dong-co-xavan/explore_savanna` đồng cỏ | giỏ "Flat land" | 1 |
  | `tray_mountain` đỉnh núi | ô Học, thẻ, q1, q4, q6, từ `mountain`, `steep` | quá ba từ trước, không do giỏ (SK-077) |
  | `explore_fansipan` Phan Xi Păng | ô Học, thẻ, q3, thẻ thưởng | 4 (từ trước; SK-077) |
  | `tray_hill` đồi tròn | ô Học, thẻ, q1, q2, q4 | quá ba từ trước (SK-077) |
  | `q2_rice` ruộng lúa | thẻ, q1, q4, q5 | 4 (từ trước; SK-077) |
- **Núi khác đồi rõ bằng mắt** (luật Explorer số bảy): núi nhọn, dốc, đá; đồi thấp, tròn, phủ cỏ hay chè. Ba ảnh câu q4 phải thấy ngay cao, vừa, thấp.
- **Không:** núi lửa, thác, hẻm núi, tuyết dày kiểu núi ôn đới, người leo vách đá.
- **Màu:** Học: Mountain `nau_dat`, Hill `gi_dong`, Fansipan `vang_hoe`, Cool up high `cham`. Giỏ: Núi `nau_dat`, Đồi `gi_dong`, Đất bằng `vang_hoe` (nhóm Do người làm ra `do_son` đã bỏ).

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (mountain, hill). Chơi `sort_into_groups` (SK-071 bước 2): ba giỏ (`tray_mountains`, `tray_grass_hills`, `tray_flat`, theo thứ tự mở), bốn thẻ, không món bẫy. Khởi động `true_false` (w1 Đúng), `single_choice` (w2, hai lựa chọn). Quiz `single_choice` (q1 ba lựa chọn, q5 hai lựa chọn), `true_false` (q2 Sai, q3 Đúng, q6 Sai), `order_sequence` (q4, ba thẻ). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`mountain_top_warmer`). Không có `labels` ở câu `true_false`.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Mountain" mở; chạm Đồi tròn → thẻ về kệ, đọc `feedback` ("Look! Is its top sharp or round?"); chạm Đỉnh núi dốc, Phan Xi Păng → giỏ đóng, giỏ "Hill" mở; chạm Ruộng lúa → thẻ về kệ, đọc `feedback` ("Look! Is there any slope to climb?"); chạm Đồi tròn → giỏ đóng, giỏ "Flat land" mở; chạm Ruộng lúa → `done` và mũi tên sang Quiz.
- **Khoá giỏ `tray_grass_hills`** là khoá thẻ cũ; mục ảnh đổi từ thẻ sang giỏ (29/11). Từ SK-114 F2 (01/12) giỏ có ảnh mới (đồi cỏ khô); từ `hill` và thẻ bẫy bài 3 giữ ảnh đồi cỏ xanh cũ, không trỏ khoá này nữa.
- **Khởi động:** w1 → `nui-song-va-bien/dat-lien-va-bien` (id có sẵn ở frontmatter bài 1); w2 → `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay` (đã có id).
- **Thẻ thưởng:** `fansipan_card`, bộ `landforms`.
- **Từ EN có thể ngoài Starters/Movers:** steep, rounder, tallest, Fansipan, chilly, kites, hilltops, straw, grassy. Nghe thử giọng EN đọc "Fansipan", "Sa Pa"; giọng VI đọc "Phan Xi Păng", "thoai thoải", "dốc đứng".
