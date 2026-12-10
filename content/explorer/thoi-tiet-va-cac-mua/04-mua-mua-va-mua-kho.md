---
id: adf7d86b-7434-4ed8-b039-5e4f627a038c
topic: thoi-tiet-va-cac-mua
slug: mua-mua-va-mua-kho
order: 4
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Rainy and dry seasons
vi: Mùa mưa và mùa khô
> Giữ đúng tên ở `content/syllabus.json` (key `new-weather-and-seasons`, bài số bốn).

## Mục tiêu
en: I can tell rainy and dry seasons apart.
vi: Em phân biệt được mùa mưa và mùa khô.
> Trạng thái: **nháp do AI soạn, chưa duyệt.** Soi Explorer lô E2 (SK-162, content-editor V1, 10/12): bậc sửa tại chỗ (`fact` ô Dry season cho q5, `fact` ô Rice fields bỏ "crops"; không bump).
> Chủ đề mới, không bám Oak; không có lesson Oak nào cho mùa mưa, mùa khô (`_topic.md` mục Nguồn). Mục tiêu "I can…" tự viết.
> Bài core. Sửa `four_seasons_everywhere` ở ý chính một và câu q6 (gắn key).
> SK-075 (27/11, nháp AI, G1–G5): bài thôi nói theo miền. Ý chung: có nơi ấm áp một năm có mùa mưa và mùa khô (khác những nơi có bốn mùa ở bài 2, 3). Câu chính ô "Rainy season" đổi "In the south" thành "In warm places"; câu q6 thôi nói "miền Nam". Thành phố Hồ Chí Minh chỉ còn ở ví dụ ô "Rainy season" (không đọc), đứng cạnh miền bắc nước Úc. Ruộng lúa giữ trong ô Học (không ở tên bài, Mục tiêu, ý chính).

## Ý chính
1.en: Some warm places have rainy and dry seasons.
1.vi: Có nơi ấm áp một năm có mùa mưa và mùa khô.
2.en: Dark clouds often bring rain in the afternoon.
2.vi: Chiều chiều, mây đen thường mang mưa tới.
3.en: The dry season is sunny, with little rain.
3.vi: Mùa khô nắng nhiều, ít mưa.
> K1–K16 (SK-162, 10/12): bậc sửa tại chỗ. K1, K3: ô đầu "Rainy season" câu chính "In warm places, heavy rain falls, then stops." tả điều bé thấy trên ảnh mưa to; tên mùa là nhãn ô. K5: mạch mùa mưa → mây đen → mùa khô → ruộng lúa. K8: ý 1 → ô Rainy season, ý 2 → ô Dark clouds, ý 3 → ô Dry season. K14 dự kiến 0 (bỏ "crops"; season đã học). G5: mọi ô có ví dụ chung nơi khác (`fact`), "Ho Chi Minh City or northern Australia" ở ghi chú; ô Rice fields nay là điều chung (lúa mọc tốt trong nước). K16: 0 số.
> Từ cụ thể tới trừu tượng: cách chia năm ở nơi ấm áp (hai mùa, khác bốn mùa bé vừa học ở bài 2, 3), rồi điều nhìn thấy của từng mùa (mây đen, mưa chiều; nắng, ít mưa).
> SK-075 (27/11): ý chính một cũ "In the south, a year has two seasons." · "Ở miền Nam, một năm có hai mùa." (G2, G5). Ý chính hai cũ "The rainy season often has afternoon rain." · "Mùa mưa hay có mưa vào buổi chiều.": đổi để ghép đúng ô "Dark clouds" (luật ảnh 4). Ý cũ chung ba từ với ô "Rainy season", nên ý một và ý hai cùng nhắm ô đó (`same_best_group`) và ý một rơi vào ô "Dark clouds". Ý mới giữ ý mưa chiều.
> Ghép ý chính (theo `validate --key-points` 28/11): ý một ghép ô "Rainy season" (chung `warm`, `plac`, `rainy`, `season`), ý hai ghép ô "Dark clouds" (chung `dark`, `cloud`, `often`, `afternoon`), ý ba ghép ô "Dry season" (chung năm từ).
> [CẦN KIỂM] Nhiều nơi nhiệt đới ấm quanh năm, một năm chia mùa mưa và mùa khô (ví dụ miền Nam Việt Nam: mùa mưa khoảng tháng Năm tới tháng Mười Một; miền bắc nước Úc: mùa mưa khoảng tháng Mười Một tới tháng Tư); mùa mưa mây đen hay kéo tới và mưa vào buổi chiều, mưa rào rồi tạnh.

## Khởi động

> Hai câu, đúng bảng Khởi động ở `_topic.md`. w1 ôn bài ngay trước (bài 3, ô Winter: mặc áo ấm, quàng khăn). w2 ôn *Những nơi sống trên Trái Đất* bài sáu (mốc dài: ô `explore_dry` "In the dry season, the grass turns yellow."), nối sang chữ "mùa khô" hôm nay. Không nói "miền Nam giống xavan".

### w1
id: ea4af37f-d75b-4a63-9670-2ba96a2377e8
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: thoi-tiet-va-cac-mua/mua-thu-va-mua-dong
> ôn bài mua-thu-va-mua-dong, ô Winter
prompt.en: Which one keeps you warm in winter?
prompt.vi: Mùa đông, cái gì giữ ấm cho em?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of the cold wind in winter.
hint.vi: Em nghĩ tới gió lạnh mùa đông nhé.
explanation_correct.en: Yes! You wrap it around your neck.
explanation_correct.vi: Đúng rồi! Em quàng khăn len quanh cổ.
explanation_wrong.en: The answer is the scarf. It keeps you warm.
explanation_wrong.vi: Đáp án là khăn len. Khăn len giữ ấm cho em.
> Nón lá ở chủ đề này luôn là đồ che nắng; ở đây là lựa chọn sai cho "giữ ấm", không nước đôi (`_topic.md` mục Phần Chơi). Gợi ý nhắc ví dụ "a cold wind blows" của ô Winter bài 3, không trỏ tới câu chính ô. Từ SK-070 lô 2 ví dụ đó không còn được đọc; gió lạnh mùa đông là cảnh bé quen, gợi ý vẫn dùng được.

#### option w1_hat
correct: false
feedback.en: A conical hat keeps the sun off.
feedback.vi: Nón lá dùng để che nắng.
label.en: conical hat
label.vi: nón lá
image.brief: Dùng lại hình `w1_hat` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Ảnh là nhiều chiếc nón lá treo thành hàng. Từ khoá tìm ảnh (EN): Vietnamese conical hat non la
image.alt.en: Conical hats hanging in rows
image.alt.vi: Những chiếc nón lá treo thành hàng
> SK-114 vòng 3 (content-editor 01/12, nháp AI): ảnh `w1_hat` là nhiều chiếc nón treo, nên `alt` đổi sang số nhiều như `tray_hat` (F3). Nhãn "conical hat" · "nón lá" và `feedback` giữ số ít: câu hỏi "Which one keeps you warm in winter?" so từng món đồ (khăn len, áo khoác), nón là một món.

#### option w1_scarf
correct: true
label.en: scarf
label.vi: khăn len
image.brief: Dùng lại hình `tray_scarf` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): knitted wool scarf
image.alt.en: A knitted scarf
image.alt.vi: Chiếc khăn len

### w2
id: 5a097178-5f50-4d96-84a3-f08e59776560
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: noi-song-tren-trai-dat/dong-co-xavan
> ôn bài dong-co-xavan, ô Dry season
prompt.en: Savanna grass turns yellow in the dry season.
prompt.vi: Mùa khô, cỏ ở đồng cỏ xavan chuyển vàng.
image.brief: Dùng lại hình `explore_dry` ở bài `noi-song-tren-trai-dat/dong-co-xavan`. Từ khoá tìm ảnh (EN): savanna dry season
image.alt.en: Grass on the savanna
image.alt.vi: Cỏ ở đồng cỏ xavan
answer: true
hint.en: Think of grass with very little rain.
hint.vi: Em nghĩ xem cỏ sẽ ra sao khi trời rất ít mưa nhé.
explanation_correct.en: Yes! With rain, it turns green again.
explanation_correct.vi: Đúng rồi! Có mưa, cỏ lại xanh tươi.
explanation_wrong.en: This is true. Dry grass turns yellow.
explanation_wrong.vi: Câu này đúng. Cỏ khô thì chuyển vàng.
feedback_false.en: The grass in this picture is dry.
feedback_false.vi: Cỏ trong hình này đã khô rồi.
> `alt` riêng của chủ đề (`_topic.md` bảng Hình của chủ đề khác): `alt` gốc "Yellow grass in the dry season" nói đúng câu hỏi.
> Câu viết lại câu chính ô `explore_dry` của bài đó, không chép. `explanation_correct` dùng lại ý ví dụ ba ô đó ("in the rainy season, grass turns green").

## Học

> Câu hỏi trục: What are the rainy and dry seasons like? · Mùa mưa và mùa khô thế nào?
> Trật tự ô (K5): mùa mưa (mưa to rồi tạnh) → mây đen báo mưa chiều → mùa khô (nắng, ít mưa) → ruộng lúa xanh nhờ mưa.
> SK-075 (27/11): ô "Rainy season" nay nói "ở những nơi ấm áp" thay "ở miền Nam"; các dòng `>` lô 2 ngay dưới giữ làm lịch sử. Câu q6 suy từ câu chính này, hai ô mùa và ý "có nơi bốn mùa" của bài 2.
> Bốn ô: mùa mưa (mưa to rồi tạnh, ở nơi ấm áp), mây đen (mây kéo tới buổi chiều, báo sắp mưa), mùa khô (nắng nhiều, ít mưa), ruộng lúa (mưa làm ruộng xanh). Đúng bốn ô của `_topic.md`.
> Ý "hai mùa" (sửa `four_seasons_everywhere`) ở ý chính một và ví dụ bắt buộc ô Rainy season ("in the south, like Ho Chi Minh City"; từ SK-070 lô 2: "In the south" ở câu chính ô đó; "two seasons" chỉ ở ý chính một, để câu q6 giữ DOK 2). Không ô nào nói "miền Bắc" hay "bốn mùa".
> Mưa ở bài này luôn là mưa rồi tạnh. Không nói ruộng khô hay ruộng gặt vào mùa khô (`_topic.md` mục Lệch). Mùa khô không phải thiên tai: đường khô, cây xanh, mình tưới cây.
> SK-070 lô 2 (26/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Ví dụ bắt buộc "in the south, like Ho Chi Minh City" là chỗ duy nhất ở Học nói nơi của bài; vì `fact` phải là ví dụ chung của thế giới (G5), ý "miền Nam" chuyển vào **câu chính** ô "Rainy season" ("Heavy rain falls, then it stops." → "In the south, heavy rain falls, then stops."), còn `fact` ô đó (từ 26/11, tester lô 2 Nên sửa 6) nói một điều bất ngờ về giọt mưa, không nói "hai mùa", để câu q6 giữ DOK 2. Gợi ý câu q6 EN đổi "Think of Ho Chi Minh City." → "Think of the south." (trỏ vào câu chính mới; gợi ý VI đã nói "miền Nam", giữ). Ba ý khác không chuyển: "bring a raincoat" (câu q1: tên "raincoat" có chữ "rain"), "puddles on the road" (câu q4, DOK 2: suy luận trước, sau từ câu chính "heavy rain falls, then stops"), "we water the plants" (câu q3 gợi ý, câu q5 DOK 2: hiểu biết đời thường, món bình tưới cây ở kệ Chơi). App không đọc câu ví dụ từ vựng (tester lô 2 Nên sửa 1). Ghép ý chính với ô Học tính lại (`KeyPointPictures.match`): kết quả không đổi (ý chính hai ghép ô "Rainy season", ý chính ba ghép ô "Dry season", ý chính một lấy ô "Dark clouds"); ý chính một nay chung hai từ (south, season) với ô "Rainy season" nhưng ô đó đã thuộc ý chính hai có điểm cao hơn. Bảng hệ quả ở SK-070 mục "Content-editor lô 2".

### explore
id: a0f099e7-6e98-4cdc-903b-c5134b6714e1
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_rainy_season
label.en: Rainy season
label.vi: Mùa mưa
color: cham
sentence.en: In warm places, heavy rain falls, then stops.
sentence.vi: Ở những nơi ấm áp, mưa to trút xuống rồi tạnh.
fact.en: Small raindrops are round, like tiny balls.
fact.vi: Những giọt mưa nhỏ tròn như quả bóng tí hon.
> [CẦN KIỂM] Giọt mưa nhỏ (dưới khoảng một mi-li-mét) gần như tròn; giọt to dẹt như cái bánh; không giọt nào có hình giọt nước mắt. Nguồn: NASA Global Precipitation Measurement, "Anatomy of a Raindrop", https://gpm.nasa.gov/science/anatomy-of-a-raindrop (đã mở 26/11: "Small raindrops, less than 1 millimeter in size … retain a roughly rounded shape"); Met Office, "Raindrops and radar", https://www.metoffice.gov.uk/research/weather/observations-research/raindrops-and-radar (đã mở 26/11: "tiny raindrops – those smaller than a millimetre across – are almost perfect spheres."). USGS trả lỗi 405; trang GPM "shape-of-a-raindrop" chỉ có video: không dùng. SK-111 giữ cờ: dòng số liệu (ngưỡng cỡ giọt); nguồn NASA, Met Office đỡ đúng, chờ người kiểm.
> Đổi 26/11 (tester lô 2 Nên sửa 6): bản trước "Many warm places have just two seasons." · "Nhiều nơi ấm áp chỉ có hai mùa." bác thẳng mệnh đề câu q6 ("Every place has four seasons.", DOK 2), ngược cách làm cố ý ở #5/3 (`winter_means_snow`) và #6/4 (`touch_only_hands`). Nay ý "hai mùa" chỉ ở ý chính một (Tổng kết); ở Học bé nghe "In the south" (câu chính) và gặp hai ô "Rainy season", "Dry season", rồi tự suy ra miền Nam không có bốn mùa ở q6. Câu mới là một điều bất ngờ về mưa, ví dụ chung của thế giới (G5). EN bảy từ, chữ in mười lăm. Luật 7: ảnh mưa to thấy vệt mưa, không thấy từng giọt tròn (giọt rơi nhanh trông thành vệt).
> Câu chính đổi 26/11 (SK-070 lô 2): bản cũ "Heavy rain falls, then it stops." · "Mưa to trút xuống, rồi tạnh." không nói nơi; ý "miền Nam" trước chỉ ở ví dụ bắt buộc một. EN tám từ, chữ in câu chính cộng `fact` mười lăm từ. Ảnh mưa to trên phố chụp ở nước ngoài, câu không gọi tên thành phố nào, nên không trái ảnh. Cần hai clip mới cho câu chính.
> SK-075 (27/11, G5): câu chính lô 2 "In the south, heavy rain falls, then stops." · "Ở miền Nam, mưa to trút xuống rồi tạnh." đổi "In the south" thành "In warm places" · "Ở những nơi ấm áp". Vẫn tám từ EN, chữ in mười lăm từ. Câu không nói "hai mùa" (câu q6 giữ DOK 2). Ví dụ một (không đọc) thêm miền bắc nước Úc cạnh Thành phố Hồ Chí Minh. Hai clip mới.
image.brief: [ảnh] Mưa to trên một con phố, thấy rõ vệt mưa rơi và mặt đường ướt; không thấy người, có thể có một chiếc xe đỗ bên lề; nước chỉ ướt mặt đường, không ngập, không cây đổ, không có tia chớp; cắt bỏ biển hiệu và biển số xe, không chữ. Ảnh ngang có khoảng trống để làm khung vuông (Học) và thẻ hai lựa chọn (câu q3). Hình gốc của cả chủ đề (bài 6 ghép lại). Từ khoá tìm ảnh (EN): heavy rain street; rain Ho Chi Minh City street; tropical rain street motorbikes
image.alt.en: Heavy rain on a street
image.alt.vi: Mưa to trên phố
examples.1.en: like Ho Chi Minh City or northern Australia
examples.1.vi: như Thành phố Hồ Chí Minh hay miền bắc nước Úc
examples.2.en: bring a raincoat
examples.2.vi: mang theo áo mưa
examples.3.en: puddles on the road
examples.3.vi: vũng nước trên đường
> Ví dụ một bắt buộc (`_topic.md`): nói nơi bằng lời, không bản đồ. Ví dụ hai dạy trước câu q1, ví dụ ba dạy trước lựa chọn vũng nước câu q4. Câu chính nói "rồi tạnh" (mưa rào, không thiên tai).
> Ảnh thật chụp ở nước ngoài (không có ảnh mưa ở miền Nam hợp luật thấy rõ vệt mưa), nên `brief`, `alt` không nêu tên nơi; ví dụ một vẫn giữ (Quy ước hình số bảy). Sửa brief 18/11 theo ảnh designer chọn.
> [CẦN KIỂM] Mưa mùa mưa ở miền Nam thường là mưa rào to, mưa một lúc rồi tạnh.

#### group explore_dark_clouds
label.en: Dark clouds
label.vi: Mây đen
color: nau_dat
sentence.en: Dark clouds often come in the afternoon.
sentence.vi: Chiều chiều, mây đen kéo tới.
fact.en: Dark clouds look dark because they are thick.
fact.vi: Mây đen nhìn tối vì đám mây rất dày.
> Đã kiểm SK-111 (NOAA JetStream, Scientific American) Mây dày, nhiều giọt nước thì ánh nắng khó xuyên qua, nhìn từ dưới lên thấy tối, xám. Nguồn (đã mở 26/11): NOAA, JetStream, "The Color of Clouds", https://www.noaa.gov/node/10326 ("As clouds thicken, sunlight passing through them will diminish or be blocked, giving the cloud a gray color."); Scientific American, "Why do clouds turn gray before it rains?", https://www.scientificamerican.com/article/why-do-clouds-turn-gray-b/ ("It is the thickness, or height of clouds, that makes them look gray.").
> Không nói "sắp mưa" (ví dụ ba): câu q4 ("What comes after heavy rain?", DOK 2) bé tự suy thứ tự mây đen, mưa, vũng nước từ câu chính ("Dark clouds often come in the afternoon.") và việc bé quen (mây đen kéo tới rồi mưa); app không đọc câu ví dụ từ vựng, `dark_cloud` không ở `term_keys`. Khác `fact` ô "Cloudy" bài 1 (mây là giọt nước) và ô "Winter" bài 3 (sương mù). Hợp ảnh mây đen dày.
image.brief: [ảnh] Mây đen dày kéo tới trên một dòng sông và một cây lớn ven bờ, trời tối lại nhưng chưa mưa (không thấy vệt mưa); không có tia chớp, không gió giật cây đổ, không người nhìn rõ mặt, không chữ. Hình gốc của cả chủ đề. Từ khoá tìm ảnh (EN): dark rain clouds; dark clouds over river
image.alt.en: Dark clouds over the river
image.alt.vi: Mây đen trên dòng sông
examples.1.en: the sky turns grey
examples.1.vi: bầu trời xám lại
examples.2.en: the wind feels cool
examples.2.vi: gió mát thổi tới
examples.3.en: rain is coming soon
examples.3.vi: sắp mưa rồi
> Ô dạy trước lựa chọn mây đen câu q4 (mây đen đến trước mưa). Chỉ là mây kéo tới, không mây giông, không tia chớp (mục An toàn ở `_topic.md`).
> `alt` sửa 18/11 theo ảnh thật (mây đen trên sông, chụp ở nước ngoài, không nêu tên nơi): "Dark clouds over the river" · "Mây đen trên dòng sông"; bảng `_topic.md` sửa cùng.
> [CẦN KIỂM] Mùa mưa ở miền Nam, mây đen thường kéo tới vào buổi chiều trước cơn mưa; trước mưa hay có gió mát.

#### group explore_dry_season
label.en: Dry season
label.vi: Mùa khô
color: vang_hoe
sentence.en: The dry season is sunny, with little rain.
sentence.vi: Mùa khô nắng nhiều, ít mưa.
fact.en: Gardens need watering when it is dry.
fact.vi: Mùa khô, vườn cần được tưới nước.
> Đã kiểm SK-111 (Animal Diversity Web, Parks Australia) Một số loài ếch (ví dụ ếch giữ nước ở Úc) đào hang xuống đất, ngủ qua mùa khô, có mưa mới chui lên. Nguồn (đã mở 26/11): Animal Diversity Web, "Litoria platycephala", https://animaldiversity.org/accounts/Litoria_platycephala ("During hot, dry conditions, the water-holding frog buries itself in the sandy ground" · "only emerges from deep underground after it rains to breed."); Parks Australia (Uluru-Kata Tjuta), "Water-holding frogs", https://uluru.gov.au/discover/nature/animals/water-holding-frogs (ếch "bury themselves deep in the sand"; khi mưa ngấm xuống, chúng "emerge to breed").
> Ví dụ chung của thế giới (G5), "some" vì chỉ vài loài. Luật 7: ảnh con đường khô, không thấy ếch. Không nói cây khô héo, đất nứt (mùa khô không phải thiên tai). Câu q5 ("Plants need watering in the dry season.", DOK 2) không bị lộ.
image.brief: [ảnh] Một con đường đất đỏ khô ráo dưới hàng cây xanh, nắng xuyên qua tán, bóng cây đổ rõ trên mặt đường, không thấy trời; không đất nứt nẻ, không cây chết hay khô héo, không bụi mù, không người nhìn rõ mặt, không biển hiệu, biển số hay chữ; không thấy Mặt Trời chói trong khung. Hình gốc của cả chủ đề (bài 6 ghép lại). Từ khoá tìm ảnh (EN): sunny dry road; village road sunshine Vietnam; tree lined road sunny
image.alt.en: A dry road in the sunshine
image.alt.vi: Con đường khô dưới nắng
examples.1.en: we water the plants
examples.1.vi: mình tưới cây
examples.2.en: the roads are dry
examples.2.vi: đường khô ráo
examples.3.en: wear a hat in the sun
examples.3.vi: đội nón khi ra nắng
> Ví dụ một dạy trước câu q5 ("Plants need watering…"), ví dụ hai dạy trước gợi ý câu q2. Ảnh là đáp án câu q3 ("Which picture shows the dry season?"): `alt` không có cụm "dry season".
> Mùa khô không gắn với thiên tai: cây ven đường vẫn xanh (Quy ước hình số năm, số chín ở `_topic.md`).
> [CẦN KIỂM] Mùa khô ở miền Nam nắng nhiều, rất ít mưa; người ta phải tưới cây.

#### group explore_fields
label.en: Rice fields
label.vi: Ruộng lúa
color: gi_dong
sentence.en: Rain makes the rice fields green.
sentence.vi: Mưa làm ruộng lúa xanh tốt.
fact.en: Rice grows well in water.
fact.vi: Lúa mọc tốt trong nước.
> SK-162 (10/12): `fact` bỏ "Unlike most crops" (K14 `crop`, và bỏ so sánh nhiều cây). Lúa mọc ở nhiều nước; câu không chỉ nói Việt Nam. Ghi chú nguồn dưới đây nói ý "lúa sống được khi ngập", vẫn đỡ câu mới.
> Đã kiểm SK-111 (UC Riverside, Purdue) Lúa nước mọc được trên ruộng ngập nước, điều mà các cây lương thực chính khác không chịu được. Nguồn (đã mở 26/11): University of California, Riverside (Plant Biology), "Grains and rain", https://plantbiology.ucr.edu/news/2019/09/18/grains-rain ("Of the major food crops, only rice is currently able to survive flooding."); Purdue University, Janick, *Tropical Horticulture*, Reading 20, https://www.hort.purdue.edu/NEWCROP/hort_403/readings/Reading_20.pdf ("Most rice is grown in paddy fields of standing water").
> Đổi 26/11 (chốt nguồn): "most plants" · "các loài cây" → "most crops" · "cây trồng" (nguồn so với cây lương thực, không phải mọi loài cây).
> Hợp ảnh ruộng lúa xanh. Khác `fact` ô "Start" *Chuỗi thức ăn* bài ba (lúa cần nắng). Ví dụ (ếch, cá trong ruộng; cấy lúa) không câu nào cần.
image.brief: Dùng lại hình `q2_rice` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): green rice paddy field Vietnam wide view
image.alt.en: A green rice field
image.alt.vi: Ruộng lúa xanh
examples.1.en: frogs and fish in the fields
examples.1.vi: ếch, cá trong ruộng
examples.2.en: farmers plant rice
examples.2.vi: bà con cấy lúa
examples.3.en: green as far as you see
examples.3.vi: xanh tới tận chân trời
> Chép mục Discoverer `khung-long/trai-dat-rat-lau-ve-truoc` `q2_rice` (`same_as` không sang nhóm tuổi khác; `_topic.md` bảng Hình của chủ đề khác). Ảnh gốc có núi ở xa, không chắc là miền Nam: ô này không nói nơi, chỉ nói mưa làm ruộng xanh.
> SK-075 (27/11, G5): ô giữ. Ruộng lúa có ở nhiều nước châu Á, câu không gọi tên Việt Nam; `fact` nói lúa nói chung (nguồn Mỹ). Ý cùng loại ở nơi khác: câu w2 (cỏ xavan châu Phi có mưa lại xanh). Ruộng lúa không ở tên bài, Mục tiêu, ý chính.
> [CẦN KIỂM] Cách nói "mưa làm ruộng lúa xanh tốt" chấp nhận được (đồng bằng sông Cửu Long cấy lúa quanh năm nhờ thuỷ lợi; `_topic.md` Còn mở số bốn).

### new_words
id: 207672b1-25b3-4e7e-898f-5dd75e390cad
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: rainy_season, dry_season

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): hai giỏ là hai mùa của bài, đúng chữ hai ô Học: "Dry season" · "Mùa khô" (nón lá, bình tưới cây), "Rainy season" · "Mùa mưa" (áo mưa, ủng cao su). Bốn thẻ, hai mỗi giỏ. Thẻ sai không vào giỏ; xếp hết bốn thẻ là xong.
> **Lệch luật "mỗi nhóm `required` một giỏ"** (PM chốt qua đêm, Duy xem lại): ba nhóm cũ "Keeps rain off", "Keeps sun off", "Waters plants" là việc của đồ vật; hai nhóm sau mỗi nhóm một thẻ, tên giỏ gần như gọi tên thẻ, và không có ảnh giỏ khác thẻ cho "Waters plants". Mục tiêu bài là "tell rainy and dry seasons apart": giỏ theo hai mùa đặt ý đó ở ranh giới giữa hai giỏ. "Keeps sun off" và "Waters plants" gộp thành giỏ "Dry season" (ý chính ba "The dry season is sunny, with little rain."). Bỏ nhóm `limit` "For cold winters" (áo khoác, khăn len, chăn bông): ý "nơi ấm áp không cần đồ mùa đông" đã có ở câu w1 (khăn len cho mùa đông) và câu q1 (khăn len là lựa chọn sai cho mùa mưa); misconception `four_seasons_everywhere` ở câu q6. Không đề xuất câu mới.
> Ảnh giỏ không lấy ô Học: ảnh mưa to trên phố đã ba chỗ (ô Học, q3, từ `rainy_season`), ảnh con đường khô đã bốn chỗ (ô Học, q2, q3, từ `dry_season`). Dùng hai ảnh ô Học bài 1 cùng chủ đề: mưa to trên căn nhà gỗ (`explore_rainy`) cho "Rainy season", Mặt Trời chói trên trời xanh (`explore_sunny`) cho "Dry season" (ý chính ba "sunny"). Hai ảnh cảnh, không đồ vật nào giống thẻ.
> Thứ tự giỏ: "Dry season" mở trước, "Rainy season" là giỏ cuối. Nón lá cũng dùng khi mưa (`_topic.md` mục Lệch, bài 1 q1), nên giỏ khô phải mở trước: nón lá vào giỏ khô trước khi giỏ mưa mở, không có lần từ chối nào trái với điều bé thấy ở nhà. Lúc giỏ khô mở, chạm áo mưa thì thẻ về kệ và bé nghe `feedback` "Think of water pouring from dark clouds.".

### tray
id: 87467166-d305-4a23-b955-209fc4c8965b
type: sort_into_groups
version: 1
prompt.en: Put each thing in its basket.
prompt.vi: Em xếp mỗi món vào đúng giỏ nhé.
messages.start.en: Which season do we need each one?
messages.start.vi: Mỗi món mình cần vào mùa nào nhỉ?
messages.done.en: Great! You are ready for both seasons.
messages.done.vi: Tuyệt! Em đã sẵn sàng cho cả hai mùa.
> `prompt` sáu từ, `start` bảy từ, `done` bảy từ (giữ câu `balanced` cũ, đúng với cả bộ thẻ). Lời `has_limited` của khay SK-072 bỏ. Sinh lại clip `prompt`, `start`, `done` EN và VI.

#### group tray_dry
label.en: Dry season
label.vi: Mùa khô
color: vang_hoe
image.brief: Dùng lại hình `explore_sunny` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): sun bright blue sky
image.alt.en: The bright sun in the sky
image.alt.vi: Mặt Trời chói sáng trên trời

#### group tray_rainy
label.en: Rainy season
label.vi: Mùa mưa
color: cham
image.brief: Dùng lại hình `explore_rainy` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): heavy rain house garden
image.alt.en: Heavy rain falling
image.alt.vi: Mưa to đang rơi
> Hai nhãn giỏ trùng chữ nhãn ô Học "Dry season", "Rainy season" (một ý một nhãn), cùng màu ô Học.
> Ảnh Mặt Trời: chỉ là ảnh trên giỏ. Không câu nào bảo bé nhìn Mặt Trời (`_topic.md` Lỗi hay gặp số mười lăm).

#### item tray_hat
label.en: Conical hats
label.vi: Nón lá
group: tray_dry
image.brief: Dùng lại hình `w1_hat` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Ảnh là nhiều chiếc nón lá treo thành hàng. Từ khoá tìm ảnh (EN): Vietnamese conical hat non la
image.alt.en: Conical hats hanging in rows
image.alt.vi: Những chiếc nón lá treo thành hàng
feedback.en: They shade your head from hot sunshine.
feedback.vi: Nón che cho đầu em khỏi nắng gắt.
> SK-114 F3 (content-editor 01/12, vòng 2, nháp AI; pm chốt điểm 5): ảnh nhiều nón treo giữ, nhãn và `alt` sang số nhiều (như bài một). `label.en` "Conical hat" → "Conical hats"; `feedback.en` "It" → "They". Chữ VI không đổi.

#### item tray_raincoat
label.en: Raincoat
label.vi: Áo mưa
group: tray_rainy
image.brief: Dùng lại hình `tray_raincoat` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): yellow raincoat with hood
image.alt.en: A yellow raincoat with a hood
image.alt.vi: Chiếc áo mưa vàng có mũ
feedback.en: Think of water pouring from dark clouds.
feedback.vi: Em nghĩ tới nước trút xuống từ mây đen nhé.

#### item tray_watering_can
label.en: Watering can
label.vi: Bình tưới cây
group: tray_dry
image.brief: [ảnh] Một bình tưới cây bằng nhựa hoặc tôn có vòi dài, đặt trên nền đất, sân gạch hoặc nền trơn, chụp ngang thấy cả bình và vòi; không người cầm, không nhãn hiệu, không chữ. Hình gốc của cả chủ đề (bài 5 dùng lại). Từ khoá tìm ảnh (EN): watering can; metal watering can garden
image.alt.en: A watering can
image.alt.vi: Bình tưới cây
feedback.en: When do plants need extra water?
feedback.vi: Khi nào cây cần em tưới thêm nước?
> Hình gốc của cả chủ đề; giữ là thẻ (bài 5, *Cây quanh em* bài hai trỏ tới; q1, q5 bài này dùng lại).

#### item tray_boots
label.en: Rubber boots
label.vi: Ủng cao su
group: tray_rainy
image.brief: Dùng lại hình `tray_boots` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): rubber boots pair
image.alt.en: A pair of rubber boots
image.alt.vi: Đôi ủng cao su
feedback.en: Boots for splashing in big puddles.
feedback.vi: Ủng để lội qua những vũng nước to.
> `feedback` sáu tới bảy từ EN, không gọi tên giỏ đúng (thẻ giỏ khô không có "dry", "season", "khô", "mùa"; thẻ giỏ mưa không có "rain", "season", "mưa", "mùa"). Câu áo mưa trỏ mây đen (ô Học "Dark clouds"), câu ủng trỏ vũng nước (câu q4); câu nón lá trỏ nắng gắt, câu bình tưới hỏi lúc cây cần thêm nước (ý chính ba "little rain"; câu q5 DOK 2 hỏi đúng ý này, như khay cũ đã có bình tưới ở nhóm riêng).

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format: `single_choice` (q1 ba lựa chọn; q3, q4 hai lựa chọn), `true_false` (q2 Sai, q5 Đúng, q6 Sai). Đúng khung Quiz bài 4 ở `_topic.md` (q4 đổi từ `order_sequence` sang `single_choice` 18/11; vẫn đạt luật mỗi bài ít nhất hai dạng).
> Hình câu `single_choice` là hàng rào tre trung tính. Câu nào cũng tự đủ nghĩa khi chỉ nghe.

### q1
id: b089aa88-2cae-4832-bea0-d808ca2f0627
format: single_choice
version: 1
dok: 1
> dựa trên ô Rainy season
> K10: áo mưa (raincoat) là thẻ giỏ "Rainy season" ở phần Chơi bé vừa xếp; ô Học nói mưa to, không nói áo mưa. Miễn, chờ pm nhận (L20).
prompt.en: What do you bring in the rainy season?
prompt.vi: Mùa mưa, em mang theo gì?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of heavy rain on the way home.
hint.vi: Em nghĩ tới cơn mưa to trên đường về nhà nhé.
explanation_correct.en: Yes! A raincoat keeps you dry.
explanation_correct.vi: Đúng rồi! Áo mưa giữ cho em khô ráo.
explanation_wrong.en: The answer is the raincoat. It keeps rain off.
explanation_wrong.vi: Đáp án là áo mưa. Áo mưa che mưa cho em.
> DOK 1: nhớ lại ví dụ hai ô "Rainy season" ("bring a raincoat"; từ SK-070 lô 2 không còn được đọc: tên "raincoat" · "áo mưa" có sẵn chữ "mưa", bé đã chọn áo mưa ở bài 1 câu q1). Lựa chọn sai: khăn len (đồ mùa đông, bài 3), bình tưới cây (đồ mùa khô, thẻ giỏ "Dry season" ở Chơi hôm nay, SK-071). Ba vật khác nhau rõ bằng dáng.

#### option q1_scarf
correct: false
feedback.en: A scarf keeps your neck warm in winter.
feedback.vi: Khăn len giữ ấm cổ em vào mùa đông.
label.en: scarf
label.vi: khăn len
image.brief: Dùng lại hình `tray_scarf` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): knitted wool scarf
image.alt.en: A knitted scarf
image.alt.vi: Chiếc khăn len

#### option q1_raincoat
correct: true
label.en: raincoat
label.vi: áo mưa
image.brief: Dùng lại hình `tray_raincoat` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): yellow raincoat with hood
image.alt.en: A yellow raincoat with a hood
image.alt.vi: Chiếc áo mưa vàng có mũ

#### option q1_can
correct: false
feedback.en: A watering can gives water to plants.
feedback.vi: Bình tưới cây dùng để tưới nước cho cây.
label.en: watering can
label.vi: bình tưới cây
image.brief: Dùng lại hình `tray_watering_can`. Từ khoá tìm ảnh (EN): watering can
image.alt.en: A watering can
image.alt.vi: Bình tưới cây

### q2
id: 6ed8ea6e-a58b-481e-a360-22c3b22dbfb3
format: true_false
version: 1
dok: 1
> dựa trên ô Dry season
prompt.en: The dry season has lots of rain.
prompt.vi: Mùa khô có rất nhiều mưa.
image.brief: Dùng lại hình `explore_dry_season`. Từ khoá tìm ảnh (EN): sunny dry road
image.alt.en: A dry road in the sunshine
image.alt.vi: Con đường khô dưới nắng
answer: false
hint.en: Look at the road in this picture.
hint.vi: Em nhìn con đường trong hình nhé.
explanation_correct.en: The dry season is sunny, with little rain.
explanation_correct.vi: Mùa khô nắng nhiều, ít mưa.
explanation_wrong.en: This is false. The dry season has little rain.
explanation_wrong.vi: Câu này sai. Mùa khô ít mưa.
feedback_true.en: Lots of rain comes in the rainy season.
feedback_true.vi: Mùa mưa mới có nhiều mưa.
> DOK 1: nhớ lại câu chính ô "Dry season" (ít mưa), kèm quan sát ảnh đường khô (ví dụ hai ô "Dry season" không còn được đọc từ SK-070 lô 2; ảnh vẫn là bằng chứng). Ảnh là bằng chứng cho phía đúng. `explanation_correct` đứng một mình được (thẻ "Ý sai → Ý đúng").

### q3
id: 60b520cd-2aa0-4e94-bb2f-1ae22e90c81c
format: single_choice
version: 1
dok: 1
> dựa trên ô Dry season
prompt.en: Which picture shows the dry season?
prompt.vi: Hình nào là mùa khô?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of when we water the plants.
hint.vi: Em nghĩ xem khi nào mình phải tưới cây nhé.
explanation_correct.en: Yes! The road is dry in the sun.
explanation_correct.vi: Đúng rồi! Con đường khô ráo dưới nắng.
explanation_wrong.en: The answer is the sunny road. It is dry.
explanation_wrong.vi: Đáp án là con đường nắng. Đường khô ráo.
> Hai lựa chọn (`_topic.md` Khung Quiz): hai ảnh bé vừa xem ở ô Học, khác nhau rõ bằng mắt (đường nắng, trời xanh; mưa to, trời xám). Gợi ý trỏ tới ví dụ một ô "Dry season" (tưới cây), không trỏ tới câu chính ô. Từ SK-070 lô 2 ví dụ không còn được đọc; "tưới cây khi trời không mưa" là việc bé quen, thẻ bình tưới cây ở giỏ "Dry season" của Chơi (SK-071; trước là món kệ) cũng gợi ý này (app không đọc câu ví dụ từ vựng).
> `alt` của đáp án là `alt` riêng, không có chữ "dry" của câu hỏi (sửa 17/11 theo rà chữ g4, Quy ước hình số tám).

#### option q3_rain
correct: false
feedback.en: Heavy rain falls in the rainy season.
feedback.vi: Mưa to là vào mùa mưa.
label.en: heavy rain
label.vi: mưa to
image.brief: Dùng lại hình `explore_rainy_season`. Từ khoá tìm ảnh (EN): heavy rain street
image.alt.en: Heavy rain on a street
image.alt.vi: Mưa to trên phố

#### option q3_dry
correct: true
label.en: sunny road
label.vi: con đường nắng
image.brief: Dùng lại hình `explore_dry_season`. Từ khoá tìm ảnh (EN): sunny dry road
image.alt.en: A sunny road with trees
image.alt.vi: Con đường nắng có hàng cây
> `alt` riêng ở chỗ này (khai ở bảng `alt` riêng của `_topic.md`): bỏ chữ "dry" của câu hỏi. Ảnh, key, `brief` giữ nguyên; các chỗ khác dùng `alt` gốc.

### q4
id: c30e30fa-873b-4560-8f7d-fe081cb7397d
format: single_choice
version: 1
dok: 2
> dựa trên ô Rainy season (câu chính "heavy rain falls, then stops")
> K10: vũng nước (puddle) bé thấy ở hình lựa chọn (ảnh vũng nước sau mưa), ô Học chỉ nói "rain stops"; tên thấy được có hình lúc hỏi. Miễn, chờ pm nhận (L20).
prompt.en: What comes after heavy rain?
prompt.vi: Mưa to xong thì có gì?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of the road when rain stops.
hint.vi: Em nghĩ tới mặt đường lúc mưa vừa tạnh nhé.
explanation_correct.en: Yes! Rainwater stays on the road.
explanation_correct.vi: Đúng rồi! Nước mưa còn đọng lại trên đường.
explanation_wrong.en: The answer is the puddle. Rain leaves water behind.
explanation_wrong.vi: Đáp án là vũng nước. Mưa tạnh, nước còn đọng lại.
> Đổi 18/11 từ `order_sequence` ("Put the afternoon rain in order.") sang phương án `single_choice` đã ghi ở `_topic.md` (quyết định phiên chính 18/11): không tìm được ba ảnh mây đen, mưa, vũng nước cùng một cảnh hợp luật. Giữ DOK 2, giữ dòng `id:`.
> DOK 2: bé suy từ hai ô Học (ô "Dark clouds": mây đen đến trước mưa; ô "Rainy season": mưa to rồi tạnh; ví dụ "puddles on the road" không còn được đọc từ SK-070 lô 2; vũng nước sau mưa là cảnh bé quen, gợi ý "the road when rain stops" dẫn bé) ra điều đến sau cơn mưa. Từ SK-070 lô 2 ví dụ "rain is coming soon" ô "Dark clouds" cũng không còn được đọc: câu chính ("mây đen kéo tới buổi chiều") cho bé ý mây đen đến trước mưa. App không đọc câu ví dụ từ vựng (`puddle`, `dark_cloud` không ở `term_keys`). Lựa chọn sai là mây đen: cũng gắn với cơn mưa nhưng đến trước, nên bé phải nghĩ về trước, sau chứ không chỉ nhận mặt ảnh.
> Hai lựa chọn, khác nhau rõ bằng mắt (trời tối kéo mây trên sông; mặt nước đọng phản chiếu trời xanh). Không dùng ảnh mưa to làm lựa chọn (chính là chữ trong câu hỏi). `alt` của đáp án không có chữ "rain", "after" của câu hỏi.
> `feedback` nói về lựa chọn mây đen (đến trước mưa), không gọi tên đáp án; `hint` trỏ tới một cảnh quen (mặt đường lúc mưa vừa tạnh), không trỏ tới thẻ hay ô Học, không bảo bé nhìn lên trời (SK-044, SK-047; Lỗi hay gặp số mười lăm).
> Hai lựa chọn với hai lượt chạm: bé đoán vẫn qua ở lượt hai (như q3). Muốn khó hơn thì thêm lựa chọn thứ ba con đường nắng khô (`explore_dry_season`, cần mục chọn ảnh mới `q4.q4_dry`); chưa thêm để không phát sinh ảnh.

#### option q4_clouds
correct: false
feedback.en: Dark clouds come before the rain.
feedback.vi: Mây đen kéo tới trước khi mưa.
label.en: dark clouds
label.vi: mây đen
image.brief: Dùng lại hình `explore_dark_clouds`. Từ khoá tìm ảnh (EN): dark rain clouds
image.alt.en: Dark clouds over the river
image.alt.vi: Mây đen trên dòng sông

#### option q4_puddle
correct: true
label.en: puddle
label.vi: vũng nước
image.brief: [ảnh] Một vũng nước trên lề đường sau cơn mưa, mặt nước phản chiếu trời xanh và dãy nhà, quanh vũng mặt đường còn ướt; nước chỉ đọng thành vũng, không ngập đường, không rác, không người, không xe, không biển số hay chữ. Ảnh vuông hoặc ngang có khoảng trống để làm khung vuông. Từ khoá tìm ảnh (EN): puddle road after rain; puddle street reflection; rain puddle asphalt
image.alt.en: A puddle on the road
image.alt.vi: Vũng nước trên đường
> Ảnh mới, chỉ dùng ở bài này (câu q4, từ `puddle`). Ảnh thật chụp ở nước ngoài; `alt` không nêu tên nơi.

### q5
id: 9dde0c5b-86fc-4358-b88f-94d70d3d35cf
format: true_false
version: 1
dok: 2
> dựa trên ô Dry season (`fact`: gardens need watering when it is dry)
prompt.en: Plants need watering in the dry season.
prompt.vi: Mùa khô, cây cần được tưới nước.
image.brief: Dùng lại hình `tray_watering_can`. Từ khoá tìm ảnh (EN): watering can
image.alt.en: A watering can
image.alt.vi: Bình tưới cây
answer: true
hint.en: Think of the dry roads and little rain.
hint.vi: Em nghĩ tới con đường khô và trời ít mưa nhé.
explanation_correct.en: Yes! Water helps plants stay green.
explanation_correct.vi: Đúng rồi! Có nước, cây mới xanh tốt.
explanation_wrong.en: This is true. With little rain, plants need water.
explanation_wrong.vi: Câu này đúng. Trời ít mưa thì cây cần được tưới.
feedback_false.en: We water the plants in the dry season.
feedback_false.vi: Mùa khô, mình tưới cây.
> DOK 2: suy từ "ít mưa" (câu chính ô "Dry season") ra "cây cần tưới" (từ SK-070 lô 2 ví dụ một không còn được đọc, câu là suy luận thật), nối với món bình tưới cây ở kệ Chơi. SK-071 (29/11): thẻ bình tưới cây nay vào giỏ "Dry season" ở Chơi, nên câu này gần nhớ lại hơn trước (khay cũ để bình tưới ở nhóm "Waters plants", không gắn tên mùa); PM xem có giữ DOK 2 không (ghi ở SK-071). Hình là bình tưới cây (`_topic.md`), không có cây khô héo.

### q6
id: a54ca0e8-74af-4078-a8d9-fe58a36fe728
format: true_false
version: 1
dok: 2
misconception: four_seasons_everywhere
> dựa trên ô Rainy season (câu chính "In warm places…")
prompt.en: Every place has four seasons.
prompt.vi: Nơi nào cũng có bốn mùa.
image.brief: Dùng lại hình `explore_seasons` ở bài `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he`. Hình ghép, không tìm ảnh.
image.alt.en: Four pictures from one year
image.alt.vi: Bốn hình trong một năm
answer: false
hint.en: Think of warm places with heavy rain.
hint.vi: Em nghĩ tới những nơi ấm áp có mưa to nhé.
explanation_correct.en: Some places have rainy and dry seasons.
explanation_correct.vi: Có nơi có mùa mưa và mùa khô.
explanation_wrong.en: This is false. Some places have two seasons.
explanation_wrong.vi: Câu này sai. Có nơi chỉ có hai mùa.
feedback_true.en: Some places are warm all year.
feedback_true.vi: Có nơi trời ấm quanh năm.
> Câu misconception (`four_seasons_everywhere`), DOK 2: bé vừa học bốn mùa ở bài 2, 3 dễ nghĩ "nơi nào cũng thế" và chạm Đúng. Bé áp ý chính một hôm nay để bác câu nói. Câu chỉ kiểm một việc: mọi nơi có cùng bốn mùa không.
> Hình là hình ghép bốn mùa của bài 2 (đúng `_topic.md`): đúng vật được nói tới, không tự làm bằng chứng cho phía nào. Gợi ý trỏ tới nơi bé vừa học, không nói thẳng "hai mùa". Bé gặp hai ô "Rainy season", "Dry season" (cùng lời mời Chơi "Pick three things for the two seasons."), rồi tự bác câu "Every place…". Từ 26/11 (tester lô 2 Nên sửa 6) `fact` ô Rainy season không nói "two seasons", như cách làm ở #5/3, #6/4. Lịch sử gợi ý: SK-070 lô 2 (26/11) đổi "Think of Ho Chi Minh City." thành "Think of the south."; SK-075 (27/11) đổi tiếp, chữ hiện hành và chỗ bé nghe ở dòng `>` SK-075 ngay dưới. (Viết lại 28/11 sau tester đợt 3: bản cũ dòng này nói bé nghe "In the south" ở câu chính, không còn đúng.)
> `explanation_correct` là đúng câu `correction` ở `_topic.md`, đứng một mình được: "Every place has four seasons." → "Some places have rainy and dry seasons.".
> SK-075 (27/11, G5): bốn câu thôi nói "miền Nam". Cũ: `hint` "Think of the south." · "Em nghĩ tới miền Nam, như Thành phố Hồ Chí Minh nhé."; `explanation_correct` "The south has rainy and dry seasons." · "Miền Nam có mùa mưa và mùa khô."; `explanation_wrong` "This is false. The south has two seasons." · "Câu này sai. Miền Nam có hai mùa."; `feedback_true` "In the south, it is warm all year." · "Ở miền Nam, trời ấm quanh năm.". Gợi ý mới trỏ tới câu chính ô "Rainy season" ("In warm places, heavy rain falls, then stops.") là bằng chứng, không nói "hai mùa". Bé nghe "Some places have spring, summer, autumn and winter." ở bài 2, rồi hôm nay gặp nơi ấm áp với hai ô mùa mưa, mùa khô, nên tự bác "Every place…" (DOK 2 giữ). `feedback_true` dùng ý "ấm quanh năm" của bài 6.
> Brief dùng lại hình ghép không có dòng từ khoá (hình gốc là `[sơ đồ ghép ảnh]` toàn phần dùng lại); `validate` có thể cảnh báo `image_brief_keywords`, giữ lại có chủ ý.
> [CẦN KIỂM] Nhiều nơi nhiệt đới (miền Nam Việt Nam, miền bắc nước Úc) ấm quanh năm, chia mùa mưa và mùa khô.

## Từ vựng

### rainy_season
id: 7e654a20-5020-4b9d-a6a1-e50f24cd9de0
tier: core
term.en: rainy season
term.vi: mùa mưa
example.en: The rainy season often brings afternoon rain.
example.vi: Mùa mưa thường có mưa vào buổi chiều.
image.brief: Dùng lại hình `explore_rainy_season`. Từ khoá tìm ảnh (EN): heavy rain street
image.alt.en: Heavy rain on a street
image.alt.vi: Mưa to trên phố

### dry_season
id: 0cbcabad-318a-437a-b424-e309cbe3e9f4
tier: core
term.en: dry season
term.vi: mùa khô
example.en: In the dry season, we water the plants.
example.vi: Mùa khô, mình tưới cây.
image.brief: Dùng lại hình `explore_dry_season`. Từ khoá tìm ảnh (EN): sunny dry road
image.alt.en: A dry road in the sunshine
image.alt.vi: Con đường khô dưới nắng
> Trùng có chủ ý với từ `extra` `dry_season` của *Những nơi sống trên Trái Đất* bài sáu (`noi-song-tren-trai-dat/dong-co-xavan`); ở bài này nâng lên `core` (`_topic.md` mục Từ vựng từng bài).

### puddle
id: fd9a909f-c86b-4adf-bc14-86ad18340338
tier: extra
term.en: puddle
term.vi: vũng nước
example.en: I jump over a puddle after rain.
example.vi: Mưa tạnh, em nhảy qua vũng nước.
image.brief: Dùng lại hình `q4_puddle`. Từ khoá tìm ảnh (EN): puddle road after rain
image.alt.en: A puddle on the road
image.alt.vi: Vũng nước trên đường

### dark_cloud
id: fa9dbdf1-7948-49d7-8e98-464299b80815
tier: extra
term.en: dark cloud
term.vi: mây đen
example.en: Dark clouds often bring rain.
example.vi: Mây đen thường mang mưa tới.
image.brief: Dùng lại hình `explore_dark_clouds`. Từ khoá tìm ảnh (EN): dark rain clouds
image.alt.en: Dark clouds over the river
image.alt.vi: Mây đen trên dòng sông
> Câu ví dụ nói "often", vì không phải mây đen nào cũng mang mưa.

## Thưởng

### mango_card
id: 5e0c171b-b21f-47b6-a475-8d051b5ab4f8
set: weather
rarity: common
name.en: Mango
name.vi: Quả xoài
tag.en: Ripe in the hot dry season
tag.vi: Chín vào mùa khô nắng nóng
fact.en: Mangoes hang in bunches on big trees.
fact.vi: Xoài treo thành chùm trên cây to.
image.brief: [ảnh] Một chùm quả xoài còn xanh treo trên cây, lá xanh dài quanh chùm, chụp gần từ dưới tán, trời sáng; không túi bọc quả, không người, không nhãn dán, không chữ. Từ khoá tìm ảnh (EN): mango tree fruit; Mangifera indica fruit tree; mangoes on tree
image.alt.en: Mangoes on a tree
image.alt.vi: Những quả xoài trên cây
> Ảnh mới chỉ dùng ở bài này. Ảnh thật là chùm xoài còn xanh (không có ảnh hợp lệ có quả đã ngả vàng).
> `fact` đổi 18/11 (phiên chính): bỏ "Mangoes turn yellow when they are ripe." · "Xoài chín thì vỏ chuyển vàng." vì ảnh là quả còn xanh, và có giống xoài chín vỏ vẫn xanh. Câu mới nói điều bé thấy trong ảnh (bảy từ EN).
> [CẦN KIỂM] Xoài miền Nam chín rộ cuối mùa khô, đầu mùa mưa (câu `tag`); quả xoài thường treo thành chùm vài quả trên cuống dài.

## Ghi chú cho hoạ sĩ

- **Loại hình:** toàn ảnh chụp thật. Không thiên tai: không tia chớp, không nước ngập đường, không cây đổ, không người gặp nạn. Mùa khô không có ảnh đất nứt nẻ, cây chết; cây ven đường vẫn xanh. Người trong cảnh ở xa, không nhận ra mặt; không biển hiệu, biển số hay chữ.
- **Ảnh mới, hình gốc của cả chủ đề (giữ đúng key, `alt`, truy vấn đầu ở `_topic.md`):** mưa to trên phố, không thấy người (`explore_rainy_season`); mây đen kéo tới trên sông, chưa mưa (`explore_dark_clouds`); con đường đất đỏ khô dưới hàng cây, nắng xuyên tán (`explore_dry_season`); bình tưới cây (`tray_watering_can`, bài 5 dùng lại). Bài 6 ghép `explore_rainy_season` với `explore_dry_season` thành `explore_south`: hai ảnh nên cùng tỉ lệ ngang.
- **Ảnh mới chỉ dùng ở bài này:** vũng nước trên lề đường sau mưa (`q4_puddle`), chùm xoài còn xanh trên cây (`mango_card`).
- **Ảnh dùng lại:** bài 1 `thoi-tiet-hom-nay`: `tray_scarf`, `tray_raincoat`, `tray_boots`, và từ SK-071 `explore_sunny`, `explore_rainy` (ảnh giỏ); `explore_cold` (bài 1) và `tray_quilt` (bài 3) không còn trong bài từ SK-071 (bỏ nhóm bẫy đồ mùa đông). Bài 2 `mua-xuan-va-mua-he`: `explore_seasons` (hình ghép, câu q6). *Gọi tên và nhóm động vật* bài một: `w1` (hàng rào tre, hình câu w1, q1, q3, q4), `w1_hat` (nón lá). *Những nơi sống trên Trái Đất* bài sáu: `explore_dry` (xavan, `alt` riêng). Discoverer *Khủng long* bài một: `q2_rice` (ruộng lúa, chép mục).
- **Câu q4 (18/11 đổi sang `single_choice`, hai lựa chọn):** mây đen `q4_clouds` (dùng lại `explore_dark_clouds`) và vũng nước `q4_puddle`, thẻ hai lựa chọn. Bỏ thẻ mưa to (đã bỏ cả mục ảnh trong file chọn ảnh). Hai ảnh không cần cùng một cảnh.
- **Ảnh khó:** phố mưa không ngập (nhiều ảnh mưa Sài Gòn có nước ngập: loại); mây đen không có tia chớp; con đường nắng không đất nứt, không bụi; xoài không bọc túi. Ảnh mưa, mây đen, đường khô, vũng nước đều chụp ở nước ngoài: `alt` không nêu tên nơi.
- **Màu:** Học: mùa mưa `cham`, mây đen `nau_dat`, mùa khô `vang_hoe`, ruộng lúa `gi_dong`. Giỏ (SK-071, 29/11): mùa khô `vang_hoe`, mùa mưa `cham` (cùng màu ô Học; bốn màu của khay cũ bỏ).
- **Màn giỏ (SK-071 bước 2):** "Dry season" là ảnh Mặt Trời chói trên trời xanh (`explore_sunny` bài 1; thẻ: nón lá, bình tưới cây), "Rainy season" là ảnh mưa to trên căn nhà gỗ (`explore_rainy` bài 1; thẻ: áo mưa, ủng cao su). Khung vuông `tray_item`: trời xanh có đĩa Mặt Trời như ô Học bài 1; mưa thấy rõ vệt mưa và mái ướt, không ngập. Thêm mục giỏ `tray.tray_dry`, `tray.tray_rainy` (dùng lại ảnh bài 1). Bỏ nếu không chỗ nào trỏ tới: `tray.tray_coat`, `tray.tray_scarf`, `tray.tray_quilt` (mục dùng lại ảnh bài 1, bài 3; đã grep: không bài nào trỏ ba khoá này của bài 4). Giữ `tray.tray_watering_can` (hình gốc, còn là thẻ).
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), sau khi đổi giỏ; chốt sau khi phiên chính chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `thoi-tiet-hom-nay/explore_sunny` Mặt Trời | giỏ "Dry season" | 1 |
  | `thoi-tiet-hom-nay/explore_rainy` mưa trên nhà gỗ | giỏ "Rainy season" | 1 |
  | `w1_hat` nón lá | w1_hat, thẻ | 2 |
  | `tray_watering_can` | thẻ, q1_can, q5 | 3 |
  | `tray_raincoat` (bài 1) | thẻ, q1_raincoat | 2 |
  | `tray_boots` (bài 1) | thẻ | 1 |
  | `tray_scarf` (bài 1) | w1_scarf, q1_scarf | 2 (thẻ bỏ) |
  | `explore_rainy_season` phố mưa | ô Học, q3_rain, từ `rainy_season` | 3 (không dùng ở giỏ) |
  | `explore_dry_season` đường nắng | ô Học, q2, q3_dry, từ `dry_season` | 4 (không dùng ở giỏ; quá từ trước, SK-077) |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (rainy_season, dry_season). Chơi `sort_into_groups` (SK-071 bước 2): hai giỏ (`tray_dry`, `tray_rainy`, theo thứ tự mở), bốn thẻ (hai, hai), không món bẫy. Khởi động `single_choice` (w1, hai lựa chọn), `true_false` (w2 Đúng). Quiz `single_choice` (q1 ba lựa chọn; q3, q4 hai lựa chọn), `true_false` (q2 Sai, q5 Đúng, q6 Sai). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`four_seasons_everywhere`). Không có `labels` ở câu `true_false`.
- **q4 đổi format (18/11):** `order_sequence` → `single_choice`, giữ `id`, `version: 1` (bài chưa publish). Khối `#### item` đổi thành `#### option` có `correct`; bỏ `answer`; bỏ thẻ mưa to. Hai lựa chọn mới không có dòng `id` (lựa chọn không mang id).
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Dry season" mở; chạm Áo mưa → thẻ về kệ, đọc `feedback` ("Think of water pouring from dark clouds."); chạm Ủng cao su → thẻ về kệ, đọc `feedback` ("Boots for splashing in big puddles."), lần sai thứ hai trong giỏ nên thẻ nón lá, bình tưới cây sáng lên; chạm Nón lá, Bình tưới cây → giỏ đóng, giỏ "Rainy season" mở; chạm Áo mưa, Ủng cao su → `done` và mũi tên sang Quiz.
- **Khởi động trỏ:** w1 → `thoi-tiet-va-cac-mua/mua-thu-va-mua-dong` (bài 3 phải có id trước), w2 → `noi-song-tren-trai-dat/dong-co-xavan` (đã có id).
- **Hình chép từ Discoverer:** `explore_fields` dùng `q2_rice` của `khung-long/trai-dat-rat-lau-ve-truoc`; `same_as` không sang nhóm tuổi khác, file chọn ảnh chép mục.
- **Từ EN có thể ngoài Starters/Movers:** season, rainy season, dry season, afternoon, puddle, dark clouds, rice fields, savanna, watering can, conical hat, raincoat, rubber boots, quilt, mango, ripe, bunches, Ho Chi Minh City. Nghe thử giọng EN đọc "Ho Chi Minh City", "savanna".
