---
id: d9b0af41-731d-4820-a11e-3480358b26df
topic: khi-hau-tren-trai-dat
slug: cac-doi-khi-hau
order: 3
stage: core
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: layer
---

## Tiêu đề
en: Climate zones
vi: Các đới khí hậu
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (`new-climates-of-the-world` bài 3).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-105, ngày 03/12/2026, người A. Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can describe Earth's main climate zones and explain why they form.
vi: Em mô tả được các đới khí hậu chính của Trái Đất và giải thích vì sao có các đới đó.
> G1–G5: tên bài là cách sắp xếp khí hậu của cả Trái Đất, không địa danh, không dụng cụ. Ví dụ Bra-xin, Công-gô, xa-van châu Phi, Ấn Độ, Xa-ha-ra, Ki-li-man-gia-rô, Cô-tô-pa-xi là chung thế giới. Không bản đồ đới khí hậu thật (luật cứng ticket): quả cầu giấy cắt với dải tượng trưng.
> Ranh giới (`_topic.md`): Explorer *Những nơi sống trên Trái Đất* đã gọi tên nơi sống; bài này xếp chúng vào đới. Vì sao sa mạc hình thành (bài 5) và dòng hải lưu (bài 6) chỉ nhắc một câu. Bài 2 đã dạy vĩ độ: dùng lại, không in đậm.

## Ý chính
1.en: Scientists sort climates into five zones: tropical, dry, temperate, cold and polar.
1.vi: Các nhà khoa học xếp khí hậu thành năm đới: nhiệt đới, khô, ôn hoà, lạnh và cực.
2.en: Climate zones form rough bands from the equator to the poles.
2.vi: Các đới khí hậu xếp thành những dải gần đều từ xích đạo tới hai cực.
3.en: Mountains, seas and winds can change a place's climate within a zone.
3.vi: Núi, biển và gió có thể làm khí hậu của một nơi khác đi ngay trong một đới.
> Từ cụ thể tới trừu tượng: tên năm đới → cách các đới xếp trên quả cầu → ngoại lệ của quy luật. Câu EN mười hai, mười một, mười hai từ.
> Ghép ý chính với đoạn đọc (máy so câu đầu mỗi đoạn; đếm tay, máy kiểm lại): ý một ↔ đoạn một (scientist, sort, climate, five, zone); ý hai ↔ đoạn ba (zone, form, rough, band, equator); ý ba ↔ đoạn năm (mountain, sea, wind, change, place, climate). Ý hai chung với câu đầu đoạn một hai từ (climate, zone), ít hơn đoạn ba. Đoạn hai, bốn không ghép ý chính.

## Khởi động

> Hai câu, khác dạng: w1 `true_false` ôn bài 2 (vĩ độ cao thì nắng xiên; nền cho đoạn ba), w2 `single_choice` ôn bài 1 (cột xanh lam là lượng mưa; nền cho đoạn bốn). DOK một.

### w1
id: a2ec27e6-fe66-4f22-8306-7d3dfc40e6ee
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: khi-hau-tren-trai-dat/vi-sao-xich-dao-nong
prompt.en: Places at a high latitude get more direct sunlight.
prompt.vi: Những nơi có vĩ độ cao nhận nắng chiếu thẳng nhiều hơn.
image.brief: Dùng lại hình `read_p3` ở bài `khi-hau-tren-trai-dat/vi-sao-xich-dao-nong`. Từ khoá tìm ảnh (EN): parallel sunbeams on round Earth latitude diagram
image.alt.en: Parallel sunbeams hitting a round Earth, straight and slanted
image.alt.vi: Những tia nắng song song chiếu vào Trái Đất tròn, thẳng và xiên
answer: false
hint.en: Think about where on Earth the Sun stays low.
hint.vi: Em nghĩ xem ở đâu trên Trái Đất Mặt Trời luôn ở thấp.
explanation_correct.en: Places at a high latitude get slanted sunlight, so they are cooler.
explanation_correct.vi: Những nơi có vĩ độ cao nhận nắng xiên, nên mát hơn.
explanation_wrong.en: It is false. High latitudes are far from the equator, where sunlight is slanted.
explanation_wrong.vi: Câu này sai. Vĩ độ cao là xa xích đạo, nơi nắng chiếu xiên.
feedback_true.en: High latitudes are near the poles. Their sunlight comes in at a slant.
feedback_true.vi: Vĩ độ cao là gần hai cực. Nắng ở đó chiếu xiên.

### w2
id: dd934212-0c0e-47ed-9ba7-eeb827483339
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: khi-hau-tren-trai-dat/thoi-tiet-va-khi-hau
prompt.en: On a climate graph, what do the blue bars show?
prompt.vi: Trên biểu đồ khí hậu, các cột xanh lam cho biết điều gì?
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Three climate graphs: rainforest, desert and polar
image.alt.vi: Ba biểu đồ khí hậu: rừng mưa, sa mạc và vùng cực
hint.en: Remember the two rows of bars and what each one measures.
hint.vi: Em nhớ lại hai hàng cột và mỗi hàng đo điều gì.
explanation_correct.en: Yes. Tall blue bars mean wet months; short ones mean dry months.
explanation_correct.vi: Đúng rồi. Cột xanh lam cao là tháng mưa nhiều; cột thấp là tháng khô.
explanation_wrong.en: The answer is how much rain falls each month. Orange bars show warmth.
explanation_wrong.vi: Đáp án là lượng mưa mỗi tháng. Cột cam cho biết độ ấm.
> Bốn lựa chọn giấy cắt cùng khung dọc 4:5, cùng nền kem. Hình câu hỏi là hình đoạn bốn (không phải lựa chọn); app ẩn.

#### option w2_rain
correct: true
label.en: How much rain falls each month
label.vi: Lượng mưa mỗi tháng
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung dọc 4:5, nền kem: biểu đồ khí hậu giấy cắt (Quy ước hình `_topic.md`), hàng cột xanh lam rõ màu, hàng cột cam nhạt như giấy can; một đám mây mưa nhỏ phía trên hàng xanh lam. Bốn lựa chọn cùng nền. Không chữ, không số. Từ khoá tìm ảnh (EN): climate graph blue rain bars highlighted illustration
image.alt.en: A graph with its blue bars standing out
image.alt.vi: Một biểu đồ có hàng cột xanh lam nổi rõ

#### option w2_warm
correct: false
feedback.en: Warmth is shown by the orange bars, not the blue ones.
feedback.vi: Độ ấm được thể hiện bằng cột cam, không phải cột xanh lam.
label.en: How warm each month is
label.vi: Mỗi tháng ấm tới đâu
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng nền: cùng biểu đồ, hàng cột cam rõ màu, hàng cột xanh lam nhạt như giấy can; một Mặt Trời nhỏ phía trên hàng cam. Không chữ, không số. Từ khoá tìm ảnh (EN): climate graph orange bars highlighted illustration
image.alt.en: A graph with its orange bars standing out
image.alt.vi: Một biểu đồ có hàng cột cam nổi rõ

#### option w2_wind
correct: false
feedback.en: A climate graph like this does not show the wind.
feedback.vi: Biểu đồ khí hậu kiểu này không cho biết gió.
label.en: How windy each month is
label.vi: Mỗi tháng gió nhiều tới đâu
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng nền: vài dải gió kem thuôn đầu lướt ngang, không biểu đồ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): wind ribbons illustration
image.alt.en: Ribbons of wind sweeping across
image.alt.vi: Những dải gió lướt ngang qua

#### option w2_sunny
correct: false
feedback.en: Sunny days are not counted in the blue bars.
feedback.vi: Cột xanh lam không đếm số ngày nắng.
label.en: How many sunny days there are
label.vi: Có bao nhiêu ngày nắng
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng nền: một hàng ô bầu trời nắng vàng hoè (bộ "ô bầu trời" của bài 1). Không chữ, không số. Từ khoá tìm ảnh (EN): row of sunny weather squares illustration
image.alt.en: A row of sunny sky squares
image.alt.vi: Một hàng ô bầu trời nắng

## Đọc

> Năm đoạn, hai trăm hai mươi mốt từ EN (đếm tay 03/12: bốn mươi lăm, bốn mươi sáu, bốn mươi lăm, bốn mươi mốt, bốn mươi bốn), mỗi câu tối đa mười ba từ. Ký tự EN (bỏ `**`, đếm tay): khoảng 250 · 245 · 260 · 215 · 255, dài nhất đoạn ba khoảng hai trăm sáu mươi. VI khoảng 250 · 205 · 265 · 215 · 250, dài nhất đoạn ba khoảng hai trăm sáu mươi lăm. Dưới mức 290 / 270. Máy đếm lại.
> Mạch: các nhà khoa học xếp khí hậu thành năm đới → đới nhiệt đới (rừng mưa, xa-van có mùa mưa, mùa khô) → đi xa xích đạo các đới thành dải: khô, ôn hoà, lạnh, cực → biểu đồ khí hậu của ba đới → núi, biển, gió làm lệch dải (bác ý sai).
> Dừng lại nghĩ sau đoạn bốn: núi gần xích đạo có gì trên đỉnh; đoạn năm trả lời. Không chấm (D6).
> Từ in đậm: climate zones (đoạn một), tropical (đoạn hai), temperate (đoạn ba), altitude (đoạn năm).
> Hình: hai ảnh thật (xa-van, núi tuyết gần xích đạo) và ba hình giấy cắt (quả cầu năm dải, năm cảnh liền nhau, ba biểu đồ).

### read
id: c6ff1a60-f13a-47be-bf7a-1e2450ddcd7d
type: read_passage
version: 1
stop.after: 4
stop.question.en: Mount Kilimanjaro is very close to the equator. What is at its top?
stop.question.vi: Núi Ki-li-man-gia-rô ở rất gần xích đạo. Trên đỉnh núi có gì?

#### paragraph read_p1
text.en: Scientists sort Earth's climates into five main **climate zones**. Each zone has its own pattern of temperature and rain through the year. Places in the same zone can be far apart, yet feel alike. A rainforest in Brazil and one in the Congo share a climate.
text.vi: Các nhà khoa học xếp khí hậu trên Trái Đất thành năm đới khí hậu chính. Mỗi đới có kiểu nhiệt độ và mưa riêng trong năm. Những nơi cùng một đới có thể ở rất xa nhau mà vẫn giống nhau. Rừng mưa ở Bra-xin và rừng mưa ở Công-gô có cùng một kiểu khí hậu.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung ngang 3:2 (khung đọc): quả cầu giấy cắt theo bộ mảnh chung (biển xanh, mảng đất tròn méo không giống châu lục thật) ở giữa khung, năm dải đới tượng trưng vắt ngang theo bộ màu đới chung (`_topic.md`): xanh lục đậm ở giữa, vàng cát, xanh lá non, xanh rêu thẫm, trắng xanh nhạt ở hai đầu; xích đạo là dải kem mảnh. Không đường bờ biển thật, không lưới kinh vĩ, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): globe climate zone bands illustration
image.alt.en: A globe striped with five coloured climate bands
image.alt.vi: Quả cầu có năm dải màu đới khí hậu
> [CẦN KIỂM] Năm nhóm khí hậu chính theo cách chia Köppen: nhiệt đới, khô, ôn hoà, lục địa (lạnh), cực. Tên VI "đới lạnh" cho nhóm lục địa là cách gọi đơn giản cho trẻ; người duyệt chuyên môn xem. Nguồn (chưa mở): Met Office, "Climate zones"; NOAA, "Köppen climate classification".

#### paragraph read_p2
text.en: The **tropical** zone lies near the equator. It is hot all year, and many places get heavy rain. Rainforests grow in the wettest parts. Other tropical places have a rainy season and a dry season. The African savanna and much of India are like this.
text.vi: Đới nhiệt đới nằm gần xích đạo. Ở đó nóng quanh năm, và nhiều nơi mưa rất nhiều. Rừng mưa mọc ở những nơi ẩm ướt nhất. Những nơi nhiệt đới khác có mùa mưa và mùa khô. Xa-van châu Phi và phần lớn Ấn Độ là như vậy.
image.brief: [ảnh] Xa-van châu Phi: cỏ xanh, vài cây keo tán bằng (Commons CC0, CC BY; hoặc ảnh cơ quan nhà nước phạm vi công cộng); không người, không xe, không con vật làm chủ thể, không chữ. Ảnh đã chọn: xa-van Kenya, đồi xanh, không thấy mây mưa nên alt không nói mây mưa. Từ khoá tìm ảnh (EN): African savanna acacia green grass
image.alt.en: Green savanna with flat-topped acacia trees
image.alt.vi: Xa-van xanh có những cây keo tán bằng
fact.en: Rainforests cover only a small part of the land. Yet over half of all land plant and animal kinds live there!
fact.vi: Rừng mưa chỉ phủ một phần nhỏ đất liền. Vậy mà hơn một nửa số loài cây và con vật trên cạn sống ở đó!
> [CẦN KIỂM] Rừng mưa nhiệt đới phủ khoảng sáu phần trăm diện tích đất liền nhưng là nơi sống của hơn một nửa số loài trên cạn. Nguồn (chưa mở): NASA Earth Observatory, "Tropical Rainforest"; Smithsonian, "Tropical rainforests". `fact` không trùng `fact` thẻ thưởng.

#### paragraph read_p3
text.en: Moving away from the equator, the zones form rough bands. First come dry zones with big deserts, like the Sahara. Next are **temperate** zones, with warm summers and cool winters. Further out are cold zones with long, snowy winters. Last come the icy polar zones.
text.vi: Đi xa dần khỏi xích đạo, các đới xếp thành những dải gần đều. Trước tiên là các đới khô có sa mạc lớn, như Xa-ha-ra. Tiếp theo là các đới ôn hoà, mùa hè ấm và mùa đông mát. Xa hơn nữa là các đới lạnh, mùa đông dài và nhiều tuyết. Cuối cùng là các đới cực băng giá.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung ngang 3:2: một dải cảnh liền nhau từ trái sang phải, chuyển dần không đường ranh gắt: rừng mưa xanh lục đậm → đồi cát vàng → đồng cỏ và cây lá rộng xanh lá non → rừng thông phủ tuyết xanh rêu thẫm → băng trắng xanh. Màu theo bộ màu đới chung. Chủ thể trong vùng an toàn giữa. Không mũi tên, không chữ, không bản đồ. Từ khoá tìm ảnh (EN): rainforest to polar ice landscape strip illustration
image.alt.en: Five landscapes in a row, from rainforest to ice
image.alt.vi: Năm cảnh nối nhau, từ rừng mưa tới băng tuyết
> [CẦN KIỂM] Đây là cách đơn giản hoá: dải sa mạc cận nhiệt khoảng mười lăm tới ba mươi lăm độ vĩ; đới ôn hoà khoảng ba mươi lăm tới năm mươi lăm độ; đới lạnh (lục địa) chủ yếu ở bán cầu bắc, vì bán cầu nam ít đất liền ở vĩ độ đó; đới cực quanh hai cực. Nguồn (chưa mở): NOAA, "Köppen climate classification"; Met Office, "Climate zones". Vì sao sa mạc nằm ở đó là của bài 5.

#### paragraph read_p4
text.en: Climate graphs show how zones differ. A rainforest graph has tall orange bars and tall blue bars all year. A desert graph has tall orange bars but tiny blue bars. A polar graph has short orange bars all year.
text.vi: Biểu đồ khí hậu cho thấy các đới khác nhau thế nào. Biểu đồ rừng mưa có cột cam cao và cột xanh lam cao quanh năm. Biểu đồ sa mạc có cột cam cao nhưng cột xanh lam rất thấp. Biểu đồ vùng cực có cột cam thấp quanh năm.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung ngang 3:2: ba biểu đồ khí hậu giấy cắt nhỏ (Quy ước hình) đứng cạnh nhau, mỗi biểu đồ có một hình cảnh nhỏ phía trên (một cây rừng mưa, một đụn cát, một tảng băng). Số liệu gợi ý: Ma-nau (rừng mưa), Cai-rô (sa mạc), một trạm ven biển Nam Cực hay Bắc Cực (vùng cực). Cùng thang chiều cao, cùng vạch đáy với biểu đồ bài 1. Không chữ, không số. Từ khoá tìm ảnh (EN): three climate graphs comparison illustration
image.alt.en: Three climate graphs: rainforest, desert and polar
image.alt.vi: Ba biểu đồ khí hậu: rừng mưa, sa mạc và vùng cực
> [CẦN KIỂM] Ma-nau: khoảng hai mươi bảy độ C mọi tháng, mưa nhiều (mùa khô ngắn, ít mưa hơn vào khoảng tháng Tám); Cai-rô: khoảng mười bốn tới hai mươi tám độ C, mưa gần như không có; trạm vùng cực: dưới không độ phần lớn năm. Nguồn (chưa mở): WMO, "World Weather Information Service"; Met Office, "Climate tables". Chữ cho trẻ nói "tall blue bars all year" cho rừng mưa là đơn giản hoá; người duyệt xem.

#### think read_think_snow
label.en: Snow and ice
label.vi: Băng tuyết
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung tròn trên nền giấy điệp: một ngọn núi cao trên đồng cỏ xanh, đỉnh phủ tuyết trắng. Ba lựa chọn cùng khung, cùng dáng núi, chỉ khác đỉnh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mountain with snowy top illustration
image.alt.en: A tall mountain with a snowy top
image.alt.vi: Ngọn núi cao có đỉnh phủ tuyết

#### think read_think_forest
label.en: Hot rainforest
label.vi: Rừng mưa nóng
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn, cùng dáng núi: rừng xanh lục đậm phủ kín tới tận đỉnh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mountain covered in rainforest illustration
image.alt.en: The same mountain covered in rainforest to the top
image.alt.vi: Cùng ngọn núi, rừng mưa phủ kín tới đỉnh

#### think read_think_sand
label.en: Sand dunes
label.vi: Đồi cát
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn, cùng dáng núi: đỉnh núi là đồi cát vàng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mountain with sandy top illustration
image.alt.en: The same mountain with sand on top
image.alt.vi: Cùng ngọn núi, trên đỉnh là cát
> Ba hình là kết quả, không chấm; đoạn năm trả lời. Câu hỏi hai câu, tám và năm từ; lựa chọn dài nhất hai từ.

#### paragraph read_p5
text.en: Mountains, seas and winds can change a place's climate. The higher the **altitude**, the colder the air. So tall mountains near the equator can have snow. Places by the sea have milder winters than places far inland. Zones are a pattern, not a perfect rule.
text.vi: Núi, biển và gió có thể làm khí hậu của một nơi khác đi. Càng lên cao, không khí càng lạnh. Vì vậy núi cao gần xích đạo vẫn có thể có tuyết. Nơi gần biển có mùa đông dịu hơn nơi sâu trong đất liền. Các đới là một quy luật chung, không phải luật hoàn hảo.
image.brief: [ảnh] Một ngọn núi lửa phủ tuyết gần xích đạo (ví dụ Cô-tô-pa-xi hay Chim-bô-ra-xô ở Ê-cu-a-đo), trời xanh (Commons CC0, CC BY; **không** CC BY-SA); khác ảnh thẻ thưởng Ki-li-man-gia-rô. Ảnh đã chọn: Cô-tô-pa-xi, chân núi là đồng khô, không xanh, nên alt nói "đất khô". Không người, không nhà, không đường, không chữ. Từ khoá tìm ảnh (EN): Cotopaxi snow volcano
image.alt.en: A snowy volcano near the equator, above dry land
image.alt.vi: Núi lửa phủ tuyết gần xích đạo, chân núi là đất khô
> [CẦN KIỂM] (1) Càng lên cao, nhiệt độ không khí giảm trung bình khoảng sáu độ rưỡi mỗi một nghìn mét. (2) Cô-tô-pa-xi (khoảng năm nghìn chín trăm mét) và Chim-bô-ra-xô (khoảng sáu nghìn hai trăm sáu mươi mét) ở Ê-cu-a-đo, gần xích đạo, có băng tuyết trên đỉnh. (3) Biển ấm lên và nguội đi chậm nên nơi ven biển có mùa đông dịu hơn nơi sâu trong lục địa cùng vĩ độ. Nguồn (chưa mở): Met Office, "Lapse rate"; USGS, "Cotopaxi"; NOAA, "Ocean and climate". Chữ cho trẻ không nói số.

### new_words
id: b5722fa8-e0ac-4bc7-9d2d-75d18eb13e2e
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: climate_zone, tropical, temperate, altitude

## Chơi

> Xếp tầng `arrange_board` / `stack` (khớp `thinking_tool: layer`): đi từ Bắc Cực xuống xích đạo, các đới xếp từ trên xuống (ý chính một, hai). Năm tầng, ô một đặt sẵn (đới cực), bé đặt bốn thẻ: đới lạnh → đới ôn hoà → đới khô → đới nhiệt đới. Chế độ `check_all`. Bậc 2 (`_topic.md` Lộ trình).
> Năm thẻ giấy cắt cùng khung (một kiểu hình, vuông một trên một), mỗi thẻ một cảnh theo bộ màu đới chung; nhãn thẻ có tên đới và một đặc điểm. Không nhãn tầng (lộ đáp án). Nền `background_image` khung năm trên sáu là nửa trên quả cầu chia năm dải **cùng một màu kem nhạt**, không lộ thứ tự thẻ. Ráp xong là nửa bắc của quả cầu ở đoạn một.
> [CẦN KIỂM] Đặt đới khô giữa ôn hoà và nhiệt đới là cách đơn giản hoá dải sa mạc cận nhiệt (đoạn ba). Ở nhiều nơi, đới khô còn nằm sâu trong lục địa hay sau núi (bài 5).

### arrange
id: cb826c20-6b61-482a-9471-f33abaaf01a0
type: arrange_board
version: 1
layout: stack
prompt.en: Start at the North Pole and travel to the equator. Order the zones.
prompt.vi: Em bắt đầu từ Bắc Cực rồi đi về xích đạo. Xếp các đới theo thứ tự nhé.
fixed: arrange_s1
background_image.brief: [hình vẽ] Nền giấy cắt style E (SK-105), khung năm trên sáu: nửa trên của quả cầu giấy cắt nhìn nghiêng, chia năm dải ngang cao bằng nhau, tất cả cùng một màu kem nhạt, mép dải hơi cong theo quả cầu; đỉnh là cực, dải dưới cùng chạm một dải kem đậm mảnh (xích đạo). Không vật, không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): half globe pale bands background
background_image.alt.en: Half a globe split into five pale bands
background_image.alt.vi: Nửa quả cầu chia thành năm dải màu nhạt
messages.start.en: The polar zone is set at the top. Which zone comes next?
messages.start.vi: Đới cực đã đặt sẵn ở trên cùng. Đới nào đến tiếp theo?
messages.done.en: Yes! From the pole to the equator, places get warmer.
messages.done.vi: Đúng rồi! Đi từ cực về xích đạo, các nơi ấm dần lên.

#### slot arrange_s1
answer: arrange_polar

#### slot arrange_s2
answer: arrange_cold

#### slot arrange_s3
answer: arrange_temperate

#### slot arrange_s4
answer: arrange_dry

#### slot arrange_s5
answer: arrange_tropical

#### card arrange_polar
label.en: Polar: icy all year
label.vi: Đới cực: băng giá quanh năm
image.brief: [hình vẽ] Giấy cắt style E (SK-105), thẻ vuông nền giấy kem: băng trắng xanh, một tảng băng trôi trên biển xanh thẫm, trời nhạt. Năm thẻ cùng khung, cùng đường chân trời. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): polar ice iceberg illustration
image.alt.en: White ice and a floating iceberg
image.alt.vi: Băng trắng và một tảng băng trôi

#### card arrange_cold
label.en: Cold: long, snowy winters
label.vi: Đới lạnh: mùa đông dài, nhiều tuyết
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung: rừng thông xanh rêu thẫm phủ tuyết, trời xám nhạt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): snowy pine forest illustration
image.alt.en: Snowy pine forest under a grey sky
image.alt.vi: Rừng thông phủ tuyết dưới trời xám
feedback.en: This zone has snowy pine forests, next to the icy lands.
feedback.vi: Đới này có rừng thông phủ tuyết, nằm sát vùng băng giá.

#### card arrange_temperate
label.en: Temperate: warm summers, cool winters
label.vi: Đới ôn hoà: hè ấm, đông mát
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung: đồng cỏ xanh lá non và hai cây lá rộng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): green meadow broadleaf trees illustration
image.alt.en: Green meadow with broad-leaved trees
image.alt.vi: Đồng cỏ xanh có cây lá rộng
feedback.en: Here the winters are milder than in the cold zone.
feedback.vi: Ở đây mùa đông dịu hơn ở đới lạnh.

#### card arrange_dry
label.en: Dry: very little rain
label.vi: Đới khô: rất ít mưa
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung: đồi cát vàng và vài bụi cỏ khô, trời xanh không mây. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): sand dunes dry bushes illustration
image.alt.en: Sand dunes with a few dry bushes
image.alt.vi: Đồi cát với vài bụi cỏ khô
feedback.en: Big deserts lie just outside the hot, wet lands of the equator.
feedback.vi: Những sa mạc lớn nằm ngay bên ngoài vùng nóng ẩm quanh xích đạo.

#### card arrange_tropical
label.en: Tropical: hot and wet
label.vi: Đới nhiệt đới: nóng và mưa nhiều
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung: rừng mưa xanh lục đậm, vài vệt mưa. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): rainforest in rain illustration
image.alt.en: Thick green rainforest in the rain
image.alt.vi: Rừng mưa xanh dày trong mưa
feedback.en: This zone lies right by the equator.
feedback.vi: Đới này nằm ngay quanh xích đạo.
> `feedback` nói vị trí hay đặc điểm của đới, không nói ô số mấy. `prompt` mười hai từ (hai câu), `start` mười một từ (hai câu), `done` mười từ; `feedback` dài nhất mười hai từ.

## Quiz

> Hình tư duy: layer (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `fill_blank_bank` (q1, câu Từ mới), `multi_choice` (q2, ba đáp án đúng), `single_choice` bốn lựa chọn (q3, q5), `true_false` (q4 đọc biểu đồ; q6 lời Na). Một câu misconception: q6 `same_latitude_same_climate`.
> Dãy format fbb, mc, sc, tf, sc, tf (`_topic.md`); khác bài 2 và bài 4.
> Kiểu hình: q1, q4, q5 giấy cắt; q2, q3, q6 ảnh thật.

### q1
id: 2683bcaf-e2fd-4879-8538-cfac482ead4d
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Green savanna with flat-topped acacia trees
image.alt.vi: Xa-van xanh có những cây keo tán bằng
sentence.en: Hot, wet rainforests grow in the {1} zone, near the equator.
sentence.vi: Rừng mưa nóng ẩm mọc ở đới {1}, gần xích đạo.
answers: q1_tropical
hint.en: Think about the zone that is hot all year.
hint.vi: Em nghĩ tới đới nóng quanh năm.
explanation_correct.en: Yes. The tropical zone is hot all year, and its wettest parts grow rainforests.
explanation_correct.vi: Đúng rồi. Đới nhiệt đới nóng quanh năm, và nơi ẩm nhất có rừng mưa.
explanation_wrong.en: The word is tropical. That zone lies near the equator and is hot all year.
explanation_wrong.vi: Từ cần điền là nhiệt đới. Đới đó nằm gần xích đạo và nóng quanh năm.
> Câu Từ mới (SK-047), DOK 1 (nhớ lại đoạn hai): ô trống là từ core `tropical`. Câu không chứa gốc từ. Bốn thẻ là tính từ chỉ đới, cùng giấy cắt khung thẻ từ 4:3: cùng quả cầu giấy cắt, mỗi thẻ chỉ một dải sáng màu. Hình câu hỏi là ảnh đoạn hai; app ẩn.

#### bank q1_tropical
label.en: tropical
label.vi: nhiệt đới
image.brief: [hình vẽ] Giấy cắt style E (SK-105), thẻ từ khung ngang 4:3, nền kem: quả cầu giấy cắt (bộ mảnh chung) với năm dải đới, chỉ dải giữa quanh xích đạo sáng màu xanh lục đậm, các dải khác nhạt như giấy can. Bốn thẻ cùng quả cầu, chỉ khác dải sáng. Không chữ, không số. Từ khoá tìm ảnh (EN): globe tropical band highlighted illustration
image.alt.en: A globe with its middle band lit up
image.alt.vi: Quả cầu có dải giữa sáng lên

#### bank q1_temperate
label.en: temperate
label.vi: ôn hoà
feedback.en: The temperate zone has cool winters. Rainforests need heat all year.
feedback.vi: Đới ôn hoà có mùa đông mát. Rừng mưa cần nóng quanh năm.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng quả cầu: chỉ hai dải ôn hoà (một ở mỗi bán cầu) sáng màu xanh lá non. Không chữ, không số. Từ khoá tìm ảnh (EN): globe temperate bands highlighted illustration
image.alt.en: A globe with two middle-latitude bands lit up
image.alt.vi: Quả cầu có hai dải ở vĩ độ giữa sáng lên

#### bank q1_polar
label.en: polar
label.vi: cực
feedback.en: The polar zone is icy. No rainforest could grow there.
feedback.vi: Đới cực băng giá. Rừng mưa không thể mọc ở đó.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng quả cầu: chỉ hai chỏm ở hai cực sáng màu trắng xanh. Không chữ, không số. Từ khoá tìm ảnh (EN): globe polar caps highlighted illustration
image.alt.en: A globe with its top and bottom caps lit up
image.alt.vi: Quả cầu có hai chỏm trên và dưới sáng lên

#### bank q1_dry
label.en: dry
label.vi: khô
feedback.en: The dry zone gets very little rain. Rainforests need lots of rain.
feedback.vi: Đới khô rất ít mưa. Rừng mưa cần rất nhiều mưa.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng quả cầu: chỉ hai dải khô ở hai bên dải giữa sáng màu vàng cát. Không chữ, không số. Từ khoá tìm ảnh (EN): globe dry bands highlighted illustration
image.alt.en: A globe with two sandy bands lit up
image.alt.vi: Quả cầu có hai dải màu cát sáng lên

### q2
id: 3d888739-882b-4584-9bd9-3074e5d96d7e
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these would you find in a temperate zone?
prompt.vi: Em sẽ gặp những điều nào ở một đới ôn hoà?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: Dùng lại hình `arrange_temperate`.
image.alt.en: Green meadow with broad-leaved trees
image.alt.vi: Đồng cỏ xanh có cây lá rộng
hint.en: Think about a place with four clear seasons.
hint.vi: Em nghĩ tới một nơi có bốn mùa rõ rệt.
explanation_correct.en: Yes. Temperate zones have warm summers, frosty winters and falling autumn leaves.
explanation_correct.vi: Đúng rồi. Đới ôn hoà có hè ấm, đông có sương giá và lá rụng mùa thu.
explanation_wrong.en: Warm summers, frosty winters and autumn leaves all belong to temperate zones.
explanation_wrong.vi: Hè ấm, đông có sương giá và lá rụng mùa thu đều thuộc đới ôn hoà.
> DOK 2: phân loại năm cảnh theo đới (đoạn ba). `multi_choice` ba đáp án đúng trong năm lựa chọn (`_topic.md`: bài 2 hai, bài 3 ba, bài 4 một). Ba đáp án đúng khác hẳn nhau (đồng hoa, cỏ sương giá, thảm lá). Năm lựa chọn ảnh thật cùng khung dọc 4:5. Hình câu hỏi là thẻ Chơi (không là lựa chọn câu nào); app ẩn.

#### option q2_summer
correct: true
label.en: Warm summer days
label.vi: Những ngày hè ấm áp
image.brief: [ảnh] Đồng cỏ hoa dại nhiều màu dưới nắng hè, trời xanh, ở vùng ôn đới (Commons CC0, CC BY). Không người, không chữ. Từ khoá tìm ảnh (EN): summer wildflower meadow blue sky
image.alt.en: A meadow of wildflowers on a summer day
image.alt.vi: Đồng cỏ hoa dại trong một ngày hè

#### option q2_frost
correct: true
label.en: Frosty winter mornings
label.vi: Những buổi sáng mùa đông có sương giá
image.brief: [ảnh] Cận cảnh lá cỏ phủ sương giá trắng buổi sáng mùa đông (Commons CC0, CC BY). Không người, không chữ. Từ khoá tìm ảnh (EN): frost on grass winter morning close-up
image.alt.en: Grass covered in white frost
image.alt.vi: Cỏ phủ sương giá trắng

#### option q2_autumn
correct: true
label.en: Leaves falling in autumn
label.vi: Lá rụng vào mùa thu
image.brief: [ảnh] Thảm lá vàng cam rụng trên nền rừng, vài lá đang rơi (Commons CC0, CC BY). Không người, không lối đi lát, không chữ. Từ khoá tìm ảnh (EN): autumn leaves on forest floor
image.alt.en: Orange leaves covering a forest floor
image.alt.vi: Lá cam phủ kín nền rừng

#### option q2_ice
correct: false
feedback.en: Ice that lasts all year belongs to the polar zone.
feedback.vi: Băng tồn tại quanh năm thuộc về đới cực.
label.en: Ice that never melts
label.vi: Băng không bao giờ tan
image.brief: [ảnh] Một tấm băng dày trắng trải tới chân trời ở Grin-len hay Nam Cực (NASA, NOAA phạm vi công cộng). Không người, không trạm, không chữ. Từ khoá tìm ảnh (EN): ice sheet Greenland NASA
image.alt.en: A thick ice sheet stretching far away
image.alt.vi: Một tấm băng dày trải ra rất xa

#### option q2_hot
correct: false
feedback.en: Hot days in every month belong to the tropical zone.
feedback.vi: Tháng nào cũng nóng là đặc điểm của đới nhiệt đới.
label.en: Hot days in every month
label.vi: Tháng nào cũng có ngày nóng
image.brief: [ảnh] Hàng dừa trên bãi cát nhiệt đới dưới nắng gắt, trời xanh (Commons CC0, CC BY). Không người, không ghế, không thuyền, không chữ. Từ khoá tìm ảnh (EN): palm trees tropical beach bright sun
image.alt.en: Palm trees under a hot, bright sky
image.alt.vi: Hàng dừa dưới bầu trời nắng gắt

### q3
id: 89645aef-05a0-47c6-a142-8805a94ebb4d
format: single_choice
version: 1
dok: 2
prompt.en: A place has short, cool summers, long, snowy winters and pine forests. Which zone is it?
prompt.vi: Một nơi có mùa hè ngắn và mát, mùa đông dài nhiều tuyết, và rừng thông. Nơi đó thuộc đới nào?
image.brief: Dùng lại hình `arrange_cold`.
image.alt.en: Snowy pine forest under a grey sky
image.alt.vi: Rừng thông phủ tuyết dưới trời xám
hint.en: Think about where pine trees can survive long, snowy winters.
hint.vi: Em nghĩ xem cây thông sống được qua mùa đông dài nhiều tuyết ở đâu.
explanation_correct.en: Yes. The cold zone has long, snowy winters and huge pine forests.
explanation_correct.vi: Đúng rồi. Đới lạnh có mùa đông dài nhiều tuyết và những rừng thông rộng lớn.
explanation_wrong.en: The answer is the cold zone. It has long winters and pine forests.
explanation_wrong.vi: Đáp án là đới lạnh. Nơi đó có mùa đông dài và rừng thông.
> DOK 2: phân loại một nơi theo đặc điểm (đoạn ba). Câu hỏi hai câu, mười hai và bốn từ. Bốn lựa chọn ảnh thật cùng khung dọc 4:5, khác ảnh câu q2. Hình câu hỏi là thẻ Chơi; app ẩn.
> [CẦN KIỂM] Rừng lá kim phương bắc (taiga) thuộc nhóm khí hậu lục địa cận cực. Nguồn (chưa mở): NASA Earth Observatory, "Boreal forest"; Met Office, "Climate zones".

#### option q3_cold
correct: true
label.en: The cold zone
label.vi: Đới lạnh
image.brief: [ảnh] Rừng thông phương bắc mùa đông, tuyết phủ dày trên cành và mặt đất (Commons CC0, CC BY; hoặc USFS, NPS phạm vi công cộng). Không người, không nhà, không chữ. Từ khoá tìm ảnh (EN): boreal pine forest deep snow winter
image.alt.en: A snowy pine forest in winter
image.alt.vi: Rừng thông phủ tuyết vào mùa đông

#### option q3_polar
correct: false
feedback.en: The polar zone is too cold for forests to grow.
feedback.vi: Đới cực quá lạnh, rừng không mọc được.
label.en: The polar zone
label.vi: Đới cực
image.brief: [ảnh] Những tảng băng trôi trên biển vùng cực xanh thẫm (NOAA, NASA phạm vi công cộng). Không người, không tàu, không chữ. Từ khoá tìm ảnh (EN): icebergs floating polar sea NOAA
image.alt.en: Icebergs floating on a cold, dark sea
image.alt.vi: Những tảng băng trôi trên biển lạnh sẫm màu

#### option q3_temperate
correct: false
feedback.en: Temperate summers are warm, and the winters are not so long.
feedback.vi: Đới ôn hoà có mùa hè ấm, và mùa đông không dài như vậy.
label.en: The temperate zone
label.vi: Đới ôn hoà
image.brief: [ảnh] Rừng cây lá rộng xanh mướt mùa hè, nắng xuyên tán (Commons CC0, CC BY). Không người, không lối đi, không chữ. Từ khoá tìm ảnh (EN): green broadleaf forest summer
image.alt.en: A leafy green forest in summer
image.alt.vi: Khu rừng lá xanh mùa hè

#### option q3_tropical
correct: false
feedback.en: The tropical zone is hot all year, with no snowy winter.
feedback.vi: Đới nhiệt đới nóng quanh năm, không có mùa đông nhiều tuyết.
label.en: The tropical zone
label.vi: Đới nhiệt đới
image.brief: [ảnh] Một con sông nâu chảy giữa rừng nhiệt đới rậm rạp, trời nắng (Commons CC0, CC BY); khác ảnh thẻ thưởng bài 2. Không người, không thuyền, không chữ. Từ khoá tìm ảnh (EN): river through tropical forest sunny
image.alt.en: A warm river winding through a tropical forest
image.alt.vi: Dòng sông ấm uốn qua rừng nhiệt đới

### q4
id: 3343be3e-029e-4467-9fa7-a9a85476f773
format: true_false
version: 1
dok: 2
prompt.en: This climate graph shows a desert.
prompt.vi: Biểu đồ khí hậu này là của một sa mạc.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung ngang 4:3: biểu đồ khí hậu giấy cắt theo Quy ước hình (cùng thang với biểu đồ bài 1), số liệu gợi ý Cai-rô: mười hai cột cam cao (cao nhất ở giữa năm), mười hai cột xanh lam gần như không có, chỉ vài mẩu rất thấp ở các tháng đầu năm. Không chữ, không số, không biểu tượng cảnh (khác `read_p4`). Từ khoá tìm ảnh (EN): climate graph hot dry desert illustration
image.alt.en: A climate graph with orange and blue bars
image.alt.vi: Một biểu đồ khí hậu có cột cam và cột xanh lam
answer: true
hint.en: Look at how tall the blue bars are.
hint.vi: Em nhìn xem các cột xanh lam cao tới đâu.
explanation_correct.en: Yes. Tall orange bars and tiny blue bars mean hot and very dry.
explanation_correct.vi: Đúng rồi. Cột cam cao và cột xanh lam rất thấp nghĩa là nóng và rất khô.
explanation_wrong.en: It is true. Almost no blue bars means almost no rain: a desert.
explanation_wrong.vi: Câu này đúng. Gần như không có cột xanh lam nghĩa là gần như không mưa: một sa mạc.
feedback_false.en: The tiny blue bars show almost no rain. That is a desert.
feedback_false.vi: Cột xanh lam rất thấp cho thấy gần như không mưa. Đó là sa mạc.
> DOK 2: đọc biểu đồ khí hậu (kỹ năng của chủ đề). `alt` không nói "sa mạc" hay "khô" để không lộ đáp án.
> [CẦN KIỂM] Cai-rô: nhiệt độ trung bình tháng khoảng mười bốn độ C (tháng Một) tới hai mươi tám độ C (tháng Bảy), tổng lượng mưa cả năm khoảng hai mươi lăm mi-li-mét. Nguồn (chưa mở): WMO, "World Weather Information Service: Cairo".

### q5
id: 97c370e8-d8e4-4380-9989-8e8b0560a7ae
format: single_choice
version: 1
dok: 3
prompt.en: A graph has short orange bars all year and short blue bars. Which zone is it most likely?
prompt.vi: Một biểu đồ có cột cam thấp quanh năm và cột xanh lam thấp. Nhiều khả năng đó là đới nào?
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A globe striped with five coloured climate bands
image.alt.vi: Quả cầu có năm dải màu đới khí hậu
hint.en: Which bars tell you about warmth? Use those first.
hint.vi: Hàng cột nào cho biết độ ấm? Em dùng hàng đó trước.
explanation_correct.en: Yes. Cold all year means polar. Freezing air holds little water, so little snow falls.
explanation_correct.vi: Đúng rồi. Lạnh quanh năm là đới cực. Không khí giá buốt giữ được ít nước, nên tuyết rơi ít.
explanation_wrong.en: The answer is the polar zone. Only it stays cold in every month.
explanation_wrong.vi: Đáp án là đới cực. Chỉ đới đó lạnh ở mọi tháng.
> DOK 3 "bằng chứng nào quyết định": cột xanh lam thấp dễ kéo bé về "đới khô"; bé phải dùng cột cam (đoạn bốn) để loại. Câu hỏi hai câu, mười hai và sáu từ. Bốn lựa chọn là bốn thẻ Chơi (giấy cắt, vuông 1:1 đặt vào khung lựa chọn 4:5); thẻ Chơi không nằm trong lượt nên mỗi hình hiện một lần. Hình câu hỏi app ẩn.
> [CẦN KIỂM] Vùng cực rất ít mưa tuyết (nội địa Nam Cực là một sa mạc lạnh); không khí lạnh chứa ít hơi nước. Ý "sa mạc lạnh" là của bài 5; ở đây chỉ nói "little snow falls". Nguồn (chưa mở): NSIDC, "Antarctica climate"; NOAA, "Polar climate".

#### option q5_polar
correct: true
label.en: The polar zone
label.vi: Đới cực
image.brief: Dùng lại hình `arrange_polar`.
image.alt.en: White ice and a floating iceberg
image.alt.vi: Băng trắng và một tảng băng trôi

#### option q5_dry
correct: false
feedback.en: Most dry zones are hot, so their orange bars are tall.
feedback.vi: Phần lớn đới khô nóng, nên cột cam của chúng cao.
label.en: The dry zone
label.vi: Đới khô
image.brief: Dùng lại hình `arrange_dry`.
image.alt.en: Sand dunes with a few dry bushes
image.alt.vi: Đồi cát với vài bụi cỏ khô

#### option q5_temperate
correct: false
feedback.en: Temperate graphs have tall orange bars in summer.
feedback.vi: Biểu đồ đới ôn hoà có cột cam cao vào mùa hè.
label.en: The temperate zone
label.vi: Đới ôn hoà
image.brief: Dùng lại hình `arrange_temperate`.
image.alt.en: Green meadow with broad-leaved trees
image.alt.vi: Đồng cỏ xanh có cây lá rộng

#### option q5_tropical
correct: false
feedback.en: Tropical graphs have tall orange bars all year.
feedback.vi: Biểu đồ đới nhiệt đới có cột cam cao quanh năm.
label.en: The tropical zone
label.vi: Đới nhiệt đới
image.brief: Dùng lại hình `arrange_tropical`.
image.alt.en: Thick green rainforest in the rain
image.alt.vi: Rừng mưa xanh dày trong mưa

### q6
id: 5e92144c-11a0-402c-a8e8-65fc80fdf46d
format: true_false
version: 1
dok: 3
misconception: same_latitude_same_climate
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Places at the same distance from the equator always have the same climate.
statement.vi: Những nơi cách xích đạo bằng nhau thì luôn có khí hậu giống nhau.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `read_p5`. Từ khoá tìm ảnh (EN): Cotopaxi snow volcano
image.alt.en: A snowy volcano near the equator, above dry land
image.alt.vi: Núi lửa phủ tuyết gần xích đạo, chân núi là đất khô
hint.en: Think about a tall mountain and a seaside town.
hint.vi: Em nghĩ tới một ngọn núi cao và một thị trấn ven biển.
explanation_correct.en: Mountains, seas and winds change climates. Places at one latitude can be very different.
explanation_correct.vi: Núi, biển và gió làm khí hậu khác đi. Những nơi cùng một vĩ độ có thể rất khác nhau.
explanation_wrong.en: It is false. A snowy peak and a hot valley can share one latitude.
explanation_wrong.vi: Câu này sai. Một đỉnh núi tuyết và một thung lũng nóng có thể cùng một vĩ độ.
feedback_true.en: Height and the sea can make two places at one latitude very different.
feedback_true.vi: Độ cao và biển có thể làm hai nơi cùng vĩ độ rất khác nhau.
> DOK 3: bắt lỗi lời Na (ý sai `same_latitude_same_climate`). Ảnh núi tuyết gần xích đạo là bằng chứng. `explanation_correct` đứng một mình (thẻ ôn), hai câu sáu và tám từ.

## Câu hỏi mở

> Câu "Vì sao…" (DOK 3), nối bài 2 (nắng thẳng, nắng xiên, vĩ độ) với ý chính hai (các đới thành dải). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: a691fb89-9747-403d-8ba0-9003f117567e
type: open_response
version: 1
dok: 3
prompt.en: Why do climate zones form bands from the equator to the poles?
prompt.vi: Vì sao các đới khí hậu xếp thành dải từ xích đạo tới hai cực?
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung ngang 5:2: quả cầu giấy cắt có năm dải đới theo bộ màu chung ở bên phải; từ mép trái nhiều dải nắng vàng kem song song chiếu tới. Không vẽ Mặt Trời, không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): striped globe parallel sunbeams illustration
image.alt.en: A striped globe lit by parallel sunbeams
image.alt.vi: Quả cầu có dải màu được nắng song song chiếu tới
hints.1.en: Think about how the Sun's light lands at different places.
hints.1.vi: Em nghĩ xem ánh sáng Mặt Trời rơi xuống những nơi khác nhau thế nào.
hints.2.en: Think about how far north or south a place is.
hints.2.vi: Em nghĩ xem một nơi ở xa về phía bắc hay phía nam tới đâu.
sample.en: Near the equator, sunlight hits almost straight on, so it is hot. Further away, light is more slanted, so places get cooler. So the zones change with latitude.
sample.vi: Gần xích đạo, nắng chiếu gần như thẳng, nên trời nóng. Càng xa xích đạo, nắng càng xiên, nên các nơi mát dần. Vì vậy các đới thay đổi theo vĩ độ.

#### point open_straight
text.en: Straight-on rays near the equator
text.vi: Tia nắng thẳng gần xích đạo

#### point open_slanted
text.en: Slanted rays further away
text.vi: Tia nắng xiên ở xa hơn

#### point open_latitude
text.en: Zones follow latitude
text.vi: Các đới theo vĩ độ
> Câu hỏi mười hai từ; câu mẫu hai mươi chín từ (giới hạn bốn mươi). Ý chấm năm, bốn, ba từ; không trùng chữ gợi ý.

## Từ vựng

> Bốn từ core (climate zone, tropical, temperate, altitude; Scientist bốn tới năm), cả bốn in đậm một lần ở phần Đọc. Không lặp từ core bài trước (`climate`, `latitude`) hay Explorer (`desert`).

### climate_zone
id: f373726e-1715-409f-8c68-31a7b3122b16
tier: core
term.en: climate zone
term.vi: đới khí hậu
example.en: The Sahara is in a dry climate zone.
example.vi: Xa-ha-ra nằm trong một đới khí hậu khô.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A globe striped with five coloured climate bands
image.alt.vi: Quả cầu có năm dải màu đới khí hậu

### tropical
id: e824113d-7a65-417a-8bc6-898a1574475e
tier: core
term.en: tropical
term.vi: nhiệt đới
example.en: Coconut palms grow well in tropical places.
example.vi: Cây dừa mọc tốt ở những nơi nhiệt đới.
image.brief: Dùng lại hình `q1_tropical`.
image.alt.en: A globe with its middle band lit up
image.alt.vi: Quả cầu có dải giữa sáng lên

### temperate
id: 75199b79-6018-47af-918f-c8d7f773291c
tier: core
term.en: temperate
term.vi: ôn hoà
example.en: Much of Europe has a temperate climate.
example.vi: Phần lớn châu Âu có khí hậu ôn hoà.
image.brief: Dùng lại hình `q1_temperate`.
image.alt.en: A globe with two middle-latitude bands lit up
image.alt.vi: Quả cầu có hai dải ở vĩ độ giữa sáng lên

### altitude
id: e5621e8a-3020-4f7b-9b20-82a84b17035e
tier: core
term.en: altitude
term.vi: độ cao
example.en: At a high altitude, the air is thin and cold.
example.vi: Ở độ cao lớn, không khí loãng và lạnh.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: A snowy volcano near the equator, above dry land
image.alt.vi: Núi lửa phủ tuyết gần xích đạo, chân núi là đất khô

## Thưởng

### kilimanjaro
id: e3a45098-72e9-4528-9662-68c68772f00c
set: climates
rarity: common
name.en: Mount Kilimanjaro
name.vi: Núi Ki-li-man-gia-rô
tag.en: Snow close to the equator
tag.vi: Tuyết ở gần xích đạo
fact.en: On the way up, you pass farms, cloud forest, bushes and rocky desert, then ice!
fact.vi: Trên đường leo lên, em đi qua ruộng vườn, rừng mây mù, bụi cây, hoang mạc đá, rồi tới băng!
image.brief: [ảnh] Núi Ki-li-man-gia-rô với đỉnh phủ tuyết nhô trên đồng cỏ khô hay xa-van (Commons CC0, CC BY, **không** CC BY-SA; hoặc NASA phạm vi công cộng), cắt vuông; khác ảnh Cô-tô-pa-xi của đoạn năm. Không người, không con vật làm chủ thể, không xe, không chữ. Ảnh đã chọn (Amboseli) có hai con đà điểu nhỏ ở xa, không làm chủ thể; chữ thẻ không nhắc con vật. Từ khoá tìm ảnh (EN): Kilimanjaro snowy summit savanna
image.alt.en: A wide snowy mountain above dry grassland
image.alt.vi: Ngọn núi rộng đỉnh phủ tuyết trên đồng cỏ khô
> [CẦN KIỂM] Ki-li-man-gia-rô cao khoảng năm nghìn tám trăm chín mươi lăm mét, khoảng ba độ vĩ nam; các vành đai từ chân lên đỉnh: đất trồng trọt, rừng mưa núi, đồng cỏ và cây bụi, hoang mạc núi cao, băng tuyết. Nguồn (chưa mở): NASA Earth Observatory, "Kilimanjaro"; UNESCO, "Kilimanjaro National Park". `fact` thẻ không trùng `fact` đoạn hai. Bài 7 (người B) dạy các đai trên một ngọn núi chung; thẻ này chỉ là một câu, cùng thứ tự đai với bài 7 (sửa 03/12 sau khi đọc ghi chú người B: rừng ở đai mây, không gọi là "rừng mưa").

## Ghi chú cho hoạ sĩ

- **Ảnh thật (mười hai):** `read_p2` xa-van Kenya (không thấy mây mưa); `read_p5` núi lửa tuyết Cô-tô-pa-xi gần xích đạo, chân núi đồng khô; năm lựa chọn q2 (đồng hoa mùa hè, cỏ sương giá, thảm lá thu, tấm băng, hàng dừa); bốn lựa chọn q3 (rừng thông tuyết, băng trôi, rừng lá rộng mùa hè, sông rừng nhiệt đới); thẻ thưởng Ki-li-man-gia-rô. Không người, không chữ, không logo, không trạm, không tàu.
- **Giấy cắt style E (SK-105):** `read_p1`, `read_p3`, `read_p4`; ba `think`; nền Chơi và năm thẻ Chơi; bốn lựa chọn w2; bốn thẻ từ q1; biểu đồ q4; hình câu hỏi mở. Dùng **quả cầu giấy cắt**, **bộ màu đới chung**, **biểu đồ khí hậu** theo Quy ước hình `_topic.md`.
- **Không bản đồ:** `read_p1`, bốn thẻ q1, hình câu hỏi mở là quả cầu tượng trưng (mảng đất không giống châu lục thật, dải đới thẳng); không đường bờ biển châu Á, Đông Nam Á.
- **Chuỗi cùng cảnh (luật khung 8):** ba `think` cùng khung tròn, cùng dáng núi; năm thẻ Chơi cùng khung, cùng đường chân trời; bốn thẻ q1 cùng quả cầu, chỉ khác dải sáng; bốn lựa chọn w2 cùng nền; ba biểu đồ `read_p4` và biểu đồ q4 cùng thang với bài 1.
- **Ảnh thật: mười hai. Hình vẽ (giấy cắt) mới: hai mươi hai** (ba đoạn; ba `think`; nền và năm thẻ Chơi; bốn w2; bốn q1; q4; câu hỏi mở). Dùng lại từ bài 2: một (`read_p3` cho w1).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu q5 (ẩn), từ `climate_zone` | 3 |
| `read_p2` | đoạn hai, hình câu q1 (ẩn) | 2 |
| `read_p4` | đoạn bốn, hình câu w2 (ẩn) | 2 |
| `read_p5` | đoạn năm, hình câu q6 (hiện), từ `altitude` | 3 |
| `arrange_polar`, `arrange_dry`, `arrange_tropical` | thẻ Chơi, lựa chọn q5 | 2 mỗi hình |
| `arrange_temperate` | thẻ Chơi, hình câu q2 (ẩn), lựa chọn q5 | 3 |
| `arrange_cold` | thẻ Chơi, hình câu q3 (ẩn) | 2 |
| `q1_tropical` | thẻ từ q1, từ `tropical` | 2 |
| `q1_temperate` | thẻ từ q1, từ `temperate` | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: hình w1 (mượn bài 2), bốn lựa chọn w2, bốn thẻ q1, năm lựa chọn q2, bốn lựa chọn q3, biểu đồ q4, bốn lựa chọn q5 (thẻ Chơi), `read_p5` (q6). Không ảnh nào hiện hai lần. `arrange_temperate` là hình câu q2 (ẩn) và lựa chọn q5 (hiện): hiện một lần; thẻ Chơi không phải "thẻ" trong lượt (luật 7 về lựa chọn và thẻ chỉ tính thẻ từ, thẻ xếp thứ tự của Quiz). Nếu máy báo `option_and_card`, đổi hình câu q2 sang `read_p3`.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` (w1, ôn `khi-hau-tren-trai-dat/vi-sao-xich-dao-nong`), `single_choice` (w2, ôn `khi-hau-tren-trai-dat/thoi-tiet-va-khi-hau`). Đọc: `read_passage` (năm đoạn, `stop.after: 4`, ba `think`, một `fact` ở đoạn hai, bốn từ in đậm), `word_list` (bốn từ core). Chơi: `arrange_board` `stack` (năm tầng, `fixed: arrange_s1`, bốn thẻ bé đặt, `background_image` năm trên sáu). Không thí nghiệm. Quiz: `fill_blank_bank` (bốn thẻ), `multi_choice` (năm lựa chọn, ba đúng), `single_choice` ×2, `true_false` ×2 (q6 lời Na). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `kilimanjaro` (`common`, bộ `climates`).
- **Tham chiếu:** `misconception: same_latitude_same_climate` (q6) → `_topic.md`. `recall_from.lesson`: bài 1, bài 2 chủ đề này (chạy `ids` theo thứ tự bài 1 → 2 → 3). w1 mượn hình `read_p3` bài 2.
- **Bold nhiều chữ:** `**climate zones**` (đoạn một) trỏ từ `climate_zone` (`term.en` "climate zone", đuôi -s).
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 45 · 46 · 45 · 41 · 44 = 221; câu Dừng lại nghĩ mười ba (hai câu); câu hỏi mở 12; câu mẫu 29; ý dài nhất 5. Câu EN dài nhất mười ba từ (đoạn bốn câu hai; câu q3, q5 câu một mười hai).
- **Giọng đọc:** VI không chữ số; nghe thử "đới", "ôn hoà", "Ki-li-man-gia-rô", "Cô-tô-pa-xi", "Bra-xin", "Công-gô", "Xa-ha-ra", "xa-van". EN nghe thử "temperate", "tropical", "altitude", "Kilimanjaro".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** zone, tropical, temperate, polar, altitude, savanna, inland, milder, frosty, iceberg, Kilimanjaro.
