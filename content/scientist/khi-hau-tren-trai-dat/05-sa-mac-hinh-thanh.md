---
id: f2e82af8-dae1-4ee0-8534-9e870ade624f
topic: khi-hau-tren-trai-dat
slug: sa-mac-hinh-thanh
order: 5
stage: core
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: causal_chain
---

## Tiêu đề
en: How deserts form
vi: Sa mạc hình thành thế nào?
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (bài 5).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-105, ngày 03/12/2026 (người B, soạn bài 5–7). Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can explain why some places get so little rain that they become deserts.
vi: Em giải thích được vì sao có nơi ít mưa tới mức thành sa mạc.
> Stage `core`. Góc Scientist: sa mạc là nơi **thiếu mưa**, không phải nơi nóng; bốn lý do làm thiếu mưa, từ cụ thể tới trừu tượng: núi chặn gió ẩm (vùng bóng mưa) → nằm sâu trong đất liền → không khí khô chìm xuống ở hai dải quanh vùng nhiệt đới → không khí lạnh giữ được rất ít hơi nước (sa mạc vùng cực). Có sa mạc lạnh (Nam Cực, Gô-bi) đứng cạnh sa mạc nóng (Xa-ha-ra, châu Úc) theo `_topic.md`.
> G4: Explorer *Những nơi sống trên Trái Đất* bài 7 đã dạy "sa mạc rất khô, hiếm mưa" và con vật sa mạc; Discoverer *Cây sống thế nào?* bài 9 dạy cây thích nghi nơi khô. Bài này không nói lại con vật, cây; chỉ giải thích **vì sao** khô. Sinh vật sa mạc để bài 7.
> G5: ví dụ khắp thế giới (châu Phi, châu Á, châu Úc, châu Nam Cực, Nam Mỹ ở thẻ thưởng), không xoay quanh Việt Nam. Không bản đồ: dải sa mạc vẽ trên quả cầu giấy cắt tượng trưng (bộ mảnh chung, không châu lục thật).
> Không dạy: lượng mưa bằng số (chỉ ghi ở `[CẦN KIỂM]`), áp cao cận nhiệt như một thuật ngữ, hiệu ứng phơn, hoang mạc hoá, biến đổi khí hậu (để Scientist #9).

## Ý chính
1.en: A desert gets very little rain or snow, and it can be hot or cold.
1.vi: Sa mạc có rất ít mưa hay tuyết, và có thể nóng hoặc lạnh.
2.en: Mountains stop wet winds, so the land behind them gets little rain.
2.vi: Núi chặn gió ẩm, nên vùng đất phía sau núi có rất ít mưa.
3.en: Dry air sinking from high above stops clouds forming over hot deserts.
3.vi: Không khí khô chìm xuống từ trên cao làm mây khó hình thành trên các sa mạc nóng.
> Từ cụ thể tới trừu tượng: sa mạc là gì → núi chặn mưa → không khí chìm xuống. Câu EN mười bốn, mười hai, mười hai từ.
> Ghép ý chính với **câu đầu** đoạn đọc (đếm tay, dev chạy `validate --key-points`): ý một ↔ đoạn một ("A desert is an arid place: it gets very little rain or snow.": desert, get, little, rain, snow); ý hai ↔ đoạn hai ("Mountains can stop rain from reaching the land behind them.": mountain, stop, rain, land, behind); ý ba ↔ đoạn bốn ("Many hot deserts lie where dry air sinks from high above.": hot, desert, dry, air, sink, high, above). Đoạn ba (sâu trong đất liền) chung với ý hai hai từ (wind, land), ít hơn đoạn hai; đoạn năm (sa mạc lạnh) chung với ý một ba từ (little, cold, desert), ít hơn đoạn một.

## Khởi động

> Hai câu `true_false`, một Đúng một Sai, DOK một. w1 ôn bài 4 (gió từ biển mang mưa; nền cho đoạn hai "gió ẩm từ biển"), w2 ôn bài 2 (hai cực lạnh vì nắng xiên, không phải vì xa Mặt Trời; nền cho đoạn bốn, năm). Giãn cách: bài 4 khoảng một ngày, bài 2 khoảng ba ngày.
> Người soạn bài 2, 4 (người A) đổi slug thì sửa `recall_from`. Nếu bài 2, 4 có hình hợp (gió biển mang mây mưa; quả cầu nắng thẳng, nắng xiên), designer đổi sang "Dùng lại hình …" của bài đó và sửa bảng số chỗ.

### w1
id: 201596d0-819f-434b-aa6f-babef27bd68b
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: khi-hau-tren-trai-dat/gio-mua
prompt.en: Monsoon winds blowing in from the sea bring heavy rain.
prompt.vi: Gió mùa thổi vào từ biển mang theo mưa lớn.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung ngang nhìn ngang: biển xanh lam ở bên trái, đất liền xanh lá ở bên phải; vài dải giấy trắng mờ thuôn đầu (gió) đi từ biển vào đất, mang theo những đám mây xám đang mưa trên đất liền. Không mũi tên, không chữ, không số, không bản đồ, không nhà, không người. Từ khoá tìm ảnh (EN): monsoon wind from sea bringing rain clouds illustration
image.alt.en: Rain clouds blowing in from the sea over land
image.alt.vi: Mây mưa từ biển thổi vào đất liền
answer: true
hint.en: Think about what wind picks up as it crosses a warm sea.
hint.vi: Em nghĩ xem gió nhận thêm gì khi thổi qua biển ấm.
explanation_correct.en: Yes. Wind from the sea carries lots of water, so it brings rain.
explanation_correct.vi: Đúng rồi. Gió từ biển mang nhiều hơi nước, nên mang theo mưa.
explanation_wrong.en: It is true. Wet winds from the sea bring the rainy season.
explanation_wrong.vi: Câu này đúng. Gió ẩm từ biển mang tới mùa mưa.
feedback_false.en: Wind over the sea picks up water. On land, that water falls as rain.
feedback_false.vi: Gió trên biển nhận thêm hơi nước. Vào tới đất liền, hơi nước rơi xuống thành mưa.

### w2
id: 6ffa7a7a-6fe7-4351-9583-8b76764d475a
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: khi-hau-tren-trai-dat/vi-sao-xich-dao-nong
prompt.en: The poles are cold because they are farther from the Sun.
prompt.vi: Hai cực lạnh vì ở xa Mặt Trời hơn.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung ngang: Mặt Trời vàng ở mép trái, một quả cầu Trái Đất ở giữa phải (bộ mảnh chung Discoverer #7, không châu lục thật), hai đầu cực phủ trắng, dải giữa xanh lá; vài dải sáng vàng nhạt từ Mặt Trời chiếu tới. Không mũi tên, không chữ, không số, không lưới kinh vĩ. Từ khoá tìm ảnh (EN): sunlight on globe equator poles illustration
image.alt.en: Sunlight reaching a globe with white, icy poles
image.alt.vi: Nắng chiếu tới quả cầu có hai cực trắng băng
answer: false
hint.en: Think about the angle of the sunlight at the poles.
hint.vi: Em nghĩ tới góc chiếu của nắng ở hai cực.
explanation_correct.en: Right. Sunlight hits the poles at a slant, so it is spread thin.
explanation_correct.vi: Đúng vậy. Nắng chiếu xiên xuống hai cực, nên bị trải mỏng ra.
explanation_wrong.en: It is false. Slanted sunlight, not distance, makes the poles cold.
explanation_wrong.vi: Câu này sai. Nắng xiên, chứ không phải khoảng cách, làm hai cực lạnh.
feedback_true.en: The poles are not really farther away. Their sunlight is slanted and weak.
feedback_true.vi: Hai cực không thật sự ở xa hơn. Nắng ở đó chiếu xiên và yếu.
> Đáp án Sai: `explanation_correct` đứng một mình (thẻ ôn). Ôn ý sai của bài 2 (người A) bằng câu khác lời Na. Chữ "slant", "slanted" theo Scientist #1 bài 4 và bài 2 chủ đề này; người A dùng chữ khác thì sửa cho khớp.

## Đọc

> Năm đoạn, hai trăm hai mươi tám từ EN (đếm tay 03/12: ba mươi tư, bốn mươi bảy, năm mươi, bốn mươi bảy, năm mươi), mỗi câu tối đa mười bốn từ. Ký tự EN (bỏ `**`, `{key}`, đếm tay): khoảng 180 · 239 · 258 · 263 · 253, dài nhất đoạn bốn khoảng hai trăm sáu mươi ba. VI khoảng 174 · 248 · 251 · 266 · 263, dài nhất đoạn bốn khoảng hai trăm sáu mươi sáu. Dưới mức soạn 290 / 270. Máy đếm lại.
> Mạch: sa mạc là nơi khô hạn, nóng hay lạnh → núi chặn gió ẩm, vùng bóng mưa → gió mất nước trên đường dài, sa mạc Gô-bi sâu trong đất liền → không khí khô chìm xuống, dải sa mạc nóng → không khí lạnh giữ ít hơi nước, Nam Cực là sa mạc vùng cực.
> Dừng lại nghĩ sau đoạn hai: gió tới vùng đất rất xa biển thì thế nào; đoạn ba trả lời. Không chấm (D6).
> Từ in đậm: arid (đoạn một), rain shadow (đoạn hai), inland (đoạn ba), polar desert (đoạn năm). "Desert" là từ đã biết (core Explorer *Những nơi sống trên Trái Đất* bài 7), không in đậm. Đoạn bốn không có từ in đậm (không dạy thuật ngữ "áp cao cận nhiệt").
> Hình: hai ảnh thật (hình ghép sa mạc nóng và sa mạc lạnh; mặt băng Nam Cực), một cảnh giấy cắt Gô-bi có tuyết mỏng và hai sơ đồ giấy cắt (vùng bóng mưa; quả cầu có dải mưa ở giữa và hai dải khô).

### read
id: db7c7cf5-25bd-43d0-9391-84be2dd4d9f5
type: read_passage
version: 1
stop.after: 2
stop.question.en: Some land is far from any sea. What are winds like when they get there?
stop.question.vi: Có vùng đất nằm rất xa biển. Gió tới được đó thì sẽ thế nào?

#### paragraph read_p1
text.en: A desert is an **arid** place: it gets very little rain or snow. Many deserts are hot, like the Sahara in Africa. But some deserts are cold. Icy Antarctica is the biggest desert of all!
text.vi: Sa mạc là nơi khô hạn: nơi đó có rất ít mưa hay tuyết. Nhiều sa mạc nóng, như sa mạc Xa-ha-ra ở châu Phi. Nhưng cũng có sa mạc lạnh. Châu Nam Cực phủ băng là sa mạc lớn nhất!
image.brief: [ảnh ghép] Hai ảnh xếp trên dưới (luật khung 1), cùng chiều ngang: trên là đồi cát vàng cam ở sa mạc Xa-ha-ra dưới trời xanh (không người, không lạc đà, không xe, không dấu chân rõ); dưới là một thung lũng khô trơ đá xám nâu ở châu Nam Cực, vài vệt tuyết, sông băng ở xa (McMurdo Dry Valleys; ảnh NASA hay USAP, phạm vi công cộng). Không người, không lều, không chữ. Ảnh Sahara: Commons CC0, CC BY hay NASA; không CC BY-SA. Từ khoá tìm ảnh (EN): Sahara sand dunes blue sky; McMurdo Dry Valleys Antarctica bare rock
image.alt.en: Hot sand dunes above, a bare, icy valley below
image.alt.vi: Trên là đồi cát nóng, dưới là thung lũng đá lạnh trơ trụi
fact.en: Only about one fifth of the world's deserts are covered in sand.
fact.vi: Chỉ khoảng một phần năm diện tích sa mạc trên thế giới được phủ cát.
> [CẦN KIỂM] (1) Sa mạc thường được định nghĩa là nơi có lượng mưa (cả tuyết quy ra nước) dưới khoảng hai trăm năm mươi mi-li-mét mỗi năm. (2) Châu Nam Cực (khoảng mười bốn triệu ki-lô-mét vuông) là sa mạc lớn nhất; Xa-ha-ra (khoảng chín triệu ki-lô-mét vuông) là sa mạc nóng lớn nhất. (3) Chỉ khoảng hai mươi phần trăm diện tích sa mạc thế giới là cát (đụn cát, biển cát). Nguồn (chưa mở): USGS, "Deserts: Geology and Resources" (What is a desert?), https://pubs.usgs.gov/gip/deserts/what/ ; NASA Earth Observatory, "Antarctica is a desert"; Encyclopaedia Britannica, "Desert". `fact` không trùng `fact` thẻ thưởng. Chữ cho trẻ không nêu số mi-li-mét.

#### paragraph read_p2
text.en: Mountains can stop rain from reaching the land behind them. Wet wind from the sea blows up the mountainside. As the air rises, it cools, and its water falls as rain. On the far side, the air comes down dry. That land lies in a **rain shadow**.
text.vi: Núi có thể chặn mưa, không cho mưa tới vùng đất phía sau. Gió ẩm từ biển thổi lên sườn núi. Không khí bốc lên thì lạnh đi, và hơi nước trong đó rơi xuống thành mưa. Sang bên kia núi, không khí đi xuống đã khô. Vùng đất ấy nằm trong vùng bóng mưa.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), mẫu `rainShadow` (mặt cắt nhìn ngang, khung ngang): biển xanh lam ở mép trái; giữa khung là một dãy núi xám nâu có đỉnh tuyết; sườn trái (phía biển) phủ rừng xanh đậm, trên đó là những đám mây xám đang mưa (vệt mưa xanh nhạt); sườn phải và vùng đất phía sau màu cát vàng nâu khô, vài bụi cây thấp, trời trong. Gió là những dải giấy trắng mờ thuôn đầu: đi từ biển lên sườn trái, qua đỉnh, xuống sườn phải (dải bên phải mảnh và nhạt hơn). Không mũi tên, không chữ, không số, không nhà, không người. Từ khoá tìm ảnh (EN): rain shadow mountain diagram wet side dry side
image.alt.en: Rain on one side of a mountain, dry land beyond
image.alt.vi: Mưa ở một bên núi, đất khô ở phía bên kia
> [CẦN KIỂM] Hiệu ứng bóng mưa: không khí ẩm bị núi đẩy lên, lạnh đi, hơi nước ngưng tụ thành mây và mưa ở sườn đón gió; sang sườn khuất gió, không khí đi xuống, ấm lên và khô, nên vùng phía sau ít mưa (ví dụ Thung lũng Chết sau dãy Sierra Nevada; Pa-ta-gô-ni-a sau dãy An-đét). Nguồn (chưa mở): NOAA National Weather Service, "Rain shadow" (JetStream glossary); National Geographic Education, "Rain shadow" (chỉ đọc đối chiếu). Thuật ngữ VI "vùng bóng mưa" (có sách gọi "sườn khuất gió", "khuất mưa"); người duyệt chốt. Ý "không khí bốc lên thì lạnh đi, hơi nước thành mây" nối Discoverer *Nước đổi dạng* bài 6 (*Sương, mây và giọt nước*).

#### think read_think_dry
label.en: Dry, with little water left
label.vi: Khô, còn rất ít hơi nước
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung tròn: một vùng đất cát nâu rộng, trời trong không mây, vài dải gió trắng rất mảnh, nhạt. Ba lựa chọn Dừng lại nghĩ cùng khung tròn, cùng mặt đất. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dry wind over empty land illustration
image.alt.en: Thin, pale wind over dry land and a clear sky
image.alt.vi: Gió mảnh, nhạt thổi qua đất khô dưới trời trong

#### think read_think_wet
label.en: Wet and full of rain
label.vi: Ẩm và đầy mưa
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn, cùng mặt đất: những đám mây xám dày đang mưa, gió là dải trắng dày. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): heavy rain clouds over land illustration
image.alt.en: Thick grey clouds raining over the land
image.alt.vi: Mây xám dày đang mưa trên mặt đất

#### think read_think_salty
label.en: Salty, like sea spray
label.vi: Mặn, như bụi nước biển
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn, cùng mặt đất: dải gió trắng mang theo những hạt nhỏ trắng lấm tấm như bụi nước biển. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): wind carrying sea spray droplets illustration
image.alt.en: Wind carrying tiny white specks of sea spray
image.alt.vi: Gió mang theo những hạt bụi nước biển trắng li ti
> Ba hình là kết quả, không chấm; đoạn ba trả lời. Câu hỏi hai câu, tám và mười một từ; lựa chọn dài nhất năm từ.

#### paragraph read_p3
text.en: Winds also lose their water on a long trip over land. The Gobi in Asia lies far **inland**, a very long way from any ocean. High mountains stand to its south, too. So winds reach the Gobi with little water left. Its summers are hot, but its winters are freezing.
text.vi: Gió cũng mất dần hơi nước trên đường dài qua đất liền. Sa mạc Gô-bi ở châu Á nằm sâu trong đất liền, rất xa đại dương. Phía nam nó còn có những dãy núi cao. Vì thế gió tới Gô-bi chỉ còn rất ít hơi nước. Mùa hè ở đó nóng, còn mùa đông thì lạnh buốt.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung ngang 3:2 (khung đọc): sa mạc Gô-bi mùa đông, đồi cát vàng nâu có một lớp tuyết mỏng loang lổ, núi thấp ở xa, trời nhạt. Không người, không lạc đà, không lều, không xe, không đường, không mũi tên, không chữ, không bản đồ. (Đổi từ ảnh thật 04/12: không có ảnh CC0, CC BY chụp Gô-bi mùa đông trên mặt đất.) Từ khoá tìm ảnh (EN): Gobi desert winter snow dunes illustration
image.alt.en: Desert dunes with a thin layer of snow
image.alt.vi: Đồi cát sa mạc phủ một lớp tuyết mỏng
> [CẦN KIỂM] (1) Gô-bi khô vì nằm sâu trong lục địa châu Á và nằm trong vùng bóng mưa của cao nguyên Tây Tạng, dãy Hi-ma-lay-a ở phía nam. (2) Nhiệt độ Gô-bi khoảng âm bốn mươi độ C mùa đông tới khoảng bốn mươi lăm độ C mùa hè; có tuyết mỏng mùa đông. Nguồn (chưa mở): Encyclopaedia Britannica, "Gobi"; WWF, "Eastern Gobi desert steppe" (ecoregion); NASA Earth Observatory, "Gobi Desert". Chữ cho trẻ không nêu số độ, không nêu tên nước (G5).

#### paragraph read_p4
text.en: Many hot deserts lie where dry air sinks from high above. Near the equator, warm wet air rises and drops heavy rain. High up, this dried-out air spreads out and then sinks. Sinking air warms up, so clouds rarely form. Deserts in Africa and Australia lie under it.
text.vi: Nhiều sa mạc nóng nằm nơi không khí khô chìm xuống từ trên cao. Gần xích đạo, không khí nóng ẩm bốc lên và đổ mưa lớn. Trên cao, khí đã khô ấy toả ra rồi chìm xuống. Khí chìm xuống thì ấm lên, nên hiếm khi thành mây. Sa mạc ở châu Phi, châu Úc nằm dưới luồng khí ấy.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), mẫu `airBelts`: một quả cầu Trái Đất giữa khung (bộ mảnh chung Discoverer #7, không châu lục thật, không bờ biển châu Á), có ba dải ngang: dải giữa (quanh xích đạo) xanh lá đậm với những đám mây mưa phía trên; hai dải hai bên (phía bắc và phía nam dải giữa) màu cát vàng, trời trong. Không khí vẽ bằng dải giấy trắng mờ thuôn đầu: bốc lên từ dải giữa, toả sang hai bên phía trên quả cầu, rồi hạ xuống trên hai dải cát (dải hạ xuống nhạt hơn). Không mũi tên, không chữ, không số, không lưới kinh vĩ, không bản đồ. Từ khoá tìm ảnh (EN): Hadley cell rising air equator sinking air desert belts diagram
image.alt.en: A globe with a rainy middle and two dry belts
image.alt.vi: Quả cầu có dải giữa mưa nhiều và hai dải khô
> [CẦN KIỂM] Vòng hoàn lưu Hát-lây (Hadley) đơn giản hoá: không khí nóng ẩm bốc lên ở vùng xích đạo, mưa nhiều; trên cao toả về hai phía, chìm xuống ở khoảng ba mươi độ vĩ bắc và nam; khí chìm nén lại, ấm lên, độ ẩm tương đối giảm nên ít mây, tạo dải sa mạc nóng (Xa-ha-ra, A-rập, Ca-la-ha-ri, sa mạc châu Úc). Nguồn (chưa mở): NOAA National Weather Service, "Global circulations" (JetStream); Met Office, "Global circulation patterns"; NASA Earth Observatory, "Deserts". Chữ cho trẻ không nêu số độ vĩ, không dạy tên "Hadley". Người A dạy "xích đạo mưa nhiều" ở bài 2 hay 3 thì câu thứ hai là nhắc lại.

#### paragraph read_p5
text.en: Cold air holds very little water, so cold places can be deserts too. Over Antarctica, the air is so cold that very little snow falls. It is a **polar desert**. The snow that does fall hardly ever melts. Over a very long time, it has piled up into thick ice.
text.vi: Không khí lạnh giữ được rất ít hơi nước, nên nơi lạnh cũng có thể là sa mạc. Trên châu Nam Cực, không khí lạnh tới mức rất ít tuyết rơi. Đó là một sa mạc vùng cực. Chỗ tuyết rơi xuống gần như không bao giờ tan. Qua rất nhiều năm, tuyết chồng lên thành băng dày.
image.brief: [ảnh] Cao nguyên băng ở châu Nam Cực: mặt băng tuyết trắng phẳng trải tới chân trời, trời xanh trong, có thể có vệt tuyết bị gió thổi trên mặt. Ảnh NASA, NOAA hay USAP (phạm vi công cộng; đọc dòng credit), hay Commons CC0, CC BY. Không người, không trạm, không lều, không xe, không cờ, không chữ. Khác ảnh thung lũng khô trơ đá ở đoạn một. Từ khoá tìm ảnh (EN): Antarctic plateau flat ice sheet blue sky
image.alt.en: Flat white ice stretching far under a blue sky
image.alt.vi: Mặt băng trắng phẳng trải dài dưới trời xanh
> [CẦN KIỂM] (1) Không khí càng lạnh càng giữ được ít hơi nước. (2) Nội địa châu Nam Cực nhận rất ít tuyết, trung bình chỉ khoảng năm mươi mi-li-mét nước mỗi năm, nên là sa mạc vùng cực. (3) Tuyết gần như không tan, tích lại qua hàng trăm nghìn năm thành lớp băng dày tới hơn bốn ki-lô-mét. Nguồn (chưa mở): NASA Earth Observatory, "Antarctica"; British Antarctic Survey, "Antarctic climate"; National Snow and Ice Data Center (NSIDC), "Quick facts on ice sheets". Đoạn này bác ý sai `deserts_always_hot` (câu q6). Thuật ngữ VI "sa mạc vùng cực" (có sách gọi "hoang mạc lạnh"); người duyệt chốt.

### new_words
id: e1be4552-bece-4832-9257-ecd11d388505
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: arid, rain_shadow, inland, polar_desert

## Chơi

> Chuỗi `arrange_board` / `row` (khớp `thinking_tool: causal_chain`): núi làm ra sa mạc thế nào. Năm ô, **không ô mốc**, bé đặt cả năm thẻ: gió ẩm thổi vào từ biển → không khí leo lên núi và lạnh đi → mây hình thành, mưa rơi ở sườn này → không khí khô đi xuống sườn bên kia → vùng đất phía sau có rất ít mưa. Chế độ `check_all`.
> Bậc 2 (cột Scientist bảng SK-081: `row` không mốc). Mỗi nhãn nói rõ "đầu vào" của chặng (gió ẩm, không khí đã lạnh, không khí đã khô), nên chỉ có một thứ tự đúng. Năm thẻ bé đặt nằm trong `arrange_card_count` (bốn tới sáu).
> Năm thẻ vuông giấy cắt cùng mẫu `rainShadow` (một kiểu hình), mỗi thẻ làm nổi một chặng. Không trùng câu Quiz: q1 gọi tên "vùng bóng mưa", q5 áp vào một hòn đảo mới, không hỏi lại chuỗi này.
> Kề nhau: bài 4 (người A) không được là `row`; bài 6 là `cycle`.

### arrange
id: 8329e679-06c8-430c-919b-a1cb2c7e6c9f
type: arrange_board
version: 1
layout: row
prompt.en: How can a mountain make a desert? Put the steps in order.
prompt.vi: Núi có thể làm ra sa mạc thế nào? Em xếp các bước theo thứ tự nhé.
messages.start.en: Follow the wind from the sea, over the mountain. What happens first?
messages.start.vi: Em đi theo gió từ biển, qua ngọn núi. Điều gì xảy ra trước tiên?
messages.done.en: Yes! Wet wind rises and rains, then sinks dry behind the mountain.
messages.done.vi: Đúng rồi! Gió ẩm bốc lên và đổ mưa, rồi đi xuống khô ráo ở sau núi.

#### slot arrange_s1
answer: arrange_wind

#### slot arrange_s2
answer: arrange_rise

#### slot arrange_s3
answer: arrange_rain

#### slot arrange_s4
answer: arrange_sink

#### slot arrange_s5
answer: arrange_desert

#### card arrange_rain
label.en: Clouds form, and rain falls on this side
label.vi: Mây hình thành, mưa rơi ở sườn này
image.brief: [hình vẽ] Giấy cắt style E (SK-105), thẻ vuông mẫu `rainShadow` (biển trái, núi giữa, đất phải): sườn trái có mây xám đang mưa, các phần khác nhạt đi. Năm thẻ cùng cảnh, cùng góc nhìn, chỉ khác chặng được làm nổi. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): rain falling on windward mountain slope illustration
image.alt.en: Grey clouds raining on the mountain's sea side
image.alt.vi: Mây xám đổ mưa ở sườn núi phía biển
feedback.en: Clouds form when rising air cools. What made the air cool?
feedback.vi: Mây hình thành khi không khí bốc lên lạnh đi. Điều gì làm không khí lạnh đi?

#### card arrange_desert
label.en: The land behind gets very little rain
label.vi: Vùng đất phía sau có rất ít mưa
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng thẻ vuông: vùng đất bên phải núi màu cát vàng nâu, vài bụi cây thấp, trời trong; các phần khác nhạt đi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dry desert land behind mountain illustration
image.alt.en: Dry, sandy land behind the mountain
image.alt.vi: Đất cát khô ở phía sau núi
feedback.en: This is the end of the trip. The air has already lost its water.
feedback.vi: Đây là cuối chặng đường. Không khí đã mất hết hơi nước rồi.

#### card arrange_wind
label.en: Wet wind blows in from the sea
label.vi: Gió ẩm thổi vào từ biển
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng thẻ vuông: biển bên trái sáng rõ, vài dải giấy trắng dày (gió ẩm) đi từ mặt biển về phía chân núi; các phần khác nhạt đi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): moist sea wind blowing towards mountain illustration
image.alt.en: Thick, pale wind moving from the sea to the mountain
image.alt.vi: Dải gió dày đi từ biển tới chân núi
feedback.en: Everything starts at the sea, where the wind picks up water.
feedback.vi: Mọi chuyện bắt đầu ở biển, nơi gió nhận thêm hơi nước.

#### card arrange_sink
label.en: Dry air sinks down the far side
label.vi: Không khí khô đi xuống sườn bên kia
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng thẻ vuông: một dải gió trắng mảnh, nhạt đi từ đỉnh núi xuống sườn phải, không có mây; các phần khác nhạt đi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dry air descending leeward slope illustration
image.alt.en: A thin, pale wind sliding down the dry side
image.alt.vi: Dải gió mảnh, nhạt trượt xuống sườn khô
feedback.en: The air is only dry after it has dropped its rain.
feedback.vi: Không khí chỉ khô sau khi đã đổ hết mưa.

#### card arrange_rise
label.en: The air climbs the mountain and cools
label.vi: Không khí leo lên núi và lạnh đi
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng thẻ vuông: dải gió trắng dày đi ngược lên sườn trái của núi, càng lên cao dải càng có ánh xanh lạnh; chưa có mây; các phần khác nhạt đi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): air rising up mountain slope cooling illustration
image.alt.en: Pale wind climbing up the mountainside
image.alt.vi: Dải gió đi ngược lên sườn núi
feedback.en: The wind has to arrive from the sea before it can climb.
feedback.vi: Gió phải từ biển tới nơi rồi mới leo lên núi được.
> Thẻ trong file không theo thứ tự đúng. `feedback` nói điều xảy ra trước, không nói ô số mấy. `prompt` mười một từ (hai câu), `start` mười hai từ (hai câu), `done` mười hai từ; `feedback` dài nhất mười ba từ.

## Quiz

> Hình tư duy: causal_chain (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `fill_blank_bank` (q1, câu Từ mới), `true_false` (q2; q6 lời Na), `multi_choice` (q3, năm lựa chọn, **hai** đáp án đúng), `single_choice` bốn lựa chọn (q4, q5). Một câu misconception: q6 `deserts_always_hot` (thêm vào `_topic.md`).
> Dãy format fbb · tf · mc · sc · sc · tf. Bài 6 sc · fbb · tf · mc · sc · tf; bài 7 tf · fbb · os · mc · sc · tf. Người A đối chiếu bài 4 để hai bài liền nhau không trùng dãy.
> Câu q5 (DOK 3) áp vùng bóng mưa vào một hòn đảo mới. Kiểu hình: q1, q3, q4, q5 toàn giấy cắt; q2 một hình giấy cắt; q6 một ảnh chụp.

### q1
id: f1150676-bc78-4408-9cc4-89aac2592f77
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `arrange_desert`.
image.alt.en: Dry, sandy land behind the mountain
image.alt.vi: Đất cát khô ở phía sau núi
sentence.en: Wet wind loses its water on one side of a mountain. The dry land behind lies in a {1}.
sentence.vi: Gió ẩm mất hơi nước ở một bên núi. Vùng đất khô phía sau nằm trong {1}.
answers: q1_rain_shadow
hint.en: Think about the new word for the dry side of a mountain.
hint.vi: Em nghĩ tới từ mới chỉ phía khô của ngọn núi.
explanation_correct.en: Yes. The dry land behind a mountain lies in a rain shadow.
explanation_correct.vi: Đúng rồi. Vùng đất khô phía sau núi nằm trong vùng bóng mưa.
explanation_wrong.en: The words are rain shadow. The mountain keeps the rain away.
explanation_wrong.vi: Từ cần điền là vùng bóng mưa. Ngọn núi chặn mưa lại.
> Câu Từ mới (SK-047): ô trống là từ core `rain_shadow`; câu không chứa gốc "rain", "shadow". Bốn thẻ danh từ số ít bắt đầu bằng phụ âm (mạo từ "a" không lộ đáp án), cùng là giấy cắt. Câu hai câu, mười một và chín từ. Hình câu hỏi app ẩn.

#### bank q1_rain_shadow
label.en: rain shadow
label.vi: vùng bóng mưa
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Rain on one side of a mountain, dry land beyond
image.alt.vi: Mưa ở một bên núi, đất khô ở phía bên kia

#### bank q1_glacier
label.en: glacier
label.vi: sông băng
feedback.en: A glacier is a slow river of ice. It is not dry land.
feedback.vi: Sông băng là dòng băng trôi chậm. Đó không phải vùng đất khô.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung ngang: một dải băng trắng xanh nhạt chảy xuống giữa hai sườn núi xám, đầu dải băng nứt thành khe. Bốn thẻ cùng khung ngang, cùng bầu trời. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): glacier between mountains illustration
image.alt.en: A river of ice between grey mountains
image.alt.vi: Dòng băng giữa hai sườn núi xám

#### bank q1_valley
label.en: valley
label.vi: thung lũng
feedback.en: A valley is low land between hills. It can be wet or dry.
feedback.vi: Thung lũng là vùng đất thấp giữa các đồi. Nó có thể ẩm hay khô.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung: một thung lũng cỏ xanh giữa hai dãy đồi, con suối nhỏ uốn lượn dưới đáy. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): green valley stream between hills illustration
image.alt.en: A green valley with a stream between hills
image.alt.vi: Thung lũng xanh có con suối giữa các đồi

#### bank q1_canyon
label.en: canyon
label.vi: hẻm núi
feedback.en: A canyon is a deep, steep gap cut by a river.
feedback.vi: Hẻm núi là khe sâu, vách dốc do sông khoét.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung: một hẻm núi sâu vách đỏ cam nhiều lớp, dòng sông xanh mảnh dưới đáy. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): deep canyon river illustration
image.alt.en: A deep, red canyon with a thin river below
image.alt.vi: Hẻm núi sâu màu đỏ, dòng sông mảnh dưới đáy

### q2
id: b0d85f9b-27e4-4dfa-a24d-6a45ca93f9b6
format: true_false
version: 1
dok: 2
prompt.en: Air sinking from high above usually brings lots of rain.
prompt.vi: Không khí chìm xuống từ trên cao thường mang theo nhiều mưa.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A globe with a rainy middle and two dry belts
image.alt.vi: Quả cầu có dải giữa mưa nhiều và hai dải khô
answer: false
hint.en: Think about what happens to air as it sinks.
hint.vi: Em nghĩ xem không khí thế nào khi nó chìm xuống.
explanation_correct.en: Right. Sinking air warms up, so clouds rarely form.
explanation_correct.vi: Đúng vậy. Không khí chìm xuống thì ấm lên, nên hiếm khi thành mây.
explanation_wrong.en: It is false. Sinking air warms up and stays dry.
explanation_wrong.vi: Câu này sai. Không khí chìm xuống thì ấm lên và vẫn khô.
feedback_true.en: Rising air makes rain. Sinking air is dry, so it brings little rain.
feedback_true.vi: Không khí bốc lên mới tạo mưa. Không khí chìm xuống thì khô, nên mang rất ít mưa.
> DOK 2: áp đoạn bốn vào câu khẳng định mới (đảo chiều). Câu chín từ. Đáp án Sai: `explanation_correct` đứng một mình (thẻ ôn).

### q3
id: 34d0ebb8-6da5-4082-a214-52bcfaa47f55
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these can help make a place a desert?
prompt.vi: Những điều nào có thể làm một nơi thành sa mạc?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: Dùng lại hình `read_think_dry`.
image.alt.en: Thin, pale wind over dry land and a clear sky
image.alt.vi: Gió mảnh, nhạt thổi qua đất khô dưới trời trong
hint.en: Think about what stops wet winds from reaching a place.
hint.vi: Em nghĩ xem điều gì ngăn gió ẩm tới một nơi.
explanation_correct.en: Yes. Mountains and a long trip over land both keep rain away.
explanation_correct.vi: Đúng rồi. Núi và đường dài qua đất liền đều giữ mưa ở xa.
explanation_wrong.en: Two are right: mountains blocking wet winds, and being far inland.
explanation_wrong.vi: Có hai điều đúng: núi chặn gió ẩm, và nằm sâu trong đất liền.
> DOK 2: gom ý đoạn hai, ba. `multi_choice` năm lựa chọn, **hai** đáp án đúng. Ba lựa chọn sai: xích đạo (nơi mưa nhiều nhất, đoạn bốn), rừng cây cao (dấu hiệu nhiều mưa), gió biển thổi vào mỗi ngày (mang mưa, nếu không có núi chặn). Năm lựa chọn giấy cắt khung tròn nền kem. Hai đáp án đúng vẽ khác nhau (núi chặn và đường dài qua đồng bằng). Hình câu hỏi app ẩn (`read_think_dry` không hiện trong lượt).

#### option q3_mountains
correct: true
label.en: Mountains block the wet winds
label.vi: Núi chặn gió ẩm
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung tròn nền kem: một dãy núi xám cao, bên trái có mây mưa dồn lại ở chân núi, bên phải trời trong. Năm lựa chọn cùng khung tròn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mountain blocking rain clouds illustration
image.alt.en: Rain clouds piled up against a tall mountain
image.alt.vi: Mây mưa dồn lại trước một dãy núi cao

#### option q3_inland
correct: true
label.en: It is far inland, away from the sea
label.vi: Nơi đó nằm sâu trong đất liền, xa biển
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn: một đồng bằng nâu trải rất xa, một dải biển xanh nhỏ xíu ở tận chân trời bên trái, một dải gió trắng mảnh dần trên đường đi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): vast plain far from the sea illustration
image.alt.en: A wide brown plain with the sea far away
image.alt.vi: Đồng bằng nâu rộng, biển ở tận xa

#### option q3_equator
correct: false
feedback.en: Warm wet air rises at the equator, so it rains a lot there.
feedback.vi: Ở xích đạo, không khí nóng ẩm bốc lên, nên ở đó mưa rất nhiều.
label.en: It is right on the equator
label.vi: Nơi đó nằm ngay trên xích đạo
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn: một phần quả cầu (bộ mảnh chung, không châu lục thật) với dải giữa xanh đậm có mây mưa. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): equator band rain clouds globe illustration
image.alt.en: The middle band of a globe under rain clouds
image.alt.vi: Dải giữa quả cầu dưới những đám mây mưa

#### option q3_trees
correct: false
feedback.en: Lots of tall trees need lots of rain. That is not a desert.
feedback.vi: Nhiều cây cao cần nhiều mưa. Nơi đó không phải sa mạc.
label.en: Tall trees grow all over it
label.vi: Cây cao mọc khắp nơi
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn: một khu rừng cây cao xanh đậm rậm rạp. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dense tall forest illustration
image.alt.en: A thick forest of tall green trees
image.alt.vi: Khu rừng cây cao xanh rậm rạp

#### option q3_sea_wind
correct: false
feedback.en: Wet winds from the sea bring rain, unless mountains block them.
feedback.vi: Gió ẩm từ biển mang mưa tới, trừ khi bị núi chặn.
label.en: Wet winds blow in from the sea daily
label.vi: Ngày nào gió ẩm cũng thổi vào từ biển
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn: biển xanh bên trái, đất thấp bên phải, dải gió trắng dày mang mây vào đất, không có núi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): sea breeze bringing clouds onto flat land illustration
image.alt.en: Thick wind carrying clouds onto flat land
image.alt.vi: Dải gió dày mang mây vào vùng đất thấp

### q4
id: 9815fb74-e282-4ac6-8b6e-cfefb0dfd222
format: single_choice
version: 1
dok: 2
prompt.en: Why is the Gobi so dry?
prompt.vi: Vì sao sa mạc Gô-bi khô như vậy?
image.brief: Dùng lại hình `read_p3`.
image.alt.en: Desert dunes with a thin layer of snow
image.alt.vi: Đồi cát sa mạc phủ một lớp tuyết mỏng
hint.en: Think about the long trip the wind makes.
hint.vi: Em nghĩ tới chặng đường dài của gió.
explanation_correct.en: Yes. Winds cross so much land that little water is left.
explanation_correct.vi: Đúng rồi. Gió đi qua quá nhiều đất liền nên chỉ còn rất ít hơi nước.
explanation_wrong.en: By the time winds reach the Gobi, they have lost their water.
explanation_wrong.vi: Khi gió tới được Gô-bi, gió đã mất hết hơi nước rồi.
> DOK 2: giải thích một nơi thật bằng đoạn ba. Ba lựa chọn sai: nhầm "khô" với "gần Mặt Trời", cát "hút" mây, "lúc nào cũng nóng" (Gô-bi có mùa đông lạnh buốt). Bốn lựa chọn giấy cắt khung tròn. Hình câu hỏi app ẩn.

#### option q4_trip
correct: true
label.en: Winds lose their water before they get there
label.vi: Gió mất hết hơi nước trước khi tới nơi
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung tròn nền kem: một dải gió trắng đi qua đồng bằng và đồi, càng đi càng mảnh, nhạt; vài đám mây nhỏ rơi lại phía sau. Bốn lựa chọn cùng khung tròn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): wind getting thinner over long land journey illustration
image.alt.en: A wind growing thinner as it crosses the land
image.alt.vi: Dải gió mảnh dần khi đi qua đất liền

#### option q4_sun
correct: false
feedback.en: The Gobi is not closer to the Sun. It is dry because little rain arrives.
feedback.vi: Gô-bi không gần Mặt Trời hơn. Nó khô vì có rất ít mưa tới được.
label.en: It is closer to the Sun
label.vi: Nơi đó gần Mặt Trời hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn: một Mặt Trời vàng rất to sát ngay trên một đồi cát. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): huge sun close above sand dune illustration
image.alt.en: A huge Sun hanging close above a dune
image.alt.vi: Mặt Trời rất to ở sát trên đồi cát

#### option q4_sand
correct: false
feedback.en: Sand cannot soak up clouds. Few clouds reach the Gobi at all.
feedback.vi: Cát không hút được mây. Có rất ít mây tới được Gô-bi.
label.en: Its sand soaks up the clouds
label.vi: Cát hút hết mây
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn: một đám mây trắng như đang chìm vào mặt đồi cát. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): cloud sinking into sand illustration
image.alt.en: A cloud sinking into a sandy hill
image.alt.vi: Đám mây như đang chìm vào đồi cát

#### option q4_always_hot
correct: false
feedback.en: The Gobi has freezing winters. It is dry, not always hot.
feedback.vi: Gô-bi có mùa đông lạnh buốt. Nơi đó khô, chứ không phải lúc nào cũng nóng.
label.en: It is hot all year round
label.vi: Nơi đó nóng quanh năm
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn: đồi cát cam dưới Mặt Trời gay gắt, vài làn hơi nóng uốn lượn trên mặt cát. Không mũi tên, không chữ, không nhiệt kế. Từ khoá tìm ảnh (EN): scorching sun over sand dunes heat shimmer illustration
image.alt.en: Orange dunes shimmering under a fierce Sun
image.alt.vi: Đồi cát cam lấp loá dưới nắng gắt

### q5
id: f8998f14-81e0-455a-9569-e1e979d7fa8f
format: single_choice
version: 1
dok: 3
prompt.en: Wet winds always blow onto an island from the east. Tall mountains run down its middle. Where is the driest land?
prompt.vi: Gió ẩm luôn thổi vào một hòn đảo từ phía đông. Giữa đảo có dãy núi cao. Vùng đất khô nhất ở đâu?
image.brief: [hình vẽ] Giấy cắt style E (SK-105), mẫu `islandWind` khung ngang: mặt cắt một hòn đảo nhìn từ phía nam, biển hai bên, dãy núi cao ở giữa đảo; những dải gió trắng đi vào từ mép phải (phía đông). Không đánh dấu nơi nào, không mây, không mưa (không lộ đáp án). Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): island cross section mountain wind illustration
image.alt.en: An island with tall mountains and wind from one side
image.alt.vi: Hòn đảo có núi cao, gió thổi vào từ một phía
hint.en: Think about which side the wind reaches last.
hint.vi: Em nghĩ xem gió tới phía nào sau cùng.
explanation_correct.en: Yes. The wind drops its rain in the east. The west is in a rain shadow.
explanation_correct.vi: Đúng rồi. Gió đổ mưa ở phía đông. Phía tây nằm trong vùng bóng mưa.
explanation_wrong.en: The wind rains on the east side. The west side, behind the mountains, stays dry.
explanation_wrong.vi: Gió đổ mưa ở phía đông. Phía tây, sau dãy núi, vẫn khô.
> DOK 3 "điều gì có khả năng nhất": áp đoạn hai vào một nơi mới. Ba câu, mười, bảy, sáu từ. Bốn lựa chọn giấy cắt khung dọc 4:5 cùng hòn đảo `islandWind`, mỗi lựa chọn có một ngôi sao vàng nhỏ ở một chỗ; phía đông luôn ở bên phải hình, gió vào từ bên phải. Hình câu hỏi hiện mặt cắt chưa có ngôi sao; app ẩn khi mọi lựa chọn có hình.
> [CẦN KIỂM] Nhiều đảo có sườn đón gió mưa nhiều, sườn khuất gió khô (ví dụ đảo Ha-oai, gió mậu dịch thổi từ đông bắc). Nguồn (chưa mở): NOAA National Weather Service Honolulu, "Hawaii climate"; USGS, "Rainfall Atlas of Hawaii". Chữ cho trẻ không nêu tên đảo.

#### option q5_west
correct: true
label.en: On the west side, behind the mountains
label.vi: Ở phía tây, sau dãy núi
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung dọc 4:5, cùng hòn đảo `islandWind` (gió vào từ bên phải): ngôi sao vàng nhỏ trên vùng đất thấp bên trái dãy núi. Bốn lựa chọn cùng hòn đảo, cùng gió, chỉ khác chỗ ngôi sao; không vẽ mây, mưa. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): island leeward side marker illustration
image.alt.en: A star on the low land left of the mountains
image.alt.vi: Ngôi sao trên vùng đất thấp bên trái dãy núi

#### option q5_east
correct: false
feedback.en: The east coast meets the wet wind first, so it gets rain.
feedback.vi: Bờ biển phía đông đón gió ẩm đầu tiên, nên có mưa.
label.en: On the east coast, facing the wind
label.vi: Ở bờ biển phía đông, đón gió
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng hòn đảo: ngôi sao vàng trên bờ biển bên phải, nơi gió vào. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): island windward coast marker illustration
image.alt.en: A star on the coast where the wind arrives
image.alt.vi: Ngôi sao trên bờ biển nơi gió thổi vào

#### option q5_east_slope
correct: false
feedback.en: Air rises and cools on these slopes, so rain falls there.
feedback.vi: Không khí bốc lên và lạnh đi ở sườn này, nên mưa rơi ở đó.
label.en: On the mountain slopes facing east
label.vi: Trên sườn núi quay về phía đông
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng hòn đảo: ngôi sao vàng trên sườn núi bên phải. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): island windward mountain slope marker illustration
image.alt.en: A star on the mountain slope facing the wind
image.alt.vi: Ngôi sao trên sườn núi đón gió

#### option q5_same
correct: false
feedback.en: The mountains split the island into a wet side and a dry side.
feedback.vi: Dãy núi chia hòn đảo thành một phía ẩm và một phía khô.
label.en: It is just as wet everywhere
label.vi: Chỗ nào cũng ẩm như nhau
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng hòn đảo: ba ngôi sao vàng nhỏ ở ba chỗ (bờ phải, đỉnh núi, đất bên trái). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): island three markers illustration
image.alt.en: Three stars spread across the whole island
image.alt.vi: Ba ngôi sao rải khắp hòn đảo

### q6
id: 9708ea79-f541-4b7c-bbf8-9aa64d26cd77
format: true_false
version: 1
dok: 3
misconception: deserts_always_hot
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Deserts are always hot and sandy. A cold place cannot be a desert.
statement.vi: Sa mạc lúc nào cũng nóng và đầy cát. Nơi lạnh không thể là sa mạc.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Những đồi cát cam nhấp nhô dưới trời xanh không mây, chụp từ xa (ví dụ sa mạc Na-míp hay Xa-ha-ra; khác ảnh trên của đoạn một). Commons CC0, CC BY hay NASA; không người, không lạc đà, không xe, không dấu chân rõ, không chữ. Đây là cảnh làm Na nghĩ vậy, không lộ đáp án. Từ khoá tìm ảnh (EN): orange sand dunes clear sky Namib
image.alt.en: Orange sand dunes under a clear blue sky
image.alt.vi: Đồi cát cam dưới trời xanh trong
hint.en: Think about what makes a place a desert: heat, or rain?
hint.vi: Em nghĩ xem điều gì làm một nơi thành sa mạc: nóng, hay mưa?
explanation_correct.en: A desert just needs very little rain or snow. It can be hot or icy cold.
explanation_correct.vi: Sa mạc chỉ cần có rất ít mưa hay tuyết. Sa mạc có thể nóng, hay lạnh giá.
explanation_wrong.en: Deserts can be cold. Icy Antarctica is the biggest desert of all.
explanation_wrong.vi: Sa mạc có thể lạnh. Châu Nam Cực phủ băng là sa mạc lớn nhất.
feedback_true.en: Being dry makes a desert, not being hot. Antarctica is a desert too.
feedback_true.vi: Khô mới làm nên sa mạc, chứ không phải nóng. Châu Nam Cực cũng là sa mạc.
> DOK 3: bắt lỗi lời Na (ý sai `deserts_always_hot`: thấy ảnh sa mạc toàn cát nóng nên nghĩ sa mạc phải nóng). Gợi ý trỏ định nghĩa, không trỏ câu đầu đoạn năm. `explanation_correct` đứng một mình (thẻ ôn), hai câu, chín và bảy từ.

## Câu hỏi mở

> Câu "Vì sao…" (DOK 3): nối đoạn một (sa mạc là nơi ít mưa, tuyết) với đoạn năm (không khí lạnh giữ ít hơi nước; tuyết tích qua rất lâu). Điều nghịch lý "phủ băng mà là sa mạc" là điểm nhấn của bài. Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: 9f714bf8-f483-4809-996f-c3e18f0c2aea
type: open_response
version: 1
dok: 3
prompt.en: Antarctica is covered in ice. Why do scientists call it a desert?
prompt.vi: Châu Nam Cực phủ đầy băng. Vì sao các nhà khoa học gọi nó là sa mạc?
image.brief: Dùng lại hình `read_p5`.
image.alt.en: Flat white ice stretching far under a blue sky
image.alt.vi: Mặt băng trắng phẳng trải dài dưới trời xanh
hints.1.en: Think about what makes a place a desert.
hints.1.vi: Em nghĩ xem điều gì làm một nơi thành sa mạc.
hints.2.en: Think about how much water very cold air can hold.
hints.2.vi: Em nghĩ xem không khí rất lạnh giữ được bao nhiêu hơi nước.
sample.en: A desert is a place with very little rain or snow. The air over Antarctica is so cold it holds little water, so little snow falls. The ice piled up slowly over a very long time.
sample.vi: Sa mạc là nơi có rất ít mưa hay tuyết. Không khí trên châu Nam Cực lạnh tới mức giữ được rất ít hơi nước, nên rất ít tuyết rơi. Băng chồng lên từ từ, qua một thời gian rất dài.
> Câu hỏi mười hai từ (hai câu, năm và bảy); câu mẫu ba mươi bảy từ (giới hạn bốn mươi), câu dài nhất mười lăm từ. Hình là mặt băng (điều cần giải thích), không phải câu trả lời.

#### point open_definition
text.en: Desert means little rain or snow
text.vi: Sa mạc là nơi ít mưa, tuyết

#### point open_cold_air
text.en: Cold air holds little water
text.vi: Khí lạnh giữ ít hơi nước

#### point open_slow_ice
text.en: Ice built up very slowly
text.vi: Băng tích lại rất chậm

## Từ vựng

> Bốn từ core (arid, rain shadow, inland, polar desert; Scientist bốn tới năm), không từ `extra`. Cả bốn in đậm một lần ở phần Đọc: `**arid**` (đoạn một), `**rain shadow**` (đoạn hai), `**inland**` (đoạn ba), `**polar desert**` (đoạn năm). "Desert" là core Explorer, không lặp.

### arid
id: cd7881cd-9ed7-4138-92f9-86c87c7ee3bc
tier: core
term.en: arid
term.vi: khô hạn
example.en: An arid land gets very little rain all year.
example.vi: Vùng đất khô hạn có rất ít mưa suốt cả năm.
image.brief: Dùng lại hình `q6`.
image.alt.en: Orange sand dunes under a clear blue sky
image.alt.vi: Đồi cát cam dưới trời xanh trong

### rain_shadow
id: b3b21132-b336-426b-bfcc-1c9cec3808a3
tier: core
term.en: rain shadow
term.vi: vùng bóng mưa
example.en: The land behind a tall mountain can be in a rain shadow.
example.vi: Vùng đất phía sau một ngọn núi cao có thể nằm trong vùng bóng mưa.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Rain on one side of a mountain, dry land beyond
image.alt.vi: Mưa ở một bên núi, đất khô ở phía bên kia

### inland
id: c8393422-2d93-4d66-822c-80cf5c4b438a
tier: core
term.en: inland
term.vi: sâu trong đất liền
example.en: Places far inland are a long way from the sea.
example.vi: Những nơi sâu trong đất liền ở rất xa biển.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: Desert dunes with a thin layer of snow
image.alt.vi: Đồi cát sa mạc phủ một lớp tuyết mỏng

### polar_desert
id: 2edbca62-e848-4994-9262-05a4f797c41e
tier: core
term.en: polar desert
term.vi: sa mạc vùng cực
example.en: Antarctica is the biggest polar desert on Earth.
example.vi: Châu Nam Cực là sa mạc vùng cực lớn nhất Trái Đất.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: Flat white ice stretching far under a blue sky
image.alt.vi: Mặt băng trắng phẳng trải dài dưới trời xanh

## Thưởng

### atacama
id: 89e4d22e-cd86-4533-b553-15a4634e1fae
set: climates
rarity: common
name.en: Atacama Desert
name.vi: Sa mạc A-ta-ca-ma
tag.en: One of the driest places on Earth
tag.vi: Một trong những nơi khô nhất Trái Đất
fact.en: It is so dry that scientists test Mars robots there!
fact.vi: Nơi này khô tới mức các nhà khoa học thử rô-bốt sao Hoả ở đây!
image.brief: [ảnh] Sa mạc A-ta-ca-ma (Chi-lê): đồi đá và cát nâu đỏ trơ trụi, không cây, trời xanh, núi lửa phủ tuyết ở xa (ví dụ Valle de la Luna). Ảnh ESO (chỉ khi trang gốc ghi CC BY 4.0), NASA (phạm vi công cộng) hay Commons CC0, CC BY; không CC BY-SA. Không người, không xe, không đài thiên văn làm chủ thể, không chữ. Thẻ vuông: cảnh giữa khung. Từ khoá tìm ảnh (EN): Atacama Desert Valle de la Luna landscape
image.alt.en: Bare reddish hills under a deep blue sky
image.alt.vi: Đồi đá đỏ nâu trơ trụi dưới trời xanh thẳm
> [CẦN KIỂM] (1) A-ta-ca-ma là một trong những sa mạc không phải vùng cực khô nhất thế giới; vài trạm đo hầu như không ghi được mưa trong nhiều năm. (2) NASA thử rô-bốt, máy khoan tìm sự sống cho sao Hoả ở A-ta-ca-ma (dự án ARADS) vì đất rất khô, giống sao Hoả. Nguồn (chưa mở): NASA, "NASA tests life-detecting rover in Atacama Desert" (ARADS); Encyclopaedia Britannica, "Atacama Desert". Vì sao A-ta-ca-ma khô (dòng biển lạnh ven bờ, vùng bóng mưa An-đét, khí chìm) được bài 6 giải thích một phần (đoạn bốn). `fact` không trùng `fact` đoạn một.
> Bộ thẻ `climates` là tên tạm; người A chốt khoá bộ ở `_topic.md` thì sửa dòng `set` cho khớp.

## Ghi chú cho hoạ sĩ

- **Không bản đồ.** Dải sa mạc, dải mưa vẽ trên quả cầu giấy cắt tượng trưng (bộ mảnh chung Discoverer #7, không châu lục thật, không bờ biển châu Á, không lưới kinh vĩ). Không ảnh vệ tinh có châu Á, Đông Nam Á.
- **Ảnh thật mới:** `read_p1` (hình ghép trên dưới: đồi cát Xa-ha-ra; thung lũng khô McMurdo, châu Nam Cực), `read_p5` (cao nguyên băng Nam Cực), `q6` (đồi cát cam, khác ảnh Xa-ha-ra ở đoạn một), thẻ thưởng (A-ta-ca-ma). Ưu tiên NASA, NOAA, USAP (phạm vi công cộng), ESO chỉ khi trang ghi CC BY 4.0, Commons CC0, CC BY. Không CC BY-SA, không ảnh AI, không người, không lạc đà, không xe.
- **Mẫu giấy cắt của bài (đề xuất tên trong kit chủ đề):**
  - `rainShadow`: mặt cắt nhìn ngang, biển trái, dãy núi giữa có đỉnh tuyết, sườn trái rừng xanh có mây mưa, sườn phải và đất phía sau màu cát khô; gió là dải giấy trắng mờ thuôn đầu (dày, ẩm bên trái; mảnh, nhạt bên phải). Dùng cho `read_p2` (khung ngang), năm thẻ Chơi (thẻ vuông, mỗi thẻ làm nổi một chặng, phần khác nhạt đi).
  - `airBelts`: quả cầu ba dải (giữa xanh có mây mưa, hai bên màu cát trời trong), dải khí bốc lên ở giữa, toả hai bên, hạ xuống trên dải cát. Dùng cho `read_p4`; lựa chọn `q3_equator` là một phần quả cầu này.
  - `islandWind`: mặt cắt hòn đảo nhìn từ phía nam, núi giữa, gió vào từ bên phải. Dùng cho hình câu q5 và bốn lựa chọn q5 (ngôi sao vàng ở bốn chỗ).
- **Gió, không khí** vẽ bằng dải giấy trắng mờ thuôn đầu, dày khi ẩm, mảnh và nhạt khi khô; không mũi tên. Không chữ, không số, không nhiệt kế.
- **Chuỗi cùng cảnh (luật khung 8):** năm thẻ Chơi cùng cảnh `rainShadow`; ba `think` cùng khung tròn, cùng mặt đất; bốn thẻ q1 cùng khung ngang; năm lựa chọn q3 cùng khung tròn nền kem; bốn lựa chọn q4 cùng khung tròn; bốn lựa chọn q5 cùng hòn đảo.
- **Gô-bi (`read_p3`) là hình vẽ giấy cắt** (đổi 04/12, không có ảnh thật hợp giấy phép chụp trên mặt đất): đồi cát, tuyết mỏng loang lổ, núi thấp xa, trời nhạt.
- **Số hình cần làm:** ảnh thật mới bốn (`read_p1` hình ghép hai ảnh, `read_p5`, `q6`, thẻ thưởng); hình vẽ giấy cắt mới ba mươi tư (w1, w2, `read_p2`, `read_p3`, `read_p4`, ba `think`, năm thẻ Chơi, ba thẻ q1, năm lựa chọn q3, bốn lựa chọn q4, hình câu q5 và bốn lựa chọn q5).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p2` | đoạn hai, thẻ `q1_rain_shadow` (hiện), từ `rain_shadow` | 3 |
| `read_p3` | đoạn ba, hình câu q4 (ẩn), từ `inland` | 3 |
| `read_p4` | đoạn bốn, hình câu q2 (hiện) | 2 |
| `read_p5` | đoạn năm, câu hỏi mở (hiện), từ `polar_desert` | 3 |
| `arrange_desert` | thẻ Chơi, hình câu q1 (ẩn) | 2 |
| `read_think_dry` | Dừng lại nghĩ, hình câu q3 (ẩn) | 2 |
| `q6` | hình câu q6 (hiện), từ `arid` | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: w1, w2, bốn thẻ q1 (`read_p2` qua `q1_rain_shadow`), `read_p4` (q2), năm lựa chọn q3, bốn lựa chọn q4, bốn lựa chọn q5, `q6`, `read_p5` (câu hỏi mở). Không ảnh nào hiện hai lần.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` ×2 (w1 ôn `khi-hau-tren-trai-dat/gio-mua`, w2 ôn `khi-hau-tren-trai-dat/vi-sao-xich-dao-nong`). Đọc: `read_passage` (năm đoạn, `stop.after: 2`, ba `think`, một `fact` ở đoạn một, bốn từ in đậm: `**arid**`, `**rain shadow**`, `**inland**`, `**polar desert**`), `word_list` (bốn core). Chơi: `arrange_board` `row` (năm ô, không ô mốc, năm thẻ bé đặt). Không thí nghiệm. Quiz: `fill_blank_bank` (bốn thẻ), `true_false` ×2 (q6 lời Na), `multi_choice` (năm lựa chọn, hai đúng), `single_choice` ×2. DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `atacama` (`common`, bộ `climates` tạm).
- **Recall:** w1, w2 trỏ slug bài 4, bài 2 theo bảng Danh sách bài (`gio-mua`, `vi-sao-xich-dao-nong`); người A đổi slug thì sửa ở đây.
- **Tham chiếu:** `misconception: deserts_always_hot` (q6) → `_topic.md` (thêm 03/12, `id` trống).
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 34 · 47 · 50 · 47 · 50 = 228; câu Dừng lại nghĩ mười chín (hai câu); câu hỏi mở 12; câu mẫu 37; ý dài nhất sáu. Câu EN dài nhất mười lăm từ (câu mẫu câu hai); đoạn đọc dài nhất mười bốn (đoạn ba câu hai).
- **Giọng đọc:** VI không chữ số; nghe thử "Xa-ha-ra", "Gô-bi", "A-ta-ca-ma", "Chi-lê" (không có trong chữ), "vùng bóng mưa", "sa mạc vùng cực", "khô hạn", "rô-bốt sao Hoả". EN nghe thử "arid", "Gobi", "Atacama", "Antarctica", "inland".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** arid, desert, Sahara, Antarctica, rain shadow, mountainside, inland, Gobi, freezing, equator, dried-out, sinking, polar, glacier, canyon, Atacama, robots.
