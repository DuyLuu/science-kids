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
> Ranh giới (`_topic.md`): Discoverer *Bề mặt Trái Đất* bài 3 đã dạy tên ba lớp; *Đá và đất* bài 14 đã dạy nhân ngoài lỏng, nhân trong rắn và sóng động đất. SK-136 (08/12): Scientist không tính Discoverer là "đã học" (K14), nên bài này dạy lại `crust`, `mantle`, `core` và dạy `plate` (pm 08/12; K14 = 4, `layer` đã gặp ở Scientist #1), tả nhân ngoài, nhân trong bằng lời thường ("outer part", "middle"), bỏ `molten`, `dense`, `convection`, `glacier` (đối lưu tả bằng nồi canh, "slow loop"). Đào sâu: càng sâu càng nóng, đá manti rắn mà vẫn trườn chậm, vòng nóng lên nguội xuống chở mảng.

## Ý chính
1.en: The deeper you go into Earth, the hotter the rock gets.
1.vi: Càng xuống sâu trong Trái Đất, đá càng nóng.
2.en: Hot solid rock creeps slowly, like a river of ice.
2.vi: Đá rắn nóng bò chậm, như một dòng sông băng.
3.en: Heat from the core makes warm rock rise and cool rock sink.
3.vi: Sức nóng từ nhân làm đá ấm dâng lên, đá nguội chìm xuống.
> Từ cụ thể tới trừu tượng: điều đo được trong mỏ sâu → tính chất lạ của đá manti → vòng chuyển động không thấy được. Câu EN mười một, mười, mười hai từ.
> K1–K16 (SK-136, 08/12): bậc viết lại chữ, làm ở mức dựng lại một phần (đổi Khởi động w2, bank q2, vì K14; giữ khung ảnh, Chơi) (trước trượt 7/16: K1 K3 K5 K8 K13 K14 và K4 nửa đạt; nặng K1 K3 K5 K8 K14) → sau 0/16 (nháp AI, tự chấm; tester chấm lại); K14 = 4 (crust, mantle, core, plate; `layer` đã gặp ở Scientist #1, vẫn có khối từ vựng nhưng không tính; pm 08/12: dạy `plate` ở bài này, bài 2 dựa vào); từ mang khái niệm còn lại là từ thường hoặc đã học ở Scientist #1, #2, dev đối chiếu `terms`: rock, solid, liquid, metal, heat, creep (động từ thường, xin pm thêm vào `non-concept-words-en.txt`), lava (đã học Scientist #2 bài 2, chỉ ở q4 lựa chọn sai và q6 lời Na), gravity (Scientist #1 bài 2, chỉ ở w2); `plate` dạy ở đoạn năm (in đậm, có khối từ vựng), đếm tay là từ mới dù máy bỏ qua. K8: ý EN 11 · 10 · 12 từ, ý một và hai không thuật ngữ, ý ba một thuật ngữ (core) đứng sau "Heat from the"; che "core" vẫn còn "Heat from … makes warm rock rise". K5: câu hỏi trục + câu hỏi dẫn "So what is down there?" (đoạn một); đoạn cuối trả lời trục. K10: mọi câu Khởi động/Quiz chỉ dựa đoạn đọc hoặc `recall_from` (xem dòng `> Soát K10` ở từng câu). K16: đoạn một không số, đoạn ba mốc "móng tay mọc". K15: đoạn hai ba câu sự kiện (vỏ, manti, nhân) và một câu đỡ (củ hành).
> Ghép ý chính với câu đầu đoạn (đếm tay, dev chạy `validate --key-points`): ý một ↔ đoạn một ("The deeper a mine goes, the hotter the rock gets.": deeper, hotter, rock, gets); ý hai ↔ đoạn ba ("A river of ice on a mountain is solid.": river, ice, solid); ý ba ↔ đoạn bốn ("In a heated pot, warm soup rises.": heat, warm, rise). Đoạn hai (lớp) và năm (mảng) không ghép ý chính.

## Khởi động

> Hai câu `true_false`, DOK một. w1 ôn Discoverer *Bề mặt Trái Đất* bài 3 (ta sống trên vỏ Trái Đất; nền cho đoạn hai). w2 ôn Scientist *Hệ Mặt Trời và trọng lực* bài 2 (trọng lực kéo mọi vật về tâm Trái Đất; nền cho đoạn hai, ba: sức nặng đè lên). SK-136 (08/12): w2 cũ (`single_choice`, sóng động đất cho biết nhân; bốn hình lựa chọn) bỏ vì Scientist không tính Discoverer là "đã học": `earthquake`, `drill`, `satellite` thêm thuật ngữ vượt trần K14. Đổi `format` sang `true_false` có lý do này (ticket cho phép khi dựng lại cần). Bé có thể chưa học Discoverer (G5): câu nào cũng có gợi ý đủ để đoán.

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
explanation_correct.en: Yes. Land, sea floor and mountains all sit on the crust, so we live on it.
explanation_correct.vi: Đúng rồi. Đất liền, đáy biển và núi đều nằm trên vỏ Trái Đất, nên ta sống trên đó.
> Soát K10: w1 ôn Discoverer; `crust`, `layer` là hai trong bốn từ mới của bài (dạy ở đoạn hai), K14 đếm một lần. Soát K13: giải thích có "so"; đếm từ: 1 · 14.
explanation_wrong.en: It is true. The crust is the thin rocky layer we live on.
explanation_wrong.vi: Câu này đúng. Vỏ Trái Đất là lớp đá mỏng mà ta sống trên đó.
feedback_false.en: We do live on the crust. The mantle and core are far below.
feedback_false.vi: Ta đúng là sống trên vỏ Trái Đất. Lớp manti và nhân ở rất sâu bên dưới.

### w2
id: 4bd3f93c-d6a0-4e2a-87bf-62f6adff40ac
format: true_false
version: 2
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat
prompt.en: Gravity pushes everything away from Earth's centre.
prompt.vi: Trọng lực đẩy mọi vật ra xa tâm Trái Đất.
image.brief: Dùng lại hình `read_p1` ở bài `he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat`.
image.alt.en: Balls falling towards Earth from four sides
image.alt.vi: Những quả bóng rơi về phía Trái Đất từ bốn phía
answer: false
hint.en: Think about a ball you let go. Does it fly away or fall?
hint.vi: Em nghĩ tới quả bóng em thả tay. Nó bay đi hay rơi xuống?
explanation_correct.en: Gravity pulls things towards the centre, so a ball falls down.
explanation_correct.vi: Trọng lực kéo mọi vật về phía tâm, nên quả bóng rơi xuống.
explanation_wrong.en: It is false. Gravity pulls things towards Earth's centre, so a ball falls.
explanation_wrong.vi: Câu này sai. Trọng lực kéo mọi vật về phía tâm Trái Đất, nên quả bóng rơi.
feedback_true.en: A ball does not fly away. It falls, because gravity pulls it in.
feedback_true.vi: Quả bóng không bay đi. Nó rơi xuống, vì trọng lực kéo nó vào.
> Soát K10: w2 ôn Scientist *Hệ Mặt Trời và trọng lực* bài 2 (đoạn một "falls to Earth's centre"). Đáp án đổi thành Sai (câu mới là ý ngược) để hình quả bóng rơi vào tâm không lộ đáp án. Câu hỏi hỏi điều khác w2 cũ nên tăng `version` 1 → 2. Đếm từ EN: câu hỏi 7; hint 6 · 6; giải thích 11, 4 · 11; feedback 6 · 8.

## Đọc

> Câu hỏi trục: Why is the ground under our feet slowly moving? · Vì sao mặt đất dưới chân ta đang chuyển động chậm?
> SK-136 (08/12): viết lại chữ năm đoạn theo K1–K16; ảnh, Dừng lại nghĩ giữ. Năm đoạn, một trăm bảy mươi tám từ EN (đếm tay: ba mươi bốn, bốn mươi, ba mươi ba, ba mươi hai, ba mươi chín), câu dài nhất mười hai từ. Ký tự EN (bỏ `**`, đếm tay): 172 · 199 · 169 · 166 · 211, dài nhất đoạn năm 211. VI (đếm tay, ước): khoảng 155 · 227 · 160 · 176 · 236, dài nhất đoạn năm khoảng 236 (dưới mức nhắm 245; đoạn 247/256 đã tràn ở lô 2). Máy đếm lại.
> Mạch: mỏ sâu càng xuống càng nóng, vậy dưới đó có gì (đoạn một, câu hỏi dẫn) → bốn thứ ở bốn lớp: củ hành, vỏ, manti, nhân (hai) → đá manti rắn mà vẫn trườn như sông băng (ba, trả lời Dừng lại nghĩ) → nồi canh: ấm nổi, nguội chìm; nhân làm đá manti y vậy (bốn) → lớp ngoài cứng nằm trên đá đang trườn, vỡ thành mảng, nên mặt đất chuyển động (năm, trả lời câu hỏi trục). Nối đoạn bằng "So", "Yet", "Deeper" (câu đầu), và câu hỏi.
> Dừng lại nghĩ sau đoạn hai: đá manti nóng, cứng thì có chuyển động được không; đoạn ba trả lời. Không chấm (D6).
> Từ in đậm: layers (câu hai đoạn hai, không ở câu đầu), crust, mantle, core (đoạn hai) và plates (đoạn năm); K14 tay = crust, mantle, core, plate (4), `layer` đã gặp ở Scientist #1. Bỏ `molten`, `flow`, `dense`, `convection` khỏi bài (SK-136, K14).
> Hình: một ảnh thật (sông băng, đoạn ba), một hình giấy cắt giếng mỏ sâu (không có ảnh mỏ hợp lệ) và ba sơ đồ giấy cắt (Trái Đất bổ đôi, vòng nóng lên nguội xuống, mảng trên manti). Không hình mới.
> [CẦN KIỂM] So sánh mới (SK-136): (1) Trái Đất giống củ hành, nhiều lớp bọc nhau (đúng ở điểm lớp trong lớp, không đúng ở độ dày: vỏ rất mỏng so với manti). (2) Đá manti trườn như sông băng (cả hai là chất rắn biến dạng chậm dưới sức nặng; khác ở chỗ manti trườn nhờ nóng và chậm hơn nhiều). (3) Nồi canh đang đun: canh nóng nổi, canh nguội chìm (đúng ở điểm chất ấm nhẹ hơn nổi lên; khác ở chỗ manti không phải chất lỏng). (4) Móng tay mọc: mảng và đá manti nhích cỡ vài xăng-ti-mét mỗi năm. Nguồn (chưa mở): USGS, "This Dynamic Earth"; USGS, "Inside the Earth".
> Soát K4 (SK-136): sức ép làm nhân trong rắn ("because all the rock above squeezes it" bản trước, nay chỉ còn kết quả "its middle is solid"): không có so sánh an toàn cho sức ép ở tâm Trái Đất; tả bằng kết quả.

### read
id: 08a7a27e-50fc-4519-8350-f5bb14ef1f89
type: read_passage
version: 1
stop.after: 2
stop.question.en: The mantle is hot, hard rock. Can it move at all?
stop.question.vi: Lớp manti là đá nóng và cứng. Liệu nó có chuyển động được không?

#### paragraph read_p1
text.en: The deeper a mine goes, the hotter the rock gets. In the deepest mines, the rock is too hot to touch. Earth keeps getting hotter far below the mines. So what is down there?
text.vi: Mỏ càng sâu, đá càng nóng. Ở những mỏ sâu nhất, đá nóng tới mức không chạm tay vào được. Xa bên dưới các mỏ, Trái Đất vẫn nóng dần lên. Vậy dưới đó có gì?
> Soát K5: "So what is down there?" là câu hỏi dẫn trong đoạn đọc (không tính `stop.question`).
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang 3:2: mặt cắt đất, một giếng mỏ thẳng đứng (tháp tời nhỏ trên mặt cỏ) xuyên qua các lớp đá nằm ngang, ba đường hầm ngang có đèn vàng; màu đá ấm dần từ xám ở trên xuống cam đất ở đáy. Không người, không mũi tên, không chữ. (Đổi từ ảnh sang hình vẽ 03/12: ảnh đường hầm mỏ hợp lệ đều có thợ mỏ làm chủ thể.) Từ khoá tìm ảnh (EN): mine shaft cross-section illustration
image.alt.en: A mine shaft going down through warmer and warmer rock
image.alt.vi: Một giếng mỏ đi xuống qua những lớp đá càng lúc càng ấm
> [CẦN KIỂM] (1) Mỏ sâu nhất thế giới sâu khoảng bốn ki-lô-mét; đá ở đáy nóng khoảng sáu mươi độ C, phải làm mát bằng máy. (2) Trong vỏ Trái Đất, nhiệt độ tăng khoảng hai mươi lăm độ C mỗi ki-lô-mét đi xuống (trung bình). Nguồn (chưa mở): British Geological Survey, "Deep geothermal"; USGS, "Inside the Earth". Chữ cho trẻ không nói số, không nói tên mỏ (G2).

#### paragraph read_p2
text.en: Far below the mines, Earth is like an onion. It is made of **layers**. The thin, hard **crust** sits on the thick **mantle**. At the centre sits a ball of metal, the **core**. Its outside is liquid, but its middle is solid.
text.vi: Rất sâu dưới các mỏ, Trái Đất giống một củ hành. Nó gồm nhiều lớp. Lớp vỏ Trái Đất mỏng và cứng, nằm trên lớp manti dày. Ở chính giữa là một quả cầu kim loại, gọi là nhân. Phần ngoài của nhân ở thể lỏng, nhưng phần giữa ở thể rắn.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang 3:2 (khung đọc): Trái Đất cắt một góc tư, thấy bốn lớp theo bộ màu chung của chủ đề (vỏ mỏng nâu đất nhạt, manti dày đỏ cam đất, nhân ngoài cam vàng sáng, nhân trong vàng trắng có quầng nhẹ); mặt ngoài quả cầu theo bộ mảnh chung của Discoverer #7 (không châu lục thật). Độ dày các lớp gần đúng tỉ lệ (vỏ rất mỏng). Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): Earth interior layers cutaway diagram
image.alt.en: Earth cut open: crust, mantle, outer and inner core
image.alt.vi: Trái Đất cắt một góc: vỏ, lớp manti, nhân ngoài và nhân trong
fact.en: The very centre of Earth is about as hot as the surface of the Sun!
fact.vi: Chính giữa Trái Đất nóng gần bằng bề mặt Mặt Trời!
> [CẦN KIỂM] (1) Lớp manti gần như hoàn toàn rắn; nhân ngoài là sắt, ni-ken lỏng; nhân trong là sắt, ni-ken rắn vì sức ép rất lớn. (2) Tâm Trái Đất khoảng năm nghìn hai trăm độ C; bề mặt Mặt Trời khoảng năm nghìn năm trăm độ C. Nguồn (chưa mở): USGS, "Inside the Earth"; NASA Space Place, "What Is Inside Earth?" (hay tương đương). `fact` không trùng `fact` thẻ thưởng.
> Soát K3: "The thin, hard crust sits on the thick mantle." mô tả (thin, hard, thick) đứng cùng cụm với tên, ngay trước tên; câu một chỉ có củ hành (không in đậm), tên `layers` ở câu hai (vòng 2: hết cảnh báo `rubric_lead_sentence`). Soát K15: đoạn hai ba câu sự kiện (vỏ trên manti; nhân là bóng kim loại; ngoài lỏng, giữa rắn) và một câu đỡ (củ hành).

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
image.alt.vi: Cùng khối đá, cong nhẹ và bò dần

#### think read_think_splash
label.en: Yes, it splashes like water
label.vi: Có, nó bắn tung như nước
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung: một vũng chất lỏng đỏ cam bắn tung thành giọt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): orange liquid splash illustration
image.alt.en: Orange liquid splashing up in drops
image.alt.vi: Chất lỏng đỏ cam bắn tung thành giọt
> Ba hình là kết quả, không chấm; đoạn ba trả lời. Câu hỏi hai câu, chín và năm từ; lựa chọn dài nhất năm từ. Lựa chọn "bắn tung như nước" là ý sai `mantle_is_lava_sea` để đoạn ba bác.

#### paragraph read_p3
text.en: A river of ice on a mountain is solid. Yet it creeps slowly downhill. Mantle rock is mostly solid too. It creeps in the same way. It moves as slowly as fingernails grow.
text.vi: Một dòng sông băng trên núi là chất rắn. Vậy mà nó vẫn bò chậm xuống dốc. Đá manti cũng gần như rắn hết, và cũng bò chậm như vậy. Nó chậm như móng tay em mọc dài.
image.brief: [ảnh] Một sông băng dài uốn theo thung lũng núi, thấy rõ các dải đá vụn sẫm chạy dọc mặt băng như dòng chảy (NPS, ví dụ sông băng ở Alaska, phạm vi công cộng; hoặc ảnh USGS). Không người, không chữ, không thuyền. Từ khoá tìm ảnh (EN): valley glacier flowing Alaska NPS
image.alt.en: A long river of ice flowing down a mountain valley
image.alt.vi: Một dòng sông băng dài chảy xuống thung lũng núi
> [CẦN KIỂM] (1) Băng sông băng là chất rắn nhưng chảy được nhờ biến dạng dẻo dưới sức nặng của chính nó, thường vài chục tới vài trăm mét mỗi năm. (2) Đá manti biến dạng dẻo (creep) ở nhiệt độ cao, chảy vài xăng-ti-mét mỗi năm; móng tay mọc khoảng ba tới bốn xăng-ti-mét mỗi năm (so sánh phổ biến của USGS, NASA). "Creeps in the same way" là cách nói đơn giản cho trẻ (cùng là chất rắn biến dạng chậm; băng nhờ sức nặng, manti nhờ sức nóng); người duyệt chuyên môn xem. Nguồn (chưa mở): USGS, "Glaciers and Icecaps"; USGS, "This Dynamic Earth".
> Soát K1: câu đầu đoạn ba nhắc dòng sông băng (cảnh bé từng thấy ảnh hay nghe), không thuật ngữ mới; chữ "glacier" không dùng trong bài (K14). Soát K5: đoạn ba trả lời câu Dừng lại nghĩ. Soát K16: một mốc, "móng tay mọc"; không con số.

#### paragraph read_p4
text.en: In a heated pot, warm soup rises. Cool soup sinks. Heat from the core does the same to the mantle. Warm rock gets lighter and rises. Cool rock gets heavier and sinks.
text.vi: Trong nồi đang đun, nước canh nóng nổi lên. Nước canh nguội chìm xuống. Sức nóng từ nhân cũng làm vậy với lớp manti. Đá ấm nhẹ đi và dâng lên. Đá nguội nặng lên và chìm xuống.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang 3:2: một lát cắt lớp manti nằm giữa nhân (dải cam vàng sáng ở đáy) và vỏ (dải nâu mỏng ở đỉnh); trong lớp manti, hai vòng bầu dục lớn làm bằng dải giấy thuôn đầu: dải cam sáng đi lên ở giữa khung, dải đỏ nâu sẫm đi xuống ở hai bên, mỗi dải có hai bản mờ dần phía sau để gợi hướng. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): mantle convection cells diagram
image.alt.en: Warm rock rising and cool rock sinking in loops
image.alt.vi: Đá ấm dâng lên và đá nguội chìm xuống thành vòng
> [CẦN KIỂM] Đối lưu manti: sức nóng từ nhân và từ chất phóng xạ trong manti làm đá ở dưới nóng lên, kém đặc, dâng lên; gần bề mặt nguội đi, đặc hơn, chìm xuống. Sơ đồ hai vòng là cách vẽ đơn giản; thực tế phức tạp hơn. "Lighter … heavier" là cách nói cho trẻ của "kém đặc, đặc hơn" (K14: bỏ `dense`, `convection`). Nồi canh đang đun: canh ở đáy nóng lên, nhẹ đi, nổi; canh ở trên nguội, nặng hơn, chìm (so sánh phổ biến cho đối lưu). Nguồn (chưa mở): USGS, "This Dynamic Earth: Understanding plate motions", https://pubs.usgs.gov/gip/dynamic/unanswered.html .
> Soát K1: câu đầu đoạn bốn là cảnh nấu ăn quen. Soát K3: không thuật ngữ mới ở đoạn bốn. Soát K15: ba câu sự kiện (nhân làm y vậy với manti; đá ấm nhẹ dâng lên; đá nguội nặng chìm), hai câu đỡ (nồi canh). Mốc: vòng này chậm, cỡ móng tay mọc (đoạn ba).

#### paragraph read_p5
text.en: The hard outside of Earth rides on this moving rock. It is cracked into giant pieces called **plates**. When the mantle creeps, the plates move too. So heat deep inside Earth slowly moves the ground under your feet.
text.vi: Lớp cứng ngoài cùng của Trái Đất nằm trên lớp đá đang chuyển động này. Nó vỡ thành những mảnh khổng lồ, gọi là mảng. Khi lớp manti bò đi, các mảng cũng chuyển động. Vậy sức nóng sâu bên trong Trái Đất làm mặt đất dưới chân em từ từ chuyển động.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang 3:2, mặt cắt dải dài: trên cùng là hai tấm mảng (lớp vỏ nâu đất trên lớp xanh rêu xám cứng) đặt cạnh nhau, có khe hở nhỏ giữa hai tấm; trên mặt mảng có một ngọn đồi nhỏ và một cái cây; bên dưới là lớp manti đỏ cam đất có vài dải vòng mờ như ở `read_p4`. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): tectonic plates on mantle cross-section
image.alt.en: Stiff plates resting on slowly flowing rock below
image.alt.vi: Những tấm mảng cứng nằm trên lớp đá chảy chậm bên dưới
> [CẦN KIỂM] (1) Mảng (thạch quyển) gồm vỏ và phần trên cứng của manti, dày khoảng một trăm ki-lô-mét; "the hard outside of Earth" là cách nói gọn cho trẻ. (2) Mảng chuyển động do nhiều lực: đối lưu manti, mép mảng chìm kéo mảng đi, đá nâng ở sống núi đẩy ra. "When the mantle creeps, the plates move too" là đơn giản hoá; bài 2, 4 bổ sung (sống núi, mảng chìm). Nguồn (chưa mở): USGS, "This Dynamic Earth: Understanding plate motions". `plate` là từ mới thứ tư của bài (pm 08/12), có khối từ vựng; bài 2 dựa vào, không dạy lại.
> Soát K5: đoạn cuối trả lời câu hỏi trục ("heat deep inside Earth slowly moves the ground under your feet"). Soát K1: câu đầu đoạn năm nối về đá đang trườn (đoạn ba, bốn).

### new_words
id: 89af2e28-de6c-4359-8ed6-b9baed26bd86
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: crust, mantle, core, plate, layer

## Chơi

> Xếp trên trục `arrange_board` / `axis` (khớp `thinking_tool: spectrum`): năm lớp từ nguội tới nóng (ý chính một). Ô một đặt sẵn (vỏ Trái Đất), bé đặt bốn thẻ: phần trên cứng của manti → manti chảy chậm → nhân ngoài → nhân trong. Chế độ `check_all`.
> Thẻ gọi lớp bằng vị trí (SK-136: bỏ "stiff", "slowly flowing", "outer core", "inner core" khỏi nhãn thẻ vì K14): bé xếp theo độ sâu, đoạn một nói càng sâu càng nóng, đoạn hai nói thứ tự vỏ, manti, nhân, phần ngoài rồi phần giữa của nhân. Năm thẻ giấy cắt cùng nền (một kiểu hình, vuông một trên một): mỗi thẻ là một miếng vật liệu của lớp đó, cùng cỡ trên thẻ; ảnh, brief giữ. Không số đo: bậc 1 (`_topic.md` Lộ trình). Nhãn đổi cùng nghĩa nên giữ `version` 1.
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
label.en: The top of the mantle
label.vi: Phần trên của lớp manti
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng nền: một khối đá xanh rêu xám cạnh sắc, có một vết nứt thẳng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): hard dark green rock block
image.alt.en: A hard block of dark greenish rock
image.alt.vi: Một khối đá cứng màu xanh rêu sẫm
feedback.en: This hard rock lies just under the crust.
feedback.vi: Lớp đá cứng này nằm ngay dưới vỏ Trái Đất.

#### card arrange_flowing
label.en: The deep mantle
label.vi: Phần sâu của lớp manti
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng nền: một khối đá đỏ cam đất, vân cong mềm như đang trườn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): hot red rock swirling bands illustration
image.alt.en: Red-orange rock with soft, curving bands
image.alt.vi: Khối đá đỏ cam có vân cong mềm
feedback.en: This rock is so hot that it creeps slowly.
feedback.vi: Đá này nóng tới mức nó bò chầm chậm.

#### card arrange_outer
label.en: The outer part of the core
label.vi: Phần ngoài của nhân
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng nền: một vũng kim loại lỏng cam vàng sáng, mặt gợn sóng tròn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): molten metal surface illustration
image.alt.en: A pool of glowing orange liquid metal
image.alt.vi: Một vũng kim loại lỏng cam sáng rực
feedback.en: The metal here is so hot that it is liquid.
feedback.vi: Kim loại ở đây nóng tới mức ở thể lỏng.

#### card arrange_inner
label.en: The middle of the core
label.vi: Phần giữa của nhân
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
> Kiểu hình: q1, q2 (SK-136: bốn thẻ nay là giấy cắt), q4, q5 toàn giấy cắt; q3, q6 một hình giấy cắt. w1 ảnh thật (Grand Canyon), w2 hình giấy cắt của bài trọng lực.
> Dãy format (SK-136): sc, fbb, tf, mc, sc, tf như cũ; w2 từ `single_choice` sang `true_false`, hai câu Khởi động nay cùng dạng (SK-047 chỉ yêu cầu khác dạng nếu có thể; ghi để pm nhận). Một câu misconception: q6.

### q1
id: 2d820a1b-b78a-4f97-bece-c47595b815aa
format: single_choice
version: 1
dok: 1
prompt.en: Which part of Earth's core is liquid metal?
prompt.vi: Phần nào của nhân Trái Đất là kim loại ở thể lỏng?
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Earth cut open: crust, mantle, outer and inner core
image.alt.vi: Trái Đất cắt một góc: vỏ, lớp manti, nhân ngoài và nhân trong
hint.en: Think about the outside and the middle of the core.
hint.vi: Em nghĩ tới phần ngoài và phần giữa của nhân.
explanation_correct.en: Yes. Only the middle of the core is solid, so the outside is liquid.
explanation_correct.vi: Đúng rồi. Chỉ phần giữa của nhân là rắn, nên phần ngoài ở thể lỏng.
explanation_wrong.en: The answer is the outer part of the core. It is liquid metal.
explanation_wrong.vi: Đáp án là phần ngoài của nhân. Đó là kim loại lỏng.
> Soát K10: dựa trên đoạn hai ("Its outside is liquid, but its middle is solid."). Bỏ chữ `molten` (K14). Đếm từ EN: prompt 8; hint 9; đúng 1 · 12; sai 12 · 4. Hỏi cùng điều, cùng đáp án (nhân ngoài) nên giữ `version`.
> Bốn lựa chọn giấy cắt cùng khung dọc 4:5: cùng Trái Đất cắt góc tư như `read_p2` (vẽ lại cho khung dọc), mỗi hình chỉ một lớp sáng màu, các lớp khác mờ đi. Hình câu hỏi app ẩn.

#### option q1_outer
correct: true
label.en: The outer part of the core
label.vi: Phần ngoài của nhân
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung dọc 4:5: Trái Đất cắt góc tư theo bộ màu chung, chỉ nhân ngoài cam vàng sáng rõ, ba lớp còn lại nhạt như giấy can. Bốn lựa chọn cùng hình gốc, chỉ khác lớp sáng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): Earth outer core highlighted diagram
image.alt.en: Earth cut open, with the outer core lit up
image.alt.vi: Trái Đất cắt một góc, nhân ngoài sáng lên

#### option q1_inner
correct: false
feedback.en: The middle of the core is metal too, but it is solid.
feedback.vi: Phần giữa của nhân cũng là kim loại, nhưng nó ở thể rắn.
label.en: The middle of the core
label.vi: Phần giữa của nhân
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
version: 2
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A long river of ice flowing down a mountain valley
image.alt.vi: Một dòng sông băng dài chảy xuống thung lũng núi
sentence.en: The thick layer under the crust is the {1}.
sentence.vi: Lớp dày nằm ngay dưới vỏ Trái Đất là {1}.
answers: q2_mantle
hint.en: It sits between the thin crust and the ball of metal.
hint.vi: Nó nằm giữa lớp vỏ mỏng và quả cầu kim loại.
explanation_correct.en: Yes. The mantle fills the space between the crust and the core, so it is thick.
explanation_correct.vi: Đúng rồi. Lớp manti lấp đầy khoảng giữa vỏ và nhân, nên nó dày.
explanation_wrong.en: The word is mantle. It fills the space between the crust and the core.
explanation_wrong.vi: Từ cần điền là manti. Nó lấp đầy khoảng giữa vỏ Trái Đất và nhân.
> Câu Từ mới (SK-047), DOK 2 (SK-136: đổi từ `flow` sang `mantle` vì từ core của bài nay là crust, mantle, core, layer; hỏi điều khác nên `version` 1 → 2). Soát K10: dựa trên đoạn hai ("The thin, hard crust sits on the thick mantle"; "At the centre sits a ball of metal, the core"). Một câu "định nghĩa → tên" của lượt (K11: w1, w2 không phải). Bốn thẻ là bốn từ cùng chủ đề; lựa chọn sai là ý bé có thể nghĩ thật (vỏ, nhân, mảng). Hình câu hỏi là `read_p3` (không là lựa chọn câu nào); app ẩn. Đếm từ EN: câu 9; hint 10; đúng 1 · 15; sai 4 · 10.

#### bank q2_mantle
label.en: mantle
label.vi: lớp manti
image.brief: Dùng lại hình `arrange_flowing`.
image.alt.en: Red-orange rock with soft, curving bands
image.alt.vi: Khối đá đỏ cam có vân cong mềm

#### bank q2_crust
label.en: crust
label.vi: vỏ Trái Đất
feedback.en: The crust is the thin, hard outside, not the thick layer.
feedback.vi: Vỏ Trái Đất là lớp ngoài mỏng và cứng, không phải lớp dày.
image.brief: Dùng lại hình `arrange_crust`.
image.alt.en: A slab of rock with grass on top
image.alt.vi: Một tấm đá có cỏ ở trên

#### bank q2_core
label.en: core
label.vi: nhân
feedback.en: The core is a ball of metal at the centre.
feedback.vi: Nhân là quả cầu kim loại ở chính giữa.
image.brief: Dùng lại hình `arrange_inner`.
image.alt.en: A glowing ball of solid metal
image.alt.vi: Một quả cầu kim loại rắn sáng rực

#### bank q2_plate
label.en: plate
label.vi: mảng
feedback.en: A plate is a piece of the hard outside, not a layer.
feedback.vi: Mảng là một mảnh của lớp cứng ngoài cùng, không phải một lớp.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: Stiff plates resting on slowly flowing rock below
image.alt.vi: Những tấm mảng cứng nằm trên lớp đá chảy chậm bên dưới

### q3
id: c62418b0-cab3-439d-9e6e-88e2cbfdb56e
format: true_false
version: 1
dok: 2
prompt.en: Warm rock in the mantle rises because it is lighter than cool rock.
prompt.vi: Đá ấm trong lớp manti dâng lên vì nó nhẹ hơn đá nguội.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Warm rock rising and cool rock sinking in loops
image.alt.vi: Đá ấm dâng lên và đá nguội chìm xuống thành vòng
answer: true
hint.en: Think about warm soup in a heated pot.
hint.vi: Em nghĩ tới nồi canh nóng đang đun.
explanation_correct.en: Yes. Warm rock is lighter, so it rises, like warm soup in a pot.
explanation_correct.vi: Đúng rồi. Đá ấm nhẹ hơn, nên nó dâng lên, như canh nóng trong nồi.
explanation_wrong.en: It is true. Warm rock is lighter than cool rock, so it rises.
explanation_wrong.vi: Câu này đúng. Đá ấm nhẹ hơn đá nguội, nên nó dâng lên.
feedback_false.en: Warm rock really is lighter. That is why it moves upwards.
feedback_false.vi: Đá ấm đúng là nhẹ hơn. Vì vậy nó đi lên trên.
> DOK 2: áp ý "đá ấm nhẹ đi, dâng lên" (đoạn bốn) vào câu đúng sai, không chép nguyên câu đoạn đọc. Soát K10: dựa trên đoạn bốn; bỏ `dense` (K14); hint dùng lại nồi canh của đoạn bốn (K12). Cùng đáp án, cùng ý nên giữ `version`. Đếm từ EN: câu 12; hint 7; đúng 1 · 13; sai 4 · 12; feedback 5 · 6.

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
explanation_correct.en: Yes. The middle of the core and most of the mantle are solid, though very hot.
explanation_correct.vi: Đúng rồi. Phần giữa của nhân và gần hết lớp manti ở thể rắn, dù rất nóng.
explanation_wrong.en: The middle of the core and most of the mantle are solid. The others are liquid.
explanation_wrong.vi: Phần giữa của nhân và gần hết lớp manti ở thể rắn. Hai thứ còn lại ở thể lỏng.
> Soát K10: dựa trên đoạn hai (nhân: ngoài lỏng, giữa rắn) và đoạn ba ("Mantle rock is mostly solid too"). Soát K13: câu nhiều đáp án đúng, giải thích nói đủ hai đáp án. Đếm từ EN: đúng 1 · 15; sai 12 · 5.
> DOK 2: áp đoạn hai, ba vào bốn vật; bé phải tách "nóng" khỏi "lỏng". `multi_choice` hai đáp án đúng (`_topic.md`: bài 1 hai, bài 2 ba, bài 4 một; SK-047 giữ `instruction` chung). Bốn lựa chọn giấy cắt **mới**, khung dọc 4:5, cùng nền giấy kem, mỗi hình một miếng vật liệu chụp cận (khác hình q1 để không lặp ảnh trong lượt). Hình câu hỏi là thẻ Chơi; app ẩn.

#### option q4_inner
correct: true
label.en: The middle of the core
label.vi: Phần giữa của nhân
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
feedback.en: The outside of the core is hot metal, but it is liquid.
feedback.vi: Phần ngoài của nhân là kim loại nóng, nhưng nó ở thể lỏng.
label.en: The outer part of the core
label.vi: Phần ngoài của nhân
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
explanation_correct.en: Yes. Heat keeps the mantle moving, so with no heat the plates would stop too.
explanation_correct.vi: Đúng rồi. Sức nóng giữ cho lớp manti chuyển động, nên không còn nóng thì các mảng cũng dừng.
explanation_wrong.en: Heat keeps the mantle moving. Without it, the plates would slowly stop.
explanation_wrong.vi: Sức nóng giữ cho lớp manti chuyển động. Không có nó, các mảng sẽ dần dừng lại.
> DOK 3 "điều gì sẽ xảy ra nếu": bé nối đoạn bốn (sức nóng làm đá manti nổi, chìm) với đoạn năm (mảng chuyển động theo manti). Soát K10: dựa trên đoạn bốn, năm; bỏ `convection` (K14). Đếm từ EN: câu hỏi 8 · 9; hint 9; đúng 1 · 14; sai 5 · 7. Bốn lựa chọn giấy cắt khung dọc 4:5, cùng mặt cắt `read_p5` vẽ lại cho khung dọc, chỉ khác điều xảy ra. Hình câu hỏi app ẩn.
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
feedback.vi: Không có sức nóng thì không gì làm nên vòng chuyển động. Mảng sẽ chậm lại chứ không nhanh lên.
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
explanation_correct.en: The mantle is mostly solid, so it only creeps, like a river of ice.
explanation_correct.vi: Lớp manti gần như toàn là rắn, nên nó chỉ bò đi, như một dòng sông băng.
explanation_wrong.en: It is false. Below the crust is the mantle, which is mostly solid rock.
explanation_wrong.vi: Câu này sai. Bên dưới vỏ là lớp manti, phần lớn là đá rắn.
feedback_true.en: The mantle is mostly solid, so it is not a sea. It only creeps.
feedback_true.vi: Lớp manti gần như toàn là rắn, nên nó không phải một biển. Nó chỉ bò đi.
> DOK 3: bắt lỗi lời Na (ý sai `mantle_is_lava_sea`). Gợi ý trỏ cách nghĩ, không chép câu đoạn đọc. `explanation_correct` đứng một mình (thẻ ôn), mười bốn từ. Soát K10: dựa trên đoạn ba ("Mantle rock is mostly solid too. It creeps in the same way."); feedback cũ nói "túi đá nóng chảy nhỏ" là kiến thức ngoài đoạn đọc nên bỏ. Soát K13: "so", "like". Đếm từ EN: giải thích đúng 14; sai 3 · 10; feedback 9 · 4. Nghĩa giải thích đúng đổi cách nói nhưng cùng ý, giữ `version`.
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
image.alt.en: Ice flowing, and hot rock moving in slow loops
image.alt.vi: Một dòng sông băng, và đá nóng chuyển động thành vòng chậm
hints.1.en: Think about the river of ice. Can something solid still move?
hints.1.vi: Em nghĩ tới dòng sông băng. Vật rắn có vẫn chuyển động được không?
hints.2.en: Think about where the heat comes from, and what warm rock does.
hints.2.vi: Em nghĩ xem sức nóng đến từ đâu, và đá ấm thì làm gì.
sample.en: Mantle rock is so hot that it can creep slowly, like a river of ice. Heat from the core warms rock at the bottom. Warm rock rises, cools and sinks again.
sample.vi: Đá manti nóng tới mức có thể bò chậm, như một dòng sông băng. Sức nóng từ nhân làm ấm đá ở dưới đáy. Đá ấm dâng lên, nguội đi rồi lại chìm xuống.
> Câu hỏi mười ba từ; câu mẫu hai mươi chín từ (giới hạn bốn mươi). Hình là hai điều bé đã thấy, không phải lý do.

#### point open_flow
text.en: Hot solid rock creeps slowly
text.vi: Đá rắn nóng bò chậm

#### point open_heat
text.en: Heat comes from the core
text.vi: Sức nóng đến từ nhân

#### point open_loop
text.en: Warm rises, cool sinks
text.vi: Ấm thì lên, nguội thì xuống

## Từ vựng

> Năm khối: crust, mantle, core, plate là bốn từ mới (K14), `layer` đã gặp ở Scientist #1 nên không tính. SK-136 (08/12): thay `molten`, `flow`, `dense`, `convection` (id bỏ: 159be768, cec3f035, 4f50aa3b, 39365d5e); pm 08/12 thêm `plate` (id trống, dev chạy `ids`; hình 4:3 vẽ mới vì `read_p5` đã ba chỗ). Các từ khác dùng lại ảnh.

### crust
id: de1a38cc-59e0-47b8-95c6-24acf6b41fe1
tier: core
term.en: crust
term.vi: vỏ Trái Đất
example.en: The crust is the thin, hard outside of Earth.
example.vi: Vỏ Trái Đất là lớp ngoài cùng mỏng và cứng của Trái Đất.
image.brief: Dùng lại hình `arrange_crust`.
image.alt.en: A slab of rock with grass on top
image.alt.vi: Một tấm đá có cỏ ở trên

### mantle
id: 4b9b3d56-17cb-43f4-92bf-63ee956327c7
tier: core
term.en: mantle
term.vi: lớp manti
example.en: The mantle is a thick layer of hot rock.
example.vi: Lớp manti là một lớp dày gồm đá nóng.
image.brief: Dùng lại hình `arrange_flowing`.
image.alt.en: Red-orange rock with soft, curving bands
image.alt.vi: Khối đá đỏ cam có vân cong mềm

### core
id: 9b199b24-bf8e-4f85-88ac-12dce4369638
tier: core
term.en: core
term.vi: nhân Trái Đất
example.en: The core is a ball of metal at the centre of Earth.
example.vi: Nhân là một quả cầu kim loại ở chính giữa Trái Đất.
image.brief: Dùng lại hình `arrange_inner`.
image.alt.en: A glowing ball of solid metal
image.alt.vi: Một quả cầu kim loại rắn sáng rực

### layer
id: cfdf92a4-ac59-439c-9de6-198a3cdc454a
tier: core
term.en: layer
term.vi: lớp
example.en: An onion is made of layers, one inside another.
example.vi: Củ hành gồm nhiều lớp, lớp này nằm trong lớp kia.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A mine shaft going down through warmer and warmer rock
image.alt.vi: Một giếng mỏ đi xuống qua những lớp đá càng lúc càng ấm

### plate
id: 5cb1b924-7510-44f7-b3e9-3643cdf94caa
tier: core
term.en: plate
term.vi: mảng
example.en: A plate is a giant piece of Earth's hard outside.
example.vi: Mảng là một mảnh khổng lồ của lớp cứng ngoài cùng Trái Đất.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung 4:3: hai tấm mảng nâu đất nằm cạnh nhau trên lớp manti đỏ cam, có khe hở nhỏ giữa hai tấm; cùng bộ màu với `read_p5` nhưng vẽ riêng cho khung 4:3 (`read_p5` đã ba chỗ). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): two tectonic plates on mantle diagram
image.alt.en: Two stiff plates resting side by side on hot rock
image.alt.vi: Hai tấm mảng cứng nằm cạnh nhau trên lớp đá nóng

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

- **SK-136 (08/12, nháp AI): chữ đổi, ảnh giữ; không ảnh mới.** Hình dư (designer gỡ sau khi grep `same_as` chéo bài, chéo chủ đề): bốn lựa chọn của w2 cũ (`w2_waves`, `w2_dig`, `w2_drill`, `w2_space`); ba ảnh thật của q2 cũ (`q2_melt` đá lạnh tan, `q2_sink` sỏi dưới nước, `q2_crack` đất nứt; `q2_sink` còn là hình từ `dense`, bài 4 không dựa vào); hình từ `molten` khung 4:3 (chưa vẽ nếu chưa làm). Ảnh dùng lại mới ở chỗ khác: bốn thẻ q2 mới dùng `arrange_flowing`, `arrange_crust`, `arrange_inner`, `read_p5`; từ vựng `crust`, `mantle`, `core`, `layer` dùng `arrange_crust`, `arrange_flowing`, `arrange_inner`, `read_p1`; w2 mới (đúng sai) dùng hình `read_p1` của bài `he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat`. Nhãn thẻ Chơi và lựa chọn q1, q4 đổi chữ ("outer core" → "outer part of the core", "inner core" → "middle of the core"): hình giữ, `alt` EN còn "outer core", "inner core" (designer sửa theo nếu muốn đồng bộ). `read_p3` đổi từ "glacier" sang "river of ice" ở `alt` (brief tìm ảnh giữ từ khoá "glacier").
- **Ảnh thật:** Grand Canyon (w1), sông băng (`read_p3`), ba ảnh thẻ từ q2 (đá lạnh tan, sỏi dưới nước suối, đất nứt), thẻ thưởng pê-ri-đô. Không người làm chủ thể, không chữ, không logo. `read_p1` (giếng mỏ) là giấy cắt: không có ảnh đường hầm mỏ hợp lệ không có thợ mỏ (designer 03/12).
- **Giấy cắt style E (SK-104):** dùng **bộ màu lớp chung** của chủ đề (`_topic.md` Quy ước hình) cho `read_p2`, `read_p4`, `read_p5`, bốn lựa chọn w2, bốn lựa chọn q1, bốn lựa chọn q5, thẻ Chơi; bài 2, 4 dùng lại bộ màu này. Trái Đất cả quả theo bộ mảnh chung của Discoverer #7 (không châu lục thật).
- **Chuyển động không mũi tên:** đối lưu (`read_p4`, `open`) vẽ bằng dải giấy thuôn đầu có hai bản mờ phía sau; mảng chạy nhanh (`q5_faster`) bằng vệt mờ.
- **Chuỗi cùng cảnh (luật khung 8):** bốn lựa chọn w2 cùng nửa Trái Đất; ba `think` cùng khung tròn, cùng khối đá; năm thẻ Chơi cùng nền kem, vật cùng cỡ; bốn lựa chọn q1 cùng hình gốc, chỉ khác lớp sáng; bốn lựa chọn q4 cùng nền, cận cảnh vật liệu (khác q1); bốn lựa chọn q5 cùng mặt cắt `read_p5` vẽ lại khung dọc.
- **Ảnh thật: sáu** (w1, `read_p3`, `q2_melt`, `q2_sink`, `q2_crack`, thẻ thưởng). **Hình vẽ (giấy cắt): ba mươi** (`read_p1`, `read_p2`, `read_p4`, `read_p5`; ba `think`; năm thẻ Chơi; bốn lựa chọn w2; bốn q1; bốn q4; bốn q5; hình câu hỏi mở; `vocab.core`, `vocab.plate` khung 4:3).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p2` | đoạn hai, hình câu q1 (ẩn), hình câu q6 (hiện) | 3 |
| `read_p3` | đoạn ba, hình câu q2 (ẩn) | 2 |
| `read_p4` | đoạn bốn, hình câu q3 (hiện) | 2 |
| `read_p5` | đoạn năm, thẻ `q2_plate`, hình câu q5 (ẩn); từ `plate` vẽ riêng 4:3 | 3 |
| `arrange_flowing` | thẻ Chơi, thẻ `q2_mantle`, từ `mantle` | 3 |
| `arrange_inner` | thẻ Chơi, thẻ `q2_core`, hình câu q4 (ẩn); từ `core` vẽ riêng 4:3 | 3 |
| `q4_lava` | lựa chọn q4 | 1 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: w1 Grand Canyon, bốn lựa chọn w2, bốn lựa chọn q1, bốn thẻ q2, `read_p4` (q3), bốn lựa chọn q4, bốn lựa chọn q5, `read_p2` (q6). Không ảnh nào hiện hai lần.

## Ghi chú cho dev

- **SK-136 (08/12):** w2 đổi `single_choice` → `true_false` (version 2; mất bốn `#### option`), ôn `he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat` (bài đã có `id`). q2 đổi bốn thẻ (`q2_mantle`, `q2_crust`, `q2_core`, `q2_plate`; version 2). `word_list` đổi `term_keys` thành `crust, mantle, core, plate, layer`; năm `### ` từ vựng mới `id:` trống (bốn đã có id sau `ids`, `plate` thêm vòng 2). Block `read_passage` giữ `stop.after: 2`, đổi chữ.
- **Block và format (bản trước SK-136, còn đúng phần lớn):** Khởi động `true_false` (w1, ôn `be-mat-trai-dat/ben-trong-trai-dat`), `single_choice` (w2 cũ, ôn `da-va-dat/xuong-toi-loi-trai-dat`). Đọc: `read_passage` (năm đoạn, `stop.after: 2`, ba `think`, một `fact` ở đoạn hai, bốn từ in đậm), `word_list` (bốn từ core). Chơi: `arrange_board` `axis` (năm ô, `fixed: arrange_s1`, bốn thẻ bé đặt, `axis.low`/`axis.high`). Không thí nghiệm. Quiz: `single_choice` ×2, `fill_blank_bank` (bốn thẻ), `true_false` ×2 (q6 lời Na), `multi_choice` (hai đúng). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `peridot` (`common`, bộ mới `moving_earth`).
- **Tham chiếu:** `misconception: mantle_is_lava_sea` (q6) → `_topic.md` (thêm 03/12, `id` trống; chạy `ids` cho `_topic.md` trước bài). `recall_from.lesson`: hai bài Discoverer (đã có `id`). Không ảnh mượn bài khác.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 39 · 42 · 43 · 39 · 44 = 207; câu Dừng lại nghĩ mười bốn (hai câu); câu hỏi mở 13; câu mẫu 29; ý dài nhất 5. Câu EN dài nhất mười bốn từ (đoạn ba câu một; đoạn năm câu một).
- **Giọng đọc:** VI không chữ số; nghe thử "manti", "nhân ngoài", "nhân trong", "xăng-ti-mét", "pê-ri-đô", "ô-li-vin" (chỉ trong ghi chú). EN nghe thử "mantle", "crust", "peridot".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** mantle, crust, core, plate, creeps, peridot.
- **Vòng 2 (08/12):** thêm khối từ vựng `plate` (id trống; `term_keys` thêm `plate`); đoạn hai tách "It is made of **layers**." thành câu hai.
