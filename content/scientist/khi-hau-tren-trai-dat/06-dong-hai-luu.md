---
id: 36881a97-3ae4-4a46-b0ea-7da3394d638b
topic: khi-hau-tren-trai-dat
slug: dong-hai-luu
order: 6
stage: apply
est_minutes: 15
sensitive: false
archived: false
ai_draft: true
thinking_tool: feedback_loop
---

## Tiêu đề
en: Ocean currents
vi: Dòng hải lưu
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (bài 6).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-105, ngày 03/12/2026 (người B, soạn bài 5–7). Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can explain how ocean currents move heat around the world and change climates.
vi: Em giải thích được dòng hải lưu chở hơi ấm đi khắp thế giới và làm khí hậu khác đi như thế nào.
> Stage `apply`: áp ý "nắng làm vùng nhiệt đới nóng, hai cực lạnh" (bài 2, 3) và "không khí lạnh giữ ít hơi nước" (bài 5) vào biển. Góc Scientist: dòng mặt do gió đẩy, xoay thành vòng lớn → bằng chứng (hạt trôi qua đại dương) → dòng nóng chở hơi ấm về phía cực (Na Uy so với Ca-na-đa) → dòng lạnh làm bờ biển khô (A-ta-ca-ma, nối bài 5) → nước lạnh và mặn chìm ở gần cực, thành dòng sâu chảy rất chậm quanh Trái Đất.
> G4: Discoverer *Đại dương* chưa dạy dòng hải lưu (`_topic.md`); Discoverer *Sông hồ* bài 7 có từ `current` (dòng chảy trong sông), bài này dùng từ ghép `ocean current`, không trùng. Discoverer *Đại dương* bài 3 dạy sóng và thuỷ triều: bài này nhắc hai từ đó ở câu q2 làm lựa chọn sai, không dạy lại. Discoverer *Nước đổi dạng* bài 7 dạy băng nổi: thí nghiệm dùng đúng ý đó (đá nổi, nước tan từ đá thì chìm).
> G5: ví dụ khắp thế giới (Đại Tây Dương, Na Uy, Ca-na-đa, Nam Mỹ, châu Nam Cực ở câu q2); không xoay quanh Việt Nam. **Không bản đồ dòng hải lưu thật** (luật cứng: không bản đồ khu vực có châu Á, Đông Nam Á, Biển Đông): vòng dòng chảy vẽ trên mặt cắt đại dương tượng trưng; ảnh vệ tinh chỉ dùng vùng biển xa châu Á.
> Không dạy: lực Co-ri-ô-lít, tên các vòng hoàn lưu, nước trồi như thuật ngữ, El Niño, dòng chảy chậm lại hay "ngừng" (thuộc chủ đề biến đổi khí hậu, Scientist #9).

## Ý chính
1.en: Ocean currents are huge rivers of water that flow through the sea.
1.vi: Dòng hải lưu là những dòng sông nước khổng lồ chảy trong biển.
2.en: Warm currents carry heat towards the poles, and cold currents cool the coasts they pass.
2.vi: Dòng hải lưu nóng chở hơi ấm về phía hai cực, còn dòng hải lưu lạnh làm mát những bờ biển nó chảy qua.
3.en: Cold, salty water sinks near the poles and creeps slowly through the deep ocean.
3.vi: Nước lạnh và mặn chìm xuống ở gần hai cực rồi bò chậm qua đáy đại dương sâu.
> Từ cụ thể tới trừu tượng: dòng chảy nhìn thấy được trên mặt biển → dòng chở hơi ấm, làm đổi khí hậu → dòng sâu vô hình nối cả Trái Đất. Câu EN mười hai, mười lăm, mười bốn từ.
> Ghép ý chính với **câu đầu** đoạn đọc (đếm tay, dev chạy `validate --key-points`): ý một ↔ đoạn một ("Ocean currents are like huge rivers flowing through the sea.": ocean, current, huge, river, flow, sea); ý hai ↔ đoạn ba ("Warm currents carry heat from the tropics towards the poles.": warm, current, carry, heat, towards, pole); ý ba ↔ đoạn năm ("Near the poles, sea water gets very cold and salty, so it sinks.": near, pole, water, cold, salty, sink). Đoạn hai chung với ý một hai từ (current, ocean), ít hơn đoạn một; đoạn bốn chung với ý hai bốn từ (cold, current, pole, towards), ít hơn đoạn ba.

## Khởi động

> Hai câu `true_false`, một Sai một Đúng, DOK một. w1 ôn bài 5 (vùng bóng mưa; nền cho đoạn bốn "bờ biển khô"), w2 ôn bài 3 (vùng gần xích đạo nóng quanh năm; nền cho đoạn ba "dòng nóng từ vùng nhiệt đới"). Giãn cách: bài 5 khoảng một ngày, bài 3 khoảng ba ngày.
> Người A đổi slug bài 3 thì sửa `recall_from`. Nếu bài 3 có hình hợp (vùng nhiệt đới nắng ấm), designer đổi w2 sang "Dùng lại hình …".

### w1
id: 384afd90-2d40-404b-b061-20b4b1fa392a
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: khi-hau-tren-trai-dat/sa-mac-hinh-thanh
prompt.en: The land behind a tall mountain often gets lots of rain.
prompt.vi: Vùng đất phía sau một ngọn núi cao thường có nhiều mưa.
image.brief: Dùng lại hình `q5` ở bài `khi-hau-tren-trai-dat/sa-mac-hinh-thanh`.
image.alt.en: An island with tall mountains and wind from one side
image.alt.vi: Hòn đảo có núi cao, gió thổi vào từ một phía
answer: false
hint.en: Think about where wet wind drops its rain.
hint.vi: Em nghĩ xem gió ẩm đổ mưa ở đâu.
explanation_correct.en: Right. Wet wind rains on the near side, so the land behind stays dry.
explanation_correct.vi: Đúng vậy. Gió ẩm đổ mưa ở phía trước núi, nên vùng đất phía sau vẫn khô.
explanation_wrong.en: It is false. The land behind a mountain is often in a rain shadow.
explanation_wrong.vi: Câu này sai. Vùng đất phía sau núi thường nằm trong vùng bóng mưa.
feedback_true.en: The air drops its rain going up the mountain. It comes down the far side dry.
feedback_true.vi: Không khí đổ mưa khi leo lên núi. Nó đi xuống phía bên kia thì đã khô.
> Hình là mặt cắt hòn đảo chưa có mây mưa (hình câu q5 bài 5; trong bài 5 app ẩn hình này, nên đây là lần hiện đầu tiên). `alt` không lộ đáp án. Đáp án Sai: `explanation_correct` đứng một mình (thẻ ôn).

### w2
id: 5e6463bc-3184-496d-81a8-7d5bb171beb1
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: khi-hau-tren-trai-dat/cac-doi-khi-hau
prompt.en: Places near the equator are warm all year round.
prompt.vi: Những nơi gần xích đạo ấm áp quanh năm.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung ngang: một bờ biển nhiệt đới, biển xanh ngọc, rừng cây xanh đậm trên bờ, Mặt Trời vàng ở cao gần đỉnh khung. Không người, không thuyền, không nhà, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): tropical coast sun high illustration
image.alt.en: A forest beside a warm sea, the Sun high above
image.alt.vi: Rừng xanh bên biển ấm, Mặt Trời ở trên cao
answer: true
hint.en: Think about how the sunlight hits the equator.
hint.vi: Em nghĩ xem nắng chiếu xuống xích đạo thế nào.
explanation_correct.en: Yes. Strong, direct sunlight keeps the tropics warm all year.
explanation_correct.vi: Đúng rồi. Nắng chiếu thẳng và mạnh giữ cho vùng nhiệt đới ấm quanh năm.
explanation_wrong.en: It is true. Near the equator, the Sun shines strongly all year.
explanation_wrong.vi: Câu này đúng. Gần xích đạo, nắng chiếu mạnh suốt cả năm.
feedback_false.en: Near the equator, sunlight hits straight on all year, so it stays warm.
feedback_false.vi: Gần xích đạo, nắng chiếu thẳng xuống quanh năm, nên trời luôn ấm.
> Chữ "tropics" · "vùng nhiệt đới" theo bài 3 (người A); người A dùng chữ khác thì sửa đoạn ba và câu này cho khớp.

## Đọc

> Năm đoạn, hai trăm mười tám từ EN (đếm tay 03/12: bốn mươi hai, ba mươi chín, bốn mươi ba, bốn mươi tư, năm mươi), mỗi câu tối đa mười bốn từ. Ký tự EN (bỏ `**`, `{key}`, đếm tay): khoảng 238 · 230 · 252 · 232 · 249, dài nhất đoạn ba khoảng hai trăm năm mươi hai. VI khoảng 248 · 245 · 258 · 235 · 239, dài nhất đoạn ba khoảng hai trăm năm mươi tám. Dưới mức soạn 290 / 270. Máy đếm lại.
> Mạch: dòng hải lưu như sông trong biển, gió đẩy, xoay vòng → bằng chứng: hạt cây nhiệt đới trôi tới Na Uy → dòng nóng Gơn-xtrim giữ cảng Na Uy không đóng băng, Ca-na-đa gần xích đạo hơn mà biển đóng băng → dòng lạnh làm bờ tây Nam Mỹ khô (nối bài 5) → nước lạnh, mặn chìm ở gần cực, dòng sâu đi quanh Trái Đất khoảng một nghìn năm.
> Dừng lại nghĩ sau đoạn bốn: nước biển gần cực rất lạnh và mặn thì làm gì; đoạn năm và thí nghiệm trả lời. Không chấm (D6).
> Từ in đậm: ocean current (đoạn một), warm current (đoạn ba), cold current (đoạn bốn), deep current (đoạn năm).
> Hình: bốn ảnh thật (xoáy nước trên biển từ vũ trụ; hạt cây trôi dạt trên bãi; vịnh Na Uy mùa đông không đóng băng; bờ sa mạc A-ta-ca-ma bên biển lạnh) và một sơ đồ giấy cắt (mặt cắt đại dương, nước chìm ở cực, bò dọc đáy).

### read
id: c72c955b-e21f-4cec-8d47-b943df259f35
type: read_passage
version: 1
stop.after: 4
stop.question.en: Water near the poles gets very cold and salty. What do you think it does?
stop.question.vi: Nước biển gần hai cực rất lạnh và rất mặn. Em nghĩ nước sẽ làm gì?

#### paragraph read_p1
text.en: **Ocean currents**{ocean_current} are like huge rivers flowing through the sea. Some carry more water than all the rivers on land put together. Steady winds push the surface water along, day after day. In each ocean, the currents swirl round in giant loops.
text.vi: Dòng hải lưu giống những dòng sông khổng lồ chảy trong biển. Có dòng chở nhiều nước hơn tất cả sông trên đất liền cộng lại. Gió thổi đều đẩy lớp nước mặt đi, ngày này qua ngày khác. Trong mỗi đại dương, các dòng hải lưu xoay thành những vòng lớn.
image.brief: [ảnh] Ảnh vệ tinh NASA (phạm vi công cộng, ví dụ NASA Earth Observatory, Landsat hay MODIS): mặt biển xanh lam có những xoáy, vệt xanh lục và ngọc (sinh vật phù du) cuộn theo dòng chảy, **không thấy đất liền** (hoặc chỉ một mép đất không phải châu Á). Vùng biển: Đại Tây Dương, Nam Đại Dương hay biển Ba-ren; **không** ảnh vùng biển châu Á, Đông Nam Á, Biển Đông. Không chữ, không thang màu, không lưới. Từ khoá tìm ảnh (EN): NASA phytoplankton swirls ocean eddies satellite
image.alt.en: Green and blue swirls on the sea, seen from space
image.alt.vi: Những xoáy xanh lục và xanh lam trên biển, nhìn từ vũ trụ
> [CẦN KIỂM] (1) Dòng hải lưu mặt chủ yếu do gió thổi đều (gió mậu dịch, gió tây) đẩy; trong mỗi đại dương lớn, dòng mặt xoay thành vòng lớn (vòng hoàn lưu). (2) Dòng Gơn-xtrim chở lượng nước lớn hơn mọi con sông trên Trái Đất cộng lại (khoảng ba mươi tới một trăm năm mươi triệu mét khối mỗi giây so với khoảng một triệu mét khối mỗi giây của mọi sông). Nguồn (chưa mở): NOAA Ocean Service, "What is the Gulf Stream?", https://oceanservice.noaa.gov/facts/gulfstream.html ; NOAA Ocean Service, "Ocean currents" (Education); NASA Earth Observatory, "Ocean eddies". Chữ cho trẻ không nêu số, không dạy tên "vòng hoàn lưu".

#### paragraph read_p2
text.en: Currents can carry floating things across a whole ocean. Seeds from tropical forests can float for months. Some wash up on beaches thousands of kilometres away, as far north as Norway. Where they land shows where the water flowed.
text.vi: Dòng hải lưu có thể chở vật nổi đi qua cả một đại dương. Hạt của cây rừng nhiệt đới có thể trôi nổi hàng tháng trời. Có hạt dạt vào bãi biển cách xa hàng nghìn ki-lô-mét, lên tận Na Uy ở phía bắc. Nơi hạt dạt vào cho biết nước đã chảy về đâu.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung ngang 3:2 (khung đọc): một hạt cây to, nâu bóng, hình tim hay hình đĩa (hạt "đậu biển") nằm trên cát ướt, mép sóng trắng ở một bên, vài mảnh rong. Không tay, không người, không thước, không mũi tên, không chữ. (Đổi từ ảnh thật 04/12: không có ảnh hợp lệ hạt trôi dạt trên cát, chỉ có hạt cầm tay, bày trên bàn hay đã nảy mầm.) Từ khoá tìm ảnh (EN): sea bean seed on wet sand illustration
image.alt.en: A big, shiny brown seed on wet sand
image.alt.vi: Một hạt cây to, nâu bóng trên cát ướt
> [CẦN KIỂM] Hạt "đậu biển" (sea bean, ví dụ *Entada gigas*) từ vùng Ca-ri-bê, Trung Mỹ trôi theo dòng Gơn-xtrim và dòng Bắc Đại Tây Dương, dạt vào bờ Ai-len, Anh, Na Uy; hạt trôi được hơn một năm. Nguồn (chưa mở): Natural History Museum (London), "Sea beans"; Gunn & Dennis, *World Guide to Tropical Drift Seeds and Fruits* (sách); Encyclopaedia Britannica, "Entada". Chữ cho trẻ nói "for months", không nêu tên loài.

#### paragraph read_p3
text.en: **Warm currents**{warm_current} carry heat from the tropics towards the poles. The warm Gulf Stream flows across the Atlantic towards Europe. Its warmth keeps harbours in northern Norway free of ice all winter. Yet in Canada, much closer to the equator, the sea freezes.
text.vi: Dòng hải lưu nóng chở hơi ấm từ vùng nhiệt đới về phía hai cực. Dòng nóng Gơn-xtrim chảy qua Đại Tây Dương về phía châu Âu. Nhờ hơi ấm ấy, các cảng ở miền bắc Na Uy không đóng băng suốt mùa đông. Còn ở Ca-na-đa, dù gần xích đạo hơn nhiều, biển lại đóng băng.
image.brief: [ảnh] Một vịnh hẹp (fi-o) ở miền bắc Na Uy mùa đông: núi phủ tuyết trắng hai bên, **mặt nước xanh sẫm không đóng băng**, trời xanh nhạt hay ánh hồng buổi trưa mùa đông. Commons CC0 hay CC BY (không CC BY-SA); không người, không thuyền có tên, không nhà làm chủ thể, không biển hiệu, không chữ. Ảnh đúng mùa đông (tuyết tới mép nước) và đúng miền bắc Na Uy (Lofoten, Tromsø, Finnmark), ghi nơi chụp ở `note`. Từ khoá tìm ảnh (EN): northern Norway fjord winter snow open water
image.alt.en: Snowy mountains beside open, unfrozen sea water
image.alt.vi: Núi phủ tuyết bên mặt biển không đóng băng
> [CẦN KIỂM] (1) Dòng Gơn-xtrim nối sang dòng Bắc Đại Tây Dương và dòng Na Uy, chở nước ấm lên phía bắc; nhờ đó các cảng miền bắc Na Uy (ví dụ Hammerfest, khoảng bảy mươi độ vĩ bắc) không đóng băng mùa đông. (2) Bờ biển La-bra-đo (Ca-na-đa, khoảng năm mươi hai tới sáu mươi độ vĩ bắc) có băng biển mùa đông. (3) Mức góp phần của dòng biển và của gió tây vào mùa đông ấm của Tây Âu còn được bàn; câu chữ chỉ nói về cảng không đóng băng. Nguồn (chưa mở): NOAA Ocean Service, "What is the Gulf Stream?"; Norwegian Polar Institute / Havforskningsinstituttet, "The Norwegian Atlantic Current"; Encyclopaedia Britannica, "Labrador Current". Tên VI "Gơn-xtrim" theo sách địa lí phổ thông; người duyệt chốt.

#### paragraph read_p4
text.en: **Cold currents**{cold_current} flow from the poles towards the equator. One runs north along the west coast of South America. It chills the air above it, so few rain clouds form. This helps make the Atacama Desert one of the driest places on Earth.
text.vi: Dòng hải lưu lạnh chảy từ hai cực về phía xích đạo. Một dòng chảy lên phía bắc dọc bờ tây Nam Mỹ. Nó làm lạnh không khí phía trên, nên ít mây mưa hình thành. Vì thế, sa mạc A-ta-ca-ma là một trong những nơi khô nhất Trái Đất.
image.brief: [ảnh] Bờ biển sa mạc A-ta-ca-ma (Chi-lê): vách đá, đồi cát nâu trơ trụi không cây đổ xuống sát mặt biển xám xanh lạnh, có thể có dải sương mù thấp trên biển. Commons CC0, CC BY hay ESO (chỉ khi trang ghi CC BY 4.0); không người, không đường, không nhà, không thuyền, không chữ. **Khác** ảnh thẻ thưởng `atacama` của bài 5 (đây là bờ biển, thẻ kia là thung lũng trong đất liền). Từ khoá tìm ảnh (EN): Atacama Desert coast Pacific cliffs Chile
image.alt.en: Bare desert cliffs beside a cold, grey sea
image.alt.vi: Vách đá sa mạc trơ trụi bên biển xám lạnh
> [CẦN KIỂM] (1) Dòng biển lạnh Pê-ru (Humboldt) chảy lên phía bắc dọc bờ tây Nam Mỹ, làm lạnh lớp không khí sát mặt biển, không khí ổn định, ít mây mưa (có sương mù). (2) Cùng với khí chìm và vùng bóng mưa của dãy An-đét, điều này làm A-ta-ca-ma là một trong những sa mạc không phải vùng cực khô nhất. Nguồn (chưa mở): NOAA, "Humboldt Current"; Encyclopaedia Britannica, "Atacama Desert", "Peru Current". Chữ cho trẻ nói "helps make" (một trong vài lý do); bài 5 đoạn hai, bốn có hai lý do kia. Không dạy tên "Humboldt", "nước trồi".

#### think read_think_sink
label.en: It sinks to the ocean floor
label.vi: Nước chìm xuống đáy đại dương
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung tròn, mặt cắt biển gần cực: mép băng trắng ở trên bên trái, nước xanh lam; một dải nước xanh sẫm hơn đi từ mặt biển chìm xuống đáy (vẽ bằng nhiều bản nối nhau, bản trên mờ hơn). Ba lựa chọn Dừng lại nghĩ cùng khung tròn, cùng mặt cắt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): cold water sinking near ice cross section illustration
image.alt.en: Dark, cold water sinking down beside the ice
image.alt.vi: Dải nước lạnh sẫm màu chìm xuống cạnh băng
> Hình này là đáp án đúng; vẽ khác thẻ Chơi `arrange_sink` (thẻ vuông) và `read_p5` (khung ngang cả đại dương) để không trùng ảnh.

#### think read_think_float
label.en: It floats on top
label.vi: Nước nổi lên trên mặt
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn: dải nước xanh sẫm nằm thành một lớp mỏng sát mặt biển, không chìm. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dark water layer at sea surface illustration
image.alt.en: A thin, dark layer of water at the surface
image.alt.vi: Một lớp nước sẫm màu mỏng sát mặt biển

#### think read_think_freeze
label.en: It freezes solid to the bottom
label.vi: Đông cứng tới tận đáy
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn: cả cột nước từ mặt xuống đáy là băng trắng xanh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): sea frozen solid to the bottom illustration
image.alt.en: The sea frozen into ice all the way down
image.alt.vi: Biển đông thành băng tới tận đáy
> Ba hình là kết quả, không chấm; đoạn năm trả lời. Câu hỏi hai câu, mười và bảy từ; lựa chọn dài nhất sáu từ.

#### paragraph read_p5
text.en: Near the poles, sea water gets very cold and salty, so it sinks. Cold, salty water is denser than warm water. It creeps along the ocean floor as a slow **deep current**. Far away, it rises again. One trip round the world can take about a thousand years!
text.vi: Gần hai cực, nước biển rất lạnh và mặn, nên chìm xuống. Nước lạnh và mặn đặc hơn nước ấm. Nó bò chậm dọc đáy đại dương thành một dòng hải lưu sâu. Tới nơi rất xa, nó lại trồi lên. Một vòng quanh Trái Đất có thể mất khoảng một nghìn năm!
image.brief: [hình vẽ] Giấy cắt style E (SK-105), mẫu `deepLoop` khung ngang: mặt cắt một đại dương tượng trưng (không bờ biển thật): bên trái là vùng cực có mép băng trắng nổi trên mặt nước, bên phải là biển nhiệt đới có Mặt Trời vàng phía trên; nước trên mặt xanh lam sáng, càng sâu càng sẫm; đáy biển nâu sẫm. Một dải nước xanh sẫm chìm xuống ở bên trái, chạy dọc sát đáy sang phải, rồi trồi lên ở bên phải (vẽ bằng nhiều bản nối nhau, bản trước mờ hơn); một dải xanh nhạt ánh cam trên mặt chảy ngược về bên trái. Không mũi tên, không chữ, không số, không bản đồ. Từ khoá tìm ảnh (EN): thermohaline circulation ocean cross section sinking cold water diagram
image.alt.en: Cold water sinking near ice and creeping along the seabed
image.alt.vi: Nước lạnh chìm cạnh băng rồi bò dọc đáy biển
> [CẦN KIỂM] (1) Hoàn lưu nhiệt muối ("băng chuyền đại dương") đơn giản hoá: ở gần Grin-len và quanh châu Nam Cực, nước biển lạnh đi, mặn hơn (khi biển đóng băng, muối ở lại trong nước), đặc hơn nên chìm; dòng sâu chảy chậm, trồi lên ở nơi khác, nối với dòng mặt thành vòng. (2) Một vòng mất khoảng một nghìn năm. Nguồn (chưa mở): NOAA Ocean Service, "The global conveyor belt", https://oceanservice.noaa.gov/education/tutorial_currents/05conveyor2.html ; NASA Science, "Thermohaline circulation"; Met Office, "Ocean circulation". "Denser" (đặc hơn) là từ core Scientist #3 bài 1 (`dense`), ở đây không in đậm. Đoạn này bác ý sai `sea_water_stays_put` (câu q6) cùng đoạn một, hai.

### new_words
id: d9d98a34-68a6-43a7-9542-a3fde10ff9dd
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: ocean_current, warm_current, cold_current, deep_current

## Chơi

> **Vòng** `arrange_board` / `cycle` (khớp `thinking_tool: feedback_loop`): theo một khối nước biển đi trọn vòng lớn. Năm ô, ô một đặt sẵn (gần một cực, nước lạnh và mặn chìm xuống; `cycle` bắt buộc ô mốc), bé đặt bốn thẻ: nước bò chậm dọc đáy đại dương → tới nơi xa, nước từ từ trồi lên mặt → được nắng sưởi ấm, nước chảy về phía một cực → gần cực, nước toả hơi ấm và lạnh dần → về ô đầu (chìm xuống). Chế độ `check_all`.
> Bậc 2 (cột Scientist bảng SK-081: `cycle` có mốc, không nhãn mũi tên). Mỗi nhãn nói rõ nước đang ở đâu (đáy, trồi lên mặt, trên mặt đi về cực, ở cực), nên chỉ có một thứ tự đúng. Bốn thẻ bé đặt nằm trong `arrange_card_count` (bốn tới sáu). Có hình nền (khung 5:6).
> Năm thẻ vuông giấy cắt cùng mẫu `deepLoop` (một kiểu hình), mỗi thẻ phóng một góc mặt cắt. Không trùng câu Quiz: q2 gọi tên "dòng hải lưu sâu", q3 nước lạnh nổi hay chìm (đúng/sai), không hỏi lại vòng này.
> Kề nhau: bài 5 `row`, bài 7 `stack`.

### arrange
id: b3c11628-8269-4432-ae70-8af0809b1a89
type: arrange_board
version: 1
layout: cycle
prompt.en: Follow some sea water on its long trip round the world.
prompt.vi: Em theo một khối nước biển đi trọn chuyến đi dài quanh Trái Đất nhé.
fixed: arrange_s1
background_image.brief: [hình vẽ] Nền giấy cắt style E (SK-105), khung 5:6: mặt cắt đại dương tượng trưng, mép băng trắng ở góc trên bên trái (vùng cực), Mặt Trời vàng ở góc trên bên phải (vùng nhiệt đới), nước xanh lam nhạt ở trên sẫm dần xuống dưới, đáy biển nâu sẫm. **Không** vẽ dải dòng chảy (để các thẻ nói), không mũi tên, không chữ, không số, không bản đồ. Từ khoá tìm ảnh (EN): ocean cross section pole to tropics background illustration
background_image.alt.en: An ocean from icy pole to sunny tropics
background_image.alt.vi: Đại dương từ vùng cực băng giá tới vùng nhiệt đới nắng ấm
messages.start.en: Near a pole, cold, salty water has just sunk. Where does it go next?
messages.start.vi: Gần một cực, nước lạnh và mặn vừa chìm xuống. Tiếp theo nó đi đâu?
messages.done.en: Yes! It sinks, creeps, rises, warms, cools, and then sinks again.
messages.done.vi: Đúng rồi! Nước chìm xuống, bò đi, trồi lên, ấm lên, lạnh đi, rồi lại chìm xuống.

#### slot arrange_s1
answer: arrange_sink

#### slot arrange_s2
answer: arrange_floor

#### slot arrange_s3
answer: arrange_rise

#### slot arrange_s4
answer: arrange_warm

#### slot arrange_s5
answer: arrange_cool

#### card arrange_sink
label.en: Near a pole, cold, salty water sinks
label.vi: Gần một cực, nước lạnh và mặn chìm xuống
image.brief: [hình vẽ] Giấy cắt style E (SK-105), thẻ vuông mẫu `deepLoop`: phóng vào góc vùng cực, mép băng trắng trên mặt, dải nước xanh sẫm chìm thẳng xuống. Năm thẻ cùng bộ màu, cùng kiểu mặt cắt, mỗi thẻ phóng một góc. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): polar water sinking illustration
image.alt.en: Dark water sinking below the edge of the ice
image.alt.vi: Dải nước sẫm chìm xuống dưới mép băng

#### card arrange_warm
label.en: Warmed by the Sun, it flows towards a pole
label.vi: Được nắng sưởi ấm, nước chảy về phía một cực
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng thẻ: phóng vào mặt biển nhiệt đới, Mặt Trời vàng phía trên, một dải nước xanh nhạt ánh cam chảy ngang sát mặt về phía mép trái. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): warm surface current under sun illustration
image.alt.en: A warm band of water flowing under the Sun
image.alt.vi: Dải nước ấm chảy dưới nắng
feedback.en: The water must reach the sunny surface before the Sun can warm it.
feedback.vi: Nước phải lên tới mặt biển đầy nắng thì nắng mới sưởi ấm được.

#### card arrange_floor
label.en: It creeps along the deep ocean floor
label.vi: Nước bò chậm dọc đáy đại dương sâu
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng thẻ: phóng vào đáy biển nâu sẫm, một dải nước xanh sẫm nằm sát đáy, vẽ ba bản nối nhau theo chiều ngang (bản sau rõ hơn). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): deep water flowing along seabed illustration
image.alt.en: A dark band of water creeping along the seabed
image.alt.vi: Dải nước sẫm bò dọc đáy biển
feedback.en: Water that has just sunk is down at the bottom. What does it do there?
feedback.vi: Nước vừa chìm xuống thì đang ở dưới đáy. Ở đó nó làm gì?

#### card arrange_cool
label.en: Near the pole, it loses heat and gets cold
label.vi: Gần cực, nước mất hơi ấm và lạnh dần
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng thẻ: phóng vào mặt biển gần mép băng, dải nước ánh cam nhạt dần thành xanh lạnh, vài mảnh băng nhỏ trôi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): surface water cooling near ice illustration
image.alt.en: Warm water fading to cold blue near floating ice
image.alt.vi: Dải nước ấm nhạt dần thành xanh lạnh gần băng trôi
feedback.en: Water can only cool near a pole after a current carries it there.
feedback.vi: Nước chỉ lạnh đi ở gần cực sau khi dòng hải lưu đưa nó tới đó.

#### card arrange_rise
label.en: Far away, it slowly rises to the surface
label.vi: Tới nơi xa, nước từ từ trồi lên mặt
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng thẻ: phóng vào giữa đại dương, một dải nước xanh sẫm đi từ đáy lên gần mặt, nhạt dần khi lên. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): deep water rising to surface illustration
image.alt.en: Deep water slowly rising towards the surface
image.alt.vi: Nước dưới sâu từ từ trồi lên gần mặt
feedback.en: Water rises after its long, slow trip along the bottom.
feedback.vi: Nước trồi lên sau chuyến đi dài, chậm dọc đáy biển.
> Thẻ trong file không theo thứ tự đúng. `feedback` nói điều xảy ra trước, không nói ô số mấy; thẻ ô mốc `arrange_sink` không có `feedback`. `prompt` mười một từ, `start` mười ba từ (hai câu), `done` mười một từ; `feedback` dài nhất mười bốn từ (hai câu, `arrange_floor`).
> [CẦN KIỂM] Vòng đơn giản hoá của hoàn lưu nhiệt muối (nguồn ở đoạn năm): thật ra nước trồi lên ở nhiều nơi (nhiều nhất quanh châu Nam Cực) và hoà trộn dần; vòng Chơi là một đường đi có thật, không phải đường duy nhất.

## Thí nghiệm

> Thí nghiệm "The blue ice cube" · "Viên đá xanh": thả một viên đá pha phẩm màu xanh vào cốc nhựa trong đựng nước để ở nhiệt độ phòng. Viên đá nổi (Discoverer *Nước đổi dạng* bài 7), nhưng nước lạnh tan ra từ đá chìm thành vệt xanh xuống đáy cốc. Nối thẳng đoạn năm, Dừng lại nghĩ, câu q3 và Chơi (ô mốc). Hoạt động phổ biến khi dạy hoàn lưu nhiệt muối.
> Đồ dùng bốn món, đều trong `material_ids`: `ice`, `food_colouring`, `cup`, `water`. Không nước nóng (nước máy để ở nhiệt độ phòng), không lửa, dao, điện; tủ đá dùng hôm trước, người lớn làm. Không nếm, không uống: `safety` nói rõ. Phẩm màu là chất nhuộm, không dùng đồ ăn làm mô hình. Đây là thí nghiệm duy nhất của bài 5–7.

### exp
id: fa78b56d-d61b-4508-bc07-c10658c23e75
type: home_experiment
version: 1
minutes: 10
title.en: The blue ice cube
title.vi: Viên đá xanh
goal.en: See where cold water from a melting ice cube goes.
goal.vi: Xem nước lạnh từ viên đá đang tan đi về đâu.
safety.en: Do not drink the coloured water, and wipe up any spills.
safety.vi: Không uống nước có màu, và lau sạch chỗ nước bị đổ.
predict.question.en: The blue ice cube melts in the cup. Where will the blue water go?
predict.question.vi: Viên đá xanh tan trong cốc. Nước màu xanh sẽ đi đâu?
observe.question.en: Where did the blue water go?
observe.question.vi: Nước màu xanh đã đi đâu?
explanation.en: The ice floats, but the water melting from it is very cold. Cold water is denser, so the blue water sinks. Near the poles, cold sea water sinks the same way and starts deep currents.
explanation.vi: Viên đá nổi, nhưng nước tan ra từ nó rất lạnh. Nước lạnh đặc hơn, nên nước xanh chìm xuống. Ở gần hai cực, nước biển lạnh cũng chìm xuống như vậy và tạo ra dòng hải lưu sâu.
> Giải thích ba mươi tư từ EN (giới hạn bốn mươi lăm). Mục tiêu mười từ. Câu dự đoán hai câu, bảy và bảy từ.
> Kết quả ở nhà có thể khác (nước máy rất lạnh thì vệt xanh chìm chậm, hoà nhanh); bước hai dặn để nước ở nhiệt độ phòng, bước bốn dặn nhìn ngang. Giải thích nói điều thường thấy.
> [CẦN KIỂM] Nước tan từ đá (khoảng không độ C) đặc hơn nước ở nhiệt độ phòng nên chìm; hoạt động "coloured ice cube in water" dùng để dạy nước lạnh chìm, mô hình hoàn lưu nhiệt muối. Nguồn (chưa mở): NOAA Ocean Service Education, "Currents: density-driven currents" (hoạt động lớp học); NASA Climate Kids, "Ocean currents" (chỉ đọc đối chiếu, trang này có nội dung biến đổi khí hậu, không dùng phần đó).

#### material exp_ice
material_id: ice
label.en: blue ice cubes, made the day before
label.vi: những viên đá màu xanh, làm từ hôm trước

#### material exp_colour
material_id: food_colouring
label.en: blue food colouring
label.vi: phẩm màu thực phẩm màu xanh

#### material exp_cup
material_id: cup
label.en: a clear plastic cup
label.vi: một cốc nhựa trong

#### material exp_water
material_id: water
label.en: tap water at room temperature
label.vi: nước máy để ở nhiệt độ phòng

#### predict exp_pred_sink
label.en: It sinks to the bottom
label.vi: Chìm xuống đáy cốc
image.brief: [hình vẽ] Giấy cắt style E (SK-105), mẫu `blueCube` (nhìn ngang một cốc nhựa trong đựng nước trong trên mặt bàn gỗ sáng, một viên đá xanh lam nổi trên mặt nước): những vệt xanh lam mảnh chảy từ viên đá xuống, đọng thành lớp xanh ở đáy cốc; nước phía trên vẫn trong. Ba hình Dự đoán cùng cốc, cùng bàn, cùng viên đá. Không tay, không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): blue meltwater sinking from ice cube in cup
image.alt.en: Blue streaks sinking from the ice cube to the bottom
image.alt.vi: Những vệt xanh chìm từ viên đá xuống đáy cốc

#### predict exp_pred_top
label.en: It stays near the top
label.vi: Ở lại gần mặt nước
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng mẫu `blueCube`: một lớp nước xanh lam mỏng nằm sát mặt nước quanh viên đá, phần dưới cốc trong. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): blue layer at top of water cup illustration
image.alt.en: A thin blue layer around the ice at the top
image.alt.vi: Một lớp xanh mỏng quanh viên đá ở mặt nước

#### predict exp_pred_mix
label.en: It mixes in evenly at once
label.vi: Hoà đều ngay khắp cốc
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng mẫu `blueCube`: cả cốc nước xanh nhạt đều màu từ trên xuống dưới. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): evenly pale blue water in cup illustration
image.alt.en: The whole cup an even, pale blue
image.alt.vi: Cả cốc nước xanh nhạt đều màu

#### step exp_s1
text.en: Mix blue food colouring into some water. Freeze it into ice cubes.
text.vi: Pha phẩm màu xanh vào một ít nước. Cho vào tủ đá làm thành đá viên.
adult.en: A grown-up helps, the day before.
adult.vi: Người lớn giúp em, từ hôm trước.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), nhìn từ trên xuống: một khay đá nhựa trắng có các ô đựng nước xanh lam, bên cạnh là lọ phẩm màu nhỏ không nhãn, không chữ. Không tay, không tủ lạnh có nhãn hiệu, không mũi tên. Từ khoá tìm ảnh (EN): ice cube tray blue water illustration
image.alt.en: An ice cube tray filled with blue water
image.alt.vi: Khay đá viên đựng nước màu xanh
> Bước một mười chín từ (mười hai cộng sáu).

#### step exp_s2
text.en: Fill the clear cup with room-temperature water. Wait until the water is still.
text.vi: Rót nước để ở nhiệt độ phòng vào cốc nhựa trong. Chờ tới khi nước đứng yên.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), mẫu `blueCube` nhìn ngang: cốc nhựa trong đựng nước trong trên bàn gỗ sáng, chưa có viên đá. Không tay, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): clear plastic cup of water on table illustration
image.alt.en: A clear cup of still water on a table
image.alt.vi: Cốc nước trong đứng yên trên bàn

#### step exp_s3
text.en: Gently put one blue ice cube on the water. Do not stir.
text.vi: Nhẹ nhàng thả một viên đá xanh lên mặt nước. Không khuấy.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng cảnh: viên đá xanh lam vừa nổi trên mặt nước, nước trong, chưa có vệt xanh (không lộ kết quả). Không tay, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): blue ice cube floating in cup illustration
image.alt.en: A blue ice cube floating in clear water
image.alt.vi: Viên đá xanh nổi trên nước trong

#### step exp_s4
text.en: Watch from the side, at eye level, for five minutes.
text.vi: Nhìn ngang cốc, ngang tầm mắt, trong năm phút.
image.brief: Dùng lại hình `exp_s3`.
image.alt.en: A blue ice cube floating in clear water
image.alt.vi: Viên đá xanh nổi trên nước trong
> Bước bốn dùng lại hình bước ba (không lộ Quan sát). Bước dài nhất mười ba từ (bước hai).

#### observe exp_obs_sink
label.en: It sank to the bottom
label.vi: Chìm xuống đáy cốc
image.brief: Dùng lại hình `exp_pred_sink`.
image.alt.en: Blue streaks sinking from the ice cube to the bottom
image.alt.vi: Những vệt xanh chìm từ viên đá xuống đáy cốc

#### observe exp_obs_top
label.en: It stayed near the top
label.vi: Ở lại gần mặt nước
image.brief: Dùng lại hình `exp_pred_top`.
image.alt.en: A thin blue layer around the ice at the top
image.alt.vi: Một lớp xanh mỏng quanh viên đá ở mặt nước

#### observe exp_obs_mix
label.en: It mixed in evenly at once
label.vi: Hoà đều ngay khắp cốc
image.brief: Dùng lại hình `exp_pred_mix`.
image.alt.en: The whole cup an even, pale blue
image.alt.vi: Cả cốc nước xanh nhạt đều màu

## Quiz

> Hình tư duy: feedback_loop (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `single_choice` bốn lựa chọn (q1, q5), `fill_blank_bank` (q2, câu Từ mới), `true_false` (q3; q6 lời Na), `multi_choice` (q4, năm lựa chọn, **ba** đáp án đúng). Một câu misconception: q6 `sea_water_stays_put` (thêm vào `_topic.md`).
> Dãy format sc · fbb · tf · mc · sc · tf. Khác bài 5 (fbb · tf · mc · sc · sc · tf) và bài 7 (tf · fbb · os · mc · sc · tf).
> Câu q5 (DOK 3) áp dòng nóng vào hai bờ biển cùng khoảng cách tới xích đạo. Kiểu hình: q1, q2, q4, q5 toàn giấy cắt; q3 một hình giấy cắt; q6 một ảnh chụp.

### q1
id: 852915af-0022-4ade-a29d-53870317779f
format: single_choice
version: 1
dok: 1
prompt.en: What pushes the surface water of the ocean along?
prompt.vi: Điều gì đẩy lớp nước mặt của đại dương đi?
image.brief: Dùng lại hình `read_p1`.
image.alt.en: Green and blue swirls on the sea, seen from space
image.alt.vi: Những xoáy xanh lục và xanh lam trên biển, nhìn từ vũ trụ
hint.en: Think about what blows the same way, day after day.
hint.vi: Em nghĩ xem điều gì thổi cùng một hướng, ngày này qua ngày khác.
explanation_correct.en: Yes. Steady winds push the surface water into currents.
explanation_correct.vi: Đúng rồi. Gió thổi đều đẩy lớp nước mặt thành dòng hải lưu.
explanation_wrong.en: Steady winds push the surface water along, day after day.
explanation_wrong.vi: Gió thổi đều đẩy lớp nước mặt đi, ngày này qua ngày khác.
> DOK 1: nhớ lại đoạn một. Ba lựa chọn sai: Mặt Trăng (nhầm với thuỷ triều, Discoverer *Đại dương* bài 3), cá bơi, sông đổ ra. Bốn lựa chọn giấy cắt khung tròn nền xanh biển. Hình câu hỏi app ẩn.

#### option q1_wind
correct: true
label.en: Steady winds
label.vi: Gió thổi đều
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung tròn nền trời xanh nhạt trên mặt biển: những dải giấy trắng mờ thuôn đầu song song lướt trên mặt sóng gợn. Bốn lựa chọn cùng khung tròn, cùng mặt biển. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): steady wind over sea surface illustration
image.alt.en: Pale, even wind streaks over the sea
image.alt.vi: Những dải gió đều lướt trên mặt biển

#### option q1_moon
correct: false
feedback.en: The Moon pulls the tides up and down. Winds push the currents along.
feedback.vi: Mặt Trăng kéo thuỷ triều lên xuống. Gió mới đẩy dòng hải lưu đi.
label.en: The Moon
label.vi: Mặt Trăng
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn: Mặt Trăng tròn trắng trên trời đêm xanh sẫm phía trên mặt biển. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): full moon over sea illustration
image.alt.en: A full Moon above the dark sea
image.alt.vi: Mặt Trăng tròn trên biển đêm

#### option q1_fish
correct: false
feedback.en: Fish are far too small to move a whole ocean of water.
feedback.vi: Cá quá nhỏ, không thể đẩy cả một đại dương nước.
label.en: Fish swimming
label.vi: Cá bơi
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn: một đàn cá nhỏ màu bạc bơi dưới mặt biển. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): school of small fish underwater illustration
image.alt.en: A school of small silver fish
image.alt.vi: Một đàn cá nhỏ màu bạc

#### option q1_river
correct: false
feedback.en: Rivers pour into the sea, but they are much too small to push it.
feedback.vi: Sông đổ ra biển, nhưng sông quá nhỏ để đẩy biển đi.
label.en: Rivers pouring in
label.vi: Sông đổ ra biển
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn: một dòng sông nhỏ màu nâu nhạt đổ ra mặt biển xanh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): river mouth flowing into sea illustration
image.alt.en: A small river flowing out into the sea
image.alt.vi: Dòng sông nhỏ đổ ra biển

### q2
id: 690a9e69-cace-4b04-ac86-a7712b47e6e1
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `arrange_floor`.
image.alt.en: A dark band of water creeping along the seabed
image.alt.vi: Dải nước sẫm bò dọc đáy biển
sentence.en: Near Antarctica, icy, salty water sinks and creeps along the ocean floor. This is a {1}.
sentence.vi: Gần châu Nam Cực, nước lạnh giá và mặn chìm xuống rồi bò dọc đáy đại dương. Đó là một {1}.
answers: q2_deep_current
hint.en: Think about the new word for a slow current far below the surface.
hint.vi: Em nghĩ tới từ mới chỉ dòng chảy chậm ở rất sâu dưới mặt biển.
explanation_correct.en: Yes. Cold, salty water sinking and creeping along the bottom is a deep current.
explanation_correct.vi: Đúng rồi. Nước lạnh, mặn chìm xuống và bò dọc đáy là một dòng hải lưu sâu.
explanation_wrong.en: The answer is deep current. It flows slowly, far below the surface.
explanation_wrong.vi: Từ cần điền là dòng hải lưu sâu. Nó chảy chậm, ở rất sâu dưới mặt biển.
> Câu Từ mới (SK-047), DOK 2: ô trống là từ core `deep_current`, đặt vào nơi mới (châu Nam Cực; đoạn năm chỉ nói "gần hai cực"). Câu không chứa gốc "deep", "current". Bốn thẻ danh từ số ít bắt đầu bằng phụ âm (mạo từ "a" không lộ đáp án), cùng là giấy cắt. `warm_current` là bẫy (từ cùng bài, nhưng chảy trên mặt). Câu hai câu, mười hai và bốn từ. Hình câu hỏi app ẩn.
> [CẦN KIỂM] Nước đáy châu Nam Cực hình thành quanh lục địa Nam Cực (nguồn ở đoạn năm).

#### bank q2_deep_current
label.en: deep current
label.vi: dòng hải lưu sâu
image.brief: Dùng lại hình `read_p5`.
image.alt.en: Cold water sinking near ice and creeping along the seabed
image.alt.vi: Nước lạnh chìm cạnh băng rồi bò dọc đáy biển

#### bank q2_warm_current
label.en: warm current
label.vi: dòng hải lưu nóng
feedback.en: A warm current flows near the surface, carrying heat away from the tropics.
feedback.vi: Dòng hải lưu nóng chảy gần mặt biển, chở hơi ấm đi xa vùng nhiệt đới.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung ngang: mặt biển xanh có một dải nước ánh cam ấm chảy ngang sát mặt, Mặt Trời vàng phía trên. Bốn thẻ cùng khung ngang. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): warm surface current illustration
image.alt.en: A warm, orange-tinted band along the sea surface
image.alt.vi: Dải nước ánh cam ấm chảy sát mặt biển

#### bank q2_wave
label.en: wave
label.vi: sóng
feedback.en: A wave rolls along the surface, pushed by the wind. It does not sink.
feedback.vi: Sóng lăn trên mặt biển, do gió đẩy. Sóng không chìm xuống.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung: một con sóng xanh có ngọn bọt trắng cuộn trên mặt biển. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): ocean wave curling illustration
image.alt.en: A wave curling over with white foam
image.alt.vi: Con sóng cuộn có ngọn bọt trắng

#### bank q2_tide
label.en: tide
label.vi: thuỷ triều
feedback.en: A tide is the sea rising and falling on the shore, pulled by the Moon.
feedback.vi: Thuỷ triều là mặt biển dâng lên, rút xuống ở bờ, do Mặt Trăng kéo.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung: một bãi biển có hai mép nước, mép trên mờ (triều lên) và mép dưới rõ (triều xuống), Mặt Trăng nhạt trên trời. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): high and low tide beach illustration
image.alt.en: A beach with a high and a low water line
image.alt.vi: Bãi biển có mép nước triều lên và triều xuống

### q3
id: fe8740ac-640d-4962-8470-f52d03e2b3fd
format: true_false
version: 1
dok: 2
prompt.en: Very cold, salty sea water floats on top of warmer water.
prompt.vi: Nước biển rất lạnh và mặn nổi lên trên nước ấm hơn.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung ngang nhìn ngang mặt biển gần cực: vài tảng băng trôi trắng nhỏ trên mặt nước xanh sẫm, trời xám nhạt; không vẽ dòng nước chìm hay nổi (không lộ đáp án). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): polar sea with floating ice illustration
image.alt.en: Small pieces of ice floating on a dark polar sea
image.alt.vi: Mảnh băng nhỏ trôi trên biển vùng cực sẫm màu
answer: false
hint.en: Think about the blue water from the melting ice cube.
hint.vi: Em nghĩ tới nước xanh tan ra từ viên đá.
explanation_correct.en: Right. Cold, salty water is denser, so it sinks below warmer water.
explanation_correct.vi: Đúng vậy. Nước lạnh và mặn đặc hơn, nên chìm xuống dưới nước ấm hơn.
explanation_wrong.en: It is false. Cold, salty water is denser, so it sinks.
explanation_wrong.vi: Câu này sai. Nước lạnh và mặn đặc hơn, nên chìm xuống.
feedback_true.en: Ice floats, but cold, salty water sinks. That is how deep currents start.
feedback_true.vi: Băng thì nổi, nhưng nước lạnh và mặn thì chìm. Dòng hải lưu sâu bắt đầu như thế.
> DOK 2: áp đoạn năm (và thí nghiệm, nếu bé đã làm) vào câu khẳng định mới; bẫy "băng nổi nên nước lạnh cũng nổi". Câu mười từ. Đáp án Sai: `explanation_correct` đứng một mình (thẻ ôn).

### q4
id: 37884ee5-3f2c-46db-ad8d-da076abd147e
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these do ocean currents do?
prompt.vi: Dòng hải lưu làm được những điều nào?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: A big, shiny brown seed on wet sand
image.alt.vi: Một hạt cây to, nâu bóng trên cát ướt
hint.en: Think about the seeds, Norway and the Atacama.
hint.vi: Em nghĩ tới những hạt cây, Na Uy và A-ta-ca-ma.
explanation_correct.en: Yes. Currents carry heat, cold water and floating things a very long way.
explanation_correct.vi: Đúng rồi. Dòng hải lưu chở hơi ấm, nước lạnh và vật nổi đi rất xa.
explanation_wrong.en: Three are right: currents carry heat, cold water and floating seeds.
explanation_wrong.vi: Có ba điều đúng: dòng hải lưu chở hơi ấm, nước lạnh và hạt cây trôi nổi.
> DOK 2: gom ý đoạn hai, ba, bốn. `multi_choice` năm lựa chọn, **ba** đáp án đúng. Hai lựa chọn sai: "đứng yên một chỗ" (ý sai của q6, ở đây chỉ là một lựa chọn), "chỉ chảy khi có bão". Năm lựa chọn giấy cắt khung tròn nền kem. Ba đáp án đúng vẽ khác nhau (dải ấm hướng về băng; dải lạnh dọc bờ khô; hạt cây trôi). Hình câu hỏi app ẩn.

#### option q4_heat
correct: true
label.en: Carry heat to colder places
label.vi: Chở hơi ấm tới nơi lạnh hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung tròn nền kem: một dải nước ánh cam ấm chảy trên mặt biển về phía một bờ núi tuyết. Năm lựa chọn cùng khung tròn nền kem. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): warm current flowing towards snowy coast illustration
image.alt.en: A warm band of water heading for snowy hills
image.alt.vi: Dải nước ấm chảy về phía đồi tuyết

#### option q4_cold
correct: true
label.en: Bring cold water towards the equator
label.vi: Đưa nước lạnh về phía xích đạo
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn, mặt cắt nhìn ngang: một dải nước xanh sẫm lạnh nằm trên mặt biển sát một bờ cát sa mạc nâu khô dưới Mặt Trời. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): cold current beside desert shore illustration
image.alt.en: A cold, dark band of sea beside a desert shore
image.alt.vi: Dải nước biển lạnh sẫm màu sát bờ sa mạc đầy nắng

#### option q4_seeds
correct: true
label.en: Carry floating seeds across an ocean
label.vi: Chở hạt cây trôi qua đại dương
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn: ba hạt cây nâu nổi trên những gợn sóng xanh giữa biển rộng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): seeds floating on ocean illustration
image.alt.en: Brown seeds bobbing on the open sea
image.alt.vi: Những hạt cây nâu trôi trên biển rộng

#### option q4_still
correct: false
feedback.en: Currents never stop. They keep moving water all year round.
feedback.vi: Dòng hải lưu không bao giờ dừng. Chúng chở nước đi suốt quanh năm.
label.en: Stay in the same place all year
label.vi: Đứng yên một chỗ quanh năm
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn: một mặt biển phẳng lặng như tấm gương, không gợn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): flat still sea illustration
image.alt.en: A flat, still sea like a mirror
image.alt.vi: Mặt biển phẳng lặng như gương

#### option q4_storms
correct: false
feedback.en: Storms come and go, but currents flow on calm days too.
feedback.vi: Bão đến rồi đi, nhưng dòng hải lưu vẫn chảy cả ngày trời êm.
label.en: Only flow during big storms
label.vi: Chỉ chảy khi có bão lớn
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn: mây đen dày, sóng cao bạc đầu. Không mũi tên, không chữ, không tàu. Từ khoá tìm ảnh (EN): stormy sea dark clouds illustration
image.alt.en: Tall waves under dark storm clouds
image.alt.vi: Sóng cao dưới mây bão đen

### q5
id: 303b5ad7-957a-470d-a200-1128081ff268
format: single_choice
version: 1
dok: 3
prompt.en: Two coasts are the same distance from the equator. Only one has a warm current. What is most likely?
prompt.vi: Hai bờ biển cách xích đạo xa như nhau. Chỉ một bờ có dòng hải lưu nóng chảy qua. Điều gì có khả năng đúng nhất?
image.brief: [hình vẽ] Giấy cắt style E (SK-105), mẫu `twoCoasts` khung ngang: hai bờ biển mùa đông đặt cạnh nhau, giống hệt nhau (đồi phủ tuyết, biển xanh sẫm), chưa thấy băng biển hay dòng nước (không lộ đáp án); ở giữa là một dải giấy trắng mỏng ngăn hai cảnh. Không mũi tên, không chữ, không số, không nhà. Từ khoá tìm ảnh (EN): two similar winter coasts side by side illustration
image.alt.en: Two snowy coasts that look just the same
image.alt.vi: Hai bờ biển phủ tuyết trông y như nhau
hint.en: Think about what a warm current carries.
hint.vi: Em nghĩ xem dòng hải lưu nóng chở theo gì.
explanation_correct.en: Yes. The warm current brings heat, so that coast has milder winters.
explanation_correct.vi: Đúng rồi. Dòng hải lưu nóng mang hơi ấm tới, nên mùa đông ở bờ đó ấm hơn.
explanation_wrong.en: The warm current brings heat. That coast gets milder winters, like Norway.
explanation_wrong.vi: Dòng hải lưu nóng mang hơi ấm tới. Mùa đông ở bờ đó ấm hơn, như ở Na Uy.
> DOK 3 "điều gì có khả năng nhất": áp đoạn ba (Na Uy và Ca-na-đa) vào hai bờ biển mới. Ba câu, chín, bảy, bốn từ. Ba lựa chọn sai: ngược chiều (lạnh hơn), không khác gì, quá đà (hết mùa đông như vùng nhiệt đới). Bốn lựa chọn giấy cắt khung dọc 4:5 cùng mẫu `twoCoasts` (một bờ, cùng đồi tuyết, chỉ khác điều trên mặt biển). Hình câu hỏi app ẩn.

#### option q5_milder
correct: true
label.en: That coast has milder winters
label.vi: Mùa đông ở bờ đó ấm hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung dọc 4:5, mẫu `twoCoasts` một bờ: đồi phủ tuyết, mặt biển xanh sẫm thoáng, không băng, một dải nước ánh cam nhạt ngoài khơi. Bốn lựa chọn cùng bờ, cùng đồi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): snowy coast open water warm current illustration
image.alt.en: Snowy hills beside open water and a warm band
image.alt.vi: Đồi tuyết bên mặt biển thoáng và dải nước ấm

#### option q5_colder
correct: false
feedback.en: A warm current brings heat, not cold. That coast is milder.
feedback.vi: Dòng hải lưu nóng mang hơi ấm, không mang cái lạnh. Bờ đó ấm hơn.
label.en: That coast has colder winters
label.vi: Mùa đông ở bờ đó lạnh hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng bờ: mặt biển phủ kín băng trắng tới tận xa. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): frozen sea along snowy coast illustration
image.alt.en: Snowy hills beside a sea covered in ice
image.alt.vi: Đồi tuyết bên mặt biển phủ kín băng

#### option q5_same
correct: false
feedback.en: Distance from the equator matters, but currents change things too.
feedback.vi: Khoảng cách tới xích đạo có ảnh hưởng, nhưng dòng hải lưu cũng làm khác đi.
label.en: Both coasts have the same winters
label.vi: Hai bờ có mùa đông như nhau
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng bờ nhưng chia đôi khung trên dưới, hai nửa giống hệt nhau (đồi tuyết, biển có vài mảng băng). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): two identical snowy coasts illustration
image.alt.en: Two halves of the same snowy coast, just alike
image.alt.vi: Hai nửa cùng một bờ tuyết, giống hệt nhau

#### option q5_tropical
correct: false
feedback.en: A warm current helps, but a coast far from the equator still has winter.
feedback.vi: Dòng hải lưu nóng có giúp, nhưng bờ biển xa xích đạo vẫn có mùa đông.
label.en: It has no winter, like the tropics
label.vi: Không có mùa đông, như vùng nhiệt đới
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng bờ nhưng đồi xanh, có hàng dừa, biển xanh ngọc, không tuyết. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): tropical coast palm trees illustration
image.alt.en: Green hills and palm trees by a turquoise sea
image.alt.vi: Đồi xanh và hàng dừa bên biển xanh ngọc

### q6
id: b7c3389f-e27b-4dfb-a6ad-b1e82a2e36af
format: true_false
version: 1
dok: 3
misconception: sea_water_stays_put
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: The water in the sea stays in one place. Only the waves move.
statement.vi: Nước biển cứ ở yên một chỗ. Chỉ có sóng là chuyển động.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Mặt biển khơi xanh lam phẳng lặng trải tới chân trời, trời quang, sóng nhỏ; không đất liền, không tàu, không người, không chữ. Commons CC0, CC BY hay NOAA (phạm vi công cộng). Đây là cảnh làm Na nghĩ vậy (nhìn biển thấy đứng yên), không lộ đáp án. Từ khoá tìm ảnh (EN): calm open ocean horizon blue sky NOAA
image.alt.en: A calm blue sea stretching to the horizon
image.alt.vi: Mặt biển xanh phẳng lặng trải tới chân trời
hint.en: Think about the seeds that washed up in Norway.
hint.vi: Em nghĩ tới những hạt cây dạt vào Na Uy.
explanation_correct.en: Currents carry sea water thousands of kilometres, all around the world.
explanation_correct.vi: Dòng hải lưu chở nước biển đi hàng nghìn ki-lô-mét, khắp thế giới.
explanation_wrong.en: Sea water moves all the time. Currents carry it around the whole world.
explanation_wrong.vi: Nước biển luôn chuyển động. Dòng hải lưu chở nước đi khắp thế giới.
feedback_true.en: The sea looks still, but currents carry its water across whole oceans.
feedback_true.vi: Biển trông có vẻ đứng yên, nhưng dòng hải lưu chở nước đi qua cả đại dương.
> DOK 3: bắt lỗi lời Na (ý sai `sea_water_stays_put`: nhìn biển thấy chỉ có sóng nhấp nhô, nước như ở yên). Gợi ý trỏ bằng chứng (đoạn hai), không trỏ câu đầu đoạn một. `explanation_correct` đứng một mình (thẻ ôn), mười từ.

## Câu hỏi mở

> Câu "Vì sao…" (DOK 3): nối đoạn bốn (dòng lạnh làm lạnh không khí) với bài 5 đoạn năm (không khí lạnh giữ ít hơi nước). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: c399f8c3-b99b-4ad9-a496-a3ea98559084
type: open_response
version: 1
dok: 3
prompt.en: How can a cold current help make a desert beside the sea?
prompt.vi: Vì sao một dòng hải lưu lạnh có thể góp phần làm ra sa mạc ngay cạnh biển?
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Bare desert cliffs beside a cold, grey sea
image.alt.vi: Vách đá sa mạc trơ trụi bên biển xám lạnh
hints.1.en: Think about what the cold water does to the air above it.
hints.1.vi: Em nghĩ xem nước lạnh làm gì với không khí phía trên nó.
hints.2.en: Think about how much water cold air can hold.
hints.2.vi: Em nghĩ xem không khí lạnh giữ được bao nhiêu hơi nước.
sample.en: The cold current chills the air above the sea. Cold air holds little water, so few rain clouds form. Winds from that sea bring almost no rain, so the coast stays dry.
sample.vi: Dòng hải lưu lạnh làm lạnh không khí trên mặt biển. Không khí lạnh giữ được ít hơi nước, nên ít mây mưa hình thành. Gió từ biển ấy gần như không mang mưa, nên bờ biển vẫn khô.
> Câu hỏi mười hai từ; câu mẫu ba mươi tư từ (giới hạn bốn mươi). Hình là bờ sa mạc bên biển lạnh (điều cần giải thích), không phải câu trả lời. Nối bài 5 (sa mạc, không khí lạnh) với bài 6.
> [CẦN KIỂM] Cơ chế đơn giản hoá: dòng lạnh làm lạnh lớp khí sát mặt biển, tạo lớp nghịch nhiệt, không khí ổn định không bốc lên được nên ít mưa (có sương mù). Câu mẫu nói "cold air holds little water" (điều bé đã học ở bài 5); người duyệt xem có cần thêm ý "không khí lạnh không bốc lên". Nguồn như đoạn bốn.

#### point open_chill
text.en: Cold water chills the air
text.vi: Nước lạnh làm lạnh không khí

#### point open_little_water
text.en: Cold air holds little water
text.vi: Khí lạnh giữ ít hơi nước

#### point open_no_rain
text.en: Few clouds, so little rain
text.vi: Ít mây, nên ít mưa

## Từ vựng

> Bốn từ core (ocean current, warm current, cold current, deep current; Scientist bốn tới năm), không từ `extra`. Cả bốn in đậm một lần ở phần Đọc: `**Ocean currents**{ocean_current}` (đoạn một), `**Warm currents**{warm_current}` (đoạn ba), `**Cold currents**{cold_current}` (đoạn bốn), `**deep current**` (đoạn năm). Từ `current` (dòng chảy sông) là core Discoverer *Sông hồ* bài 7, không lặp; `dense` là core Scientist #3 bài 1, không lặp.

### ocean_current
id: d1701584-5fc6-4123-a2eb-144d0c4ead62
tier: core
term.en: ocean current
term.vi: dòng hải lưu
example.en: An ocean current can carry a floating seed across the sea.
example.vi: Dòng hải lưu có thể chở một hạt cây trôi qua biển.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: Green and blue swirls on the sea, seen from space
image.alt.vi: Những xoáy xanh lục và xanh lam trên biển, nhìn từ vũ trụ

### warm_current
id: 68a168ae-bd93-4c60-b8e8-2e08937adfa6
tier: core
term.en: warm current
term.vi: dòng hải lưu nóng
example.en: A warm current keeps some cold coasts free of ice.
example.vi: Dòng hải lưu nóng giữ cho vài bờ biển lạnh không đóng băng.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: Snowy mountains beside open, unfrozen sea water
image.alt.vi: Núi phủ tuyết bên mặt biển không đóng băng

### cold_current
id: 5c19bc25-0848-4d7e-97fc-c1abee397515
tier: core
term.en: cold current
term.vi: dòng hải lưu lạnh
example.en: A cold current chills the air along a coast.
example.vi: Dòng hải lưu lạnh làm lạnh không khí dọc bờ biển.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Bare desert cliffs beside a cold, grey sea
image.alt.vi: Vách đá sa mạc trơ trụi bên biển xám lạnh

### deep_current
id: 6488ee12-bd41-4c37-a23d-2c3b4d65d583
tier: core
term.en: deep current
term.vi: dòng hải lưu sâu
example.en: A deep current creeps slowly along the ocean floor.
example.vi: Dòng hải lưu sâu bò chậm dọc đáy đại dương.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: Cold water sinking near ice and creeping along the seabed
image.alt.vi: Nước lạnh chìm cạnh băng rồi bò dọc đáy biển

## Thưởng

### gulf_stream
id: 5a6f6905-6bb6-4f69-899e-f7b35a954601
set: climates
rarity: common
name.en: The Gulf Stream
name.vi: Dòng hải lưu Gơn-xtrim
tag.en: A warm river in the sea
tag.vi: Một dòng sông ấm giữa biển
fact.en: In places, it flows faster than you can walk!
fact.vi: Có chỗ, dòng hải lưu này chảy nhanh hơn em đi bộ!
image.brief: [ảnh] Ảnh vệ tinh NASA (phạm vi công cộng) nhiệt độ hay màu mặt biển dòng Gơn-xtrim ngoài khơi bờ đông Bắc Mỹ: một dải ấm uốn khúc, có xoáy, tách rõ khỏi nước lạnh hơn. Chỉ thấy Đại Tây Dương và mép bờ Bắc Mỹ; **không** thấy châu Á. Cắt bỏ chữ, thang màu, lưới, logo; không cắt được thì đổi ảnh hay vẽ giấy cắt style E (dải nước ánh cam uốn khúc giữa biển xanh, không bờ biển). Thẻ vuông: dải dòng chảy giữa khung. Từ khoá tìm ảnh (EN): NASA Gulf Stream sea surface temperature satellite
image.alt.en: A warm, winding band of sea, seen from space
image.alt.vi: Một dải biển ấm uốn khúc, nhìn từ vũ trụ
> [CẦN KIỂM] Tốc độ mặt dòng Gơn-xtrim có nơi tới khoảng hai mét rưỡi mỗi giây (khoảng chín ki-lô-mét mỗi giờ), nhanh hơn người đi bộ (khoảng năm ki-lô-mét mỗi giờ). Nguồn (chưa mở): NOAA Ocean Service, "What is the Gulf Stream?"; NOAA Ocean Explorer, "Gulf Stream". `fact` không trùng chữ đoạn một ("chở nhiều nước hơn mọi sông").
> Bộ thẻ `climates` là tên tạm; người A chốt khoá bộ ở `_topic.md` thì sửa dòng `set` cho khớp.

## Ghi chú cho hoạ sĩ

- **Không bản đồ dòng hải lưu thật** (luật cứng): không bản đồ thế giới, không bản đồ khu vực có châu Á, Đông Nam Á, Biển Đông. Vòng dòng chảy vẽ trên mặt cắt đại dương tượng trưng (mẫu `deepLoop`). Ảnh vệ tinh (`read_p1`, thẻ thưởng) chỉ vùng Đại Tây Dương, Nam Đại Dương; không chữ, không thang màu.
- **Ảnh thật mới:** `read_p1` (xoáy nước trên biển từ vũ trụ, NASA), `read_p3` (vịnh hẹp miền bắc Na Uy mùa đông, mặt nước không đóng băng), `read_p4` (bờ biển sa mạc A-ta-ca-ma, khác ảnh thẻ thưởng bài 5), `q6` (biển khơi phẳng lặng), thẻ thưởng (dòng Gơn-xtrim từ vũ trụ). Không CC BY-SA, không ảnh AI, không người, không thuyền có tên, không chữ.
- **Mẫu giấy cắt của bài (đề xuất tên trong kit chủ đề):**
  - `deepLoop`: mặt cắt đại dương tượng trưng, vùng cực có mép băng bên trái, vùng nhiệt đới có Mặt Trời bên phải; nước xanh lam sẫm dần theo độ sâu; dải nước lạnh xanh sẫm chìm, bò dọc đáy, trồi lên; dải nước ấm ánh cam trên mặt. Dùng cho `read_p5` (khung ngang), ba `think` (khung tròn, chỉ góc vùng cực), năm thẻ Chơi (thẻ vuông, mỗi thẻ một góc), hình nền Chơi (5:6, không vẽ dải dòng chảy).
  - `blueCube`: nhìn ngang cốc nhựa trong đựng nước trên bàn gỗ sáng, viên đá xanh lam nổi; dùng cho ba Dự đoán, bước hai tới bốn. Nước tan từ đá vẽ bằng vệt xanh mảnh; không vẽ tay.
  - `twoCoasts`: bờ biển mùa đông có đồi tuyết; hình câu q5 là hai bờ giống hệt nhau cạnh nhau; bốn lựa chọn là một bờ khung dọc 4:5, chỉ khác mặt biển (thoáng có dải ấm; phủ băng; hai nửa giống nhau; bờ nhiệt đới).
- **Chuyển động** vẽ bằng nhiều bản nối nhau, bản trước mờ hơn; nước ấm ánh cam, nước lạnh xanh sẫm (bộ màu dùng chung cho cả bài, và bài 7 nếu cần). Không mũi tên, không chữ, không số.
- **Chuỗi cùng cảnh (luật khung 8):** ba `think` cùng khung tròn; năm thẻ Chơi cùng mặt cắt; ba Dự đoán cùng cốc; bốn lựa chọn q1 cùng khung tròn nền biển; bốn thẻ q2 cùng khung ngang; năm lựa chọn q4 cùng khung tròn nền kem; bốn lựa chọn q5 cùng bờ biển.
- **Hạt đậu biển (`read_p2`) là hình vẽ giấy cắt** (đổi 04/12, không có ảnh hợp lệ hạt trôi dạt trên cát).
- **Số hình cần làm:** ảnh thật mới năm (`read_p1`, `read_p3`, `read_p4`, `q6`, thẻ thưởng); hình vẽ giấy cắt mới ba mươi chín (w2, `read_p2`, `read_p5`, ba `think`, năm thẻ Chơi, hình nền Chơi, ba Dự đoán, ba bước `exp_s1` tới `exp_s3`, bốn lựa chọn q1, ba thẻ q2, hình câu q3, năm lựa chọn q4, hình câu q5 và bốn lựa chọn q5). Icon đồ dùng có sẵn (`ice`, `food_colouring`, `cup`, `water`).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu q1 (ẩn), từ `ocean_current` | 3 |
| `read_p2` | đoạn hai, hình câu q4 (ẩn) | 2 |
| `read_p3` | đoạn ba, từ `warm_current` | 2 |
| `read_p4` | đoạn bốn, câu hỏi mở (hiện), từ `cold_current` | 3 |
| `read_p5` | đoạn năm, thẻ `q2_deep_current` (hiện), từ `deep_current` | 3 |
| `arrange_floor` | thẻ Chơi, hình câu q2 (ẩn) | 2 |
| `exp_s3` | bước ba, bước bốn | 2 |
| `exp_pred_*` (ba ảnh) | Dự đoán, Quan sát | 2 mỗi ảnh |
| `q5` bài 5 | w1 (hiện) | mượn |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: w1 (hình câu q5 bài 5), w2, bốn lựa chọn q1, bốn thẻ q2 (`read_p5` qua `q2_deep_current`), hình câu q3, năm lựa chọn q4, bốn lựa chọn q5, `q6`, `read_p4` (câu hỏi mở). Không ảnh nào hiện hai lần.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` ×2 (w1 ôn `khi-hau-tren-trai-dat/sa-mac-hinh-thanh`, w2 ôn `khi-hau-tren-trai-dat/cac-doi-khi-hau`). Đọc: `read_passage` (năm đoạn, `stop.after: 4`, ba `think`, không `fact`, bốn từ in đậm: `**Ocean currents**{ocean_current}`, `**Warm currents**{warm_current}`, `**Cold currents**{cold_current}`, `**deep current**`), `word_list` (bốn core). Chơi: `arrange_board` `cycle` (năm ô, `fixed: arrange_s1`, bốn thẻ bé đặt, có `background_image`). Thí nghiệm: `home_experiment` (bốn đồ dùng `ice`, `food_colouring`, `cup`, `water`; ba Dự đoán; bốn bước, `adult.*` ở bước một; ba Quan sát). Quiz: `single_choice` ×2, `fill_blank_bank` (bốn thẻ), `true_false` ×2 (q6 lời Na), `multi_choice` (năm lựa chọn, ba đúng). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `gulf_stream` (`common`, bộ `climates` tạm).
- **Recall:** w1 trỏ bài 5 (`sa-mac-hinh-thanh`), w2 trỏ bài 3 (`cac-doi-khi-hau`); w1 mượn hình câu q5 bài 5 (khoá `quiz.q5` của bài đó). Chạy `ids` theo thứ tự bài 1 → 7.
- **Tham chiếu:** `misconception: sea_water_stays_put` (q6) → `_topic.md` (thêm 03/12, `id` trống).
- **Thí nghiệm:** chữ "room-temperature", "nhiệt độ phòng" thay cho mọi chữ "warm water", "nước ấm" ở bước và đồ dùng (luật không nước nóng). "Freeze", "tủ đá" không chạm danh sách cấm.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 42 · 39 · 43 · 44 · 50 = 218; câu Dừng lại nghĩ mười sáu (hai câu); mục tiêu thí nghiệm 10; bước dài nhất 19 (bước một, cộng `adult`); giải thích 34; câu hỏi mở 12; câu mẫu 34; ý dài nhất năm. Câu EN dài nhất mười lăm từ (ý chính hai).
- **Giọng đọc:** VI không chữ số; nghe thử "Gơn-xtrim", "Na Uy", "Ca-na-đa", "A-ta-ca-ma", "dòng hải lưu", "đặc hơn", "phẩm màu". EN nghe thử "Gulf Stream", "Atlantic", "Norway", "Atacama", "denser", "harbours".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** ocean current, surface, swirl, loops, tropical, kilometres, Norway, tropics, Gulf Stream, Atlantic, harbours, Canada, equator, chills, Atacama, denser, creeps, food colouring, room-temperature, tide.
