---
id: 1fbf574f-c663-4485-8960-a63ecaf89162
topic: trai-dat-chuyen-dong
slug: cac-lop-cua-trai-dat
order: 1
stage: opener
est_minutes: 13
sensitive: false
archived: false
ai_draft: true
thinking_tool: spectrum
---

## Tiêu đề
en: Earth's layers
vi: Các lớp của Trái Đất
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (`new-moving-earth` bài 1).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-104, ngày 03/12/2026, người A. Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can explain how Earth's layers differ and why the mantle keeps moving.
vi: Em giải thích được các lớp của Trái Đất khác nhau thế nào và vì sao lớp manti luôn chuyển động.
> G1–G5: tên bài là một phần của Trái Đất, không địa danh, không dụng cụ. Ví dụ mỏ sâu, sông băng là chung thế giới.
> Ranh giới (`_topic.md`): Discoverer *Bề mặt Trái Đất* bài 3 đã dạy tên ba lớp; *Đá và đất* bài 14 đã dạy nhân ngoài lỏng, nhân trong rắn và sóng động đất. Bài này không in đậm `crust`, `mantle`, `core`, `outer core`, `inner core`, `solid`, `liquid`; đào sâu: càng sâu càng nóng, đá manti rắn mà vẫn chảy chậm, đối lưu chở mảng.

## Ý chính
1.en: Earth gets hotter and hotter the deeper you go below the crust.
1.vi: Càng xuống sâu dưới lớp vỏ, Trái Đất càng nóng.
2.en: The mantle is almost all solid rock, but it flows very slowly.
2.vi: Lớp manti gần như toàn là đá rắn, nhưng nó chảy rất chậm.
3.en: Heat from the core makes warm rock rise and cool rock sink.
3.vi: Sức nóng từ nhân làm đá ấm dâng lên, đá nguội chìm xuống.
> Từ cụ thể tới trừu tượng: điều đo được trong mỏ sâu → tính chất lạ của đá manti → vòng chuyển động không thấy được. Câu EN mười hai, mười hai, mười hai từ.
> Ghép ý chính với đoạn đọc (máy so câu đầu mỗi đoạn; đếm tay lượt 7, máy kiểm lại): ý một ↔ đoạn một (earth, crust; thêm "below the crust" theo `key_point_picture` lượt 7); ý hai ↔ đoạn ba (solid, flow); ý ba ↔ đoạn bốn (heat, core, warm; lượt 7 viết lại ý ba, vì câu cũ chung ba từ với câu đầu đoạn năm nên máy ghép nhầm ảnh mảng). Đoạn hai (bốn lớp) và năm (mảng nằm trên đá chuyển động) không ghép ý chính.

## Khởi động

> Hai câu, khác dạng: w1 `true_false` ôn Discoverer *Bề mặt Trái Đất* bài 3 (ta sống trên vỏ Trái Đất; nền cho đoạn một, hai), w2 `single_choice` ôn Discoverer *Đá và đất* bài 14 (sóng động đất cho biết nhân như thế nào). DOK một. Bé có thể chưa học Discoverer (G5): câu nào cũng có gợi ý đủ để đoán.

### w1
id: bd4e13cf-9929-4596-80cc-cf02be4a3910
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: be-mat-trai-dat/ben-trong-trai-dat
prompt.en: We live on the crust, the thin outside layer of Earth.
prompt.vi: Chúng ta sống trên vỏ Trái Đất, lớp mỏng ở ngoài cùng của Trái Đất.
image.brief: [ảnh] Vách hẻm núi Grand Canyon (NPS, phạm vi công cộng) chụp ngang: nhiều lớp đá đỏ, nâu, kem xếp chồng, trời xanh phía trên; không người, không lan can, không chữ. Ảnh cho thấy đá của vỏ Trái Đất lộ ra. Từ khoá tìm ảnh (EN): Grand Canyon rock layers NPS
image.alt.en: Layers of rock in the walls of a deep canyon
image.alt.vi: Nhiều lớp đá trên vách một hẻm núi sâu
answer: true
hint.en: Think about the layer that is on the outside.
hint.vi: Em nghĩ tới lớp nằm ở ngoài cùng.
explanation_correct.en: Yes. Land, sea floor and mountains are all part of the crust.
explanation_correct.vi: Đúng rồi. Đất liền, đáy biển và núi đều là một phần của vỏ Trái Đất.
explanation_wrong.en: It is true. The crust is the thin rocky layer we live on.
explanation_wrong.vi: Câu này đúng. Vỏ Trái Đất là lớp đá mỏng mà ta sống trên đó.
feedback_false.en: We do live on the crust. The mantle and core are far below.
feedback_false.vi: Ta đúng là sống trên vỏ Trái Đất. Lớp manti và nhân ở rất sâu bên dưới.

### w2
id: 4bd3f93c-d6a0-4e2a-87bf-62f6adff40ac
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: da-va-dat/xuong-toi-loi-trai-dat
prompt.en: How do scientists know what Earth's core is like?
prompt.vi: Làm sao các nhà khoa học biết nhân Trái Đất như thế nào?
image.brief: Dùng lại hình `w2_waves`.
image.alt.en: Curved waves passing through a cut-open Earth
image.alt.vi: Những làn sóng cong đi xuyên qua Trái Đất bổ đôi
hint.en: Nobody has ever been there. Something else travels through Earth.
hint.vi: Chưa ai từng tới đó. Có một thứ khác đi xuyên qua Trái Đất.
explanation_correct.en: Yes. Earthquake waves change as they pass through the core.
explanation_correct.vi: Đúng rồi. Sóng động đất thay đổi khi đi qua nhân Trái Đất.
explanation_wrong.en: The answer is earthquake waves. They pass through Earth and change in the core.
explanation_wrong.vi: Đáp án là sóng động đất. Sóng đi xuyên Trái Đất và thay đổi khi qua nhân.
> Bốn lựa chọn giấy cắt cùng khung dọc 4:5 (ô bốn lựa chọn), cùng một nửa Trái Đất bổ đôi theo bộ màu lớp chung của chủ đề. Hình câu hỏi app ẩn.

#### option w2_waves
correct: true
label.en: Earthquake waves pass through it
label.vi: Sóng động đất đi xuyên qua nó
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung dọc 4:5: nửa Trái Đất bổ đôi (vỏ nâu, manti đỏ cam đất, nhân ngoài cam vàng, nhân trong vàng trắng), vài dải giấy kem mảnh cong đi từ một điểm trên vỏ xuyên qua các lớp. Không mũi tên, không chữ. Bốn lựa chọn cùng khung, cùng nửa Trái Đất. Từ khoá tìm ảnh (EN): seismic waves through Earth layers diagram
image.alt.en: Curved waves passing through a cut-open Earth
image.alt.vi: Những làn sóng cong đi xuyên qua Trái Đất bổ đôi

#### option w2_dig
correct: false
feedback.en: The core is thousands of kilometres down. No one can dig that far.
feedback.vi: Nhân ở sâu hàng nghìn ki-lô-mét. Không ai đào xa được như vậy.
label.en: People dug down to it
label.vi: Con người đào xuống tới nó
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng nửa Trái Đất: một cái xẻng nhỏ màu xám cắm trên vỏ, một lỗ rất nông chỉ chạm lớp vỏ. Không người, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): shovel digging hole cross-section
image.alt.en: A tiny shovel and a shallow hole in the crust
image.alt.vi: Một cái xẻng nhỏ và cái lỗ nông trên vỏ

#### option w2_drill
correct: false
feedback.en: The deepest hole ever drilled did not even get through the crust.
feedback.vi: Lỗ khoan sâu nhất từng có còn chưa xuyên qua hết vỏ Trái Đất.
label.en: A drill reached it
label.vi: Một mũi khoan đã chạm tới nó
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng nửa Trái Đất: một tháp khoan nhỏ xám trên vỏ, một đường khoan mảnh dừng giữa lớp vỏ. Không người, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): drilling rig cross-section crust
image.alt.en: A drill tower with a thin hole in the crust
image.alt.vi: Tháp khoan và một lỗ khoan mảnh trong vỏ

#### option w2_space
correct: false
feedback.en: Photos from space show only the outside. The core is hidden deep inside.
feedback.vi: Ảnh từ vũ trụ chỉ cho thấy bên ngoài. Nhân bị giấu sâu bên trong.
label.en: Photos from space show it
label.vi: Ảnh chụp từ vũ trụ cho thấy nó
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng nửa Trái Đất: một vệ tinh nhỏ màu kem lơ lửng ở góc trên, nền chàm. Không mũi tên, không chữ, không cờ. Từ khoá tìm ảnh (EN): satellite above Earth illustration
image.alt.en: A small satellite floating above Earth
image.alt.vi: Một vệ tinh nhỏ lơ lửng phía trên Trái Đất
> [CẦN KIỂM] Lỗ khoan sâu nhất (Kola, khoảng mười hai ki-lô-mét) chưa xuyên hết vỏ lục địa. Nguồn (chưa mở): USGS, "Inside the Earth"; Discoverer *Đá và đất* bài 13 dùng cùng ý. Không nói tên lỗ khoan (G2).

## Đọc

> Năm đoạn, hai trăm lẻ bảy từ EN (đếm tay 03/12: ba mươi chín, bốn mươi hai, bốn mươi ba, ba mươi chín, bốn mươi bốn), mỗi câu tối đa mười bốn từ. Ký tự EN (bỏ `**`, `{key}`, đếm tay): khoảng 200 · 215 · 235 · 215 · 235, dài nhất đoạn ba và năm khoảng hai trăm ba mươi lăm. VI khoảng 190 · 195 · 235 · 215 · 245, dài nhất đoạn năm khoảng hai trăm bốn mươi lăm. Dưới mức 290 / 270. Máy đếm lại.
> Mạch: mỏ sâu càng xuống càng nóng → bốn lớp: lớp nào rắn, lớp nào lỏng → đá rắn vẫn chảy (sông băng) → đối lưu → mảng nằm trên đá đang chảy, nên mặt đất đang chuyển động.
> Dừng lại nghĩ sau đoạn hai: đá manti gần như rắn thì có chuyển động được không; đoạn ba trả lời. Không chấm (D6).
> Từ in đậm: molten (đoạn hai), flow (đoạn ba), dense, convection (đoạn bốn).
> Hình: một ảnh thật (sông băng), một hình giấy cắt giếng mỏ sâu (không có ảnh mỏ hợp lệ) và ba sơ đồ giấy cắt (Trái Đất bổ đôi, vòng đối lưu, mảng trên manti).

### read
id: 08a7a27e-50fc-4519-8350-f5bb14ef1f89
type: read_passage
version: 1
stop.after: 2
stop.question.en: The mantle is almost all solid rock. Can it move at all?
stop.question.vi: Lớp manti gần như toàn là đá rắn. Liệu nó có chuyển động được không?

#### paragraph read_p1
text.en: You already know Earth has a crust, a mantle and a core. Deep mines show what happens as you go down. The rock walls get warmer and warmer. In the deepest mines, the rock is too hot to touch.
text.vi: Em đã biết Trái Đất có vỏ, lớp manti và nhân. Những mỏ rất sâu cho ta thấy điều gì xảy ra khi đi xuống. Vách đá càng xuống càng ấm. Ở những mỏ sâu nhất, đá nóng tới mức không chạm tay vào được.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang 3:2: mặt cắt đất, một giếng mỏ thẳng đứng (tháp tời nhỏ trên mặt cỏ) xuyên qua các lớp đá nằm ngang, ba đường hầm ngang có đèn vàng; màu đá ấm dần từ xám ở trên xuống cam đất ở đáy. Không người, không mũi tên, không chữ. (Đổi từ ảnh sang hình vẽ 03/12: ảnh đường hầm mỏ hợp lệ đều có thợ mỏ làm chủ thể.) Từ khoá tìm ảnh (EN): mine shaft cross-section illustration
image.alt.en: A mine shaft going down through warmer and warmer rock
image.alt.vi: Một giếng mỏ đi xuống qua những lớp đá càng lúc càng ấm
> [CẦN KIỂM] (1) Mỏ sâu nhất thế giới sâu khoảng bốn ki-lô-mét; đá ở đáy nóng khoảng sáu mươi độ C, phải làm mát bằng máy. (2) Trong vỏ Trái Đất, nhiệt độ tăng khoảng hai mươi lăm độ C mỗi ki-lô-mét đi xuống (trung bình). Nguồn (chưa mở): British Geological Survey, "Deep geothermal"; USGS, "Inside the Earth". Chữ cho trẻ không nói số, không nói tên mỏ (G2).

#### paragraph read_p2
text.en: The crust is a thin shell of hard rock. Below it, the mantle is hot rock that is almost all solid. Deeper still, the outer core is **molten** metal. The inner core is the hottest layer, yet it is solid metal.
text.vi: Vỏ Trái Đất là một lớp đá cứng mỏng. Bên dưới là lớp manti, gồm đá nóng gần như toàn ở thể rắn. Sâu hơn nữa, nhân ngoài là kim loại nóng chảy. Nhân trong nóng nhất, vậy mà lại là kim loại rắn.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang 3:2 (khung đọc): Trái Đất cắt một góc tư, thấy bốn lớp theo bộ màu chung của chủ đề (vỏ mỏng nâu đất nhạt, manti dày đỏ cam đất, nhân ngoài cam vàng sáng, nhân trong vàng trắng có quầng nhẹ); mặt ngoài quả cầu theo bộ mảnh chung của Discoverer #7 (không châu lục thật). Độ dày các lớp gần đúng tỉ lệ (vỏ rất mỏng). Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): Earth interior layers cutaway diagram
image.alt.en: Earth cut open: crust, mantle, outer and inner core
image.alt.vi: Trái Đất cắt một góc: vỏ, lớp manti, nhân ngoài và nhân trong
fact.en: The inner core is about as hot as the surface of the Sun!
fact.vi: Nhân trong nóng gần bằng bề mặt Mặt Trời!
> [CẦN KIỂM] (1) Lớp manti gần như hoàn toàn rắn; nhân ngoài là sắt, ni-ken lỏng; nhân trong là sắt, ni-ken rắn vì sức ép rất lớn. (2) Nhân trong khoảng năm nghìn hai trăm độ C; bề mặt Mặt Trời khoảng năm nghìn năm trăm độ C. Nguồn (chưa mở): USGS, "Inside the Earth"; NASA Space Place, "What Is Inside Earth?" (hay tương đương). `fact` không trùng `fact` thẻ thưởng.

#### think read_think_still
label.en: No, it stays perfectly still
label.vi: Không, nó đứng yên hoàn toàn
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung tròn trên nền giấy điệp: một khối đá manti đỏ cam đất có vân, đứng yên, viền rõ nét. Ba lựa chọn Dừng lại nghĩ cùng khung tròn, cùng khối đá. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): block of red rock still
image.alt.en: A block of hot rock sitting perfectly still
image.alt.vi: Một khối đá nóng đứng yên hoàn toàn

#### think read_think_slow
label.en: Yes, it flows very slowly
label.vi: Có, nó chảy rất chậm
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung: cùng khối đá, phía sau có hai bản mờ dần lệch nhẹ sang trái, vân đá cong mềm như đang trườn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): slowly deforming rock illustration
image.alt.en: The same rock block, gently bending and creeping
image.alt.vi: Cùng khối đá, cong nhẹ và trườn dần

#### think read_think_splash
label.en: Yes, it splashes like water
label.vi: Có, nó bắn tung như nước
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung: một vũng chất lỏng đỏ cam bắn tung thành giọt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): orange liquid splash illustration
image.alt.en: Orange liquid splashing up in drops
image.alt.vi: Chất lỏng đỏ cam bắn tung thành giọt
> Ba hình là kết quả, không chấm; đoạn ba trả lời. Câu hỏi hai câu, chín và năm từ; lựa chọn dài nhất năm từ. Lựa chọn "bắn tung như nước" là ý sai `mantle_is_lava_sea` để đoạn ba bác.

#### paragraph read_p3
text.en: Solid things can still **flow** if they are pushed for a very long time. Glacier ice is solid, yet it creeps slowly downhill. Hot mantle rock flows in a similar way, but even more slowly. It moves only a few centimetres a year.
text.vi: Vật rắn vẫn có thể chảy nếu bị đẩy trong một thời gian rất dài. Băng của sông băng là chất rắn, vậy mà vẫn trườn dần xuống dốc. Đá nóng trong lớp manti cũng chảy như thế, nhưng còn chậm hơn. Mỗi năm nó chỉ dịch đi vài xăng-ti-mét.
image.brief: [ảnh] Một sông băng dài uốn theo thung lũng núi, thấy rõ các dải đá vụn sẫm chạy dọc mặt băng như dòng chảy (NPS, ví dụ sông băng ở Alaska, phạm vi công cộng; hoặc ảnh USGS). Không người, không chữ, không thuyền. Từ khoá tìm ảnh (EN): valley glacier flowing Alaska NPS
image.alt.en: A long glacier flowing down a mountain valley
image.alt.vi: Một sông băng dài chảy xuống thung lũng núi
> [CẦN KIỂM] (1) Băng sông băng là chất rắn nhưng chảy được nhờ biến dạng dẻo dưới sức nặng của chính nó, thường vài chục tới vài trăm mét mỗi năm. (2) Đá manti biến dạng dẻo (creep) ở nhiệt độ cao, chảy vài xăng-ti-mét mỗi năm. "Pushed for a very long time" là cách nói đơn giản cho trẻ của "chịu lực rất lâu ở nhiệt độ cao"; người duyệt chuyên môn xem. Nguồn (chưa mở): USGS, "Glaciers and Icecaps"; USGS, "This Dynamic Earth".

#### paragraph read_p4
text.en: Heat from the core warms the bottom of the mantle. Warm rock is less **dense**, lighter for its size, so it slowly rises. Near the top, it cools, gets heavier and sinks again. This slow loop is called **convection**.
text.vi: Sức nóng từ nhân làm ấm phần đáy lớp manti. Đá ấm kém đặc hơn, tức là nhẹ hơn so với cỡ của nó, nên từ từ dâng lên. Gần phía trên, đá nguội đi, nặng hơn và lại chìm xuống. Vòng chuyển động chậm này gọi là đối lưu.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang 3:2: một lát cắt lớp manti nằm giữa nhân (dải cam vàng sáng ở đáy) và vỏ (dải nâu mỏng ở đỉnh); trong lớp manti, hai vòng bầu dục lớn làm bằng dải giấy thuôn đầu: dải cam sáng đi lên ở giữa khung, dải đỏ nâu sẫm đi xuống ở hai bên, mỗi dải có hai bản mờ dần phía sau để gợi hướng. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): mantle convection cells diagram
image.alt.en: Warm rock rising and cool rock sinking in loops
image.alt.vi: Đá ấm dâng lên và đá nguội chìm xuống thành vòng
> [CẦN KIỂM] Đối lưu manti: sức nóng từ nhân và từ chất phóng xạ trong manti làm đá ở dưới nóng lên, kém đặc, dâng lên; gần bề mặt nguội đi, đặc hơn, chìm xuống. Sơ đồ hai vòng là cách vẽ đơn giản; thực tế phức tạp hơn. Nguồn (chưa mở): USGS, "This Dynamic Earth: Understanding plate motions", https://pubs.usgs.gov/gip/dynamic/unanswered.html .

#### paragraph read_p5
text.en: The crust and the stiff top of the mantle ride on this moving rock. Together they are broken into giant pieces called plates. As the mantle slowly flows, the plates move too. So the ground under your feet is moving right now.
text.vi: Vỏ Trái Đất và phần trên cứng của lớp manti nằm trên lớp đá đang chuyển động này. Chúng vỡ thành những mảnh khổng lồ gọi là mảng. Khi lớp manti chảy chậm, các mảng cũng chuyển động theo. Vậy là mặt đất dưới chân em đang chuyển động ngay lúc này.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang 3:2, mặt cắt dải dài: trên cùng là hai tấm mảng (lớp vỏ nâu đất trên lớp xanh rêu xám cứng) đặt cạnh nhau, có khe hở nhỏ giữa hai tấm; trên mặt mảng có một ngọn đồi nhỏ và một cái cây; bên dưới là lớp manti đỏ cam đất có vài dải vòng mờ như ở `read_p4`. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): tectonic plates on mantle cross-section
image.alt.en: Stiff plates resting on slowly flowing rock below
image.alt.vi: Những tấm mảng cứng nằm trên lớp đá chảy chậm bên dưới
> [CẦN KIỂM] (1) Mảng (thạch quyển) gồm vỏ và phần trên cứng của manti, dày khoảng một trăm ki-lô-mét. (2) Mảng chuyển động do nhiều lực: đối lưu manti, mép mảng chìm kéo mảng đi, đá nâng ở sống núi đẩy ra. "As the mantle slowly flows, the plates move too" là đơn giản hoá; bài 2, 4 bổ sung (sống núi, mảng chìm). Nguồn (chưa mở): USGS, "This Dynamic Earth: Understanding plate motions". "plates" không in đậm (từ core Discoverer *Bề mặt Trái Đất* bài 5).

### new_words
id: 89af2e28-de6c-4359-8ed6-b9baed26bd86
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: molten, flow, dense, convection

## Chơi

> Xếp trên trục `arrange_board` / `axis` (khớp `thinking_tool: spectrum`): năm lớp từ nguội tới nóng (ý chính một). Ô một đặt sẵn (vỏ Trái Đất), bé đặt bốn thẻ: phần trên cứng của manti → manti chảy chậm → nhân ngoài → nhân trong. Chế độ `check_all`.
> Thẻ gọi lớp kèm tính chất (không dạy lại tên lớp): bé xếp theo nhiệt độ, và thấy nhiệt độ đi cùng độ sâu. Năm thẻ giấy cắt cùng nền (một kiểu hình, vuông một trên một): mỗi thẻ là một miếng vật liệu của lớp đó, cùng cỡ trên thẻ. Không số đo: bậc 1 (`_topic.md` Lộ trình).
> [CẦN KIỂM] Nhiệt độ tăng dần theo thứ tự thẻ: đáy vỏ lục địa khoảng năm trăm tới một nghìn độ C; phần trên cứng của manti tới khoảng một nghìn ba trăm độ C; manti chảy chậm nóng hơn; nhân ngoài khoảng bốn nghìn tới năm nghìn độ C; nhân trong khoảng năm nghìn hai trăm độ C. Nguồn (chưa mở): USGS, "Inside the Earth".

### arrange
id: 3d5031cd-45b5-4d51-8cc4-7921957e6008
type: arrange_board
version: 1
layout: axis
prompt.en: Order these layers from the coolest to the hottest.
prompt.vi: Em xếp các lớp này từ nguội nhất tới nóng nhất nhé.
fixed: arrange_s1
axis.low.en: Cooler
axis.low.vi: Nguội hơn
axis.high.en: Hotter
axis.high.vi: Nóng hơn
messages.start.en: The crust is set. Think about going deeper and deeper.
messages.start.vi: Vỏ Trái Đất đã đặt sẵn. Em nghĩ tới việc đi xuống sâu dần nhé.
messages.done.en: Yes! The deeper you go inside Earth, the hotter it gets.
messages.done.vi: Đúng rồi! Càng đi sâu vào trong Trái Đất, càng nóng.

#### slot arrange_s1
answer: arrange_crust

#### slot arrange_s2
answer: arrange_stiff

#### slot arrange_s3
answer: arrange_flowing

#### slot arrange_s4
answer: arrange_outer

#### slot arrange_s5
answer: arrange_inner

#### card arrange_crust
label.en: The crust
label.vi: Vỏ Trái Đất
image.brief: [hình vẽ] Giấy cắt style E (SK-104), thẻ vuông nền giấy kem: một tấm đá nâu đất nhạt nằm ngang, trên mặt có lớp đất mỏng, cỏ và một cái cây nhỏ. Năm thẻ cùng nền, miếng vật liệu cùng cỡ, cùng chỗ trên thẻ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): slab of rock with grass illustration
image.alt.en: A slab of rock with grass on top
image.alt.vi: Một tấm đá có cỏ ở trên

#### card arrange_stiff
label.en: Stiff top of the mantle
label.vi: Phần trên cứng của lớp manti
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng nền: một khối đá xanh rêu xám cạnh sắc, có một vết nứt thẳng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): hard dark green rock block
image.alt.en: A hard block of dark greenish rock
image.alt.vi: Một khối đá cứng màu xanh rêu sẫm
feedback.en: This stiff rock lies just under the crust.
feedback.vi: Lớp đá cứng này nằm ngay dưới vỏ Trái Đất.

#### card arrange_flowing
label.en: Slowly flowing mantle
label.vi: Lớp manti chảy chậm
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng nền: một khối đá đỏ cam đất, vân cong mềm như đang trườn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): hot red rock swirling bands illustration
image.alt.en: Red-orange rock with soft, curving bands
image.alt.vi: Khối đá đỏ cam có vân cong mềm
feedback.en: This rock is so hot that it slowly flows.
feedback.vi: Đá này nóng tới mức nó chảy chầm chậm.

#### card arrange_outer
label.en: Outer core
label.vi: Nhân ngoài
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng nền: một vũng kim loại lỏng cam vàng sáng, mặt gợn sóng tròn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): molten metal surface illustration
image.alt.en: A pool of glowing orange liquid metal
image.alt.vi: Một vũng kim loại lỏng cam sáng rực
feedback.en: The metal here is so hot that it is molten.
feedback.vi: Kim loại ở đây nóng tới mức nóng chảy.

#### card arrange_inner
label.en: Inner core
label.vi: Nhân trong
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng nền: một quả cầu kim loại vàng trắng sáng chói có quầng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): glowing metal ball illustration
image.alt.en: A glowing ball of solid metal
image.alt.vi: Một quả cầu kim loại rắn sáng rực
feedback.en: This is the very centre of Earth.
feedback.vi: Đây là chính giữa Trái Đất.
> `feedback` nói vật đó là gì hay ở đâu, không nói ô số mấy. `prompt` chín từ, `start` mười từ (hai câu), `done` mười một từ; `feedback` dài nhất chín từ.

## Quiz

> Hình tư duy: spectrum (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `single_choice` bốn lựa chọn (q1, q5), `fill_blank_bank` (q2), `true_false` (q3; q6 lời Na), `multi_choice` (q4, hai đáp án đúng). Một câu misconception: q6 `mantle_is_lava_sea`.
> Dãy format sc, fbb, tf, mc, sc, tf (`_topic.md`); bài 2 khác dãy này.
> Kiểu hình: q1, q4, q5 toàn giấy cắt; q2 toàn ảnh thật; q3, q6 một hình giấy cắt.

### q1
id: 2d820a1b-b78a-4f97-bece-c47595b815aa
format: single_choice
version: 1
dok: 1
prompt.en: Which layer of Earth is made of molten metal?
prompt.vi: Lớp nào của Trái Đất là kim loại nóng chảy?
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Earth cut open: crust, mantle, outer and inner core
image.alt.vi: Trái Đất cắt một góc: vỏ, lớp manti, nhân ngoài và nhân trong
hint.en: Look for a layer that is metal, not rock, and liquid.
hint.vi: Em tìm lớp là kim loại chứ không phải đá, và ở thể lỏng.
explanation_correct.en: Yes. The outer core is molten metal, around the solid inner core.
explanation_correct.vi: Đúng rồi. Nhân ngoài là kim loại nóng chảy, bao quanh nhân trong rắn.
explanation_wrong.en: The answer is the outer core. It is liquid metal.
explanation_wrong.vi: Đáp án là nhân ngoài. Đó là kim loại lỏng.
> Bốn lựa chọn giấy cắt cùng khung dọc 4:5: cùng Trái Đất cắt góc tư như `read_p2` (vẽ lại cho khung dọc), mỗi hình chỉ một lớp sáng màu, các lớp khác mờ đi. Hình câu hỏi app ẩn.

#### option q1_outer
correct: true
label.en: The outer core
label.vi: Nhân ngoài
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung dọc 4:5: Trái Đất cắt góc tư theo bộ màu chung, chỉ nhân ngoài cam vàng sáng rõ, ba lớp còn lại nhạt như giấy can. Bốn lựa chọn cùng hình gốc, chỉ khác lớp sáng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): Earth outer core highlighted diagram
image.alt.en: Earth cut open, with the outer core lit up
image.alt.vi: Trái Đất cắt một góc, nhân ngoài sáng lên

#### option q1_inner
correct: false
feedback.en: The inner core is metal too, but it is solid.
feedback.vi: Nhân trong cũng là kim loại, nhưng nó ở thể rắn.
label.en: The inner core
label.vi: Nhân trong
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng hình gốc: chỉ nhân trong vàng trắng sáng rõ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): Earth inner core highlighted diagram
image.alt.en: Earth cut open, with the inner core lit up
image.alt.vi: Trái Đất cắt một góc, nhân trong sáng lên

#### option q1_mantle
correct: false
feedback.en: The mantle is rock, and it is almost all solid.
feedback.vi: Lớp manti là đá, và gần như toàn ở thể rắn.
label.en: The mantle
label.vi: Lớp manti
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng hình gốc: chỉ lớp manti đỏ cam đất sáng rõ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): Earth mantle highlighted diagram
image.alt.en: Earth cut open, with the mantle lit up
image.alt.vi: Trái Đất cắt một góc, lớp manti sáng lên

#### option q1_crust
correct: false
feedback.en: The crust is hard rock. It is the coolest layer.
feedback.vi: Vỏ Trái Đất là đá cứng. Đó là lớp nguội nhất.
label.en: The crust
label.vi: Vỏ Trái Đất
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng hình gốc: chỉ lớp vỏ mỏng nâu đất sáng rõ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): Earth crust highlighted diagram
image.alt.en: Earth cut open, with the thin crust lit up
image.alt.vi: Trái Đất cắt một góc, lớp vỏ mỏng sáng lên

### q2
id: 09f6ac52-e384-48f0-a2cb-2d1781568fcb
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `arrange_flowing`.
image.alt.en: Red-orange rock with soft, curving bands
image.alt.vi: Khối đá đỏ cam có vân cong mềm
sentence.en: Mantle rock is solid, but it can slowly {1}, like glacier ice.
sentence.vi: Đá manti ở thể rắn, nhưng nó có thể từ từ {1}, giống băng của sông băng.
answers: q2_flow
hint.en: Remember how glacier ice moves down a valley.
hint.vi: Em nhớ lại băng của sông băng di chuyển xuống thung lũng thế nào.
explanation_correct.en: Yes. Very hot solid rock can flow, just very slowly.
explanation_correct.vi: Đúng rồi. Đá rắn rất nóng có thể chảy, chỉ là rất chậm.
explanation_wrong.en: The word is flow. Mantle rock stays solid but creeps along.
explanation_wrong.vi: Từ cần điền là chảy. Đá manti vẫn rắn nhưng trườn đi chầm chậm.
> Câu Từ mới (SK-047), DOK 2: ô trống là từ core `flow`; bé nối đá manti với ví dụ sông băng (đoạn ba). Câu không chứa gốc từ. Bốn thẻ là động từ, cùng là ảnh thật. Hình câu hỏi là thẻ Chơi (không là lựa chọn câu nào); app ẩn.

#### bank q2_flow
label.en: flow
label.vi: chảy
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A long glacier flowing down a mountain valley
image.alt.vi: Một sông băng dài chảy xuống thung lũng núi

#### bank q2_melt
label.en: melt
label.vi: tan chảy
feedback.en: Mantle rock does not melt into a liquid. It stays almost all solid.
feedback.vi: Đá manti không tan thành chất lỏng. Nó vẫn gần như toàn ở thể rắn.
image.brief: [ảnh] Một viên đá lạnh đang tan trên mặt bàn gỗ nâu, quanh nó là vũng nước nhỏ, chụp cận (Commons CC BY 4.0). Không chữ, không tay. Từ khoá tìm ảnh (EN): melting ice cube puddle close-up
image.alt.en: An ice cube melting into a small puddle
image.alt.vi: Một viên đá lạnh tan thành vũng nước nhỏ

#### bank q2_sink
label.en: sink
label.vi: chìm
feedback.en: Cool rock can sink. But glacier ice does not sink; it creeps along.
feedback.vi: Đá nguội có thể chìm. Nhưng băng sông băng không chìm, nó trườn đi.
image.brief: [ảnh] Sỏi nằm dưới đáy suối nước trong, chụp ngang mặt nước (Flickr CC BY 2.0; không có ảnh hợp lệ chụp viên sỏi đang rơi). Không chữ, không tay. Từ khoá tìm ảnh (EN): pebbles under clear stream water
image.alt.en: Pebbles resting under clear water
image.alt.vi: Những viên sỏi nằm dưới làn nước trong

#### bank q2_crack
label.en: crack
label.vi: nứt
feedback.en: Cracking breaks rock apart. Glacier ice slides along without breaking up.
feedback.vi: Nứt làm đá vỡ ra. Băng sông băng thì trượt đi mà không vỡ vụn.
image.brief: [ảnh] Mặt đất bùn khô nứt nẻ thành nhiều ô, chụp từ trên xuống (Commons CC0 hay NPS). Không chữ, không người. Từ khoá tìm ảnh (EN): cracked dry mud ground
image.alt.en: Dry ground split into many cracks
image.alt.vi: Mặt đất khô nứt thành nhiều ô

### q3
id: c62418b0-cab3-439d-9e6e-88e2cbfdb56e
format: true_false
version: 1
dok: 2
prompt.en: Warm rock in the mantle rises because it is less dense.
prompt.vi: Đá ấm trong lớp manti dâng lên vì nó kém đặc hơn.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Warm rock rising and cool rock sinking in loops
image.alt.vi: Đá ấm dâng lên và đá nguội chìm xuống thành vòng
answer: true
hint.en: Think about what "dense" means: heavy or light for its size.
hint.vi: Em nghĩ xem "đặc" nghĩa là gì: nặng hay nhẹ so với cỡ của nó.
explanation_correct.en: Yes. Warm rock is lighter for its size, so it slowly rises.
explanation_correct.vi: Đúng rồi. Đá ấm nhẹ hơn so với cỡ của nó, nên từ từ dâng lên.
explanation_wrong.en: It is true. Less dense rock is lighter for its size, so it rises.
explanation_wrong.vi: Câu này đúng. Đá kém đặc nhẹ hơn so với cỡ của nó, nên dâng lên.
feedback_false.en: Warm rock really is less dense. That is why it moves upwards.
feedback_false.vi: Đá ấm đúng là kém đặc hơn. Vì vậy nó đi lên trên.
> DOK 2: áp nghĩa từ `dense` vào vòng đối lưu (đoạn bốn), không chép nguyên câu đoạn đọc.

### q4
id: 79850a04-deaa-46f6-861a-225097457571
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these are solid?
prompt.vi: Những thứ nào ở thể rắn?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: Dùng lại hình `arrange_inner`.
image.alt.en: A glowing ball of solid metal
image.alt.vi: Một quả cầu kim loại rắn sáng rực
hint.en: Being hot does not always make something liquid.
hint.vi: Nóng không phải lúc nào cũng làm một vật thành chất lỏng.
explanation_correct.en: Yes. The inner core and most of the mantle are solid, though very hot.
explanation_correct.vi: Đúng rồi. Nhân trong và gần hết lớp manti ở thể rắn, dù rất nóng.
explanation_wrong.en: The inner core and most of the mantle are solid. The others are liquid.
explanation_wrong.vi: Nhân trong và gần hết lớp manti ở thể rắn. Hai thứ còn lại ở thể lỏng.
> DOK 2: áp đoạn hai, ba vào bốn vật; bé phải tách "nóng" khỏi "lỏng". `multi_choice` hai đáp án đúng (`_topic.md`: bài 1 hai, bài 2 ba, bài 4 một; SK-047 giữ `instruction` chung). Bốn lựa chọn giấy cắt **mới**, khung dọc 4:5, cùng nền giấy kem, mỗi hình một miếng vật liệu chụp cận (khác hình q1 để không lặp ảnh trong lượt). Hình câu hỏi là thẻ Chơi; app ẩn.

#### option q4_inner
correct: true
label.en: The inner core
label.vi: Nhân trong
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung dọc 4:5, nền giấy kem: cận cảnh một mảng kim loại vàng trắng rắn, mặt có vân tinh thể góc cạnh, sáng nhẹ. Bốn lựa chọn cùng nền, cùng cỡ vật. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): solid glowing metal close-up illustration
image.alt.en: Close-up of hard, glowing yellow-white metal
image.alt.vi: Cận cảnh kim loại rắn vàng trắng sáng rực

#### option q4_mantle
correct: true
label.en: Most of the mantle
label.vi: Gần hết lớp manti
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng nền: cận cảnh một mảng đá đỏ cam đất rắn, vân cong, mép chắc. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): hot solid rock close-up illustration
image.alt.en: Close-up of hot, solid red-orange rock
image.alt.vi: Cận cảnh đá rắn đỏ cam đang nóng

#### option q4_outer
correct: false
feedback.en: The outer core is molten metal, so it is liquid.
feedback.vi: Nhân ngoài là kim loại nóng chảy, nên nó ở thể lỏng.
label.en: The outer core
label.vi: Nhân ngoài
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng nền: cận cảnh kim loại lỏng cam vàng gợn sóng, có một giọt đang rơi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): liquid metal ripples illustration
image.alt.en: Close-up of rippling orange liquid metal
image.alt.vi: Cận cảnh kim loại lỏng màu cam gợn sóng

#### option q4_lava
correct: false
feedback.en: Lava is melted rock. It stays liquid until it cools down.
feedback.vi: Dung nham là đá nóng chảy. Nó ở thể lỏng tới khi nguội đi.
label.en: Lava from a volcano
label.vi: Dung nham từ núi lửa
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng nền: một dòng dung nham đỏ cam chảy, mép có vỏ đen nguội. Không mũi tên, không chữ, không núi lửa cả ngọn. Từ khoá tìm ảnh (EN): lava flow close-up illustration
image.alt.en: A stream of red-orange lava flowing
image.alt.vi: Một dòng dung nham đỏ cam đang chảy

### q5
id: 3dc8376a-3a31-4694-aba9-101f28e754ed
format: single_choice
version: 1
dok: 3
prompt.en: Imagine Earth's inside cooled down completely. What would happen to the plates?
prompt.vi: Hãy tưởng tượng bên trong Trái Đất nguội hẳn. Các mảng sẽ ra sao?
image.brief: Dùng lại hình `read_p5`.
image.alt.en: Stiff plates resting on slowly flowing rock below
image.alt.vi: Những tấm mảng cứng nằm trên lớp đá chảy chậm bên dưới
hint.en: Think about what makes mantle rock rise and sink.
hint.vi: Em nghĩ xem điều gì làm đá manti dâng lên và chìm xuống.
explanation_correct.en: Yes. Heat drives convection. With no heat, the mantle would stop flowing.
explanation_correct.vi: Đúng rồi. Sức nóng làm nên đối lưu. Không còn nóng, lớp manti sẽ ngừng chảy.
explanation_wrong.en: Heat keeps the mantle moving. Without it, the plates would slowly stop.
explanation_wrong.vi: Sức nóng giữ cho lớp manti chuyển động. Không có nó, các mảng sẽ dần dừng lại.
> DOK 3 "điều gì sẽ xảy ra nếu": bé nối đoạn bốn (sức nóng làm nên đối lưu) với đoạn năm (mảng chuyển động theo manti). Bốn lựa chọn giấy cắt khung dọc 4:5, cùng mặt cắt `read_p5` vẽ lại cho khung dọc, chỉ khác điều xảy ra. Hình câu hỏi app ẩn.
> [CẦN KIỂM] Hành tinh nguội đi thì kiến tạo mảng dừng (ví dụ Sao Hoả nhỏ hơn, nguội nhanh hơn, nay không có mảng chuyển động). Nguồn (chưa mở): NASA Science, "Mars: In Depth"; USGS, "This Dynamic Earth". Không đưa Sao Hoả vào chữ cho trẻ.

#### option q5_stop
correct: true
label.en: They would slowly stop moving
label.vi: Chúng sẽ dần dần ngừng chuyển động
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung dọc 4:5: mặt cắt như `read_p5`, nhưng lớp manti màu xám xanh lạnh, không có dải vòng; hai tấm mảng nằm sát nhau, đứng yên. Bốn lựa chọn cùng mặt cắt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): cold still mantle plates diagram
image.alt.en: Plates sitting still on cold, grey rock
image.alt.vi: Các mảng nằm yên trên lớp đá xám lạnh

#### option q5_faster
correct: false
feedback.en: Without heat, nothing drives the loop. Plates would slow down, not speed up.
feedback.vi: Không có sức nóng thì không gì làm nên vòng đối lưu. Mảng sẽ chậm lại chứ không nhanh lên.
label.en: They would move faster
label.vi: Chúng sẽ chuyển động nhanh hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng mặt cắt: hai tấm mảng có ba bản mờ kéo dài phía sau như đang lao đi, manti đỏ cam. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): plates moving fast illustration
image.alt.en: Plates with long blurry trails behind them
image.alt.vi: Các mảng có vệt mờ dài phía sau

#### option q5_melt
correct: false
feedback.en: Cooling makes rock harder, not melted.
feedback.vi: Nguội đi làm đá cứng hơn, chứ không làm đá chảy ra.
label.en: They would melt away
label.vi: Chúng sẽ chảy tan ra
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng mặt cắt: hai tấm mảng chảy rũ xuống thành giọt cam vào lớp manti. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): plates melting drips illustration
image.alt.en: Plates dripping down into the rock below
image.alt.vi: Các mảng chảy thành giọt xuống lớp đá bên dưới

#### option q5_same
correct: false
feedback.en: Heat drives the mantle's loop. No heat means no loop.
feedback.vi: Sức nóng làm nên vòng chuyển động của lớp manti. Không nóng thì không có vòng.
label.en: Nothing would change
label.vi: Không có gì thay đổi
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng mặt cắt: y hệt `read_p5` (manti đỏ cam có dải vòng mờ, hai mảng có khe hở nhỏ), vẽ lại cho khung dọc. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): plates on flowing mantle diagram
image.alt.en: Plates on warm, flowing rock, just as now
image.alt.vi: Các mảng trên lớp đá ấm đang chảy, như bây giờ

### q6
id: 54ca26c7-9e2e-4190-851f-15388c1c8db5
format: true_false
version: 1
dok: 3
misconception: mantle_is_lava_sea
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Under the crust there is a huge sea of liquid lava.
statement.vi: Bên dưới vỏ Trái Đất là một biển dung nham lỏng khổng lồ.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Earth cut open: crust, mantle, outer and inner core
image.alt.vi: Trái Đất cắt một góc: vỏ, lớp manti, nhân ngoài và nhân trong
hint.en: Think about what the mantle is mostly made of.
hint.vi: Em nghĩ xem lớp manti chủ yếu được làm bằng gì.
explanation_correct.en: The mantle is almost all solid rock. It only flows very slowly.
explanation_correct.vi: Lớp manti gần như toàn là đá rắn. Nó chỉ chảy rất chậm.
explanation_wrong.en: It is false. Below the crust is the mantle, which is mostly solid rock.
explanation_wrong.vi: Câu này sai. Bên dưới vỏ là lớp manti, phần lớn là đá rắn.
feedback_true.en: Lava comes from small pockets of melted rock, not from a whole sea.
feedback_true.vi: Dung nham đến từ những túi đá nóng chảy nhỏ, chứ không từ cả một biển.
> DOK 3: bắt lỗi lời Na (ý sai `mantle_is_lava_sea`). Gợi ý trỏ cách nghĩ, không chép câu đoạn hai. `explanation_correct` đứng một mình (thẻ ôn), mười hai từ.
> [CẦN KIỂM] Mác-ma hình thành ở những vùng nóng chảy cục bộ trong manti trên và vỏ (dưới núi lửa, sống núi), không có lớp lỏng liên tục dưới vỏ. Nguồn (chưa mở): USGS, "How Volcanoes Work" / "Inside the Earth".

## Câu hỏi mở

> Câu "Vì sao…" (DOK 3), nối ý chính hai (đá rắn chảy chậm) với ý chính ba (đối lưu). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: 430ae499-e297-4a9f-af66-52f164907d08
type: open_response
version: 1
dok: 3
prompt.en: Why does rock deep inside Earth keep moving, even though it is solid?
prompt.vi: Vì sao đá sâu bên trong Trái Đất luôn chuyển động, dù nó ở thể rắn?
image.brief: [hình vẽ] Giấy cắt style E (SK-104), hai khung cạnh nhau: khung trái là một sông băng giấy cắt trắng xanh uốn xuống thung lũng; khung phải là lát cắt lớp manti đỏ cam có dải vòng mờ, nhân cam vàng ở đáy. Không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): glacier and mantle convection side by side
image.alt.en: A glacier, and hot rock moving in slow loops
image.alt.vi: Một sông băng, và đá nóng chuyển động thành vòng chậm
hints.1.en: Think about the glacier. Can something solid still move?
hints.1.vi: Em nghĩ tới sông băng. Vật rắn có vẫn chuyển động được không?
hints.2.en: Think about where the heat comes from, and what warm rock does.
hints.2.vi: Em nghĩ xem sức nóng đến từ đâu, và đá ấm thì làm gì.
sample.en: Mantle rock is so hot that it can flow slowly, like glacier ice. Heat from the core warms rock at the bottom. Warm rock rises, cools and sinks again.
sample.vi: Đá manti nóng tới mức có thể chảy chậm, như băng của sông băng. Sức nóng từ nhân làm ấm đá ở dưới đáy. Đá ấm dâng lên, nguội đi rồi lại chìm xuống.
> Câu hỏi mười ba từ; câu mẫu hai mươi chín từ (giới hạn bốn mươi). Hình là hai điều bé đã thấy, không phải lý do.

#### point open_flow
text.en: Hot solid rock flows slowly
text.vi: Đá rắn nóng chảy chậm

#### point open_heat
text.en: Heat comes from the core
text.vi: Sức nóng đến từ nhân

#### point open_loop
text.en: Warm rises, cool sinks
text.vi: Ấm thì lên, nguội thì xuống

## Từ vựng

> Bốn từ core (molten, flow, dense, convection; Scientist bốn tới năm), cả bốn in đậm một lần ở phần Đọc. Không lặp từ core Discoverer (`crust`, `mantle`, `core`, `outer core`, `inner core`, `solid`, `liquid`, `melt`, `plate`).

### molten
id: 159be768-17a7-445f-978b-cb4853adc596
tier: core
term.en: molten
term.vi: nóng chảy
example.en: Lava is molten rock that pours out of a volcano.
example.vi: Dung nham là đá nóng chảy tuôn ra từ núi lửa.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng dòng dung nham đỏ cam của `q4_lava` nhưng vẽ khung ngang 4:3 (dùng lại `q4_lava` dọc 4:5 thì lệch khung quá ngưỡng). Không mũi tên, không chữ.
image.alt.en: A stream of red-orange lava flowing
image.alt.vi: Một dòng dung nham đỏ cam đang chảy

### flow
id: cec3f035-7af6-4a15-a7eb-aceb5f71daa2
tier: core
term.en: flow
term.vi: chảy
example.en: Glacier ice flows slowly down the valley.
example.vi: Băng của sông băng chảy chậm xuống thung lũng.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A long glacier flowing down a mountain valley
image.alt.vi: Một sông băng dài chảy xuống thung lũng núi

### dense
id: 4f50aa3b-86f2-47b1-b955-52c6a2d71525
tier: core
term.en: dense
term.vi: đặc (nặng so với cỡ của nó)
example.en: A pebble is more dense than water, so it sinks.
example.vi: Viên sỏi đặc hơn nước, nên nó chìm.
image.brief: Dùng lại hình `q2_sink`.
image.alt.en: Pebbles resting under clear water
image.alt.vi: Những viên sỏi nằm dưới làn nước trong

### convection
id: 39365d5e-2f93-4dc3-b956-be2bafe94fae
tier: core
term.en: convection
term.vi: đối lưu
example.en: Convection keeps the mantle rock slowly turning.
example.vi: Đối lưu giữ cho đá manti chầm chậm xoay vòng.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Warm rock rising and cool rock sinking in loops
image.alt.vi: Đá ấm dâng lên và đá nguội chìm xuống thành vòng

## Thưởng

### peridot
id: fa1504ed-6786-4c4c-a75b-85c1cd3001d0
set: moving_earth
rarity: common
name.en: Peridot
name.vi: Ngọc pê-ri-đô
tag.en: A green gem from the mantle
tag.vi: Viên ngọc xanh lục từ lớp manti
fact.en: Some peridot gems were carried up from the mantle by volcanoes!
fact.vi: Có những viên pê-ri-đô được núi lửa đưa lên từ lớp manti!
image.brief: [ảnh] Tinh thể pê-ri-đô (ô-li-vin dạng đá quý) xanh lục, hoặc cục ô-li-vin xanh lục nằm trong đá ba-dan đen (ảnh USGS phạm vi công cộng; hoặc Commons CC0, CC BY, **không** CC BY-SA), nền trơn, cắt vuông; không chữ, không thước, không tay. Từ khoá tìm ảnh (EN): peridot olivine crystal ; olivine xenolith basalt USGS
image.alt.en: Bright green peridot crystals
image.alt.vi: Những tinh thể pê-ri-đô xanh lục sáng
> [CẦN KIỂM] Pê-ri-đô là ô-li-vin chất lượng đá quý; ô-li-vin là khoáng vật chính của manti trên; nhiều pê-ri-đô đến từ cục đá manti được mác-ma ba-dan mang lên (ví dụ San Carlos, Arizona). Nguồn (chưa mở): USGS, "Peridot" (Mineral Commodity / Gemstones); Smithsonian, "Peridot". `fact` thẻ không trùng `fact` đoạn hai. Thẻ nối sang bài 6 (khoáng vật) của người B.

## Ghi chú cho hoạ sĩ

- **Ảnh thật:** Grand Canyon (w1), sông băng (`read_p3`), ba ảnh thẻ từ q2 (đá lạnh tan, sỏi dưới nước suối, đất nứt), thẻ thưởng pê-ri-đô. Không người làm chủ thể, không chữ, không logo. `read_p1` (giếng mỏ) là giấy cắt: không có ảnh đường hầm mỏ hợp lệ không có thợ mỏ (designer 03/12).
- **Giấy cắt style E (SK-104):** dùng **bộ màu lớp chung** của chủ đề (`_topic.md` Quy ước hình) cho `read_p2`, `read_p4`, `read_p5`, bốn lựa chọn w2, bốn lựa chọn q1, bốn lựa chọn q5, thẻ Chơi; bài 2, 4 dùng lại bộ màu này. Trái Đất cả quả theo bộ mảnh chung của Discoverer #7 (không châu lục thật).
- **Chuyển động không mũi tên:** đối lưu (`read_p4`, `open`) vẽ bằng dải giấy thuôn đầu có hai bản mờ phía sau; mảng chạy nhanh (`q5_faster`) bằng vệt mờ.
- **Chuỗi cùng cảnh (luật khung 8):** bốn lựa chọn w2 cùng nửa Trái Đất; ba `think` cùng khung tròn, cùng khối đá; năm thẻ Chơi cùng nền kem, vật cùng cỡ; bốn lựa chọn q1 cùng hình gốc, chỉ khác lớp sáng; bốn lựa chọn q4 cùng nền, cận cảnh vật liệu (khác q1); bốn lựa chọn q5 cùng mặt cắt `read_p5` vẽ lại khung dọc.
- **Ảnh thật: sáu** (w1, `read_p3`, `q2_melt`, `q2_sink`, `q2_crack`, thẻ thưởng). **Hình vẽ (giấy cắt): ba mươi** (`read_p1`, `read_p2`, `read_p4`, `read_p5`; ba `think`; năm thẻ Chơi; bốn lựa chọn w2; bốn q1; bốn q4; bốn q5; hình câu hỏi mở; `vocab.molten` khung 4:3).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p2` | đoạn hai, hình câu q1 (ẩn), hình câu q6 (hiện) | 3 |
| `read_p3` | đoạn ba, thẻ từ `q2_flow`, từ `flow` | 3 |
| `read_p4` | đoạn bốn, hình câu q3 (hiện), từ `convection` | 3 |
| `read_p5` | đoạn năm, hình câu q5 (ẩn) | 2 |
| `w2_waves` | lựa chọn w2, hình câu w2 (ẩn) | 2 |
| `arrange_flowing` | thẻ Chơi, hình câu q2 (ẩn) | 2 |
| `arrange_inner` | thẻ Chơi, hình câu q4 (ẩn) | 2 |
| `q2_sink` | thẻ từ q2, từ `dense` | 2 |
| `q4_lava` | lựa chọn q4 (từ `molten` có hình riêng 4:3) | 1 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: w1 Grand Canyon, bốn lựa chọn w2, bốn lựa chọn q1, bốn thẻ q2, `read_p4` (q3), bốn lựa chọn q4, bốn lựa chọn q5, `read_p2` (q6). Không ảnh nào hiện hai lần.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` (w1, ôn `be-mat-trai-dat/ben-trong-trai-dat`), `single_choice` (w2, ôn `da-va-dat/xuong-toi-loi-trai-dat`). Đọc: `read_passage` (năm đoạn, `stop.after: 2`, ba `think`, một `fact` ở đoạn hai, bốn từ in đậm), `word_list` (bốn từ core). Chơi: `arrange_board` `axis` (năm ô, `fixed: arrange_s1`, bốn thẻ bé đặt, `axis.low`/`axis.high`). Không thí nghiệm. Quiz: `single_choice` ×2, `fill_blank_bank` (bốn thẻ), `true_false` ×2 (q6 lời Na), `multi_choice` (hai đúng). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `peridot` (`common`, bộ mới `moving_earth`).
- **Tham chiếu:** `misconception: mantle_is_lava_sea` (q6) → `_topic.md` (thêm 03/12, `id` trống; chạy `ids` cho `_topic.md` trước bài). `recall_from.lesson`: hai bài Discoverer (đã có `id`). Không ảnh mượn bài khác.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 39 · 42 · 43 · 39 · 44 = 207; câu Dừng lại nghĩ mười bốn (hai câu); câu hỏi mở 13; câu mẫu 29; ý dài nhất 5. Câu EN dài nhất mười bốn từ (đoạn ba câu một; đoạn năm câu một).
- **Giọng đọc:** VI không chữ số; nghe thử "manti", "nhân ngoài", "nhân trong", "đối lưu", "xăng-ti-mét", "pê-ri-đô", "ô-li-vin" (chỉ trong ghi chú). EN nghe thử "molten", "convection", "peridot", "glacier".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** mantle, crust, core, molten, dense, convection, glacier, creeps, stiff, satellite, peridot.
