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

## Mục tiêu
en: I can describe how a star forms, shines and dies.
vi: Em kể được một ngôi sao hình thành, toả sáng và tàn đi thế nào.
> G1–G5: bài nói về mọi ngôi sao trong vũ trụ; không người, không nước, không dụng cụ. Ảnh chụp bằng kính thiên văn vũ trụ chỉ là hình, không nói tên kính (G2).
> Không dạy: sao nơ-tron, lỗ đen (chỉ một chữ "lõi nhỏ" ở sao lùn trắng), công thức, nhiệt độ bằng số (bài 2), năm ánh sáng (bài 6). Chữ "fire", "lửa" không dùng cho sao (`_topic.md` mục An toàn).

## Ý chính
1.en: Stars form when gravity pulls gas and dust in a nebula together.
1.vi: Sao hình thành khi trọng lực kéo khí và bụi trong một tinh vân lại với nhau.
2.en: A star shines by fusion, joining tiny bits of gas in its core.
2.vi: Ngôi sao toả sáng nhờ phản ứng tổng hợp hạt nhân, ghép những hạt khí nhỏ xíu trong lõi.
3.en: Much bigger stars explode as supernovas, and their gas makes new stars.
3.vi: Những ngôi sao lớn hơn nhiều thì nổ thành siêu tân tinh, và khí của chúng tạo nên những ngôi sao mới.
> Từ cụ thể tới trừu tượng: đám mây thấy được trong ảnh → điều xảy ra trong lõi → vòng vật chất từ sao cũ sang sao mới. Câu EN mười hai, mười hai, mười hai từ.
> Sửa 03/12 (`key_point_picture`): ý ba cũ "Big stars explode…" chỉ chung một từ (star) với câu đầu đoạn năm nên app ghép nhầm sang đoạn hai, trùng ý một. Ý ba mới mở bằng "Much bigger stars", chung ba từ (much, bigger, star) với câu đầu đoạn năm "Stars much bigger than the Sun use up their fuel fast."
> Ghép ý chính với đoạn đọc (đếm tay theo luật khung 4, máy kiểm lại bằng `validate --key-points`): ý một ↔ đoạn hai (star, form, gravity, pull, gas, dust, nebula; với đoạn một chỉ star, form, gas); ý hai ↔ đoạn ba (star, shine, fusion, join, tiny, bit, gas, core; với đoạn hai chỉ star, gas, shine); ý ba ↔ đoạn năm (máy chỉ so câu đầu đoạn: much, bigger, star; với câu đầu đoạn một và đoạn hai chỉ star, gas). Đoạn một (nhắc lại) và đoạn bốn (sao khổng lồ đỏ) không ghép ý chính.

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
explanation_correct.en: Yes. Even specks of gas and dust in space pull on each other.
explanation_correct.vi: Đúng rồi. Ngay cả những hạt khí, hạt bụi trong vũ trụ cũng kéo nhau.
explanation_wrong.en: It is true. Every object with mass pulls, and more mass pulls harder.
explanation_wrong.vi: Câu này đúng. Vật nào có khối lượng cũng kéo, khối lượng càng lớn kéo càng mạnh.
feedback_false.en: Earth and the Moon both pull, because both have mass.
feedback_false.vi: Trái Đất và Mặt Trăng đều kéo, vì cả hai đều có khối lượng.
> `explanation_correct` nối sang đoạn hai (trọng lực gom khí và bụi).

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
explanation_correct.en: Yes. Other stars are far beyond every planet of our Solar System.
explanation_correct.vi: Đúng rồi. Các ngôi sao khác ở xa hơn mọi hành tinh trong Hệ Mặt Trời.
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
label.en: Jupiter
label.vi: Sao Mộc
image.brief: [ảnh] Chép nguyên ảnh `tray_jupiter` của Discoverer bài `he-mat-troi/cac-hanh-tinh-da`, giữ crop và credit: Sao Mộc màu thật chụp từ tàu Cassini (NASA, phạm vi công cộng), thấy Vết Đỏ Lớn. Từ khoá tìm ảnh (EN): Jupiter Cassini true colour
image.alt.en: A huge striped planet with a red spot
image.alt.vi: Hành tinh rất lớn có sọc và một vết đỏ

## Đọc

> Năm đoạn, hai trăm mười một từ EN (đếm tay 03/12: ba mươi chín, bốn mươi, bốn mươi ba, bốn mươi ba, bốn mươi sáu), mỗi câu tối đa mười lăm từ. Ký tự EN (bỏ `**`, `{key}`, đếm tay): khoảng 180 · 205 · 235 · 240 · 262, dài nhất đoạn năm khoảng hai trăm sáu mươi hai. VI khoảng 210 · 225 · 240 · 230 · 245, dài nhất đoạn năm khoảng hai trăm bốn mươi lăm. Dưới mức soạn 290 / 270. Máy đếm lại.
> Mạch: Mặt Trời là một ngôi sao và sao không tồn tại mãi → sao hình thành trong tinh vân nhờ trọng lực → sao sáng nhờ phản ứng tổng hợp trong lõi → sao như Mặt Trời phình thành khổng lồ đỏ rồi còn sao lùn trắng → sao rất lớn nổ thành siêu tân tinh, khí làm ra sao mới.
> Dừng lại nghĩ sau đoạn ba: lõi sắp hết khí hiđrô thì ngôi sao sẽ thế nào; đoạn bốn trả lời. Không chấm (D6).
> Từ in đậm: nebula (đoạn hai), fusion (đoạn ba), red giant, white dwarf (đoạn bốn; white dwarf là từ thêm), supernova (đoạn năm).
> Hình: bốn ảnh thật (NASA, ESA/Hubble, ESA/Webb) và một ảnh trời sao chụp từ mặt đất; không sơ đồ ở phần Đọc (sơ đồ ở Chơi).

### read
id: ca08e822-ce58-4a2a-b183-b78e585ca913
type: read_passage
version: 1
stop.after: 3
stop.question.en: What will happen when a star's core runs low on hydrogen?
stop.question.vi: Khi lõi ngôi sao sắp hết khí hiđrô, chuyện gì sẽ xảy ra?

#### paragraph read_p1
text.en: The Sun is a star, a huge ball of hot gas. Every star you see at night is a sun too. But stars do not last forever. They form, shine for a very long time, then change and fade.
text.vi: Mặt Trời là một ngôi sao, một quả cầu khí nóng khổng lồ. Mỗi ngôi sao em thấy ban đêm cũng là một mặt trời. Nhưng các ngôi sao không tồn tại mãi. Chúng hình thành, toả sáng rất lâu, rồi thay đổi và tàn dần.
image.brief: [ảnh] Trời sao trong trên vách đá granit và rừng thông tối (Yosemite, Commons CC0); không dải Ngân Hà rõ nét, không Mặt Trăng, không đèn, không người, không chữ, không nét nối chòm sao. Khác ảnh `explore_far_suns` (đồi cây) của Discoverer *Hệ Mặt Trời*. Từ khoá tìm ảnh (EN): Yosemite starry night granite pines
image.alt.en: A sky full of stars above dark mountains
image.alt.vi: Bầu trời đầy sao trên dãy núi tối
> Đoạn một nhắc Discoverer *Hệ Mặt Trời* bài 3 (Mặt Trời là ngôi sao; các sao khác là mặt trời ở xa) bằng hai câu, rồi nêu điều bài dạy. "do not last forever" là nơi nêu ý sai `stars_never_change`.

#### paragraph read_p2
text.en: Stars form inside a **nebula**, a giant cloud of gas and dust. Gravity pulls parts of the cloud into clumps. Each clump shrinks and heats up. When its centre is hot enough, it starts to shine. A new star is born!
text.vi: Sao hình thành trong một tinh vân, một đám mây khí và bụi khổng lồ. Trọng lực kéo từng phần của đám mây lại thành những cục. Mỗi cục co nhỏ lại và nóng dần lên. Khi phần giữa đủ nóng, nó bắt đầu toả sáng. Một ngôi sao mới ra đời!
image.brief: [ảnh] Cột Trụ Sáng Tạo trong tinh vân Đại Bàng, ảnh Hubble năm 2014 (NASA, phạm vi công cộng): ba cột khí và bụi nâu sẫm trên nền khí xanh lam, vàng cam; cắt 3:2 giữ đỉnh và thân ba cột, không chữ. Từ khoá tìm ảnh (EN): Pillars of Creation Eagle Nebula
image.alt.en: Tall clouds of gas and dust in space
image.alt.vi: Những cột mây khí và bụi cao vút trong vũ trụ
> [CẦN KIỂM] (1) Sao hình thành khi trọng lực làm những vùng đặc của đám mây khí và bụi co lại; khi lõi đủ nóng và đặc, phản ứng tổng hợp hạt nhân bắt đầu. (2) Trong các cột của tinh vân Đại Bàng có sao đang hình thành. Nguồn (chưa mở): NASA Science, "Stars", https://science.nasa.gov/universe/stars/ ; NASA, "Pillars of Creation" (Webb, 2022).
> "Each clump shrinks and heats up" là đơn giản hoá (cục khí nóng lên khi co lại); người duyệt chuyên môn xem.

#### paragraph read_p3
text.en: A star shines by **fusion**. Deep in its hot core, tiny bits of hydrogen gas crash and join together. This joining gives out huge energy as light and heat. The Sun has shone this way for about four and a half billion years.
text.vi: Ngôi sao toả sáng nhờ phản ứng tổng hợp hạt nhân. Sâu trong lõi nóng, những hạt khí hiđrô nhỏ xíu va vào nhau và ghép lại. Việc ghép này toả ra năng lượng rất lớn, thành ánh sáng và hơi nóng. Mặt Trời đã sáng như vậy khoảng bốn tỉ rưỡi năm.
image.brief: [ảnh] Mặt Trời chụp từ vũ trụ bằng kính thiên văn SDO của NASA ở ánh sáng tử ngoại (AIA 304, màu cam đỏ, bề mặt lấm tấm), trọn đĩa trên nền đen, cắt nhẹ trên dưới; không chữ, không logo. NASA phạm vi công cộng. Khác ảnh `explore_star` (tàu STEREO) của Discoverer dùng ở lựa chọn `w2_sun`. Từ khoá tìm ảnh (EN): Sun SDO 304 angstrom full disk
image.alt.en: The Sun glowing orange-red, seen from space
image.alt.vi: Mặt Trời rực đỏ cam nhìn từ vũ trụ
> [CẦN KIỂM] (1) Trong lõi Mặt Trời, hạt nhân hiđrô kết hợp thành hê-li, giải phóng năng lượng. (2) Mặt Trời khoảng bốn phẩy sáu tỉ năm tuổi. Nguồn (chưa mở): NASA Science, "Sun: Facts", https://science.nasa.gov/sun/facts/ . "tiny bits of hydrogen gas crash and join" là cách nói cho trẻ về hạt nhân hiđrô.
> Giọng đọc: nghe thử "hiđrô", "bốn tỉ rưỡi năm".

#### think read_think_swell
label.en: It swells up and glows red
label.vi: Phình to và sáng màu đỏ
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
> Ba hình là kết quả, không chấm; đoạn bốn trả lời. Câu hỏi mười một từ, lựa chọn dài nhất sáu từ.

#### paragraph read_p4
text.en: Stars like the Sun shine for about ten billion years. When the hydrogen in the core runs low, the star swells into a **red giant**{red_giant}. Later, it puffs its outer gas into space. Only a small, hot core is left, called a **white dwarf**{white_dwarf}.
text.vi: Những ngôi sao như Mặt Trời sáng khoảng mười tỉ năm. Khi khí hiđrô trong lõi sắp hết, ngôi sao phình to thành sao khổng lồ đỏ. Sau đó, nó thổi lớp khí bên ngoài ra vũ trụ. Chỉ còn lại một lõi nhỏ và nóng, gọi là sao lùn trắng.
image.brief: [ảnh] Tinh vân Chiếc Nhẫn (M57) ảnh Hubble năm 2013 (NASA, phạm vi công cộng), thấy trọn: vòng khí sáng nhiều màu bao quanh chấm sao lùn trắng ở giữa, nền đen; cắt nhẹ trên dưới, không chữ. Từ khoá tìm ảnh (EN): Ring Nebula M57 Hubble
image.alt.en: A glowing ring of gas around a tiny white star
image.alt.vi: Vòng khí sáng bao quanh một ngôi sao trắng nhỏ
> [CẦN KIỂM] (1) Sao cỡ Mặt Trời ở giai đoạn ổn định khoảng mười tỉ năm. (2) Khi hiđrô trong lõi cạn, sao phình thành sao khổng lồ đỏ, sau đó đẩy lớp ngoài thành tinh vân hành tinh, lõi còn lại là sao lùn trắng. Nguồn (chưa mở): NASA Science, "Stars" (Star life cycle); NASA, "Webb Captures Detailed Beauty of Ring Nebula" (2023).

#### paragraph read_p5
text.en: Stars much bigger than the Sun use up their fuel fast. They die young, in a giant explosion called a **supernova**. Its gas and dust spread through space. New stars and planets form from them. Much of the stuff in your body was made inside old stars!
text.vi: Sao lớn hơn Mặt Trời rất nhiều dùng hết nhiên liệu rất nhanh. Chúng tàn sớm trong một vụ nổ khổng lồ gọi là siêu tân tinh. Khí và bụi của vụ nổ bay khắp vũ trụ, rồi tạo nên sao và hành tinh mới. Nhiều chất trong cơ thể em sinh ra trong những ngôi sao xưa!
image.brief: [ảnh] Tàn tích siêu tân tinh Cassiopeia A, ảnh ghép Chandra, NuSTAR, Hubble, Webb (NASA, phạm vi công cộng): vỏ khí tròn méo nhiều màu trên nền đen; không chữ. **Không** dùng tinh vân Con Cua (để thẻ thưởng). Từ khoá tìm ảnh (EN): Cassiopeia A supernova remnant composite
image.alt.en: A colourful shell of gas from an exploded star
image.alt.vi: Vỏ khí nhiều màu do một ngôi sao nổ để lại
fact.en: For a few weeks, one supernova can outshine a whole galaxy of stars!
fact.vi: Trong vài tuần, một siêu tân tinh có thể sáng hơn cả một thiên hà đầy sao!
> [CẦN KIỂM] (1) Sao nặng hơn Mặt Trời khoảng tám lần trở lên kết thúc bằng siêu tân tinh; sao càng nặng sống càng ngắn (vài triệu năm). (2) Các nguyên tố như các-bon, ô-xy, sắt trong cơ thể người được tạo trong sao và vụ nổ sao ("Much of the stuff", vì hiđrô có từ thuở vũ trụ mới hình thành). (3) Siêu tân tinh có thể sáng ngang hoặc hơn cả thiên hà chứa nó trong vài tuần. Nguồn (chưa mở): NASA Space Place, "What Is a Supernova?", https://spaceplace.nasa.gov/supernova/en/ ; NASA Science, "Stars"; NASA, "Cassiopeia A". `fact` không trùng `fact` thẻ thưởng.
> "They die young" so với sao như Mặt Trời (vài triệu năm so với mười tỉ năm); đoạn không nói con số.

### new_words
id: d62ffed8-a3cc-4b84-be37-379d4206a394
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: nebula, fusion, red_giant, supernova

## Chơi

> Ráp hàng `arrange_board` / `row` (khớp `thinking_tool: sequence`): đời một ngôi sao cỡ Mặt Trời, năm ô, ô một đặt sẵn (tinh vân), bé đặt bốn thẻ: cục khí co lại → ngôi sao toả sáng → sao khổng lồ đỏ → sao lùn trắng. Chế độ `check_all`.
> Năm thẻ là giấy cắt style E cùng một khung nền vũ trụ chàm (một kiểu hình, vuông một trên một), vì không có ảnh thật cùng kiểu cho cục khí đang co và sao khổng lồ đỏ. Không nhãn mũi tên, không số đo: bậc 1 (`_topic.md` Lộ trình).
> Câu q4 `order_sequence` xếp đời **sao rất nặng** (kết thúc bằng siêu tân tinh), khác chuỗi này; hình q4 là khung dọc khác, không dùng lại thẻ Chơi.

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
messages.done.en: Yes! A cloud, a clump, a shining star, a red giant, then a white dwarf.
messages.done.vi: Đúng rồi! Đám mây, cục khí, ngôi sao sáng, sao khổng lồ đỏ, rồi sao lùn trắng.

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
feedback.en: This star shines steadily for billions of years, like the Sun today.
feedback.vi: Ngôi sao này sáng đều hàng tỉ năm, giống Mặt Trời bây giờ.

#### card arrange_giant
label.en: Red giant
label.vi: Sao khổng lồ đỏ
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng nền: một ngôi sao đỏ cam rất to, chiếm gần hết thẻ, quầng đỏ nhạt, mép hơi gợn. Không mũi tên, không chữ. Khác `read_think_swell` (khung tròn) ở khung và màu nền. Từ khoá tìm ảnh (EN): red giant star
image.alt.en: A huge red-orange star filling the space
image.alt.vi: Ngôi sao đỏ cam khổng lồ choán gần hết khung
feedback.en: A star swells like this only when its core runs low on hydrogen.
feedback.vi: Ngôi sao chỉ phình to thế này khi lõi sắp hết khí hiđrô.

#### card arrange_dwarf
label.en: White dwarf
label.vi: Sao lùn trắng
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng nền: một chấm sao trắng rất nhỏ ở giữa, quanh nó là một vòng khí mỏng nhạt màu xanh lam và hồng đang loang ra. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): white dwarf planetary nebula
image.alt.en: A tiny white star inside a fading ring of gas
image.alt.vi: Chấm sao trắng nhỏ giữa vòng khí đang nhạt dần
feedback.en: This tiny core is what is left at the very end.
feedback.vi: Lõi nhỏ xíu này là thứ còn lại ở chặng cuối cùng.
> `feedback` nói điều thấy hay điều phải xảy ra trước, không nói ô số mấy. `prompt` mười ba từ (hai câu, tám và năm), `start` mười từ, `done` mười ba từ; `feedback` dài nhất mười ba từ (khổng lồ đỏ).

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
explanation_correct.en: Yes. A nebula is where gravity gathers gas into new stars.
explanation_correct.vi: Đúng rồi. Tinh vân là nơi trọng lực gom khí thành sao mới.
explanation_wrong.en: The word is nebula. New stars form inside these clouds.
explanation_wrong.vi: Từ cần điền là tinh vân. Sao mới hình thành trong những đám mây này.
> Câu Từ mới (SK-047): ô trống là từ core `nebula`; câu không chứa gốc từ. Bốn thẻ là danh từ số ít, cùng là ảnh chụp thật. Hình câu hỏi app ẩn.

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
hint.en: Think about what happens deep inside a star's core.
hint.vi: Em nghĩ xem chuyện gì xảy ra sâu trong lõi một ngôi sao.
explanation_correct.en: Stars make their own light by fusion in their hot cores.
explanation_correct.vi: Các ngôi sao tự tạo ra ánh sáng nhờ phản ứng tổng hợp trong lõi nóng.
explanation_wrong.en: It is false. A star makes its own light. Planets and moons only reflect it.
explanation_wrong.vi: Câu này sai. Ngôi sao tự tạo ra ánh sáng. Hành tinh và mặt trăng chỉ phản chiếu ánh sáng.
feedback_true.en: The Moon reflects sunlight, but a star makes its own light.
feedback_true.vi: Mặt Trăng phản chiếu ánh nắng, còn ngôi sao tự tạo ra ánh sáng.
> DOK 2: so sao với Mặt Trăng, hành tinh (Discoverer *Hệ Mặt Trời*) bằng ý đoạn ba. Đáp án Sai: `explanation_correct` đứng một mình (thẻ ôn).

### q3
id: 903f7b4a-f0f9-48f3-b627-8b469e7bb538
format: single_choice
version: 1
dok: 2
prompt.en: What pulls the gas and dust of a nebula into clumps?
prompt.vi: Điều gì kéo khí và bụi của tinh vân lại thành từng cục?
image.brief: Dùng lại hình `arrange_nebula`.
image.alt.en: A soft cloud of gas and dust in space
image.alt.vi: Đám mây khí và bụi mềm trong vũ trụ
hint.en: Think about the pull that every bit of mass has.
hint.vi: Em nghĩ tới lực kéo mà mọi vật có khối lượng đều có.
explanation_correct.en: Yes. Gravity pulls the gas together, and the clumps grow into stars.
explanation_correct.vi: Đúng rồi. Trọng lực kéo khí lại với nhau, và các cục lớn dần thành sao.
explanation_wrong.en: The answer is gravity. Every speck of gas pulls on the others.
explanation_wrong.vi: Đáp án là trọng lực. Mỗi hạt khí đều kéo các hạt khác.
> DOK 2: áp bài 2 Scientist #1 (mọi vật có khối lượng đều kéo) vào đám mây khí. Bốn lựa chọn giấy cắt cùng khung tròn nền chàm, mỗi hình một biểu tượng, không hình nào vẽ cục khí đang co (để không lộ). Hình câu hỏi app ẩn.

#### option q3_gravity
correct: true
label.en: Gravity
label.vi: Trọng lực
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung tròn nền chàm: một quả táo đỏ đang rơi xuống bãi cỏ, ba bản nối nhau từ trên xuống, bản trên mờ nhất. Không mũi tên, không chữ, không cây, không người. Bốn lựa chọn q3 cùng khung tròn, cùng nền. Từ khoá tìm ảnh (EN): apple falling gravity
image.alt.en: An apple falling towards the grass
image.alt.vi: Quả táo đang rơi xuống bãi cỏ

#### option q3_fusion
correct: false
feedback.en: Fusion starts only after a clump gets hot enough. It comes later.
feedback.vi: Phản ứng tổng hợp chỉ bắt đầu khi cục khí đã đủ nóng. Nó đến sau.
label.en: Fusion
label.vi: Phản ứng tổng hợp hạt nhân
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn: hai chấm giấy vàng nhỏ chạm vào nhau giữa một vùng sáng trắng vàng, quanh là quầng cam. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): nuclear fusion particles joining
image.alt.en: Two tiny dots joining in a bright glow
image.alt.vi: Hai chấm nhỏ ghép lại giữa vùng sáng rực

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

#### option q3_spin
correct: false
feedback.en: Earth's spin turns only Earth. It cannot reach clouds far out in space.
feedback.vi: Trái Đất tự quay chỉ làm Trái Đất quay. Nó không với tới những đám mây ở xa trong vũ trụ.
label.en: Earth's spin
label.vi: Trái Đất tự quay
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn: Trái Đất (bộ mảnh chung của Discoverer #7, không châu lục thật) với ba bản mờ dần lệch nhẹ quanh trục để thấy đang quay. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): Earth spinning on axis illustration
image.alt.en: Earth turning on its axis
image.alt.vi: Trái Đất đang tự quay

### q4
id: 7a051850-a3ab-44f7-a180-c63f5010c674
format: order_sequence
version: 1
dok: 2
prompt.en: Put the life of a very big star in order, from first to last.
prompt.vi: Em xếp đời của một ngôi sao rất lớn theo thứ tự, từ đầu tới cuối.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: A colourful shell of gas from an exploded star
image.alt.vi: Vỏ khí nhiều màu do một ngôi sao nổ để lại
answer: q4_cloud, q4_blue, q4_supergiant, q4_supernova
hint.en: Start where every star begins. Then follow its fuel running out.
hint.vi: Em bắt đầu từ nơi mọi ngôi sao ra đời. Rồi theo nhiên liệu của nó cạn dần.
explanation_correct.en: Yes. A big star swells, then explodes, and its gas can make new stars.
explanation_correct.vi: Đúng rồi. Sao lớn phình to rồi nổ, và khí của nó có thể làm ra sao mới.
explanation_wrong.en: The order is cloud, blue star, red supergiant, then supernova.
explanation_wrong.vi: Thứ tự là đám mây, sao xanh lam, siêu sao khổng lồ đỏ, rồi siêu tân tinh.
> DOK 2: áp đoạn bốn (phình to khi lõi cạn) và đoạn năm (sao lớn nổ) vào một chuỗi mới. Format `order_sequence` bắt buộc của chủ đề. Bốn thẻ giấy cắt khung dọc khoảng 0,72 trên 1 (luật khung 2), cùng nền chàm, không dùng lại thẻ Chơi. Hình câu hỏi là ảnh thật (một kiểu riêng với thẻ, không phải lựa chọn); `alt` không nói thứ tự.
> [CẦN KIỂM] Sao nặng (khoảng tám lần Mặt Trời trở lên) lúc trẻ là sao xanh lam hay trắng xanh rất nóng, khi lõi cạn phình thành siêu sao khổng lồ đỏ, rồi nổ thành siêu tân tinh. Nguồn (chưa mở): NASA Science, "Stars"; NASA Space Place, "What Is a Supernova?".

#### item q4_cloud
label.en: A cloud of gas and dust
label.vi: Đám mây khí và bụi
image.brief: [hình vẽ] Giấy cắt style E (SK-103), thẻ dọc khoảng 0,72 trên 1, nền vũ trụ chàm sẫm: một đám mây khí cao, xếp lớp tím và nâu, đứng dọc như cột. Không mũi tên, không chữ. Bốn thẻ cùng nền, cùng khung dọc; khác thẻ Chơi `arrange_nebula` (mây ngang, vuông). Từ khoá tìm ảnh (EN): tall nebula gas pillar
image.alt.en: A tall cloud of gas and dust
image.alt.vi: Một đám mây khí và bụi cao

#### item q4_blue
label.en: A huge, hot blue star
label.vi: Sao xanh lam rất lớn, rất nóng
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung dọc: một ngôi sao xanh lam nhạt lớn, quầng trắng xanh chói. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): massive blue star
image.alt.en: A big, bright blue-white star
image.alt.vi: Một ngôi sao trắng xanh lớn và chói

#### item q4_supergiant
label.en: It swells into a red supergiant
label.vi: Phình thành siêu sao khổng lồ đỏ
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung dọc: một ngôi sao đỏ cam khổng lồ tràn gần hết khung, mép gợn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): red supergiant star
image.alt.en: A gigantic red star almost filling the card
image.alt.vi: Ngôi sao đỏ khổng lồ gần kín thẻ

#### item q4_supernova
label.en: A supernova explosion
label.vi: Vụ nổ siêu tân tinh
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung dọc: một chấm sáng trắng chói ở giữa, quanh là nhiều tia giấy vàng, cam, đỏ toả ra mọi phía và vòng khí loang. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): supernova explosion illustration
image.alt.en: A blinding flash with gas bursting outwards
image.alt.vi: Một chớp sáng chói, khí bắn tung ra mọi phía
> Từ "supergiant" chỉ ở nhãn thẻ và giải thích (không là từ vựng); VI "siêu sao khổng lồ đỏ".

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
hint.en: Think about how fast each star uses its fuel.
hint.vi: Em nghĩ xem mỗi ngôi sao dùng nhiên liệu nhanh hay chậm.
explanation_correct.en: Yes. The big star uses its fuel so fast that it dies much sooner.
explanation_correct.vi: Đúng rồi. Sao lớn dùng nhiên liệu nhanh đến mức tàn sớm hơn nhiều.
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
feedback.en: Every star's core runs low on fuel in the end.
feedback.vi: Lõi của ngôi sao nào rồi cũng cạn nhiên liệu.
label.en: Neither: stars never run out of fuel
label.vi: Không sao nào: sao không bao giờ hết nhiên liệu
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: hai ngôi sao vẫn sáng y như hình câu hỏi, không còn đám mây. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): two shining stars
image.alt.en: Both stars still shining side by side
image.alt.vi: Cả hai ngôi sao vẫn sáng cạnh nhau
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
statement.en: The stars look the same every night, so stars never change.
statement.vi: Đêm nào các ngôi sao cũng trông y như cũ, nên sao không bao giờ thay đổi.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A sky full of stars above dark mountains
image.alt.vi: Bầu trời đầy sao trên dãy núi tối
hint.en: Compare a human life with the life of a star.
hint.vi: Em so một đời người với đời của một ngôi sao.
explanation_correct.en: Stars do change, but over millions of years, far too slowly for us to notice.
explanation_correct.vi: Các ngôi sao có thay đổi, nhưng qua hàng triệu năm, quá chậm để ta nhận ra.
explanation_wrong.en: Stars form, swell and fade. It just takes millions or billions of years.
explanation_wrong.vi: Các ngôi sao hình thành, phình to và tàn đi. Chỉ là mất hàng triệu, hàng tỉ năm.
feedback_true.en: A star changes over millions of years. A human life is far too short to see it.
feedback_true.vi: Ngôi sao thay đổi qua hàng triệu năm. Một đời người quá ngắn để thấy điều đó.
> DOK 3: bắt lỗi lời Na (ý sai `stars_never_change`): Na lấy một bằng chứng thật (trời sao trông như cũ) để kết luận sai. Gợi ý trỏ cách so (thang thời gian), không trỏ đoạn nào. `explanation_correct` đứng một mình (thẻ ôn), mười bốn từ. Hình câu hỏi là tình huống Na nhìn (trời sao), hiện ở q6; q1 cũng dùng hình này nhưng bị ẩn, nên trong lượt hiện một lần.

## Câu hỏi mở

> Câu "Vì sao…" (DOK 3), nối ý chính ba (siêu tân tinh tung khí) với ý chính một (trọng lực gom khí thành sao). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: ad14da65-5612-4a78-9c87-e5743403bb05
type: open_response
version: 1
dok: 3
prompt.en: Why can a supernova help new stars and planets to form?
prompt.vi: Vì sao một siêu tân tinh có thể giúp sao và hành tinh mới hình thành?
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung ngang nền chàm sẫm: một vỏ khí tròn méo nhiều lớp đỏ, cam, tím đang loang rộng ra từ một chấm trắng nhỏ ở giữa, vài sao xa phía sau. Không sao mới, không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): supernova remnant expanding gas shell
image.alt.en: A shell of gas spreading out from a tiny star
image.alt.vi: Vỏ khí loang rộng ra từ một chấm sao nhỏ
hints.1.en: Think about what a supernova throws out into space.
hints.1.vi: Em nghĩ xem siêu tân tinh tung những gì ra vũ trụ.
hints.2.en: Think about what gravity does to gas and dust.
hints.2.vi: Em nghĩ xem trọng lực làm gì với khí và bụi.
sample.en: A supernova spreads gas and dust through space. Gravity slowly pulls this stuff into clumps. The clumps can become new stars and planets.
sample.vi: Siêu tân tinh tung khí và bụi khắp vũ trụ. Trọng lực từ từ kéo chúng lại thành từng cục. Những cục đó có thể thành sao và hành tinh mới.
> Câu hỏi mười một từ; câu mẫu hai mươi ba từ (giới hạn bốn mươi). Hình là vỏ khí đang loang (điều bé thấy), không vẽ sao mới (lý do).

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

> Bốn từ core (nebula, fusion, red giant, supernova; Scientist bốn tới năm), một từ thêm (white dwarf). Năm từ. Cả năm in đậm một lần ở phần Đọc; `red giant`, `white dwarf` in đậm dạng `**red giant**{red_giant}`, `**white dwarf**{white_dwarf}`.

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

### fusion
id: cf2407f3-1fde-405d-aa46-98dd1700565f
tier: core
term.en: fusion
term.vi: phản ứng tổng hợp hạt nhân
example.en: Fusion in the Sun's core makes sunlight.
example.vi: Phản ứng tổng hợp hạt nhân trong lõi Mặt Trời tạo ra ánh nắng.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: The Sun glowing orange-red, seen from space
image.alt.vi: Mặt Trời rực đỏ cam nhìn từ vũ trụ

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

### white_dwarf
id: 007e4403-ce1f-42ad-9bf3-5ab50c4a754e
tier: extra
term.en: white dwarf
term.vi: sao lùn trắng
example.en: A white dwarf is about as big as Earth.
example.vi: Một sao lùn trắng to cỡ Trái Đất.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A glowing ring of gas around a tiny white star
image.alt.vi: Vòng khí sáng bao quanh một ngôi sao trắng nhỏ
> [CẦN KIỂM] Sao lùn trắng có đường kính cỡ Trái Đất. Nguồn (chưa mở): NASA Imagine the Universe, "White Dwarf Stars", https://imagine.gsfc.nasa.gov/science/objects/dwarfs2.html .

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
- **Giấy cắt style E (SK-103), không mũi tên, không chữ, không số.** Sao vẽ là đĩa giấy có quầng; màu sao: vàng nhạt (cỡ Mặt Trời), đỏ cam (khổng lồ đỏ), xanh lam nhạt (sao rất lớn), trắng (sao lùn). Không vẽ mặt cho sao.
- **Chuỗi cùng cảnh (luật khung 8):** năm thẻ Chơi cùng nền vũ trụ vuông; ba lựa chọn Dừng lại nghĩ cùng khung tròn; bốn thẻ q4 cùng khung dọc khoảng 0,72 trên 1; hình câu q5 (4:3) và bốn lựa chọn q5 (dọc 4:5, ô bốn lựa chọn) cùng nền, cùng chỗ đứng hai sao; bốn lựa chọn q3 cùng khung tròn. "Khung tròn" designer vẽ thành cửa sổ tròn trên nền giấy điệp. Chơi (vuông) và q4 (dọc) là hai bộ hình khác nhau, không dùng lẫn.
- `q3_spin` vẽ Trái Đất theo bộ mảnh chung của Discoverer #7 (ngoại lệ đã có ở Scientist #1).
- **Ảnh thật (designer đã chọn 03/12): bảy** (`read_p1` trời sao trên vách đá Yosemite, `read_p2` Cột Trụ Sáng Tạo Hubble 2014, `read_p3` Mặt Trời SDO/AIA 304, `read_p4` tinh vân Chiếc Nhẫn Hubble 2013, `read_p5` Cassiopeia A ảnh ghép, thẻ thưởng tinh vân Con Cua, thẻ từ `q1_galaxy` M101; bài 3, 4, 6 mượn `q1_galaxy`). Mượn: `read_p2` và `read_p5` của Scientist #1 bài 2, bài 6 (w1, w2). **Chép nguyên từ Discoverer** *Hệ Mặt Trời* (giữ crop, credit; `same_as` không sang nhóm tuổi): `explore_far_suns`, `explore_star` (STEREO), `q1_moon`, `tray_jupiter` (w2); `explore_mars`, `explore_comet` (q1).
- **Hình vẽ mới (giấy cắt): hai mươi bốn** (ba `think`; năm thẻ Chơi; bốn lựa chọn q3; bốn thẻ q4; hình câu q5 và bốn lựa chọn q5; hình câu hỏi mở).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu q1 (ẩn), hình câu q6 (hiện) | 3 |
| `read_p2` | đoạn hai, thẻ từ `q1_nebula`, từ `nebula` | 3 |
| `read_p3` | đoạn ba, hình câu q2 (hiện), từ `fusion` | 3 |
| `read_p4` | đoạn bốn, từ `white_dwarf` | 2 |
| `read_p5` | đoạn năm, hình câu q4, từ `supernova` | 3 |
| `arrange_nebula` | thẻ Chơi (ô mốc), hình câu q3 (ẩn) | 2 |
| `arrange_giant` | thẻ Chơi, từ `red_giant` | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: w1 (`read_p2` bài 2 Scientist #1), bốn lựa chọn w2, bốn thẻ q1, `read_p3` (q2), bốn lựa chọn q3, bốn thẻ q4 (và hình câu q4 `read_p5` nếu app hiện), bốn lựa chọn q5, `read_p1` (q6). Không ảnh nào hiện hai lần.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` (w1, ôn `he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat`), `single_choice` (w2, ôn `he-mat-troi-va-trong-luc/to-va-xa-co-nao`). Đọc: `read_passage` (năm đoạn, `stop.after: 3`, ba `think`, một `fact` ở đoạn năm, năm từ in đậm, trong đó `**red giant**{red_giant}`, `**white dwarf**{white_dwarf}`), `word_list` (bốn từ core). Chơi: `arrange_board` `row` (năm ô, `fixed: arrange_s1`, bốn thẻ bé đặt). Không thí nghiệm. Quiz: `fill_blank_bank`, `true_false` ×2 (q6 lời Na), `single_choice` ×2, `order_sequence` (bốn thẻ). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `crab_nebula` (`rare`, bộ `universe` mới).
- **Tham chiếu:** `misconception: stars_never_change` (q6) → `_topic.md` (`id` trống). Ảnh mượn từ Scientist #1 bài 2, 6 và Discoverer *Hệ Mặt Trời* bài 3, 5, 7, 2 (khoá ở Ghi chú cho hoạ sĩ). `q1_galaxy` sẽ được bài 4 chủ đề này mượn.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 39 · 40 · 43 · 43 · 46 = 211; ký tự EN dài nhất khoảng 262 (đoạn năm), VI dài nhất khoảng 245; câu Dừng lại nghĩ 11; câu hỏi mở 11; câu mẫu 23; ý dài nhất 5. Câu EN dài nhất mười lăm từ (đoạn bốn câu hai; `feedback_true` q6 câu hai mười từ).
- **Giọng đọc:** VI không chữ số; nghe thử "hiđrô", "bốn tỉ rưỡi năm", "mười tỉ năm", "siêu tân tinh", "năm một nghìn không trăm năm mươi tư", "phản ứng tổng hợp hạt nhân". EN nghe thử "1054", "nebula", "supernova", "supergiant".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** nebula, fusion, giant, dwarf, supernova, supergiant, hydrogen, core, clump, shrink, swell, outshine, energy, galaxy, comet, explosion, scatter, fuel.
