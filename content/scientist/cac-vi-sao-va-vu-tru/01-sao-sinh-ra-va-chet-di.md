---
id: c577fef6-658b-4b90-84d4-1b43672ae9b8
topic: cac-vi-sao-va-vu-tru
slug: sao-sinh-ra-va-chet-di
order: 1
stage: opener
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: sequence
---

## Tiêu đề
en: How stars are born and die
vi: Sao sinh ra và chết đi
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json`.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-103, ngày 03/12/2026. Mọi dòng `id:` để trống; dev chạy `ids`.
> SK-130 (07/12): viết lại theo K1–K16, nháp AI, chưa người duyệt.

## Mục tiêu
en: I can describe how a star forms, shines and dies.
vi: Em kể được một ngôi sao hình thành, toả sáng và tàn đi thế nào.
> G1–G5: bài nói về mọi ngôi sao trong vũ trụ; không người, không nước, không dụng cụ. Ảnh chụp bằng kính thiên văn vũ trụ chỉ là hình, không nói tên kính (G2).
> Không dạy: sao nơ-tron, lỗ đen, công thức, nhiệt độ bằng số (bài 2), năm ánh sáng (bài 6). SK-130 bỏ khỏi bài: "phản ứng tổng hợp hạt nhân", "hiđrô", "lõi" (core), "sao lùn trắng", "siêu sao khổng lồ đỏ"; ý được tả bằng lời thường ("hạt khí nhỏ xíu ghép lại", "lõi nhỏ và nóng", "đám khí ép chặt thì nóng"). Chữ "fire", "lửa", "cháy" không dùng cho sao (`_topic.md` mục An toàn); "dung nham" chỉ là ví dụ phát sáng vì nóng.

## Ý chính
1.en: Gravity pulls gas and dust together to make a star.
1.vi: Trọng lực kéo khí và bụi lại với nhau để tạo thành một ngôi sao.
2.en: A star shines because it is hot inside and makes heat.
2.vi: Ngôi sao sáng vì bên trong nó nóng và tự tạo ra nhiệt.
3.en: When its fuel runs low, a star changes and ends.
3.vi: Khi nhiên liệu sắp hết, ngôi sao đổi khác rồi tàn đi.
> Từ cụ thể tới trừu tượng: sao hình thành từ khí và bụi → sao sáng vì nóng → hết nhiên liệu thì sao đổi khác. Câu EN mười · mười một · mười từ; không thuật ngữ mới trong cả ba ý.
> K1–K16 (SK-130, 07/12): bậc dựng lại; trước trượt 16/16 → sau 0/16 (K4 và K15 đạt có chú thích, xem dưới); K14 = 3 (nebula, red giant, supernova; `fuel` là từ thường, tier extra, không tính). Số máy trước lô (SK-128): 5 (nebula, fusion, supernova, red giant, white dwarf); đếm tay rubric trước: 8 (thêm hydrogen, core, supergiant).
> K4: ý "hạt khí nhỏ xíu ghép lại" không có so sánh an toàn; bài chỉ nói điều bé hình dung được (ghép lại thì toả nhiệt và ánh sáng), không đòi hiểu cơ chế. K15: câu "We call it a red giant" và "We call this a supernova" là câu đặt tên, tính câu đỡ.
> Ghép ý chính với câu đầu đoạn (đếm tay theo luật 6.2, máy kiểm bằng `validate --key-points`): ý một ↔ đoạn hai "First, gravity pulls things together, even tiny bits of gas and dust." (gravity, pull, together, gas, dust: 5 từ); ý hai ↔ đoạn ba "Lava shines because it is very hot." (shine, because, hot: 3); ý ba ↔ đoạn bốn "A car stops when its fuel runs low." (fuel, run, low: 3; câu đầu đoạn năm chỉ chung "fuel": 1). Câu đầu đoạn một chỉ chung "star" với cả ba ý. Đoạn một (mở bài, câu hỏi) và đoạn năm (sao lớn) không ghép ý chính. Ý chính soạn sau câu đầu đoạn.

## Khởi động

> Hai câu, khác dạng: w1 `true_false` ôn Scientist #1 bài 2 (trọng lực, nền cho đoạn hai), w2 `single_choice` ôn Scientist #1 bài 6 (các ngôi sao khác ở xa hơn mọi hành tinh). DOK một cả hai. w1 đáp án Đúng.

### w1
id: e2680975-c8bd-4816-977d-6973ed7f8338
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat
prompt.en: Everything with mass pulls on everything else.
prompt.vi: Mọi vật có khối lượng đều kéo các vật khác.
image.brief: Dùng lại hình `read_p2` ở bài `he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat`.
image.alt.en: A big Earth next to a much smaller Moon
image.alt.vi: Trái Đất to bên cạnh Mặt Trăng nhỏ hơn nhiều
answer: true
hint.en: Think about why Earth pulls harder than the Moon.
hint.vi: Em nghĩ xem vì sao Trái Đất kéo mạnh hơn Mặt Trăng.
explanation_correct.en: Yes. Gas and dust have mass too, so they pull on each other.
explanation_correct.vi: Đúng rồi. Khí và bụi cũng có khối lượng, nên chúng kéo nhau.
explanation_wrong.en: It is true. Every object with mass pulls. More mass pulls harder.
explanation_wrong.vi: Câu này đúng. Vật nào có khối lượng cũng kéo. Khối lượng càng lớn kéo càng mạnh.
feedback_false.en: Earth and the Moon both pull, because both have mass.
feedback_false.vi: Trái Đất và Mặt Trăng đều kéo, vì cả hai đều có khối lượng.
> `explanation_correct` nối sang đoạn hai (khí và bụi cũng có khối lượng nên kéo nhau). SK-130: thêm lý do (K13), chữ cùng nghĩa, `version` giữ. K10: Khởi động trỏ bài `trong-luc-giu-ta-tren-mat-dat` của Scientist #1.

### w2
id: d15f34a7-dc80-41bd-b171-16074562c939
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi-va-trong-luc/to-va-xa-co-nao
prompt.en: Which of these is farthest from Earth?
prompt.vi: Thứ nào ở xa Trái Đất nhất?
image.brief: Dùng lại hình `read_p5` ở bài `he-mat-troi-va-trong-luc/to-va-xa-co-nao`.
image.alt.en: A crowded picture of planets, and a nearly empty one
image.alt.vi: Một hình các hành tinh chen chúc, và một hình gần như trống
hint.en: Think about the scale model. What was too far to fit?
hint.vi: Em nhớ lại mô hình tỉ lệ. Thứ gì ở xa quá, không đặt vừa?
explanation_correct.en: Yes. Other stars are so far away that they look like tiny dots.
explanation_correct.vi: Đúng rồi. Các ngôi sao khác ở xa đến mức trông chỉ như những chấm nhỏ.
explanation_wrong.en: The answer is the other stars. They are much farther than any planet.
explanation_wrong.vi: Đáp án là các ngôi sao khác. Chúng ở xa hơn mọi hành tinh rất nhiều.
> Bốn lựa chọn là ảnh chụp thật mượn từ Discoverer *Hệ Mặt Trời* (cùng ảnh gốc mà Scientist #1 bài 6 dùng ở Chơi). Hình câu hỏi app ẩn.

#### option w2_stars
correct: true
label.en: Other stars
label.vi: Các ngôi sao khác
image.brief: [ảnh] Chép nguyên ảnh `explore_far_suns` của Discoverer bài `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat`, giữ crop và credit (`same_as` không sang nhóm tuổi khác): trời đầy sao trên rặng cây, đồi núi tối, CC0. Từ khoá tìm ảnh (EN): starry night sky over trees hills
image.alt.en: Countless stars above dark hills
image.alt.vi: Vô số ngôi sao trên dãy đồi tối

#### option w2_sun
correct: false
feedback.en: The Sun is far away, but it is the nearest star of all.
feedback.vi: Mặt Trời ở xa, nhưng là ngôi sao gần ta nhất.
label.en: The Sun
label.vi: Mặt Trời
image.brief: [ảnh] Chép nguyên ảnh `explore_star` của Discoverer bài `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat`, giữ crop và credit: Mặt Trời cam chụp từ tàu STEREO của NASA (ánh sáng cực tím, phạm vi công cộng), trọn đĩa trên nền đen. Bài 6 dùng lại ở lựa chọn khung 4:5. Từ khoá tìm ảnh (EN): Sun STEREO ultraviolet full disk
image.alt.en: The Sun, photographed from space
image.alt.vi: Mặt Trời chụp từ vũ trụ

#### option w2_moon
correct: false
feedback.en: The Moon is our nearest neighbour, only a few days away by spacecraft.
feedback.vi: Mặt Trăng là hàng xóm gần nhất, tàu vũ trụ chỉ bay vài ngày là tới.
label.en: The Moon
label.vi: Mặt Trăng
image.brief: [ảnh] Chép nguyên ảnh `q1_moon` của Discoverer bài `he-mat-troi/trai-dat-quay-quanh-mat-troi-mot-nam`, giữ crop và credit: trăng tròn trên nền trời đen. Từ khoá tìm ảnh (EN): full Moon black sky
image.alt.en: A bright full Moon in a black sky
image.alt.vi: Trăng tròn sáng trên nền trời đen

#### option w2_jupiter
correct: false
feedback.en: Jupiter is far, but it still circles our own Sun.
feedback.vi: Sao Mộc ở xa, nhưng vẫn đi quanh Mặt Trời của chúng ta.
label.en: The planet Jupiter
label.vi: Hành tinh Sao Mộc
image.brief: [ảnh] Chép nguyên ảnh `tray_jupiter` của Discoverer bài `he-mat-troi/cac-hanh-tinh-da`, giữ crop và credit: Sao Mộc màu thật chụp từ tàu Cassini (NASA, phạm vi công cộng), thấy Vết Đỏ Lớn. Từ khoá tìm ảnh (EN): Jupiter Cassini true colour
image.alt.en: A huge striped planet with a red spot
image.alt.vi: Hành tinh rất lớn có sọc và một vết đỏ

## Đọc

> Câu hỏi trục: Do stars last forever? · Sao có sống mãi không?
> Năm đoạn, hai trăm hai mươi tám từ EN (đếm tay 07/12: ba mươi ba, bốn mươi bảy, năm mươi mốt, bốn mươi tám, bốn mươi chín), mỗi câu tối đa mười hai từ (không câu nào 13–15 từ). Ký tự EN (bỏ `**`, `{key}`, đếm tay, ±3): khoảng 160 · 255 · 250 · 227 · 243, dài nhất đoạn hai khoảng hai trăm năm mươi lăm. VI khoảng 190 · 254 · 251 · 252 · 239, dài nhất đoạn hai khoảng hai trăm năm mươi bốn. Dưới trần mới (EN ≈ ≤ 260, VI ≈ ≤ 260, SK-129); đoạn ba và năm đã rút so với bản mẫu (266 · 263 và 257 · 261). Máy đếm lại.
> Mạch kể: sao đêm nào cũng như cũ, vậy có mãi thế không (một) → sao bắt đầu thế nào: trọng lực gom khí và bụi, ép thì nóng (hai) → vì sao sao cứ sáng: nóng như dung nham, nhiên liệu dần hao (ba) → hết nhiên liệu thì sao như Mặt Trời đổi khác (bốn) → sao lớn dùng nhanh hơn nên tàn sớm, khí thành sao mới; không sao nào sống mãi (năm, trả lời câu hỏi trục).
> Từ nối giữa các đoạn: "First" (hai), "But" (năm); trong đoạn: "But" (ba), "Later" (bốn, năm), "So" (ba, năm), "When" (hai, ba, bốn).
> Dừng lại nghĩ sau đoạn ba: nhiên liệu sắp hết thì ngôi sao sẽ thế nào; đoạn bốn trả lời. Không chấm (D6).
> Từ in đậm: nebula (đoạn hai), fuel (đoạn ba, từ thường tier extra), red giant (đoạn bốn), supernova (đoạn năm). Bỏ in đậm: fusion, white dwarf.
> Hình: năm ảnh đoạn giữ nguyên (ảnh thật NASA, ESA/Hubble, ESA/Webb và một ảnh trời sao chụp từ mặt đất); không sơ đồ ở phần Đọc (sơ đồ ở Chơi). So sánh nói bằng lời, không đòi ảnh mới.

### read
id: ca08e822-ce58-4a2a-b183-b78e585ca913
type: read_passage
version: 1
stop.after: 3
stop.question.en: What happens when a star's fuel runs low?
stop.question.vi: Khi nhiên liệu của ngôi sao sắp hết, chuyện gì xảy ra?

#### paragraph read_p1
text.en: The stars look the same every night. Do they stay the same forever? No! Each star has a life story. It is born. It shines for a very long time. Then it changes.
text.vi: Các ngôi sao đêm nào trông cũng giống nhau. Vậy chúng có mãi mãi giữ nguyên như vậy không? Không đâu! Mỗi ngôi sao có một câu chuyện cuộc đời. Nó ra đời. Nó sáng rất lâu. Rồi nó đổi khác.
image.brief: [ảnh] Trời sao trong trên vách đá granit và rừng thông tối (Yosemite, Commons CC0); không dải Ngân Hà rõ nét, không Mặt Trăng, không đèn, không người, không chữ, không nét nối chòm sao. Khác ảnh `explore_far_suns` (đồi cây) của Discoverer *Hệ Mặt Trời*. Từ khoá tìm ảnh (EN): Yosemite starry night granite pines
image.alt.en: A sky full of stars above dark mountains
image.alt.vi: Bầu trời đầy sao trên dãy núi tối
> Đoạn một mở bằng điều bé tự thấy mỗi đêm (K1) và nêu câu hỏi trục; không còn nhắc "Mặt Trời là một ngôi sao" (Discoverer *Hệ Mặt Trời* bài 3, bé đã học; q1, w2 vẫn dùng). "Do they stay the same forever? No!" là nơi nêu ý sai `stars_never_change`. Một ý: sao có đời của nó. Câu sự kiện mới / câu đỡ: 3 / 4.

#### paragraph read_p2
text.en: First, gravity pulls things together, even tiny bits of gas and dust. Space has giant clouds of them, called **nebulas**. Gravity pulls a cloud into clumps. A clump squeezes tighter and gets hot, as a bike pump does. When it is hot enough, a new star shines.
text.vi: Trước hết, trọng lực kéo mọi thứ lại gần nhau, cả hạt khí và bụi nhỏ. Vũ trụ có những đám mây khí và bụi khổng lồ, gọi là tinh vân. Trọng lực kéo đám mây thành từng cục. Mỗi cục bị ép chặt, nóng lên như cái bơm xe đạp. Đủ nóng thì ngôi sao mới toả sáng.
image.brief: [ảnh] Cột Trụ Sáng Tạo trong tinh vân Đại Bàng, ảnh Hubble năm 2014 (NASA, phạm vi công cộng): ba cột khí và bụi nâu sẫm trên nền khí xanh lam, vàng cam; cắt 3:2 giữ đỉnh và thân ba cột, không chữ. Từ khoá tìm ảnh (EN): Pillars of Creation Eagle Nebula
image.alt.en: Tall clouds of gas and dust in space
image.alt.vi: Những cột mây khí và bụi cao vút trong vũ trụ
> [CẦN KIỂM] (1) Sao hình thành khi trọng lực làm những vùng đặc của đám mây khí và bụi co lại; khi lõi đủ nóng và đặc, phản ứng tổng hợp hạt nhân bắt đầu. (2) Trong các cột của tinh vân Đại Bàng có sao đang hình thành. Nguồn (chưa mở): NASA Science, "Stars", https://science.nasa.gov/universe/stars/ ; NASA, "Pillars of Creation" (Webb, 2022).
> "A clump squeezes tighter and gets hot" là đơn giản hoá (cục khí nóng lên khi bị ép lại); người duyệt chuyên môn xem.
> [CẦN KIỂM] So sánh mới: đám khí bị ép chặt thì nóng lên như cái bơm xe đạp khi bơm (nén khí thì nóng). Một phần nóng của bơm xe đạp còn do ma sát của pít-tông, nhưng ý lõi là nén. Nguồn: NASA Science, "Stars", https://science.nasa.gov/universe/stars/ (chưa mở); bơm xe đạp: chưa có nguồn, cần người có chuyên môn xem có chấp nhận làm phép so.
> Một ý: sao bắt đầu từ khí và bụi bị trọng lực gom. "First" nối từ đoạn một; câu đầu "even tiny bits of gas and dust" có sẵn từ của ý chính một (K1: điều bé đã học ở Khởi động w1, không thuật ngữ). Tên "nebulas" đứng sau lời tả (K3). Câu sự kiện mới / câu đỡ: 3 / 2.

#### paragraph read_p3
text.en: Lava shines because it is very hot. A star shines for the same reason. But lava cools fast. A star does not. Deep inside a star, tiny bits of gas join together. When they join, they give out heat and light. This gas is its **fuel**, so it slowly runs low.
text.vi: Dung nham sáng vì rất nóng. Sao cũng sáng vì lý do đó. Nhưng dung nham nguội rất nhanh. Sao thì không. Sâu trong ngôi sao, những hạt khí nhỏ xíu ghép vào nhau. Khi ghép lại, chúng toả ra nhiệt và ánh sáng. Khí ấy là nhiên liệu của sao, nên nó hao dần.
image.brief: [ảnh] Mặt Trời chụp từ vũ trụ bằng kính thiên văn SDO của NASA ở ánh sáng tử ngoại (AIA 304, màu cam đỏ, bề mặt lấm tấm), trọn đĩa trên nền đen, cắt nhẹ trên dưới; không chữ, không logo. NASA phạm vi công cộng. Khác ảnh `explore_star` (tàu STEREO) của Discoverer dùng ở lựa chọn `w2_sun`. Từ khoá tìm ảnh (EN): Sun SDO 304 angstrom full disk
image.alt.en: The Sun glowing orange-red, seen from space
image.alt.vi: Mặt Trời rực đỏ cam nhìn từ vũ trụ
> [CẦN KIỂM] Trong lõi sao, hạt khí nhỏ xíu ghép lại và toả nhiệt, ánh sáng (thực ra là hạt nhân hiđrô ghép thành hê-li; chữ cho trẻ không nói tên). Nguồn: NASA Science, "Sun: Facts", https://science.nasa.gov/sun/facts/ (chưa mở).
> [CẦN KIỂM] So sánh mới: dung nham sáng vì rất nóng, ngôi sao sáng cùng lý do (vật rất nóng thì phát sáng). Đúng ở điểm "nóng nên sáng"; khác ở chỗ sao nóng hơn rất nhiều và sao không phải đá nóng chảy. Câu "A star does not" nói chỗ khác. Nguồn: NASA Space Place, "Why Do Stars Have Different Colors?" (chưa mở).
> [CẦN KIỂM] So sánh mới: "Dung nham nguội rất nhanh, ngôi sao thì không" ("nhanh" là tương đối; sao nguội rất chậm vì lõi liên tục toả nhiệt). Nguồn: USGS, "Lava flows" (chưa mở).
> [CẦN KIỂM] "Khí ấy là nhiên liệu của sao, nên nó hao dần": chính xác hơn là khí ở phần giữa (chủ yếu hiđrô) hao dần, không phải mọi khí của sao. Đơn giản hoá; người duyệt xem. Từ "nhiên liệu" không có nghĩa sao đốt cháy như xăng (bài không dùng "cháy", đúng `_topic.md`); cần người duyệt xác nhận bé không suy ra "sao cháy như xăng".
> Lối thoát K4 (1.1): ý "hạt khí nhỏ xíu ghép lại" không có so sánh an toàn; bài tả kết quả bé hình dung được (ghép lại thì toả nhiệt và ánh sáng), không đòi hiểu cơ chế. Một ý: vì sao sao cứ sáng và vì sao nó hao dần. Câu sự kiện mới / câu đỡ: 3 / 4. Bỏ "bốn tỉ rưỡi năm" (K16).
> Giọng đọc: nghe thử "nhiên liệu", "dung nham".

#### think read_think_swell
label.en: It grows huge and turns red
label.vi: To lên rất nhiều và ngả màu đỏ
image.brief: [hình vẽ] Giấy cắt style E (SK-103), nền vũ trụ chàm sẫm, khung tròn: một ngôi sao đỏ cam rất to, phình gần chạm mép khung, quầng đỏ nhạt. Không mũi tên, không chữ, không số. Ba lựa chọn Dừng lại nghĩ cùng khung, cùng tâm, chỉ khác ngôi sao. Từ khoá tìm ảnh (EN): red giant star swelling
image.alt.en: A huge, swollen red star
image.alt.vi: Một ngôi sao đỏ phình rất to

#### think read_think_out
label.en: It goes dark at once
label.vi: Tắt ngay lập tức
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: giữa khung chỉ còn một vòng tròn giấy chàm tối hơn nền một chút, không sáng, không quầng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dark dead star
image.alt.en: A dark, unlit circle where a star was
image.alt.vi: Một vòng tròn tối ở chỗ ngôi sao từng sáng

#### think read_think_same
label.en: It shines the same forever
label.vi: Sáng mãi như cũ
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: một ngôi sao vàng nhạt cỡ vừa có quầng, giống hệt lúc đầu. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): yellow star glowing
image.alt.en: A yellow star shining just as before
image.alt.vi: Ngôi sao vàng vẫn sáng như trước
> Ba hình là kết quả, không chấm; đoạn bốn trả lời. Câu hỏi tám từ, lựa chọn dài nhất sáu từ. Chữ lựa chọn đổi, ảnh giữ (ba hình không đổi chủ thể).

#### paragraph read_p4
text.en: A car stops when its fuel runs low. A star like the Sun does not stop. It changes. First, the star grows very big and turns red. We call it a **red giant**{red_giant}. Later, it puffs its outer gas into space. Only a small, hot centre is left.
text.vi: Xe ô tô dừng lại khi nhiên liệu sắp hết. Ngôi sao như Mặt Trời thì không dừng. Nó đổi khác. Trước hết, ngôi sao to lên rất nhiều và ngả sang màu đỏ. Ta gọi đó là sao khổng lồ đỏ. Sau đó, nó thổi lớp khí ngoài ra vũ trụ. Chỉ còn lại một lõi nhỏ và nóng.
image.brief: [ảnh] Tinh vân Chiếc Nhẫn (M57) ảnh Hubble năm 2013 (NASA, phạm vi công cộng), thấy trọn: vòng khí sáng nhiều màu bao quanh chấm sao lùn trắng ở giữa, nền đen; cắt nhẹ trên dưới, không chữ. Từ khoá tìm ảnh (EN): Ring Nebula M57 Hubble
image.alt.en: A glowing ring of gas around a tiny white star
image.alt.vi: Vòng khí sáng bao quanh một ngôi sao trắng nhỏ
> [CẦN KIỂM] Sao như Mặt Trời khi nhiên liệu ở phần giữa sắp hết thì phình to và ngả đỏ (sao khổng lồ đỏ), thổi lớp ngoài ra vũ trụ, còn lại phần giữa nhỏ và nóng. Nguồn: NASA Science, "Stars" (Star life cycle); NASA, "Webb Captures Detailed Beauty of Ring Nebula" (2023) (chưa mở). Bỏ "mười tỉ năm" (K16).
> [CẦN KIỂM] So sánh mới: xe ô tô dừng khi hết nhiên liệu, sao như Mặt Trời thì không dừng mà đổi khác. Đúng ở điểm "dùng dần, cạn thì đổi"; khác ở chỗ sao không đốt cháy như xe (câu "does not stop" nói chỗ khác). Nguồn: NASA Science, "Stars" (chưa mở).
> Câu đầu đoạn là cảnh quen (K1) có sẵn "fuel, run, low" của ý chính ba. Tên "red giant" đứng sau lời tả "grows very big and turns red" (K3). Một ý: sao như Mặt Trời hết nhiên liệu thì đổi khác. Câu sự kiện mới / câu đỡ: 3 / 4 (hai câu "We call it…" và "It changes" là câu đỡ). Bỏ "sao lùn trắng": phần còn lại tả bằng "a small, hot centre".

#### paragraph read_p5
text.en: But a big truck uses fuel faster than a small car. A big star does too, so it dies sooner. At the end, it explodes and throws its gas into space. We call this a **supernova**. Later, gravity can pull that gas into new stars. No star lives forever.
text.vi: Nhưng xe tải to dùng nhiên liệu nhanh hơn xe nhỏ. Sao lớn cũng vậy, nên nó tàn sớm hơn. Đến cuối, nó nổ và tung khí ra vũ trụ. Ta gọi vụ nổ ấy là siêu tân tinh. Sau này, trọng lực có thể kéo khí ấy lại thành sao mới. Không sao nào sống mãi.
image.brief: [ảnh] Tàn tích siêu tân tinh Cassiopeia A, ảnh ghép Chandra, NuSTAR, Hubble, Webb (NASA, phạm vi công cộng): vỏ khí tròn méo nhiều màu trên nền đen; không chữ. **Không** dùng tinh vân Con Cua (để thẻ thưởng). Từ khoá tìm ảnh (EN): Cassiopeia A supernova remnant composite
image.alt.en: A colourful shell of gas from an exploded star
image.alt.vi: Vỏ khí nhiều màu do một ngôi sao nổ để lại
fact.en: For a few weeks, one supernova can outshine a whole galaxy of stars!
fact.vi: Trong vài tuần, một siêu tân tinh có thể sáng hơn cả một thiên hà đầy sao!
> [CẦN KIỂM] (1) Sao nặng hơn Mặt Trời khoảng tám lần trở lên kết thúc bằng siêu tân tinh; sao càng nặng dùng nhiên liệu càng nhanh nên sống càng ngắn. (2) Siêu tân tinh có thể sáng ngang hoặc hơn cả thiên hà chứa nó trong vài tuần (`fact`). (3) Khí từ vụ nổ sau này có thể tụ lại thành sao mới (hoà với khí khác; đúng ở mức "có thể"). Nguồn: NASA Space Place, "What Is a Supernova?", https://spaceplace.nasa.gov/supernova/en/ ; NASA Science, "Stars"; NASA, "Cassiopeia A" (chưa mở). `fact` không trùng `fact` thẻ thưởng.
> [CẦN KIỂM] So sánh mới: xe tải to dùng nhiên liệu nhanh hơn xe nhỏ, sao lớn cũng dùng nhanh hơn sao nhỏ (điểm giống: nhiều nhiên liệu hơn nhưng cạn nhanh hơn). Nguồn: NASA Imagine the Universe, "Stars" (chưa mở).
> SK-130: bỏ câu "Much of the stuff in your body was made inside old stars!" (ý thứ hai, thêm một câu hỏi nữa) và "and planets" (đoạn mới chỉ nói sao mới); nếu Duy muốn giữ câu về cơ thể thì đưa thành `fact` thay câu cũ. `fact` (outshine a whole galaxy) giữ nguyên, hiện ở mẩu giấy riêng. Câu đầu đoạn là cảnh quen nối "But" với đoạn bốn (K1, K5). Một ý: sao lớn dùng nhiên liệu nhanh nên tàn sớm. Câu sự kiện mới / câu đỡ: 3 / 3. Câu "No star lives forever." trả lời câu hỏi trục.

### new_words
id: d62ffed8-a3cc-4b84-be37-379d4206a394
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: nebula, red_giant, supernova, fuel

## Chơi

> Ráp hàng `arrange_board` / `row` (khớp `thinking_tool: sequence`): đời một ngôi sao cỡ Mặt Trời, năm ô, ô một đặt sẵn (tinh vân), bé đặt bốn thẻ: cục khí co lại → ngôi sao toả sáng → sao khổng lồ đỏ → lõi nhỏ và nóng. Chế độ `check_all`.
> SK-130: thẻ cuối đổi nhãn "White dwarf" thành "Small hot centre" (bỏ thuật ngữ, K14); ảnh thẻ giữ. `feedback` hai thẻ và `messages.done` đổi theo (không còn "hydrogen", "white dwarf"). Chuỗi Chơi đúng thứ tự đoạn bốn.
> Năm thẻ là giấy cắt style E cùng một khung nền vũ trụ chàm (một kiểu hình, vuông một trên một), vì không có ảnh thật cùng kiểu cho cục khí đang co và sao khổng lồ đỏ. Không nhãn mũi tên, không số đo: bậc 1 (`_topic.md` Lộ trình).
> Câu q4 `order_sequence` xếp câu chuyện của **sao rất lớn** (đám mây → sao lớn → siêu tân tinh → sao mới), khác chuỗi này; hình q4 là khung dọc khác, không dùng lại thẻ Chơi.

### arrange
id: 2739f001-e6ac-4df5-9f9d-d079777f98cd
type: arrange_board
version: 1
layout: row
prompt.en: How does a star like the Sun change? Put its life in order.
prompt.vi: Một ngôi sao như Mặt Trời thay đổi thế nào? Em xếp đời của nó theo thứ tự nhé.
fixed: arrange_s1
messages.start.en: The nebula comes first. What does gravity do to it next?
messages.start.vi: Tinh vân đứng đầu tiên. Tiếp theo, trọng lực làm gì với nó?
messages.done.en: Yes! Cloud, clump, shining star, red giant, then a small hot centre.
messages.done.vi: Đúng rồi! Đám mây, cục khí, ngôi sao sáng, sao khổng lồ đỏ, rồi lõi nhỏ và nóng.

#### slot arrange_s1
answer: arrange_nebula

#### slot arrange_s2
answer: arrange_clump

#### slot arrange_s3
answer: arrange_star

#### slot arrange_s4
answer: arrange_giant

#### slot arrange_s5
answer: arrange_dwarf

#### card arrange_nebula
label.en: Nebula
label.vi: Tinh vân
image.brief: [hình vẽ] Giấy cắt style E (SK-103), thẻ vuông, nền vũ trụ chàm sẫm: một đám mây giấy xếp lớp tím nhạt, hồng nhạt và nâu, mép mềm, vài chấm sao nhỏ phía sau. Không mũi tên, không chữ. Năm thẻ Chơi cùng nền, cùng cỡ khung, vật ở giữa. Từ khoá tìm ảnh (EN): nebula gas dust cloud
image.alt.en: A soft cloud of gas and dust in space
image.alt.vi: Đám mây khí và bụi mềm trong vũ trụ

#### card arrange_clump
label.en: Shrinking clump
label.vi: Cục khí co lại
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng nền: một cục khí tròn méo màu nâu cam sẫm, lõi hơi đỏ ấm nhưng chưa sáng, xung quanh là những mảnh mây mỏng xoắn về phía cục. Không quầng sáng, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): protostar forming in gas clump
image.alt.en: A dark, warm clump inside swirling gas
image.alt.vi: Một cục khí tối, ấm giữa làn khí xoắn
feedback.en: Gravity squeezes part of the cloud first. It is not shining yet.
feedback.vi: Trọng lực ép một phần đám mây trước. Nó chưa toả sáng.

#### card arrange_star
label.en: Shining star
label.vi: Ngôi sao toả sáng
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng nền: một ngôi sao vàng nhạt cỡ vừa có quầng sáng tròn, trên nền chàm trong, không còn mây. Không mũi tên, không chữ, không vẽ mặt. Từ khoá tìm ảnh (EN): yellow star like the Sun
image.alt.en: A yellow star shining steadily
image.alt.vi: Một ngôi sao vàng sáng đều
feedback.en: This star shines steadily for a very long time, like the Sun today.
feedback.vi: Ngôi sao này sáng đều rất lâu, giống Mặt Trời bây giờ.

#### card arrange_giant
label.en: Red giant
label.vi: Sao khổng lồ đỏ
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng nền: một ngôi sao đỏ cam rất to, chiếm gần hết thẻ, quầng đỏ nhạt, mép hơi gợn. Không mũi tên, không chữ. Khác `read_think_swell` (khung tròn) ở khung và màu nền. Từ khoá tìm ảnh (EN): red giant star
image.alt.en: A huge red-orange star filling the space
image.alt.vi: Ngôi sao đỏ cam khổng lồ choán gần hết khung
feedback.en: A star grows like this only when its fuel runs low.
feedback.vi: Ngôi sao chỉ to lên thế này khi nhiên liệu sắp hết.

#### card arrange_dwarf
label.en: Small hot centre
label.vi: Lõi nhỏ và nóng
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng nền: một chấm sao trắng rất nhỏ ở giữa, quanh nó là một vòng khí mỏng nhạt màu xanh lam và hồng đang loang ra. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): white dwarf planetary nebula
image.alt.en: A tiny white star inside a fading ring of gas
image.alt.vi: Chấm sao trắng nhỏ giữa vòng khí đang nhạt dần
feedback.en: This small, hot centre is what is left at the very end.
feedback.vi: Lõi nhỏ và nóng này là thứ còn lại ở chặng cuối cùng.
> `feedback` nói điều thấy hay điều phải xảy ra trước, không nói ô số mấy. `prompt` mười ba từ (hai câu, tám và năm), `start` mười từ, `done` mười một từ; `feedback` dài nhất mười hai từ (lõi nhỏ và nóng). Câu hỏi cùng nghĩa, `version` giữ.

## Quiz

> Hình tư duy: sequence (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `fill_blank_bank` (q1), `true_false` (q2; q6 lời Na), `single_choice` bốn lựa chọn (q3, q5), `order_sequence` (q4, format bắt buộc của chủ đề). Một câu misconception: q6 `stars_never_change`.
> Kiểu hình: q1 toàn ảnh thật (vũ trụ, trời đêm); q2, q6 một ảnh thật; q3, q4, q5 toàn giấy cắt.

### q1
id: e3bab835-ce4b-491d-86ea-c3571e190e4b
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A sky full of stars above dark mountains
image.alt.vi: Bầu trời đầy sao trên dãy núi tối
sentence.en: A giant cloud of gas and dust in space is called a {1}.
sentence.vi: Một đám mây khí và bụi khổng lồ trong vũ trụ được gọi là một {1}.
answers: q1_nebula
hint.en: Think about where new stars are born.
hint.vi: Em nghĩ xem những ngôi sao mới ra đời ở đâu.
explanation_correct.en: Yes. Gravity squeezes this cloud, so new stars can begin there.
explanation_correct.vi: Đúng rồi. Trọng lực ép đám mây này, nên sao mới có thể bắt đầu ở đó.
explanation_wrong.en: The word is nebula. New stars form inside these clouds.
explanation_wrong.vi: Từ cần điền là tinh vân. Sao mới hình thành trong những đám mây này.
> Câu Từ mới (SK-047): ô trống là từ core `nebula`; câu không chứa gốc từ. Bốn thẻ là danh từ số ít, cùng là ảnh chụp thật. Hình câu hỏi app ẩn. SK-130: dựa trên đoạn hai (K10); `explanation_correct` thêm lý do (K13); chữ cùng nghĩa, `version` giữ. Cả bài chỉ một câu "định nghĩa → tên" (q1) ở Quiz, Khởi động không có (K11).

#### bank q1_nebula
label.en: nebula
label.vi: tinh vân
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Tall clouds of gas and dust in space
image.alt.vi: Những cột mây khí và bụi cao vút trong vũ trụ

#### bank q1_galaxy
label.en: galaxy
label.vi: thiên hà
feedback.en: A galaxy is a huge group of stars, not a single cloud.
feedback.vi: Thiên hà là một nhóm sao khổng lồ, không phải một đám mây.
image.brief: [ảnh] Thiên hà xoắn ốc M101 nhìn thẳng, ảnh Hubble (NASA, phạm vi công cộng): lõi vàng sáng, nhánh xoắn xanh lam lấm tấm, nền đen; không chữ. Bài 3, bài 4, bài 6 dùng lại ảnh này. Từ khoá tìm ảnh (EN): M101 spiral galaxy Hubble face-on
image.alt.en: A spiral galaxy with a bright yellow middle
image.alt.vi: Thiên hà xoắn ốc có lõi vàng sáng

#### bank q1_planet
label.en: planet
label.vi: hành tinh
feedback.en: A planet is a big round world that circles a star.
feedback.vi: Hành tinh là một thế giới tròn lớn đi quanh một ngôi sao.
image.brief: [ảnh] Chép nguyên ảnh `explore_mars` của Discoverer bài `he-mat-troi/cac-hanh-tinh-da`, giữ crop và credit: Sao Hoả đỏ cam chụp bằng Hubble năm 2003 (NASA, phạm vi công cộng), có chỏm băng trắng. Từ khoá tìm ảnh (EN): Mars Hubble 2003 polar cap
image.alt.en: Red-orange Mars
image.alt.vi: Sao Hoả đỏ cam

#### bank q1_comet
label.en: comet
label.vi: sao chổi
feedback.en: A comet is a small ball of ice and dust with a tail.
feedback.vi: Sao chổi là một khối băng và bụi nhỏ, có đuôi.
image.brief: [ảnh] Chép nguyên ảnh `explore_comet` của Discoverer bài `he-mat-troi/sao-choi-thien-thach-va-sao-bang`, giữ crop và credit: sao chổi McNaught trên chân trời lúc chạng vạng (ESO/Sebastian Deiries, CC BY 4.0). Bài 3 trỏ tới mục này. Từ khoá tìm ảnh (EN): Comet McNaught twilight ESO
image.alt.en: A fuzzy light with a long glowing tail
image.alt.vi: Đốm sáng mờ có cái đuôi dài phát sáng
> `q1_planet` dùng Sao Hoả (không dùng Sao Mộc, đã là lựa chọn w2) để một ảnh hiện một lần trong lượt.

### q2
id: a759b5c3-004f-49cd-b037-5247a89f2fec
format: true_false
version: 1
dok: 2
prompt.en: A star shines because it reflects light from the Sun.
prompt.vi: Ngôi sao sáng là vì nó phản chiếu ánh sáng của Mặt Trời.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: The Sun glowing orange-red, seen from space
image.alt.vi: Mặt Trời rực đỏ cam nhìn từ vũ trụ
answer: false
hint.en: Think about why lava shines in the dark.
hint.vi: Em nghĩ xem vì sao dung nham sáng trong bóng tối.
explanation_correct.en: A star makes its own light. It is very hot, like lava, only much hotter.
explanation_correct.vi: Ngôi sao tự tạo ra ánh sáng. Nó rất nóng, giống dung nham, chỉ là nóng hơn nhiều.
explanation_wrong.en: This is false. A star is very hot, like lava, so it makes its own light.
explanation_wrong.vi: Câu này sai. Ngôi sao rất nóng, như dung nham, nên tự tạo ra ánh sáng.
feedback_true.en: The Moon only reflects sunlight, but a star is hot like lava.
feedback_true.vi: Mặt Trăng chỉ hắt lại ánh nắng, còn ngôi sao nóng như dung nham.
> DOK 2, dựa trên đoạn ba (dung nham sáng vì nóng, sao cùng lý do; K10), so sao với Mặt Trăng (Discoverer *Hệ Mặt Trời*). Đáp án Sai: `explanation_correct` đứng một mình (thẻ ôn) và nói vì sao (K13). SK-130: chỉ đổi gợi ý, giải thích, `feedback` (cùng nghĩa), `version` giữ. Hint trỏ cảnh quen, không trỏ đáp án (K12, SK-047).

### q3
id: 903f7b4a-f0f9-48f3-b627-8b469e7bb538
format: single_choice
version: 2
dok: 2
prompt.en: What pulls the gas and dust of a nebula into clumps?
prompt.vi: Điều gì kéo khí và bụi của tinh vân lại thành từng cục?
image.brief: Dùng lại hình `arrange_nebula`.
image.alt.en: A soft cloud of gas and dust in space
image.alt.vi: Đám mây khí và bụi mềm trong vũ trụ
hint.en: Think about why a ball falls when you let it go.
hint.vi: Em nghĩ xem vì sao quả bóng rơi xuống khi em thả tay.
explanation_correct.en: Yes. Gas has mass, so gravity pulls it together into clumps.
explanation_correct.vi: Đúng rồi. Khí có khối lượng, nên trọng lực kéo nó lại thành từng cục.
explanation_wrong.en: The answer is gravity. Every speck of gas pulls on the others.
explanation_wrong.vi: Đáp án là trọng lực. Mỗi hạt khí đều kéo các hạt khác.
> DOK 2, dựa trên đoạn hai (trọng lực kéo đám mây thành từng cục; K10): áp ý "mọi vật có khối lượng đều kéo" (Khởi động w1) vào đám mây khí. Bốn lựa chọn giấy cắt cùng khung tròn nền chàm, mỗi hình một biểu tượng, không hình nào vẽ cục khí đang co (để không lộ). Hình câu hỏi app ẩn.
> SK-130: **`version` 1 → 2**: bỏ hai lựa chọn `q3_fusion` (thuật ngữ không còn dạy) và `q3_spin` (lựa chọn lấp chỗ, K11), thêm `q3_wind` và `q3_magnet` (hai ý bé có thể nghĩ thật: gió gom mây, lực kéo quen của nam châm). Hint trỏ cảnh quen thả quả bóng (K12; hình lựa chọn đúng là quả táo, không nhắc "bóng" nên không lộ).

#### option q3_gravity
correct: true
label.en: Gravity
label.vi: Trọng lực
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung tròn nền chàm: một quả táo đỏ đang rơi xuống bãi cỏ, ba bản nối nhau từ trên xuống, bản trên mờ nhất. Không mũi tên, không chữ, không cây, không người. Bốn lựa chọn q3 cùng khung tròn, cùng nền. Từ khoá tìm ảnh (EN): apple falling gravity
image.alt.en: An apple falling towards the grass
image.alt.vi: Quả táo đang rơi xuống bãi cỏ

#### option q3_wind
correct: false
feedback.en: Wind is air that moves. Space has almost no air.
feedback.vi: Gió là không khí chuyển động. Vũ trụ gần như không có không khí.
label.en: Wind
label.vi: Gió
image.brief: [hình vẽ] **Mới (SK-130).** Giấy cắt style E, cùng khung tròn nền chàm với ba lựa chọn còn lại: một chiếc lá giấy xanh bị gió thổi nghiêng bay lên, kèm vài dải giấy xanh nhạt cong lượn quanh lá (gió), không có nền cỏ hay cây, không người. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): leaf blown by wind paper cut
image.alt.en: A leaf blown sideways by the wind
image.alt.vi: Chiếc lá bị gió thổi bay nghiêng

#### option q3_magnet
correct: false
feedback.en: A magnet pulls only some metals. It does not pull gas and dust.
feedback.vi: Nam châm chỉ hút một số kim loại. Nó không hút khí và bụi.
label.en: A magnet
label.vi: Nam châm
image.brief: [hình vẽ] **Mới (SK-130).** Giấy cắt style E, cùng khung tròn nền chàm: một thanh nam châm hình móng ngựa đỏ, hai đầu bạc, đang hút ba chiếc đinh nhỏ về phía mình; không vẽ chữ N, S trên nam châm, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): horseshoe magnet attracting nails paper cut
image.alt.en: A horseshoe magnet pulling in three nails
image.alt.vi: Nam châm hình móng ngựa hút ba chiếc đinh

#### option q3_sunlight
correct: false
feedback.en: Sunlight warms things, but it cannot pull gas and dust together.
feedback.vi: Ánh nắng làm ấm mọi vật, nhưng không kéo khí và bụi lại với nhau được.
label.en: Sunlight
label.vi: Ánh nắng Mặt Trời
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn: những dải nắng vàng nhạt chiếu xiên qua khung xuống một mảng cỏ xanh. Không thấy đĩa Mặt Trời, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): sunbeams on green grass
image.alt.en: Beams of sunlight shining onto grass
image.alt.vi: Những dải nắng chiếu xuống bãi cỏ
> Lựa chọn `q3_sunlight`: tinh vân ở rất xa Mặt Trời; ánh sáng của sao gần có thể ép khí, nhưng lực gom khí thành sao là trọng lực. Feedback giữ ý đơn giản; người duyệt chuyên môn xem.

### q4
id: 7a051850-a3ab-44f7-a180-c63f5010c674
format: order_sequence
version: 2
dok: 2
prompt.en: Put the story of a very big star in order.
prompt.vi: Em xếp câu chuyện của một ngôi sao rất lớn theo thứ tự.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: A colourful shell of gas from an exploded star
image.alt.vi: Vỏ khí nhiều màu do một ngôi sao nổ để lại
answer: q4_cloud, q4_blue, q4_supernova, q4_new
hint.en: Start with the cloud. Then think of the big truck that used its fuel fast.
hint.vi: Em bắt đầu từ đám mây. Rồi em nhớ chiếc xe tải to dùng nhiên liệu nhanh.
explanation_correct.en: A big star uses its fuel fast, so it ends in an explosion. Its gas can then become new stars.
explanation_correct.vi: Sao lớn dùng nhiên liệu nhanh, nên nó kết thúc bằng một vụ nổ. Khí của nó sau đó có thể thành sao mới.
explanation_wrong.en: The order is cloud, big star, explosion, new stars. It uses its fuel fast, so it ends sooner.
explanation_wrong.vi: Thứ tự là đám mây, sao lớn, vụ nổ, rồi sao mới. Sao lớn dùng nhiên liệu nhanh nên tàn sớm.
> DOK 2, dựa trên đoạn hai (đám mây khí và bụi) và đoạn năm (sao lớn dùng nhiên liệu nhanh, nổ, khí thành sao mới; K10): chuỗi chỉ dùng điều đoạn đã kể, khác chuỗi Chơi (đời sao như Mặt Trời). Format `order_sequence` bắt buộc của chủ đề. Bốn thẻ giấy cắt khung dọc khoảng 0,72 trên 1 (luật khung 2), cùng nền chàm, không dùng lại thẻ Chơi. Hình câu hỏi là ảnh thật (một kiểu riêng với thẻ, không phải lựa chọn); `alt` không nói thứ tự.
> SK-130: **`version` 1 → 2** (đổi chuỗi đáp án và nhãn thẻ). Bỏ thẻ `q4_supergiant` (đoạn đọc không nói siêu sao khổng lồ đỏ), thêm `q4_new`; `q4_blue` đổi nhãn thành "A big star using fuel fast" (ảnh sao xanh lam to giữ, đổi `alt`). `explanation_correct`/`wrong` mỗi câu có lý do và đứng một mình được (K13).
> [CẦN KIỂM] Chuỗi "đám mây → sao lớn → siêu tân tinh → sao mới từ khí đó" đúng ở mức "có thể" (khí hoà với khí khác trong tinh vân). Nguồn: NASA Space Place, "What Is a Supernova?" (chưa mở).

#### item q4_cloud
label.en: A cloud of gas and dust
label.vi: Đám mây khí và bụi
image.brief: [hình vẽ] Giấy cắt style E (SK-103), thẻ dọc khoảng 0,72 trên 1, nền vũ trụ chàm sẫm: một đám mây khí cao, xếp lớp tím và nâu, đứng dọc như cột. Không mũi tên, không chữ. Bốn thẻ cùng nền, cùng khung dọc; khác thẻ Chơi `arrange_nebula` (mây ngang, vuông). Từ khoá tìm ảnh (EN): tall nebula gas pillar
image.alt.en: A tall cloud of gas and dust
image.alt.vi: Một đám mây khí và bụi cao

#### item q4_blue
label.en: A big star using fuel fast
label.vi: Một ngôi sao lớn dùng nhiên liệu nhanh
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung dọc: một ngôi sao xanh lam nhạt lớn, quầng trắng xanh chói. Không mũi tên, không chữ. **SK-130: giữ nguyên hình, chỉ đổi nhãn và `alt`** (thẻ này giờ là "ngôi sao lớn", không nói màu). Từ khoá tìm ảnh (EN): massive blue star
image.alt.en: A big, bright star
image.alt.vi: Một ngôi sao lớn và chói

#### item q4_supernova
label.en: A supernova explosion
label.vi: Vụ nổ siêu tân tinh
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung dọc: một chấm sáng trắng chói ở giữa, quanh là nhiều tia giấy vàng, cam, đỏ toả ra mọi phía và vòng khí loang. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): supernova explosion illustration
image.alt.en: A blinding flash with gas bursting outwards
image.alt.vi: Một chớp sáng chói, khí bắn tung ra mọi phía

#### item q4_new
label.en: New stars form from the gas
label.vi: Những ngôi sao mới hình thành từ khí đó
image.brief: [hình vẽ] **Mới (SK-130).** Giấy cắt style E, cùng khung dọc khoảng 0,72 trên 1 và cùng nền chàm với ba thẻ kia: một đám khí sáng mờ tím và hồng loang ở giữa thẻ, trong đó có ba bốn ngôi sao nhỏ mới sáng (đĩa giấy vàng nhạt và trắng, có quầng). Khác thẻ `q4_cloud` (đám mây cao, tối, chưa có sao) ở chỗ có sao sáng bên trong. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): new stars forming in glowing gas cloud
image.alt.en: Small new stars shining inside a glowing gas cloud
image.alt.vi: Vài ngôi sao nhỏ mới sáng trong đám khí sáng
> Từ "supergiant" và thẻ `q4_supergiant` đã bỏ (SK-130).

### q5
id: 3ff01231-5cbb-435a-8a1a-8c81432f4729
format: single_choice
version: 1
dok: 3
prompt.en: Two stars form together. One has far more mass. Which dies first, and why?
prompt.vi: Hai ngôi sao hình thành cùng lúc. Một sao có khối lượng lớn hơn nhiều. Sao nào tàn trước, và vì sao?
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung ngang nền chàm: trong một đám mây khí tím nhạt, hai ngôi sao mới sáng cạnh nhau, một sao xanh lam to, một sao vàng cam nhỏ. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): two new stars in nebula
image.alt.en: A big blue star and a small orange star
image.alt.vi: Một sao xanh lam to và một sao cam nhỏ
hint.en: Think back to the big truck and the small car.
hint.vi: Em nhớ lại chiếc xe tải to và chiếc xe nhỏ.
explanation_correct.en: Yes. The big star is like the big truck. It uses fuel faster, so it dies sooner.
explanation_correct.vi: Đúng rồi. Sao lớn giống xe tải to. Nó dùng nhiên liệu nhanh hơn, nên tàn sớm hơn.
explanation_wrong.en: The big star dies first. It uses up its fuel far faster.
explanation_wrong.vi: Sao lớn tàn trước. Nó dùng hết nhiên liệu nhanh hơn rất nhiều.
> DOK 3 "chọn lý do đúng nhất": bé phải ghép đoạn năm (sao lớn dùng nhiên liệu nhanh) với điều trái trực giác (nhiều nhiên liệu hơn mà sống ngắn hơn). Mỗi lựa chọn là một kết luận kèm lý do. Bốn lựa chọn giấy cắt cùng khung với hình câu hỏi (đã bỏ mây), chỉ khác hai ngôi sao còn hay mất. Hình câu hỏi app ẩn; `alt` không nói đáp án.

#### option q5_big
correct: true
label.en: The big one: it uses fuel much faster
label.vi: Sao lớn: nó dùng nhiên liệu nhanh hơn nhiều
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung dọc 4:5 của ô bốn lựa chọn (hình câu hỏi khung 4:3), cùng nền chàm: bên trái một vỏ khí nhiều màu loang ra ở chỗ sao lớn từng đứng, bên phải sao vàng cam nhỏ vẫn sáng. Không mũi tên, không chữ. Bốn lựa chọn cùng khung, cùng chỗ đứng của hai sao. Từ khoá tìm ảnh (EN): supernova remnant beside small star
image.alt.en: Gas spreading out, a small orange star still shining
image.alt.vi: Khí loang ra, sao cam nhỏ vẫn sáng

#### option q5_small
correct: false
feedback.en: A small star has less fuel, but it uses it very slowly.
feedback.vi: Sao nhỏ có ít nhiên liệu hơn, nhưng dùng rất chậm.
label.en: The small one: it has less fuel
label.vi: Sao nhỏ: nó có ít nhiên liệu hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: bên trái sao xanh lam to vẫn sáng, bên phải chỉ còn một chấm trắng mờ nhỏ ở chỗ sao cam từng đứng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): blue star and faint white dwarf
image.alt.en: The big blue star shining, the small one faded
image.alt.vi: Sao xanh lam to còn sáng, sao nhỏ đã mờ

#### option q5_together
correct: false
feedback.en: Stars born together can live for very different lengths of time.
feedback.vi: Những ngôi sao sinh ra cùng lúc có thể sống dài ngắn rất khác nhau.
label.en: Both at once: they formed together
label.vi: Cùng lúc: chúng hình thành cùng nhau
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: cả hai chỗ chỉ còn vòng khí mờ, không sao nào sáng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): faint gas shells nebula remnants
image.alt.en: Two faint rings of gas, no stars shining
image.alt.vi: Hai vòng khí mờ, không sao nào sáng

#### option q5_never
correct: false
feedback.en: Every star runs low on fuel in the end.
feedback.vi: Ngôi sao nào rồi cũng sắp hết nhiên liệu.
label.en: Neither: their fuel lasts forever
label.vi: Không sao nào: nhiên liệu của chúng còn mãi
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: hai ngôi sao vẫn sáng y như hình câu hỏi, không còn đám mây. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): two shining stars
image.alt.en: Both stars still shining side by side
image.alt.vi: Cả hai ngôi sao vẫn sáng cạnh nhau
> SK-130: dựa trên đoạn năm (xe tải to dùng nhiên liệu nhanh hơn xe nhỏ, sao lớn cũng vậy nên tàn sớm; K10). `hint` đổi từ "how fast each star uses its fuel" (trỏ thẳng đáp án) sang trỏ so sánh xe tải và xe nhỏ (K12, SK-047); `explanation_correct` nói vì sao bằng xe tải (K13). Cùng câu hỏi và lựa chọn nên `version` giữ 1; ảnh giữ.
> [CẦN KIỂM] Sao càng nặng càng sống ngắn: sao khoảng mười lần Mặt Trời sống khoảng hai mươi triệu năm, sao lùn đỏ sống hàng trăm tỉ năm trở lên. Nguồn (chưa mở): NASA Science, "Stars"; NASA Imagine the Universe, "Stars". Lựa chọn `q5_never` chạm ý sai `stars_never_change` nhưng câu không gắn key (key ở q6).

### q6
id: decec12a-6f88-45f7-a1f0-1a56db9121bc
format: true_false
version: 1
dok: 3
misconception: stars_never_change
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: The stars look the same each night, so they do not change.
statement.vi: Đêm nào các ngôi sao cũng trông y như cũ, nên sao không thay đổi đâu.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A sky full of stars above dark mountains
image.alt.vi: Bầu trời đầy sao trên dãy núi tối
hint.en: Compare one night with a star's whole life.
hint.vi: Em so một đêm với cả cuộc đời của một ngôi sao.
explanation_correct.en: Stars do change, but very slowly. You cannot see a tree grow in one night, either.
explanation_correct.vi: Các ngôi sao có đổi khác, nhưng rất chậm. Em cũng không thấy cây lớn lên trong một đêm.
explanation_wrong.en: Stars are born, use up their fuel and end. That takes far longer than a human life.
explanation_wrong.vi: Sao ra đời, dùng hết nhiên liệu rồi tàn đi. Việc đó lâu hơn một đời người rất nhiều.
feedback_true.en: A tree looks the same tonight, too, but it still grows.
feedback_true.vi: Tối nay cây cũng trông y như hôm qua, nhưng nó vẫn lớn lên.
> DOK 3, dựa trên đoạn một (Na nói đúng điều đoạn một mở ra: sao đêm nào cũng như cũ) và đoạn bốn, năm (sao đổi khác, tàn đi; K10). Bắt lỗi lời Na (ý sai `stars_never_change`): Na lấy một bằng chứng thật để kết luận sai. Gợi ý so một đêm với cả đời sao, không trỏ đoạn nào (K12). `explanation_correct` đứng một mình (thẻ ôn), có so sánh cái cây (K13), không con số. Hình câu hỏi là tình huống Na nhìn (trời sao), hiện ở q6; q1 cũng dùng hình này nhưng bị ẩn, nên trong lượt hiện một lần. SK-130: chỉ đổi gợi ý, giải thích, `feedback` (cùng nghĩa), `version` giữ.
> [CẦN KIỂM] Ví dụ "cây cũng trông y như hôm qua nhưng vẫn lớn lên" chỉ so tốc độ đổi, không so cơ chế. Không cần nguồn; ghi để người duyệt xét bé có suy ra sao "lớn lên" như cây không.

## Câu hỏi mở

> Câu "Vì sao…" (DOK 3), nối ý chính ba (siêu tân tinh tung khí) với ý chính một (trọng lực gom khí thành sao). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: ad14da65-5612-4a78-9c87-e5743403bb05
type: open_response
version: 2
dok: 3
prompt.en: Why can a supernova help new stars to form?
prompt.vi: Vì sao một siêu tân tinh có thể giúp sao mới hình thành?
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung ngang nền chàm sẫm: một vỏ khí tròn méo nhiều lớp đỏ, cam, tím đang loang rộng ra từ một chấm trắng nhỏ ở giữa, vài sao xa phía sau. Không sao mới, không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): supernova remnant expanding gas shell
image.alt.en: A shell of gas spreading out from a tiny star
image.alt.vi: Vỏ khí loang rộng ra từ một chấm sao nhỏ
hints.1.en: Think about what a supernova throws out into space.
hints.1.vi: Em nghĩ xem siêu tân tinh tung những gì ra vũ trụ.
hints.2.en: Think about what gravity does to gas.
hints.2.vi: Em nghĩ xem trọng lực làm gì với khí.
sample.en: A supernova throws gas into space. Gravity slowly pulls this gas into clumps. The clumps can become new stars.
sample.vi: Siêu tân tinh tung khí ra vũ trụ. Trọng lực từ từ kéo khí ấy lại thành từng cục. Những cục đó có thể thành sao mới.
> Câu hỏi chín từ; câu mẫu mười chín từ (giới hạn bốn mươi). Hình là vỏ khí đang loang (điều bé thấy), không vẽ sao mới (lý do). SK-130: bỏ "and planets" (đoạn năm mới chỉ nói sao mới) nên **`version` 1 → 2**; ý trả lời nối đoạn năm (khí tung ra) với đoạn hai (trọng lực kéo thành cục).

#### point open_spread
text.en: Explosion spreads gas and dust
text.vi: Vụ nổ tung khí và bụi ra

#### point open_gravity
text.en: Gravity pulls it into clumps
text.vi: Trọng lực kéo lại thành cục

#### point open_new
text.en: Clumps become new stars
text.vi: Cục khí thành sao mới

## Từ vựng

> SK-130: ba từ core (nebula, red giant, supernova; Scientist ba tới năm, TEMPLATE mới) và một từ thêm `fuel` (tier extra, từ thường, không tính K14). Bốn từ. Cả bốn in đậm một lần ở phần Đọc; `red giant` in đậm dạng `**red giant**{red_giant}`. **Bỏ** từ `fusion` (id `cf2407f3-1fde-405d-aa46-98dd1700565f`) và `white_dwarf` (id `007e4403-ce1f-42ad-9bf3-5ab50c4a754e`): bài không còn dạy, ghi lý do ở Thảo luận SK-130. Thẻ từ và ảnh của hai từ gỡ khỏi bài (ảnh `read_p3`, `read_p4` vẫn dùng ở đoạn đọc).

### nebula
id: 3a3a5ae8-515a-43d4-a157-ebed4534a208
tier: core
term.en: nebula
term.vi: tinh vân
example.en: New stars are born inside a nebula.
example.vi: Những ngôi sao mới ra đời bên trong một tinh vân.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Tall clouds of gas and dust in space
image.alt.vi: Những cột mây khí và bụi cao vút trong vũ trụ

### red_giant
id: 02c62ac3-78f8-47fe-a77d-848483038a0f
tier: core
term.en: red giant
term.vi: sao khổng lồ đỏ
example.en: One day, far in the future, the Sun will become a red giant.
example.vi: Một ngày rất xa trong tương lai, Mặt Trời sẽ thành sao khổng lồ đỏ.
image.brief: Dùng lại hình `arrange_giant`.
image.alt.en: A huge red-orange star filling the space
image.alt.vi: Ngôi sao đỏ cam khổng lồ choán gần hết khung
> [CẦN KIỂM] Mặt Trời thành sao khổng lồ đỏ sau khoảng năm tỉ năm nữa. Nguồn (chưa mở): NASA Science, "Sun: Facts". Câu ví dụ nói "far in the future" để bé khỏi lo.

### supernova
id: c8805ca5-2031-4fc5-89e8-7bd4cbf6a3a5
tier: core
term.en: supernova
term.vi: siêu tân tinh
example.en: A supernova scatters gas far out into space.
example.vi: Một siêu tân tinh tung khí ra rất xa vào vũ trụ.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: A colourful shell of gas from an exploded star
image.alt.vi: Vỏ khí nhiều màu do một ngôi sao nổ để lại

### fuel
id: e8dba1a5-cd03-4852-8270-3422b21f7581
tier: extra
term.en: fuel
term.vi: nhiên liệu
example.en: A car stops when its fuel runs low.
example.vi: Xe ô tô dừng lại khi nhiên liệu sắp hết.
image.brief: [hình vẽ] **Mới (SK-130).** Giấy cắt style E, thẻ từ vuông nền kem: một chiếc xe máy nhỏ đứng cạnh cột bơm xăng, vòi bơm cắm vào bình xăng của xe; không logo, không chữ, không số, không người. Từ khoá tìm ảnh (EN): motorbike at petrol pump paper cut
image.alt.en: A motorbike filling up at a petrol pump
image.alt.vi: Xe máy đang đổ xăng ở cột bơm
> Từ thường (Movers/Flyers gần như chưa có), tier extra, không tính K14 (luật đếm 1.1). Ví dụ lấy lại câu đầu đoạn bốn. Xe máy ở trạm xăng là cảnh quen với bé Việt Nam; "nhiên liệu" ở đây là xăng của xe, không gợi "cháy" cho sao.

## Thưởng

### crab_nebula
id: 9e60e466-423e-444b-956a-115366eed96d
set: universe
rarity: rare
name.en: Crab Nebula
name.vi: Tinh vân Con Cua
tag.en: Left behind by an exploding star
tag.vi: Do một ngôi sao nổ để lại
fact.en: In 1054, people saw this star explode. It shone in the daytime sky for weeks!
fact.vi: Năm một nghìn không trăm năm mươi tư, người ta thấy ngôi sao này nổ. Nó sáng trên bầu trời ban ngày suốt mấy tuần!
image.brief: [ảnh] Tinh vân Con Cua (M1), ảnh ghép Hubble (NASA, ESA, J. Hester, A. Loll; Commons ghi phạm vi công cộng): đám khí bầu dục với những sợi đỏ cam đan nhau quanh vùng xanh lam nhạt, nền đen; không chữ. Thẻ vuông, tinh vân ở giữa. Từ khoá tìm ảnh (EN): Crab Nebula M1 Hubble mosaic
image.alt.en: An oval cloud of tangled orange threads
image.alt.vi: Đám khí bầu dục với những sợi cam đan nhau
> [CẦN KIỂM] Siêu tân tinh năm một nghìn không trăm năm mươi tư được các nhà thiên văn Trung Hoa ghi lại, thấy được ban ngày khoảng hai mươi ba ngày; tàn tích là tinh vân Con Cua. Nguồn (chưa mở): NASA Science, "Messier 1 (The Crab Nebula)", https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-1/ . `fact` thẻ không trùng `fact` đoạn năm. `rarity: rare` vì là chuyện thật nổi tiếng; bộ `universe` mới (`_topic.md` mục Thẻ thưởng).

## Ghi chú cho hoạ sĩ

- **Ảnh thật vũ trụ** (Quy ước hình `_topic.md`): NASA phạm vi công cộng, ESA/Hubble và ESA/Webb CC BY 4.0 được; **không** CC BY-SA IGO. Bản không chữ, thước, la bàn. Không ảnh Trái Đất thật.
- **Giấy cắt style E (SK-103), không mũi tên, không chữ, không số.** Sao vẽ là đĩa giấy có quầng; màu sao: vàng nhạt (cỡ Mặt Trời), đỏ cam (khổng lồ đỏ), xanh lam nhạt (sao rất lớn), trắng (lõi nhỏ và nóng). Không vẽ mặt cho sao.
- **Chuỗi cùng cảnh (luật khung 8):** năm thẻ Chơi cùng nền vũ trụ vuông; ba lựa chọn Dừng lại nghĩ cùng khung tròn; bốn thẻ q4 cùng khung dọc khoảng 0,72 trên 1; hình câu q5 (4:3) và bốn lựa chọn q5 (dọc 4:5, ô bốn lựa chọn) cùng nền, cùng chỗ đứng hai sao; bốn lựa chọn q3 cùng khung tròn. "Khung tròn" designer vẽ thành cửa sổ tròn trên nền giấy điệp. Chơi (vuông) và q4 (dọc) là hai bộ hình khác nhau, không dùng lẫn.
- **SK-130, hình mới (4):** `q3_wind` (lá bay nghiêng), `q3_magnet` (nam châm móng ngựa hút đinh), cả hai khung tròn nền chàm như `q3_gravity` và `q3_sunlight`; `q4_new` (đám khí sáng có sao mới, khung dọc 0,72 trên 1); thẻ từ `fuel` (xe máy ở cột bơm xăng, nền kem, vuông). **Hình bỏ (3):** `q3_fusion`, `q3_spin`, `q4_supergiant`; thẻ từ `fusion`, `white_dwarf`. `q4_blue` giữ hình, đổi nhãn và `alt`. `arrange_dwarf` giữ hình, đổi nhãn.
- Tất cả hình mới: giấy cắt designer vẽ, không ảnh AI; không mũi tên, không chữ, không số.
- **Ảnh thật (designer đã chọn 03/12): bảy** (`read_p1` trời sao trên vách đá Yosemite, `read_p2` Cột Trụ Sáng Tạo Hubble 2014, `read_p3` Mặt Trời SDO/AIA 304, `read_p4` tinh vân Chiếc Nhẫn Hubble 2013, `read_p5` Cassiopeia A ảnh ghép, thẻ thưởng tinh vân Con Cua, thẻ từ `q1_galaxy` M101; bài 3, 4, 6 mượn `q1_galaxy`). Mượn: `read_p2` và `read_p5` của Scientist #1 bài 2, bài 6 (w1, w2). **Chép nguyên từ Discoverer** *Hệ Mặt Trời* (giữ crop, credit; `same_as` không sang nhóm tuổi): `explore_far_suns`, `explore_star` (STEREO), `q1_moon`, `tray_jupiter` (w2); `explore_mars`, `explore_comet` (q1).
- **Hình vẽ mới (giấy cắt): hai mươi lăm** (ba `think`; năm thẻ Chơi; bốn lựa chọn q3; bốn thẻ q4; hình câu q5 và bốn lựa chọn q5; hình câu hỏi mở; thẻ từ `fuel`). Trong số này bốn hình mới ở SK-130 (xem trên); hai mươi mốt hình còn lại đã có từ SK-103.
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần; tính lại SK-130):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu q1 (ẩn), hình câu q6 (hiện) | 3 |
| `read_p2` | đoạn hai, thẻ từ `q1_nebula`, từ `nebula` | 3 |
| `read_p3` | đoạn ba, hình câu q2 (hiện) | 2 |
| `read_p4` | đoạn bốn | 1 |
| `read_p5` | đoạn năm, hình câu q4, từ `supernova` | 3 |
| `arrange_nebula` | thẻ Chơi (ô mốc), hình câu q3 (ẩn) | 2 |
| `arrange_giant` | thẻ Chơi, từ `red_giant` | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: w1 (`read_p2` bài 2 Scientist #1), bốn lựa chọn w2, bốn thẻ q1, `read_p3` (q2), bốn lựa chọn q3, bốn thẻ q4 (và hình câu q4 `read_p5` nếu app hiện), bốn lựa chọn q5, `read_p1` (q6). Không ảnh nào hiện hai lần.

## Ghi chú cho dev

> SK-130 (07/12): viết lại theo K1–K16, nháp AI, chưa người duyệt.

- **SK-130 (07/12), việc cho dev:** `ids` (khối mới `id:` trống: option `q3_wind`, `q3_magnet`, item `q4_new`, từ `fuel`); bỏ khối `q3_fusion`, `q3_spin`, `q4_supergiant`, từ `fusion`, `white_dwarf`; `version` tăng ở q3 (1→2), q4 (1→2), `open` (1→2); `validate --key-points` (kỳ vọng 0 `key_point_picture`: ý một↔đoạn hai, ý hai↔đoạn ba, ý ba↔đoạn bốn); `terms` (kỳ vọng K14 máy ≤ 4: nebula, red giant, supernova, fuel); `tts` clip EN + VI mới: năm đoạn, Dừng lại nghĩ (câu hỏi và ba nhãn), ý chính, w1, w2 (giải thích), q1 (giải thích), q2, q3, q4 (câu, nhãn thẻ, giải thích), q5 (gợi ý, giải thích, `feedback` `q5_never`), q6, câu hỏi mở, nhãn và `feedback` hai thẻ Chơi, `messages.done`, từ `fuel`; clip cũ của "hiđrô", "phản ứng tổng hợp hạt nhân", "bốn tỉ rưỡi năm", "sao lùn trắng", "siêu sao khổng lồ đỏ" thành mồ côi.
- **Block và format:** Khởi động `true_false` (w1, ôn `he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat`), `single_choice` (w2, ôn `he-mat-troi-va-trong-luc/to-va-xa-co-nao`). Đọc: `read_passage` (năm đoạn, `stop.after: 3`, ba `think`, một `fact` ở đoạn năm, bốn từ in đậm: nebula, fuel, `**red giant**{red_giant}`, supernova), `word_list` (ba từ core, một từ extra). Chơi: `arrange_board` `row` (năm ô, `fixed: arrange_s1`, bốn thẻ bé đặt). Không thí nghiệm. Quiz: `fill_blank_bank`, `true_false` ×2 (q6 lời Na), `single_choice` ×2, `order_sequence` (bốn thẻ). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `crab_nebula` (`rare`, bộ `universe` mới).
- **Tham chiếu:** `misconception: stars_never_change` (q6) → `_topic.md` (`id` trống). Ảnh mượn từ Scientist #1 bài 2, 6 và Discoverer *Hệ Mặt Trời* bài 3, 5, 7, 2 (khoá ở Ghi chú cho hoạ sĩ). `q1_galaxy` sẽ được bài 4 chủ đề này mượn.
- **Số từ (đếm tay 07/12, máy đếm lại):** năm đoạn 33 · 47 · 51 · 48 · 49 = 228; ký tự EN dài nhất khoảng 255 (đoạn hai), VI dài nhất khoảng 254 (đoạn hai); câu Dừng lại nghĩ 8; câu hỏi mở 9; câu mẫu 19; ý chính 10 · 11 · 10 từ. Câu EN đoạn đọc dài nhất mười hai từ (đoạn hai, hai câu); không câu nào 13–15 từ. Cần đo lại `SK102 fit` đoạn hai bật VI (gap ≥ 0).
- **Giọng đọc:** VI không chữ số; nghe thử "nhiên liệu", "dung nham", "bơm xe đạp", "siêu tân tinh", "năm một nghìn không trăm năm mươi tư". EN nghe thử "1054", "nebulas", "supernova", "squeezes", "puffs".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** nebula, giant, supernova, clump, squeeze, pump, fuel, truck, puff, explode, outshine, galaxy, comet, explosion, scatter, magnet, lava. (Bỏ so với bản cũ: fusion, dwarf, supergiant, hydrogen, core, shrink, swell, energy.)
