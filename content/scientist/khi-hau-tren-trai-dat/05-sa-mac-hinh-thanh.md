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
1.en: Deserts get very little rain, and some are cold.
1.vi: Sa mạc có rất ít mưa, và có cả sa mạc lạnh.
2.en: Mountains stop wet wind, so the land behind stays dry.
2.vi: Núi chặn gió ẩm, nên vùng đất phía sau núi vẫn khô.
3.en: Sinking air gets warm and dry, so hot deserts have few clouds.
3.vi: Không khí chìm xuống thì ấm và khô, nên sa mạc nóng ít mây.
> Từ cụ thể tới trừu tượng: sa mạc ít mưa (nóng hay lạnh) → núi chặn mưa → không khí chìm xuống. Câu EN chín, mười một, mười hai từ. Không ý nào chứa thuật ngữ mới (K8).
> K1–K16 (SK-138, 08/12): bậc viết lại chữ; trước trượt 7/16 (K1, K3, K4, K5, K8 một phần, K10, K13) → sau 0/16 (tự chấm); K14 = 4 (arid, rain shadow, inland, polar desert; "monsoon", "climate zone" ở lựa chọn q1 là từ bài 3, 4 đã học). Ghép dự kiến [1,2,4] (không đổi bảng `KeyPointPicturesTests`).
> Ghép ý chính với **câu đầu** đoạn đọc (đếm tay, dev chạy `validate --key-points`): ý một ↔ đoạn một ("Why does a desert get so little rain?": desert, get, little, rain); ý hai ↔ đoạn hai ("What happens when wet wind meets a mountain?": wet, wind, mountain); ý ba ↔ đoạn bốn ("Why do hot deserts have so few clouds?": hot, desert, few, cloud). Đoạn một chung với ý ba hai từ (desert, get), ít hơn đoạn bốn (bốn từ); đoạn năm ("Is icy Antarctica really a desert?") chung với ý một một từ (desert).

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
explanation_wrong.en: It is true. Wind picks up water over the sea, so it brings rain.
explanation_wrong.vi: Câu này đúng. Gió nhận thêm hơi nước trên biển, nên mang theo mưa.
feedback_false.en: Wind picks up water over the sea, so it rains when it reaches land.
feedback_false.vi: Gió nhận thêm hơi nước trên biển, nên khi tới đất liền thì có mưa.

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
explanation_wrong.en: It is false. Sunlight hits the poles at a slant, so it is weak.
explanation_wrong.vi: Câu này sai. Nắng chiếu xiên xuống hai cực, nên nắng ở đó yếu.
feedback_true.en: The poles are not farther away. Slanted sunlight spreads thin, so it is weak.
feedback_true.vi: Hai cực không ở xa hơn. Nắng xiên trải mỏng ra, nên nắng ở đó yếu.
> Đáp án Sai: `explanation_correct` đứng một mình (thẻ ôn). Ôn ý sai của bài 2 (người A) bằng câu khác lời Na. Chữ "slant", "slanted" theo Scientist #1 bài 4 và bài 2 chủ đề này; người A dùng chữ khác thì sửa cho khớp.

## Đọc

> Câu hỏi trục: Why do some places get almost no rain? · Vì sao có nơi gần như không có mưa?
> Viết lại chữ 08/12 (SK-138, nháp AI). Năm đoạn, khoảng hai trăm sáu từ EN (đếm tay: ba mươi chín, bốn mươi bốn, bốn mươi, ba mươi tám, bốn mươi lăm), mỗi câu tối đa mười hai từ. Ký tự EN (bỏ `**`, đếm tay): khoảng 202 · 224 · 200 · 208 · 236; VI soạn khoảng 175 · 230 · 215 · 215 · 245 (đoạn năm sát mức, máy đếm lại).
> Mạch (có từ nối): vì sao sa mạc ít mưa, nóng hay lạnh → vì sao núi chặn mưa → vì sao nơi xa biển ít mưa → vì sao sa mạc nóng ít mây → vì sao cả sa mạc lạnh cũng ít mưa; đoạn cuối trả lời trục "mọi sa mạc là nơi ít khi có không khí ẩm tới". Câu hỏi dẫn mở đoạn một, hai, bốn, năm.
> Dừng lại nghĩ sau đoạn hai: gió tới vùng đất rất xa biển thì thế nào; đoạn ba trả lời (xô thủng cạn nước). Không chấm (D6).
> Từ in đậm: arid (đoạn một), rain shadow (đoạn hai), inland (đoạn ba), polar desert (đoạn năm), mỗi từ đứng sau câu tả ý (K3). "Desert" không in đậm.
> Soát K15 (câu sự kiện mới / câu đỡ): đoạn một 2/2 (câu hỏi, đặt tên); đoạn hai 3/3 (câu hỏi, ly nước đá, đặt tên); đoạn ba 3/2 (xô thủng, đặt tên); đoạn bốn 3/2 (câu hỏi, câu nhắc xích đạo mưa nhiều); đoạn năm 3/3. K16: không đoạn nào có số.
> Hình giữ nguyên (chữ đổi, ảnh giữ): hình ghép sa mạc nóng và lạnh, sơ đồ vùng bóng mưa, cảnh Gô-bi giấy cắt, quả cầu hai dải khô, mặt băng Nam Cực.
> [CẦN KIỂM] So sánh mới ở bài: (1) "xô thủng cạn nước khi đi đường dài" nói gió mất dần hơi nước (rơi thành mưa) trên đường vào sâu đất liền; (2) "ly nước đá đọng nước bên ngoài" nói không khí lạnh đi thì hơi nước ngưng lại (cùng nguyên lý với không khí leo núi lạnh đi, rơi hơi nước). Người duyệt xem hai so sánh có dễ gây hiểu sai (xô thủng không nói được "mưa rơi" ra sao).

### read
id: db7c7cf5-25bd-43d0-9391-84be2dd4d9f5
type: read_passage
version: 1
stop.after: 2
stop.question.en: Some land is far from any sea. What are winds like when they get there?
stop.question.vi: Có vùng đất nằm rất xa biển. Gió tới được đó thì sẽ thế nào?

#### paragraph read_p1
text.en: Why does a desert get so little rain? Many deserts are hot, like the Sahara in Africa. But Antarctica, covered in ice, is the biggest desert of all! A place with very little rain or snow is called **arid**.
text.vi: Vì sao sa mạc có rất ít mưa? Nhiều sa mạc nóng, như sa mạc Xa-ha-ra ở châu Phi. Nhưng châu Nam Cực phủ băng mới là sa mạc lớn nhất! Nơi có rất ít mưa hay tuyết được gọi là khô hạn.
image.brief: [ảnh ghép] Hai ảnh xếp trên dưới (luật khung 1), cùng chiều ngang: trên là đồi cát vàng cam ở sa mạc Xa-ha-ra dưới trời xanh (không người, không lạc đà, không xe, không dấu chân rõ); dưới là một thung lũng khô trơ đá xám nâu ở châu Nam Cực, vài vệt tuyết, sông băng ở xa (McMurdo Dry Valleys; ảnh NASA hay USAP, phạm vi công cộng). Không người, không lều, không chữ. Ảnh Sahara: Commons CC0, CC BY hay NASA; không CC BY-SA. Từ khoá tìm ảnh (EN): Sahara sand dunes blue sky; McMurdo Dry Valleys Antarctica bare rock
image.alt.en: Hot sand dunes above, a bare, icy valley below
image.alt.vi: Trên là đồi cát nóng, dưới là thung lũng đá lạnh trơ trụi
fact.en: Only about one fifth of the world's deserts are covered in sand.
fact.vi: Chỉ khoảng một phần năm diện tích sa mạc trên thế giới được phủ cát.
> [CẦN KIỂM] (1) Sa mạc thường được định nghĩa là nơi có lượng mưa (cả tuyết quy ra nước) dưới khoảng hai trăm năm mươi mi-li-mét mỗi năm. (2) Châu Nam Cực (khoảng mười bốn triệu ki-lô-mét vuông) là sa mạc lớn nhất; Xa-ha-ra (khoảng chín triệu ki-lô-mét vuông) là sa mạc nóng lớn nhất. (3) Chỉ khoảng hai mươi phần trăm diện tích sa mạc thế giới là cát (đụn cát, biển cát). Nguồn (chưa mở): USGS, "Deserts: Geology and Resources" (What is a desert?), https://pubs.usgs.gov/gip/deserts/what/ ; NASA Earth Observatory, "Antarctica is a desert"; Encyclopaedia Britannica, "Desert". `fact` không trùng `fact` thẻ thưởng. Chữ cho trẻ không nêu số mi-li-mét.

#### paragraph read_p2
text.en: What happens when wet wind meets a mountain? Air pushed up the slope gets cold. Cold air drops its water as rain. A cold glass gets wet outside in the same way. Behind the mountain, the land stays dry. This is a **rain shadow**.
text.vi: Chuyện gì xảy ra khi gió ẩm gặp một ngọn núi? Không khí bị đẩy lên sườn núi thì lạnh đi. Không khí lạnh làm hơi nước rơi xuống thành mưa. Ly nước đá cũng đọng nước bên ngoài theo cách ấy. Phía sau núi, đất vẫn khô. Đó là một vùng bóng mưa.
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
text.en: A leaky bucket empties on a long walk. Wind from the sea empties the same way over land. The Gobi in Asia is very far from any ocean. We say it lies **inland**. So very little rain ever reaches it.
text.vi: Một cái xô thủng sẽ cạn nước khi đi đường dài. Gió từ biển cũng cạn hơi nước như thế khi đi qua đất liền. Sa mạc Gô-bi ở châu Á nằm rất xa đại dương. Ta nói nó nằm sâu trong đất liền. Vì vậy rất ít mưa tới được đó.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung ngang 3:2 (khung đọc): sa mạc Gô-bi mùa đông, đồi cát vàng nâu có một lớp tuyết mỏng loang lổ, núi thấp ở xa, trời nhạt. Không người, không lạc đà, không lều, không xe, không đường, không mũi tên, không chữ, không bản đồ. (Đổi từ ảnh thật 04/12: không có ảnh CC0, CC BY chụp Gô-bi mùa đông trên mặt đất.) Từ khoá tìm ảnh (EN): Gobi desert winter snow dunes illustration
image.alt.en: Desert dunes with a thin layer of snow
image.alt.vi: Đồi cát sa mạc phủ một lớp tuyết mỏng
> [CẦN KIỂM] (1) Gô-bi khô vì nằm sâu trong lục địa châu Á và nằm trong vùng bóng mưa của cao nguyên Tây Tạng, dãy Hi-ma-lay-a ở phía nam. (2) Nhiệt độ Gô-bi khoảng âm bốn mươi độ C mùa đông tới khoảng bốn mươi lăm độ C mùa hè; có tuyết mỏng mùa đông. Nguồn (chưa mở): Encyclopaedia Britannica, "Gobi"; WWF, "Eastern Gobi desert steppe" (ecoregion); NASA Earth Observatory, "Gobi Desert". Chữ cho trẻ không nêu số độ, không nêu tên nước (G5).

#### paragraph read_p4
text.en: Why do hot deserts have so few clouds? Near the equator, warm wet air rises and makes heavy rain. Dry air spreads out high up, then sinks. Sinking air warms up. Warm air keeps its water, so clouds rarely form.
text.vi: Vì sao sa mạc nóng có rất ít mây? Gần xích đạo, không khí nóng ẩm bốc lên và đổ mưa lớn. Không khí khô toả ra trên cao, rồi chìm xuống. Không khí chìm xuống thì ấm lên. Không khí ấm giữ được hơi nước, nên mây hiếm khi hình thành.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), mẫu `airBelts`: một quả cầu Trái Đất giữa khung (bộ mảnh chung Discoverer #7, không châu lục thật, không bờ biển châu Á), có ba dải ngang: dải giữa (quanh xích đạo) xanh lá đậm với những đám mây mưa phía trên; hai dải hai bên (phía bắc và phía nam dải giữa) màu cát vàng, trời trong. Không khí vẽ bằng dải giấy trắng mờ thuôn đầu: bốc lên từ dải giữa, toả sang hai bên phía trên quả cầu, rồi hạ xuống trên hai dải cát (dải hạ xuống nhạt hơn). Không mũi tên, không chữ, không số, không lưới kinh vĩ, không bản đồ. Từ khoá tìm ảnh (EN): Hadley cell rising air equator sinking air desert belts diagram
image.alt.en: A globe with a rainy middle and two dry belts
image.alt.vi: Quả cầu có dải giữa mưa nhiều và hai dải khô
> [CẦN KIỂM] Vòng hoàn lưu Hát-lây (Hadley) đơn giản hoá: không khí nóng ẩm bốc lên ở vùng xích đạo, mưa nhiều; trên cao toả về hai phía, chìm xuống ở khoảng ba mươi độ vĩ bắc và nam; khí chìm nén lại, ấm lên, độ ẩm tương đối giảm nên ít mây, tạo dải sa mạc nóng (Xa-ha-ra, A-rập, Ca-la-ha-ri, sa mạc châu Úc). Nguồn (chưa mở): NOAA National Weather Service, "Global circulations" (JetStream); Met Office, "Global circulation patterns"; NASA Earth Observatory, "Deserts". Chữ cho trẻ không nêu số độ vĩ, không dạy tên "Hadley". Người A dạy "xích đạo mưa nhiều" ở bài 2 hay 3 thì câu thứ hai là nhắc lại.

#### paragraph read_p5
text.en: Is icy Antarctica really a desert? Yes! Cold air holds very little water, so almost no snow falls. Over ages, the little snow piles up into thick ice. We call such a place a **polar desert**. So a desert is a place with very little rain or snow.
text.vi: Châu Nam Cực toàn băng, có thật là sa mạc không? Có! Không khí lạnh giữ rất ít hơi nước, nên gần như không có tuyết rơi. Chút tuyết chồng lên thành băng dày. Ta gọi nơi như vậy là sa mạc vùng cực. Vì thế sa mạc là nơi có rất ít mưa hay tuyết.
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
> Soát K5, K8, K10, K13 (SK-138, 08/12): K5 đoạn cuối trả lời trục, câu hỏi dẫn ở đoạn một, hai, bốn, năm; K8 ba ý chính không có thuật ngữ mới; K10 mỗi câu có dòng "dựa trên đoạn n", chỗ lệch (Gô-bi mùa đông, cây cao) đã bỏ; K13 mọi giải thích, feedback có vì/nên hoặc so sánh; mọi `explanation_*`, `hint`, `feedback` EN ≤ mười lăm từ mỗi câu (đếm tay).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `fill_blank_bank` (q1, câu Từ mới), `true_false` (q2; q6 lời Na), `multi_choice` (q3, năm lựa chọn, **hai** đáp án đúng), `single_choice` bốn lựa chọn (q4, q5). Một câu misconception: q6 `deserts_always_hot` (thêm vào `_topic.md`).
> Dãy format fbb · tf · mc · sc · sc · tf. Bài 6 sc · fbb · tf · mc · sc · tf; bài 7 tf · fbb · os · mc · sc · tf. Người A đối chiếu bài 4 để hai bài liền nhau không trùng dãy.
> Câu q5 (DOK 3) áp vùng bóng mưa vào một hòn đảo mới. Kiểu hình: q1, q3, q4, q5 toàn giấy cắt; q2 một hình giấy cắt; q6 một ảnh chụp.

### q1
id: f1150676-bc78-4408-9cc4-89aac2592f77
format: fill_blank_bank
version: 2
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `arrange_desert`.
image.alt.en: Dry, sandy land behind the mountain
image.alt.vi: Đất cát khô ở phía sau núi
sentence.en: Wet wind loses its water on one side of a mountain. The dry land behind it lies in a {1}.
sentence.vi: Gió ẩm mất hơi nước ở một bên núi. Vùng đất khô phía sau nó nằm trong {1}.
answers: q1_rain_shadow
hint.en: Think about which side of the mountain gets the rain.
hint.vi: Em nghĩ xem bên nào của ngọn núi được hưởng mưa.
explanation_correct.en: Yes. Rain falls on the wind's side, so the land behind stays dry.
explanation_correct.vi: Đúng rồi. Mưa rơi ở phía đón gió, nên vùng đất phía sau vẫn khô.
explanation_wrong.en: The rain fell on the other side, so this land is a rain shadow.
explanation_wrong.vi: Mưa đã rơi ở phía bên kia, nên vùng đất này là vùng bóng mưa.
> Dựa trên đoạn hai (K10). Câu Từ mới (SK-047): ô trống là từ core `rain_shadow`; câu không chứa gốc "rain", "shadow". Bốn thẻ danh từ số ít bắt đầu bằng phụ âm (mạo từ "a" không lộ đáp án). Ba lựa chọn sai là ba từ bé đã học ở bài 3, 4 và bài này (K11, K14: không thêm từ mới; không còn "glacier", "valley", "canyon" lấp chỗ). Đổi lựa chọn nên `version` 1 → 2. Hình câu hỏi app ẩn. Hai câu, mười một và chín từ.

#### bank q1_rain_shadow
label.en: rain shadow
label.vi: vùng bóng mưa
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Rain on one side of a mountain, dry land beyond
image.alt.vi: Mưa ở một bên núi, đất khô ở phía bên kia

#### bank q1_polar_desert
label.en: polar desert
label.vi: sa mạc vùng cực
feedback.en: A polar desert is a cold place with almost no snow. Mountains do not make it.
feedback.vi: Sa mạc vùng cực là nơi lạnh, gần như không có tuyết. Núi không tạo ra nó.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung ngang: một mặt băng trắng xanh nhạt phẳng trải tới chân trời, trời xanh nhạt, không núi, không cây. Bốn thẻ cùng khung ngang, cùng bầu trời. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): flat ice plain pale blue sky illustration
image.alt.en: A flat white ice plain under a pale sky
image.alt.vi: Mặt băng trắng phẳng dưới bầu trời nhạt

#### bank q1_monsoon
label.en: monsoon
label.vi: gió mùa
feedback.en: A monsoon is a wind that changes direction with the seasons.
feedback.vi: Gió mùa là gió đổi chiều theo mùa.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung: biển bên trái, đất liền bên phải, dải gió trắng thuôn đầu đi từ biển vào đất, vài đám mây xám trên đất liền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): monsoon wind from sea to land illustration
image.alt.en: Wind blowing in from the sea over the land
image.alt.vi: Gió thổi từ biển vào đất liền

#### bank q1_climate_zone
label.en: climate zone
label.vi: đới khí hậu
feedback.en: A climate zone is a wide band of similar climate.
feedback.vi: Đới khí hậu là một dải rộng có khí hậu giống nhau.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung: một phần quả cầu (bộ mảnh chung Discoverer #7, không châu lục thật) có ba dải ngang màu khác nhau (xanh lục đậm, vàng cát, xanh lá non). Không mũi tên, không chữ, không số, không lưới kinh vĩ. Từ khoá tìm ảnh (EN): globe with three coloured bands illustration
image.alt.en: A globe with three bands of different colours
image.alt.vi: Quả cầu có ba dải màu khác nhau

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
explanation_correct.en: Right. Warm, sinking air keeps its water, so it brings few clouds.
explanation_correct.vi: Đúng vậy. Không khí ấm đang chìm xuống giữ được hơi nước, nên ít mây.
explanation_wrong.en: It is false. Sinking air warms up, so it keeps its water and stays dry.
explanation_wrong.vi: Câu này sai. Không khí chìm xuống thì ấm lên, nên giữ được hơi nước và vẫn khô.
feedback_true.en: Rising air makes rain. Sinking air is dry, so it brings little rain.
feedback_true.vi: Không khí bốc lên mới tạo mưa. Không khí chìm xuống thì khô, nên mang rất ít mưa.
> DOK 2: dựa trên đoạn bốn (K10), áp vào câu khẳng định mới (đảo chiều). Câu chín từ. Đáp án Sai: `explanation_correct` đứng một mình (thẻ ôn); giải thích đổi lời so với câu chính đoạn bốn (K13).

### q3
id: 34d0ebb8-6da5-4082-a214-52bcfaa47f55
format: multi_choice
version: 2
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
explanation_correct.en: Yes. Both stop wet wind from arriving, so the land stays dry.
explanation_correct.vi: Đúng rồi. Cả hai đều ngăn gió ẩm tới nơi, nên đất vẫn khô.
explanation_wrong.en: Two are right, because mountains and distance both keep wet wind away.
explanation_wrong.vi: Có hai điều đúng, vì núi và đường xa đều giữ gió ẩm ở lại phía xa.
> DOK 2: dựa trên đoạn hai, ba, bốn (K10). `multi_choice` năm lựa chọn, **hai** đáp án đúng. Ba lựa chọn sai: xích đạo (nơi mưa nhiều nhất, đoạn bốn), không khí ẩm leo lên và lạnh đi ngay trên nơi đó (làm ra mưa, đoạn hai; thay lựa chọn "cây cao mọc khắp nơi" lấp chỗ), gió biển thổi vào mỗi ngày (mang mưa, nếu không có núi chặn). Đổi lựa chọn nên `version` 1 → 2. Năm lựa chọn giấy cắt khung tròn nền kem. Hình câu hỏi app ẩn (`read_think_dry` không hiện trong lượt).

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

#### option q3_climbing
correct: false
feedback.en: Air that climbs and cools drops its rain there. That makes a wet place.
feedback.vi: Không khí leo lên và lạnh đi thì đổ mưa ngay ở đó. Nơi ấy sẽ ẩm ướt.
label.en: Wet air climbs and cools right above it
label.vi: Không khí ẩm leo lên và lạnh đi ngay trên nơi đó
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn nền kem: dải gió trắng dày đi lên sườn một ngọn đồi, ở trên cao là đám mây xám đang mưa xuống chính ngọn đồi đó. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): wet air climbing hill rain cloud above illustration
image.alt.en: Thick wind climbing a hill under a raining cloud
image.alt.vi: Gió dày leo lên đồi dưới đám mây đang mưa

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
hint.en: Think about a leaky bucket on a long walk.
hint.vi: Em nghĩ tới một cái xô thủng khi đi đường dài.
explanation_correct.en: Yes. Wind empties like a leaky bucket, so little rain arrives.
explanation_correct.vi: Đúng rồi. Gió cạn dần như xô thủng, nên rất ít mưa tới nơi.
explanation_wrong.en: Wind loses water on its long trip, so little rain reaches the Gobi.
explanation_wrong.vi: Gió mất nước trên đường dài, nên rất ít mưa tới được Gô-bi.
> DOK 2: dựa trên đoạn ba (K10), giải thích một nơi thật. Ba lựa chọn sai: nhầm "khô" với "gần Mặt Trời", cát "hút" mây, "nóng quanh năm" (đoạn một: sa mạc nóng hay lạnh, thiếu mưa mới làm nên sa mạc; đoạn ba không nói mùa đông Gô-bi nên feedback không nhắc). Bốn lựa chọn giấy cắt khung tròn. Hình câu hỏi app ẩn.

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
feedback.en: Hot or cold, a desert gets very little rain.
feedback.vi: Nóng hay lạnh, sa mạc cũng chỉ có rất ít mưa.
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
explanation_correct.en: Yes. Wind drops its rain in the east, so the west stays dry.
explanation_correct.vi: Đúng rồi. Gió đổ mưa ở phía đông, nên phía tây vẫn khô.
explanation_wrong.en: Wind drops its rain on the east side. So the west side stays dry.
explanation_wrong.vi: Gió đổ mưa ở phía đông. Vì thế phía tây vẫn khô.
> DOK 3 "điều gì có khả năng nhất": dựa trên đoạn hai (K10), áp vào một nơi mới. Ba câu, mười, bảy, sáu từ. Bốn lựa chọn giấy cắt khung dọc 4:5 cùng hòn đảo `islandWind`, mỗi lựa chọn có một ngôi sao vàng nhỏ ở một chỗ; phía đông luôn ở bên phải hình, gió vào từ bên phải. Hình câu hỏi hiện mặt cắt chưa có ngôi sao; app ẩn khi mọi lựa chọn có hình.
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
feedback.en: Mountains make rain fall on one side, so the sides differ.
feedback.vi: Núi làm mưa rơi ở một phía, nên hai phía khác nhau.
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
hint.en: Think about icy Antarctica and how much snow it gets.
hint.vi: Em nghĩ tới châu Nam Cực phủ băng và lượng tuyết ở đó.
explanation_correct.en: Na is wrong. A desert is dry, not always hot, so icy Antarctica counts.
explanation_correct.vi: Na chưa đúng. Sa mạc là nơi khô, không phải lúc nào cũng nóng, nên châu Nam Cực cũng tính.
explanation_wrong.en: Antarctica is icy but gets almost no snow, so it is a desert.
explanation_wrong.vi: Châu Nam Cực phủ băng nhưng gần như không có tuyết rơi, nên nó là sa mạc.
feedback_true.en: Very little rain makes a desert, not heat. So icy Antarctica is a desert too.
feedback_true.vi: Rất ít mưa mới làm nên sa mạc, chứ không phải nóng. Vì thế châu Nam Cực phủ băng cũng là sa mạc.
> DOK 3: dựa trên đoạn một, năm (K10), bắt lỗi lời Na (ý sai `deserts_always_hot`: thấy ảnh sa mạc toàn cát nóng nên nghĩ sa mạc phải nóng). Gợi ý trỏ cảnh Nam Cực, không hỏi "nóng hay mưa" (K12, SK-047). `explanation_correct` đứng một mình (thẻ ôn), một câu mười ba từ.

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

- **Ảnh mới SK-138 (giấy cắt, → designer):** `q1_polar_desert`, `q1_monsoon`, `q1_climate_zone` (brief ở ba bank q1) và lựa chọn `q3_climbing` (brief ở option); gỡ ba hình `q1_glacier`, `q1_valley`, `q1_canyon` và `q3_trees` (bài 7 w2 không còn mượn chúng).
- Trong lượt, ảnh hiện: w1, w2, bốn thẻ q1 (`read_p2` qua `q1_rain_shadow`), `read_p4` (q2), năm lựa chọn q3, bốn lựa chọn q4, bốn lựa chọn q5, `q6`, `read_p5` (câu hỏi mở). Không ảnh nào hiện hai lần.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` ×2 (w1 ôn `khi-hau-tren-trai-dat/gio-mua`, w2 ôn `khi-hau-tren-trai-dat/vi-sao-xich-dao-nong`). Đọc: `read_passage` (năm đoạn, `stop.after: 2`, ba `think`, một `fact` ở đoạn một, bốn từ in đậm: `**arid**`, `**rain shadow**`, `**inland**`, `**polar desert**`), `word_list` (bốn core). Chơi: `arrange_board` `row` (năm ô, không ô mốc, năm thẻ bé đặt). Không thí nghiệm. Quiz: `fill_blank_bank` (bốn thẻ), `true_false` ×2 (q6 lời Na), `multi_choice` (năm lựa chọn, hai đúng), `single_choice` ×2. DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `atacama` (`common`, bộ `climates` tạm).
- **Recall:** w1, w2 trỏ slug bài 4, bài 2 theo bảng Danh sách bài (`gio-mua`, `vi-sao-xich-dao-nong`); người A đổi slug thì sửa ở đây.
- **Tham chiếu:** `misconception: deserts_always_hot` (q6) → `_topic.md` (thêm 03/12, `id` trống).
- **Số từ (đếm tay 08/12, máy đếm lại):** năm đoạn 39 · 44 · 40 · 38 · 45 = 206; câu Dừng lại nghĩ mười chín (hai câu); câu hỏi mở 12; câu mẫu 37; ý dài nhất mười hai. Câu đoạn đọc dài nhất mười hai từ.
- **Đổi SK-138 (08/12):** `version` q1, q3 tăng 1 → 2 (đổi lựa chọn); id bỏ: bank `q1_glacier`, `q1_valley`, `q1_canyon`, option `q3_trees` (lý do: lựa chọn lấp chỗ, K11, K14); khối mới `id:` trống: bank `q1_polar_desert`, `q1_monsoon`, `q1_climate_zone`, option `q3_climbing`. Bài 7 mượn ba hình bank mới ở w2 (thay ba hình bank cũ).
- **Giọng đọc:** VI không chữ số; nghe thử "Xa-ha-ra", "Gô-bi", "A-ta-ca-ma", "Chi-lê" (không có trong chữ), "vùng bóng mưa", "sa mạc vùng cực", "khô hạn", "rô-bốt sao Hoả". EN nghe thử "arid", "Gobi", "Atacama", "Antarctica", "inland".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** arid, desert, Sahara, Antarctica, rain shadow, mountainside, inland, Gobi, freezing, equator, dried-out, sinking, polar, glacier, canyon, Atacama, robots.
