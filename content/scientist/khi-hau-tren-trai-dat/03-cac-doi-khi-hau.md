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
1.en: Earth's climates sort into five zones, from hot and wet to icy.
1.vi: Khí hậu Trái Đất xếp thành năm đới, từ nóng ẩm tới băng giá.
2.en: Zones line up in order from the equator to the poles.
2.vi: Các đới xếp theo thứ tự từ xích đạo tới hai cực.
3.en: Mountains and seas can bend a zone's climate.
3.vi: Núi và biển có thể làm khí hậu của một đới lệch đi.
> K1–K16 (SK-138, 08/12): bậc viết lại chữ (nặng trượt: K1, K3, K5, K8, K10; không bỏ thuật ngữ đang ở Chơi, giữ thứ tự đoạn, Chơi, ảnh); trước trượt 9/16 (K1, K3, K5, K8, K10, K11, K13, K14, K15) → sau 0/16; K14 = 4 (climate zone, tropical, temperate, altitude); máy 5 / thật 4: nhãn "Temperate: mild" (thẻ `arrange_temperate`) bị máy đếm riêng, trùng gốc `temperate`; giữ nhãn vì "mild" giải nghĩa cho bé; pm nhận ở mức bài 08/12, không thêm vào danh sách chung. Nhận ở mức bài (tên nơi sống, địa danh, không core, Quiz không hỏi như khái niệm): polar (như "polar bear"), rainforest, savanna, Sahara, dry zone, cold zone. Bỏ chữ "desert" (K14: câu q4 nói "dry zone").
> Soát K5, K8, K10, K13: K5 trục dưới `## Đọc`, câu hỏi dẫn ở đoạn ba ("So how do zones line up from equator to poles?"), đoạn năm trả lời trục (quy luật và điều làm lệch nó), từ nối So (đoạn ba, năm), Then, Next. K8 ba ý 11·10·8 từ, không thuật ngữ nào, không dạng "X is called Y". K10 q2 chỉ hỏi hè ấm, đông mát, bốn mùa (đoạn ba), q3 chỉ hỏi mùa đông dài nhiều tuyết (đoạn ba), q5 theo đoạn bốn; không còn sương giá, lá rụng, rừng thông, "không khí giá buốt giữ ít nước". K13 mọi `explanation_*` có so/because; mọi câu EN ≤ 15 từ (đếm tay).
> Từ cụ thể tới trừu tượng: nơi nóng ẩm và nơi băng giá bé biết → năm đới theo thứ tự trên quả cầu → núi, biển làm lệch quy luật.
> Ghép ý chính với đoạn đọc (máy so câu đầu mỗi đoạn; đếm tay, máy kiểm lại): ý một ↔ đoạn một (earth, hot, wet, icy; "Earth has hot, wet places and icy places, with many in between."); ý hai ↔ đoạn ba (zone, line, equator, pole; "So how do zones line up from equator to poles?"); ý ba ↔ đoạn năm (mountain, sea, bend; "Mountains and seas can bend the pattern."). Giữ ghép [1, 3, 5] của `KeyPointPicturesTests`. Đoạn hai, bốn không ghép ý chính.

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
image.alt.en: Three climate graphs: tropical, dry and polar
image.alt.vi: Ba biểu đồ khí hậu: nhiệt đới, khô và vùng cực
hint.en: Remember the two rows of bars and what each one measures.
hint.vi: Em nhớ lại hai hàng cột và mỗi hàng đo điều gì.
explanation_correct.en: Yes. Blue bars show rain, so tall ones mean wet months.
explanation_correct.vi: Đúng rồi. Cột xanh lam cho biết mưa, nên cột cao là tháng mưa nhiều.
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

> Câu hỏi trục: What pattern do climates follow, and what bends it? · Khí hậu xếp theo quy luật nào, và điều gì làm lệch quy luật ấy?
> Viết lại 08/12 (SK-138, nháp AI). Năm đoạn, một trăm chín mươi tám từ EN (đếm tay: bốn mươi hai, bốn mươi bảy, bốn mươi, bốn mươi mốt, bốn mươi tám), mỗi câu tối đa mười hai từ (đoạn ba câu "Next come four seasons..." mười hai từ). Ký tự EN (bỏ `**`, đếm tay): khoảng 233 · 236 · 243 · 205 · 248; VI khoảng 228 · 235 · 233 · 215 · 252. Đoạn năm là đoạn sát nhất; dev đo lại, nếu tràn thì bỏ câu "Seaside places…".
> Mạch: nơi nóng ẩm và nơi băng giá, các nhà khoa học xếp thành năm đới → đới nhiệt đới (bắt đầu từ xích đạo, rừng mưa, xa-van) → các đới xếp thứ tự: khô, ôn hoà, lạnh, cực → biểu đồ khí hậu ba đới → trả lời trục: các đới là quy luật; núi, biển làm lệch quy luật.
> Dừng lại nghĩ sau đoạn bốn: núi gần xích đạo có gì trên đỉnh; đoạn năm trả lời. Không chấm (D6).
> Từ in đậm: climate zones (đoạn một), tropical (đoạn hai), temperate (đoạn ba), altitude (đoạn năm). Không in đậm `polar`, `dry`, `cold`.
> Hình: hai ảnh thật (xa-van, núi tuyết gần xích đạo) và ba hình giấy cắt (quả cầu năm dải, năm cảnh liền nhau, ba biểu đồ).

### read
id: c6ff1a60-f13a-47be-bf7a-1e2450ddcd7d
type: read_passage
version: 1
stop.after: 4
stop.question.en: Mount Kilimanjaro is very close to the equator. What is at its top?
stop.question.vi: Núi Ki-li-man-gia-rô ở rất gần xích đạo. Trên đỉnh núi có gì?

#### paragraph read_p1
text.en: Earth has hot, wet places and icy places, with many in between. Scientists sort all these climates into five main **climate zones**. Each zone has its own pattern of warmth and rain. Places in the same zone can be far apart, yet feel alike.
text.vi: Trái Đất có nơi nóng và ẩm, có nơi băng giá, và nhiều nơi ở giữa. Các nhà khoa học xếp mọi khí hậu ấy thành năm đới khí hậu chính. Mỗi đới có kiểu ấm và mưa riêng. Những nơi cùng một đới có thể ở rất xa nhau mà vẫn giống nhau.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung ngang 3:2 (khung đọc): quả cầu giấy cắt theo bộ mảnh chung (biển xanh, mảng đất tròn méo không giống châu lục thật) ở giữa khung, năm dải đới tượng trưng vắt ngang theo bộ màu đới chung (`_topic.md`): xanh lục đậm ở giữa, vàng cát, xanh lá non, xanh rêu thẫm, trắng xanh nhạt ở hai đầu; xích đạo là dải kem mảnh. Không đường bờ biển thật, không lưới kinh vĩ, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): globe climate zone bands illustration
image.alt.en: A globe striped with five coloured climate bands
image.alt.vi: Quả cầu có năm dải màu đới khí hậu
> [CẦN KIỂM] Năm nhóm khí hậu chính theo cách chia Köppen: nhiệt đới, khô, ôn hoà, lục địa (lạnh), cực. Tên VI "đới lạnh" cho nhóm lục địa là cách gọi đơn giản cho trẻ; người duyệt chuyên môn xem. Nguồn (chưa mở): Met Office, "Climate zones"; NOAA, "Köppen climate classification".

#### paragraph read_p2
text.en: Start at the equator, where the Sun is high. Near it, places are hot all year, and often wet. We call this band the **tropical** zone. Rainforests grow in the wettest parts. Others have a rainy and a dry season, like the African savanna.
text.vi: Hãy bắt đầu từ xích đạo, nơi Mặt Trời ở cao. Gần đó, các nơi nóng quanh năm và thường mưa nhiều. Ta gọi dải này là đới nhiệt đới. Rừng mưa mọc ở những nơi ẩm ướt nhất. Nơi khác có mùa mưa và mùa khô, như xa-van châu Phi.
image.brief: [ảnh] Xa-van châu Phi: cỏ xanh, vài cây keo tán bằng (Commons CC0, CC BY; hoặc ảnh cơ quan nhà nước phạm vi công cộng); không người, không xe, không con vật làm chủ thể, không chữ. Ảnh đã chọn: xa-van Kenya, đồi xanh, không thấy mây mưa nên alt không nói mây mưa. Từ khoá tìm ảnh (EN): African savanna acacia green grass
image.alt.en: Green savanna with flat-topped acacia trees
image.alt.vi: Xa-van xanh có những cây keo tán bằng
fact.en: Rainforests cover only a small part of the land. Yet over half of all land plant and animal kinds live there!
fact.vi: Rừng mưa chỉ phủ một phần nhỏ đất liền. Vậy mà hơn một nửa số loài cây và con vật trên cạn sống ở đó!
> [CẦN KIỂM] Rừng mưa nhiệt đới phủ khoảng sáu phần trăm diện tích đất liền nhưng là nơi sống của hơn một nửa số loài trên cạn. Nguồn (chưa mở): NASA Earth Observatory, "Tropical Rainforest"; Smithsonian, "Tropical rainforests". `fact` không trùng `fact` thẻ thưởng.

#### paragraph read_p3
text.en: So how do zones line up from equator to poles? First come dry zones, like the Sahara. Next come four seasons, warm summers and cool winters: the **temperate** zones. Then come cold zones, with long, snowy winters. Last are the icy polar zones.
text.vi: Vậy các đới xếp thế nào, từ xích đạo tới hai cực? Trước tiên là các đới khô, như Xa-ha-ra. Kế đó là bốn mùa, hè ấm và đông mát: các đới ôn hoà. Rồi tới các đới lạnh, mùa đông dài nhiều tuyết. Cuối cùng là các đới cực băng giá.
> Câu "Next come four seasons, warm summers and cool winters: the temperate zones." mười hai từ, một đồng vị ngữ (tả ý rồi mới tên, K3).
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung ngang 3:2: một dải cảnh liền nhau từ trái sang phải, chuyển dần không đường ranh gắt: rừng mưa xanh lục đậm → đồi cát vàng → đồng cỏ và cây lá rộng xanh lá non → rừng thông phủ tuyết xanh rêu thẫm → băng trắng xanh. Màu theo bộ màu đới chung. Chủ thể trong vùng an toàn giữa. Không mũi tên, không chữ, không bản đồ. Từ khoá tìm ảnh (EN): rainforest to polar ice landscape strip illustration
image.alt.en: Five landscapes in a row, from rainforest to ice
image.alt.vi: Năm cảnh nối nhau, từ rừng mưa tới băng tuyết
> [CẦN KIỂM] Đây là cách đơn giản hoá: dải sa mạc cận nhiệt khoảng mười lăm tới ba mươi lăm độ vĩ; đới ôn hoà khoảng ba mươi lăm tới năm mươi lăm độ; đới lạnh (lục địa) chủ yếu ở bán cầu bắc, vì bán cầu nam ít đất liền ở vĩ độ đó; đới cực quanh hai cực. Nguồn (chưa mở): NOAA, "Köppen climate classification"; Met Office, "Climate zones". Vì sao sa mạc nằm ở đó là của bài 5.

#### paragraph read_p4
text.en: Climate graphs show how zones differ. A tropical graph has tall orange bars and tall blue bars. A dry graph has tall orange bars but tiny blue bars. Little rain falls. A polar graph has short orange bars all year.
text.vi: Biểu đồ khí hậu cho thấy các đới khác nhau thế nào. Biểu đồ nhiệt đới có cột cam cao và cột xanh lam cao. Biểu đồ đới khô có cột cam cao nhưng cột xanh lam rất thấp. Rất ít mưa rơi. Biểu đồ vùng cực có cột cam thấp quanh năm.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung ngang 3:2: ba biểu đồ khí hậu giấy cắt nhỏ (Quy ước hình) đứng cạnh nhau, mỗi biểu đồ có một hình cảnh nhỏ phía trên (một cây rừng mưa, một đụn cát, một tảng băng). Số liệu gợi ý: Ma-nau (rừng mưa), Cai-rô (sa mạc), một trạm ven biển Nam Cực hay Bắc Cực (vùng cực). Cùng thang chiều cao, cùng vạch đáy với biểu đồ bài 1. Không chữ, không số. Từ khoá tìm ảnh (EN): three climate graphs comparison illustration
image.alt.en: Three climate graphs: tropical, dry and polar
image.alt.vi: Ba biểu đồ khí hậu: nhiệt đới, khô và vùng cực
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
text.en: Mountains and seas can bend the pattern. Higher up, the air is colder. That height is the **altitude**. So tall mountains near the equator can have snow. Seaside places have milder winters than inland ones. Zones are a pattern, not a perfect rule.
text.vi: Núi và biển có thể làm lệch quy luật ấy. Lên cao hơn, không khí lạnh hơn. Chiều cao ấy gọi là độ cao. Vì vậy núi cao gần xích đạo vẫn có thể có tuyết. Ven biển, mùa đông dịu hơn trong đất liền. Các đới là quy luật chung, không hoàn hảo.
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
label.en: Temperate: mild
label.vi: Đới ôn hoà: dịu mát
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
feedback.en: Dry zones come right after the hot, wet zone at the equator.
feedback.vi: Các đới khô đứng ngay sau đới nóng ẩm ở xích đạo.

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
explanation_correct.en: Yes. The tropical zone is hot and wet, so rainforests grow in its wettest parts.
explanation_correct.vi: Đúng rồi. Đới nhiệt đới nóng và ẩm, nên rừng mưa mọc ở nơi ẩm nhất.
explanation_wrong.en: The word is tropical. That zone is near the equator, so it is hot all year.
explanation_wrong.vi: Từ cần điền là nhiệt đới. Đới đó nằm gần xích đạo, nên nóng quanh năm.
> Soát K10: dựa trên đoạn 2 (tropical, rainforests grow in the wettest parts).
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
feedback.en: The temperate zone has cool winters, so it is not hot all year.
feedback.vi: Đới ôn hoà có mùa đông mát, nên không nóng quanh năm.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng quả cầu: chỉ hai dải ôn hoà (một ở mỗi bán cầu) sáng màu xanh lá non. Không chữ, không số. Từ khoá tìm ảnh (EN): globe temperate bands highlighted illustration
image.alt.en: A globe with two middle-latitude bands lit up
image.alt.vi: Quả cầu có hai dải ở vĩ độ giữa sáng lên

#### bank q1_polar
label.en: polar
label.vi: cực
feedback.en: The polar zone is icy, so it is not hot and wet.
feedback.vi: Đới cực băng giá, nên không nóng và ẩm.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng quả cầu: chỉ hai chỏm ở hai cực sáng màu trắng xanh. Không chữ, không số. Từ khoá tìm ảnh (EN): globe polar caps highlighted illustration
image.alt.en: A globe with its top and bottom caps lit up
image.alt.vi: Quả cầu có hai chỏm trên và dưới sáng lên

#### bank q1_dry
label.en: dry
label.vi: khô
feedback.en: The dry zone gets very little rain, so it is not wet.
feedback.vi: Đới khô rất ít mưa, nên không ẩm ướt.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng quả cầu: chỉ hai dải khô ở hai bên dải giữa sáng màu vàng cát. Không chữ, không số. Từ khoá tìm ảnh (EN): globe dry bands highlighted illustration
image.alt.en: A globe with two sandy bands lit up
image.alt.vi: Quả cầu có hai dải màu cát sáng lên

### q2
id: 3d888739-882b-4584-9bd9-3074e5d96d7e
format: multi_choice
version: 2
dok: 2
prompt.en: Which of these would you find in a temperate zone?
prompt.vi: Em sẽ gặp những điều nào ở một đới ôn hoà?
instruction.en: Pick the right answer or answers.
instruction.vi: Chọn đáp án đúng, có thể hơn một.
image.brief: Dùng lại hình `arrange_temperate`.
image.alt.en: Green meadow with broad-leaved trees
image.alt.vi: Đồng cỏ xanh có cây lá rộng
hint.en: Think about what changes through the year in mild places.
hint.vi: Em nghĩ xem ở nơi khí hậu dịu, điều gì đổi theo từng thời gian trong năm.
explanation_correct.en: Yes. Temperate zones have four seasons, so summers are warm and winters cool.
explanation_correct.vi: Đúng rồi. Đới ôn hoà có bốn mùa, nên hè ấm và đông mát.
explanation_wrong.en: Temperate zones have four seasons, with warm summers and cool winters.
explanation_wrong.vi: Đới ôn hoà có bốn mùa, với hè ấm và đông mát.
> Soát K10: dựa trên đoạn 3 ("four seasons, warm summers and cool winters: the temperate zones"; đới cực băng giá; đoạn 2 nóng quanh năm). Version 2: đổi nhãn hai lựa chọn đúng (sương giá, lá rụng không có trong đoạn đọc). DOK 2: phân loại năm cảnh theo đới (đoạn ba). `multi_choice` ba đáp án đúng trong năm lựa chọn (`_topic.md`: bài 2 hai, bài 3 ba, bài 4 một). Ba đáp án đúng khác hẳn nhau (đồng hoa, cỏ sương giá, thảm lá). Năm lựa chọn ảnh thật cùng khung dọc 4:5. Hình câu hỏi là thẻ Chơi (không là lựa chọn câu nào); app ẩn.

#### option q2_summer
correct: true
label.en: Warm summer days
label.vi: Những ngày hè ấm áp
image.brief: [ảnh] Đồng cỏ hoa dại nhiều màu dưới nắng hè, trời xanh, ở vùng ôn đới (Commons CC0, CC BY). Không người, không chữ. Từ khoá tìm ảnh (EN): summer wildflower meadow blue sky
image.alt.en: A meadow of wildflowers on a summer day
image.alt.vi: Đồng cỏ hoa dại trong một ngày hè

#### option q2_frost
correct: true
label.en: Cool winter days
label.vi: Những ngày đông mát
image.brief: [ảnh] Cận cảnh lá cỏ phủ sương giá trắng buổi sáng mùa đông (Commons CC0, CC BY). Không người, không chữ. Từ khoá tìm ảnh (EN): frost on grass winter morning close-up
image.alt.en: Grass covered in white frost
image.alt.vi: Cỏ phủ sương giá trắng

#### option q2_autumn
correct: true
label.en: Four seasons in a year
label.vi: Bốn mùa trong một năm
image.brief: [ảnh] Thảm lá vàng cam rụng trên nền rừng, vài lá đang rơi (Commons CC0, CC BY). Không người, không lối đi lát, không chữ. Từ khoá tìm ảnh (EN): autumn leaves on forest floor
image.alt.en: Orange leaves covering a forest floor
image.alt.vi: Lá cam phủ kín nền rừng

#### option q2_ice
correct: false
feedback.en: Thick summer ice fits the polar zone, so it is not temperate.
feedback.vi: Băng dày giữa mùa hè hợp với đới cực, nên không phải ôn hoà.
label.en: Thick ice in summer
label.vi: Mùa hè băng vẫn dày
image.brief: [ảnh] Một tấm băng dày trắng trải tới chân trời ở Grin-len hay Nam Cực (NASA, NOAA phạm vi công cộng). Không người, không trạm, không chữ. Từ khoá tìm ảnh (EN): ice sheet Greenland NASA
image.alt.en: A thick ice sheet stretching far away
image.alt.vi: Một tấm băng dày trải ra rất xa

#### option q2_hot
correct: false
feedback.en: A hot winter fits the tropical zone, not the temperate zone.
feedback.vi: Mùa đông mà vẫn nóng thì hợp với đới nhiệt đới, không phải ôn hoà.
label.en: Hot days in winter
label.vi: Mùa đông vẫn nóng
image.brief: [ảnh] Hàng dừa trên bãi cát nhiệt đới dưới nắng gắt, trời xanh (Commons CC0, CC BY). Không người, không ghế, không thuyền, không chữ. Từ khoá tìm ảnh (EN): palm trees tropical beach bright sun
image.alt.en: Palm trees under a hot, bright sky
image.alt.vi: Hàng dừa dưới bầu trời nắng gắt

### q3
id: 89645aef-05a0-47c6-a142-8805a94ebb4d
format: single_choice
version: 2
dok: 2
prompt.en: A place has short, cool summers and long, snowy winters. Which zone is it?
prompt.vi: Một nơi có mùa hè ngắn và mát, và mùa đông dài nhiều tuyết. Nơi đó thuộc đới nào?
image.brief: Dùng lại hình `arrange_cold`.
image.alt.en: Snowy pine forest under a grey sky
image.alt.vi: Rừng thông phủ tuyết dưới trời xám
hint.en: Think about how long winter lasts and how warm summer gets.
hint.vi: Em nghĩ xem mùa đông kéo dài bao lâu và mùa hè ấm tới mức nào.
explanation_correct.en: Yes. Winters this long and snowy mean a cold zone, not a mild one.
explanation_correct.vi: Đúng rồi. Mùa đông dài và nhiều tuyết nghĩa là đới lạnh, không phải đới dịu.
explanation_wrong.en: The answer is the cold zone, because its winters are long and snowy.
explanation_wrong.vi: Đáp án là đới lạnh, vì mùa đông ở đó dài và nhiều tuyết.
> Soát K10: dựa trên đoạn 3 ("Then come cold zones, with long, snowy winters"). Version 2: bỏ "pine forests" khỏi câu hỏi (không có trong đoạn đọc). DOK 2: phân loại một nơi theo đặc điểm (đoạn ba). Câu hỏi hai câu, mười hai và bốn từ. Bốn lựa chọn ảnh thật cùng khung dọc 4:5, khác ảnh câu q2. Hình câu hỏi là thẻ Chơi; app ẩn.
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
feedback.en: The polar zone stays icy all year, so it has no cool summers.
feedback.vi: Đới cực băng giá quanh năm, nên không có mùa hè mát.
label.en: The polar zone
label.vi: Đới cực
image.brief: [ảnh] Những tảng băng trôi trên biển vùng cực xanh thẫm (NOAA, NASA phạm vi công cộng). Không người, không tàu, không chữ. Từ khoá tìm ảnh (EN): icebergs floating polar sea NOAA
image.alt.en: Icebergs floating on a cold, dark sea
image.alt.vi: Những tảng băng trôi trên biển lạnh sẫm màu

#### option q3_temperate
correct: false
feedback.en: Temperate summers are warm and winters cool, so this place does not fit.
feedback.vi: Đới ôn hoà có hè ấm và đông mát, nên nơi này không hợp.
label.en: The temperate zone
label.vi: Đới ôn hoà
image.brief: [ảnh] Rừng cây lá rộng xanh mướt mùa hè, nắng xuyên tán (Commons CC0, CC BY). Không người, không lối đi, không chữ. Từ khoá tìm ảnh (EN): green broadleaf forest summer
image.alt.en: A leafy green forest in summer
image.alt.vi: Khu rừng lá xanh mùa hè

#### option q3_tropical
correct: false
feedback.en: The tropical zone is hot all year, so it has no snowy winter.
feedback.vi: Đới nhiệt đới nóng quanh năm, nên không có mùa đông nhiều tuyết.
label.en: The tropical zone
label.vi: Đới nhiệt đới
image.brief: [ảnh] Một con sông nâu chảy giữa rừng nhiệt đới rậm rạp, trời nắng (Commons CC0, CC BY); khác ảnh thẻ thưởng bài 2. Không người, không thuyền, không chữ. Từ khoá tìm ảnh (EN): river through tropical forest sunny
image.alt.en: A warm river winding through a tropical forest
image.alt.vi: Dòng sông ấm uốn qua rừng nhiệt đới

### q4
id: 3343be3e-029e-4467-9fa7-a9a85476f773
format: true_false
version: 2
dok: 2
prompt.en: This climate graph shows a dry zone.
prompt.vi: Biểu đồ khí hậu này là của một đới khô.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung ngang 4:3: biểu đồ khí hậu giấy cắt theo Quy ước hình (cùng thang với biểu đồ bài 1), số liệu gợi ý Cai-rô: mười hai cột cam cao (cao nhất ở giữa năm), mười hai cột xanh lam gần như không có, chỉ vài mẩu rất thấp ở các tháng đầu năm. Không chữ, không số, không biểu tượng cảnh (khác `read_p4`). Từ khoá tìm ảnh (EN): climate graph hot dry desert illustration
image.alt.en: A climate graph with orange and blue bars
image.alt.vi: Một biểu đồ khí hậu có cột cam và cột xanh lam
answer: true
hint.en: Look at how tall the blue bars are.
hint.vi: Em nhìn xem các cột xanh lam cao tới đâu.
explanation_correct.en: Yes. Tiny blue bars mean very little rain, so this is a dry zone.
explanation_correct.vi: Đúng rồi. Cột xanh lam rất thấp nghĩa là rất ít mưa, nên đây là đới khô.
explanation_wrong.en: It is true. Almost no blue bars means almost no rain, so it is dry.
explanation_wrong.vi: Câu này đúng. Gần như không có cột xanh lam nghĩa là gần như không mưa, nên đó là đới khô.
feedback_false.en: The tiny blue bars show almost no rain, so this is a dry zone.
feedback_false.vi: Cột xanh lam rất thấp cho thấy gần như không mưa, nên đây là đới khô.
> Soát K10: dựa trên đoạn 4 ("A dry graph has tall orange bars but tiny blue bars"). Version 2: câu nói "dry zone" thay "desert" (K14). DOK 2: đọc biểu đồ khí hậu (kỹ năng của chủ đề). `alt` không nói "khô" để không lộ đáp án.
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
explanation_correct.en: Yes. Short orange bars all year mean cold all year, so it is polar.
explanation_correct.vi: Đúng rồi. Cột cam thấp quanh năm nghĩa là lạnh quanh năm, nên đó là đới cực.
explanation_wrong.en: The answer is the polar zone, because its orange bars are short all year.
explanation_wrong.vi: Đáp án là đới cực, vì cột cam của nó thấp quanh năm.
> Soát K10: dựa trên đoạn 4 ("A polar graph has short orange bars all year"); bỏ ý "không khí giá buốt giữ ít nước" (không có trong đoạn đọc).
> DOK 3 "bằng chứng nào quyết định": cột xanh lam thấp dễ kéo bé về "đới khô"; bé phải dùng cột cam (đoạn bốn) để loại. Câu hỏi hai câu, mười hai và sáu từ. Bốn lựa chọn là bốn thẻ Chơi (giấy cắt, vuông 1:1 đặt vào khung lựa chọn 4:5); thẻ Chơi không nằm trong lượt nên mỗi hình hiện một lần. Hình câu hỏi app ẩn.
> [CẦN KIỂM] Vùng cực rất ít mưa tuyết (nội địa Nam Cực là một sa mạc lạnh). Bài này không nói ý đó (bài 5 của chủ đề); câu hỏi chỉ dựa vào cột cam. Nguồn (chưa mở): NSIDC, "Antarctica climate"; NOAA, "Polar climate".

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
version: 2
dok: 3
misconception: same_latitude_same_climate
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: A seaside town and an inland town just as far north have different winters.
statement.vi: Một thị trấn ven biển và một thị trấn xa biển cùng vĩ độ có mùa đông khác nhau.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: true
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Three climate graphs: tropical, dry and polar
image.alt.vi: Ba biểu đồ khí hậu: nhiệt đới, khô và vùng cực
hint.en: Think about what the sea does to a town beside it.
hint.vi: Em nghĩ xem biển làm gì cho một thị trấn nằm sát bên.
explanation_correct.en: Seaside winters are milder than inland ones, so towns just as far north can differ.
explanation_correct.vi: Mùa đông ven biển dịu hơn nơi xa biển, nên cùng vĩ độ vẫn khác nhau.
explanation_wrong.en: It is true. The sea makes winters milder, so latitude is not the whole story.
explanation_wrong.vi: Câu này đúng. Biển làm mùa đông dịu hơn, nên vĩ độ không quyết định hết.
> Soát K10: dựa trên đoạn 5 (nơi ven biển có mùa đông dịu hơn nơi sâu trong đất liền); "latitude" đã học ở bài 2.
feedback_false.en: Think about the sea. It makes winters milder for places beside it.
feedback_false.vi: Em nghĩ tới biển. Biển làm mùa đông ở nơi sát bên dịu hơn.
> DOK 3: kiểm ý sai `same_latitude_same_climate`. SK-192: lời Na đổi sang câu Đúng (bé mang ý sai sẽ cãi "cùng vĩ độ thì mùa đông như nhau"). Ba biểu đồ `read_p4`: trung tính, không lộ đáp án. `version` 2.
> [CẦN KIỂM] Ở cùng vĩ độ, mùa đông ven biển thường dịu hơn sâu trong đất liền; lời Na nói về một cặp thị trấn điển hình và viết là "khác nhau" không kèm "thường".

## Câu hỏi mở

> Câu "Vì sao…" (DOK 3), nối bài 2 (nắng thẳng, nắng xiên, vĩ độ) với ý chính hai (các đới thành dải). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: a691fb89-9747-403d-8ba0-9003f117567e
type: open_response
version: 1
dok: 3
prompt.en: Why do climate zones line up from the equator to the poles?
prompt.vi: Vì sao các đới khí hậu xếp theo thứ tự từ xích đạo tới hai cực?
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

> Bốn từ core (climate zone, tropical, temperate, altitude; Scientist ba tới năm), cả bốn in đậm một lần ở phần Đọc. Không lặp từ core bài trước (`climate`, `latitude`). SK-138: bỏ chữ `desert` khỏi bài (K14).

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
example.en: At a high altitude, the air is cold.
example.vi: Ở độ cao lớn, không khí lạnh.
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
fact.en: On the way up, you pass farms, cloud forest, bushes and bare rock, then ice!
fact.vi: Trên đường leo lên, em đi qua ruộng vườn, rừng mây mù, bụi cây, đá trơ, rồi tới băng!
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
| `read_p4` | đoạn bốn, hình câu w2 (ẩn), hình câu q6 (hiện) | 3 |
| `read_p5` | đoạn năm, từ `altitude` | 2 |
| `arrange_polar`, `arrange_dry`, `arrange_tropical` | thẻ Chơi, lựa chọn q5 | 2 mỗi hình |
| `arrange_temperate` | thẻ Chơi, hình câu q2 (ẩn), lựa chọn q5 | 3 |
| `arrange_cold` | thẻ Chơi, hình câu q3 (ẩn) | 2 |
| `q1_tropical` | thẻ từ q1, từ `tropical` | 2 |
| `q1_temperate` | thẻ từ q1, từ `temperate` | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: hình w1 (mượn bài 2), bốn lựa chọn w2, bốn thẻ q1, năm lựa chọn q2, bốn lựa chọn q3, biểu đồ q4, bốn lựa chọn q5 (thẻ Chơi), `read_p4` (q6). Không ảnh nào hiện hai lần. `arrange_temperate` là hình câu q2 (ẩn) và lựa chọn q5 (hiện): hiện một lần; thẻ Chơi không phải "thẻ" trong lượt (luật 7 về lựa chọn và thẻ chỉ tính thẻ từ, thẻ xếp thứ tự của Quiz). Nếu máy báo `option_and_card`, đổi hình câu q2 sang `read_p3`.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` (w1, ôn `khi-hau-tren-trai-dat/vi-sao-xich-dao-nong`), `single_choice` (w2, ôn `khi-hau-tren-trai-dat/thoi-tiet-va-khi-hau`). Đọc: `read_passage` (năm đoạn, `stop.after: 4`, ba `think`, một `fact` ở đoạn hai, bốn từ in đậm), `word_list` (bốn từ core). Chơi: `arrange_board` `stack` (năm tầng, `fixed: arrange_s1`, bốn thẻ bé đặt, `background_image` năm trên sáu). Không thí nghiệm. Quiz: `fill_blank_bank` (bốn thẻ), `multi_choice` (năm lựa chọn, ba đúng), `single_choice` ×2, `true_false` ×2 (q6 lời Na). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `kilimanjaro` (`common`, bộ `climates`).
- **Tham chiếu:** `misconception: same_latitude_same_climate` (q6) → `_topic.md`. `recall_from.lesson`: bài 1, bài 2 chủ đề này (chạy `ids` theo thứ tự bài 1 → 2 → 3). w1 mượn hình `read_p3` bài 2.
- **Bold nhiều chữ:** `**climate zones**` (đoạn một) trỏ từ `climate_zone` (`term.en` "climate zone", đuôi -s).
- **Số từ (đếm tay, máy đếm lại; SK-138):** năm đoạn 42 · 47 · 40 · 41 · 48 = 218; câu Dừng lại nghĩ mười ba (hai câu); câu hỏi mở 12; câu mẫu 29; ý dài nhất 11. Câu đọc dài nhất mười hai từ.
- **SK-138:** q2 version 2 (nhãn `q2_frost` thành "Cool winter days", `q2_autumn` thành "Four seasons in a year"; ảnh sương giá và lá rụng giữ, designer có thể thay `q2_autumn` bằng cây bốn mùa như `q2_season` bài 2); q3 version 2 (bỏ rừng thông khỏi câu hỏi); q4 version 2 (câu nói "dry zone"). Từ vựng giữ bốn từ, không đổi id.
- **Giọng đọc:** VI không chữ số; nghe thử "đới", "ôn hoà", "Ki-li-man-gia-rô", "Cô-tô-pa-xi", "Bra-xin", "Công-gô", "Xa-ha-ra", "xa-van". EN nghe thử "temperate", "tropical", "altitude", "Kilimanjaro".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** zone, tropical, temperate, polar, altitude, savanna, inland, milder, frosty, iceberg, Kilimanjaro.
