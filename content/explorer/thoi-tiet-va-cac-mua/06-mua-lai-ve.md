---
id: 0262e1c8-cc03-44c3-8e43-affeacda44fb
topic: thoi-tiet-va-cac-mua
slug: mua-lai-ve
order: 6
stage: review
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: feedback_loop
---

## Tiêu đề
en: Seasons come back
vi: Mùa lại về
> Giữ đúng tên ở `content/syllabus.json` (key `new-weather-and-seasons`, bài số sáu).

## Mục tiêu
en: I can tell how a year's weather changes.
vi: Em kể được thời tiết đổi ra sao trong một năm.
> Trạng thái: **nháp do AI soạn, chưa duyệt.** Soi Explorer lô E2 (SK-162, content-editor V1, 10/12): bậc sửa tại chỗ (G5: w1, q5 bump; fact én, reflect bỏ).
> Chủ đề mới, không bám sườn lesson nào (`_topic.md` mục Nguồn). Mục tiêu tám từ EN (lệch đề xuất PM, đã ghi ở `_topic.md` mục Lệch).
> Bài tổng kết (`review`): gom bài 1 tới 5. Đặt hai cách chia mùa cạnh nhau (có nơi bốn mùa, có nơi mùa mưa và mùa khô; trước SK-075 nói theo miền Bắc, miền Nam), nói mùa quay lại mỗi năm, và mặc theo mùa. Không dạy vì sao có mùa; không nói "mùa đông ngày càng ấm" (để dành Scientist số mười sáu).
> Sửa `same_weather_all_year` ở ý chính một, bốn ô Học, kệ Chơi (ba mùa, ba kiểu đồ) và câu q6 (gắn key).
> SK-075 (27/11, nháp AI, G5; file mở vì là hệ quả của bài 2, 4): hai ô "North", "South" thành "Four seasons", "Rainy and dry": hai cách chia mùa nói như ý chung của thế giới (có nơi bốn mùa, có nơi ấm áp có mùa mưa và mùa khô), không chia theo miền Việt Nam. Hai nhóm kệ Chơi bỏ chữ miền. Gộp cùng lượt (luật 2 SK-074): ba ý chính đều bị máy báo `no_shared_words` (27/11); sửa câu chính ô "Again and again" và ý chính ba để ghép đúng ô.

## Ý chính
1.en: The weather changes with the seasons.
1.vi: Thời tiết thay đổi theo mùa.
2.en: The seasons come back every year.
2.vi: Năm nào các mùa cũng quay lại.
3.en: We dress for hot days and cold days.
3.vi: Ngày nóng, ngày lạnh, mình mặc khác nhau.
> K1–K16 (SK-162, 10/12): bậc sửa tại chỗ. K1, K3: ô đầu "Four seasons" câu chính nêu "bốn mùa" cạnh hình ghép bốn mùa; tên mùa đã học ở bài 2 và 3. K5: mạch tổng kết hai kiểu nơi → quần áo → mùa quay lại. K8: ý 1 → ô Four seasons, ý 2 → ô Again and again, ý 3 → ô Clothes. K14 dự kiến 0 (change, warm, clothes là chữ thường hoặc đã học; bỏ reflect, swallows). G5: ô Four seasons, ô Rainy and dry, `fact` én đều là ví dụ chung nơi khác; w1, q5 hết Tết làm chữ chính (Tết chỉ còn ở hình, w1).
> Chữ chốt ở `_topic.md`. Từ cụ thể tới trừu tượng: thời tiết đổi theo mùa ở hai kiểu nơi (bé thấy được), rồi mùa quay vòng, rồi việc bé làm theo mùa (mặc đồ). Ý chính ba quay về điều cụ thể để bài kết thúc bằng việc bé tự làm được.
> SK-075 (27/11): ý chính ba cũ "We dress to suit each season." · "Mỗi mùa mình mặc cho hợp." không chung từ nào với ô "Clothes"; câu mới chung `hot`, `day`, `cold`. Tám từ EN. Lời nhắn `balanced` của khay giữ "We dress to suit each season." (đúng với mọi bộ ba đạt).
> Ghép ý chính (theo `validate --key-points` 28/11): ý một ghép ô "Four seasons" (chung `weather`, `season`), ý hai ghép ô "Again and again" (chung `com`, `back`, `year`), ý ba ghép ô "Clothes" (chung `hot`, `day`, `cold`). Ô "Rainy and dry" không có ý chính.

## Khởi động

> Ba câu, DOK 1: w1 ôn bài 5 (bài ngay trước, ô Tet), w2 ôn bài 2 (cách bốn bài, ô Summer, ý chính ba), w3 ôn *Gọi tên và nhóm động vật* bài sáu (mốc dài, theo `goi-ten-va-nhom-dong-vat/_topic.md` mục Ghi chú). Câu và lựa chọn chốt ở `_topic.md` mục Khởi động. Câu w3 mới, không chép "A buffalo eats meat." của bài tám chủ đề đó.

### w1
id: 7c121ce7-87ab-44d9-a95f-6edcf81b8bf9
format: single_choice
version: 2
> `version` 1 → 2 (SK-162, 10/12, G5): đổi điều được hỏi, từ "dịp nào đến vào khoảng đầu năm" sang "dịp nào cùng đón năm mới" (khớp câu chính mới ô Tet bài 5); đáp án vẫn Tết; giải thích bỏ bánh chưng.
dok: 1
recall_from.kind: lesson
recall_from.lesson: thoi-tiet-va-cac-mua/muoi-hai-thang
> ôn bài muoi-hai-thang, ô Tet
prompt.en: Which one celebrates a new year?
prompt.vi: Dịp nào cùng đón năm mới?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of people having a party.
hint.vi: Em nghĩ tới lúc mọi người cùng vui chơi nhé.
explanation_correct.en: Yes! Tet is a new year time.
explanation_correct.vi: Đúng rồi! Tết là dịp đón năm mới.
explanation_wrong.en: The answer is Tet. A new year starts.
explanation_wrong.vi: Đáp án là Tết. Lúc ấy năm mới bắt đầu.
> Ôn câu chính và `fact` ô Tet bài 5 (đã bỏ chữ "banh chung" khỏi giải thích; bánh chưng chỉ là hình). Lựa chọn là dịp: ảnh là dấu hiệu (bánh chưng, bãi biển), `label` gọi tên dịp. Gợi ý là cách nghĩ (thứ tự trong năm, câu q4 bài 5), không gọi tên dịp nào.

#### option w1_tet
correct: true
label.en: Tet
label.vi: Tết
image.brief: Dùng lại hình `tray_banh_chung` ở bài `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he`. Từ khoá tìm ảnh (EN): banh chung
image.alt.en: Two square cakes wrapped in leaves
image.alt.vi: Hai chiếc bánh vuông gói lá

#### option w1_holiday
correct: false
feedback.en: The summer holiday comes on hot days.
feedback.vi: Nghỉ hè đến vào những ngày nắng nóng.
label.en: summer holiday
label.vi: nghỉ hè
image.brief: Dùng lại hình `q3` ở bài `goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien`. Từ khoá tìm ảnh (EN): empty beach blue sea
image.alt.en: A beach by the sea
image.alt.vi: Bãi biển vắng

### w2
id: dde7d3a6-b83b-4888-a5a7-e9d5f9458fc8
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: thoi-tiet-va-cac-mua/mua-xuan-va-mua-he
> ôn bài mua-xuan-va-mua-he, ô Summer
prompt.en: Summer days are short.
prompt.vi: Ngày mùa hè ngắn.
image.brief: Dùng lại hình `explore_summer` ở bài `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he`. Từ khoá tìm ảnh (EN): Delonix regia
image.alt.en: Red flowers on a big tree
image.alt.vi: Hoa đỏ trên cây to
answer: false
hint.en: Think of playing outside on summer evenings.
hint.vi: Em nghĩ tới lúc chơi ngoài sân chiều tối mùa hè nhé.
explanation_correct.en: Summer days are long. It gets dark late.
explanation_correct.vi: Mùa hè ngày dài. Trời tối muộn.
explanation_wrong.en: This is false. In summer, it gets dark late.
explanation_wrong.vi: Câu này sai. Mùa hè, trời tối muộn.
feedback_true.en: Short days come in winter.
feedback_true.vi: Ngày ngắn là vào mùa đông.
> Ôn ý chính ba bài 2 ("Summer days are long.") và ví dụ bắt buộc ô Summer ("it gets dark late"; từ SK-070 lô 2 không còn được đọc: bé dựa vào ý chính ba bài 2 ở Tổng kết, câu chính ô Short days bài 3 ("Winter days are short.") và gợi ý chơi ngoài sân chiều hè; app không đọc câu ví dụ từ vựng); phản hồi nhắc ô Short days bài 3. Hình là hoa phượng (dấu hiệu mùa hè, hình gốc ô Summer bài 2). Không nói vì sao ngày dài, ngày ngắn.
> Gợi ý là một cảnh quen (chơi ngoài sân lúc chiều tối mùa hè), không hỏi "sớm hay muộn".

### w3
id: 5a36679c-f34d-4212-a905-d8dde78bb401
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/con-vat-an-gi
> ôn bài con-vat-an-gi, ô Plant-eaters
prompt.en: A buffalo eats small fish.
prompt.vi: Con trâu ăn cá nhỏ.
image.brief: Dùng lại hình `w1_buffalo` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): water buffalo drinking stream horns
image.alt.en: A water buffalo
image.alt.vi: Con trâu
answer: false
hint.en: Think of a buffalo out on the farm.
hint.vi: Em nghĩ tới con trâu ngoài đồng nhé.
explanation_correct.en: A buffalo eats grass.
explanation_correct.vi: Con trâu ăn cỏ.
explanation_wrong.en: This is false. Buffaloes eat grass all day.
explanation_wrong.vi: Câu này sai. Trâu ăn cỏ cả ngày.
feedback_true.en: A cat likes to eat fish.
feedback_true.vi: Con mèo thích ăn cá.
> Ôn mốc dài (*Gọi tên và nhóm động vật* bài sáu: trâu ăn cỏ, mèo ăn cá). Hình là con trâu bên suối (đúng vật được nói tới, `alt` riêng như chủ đề số bốn), không có cỏ hay cá làm bằng chứng cho phía nào.
> [CẦN KIỂM] Trâu ăn cỏ, không ăn cá (như bài sáu chủ đề số một).

## Học

> Câu hỏi trục: How does the weather change through the year? · Thời tiết đổi thế nào trong một năm?
> Trật tự ô (K5): hai kiểu nơi (bốn mùa, mùa mưa và mùa khô) → quần áo theo mùa → mùa quay lại.
> Bốn ô, theo `_topic.md` mục Bài 6: hai kiểu nơi (bốn mùa; mùa mưa và mùa khô), quần áo theo mùa, mùa quay lại. Hai ô đầu đặt hai cách chia cạnh nhau; không nói "Việt Nam có bốn mùa" hay "Việt Nam có hai mùa". SK-075 (27/11): hai ô đầu thôi gọi theo miền.
> Chữ dạy trước cho Quiz: câu chính và ví dụ hai ô Clothes (q1, q4); câu chính ô Again and again (q2, q5); ví dụ hai ô North (q3: thu mát; lá vàng đã dạy ở bài 3); ví dụ ô North và ô South (q6). Từ SK-070 lô 2 ví dụ không còn được đọc; xem dòng `>` dưới (mỗi câu vẫn có câu chính hay hình để dựa).
> Không bản đồ, không chữ, không người nhìn rõ mặt.
> SK-070 lô 2 (26/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Không câu nào chỉ dựa vào ví dụ: q1, q4 dựa vào câu chính và hình ô "Clothes"; q2, q5 vào câu chính ô "Again and again"; q3 vào ô "Autumn" bài 3 (câu chính "cool, with blue skies", `fact` lá vàng); q6 vào câu chính hai ô "North", "South" và hình bốn mùa. Ví dụ "thu mát, đông lạnh" (ô "North") và "ấm quanh năm" (ô "South") không còn được đọc; `feedback_true` câu q6 bài 4 vẫn nói "warm all year" sau khi bé chọn. Câu w2 ("Summer days are short.", ôn bài 2) không còn ví dụ "it gets dark late" để dựa: bé dựa vào ý chính ba bài 2 (Tổng kết) và câu chính ô "Short days" bài 3 (app không đọc câu ví dụ từ vựng). Bảng hệ quả ở SK-070 mục "Content-editor lô 2".

### explore
id: d4d8ae78-4160-4bf6-b514-3d6e120498fc
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_north
label.en: Four seasons
label.vi: Bốn mùa
color: nau_dat
sentence.en: In some places, the weather has four seasons.
sentence.vi: Có nơi, thời tiết một năm có bốn mùa.
fact.en: Some winters are colder than a freezer!
fact.vi: Có nơi mùa đông còn lạnh hơn cả ngăn đá tủ lạnh!
> [CẦN KIỂM] Ngăn đá tủ lạnh để khoảng âm mười tám độ C; ở những nơi rất lạnh (ví dụ vùng Alaska, Siberia) mùa đông thường lạnh hơn mức đó. Nguồn (đã mở 26/11): US Food and Drug Administration, "Are You Storing Food Safely?", https://www.fda.gov/consumers/consumer-updates/are-you-storing-food-safely ("The freezer temperature should be 0° F (-18° C)."); National Weather Service Fairbanks, "January temperature rankings" (PDF), https://www.weather.gov/media/afg/climate/Fairbanks_Rankings_Temp_Jan.pdf ("Normal Temperature: -7.9", độ F, tức khoảng âm hai mươi hai độ C). Ghép hai trang, cả hai đỡ đủ phần của mình. SK-111 giữ cờ: dòng số liệu (độ C); nguồn đỡ, chờ người kiểm.
> So với vật bé quen (ngăn đá, như gợi ý câu w1 bài 1). Ví dụ chung của thế giới (G5), không nói miền Bắc có tuyết. Luật 7: hình bốn mùa, không thấy nơi rất lạnh.
> SK-075 (27/11, G5): nhãn cũ "North" · "Miền Bắc", câu chính cũ "The north has four seasons." · "Miền Bắc có bốn mùa.". Key ô giữ `explore_north` (key không đổi). Câu mới tám từ EN, có "weather" để ý chính một ghép đúng ô này; chữ in với `fact` mười bốn từ. `fact` "Some winters…" vẫn khớp (nơi có bốn mùa có mùa đông). Ví dụ ba (không đọc) thêm Luân Đôn.
image.brief: Dùng lại hình `explore_seasons` ở bài `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he`.
image.alt.en: Four pictures from one year
image.alt.vi: Bốn hình trong một năm
examples.1.en: warm spring, hot summer
examples.1.vi: xuân ấm, hè nóng
examples.2.en: cool autumn, cold winter
examples.2.vi: thu mát, đông lạnh
examples.3.en: like Hanoi or London
examples.3.vi: như Hà Nội hay Luân Đôn
> Hình gốc là hình ghép bốn ô ở bài 2 (bảng `_topic.md` ghi "ghép, không tìm"), nên brief dùng lại không có dòng từ khoá (nếu có, máy coi là phần cần tìm mới).
> Màu `nau_dat` trùng nhóm "Cold winter" (trước SK-075 "Winter in the north") ở kệ Chơi.

#### group explore_south
label.en: Rainy and dry
label.vi: Mùa mưa, mùa khô
color: cham
sentence.en: Some warm places have rainy and dry seasons.
sentence.vi: Có nơi ấm áp một năm có mùa mưa và mùa khô.
fact.en: Snails like damp, wet places.
fact.vi: Những chú ốc sên thích nơi ẩm ướt.
> Đã kiểm SK-111 (Missouri Department of Conservation, BBC Science Focus) Ốc sên trên cạn ưa chỗ ẩm, mát, bò dễ hơn trên mặt ướt. Nguồn (đã mở 26/11): Missouri Department of Conservation, "Land Snails and Slugs", https://mdc.mo.gov/discover-nature/field-guide/land-snails-slugs ("land snails are sensitive to dry conditions, so they are usually found in moist, shady, cool locations"); BBC Science Focus, "Why do so many snails appear on pavements?", https://www.sciencefocus.com/nature/why-do-so-many-snails-appear-on-pavements/ ("Snails find it much easier to move on wet surfaces than dry ones.").
> Đổi 26/11 (chốt nguồn): bản trước "Snails like to come out on rainy days." · "Những chú ốc sên thích bò ra ngoài vào ngày mưa." chỉ đỡ một phần (MDC chỉ nói ưa ẩm). Ví dụ chung của thế giới (G5). Không nói "ếch kêu sau mưa" (bài học lô 1 mục 3) và không lặp ý "ếch ngủ chờ mưa" của `fact` ô "Dry season" bài 4. Không rủ bé bắt ốc. Luật 7: hình mưa to và đường nắng, không thấy ốc.
image.brief: [sơ đồ ghép ảnh] Hai ảnh đã có, cắt cùng cỡ, đặt cạnh nhau thành một hàng, giữa hai ô có khe hở mỏng màu nền: mưa to trên phố `explore_rainy_season` ở bài `thoi-tiet-va-cac-mua/mua-mua-va-mua-kho` (bên trái), con đường khô dưới nắng `explore_dry_season` ở bài `thoi-tiet-va-cac-mua/mua-mua-va-mua-kho` (bên phải); không bản đồ, không chữ, không mũi tên, không viền nét quanh ô.
image.alt.en: Heavy rain and a sunny road
image.alt.vi: Mưa to và con đường nắng
examples.1.en: warm all year
examples.1.vi: ấm quanh năm
examples.2.en: rain in the afternoon
examples.2.vi: mưa vào buổi chiều
examples.3.en: like Ho Chi Minh City or northern Australia
examples.3.vi: như Thành phố Hồ Chí Minh hay miền bắc nước Úc
> SK-075 (27/11, G5): nhãn cũ "South" · "Miền Nam", câu chính cũ "The south has rainy and dry seasons." · "Miền Nam có mùa mưa và mùa khô.". Key ô giữ `explore_south`. Câu mới là ý chính một bài 4 (bài ôn nhắc lại), tám từ EN; chữ in với `fact` mười ba từ. Ví dụ ba (không đọc) thêm miền bắc nước Úc.
> Hình ghép mới của bài này (một trong ba hình ghép của chủ đề, `_topic.md` Quy ước hình số một). Brief không có dòng `Từ khoá tìm ảnh (EN)` vì cả hai phần là hình dùng lại; chỉ hai key của hai phần nằm trong backtick.
> [CẦN KIỂM] Nơi có mùa mưa, mùa khô (miền Nam Việt Nam, miền bắc nước Úc) ấm quanh năm; mưa mùa mưa thường tới buổi chiều (như bài 4).

#### group explore_clothes
label.en: Clothes
label.vi: Quần áo theo mùa
color: vang_hoe
sentence.en: Thin clothes for hot days, coats for cold.
sentence.vi: Ngày nóng mặc đồ mỏng, ngày lạnh mặc áo khoác.
fact.en: Light clothes feel cooler in the sun.
fact.vi: Quần áo sáng màu mặc nắng thấy mát hơn.
> [CẦN KIỂM] SK-162 (10/12): vải sáng màu hấp thụ ít nắng hơn vải tối nên mặc mát hơn (so sánh quần áo sáng và tối màu).
> Đã kiểm SK-111 (US National Weather Service, Frontiers for Young Minds) Màu sáng hắt lại nhiều ánh nắng hơn màu tối. Nguồn (đã mở 26/11): US National Weather Service, "During a Heat Wave", https://www.weather.gov/safety/heat-during ("Wear lightweight, loose fitting, light-colored clothing to reflect heat and sunlight."); Frontiers for Young Minds, https://kids.frontiersin.org/articles/10.3389/frym.2023.1113553 ("The white car reflects a bigger amount of the incoming solar radiation"; trang nói xe, cùng nguyên lý).
> Đổi 26/11 (chốt nguồn): bản trước "White clothes stay cooler in the sun." · "Quần áo trắng mặc dưới nắng mát hơn." chỉ đỡ một phần (một trang là lời khuyên, một trang nói xe); câu mới sát chữ NWS. "Light-coloured" là một từ (gạch nối); EN năm từ, chữ in mười ba. Không chữ "cold days to hot days" của câu q4 (DOK 2). Không trùng câu ví dụ từ `clothes`, `t_shirt`. Luật 7: hình ba chiếc áo; câu nói chung về màu sáng, không tả áo nào trong hình.
image.brief: [sơ đồ ghép ảnh] Ba ảnh đồ vật đã có, cắt vuông cùng cỡ, giữa các ô có khe hở mỏng màu nền; hai ô trên: áo phao `explore_cold` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay` (trên trái), áo tay dài `q4_long_sleeve` (trên phải); một ô dưới ở giữa: áo cộc tay `tray_tshirt` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`; đọc theo hàng vẫn từ dày tới mỏng. Bản 2:1 của từ `clothes` giữ một hàng ba ô cùng thứ tự. Không người mặc, không chữ, không mũi tên, không viền nét quanh ô.
image.alt.en: A coat, a shirt and a T-shirt
image.alt.vi: Áo khoác, áo tay dài và áo cộc tay
examples.1.en: a raincoat for rainy days
examples.1.vi: áo mưa cho ngày mưa
examples.2.en: a scarf for winter
examples.2.vi: khăn len cho mùa đông
examples.3.en: a hat for the sun
examples.3.vi: nón cho ngày nắng
> Câu chính chốt ở `_topic.md` (câu rút gọn, không động từ); nghe tự nhiên khi đọc kèm hình ba chiếc áo.
> Ba bộ đồ trong hình xếp từ lạnh tới nóng, đúng thứ tự câu q4 (q4 là áp dụng, bé đã thấy dải này ở ô Học).

#### group explore_again
label.en: Again and again
label.vi: Lại về
color: gi_dong
sentence.en: Spring comes back every year.
sentence.vi: Năm nào mùa xuân cũng quay lại.
fact.en: Many birds come back every year.
fact.vi: Mỗi năm, nhiều loài chim lại bay về.
> (đã bỏ, SK-162: bỏ chữ "swallows" để K14; `fact` nay là điều chung, không số liệu; cờ dưới đây nói chim én, chỉ còn giá trị lịch sử) Nhiều chim én quay về chỗ làm tổ cũ năm này qua năm khác, có khi dùng lại tổ cũ. Nguồn (đã mở 26/11): Rutgers Cooperative Extension, FS1378, https://extension.rutgers.edu/FS1378/ ("individuals often return to the same nesting sites year after year."); US Fish & Wildlife Service, "Nuisance swallows", https://fws.gov/story/nuisance-swallows ("they may use old nests" · "old nests can be reused … before the birds arrive from winter migration"). Nguồn nói én ở Bắc Mỹ. **Đỡ một phần** (tester lô 2 góp ý 8): trang mở được cho máy (Rutgers) nói "nesting sites", chữ "old nests" chỉ ở trang FWS chặn máy; người duyệt mở FWS bằng trình duyệt. SK-111 giữ cờ: nguồn đỡ một phần (SK-082 đã liệt kê).
> Đổi 26/11 (chốt nguồn): bản trước "Each spring, swallows return to old nests." · "Mỗi mùa xuân, chim én lại bay về tổ cũ." quá tuyệt đối (nguồn nói "often", "may").
> `fact` thêm một ví dụ "mùa quay lại" (ý chính hai) bằng con vật, không chép ví dụ "after winter, spring again" và chữ câu q2 ("The seasons come back every year."). Nối với `fact` ô "Back to school" bài 5 (chim bay đi khi hè qua). Luật 7: ảnh cành hoa đào, không thấy chim.
image.brief: Dùng lại hình `explore_spring` ở bài `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he`. Từ khoá tìm ảnh (EN): Prunus persica blossom
image.alt.en: Pink blossoms on a branch
image.alt.vi: Cành hoa màu hồng
examples.1.en: flame trees every summer
examples.1.vi: hè nào phượng cũng nở
examples.2.en: after winter, spring again
examples.2.vi: hết đông lại đến xuân
examples.3.en: rain every rainy season
examples.3.vi: mùa mưa nào cũng có mưa chiều
> Ảnh hoa đào thay "vòng mùa" (không có ảnh thật cho vòng mùa; `_topic.md` mục Lệch). Ví dụ một nhắc nơi có bốn mùa, ví dụ ba nhắc nơi có mùa mưa.
> SK-075 (27/11): câu chính cũ "Peach trees bloom again every spring." · "Mùa xuân nào hoa đào cũng lại nở." không chung từ nào với ý chính hai (`no_shared_words`). Câu mới năm từ EN, chung `com`, `back`, `year`; chữ in với `fact` mười hai từ. Ảnh cành hoa đào vẫn là dấu hiệu mùa xuân bé học ở bài 2 (luật 7: câu không tả ảnh). `fact` chim én giữ (ví dụ nơi khác, G5). Câu q5 ("Peach trees bloom again. Which season is back?", DOK 2) nay là suy luận thật: hoa đào nở mùa xuân (bài 2) cộng ý mùa quay lại; trước đây câu chính ô này gần như là đáp án. Câu q2 (DOK 1) nhớ lại câu chính này.

### new_words
id: 56255473-356e-403e-8e54-5d4144559a1a
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: change, warm

## Chơi

> SK-080 đợt 1 (content-editor 29/11 chiều, nháp AI): ráp hình `arrange_board` `cycle` "Vòng bốn mùa", đúng layout ghi chờ ở SK-071 bước 2. Bốn ô theo chiều mũi tên: Mùa xuân (ô mốc, đặt sẵn như câu q4 bài 3) → Mùa hè → Mùa thu → Mùa đông → về Mùa xuân. Ba thẻ bé đặt. App tự vẽ bốn mũi tên, Explorer không nhãn mũi tên.
> Bài cuối chủ đề (bậc 4) theo bảng bậc nên có bốn tới năm thẻ; vòng bốn mùa chỉ có bốn ô, một ô phải là ô mốc (quyết định 7), nên còn ba thẻ. Thẻ lấy từ bài 1, 2, 3 (ráp hình lớn từ nhiều bài). Không thêm vòng mùa mưa, mùa khô (SK-080 chưa có hai vòng trên một bảng). PM xem bậc.
> Chế độ từng ô một: ô Mùa hè sáng trước (ngay sau ô mốc). `feedback` mỗi thẻ tả thời tiết của mùa đó (bé nối nóng → mát → lạnh), không nói ô nào.
> Trò chơi dùng ngay ý chính một (thời tiết đổi theo mùa) và hai (năm nào các mùa cũng quay lại), sửa `same_weather_all_year`. Ý chính ba (mặc theo mùa) có thẻ áo khoác ở ô Mùa đông.
> Bỏ khay cũ (SK-078): mọi món là "Dùng lại hình" bài 1 hay chủ đề số một; grep 29/11 không bài nào trỏ khoá khay bài này. Ý "mùa mưa, mùa khô" còn ở ô Học "Rainy and dry" và câu q6.
> Câu q5 ("Peach trees bloom again. Which season is back?") dùng ảnh hoa đào: ô mốc Mùa xuân của bảng cũng là hoa đào, nên bé đã thấy hoa đào gắn với mùa xuân ngay trước Quiz (bài 2 cũng đã dạy). Tester xem câu q5 còn là suy luận không.

### arrange
id: c4508626-abf1-4d67-a72e-29e3a548908b
type: arrange_board
version: 1
layout: cycle
prompt.en: How do the seasons go round?
prompt.vi: Các mùa nối nhau thành vòng thế nào?
fixed: arrange_s1
messages.start.en: Spring is here. Tap the next season.
messages.start.vi: Mùa xuân đây rồi. Em chạm vào mùa tiếp theo nhé.
messages.done.en: Then spring comes back again!
messages.done.vi: Rồi mùa xuân lại quay về!

#### slot arrange_s1
answer: arrange_spring

#### slot arrange_s2
answer: arrange_summer

#### slot arrange_s3
answer: arrange_autumn

#### slot arrange_s4
answer: arrange_winter

#### card arrange_spring
label.en: Spring
label.vi: Mùa xuân
image.brief: Dùng lại hình `explore_spring` ở bài `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he`. Từ khoá tìm ảnh (EN): Prunus persica blossom
image.alt.en: Pink blossoms on a branch
image.alt.vi: Cành hoa màu hồng

#### card arrange_summer
label.en: Summer
label.vi: Mùa hè
image.brief: Dùng lại hình `explore_summer` ở bài `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he`. Từ khoá tìm ảnh (EN): Delonix regia
image.alt.en: Red flowers on a big tree
image.alt.vi: Hoa đỏ trên cây to
feedback.en: Red flowers and long, hot days. When do they come?
feedback.vi: Hoa đỏ, ngày dài và nóng. Lúc nào thì đến nhỉ?

#### card arrange_autumn
label.en: Autumn
label.vi: Mùa thu
image.brief: Dùng lại hình `q4_yellow` ở bài `thoi-tiet-va-cac-mua/mua-thu-va-mua-dong`. Từ khoá tìm ảnh (EN): autumn leaf on branch
image.alt.en: A yellow leaf on a branch
image.alt.vi: Chiếc lá vàng trên cành
feedback.en: A yellow leaf. Do the hot days come first?
feedback.vi: Một chiếc lá vàng. Ngày nóng có đến trước không nhỉ?

#### card arrange_winter
label.en: Winter
label.vi: Mùa đông
image.brief: Dùng lại hình `explore_cold` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): winter coat hanger
image.alt.en: A warm coat on a hanger
image.alt.vi: Chiếc áo khoác ấm trên móc
feedback.en: A thick coat for cold days. What comes before the cold?
feedback.vi: Áo dày cho ngày lạnh. Trước ngày lạnh là mùa nào nhỉ?
> Explorer không đọc chữ: thẻ chỉ có ảnh (dấu hiệu mùa bé học ở bài 2, 3: hoa đào, hoa phượng, lá vàng, áo khoác), `label` là tên mùa app đọc sau khi chạm. `prompt` sáu từ, `start` hai câu ba và bốn từ, `done` năm từ. Chữ mới **cần clip** EN và VI: `prompt`, `start`, `done`, bốn `label` (nếu khoá mới không dùng lại clip cũ), ba `feedback`.
> E2 (content-editor 29/11 tối; tester E1e SK-071 mục 7): ba `feedback` cũ ("Summer days are hot and long." …) chỉ nhắc lại tên mùa của thẻ. Câu mới theo luật `feedback` của bảng ráp (tả điều nhìn thấy, không nói ô nào): câu đầu chỉ dấu hiệu trên ảnh (hoa đỏ, lá vàng, áo dày), câu sau là câu hỏi về thứ tự (cái gì đến trước), để bé tự nghĩ chỗ của thẻ trên vòng; không nói tên mùa, không nói "ô thứ hai", không nói thẻ nào đúng. Mỗi câu EN tối đa sáu từ. Cần clip EN và VI cho ba `feedback`.
> Khoa học (kiến thức phổ thông, content-editor E2 bỏ cờ): ở nơi có bốn mùa, lá vàng là dấu hiệu mùa thu; hoa phượng nở mùa hè (bài 2, ô "Summer"); hoa đào nở mùa xuân (bài 2, ô "Spring"); áo khoác dày cho mùa đông lạnh.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q5; ba lựa chọn), `true_false` (q2 Đúng, q3 Đúng, q6 Sai), `order_sequence` (q4, ba thẻ, một thứ tự đúng). Chữ câu hỏi, đáp án, lựa chọn chốt ở `_topic.md` mục Khung Quiz. *(q3 đổi SC → TF 29/11 tối, SK-081; mục Khung Quiz ở `_topic.md` chưa sửa theo, xem dòng `>` câu q3.)*
> Hình câu `single_choice` và `order_sequence` là hàng rào tre trung tính. Câu nào cũng tự đủ nghĩa khi chỉ nghe.

### q1
id: 4a2368dd-91de-44fc-bbfe-de859ea15e7c
format: single_choice
version: 1
dok: 1
> dựa trên ô Clothes
prompt.en: Which one do you wear on cold days?
prompt.vi: Ngày lạnh, em mặc gì?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of a cold, windy day.
hint.vi: Em nghĩ tới một ngày gió lạnh nhé.
explanation_correct.en: Yes! A warm coat keeps you warm.
explanation_correct.vi: Đúng rồi! Áo khoác ấm giữ ấm cho em.
explanation_wrong.en: The answer is the warm coat.
explanation_wrong.vi: Đáp án là áo khoác ấm.
> E2 (content-editor 29/11 tối, nháp AI; SK-082 danh sách E2 #5 bài 6 · q1): đổi "hot days" → "cold days" để nhãn đáp án là "warm coat" (từ core `warm`). Giữ ý ba (mặc theo mùa), ô q1, `single_choice`, DOK 1, ba lựa chọn. Khăn len (cũng giữ ấm, sẽ thành hai đáp án) đổi sang nón lá (che nắng). Áo khoác là thẻ "Winter" của bảng ráp, nên đáp án là ảnh bé vừa gặp; áo cộc tay, nón lá bé gặp từ bài 1. Đổi chữ: `prompt`, `hint`, hai `explanation`, nhãn `q1_coat` ("coat" → "warm coat"), `feedback` áo cộc tay; lựa chọn mới `q1_hat` thay `q1_scarf` (dùng lại ảnh, không chỗ nào trỏ khoá này).
> Ghi chú câu cũ: DOK 1: nhớ lại ô Clothes (câu chính; từ 29/11 Chơi là vòng bốn mùa, không còn kệ đồ mặc, chỉ còn thẻ áo khoác). Ba đồ mặc khác hẳn dáng, cả ba bé đã gặp từ bài 1.

#### option q1_coat
correct: true
label.en: warm coat
label.vi: áo khoác ấm
image.brief: Dùng lại hình `explore_cold` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): winter coat hanger
image.alt.en: A warm coat on a hanger
image.alt.vi: Chiếc áo khoác ấm trên móc

#### option q1_hat
correct: false
feedback.en: A conical hat shades you from the sun.
feedback.vi: Nón lá che nắng cho em.
label.en: conical hat
label.vi: nón lá
image.brief: Dùng lại hình `w1_hat` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Ảnh là nhiều chiếc nón lá treo thành hàng. Từ khoá tìm ảnh (EN): Vietnamese conical hat non la
image.alt.en: Conical hats hanging in rows
image.alt.vi: Những chiếc nón lá treo thành hàng
> SK-114 vòng 3 (content-editor 01/12, nháp AI): mục chọn ảnh `q1.q1_hat` `same_as` `w1_hat` (nhiều chiếc nón treo), nên `alt` đổi sang số nhiều như `tray_hat` (F3); ngoài ba chỗ pm nêu, grep thấy thêm chỗ này. Nhãn và `feedback` giữ số ít: câu "Which one do you wear on cold days?" so từng món đồ mặc.

#### option q1_tshirt
correct: false
feedback.en: A T-shirt is for hot days.
feedback.vi: Áo cộc tay để mặc ngày nóng.
label.en: T-shirt
label.vi: áo cộc tay
image.brief: Dùng lại hình `tray_tshirt` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): plain t-shirt
image.alt.en: A short-sleeved T-shirt
image.alt.vi: Chiếc áo cộc tay

### q2
id: 7b513677-91df-442c-8327-d00c57e8c96c
format: true_false
version: 1
dok: 1
> dựa trên ô Again and again
prompt.en: The seasons come back every year.
prompt.vi: Năm nào các mùa cũng quay lại.
image.brief: Dùng lại hình `explore_spring` ở bài `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he`. Từ khoá tìm ảnh (EN): Prunus persica blossom
image.alt.en: Pink blossoms on a branch
image.alt.vi: Cành hoa màu hồng
answer: true
hint.en: Think of the flowers you see each year.
hint.vi: Em nghĩ tới những loài hoa năm nào em cũng thấy nhé.
explanation_correct.en: Yes! After winter, spring comes again.
explanation_correct.vi: Đúng rồi! Hết mùa đông lại đến mùa xuân.
explanation_wrong.en: This is true. Each season comes round again.
explanation_wrong.vi: Câu này đúng. Mùa nào rồi cũng quay lại.
feedback_false.en: These pink blossoms open again each year.
feedback_false.vi: Năm nào những bông hoa hồng này cũng lại nở.
> DOK 1: nhớ lại ý chính hai và ô Again and again. Hình là cành hoa đào (dấu hiệu quay lại mỗi năm, hình ô Again and again). Câu khẳng định, đáp án Đúng.

### q3
id: 5547e716-c769-4fe1-9dad-c0972d0ca8e9
format: true_false
version: 1
dok: 1
> ôn bài mua-thu-va-mua-dong, ô Autumn
prompt.en: Some leaves turn yellow in autumn.
prompt.vi: Mùa thu, có cây lá chuyển vàng.
image.brief: Dùng lại hình `q4_yellow` ở bài `thoi-tiet-va-cac-mua/mua-thu-va-mua-dong`. Từ khoá tìm ảnh (EN): autumn leaf on branch
image.alt.en: A yellow leaf on a branch
image.alt.vi: Chiếc lá vàng trên cành
answer: true
hint.en: Think of cool days with blue skies.
hint.vi: Em nghĩ tới những ngày mát, trời xanh trong nhé.
explanation_correct.en: Yes! Yellow leaves are a sign of autumn.
explanation_correct.vi: Đúng rồi! Lá vàng là một dấu hiệu của mùa thu.
explanation_wrong.en: This is true. Yellow leaves mean autumn.
explanation_wrong.vi: Câu này đúng. Lá vàng là dấu hiệu mùa thu.
feedback_false.en: In autumn, some leaves turn yellow, then fall.
feedback_false.vi: Mùa thu, có lá chuyển vàng rồi rụng.
> SK-081 (29/11 tối, nháp AI): đổi `single_choice` (hoa đào, lá vàng, hoa phượng) → `true_false`, cùng ý, cùng vai (Hiểu, DOK 1), để dãy sáu format khác bài 5 (trước cả hai bài là SC · TF · SC · OS · SC · TF). Câu khẳng định, đáp án Đúng. Không dùng câu "hoa đào nở mùa thu" (Sai) vì sẽ lộ đáp án câu q5 (hoa đào, mùa xuân). Hình lá vàng (trước là lựa chọn đáp án; số chỗ dùng ảnh trong bài không đổi). Bỏ hai lựa chọn hoa đào, hoa phượng (ảnh "Dùng lại hình", không bài nào trỏ khoá của câu này). Chữ mới **cần clip**: `prompt`, `explanation_wrong`, `feedback_false` (EN, VI).
> DOK 1: nhớ lại bài 3 (ô Autumn: câu chính, `fact` lá vàng; câu q2). [CẦN KIỂM] Lá vàng là dấu hiệu mùa thu ở nơi có bốn mùa (bài 3).

### q4
id: d77c5ccd-cf7a-4158-adb0-81150b29770a
format: order_sequence
version: 1
dok: 2
> dựa trên ô Clothes (hình ba chiếc áo từ dày tới mỏng)
prompt.en: Order from cold days to hot days.
prompt.vi: Em xếp từ ngày lạnh tới ngày nóng nhé.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
answer: q4_coat, q4_long_sleeve, q4_tshirt
hint.en: Start with the warmest clothes.
hint.vi: Em bắt đầu từ chiếc áo ấm nhất nhé.
explanation_correct.en: Yes! Thick for cold, thin for hot.
explanation_correct.vi: Đúng rồi! Trời lạnh mặc dày, trời nóng mặc mỏng.
explanation_wrong.en: The order is coat, long-sleeved shirt, T-shirt.
explanation_wrong.vi: Thứ tự là áo khoác, áo tay dài, rồi áo cộc tay.
> DOK 2: so sánh ba chiếc áo theo độ dày, xếp theo thời tiết. Một chiều (lạnh tới nóng), không phải vòng. Đúng một thứ tự đúng.
> Gợi ý chỉ nhắc một đầu dải (áo ấm nhất), không gọi tên cả hai đầu (`_topic.md` Lỗi hay gặp số 19). Thẻ trong file không theo thứ tự đúng.

#### item q4_tshirt
label.en: T-shirt
label.vi: áo cộc tay
image.brief: [ảnh] → designer (SK-162 vòng 2, L15): một chiếc áo cộc tay trơn màu, khác `tray_tshirt` (màu hoặc góc khác), trải phẳng hoặc trên móc, ảnh dọc cho thẻ xếp thứ tự; không người mặc, không chữ, không hình in, không nhãn hiệu; chỉ CC0, PD, CC BY. Thay ảnh dùng lại để hết `option_and_card` với `q1_tshirt`. Từ khoá tìm ảnh (EN): plain t-shirt flat; short sleeve shirt
image.alt.en: A short-sleeved T-shirt
image.alt.vi: Chiếc áo cộc tay

#### item q4_coat
label.en: coat
label.vi: áo khoác
image.brief: [ảnh] → designer (SK-162 vòng 2, L15): một chiếc áo khoác dày trơn màu, khác `explore_cold` (màu hoặc góc khác), trên móc hoặc trải phẳng, ảnh dọc cho thẻ xếp thứ tự; không người mặc, không chữ, không nhãn hiệu; chỉ CC0, PD, CC BY. Thay ảnh dùng lại để hết `option_and_card` với `q1_coat`. Từ khoá tìm ảnh (EN): winter coat hanger; padded jacket
image.alt.en: A thick coat
image.alt.vi: Chiếc áo khoác dày

#### item q4_long_sleeve
label.en: long-sleeved shirt
label.vi: áo tay dài
image.brief: [ảnh] Một chiếc áo sơ mi tay dài trơn màu, vải vừa (không dày như áo khoác), dưới ánh đèn xanh (áo trông màu xanh), thấy thân áo và hai tay áo dài, không thấy móc (khung cắt bỏ cổ, vai và chữ in nổi trên móc; khung vuông có thể mất cổ tay áo); không người mặc, không chữ, không hình in, không nhãn hiệu. Từ khoá tìm ảnh (EN): long sleeve shirt
image.alt.en: A long-sleeved shirt
image.alt.vi: Chiếc áo tay dài
> Hình gốc áo tay dài của chủ đề (key `q4_long_sleeve` ở bảng Hình dùng chung của `_topic.md`). Hình ghép `explore_clothes` dùng ảnh này.
> Ba thẻ cùng kiểu ảnh (áo trên nền trơn hoặc trên móc), cắt vuông cùng cỡ.

### q5
id: 15c3e538-434b-4140-8c87-298abbf77553
format: single_choice
version: 2
> `version` 1 → 2 (SK-162, 10/12, G5): bỏ "bloom" và gợi ý Tết (chữ chỉ Việt Nam); câu hỏi giờ dựa trên ô Again and again và bài 2 (cây đào có hoa vào mùa xuân). Đáp án vẫn mùa xuân.
dok: 2
> ôn bài mua-xuan-va-mua-he, ô Spring (cây đào có hoa vào mùa xuân) và dựa trên ô Again and again
prompt.en: Peach trees have flowers again. Which season is back?
prompt.vi: Cây đào lại có hoa. Mùa nào đã trở lại?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of warm days after the cold.
hint.vi: Em nghĩ tới những ngày ấm sau mùa lạnh nhé.
explanation_correct.en: Yes! Spring brings new leaves and flowers.
explanation_correct.vi: Đúng rồi! Mùa xuân có lộc non và hoa nở.
explanation_wrong.en: The answer is spring. Peach trees have flowers then.
explanation_wrong.vi: Đáp án là mùa xuân. Lúc ấy cây đào có hoa.
> DOK 2: áp ý "mùa quay lại" (ô Again and again) vào một dấu hiệu, chọn ảnh dấu hiệu của đúng mùa. Lựa chọn là mùa: ảnh là dấu hiệu cụ thể (lộc non, trời thu, phố mùa đông trong sương mù), `label` gọi tên mùa. Không ảnh hoa đào nào trong ba lựa chọn (chữ "Peach trees" đã ở `prompt`).
> Gợi ý trỏ tới cảnh quen (chuẩn bị Tết), không gọi tên mùa. Phản hồi nói về dấu hiệu trên ảnh bé chọn.
> (đã bỏ phần Tết ở gợi ý, SK-162) [CẦN KIỂM] Hoa đào nở cuối đông, đầu xuân; bé có thể nghĩ tới mùa đông vì dịp Tết ở miền Bắc thường còn rét (`_topic.md` Còn mở số hai). Phản hồi của lựa chọn mùa đông không nói "đào không nở mùa đông".

#### option q5_spring
correct: true
label.en: spring
label.vi: mùa xuân
image.brief: Dùng lại hình `explore_buds` ở bài `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he`. Từ khoá tìm ảnh (EN): leaf buds spring
image.alt.en: Tiny light-green leaves on a twig
image.alt.vi: Những chiếc lá nhỏ màu xanh nhạt trên cành

#### option q5_autumn
correct: false
feedback.en: Autumn is cool, with clear blue skies.
feedback.vi: Mùa thu trời mát, bầu trời xanh trong.
label.en: autumn
label.vi: mùa thu
image.brief: Dùng lại hình `explore_autumn` ở bài `thoi-tiet-va-cac-mua/mua-thu-va-mua-dong`. Từ khoá tìm ảnh (EN): blue sky trees
image.alt.en: Trees under a clear blue sky
image.alt.vi: Hàng cây dưới bầu trời xanh trong

#### option q5_winter
correct: false
feedback.en: Winter mornings are cold and foggy.
feedback.vi: Sáng mùa đông trời lạnh và có sương mù.
label.en: winter
label.vi: mùa đông
image.brief: Dùng lại hình `explore_winter` ở bài `thoi-tiet-va-cac-mua/mua-thu-va-mua-dong`. Từ khoá tìm ảnh (EN): fog in Hanoi
image.alt.en: A foggy winter street
image.alt.vi: Phố mùa đông trong sương mù
> `feedback` đổi 18/11 cho khớp ảnh mới (phố Hà Nội trong sương mù, không người): nói dấu hiệu trên ảnh, không gọi tên đáp án.

### q6
id: 447db139-6304-4039-be5a-f754a19024ea
format: true_false
version: 1
dok: 2
misconception: same_weather_all_year
> dựa trên ô Four seasons (hình ghép bốn mùa) và ô Clothes
prompt.en: The weather changes from season to season.
prompt.vi: Thời tiết thay đổi từ mùa này sang mùa khác.
image.brief: Dùng lại hình `explore_seasons` ở bài `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he`.
image.alt.en: Four pictures from one year
image.alt.vi: Bốn hình trong một năm
answer: true
hint.en: Look at the four pictures closely.
hint.vi: Em nhìn thật kỹ bốn hình nhé.
explanation_correct.en: Each season has its own weather.
explanation_correct.vi: Mỗi mùa có một kiểu thời tiết riêng.
explanation_wrong.en: This is true. Winter is cold, summer is hot.
explanation_wrong.vi: Câu này đúng. Mùa đông lạnh, mùa hè nóng.
feedback_false.en: Each picture shows a different season.
feedback_false.vi: Mỗi hình là một mùa khác nhau.
> E2 (content-editor 29/11 tối, nháp AI; SK-082 danh sách E2 #5 bài 6 · q6): đưa từ core `change` vào câu. Câu cũ "The weather is the same all year." (Sai) viết lại thành câu khẳng định ý đúng, đáp án Đúng; không viết "never changes" (câu phủ định với đáp án Sai là phủ định kép với bé). Giữ key `same_weather_all_year`, ô q6, `true_false`, DOK 2, hình, gợi ý. Bé còn nghĩ "cả năm như nhau" sẽ chạm Sai. Bài nay có q2 Đúng, q3 Đúng, q6 Đúng (không câu TF nào Sai): PM xem; nếu cần cân, đổi q3 sang câu Sai ở lượt sau. `explanation_correct` giữ đúng câu `correction` ở `_topic.md` (không thêm "Yes!", vì câu đứng một mình trên thẻ "Ý sai → Ý đúng", dòng `>` dưới). Đổi chữ: `prompt`, `answer`, `explanation_wrong`, `feedback_false` (thay `feedback_true`).
> Ghi chú câu cũ: câu misconception (`same_weather_all_year`), bằng hình, DOK 2: bé áp ý chính một vào bốn dấu hiệu đã học. Câu chỉ kiểm một việc.
> Hình ghép bốn mùa (đúng vật được nói tới: một năm). Gợi ý trỏ tới bằng chứng nhìn thấy; phản hồi tả hình, không lặp gợi ý.
> `explanation_correct` là đúng câu `correction` ở `_topic.md`, đứng một mình cho thẻ "Ý sai → Ý đúng".
> Câu hỏi nói "the weather" chung, hình là bốn mùa; nơi có mùa mưa, mùa khô cũng làm câu này sai, đã dạy ở ô "Rainy and dry" (trước SK-075 là ô "South").

## Từ vựng

### change
id: efe507a5-ba0a-4828-85b7-164d86ff787f
tier: core
term.en: change
term.vi: thay đổi
example.en: Rainy weather changes to dry, sunny weather.
example.vi: Trời mưa đổi sang trời khô và nắng.
image.brief: Dùng lại hình `explore_south`.
image.alt.en: Heavy rain and a sunny road
image.alt.vi: Mưa to và con đường nắng
> Hình gốc là hình ghép (ô South), nên brief dùng lại không có dòng từ khoá.

### warm
id: 565512c5-f314-451f-9a61-020d14234ef5
tier: core
term.en: warm
term.vi: ấm
example.en: Spring days are warm.
example.vi: Ngày mùa xuân trời ấm.
image.brief: Dùng lại hình `explore_spring` ở bài `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he`. Từ khoá tìm ảnh (EN): Prunus persica blossom
image.alt.en: Pink blossoms on a branch
image.alt.vi: Cành hoa màu hồng
> [CẦN KIỂM] "Spring days are warm" đúng như cách nói chung (bài 2: "days get warmer"); đầu xuân ở Hà Nội có thể còn rét.

### clothes
id: fd020d68-087e-4502-93a5-3cb0fe42098f
tier: extra
term.en: clothes
term.vi: quần áo
example.en: We wear different clothes in each season.
example.vi: Mỗi mùa, mình mặc quần áo khác nhau.
image.brief: Dùng lại hình `explore_clothes`.
image.alt.en: A coat, a shirt and a T-shirt
image.alt.vi: Áo khoác, áo tay dài và áo cộc tay
> Hình gốc là hình ghép (ô Clothes), nên brief dùng lại không có dòng từ khoá.

### t_shirt
id: 851e90a1-8d69-4066-9243-7ad65d423151
tier: extra
term.en: T-shirt
term.vi: áo cộc tay
example.en: I wear a T-shirt on hot days.
example.vi: Ngày nóng, em mặc áo cộc tay.
image.brief: Dùng lại hình `tray_tshirt` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): plain t-shirt
image.alt.en: A short-sleeved T-shirt
image.alt.vi: Chiếc áo cộc tay

## Thưởng

### star_lantern_card
id: bff0710f-fef9-48a7-81be-ebb217c9d9e7
set: weather
rarity: rare
name.en: Star lantern
name.vi: Đèn ông sao
tag.en: Shines at Mid-Autumn
tag.vi: Sáng rực dịp Trung thu
fact.en: It has five points, like a star.
fact.vi: Đèn ông sao có năm cánh như ngôi sao.
image.brief: [hình vẽ] Một chiếc đèn ông sao năm cánh truyền thống bằng giấy cắt (style E), thân giấy đỏ, tua giấy ở bốn cánh dưới, cán tre, thấy rõ cả năm cánh, đặt trên mảnh giấy điệp, nền trơn; không nét viền, không người, không chữ.
image.alt.en: A red paper star lantern
image.alt.vi: Chiếc đèn ông sao bằng giấy đỏ
> Hình tự vẽ (phiên chính duyệt 18/11; designer đang vẽ): ảnh thật hợp lệ duy nhất có nhiều trẻ rõ mặt, crop một chiếc đèn chỉ còn 256 px, mờ ở thẻ thưởng. Ngoại lệ thứ hai của "Hình tự vẽ" sau vòng mười hai tháng (`_topic.md` Quy ước hình số một). Brief theo hình designer đã vẽ (`content/images/own/thoi-tiet-va-cac-mua/mua-lai-ve.reward.star_lantern_card.jpg`); `alt` "A red paper star lantern" khớp hình.
> Thẻ chốt ở `_topic.md`. Đèn ông sao là dấu hiệu mùa thu (ví dụ ô Autumn bài 3), nối bài tổng kết với bộ thẻ `weather`.
> [CẦN KIỂM] Đèn ông sao truyền thống có năm cánh; giọng EN đọc "Mid-Autumn".

## Ghi chú cho hoạ sĩ

- **Hình ghép mới (hai):**
  - `explore_south`: hai ô cạnh nhau, mưa to trên phố `explore_rainy_season` (trái) và con đường khô dưới nắng `explore_dry_season` (phải), cả hai từ bài 4. Dùng ở ô South, từ `change`.
  - `explore_clothes`: ba ô vuông, hai ô trên (áo khoác `explore_cold` bài 1, áo tay dài `q4_long_sleeve` bài này), một ô dưới ở giữa (áo cộc tay `tray_tshirt` bài 1), đọc theo hàng từ dày tới mỏng (bố cục mới 18/11, ô to hơn). Dùng ở ô Clothes; bản 2:1 của từ `clothes` giữ một hàng ba ô.
  - Cả hai: khe hở mỏng màu nền, không viền nét, không chữ, không mũi tên; ghi mục `composed` đủ ghi công từng phần.
- **Ảnh mới (một):** `q4_long_sleeve` (áo sơ mi tay dài dưới ánh đèn xanh, thấy thân áo và hai tay áo dài, không thấy móc, cổ áo; không người mặc; key gốc của cả chủ đề).
- **Hình tự vẽ (một, phiên chính duyệt 18/11):** `star_lantern_card`, đèn ông sao năm cánh giấy cắt style E, đỏ, có tua; không nét viền, không chữ.
- **Ảnh dùng lại trong chủ đề này** (chờ bài gốc xong; key và `alt` theo bảng Hình dùng chung của `_topic.md`):
  - bài 1 `thoi-tiet-hom-nay`: `explore_cold` (kệ Chơi, q1, q4, hình ghép), `tray_scarf` (kệ Chơi, q1), `tray_raincoat`, `tray_boots`, `tray_pillow`, `tray_ball` (kệ Chơi), `tray_tshirt` (kệ Chơi, q1, q4, từ `t_shirt`, hình ghép);
  - bài 2 `mua-xuan-va-mua-he`: `explore_seasons` (ô North, q6), `explore_spring` (ô Again and again, q2, q3, từ `warm`), `explore_summer` (w2, q3), `explore_buds` (q5), `tray_banh_chung` (w1);
  - bài 3 `mua-thu-va-mua-dong`: `explore_autumn`, `explore_winter` (q5);
  - bài 4 `mua-mua-va-mua-kho`: `explore_rainy_season`, `explore_dry_season` (hình ghép ô South).
- **Ảnh dùng lại từ chủ đề khác:** *Gọi tên và nhóm động vật* bài một `w1` (hàng rào tre: hình câu w1, q1, q3, q4, q5), `w1_hat` (nón lá, kệ Chơi; designer kiểm có trông như đồ chơi không, `_topic.md` Đề xuất designer ý 2), bài tám `q3` (bãi biển, w1); *Khủng long* `trai-dat-rat-lau-ve-truoc` `w1_buffalo` (w3). Quả bóng kệ Chơi từ 18/11 dùng `tray_ball` bài 1, không dùng `q1_ball` của *Sinh vật sống ở đâu?* nữa (ảnh có chữ nhãn hiệu). Lá vàng q3 dùng ảnh mới của chủ đề, gốc ở bài 3 `q4_yellow` (18/11).
- **Khung cần kiểm:** q4 ba áo cắt vuông cùng cỡ, cùng kiểu nền, thấy rõ độ dày khác nhau (áo khoác phồng, áo tay dài mỏng vừa, áo cộc tay); q5 ba ảnh cảnh (lộc non chụp gần, hàng cây trời thu, phố mùa đông trong sương mù) phải khác hẳn bằng mắt; q3 ba ảnh khác màu rõ.
- **Màu:** Học: Four seasons (key `explore_north`) `nau_dat`, Rainy and dry (key `explore_south`) `cham`, Clothes `vang_hoe`, Again and again `gi_dong`. Chơi: bảng `arrange_board` không dùng màu nhóm.
- **Chơi `arrange_board` (SK-080, 29/11):** bốn thẻ ảnh chụp crop vuông 1:1 (khung `arrange_card`), chủ thể giữa khung: hoa đào (`explore_spring` bài 2, ô mốc), hoa phượng (`explore_summer` bài 2), lá vàng (`q4_yellow` bài 3), áo khoác ấm (`explore_cold` bài 1). Không ảnh mới, không nền. Ảnh hoa đào là cành gần, hoa phượng là cây to: designer xem ở cỡ thẻ vuông có rõ không.

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (change, warm). Chơi (SK-080, 29/11) `arrange_board` (`arrange`), `layout: cycle`, bốn ô, `fixed: arrange_s1` (Mùa xuân), ba thẻ bé đặt, không nhãn mũi tên; Explorer `one_slot_at_a_time`; `thinking_tool: feedback_loop` ở frontmatter. Khởi động `single_choice` (w1, hai lựa chọn), `true_false` (w2 Sai, w3 Sai). Quiz `single_choice` (q1, q3, q5; ba lựa chọn), `true_false` (q2 Đúng, q6 Sai), `order_sequence` (q4, ba thẻ). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`same_weather_all_year`). Không có `labels` ở câu `true_false`.
- **Thứ tự đúng q4:** `q4_coat`, `q4_long_sleeve`, `q4_tshirt`. Thẻ trong file không theo thứ tự đúng.
- **Màn Chơi, ví dụ để kiểm (SK-080, từng ô một):** ô Mùa xuân hiện sẵn có ghim, ô Mùa hè sáng; chạm Mùa đông → nảy về, đọc "Winter days are cold and short."; chạm Mùa thu → nảy về (lần hai) → thẻ Mùa hè sáng; chạm Mùa hè → vào ô, ô Mùa thu sáng; chạm Mùa thu, rồi Mùa đông → đọc `done`, mũi tên sang Quiz.
- **Khởi động trỏ bài khác:** w1 → `thoi-tiet-va-cac-mua/muoi-hai-thang`, w2 → `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he` (hai bài này phải có id trước khi chạy `ids` bài 6), w3 → `goi-ten-va-nhom-dong-vat/con-vat-an-gi` (đã có id).
- **Hình dùng lại bài 1 tới 4:** brief trỏ sang bài gốc chỉ hợp lệ khi bài gốc đặt đúng key ở bảng Hình dùng chung (`explore_cold`, `tray_scarf`, `tray_raincoat`, `tray_boots`, `tray_pillow`, `tray_tshirt`, `explore_seasons`, `explore_spring`, `explore_summer`, `explore_buds`, `tray_banh_chung`, `explore_autumn`, `explore_winter`, `explore_rainy_season`, `explore_dry_season`). `tray_pillow` dùng đúng từ khoá và `alt` của bài 1 (bảng `alt` ở `_topic.md` đã có dòng này, 17/11).
- **Hình gốc ở bài này:** `explore_south`, `explore_clothes` (hình ghép, mục `composed`), `q4_long_sleeve`, `star_lantern_card` (từ 18/11 là `[hình vẽ]`, mục `own`, `method: "drawn"`, như `explore_months` bài 5; bỏ mục ảnh đèn ông sao đã chọn trong file chọn ảnh).
- **Từ EN có thể ngoài Starters/Movers:** season, suit, autumn, Hanoi, Ho Chi Minh City, peach, bloom, blossoms, flame tree, conical hat, rubber boots, scarf, long-sleeved, buffalo, Tet, banh chung, Mid-Autumn, lantern. Nghe thử giọng EN đọc "Ho Chi Minh City", "Mid-Autumn", "banh chung"; giọng VI đọc "Thành phố Hồ Chí Minh", "áo cộc tay", "ủng cao su".
- **Grep chữ bé nghe (tự kiểm 17/11):** không có chữ nào trong danh sách cấm ở `_topic.md` Lỗi hay gặp số 17.
