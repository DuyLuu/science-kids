---
id: f68a08a0-08ed-48df-ab0f-47407bdaad90
topic: cac-vi-sao-va-vu-tru
slug: nam-anh-sang
order: 6
stage: core
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: causal_chain
---

## Tiêu đề
en: Light-years: looking back in time
vi: Năm ánh sáng: nhìn sao là nhìn quá khứ
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (bài 6). "Light-years" có gạch nối: máy có thể đếm thành hai từ.
> SK-130 (07/12): viết lại theo K1–K16, nháp AI, chưa người duyệt.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-103, ngày 03/12/2026 (người soạn bài 5–8). Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can explain what a light-year is and why we see stars as they were.
vi: Em giải thích được năm ánh sáng là gì và vì sao ta thấy các ngôi sao như chúng đã từng là.
> G1–G5: bài nói về ánh sáng và khoảng cách trong vũ trụ, không người, không nước. Kính thiên văn chỉ là một câu ở đoạn năm (cách ta biết).
> Ranh giới: Discoverer #12 *Ánh sáng, bóng và cầu vồng* bài 3 có `fact` "không gì đi nhanh hơn ánh sáng"; bài này không lặp câu đó, chỉ dạy "ánh sáng cần thời gian" và đơn vị năm ánh sáng. Scientist #1 bài 6 dạy khoảng cách Trái Đất, Mặt Trăng, Mặt Trời bằng ki-lô-mét và mô hình tỉ lệ; bài này đổi sang thời gian ánh sáng đi. "Năm ánh sáng" là từ của bài này (`_topic.md` Ranh giới); bài 1–5 không dùng.

## Ý chính
1.en: Light is very fast, but it still needs time to travel.
1.vi: Ánh sáng rất nhanh, nhưng vẫn cần thời gian để đi.
2.en: In a whole year, light goes very far.
2.vi: Trong cả một năm, ánh sáng đi được rất xa.
3.en: Looking at faraway stars means looking back in time.
3.vi: Nhìn những ngôi sao ở xa là nhìn ngược về quá khứ.
> K1–K16 (SK-130, 07/12): bậc dựng lại theo luật (năm tiêu chí nặng trượt: K1, K3, K4, K5, K8), làm ở mức viết lại chữ vì giữ nguyên khung ảnh; trước trượt 13/16 → sau 1/16 (K11: thẻ `years` ở q2 vẫn là bẫy cùng gốc với đáp án); K14 = 3 (light-year, instant, Betelgeuse); đoạn đọc ngắn lại (không còn "chín nghìn năm trăm tỉ", "hai triệu rưỡi", "hàng tỉ năm"), mỗi đoạn không quá một con số.
> Từ cụ thể tới trừu tượng: ánh sáng cần thời gian (đèn pin, Mặt Trăng, Mặt Trời) → một năm ánh sáng đi rất xa → nhìn xa là nhìn quá khứ. Câu EN mười một, tám, chín từ.
> Ghép ý chính với câu đầu đoạn đọc (đếm tay, máy kiểm lại): ý một ↔ đoạn một ("Light travels so fast that a torch lights a room at once.": light, travel, fast); ý hai ↔ đoạn ba ("How far does light go in a whole year?": light, go, far, whole, year); ý ba ↔ đoạn bốn ("So when you look at a star, what do you see?": look, star). Đoạn hai và năm không ghép ý chính.

## Khởi động

> Hai câu, khác dạng: w1 `single_choice` ôn bài 5 (Tiên Nữ là cả một thiên hà; nền cho đoạn năm), w2 `true_false` ôn bài 2 (độ sáng sao phụ thuộc một phần vào khoảng cách; nền cho đoạn ba). DOK một. Giãn cách: bài 5 khoảng một ngày, bài 2 khoảng bốn ngày.

### w1
id: a1c2e54a-b862-44b4-9836-3c5a07b637aa
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cac-vi-sao-va-vu-tru/thien-ha-va-vu-tru
prompt.en: What is Andromeda, the faint smudge in the night sky?
prompt.vi: Tiên Nữ, vệt sáng mờ trên trời đêm, là gì?
image.brief: Dùng lại hình `read_think_galaxies` ở bài `cac-vi-sao-va-vu-tru/thien-ha-va-vu-tru`.
image.alt.en: A dark circle packed with tiny galaxies
image.alt.vi: Khung tối chật kín những thiên hà nhỏ xíu
hint.en: Think about why it looks soft and fuzzy, not sharp.
hint.vi: Em nghĩ xem vì sao nó trông mờ nhoè, không sắc nét.
explanation_correct.en: Yes. Andromeda is a whole galaxy, far beyond the Milky Way.
explanation_correct.vi: Đúng rồi. Tiên Nữ là cả một thiên hà, ở rất xa bên ngoài dải Ngân Hà.
explanation_wrong.en: The answer is a galaxy. Its countless stars blend into one glow.
explanation_wrong.vi: Đáp án là một thiên hà. Vô số ngôi sao của nó hoà thành một vệt sáng.
> Bốn lựa chọn là ảnh chụp thật mượn bài 1 và Discoverer *Hệ Mặt Trời* bài 7. Hình câu hỏi app ẩn.

#### option w1_galaxy
correct: true
label.en: A whole galaxy of stars
label.vi: Cả một thiên hà đầy sao
image.brief: Dùng lại hình `q1_galaxy` ở bài `cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di`.
image.alt.en: A spiral galaxy with a bright yellow middle
image.alt.vi: Thiên hà xoắn ốc có lõi vàng sáng
> Không dùng ảnh Tiên Nữ (`read_p1` bài 5) ở đây vì ảnh đó là thẻ `q4_andromeda` trong cùng lượt.

#### option w1_star
correct: false
feedback.en: A single star looks like a sharp point, not a smudge.
feedback.vi: Một ngôi sao trông như một điểm sắc nét, không phải vệt mờ.
label.en: A single star
label.vi: Một ngôi sao
image.brief: Dùng lại hình `w2_sun` ở bài `cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di` (bản chép ảnh `explore_star` của Discoverer: Mặt Trời cam chụp từ tàu STEREO của NASA); vừa khung lựa chọn 4:5.
image.alt.en: The Sun, photographed from space
image.alt.vi: Mặt Trời chụp từ vũ trụ

#### option w1_nebula
correct: false
feedback.en: A nebula is a cloud of gas and dust inside a galaxy.
feedback.vi: Tinh vân là đám mây khí và bụi nằm trong một thiên hà.
label.en: A cloud of gas and dust
label.vi: Một đám mây khí và bụi
image.brief: Dùng lại hình `read_p2` ở bài `cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di`.
image.alt.en: Tall clouds of gas and dust in space
image.alt.vi: Những cột mây khí và bụi cao vút trong vũ trụ

#### option w1_comet
correct: false
feedback.en: A comet is a small icy ball inside our Solar System.
feedback.vi: Sao chổi là một khối băng nhỏ ở trong Hệ Mặt Trời.
label.en: A comet
label.vi: Một sao chổi
image.brief: [ảnh] Chép nguyên ảnh `explore_comet` của Discoverer bài `he-mat-troi/sao-choi-thien-thach-va-sao-bang`, giữ credit (ESO/Sebastian Deiries, CC BY 4.0; `same_as` không sang nhóm tuổi khác), **thêm crop 4:5** lệch trái để giữ đầu sao chổi và gốc đuôi (cắt giữa ảnh thì mất đầu sao chổi): sao chổi McNaught trên chân trời lúc chạng vạng. Từ khoá tìm ảnh (EN): Comet McNaught twilight ESO
image.alt.en: A fuzzy light with a long glowing tail
image.alt.vi: Đốm sáng mờ có cái đuôi dài phát sáng

### w2
id: 63b093c6-5551-4e6e-b367-0d36e0485436
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cac-vi-sao-va-vu-tru/sao-co-nhieu-mau
prompt.en: A star's brightness in our sky depends partly on its distance from us.
prompt.vi: Độ sáng của một ngôi sao trên bầu trời phụ thuộc một phần vào khoảng cách từ nó tới ta.
image.brief: Dùng lại hình `read_p5` ở bài `cac-vi-sao-va-vu-tru/sao-co-nhieu-mau` (Thiên Lang giữa trường sao mờ, không chân trời).
image.alt.en: One very bright white star among faint stars
image.alt.vi: Một ngôi sao trắng rất sáng giữa nhiều sao mờ
answer: true
hint.en: Think about why Sirius looks brighter than Rigel.
hint.vi: Em nghĩ xem vì sao sao Thiên Lang trông sáng hơn sao Ri-gen.
explanation_correct.en: Yes. A closer star can look brighter, even if it gives out less light.
explanation_correct.vi: Đúng rồi. Sao ở gần hơn có thể trông sáng hơn, dù nó toả ít ánh sáng hơn.
explanation_wrong.en: It is true. Sirius looks brighter than Rigel because it is much closer.
explanation_wrong.vi: Câu này đúng. Thiên Lang trông sáng hơn Ri-gen vì nó ở gần hơn nhiều.
feedback_false.en: Distance matters. Sirius looks so bright mostly because it is close.
feedback_false.vi: Khoảng cách có ảnh hưởng. Thiên Lang trông rất sáng chủ yếu vì nó ở gần.

## Đọc

> Câu hỏi trục: Why is looking at stars like looking back in time? · Vì sao nhìn các ngôi sao giống như nhìn về quá khứ?
> SK-130: năm đoạn, một trăm tám mươi chín từ EN (đếm tay: ba mươi lăm, ba mươi sáu, bốn mươi lăm, ba mươi sáu, ba mươi bảy; "light-year" tính một từ), mỗi câu tối đa mười hai từ. Ký tự EN (bỏ `**`, `{key}`, đếm tay): khoảng 195 · 195 · 220 · 190 · 205, dài nhất đoạn ba khoảng hai trăm hai mươi. VI khoảng 200 · 215 · 238 · 200 · 215, dài nhất đoạn ba khoảng hai trăm ba mươi tám. Đều dưới mức chắc chắn 241 / 254. Máy đếm lại.
> Mạch: ánh sáng nhanh nhưng cần thời gian (đèn pin, vòng quanh Trái Đất) → Mặt Trăng gần hơn Mặt Trời, Mặt Trời tám phút → một năm ánh sáng đi rất xa, ta gọi là năm ánh sáng → nhìn sao là nhìn ánh sáng cũ (Bê-tên-giơ) → thiên hà xa cho ánh sáng còn cũ hơn; nhìn càng xa càng về quá khứ (đoạn năm trả lời câu hỏi trục). Nối đoạn: "Next", "So", "Then"; câu hỏi dẫn ở đoạn ba và đoạn bốn.
> Dừng lại nghĩ sau đoạn ba: ánh sáng đi một trăm năm mới tới mắt em thì em đang thấy gì; đoạn bốn trả lời. Không chấm (D6).
> Từ in đậm: instant, speed (đoạn một), light-year (đoạn ba), past (đoạn bốn).
> Hình: một ảnh thật (trường siêu sâu Hubble, đoạn năm) và bốn sơ đồ giấy cắt (ánh sáng quấn quanh Trái Đất; Mặt Trăng, Mặt Trời và hai dải sáng dài ngắn; dải sáng từ ngôi sao gần nhất; dải sáng từ Bê-tên-giơ). Thời gian ánh sáng đi không chụp được nên phần lớn là sơ đồ.

### read
id: 835df5a2-be28-4530-aa5a-ce8df006b108
type: read_passage
version: 1
stop.after: 3
stop.question.en: Light from a star took one hundred years to reach you. What are you seeing?
stop.question.vi: Ánh sáng từ một ngôi sao đi mất một trăm năm mới tới mắt em. Em đang thấy gì?

#### paragraph read_p1
text.en: Light travels so fast that a torch lights a room at once. Its **speed** is amazing. Every second, light could circle Earth seven times. But light is not **instant**. It still needs time to travel.
text.vi: Ánh sáng đi nhanh đến mức đèn pin chiếu sáng cả căn phòng ngay lập tức. Tốc độ của nó thật đáng kinh ngạc. Mỗi giây, ánh sáng có thể đi vòng quanh Trái Đất bảy lần. Nhưng ánh sáng không tức thì. Nó vẫn cần thời gian để đi.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung ngang nền vũ trụ chàm sẫm: Trái Đất ở giữa (bộ mảnh chung của Discoverer #7, không châu lục thật), quanh nó một dải giấy vàng nhạt rất mảnh quấn nhiều vòng sát nhau như cuộn chỉ, vòng ngoài mờ dần. Không mũi tên, không chữ, không số, không đồng hồ. Từ khoá tìm ảnh (EN): light circling Earth seven times illustration
image.alt.en: A thin ribbon of light looping around Earth
image.alt.vi: Một dải ánh sáng mảnh quấn nhiều vòng quanh Trái Đất
> [CẦN KIỂM] Tốc độ ánh sáng trong chân không khoảng ba trăm nghìn ki-lô-mét mỗi giây; chu vi Trái Đất khoảng bốn mươi nghìn ki-lô-mét, nên khoảng bảy lần rưỡi mỗi giây. Nguồn (chưa mở): NASA Science, "What is a light-year?", https://science.nasa.gov/learn/basics-of-space-flight/ hoặc NASA Space Place, "What is a light-year?", https://spaceplace.nasa.gov/light-year/ . Không viết lại câu "nothing travels faster than light" (đã là `fact` Discoverer #12 bài 3).

#### paragraph read_p2
text.en: Next, think of sunlight warming your skin. But it left the Sun about eight minutes ago. Moonlight reaches us sooner, because the Moon is much closer. The farther away something is, the longer its light travels.
text.vi: Tiếp theo, em nghĩ tới ánh nắng đang sưởi ấm da em. Nhưng nó đã rời Mặt Trời từ khoảng tám phút trước. Ánh trăng tới ta nhanh hơn, vì Mặt Trăng ở gần hơn nhiều. Vật càng ở xa, ánh sáng của nó càng đi lâu.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), sơ đồ không đúng tỉ lệ, khung ngang nền chàm sẫm: góc đĩa Mặt Trời vàng hoè ở mép trái, Trái Đất (bộ mảnh chung) ở mép phải, Mặt Trăng xám nhỏ ngay cạnh Trái Đất. Một dải giấy kem dài nối Mặt Trời tới Trái Đất; một dải kem rất ngắn nối Mặt Trăng tới Trái Đất. Không mũi tên, không chữ, không số, không đồng hồ. Từ khoá tìm ảnh (EN): light travel time Sun Moon Earth diagram
image.alt.en: The Sun's light strip is long, the Moon's is short
image.alt.vi: Dải sáng dài từ Mặt Trời, dải sáng ngắn từ Mặt Trăng
> [CẦN KIỂM] Ánh sáng từ Mặt Trăng tới Trái Đất mất khoảng một phẩy ba giây; từ Mặt Trời mất khoảng tám phút hai mươi giây. Nguồn (chưa mở): NASA Space Place, "How long does it take sunlight to reach Earth?"; NASA, "Moon Fact Sheet". Đoạn này không bảo bé nhìn Mặt Trời (`_topic.md` An toàn). Câu q1 dùng lại hình này.
> [CẦN KIỂM] (SK-130) Ánh sáng đi vòng quanh Trái Đất khoảng bảy lần rưỡi mỗi giây, chữ cho trẻ nói "bảy lần" (làm tròn xuống); đoạn hai bỏ "hơn một giây một chút" của Mặt Trăng, chỉ nói "tới nhanh hơn vì ở gần hơn".

#### paragraph read_p3
text.en: How far does light go in a whole year? Far more than you could walk or drive. We call that distance a **light-year**{light_year}. Stars are so far away that we measure them in light-years. Even the nearest star is a long, long way off.
text.vi: Ánh sáng đi được bao xa trong cả một năm? Xa hơn nhiều so với em đi bộ hay đi xe. Ta gọi quãng đường ấy là một năm ánh sáng. Các ngôi sao ở xa đến mức ta đo bằng năm ánh sáng. Ngay cả ngôi sao gần nhất cũng ở rất rất xa.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung ngang nền chàm sẫm lấm tấm sao: ở mép trái một ngôi sao đỏ nhỏ có quầng, ở mép phải Trái Đất nhỏ (bộ mảnh chung); giữa hai vật là một dải giấy kem rất dài, mảnh, chia thành bốn đoạn bằng nhau bởi ba khấc nhỏ (bốn năm đường đi, không ghi số). Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): light from nearest star to Earth diagram
image.alt.en: A long light strip from a small star to Earth
image.alt.vi: Một dải sáng rất dài từ một ngôi sao nhỏ tới Trái Đất
fact.en: Today's spacecraft would need thousands of years to get there!
fact.vi: Tàu vũ trụ ngày nay sẽ cần hàng nghìn năm mới tới được đó!
> [CẦN KIỂM] (1) Một năm ánh sáng khoảng chín phẩy bốn sáu nghìn tỉ ki-lô-mét. (2) Sao gần nhất ngoài Mặt Trời là Cận Tinh (Proxima Centauri), cách khoảng bốn phẩy hai năm ánh sáng. (3) Tàu Voyager 1 cần khoảng bảy mươi nghìn năm; tàu nhanh nhất từng bay (Parker, gần Mặt Trời) vẫn cần vài nghìn năm. Nguồn (chưa mở): NASA Space Place, "What is a light-year?"; NASA Science, "Proxima Centauri"; NASA JPL, "Voyager". "Năm ánh sáng là quãng đường, không phải thời gian" là ý sai hay gặp: câu q2 (thẻ `years`), q3 bắt ý này. Giọng đọc: nghe thử "chín nghìn năm trăm tỉ" (SK-130: con số này không còn trong đoạn, chỉ còn trong ghi chú nguồn).
> [CẦN KIỂM] (SK-130, so sánh mới) "Xa hơn nhiều so với em đi bộ hay đi xe": một năm ánh sáng khoảng chín phẩy bốn sáu nghìn tỉ ki-lô-mét, hơn mọi quãng đi bộ hay đi xe; chữ cho trẻ không nói số. "Ngay cả ngôi sao gần nhất cũng ở rất rất xa" thay câu "bốn năm ánh sáng" cũ (K16, không số lớn).

#### think read_think_then
label.en: The star as it was
label.vi: Ngôi sao như nó đã từng là
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung tròn, dãy đồi tối ở đáy: một ngôi sao đỏ cam có quầng ở giữa trời (màu sao đỏ cam của bảng màu chung, để câu q5 về Bê-tên-giơ dùng lại), nằm trong một khung ảnh cũ bằng giấy nâu nhạt ngả màu, mép giấy sờn. Không mũi tên, không chữ, không số. Ba lựa chọn Dừng lại nghĩ cùng khung, cùng đồi, cùng ngôi sao. Từ khoá tìm ảnh (EN): old faded photo of a star
image.alt.en: A star inside an old, faded frame
image.alt.vi: Ngôi sao nằm trong một khung ảnh cũ ngả màu

#### think read_think_now
label.en: The star as it is tonight
label.vi: Ngôi sao như nó đang là đêm nay
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn, cùng đồi: ngôi sao đỏ cam sáng rõ, nền trời chàm trong, không khung ảnh, có thêm một vầng trăng khuyết mảnh ở góc (đêm nay). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): bright star and crescent Moon tonight
image.alt.en: A clear, bright star in tonight's sky
image.alt.vi: Ngôi sao sáng rõ trên trời đêm nay

#### think read_think_future
label.en: The star as it will be
label.vi: Ngôi sao như nó sẽ là
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn, cùng đồi: chỗ ngôi sao giờ là một vụ nổ: chấm trắng chói giữa các tia giấy vàng, cam toả ra (siêu tân tinh, cùng kiểu thẻ `q4_supernova` bài 1). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): supernova explosion illustration
image.alt.en: The same star bursting in a bright flash
image.alt.vi: Chính ngôi sao ấy nổ tung thành một chớp sáng
> Ba hình là kết quả, không chấm; đoạn bốn trả lời. Câu hỏi hai câu, mười một và bốn từ; lựa chọn dài nhất sáu từ.

#### paragraph read_p4
text.en: So when you look at a star, what do you see? Old light! It left Betelgeuse long before your great-grandparents were born. Like an old photo, it shows the **past**. It could even have exploded since then.
text.vi: Vậy khi em nhìn một ngôi sao, em thấy gì? Ánh sáng cũ! Nó rời sao Bê-tên-giơ từ rất lâu, trước cả khi các cụ của em ra đời. Giống một tấm ảnh cũ, nó cho thấy quá khứ. Có thể sao đó đã nổ tung từ lúc ấy.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung ngang nền chàm sẫm: ở mép trái một ngôi sao đỏ cam rất to (Bê-tên-giơ, dùng màu sao đỏ cam của bảng màu chung), ở mép phải Trái Đất nhỏ (bộ mảnh chung); giữa là một dải giấy kem dài, trên dải gần Trái Đất có một đốm sáng nhỏ đỏ cam đang đi tới (ánh sáng cũ). Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): Betelgeuse light travelling to Earth diagram
image.alt.en: Old light from a red star nearing Earth
image.alt.vi: Ánh sáng cũ từ một ngôi sao đỏ đang tới gần Trái Đất
> [CẦN KIỂM] Bê-tên-giơ cách ta khoảng năm trăm năm mươi tới bảy trăm năm ánh sáng (các ước tính khác nhau; bài 3 ghi khoảng năm trăm năm mươi); là siêu sao khổng lồ đỏ, sẽ nổ thành siêu tân tinh trong vòng khoảng một trăm nghìn năm tới. Nguồn (chưa mở): NASA Science, "Betelgeuse"; ESO, "Betelgeuse Great Dimming" (2020). Nối bài 1 (siêu tân tinh) và bài 2 (Bê-tên-giơ).
> [CẦN KIỂM] (SK-130, so sánh và mốc mới) (1) "Giống một tấm ảnh cũ": ánh sáng sao như ảnh chụp quá khứ, so sánh quen dùng trong sách thiên văn thiếu nhi. (2) "Trước cả khi các cụ của em ra đời": ánh sáng rời Bê-tên-giơ cách đây hàng trăm năm (ít nhất khoảng năm trăm năm), dài hơn đời cụ (khoảng một trăm năm); chữ không nói số. (3) "Có thể sao đó đã nổ tung từ lúc ấy": chưa có bằng chứng sao đã nổ; câu chỉ nói "có thể".

#### paragraph read_p5
text.en: Then there are faraway galaxies. Their light is even older. Andromeda's glow left long before modern people existed. Telescopes catch light from even farther galaxies. So the farther we look, the further back in time we see.
text.vi: Rồi còn có những thiên hà rất xa. Ánh sáng của chúng còn cũ hơn nữa. Ánh sáng của Tiên Nữ đã rời đi từ rất lâu, trước cả khi loài người hiện đại xuất hiện. Kính thiên văn bắt được ánh sáng từ những thiên hà còn xa hơn. Vậy ta nhìn càng xa thì càng thấy về quá khứ.
image.brief: [ảnh] Trường siêu sâu Hubble (NASA, ESA; phạm vi công cộng): nền đen kín các thiên hà nhỏ đủ màu, nhiều chấm đỏ rất xa; bản không chữ, cắt 1,3:1 (đoạn đọc 3:2, hình câu w2 bài 8 4:3). **Khác** ảnh trường sâu Webb ở bài 5. Từ khoá tìm ảnh (EN): Hubble Ultra Deep Field
image.alt.en: Countless faraway galaxies, some just tiny red dots
image.alt.vi: Vô số thiên hà rất xa, có cái chỉ là chấm đỏ nhỏ xíu
> [CẦN KIỂM] (1) Tiên Nữ cách khoảng hai phẩy năm triệu năm ánh sáng. (2) Kính Webb đã thấy thiên hà có ánh sáng rời đi hơn mười ba tỉ năm trước. Nguồn (chưa mở): NASA Science, "Andromeda Galaxy (M31)"; NASA, "Webb Breaks New Ground with Most Distant Galaxy" (2024). Bài 8 dùng ý này làm bằng chứng. SK-130: đoạn năm không còn "hai triệu rưỡi" và "hàng tỉ năm"; chỉ còn mốc "trước cả khi loài người hiện đại xuất hiện" [CẦN KIỂM]: người hiện đại xuất hiện khoảng ba trăm nghìn năm trước, Tiên Nữ cách khoảng hai triệu rưỡi năm ánh sáng, nên mốc đúng. Nguồn (chưa mở): Smithsonian, "Homo sapiens".

### new_words
id: 79b0d3bb-e1f2-4844-b8b0-1ce54c85ec0c
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: light_year, speed, instant, past

## Chơi

> Chuỗi `arrange_board` / `row` (khớp `thinking_tool: causal_chain`): chuyến đi của ánh sáng sao. Năm ô, ô một đặt sẵn (ngôi sao toả ánh sáng), bé đặt bốn thẻ: ánh sáng băng qua vũ trụ hàng trăm năm → trong lúc đó ngôi sao thay đổi → ánh sáng cũ tới mắt em → em thấy ngôi sao như nó đã từng là. Chế độ `check_all`.
> Bậc 2 (`_topic.md` Lộ trình): thẻ "trong lúc đó ngôi sao thay đổi" là phần suy luận (bé phải đặt nó giữa lúc ánh sáng đi và lúc tới mắt); không số đo. Khác bài 1 (`row` đời ngôi sao, bậc 1) và bài 5 (`axis`).
> Năm thẻ giấy cắt cùng nền (một kiểu hình, vuông một trên một). Không trùng câu Quiz: q4 `order_sequence` xếp theo **thời gian ánh sáng đi** (Mặt Trăng, Mặt Trời, sao gần nhất, Tiên Nữ), không xếp lại chuỗi này.

### arrange
id: 6824ac72-08fa-46d7-acb5-dfee654fd5e3
type: arrange_board
version: 1
layout: row
prompt.en: Follow starlight on its long trip. Put the steps in order.
prompt.vi: Em theo ánh sáng sao trên chuyến đi dài của nó nhé. Xếp các bước theo thứ tự.
fixed: arrange_s1
messages.start.en: The star sends out its light. What happens next?
messages.start.vi: Ngôi sao toả ra ánh sáng. Tiếp theo là gì?
messages.done.en: Yes! Old light arrives, so you see the star as it used to be.
messages.done.vi: Đúng rồi! Ánh sáng cũ tới nơi, nên em thấy ngôi sao như nó ngày trước.

#### slot arrange_s1
answer: arrange_shine

#### slot arrange_s2
answer: arrange_travel

#### slot arrange_s3
answer: arrange_change

#### slot arrange_s4
answer: arrange_arrive

#### slot arrange_s5
answer: arrange_see

#### card arrange_shine
label.en: A star sends out light
label.vi: Ngôi sao toả ra ánh sáng
image.brief: [hình vẽ] Giấy cắt style E (SK-103), thẻ vuông nền vũ trụ chàm sẫm: một ngôi sao vàng có quầng ở giữa, vài tia giấy kem ngắn toả ra quanh nó. Năm thẻ cùng nền, mỗi thẻ một cảnh ở giữa. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): yellow star giving out light
image.alt.en: A yellow star giving out light
image.alt.vi: Một ngôi sao vàng đang toả sáng

#### card arrange_change
label.en: Meanwhile, the star changes
label.vi: Trong lúc đó, ngôi sao thay đổi
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng nền: ở chỗ ngôi sao vàng giờ là một sao khổng lồ đỏ cam phình to, mép gợn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): red giant star
image.alt.en: The star has swollen into a red giant
image.alt.vi: Ngôi sao đã phình thành sao khổng lồ đỏ
feedback.en: The star keeps changing while its old light is still on the way.
feedback.vi: Ngôi sao vẫn thay đổi trong lúc ánh sáng cũ của nó còn đang đi.

#### card arrange_see
label.en: You see the star as it was
label.vi: Em thấy ngôi sao như nó đã từng là
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng nền nhưng có dãy đồi tối ở đáy thẻ: trên trời đêm là ngôi sao vàng cỡ vừa có quầng, giống hệt ở thẻ đầu. Không người, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): yellow star above dark hills
image.alt.en: The yellow star shining above dark hills
image.alt.vi: Ngôi sao vàng toả sáng trên dãy đồi tối
feedback.en: This is the last step. The light shows the star's past.
feedback.vi: Đây là bước cuối. Ánh sáng cho thấy quá khứ của ngôi sao.

#### card arrange_travel
label.en: Light crosses space
label.vi: Ánh sáng đi rất lâu
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng nền: một dải giấy kem dài, mảnh chạy chéo qua thẻ giữa những chấm sao, giữa dải có một đốm sáng vàng nhỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): light travelling through space
image.alt.en: A small spark of light on a long path
image.alt.vi: Một đốm sáng nhỏ trên con đường dài
feedback.en: Light must cross a huge distance first. That takes a long time.
feedback.vi: Ánh sáng phải đi qua một khoảng cách khổng lồ trước. Việc đó mất rất lâu.

#### card arrange_arrive
label.en: The old light reaches your eyes
label.vi: Ánh sáng cũ tới mắt em
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng nền: Trái Đất (bộ mảnh chung của Discoverer #7) ở góc dưới, đầu một dải giấy kem dài vừa chạm vào nó. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): starlight reaching Earth
image.alt.en: A long strip of light just reaching Earth
image.alt.vi: Một dải sáng dài vừa chạm tới Trái Đất
feedback.en: The light arrives only after its long trip, long after it left.
feedback.vi: Ánh sáng chỉ tới nơi sau chuyến đi dài, rất lâu sau khi rời đi.
> Thẻ trong file không theo thứ tự đúng. `feedback` nói điều phải xảy ra trước hay sau, không nói ô số mấy. `prompt` mười một từ (hai câu), `start` chín từ, `done` mười ba từ; `feedback` dài nhất mười ba từ.
> Thẻ `arrange_see` vẽ ngôi sao vàng như thẻ đầu (điều ta thấy là quá khứ), khác thẻ `arrange_change` (sao đỏ phình to). Không vẽ mắt, không vẽ người.

## Quiz

> Hình tư duy: causal_chain (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `true_false` (q1; q6 lời Na), `fill_blank_bank` (q2, câu Từ mới), `single_choice` bốn lựa chọn (q3, q5), `order_sequence` (q4). Một câu misconception: q6 `light_arrives_instantly` (thêm vào `_topic.md`); q2, q3 có lựa chọn bắt ý "năm ánh sáng đo thời gian" ở `feedback`, không gắn key.
> Dãy format tf, fbb, sc, os, sc, tf khác bài 5 (fbb, sc, mc, tf, sc, tf) và bài 7.
> Kiểu hình: q1 một hình giấy cắt; q2, q3, q5 toàn giấy cắt; q4 toàn ảnh thật; q6 một ảnh thật.

### q1
id: 0a56bace-81b4-4ea6-be81-62786f91dd34
format: true_false
version: 1
dok: 1
prompt.en: Sunlight takes about eight minutes to reach Earth.
prompt.vi: Ánh nắng mất khoảng tám phút để tới Trái Đất.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: The Sun's light strip is long, the Moon's is short
image.alt.vi: Dải sáng dài từ Mặt Trời, dải sáng ngắn từ Mặt Trăng
answer: true
hint.en: Think about the sunlight warming your skin right now.
hint.vi: Em nghĩ tới ánh nắng đang sưởi ấm da em lúc này.
explanation_correct.en: Yes. Sunlight left the Sun about eight minutes before it reaches you.
explanation_correct.vi: Đúng rồi. Ánh nắng rời Mặt Trời khoảng tám phút trước khi tới chỗ em.
explanation_wrong.en: It is true. Sunlight takes about eight minutes to cross to Earth.
explanation_wrong.vi: Câu này đúng. Ánh nắng mất khoảng tám phút để đi tới Trái Đất.
feedback_false.en: Light is fast, but the Sun is far. The trip takes about eight minutes.
feedback_false.vi: Ánh sáng nhanh, nhưng Mặt Trời ở xa. Chuyến đi mất khoảng tám phút.

### q2
id: 61ecc710-b92b-449c-bcc3-1bfffe836e2c
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Old light from a red star nearing Earth
image.alt.vi: Ánh sáng cũ từ một ngôi sao đỏ đang tới gần Trái Đất
sentence.en: Distances to stars are so huge that scientists measure them in {1}.
sentence.vi: Khoảng cách tới các ngôi sao lớn đến mức các nhà khoa học đo bằng {1}.
answers: q2_light_years
hint.en: Think about a distance unit made from light's speed.
hint.vi: Em nghĩ tới một đơn vị đo quãng đường dựa vào tốc độ ánh sáng.
explanation_correct.en: Yes. A light-year is a huge distance, just right for stars.
explanation_correct.vi: Đúng rồi. Năm ánh sáng là một quãng đường khổng lồ, vừa hợp để đo tới các ngôi sao.
explanation_wrong.en: The word is light-years. One light-year is how far light travels in a year.
explanation_wrong.vi: Từ cần điền là năm ánh sáng. Một năm ánh sáng là quãng đường ánh sáng đi trong một năm.
> Câu Từ mới (SK-047), DOK 2: ô trống là từ core `light_year`; bé chọn đơn vị hợp với khoảng cách sao (đoạn ba). Câu không chứa gốc từ ("light"). Thẻ `years` bắt ý sai "năm ánh sáng là thời gian". Bốn thẻ giấy cắt. Hình câu hỏi app ẩn.

#### bank q2_light_years
label.en: light-years
label.vi: năm ánh sáng
image.brief: [hình vẽ] Bản vuông riêng của sơ đồ đoạn ba (cùng mẫu `lightStrip`): sao đỏ nhỏ góc trên trái, Trái Đất góc dưới phải, dải kem chéo có ba khấc. Vẽ riêng vì ảnh 3:2 của `read_p3` cắt vuông thì mất cả sao lẫn Trái Đất. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): light from nearest star to Earth diagram
image.alt.en: A long light strip from a small star to Earth
image.alt.vi: Một dải sáng rất dài từ một ngôi sao nhỏ tới Trái Đất

#### bank q2_years
label.en: years
label.vi: năm
feedback.en: Years measure time, not distance. Which unit measures how far?
feedback.vi: Năm dùng để đo thời gian, không đo quãng đường. Đơn vị nào đo độ xa?
image.brief: [hình vẽ] Giấy cắt style E (SK-103), thẻ vuông nền chàm: Mặt Trời vàng hoè nhỏ ở giữa, một dải quỹ đạo kem khép kín quanh nó, Trái Đất (bộ mảnh chung) trên dải (một vòng là một năm). Không mũi tên, không chữ, không số. Bốn thẻ cùng nền chàm. Từ khoá tìm ảnh (EN): Earth orbit around Sun one year
image.alt.en: Earth on its yearly path around the Sun
image.alt.vi: Trái Đất trên đường đi một năm quanh Mặt Trời

#### bank q2_kilometres
label.en: kilometres
label.vi: ki-lô-mét
feedback.en: Kilometres work on Earth, but star distances would need giant numbers.
feedback.vi: Ki-lô-mét dùng tốt trên Trái Đất, nhưng khoảng cách tới sao sẽ thành những con số khổng lồ.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng nền chàm nhưng có dải đất ở đáy: một con đường xám chạy thẳng tới chân trời, bên đường một cột mốc trắng đỏ không chữ, không số. Không mũi tên, không người, không xe. Từ khoá tìm ảnh (EN): road with distance marker post
image.alt.en: A long road with a blank marker post
image.alt.vi: Con đường dài có cột mốc trơn

#### bank q2_degrees
label.en: degrees
label.vi: độ
feedback.en: Degrees measure how hot something is, not how far away.
feedback.vi: Độ dùng để đo vật nóng cỡ nào, không đo vật ở xa cỡ nào.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng nền chàm: một nhiệt kế giấy cắt có cột đỏ, không vạch số. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): thermometer red column
image.alt.en: A thermometer with a red column
image.alt.vi: Nhiệt kế có cột màu đỏ

### q3
id: f6596f12-08c3-4fa7-8731-0f4d5fa92340
format: single_choice
version: 1
dok: 2
prompt.en: A star is ten light-years away. What does that number tell you?
prompt.vi: Một ngôi sao cách ta mười năm ánh sáng. Con số đó cho em biết điều gì?
image.brief: Dùng lại hình `arrange_shine`.
image.alt.en: A yellow star giving out light
image.alt.vi: Một ngôi sao vàng đang toả sáng
hint.en: Remember what a light-year measures.
hint.vi: Em nhớ lại năm ánh sáng dùng để đo gì.
explanation_correct.en: Yes. Ten light-years is how far light travels in ten years.
explanation_correct.vi: Đúng rồi. Mười năm ánh sáng là quãng đường ánh sáng đi trong mười năm.
explanation_wrong.en: It tells you distance. The star's light travels ten years to reach us.
explanation_wrong.vi: Nó cho biết khoảng cách. Ánh sáng của ngôi sao đi mười năm mới tới ta.
> DOK 2: áp định nghĩa đoạn ba vào một con số mới; ba lựa chọn sai là ba cách hiểu "năm" thành thời gian hay tính chất của sao. Bốn lựa chọn giấy cắt khung tròn nền chàm. Hình câu hỏi là thẻ Chơi ô mốc (app ẩn).

#### option q3_far
correct: true
label.en: How far away the star is
label.vi: Ngôi sao ở cách ta bao xa
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung tròn nền chàm: một ngôi sao vàng ở mép trái, Trái Đất nhỏ (bộ mảnh chung) ở mép phải, giữa là một dải kem dài nối hai vật. Không mũi tên, không chữ, không số. Bốn lựa chọn cùng khung tròn, cùng nền, cùng ngôi sao vàng. Từ khoá tìm ảnh (EN): distance from star to Earth diagram
image.alt.en: A star and Earth joined by a long strip
image.alt.vi: Ngôi sao và Trái Đất nối bằng một dải dài

#### option q3_old
correct: false
feedback.en: A light-year is a distance, not the star's age.
feedback.vi: Năm ánh sáng là quãng đường, không phải tuổi của ngôi sao.
label.en: How old the star is
label.vi: Ngôi sao bao nhiêu tuổi
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn: ba bản của ngôi sao xếp hàng từ trái sang phải, bản đầu là cục khí tím nhỏ, bản giữa sao vàng, bản cuối sao đỏ to; hai bản đầu mờ hơn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): star life cycle illustration
image.alt.en: A star growing older, from gas cloud to red
image.alt.vi: Một ngôi sao già dần, từ đám khí tới sao đỏ

#### option q3_shine
correct: false
feedback.en: It says nothing about the star's future. It measures distance.
feedback.vi: Con số đó không nói gì về tương lai của ngôi sao. Nó đo quãng đường.
label.en: How long the star will shine
label.vi: Ngôi sao còn sáng bao lâu
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn: ngôi sao vàng ở giữa, bên cạnh một chiếc đồng hồ cát giấy cắt màu kem, cát đang chảy. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): star beside hourglass
image.alt.en: A star beside an hourglass
image.alt.vi: Ngôi sao bên cạnh chiếc đồng hồ cát

#### option q3_bright
correct: false
feedback.en: Brightness is a different thing. A light-year measures how far.
feedback.vi: Độ sáng là chuyện khác. Năm ánh sáng đo độ xa.
label.en: How bright the star is
label.vi: Ngôi sao sáng cỡ nào
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn: hai ngôi sao vàng cùng cỡ đĩa, một sao có quầng lớn chói, một sao quầng nhỏ mờ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): bright star and dim star
image.alt.en: One bright star and one dim star
image.alt.vi: Một ngôi sao sáng và một ngôi sao mờ

### q4
id: a40eb51c-5623-4858-a7eb-01749a7fe03f
format: order_sequence
version: 1
dok: 2
prompt.en: Order these by how long their light takes to reach us, shortest first.
prompt.vi: Em xếp theo thời gian ánh sáng của chúng đi tới ta, ngắn nhất trước.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A thin ribbon of light looping around Earth
image.alt.vi: Một dải ánh sáng mảnh quấn nhiều vòng quanh Trái Đất
answer: q4_moon, q4_sun, q4_nearest, q4_andromeda
hint.en: Think: which one is closest to us, and which is farthest?
hint.vi: Em nghĩ xem vật nào ở gần ta nhất, vật nào ở xa nhất.
explanation_correct.en: Yes. The farther away it is, the longer its light travels.
explanation_correct.vi: Đúng rồi. Vật càng ở xa, ánh sáng của nó càng đi lâu.
explanation_wrong.en: The order is Moon, Sun, nearest stars, then Andromeda. Farther things need longer.
explanation_wrong.vi: Thứ tự là Mặt Trăng, Mặt Trời, những ngôi sao gần nhất, rồi Tiên Nữ. Càng xa càng đi lâu.
> DOK 2: áp đoạn hai, ba, năm vào một thứ tự mới (thời gian ánh sáng đi tăng theo khoảng cách). Bốn thẻ là ảnh chụp thật, thẻ vuông; hình câu hỏi giấy cắt (một kiểu riêng, không phải thẻ). Thẻ trong file theo thứ tự đúng ở dòng `answer`; app xáo.
> [CẦN KIỂM] Ánh sáng đi: từ Mặt Trăng khoảng một phẩy ba giây; Mặt Trời khoảng tám phút; cặp sao Alpha Centauri khoảng bốn phẩy bốn năm; Tiên Nữ khoảng hai phẩy năm triệu năm. Nguồn như đoạn hai, ba, năm.

#### item q4_moon
label.en: The Moon
label.vi: Mặt Trăng
image.brief: Dùng lại hình `arrange_moon` ở bài `he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat`.
image.alt.en: The full Moon against a black sky
image.alt.vi: Trăng tròn trên nền trời đen

#### item q4_sun
label.en: The Sun
label.vi: Mặt Trời
image.brief: Dùng lại hình `read_p3` ở bài `cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di`.
image.alt.en: The Sun glowing orange-red, seen from space
image.alt.vi: Mặt Trời rực đỏ cam nhìn từ vũ trụ

#### item q4_nearest
label.en: The nearest stars
label.vi: Những ngôi sao gần ta nhất
image.brief: [ảnh] Sao Alpha Centauri (chấm vàng trắng rất sáng) trên nền Ngân Hà phương nam dày sao, chụp từ Paranal (John Colosimo/ESO, CC BY 4.0); cắt vuông, phóng gần quanh sao sáng (sao ở giữa thẻ). Không người, không đèn, không chữ, không nhãn. Từ khoá tìm ảnh (EN): Alpha Centauri Milky Way Paranal ESO
image.alt.en: A very bright star in a crowded southern sky
image.alt.vi: Một ngôi sao rất sáng giữa bầu trời phương nam dày sao

#### item q4_andromeda
label.en: The Andromeda Galaxy
label.vi: Thiên hà Tiên Nữ
image.brief: Dùng lại hình `read_p1` ở bài `cac-vi-sao-va-vu-tru/thien-ha-va-vu-tru`.
image.alt.en: A long, fuzzy oval of light among stars
image.alt.vi: Một vệt sáng bầu dục mờ nhoè giữa các vì sao

### q5
id: 90e3fe2b-0f4f-4bfb-9637-b2fcb77b70aa
format: single_choice
version: 1
dok: 3
prompt.en: Betelgeuse looks normal tonight. What can we be sure of?
prompt.vi: Đêm nay sao Bê-tên-giơ trông vẫn như thường. Điều gì ta chắc chắn được?
image.brief: Dùng lại hình `read_think_now`.
image.alt.en: A clear, bright star in tonight's sky
image.alt.vi: Ngôi sao sáng rõ trên trời đêm nay
hint.en: Think about when the light you see left Betelgeuse.
hint.vi: Em nghĩ xem ánh sáng em thấy đã rời Bê-tên-giơ từ khi nào.
explanation_correct.en: Yes. Its light left long ago, so we only see how Betelgeuse looked back then.
explanation_correct.vi: Đúng rồi. Ánh sáng của nó rời đi từ rất lâu, nên ta chỉ thấy Bê-tên-giơ như lúc đó.
explanation_wrong.en: We can only be sure of its past. Its light left it long ago.
explanation_wrong.vi: Ta chỉ chắc được quá khứ của nó. Ánh sáng đã rời nó từ rất lâu.
> DOK 3 "điều gì phải đúng / chắc chắn được": nối đoạn bốn (ánh sáng cũ) với bài 1 (sao lớn có thể nổ). Lựa chọn "chưa nổ" là cách nghĩ tự nhiên nhưng không chắc được. Bốn lựa chọn giấy cắt khung tròn có đồi; ngôi sao dùng màu đỏ cam của Bê-tên-giơ. Hình câu hỏi app ẩn.

#### option q5_past
correct: true
label.en: It looked like this long ago
label.vi: Từ lâu trước, nó trông như thế này
image.brief: Dùng lại hình `read_think_then`.
image.alt.en: A star inside an old, faded frame
image.alt.vi: Ngôi sao nằm trong một khung ảnh cũ ngả màu

#### option q5_not_exploded
correct: false
feedback.en: We cannot be sure. Its light is very old.
feedback.vi: Ta không chắc được. Ánh sáng của nó đã rất cũ.
label.en: It has not exploded yet
label.vi: Nó vẫn chưa nổ
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung tròn, dãy đồi tối ở đáy (cùng khung Dừng lại nghĩ): ngôi sao đỏ cam nguyên vẹn, quầng đều, không khung ảnh. Không mũi tên, không chữ. Ba lựa chọn mới cùng khung, cùng đồi. Từ khoá tìm ảnh (EN): red-orange star above hills
image.alt.en: A whole, steady red-orange star above hills
image.alt.vi: Ngôi sao đỏ cam nguyên vẹn trên dãy đồi

#### option q5_tonight
correct: false
feedback.en: Its light set off long ago, not tonight.
feedback.vi: Ánh sáng của nó lên đường từ rất lâu, không phải đêm nay.
label.en: Its light left it tonight
label.vi: Ánh sáng vừa rời nó đêm nay
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn, cùng đồi: ngôi sao đỏ cam với một dải sáng kem rất ngắn vừa rời khỏi nó, cạnh đó vầng trăng khuyết mảnh của đêm nay. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): star light beam crescent Moon
image.alt.en: A star's short new beam beside a crescent Moon
image.alt.vi: Ngôi sao có một dải sáng ngắn mới rời đi, cạnh trăng khuyết

#### option q5_close
correct: false
feedback.en: Betelgeuse is a long way off, far beyond the Sun.
feedback.vi: Bê-tên-giơ ở rất xa ta, xa hơn Mặt Trời rất nhiều.
label.en: It is very close to Earth
label.vi: Nó ở rất gần Trái Đất
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn: ngôi sao đỏ cam rất to, sà sát ngay trên đỉnh đồi như sắp chạm. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): huge red star near horizon
image.alt.en: A huge red star almost touching the hills
image.alt.vi: Ngôi sao đỏ rất to gần chạm dãy đồi

### q6
id: 3ab6f1ff-883b-4b9b-8569-d88f1d6b27db
format: true_false
version: 1
dok: 3
misconception: light_arrives_instantly
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: When I look at a star, I see it exactly as it is right now.
statement.vi: Khi mình nhìn một ngôi sao, mình thấy nó đúng như nó đang là lúc này.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `read_p1` ở bài `cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di`.
image.alt.en: A sky full of stars above dark mountains
image.alt.vi: Bầu trời đầy sao trên dãy núi tối
hint.en: Think about how long starlight travels before it reaches you.
hint.vi: Em nghĩ xem ánh sáng sao phải đi bao lâu mới tới chỗ em.
explanation_correct.en: We see each star as it was when its light left, often long ago.
explanation_correct.vi: Ta thấy mỗi ngôi sao như nó lúc ánh sáng rời đi, thường là từ rất lâu.
explanation_wrong.en: Starlight takes years to reach us, so we see each star's past.
explanation_wrong.vi: Ánh sáng sao đi nhiều năm mới tới ta, nên ta thấy quá khứ của mỗi ngôi sao.
feedback_true.en: Light takes time to travel. The starlight you see left long ago.
feedback_true.vi: Ánh sáng cần thời gian để đi. Ánh sáng sao em thấy đã rời đi từ lâu.
> DOK 3: bắt lỗi lời Na (ý sai `light_arrives_instantly`). Gợi ý trỏ cách nghĩ (ánh sáng đi bao lâu), không trỏ câu phán quyết đoạn bốn. `explanation_correct` đứng một mình (thẻ ôn), mười bốn từ.

## Câu hỏi mở

> Câu "Vì sao…" (DOK 3), nối ý chính một (ánh sáng cần thời gian) với ý chính hai (sao ở rất xa) để ra ý ba. Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: 94b16f43-616b-4e3f-ad64-14ee8c50feb8
type: open_response
version: 1
dok: 3
prompt.en: Why do scientists say that looking at stars is looking back in time?
prompt.vi: Vì sao các nhà khoa học nói nhìn các ngôi sao là nhìn ngược về quá khứ?
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung ngang: trời đêm chàm trên dãy đồi tối, một ngôi sao vàng ở góc trên, từ nó một dải sáng kem rất mảnh, mờ, chạy chéo xuống tới đỉnh đồi. Không người, không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): starlight beam reaching hills night
image.alt.en: A faint beam from a star reaching the hills
image.alt.vi: Một vệt sáng mờ từ ngôi sao xuống dãy đồi
hints.1.en: Think about the sunlight that left the Sun eight minutes ago.
hints.1.vi: Em nghĩ tới ánh nắng đã rời Mặt Trời từ tám phút trước.
hints.2.en: Think about an old photo.
hints.2.vi: Em nghĩ tới một tấm ảnh cũ.
sample.en: Light takes time to travel. Starlight crosses space for a very long time before it reaches us. So we see each star as it was when its light left.
sample.vi: Ánh sáng cần thời gian để đi. Ánh sáng sao băng qua vũ trụ rất lâu rồi mới tới ta. Vì vậy ta thấy mỗi ngôi sao như nó lúc ánh sáng rời đi.
> Câu hỏi mười ba từ; câu mẫu ba mươi hai từ (giới hạn bốn mươi).

#### point open_not_instant
text.en: Light is not instant
text.vi: Ánh sáng không tới tức thì

#### point open_years
text.en: Starlight travels for years
text.vi: Ánh sáng sao đi nhiều năm

#### point open_past
text.en: We see the star's past
text.vi: Ta thấy quá khứ của sao

## Từ vựng

> Bốn từ core (light-year, speed, instant, past; Scientist bốn tới năm). Cả bốn in đậm một lần ở phần Đọc: `**instant**`, `**speed**` (đoạn một), `**light-year**{light_year}` (đoạn ba), `**past**` (đoạn bốn).

### light_year
id: 0fac6697-8ebf-42b3-89bb-eac945554eb7
tier: core
term.en: light-year
term.vi: năm ánh sáng
example.en: Sirius is about nine light-years away from us.
example.vi: Sao Thiên Lang cách ta khoảng chín năm ánh sáng.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A long light strip from a small star to Earth
image.alt.vi: Một dải sáng rất dài từ một ngôi sao nhỏ tới Trái Đất
> [CẦN KIỂM] Sao Thiên Lang cách khoảng tám phẩy sáu năm ánh sáng. Nguồn (chưa mở): NASA Science, "Sirius".

### speed
id: b41b9689-ec46-49a6-a5c6-01b17bc2cddb
tier: core
term.en: speed
term.vi: tốc độ
example.en: Light travels at an amazing speed.
example.vi: Ánh sáng đi với tốc độ đáng kinh ngạc.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A thin ribbon of light looping around Earth
image.alt.vi: Một dải ánh sáng mảnh quấn nhiều vòng quanh Trái Đất

### instant
id: 23b421db-c05f-45b7-9a42-30e2cd939c6a
tier: core
term.en: instant
term.vi: tức thì
example.en: In a room, lamplight seems to arrive instantly.
example.vi: Trong phòng, ánh đèn như tới tức thì.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), một căn phòng tối tường kem, một chiếc đèn pin giấy cắt đặt trên bàn gỗ nhạt chiếu một vệt sáng tròn lên tường. Không người, không tay, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): torch shining on wall dark room
image.alt.en: A torch lighting a round patch on a wall
image.alt.vi: Đèn pin chiếu một vệt sáng tròn lên tường

### past
id: e3fa30a0-f8de-46c1-82b9-d39fd4361c34
tier: core
term.en: past
term.vi: quá khứ
example.en: Starlight shows us the past.
example.vi: Ánh sáng sao cho ta thấy quá khứ.
image.brief: Dùng lại hình `read_think_then`.
image.alt.en: A star inside an old, faded frame
image.alt.vi: Ngôi sao nằm trong một khung ảnh cũ ngả màu

## Thưởng

### proxima_centauri
id: 25f05a6c-7ddc-4d44-8849-ce03306d28a5
set: universe
rarity: common
name.en: Proxima Centauri
name.vi: Sao Cận Tinh
tag.en: The nearest star to the Sun
tag.vi: Ngôi sao gần Mặt Trời nhất
fact.en: This small red dwarf is too faint to see without a telescope!
fact.vi: Ngôi sao lùn đỏ nhỏ này quá mờ, không có kính thiên văn thì không thấy được!
image.brief: [ảnh] Sao Proxima Centauri chụp bằng Hubble (ESA/Hubble & NASA): ngôi sao đỏ cam sáng có các tia nhiễu xạ, nền vài sao mờ; không chữ. Bản 1280 điểm ảnh từ Flickr của ESA/Hubble, **CC BY 2.0** (bản CC BY 4.0 trên Commons chỉ 604 điểm ảnh, quá nhỏ). Thẻ vuông, không cắt. Từ khoá tìm ảnh (EN): Proxima Centauri Hubble
image.alt.en: A bright red-orange star with spiky rays
image.alt.vi: Một ngôi sao đỏ cam sáng có những tia nhọn
> [CẦN KIỂM] (1) Proxima Centauri là sao lùn đỏ, cách khoảng bốn phẩy hai năm ánh sáng, quá mờ để thấy bằng mắt thường. (2) Tên Hán Việt "Cận Tinh" (sao gần) dùng trong một số tài liệu tiếng Việt; người duyệt chốt tên VI. Nguồn (chưa mở): NASA Science, "Proxima Centauri"; ESA/Hubble, "Our nearest neighbour" (potw1343a). Nối bài 2 (sao lùn đỏ). Tia nhọn trên ảnh là do kính thiên văn, không phải của sao; chữ cho trẻ không nhắc. `fact` không trùng `fact` đoạn ba.

## Ghi chú cho hoạ sĩ

- **Ảnh thật mới (designer đã chọn 03/12):** `read_p5` (trường siêu sâu Hubble, NASA PD), `q4_nearest` (Alpha Centauri, John Colosimo/ESO CC BY 4.0), thẻ thưởng (Proxima Centauri, ESA/Hubble & NASA, bản Flickr CC BY 2.0). Không ảnh ESA CC BY-SA IGO. Chép nguyên từ Discoverer: `explore_comet` (w1, thêm crop 4:5).
- **Giấy cắt style E (SK-103):** dải sáng là dải giấy kem mảnh (không mũi tên); Trái Đất theo bộ mảnh chung của Discoverer #7; Bê-tên-giơ và các ngôi sao đỏ cam theo bảng màu sao chung của chủ đề. Đồng hồ cát, nhiệt kế, cột mốc không có số.
- **Chuỗi cùng cảnh (luật khung 8):** năm thẻ Chơi cùng nền chàm vuông (thẻ `arrange_see` thêm dãy đồi ở đáy); ba lựa chọn Dừng lại nghĩ và bốn lựa chọn q5 cùng khung tròn có đồi, cùng ngôi sao **đỏ cam** (Bê-tên-giơ; `q5_past` mượn `read_think_then`); bốn lựa chọn q3 cùng khung tròn, cùng ngôi sao vàng. Ba `think` vẽ khung tròn nhỏ (bán kính khoảng một phần ba chiều cao) để `read_think_then` dùng lại ở lựa chọn q5 khung 4:5 vẫn trọn vòng; "khung tròn" là cửa sổ tròn trên nền giấy điệp.
- **Số hình (designer đã làm):** ảnh thật mới ba; hình vẽ giấy cắt mới hai mươi bốn (bốn đoạn, ba `think`, năm thẻ Chơi, bốn thẻ q2 gồm bản vuông riêng `q2_light_years`, bốn lựa chọn q3, ba lựa chọn q5 mới, hình câu hỏi mở, từ `instant`).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu q4 (ẩn), từ `speed` | 3 |
| `read_p2` | đoạn hai, hình câu q1 (hiện) | 2 |
| `read_p3` | đoạn ba, từ `light_year` (thẻ `q2_light_years` là bản vuông vẽ riêng) | 2 |
| `read_p4` | đoạn bốn, hình câu q2 (ẩn) | 2 |
| `read_think_then` | Dừng lại nghĩ, lựa chọn `q5_past`, từ `past` | 3 |
| `read_think_now` | Dừng lại nghĩ, hình câu q5 (ẩn) | 2 |
| `arrange_shine` | thẻ Chơi (ô mốc), hình câu q3 (ẩn) | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: `q1_galaxy` bài 1, `w2_sun` bài 1, `read_p2` bài 1, `w1_comet` (chép `explore_comet`, w1), `read_p5` bài 2 (w2), `read_p2` (q1), bốn thẻ q2, bốn lựa chọn q3, bốn thẻ q4 (trong đó `read_p1` bài 5, `read_p3` bài 1), bốn lựa chọn q5, `read_p1` bài 1 (q6). Không ảnh nào hiện hai lần.

## Ghi chú cho dev

- **Block và format:** Khởi động `single_choice` (w1, ôn `cac-vi-sao-va-vu-tru/thien-ha-va-vu-tru`), `true_false` (w2, ôn `cac-vi-sao-va-vu-tru/sao-co-nhieu-mau`). Đọc: `read_passage` (năm đoạn, `stop.after: 3`, ba `think`, một `fact` ở đoạn ba, bốn từ in đậm, trong đó `**light-year**{light_year}`), `word_list` (bốn từ core). Chơi: `arrange_board` `row` (năm ô, `fixed: arrange_s1`, bốn thẻ bé đặt). Không thí nghiệm. Quiz: `true_false` ×2 (q6 lời Na), `fill_blank_bank` (bốn thẻ), `single_choice` ×2, `order_sequence` (bốn thẻ ảnh thật). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `proxima_centauri` (`common`, bộ `universe`).
- **Tham chiếu:** `misconception: light_arrives_instantly` (q6) → `_topic.md` (thêm 03/12, `id` trống). `recall_from.lesson`: `cac-vi-sao-va-vu-tru/thien-ha-va-vu-tru` (bài 5 soạn cùng lượt), `cac-vi-sao-va-vu-tru/sao-co-nhieu-mau`. Ảnh mượn trỏ bài 1, 2, 5 chủ đề này, Scientist #1 bài 2, Discoverer *Hệ Mặt Trời* bài 7.
- **SK-130 (07/12):** không thêm ảnh, không gỡ ảnh, không `id` bị bỏ, không `version` tăng (q1–q6 giữ đáp án và lựa chọn; chỉ đổi gợi ý q4, giải thích q4 và q5, `feedback` ba lựa chọn q5, gợi ý và câu mẫu câu hỏi mở). Đoạn một đến năm viết lại; ảnh đoạn khớp chủ thể mới.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 35 · 36 · 45 · 36 · 37 = 189 ("light-year" một từ); câu Dừng lại nghĩ mười lăm (hai câu); câu hỏi mở 13; câu mẫu 32; ý dài nhất năm. Câu EN dài nhất mười bốn từ.
- **Giọng đọc:** VI không chữ số; nghe thử "năm ánh sáng", "chín nghìn năm trăm tỉ ki-lô-mét", "hai triệu rưỡi", "Bê-tên-giơ", "Cận Tinh", "Ri-gen". EN nghe thử "light-year", "Betelgeuse", "Proxima Centauri", "Andromeda".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** instant, incredible, light-year, trillion, kilometres, Betelgeuse, centuries, telescope, Andromeda, spacecraft, hourglass, thermometer, Proxima Centauri.
