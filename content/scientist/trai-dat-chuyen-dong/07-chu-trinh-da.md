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
1.en: Over millions of years, rocks change from one kind into another.
1.vi: Qua hàng triệu năm, đá đổi từ loại này sang loại khác.
2.en: Melting, wearing away, settling in layers and squeezing keep rocks changing.
2.vi: Nóng chảy, bị bào mòn, lắng thành lớp và bị ép làm đá cứ đổi thay.
3.en: Heat inside Earth and moving plates keep the rock cycle going.
3.vi: Sức nóng trong lòng Trái Đất và các mảng chuyển động giữ cho chu trình đá không dừng.
> Từ cụ thể tới trừu tượng: ba loại đá đổi được cho nhau → các quá trình làm đá đổi → vì sao vòng không bao giờ dừng. Câu EN mười một, mười một, mười một từ.
> Ghép ý chính với câu đầu đoạn đọc (đếm tay, máy kiểm lại): ý một ↔ đoạn một ("Over millions of years, each kind can become another."); ý hai ↔ đoạn hai, ba, bốn (melt, cools; crack, drop, settles, presses; heat and squeezing); ý ba ↔ đoạn năm ("Heat inside Earth moves the plates…").

## Khởi động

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

> Năm đoạn, một trăm chín mươi chín từ EN (đếm tay 03/12: bốn mươi, bốn mươi, ba mươi chín, ba mươi bảy, bốn mươi ba), mỗi câu đoạn đọc tối đa mười ba từ (câu `fact` mười lăm). Ký tự EN (bỏ `**`, `{key}`, đếm tay): khoảng 245 · 225 · 225 · 215 · 245, dài nhất đoạn một và năm khoảng hai trăm bốn mươi lăm. VI khoảng 220 · 220 · 205 · 250 · 240, dài nhất đoạn bốn khoảng hai trăm năm mươi. Dưới mức soạn 290 / 270. Máy đếm lại.
> Mạch: ba loại đá đổi được cho nhau (nhắc Discoverer) → đá nóng chảy, nguội thành đá mác-ma; mảng nâng đá lên thành núi (bài 1, 3, 4, 6) → băng, mưa làm đá vỡ, sông chở đi, lắng đọng thành lớp, ép thành đá trầm tích → bị vùi sâu, nóng và ép thành đá biến chất mà không nóng chảy; sâu hơn thì nóng chảy lại → đá đi đường tắt; sức nóng bên trong và nắng Mặt Trời giữ vòng quay.
> Dừng lại nghĩ sau đoạn ba: đá trầm tích bị vùi sâu, nóng và bị ép thì sao; đoạn bốn trả lời. Không chấm (D6).
> Từ in đậm: igneous rock, sedimentary rock, metamorphic rock, rock cycle (đoạn một), deposition (đoạn ba).
> Hình: hai ảnh thật (núi đá hoa cương; vách nhiều lớp của Grand Canyon) và ba sơ đồ giấy cắt (ba hòn đá ba loại; đá bị vùi dưới núi uốn thành dải; cả vòng trong một mặt cắt cảnh quan).

### read
id: a8852e05-bc00-4a7d-a176-5b09de1dc7f6
type: read_passage
version: 1
stop.after: 3
stop.question.en: Sedimentary rock gets buried deep, where it is hot and squeezed. What happens?
stop.question.vi: Đá trầm tích bị vùi xuống sâu, nơi nóng và bị ép. Chuyện gì xảy ra?

#### paragraph read_p1
text.en: There are three kinds of rock. **Igneous rock**{igneous_rock} forms when melted rock cools. **Sedimentary rock**{sedimentary_rock} forms from layers. **Metamorphic rock**{metamorphic_rock} is changed by heat and squeezing. Over millions of years, each kind can become another. This is the **rock cycle**{rock_cycle}.
text.vi: Có ba loại đá. Đá mác-ma hình thành khi đá nóng chảy nguội đi. Đá trầm tích hình thành từ các lớp. Đá biến chất bị sức nóng và sức ép biến đổi. Qua hàng triệu năm, loại đá nào cũng có thể thành loại khác. Đó là chu trình đá.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang nền kem: ba hòn đá cỡ bằng nhau xếp thành một vòng tròn rộng (không đường nối, không mũi tên): hòn lốm đốm hồng, trắng, đen (đá mác-ma, như hoa cương); hòn có sọc ngang theo bộ màu lớp trầm tích chung (kem, nâu nhạt, gạch); hòn có dải uốn lượn xám và trắng (đá biến chất). Không chữ, không số. Từ khoá tìm ảnh (EN): igneous sedimentary metamorphic rock samples illustration
image.alt.en: Three rocks: speckled, striped and wavy-banded
image.alt.vi: Ba hòn đá: lốm đốm, có sọc và có dải uốn lượn
> [CẦN KIỂM] Ba nhóm đá và chu trình đá theo cách dạy phổ biến. Nguồn (chưa mở): USGS, "The rock cycle" (Teacher's guide); National Geographic Education, "Rock Cycle" (chỉ đọc đối chiếu); British Geological Survey, "The rock cycle". Đoạn nhắc Discoverer *Đá và đất* bài 4 (G5: bé chưa học vẫn hiểu nhờ ba câu định nghĩa ngắn).

#### paragraph read_p2
text.en: Deep inside Earth, rock can melt into magma. When magma cools, underground or at a volcano, it becomes igneous rock. Where plates push together, rock is lifted up into mountains. Up there, rain, ice and wind can reach it.
text.vi: Sâu trong lòng Trái Đất, đá có thể nóng chảy thành mác-ma. Khi mác-ma nguội đi, dưới lòng đất hay ở núi lửa, nó thành đá mác-ma. Ở nơi các mảng xô vào nhau, đá bị nâng lên thành núi. Trên cao, mưa, băng và gió chạm được tới đá.
image.brief: [ảnh] Dãy Great Western Divide (Sierra Nevada) nhìn từ Moro Rock, vườn quốc gia Sequoia: những đỉnh núi đá hoa cương xám trắng lởm chởm, có tuyết, nhô trên rừng thông. Ảnh carlfbagge, Flickr CC BY 2.0; không người, không đường, không chữ. **Khác** dáng Half Dome giấy cắt của bài 6 (đây là ảnh thật). Từ khoá tìm ảnh (EN): granite peaks Sierra Nevada NPS
image.alt.en: Grey granite peaks rising above pine forest
image.alt.vi: Những đỉnh núi đá hoa cương xám nhô trên rừng thông
> [CẦN KIỂM] (1) Đá hoa cương của Sierra Nevada hình thành từ mác-ma nguội sâu dưới đất, rồi bị nâng lên và lộ ra khi lớp đá phía trên bị bào mòn. (2) Đá ở manti và vỏ dưới chỉ nóng chảy ở một số nơi (bài 1: manti gần như rắn), nên chữ nói "can melt". Nguồn (chưa mở): NPS, "Yosemite: Geology"; USGS, "Geology of the Sierra Nevada". Nối bài 1 (sức nóng), bài 3 (núi nâng lên), bài 4 (núi lửa), bài 6 (đá hoa cương).

#### paragraph read_p3
text.en: Ice and rain crack the rock into bits. Rivers carry the bits away and drop them in lakes and seas. This dropping is called **deposition**. Layer settles on layer. The weight presses the bottom layers into sedimentary rock.
text.vi: Băng và mưa làm đá nứt vỡ thành mảnh vụn. Sông mang mảnh vụn đi xa rồi thả xuống hồ và biển. Việc thả xuống ấy gọi là sự lắng đọng. Lớp này lắng lên lớp kia. Sức nặng ép các lớp dưới cùng thành đá trầm tích.
image.brief: [ảnh] Vách hẻm núi Grand Canyon nhìn từ vành, thấy rõ nhiều lớp đá nằm ngang màu đỏ, cam, kem, xám chồng lên nhau, dòng sông nhỏ xa dưới đáy. Ảnh Flickr của NPS Grand Canyon (CC BY 2.0, không phải phạm vi công cộng; ghi credit); không người, không lan can, không chữ. Từ khoá tìm ảnh (EN): Grand Canyon rock layers NPS
image.alt.en: Canyon walls made of many coloured rock layers
image.alt.vi: Vách hẻm núi gồm nhiều lớp đá nhiều màu
fact.en: The rock layers of the Grand Canyon hold nearly two billion years of Earth's story!
fact.vi: Các lớp đá ở hẻm núi Grand Canyon giữ câu chuyện gần hai tỉ năm của Trái Đất!
> [CẦN KIỂM] (1) Lắng đọng: vụn đá do nước, gió, băng mang đi được thả lại khi dòng chảy yếu đi; các lớp bị nén và gắn kết thành đá trầm tích. (2) Đá ở Grand Canyon có tuổi từ khoảng hai trăm bảy mươi triệu năm (trên cùng) tới khoảng một phẩy tám tỉ năm (đá biến chất ở đáy); NPS nói "nearly two billion years of geologic history". Nguồn (chưa mở): NPS, "Grand Canyon: Geology", https://www.nps.gov/grca/learn/nature/grca-geology.htm ; USGS, "Sedimentary rocks". `fact` không trùng `fact` thẻ thưởng; một câu mười lăm từ (đúng trần).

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
text.en: As plates move, some rock gets buried deep. There, heat and squeezing change it without melting it. It becomes metamorphic rock. Sandstone can turn into hard quartzite this way. Deeper still, rock may melt into magma again.
text.vi: Khi các mảng chuyển động, một phần đá bị vùi xuống sâu. Ở đó, sức nóng và sức ép biến đổi đá mà không làm nó nóng chảy. Đá thành đá biến chất. Sa thạch có thể thành đá quắc-dít rất cứng theo cách này. Xuống sâu hơn nữa, đá có thể lại nóng chảy thành mác-ma.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang mặt cắt dưới một dãy núi: trên cùng là núi; bên dưới các lớp trầm tích (bộ màu chung) bị ép xuống sâu, càng xuống càng uốn lượn thành dải xám trắng; đáy khung ánh đỏ cam (nóng), góc dưới cùng có một túi mác-ma cam đỏ nhỏ. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): metamorphism under mountain cross section diagram
image.alt.en: Rock layers squeezed into wavy bands deep under a mountain
image.alt.vi: Lớp đá bị ép thành dải uốn lượn sâu dưới núi
> [CẦN KIỂM] (1) Biến chất: đá đổi khoáng vật, cấu trúc dưới nhiệt độ và áp suất cao mà vẫn ở thể rắn. (2) Sa thạch thạch anh biến chất thành quắc-dít (quartzite). Nguồn (chưa mở): British Geological Survey, "Metamorphic rocks"; USGS, "Metamorphic rocks". Ví dụ khác Discoverer (đá vôi thành đá cẩm thạch, đá bùn thành đá phiến đã dạy ở Discoverer *Đá và đất* bài 4). Thuật ngữ VI "quắc-dít" (có sách viết "quaczit"); nghe thử TTS; người duyệt chốt.

#### paragraph read_p5
text.en: Rocks do not follow one fixed path. Igneous rock may be worn away, or melt again. Metamorphic rock may be lifted and worn into bits. What keeps it all going? Heat inside Earth moves the plates, and sunshine drives the rain and wind.
text.vi: Đá không đi theo một đường cố định. Đá mác-ma có thể bị bào mòn, hay nóng chảy lại. Đá biến chất có thể bị nâng lên rồi vỡ vụn. Điều gì giữ cho vòng cứ quay? Sức nóng trong lòng Trái Đất làm các mảng chuyển động, còn nắng Mặt Trời tạo ra mưa và gió.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), mẫu `rockCycleScene` khung ngang, một mặt cắt cảnh quan đủ các chặng: bên trái một núi lửa nhỏ có dòng dung nham, giữa là dãy núi xám, một con sông chảy từ núi ra biển ở bên phải; dưới đáy biển các lớp trầm tích (bộ màu chung); dưới núi các lớp uốn lượn; đáy khung ánh đỏ cam với túi mác-ma. Mặt Trời vàng ở góc trên, một đám mây xám có mưa trên núi. Không mũi tên, không đường nối, không chữ, không số. Từ khoá tìm ảnh (EN): rock cycle landscape cross section illustration
image.alt.en: A volcano, mountains, river and sea, with layers below
image.alt.vi: Núi lửa, dãy núi, sông và biển, bên dưới là các lớp đá
> [CẦN KIỂM] (1) Chu trình đá không có thứ tự cố định: đá loại nào cũng có thể bị bào mòn, biến chất hay nóng chảy. (2) Hai nguồn năng lượng: nhiệt bên trong Trái Đất (đẩy mảng, nung chảy đá) và năng lượng Mặt Trời (vòng tuần hoàn nước, gió, phong hoá). Nguồn (chưa mở): USGS, "The rock cycle"; Geological Society (London), "The rock cycle". Câu "sunshine drives the rain and wind" nối Discoverer *Sông hồ và vòng tuần hoàn nước*. Đoạn năm bác ý sai `rock_cycle_one_path` (câu q6).

### new_words
id: 90a8b4dd-1939-4484-a983-d3d35b0c1c9e
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: rock_cycle, igneous_rock, sedimentary_rock, metamorphic_rock, deposition

## Chơi

> **Ráp hình lớn của chủ đề** `arrange_board` / `cycle` (khớp `thinking_tool: feedback_loop`): theo một hòn đá đi trọn chu trình. Sáu ô, ô một đặt sẵn (đá sâu dưới đất nóng chảy thành mác-ma; `cycle` bắt buộc ô mốc), bé đặt năm thẻ: mác-ma nguội thành đá mác-ma (bài 4, 6) → bị đẩy lên cao, đá bị bào mòn thành mảnh vụn (bài 3) → sông thả mảnh vụn thành lớp (bài này) → các lớp bị ép thành đá trầm tích (bài này) → bị vùi sâu, đá đổi thành đá biến chất (bài 1, 3) → về ô đầu (nóng chảy lại). Chế độ `check_all`.
> Bậc 4 (`_topic.md` Lộ trình, capstone; bảng SK-081 Scientist bậc 4 "ráp hình lớn"): năm thẻ bé đặt (`arrange_card_count` bốn tới sáu), thẻ lấy ý của bài 1, 3, 4, 6 và bài này. Chỉ một thứ tự đúng: mỗi nhãn nói rõ "đầu vào" của chặng (mác-ma, đá ở trên cao, mảnh vụn, các lớp, đá bị vùi), nên chặng nào cũng chỉ nối được với chặng trước nó. Gộp "nâng lên" và "bào mòn" vào một thẻ vì đá trầm tích, đá biến chất cũng bị nâng lên (đoạn năm): thẻ "nâng lên" riêng sẽ đặt được ở hai chỗ.
> Sáu thẻ vuông giấy cắt cùng mẫu `rockCycleScene` thu nhỏ (một kiểu hình), mỗi thẻ phóng một góc cảnh. Không trùng câu Quiz: q2 hỏi tên "lắng đọng", q4 vì sao có sọc, q5 đá hoa cương trên đỉnh núi, q6 đường tắt (đối lập có chủ ý với vòng một chiều của Chơi), không hỏi lại thứ tự vòng.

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
label.en: Deep down, rock melts into magma
label.vi: Dưới sâu, đá nóng chảy thành mác-ma
image.brief: [hình vẽ] Giấy cắt style E (SK-104), thẻ vuông mẫu `rockCycleScene` thu nhỏ: phóng vào đáy cảnh, một túi mác-ma cam đỏ phát sáng giữa đá nâu sẫm. Sáu thẻ cùng khung vuông, cùng bộ màu, mỗi thẻ phóng một góc cảnh. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): magma pocket underground illustration
image.alt.en: A glowing pocket of magma deep in dark rock
image.alt.vi: Túi mác-ma phát sáng sâu trong đá sẫm

#### card arrange_sedimentary
label.en: The layers press into sedimentary rock
label.vi: Các lớp bị nén thành đá trầm tích
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng thẻ: phóng vào đáy biển, các lớp trầm tích (bộ màu chung) đã thành đá rắn, phẳng, xếp chồng dày; phía trên là nước biển xanh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): sedimentary rock layers under sea illustration
image.alt.en: Thick, flat rock layers under the sea
image.alt.vi: Những lớp đá phẳng, dày dưới đáy biển
feedback.en: Layers must pile up first. Then their weight presses them into rock.
feedback.vi: Các lớp phải chồng lên nhau trước. Rồi sức nặng mới nén chúng thành đá.

#### card arrange_deposit
label.en: Rivers drop the bits in layers
label.vi: Sông thả mảnh vụn thành từng lớp
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng thẻ: phóng vào cửa sông, dòng sông xanh đổ ra biển, cát và sỏi nhỏ lắng thành các lớp mỏng mới trên đáy. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): river mouth sediment deposition layers illustration
image.alt.en: A river dropping sand in thin layers at sea
image.alt.vi: Dòng sông thả cát thành những lớp mỏng ra biển
feedback.en: Rivers can only drop bits that were worn off rock first.
feedback.vi: Sông chỉ thả được những mảnh vụn đã bị bào mòn ra từ đá trước đó.

#### card arrange_metamorphic
label.en: Buried deep, it changes into metamorphic rock
label.vi: Bị vùi sâu, đá đổi thành đá biến chất
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng thẻ: phóng vào dưới chân núi, các lớp trầm tích bị ép uốn lượn thành dải xám trắng, nền ánh đỏ cam ấm. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): metamorphic rock bands deep under mountain illustration
image.alt.en: Layers squeezed into wavy bands, deep and hot
image.alt.vi: Lớp đá bị ép thành dải uốn lượn, ở sâu và nóng
feedback.en: Only rock that has formed can be buried and squeezed. Which rock came just before?
feedback.vi: Chỉ đá đã hình thành mới bị vùi và ép được. Ngay trước đó là loại đá nào?

#### card arrange_igneous
label.en: Magma cools into igneous rock
label.vi: Mác-ma nguội thành đá mác-ma
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng thẻ: phóng vào núi lửa nhỏ, dòng dung nham phía dưới đã sẫm lại thành đá đen; trong sườn núi lộ một khối đá lốm đốm hồng, trắng, đen (hoa cương). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): cooled lava and granite igneous rock illustration
image.alt.en: Cooled dark lava and speckled granite in a volcano
image.alt.vi: Dung nham nguội sẫm màu và đá hoa cương lốm đốm trong núi lửa
feedback.en: Magma comes first. When it cools, igneous rock forms.
feedback.vi: Mác-ma có trước. Khi mác-ma nguội đi, đá mác-ma hình thành.

#### card arrange_worn
label.en: Lifted high, the rock is worn into bits
label.vi: Bị nâng lên cao, đá bị bào mòn thành mảnh vụn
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
hint.en: Think about the word "cycle".
hint.vi: Em nghĩ tới chữ "chu trình".
explanation_correct.en: Yes. Over millions of years, each kind of rock can become another.
explanation_correct.vi: Đúng rồi. Qua hàng triệu năm, loại đá nào cũng có thể thành loại khác.
explanation_wrong.en: It is true. Rocks keep changing kind in the rock cycle.
explanation_wrong.vi: Câu này đúng. Đá cứ đổi loại trong chu trình đá.
feedback_false.en: Rocks melt, wear away and get squeezed, so they keep changing.
feedback_false.vi: Đá nóng chảy, bị bào mòn và bị ép, nên đá cứ đổi thay.

### q2
id: b986f387-ad07-4d3f-b9fe-246b95dd0c9f
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `arrange_deposit`.
image.alt.en: A river dropping sand in thin layers at sea
image.alt.vi: Dòng sông thả cát thành những lớp mỏng ra biển
sentence.en: A river slows down and drops its sand on the sea floor. This is {1}.
sentence.vi: Một dòng sông chảy chậm lại và thả cát xuống đáy biển. Đó là {1}.
answers: q2_deposition
hint.en: Think about the new word for dropping bits in layers.
hint.vi: Em nghĩ tới từ mới chỉ việc thả mảnh vụn thành từng lớp.
explanation_correct.en: Yes. Dropping carried bits in layers is deposition.
explanation_correct.vi: Đúng rồi. Thả mảnh vụn được mang tới thành từng lớp là sự lắng đọng.
explanation_wrong.en: The word is deposition. Erosion carries bits away; deposition drops them.
explanation_wrong.vi: Từ cần điền là sự lắng đọng. Xói mòn mang mảnh vụn đi; lắng đọng thả chúng xuống.
> Câu Từ mới (SK-047), DOK 2: ô trống là từ core `deposition`, đặt vào một tình huống mới (sông chậm lại); thẻ `erosion` là bẫy (từ Discoverer: mang đi, không thả xuống). Câu không chứa gốc từ. Bốn thẻ danh từ không đếm được, không mạo từ. Bốn thẻ ảnh chụp. Hình câu hỏi app ẩn.

#### bank q2_deposition
label.en: deposition
label.vi: sự lắng đọng
image.brief: [ảnh] Một bãi cát, sỏi mới bồi ở chỗ dòng sông đổ ra hồ hay biển, nước nông màu nâu nhạt, thấy rõ cát lắng thành dải; chụp từ trên cao hay từ bờ; không người, không nhà, không thuyền, không chữ. Ảnh USGS, NPS hay CC0; không ảnh vệ tinh có đường bờ biển châu Á. Từ khoá tìm ảnh (EN): river mouth sandbar sediment deposit USGS
image.alt.en: Sand piling up where a river meets the water
image.alt.vi: Cát bồi lại ở chỗ sông đổ ra

#### bank q2_erosion
label.en: erosion
label.vi: sự xói mòn
feedback.en: Erosion carries bits away. Dropping them is a different word.
feedback.vi: Xói mòn là mang mảnh vụn đi. Thả chúng xuống là một từ khác.
image.brief: [ảnh] Một bờ sông đất bị nước khoét lở, vách đất trơ rễ cây; không người, không nhà, không chữ. Ảnh USGS, NRCS hay CC0. Từ khoá tìm ảnh (EN): eroding riverbank exposed roots
image.alt.en: A riverbank worn away by water
image.alt.vi: Bờ sông bị nước khoét lở

#### bank q2_eruption
label.en: eruption
label.vi: sự phun trào
feedback.en: An eruption is a volcano sending out lava, not a river dropping sand.
feedback.vi: Phun trào là núi lửa phun dung nham ra, không phải sông thả cát.
image.brief: [ảnh] Một núi lửa phun dung nham và khói ở xa, cảnh tự nhiên (USGS, phạm vi công cộng, ví dụ Kilauea); không người, không nhà, không chữ. Khác ảnh núi lửa bài 4. Từ khoá tìm ảnh (EN): Kilauea eruption lava fountain USGS
image.alt.en: A volcano sending up glowing lava
image.alt.vi: Núi lửa phun dung nham phát sáng

#### bank q2_melting
label.en: melting
label.vi: sự nóng chảy
feedback.en: Melting needs great heat deep underground. A river does not melt sand.
feedback.vi: Nóng chảy cần sức nóng rất lớn dưới sâu. Dòng sông không làm cát nóng chảy.
image.brief: [ảnh] Dòng dung nham bề mặt dạng dây thừng (pahoehoe) đang chảy, cận cảnh, đỏ cam rực trên đá đen (USGS, phạm vi công cộng); không người, không chữ. Từ khoá tìm ảnh (EN): pahoehoe lava flow close-up USGS
image.alt.en: Red-hot melted rock flowing over dark rock
image.alt.vi: Đá nóng chảy đỏ rực chảy trên đá sẫm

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
explanation_correct.en: Yes. Melting, squeezing and settling in layers all make new rock.
explanation_correct.vi: Đúng rồi. Nóng chảy, bị ép và lắng thành lớp đều tạo ra đá mới.
explanation_wrong.en: Three are right: melting, heat and squeezing, and settling in layers.
explanation_wrong.vi: Ba điều đúng: nóng chảy, sức nóng cùng sức ép, và lắng thành lớp.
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
explanation_correct.en: Yes. Each stripe is a layer that settled on top of the one before.
explanation_correct.vi: Đúng rồi. Mỗi sọc là một lớp đã lắng lên trên lớp trước nó.
explanation_wrong.en: The stripes are layers that settled one on top of another.
explanation_wrong.vi: Các sọc là những lớp đã lắng chồng lên nhau.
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
explanation_correct.en: Yes. Plates lifted the granite, and weather wore away the rock above it.
explanation_correct.vi: Đúng rồi. Các mảng nâng đá hoa cương lên, và thời tiết bào mòn lớp đá phía trên nó.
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
statement.en: Every rock goes round the cycle in the same order. It can't skip a step.
statement.vi: Hòn đá nào cũng đi quanh chu trình theo đúng một thứ tự. Nó không thể bỏ qua bước nào.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `arrange_worn`.
image.alt.en: Rain and ice breaking a mountain top into bits
image.alt.vi: Mưa và băng làm đỉnh núi vỡ thành mảnh vụn
hint.en: Think about igneous rock that melts again, or gets worn away.
hint.vi: Em nghĩ tới đá mác-ma lại nóng chảy, hay bị bào mòn.
explanation_correct.en: Rocks take shortcuts. Any kind can be worn away, squeezed or melted.
explanation_correct.vi: Đá có thể đi đường tắt. Loại đá nào cũng có thể bị bào mòn, bị ép hay nóng chảy.
explanation_wrong.en: Rocks do not follow one fixed path. They can skip steps.
explanation_wrong.vi: Đá không đi theo một đường cố định. Đá có thể bỏ qua các bước.
feedback_true.en: The game showed one path. Real rocks can take many different paths.
feedback_true.vi: Trò chơi chỉ cho thấy một con đường. Đá thật có thể đi nhiều đường khác nhau.
> DOK 3: bắt lỗi lời Na (ý sai `rock_cycle_one_path`; Chơi vừa ráp một vòng một chiều nên ý này dễ sinh ra ngay trong bài). Gợi ý trỏ một ví dụ đường tắt, không trỏ câu đầu đoạn năm. `explanation_correct` đứng một mình (thẻ ôn), mười một từ. Hình câu hỏi là cảnh đá bị bào mòn ở đỉnh núi (không lộ đáp án).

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

> Năm từ core (rock cycle, igneous rock, sedimentary rock, metamorphic rock, deposition; Scientist bốn tới năm). Cả năm in đậm một lần ở phần Đọc: `**Igneous rock**{igneous_rock}`, `**Sedimentary rock**{sedimentary_rock}`, `**Metamorphic rock**{metamorphic_rock}`, `**rock cycle**{rock_cycle}` (đoạn một), `**deposition**` (đoạn ba). Ba tên nhóm đá là từ đọc thêm (`extra`) ở Discoverer *Đá và đất* bài 4; ở đây nâng core có chủ ý (`_topic.md` Ranh giới: tên ba nhóm đá là của bài 7). `erosion`, `weathering` là core Discoverer, không lặp.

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
example.en: Sandstone is a sedimentary rock made of pressed sand.
example.vi: Sa thạch là đá trầm tích làm từ cát bị nén lại.
image.brief: Dùng lại hình `arrange_sedimentary`.
image.alt.en: Thick, flat rock layers under the sea
image.alt.vi: Những lớp đá phẳng, dày dưới đáy biển

### metamorphic_rock
id: 479b25a8-f3f6-4b6b-8e59-dc0ff43252ad
tier: core
term.en: metamorphic rock
term.vi: đá biến chất
example.en: Heat and squeezing turn sandstone into metamorphic rock.
example.vi: Sức nóng và sức ép biến sa thạch thành đá biến chất.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Rock layers squeezed into wavy bands deep under a mountain
image.alt.vi: Lớp đá bị ép thành dải uốn lượn sâu dưới núi

### deposition
id: a32a0fca-ec18-4d41-9431-312826447abb
tier: core
term.en: deposition
term.vi: sự lắng đọng
example.en: Deposition builds new layers on lake and sea floors.
example.vi: Sự lắng đọng tạo nên những lớp mới dưới đáy hồ và biển.
image.brief: Dùng lại hình `q2_deposition`.
image.alt.en: Sand piling up where a river meets the water
image.alt.vi: Cát bồi lại ở chỗ sông đổ ra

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
- **Ảnh thật mới (đã chọn 03/12):** `read_p2` (Great Western Divide, Sierra Nevada, CC BY 2.0), `read_p3` (vách Grand Canyon, Flickr NPS, CC BY 2.0), bốn thẻ q2 (`q2_deposition` Elwha, `q2_erosion` bờ sông Nisqually, `q2_eruption` Kilauea chép từ Discoverer; dung nham pahoehoe USGS HVO), thẻ thưởng (The Wave, BLM). Ảnh mượn bài 5 (`q1_cave`, `q1_crater`, `q1_valley`, `read_p2`); `w3_fault` là mục ảnh riêng cắt dọc 4:5 từ `read_p1` bài 5; bài 6 (`arrange_rock`).
- **Bộ màu chung của chủ đề** (`_topic.md` Quy ước hình): lớp trầm tích kem, nâu nhạt, gạch, xám đá ở mọi chỗ vẽ lớp (đoạn một, bốn, năm; thẻ Chơi; q3, q4; câu hỏi mở); mác-ma cam đỏ; đá hoa cương lốm đốm hồng, trắng, đen như bài 6.
- **Mẫu `rockCycleScene`:** một mặt cắt cảnh quan đủ chặng (núi lửa, dãy núi, mưa và băng, sông ra biển, lớp đáy biển, lớp uốn lượn dưới núi, túi mác-ma). Dùng cho `read_p5`; sáu thẻ Chơi là sáu góc phóng to của cùng cảnh (thẻ vuông, cùng bộ màu), không thẻ nào có mũi tên (app vẽ vòng giữa các ô).
- **Mẫu `graniteMountain`:** mặt cắt một ngọn núi có khối hoa cương lốm đốm; bốn lựa chọn q5 (khung dọc 4:5) chỉ khác điều xảy ra ở đỉnh. Lớp phủ đã mất ở `q5_lifted` vẽ bằng bản mờ như bóng, không nét viền.
- **Chuỗi cùng cảnh (luật khung 8):** ba `think` cùng khung tròn; sáu thẻ Chơi cùng cảnh; bốn thẻ q2 cùng là ảnh chụp cảnh tự nhiên; năm lựa chọn q3 cùng khung tròn nền kem; bốn lựa chọn q4 cùng khung tròn; bốn lựa chọn q5 cùng ngọn núi.
- **Số hình cần làm:** ảnh thật mới bảy (`read_p2`, `read_p3`, bốn thẻ q2, thẻ thưởng); hình vẽ giấy cắt mới hai mươi chín (w2, `read_p1`, `read_p4`, `read_p5`, ba `think`, sáu thẻ Chơi, năm lựa chọn q3, bốn lựa chọn q4, bốn lựa chọn q5, hình câu hỏi mở).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu q1 (hiện) | 2 |
| `read_p2` | đoạn hai, hình câu q5 (ẩn) | 2 |
| `read_p3` | đoạn ba, hình câu q4 (ẩn) | 2 |
| `read_p4` | đoạn bốn, từ `metamorphic_rock` | 2 |
| `read_p5` | đoạn năm, hình câu q3 (ẩn), từ `rock_cycle` | 3 |
| `arrange_deposit` | thẻ Chơi, hình câu q2 (ẩn) | 2 |
| `arrange_worn` | thẻ Chơi, hình câu q6 (hiện) | 2 |
| `arrange_igneous` | thẻ Chơi, từ `igneous_rock` | 2 |
| `arrange_sedimentary` | thẻ Chơi, từ `sedimentary_rock` | 2 |
| `q2_deposition` | thẻ q2, từ `deposition` | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: `arrange_rock` bài 6 (w1), w2, bốn lựa chọn w3 (ảnh bài 5), `read_p1` (q1), bốn thẻ q2, năm lựa chọn q3, bốn lựa chọn q4, bốn lựa chọn q5, `arrange_worn` (q6). Không ảnh nào hiện hai lần.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` ×2 (w1 ôn `trai-dat-chuyen-dong/khoang-vat-va-tinh-the`, w2 ôn `trai-dat-chuyen-dong/nui-moc-len-the-nao`), `single_choice` (w3 ôn `trai-dat-chuyen-dong/dut-gay-va-dong-dat`). Đọc: `read_passage` (năm đoạn, `stop.after: 3`, ba `think`, một `fact` ở đoạn ba, năm từ in đậm có key: `**Igneous rock**{igneous_rock}`, `**Sedimentary rock**{sedimentary_rock}`, `**Metamorphic rock**{metamorphic_rock}`, `**rock cycle**{rock_cycle}`, `**deposition**`), `word_list` (năm từ core). Chơi: `arrange_board` `cycle` (sáu ô, `fixed: arrange_s1`, năm thẻ bé đặt). Không thí nghiệm. Quiz: `true_false` ×2 (q6 lời Na), `fill_blank_bank` (bốn thẻ), `multi_choice` (năm lựa chọn, ba đúng), `single_choice` ×2. DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý), trả lời lại Câu hỏi lớn. Thưởng: `the_wave` (`rare`, bộ `moving_earth`).
- **Capstone:** `_topic.md` khối `### 07-chu-trinh-da` có `tier: 4`, `capstone: true`; các mạch nối ghi ở Mục tiêu.
- **Thứ tự bài:** `order: 7` theo quyết định pm 03/12; dev đổi `syllabus.json`.
- **Tham chiếu:** `misconception: rock_cycle_one_path` (q6) → `_topic.md` (thêm 03/12, `id` trống). Ảnh mượn trỏ bài 5, 6 chủ đề này.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 40 · 40 · 39 · 37 · 43 = 199; câu Dừng lại nghĩ mười hai (hai câu); câu hỏi mở 12; câu mẫu 31; ý dài nhất năm. Câu EN dài nhất mười lăm từ (`fact` đoạn ba; câu q2 mười một).
- **Giọng đọc:** VI không chữ số; nghe thử "đá mác-ma", "đá trầm tích", "đá biến chất", "sự lắng đọng", "quắc-dít", "Grand Canyon" (đọc theo tiếng Anh trong câu VI), "Sóng đá", "gần hai tỉ năm". EN nghe thử "igneous", "sedimentary", "metamorphic", "deposition", "quartzite".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** igneous, sedimentary, metamorphic, cycle, squeezing, magma, volcano, plates, deposition, settles, weight, buried, quartzite, sandstone, sunshine, canyon, dunes, granite.
