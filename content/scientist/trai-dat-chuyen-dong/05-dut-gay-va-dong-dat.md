---
id: 9342c2cb-ed40-47d9-aefb-8bd28b736242
topic: trai-dat-chuyen-dong
slug: dut-gay-va-dong-dat
order: 5
stage: core
est_minutes: 15
sensitive: false
archived: false
ai_draft: true
thinking_tool: causal_chain
---

## Tiêu đề
en: Faults and earthquakes
vi: Đứt gãy và động đất
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (bài 5).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-104, ngày 03/12/2026 (người soạn bài 5–7). Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can explain how rocks bend, stick and slip at a fault.
vi: Em giải thích được đá cong lại, bị kẹt rồi trượt đi ở đứt gãy như thế nào.
> Stage `core`. Góc Scientist (SK-100 "Thay" bài cũ *Đo động đất và cảnh báo sóng thần*): vì sao trượt **đột ngột** (ma sát giữ, đá cong và tích năng lượng, rồi bật lại), sóng địa chấn lan ra và yếu dần. Không dạy lại "mảng trượt thì đất rung" và sóng thần (Discoverer *Bề mặt Trái Đất* bài 5): đoạn một nhắc một ý "vỏ Trái Đất nứt thành mảng".
> G2, G3: không có máy đo động đất, thang đo độ lớn, cách cảnh báo; không có câu "em làm gì khi động đất" (đã ở ô "Cùng người lớn" của Discoverer bài 5; `read_passage` không có ô riêng). Ví dụ khắp thế giới: Ca-li-phoóc-ni-a (cả thẻ thưởng), Niu Di-lân, Mặt Trăng; không xoay quanh Việt Nam. Từ `stress` (`_topic.md` Ranh giới ghi cho bài 5) không dùng: chữ cho trẻ nói "bend and store energy", dễ hiểu hơn "stress" và khớp mô hình cây thước, dây chun.
> Không dạy: các kiểu đứt gãy (thuận, nghịch, trượt bằng), chấn tiêu như một thuật ngữ, độ lớn, sóng P và S.

## Ý chính
1.en: Along a crack in the ground, rocks can slide past one another.
1.vi: Dọc một vết nứt trên mặt đất, đá có thể trượt qua nhau.
2.en: Rough rocks grip each other, so they bend and store energy.
2.vi: Đá sần sùi bám chặt nhau, nên chúng cong đi và tích năng lượng.
3.en: A slip deep underground sends out waves, and the ground shakes.
3.vi: Một cú trượt sâu dưới lòng đất phát sóng ra, và mặt đất rung lên.
> K1–K16 (SK-136, 08/12): bậc viết lại chữ; trước trượt ≈ 6/16 (K1, K5, K8, K14, K15, K16: đoạn đọc không có câu hỏi dẫn, thiếu dòng trục, ý một dạng "A fault is …", năm từ in đậm, đoạn ba bốn sự kiện và hai số) → sau 0/16; K14 = 4 (fault, friction, epicentre, seismic wave; `aftershock` bỏ khỏi bài, tên đá và hang, hố, thung lũng ở q1 chỉ là lựa chọn ảnh quen, không phải thẻ từ); K8: ba ý EN 12 · 11 · 11 từ, không thuật ngữ; K10: mọi câu dựa trên đoạn đọc hoặc `recall_from`; K13: mọi giải thích có "so/because" hoặc so sánh (cây thước, gợn sóng); K16: một số mỗi đoạn hoặc không số (đoạn một "mountain range" làm mốc độ dài).
> Từ cụ thể tới trừu tượng: vết nứt thấy được → vì sao đá kẹt rồi cong → cú trượt, sóng lan ra. Ý chính không có thuật ngữ; tên đứt gãy, ma sát, sóng địa chấn đứng sau lời tả ở đoạn đọc.
> Ghép với **câu đầu** mỗi đoạn (đếm tay, máy kiểm lại bằng `validate --key-points`): ý một ↔ đoạn một ("Cracks run through the ground.": crack, ground); ý hai ↔ đoạn hai ("Rough rocks on both sides grip each other.": rough, rock, grip, each, other); ý ba ↔ đoạn bốn ("The slip starts deep underground.": slip, deep, underground; đoạn năm "As they pass, the ground shakes." chỉ chung ground, shake, nên đoạn bốn hơn một từ, sát ngưỡng). Đoạn ba, năm không ghép ý chính.

## Khởi động

> Hai câu `true_false`, một Đúng một Sai, DOK một. w1 ôn bài 4 (động đất phần lớn xảy ra nơi các mảng gặp nhau), w2 ôn bài 2 (các mảng luôn chuyển động chậm; nền cho đoạn hai "the plates keep pushing"). Giãn cách: bài 4 khoảng một ngày, bài 2 khoảng ba ngày.
> Soát K10 (SK-136): w1 ôn bài 4, w2 ôn bài 2 (`recall_from`); hai câu DOK một, không câu "định nghĩa → tên".
> Hình hai câu là brief mới; khi người soạn bài 2, 4 đã có hình hợp (sơ đồ mảng gặp nhau, mảng trôi), designer đổi sang "Dùng lại hình …" của bài đó và ghi vào bảng số chỗ dùng.

### w1
id: f76a6f6d-7e52-4551-82cf-856f4d0ff01b
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: trai-dat-chuyen-dong/vanh-dai-lua
prompt.en: Most earthquakes happen where Earth's plates meet.
prompt.vi: Phần lớn các trận động đất xảy ra ở nơi các mảng của Trái Đất gặp nhau.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang mặt cắt vỏ Trái Đất: hai khối mảng màu nâu đất và nâu đỏ áp sát nhau ở giữa khung, chỗ tiếp giáp có vài đốm sáng vàng cam nhỏ (chỗ động đất); mặt đất phía trên có đồi và cây thưa. Không mũi tên, không chữ, không số, không nhà, không người. Hình vẽ mới (bài 4 không có mặt cắt nào có đốm sáng chỗ động đất). Từ khoá tìm ảnh (EN): plate boundary cross section earthquakes diagram
image.alt.en: Two plates meeting, with bright spots where they touch
image.alt.vi: Hai mảng gặp nhau, có đốm sáng ở chỗ tiếp giáp
answer: true
hint.en: Think about where the Ring of Fire is.
hint.vi: Em nghĩ xem Vành đai lửa nằm ở đâu.
explanation_correct.en: Yes. Plates rub and push at their edges, so most earthquakes happen there.
explanation_correct.vi: Đúng rồi. Các mảng cọ và đẩy nhau ở rìa, nên phần lớn động đất xảy ra ở đó.
explanation_wrong.en: It is true. Plates grind at their edges, so most earthquakes start there.
explanation_wrong.vi: Câu này đúng. Các mảng nghiến vào nhau ở rìa, nên phần lớn động đất bắt đầu ở đó.
feedback_false.en: Plates rub and push at their edges. That is where most quakes happen.
feedback_false.vi: Các mảng cọ và đẩy nhau ở rìa. Đó là nơi xảy ra phần lớn động đất.
> [CẦN KIỂM] Phần lớn động đất (khoảng chín phần mười theo cách nói phổ biến của USGS) xảy ra ở ranh giới mảng; Vành đai lửa chiếm phần lớn. Nguồn (chưa mở): USGS, "Earthquake Hazards: Where do earthquakes occur?".

### w2
id: 6bbf0767-8aa6-47c1-99ad-9031bd5138f9
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: trai-dat-chuyen-dong/cac-mang-troi-cham
prompt.en: Earth's plates stay perfectly still.
prompt.vi: Các mảng của Trái Đất đứng yên hoàn toàn.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang nhìn từ trên xuống: ba mảnh giấy nâu, xanh rêu, cát ghép sát nhau như ghép hình trên nền xanh biển; mỗi mảnh có một bản mờ hơn lệch nhẹ phía sau (chuyển động vẽ bằng bản trước mờ hơn). Không châu lục thật, không mũi tên, không chữ. Hình vẽ mới (bài 2 không có mảnh ghép nhìn từ trên kèm bản mờ). Từ khoá tìm ảnh (EN): tectonic plates moving puzzle pieces illustration
image.alt.en: Puzzle-like plates, each drifting a little
image.alt.vi: Các mảng như mảnh ghép, mảnh nào cũng trôi một chút
answer: false
hint.en: Think about what the plates do every single year.
hint.vi: Em nghĩ xem các mảng làm gì mỗi năm.
explanation_correct.en: Right. The plates move all the time, just very slowly.
explanation_correct.vi: Đúng vậy. Các mảng lúc nào cũng chuyển động, chỉ là rất chậm.
explanation_wrong.en: It is false. Plates move a few centimetres every year.
explanation_wrong.vi: Câu này sai. Các mảng dịch chuyển vài xăng-ti-mét mỗi năm.
feedback_true.en: We cannot feel it, but the plates keep moving, very slowly.
feedback_true.vi: Mình không cảm thấy, nhưng các mảng vẫn chuyển động, rất chậm.
> Đáp án Sai: `explanation_correct` đứng một mình (thẻ ôn). [CẦN KIỂM] tốc độ "vài xăng-ti-mét mỗi năm" khớp số bài 2 (người soạn bài 1–4).

## Đọc

> Câu hỏi trục: What makes the ground shake again and again? · Điều gì làm mặt đất rung hết lần này tới lần khác?
> SK-136 (08/12): viết lại chữ năm đoạn theo K1–K16; ảnh, Dừng lại nghĩ, Chơi, thí nghiệm giữ. Năm đoạn, một trăm tám mươi hai từ EN (đếm tay: ba mươi sáu, ba mươi ba, bốn mươi ba, ba mươi bốn, ba mươi sáu), câu dài nhất mười hai từ. Ký tự (bỏ `**`, `{key}`, đếm tay, máy đếm lại): EN khoảng 192 · 178 · 225 · 184 · 211; VI khoảng 190 · 205 · 233 · 201 · 214, đoạn ba dài nhất (EN 225, VI 233, dưới mức soạn 245).
> Mạch: vết nứt trong đất, vì sao đất rung (câu hỏi dẫn ở đoạn một) → đá sần sùi bám nhau, ma sát giữ, đá cong như cây thước, tích năng lượng → ma sát hết giữ nổi, đá trượt và bật lại: động đất; hàng rào bị tách → cú trượt bắt đầu sâu, tâm chấn, sóng lan ra như gợn ao → mặt đất rung, yếu dần khi ra xa, đứt gãy kẹt lại, vòng lại bắt đầu (đoạn năm trả lời câu hỏi trục, "again and again"). Nối đoạn bằng "So", "Then", "As they pass" và câu hỏi.
> Dừng lại nghĩ sau đoạn hai: đá cứ cong mãi, khi ma sát không giữ nổi thì sao; đoạn ba trả lời. Không chấm (D6).
> Từ in đậm: fault (đoạn một), friction (đoạn hai), epicentre, seismic waves (đoạn bốn). Mỗi từ một lần, sau lời tả. `aftershock` bỏ (K14: đoạn năm nói "the shaking fades", không dạy tên dư chấn). "Earthquake" không in đậm (từ bé đã gặp ở bài 4 và Discoverer).
> Hình: hai ảnh thật (lớp đá lệch nhau qua một đứt gãy nhỏ; hàng rào bị đứt gãy tách đôi) và ba sơ đồ giấy cắt (hàng cây cong qua đứt gãy; mặt cắt sóng lan ra; vòng sóng yếu dần).

### read
id: f78044cd-a723-439a-887a-045519d62beb
type: read_passage
version: 1
stop.after: 2
stop.question.en: The rocks keep bending. What happens when friction can no longer hold them?
stop.question.vi: Đá cứ cong mãi. Khi ma sát không còn giữ nổi, chuyện gì sẽ xảy ra?

#### paragraph read_p1
text.en: Cracks run through the ground. Why does the ground shake? Along some cracks, rocks slide past each other. Such a crack is a **fault**. Some faults are tiny. Others are as long as a mountain range.
text.vi: Những vết nứt chạy qua mặt đất. Vì sao mặt đất rung? Dọc theo vài vết nứt, đá hai bên trượt qua nhau. Vết nứt như thế gọi là đứt gãy. Có đứt gãy rất nhỏ. Có đứt gãy dài như cả một dãy núi.
image.brief: [ảnh] Mặt một mẫu đá phiến bùn có các lớp mỏng xếp chồng, bị một đứt gãy nhỏ nghiêng cắt qua: các lớp bên này lệch hẳn so với lớp bên kia (thấy rõ lớp nào nối với lớp nào). Ảnh James St. John, CC BY 2.0 (ảnh USGS vách đá lệch không có bản Commons hợp lệ). Không người, không thước, không búa địa chất, không xe, không chữ (cắt bỏ nếu có). Không dùng ảnh khe nứt Thingvellir (bài 2 có thẻ `iceland_rift`). Từ khoá tìm ảnh (EN): small fault offset rock layers outcrop USGS
image.alt.en: Rock layers broken and shifted along a crack
image.alt.vi: Các lớp đá bị đứt và lệch nhau dọc một vết nứt
> [CẦN KIỂM] (1) Đứt gãy là vết nứt trong đá mà hai bên đã dịch chuyển; có ở ranh giới mảng và cả bên trong mảng, từ vài xăng-ti-mét tới hàng trăm ki-lô-mét. (2) So sánh mới (SK-136): "dài như cả một dãy núi" (đứt gãy San Andreas ở Ca-li-phoóc-ni-a dài khoảng một nghìn hai trăm ki-lô-mét, cỡ dãy An-pơ; đứt gãy Alpine ở Niu Di-lân khoảng sáu trăm ki-lô-mét); chữ không nói số, không nêu địa danh (G5, thẻ thưởng đã có San Andreas). Nguồn (chưa mở): USGS, "What is a fault and what are the different types?"; USGS, "San Andreas Fault"; GNS Science, "Alpine Fault".
> Soát K1: câu đầu "Cracks run through the ground." là cảnh bé đã thấy (vết nứt đất), không có từ mới. K5: câu hỏi dẫn "Why does the ground shake?" ở câu hai, đoạn năm trả lời.

#### paragraph read_p2
text.en: Rough rocks on both sides grip each other. This grip is **friction**. The plates keep pushing, so the stuck rocks slowly bend. Year after year, they store more energy, like a bent ruler.
text.vi: Những khối đá sần sùi hai bên bám chặt nhau. Sự bám chặt ấy là lực ma sát. Các mảng cứ đẩy, nên đá bị kẹt từ từ cong đi. Năm này qua năm khác, đá tích thêm năng lượng, như một cây thước bị uốn cong.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), mẫu `faultBlock` (khối vỏ Trái Đất nhìn chéo từ trên, cắt thành hai nửa nâu đất bởi một đường đứt gãy chạy dọc giữa khung; mặt trên phủ cỏ xanh nhạt): một hàng cây nhỏ đều nhau chạy ngang qua đứt gãy, nhưng hàng cây **cong thành hình chữ S mềm** quanh đường đứt gãy (đá đang cong, chưa trượt). Không mũi tên, không chữ, không số, không nhà, không người. Từ khoá tìm ảnh (EN): elastic rebound fault bending diagram
image.alt.en: A row of trees bending where it crosses a fault
image.alt.vi: Hàng cây cong đi ở chỗ chạy ngang đứt gãy
> [CẦN KIỂM] Thuyết bật đàn hồi (elastic rebound): đá hai bên đứt gãy bị kẹt vì ma sát, biến dạng đàn hồi và tích năng lượng nhiều năm, rồi trượt đột ngột. Nguồn (chưa mở): USGS, "Earthquake Glossary: elastic rebound"; IRIS, "Elastic Rebound" (animation). So sánh cây thước nhựa uốn cong là cách dạy phổ biến; người duyệt xem.
> Soát K1 (vòng 2, 08/12): câu đầu "Rough rocks on both sides grip each other." (bỏ `fault`, từ mới, khỏi câu đầu; vẫn nối từ đoạn một, hai bên vết nứt; ghép ý hai giữ rough, rock, grip, each, other), `friction` đứng ở câu hai sau lời tả "grip". K4: ma sát giữ, đá cong, tích năng lượng đều có cây thước. K15: ba sự kiện (bám, cong, tích năng lượng) và một câu đặt tên.

#### think read_think_slip
label.en: They suddenly slip
label.vi: Đá đột ngột trượt đi
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung tròn, mẫu `faultBlock` thu nhỏ: hàng cây giờ **thẳng lại** nhưng bị cắt lệch ở đường đứt gãy (nửa trái và nửa phải lệch nhau một đoạn). Không mũi tên, không chữ. Ba lựa chọn Dừng lại nghĩ cùng khung tròn, cùng khối. Từ khoá tìm ảnh (EN): fault offset row of trees diagram
image.alt.en: The tree row straight again, but split and shifted
image.alt.vi: Hàng cây thẳng lại, nhưng bị tách và lệch nhau
> Thẻ này cũng là hình đúng của cú trượt; designer vẽ khác `arrange_slip` (thẻ vuông) về khung để không trùng ảnh.

#### think read_think_forever
label.en: They keep bending forever
label.vi: Đá cứ cong mãi mãi
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung tròn: hàng cây cong thành chữ S rất sâu, gần như gập lại. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): strongly bent row of trees diagram
image.alt.en: The tree row bent into a deep curve
image.alt.vi: Hàng cây cong thành một đường uốn rất sâu

#### think read_think_melt
label.en: They melt into lava
label.vi: Đá chảy thành dung nham
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung tròn: đường đứt gãy giữa khối biến thành một dải dung nham cam đỏ phát sáng, hàng cây biến mất. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): lava in a crack illustration
image.alt.en: Glowing lava filling the crack
image.alt.vi: Dung nham phát sáng lấp đầy vết nứt
> Ba hình là kết quả, không chấm; đoạn ba trả lời. Câu hỏi hai câu, bốn và mười từ; lựa chọn dài nhất bốn từ.

#### paragraph read_p3
text.en: Stuck rocks cannot bend forever. At last, friction lets go. The rocks slip and spring back in seconds. It is like letting go of a bent ruler. This sudden slip is an earthquake. A fence across the fault may end up split apart.
text.vi: Đá bị kẹt không thể cong mãi. Cuối cùng, ma sát không giữ nổi nữa. Đá trượt đi và bật lại chỉ trong vài giây. Như thả tay khỏi cây thước đang bị uốn. Cú trượt đột ngột này là một trận động đất. Hàng rào chạy ngang đứt gãy có thể bị tách đôi.
image.brief: [ảnh] Ảnh đen trắng năm một nghìn chín trăm linh sáu in trong tạp chí *Popular Science Monthly* tập sáu mươi chín (phạm vi công cộng): một hàng rào gỗ ở hạt Marin (Ca-li-phoóc-ni-a) bị đứt gãy cắt ngang, hai đoạn lệch nhau vài mét. Chỉ lấy nửa dưới, bỏ chú thích; xa xa còn mép vài ngôi nhà nguyên vẹn. Không người, không nhà đổ, không chữ. Cảnh tự nhiên sau động đất, không phải ảnh thảm hoạ. (Ảnh của G. K. Gilbert, USGS không có trên Commons.) Từ khoá tìm ảnh (EN): 1906 fence offset Marin Popular Science Monthly
image.alt.en: A wooden fence split and shifted across a field
image.alt.vi: Hàng rào gỗ bị tách đôi, lệch nhau trên đồng cỏ
> [CẦN KIỂM] (1) Cú trượt của một trận động đất lớn thường kéo dài vài giây tới khoảng một phút; chữ nói "in seconds" (vài giây) cho trường hợp phổ biến. Soát K1: câu đầu "Stuck rocks cannot bend forever." trả lời Dừng lại nghĩ bằng điều bé vừa đọc. K15: ba sự kiện (ma sát buông, đá trượt và bật lại là một cú; đó là động đất; hàng rào tách) và hai câu đỡ (cây thước, câu đầu). (2) Ảnh năm một nghìn chín trăm linh sáu: hàng rào ở hạt Marin (gần Olema) lệch vài mét (con số đúng của hàng rào trong ảnh xem chú thích gốc) sau trận động đất năm một nghìn chín trăm linh sáu. Nguồn (chưa mở): *Popular Science Monthly* tập sáu mươi chín (chú thích ảnh); USGS Photographic Library, "Fence offset … 1906"; USGS, "The Great 1906 San Francisco Earthquake". Chữ cho trẻ không nêu tên trận, năm, thiệt hại (G3, không thành bài thảm hoạ).

#### paragraph read_p4
text.en: The slip starts deep underground. The spot right above it is the **epicentre**. Waves spread out from the slip in every direction. It is like ripples on a pond. We call them **seismic waves**{seismic_wave}.
text.vi: Cú trượt bắt đầu ở sâu dưới lòng đất. Điểm trên mặt đất nằm ngay phía trên chỗ đó là tâm chấn. Sóng lan ra từ chỗ trượt, về mọi phía. Giống như gợn sóng trên mặt ao. Ta gọi chúng là sóng địa chấn.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang mặt cắt khối vỏ Trái Đất (mẫu `faultBlock` nhìn ngang, các lớp đá nâu đậm dần xuống dưới): sâu ở giữa có một đốm vàng cam sáng (chỗ trượt); quanh đốm là năm sáu vòng giấy kem đồng tâm mảnh, nhạt dần ra ngoài; trên mặt đất ngay phía trên đốm có một chấm đỏ nhỏ (tâm chấn); mặt đất có đồi, cây thưa. Không mũi tên, không chữ, không số, không nhà, không người. Từ khoá tìm ảnh (EN): earthquake focus epicentre seismic waves diagram
image.alt.en: Rings spreading from a bright spot deep underground
image.alt.vi: Những vòng sóng lan ra từ một đốm sáng sâu dưới đất
fact.en: The Moon has quakes too. Scientists call them moonquakes!
fact.vi: Mặt Trăng cũng có động đất. Các nhà khoa học gọi chúng là động đất Mặt Trăng!
> [CẦN KIỂM] (1) Tâm chấn (epicentre) là điểm trên mặt đất nằm thẳng trên chấn tiêu (hypocentre), nơi cú trượt bắt đầu. (2) Sóng địa chấn lan ra mọi phía từ chỗ trượt. (3) Máy đo của các chuyến Apollo ghi được động đất trên Mặt Trăng. Nguồn (chưa mở): USGS, "Earthquake Glossary: epicenter, seismic waves"; NASA Science, "Moonquakes". Thuật ngữ VI "tâm chấn" (epicentre), "sóng địa chấn" (seismic wave); không dạy "chấn tiêu". `fact` không trùng `fact` thẻ thưởng.
> Soát K3: `epicentre` đứng sau lời tả "the spot right above it"; `seismic waves` đứng sau "waves spread out … like ripples on a pond". K4: gợn sóng trên ao. K15: ba sự kiện (trượt sâu, tâm chấn, sóng lan) và hai câu đỡ (gợn ao, câu đặt tên).

#### paragraph read_p5
text.en: As they pass, the ground shakes. Like ripples, the shaking fades farther from the epicentre. Then the fault sticks again. The plates keep pushing. So stuck rocks bend, slip and shake the ground, again and again.
text.vi: Sóng đi qua đâu, mặt đất rung tới đó. Như gợn sóng, rung lắc yếu dần khi ra xa tâm chấn. Rồi đứt gãy lại bị kẹt. Các mảng vẫn cứ đẩy. Vì thế đá kẹt cong lại, trượt đi và làm mặt đất rung, hết lần này tới lần khác.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), mẫu `quakeRings` (khung ngang nhìn từ trên xuống một vùng đồi cỏ xanh và rừng thưa, không nhà, không đường): chấm đỏ tâm chấn ở bên trái khung; các vòng giấy kem đồng tâm toả ra, vòng gần dày và rõ, vòng xa mảnh và mờ dần tới gần như biến mất ở mép phải. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): earthquake shaking weaker with distance rings map
image.alt.en: Rings fading as they spread from the epicentre
image.alt.vi: Các vòng sóng mờ dần khi lan ra từ tâm chấn
> [CẦN KIỂM] Rung lắc thường mạnh nhất gần tâm chấn và yếu dần theo khoảng cách (có ngoại lệ do loại đất). Nguồn (chưa mở): USGS, "Why do earthquakes cause shaking?". Đoạn này nối sang vòng "kẹt → cong → trượt" của câu hỏi mở. Đã bỏ ý dư chấn (SK-136, K14, K15): không in đậm `aftershock`, không câu nói trận nhỏ đến sau.
> Soát K5: đoạn cuối trả lời câu hỏi trục ("again and again"). Soát K1: câu đầu "As they pass, the ground shakes." nối từ đoạn bốn (sóng). K15: hai sự kiện (rung yếu dần; kẹt lại, mảng vẫn đẩy) và câu đỡ (gợn sóng, câu kết).

### new_words
id: fb05cc82-7a4a-47d8-873f-65a102c75ed3
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: fault, friction, epicentre, seismic_wave

## Chơi

> Chuỗi `arrange_board` / `row` (khớp `thinking_tool: causal_chain`): một trận động đất từ đầu tới cuối. Năm ô, **không ô mốc** (khung lộ trình của `_topic.md`), bé đặt cả năm thẻ: các mảng đẩy từ từ → bị ma sát giữ, đá cong → đá đột ngột trượt và bật lại → sóng địa chấn lan ra → mặt đất rung, mạnh nhất gần tâm chấn. Chế độ `check_all`.
> Bậc 2 (cột Scientist bảng SK-081: `row` không mốc): bé phải nối nhân quả "kẹt thì cong, cong rồi mới trượt", không chỉ nhớ thứ tự đoạn đọc. Gộp "kẹt" và "cong" vào một thẻ để chỉ có một thứ tự đúng (hai thẻ riêng thì "cong" và "kẹt" đổi chỗ vẫn có vẻ hợp lý). Năm thẻ bé đặt nằm trong `arrange_card_count` (bốn tới sáu).
> Năm thẻ vuông giấy cắt cùng mẫu `faultBlock` (một kiểu hình). Không trùng câu Quiz: q2 hỏi đá cong khi kẹt (đúng/sai), q3 xếp nơi rung mạnh tới yếu, không hỏi lại chuỗi này.

### arrange
id: 84a8e3f3-6a26-4440-8f37-c374eb2d7c7c
type: arrange_board
version: 1
layout: row
prompt.en: How does an earthquake happen? Put the story in order.
prompt.vi: Động đất xảy ra thế nào? Em xếp câu chuyện theo thứ tự nhé.
messages.start.en: Every earthquake has a story. What happens first, deep in the rock?
messages.start.vi: Trận động đất nào cũng có một câu chuyện. Sâu trong đá, điều gì xảy ra trước tiên?
messages.done.en: Yes! Slow pushing, a sudden slip, then shaking that spreads.
messages.done.vi: Đúng rồi! Đẩy từ từ, trượt đột ngột, rồi rung lắc lan ra.

#### slot arrange_s1
answer: arrange_push

#### slot arrange_s2
answer: arrange_bend

#### slot arrange_s3
answer: arrange_slip

#### slot arrange_s4
answer: arrange_waves

#### slot arrange_s5
answer: arrange_shake

#### card arrange_push
label.en: Plates push slowly, year after year
label.vi: Các mảng đẩy từ từ, năm này qua năm khác
image.brief: [hình vẽ] Giấy cắt style E (SK-104), thẻ vuông mẫu `faultBlock`: hai nửa khối đá áp sát ở đường đứt gãy giữa thẻ, hàng cây thẳng chạy ngang qua; mỗi nửa khối có một bản mờ hơn lệch nhẹ phía sau theo hai hướng ngược nhau dọc đứt gãy (đang bị đẩy). Năm thẻ cùng khối, cùng góc nhìn, chỉ khác trạng thái. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): fault block diagram two sides pushed
image.alt.en: Two blocks of rock being pushed along a fault
image.alt.vi: Hai khối đá bị đẩy dọc theo đứt gãy
feedback.en: Everything starts with the plates. They push slowly, all the time.
feedback.vi: Mọi chuyện bắt đầu từ các mảng. Chúng đẩy từ từ, lúc nào cũng đẩy.

#### card arrange_shake
label.en: The ground shakes
label.vi: Mặt đất rung
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng thẻ vuông `faultBlock`: mặt cỏ trên khối có các vòng giấy kem quanh một chấm đỏ (tâm chấn), cây gần chấm nghiêng lắc (vẽ hai bản chồng lệch nhẹ), cây xa đứng yên. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): ground shaking near epicentre trees diagram
image.alt.en: Trees shaking most near a red dot
image.alt.vi: Cây rung mạnh nhất gần một chấm đỏ
feedback.en: The ground shakes when the waves arrive, so the waves come first.
feedback.vi: Mặt đất rung khi sóng tới nơi, nên sóng phải có trước.

#### card arrange_slip
label.en: Rocks suddenly slip
label.vi: Đá đột ngột trượt
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng thẻ vuông: hàng cây thẳng lại nhưng bị cắt lệch ở đường đứt gãy; dọc đường đứt gãy có một vệt sáng vàng cam mảnh (chỗ vừa trượt). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): fault slip offset diagram
image.alt.en: The tree row split and shifted at the fault
image.alt.vi: Hàng cây bị tách và lệch nhau ở đứt gãy
feedback.en: Rocks only slip after bending so much that friction lets go.
feedback.vi: Đá chỉ trượt sau khi đã cong tới mức ma sát không giữ nổi.

#### card arrange_waves
label.en: Seismic waves spread
label.vi: Sóng địa chấn lan ra
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng thẻ vuông nhưng nhìn mặt cắt nghiêng để thấy bên trong khối: một đốm vàng cam sâu trong khối, quanh đó các vòng giấy kem đồng tâm lan ra, chạm lên tới mặt cỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): seismic waves spreading from fault slip
image.alt.en: Rings spreading out from a spot deep in the rock
image.alt.vi: Vòng sóng lan ra từ một điểm sâu trong đá
feedback.en: Waves need a slip to start them. What came just before?
feedback.vi: Sóng cần một cú trượt mới sinh ra. Ngay trước đó là gì?

#### card arrange_bend
label.en: Stuck by friction, the rocks bend
label.vi: Bị ma sát giữ chặt, đá cong lại
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng thẻ vuông: hàng cây cong thành chữ S mềm quanh đường đứt gãy (như `read_p2`, vẽ lại cho thẻ vuông). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): elastic rebound bending tree row
image.alt.en: The tree row bending across the stuck fault
image.alt.vi: Hàng cây cong đi qua đứt gãy đang kẹt
feedback.en: While the plates push, friction holds the fault. So the rocks bend first.
feedback.vi: Khi các mảng đẩy, ma sát giữ đứt gãy lại. Vì vậy đá cong trước.
> Thẻ trong file không theo thứ tự đúng. `feedback` nói điều xảy ra trước, không nói ô số mấy. `prompt` mười một từ (hai câu), `start` mười hai từ (hai câu), `done` mười từ; `feedback` dài nhất mười ba từ (hai câu, `arrange_bend`). Không có ô mốc nên thẻ `arrange_push` cũng có `feedback`.

## Thí nghiệm

> Thí nghiệm "Stuck, then slip" · "Kẹt rồi trượt": dây chun kéo một quyển sách nặng trên bàn. Chun giãn ra mà sách đứng yên (ma sát giữ, năng lượng tích vào chun như đá cong), rồi sách giật tới một đoạn và dừng (đá trượt), lặp lại. Nối thẳng đoạn hai, ba, câu q2, q5 và câu hỏi mở. Mô hình phổ biến ("earthquake machine" của IRIS dùng khối gỗ, giấy nhám, dây chun).
> Đồ dùng ba món: `book`, `string` trong `material_ids`; **dây chun là đồ mới** (`rubber_band`, chưa có trong `material_ids`: máy chỉ cảnh báo id lạ; đề xuất designer vẽ icon và dev thêm id, xem Ghi chú cho dev). Không lửa, dao, điện lưới, nước nóng, không đồ ăn, không đập. Kéo không cần (buộc dây bằng tay). Nguy hiểm riêng: chun bật vào mặt.

### exp
id: b484e68e-9543-4343-af5b-9cd7d45585c0
type: home_experiment
version: 1
minutes: 10
title.en: Stuck, then slip
title.vi: Kẹt rồi trượt
goal.en: See how rocks at a fault stick, then slip.
goal.vi: Xem đá ở đứt gãy bị kẹt rồi trượt đi thế nào.
safety.en: Never stretch the rubber band towards anyone's face.
safety.vi: Không bao giờ kéo căng dây chun hướng về mặt ai.
predict.question.en: You pull the rubber band slowly. What will the book do?
predict.question.vi: Em kéo dây chun thật chậm. Quyển sách sẽ thế nào?
observe.question.en: What did the book do as you pulled slowly?
observe.question.vi: Khi em kéo chậm, quyển sách đã thế nào?
explanation.en: The band stretched while friction held the book still. Then the book jumped and stuck again. Rocks at a fault do the same. They bend and store energy, then suddenly slip.
explanation.vi: Dây chun giãn ra trong lúc ma sát giữ quyển sách đứng yên. Rồi quyển sách giật tới và lại bị kẹt. Đá ở đứt gãy cũng vậy. Đá cong lại và tích năng lượng, rồi đột ngột trượt đi.
> Giải thích ba mươi hai từ EN (giới hạn bốn mươi lăm). Mục tiêu chín từ. Câu dự đoán hai câu, sáu và năm từ.
> Kết quả ở nhà có thể khác (sách nhẹ, bàn trơn thì sách trượt êm hơn); bước một dặn dùng sách nặng. Giải thích nói điều thường thấy, không nói "nếu khác là em làm sai".
> [CẦN KIỂM] Mô hình kẹt–trượt (stick-slip) bằng khối và dây chun là hoạt động dạy học phổ biến cho thuyết bật đàn hồi. Nguồn (chưa mở): IRIS Education, "Earthquake Machine"; USGS, "Elastic rebound".

#### material exp_book
material_id: book
label.en: a heavy hardback book
label.vi: một quyển sách bìa cứng, nặng

#### material exp_string
material_id: string
label.en: a piece of string
label.vi: một đoạn dây

#### material exp_band
material_id: rubber_band
label.en: a rubber band
label.vi: một sợi dây chun

#### predict exp_pred_jump
label.en: It stays still, then jumps
label.vi: Đứng yên, rồi giật tới
image.brief: [hình vẽ] Giấy cắt style E (SK-104), mẫu `bookPull` (nhìn ngang mặt bàn gỗ sáng màu, một quyển sách bìa cứng màu xanh chàm nằm trên bàn, dây trắng buộc ngang sách nối với một sợi dây chun vàng nhạt kéo dài về mép phải, đầu chun lơ lửng như đang được cầm, không vẽ tay): quyển sách vẽ hai bản, bản trước mờ ở chỗ cũ và bản rõ ở phía trước một đoạn, khoảng trống giữa hai bản rõ ràng (giật một cú). Ba hình Dự đoán cùng bàn, cùng sách, cùng chun. Không mũi tên, không chữ, không số, không người. Từ khoá tìm ảnh (EN): book pulled by rubber band stick slip
image.alt.en: A book that stayed put, then jumped forward
image.alt.vi: Quyển sách đứng yên rồi giật tới
> Hình này vẽ hai bản sách cách nhau một khoảng (giật); `exp_pred_smooth` vẽ nhiều bản sát nhau đều đặn (trượt êm). Designer giữ hai cách vẽ khác hẳn nhau.

#### predict exp_pred_smooth
label.en: It slides along smoothly
label.vi: Trượt đi đều đều
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng mẫu `bookPull`: quyển sách vẽ năm bản sát nhau, cách đều, mờ dần về phía sau (trượt êm liên tục). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): book sliding smoothly on table
image.alt.en: A book gliding along the table, smooth and steady
image.alt.vi: Quyển sách trượt đều trên mặt bàn

#### predict exp_pred_still
label.en: It never moves at all
label.vi: Không nhúc nhích chút nào
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng mẫu `bookPull`: chỉ một bản sách ở chỗ cũ, dây chun giãn rất dài. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): book not moving stretched rubber band
image.alt.en: A book staying still on a long, stretched band
image.alt.vi: Quyển sách nằm yên, dây chun giãn rất dài

#### step exp_s1
text.en: Tie the string tightly round a heavy book. Loop the rubber band onto the string.
text.vi: Buộc chặt đoạn dây quanh một quyển sách nặng. Móc dây chun vào đoạn dây.
adult.en: A grown-up checks the knot is tight.
adult.vi: Người lớn kiểm tra nút buộc đã chặt.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), nhìn từ trên xuống: quyển sách xanh chàm, đoạn dây trắng buộc ngang sách thành nút ở một mép, sợi chun vàng nhạt móc vào dây. Không tay, không người, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): string tied round book rubber band loop
image.alt.en: A book tied with string, a rubber band looped on
image.alt.vi: Quyển sách buộc dây, có dây chun móc vào
> Bước một hai mươi hai từ (mười lăm cộng bảy).

#### step exp_s2
text.en: Lay the book flat on a table. Hold the free end of the rubber band.
text.vi: Đặt quyển sách nằm phẳng trên bàn. Cầm đầu còn lại của dây chun.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), mẫu `bookPull` nhìn ngang: sách nằm trên bàn, dây chun **chưa giãn**, đầu chun lơ lửng như đang được cầm. Không tay, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): book on table with rubber band attached
image.alt.en: The book on a table, the rubber band slack
image.alt.vi: Quyển sách trên bàn, dây chun còn chùng

#### step exp_s3
text.en: Pull the band very slowly and steadily. Watch both the band and the book.
text.vi: Kéo dây chun thật chậm và đều tay. Nhìn cả dây chun lẫn quyển sách.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng cảnh: dây chun **đã giãn dài**, sách vẫn ở chỗ cũ (chưa lộ kết quả sau đó). Không tay, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): stretched rubber band pulling book
image.alt.en: The band stretching out while the book waits
image.alt.vi: Dây chun giãn ra trong lúc sách còn nằm yên

#### step exp_s4
text.en: Keep pulling slowly. Notice when the book moves, and how it moves.
text.vi: Cứ tiếp tục kéo chậm. Để ý xem khi nào sách chuyển động, và chuyển động thế nào.
image.brief: Dùng lại hình `exp_s2`.
image.alt.en: The book on a table, the rubber band slack
image.alt.vi: Quyển sách trên bàn, dây chun còn chùng
> Bước bốn dùng lại hình bước hai (không lộ Quan sát). Bước dài nhất mười bốn từ (bước ba).

#### observe exp_obs_jump
label.en: It stayed still, then jumped
label.vi: Đứng yên, rồi giật tới
image.brief: Dùng lại hình `exp_pred_jump`.
image.alt.en: A book that stayed put, then jumped forward
image.alt.vi: Quyển sách đứng yên rồi giật tới

#### observe exp_obs_smooth
label.en: It slid along smoothly
label.vi: Trượt đi đều đều
image.brief: Dùng lại hình `exp_pred_smooth`.
image.alt.en: A book gliding along the table, smooth and steady
image.alt.vi: Quyển sách trượt đều trên mặt bàn

#### observe exp_obs_still
label.en: It never moved at all
label.vi: Không nhúc nhích chút nào
image.brief: Dùng lại hình `exp_pred_still`.
image.alt.en: A book staying still on a long, stretched band
image.alt.vi: Quyển sách nằm yên, dây chun giãn rất dài

## Quiz

> Hình tư duy: causal_chain (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Năm format: `fill_blank_bank` (q1, câu Từ mới), `true_false` (q2; q6 lời Na), `order_sequence` (q3), `multi_choice` (q4, năm lựa chọn, **hai** đáp án đúng), `single_choice` bốn lựa chọn (q5). Một câu misconception: q6 `quake_without_buildup` (thêm vào `_topic.md`).
> Dãy format fbb · tf · os · mc · sc · tf. Bài 6 sc · fbb · mc · tf · sc · tf; bài 7 tf · fbb · mc · sc · sc · tf. Người soạn bài 1–4 đối chiếu bài 4 để hai bài liền nhau không trùng dãy.
> Câu q5 (DOK 3) "điều gì chắc nhất": đứt gãy kẹt lâu mà mảng vẫn đẩy thì năng lượng đang tích. Kiểu hình: q1 toàn ảnh chụp; q2, q3, q4, q5 toàn giấy cắt; q6 một ảnh chụp.

### q1
id: f2641e24-5d77-46d9-af0f-71227f94e9c2
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Rings spreading from a bright spot deep underground
image.alt.vi: Những vòng sóng lan ra từ một đốm sáng sâu dưới đất
sentence.en: A crack in the ground where rocks slide past each other is a {1}.
sentence.vi: Vết nứt trên mặt đất, nơi đá hai bên trượt qua nhau, là một {1}.
answers: q1_fault
hint.en: Think about the crack that opened the first paragraph.
hint.vi: Em nghĩ tới vết nứt ở đoạn mở đầu nhé.
explanation_correct.en: Yes. Rocks on each side of a fault slide past each other.
explanation_correct.vi: Đúng rồi. Đá ở hai bên đứt gãy trượt qua nhau.
explanation_wrong.en: The word is fault. Rocks on each side of it slide past each other.
explanation_wrong.vi: Từ cần điền là đứt gãy. Đá ở hai bên nó trượt qua nhau.
> Soát K10: dựa trên đoạn một. Câu Từ mới (SK-047): ô trống là từ core `fault`; câu không chứa gốc từ. Bốn thẻ danh từ số ít bắt đầu bằng phụ âm (mạo từ "a" không lộ đáp án), cùng là ảnh chụp. Câu mười bốn từ. Hình câu hỏi app ẩn. Đây là câu "định nghĩa → tên" duy nhất của bài (K11).

#### bank q1_fault
label.en: fault
label.vi: đứt gãy
image.brief: Dùng lại hình `read_p1`.
image.alt.en: Rock layers broken and shifted along a crack
image.alt.vi: Các lớp đá bị đứt và lệch nhau dọc một vết nứt

#### bank q1_cave
label.en: cave
label.vi: hang động
feedback.en: A cave is a hollow space in rock. The rocks in it do not slide.
feedback.vi: Hang động là khoảng rỗng trong đá. Đá ở đó không trượt dọc theo nhau.
image.brief: [ảnh] Lòng hang Wind Cave (NPS, phạm vi công cộng) có nhũ đá và một hồ nhỏ, chiếu đèn trắng; không người, không đèn màu, không lối đi, không chữ. Từ khoá tìm ảnh (EN): Wind Cave stalactites pool NPS
image.alt.en: A wide cave with rocky icicle shapes
image.alt.vi: Hang động rộng có những nhũ đá

#### bank q1_crater
label.en: crater
label.vi: hố thiên thạch
feedback.en: A crater is a bowl made by a space rock hitting the ground.
feedback.vi: Hố thiên thạch là cái hố hình chảo do đá từ vũ trụ đâm xuống.
image.brief: [ảnh] Hố thiên thạch Barringer (Arizona) chụp từ trên không, vành tròn nâu giữa sa mạc; không chữ, không công trình lớn làm chủ thể. Ảnh USGS hay NASA (phạm vi công cộng). Từ khoá tìm ảnh (EN): Barringer Meteor Crater aerial USGS
image.alt.en: A huge round bowl in a desert
image.alt.vi: Một cái hố tròn khổng lồ giữa sa mạc

#### bank q1_valley
label.en: valley
label.vi: thung lũng
feedback.en: A valley is low land between hills, often cut by a river.
feedback.vi: Thung lũng là vùng đất thấp giữa các đồi, thường do sông khoét.
image.brief: [ảnh] Thung lũng núi đáy rộng có con suối uốn lượn ở đáy, hai bên sườn núi cỏ và rừng; không người, không nhà (đã cắt bỏ một chòi nhỏ ở mép trái), không đường, không chữ. Ảnh Flickr CC BY 2.0. Từ khoá tìm ảnh (EN): mountain valley winding stream
image.alt.en: A mountain valley with a winding stream below
image.alt.vi: Thung lũng giữa núi có con suối uốn lượn dưới đáy

### q2
id: 9cc01587-1a5b-4cc4-8af8-3abb65e702a2
format: true_false
version: 1
dok: 2
prompt.en: While a fault is stuck, the rocks beside it slowly bend.
prompt.vi: Khi đứt gãy đang bị kẹt, đá hai bên nó từ từ cong lại.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: A row of trees bending where it crosses a fault
image.alt.vi: Hàng cây cong đi ở chỗ chạy ngang đứt gãy
answer: true
hint.en: Think about the ruler, or the stretching rubber band.
hint.vi: Em nghĩ tới cây thước, hay dây chun đang giãn.
explanation_correct.en: Yes. The plates keep pushing, so stuck rocks bend and store energy.
explanation_correct.vi: Đúng rồi. Các mảng vẫn đẩy, nên đá đang kẹt sẽ cong lại và tích năng lượng.
explanation_wrong.en: It is true. Stuck rocks cannot slide, so they bend instead.
explanation_wrong.vi: Câu này đúng. Đá đang kẹt không trượt được, nên nó cong đi.
feedback_false.en: The plates never stop pushing. Stuck rocks have to bend.
feedback_false.vi: Các mảng không ngừng đẩy. Đá đang kẹt buộc phải cong đi.
> Soát K10: dựa trên đoạn hai. DOK 2: áp đoạn hai (và thí nghiệm, nếu bé đã làm) vào câu khẳng định mới. Câu mười một từ.

### q3
id: 533079c4-1675-4b78-9700-21f5ce1eb881
format: order_sequence
version: 1
dok: 2
prompt.en: Order these places from the strongest shaking to the weakest.
prompt.vi: Em xếp những nơi này từ chỗ rung mạnh nhất tới chỗ rung yếu nhất.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: Rings fading as they spread from the epicentre
image.alt.vi: Các vòng sóng mờ dần khi lan ra từ tâm chấn
answer: q3_epicentre, q3_near, q3_far, q3_very_far
hint.en: Think about the ripples on a pond as they spread.
hint.vi: Em nghĩ tới gợn sóng trên mặt ao khi lan ra.
explanation_correct.en: Yes. Like ripples, the waves weaken as they travel from the epicentre.
explanation_correct.vi: Đúng rồi. Như gợn sóng, sóng yếu đi khi đi xa tâm chấn.
explanation_wrong.en: The waves fade like ripples, so shaking is strongest at the epicentre.
explanation_wrong.vi: Sóng yếu dần như gợn sóng, nên rung mạnh nhất ở tâm chấn.
> Soát K10: dựa trên đoạn năm. DOK 2: áp đoạn năm vào một thứ tự mới. Bốn thẻ giấy cắt cùng mẫu `quakeRings` (vùng đồi nhìn từ trên, chấm đỏ tâm chấn ở mép trái), mỗi thẻ đặt **một ngôi sao vàng nhỏ** ở một khoảng cách: trên chấm đỏ, gần, xa, rất xa (mép phải). Vòng sóng quanh ngôi sao không vẽ khác nhau, để bé tự suy từ khoảng cách. Thẻ trong file theo thứ tự đúng ở dòng `answer`; app xáo. Hình câu hỏi app ẩn.

#### item q3_epicentre
label.en: At the epicentre
label.vi: Ở tâm chấn
image.brief: [hình vẽ] Giấy cắt style E (SK-104), thẻ vuông mẫu `quakeRings`: chấm đỏ tâm chấn ở mép trái thẻ, ngôi sao vàng nhỏ đặt ngay trên chấm đỏ. Bốn thẻ cùng vùng đồi, cùng vòng sóng, chỉ khác chỗ ngôi sao. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): epicentre marker map rings
image.alt.en: A yellow star right on the red dot
image.alt.vi: Ngôi sao vàng nằm ngay trên chấm đỏ

#### item q3_near
label.en: Close to the epicentre
label.vi: Gần tâm chấn
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng thẻ: ngôi sao vàng ở khoảng một phần tư bề ngang thẻ tính từ chấm đỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): marker near epicentre map
image.alt.en: A yellow star close to the red dot
image.alt.vi: Ngôi sao vàng ở gần chấm đỏ

#### item q3_far
label.en: Far from the epicentre
label.vi: Xa tâm chấn
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng thẻ: ngôi sao vàng ở khoảng giữa thẻ, vòng sóng ở đó đã mảnh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): marker far from epicentre map
image.alt.en: A yellow star partway across, among thin rings
image.alt.vi: Ngôi sao vàng ở giữa, chỗ vòng sóng đã mảnh

#### item q3_very_far
label.en: Very far away
label.vi: Rất xa
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng thẻ: ngôi sao vàng ở sát mép phải, chỗ vòng sóng gần như biến mất. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): marker at edge of earthquake rings map
image.alt.en: A yellow star at the far edge, rings almost gone
image.alt.vi: Ngôi sao vàng ở tận mép, vòng sóng gần như biến mất

### q4
id: 8100b350-11f4-4bf3-9961-5ac1caafc193
format: multi_choice
version: 2
dok: 2
prompt.en: Which of these are true about seismic waves?
prompt.vi: Những điều nào đúng về sóng địa chấn?
instruction.en: Pick the right answer or answers.
instruction.vi: Chọn đáp án đúng, có thể hơn một.
image.brief: Dùng lại hình `arrange_waves`.
image.alt.en: Rings spreading out from a spot deep in the rock
image.alt.vi: Vòng sóng lan ra từ một điểm sâu trong đá
hint.en: Think about the ripples on a pond.
hint.vi: Em nghĩ tới những gợn sóng trên mặt ao.
explanation_correct.en: Yes. Like ripples on a pond, they spread every way and fade.
explanation_correct.vi: Đúng rồi. Như gợn sóng trên ao, sóng lan ra mọi phía và yếu dần.
explanation_wrong.en: Two are true: they spread out every way, and they fade like ripples.
explanation_wrong.vi: Có hai câu đúng: sóng lan ra mọi phía, và sóng yếu dần như gợn sóng.
> Soát K10: dựa trên đoạn bốn, năm. K11 (SK-136): hai lựa chọn sai bỏ chữ "only" (trước đây cả hai đều có "only" nên lộ là sai); `version` 1 → 2 vì nhãn `q4_one_way`, `q4_water` đổi nghĩa. DOK 2: gom ý đoạn bốn, năm. `multi_choice` năm lựa chọn, **hai** đáp án đúng (`_topic.md`). Ba lựa chọn sai: gió (nhầm với sóng biển), một hướng, chỉ đi trong nước (nhầm với sóng thần). Năm lựa chọn giấy cắt khung tròn nền kem. Hình câu hỏi app ẩn.

#### option q4_spread
correct: true
label.en: They spread out in every direction
label.vi: Chúng lan ra mọi phía
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung tròn nền nâu đất (mặt cắt đá): một đốm vàng cam ở giữa, quanh là bốn vòng giấy kem đồng tâm đều. Năm lựa chọn cùng khung tròn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): concentric rings spreading every direction
image.alt.en: Even rings spreading all around a bright spot
image.alt.vi: Các vòng đều nhau lan ra quanh một đốm sáng

#### option q4_weaker
correct: true
label.en: They grow weaker farther away
label.vi: Chúng yếu dần khi ra xa
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung tròn: đốm vàng cam ở mép trái, các vòng giấy kem toả sang phải, vòng gần dày, vòng xa mảnh và mờ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): rings fading with distance
image.alt.en: Rings thinning and fading as they spread
image.alt.vi: Các vòng mảnh và mờ dần khi lan ra

#### option q4_wind
correct: false
feedback.en: These waves start with a slip deep in the rock, not with wind.
feedback.vi: Những sóng này bắt đầu từ một cú trượt sâu trong đá, không phải từ gió.
label.en: The wind makes them
label.vi: Gió tạo ra chúng
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung tròn nhưng nền trời xanh nhạt: vài dải giấy trắng uốn lượn (gió) thổi qua một hàng cỏ nghiêng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): wind blowing grass illustration
image.alt.en: Wind blowing across bending grass
image.alt.vi: Gió thổi qua đám cỏ đang nghiêng

#### option q4_one_way
correct: false
feedback.en: Like ripples on a pond, they go out every way, not one way.
feedback.vi: Như gợn sóng trên mặt ao, sóng đi ra mọi phía, không phải một phía.
label.en: They travel in one direction
label.vi: Chúng đi về một hướng
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung tròn nền nâu đất: đốm vàng cam ở mép trái, chỉ có vài nửa vòng hẹp toả về một phía bên phải như chùm sáng đèn pin. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): waves going one direction beam
image.alt.en: Narrow ripples heading off one way only
image.alt.vi: Những gợn hẹp chỉ toả về một phía

#### option q4_water
correct: false
feedback.en: A slip in the rock starts them, so they do not need water.
feedback.vi: Một cú trượt trong đá làm ra chúng, nên chúng không cần có nước.
label.en: They need water to travel
label.vi: Chúng cần có nước mới đi được
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung tròn nền xanh biển: vài gợn sóng trên mặt nước, không có đá. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): ripples on water surface illustration
image.alt.en: Ripples on blue water, with no rock
image.alt.vi: Gợn sóng trên mặt nước xanh, không có đá

### q5
id: 58be2a91-6bcd-4d56-b5e3-189b348b4ecd
format: single_choice
version: 1
dok: 3
prompt.en: A fault has been stuck for a very long time. The plates keep pushing. What is most likely?
prompt.vi: Một đứt gãy đã bị kẹt rất lâu. Các mảng vẫn tiếp tục đẩy. Điều gì có khả năng đúng nhất?
image.brief: Dùng lại hình `arrange_push`.
image.alt.en: Two blocks of rock being pushed along a fault
image.alt.vi: Hai khối đá bị đẩy dọc theo đứt gãy
hint.en: Think about a ruler you keep bending, more and more.
hint.vi: Em nghĩ tới cây thước mà em cứ uốn cong thêm mãi.
explanation_correct.en: Yes. The rocks keep bending, so more and more energy is stored.
explanation_correct.vi: Đúng rồi. Đá cứ cong thêm, nên năng lượng tích lại ngày càng nhiều.
explanation_wrong.en: Pushing never stops, so the stuck rocks keep storing more energy.
explanation_wrong.vi: Lực đẩy không bao giờ dừng, nên đá đang kẹt cứ tích thêm năng lượng.
> Soát K10: dựa trên đoạn hai, năm. K11 (SK-136): nhãn `q5_dead` bỏ chữ "never" (cùng nghĩa, giữ `version`). DOK 3 "chọn lý do đúng nhất": suy từ đoạn hai, năm (đẩy không dừng, kẹt thì cong) sang một tình huống mới. Ba câu, chín, bốn, bốn từ. Ba lựa chọn sai mỗi cái là một ý sai hay gặp: kẹt lâu là "đã chết", đá chảy ra, đá hết cong. Bốn lựa chọn giấy cắt khung dọc 4:5 cùng mẫu `faultBlock`. Không nói "sắp có động đất lớn" (không gây sợ; chỉ nói năng lượng đang tích). Hình câu hỏi app ẩn.

#### option q5_building
correct: true
label.en: Energy keeps building up in the rocks
label.vi: Năng lượng cứ tích thêm trong đá
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung dọc 4:5, mẫu `faultBlock`: hàng cây cong chữ S **sâu hơn** `read_p2`, dọc đường đứt gãy có vài đốm vàng nhạt nhỏ (năng lượng đang tích). Bốn lựa chọn cùng khung, cùng khối. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): stuck fault strain building diagram
image.alt.en: The tree row bent deeply across the stuck fault
image.alt.vi: Hàng cây cong rất sâu qua đứt gãy đang kẹt

#### option q5_dead
correct: false
feedback.en: A stuck fault is not finished. It is storing energy while the plates push.
feedback.vi: Đứt gãy đang kẹt chưa "xong" đâu. Nó đang tích năng lượng trong lúc mảng đẩy.
label.en: The fault has stopped for good
label.vi: Đứt gãy đã dừng hẳn, không dịch chuyển nữa
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung: hàng cây thẳng tắp, không cong, đường đứt gãy mờ gần như biến mất dưới cỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): straight tree row over faded fault line
image.alt.en: A straight row of trees, the fault almost hidden
image.alt.vi: Hàng cây thẳng tắp, đứt gãy gần như bị che khuất

#### option q5_melted
correct: false
feedback.en: Pushing bends rock. It does not melt it.
feedback.vi: Lực đẩy làm đá cong. Nó không làm đá chảy ra.
label.en: The rocks have melted
label.vi: Đá đã chảy ra
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung: đường đứt gãy thành dải dung nham cam đỏ, hàng cây biến mất (cùng ý `read_think_melt`, vẽ lại khung 4:5). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): lava filling a fault illustration
image.alt.en: Glowing lava where the fault was
image.alt.vi: Dung nham phát sáng ở chỗ đứt gãy

#### option q5_unbent
correct: false
feedback.en: While the plates push, stuck rocks keep bending. They do not relax.
feedback.vi: Khi mảng vẫn đẩy, đá đang kẹt cứ cong thêm. Đá không duỗi ra.
label.en: The rocks have stopped bending
label.vi: Đá đã thôi không cong nữa
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung: hàng cây cong rất nhẹ, gần như thẳng, đường đứt gãy rõ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): slightly bent tree row fault
image.alt.en: The tree row only very slightly curved
image.alt.vi: Hàng cây chỉ hơi cong một chút

### q6
id: f9b5b87d-ec20-470e-aead-780cee183b1e
format: true_false
version: 2
dok: 3
misconception: quake_without_buildup
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: The energy for an earthquake builds up in just a few seconds.
statement.vi: Năng lượng cho một trận động đất tích lại trong vài giây thôi.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A wooden fence split and shifted across a field
image.alt.vi: Hàng rào gỗ bị tách đôi, lệch nhau trên đồng cỏ
hint.en: Think about the ruler. When does it fill up with energy?
hint.vi: Em nghĩ tới cây thước. Nó tích năng lượng vào lúc nào?
explanation_correct.en: Rocks bend and store energy for years, then let it go in seconds.
explanation_correct.vi: Đá cong lại, tích năng lượng nhiều năm, rồi bung ra trong vài giây.
explanation_wrong.en: It is false. The slip takes seconds, but the energy builds for years.
explanation_wrong.vi: Câu này sai. Cú trượt mất vài giây, còn năng lượng thì tích suốt nhiều năm.
feedback_true.en: The slip takes seconds. Storing the energy takes far longer.
feedback_true.vi: Cú trượt mất vài giây. Việc tích năng lượng lâu hơn rất nhiều.
> Soát K10: dựa trên đoạn hai ("Year after year, they store more energy") và đoạn ba ("in seconds"). DOK 3: bắt lỗi lời Na (ý sai `quake_without_buildup`). SK-192 (22/12): lời mới lẫn thời gian trượt (vài giây) với thời gian tích năng lượng (nhiều năm), không có chữ tuyệt đối. `explanation_correct` đứng một mình (thẻ ôn). Hình câu hỏi là kết quả cú trượt (không lộ đáp án).

## Câu hỏi mở

> Soát K10: dựa trên đoạn hai, ba. Câu "Vì sao…" (DOK 3): nối đoạn hai (ma sát giữ, đá cong, tích năng lượng) với đoạn ba (trượt đột ngột). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: 8a131b93-881c-4152-994f-5f1a5c2a2d41
type: open_response
version: 1
dok: 3
prompt.en: Why does a fault slip suddenly, instead of sliding slowly all the time?
prompt.vi: Vì sao đứt gãy trượt đột ngột, chứ không trượt chầm chậm suốt?
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang cận cảnh hai mặt đá nâu xám sần sùi áp sát nhau ở giữa khung, mép đá có răng cưa nhỏ cài vào nhau như hai chiếc lược. Không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): rough rock surfaces locked together close-up
image.alt.en: Two rough rock faces with bumps locked together
image.alt.vi: Hai mặt đá sần sùi có mấu cài chặt vào nhau
hints.1.en: Think about what the rough edges of the rocks do.
hints.1.vi: Em nghĩ xem mép đá sần sùi làm gì.
hints.2.en: Think about the ruler, before and after you let go.
hints.2.vi: Em nghĩ tới cây thước, trước và sau khi em thả tay.
sample.en: Friction holds the rough rocks stuck, so they cannot slide slowly. The pushing plates bend the rocks, storing energy. When friction cannot hold, they slip all at once.
sample.vi: Ma sát giữ chặt những khối đá sần sùi, nên chúng không trượt chầm chậm được. Các mảng đẩy làm đá cong đi, tích năng lượng. Khi ma sát không giữ nổi, đá trượt một lần thật nhanh.
> Câu hỏi mười hai từ; câu mẫu hai mươi chín từ (giới hạn bốn mươi). Hình là hai mặt đá cài nhau (ma sát), không phải câu trả lời.
> [CẦN KIỂM] Có đứt gãy "bò" (creep) trượt từ từ, ít gây động đất lớn (một đoạn đứt gãy San Andreas ở miền Trung Ca-li-phoóc-ni-a). Câu hỏi nói về đứt gãy kẹt; chữ cho trẻ không nói ngoại lệ này. Nguồn (chưa mở): USGS, "Fault creep".

#### point open_friction
text.en: Friction holds the rocks
text.vi: Ma sát giữ đá lại

#### point open_energy
text.en: Bending stores energy
text.vi: Đá cong tích năng lượng

#### point open_snap
text.en: Released all at once
text.vi: Bung ra một lần

## Từ vựng

> Bốn từ core (fault, friction, epicentre, seismic wave; Scientist ba tới năm). SK-136: bỏ `aftershock` (K14 sát trần bốn). Cả bốn in đậm một lần ở phần Đọc: `**fault**` (đoạn một), `**friction**` (đoạn hai), `**epicentre**`, `**seismic waves**{seismic_wave}` (đoạn bốn). `friction` có thể đã gặp ở chủ đề lực (Discoverer *Lực và nam châm*, nếu có); ở đây dùng cho đá, giữ core.
> Từ "earthquake" là core của Discoverer *Bề mặt Trái Đất* bài 5, không lặp ở đây.

### fault
id: 71d3bfae-f10d-4e39-90a5-d18892a2000f
tier: core
term.en: fault
term.vi: đứt gãy
example.en: Rocks on each side of a fault can slide past each other.
example.vi: Đá ở hai bên đứt gãy có thể trượt dọc theo nhau.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: Rock layers broken and shifted along a crack
image.alt.vi: Các lớp đá bị đứt và lệch nhau dọc một vết nứt

### friction
id: 218ea903-53bf-4704-907f-f4911d78c9d4
tier: core
term.en: friction
term.vi: ma sát
example.en: Friction keeps rough rocks from sliding past each other.
example.vi: Ma sát giữ cho những khối đá sần sùi không trượt qua nhau.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng hai mặt đá sần sùi cài mấu vào nhau của hình câu hỏi mở `open`, vẽ lại khung 4:3 (dùng lại `open` khung 5:2 thì lệch khung quá ngưỡng). Không mũi tên, không chữ.
image.alt.en: Two rough rock faces with bumps locked together
image.alt.vi: Hai mặt đá sần sùi có mấu cài chặt vào nhau
> Hình riêng `vocab.friction` (designer 03/12), cùng hình với `open` nhưng khung 4:3.

### epicentre
id: 9e3138ef-f30c-48d5-9f13-a6eb52ebbf76
tier: core
term.en: epicentre
term.vi: tâm chấn
example.en: The shaking is strongest at the epicentre.
example.vi: Mặt đất rung mạnh nhất ở tâm chấn.
image.brief: Dùng lại hình `q3_epicentre`.
image.alt.en: A yellow star right on the red dot
image.alt.vi: Ngôi sao vàng nằm ngay trên chấm đỏ
> Chính tả Anh "epicentre" (bộ chữ của app theo Anh); máy TTS đọc như "epicenter".

### seismic_wave
id: b0a9b373-64aa-49e3-903f-1f6254ead8ec
tier: core
term.en: seismic wave
term.vi: sóng địa chấn
example.en: Seismic waves travel through rock and make the ground shake.
example.vi: Sóng địa chấn đi qua đá và làm mặt đất rung.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Rings spreading from a bright spot deep underground
image.alt.vi: Những vòng sóng lan ra từ một đốm sáng sâu dưới đất

## Thưởng

### san_andreas
id: 39b4b9bc-7efe-42ce-8cb3-3b8a50c6f489
set: moving_earth
rarity: common
name.en: San Andreas Fault
name.vi: Đứt gãy San An-đrê-át
tag.en: A fault you can see from the sky
tag.vi: Một đứt gãy nhìn thấy được từ trên cao
fact.en: Its two sides slide past each other about as fast as fingernails grow!
fact.vi: Hai bên đứt gãy này trượt dọc theo nhau nhanh cỡ móng tay em mọc!
image.brief: [ảnh] Đứt gãy San Andreas trên đồng bằng Carrizo (Ca-li-phoóc-ni-a) chụp từ trên không: một đường rãnh thẳng chạy xa qua vùng đồi khô màu vàng nâu, các khe suối nhỏ bị lệch khi cắt qua rãnh. Ảnh máy bay của John Wiley (Commons CC BY 3.0; ảnh USGS của R. E. Wallace không có bản đủ lớn); không ảnh CC BY-SA. Không người, không chữ, không đường giao thông làm chủ thể. Từ khoá tìm ảnh (EN): San Andreas Fault Carrizo Plain aerial USGS
image.alt.en: A long, straight groove across dry, golden hills
image.alt.vi: Một rãnh dài, thẳng chạy qua đồi khô vàng
> [CẦN KIỂM] Hai bên đứt gãy San Andreas dịch chuyển trung bình khoảng ba tới bốn xăng-ti-mét mỗi năm (gần tốc độ móng tay mọc). Nguồn (chưa mở): USGS, "San Andreas Fault"; USGS, "Back to the Future on the San Andreas Fault". `fact` không trùng `fact` đoạn bốn. Bộ thẻ `moving_earth` là đề xuất; người soạn `_topic.md` (bài 1–4) chốt tên khoá bộ, sửa dòng `set` cho khớp.
> Nếu bài 2 đã dùng so sánh "móng tay mọc" cho tốc độ mảng, thẻ vẫn giữ (nhắc lại có chủ ý: đứt gãy San Andreas chính là ranh giới hai mảng).

## Ghi chú cho hoạ sĩ

- **Không ảnh thảm hoạ:** không nhà đổ, đường nứt có xe, người hoảng sợ; không ảnh sóng thần. Ảnh động đất chỉ là cảnh tự nhiên (lớp đá lệch qua đứt gãy, hàng rào lệch, rãnh San Andreas). Không bản đồ (kể cả bản đồ động đất thế giới).
- **Ảnh thật mới (đã chọn 03/12):** `read_p1` (mẫu đá phiến bùn có lớp lệch qua một đứt gãy nhỏ, CC BY 2.0; không dùng Thingvellir vì bài 2 có thẻ `iceland_rift`), `read_p3` (hàng rào lệch năm một nghìn chín trăm linh sáu, *Popular Science Monthly*, phạm vi công cộng), ba thẻ q1 (`q1_cave` Wind Cave NPS, `q1_crater` Barringer chép từ Discoverer, `q1_valley` thung lũng có suối CC BY 2.0), thẻ thưởng (San Andreas, Carrizo, John Wiley CC BY 3.0). Không ảnh CC BY-SA.
- **Mẫu giấy cắt chung của bài (đề xuất đặt tên trong kit chủ đề):**
  - `faultBlock`: khối vỏ Trái Đất nhìn chéo từ trên, hai nửa nâu đất chia bởi đường đứt gãy; mặt cỏ có **một hàng cây nhỏ đều nhau chạy ngang đứt gãy**. Trạng thái: thẳng (đẩy), cong chữ S (kẹt, tích năng lượng; độ cong nông, vừa, sâu), thẳng nhưng lệch (đã trượt). Dùng cho `read_p2`, ba `think`, năm thẻ Chơi, bốn lựa chọn q5.
  - `quakeRings`: vùng đồi nhìn từ trên (cỏ, rừng thưa, không nhà), chấm đỏ tâm chấn, vòng giấy kem đồng tâm mờ dần. Dùng cho `read_p5`, bốn thẻ q3, thẻ Chơi `arrange_shake` (bản thẻ vuông có cây lắc).
  - `bookPull`: nhìn ngang mặt bàn gỗ sáng, sách bìa cứng xanh chàm, dây trắng, dây chun vàng nhạt; tay không vẽ, đầu chun "treo" như được cầm. Dùng cho Dự đoán, Quan sát, bước hai tới bốn.
- **Chuyển động vẽ bằng nhiều bản**, bản trước mờ hơn (sách giật một cú: hai bản cách xa; trượt êm: năm bản sát nhau). Không mũi tên, không chữ, không số.
- **Icon đồ dùng mới:** `rubber_band` (dây chun vàng nhạt, vòng tròn hơi méo), theo kiểu icon `material_ids` chung. Hai icon kia có sẵn: `book`, `string`.
- **Chuỗi cùng cảnh (luật khung 8):** ba `think` cùng khung tròn, cùng khối; năm thẻ Chơi cùng khối vuông; bốn thẻ q3 cùng vùng đồi; năm lựa chọn q4 cùng khung tròn; bốn lựa chọn q5 cùng khung dọc 4:5; ba hình Dự đoán cùng bàn.
- **Số hình cần làm:** ảnh thật mới sáu (`read_p1`, `read_p3`, `q1_cave`, `q1_crater`, `q1_valley`, thẻ thưởng); hình vẽ giấy cắt mới ba mươi mốt (w1, w2, ba đoạn `read_p2`, `read_p4`, `read_p5`, ba `think`, năm thẻ Chơi, ba Dự đoán, ba bước `exp_s1` tới `exp_s3`, bốn thẻ q3, năm lựa chọn q4, bốn lựa chọn q5, hình câu hỏi mở; thêm `vocab.friction` khung 4:3). Icon mới một (`rubber_band`).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, thẻ `q1_fault` (hiện), từ `fault` | 3 |
| `read_p2` | đoạn hai, hình câu q2 (hiện) | 2 |
| `read_p3` | đoạn ba, hình câu q6 (hiện) | 2 |
| `read_p4` | đoạn bốn, hình câu q1 (ẩn), từ `seismic_wave` | 3 |
| `read_p5` | đoạn năm, hình câu q3 (ẩn) | 2 (SK-136: bỏ từ `aftershock`) |
| `arrange_push` | thẻ Chơi, hình câu q5 (ẩn) | 2 |
| `arrange_waves` | thẻ Chơi, hình câu q4 (ẩn) | 2 |
| `q3_epicentre` | thẻ q3, từ `epicentre` | 2 |
| `open` | câu hỏi mở (từ `friction` có hình riêng 4:3) | 1 |
| `exp_s2` | bước hai, bước bốn | 2 |
| `exp_pred_*` (ba ảnh) | Dự đoán, Quan sát | 2 mỗi ảnh |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: w1, w2, bốn thẻ q1 (`read_p1` qua `q1_fault`), `read_p2` (q2), bốn thẻ q3, năm lựa chọn q4, bốn lựa chọn q5, `read_p3` (q6). Không ảnh nào hiện hai lần.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` ×2 (w1 ôn `trai-dat-chuyen-dong/vanh-dai-lua`, w2 ôn `trai-dat-chuyen-dong/cac-mang-troi-cham`). Đọc: `read_passage` (năm đoạn, `stop.after: 2`, ba `think`, một `fact` ở đoạn bốn, bốn từ in đậm: `**fault**`, `**friction**`, `**epicentre**`, `**seismic waves**{seismic_wave}`), `word_list` (bốn core; SK-136 bỏ `aftershock`). Chơi: `arrange_board` `row` (năm ô, không ô mốc, năm thẻ bé đặt). Thí nghiệm: `home_experiment` (ba đồ dùng `book`, `string`, `rubber_band`; ba Dự đoán; bốn bước, `adult.*` ở bước một; ba Quan sát). Quiz: `fill_blank_bank` (bốn thẻ), `true_false` ×2 (q6 lời Na), `order_sequence` (bốn thẻ), `multi_choice` (năm lựa chọn, hai đúng), `single_choice` (bốn lựa chọn). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `san_andreas` (`common`, bộ `moving_earth` đề xuất).
- **`material_id` mới `rubber_band`:** đề xuất thêm vào `rules.json › scientist.authoring.home_experiment.material_ids` (dây chun là đồ học tập phổ biến, an toàn khi không bắn vào mặt). Chưa thêm thì validate chỉ cảnh báo id lạ. Từ "rubber band" và "dây chun" không chạm danh sách cấm.
- **Từ `friction`** có hình riêng `vocab.friction` khung 4:3 (designer 03/12), không trỏ `open` nữa.
- **Recall:** w1, w2 trỏ slug bài 4, bài 2 theo bảng Danh sách bài (`vanh-dai-lua`, `cac-mang-troi-cham`); người soạn bài 1–4 đổi slug thì sửa ở đây.
- **Tham chiếu:** `misconception: quake_without_buildup` (q6) → `_topic.md` (thêm 03/12, `id` trống).
- **Số từ (đếm tay, máy đếm lại; SK-136):** năm đoạn 36 · 33 · 43 · 34 · 36 = 182; câu Dừng lại nghĩ mười bốn (hai câu); mục tiêu thí nghiệm 9; bước dài nhất 22 (bước một, cộng `adult`); giải thích 32; câu hỏi mở 13; câu mẫu 29. Câu EN đoạn đọc dài nhất mười hai từ; `explanation`, `hint`, `feedback` mỗi câu ≤ mười ba từ (q1 câu điền mười bốn).
- **An toàn (tự rà):** đồ dùng không có chữ cấm; không kéo, không dao; người lớn kiểm nút buộc; câu `safety` nói không kéo chun về phía mặt ai; không nếm, ngửi, không chụp, quay, gửi. Không có câu "em làm gì khi động đất" (Discoverer đã dạy; G3).
- **Giọng đọc:** VI không chữ số; nghe thử "đứt gãy", "tâm chấn", "sóng địa chấn", "Ca-li-phoóc-ni-a", "San An-đrê-át". EN nghe thử "epicentre", "seismic", "moonquakes".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** crust, fault, friction, grips, epicentre, seismic, ripples, locks, moonquakes, energy, crater, valley, rubber band, hardback.
