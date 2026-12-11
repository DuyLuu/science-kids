---
id: 5b14fef7-178a-42e5-8708-b44201918804
topic: cac-vi-sao-va-vu-tru
slug: dai-ngan-ha
order: 4
stage: core
est_minutes: 14
sensitive: false
archived: false
ai_draft: true
thinking_tool: layer
---

## Tiêu đề
en: The Milky Way
vi: Dải Ngân Hà
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json`.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-103, ngày 03/12/2026. Mọi dòng `id:` để trống; dev chạy `ids`.
> SK-130 (07/12): viết lại theo K1–K16, nháp AI, chưa người duyệt.

## Mục tiêu
en: I can describe the shape of the Milky Way and our place in it.
vi: Em mô tả được hình dạng dải Ngân Hà và chỗ của chúng ta trong đó.
> G1–G5: tên bài là tên một phần của vũ trụ (thiên hà của ta), không phải địa danh. Đoạn một nêu tên gọi ở nhiều nền văn hoá ("sông sữa", "sông bạc"), không một nước duy nhất.
> Ranh giới (`_topic.md`): Scientist #1 bài 3 đã dạy từ `galaxy` (core) và "Mặt Trời đi quanh tâm Ngân Hà"; bài này không dạy lại, không in đậm `galaxy`. Không dạy: các thiên hà khác và nhóm thiên hà (bài 5, chỉ một `fact` về hai đám Mây Ma-gien-lăng), năm ánh sáng (bài 6), lỗ đen (chỉ ở `fact` thẻ thưởng).

## Ý chính
1.en: The Milky Way's misty band is made of billions of faint, distant stars.
1.vi: Dải sáng mờ của Ngân Hà gồm hàng tỉ ngôi sao mờ ở rất xa.
2.en: Our galaxy is a flat, spinning disc of stars with spiral arms.
2.vi: Thiên hà của ta là một cái đĩa sao dẹt, đang quay, có các nhánh xoắn.
3.en: We live inside the disc, so we see it from inside as a band.
3.vi: Ta sống bên trong cái đĩa, nên từ bên trong ta thấy nó thành một dải sáng.
> Từ cụ thể tới trừu tượng: dải sáng thấy được → hình dạng không thấy được → vì sao hình dạng ấy cho ta một dải. Câu EN mười hai, mười một, mười bốn từ.
> Ghép ý chính với đoạn đọc (đếm tay, máy kiểm lại): ý một ↔ đoạn một (câu đầu: misty, band; đoạn một là ô thứ nhất); ý hai ↔ đoạn ba (câu đầu: galaxy, flat, spinning; với đoạn hai chỉ galaxy, star); ý ba ↔ đoạn bốn (câu đầu: live, inside, disc; với đoạn ba chỉ disc). Đoạn hai (mọi sao ta thấy thuộc Ngân Hà) và năm (vệt bụi tối) không ghép ý chính.
> K1–K16 (SK-130, 07/12): bậc viết lại chữ (đoạn hai tới năm viết lại; Khởi động, Chơi, Thí nghiệm, Quiz, ảnh giữ); trước trượt 5/16 (K3 K4 K9 K12 K15) → sau 0/16; vòng 2: câu đầu đoạn một rút 14 → 12 từ (bỏ "of light", ghép ý chính một vẫn misty + band); K14 = 3 (disc, bulge, spiral arm; Milky Way đã dạy ở Scientist #1 bài 3; máy trước lô: 2); thêm bốn so sánh mới (đĩa ăn cơm, hạt thóc trên cánh đồng, cái rừng, tấm rèm dày), mỗi so sánh một dòng `[CẦN KIỂM]` ở đoạn của nó.

## Khởi động

> Hai câu, khác dạng: w1 `single_choice` ôn Scientist #1 bài 3 (Mặt Trời đi quanh tâm thiên hà; nền cho đoạn hai, ba), w2 `true_false` ôn bài 3 (sao trong chòm ở xa gần khác nhau). DOK một. w2 đáp án Sai.

### w1
id: 3a3851d6-ff2f-4a89-b16e-de01e71bbf70
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi-va-trong-luc/trong-luc-giu-cac-hanh-tinh
prompt.en: What does the Sun travel around?
prompt.vi: Mặt Trời đi quanh cái gì?
image.brief: Dùng lại hình `read_p1` ở bài `he-mat-troi-va-trong-luc/trong-luc-giu-cac-hanh-tinh`.
image.alt.en: Earth on its path around the Sun
image.alt.vi: Trái Đất trên đường đi quanh Mặt Trời
hint.en: Think of the biggest layer in the "who circles whom" game.
hint.vi: Em nhớ lại tầng lớn nhất trong trò "ai đi quanh ai".
explanation_correct.en: Yes. The Sun circles the centre of our galaxy, the Milky Way.
explanation_correct.vi: Đúng rồi. Mặt Trời đi quanh tâm thiên hà của ta, dải Ngân Hà.
explanation_wrong.en: The answer is the centre of the Milky Way. Gravity holds the Sun in that orbit.
explanation_wrong.vi: Đáp án là tâm dải Ngân Hà. Trọng lực giữ Mặt Trời trên quỹ đạo ấy.
> Bốn lựa chọn là ảnh chụp thật mượn từ Scientist #1 bài 2, 3 (thẻ Chơi), Discoverer *Hệ Mặt Trời* bài 5. Hình câu hỏi app ẩn.

#### option w1_centre
correct: true
label.en: The centre of the Milky Way
label.vi: Tâm dải Ngân Hà
image.brief: Dùng lại hình `arrange_centre` ở bài `he-mat-troi-va-trong-luc/trong-luc-giu-cac-hanh-tinh`. Từ khoá tìm ảnh (EN): Milky Way galactic centre night sky
image.alt.en: The bright middle of the Milky Way at night
image.alt.vi: Vùng giữa sáng rực của dải Ngân Hà ban đêm

#### option w1_earth
correct: false
feedback.en: Earth goes around the Sun, not the other way round.
feedback.vi: Trái Đất đi quanh Mặt Trời, không phải ngược lại.
label.en: Earth
label.vi: Trái Đất
image.brief: Dùng lại hình `arrange_earth` ở bài `he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat`. Từ khoá tìm ảnh (EN): whole Earth from space DSCOVR Americas
image.alt.en: The whole round Earth seen from space
image.alt.vi: Cả quả Trái Đất tròn nhìn từ vũ trụ

#### option w1_moon
correct: false
feedback.en: The Moon is far smaller than the Sun. It circles Earth.
feedback.vi: Mặt Trăng nhỏ hơn Mặt Trời rất nhiều. Nó đi quanh Trái Đất.
label.en: The Moon
label.vi: Mặt Trăng
image.brief: Dùng lại hình `arrange_moon` ở bài `he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat`. Từ khoá tìm ảnh (EN): full Moon telescope NASA
image.alt.en: The full Moon against a black sky
image.alt.vi: Trăng tròn trên nền trời đen

#### option w1_jupiter
correct: false
feedback.en: Jupiter is a planet. It circles the Sun, like Earth does.
feedback.vi: Sao Mộc là một hành tinh. Nó đi quanh Mặt Trời, như Trái Đất.
label.en: Jupiter
label.vi: Sao Mộc
image.brief: [ảnh] Chép nguyên ảnh `tray_jupiter` của Discoverer bài `he-mat-troi/cac-hanh-tinh-da`, giữ crop và credit (`same_as` không sang nhóm tuổi khác): Sao Mộc màu thật chụp từ tàu Cassini (NASA, phạm vi công cộng), thấy Vết Đỏ Lớn. Từ khoá tìm ảnh (EN): Jupiter Cassini true colour
image.alt.en: A huge striped planet with a red spot
image.alt.vi: Hành tinh rất lớn có sọc và một vết đỏ

### w2
id: e2c6703c-4f66-4315-b213-6d169326fdc6
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cac-vi-sao-va-vu-tru/chom-sao
prompt.en: All the stars in a constellation are the same distance from us.
prompt.vi: Mọi ngôi sao trong một chòm sao đều cách ta một khoảng như nhau.
image.brief: Dùng lại hình `read_p1` ở bài `cac-vi-sao-va-vu-tru/chom-sao`.
image.alt.en: Seven bright stars shaped like a ladle over dunes
image.alt.vi: Bảy ngôi sao sáng xếp thành hình cái gáo trên đồi cát
answer: false
hint.en: Remember the cups that made a W from just one spot.
hint.vi: Em nhớ lại những chiếc cốc chỉ thành chữ W khi nhìn từ một chỗ.
explanation_correct.en: Stars in a constellation lie at very different distances from us.
explanation_correct.vi: Các ngôi sao trong một chòm sao ở những khoảng cách rất khác nhau.
explanation_wrong.en: It is false. Some stars are far behind others. They only line up from Earth.
explanation_wrong.vi: Câu này sai. Có sao ở xa phía sau sao khác. Chúng chỉ xếp hàng khi nhìn từ Trái Đất.
feedback_true.en: They only look the same distance. Some are much farther away.
feedback_true.vi: Chúng chỉ trông như cách đều. Có sao ở xa hơn nhiều.
> Đáp án Sai: `explanation_correct` đứng một mình (thẻ ôn).

## Đọc

> Câu hỏi trục: Why does our galaxy look like a band in the night sky? · Vì sao thiên hà của ta trông như một dải trên bầu trời đêm?
> SK-130 (07/12): đọc lại theo K1–K16. Năm đoạn, khoảng 208 từ EN (đếm tay: 42 · 42 · 43 · 46 · 35). Ký tự EN (bỏ `**`, `{key}`, đếm tay): khoảng 236 · 200 · 224 · 227 · 192, dài nhất đoạn một. VI khoảng 215 · 200 · 240 · 248 · 175, dài nhất đoạn bốn. Máy đếm lại.
> Mạch: dải sáng mờ trên trời đêm, nhìn kỹ là vô số sao → mọi sao ta thấy thuộc thiên hà của ta, Mặt Trời chỉ là một hạt trong cánh đồng sao → hình dạng: cái đĩa dẹt đang quay, khối phồng ở giữa, các nhánh xoắn; mọi hình cả thiên hà là hình vẽ → ta ở trong đĩa, như đứng trong rừng, nên thấy sao chen thành một dải → mảng tối là bụi chắn sao; đoạn cuối trả lời câu hỏi trục ("the band is our galaxy, seen from inside").
> Dừng lại nghĩ sau đoạn ba: sống trong một cái đĩa sao dẹt thì bầu trời trông thế nào; đoạn bốn và thí nghiệm "Thiên hà bằng gạo" trả lời. Không chấm (D6).
> Từ in đậm: Milky Way (đoạn một), disc, bulge, spiral arm (đoạn ba).
> Hình: ba ảnh thật (dải Ngân Hà vắt ngang trời, trường sao dày đặc, vệt bụi tối) và hai sơ đồ giấy cắt (thiên hà nhìn từ trên, nhìn từ cạnh).

### read
id: c0a21cda-324f-4315-a4a1-5dee3d3c7d87
type: read_passage
version: 1
stop.after: 3
stop.question.en: You live inside a flat disc of stars. What will your night sky look like?
stop.question.vi: Em sống bên trong một cái đĩa sao dẹt. Bầu trời đêm của em sẽ trông thế nào?

#### paragraph read_p1
text.en: Far from city lights, a misty band stretches across the night sky. Some people called it a river of milk. Others called it a silver river. It is the **Milky Way**{milky_way}. Through binoculars, the mist breaks up into countless faint stars.
text.vi: Ở nơi xa đèn thành phố, một dải sáng mờ vắt ngang bầu trời đêm. Có người gọi nó là dòng sông sữa. Có người gọi là dòng sông bạc. Đó là dải Ngân Hà. Nhìn qua ống nhòm, màn sáng mờ tách ra thành vô số ngôi sao mờ.
image.brief: [ảnh] Dải Ngân Hà vắt thành vòng cung trên rừng thông tối ở Vườn quốc gia Rocky Mountain (NPS/Jeremy M. White, phạm vi công cộng), cắt bỏ hai mép; **khác** ảnh vùng lõi Ngân Hà của Scientist #1 bài 3. Không người, không đèn, không chữ, không nhãn. Từ khoá tìm ảnh (EN): Milky Way arch Rocky Mountain National Park
image.alt.en: A misty band of stars arching across the night sky
image.alt.vi: Dải sao mờ vắt thành vòng cung ngang trời đêm
> [CẦN KIỂM] (1) Tên "Milky Way" từ tiếng Hy Lạp, Latinh ("đường sữa"); tên Hán Việt "Ngân Hà" nghĩa là "sông bạc". (2) Nhìn qua ống nhòm, dải sáng tách thành nhiều sao (Ga-li-lê thấy bằng kính thiên văn năm một nghìn sáu trăm mười). Nguồn (chưa mở): NASA Science, "Milky Way Galaxy"; NASA Space Place, "What Is a Galaxy?". Đoạn một không nói tên người (G2). Từ `milky_way` là từ thêm ở Scientist #1 bài 3, ở đây là từ core (bài dạy chính vật này ở mức sâu hơn).

#### paragraph read_p2
text.en: Every star you can see at night belongs to our galaxy. The Milky Way is a huge group of stars held by gravity. It has hundreds of billions of stars. The Sun is one, like a grain of rice in a field.
text.vi: Mọi ngôi sao em thấy trong đêm tối đều thuộc về thiên hà của ta. Dải Ngân Hà là một nhóm sao khổng lồ, được trọng lực giữ lại. Nó có hàng trăm tỉ ngôi sao. Mặt Trời chỉ là một, như một hạt thóc trên cả cánh đồng.
image.brief: [ảnh] Trường sao dày ở vùng phình Ngân Hà hướng Nhân Mã, ảnh Hubble SWEEPS (NASA, ESA, K. Sahu; Commons ghi phạm vi công cộng): sao nhiều màu chen kín khung, không thấy rìa; không chữ. **Khác** ảnh cụm sao `read_p3` của bài 2. Từ khoá tìm ảnh (EN): Sagittarius star field Hubble SWEEPS
image.alt.en: A crowded field of countless stars
image.alt.vi: Một vùng trời chen kín vô số ngôi sao
> [CẦN KIỂM] (1) Dải Ngân Hà có khoảng một trăm tới bốn trăm tỉ ngôi sao. (2) Mọi ngôi sao riêng lẻ thấy bằng mắt thường đều thuộc dải Ngân Hà. Nguồn (chưa mở): NASA Science, "Milky Way Galaxy". "galaxy" không in đậm (từ core của Scientist #1 bài 3).
> SK-130 vòng 2, `rubric_number_density`: đoạn hai có một con số thật là "hundreds of billions"; "one" chỉ là đại từ ("The Sun is one"), không phải số liệu. Mốc hạt thóc đi kèm làm con số dễ hình dung (K16), nên giữ.
> SK-130: câu đầu đoạn đặt ý "mọi sao em thấy đều thuộc Ngân Hà" lên trước để bác ý sai `milky_way_only_band` ngay trong bài (q6 hỏi đúng điều này); thêm một so sánh mới (K4).
> [CẦN KIỂM] So sánh mới "Mặt Trời như một hạt thóc trên cả cánh đồng": chỉ để bé thấy mình bé tới đâu giữa hàng trăm tỉ sao, không phải tỉ lệ đúng (một cánh đồng nhỏ có chừng hàng chục triệu hạt thóc, ít hơn số sao). Người duyệt chuyên môn xem có cần đổi sang hình ảnh lớn hơn. Hạt thóc cũng khớp thí nghiệm gạo.

#### paragraph read_p3
text.en: Far away, our galaxy would look like a flat, spinning plate. We call this shape a **disc**. It has a bright **bulge** in the middle and curving **spiral arms**{spiral_arm}. No spacecraft has left the Milky Way. So every picture of it is a drawing.
text.vi: Từ thật xa, thiên hà của ta giống một cái đĩa ăn cơm đang quay. Ta gọi hình dạng ấy là đĩa. Ở giữa có khối phồng sáng, quanh đó là các nhánh xoắn cong. Chưa tàu vũ trụ nào bay ra khỏi dải Ngân Hà. Vì vậy mọi hình cả thiên hà đều là hình vẽ.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), thiên hà xoắn ốc nhìn thẳng từ trên xuống, **khung ngang 3:2** (khung đọc trong `image-slots.json` là 3:2; ảnh dọc sẽ bị báo lệch khung), nền vũ trụ chàm sẫm: khối phồng tròn vàng nhạt sáng ở giữa có thanh ngắn, bốn nhánh xoắn bằng nhiều lớp giấy kem, xanh lam nhạt, tím nhạt cuộn ra ngoài, lấm tấm chấm sao; vài dải bụi nâu mảnh dọc theo các nhánh. Không đánh dấu Mặt Trời, không mũi tên, không chữ, không số. **Khác** `q1_galaxy` và thẻ thưởng của Scientist #1 bài 3 (bố cục, số nhánh, có dải bụi). Từ khoá tìm ảnh (EN): barred spiral galaxy face-on illustration
image.alt.en: Our galaxy from above: a bright middle, spiral arms
image.alt.vi: Thiên hà của ta vẽ từ trên xuống: lõi sáng và các nhánh xoắn
> SK-130: ý trước tên sau (cái đĩa ăn cơm đang quay, rồi mới "disc"); đoạn còn ba câu sự kiện (hình đĩa, khối phồng và nhánh, chưa tàu nào ra) và hai câu đỡ (đặt tên, hệ quả). Câu hai "We call this shape a disc" tách ra để câu một ngắn (mười một từ).
> [CẦN KIỂM] So sánh mới "thiên hà như một cái đĩa ăn cơm đang quay" (đĩa tròn dẹt, nhìn từ trên là tròn): chỉ so hình dạng, không so kích cỡ. Khớp thí nghiệm đĩa gạo.
> [CẦN KIỂM] (1) Dải Ngân Hà là thiên hà xoắn ốc có thanh chắn, đĩa dẹt, có khối phồng ở giữa; đĩa quay quanh tâm. (2) Chưa tàu vũ trụ nào ra khỏi Ngân Hà; mọi hình cả Ngân Hà là hình vẽ dựa trên đo đạc. Nguồn (chưa mở): NASA Science, "Milky Way Galaxy"; NASA/JPL-Caltech, "Milky Way Galaxy artist's concept" (ghi rõ là hình vẽ). Chữ cho trẻ không nói "thanh chắn".

#### think read_think_band
label.en: A band of crowded stars
label.vi: Một dải sao chen chúc
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung tròn, dãy đồi tối ở đáy: trời đêm chàm, một dải sao dày vắt chéo qua khung, hai bên dải chỉ có vài sao thưa. Không mũi tên, không chữ. Ba lựa chọn Dừng lại nghĩ cùng khung, cùng đồi. Từ khoá tìm ảnh (EN): Milky Way band across night sky
image.alt.en: A thick band of stars across a sparse sky
image.alt.vi: Một dải sao dày vắt qua bầu trời thưa sao

#### think read_think_even
label.en: Stars spread evenly everywhere
label.vi: Sao rải đều khắp nơi
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: sao rải đều khắp bầu trời, không chỗ nào dày hơn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): evenly scattered stars night sky
image.alt.en: Stars spread evenly across the whole sky
image.alt.vi: Sao rải đều khắp bầu trời

#### think read_think_ball
label.en: One big round ball of stars
label.vi: Một quả cầu sao to tròn
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: giữa trời một khối sao tròn dày đặc, chung quanh trống. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): globular star cluster
image.alt.en: A round clump of stars in an empty sky
image.alt.vi: Một khối sao tròn giữa bầu trời trống
> Ba hình là kết quả, không chấm; đoạn bốn trả lời. Câu hỏi hai câu, tám và bảy từ; lựa chọn dài nhất năm từ.

#### paragraph read_p4
text.en: We live inside the disc, in a small arm far from the centre. In a forest, trees crowd your view sideways but not upwards. Our galaxy is the same. Along the disc, stars crowd into a band. Out of the disc, you see far fewer stars.
> SK-130 vòng 2, `rubric_lead_sentence`: câu đầu có "disc" nhưng thuật ngữ đã được tả và in đậm ở đoạn ba ("a flat, spinning plate ... We call this shape a disc"); đoạn bốn dùng lại từ đã học (K1 đạt). Câu đầu giữ nguyên để ghép ý chính ba.
> 13 từ: "in a small arm far from the centre" (câu một; nói chỗ ở trong một nhánh nhỏ, xa phần giữa, hai ý dính nhau, tách ra thì Chơi và q4 mất nền).
text.vi: Ta sống bên trong cái đĩa, ở một nhánh nhỏ xa phần giữa. Trong rừng, nhìn ngang thấy cây chen kín, nhìn lên thấy thưa hơn. Thiên hà của ta cũng vậy. Nhìn dọc theo đĩa, em thấy sao chen chúc thành một dải. Nhìn ra ngoài đĩa, em thấy ít sao hơn nhiều.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), thiên hà nhìn ngang từ cạnh, khung ngang nền chàm sẫm: đĩa sao rất mỏng và dài nằm ngang giữa khung, khối phồng vàng nhạt tròn dẹt ở chính giữa; trong đĩa, cách khối phồng khoảng một nửa đường tới mép, một chấm vàng hoè nhỏ có quầng (Mặt Trời). Không mũi tên, không đường nhìn, không chữ, không số. Từ khoá tìm ảnh (EN): Milky Way edge-on Sun position diagram
image.alt.en: Our galaxy side-on: a thin disc, the Sun inside
image.alt.vi: Thiên hà của ta nhìn ngang: đĩa mỏng, Mặt Trời ở trong
> SK-130: đoạn một ý (vì sao ta thấy một dải); thêm so sánh cái rừng (K4); câu cũ "That is why ... from inside" dời xuống câu cuối đoạn năm để đoạn cuối trả lời câu hỏi trục. Câu đầu giữ nguyên chữ để ghép ý chính ba (live, inside, disc).
> [CẦN KIỂM] So sánh mới "trong rừng, nhìn ngang thấy cây chen kín, nhìn lên thấy thưa hơn": ví cái nhìn dọc đĩa với nhìn ngang trong rừng. Người duyệt xem có hợp (rừng thưa thì không đúng).
> [CẦN KIỂM] (1) Mặt Trời ở trong đĩa, trên một nhánh nhỏ (nhánh Lạp Hộ), cách tâm khoảng hai mươi sáu nghìn năm ánh sáng, khoảng một nửa bán kính đĩa. pm chốt 03/12 vẽ ở khoảng một nửa bán kính; designer đã vẽ lại thẻ thưởng Scientist #1 bài 3 cho khớp (cùng mẫu `galaxyTop`). (2) Dải sáng là đĩa nhìn từ bên trong. Nguồn (chưa mở): NASA Science, "Milky Way Galaxy"; NASA Space Place, "What Is a Galaxy?". Chữ cho trẻ nói "far from the centre", không nói số.

#### paragraph read_p5
text.en: Dark patches split the band in places. Huge clouds of dust block starlight, like a thick curtain. The dust hides our galaxy's centre from our eyes. So the band is our galaxy, seen from inside.
text.vi: Có những mảng tối chia cắt dải sáng. Những đám mây bụi khổng lồ chắn ánh sáng của sao, như một tấm rèm dày. Bụi che phần giữa thiên hà khỏi mắt ta. Vậy dải sáng chính là thiên hà của ta, nhìn từ bên trong.
image.brief: [ảnh] "Dark Rift 2012" (NASA, phạm vi công cộng): một đoạn dải Ngân Hà có vệt bụi tối lớn chạy dọc giữa dải sáng, nền sao dày; không người, không chữ, không nhãn. **Khác** ảnh `read_p1` (cận hơn, vệt bụi là chủ thể). Từ khoá tìm ảnh (EN): Milky Way Dark Rift 2012 NASA
image.alt.en: Dark lanes of dust inside a bright band of stars
image.alt.vi: Những vệt bụi tối giữa dải sao sáng
fact.en: From the southern half of Earth, you can see two small galaxies beside ours!
fact.vi: Từ nửa phía nam Trái Đất, em có thể thấy hai thiên hà nhỏ ở cạnh thiên hà của ta!
> SK-130: bỏ câu kính thiên văn nhìn xuyên bụi (không câu hỏi nào dùng; đoạn gọn); thêm câu cuối trả lời câu hỏi trục; so sánh tấm rèm dày (K4).
> [CẦN KIỂM] So sánh mới "mây bụi như một tấm rèm dày chắn sao": rèm chắn ánh sáng, bụi vũ trụ chắn phần lớn ánh sáng nhìn thấy. Người duyệt xem.
> [CẦN KIỂM] (1) Vệt tối trong dải Ngân Hà là mây bụi giữa các sao. (2) Tâm Ngân Hà bị bụi che với ánh sáng thường; quan sát được bằng hồng ngoại, tia X, sóng vô tuyến. (3) Đám Mây Ma-gien-lăng Lớn và Nhỏ là hai thiên hà vệ tinh, thấy bằng mắt thường từ nửa phía nam. Nguồn (chưa mở): NASA Science, "Milky Way Galaxy"; NASA, "Large Magellanic Cloud". `fact` không trùng `fact` thẻ thưởng; nối bài 5 (thiên hà khác).

### new_words
id: 71c619f8-a5b6-452b-b086-41156f315cc8
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: milky_way, disc, bulge, spiral_arm

## Chơi

> Xếp tầng `arrange_board` / `stack` (khớp `thinking_tool: layer`): "cái nào nằm trong cái nào", từ trên xuống, mỗi tầng nằm trong tầng ngay trên nó. Năm ô, ô một đặt sẵn (dải Ngân Hà), bé đặt bốn thẻ: một nhánh xoắn → các ngôi sao gần ta → Hệ Mặt Trời → Trái Đất. Chế độ `check_all`.
> Dừng ở Ngân Hà, không có "nhóm thiên hà", "vũ trụ" (để bài 5). Khác Scientist #1 bài 3 (`stack` "ai đi quanh ai"): ở đây là chứa trong nhau, không phải quỹ đạo.
> Năm thẻ giấy cắt cùng nền (một kiểu hình, vuông một trên một), vì không có ảnh thật cho "một nhánh của thiên hà ta" và "các ngôi sao gần ta". Không nhãn tầng (lộ đáp án). Nền `background_image` khung năm trên sáu là năm vòng lồng nhau mờ, không lộ thứ tự thẻ.

### arrange
id: eebc3d4a-a095-4e0a-9411-0598bc2fc938
type: arrange_board
version: 1
layout: stack
prompt.en: Which is inside which? Put the biggest at the top.
prompt.vi: Cái nào nằm trong cái nào? Em đặt cái lớn nhất lên trên cùng nhé.
fixed: arrange_s1
background_image.brief: [hình vẽ] Nền giấy cắt style E (SK-103), khung năm trên sáu, năm tầng ngang cao bằng nhau xếp từ trên xuống; tầng trên cùng chàm sẫm có lấm tấm sao, xuống dưới nhạt dần; mép mỗi tầng hơi cong ôm lấy tầng dưới như những chiếc bát lồng nhau. Không vật, không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): nested layers dark to light background
background_image.alt.en: Five layers, each one cupping the one below
background_image.alt.vi: Năm tầng, tầng trên ôm lấy tầng dưới
messages.start.en: The Milky Way holds everything else here. What is inside it?
messages.start.vi: Dải Ngân Hà chứa mọi thứ ở đây. Cái gì nằm trong nó?
messages.done.en: Yes! Earth is in the Solar System, among nearby stars, in one arm of our galaxy.
messages.done.vi: Đúng rồi! Trái Đất ở trong Hệ Mặt Trời, giữa các ngôi sao gần ta, trong một nhánh của thiên hà.

#### slot arrange_s1
answer: arrange_galaxy

#### slot arrange_s2
answer: arrange_arm

#### slot arrange_s3
answer: arrange_nearby

#### slot arrange_s4
answer: arrange_solar

#### slot arrange_s5
answer: arrange_earth

#### card arrange_galaxy
label.en: The Milky Way
label.vi: Dải Ngân Hà
image.brief: [hình vẽ] Giấy cắt style E (SK-103), thẻ vuông nền chàm sẫm: thiên hà xoắn ốc nhìn từ trên xuống, thấy trọn, lõi vàng nhạt, nhánh kem và xanh lam nhạt. Năm thẻ cùng nền, mỗi thẻ một vật ở giữa, cỡ vật gần bằng nhau trên thẻ (không lộ thứ tự bằng cỡ). Không mũi tên, không chữ. Có thể cắt từ `read_p3` (bản vuông). Từ khoá tìm ảnh (EN): spiral galaxy face-on
image.alt.en: A spiral galaxy seen from above
image.alt.vi: Một thiên hà xoắn ốc nhìn từ trên xuống

#### card arrange_arm
label.en: One spiral arm
label.vi: Một nhánh xoắn
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng nền: một dải cong rộng bằng nhiều lớp giấy kem và xanh lam nhạt, lấm tấm rất nhiều chấm sao, hai đầu nhạt dần. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): galaxy spiral arm stars
image.alt.en: A curved, starry strip of a galaxy
image.alt.vi: Một dải cong đầy sao của thiên hà
feedback.en: An arm is one part of the galaxy's disc, full of stars.
feedback.vi: Một nhánh là một phần của đĩa thiên hà, đầy sao.

#### card arrange_nearby
label.en: Our nearby stars
label.vi: Các ngôi sao gần ta
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng nền: khoảng mười ngôi sao giấy nhiều màu (đỏ, cam, trắng, xanh lam) rải thưa, một chấm vàng nhạt có quầng ở giữa. Không mũi tên, không chữ, không dải nối. Từ khoá tìm ảnh (EN): nearby stars around the Sun
image.alt.en: A few scattered stars around a yellow one
image.alt.vi: Vài ngôi sao rải thưa quanh một sao vàng
feedback.en: These are the stars of our constellations. They share one arm.
feedback.vi: Đây là các ngôi sao của những chòm sao. Chúng cùng nằm trong một nhánh.

#### card arrange_solar
label.en: The Solar System
label.vi: Hệ Mặt Trời
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng nền: Mặt Trời vàng hoè ở giữa, ba dải quỹ đạo kem mảnh quanh nó, mỗi dải một hành tinh nhỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): solar system planets orbits diagram
image.alt.en: The Sun with planets on paths around it
image.alt.vi: Mặt Trời và các hành tinh trên đường đi quanh nó
feedback.en: The Solar System is one star, the Sun, with its planets.
feedback.vi: Hệ Mặt Trời là một ngôi sao, Mặt Trời, cùng các hành tinh của nó.

#### card arrange_earth
label.en: Earth
label.vi: Trái Đất
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng nền: Trái Đất theo bộ mảnh chung của Discoverer #7 (không châu lục thật), thấy trọn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): planet Earth illustration
image.alt.en: Earth, a blue and green ball
image.alt.vi: Trái Đất, quả cầu xanh lam và xanh lá
feedback.en: Earth is one planet. What is it part of?
feedback.vi: Trái Đất là một hành tinh. Nó là một phần của cái gì?
> `feedback` nói vật đó là gì, không nói tầng số mấy. `prompt` mười từ (hai câu), `start` mười từ, `done` mười lăm từ; `feedback` dài nhất mười một từ.
> [CẦN KIỂM] Mặt Trời ở nhánh Lạp Hộ (Orion Arm, một nhánh nhỏ); các sao sáng ta thấy bằng mắt thường phần lớn ở gần, trong vùng nhánh đó. Nguồn (chưa mở): NASA Science, "Milky Way Galaxy". "They share one arm" là đơn giản hoá; người duyệt chuyên môn xem.

## Thí nghiệm

> Thí nghiệm "Thiên hà bằng gạo": rắc gạo mỏng đều trên một cái đĩa nhựa to, nhìn từ trên xuống (đĩa tròn) rồi nhìn từ mép, mắt ngang mặt đĩa (một dải hẹp dày hạt). Nối thẳng đoạn bốn, câu q2 và câu hỏi mở. Đồ dùng hai món, đều trong `material_ids` (`plate`, `rice`). Không lửa, không dao, không điện, không thuỷ tinh (đĩa nhựa). Không nếm, không ăn; câu `safety` nói không đưa gạo lên miệng, mũi.
> Giới hạn của mô hình: bé nhìn đĩa gạo từ bên ngoài mép, còn ta ở bên trong đĩa sao. Giải thích nói câu "We live inside", không giả vờ mô hình giống hệt.
> Không bước nào cần người lớn làm thay; ô "Em làm cùng người lớn" của app vẫn hiện. Không cần `adult.*`.

### exp
id: 77428a44-d1f3-405e-b6fd-b7674fe44e31
type: home_experiment
version: 1
minutes: 10
title.en: The rice galaxy
title.vi: Thiên hà bằng gạo
goal.en: See why a flat disc of stars looks like a band.
goal.vi: Xem vì sao một cái đĩa sao dẹt trông như một dải.
safety.en: Keep the rice away from your mouth and nose. Sweep up any spills.
safety.vi: Không đưa gạo lên miệng, lên mũi. Quét sạch gạo rơi vãi.
predict.question.en: Your eyes are level with the plate. What will the rice look like?
predict.question.vi: Mắt em ngang với mặt đĩa. Gạo sẽ trông thế nào?
observe.question.en: What did the rice look like from the edge of the plate?
observe.question.vi: Nhìn từ mép đĩa, gạo trông thế nào?
explanation.en: From above, the rice spreads into a round disc. From the edge, the grains crowd into a thin line. We live inside our galaxy's flat disc. Looking along it, we see a crowded band of stars.
explanation.vi: Nhìn từ trên xuống, gạo trải thành một cái đĩa tròn. Nhìn từ mép, các hạt chen nhau thành một đường mảnh. Ta sống bên trong cái đĩa dẹt của thiên hà. Nhìn dọc theo nó, ta thấy một dải sao chen chúc.
> Giải thích ba mươi bảy từ EN (giới hạn bốn mươi lăm). Câu dự đoán hai câu, bảy và sáu từ. Mục tiêu mười một từ.
> [CẦN KIỂM] Mô hình đĩa nhìn từ cạnh thành dải là cách giải thích phổ biến cho trẻ về hình dải Ngân Hà (ví dụ NASA Space Place, "What Is a Galaxy?"; hoạt động "galaxy on a plate" ở các bảo tàng khoa học). Người duyệt xem.

#### material exp_plate
material_id: plate
label.en: large plastic plate
label.vi: đĩa nhựa to

#### material exp_rice
material_id: rice
label.en: a handful of uncooked rice
label.vi: một nắm gạo

#### predict exp_pred_line
label.en: A thin, crowded line
label.vi: Một đường mảnh dày hạt
image.brief: [hình vẽ] Giấy cắt style E (SK-103), nhìn ngang ngay mép một mặt bàn gỗ nhạt, tường kem: cái đĩa nhựa trắng chỉ còn là một vệt mỏng, trên đó các hạt gạo chen thành một đường mảnh dày đặc. Không tay, không người, không chữ, không mũi tên. Ba hình Dự đoán cùng khung, cùng đĩa, cùng bàn. Từ khoá tìm ảnh (EN): plate of rice seen edge-on
image.alt.en: Rice grains crowded into a thin line
image.alt.vi: Hạt gạo chen thành một đường mảnh trên mép đĩa

#### predict exp_pred_round
label.en: A round disc of rice
label.vi: Một đĩa gạo tròn
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung nhưng đĩa hiện tròn trọn như nhìn từ trên, hạt gạo rải đều. Không tay, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): plate of rice seen from above
image.alt.en: A round plate with rice spread evenly
image.alt.vi: Cái đĩa tròn có gạo rải đều

#### predict exp_pred_few
label.en: Only a few grains
label.vi: Chỉ vài hạt gạo
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung nhìn ngang: vệt đĩa mỏng, chỉ thấy ba bốn hạt gạo rời rạc. Không tay, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): few rice grains on plate edge
image.alt.en: A plate's edge with only a few grains
image.alt.vi: Mép đĩa chỉ có vài hạt gạo

#### step exp_s1
text.en: Sprinkle a handful of rice over the plate. Spread it in a thin, even layer.
text.vi: Rắc một nắm gạo lên đĩa. Dàn gạo thành một lớp mỏng và đều.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), nhìn chéo từ trên xuống mặt bàn gỗ nhạt: một đĩa nhựa trắng to, trên đó một lớp gạo mỏng rải đều; vài hạt rơi cạnh đĩa. Không tay, không người, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): rice spread on white plate
image.alt.en: A plate covered in a thin layer of rice
image.alt.vi: Cái đĩa phủ một lớp gạo mỏng

#### step exp_s2
text.en: Look straight down at the plate. Notice the round shape of the rice.
text.vi: Nhìn thẳng từ trên xuống đĩa. Để ý hình tròn của lớp gạo.
image.brief: Dùng lại hình `exp_pred_round`.
image.alt.en: A round plate with rice spread evenly
image.alt.vi: Cái đĩa tròn có gạo rải đều

#### step exp_s3
text.en: Put the plate on a table. Crouch until your eyes are level with the rice.
text.vi: Đặt đĩa lên bàn. Ngồi thấp xuống cho tới khi mắt em ngang với lớp gạo.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), nhìn ngang từ xa: mặt bàn gỗ nhạt, đĩa trắng nằm trên bàn, ngay mép bàn một chấm tròn đỏ son lơ lửng ngang mặt đĩa đánh dấu "chỗ mắt nhìn". Không người, không tay, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): plate on table at eye level
image.alt.en: A red dot level with a plate on a table
image.alt.vi: Đĩa trên bàn, một chấm đỏ ngang mặt đĩa

#### step exp_s4
text.en: Look across the plate from its edge. Compare it with the view from above.
text.vi: Nhìn ngang qua đĩa từ mép đĩa. So với khi nhìn từ trên xuống.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), hai khung nhỏ cạnh nhau cùng đĩa: khung trái đĩa nhìn từ trên (tròn), khung phải là một ô trống chỉ có mặt bàn và vệt đĩa mỏng chưa có gạo, để bé tự nhìn. Không tay, không chữ, không mũi tên, không dấu hỏi. Từ khoá tìm ảnh (EN): plate top view and side view
image.alt.en: The round plate from above, and a blank side view
image.alt.vi: Đĩa tròn nhìn từ trên, và một khung nhìn ngang để trống
> Hình bước bốn không vẽ sẵn kết quả nhìn ngang (để không lộ Quan sát).

#### observe exp_obs_line
label.en: A thin, crowded line
label.vi: Một đường mảnh dày hạt
image.brief: Dùng lại hình `exp_pred_line`.
image.alt.en: Rice grains crowded into a thin line
image.alt.vi: Hạt gạo chen thành một đường mảnh trên mép đĩa

#### observe exp_obs_round
label.en: A round disc of rice
label.vi: Một đĩa gạo tròn
image.brief: Dùng lại hình `exp_pred_round`.
image.alt.en: A round plate with rice spread evenly
image.alt.vi: Cái đĩa tròn có gạo rải đều

#### observe exp_obs_few
label.en: Only a few grains
label.vi: Chỉ vài hạt gạo
image.brief: Dùng lại hình `exp_pred_few`.
image.alt.en: A plate's edge with only a few grains
image.alt.vi: Mép đĩa chỉ có vài hạt gạo

## Quiz

> Hình tư duy: layer (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `true_false` (q1; q6 lời Na), `fill_blank_bank` (q2), `single_choice` bốn lựa chọn (q3, q5), `multi_choice` (q4, một đáp án đúng). Một câu misconception: q6 `milky_way_only_band`.
> Dãy format tf, fbb, sc, mc, sc, tf khác bài 3 (fbb, mc, sc, tf, sc, tf); bài 5 không được trùng dãy này (`_topic.md`).
> Kiểu hình: q1, q6 một ảnh thật; q2, q3, q4, q5 toàn giấy cắt.

### q1
id: dfb3c67a-9b8d-46c6-9b18-f63a8adee77e
format: true_false
version: 1
dok: 1
prompt.en: The Sun is one of the stars in the Milky Way.
prompt.vi: Mặt Trời là một trong những ngôi sao của dải Ngân Hà.
image.brief: Dùng lại hình `read_p2`. Từ khoá tìm ảnh (EN): Sagittarius star field Hubble Milky Way
image.alt.en: A crowded field of countless stars
image.alt.vi: Một vùng trời chen kín vô số ngôi sao
answer: true
hint.en: Think about which galaxy our Solar System is part of.
hint.vi: Em nghĩ xem Hệ Mặt Trời là một phần của thiên hà nào.
explanation_correct.en: Yes. The Sun is one of hundreds of billions of stars in our galaxy.
explanation_correct.vi: Đúng rồi. Mặt Trời là một trong hàng trăm tỉ ngôi sao của thiên hà ta.
explanation_wrong.en: It is true. The Milky Way is our galaxy, and the Sun is one of its stars.
explanation_wrong.vi: Câu này đúng. Dải Ngân Hà là thiên hà của ta, và Mặt Trời là một ngôi sao trong đó.
feedback_false.en: The Sun is not outside the Milky Way. We live inside it.
feedback_false.vi: Mặt Trời không ở ngoài dải Ngân Hà. Ta sống bên trong nó.

### q2
id: d2a0770d-d9e6-4915-b09f-c8efc1c4265b
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `exp_s1`.
image.alt.en: A plate covered in a thin layer of rice
image.alt.vi: Cái đĩa phủ một lớp gạo mỏng
sentence.en: We see a band of stars because we live inside our galaxy's flat {1}.
sentence.vi: Ta thấy một dải sao vì ta sống bên trong cái {1} dẹt của thiên hà.
answers: q2_disc
hint.en: Think about the shape of the rice on the plate.
hint.vi: Em nghĩ tới hình dạng của lớp gạo trải mỏng trong thí nghiệm.
explanation_correct.en: Yes. Looking along the flat disc, we see crowded stars as a band.
explanation_correct.vi: Đúng rồi. Nhìn dọc theo cái đĩa dẹt, ta thấy các sao chen chúc thành dải.
explanation_wrong.en: The word is disc. Our galaxy is flat, and we live inside it.
explanation_wrong.vi: Từ cần điền là đĩa. Thiên hà của ta dẹt, và ta sống bên trong nó.
> Câu Từ mới (SK-047), DOK 2: ô trống là từ core `disc`; bé nối hình đĩa với lý do thấy một dải (đoạn bốn). Câu không chứa gốc từ. Bốn thẻ là danh từ số ít chỉ hình, cùng là giấy cắt. Hình câu hỏi app ẩn. Gợi ý VI sửa 03/12: bỏ chữ "đĩa" (trùng đáp án, `hint_reveals_answer`).

#### bank q2_disc
label.en: disc
label.vi: đĩa
image.brief: Dùng lại hình `read_p3`.
image.alt.en: Our galaxy from above: a bright middle, spiral arms
image.alt.vi: Thiên hà của ta vẽ từ trên xuống: lõi sáng và các nhánh xoắn

#### bank q2_bulge
label.en: bulge
label.vi: khối phồng
feedback.en: The bulge is the bright middle. We live far out from it.
feedback.vi: Khối phồng là phần giữa sáng rực. Ta sống ở xa nó.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), nền chàm: chỉ một khối sáng vàng nhạt tròn dẹt, dày đặc chấm sao, không có đĩa hay nhánh quanh nó. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): galactic bulge stars
image.alt.en: A bright, rounded glow packed with stars
image.alt.vi: Một khối sáng tròn dẹt đầy sao

#### bank q2_sphere
label.en: sphere
label.vi: quả cầu
feedback.en: A sphere is round like a ball. Our galaxy is flat.
feedback.vi: Quả cầu tròn như quả bóng. Thiên hà của ta thì dẹt.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), nền chàm: một quả cầu sao tròn đều, sao dày ở giữa thưa dần ra mép. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): globular cluster ball of stars
image.alt.en: A round ball made of stars
image.alt.vi: Một quả cầu tròn làm bằng sao

#### bank q2_nebula
label.en: nebula
label.vi: tinh vân
feedback.en: A nebula is a cloud of gas and dust, not the shape of our galaxy.
feedback.vi: Tinh vân là đám mây khí và bụi, không phải hình của thiên hà ta.
image.brief: Dùng lại hình `arrange_nebula` ở bài `cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di`.
image.alt.en: A soft cloud of gas and dust in space
image.alt.vi: Đám mây khí và bụi mềm trong vũ trụ

### q3
id: f8b5e01c-d6da-49ef-bc08-781eafbd4e58
format: single_choice
version: 1
dok: 2
prompt.en: Why do dark patches split the Milky Way's band in places?
prompt.vi: Vì sao có những mảng tối chia cắt dải sáng Ngân Hà?
image.brief: Dùng lại hình `read_p5`.
image.alt.en: Dark lanes of dust inside a bright band of stars
image.alt.vi: Những vệt bụi tối giữa dải sao sáng
hint.en: Think about what can block light, even far out in space.
hint.vi: Em nghĩ xem thứ gì có thể chắn ánh sáng, kể cả ở rất xa trong vũ trụ.
explanation_correct.en: Yes. Dust clouds block the light of the stars behind them.
explanation_correct.vi: Đúng rồi. Mây bụi chắn ánh sáng của các ngôi sao phía sau.
explanation_wrong.en: The answer is dust. Huge dust clouds hide the stars behind them.
explanation_wrong.vi: Đáp án là bụi. Những đám mây bụi khổng lồ che các ngôi sao phía sau.
> DOK 2: áp đoạn năm vào một ảnh bé đã thấy, loại ba lý do sai quen thuộc (không có sao, bóng Mặt Trăng, mây trời). Bốn lựa chọn giấy cắt cùng khung: một đoạn dải sao vắt ngang trên đồi tối, chỉ khác vật làm mảng tối. Hình câu hỏi app ẩn.

#### option q3_dust
correct: true
label.en: Clouds of dust block starlight
label.vi: Mây bụi chắn ánh sáng sao
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung dọc 4:5 của ô bốn lựa chọn: dải sao dày vắt ngang trời đêm trên đồi tối; một lớp giấy nâu sẫm hình đám mây nằm **trước** dải, che một đoạn, mép mây có vài sao mờ lấp ló. Không mũi tên, không chữ. Bốn lựa chọn cùng khung, cùng dải sao. Từ khoá tìm ảnh (EN): dust cloud blocking Milky Way
image.alt.en: A brown dust cloud in front of the stars
image.alt.vi: Đám mây bụi nâu nằm trước dải sao

#### option q3_empty
correct: false
feedback.en: There are stars there too. Something in front hides their light.
feedback.vi: Ở đó vẫn có sao. Có thứ gì ở phía trước che ánh sáng của chúng.
label.en: There are no stars there
label.vi: Ở đó không có sao
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: dải sao có một khoảng trống đen tuyền, như bị khoét. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): empty gap in Milky Way
image.alt.en: A band of stars with an empty black gap
image.alt.vi: Dải sao có một khoảng trống đen

#### option q3_moon
correct: false
feedback.en: The Moon's shadow falls on Earth, not on stars far out in space.
feedback.vi: Bóng Mặt Trăng rơi trên Trái Đất, không rơi lên những ngôi sao ở rất xa.
label.en: The Moon's shadow
label.vi: Bóng của Mặt Trăng
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: Mặt Trăng trắng xám ở góc trên, một vệt bóng xám nhạt hình nón đổ xuống dải sao. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): Moon above Milky Way
image.alt.en: The Moon with a grey shadow over the band
image.alt.vi: Mặt Trăng và vệt bóng xám đổ lên dải sao

#### option q3_clouds
correct: false
feedback.en: Rain clouds drift away. The dark patches stay in the same place every year.
feedback.vi: Mây mưa trôi đi. Còn các mảng tối thì năm nào cũng ở đúng chỗ cũ.
label.en: Clouds in Earth's sky
label.vi: Mây trên bầu trời Trái Đất
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: vài đám mây xám thấp trôi ngang trước dải sao, sát trên đồi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): clouds in front of Milky Way
image.alt.en: Grey clouds drifting low in front of the stars
image.alt.vi: Mây xám trôi thấp trước các vì sao

### q4
id: b7c9abbb-9752-40e9-9576-f36545288a8c
format: multi_choice
version: 1
dok: 2
prompt.en: Which picture shows where we live in the Milky Way?
prompt.vi: Hình nào cho thấy chỗ chúng ta sống trong dải Ngân Hà?
instruction.en: Pick the right answer or answers.
instruction.vi: Em chọn đáp án đúng (có thể nhiều hơn một).
> version giữ 1 (SK-167): chỉ đổi `instruction` (câu có một đáp án đúng, không báo trước số đáp án); lựa chọn, đáp án, điều hỏi giữ nguyên.
image.brief: Dùng lại hình `arrange_galaxy`.
image.alt.en: A spiral galaxy seen from above
image.alt.vi: Một thiên hà xoắn ốc nhìn từ trên xuống
hint.en: Remember why the Milky Way looks like a band to us.
hint.vi: Em nhớ lại vì sao dải Ngân Hà trông như một dải đối với ta.
explanation_correct.en: Yes. The Sun is inside the disc, in a small arm far from the centre.
explanation_correct.vi: Đúng rồi. Mặt Trời ở trong đĩa, trên một nhánh nhỏ cách xa phần giữa.
explanation_wrong.en: Only one picture is right: inside the disc, far from the centre.
explanation_wrong.vi: Chỉ một hình đúng: ở trong đĩa, cách xa phần giữa.
> DOK 2: áp đoạn bốn vào bốn sơ đồ. `multi_choice` một đáp án đúng (`_topic.md`: bài 2 hai, bài 3 ba, bài 4 một; SK-047 giữ `instruction` chung). Bốn lựa chọn cùng sơ đồ thiên hà nhìn ngang của `read_p4` (vẽ lại, không chấm Mặt Trời ở chỗ cũ), chỉ khác chỗ của chấm Mặt Trời. Hình câu hỏi là thẻ Chơi ô mốc (thẻ Chơi không nằm trong lượt, không là lựa chọn câu nào); app ẩn.

#### option q4_inside
correct: true
label.en: Inside the disc, far from the centre
label.vi: Trong đĩa, cách xa phần giữa
image.brief: [hình vẽ] Giấy cắt style E (SK-103), thiên hà nhìn ngang (đĩa mỏng dài, khối phồng ở giữa) trên nền chàm: chấm vàng hoè nhỏ có quầng nằm trong đĩa, khoảng giữa đường từ khối phồng tới mép phải. Không mũi tên, không chữ. Bốn lựa chọn cùng sơ đồ, chỉ khác chỗ chấm vàng. Từ khoá tìm ảnh (EN): Sun position in Milky Way edge-on
image.alt.en: A yellow dot inside the disc, away from the middle
image.alt.vi: Chấm vàng nằm trong đĩa, cách xa phần giữa

#### option q4_centre
correct: false
feedback.en: The centre is hidden from us by dust. We live far from it.
feedback.vi: Phần giữa bị bụi che khuất khỏi ta. Ta sống cách xa nó.
label.en: Right at the centre
label.vi: Ngay ở chính giữa
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng sơ đồ: chấm vàng nằm ngay giữa khối phồng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): galaxy centre bulge diagram
image.alt.en: A yellow dot right in the bright middle
image.alt.vi: Chấm vàng nằm ngay giữa khối sáng

#### option q4_above
correct: false
feedback.en: From above the disc, we would see a whole spiral, not a band.
feedback.vi: Ở phía trên đĩa, ta sẽ thấy cả hình xoắn, chứ không thấy một dải.
label.en: High above the disc
label.vi: Cao phía trên đĩa
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng sơ đồ: chấm vàng lơ lửng cao phía trên đĩa, ngoài thiên hà. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): point above galaxy disc diagram
image.alt.en: A yellow dot floating high above the disc
image.alt.vi: Chấm vàng lơ lửng cao phía trên đĩa

#### option q4_edge
correct: false
feedback.en: Beyond the edge, there would be few stars around us.
feedback.vi: Ở ngoài mép, quanh ta sẽ có rất ít sao.
label.en: Outside, past the edge
label.vi: Ở ngoài, quá mép đĩa
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng sơ đồ: chấm vàng nằm ngoài mép phải của đĩa, trong khoảng tối. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): point outside galaxy edge diagram
image.alt.en: A yellow dot outside the edge of the disc
image.alt.vi: Chấm vàng nằm ngoài mép đĩa

### q5
id: 52ff299f-bbf1-4c88-af12-2ac5d8dbfec9
format: single_choice
version: 1
dok: 3
prompt.en: A book shows a photo of a spiral galaxy from above. Why can't it be the Milky Way?
prompt.vi: Một quyển sách có ảnh chụp một thiên hà xoắn ốc nhìn từ trên xuống. Vì sao đó không thể là dải Ngân Hà?
image.brief: Dùng lại hình `q1_galaxy` ở bài `cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di`.
image.alt.en: A spiral galaxy with a bright yellow middle
image.alt.vi: Thiên hà xoắn ốc có lõi vàng sáng
hint.en: Think about where a camera would need to be for that view.
hint.vi: Em nghĩ xem máy ảnh phải ở đâu mới chụp được góc nhìn đó.
explanation_correct.en: Yes. No spacecraft has left our galaxy, so nobody can photograph it from outside.
explanation_correct.vi: Đúng rồi. Chưa tàu vũ trụ nào ra khỏi thiên hà ta, nên không ai chụp được nó từ bên ngoài.
explanation_wrong.en: A camera would need to be outside our galaxy. No spacecraft has ever been there.
explanation_wrong.vi: Máy ảnh phải ở bên ngoài thiên hà ta. Chưa tàu vũ trụ nào từng tới đó.
> DOK 3 "chọn lý do đúng nhất / bằng chứng": bé phải dùng đoạn ba (chưa tàu nào ra khỏi Ngân Hà) và đoạn bốn (ta ở bên trong) để bác một điều trông hợp lý. Bốn lựa chọn giấy cắt khung tròn nền chàm, mỗi hình minh hoạ nhãn của nó. Hình câu hỏi là ảnh thật mượn bài 1 (thẻ từ ở bài 1, khác bài); app ẩn.
> [CẦN KIỂM] Ảnh "Milky Way" trong sách, trên mạng nhìn từ trên xuống là hình vẽ (ví dụ NASA/JPL-Caltech artist's concept) hoặc ảnh thiên hà khác giống Ngân Hà (ví dụ NGC 6744). Nguồn (chưa mở): NASA Science, "Milky Way Galaxy".

#### option q5_outside
correct: true
label.en: No camera has been outside our galaxy
label.vi: Chưa máy ảnh nào ra khỏi thiên hà ta
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung tròn nền chàm: thiên hà nhìn ngang (đĩa mỏng), một tàu vũ trụ nhỏ màu kem nằm trong đĩa, gần chỗ Mặt Trời. Không mũi tên, không chữ, không cờ. Bốn lựa chọn cùng khung tròn, cùng nền. Từ khoá tìm ảnh (EN): spacecraft inside galaxy disc illustration
image.alt.en: A tiny spacecraft still inside the galaxy's disc
image.alt.vi: Một tàu vũ trụ nhỏ vẫn ở trong đĩa thiên hà

#### option q5_not_spiral
correct: false
feedback.en: Our galaxy does have spiral arms. Shape is not the problem.
feedback.vi: Thiên hà của ta có nhánh xoắn. Hình dạng không phải là lý do.
label.en: The Milky Way is not a spiral
label.vi: Ngân Hà không có hình xoắn
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: một thiên hà hình bầu dục trơn, không nhánh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): elliptical galaxy
image.alt.en: A smooth oval galaxy with no arms
image.alt.vi: Một thiên hà bầu dục trơn, không có nhánh

#### option q5_no_spirals
correct: false
feedback.en: Many spiral galaxies exist. The photo shows one of them.
feedback.vi: Có rất nhiều thiên hà xoắn ốc. Ảnh chụp một trong số đó.
label.en: Spiral galaxies do not exist
label.vi: Không có thiên hà xoắn ốc nào
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: nền chàm trống, chỉ vài chấm sao nhỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dark sky few stars
image.alt.en: Dark, empty space with a few stars
image.alt.vi: Khoảng tối trống có vài ngôi sao

#### option q5_camera
correct: false
feedback.en: Cameras photograph stars every night. Where the camera is matters.
feedback.vi: Máy ảnh chụp sao mỗi đêm. Điều quan trọng là máy ảnh ở đâu.
label.en: Cameras cannot photograph stars
label.vi: Máy ảnh không chụp được sao
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: một máy ảnh giấy cắt màu xám (không nhãn hiệu, không chữ) hướng lên trời sao. Không mũi tên, không người. Từ khoá tìm ảnh (EN): camera pointing at night sky
image.alt.en: A camera pointing up at the stars
image.alt.vi: Máy ảnh hướng lên trời sao

### q6
id: 6782f166-b8ec-4606-908e-f9f7081f0a48
format: true_false
version: 1
dok: 3
misconception: milky_way_only_band
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: The Milky Way is just that misty band. The other stars in the sky are not part of it.
statement.vi: Dải Ngân Hà chỉ là dải sáng mờ kia. Những ngôi sao khác trên trời không thuộc về nó.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A misty band of stars arching across the night sky
image.alt.vi: Dải sao mờ vắt thành vòng cung ngang trời đêm
hint.en: Think about the stars you see when you look out of the disc.
hint.vi: Em nghĩ tới những ngôi sao em thấy khi nhìn ra ngoài đĩa.
explanation_correct.en: Every star you see at night is in the Milky Way, not just the band.
explanation_correct.vi: Mọi ngôi sao em thấy ban đêm đều ở trong dải Ngân Hà, không chỉ dải sáng.
explanation_wrong.en: The band is where we look along the disc. The other stars are in our galaxy too.
explanation_wrong.vi: Dải sáng là chỗ ta nhìn dọc theo đĩa. Những ngôi sao khác cũng ở trong thiên hà ta.
feedback_true.en: Looking out of the disc, we still see stars of our own galaxy, just fewer.
feedback_true.vi: Nhìn ra ngoài đĩa, ta vẫn thấy sao của chính thiên hà mình, chỉ thưa hơn.
> DOK 3: bắt lỗi lời Na (ý sai `milky_way_only_band`). Gợi ý trỏ cách nghĩ (nhìn ra ngoài đĩa), không trỏ câu phán quyết đoạn hai. `explanation_correct` đứng một mình (thẻ ôn), mười bốn từ (sửa 03/12: bản cũ mười sáu từ, quá giới hạn mười lăm). Hình câu hỏi là dải sáng Na đang nói tới.

## Câu hỏi mở

> Câu "Vì sao…" (DOK 3), nối ý chính hai (đĩa dẹt) với ý chính ba (ta ở trong đĩa) và thí nghiệm. Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: 30942505-96ff-435a-bfcd-200fd6a11bb3
type: open_response
version: 1
dok: 3
prompt.en: Why does our galaxy look like a band, not a disc, from Earth?
prompt.vi: Vì sao nhìn từ Trái Đất, thiên hà của ta trông như một dải, chứ không như một cái đĩa?
image.brief: [hình vẽ] Giấy cắt style E (SK-103), hai khung cạnh nhau: khung trái là thiên hà xoắn ốc nhìn từ trên (đĩa tròn), khung phải là trời đêm trên dãy đồi với một dải sao mờ vắt chéo. Không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): spiral galaxy and Milky Way band
image.alt.en: A spiral disc, and a band of stars over hills
image.alt.vi: Một đĩa xoắn ốc, và một dải sao trên dãy đồi
hints.1.en: Think about where we live: inside or outside the disc?
hints.1.vi: Em nghĩ xem ta sống ở đâu: bên trong hay bên ngoài cái đĩa?
hints.2.en: Think about the rice plate seen from its edge.
hints.2.vi: Em nghĩ tới đĩa gạo nhìn từ mép.
sample.en: We live inside the flat disc. Looking along the disc, we see many stars crowded into a band. Looking out of it, we see fewer stars.
sample.vi: Ta sống bên trong cái đĩa dẹt. Nhìn dọc theo đĩa, ta thấy nhiều sao chen chúc thành một dải. Nhìn ra ngoài đĩa, ta thấy ít sao hơn.
> Câu hỏi mười hai từ; câu mẫu hai mươi lăm từ (giới hạn bốn mươi). Hình là hai điều bé đã thấy (hình vẽ đĩa, dải trên trời), không phải lý do.

#### point open_inside
text.en: We live inside the disc
text.vi: Ta ở bên trong cái đĩa

#### point open_along
text.en: Along it: crowded stars
text.vi: Nhìn dọc: sao chen chúc

#### point open_out
text.en: Out of it: fewer stars
text.vi: Nhìn ra ngoài: ít sao

## Từ vựng

> Bốn từ core (Milky Way, disc, bulge, spiral arm; Scientist bốn tới năm). Cả bốn in đậm một lần ở phần Đọc; `Milky Way`, `spiral arm` in đậm dạng `**Milky Way**{milky_way}`, `**spiral arms**{spiral_arm}`. `galaxy` không lặp (từ core Scientist #1 bài 3).

### milky_way
id: a0d1ead5-9ddc-48fe-bac6-46c3797d1028
tier: core
term.en: Milky Way
term.vi: dải Ngân Hà
example.en: The Sun is one star in the Milky Way.
example.vi: Mặt Trời là một ngôi sao trong dải Ngân Hà.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A misty band of stars arching across the night sky
image.alt.vi: Dải sao mờ vắt thành vòng cung ngang trời đêm
> Khoá `milky_way` trùng khoá từ thêm ở Scientist #1 bài 3: khoá là của từng bài, không trùng `id`. Câu ví dụ khác câu ở bài đó.

### disc
id: 249beef0-f57e-4d64-a50b-97755d46635a
tier: core
term.en: disc
term.vi: đĩa
example.en: Our galaxy is a flat disc of stars.
example.vi: Thiên hà của ta là một cái đĩa sao dẹt.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: Our galaxy from above: a bright middle, spiral arms
image.alt.vi: Thiên hà của ta vẽ từ trên xuống: lõi sáng và các nhánh xoắn

### bulge
id: aad9061c-a90d-4b86-ac63-825b526a8496
tier: core
term.en: bulge
term.vi: khối phồng
example.en: The bulge is the crowded, bright middle of the galaxy.
example.vi: Khối phồng là phần giữa sáng rực, chen chúc sao của thiên hà.
image.brief: Dùng lại hình `q2_bulge`.
image.alt.en: A bright, rounded glow packed with stars
image.alt.vi: Một khối sáng tròn dẹt đầy sao

### spiral_arm
id: f3a0333f-1401-4559-8200-39e773a07d01
tier: core
term.en: spiral arm
term.vi: nhánh xoắn
example.en: The Sun lies in one spiral arm of the Milky Way.
example.vi: Mặt Trời nằm trên một nhánh xoắn của dải Ngân Hà.
image.brief: Dùng lại hình `arrange_arm`.
image.alt.en: A curved, starry strip of a galaxy
image.alt.vi: Một dải cong đầy sao của thiên hà

## Thưởng

### galactic_centre
id: 0e0e95b5-e473-40b9-b70d-6f7148269057
set: universe
rarity: common
name.en: Centre of the Milky Way
name.vi: Tâm dải Ngân Hà
tag.en: Hidden behind clouds of dust
tag.vi: Ẩn sau những đám mây bụi
fact.en: A giant black hole sits at the centre. It has about four million times the Sun's mass!
fact.vi: Một lỗ đen khổng lồ nằm ở chính giữa. Nó có khối lượng gấp khoảng bốn triệu lần Mặt Trời!
image.brief: [ảnh] Vùng tâm Ngân Hà, ảnh ghép Spitzer, Hubble, Chandra (NASA/JPL-Caltech/ESA/CXC/STScI, phạm vi công cộng), cắt vuông quanh vùng sáng nhất: đám sao và khí vàng, cam, xanh dày đặc; không chữ, không nhãn. **Khác** ảnh vùng lõi Ngân Hà chụp từ mặt đất (`arrange_centre` Scientist #1 bài 3). Từ khoá tìm ảnh (EN): Galactic Center Spitzer Hubble Chandra composite
image.alt.en: Glowing stars and gas, brightest in the middle
image.alt.vi: Đám sao và khí sáng rực, sáng nhất ở giữa
> [CẦN KIỂM] Lỗ đen Sagittarius A* ở tâm Ngân Hà có khối lượng khoảng bốn phẩy ba triệu lần Mặt Trời. Nguồn (chưa mở): NASA Science, "Sagittarius A*"; Event Horizon Telescope, ảnh năm hai nghìn không trăm hai mươi hai (CC BY 4.0, có thể dùng làm phương án ảnh). `fact` thẻ không trùng `fact` đoạn năm. Lỗ đen chỉ ở thẻ này (`_topic.md` Ranh giới).

## Ghi chú cho hoạ sĩ

- **Ảnh thật:** `read_p1` (dải Ngân Hà vắt ngang trời), `read_p5` (vệt bụi tối cận cảnh) là hai ảnh khác nhau, cả hai khác ảnh vùng lõi Ngân Hà của Scientist #1 bài 3. `read_p2` trường sao Hubble khác ảnh cụm sao bài 2. Thẻ thưởng ảnh ghép NASA vùng tâm. Không người, không đèn, không chữ, không nhãn.
- **Giấy cắt style E (SK-103):** thiên hà nhìn từ trên (`read_p3`, `arrange_galaxy`) và nhìn ngang (`read_p4`, bốn lựa chọn q4, khung q5) dùng **một mẫu chung** để bé nhận ra cùng một vật; Mặt Trời là chấm vàng hoè có quầng. Thiên hà ta vẽ có bốn nhánh và dải bụi nâu, khác hình thiên hà ở Scientist #1 bài 3.
- **Chuỗi cùng cảnh (luật khung 8):** năm thẻ Chơi cùng nền, vật cỡ gần bằng nhau; ba lựa chọn Dừng lại nghĩ cùng khung tròn có đồi; ba hình Dự đoán cùng bàn, cùng đĩa; bước một tới bốn cùng bàn, cùng đĩa; bốn lựa chọn q3 cùng dải sao trên đồi (khung dọc 4:5 của ô bốn lựa chọn); bốn lựa chọn q4 cùng sơ đồ nhìn ngang, chỉ khác chấm vàng; bốn lựa chọn q5 cùng khung tròn. "Khung tròn" designer vẽ thành cửa sổ tròn trên nền giấy điệp. `read_p3` vẽ khung 3:2 (khung đọc), không dọc.
- `arrange_earth` vẽ Trái Đất theo bộ mảnh chung của Discoverer #7.
- **Thí nghiệm:** không vẽ tay, không vẽ bé; đĩa nhựa trắng trơn, không chữ. Icon đồ dùng `plate`, `rice` từ thư viện chung.
- **Ảnh thật (designer đã chọn 03/12): bốn** (`read_p1` vòng cung Ngân Hà NPS, `read_p2` trường sao Hubble SWEEPS, `read_p5` Dark Rift 2012 NASA, thẻ thưởng ảnh ghép tâm Ngân Hà). Mượn, không tìm mới: `arrange_centre` và `read_p1` Scientist #1 bài 3, `arrange_earth`, `arrange_moon` Scientist #1 bài 2 (w1); chép nguyên từ Discoverer `tray_jupiter` (w1, giữ crop và credit); `read_p1` bài 3 (w2); `arrange_nebula`, `q1_galaxy` bài 1 (q2, q5).
- **Hình vẽ mới (giấy cắt): bốn mươi** (`read_p3`, `read_p4`; ba `think`; năm thẻ Chơi và nền; ba Dự đoán; ba bước mới; hai thẻ q2 mới; bốn lựa chọn q3; bốn lựa chọn q4; bốn lựa chọn q5; hình câu hỏi mở).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu q6 (hiện), từ `milky_way` | 3 |
| `read_p2` | đoạn hai, hình câu q1 (hiện) | 2 |
| `read_p3` | đoạn ba, thẻ từ `q2_disc`, từ `disc` | 3 |
| `read_p5` | đoạn năm, hình câu q3 (ẩn) | 2 |
| `arrange_galaxy` | thẻ Chơi (ô mốc), hình câu q4 (ẩn) | 2 |
| `arrange_arm` | thẻ Chơi, từ `spiral_arm` | 2 |
| `q2_bulge` | thẻ từ q2, từ `bulge` | 2 |
| `exp_pred_round` | Dự đoán, bước hai, Quan sát | 3 |
| `exp_pred_line`, `exp_pred_few` | Dự đoán, Quan sát | 2 mỗi ảnh |
| `exp_s1` | bước một, hình câu q2 (ẩn) | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: bốn lựa chọn w1, `read_p1` bài 3 (w2), `read_p2` (q1), bốn thẻ q2, bốn lựa chọn q3, bốn lựa chọn q4, bốn lựa chọn q5, `read_p1` (q6). Không ảnh nào hiện hai lần (w2 là `read_p1` của **bài 3**, khác ảnh `read_p1` bài này).

## Ghi chú cho dev

- **Block và format:** Khởi động `single_choice` (w1, ôn `he-mat-troi-va-trong-luc/trong-luc-giu-cac-hanh-tinh`), `true_false` (w2, ôn `cac-vi-sao-va-vu-tru/chom-sao`). Đọc: `read_passage` (năm đoạn, `stop.after: 3`, ba `think`, một `fact` ở đoạn năm, bốn từ in đậm, trong đó `**Milky Way**{milky_way}`, `**spiral arms**{spiral_arm}`), `word_list` (bốn từ core). Chơi: `arrange_board` `stack` (năm ô, `fixed: arrange_s1`, bốn thẻ bé đặt, `background_image`). Thí nghiệm: `home_experiment` (hai đồ dùng `plate`, `rice`; ba Dự đoán; bốn bước, không `adult.*`; ba Quan sát). Quiz: `true_false` ×2 (q6 lời Na), `fill_blank_bank` (bốn thẻ), `single_choice` ×2, `multi_choice` (một đúng). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `galactic_centre` (`common`, bộ `universe`).
- **Tham chiếu:** `misconception: milky_way_only_band` (q6) → `_topic.md`. Ảnh mượn Scientist #1 bài 2, 3; bài 1, 3 chủ đề này; Discoverer *Hệ Mặt Trời* bài 5.
- > SK-130 (07/12): viết lại theo K1–K16, nháp AI, chưa người duyệt. Chỉ đổi chữ đoạn đọc (đoạn hai tới năm); không `id` nào bị bỏ; không câu nào đổi đáp án hay lựa chọn nên giữ `version`; không ảnh mới (đoạn hai, ba, bốn, năm vẫn đúng ảnh cũ). Quiz, Chơi, Thí nghiệm, Từ vựng, Thưởng giữ nguyên.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 42 · 42 · 43 · 46 · 35 = 208; ký tự EN 236 · 200 · 224 · 227 · 192, VI 215 · 200 · 240 · 248 · 175; câu Dừng lại nghĩ mười lăm (hai câu, tám và bảy); mục tiêu thí nghiệm 11; bước dài nhất 15 (bước một, bước ba); giải thích 37; câu hỏi mở 12; câu mẫu 25; ý dài nhất 5. Câu EN đoạn đọc dài nhất mười ba từ (đoạn bốn câu một, có dòng lý do); `done` Chơi và `explanation_correct` q6 mười lăm từ (giữ).
- **An toàn (tự rà):** đồ dùng không có chữ cấm, đĩa nhựa (không thuỷ tinh); gạo sống, không nếm, không ăn, câu `safety` nói không đưa lên miệng, mũi; không chụp, quay, gửi. Không bước nào người lớn làm thay.
- **Giọng đọc:** VI không chữ số; nghe thử "Ngân Hà", "hàng trăm tỉ", "bốn triệu lần", "khối phồng", "nhánh xoắn". EN nghe thử "Milky Way", "binoculars", "bulge", "spiral arms".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** galaxy, disc, bulge, spiral, binoculars, misty, countless, faint, crowded, spacecraft, telescope, sprinkle, crouch, sphere, nebula, black hole.
