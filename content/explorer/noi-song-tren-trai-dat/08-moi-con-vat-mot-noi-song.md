---
id: c18ec458-eed3-4107-8bc8-23d0c4986e06
topic: noi-song-tren-trai-dat
slug: moi-con-vat-mot-noi-song
order: 8
stage: review
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Every animal has its place
vi: Mỗi con vật một nơi sống
> Giữ đúng tên ở `content/syllabus.json` (key `new-habitats-around-the-world`, bài số tám).

## Mục tiêu
en: I can match animals to places on Earth.
vi: Em ghép được con vật với nơi sống trên Trái Đất.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Lô E2 (SK-162), sửa tại chỗ 10/12/2026: Ý chính ba đổi sang ý bé nghe được ở bài, ô Cold đổi hình sang gấu trắng (khớp chữ "fur"), q2 đổi sang ý của ô Hot and wet, hint q3, q4 bỏ "?" và bỏ tên vị trí, thêm dòng ôn bài / dựa trên. Ticket gốc SK-048.
> Sườn: không có lesson Oak riêng; dùng ý chung của Oak Địa lý Year 2 unit 3 *Cold places* và unit 4 *Hot places* (so sánh nơi nóng, nơi lạnh). Không bản đồ, không quả địa cầu, không ảnh Trái Đất từ vũ trụ. Không dùng "adaptation", "adapt", "thích nghi"; nói "giúp", "giữ ấm", không nói con vật "thay đổi để".
> Bài tổng kết (`review`): gom bảy nơi sống của bài 1 tới 7 thành bốn kiểu nơi (lạnh; nóng và khô; nóng và ướt; dưới nước). Không có con vật hay nơi sống mới; mọi hình là hình dùng lại, cộng một hình ghép cho từ `earth`.
> Sửa `animals_live_anywhere` ở ý chính hai và ba, `fact` ô "Hot and dry" ("Here, thick fur feels like a winter coat.", từ SK-070 25/11; trước là ví dụ ba "too hot for thick, warm fur", nay app không đọc `examples`), phần Chơi (ba giỏ ba kiểu nơi, SK-071 29/11; bẫy vật nuôi của khay cũ đã bỏ) và câu q6 (gắn key). Khởi động w3 ôn ý đúng của `plants_grow_anywhere` (cặp đôi, phía cây).
> Hai chỗ lệch `_topic.md`, ghi ở đúng chỗ: (1) `alt` của lựa chọn `w1_camel` rút thành "A camel" · "Con lạc đà"; (2) kệ Chơi nhóm "Hot and dry" dùng thằn lằn (`tray_lizard`) thay lạc đà (từ SK-071: thằn lằn là thẻ giỏ "Hot and dry", lạc đà là ảnh giỏ đó).

## Ý chính
1.en: Earth has hot, cold, wet and dry places.
1.vi: Trái Đất có nơi nóng, nơi lạnh, nơi ướt, nơi khô.
2.en: Animals have bodies that help them live there.
2.vi: Cơ thể con vật giúp nó sống được ở nơi đó.
3.en: Each animal needs its own kind of place.
3.vi: Mỗi con vật cần đúng kiểu nơi sống của nó.
> K1–K16 (SK-162, 10/12): K1, K3 ô đầu `Cold` dùng hình gấu trắng trên băng, câu chính nói "fur" và "fat" đúng điều thấy ở hình gấu; K2 mỗi ô một ý; K4 không có ý bé không thấy; K5 khuôn song song (nơi, rồi cơ thể giúp con vật sống ở đó); K6 câu ≤ 8 từ; K8, K9 Ý chính ba trùng `done` Chơi, hỏi ở q6; K10 mọi câu có dòng dựa trên hay ôn bài; K11 không phủ định; K12 hint không "?" và không tên vị trí; K13 q4 có câu quan hệ; K14 = 1 (Earth); K15 `fact` một ý; K16 không số, "most of the Earth" là mốc quen. Ý chính ba cũ "wild animals need wild places" bỏ: không ô Học nào nói (K9, K10).
> Từ cụ thể tới trừu tượng: các kiểu nơi bé nhìn thấy (nóng, lạnh, ướt, khô), rồi điều trên cơ thể giúp con vật sống ở đó (lông dày, lớp mỡ, tai to, móng bám cành), rồi ý chung "mỗi con vật cần đúng kiểu nơi sống của nó" (sửa `animals_live_anywhere`). Chữ chốt ở `_topic.md`.
> "Wet" và "dry" bé đã học làm từ `core` ở *Sinh vật sống ở đâu?* bài năm; bài này không đưa lại vào từ vựng.

## Khởi động

> Ba câu: w1 ôn bài 7 (bài ngay trước), w2 ôn bài 2 (cách sáu bài), w3 ôn *Sinh vật sống ở đâu?* bài năm (mốc khoảng một tháng; ý đúng của `plants_grow_anywhere`, cặp với `animals_live_anywhere` ở câu q6). Cả ba DOK 1. Câu mới, không chép câu hỏi cũ.

### w1
id: 2e0eaafb-676b-4e97-98b2-460d8689a46e
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: noi-song-tren-trai-dat/sa-mac
prompt.en: Which one can walk far on hot sand?
prompt.vi: Con nào đi được rất xa trên cát nóng?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of the hot, dry desert.
hint.vi: Em nghĩ tới sa mạc khô và nóng nhé.
explanation_correct.en: Yes! Its hump stores fat for long trips.
explanation_correct.vi: Đúng rồi! Bướu lạc đà chứa mỡ cho những chuyến đi xa.
explanation_wrong.en: The answer is the camel. It walks on sand.
explanation_wrong.vi: Đáp án là con lạc đà. Lạc đà đi được trên cát nóng.
> Ôn câu chính ô "Camel" bài 7 ("A camel can walk far on hot sand."), hỏi theo hướng ngược (từ việc làm tới con vật). Lựa chọn sai là hải mã của bài 1 (nơi lạnh nhất), khác hẳn bằng mắt. Giải thích khi đúng nhắc lại ý sửa `camel_hump_water` của bài 7 (bướu chứa mỡ).
> [CẦN KIỂM] Bướu lạc đà chứa mỡ, cơ thể dùng dần khi đi đường xa ít thức ăn.
> ôn bài sa-mac, ô Camel (câu chính "A camel can walk far on hot sand.", `fact` "Its hump stores fat, like a lunchbox.")

#### option w1_camel
correct: true
label.en: camel
label.vi: con lạc đà
image.brief: Dùng lại hình `explore_camel` ở bài `noi-song-tren-trai-dat/sa-mac`. Từ khoá tìm ảnh (EN): Camelus dromedarius
image.alt.en: A camel
image.alt.vi: Con lạc đà
> Lệch `_topic.md` (bảng `alt` hình gốc ghi "A camel on the sand" · "Lạc đà trên cát"): `alt` gốc có chữ "sand" · "cát" của câu hỏi, mà lạc đà là đáp án đúng (mục "Lỗi hay gặp" số 12; TEMPLATE cho sửa `alt` để khỏi lộ đáp án). Ảnh giữ nguyên; chỉ `alt` chỗ này đổi. Câu q1 (lạc đà là lựa chọn sai) giữ `alt` gốc.

#### option w1_walrus
correct: false
feedback.en: A walrus rests on the cold sea ice.
feedback.vi: Hải mã nằm nghỉ trên băng biển lạnh.
label.en: walrus
label.vi: hải mã
image.brief: Dùng lại hình `explore_walrus` ở bài `noi-song-tren-trai-dat/bac-cuc`. Từ khoá tìm ảnh (EN): walrus ice Odobenus
image.alt.en: A walrus resting on the ice
image.alt.vi: Hải mã nằm nghỉ trên băng

### w2
id: bbf891b0-b72a-4885-9ed1-643ce50c9b73
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: noi-song-tren-trai-dat/nam-cuc
prompt.en: Penguins find their food in the sea.
prompt.vi: Chim cánh cụt tìm thức ăn dưới biển.
image.brief: Dùng lại hình `explore_sea_food` ở bài `noi-song-tren-trai-dat/nam-cuc`. Từ khoá tìm ảnh (EN): Pygoscelis adeliae
image.alt.en: A penguin at the edge of the sea
image.alt.vi: Chim cánh cụt bên mép biển
answer: true
hint.en: Look at where this penguin stands.
hint.vi: Em nhìn xem chú chim cánh cụt đang đứng ở đâu nhé.
explanation_correct.en: Yes! Penguins use their wings to swim.
explanation_correct.vi: Đúng rồi! Chim cánh cụt dùng cánh để bơi.
explanation_wrong.en: This is true. Penguins dive into the sea to eat.
explanation_wrong.vi: Câu này đúng. Chim cánh cụt lặn xuống biển kiếm ăn.
feedback_false.en: The icy land has almost no food.
feedback_false.vi: Đất phủ băng gần như không có thức ăn.
> Ôn ý chính hai bài 2 ("Its animals find food in the sea."), mốc cách sáu bài. Hình là chim cánh cụt bên mép băng sát mặt biển (đúng vật được nói tới, hình gốc của ô "Food in the sea" bài 2). Giải thích khi đúng nối sang *Gọi tên và nhóm động vật* bài ba (chim cánh cụt bơi bằng cánh).
> Phản hồi nói về "Icy land" (nhãn ô Học bài 2), không lặp gợi ý.
> ôn bài nam-cuc, ô Food in the sea (câu chính "Antarctic animals find food in the sea.")
> [CẦN KIỂM] Chim cánh cụt lặn xuống biển kiếm ăn; đất phủ băng ở Nam Cực gần như không có thức ăn cho con vật (mọi con vật ở Nam Cực kiếm ăn ở biển).

### w3
id: f37c1033-932f-4c72-810a-7a073a3126db
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: sinh-vat-song-o-dau/noi-song-cua-cay
prompt.en: A lotus needs water to grow.
prompt.vi: Cây sen cần nước để lớn.
image.brief: Dùng lại hình `w1_lotus` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): pink lotus flower pond
image.alt.en: A lotus flower on a pond
image.alt.vi: Bông hoa sen trên mặt ao
answer: true
hint.en: Look at where the lotus is growing.
hint.vi: Em nhìn xem cây sen đang mọc ở đâu nhé.
explanation_correct.en: Yes! Each plant needs its own kind of place.
explanation_correct.vi: Đúng rồi! Mỗi loài cây cần đúng kiểu nơi sống của nó.
explanation_wrong.en: This is true. A lotus grows in water and mud.
explanation_wrong.vi: Câu này đúng. Cây sen mọc trong nước và bùn.
feedback_false.en: Lotus leaves float on the pond water.
feedback_false.vi: Lá sen nổi trên mặt nước ao.
> Ôn ý đúng của `plants_grow_anywhere` (*Sinh vật sống ở đâu?* bài năm) bằng câu khẳng định mới, không chép câu q6 của bài đó ("A lotus can grow in dry sand."). Không nhắc xương rồng, không nhắc cát (tránh gắn xương rồng với sa mạc ngay sau bài 7).
> Giải thích khi đúng nói ý chung cho cây, để câu q6 hôm nay nói đúng ý đó cho con vật.
> ôn bài noi-song-cua-cay, ô In a pond (cây sen mọc trong ao)

## Học
> Câu hỏi trục: Which place is right for each animal? · Nơi nào hợp với mỗi con vật?

> Bốn ô, toàn hình dùng lại: ba kiểu nơi trên cạn (lạnh; nóng và khô; nóng và ướt) và nơi dưới nước. Mỗi ô một câu chính nói điều giúp con vật sống ở nơi đó (ý chính hai), ba ví dụ gọi lại con vật của bài 1 tới 7.
> Chữ dạy trước cho Quiz: xem dòng SK-070 ngay dưới (bản 25/11). Bản cũ (16/11, khi app còn đọc `examples`) dựa vào ví dụ của các ô; từ SK-070 app không đọc `examples` ở ô có `fact`, nên bản cũ không còn đúng và không dùng làm mẫu cho các lô sau.
> Không con người, không bản đồ, không mùa, không cảnh săn mồi.
> SK-070 (25/11, nháp AI): mỗi ô có thêm `fact` ("Bé có biết?"); ô có `fact` thì app không đọc `examples` nữa, nên dòng "Chữ dạy trước cho Quiz" ở trên đổi như sau. q1 (hải mã): ảnh hải mã trên băng, câu chính ô "Cold" (lớp mỡ), bài 1. q2 (con lười): câu chính ô "Hot and wet" (leo cây cao), bài 3. q3 (rùa biển ở rạn san hô): câu chính ô "In the water" (rùa biển bơi ở biển), ảnh rạn san hô của ô đó, `fact` ô "Coral reef" bài 5. q4 (ít nước, nhiều nước): câu chính ô "Sahara" bài 7 ("dry", từ SK-070), `fact` ô "In the water". q5 (tai to giúp mát): câu chính ô "Fennec fox" bài 7, ảnh. q6 (lông dày quá nóng ở sa mạc): `fact` ô "Hot and dry". Bảng hệ quả ở SK-070.

### explore
id: 5e784ef4-4da0-4c1f-832e-849bb208aa79
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_cold
label.en: Cold
label.vi: Nơi lạnh
color: cham
sentence.en: Thick fur and fat keep animals warm.
sentence.vi: Lông dày và lớp mỡ dày giữ ấm cho con vật.
fact.en: Polar bears live in the far north.
fact.vi: Gấu trắng sống ở tận phía bắc Trái Đất.
> K1, K3: `explore_bear` (dùng lại từ bài 1) cho thấy bộ lông dày trắng của gấu trắng trên băng; câu chính nói "fur" và "fat" đúng điều bé thấy ở hình. SK-162: bản cũ (hình băng biển không có con vật, câu nói "fur, feathers") làm tên đi trước hình; bỏ "feathers" (hình không có); `fact` cũ "The Antarctic is colder than the Arctic." bỏ (không câu nào hỏi; không cùng con vật của ô), thay bằng điều bé đã học ở bài 1 về chính con gấu trong hình, nói vị trí bằng lời.
> [CẦN KIỂM] Gấu trắng sống tự nhiên ở vùng Bắc Cực, tận phía bắc (đã kiểm SK-111 ở `bac-cuc` ô Polar bear).
> Đã kiểm SK-111 (NASA Science for Kids, WHOI Polar Discovery; dòng ghi lại lời trang) Nam Cực lạnh hơn Bắc Cực (nói chung, không nêu số độ). Nguồn (đã mở 25/11): NASA Science for Kids, "Which pole is colder?", https://science.nasa.gov/kids/earth/which-pole-is-colder/ (trang nói Nam Cực lạnh hơn Bắc Cực rất nhiều) và Woods Hole Oceanographic Institution, Polar Discovery, "The Poles", https://polardiscovery.whoi.edu/poles/index.html (trang giải thích vì sao Nam Cực lạnh hơn Bắc Cực).
> Ý này trước là ví dụ hai ô "Icy land" bài 2, nay bài 2 không còn đọc; bài tổng kết đặt hai vùng cực cạnh nhau nên nhắc ở đây.
image.brief: Dùng lại hình `explore_bear` ở bài `noi-song-tren-trai-dat/bac-cuc`. Từ khoá tìm ảnh (EN): polar bear sea ice
image.alt.en: A polar bear on floating ice
image.alt.vi: Gấu trắng trên tảng băng trôi
examples.1.en: the Arctic and the Antarctic
examples.1.vi: Bắc Cực và Nam Cực
examples.2.en: walruses and seals rest on the ice
examples.2.vi: hải mã và hải cẩu nằm nghỉ trên băng
examples.3.en: emperor penguins huddle together
examples.3.vi: chim cánh cụt hoàng đế đứng sát nhau
> Gom bài 1 và bài 2 (hai vùng cực) vào một ô. Ví dụ ba ôn từ `huddle` của bài 2. Ảnh băng biển không có con vật, nên gấu trắng và chim cánh cụt không chung một ảnh.
> [CẦN KIỂM] Hải mã và hải cẩu nằm nghỉ trên băng; chim cánh cụt hoàng đế đứng sát nhau cho ấm (như bài 1, bài 2).

#### group explore_hot_dry
label.en: Hot and dry
label.vi: Nóng và khô
color: vang_hoe
sentence.en: Big ears help desert animals stay cool.
sentence.vi: Đôi tai to giúp con vật ở sa mạc mát mẻ.
fact.en: Here, thick fur feels like a winter coat.
fact.vi: Ở sa mạc, bộ lông dày nóng như mặc áo khoác mùa đông.
> SK-162 (K10, q5): câu chính đổi từ "hide from the hot sun" (không câu nào hỏi) sang ý q5 ("ears that keep it cool"), đúng Ý chính hai (cơ thể giúp con vật sống ở đó). "fur" đã gặp cùng hình gấu trắng ở ô Cold ngay trước (K3); hình ô này là đồi cát, không có con vật.
> [CẦN KIỂM] Bộ lông dày và lớp mỡ dày giữ nhiệt, nên con vật nơi lạnh (như gấu trắng) dễ bị quá nóng ở sa mạc nóng. Nguồn (đã mở 25/11): San Diego Zoo Wildlife Alliance, "Polar bear", https://animals.sandiegozoo.org/animals/polar-bear (trang nói gấu trắng được "làm ra" để giữ ấm ở nơi lạnh, có khi bị quá nóng ngay ở Bắc Cực; bộ lông dày hai lớp giữ ấm). **Nguồn đỡ một phần:** trang đỡ ý "lông dày giữ nhiệt, con vật lông dày dễ bị quá nóng"; ý "ở sa mạc, lông dày nóng như áo khoác mùa đông" là suy ra, không trang nào nói nguyên văn. Người duyệt chuyên môn xem. SK-111 giữ cờ: nguồn đỡ một phần (vế sa mạc là suy ra).
> `fact` mang ý của ví dụ ba ("too hot for thick, warm fur"), vì câu q6 (`animals_live_anywhere`) cần ý này (SK-070 B4). So với áo khoác mùa đông bé quen; không gọi tên gấu trắng để bé tự nối với ô "Cold".
image.brief: Dùng lại hình `explore_sahara` ở bài `noi-song-tren-trai-dat/sa-mac`. Từ khoá tìm ảnh (EN): Sahara dunes
image.alt.en: Big sand dunes in the Sahara
image.alt.vi: Những đồi cát lớn ở Xa-ha-ra
examples.1.en: very little rain or water
examples.1.vi: rất ít mưa, rất ít nước
examples.2.en: big ears keep a fennec fox cool
examples.2.vi: tai to giúp cáo fennec mát
examples.3.en: too hot for thick, warm fur
examples.3.vi: quá nóng với bộ lông dày, ấm
> Ví dụ hai là chữ `_topic.md` yêu cầu cho câu q5. Ví dụ ba chuẩn bị câu q6 mà không gọi tên gấu trắng (bé tự nối "lông dày" với ô "Cold"). Ví dụ một chuẩn bị câu q4 ("ít nước").
> Nếu designer báo ảnh không chụp ở Xa-ha-ra thì `alt` đổi theo bảng `_topic.md` ("Big sand dunes in a desert" · "Những đồi cát lớn ở sa mạc") ở mọi chỗ dùng.
> [CẦN KIỂM] Sa mạc rất ít mưa; tai to giúp cáo fennec toả nhiệt; con vật có bộ lông dày và lớp mỡ dày (như gấu trắng) bị quá nóng ở sa mạc nóng.

#### group explore_hot_wet
label.en: Hot and wet
label.vi: Nóng và ướt
color: gi_dong
sentence.en: Rainforest animals climb tall, leafy trees.
sentence.vi: Con vật ở rừng mưa nhiệt đới leo lên những cây cao, rậm lá.
fact.en: Rainforests have the most kinds of land animals.
fact.vi: Rừng mưa có nhiều loài con vật trên cạn nhất.
> [CẦN KIỂM] Rừng mưa nhiệt đới có nhiều loài động vật trên cạn hơn mọi kiểu nơi sống khác (hơn một nửa số loài trên cạn). Nguồn: Britannica, "tropical rainforest", https://www.britannica.com/science/tropical-rainforest và National Geographic Education, "Rain forest", https://education.nationalgeographic.org/resource/rain-forest/ · SK-111 giữ cờ: dòng số liệu (hơn một nửa số loài), nguồn chỉ có tên trang, không câu trích.
> VI viết "rừng mưa" vì câu chính cùng ô đã nói đủ "rừng mưa nhiệt đới" (bảng Tên gọi).
image.brief: Dùng lại hình `explore_vietnam` ở bài `noi-song-tren-trai-dat/rung-mua-nhiet-doi`. Từ khoá tìm ảnh (EN): Cat Tien forest
image.alt.en: Tall trees in a thick forest
image.alt.vi: Cây cao trong khu rừng rậm
examples.1.en: hot, with lots of rain
examples.1.vi: nóng và mưa rất nhiều
examples.2.en: a sloth hangs high in a tree
examples.2.vi: con lười treo mình trên cây cao
examples.3.en: rainforests grow in Vietnam, too
examples.3.vi: Việt Nam cũng có rừng mưa
> Ô "nóng và ướt" dùng ảnh rừng mưa Việt Nam (bối cảnh quê mình). Ví dụ ba viết "rừng mưa" vì đã nói đủ "rừng mưa nhiệt đới" ở câu chính cùng ô (bảng Tên gọi).
> [CẦN KIỂM] Cúc Phương, Cát Tiên là rừng mưa nhiệt đới (như bài 3).

#### group explore_water
label.en: In the water
label.vi: Dưới nước
color: nau_dat
sentence.en: Fish, turtles and whales swim in the sea.
sentence.vi: Cá, rùa biển và cá voi bơi dưới biển.
fact.en: The sea covers most of the Earth.
fact.vi: Biển bao phủ phần lớn Trái Đất.
> [CẦN KIỂM] Đại dương phủ khoảng bảy mươi mốt phần trăm bề mặt Trái Đất. Nguồn: NOAA Ocean Service, "How much water is in the ocean?", https://oceanservice.noaa.gov/facts/oceanwater.html · SK-111 giữ cờ: dòng số liệu (phần trăm), nguồn chỉ có tên trang, không câu trích.
> `fact` thay ví dụ ba ("water as far as you can see") cho câu q4 (đại dương là nơi nhiều nước nhất) bằng một điều bé tò mò hơn (SK-070 B4).
image.brief: Dùng lại hình `q4` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): coral reef underwater fish NOAA
image.alt.en: A coral reef under the sea
image.alt.vi: Rạn san hô dưới biển
examples.1.en: the ocean is huge and salty
examples.1.vi: đại dương rất rộng, nước mặn
examples.2.en: sea turtles rest on the reef
examples.2.vi: rùa biển nghỉ trên rạn san hô
examples.3.en: water as far as you can see
examples.3.vi: nhìn đâu cũng thấy nước
> Gom bài 5 (biển và đại dương). Ví dụ hai dạy trước câu q3; ví dụ ba chuẩn bị câu q4 ("nhiều nước nhất"). Từ SK-070 (25/11) app không đọc hai ví dụ này: câu q3 dựa vào câu chính, ảnh rạn san hô và `fact` ô "Coral reef" bài 5; câu q4 dựa vào `fact` của ô này. Câu chính nói "turtles" · "rùa biển" (không phải con rùa nước ngọt của chủ đề số một).
> Màu `nau_dat` cho ô này để ba ô kia giữ cùng màu với ba nhóm của kệ Chơi (lạnh `cham`, nóng và khô `vang_hoe`, nóng và ướt `gi_dong`); designer đổi được.
> [CẦN KIỂM] Rùa biển xanh nghỉ ở rạn san hô (như bài 5).

### new_words
id: bcfd6a1c-6a7c-4db1-95a7-42c859d04d68
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: earth, hot, cold

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): ba giỏ là ba kiểu nơi, đúng ba nhóm `required` cũ và ba ô Học trên cạn: "Cold" · "Nơi lạnh" (gấu trắng, chim cánh cụt hoàng đế), "Hot and dry" · "Nóng và khô" (cáo fennec, thằn lằn), "Hot and wet" · "Nóng và ướt" (con lười, chim hồng hoàng). Sáu thẻ, hai mỗi giỏ. Thẻ sai không vào giỏ; xếp hết sáu thẻ là xong.
> Giỏ lấy lại ý chính một mà SK-072 làm mất ("Earth has hot, cold, wet and dry places": bé phải đặt con vật vào đúng kiểu nơi) và sửa `animals_live_anywhere` bằng tay (`done` nói "Each animal needs its own kind of place"). Theo luật ticket (mỗi nhóm `required` một giỏ).
> **Nhóm `limit` "Farm animal" (trâu, gà mái) bỏ, không thành giỏ dù gần ý chính ba** ("Wild animals need their own wild places"; PM chốt qua đêm, Duy xem lại): luật Explorer tối đa ba giỏ, và ba kiểu nơi đã đủ ba giỏ; ý chính một và ý sửa misconception cần cả ba. Ý "hoang dã, không phải vật nuôi" chưa có câu Quiz nào hỏi: đề xuất câu mới ở SK-071 mục "Lô bước 2" (không tự thêm). *(29/11 chiều: Duy duyệt; câu q2 mới "A buffalo is a wild animal." (Sai) hỏi ý này.)*
> Ảnh giỏ: "Hot and wet" lấy ảnh ô Học (rừng mưa Cát Tiên, ảnh cảnh). "Cold" không lấy ô Học (băng biển đã ba chỗ: ô Học, q3, từ `cold`): dùng ảnh đất phủ băng Nam Cực (ô Học bài 2, ảnh cảnh, không con vật). "Hot and dry" không lấy ô Học (Xa-ha-ra đã bốn chỗ): dùng ảnh lạc đà trên cát (ô Học bài 7; đã có ở câu w1, q1 bài này), khác loài hai thẻ. Lạc đà ở đây chỉ là ảnh trên giỏ, không phải thẻ, và nhóm bẫy vật nuôi đã bỏ, nên lý do cũ không đặt lạc đà ở kệ (dòng `>` dưới thẻ thằn lằn) không còn vướng.
> Thứ tự giỏ: "Cold" mở trước (băng tuyết, dễ thấy nhất), rồi "Hot and dry", "Hot and wet" là giỏ cuối. Lúc giỏ "Cold" mở, chạm cáo fennec (cũng là cáo như cáo Bắc Cực) thì thẻ về kệ và bé nghe `feedback` "Look at its big ears and sandy fur.".

### tray
id: 5c98af49-4277-4152-ae1c-6c38b41d82e7
type: sort_into_groups
version: 1
prompt.en: Put each animal in its basket.
prompt.vi: Em xếp mỗi con vật vào đúng giỏ nhé.
messages.start.en: What is each animal's place like?
messages.start.vi: Nơi sống của mỗi con vật như thế nào nhỉ?
messages.done.en: Great! Each animal needs its own kind of place.
messages.done.vi: Tuyệt! Mỗi con vật cần đúng kiểu nơi sống của nó.
> `prompt` sáu từ, `start` sáu từ, `done` chín từ (đúng chữ `correction` của `animals_live_anywhere`, đúng với cả bộ thẻ). Lời `balanced`, `has_limited` của khay SK-072 bỏ. Sinh lại clip `prompt`, `start`, `done` EN và VI.

#### group tray_cold
label.en: Cold
label.vi: Nơi lạnh
color: cham
image.brief: Dùng lại hình `explore_land` ở bài `noi-song-tren-trai-dat/nam-cuc`. Từ khoá tìm ảnh (EN): Transantarctic Mountains; Antarctica ice sheet
image.alt.en: Snowy mountains on icy land
image.alt.vi: Núi tuyết trên vùng đất phủ băng

#### group tray_hot_dry
label.en: Hot and dry
label.vi: Nóng và khô
color: vang_hoe
image.brief: Dùng lại hình `explore_camel` ở bài `noi-song-tren-trai-dat/sa-mac`. Từ khoá tìm ảnh (EN): Camelus dromedarius
image.alt.en: A camel on the sand
image.alt.vi: Lạc đà trên cát

#### group tray_hot_wet
label.en: Hot and wet
label.vi: Nóng và ướt
color: gi_dong
image.brief: Dùng lại hình `explore_vietnam` ở bài `noi-song-tren-trai-dat/rung-mua-nhiet-doi`. Từ khoá tìm ảnh (EN): Cat Tien forest
image.alt.en: Tall trees in a thick forest
image.alt.vi: Cây cao trong khu rừng rậm
> Ba nhãn giỏ trùng chữ nhãn ba ô Học (một ý một nhãn).

#### item tray_bear
label.en: Polar bear
label.vi: Gấu trắng
group: tray_cold
image.brief: Dùng lại hình `explore_bear` ở bài `noi-song-tren-trai-dat/bac-cuc`. Từ khoá tìm ảnh (EN): polar bear sea ice
image.alt.en: A polar bear on floating ice
image.alt.vi: Gấu trắng trên tảng băng trôi
feedback.en: Look at its thick white fur.
feedback.vi: Em nhìn bộ lông trắng và dày của nó nhé.

#### item tray_fennec
label.en: Fennec fox
label.vi: Cáo fennec
group: tray_hot_dry
image.brief: Dùng lại hình `explore_fennec` ở bài `noi-song-tren-trai-dat/sa-mac`. Từ khoá tìm ảnh (EN): Vulpes zerda
image.alt.en: A sandy-coloured fox
image.alt.vi: Con cáo màu cát
feedback.en: Look at its big ears and sandy fur.
feedback.vi: Em nhìn đôi tai to và bộ lông màu cát của nó.

#### item tray_sloth
label.en: Sloth
label.vi: Con lười
group: tray_hot_wet
image.brief: Dùng lại hình `explore_trees` ở bài `noi-song-tren-trai-dat/rung-mua-nhiet-doi`. Từ khoá tìm ảnh (EN): Bradypus sloth
image.alt.en: A sloth hanging from a branch
image.alt.vi: Con lười treo trên cành cây
feedback.en: Look! It hangs from a leafy branch.
feedback.vi: Em nhìn xem, nó treo mình trên cành nhiều lá.

#### item tray_emperor
label.en: Emperor penguin
label.vi: Chim cánh cụt hoàng đế
group: tray_cold
image.brief: Dùng lại hình `tray_emperor` ở bài `noi-song-tren-trai-dat/nam-cuc`. Từ khoá tìm ảnh (EN): Aptenodytes forsteri
image.alt.en: An emperor penguin on the ice
image.alt.vi: Chim cánh cụt hoàng đế trên băng
feedback.en: Look at the ice under its feet.
feedback.vi: Em nhìn lớp băng dưới chân nó nhé.

#### item tray_lizard
label.en: Lizard
label.vi: Thằn lằn
group: tray_hot_dry
image.brief: Dùng lại hình `tray_lizard` ở bài `noi-song-tren-trai-dat/sa-mac`. Từ khoá tìm ảnh (EN): Uromastyx
image.alt.en: A spiny-tailed lizard
image.alt.vi: Con thằn lằn đuôi gai
feedback.en: Look at the ground under it.
feedback.vi: Em nhìn mặt đất bên dưới nó nhé.
> Lệch `_topic.md` (16/11): món này thay lạc đà, vì lạc đà phần lớn do người nuôi mà khay cũ có nhóm bẫy "Farm animal". Từ SK-071 nhóm bẫy đã bỏ; thằn lằn vẫn là thẻ (con vật hoang dã của sa mạc, bài 7), lạc đà là ảnh giỏ "Hot and dry".
> [CẦN KIỂM] Thằn lằn đuôi gai (Uromastyx) là con vật hoang dã sống ở sa mạc Xa-ha-ra (như bài 7).

#### item tray_hornbill
label.en: Hornbill
label.vi: Chim hồng hoàng
group: tray_hot_wet
image.brief: Dùng lại hình `tray_hornbill` ở bài `noi-song-tren-trai-dat/rung-mua-nhiet-doi`. Từ khoá tìm ảnh (EN): Buceros bicornis
image.alt.en: A hornbill on a branch
image.alt.vi: Chim hồng hoàng đậu trên cành
feedback.en: Look at the green trees around it.
feedback.vi: Em nhìn những cây xanh quanh nó nhé.
> `feedback` sáu tới bảy từ EN, không gọi tên giỏ (không nói "cold", "hot", "dry", "wet"). Mỗi câu trỏ một điều nhìn thấy trên cơ thể hay quanh con vật (lông dày, tai to, băng, cát, cành lá).

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q5; ba lựa chọn), `true_false` (q2 Sai, câu mới 29/11 chiều; q3 Sai, đổi từ SC 29/11 tối, SK-081; q6 Sai), `order_sequence` (q4, ba thẻ, một thứ tự đúng). Ba câu TF đều đáp án Sai; câu w2, w3 Khởi động là Đúng.
> Hình câu `single_choice` và `order_sequence` là hàng rào tre trung tính (như *Sinh vật sống ở đâu?* bài năm câu q4). Câu nào cũng tự đủ nghĩa khi chỉ nghe.
> Không câu nào hỏi gấu trắng, lạc đà, cá hề hay voi sống ở đâu (ranh giới câu Oak Science). Câu q6 hỏi gấu trắng có sống được ở sa mạc không, là câu sửa misconception, không phải câu ghép con vật với nơi sống.
> Thứ tự `#### option` trong file theo bảng "Vị trí đáp án đúng" của `_topic.md` (w1 chỗ một, q1 chỗ ba, q3 chỗ hai, q5 chỗ một); app xáo lựa chọn (SK-047).

### q1
id: 6b9fbff6-8c6e-491b-9b4e-1211bcbc1a6a
format: single_choice
version: 1
dok: 1
prompt.en: Which animal lives in a cold place?
prompt.vi: Con nào sống ở nơi lạnh?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think about thick fat and icy water.
hint.vi: Em nghĩ tới lớp mỡ dày và nước lạnh giá nhé.
explanation_correct.en: Yes! Thick fat keeps a walrus warm.
explanation_correct.vi: Đúng rồi! Lớp mỡ dày giữ ấm cho hải mã.
explanation_wrong.en: The answer is the walrus. It rests on ice.
explanation_wrong.vi: Đáp án là con hải mã. Hải mã nằm nghỉ trên băng.
> DOK 1: nhớ lại ô "Cold" (câu chính: lớp mỡ giữ ấm; ảnh băng) và ô "Walrus" bài 1 (ảnh hải mã trên băng, câu chính "Thick fat keeps the walrus warm."). Từ SK-070 (25/11) app không đọc ví dụ hai ô "Cold" ("walruses and seals rest on the ice") nữa. Ba con của ba kiểu nơi khác nhau (lạnh, nóng và khô, nóng và ướt), khác hẳn bằng mắt; cả ba bé đã gặp ở bài 1, 3, 7 và ở w1 hôm nay.
> Gợi ý trỏ tới điều giúp con vật sống ở nơi lạnh (lớp mỡ, nước lạnh giá), không gọi tên đáp án.
> dựa trên ô Cold (câu chính "Thick fur and fat keep animals warm.") và ôn bài bac-cuc, ô Walrus (hải mã trên băng, lớp mỡ dày).

#### option q1_camel
correct: false
feedback.en: A camel walks on hot, dry sand.
feedback.vi: Lạc đà đi trên cát khô và nóng.
label.en: camel
label.vi: con lạc đà
image.brief: Dùng lại hình `explore_camel` ở bài `noi-song-tren-trai-dat/sa-mac`. Từ khoá tìm ảnh (EN): Camelus dromedarius
image.alt.en: A camel on the sand
image.alt.vi: Lạc đà trên cát

#### option q1_sloth
correct: false
feedback.en: A sloth hangs in warm, rainy forests.
feedback.vi: Con lười treo mình trong rừng ấm, mưa nhiều.
label.en: sloth
label.vi: con lười
image.brief: Dùng lại hình `explore_trees` ở bài `noi-song-tren-trai-dat/rung-mua-nhiet-doi`. Từ khoá tìm ảnh (EN): Bradypus sloth
image.alt.en: A sloth hanging from a branch
image.alt.vi: Con lười treo trên cành cây

#### option q1_walrus
correct: true
label.en: walrus
label.vi: hải mã
image.brief: Dùng lại hình `explore_walrus` ở bài `noi-song-tren-trai-dat/bac-cuc`. Từ khoá tìm ảnh (EN): walrus ice Odobenus
image.alt.en: A walrus resting on the ice
image.alt.vi: Hải mã nằm nghỉ trên băng

### q2
id: 0f110fce-97e7-44d4-9db9-93153bbda22d
format: true_false
version: 2
dok: 1
prompt.en: A sloth climbs tall, leafy trees.
prompt.vi: Con lười leo lên những cây cao, rậm lá.
image.brief: Dùng lại hình `explore_trees` ở bài `noi-song-tren-trai-dat/rung-mua-nhiet-doi`. Từ khoá tìm ảnh (EN): Bradypus sloth
image.alt.en: A sloth hanging from a branch
image.alt.vi: Con lười treo trên cành cây
answer: true
hint.en: Look at where the sloth hangs.
hint.vi: Em nhìn xem con lười đang treo mình ở đâu nhé.
explanation_correct.en: Yes! It hangs from a leafy branch.
explanation_correct.vi: Đúng rồi! Nó treo mình trên cành nhiều lá.
explanation_wrong.en: This is true. A sloth hangs in tall trees.
explanation_wrong.vi: Câu này đúng. Con lười treo mình trên cây cao.
feedback_false.en: Rainforest animals climb tall, leafy trees.
feedback_false.vi: Con vật ở rừng mưa nhiệt đới leo lên những cây cao, rậm lá.
> **SK-162 (10/12): q2 đổi điều được hỏi (bump 1 → 2), thay câu "A buffalo is a wild animal." (Sai) mà Duy duyệt 29/11 chiều.** Lý do (K10, K9): Ý chính ba cũ "Wild animals need their own wild places." không ô Học nào của bài nói, và câu hỏi hoang dã so với vật nuôi chỉ dựa vào bài 1 của chủ đề khác. Ý chính ba nay là "Each animal needs its own kind of place." (đúng chữ `done` Chơi và `correction` của `animals_live_anywhere`). q2 hỏi lại câu chính ô "Hot and wet" bằng con lười trong hình. Đáp án Đúng; ba câu Đúng/Sai còn lại q3, q6 Sai. Ảnh con lười ba chỗ trong bài (thẻ Chơi, `q1_sloth`, q2): designer kiểm `places_in_lesson`; ảnh trâu `w1_buffalo` không còn chỗ dùng ở bài này (khoá của bài khác, giữ). pm báo Duy nếu cần.
> dựa trên ô Hot and wet (câu chính "Rainforest animals climb tall, leafy trees.", hình con lười trong thẻ Chơi).
> [CẦN KIỂM] Con lười sống trên cây cao ở rừng mưa nhiệt đới, treo mình trên cành (đã ghi ở bài 3).
> **Câu mới 29/11 chiều** (Duy 29/11 sáng: theo đề xuất PM; SK-071 Quyết định 37). Ý chính ba "Wild animals need their own wild places." trước chỉ có ở nhóm bẫy "Farm animal" (trâu, gà mái) của khay cũ, mất khi đổi sang giỏ; bảng audit `docs/audit/quiz-noi-song-tren-trai-dat.md` ghi ý 8.3 được hỏi **0** lần. Câu này hỏi lại ý "hoang dã khác vật nuôi".
> **Câu bị thay:** q2 cũ "A sloth lives high in rainforest trees." (`true_false`, DOK 1, Đúng; id `ef6ccd85-e93d-4413-9ba7-bfe513ab1822`). Lý do chọn: cùng vai (`true_false`, DOK 1, vị trí hai), và là câu yếu nhất: nhắc lại gần đúng chữ câu chính ô "Up in the trees" bài 3 ("A sloth lives high in the trees."), bài 3 đã hỏi ý này (audit: ý 3.3); ảnh con lười đang dùng ba chỗ trong bài (thẻ Chơi, `q1_sloth`, q2). Bỏ q2 thì con lười còn ở thẻ và `q1_sloth`. Khung sáu vai, `dok_mix` 3·3·0 (q1 tới q6: 1, 1, 1, 2, 2, 2), `first_item_dok` giữ; format `true_false` có hình. Câu mới cần `id` mới (chạy `ids`).
> DOK 1: nhớ lại *Gọi tên và nhóm động vật* bài 1: ô "Farm animals" ("Farm animals live in a shed or yard.", ảnh chính con trâu này) và ô "Wild animals" ("Wild animals live free, far from homes."). Bé nối với ý chính ba hôm nay: con vật hoang dã cần nơi sống hoang dã; trâu là vật nuôi, sống cùng con người. Câu khẳng định, không chữ phủ định; đáp án Sai (q2 Sai, q6 Sai; Khởi động w2, w3 Đúng). `feedback_true` chép đúng câu chính ô "Wild animals" của bài đó (bé đã nghe), không nói đáp án thẳng.
> Hình là con trâu uống nước bên suối (vật được nói tới): không thấy chuồng, không thấy rừng, không làm bằng chứng cho phía nào. Ảnh này không có chỗ nào khác trong bài, không lặp trong lượt.
> [CẦN KIỂM] Trâu nước ở Việt Nam là vật nuôi (còn trâu rừng hoang dã là loài khác, bài không nói tới).

### q3
id: ff41e47c-cbbb-4be2-9fc8-4f59cce12a78
format: true_false
version: 1
dok: 1
prompt.en: This place on Earth is hot and dry.
prompt.vi: Nơi này trên Trái Đất nóng và khô.
image.brief: Dùng lại hình `explore_land` ở bài `noi-song-tren-trai-dat/nam-cuc`. Từ khoá tìm ảnh (EN): Transantarctic Mountains; Antarctica ice sheet
image.alt.en: Snowy mountains on icy land
image.alt.vi: Núi tuyết trên vùng đất phủ băng
answer: false
hint.en: Look at what covers the ground.
hint.vi: Em nhìn xem thứ gì phủ trên mặt đất nhé.
explanation_correct.en: This place is cold and icy.
explanation_correct.vi: Nơi này lạnh và đầy băng.
explanation_wrong.en: This is false. Snow means a cold place.
explanation_wrong.vi: Câu này sai. Có tuyết là nơi lạnh.
feedback_true.en: Look at the snow. Is it hot here?
feedback_true.vi: Em nhìn tuyết kìa. Ở đây có nóng không?
> E2 (content-editor 29/11 tối, nháp AI; SK-082 danh sách E2 #4 bài 8 · q3): câu "Sea turtles live in cold, icy seas." (ôn ý hai bài 5) đổi sang ý một của bài (Trái Đất có nơi nóng, lạnh, ướt, khô), đưa từ core `Earth`, `hot` vào câu. Giữ ô q3, `true_false` (E1a vừa đổi từ SC), DOK 1, đáp án Sai: bé nhìn ảnh núi tuyết (ảnh giỏ "Cold" của Chơi, gốc ở bài 2) và bác chữ "hot and dry". Câu có chữ chỉ định "This place" vì nói về ảnh (như câu q6 *Chuỗi thức ăn* bài 2). Câu EN tám từ. Đổi cả câu. `alt` chép đúng mục gốc bài 2. Cờ cũ (rùa biển xanh sống ở biển ấm) hết chỗ dùng.
> Ghi chú SK-081 cũ (câu rùa biển): đổi `single_choice` (sa mạc, rạn san hô, băng biển) → `true_false`, cùng ý, cùng vai (Hiểu, DOK 1), để dãy sáu format khác bài 7 (trước bài 5, 6, 7, 8 cùng dãy SC · TF · SC · OS · SC · TF). Câu khẳng định, đáp án Sai (lựa chọn sai cũ "băng biển" thành câu để bác). Hình là ảnh rùa biển đang bơi của bài 5 (không thấy băng, không thấy san hô, nên không làm bằng chứng). Bỏ ba lựa chọn (ảnh "Dùng lại hình", không bài nào trỏ khoá của câu này). Chữ mới **cần clip**: `prompt`, `explanation_correct`, `explanation_wrong`, `feedback_true` (EN, VI).
> DOK 1: nhớ lại ô "In the water" và bài 5 (`fact` ô "Coral reef": "Sea turtles sleep underwater on the reef."). Đáp án Sai: giải thích khi đúng không mở đầu bằng "Yes!".
> dựa trên ô Hot and dry (nhãn "Hot and dry", hình đồi cát khác hẳn hình núi tuyết) và ôn bài nam-cuc, ô Icy land (đất phủ băng, tuyết). SK-162: hint không còn kết thúc "?".

### q4
id: dc2ea680-7101-4153-90c9-d3a084f836e6
format: order_sequence
version: 1
dok: 2
prompt.en: Order from least water to most water.
prompt.vi: Xếp từ nơi ít nước tới nơi nhiều nước.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
answer: q4_desert, q4_swamp, q4_ocean
hint.en: Think about how much water each has.
hint.vi: Em nghĩ xem mỗi nơi có bao nhiêu nước nhé.
explanation_correct.en: Yes! Dry sand, wet mud, then the ocean.
explanation_correct.vi: Đúng rồi! Cát khô, rồi bùn ướt, rồi tới đại dương.
explanation_wrong.en: The order is desert, swamp, then ocean. Each has more water.
explanation_wrong.vi: Thứ tự là sa mạc, đầm lầy, rồi đại dương. Nơi sau có nhiều nước hơn.
> DOK 2: so sánh ba nơi sống theo lượng nước. Mỗi cảnh bé đã gặp làm ô Học hay câu hỏi ở bài 4, 5, 7; "ít nước" dạy ở câu chính ô "Sahara" bài 7 ("dry", từ SK-070), "nhiều nước" ở `fact` ô "In the water" ("The sea covers most of the Earth."); trước SK-070 là ví dụ của hai ô này, nay app không đọc. Đúng một thứ tự đúng.
> Gợi ý chỉ nhắc một đầu dải (sa mạc Xa-ha-ra rất khô, bé học ở bài 7), như câu q4 bài 5; đầm lầy và đại dương bé tự so. Sửa 16/11 (tester N2): gợi ý cũ "Think where a camel and a whale live." gọi tên cả hai đầu dải, nên lộ luôn thứ tự ba thẻ (`hint` hiện trước khi bé trả lời, SK-047). Nếu ảnh `explore_sahara` không chụp ở Xa-ha-ra (dòng ghi chú ở ô "Hot and dry"), gợi ý đổi thành "Remember how dry a desert is." · "Em nhớ sa mạc khô thế nào nhé.". Không đọc các thẻ theo thứ tự. Thẻ trong file không theo thứ tự đúng.
> Khác câu q4 của *Sinh vật sống ở đâu?* bài năm (đồi cát, rừng râm mát, cái ao) và câu q4 bài 7 (sa mạc, đồng cỏ xavan, rừng mưa): ba nơi khác, có nơi toàn là nước.
> dựa trên ô Hot and dry (nhãn "Hot and dry") và ô In the water (`fact` "The sea covers most of the Earth.").
> ôn bài sa-mac, ô Sahara (câu chính "The Sahara is a dry, sandy desert.")
> ôn bài rung-ngap-man-va-dam-lay, ô Swamp (câu chính "Swamp water is fresh, like a pond.")
> SK-162: hint bỏ chữ "Sahara" (nêu thẻ đầu); giải thích sai thêm câu quan hệ (K13).

#### item q4_ocean
label.en: ocean
label.vi: đại dương
image.brief: Dùng lại hình `tray_atlantic` ở bài `be-mat-trai-dat/cac-chau-luc-va-dai-duong`. Từ khoá tìm ảnh (EN): Atlantic Ocean waves
image.alt.en: Big waves on a wide ocean
image.alt.vi: Sóng lớn giữa đại dương rộng

#### item q4_desert
label.en: desert
label.vi: sa mạc
image.brief: Dùng lại hình `explore_sahara` ở bài `noi-song-tren-trai-dat/sa-mac`. Từ khoá tìm ảnh (EN): Sahara dunes
image.alt.en: Big sand dunes in the Sahara
image.alt.vi: Những đồi cát lớn ở Xa-ha-ra

#### item q4_swamp
label.en: swamp
label.vi: đầm lầy
image.brief: Dùng lại hình `explore_swamp` ở bài `noi-song-tren-trai-dat/rung-ngap-man-va-dam-lay`. Từ khoá tìm ảnh (EN): freshwater marsh lotus
image.alt.en: A swamp with lotus plants
image.alt.vi: Đầm lầy có cây sen
> Khung vuông của thẻ này phải thấy rõ mặt nước nông giữa cây sen, cỏ năng (để bé thấy đầm lầy có nước nhưng ít hơn biển).

### q5
id: 4a10e27e-29c8-41a8-8c11-d92e57806d59
format: single_choice
version: 1
dok: 2
prompt.en: Which one has ears that keep it cool?
prompt.vi: Con nào có đôi tai giúp nó mát?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look at how big the ears are.
hint.vi: Em nhìn xem đôi tai to hay nhỏ nhé.
explanation_correct.en: Yes! Big ears help it stay cool.
explanation_correct.vi: Đúng rồi! Đôi tai to giúp nó mát mẻ.
explanation_wrong.en: The answer is the fennec fox. Big ears help it stay cool.
explanation_wrong.vi: Đáp án là cáo fennec. Đôi tai to giúp cáo fennec mát.
> DOK 2: so sánh một bộ phận nhìn thấy (tai) của ba con vật và nối với nơi nóng (ý chính hai). Chữ "tai to giúp mát" đã dạy ở câu chính ô "Fennec fox" bài 7 ("Big ears help a fennec fox stay cool."). Ví dụ hai ô "Hot and dry" hôm nay từ SK-070 (25/11) không còn được đọc; gợi ý trỏ vào cỡ tai trong ảnh.
> Hai con cáo trong một câu: khác rõ bằng mắt (màu lông, cỡ tai, nền cát và nền tuyết) và câu hỏi hỏi đúng điều nhìn thấy (luật Explorer số bảy), như câu q5 bài 7. Hải cẩu không có vành tai to, khác hẳn hai con kia.
> `alt` cáo fennec không có chữ "ears" (bảng `_topic.md`).
> `explanation_correct.en` sửa 16/11 (tester n1): bản trước mở đầu "It" không có chủ ngữ, VI gọi tên cáo fennec; nay EN cũng gọi tên (tám từ sau "Yes!"), VI giữ nguyên.
> [CẦN KIỂM] Cáo fennec ngủ trong hang suốt ban ngày; tai to giúp toả nhiệt (như bài 7).
> dựa trên ô Hot and dry (câu chính "Big ears help desert animals stay cool.", SK-162) và ôn bài sa-mac, ô Fennec fox. Giải thích khi đúng nhắc lại đúng lý do ở ô Học, không thêm ý hang (K13).

#### option q5_fennec
correct: true
label.en: fennec fox
label.vi: cáo fennec
image.brief: Dùng lại hình `explore_fennec` ở bài `noi-song-tren-trai-dat/sa-mac`. Từ khoá tìm ảnh (EN): Vulpes zerda
image.alt.en: A sandy-coloured fox
image.alt.vi: Con cáo màu cát

#### option q5_fox
correct: false
feedback.en: An Arctic fox keeps warm with thick fur.
feedback.vi: Cáo Bắc Cực giữ ấm bằng bộ lông dày.
label.en: Arctic fox
label.vi: cáo Bắc Cực
image.brief: Dùng lại hình `explore_fox` ở bài `noi-song-tren-trai-dat/bac-cuc`. Từ khoá tìm ảnh (EN): Vulpes lagopus
image.alt.en: An Arctic fox in the snow
image.alt.vi: Cáo Bắc Cực trên tuyết

#### option q5_seal
correct: false
feedback.en: A seal keeps warm with thick fat.
feedback.vi: Hải cẩu giữ ấm bằng lớp mỡ dày.
label.en: seal
label.vi: hải cẩu
image.brief: Dùng lại hình `explore_seal` ở bài `noi-song-tren-trai-dat/nam-cuc`. Từ khoá tìm ảnh (EN): Weddell seal Antarctica
image.alt.en: A seal resting on the ice
image.alt.vi: Hải cẩu nằm nghỉ trên băng

### q6
id: ed0be344-7b12-4651-a5d9-ea9a04c91518
format: true_false
version: 1
dok: 2
misconception: animals_live_anywhere
prompt.en: A polar bear could live in a desert.
prompt.vi: Gấu trắng sống được ở sa mạc.
image.brief: Dùng lại hình `explore_bear` ở bài `noi-song-tren-trai-dat/bac-cuc`. Từ khoá tìm ảnh (EN): polar bear sea ice
image.alt.en: A polar bear on floating ice
image.alt.vi: Gấu trắng trên tảng băng trôi
answer: false
hint.en: Think about the polar bear's thick fur.
hint.vi: Em nghĩ tới bộ lông dày của gấu trắng nhé.
explanation_correct.en: A polar bear needs a cold, icy place.
explanation_correct.vi: Gấu trắng cần nơi lạnh, có băng.
explanation_wrong.en: This is false. Deserts are too hot for polar bears.
explanation_wrong.vi: Câu này sai. Sa mạc quá nóng với gấu trắng.
feedback_true.en: A desert is very hot and dry.
feedback_true.vi: Sa mạc rất nóng và rất khô.
> Câu misconception (`animals_live_anywhere`), bằng hình, DOK 2: bé còn nghĩ "con vật nào cũng sống được ở bất cứ đâu" sẽ chạm ngón cái lên. Bé áp ý chính hai (bộ lông dày, lớp mỡ dày giữ ấm ở nơi lạnh) vào một nơi khác hẳn (`fact` ô "Hot and dry" từ SK-070, trước là ví dụ ba). Câu chỉ kiểm một việc: gấu trắng có sống được ở sa mạc không.
> Hình là gấu trắng một mình trên băng (đúng vật được nói tới), không có ảnh sa mạc, không làm bằng chứng cho phía nào. Gợi ý trỏ tới bộ lông dày, không nói thẳng "quá nóng"; phản hồi nói về sa mạc, không lặp gợi ý.
> `explanation_correct` đứng một mình được cho thẻ "Ý sai → Ý đúng" ở bước Tổng kết: "A polar bear could live in a desert." → "A polar bear needs a cold, icy place.".
> [CẦN KIỂM] Gấu trắng không sống được ở sa mạc nóng: bộ lông dày và lớp mỡ dày giữ nhiệt nên gấu dễ bị quá nóng.
> dựa trên ô Hot and dry (`fact` "Here, thick fur feels like a winter coat.") và ô Cold (câu chính "Thick fur and fat keep animals warm.", hình gấu trắng). SK-162: ô Cold nay dùng hình gấu của q6 (hai chỗ trong bài, thêm thẻ Chơi là ba; designer kiểm).

## Từ vựng

### earth
id: 420f5a15-9ca8-442e-ae25-d4c1b1d6c494
tier: core
term.en: Earth
term.vi: Trái Đất
example.en: Earth has hot places and cold places.
example.vi: Trái Đất có nơi nóng và nơi lạnh.
image.brief: [sơ đồ ghép ảnh] Bốn ảnh cảnh đã có, cắt cùng cỡ, xếp lưới hai hàng hai cột, giữa các ô có khe hở mỏng màu nền: băng biển `explore_ice` ở bài `noi-song-tren-trai-dat/bac-cuc` (hàng trên, bên trái), đồi cát `explore_sahara` ở bài `noi-song-tren-trai-dat/sa-mac` (hàng trên, bên phải), rừng mưa `explore_vietnam` ở bài `noi-song-tren-trai-dat/rung-mua-nhiet-doi` (hàng dưới, bên trái), rạn san hô `q4` ở bài `ho-hap/vi-sao-ta-phai-tho` (hàng dưới, bên phải); không quả địa cầu, không bản đồ, không ảnh Trái Đất từ vũ trụ, không chữ, không viền nét quanh ô.
image.alt.en: Ice, sand, forest and sea
image.alt.vi: Băng, cát, rừng và biển
> Ngoại lệ duy nhất của chủ đề (Quy ước hình số một ở `_topic.md`): hình ghép thay ảnh Trái Đất từ vũ trụ (Duy chốt câu 6 = a). Bốn ô là bốn kiểu nơi của bốn ô Học (lạnh; nóng và khô; nóng và ướt; dưới nước).
> Brief ghép không có dòng `Từ khoá tìm ảnh (EN)` vì cả bốn phần là hình dùng lại (TEMPLATE mục Hình, nhãn `[sơ đồ ghép ảnh]`); có dòng đó thì máy sẽ coi mỗi truy vấn là một phần cần tìm mới. Chỉ bốn key của bốn phần nằm trong backtick.

### hot
id: 5b2c3395-90dc-4a0a-b061-680cdb232dd7
tier: core
term.en: hot
term.vi: nóng
example.en: Desert sand is very hot.
example.vi: Cát ở sa mạc rất nóng.
image.brief: Dùng lại hình `explore_sahara` ở bài `noi-song-tren-trai-dat/sa-mac`. Từ khoá tìm ảnh (EN): Sahara dunes
image.alt.en: Big sand dunes in the Sahara
image.alt.vi: Những đồi cát lớn ở Xa-ha-ra

### cold
id: 7bc3705f-7ac7-441f-bacb-d10d9da36222
tier: core
term.en: cold
term.vi: lạnh
example.en: The sea ice is very cold.
example.vi: Băng biển rất lạnh.
image.brief: Dùng lại hình `explore_ice` ở bài `noi-song-tren-trai-dat/bac-cuc`. Từ khoá tìm ảnh (EN): Arctic sea ice
image.alt.en: Sea ice on a cold sea
image.alt.vi: Băng nổi trên biển lạnh

### habitat
id: 8eac34c2-c831-41e0-8e46-29b4edcd5cf3
tier: extra
term.en: habitat
term.vi: nơi sống
example.en: A swamp is a habitat for many birds.
example.vi: Đầm lầy là nơi sống của nhiều loài chim.
image.brief: Dùng lại hình `explore_swamp` ở bài `noi-song-tren-trai-dat/rung-ngap-man-va-dam-lay`. Từ khoá tìm ảnh (EN): freshwater marsh lotus
image.alt.en: A swamp with lotus plants
image.alt.vi: Đầm lầy có cây sen
> Cố ý ôn từ `core` của *Sinh vật sống ở đâu?* bài bốn (từ khoá của tên chủ đề), để `extra`; câu ví dụ mới. `_topic.md` mục Còn mở số bốn: PM xem app có hiện trùng ở danh sách từ của bé không.
> Câu ví dụ nhắc lại ý sửa `swamps_have_no_life` của bài 4 (đầm lầy có nhiều chim).

## Thưởng

### sloth_card
id: b2d6dd4c-c66f-49ed-9b4b-4d899d1f8b77
set: animals
rarity: common
name.en: Sloth
name.vi: Con lười
tag.en: Lives up in the trees
tag.vi: Sống trên cây cao
fact.en: A sloth hangs upside down to sleep.
fact.vi: Con lười treo ngược mình trên cành để ngủ.
image.brief: Dùng lại hình `explore_trees` ở bài `noi-song-tren-trai-dat/rung-mua-nhiet-doi`. Từ khoá tìm ảnh (EN): Bradypus sloth
image.alt.en: A sloth hanging from a branch
image.alt.vi: Con lười treo trên cành cây
> Thẻ chốt ở `_topic.md`. Con lười chưa có thẻ trong bộ `set: animals`.
> [CẦN KIỂM] Con lười treo ngược mình trên cành khi ngủ.

## Ghi chú cho hoạ sĩ

- **Loại hình:** toàn hình dùng lại, cộng một hình ghép. Không bản đồ, không quả địa cầu, không ảnh Trái Đất từ vũ trụ. Gấu trắng và chim cánh cụt không chung một ảnh (ở bài này hai con chỉ gặp nhau trên kệ Chơi, mỗi con một món).
- **Ảnh mới:** không có.
- **Hình ghép (một):** từ `earth`, lưới hai nhân hai từ `explore_ice` (bài 1), `explore_sahara` (bài 7), `explore_vietnam` (bài 3), `ho-hap/vi-sao-ta-phai-tho` `q4`. Bốn ô cùng cỡ, khe hở mỏng màu nền, không viền nét. Màn Nguồn hình ghi công đủ cả bốn ảnh gốc.
- **Ảnh dùng lại trong chủ đề này** (chờ các bài gốc xong; key và `alt` lấy từ bảng Hình dùng chung của `_topic.md`):
  - bài 1 `bac-cuc`: `explore_ice` (ô Cold, q3, từ `cold`, hình ghép), `explore_walrus` (w1, q1), `explore_fox` (q5), `explore_bear` (gấu trắng: kệ Chơi, q6; từ 16/11 thay `tray_arctic` của *Bề mặt Trái Đất*);
  - bài 2 `nam-cuc`: `explore_sea_food` (w2), `tray_emperor` (kệ Chơi), `explore_seal` (q5);
  - bài 3 `rung-mua-nhiet-doi`: `explore_vietnam` (ô Hot and wet, hình ghép), `explore_trees` (q1, kệ Chơi, thẻ; q2 thôi dùng từ 29/11 chiều), `tray_hornbill` (kệ Chơi);
  - bài 4 `rung-ngap-man-va-dam-lay`: `explore_swamp` (q4, từ `habitat`);
  - bài 7 `sa-mac`: `explore_sahara` (ô Hot and dry, q3, q4, từ `hot`, hình ghép), `explore_camel` (w1, q1), `explore_fennec` (kệ Chơi, q5), `tray_lizard` (kệ Chơi).
- **Ảnh dùng lại từ chủ đề khác:** *Bề mặt Trái Đất* bài hai `tray_atlantic` (q4); *Hô hấp* bài một `q4` (rạn san hô: ô In the water, q3, hình ghép); *Gọi tên và nhóm động vật* bài một `w1` (hàng rào tre: hình câu w1, q1, q3, q4, q5), `w1_lotus` (w3); *Khủng long* `trai-dat-rat-lau-ve-truoc` `w1_buffalo` (kệ Chơi), `khung-long-la-gi` `w3_hen` (kệ Chơi): hai ảnh này không còn trong bài từ SK-071 (bỏ nhóm bẫy vật nuôi). Thêm từ SK-071: bài 2 `explore_land` (giỏ "Cold"), bài 7 `explore_camel` (giỏ "Hot and dry").
- **Khung cần kiểm:**
  - q4 (`order_sequence`): ba cảnh sa mạc, đầm lầy, đại dương cắt vuông cùng cỡ; ô đầm lầy thấy rõ mặt nước nông giữa sen, cỏ năng;
  - q5: thẻ ba lựa chọn rất ngang 5:2 phải thấy rõ đôi tai của cáo fennec và cáo Bắc Cực (câu hỏi dựa vào tai);
  - w1: thẻ hai lựa chọn 17:10 cho lạc đà và hải mã; q1 thẻ 5:2 cho lạc đà, con lười (con lười treo trên cành cần `crop` ngang riêng, như bài 6).
- **Ảnh khó:** không có ảnh mới. Rủi ro nằm ở ảnh gốc của bài 1 tới 7 (xem Ghi chú cho hoạ sĩ các bài đó); nếu ảnh gốc đổi `alt` (ví dụ đồi cát không ghi Xa-ha-ra) thì sửa cả các chỗ dùng ở bài này.
- **Lệch so với `_topic.md`:** kệ Chơi dùng `tray_lizard` thay `explore_camel` cho nhóm Hot and dry; `w1_camel` dùng ảnh `explore_camel` nhưng `alt` rút thành "A camel" · "Con lạc đà".
- **Màu:** Học: nơi lạnh `cham`, nóng và khô `vang_hoe`, nóng và ướt `gi_dong`, dưới nước `nau_dat`. Giỏ (SK-071, 29/11): nơi lạnh `cham`, nóng và khô `vang_hoe`, nóng và ướt `gi_dong` (cùng màu ô Học; nhóm vật nuôi `do_son` của khay cũ bỏ).
- **Màn giỏ (SK-071 bước 2):** "Cold" là ảnh đất phủ băng Nam Cực của bài 2 (thẻ: gấu trắng, chim cánh cụt hoàng đế), "Hot and dry" là ảnh lạc đà trên cát của bài 7 (thẻ: cáo fennec, thằn lằn), "Hot and wet" là ảnh rừng mưa Cát Tiên của ô Học "Hot and wet" (thẻ: con lười, chim hồng hoàng). Khung vuông `tray_item`: núi tuyết không có con vật; lạc đà thấy bướu và cát; rừng thấy nhiều tầng cây. Mục ảnh `tray.tray_buffalo`, `tray.tray_hen` của bài này không còn chỗ nào trỏ tới (khoá gốc ở bài khác).
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; chốt sau khi phiên chính chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `nam-cuc/explore_land` đất phủ băng | giỏ "Cold" | 1 |
  | `sa-mac/explore_camel` lạc đà | w1_camel, q1_camel, giỏ "Hot and dry" | 3 |
  | `rung-mua…/explore_vietnam` rừng Cát Tiên | ô Học "Hot and wet", giỏ "Hot and wet" | 2 (cộng hình ghép từ `earth`, ảnh riêng) |
  | `bac-cuc/explore_bear` gấu trắng | thẻ, q6 | 2 |
  | `nam-cuc/tray_emperor` | thẻ | 1 |
  | `sa-mac/explore_fennec` cáo fennec | thẻ, q5_fennec | 2 |
  | `sa-mac/tray_lizard` thằn lằn | thẻ | 1 |
  | `rung-mua…/explore_trees` con lười | thẻ, q1_sloth, thẻ thưởng | 3 (29/11 chiều: q2 con lười bị thay; trước là 4) |
  | `khung-long/w1_buffalo` trâu bên suối (qua `goi-ten…/explore_farm`) | q2 (mới 29/11 chiều) | 1 |
  | `rung-mua…/tray_hornbill` | thẻ | 1 |
  | `bac-cuc/explore_ice` băng biển | ô Học "Cold", q3, từ `cold` | 3 (không dùng ở giỏ) |
  | `sa-mac/explore_sahara` | ô Học "Hot and dry", q3, q4, từ `hot` | 4 (không dùng ở giỏ; SK-077) |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (earth, hot, cold). Chơi `sort_into_groups` (SK-071 bước 2): ba giỏ (`tray_cold`, `tray_hot_dry`, `tray_hot_wet`, theo thứ tự mở), sáu thẻ (hai, hai, hai), không món bẫy. Khởi động `single_choice` (w1, hai lựa chọn), `true_false` (w2 Đúng, w3 Đúng). Quiz `single_choice` (q1, q3, q5; ba lựa chọn), `true_false` (q2 Sai, câu mới 29/11 chiều, `id` trống chờ `ids`; q6 Sai), `order_sequence` (q4, ba thẻ). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`animals_live_anywhere`). Không có `labels` ở câu `true_false`.
- **Thứ tự đúng q4:** `q4_desert`, `q4_swamp`, `q4_ocean`. Thẻ trong file không theo thứ tự đúng.
- **Vị trí đáp án:** app xáo lựa chọn (SK-047). Thứ tự trong file theo bảng ở `_topic.md`: w1 chỗ một, q1 chỗ ba, q3 chỗ hai, q5 chỗ một.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Cold" mở; chạm Cáo fennec → thẻ về kệ, đọc `feedback` ("Look at its big ears and sandy fur."); chạm Gấu trắng, Chim cánh cụt hoàng đế → giỏ đóng, giỏ "Hot and dry" mở; chạm Con lười → thẻ về kệ, đọc `feedback` ("Look! It hangs from a leafy branch."); chạm Cáo fennec, Thằn lằn → giỏ đóng, giỏ "Hot and wet" mở; chạm Con lười, Chim hồng hoàng → `done` và mũi tên sang Quiz.
- **Khởi động trỏ bài khác:** w1 → `noi-song-tren-trai-dat/sa-mac`, w2 → `noi-song-tren-trai-dat/nam-cuc` (hai bài này phải có id trước khi chạy `ids` bài 8), w3 → `sinh-vat-song-o-dau/noi-song-cua-cay` (đã có id).
- **Hình dùng lại bài 1 tới 7:** mọi brief trỏ sang bài gốc của chủ đề này chỉ hợp lệ khi bài gốc đặt đúng key ở bảng Hình dùng chung (`explore_ice`, `explore_walrus`, `explore_fox`, `explore_sea_food`, `tray_emperor`, `explore_seal`, `explore_land` (ảnh giỏ "Cold", SK-071), `explore_vietnam`, `explore_trees`, `tray_hornbill`, `explore_swamp`, `explore_sahara`, `explore_camel`, `explore_fennec`, `tray_lizard`). Phiên chính đối chiếu sau khi bài 2 tới 7 xong.
- **Từ vựng trùng chủ đề trước:** `habitat` (cố ý, `extra`) trùng key với *Sinh vật sống ở đâu?* bài bốn.
- **Từ EN có thể ngoài Starters/Movers:** Earth, Arctic, Antarctic, walrus, seals, emperor penguins, huddle, desert, Sahara, fennec fox, lizard, rainforest, sloth, claws, hornbill, coral reef, ocean, salty, swamp, habitat, hump, camel, lotus, buffalo. Nghe thử giọng EN đọc "fennec", "Antarctic", "huddle"; giọng VI đọc "cáo fennec", "Xa-ha-ra".
