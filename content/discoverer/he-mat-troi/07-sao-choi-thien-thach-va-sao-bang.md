---
id: 235f2500-b0f9-4b72-99f7-ca0b0783229f
topic: he-mat-troi
slug: sao-choi-thien-thach-va-sao-bang
order: 7
stage: core
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: Comets, meteorites and shooting stars
vi: Sao chổi, thiên thạch và sao băng
> Tên EN mới (SK-065 Quyết định 5, 23/11): "meteor" chính là "shooting star", nên tên cũ nói một vật hai lần. Khớp từng chữ SK-065 mục A, bài 7.

## Mục tiêu
en: I can tell comets, shooting stars and meteorites apart.
vi: Em phân biệt được sao chổi, sao băng và thiên thạch.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-065 mục B, bài 7, ngày 23/11/2026. Mọi dòng `id:` để trống; phiên chính chạy `ids` theo thứ tự `_topic.md`, bài 1 … bài 8 (câu w1 trỏ bài 6, w2 trỏ bài 2).
> Không dạy: va chạm làm khủng long biến mất (chỉ gọi lại một câu ở w3, không dạy lại *Khủng long* bài 5), tiểu hành tinh chi tiết, ước khi thấy sao băng (SK-065 mục B bài 7). Không tên sao chổi, tên người, tên chương trình bay.
> Cách gọi thống nhất cả bài: "sao băng" là vệt sáng trên trời; "thiên thạch" là hòn đá từ vũ trụ đã rơi tới mặt đất; hòn đá còn bay ngoài vũ trụ gọi là "hòn đá từ vũ trụ", "đá vũ trụ" (không gọi là thiên thạch). [CẦN KIỂM] Tiếng Việt thường ngày dùng "thiên thạch" cho cả đá đang bay trong vũ trụ lẫn đá đã rơi xuống; sách cũ có chữ "vẫn thạch" cho đá đã rơi. Bài chọn nghĩa hẹp để khớp "meteorite" (SK-065 mục B bài 7 `[CẦN KIỂM]`).

## Ý chính
1.en: A comet of ice and dust grows a long tail.
1.vi: Sao chổi bằng băng và bụi mọc ra một cái đuôi dài.
2.en: A shooting star is a tiny space rock burning up.
2.vi: Sao băng là hòn đá nhỏ từ vũ trụ cháy sáng trong không khí.
3.en: A space rock that reaches the ground is a meteorite.
3.vi: Hòn đá từ vũ trụ rơi tới mặt đất gọi là thiên thạch.
> Ý một gộp hai câu của ticket (sao chổi là băng và bụi đá; gần Mặt Trời thì có đuôi) thành một câu mười từ EN. Sửa 23/11 (ios-dev): bản cũ "Icy, dusty comets grow long tails near the Sun." chỉ chung một từ với câu ô Sao chổi, nên màn Tổng kết ghép nhầm ảnh ô Bầu trời đêm; câu mới chung "comet", "ice", "dust" với câu ô Sao chổi. Ý hai chung "shooting", "star", "tiny", "rock", "burning" với ô Sao băng; ý ba trùng chữ câu ô Thiên thạch. Cần chạy lại `tts` EN, VI cho ý một. "Đi quanh Mặt Trời" nằm ở ví dụ một ô Sao chổi.
> Ý hai: "sao băng không phải là sao" nằm ở ví dụ một ô Sao băng và câu q6; "lao vào không khí" nằm ở câu của ô ("in our air").
> Ý ba: "thiên thạch lớn có thể tạo ra một cái hố" nằm ở ô Hố thiên thạch.
> [CẦN KIỂM] Sao chổi có nhân là băng (nước, khí đóng băng) lẫn bụi đá; tới gần Mặt Trời, băng bốc thành khí, cùng bụi tạo thành đầu mờ và đuôi. Sao băng sáng lên vì hòn đá lao rất nhanh vào lớp không khí trên cao, bị nung nóng và cháy (chữ cho trẻ nói "cháy sáng").

## Khởi động

> Ba câu, DOK 1, đủ ba mốc:
> - w1 ôn bài 6 (hôm trước): hành tinh nào có vành đai rộng nhất. Giải thích nối "băng và đá" của vành đai với sao chổi hôm nay.
> - w2 ôn bài 2 (năm bài trước, khoảng một tuần), `fill_blank_bank`: đường đi quanh Mặt Trời là quỹ đạo. Câu là cầu sang ví dụ một ô Sao chổi (sao chổi cũng đi quanh Mặt Trời). Không dùng câu "Earth goes around the Sun once a day" vì bài 3 w1 đã hỏi đúng câu đó.
> - w3 ôn *Khủng long* bài 5 *Vì sao khủng long biến mất?* (ba mươi tư bài trước, rất xa), `true_false` Đúng: khối đá khổng lồ từ vũ trụ đã đâm vào Trái Đất. Đây là câu gọi lại duy nhất của ý này (SK-065 mục B bài 7, mục C), nói nhẹ, nhấn "từ rất lâu".
> Ý Explorer #10 bài 5 (đêm trời quang thấy sao lấp lánh) được nhắc ở ô Học đầu, không thành câu Khởi động.

### w1
id: 4849a48f-348a-4861-be52-062a7fe2a04c
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi/cac-hanh-tinh-khong-lo
prompt.en: Which planet has the widest rings?
prompt.vi: Hành tinh nào có vành đai rộng nhất?
image.brief: Dùng lại hình `explore_far_suns` ở bài `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat`. Từ khoá tìm ảnh (EN): starry night sky hills
image.alt.en: Countless stars above dark hills
image.alt.vi: Vô số ngôi sao trên dãy đồi tối
hint.en: Look for rings you can see clearly.
hint.vi: Em tìm vành đai nhìn thấy rõ nhé.
explanation_correct.en: Saturn's rings are pieces of ice and rock.
explanation_correct.vi: Vành đai Sao Thổ gồm những mảnh băng và đá.
explanation_wrong.en: Saturn has the widest, brightest rings.
explanation_wrong.vi: Sao Thổ có vành đai rộng và sáng nhất.
> Ba lựa chọn là ảnh hành tinh của bài 5, 6. Hình câu hỏi là trời sao (ảnh bài 3), không phải hành tinh nào. Giải thích khi đúng nhắc "băng và đá", cầu sang sao chổi.

#### option w1_jupiter
correct: false
feedback.en: Jupiter's rings are thin and very faint.
feedback.vi: Vành đai Sao Mộc mỏng và rất mờ.
label.en: Jupiter
label.vi: Sao Mộc
image.brief: Dùng lại hình `tray_jupiter` ở bài `he-mat-troi/cac-hanh-tinh-da`. Từ khoá tìm ảnh (EN): Jupiter Great Red Spot Cassini
image.alt.en: A huge striped planet with a red spot
image.alt.vi: Hành tinh rất lớn có sọc và một vết đỏ

#### option w1_saturn
correct: true
label.en: Saturn
label.vi: Sao Thổ
image.brief: Dùng lại hình `explore_saturn` ở bài `he-mat-troi/cac-hanh-tinh-khong-lo`. Từ khoá tìm ảnh (EN): Saturn rings Cassini mosaic
image.alt.en: A pale yellow planet with wide rings
image.alt.vi: Hành tinh vàng nhạt có vành đai rộng

#### option w1_mars
correct: false
feedback.en: Mars is a rocky planet with no rings.
feedback.vi: Sao Hoả là hành tinh đá, không có vành đai.
label.en: Mars
label.vi: Sao Hoả
image.brief: Dùng lại hình `explore_mars` ở bài `he-mat-troi/cac-hanh-tinh-da`. Từ khoá tìm ảnh (EN): Mars planet globe Viking
image.alt.en: A red-orange planet
image.alt.vi: Hành tinh màu đỏ cam
> [CẦN KIỂM] Sao Hoả không có vành đai.

### w2
id: e36226d2-4b47-4a66-8521-12e0130279c0
format: fill_blank_bank
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi/trai-dat-quay-quanh-mat-troi-mot-nam
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `q1` ở bài `he-mat-troi/trai-dat-tu-quay-ngay-va-dem`.
image.alt.en: The Sun at the edge of dark space
image.alt.vi: Mặt Trời ở mép vũ trụ tối
sentence.en: Earth's path around the Sun is its {1}.
sentence.vi: Đường Trái Đất đi quanh Mặt Trời gọi là {1}.
answers: w2_orbit
hint.en: Remember the thin path drawn around the Sun.
hint.vi: Em nhớ lại con đường mảnh vẽ quanh Mặt Trời nhé.
explanation_correct.en: Comets have orbits around the Sun, too.
explanation_correct.vi: Sao chổi cũng có quỹ đạo quanh Mặt Trời.
explanation_wrong.en: The path Earth travels around the Sun is its orbit.
explanation_wrong.vi: Đường Trái Đất đi quanh Mặt Trời là quỹ đạo.
> Ba thẻ là ba từ core của bài 1, 2 (spin, orbit, Solar System), ba hình giấy cắt của bài 1, 2; hình câu hỏi cũng là giấy cắt (một câu, một kiểu hình). Hình câu hỏi là nền vũ trụ có cung Mặt Trời, chưa có Trái Đất, chưa có dải quỹ đạo (hình câu q1 bài 1), nên không lộ đáp án. `alt` chép đúng bài 1, bài 2.
> Gợi ý trỏ cách vẽ dải quỹ đạo (mục E), không nói tên. Giải thích khi đúng là cầu sang ô Sao chổi.

#### bank w2_spin
label.en: spin
label.vi: sự tự quay
feedback.en: A spin is Earth turning, and it makes a day.
feedback.vi: Tự quay là Trái Đất xoay tròn, tạo ra một ngày.
image.brief: Dùng lại hình `explore_spin` ở bài `he-mat-troi/trai-dat-tu-quay-ngay-va-dem`.
image.alt.en: Earth turning in four steps, with a tiny house
image.alt.vi: Trái Đất quay qua bốn bước, có một ngôi nhà nhỏ

#### bank w2_orbit
label.en: orbit
label.vi: quỹ đạo
image.brief: Dùng lại hình `explore_orbit` ở bài `he-mat-troi/trai-dat-quay-quanh-mat-troi-mot-nam`.
image.alt.en: Earth at four places on a path around the Sun
image.alt.vi: Trái Đất ở bốn chỗ trên đường đi quanh Mặt Trời

#### bank w2_system
label.en: Solar System
label.vi: hệ Mặt Trời
feedback.en: The Solar System is the Sun and all its planets.
feedback.vi: Hệ Mặt Trời là Mặt Trời và tất cả các hành tinh.
image.brief: Dùng lại hình `explore_system` ở bài `he-mat-troi/trai-dat-quay-quanh-mat-troi-mot-nam`.
image.alt.en: The Sun with planets on paths around it
image.alt.vi: Mặt Trời và các hành tinh trên đường đi quanh nó

### w3
id: 8bbff969-53b3-4a55-ac89-21cb31597af1
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: khung-long/vi-sao-khung-long-bien-mat
prompt.en: Long ago, a giant rock from space hit Earth.
prompt.vi: Từ rất lâu, một khối đá khổng lồ từ vũ trụ đã đâm vào Trái Đất.
image.brief: Dùng lại hình `explore_rock` ở bài `khung-long/vi-sao-khung-long-bien-mat`. Từ khoá tìm ảnh (EN): asteroid artist concept NASA
image.alt.en: A painting of a giant space rock
image.alt.vi: Tranh vẽ khối đá khổng lồ trong vũ trụ
answer: true
hint.en: Think back to the dinosaurs, long, long ago.
hint.vi: Em nhớ lại thời khủng long, từ rất lâu về trước nhé.
explanation_correct.en: Scientists found the giant hole it made.
explanation_correct.vi: Các nhà khoa học đã tìm thấy cái hố rất lớn nó để lại.
explanation_wrong.en: A giant space rock hit Earth when dinosaurs lived.
explanation_wrong.vi: Một khối đá khổng lồ từ vũ trụ đã đâm vào Trái Đất thời khủng long.
feedback_false.en: Scientists found the giant hole this rock left.
feedback_false.vi: Các nhà khoa học đã tìm thấy cái hố khối đá ấy để lại.
> Câu gọi lại ý chính một của *Vì sao khủng long biến mất?* bằng đúng chữ "khối đá khổng lồ từ vũ trụ" của bài đó (bảng Tên gọi *Khủng long*: không gọi vật đó là thiên thạch). Câu không nhắc chuyện con vật chết; giải thích nối sang "hố" của ô Hố thiên thạch hôm nay. Hình là tranh tiểu hành tinh yên tĩnh, không có va chạm.
> [CẦN KIỂM] Hố Chicxulub (bán đảo Yucatán, Mê-hi-cô), khoảng sáu mươi sáu triệu năm trước (ghi chú *Khủng long* bài 5). Chữ cho trẻ không nêu tên, số.

## Học

> Năm ô: bầu trời đêm (nhắc lại Explorer #10 bài 5 và bài 5, 6), sao chổi (ý một), sao băng (ý hai), thiên thạch (ý ba), hố thiên thạch (ý ba, vế "thiên thạch lớn tạo ra hố").
> Cả năm ô là ảnh chụp thật. G5: hố ở sa mạc nước Mỹ, khối thiên thạch sắt ở Na-mi-bi-a, mưa sao băng nhìn thấy ở nhiều nơi trên Trái Đất (SK-065 mục B bài 7).

### explore
id: 341fbf2e-9c37-4194-ad3b-e224831a4d4c
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_night_sky
label.en: Night sky
label.vi: Bầu trời đêm
color: cham
sentence.en: On clear nights, we see stars and planets.
sentence.vi: Đêm trời quang, mình thấy sao và cả hành tinh.
image.brief: Dùng lại hình `explore_far_suns` ở bài `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat`. Từ khoá tìm ảnh (EN): starry night sky hills
image.alt.en: Countless stars above dark hills
image.alt.vi: Vô số ngôi sao trên dãy đồi tối
examples.1.en: stars twinkle, far, far away
examples.1.vi: các vì sao lấp lánh, ở rất, rất xa
examples.2.en: planets go around the Sun
examples.2.vi: các hành tinh đi quanh Mặt Trời
examples.3.en: sometimes, a comet comes by
examples.3.vi: thỉnh thoảng, có sao chổi ghé qua
examples.4.en: sometimes, a streak of light flashes past
examples.4.vi: thỉnh thoảng, có vệt sáng vụt qua
> Câu và ví dụ một nhắc lại Explorer #10 bài 5 (đêm trời quang thấy sao lấp lánh, sao ở rất xa); ví dụ hai nhắc bài 5, 6. Ví dụ ba, bốn mở sang ba ô sau.

#### group explore_comet
label.en: Comet
label.vi: Sao chổi
color: gi_dong
sentence.en: A comet is a ball of ice and dust.
sentence.vi: Sao chổi là một khối băng lẫn bụi.
image.brief: [ảnh] Một sao chổi sáng trên bầu trời đêm hay lúc chạng vạng: đầu sáng mờ, đuôi dài toả ra một phía, chụp từ mặt đất; mép dưới khung có đồi, rặng cây hay núi in đen; không người, không đèn thành phố gần, không chữ, không khung ngày giờ (ví dụ ảnh sao chổi năm 2020 hay năm 1997 có giấy phép PD hay CC BY; ảnh ESO ghi CC BY 4.0 được nhận). Lựa chọn câu q1, q3, thẻ câu q2, câu w1 bài 8 và từ `comet` dùng lại ảnh này. Từ khoá tìm ảnh (EN): comet tail night sky landscape
image.alt.en: A fuzzy light with a long glowing tail
image.alt.vi: Đốm sáng mờ có cái đuôi dài phát sáng
examples.1.en: it goes around the Sun, too
examples.1.vi: nó cũng đi quanh Mặt Trời
examples.2.en: near the Sun, it grows a long tail
examples.2.vi: tới gần Mặt Trời, nó mọc ra đuôi dài
examples.3.en: the tail points away from the Sun
examples.3.vi: đuôi luôn hướng ra xa Mặt Trời
examples.4.en: we can see it for many nights
examples.4.vi: mình có thể thấy nó nhiều đêm liền
> Ví dụ một nối w2 (quỹ đạo). Ví dụ bốn là bằng chứng cho câu q5 (sao chổi ở lại trên trời nhiều đêm, sao băng chỉ một giây).
> [CẦN KIỂM] Đuôi sao chổi luôn hướng ra xa Mặt Trời (gió Mặt Trời và ánh sáng đẩy khí, bụi); sao chổi sáng, nhìn thấy bằng mắt thường được nhiều đêm hay nhiều tuần liền; không phải sao chổi nào cũng thấy được bằng mắt thường.

#### group explore_shooting_star
label.en: Shooting star
label.vi: Sao băng
color: vang_hoe
sentence.en: Shooting stars are tiny rocks burning in our air.
sentence.vi: Sao băng là những hòn đá nhỏ cháy sáng trong không khí.
image.brief: [ảnh] Một vệt sao băng sáng, thẳng, vạch chéo qua bầu trời đêm đầy sao, chụp từ mặt đất; mép dưới khung có núi, đồi hay rặng cây in đen; chỉ một vệt sáng chính (không phải ảnh ghép nhiều vệt), không vệt máy bay nhấp nháy, không vệt vệ tinh; không người, không chữ (ảnh mưa sao băng tháng Tám của NASA, phạm vi công cộng, hay ảnh CC BY). Lựa chọn câu q1, q3, thẻ câu q4, hình câu q6 và từ `shooting_star` dùng lại ảnh này. Từ khoá tìm ảnh (EN): meteor streak night sky Perseid
image.alt.en: A bright streak across the night sky
image.alt.vi: Vệt sáng vụt qua bầu trời đêm
examples.1.en: it is not a star at all
examples.1.vi: nó hoàn toàn không phải là sao
examples.2.en: most are smaller than a grain of sand
examples.2.vi: phần lớn còn nhỏ hơn hạt cát
examples.3.en: it flashes by in about a second
examples.3.vi: nó vụt qua chỉ trong khoảng một giây
examples.4.en: people in many places see meteor showers
examples.4.vi: ở nhiều nơi trên Trái Đất, người ta thấy mưa sao băng
> Ví dụ một sửa `shooting_star_is_a_star`. Ví dụ bốn là ví dụ khắp thế giới (G5), mở từ `meteor_shower`. Không câu nào nói chuyện ước khi thấy sao băng (SK-065 mục B luật 5).
> [CẦN KIỂM] Phần lớn sao băng do hạt bụi, sỏi nhỏ hơn hạt cát; vệt sáng kéo dài khoảng dưới một giây tới vài giây; mưa sao băng xảy ra khi Trái Đất đi qua dải bụi do sao chổi để lại (chữ cho trẻ không nêu ý này).

#### group explore_meteorite
label.en: Meteorite
label.vi: Thiên thạch
color: nau_dat
sentence.en: A space rock that reaches the ground is a meteorite.
sentence.vi: Hòn đá từ vũ trụ rơi tới mặt đất gọi là thiên thạch.
image.brief: [ảnh] Một hòn thiên thạch sẫm màu, vỏ đen mỏng, nằm trên nền băng tuyết trắng ở Nam Cực, chụp gần vừa; có thể thấy mép găng tay hay dụng cụ ở mép khung, không thấy mặt người; không có thẻ số, nhãn, chữ, thước đo trong khung (ảnh NASA, phạm vi công cộng; nếu ảnh có thẻ số trên băng thì cắt khung bỏ). Thẻ Chơi `tray_meteorite`, lựa chọn câu q3, thẻ câu q4, câu w1 bài 8 dùng lại ảnh này. Từ khoá tìm ảnh (EN): meteorite on ice Antarctica NASA
image.alt.en: A dark rock lying on white ice
image.alt.vi: Hòn đá sẫm màu nằm trên băng trắng
examples.1.en: most are small, like pebbles
examples.1.vi: phần lớn nhỏ, như hòn cuội
examples.2.en: some are stone, some are heavy metal
examples.2.vi: có hòn bằng đá, có hòn bằng kim loại nặng
examples.3.en: the biggest one we know lies in Namibia
examples.3.vi: hòn lớn nhất ta biết nằm ở Na-mi-bi-a
examples.4.en: scientists study them to learn about space
examples.4.vi: các nhà khoa học nghiên cứu chúng để hiểu về vũ trụ
> Ví dụ ba là ví dụ châu Phi (G5). Ví dụ bốn nối *Đá và đất* (nhà khoa học nghiên cứu đá), không làm chủ ô (G2). [Nghe thử] giọng EN đọc "Namibia", giọng VI đọc "Na-mi-bi-a" (SK-065 Câu hỏi còn mở 3).
> [CẦN KIỂM] Phần lớn thiên thạch tìm thấy nhỏ, cỡ hòn sỏi tới nắm tay; có thiên thạch đá, thiên thạch sắt; thiên thạch Hoba ở Na-mi-bi-a nặng khoảng sáu mươi tấn, là khối thiên thạch nguyên vẹn lớn nhất từng biết, bằng sắt; nhiều thiên thạch được tìm trên băng Nam Cực vì đá sẫm màu dễ thấy trên băng trắng.

#### group explore_crater
label.en: Crater
label.vi: Hố thiên thạch
color: do_son
sentence.en: A big meteorite can make a huge crater.
sentence.vi: Thiên thạch lớn có thể tạo ra một cái hố rất to.
image.brief: [ảnh] Hố thiên thạch tròn rất lớn giữa sa mạc nước Mỹ (Meteor Crater, bang A-ri-dô-na) chụp từ trên cao: lòng hố tròn, vành hố nhô lên, đất đá nâu đỏ xung quanh; không thấy toà nhà, bãi xe, đường, chữ, logo (ảnh của Cục Địa chất Hoa Kỳ hay NASA, phạm vi công cộng; cắt khung bỏ khu nhà trên vành nếu có). Lựa chọn câu q3 dùng lại ảnh này. Từ khoá tìm ảnh (EN): Meteor Crater Arizona aerial
image.alt.en: A huge round hole in a desert
image.alt.vi: Cái hố tròn khổng lồ giữa sa mạc
examples.1.en: this one is in a desert in America
examples.1.vi: hố này ở một sa mạc tại nước Mỹ
examples.2.en: it is very old, but still easy to see
examples.2.vi: hố rất lâu đời mà vẫn còn thấy rõ
examples.3.en: the Moon has many more craters
examples.3.vi: Mặt Trăng có nhiều hố hơn rất nhiều
examples.4.en: no air there, so space rocks do not burn up
examples.4.vi: ở đó không có không khí, nên đá vũ trụ không cháy hết
> "Crater" · "hố" là từ core bài 4 (Mặt Trăng); ô này dùng lại, không làm từ vựng. Ví dụ ba, bốn nối bài 4 (Mặt Trăng có nhiều hố, không có không khí) với ý hai hôm nay (đá cháy trong không khí). Tên địa danh chỉ ở `brief` và dòng `>`; chữ cho trẻ nói "một sa mạc tại nước Mỹ" (G2: không làm tên bài, ý chính).
> [CẦN KIỂM] Meteor Crater rộng khoảng một ki-lô-mét hai, sâu khoảng một trăm bảy mươi mét, hình thành khoảng năm mươi nghìn năm trước. Mặt Trăng có nhiều hố hơn Trái Đất vì không có không khí làm đá cháy, không có mưa, gió, cây cối xoá dần hố cũ (chữ cho trẻ chỉ nói vế không khí).

### new_words
id: f94d5366-c3cf-48c3-a57c-c1f42d6a546a
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: comet, shooting_star, meteorite

## Chơi

> SK-117 lô 3 (content-editor 05/12, nháp AI): khay cũ `build_tray` (id cũ `f5a43ee7-…` thôi dùng) đổi sang ráp chuỗi `arrange_board` `row` (`causal_chain`), **bậc 2, mắt giữa trống**: năm ô, hai ô mốc ở hai đầu ("Rock in space" · "Hòn đá ngoài vũ trụ" và "Big ones make craters" · "Đá lớn tạo ra hố"), bé đặt ba thẻ ở giữa, **không nhãn mũi tên**. Chuỗi: Hòn đá ngoài vũ trụ → Lao vào không khí → Cháy sáng rực → Rơi tới mặt đất → Đá lớn tạo ra hố. Trò chơi dùng ngay ý chính hai, ba và ô Hố thiên thạch: sao băng và thiên thạch là **cùng một hòn đá** ở hai lúc khác nhau.
> **Đã kiểm ý chính như Bảng rà dặn:** ý chính hai ("hòn đá nhỏ cháy sáng trong không khí") và ý ba ("rơi tới mặt đất là thiên thạch") đúng là một chuỗi, nên giữ `row`. Sao chổi (ý chính một) không ở trong chuỗi; ý đó còn ở câu q1, q2, q3, q5. Chuỗi thêm ô mốc cuối "hố" (ô Học thứ năm) để hai đầu đều cố định, đúng dạng mắt giữa trống của Bảng rà.
> Kiểm trùng Quiz: câu q4 (`order_sequence`) xếp ba bước ngoài vũ trụ → vệt sáng → trên mặt đất, trùng ba ô của chuỗi. Chơi dài hơn (thêm ô lao vào không khí và ô hố), không thẻ nào trùng ảnh câu q4 (ô mốc đầu là ảnh tiểu hành tinh khác `q4_space`, ô cháy sáng là ảnh sao băng rất sáng, không phải `explore_shooting_star`). Vẫn là trùng một phần; ghi cho pm (đề xuất ở ticket). Hai thẻ `tray_fireball`, `tray_meteorite` giữ ảnh của món khay cũ, vốn là ảnh của lựa chọn câu q5, q3 (cảnh báo `option_and_card` có từ trước, không tăng).
> Bỏ khay cũ: hai sao chổi, sao băng mảnh, thiên thạch sắt (nhóm sao chổi, sao băng, thiên thạch cũ) và tia sét, pháo hoa, hòn cuội (nhóm `limit`). **Ảnh gốc chuyển chỗ:** `tray_comet_two` → lựa chọn `q5_comet` (từ `tail` trỏ theo); `tray_iron_meteorite` → thẻ từ `q2_meteorite` (từ `meteorite` trỏ theo). `tray_comet`, `tray_meteor`, `tray_lightning`, `tray_fireworks`, `tray_pebble` là "Dùng lại hình", bỏ không ảnh hưởng gốc.
> Năm thẻ ảnh chụp, cắt vuông 1:1: hai thẻ giữ khoá ảnh khay cũ, **ba ảnh mới** (`arrange_space_rock`, `arrange_our_air`, `arrange_crater`). Không dùng `explore_crater` (lựa chọn `q3_crater`), `q4_space` (thẻ câu q4).
> [CẦN KIỂM] Phần lớn hòn đá cháy hết trên cao; chỉ hòn lớn hơn mới còn sót phần rơi tới mặt đất; chỉ hòn rất lớn mới tạo ra hố. Nhãn "Big ones make craters" nói rõ "hòn lớn"; `feedback` thẻ "Lands on the ground" nói "còn sót một phần". Ảnh tiểu hành tinh ở ô mốc to hơn hòn đá thành sao băng rất nhiều; thẻ chỉ minh hoạ "đá ngoài vũ trụ" (như `q4_space`).

### arrange
id: f07ca931-3537-4dce-a06f-ba02bde4b319
type: arrange_board
version: 1
layout: row
prompt.en: Follow a space rock all the way to Earth.
prompt.vi: Em lần theo hòn đá từ vũ trụ tới tận Trái Đất.
fixed: arrange_s1, arrange_s5
messages.start.en: The rock in space and the crater are set.
messages.start.vi: Hòn đá ngoài vũ trụ và cái hố đã đặt sẵn.
messages.done.en: Great! The same rock is a shooting star, then a meteorite.
messages.done.vi: Tuyệt! Cùng một hòn đá, lúc đầu là sao băng, sau đó là thiên thạch.
> `prompt` tám từ; `start` chín từ; `done` hai câu, một và mười từ. Chữ mới, **cần clip** EN và VI (`prompt`, `start`, `done`, năm nhãn thẻ, ba `feedback`).

#### slot arrange_s1
answer: arrange_space_rock

#### slot arrange_s2
answer: arrange_our_air

#### slot arrange_s3
answer: tray_fireball

#### slot arrange_s4
answer: tray_meteorite

#### slot arrange_s5
answer: arrange_crater

#### card tray_meteorite
label.en: Lands on the ground
label.vi: Rơi tới mặt đất
feedback.en: Some rock is left. Where does it end up?
feedback.vi: Còn sót lại một phần đá. Nó dừng lại ở đâu?
image.brief: Ô cắt vuông 1:1 từ ảnh `explore_meteorite` (chép credit, chỉ thêm crop; hòn đá sẫm ở giữa khung). Từ khoá tìm ảnh (EN): meteorite on ice Antarctica NASA
image.alt.en: A dark rock lying on white ice
image.alt.vi: Hòn đá sẫm màu nằm trên băng trắng

#### card arrange_space_rock
label.en: Rock in space
label.vi: Hòn đá ngoài vũ trụ
image.brief: [ảnh] Ảnh chụp thật một tiểu hành tinh nhỏ hay một mặt trăng đá nhỏ xù xì ngoài vũ trụ, trên nền đen (ảnh tàu thăm dò NASA hay ESA ghi PD hoặc CC BY, ví dụ Eros, Itokawa, Ryugu, Phobos; đọc dòng credit ở trang gốc); **phải khác ảnh `q4_space`** đã chọn (khác vật, khác dáng); không phải tranh vẽ, không có Trái Đất, tàu, chữ, logo. Thẻ vuông 1:1, khối đá trọn vẹn giữa khung. Ảnh đã chọn: tiểu hành tinh 433 Eros do tàu NEAR của NASA chụp (PD). Từ khoá tìm ảnh (EN): asteroid Eros photo NASA OR Itokawa
image.alt.en: A lumpy grey rock floating in space
image.alt.vi: Hòn đá xám lồi lõm trôi trong vũ trụ
> Ô mốc đầu, không cần `feedback`.

#### card tray_fireball
label.en: Burns bright
label.vi: Cháy sáng rực
feedback.en: Rushing through air makes it hot. Then what?
feedback.vi: Lao qua không khí làm nó nóng lên. Rồi sao nữa?
image.brief: [ảnh] Một sao băng rất sáng, vệt dày, đầu vệt loé xanh lục hay trắng, vạch qua bầu trời đêm trên núi hay mặt hồ; khác ảnh `explore_shooting_star` (vệt to, sáng hơn, cảnh khác); chỉ một vệt chính; không người, không chữ, không vệt máy bay (ảnh PD hay CC BY). Câu q5 (lựa chọn đúng) và từ `meteor_shower` dùng lại ảnh này. Thẻ vuông 1:1, giữ đầu vệt sáng trong khung. Từ khoá tìm ảnh (EN): bright fireball meteor night sky
image.alt.en: A very bright streak over the mountains
image.alt.vi: Vệt sáng rực vụt qua trên dãy núi

#### card arrange_crater
label.en: Big ones make craters
label.vi: Đá lớn tạo ra hố
image.brief: [ảnh] Một hố thiên thạch tròn khác Meteor Crater của `explore_crater`. Ảnh đã chọn: hố Tenoumer ở Mauritania (Michael Dennig, PD), chụp từ trên cao hay từ vành hố, thấy rõ lòng hố tròn và vành nhô lên; không toà nhà, đường lớn, xe, người, chữ, logo (ảnh PD hay CC BY; ảnh vệ tinh NASA nếu rõ). Thẻ vuông 1:1, cả vành hố nằm trong khung. Từ khoá tìm ảnh (EN): Tenoumer crater aerial
image.alt.en: A round crater with a raised rim
image.alt.vi: Cái hố tròn có vành nhô cao
> Ô mốc cuối, không cần `feedback`. [CẦN KIỂM] Hố Tenoumer ở Mauritania, rộng khoảng một ki-lô-mét chín (designer ghi "Đức" ở Thảo luận, có lẽ vì tên ảnh tiếng Đức "Krater"). Chữ cho trẻ không nêu tên, số.

#### card arrange_our_air
label.en: Hits our air
label.vi: Lao vào không khí
feedback.en: Before it can burn, what must it rush into?
feedback.vi: Trước khi cháy, nó phải lao vào đâu?
image.brief: [ảnh] Ảnh chụp thật từ trạm vũ trụ quốc tế (NASA, phạm vi công cộng): mép cong của Trái Đất, phía trên là **lớp không khí mỏng phát sáng xanh lam** viền quanh, rồi tới nền vũ trụ đen; không thấy vùng Đông Nam Á, không có phần nào của trạm, tấm pin, chữ, khung ngày giờ. Thẻ vuông 1:1, viền xanh nằm ngang giữa khung. Từ khoá tìm ảnh (EN): Earth atmosphere limb ISS photo blue layer
image.alt.en: A thin blue layer of air around Earth
image.alt.vi: Lớp không khí mỏng màu xanh bao quanh Trái Đất
> Năm thẻ, ba thẻ bé đặt (trong `arrange_card_count` Discoverer ba tới sáu). Nhãn EN dài nhất hai mươi mốt ký tự ("Big ones make craters"), từ EN dài nhất bảy ký tự; VI dài nhất mười chín ("Hòn đá ngoài vũ trụ"). `feedback` dài nhất chín từ, hỏi cách nghĩ, không nói ô nào. Thẻ trong file không theo thứ tự đúng.

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Format: `single_choice` (q1, q5), `fill_blank_bank` (q2, câu Từ mới, từ `meteorite`), `multi_choice` (q3, bốn lựa chọn, **một** đáp án đúng), `order_sequence` (q4, ba thẻ), `true_false` (q6, lời Na, **Đúng**). Năm format.
> Mọi câu là ảnh chụp ở câu hỏi và lựa chọn.
> Đáp án: q1 sao chổi, q2 thiên thạch, q3 thiên thạch, q4 ngoài vũ trụ → vệt sáng → trên mặt đất, q5 sao băng, q6 Đúng.

### q1
id: e0e49e46-6175-412c-a4c6-7c87721717ed
format: single_choice
version: 1
dok: 1
prompt.en: Which one is a comet?
prompt.vi: Đâu là sao chổi?
image.brief: Dùng lại hình `explore_far_suns` ở bài `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat`. Từ khoá tìm ảnh (EN): starry night sky hills
image.alt.en: Countless stars above dark hills
image.alt.vi: Vô số ngôi sao trên dãy đồi tối
hint.en: Remember what happens to ice near the Sun.
hint.vi: Em nhớ lại băng ra sao khi tới gần Mặt Trời nhé.
explanation_correct.en: Near the Sun, a comet's ice makes a glowing tail.
explanation_correct.vi: Tới gần Mặt Trời, băng của sao chổi tạo ra cái đuôi sáng.
explanation_wrong.en: A comet has a fuzzy head and a long tail.
explanation_wrong.vi: Sao chổi có phần đầu mờ và một cái đuôi dài.
> DOK 1: nhận ra sao chổi bằng hình. Hai lựa chọn sai cũng là vật sáng trên trời: sao băng (vệt sáng, dễ lẫn vì có "đuôi"), trăng lưỡi liềm (bài 4).

#### option q1_meteor
correct: false
feedback.en: This tiny rock burns up in a second.
feedback.vi: Đây là hòn đá nhỏ, cháy hết chỉ trong một giây.
label.en: shooting star
label.vi: sao băng
image.brief: Dùng lại hình `explore_shooting_star`. Từ khoá tìm ảnh (EN): meteor streak night sky Perseid
image.alt.en: A bright streak across the night sky
image.alt.vi: Vệt sáng vụt qua bầu trời đêm

#### option q1_comet
correct: true
label.en: comet
label.vi: sao chổi
image.brief: Dùng lại hình `explore_comet`. Từ khoá tìm ảnh (EN): comet tail night sky landscape
image.alt.en: A fuzzy light with a long glowing tail
image.alt.vi: Đốm sáng mờ có cái đuôi dài phát sáng

#### option q1_crescent
correct: false
feedback.en: This is the Moon, lit by sunlight.
feedback.vi: Đây là Mặt Trăng, sáng nhờ ánh Mặt Trời.
label.en: thin crescent Moon
label.vi: trăng lưỡi liềm
image.brief: Dùng lại hình `explore_shapes` ở bài `he-mat-troi/mat-trang-trang-tron-trang-khuyet`. Từ khoá tìm ảnh (EN): crescent moon dusk evening sky
image.alt.en: A thin curve of Moon at dusk
image.alt.vi: Vầng trăng mảnh lúc chạng vạng

### q2
id: cc571a09-1b02-42d6-a160-8564c55251e3
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `tray_desert` ở bài `da-va-dat/cac-loai-dat-o-viet-nam`. Từ khoá tìm ảnh (EN): desert sand dunes sparse shrubs
image.alt.en: Sand dunes in a dry desert
image.alt.vi: Đồi cát giữa sa mạc khô
sentence.en: A space rock that lands on Earth is a {1}.
sentence.vi: Hòn đá từ vũ trụ rơi xuống Trái Đất là {1}.
answers: q2_meteorite
hint.en: Think which one you could pick up and hold.
hint.vi: Em nghĩ xem thứ nào nhặt lên cầm được nhé.
explanation_correct.en: Meteorites are space rocks we can touch and study.
explanation_correct.vi: Thiên thạch là đá vũ trụ mình chạm và nghiên cứu được.
explanation_wrong.en: A space rock on the ground is a meteorite.
explanation_wrong.vi: Hòn đá vũ trụ nằm trên mặt đất là thiên thạch.
> Câu Từ mới: ô trống là từ core `meteorite`; câu không có gốc từ "meteor". Ba thẻ là danh từ chỉ vật trong vũ trụ, cùng là ảnh chụp. Hình câu hỏi là một sa mạc (nơi đá có thể rơi xuống), không phải hố hay hòn đá (lộ đáp án).

#### bank q2_comet
label.en: comet
label.vi: sao chổi
feedback.en: A comet is ice and dust, far out in space.
feedback.vi: Sao chổi là băng và bụi, ở tít ngoài vũ trụ.
image.brief: Dùng lại hình `explore_comet`. Từ khoá tìm ảnh (EN): comet tail night sky landscape
image.alt.en: A fuzzy light with a long glowing tail
image.alt.vi: Đốm sáng mờ có cái đuôi dài phát sáng

#### bank q2_planet
label.en: planet
label.vi: hành tinh
feedback.en: A planet is a big world going around the Sun.
feedback.vi: Hành tinh là một thế giới lớn đi quanh Mặt Trời.
image.brief: Dùng lại hình `explore_mars` ở bài `he-mat-troi/cac-hanh-tinh-da`. Từ khoá tìm ảnh (EN): Mars planet globe Viking
image.alt.en: A red-orange planet
image.alt.vi: Hành tinh màu đỏ cam

#### bank q2_meteorite
label.en: meteorite
label.vi: thiên thạch
image.brief: [ảnh] Một khối thiên thạch sắt màu nâu sẫm, mặt có nhiều vết lõm tròn như dấu ngón tay ấn, đặt trên nền trơn sáng, chụp gần; không có thẻ tên, nhãn số, chữ, thước đo, tay người (ảnh PD hay CC BY). Từ `meteorite` dùng lại ảnh này. (SK-117 lô 3: ảnh gốc chuyển từ món khay cũ `tray_iron_meteorite` sang thẻ này, cùng ảnh, cùng bản cắt.) Từ khoá tìm ảnh (EN): iron meteorite specimen thumbprints
image.alt.en: A heavy brown metal rock with dents
image.alt.vi: Khối kim loại nâu sẫm nặng, có nhiều vết lõm

### q3
id: 20ac8464-b1e2-4adb-8aee-0bf7f60e030d
format: multi_choice
version: 1
dok: 2
prompt.en: Which one could you hold in your hand?
prompt.vi: Thứ nào em có thể cầm trên tay?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng
image.brief: Dùng lại hình `soil` ở bài `da-va-dat/dat-gom-nhung-gi`. Từ khoá tìm ảnh (EN): hand holding garden soil
image.alt.en: Garden soil in a hand
image.alt.vi: Nắm đất vườn trong lòng bàn tay
hint.en: Think about size, and where each one ends up.
hint.vi: Em nghĩ về độ lớn, và nơi mỗi thứ dừng lại nhé.
explanation_correct.en: Small meteorites fit in a hand. Museums keep many.
explanation_correct.vi: Thiên thạch nhỏ nằm vừa bàn tay. Nhiều bảo tàng giữ chúng.
explanation_wrong.en: Only the meteorite reaches the ground, small enough to hold.
explanation_wrong.vi: Chỉ thiên thạch rơi tới mặt đất, nhỏ vừa tay cầm.
> DOK 2: suy ra từ ba ý chính cùng lúc (sao chổi rất to và ở xa; sao băng cháy hết trên cao; hố là chỗ đất bị đá lớn đập vào). **Một** đáp án đúng (luật phân bố `multi_choice` của chủ đề, `_topic.md`). Hình câu hỏi là bàn tay cầm nắm đất (gợi "cầm trên tay"), không phải vật nào trong bốn lựa chọn.
> [CẦN KIỂM] Nhân sao chổi rộng cỡ vài ki-lô-mét tới vài chục ki-lô-mét.

#### option q3_comet
correct: false
feedback.en: A comet is huge and stays far out in space.
feedback.vi: Sao chổi rất to và ở tít ngoài vũ trụ.
label.en: comet
label.vi: sao chổi
image.brief: Dùng lại hình `explore_comet`. Từ khoá tìm ảnh (EN): comet tail night sky landscape
image.alt.en: A fuzzy light with a long glowing tail
image.alt.vi: Đốm sáng mờ có cái đuôi dài phát sáng

#### option q3_meteorite
correct: true
label.en: meteorite
label.vi: thiên thạch
image.brief: Dùng lại hình `explore_meteorite`. Từ khoá tìm ảnh (EN): meteorite on ice Antarctica NASA
image.alt.en: A dark rock lying on white ice
image.alt.vi: Hòn đá sẫm màu nằm trên băng trắng

#### option q3_crater
correct: false
feedback.en: A crater is a giant hole in the ground.
feedback.vi: Hố thiên thạch là một cái hố khổng lồ trên mặt đất.
label.en: crater
label.vi: hố thiên thạch
image.brief: Dùng lại hình `explore_crater`. Từ khoá tìm ảnh (EN): Meteor Crater Arizona aerial
image.alt.en: A huge round hole in a desert
image.alt.vi: Cái hố tròn khổng lồ giữa sa mạc

#### option q3_meteor
correct: false
feedback.en: A shooting star burns up high in the air.
feedback.vi: Sao băng cháy hết ở trên cao trong không khí.
label.en: shooting star
label.vi: sao băng
image.brief: Dùng lại hình `explore_shooting_star`. Từ khoá tìm ảnh (EN): meteor streak night sky Perseid
image.alt.en: A bright streak across the night sky
image.alt.vi: Vệt sáng vụt qua bầu trời đêm

### q4
id: dfd01ace-8b2d-4096-b324-dd6abb2b0ec4
format: order_sequence
version: 1
dok: 2
prompt.en: Put a meteorite's trip in order.
prompt.vi: Xếp hành trình của thiên thạch theo thứ tự.
image.brief: Dùng lại hình `explore_far_suns` ở bài `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat`. Từ khoá tìm ảnh (EN): starry night sky hills
image.alt.en: Countless stars above dark hills
image.alt.vi: Vô số ngôi sao trên dãy đồi tối
answer: q4_space, q4_streak, q4_ground
hint.en: Start far out, where there is no air.
hint.vi: Em bắt đầu từ thật xa, nơi không có không khí nhé.
explanation_correct.en: It flies in space, glows in our air, then lands.
explanation_correct.vi: Nó bay ngoài vũ trụ, cháy sáng trong không khí, rồi rơi xuống đất.
explanation_wrong.en: First space, then a glowing streak, then the ground.
explanation_wrong.vi: Đầu tiên ở ngoài vũ trụ, rồi thành vệt sáng, rồi rơi xuống đất.
> DOK 2: xếp ba bước của một quá trình, nối ý hai và ý ba (sao băng và thiên thạch là cùng một hòn đá ở hai lúc khác nhau). Thẻ trong file không theo thứ tự đúng. `order_sequence` không có `feedback`; app đọc `hint`. Ba thẻ là ảnh chụp.

#### item q4_ground
label.en: rock on the ground
label.vi: hòn đá trên mặt đất
image.brief: Dùng lại hình `explore_meteorite`. Từ khoá tìm ảnh (EN): meteorite on ice Antarctica NASA
image.alt.en: A dark rock lying on white ice
image.alt.vi: Hòn đá sẫm màu nằm trên băng trắng

#### item q4_space
label.en: rock in space
label.vi: hòn đá ngoài vũ trụ
image.brief: [ảnh] Ảnh chụp thật một tiểu hành tinh nhỏ ngoài vũ trụ: khối đá xám xù xì, có hố, trên nền đen (ảnh tàu thăm dò của NASA, ví dụ Bennu hay Eros, phạm vi công cộng; đọc dòng credit ở trang gốc); không phải tranh vẽ, không có Trái Đất, tàu, chữ, logo. Từ khoá tìm ảnh (EN): asteroid Bennu photo NASA
image.alt.en: A grey, bumpy rock in dark space
image.alt.vi: Khối đá xám xù xì trong vũ trụ tối
> Ảnh chụp thật (không dùng tranh `explore_rock` của *Khủng long*), để cả ba thẻ cùng là ảnh chụp. Tiểu hành tinh trong ảnh to hơn hòn đá thành sao băng rất nhiều; thẻ chỉ minh hoạ "đá ngoài vũ trụ". [CẦN KIỂM] Chuyên môn xác nhận dùng ảnh tiểu hành tinh cho bước "đá ngoài vũ trụ" là được.

#### item q4_streak
label.en: bright streak in the sky
label.vi: vệt sáng trên trời
image.brief: Dùng lại hình `explore_shooting_star`. Từ khoá tìm ảnh (EN): meteor streak night sky Perseid
image.alt.en: A bright streak across the night sky
image.alt.vi: Vệt sáng vụt qua bầu trời đêm

### q5
id: 33d420f6-85d7-4524-b92a-f6c35e457e1c
format: single_choice
version: 1
dok: 2
prompt.en: Which one is gone in about a second?
prompt.vi: Thứ nào vụt tắt chỉ trong khoảng một giây?
image.brief: Dùng lại hình `explore_starry` ở bài `bau-troi-ngay-va-dem/cac-vi-sao`. Từ khoá tìm ảnh (EN): starry night sky countryside
image.alt.en: Countless dots of light above trees
image.alt.vi: Vô số chấm sáng phía trên rặng cây
hint.en: Think how long each one stays in the sky.
hint.vi: Em nghĩ xem mỗi thứ ở trên trời bao lâu nhé.
explanation_correct.en: A shooting star burns up in a flash.
explanation_correct.vi: Sao băng cháy hết chỉ trong chớp mắt.
explanation_wrong.en: A shooting star flashes by and is gone.
explanation_wrong.vi: Sao băng vụt qua rồi tắt ngay.
> DOK 2: so sánh ba vật sáng theo thời gian bé thấy được: sao băng (ví dụ ba ô Sao băng), sao chổi (ví dụ bốn ô Sao chổi), Sao Mai (bài 5, câu q6). Ba ảnh khác ảnh câu q1 ở lựa chọn đúng (ảnh sao băng rất sáng `tray_fireball`, nay là thẻ Chơi), để câu không lặp câu q1.

#### option q5_comet
correct: false
feedback.en: A comet stays in the sky for many nights.
feedback.vi: Sao chổi ở trên trời nhiều đêm liền.
label.en: comet
label.vi: sao chổi
image.brief: [ảnh] Một sao chổi sáng có hai đuôi thấy rõ (một đuôi xanh lam thẳng, một đuôi trắng hơi cong) trên bầu trời đêm, mép dưới có rặng cây hay đồi in đen; khác ảnh `explore_comet` (cảnh khác, hai đuôi); không người, không chữ, không khung ngày giờ (ảnh PD hay CC BY). Từ `tail` dùng lại ảnh này. (SK-117 lô 3: ảnh gốc chuyển từ món khay cũ `tray_comet_two` sang lựa chọn này, cùng ảnh, cùng bản cắt.) Từ khoá tìm ảnh (EN): comet two tails blue white night
image.alt.en: A glowing ball with two long tails
image.alt.vi: Đốm sáng có hai cái đuôi dài
> [CẦN KIỂM] Sao chổi có thể có hai đuôi: đuôi khí (xanh lam, thẳng) và đuôi bụi (trắng, cong). Chữ cho trẻ chỉ nói "hai đuôi".

#### option q5_venus
correct: false
feedback.en: The Morning Star shines for a long time at dawn.
feedback.vi: Sao Mai sáng rất lâu lúc rạng sáng.
label.en: Morning Star
label.vi: Sao Mai
image.brief: Dùng lại hình `q6` ở bài `he-mat-troi/cac-hanh-tinh-da`. Từ khoá tìm ảnh (EN): Venus morning star dawn sky
image.alt.en: A very bright dot in the dawn sky
image.alt.vi: Chấm sáng rực trên bầu trời rạng sáng

#### option q5_fireball
correct: true
label.en: shooting star
label.vi: sao băng
image.brief: Dùng lại hình `tray_fireball`. Từ khoá tìm ảnh (EN): bright fireball meteor night sky
image.alt.en: A very bright streak over the mountains
image.alt.vi: Vệt sáng rực vụt qua trên dãy núi

### q6
id: f9b47fba-5b23-4aa5-aae5-e3c67141f146
format: true_false
version: 1
dok: 3
misconception: shooting_star_is_a_star
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Shooting stars cannot be stars. Real stars are huge suns.
statement.vi: Sao băng không thể là sao. Sao thật là những mặt trời khổng lồ.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: true
image.brief: Dùng lại hình `explore_shooting_star`. Từ khoá tìm ảnh (EN): meteor streak night sky Perseid
image.alt.en: A bright streak across the night sky
image.alt.vi: Vệt sáng vụt qua bầu trời đêm
hint.en: Remember how big and far a real star is.
hint.vi: Em nhớ lại một ngôi sao thật to và xa thế nào nhé.
explanation_correct.en: A shooting star is a tiny rock, not a star.
explanation_correct.vi: Sao băng là một hòn đá nhỏ, không phải ngôi sao.
explanation_wrong.en: Shooting stars are tiny space rocks. Real stars are huge.
explanation_wrong.vi: Sao băng là những hòn đá nhỏ từ vũ trụ. Sao thật thì khổng lồ.
feedback_false.en: A real star is a huge sun, far, far away.
feedback_false.vi: Một ngôi sao thật là một mặt trời khổng lồ, ở rất, rất xa.
> DOK 3: kiểm một lập luận dùng bằng chứng của bài 3 (các ngôi sao là những mặt trời ở rất xa, khổng lồ) để bác ý "sao băng là ngôi sao rơi". Na nói **đúng** (đáp án Đúng), khác bài 5, 6, 8 (Na chưa đúng), để bé không quen "câu sáu Na luôn sai" (`_topic.md`: bài 5 tới 8 nên có thêm câu Đúng). Bé còn giữ ý sai `shooting_star_is_a_star` sẽ chọn "Na chưa đúng", nên câu vẫn bắt được misconception (như *Đá và đất* bài 13 câu q6, Na đúng).
> Lời Na hai câu, chín từ EN. `explanation_correct` là đúng chữ `correction` của misconception (sửa "small" thành "tiny" cho khớp ý chính hai), đứng một mình được.
> Chữ cấm: không nói chuyện ước khi thấy sao băng.

## Từ vựng

### comet
id: 52db7522-d658-46d4-ba17-4a482434212f
tier: core
term.en: comet
term.vi: sao chổi
example.en: We saw a comet with a long, glowing tail.
example.vi: Mình đã thấy một sao chổi có cái đuôi dài phát sáng.
image.brief: Dùng lại hình `explore_comet`. Từ khoá tìm ảnh (EN): comet tail night sky landscape
image.alt.en: A fuzzy light with a long glowing tail
image.alt.vi: Đốm sáng mờ có cái đuôi dài phát sáng

### shooting_star
id: 158692c1-ae84-494d-8eb7-f8ada5c2edcb
tier: core
term.en: shooting star
term.vi: sao băng
example.en: A shooting star flashes across the night sky.
example.vi: Sao băng vụt qua bầu trời đêm.
image.brief: Dùng lại hình `explore_shooting_star`. Từ khoá tìm ảnh (EN): meteor streak night sky Perseid
image.alt.en: A bright streak across the night sky
image.alt.vi: Vệt sáng vụt qua bầu trời đêm

### meteorite
id: cfb89577-da3e-4c25-9934-fce2538769ad
tier: core
term.en: meteorite
term.vi: thiên thạch
example.en: This heavy meteorite is made of metal.
example.vi: Hòn thiên thạch nặng này làm bằng kim loại.
image.brief: Dùng lại hình `q2_meteorite`. Từ khoá tìm ảnh (EN): iron meteorite specimen thumbprints
image.alt.en: A heavy brown metal rock with dents
image.alt.vi: Khối kim loại nâu sẫm nặng, có nhiều vết lõm
> Ba từ core, trong giới hạn Discoverer. [Nghe thử] giọng EN đọc "meteorite".

### tail
id: 48bb413a-4d0b-4bd6-b955-2ee451de4287
tier: extra
term.en: tail
term.vi: đuôi
example.en: Near the Sun, the comet grows a tail.
example.vi: Tới gần Mặt Trời, sao chổi mọc ra đuôi.
image.brief: Dùng lại hình `q5_comet`. Từ khoá tìm ảnh (EN): comet two tails blue white night
image.alt.en: A glowing ball with two long tails
image.alt.vi: Đốm sáng có hai cái đuôi dài

### meteor_shower
id: 6cc1811b-fb3b-4118-ad5d-babc04bc254e
tier: extra
term.en: meteor shower
term.vi: mưa sao băng
example.en: In a meteor shower, we see many shooting stars.
example.vi: Khi có mưa sao băng, mình thấy rất nhiều sao băng.
image.brief: Dùng lại hình `tray_fireball`. Từ khoá tìm ảnh (EN): bright fireball meteor night sky
image.alt.en: A very bright streak over the mountains
image.alt.vi: Vệt sáng rực vụt qua trên dãy núi
> Thay từ `extra` "meteor" ticket gợi ý: "meteor" chỉ là tên khác của "shooting star", câu ví dụ tiếng Việt không dịch được mà không chèn chữ Anh (luật đọc bằng máy). "Meteor shower" · "mưa sao băng" là cụm bé hay nghe trên tin tức, có ở ví dụ bốn ô Sao băng (G5).

## Thưởng

### comet_card
id: b2078080-09b2-4b5a-9d6e-c41eaa35fe4b
set: solar_system
rarity: common
name.en: Comet
name.vi: Sao chổi
tag.en: Icy visitor
tag.vi: Vị khách băng giá
fact.en: Some comets come back again and again. One returns about every seventy-six years.
fact.vi: Có những sao chổi quay lại nhiều lần. Có một sao chổi cứ khoảng bảy mươi sáu năm lại ghé qua.
> Chọn thẻ sao chổi, không chọn hố thiên thạch (`_topic.md` Còn mở 4): sao chổi là vật mới nhất của bài và là hình đẹp nhất để sưu tầm; hố thiên thạch đã có ở ô Học và dễ làm thẻ thành thẻ về một địa danh (G2).
> [CẦN KIỂM] Sao chổi Halley quay lại khoảng bảy mươi lăm tới bảy mươi sáu năm một lần; lần gần nhất năm một nghìn chín trăm tám mươi sáu, lần tới khoảng năm hai nghìn không trăm sáu mươi mốt. Chữ cho trẻ không nêu tên sao chổi (tên người), không nêu năm.
image.brief: [ảnh] Một sao chổi sáng có đuôi dài, khác `explore_comet` và `tray_comet_two` (cảnh khác: trên biển, trên núi tuyết hay trên sa mạc), chụp từ mặt đất lúc chạng vạng hay ban đêm; không người, không đèn lớn, không chữ, không khung ngày giờ; ảnh PD hay CC BY (ảnh sao chổi năm 1986 của NASA nếu rõ đẹp). Từ khoá tìm ảnh (EN): bright comet over landscape night
image.alt.en: A bright comet with a long tail
image.alt.vi: Sao chổi sáng có đuôi dài

## Ghi chú cho hoạ sĩ

- **Hình giấy cắt:** không có hình mới. Câu w2 dùng lại bốn hình giấy cắt của bài 1, 2 (`q1`, `explore_spin` ở bài 1; `explore_orbit`, `explore_system` ở bài 2): cả câu là giấy cắt.
- **Chơi (SK-117 lô 3):** bảng `row` năm thẻ ảnh chụp cắt vuông 1:1, hai ô mốc ở hai đầu. **Ba ảnh mới:** ô mốc đầu `arrange_space_rock` (tiểu hành tinh hay mặt trăng đá nhỏ thật, khác `q4_space`), `arrange_our_air` (lớp không khí xanh mỏng ở mép Trái Đất chụp từ trạm vũ trụ, không thấy Đông Nam Á, không thấy trạm), ô mốc cuối `arrange_crater` (hố thiên thạch khác Meteor Crater; đã chọn hố Tenoumer). Hai thẻ cắt vuông từ ảnh có sẵn: `tray_fireball`, `tray_meteorite` (từ `explore_meteorite`).
- **Ảnh mới cần tìm:** sao chổi (`explore_comet`), sao chổi hai đuôi (`q5_comet`, ảnh gốc cũ của `tray_comet_two`), sao băng (`explore_shooting_star`), sao băng rất sáng (`tray_fireball`), thiên thạch trên băng Nam Cực (`explore_meteorite`), thiên thạch sắt (`q2_meteorite`, ảnh gốc cũ của `tray_iron_meteorite`), hố thiên thạch ở sa mạc (`explore_crater`), tiểu hành tinh thật (`q4_space`), sao chổi cho thẻ (`comet_card`), ba ảnh bảng Chơi ở trên. Ưu tiên NASA, Cục Địa chất Hoa Kỳ (phạm vi công cộng), ESO (CC BY 4.0); đọc dòng credit ở trang gốc.
- **Ba ảnh sao chổi** khác nhau rõ (cảnh, số đuôi). **Hai ảnh sao băng** khác nhau rõ (vệt mảnh trên trời sao, vệt rất sáng trên núi). **Hai ảnh tiểu hành tinh** (`q4_space`, `arrange_space_rock`) và **hai ảnh hố** (`explore_crater`, `arrange_crater`) khác nhau rõ. Không ảnh nào là ảnh ghép nhiều vệt sao băng (ảnh ghép nhiều lần chụp không phải điều mắt thấy).
- **Dùng lại:** bài 3 `explore_far_suns`; bài 4 `explore_shapes`; bài 5 `explore_mars`, `tray_jupiter`, `q6`; bài 6 `explore_saturn`; bài 1 `q1`, `explore_spin`; bài 2 `explore_orbit`, `explore_system`; *Vì sao khủng long biến mất?* `explore_rock`; Explorer *Các vì sao* `explore_starry`; *Các loại đất* `tray_desert`; *Đất gồm những gì?* `soil`. Kệ cũ dùng lại `explore_lightning`, `tray_fireworks`, `w1_stone`; SK-117 lô 3 bỏ các món đó.
- **Không dùng:** tranh va chạm, cảnh cháy nổ, cảnh khủng long chết; ảnh người cầm thiên thạch thấy mặt; ảnh có thẻ số, thước đo, biển tên bảo tàng; vệt máy bay, vệ tinh giả làm sao băng.
- **Một câu, một bảng, một kiểu hình:** mọi câu Quiz, câu w1 và bảng Chơi là ảnh chụp; câu w3 là tranh (một hình, không có lựa chọn); câu w2 toàn giấy cắt.
- **Màu:** Học: Bầu trời đêm `cham`, Sao chổi `gi_dong`, Sao băng `vang_hoe`, Thiên thạch `nau_dat`, Hố thiên thạch `do_son`. Chơi: bảng `row` không có màu nhóm.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (`explore`, năm nhóm), `word_list` (`new_words`, ba từ core: comet, shooting_star, meteorite).
  - Chơi (SK-117 lô 3): `arrange_board` (`arrange`), `layout: row`, năm ô, `fixed: arrange_s1, arrange_s5`, ba thẻ bé đặt ở giữa, không nhãn mũi tên. Dòng `id:` để trống (chạy `ids`); `id` khay cũ `f5a43ee7-8ee2-4ade-a8d7-9e7a136e7e60` thôi dùng.
  - Khởi động: `single_choice` (w1), `fill_blank_bank` (w2), `true_false` (w3 Đúng). DOK 1.
  - Quiz: `single_choice` (q1, q5), `fill_blank_bank` (q2), `multi_choice` (q3, bốn lựa chọn, một đúng), `order_sequence` (q4, ba thẻ), `true_false` (q6 **Đúng**, `speaker: na`, `misconception: shooting_star_is_a_star`). Năm format. DOK 1, 1, 2, 2, 2, 3.
- **Tham chiếu:** `recall_from.lesson` trỏ `he-mat-troi/cac-hanh-tinh-khong-lo` (w1, bài 6), `he-mat-troi/trai-dat-quay-quanh-mat-troi-mot-nam` (w2, bài 2), `khung-long/vi-sao-khung-long-bien-mat` (w3, có id). Bài 2, 6 phải có id trước.
- **Màn Chơi, ví dụ để kiểm:**
  - ô một "Rock in space" và ô năm "Big ones make craters" đã có; đặt Hits our air, Burns bright, Lands on the ground vào ô hai, ba, bốn → `done`;
  - đặt Lands on the ground vào ô hai → thẻ bật lại, hiện `feedback` của thẻ đó.
- **Số từ EN trên một màn:** Học khoảng ba mươi bốn từ (mục tiêu 9, hướng dẫn 3, năm nhãn 7, câu dài nhất 10, ô Từ mới 5), vượt ba mươi vì năm ô và mục tiêu dài (ba tên vật). Nếu PM muốn đúng ba mươi thì bỏ nhãn "Night sky" thành "Sky" và rút mục tiêu thành "I can tell comets and shooting stars apart." (khi đó thiên thạch không ở mục tiêu). Quiz nhiều chữ nhất: q6 (khoảng hai mươi tư từ), q3 (khoảng hai mươi từ).
- **Từ EN có thể ngoài Starters/Movers:** comet, shooting star, meteorite, meteor shower, tail, crater, streak, flash, dusty, icy, burning up, Namibia, America, museums, rush, rim, dents. Nghe thử giọng EN đọc "meteorite", "Namibia"; giọng VI đọc "thiên thạch", "Na-mi-bi-a".
- **Chính tả Anh:** "coloured" (alt dùng lại của Explorer).
- **Giọng đọc:** chuỗi VI không chữ số, không ký hiệu, không dấu "—".
