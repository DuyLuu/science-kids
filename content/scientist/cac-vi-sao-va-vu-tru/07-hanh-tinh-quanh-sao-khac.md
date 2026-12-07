---
id: 43086cf6-c28f-4d49-858b-b97660c4e94b
topic: cac-vi-sao-va-vu-tru
slug: hanh-tinh-quanh-sao-khac
order: 7
stage: apply
est_minutes: 15
sensitive: false
archived: false
ai_draft: true
thinking_tool: feedback_loop
---

## Tiêu đề
en: Planets around other stars
vi: Hành tinh quanh những ngôi sao khác
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (bài 7).
> SK-130 (07/12): viết lại theo K1–K16, nháp AI, chưa người duyệt.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-103, ngày 03/12/2026 (người soạn bài 5–8). Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can explain how scientists find planets around other stars.
vi: Em giải thích được các nhà khoa học tìm hành tinh quanh những ngôi sao khác bằng cách nào.
> Stage `apply`: bé dùng điều đã học (độ sáng sao ở bài 2, Scientist #1 bài 8 về điều kiện cho sự sống, quỹ đạo ở Scientist #1 bài 3) vào một hiện tượng mới.
> G1–G5: tên bài nói một phần của vũ trụ, không người, không nước. Kính thiên văn chỉ là cách ta biết, không có tên kính, không tên người tìm ra (G2; bài thay "Kính thiên văn" ở SK-100). Thí nghiệm là mô hình hiện tượng (đèn pin là ngôi sao), không phải bài về đèn pin (G3).
> Không dạy: các cách tìm khác (ngôi sao lắc lư, chụp trực tiếp), vùng ở được như một thuật ngữ (chỉ nói "the right distance for liquid water"), người ngoài hành tinh.

## Ý chính
1.en: Many other stars have planets too, just like our Sun.
1.vi: Nhiều ngôi sao khác cũng có hành tinh, giống như Mặt Trời của ta.
2.en: A planet crossing in front of its star makes it dimmer.
2.vi: Hành tinh đi ngang phía trước ngôi sao làm ngôi sao mờ đi.
3.en: Many exoplanets are unlike Earth, but a few might suit life.
3.vi: Nhiều ngoại hành tinh khác Trái Đất, nhưng vài hành tinh có thể hợp cho sự sống.
> K1–K16 (SK-130, 07/12): bậc viết lại chữ (hai tiêu chí nặng trượt: K3, K5); trước trượt 8/16 → sau 1/16 (K11: lựa chọn `q4_daytime` ở q4 vẫn là bẫy tên-giống-đáp-án nhẹ); K14 = 3 (exoplanet, transit, gas giant; "dim" là từ thường); đoạn một và năm mở bằng câu hỏi, đoạn ba mở bằng cảnh quen (con bọ trước ngọn đèn); không còn "hàng nghìn" ở đoạn một; bỏ ý "nhiều hành tinh cùng một sao" và "nóng bỏng" khỏi đoạn đọc (K15).
> Từ cụ thể tới trừu tượng: có hành tinh quanh sao khác → cách thấy chúng (sao mờ đi) → các hành tinh ấy ra sao, có nơi nào hợp cho sự sống. Câu EN mười, mười một, mười một từ.
> Ghép ý chính với câu đầu đoạn đọc (đếm tay, máy kiểm lại): ý một ↔ đoạn một ("Our Sun has planets going round it.": sun, planet); ý hai ↔ đoạn ba ("Think of a bug crossing in front of a lamp.": crossing, front); ý ba ↔ đoạn năm ("Are all exoplanets like Earth?": exoplanets, earth). Đoạn hai (vì sao khó thấy) và bốn (lần mờ cho biết gì) không ghép ý chính. [Chỗ hẹp: mỗi ý chỉ chung đúng hai từ nội dung với câu đầu đoạn của nó; nếu `validate --key-points` báo thiếu, thêm một từ vào câu đầu đoạn, đừng đổi ý chính.]

## Khởi động

> Hai câu, khác dạng: w1 `true_false` ôn Scientist #1 bài 8 (sự sống cần nước lỏng; nền cho đoạn năm và câu q5), w2 `single_choice` ôn bài 6 (năm ánh sáng đo khoảng cách). DOK một. Giãn cách: bài 6 khoảng một ngày, Scientist #1 bài 8 khoảng hai tuần.

### w1
id: 04b54ba6-8877-4d11-a4f7-2772ecf384cb
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi-va-trong-luc/sao-hoa-co-su-song-khong
prompt.en: All the life we know needs liquid water.
prompt.vi: Mọi sự sống mà ta biết đều cần nước ở thể lỏng.
image.brief: Dùng lại hình `arrange_liquid` ở bài `he-mat-troi-va-trong-luc/sao-hoa-co-su-song-khong`.
image.alt.en: A stream of water flowing between green banks
image.alt.vi: Dòng suối chảy giữa hai bờ cỏ xanh
answer: true
hint.en: Think about what Mars is missing on its surface today.
hint.vi: Em nghĩ xem ngày nay trên bề mặt Sao Hoả thiếu gì.
explanation_correct.en: Yes. Every living thing we know needs liquid water.
explanation_correct.vi: Đúng rồi. Mọi sinh vật ta biết đều cần nước ở thể lỏng.
explanation_wrong.en: It is true. All known life needs water that is liquid.
explanation_wrong.vi: Câu này đúng. Mọi sự sống ta biết đều cần nước ở thể lỏng.
feedback_false.en: Every living thing we know needs liquid water to live.
feedback_false.vi: Mọi sinh vật ta biết đều cần nước lỏng để sống.

### w2
id: 79989651-c271-43d9-a4a5-dc410f43cd82
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cac-vi-sao-va-vu-tru/nam-anh-sang
prompt.en: What does a light-year measure?
prompt.vi: Năm ánh sáng dùng để đo gì?
image.brief: Dùng lại hình `read_p3` ở bài `cac-vi-sao-va-vu-tru/nam-anh-sang`.
image.alt.en: A long light strip from a small star to Earth
image.alt.vi: Một dải sáng rất dài từ một ngôi sao nhỏ tới Trái Đất
hint.en: Think about how far light goes in one year.
hint.vi: Em nghĩ xem ánh sáng đi xa bao nhiêu trong một năm.
explanation_correct.en: Yes. A light-year is how far light travels in one year.
explanation_correct.vi: Đúng rồi. Năm ánh sáng là quãng đường ánh sáng đi được trong một năm.
explanation_wrong.en: It measures distance: how far light travels in one year.
explanation_wrong.vi: Nó đo khoảng cách: quãng đường ánh sáng đi trong một năm.
> Bốn lựa chọn mượn bốn lựa chọn câu q3 bài 6 (cùng khung tròn giấy cắt, khác bài nên không trùng lượt). Hình câu hỏi app ẩn.

#### option w2_distance
correct: true
label.en: Distance
label.vi: Khoảng cách
image.brief: Dùng lại hình `q3_far` ở bài `cac-vi-sao-va-vu-tru/nam-anh-sang`.
image.alt.en: A star and Earth joined by a long strip
image.alt.vi: Ngôi sao và Trái Đất nối bằng một dải dài

#### option w2_age
correct: false
feedback.en: A light-year is not an age. It is a distance.
feedback.vi: Năm ánh sáng không phải là tuổi. Nó là một quãng đường.
label.en: A star's age
label.vi: Tuổi của ngôi sao
image.brief: Dùng lại hình `q3_old` ở bài `cac-vi-sao-va-vu-tru/nam-anh-sang`.
image.alt.en: A star growing older, from gas cloud to red
image.alt.vi: Một ngôi sao già dần, từ đám khí tới sao đỏ

#### option w2_shine
correct: false
feedback.en: It says nothing about how long a star will shine.
feedback.vi: Nó không nói gì về việc ngôi sao còn sáng bao lâu.
label.en: How long a star shines
label.vi: Ngôi sao sáng được bao lâu
image.brief: Dùng lại hình `q3_shine` ở bài `cac-vi-sao-va-vu-tru/nam-anh-sang`.
image.alt.en: A star beside an hourglass
image.alt.vi: Ngôi sao bên cạnh chiếc đồng hồ cát

#### option w2_bright
correct: false
feedback.en: Brightness is measured another way. A light-year is about how far.
feedback.vi: Độ sáng đo theo cách khác. Năm ánh sáng nói về độ xa.
label.en: Brightness
label.vi: Độ sáng
image.brief: Dùng lại hình `q3_bright` ở bài `cac-vi-sao-va-vu-tru/nam-anh-sang`.
image.alt.en: One bright star and one dim star
image.alt.vi: Một ngôi sao sáng và một ngôi sao mờ

## Đọc

> Câu hỏi trục: How can we find planets we cannot see? · Làm sao tìm được những hành tinh ta không nhìn thấy?
> SK-130: năm đoạn, một trăm chín mươi bốn từ EN (đếm tay: ba mươi tư, bốn mươi, bốn mươi bốn, bốn mươi, ba mươi sáu), mỗi câu tối đa mười hai từ. Ký tự EN (bỏ `**`, `{key}`, đếm tay): khoảng 190 · 195 · 220 · 216 · 205, dài nhất đoạn ba khoảng hai trăm hai mươi. VI khoảng 239 · 216 · 237 · 247 · 244, dài nhất đoạn bốn khoảng hai trăm bốn mươi bảy. Đều dưới mức chắc chắn 241 (EN) hoặc 254 (VI). Máy đếm lại.
> Mạch: nhiều sao có hành tinh → vì sao khó thấy (đom đóm cạnh đèn hải đăng) → hành tinh đi ngang trước sao làm sao mờ đi (con bọ trước ngọn đèn) → lần mờ lặp lại cho biết quỹ đạo và cỡ hành tinh (đoạn bốn trả lời câu hỏi trục) → nhiều hành tinh khác Trái Đất, vài hành tinh hợp cho nước lỏng (nối Scientist #1 bài 8). Nối đoạn: "But", "So", "Are all…". Câu hỏi dẫn ở đoạn một, bốn và năm.
> Dừng lại nghĩ sau đoạn ba: một ngôi sao cứ mười ngày lại mờ đi một chút thì điều đó nói gì; đoạn bốn trả lời. Không chấm (D6).
> Từ in đậm: exoplanets (đoạn một), dims, transit (đoạn ba), gas giants (đoạn năm).
> Hình: năm sơ đồ giấy cắt (không có ảnh chụp ngoại hành tinh đủ rõ cho trẻ; hình NASA về ngoại hành tinh phần lớn là tranh minh hoạ, không dùng để khỏi lẫn với ảnh thật).

### read
id: 544d56f2-6e58-4566-8d88-81eca60f889b
type: read_passage
version: 1
stop.after: 3
stop.question.en: A star dims a little every ten days. What does this tell you?
stop.question.vi: Một ngôi sao cứ mười ngày lại mờ đi một chút. Điều đó cho em biết gì?

#### paragraph read_p1
text.en: Our Sun has planets going round it. Do other stars have planets too? Yes! Scientists have found them around many stars. We call these planets **exoplanets**{exoplanet}. Our galaxy may hold more planets than stars!
text.vi: Mặt Trời của ta có các hành tinh quay quanh. Các ngôi sao khác có hành tinh không? Có! Các nhà khoa học đã tìm thấy chúng quanh nhiều ngôi sao. Ta gọi những hành tinh này là ngoại hành tinh. Thiên hà của ta có thể có nhiều hành tinh hơn cả số sao!
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung ngang nền vũ trụ chàm sẫm: bốn ngôi sao khác màu (đỏ cam, vàng, trắng, xanh lam nhạt; bảng màu sao chung) rải trong khung, quanh mỗi sao một hai dải quỹ đạo kem rất mảnh, trên mỗi dải một hành tinh nhỏ (xám, xanh, nâu cam). Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): stars with orbiting planets diagram
image.alt.en: Several stars, each with tiny planets circling it
image.alt.vi: Vài ngôi sao, mỗi sao có những hành tinh nhỏ quay quanh
> [CẦN KIỂM] (1) Số ngoại hành tinh đã xác nhận vượt sáu nghìn (NASA Exoplanet Archive, tháng Chín năm hai nghìn không trăm hai mươi lăm). (2) Trung bình mỗi ngôi sao trong Ngân Hà có ít nhất một hành tinh. Nguồn (chưa mở): NASA Science, "Exoplanets", https://science.nasa.gov/exoplanets/ ; NASA, "How many exoplanets are there?". SK-130: đoạn một không còn "thousands" và "Most stars probably have at least one"; còn "Our galaxy may hold more planets than stars" (từ ý (2): trung bình mỗi sao có ít nhất một hành tinh, nên số hành tinh có thể vượt số sao).
> [CẦN KIỂM] (SK-130, câu mở mới) "Mặt Trời của ta có các hành tinh quay quanh" là sự thật; câu hỏi "Các ngôi sao khác có hành tinh không? Có!" đúng.

#### paragraph read_p2
text.en: But exoplanets are hard to see. Imagine a firefly beside a bright lighthouse lamp. From far away, you could not spot it. A planet is that faint firefly, and its star is the lamp. So scientists look for clues instead.
text.vi: Nhưng ngoại hành tinh rất khó thấy. Hãy tưởng tượng con đom đóm bên ngọn đèn hải đăng sáng chói. Từ thật xa, em sẽ không thấy nó. Hành tinh như con đom đóm mờ, ngôi sao như ngọn đèn. Nên các nhà khoa học đi tìm manh mối.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung ngang cảnh đêm: một ngọn hải đăng trắng đỏ trên mỏm đá tối, đèn trên đỉnh toả quầng vàng chói rất lớn; ngay sát quầng sáng là một chấm vàng xanh nhỏ xíu (con đom đóm), gần như lẫn mất. Biển chàm phẳng ở đáy. Không người, không thuyền, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): lighthouse at night firefly
image.alt.en: A bright lighthouse lamp and a tiny firefly
image.alt.vi: Ngọn đèn hải đăng sáng chói và một con đom đóm nhỏ xíu
> [CẦN KIỂM] Một ngôi sao như Mặt Trời sáng hơn hành tinh cỡ Trái Đất của nó khoảng mười tỉ lần (ánh sáng thấy được). Nguồn (chưa mở): NASA Science, "Exoplanets: Methods of Detection". So sánh đom đóm và đèn hải đăng là cách nói phổ biến (NASA dùng), chữ không nói con số.
> SK-130 vòng 2, `rubric_lead_sentence`: đoạn hai mở bằng "exoplanets" nhưng thuật ngữ đã được tả và đặt tên ở đoạn một ("planets around other stars ... We call these planets exoplanets"); đoạn hai dùng lại từ vừa học, không phải từ mới (K1 đạt). "exoplanets" không in đậm ở đoạn hai.
> [CẦN KIỂM] (SK-130) Câu "Từ thật xa, em sẽ không thấy nó": đúng với ánh sáng đèn hải đăng chói; hành tinh ở đây "mờ" vì phản chiếu ít ánh sáng so với sao (khớp q4 `q4_own_light`).

#### paragraph read_p3
text.en: Think of a bug crossing in front of a lamp. It blocks a little light, so the lamp looks darker. A planet does this too, in front of its star. The star **dims**{dim} a little, then brightens again. We call this crossing a **transit**.
text.vi: Hãy nghĩ tới con bọ bay ngang trước ngọn đèn. Nó chắn bớt ánh sáng, nên ngọn đèn trông tối hơn. Hành tinh cũng làm vậy trước ngôi sao của nó. Ngôi sao mờ đi một chút, rồi sáng lại. Ta gọi lần đi ngang này là sự đi qua.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung ngang nền chàm sẫm, nhìn ngang mặt quỹ đạo: một đĩa sao vàng lớn ở giữa có quầng, một dải quỹ đạo kem dẹt như hình bầu dục nằm ngang quanh sao; trên phần dải phía trước có một chấm hành tinh tối nhỏ đang nằm trước mặt đĩa sao (bóng đen nhỏ trên đĩa vàng); quầng sao nhỏ hơn bình thường một chút. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): planet transit in front of star diagram
image.alt.en: A tiny dark planet crossing in front of a star
image.alt.vi: Một hành tinh tối nhỏ đi ngang trước một ngôi sao
> [CẦN KIỂM] (1) Phương pháp đi qua (transit): hành tinh đi qua trước sao làm độ sáng sao giảm rất ít (hành tinh cỡ Trái Đất trước sao cỡ Mặt Trời: khoảng một phần mười nghìn) và lặp lại mỗi chu kỳ quỹ đạo. (2) Phần lớn ngoại hành tinh đã biết được tìm bằng cách này. Nguồn (chưa mở): NASA Science, "Exoplanets: Methods of Detection", https://science.nasa.gov/exoplanets/ ; NASA Space Place, "How do we find planets around other stars?". Thuật ngữ VI "sự đi qua" (như "Sao Kim đi qua Mặt Trời"); người duyệt chốt.
> [CẦN KIỂM] (SK-130, so sánh mới) "Con bọ bay ngang trước ngọn đèn chắn bớt ánh sáng": mô hình đúng về nguyên lý (vật nhỏ chắn một phần nguồn sáng làm nguồn tối đi). SK-130 bỏ câu "lặp lại mỗi lần hành tinh đi hết một vòng" khỏi đoạn ba, chuyển xuống đoạn bốn ("A planet circles its star again and again. So the dips repeat.").

#### think read_think_orbit
label.en: A planet orbits every ten days
label.vi: Một hành tinh quay một vòng mỗi mười ngày
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung tròn nền chàm sẫm: một ngôi sao vàng ở giữa, một dải quỹ đạo kem tròn quanh nó, trên dải một hành tinh nhỏ màu xám xanh. Không mũi tên, không chữ, không số. Ba lựa chọn Dừng lại nghĩ cùng khung tròn, cùng ngôi sao vàng. Từ khoá tìm ảnh (EN): planet orbiting star diagram
image.alt.en: A small planet on a ring around a star
image.alt.vi: Một hành tinh nhỏ trên vòng quanh ngôi sao

#### think read_think_dying
label.en: The star is dying
label.vi: Ngôi sao sắp tàn
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn: chỗ ngôi sao vàng giờ là một sao đỏ cam phình to, mép gợn, không có hành tinh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): red giant star illustration
image.alt.en: The star swelling up and turning red
image.alt.vi: Ngôi sao phình to và chuyển sang màu đỏ

#### think read_think_clouds
label.en: Clouds on Earth hide it
label.vi: Mây trên Trái Đất che nó
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn nhưng thêm dãy đồi tối ở đáy: ngôi sao vàng trên trời, một đám mây xám trôi ngang che nửa ngôi sao. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): cloud covering star night sky
image.alt.en: A grey cloud drifting across a star
image.alt.vi: Một đám mây xám trôi ngang che ngôi sao
> Ba hình là kết quả, không chấm; đoạn bốn trả lời. Câu hỏi hai câu, tám và năm từ; lựa chọn dài nhất sáu từ.

#### paragraph read_p4
text.en: So what can that small dip in light tell us? A planet circles its star again and again. So the dips repeat. The gap between dips shows the length of one orbit. A bigger planet blocks more light, so its dip is deeper.
text.vi: Vậy một lần mờ nhỏ ấy cho ta biết gì? Hành tinh cứ quay quanh sao hết vòng này tới vòng khác. Nên các lần mờ lặp lại. Khoảng cách giữa hai lần mờ cho biết một vòng quay dài bao lâu. Hành tinh to chắn nhiều ánh sáng hơn, nên lần mờ sâu hơn.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung ngang nền chàm sẫm: một dải giấy vàng nhạt nằm ngang qua khung (độ sáng của sao theo thời gian), có ba chỗ trũng xuống bằng nhau, cách đều nhau, đáy trũng nông. Không trục, không vạch số, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): transit light curve repeating dips
image.alt.en: A strip of light dipping three times, evenly spaced
image.alt.vi: Một dải sáng trũng xuống ba lần, cách đều nhau
fact.en: Some exoplanets race round their star in less than one day!
fact.vi: Có những ngoại hành tinh chạy hết một vòng quanh ngôi sao chưa tới một ngày!
> [CẦN KIỂM] (1) Chu kỳ giữa các lần đi qua bằng chu kỳ quỹ đạo; độ sâu lần mờ cho biết cỡ hành tinh so với sao. (2) Có hệ sao nhiều hành tinh tìm bằng cách này (ví dụ TRAPPIST-1 có bảy hành tinh). (3) Có ngoại hành tinh quỹ đạo dưới một ngày (ví dụ K2-137 b, khoảng bốn tiếng). Nguồn (chưa mở): NASA Science, "TRAPPIST-1"; NASA Exoplanet Archive. `fact` không trùng `fact` thẻ thưởng. SK-130: đoạn bốn không còn nói "nhiều hành tinh, nhiều nhịp" (ý (2) giờ chỉ còn ở ghi chú nguồn). Hình đoạn này là một "đồ thị" không trục, không số (bậc 2, không số đo).

#### paragraph read_p5
text.en: Are all exoplanets like Earth? No! Many are huge balls of gas, like Jupiter. We call them **gas giants**{gas_giant}. A few are rocky, not too hot or cold for liquid water. Those few might suit life.
text.vi: Mọi ngoại hành tinh có giống Trái Đất không? Không! Nhiều hành tinh là quả cầu khí khổng lồ, như Sao Mộc. Ta gọi chúng là hành tinh khí khổng lồ. Vài hành tinh bằng đá, không quá nóng hay quá lạnh để có nước lỏng. Vài hành tinh ấy có thể hợp cho sự sống.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung ngang nền chàm sẫm, ba hành tinh cùng cỡ xếp một hàng: trái là hành tinh khí có sọc kem và nâu cam (như Sao Mộc); giữa là hành tinh đá đỏ rực phát sáng như than hồng; phải là hành tinh đá xanh lam, xanh lá có vệt mây trắng (không châu lục thật, không giống bộ mảnh Trái Đất). Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): exoplanet types gas giant lava world ocean planet
image.alt.en: Striped gas giant, red-hot planet and blue planet
image.alt.vi: Hành tinh khí có sọc, hành tinh đỏ rực và một hành tinh xanh
> [CẦN KIỂM] (1) Nhiều ngoại hành tinh đã biết là hành tinh khí khổng lồ, có "Sao Mộc nóng" quay rất sát sao; vài hành tinh đá nằm ở vùng có thể có nước lỏng. (2) Tới nay chưa tìm thấy sự sống ngoài Trái Đất. Nguồn (chưa mở): NASA Science, "Exoplanets: Planet Types", https://science.nasa.gov/exoplanets/planet-types/ ; NASA, "The Habitable Zone". Nối Scientist #1 bài 8 (nước lỏng, khoảng cách vừa phải). Hành tinh xanh vẽ khác Trái Đất để không thành "một Trái Đất thứ hai" (ý sai `exoplanets_like_earth`).
> SK-130 vòng 2, `rubric_lead_sentence`: đoạn năm mở bằng câu hỏi chứa "exoplanets", từ đã tả ở đoạn một và dùng lại ở đoạn hai (không còn mới); câu hỏi dẫn gợi ý "có giống Trái Đất không", điều trẻ đã tự nghĩ (K1 đạt). Từ mới in đậm của đoạn là "gas giants", đứng sau lời tả "huge balls of gas".
> [CẦN KIỂM] (SK-130) "Nhiều ngoại hành tinh là hành tinh khí khổng lồ" thay "Phần lớn ngoại hành tinh rất khác Trái Đất" (tránh "most" khi chưa chắc tỉ lệ); đoạn năm không còn câu "nóng bỏng" và "Scientists check these for signs of life", thay bằng "Those few might suit life". Hình đoạn năm vẫn vẽ hành tinh đỏ rực ở giữa: không còn câu chữ trỏ tới, nhưng bé có thể hiểu là "quá nóng" ở câu "not too hot or cold"; giữ ảnh.

### new_words
id: 0038d00d-a070-4338-95d4-09762ff4da88
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: exoplanet, transit, dim, gas_giant

## Chơi

> Vòng `arrange_board` / `cycle` (khớp `thinking_tool: feedback_loop`): một vòng quỹ đạo nhìn từ Trái Đất (nhìn ngang mặt quỹ đạo). Năm ô, ô một đặt sẵn (hành tinh ở phía trước, ngôi sao mờ đi), bé đặt bốn thẻ theo chiều vòng: hành tinh trượt ra mép ngôi sao, sao bớt mờ → hành tinh đi khỏi, sao sáng lại → hành tinh đi ra phía sau ngôi sao → hành tinh vòng trở lại phía trước → về ô đầu (sao lại mờ). Chế độ `check_all`.
> Năm ô, bốn thẻ bé đặt (`arrange_card_count` Scientist bốn tới sáu thẻ bé đặt; `cycle` bắt buộc ô mốc). Sửa 03/12 theo validate của dev: bản cũ bốn ô chỉ còn ba thẻ bé đặt. Chặng thêm là lúc hành tinh **ra khỏi mép** đĩa sao (nửa còn che, nửa đã ra ngoài): sao mờ ít hơn lúc ở giữa. Chỉ một thứ tự đúng: chặng "ở mép" phải đứng ngay sau ô mốc vì nhãn nói hành tinh đang **rời** đĩa sao, và thẻ `arrange_back` nói hành tinh đang **trở lại** phía trước, nên chiều vòng không đảo được. Chọn ô mốc là lúc đi qua để chiều vòng là duy nhất. Bậc 2 (`_topic.md` Lộ trình): bé phải tự suy ra chỗ "phía sau" (đoạn ba chỉ nói phía trước) và nối độ sáng của sao với chỗ của hành tinh. Khác bài 3 (`cycle` chòm sao theo năm).
> Năm thẻ giấy cắt cùng một sơ đồ (một kiểu hình, vuông một trên một): ngôi sao vàng ở giữa, dải quỹ đạo kem dẹt, chỉ khác chỗ hành tinh và cỡ quầng sao. Nhãn nói cả chỗ hành tinh và độ sáng sao.
> [CẦN KIỂM] Lúc hành tinh đi vào và đi ra khỏi mép đĩa sao, độ sáng giảm và tăng dần (đường cong độ sáng có hai sườn dốc, không phải bậc thẳng đứng). Nguồn (chưa mở): NASA Science, "Exoplanets: Methods of Detection". Chữ cho trẻ chỉ nói "dims less".
> Không trùng câu Quiz: q2 hỏi lần mờ cho biết gì, q3 cỡ hành tinh, không hỏi lại vòng này.

### arrange
id: 4ed8c7ea-01b0-451b-8b67-7041264113ac
type: arrange_board
version: 1
layout: cycle
prompt.en: A planet circles its star. Follow one full orbit, seen from Earth.
prompt.vi: Một hành tinh quay quanh ngôi sao của nó. Em theo một vòng trọn vẹn, nhìn từ Trái Đất nhé.
fixed: arrange_s1
messages.start.en: The planet is crossing in front of its star now. Where does it go next?
messages.start.vi: Hành tinh đang đi ngang phía trước ngôi sao. Tiếp theo nó đi đâu?
messages.done.en: Yes! Round and round it goes, and the star dims every orbit.
messages.done.vi: Đúng rồi! Hành tinh cứ quay vòng, và mỗi vòng ngôi sao lại mờ đi một lần.

#### slot arrange_s1
answer: arrange_front

#### slot arrange_s2
answer: arrange_edge

#### slot arrange_s3
answer: arrange_off

#### slot arrange_s4
answer: arrange_behind

#### slot arrange_s5
answer: arrange_back

#### card arrange_front
label.en: In front: the star dims
label.vi: Ở phía trước: ngôi sao mờ đi
image.brief: [hình vẽ] Giấy cắt style E (SK-103), thẻ vuông nền vũ trụ chàm sẫm, nhìn ngang mặt quỹ đạo: đĩa sao vàng ở giữa, dải quỹ đạo kem dẹt nằm ngang quanh sao; chấm hành tinh tối nhỏ nằm ngay trước mặt đĩa sao; quầng sao **nhỏ** (sao mờ đi). Năm thẻ cùng sơ đồ, cùng cỡ sao, chỉ khác chỗ hành tinh và cỡ quầng. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): exoplanet transit diagram edge-on orbit
image.alt.en: A planet in front of its star, the glow smaller
image.alt.vi: Hành tinh ở trước ngôi sao, quầng sáng nhỏ lại

#### card arrange_behind
label.en: It passes behind the star
label.vi: Nó đi ra phía sau ngôi sao
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng sơ đồ: chỉ thấy một mẩu nhỏ hành tinh ló ra sau mép đĩa sao, phần lớn bị sao che; quầng sao **lớn** (sáng đủ). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): planet behind star secondary eclipse diagram
image.alt.en: A planet peeking out from behind its star
image.alt.vi: Hành tinh ló ra sau ngôi sao
feedback.en: After moving off to one side, the planet swings round behind its star.
feedback.vi: Sau khi đi sang một bên, hành tinh vòng ra phía sau ngôi sao.

#### card arrange_off
label.en: It moves off: the star brightens
label.vi: Nó đi khỏi: ngôi sao sáng lại
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng sơ đồ: hành tinh nằm trên dải quỹ đạo ở **mép phải**, cách xa đĩa sao; quầng sao **lớn**. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): edge-on planet orbit beside star diagram
image.alt.en: A planet off to one side of a bright star
image.alt.vi: Hành tinh ở lệch sang một bên ngôi sao sáng
feedback.en: Once it has left the star's face, the planet moves off. The star brightens.
feedback.vi: Khi đã rời khỏi mặt ngôi sao, hành tinh đi khỏi. Ngôi sao sáng lại.

#### card arrange_back
label.en: It swings round again
label.vi: Vòng lại phía trước
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng sơ đồ: hành tinh nằm trên dải quỹ đạo ở **mép trái**, cách xa đĩa sao; quầng sao **lớn**. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): edge-on planet orbit far side diagram
image.alt.en: A planet on the far side, heading back round
image.alt.vi: Hành tinh ở phía bên kia, đang vòng trở lại
feedback.en: After hiding behind the star, the planet comes round the other side.
feedback.vi: Sau khi khuất sau ngôi sao, hành tinh vòng lại ở phía bên kia.

#### card arrange_edge
label.en: It starts to leave the star's face
label.vi: Nó bắt đầu rời khỏi mặt ngôi sao
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng sơ đồ: chấm hành tinh tối nằm vắt ngang **mép phải** đĩa sao, nửa còn trên đĩa, nửa đã ra ngoài; quầng sao **vừa** (to hơn quầng của `arrange_front`, nhỏ hơn quầng của `arrange_off`). Không mũi tên, không chữ. Thẻ mới 03/12, designer vẽ theo mẫu `transit` như bốn thẻ kia. Từ khoá tìm ảnh (EN): exoplanet transit egress planet at star edge
image.alt.en: A planet half off the edge of its star
image.alt.vi: Hành tinh nằm vắt ngang mép ngôi sao
feedback.en: Right after crossing the middle, the planet reaches the star's edge.
feedback.vi: Ngay sau khi đi qua giữa ngôi sao, hành tinh tới mép ngôi sao.
> Thẻ trong file không theo thứ tự đúng. `feedback` nói điều xảy ra trước, không nói ô số mấy. `prompt` mười hai từ (hai câu), `start` mười ba từ (hai câu), `done` mười hai từ; `feedback` dài nhất mười ba từ (hai câu, `arrange_off`).
> Ba thẻ `arrange_edge`, `arrange_off`, `arrange_back` khác nhau ở chỗ hành tinh (mép phải đĩa sao, xa bên phải, xa bên trái); cách chạy quanh vòng là theo chiều kim đồng hồ khi nhìn ngang: trước → mép phải → phải → sau → trái. Nhãn nói "starts to leave", "moves off" và "swings round again" (SK-116 rút từ "swings back towards the front"; VI "Vòng lại phía trước") để bé phân biệt bằng chữ, không bằng bên. Thẻ `arrange_edge` nói "leave" nên không đặt được ở cuối vòng (lúc hành tinh sắp vào lại đĩa sao).

## Thí nghiệm

> Thí nghiệm "Hành tinh đi ngang": đèn pin là ngôi sao, vệt sáng trên tường là ánh sáng sao tới mắt ta; viên bi rồi quả bóng đi ngang luồng sáng làm một phần vệt sáng tối đi. Nối thẳng đoạn ba, bốn và câu q3 (hành tinh to thì mờ nhiều hơn). Đồ dùng ba món, đều trong `material_ids` (`torch`, `marble`, `ball`). Đèn pin chạy pin; người lớn cầm đèn (`adult.*` ở bước một). Không lửa, không dao, không điện lưới, không nước nóng; không chiếu đèn vào mắt (pm 03/12).
> Giới hạn của mô hình: trên tường bé thấy một **bóng** đi ngang vệt sáng; với ngôi sao thật, ta không thấy bóng mà chỉ đo được sao mờ đi một chút. Giải thích nói "the patch dimmed", không nói ta thấy bóng hành tinh.

### exp
id: de731aca-ca4e-45f7-ad14-d092b7c17b9a
type: home_experiment
version: 1
minutes: 10
title.en: The passing planet
title.vi: Hành tinh đi ngang
goal.en: See how a passing planet dims its star.
goal.vi: Xem một hành tinh đi ngang làm ngôi sao mờ đi thế nào.
safety.en: Never shine the torch into anyone's eyes, including your own.
safety.vi: Không bao giờ chiếu đèn pin vào mắt ai, kể cả mắt mình.
predict.question.en: The marble crosses the beam. What will happen to the patch of light?
predict.question.vi: Viên bi đi ngang luồng sáng. Vệt sáng trên tường sẽ thế nào?
observe.question.en: What happened to the patch when the marble crossed the beam?
observe.question.vi: Khi viên bi đi ngang luồng sáng, vệt sáng trên tường đã thế nào?
explanation.en: The marble blocked a little of the light, so the patch dimmed a bit. The bigger ball blocked more. A planet crossing its star does the same. The dip shows a planet is there, and how big.
explanation.vi: Viên bi chắn bớt một chút ánh sáng, nên vệt sáng mờ đi một ít. Quả bóng to hơn chắn nhiều hơn. Hành tinh đi ngang trước ngôi sao cũng vậy. Lần mờ cho biết có hành tinh ở đó, và nó to cỡ nào.
> Giải thích ba mươi tám từ EN (giới hạn bốn mươi lăm). Câu dự đoán hai câu, năm và mười một từ. Mục tiêu tám từ.
> [CẦN KIỂM] Mô hình đèn và vật chắn cho phương pháp đi qua là hoạt động phổ biến (ví dụ NASA JPL Education, "Exoplanet Transit Hunt" hay "Model a Transit"). Người duyệt xem.

#### material exp_torch
material_id: torch
label.en: battery torch
label.vi: đèn pin chạy pin

#### material exp_marble
material_id: marble
label.en: a marble
label.vi: một viên bi

#### material exp_ball
material_id: ball
label.en: a small ball, like a tennis ball
label.vi: một quả bóng nhỏ, cỡ quả bóng tennis

#### predict exp_pred_part
label.en: A small part goes darker
label.vi: Một phần nhỏ tối đi
image.brief: [hình vẽ] Giấy cắt style E (SK-103), một bức tường kem nhạt trong phòng tối: một vệt sáng tròn vàng nhạt trên tường, bên trong vệt có một chấm bóng tròn nhỏ màu xám. Không tay, không người, không đèn trong khung, không chữ, không mũi tên. Ba hình Dự đoán cùng tường, cùng vệt sáng. Từ khoá tìm ảnh (EN): torch light patch on wall with shadow
image.alt.en: A round patch of light with a small shadow
image.alt.vi: Vệt sáng tròn có một chấm bóng nhỏ

#### predict exp_pred_black
label.en: The whole patch goes dark
label.vi: Cả vệt sáng tối hẳn
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng tường: không còn vệt sáng, chỉ còn tường tối đều. Không tay, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): dark plain wall room
image.alt.en: A dark wall with no patch of light
image.alt.vi: Bức tường tối, không còn vệt sáng

#### predict exp_pred_same
label.en: Nothing changes
label.vi: Không có gì thay đổi
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng tường: vệt sáng tròn vàng nhạt nguyên vẹn, không bóng. Không tay, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): torch light circle on wall
image.alt.en: A round, bright patch of light on a wall
image.alt.vi: Vệt sáng tròn trên tường, nguyên vẹn

#### step exp_s1
text.en: Make the room dim. Shine the torch at a pale wall from about one metre away.
text.vi: Làm cho căn phòng tối bớt. Chiếu đèn pin vào một bức tường sáng màu, cách khoảng một mét.
adult.en: A grown-up holds the torch steady.
adult.vi: Người lớn cầm đèn pin cho vững.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), nhìn ngang trong phòng tối: một đèn pin lơ lửng ngang tầm bàn ở mép trái (như đang được cầm, không vẽ tay), một luồng sáng vàng nhạt hình nón chiếu sang bức tường kem ở mép phải, thành vệt sáng tròn. Không người, không chữ, không số, không mũi tên. Từ khoá tìm ảnh (EN): torch beam on wall dark room
image.alt.en: A torch shining a beam onto a pale wall
image.alt.vi: Đèn pin chiếu một luồng sáng lên bức tường
> Bước một hai mươi hai từ (mười sáu cộng sáu). "Make the room dim": bé tự làm (kéo rèm, tắt bớt đèn bằng công tắc).

#### step exp_s2
text.en: Look at the round patch of light on the wall. Notice how bright it is.
text.vi: Nhìn vệt sáng tròn trên tường. Để ý xem nó sáng thế nào.
image.brief: Dùng lại hình `exp_pred_same`.
image.alt.en: A round, bright patch of light on a wall
image.alt.vi: Vệt sáng tròn trên tường, nguyên vẹn

#### step exp_s3
text.en: Hold the marble close to the torch. Slowly move it across the beam. Watch the patch.
text.vi: Cầm viên bi gần đèn pin. Đưa nó từ từ đi ngang qua luồng sáng. Nhìn vệt sáng trên tường.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng cảnh nhìn ngang: đèn pin ở mép trái, luồng sáng hình nón; một viên bi thuỷ tinh xanh nhỏ lơ lửng trong luồng sáng, gần đèn (như đang được cầm, không vẽ tay); bức tường ở mép phải chỉ vẽ mép tường, không vẽ vệt sáng (để không lộ Quan sát). Không người, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): glass marble in torch beam
image.alt.en: A marble held in the torch beam
image.alt.vi: Viên bi ở trong luồng sáng đèn pin

#### step exp_s4
text.en: Now do the same with the ball. Compare what happens to the patch.
text.vi: Giờ làm y như vậy với quả bóng. So sánh xem vệt sáng thay đổi thế nào.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng cảnh: thay viên bi là một quả bóng vàng chanh cỡ quả bóng tennis lơ lửng trong luồng sáng, gần đèn; tường chỉ vẽ mép, không vẽ vệt sáng. Không người, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): tennis ball in torch beam
image.alt.en: A small ball held in the torch beam
image.alt.vi: Quả bóng nhỏ ở trong luồng sáng đèn pin
> Hình bước ba, bốn không vẽ vệt sáng (không lộ kết quả).

#### observe exp_obs_part
label.en: A small part went darker
label.vi: Một phần nhỏ tối đi
image.brief: Dùng lại hình `exp_pred_part`.
image.alt.en: A round patch of light with a small shadow
image.alt.vi: Vệt sáng tròn có một chấm bóng nhỏ

#### observe exp_obs_black
label.en: The whole patch went dark
label.vi: Cả vệt sáng tối hẳn
image.brief: Dùng lại hình `exp_pred_black`.
image.alt.en: A dark wall with no patch of light
image.alt.vi: Bức tường tối, không còn vệt sáng

#### observe exp_obs_same
label.en: Nothing changed
label.vi: Không có gì thay đổi
image.brief: Dùng lại hình `exp_pred_same`.
image.alt.en: A round, bright patch of light on a wall
image.alt.vi: Vệt sáng tròn trên tường, nguyên vẹn

## Quiz

> Hình tư duy: feedback_loop (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `fill_blank_bank` (q1, câu Từ mới), `multi_choice` (q2, năm lựa chọn, **ba** đáp án đúng), `true_false` (q3; q6 lời Na), `single_choice` bốn lựa chọn (q4, q5). Một câu misconception: q6 `exoplanets_like_earth` (thêm vào `_topic.md`).
> Dãy format fbb, mc, tf, sc, sc, tf khác bài 6 (tf, fbb, sc, os, sc, tf), bài 8 và bài 3 (fbb, mc, sc, tf, sc, tf). `multi_choice` cả chủ đề: một đáp án đúng ở bài 4, 8; hai ở bài 2, 5; ba ở bài 3, 7 (mỗi số hai lần trên sáu câu, không số nào quá một nửa, SK-047).
> Câu q5 (DOK 3) nối Scientist #1 bài 8 (nước lỏng cần khoảng cách vừa phải). Kiểu hình: mọi câu giấy cắt, trừ q6 (một hình giấy cắt của đoạn năm).

### q1
id: 0e2119ae-c924-407d-aea0-a456d8a0ee12
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A tiny dark planet crossing in front of a star
image.alt.vi: Một hành tinh tối nhỏ đi ngang trước một ngôi sao
sentence.en: Planets that circle stars other than the Sun are called {1}.
sentence.vi: Những hành tinh quay quanh các ngôi sao khác ngoài Mặt Trời được gọi là {1}.
answers: q1_exoplanets
hint.en: The reading gave a name to planets around other stars.
hint.vi: Bài đọc có đặt tên cho những hành tinh quanh các ngôi sao khác.
explanation_correct.en: Yes. These planets circle other stars, not our Sun, so they are exoplanets.
explanation_correct.vi: Đúng rồi. Những hành tinh này quay quanh sao khác, không phải Mặt Trời của ta, nên gọi là ngoại hành tinh.
explanation_wrong.en: The word is exoplanets. They circle other stars, not our Sun.
explanation_wrong.vi: Từ cần điền là ngoại hành tinh. Chúng quay quanh những ngôi sao khác, không phải Mặt Trời của ta.
> Câu Từ mới (SK-047): ô trống là từ core `exoplanet`; câu không chứa gốc từ. Bốn thẻ danh từ số nhiều (không lộ đáp án bằng mạo từ), cùng là giấy cắt. Hình câu hỏi app ẩn.

#### bank q1_exoplanets
label.en: exoplanets
label.vi: ngoại hành tinh
image.brief: Dùng lại hình `read_think_orbit`.
image.alt.en: A small planet on a ring around a star
image.alt.vi: Một hành tinh nhỏ trên vòng quanh ngôi sao

#### bank q1_comets
label.en: comets
label.vi: sao chổi
feedback.en: Comets are small icy balls with tails, not planets.
feedback.vi: Sao chổi là những khối băng nhỏ có đuôi, không phải hành tinh.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), nền chàm sẫm: một sao chổi đầu trắng xanh nhỏ với cái đuôi dài bằng nhiều dải giấy kem mờ dần. Không mũi tên, không chữ. Bốn thẻ cùng nền chàm. Từ khoá tìm ảnh (EN): comet with long tail illustration
image.alt.en: A small comet with a long, glowing tail
image.alt.vi: Một sao chổi nhỏ có cái đuôi dài phát sáng

#### bank q1_moons
label.en: moons
label.vi: mặt trăng
feedback.en: Moons circle planets, not stars.
feedback.vi: Mặt trăng quay quanh hành tinh, không quay quanh ngôi sao.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng nền: một hành tinh màu nâu cam vừa, cạnh đó hai mặt trăng xám nhỏ trên một dải quỹ đạo kem mảnh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): planet with two moons illustration
image.alt.en: A planet with two small grey moons
image.alt.vi: Một hành tinh có hai mặt trăng xám nhỏ

#### bank q1_constellations
label.en: constellations
label.vi: chòm sao
feedback.en: Constellations are patterns of stars, not planets.
feedback.vi: Chòm sao là những hình xếp bằng ngôi sao, không phải hành tinh.
image.brief: Dùng lại hình `arrange_high` ở bài `cac-vi-sao-va-vu-tru/chom-sao`.
image.alt.en: Orion high in a dark night sky
image.alt.vi: Chòm Lạp Hộ ở cao trên trời đêm

### q2
id: 07a492d9-e217-4fe4-84e3-2f99e42b2315
format: multi_choice
version: 1
dok: 2
prompt.en: What can a repeating dip in starlight tell scientists?
prompt.vi: Một lần mờ cứ lặp lại của ánh sáng sao cho các nhà khoa học biết những gì?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A strip of light dipping three times, evenly spaced
image.alt.vi: Một dải sáng trũng xuống ba lần, cách đều nhau
hint.en: Think about how deep each dip is, and the gap between dips.
hint.vi: Em nghĩ xem mỗi lần mờ sâu cỡ nào, và khoảng cách giữa các lần mờ.
explanation_correct.en: Yes. A dip means a planet blocked light. Its depth shows size, the gap shows orbit time.
explanation_correct.vi: Đúng rồi. Lần mờ nghĩa là hành tinh đã chắn ánh sáng. Độ sâu cho biết cỡ, khoảng cách cho biết thời gian một vòng.
explanation_wrong.en: A dip means a planet blocked light. Its depth shows size, and the gap shows orbit time.
explanation_wrong.vi: Lần mờ nghĩa là hành tinh đã chắn ánh sáng. Độ sâu cho biết cỡ, khoảng cách cho biết một vòng mất bao lâu.
> DOK 2: gom ý đoạn ba, bốn và thí nghiệm. `multi_choice` năm lựa chọn, **ba** đáp án đúng (`_topic.md`). Hai lựa chọn sai là điều bé hay mong (có sự sống không, màu gì) mà lần mờ không nói được. Năm lựa chọn giấy cắt khung tròn nền chàm. Hình câu hỏi app ẩn.

#### option q2_there
correct: true
label.en: A planet is there
label.vi: Có một hành tinh ở đó
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung tròn nền chàm: một đĩa sao vàng có chấm hành tinh tối nhỏ nằm trước mặt. Không mũi tên, không chữ. Năm lựa chọn cùng khung tròn, cùng nền. Từ khoá tìm ảnh (EN): planet transit dark dot on star
image.alt.en: A small dark dot in front of a star
image.alt.vi: Một chấm tối nhỏ trước ngôi sao

#### option q2_size
correct: true
label.en: How big the planet is
label.vi: Hành tinh to cỡ nào
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn: hai đĩa sao vàng giống nhau đặt cạnh nhau, trước sao trái là chấm hành tinh nhỏ, trước sao phải là chấm hành tinh to gấp ba. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): small and large planet transit comparison
image.alt.en: Two stars, one with a small planet, one big
image.alt.vi: Hai ngôi sao, một có hành tinh nhỏ, một có hành tinh to

#### option q2_orbit
correct: true
label.en: How long its orbit takes
label.vi: Một vòng quỹ đạo mất bao lâu
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn: ngôi sao vàng ở giữa, một dải quỹ đạo kem khép kín, trên dải ba bản của cùng hành tinh, hai bản trước mờ hơn (hành tinh đang đi vòng). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): planet moving along orbit around star
image.alt.en: A planet moving round its orbit
image.alt.vi: Hành tinh đang đi vòng trên quỹ đạo

#### option q2_life
correct: false
feedback.en: A dip shows size and orbit, not whether anything lives there.
feedback.vi: Lần mờ cho biết cỡ và quỹ đạo, không cho biết có gì sống ở đó.
label.en: Whether living things are there
label.vi: Có sinh vật ở đó hay không
image.brief: Dùng lại hình `arrange_life` ở bài `he-mat-troi-va-trong-luc/sao-hoa-co-su-song-khong`.
image.alt.en: Plants, a frog and a fish by a pond
image.alt.vi: Cây xanh, con ếch và con cá bên ao
> Hình `q2_life` là thẻ vuông Scientist #1 bài 8: designer cắt vào khung tròn như bốn lựa chọn kia.

#### option q2_colour
correct: false
feedback.en: A dip only shows how much light is blocked, not the planet's colour.
feedback.vi: Lần mờ chỉ cho biết ánh sáng bị chắn bao nhiêu, không cho biết màu hành tinh.
label.en: What colour the planet is
label.vi: Hành tinh màu gì
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn: ba hành tinh nhỏ cùng cỡ xếp hàng, mỗi hành tinh một màu (đỏ, xanh lá, tím). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): three colourful planets illustration
image.alt.en: Three small planets in different colours
image.alt.vi: Ba hành tinh nhỏ khác màu nhau

### q3
id: f1ec747c-855f-40cc-8cb0-a55147b6e5fa
format: true_false
version: 1
dok: 2
prompt.en: A bigger planet blocks more light, so its star dims more.
prompt.vi: Hành tinh to hơn chắn nhiều ánh sáng hơn, nên ngôi sao của nó mờ đi nhiều hơn.
image.brief: Dùng lại hình `exp_s4`.
image.alt.en: A small ball held in the torch beam
image.alt.vi: Quả bóng nhỏ ở trong luồng sáng đèn pin
answer: true
hint.en: Remember the marble and the ball in the torch beam.
hint.vi: Em nhớ lại viên bi và quả bóng trong luồng sáng đèn pin.
explanation_correct.en: Yes. A bigger planet hides more of its star, so the dip is deeper.
explanation_correct.vi: Đúng rồi. Hành tinh to hơn che nhiều ngôi sao hơn, nên lần mờ sâu hơn.
explanation_wrong.en: It is true. Like the ball in the beam, a bigger planet blocks more.
explanation_wrong.vi: Câu này đúng. Như quả bóng trong luồng sáng, hành tinh to hơn chắn nhiều hơn.
feedback_false.en: Think of the ball: bigger things block more light.
feedback_false.vi: Em nghĩ tới quả bóng: vật to hơn thì chắn nhiều ánh sáng hơn.
> DOK 2: áp đoạn bốn và thí nghiệm (bé chưa làm thí nghiệm vẫn trả lời được nhờ đoạn bốn).

### q4
id: f67c658a-8b4b-4f8f-9ae6-5e4287b51e8f
format: single_choice
version: 1
dok: 2
prompt.en: Why are exoplanets so hard to see directly?
prompt.vi: Vì sao rất khó nhìn thấy trực tiếp các ngoại hành tinh?
image.brief: Dùng lại hình `read_p2`.
image.alt.en: A bright lighthouse lamp and a tiny firefly
image.alt.vi: Ngọn đèn hải đăng sáng chói và một con đom đóm nhỏ xíu
hint.en: Think about the firefly beside the lighthouse.
hint.vi: Em nghĩ tới con đom đóm bên cạnh ngọn hải đăng.
explanation_correct.en: Yes. A planet's faint light is lost in its star's bright glare.
explanation_correct.vi: Đúng rồi. Ánh sáng yếu của hành tinh bị lẫn trong ánh chói của ngôi sao.
explanation_wrong.en: Exoplanets are tiny and faint, so their star's glare hides them.
explanation_wrong.vi: Ngoại hành tinh nhỏ và mờ, nên ánh chói của ngôi sao che lấp chúng.
> DOK 2: giải thích bằng đoạn hai và từ `glare` của bài 3 (ôn từ cũ). Bốn lựa chọn giấy cắt khung tròn nền chàm. Hình câu hỏi app ẩn.

#### option q4_faint
correct: true
label.en: They are faint beside bright stars
label.vi: Chúng mờ bên cạnh ngôi sao sáng
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung tròn nền chàm: một ngôi sao vàng có quầng chói rất lớn, sát mép quầng là một chấm hành tinh xám nhỏ xíu gần như lẫn mất. Không mũi tên, không chữ. Bốn lựa chọn cùng khung tròn. Từ khoá tìm ảnh (EN): bright star glare faint planet
image.alt.en: A tiny planet lost in a star's glare
image.alt.vi: Hành tinh nhỏ xíu lẫn trong ánh chói của ngôi sao

#### option q4_daytime
correct: false
feedback.en: Planets are there all the time. Their star's glare hides them.
feedback.vi: Hành tinh lúc nào cũng ở đó. Ánh chói của ngôi sao che lấp chúng.
label.en: They only come out by day
label.vi: Chúng chỉ hiện ra ban ngày
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn nhưng nền trời xanh nhạt ban ngày, dãy đồi xanh ở đáy, một Mặt Trời vàng hoè ở góc. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): blue daytime sky green hills sun
image.alt.en: A blue daytime sky over green hills
image.alt.vi: Trời xanh ban ngày trên đồi xanh

#### option q4_clouds
correct: false
feedback.en: Clouds come and go. The real problem is the star's glare.
feedback.vi: Mây đến rồi đi. Khó khăn thật sự là ánh chói của ngôi sao.
label.en: Earth's clouds always cover them
label.vi: Mây trên Trái Đất luôn che chúng
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn nền chàm, dãy đồi tối ở đáy: nhiều đám mây xám dày che kín trời đêm. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): thick clouds night sky
image.alt.en: Thick grey clouds covering the night sky
image.alt.vi: Mây xám dày che kín trời đêm

#### option q4_own_light
correct: false
feedback.en: Planets make no light of their own. They only reflect a little.
feedback.vi: Hành tinh không tự phát sáng. Chúng chỉ phản chiếu một ít ánh sáng.
label.en: They give out too much light
label.vi: Chúng toả ra quá nhiều ánh sáng
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn nền chàm: một hành tinh xám có quầng sáng chói như một ngôi sao. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): glowing planet illustration
image.alt.en: A planet glowing brightly like a star
image.alt.vi: Hành tinh phát sáng chói như một ngôi sao

### q5
id: 7f9fc549-e3f0-46db-b72d-804a4e85b4f0
format: single_choice
version: 1
dok: 3
prompt.en: Scientists find four exoplanets. Which is the best place to look for liquid water?
prompt.vi: Các nhà khoa học tìm thấy bốn ngoại hành tinh. Đâu là nơi tốt nhất để tìm nước lỏng?
image.brief: Dùng lại hình `read_p5`.
image.alt.en: Striped gas giant, red-hot planet and blue planet
image.alt.vi: Hành tinh khí có sọc, hành tinh đỏ rực và một hành tinh xanh
hint.en: Think about what keeps Earth's water liquid.
hint.vi: Em nghĩ xem điều gì giữ cho nước trên Trái Đất ở thể lỏng.
explanation_correct.en: Yes. Not too hot, not too cold: water can stay liquid there.
explanation_correct.vi: Đúng rồi. Không quá nóng, không quá lạnh: nước có thể giữ thể lỏng ở đó.
explanation_wrong.en: The best choice is rocky, at a mild distance, where water can stay liquid.
explanation_wrong.vi: Nơi tốt nhất là hành tinh đá, ở khoảng cách vừa phải, nơi nước giữ được thể lỏng.
> DOK 3 "chọn lý do đúng nhất": ghép đoạn năm bài này với Scientist #1 bài 8 (khoảng cách vừa phải, mặt đất để nước đọng). Ba lựa chọn sai mỗi cái thiếu một điều kiện (không mặt đất, quá nóng, quá lạnh). Bốn lựa chọn giấy cắt cùng bố cục: góc ngôi sao vàng ở mép trái, hành tinh ở các khoảng cách khác nhau. Hình câu hỏi app ẩn.
> [CẦN KIỂM] Hành tinh khí khổng lồ không có bề mặt rắn; nước lỏng trên bề mặt cần hành tinh đá trong vùng ở được (đơn giản hoá: mặt trăng của hành tinh khí vẫn có thể có nước). Nguồn (chưa mở): NASA, "The Habitable Zone".

#### option q5_mild
correct: true
label.en: Rocky, at a mild distance from its star
label.vi: Hành tinh đá, cách ngôi sao vừa phải
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung dọc 4:5 của ô bốn lựa chọn, nền chàm: góc đĩa sao vàng ở mép trái; một hành tinh đá xanh lam có mây trắng ở khoảng giữa khung. Không mũi tên, không chữ, không số. Bốn lựa chọn cùng khung, cùng góc sao, hành tinh cùng cỡ. Từ khoá tìm ảnh (EN): rocky blue planet habitable zone illustration
image.alt.en: A rocky blue planet a fair way from its star
image.alt.vi: Hành tinh đá xanh ở cách ngôi sao vừa phải

#### option q5_gas
correct: false
feedback.en: A gas giant has no rocky ground where seas could sit.
feedback.vi: Hành tinh khí khổng lồ không có mặt đất đá để biển đọng lại.
label.en: A gas giant with no solid ground
label.vi: Hành tinh khí khổng lồ, không có mặt đất
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: ở khoảng giữa khung là một hành tinh khí có sọc kem và nâu cam, không mặt đất. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): striped gas giant planet
image.alt.en: A striped gas giant a fair way from its star
image.alt.vi: Hành tinh khí có sọc ở cách ngôi sao vừa phải

#### option q5_close
correct: false
feedback.en: So close to its star, any water would boil away.
feedback.vi: Ở sát ngôi sao như vậy, nước sẽ sôi và bay hơi hết.
label.en: Rocky, very close to its star
label.vi: Hành tinh đá, rất sát ngôi sao
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: hành tinh đá đỏ rực như than hồng nằm sát ngay mép đĩa sao. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): lava planet close to star
image.alt.en: A red-hot rocky planet right beside its star
image.alt.vi: Hành tinh đá đỏ rực nằm sát ngôi sao

#### option q5_far
correct: false
feedback.en: So far from its star, any water would freeze solid.
feedback.vi: Ở xa ngôi sao như vậy, nước sẽ đóng băng cứng.
label.en: Rocky, very far from its star
label.vi: Hành tinh đá, rất xa ngôi sao
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: hành tinh đá trắng xám phủ băng nằm ở tận mép phải khung, xa góc sao. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): icy planet far from star
image.alt.en: An icy white planet far from its star
image.alt.vi: Hành tinh băng trắng ở rất xa ngôi sao

### q6
id: 40a01670-9467-4a59-b5db-91ad4d32fb50
format: true_false
version: 1
dok: 3
misconception: exoplanets_like_earth
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Planets around other stars are all just like Earth.
statement.vi: Hành tinh quanh những ngôi sao khác đều giống hệt Trái Đất.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `read_p1`.
image.alt.en: Several stars, each with tiny planets circling it
image.alt.vi: Vài ngôi sao, mỗi sao có những hành tinh nhỏ quay quanh
hint.en: Think about Jupiter. Is it much like Earth?
hint.vi: Em nghĩ tới Sao Mộc. Nó có giống Trái Đất nhiều không?
explanation_correct.en: Many exoplanets are huge balls of gas, like Jupiter, so they are unlike Earth.
explanation_correct.vi: Nhiều ngoại hành tinh là quả cầu khí khổng lồ như Sao Mộc, nên khác Trái Đất.
explanation_wrong.en: Many are gas giants, so they are unlike Earth. Only a few are rocky and mild.
explanation_wrong.vi: Nhiều hành tinh là hành tinh khí khổng lồ, nên khác Trái Đất. Chỉ vài hành tinh bằng đá và ấm vừa phải.
feedback_true.en: Many are gas giants, not like Earth. Only a few are rocky and mild.
feedback_true.vi: Nhiều hành tinh là hành tinh khí khổng lồ, không giống Trái Đất. Chỉ vài hành tinh bằng đá và ấm vừa phải.
> DOK 3: bắt lỗi lời Na (ý sai `exoplanets_like_earth`). SK-130: gợi ý trỏ một ví dụ phản bác quen (Sao Mộc), không trỏ câu đầu đoạn năm; mọi chữ "most/scorching" đổi sang "many/gas giants" cho khớp đoạn năm mới. `explanation_correct` đứng một mình (thẻ ôn), mười ba từ. Hình câu hỏi là các hành tinh quanh sao khác (không lộ loại nào); thẻ `q1_exoplanets` dùng hình khác (`read_think_orbit`) để ảnh này hiện một lần trong lượt.

## Câu hỏi mở

> Câu "Vì sao…" (DOK 3) về bằng chứng: nối đoạn ba (lần đi qua lặp lại mỗi vòng) với đoạn bốn (khoảng cách giữa các lần mờ). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: f1648e62-5240-45aa-b44a-79729dee1fc1
type: open_response
version: 1
dok: 3
prompt.en: Why must scientists see a dip more than once to be sure?
prompt.vi: Vì sao các nhà khoa học phải thấy ngôi sao mờ đi nhiều lần mới chắc chắn?
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung ngang nền chàm: một dải giấy vàng nhạt nằm ngang chỉ có **một** chỗ trũng ở giữa, hai bên phẳng. Không trục, không số, không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): single transit dip light curve
image.alt.en: A strip of light with just one dip
image.alt.vi: Một dải sáng chỉ trũng xuống một lần
hints.1.en: Think about what a planet does again and again.
hints.1.vi: Em nghĩ xem hành tinh làm gì lặp đi lặp lại.
hints.2.en: Think about the time between the dips.
hints.2.vi: Em nghĩ tới khoảng thời gian giữa các lần mờ.
sample.en: One dip could be caused by something else. A planet keeps orbiting, so it crosses again and again. Dips that repeat with the same gap show a planet.
sample.vi: Một lần mờ có thể do điều khác gây ra. Hành tinh cứ quay mãi, nên nó đi ngang hết lần này tới lần khác. Những lần mờ lặp lại cách đều nhau cho thấy có hành tinh.
> Câu hỏi mười hai từ; câu mẫu hai mươi tám từ (giới hạn bốn mươi). Hình là một lần mờ duy nhất (điều chưa đủ làm bằng chứng), không phải lý do.
> [CẦN KIỂM] Một lần mờ có thể do vết tối trên sao, sao đôi, nhiễu của máy đo; nhóm kính Kepler thường cần ít nhất ba lần đi qua mới công nhận. Nguồn (chưa mở): NASA, "Kepler: How it works". Chữ cho trẻ không kể các nguyên nhân khác.

#### point open_once
text.en: One dip is not enough
text.vi: Một lần mờ chưa đủ

#### point open_keeps
text.en: A planet keeps going round
text.vi: Hành tinh cứ quay vòng

#### point open_gap
text.en: Same gap each time
text.vi: Mỗi lần cách đều nhau

## Từ vựng

> Bốn từ core (exoplanet, transit, dim, gas giant; Scientist bốn tới năm). Cả bốn in đậm một lần ở phần Đọc: `**exoplanets**{exoplanet}` (đoạn một), `**dims**{dim}`, `**transit**` (đoạn ba), `**gas giants**{gas_giant}` (đoạn năm). Đoạn hai dùng "faint" thay "dim" để từ `dim` gặp lần đầu ở chỗ in đậm.

### exoplanet
id: 24585f16-bdd1-4503-8a8e-845b8f39fda6
tier: core
term.en: exoplanet
term.vi: ngoại hành tinh
example.en: Thousands of exoplanets circle faraway stars.
example.vi: Hàng nghìn ngoại hành tinh quay quanh những ngôi sao xa.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: Several stars, each with tiny planets circling it
image.alt.vi: Vài ngôi sao, mỗi sao có những hành tinh nhỏ quay quanh

### transit
id: 4f017dd4-5d16-401a-b723-f92d6e8f4bb1
tier: core
term.en: transit
term.vi: sự đi qua (của hành tinh)
example.en: During a transit, a planet crosses in front of its star.
example.vi: Trong lúc đi qua, hành tinh đi ngang phía trước ngôi sao của nó.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A tiny dark planet crossing in front of a star
image.alt.vi: Một hành tinh tối nhỏ đi ngang trước một ngôi sao

### dim
id: 550d7eb9-05d9-4562-acf1-5617c9484bde
tier: core
term.en: dim
term.vi: mờ đi
example.en: The star dims when a planet passes in front.
example.vi: Ngôi sao mờ đi khi một hành tinh đi qua phía trước.
image.brief: Dùng lại hình `arrange_front`.
image.alt.en: A planet in front of its star, the glow smaller
image.alt.vi: Hành tinh ở trước ngôi sao, quầng sáng nhỏ lại

### gas_giant
id: 4e7c5118-90c3-4aaf-bf5c-a47e722d794b
tier: core
term.en: gas giant
term.vi: hành tinh khí khổng lồ
example.en: Jupiter is a gas giant in our Solar System.
example.vi: Sao Mộc là một hành tinh khí khổng lồ trong Hệ Mặt Trời.
image.brief: [hình vẽ] Bản 4:3 vẽ riêng của cảnh `q5_gas` (góc sao vàng ở mép trái, hành tinh khí có sọc kem và nâu cam ở giữa): ảnh 4:5 của lựa chọn đặt vào thẻ từ 4:3 lệch quá ngưỡng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): gas giant planet near star
image.alt.en: A striped gas giant a fair way from its star
image.alt.vi: Hành tinh khí có sọc ở cách ngôi sao vừa phải

## Thưởng

### hot_jupiter
id: 1d7170df-5cfe-4757-9d21-eed8f801f424
set: universe
rarity: common
name.en: Hot Jupiter
name.vi: Sao Mộc nóng
tag.en: A giant planet hugging its star
tag.vi: Hành tinh khổng lồ sát bên ngôi sao
fact.en: The first planet found around a Sun-like star was a hot Jupiter!
fact.vi: Hành tinh đầu tiên được tìm thấy quanh một ngôi sao giống Mặt Trời là một Sao Mộc nóng!
image.brief: [hình vẽ] Giấy cắt style E (SK-103), thẻ vuông nền chàm sẫm: một góc đĩa sao vàng lớn chiếm mép trái, sát ngay đó là một hành tinh khí có sọc cam đỏ phát sáng nóng rực, một dải khí mờ kéo nhẹ về phía sau hành tinh. Không mũi tên, không chữ, không số. Không có ảnh chụp ngoại hành tinh đủ rõ nên vẽ giấy cắt; tranh minh hoạ của NASA không dùng. Từ khoá tìm ảnh (EN): hot Jupiter exoplanet
image.alt.en: A glowing giant planet very close to its star
image.alt.vi: Hành tinh khổng lồ phát sáng nằm sát ngôi sao
> [CẦN KIỂM] Hành tinh 51 Pegasi b (năm một nghìn chín trăm chín mươi lăm) là ngoại hành tinh đầu tiên tìm thấy quanh một sao giống Mặt Trời; là "Sao Mộc nóng", một vòng khoảng bốn ngày; tìm bằng cách đo ngôi sao lắc lư (không phải cách đi qua). Nguồn (chưa mở): NASA Science, "51 Pegasi b"; Giải Nobel Vật lý năm hai nghìn không trăm mười chín. `fact` không nói tên người (G2), không trùng `fact` đoạn bốn.

## Ghi chú cho hoạ sĩ

- **Không ảnh chụp trong bài này:** mọi hình là giấy cắt style E (SK-103). Tranh minh hoạ ngoại hành tinh của NASA (artist's concept) không dùng, để bé không lẫn tranh với ảnh thật. Ảnh mượn: `arrange_liquid`, `arrange_life` Scientist #1 bài 8; bốn lựa chọn q3 bài 6; `read_p3` bài 6; `arrange_high` bài 3.
- **Sơ đồ nhìn ngang mặt quỹ đạo (mẫu chung):** đĩa sao vàng ở giữa, dải quỹ đạo kem dẹt nằm ngang, hành tinh là chấm tối nhỏ; độ sáng sao vẽ bằng **cỡ quầng** (quầng nhỏ = mờ đi). Dùng cho `read_p3`, năm thẻ Chơi, `q2_there`. Năm thẻ Chơi cùng sơ đồ, chỉ khác chỗ hành tinh (trước, mép phải đĩa sao, phải, sau, trái) và cỡ quầng (nhỏ, vừa, lớn, lớn, lớn). Thẻ `arrange_edge` thêm 03/12.
- **"Đồ thị" độ sáng (`read_p4`, hình câu hỏi mở):** chỉ là một dải giấy vàng nhạt có chỗ trũng, không trục, không vạch, không số, không chữ.
- **Thí nghiệm:** không vẽ tay, không vẽ bé; đèn pin, viên bi, quả bóng "treo" như đang được cầm. Hình bước ba, bốn không vẽ vệt sáng trên tường (không lộ Quan sát). Icon đồ dùng `torch`, `marble`, `ball` từ thư viện chung.
- **Chuỗi cùng cảnh (luật khung 8):** ba lựa chọn Dừng lại nghĩ cùng khung tròn, cùng sao vàng; ba hình Dự đoán cùng tường, cùng vệt sáng; bước một, ba, bốn cùng cảnh nhìn ngang; năm lựa chọn q2 cùng khung tròn; bốn lựa chọn q4 cùng khung tròn; bốn lựa chọn q5 cùng khung dọc 4:5 (ô bốn lựa chọn; designer vẽ dọc thay khung ngang), cùng góc sao ở mép trái, hành tinh cùng cỡ ở bốn khoảng cách. "Khung tròn" là cửa sổ tròn trên nền giấy điệp. Mọi hình quỹ đạo nhìn ngang (`read_p3`, năm thẻ Chơi, `q2_there`) dùng chung mẫu `transit`: nửa sau dải quỹ đạo nằm dưới sao, nửa trước đè lên, quầng nhỏ khi hành tinh che. `q1_constellations` mượn `arrange_high` bài 3 (hình vẽ giấy cắt, cùng kiểu ba thẻ kia).
- Hành tinh xanh ở `read_p5`, `q5_mild` vẽ **khác** Trái Đất (không theo bộ mảnh Discoverer #7), để không thành "Trái Đất thứ hai".
- **Số hình cần làm:** ảnh thật mới không; hình vẽ giấy cắt mới ba mươi tư (năm đoạn, ba `think`, năm thẻ Chơi, ba Dự đoán, ba bước mới, hai thẻ q1, bốn lựa chọn q2 mới, bốn lựa chọn q4, bốn lựa chọn q5, hình câu hỏi mở, thẻ thưởng).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu q6 (hiện), từ `exoplanet` | 3 |
| `read_p2` | đoạn hai, hình câu q4 (ẩn) | 2 |
| `read_p3` | đoạn ba, hình câu q1 (ẩn), từ `transit` | 3 |
| `read_p4` | đoạn bốn, hình câu q2 (ẩn) | 2 |
| `read_p5` | đoạn năm, hình câu q5 (ẩn) | 2 |
| `read_think_orbit` | Dừng lại nghĩ, thẻ từ `q1_exoplanets` (hiện) | 2 |
| `arrange_front` | thẻ Chơi (ô mốc), từ `dim` | 2 |
| `exp_pred_same` | Dự đoán, bước hai, Quan sát | 3 |
| `exp_pred_part`, `exp_pred_black` | Dự đoán, Quan sát | 2 mỗi ảnh |
| `exp_s4` | bước bốn, hình câu q3 (hiện) | 2 |
| `q5_gas` | lựa chọn q5, từ `gas_giant` | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: `arrange_liquid` Scientist #1 bài 8 (w1), bốn lựa chọn q3 bài 6 (w2), bốn thẻ q1, năm lựa chọn q2, `exp_s4` (q3), bốn lựa chọn q4, bốn lựa chọn q5, `read_p1` (q6). Không ảnh nào hiện hai lần.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` (w1, ôn `he-mat-troi-va-trong-luc/sao-hoa-co-su-song-khong`), `single_choice` (w2, ôn `cac-vi-sao-va-vu-tru/nam-anh-sang`). Đọc: `read_passage` (năm đoạn, `stop.after: 3`, ba `think`, một `fact` ở đoạn bốn, bốn từ in đậm có key: `**exoplanets**{exoplanet}`, `**dims**{dim}`, `**transit**`, `**gas giants**{gas_giant}`), `word_list` (bốn từ core). Chơi: `arrange_board` `cycle` (năm ô, `fixed: arrange_s1`, bốn thẻ bé đặt; thẻ `arrange_edge` và ô `arrange_s5` thêm 03/12). Thí nghiệm: `home_experiment` (ba đồ dùng `torch`, `marble`, `ball`; ba Dự đoán; bốn bước, `adult.*` ở bước một; ba Quan sát). Quiz: `fill_blank_bank` (bốn thẻ), `multi_choice` (năm lựa chọn, ba đúng), `true_false` ×2 (q6 lời Na), `single_choice` ×2. DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `hot_jupiter` (`common`, bộ `universe`).
- **Tham chiếu:** `misconception: exoplanets_like_earth` (q6) → `_topic.md` (thêm 03/12, `id` trống). Ảnh mượn trỏ Scientist #1 bài 8, bài 3 và bài 6 chủ đề này.
- **Thí nghiệm của chủ đề:** bài 3, 4, 7 (ba trên tám, trong khoảng một tới bốn).
- **SK-130 (07/12):** không thêm ảnh, không gỡ ảnh, không `id` bị bỏ, không `version` tăng (đáp án và lựa chọn mọi câu giữ nguyên; đổi gợi ý, giải thích, `feedback` q1, q2, q6). Thí nghiệm, Chơi, Thưởng không đổi. Đoạn một đến năm viết lại.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 34 · 40 · 44 · 40 · 36 = 194; câu Dừng lại nghĩ mười ba (hai câu); mục tiêu thí nghiệm 8; bước dài nhất 22 (bước một, cộng `adult`); giải thích 38; câu hỏi mở 12; câu mẫu 28; ý dài nhất năm. Câu EN dài nhất mười bốn từ.
- **An toàn (tự rà):** đồ dùng không có chữ cấm; đèn pin chạy pin, người lớn cầm; câu `safety` nói không chiếu vào mắt ai, kể cả mắt mình; "Make the room dim" là kéo rèm, tắt bớt đèn bằng công tắc; không nếm, ngửi, không chụp, quay, gửi.
- **Giọng đọc:** VI không chữ số; nghe thử "ngoại hành tinh", "sự đi qua", "Sao Mộc nóng", "hành tinh khí khổng lồ", "đom đóm", "hải đăng". EN nghe thử "exoplanets", "transit", "firefly", "lighthouse", "scorching".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** exoplanet, galaxy, faint, firefly, lighthouse, transit, dim, orbit, pattern, gas giant, scorching, rocky, glare, marble, torch.
