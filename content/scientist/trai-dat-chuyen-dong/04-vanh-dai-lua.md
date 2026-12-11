---
id: 770ca023-0f1f-4d95-ac4a-c7b7bccbe6d4
topic: trai-dat-chuyen-dong
slug: vanh-dai-lua
order: 4
stage: core
est_minutes: 14
sensitive: false
archived: false
ai_draft: true
thinking_tool: layer
---

## Tiêu đề
en: The Ring of Fire
vi: Vành đai lửa: nơi các mảng gặp nhau
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (`new-moving-earth` bài 4).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-104, ngày 03/12/2026, người A. Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can explain why so many volcanoes and earthquakes form where plates meet.
vi: Em giải thích được vì sao rất nhiều núi lửa và động đất hình thành ở nơi các mảng gặp nhau.
> G1–G5 (pm 03/12): Vành đai lửa là dải tự nhiên qua nhiều châu lục, không coi là địa danh. Ví dụ trải khắp vành đai (Niu Di-lân, Nhật Bản, A-lát-xca, Chi-lê, An-đét) và ngoài vành đai (Ai-xơ-len, Ha-oai); không xoay quanh một nước. Không ví dụ Việt Nam (Việt Nam không nằm trên vành đai; không cần nhắc).
> Ranh giới (`_topic.md`): Discoverer *Bề mặt Trái Đất* bài 4 dạy núi lửa phun ra sao (mác-ma, dung nham, miệng núi lửa), bài 5 dạy "mảng trượt thì đất rung". SK-136: bài này không in đậm `volcano`, `lava`, `earthquake`; `magma` in đậm một lần ở đoạn bốn vì K14 coi từ Discoverer là chưa học ở Scientist; dạy vì sao núi lửa xếp thành vành đai (mảng đại dương chìm, nước giúp đá nóng chảy). Cơ chế "kẹt rồi bật" ở đứt gãy để bài 5: đoạn năm chỉ nói "the plates grind past each other".
> An toàn (`_topic.md`): mọi ảnh núi lửa là cảnh tự nhiên, không người, không nhà; chữ không kể thảm hoạ.

## Ý chính
1.en: Most volcanoes and earthquakes happen where plates meet.
1.vi: Phần lớn núi lửa và động đất xảy ra ở nơi các mảng gặp nhau.
2.en: Around the Pacific, heavy ocean plates sink beneath other plates.
2.vi: Quanh Thái Bình Dương, các mảng đại dương nặng chìm xuống dưới những mảng khác.
3.en: A sinking plate carries water down, so rock melts and magma rises.
3.vi: Mảng đang chìm mang nước xuống sâu, làm đá nóng chảy, và mác-ma dâng lên.
> Từ cụ thể tới trừu tượng: hình mẫu thấy trên quả địa cầu → điều xảy ra ở mép mảng (không thấy được) → vì sao đá nóng chảy ở đó. Câu EN tám, mười, mười hai từ.
> K1–K16 (SK-136, 08/12): bậc viết lại chữ (trước trượt khoảng 5/16: K1 K5 K8 K14 K16; nặng K1 K5 K14) → sau 0/16 (nháp AI, tự chấm; tester chấm lại). K14 = 4 (subduction, trench, magma, earthquake; đếm tay, dev chạy `terms`); từ học ở bài 1 tới 3 dùng tự do: crust, mantle, plate, layer, fossil, mid-ocean ridge, fold, collide, mountain range; từ thường: plate, volcano (Scientist #2). Tên riêng: Ring of Fire, Pacific, New Zealand, Alaska, Chile, Hawaii. Bỏ `boundary` (đổi thành "edges"), `dense` (đổi thành "heavy"), `convection`, `Iceland`, `mid-ocean ridge` khỏi đoạn năm. K8: ý EN 8 · 10 · 12 từ; ý một không thuật ngữ; ý hai chỉ "ocean plates" (từ thường); ý ba có `magma` (đã định nghĩa ở đoạn bốn trước khi bé gặp lại). K5: câu hỏi trục + câu hỏi dẫn "Why do they line up?" (đoạn một); từ nối So (đoạn hai, năm), when/then (đoạn ba), as (đoạn bốn); đoạn năm trả lời trục. K16: đoạn một, hai, ba, bốn không số; đoạn năm một số ("nine in every ten") và `fact` đoạn một một số (bốn mươi nghìn ki-lô-mét). K15: đoạn bốn bốn câu sự kiện và một câu đỡ ("The melted rock is called magma").
> Ghép ý chính với câu đầu đoạn (đếm tay, dev chạy `validate --key-points`): ý một ↔ đoạn hai ("Earth's plates meet along their edges.": plates, meet); ý hai ↔ đoạn ba ("Ocean plates are made of heavy rock.": ocean, plates, heavy); ý ba ↔ đoạn bốn ("As the plate sinks, it carries sea water down with it.": plate, carries, water, down). Đoạn một (hình móng ngựa) và năm (trả lời trục) không ghép ý chính.

## Khởi động

> Hai câu, khác dạng: w1 `single_choice` ôn Discoverer *Bề mặt Trái Đất* bài 4 (đá nóng chảy dưới đất là mác-ma; nền cho đoạn bốn), w2 `true_false` ôn bài 3 (An-đét nhô lên nơi mảng đại dương trượt xuống dưới Nam Mỹ; nền cho đoạn ba). DOK một.

### w1
id: 91e0a69f-f107-4e42-9728-b930caf460d3
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: be-mat-trai-dat/nui-lua
prompt.en: What do we call melted rock while it is still underground?
prompt.vi: Đá nóng chảy khi còn ở dưới lòng đất được gọi là gì?
image.brief: Dùng lại hình `w1_magma`.
image.alt.en: A glowing pocket of melted rock under a volcano
image.alt.vi: Một túi đá nóng chảy sáng rực dưới núi lửa
hint.en: It has a different name once it comes out.
hint.vi: Khi trào ra ngoài, nó có một tên khác.
explanation_correct.en: Yes. Underground it is magma. Once it comes out, it is lava.
explanation_correct.vi: Đúng rồi. Dưới lòng đất nó là mác-ma. Khi trào ra ngoài, nó là dung nham.
explanation_wrong.en: The answer is magma. It is called lava only after it comes out.
explanation_wrong.vi: Đáp án là mác-ma. Chỉ khi trào ra ngoài nó mới gọi là dung nham.
> Bốn lựa chọn giấy cắt **mới**, khung dọc 4:5, cùng một mặt cắt núi lửa (khác thẻ Chơi), mỗi hình làm nổi một thứ. Hình câu hỏi app ẩn.

#### option w1_magma
correct: true
label.en: magma
label.vi: mác-ma
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung dọc 4:5, mặt cắt một núi lửa hình nón: túi đá nóng chảy cam đỏ sáng nằm sâu dưới chân núi, phần còn lại nhạt đi. Bốn lựa chọn cùng mặt cắt, chỉ khác thứ nổi bật. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): magma chamber under volcano diagram
image.alt.en: A glowing pocket of melted rock under a volcano
image.alt.vi: Một túi đá nóng chảy sáng rực dưới núi lửa

#### option w1_lava
correct: false
feedback.en: Lava is melted rock that has already come out.
feedback.vi: Dung nham là đá nóng chảy đã trào ra ngoài.
label.en: lava
label.vi: dung nham
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng mặt cắt: một dòng dung nham đỏ cam chảy xuống sườn núi bên ngoài, túi dưới đất nhạt đi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): lava flowing down volcano slope illustration
image.alt.en: Red lava flowing down the outside of a volcano
image.alt.vi: Dung nham đỏ chảy xuống sườn ngoài núi lửa

#### option w1_ash
correct: false
feedback.en: Ash is tiny bits of rock blown into the sky.
feedback.vi: Tro là những mẩu đá rất nhỏ bị thổi lên trời.
label.en: ash
label.vi: tro núi lửa
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng mặt cắt: một đám tro xám bốc lên từ miệng núi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): volcanic ash cloud illustration
image.alt.en: A grey cloud of ash above a volcano
image.alt.vi: Một đám tro xám bốc lên trên núi lửa

#### option w1_sand
correct: false
feedback.en: Sand is tiny grains of rock. It is not melted.
feedback.vi: Cát là những hạt đá nhỏ. Cát không nóng chảy.
label.en: sand
label.vi: cát
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng mặt cắt: một đụn cát vàng nhạt dưới chân núi lửa. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): sand pile at foot of volcano illustration
image.alt.en: A pile of pale sand at the volcano's foot
image.alt.vi: Một đụn cát vàng nhạt dưới chân núi lửa

### w2
id: 33fc124b-8298-416f-b316-3a88e8576b0b
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: trai-dat-chuyen-dong/nui-moc-len-the-nao
prompt.en: The Andes rose where an ocean plate slides under South America.
prompt.vi: Dãy An-đét nhô lên ở nơi một mảng đại dương trượt xuống dưới Nam Mỹ.
image.brief: Dùng lại hình `read_p4` ở bài `trai-dat-chuyen-dong/nui-moc-len-the-nao`.
image.alt.en: A long chain of snowy peaks in the Andes
image.alt.vi: Một dãy dài đỉnh núi tuyết của dãy An-đét
answer: true
hint.en: Remember the mountain ranges that mark where plates meet.
hint.vi: Em nhớ lại những dãy núi đánh dấu nơi các mảng gặp nhau.
explanation_correct.en: Yes. An ocean plate slides under South America, and the Andes rose.
explanation_correct.vi: Đúng rồi. Một mảng đại dương trượt xuống dưới Nam Mỹ, và dãy An-đét nhô lên.
explanation_wrong.en: It is true. The Andes mark where an ocean plate meets South America.
explanation_wrong.vi: Câu này đúng. Dãy An-đét đánh dấu nơi một mảng đại dương gặp Nam Mỹ.
feedback_false.en: The Andes really do sit where an ocean plate meets the land.
feedback_false.vi: Dãy An-đét đúng là nằm ở nơi mảng đại dương gặp đất liền.

## Đọc

> Câu hỏi trục: Why do volcanoes form a ring around the Pacific? · Vì sao núi lửa xếp thành vòng quanh Thái Bình Dương?
> SK-136 (08/12): viết lại chữ cả năm đoạn theo K1–K16 (câu đầu không thuật ngữ; câu dài nhất mười hai từ; đoạn năm thành đoạn kết trả lời câu hỏi trục). Năm đoạn, hai trăm lẻ năm từ EN (đếm tay: bốn mươi mốt, bốn mươi, ba mươi tám, bốn mươi sáu, bốn mươi). Ký tự EN (bỏ `**`, `{key}`, đếm tay): khoảng 228 · 239 · 212 · 244 · 233, dài nhất đoạn bốn 244. VI (đếm tay, ước): khoảng 241 · 237 · 223 · 230 · 236, dài nhất đoạn một khoảng 241. Máy đếm lại.
> Mạch: núi lửa xếp thành hình móng ngựa quanh Thái Bình Dương, vì sao thẳng hàng (câu hỏi dẫn) → núi lửa, động đất ở mép mảng → mảng đại dương nặng chìm xuống, tạo rãnh → nước mang xuống làm đá nóng chảy, mác-ma dâng lên thành hàng núi lửa → mảng chìm bao quanh Thái Bình Dương nên núi lửa cũng bao quanh; động đất cũng ở vành đai; một vài núi lửa nằm xa vành đai (Ha-oai) (trả lời câu hỏi trục). Bỏ Ai-xơ-len và "đá nóng dâng từ sâu" để mỗi câu dưới mười hai từ; chữ Ha-oai chỉ còn một câu, ảnh `read_p5` vẫn khớp.
> Dừng lại nghĩ sau đoạn hai: mảng đại dương gặp lục địa thì mảng nào chìm; đoạn ba trả lời. Không chấm (D6).
> Từ in đậm: Ring of Fire (đoạn một), subduction, trench (đoạn ba), magma (đoạn bốn). `mid-ocean ridge` (bài 2) không in đậm lại; `boundary` và `dense` bỏ.
> Hình: hai ảnh thật (núi lửa hình nón phủ tuyết ở A-lát-xca, dung nham phun ở Ha-oai) và ba sơ đồ giấy cắt (vành đai móng ngựa không bản đồ thật, quả cầu chia mảng, mặt cắt mảng chìm).

### read
id: 4f7d54c9-1717-4cd4-8af3-0036e40c5581
type: read_passage
version: 1
stop.after: 2
stop.question.en: An ocean plate meets a continent. Which one goes down, do you think?
stop.question.vi: Một mảng đại dương gặp một lục địa. Em nghĩ mảng nào sẽ đi xuống?

#### paragraph read_p1
text.en: Mark every active volcano on a globe, and a pattern appears. Many form a giant horseshoe around the Pacific Ocean. It runs from New Zealand to Alaska, then down to Chile. This is the **Ring of Fire**. Why do they line up?
text.vi: Đánh dấu mọi núi lửa đang hoạt động lên quả địa cầu, em thấy một hình mẫu. Nhiều núi lửa xếp thành hình móng ngựa quanh Thái Bình Dương. Nó chạy từ Niu Di-lân tới A-lát-xca, rồi xuống tới Chi-lê. Đó là Vành đai lửa. Vì sao chúng xếp hàng thế?
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang 3:2: một vùng biển xanh lam lớn hình tròn ở giữa khung; quanh mép là các mảnh đất giấy bo tròn tượng trưng màu đất (**không** vẽ đường bờ biển thật, không có châu Á, Đông Nam Á, không bản đồ thật); dọc theo mép đất sát biển, một chuỗi núi lửa giấy nhỏ hình nón chóp đỏ cam xếp thành hình móng ngựa hở ở phía dưới. Không biên giới, không chữ, không mũi tên, không ngọn lửa. Từ khoá tìm ảnh (EN): Ring of Fire horseshoe volcanoes schematic
image.alt.en: A horseshoe of small volcanoes around a big ocean
image.alt.vi: Một hình móng ngựa gồm nhiều núi lửa nhỏ quanh một đại dương lớn
fact.en: The Ring of Fire is about forty thousand kilometres long. That is like going once around Earth!
fact.vi: Vành đai lửa dài khoảng bốn mươi nghìn ki-lô-mét. Dài cỡ một vòng quanh Trái Đất!
> [CẦN KIỂM] (1) Vành đai lửa dài khoảng bốn mươi nghìn ki-lô-mét, có khoảng bốn trăm năm mươi núi lửa, hơn ba phần tư số núi lửa đang hoạt động và đã ngủ của Trái Đất. (2) Chu vi Trái Đất ở xích đạo khoảng bốn mươi nghìn ki-lô-mét. Nguồn (chưa mở): USGS, "Ring of Fire" (Volcano Hazards Program), https://www.usgs.gov/programs/VHP ; NOAA Ocean Exploration, "What is the Ring of Fire?", https://oceanexplorer.noaa.gov/facts/rof.html . `fact` không trùng `fact` thẻ thưởng. Hình là sơ đồ giấy cắt, không phải bản đồ (luật bản đồ Việt Nam, `_topic.md`).

#### paragraph read_p2
text.en: Earth's plates meet along their edges. Most volcanoes and earthquakes happen at these edges. Few happen in the middle of plates. Around the Pacific, plates meet on almost every side. So volcanoes ring the ocean, and the ground shakes often.
text.vi: Các mảng Trái Đất gặp nhau dọc theo mép. Phần lớn núi lửa và động đất xảy ra ở các mép này. Rất ít xảy ra ở giữa mảng. Quanh Thái Bình Dương, các mảng gặp nhau ở gần như mọi phía. Vì vậy núi lửa bao quanh đại dương, và mặt đất hay rung.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang 3:2: Trái Đất theo bộ mảnh chung của Discoverer #7 (không châu lục thật), mặt quả cầu chia thành bảy, tám tấm mảng giấy màu đất khác nhau, mép mảng rõ; dọc theo các mép mảng có những núi lửa nhỏ hình nón chóp đỏ cam và vài vòng gợn sóng kem nhỏ (động đất); giữa các tấm mảng trơn, không có gì. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): globe tectonic plates volcanoes at edges illustration
image.alt.en: A globe split into plates, volcanoes along the edges
image.alt.vi: Quả cầu chia thành nhiều mảng, núi lửa dọc theo mép mảng
> [CẦN KIỂM] Phần lớn núi lửa và động đất ở ranh giới mảng; một số ở giữa mảng (điểm nóng). Nguồn (chưa mở): USGS, "This Dynamic Earth: Plate tectonics and people"; USGS Earthquake Hazards Program. `volcanoes`, `earthquakes` không in đậm (từ core Discoverer).
> Soát K1: câu đầu đoạn hai "Earth's plates meet along their edges", không thuật ngữ (SK-136 bỏ `boundary`, thay bằng "edges", lớp từ bé đã biết). Câu "Few happen in the middle of plates" thay vế "not in the middle" để tránh phủ định; vẫn đúng với [CẦN KIỂM] điểm nóng.

#### think read_think_ocean
label.en: The ocean plate sinks under
label.vi: Mảng đại dương chìm xuống dưới
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung tròn trên nền giấy điệp, mặt cắt: mảng đại dương xám xanh sẫm (trái) uốn cong lao xuống dưới mảng lục địa nâu đất (phải); nước biển xanh lam phía trên bên trái. Ba lựa chọn Dừng lại nghĩ cùng khung, cùng hai mảng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): ocean plate sinking under continent diagram
image.alt.en: The dark ocean plate bending down under the land
image.alt.vi: Mảng đại dương sẫm màu uốn xuống dưới đất liền

#### think read_think_land
label.en: The continent sinks under
label.vi: Lục địa chìm xuống dưới
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung: mảng lục địa nâu đất uốn cong lao xuống dưới mảng đại dương xám xanh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): continent sinking under ocean plate illustration
image.alt.en: The brown land plate bending down under the ocean plate
image.alt.vi: Mảng đất liền nâu uốn xuống dưới mảng đại dương

#### think read_think_stop
label.en: Neither, they both stop
label.vi: Không mảng nào, cả hai dừng lại
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung: hai mảng chạm mép nhau, cả hai nằm phẳng, không mảng nào đi xuống. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): two plates touching flat illustration
image.alt.en: Two plates touching edge to edge, both flat
image.alt.vi: Hai mảng chạm mép nhau, cả hai nằm phẳng
> Ba hình là kết quả, không chấm; đoạn ba trả lời. Câu hỏi hai câu, sáu và bảy từ; lựa chọn dài nhất năm từ. Bé dùng lại ý "đá nặng chìm" (bài 1 đoạn bốn: đá nguội nặng hơn, chìm) để đoán.

#### paragraph read_p3
text.en: Ocean plates are made of heavy rock. An ocean plate can meet a lighter plate. Then it bends and slides underneath. This sinking is called **subduction**. Where the plate dives down, the sea floor forms a deep **trench**.
text.vi: Mảng đại dương làm bằng đá nặng. Một mảng đại dương có thể gặp một mảng nhẹ hơn. Khi đó nó uốn cong và trượt xuống bên dưới. Sự chìm xuống này gọi là sự hút chìm. Ở chỗ mảng lao xuống, đáy biển tạo thành một rãnh sâu.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang 3:2, mặt cắt (cùng bộ màu lớp chủ đề): bên trái là biển xanh lam trên mảng đại dương xám xanh sẫm; mảng này uốn cong và chúi xuống dưới mảng lục địa nâu đất bên phải; ngay chỗ gặp nhau, đáy biển khoét thành một rãnh hẹp, sâu, tối; bên dưới là lớp manti đỏ cam đất. Mảng đang chìm có hai bản mờ phía sau để gợi hướng. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): subduction zone trench cross-section diagram
image.alt.en: An ocean plate sliding under land, making a trench
image.alt.vi: Mảng đại dương trượt xuống dưới đất liền, tạo rãnh sâu
> [CẦN KIỂM] Thạch quyển đại dương đặc hơn thạch quyển lục địa nên chìm xuống ở đới hút chìm; rãnh đại dương hình thành ở chỗ mảng bắt đầu chìm. Nguồn (chưa mở): USGS, "This Dynamic Earth: Understanding plate motions" (Oceanic-continental convergence); NOAA Ocean Exploration, "What is an ocean trench?". Thuật ngữ VI "sự hút chìm" (cần người duyệt chuyên môn xác nhận cách gọi cho trẻ).

#### paragraph read_p4
text.en: As the plate sinks, it carries sea water down with it. Deep below, the water helps hot mantle rock melt. The melted rock is called **magma**. Magma is lighter than the rock around it, so it rises. Where it breaks through, a line of volcanoes grows.
text.vi: Khi mảng chìm xuống, nó mang theo nước biển xuống cùng. Ở dưới sâu, nước làm đá manti nóng chảy ra. Đá nóng chảy ấy gọi là mác-ma. Mác-ma nhẹ hơn đá xung quanh, nên nó dâng lên. Ở chỗ nó trồi lên, một hàng núi lửa mọc lên.
image.brief: [ảnh] Một núi lửa hình nón cân đối phủ tuyết ở chuỗi đảo A-lê-út, A-lát-xca (ví dụ núi Shishaldin hay Pavlof), có thể có làn hơi trắng mỏng trên đỉnh, biển hay đồng cỏ phía trước (USGS, Đài quan sát núi lửa A-lát-xca, phạm vi công cộng). Không người, không nhà, không chữ, không logo. Từ khoá tìm ảnh (EN): Shishaldin volcano snow cone USGS AVO
image.alt.en: A snowy, cone-shaped volcano with a thin plume
image.alt.vi: Một núi lửa hình nón phủ tuyết, có làn hơi mỏng
> [CẦN KIỂM] Mảng chìm mang nước xuống; ở độ sâu khoảng một trăm ki-lô-mét nước thoát ra, làm hạ nhiệt độ nóng chảy của đá manti phía trên (nóng chảy nhờ thêm nước); mác-ma nhẹ hơn nên dâng lên, tạo cung núi lửa song song với rãnh. Nguồn (chưa mở): USGS, "How Volcanoes Work" / "This Dynamic Earth"; NOAA Ocean Exploration, "Ring of Fire". `volcanoes` không in đậm (từ core Discoverer); SK-136: `magma` in đậm một lần ở câu ba, sau lời tả "melted rock".
> Soát K1: câu đầu đoạn bốn "As the plate sinks, it carries sea water down with it" không thuật ngữ; `magma` đứng sau "The melted rock". K15: bốn câu sự kiện (mảng mang nước xuống; nước làm đá chảy; mác-ma nhẹ nên dâng; hàng núi lửa mọc) và một câu đỡ. [CẦN KIỂM] "Water helps hot mantle rock melt": nước hạ nhiệt độ nóng chảy của đá, cách nói gọn cho trẻ.

#### paragraph read_p5
text.en: Sinking plates ring the Pacific, so volcanoes ring it too. Earthquakes shake the ring too, as the plates grind past each other. Most of the world's earthquakes happen there. A few volcanoes, like Hawaii's, sit far from the ring.
text.vi: Các mảng chìm bao quanh Thái Bình Dương, nên núi lửa cũng bao quanh nó. Động đất cũng làm rung Vành đai lửa, khi các mảng cọ vào nhau. Phần lớn các trận động đất trên thế giới xảy ra ở đó. Một vài núi lửa, như ở Ha-oai, nằm xa vành đai.
image.brief: [ảnh] Dung nham phun thành vòi sáng từ khe nứt trên sườn một núi lửa thoải ở Ha-oai (khe nứt 3 trong đợt phun Mauna Loa năm hai nghìn không trăm hai mươi hai), chụp từ xa, ban ngày (USGS, Đài quan sát núi lửa Ha-oai, phạm vi công cộng). Không người, không nhà, không đường, không chữ. **Khác** ảnh `lava`, Kīlauea khe nứt 8 của Scientist #2 bài 2. Từ khoá tìm ảnh (EN): Mauna Loa 2022 fissure eruption USGS
image.alt.en: Bright lava fountains on a wide, gentle volcano
image.alt.vi: Vòi dung nham sáng rực trên một núi lửa thoải và rộng
> [CẦN KIỂM] (1) Khoảng chín mươi phần trăm số trận động đất xảy ra dọc Vành đai lửa (USGS). (2) Ha-oai nằm trên điểm nóng (chùm manti), giữa mảng Thái Bình Dương, xa vành đai; chữ cho trẻ chỉ nói "far from the ring", không giải thích điểm nóng. Nguồn (chưa mở): USGS, "Ring of Fire"; USGS HVO, "Hawaiian hotspot". "Grind past each other" là cách nói gọn, không dạy cơ chế đứt gãy (bài 5). SK-136 bỏ câu Ai-xơ-len và câu "hot rock rising from deep below" (K8, mười hai từ mỗi câu).
> Soát K5: câu đầu đoạn năm trả lời trục "Why do volcanoes form a ring around the Pacific?" (mảng chìm bao quanh, nên núi lửa bao quanh). Soát K16 (vòng 2, 08/12): bỏ số "nine in every ten" khỏi đoạn năm (số không mốc); chữ thành "Most of the world's earthquakes happen there", số chín mươi phần trăm còn ở [CẦN KIỂM] trên.

### new_words
id: 4b154259-4080-43c2-a31f-fb24e7e12ca2
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: ring_of_fire, subduction, trench, magma

## Chơi

> Xếp tầng `arrange_board` / `stack` (khớp `thinking_tool: layer`): "bên dưới một ngọn núi lửa ở Vành đai lửa có gì", từ trên xuống. Năm tầng, ô một đặt sẵn (núi lửa), bé đặt bốn thẻ: túi mác-ma → đá manti đang nóng chảy → mảng đại dương đang chìm → lớp manti sâu chảy chậm. Chế độ `check_all`.
> Năm thẻ giấy cắt cùng nền (một kiểu hình, vuông một trên một), bộ màu lớp chung của chủ đề; không nhãn tầng (lộ đáp án). Nền `background_image` khung năm trên sáu là năm dải ngang từ xanh trời nhạt ở trên tới đỏ cam đất ở dưới, không lộ thứ tự thẻ. Ráp xong là một mặt cắt dọc của ý chính ba.
> [CẦN KIỂM] Thứ tự theo chiều sâu dưới một núi lửa vòng cung: núi lửa → buồng mác-ma (vài ki-lô-mét) → nêm manti đang nóng chảy (vài chục ki-lô-mét) → mặt trên mảng chìm (khoảng một trăm ki-lô-mét) → manti sâu hơn. Nguồn (chưa mở): USGS, "This Dynamic Earth" (sơ đồ đới hút chìm). Người duyệt chuyên môn xem cách đơn giản hoá.

### arrange
id: a033e8df-5864-413b-be65-55288c0861ac
type: arrange_board
version: 1
layout: stack
prompt.en: What lies under a volcano on the Ring of Fire? Start at the top.
prompt.vi: Bên dưới một núi lửa ở Vành đai lửa có gì? Em bắt đầu từ trên cùng nhé.
fixed: arrange_s1
background_image.brief: [hình vẽ] Nền giấy cắt style E (SK-104), khung năm trên sáu, năm dải ngang cao bằng nhau xếp từ trên xuống: xanh trời nhạt, nâu đất nhạt, đỏ nâu, xám xanh, đỏ cam đất; mép các dải hơi gợn như lớp đá. Không vật, không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): layered earth cross-section background
background_image.alt.en: Five bands of colour, from sky to deep rock
background_image.alt.vi: Năm dải màu, từ bầu trời xuống đá sâu
messages.start.en: The volcano is set at the top. What lies beneath it?
messages.start.vi: Núi lửa đã đặt sẵn ở trên cùng. Bên dưới nó có gì?
messages.done.en: Yes! The sinking plate helps rock melt, and magma rises to the volcano.
messages.done.vi: Đúng rồi! Mảng đang chìm giúp đá nóng chảy, và mác-ma dâng lên núi lửa.

#### slot arrange_s1
answer: arrange_volcano

#### slot arrange_s2
answer: arrange_chamber

#### slot arrange_s3
answer: arrange_melting

#### slot arrange_s4
answer: arrange_slab

#### slot arrange_s5
answer: arrange_deep

#### card arrange_volcano
label.en: A volcano
label.vi: Núi lửa
image.brief: [hình vẽ] Giấy cắt style E (SK-104), thẻ vuông nền giấy kem: một núi lửa hình nón chóp tuyết trắng, một làn hơi trắng mỏng trên đỉnh. Năm thẻ cùng nền, vật cùng cỡ trên thẻ. Không mũi tên, không chữ, không ngọn lửa. Từ khoá tìm ảnh (EN): snowy volcano cone illustration
image.alt.en: A snow-capped volcano with a thin puff of steam
image.alt.vi: Một núi lửa chóp tuyết có làn hơi mỏng

#### card arrange_chamber
label.en: A pocket of magma
label.vi: Túi mác-ma
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng nền: một khối đá xám nâu, giữa có một túi mác-ma cam đỏ sáng hình giọt nước. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): magma pocket in rock illustration
image.alt.en: A glowing orange pocket inside grey rock
image.alt.vi: Một túi cam sáng rực trong đá xám
feedback.en: Magma gathers here, close under the volcano.
feedback.vi: Mác-ma tụ lại ở đây, ngay dưới núi lửa.

#### card arrange_melting
label.en: Mantle rock starting to melt
label.vi: Đá manti bắt đầu nóng chảy
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng nền: một khối đá đỏ nâu sẫm lấm tấm nhiều giọt cam nhỏ đang tụ lại. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): partially molten rock droplets illustration
image.alt.en: Dark red rock with small orange drops of melt
image.alt.vi: Đá đỏ sẫm lấm tấm những giọt cam nóng chảy
feedback.en: Water from the plate below helps this rock melt.
feedback.vi: Nước từ mảng bên dưới giúp đá này nóng chảy.

#### card arrange_slab
label.en: The sinking ocean plate
label.vi: Mảng đại dương đang chìm
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng nền: một tấm mảng xám xanh sẫm nằm chéo chúi xuống, mặt trên có một dải đáy biển sẫm và vài giọt nước xanh lam nhỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): sinking oceanic plate slab illustration
image.alt.en: A slanted grey-blue slab with drops of water
image.alt.vi: Một tấm mảng xám xanh nằm chéo, có giọt nước
feedback.en: This plate dives down, carrying sea water with it.
feedback.vi: Mảng này lao xuống, mang theo nước biển.

#### card arrange_deep
label.en: Deep, flowing mantle
label.vi: Lớp manti sâu
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng nền: một khối đá đỏ cam đất có dải vòng cong mềm. **Khác** thẻ `arrange_flowing` của bài 1 (dải vòng thay cho vân trườn, màu sẫm hơn). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): deep mantle rock swirling illustration
image.alt.en: Red-orange rock with slow, looping bands
image.alt.vi: Đá đỏ cam có những dải vòng chậm
feedback.en: This hot rock lies deepest of all here.
feedback.vi: Đá nóng này nằm sâu nhất ở đây.
> `feedback` nói vật đó là gì hay vì sao, không nói tầng số mấy. `prompt` mười ba từ (hai câu), `start` mười từ, `done` mười ba từ; `feedback` dài nhất chín từ.

## Quiz

> Hình tư duy: layer (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `single_choice` bốn lựa chọn (q1, q5), `multi_choice` (q2, một đáp án đúng), `fill_blank_bank` (q3), `true_false` (q4; q6 lời Na). Một câu misconception: q6 `volcanoes_anywhere`.
> Dãy format sc, mc, fbb, tf, sc, tf khác bài 3 (fbb, sc, tf, os, sc, tf); bài 5 (người B) không được trùng dãy này.
> Kiểu hình: q1, q2, q3, q5 toàn giấy cắt; q4 một ảnh thật; q6 một hình giấy cắt.

### q1
id: 972909eb-3d72-444e-bae0-bd81c2dcb15f
format: single_choice
version: 1
dok: 1
prompt.en: Where do most volcanoes and earthquakes happen?
prompt.vi: Phần lớn núi lửa và động đất xảy ra ở đâu?
image.brief: Dùng lại hình `read_p2`.
image.alt.en: A globe split into plates, volcanoes along the edges
image.alt.vi: Quả cầu chia thành nhiều mảng, núi lửa dọc theo mép mảng
hint.en: Think about the edges of the plates.
hint.vi: Em nghĩ tới mép của các mảng.
explanation_correct.en: Yes. Most volcanoes and earthquakes happen where plates meet.
explanation_correct.vi: Đúng rồi. Phần lớn núi lửa và động đất xảy ra ở nơi các mảng gặp nhau.
explanation_wrong.en: The answer is where plates meet, at their edges.
explanation_wrong.vi: Đáp án là nơi các mảng gặp nhau, ở mép các mảng.
> Soát K10: dựa trên đoạn hai. Đếm từ EN: hint 7; đúng 1 · 9; sai 9.
> Bốn lựa chọn giấy cắt **mới**, khung dọc 4:5, cùng một quả cầu chia mảng (bộ mảnh Discoverer #7, không châu lục thật), chỉ khác chỗ đặt các chấm núi lửa. Hình câu hỏi app ẩn.

#### option q1_boundaries
correct: true
label.en: Where plates meet
label.vi: Nơi các mảng gặp nhau
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung dọc 4:5: quả cầu chia năm, sáu tấm mảng giấy màu đất; các chấm đỏ cam nhỏ xếp dọc theo mép mảng. Bốn lựa chọn cùng quả cầu, chỉ khác chỗ chấm. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dots along plate boundaries globe illustration
image.alt.en: Red dots lined up along the edges of plates
image.alt.vi: Chấm đỏ xếp dọc theo mép các mảng

#### option q1_middle
correct: false
feedback.en: The middle of a plate is mostly quiet. The action is at the edges.
feedback.vi: Phần giữa mảng phần lớn yên tĩnh. Mọi chuyện xảy ra ở mép mảng.
label.en: In the middle of plates
label.vi: Ở giữa các mảng
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng quả cầu: mỗi tấm mảng có một cụm chấm đỏ cam ở chính giữa, mép mảng trống. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dots in middle of plates globe illustration
image.alt.en: Red dots grouped in the middle of each plate
image.alt.vi: Chấm đỏ tụ ở giữa mỗi mảng

#### option q1_poles
correct: false
feedback.en: The poles have few volcanoes. Most are where plates meet.
feedback.vi: Vùng cực có rất ít núi lửa. Phần lớn ở nơi các mảng gặp nhau.
label.en: Only near the North and South Poles
label.vi: Chỉ ở gần Bắc Cực và Nam Cực
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng quả cầu: chấm đỏ cam chỉ ở chóp trên và chóp dưới quả cầu. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dots at poles globe illustration
image.alt.en: Red dots only at the top and bottom
image.alt.vi: Chấm đỏ chỉ ở chóp trên và chóp dưới

#### option q1_everywhere
correct: false
feedback.en: They are not spread evenly. They gather along plate edges.
feedback.vi: Chúng không rải đều. Chúng tụ lại dọc theo mép mảng.
label.en: Spread evenly everywhere
label.vi: Rải đều khắp nơi
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng quả cầu: chấm đỏ cam rải đều khắp mặt quả cầu, không theo mép nào. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): evenly scattered dots globe illustration
image.alt.en: Red dots scattered evenly all over the globe
image.alt.vi: Chấm đỏ rải đều khắp quả cầu

### q2
id: d449694f-b45c-4a28-9cf3-4ad9a6c80929
format: multi_choice
version: 1
dok: 2
prompt.en: Which picture shows subduction?
prompt.vi: Hình nào cho thấy sự hút chìm?
instruction.en: Pick the right answer or answers.
instruction.vi: Em chọn đáp án đúng (có thể nhiều hơn một).
> version giữ 1 (SK-167): chỉ đổi `instruction` (câu có một đáp án đúng, không báo trước số đáp án); lựa chọn, đáp án, điều hỏi giữ nguyên.
image.brief: Dùng lại hình `read_think_ocean`.
image.alt.en: The dark ocean plate bending down under the land
image.alt.vi: Mảng đại dương sẫm màu uốn xuống dưới đất liền
hint.en: Look for a plate that sinks beneath another plate.
hint.vi: Em tìm mảng chìm xuống dưới một mảng khác.
explanation_correct.en: Yes. A heavy ocean plate sinks beneath another plate, so this is subduction.
explanation_correct.vi: Đúng rồi. Một mảng đại dương nặng chìm xuống dưới một mảng khác, nên đây là sự hút chìm.
> Soát K10: dựa trên đoạn ba. Đếm từ EN: hint 9; đúng 1 · 10; sai 11; feedback dài nhất 12. `dense` bỏ, đổi sang "heavy" như đoạn ba.
explanation_wrong.en: Only one picture shows a plate sinking under another plate.
explanation_wrong.vi: Chỉ một hình cho thấy một mảng chìm xuống dưới mảng khác.
> DOK 2: áp từ `subduction` vào bốn kiểu mảng gặp nhau (đoạn ba; bài 2 sống núi). `multi_choice` một đáp án đúng (`_topic.md`: bài 1 hai, bài 2 ba, bài 4 một; SK-047 giữ `instruction` chung). Bốn lựa chọn giấy cắt khung dọc 4:5, cùng khối mặt cắt hai mảng, chỉ khác cách hai mảng gặp nhau. Hình câu hỏi là lựa chọn Dừng lại nghĩ (không là lựa chọn câu này); app ẩn.

#### option q2_under
correct: true
label.en: An ocean plate sliding under land
label.vi: Mảng đại dương trượt xuống dưới đất liền
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung dọc 4:5, khối mặt cắt: mảng xám xanh sẫm (trái) chúi xuống dưới mảng nâu đất (phải), một rãnh hẹp ở chỗ gặp. Bốn lựa chọn cùng khối mặt cắt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): subduction block diagram illustration
image.alt.en: A dark plate diving under a brown plate
image.alt.vi: Mảng sẫm lao xuống dưới mảng nâu

#### option q2_apart
correct: false
feedback.en: That is a mid-ocean ridge, where new sea floor forms.
feedback.vi: Đó là sống núi giữa đại dương, nơi đáy biển mới sinh ra.
label.en: Two plates pulling apart
label.vi: Hai mảng tách xa nhau
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khối: hai mảng tách nhau, giữa có dải cam dâng lên và một gờ núi ngầm thấp. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): divergent plates block diagram illustration
image.alt.en: Two plates moving apart, with hot rock between
image.alt.vi: Hai mảng tách nhau, đá nóng dâng lên ở giữa

#### option q2_past
correct: false
feedback.en: Here the plates slide past each other, but neither one sinks.
feedback.vi: Ở đây hai mảng trượt ngang qua nhau, nhưng không mảng nào chìm.
label.en: Two plates sliding side by side
label.vi: Hai mảng trượt ngang qua nhau
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khối nhưng nhìn chéo từ trên: hai mảng nằm cạnh nhau, đường ranh thẳng, một hàng cây bị lệch ngang qua đường ranh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): transform boundary block diagram illustration
image.alt.en: Two plates side by side, a row of trees offset
image.alt.vi: Hai mảng nằm cạnh nhau, hàng cây bị lệch

#### option q2_still
correct: false
feedback.en: Nothing is sinking here, so this is not subduction.
feedback.vi: Ở đây không có gì chìm xuống, nên đây không phải sự hút chìm.
label.en: One plate lying flat and still
label.vi: Một mảng nằm phẳng, đứng yên
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khối: một mảng liền nằm phẳng, không có ranh giới, mặt trên có đồi thấp. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): single flat plate block diagram illustration
image.alt.en: One flat plate with low hills and no edges
image.alt.vi: Một mảng phẳng có đồi thấp, không có mép gặp

### q3
id: b05666b8-9683-450e-b39e-8d3a4be01052
format: fill_blank_bank
version: 2
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `arrange_volcano`.
image.alt.en: A snow-capped volcano with a thin puff of steam
image.alt.vi: Một núi lửa chóp tuyết có làn hơi mỏng
sentence.en: A long, deep {1} in the sea floor shows where a plate is sinking.
sentence.vi: Một {1} dài và sâu dưới đáy biển cho thấy nơi một mảng đang chìm xuống.
answers: q3_trench
hint.en: Think about the shape of the sea floor where a plate dives down.
hint.vi: Em nghĩ tới hình dạng đáy biển ở chỗ một mảng lao xuống.
explanation_correct.en: Yes. The plate bends as it sinks, so the sea floor dips into a trench.
explanation_correct.vi: Đúng rồi. Mảng uốn cong khi chìm, nên đáy biển lõm xuống thành rãnh.
explanation_wrong.en: The word is trench. It is a deep dip where a plate sinks.
explanation_wrong.vi: Từ cần điền là rãnh đại dương. Đó là chỗ trũng sâu nơi một mảng chìm.
> Soát K10: dựa trên đoạn ba. SK-136: đổi thẻ `crater` (từ Discoverer, K14 coi là từ mới) thành `hill` (từ thường) nên `version` 2; hình thẻ `q3_crater` bỏ, thẻ `q3_hill` vẽ mới. Đếm từ EN: câu 14; hint 11; đúng 1 · 9; sai 11; feedback dài nhất 9.
> Câu Từ mới (SK-047), DOK 2: ô trống là từ core `trench`; bé phân biệt rãnh với sống núi (bài 2) và đồi (nhô lên, không trũng). Câu không chứa gốc từ. Bốn thẻ là danh từ chỉ địa hình, cùng là giấy cắt. Hình câu hỏi là thẻ Chơi ô mốc; app ẩn.

#### bank q3_trench
label.en: trench
label.vi: rãnh đại dương
image.brief: Dùng lại hình `read_p3`.
image.alt.en: An ocean plate sliding under land, making a trench
image.alt.vi: Mảng đại dương trượt xuống dưới đất liền, tạo rãnh sâu

#### bank q3_ridge
label.en: ridge
label.vi: sống núi
feedback.en: A ridge is where plates pull apart. It rises up, not down.
feedback.vi: Sống núi là nơi các mảng tách nhau. Nó nhô lên, không trũng xuống.
image.brief: Dùng lại hình `q2_ridge` ở bài `trai-dat-chuyen-dong/cac-mang-troi-cham`.
image.alt.en: A low chain of mountains under the sea
image.alt.vi: Một dãy núi thấp dưới đáy biển

#### bank q3_hill
label.en: hill
label.vi: đồi
feedback.en: A hill rises up from the land. It is not a dip.
feedback.vi: Đồi nhô lên từ mặt đất. Nó không phải chỗ trũng.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), thẻ từ: một quả đồi tròn phủ cỏ xanh dưới trời xanh nhạt, có một cây nhỏ trên đỉnh. Cùng kiểu thẻ từ với `q3_valley`. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): green grassy hill illustration
image.alt.en: A round green hill with one small tree
image.alt.vi: Một quả đồi tròn xanh cỏ có một cây nhỏ

#### bank q3_valley
label.en: valley
label.vi: thung lũng
feedback.en: A valley is low land between hills, usually on dry land.
feedback.vi: Thung lũng là vùng đất thấp giữa các đồi, thường ở trên cạn.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), thẻ từ: một thung lũng xanh giữa hai sườn đồi, có dòng sông nhỏ xanh lam ở đáy. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): green river valley illustration
image.alt.en: A green valley with a small river
image.alt.vi: Một thung lũng xanh có dòng sông nhỏ

### q4
id: 490dc12c-58c0-4d46-bca6-861f55cc8bfd
format: true_false
version: 1
dok: 2
prompt.en: Ring of Fire volcanoes get their magma from rock above a sinking plate.
prompt.vi: Núi lửa ở Vành đai lửa lấy mác-ma từ đá nằm trên một mảng đang chìm.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A snowy, cone-shaped volcano with a thin plume
image.alt.vi: Một núi lửa hình nón phủ tuyết, có làn hơi mỏng
answer: true
hint.en: Think about where the water from the sinking plate goes.
hint.vi: Em nghĩ xem nước từ mảng đang chìm đi đâu.
explanation_correct.en: Yes. The sinking plate carries water down, so the rock above it melts more easily.
explanation_correct.vi: Đúng rồi. Mảng đang chìm mang nước xuống, nên đá phía trên dễ nóng chảy hơn.
explanation_wrong.en: It is true. Rock above the sinking plate melts, and the magma rises.
explanation_wrong.vi: Câu này đúng. Đá phía trên mảng đang chìm nóng chảy, và mác-ma dâng lên.
feedback_false.en: The magma really does come from rock above the sinking plate.
feedback_false.vi: Mác-ma đúng là đến từ đá phía trên mảng đang chìm.
> DOK 2: nối đoạn ba (mảng chìm) và đoạn bốn (nước giúp đá nóng chảy) vào một núi lửa cụ thể; giống Chơi nhưng hỏi bằng lời, không xếp tầng.

### q5
id: f421c64c-d1df-4ae3-8209-4bd1fd0bb632
format: single_choice
version: 1
dok: 3
prompt.en: A line of volcanoes runs along a coast, next to a deep ocean trench. What is the best explanation?
prompt.vi: Một hàng núi lửa chạy dọc bờ biển, cạnh một rãnh đại dương sâu. Lời giải thích đúng nhất là gì?
image.brief: Dùng lại hình `arrange_slab`.
image.alt.en: A slanted grey-blue slab with drops of water
image.alt.vi: Một tấm mảng xám xanh nằm chéo, có giọt nước
hint.en: A trench and a line of volcanoes often go together. Why?
hint.vi: Rãnh đại dương và hàng núi lửa thường đi cùng nhau. Vì sao?
explanation_correct.en: Yes. A sinking plate makes the trench, and helps rock melt for the volcanoes.
explanation_correct.vi: Đúng rồi. Mảng đang chìm tạo ra rãnh, và giúp đá nóng chảy cho núi lửa.
explanation_wrong.en: An ocean plate is sinking there. That makes both the trench and the volcanoes.
explanation_wrong.vi: Ở đó một mảng đại dương đang chìm. Việc đó tạo ra cả rãnh lẫn núi lửa.
> DOK 3 "chọn lời giải thích đúng nhất cho một bằng chứng": bé nối hai dấu hiệu (rãnh, hàng núi lửa) với một nguyên nhân (đoạn ba, bốn) và loại nhầm lẫn với sống núi (bài 2). Bốn lựa chọn giấy cắt khung dọc 4:5, cùng mặt cắt một bờ biển có hàng núi lửa và rãnh, chỉ khác điều xảy ra bên dưới. Hình câu hỏi app ẩn. Câu hỏi hai câu, mười bốn và năm từ.

#### option q5_sinking
correct: true
label.en: An ocean plate is sinking under the land
label.vi: Một mảng đại dương đang chìm xuống dưới đất liền
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung dọc 4:5, mặt cắt: biển và rãnh sâu bên trái, đất liền có hàng núi lửa nhỏ bên phải; bên dưới, mảng đại dương xám xanh chúi xuống dưới đất liền, phía trên nó có giọt cam dâng lên về phía núi lửa. Bốn lựa chọn cùng mặt cắt phía trên mặt đất. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): subduction volcanic arc cross-section illustration
image.alt.en: A sinking plate under a coast with volcanoes
image.alt.vi: Mảng đang chìm dưới một bờ biển có núi lửa

#### option q5_seawater
correct: false
feedback.en: Sea water is cold. It only helps rock melt once a plate carries it deep.
feedback.vi: Nước biển lạnh. Nó chỉ giúp đá nóng chảy khi bị mảng mang xuống thật sâu.
label.en: Sea water is heating the rock
label.vi: Nước biển làm đá nóng lên
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng mặt cắt trên mặt đất; bên dưới chỉ có nước biển xanh lam thấm xuống thành những dải nước dưới chân núi lửa, không có mảng chìm. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): seawater seeping under volcanoes illustration
image.alt.en: Sea water seeping under the coast, no sinking plate
image.alt.vi: Nước biển thấm dưới bờ biển, không có mảng chìm

#### option q5_apart
correct: false
feedback.en: Plates pulling apart make a ridge, not a deep trench beside volcanoes.
feedback.vi: Hai mảng tách nhau tạo ra sống núi, không phải rãnh sâu cạnh núi lửa.
label.en: Two plates are pulling apart
label.vi: Hai mảng đang tách xa nhau
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng mặt cắt trên mặt đất; bên dưới, hai mảng tách nhau ngay dưới bờ biển, một dải cam dâng lên ở giữa. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): plates pulling apart under coast illustration
image.alt.en: Two plates pulling apart under the coast
image.alt.vi: Hai mảng tách nhau dưới bờ biển

#### option q5_dug
correct: false
feedback.en: Volcanoes build land up. The trench forms where a plate dives down.
feedback.vi: Núi lửa bồi đắp đất lên cao. Rãnh hình thành ở nơi mảng lao xuống.
label.en: The volcanoes dug out the trench
label.vi: Núi lửa đã đào ra rãnh
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng mặt cắt trên mặt đất; bên dưới, đất đá đổ thành đống từ rãnh về phía núi lửa như bị xúc lên, không có mảng chìm. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): trench dug by volcanoes illustration
image.alt.en: Rock heaped from the trench towards the volcanoes
image.alt.vi: Đất đá dồn từ rãnh về phía núi lửa

### q6
id: 089680c7-80aa-4703-b92e-29284323784b
format: true_false
version: 1
dok: 3
misconception: volcanoes_anywhere
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Volcanoes and earthquakes can pop up anywhere on Earth, just by chance.
statement.vi: Núi lửa và động đất có thể xuất hiện ở bất cứ đâu trên Trái Đất, hoàn toàn ngẫu nhiên.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A horseshoe of small volcanoes around a big ocean
image.alt.vi: Một hình móng ngựa gồm nhiều núi lửa nhỏ quanh một đại dương lớn
hint.en: Think about the pattern of volcanoes around the Pacific.
hint.vi: Em nghĩ tới hình mẫu núi lửa quanh Thái Bình Dương.
explanation_correct.en: Most volcanoes and earthquakes form where plates meet, so they follow a pattern.
explanation_correct.vi: Phần lớn núi lửa và động đất hình thành ở nơi các mảng gặp nhau, nên chúng theo một hình mẫu.
explanation_wrong.en: It is false. Volcanoes and earthquakes gather along plate edges, like the Ring of Fire.
explanation_wrong.vi: Câu này sai. Núi lửa và động đất tụ lại dọc mép các mảng, như Vành đai lửa.
> Soát K10: dựa trên đoạn một, hai (hình móng ngựa, núi lửa ở mép mảng). Đếm từ EN: lời Na 12; hint 9; đúng 8 · 4; sai 3 · 12; feedback 3 · 10. Ngoại lệ Ha-oai (đoạn năm) không làm Na đúng: một câu nói núi lửa ấy "far from the ring", không nói "ngẫu nhiên".
feedback_true.en: Look at the horseshoe. Volcanoes gather where plates meet, not by chance.
feedback_true.vi: Em nhìn hình móng ngựa. Núi lửa tụ ở nơi các mảng gặp nhau, không phải ngẫu nhiên.
> DOK 3: bắt lỗi lời Na (ý sai `volcanoes_anywhere`), dùng hình mẫu đoạn một và quy luật đoạn hai. Ngoại lệ Ha-oai (đoạn năm) không làm Na đúng: vẫn có lý do (đá nóng dâng lên), không ngẫu nhiên. `explanation_correct` đứng một mình (thẻ ôn), mười một từ.

## Câu hỏi mở

> Câu "Vì sao…" (DOK 3), nối ý chính hai (mảng đại dương chìm) với ý chính ba (nước giúp đá nóng chảy, mác-ma dâng lên) và hình mẫu đoạn một. Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: 6110efa2-fcaf-4536-bfae-d1168a46d526
type: open_response
version: 1
dok: 3
prompt.en: Why are there so many volcanoes around the edge of the Pacific Ocean?
prompt.vi: Vì sao có rất nhiều núi lửa quanh mép Thái Bình Dương?
image.brief: [hình vẽ] Giấy cắt style E (SK-104), hai khung cạnh nhau: khung trái là hình móng ngựa núi lửa quanh biển như `read_p1` (thu nhỏ); khung phải là mặt cắt một mép biển: mảng đại dương chúi xuống dưới đất liền có một núi lửa. Không mũi tên, không chữ, không dấu hỏi, không bản đồ thật. Từ khoá tìm ảnh (EN): Ring of Fire and subduction side by side illustration
image.alt.en: A ring of volcanoes and a plate sinking below
image.alt.vi: Vòng núi lửa và một mảng đang chìm xuống
hints.1.en: Think about what happens where an ocean plate meets another plate.
hints.1.vi: Em nghĩ xem điều gì xảy ra ở nơi một mảng đại dương gặp mảng khác.
hints.2.en: Think about what the water carried down does to the rock.
hints.2.vi: Em nghĩ xem nước bị mang xuống làm gì với đá.
sample.en: Around the Pacific, ocean plates sink under other plates. The sinking plates carry water down, which helps mantle rock melt. The magma rises and builds volcanoes.
sample.vi: Quanh Thái Bình Dương, các mảng đại dương chìm xuống dưới những mảng khác. Mảng đang chìm mang nước xuống, giúp đá manti nóng chảy. Mác-ma dâng lên và dựng nên núi lửa.
> Câu hỏi mười ba từ; câu mẫu hai mươi bảy từ (giới hạn bốn mươi). Hình là hai điều bé đã thấy (vành đai, mặt cắt), không phải lý do.

#### point open_sink
text.en: Ocean plates sink under others
text.vi: Mảng đại dương chìm dưới mảng khác

#### point open_water
text.en: Water helps rock melt
text.vi: Nước giúp đá nóng chảy

#### point open_rise
text.en: Magma rises into volcanoes
text.vi: Mác-ma dâng lên thành núi lửa

## Từ vựng

> Bốn từ core (Ring of Fire, subduction, trench, magma), cả bốn in đậm một lần ở phần Đọc. SK-136: bỏ `boundary` (vocab id 75956788 bỏ; chữ "edges"); thêm `magma` (id để trống) vì K14 coi từ Discoverer là chưa học ở Scientist. `volcano`, `lava`, `earthquake` không lặp; `mid-ocean ridge` (bài 2) không lặp.

### ring_of_fire
id: aa80f8e4-ba85-442a-81d5-5eb7a21d72e0
tier: core
term.en: Ring of Fire
term.vi: Vành đai lửa
example.en: Japan, Alaska and Chile all lie on the Ring of Fire.
example.vi: Nhật Bản, A-lát-xca và Chi-lê đều nằm trên Vành đai lửa.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A horseshoe of small volcanoes around a big ocean
image.alt.vi: Một hình móng ngựa gồm nhiều núi lửa nhỏ quanh một đại dương lớn

### subduction
id: 8fb8f4d9-c896-421e-920c-b8c6f8f22d01
tier: core
term.en: subduction
term.vi: sự hút chìm
example.en: Subduction carries old sea floor back down into the mantle.
example.vi: Sự hút chìm đưa đáy biển cũ trở xuống lớp manti.
image.brief: Dùng lại hình `arrange_slab`.
image.alt.en: A slanted grey-blue slab with drops of water
image.alt.vi: Một tấm mảng xám xanh nằm chéo, có giọt nước

### trench
id: 02e6a0d2-aa07-4861-a406-9e3cb1fed6b4
tier: core
term.en: trench
term.vi: rãnh đại dương
example.en: A trench is a long, narrow dip in the sea floor.
example.vi: Rãnh đại dương là một chỗ trũng dài và hẹp dưới đáy biển.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: An ocean plate sliding under land, making a trench
image.alt.vi: Mảng đại dương trượt xuống dưới đất liền, tạo rãnh sâu

### magma
id: 66bc2d7f-16df-49b2-88c9-8050c027532b
tier: core
term.en: magma
term.vi: mác-ma
example.en: Magma is hot melted rock under the ground.
example.vi: Mác-ma là đá nóng chảy ở dưới lòng đất.
image.brief: Dùng lại hình `w1_magma`.
image.alt.en: A glowing pocket of melted rock under a volcano
image.alt.vi: Một túi đá nóng chảy sáng rực dưới núi lửa

## Thưởng

### mariana_trench
id: 747eddcd-63f1-4580-bb9e-de2eb63d1d62
set: moving_earth
rarity: rare
name.en: The Mariana Trench
name.vi: Rãnh Ma-ri-a-na
tag.en: The deepest place in the ocean
tag.vi: Nơi sâu nhất trong đại dương
fact.en: Its deepest point is about eleven kilometres down. Mount Everest would fit inside!
fact.vi: Điểm sâu nhất của nó sâu khoảng mười một ki-lô-mét. Cả đỉnh Ê-vơ-rét cũng nằm gọn trong đó!
image.brief: [ảnh] Đáy biển sâu vùng Ma-ri-a-na do robot lặn của tàu NOAA Okeanos Explorer chụp năm hai nghìn không trăm mười sáu: một con vật biển màu nhạt giống hải quỳ (Relicanthus) bám trên đá (phạm vi công cộng), không chữ; cắt vuông. (Ảnh địa hình đáy biển rãnh Ma-ri-a-na hợp lệ đều có trục, nhãn hoặc chữ.) Từ khoá tìm ảnh (EN): Okeanos Explorer Mariana deep sea Relicanthus
image.alt.en: A pale sea animal on rock in the deep sea
image.alt.vi: Một con vật biển màu nhạt bám trên đá dưới biển sâu
> [CẦN KIỂM] Điểm sâu nhất (vực Challenger) khoảng mười nghìn chín trăm ba mươi lăm mét; Everest cao khoảng tám nghìn tám trăm bốn mươi chín mét. Rãnh hình thành nơi mảng Thái Bình Dương chìm xuống dưới mảng Ma-ri-a-na. Nguồn (chưa mở): NOAA Ocean Exploration, "How deep is the Mariana Trench?" / "What is the Mariana Trench?"; NOAA Ocean Service. `rare` (một trong tối đa hai thẻ hiếm của chủ đề). `fact` thẻ không trùng `fact` đoạn một.

## Ghi chú cho hoạ sĩ

- **Luật bản đồ (`_topic.md`):** `read_p1` và hình câu hỏi mở là **sơ đồ giấy cắt**, không phải bản đồ: biển tròn ở giữa, đất là các mảnh bo tròn tượng trưng, **không** đường bờ biển thật của châu Á, Đông Nam Á, không biên giới, không tên. `read_p2`, bốn lựa chọn q1 dùng quả cầu bộ mảnh Discoverer #7 chia mảng (không châu lục thật). Thẻ thưởng là ảnh đáy biển sâu vùng Ma-ri-a-na (robot lặn Okeanos, không chữ), không phải bản đồ.
- **Ảnh thật:** núi lửa nón tuyết A-lê-út (`read_p4`, USGS AVO), vòi dung nham Ha-oai (`read_p5`, USGS HVO, khác ảnh Kīlauea của Scientist #2 bài 2), đáy biển sâu vùng Ma-ri-a-na (thẻ thưởng, NOAA Okeanos; designer 03/12 dùng nhánh dự phòng). Không người, không nhà, không đường, không chữ; không ảnh thảm hoạ.
- **Không vẽ ngọn lửa** ở bất cứ hình nào (tên "Ring of Fire" không có nghĩa là có lửa); núi lửa là hình nón chóp đỏ cam hay chóp tuyết.
- **Giấy cắt style E (SK-104):** bộ màu lớp chung (mảng đại dương xám xanh sẫm, mảng lục địa nâu đất, manti đỏ cam đất, mác-ma cam đỏ, nước xanh lam); **một mẫu mặt cắt mảng chìm** dùng chung cho `read_p3`, ba `think`, bốn lựa chọn q2, bốn lựa chọn q5, hình câu hỏi mở; bài 7 (người B) có thể dùng lại.
- **Chuỗi cùng cảnh (luật khung 8):** bốn lựa chọn w1 cùng mặt cắt núi lửa; ba `think` cùng khung tròn, cùng hai mảng; năm thẻ Chơi cùng nền kem, vật cùng cỡ; bốn lựa chọn q1 cùng quả cầu chia mảng; bốn lựa chọn q2 cùng khối mặt cắt; hai thẻ từ mới q3 cùng kiểu thẻ từ với `q2_ridge` bài 2; bốn lựa chọn q5 cùng mặt cắt phía trên mặt đất.
- **Ảnh thật (cần tìm): ba** (`read_p4`, `read_p5`, thẻ thưởng). **Hình vẽ mới (giấy cắt): khoảng ba mươi sáu** (`read_p1`, `read_p2`, `read_p3`; ba `think`; năm thẻ Chơi và nền; bốn lựa chọn w1; bốn q1; bốn q2; hai thẻ từ q3; bốn q5; hình câu hỏi mở).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu q6 (hiện), từ `ring_of_fire` | 3 |
| `read_p2` | đoạn hai, hình câu q1 (ẩn) | 2 |
| `read_p3` | đoạn ba, thẻ từ `q3_trench`, từ `trench` | 3 |
| `read_p4` | đoạn bốn, hình câu q4 (hiện) | 2 |
| `read_think_ocean` | Dừng lại nghĩ, hình câu q2 (ẩn) | 2 |
| `arrange_volcano` | thẻ Chơi (ô mốc), hình câu q3 (ẩn) | 2 |
| `arrange_slab` | thẻ Chơi, hình câu q5 (ẩn), từ `subduction` | 3 |
| `w1_magma` | lựa chọn w1, hình câu w1 (ẩn), từ `magma` | 3 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: bốn lựa chọn w1, `read_p4` bài 3 (w2), bốn lựa chọn q1, bốn lựa chọn q2, bốn thẻ q3 (một mượn bài 2), `read_p4` (q4), bốn lựa chọn q5, `read_p1` (q6). Không ảnh nào hiện hai lần (w2 là `read_p4` của **bài 3**, khác `read_p4` bài này).

## Ghi chú cho dev

- **Block và format:** Khởi động `single_choice` (w1, ôn `be-mat-trai-dat/nui-lua`), `true_false` (w2, ôn `trai-dat-chuyen-dong/nui-moc-len-the-nao`). Đọc: `read_passage` (năm đoạn, `stop.after: 2`, ba `think`, một `fact` ở đoạn một, bốn từ in đậm, `**boundaries**{boundary}`), `word_list` (bốn từ core: `ring_of_fire`, `subduction`, `trench`, `magma`). Chơi: `arrange_board` `stack` (năm ô, `fixed: arrange_s1`, bốn thẻ bé đặt, `background_image`). Không thí nghiệm. Quiz: `single_choice` ×2, `multi_choice` (một đúng), `fill_blank_bank` (bốn thẻ, một mượn bài 2), `true_false` ×2 (q6 lời Na). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `mariana_trench` (`rare`, bộ `moving_earth`).
- **Tham chiếu:** `misconception: volcanoes_anywhere` (q6) → `_topic.md`. `recall_from.lesson`: Discoverer `be-mat-trai-dat/nui-lua`, bài 3 cùng chủ đề (chạy `ids` bài 3 trước). Ảnh mượn bài 3 (`read_p4`, w2) và bài 2 (`q2_ridge`, q3).
- **Chữ cấm:** bài không có thí nghiệm, nên "Ring of Fire" · "Vành đai lửa" không chạm luật `experiment_material_banned`. Nếu sau này thêm thí nghiệm, bước thí nghiệm không được chứa hai cụm này.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 41 · 40 · 38 · 46 · 40 = 205; câu Dừng lại nghĩ mười ba (hai câu); câu hỏi mở 13; câu mẫu 27; ý chính 8 · 10 · 12. Câu EN dài nhất trong đoạn đọc mười hai từ. Giải thích, gợi ý, phản hồi Quiz đều dưới mười lăm từ (dài nhất: q6 sai 12 · q5 đúng 14).
- **SK-136 (08/12):** viết lại cả năm đoạn; bỏ `boundary` (vocab), thêm `magma` (vocab, id trống); `q3` đổi thẻ `crater` thành `hill` nên `version` 2; `dense` đổi thành `heavy`; thêm `> Câu hỏi trục`; `term_keys: ring_of_fire, subduction, trench, magma`; chữ `**boundaries**{boundary}` bỏ; thêm `**magma**` đoạn bốn. K14 = 4 (subduction, trench, magma, earthquake). Không ảnh mới thừa; ảnh `q3_crater` bỏ, `q3_hill` mới.
- **Giọng đọc:** VI không chữ số; nghe thử "Vành đai lửa", "Niu Di-lân", "A-lát-xca", "Chi-lê", "Ai-xơ-len", "Ha-oai", "Ma-ri-a-na", "Ê-vơ-rét", "mác-ma", "sự hút chìm", "chín phần mười", "bốn mươi nghìn ki-lô-mét". EN nghe thử "subduction", "trench", "Ring of Fire", "Mariana".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** active, horseshoe, subduction, trench, magma, grind, Hawaii.
