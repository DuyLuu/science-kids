---
id: eb50829f-7e66-4960-9964-69fce294e6bb
topic: he-mat-troi-va-trong-luc
slug: to-va-xa-co-nao
order: 6
stage: core
est_minutes: 15
sensitive: false
archived: false
ai_draft: true
thinking_tool: spectrum
---

## Tiêu đề
en: How big and how far?
vi: Trái Đất, Mặt Trời, Mặt Trăng to và xa cỡ nào?
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (bài 6).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-102, ngày 02/12/2026. Mọi dòng `id:` để trống; phiên chính chạy `ids`.

## Mục tiêu
en: I can compare the sizes and distances of Earth, the Moon and the Sun.
vi: Em so sánh được độ lớn và khoảng cách của Trái Đất, Mặt Trăng và Mặt Trời.
> G4: Discoverer *Hệ Mặt Trời* bài 3 đã dạy "Mặt Trời to hơn Trái Đất rất nhiều, khoảng một trăm Trái Đất xếp ngang" và câu q5 xếp núi, Mặt Trăng, Trái Đất, Mặt Trời từ nhỏ tới to; bài 8 đã nói "Mặt Trời rộng hơn và xa hơn Mặt Trăng hàng trăm lần". Bài này không xếp lại cỡ: đào sâu bằng **mô hình tỉ lệ** (thu nhỏ mọi thứ cùng một mức), số gần đúng (một trăm lẻ chín, ba mươi Trái Đất, bốn trăm lần) và hệ quả: vũ trụ phần lớn trống, hình trong sách không đúng tỉ lệ.
> Không dùng `fact` "nắng mất tám phút tới Trái Đất" (thẻ thưởng Discoverer *Hệ Mặt Trời* bài 3).
> G2, G3: thí nghiệm là mô hình hiện tượng (vật thật trong nhà làm Mặt Trời, Trái Đất, Mặt Trăng), không phải bài về dụng cụ.

## Ý chính
1.en: A row of about one hundred and nine Earths spans the Sun.
1.vi: Một hàng chừng một trăm lẻ chín Trái Đất trải ngang qua Mặt Trời.
2.en: The Sun is about four hundred times farther away than the Moon.
2.vi: Mặt Trời ở xa ta gấp chừng bốn trăm lần Mặt Trăng.
3.en: Space is mostly empty, so pictures squeeze everything close.
3.vi: Vũ trụ phần lớn là khoảng trống, nên hình vẽ ép mọi thứ lại gần nhau.
> K1–K16 (SK-133, 08/12, vòng 2, nháp AI): bậc viết lại chữ (trượt 3 tiêu chí nặng: K1, K3, K5); trước trượt 7/16 (K1 K3 K5 K6 K13 K15 K16) → sau 0/16; K14 = 3 (scale model, diameter, distance; `kilometre` bỏ; `squeeze` là từ thường, tier extra); K8: ba ý EN 12 · 12 · 9 từ, không thuật ngữ (đường kính thành "bề rộng một hàng Trái Đất"); K10: mọi câu trỏ đoạn đọc, bỏ chi tiết "hai mi-li-mét" khỏi lời đọc; K13: giải thích có "so/vì" hoặc so sánh (hàng Trái Đất, hạt và quả bóng, đồng xu); K16: mỗi đoạn một số (đoạn hai 109, đoạn ba 30, đoạn bốn 400), mốc là hàng Trái Đất, ba ngày bay của nhà du hành, bể bơi.
> Từ cụ thể tới trừu tượng: cỡ (so được bằng hàng Trái Đất và mô hình) → khoảng cách (khó hình dung hơn, có mốc bể bơi) → kết luận chung về vũ trụ và về hình vẽ.
> Ghép với câu đầu mỗi đoạn đọc (đếm tay): ý một ↔ đoạn hai ("Imagine a row of Earths reaching across the Sun.": row, earth, sun); ý hai ↔ đoạn bốn ("Is the Sun farther away than the Moon?": sun, farther, away, moon); ý ba ↔ đoạn năm ("So space is mostly empty.": space, mostly, empty). Đoạn một, ba không ghép ý chính. Máy đếm lại (`validate --key-points`).

## Khởi động

> Ba câu DOK một. w1 `true_false` ôn Discoverer *Hệ Mặt Trời* bài 3 (cỡ Mặt Trời, khoảng một tháng trước); w2 `true_false` ôn bài 4 của chủ đề (khoảng cách tới Mặt Trời gần như không đổi); w3 `single_choice` ôn bài 5 (lực kéo của Mặt Trăng làm hai khối nước phồng), thêm 02/12 (SK-102 lượt 6), `id` để trống, dev chạy `ids`.

### w1
id: d967e8a7-5bfd-4da0-8336-e69b2b2910f5
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat
prompt.en: About a hundred Earths could fit in a row across the Sun.
prompt.vi: Chừng một trăm Trái Đất có thể xếp thành hàng ngang qua Mặt Trời.
image.brief: Dùng lại hình `explore_size` ở bài `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat`.
image.alt.en: A huge Sun at the edge, and a tiny Earth
image.alt.vi: Mặt Trời khổng lồ ở mép hình, Trái Đất bé xíu
answer: true
hint.en: Remember how huge the Sun is next to Earth.
hint.vi: Em nhớ lại Mặt Trời to thế nào so với Trái Đất nhé.
explanation_correct.en: Yes. The Sun is far wider, so a long row of Earths fits across it.
explanation_correct.vi: Đúng rồi. Mặt Trời rộng hơn Trái Đất rất nhiều, nên một hàng dài Trái Đất xếp vừa ngang qua nó.
explanation_wrong.en: The Sun is far wider, so about a hundred Earths fit across it.
explanation_wrong.vi: Mặt Trời rộng hơn Trái Đất rất nhiều, nên chừng một trăm Trái Đất xếp vừa một hàng ngang qua nó.
feedback_false.en: The Sun is so wide that many Earths fit side by side.
feedback_false.vi: Mặt Trời rộng đến mức rất nhiều Trái Đất có thể nằm cạnh nhau ngang qua nó.

### w2
id: 7be0b7c0-69cd-4f38-8653-48582da24086
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi-va-trong-luc/vi-sao-co-mua
prompt.en: Earth is much closer to the Sun in summer than in winter.
prompt.vi: Mùa hè, Trái Đất ở gần Mặt Trời hơn mùa đông rất nhiều.
image.brief: Dùng lại hình `read_p1` ở bài `he-mat-troi-va-trong-luc/vi-sao-co-mua`.
image.alt.en: The same tree and hill in summer and in winter
image.alt.vi: Cùng một cái cây trên đồi vào mùa hè và mùa đông
answer: false
hint.en: Think about the shape of Earth's path around the Sun.
hint.vi: Em nghĩ tới hình dạng đường Trái Đất đi quanh Mặt Trời.
explanation_correct.en: Earth's distance from the Sun hardly changes, so the tilt must cause the seasons.
explanation_correct.vi: Khoảng cách từ Trái Đất tới Mặt Trời gần như không đổi, nên trục nghiêng mới làm nên các mùa.
explanation_wrong.en: Earth's orbit is almost a circle, so its distance hardly changes. Seasons come from the tilt.
explanation_wrong.vi: Quỹ đạo Trái Đất gần như tròn, nên khoảng cách gần như không đổi. Các mùa do trục nghiêng.
feedback_true.en: Earth's orbit is almost a circle, so its distance hardly changes.
feedback_true.vi: Quỹ đạo Trái Đất gần như tròn, nên khoảng cách gần như không đổi.
> Ôn lại ý sai `seasons_from_distance` (bài 4) ở dạng câu nhớ, không gắn `misconception` (chỉ tính câu Quiz). Câu này dẫn vào chủ đề khoảng cách của bài.

### w3
id: 53dae5c0-3715-48eb-8273-a57666878ef4
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi-va-trong-luc/mat-trang-va-thuy-trieu
prompt.en: What pulls the ocean into two bulges on Earth?
prompt.vi: Điều gì kéo nước biển phồng lên thành hai khối trên Trái Đất?
image.brief: Dùng lại hình `read_p1` ở bài `he-mat-troi-va-trong-luc/mat-trang-va-thuy-trieu`.
image.alt.en: Wide wet sand with the sea far away
image.alt.vi: Bãi cát ướt rộng, biển ở xa
hint.en: Remember why tides still come on calm days.
hint.vi: Em nhớ lại vì sao ngày lặng gió vẫn có thuỷ triều.
explanation_correct.en: Yes. The Moon's gravity stretches the ocean, so it bulges on each side of Earth.
explanation_correct.vi: Đúng rồi. Trọng lực của Mặt Trăng kéo dãn nước biển, nên nước phồng lên ở mỗi phía Trái Đất.
explanation_wrong.en: The Moon's gravity pulls on the ocean, so the water stretches into two bulges.
explanation_wrong.vi: Trọng lực của Mặt Trăng kéo nước biển, nên nước dãn ra thành hai khối phồng.
> Thêm 02/12 (SK-102, pm chốt lượt 6): ôn bài 5, khoảng một ngày sau. Khác câu q1, q2 bài 5 (điền từ "bulge", chọn các lý do có hai lần triều): ở đây hỏi lực nào gây ra. Bốn hình mượn lựa chọn q2, q5 bài 5 (cùng khung lựa chọn); hình câu hỏi trung tính (bãi triều), app ẩn. Lựa chọn "ánh trăng" để bé phân biệt ánh sáng và trọng lực của cùng Mặt Trăng.

#### option w3_moon_gravity
correct: true
label.en: The Moon's gravity
label.vi: Trọng lực của Mặt Trăng
image.brief: Dùng lại hình `q2_near_pull` ở bài `he-mat-troi-va-trong-luc/mat-trang-va-thuy-trieu`.
image.alt.en: The sea heaped up under a big Moon
image.alt.vi: Mặt biển nhô lên ngay dưới Mặt Trăng to

#### option w3_moonlight
correct: false
feedback.en: Light does not pull water. The Moon's gravity does.
feedback.vi: Ánh sáng không kéo được nước. Trọng lực của Mặt Trăng mới kéo được.
label.en: Bright moonlight
label.vi: Ánh trăng sáng
image.brief: Dùng lại hình `q5_bright` ở bài `he-mat-troi-va-trong-luc/mat-trang-va-thuy-trieu`.
image.alt.en: A big, bright full Moon
image.alt.vi: Trăng tròn to và rất sáng

#### option w3_wind
correct: false
feedback.en: Wind makes waves, but tides come even on calm days.
feedback.vi: Gió làm ra sóng, nhưng ngày lặng gió vẫn có thuỷ triều.
label.en: Strong wind
label.vi: Gió mạnh
image.brief: Dùng lại hình `q2_wind` ở bài `he-mat-troi-va-trong-luc/mat-trang-va-thuy-trieu`.
image.alt.en: Palm trees bending in the wind by the sea
image.alt.vi: Hàng dừa nghiêng ngả trong gió bên bờ biển

#### option w3_rain
correct: false
feedback.en: Rain adds very little water. The bulges come from a pull.
feedback.vi: Mưa chỉ thêm rất ít nước. Hai khối nước phồng là do một lực kéo.
label.en: Heavy rain
label.vi: Mưa to
image.brief: Dùng lại hình `q5_more_water` ở bài `he-mat-troi-va-trong-luc/mat-trang-va-thuy-trieu`.
image.alt.en: Heavy rain falling on the sea
image.alt.vi: Mưa to rơi xuống biển

## Đọc

> Câu hỏi trục: Why can't one picture show how big and how far the Sun is? · Vì sao một hình vẽ không cho thấy hết Mặt Trời to và xa cỡ nào?
> SK-133 (08/12): viết lại chữ năm đoạn theo K1–K16 (bài số liệu: mỗi đoạn một số, số có mốc quen); ảnh, Dừng lại nghĩ, Chơi, Thí nghiệm giữ. Năm đoạn, một trăm chín mươi chín từ EN (đếm tay: ba mươi chín, bốn mươi lăm, bốn mươi hai, ba mươi bốn, ba mươi chín), câu dài nhất mười hai từ. Ký tự (bỏ `**`, `{key}`, đếm tay, máy đếm lại): EN dài nhất khoảng hai trăm ba mươi bốn (đoạn hai), VI dài nhất khoảng hai trăm năm mươi bốn (đoạn hai).
> Mạch: câu hỏi to bao nhiêu, xa bao nhiêu, và mô hình tỉ lệ (một) → một hàng Trái Đất ngang qua Mặt Trời, rồi hạt và quả bóng (hai) → Mặt Trăng cách xa bao nhiêu (ba) → Mặt Trời xa hơn Mặt Trăng bao nhiêu: bể bơi (bốn) → vũ trụ trống nên hình vẽ phải ép lại, trả lời câu hỏi trục (năm). Nối đoạn bằng câu hỏi và "So".
> Dừng lại nghĩ sau đoạn ba: bé vừa đặt Mặt Trăng cách sáu xăng-ti-mét, đoán quả bóng Mặt Trời phải đặt xa bao nhiêu; đoạn bốn trả lời. Không chấm.
> Từ in đậm: scale model (đoạn một), diameter (đoạn hai), distance (đoạn ba), squeeze (đoạn năm, từ thêm). Mỗi từ một lần, ở lần gặp đầu. `kilometre` bỏ (K14, K16: số "một trăm năm mươi triệu ki-lô-mét" không còn trong lời đọc; ở lại làm `fact` nhờ mốc ô tô).
> Hình: đoạn một là ảnh chụp; đoạn hai tới năm là hình vẽ giấy cắt style E (mô hình và sơ đồ tỉ lệ, ảnh không chụp được).

### read
id: dba1d794-db75-48ac-978f-06c04414df60
type: read_passage
version: 1
stop.after: 3
stop.question.en: The Sun is a football. How far from the seed should it go?
stop.question.vi: Mặt Trời là một quả bóng đá. Phải đặt nó cách hạt nhỏ bao xa?

#### paragraph read_p1
text.en: You already know the Sun is much bigger than Earth. But how much bigger? And how far away are the Sun and the Moon? To find out, we shrink everything by the same amount. That makes a **scale model**{scale_model}.
text.vi: Em đã biết Mặt Trời to hơn Trái Đất rất nhiều. Nhưng to hơn bao nhiêu? Mặt Trời và Mặt Trăng ở xa tới đâu? Để tìm hiểu, ta thu nhỏ mọi thứ đi cùng một mức. Làm vậy là ta có một mô hình tỉ lệ.
image.brief: [ảnh] Trăng tròn vừa mọc trên đường chân trời lúc chạng vạng, sau một dãy đồi hay một cánh đồng tối, trời xanh tím; Mặt Trăng chiếm một phần nhỏ khung. Không người, không nhà làm chủ thể, không cột điện, không chữ. Ảnh Commons CC0 hoặc CC BY. Từ khoá tìm ảnh (EN): full moon rising dusk hills
image.alt.en: A full Moon rising over the hills at dusk
image.alt.vi: Trăng tròn mọc trên dãy đồi lúc chạng vạng
> Đoạn một nhắc Discoverer *Hệ Mặt Trời* bài 3 (Mặt Trời to hơn Trái Đất) mà không giả định bé đã học (G5). Ảnh Mặt Trăng trên trời gợi câu hỏi "xa tới đâu", không trả lời.

#### paragraph read_p2
text.en: Imagine a row of Earths reaching across the Sun. About one hundred and nine would fit. That width is the Sun's **diameter**. Shrink Earth to a tiny seed: the Sun is a football! The Moon is a grain of salt, a quarter of Earth's width.
text.vi: Hãy tưởng tượng một hàng Trái Đất xếp ngang qua Mặt Trời. Xếp vừa chừng một trăm lẻ chín Trái Đất. Bề rộng đó là đường kính của Mặt Trời. Thu nhỏ Trái Đất bằng hạt nhỏ xíu: Mặt Trời là quả bóng đá! Mặt Trăng chỉ là hạt muối, rộng cỡ một phần tư Trái Đất.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cận cảnh trên mặt bàn gỗ, nhìn ngang: một quả bóng giấy vàng hoè tròn trơn (không đường may, không chữ, không logo) chiếm gần hết chiều cao khung ở bên trái; bên phải, sát mép bàn, một chấm tròn xanh biển rất nhỏ (hạt, là Trái Đất) và cạnh nó một chấm trắng còn nhỏ hơn (hạt muối, là Mặt Trăng). Tỉ lệ gần đúng: quả bóng rộng gấp khoảng một trăm lần chấm xanh. Không tay, không chữ, không số, không mũi tên, không thước.
image.alt.en: A ball, a tiny seed and a grain of salt
image.alt.vi: Một quả bóng, một hạt nhỏ xíu và một hạt muối
> [CẦN KIỂM] Đường kính Mặt Trời khoảng một triệu ba trăm chín mươi mốt nghìn ki-lô-mét, Trái Đất khoảng mười hai nghìn bảy trăm năm mươi sáu ki-lô-mét (gấp khoảng một trăm lẻ chín lần); Mặt Trăng khoảng ba nghìn bốn trăm bảy mươi lăm ki-lô-mét (khoảng hai mươi bảy phần trăm Trái Đất). Với Trái Đất hai mi-li-mét: Mặt Trời khoảng hai mươi hai xăng-ti-mét (cỡ bóng đá số năm), Mặt Trăng khoảng không phẩy năm lăm mi-li-mét (cỡ hạt muối to). Nguồn (chưa mở): NASA, "Sun Fact Sheet", https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html ; "Earth Fact Sheet", https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html ; "Moon Fact Sheet", https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html .
> Hình câu q5 (ẩn) và từ `scale_model` dùng lại ảnh này.
> SK-133: ảnh giữ (quả bóng, hạt, hạt muối); chữ không còn "hai mi-li-mét" (K10, K16). So sánh mới "một hàng Trái Đất xếp ngang qua Mặt Trời" (bề rộng = đường kính), đúng ở điểm đếm được số Trái Đất xếp vừa (xấp xỉ, bỏ qua Trái Đất tròn). K16: một số trong đoạn (109), mốc là hàng Trái Đất và quả bóng đá. K15: ba câu sự kiện (109 Trái Đất ngang Mặt Trời; thu nhỏ: hạt và quả bóng; Mặt Trăng là hạt muối), câu đỡ là "Imagine a row…" và "That width is…" (câu đặt tên).

#### paragraph read_p3
text.en: How far is the Moon from our seed? In the model, it sits about six centimetres away. That **distance** holds about thirty Earths in a row. Astronauts took about three days to fly there. The Moon is our nearest neighbour in space.
text.vi: Mặt Trăng cách hạt nhỏ của ta bao xa? Trong mô hình, nó nằm cách chừng sáu xăng-ti-mét. Khoảng cách đó xếp vừa chừng ba mươi Trái Đất thành hàng. Các nhà du hành vũ trụ mất chừng ba ngày để bay tới đó. Mặt Trăng là hàng xóm gần ta nhất trong vũ trụ.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), sơ đồ đúng tỉ lệ, khung ba trên hai nằm ngang, nền chàm sẫm: Trái Đất (bộ mảnh chung của Discoverer #7, không châu lục thật) nhỏ ở mép trái, Mặt Trăng xám bạc rộng khoảng một phần tư Trái Đất ở mép phải; giữa hai vật là một hàng ba mươi vòng tròn viền giấy kem rất mờ, cỡ bằng Trái Đất, nằm sát nhau. Mọi vật trong vùng an toàn giữa khung. Không mũi tên, không chữ, không số.
image.alt.en: Earth and the Moon, thirty faint Earths apart
image.alt.vi: Trái Đất và Mặt Trăng, cách nhau ba mươi Trái Đất mờ
> [CẦN KIỂM] Khoảng cách trung bình Trái Đất tới Mặt Trăng khoảng ba trăm tám mươi tư nghìn ki-lô-mét, bằng khoảng ba mươi lần đường kính Trái Đất; tàu Apollo bay tới Mặt Trăng mất khoảng ba ngày. "Nearest neighbour": vật thể tự nhiên lớn gần Trái Đất nhất. Nguồn (chưa mở): NASA, "Moon Fact Sheet" (như trên); NASA, "Apollo 11 Mission Overview", https://www.nasa.gov/mission/apollo-11/ .
> Câu "Astronauts…" không in đậm (từ không vào Từ vựng: ảnh nhà du hành là người làm chủ thể, trái luật khung 9).

#### think read_think_ruler
label.en: About one ruler away
label.vi: Chừng một cây thước
image.brief: [hình vẽ] Giấy cắt style E (SK-102), trên mặt bàn gỗ nhìn ngang: quả bóng giấy vàng ở bên trái, một cây thước kẻ nằm sát ngay cạnh, chấm xanh nhỏ ở đầu kia thước. Không tay, không chữ, không số trên thước, không mũi tên. Ba hình Dừng lại nghĩ cùng quả bóng vàng, cùng chấm xanh, chỉ khác nơi và khoảng cách.
image.alt.en: A ball and a dot, one ruler apart
image.alt.vi: Quả bóng và chấm nhỏ cách nhau một cây thước

#### think read_think_room
label.en: Across a small room
label.vi: Bằng bề ngang một căn phòng nhỏ
image.brief: [hình vẽ] Giấy cắt style E (SK-102), một căn phòng nhỏ trống nhìn ngang: quả bóng vàng sát chân tường bên trái, chấm xanh nhỏ sát chân tường bên phải. Không người, không đồ có chữ, không số, không mũi tên.
image.alt.en: A ball and a dot across a room
image.alt.vi: Quả bóng và chấm nhỏ ở hai đầu căn phòng

#### think read_think_pool
label.en: The length of a swimming pool
label.vi: Bằng chiều dài một bể bơi
image.brief: [hình vẽ] Giấy cắt style E (SK-102), một bể bơi ngoài trời dài nhìn nghiêng từ một bên thành bể: quả bóng vàng ở đầu bể bên trái, chấm xanh nhỏ ở đầu bể bên phải; nước xanh, không người, không phao có chữ, không số làn, không mũi tên.
image.alt.en: Ball and dot at two ends of a pool
image.alt.vi: Quả bóng và chấm nhỏ ở hai đầu bể bơi
> Ba lựa chọn tả kết quả (vị trí), không chấm; đoạn bốn trả lời.

#### paragraph read_p4
text.en: Is the Sun farther away than the Moon? Yes, about four hundred times farther. So in our model, the football stands a swimming pool away. Between them is a long stretch of empty space.
text.vi: Mặt Trời có ở xa hơn Mặt Trăng không? Có, xa gấp chừng bốn trăm lần. Vậy trong mô hình, quả bóng đá nằm cách cả một bể bơi. Giữa chúng là một quãng dài toàn khoảng trống.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), khung ba trên hai nằm ngang, cùng bể bơi với `read_think_pool` nhưng nhìn dọc chiều dài từ trên cao chéo xuống, để thấy trọn bể dài: quả bóng vàng ở thành bể đầu xa, chấm xanh nhỏ ở thành bể đầu gần, khoảng nước dài trống giữa hai vật. Không người, không chữ, không số làn, không mũi tên.
image.alt.en: Ball and dot at opposite ends of a long pool
image.alt.vi: Quả bóng và chấm nhỏ ở hai đầu một bể bơi dài
> [CẦN KIỂM] Khoảng cách trung bình Trái Đất tới Mặt Trời khoảng một trăm bốn mươi chín phẩy sáu triệu ki-lô-mét, gấp khoảng ba trăm tám mươi chín lần khoảng cách tới Mặt Trăng (chữ cho trẻ: "about four hundred"). Với Trái Đất hai mi-li-mét, Mặt Trời cách khoảng hai mươi ba phẩy năm mét; bể bơi phổ biến dài hai mươi lăm mét. Nguồn (chưa mở): NASA, "Earth Fact Sheet" (semimajor axis), như trên.
> Hình câu q1 dùng lại ảnh này (thẻ từ `kilometre` đã gỡ, SK-133).
> SK-133: một số trong đoạn (400), mốc là bể bơi trong mô hình; "một trăm năm mươi triệu ki-lô-mét" bỏ khỏi lời đọc (K16, hai số lớn liền nhau). Hình `read_p4` (bể bơi, quả bóng và hạt ở hai đầu) khớp chữ mới.

#### paragraph read_p5
text.en: So space is mostly empty. Jupiter is about five times farther from the Sun than Earth is. Other stars are much farther still. Most pictures **squeeze** everything together to fit a page. So they are not drawn to scale.
text.vi: Vậy vũ trụ phần lớn là khoảng trống. Sao Mộc cách Mặt Trời xa gấp chừng năm lần Trái Đất. Các ngôi sao khác còn xa hơn nhiều. Phần lớn hình vẽ ép mọi thứ lại gần nhau cho vừa trang giấy. Nên chúng không vẽ đúng tỉ lệ.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), hai khung cạnh nhau, cùng nền chàm. Khung trái (kiểu hình trong sách): Mặt Trời vàng hoè to ở mép trái, tám hành tinh tròn to, đủ màu, xếp sát nhau thành một hàng. Khung phải (đúng tỉ lệ hơn): gần như trống, một chấm vàng nhỏ ở mép trái, một chấm xanh li ti ở xa bên phải, vài chấm sao rất mờ. Không chữ, không số, không mũi tên, không vòng quỹ đạo.
image.alt.en: A crowded picture of planets, and a nearly empty one
image.alt.vi: Một hình các hành tinh chen chúc, và một hình gần như trống
fact.en: Imagine driving to the Sun nonstop, at motorway speed. It would take about one hundred and seventy years!
fact.vi: Thử tưởng tượng lái ô tô tới Mặt Trời không nghỉ, chạy nhanh như trên đường cao tốc. Chuyến đi sẽ mất chừng một trăm bảy mươi năm!
> [CẦN KIỂM] (1) Sao Mộc cách Mặt Trời khoảng năm phẩy hai lần khoảng cách Trái Đất tới Mặt Trời. (2) Một trăm năm mươi triệu ki-lô-mét chia một trăm ki-lô-mét mỗi giờ là một triệu năm trăm nghìn giờ, khoảng một trăm bảy mươi mốt năm. Nguồn (chưa mở): NASA, "Jupiter Fact Sheet", https://nssdc.gsfc.nasa.gov/planetary/factsheet/jupiterfact.html ; con số ô tô là phép tính, người duyệt kiểm lại. `fact` không trùng `fact` thẻ thưởng.
> Câu "Other stars are much farther still." là nền cho thẻ Chơi `arrange_stars` (Discoverer *Hệ Mặt Trời* bài 3 đã dạy các ngôi sao khác ở xa hơn rất nhiều).

### new_words
id: f9cc4c95-7c0c-40c1-877a-c9a461d0bd05
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: scale_model, diameter, distance, squeeze

## Chơi

> Ráp trục `arrange_board` / `axis` (khớp `thinking_tool: spectrum`): xếp vật từ gần Trái Đất tới xa Trái Đất. Ô một (mây) đặt sẵn; bé đặt bốn thẻ: Mặt Trăng, Mặt Trời, Sao Mộc, các ngôi sao khác.
> Không lặp Discoverer *Hệ Mặt Trời* bài 3 câu q5 và Chơi bài 2 của chủ đề (cả hai xếp theo **cỡ**): bảng này xếp theo **khoảng cách**, nối bài 3 của chủ đề (Sao Mộc đi quanh Mặt Trời ở xa hơn Trái Đất, nên luôn xa ta hơn Mặt Trời) và đoạn bốn, năm.
> Cả bảng là ảnh chụp màu (cùng kiểu); bốn thẻ mượn từ Discoverer *Hệ Mặt Trời*, thẻ mây là ảnh mới. Thẻ vuông một trên một. Không trùng câu Quiz (Quiz không hỏi thứ tự khoảng cách).

### arrange
id: cc256d2d-5e42-422c-aeb6-54351db1ffe2
type: arrange_board
version: 1
layout: axis
prompt.en: Put them in order, from nearest to Earth to farthest.
prompt.vi: Em xếp theo thứ tự, từ gần Trái Đất nhất tới xa nhất nhé.
fixed: arrange_s1
axis.low.en: Near Earth
axis.low.vi: Gần Trái Đất
axis.high.en: Far from Earth
axis.high.vi: Xa Trái Đất
messages.start.en: The clouds are set. What is the next nearest to Earth?
messages.start.vi: Mây đã đặt sẵn. Vật nào gần Trái Đất kế tiếp?
messages.done.en: Yes! Clouds, the Moon, the Sun, Jupiter, then other stars.
messages.done.vi: Đúng rồi! Mây, Mặt Trăng, Mặt Trời, Sao Mộc, rồi các ngôi sao khác.

#### slot arrange_s1
answer: arrange_cloud

#### slot arrange_s2
answer: arrange_moon

#### slot arrange_s3
answer: arrange_sun

#### slot arrange_s4
answer: arrange_jupiter

#### slot arrange_s5
answer: arrange_stars

#### card arrange_cloud
label.en: Clouds
label.vi: Mây
image.brief: [ảnh] Mây tích trắng trên nền trời xanh, chụp ngửa lên; không máy bay, không chim, không mặt trời chói, không nhà, không người, không chữ. Thẻ vuông, mây ở giữa. Từ khoá tìm ảnh (EN): white clouds blue sky
image.alt.en: White clouds in a blue sky
image.alt.vi: Mây trắng trên trời xanh

#### card arrange_jupiter
label.en: Jupiter
label.vi: Sao Mộc
image.brief: Dùng lại hình `tray_jupiter` ở bài `he-mat-troi/cac-hanh-tinh-da`. Từ khoá tìm ảnh (EN): Jupiter Great Red Spot Cassini
image.alt.en: A huge striped planet with a red spot
image.alt.vi: Hành tinh rất lớn có sọc và một vết đỏ
feedback.en: Jupiter is about five times farther from the Sun than Earth.
feedback.vi: Sao Mộc cách Mặt Trời xa gấp chừng năm lần Trái Đất.

#### card arrange_moon
label.en: The Moon
label.vi: Mặt Trăng
image.brief: Dùng lại hình `q1_moon` ở bài `he-mat-troi/trai-dat-quay-quanh-mat-troi-mot-nam`. Từ khoá tìm ảnh (EN): full moon sharp black sky NASA
image.alt.en: A bright full Moon in a black sky
image.alt.vi: Trăng tròn sáng trên nền trời đen
feedback.en: Astronauts flew to the Moon in about three days.
feedback.vi: Các nhà du hành bay tới Mặt Trăng mất chừng ba ngày.

#### card arrange_stars
label.en: Other stars
label.vi: Các ngôi sao khác
image.brief: Dùng lại hình `explore_far_suns` ở bài `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat`. Từ khoá tìm ảnh (EN): starry night sky hills
image.alt.en: Countless stars above dark hills
image.alt.vi: Vô số ngôi sao trên dãy đồi tối
feedback.en: Other stars are suns, much farther away than any planet.
feedback.vi: Các ngôi sao khác là những mặt trời, ở xa hơn mọi hành tinh rất nhiều.

#### card arrange_sun
label.en: The Sun
label.vi: Mặt Trời
image.brief: Dùng lại hình `explore_star` ở bài `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat`. Từ khoá tìm ảnh (EN): Sun SDO full disk NASA
image.alt.en: The Sun, photographed from space
image.alt.vi: Mặt Trời chụp từ vũ trụ
feedback.en: The Sun is about four hundred times farther than the Moon.
feedback.vi: Mặt Trời ở xa gấp chừng bốn trăm lần Mặt Trăng.
> Thẻ trong file không theo thứ tự đúng. `feedback` nói một điều về khoảng cách của chính thẻ, không nói ô số mấy.
> [CẦN KIỂM] Sao Mộc luôn cách Trái Đất ít nhất khoảng bốn lần khoảng cách Trái Đất tới Mặt Trời, nên luôn xa ta hơn Mặt Trời. Nguồn: NASA, "Jupiter Fact Sheet" (như trên).

## Thí nghiệm

> Mô hình tỉ lệ ngoài trời: quả bóng là Mặt Trời, một hạt nhỏ là Trái Đất, một hạt muối là Mặt Trăng. Nối đoạn hai, bốn và câu q2, q5. Dự đoán hỏi điều đoạn đọc **chưa** nói: từ chỗ Trái Đất nhìn lại, quả bóng trông to cỡ nào. Kết quả thường thấy: quả bóng trông nhỏ, cỡ Mặt Trời thật trên trời.
> Bốn món, đều trong `material_ids` (`ball`, `seeds`, `salt`, `ruler`); không `peanut`, không đồ cấm. Không bước nào bảo nếm, ngửi, ăn hạt hay muối; không bảo chụp, quay, ghi âm, gửi. Người lớn đi cùng ở bước đi xa (`adult.*` bước ba). An toàn: chỗ đi phải xa xe cộ; không nhìn Mặt Trời thật để so.
> Kết quả ở nhà có thể khác (bước chân ngắn dài, quả bóng to nhỏ): Quan sát không chấm (D6), Giải thích nói điều thường thấy.

### exp
id: 51fd3ffc-2f25-4416-952d-b27a59761e87
type: home_experiment
version: 1
minutes: 15
title.en: A seed-sized Earth
title.vi: Trái Đất cỡ một hạt nhỏ
goal.en: Build a scale model of Earth, the Moon and the Sun.
goal.vi: Làm mô hình tỉ lệ của Trái Đất, Mặt Trăng và Mặt Trời.
safety.en: Walk only in a safe place, away from cars. Never look at the real Sun.
safety.vi: Chỉ đi ở nơi an toàn, xa xe cộ. Không bao giờ nhìn thẳng vào Mặt Trời thật.
predict.question.en: From thirty-five steps away, how big will the ball look?
predict.question.vi: Từ chỗ cách ba mươi lăm bước, quả bóng sẽ trông to cỡ nào?
observe.question.en: From Earth's place, how big did the ball look?
observe.question.vi: Từ chỗ của Trái Đất, quả bóng đã trông to cỡ nào?
explanation.en: From twenty-four metres away, the ball looks quite small. It looks about as big as the real Sun looks from Earth. Far things look small, and most of your model is empty space.
explanation.vi: Từ chỗ cách hai mươi tư mét, quả bóng trông khá nhỏ. Nó trông to cỡ Mặt Trời thật khi nhìn từ Trái Đất. Vật ở xa trông nhỏ, và phần lớn mô hình của em là khoảng trống.
> Giải thích ba mươi lăm từ EN. [CẦN KIỂM] Quả bóng hai mươi hai xăng-ti-mét nhìn từ hai mươi ba phẩy năm mét chắn một góc khoảng không phẩy năm tư độ; Mặt Trời nhìn từ Trái Đất khoảng không phẩy năm ba độ (mô hình giữ đúng góc nhìn vì cỡ và khoảng cách cùng thu nhỏ). Bước dài của trẻ chín tới mười một tuổi khoảng không phẩy sáu tới không phẩy bảy mét, nên ba mươi lăm bước khoảng hai mươi mốt tới hai mươi lăm mét. Nguồn: phép tính từ số NASA ở đoạn hai, bốn; người duyệt kiểm lại.

#### material exp_ball
material_id: ball
label.en: ball (a football is best)
label.vi: quả bóng (tốt nhất là bóng đá)

#### material exp_seed
material_id: seeds
label.en: a tiny seed, like a mustard seed
label.vi: một hạt nhỏ xíu, như hạt cải

#### material exp_salt
material_id: salt
label.en: a grain of salt
label.vi: một hạt muối

#### material exp_ruler
material_id: ruler
label.en: ruler
label.vi: thước kẻ

#### predict exp_pred_big
label.en: It still looks big
label.vi: Vẫn trông to
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nhìn dọc một khoảng sân dài lát gạch, ngang tầm mắt trẻ, từ một đầu sân: quả bóng vàng ở giữa sân, trông to, chiếm khoảng một phần năm chiều cao khung. Không người, không tay, không chữ, không số, không mũi tên. Ba hình Dự đoán cùng sân, cùng góc nhìn, chỉ khác quả bóng.
image.alt.en: A yard with a big ball not far away
image.alt.vi: Khoảng sân có quả bóng to ở gần

#### predict exp_pred_small
label.en: It looks quite small
label.vi: Trông khá nhỏ
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng sân, cùng góc nhìn như `exp_pred_big`: quả bóng vàng ở tận cuối sân, chỉ còn một chấm tròn nhỏ. Không người, không tay, không chữ, không số, không mũi tên.
image.alt.en: A yard with a small ball far away
image.alt.vi: Khoảng sân có quả bóng nhỏ ở tận xa

#### predict exp_pred_gone
label.en: I cannot see it at all
label.vi: Không nhìn thấy nữa
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng sân, cùng góc nhìn như `exp_pred_big`: cuối sân trống, không thấy quả bóng. Không người, không tay, không chữ, không số, không mũi tên.
image.alt.en: A long, empty yard
image.alt.vi: Khoảng sân dài trống trơn

#### step exp_s1
text.en: Put the ball at one end of a yard or long hall. This is the Sun.
text.vi: Đặt quả bóng ở một đầu sân hoặc hành lang dài. Đây là Mặt Trời.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), một khoảng sân lát gạch dài nhìn nghiêng, quả bóng vàng nằm ở đầu sân bên trái, phần còn lại của sân trống. Không người, không tay, không chữ, không số, không xe.
image.alt.en: A ball at one end of a long yard
image.alt.vi: Quả bóng ở một đầu khoảng sân dài

#### step exp_s2
text.en: Put the seed and a grain of salt next to the ball. Compare their sizes.
text.vi: Đặt hạt nhỏ và một hạt muối cạnh quả bóng. So xem chúng to nhỏ thế nào.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cận cảnh mặt sân: quả bóng vàng lớn chiếm nửa trái khung, cạnh chân bóng là một hạt nhỏ màu nâu và một hạt muối trắng li ti. Không tay, không chữ, không số, không mũi tên.
image.alt.en: A tiny seed and salt grain beside a ball
image.alt.vi: Hạt nhỏ và hạt muối li ti cạnh quả bóng

#### step exp_s3
text.en: Carry the seed, salt and ruler. Take thirty-five big steps away from the ball.
text.vi: Mang theo hạt nhỏ, hạt muối và thước kẻ. Bước ba mươi lăm bước dài, ra xa quả bóng.
adult.en: A grown-up walks with you.
adult.vi: Người lớn đi cùng em.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khoảng sân với bước một, nhìn từ trên cao chéo xuống: quả bóng vàng nhỏ ở đầu sân xa, một hàng dấu chân giấy kem mờ nối từ quả bóng tới đầu sân gần, ở đó có cây thước kẻ nằm trên mặt sân. Không người, không tay, không chữ, không số, không mũi tên.
image.alt.en: Footprints leading away from a ball across a yard
image.alt.vi: Hàng dấu chân dẫn ra xa quả bóng trên sân

#### step exp_s4
text.en: Lay the ruler down. Put the seed at one end and the salt six centimetres away.
text.vi: Đặt thước nằm xuống. Để hạt nhỏ ở một đầu thước, hạt muối cách đó sáu xăng-ti-mét.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cận cảnh cây thước kẻ nằm trên mặt sân: một hạt nhỏ ở đầu thước, một hạt muối ở chỗ cách đó một khoảng ngắn (cỡ một phần năm chiều dài thước). Thước không số, không chữ. Không tay, không mũi tên.
image.alt.en: A seed and a salt grain on a ruler
image.alt.vi: Hạt nhỏ và hạt muối trên cây thước

#### step exp_s5
text.en: This is Earth and the Moon. Now look back at the ball. How big does it look?
text.vi: Đây là Trái Đất và Mặt Trăng. Giờ em nhìn lại quả bóng. Nó trông to cỡ nào?
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nhìn ngang tầm mắt trẻ từ chỗ cây thước dọc khoảng sân về phía quả bóng: tiền cảnh là đầu cây thước có hạt nhỏ và hạt muối, xa tận cuối sân là quả bóng vàng. Không người, không tay, không chữ, không số, không mũi tên.
image.alt.en: Looking from the ruler down the yard to the ball
image.alt.vi: Nhìn từ cây thước dọc sân về phía quả bóng
> Bước dài nhất: bước ba, mười bốn từ cộng năm từ người lớn, mười chín từ. Đơn vị viết bằng chữ. Hạt và muối là đồ thí nghiệm: không bước nào bảo bỏ vào miệng.

#### observe exp_obs_big
label.en: It still looked big
label.vi: Vẫn trông to
image.brief: Dùng lại hình `exp_pred_big`.
image.alt.en: A yard with a big ball not far away
image.alt.vi: Khoảng sân có quả bóng to ở gần

#### observe exp_obs_small
label.en: It looked quite small
label.vi: Trông khá nhỏ
image.brief: Dùng lại hình `exp_pred_small`.
image.alt.en: A yard with a small ball far away
image.alt.vi: Khoảng sân có quả bóng nhỏ ở tận xa

#### observe exp_obs_gone
label.en: I could not see it
label.vi: Không nhìn thấy nữa
image.brief: Dùng lại hình `exp_pred_gone`.
image.alt.en: A long, empty yard
image.alt.vi: Khoảng sân dài trống trơn

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Ba format: `fill_blank_bank` (q1), `single_choice` bốn lựa chọn (q2 tới q5), `true_false` lời Na (q6). Dãy format khác bài 5 và bài 7.
> Một câu misconception: q6 `planets_close_together` (thêm vào `_topic.md`).
> Kiểu hình: q2 toàn ảnh chụp; các câu khác toàn giấy cắt. Hình tư duy: spectrum (lộ trình ở `_topic.md`).

### q1
id: 225efa85-2731-414d-9390-df8c64fb6390
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Ball and dot at opposite ends of a long pool
image.alt.vi: Quả bóng và chấm nhỏ ở hai đầu một bể bơi dài
sentence.en: The width of a ball, measured straight through its middle, is its {1}.
sentence.vi: Bề rộng của quả bóng, đo thẳng qua chính giữa, là {1} của nó.
answers: q1_diameter
hint.en: Picture a straight line cutting a ball exactly in half.
hint.vi: Em hình dung một đường thẳng cắt quả bóng làm hai nửa bằng nhau.
explanation_correct.en: Yes. Diameter is the width across the middle, like a row of Earths across the Sun.
explanation_correct.vi: Đúng rồi. Đường kính là bề rộng đo qua chính giữa, như hàng Trái Đất xếp ngang qua Mặt Trời.
explanation_wrong.en: The word is diameter. It is the width across the middle, like the row of Earths.
explanation_wrong.vi: Từ cần điền là đường kính. Đó là bề rộng đo qua chính giữa, như hàng Trái Đất.
> Câu Từ mới (SK-047): ô trống là từ core `diameter`; câu không chứa gốc từ. Bốn thẻ danh từ số ít: `diameter`, `distance` (core bài này), `orbit`, `axis`. Mọi thẻ giấy cắt, cùng kiểu với hình câu hỏi.

#### bank q1_diameter
label.en: diameter
label.vi: đường kính
image.brief: [hình vẽ] Giấy cắt style E (SK-102), một quả bóng giấy vàng hoè tròn trên nền kem, một dải giấy đỏ son mảnh nằm thẳng ngang qua chính giữa, từ mép này tới mép kia. Không chữ, không số, không mũi tên.
image.alt.en: A ball with a strip straight across its middle
image.alt.vi: Quả bóng có một dải thẳng ngang qua chính giữa

#### bank q1_distance
label.en: distance
label.vi: khoảng cách
feedback.en: Distance is how far apart two things are, not how wide one thing is.
feedback.vi: Khoảng cách là hai vật cách nhau bao xa, không phải một vật rộng bao nhiêu.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), hai quả bóng nhỏ màu xanh và vàng nằm ở hai đầu một mặt sàn dài, ở giữa là khoảng trống dài; một dải giấy kem mảnh nối hai quả bóng sát mặt sàn. Không chữ, không số, không mũi tên.
image.alt.en: Two balls far apart on a long floor
image.alt.vi: Hai quả bóng cách xa nhau trên sàn dài

#### bank q1_orbit
label.en: orbit
label.vi: quỹ đạo
feedback.en: An orbit is a path around something, not a width.
feedback.vi: Quỹ đạo là đường đi quanh một vật, không phải bề rộng.
image.brief: Dùng lại hình `q1_orbit` ở bài `he-mat-troi-va-trong-luc/mat-trang-va-thuy-trieu`.
image.alt.en: The Moon on its path around Earth
image.alt.vi: Mặt Trăng trên đường đi quanh Trái Đất

#### bank q1_axis
label.en: axis
label.vi: trục
feedback.en: An axis is a line something spins around, not its width.
feedback.vi: Trục là đường mà một vật quay quanh, không phải bề rộng của nó.
image.brief: Dùng lại hình `q1_axis` ở bài `he-mat-troi-va-trong-luc/vi-sao-co-mua`.
image.alt.en: Earth with a thin rod through its poles
image.alt.vi: Trái Đất có một que mảnh xuyên qua hai cực

### q2
id: a3208504-0072-49bc-922a-2b19e3954609
format: single_choice
version: 1
dok: 2
prompt.en: In a new model, Earth is a football. Which is about the Moon's size?
prompt.vi: Trong một mô hình khác, Trái Đất là quả bóng đá. Vật nào cỡ Mặt Trăng?
image.brief: [ảnh] Một quả bóng đá nằm trên sân cỏ, chụp ngang; bóng trơn hoặc hoa văn đơn giản, không chữ, không logo, không người, không khung thành có chữ. Khó tìm bóng không logo thì chọn quả bóng chụp từ phía không có chữ. Từ khoá tìm ảnh (EN): soccer ball on grass
image.alt.en: A football on the grass
image.alt.vi: Quả bóng đá trên sân cỏ
hint.en: Think how many Moons would fit across Earth.
hint.vi: Em nghĩ xem xếp ngang qua Trái Đất được mấy Mặt Trăng.
explanation_correct.en: Yes. The Moon is a quarter of Earth's width. So four limes in a row match the football.
explanation_correct.vi: Đúng rồi. Mặt Trăng rộng một phần tư Trái Đất, nên bốn quả chanh xếp hàng rộng bằng quả bóng.
explanation_wrong.en: The Moon is a quarter of Earth's width, so the answer is the lime. Four limes in a row match the football.
explanation_wrong.vi: Mặt Trăng rộng một phần tư Trái Đất, nên đáp án là quả chanh. Bốn quả chanh xếp hàng bằng quả bóng.
> DOK 2: áp tỉ lệ "một phần tư" của đoạn hai vào một mô hình mới (Trái Đất là quả bóng, không phải hạt). Bốn lựa chọn là hình vẽ giấy cắt cùng kiểu, mỗi hình một vật trên cùng nền trơn (designer 02/12 lượt 6: không có bộ bốn ảnh hợp giấy phép cùng nền; bộ lệch kiểu thì trẻ đoán theo kiểu ảnh). Hình câu hỏi vẫn là ảnh chụp quả bóng đá.
> [CẦN KIỂM] Bóng đá số năm đường kính khoảng hai mươi hai xăng-ti-mét; một phần tư là khoảng sáu xăng-ti-mét, cỡ quả chanh ta (chanh vỏ xanh); dưa hấu nhỏ cỡ hai mươi tới hai mươi lăm xăng-ti-mét; quả nho khoảng hai xăng-ti-mét.

#### option q2_lime
correct: true
label.en: a lime
label.vi: một quả chanh
image.brief: [hình vẽ] Giấy cắt style E (SK-102), một quả chanh vỏ xanh nguyên quả trên nền trơn; không tem, không nhãn, không chữ, không tay. Bốn hình q2 cùng nền.
image.alt.en: A green lime
image.alt.vi: Một quả chanh xanh

#### option q2_watermelon
correct: false
feedback.en: A watermelon is about as big as the football. The Moon is much smaller than Earth.
feedback.vi: Quả dưa hấu to cỡ quả bóng. Mặt Trăng nhỏ hơn Trái Đất nhiều.
label.en: a watermelon
label.vi: một quả dưa hấu
image.brief: [hình vẽ] Giấy cắt style E (SK-102), một quả dưa hấu tròn nguyên quả trên nền trơn như `q2_lime`; không tem, không nhãn, không chữ, không tay.
image.alt.en: A whole round watermelon
image.alt.vi: Một quả dưa hấu tròn nguyên quả

#### option q2_grape
correct: false
feedback.en: A grape is too small. The Moon is about a quarter of Earth's width.
feedback.vi: Quả nho nhỏ quá. Mặt Trăng rộng chừng một phần tư Trái Đất.
label.en: a grape
label.vi: một quả nho
image.brief: [hình vẽ] Giấy cắt style E (SK-102), một quả nho xanh đơn lẻ trên nền trơn như `q2_lime`; không chùm, không tay, không chữ.
image.alt.en: One green grape
image.alt.vi: Một quả nho xanh

#### option q2_rice
correct: false
feedback.en: A grain of rice is far too small for a quarter of a football.
feedback.vi: Hạt gạo nhỏ quá, không bằng một phần tư quả bóng.
label.en: a grain of rice
label.vi: một hạt gạo
image.brief: [hình vẽ] Giấy cắt style E (SK-102), vài hạt gạo trắng rời trên nền trơn như `q2_lime`; không bao bì, không chữ, không tay.
image.alt.en: A few grains of white rice
image.alt.vi: Vài hạt gạo trắng

### q3
id: fa78bfbc-b973-475a-90a1-fd51ec1a1bcc
format: single_choice
version: 1
dok: 2
prompt.en: Which picture shows Earth and the Moon to scale?
prompt.vi: Hình nào vẽ Trái Đất và Mặt Trăng đúng tỉ lệ?
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền vũ trụ chàm sẫm có vài chấm sao, không có vật nào (nền chung của bốn lựa chọn). Không chữ, không mũi tên.
image.alt.en: Dark space with a few stars
image.alt.vi: Vũ trụ tối có vài ngôi sao
hint.en: Check two things: the Moon's size, and the gap.
hint.vi: Em kiểm hai điều: cỡ Mặt Trăng, và khoảng cách.
explanation_correct.en: Yes. The Moon is a quarter of Earth's width. Thirty Earths fit in the gap, so it is far away.
explanation_correct.vi: Đúng rồi. Mặt Trăng rộng một phần tư Trái Đất. Khoảng cách xếp vừa ba mươi Trái Đất, nên nó ở xa.
explanation_wrong.en: The Moon is a quarter of Earth's width. Thirty Earths fit in the gap. So the answer is a small Moon, far away.
explanation_wrong.vi: Mặt Trăng rộng một phần tư Trái Đất, và khoảng cách xếp vừa ba mươi Trái Đất. Nên đáp án là Mặt Trăng nhỏ, ở xa.
> DOK 2: ghép hai số của đoạn hai và ba (một phần tư, ba mươi Trái Đất) để đánh giá hình. Bốn lựa chọn cùng nền câu hỏi, cùng cỡ Trái Đất, khung năm trên hai nằm ngang; chỉ khác cỡ Mặt Trăng và khoảng cách (luật khung 8).

#### option q3_true
correct: true
label.en: A small Moon, far away
label.vi: Mặt Trăng nhỏ, ở xa
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng nền `q3`: Trái Đất (bộ mảnh chung) nhỏ ở mép trái, Mặt Trăng xám bạc rộng một phần tư Trái Đất ở mép phải, khoảng cách bằng khoảng ba mươi lần bề rộng Trái Đất (đúng tỉ lệ). Không chữ, không mũi tên.
image.alt.en: A tiny Moon far from Earth
image.alt.vi: Mặt Trăng bé xíu ở xa Trái Đất

#### option q3_close
correct: false
feedback.en: The Moon is the right size here, but far too close.
feedback.vi: Ở hình này Mặt Trăng đúng cỡ, nhưng ở gần quá.
label.en: A small Moon, close by
label.vi: Mặt Trăng nhỏ, ở gần
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng nền, cùng cỡ Trái Đất ở mép trái: Mặt Trăng rộng một phần tư Trái Đất, nằm sát ngay bên phải Trái Đất. Không chữ, không mũi tên.
image.alt.en: A tiny Moon right next to Earth
image.alt.vi: Mặt Trăng bé xíu sát cạnh Trái Đất

#### option q3_big_far
correct: false
feedback.en: The gap looks right, but this Moon is too big.
feedback.vi: Khoảng cách trông đúng, nhưng Mặt Trăng này to quá.
label.en: A big Moon, far away
label.vi: Mặt Trăng to, ở xa
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng nền, cùng cỡ Trái Đất ở mép trái: Mặt Trăng rộng bằng ba phần tư Trái Đất ở mép phải, cùng khoảng cách như `q3_true`. Không chữ, không mũi tên.
image.alt.en: A large Moon far from Earth
image.alt.vi: Mặt Trăng lớn ở xa Trái Đất

#### option q3_same
correct: false
feedback.en: The Moon's diameter is only about a quarter of Earth's.
feedback.vi: Đường kính Mặt Trăng chỉ chừng một phần tư Trái Đất.
label.en: A Moon as big as Earth
label.vi: Mặt Trăng to bằng Trái Đất
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng nền, cùng cỡ Trái Đất ở mép trái: Mặt Trăng to bằng Trái Đất, ở giữa khung. Không chữ, không mũi tên.
image.alt.en: A Moon as large as Earth
image.alt.vi: Mặt Trăng lớn bằng Trái Đất

### q4
id: 5b137575-1aff-456a-9dae-85b17a56cd54
format: single_choice
version: 1
dok: 2
prompt.en: Mai draws Earth as a coin, two centimetres wide. How big must her Sun be?
prompt.vi: Mai vẽ Trái Đất bằng một đồng xu rộng hai xăng-ti-mét. Mặt Trời của bạn ấy phải to cỡ nào?
image.brief: [hình vẽ] Giấy cắt style E (SK-102), một đồng xu tròn trơn (không chữ, không số, không hình) nằm trên một tờ giấy trắng trên bàn gỗ. Không tay, không bút có chữ, không mũi tên.
image.alt.en: A coin on a sheet of paper
image.alt.vi: Một đồng xu trên tờ giấy
hint.en: Imagine one hundred and nine coins in a row.
hint.vi: Em tưởng tượng một trăm lẻ chín đồng xu xếp thành hàng.
explanation_correct.en: Yes. A row of one hundred and nine coins is about two metres long. So her Sun is taller than a door.
explanation_correct.vi: Đúng rồi. Một hàng một trăm lẻ chín đồng xu dài chừng hai mét, nên Mặt Trời của bạn ấy cao hơn cánh cửa.
explanation_wrong.en: The Sun is as wide as a row of Earths. With coins, that row is about two metres, taller than a door.
explanation_wrong.vi: Mặt Trời rộng bằng một hàng Trái Đất. Với đồng xu, hàng đó dài chừng hai mét, cao hơn cánh cửa.
> DOK 2: áp "một trăm lẻ chín lần" vào một cỡ mới và ước lượng bằng vật quen. [CẦN KIỂM] Hai xăng-ti-mét nhân một trăm lẻ chín là khoảng hai phẩy mười tám mét; cửa ra vào thường cao khoảng hai mét.
> Bốn hình cùng một vòng tròn giấy vàng hoè làm "Mặt Trời", đặt cạnh một vật quen để so cỡ.

#### option q4_door
correct: true
label.en: Taller than a door
label.vi: Cao hơn cả cánh cửa
image.brief: [hình vẽ] Giấy cắt style E (SK-102), một vòng tròn giấy vàng hoè dựng đứng cạnh một cánh cửa gỗ trong nhà, vòng tròn cao hơn đỉnh cửa một chút. Không người, không chữ, không số, không mũi tên.
image.alt.en: A yellow circle taller than a door
image.alt.vi: Vòng tròn vàng cao hơn cánh cửa

#### option q4_plate
correct: false
feedback.en: A plate is about ten coins wide. The Sun needs about one hundred and nine.
feedback.vi: Cái đĩa chỉ rộng chừng mười đồng xu. Mặt Trời cần chừng một trăm lẻ chín.
label.en: As wide as a plate
label.vi: Rộng bằng cái đĩa
image.brief: [hình vẽ] Giấy cắt style E (SK-102), một vòng tròn giấy vàng hoè đặt cạnh một cái đĩa ăn tròn trên bàn, hai vật rộng bằng nhau. Không người, không chữ, không số, không mũi tên.
image.alt.en: A yellow circle as wide as a plate
image.alt.vi: Vòng tròn vàng rộng bằng cái đĩa

#### option q4_coin
correct: false
feedback.en: The Sun is much bigger than Earth, so it cannot match the coin.
feedback.vi: Mặt Trời to hơn Trái Đất rất nhiều, nên không thể bằng đồng xu.
label.en: The same size as the coin
label.vi: To bằng đồng xu
image.brief: [hình vẽ] Giấy cắt style E (SK-102), một vòng tròn giấy vàng hoè nhỏ bằng đồng xu nằm cạnh đồng xu trên tờ giấy. Không người, không chữ, không số, không mũi tên.
image.alt.en: A yellow circle the size of a coin
image.alt.vi: Vòng tròn vàng nhỏ bằng đồng xu

#### option q4_field
correct: false
feedback.en: A football field is far too big. Try lining up the coins instead.
feedback.vi: Sân bóng to quá. Em thử xếp hàng các đồng xu xem.
label.en: As big as a football field
label.vi: To bằng sân bóng đá
image.brief: [hình vẽ] Giấy cắt style E (SK-102), một vòng tròn giấy vàng hoè khổng lồ phủ kín gần hết một sân bóng nhìn từ trên cao. Không người, không chữ, không số, không mũi tên.
image.alt.en: A yellow circle filling a football field
image.alt.vi: Vòng tròn vàng phủ kín sân bóng

### q5
id: 02f5f629-a37a-4e7c-873c-90cb803f318b
format: single_choice
version: 1
dok: 3
prompt.en: To make a true scale model, what must you do to everything?
prompt.vi: Để làm một mô hình tỉ lệ đúng, em phải làm gì với mọi thứ?
image.brief: Dùng lại hình `read_p2`.
image.alt.en: A ball, a tiny seed and a grain of salt
image.alt.vi: Một quả bóng, một hạt nhỏ xíu và một hạt muối
hint.en: Think about what made the seed, the salt and the football a fair model.
hint.vi: Em nghĩ xem điều gì làm hạt nhỏ, hạt muối và quả bóng thành một mô hình đúng.
explanation_correct.en: Yes. The seed, the salt and the football all shrank by the same amount. So sizes and gaps stay true.
explanation_correct.vi: Đúng rồi. Hạt nhỏ, hạt muối và quả bóng đều thu nhỏ cùng một mức, nên cỡ và khoảng cách vẫn đúng.
explanation_wrong.en: Shrink everything by the same amount. So each thing stays the right size next to the others.
explanation_wrong.vi: Hãy thu nhỏ mọi thứ cùng một mức, để mỗi vật vẫn đúng cỡ khi đặt cạnh các vật khác.
> DOK 3: "điều gì phải giữ nguyên" (syllabus-progression mục 7) ở kỹ năng dùng mô hình (mục 9, Scientist). Mỗi `feedback` nói hệ quả của cách làm sai, không nói đáp án. Hình câu hỏi ẩn; `alt` tả vật, không tả cách làm.

#### option q5_same_amount
correct: true
label.en: Shrink it all by the same amount
label.vi: Thu nhỏ tất cả đi cùng một mức
image.brief: [hình vẽ] Giấy cắt style E (SK-102), hai hàng trên dưới: hàng trên một quả bóng vàng, một chấm xanh, một chấm xám đặt cách nhau; hàng dưới cùng ba vật ấy nhỏ đi một nửa, khoảng cách cũng ngắn đi một nửa. Không chữ, không số, không mũi tên.
image.alt.en: The same three things, all shrunk by half
image.alt.vi: Cùng ba vật, tất cả nhỏ đi một nửa

#### option q5_same_size
correct: false
feedback.en: Then the Moon would be as big as the Sun, which is untrue.
feedback.vi: Khi đó Mặt Trăng to bằng Mặt Trời, mà điều đó không đúng.
label.en: Make everything the same size
label.vi: Làm mọi thứ to bằng nhau
image.brief: [hình vẽ] Giấy cắt style E (SK-102), ba vòng tròn bằng nhau xếp hàng: một vàng, một xanh, một xám. Không chữ, không số, không mũi tên.
image.alt.en: Three circles, all the same size
image.alt.vi: Ba vòng tròn to bằng nhau

#### option q5_short_gaps
correct: false
feedback.en: Short gaps make a crowded picture, like most books.
feedback.vi: Khoảng cách ngắn làm hình bị chen chúc, như phần lớn sách.
label.en: Shrink the sizes, but keep gaps short
label.vi: Thu nhỏ vật, nhưng để khoảng cách ngắn
image.brief: [hình vẽ] Giấy cắt style E (SK-102), một quả bóng vàng, một chấm xanh, một chấm xám nằm sát nhau ở giữa khung, phần còn lại trống. Không chữ, không số, không mũi tên.
image.alt.en: A ball and two dots squeezed close together
image.alt.vi: Quả bóng và hai chấm nhỏ nằm sát nhau

#### option q5_big_sun
correct: false
feedback.en: Then the Sun would be the wrong size next to Earth.
feedback.vi: Khi đó Mặt Trời sẽ sai cỡ so với Trái Đất.
label.en: Keep the Sun big, and shrink the rest
label.vi: Giữ Mặt Trời to, thu nhỏ phần còn lại
image.brief: [hình vẽ] Giấy cắt style E (SK-102), một cung vàng hoè rất lớn tràn khỏi mép trái khung, bên phải hai chấm li ti xanh và xám. Không chữ, không số, không mũi tên.
image.alt.en: A giant yellow curve and two tiny dots
image.alt.vi: Một cung vàng khổng lồ và hai chấm li ti

### q6
id: d5b28e6b-97ab-41d9-9c56-ba4ceaae6a78
format: true_false
version: 1
dok: 3
misconception: planets_close_together
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: The planets are close together, just like in my book.
statement.vi: Các hành tinh ở gần nhau, y như trong sách của tớ.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [hình vẽ] Giấy cắt style E (SK-102), kiểu hình trong sách: nền chàm, Mặt Trời vàng hoè to ở mép trái, tám hành tinh tròn to, đủ màu, xếp sát nhau thành một hàng ngang. Vẽ khác khung trái của `read_p5` (thứ tự cỡ khác, hành tinh xếp hơi vồng lên). Không chữ, không số, không mũi tên.
image.alt.en: A picture with the Sun and planets close together
image.alt.vi: Hình Mặt Trời và các hành tinh nằm sát nhau
hint.en: Think about how far away the football had to go.
hint.vi: Em nghĩ xem quả bóng đá đã phải đặt xa tới đâu.
explanation_correct.en: The planets are very far apart. A book squeezes them together so they fit on one page.
explanation_correct.vi: Các hành tinh ở rất xa nhau. Sách ép chúng lại gần để vừa một trang giấy.
explanation_wrong.en: A page is small, so books squeeze the planets together. Really, they are very far apart.
explanation_wrong.vi: Trang giấy nhỏ, nên sách ép các hành tinh lại gần. Thật ra chúng ở rất xa nhau.
feedback_true.en: In a true model, the Sun sits a whole pool away. So there is lots of empty space.
feedback_true.vi: Trong mô hình đúng, Mặt Trời cách cả một bể bơi, nên có rất nhiều khoảng trống.
> DOK 3: bắt lỗi một lời nói dựa trên bằng chứng sai (hình trong sách). `explanation_correct` đứng một mình được (thẻ ôn).

## Câu hỏi mở

> Câu "Vì sao…" (DOK 3), nối ý chính một (cỡ) và hai (khoảng cách) thành lời giải thích cho ý chính ba (hình không đúng tỉ lệ). Hai gợi ý trỏ hai nhánh: cỡ Trái Đất, chỗ đặt Mặt Trời.

### open
id: 27cefe13-967a-4320-9ead-c1abb639192d
type: open_response
version: 1
dok: 3
prompt.en: Why is it hard to draw the Sun and Earth to scale on one page?
prompt.vi: Vì sao khó vẽ Mặt Trời và Trái Đất đúng tỉ lệ trên một trang giấy?
image.brief: [hình vẽ] Giấy cắt style E (SK-102), một tờ giấy trắng trên bàn gỗ: một vòng tròn vàng hoè to tràn ra ngoài mép trái tờ giấy, một chấm xanh li ti gần mép phải. Không chữ, không bút có chữ, không mũi tên, không dấu hỏi.
image.alt.en: A yellow circle too big for its page
image.alt.vi: Vòng tròn vàng to quá khổ tờ giấy
hints.1.en: Think about how small Earth would have to be.
hints.1.vi: Em nghĩ xem Trái Đất sẽ phải nhỏ cỡ nào.
hints.2.en: Think about where the Sun would have to sit.
hints.2.vi: Em nghĩ xem Mặt Trời sẽ phải nằm ở đâu.
sample.en: If Earth is a tiny dot, the Sun must be a big circle. It must also sit very far away. The page would need to be many metres long.
sample.vi: Nếu Trái Đất là một chấm nhỏ, Mặt Trời phải là một vòng tròn to. Nó còn phải nằm ở rất xa. Trang giấy sẽ phải dài nhiều mét.
> Câu hỏi mười bốn từ; câu mẫu hai mươi chín từ. [CẦN KIỂM] Trái Đất một mi-li-mét thì Mặt Trời khoảng mười một xăng-ti-mét, đặt cách khoảng mười một phẩy bảy mét (phép tính từ số NASA ở đoạn hai, bốn).

#### point open_tiny_earth
text.en: Earth would be a tiny dot
text.vi: Trái Đất chỉ là một chấm nhỏ

#### point open_far_sun
text.en: The Sun sits very far away
text.vi: Mặt Trời nằm ở rất xa

#### point open_long_page
text.en: The page would be metres long
text.vi: Trang giấy dài nhiều mét

## Từ vựng

> Ba từ core (scale model, diameter, distance; Scientist ba tới năm) và một từ thêm (squeeze, SK-133). Cả bốn in đậm một lần ở phần Đọc. Không đưa "astronaut" vào Từ vựng vì ảnh nhà du hành là người làm chủ thể (luật khung 9).

### scale_model
id: 86ddb864-8854-4ee2-9cd3-b2fb744d4b6d
tier: core
term.en: scale model
term.vi: mô hình tỉ lệ
example.en: In our scale model, Earth is a tiny seed.
example.vi: Trong mô hình tỉ lệ của ta, Trái Đất là một hạt nhỏ xíu.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: A ball, a tiny seed and a grain of salt
image.alt.vi: Một quả bóng, một hạt nhỏ xíu và một hạt muối

### diameter
id: 61f98730-9397-4aa3-9d7f-9039becc3e64
tier: core
term.en: diameter
term.vi: đường kính
example.en: The Moon's diameter is about a quarter of Earth's.
example.vi: Đường kính Mặt Trăng chừng một phần tư đường kính Trái Đất.
image.brief: Dùng lại hình `q1_diameter`.
image.alt.en: A ball with a strip straight across its middle
image.alt.vi: Quả bóng có một dải thẳng ngang qua chính giữa

### distance
id: e317c9da-68ba-4891-beed-ada2cf681a8c
tier: core
term.en: distance
term.vi: khoảng cách
example.en: The distance to the Moon is about thirty Earths.
example.vi: Khoảng cách tới Mặt Trăng bằng chừng ba mươi Trái Đất.
image.brief: Dùng lại hình `q1_distance`.
image.alt.en: Two balls far apart on a long floor
image.alt.vi: Hai quả bóng cách xa nhau trên sàn dài
> Dạng in đậm ở đoạn ba là "distance" (số ít, như từ vựng).

### squeeze
id: bd938b91-eff2-4011-9708-a9662d03fbde
tier: extra
term.en: squeeze
term.vi: ép lại
example.en: Pictures squeeze the planets close together.
example.vi: Hình vẽ ép các hành tinh lại gần nhau.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: A crowded picture of planets, and a nearly empty one
image.alt.vi: Một hình các hành tinh chen chúc, và một hình gần như trống
> SK-133: từ thường (không tính K14), tier extra, thay `kilometre` (id `af5f9337-edf6-46b6-9a6d-aa9c60c446ba`, bỏ vì không còn trong lời đọc). `read_p5` hai chỗ (đoạn năm, thẻ từ).

## Thưởng

### earthrise
id: 558d71ca-c434-4e36-848d-b6a2a67e97b5
set: solar_system
rarity: common
name.en: Earthrise
name.vi: Trái Đất mọc
tag.en: Earth seen from the Moon
tag.vi: Trái Đất nhìn từ Mặt Trăng
fact.en: From the Moon, Earth looks about four times wider than the Moon looks from here.
fact.vi: Nhìn từ Mặt Trăng, Trái Đất trông rộng gấp chừng bốn lần Mặt Trăng mà ta thấy từ đây.
image.brief: [ảnh] Ảnh "Earthrise": Trái Đất nhô lên trên chân trời xám của Mặt Trăng, nền vũ trụ đen (ảnh NASA, phạm vi công cộng; ví dụ ảnh Apollo 8 năm một nghìn chín trăm sáu mươi tám hoặc ảnh tàu LRO). Đọc dòng credit ở trang gốc. Phóng to kiểm **không thấy vùng Đông Nam Á** (luật bản đồ, quả địa cầu); thấy thì chọn ảnh Earthrise khác. Không chữ, không logo, không khung số liệu. Từ khoá tìm ảnh (EN): Earthrise Apollo 8 NASA
image.alt.en: Earth rising over the grey edge of the Moon
image.alt.vi: Trái Đất nhô lên trên mép xám của Mặt Trăng
> [CẦN KIỂM] Đường kính Trái Đất gấp khoảng ba phẩy bảy lần Mặt Trăng, nên từ Mặt Trăng, Trái Đất trông rộng gấp khoảng ba phẩy bảy lần Mặt Trăng nhìn từ Trái Đất (cùng khoảng cách). Nguồn: NASA, "Moon Fact Sheet" (như trên); NASA, "Earthrise", https://www.nasa.gov/image-article/apollo-8-earthrise/ (chưa mở).

## Ghi chú cho hoạ sĩ

- **Ngoại lệ Trái Đất từ vũ trụ:** `read_p3`, bốn lựa chọn q3, `q1_orbit` (mượn bài 5), `q1_axis` (mượn bài 4) vẽ Trái Đất theo bộ mảnh chung của Discoverer #7. Các hình "mô hình" (quả bóng vàng, chấm xanh, chấm xám) không vẽ Trái Đất thật, chỉ là chấm màu.
- **Giấy cắt style E, không mũi tên, không chữ, không số** ở mọi hình vẽ; thước kẻ không vạch số; quả bóng không đường may có chữ, không logo.
- **Cặp, chuỗi so sánh (luật khung 8):** ba hình Dừng lại nghĩ cùng quả bóng vàng, cùng chấm xanh; `read_think_pool` và `read_p4` cùng bể bơi (khác góc nhìn: một nhìn nghiêng, một nhìn dọc từ trên cao); bốn lựa chọn q3 cùng nền, cùng cỡ Trái Đất; bốn lựa chọn q4 cùng vòng tròn vàng; ba hình Dự đoán cùng sân, cùng góc nhìn; bước một, ba, năm cùng khoảng sân.
- **`read_p3` đúng tỉ lệ:** Mặt Trăng rộng khoảng một phần tư Trái Đất, khoảng cách khoảng ba mươi lần bề rộng Trái Đất; Trái Đất sẽ nhỏ (khoảng một phần ba mươi hai bề ngang khung). Mọi vật trong vùng an toàn giữa. Lựa chọn `q3_true` cũng đúng tỉ lệ như vậy.
- **Thí nghiệm:** không vẽ tay, không vẽ người; dấu chân giấy kem thay cho người đi. Icon đồ dùng (`ball`, `seeds`, `salt`, `ruler`) lấy từ thư viện icon chung.
- **Ảnh chụp:** mới `read_p1` (trăng mọc lúc chạng vạng), `arrange_cloud` (mây), hình câu q2 (quả bóng đá trên cỏ), `earthrise`. Bốn lựa chọn q2 (chanh, dưa hấu, nho, gạo) chuyển sang hình vẽ giấy cắt cùng nền (designer 02/12 lượt 6). Mượn từ Discoverer *Hệ Mặt Trời*: `explore_size` (w1), `tray_jupiter`, `q1_moon`, `explore_far_suns`, `explore_star` (thẻ Chơi); bài 4: `read_p1` (w2). Ảnh mượn xét lại như ảnh mới (luật khung 11).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; lượt Khởi động cộng Quiz mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p2` | đoạn hai, hình câu q5 (ẩn), từ `scale_model` | 3 |
| `read_p4` | đoạn bốn, hình câu q1 (SK-133: thẻ từ `kilometre` đã gỡ) | 2 |
| `read_p5` | đoạn năm, thẻ từ `squeeze` (SK-133) | 2 |
| `q1_diameter` | thẻ từ q1, từ `diameter` | 2 |
| `q1_distance` | thẻ từ q1, từ `distance` | 2 |
| `exp_pred_*` | Dự đoán, Quan sát (cùng key đuôi) | 2 mỗi ảnh |
| còn lại | một chỗ | 1 |

- Trong lượt Khởi động cộng Quiz, ảnh hiện: `explore_size` (w1), `read_p1` bài 4 (w2), bốn lựa chọn w3 (mượn bài 5, thêm 02/12), `read_p4` (hình câu q1), bốn thẻ q1, bốn lựa chọn q2, bốn lựa chọn q3, bốn lựa chọn q4, bốn lựa chọn q5, hình câu q6. Không ảnh nào hiện hai lần; không ảnh nào vừa là lựa chọn vừa là thẻ từ. Thẻ Chơi dùng ảnh mượn, không trùng ảnh nào của lượt.
- **Số hình cần làm:** ảnh thật mới 4 (`read_p1`, `arrange_cloud`, hình câu q2, `earthrise`); hình vẽ giấy cắt mới 37 (đoạn hai tới năm 4, Dừng lại nghĩ 3, Dự đoán 3, bước 5, thẻ q1 2, lựa chọn q2 4, hình câu q3 1, lựa chọn q3 4, hình câu q4 1, lựa chọn q4 4, lựa chọn q5 4, `q6` 1, câu hỏi mở 1); mượn 9.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` ×2 + `single_choice` w3 (cả ba `recall_from.kind: lesson`; w3 thêm 02/12, `id` trống, chạy `ids`). Đọc: `read_passage` (`read`, năm đoạn, `stop.after: 3`, ba `think`, một `fact` ở đoạn năm, bốn từ in đậm, trong đó `**scale model**{scale_model}`), `word_list` (ba từ core + `squeeze` extra; SK-133 bỏ `kilometre`, thêm `squeeze` với `id:` trống). Chơi: `arrange_board` `axis` (năm ô, `fixed: arrange_s1`, bốn thẻ bé đặt, có `axis.low`, `axis.high`). Thí nghiệm: `home_experiment` (bốn đồ dùng trong thư viện, ba Dự đoán, năm bước, `adult.*` ở bước ba, ba Quan sát). Quiz: `fill_blank_bank`, `single_choice` ×4, `true_false` lời Na. DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `earthrise`.
- **Tham chiếu:** `misconception: planets_close_together` (q6) → `_topic.md`. `recall_from.lesson`: `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat`, `he-mat-troi-va-trong-luc/vi-sao-co-mua`. Ảnh mượn trỏ sang bài 5 (`q1_orbit` ở `he-mat-troi-va-trong-luc/mat-trang-va-thuy-trieu`): bài 5 soạn cùng lượt; nếu `images` cần bài gốc có `id` trước thì chạy `ids` bài 5 trước bài 6.
- **Luật an toàn:** nhãn đồ dùng và chữ bước không có chữ trong danh sách cấm (`banned`) của `rules.json`; "salt", "seeds" là đồ bếp. Không có `scissors`.
- **Màn Chơi, ví dụ để kiểm:** ô một có sẵn "Clouds". Bản đặt sai cho lần kiểm tra một: đổi chỗ `arrange_sun` và `arrange_jupiter` → hai thẻ đó về kho, ô hai, năm khoá; bé bấm loa ở `arrange_jupiter` nghe "Jupiter is about five times farther from the Sun than Earth." Lần hai đặt đúng → `messages.done`.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 39 · 45 · 42 · 34 · 39 = 199 (SK-133); câu Dừng lại nghĩ 13; lựa chọn tối đa 6 từ; `fact` hai câu, chín và chín từ; mục tiêu thí nghiệm 11; bước dài nhất 19 (gồm `adult`); giải thích 35; câu hỏi mở 14; câu mẫu 29; ý dài nhất 6. Câu EN dài nhất 15 từ (lời Na không tính; `feedback` của `q2_watermelon` hai câu, mười và bảy từ).
- **Giọng đọc:** VI không chữ số, không ký hiệu. Nghe thử VI "một trăm lẻ chín", "mi-li-mét", "xăng-ti-mét", "ki-lô-mét", "hai mươi tư mét", "một trăm năm mươi triệu". EN nghe thử "diameter", "millimetres", "kilometres", "twenty-four", "Earthrise".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** scale model, shrink, diameter, millimetres, centimetres, kilometres, distance, astronauts, neighbour, quarter, million, squeeze, nonstop, motorway, mustard seed, lime, grape, watermelon, Earthrise.
