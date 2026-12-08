---
id: c3b2ceda-9529-4dff-8def-3ad9c04e870f
topic: trai-dat-chuyen-dong
slug: chu-trinh-da
order: 7
stage: review
est_minutes: 13
sensitive: false
archived: false
ai_draft: true
thinking_tool: feedback_loop
---

## Tiêu đề
en: The rock cycle
vi: Chu trình đá
> Khớp bảng "Danh sách bài" của `_topic.md` và `syllabus.json` theo thứ tự mới (pm 03/12 đổi chỗ bài 6 và 7: bài này thành bài 7, capstone; dev đổi `syllabus.json`).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-104, ngày 03/12/2026 (người soạn bài 5–7). Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can explain how rocks change from one kind to another in the rock cycle.
vi: Em giải thích được đá đổi từ loại này sang loại khác trong chu trình đá như thế nào.
> **Bài capstone** (`tier: 4`, `capstone: true` ở `_topic.md`): câu hỏi mở trả lời lại Câu hỏi lớn "If the ground feels still, why do mountains rise and earthquakes happen?" và bài nối nhiều mạch của chủ đề (R4 SK-081, Scientist nối ít nhất hai mạch): sức nóng bên trong và mảng chuyển động (bài 1, 2; đoạn hai, năm), núi mọc lên và bị bào mòn (bài 3; đoạn hai, ba, câu q5), núi lửa và mác-ma (bài 4; đoạn hai), đứt gãy (bài 5; w3, câu hỏi mở), tinh thể nguội chậm (bài 6; w1, câu q5). Chơi ráp vòng lớn sáu ô, thẻ lấy ý của các bài trước.
> Ranh giới: Discoverer *Đá và đất* bài 4 dạy ba cách đá sinh ra (tên ba nhóm đá là từ đọc thêm ở đó), bài 6 phong hoá và xói mòn (core ở đó). Bài này nhắc ba nhóm trong một đoạn rồi nối thành vòng, thêm điều mới: lắng đọng, biến chất "không nóng chảy", đá đi đường tắt, vì sao vòng không dừng. `erosion`, `weathering` không in đậm, không là từ của bài.
> G1–G5: tên bài là một quá trình tự nhiên, không người, không nước. Ví dụ khắp thế giới: núi đá hoa cương (Yosemite), Grand Canyon, đá sóng ở Arizona (thẻ thưởng). Không thí nghiệm (mô hình chu trình đá phổ biến dùng bút sáp nung chảy hay kẹo: đều cấm; chủ đề đã đủ ba thí nghiệm).

## Ý chính
1.en: Over millions of years, one kind of rock can become another.
1.vi: Qua hàng triệu năm, loại đá này có thể thành loại đá khác.
2.en: Bits of rock settle in layers and press into new rock.
2.vi: Mảnh đá vụn lắng thành lớp rồi bị ép thành đá mới.
3.en: Heat inside Earth and the Sun keep the rock cycle going.
3.vi: Sức nóng trong lòng Trái Đất và Mặt Trời giữ cho chu trình đá không dừng.
> K1–K16 (SK-136, 08/12): bậc dựng lại (rà mẫu B2: 12/16; thêm K14 chưa chấm được; làm lại thứ tự đoạn, bỏ từ `deposition`, đổi câu q2); trước trượt 12/16 (K2 K3 K4 K5 K6 K7 K9 K11 K12 K13 K15 K16) → sau 0/16; K14 = 4 (rock cycle, igneous rock, sedimentary rock, metamorphic rock; `deposition` thành "settle", `quartzite`, `sandstone` bỏ; q2 đổi sang `sedimentary rock`; magma, lava, granite, basalt, mineral, crystal đã gặp ở bài 4, 5, 6); K8: ba ý EN 11 · 9 · 11 từ, không "X is called Y" (ý ba có `rock cycle` làm vế sau, không phải phần chính); K10: mọi câu dựa trên đoạn đọc hoặc `recall_from`; K13: mọi giải thích có "so/because" hoặc so sánh; K16: đoạn một "millions of years" kèm "too slow to watch" (mốc), các đoạn khác không số, `fact` Grand Canyon bỏ số tỉ.
> Từ cụ thể tới trừu tượng: ba loại đá trông khác nhau, một loại thành loại khác → các quá trình làm đá đổi → vì sao vòng không bao giờ dừng, mà đá không đi một đường.
> Vòng 2 (08/12): ý hai tách thành MỘT quá trình (K7/K9; trước là ba quá trình trong một ý): mảnh vụn lắng thành lớp rồi ép thành đá, đúng điều đoạn ba kể; "bào mòn" nằm ở câu đầu đoạn ba, "ép dưới sâu" ở đoạn bốn.
> Ghép với câu đầu đoạn đọc (đếm tay, máy kiểm lại bằng `validate --key-points`; vòng 2 đổi câu đầu đoạn ba, năm): ý một ↔ đoạn một ("Rocks come in different kinds.": rock, kind); ý hai ↔ đoạn ba ("Then rain and ice wear rocks away into bits.": rock, bit; đoạn hai, bốn chỉ chung rock, nên ý hai SÁT ngưỡng, dev đo lại); ý ba ↔ đoạn năm ("So what keeps rocks going round the cycle?": keep, rock, cycle, go; đoạn hai "First, deep inside Earth, hot rock…" chung inside, Earth, rock = 3 nên kém một). Đoạn hai (đá nóng chảy, nguội, đá mác-ma) và đoạn bốn (đá bị vùi) không ghép ý chính.

## Khởi động

> Soát K10 (SK-136): w1 ôn bài 6, w2 ôn bài 3, w3 ôn bài 5 (cả ba `recall_from`); chỉ w3 là câu "tên → định nghĩa"; cùng q2 (câu Từ mới) là hai câu "định nghĩa → tên" của cả lượt (K11 tối đa hai).
> Ba câu, hai dạng (bài capstone ôn rộng như Scientist #1 bài 8, Scientist #2 bài 8): w1 `true_false` ôn bài 6 (tinh thể to vì nguội chậm dưới sâu; nền cho câu q5), w2 `true_false` ôn bài 3 (núi không đứng yên mãi; nền cho đoạn hai, ba), w3 `single_choice` ôn bài 5 (đứt gãy; nền cho câu hỏi mở). DOK một. w1 Đúng, w2 Sai. Giãn cách: bài 6 khoảng một ngày, bài 5 khoảng hai ngày, bài 3 khoảng bốn ngày.

### w1
id: 0376f623-6b06-461b-86d9-9a5240fa046e
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: trai-dat-chuyen-dong/khoang-vat-va-tinh-the
prompt.en: Granite has big crystals because its magma cooled slowly underground.
prompt.vi: Đá hoa cương có tinh thể to vì mác-ma của nó nguội chậm dưới lòng đất.
image.brief: Dùng lại hình `arrange_rock` ở bài `trai-dat-chuyen-dong/khoang-vat-va-tinh-the`.
image.alt.en: A speckled lump of granite
image.alt.vi: Một hòn đá hoa cương lốm đốm
answer: true
hint.en: Think about how much time crystals need to grow.
hint.vi: Em nghĩ xem tinh thể cần bao nhiêu thời gian để lớn.
explanation_correct.en: Yes. Slow cooling deep down gave granite's crystals time to grow.
explanation_correct.vi: Đúng rồi. Nguội chậm dưới sâu cho tinh thể đá hoa cương thời gian lớn lên.
explanation_wrong.en: It is true. Deep, slow cooling lets crystals grow big.
explanation_wrong.vi: Câu này đúng. Nguội chậm dưới sâu giúp tinh thể lớn lên.
feedback_false.en: Big crystals need time. Deep underground, magma cools slowly.
feedback_false.vi: Tinh thể to cần thời gian. Dưới sâu, mác-ma nguội chậm.

### w2
id: ae33955b-221c-4b25-80bf-952daef4bd4b
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: trai-dat-chuyen-dong/nui-moc-len-the-nao
prompt.en: Once a mountain has formed, it never changes.
prompt.vi: Một ngọn núi khi đã hình thành thì không bao giờ thay đổi.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang: hai dãy núi cạnh nhau trên nền trời xanh nhạt, dãy trái cao nhọn có tuyết (núi trẻ), dãy phải thấp tròn phủ rừng (núi già); lớp đá trầm tích theo bộ màu chung (kem, nâu nhạt, gạch, xám đá) lộ ở sườn. Không mũi tên, không chữ, không số. Hình vẽ mới (bài 3 không có cặp núi trẻ, núi già trong một khung). Từ khoá tìm ảnh (EN): young sharp mountains old rounded mountains illustration
image.alt.en: Sharp snowy mountains beside low, rounded ones
image.alt.vi: Dãy núi nhọn phủ tuyết bên dãy núi thấp tròn
answer: false
hint.en: Think about what rain, ice and wind do to old mountains.
hint.vi: Em nghĩ xem mưa, băng và gió làm gì với những ngọn núi già.
explanation_correct.en: Right. Plates push mountains up, and weather slowly wears them down.
explanation_correct.vi: Đúng vậy. Các mảng đẩy núi lên, còn thời tiết từ từ bào mòn núi.
explanation_wrong.en: It is false. Mountains rise, then slowly wear down.
explanation_wrong.vi: Câu này sai. Núi cao lên, rồi từ từ bị bào mòn.
feedback_true.en: Mountains keep changing: they rise, then wear down over millions of years.
feedback_true.vi: Núi luôn đổi thay: núi cao lên, rồi bị bào mòn suốt hàng triệu năm.
> Đáp án Sai: `explanation_correct` đứng một mình (thẻ ôn). Ôn ý sai `mountains_never_change` của bài 3 bằng câu khác (không phải lời Na).

### w3
id: 6f85cba5-5bac-4f1c-92cd-617304546671
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: trai-dat-chuyen-dong/dut-gay-va-dong-dat
prompt.en: What is a fault?
prompt.vi: Đứt gãy là gì?
image.brief: Dùng lại hình `read_p2` ở bài `trai-dat-chuyen-dong/dut-gay-va-dong-dat`.
image.alt.en: A row of trees bending where it crosses a fault
image.alt.vi: Hàng cây cong đi ở chỗ chạy ngang đứt gãy
hint.en: Think about the crack where rocks stick, then slip.
hint.vi: Em nghĩ tới vết nứt nơi đá bị kẹt, rồi trượt đi.
explanation_correct.en: Yes. A fault is a crack where rocks move past each other.
explanation_correct.vi: Đúng rồi. Đứt gãy là vết nứt nơi hai khối đá dịch chuyển dọc theo nhau.
explanation_wrong.en: A fault is a crack in the crust where rocks move.
explanation_wrong.vi: Đứt gãy là vết nứt trên vỏ Trái Đất, nơi đá dịch chuyển.
> Bốn lựa chọn mượn bốn thẻ câu q1 bài 5 (cùng ảnh chụp, khác bài nên không trùng lượt); `w3_fault` là bản cắt dọc riêng của `read_p1` bài 5. Hình câu hỏi app ẩn.

#### option w3_fault
correct: true
label.en: A crack where rocks move
label.vi: Vết nứt nơi đá dịch chuyển
image.brief: [ảnh] Cùng ảnh `read_p1` của bài `trai-dat-chuyen-dong/dut-gay-va-dong-dat` (mẫu đá phiến bùn có lớp lệch qua đứt gãy nhỏ, James St. John, CC BY 2.0), cắt dọc 4:5 thành mục ảnh riêng, giữ credit (ảnh gốc 2:1 đặt vào thẻ lựa chọn 4:5 lệch khung quá ngưỡng). Từ khoá tìm ảnh (EN): mudstone small fault offset layers
image.alt.en: Rock layers broken and shifted along a crack
image.alt.vi: Các lớp đá bị đứt và lệch nhau dọc một vết nứt

#### option w3_cave
correct: false
feedback.en: A hollow space in rock is a cave. Rocks there do not slide.
feedback.vi: Khoảng rỗng trong đá là hang động. Đá ở đó không trượt.
label.en: A hollow space in rock
label.vi: Khoảng rỗng trong đá
image.brief: Dùng lại hình `q1_cave` ở bài `trai-dat-chuyen-dong/dut-gay-va-dong-dat`.
image.alt.en: A wide cave with rocky icicle shapes
image.alt.vi: Hang động rộng có những nhũ đá

#### option w3_crater
correct: false
feedback.en: A bowl made by a space rock is a crater.
feedback.vi: Cái hố do đá từ vũ trụ đâm xuống là hố thiên thạch.
label.en: A bowl made by a space rock
label.vi: Hố do đá từ vũ trụ tạo ra
image.brief: Dùng lại hình `q1_crater` ở bài `trai-dat-chuyen-dong/dut-gay-va-dong-dat`.
image.alt.en: A huge round bowl in a desert
image.alt.vi: Một cái hố tròn khổng lồ giữa sa mạc

#### option w3_valley
correct: false
feedback.en: Low land between hills is a valley, often cut by a river.
feedback.vi: Vùng đất thấp giữa các đồi là thung lũng, thường do sông khoét.
label.en: Low land between hills
label.vi: Vùng đất thấp giữa các đồi
image.brief: Dùng lại hình `q1_valley` ở bài `trai-dat-chuyen-dong/dut-gay-va-dong-dat`.
image.alt.en: A mountain valley with a winding stream below
image.alt.vi: Thung lũng giữa núi có con suối uốn lượn dưới đáy

## Đọc

> Câu hỏi trục: What keeps rocks changing from one kind to another? · Điều gì giữ cho đá cứ đổi từ loại này sang loại khác?
> SK-136 (08/12): dựng lại năm đoạn theo K1–K16 (đổi thứ tự thuật ngữ: mỗi đoạn một tên); ảnh, Dừng lại nghĩ, Chơi giữ. Năm đoạn, một trăm tám mươi chín từ EN (đếm tay: ba mươi lăm, ba mươi mốt, ba mươi chín, bốn mươi mốt, bốn mươi ba), câu dài nhất mười ba từ. Ký tự (bỏ `**`, `{key}`, đếm tay, máy đếm lại): EN khoảng 195 · 171 · 213 · 223 · 230; VI khoảng 190 · 175 · 225 · 225 · 232, đoạn năm VI dài nhất (dưới mức soạn 245).
> Mạch: ba loại đá trông khác nhau, loại này có thể thành loại khác qua hàng triệu năm (câu hỏi dẫn ở đoạn một) → đá nóng chảy thành mác-ma, nguội thành đá mác-ma, được mảng nâng lên thành núi → mưa và băng làm đá vỡ vụn, sông chở mảnh vụn xuống hồ và biển, mảnh vụn lắng thành lớp, sức nặng ép thành đá trầm tích → bị vùi sâu, sức nóng và sức ép biến đổi đá mà không làm nó chảy; sâu hơn thì chảy lại → câu hỏi "Điều gì giữ vòng quay?" ở đầu đoạn năm: sức nóng bên trong và nắng Mặt Trời; đá không đi một đường cố định (đoạn năm trả lời câu hỏi trục). Nối đoạn bằng "First", "Then", "But", "So" (vòng 2) và câu hỏi.
> Dừng lại nghĩ sau đoạn ba: đá trầm tích bị vùi sâu, nóng và bị ép thì sao; đoạn bốn trả lời. Không chấm (D6).
> Từ in đậm: rock cycle (đoạn một), igneous rock (đoạn hai), sedimentary rock (đoạn ba), metamorphic rock (đoạn bốn); mỗi từ một lần, sau lời tả. `deposition` bỏ (K14): đoạn ba nói "the bits settle in layers". `quartzite`, `sandstone` bỏ.
> Hình: hai ảnh thật (núi đá hoa cương; vách nhiều lớp của Grand Canyon) và ba sơ đồ giấy cắt (ba hòn đá ba loại; đá bị vùi dưới núi uốn thành dải; cả vòng trong một mặt cắt cảnh quan).

### read
id: a8852e05-bc00-4a7d-a176-5b09de1dc7f6
type: read_passage
version: 1
stop.after: 3
stop.question.en: Sedimentary rock gets buried deep, where it is hot and squeezed. What happens?
stop.question.vi: Đá trầm tích bị vùi xuống sâu, nơi nóng và bị ép. Chuyện gì xảy ra?

#### paragraph read_p1
text.en: Rocks come in different kinds. Some are speckled, some striped, some wavy. Can one kind turn into another? Yes, but over millions of years, too slow to watch. This slow journey is the **rock cycle**{rock_cycle}.
text.vi: Đá có nhiều loại khác nhau. Có loại lốm đốm, có loại có sọc, có loại gợn sóng. Loại này có thể thành loại khác không? Có, nhưng phải qua hàng triệu năm, chậm tới mức không ai nhìn thấy. Hành trình chậm ấy là chu trình đá.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang nền kem: ba hòn đá cỡ bằng nhau xếp thành một vòng tròn rộng (không đường nối, không mũi tên): hòn lốm đốm hồng, trắng, đen (đá mác-ma, như hoa cương); hòn có sọc ngang theo bộ màu lớp trầm tích chung (kem, nâu nhạt, gạch); hòn có dải uốn lượn xám và trắng (đá biến chất). Không chữ, không số. Từ khoá tìm ảnh (EN): igneous sedimentary metamorphic rock samples illustration
image.alt.en: Three rocks: speckled, striped and wavy-banded
image.alt.vi: Ba hòn đá: lốm đốm, có sọc và có dải uốn lượn
> [CẦN KIỂM] Ba nhóm đá và chu trình đá theo cách dạy phổ biến. Nguồn (chưa mở): USGS, "The rock cycle" (Teacher's guide); British Geological Survey, "The rock cycle". SK-136: đoạn một không còn nêu ba tên nhóm đá (mỗi tên dời về đoạn hai, ba, bốn, sau lời tả); bé chưa học Discoverer vẫn hiểu vì ba hòn đá trong ảnh và ba đoạn sau.
> Soát K1: câu đầu "Rocks come in different kinds." là điều bé đã thấy. K3: `rock cycle` đứng sau lời tả "This slow journey". K5: câu hỏi dẫn "Can one kind turn into another?" (đoạn năm trả lời câu hỏi trục). K16: "millions of years" kèm mốc "too slow to watch" (không ai nhìn thấy). K15: hai sự kiện (loại này thành loại khác; mất hàng triệu năm) và ba câu đỡ.

#### paragraph read_p2
text.en: First, deep inside Earth, hot rock can melt into magma. When magma cools, it becomes new rock. We call it **igneous rock**{igneous_rock}, like granite. Moving plates can push it up into mountains.
text.vi: Trước hết, sâu trong lòng Trái Đất, đá nóng có thể chảy thành mác-ma. Khi mác-ma nguội đi, nó thành đá mới. Ta gọi đó là đá mác-ma, như đá hoa cương. Các mảng chuyển động có thể đẩy đá ấy lên thành núi.
image.brief: [ảnh] Dãy Great Western Divide (Sierra Nevada) nhìn từ Moro Rock, vườn quốc gia Sequoia: những đỉnh núi đá hoa cương xám trắng lởm chởm, có tuyết, nhô trên rừng thông. Ảnh carlfbagge, Flickr CC BY 2.0; không người, không đường, không chữ. **Khác** dáng Half Dome giấy cắt của bài 6 (đây là ảnh thật). Từ khoá tìm ảnh (EN): granite peaks Sierra Nevada NPS
image.alt.en: Grey granite peaks rising above pine forest
image.alt.vi: Những đỉnh núi đá hoa cương xám nhô trên rừng thông
> [CẦN KIỂM] (1) Đá hoa cương của Sierra Nevada hình thành từ mác-ma nguội sâu dưới đất, rồi bị nâng lên và lộ ra khi lớp đá phía trên bị bào mòn. (2) Đá ở manti và vỏ dưới chỉ nóng chảy ở một số nơi (bài 1: manti gần như rắn), nên chữ nói "can melt". Nguồn (chưa mở): NPS, "Yosemite: Geology"; USGS, "Geology of the Sierra Nevada". Nối bài 1 (sức nóng), bài 3 (núi nâng lên), bài 4 (núi lửa), bài 6 (đá hoa cương).
> Soát K1: câu đầu nhắc lại mác-ma (bài 1, 4), không có từ mới. K3: `igneous rock` đứng sau lời tả "melt into magma, then cools". K15: ba sự kiện (đá nóng chảy; mác-ma nguội thành đá mới; mảng đẩy lên thành núi) và một câu đỡ (câu đặt tên kèm ví dụ hoa cương). SK-136: bỏ ý "dưới lòng đất hay ở núi lửa" và "mưa, băng, gió chạm tới đá" (dời sang câu đầu đoạn ba).

#### paragraph read_p3
text.en: Then rain and ice wear rocks away into bits. Rivers carry the bits to lakes and seas. There, the bits settle in layers. Like stacked books, the top layers press the bottom ones into rock. We call this **sedimentary rock**{sedimentary_rock}.
text.vi: Rồi mưa và băng bào mòn đá thành những mảnh vụn. Sông mang mảnh vụn tới hồ và biển. Ở đó, mảnh vụn lắng thành lớp. Như chồng sách xếp cao, các lớp trên ép các lớp dưới thành đá. Ta gọi đó là đá trầm tích.
image.brief: [ảnh] Vách hẻm núi Grand Canyon nhìn từ vành, thấy rõ nhiều lớp đá nằm ngang màu đỏ, cam, kem, xám chồng lên nhau, dòng sông nhỏ xa dưới đáy. Ảnh Flickr của NPS Grand Canyon (CC BY 2.0, không phải phạm vi công cộng; ghi credit); không người, không lan can, không chữ. Từ khoá tìm ảnh (EN): Grand Canyon rock layers NPS
image.alt.en: Canyon walls made of many coloured rock layers
image.alt.vi: Vách hẻm núi gồm nhiều lớp đá nhiều màu
fact.en: The rock layers of the Grand Canyon are all older than the dinosaurs!
fact.vi: Các lớp đá ở hẻm núi Grand Canyon đều cổ hơn cả khủng long!
> [CẦN KIỂM] (1) Lắng đọng: vụn đá do nước, gió, băng mang đi được thả lại khi dòng chảy yếu đi; các lớp bị nén và gắn kết thành đá trầm tích. (2) Đá ở Grand Canyon có tuổi từ khoảng hai trăm bảy mươi triệu năm (trên cùng) tới khoảng một phẩy tám tỉ năm (đá biến chất ở đáy); NPS nói "nearly two billion years of geologic history". SK-136: `fact` đổi sang so với khủng long (K16, bỏ số tỉ); lớp trên cùng (đá vôi Kaibab) khoảng hai trăm bảy mươi triệu năm, cổ hơn khủng long đầu tiên (khoảng hai trăm ba mươi triệu năm trước), nên "all older than the dinosaurs" đúng với mọi lớp lộ ra. Nguồn (chưa mở): NPS, "Grand Canyon: Geology", https://www.nps.gov/grca/learn/nature/grca-geology.htm ; USGS, "Sedimentary rocks". `fact` không trùng `fact` thẻ thưởng.
> [CẦN KIỂM] So sánh mới (SK-136): lớp trên ép lớp dưới giống chồng sách xếp cao đè lên cuốn dưới cùng (chỗ giống: sức nặng chồng lên; chỗ khác thật: sách không hoá thành đá, đá trầm tích còn cần hàng triệu năm và khoáng vật gắn kết; bé không suy ra điều sai ở chỗ "sức nặng ép lớp dưới").
> Soát K1: câu đầu "Rain and ice wear rocks away into bits." nối từ bài 3 (mưa, băng bào mòn núi), không từ mới. K3: `sedimentary rock` đứng sau lời tả. K15: ba sự kiện (sông mang mảnh vụn; mảnh vụn lắng thành lớp; lớp trên ép lớp dưới thành đá) và hai câu đỡ (câu đầu nhắc bài 3, câu đặt tên). SK-136: `deposition` thành "the bits settle in layers" (K14).

#### think read_think_changes
label.en: It changes into new rock
label.vi: Nó đổi thành đá mới
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung tròn: các sọc trầm tích (bộ màu chung) giờ uốn lượn thành dải xám, trắng, gợn sóng chặt, nền dưới ánh đỏ cam ấm. Không mũi tên, không chữ. Ba lựa chọn Dừng lại nghĩ cùng khung tròn. Từ khoá tìm ảnh (EN): folded metamorphic bands illustration
image.alt.en: Stripes squeezed into tight, wavy grey bands
image.alt.vi: Các sọc bị ép thành dải xám uốn lượn chặt
> Hình này là đáp án đúng; vẽ khác thẻ Chơi `arrange_metamorphic` (khung vuông, có núi phía trên) để không trùng ảnh.

#### think read_think_soil
label.en: It turns back into soil
label.vi: Nó lại thành đất
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung tròn: một nhúm đất nâu tơi có rễ cỏ nhỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): crumbly brown soil illustration
image.alt.en: Crumbly brown soil with tiny roots
image.alt.vi: Đất nâu tơi xốp có rễ nhỏ

#### think read_think_same
label.en: It stays exactly the same
label.vi: Nó giữ nguyên như cũ
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung tròn: các sọc trầm tích thẳng, phẳng y như trước. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): flat sedimentary stripes illustration
image.alt.en: Flat, straight stripes, just as before
image.alt.vi: Các sọc phẳng, thẳng, y như trước
> Ba hình là kết quả, không chấm; đoạn bốn trả lời. Câu hỏi hai câu, mười và hai từ; lựa chọn dài nhất năm từ.

#### paragraph read_p4
text.en: But some rock gets buried deep as plates move. There, heat and squeezing change it, but it does not melt. It is like pressing warm clay in your hands. We call this **metamorphic rock**{metamorphic_rock}. Deeper still, rock may melt into magma again.
text.vi: Nhưng một phần đá bị vùi xuống sâu khi các mảng chuyển động. Ở đó, sức nóng và sức ép biến đổi đá, nhưng đá không chảy. Giống như em ấn đất sét ấm trong tay. Ta gọi đó là đá biến chất. Xuống sâu hơn nữa, đá có thể lại chảy thành mác-ma.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang mặt cắt dưới một dãy núi: trên cùng là núi; bên dưới các lớp trầm tích (bộ màu chung) bị ép xuống sâu, càng xuống càng uốn lượn thành dải xám trắng; đáy khung ánh đỏ cam (nóng), góc dưới cùng có một túi mác-ma cam đỏ nhỏ. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): metamorphism under mountain cross section diagram
image.alt.en: Rock layers squeezed into wavy bands deep under a mountain
image.alt.vi: Lớp đá bị ép thành dải uốn lượn sâu dưới núi
> [CẦN KIỂM] (1) Biến chất: đá đổi khoáng vật, cấu trúc dưới nhiệt độ và áp suất cao mà vẫn ở thể rắn. (2) So sánh mới (SK-136): ấn đất sét ấm trong tay làm đất sét đổi dạng mà không chảy (chỗ giống: nóng và ép làm vật rắn đổi dạng; chỗ khác thật: đá biến chất đổi cả khoáng vật bên trong, ở nhiệt độ và áp suất rất cao). Nguồn (chưa mở): British Geological Survey, "Metamorphic rocks"; USGS, "Metamorphic rocks". SK-136: bỏ ví dụ sa thạch thành quắc-dít (tên mới, K14).
> Soát K1: câu đầu nối từ bài 4 (mảng chuyển động, chìm xuống). K3: `metamorphic rock` đứng sau lời tả "heat and squeezing change it, but it does not melt". K4: sức nóng và sức ép bên trong có so sánh đất sét ấm. K15: ba sự kiện (bị vùi; nóng và ép làm đổi mà không chảy; sâu hơn thì chảy lại) và hai câu đỡ (đất sét, câu đặt tên). Dừng lại nghĩ sau đoạn ba: đoạn bốn trả lời.

#### paragraph read_p5
text.en: So what keeps rocks going round the cycle? Heat inside Earth moves the plates. Sunshine drives the rain and wind. Rocks do not follow one fixed path. Igneous rock may be worn away, or melt again. Metamorphic rock may be worn into bits.
text.vi: Vậy điều gì giữ cho đá cứ quay vòng? Sức nóng trong lòng Trái Đất làm các mảng chuyển động. Nắng Mặt Trời tạo ra mưa và gió. Đá không đi theo một đường cố định. Đá mác-ma có thể bị bào mòn, hay nóng chảy lại. Đá biến chất có thể vỡ vụn.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), mẫu `rockCycleScene` khung ngang, một mặt cắt cảnh quan đủ các chặng: bên trái một núi lửa nhỏ có dòng dung nham, giữa là dãy núi xám, một con sông chảy từ núi ra biển ở bên phải; dưới đáy biển các lớp trầm tích (bộ màu chung); dưới núi các lớp uốn lượn; đáy khung ánh đỏ cam với túi mác-ma. Mặt Trời vàng ở góc trên, một đám mây xám có mưa trên núi. Không mũi tên, không đường nối, không chữ, không số. Từ khoá tìm ảnh (EN): rock cycle landscape cross section illustration
image.alt.en: A volcano, mountains, river and sea, with layers below
image.alt.vi: Núi lửa, dãy núi, sông và biển, bên dưới là các lớp đá
> [CẦN KIỂM] (1) Chu trình đá không có thứ tự cố định: đá loại nào cũng có thể bị bào mòn, biến chất hay nóng chảy. (2) Hai nguồn năng lượng: nhiệt bên trong Trái Đất (đẩy mảng, nung chảy đá) và năng lượng Mặt Trời (vòng tuần hoàn nước, gió, phong hoá). Nguồn (chưa mở): USGS, "The rock cycle"; Geological Society (London), "The rock cycle". Câu "sunshine drives the rain and wind" nối Discoverer *Sông hồ và vòng tuần hoàn nước*. Đoạn năm bác ý sai `rock_cycle_one_path` (câu q6).
> Soát vòng 2 (08/12): K5 từ nối đầu đoạn: đoạn hai "First,", đoạn ba "Then", đoạn bốn "But", đoạn năm "So what…?" (cộng câu hỏi dẫn đoạn một). Câu đầu đoạn năm đổi thành "So what keeps rocks going round the cycle?" (bỏ `rock cycle` khỏi câu đầu, hết `rubric_lead_sentence`; vẫn chung keep, rock, cycle, go với ý ba). Trục đổi thành "What keeps rocks changing from one kind to another?" để đoạn năm trả lời trực tiếp. K6: tách "Heat inside Earth moves the plates." và "Sunshine drives the rain and wind." (mỗi câu sáu từ). Dòng cũ: câu đầu là câu hỏi trục "What keeps the rock cycle going?", đi ngay sau bốn đoạn về các chặng; trả lời ở câu hai. K5: đoạn cuối trả lời câu hỏi trục (sức nóng bên trong và nắng Mặt Trời giữ vòng quay; đá không đi một đường). K15: ba sự kiện (hai nguồn năng lượng; đá không đi một đường; hai ví dụ đường rẽ) và hai câu đỡ. SK-136: đưa câu hỏi lên đầu đoạn để khớp ý chính ba (`validate --key-points`); đoạn bốn đã nói đá biến chất có thể vỡ vụn nên bỏ "nâng lên" cho vừa khung. Không số, không từ mới.

### new_words
id: 90a8b4dd-1939-4484-a983-d3d35b0c1c9e
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: rock_cycle, igneous_rock, sedimentary_rock, metamorphic_rock

## Chơi

> **Ráp hình lớn của chủ đề** `arrange_board` / `cycle` (khớp `thinking_tool: feedback_loop`): theo một hòn đá đi trọn chu trình. Sáu ô, ô một đặt sẵn (đá sâu dưới đất nóng chảy thành mác-ma; `cycle` bắt buộc ô mốc), bé đặt năm thẻ: mác-ma nguội thành đá mác-ma (bài 4, 6) → bị đẩy lên cao, đá bị bào mòn thành mảnh vụn (bài 3) → sông thả mảnh vụn thành lớp (bài này) → các lớp bị ép thành đá trầm tích (bài này) → bị vùi sâu, đá đổi thành đá biến chất (bài 1, 3) → về ô đầu (nóng chảy lại). Chế độ `check_all`.
> Bậc 4 (`_topic.md` Lộ trình, capstone; bảng SK-081 Scientist bậc 4 "ráp hình lớn"): năm thẻ bé đặt (`arrange_card_count` bốn tới sáu), thẻ lấy ý của bài 1, 3, 4, 6 và bài này. Chỉ một thứ tự đúng: mỗi nhãn nói rõ "đầu vào" của chặng (mác-ma, đá ở trên cao, mảnh vụn, các lớp, đá bị vùi), nên chặng nào cũng chỉ nối được với chặng trước nó. Gộp "nâng lên" và "bào mòn" vào một thẻ vì đá trầm tích, đá biến chất cũng bị nâng lên (đoạn năm): thẻ "nâng lên" riêng sẽ đặt được ở hai chỗ.
> Sáu thẻ vuông giấy cắt cùng mẫu `rockCycleScene` thu nhỏ (một kiểu hình), mỗi thẻ phóng một góc cảnh. Không trùng câu Quiz: q2 hỏi tên đá trầm tích (từ mô tả quá trình), q4 vì sao có sọc, q5 đá hoa cương trên đỉnh núi, q6 đường tắt (đối lập có chủ ý với vòng một chiều của Chơi), không hỏi lại thứ tự vòng.

### arrange
id: 6ee40477-7909-42f4-84f2-0f3669dbaa64
type: arrange_board
version: 1
layout: cycle
prompt.en: Follow one rock all the way round the rock cycle.
prompt.vi: Em theo một hòn đá đi trọn một vòng chu trình đá nhé.
fixed: arrange_s1
messages.start.en: Deep underground, rock has melted into magma. What happens to it next?
messages.start.vi: Sâu dưới lòng đất, đá đã nóng chảy thành mác-ma. Tiếp theo nó sẽ ra sao?
messages.done.en: Yes! Melted, cooled, worn, settled, pressed, squeezed, and melted again.
messages.done.vi: Đúng rồi! Nóng chảy, nguội đi, bị bào mòn, lắng xuống, bị nén, bị ép, rồi lại nóng chảy.

#### slot arrange_s1
answer: arrange_magma

#### slot arrange_s2
answer: arrange_igneous

#### slot arrange_s3
answer: arrange_worn

#### slot arrange_s4
answer: arrange_deposit

#### slot arrange_s5
answer: arrange_sedimentary

#### slot arrange_s6
answer: arrange_metamorphic

#### card arrange_magma
label.en: Rock melts into magma
label.vi: Đá chảy thành mác-ma
image.brief: [hình vẽ] Giấy cắt style E (SK-104), thẻ vuông mẫu `rockCycleScene` thu nhỏ: phóng vào đáy cảnh, một túi mác-ma cam đỏ phát sáng giữa đá nâu sẫm. Sáu thẻ cùng khung vuông, cùng bộ màu, mỗi thẻ phóng một góc cảnh. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): magma pocket underground illustration
image.alt.en: A glowing pocket of magma deep in dark rock
image.alt.vi: Túi mác-ma phát sáng sâu trong đá sẫm

#### card arrange_sedimentary
label.en: Layers press into rock
label.vi: Các lớp nén thành đá
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng thẻ: phóng vào đáy biển, các lớp trầm tích (bộ màu chung) đã thành đá rắn, phẳng, xếp chồng dày; phía trên là nước biển xanh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): sedimentary rock layers under sea illustration
image.alt.en: Thick, flat rock layers under the sea
image.alt.vi: Những lớp đá phẳng, dày dưới đáy biển
feedback.en: Layers must pile up first. Then their weight presses them into rock.
feedback.vi: Các lớp phải chồng lên nhau trước. Rồi sức nặng mới nén chúng thành đá.

#### card arrange_deposit
label.en: Rivers drop the bits
label.vi: Sông thả mảnh vụn
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng thẻ: phóng vào cửa sông, dòng sông xanh đổ ra biển, cát và sỏi nhỏ lắng thành các lớp mỏng mới trên đáy. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): river mouth sediment deposition layers illustration
image.alt.en: A river dropping sand in thin layers at sea
image.alt.vi: Dòng sông thả cát thành những lớp mỏng ra biển
feedback.en: Rivers can only drop bits that were worn off rock first.
feedback.vi: Sông chỉ thả được những mảnh vụn đã bị bào mòn ra từ đá trước đó.

#### card arrange_metamorphic
label.en: Buried rock changes
label.vi: Vùi sâu, đá biến đổi
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng thẻ: phóng vào dưới chân núi, các lớp trầm tích bị ép uốn lượn thành dải xám trắng, nền ánh đỏ cam ấm. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): metamorphic rock bands deep under mountain illustration
image.alt.en: Layers squeezed into wavy bands, deep and hot
image.alt.vi: Lớp đá bị ép thành dải uốn lượn, ở sâu và nóng
feedback.en: Only rock that has formed can be buried and squeezed. Which rock came just before?
feedback.vi: Chỉ đá đã hình thành mới bị vùi và ép được. Ngay trước đó là loại đá nào?

#### card arrange_igneous
label.en: Magma cools into rock
label.vi: Mác-ma nguội thành đá
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng thẻ: phóng vào núi lửa nhỏ, dòng dung nham phía dưới đã sẫm lại thành đá đen; trong sườn núi lộ một khối đá lốm đốm hồng, trắng, đen (hoa cương). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): cooled lava and granite igneous rock illustration
image.alt.en: Cooled dark lava and speckled granite in a volcano
image.alt.vi: Dung nham nguội sẫm màu và đá hoa cương lốm đốm trong núi lửa
feedback.en: Magma comes first. When it cools, igneous rock forms.
feedback.vi: Mác-ma có trước. Khi mác-ma nguội đi, đá mác-ma hình thành.

#### card arrange_worn
label.en: Lifted rock wears away
label.vi: Đá lộ ra, bị bào mòn
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng thẻ: phóng vào đỉnh núi xám, đám mây có mưa và một vệt băng trắng trong khe; dưới chân vách là đống mảnh đá vụn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mountain weathering rock fragments rain ice illustration
image.alt.en: Rain and ice breaking a mountain top into bits
image.alt.vi: Mưa và băng làm đỉnh núi vỡ thành mảnh vụn
feedback.en: Rock must be made and lifted up before weather can wear it away.
feedback.vi: Đá phải hình thành và được nâng lên thì thời tiết mới bào mòn được.
> Thẻ trong file không theo thứ tự đúng. `feedback` nói điều xảy ra trước, không nói ô số mấy. `prompt` mười từ, `start` mười hai từ (hai câu), `done` mười từ; `feedback` dài nhất mười lăm từ (hai câu, `arrange_metamorphic`).
> [CẦN KIỂM] Một vòng đơn giản hoá: thật ra đá mác-ma có thể bị vùi và biến chất ngay, đá biến chất có thể bị nâng lên và bào mòn (đoạn năm, câu q6). Vòng của Chơi là một đường đi có thật, không phải đường duy nhất; `done` không nói "always".

## Quiz

> Hình tư duy: feedback_loop (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `true_false` (q1; q6 lời Na), `fill_blank_bank` (q2, câu Từ mới), `multi_choice` (q3, năm lựa chọn, **ba** đáp án đúng), `single_choice` bốn lựa chọn (q4, q5). Một câu misconception: q6 `rock_cycle_one_path` (thêm vào `_topic.md`).
> Dãy format tf · fbb · mc · sc · sc · tf, khác bài 6 (sc · fbb · mc · tf · sc · tf). Trùng dãy bài 2 (không liền kề, luật chỉ cấm hai bài liền nhau).
> Câu q5 (DOK 3) là câu capstone: ghép bài 6 (đá hoa cương nguội chậm dưới sâu), bài 3 (núi nâng lên) và bài này (bào mòn) để giải thích một điều nhìn thấy. Không dùng ý "hoá thạch vỏ sò trên đỉnh núi" vì bài 3 câu q4 đã xếp hành trình vỏ sò. Kiểu hình: q1, q6 một hình giấy cắt; q2 toàn ảnh chụp; q3, q4, q5 toàn giấy cắt.

### q1
id: 63bad766-efe7-4024-90eb-0a529d8ac24e
format: true_false
version: 1
dok: 1
prompt.en: Over a very long time, one kind of rock can become another.
prompt.vi: Qua một thời gian rất dài, loại đá này có thể thành loại đá khác.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: Three rocks: speckled, striped and wavy-banded
image.alt.vi: Ba hòn đá: lốm đốm, có sọc và có dải uốn lượn
answer: true
hint.en: Think about how long rain, heat and squeezing have to work.
hint.vi: Em nghĩ xem mưa, sức nóng và sức ép có bao lâu để tác động.
explanation_correct.en: Yes. Tiny changes add up, so over millions of years one kind becomes another.
explanation_correct.vi: Đúng rồi. Những thay đổi nhỏ cộng dồn lại, nên qua hàng triệu năm loại đá này thành loại khác.
explanation_wrong.en: It is true. Rock changes little by little, so it can become a new kind.
explanation_wrong.vi: Câu này đúng. Đá đổi từng chút một, nên nó có thể thành loại đá mới.
feedback_false.en: Rocks melt, wear away and get squeezed, so they keep changing.
feedback_false.vi: Đá nóng chảy, bị bào mòn và bị ép, nên đá cứ đổi thay.

### q2
id: b986f387-ad07-4d3f-b9fe-246b95dd0c9f
format: fill_blank_bank
version: 2
dok: 2
prompt.en: Pick the missing words
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `arrange_deposit`.
image.alt.en: A river dropping sand in thin layers at sea
image.alt.vi: Dòng sông thả cát thành những lớp mỏng ra biển
sentence.en: Settled bits get pressed into rock by the layers above. This is {1}.
sentence.vi: Mảnh vụn đã lắng bị các lớp phía trên ép thành đá. Đó là {1}.
answers: q2_sedimentary
hint.en: Think about the three kinds of rock. Which one is made from bits?
hint.vi: Em nghĩ tới ba loại đá. Loại nào được làm từ các mảnh vụn?
explanation_correct.en: Yes. The bits came from other rock, so this is sedimentary, not igneous.
explanation_correct.vi: Đúng rồi. Mảnh vụn đến từ đá khác, nên đây là đá trầm tích chứ không phải đá mác-ma.
explanation_wrong.en: It is sedimentary rock, because the bits settled in layers. Igneous rock cools from magma.
explanation_wrong.vi: Đó là đá trầm tích, vì mảnh vụn lắng thành lớp. Đá mác-ma thì nguội từ mác-ma.
> Câu Từ mới (SK-047), DOK 2, version 2 (SK-136; đáp án đổi từ `deposition` sang `sedimentary rock`, vì `deposition` bỏ khỏi từ của bài, K14): ô trống là từ core `sedimentary rock`, đặt vào mô tả quá trình (không nhắc tên). Ba thẻ khác: hai tên nhóm đá khác (đoạn hai, bốn) và `magma` (vòng 2 08/12: thay thẻ `erosion`, K14; `magma` đã học ở bài 4, là đá nóng chảy chứ không phải một loại đá). Gợi ý vòng 2 hỏi ba loại đá, không nhắc lại vế đề; giải thích có "so/because". Câu không chứa gốc từ. Soát K10: câu dựa đoạn ba ("the bits settle in layers", "press ... into rock"). Một trong hai câu "định nghĩa → tên" của lượt (cùng w3). Hình câu hỏi app ẩn.

#### bank q2_sedimentary
label.en: sedimentary rock
label.vi: đá trầm tích
image.brief: Dùng lại hình `read_p3` (vách Grand Canyon nhiều lớp).
image.alt.en: Canyon walls made of many coloured rock layers
image.alt.vi: Vách hẻm núi gồm nhiều lớp đá nhiều màu

#### bank q2_igneous
label.en: igneous rock
label.vi: đá mác-ma
feedback.en: Igneous rock forms when magma cools, not when bits settle.
feedback.vi: Đá mác-ma hình thành khi mác-ma nguội, không phải khi mảnh vụn lắng.
image.brief: Dùng lại hình `read_p2` (đỉnh núi đá hoa cương).
image.alt.en: Grey granite peaks rising above pine forest
image.alt.vi: Những đỉnh núi đá hoa cương xám nhô trên rừng thông

#### bank q2_metamorphic
label.en: metamorphic rock
label.vi: đá biến chất
feedback.en: Metamorphic rock is old rock changed by heat and squeezing deep down.
feedback.vi: Đá biến chất là đá cũ bị sức nóng và sức ép dưới sâu biến đổi.
image.brief: [ảnh] Một mẫu đá biến chất có dải xám, trắng uốn lượn (đá gneiss hay đá phiến), chụp cận cảnh trên nền trơn hoặc lộ thiên; không người, không tay, không chữ. Ảnh USGS, NPS hay CC0. Từ khoá tìm ảnh (EN): banded gneiss metamorphic rock USGS
image.alt.en: A grey and white rock with wavy bands
image.alt.vi: Hòn đá xám trắng có dải uốn lượn

#### bank q2_magma
label.en: magma
label.vi: mác-ma
feedback.en: Magma is melted rock, not a kind of rock.
feedback.vi: Mác-ma là đá nóng chảy, không phải một loại đá.
image.brief: Dùng lại hình mác-ma đã có của chủ đề (designer chọn khoá: `vocab.magma` bài 4 hoặc `arrange_magma` của bài này; tránh `arrange_magma` nếu thẻ Chơi hiện cùng lượt). Túi hoặc dòng mác-ma cam đỏ phát sáng giữa đá sẫm; không chữ.
image.alt.en: Glowing magma in dark rock
image.alt.vi: Mác-ma phát sáng trong đá sẫm

### q3
id: 5ad7e149-2211-448f-8759-bfa07fdd69f4
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these can turn one kind of rock into another?
prompt.vi: Những điều nào có thể biến loại đá này thành loại đá khác?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: A volcano, mountains, river and sea, with layers below
image.alt.vi: Núi lửa, dãy núi, sông và biển, bên dưới là các lớp đá
hint.en: Think about the paths in the rock cycle, and how long they take.
hint.vi: Em nghĩ tới các con đường trong chu trình đá, và chúng mất bao lâu.
explanation_correct.en: Yes. Melting, squeezing and settling all change old rock, so they make new kinds.
explanation_correct.vi: Đúng rồi. Nóng chảy, bị ép và lắng thành lớp đều làm đá cũ đổi thay, nên tạo ra loại đá mới.
explanation_wrong.en: Melting, squeezing and settling make new kinds. Polishing only shines rock, so nothing new.
explanation_wrong.vi: Nóng chảy, bị ép và lắng thành lớp tạo ra loại đá mới. Đánh bóng chỉ làm đá sáng lên, nên không có gì mới.
> DOK 2: gom ý đoạn hai, ba, bốn. `multi_choice` năm lựa chọn, **ba** đáp án đúng (`_topic.md`). Hai lựa chọn sai là điều làm đá đổi bề ngoài mà không đổi loại (đánh bóng) hay quá ngắn (một buổi mưa). Năm lựa chọn giấy cắt khung tròn nền kem. Hình câu hỏi app ẩn.

#### option q3_melt
correct: true
label.en: Melting, then cooling again
label.vi: Nóng chảy, rồi nguội lại
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung tròn nền kem: một giọt mác-ma cam đỏ ở trên, bên dưới là một hòn đá lốm đốm hồng, trắng, đen (vẽ hai vật cạnh nhau, không mũi tên). Năm lựa chọn cùng khung tròn. Không chữ. Từ khoá tìm ảnh (EN): magma and igneous rock illustration
image.alt.en: Glowing magma beside a speckled rock
image.alt.vi: Mác-ma phát sáng bên một hòn đá lốm đốm

#### option q3_squeeze
correct: true
label.en: Heat and squeezing deep down
label.vi: Sức nóng và sức ép dưới sâu
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung tròn: một khối đá có sọc bị hai tấm đá xám kẹp hai bên, sọc uốn lượn, nền ánh đỏ cam. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): rock squeezed and heated illustration
image.alt.en: A striped rock squeezed until its stripes bend
image.alt.vi: Hòn đá có sọc bị ép tới mức sọc cong đi

#### option q3_layers
correct: true
label.en: Breaking into bits that settle in layers
label.vi: Vỡ thành mảnh vụn rồi lắng thành lớp
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung tròn: những mảnh đá vụn nhỏ ở trên, bên dưới là các lớp mỏng xếp chồng theo bộ màu trầm tích chung. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): rock fragments settling into layers illustration
image.alt.en: Rock bits above, thin layers piled below
image.alt.vi: Mảnh đá vụn ở trên, các lớp mỏng chồng ở dưới

#### option q3_polish
correct: false
feedback.en: Polishing makes rock shiny, but it is still the same kind of rock.
feedback.vi: Đánh bóng làm đá sáng lên, nhưng đá vẫn là loại đá cũ.
label.en: Polishing it until it shines
label.vi: Đánh bóng tới khi đá sáng loáng
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung tròn: một hòn đá xám nhẵn bóng có một vệt sáng phản chiếu. Không mũi tên, không tay, không chữ. Từ khoá tìm ảnh (EN): polished shiny stone illustration
image.alt.en: A smooth, shiny polished stone
image.alt.vi: Hòn đá nhẵn bóng sáng loáng

#### option q3_rain
correct: false
feedback.en: One rainy afternoon is far too short. Rock changes over millions of years.
feedback.vi: Một buổi chiều mưa là quá ngắn. Đá đổi thay qua hàng triệu năm.
label.en: One rainy afternoon
label.vi: Một buổi chiều mưa
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung tròn: một hòn đá xám nằm dưới mưa rơi từ đám mây xám nhỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): rock in the rain illustration
image.alt.en: A grey rock under a small rain cloud
image.alt.vi: Hòn đá xám dưới một đám mây mưa nhỏ

### q4
id: 81f144e1-2245-4a71-828e-a51881c98ef9
format: single_choice
version: 1
dok: 2
prompt.en: Why does sedimentary rock often have stripes?
prompt.vi: Vì sao đá trầm tích thường có sọc?
image.brief: Dùng lại hình `read_p3`.
image.alt.en: Canyon walls made of many coloured rock layers
image.alt.vi: Vách hẻm núi gồm nhiều lớp đá nhiều màu
hint.en: Think about how the bits arrived, one load after another.
hint.vi: Em nghĩ xem mảnh vụn đã tới thế nào, đợt này rồi đợt khác.
explanation_correct.en: Yes. Bits settled in layers, so each stripe is one layer.
explanation_correct.vi: Đúng rồi. Mảnh vụn lắng thành lớp, nên mỗi sọc là một lớp.
explanation_wrong.en: Stripes show layers, because bits settled one load after another.
explanation_wrong.vi: Sọc là các lớp, vì mảnh vụn lắng từng đợt một.
> DOK 2: giải thích một điều nhìn thấy bằng đoạn ba. Ba lựa chọn sai: nhầm với dung nham (đá mác-ma), tinh thể (bài 6), sọc do người vẽ. Bốn lựa chọn giấy cắt khung tròn nền kem. Hình câu hỏi app ẩn.

#### option q4_layers
correct: true
label.en: Layers settled one on top of another
label.vi: Các lớp lắng chồng lên nhau
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung tròn nền xanh nước: các lớp mỏng theo bộ màu trầm tích chung lắng chồng dưới đáy, lớp trên cùng còn đang rơi lấm tấm. Bốn lựa chọn cùng khung tròn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): sediment layers settling underwater illustration
image.alt.en: Thin layers settling one on another underwater
image.alt.vi: Những lớp mỏng lắng chồng lên nhau dưới nước

#### option q4_lava
correct: false
feedback.en: Lava makes igneous rock. Stripes in sedimentary rock are layers.
feedback.vi: Dung nham tạo ra đá mác-ma. Sọc trong đá trầm tích là các lớp.
label.en: Lava flowed out in stripes
label.vi: Dung nham chảy ra thành sọc
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung tròn: vài dòng dung nham cam đỏ chảy song song trên sườn đá sẫm. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): lava streams illustration
image.alt.en: Streams of lava running side by side
image.alt.vi: Những dòng dung nham chảy song song

#### option q4_crystals
correct: false
feedback.en: Crystals grow in melted rock or water. They do not make layers like these.
feedback.vi: Tinh thể lớn lên trong đá nóng chảy hay trong nước. Chúng không tạo lớp như thế này.
label.en: Crystals grew in rows
label.vi: Tinh thể mọc thành hàng
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung tròn: ba hàng tinh thể nhọn trong suốt xếp thẳng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): rows of crystals illustration
image.alt.en: Three neat rows of pointed crystals
image.alt.vi: Ba hàng tinh thể nhọn xếp thẳng

#### option q4_plants
correct: false
feedback.en: Plants do not draw stripes in rock. The stripes are layers of sand and mud.
feedback.vi: Cây không vẽ sọc lên đá. Sọc là những lớp cát và bùn.
label.en: Plants grew on it in lines
label.vi: Cây mọc trên đá thành hàng
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung tròn: một tảng đá xám có rêu xanh mọc thành ba vệt ngang. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): moss lines on rock illustration
image.alt.en: Green moss growing in lines on a rock
image.alt.vi: Rêu xanh mọc thành vệt trên đá

### q5
id: 121e2693-db27-4875-b84d-3f8a1ad46c38
format: single_choice
version: 1
dok: 3
prompt.en: Granite forms deep underground. So why can we see it on mountain tops?
prompt.vi: Đá hoa cương hình thành sâu dưới lòng đất. Vậy vì sao ta thấy nó trên đỉnh núi?
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Grey granite peaks rising above pine forest
image.alt.vi: Những đỉnh núi đá hoa cương xám nhô trên rừng thông
hint.en: Think about big crystals, rising mountains and weather, together.
hint.vi: Em nghĩ cùng lúc tới tinh thể to, núi được nâng lên và thời tiết.
explanation_correct.en: Yes. Plates lifted the granite, so weather could wear away the rock above it.
explanation_correct.vi: Đúng rồi. Các mảng nâng đá hoa cương lên, nên thời tiết mới bào mòn được lớp đá phía trên nó.
explanation_wrong.en: Plates lifted it up. Then weather wore away the rock that covered it.
explanation_wrong.vi: Các mảng nâng nó lên. Rồi thời tiết bào mòn lớp đá từng phủ lên nó.
> DOK 3, câu capstone "chọn lý do đúng nhất": ghép bài 6 (tinh thể to là nguội chậm dưới sâu, nên `q5_lava` sai), bài 3 (núi được nâng lên) và bài này (bào mòn, đoạn ba) để giải thích ảnh thật ở đoạn hai. Bốn lựa chọn giấy cắt khung dọc 4:5 cùng mặt cắt một ngọn núi có khối hoa cương lốm đốm. Hình câu hỏi app ẩn.
> [CẦN KIỂM] Đá hoa cương lộ ra trên núi nhờ nâng lên và bào mòn lớp phủ (ví dụ Sierra Nevada, Yosemite). Nguồn như đoạn hai.

#### option q5_lifted
correct: true
label.en: Lifted by plates, then uncovered by weather
label.vi: Được mảng nâng lên, rồi thời tiết làm lộ ra
image.brief: [hình vẽ] Giấy cắt style E (SK-104), mẫu `graniteMountain` khung dọc 4:5: mặt cắt một ngọn núi, khối đá hoa cương lốm đốm hồng, trắng, đen làm phần đỉnh, lộ ra trời; trên đỉnh có bản mờ rất nhạt của lớp đá trầm tích đã mất (bộ màu chung, mờ như bóng), dưới chân núi là đống mảnh vụn. Bốn lựa chọn cùng khung, cùng ngọn núi. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): granite uplift exhumation erosion diagram
image.alt.en: Granite at a peak, its old cover worn away
image.alt.vi: Đá hoa cương ở đỉnh núi, lớp phủ cũ đã mòn mất

#### option q5_lava
correct: false
feedback.en: Lava on a peak cools fast and makes tiny crystals. Granite's are big.
feedback.vi: Dung nham trên đỉnh nguội nhanh, tạo tinh thể nhỏ xíu. Tinh thể hoa cương thì to.
label.en: It cooled from lava on the peak
label.vi: Nó nguội từ dung nham trên đỉnh núi
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng ngọn núi: một dòng dung nham cam đỏ chảy trên đỉnh, chỗ nguội sẫm màu. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): lava on mountain peak illustration
image.alt.en: Lava cooling on top of the mountain
image.alt.vi: Dung nham nguội trên đỉnh núi

#### option q5_river
correct: false
feedback.en: Rivers flow downhill. They carry bits down, never up a mountain.
feedback.vi: Sông chảy xuống dốc. Sông mang mảnh vụn xuống, không bao giờ mang lên núi.
label.en: Rivers carried it up there
label.vi: Sông đã mang nó lên đó
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng ngọn núi: một dòng sông xanh chảy từ đỉnh xuống sườn, mang theo vài viên đá lốm đốm. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): river on mountain slope carrying stones illustration
image.alt.en: A river running down the mountain with pebbles
image.alt.vi: Dòng sông chảy xuống núi mang theo sỏi

#### option q5_grew
correct: false
feedback.en: Granite does not grow upward. It formed below, then came up with the mountain.
feedback.vi: Đá hoa cương không tự mọc cao lên. Nó hình thành dưới sâu, rồi lên cao cùng ngọn núi.
label.en: It grew upwards like a crystal
label.vi: Nó mọc cao lên như tinh thể
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng ngọn núi: trên đỉnh mọc một cụm tinh thể nhọn khổng lồ chĩa lên trời. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): giant crystals on mountain illustration
image.alt.en: Giant crystals sticking up from the peak
image.alt.vi: Những tinh thể khổng lồ chĩa lên từ đỉnh núi

### q6
id: df1ba5fc-4f8c-40c4-861a-a9804ea34bfb
format: true_false
version: 1
dok: 3
misconception: rock_cycle_one_path
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Every rock goes round the cycle in the same order.
statement.vi: Hòn đá nào cũng đi quanh chu trình theo đúng một thứ tự.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `arrange_worn`.
image.alt.en: Rain and ice breaking a mountain top into bits
image.alt.vi: Mưa và băng làm đỉnh núi vỡ thành mảnh vụn
hint.en: Think about what rain does to a mountain, and what heat does deep down.
hint.vi: Em nghĩ xem mưa làm gì với một ngọn núi, và sức nóng làm gì ở sâu dưới đất.
explanation_correct.en: Right. Any rock can be worn away, squeezed or melted, so rocks can skip steps.
explanation_correct.vi: Đúng vậy. Đá nào cũng có thể bị bào mòn, bị ép hay nóng chảy, nên đá có thể bỏ qua bước.
explanation_wrong.en: Not always. Heat and rain can change any rock, so it can skip steps.
explanation_wrong.vi: Không phải lúc nào cũng vậy. Sức nóng và mưa có thể làm đổi bất kỳ loại đá nào, nên nó có thể bỏ qua bước.
feedback_true.en: The game showed one path. Real rocks can take many different paths.
feedback_true.vi: Trò chơi chỉ cho thấy một con đường. Đá thật có thể đi nhiều đường khác nhau.
> DOK 3: bắt lỗi lời Na (ý sai `rock_cycle_one_path`; Chơi vừa ráp một vòng một chiều nên ý này dễ sinh ra ngay trong bài). Vòng 2 (08/12): gợi ý trỏ cảnh quen (mưa với núi, sức nóng dưới sâu), không nêu loại đá hay hai đường tắt (SK-047); lời Na bỏ câu "It can't skip a step" (chữ tuyệt đối báo trước đáp án, K11); giải thích có "so". `explanation_correct` đứng một mình (thẻ ôn), mười một từ. Hình câu hỏi là cảnh đá bị bào mòn ở đỉnh núi (không lộ đáp án).

## Câu hỏi mở

> **Trả lời lại Câu hỏi lớn của chủ đề** ("If the ground feels still, why do mountains rise and earthquakes happen?", `_topic.md`), DOK 3, câu capstone: bé nối bài 1 (sức nóng bên trong), bài 2 (mảng trôi chậm), bài 3 (mảng xô nhau, núi mọc) và bài 5 (đứt gãy kẹt rồi trượt). Viết lại thành hai câu ngắn để vừa mười lăm từ. Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: 174ef5c8-c921-42d7-9ba4-44eb9650aa8e
type: open_response
version: 1
dok: 3
prompt.en: The ground feels still. So why do mountains rise and earthquakes happen?
prompt.vi: Mặt đất có vẻ đứng yên. Vậy vì sao núi mọc lên và có động đất?
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang hai nửa trên nền kem: nửa trái là dãy núi nhọn có các lớp trầm tích uốn nếp lộ ở sườn (bộ màu chung); nửa phải là mẫu `faultBlock` của bài 5, hàng cây lệch nhau ở đứt gãy; dưới đáy cả khung là một dải đỏ cam ấm (sức nóng bên trong). Không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): folded mountains and fault offset with hot interior illustration
image.alt.en: Folded mountains and a shifted fault, warm glow below
image.alt.vi: Dãy núi uốn nếp và một đứt gãy lệch, bên dưới ánh nóng
hints.1.en: Think about what lies deep below the ground.
hints.1.vi: Em nghĩ xem điều gì nằm sâu bên dưới mặt đất.
hints.2.en: Think about two plates pushing together, and a stuck fault.
hints.2.vi: Em nghĩ tới hai mảng xô vào nhau, và một đứt gãy đang kẹt.
sample.en: Heat inside Earth keeps the plates moving very slowly. Where plates push together, rock folds up into mountains. Where rocks stick, then slip at a fault, the ground shakes.
sample.vi: Sức nóng trong lòng Trái Đất làm các mảng chuyển động rất chậm. Ở nơi các mảng xô vào nhau, đá uốn nếp nhô lên thành núi. Ở nơi đá bị kẹt rồi trượt ở đứt gãy, mặt đất rung lắc.
> Câu hỏi mười hai từ (hai câu, bốn và tám); câu mẫu ba mươi mốt từ (giới hạn bốn mươi). Hình là hai hiện tượng cần giải thích, không phải câu trả lời.

#### point open_heat
text.en: Inner heat moves the plates
text.vi: Sức nóng bên trong đẩy mảng

#### point open_mountains
text.en: Pushing plates fold mountains up
text.vi: Mảng xô nhau, núi nhô lên

#### point open_quakes
text.en: Stuck faults slip: earthquakes
text.vi: Đứt gãy kẹt rồi trượt: động đất

## Từ vựng

> Bốn từ core (rock cycle, igneous rock, sedimentary rock, metamorphic rock; Scientist ≤ 4, K14). SK-136: bỏ `deposition` (đoạn ba nói "the bits settle in layers"). Cả bốn in đậm một lần ở phần Đọc: `**rock cycle**{rock_cycle}` (đoạn một), `**igneous rock**{igneous_rock}` (đoạn hai), `**sedimentary rock**{sedimentary_rock}` (đoạn ba), `**metamorphic rock**{metamorphic_rock}` (đoạn bốn). Ba tên nhóm đá là từ đọc thêm (`extra`) ở Discoverer *Đá và đất* bài 4; ở đây nâng core có chủ ý (`_topic.md` Ranh giới: tên ba nhóm đá là của bài 7). `erosion`, `weathering` là core Discoverer, không lặp.

### rock_cycle
id: f675b5d4-2dce-44ef-a82d-4e30f31dc55f
tier: core
term.en: rock cycle
term.vi: chu trình đá
example.en: In the rock cycle, old rock slowly becomes new rock.
example.vi: Trong chu trình đá, đá cũ từ từ thành đá mới.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: A volcano, mountains, river and sea, with layers below
image.alt.vi: Núi lửa, dãy núi, sông và biển, bên dưới là các lớp đá

### igneous_rock
id: e7752f5b-d429-49e1-ba34-38352ebb30a3
tier: core
term.en: igneous rock
term.vi: đá mác-ma
example.en: Granite and basalt are igneous rocks.
example.vi: Đá hoa cương và đá ba-dan là đá mác-ma.
image.brief: Dùng lại hình `arrange_igneous`.
image.alt.en: Cooled dark lava and speckled granite in a volcano
image.alt.vi: Dung nham nguội sẫm màu và đá hoa cương lốm đốm trong núi lửa

### sedimentary_rock
id: 4b255ecd-ca2c-44e3-80f1-97c0a01cb6f7
tier: core
term.en: sedimentary rock
term.vi: đá trầm tích
example.en: Sedimentary rock is made of bits pressed into layers.
example.vi: Đá trầm tích được làm từ các mảnh vụn bị ép thành lớp.
image.brief: Dùng lại hình `arrange_sedimentary`.
image.alt.en: Thick, flat rock layers under the sea
image.alt.vi: Những lớp đá phẳng, dày dưới đáy biển

### metamorphic_rock
id: 479b25a8-f3f6-4b6b-8e59-dc0ff43252ad
tier: core
term.en: metamorphic rock
term.vi: đá biến chất
example.en: Heat and squeezing deep down make metamorphic rock.
example.vi: Sức nóng và sức ép dưới sâu tạo ra đá biến chất.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Rock layers squeezed into wavy bands deep under a mountain
image.alt.vi: Lớp đá bị ép thành dải uốn lượn sâu dưới núi

## Thưởng

### the_wave
id: d5427eab-5f2d-4da1-a72e-08adfdbb78cd
set: moving_earth
rarity: rare
name.en: The Wave
name.vi: Sóng đá
tag.en: Stripes of sand turned to stone
tag.vi: Những sọc cát đã hoá thành đá
fact.en: These swirling stripes were once giant sand dunes, blown by the wind!
fact.vi: Những sọc uốn lượn này từng là những đụn cát khổng lồ do gió thổi thành!
image.brief: [ảnh] Khối sa thạch "The Wave" ở Coyote Buttes (Arizona): những sọc cam, đỏ, kem uốn lượn như sóng trên vách và nền đá. Ảnh BLM hay NPS (phạm vi công cộng) hay CC0, CC BY; không người, không ba lô, không chữ. Từ khoá tìm ảnh (EN): The Wave Coyote Buttes sandstone BLM
image.alt.en: Orange and cream sandstone stripes swirling like waves
image.alt.vi: Sọc sa thạch cam và kem uốn lượn như sóng
> [CẦN KIỂM] The Wave là sa thạch Navajo kỷ Jura (khoảng một trăm chín mươi triệu năm), các sọc là lớp đụn cát do gió xếp (phân lớp xiên). Nguồn (chưa mở): BLM, "Coyote Buttes North (The Wave)"; Utah Geological Survey, "Navajo Sandstone". Thẻ cuối chủ đề, `rarity: rare` (chủ đề hai thẻ `rare`: bài 4 `mariana_trench`, bài 7). `fact` không trùng `fact` đoạn ba.

## Ghi chú cho hoạ sĩ

- **Không ảnh thảm hoạ:** ảnh núi lửa ở q2 là cảnh phun ở xa, không người, không nhà. Không bản đồ.
- **Ảnh thật mới (đã chọn 03/12):** `read_p2` (Great Western Divide, Sierra Nevada, CC BY 2.0), `read_p3` (vách Grand Canyon, Flickr NPS, CC BY 2.0), bốn thẻ q2 (vòng 2 08/12: `q2_erosion` bỏ, thay bằng `q2_magma` dùng lại hình mác-ma có sẵn, không ảnh mới; SK-136: `q2_deposition`, `q2_eruption`, `q2_melting` bỏ (thừa, designer cất), `q2_sedimentary` dùng lại `read_p3`, `q2_igneous` dùng lại `read_p2`, `q2_metamorphic` là ảnh mới: mẫu đá có dải uốn lượn, USGS/CC0), thẻ thưởng (The Wave, BLM). Ảnh mượn bài 5 (`q1_cave`, `q1_crater`, `q1_valley`, `read_p2`); `w3_fault` là mục ảnh riêng cắt dọc 4:5 từ `read_p1` bài 5; bài 6 (`arrange_rock`).
- **Bộ màu chung của chủ đề** (`_topic.md` Quy ước hình): lớp trầm tích kem, nâu nhạt, gạch, xám đá ở mọi chỗ vẽ lớp (đoạn một, bốn, năm; thẻ Chơi; q3, q4; câu hỏi mở); mác-ma cam đỏ; đá hoa cương lốm đốm hồng, trắng, đen như bài 6.
- **Mẫu `rockCycleScene`:** một mặt cắt cảnh quan đủ chặng (núi lửa, dãy núi, mưa và băng, sông ra biển, lớp đáy biển, lớp uốn lượn dưới núi, túi mác-ma). Dùng cho `read_p5`; sáu thẻ Chơi là sáu góc phóng to của cùng cảnh (thẻ vuông, cùng bộ màu), không thẻ nào có mũi tên (app vẽ vòng giữa các ô).
- **Mẫu `graniteMountain`:** mặt cắt một ngọn núi có khối hoa cương lốm đốm; bốn lựa chọn q5 (khung dọc 4:5) chỉ khác điều xảy ra ở đỉnh. Lớp phủ đã mất ở `q5_lifted` vẽ bằng bản mờ như bóng, không nét viền.
- **Chuỗi cùng cảnh (luật khung 8):** ba `think` cùng khung tròn; sáu thẻ Chơi cùng cảnh; bốn thẻ q2 cùng là ảnh chụp cảnh tự nhiên; năm lựa chọn q3 cùng khung tròn nền kem; bốn lựa chọn q4 cùng khung tròn; bốn lựa chọn q5 cùng ngọn núi.
- **Số hình cần làm:** ảnh thật mới bốn (`read_p2`, `read_p3`, `q2_metamorphic`, thẻ thưởng; `q2_erosion` bỏ, cất ảnh bờ sông); hình vẽ giấy cắt mới hai mươi chín (w2, `read_p1`, `read_p4`, `read_p5`, ba `think`, sáu thẻ Chơi, năm lựa chọn q3, bốn lựa chọn q4, bốn lựa chọn q5, hình câu hỏi mở).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu q1 (hiện) | 2 |
| `read_p2` | đoạn hai, hình câu q5 (ẩn), thẻ q2 `q2_igneous` | 3 |
| `read_p3` | đoạn ba, hình câu q4 (ẩn), thẻ q2 `q2_sedimentary` | 3 |
| `read_p4` | đoạn bốn, từ `metamorphic_rock` | 2 |
| `read_p5` | đoạn năm, hình câu q3 (ẩn), từ `rock_cycle` | 3 |
| `arrange_deposit` | thẻ Chơi, hình câu q2 (ẩn) | 2 |
| `arrange_worn` | thẻ Chơi, hình câu q6 (hiện) | 2 |
| `arrange_igneous` | thẻ Chơi, từ `igneous_rock` | 2 |
| `arrange_sedimentary` | thẻ Chơi, từ `sedimentary_rock` | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: `arrange_rock` bài 6 (w1), w2, bốn lựa chọn w3 (ảnh bài 5), `read_p1` (q1), bốn thẻ q2 (`read_p3`, `read_p2` hiện ở đây; hình câu q4, q5 là ẩn nên không trùng), năm lựa chọn q3, bốn lựa chọn q4, bốn lựa chọn q5, `arrange_worn` (q6). Không ảnh nào hiện hai lần.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` ×2 (w1 ôn `trai-dat-chuyen-dong/khoang-vat-va-tinh-the`, w2 ôn `trai-dat-chuyen-dong/nui-moc-len-the-nao`), `single_choice` (w3 ôn `trai-dat-chuyen-dong/dut-gay-va-dong-dat`). Đọc: `read_passage` (năm đoạn, `stop.after: 3`, ba `think`, một `fact` ở đoạn ba, bốn từ in đậm có key: `**rock cycle**{rock_cycle}`, `**igneous rock**{igneous_rock}`, `**sedimentary rock**{sedimentary_rock}`, `**metamorphic rock**{metamorphic_rock}`), `word_list` (bốn từ core). Chơi: `arrange_board` `cycle` (sáu ô, `fixed: arrange_s1`, năm thẻ bé đặt). Không thí nghiệm. Quiz: `true_false` ×2 (q6 lời Na), `fill_blank_bank` (bốn thẻ; q2 version 2, đáp án `q2_sedimentary`), `multi_choice` (năm lựa chọn, ba đúng), `single_choice` ×2. DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý), trả lời lại Câu hỏi lớn. Thưởng: `the_wave` (`rare`, bộ `moving_earth`).
- **Capstone:** `_topic.md` khối `### 07-chu-trinh-da` có `tier: 4`, `capstone: true`; các mạch nối ghi ở Mục tiêu.
- **Thứ tự bài:** `order: 7` theo quyết định pm 03/12; dev đổi `syllabus.json`.
- **Tham chiếu:** `misconception: rock_cycle_one_path` (q6) → `_topic.md` (thêm 03/12, `id` trống). Ảnh mượn trỏ bài 5, 6 chủ đề này.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 35 · 31 · 39 · 41 · 43 = 189 (SK-136); câu Dừng lại nghĩ mười hai (hai câu); câu hỏi mở 12; câu mẫu 31; ý dài nhất năm. Câu EN dài nhất mười lăm từ (`fact` đoạn ba; câu q2 mười một).
- **Giọng đọc:** VI không chữ số; nghe thử "đá mác-ma", "đá trầm tích", "đá biến chất", "Grand Canyon" (đọc theo tiếng Anh trong câu VI), "Sóng đá", "gần hai tỉ năm". EN nghe thử "igneous", "sedimentary", "metamorphic", "Grand Canyon".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** igneous, sedimentary, metamorphic, cycle, squeezing, magma, volcano, plates, settle, buried, sunshine, canyon, dunes, granite.
- **Cho dev (SK-136):** `deposition` bỏ khỏi bài; kiểm các bài Scientist khác có dùng `sedimentary_rock`/`deposition` đã gặp ở bài này không (K14 của chúng). Test UI trỏ q2 (`q2_deposition`, `q2_eruption`, `q2_melting`) cần cập nhật; đáp án mới `q2_sedimentary`; vòng 2: bank q2 còn `q2_sedimentary`, `q2_igneous`, `q2_metamorphic`, `q2_magma` (thay `q2_erosion`), `version` q2 giữ 2.
