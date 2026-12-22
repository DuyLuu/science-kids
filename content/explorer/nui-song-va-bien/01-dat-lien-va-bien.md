---
id: 277cfc38-16b7-4ec1-879d-d06f77e79fb6
topic: nui-song-va-bien
slug: dat-lien-va-bien
order: 1
stage: opener
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Land and sea
vi: Đất liền và biển
> Giữ đúng tên ở `content/syllabus.json` (key `new-mountains-rivers-and-seas`, bài số một). `id` là `lesson_id` của danh mục.

## Mục tiêu
en: I can spot land and water from above.
vi: Em chỉ ra được đất liền và nước khi nhìn từ trên cao.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ngày 19/11/2026, ticket SK-058; rà lại theo rubric K1–K16 ngưỡng Explorer ở lô SK-163 (11/12/2026, vòng 1, Y). Mọi dòng `id:` khác để trống.
> Bài mở chủ đề: nhìn toàn cảnh từ trên cao, chia mặt đất thành đất cao, đất bằng và nơi có nước; giới thiệu năm bài sau (núi và đồi, đồng bằng, sông và hồ, bờ biển; hang ở bài 6). Sửa `land_all_flat` ở ô High land, Flat land và câu q6.
> Ranh giới với Discoverer #7 *Hệ Mặt Trời* (Trái Đất là quả cầu; Duy chốt 19/11): chỉ nhìn từ máy bay, flycam, đỉnh đồi; có hình vẽ giấy cắt minh hoạ đất liền và biển; không ảnh, hình Trái Đất từ vũ trụ, không quả cầu, không bản đồ.

## Ý chính
1.en: From up high, we see land and sea.
1.vi: Nhìn từ trên cao, mình thấy đất liền và biển.
2.en: Some land is high. Some land is flat.
2.vi: Có chỗ đất cao, có chỗ đất bằng phẳng.
3.en: Rivers and lakes are water on land.
3.vi: Sông và hồ là nước nằm trên đất liền.
> K1–K16 (SK-163, 11/12): K1 Đ (ô đầu là hình vẽ cảnh nhìn từ máy bay, câu chính không thuật ngữ mới) · K2 Đ · K3 Đ · K4 Đ (không ý trừu tượng) · K5 Đ (trục, ô xếp từ toàn cảnh tới đất cao, đất bằng, nước) · K6 Đ · K7 soát ở tester · K8, K9 Đ (ý mỗi câu ≤ 8 từ, không thuật ngữ; `kp_name` ở ý 2 chờ số máy: chữ "flat" là chữ thường nên không đổi chữ) · K10 Đ (có dòng `> dựa trên ô`; w1 đổi sang ô thật của E2) · K11 Đ · K12 Đ · K13 Đ (`q6` = correction theo thiết kế SK-047) · K14 2 (plain, cape thẻ thưởng) · K15 Đ · K16 Đ (thẻ `cape_card` có `[CẦN KIỂM]` số đếm).
> K8: "high" và "flat" ở ý 2 là tính từ mô tả (như "tall", "wide"), không đặt tên khái niệm; ý 2 chỉ nói đất có chỗ cao, chỗ bằng. Phiên chính nhận miễn `rubric_key_point_name` (SK-163, 11/12).
> Từ cụ thể tới trừu tượng: điều bé thấy khi nhìn xuống (đất, biển), rồi chia đất theo hình dạng (cao, bằng), rồi chia nước theo chỗ nằm (trên đất liền hay ngoài biển).
> Ghép với ô Học (`KeyPointPictures.match`): ý 1 → From up high (bốn từ chung), ý 2 → High land (hai từ, ô cùng thứ tự; Flat land cũng hai từ nhưng không hơn), ý 3 → Water on land (bốn từ). Ô Flat land không ghép.
> [CẦN KIỂM] "Sông và hồ là nước trên đất liền": đúng ở mức thấy; đầm phá, hồ nước mặn ven biển là ngoại lệ, bài không nói.

## Khởi động

> Hai câu, cả hai ôn *Những nơi sống trên Trái Đất* (#4) vì đây là bài đầu chủ đề: w1 ôn bài 5 (biển, mốc khoảng ba tuần), w2 ôn bài 2 (đất phủ băng, nối sang chữ "land" của bài này).

### w1
id: 8b46d83f-be2b-4f9e-9c4d-6e3ea7e3d4e4
format: true_false
version: 2
dok: 1
recall_from.kind: lesson
recall_from.lesson: noi-song-tren-trai-dat/bien-va-dai-duong
> ôn bài noi-song-tren-trai-dat/bien-va-dai-duong, ô Shallow water (câu chính "Near the beach, the water is shallow.").
prompt.en: Near the beach, the sea is shallow.
prompt.vi: Gần bãi biển, nước biển nông.
image.brief: Dùng lại hình `explore_beach` ở bài `noi-song-tren-trai-dat/bien-va-dai-duong` (cùng ảnh với `q3` của `goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien`). Từ khoá tìm ảnh (EN): empty beach blue sea
image.alt.en: A beach by the sea
image.alt.vi: Bãi biển vắng
answer: true
hint.en: Look at the sand under the water.
hint.vi: Em nhìn lớp cát dưới nước nhé.
explanation_correct.en: Yes! Sunlight reaches the sand.
explanation_correct.vi: Đúng rồi! Ánh nắng chiếu xuống tận lớp cát.
explanation_wrong.en: This is true. You can see the sand.
explanation_wrong.vi: Câu này đúng. Em nhìn thấy cát dưới nước.
feedback_false.en: The sand shows through the water.
feedback_false.vi: Em thấy cát ngay dưới mặt nước.
> SK-163 (11/12): câu cũ "Sea water tastes salty." ôn ý "biển mặn" của #4 bài 5, nhưng E2 đổi ý chính bài đó sang "Near the beach, the sea is shallow." và bỏ ô "mặn"; recall hỏng nên đổi câu sang ô còn sống (`explore_beach`). Điều được hỏi đổi nên `version` 1 → 2. Designer: mục chọn ảnh trỏ `same_as` `explore_beach` của `noi-song-tren-trai-dat/bien-va-dai-duong`, crop 4:3.

### w2
id: 9c5bb83a-f34c-44ce-8f10-cfc55e49a3ee
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: noi-song-tren-trai-dat/nam-cuc
> ôn bài noi-song-tren-trai-dat/nam-cuc, ô Icy land (câu chính "The Antarctic is icy land, far south."); ảnh `explore_land` đứng đúng ô đó.
prompt.en: The Antarctic is hot, sandy land.
prompt.vi: Nam Cực là vùng đất nóng, đầy cát.
image.brief: Dùng lại hình `explore_land` ở bài `noi-song-tren-trai-dat/nam-cuc`. Từ khoá tìm ảnh (EN): Transantarctic Mountains
image.alt.en: Snowy mountains on icy land
image.alt.vi: Núi tuyết trên vùng đất phủ băng
answer: false
hint.en: Look at the colour of the land.
hint.vi: Em nhìn màu của mặt đất nhé.
explanation_correct.en: The Antarctic is icy land, far south.
explanation_correct.vi: Nam Cực là vùng đất phủ băng, ở tận phía nam.
explanation_wrong.en: This is false. The Antarctic is icy.
explanation_wrong.vi: Câu này sai. Nam Cực phủ đầy băng.
feedback_true.en: Snow and ice cover these mountains.
feedback_true.vi: Băng tuyết phủ kín những ngọn núi này.
> Ôn ý chính một của #4 bài 2. Câu khẳng định, đáp án Sai; `explanation_correct` là đúng câu ý chính bài đó, đứng một mình. Ảnh có núi tuyết: nhắc trước chữ "land" và "mountains" của bài này.

## Học

> Câu hỏi trục: What do we see when we look down from up high? · Nhìn xuống từ trên cao, em thấy những gì?
> Bốn ô, từ toàn cảnh nhìn từ trên cao (hình vẽ) tới từng loại đất và nước (ảnh chụp). Ô From up high là hình vẽ giấy cắt duy nhất của ô Học (Duy chốt 19/11); ba ô kia là ảnh.
> SK-070 lô 4 (27/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Câu q4 (DOK 2, "Which picture has both land and sea?") dựa vào câu chính ô From up high ("we see land and sea") và hình toàn cảnh; ví dụ "the beach is where land meets sea" thôi được đọc, ý đó nay chỉ nghe ở `explanation_correct` sau khi chọn (bé vẫn suy được: hình có cát và nước). Câu q1, q3 dựa vào ảnh ô Flat land (ruộng lúa), câu chính ô High land và kệ Chơi (ngọn núi, quả đồi ở nhóm Đất cao; ruộng lúa ở nhóm Đất bằng). Gợi ý q3 "as flat as a table" là cách so, không cần bé đã nghe ví dụ. Không `fact` nào nói "đất có chỗ cao, chỗ bằng" (câu q6 `land_all_flat`, Quyết định 26) hay "toà nhà không phải đất" (q5). Bảng hệ quả ở SK-070 mục "Content-editor lô 4".
> Chữ cần dạy trước khi hỏi (trước SK-070): "beach is where land meets sea" (q4) ở ô From up high; "mountains are very high", "hills are lower and round" (q1, q3) ở ô High land; "rice fields on flat land" (q1, q3) ở ô Flat land; "a lake has land all around" (bài 2 trở đi) ở ô Water on land.

### explore
id: 32c2ce7b-0d27-45c9-9fdb-95a289118e79
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_above
label.en: From up high
label.vi: Nhìn từ trên cao
color: cham
sentence.en: From a plane, we see land and sea.
sentence.vi: Từ máy bay, mình thấy đất liền và biển.
> K1, K3: `explore_above` (hình giấy cắt) cho thấy đất liền và biển nhìn từ trên cao; câu chính nói đúng hai thứ đó, không có thuật ngữ mới.
fact.en: The sea looks blue from up high.
> SK-163 A2 (phiên chính, 11/12): rút `fact` từ tám còn bảy từ cho ô ≤ 15 từ (measure-explorer); VI giữ; chỉ đổi lời.
fact.vi: Nhìn từ trên cao, biển trông xanh.
> SK-163 (11/12, vòng 2, K2/K3): `fact` cũ "In a cup, sea water looks clear." bỏ vì khác ý ô và không thấy trong hình; nay là điều thấy trong hình giấy cắt (biển xanh nhìn từ trên cao). Các dòng `>` về cốc nước ngay dưới là lịch sử. `fact` sáu từ. Từ ngoài: không. Ô Học không có `version`; không câu Quiz dựa vào `fact` này.
> Đã kiểm E2 (nguồn đã dẫn) Nước biển nhìn rộng thì xanh, nhưng múc một ít vào cốc thì trông gần như không màu. Nguồn (đã mở 27/11): University of Illinois Physics, "Ask the Van", https://van.physics.illinois.edu/ask/listing/22358 ("A glass of water appears clear because the amount of water is too small for this effect to be noticeable"); University of Puerto Rico Mayagüez (S. Cruz-Pol), "Why is the ocean blue?", https://ece.uprm.edu/~pol/OceanBlue ("Although water appears clear in small quantities (like a glass of water)" · "the blue color becomes visible the more water we look through"). Thêm, đúng chữ "nước biển": UF/IFAS Extension Escambia County, https://blogs.ifas.ufl.edu/escambiaco/2017/06/30/seawater-its-a-blue-ocean ("and it is clear… like a glass of water."). USGS chặn máy bằng hộp xác minh; NOAA "Why is the ocean blue?" không nói ý cốc nước. Khớp, không đổi câu.
> Ý của tên ô và ảnh (biển xanh nhìn từ trên cao), thêm chi tiết bất ngờ; không chép ví dụ một ("the sea looks wide and blue": chung hai chữ "sea", "looks"). Không chữ "land", "both" của câu q4 (DOK 2), không nói đất cao, đất bằng (q6 `land_all_flat`). Câu chính tám từ, `fact` bảy từ (chữ in mười lăm). Từ ngoài Starters/Movers (ước lượng): "clear".
image.brief: [hình vẽ] Giấy cắt style E, không nét viền, màu từ design tokens: một vùng đất và biển nhìn chếch từ trên cao (như nhìn qua cửa sổ máy bay). Phía xa là dãy núi nhọn màu xanh đậm và vài quả đồi tròn xanh nhạt; ở giữa là đồng bằng phẳng chia ô ruộng xanh, một dòng sông uốn khúc chảy qua, một cái hồ nhỏ có bờ bao quanh, vài mái nhà nhỏ; phía trước là dải bãi cát vàng, rồi biển xanh chiếm khoảng một phần ba khung, có vài gợn sóng trắng và một hòn đảo nhỏ có cây. Đường chân trời thẳng, không cong; không thấy Trái Đất hình cầu, không vũ trụ, không quả địa cầu, không bản đồ, không la bàn; đường bờ biển là một đoạn cong đơn giản, không giống hình dạng bờ biển một nước nào; không người, không máy bay trong hình, không chữ. Ảnh ngang có khoảng trống (khung vuông ở Học, khung 4:3 câu q6, câu w1 bài 2).
image.alt.en: Land and sea seen from up high
image.alt.vi: Đất liền và biển nhìn từ trên cao
examples.1.en: the sea looks wide and blue
examples.1.vi: biển trông rộng và xanh
examples.2.en: the beach is where land meets sea
examples.2.vi: bãi biển là chỗ đất liền gặp biển
examples.3.en: we live on land
examples.3.vi: mình sống trên đất liền
> Hình gốc của cả chủ đề (câu q6, bài 2 w1). Hình vẽ toàn cảnh là chỗ Duy cho vẽ thêm (SK-058 khuyến nghị 1 sửa): một ảnh chụp thật khó có đủ núi, đồng bằng, sông, hồ, bãi cát, biển, đảo trong một khung. Hình cũng là "mục lục" của chủ đề: núi và đồi (bài 2), đồng bằng (bài 3), sông và hồ (bài 4), bãi biển và đảo (bài 5).
> Ví dụ hai dạy trước câu q4 (bãi cát giữa đất và biển).

#### group explore_high
label.en: High land
label.vi: Đất cao
color: nau_dat
sentence.en: Mountains and hills are high land.
sentence.vi: Núi và đồi là những chỗ đất cao.
fact.en: Tea for drinking often grows on hills.
fact.vi: Chè để pha nước uống thường được trồng trên đồi.
> Đã kiểm E2 (nguồn đã dẫn) Cây chè (*Camellia sinensis*) thường được trồng trên sườn đồi, vùng cao, nơi đất thoát nước tốt (Ấn Độ, Sri Lanka, Trung Quốc, Kenya…). Nguồn (đã mở 27/11): FAO EcoCrop, "Camellia sinensis", https://ecocrop.apps.fao.org/ecocrop/srv/en/cropView?id=599 ("Because most tea plants are grown on hillsides, erosion control is often necessary."); Penn State University, PlantVillage, "Tea", https://plantvillage.psu.edu/topics/tea/infos ("Plantations established on slopes are planted on contour rows."). Thêm (hiệp hội ngành, không phải cơ quan khoa học): Indian Tea Association, https://indiatea.org/tea_growing_regions ("Tea gardens are situated at up to 7,000-ft-high elevations on steep slopes"). Trang FAO commodities trả 404, Britannica 403. Khớp điều kiện nguồn của Quyết định 50 (hai tổ chức mở bằng máy), không đổi câu.
> Luật 7: ảnh ô (chép mục Discoverer `explore_land`, đồi chè Mộc Châu) thấy đồi trồng chè, núi xa, làng. Câu nói điều nhìn thấy được, không nêu tên nơi (G5: chè trồng trên đồi ở nhiều nước). Không nói "mát" (ý của bài 2, `mountain_top_warmer`). Không chép ví dụ ("mountains are very high", "hills are lower and round", "you climb up to the top"). Câu chính sáu từ, `fact` bảy từ (chữ in mười ba). Từ ngoài: "tea" (?).
image.brief: Dùng lại hình `explore_land` ở bài `discoverer/be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): hills tea plantation Vietnam village
image.alt.en: Hills, mountains and a village
image.alt.vi: Đồi, núi và làng quê
examples.1.en: mountains are very high
examples.1.vi: núi rất cao
examples.2.en: hills are lower and round
examples.2.vi: đồi thấp hơn và tròn
examples.3.en: you climb up to the top
examples.3.vi: muốn lên đỉnh phải leo lên
> Hình của nhóm Discoverer (đồi chè Mộc Châu, CC0): **chép mục** sang chủ đề này (`same_as` không sang nhóm tuổi khác), giữ `alt` gốc. Ảnh không có sông, hồ, biển.
> Ví dụ một, hai dạy trước câu q1, q3 (núi cao, đồi tròn) và bài 2.

#### group explore_flat
label.en: Flat land
label.vi: Đất bằng
color: vang_hoe
sentence.en: Plains are wide, flat land.
sentence.vi: Đồng bằng là vùng đất rộng, bằng phẳng.
fact.en: Many plains are green with crops.
fact.vi: Nhiều đồng bằng xanh mướt cây trồng.
> SK-163 (11/12, vòng 2, K3): `fact` cũ "On some plains, grass grows taller than you." bỏ vì hình ô là ruộng xanh, không có cỏ cao; nay nói điều thấy trong hình, không nêu lúa hay nơi (G5). Các dòng `>` về cỏ cao ngay dưới là lịch sử. `fact` sáu từ. Từ ngoài: không. Không câu Quiz dựa vào `fact` này.
> Đã kiểm E2 (nguồn đã dẫn) Có đồng bằng cỏ (đồng cỏ cao ở Bắc Mỹ) mà cỏ cao hơn người lớn (khoảng hai mét). Nguồn (đã mở 27/11): National Park Service, Tallgrass Prairie National Preserve, "Plants at the Preserve", https://home.nps.gov/tapr/learn/nature/plants-at-the-preserve.htm ("Though many grass species grow taller than people,"); Missouri Department of Conservation, "Big Bluestem", https://mdc.mo.gov/discover-nature/field-guide/big-bluestem ("Flowering stems can be 2 to nearly 10 feet tall, reaching the greater heights in moister soils."). Link NPS `plants.htm` cũ trả 404, U.S. Forest Service 403. Khớp, không đổi câu. So với em theo kiểu vui (luật 5).
> Luật 7: ảnh ô là ruộng lúa xanh; câu nói đồng bằng cỏ ở nơi khác, không có trong ảnh (một ô duy nhất của bài nói vật ngoài ảnh, Quyết định 40). Ví dụ chung của thế giới (G5). Không nói lúa (G5, Quyết định 44 cho bài 3). Không chép ví dụ ba ("you can see very far"). Câu chính năm từ, `fact` tám từ (chữ in mười ba). Từ ngoài: "plains" là từ của bài; "grass", "taller" trong Starters/Movers.
image.brief: Dùng lại hình `q2_rice` ở bài `discoverer/khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): green rice paddy field Vietnam wide view
image.alt.en: A green rice field
image.alt.vi: Ruộng lúa xanh
examples.1.en: rice fields on flat land
examples.1.vi: ruộng lúa trên đất bằng
examples.2.en: as flat as a table
examples.2.vi: phẳng như mặt bàn
examples.3.en: you can see very far
examples.3.vi: em nhìn được rất xa
> Ruộng lúa là hình quen để bé nhận ra đất bằng (SK-058 khuyến nghị 8); đồng bằng dạy kỹ ở bài 3. Ví dụ hai là chữ của gợi ý câu q3.
> Designer (tester n6): brief gốc của `q2_rice` ghi "núi ở xa". Ảnh này là đáp án "đất bằng" (q3, bài 2 q4), nên crop sao cho không thấy núi rõ ở mọi khung (vuông, 5:2, thẻ `order_sequence`).

#### group explore_water
label.en: Water on land
label.vi: Nước trên đất liền
color: gi_dong
sentence.en: Rivers and lakes hold water on land.
sentence.vi: Sông và hồ chứa nước trên đất liền.
fact.en: River water is not salty like the sea.
fact.vi: Nước sông không mặn như nước biển.
> Đã kiểm E2 (nguồn đã dẫn) Nước sông là nước ngọt, chỉ có rất ít muối; nước biển mặn. Nguồn (đã mở 27/11): NOAA Ocean Service, "Why is the ocean salty, but rivers flowing into it are not?", https://oceanservice.noaa.gov/facts/riversnotsalty.html ("Rain replenishes freshwater in rivers and streams, so they don't taste salty."); Woods Hole Oceanographic Institution, "What makes the ocean salty?", https://www.whoi.edu/ocean-learning-hub/ocean-facts/what-makes-the-ocean-salty/ ("The water flowing into the ocean comes from freshwater streams and rivers." · "But those bodies of water don't seem salty-not like the ocean."). WHOI ghi nước sông vẫn có chút muối; câu nói "not salty like the sea", đúng. NOAA `whysalty.html` không nói ý sông; USGS chặn máy. Khớp, không đổi câu.
> Nối với ví dụ ba ("the sea is much wider"), không chép (SK-163: w1 nay ôn biển nông của E2, không còn câu "mặn" làm mốc; "salty" là chữ thường Explorer). Ảnh ô thấy sông giữa ruộng; câu nói vị, không trái ảnh. Không nói nước chảy (ý của bài 4, `river_water_still`) hay đường đi của nước (Discoverer #10). Câu chính bảy từ, `fact` tám từ (chữ in mười lăm). Từ ngoài: "salty" (đã có ở w1 bài này).
image.brief: [ảnh] Chụp từ flycam hay máy bay, nhìn chếch xuống: một dải sông uốn lượn qua những thửa ruộng xanh và vườn cây, thấy rõ cả hai bờ; không thấy biển, không thấy cửa sông; có thể có một con thuyền nhỏ; ưu tiên cảnh Việt Nam; không ảnh vệ tinh, không thấy hình dạng cả một vùng; không lũ, không nước tràn ruộng; không người nhìn rõ, không chữ. Ảnh ngang có khoảng trống (khung vuông ở Học và kệ Chơi, thẻ hai lựa chọn 17:10 câu q5 bài 4). Từ khoá tìm ảnh (EN): winding river aerial fields; river bend drone farmland; Vietnam river aerial
image.alt.en: Water winding through rice fields
image.alt.vi: Dải nước uốn lượn qua ruộng lúa
examples.1.en: a river is long
examples.1.vi: dòng sông dài
examples.2.en: a lake has land all around
examples.2.vi: hồ có đất bao quanh
examples.3.en: the sea is much wider
examples.3.vi: biển thì rộng hơn nhiều
> Hình gốc của cả chủ đề (bài 3 ô Near rivers, câu q2; bài 4 kệ Chơi, câu q5, từ `flow`). Lượt 4: không còn ở kệ bài 1, 3. `alt` không có chữ "river" · "sông", vì bài 4 câu q5 hỏi "From up high, which one is a river?" và đáp án là ảnh này.
> Không thấy sông chảy ra biển: đường đi của nước để Discoverer #10 *Sông, hồ và vòng tuần hoàn nước* (SK-058 khuyến nghị 2; SK-061).
> Ảnh đã chọn (designer 19/11, chép mục Discoverer): sông Tràng An nhìn từ trên cao, ruộng hai bên vàng xanh (lúa sắp chín), nhiều thuyền khách nhỏ, góc trên còn một mẩu vách núi đá. `alt` cũ "…through green fields" · "…qua ruộng xanh" → "Water winding through rice fields" · "Dải nước uốn lượn qua ruộng lúa" (lệch 2). Brief trên giữ làm mô tả lúc tìm ảnh.

### new_words
id: 8401b3c9-9f10-40ba-8a62-8a756e673083
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: land, sea

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): ba giỏ "High land" · "Đất cao" (ngọn núi, quả đồi), "Flat land" · "Đất bằng" (ruộng lúa), "Water" · "Nơi có nước" (biển, dòng sông). Năm thẻ, hai, một, hai. Thẻ sai không vào giỏ; xếp hết năm thẻ là xong.
> **Lấy lại ý SK-072 làm mất** (bài thuộc danh sách lấy lại ý "đủ nhóm"): ba nhóm `required` thành ba giỏ, bé phải chia mặt đất thành đất cao, đất bằng và nơi có nước (ý chính hai, ba; `land_all_flat`). Theo luật.
> **Bỏ nhóm `limit` "Made by people"** (toà nhà cao, bể bơi), theo SK-071 Quyết định 2: nguyên tắc N1 không là ý chính của bài này. Ý "toà nhà cao không phải đất cao" còn ở câu q3 (toà nhà là lựa chọn sai, có `feedback`) và câu q5 ("Tall buildings are high land.", Sai). Không cần đề xuất câu mới. Hai thẻ bỏ là **hình gốc của cả chủ đề**: brief gốc chuyển sang chỗ còn sống (`tray_building` → lựa chọn `q3_building` của bài này; `tray_pool` → lựa chọn `q3_pool` của bài 4), các chỗ trỏ trong chủ đề đổi theo.
> Thứ tự giỏ: "High land" trước (núi, đồi nhô lên, dễ thấy nhất), rồi "Flat land", "Water" là giỏ cuối. Ruộng lúa nước cũng có nước: ruộng vào giỏ "Flat land" trước khi giỏ "Water" mở, nên không có lần từ chối nào trái với điều bé biết.
> Ảnh giỏ (TEMPLATE: khác vật với mọi thẻ, không trùng thẻ). Ô Học không dùng được: ô High land (đồi chè, núi, làng) đã ba chỗ (ô Học, q2, từ `land`) và cũng có đồi như thẻ quả đồi; ô Flat land là chính ảnh thẻ ruộng lúa; ô Water on land (sông Tràng An) có cả ruộng lúa và vách núi, nước đôi với hai giỏ kia (lý do kệ lượt 4 đã bỏ ảnh này); ô From up high là hình vẽ, không đứng cùng ảnh chụp. Nên ba giỏ dùng ảnh có sẵn của chủ đề và của *Những nơi sống trên Trái Đất*: biển mây dưới các đỉnh núi (`nui-song-va-bien/nui-va-doi` `explore_cool`), đồng cỏ xavan phẳng tới chân trời (`noi-song-tren-trai-dat/dong-co-xavan` `explore_savanna`), hồ lặng có cây quanh bờ (`nui-song-va-bien/song-va-ho` `explore_lake`; đúng ý chính ba "sông và hồ").
> Toàn ảnh chụp, cùng kiểu chụp từ xa.

### tray
id: 845c3aa9-d904-4f5a-96a6-9e3a1be40b6b
type: sort_into_groups
version: 1
prompt.en: Put each place in its basket.
prompt.vi: Em xếp mỗi nơi vào đúng giỏ nhé.
messages.start.en: Is it high, flat, or water?
messages.start.vi: Chỗ này cao, bằng phẳng, hay có nước nhỉ?
messages.done.en: Great! You sorted the land and water.
messages.done.vi: Tuyệt! Em đã xếp xong đất và nước.
> `prompt` sáu từ, `start` sáu từ, `done` bảy từ EN. `start` là cách nghĩ để xếp, đúng ba chữ của ba giỏ. Lời `balanced`, `has_limited` cũ bỏ (khay SK-072). `done` đúng với cả bộ thẻ (đất cao, đất bằng và nước); không chép câu `correction` của câu q6 ("Some land is high, some is flat.").

#### group tray_high
label.en: High land
label.vi: Đất cao
color: nau_dat
image.brief: Dùng lại hình `explore_cool` ở bài `nui-song-va-bien/nui-va-doi`. Từ khoá tìm ảnh (EN): sea of clouds mountains
image.alt.en: Clouds below the mountain tops
image.alt.vi: Mây trắng dưới các đỉnh núi
> Ảnh giỏ: các đỉnh núi nhô lên trên biển mây, nhìn là biết "lên rất cao". Khác thẻ ngọn núi (một đỉnh đá đứng riêng, chụp từ dưới hay ngang) và thẻ quả đồi (đồi cỏ tròn, từ SK-111). Ảnh giỏ từ SK-111 C (01/12): các đỉnh núi tối nhô lên khỏi biển mây trắng (Commons, Graham Lewis, CC BY 2.0). Designer kiểm khung vuông: thấy rõ nhiều đỉnh trên mây.

#### group tray_flat
label.en: Flat land
label.vi: Đất bằng
color: vang_hoe
image.brief: Dùng lại hình `explore_savanna` ở bài `noi-song-tren-trai-dat/dong-co-xavan`. Từ khoá tìm ảnh (EN): savanna acacia tree
image.alt.en: A wide plain with a few trees
image.alt.vi: Đồng bằng rộng có vài cây
> Ảnh giỏ: đồng cỏ phẳng tới chân trời, khác thẻ ruộng lúa (màu, cây, cảnh). Ví dụ chung của thế giới (G5), nối `fact` ô Flat land (đồng bằng cỏ). Brief gốc có "đồi thấp phía xa": designer crop khung vuông sao cho đồi không nổi rõ.

#### group tray_water
label.en: Water
label.vi: Nơi có nước
color: cham
image.brief: Dùng lại hình `explore_lake` ở bài `nui-song-va-bien/song-va-ho`. Từ khoá tìm ảnh (EN): calm lake trees shore
image.alt.en: Calm water ringed by trees
image.alt.vi: Mặt nước lặng, cây mọc quanh bờ
> Ảnh giỏ: hồ lặng (ý chính ba "sông và hồ"), khác thẻ biển (không bờ) và thẻ dòng sông (nước nâu, gợn chảy).

#### item tray_mountain
label.en: Mountain
label.vi: Ngọn núi
group: tray_high
image.brief: [ảnh] Một ngọn núi cao đứng riêng, đỉnh nhọn, sườn dốc nhiều đá và cây, mây trắng vờn quanh đỉnh hay sườn, chụp từ xa ngang tầm hoặc từ dưới lên; thấy rõ cả ngọn núi từ chân tới đỉnh; không sông, suối, thác, hồ; không miệng núi lửa, không khói; không tuyết phủ dày (tránh cảnh núi ôn đới); không người, không cáp treo, không cột mốc, không chữ. Ưu tiên núi miền Bắc Việt Nam, nhưng `alt` không nêu tên nơi. Có thể chép mục `tray_mountain` của Discoverer `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (Three Peak Green, PD) nếu ảnh đó dốc, nhọn rõ. Ảnh ngang có khoảng trống (món Chơi vuông, thẻ ba lựa chọn 5:2, thẻ `order_sequence` vuông). Từ khoá tìm ảnh (EN): steep mountain peak clouds; rocky mountain peak; Hoang Lien Son mountains
image.alt.en: A tall, steep mountain
image.alt.vi: Ngọn núi cao, sườn dốc đứng
feedback.en: Look at its steep, rocky sides.
feedback.vi: Em nhìn sườn núi dốc và nhiều đá nhé.
> Hình gốc của cả chủ đề (q1, từ `high`; bài 2 ô Mountain, kệ, q1, q4, q6, từ `mountain`, `steep`; bài 3 kệ, q1, q4, w1; bài 6 kệ, q3, q4). `alt` không có chữ "mountain" · "núi" vì bài 2 câu q1 hỏi "Which one is a mountain?".
> Ảnh đã chọn (designer 19/11): đỉnh núi đá trong mây (Unsplash, ở nước ngoài). Khớp chữ; chữ bé nghe không nói nơi chụp.
> Phải khác rõ `tray_hill` (luật Explorer số bảy): núi nhọn, dốc, nhiều đá; đồi thấp, tròn, phủ cỏ hay chè.

#### item tray_hill
label.en: Hill
label.vi: Quả đồi
group: tray_high
image.brief: [ảnh] Một quả đồi thấp, đỉnh tròn, sườn thoai thoải phủ cỏ xanh, chụp từ xa ngang tầm, trời xanh; thấy cả quả đồi; không có núi cao nhọn trong khung (tránh lẫn với núi); không luống cây trông như ruộng bậc thang; không sông, hồ; không người, không nhà lớn, không chữ. Nơi chụp ở đâu cũng được (G5), `alt` không nêu tên nơi. Ảnh ngang có khoảng trống. Từ khoá tìm ảnh (EN): round green hill; rolling green hills
image.alt.en: A low, round, green slope
image.alt.vi: Sườn đất thấp, tròn, xanh mướt
feedback.en: Look! It rises up, round and green.
feedback.vi: Em nhìn xem, nó nhô lên, tròn và xanh.
> Hình gốc của cả chủ đề (q3; bài 2 ô Hill, kệ, q1, q2, q4; bài 3 kệ, w1; bài 6 kệ, w3). `alt` không có chữ "hill" · "đồi".
> Ảnh đã chọn (designer SK-111 C, 01/12; thay ảnh đồi chè 19/11 lệch tên tác giả): nhiều quả đồi cỏ xanh, đỉnh tròn, sườn thoai thoải nối nhau, sương mỏng giữa các đồi (Wikimedia Commons, Jay Huang, CC BY 2.0); crop 1,6:1 bỏ cụm nhà và đàn bò nhỏ ở xa; không luống chè, không còn nước đôi với ruộng lúa. Vẫn là nhiều quả đồi, không phải một quả đồi đứng riêng. Những câu tả chính ảnh này (bài 2 q2 `feedback_true`, bài 6 w3, q1 `feedback`) đổi sang số nhiều "these hills" · "những quả đồi này"; nhãn "Hill" · "Quả đồi" giữ (tên loại đất).

#### item tray_fields
label.en: Rice fields
label.vi: Ruộng lúa
group: tray_flat
image.brief: Dùng lại hình `q2_rice` ở bài `discoverer/khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): green rice paddy field Vietnam wide view
image.alt.en: A green rice field
image.alt.vi: Ruộng lúa xanh
feedback.en: Look! Is there any slope to climb?
feedback.vi: Em nhìn xem, có con dốc nào phải leo không?
> Thẻ ruộng lúa chỉ có thể bị chạm sai khi giỏ "High land" mở; câu gợi bé tìm dốc (không có), không nói "flat" · "bằng".

#### item tray_sea
label.en: Sea
label.vi: Biển
group: tray_water
image.brief: [ảnh] Biển xanh rộng tới chân trời, có gợn sóng trắng, chụp ngang từ bờ hoặc từ thuyền; không thấy đất, đảo, bãi cát; không thuyền đọc được tên, số; không người, không chữ; trời xanh có mây nhẹ. Có thể chép mục `tray_sea` của Discoverer `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (Open Ocean, CC BY 2.0) nếu khớp. Tiêu đề, mô tả ảnh ở nguồn không có tên biển (xem Quy ước hình số bốn ở `_topic.md`). Từ khoá tìm ảnh (EN): open sea horizon; blue sea waves horizon
image.alt.en: Wide blue water to the sky
image.alt.vi: Nước xanh mênh mông tới chân trời
feedback.en: Look! Could a boat sail here?
feedback.vi: Em nhìn xem, thuyền đi ở đây được không?
> Hình gốc của cả chủ đề (q1, từ `sea`; bài 3 q1; bài 4 kệ, q1, q4; bài 6 kệ). `alt` không có chữ "sea" · "biển".
> Ảnh lượt 2 (designer 19/11, c4): biển khơi Avşa (Unsplash, CC0), gợn sóng tới chân trời thẳng, không đất, không đảo, không thuyền; không còn chép mục Discoverer. `alt` khớp.

#### item tray_river
label.en: River
label.vi: Dòng sông
group: tray_water
image.brief: Dùng lại hình `explore_river` ở bài `nui-song-va-bien/song-va-ho`. Từ khoá tìm ảnh (EN): wide river ripples
image.alt.en: A wide river with ripples
image.alt.vi: Dòng sông rộng gợn sóng
feedback.en: Look! Can you see ripples moving along?
feedback.vi: Em nhìn xem, có gợn sóng đang trôi đi không?
> Lượt 4 (designer 19/11, Duy thấy trên máy): ảnh Tràng An `explore_water` có cả ruộng lúa và núi đá, nước đôi với nhóm Đất cao, Đất bằng của kệ; món nay dùng sông Lô (chỉ có nước và bờ tre). Nhãn giữ.
> `feedback` năm thẻ sáu tới bảy từ EN, chỉ chỗ cần nhìn (sườn đá, chỗ nhô lên, con dốc, thuyền, gợn sóng), không chứa chữ của tên giỏ đúng ở EN lẫn VI ("high", "cao", "đất"; "flat", "bằng"; "water", "nước"). Ngọn núi, quả đồi thuộc giỏ đầu nên không bao giờ bị từ chối (vẫn cần `feedback`); biển, dòng sông có thể bị chạm sai khi giỏ "High land" hay "Flat land" mở.
> SK-071 bước 2 (29/11): bỏ hai thẻ bẫy `tray_building` (toà nhà cao) và `tray_pool` (bể bơi). Brief gốc toà nhà chuyển sang lựa chọn `q3_building` của câu q3 bài này (câu q5, bài 2 trỏ về đó); brief gốc bể bơi chuyển sang lựa chọn `q3_pool` của bài 4 (bài 6 trỏ về đó). Designer chuyển mục ảnh tương ứng, không đổi ảnh.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format: `single_choice` (q1, q2, q3, q4; ba lựa chọn), `true_false` (q5 Sai, q6 Đúng). SK-193 (22/12).
> Hình câu `single_choice` là hàng rào tre trung tính (app Explorer ẩn hình câu hỏi khi mọi lựa chọn có hình). Câu nào cũng tự đủ nghĩa khi chỉ nghe.
> Loại hình: q1, q3 ba ảnh chụp (đều đã gặp ở Học hay kệ Chơi); q4 ba hình vẽ giấy cắt mới (không có ảnh chụp); q2, q5 ảnh; q6 hình vẽ toàn cảnh `explore_above`.

### q1
id: 411abf1c-0a76-43f1-92c5-57e7222046ce
format: single_choice
version: 1
dok: 1
> dựa trên ô From up high (câu chính "From a plane, we see land and sea.") và thẻ Sea ở Chơi (ảnh `tray_sea` đã gặp).
prompt.en: Which picture shows the sea?
prompt.vi: Hình nào là biển?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for wide, blue water.
hint.vi: Em tìm chỗ nước xanh, rộng mênh mông nhé.
explanation_correct.en: Yes! The sea stretches far away.
explanation_correct.vi: Đúng rồi! Biển trải rộng ra tít xa.
explanation_wrong.en: The answer is the sea. It is wide water.
explanation_wrong.vi: Đáp án là biển. Biển là vùng nước rộng.
> DOK 1: nhận ra biển (ô From up high, kệ Chơi). Ba ảnh khác hẳn nhau: nước tới chân trời, đỉnh núi, ruộng lúa.

#### option q1_mountain
correct: false
feedback.en: A mountain is very high land.
feedback.vi: Núi là chỗ đất rất cao.
label.en: mountain
label.vi: ngọn núi
image.brief: Dùng lại hình `tray_mountain`. Từ khoá tìm ảnh (EN): steep mountain peak clouds
image.alt.en: A tall, steep mountain
image.alt.vi: Ngọn núi cao, sườn dốc đứng

#### option q1_sea
correct: true
label.en: sea
label.vi: biển
image.brief: Dùng lại hình `tray_sea`. Từ khoá tìm ảnh (EN): open sea horizon
image.alt.en: Wide blue water to the sky
image.alt.vi: Nước xanh mênh mông tới chân trời

#### option q1_fields
correct: false
feedback.en: Rice fields grow on flat land.
feedback.vi: Ruộng lúa nằm trên đất bằng.
label.en: rice fields
label.vi: ruộng lúa
image.brief: Dùng lại hình `q2_rice` ở bài `discoverer/khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): green rice paddy field Vietnam wide view
image.alt.en: A green rice field
image.alt.vi: Ruộng lúa xanh

### q2
id: 5f0456e7-3c88-4c9b-b2e8-685ac311c0ac
format: single_choice
version: 2
dok: 1
> dựa trên ô High land (`fact` "Tea for drinking often grows on hills.").
prompt.en: Where does tea often grow?
prompt.vi: Chè thường được trồng ở đâu?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of green slopes you climb.
hint.vi: Em nghĩ tới sườn dốc xanh phải leo nhé.
explanation_correct.en: Yes! Tea bushes grow well on slopes.
explanation_correct.vi: Đúng rồi! Cây chè mọc tốt trên sườn dốc.
explanation_wrong.en: The answer is the hill. Tea grows there.
explanation_wrong.vi: Đáp án là quả đồi. Chè được trồng ở đó.
> SK-193: câu Đúng cũ chép nguyên câu Học; đổi sang ba hình hỏi điều trong `fact`.

#### option q2_fields
correct: false
feedback.en: Rice grows here, in flat, wet fields.
feedback.vi: Chỗ này trồng lúa, trên ruộng phẳng có nước.
label.en: rice fields
label.vi: ruộng lúa
image.brief: Dùng lại hình `q1_fields`. Từ khoá tìm ảnh (EN): green rice paddy field Vietnam wide view
image.alt.en: A green rice field
image.alt.vi: Ruộng lúa xanh

#### option q2_hill
correct: true
label.en: hill
label.vi: quả đồi
image.brief: Dùng lại hình `tray_hill`. Từ khoá tìm ảnh (EN): round green hill
image.alt.en: A low, round, green slope
image.alt.vi: Sườn đất thấp, tròn, xanh mướt

#### option q2_beach
correct: false
feedback.en: This is a sandy beach by the sea.
feedback.vi: Đây là bãi cát bên bờ biển.
label.en: sandy beach
label.vi: bãi cát
image.brief: Dùng lại hình `q4_sandy` ở bài `nui-song-va-bien/bai-bien-dao-va-vinh`. Từ khoá tìm ảnh (EN): sandy beach palm trees Vietnam
image.alt.en: A long shore with palm trees
image.alt.vi: Bờ biển dài có hàng dừa

### q3
id: 9d07b2a5-bde0-4a59-976e-66742b0274fa
format: single_choice
version: 1
dok: 1
> dựa trên ô Water on land (câu chính "Rivers and lakes hold water on land.") và thẻ River ở Chơi.
prompt.en: Which one is water on land?
prompt.vi: Đâu là nước trên đất liền?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for water with land on both sides.
hint.vi: Em tìm chỗ nước có đất ở hai bên nhé.
explanation_correct.en: Yes! Rivers and lakes hold water on land.
explanation_correct.vi: Đúng rồi! Sông và hồ chứa nước trên đất liền.
explanation_wrong.en: The answer is the river. It flows across land.
explanation_wrong.vi: Đáp án là dòng sông. Sông chảy qua đất liền.
> **E2 29/11 tối (SK-082 danh sách Quiz Explorer, #9 1·q3):** câu cũ "Which one is flat land?" (ý 1.2, đã hỏi năm lần) thay bằng câu hỏi ý chính ba (1.3, chưa hỏi). Cùng ô, SC, DOK 1; `## Lộ trình` khoá câu 5 (TF) và câu 6, không khoá ô này. Lựa chọn đúng đổi từ ruộng lúa sang dòng sông (`q3_river`, ảnh thẻ Chơi `tray_river`); quả đồi, toà nhà giữ (toà nhà là hình gốc của câu q5, khoá phải còn). Câu thay, giữ `id` cũ của ô (gắn lại 29/11 đêm), cần `tts` `prompt`, `hint`, giải thích, nhãn và `feedback` lựa chọn (`q3_hill` `feedback` mới; `q3_building` giữ chữ). Đáp án đúng vẫn ở chỗ hai trong file.
> DOK 1: nhớ lại câu chính ô Water on land ("Rivers and lakes hold water on land."). Quả đồi là đất cao, toà nhà do người xây.

#### option q3_hill
correct: false
feedback.en: A hill is high land, with no water.
feedback.vi: Quả đồi là đất cao, không có nước.
label.en: hill
label.vi: quả đồi
image.brief: Dùng lại hình `tray_hill`. Từ khoá tìm ảnh (EN): round green hill
image.alt.en: A low, round, green slope
image.alt.vi: Sườn đất thấp, tròn, xanh mướt

#### option q3_river
correct: true
label.en: river
label.vi: dòng sông
image.brief: Dùng lại hình `explore_river` ở bài `nui-song-va-bien/song-va-ho`. Từ khoá tìm ảnh (EN): wide river ripples
image.alt.en: A wide river with ripples
image.alt.vi: Dòng sông rộng gợn sóng

#### option q3_building
correct: false
feedback.en: People built this tall building.
feedback.vi: Toà nhà cao này do người xây.
label.en: tall building
label.vi: toà nhà cao
image.brief: [ảnh] Một toà nhà cao tầng đứng một mình, chụp từ dưới lên hoặc từ xa, nền trời xanh; thấy rõ là nhà do người xây (tường, cửa sổ); không biển hiệu, logo, chữ, không cờ; không người. Từ khoá tìm ảnh (EN): tall building blue sky; high rise building
image.alt.en: A tall building
image.alt.vi: Toà nhà cao tầng
> Hình gốc của cả chủ đề (q3, q5; bài 2 trước là kệ Chơi). SK-071 bước 2 (29/11): brief gốc chép nguyên văn từ thẻ `tray_building` của khay cũ (đã bỏ). Ảnh đã chọn: toà nhà ở San Francisco (Mỹ); chữ không nói nơi chụp, khớp. Designer chuyển mục ảnh `tray.tray_building` sang `q3.q3_building`, cùng ảnh, cùng crop.

### q4
id: 98a06ce6-aaf2-4d86-b636-1963961efc26
format: single_choice
version: 1
dok: 2
> dựa trên ô From up high (câu chính "From a plane, we see land and sea."; hình vẽ cho thấy đất liền và biển).
prompt.en: Which picture has both land and sea?
prompt.vi: Hình nào có cả đất liền và biển?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for where sand meets water.
hint.vi: Em tìm chỗ bãi cát gặp nước nhé.
explanation_correct.en: Yes! The beach is where land meets sea.
explanation_correct.vi: Đúng rồi! Bãi biển là chỗ đất liền gặp biển.
explanation_wrong.en: The answer has land, a beach and sea.
explanation_wrong.vi: Đáp án là hình có đất liền, bãi cát và biển.
> DOK 2: so ba cảnh, phân loại cảnh có cả hai phần (ý chính một). Ba lựa chọn là **ba hình vẽ giấy cắt mới**, cùng nét, cùng bảng màu, cùng góc nhìn chếch từ trên cao, cùng cỡ; không hình nào bé đã gặp, nên đáp án không nổi bật (Duy chốt 19/11: một câu một loại hình, đáp án không là hình vẽ duy nhất). Không đặt hình toàn cảnh `explore_above` vào đây (đáp án sẽ là hình quen duy nhất giữa hai hình mới).
> Gợi ý chỉ một chỗ nhìn (bãi cát giáp nước), không gọi tên đáp án; "where sand meets water" dựa trên ví dụ hai ô From up high (từ SK-070 lô 4 ví dụ thôi được đọc; bé dựa vào câu chính "we see land and sea" và chỗ cát gặp nước nhìn thấy trên hình).

#### option q4_only_land
correct: false
feedback.en: This picture has hills and fields only.
feedback.vi: Hình này chỉ có đồi và ruộng.
label.en: hills and fields
label.vi: đồi và ruộng
image.brief: [hình vẽ] Giấy cắt style E, cùng nét và bảng màu với hai hình kia của câu q4: nhìn chếch từ trên cao, vài quả đồi tròn xanh, ruộng chia ô phẳng, một con đường đất nhỏ, vài mái nhà; không có nước ở đâu cả (không sông, hồ, ao, biển); không người, không chữ, không bản đồ. Khung 5:2.
image.alt.en: Green hills and fields
image.alt.vi: Đồi xanh và ruộng đồng

#### option q4_land_sea
correct: true
label.en: land and sea
label.vi: đất liền và biển
image.brief: [hình vẽ] Giấy cắt style E, cùng nét và bảng màu với hai hình kia của câu q4: nhìn chếch từ trên cao, nửa trái là đồi xanh và hàng dừa, giữa là dải bãi cát vàng cong, nửa phải là biển xanh có gợn sóng trắng; đường bờ là một đường cong đơn giản, không giống hình dạng bờ biển một nước nào; không đảo, không người, không chữ, không bản đồ. Khác hình toàn cảnh của ô From up high (ít chi tiết hơn, không núi, không sông). Khung 5:2.
image.alt.en: Hills, sand and waves
image.alt.vi: Đồi, bãi cát và sóng nước
> `alt` không có chữ "land", "sea", "đất liền", "biển" của câu hỏi.

#### option q4_only_water
correct: false
feedback.en: This picture has only water and sky.
feedback.vi: Hình này chỉ có nước và bầu trời.
label.en: open sea
label.vi: biển khơi
image.brief: [hình vẽ] Giấy cắt style E, cùng nét và bảng màu với hai hình kia của câu q4: nhìn chếch từ trên cao, chỉ có nước biển xanh nhiều lớp sóng tới đường chân trời thẳng, trời có mây; không đất, không đảo, không thuyền, không người, không chữ. Khung 5:2.
image.alt.en: Waves as far as you see
image.alt.vi: Sóng nước tới tận chân trời

### q5
id: 2f71d80a-c559-4124-8c78-7c6943022e60
format: true_false
version: 1
dok: 2
> dựa trên ô High land (núi, đồi là đất cao) và lựa chọn toà nhà ở q3 (bé vừa thấy hình toà nhà do người xây).
prompt.en: Tall buildings are high land.
prompt.vi: Toà nhà cao là chỗ đất cao.
image.brief: Dùng lại hình `q3_building`. Từ khoá tìm ảnh (EN): tall building blue sky
image.alt.en: A tall building
image.alt.vi: Toà nhà cao tầng
answer: false
hint.en: Think who made this tall thing.
hint.vi: Em nghĩ xem ai làm ra thứ cao này nhé.
explanation_correct.en: Yes! People made this building.
explanation_correct.vi: Đúng rồi! Toà nhà này do người làm ra.
> version giữ 1 (SK-163 vòng 3): giải thích bác lại ý "đất cao"; cần clip.
explanation_wrong.en: This is false. People built this building.
explanation_wrong.vi: Câu này sai. Toà nhà này do người xây.
feedback_true.en: Workers built this, floor by floor.
feedback_true.vi: Thợ xây toà nhà này lên từng tầng một.
> DOK 2: áp ý "đất cao là núi, đồi" vào một vật cao quen thuộc mà không phải đất (như món bẫy kệ Chơi; SK-071 bước 2: nhóm bẫy đã bỏ, bé gặp ảnh toà nhà ở câu q3 ngay trước). Câu khẳng định, đáp án Sai; `explanation_correct` đứng một mình. Gợi ý là cách nghĩ (ai làm ra), không nói "người" hay "đất".

### q6
id: d2176387-8193-4ce2-abba-0624ea07625c
format: true_false
version: 2
dok: 2
misconception: land_all_flat
> dựa trên ô High land và ô Flat land (câu chính "Mountains and hills are high land." / "Plains are wide, flat land."); hình toàn cảnh có cả núi và đồng bằng.
> SK-193 (22/12): đổi từ câu Sai "The land is flat everywhere." (chữ "everywhere" lộ đáp án) sang câu Đúng. Các dòng `>` cũ phía dưới về đáp án Sai là lịch sử.
prompt.en: Some land goes up very high.
prompt.vi: Có chỗ đất vươn lên rất cao.
image.brief: [hình vẽ] Cùng bản vẽ giấy cắt toàn cảnh của ô From up high, khung 4:3 (designer 19/11 xuất thành file riêng cho câu này và bài 2 w1): núi nhọn, đồi tròn, ruộng chia ô, sông uốn khúc, hồ có bờ, mái nhà, bãi cát, biển, đảo nhỏ; chân trời thẳng, không chữ, không bản đồ.
image.alt.en: Land and sea seen from up high
image.alt.vi: Đất liền và biển nhìn từ trên cao
answer: true
hint.en: Look around the whole picture.
hint.vi: Em nhìn khắp bức hình nhé.
explanation_correct.en: Yes! Mountains rise high. Plains stay flat.
explanation_correct.vi: Đúng rồi! Núi vươn cao. Đồng bằng thì phẳng.
explanation_wrong.en: This is true. Mountains are high land.
explanation_wrong.vi: Câu này đúng. Núi là chỗ đất cao.
feedback_false.en: Look, this picture has tall mountains.
feedback_false.vi: Em xem, trong hình có núi cao.
> Câu misconception (`land_all_flat`), bằng hình, DOK 2: bé còn nghĩ "đâu cũng bằng như chỗ em ở" sẽ chạm ngón cái lên. Câu chỉ kiểm một việc: đất có chỗ cao, chỗ bằng. Hình toàn cảnh (cả núi, đồi và đồng bằng) là đúng vật được nói tới, như ảnh nắng sau mây ở *Thời tiết và các mùa* bài 1 q6. `explanation_correct` là đúng câu `correction` ở `_topic.md`.
> Hình câu q6 là hình vẽ: câu `true_false` chỉ có một hình nên không có chuyện trộn loại hình.
> [CẦN KIỂM] Quan niệm `land_all_flat` (mục Misconceptions ở `_topic.md`).

## Từ vựng

### land
id: b3df664a-fbd3-41ff-ac75-c99412912eff
tier: core
term.en: land
term.vi: đất liền
example.en: We build our homes on land.
example.vi: Mình làm nhà trên đất liền.
image.brief: Dùng lại hình `explore_land` ở bài `discoverer/be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): hills tea plantation Vietnam village
image.alt.en: Hills, mountains and a village
image.alt.vi: Đồi, núi và làng quê

### sea
id: 0b9da321-5f3a-482c-ab85-b4ddd3bb1be0
tier: core
term.en: sea
term.vi: biển
example.en: Big ships sail on the sea.
example.vi: Tàu lớn đi trên biển.
image.brief: Dùng lại hình `tray_sea`. Từ khoá tìm ảnh (EN): open sea horizon
image.alt.en: Wide blue water to the sky
image.alt.vi: Nước xanh mênh mông tới chân trời
> "sea" chưa là từ Explorer nào ("ocean" là từ `core` của #4 bài 5; Discoverer có "sea" là từ `extra`, nhóm tuổi khác).

### flat
id: a28fa9d2-c11a-43c7-9135-5243c14698d8
tier: extra
term.en: flat
term.vi: bằng phẳng
example.en: The top of a table is flat.
example.vi: Mặt bàn bằng phẳng.
image.brief: Dùng lại hình `q2_rice` ở bài `discoverer/khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): green rice paddy field Vietnam wide view
image.alt.en: A green rice field
image.alt.vi: Ruộng lúa xanh

### high
id: a3033572-0691-4d75-94e4-1fc4ed383fa7
tier: extra
term.en: high
term.vi: cao
example.en: Birds fly high above the hills.
example.vi: Chim bay cao trên những quả đồi.
image.brief: Dùng lại hình `tray_mountain`. Từ khoá tìm ảnh (EN): steep mountain peak clouds
image.alt.en: A tall, steep mountain
image.alt.vi: Ngọn núi cao, sườn dốc đứng

## Thưởng

### cape_card
id: 4ce4d725-9159-47f2-8b07-9e938d055374
set: landforms
rarity: common
name.en: Cape
name.vi: Mũi đất
tag.en: Land poking into the sea
tag.vi: Đất chìa ra biển
> [CẦN KIỂM] SK-163 K16: số đếm "three sides" (mũi đất nhô ra biển, nước ở ba phía); ảnh thẻ cần cho thấy rõ ba phía biển, người chuyên môn xác nhận.
fact.en: A cape has sea on three sides.
fact.vi: Mũi đất có biển ở ba phía.
image.brief: [ảnh] Một mũi đất chìa ra biển nhìn từ trên cao hoặc từ đỉnh đồi: dải đất có cây xanh hoặc đá nhô ra, biển xanh ở ba phía, sóng trắng quanh chân; có ngọn hải đăng nhỏ không chữ thì tốt; chỉ thấy một đoạn bờ ngắn, không thấy hình dạng cả vùng bờ biển; không ảnh vệ tinh; không người, không chữ, không cờ. Ưu tiên mũi đất Việt Nam nhưng `alt` không nêu tên nơi; tiêu đề ảnh ở nguồn không có tên biển (Quy ước hình số bốn). Từ khoá tìm ảnh (EN): headland aerial sea; cape lighthouse aerial; rocky headland sea
image.alt.en: Land pointing out into the sea
image.alt.vi: Dải đất chìa ra biển
> Bộ mới `set: landforms` (đề xuất ở `_topic.md`; ios-dev thêm khoá `collectible.set.landforms`). Thẻ nối ý chính một (đất gặp biển) và báo trước "đảo có nước bốn phía" của bài 5.
> [CẦN KIỂM] "Mũi đất có biển ở ba phía": định nghĩa phổ thông của mũi đất (cape, headland).
> Ảnh đã chọn (designer 19/11, lệch 14): Cape Schanck (Úc), panorama cắt vuông 525×521 px, hơi mềm; chữ không nêu tên nơi, khớp. Nếu mờ trên iPad thì đổi ảnh.

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q2, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** bài duy nhất của chủ đề có hình vẽ (Duy chốt 19/11). Bốn hình `[hình vẽ]` giấy cắt style E, mục `own` (`method: "drawn"`), credit "Science Kids": `explore_above` (toàn cảnh, ô Học; bản khung 4:3 `q6` cho câu q6 và bài 2 w1, cùng bản vẽ) và ba lựa chọn câu q4 (`q4_only_land`, `q4_land_sea`, `q4_only_water`), cùng nét, cùng bảng màu, cùng góc nhìn. Mọi chỗ khác là ảnh chụp thật (CC0, PD, PDM, CC BY có ghi công).
- **Không:** Trái Đất từ vũ trụ, đường chân trời cong, quả địa cầu, bản đồ, la bàn, ảnh vệ tinh, đường bờ biển giống hình một nước, chữ trong hình (SK-058 khuyến nghị 1, 5).
- **Một câu, một kệ, một loại hình:** kệ Chơi bảy ảnh chụp; câu q1, q3 ba ảnh chụp; câu q4 ba hình vẽ. Hình toàn cảnh `explore_above` không vào câu chọn nào.
- **Ảnh mới (bảy):** `explore_water` (sông uốn qua ruộng, flycam), `tray_mountain` (đỉnh núi dốc), `tray_hill` (đồi tròn thấp), `tray_sea` (biển tới chân trời), `tray_building` (toà nhà cao), `tray_pool` (bể bơi vắng), `cape_card` (mũi đất). Sáu ảnh đầu là **hình gốc của cả chủ đề** (bảng Hình dùng chung ở `_topic.md`): giữ đúng key và `alt`. *(SK-071 bước 2, 29/11: hai thẻ bẫy đã bỏ; nơi giữ brief gốc toà nhà là `q3_building` (bài này), bể bơi là `q3_pool` ở bài `nui-song-va-bien/song-va-ho`. Designer chuyển mục `tray.tray_building` → `q3.q3_building` trong file chọn ảnh bài này, `tray.tray_pool` → `q3.q3_pool` trong `song-va-ho.json`, cùng ảnh, cùng crop; rồi bỏ hai mục cũ khi không chỗ nào trỏ.)*
- **Ảnh giỏ (SK-071 bước 2, 29/11), đều dùng lại ảnh có sẵn, không ảnh mới:** giỏ "High land" `explore_cool` (bài `nui-song-va-bien/nui-va-doi`, biển mây dưới đỉnh núi); giỏ "Flat land" `explore_savanna` (bài `noi-song-tren-trai-dat/dong-co-xavan`, đồng cỏ phẳng, crop sao cho đồi xa không nổi); giỏ "Water" `explore_lake` (bài `nui-song-va-bien/song-va-ho`, hồ lặng). Thêm ba mục giỏ `tray.tray_high`, `tray.tray_flat`, `tray.tray_water` (`same_as` các mục gốc). Thẻ cùng giỏ: ngọn núi, quả đồi (giỏ đất cao); ruộng lúa (giỏ đất bằng); biển, dòng sông (giỏ nước).
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; chốt sau `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `nui-va-doi/explore_cool` biển mây | giỏ "High land" | 1 |
  | `dong-co-xavan/explore_savanna` đồng cỏ | giỏ "Flat land" | 1 |
  | `song-va-ho/explore_lake` hồ lặng | giỏ "Water" | 1 |
  | `tray_mountain` đỉnh núi | thẻ, q1, từ `high` | 3 |
  | `tray_hill` quả đồi | thẻ, q3 | 2 |
  | `q2_rice` ruộng lúa | ô Flat land, thẻ, q1, q3, từ `flat` | 5 (từ trước, không do giỏ; SK-077) |
  | `tray_sea` biển | thẻ, q1, từ `sea` | 3 |
  | `song-va-ho/explore_river` sông | thẻ | 1 |
  | `q3_building` toà nhà (trước `tray_building`) | q3, q5 | 2 (trước ba) |
- **Chép mục từ Discoverer** (`same_as` không sang nhóm tuổi khác): `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` `explore_land` → `explore_high` (ô Học, q2, từ `land`). Có thể chép thêm `tray_mountain`, `tray_sea` của bài đó nếu khớp brief (đã ghi ở brief).
- **Dùng lại trong Explorer:** `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha` `w1` (hàng rào tre: hình câu q1, q3, q4); `goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien` `q3` (bãi biển, w1); `noi-song-tren-trai-dat/nam-cuc` `explore_land` (w2). Chép mục Discoverer `khung-long/trai-dat-rat-lau-ve-truoc` `q2_rice` (ruộng lúa: ô Flat land, kệ, q1, q3, từ `flat`; *Thời tiết và các mùa* bài 4 cũng chép ảnh này thành `explore_fields`, cùng file ảnh).
- **Năm thẻ và ba ảnh giỏ** cùng kiểu chụp từ xa, mỗi ảnh một nơi; nhìn là biết đất hay nước. Núi khác đồi rõ bằng mắt. (Trước SK-071 bước 2: bảy ảnh kệ.)
- **Màu:** Học: From up high `cham`, High land `nau_dat`, Flat land `vang_hoe`, Water on land `gi_dong`. Giỏ: Đất cao `nau_dat`, Đất bằng `vang_hoe`, Nơi có nước `cham` (nhóm Do người làm ra `do_son` đã bỏ).

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (land, sea). Chơi `sort_into_groups` (SK-071 bước 2): ba giỏ (`tray_high`, `tray_flat`, `tray_water`, theo thứ tự mở), năm thẻ, không món bẫy. Khởi động `true_false` (w1 Đúng, w2 Sai). Quiz `single_choice` (q1, q3, q4; ba lựa chọn), `true_false` (q2 Đúng, q5 Sai, q6 Sai). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`land_all_flat`). Không có `labels` ở câu `true_false`.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "High land" mở; chạm Ruộng lúa → thẻ về kệ, đọc `feedback` ("Look! Is there any slope to climb?"); chạm Ngọn núi, Quả đồi → giỏ đóng, giỏ "Flat land" mở; chạm Biển → thẻ về kệ, đọc `feedback` ("Look! Could a boat sail here?"); chạm Ruộng lúa → giỏ đóng, giỏ "Water" mở; chạm Biển, Dòng sông → `done` và mũi tên sang Quiz.
- **Khoá ảnh đổi chỗ:** `tray_building` → `q3_building` (bài này), `tray_pool` → `q3_pool` (bài 4); xem Ghi chú cho hoạ sĩ.
- **Khởi động trỏ sang chủ đề khác:** w1 → `noi-song-tren-trai-dat/bien-va-dai-duong`, w2 → `noi-song-tren-trai-dat/nam-cuc` (hai bài đã có id).
- **Thẻ thưởng:** `cape_card`, bộ mới `landforms` (cần khoá `collectible.set.landforms`).
- **Hình vẽ:** bốn mục `own` trong file chọn ảnh `content/images/explorer/nui-song-va-bien/dat-lien-va-bien.json`.
- **Từ EN có thể ngoài Starters/Movers:** land, flat, plain, plains, cape, poking, salty, Antarctic, sandy, uphill, stretches, workers. Nghe thử giọng EN đọc "Antarctic", "cape"; giọng VI đọc "Nam Cực", "mênh mông", "thoải".
