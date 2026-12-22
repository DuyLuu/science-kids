---
id: 6004d266-4ffc-46a1-a953-f5192502d03e
topic: cac-vi-sao-va-vu-tru
slug: sao-co-nhieu-mau
order: 2
stage: core
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: spectrum
---

## Tiêu đề
en: Stars come in many colours
vi: Sao có nhiều màu
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json`.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-103, ngày 03/12/2026. Mọi dòng `id:` để trống; dev chạy `ids`.
> SK-130 (07/12): viết lại theo K1–K16, nháp AI, chưa người duyệt.

## Mục tiêu
en: I can explain what a star's colour tells us about it.
vi: Em giải thích được màu của một ngôi sao cho ta biết điều gì về nó.
> G1–G5: bài nói về mọi ngôi sao; tên sao (Betelgeuse, Rigel, Sirius) chỉ là ví dụ trong phần Đọc và Quiz, không lên tên bài, Mục tiêu, ý chính. Các sao này thấy được từ cả hai nửa Trái Đất.
> Không dạy: quang phổ, cầu vồng (Discoverer #12, SK-096), độ Kelvin, cấp sao, năm ánh sáng (bài 6). Không bảo bé nhìn Mặt Trời để xem màu (`_topic.md` mục An toàn); màu Mặt Trời nói bằng ảnh chụp từ vũ trụ và bằng chữ.

## Ý chính
1.en: Some stars glow red, orange or blue, not just white.
1.vi: Có sao sáng màu đỏ, cam hay xanh lam, không chỉ màu trắng.
2.en: A star's colour shows how hot it is.
2.vi: Màu của ngôi sao cho biết nó nóng cỡ nào.
3.en: How bright a star looks depends on its light and its distance.
3.vi: Ngôi sao trông sáng cỡ nào phụ thuộc vào ánh sáng nó toả ra và khoảng cách.
> Từ cụ thể tới trừu tượng: màu thấy bằng mắt → màu nói độ nóng → độ sáng ta thấy không chỉ do sao, còn do khoảng cách. Câu EN mười · tám · mười hai từ; không thuật ngữ mới trong cả ba ý (bản cũ: 14 · 13 · 13 từ, có "temperature", "brightness").
> K1–K16 (SK-130, 07/12): bậc viết lại chữ (trượt bốn tiêu chí nặng K1, K3, K4, K5); trước trượt 10/16 (K1 K3 K4 K5 K6 K9 K12 K13 K15 K16) → sau 0/16; K14 = 3 (brightness, red dwarf, lava; `surface`, `temperature` đã học theo báo cáo SK-128; đếm tay trước lô 3, máy trước lô 3). Bỏ "supergiant" khỏi nhãn thẻ thưởng (K14).
> Ghép ý chính với câu đầu đoạn (đếm tay theo luật 6.2, máy kiểm bằng `validate --key-points`): ý một ↔ đoạn một "On a clear night, most stars look white." (star, white: 2; câu đầu các đoạn khác chỉ chung "star": 1); ý hai ↔ đoạn ba "So what can a star's colour show?" (star, colour, show: 3; đoạn một chỉ star); ý ba ↔ đoạn năm "A street lamp's light looks dimmer from a distance." (light, distance, look: 3; đoạn một: star, look: 2). Đoạn hai (dung nham) và bốn (cỡ sao) không ghép ý chính. Ý chính soạn sau câu đầu đoạn.

## Khởi động

> Hai câu, khác dạng, đều ôn bài 1 (bài liền trước): w1 `true_false` (sao sáng vì rất nóng bên trong), w2 `single_choice` (sao như Mặt Trời hết nhiên liệu thì thế nào). DOK một. w1 đáp án Đúng.
> SK-130: bài 1 bỏ "phản ứng tổng hợp" và "sao lùn trắng" nên hai câu viết lại theo chữ mới của bài 1 (đoạn ba, đoạn bốn). w1 cùng nghĩa, `version` giữ; w2 đổi lựa chọn nên `version` 1 → 2.

### w1
id: 04ed6000-2cee-45be-b2e0-e704e6b47c33
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di
prompt.en: A star shines because it is very hot inside.
prompt.vi: Ngôi sao sáng vì bên trong nó rất nóng.
image.brief: Dùng lại hình `read_p3` ở bài `cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di`. Từ khoá tìm ảnh (EN): Sun SDO 304 angstrom full disk
image.alt.en: The Sun glowing orange-red, seen from space
image.alt.vi: Mặt Trời rực đỏ cam nhìn từ vũ trụ
answer: true
hint.en: Remember why lava shines in the dark.
hint.vi: Em nhớ lại vì sao dung nham sáng trong bóng tối.
explanation_correct.en: Yes. A star is very hot inside, like lava, so it shines.
explanation_correct.vi: Đúng rồi. Bên trong ngôi sao rất nóng, giống dung nham, nên nó sáng.
explanation_wrong.en: It is true. A star is very hot inside, so it makes its own light.
explanation_wrong.vi: Câu này đúng. Bên trong ngôi sao rất nóng, nên nó tự tạo ra ánh sáng.
feedback_false.en: A star makes its own light. It does not just reflect light.
feedback_false.vi: Ngôi sao tự tạo ra ánh sáng. Nó không chỉ phản chiếu ánh sáng.

### w2
id: 387e9418-f514-4ed6-979a-87f16ee71e76
format: single_choice
version: 2
dok: 1
recall_from.kind: lesson
recall_from.lesson: cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di
prompt.en: What happens when a star like the Sun runs low on fuel?
prompt.vi: Chuyện gì xảy ra khi một ngôi sao như Mặt Trời sắp hết nhiên liệu?
image.brief: Dùng lại hình `read_p1` ở bài `cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di`. Từ khoá tìm ảnh (EN): starry night sky rocky mountains
image.alt.en: A sky full of stars above dark mountains
image.alt.vi: Bầu trời đầy sao trên dãy núi tối
hint.en: Think back to the car and the star in the last lesson.
hint.vi: Em nhớ lại chiếc xe và ngôi sao ở bài trước.
explanation_correct.en: Yes. Its fuel runs low, so it grows very big and turns red.
explanation_correct.vi: Đúng rồi. Nhiên liệu sắp hết, nên nó to lên rất nhiều và ngả màu đỏ.
explanation_wrong.en: A star like the Sun does not stop. It grows big and turns red.
explanation_wrong.vi: Ngôi sao như Mặt Trời không dừng lại. Nó to lên và ngả màu đỏ.
> Hai lựa chọn (`w2_giant`, `w2_supernova`) dùng lại hình `arrange_giant`, `q4_supernova` của bài 1; hai lựa chọn `w2_dark`, `w2_same` là hình vẽ 4:5 riêng (designer, 07/12), cùng cảnh với `read_think_out`, `read_think_same` của bài 1. Hình câu hỏi app ẩn. SK-130: thay `w2_dwarf` (sao lùn trắng, bỏ khỏi bài 1) và `w2_nebula` bằng hai ý bé có thể nghĩ thật ở bài 1 (sao tắt ngay, sao sáng mãi); đáp án vẫn là sao khổng lồ đỏ.

#### option w2_giant
correct: true
label.en: It grows big and turns red
label.vi: Nó to lên và ngả màu đỏ
image.brief: Dùng lại hình `arrange_giant` ở bài `cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di`.
image.alt.en: A huge red-orange star filling the space
image.alt.vi: Ngôi sao đỏ cam khổng lồ choán gần hết khung

#### option w2_dark
correct: false
feedback.en: A star does not stop like a car. It changes first.
feedback.vi: Ngôi sao không dừng lại như chiếc xe. Nó đổi khác trước đã.
label.en: It goes dark at once
label.vi: Nó tắt ngay lập tức
image.brief: [hình vẽ] Giấy cắt style E, 4:5, bản riêng của hình `read_think_out` ở bài `cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di`: vòng tròn giấy chàm tối, không sáng, trong cùng khung tròn nền chàm của ba lựa chọn còn lại; không chữ.
image.alt.en: A dark, unlit circle where a star was
image.alt.vi: Một vòng tròn tối ở chỗ ngôi sao từng sáng

#### option w2_supernova
correct: false
feedback.en: Only stars much bigger than the Sun explode as supernovas.
feedback.vi: Chỉ những ngôi sao lớn hơn Mặt Trời rất nhiều mới nổ thành siêu tân tinh.
label.en: It explodes as a supernova
label.vi: Nó nổ thành siêu tân tinh
image.brief: Dùng lại hình `q4_supernova` ở bài `cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di`, cắt riêng bản cho khung lựa chọn.
image.alt.en: A blinding flash with gas bursting outwards
image.alt.vi: Một chớp sáng chói, khí bắn tung ra mọi phía

#### option w2_same
correct: false
feedback.en: No star lives forever.
feedback.vi: Không ngôi sao nào sống mãi.
label.en: It shines the same forever
label.vi: Nó sáng mãi như cũ
image.brief: [hình vẽ] Giấy cắt style E, 4:5, bản riêng của hình `read_think_same` ở bài `cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di`: ngôi sao vàng nhạt có quầng, trong cùng khung tròn nền chàm của ba lựa chọn còn lại; không chữ.
image.alt.en: A yellow star shining just as before
image.alt.vi: Ngôi sao vàng vẫn sáng như trước

## Đọc

> Câu hỏi trục: What can a star's colour show, and what can it not? · Màu của ngôi sao cho ta biết gì, và không cho biết gì?
> Năm đoạn, một trăm tám mươi từ EN (đếm tay 07/12: hai mươi sáu, ba mươi, bốn mươi bảy, ba mươi tám, ba mươi chín), mỗi câu tối đa mười hai từ (không câu nào 13–15 từ). Ký tự EN (bỏ `**`, `{key}`, đếm tay, ±3): khoảng 160 · 183 · 253 · 186 · 227, dài nhất đoạn ba khoảng hai trăm năm mươi ba. VI khoảng 190 · 215 · 239 · 215 · 252, dài nhất đoạn năm khoảng hai trăm năm mươi hai. Dưới trần mới (EN ≈ ≤ 260, VI ≈ ≤ 260, SK-129). Máy đếm lại.
> Mạch kể: nhìn kỹ thì sao có màu (một) → vật rất nóng phát sáng, màu theo độ nóng, như dung nham (hai) → vậy màu sao cho biết gì? độ nóng bề mặt, đỏ nguội nhất, xanh lam nóng nhất (ba) → màu không cho biết cỡ: sao đỏ có thể nhỏ hoặc khổng lồ (bốn) → độ sáng ta thấy còn do khoảng cách như đèn đường; màu chỉ cho biết độ nóng (năm, trả lời câu hỏi trục).
> Từ nối: "So" (ba, năm), "But" (bốn, năm), "too" (bốn). Câu hỏi dẫn: đoạn ba "So what can a star's colour show?"; câu hỏi trong Dừng lại nghĩ giữ.
> Dừng lại nghĩ sau đoạn bốn: Rigel toả nhiều ánh sáng hơn Sirius, sao Sirius lại trông sáng hơn; đoạn năm trả lời. Không chấm (D6).
> Từ in đậm: lava (đoạn hai, từ thêm), surface, temperature (đoạn ba, sau lời tả), red dwarfs (đoạn bốn, sau lời tả), brightness (đoạn năm, sau lời tả).
> SK-130: bỏ các con số "ba nghìn độ", "mười nghìn độ" khỏi đoạn ba (K16; thay bằng "vẫn nóng hơn dung nham nhiều", cũng là so sánh K4); bỏ "Mặt Trời là ngôi sao cỡ vừa" khỏi đoạn bốn (không phục vụ câu q5); `fact` đoạn bốn giữ.
> Tên sao trong chữ VI: "Bê-tên-giơ" (Betelgeuse), "Ri-gen" (Rigel), "Thiên Lang" (Sirius, tên quen trong tiếng Việt). Dev nghe thử clip VI; đọc lạ thì báo để đổi cách viết.
> Hình: bốn ảnh thật (chòm Lạp Hộ, dung nham, cụm sao Hubble, sao Thiên Lang) và một sơ đồ giấy cắt (cỡ sao).

### read
id: f7680858-368a-4fcc-8a72-a2559a5884d4
type: read_passage
version: 1
stop.after: 4
stop.question.en: Rigel gives out far more light than Sirius. So why does Sirius look brighter?
stop.question.vi: Sao Ri-gen toả ra nhiều ánh sáng hơn sao Thiên Lang rất nhiều. Vậy sao Thiên Lang trông sáng hơn là vì sao?

#### paragraph read_p1
text.en: On a clear night, most stars look white. Look carefully. Some stars show colours. Betelgeuse glows orange-red. Rigel shines blue-white. So stars glow in many colours.
text.vi: Đêm trời quang, phần lớn các ngôi sao trông màu trắng. Nhìn kỹ nhé. Có sao hiện màu. Sao Bê-tên-giơ sáng màu đỏ cam. Sao Ri-gen sáng màu trắng xanh. Vậy các ngôi sao sáng nhiều màu.
image.brief: [ảnh] Vùng chòm Lạp Hộ (Orion) chụp phơi sáng có màu (Commons, Giuseppe Donatiello, CC0): sao Betelgeuse đỏ cam, sao Rigel trắng xanh, ba sao thắt lưng ở giữa, có tinh vân đỏ mờ quanh. Ảnh bị xoay: Betelgeuse ở dưới bên trái, Rigel ở trên bên phải; chữ đoạn một chỉ nói màu, không nói vị trí, nên vẫn khớp. Không người, không chữ, không nét nối chòm sao, không nhãn tên sao. Bài 3 không dùng lại ảnh này ở phần Đọc. Từ khoá tìm ảnh (EN): Orion constellation Betelgeuse Rigel colours
image.alt.en: Orion: one orange-red star, one blue-white star
image.alt.vi: Chòm Lạp Hộ, có một sao đỏ cam, một sao trắng xanh
> [CẦN KIỂM] Betelgeuse đỏ cam, Rigel trắng xanh, cả hai thuộc chòm Lạp Hộ, thấy bằng mắt thường. Nguồn (chưa mở): NASA Science, "Betelgeuse"; ESO, "Orion". Đoạn một nhắc Explorer *Bầu trời ngày và đêm* bài 5 (sao trông trắng, nhỏ) bằng câu đầu "most stars look white" (K1: điều bé tự thấy). Một ý: sao có màu, không chỉ trắng. Câu sự kiện mới / câu đỡ: 3 / 3. SK-130: bỏ "tiny white dots" và "really do" (câu ngắn hơn).

#### paragraph read_p2
text.en: Very hot things glow, like **lava**. Cooler lava glows dark red. Hotter lava glows orange, then yellow. Even hotter things glow white, then blue-white. A star's colour works the same way.
text.vi: Vật rất nóng thì phát sáng, như dung nham. Dung nham bớt nóng sáng màu đỏ sẫm. Dung nham nóng hơn sáng màu cam, rồi vàng. Vật còn nóng hơn nữa sáng màu trắng, rồi trắng xanh. Màu của ngôi sao cũng như vậy.
image.brief: [ảnh] Một ngón dung nham pahoehoe đang chảy chụp cận (Đài quan sát núi lửa Hawaii, USGS, phạm vi công cộng): lõi vàng cam rực, mép nguội hơn đỏ sẫm rồi đen; không người, không thiết bị, không chữ. Ảnh gốc nhỏ (tám trăm điểm ảnh ngang), chỉ dùng ở khung đọc 3:2 và từ `temperature`; thẻ từ vuông `q2_temperature` dùng ảnh `lava`. Từ khoá tìm ảnh (EN): pahoehoe lava toe USGS
image.alt.en: Lava glowing yellow-orange inside, dark red at edges
image.alt.vi: Dòng dung nham vàng cam ở giữa, đỏ sẫm ở mép
> [CẦN KIỂM] Vật nóng phát sáng đổi màu theo nhiệt độ: đỏ sẫm, cam, vàng, trắng, rồi trắng xanh khi rất nóng. Dung nham đỏ sẫm khoảng sáu trăm tới tám trăm độ C, vàng cam khoảng một nghìn một trăm độ C. Nguồn (chưa mở): USGS Volcano Hazards Program, "Lava" (Hawaiian Volcano Observatory); NASA Space Place, "Why Do Stars Have Different Colors?". Đây là nơi nêu nền cho ý sai `red_star_hottest` (đỏ là phần nguội hơn).
> Dùng dung nham thay kim loại nung hay bếp (G3, `_topic.md` mục An toàn). Alt chín từ (mười nếu máy tách "yellow-orange").
> K1: SK-130 vòng 2, cảnh báo `rubric_lead_sentence` (đoạn hai mở bằng từ in đậm): "lava" là vật trẻ đã gặp ở bài 1 và qua ảnh núi lửa, chỉ là từ thường `tier: extra`, không tính K14; câu đầu nói điều trẻ đã biết ("vật nóng thì sáng"), giữ. (SK-133 08/12: dời từ khối `read_p3` về đúng khối `read_p2` để máy nhận.)

#### paragraph read_p3
text.en: So what can a star's colour show? Red stars are the coolest. They are still much hotter than lava. Yellow-white stars like the Sun are hotter. Blue stars are the hottest of all. The colour shows how hot a star's **surface** is. We call this its **temperature**.
text.vi: Vậy màu của một ngôi sao cho ta biết điều gì? Sao đỏ nguội nhất. Dù vậy, chúng vẫn nóng hơn dung nham nhiều. Sao trắng vàng như Mặt Trời nóng hơn. Sao xanh lam nóng nhất. Màu cho biết bề mặt ngôi sao nóng cỡ nào. Ta gọi độ nóng ấy là nhiệt độ.
image.brief: [ảnh] Một cụm sao dày đặc chụp bằng kính thiên văn vũ trụ, thấy rõ sao nhiều màu xen nhau (đỏ cam, vàng, trắng, xanh lam) trên nền đen; ví dụ ảnh Hubble vùng lõi cụm sao Omega Centauri (NASA, ESA, phạm vi công cộng hoặc ESA/Hubble CC BY 4.0); không chữ, không thước. Từ khoá tìm ảnh (EN): Omega Centauri Hubble colourful stars
image.alt.en: Crowded stars of many colours: red, yellow, white and blue
image.alt.vi: Rất nhiều ngôi sao nhiều màu: đỏ, vàng, trắng và xanh lam
> [CẦN KIỂM] (1) Nhiệt độ bề mặt: sao đỏ khoảng hai nghìn năm trăm tới ba nghìn năm trăm độ C; Mặt Trời khoảng năm nghìn năm trăm độ C; sao xanh lam trên mười nghìn độ C. (2) Ánh sáng Mặt Trời gần như trắng; nhìn qua không khí, Mặt Trời trông vàng hơn. Nguồn (chưa mở): NASA Imagine the Universe, "Stars", https://imagine.gsfc.nasa.gov/science/objects/stars1.html ; NASA Science, "Sun: Facts"; NASA Space Place, "Why Do Stars Have Different Colors?". VI bỏ chữ "C" (độ C) để giọng đọc không đọc chữ cái; nghe thử "ba nghìn độ".
> Đoạn ba bác ý sai `red_star_hottest` bằng câu "Red stars are the coolest" (K4: "vẫn nóng hơn dung nham nhiều" nói rõ sao đỏ nguội nhất không có nghĩa là lạnh). Câu đầu là câu hỏi dẫn có sẵn "star, colour, show" của ý chính hai (K1, K5). "surface" và "temperature" đứng sau lời tả "how hot" (K3). Câu sự kiện mới / câu đỡ: 3 / 4. Một ý: màu cho biết độ nóng. SK-130: bỏ hai con số (K16), mỗi đoạn tối đa một số.
> Đoạn hai (dung nham): câu đầu "Very hot things glow, like lava." nhắc lại bài 1 (dung nham sáng vì nóng); câu sự kiện mới / câu đỡ: 3 / 2. Một ý: màu của vật nóng đổi theo độ nóng.

#### paragraph read_p4
text.en: Stars come in many sizes too. Some red stars are small and cool. We call them **red dwarfs**{red_dwarf}. Betelgeuse is red too. But it is a giant. If it took the Sun's place, it would reach past Mars!
text.vi: Các ngôi sao còn có nhiều cỡ. Có những sao đỏ nhỏ và nguội. Ta gọi chúng là sao lùn đỏ. Sao Bê-tên-giơ cũng màu đỏ. Nhưng nó là một sao khổng lồ. Nếu nó thế chỗ Mặt Trời, nó sẽ trùm ra quá cả Sao Hoả!
image.brief: [hình vẽ] Giấy cắt style E (SK-103), so cỡ sao, không đúng khoảng cách, nền vũ trụ chàm sẫm: một cung đỏ cam rất lớn chiếm cả mép trái, cao hơn khung (sao khổng lồ, chỉ thấy một phần đĩa); giữa khung một đĩa vàng nhạt cỡ vừa có quầng (Mặt Trời); bên phải một chấm đỏ nhỏ (sao lùn đỏ). Ba vật nằm trên cùng một đường ngang. Không mũi tên, không chữ, không số, không vẽ mặt. Từ khoá tìm ảnh (EN): star size comparison giant Sun red dwarf
image.alt.en: A giant star's edge, the Sun, a tiny red star
image.alt.vi: Mép một sao khổng lồ, Mặt Trời và một sao đỏ nhỏ xíu
fact.en: Most stars near the Sun are red dwarfs, too dim to see without a telescope!
fact.vi: Phần lớn các ngôi sao gần Mặt Trời là sao lùn đỏ, mờ quá nên không có kính thiên văn thì không thấy!
> [CẦN KIỂM] (1) Khoảng bảy mươi lăm phần trăm sao trong dải Ngân Hà là sao lùn đỏ; không sao lùn đỏ nào thấy được bằng mắt thường (`fact`). (2) Bán kính Betelgeuse khoảng bảy trăm tới một nghìn lần Mặt Trời: đặt vào chỗ Mặt Trời thì vượt quỹ đạo Sao Hoả. Nguồn (chưa mở): NASA Science, "Betelgeuse"; NASA Imagine the Universe, "Stars"; NASA Science, "Red Dwarfs". `fact` không trùng `fact` thẻ thưởng.
> SK-130: đoạn bốn gom một ý "màu không cho biết cỡ: có sao đỏ nhỏ, có sao đỏ khổng lồ" (nền cho q5 `q5_small`, K10). Bỏ "The most common stars" khỏi câu (đã có ở `fact`) và "The Sun is a middle-sized star". Tên "red dwarfs" đứng sau lời tả "small and cool" (K3). Câu sự kiện mới / câu đỡ: 3 / 3.

#### think read_think_closer
label.en: Sirius is much closer
label.vi: Sao Thiên Lang ở gần hơn nhiều
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung tròn nền chàm, nhìn từ một ngọn đồi nhỏ tối ở đáy khung: một ngôi sao trắng ở gần, to và sáng chói; một ngôi sao trắng xanh rất nhỏ ở tít xa phía sau. Không mũi tên, không chữ. Ba lựa chọn Dừng lại nghĩ cùng khung, cùng ngọn đồi, chỉ khác hai ngôi sao. Từ khoá tìm ảnh (EN): near bright star and far faint star
image.alt.en: A near white star and a far blue-white star
image.alt.vi: Một sao trắng ở gần, một sao trắng xanh ở xa

#### think read_think_hotter
label.en: Sirius is hotter
label.vi: Sao Thiên Lang nóng hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: hai ngôi sao cùng cỡ, cùng khoảng cách; sao bên trái xanh lam chói, sao bên phải vàng cam nhạt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): blue star and orange star
image.alt.en: A bright blue star beside a pale orange star
image.alt.vi: Một sao xanh lam chói bên một sao cam nhạt

#### think read_think_bigger
label.en: Sirius is bigger
label.vi: Sao Thiên Lang to hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: hai ngôi sao trắng cùng khoảng cách, một sao rất to, một sao nhỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): big and small white stars
image.alt.en: A huge white star beside a small one
image.alt.vi: Một sao trắng rất to bên một sao nhỏ
> Ba hình là kết quả của mỗi lý do, không chấm; đoạn năm trả lời. Câu hỏi mười bốn từ (hai câu, tám và sáu), lựa chọn dài nhất bốn từ.

#### paragraph read_p5
text.en: A street lamp's light looks dimmer from a distance. How bright a star looks is its **brightness**. Rigel gives out far more light than Sirius. But Sirius is much closer, so it looks brighter. So colour shows only heat.
text.vi: Ánh sáng đèn đường trông mờ hơn khi nhìn từ xa. Ngôi sao trông sáng cỡ nào, ta gọi đó là độ sáng. Sao Ri-gen toả ra nhiều ánh sáng hơn hẳn sao Thiên Lang. Nhưng sao Thiên Lang ở gần hơn, nên trông sáng hơn. Vậy màu chỉ cho biết độ nóng.
image.brief: [ảnh] Sao Thiên Lang (Sirius) trắng xanh rất sáng giữa một trường sao mờ (Commons, horizon_productions_sfl, CC0); **không có đường chân trời** (ảnh có chân trời hợp giấy phép đều mờ hoặc có Sao Kim sáng hơn). Không người, không đèn, không chữ, không nhãn tên sao. Khác ảnh `read_p1`. Từ khoá tìm ảnh (EN): Sirius brightest star night sky
image.alt.en: One very bright white star among faint stars
image.alt.vi: Một ngôi sao trắng rất sáng giữa nhiều sao mờ
> [CẦN KIỂM] (1) Sirius là sao sáng nhất trên bầu trời đêm (trừ Mặt Trời). (2) Rigel toả ra ánh sáng gấp hàng chục nghìn lần Mặt Trời, Sirius chỉ khoảng hai mươi lăm lần. (3) Sirius cách khoảng tám phẩy sáu năm ánh sáng, Rigel khoảng tám trăm sáu mươi năm ánh sáng. Nguồn (chưa mở): NASA Science, "Sirius"; ESA Hipparcos. Chữ cho trẻ không nói số và không nói "năm ánh sáng" (bài 6).
> [CẦN KIỂM] So sánh mới: đèn đường ở xa trông mờ hơn đèn ở gần dù cùng một loại đèn (độ sáng ta thấy giảm theo khoảng cách). Đúng ở điểm "xa thì trông mờ"; khác ở chỗ ánh sáng sao toả ra mọi hướng và loãng dần. Nguồn: NASA Space Place, "How Do We Measure the Brightness of Stars?" (chưa mở). Cảnh đèn đường đã có trong thẻ `q2_brightness` (Discoverer *Hệ Mặt Trời* bài 3).
> [CẦN KIỂM] So sánh mới: "Red stars … are still much hotter than lava" (đoạn ba): sao đỏ bề mặt khoảng hai nghìn năm trăm tới ba nghìn năm trăm độ C, dung nham nóng nhất khoảng một nghìn một trăm tới một nghìn hai trăm độ C. Nguồn: NASA Imagine the Universe, "Stars"; USGS, "Lava" (chưa mở). Câu cuối "So colour shows only heat" là điều đoạn bốn và năm đã cho thấy (không cho biết cỡ, khoảng cách).
> Câu đầu đoạn là cảnh quen có sẵn "light, distance, look" của ý chính ba (K1). Tên "brightness" đứng sau lời tả "how bright a star looks" (K3). Một ý: độ sáng ta thấy còn do khoảng cách. Câu sự kiện mới / câu đỡ: 3 / 2 (đèn đường, câu đặt tên). Câu cuối trả lời câu hỏi trục.

### new_words
id: 093404e6-731d-404f-a0eb-2953ee1c68bd
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: surface, temperature, red_dwarf, brightness

## Chơi

> Xếp trên trục `arrange_board` / `axis` (khớp `thinking_tool: spectrum`): năm ngôi sao từ nguội tới nóng (ý chính hai). Ô một đặt sẵn (sao đỏ), bé đặt bốn thẻ: cam → vàng → trắng → xanh lam. Chế độ `check_all`.
> Năm thẻ là giấy cắt style E cùng một nền (một kiểu hình, vuông một trên một): mỗi thẻ một đĩa sao **cùng cỡ**, chỉ khác màu, để bé so màu chứ không so cỡ (ý đoạn bốn: màu không nói cỡ). Không số đo: bậc 1 (`_topic.md` Lộ trình).

### arrange
id: eb405210-3031-40a5-a55e-ab1303ad2819
type: arrange_board
version: 1
layout: axis
prompt.en: Order these stars from the coolest to the hottest.
prompt.vi: Em xếp các ngôi sao này từ nguội nhất tới nóng nhất nhé.
fixed: arrange_s1
axis.low.en: Cooler
axis.low.vi: Nguội hơn
axis.high.en: Hotter
axis.high.vi: Nóng hơn
messages.start.en: The red star is the coolest. Think of lava as it heats up.
messages.start.vi: Sao đỏ nguội nhất. Em nghĩ tới dung nham khi nóng dần lên nhé.
messages.done.en: Yes! Red, orange, yellow, white, then blue: cooler to hotter.
messages.done.vi: Đúng rồi! Đỏ, cam, vàng, trắng, rồi xanh lam: từ nguội tới nóng.

#### slot arrange_s1
answer: arrange_red

#### slot arrange_s2
answer: arrange_orange

#### slot arrange_s3
answer: arrange_yellow

#### slot arrange_s4
answer: arrange_white

#### slot arrange_s5
answer: arrange_blue

#### card arrange_red
label.en: Red star
label.vi: Sao đỏ
image.brief: [hình vẽ] Giấy cắt style E (SK-103), thẻ vuông nền vũ trụ chàm sẫm: một đĩa sao đỏ cam có quầng đỏ nhạt ở giữa thẻ. Năm thẻ cùng nền, đĩa sao cùng cỡ, cùng chỗ, chỉ khác màu. Không mũi tên, không chữ, không vẽ mặt. Từ khoá tìm ảnh (EN): red star illustration
image.alt.en: A red star
image.alt.vi: Một ngôi sao màu đỏ

#### card arrange_orange
label.en: Orange star
label.vi: Sao cam
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng nền, cùng cỡ: đĩa sao màu cam, quầng cam nhạt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): orange star illustration
image.alt.en: An orange star
image.alt.vi: Một ngôi sao màu cam
feedback.en: Think of lava. Orange glows a little hotter than dark red.
feedback.vi: Em nghĩ tới dung nham. Màu cam nóng hơn màu đỏ sẫm một chút.

#### card arrange_yellow
label.en: Yellow star
label.vi: Sao vàng
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng nền, cùng cỡ: đĩa sao vàng nhạt, quầng vàng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): yellow star illustration
image.alt.en: A yellow star
image.alt.vi: Một ngôi sao màu vàng
feedback.en: The Sun is a yellow-white star. Is it the hottest kind?
feedback.vi: Mặt Trời là sao trắng vàng. Nó có phải loại nóng nhất không?

#### card arrange_white
label.en: White star
label.vi: Sao trắng
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng nền, cùng cỡ: đĩa sao trắng, quầng trắng ngà. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): white star illustration
image.alt.en: A white star
image.alt.vi: Một ngôi sao màu trắng
feedback.en: White glows hotter than yellow. Is any colour hotter still?
feedback.vi: Màu trắng nóng hơn màu vàng. Còn màu nào nóng hơn nữa không?

#### card arrange_blue
label.en: Blue star
label.vi: Sao xanh lam
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng nền, cùng cỡ: đĩa sao xanh lam nhạt, quầng trắng xanh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): blue star illustration
image.alt.en: A blue star
image.alt.vi: Một ngôi sao màu xanh lam
feedback.en: Blue-white light comes from the very hottest stars.
feedback.vi: Ánh sáng trắng xanh đến từ những ngôi sao nóng nhất.
> `feedback` nói cách so (dung nham, Mặt Trời), không nói ô số mấy. `prompt` chín từ, `start` mười hai từ (hai câu), `done` mười một từ; `feedback` dài nhất mười một từ.
> Màu đĩa sao lấy design tokens gần nhất (`_topic.md` Quy ước hình); designer ghi mã màu ở ticket.

## Quiz

> Hình tư duy: spectrum (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `single_choice` bốn lựa chọn (q1, q5), `fill_blank_bank` (q2), `multi_choice` (q3, hai đáp án đúng), `true_false` (q4; q6 lời Na). Một câu misconception: q6 `red_star_hottest`.
> Dãy format sc, fbb, mc, tf, sc, tf khác bài 1 (fbb, tf, sc, os, sc, tf) và bài 3.
> Kiểu hình: q1, q3, q5 toàn giấy cắt; q2 toàn ảnh thật; q4, q6 một hình.

### q1
id: fa441d57-8236-4069-be09-c21ffea4c6c9
format: single_choice
version: 1
dok: 1
prompt.en: What does a star's colour tell us about it?
prompt.vi: Màu của một ngôi sao cho ta biết điều gì về nó?
image.brief: Dùng lại hình `read_p3`.
image.alt.en: Crowded stars of many colours: red, yellow, white and blue
image.alt.vi: Rất nhiều ngôi sao nhiều màu: đỏ, vàng, trắng và xanh lam
hint.en: Think about lava changing colour as it heats up.
hint.vi: Em nghĩ tới dung nham đổi màu khi nóng dần lên.
explanation_correct.en: Yes. Like lava, a star glows a different colour as it gets hotter.
explanation_correct.vi: Đúng rồi. Giống dung nham, ngôi sao đổi màu khi nóng hơn.
explanation_wrong.en: The answer is how hot it is. Lava changes colour as it heats up. Stars do too.
explanation_wrong.vi: Đáp án là nó nóng cỡ nào. Dung nham đổi màu khi nóng lên. Ngôi sao cũng vậy.
> DOK 1: nhớ ý chính hai, dựa trên đoạn ba (câu hỏi dẫn) và đoạn hai (dung nham; K10). SK-130: chỉ đổi giải thích (thêm lý do, K13), `version` giữ. Bốn lựa chọn giấy cắt cùng khung vuông bo góc, nền kem, mỗi hình một biểu tượng đơn giản, cùng một ngôi sao nhỏ ở góc trên. Hình câu hỏi app ẩn.

#### option q1_hot
correct: true
label.en: How hot it is
label.vi: Nó nóng cỡ nào
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung vuông nền kem: một làn hơi nóng gợn sóng màu cam đỏ bốc lên từ một tảng đá đen nứt có khe sáng đỏ cam (như đá nóng). Không mũi tên, không chữ, không số, không nhiệt kế có vạch số. Bốn lựa chọn q1 cùng khung, cùng nền. Từ khoá tìm ảnh (EN): glowing hot rock heat haze
image.alt.en: A glowing hot rock giving off heat
image.alt.vi: Tảng đá nóng rực toả hơi nóng

#### option q1_far
correct: false
feedback.en: Colour does not show distance. Red stars can be near or very far.
feedback.vi: Màu không cho biết khoảng cách. Sao đỏ có thể ở gần hay ở rất xa.
label.en: How far away it is
label.vi: Nó ở xa cỡ nào
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: một con đường đất thẳng chạy về đường chân trời giữa hai bãi cỏ, nhỏ dần về phía xa. Không người, không xe, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): straight dirt road to horizon
image.alt.en: A straight road running far into the distance
image.alt.vi: Con đường thẳng chạy tít ra xa

#### option q1_big
correct: false
feedback.en: Red stars can be tiny dwarfs or huge giants, so colour cannot show size.
feedback.vi: Sao đỏ có thể là sao lùn nhỏ xíu hay sao khổng lồ, nên màu không cho biết cỡ.
label.en: How big it is
label.vi: Nó to cỡ nào
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: ba hình tròn giấy xám xếp từ nhỏ tới to cạnh nhau. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): circles small to large
image.alt.en: Three grey circles, small to large
image.alt.vi: Ba hình tròn xám từ nhỏ tới to

#### option q1_planets
correct: false
feedback.en: Colour comes from the star's own heat. It cannot show its planets.
feedback.vi: Màu đến từ độ nóng của chính ngôi sao. Nó không cho biết về các hành tinh.
label.en: How many planets it has
label.vi: Nó có bao nhiêu hành tinh
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: một ngôi sao vàng nhỏ ở giữa, ba dải quỹ đạo kem mảnh quanh nó, mỗi dải có một hành tinh nhỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): small star with three planets orbits
image.alt.en: A small star with three planets around it
image.alt.vi: Một ngôi sao nhỏ có ba hành tinh quanh nó

### q2
id: c70ad243-c754-41ea-99d7-93a39d0825f8
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `arrange_blue`.
image.alt.en: A blue star
image.alt.vi: Một ngôi sao màu xanh lam
sentence.en: Blue stars have the highest surface {1} of all stars.
sentence.vi: Sao xanh lam có {1} bề mặt cao nhất trong mọi ngôi sao.
answers: q2_temperature
hint.en: Think about the line of stars from cool to hot.
hint.vi: Em nghĩ tới dãy các ngôi sao từ nguội tới nóng.
explanation_correct.en: Yes. Blue is the hottest glow, so blue stars have the highest temperature.
explanation_correct.vi: Đúng rồi. Màu xanh lam là ánh sáng nóng nhất, nên sao xanh lam có nhiệt độ cao nhất.
explanation_wrong.en: The word is temperature. Blue is the hottest glow, so blue stars are hottest.
explanation_wrong.vi: Từ cần điền là nhiệt độ. Màu xanh lam là ánh sáng nóng nhất, nên sao xanh lam nóng nhất.
> SK-130: dựa trên đoạn ba (K10); hint trỏ dãy nguội tới nóng của Chơi, không nhắc đáp án (K12, SK-047); giải thích nói vì sao, không con số (K13, K16); `version` giữ. Câu Từ mới (SK-047), DOK 2: ô trống là từ core `temperature`; bé áp ý chính hai vào sao xanh lam (câu không chứa gốc từ đáp án; `surface` là từ core khác). Ba thẻ là danh từ trừu tượng số ít, cùng là ảnh chụp thật. Hình câu hỏi app ẩn (thẻ Chơi, không phải lựa chọn hay thẻ câu khác).

#### bank q2_temperature
label.en: temperature
label.vi: nhiệt độ
image.brief: Dùng lại hình `lava` (từ vựng). Ảnh `read_p2` cắt vuông thì dưới sáu trăm điểm ảnh.
image.alt.en: Orange lava flowing down a dark volcano
image.alt.vi: Dung nham màu cam chảy xuống sườn núi lửa tối

#### bank q2_brightness
label.en: brightness
label.vi: độ sáng
feedback.en: Brightness in our sky depends on distance too, not only on the star.
feedback.vi: Độ sáng trên bầu trời còn phụ thuộc khoảng cách, không chỉ do ngôi sao.
image.brief: [ảnh] Chép nguyên ảnh `q3_lamps` (trước SK-117 lô 3 là `tray_street_lamps`) của Discoverer bài `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat`, giữ crop và credit (photos8.com, CC BY 2.0); `same_as` không sang nhóm tuổi khác. Hàng đèn đường dọc con đường ban đêm, đèn xa chỉ còn chấm sáng. Từ khoá tìm ảnh (EN): row of street lamps at night
image.alt.en: A row of street lamps at night
image.alt.vi: Hàng đèn đường sáng ban đêm
> Hàng đèn: đèn gần sáng chói, đèn xa chỉ còn chấm sáng (độ sáng và khoảng cách). Không dùng `read_p5` vì câu q4 hiện ảnh đó.

#### bank q2_distance
label.en: distance
label.vi: khoảng cách
feedback.en: Distance is how far away a star is. Colour does not show it.
feedback.vi: Khoảng cách là ngôi sao ở xa cỡ nào. Màu không cho biết điều đó.
image.brief: [ảnh] Một con đường thẳng vắng qua đồng cỏ khô, chạy tít tới chân trời có núi (Commons, Bruno Bergher, CC0), cắt vuông; không xe, không người, không biển báo, không chữ. Từ khoá tìm ảnh (EN): empty straight road grassland horizon mountains
image.alt.en: An empty road stretching far to the horizon
image.alt.vi: Con đường vắng trải dài tới chân trời
> Ảnh thật `q2_distance` khác hình vẽ `q1_far` (hai câu, hai kiểu hình; trong lượt mỗi hình hiện một lần).

### q3
id: 2432b97a-174f-45e4-a776-4c96151d0fdb
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these stars are hotter than the Sun?
prompt.vi: Những ngôi sao nào nóng hơn Mặt Trời?
instruction.en: Pick the right answer or answers.
instruction.vi: Chọn đáp án đúng, có thể hơn một.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung ngang nền chàm sẫm: một đĩa Mặt Trời vàng nhạt có quầng ở giữa, quanh là bốn chấm sao nhỏ chưa tô màu (xám nhạt). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): Sun among small grey stars
image.alt.en: The Sun among four small grey stars
image.alt.vi: Mặt Trời giữa bốn ngôi sao nhỏ màu xám
hint.en: Find the Sun's colour on the line from cool to hot.
hint.vi: Em tìm màu của Mặt Trời trên dãy từ nguội tới nóng.
explanation_correct.en: Yes. On the line from cool to hot, white and blue come after the Sun.
explanation_correct.vi: Đúng rồi. Trên dãy từ nguội tới nóng, màu trắng và xanh lam đứng sau Mặt Trời.
explanation_wrong.en: The right answers are the blue star and the white star. They come after the Sun on the line from cool to hot.
explanation_wrong.vi: Đáp án đúng là sao xanh lam và sao trắng. Chúng đứng sau Mặt Trời trên dãy từ nguội tới nóng.
> SK-130: dựa trên đoạn hai và ba (màu theo độ nóng; K10); giải thích dùng lại dãy của Chơi (K13), `version` giữ. DOK 2: áp dãy màu vào một mốc (Mặt Trời ở giữa dãy). Hai đáp án đúng (`_topic.md`: bài 2 hai, bài 3 ba, bài 4 một). Bốn lựa chọn giấy cắt khung tròn trên nền đồi tối (khác khung thẻ Chơi), sao cùng cỡ, chỉ khác màu. Hai đáp án đúng khác màu nhau rõ (luật khung 7). Hình câu hỏi app ẩn.

#### option q3_blue
correct: true
label.en: A blue star
label.vi: Một sao xanh lam
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung tròn: trời đêm chàm trên một ngọn đồi tối, giữa trời một ngôi sao xanh lam có quầng. Không mũi tên, không chữ. Bốn lựa chọn q3 cùng khung, cùng đồi, sao cùng cỡ, chỉ khác màu. Từ khoá tìm ảnh (EN): blue star above hill night
image.alt.en: A blue star above a dark hill
image.alt.vi: Một sao xanh lam trên ngọn đồi tối

#### option q3_white
correct: true
label.en: A white star
label.vi: Một sao trắng
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: ngôi sao trắng có quầng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): white star above hill night
image.alt.en: A white star above a dark hill
image.alt.vi: Một sao trắng trên ngọn đồi tối

#### option q3_red
correct: false
feedback.en: A red star is the coolest kind, cooler than the Sun.
feedback.vi: Sao đỏ là loại nguội nhất, nguội hơn Mặt Trời.
label.en: A red star
label.vi: Một sao đỏ
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: ngôi sao đỏ có quầng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): red star above hill night
image.alt.en: A red star above a dark hill
image.alt.vi: Một sao đỏ trên ngọn đồi tối

#### option q3_orange
correct: false
feedback.en: Orange stars are cooler than yellow-white stars like the Sun.
feedback.vi: Sao cam nguội hơn những sao trắng vàng như Mặt Trời.
label.en: An orange star
label.vi: Một sao cam
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: ngôi sao cam có quầng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): orange star above hill night
image.alt.en: An orange star above a dark hill
image.alt.vi: Một sao cam trên ngọn đồi tối

### q4
id: 7e9bad82-bc13-4f8a-95fb-17947cc0aba2
format: true_false
version: 1
dok: 2
prompt.en: Sirius looks brighter than Rigel, so Sirius gives out more light.
prompt.vi: Sao Thiên Lang trông sáng hơn sao Ri-gen, nên sao Thiên Lang toả ra nhiều ánh sáng hơn.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: One very bright white star among faint stars
image.alt.vi: Một ngôi sao trắng rất sáng giữa nhiều sao mờ
answer: false
hint.en: Think of two street lamps, one near and one far.
hint.vi: Em nghĩ tới hai cột đèn đường, một cột ở gần và một cột ở xa.
explanation_correct.en: Sirius looks brighter because it is much closer, not because it gives more light.
explanation_correct.vi: Sao Thiên Lang trông sáng hơn vì nó ở gần hơn nhiều, không phải vì nó toả nhiều ánh sáng hơn.
explanation_wrong.en: It is false. Rigel gives out far more light, but Sirius is much closer.
explanation_wrong.vi: Câu này sai. Sao Ri-gen toả nhiều ánh sáng hơn hẳn, nhưng sao Thiên Lang ở gần hơn nhiều.
feedback_true.en: Rigel gives out far more light. Sirius is just much closer to us.
feedback_true.vi: Sao Ri-gen toả ra nhiều ánh sáng hơn hẳn. Sao Thiên Lang chỉ ở gần ta hơn nhiều.
> DOK 2, dựa trên đoạn năm (đèn đường, Ri-gen và Thiên Lang; K10): áp vào một kết luận vội ("trông sáng hơn nên toả nhiều hơn"), không gắn key. Đáp án Sai: `explanation_correct` đứng một mình (thẻ ôn), có lý do "vì ở gần hơn" (K13). SK-130: chỉ đổi gợi ý (trước đây chép lại câu đầu đoạn năm, K12), `version` giữ.

### q5
id: e25c05e2-f0f0-4ae4-97ea-721535f4aaf2
format: single_choice
version: 1
dok: 3
prompt.en: A star in the night sky glows deep red. What can you say for sure?
prompt.vi: Một ngôi sao trên trời đêm sáng màu đỏ sẫm. Điều gì chắc chắn đúng?
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung ngang: trời đêm chàm trên một dãy đồi tối, giữa trời một ngôi sao đỏ sẫm có quầng, vài sao trắng nhỏ xung quanh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): red dwarf star night sky
image.alt.en: A deep red star in the night sky above hills
image.alt.vi: Một ngôi sao đỏ sẫm trên trời đêm, phía trên dãy đồi
hint.en: Ask what colour can show, and what it cannot.
hint.vi: Em tự hỏi màu cho biết được điều gì, và không cho biết được điều gì.
explanation_correct.en: Yes. Colour shows only heat, so red means a cooler surface.
explanation_correct.vi: Đúng rồi. Màu chỉ cho biết độ nóng, nên màu đỏ nghĩa là bề mặt nguội hơn.
explanation_wrong.en: Colour shows only heat. So the one sure thing is a cooler surface.
explanation_wrong.vi: Màu chỉ cho biết độ nóng. Vậy điều chắc chắn là bề mặt nguội hơn.
> SK-130: dựa trên đoạn ba (màu cho biết độ nóng), bốn (sao đỏ nhỏ hoặc khổng lồ) và năm (xa gần đổi độ sáng; "colour shows only heat"; K10). Cùng câu hỏi và lựa chọn nên `version` giữ; `explanation_correct` bỏ "always" và nói vì sao (K13); `feedback` `q5_young` bỏ ý mới "sao trẻ có thể đỏ hay xanh lam".
> DOK 3 "điều gì chắc chắn đúng": bé phải tách điều màu cho biết (nhiệt độ) khỏi điều màu không cho biết (cỡ ở đoạn bốn, khoảng cách ở đoạn năm, tuổi). Bốn lựa chọn giấy cắt cùng khung với hình câu hỏi, mỗi hình minh hoạ một ý của nhãn. Hình câu hỏi app ẩn; câu q6 dùng lại hình này (hiện ở q6, một lần trong lượt).

#### option q5_cooler
correct: true
label.en: Its surface is cooler than the Sun's
label.vi: Bề mặt của nó nguội hơn Mặt Trời
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung dọc 4:5 của ô bốn lựa chọn, nền chàm có chấm sao (không đồi): bên trái ngôi sao đỏ sẫm, bên phải đĩa Mặt Trời vàng nhạt, cùng cỡ, cùng khoảng cách. Không mũi tên, không chữ. Bốn lựa chọn cùng khung, cùng nền. Từ khoá tìm ảnh (EN): red dwarf beside the Sun comparison
image.alt.en: A red star and the Sun, side by side
image.alt.vi: Một sao đỏ và Mặt Trời đặt cạnh nhau

#### option q5_small
correct: false
feedback.en: Red stars can be tiny dwarfs or huge giants. Colour does not show size.
feedback.vi: Sao đỏ có thể là sao lùn nhỏ xíu hay sao khổng lồ. Màu không cho biết cỡ.
label.en: It is smaller than the Sun
label.vi: Nó nhỏ hơn Mặt Trời
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: một chấm sao đỏ sẫm nhỏ bên cạnh một đĩa Mặt Trời vàng nhạt to. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): tiny red dwarf next to big Sun
image.alt.en: A tiny red star next to a big Sun
image.alt.vi: Một sao đỏ nhỏ xíu bên cạnh Mặt Trời to

#### option q5_near
correct: false
feedback.en: Colour does not show distance. A red star may be very far away.
feedback.vi: Màu không cho biết khoảng cách. Sao đỏ có thể ở rất xa.
label.en: It is close to Earth
label.vi: Nó ở gần Trái Đất
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: Trái Đất nhỏ (bộ mảnh chung của Discoverer #7, không châu lục thật) ở mép trái, ngay cạnh là ngôi sao đỏ sẫm. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): red star next to Earth
image.alt.en: A red star right next to Earth
image.alt.vi: Một sao đỏ ở ngay cạnh Trái Đất

#### option q5_young
correct: false
feedback.en: Colour shows heat, not age.
feedback.vi: Màu cho biết độ nóng, không cho biết tuổi.
label.en: It is a very young star
label.vi: Nó là một ngôi sao rất trẻ
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: ngôi sao đỏ sẫm nằm giữa một đám mây khí tím nhạt (nơi sao mới ra đời). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): red star inside nebula
image.alt.en: A red star inside a cloud of gas
image.alt.vi: Một sao đỏ nằm giữa đám mây khí
> [CẦN KIỂM] Sao mới hình thành có thể là sao lùn đỏ (nguội) hay sao xanh lam nặng (nóng); sao khổng lồ đỏ là sao già. Nguồn (chưa mở): NASA Science, "Stars". Lựa chọn `q5_young` nối bài 1.

### q6
id: 1acdf257-fa95-4cd1-9736-9010d8bc7592
format: true_false
version: 1
dok: 3
misconception: red_star_hottest
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: That star glows red, so it must be one of the hottest stars.
statement.vi: Ngôi sao kia sáng màu đỏ, nên chắc nó là một trong những sao nóng nhất.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `q5`.
image.alt.en: A deep red star in the night sky above hills
image.alt.vi: Một ngôi sao đỏ sẫm trên trời đêm, phía trên dãy đồi
hint.en: Think about the colours of lava as it cools down.
hint.vi: Em nghĩ tới màu của dung nham khi nó nguội dần.
explanation_correct.en: Red is the glow of a cooler star, like dark red lava. The hottest stars glow blue.
explanation_correct.vi: Màu đỏ là ánh sáng của sao nguội hơn, như dung nham đỏ sẫm. Sao nóng nhất sáng màu xanh lam.
explanation_wrong.en: Red means the coolest kind of star. Blue stars are the hottest.
explanation_wrong.vi: Màu đỏ nghĩa là loại sao nguội nhất. Sao xanh lam mới nóng nhất.
feedback_true.en: On a tap, red means hot. For stars, red means the coolest.
feedback_true.vi: Ở vòi nước, màu đỏ là nước nóng. Với ngôi sao, màu đỏ là nguội nhất.
> SK-130: dựa trên đoạn hai (dung nham đỏ sẫm là bớt nóng) và đoạn ba (K10); `explanation_correct` nói vì sao bằng dung nham thay vì chép lại câu của đoạn ba (K13); `version` giữ.
> DOK 3: bắt lỗi lời Na (ý sai `red_star_hottest`, quy ước màu đời thường). Gợi ý trỏ bằng chứng (dung nham nguội dần), không trỏ câu phán quyết của đoạn ba. `explanation_correct` đứng một mình (thẻ ôn), hai câu bảy và sáu từ. Hình câu hỏi là ngôi sao Na nói tới (tình huống), không phải dung nham (bằng chứng).

## Câu hỏi mở

> Câu "Vì sao…" (DOK 3), nối ý chính hai (màu, nhiệt độ) và ý chính ba (độ sáng phụ thuộc khoảng cách), cùng đoạn bốn (cỡ sao). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: 8d14db67-b2c3-4735-a8be-1f14c9d7f1a4
type: open_response
version: 1
dok: 3
prompt.en: How can a cool red star look brighter than a hot blue star?
prompt.vi: Vì sao một ngôi sao đỏ nguội lại có thể trông sáng hơn một ngôi sao xanh lam nóng?
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung ngang: trời đêm chàm trên dãy đồi tối; bên trái một ngôi sao đỏ cam to và sáng rõ, bên phải một ngôi sao xanh lam nhỏ và mờ. Không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): bright red star faint blue star
image.alt.en: A bright red star and a faint blue star
image.alt.vi: Một sao đỏ sáng rõ và một sao xanh lam mờ
hints.1.en: Besides heat, what else changes how bright a star looks?
hints.1.vi: Ngoài độ nóng, còn điều gì làm ngôi sao trông sáng hay mờ?
hints.2.en: Think about Sirius and Rigel.
hints.2.vi: Em nghĩ tới sao Thiên Lang và sao Ri-gen.
sample.en: How bright a star looks depends on its light and its distance. The red star may be much closer. Or it may be a giant that gives out lots of light.
sample.vi: Ngôi sao trông sáng cỡ nào phụ thuộc vào ánh sáng nó toả ra và khoảng cách. Sao đỏ có thể ở gần hơn nhiều. Hoặc nó là một sao khổng lồ toả ra rất nhiều ánh sáng.
> Câu hỏi mười hai từ; câu mẫu hai mươi bảy từ (giới hạn bốn mươi). Hình là điều bé thấy (sao đỏ sáng hơn), không phải lý do.
> [CẦN KIỂM] Ví dụ thật: Betelgeuse (đỏ) thường trông sáng hơn Bellatrix (xanh lam) cùng chòm Lạp Hộ, vì là sao siêu khổng lồ toả ra rất nhiều ánh sáng. Nguồn (chưa mở): NASA Science, "Betelgeuse". Chữ cho trẻ không nêu ví dụ này.

#### point open_distance
text.en: Brightness depends on distance
text.vi: Độ sáng còn do khoảng cách

#### point open_closer
text.en: The red star may be closer
text.vi: Sao đỏ có thể gần hơn

#### point open_giant
text.en: Or it is a huge giant
text.vi: Hoặc nó là sao khổng lồ

## Từ vựng

> Bốn từ core (surface, temperature, red dwarf, brightness; Scientist bốn tới năm), một từ thêm (lava). Năm từ. Cả năm in đậm một lần ở phần Đọc; `red dwarf` in đậm dạng `**red dwarfs**{red_dwarf}`.

### surface
id: cd2fcdd3-2ee0-4e99-a938-d7c9f4423412
tier: core
term.en: surface
term.vi: bề mặt
example.en: The surface of a star is the part we see.
example.vi: Bề mặt của ngôi sao là phần ta nhìn thấy.
image.brief: Dùng lại hình `read_p3` ở bài `cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di`. Từ khoá tìm ảnh (EN): Sun SDO 304 angstrom full disk
image.alt.en: The Sun glowing orange-red, seen from space
image.alt.vi: Mặt Trời rực đỏ cam nhìn từ vũ trụ
> SK-130: ví dụ đổi từ "sáu nghìn độ" sang câu không số (K16). Ảnh mượn từ bài 1 (`read_p3`, Mặt Trời SDO) cũng là hình câu w1: trong lượt chỉ w1 hiện (từ vựng ngoài lượt).

### temperature
id: f44f44fe-59cd-43b9-a043-b1c4868d9eda
tier: core
term.en: temperature
term.vi: nhiệt độ
example.en: A star's colour shows its temperature.
example.vi: Màu của ngôi sao cho biết nhiệt độ của nó.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Lava glowing yellow-orange inside, dark red at edges
image.alt.vi: Dòng dung nham vàng cam ở giữa, đỏ sẫm ở mép

### red_dwarf
id: 4bde69b6-c112-42af-8e5f-d921e93d5a59
tier: core
term.en: red dwarf
term.vi: sao lùn đỏ
example.en: A red dwarf is smaller and cooler than the Sun.
example.vi: Sao lùn đỏ nhỏ hơn và nguội hơn Mặt Trời.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A giant star's edge, the Sun, a tiny red star
image.alt.vi: Mép một sao khổng lồ, Mặt Trời và một sao đỏ nhỏ xíu

### brightness
id: ae499ac4-9aee-4526-9d6e-bff5670ff53b
tier: core
term.en: brightness
term.vi: độ sáng
example.en: The brightness of a star depends on its distance.
example.vi: Độ sáng của một ngôi sao phụ thuộc vào khoảng cách.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: One very bright white star among faint stars
image.alt.vi: Một ngôi sao trắng rất sáng giữa nhiều sao mờ

### lava
id: 52962f5b-e648-4572-b9a6-89b9a69e5f2b
tier: extra
term.en: lava
term.vi: dung nham
example.en: Fresh lava glows orange because it is very hot.
example.vi: Dung nham mới phun ra sáng màu cam vì rất nóng.
image.brief: [ảnh] Núi lửa Kīlauea (khe nứt số tám) phun lúc chạng vạng (USGS, phạm vi công cộng): dòng dung nham cam đỏ chảy qua sườn tối; không người, không nhà, không chữ. Khác ảnh `read_p2` (ngón dung nham chụp cận). Thẻ từ `q2_temperature` dùng lại ảnh này. Từ khoá tìm ảnh (EN): Kilauea fissure 8 lava flow USGS
image.alt.en: Orange lava flowing down a dark volcano
image.alt.vi: Dung nham màu cam chảy xuống sườn núi lửa tối
> Ảnh riêng: hai từ vựng khác nghĩa (`temperature`, `lava`) không chung một ảnh (luật khung 11). Thẻ `q2_temperature` mượn ảnh `lava` (dung nham rực nóng vẫn gợi nhiệt độ); từ vựng ngoài lượt nên không hiện hai lần.

## Thưởng

### betelgeuse
id: e3cdb691-d7e1-4e81-8aa4-b2d61dbdfb49
set: universe
rarity: common
name.en: Betelgeuse
name.vi: Sao Bê-tên-giơ
tag.en: A giant red star in Orion
tag.vi: Sao khổng lồ đỏ trong chòm Lạp Hộ
fact.en: Betelgeuse is near the end of its life. One day it will explode as a supernova!
fact.vi: Sao Bê-tên-giơ đã gần cuối đời. Một ngày nào đó nó sẽ nổ thành siêu tân tinh!
image.brief: [ảnh] Đĩa sao Betelgeuse đỏ cam mờ chụp bằng ALMA (ALMA (ESO/NAOJ/NRAO)/E. O'Gorman/P. Kervella, CC BY 4.0), bản không chữ, nền đen. Thẻ vuông, đĩa sao ở giữa. Từ khoá tìm ảnh (EN): Betelgeuse ALMA disc
image.alt.en: The blurry orange-red disc of a giant star
image.alt.vi: Đĩa sao đỏ cam mờ của một ngôi sao khổng lồ
> [CẦN KIỂM] Betelgeuse là sao siêu khổng lồ đỏ, sẽ nổ thành siêu tân tinh, có thể trong vòng khoảng một trăm nghìn năm tới. Nguồn (chưa mở): NASA Science, "Betelgeuse"; ESO, "ESO telescope sees surface of dim Betelgeuse" (2020). `fact` không trùng `fact` đoạn bốn. Thẻ nối bài 1 (siêu tân tinh) và bài 3 (chòm Lạp Hộ).

## Ghi chú cho hoạ sĩ

- **Ảnh thật** (Quy ước hình `_topic.md`): ảnh trời đêm Commons CC0, CC BY; dung nham USGS phạm vi công cộng; ảnh Hubble NASA hay ESA/Hubble CC BY 4.0; ảnh ESO CC BY 4.0. Không nét nối chòm sao, không nhãn tên sao.
- **Giấy cắt style E (SK-103):** sao là đĩa giấy có quầng; năm màu sao (đỏ, cam, vàng nhạt, trắng, xanh lam nhạt) dùng **một bộ màu chung** cho thẻ Chơi, q3, q5, câu hỏi mở và các bài sau của chủ đề; designer ghi mã token ở ticket. Đĩa sao so màu luôn cùng cỡ (thẻ Chơi, q3) để bé không so cỡ.
- **Chuỗi cùng cảnh (luật khung 8):** năm thẻ Chơi cùng nền vuông; ba lựa chọn Dừng lại nghĩ cùng khung tròn có đồi; bốn lựa chọn q1 cùng khung nền kem; bốn lựa chọn q3 cùng khung tròn có đồi (khác khung Dừng lại nghĩ ở màu đồi hay vị trí sao); hình câu q5 khung 4:3 có đồi, bốn lựa chọn q5 cùng nền chàm nhưng khung dọc 4:5 (ô bốn lựa chọn). "Khung tròn" designer vẽ thành cửa sổ tròn trên nền giấy điệp.
- `q5_near` vẽ Trái Đất theo bộ mảnh chung của Discoverer #7.
- **Ảnh thật (designer đã chọn 03/12): bảy** (`read_p1` Lạp Hộ CC0 bị xoay, có tinh vân đỏ; `read_p2` ngón dung nham HVO; `read_p3` Omega Centauri Hubble; `read_p5` Thiên Lang không chân trời; `q2_distance` con đường CC0; từ `lava` Kīlauea; thẻ thưởng Betelgeuse ALMA). Chép nguyên từ Discoverer *Hệ Mặt Trời* bài 3: `tray_street_lamps` (`q2_brightness`). Mượn từ bài 1: `read_p3` (từ `surface`), `read_p1` (w2 hình câu hỏi, ẩn), `arrange_giant`, `q4_supernova` (hai lựa chọn w2 `w2_giant`, `w2_supernova`, SK-130; trước đây `arrange_dwarf`, `arrange_giant`, `arrange_nebula`, `q4_supernova`). `w2_dark`, `w2_same` là hình vẽ 4:5 riêng, không mượn. Hình câu w1 vẫn là `read_p3` (Mặt Trời SDO), chữ w1 đổi nhưng ảnh khớp.
- **Hình vẽ mới (giấy cắt): hai mươi bảy** (`read_p4`; ba `think`; năm thẻ Chơi; bốn lựa chọn q1; hình câu q3 và bốn lựa chọn q3; hình câu q5 và bốn lựa chọn q5; hình câu hỏi mở; hai lựa chọn 4:5 `w2_dark`, `w2_same`).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p2` | đoạn hai, từ `temperature` | 2 |
| `lava` | từ `lava`, thẻ từ `q2_temperature` | 2 |
| `read_p3` | đoạn ba, hình câu q1 (ẩn) | 2 |
| `read_p5` | đoạn năm, hình câu q4 (hiện), từ `brightness` | 3 |
| `read_p4` | đoạn bốn, từ `red_dwarf` | 2 |
| `q5` | hình câu q5 (ẩn), hình câu q6 (hiện) | 2 |
| `arrange_blue` | thẻ Chơi, hình câu q2 (ẩn) | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: `read_p3` bài 1 (w1), bốn lựa chọn w2 (hai hình mượn bài 1: sao đỏ phình, vụ nổ; hai hình vẽ 4:5 riêng: vòng tròn tối, sao vàng; SK-130), bốn lựa chọn q1, ba thẻ q2 (`lava`, `tray_street_lamps` chép từ Discoverer, `q2_distance`), bốn lựa chọn q3, `read_p5` (q4), bốn lựa chọn q5, `q5` (q6). Không ảnh nào hiện hai lần.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` (w1), `single_choice` (w2), cả hai ôn `cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di` (chạy `ids` cho bài 1 cùng lượt; máy giải theo slug). Đọc: `read_passage` (năm đoạn, `stop.after: 4`, ba `think`, một `fact` ở đoạn bốn, năm từ in đậm, trong đó `**red dwarfs**{red_dwarf}`), `word_list` (bốn từ core). Chơi: `arrange_board` `axis` (năm ô, `fixed: arrange_s1`, bốn thẻ bé đặt, `axis.low/high`). Không thí nghiệm. Quiz: `single_choice` ×2, `fill_blank_bank` (ba thẻ), `multi_choice` (hai đúng), `true_false` ×2 (q6 lời Na). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `betelgeuse` (`common`, bộ `universe`).
- **Tham chiếu:** `misconception: red_star_hottest` (q6) → `_topic.md`. Ảnh mượn bài 1 (khoá ở Ghi chú cho hoạ sĩ).
- **SK-130 (07/12), việc cho dev:** `ids` (option mới `w2_dark`, `w2_same`; bỏ `w2_dwarf`, `w2_nebula`); `version` w2 1→2; `validate --key-points` (kỳ vọng 0 `key_point_picture`: ý một↔đoạn một, ý hai↔đoạn ba, ý ba↔đoạn năm); `terms` (kỳ vọng K14 máy ≤ 3); `tts` clip EN + VI mới: ý chính, năm đoạn, w1, w2 (câu, nhãn, giải thích), q1 (giải thích), q2 (gợi ý, giải thích), q3 (giải thích), q4 (gợi ý), q5 (giải thích, `feedback` `q5_young`), q6 (giải thích), câu mẫu câu hỏi mở, ví dụ từ `surface`, `tag` thẻ `betelgeuse`; clip cũ của "ba nghìn độ", "mười nghìn độ", "sáu nghìn độ" thành mồ côi.
- **Số từ (đếm tay 07/12, máy đếm lại):** năm đoạn 26 · 30 · 47 · 38 · 39 = 180; câu Dừng lại nghĩ 14 (hai câu, tám và sáu); câu hỏi mở 12; câu mẫu 29; ý chính 10 · 8 · 12 từ. Câu EN đoạn đọc dài nhất mười hai từ; không câu nào 13–15 từ. Cần đo lại `SK102 fit` đoạn năm bật VI.
- **Giọng đọc:** VI không chữ số; nghe thử "Bê-tên-giơ", "Ri-gen", "Thiên Lang", "dung nham", "đèn đường". EN nghe thử "Betelgeuse", "Rigel", "Sirius", "dimmer".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** surface, temperature, dwarf, brightness, lava, glow, distance, giant, dimmer, telescope. (Bỏ so với bản cũ: Celsius, degrees, supergiant, common.)
