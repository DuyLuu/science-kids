---
id: d9405692-7fa4-4f21-bba3-8e12bcb2f595
topic: khi-hau-tren-trai-dat
slug: vi-sao-xich-dao-nong
order: 2
stage: core
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: causal_chain
---

## Tiêu đề
en: Why is the equator hot and the poles cold?
vi: Vì sao xích đạo nóng, hai cực lạnh?
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (`new-climates-of-the-world` bài 2).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-105, ngày 03/12/2026, người A. Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can explain why the equator is hot and the poles are cold.
vi: Em giải thích được vì sao xích đạo nóng còn hai cực lạnh.
> G1–G5: tên bài là hiện tượng chung của cả Trái Đất, không địa danh, không dụng cụ. Ví dụ A-ma-dôn, Công-gô, In-đô-nê-xi-a, Bắc Cực, Nam Cực là chung thế giới.
> Ranh giới (`_topic.md`): Scientist #1 bài 4 *Vì sao có mùa?* đã dạy nắng thẳng, nắng xiên, xích đạo ấm quanh năm (`axis`, `tilt`, `hemisphere`, `equator`, `slant`). Bài này nhắc một đoạn, không in đậm các từ đó, không lặp thí nghiệm đèn pin nghiêng; đào sâu: Trái Đất cong nên nắng xiên dần theo vĩ độ, nắng xiên đi qua nhiều không khí, băng phản chiếu, Mặt Trời nửa đêm và đêm địa cực. Discoverer *Ánh sáng, bóng và cầu vồng* bài 7 đã có `reflect`: dùng không in đậm.

## Ý chính
1.en: Near the equator, the midday Sun is high in the sky all year.
1.vi: Gần xích đạo, Mặt Trời buổi trưa ở cao trên trời quanh năm.
2.en: Earth is round, so sunlight reaches places near the poles at a low slant.
2.vi: Trái Đất tròn, nên nắng tới những nơi gần hai cực ở góc rất xiên.
3.en: At the poles, slanted light spreads out, and ice reflects much of it.
3.vi: Ở hai cực, nắng xiên trải rộng ra, và băng phản chiếu phần lớn nắng.
> Từ cụ thể tới trừu tượng: Mặt Trời trên trời ở xích đạo → hình dạng tròn của Trái Đất → điều xảy ra với ánh sáng ở cực. Câu EN mười ba, mười bốn, mười ba từ.
> Ghép ý chính với đoạn đọc (máy so câu đầu mỗi đoạn; đếm tay, máy kiểm lại): ý một ↔ đoạn hai (near, equator, midday, sun, high, sky, year); ý hai ↔ đoạn ba (câu đầu trùng ý chính); ý ba ↔ đoạn bốn (pole, slant, light, spread). Ý hai chung với câu đầu đoạn một hai từ (sunlight, slant) và đoạn bốn hai từ (pole, slant), ít hơn đoạn ba. Đoạn một, năm không ghép ý chính.

## Khởi động

> Hai câu, khác dạng: w1 `true_false` ôn Scientist #1 bài 4 *Vì sao có mùa?* (nắng xiên làm ấm chậm; nền cho đoạn một, theo ticket), w2 `single_choice` ôn bài 1 (khí hậu là gì; nền cho đoạn ba). DOK một.

### w1
id: 80fc010e-8b36-4f08-a8af-7b14435753b0
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi-va-trong-luc/vi-sao-co-mua
prompt.en: Slanted sunlight warms the ground more slowly than straight-on sunlight.
prompt.vi: Nắng chiếu xiên làm mặt đất ấm chậm hơn nắng chiếu thẳng.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung ngang 4:3: một cánh đồng cỏ lúc chiều muộn, Mặt Trời cam thấp sát chân trời bên trái, bóng của hai cái cây đổ dài sang phải. Không vệt sáng so sánh, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): low evening sun long shadows field illustration
image.alt.en: A field in low evening sunlight with long shadows
image.alt.vi: Cánh đồng dưới nắng chiều thấp, bóng cây đổ dài
answer: true
hint.en: Think about how the Sun feels at noon and in the evening.
hint.vi: Em nghĩ xem nắng buổi trưa và nắng buổi chiều cho cảm giác thế nào.
explanation_correct.en: Yes. Slanted light spreads out, so each patch of ground gets less warmth.
explanation_correct.vi: Đúng rồi. Nắng xiên trải rộng ra, nên mỗi vùng đất nhận ít hơi ấm hơn.
explanation_wrong.en: It is true. Slanted light spreads over more ground, so it warms more slowly.
explanation_wrong.vi: Câu này đúng. Nắng xiên trải trên nhiều đất hơn, nên làm ấm chậm hơn.
feedback_false.en: Slanted light really does warm more slowly. It spreads out.
feedback_false.vi: Nắng xiên thật sự làm ấm chậm hơn. Nó trải rộng ra.

### w2
id: 02cbd85f-301d-4783-a870-c511e76a4302
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: khi-hau-tren-trai-dat/thoi-tiet-va-khi-hau
prompt.en: What is climate?
prompt.vi: Khí hậu là gì?
image.brief: Dùng lại hình `read_p2`. Từ khoá tìm ảnh (EN): Amazon rainforest canopy aerial
image.alt.en: Sunlit rainforest treetops seen from a plane
image.alt.vi: Ngọn cây rừng mưa đầy nắng nhìn từ máy bay
hint.en: Think about how long scientists record the weather.
hint.vi: Em nghĩ xem các nhà khoa học ghi thời tiết trong bao lâu.
explanation_correct.en: Yes. Climate is the usual weather of a place over about thirty years.
explanation_correct.vi: Đúng rồi. Khí hậu là kiểu thời tiết quen thuộc của một nơi trong khoảng ba mươi năm.
explanation_wrong.en: The answer is the usual weather over many years. That is climate.
explanation_wrong.vi: Đáp án là kiểu thời tiết quen thuộc qua nhiều năm. Đó là khí hậu.
> Bốn lựa chọn giấy cắt "ô bầu trời" của bài 1 (ba hình dùng lại, một hình mới), khung dọc 4:5. Hình câu hỏi là ảnh đoạn hai (không phải lựa chọn); app ẩn.

#### option w2_usual
correct: true
label.en: The usual weather over many years
label.vi: Kiểu thời tiết quen thuộc qua nhiều năm
image.brief: Dùng lại hình `arrange_climate` ở bài `khi-hau-tren-trai-dat/thoi-tiet-va-khi-hau`. Từ khoá tìm ảnh (EN): huge grid of weather squares pattern illustration
image.alt.en: A huge grid of tiny sky squares in a pattern
image.alt.vi: Một lưới rất lớn các ô bầu trời li ti thành một kiểu lặp

#### option w2_now
correct: false
feedback.en: The weather right now is weather. Climate covers many years.
feedback.vi: Thời tiết lúc này là thời tiết. Khí hậu tính qua nhiều năm.
label.en: The weather right now
label.vi: Thời tiết ngay lúc này
image.brief: Dùng lại hình `arrange_today` ở bài `khi-hau-tren-trai-dat/thoi-tiet-va-khi-hau`. Từ khoá tìm ảnh (EN): one day weather square illustration
image.alt.en: One sky square, sunny then cloudy
image.alt.vi: Một ô bầu trời, nắng rồi có mây

#### option w2_storm
correct: false
feedback.en: One storm lasts hours or days. That is just weather.
feedback.vi: Một cơn giông kéo dài vài giờ hay vài ngày. Đó chỉ là thời tiết.
label.en: One big storm
label.vi: Một cơn giông lớn
image.brief: Dùng lại hình `q2_storm` ở bài `khi-hau-tren-trai-dat/thoi-tiet-va-khi-hau`. Từ khoá tìm ảnh (EN): storm cloud lightning illustration
image.alt.en: A dark storm cloud with a yellow lightning bolt
image.alt.vi: Một đám mây giông sẫm có tia sét vàng

#### option w2_tomorrow
correct: false
feedback.en: Tomorrow's weather is still weather, just one day ahead.
feedback.vi: Thời tiết ngày mai vẫn là thời tiết, chỉ là của ngày tiếp theo.
label.en: Tomorrow's weather
label.vi: Thời tiết ngày mai
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung dọc 4:5, nền kem: một ô bầu trời đơn nhạt như giấy can, bên trong là bóng mờ của một đám mây và Mặt Trời, như điều chưa tới. Cùng bộ "ô bầu trời" của bài 1. Không chữ, không số, không dấu hỏi. Từ khoá tìm ảnh (EN): faded weather square illustration
image.alt.en: A pale sky square, like a day not yet here
image.alt.vi: Một ô bầu trời mờ nhạt, như một ngày chưa tới

## Đọc

> Năm đoạn, hai trăm ba mươi mốt từ EN (đếm tay 03/12: bốn mươi lăm, bốn mươi mốt, năm mươi hai, bốn mươi sáu, bốn mươi bảy), mỗi câu tối đa mười bốn từ. Ký tự EN (bỏ `**`, đếm tay): khoảng 245 · 215 · 275 · 235 · 225, dài nhất đoạn ba khoảng hai trăm bảy mươi lăm. VI khoảng 250 · 215 · 265 · 255 · 205, dài nhất đoạn ba khoảng hai trăm sáu mươi lăm. Dưới mức 290 / 270. Máy đếm lại.
> Mạch: nhắc nắng thẳng, nắng xiên (Scientist #1 bài 4) → xích đạo: Mặt Trời trưa luôn cao → Trái Đất tròn nên nắng xiên dần theo vĩ độ; không phải vì xa gần Mặt Trời (bác ý sai) → ở cực: nắng trải rộng, đi qua nhiều không khí, băng phản chiếu → Mặt Trời nửa đêm, đêm địa cực.
> Dừng lại nghĩ sau đoạn bốn: Mặt Trời không lặn suốt mùa hè ở cực thì có nóng không; đoạn năm trả lời. Không chấm (D6).
> Từ in đậm: latitude (đoạn ba), absorb (đoạn bốn), midnight sun, polar night (đoạn năm). Không in đậm `equator`, `slant`, `reflect`, `atmosphere` (từ core bài khác).
> Hình: một ảnh thật (rừng mưa nhìn từ trên cao) và bốn hình giấy cắt (hai vệt nắng, quả cầu với tia nắng, nắng trên băng, hai khung mùa ở cực).

### read
id: 1afdf66f-dcb7-4785-a51f-11c471547750
type: read_passage
version: 1
stop.after: 4
stop.question.en: In summer, the Sun never sets at the poles. Will summer there be hot?
stop.question.vi: Mùa hè, Mặt Trời không lặn ở hai cực. Mùa hè ở đó có nóng không?

#### paragraph read_p1
text.en: As you learned, sunlight can hit the ground straight on, or at a slant. Straight-on light is packed into a small patch and warms it fast. Slanted light spreads over a bigger patch and warms it slowly. This idea explains Earth's hottest and coldest places.
text.vi: Như em đã học, nắng có thể chiếu thẳng xuống mặt đất, hay chiếu xiên. Nắng chiếu thẳng dồn vào một vùng nhỏ và làm vùng đó ấm nhanh. Nắng chiếu xiên trải ra một vùng rộng hơn và làm ấm chậm. Điều này giải thích những nơi nóng nhất và lạnh nhất Trái Đất.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung ngang 3:2 (khung đọc): hai khung cạnh nhau cùng một mặt đất cát nhạt nhìn nghiêng. Khung trái: một dải nắng vàng kem ngắn chiếu thẳng xuống, vệt sáng trên đất nhỏ và đậm. Khung phải: cùng bề rộng dải nắng nhưng chiếu xiên, vệt sáng dài, loe và nhạt. Theo Quy ước hình "Tia nắng" (`_topic.md`). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): direct and slanted sunlight patches illustration
image.alt.en: Straight light makes a small bright patch; slanted light spreads
image.alt.vi: Nắng thẳng tạo vệt nhỏ sáng; nắng xiên trải rộng ra

#### paragraph read_p2
text.en: Near the equator, the midday Sun is high in the sky all year. Its light hits the ground almost straight on. So every month is warm or hot. Rainforests in the Amazon, the Congo and Indonesia never have a cold season.
text.vi: Gần xích đạo, Mặt Trời buổi trưa ở cao trên trời quanh năm. Nắng chiếu xuống mặt đất gần như thẳng đứng. Vì vậy tháng nào cũng ấm hay nóng. Rừng mưa ở A-ma-dôn, Công-gô và In-đô-nê-xi-a không bao giờ có mùa lạnh.
image.brief: [ảnh] Tán rừng mưa nhiệt đới xanh dày nhìn từ trên cao (từ máy bay), trời nắng (Commons CC0, CC BY; hoặc NASA, USFS phạm vi công cộng). Ảnh đã chọn: tán rừng A-ma-dôn từ máy bay, cùng ảnh `q3_tropical` bài 3. Khác ảnh mây mù trên đồi rừng của bài 1 (`read_p3`). Không người, không đường, không nhà, không sông làm chủ thể, không chữ. Từ khoá tìm ảnh (EN): Amazon rainforest canopy aerial
image.alt.en: Sunlit rainforest treetops seen from a plane
image.alt.vi: Ngọn cây rừng mưa đầy nắng nhìn từ máy bay
> [CẦN KIỂM] Giữa hai chí tuyến, Mặt Trời đứng bóng hai lần mỗi năm; ở xích đạo, Mặt Trời buổi trưa không bao giờ thấp hơn khoảng sáu mươi sáu độ so với chân trời. Nguồn (chưa mở): NOAA, "Solar position"; NASA Earth Observatory, "Earth's energy budget". Rừng A-ma-dôn, lưu vực Công-gô, In-đô-nê-xi-a nằm quanh xích đạo.

#### paragraph read_p3
text.en: Earth is round, so sunlight reaches places near the poles at a low slant. A place's distance from the equator is called its **latitude**. The higher the latitude, the lower the Sun and the cooler the place. Distance from the Sun is not why. Every place is about equally far away.
text.vi: Trái Đất tròn, nên nắng tới những nơi gần hai cực ở góc rất xiên. Khoảng cách từ một nơi tới xích đạo gọi là vĩ độ. Vĩ độ càng cao, Mặt Trời càng thấp và nơi đó càng mát. Lý do không phải là xa hay gần Mặt Trời. Mọi nơi trên Trái Đất cách Mặt Trời gần như bằng nhau.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung ngang 3:2: quả cầu giấy cắt (bộ mảnh chung, không châu lục thật, có dải đới tượng trưng theo bộ màu đới `_topic.md`) ở bên phải; từ mép trái nhiều dải nắng vàng kem song song chiếu tới. Ở giữa quả cầu dải nắng chạm gần thẳng, vệt sáng nhỏ và đậm; gần hai cực dải nắng lướt xiên, vệt sáng dài và nhạt. Không vẽ Mặt Trời trong khung, không mũi tên, không chữ, không lưới kinh vĩ. Từ khoá tìm ảnh (EN): parallel sunbeams on round Earth latitude diagram
image.alt.en: Parallel sunbeams hitting a round Earth, straight and slanted
image.alt.vi: Những tia nắng song song chiếu vào Trái Đất tròn, thẳng và xiên
> [CẦN KIỂM] (1) Vĩ độ thật ra là góc tính từ xích đạo (không độ ở xích đạo, chín mươi độ ở cực); "distance from the equator" là cách nói đơn giản cho trẻ. (2) Bán kính Trái Đất khoảng sáu nghìn bốn trăm ki-lô-mét so với khoảng cách tới Mặt Trời khoảng một trăm năm mươi triệu ki-lô-mét, nên chỗ chênh khoảng cách giữa các vùng không đáng kể. Nguồn (chưa mở): NOAA, "Latitude and longitude"; NASA Space Place, "What causes the seasons?".

#### paragraph read_p4
text.en: At the poles, slanted light spreads over a huge patch of ground. It also passes through much more air, which soaks up some of its energy. Then white snow and ice reflect most of it away. Dark land and sea **absorb** more sunlight, so they warm up faster.
text.vi: Ở hai cực, nắng xiên trải ra trên một vùng đất rất rộng. Nắng còn phải đi qua nhiều không khí hơn, và không khí giữ lại bớt năng lượng của nó. Rồi tuyết và băng trắng phản chiếu phần lớn nắng đi. Đất và biển sẫm màu hấp thụ nhiều nắng hơn, nên ấm lên nhanh hơn.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung ngang 3:2: mặt băng trắng xanh ở vùng cực nhìn nghiêng, bầu trời xanh nhạt dày; vài dải nắng vàng kem dài, mảnh chiếu xiên từ mép trái xuống mặt băng thành vệt sáng dài nhạt; từ vệt sáng, các dải mờ hơn bật ngược lên trời (bản mờ, không mũi tên). Mép phải có một mảng biển xanh thẫm không bị phản chiếu. Không chữ. Từ khoá tìm ảnh (EN): slanted sunlight reflecting off polar ice illustration
image.alt.en: Low sunbeams spreading over ice and bouncing off
image.alt.vi: Những tia nắng thấp trải trên băng rồi bật ngược lên
> [CẦN KIỂM] (1) Nắng xiên đi qua quãng khí quyển dài hơn nên bị hấp thụ và tán xạ nhiều hơn. (2) Tuyết mới phản chiếu khoảng tám mươi tới chín mươi phần trăm ánh nắng; biển và đất sẫm phản chiếu ít hơn nhiều. Nguồn (chưa mở): NASA Earth Observatory, "Albedo"; National Snow and Ice Data Center, "Snow and climate", https://nsidc.org/learn/parts-cryosphere/snow.

#### think read_think_hot
label.en: Yes, as hot as the equator
label.vi: Có, nóng như ở xích đạo
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung tròn trên nền giấy điệp: vùng băng cực tan hết thành đất xanh cỏ, Mặt Trời cao chói chang giữa trời. Hai lựa chọn cùng khung, cùng đường chân trời. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): polar land under high hot sun illustration
image.alt.en: Green polar land under a high, blazing Sun
image.alt.vi: Vùng cực xanh cỏ dưới Mặt Trời cao chói chang

#### think read_think_cool
label.en: No, it stays cool
label.vi: Không, vẫn mát lạnh
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn: vùng băng trắng, Mặt Trời thấp sát chân trời, trời xanh nhạt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): low sun over polar ice illustration
image.alt.en: White ice with the Sun just above the horizon
image.alt.vi: Băng trắng, Mặt Trời sát chân trời
> Hai hình là kết quả, không chấm; đoạn năm trả lời. Câu hỏi hai câu, chín và năm từ; lựa chọn dài nhất sáu từ.

#### paragraph read_p5
text.en: In summer, the Sun never sets at the poles. This is the **midnight sun**. But the Sun stays low, so summer is still cool. In winter, the Sun does not rise for months. This long darkness is the **polar night**, and it is bitterly cold.
text.vi: Mùa hè, Mặt Trời không lặn ở hai cực. Đó là Mặt Trời nửa đêm. Nhưng Mặt Trời vẫn ở thấp, nên mùa hè vẫn mát. Mùa đông, Mặt Trời không mọc suốt nhiều tháng. Bóng tối dài ấy là đêm địa cực, và trời lạnh buốt.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung ngang 3:2, chuỗi hai khung cùng cảnh băng cực (luật khung 8), đặt cạnh nhau: khung trái mùa hè, trời xanh nhạt, Mặt Trời thấp với bốn năm bản mờ đi một vòng ngang sát chân trời; khung phải mùa đông, trời chàm tối có sao, không Mặt Trời. Cùng đường băng, cùng góc nhìn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): polar summer midnight sun and polar night illustration
image.alt.en: The same icy land in summer sun and winter dark
image.alt.vi: Cùng một vùng băng dưới nắng mùa hè và bóng tối mùa đông
fact.en: At the South Pole, the Sun rises just once a year and sets once!
fact.vi: Ở điểm cực Nam, mỗi năm Mặt Trời chỉ mọc một lần và lặn một lần!
> [CẦN KIỂM] (1) Ở hai cực, Mặt Trời không lặn khoảng sáu tháng mùa hè và không mọc khoảng sáu tháng mùa đông; ở vòng cực, chỉ vài ngày tới vài tuần. "Months" là đúng cho vùng gần cực. (2) Ở điểm cực Nam, Mặt Trời mọc khoảng ngày xuân phân (tháng Chín) và lặn khoảng ngày thu phân (tháng Ba). Nguồn (chưa mở): NOAA, "Polar day and night"; Australian Antarctic Division, "Sunlight at the South Pole". `fact` không trùng `fact` thẻ thưởng.

### new_words
id: 21684bdf-9a80-4225-8974-647641ff278d
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: latitude, absorb, midnight_sun, polar_night

## Chơi

> Xếp hàng `arrange_board` / `row` (khớp `thinking_tool: causal_chain`): hành trình một tia nắng tới vùng cực (ý chính hai, ba). Ô một đặt sẵn (nắng tới ở góc rất xiên), bé đặt bốn thẻ: đi qua nhiều không khí → trải trên vùng rộng → băng trắng phản chiếu → mặt đất vẫn lạnh cóng. Chế độ `check_all`. Không nhãn mũi tên: bậc 1 (`_topic.md` Lộ trình).
> Năm thẻ giấy cắt cùng mặt cắt vùng cực (một kiểu hình, vuông một trên một): Mặt Trời thấp ở mép trái, dải trời, mặt băng; mỗi thẻ chỉ tô sáng chặng của tia nắng. Thứ tự theo đường đi của ánh sáng: trên trời trước, chạm đất sau, bật lại sau khi chạm.

### arrange
id: 7e241afa-8b67-40fc-92c0-6cc4368bc441
type: arrange_board
version: 1
layout: row
prompt.en: Follow a sunbeam to the North Pole. Put the steps in order.
prompt.vi: Em theo một tia nắng tới Bắc Cực. Xếp các bước theo thứ tự nhé.
fixed: arrange_s1
messages.start.en: The sunbeam arrives at a low slant. What happens next?
messages.start.vi: Tia nắng tới ở góc rất xiên. Tiếp theo điều gì xảy ra?
messages.done.en: Yes! Slanted, spread-out light warms the pole very little.
messages.done.vi: Đúng rồi! Nắng xiên và trải rộng làm vùng cực ấm lên rất ít.

#### slot arrange_s1
answer: arrange_slant

#### slot arrange_s2
answer: arrange_air

#### slot arrange_s3
answer: arrange_spread

#### slot arrange_s4
answer: arrange_reflect

#### slot arrange_s5
answer: arrange_cold

#### card arrange_slant
label.en: Sunlight arrives at a low slant
label.vi: Nắng tới ở góc rất xiên
image.brief: [hình vẽ] Giấy cắt style E (SK-105), thẻ vuông nền giấy kem: mặt cắt vùng cực (dải trời xanh nhạt, mặt băng trắng xanh), Mặt Trời cam sát mép trái, một dải nắng vàng kem dài, mảnh đi vào khung. Năm thẻ cùng mặt cắt, cùng Mặt Trời. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): low sun long thin sunbeam illustration
image.alt.en: A low Sun sending a long, thin sunbeam
image.alt.vi: Mặt Trời thấp chiếu một tia nắng dài, mảnh

#### card arrange_air
label.en: It passes through lots of air
label.vi: Nắng đi qua rất nhiều không khí
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng mặt cắt: dải nắng đi xuyên qua dải trời dày, đầu dải nhạt dần, chưa chạm băng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): sunbeam crossing thick sky layer illustration
image.alt.en: The sunbeam crossing a thick layer of sky
image.alt.vi: Tia nắng đi qua một lớp trời dày
feedback.en: The light is still up in the sky here.
feedback.vi: Ở đây, ánh sáng vẫn còn ở trên trời.

#### card arrange_spread
label.en: It spreads over a big patch
label.vi: Nắng trải ra trên một vùng rộng
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng mặt cắt: dải nắng chạm mặt băng thành một vệt sáng dài, nhạt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): long pale light patch on ice illustration
image.alt.en: A long, pale patch of light on ice
image.alt.vi: Một vệt sáng dài, nhạt trên mặt băng
feedback.en: Here the light has just reached the ground.
feedback.vi: Ở đây, ánh sáng vừa chạm tới mặt đất.

#### card arrange_reflect
label.en: White ice reflects most of it
label.vi: Băng trắng phản chiếu phần lớn nắng
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng mặt cắt: từ vệt sáng trên băng, vài dải nắng mờ hơn bật ngược lên trời (hai bản mờ, không mũi tên). Không chữ. Từ khoá tìm ảnh (EN): light bouncing off white ice illustration
image.alt.en: Light bouncing back up off shiny white ice
image.alt.vi: Ánh sáng bật ngược lên từ mặt băng trắng bóng
feedback.en: Light must land on the ice before it can bounce off.
feedback.vi: Ánh sáng phải chạm băng rồi mới bật ngược lên được.

#### card arrange_cold
label.en: The ground stays freezing cold
label.vi: Mặt đất vẫn lạnh cóng
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng mặt cắt: mặt băng phủ sương giá trắng, vài khe nứt xanh nhạt, trời xanh nhạt, Mặt Trời vẫn sát mép trái, không có dải nắng nổi bật. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): frosty polar ice illustration
image.alt.en: Frosty ice under a pale sky
image.alt.vi: Mặt băng phủ sương giá dưới trời nhạt
feedback.en: This is the result of all the other steps.
feedback.vi: Đây là kết quả của tất cả các bước còn lại.
> `feedback` nói chặng của tia nắng, không nói ô số mấy. `prompt` mười hai từ (hai câu), `start` mười từ (hai câu), `done` chín từ; `feedback` dài nhất mười một từ.
> [CẦN KIỂM] Thứ tự là cách kể đơn giản cho trẻ: hấp thụ trong khí quyển, trải rộng, phản chiếu xảy ra gần như cùng lúc theo đường đi của ánh sáng. Nguồn (chưa mở): NASA Earth Observatory, "Climate and Earth's Energy Budget".

## Quiz

> Hình tư duy: causal_chain (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `single_choice` bốn lựa chọn (q1, q5), `fill_blank_bank` (q2, câu Từ mới), `multi_choice` (q3, hai đáp án đúng), `true_false` (q4; q6 lời Na). Một câu misconception: q6 `equator_closer_to_sun`.
> Dãy format sc, fbb, mc, tf, sc, tf (`_topic.md`); khác bài 1 và bài 3.
> Kiểu hình: q1, q6 ảnh thật; q2, q3, q4, q5 giấy cắt.

### q1
id: fd5a9d46-3179-402b-b928-aaf8f24184f0
format: single_choice
version: 1
dok: 1
prompt.en: Where is the midday Sun high in the sky all year?
prompt.vi: Ở đâu Mặt Trời buổi trưa ở cao trên trời quanh năm?
image.brief: Dùng lại hình `arrange_cold`.
image.alt.en: Frosty ice under a pale sky
image.alt.vi: Mặt băng phủ sương giá dưới trời nhạt
hint.en: Think about where it is warm in every month.
hint.vi: Em nghĩ xem ở đâu tháng nào cũng ấm.
explanation_correct.en: Yes. Near the equator, sunlight comes almost straight down all year.
explanation_correct.vi: Đúng rồi. Gần xích đạo, nắng chiếu xuống gần như thẳng đứng quanh năm.
explanation_wrong.en: The answer is near the equator. The midday Sun is high there all year.
explanation_wrong.vi: Đáp án là gần xích đạo. Ở đó Mặt Trời buổi trưa ở cao quanh năm.
> Bốn lựa chọn ảnh thật cùng khung dọc 4:5, đều là cảnh tự nhiên ngoài trời có nắng. Hình câu hỏi là thẻ Chơi (không là lựa chọn câu nào); app ẩn.

#### option q1_equator
correct: true
label.en: Near the equator
label.vi: Gần xích đạo
image.brief: [ảnh] Cây rừng mưa nhiệt đới chụp từ dưới lên, tán lá xanh dày trên đầu, trời sáng (Commons CC0, CC BY); khác ảnh rừng nhìn từ trên cao của đoạn hai. Ảnh đã chọn: rừng Daintree nhìn từ dưới lên, không thấy rõ tia nắng nên alt không nói tia nắng. Không người, không chữ. Từ khoá tìm ảnh (EN): looking up rainforest canopy
image.alt.en: Looking up at tall rainforest trees
image.alt.vi: Nhìn lên những cây cao trong rừng mưa

#### option q1_northpole
correct: false
feedback.en: At the North Pole, the Sun is always low, even in summer.
feedback.vi: Ở Bắc Cực, Mặt Trời luôn ở thấp, kể cả mùa hè.
label.en: At the North Pole
label.vi: Ở Bắc Cực
image.brief: [ảnh] Biển băng Bắc Cực trôi nổi, mảng băng trắng xen nước xanh thẫm, trời nhạt (NOAA hay NASA, phạm vi công cộng). Không người, không tàu, không gấu làm chủ thể, không chữ. Từ khoá tìm ảnh (EN): Arctic sea ice floes NOAA
image.alt.en: Floating sea ice under a pale sky
image.alt.vi: Biển băng trôi dưới bầu trời nhạt

#### option q1_southpole
correct: false
feedback.en: The South Pole has a low Sun, or no Sun at all for months.
feedback.vi: Ở Nam Cực, Mặt Trời ở thấp, hoặc không có Mặt Trời suốt nhiều tháng.
label.en: At the South Pole
label.vi: Ở Nam Cực
image.brief: [ảnh] Vách băng cao của châu Nam Cực sát biển, trời xanh (NASA, NOAA phạm vi công cộng; hoặc Commons CC0, CC BY). Khác ảnh thẻ thưởng bài 1 (mặt băng phẳng của cao nguyên). Không người, không tàu, không chữ. Từ khoá tìm ảnh (EN): Antarctic ice cliffs sea
image.alt.en: Tall ice cliffs at the edge of Antarctica
image.alt.vi: Vách băng cao ở rìa châu Nam Cực

#### option q1_seasons
correct: false
feedback.en: There, the midday Sun is high in summer but low in winter.
feedback.vi: Ở đó, Mặt Trời buổi trưa ở cao vào mùa hè nhưng thấp vào mùa đông.
label.en: Where there are four seasons
label.vi: Ở nơi có bốn mùa
image.brief: [ảnh] Một khu rừng lá rụng mùa thu, lá cam vàng, trời xanh (Commons CC0, CC BY). Không người, không đường, không chữ. Từ khoá tìm ảnh (EN): autumn forest orange leaves blue sky
image.alt.en: A forest with orange autumn leaves
image.alt.vi: Khu rừng lá cam mùa thu

### q2
id: ac2b2399-3ed5-4516-8453-0dd13789de3b
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p3`.
image.alt.en: Parallel sunbeams hitting a round Earth, straight and slanted
image.alt.vi: Những tia nắng song song chiếu vào Trái Đất tròn, thẳng và xiên
sentence.en: Places far from the equator have a high {1} and a low Sun.
sentence.vi: Những nơi xa xích đạo có {1} cao và Mặt Trời thấp.
answers: q2_latitude
hint.en: Think about what grows as you travel from the equator towards a pole.
hint.vi: Em nghĩ xem điều gì tăng dần khi em đi từ xích đạo về phía một cực.
explanation_correct.en: Yes. A high latitude means far from the equator, where the Sun stays low.
explanation_correct.vi: Đúng rồi. Vĩ độ cao nghĩa là xa xích đạo, nơi Mặt Trời luôn thấp.
explanation_wrong.en: The word is latitude. It tells how far a place is from the equator.
explanation_wrong.vi: Từ cần điền là vĩ độ. Nó cho biết một nơi cách xích đạo bao xa.
> Câu Từ mới (SK-047), DOK 2: ô trống là từ core `latitude`; bé áp đoạn ba vào một câu mới. Câu không chứa gốc từ. Bốn thẻ là danh từ số ít, cùng giấy cắt khung thẻ từ 4:3. Hình câu hỏi là hình đoạn ba; app ẩn.

#### bank q2_latitude
label.en: latitude
label.vi: vĩ độ
image.brief: [hình vẽ] Giấy cắt style E (SK-105), thẻ từ khung ngang 4:3, nền kem: quả cầu giấy cắt (bộ mảnh chung) với vài vòng giấy kem mảnh nằm ngang song song quanh quả cầu, một vòng gần cực đậm hơn. Bốn thẻ cùng nền. Không chữ, không số. Từ khoá tìm ảnh (EN): globe with latitude rings illustration
image.alt.en: A globe with rings running across it
image.alt.vi: Quả cầu có những vòng chạy ngang

#### bank q2_temperature
label.en: temperature
label.vi: nhiệt độ
feedback.en: Places far from the equator have a low temperature, not a high one.
feedback.vi: Những nơi xa xích đạo có nhiệt độ thấp, chứ không cao.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng nền: một nhiệt kế giấy cắt đứng, cột đỏ son lên tới nửa chừng, không vạch số. Không chữ, không số. Từ khoá tìm ảnh (EN): thermometer illustration no numbers
image.alt.en: A thermometer with its red line halfway up
image.alt.vi: Một nhiệt kế có cột đỏ lên tới nửa chừng

#### bank q2_season
label.en: season
label.vi: mùa
feedback.en: Every place has seasons. This word does not tell distance from the equator.
feedback.vi: Nơi nào cũng có mùa. Từ này không nói khoảng cách tới xích đạo.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng nền: một cái cây chia bốn phần tán: hoa hồng nhạt, lá xanh, lá cam, cành trơ phủ tuyết. Không chữ. Từ khoá tìm ảnh (EN): tree in four seasons illustration
image.alt.en: One tree showing all four seasons
image.alt.vi: Một cái cây mang cả bốn mùa

#### bank q2_noon
label.en: noon
label.vi: buổi trưa
feedback.en: Noon is a time of day, not a distance from the equator.
feedback.vi: Buổi trưa là một lúc trong ngày, không phải khoảng cách tới xích đạo.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng nền: Mặt Trời vàng hoè ngay đỉnh đầu một cái cây nhỏ, bóng cây ngắn tròn dưới gốc. Không chữ. Từ khoá tìm ảnh (EN): sun overhead short shadow illustration
image.alt.en: The Sun right above a tree with a short shadow
image.alt.vi: Mặt Trời ngay trên đỉnh cây, bóng cây ngắn

### q3
id: ca884bbd-a425-40a6-af37-a1ed73440072
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these help keep the poles cold?
prompt.vi: Những điều nào giúp hai cực luôn lạnh?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Low sunbeams spreading over ice and bouncing off
image.alt.vi: Những tia nắng thấp trải trên băng rồi bật ngược lên
hint.en: Think about what happens to sunlight on its way to the ice.
hint.vi: Em nghĩ xem điều gì xảy ra với nắng trên đường tới mặt băng.
explanation_correct.en: Yes. Low, slanted light is weak, and bright snow sends much of it away.
explanation_correct.vi: Đúng rồi. Nắng thấp và xiên thì yếu, còn tuyết sáng phản chiếu phần lớn nắng đi.
explanation_wrong.en: A low Sun, and shiny snow and ice, keep the poles cold.
explanation_wrong.vi: Mặt Trời thấp, cùng tuyết và băng sáng bóng, giữ cho hai cực luôn lạnh.
> DOK 2: áp đoạn bốn, năm vào bốn điều; bé phải bỏ hai ý nghe hợp lý nhưng sai (cực không có nắng mùa hè; gió lạnh từ vũ trụ). `multi_choice` hai đáp án đúng (`_topic.md`: bài 2 hai, bài 3 ba, bài 4 một). Hai đáp án đúng khác hẳn bố cục: một cảnh rộng có Mặt Trời thấp, một cận cảnh mặt tuyết. Bốn lựa chọn giấy cắt khung dọc 4:5. Hình câu hỏi app ẩn.

#### option q3_low
correct: true
label.en: The Sun stays low in the sky
label.vi: Mặt Trời luôn ở thấp trên trời
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung dọc 4:5: cảnh rộng vùng băng cực, Mặt Trời cam nằm sát chân trời, trời xanh nhạt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): low sun over icy horizon illustration
image.alt.en: A low Sun just above the icy horizon
image.alt.vi: Mặt Trời thấp ngay trên chân trời băng giá

#### option q3_snow
correct: true
label.en: Snow and ice reflect sunlight
label.vi: Tuyết và băng phản chiếu nắng
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung dọc 4:5: cận cảnh mặt tuyết trắng sáng với nhiều đốm sáng lấp lánh, không thấy Mặt Trời. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): sparkling snow close-up illustration
image.alt.en: Close-up of bright, sparkling white snow
image.alt.vi: Cận cảnh tuyết trắng sáng lấp lánh

#### option q3_nosun
correct: false
feedback.en: In summer, the poles get sunlight all day and all night.
feedback.vi: Mùa hè, hai cực có nắng suốt ngày đêm.
label.en: There is no sunlight there in summer
label.vi: Mùa hè ở đó không có nắng
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung dọc 4:5: vùng băng dưới trời chàm tối có sao, không Mặt Trời. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): icy land dark night sky illustration
image.alt.en: Icy land under a dark night sky
image.alt.vi: Vùng băng dưới bầu trời đêm tối

#### option q3_space
correct: false
feedback.en: Wind is moving air on Earth. Space has no air to blow.
feedback.vi: Gió là không khí chuyển động trên Trái Đất. Vũ trụ không có không khí để thổi.
label.en: Cold wind blows in from space
label.vi: Gió lạnh thổi từ vũ trụ vào
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung dọc 4:5: vài dải gió trắng thuôn đi từ bầu trời sao phía trên xuống vùng băng (bản mờ, không mũi tên). Không chữ. Từ khoá tìm ảnh (EN): wind ribbons from starry sky illustration
image.alt.en: Ribbons of wind coming down from a starry sky
image.alt.vi: Những dải gió đi xuống từ bầu trời đầy sao

### q4
id: 4c31d713-2ba5-4900-90d5-ec04ce292a46
format: true_false
version: 1
dok: 2
prompt.en: Places at a higher latitude usually have cooler climates.
prompt.vi: Những nơi có vĩ độ cao hơn thường có khí hậu mát hơn.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: Parallel sunbeams hitting a round Earth, straight and slanted
image.alt.vi: Những tia nắng song song chiếu vào Trái Đất tròn, thẳng và xiên
answer: true
hint.en: Think about how high the midday Sun gets far from the equator.
hint.vi: Em nghĩ xem ở xa xích đạo, Mặt Trời buổi trưa lên cao tới đâu.
explanation_correct.en: Yes. At higher latitudes, sunlight is more slanted, so places are cooler.
explanation_correct.vi: Đúng rồi. Ở vĩ độ cao hơn, nắng xiên hơn, nên những nơi đó mát hơn.
explanation_wrong.en: It is true. Higher latitudes get more slanted sunlight, so they are usually cooler.
explanation_wrong.vi: Câu này đúng. Vĩ độ cao hơn nhận nắng xiên hơn, nên thường mát hơn.
feedback_false.en: Higher latitudes really are cooler. Their sunlight is more slanted.
feedback_false.vi: Vĩ độ cao thật sự mát hơn. Nắng ở đó xiên hơn.
> DOK 2: áp từ `latitude` vào khí hậu (đoạn ba). "Usually" vì núi, biển làm lệch (bài 3). Hình câu hỏi hiện (câu `true_false`); `read_p3` ở câu q2 là hình ẩn, nên trong lượt hiện một lần.

### q5
id: 95722c46-10a4-4fc4-922e-e30268a1e9d7
format: single_choice
version: 1
dok: 3
prompt.en: Imagine all the polar ice was covered in dark soil. What would most likely happen?
prompt.vi: Hãy tưởng tượng toàn bộ băng ở hai cực bị phủ đất sẫm màu. Điều gì nhiều khả năng sẽ xảy ra?
image.brief: Dùng lại hình `arrange_reflect`.
image.alt.en: Light bouncing back up off shiny white ice
image.alt.vi: Ánh sáng bật ngược lên từ mặt băng trắng bóng
hint.en: Think about what dark things do with sunlight.
hint.vi: Em nghĩ xem vật sẫm màu làm gì với nắng.
explanation_correct.en: Yes. Dark ground absorbs more sunlight. The poles would still be cold, because the light is slanted.
explanation_correct.vi: Đúng rồi. Đất sẫm hấp thụ nhiều nắng hơn. Hai cực vẫn lạnh, vì nắng chiếu xiên.
explanation_wrong.en: Dark soil absorbs more sunlight than ice, so the poles would warm a little.
explanation_wrong.vi: Đất sẫm hấp thụ nhiều nắng hơn băng, nên hai cực sẽ ấm lên một chút.
> DOK 3 "điều gì sẽ xảy ra nếu": bé nối đoạn bốn (băng phản chiếu, vật sẫm hấp thụ) với đoạn ba, năm (nắng vẫn xiên). Câu hỏi hai câu, chín và năm từ. Bốn lựa chọn giấy cắt khung dọc 4:5, cùng cảnh vùng cực, chỉ khác mặt đất và Mặt Trời. Hình câu hỏi là thẻ Chơi; app ẩn.
> [CẦN KIỂM] Đất trống phản chiếu khoảng mười tới hai mươi lăm phần trăm ánh nắng, tuyết mới khoảng tám mươi tới chín mươi phần trăm; mặt sẫm hơn thì hấp thụ nhiều hơn và ấm lên. Câu hỏi là tình huống tưởng tượng, không nói băng đang tan (Scientist #9). Nguồn (chưa mở): NASA Earth Observatory, "Albedo"; NSIDC, "Snow and climate".

#### option q5_warmer
correct: true
label.en: The poles would warm up a little
label.vi: Hai cực sẽ ấm lên một chút
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung dọc 4:5: vùng cực phủ đất nâu sẫm thay cho băng, vài vũng nước nhỏ, Mặt Trời vẫn thấp sát chân trời. Bốn lựa chọn cùng đường chân trời. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dark ground puddles low sun illustration
image.alt.en: Dark ground with small puddles under a low Sun
image.alt.vi: Đất sẫm có vài vũng nước dưới Mặt Trời thấp

#### option q5_colder
correct: false
feedback.en: Dark ground absorbs more sunlight, so it would not get colder.
feedback.vi: Đất sẫm hấp thụ nhiều nắng hơn, nên không thể lạnh hơn.
label.en: The poles would get even colder
label.vi: Hai cực sẽ còn lạnh hơn nữa
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung: băng trắng dày chất cao hơn, tuyết phủ kín, Mặt Trời thấp. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): thick piled ice illustration
image.alt.en: Thick ice piled even higher
image.alt.vi: Băng dày chất cao hơn nữa

#### option q5_same
correct: false
feedback.en: Dark ground and white ice treat sunlight very differently.
feedback.vi: Đất sẫm và băng trắng đối xử với nắng rất khác nhau.
label.en: Nothing would change
label.vi: Không có gì thay đổi
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung: mặt băng trắng như bình thường, Mặt Trời thấp. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): white polar ice low sun illustration
image.alt.en: White ice, just as it is now
image.alt.vi: Băng trắng, y như bây giờ

#### option q5_highsun
correct: false
feedback.en: The colour of the ground cannot change how high the Sun climbs.
feedback.vi: Màu của mặt đất không làm Mặt Trời lên cao hơn được.
label.en: The Sun would rise higher there
label.vi: Mặt Trời sẽ lên cao hơn ở đó
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung: mặt đất nâu sẫm, Mặt Trời vàng ở cao giữa trời. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dark ground sun high overhead illustration
image.alt.en: Dark ground with the Sun high overhead
image.alt.vi: Đất sẫm, Mặt Trời ở cao trên đầu

### q6
id: 3e6b3ff6-fe76-4cd4-86e3-a4a743699dd4
format: true_false
version: 1
dok: 3
misconception: equator_closer_to_sun
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: The equator is hot because it is closer to the Sun.
statement.vi: Xích đạo nóng vì nó ở gần Mặt Trời hơn.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Trái Đất tròn chụp từ vũ trụ, nửa được chiếu sáng, thấy châu Phi hay châu Mỹ và biển (NASA, phạm vi công cộng, ví dụ ảnh "Blue Marble" phía châu Phi hay châu Mỹ); **không thấy Đông Nam Á, Biển Đông**, kể cả ở mép ảnh. Không chữ, không khung, không vệ tinh. Từ khoá tìm ảnh (EN): Earth from space NASA Africa Blue Marble
image.alt.en: Earth seen from space, round and sunlit
image.alt.vi: Trái Đất nhìn từ vũ trụ, tròn và được nắng chiếu
hint.en: Think about how far away the Sun is, compared with Earth's size.
hint.vi: Em nghĩ xem Mặt Trời xa tới đâu, so với cỡ của Trái Đất.
explanation_correct.en: All of Earth is about the same distance from the Sun. The equator is hot because sunlight hits it directly.
explanation_correct.vi: Mọi nơi trên Trái Đất cách Mặt Trời gần như bằng nhau. Xích đạo nóng vì nắng chiếu thẳng xuống đó.
explanation_wrong.en: It is false. Straight-on sunlight, not distance, makes the equator hot.
explanation_wrong.vi: Câu này sai. Nắng chiếu thẳng, chứ không phải khoảng cách, làm xích đạo nóng.
feedback_true.en: The Sun is so far away that every place is about equally close.
feedback_true.vi: Mặt Trời ở xa tới mức mọi nơi đều gần nó như nhau.
> DOK 3: bắt lỗi lời Na (ý sai `equator_closer_to_sun`). Đoạn ba đã nói ngắn; câu này cần bé lấy lý do từ đoạn một, hai. `explanation_correct` đứng một mình (thẻ ôn), hai câu mười một và mười từ.
> Ảnh Trái Đất từ vũ trụ: designer kiểm cả ảnh (kể cả mép, mây che) không thấy Đông Nam Á, Biển Đông (luật cứng bản đồ). Không có thì vẽ quả cầu giấy cắt theo bộ mảnh chung và đổi cả câu thành một kiểu hình (câu `true_false` chỉ có một hình, nên đổi được).

## Câu hỏi mở

> Câu "Vì sao…" (DOK 3), nối ý chính hai (nắng xiên) với ý chính ba (trải rộng, phản chiếu) và đoạn năm (Mặt Trời nửa đêm). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: cf10e575-ed51-449f-8a7f-d8074d8b4fcb
type: open_response
version: 1
dok: 3
prompt.en: Why is it still cool at the poles in summer, when the Sun never sets?
prompt.vi: Vì sao mùa hè ở hai cực vẫn mát, dù Mặt Trời không lặn?
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung ngang 5:2: vùng băng cực mùa hè, Mặt Trời thấp với năm sáu bản mờ đi một vòng ngang sát chân trời, trời xanh nhạt. Không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): midnight sun circling low over ice illustration
image.alt.en: A low Sun circling just above icy land
image.alt.vi: Mặt Trời thấp đi vòng ngay trên vùng băng
hints.1.en: Think about how high the Sun gets in the sky there.
hints.1.vi: Em nghĩ xem ở đó Mặt Trời lên cao tới đâu trên trời.
hints.2.en: Think about what white snow and ice do to sunlight.
hints.2.vi: Em nghĩ xem tuyết và băng trắng làm gì với nắng.
sample.en: The Sun stays low, so its light arrives at a slant and spreads out. It also passes through lots of air. White ice reflects much of it away.
sample.vi: Mặt Trời luôn ở thấp, nên nắng tới ở góc xiên và trải rộng ra. Nắng còn đi qua rất nhiều không khí. Băng trắng phản chiếu phần lớn nắng đi.

#### point open_low
text.en: Low Sun, slanted light
text.vi: Mặt Trời thấp, nắng xiên

#### point open_spread
text.en: Light spreads over big patches
text.vi: Nắng trải trên vùng rộng

#### point open_bounce
text.en: Bright ice bounces light away
text.vi: Băng sáng hắt nắng đi
> Câu hỏi mười lăm từ (mức trần); câu mẫu hai mươi chín từ (giới hạn bốn mươi). Ý chấm bốn, năm, năm từ; không trùng chữ gợi ý.

## Từ vựng

> Bốn từ core (latitude, absorb, midnight sun, polar night; Scientist bốn tới năm), cả bốn in đậm một lần ở phần Đọc. Không lặp từ core bài khác (`equator`, `slant`, `reflect`, `atmosphere`, `temperature`).

### latitude
id: b05bd9fd-7bb9-4f67-a138-2d764055af27
tier: core
term.en: latitude
term.vi: vĩ độ
example.en: Places with a high latitude have long, cold winters.
example.vi: Những nơi có vĩ độ cao có mùa đông dài và lạnh.
image.brief: Dùng lại hình `q2_latitude`.
image.alt.en: A globe with rings running across it
image.alt.vi: Quả cầu có những vòng chạy ngang

### absorb
id: 2b59386a-25a2-48a7-8089-d111bea15b8d
tier: core
term.en: absorb
term.vi: hấp thụ
example.en: Dark rocks absorb sunlight and feel warm to touch.
example.vi: Đá sẫm màu hấp thụ nắng và sờ vào thấy ấm.
image.brief: [ảnh] Đá đen (đá ba-dan, đá núi lửa) dưới nắng gắt, chụp gần vừa (USGS, NPS phạm vi công cộng; hoặc Commons CC0, CC BY), khung ngang 4:3; không người, không tay, không chữ. Ảnh đã chọn: vách cột đá ba-dan Devils Postpile dưới nắng (vách đá, không phải bãi đá). Từ khoá tìm ảnh (EN): basalt columns sunshine
image.alt.en: Dark basalt columns in bright sunshine
image.alt.vi: Những cột đá ba-dan sẫm màu dưới nắng gắt

### midnight_sun
id: 9d0c6c9d-5a7d-49a9-a5d9-5e461016a113
tier: core
term.en: midnight sun
term.vi: Mặt Trời nửa đêm
example.en: In the Arctic summer, you can see the midnight sun.
example.vi: Vào mùa hè ở Bắc Cực, em có thể thấy Mặt Trời nửa đêm.
image.brief: [ảnh] Mặt Trời thấp, ánh vàng cam trên mặt biển hay vùng núi tuyết Bắc Cực lúc nửa đêm mùa hè (Commons CC0, CC BY; hoặc NOAA phạm vi công cộng), khung ngang 4:3; không người, không thuyền, không nhà, không chữ. Từ khoá tìm ảnh (EN): midnight sun Arctic sea horizon
image.alt.en: The Sun glowing low over an Arctic sea
image.alt.vi: Mặt Trời toả sáng thấp trên biển Bắc Cực

### polar_night
id: 6f51e164-fc4e-4881-9799-77c6d10b90e4
tier: core
term.en: polar night
term.vi: đêm địa cực
example.en: During the polar night, stars can shine at noon.
example.vi: Trong đêm địa cực, sao có thể sáng cả lúc giữa trưa.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: The same icy land in summer sun and winter dark
image.alt.vi: Cùng một vùng băng dưới nắng mùa hè và bóng tối mùa đông
> [CẦN KIỂM] Ở vùng sâu trong đêm địa cực (gần cực), trời tối đủ để thấy sao cả lúc giữa trưa; gần vòng cực, giữa trưa vẫn có ánh hoàng hôn. Nguồn (chưa mở): NOAA, "Polar night". Nếu người duyệt thấy chưa chắc, đổi câu ví dụ thành "The polar night lasts for months at the poles."

## Thưởng

### amazon_rainforest
id: 887aeedc-58d4-4028-89b6-8eecf450fecd
set: climates
rarity: common
name.en: The Amazon rainforest
name.vi: Rừng mưa A-ma-dôn
tag.en: Hot and wet all year
tag.vi: Nóng và mưa nhiều quanh năm
fact.en: The Amazon's trees give off so much water that they help make their own rain!
fact.vi: Cây ở A-ma-dôn toả ra nhiều hơi nước tới mức góp phần tạo mưa cho chính khu rừng!
image.brief: [ảnh] Một khúc sông uốn lượn giữa rừng A-ma-dôn xanh dày, chụp từ máy bay, có mây trắng (Commons CC0, CC BY; hoặc NASA phạm vi công cộng; **không** CC BY-SA), cắt vuông; khác ảnh tán rừng nắng của đoạn hai và ảnh tia nắng qua lá của câu q1. Không người, không thuyền, không nhà, không chữ. Từ khoá tìm ảnh (EN): Amazon river aerial rainforest clouds
image.alt.en: A winding river through thick green rainforest
image.alt.vi: Một dòng sông uốn lượn giữa rừng mưa xanh dày
> [CẦN KIỂM] Khoảng một phần tư tới một nửa lượng mưa ở A-ma-dôn đến từ hơi nước do chính cây rừng toả ra. Nguồn (chưa mở): NASA Earth Observatory, "The Amazon makes its own rain"; USGS, "Evapotranspiration". `fact` thẻ không trùng `fact` đoạn năm.

## Ghi chú cho hoạ sĩ

- **Ảnh thật (chín):** `read_p2` tán rừng A-ma-dôn từ máy bay; bốn lựa chọn q1 (cây rừng mưa nhìn từ dưới lên, biển băng Bắc Cực, vách băng Nam Cực, rừng lá mùa thu); q6 Trái Đất từ vũ trụ **không thấy Đông Nam Á**; từ `absorb` (cột đá ba-dan dưới nắng); từ `midnight_sun`; thẻ thưởng sông A-ma-dôn. Không người, không chữ, không logo, không tàu.
- **Giấy cắt style E (SK-105):** w1; một lựa chọn mới w2 (`w2_tomorrow`); `read_p1`, `read_p3`, `read_p4`, `read_p5`; hai `think`; năm thẻ Chơi; bốn thẻ từ q2; bốn lựa chọn q3; bốn lựa chọn q5; hình câu hỏi mở. Ba lựa chọn w2 dùng lại hình bài 1.
- **Quả cầu giấy cắt** (`read_p3`, `q2_latitude`) theo bộ mảnh chung và bộ màu đới (`_topic.md`); không châu lục thật, không lưới kinh vĩ có số. **Tia nắng** theo Quy ước hình "Tia nắng".
- **Chuỗi cùng cảnh (luật khung 8):** hai khung `read_p1` cùng mặt đất; hai khung `read_p5` cùng vùng băng; hai `think` cùng khung tròn; năm thẻ Chơi cùng mặt cắt vùng cực, cùng Mặt Trời; bốn thẻ q2 cùng nền 4:3; bốn lựa chọn q3 cùng vùng băng (một cảnh rộng, một cận cảnh); bốn lựa chọn q5 cùng đường chân trời.
- **Ảnh thật: chín. Hình vẽ (giấy cắt) mới: hai mươi tám** (w1; `w2_tomorrow`; bốn đoạn; hai `think`; năm thẻ Chơi; bốn q2; bốn q3; bốn q5; câu hỏi mở). Dùng lại từ bài 1: ba (`arrange_climate`, `arrange_today`, `q2_storm`).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p2` | đoạn hai, hình câu w2 (ẩn) | 2 |
| `read_p3` | đoạn ba, hình câu q2 (ẩn), hình câu q4 (hiện) | 3 |
| `read_p4` | đoạn bốn, hình câu q3 (ẩn) | 2 |
| `read_p5` | đoạn năm, từ `polar_night` | 2 |
| `arrange_cold` | thẻ Chơi, hình câu q1 (ẩn) | 2 |
| `arrange_reflect` | thẻ Chơi, hình câu q5 (ẩn) | 2 |
| `q2_latitude` | thẻ từ q2, từ `latitude` | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: w1, bốn lựa chọn w2, bốn lựa chọn q1, bốn thẻ q2, bốn lựa chọn q3, `read_p3` (q4), bốn lựa chọn q5, ảnh Trái Đất (q6). Không ảnh nào hiện hai lần.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` (w1, ôn `he-mat-troi-va-trong-luc/vi-sao-co-mua`), `single_choice` (w2, ôn `khi-hau-tren-trai-dat/thoi-tiet-va-khi-hau`). Đọc: `read_passage` (năm đoạn, `stop.after: 4`, hai `think`, một `fact` ở đoạn năm, bốn từ in đậm), `word_list` (bốn từ core). Chơi: `arrange_board` `row` (năm ô, `fixed: arrange_s1`, bốn thẻ bé đặt). Không thí nghiệm. Quiz: `single_choice` ×2, `fill_blank_bank` (bốn thẻ), `multi_choice` (hai đúng), `true_false` ×2 (q6 lời Na). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `amazon_rainforest` (`common`, bộ `climates`).
- **Tham chiếu:** `misconception: equator_closer_to_sun` (q6) → `_topic.md`. `recall_from.lesson`: Scientist #1 bài 4 (đã có `id`) và bài 1 chủ đề này (chạy `ids` bài 1 trước). Ba lựa chọn w2 mượn hình bài 1 (`arrange_climate`, `arrange_today`, `q2_storm`).
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 45 · 41 · 52 · 46 · 47 = 231; câu Dừng lại nghĩ mười bốn (hai câu); câu hỏi mở 15; câu mẫu 29; ý dài nhất 5. Câu EN dài nhất mười bốn từ (đoạn một câu một, đoạn ba câu một, đoạn bốn câu hai, `fact`).
- **Giọng đọc:** VI không chữ số; nghe thử "vĩ độ", "đêm địa cực", "Mặt Trời nửa đêm", "A-ma-dôn", "Công-gô", "In-đô-nê-xi-a", "điểm cực Nam". EN nghe thử "latitude", "absorb", "polar night".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** equator, slant, slanted, latitude, absorb, reflect, energy, polar, bitterly, midday, Amazon, Congo, Indonesia.
