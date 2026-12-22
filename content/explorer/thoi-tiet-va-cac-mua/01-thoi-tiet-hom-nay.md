---
id: 821c68e7-6b92-48f7-b282-13f3b9d57884
topic: thoi-tiet-va-cac-mua
slug: thoi-tiet-hom-nay
order: 1
stage: opener
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Weather today
vi: Thời tiết hôm nay
> Giữ đúng tên ở `content/syllabus.json` (key `new-weather-and-seasons`, bài số một).

## Mục tiêu
en: I can say what the weather is like.
vi: Em nói được hôm nay trời thế nào.
> Trạng thái: **nháp do AI soạn, chưa duyệt.** Soi Explorer lô E2 (SK-162, content-editor V1, 10/12): bậc sửa tại chỗ (ý chính 1, 3 ghép ô; `fact` ô Sunny cho q4); không bump.
> Chủ đề mới, không bám Oak (`_topic.md` mục Nguồn). Ý gộp từ bốn lesson "weather in …" của hai unit Year 1 cũ: chỉ lấy ý "tả thời tiết bằng từ đơn giản", viết lại toàn bộ.
> Bài mở chủ đề: thời tiết nhìn thấy hằng ngày (nắng, nhiều mây, mưa, lạnh) và cách mặc theo thời tiết. Sửa `sun_gone_when_cloudy` ở ô Học "Cloudy" (ví dụ bắt buộc "the Sun is still there") và câu q6 (gắn key).

## Ý chính
1.en: Sunny days are bright and hot.
1.vi: Ngày nắng trời sáng và nóng.
2.en: Rain falls. Everything gets wet.
2.vi: Trời mưa. Mọi thứ đều ướt.
3.en: On cold days, we wear warm clothes.
3.vi: Ngày lạnh, mình mặc quần áo ấm.
> K1–K16 (SK-162, 10/12): bậc sửa tại chỗ. K1, K3: ô đầu "Sunny" câu chính "Sunny days are bright and often hot." cạnh ảnh Mặt Trời sáng trên trời xanh (không mở bằng định nghĩa "weather"). K5: mạch nắng → mây → mưa → lạnh → mặc đồ. K8: vòng 2 (11/12) đổi ý 1, 2 để hết `same_best_group`: ý 1 → ô Sunny (chung sunny, days, are, bright, hot), ý 2 → ô Rainy (chung rain, falls, everything, gets, wet), ý 3 → ô Cold (chung on, cold, days, wear, warm); ý chính 1 bỏ "cloudy" (ô Cloudy vẫn học ở Học). K14 dự kiến 1–2 (weather; `clothes` chữ thường theo danh sách Explorer đã nạp). K16: 0 số.
> (Ý chính 1 cũ "The weather can be sunny, cloudy or rainy."; ý 3 cũ "We dress for the weather." chỉ chung một từ với ô nào, máy `key_point_picture`.)
> Từ cụ thể tới trừu tượng: điều nhìn thấy trên bầu trời, rồi điều cảm thấy trên da (nóng, lạnh), rồi việc mình làm theo thời tiết. Ý chính một đổi "windy" thành "cloudy" theo mục Lệch của `_topic.md` (phiên chính đã chấp nhận).
> [CẦN KIỂM] "Sunny days are often hot" đúng với trẻ Việt Nam (ngày nắng mùa đông miền Bắc vẫn lạnh, nên câu dùng "often" · "thường").

## Khởi động

> Hai câu, cả hai ôn chủ đề trước vì đây là bài đầu của chủ đề (nếp SK-045): w1 ôn *Những nơi sống trên Trái Đất* bài một (mốc khoảng hai tuần, nơi rất lạnh); w2 ôn *Gọi tên và nhóm động vật* bài ba (mốc khoảng một tháng, `all_birds_fly`).

### w1
id: d406146d-e14f-4315-a8c7-c57303d09708
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: noi-song-tren-trai-dat/bac-cuc
> ôn bài bac-cuc, ô Ice and snow
prompt.en: Which place is very cold?
prompt.vi: Nơi nào rất lạnh?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of your freezer at home.
hint.vi: Em nghĩ tới ngăn đá tủ lạnh ở nhà nhé.
explanation_correct.en: Yes! The Arctic is icy and very cold.
explanation_correct.vi: Đúng rồi! Bắc Cực đầy băng và rất lạnh.
explanation_wrong.en: The answer is the sea ice. Ice is cold.
explanation_wrong.vi: Đáp án là băng trên biển. Băng rất lạnh.
> Ôn ý chính một của bài đó ("The Arctic is icy and very cold."), nối sang chữ "cold" của bài này. Hai cảnh khác hẳn bằng mắt (băng trắng, cát vàng cam). Gợi ý trỏ tới cảnh quen ở nhà (ngăn đá tủ lạnh), không gọi tên đáp án ở cả hai thứ tiếng: bản EN không dùng chữ "ice" vì đó là chữ của nhãn đáp án (sửa 17/11 theo rà chữ N3).

#### option w1_ice
correct: true
label.en: sea ice
label.vi: băng trên biển
image.brief: Dùng lại hình `explore_ice` ở bài `noi-song-tren-trai-dat/bac-cuc`. Từ khoá tìm ảnh (EN): Arctic sea ice
image.alt.en: Ice floating on the sea
image.alt.vi: Băng trôi trên mặt biển
> `alt` riêng của chủ đề (bảng "Hình của chủ đề khác" ở `_topic.md`): `alt` gốc "Sea ice on a cold sea" có chữ "cold" của câu hỏi.

#### option w1_desert
correct: false
feedback.en: The Sahara is hot and sandy.
feedback.vi: Sa mạc Xa-ha-ra nóng và đầy cát.
label.en: Sahara
label.vi: Xa-ha-ra
image.brief: Dùng lại hình `explore_sahara` ở bài `noi-song-tren-trai-dat/sa-mac`. Từ khoá tìm ảnh (EN): Sahara dunes
image.alt.en: Big sand dunes in the Sahara
image.alt.vi: Những đồi cát lớn ở Xa-ha-ra

### w2
id: ffba2db2-bb8f-4985-98ee-f77849aef86b
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/chim-va-bo-sat
> ôn bài chim-va-bo-sat, ô Some birds cannot fly
prompt.en: A penguin flies high in the sky.
prompt.vi: Chim cánh cụt bay cao trên trời.
image.brief: Dùng lại hình `tray_penguin` ở bài `goi-ten-va-nhom-dong-vat/chim-va-bo-sat`. Từ khoá tìm ảnh (EN): penguin standing rocks side view
image.alt.en: A penguin on a rock
image.alt.vi: Chim cánh cụt đứng trên tảng đá
answer: false
hint.en: Look at the penguin's short wings.
hint.vi: Em nhìn đôi cánh ngắn của chim cánh cụt nhé.
explanation_correct.en: A penguin uses its wings to swim.
explanation_correct.vi: Chim cánh cụt dùng đôi cánh để bơi.
explanation_wrong.en: This is false. A penguin cannot fly.
explanation_wrong.vi: Câu này sai. Chim cánh cụt không bay được.
feedback_true.en: A penguin walks on land and swims.
feedback_true.vi: Chim cánh cụt đi bộ trên cạn và bơi dưới nước.
> Câu mới, khác "Every bird can fly." của #1 bài 4 w2: nói về một con vật bé nhìn thấy trong hình. `explanation_correct` đứng một mình được cho thẻ "Ý sai → Ý đúng".
> [CẦN KIỂM] Chim cánh cụt không bay được, dùng cánh như mái chèo để bơi (đã kiểm ở #1 bài 3).

## Học

> Câu hỏi trục: What is the weather like today? · Hôm nay trời thế nào?
> Trật tự ô (K5): nắng → nhiều mây → mưa → lạnh (và mặc đồ), từ điều nhìn thấy trên trời tới điều cảm thấy trên da.
> Bốn ô, từ điều nhìn thấy trên bầu trời (nắng, mây, mưa) tới điều cảm thấy và cách mặc (lạnh). Gió chỉ nói ở ví dụ ô "Cold" (mục Lệch của `_topic.md`).
> Ô "Cloudy" mang ý sửa misconception (ví dụ bắt buộc "the Sun is still there"). Ô "Sunny" có ví dụ an toàn bắt buộc "never look straight at the Sun".
> Chữ cần dạy trước khi hỏi: "clothes dry fast" (q4) ở ô "Sunny", thay gợi ý "drink lots of water"; "wear a hat in the sun" (bài 2 q4) cũng ở ô "Sunny".
> SK-070 lô 2 (26/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Lời dặn an toàn bắt buộc "never look straight at the Sun" (ví dụ một ô "Sunny") nay là `fact` ô đó, nói bằng lý do (luật 5, Quyết định 22). Ba ý khác không chuyển, xử lý ở câu hỏi: "wet clothes dry fast" (câu q4 thành DOK 2 thật: bé suy từ "nắng, nóng" và "mưa làm ướt"); "wear a hat in the sun" (bài 2 q4: hiểu biết đời thường và món nón lá ở nhóm Trời nắng của kệ Chơi bài này); "we wear a raincoat" (câu q1: tên đồ vật "raincoat" · "áo mưa" đã có chữ "mưa", món áo mưa ở nhóm Trời mưa của kệ Chơi). Sửa 26/11 theo tester lô 2 (Nên sửa 1): app không đọc câu ví dụ từ vựng (trang Từ mới chỉ đọc chữ `term`), nên câu ví dụ không là căn cứ. Ý "the Sun is still there" (ô "Cloudy", câu q6): câu chính "Clouds can hide the Sun for a while." và ảnh tia nắng sau mây mang ý sửa; câu q6 vẫn là DOK 2. Gió (ví dụ hai ô "Cold") không còn được đọc ở chủ đề này. Bảng hệ quả ở SK-070 mục "Content-editor lô 2".
> SK-071 (29/11): "nhóm Trời nắng, Trời mưa của kệ Chơi" ở dòng trên nay là giỏ "Sunny" (thẻ nón lá, áo cộc tay) và giỏ "Rainy" (thẻ áo mưa, ủng cao su); hai căn cứ vẫn đúng.

### explore
id: f9913591-f659-48b6-bb46-1c8e2ce0028a
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_sunny
label.en: Sunny
label.vi: Trời nắng
color: vang_hoe
sentence.en: Sunny days are bright and often hot.
sentence.vi: Ngày nắng trời sáng và thường nóng.
fact.en: Wet clothes dry fast in the sun.
fact.vi: Quần áo ướt phơi nắng khô rất nhanh.
> (đã bỏ, SK-162: `fact` cũ về mắt đổi thành "Wet clothes dry fast in the sun." cho câu q4; không còn lời dặn nhìn Mặt Trời trong chữ bé nghe) Nhìn thẳng vào Mặt Trời, kể cả trong thời gian ngắn, có thể làm hỏng mắt. Nguồn (đã mở 26/11): NASA Science, "Eclipse Safety", https://science.nasa.gov/eclipses/safety/ ("it is not safe to look directly at the Sun without specialized eye protection for solar viewing."); Cleveland Clinic, "Solar Retinopathy", https://my.clevelandclinic.org/health/diseases/solar-retinopathy ("Staring at the sun … can damage the retinas in your eyes"). SK-111 giữ cờ: dòng an toàn (mắt); nguồn NASA, Cleveland Clinic đỡ đúng câu, chờ người kiểm.
> Lời dặn an toàn bắt buộc của ô (trước là ví dụ một "never look straight at the Sun"), nay nói bằng lý do (luật 5, Quyết định 22), không dùng khuôn "look, but never touch". Không bảo bé nhìn lên trời.
image.brief: Dùng lại hình `q1` ở bài `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat`. Từ khoá tìm ảnh (EN): sun bright blue sky
image.alt.en: The bright sun in the sky
image.alt.vi: Mặt Trời chói sáng trên trời
examples.1.en: never look straight at the Sun
examples.1.vi: đừng bao giờ nhìn thẳng vào Mặt Trời
examples.2.en: wear a hat in the sun
examples.2.vi: đội nón khi ra nắng
examples.3.en: wet clothes dry fast
examples.3.vi: quần áo ướt mau khô
> Hình của nhóm Discoverer: **chép mục** sang chủ đề này (`same_as` không sang nhóm tuổi khác), giữ `alt` gốc. Đây là ảnh duy nhất của chủ đề có đĩa Mặt Trời (Quy ước hình số sáu); không ảnh người nhìn lên Mặt Trời.
> Ví dụ hai, ba là chữ cần dạy trước cho bài 2 q4 (nón) và câu q4 bài này (phơi đồ). Từ SK-070 lô 2 không còn được đọc; xử lý ở dòng `>` đầu mục Học.
> [CẦN KIỂM] Nắng làm quần áo ướt mau khô (kinh nghiệm phổ thông).

#### group explore_cloudy
label.en: Cloudy
label.vi: Trời nhiều mây
color: gi_dong
sentence.en: Clouds can hide the Sun for a while.
sentence.vi: Mây có thể che Mặt Trời một lúc.
fact.en: Clouds are made of tiny water drops.
fact.vi: Đám mây được tạo nên từ những giọt nước nhỏ xíu.
> Đã kiểm SK-111 (Met Office, NOAA NESDIS) Mây gồm rất nhiều giọt nước (hay tinh thể băng) nhỏ xíu. Nguồn (đã mở 26/11): Met Office, "Clouds", https://weather.metoffice.gov.uk/learn-about/weather/types-of-weather/clouds ("The water vapour (gas) then condenses to form tiny water droplets (liquid)."); NOAA NESDIS (K-12), "Types of Clouds", https://www.nesdis.noaa.gov/about/k-12-education/atmosphere/types-of-clouds ("All clouds are made up of basically the same thing: water droplets or ice crystals that float in the sky."). Câu bỏ ý tinh thể băng (mây cao): đơn giản hoá cho trẻ.
> Không nói chữ "still there", "goes away" của câu q6 (`sun_gone_when_cloudy`, DOK 2). EN bảy từ (câu chính tám từ, chữ in mười lăm). Câu nói "drops of water", không nói tinh thể băng (khái niệm mới). Không trùng câu ví dụ từ `cloudy`, `weather`.
image.brief: [ảnh] Bầu trời nhiều mây, Mặt Trời nằm sau một đám mây dày, thấy rõ những tia nắng lọt qua mép mây toả xuống; đĩa Mặt Trời bị mây che kín, ảnh không chói; trời xanh quanh đám mây, khung chỉ có trời, không thấy mặt đất; ảnh ngang có khoảng trống (dùng cả khung vuông ở Học và khung 4:3 của câu q6); không có người, không có máy bay, không có cầu vồng, không có chữ; không mây giông đen kịt, không sét. Từ khoá tìm ảnh (EN): sun behind clouds; sunbeams through clouds; crepuscular rays
image.alt.en: Sunbeams through the clouds
image.alt.vi: Tia nắng xuyên qua mây
examples.1.en: the Sun is still there
examples.1.vi: Mặt Trời vẫn ở đó
examples.2.en: sunbeams shine through the clouds
examples.2.vi: tia nắng lọt qua những đám mây
examples.3.en: the sky looks grey
examples.3.vi: bầu trời trông xám
> Hình gốc của cả chủ đề (bảng Hình dùng chung ở `_topic.md`): câu q6 và từ `weather` dùng lại. Khác ảnh `q3_cloudy` (mây trắng xen mây xám, không thấy nắng) của câu q3.
> Ví dụ một là ví dụ bắt buộc, chuẩn bị cho câu q6. Từ SK-070 lô 2 app không đọc ví dụ; câu chính ("che một lúc") và ảnh tia nắng sau mây mang ý sửa, `fact` không nói chữ của q6.

#### group explore_rainy
label.en: Rainy
label.vi: Trời mưa
color: cham
sentence.en: Rain falls and everything gets wet.
sentence.vi: Mưa rơi xuống, mọi thứ đều ướt.
fact.en: After rain, the ground has a special smell.
fact.vi: Sau cơn mưa, mặt đất có một mùi rất riêng.
> Đã kiểm SK-111 (MIT News, PBS) Mưa rơi xuống đất khô làm bay lên một mùi rất riêng (gọi là petrichor; một phần do chất geosmin của vi khuẩn trong đất). Nguồn (đã mở 26/11): MIT News, "Rainfall can release aerosols, study finds" (2015), https://news.mit.edu/2015/rainfall-can-release-aerosols-0114 (petrichor, "the smell released after a light rain"); PBS (video ACS Reactions), https://www.pbs.org/video/whats-that-after-rain-smell-made-of-trvyo8 ("The earthy smell of a gentle rain after a dry spell is so evocative that it has its own word.").
> Không dùng ý ếch kêu sau mưa (ví dụ ba; lô 1 đã có hai câu ếch kêu, bài học lô 1 mục 3). Luật 7: mùi không thấy trong ảnh. *Cơ thể của em* bài bốn có ví dụ "the ground after rain" ở ô Smell (không còn được đọc từ lô 2): không trùng `fact`.
image.brief: Dùng lại hình `q1_rain` ở bài `be-mat-trai-dat/nui-lua`. Từ khoá tìm ảnh (EN): heavy rain house garden
image.alt.en: Heavy rain falling
image.alt.vi: Mưa to đang rơi
examples.1.en: we wear a raincoat
examples.1.vi: mình mặc áo mưa
examples.2.en: rubber boots for puddles
examples.2.vi: đi ủng cao su lội vũng nước
examples.3.en: frogs croak after rain
examples.3.vi: ếch kêu sau cơn mưa
> Hình của nhóm Discoverer (ảnh Estonia, CC0): **chép mục** sang chủ đề này, giữ `alt` gốc. Mưa to rồi tạnh, không ngập đường (Quy ước hình số năm).
> Câu chính nói điều bé thấy trong ảnh (mưa to trên căn nhà gỗ, mái và vườn ướt); áo mưa chuyển xuống ví dụ một, vẫn dạy trước câu q1 (sửa 18/11 theo ios-dev ý 4, tester g7). Bỏ ví dụ "the roads get wet" (ảnh không thấy đường); từ `rainy` vẫn dùng câu ví dụ ấy.
> [CẦN KIỂM] Ếch đồng kêu nhiều sau mưa.

#### group explore_cold
label.en: Cold
label.vi: Trời lạnh
color: nau_dat
sentence.en: On cold days, we wear a warm coat.
sentence.vi: Trời lạnh, mình mặc áo khoác ấm.
fact.en: A coat keeps your own warmth inside.
fact.vi: Áo khoác giữ hơi ấm của chính em ở bên trong.
> Đã kiểm SK-111 (Science Learning Hub, UNSW Physclips) Áo khoác không tự làm ra hơi ấm; nó giữ lớp không khí và hơi ấm của cơ thể lại. Nguồn (đã mở 26/11): Science Learning Hub (New Zealand), "Insulation", https://www.sciencelearn.org.nz/resources/1006-insulation ("Air is trapped between the layers of clothes and reduces the amount of heat energy that is lost."); UNSW Physclips, "Thermal radiation", https://animations.physics.unsw.edu.au/jw/thermal-radiation.htm (lớp cách nhiệt là "the air trapped between you and the fabric").
> Không nói khăn len (câu q5 "A scarf is good for a hot day.", DOK 2). Gần ý câu ví dụ từ `coat` của bài 3 ("My coat keeps me warm."), khác bài và khác ý (của chính em).
image.brief: [ảnh] Một chiếc áo phao màu trơn (đỏ) treo trên móc áo, nền trơn tối, thấy cả chiếc áo; không có người mặc, không có nhãn hiệu, không có chữ hay hình in trên áo, không có bao bì, không có tuyết. Từ khoá tìm ảnh (EN): winter coat hanger; puffer jacket hanger; wool coat hanging
image.alt.en: A warm coat on a hanger
image.alt.vi: Chiếc áo khoác ấm trên móc
examples.1.en: wrap a scarf
examples.1.vi: quàng khăn len
examples.2.en: a cold wind blows
examples.2.vi: gió lạnh thổi
examples.3.en: warm socks, too
examples.3.vi: đi cả tất ấm nữa
> Hình gốc của cả chủ đề (ảnh giỏ "Cold" ở Chơi từ SK-071, trước là món kệ; q1 bài này; bài 2 đến 6 dùng lại, cả hình ghép `explore_seasons` và `explore_clothes`). Chọn ảnh áo thật ấm, nhìn ra ngay là áo mùa lạnh (khác áo tay dài `q4_long_sleeve` của bài 6).

### new_words
id: b9775d1f-345a-473c-8241-871feac87cf3
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: weather, sunny, rainy

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): ba giỏ là ba kiểu thời tiết, đúng ba nhóm `required` cũ và nhãn ô Học: "Sunny" · "Trời nắng" (nón lá, áo cộc tay), "Rainy" · "Trời mưa" (áo mưa, ủng cao su), "Cold" · "Trời lạnh" (khăn len). Năm thẻ. Thẻ sai không vào giỏ; xếp hết năm thẻ là xong.
> Giỏ lấy lại ý SK-072 làm mất (đồ cho cả ba kiểu thời tiết, ý chính ba "We dress for the weather"). Theo luật ticket (mỗi nhóm `required` một giỏ).
> Bỏ nhóm `limit` "Not for sun, rain or cold" (cái gối, quả bóng): không phải ý của bài. Ý "đồ không liên quan thời tiết" không có câu Quiz nào hỏi, và không cần đề xuất (không là ý chính). Khoá `tray_pillow`, `tray_ball` là hình gốc mà bài khác còn trỏ tới: xem dòng `>` cuối khối giỏ.
> Thẻ áo khoác ấm bỏ: ảnh của nó chính là ảnh ô Học "Cold" (`explore_cold`), nay làm ảnh giỏ "Cold" (luật ảnh giỏ khác thẻ). Giỏ "Cold" còn một thẻ (khăn len); ba giỏ một tới hai thẻ mỗi giỏ, đúng luật.
> Ảnh giỏ: "Cold" lấy ảnh ô Học. "Sunny" và "Rainy" không lấy ô Học: ảnh Mặt Trời đã năm chỗ, ảnh mưa to trên nhà gỗ đã bốn chỗ trong bài (ô Học, q2 hay q3, q4, từ vựng). Dùng hai ảnh ô Học bài 4 cùng chủ đề: con đường khô dưới nắng (`explore_dry_season`, bóng cây đổ rõ) và mưa to trên phố (`explore_rainy_season`). Hai ảnh cảnh, không có đồ vật nào giống thẻ.
> Thứ tự giỏ: "Sunny" mở trước, rồi "Rainy", "Cold" là giỏ cuối. Nón lá cũng dùng khi mưa (`_topic.md` mục Lệch, bài 1 q1), nên giỏ "Sunny" phải mở trước giỏ "Rainy": nón lá vào giỏ nắng trước khi giỏ mưa mở, không có lần từ chối nào trái với điều bé thấy ở nhà. Lúc giỏ "Sunny" mở, chạm ủng cao su thì thẻ về kệ và bé nghe `feedback` "Boots for splashing in big puddles.".

### tray
id: 391e85b1-eddc-4c1b-add8-8d8bc345cb25
type: sort_into_groups
version: 1
prompt.en: Put each thing in its basket.
prompt.vi: Em xếp mỗi món vào đúng giỏ nhé.
messages.start.en: What weather is each thing for?
messages.start.vi: Mỗi món này dùng khi trời thế nào nhỉ?
messages.done.en: Great! We dress for the weather.
messages.done.vi: Tuyệt! Mình mặc quần áo hợp với thời tiết.
> `prompt` sáu từ, `start` sáu từ, `done` sáu từ (đúng chữ ý chính ba, đúng với cả bộ thẻ). Lời `balanced`, `has_limited` của khay SK-072 bỏ. Sinh lại clip `prompt`, `start`, `done` EN và VI.

#### group tray_sunny
label.en: Sunny
label.vi: Trời nắng
color: vang_hoe
image.brief: Dùng lại hình `explore_dry_season` ở bài `thoi-tiet-va-cac-mua/mua-mua-va-mua-kho`. Từ khoá tìm ảnh (EN): sunny dry road
image.alt.en: A dry road in the sunshine
image.alt.vi: Con đường khô dưới nắng

#### group tray_rainy
label.en: Rainy
label.vi: Trời mưa
color: cham
image.brief: Dùng lại hình `explore_rainy_season` ở bài `thoi-tiet-va-cac-mua/mua-mua-va-mua-kho`. Từ khoá tìm ảnh (EN): heavy rain street
image.alt.en: Heavy rain on a street
image.alt.vi: Mưa to trên phố

#### group tray_cold
label.en: Cold
label.vi: Trời lạnh
color: nau_dat
image.brief: Dùng lại hình `explore_cold`. Từ khoá tìm ảnh (EN): winter coat hanger
image.alt.en: A warm coat on a hanger
image.alt.vi: Chiếc áo khoác ấm trên móc
> Ba nhãn giỏ trùng chữ nhãn ô Học và bảng Tên gọi của `_topic.md` (một ý một nhãn), cùng màu với ô Học.
> **Khoá bỏ mà bài khác còn trỏ tới (SK-071 bước 2, 29/11):** `tray_ball` (hình gốc; `cay-quanh-em/cay-moc-len-tu-hat`, `cay-quanh-em/cay-can-gi-de-lon`, `lon-len/muon-lon-len-con-vat-can-gi` và bài 6 dùng lại) và `tray_pillow` (hình gốc; bài 6 dùng lại). Không giữ được là thẻ (không giỏ thời tiết nào nhận gối, bóng). Designer **giữ** hai mục ảnh `tray.tray_ball`, `tray.tray_pillow` của bài này trong `content/images/explorer/thoi-tiet-va-cac-mua/thoi-tiet-hom-nay.json` (như `tray.tray_carp` của *Những nơi sống trên Trái Đất* bài năm). Brief gốc cũ: `tray_pillow` "[ảnh] Một chiếc gối ngủ trơn màu, không hình in, đặt trên nền trơn hoặc trên giường trải ga trơn, thấy cả chiếc gối; không có người, không có nhãn hiệu, không có chữ. Từ khoá tìm ảnh (EN): plain white pillow; pillow on bed" (`alt` "A soft pillow" · "Chiếc gối mềm"); `tray_ball` "[ảnh] Những quả bóng nảy cao su nhiều màu chụp gần, nền sáng; không người, không nhãn hiệu, không chữ. Từ khoá tìm ảnh (EN): colourful rubber bouncy balls; rubber balls close up" (`alt` "Colourful rubber balls" · "Những quả bóng cao su nhiều màu"). Lô bước 2 của chủ đề đang trỏ tới (`cay-quanh-em`, `lon-len`) chép brief gốc này sang chỗ dùng nếu vẫn giữ quả bóng; đề xuất ở SK-071.

#### item tray_hat
label.en: Conical hats
label.vi: Nón lá
group: tray_sunny
image.brief: Dùng lại hình `w1_hat` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Ảnh là nhiều chiếc nón lá treo thành hàng. Từ khoá tìm ảnh (EN): Vietnamese conical hat non la
image.alt.en: Conical hats hanging in rows
image.alt.vi: Những chiếc nón lá treo thành hàng
feedback.en: Look! They shade your face and head.
feedback.vi: Em nhìn xem, nón che mát cho mặt và đầu em.
> Ảnh trang gốc ghi "Nón lá đồ chơi": designer kiểm trên kệ 1:1 có trông như nón thật không (mục Đề xuất của `_topic.md`, designer ý 2).
> SK-114 F3 (content-editor 01/12, vòng 2, nháp AI; pm chốt điểm 5): ảnh là khoảng mười hai chiếc nón treo, designer không tìm được ảnh một chiếc nón hợp lệ (SK-114 Thảo luận), nên ảnh giữ, nhãn và `alt` đổi sang số nhiều theo đề xuất designer. `label.en` "Conical hat" → "Conical hats"; `feedback.en` "It" → "They". Chữ VI "Nón lá", "nón che mát…" đúng cả số ít lẫn số nhiều, không đổi.

#### item tray_raincoat
label.en: Raincoat
label.vi: Áo mưa
group: tray_rainy
image.brief: [ảnh] Một chiếc áo mưa vàng bóng có mũ trùm và hai tay áo, trải trên cỏ, thấy cả chiếc áo; phía sau có vài áo mưa khác; không có người mặc, không có nhãn hiệu, không có chữ hay hình in, không có bao bì. Từ khoá tìm ảnh (EN): yellow raincoat with hood; yellow rain jacket on grass
image.alt.en: A yellow raincoat with a hood
image.alt.vi: Chiếc áo mưa vàng có mũ
feedback.en: Think of water falling from the clouds.
feedback.vi: Em nghĩ tới nước rơi xuống từ những đám mây nhé.
> Hình gốc của cả chủ đề (q1, từ `raincoat`; bài 4, 5, 6 dùng lại). Không dùng hình tự vẽ áo mưa của *Hô hấp* (cả chủ đề này toàn ảnh).
> Ảnh đổi 18/11 (designer, sau chạy thử): áo mưa cánh dơi cũ không có tay áo, crop nào cũng chỉ ra một khối vàng; ảnh mới là áo mưa vàng có mũ, hai tay áo, trải trên cỏ. `alt` sửa theo ảnh mới.

#### item tray_tshirt
label.en: T-shirt
label.vi: Áo cộc tay
group: tray_sunny
image.brief: [ảnh] Một chiếc áo cộc tay trơn màu, trải phẳng hoặc treo trên móc, nền trơn sáng; không có người mặc, không có chữ, không có hình in, không có nhãn hiệu. Từ khoá tìm ảnh (EN): plain t-shirt; blank t-shirt flat lay
image.alt.en: A short-sleeved T-shirt
image.alt.vi: Chiếc áo cộc tay
feedback.en: Short, thin sleeves. When do we feel hot?
feedback.vi: Tay áo ngắn và mỏng. Khi nào em thấy nóng?
> Hình gốc của cả chủ đề (q1; bài 3, 6 dùng lại, cả hình ghép `explore_clothes`).

#### item tray_boots
label.en: Rubber boots
label.vi: Ủng cao su
group: tray_rainy
image.brief: [ảnh] Một đôi ủng cao su trơn màu đứng cạnh nhau trên nền trơn hoặc trên thảm, chụp từ trên chếch xuống, thấy cả đôi; không có người đi, không có nhãn hiệu, không có chữ, không có bùn bẩn nhiều. Từ khoá tìm ảnh (EN): rubber boots pair; rain boots
image.alt.en: A pair of rubber boots
image.alt.vi: Đôi ủng cao su
feedback.en: Boots for splashing in big puddles.
feedback.vi: Ủng để lội qua những vũng nước to.
> Hình gốc của cả chủ đề (bài 4, 6 dùng lại).

#### item tray_scarf
label.en: Scarf
label.vi: Khăn len
group: tray_cold
image.brief: [ảnh] Một chiếc khăn len đan gấp gọn hoặc treo trên móc, thấy rõ sợi len đan, nền trơn; không có người quàng, không có nhãn hiệu, không có chữ. Từ khoá tìm ảnh (EN): knitted wool scarf; folded knit scarf
image.alt.en: A knitted scarf
image.alt.vi: Chiếc khăn len
feedback.en: Feel the thick wool. It keeps you warm.
feedback.vi: Em xem len dày này. Nó giữ ấm cho em.
> Hình gốc của cả chủ đề (q5; bài 2, 3, 4, 6 dùng lại).
> `feedback` sáu tới tám từ EN, không gọi tên giỏ đúng của thẻ (không "sun", "rain", "cold", "nắng", "mưa", "lạnh", "trời"). Mỗi câu trỏ một điều nhìn thấy hay việc đồ vật làm (che mặt, tay áo mỏng, nước rơi từ mây, lội vũng nước, len dày). Câu áo mưa, ủng không nói "dry" · "khô" để khỏi lẫn với giỏ nắng.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format: `single_choice` (q1, q3, q4, q5, đều ba lựa chọn), `true_false` (q2 Sai, q6 Đúng). Không `order_sequence` (bài 1, 2 theo Khung chung).
> SK-193 (content-editor, nháp AI): bớt Đúng/Sai còn hai; q2 đổi câu, q3 hỏi trời nhiều mây, q4 thêm lựa chọn, q5 đổi sang chọn hình (vũng nước), q6 đổi sang câu Đúng.
> Hình câu `single_choice` là hàng rào tre trung tính (app Explorer ẩn hình câu hỏi khi mọi lựa chọn có hình). Câu nào cũng tự đủ nghĩa khi chỉ nghe.
> Không câu nào, kể cả gợi ý, bảo bé nhìn Mặt Trời hay nhìn lên trời (Lỗi hay gặp số mười lăm).

### q1
id: 6eca02d6-8ad2-4fb5-b219-9d64f9700e11
format: single_choice
version: 1
dok: 1
> dựa trên ô Rainy
> K10: áo mưa (raincoat) không có chữ ở ô Rainy; bé vừa xếp thẻ áo mưa vào giỏ "Rainy" ở phần Chơi ngay trước Quiz, và câu hỏi "What do we wear on rainy days?" có ảnh ba món để chọn. Miễn, chờ pm nhận (L20).
prompt.en: What do we wear on rainy days?
prompt.vi: Trời mưa, mình mặc gì?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think how to stay dry in the rain.
hint.vi: Em nghĩ xem làm sao để khỏi ướt khi trời mưa nhé.
explanation_correct.en: Yes! A raincoat keeps the rain off.
explanation_correct.vi: Đúng rồi! Áo mưa che mưa cho em.
explanation_wrong.en: The answer is the raincoat. It keeps you dry.
explanation_wrong.vi: Đáp án là áo mưa. Áo mưa giữ cho em khô ráo.
> Nhớ lại ví dụ một ô "Rainy" ("we wear a raincoat") và nhóm Trời mưa ở kệ Chơi. Từ SK-070 lô 2 ví dụ không còn được đọc: tên đồ vật "raincoat" · "áo mưa" đã mang chữ "mưa", món áo mưa ở nhóm Trời mưa của kệ Chơi và gợi ý "how to stay dry" đủ cho câu DOK 1 này (app không đọc câu ví dụ từ vựng; `raincoat` không có trong `term_keys`). Lựa chọn sai là áo khoác, áo cộc tay, không có nón lá (nón lá cũng dùng khi mưa, nước đôi; mục Lệch của `_topic.md`).
> SK-071 (29/11): "nhóm Trời mưa ở kệ Chơi" nay là giỏ "Rainy" · "Trời mưa" (thẻ áo mưa, ủng cao su); căn cứ không đổi.

#### option q1_coat
correct: false
feedback.en: A warm coat is for cold days.
feedback.vi: Áo khoác ấm dùng cho ngày lạnh.
label.en: warm coat
label.vi: áo khoác ấm
image.brief: Dùng lại hình `explore_cold`. Từ khoá tìm ảnh (EN): winter coat hanger
image.alt.en: A warm coat on a hanger
image.alt.vi: Chiếc áo khoác ấm trên móc

#### option q1_raincoat
correct: true
label.en: raincoat
label.vi: áo mưa
image.brief: Dùng lại hình `tray_raincoat`. Từ khoá tìm ảnh (EN): yellow raincoat with hood
image.alt.en: A yellow raincoat with a hood
image.alt.vi: Chiếc áo khoác vàng có mũ

#### option q1_tshirt
correct: false
feedback.en: A T-shirt is for hot days.
feedback.vi: Áo cộc tay dùng cho ngày nóng.
label.en: T-shirt
label.vi: áo cộc tay
image.brief: Dùng lại hình `tray_tshirt`. Từ khoá tìm ảnh (EN): plain t-shirt
image.alt.en: A short-sleeved T-shirt
image.alt.vi: Chiếc áo cộc tay

### q2
id: 77ec7d77-0ad3-4ab7-b59e-1e8d4039791d
format: true_false
version: 2
dok: 1
> dựa trên ô Cold (`fact`: áo khoác giữ hơi ấm của chính em)
prompt.en: A coat makes its own warmth.
prompt.vi: Áo khoác tự làm ra hơi ấm.
image.brief: Dùng lại hình `explore_cold`. Từ khoá tìm ảnh (EN): winter coat hanger
image.alt.en: A warm coat on a hanger
image.alt.vi: Chiếc áo khoác ấm trên móc
answer: false
hint.en: Think where your warmth comes from.
hint.vi: Em nghĩ xem hơi ấm của em từ đâu ra nhé.
explanation_correct.en: A coat keeps your own warmth inside.
explanation_correct.vi: Áo khoác giữ hơi ấm của chính em ở bên trong.
explanation_wrong.en: This is false. The warmth comes from you.
explanation_wrong.vi: Câu này sai. Hơi ấm là từ người em.
feedback_true.en: A coat on a hanger does not heat.
feedback_true.vi: Áo khoác treo trên móc đâu có nóng lên.
> DOK 1: nhớ lại `fact` ô "Cold". Bé còn nghĩ "áo làm mình nóng" sẽ chạm ngón cái lên.

### q3
id: fb4f0d94-44c9-449b-ad57-fe743a3ac7e9
format: single_choice
version: 2
dok: 1
> dựa trên ô Cloudy (`fact` "Clouds are made of tiny water drops.")
> SK-193 (22/12): câu cũ ("Which picture shows a cloudy day?") chỉ cần khớp chữ.
prompt.en: What is made of tiny water drops?
prompt.vi: Cái gì làm từ những giọt nước li ti?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of what can hide the Sun.
hint.vi: Em nghĩ xem cái gì che được Mặt Trời nhé.
explanation_correct.en: Yes! Water drops float together as clouds.
explanation_correct.vi: Đúng rồi! Các giọt nước tụ lại thành mây.
explanation_wrong.en: The answer is clouds. They hold tiny drops.
explanation_wrong.vi: Đáp án là mây. Mây có những giọt nước nhỏ.

#### option q3_sunny
correct: false
feedback.en: The Sun is made of very hot gas.
feedback.vi: Mặt Trời làm từ khí rất nóng.
label.en: the Sun
label.vi: Mặt Trời
image.brief: [ảnh] Mặt Trời sáng chói trên nền trời. Từ khoá tìm ảnh (EN): sun bright sky
image.alt.en: A bright glow above the branches
image.alt.vi: Quầng sáng chói trên cành cây

#### option q3_cloudy
correct: true
label.en: clouds
label.vi: mây
image.brief: [ảnh] Mây trắng và mây xám trên cánh đồng. Từ khoá tìm ảnh (EN): cloudy sky fields
image.alt.en: White and grey shapes over the fields
image.alt.vi: Những mảng trắng và xám trên cánh đồng

#### option q3_sand
correct: false
feedback.en: Sand is made of tiny bits of rock.
feedback.vi: Cát làm từ những mẩu đá li ti.
label.en: sand
label.vi: cát
image.brief: Dùng lại hình `q4_dunes` ở bài `sinh-vat-song-o-dau/noi-song-cua-con-vat`. Từ khoá tìm ảnh (EN): sand dunes
image.alt.en: Yellow hills under a blue sky
image.alt.vi: Những đồi vàng dưới trời xanh

### q4
id: 18617641-84c3-42b1-8d77-2ac19786000f
format: single_choice
version: 2
dok: 2
> dựa trên ô Sunny (`fact`: quần áo ướt phơi nắng khô nhanh) và ô Rainy (câu chính "everything gets wet")
prompt.en: Which day is best for drying clothes?
prompt.vi: Ngày nào phơi quần áo mau khô nhất?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of wet clothes on the line.
hint.vi: Em nghĩ tới quần áo ướt phơi trên dây nhé.
explanation_correct.en: Yes! Warm sunshine dries clothes fast.
explanation_correct.vi: Đúng rồi! Nắng ấm làm quần áo mau khô.
explanation_wrong.en: The answer is the sunny day. Sunshine dries clothes.
explanation_wrong.vi: Đáp án là ngày nắng. Nắng làm quần áo mau khô.
> DOK 2: áp điều đã học vào việc nhà quen thuộc (câu chính ô "Sunny", `fact` ô "Sunny", ô "Rainy"). Ba lựa chọn, ba ảnh trời của câu q3.

#### option q4_rainy
correct: false
feedback.en: Rain makes the clothes wet again.
feedback.vi: Mưa làm quần áo ướt thêm.
label.en: rainy day
label.vi: ngày mưa
image.brief: Dùng lại hình `q4_rain` ở bài `thoi-tiet-va-cac-mua/mua-mua-va-mua-kho`. Từ khoá tìm ảnh (EN): heavy rain street
image.alt.en: Water pouring down on a street
image.alt.vi: Nước trút xuống đường phố

#### option q4_sunny
correct: true
label.en: sunny day
label.vi: ngày nắng
image.brief: Dùng lại hình `q3_sunny`. Từ khoá tìm ảnh (EN): sun bright blue sky
image.alt.en: The bright sun in the sky
image.alt.vi: Mặt Trời chói sáng trên trời

#### option q4_cloudy
correct: false
feedback.en: Clouds hide the warm sunshine.
feedback.vi: Mây che mất nắng ấm rồi.
label.en: cloudy day
label.vi: ngày nhiều mây
image.brief: Dùng lại hình `q3_cloudy`. Từ khoá tìm ảnh (EN): cloudy sky grey white clouds countryside
image.alt.en: White and grey clouds over the fields
image.alt.vi: Mây trắng và mây xám trên cánh đồng

### q5
id: 01dc9a0a-833f-4742-8949-954eda06bf38
format: single_choice
version: 2
dok: 2
> dựa trên ô Rainy (mưa rơi xuống, mọi thứ đều ướt)
prompt.en: Where did rain just fall?
prompt.vi: Chỗ nào trời vừa mưa?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think what rain leaves on the ground.
hint.vi: Em nghĩ xem mưa để lại gì trên mặt đất nhé.
explanation_correct.en: Yes! Rain left a puddle there.
explanation_correct.vi: Đúng rồi! Mưa để lại một vũng nước ở đó.
explanation_wrong.en: The answer is the puddle. Rain leaves water.
explanation_wrong.vi: Đáp án là vũng nước. Mưa để lại nước trên đất.
> DOK 2: suy ngược từ dấu vết còn lại ra cơn mưa. Ba mặt đất khác nhau rõ bằng mắt: đường có vũng nước, cát khô, mặt đá khô dưới nắng.

#### option q5_puddle
correct: true
label.en: puddle
label.vi: vũng nước
image.brief: Dùng lại hình `q1_puddle` ở bài `song-ho-va-vong-tuan-hoan-nuoc/nuoc-ngam` (chép mục). Từ khoá tìm ảnh (EN): puddle on dirt road after rain
image.alt.en: A puddle on a flat dirt path
image.alt.vi: Vũng nước trên con đường đất phẳng

#### option q5_sand
correct: false
feedback.en: This sand is loose and dry.
feedback.vi: Cát này rời và khô.
label.en: dry sand
label.vi: cát khô
image.brief: Dùng lại hình `q1_sand` ở bài `cay-song-the-nao/cay-thich-nghi-voi-noi-kho` (chép mục). Từ khoá tìm ảnh (EN): dry sand dune
image.alt.en: Dry sand trickling down a dune
image.alt.vi: Cát khô trôi xuống sườn đồi cát

#### option q5_rock
correct: false
feedback.en: This rock looks dry in the sun.
feedback.vi: Tảng đá này khô ráo dưới nắng.
label.en: bare rock
label.vi: đá trơ trụi
image.brief: Dùng lại hình `q4_top` ở bài `dai-duong/bo-bien-va-vung-trieu` (chép mục). Từ khoá tìm ảnh (EN): bare dry rock in sunshine
image.alt.en: The bare, sunny top of a rock
image.alt.vi: Mặt đá trơ trụi dưới nắng

### q6
id: 623f9fc2-6964-46bc-9958-698f63190ddd
format: true_false
version: 2
dok: 2
misconception: sun_gone_when_cloudy
> dựa trên ô Cloudy
prompt.en: Behind grey clouds, the Sun keeps shining.
prompt.vi: Sau đám mây xám, Mặt Trời vẫn chiếu sáng.
image.brief: Dùng lại hình `explore_cloudy`. Từ khoá tìm ảnh (EN): sun behind clouds
image.alt.en: Sunbeams through the clouds
image.alt.vi: Tia nắng xuyên qua mây
answer: true
hint.en: Think of daylight on a cloudy day.
hint.vi: Em nghĩ tới ánh sáng ban ngày khi trời nhiều mây nhé.
explanation_correct.en: Yes! The Sun is still there.
explanation_correct.vi: Đúng rồi! Mặt Trời vẫn ở đó.
explanation_wrong.en: This is true. Clouds just cover the Sun.
explanation_wrong.vi: Câu này đúng. Mây chỉ che Mặt Trời thôi.
feedback_false.en: Sunbeams still shine through the clouds.
feedback_false.vi: Tia nắng vẫn lọt qua những đám mây.
> Câu misconception (`sun_gone_when_cloudy`), DOK 2: bé còn nghĩ "mây che là Mặt Trời tắt" sẽ chạm ngón cái xuống. Không nói ngày, đêm, không bảo bé nhìn lên trời.

## Từ vựng

### weather
id: 2fa91ac7-6b86-432a-a7a0-93cb7d296308
tier: core
term.en: weather
term.vi: thời tiết
example.en: What is the weather like today?
example.vi: Hôm nay thời tiết thế nào?
image.brief: Dùng lại hình `explore_cloudy`. Từ khoá tìm ảnh (EN): sun behind clouds
image.alt.en: Sunbeams through the clouds
image.alt.vi: Tia nắng xuyên qua mây

### sunny
id: adc961d7-6e08-474e-b08f-1c23e4a6a27e
tier: core
term.en: sunny
term.vi: trời nắng
example.en: It is sunny, so I wear a hat.
example.vi: Trời nắng nên em đội nón.
image.brief: Dùng lại hình `q1` ở bài `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat`. Từ khoá tìm ảnh (EN): sun bright blue sky
image.alt.en: The bright sun in the sky
image.alt.vi: Mặt Trời chói sáng trên trời

### rainy
id: 39914dff-a498-44f4-adfd-8537d2c0d8d6
tier: core
term.en: rainy
term.vi: trời mưa
example.en: On rainy days, the roads get wet.
example.vi: Ngày mưa, đường sá ướt hết.
image.brief: Dùng lại hình `explore_rainy`. Từ khoá tìm ảnh (EN): heavy rain house garden
image.alt.en: Heavy rain falling
image.alt.vi: Mưa to đang rơi

### cloudy
id: 852fe308-f821-41f1-9ec6-0442ae8fd697
tier: extra
term.en: cloudy
term.vi: trời nhiều mây
example.en: On cloudy days, the sky looks grey.
example.vi: Ngày nhiều mây, bầu trời trông xám.
image.brief: Dùng lại hình `q3_cloudy`. Từ khoá tìm ảnh (EN): cloudy sky grey white clouds countryside
image.alt.en: White and grey clouds over the fields
image.alt.vi: Mây trắng và mây xám trên cánh đồng

### raincoat
id: d8012353-2f5c-4cdf-a2ac-7184b152bd73
tier: extra
term.en: raincoat
term.vi: áo mưa
example.en: I put on my raincoat in the rain.
example.vi: Trời mưa, em mặc áo mưa vào.
image.brief: Dùng lại hình `tray_raincoat`. Từ khoá tìm ảnh (EN): yellow raincoat with hood
image.alt.en: A yellow raincoat with a hood
image.alt.vi: Chiếc áo mưa vàng có mũ

## Thưởng

### rainbow_card
id: 250a8c6a-018b-48bc-91d5-6dfae1095535
set: weather
rarity: rare
name.en: Rainbow
name.vi: Cầu vồng
tag.en: After rain, in sunshine
tag.vi: Sau mưa, khi có nắng
fact.en: Rainbows show when sunlight meets raindrops.
fact.vi: Cầu vồng hiện ra khi nắng chiếu vào giọt mưa.
image.brief: [ảnh] Một cầu vồng rõ màu vắt ngang trời trên ruộng khoai nước sau mưa, trời phía sau còn mây xám; ảnh ngang chụp rộng; không thấy đĩa Mặt Trời, không có người, không có xe, không có nhà cao tầng, không có chữ; không phải ảnh ghép hay ảnh chỉnh màu quá mức. Không có ảnh hợp lệ chụp ở Việt Nam; `alt` không nêu tên nơi. Từ khoá tìm ảnh (EN): rainbow field; rainbow over rice field; rainbow countryside
image.alt.en: A rainbow over the fields
image.alt.vi: Cầu vồng trên cánh đồng
> [CẦN KIỂM] Cầu vồng thấy khi vừa có mưa vừa có nắng, Mặt Trời ở sau lưng người xem và trước mặt có mưa. `fact` chỉ nói "nắng chiếu vào giọt mưa", không dạy khúc xạ.
> Thẻ mới của bộ `set: weather` (khoá giao diện đã có).

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q2, q3, q4, q5, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** toàn ảnh chụp thật (CC0, PD, PDM, CC BY có ghi công). Không hình tự vẽ trong bài này; **không dùng hình tự vẽ** của *Thời tiết và thiên tai* hay *Hô hấp* (áo mưa, khăn len, nón…): một hình vẽ giữa các ảnh sẽ lộ đáp án.
- **Ảnh mới (chín):** `explore_cloudy` (nắng hắt sau mây, không chói), `explore_cold` (áo phao trên móc, nền tối), `tray_scarf` (khăn len), `tray_raincoat` (áo mưa vàng có mũ, hai tay áo, trải trên cỏ; đổi 18/11), `tray_tshirt` (áo cộc tay trơn), `tray_boots` (đôi ủng cao su), `tray_pillow` (gối trơn), `tray_ball` (những quả bóng cao su nhiều màu; đổi 18/11), `rainbow_card` (cầu vồng trên ruộng khoai nước). Tám ảnh đầu là **hình gốc của cả chủ đề** (bảng Hình dùng chung ở `_topic.md`): giữ đúng key và `alt`; `alt` của `tray_pillow` do bài này đặt ("A soft pillow" · "Chiếc gối mềm"), bài 6 chép theo.
- **Đồ vật không có người mặc** (Quy ước hình số hai): áo, khăn, nón, ủng treo trên móc, đặt trên bàn hay nền trơn; không nhãn hiệu, không chữ in, không bao bì. Bốn món áo quần trên kệ nên cùng kiểu chụp (nền trơn sáng), để không món nào nổi bật.
- **Chép mục từ Discoverer** (`same_as` không sang nhóm tuổi khác): `be-mat-trai-dat/nui-lua` `q3_sun` → `explore_sunny`; `be-mat-trai-dat/nui-lua` `q1_rain` → `explore_rainy`; `thoi-tiet-va-thien-tai/nang-mua-gio-may` `explore_cloudy` → `q3_cloudy`. Giữ `alt` gốc và ghi công.
- **Dùng lại trong Explorer:** `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha` `w1` (hàng rào tre: hình câu w1, q1, q3, q4) và `w1_hat` (nón lá, kệ Chơi); `goi-ten-va-nhom-dong-vat/chim-va-bo-sat` `tray_penguin` (w2); `noi-song-tren-trai-dat/bac-cuc` `explore_ice` (w1, `alt` riêng "Ice floating on the sea" · "Băng trôi trên mặt biển"); `noi-song-tren-trai-dat/sa-mac` `explore_sahara` (w1). Không dùng `sinh-vat-song-o-dau/vat-song-hay-khong-song` `q1_ball` nữa (ảnh có chữ nhãn hiệu; 18/11).
- **Mặt Trời:** chỉ `explore_sunny` có đĩa Mặt Trời; `explore_cloudy` thấy tia nắng, đĩa Mặt Trời bị mây che, không chói. Không ảnh người nhìn lên trời, không kính râm. Thẻ cầu vồng không thấy Mặt Trời.
- **Không thiên tai:** mưa to không ngập đường; mây không phải mây giông, không sét.
- **Ảnh khó:** `explore_cloudy` cần thấy rõ tia nắng lọt qua mây (từ khoá "crepuscular rays"); ảnh tia nắng đẹp thường có đĩa Mặt Trời lộ ra, chọn ảnh mây che kín đĩa. Nón lá `w1_hat` là ảnh "Nón lá đồ chơi": kiểm cỡ trên kệ 1:1, nếu trông như đồ chơi thì báo phiên chính để tìm ảnh nón lá thật.
- **Màu:** Học: nắng `vang_hoe`, nhiều mây `gi_dong`, mưa `cham`, lạnh `nau_dat`. Giỏ (SK-071, 29/11): trời nắng `vang_hoe`, trời mưa `cham`, trời lạnh `nau_dat` (cùng màu ô Học; nhóm `do_son` của khay cũ bỏ).
- **Màn giỏ (SK-071 bước 2):** "Sunny" là ảnh con đường khô dưới nắng của bài 4 (thẻ: nón lá, áo cộc tay), "Rainy" là ảnh mưa to trên phố của bài 4 (thẻ: áo mưa, ủng cao su), "Cold" là ảnh áo phao trên móc của ô Học "Cold" (thẻ: khăn len). Khung vuông `tray_item`: con đường thấy rõ bóng cây đổ và nắng, không thấy đĩa Mặt Trời; phố mưa thấy vệt mưa, không người mặc áo mưa (nếu khung vuông lộ người mặc áo mưa thì báo, vì giống thẻ áo mưa); áo phao thấy cả chiếc áo. Ảnh `tray_coat` (thẻ cũ) nay là ảnh giỏ, cùng ảnh `explore_cold`. Mục ảnh `tray.tray_coat` của bài này bỏ được (không bài nào trỏ `tray_coat` của bài 1). **Giữ** mục `tray.tray_pillow`, `tray.tray_ball` (hình gốc, bài 6 và các chủ đề `cay-quanh-em`, `lon-len` trỏ tới; dòng `>` cuối khối giỏ).
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), sau khi đổi giỏ; chốt sau khi phiên chính chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `mua-mua-va-mua-kho/explore_dry_season` con đường nắng | giỏ "Sunny" | 1 |
  | `mua-mua-va-mua-kho/explore_rainy_season` phố mưa | giỏ "Rainy" | 1 |
  | `explore_cold` áo phao | ô Học "Cold", giỏ "Cold", q1_coat, q2 (SK-193) | 4 |
  | `w1_hat` nón lá | thẻ | 1 |
  | `tray_tshirt` | thẻ, q1_tshirt | 2 |
  | `tray_raincoat` | thẻ, q1_raincoat, từ `raincoat` | 3 |
  | `tray_boots` | thẻ | 1 |
  | `tray_scarf` | thẻ | 1 |
  | `explore_sunny` Mặt Trời | ô Học, q3_sunny, q4_sunny, từ `sunny` | 4 (quá luật 7 từ trước; SK-077) |
  | `explore_rainy` mưa trên nhà gỗ | ô Học, q3_rainy, q4_rainy, từ `rainy` | 4 (quá từ trước; SK-077) |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (weather, sunny, rainy). Chơi `sort_into_groups` (SK-071 bước 2): ba giỏ (`tray_sunny`, `tray_rainy`, `tray_cold`, theo thứ tự mở), năm thẻ (hai, hai, một), không món bẫy. Khởi động `single_choice` (w1, hai lựa chọn), `true_false` (w2 Sai). Quiz `single_choice` (q1, q3, q4, q5, đều ba lựa chọn), `true_false` (q2 Sai, q6 Đúng). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`sun_gone_when_cloudy`). Không có `labels` ở câu `true_false`.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Sunny" mở; chạm Ủng cao su → thẻ về kệ, đọc `feedback` ("Boots for splashing in big puddles."); chạm Nón lá, Áo cộc tay → giỏ đóng, giỏ "Rainy" mở; chạm Khăn len → thẻ về kệ, đọc `feedback` ("Feel the thick wool. It keeps you warm."); chạm Áo mưa, Ủng cao su → giỏ đóng, giỏ "Cold" mở; chạm Khăn len → `done` và mũi tên sang Quiz.
- **Khởi động trỏ sang chủ đề khác:** w1 → `noi-song-tren-trai-dat/bac-cuc`, w2 → `goi-ten-va-nhom-dong-vat/chim-va-bo-sat` (hai bài đã có id).
- **Thẻ thưởng:** `rainbow_card`, bộ `weather` (đã có khoá giao diện; không thêm khoá).
- **Từ EN có thể ngoài Starters/Movers:** weather, sunny, cloudy, rainy, raincoat, scarf, rubber boots, puddles, croak, sunbeams, conical hat, pillow, Arctic, Sahara, penguin. Nghe thử giọng EN đọc "Sahara", "sunbeams", "croak"; giọng VI đọc "áo cộc tay", "ủng cao su", "Xa-ha-ra".
