---
id: adc15f2c-f6f7-45ba-ab08-899baa11fdb5
topic: trai-dat-chuyen-dong
slug: nui-moc-len-the-nao
order: 3
stage: core
est_minutes: 14
sensitive: false
archived: false
ai_draft: true
thinking_tool: spectrum
---

## Tiêu đề
en: How do mountains grow?
vi: Núi mọc lên thế nào?
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (`new-moving-earth` bài 3).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-104, ngày 03/12/2026, người A. Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can explain how colliding plates build mountains, and why old mountains are lower.
vi: Em giải thích được các mảng va vào nhau dựng nên núi thế nào, và vì sao núi già thì thấp hơn.
> G1–G5 (pm 03/12): tên bài không có Hi-ma-lay-a, Phan-xi-păng. Phần Đọc có ví dụ ở bốn châu lục: Hi-ma-lay-a (châu Á), An-pơ (châu Âu), An-đét (Nam Mỹ), Áp-pa-lát (Bắc Mỹ); không xoay quanh một nơi.
> Ranh giới (`_topic.md`): Discoverer *Đá và đất* bài 6 dạy phong hoá, xói mòn (`erosion` là từ core ở đó), bài 7 dạy hoá thạch hình thành. Bài này nói bào mòn một câu, không in đậm; dùng hoá thạch biển trên núi làm câu hỏi mở màn, không dạy lại cách hoá thạch hình thành. Không dạy núi lửa (bài 4), đứt gãy và động đất (bài 5).

## Ý chính
1.en: When two plates push together, rock layers crumple and fold.
1.vi: Khi hai mảng xô vào nhau, các lớp đá nhăn lại và uốn nếp.
2.en: Over millions of years, folded rock is pushed up into tall mountains.
2.vi: Qua hàng triệu năm, đá uốn nếp bị đẩy lên thành núi cao.
3.en: Rain, ice and wind wear mountains down, so old mountains are lower.
3.vi: Mưa, băng và gió bào mòn núi, nên núi già thì thấp hơn.
> Từ cụ thể tới trừu tượng: lớp đá uốn thấy được ở vách núi → núi cao lên qua hàng triệu năm → hai quá trình (nâng lên, bào mòn) cùng làm nên hình núi. Câu EN mười, mười hai, mười hai từ.
> K1–K16 (SK-136, 08/12): bậc viết lại chữ (trước trượt khoảng 4/16: K1 K5 K10 K14; nặng K1 K5 K14) → sau 0/16 (nháp AI, tự chấm; tester chấm lại). K14 = 4 (collide, fold, uplift, mountain range; đếm tay, dev chạy `terms`); từ học ở bài 1, 2 dùng tự do: crust, mantle, core, layer, continent, fossil, mid-ocean ridge, supercontinent; từ thường: plate, drift, climber, sea floor. Bỏ `erosion` (Discoverer *Đá và đất* bài 6, bài này chỉ nói "wear down"). Đổi lựa chọn w2 "volcano" thành "hot liquid rock" để `volcano` (từ của Scientist #2) không lọt vào bài này. K8: ý EN 10 · 11 · 12 từ; ý hai, ba không thuật ngữ; ý một chỉ có `fold` (đã giải thích ở đoạn hai ngay sau "bend into waves"). K5: câu hỏi trục + câu hỏi dẫn "So how did rock from the sea floor end up so high?" (đoạn một); từ nối So (đoạn một, năm), when (đoạn ba), so (đoạn bốn); đoạn năm trả lời trục. K16: đoạn một, hai, bốn, năm không số; đoạn ba một mốc "millions of years" (cũng là ý hai). K15: đoạn hai bốn câu sự kiện (hai mảng đẩy nhau; đá không còn chỗ đi; lớp phẳng uốn; đất nhăn nhô lên) và một câu đỡ ("We say they collide").
> Ghép ý chính với câu đầu đoạn (đếm tay, dev chạy `validate --key-points`): ý một ↔ đoạn hai ("Two plates can push together with huge force.": plates, push, together); ý hai ↔ đoạn ba ("The pushing goes on for millions of years.": millions, years); ý ba ↔ đoạn năm ("Rain, ice and wind slowly wear mountains down.": rain, ice, wind, wear, mountains, down). Đoạn một (hoá thạch trên núi) và bốn (các dãy núi khắp thế giới) không ghép ý chính.

## Khởi động

> Hai câu, khác dạng: w1 `true_false` ôn bài 2 (đáy biển mới sinh ra ở sống núi; nền cho đoạn một: "đá đáy biển"), w2 `single_choice` ôn Discoverer *Đá và đất* bài 4 (lớp cát bùn ép thành đá; nền cho đoạn hai, ba). DOK một.

### w1
id: 0b4ba700-d146-4091-80bd-cd9e97d336ad
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: trai-dat-chuyen-dong/cac-mang-troi-cham
prompt.en: New sea floor forms at the mid-ocean ridge.
prompt.vi: Đáy biển mới sinh ra ở sống núi giữa đại dương.
image.brief: Dùng lại hình `read_p5` ở bài `trai-dat-chuyen-dong/cac-mang-troi-cham`.
image.alt.en: Underwater mountains where new sea floor forms
image.alt.vi: Dãy núi ngầm nơi đáy biển mới sinh ra
answer: true
hint.en: Think about where hot rock rises and cools in the ocean.
hint.vi: Em nghĩ xem đá nóng dâng lên và nguội đi ở đâu trong đại dương.
explanation_correct.en: Yes. Hot rock rises at the ridge and cools into new sea floor.
explanation_correct.vi: Đúng rồi. Đá nóng dâng lên ở sống núi và nguội thành đáy biển mới.
explanation_wrong.en: It is true. The ridge is where new sea floor is made.
explanation_wrong.vi: Câu này đúng. Sống núi là nơi đáy biển mới được tạo ra.
feedback_false.en: The ridge really does make new sea floor, as plates pull apart.
feedback_false.vi: Sống núi đúng là tạo ra đáy biển mới, khi các mảng tách nhau.

### w2
id: fb98b6b7-aa76-48df-a181-86e682f9910e
format: single_choice
version: 2
dok: 1
recall_from.kind: lesson
recall_from.lesson: da-va-dat/da-sinh-ra-the-nao
prompt.en: How do layers of sand and mud turn into rock?
prompt.vi: Các lớp cát và bùn biến thành đá bằng cách nào?
image.brief: Dùng lại hình `w2_pressed`.
image.alt.en: A cliff made of many flat layers of rock
image.alt.vi: Vách đá gồm nhiều lớp đá phẳng
hint.en: Think about what many layers on top would do.
hint.vi: Em nghĩ xem rất nhiều lớp đè lên trên sẽ làm gì.
explanation_correct.en: Yes. Layers pile up and press together into rock over a long time.
explanation_correct.vi: Đúng rồi. Các lớp chồng lên nhau và bị ép thành đá trong thời gian dài.
explanation_wrong.en: The answer is pressing. Layers pile up and squeeze into rock.
explanation_wrong.vi: Đáp án là bị ép. Các lớp chồng lên và bị nén thành đá.
> Bốn lựa chọn ảnh thật cùng khung dọc 4:5. Hình câu hỏi app ẩn. SK-136: đổi nhãn lựa chọn "melt inside a volcano" thành "melt into hot liquid rock" (K14, tránh từ `volcano`), nên `version` 2; hình dung nham giữ nguyên. Đếm từ EN: hint 9; đúng 1 · 11; sai 5 · 8.

#### option w2_pressed
correct: true
label.en: They are pressed together over a long time
label.vi: Chúng bị ép chặt vào nhau trong thời gian dài
image.brief: [ảnh] Vách đá trầm tích nhiều lớp nằm ngang màu kem, nâu, đỏ, chụp thẳng (NPS hay USGS, phạm vi công cộng; ví dụ vách đá ở một vườn quốc gia miền tây nước Mỹ). Không người, không chữ. **Khác** ảnh Grand Canyon của bài 1 w1. Từ khoá tìm ảnh (EN): sedimentary rock layers cliff NPS
image.alt.en: A cliff made of many flat layers of rock
image.alt.vi: Vách đá gồm nhiều lớp đá phẳng

#### option w2_melted
correct: false
feedback.en: Melting and cooling makes a different kind of rock, not layers.
feedback.vi: Nóng chảy rồi nguội đi làm ra một loại đá khác, không thành từng lớp.
label.en: They melt into hot liquid rock
label.vi: Chúng tan thành đá lỏng nóng
image.brief: [ảnh] Dòng dung nham đỏ cam chảy trên đá đen, chụp gần (USGS, phạm vi công cộng). Không người, không chữ. **Khác** ảnh `lava` của Scientist #2 bài 2. Từ khoá tìm ảnh (EN): lava flow USGS close-up
image.alt.en: Red-orange lava flowing over black rock
image.alt.vi: Dung nham đỏ cam chảy trên đá đen

#### option w2_frozen
correct: false
feedback.en: Freezing turns water to ice. It does not make rock.
feedback.vi: Đóng băng làm nước thành băng. Nó không tạo ra đá.
label.en: They freeze solid
label.vi: Chúng đóng băng cứng lại
image.brief: [ảnh] Mặt hồ đóng băng có bùn và lá dưới lớp băng trong, chụp từ trên (Commons CC0). Không người, không chữ. Từ khoá tìm ảnh (EN): frozen pond ice surface
image.alt.en: A pond frozen into clear ice
image.alt.vi: Một mặt hồ đóng thành băng trong

#### option w2_dried
correct: false
feedback.en: One sunny day dries mud, but it does not turn it into rock.
feedback.vi: Một ngày nắng làm bùn khô, nhưng không biến bùn thành đá.
label.en: They dry in the sun for a day
label.vi: Chúng phơi nắng một ngày cho khô
image.brief: [ảnh] Cát ướt có vân gợn ở lạch triều lúc nước ròng, chụp gần (NOAA, Flickr CC BY 2.0). Không người, không dấu chân, không chữ. Từ khoá tìm ảnh (EN): sand ripples low tide
image.alt.en: Wet sand with ripples left by the tide
image.alt.vi: Cát ướt có vân gợn do nước triều để lại

## Đọc

> Câu hỏi trục: Why are some mountains tall and others low? · Vì sao có núi cao, có núi thấp?
> SK-136 (08/12): viết lại chữ đoạn hai, bốn, năm theo K1–K16 (đoạn hai và bốn: câu đầu không còn thuật ngữ, thuật ngữ đứng sau lời tả; đoạn năm: câu đầu nói bào mòn, khớp ý ba, câu cuối trả lời câu hỏi trục); đoạn một và ba giữ. Năm đoạn, một trăm tám mươi chín từ EN (đếm tay: ba mươi sáu, ba mươi chín, bốn mươi mốt, ba mươi bảy, ba mươi sáu), câu dài nhất mười hai từ. Ký tự EN (bỏ `**`, `{key}`, đếm tay): khoảng 200 · 212 · 241 · 224 · 215, dài nhất đoạn ba khoảng 241. VI (đếm tay, ước): khoảng 210 · 225 · 235 · 215 · 175, dài nhất đoạn ba khoảng 235 (dưới mức nhắm 245). Máy đếm lại.
> Mạch: hoá thạch biển trên đỉnh núi cao (câu hỏi dẫn) → hai mảng đẩy nhau, lớp đá uốn nếp → đá bị nâng lên thành núi, Hi-ma-lay-a vẫn đang cao → các dãy núi ở nhiều nơi đánh dấu chỗ mảng gặp nhau → núi không cao mãi: núi trẻ nhọn, núi già tròn thấp (trả lời câu hỏi trục). Đoạn năm bỏ "in North America" để mỗi câu dưới mười hai từ; dãy Áp-pa-lát vẫn là núi già nói tới, địa danh ở `alt` và `[CẦN KIỂM]`.
> Dừng lại nghĩ sau đoạn hai: mảng cứ đẩy hàng triệu năm thì nếp uốn ra sao; đoạn ba trả lời. Không chấm (D6).
> Từ in đậm: collide, folds (đoạn hai), uplift (đoạn ba), mountain ranges (đoạn bốn).
> Hình: bốn ảnh thật (dãy Hi-ma-lay-a, lớp đá uốn nếp, dãy An-đét, núi Áp-pa-lát tròn thấp) và một sơ đồ giấy cắt (hai mảng va nhau, đá nhô thành núi).

### read
id: 20836832-bd0a-484b-b9cf-0c29361ece25
type: read_passage
version: 1
stop.after: 2
stop.question.en: The plates keep pushing for millions of years. What happens to the folds?
stop.question.vi: Các mảng cứ đẩy suốt hàng triệu năm. Các nếp uốn sẽ ra sao?

#### paragraph read_p1
text.en: Climbers high in the Himalayas find fossil sea shells in the rock. Sea creatures could never live up there. So how did rock from the sea floor end up so high? The answer is moving plates.
text.vi: Những người leo núi trên dãy Hi-ma-lay-a tìm thấy hoá thạch vỏ sò biển trong đá. Sinh vật biển không thể sống ở độ cao ấy. Vậy làm sao đá từ đáy biển lại lên cao như thế? Câu trả lời là các mảng chuyển động.
image.brief: [ảnh] Các đỉnh núi phủ tuyết của dãy Hi-ma-lay-a, đỉnh nhọn, sườn dốc, trời xanh (ảnh NASA chụp từ Trạm Vũ trụ Quốc tế, phạm vi công cộng; hoặc Commons CC0 chụp từ mặt đất). Không người leo núi, không lều, không cờ, không chữ, không nhãn. Không bản đồ. Từ khoá tìm ảnh (EN): Mount Everest Himalaya peaks
image.alt.en: Tall, sharp, snowy peaks of the Himalayas
image.alt.vi: Những đỉnh núi cao, nhọn, phủ tuyết của dãy Hi-ma-lay-a
> [CẦN KIỂM] Đá vôi gần đỉnh Everest hình thành dưới đáy biển cổ, chứa hoá thạch sinh vật biển (bọ ba thuỳ, huệ biển, vỏ sinh vật nhỏ). "Sea shells" là cách nói gọn cho trẻ. Nguồn (chưa mở): USGS, "The Himalayas: Two continents collide", https://pubs.usgs.gov/gip/dynamic/himalaya.html ; Smithsonian hay NPS, "Fossils on Mount Everest" (đọc đối chiếu).

#### paragraph read_p2
text.en: Two plates can push together with huge force. We say they **collide**. The rock between them has nowhere to go. Flat layers bend into waves called **folds**. The land crumples and rises, like a rug pushed against a wall.
text.vi: Hai mảng có thể đẩy vào nhau với sức rất lớn. Ta nói chúng va vào nhau. Lớp đá ở giữa không còn chỗ nào để đi. Những lớp đá phẳng uốn thành các làn sóng gọi là nếp uốn. Mặt đất nhăn lại và nhô lên, như tấm thảm bị đẩy vào tường.
image.brief: [ảnh] Vách đá lộ các lớp đá bị uốn cong thành nếp hình sóng rõ rệt (ảnh USGS phạm vi công cộng, hoặc Commons CC0, CC BY), chụp thẳng vào vách; không người, không búa địa chất, không thước, không chữ. Từ khoá tìm ảnh (EN): folded rock layers outcrop USGS
image.alt.en: Rock layers bent into waves in a cliff
image.alt.vi: Các lớp đá uốn thành làn sóng trên vách núi
> [CẦN KIỂM] Ở nơi hai mảng lục địa va nhau, lớp đá bị uốn nếp (folding) và bị đứt, trượt chồng (thrust faulting). Nguồn (chưa mở): USGS, "This Dynamic Earth: Understanding plate motions" (Convergent boundaries). Chữ cho trẻ không dùng từ `fault` (từ của bài 5); SK-136 bỏ luôn câu "crack and slide" (đoạn ngắn lại, K15), chỉ còn uốn nếp.
> Soát K1: câu đầu đoạn hai là "Two plates can push together with huge force", không thuật ngữ; `collide` đứng ở câu hai sau lời tả, `folds` ở câu bốn sau "bend into waves" (K3). Soát K4: "rug pushed against a wall" là so sánh giữ nguyên; không thêm so sánh mới. Soát K13: "has nowhere to go" là cụm khẳng định, không phủ định kép.

#### think read_think_peaks
label.en: They grow into high mountains
label.vi: Chúng mọc thành núi cao
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung tròn trên nền giấy điệp, mặt cắt ngang: các lớp đá kem, nâu nhạt, gạch, xám uốn nếp chồng chất thành mấy đỉnh nhọn cao. Ba lựa chọn Dừng lại nghĩ cùng khung, cùng bộ lớp đá. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): folded layers rising into peaks illustration
image.alt.en: Folded layers piled up into tall peaks
image.alt.vi: Các lớp uốn nếp chồng thành đỉnh núi cao

#### think read_think_sink
label.en: They sink under the sea
label.vi: Chúng chìm xuống biển
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung: cùng bộ lớp uốn nếp nhưng nằm thấp, nước biển xanh lam phủ lên trên. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): folded layers under sea illustration
image.alt.en: Folded layers lying low under the sea
image.alt.vi: Các lớp uốn nếp nằm thấp dưới biển

#### think read_think_flat
label.en: They flatten out again
label.vi: Chúng lại phẳng ra
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung: cùng bộ lớp đá nhưng phẳng nằm ngang như lúc đầu. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): flat rock layers illustration
image.alt.en: Rock layers lying flat again
image.alt.vi: Các lớp đá lại nằm phẳng
> Ba hình là kết quả, không chấm; đoạn ba trả lời. Câu hỏi hai câu, tám và năm từ; lựa chọn dài nhất năm từ.

#### paragraph read_p3
text.en: The pushing goes on for millions of years. The folded rock is forced upwards, which is called **uplift**. Slowly, the folds grow into high mountains. The Himalayas rose when the plate carrying India pushed into Asia. They are still rising today.
text.vi: Sức đẩy kéo dài hàng triệu năm. Đá uốn nếp bị ép đi lên, gọi là sự nâng lên. Dần dần, các nếp uốn mọc thành những dãy núi cao. Dãy Hi-ma-lay-a nhô lên khi mảng mang Ấn Độ đẩy vào châu Á. Ngày nay dãy núi vẫn đang cao thêm.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang 3:2, mặt cắt: hai khối mảng lục địa nâu đất xô vào nhau từ hai mép khung; ở giữa, các lớp đá kem, nâu nhạt, gạch, xám (cùng bộ lớp trầm tích của chủ đề) bị uốn nếp, chồng lên nhau, nhô thành dãy đỉnh nhọn có tuyết trắng trên chóp; vài vỏ sò nhỏ màu kem nằm trong một lớp đá gần đỉnh. Không mũi tên, không chữ, không tên nước. Từ khoá tìm ảnh (EN): continental collision fold mountains diagram
image.alt.en: Two plates pushing together, folding rock into peaks
image.alt.vi: Hai mảng xô vào nhau, uốn đá thành đỉnh núi
> [CẦN KIỂM] Mảng Ấn Độ va vào mảng Á-Âu từ khoảng năm mươi triệu năm trước; Hi-ma-lay-a vẫn đang nâng lên. Nguồn (chưa mở): USGS, "The Himalayas: Two continents collide". "the plate carrying India" là cách nói gọn của "mảng Ấn Độ".

#### paragraph read_p4
text.en: Plates meet in many places around the world. Long chains of mountains rise there, called **mountain ranges**{mountain_range}. The Alps rose where Africa's plate pushes into Europe. The Andes rose where an ocean plate slides under South America.
text.vi: Các mảng gặp nhau ở nhiều nơi trên thế giới. Ở đó mọc lên những chuỗi núi dài, gọi là dãy núi. Dãy An-pơ nhô lên nơi mảng châu Phi đẩy vào châu Âu. Dãy An-đét nhô lên nơi một mảng đại dương trượt xuống dưới Nam Mỹ.
image.brief: [ảnh] Dãy An-đét: dãy Cordillera Blanca (Pê-ru) nhìn từ máy bay, nhiều đỉnh núi tuyết nối nhau thành dãy dài, mây phía trên (Commons, phạm vi công cộng). Không người, không nhà, không đường, không chữ. Từ khoá tìm ảnh (EN): Cordillera Blanca Huascaran aerial
image.alt.en: A long chain of snowy peaks in the Andes
image.alt.vi: Một dãy dài đỉnh núi tuyết của dãy An-đét
> [CẦN KIỂM] (1) Dãy An-pơ hình thành khi mảng châu Phi (và mảng nhỏ A-đri-a-tích) đẩy vào mảng Á-Âu. (2) Dãy An-đét hình thành nơi mảng Nazca chìm xuống dưới mảng Nam Mỹ (bài 4 giải thích "mảng chìm"). Nguồn (chưa mở): USGS, "This Dynamic Earth: Understanding plate motions". Bài 4 câu w2 dùng lại ảnh này.
> Soát K1: câu đầu đoạn bốn là "Plates meet in many places around the world", thuật ngữ `mountain ranges` đứng ở câu hai sau lời tả "long chains of mountains" (K3). Câu cũ "Each long mountain range marks a place where plates meet" bỏ vì câu đầu đã nói mảng gặp nhau ở nhiều nơi; "north" bỏ cho câu ngắn. Câu hỏi mở cuối bài vẫn dùng ý "dãy núi nằm gần rìa mảng".

#### paragraph read_p5
text.en: Rain, ice and wind slowly wear mountains down. Young mountains, like the Himalayas, are tall with sharp peaks. Old mountains, like the Appalachians, are worn low and round. So old mountains are lower than young ones.
text.vi: Mưa, băng và gió từ từ bào mòn núi. Núi trẻ như dãy Hi-ma-lay-a thì cao, đỉnh nhọn. Núi già như dãy Áp-pa-lát ở Bắc Mỹ đã mòn thấp và tròn. Vì vậy núi già thấp hơn núi trẻ.
image.brief: [ảnh] Dãy núi Great Smoky (một phần dãy Áp-pa-lát), nhìn từ Newfound Gap: rừng mùa thu vàng cam ở gần, nhiều lớp sống núi tròn thấp phủ rừng mờ dần xanh lam về phía xa (Commons CC BY 4.0). Không người, không đường, không chữ. Từ khoá tìm ảnh (EN): Great Smoky Mountains Newfound Gap autumn
image.alt.en: Low, rounded, forest-covered hills fading into blue haze
image.alt.vi: Những ngọn đồi thấp, tròn, phủ rừng, mờ dần trong sương xanh
fact.en: Mount Everest still grows a few millimetres taller each year!
fact.vi: Đỉnh Ê-vơ-rét mỗi năm vẫn cao thêm vài mi-li-mét!
> [CẦN KIỂM] (1) Dãy Áp-pa-lát hình thành khoảng bốn trăm tám mươi tới hai trăm năm mươi triệu năm trước, từng rất cao, nay mòn thấp. (2) Everest được nâng lên khoảng bốn mi-li-mét mỗi năm (đo GPS). Nguồn (chưa mở): NPS, "Appalachian Mountains" hay "Great Smoky Mountains: Geology"; USGS, "The Himalayas". `fact` không trùng `fact` thẻ thưởng. "Wear away" là xói mòn (từ core Discoverer), không in đậm.

### new_words
id: 12ac3e23-f42e-4ebc-8842-cb38eef07dfb
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: collide, fold, uplift, mountain_range

## Chơi

> Xếp trên trục `arrange_board` / `axis` (khớp `thinking_tool: spectrum`): năm mặt cắt lớp đá từ ép ít tới ép nhiều (ý chính một, hai). **Không ô mốc** (bậc 2), bé đặt cả năm thẻ: lớp phẳng → gợn nhẹ → nếp uốn chặt → nếp nhô thành đồi → đỉnh cao nhọn. Chế độ `check_all`.
> Năm thẻ giấy cắt cùng khung (một kiểu hình, vuông một trên một): cùng bộ bốn lớp đá trầm tích, hai khối mảng xám hai bên mép thẻ xích lại gần dần theo mức ép, nên bé có hai manh mối (hình lớp đá, khoảng cách hai khối). Nối thẳng thí nghiệm "Núi bằng khăn giấy". Câu q4 `order_sequence` hỏi chuỗi khác (hành trình vỏ sò), không trùng Chơi.
> [CẦN KIỂM] "Ép càng nhiều, nếp càng chặt và càng nhô cao" là đơn giản hoá cho trẻ (thực tế còn tuỳ loại đá, thời gian và bào mòn). Người duyệt xem.

### arrange
id: 360e3ccf-4cd5-4fbe-90de-9a389e0bcb37
type: arrange_board
version: 1
layout: axis
prompt.en: Order the rock layers from the least squeezed to the most squeezed.
prompt.vi: Em xếp các lớp đá từ bị ép ít nhất tới bị ép nhiều nhất nhé.
axis.low.en: Less squeezing
axis.low.vi: Ép ít hơn
axis.high.en: More squeezing
axis.high.vi: Ép nhiều hơn
messages.start.en: Look at the rock layers. How hard were they pushed together?
messages.start.vi: Em nhìn các lớp đá. Chúng đã bị đẩy vào nhau mạnh tới đâu?
messages.done.en: Yes! The more the plates push, the more rock folds and rises.
messages.done.vi: Đúng rồi! Các mảng càng đẩy, đá càng uốn nếp và nhô cao.

#### slot arrange_s1
answer: arrange_flat

#### slot arrange_s2
answer: arrange_ripple

#### slot arrange_s3
answer: arrange_tight

#### slot arrange_s4
answer: arrange_hills

#### slot arrange_s5
answer: arrange_peaks

#### card arrange_flat
label.en: Flat layers
label.vi: Các lớp phẳng
image.brief: [hình vẽ] Giấy cắt style E (SK-104), thẻ vuông nền giấy kem, mặt cắt: bốn lớp đá kem, nâu nhạt, gạch, xám nằm phẳng giữa hai khối mảng xám ở hai mép thẻ, hai khối cách xa nhau. Năm thẻ cùng bộ lớp, cùng hai khối xám, cùng đường đáy. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): flat rock layers cross-section illustration
image.alt.en: Four flat rock layers between two grey blocks
image.alt.vi: Bốn lớp đá phẳng giữa hai khối xám
feedback.en: These layers have not been pushed yet.
feedback.vi: Các lớp này chưa bị đẩy chút nào.

#### card arrange_ripple
label.en: Gentle waves
label.vi: Gợn sóng nhẹ
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung: hai khối xám xích vào một chút, bốn lớp gợn sóng thấp, nhẹ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): gently rippled rock layers illustration
image.alt.en: Rock layers with low, gentle waves
image.alt.vi: Các lớp đá gợn sóng thấp, nhẹ
feedback.en: These layers have only just started to bend.
feedback.vi: Các lớp này chỉ mới bắt đầu cong.

#### card arrange_tight
label.en: Tight folds
label.vi: Nếp uốn chặt
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung: hai khối xám gần hơn nữa, bốn lớp gấp thành nếp uốn cao, sát nhau, nhưng đỉnh nếp vẫn chưa nhô khỏi đường mặt đất. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): tightly folded rock layers illustration
image.alt.en: Rock layers bent into tight, close folds
image.alt.vi: Các lớp đá uốn thành nếp chặt, sát nhau
feedback.en: These folds are tight, but the land is still low.
feedback.vi: Các nếp này đã chặt, nhưng mặt đất vẫn còn thấp.

#### card arrange_hills
label.en: Folds rising into hills
label.vi: Nếp uốn nhô thành đồi
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung: hai khối xám rất gần, các nếp uốn chồng lên nhau nhô thành ba ngọn đồi tròn có cỏ xanh trên mặt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): folded layers forming hills illustration
image.alt.en: Folded layers pushed up into green hills
image.alt.vi: Các nếp uốn nhô lên thành đồi xanh
feedback.en: The folds are rising above the land now.
feedback.vi: Các nếp uốn giờ đã nhô lên khỏi mặt đất.

#### card arrange_peaks
label.en: Tall, sharp peaks
label.vi: Đỉnh núi cao nhọn
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung: hai khối xám gần như chạm nhau, các lớp chồng chất thành hai ba đỉnh núi cao nhọn có tuyết trắng trên chóp. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): fold mountains sharp peaks illustration
image.alt.en: Layers piled into tall, sharp, snowy peaks
image.alt.vi: Các lớp đá chồng thành đỉnh núi cao nhọn có tuyết
feedback.en: These layers have been pushed the hardest of all.
feedback.vi: Các lớp này đã bị đẩy mạnh nhất.
> `feedback` nói điều thấy trên thẻ, không nói ô số mấy. `prompt` mười hai từ, `start` mười một từ (hai câu), `done` mười hai từ; `feedback` dài nhất mười từ.

## Thí nghiệm

> Thí nghiệm "Núi bằng khăn giấy": xếp bốn tờ khăn giấy chồng phẳng trên bàn, dựng một quyển sách ở mỗi đầu, đẩy chậm một quyển về phía quyển kia, nhìn ngang thấy chồng giấy uốn nếp và nhô lên; đẩy thêm thì nếp to hơn. Nối thẳng đoạn hai, ba, Chơi `axis` và câu q1 (từ `fold`, `uplift`). Đồ dùng hai món, đều trong `material_ids` (`paper_towel`, `book`). Không lửa, không dao, không điện, không nước nóng, không đồ ăn (không dùng bánh nhiều lớp, sô-cô-la, đất nặn làm từ bột mì: luật SK-104).
> Giới hạn của mô hình: khăn giấy gấp trong vài giây, đá thật uốn trong hàng triệu năm và chịu sức ép, sức nóng rất lớn. Giải thích nói "over millions of years", không giả vờ mô hình giống hệt.
> Không bước nào người lớn làm thay; ô "Em làm cùng người lớn" của app vẫn hiện. Không cần `adult.*`.

### exp
id: fb4fc3ce-0452-4408-9381-d43e9748c016
type: home_experiment
version: 1
minutes: 10
title.en: Paper towel mountains
title.vi: Núi bằng khăn giấy
goal.en: See how pushing flat layers together can build mountains.
goal.vi: Xem việc đẩy các lớp phẳng vào nhau có thể dựng nên núi thế nào.
safety.en: Push the books slowly, and keep them flat on the table.
safety.vi: Đẩy sách thật chậm, và giữ sách nằm trên mặt bàn.
predict.question.en: You push the books together. What will the flat stack do?
predict.question.vi: Em đẩy hai quyển sách lại gần nhau. Chồng khăn giấy phẳng sẽ ra sao?
observe.question.en: What happened to the stack as you kept pushing?
observe.question.vi: Khi em đẩy tiếp, chồng khăn giấy đã ra sao?
explanation.en: The towels had nowhere to go, so they bent into folds and rose up. More pushing made bigger folds. Plates pushing together fold rock layers and lift them into mountains, over millions of years.
explanation.vi: Khăn giấy không còn chỗ để đi, nên chúng uốn thành nếp và nhô lên. Đẩy càng nhiều, nếp càng to. Các mảng xô vào nhau cũng uốn các lớp đá và nâng chúng thành núi, qua hàng triệu năm.
> Giải thích ba mươi tư từ EN (giới hạn bốn mươi lăm). Câu dự đoán hai câu, sáu và sáu từ. Mục tiêu chín từ.

#### material exp_towels
material_id: paper_towel
label.en: four paper towels
label.vi: bốn tờ khăn giấy

#### material exp_books
material_id: book
label.en: two heavy books
label.vi: hai quyển sách dày

#### predict exp_pred_folds
label.en: It folds up into hills
label.vi: Nó uốn lên thành đồi
image.brief: [hình vẽ] Giấy cắt style E (SK-104), nhìn ngang ngay mép mặt bàn gỗ nhạt, tường kem: hai quyển sách đứng hai bên (bìa xanh lam và đỏ son trơn, không chữ), giữa là chồng bốn tờ khăn giấy trắng uốn thành ba nếp cao như ba ngọn đồi. Không tay, không người, không chữ, không mũi tên. Ba hình Dự đoán cùng bàn, cùng hai quyển sách. Từ khoá tìm ảnh (EN): paper towels folded between books side view
image.alt.en: A stack of towels folded into hills between books
image.alt.vi: Chồng khăn giấy uốn thành đồi giữa hai quyển sách

#### predict exp_pred_flat
label.en: It stays flat
label.vi: Nó vẫn phẳng
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng bàn: hai quyển sách sát nhau hơn, chồng khăn giấy vẫn nằm phẳng giữa hai quyển. Không tay, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): flat paper towels between books
image.alt.en: A flat stack of towels between two books
image.alt.vi: Chồng khăn giấy phẳng giữa hai quyển sách

#### predict exp_pred_slide
label.en: It slides off the table
label.vi: Nó trượt khỏi bàn
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng bàn: chồng khăn giấy chìa ra ngoài mép bàn, rủ xuống, một quyển sách nằm nghiêng. Không tay, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): paper towels sliding off table edge
image.alt.en: The towels hanging off the edge of the table
image.alt.vi: Chồng khăn giấy rủ ra ngoài mép bàn

#### step exp_s1
text.en: Lay four paper towels in a neat, flat stack on a table.
text.vi: Xếp bốn tờ khăn giấy chồng ngay ngắn, nằm phẳng trên bàn.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), nhìn chéo từ trên xuống mặt bàn gỗ nhạt: bốn tờ khăn giấy trắng chồng ngay ngắn, mép hơi lệch để thấy bốn lớp. Không tay, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): stack of paper towels on table
image.alt.en: Four paper towels in a neat, flat stack
image.alt.vi: Bốn tờ khăn giấy chồng phẳng ngay ngắn

#### step exp_s2
text.en: Stand a book against each short end of the stack.
text.vi: Dựng một quyển sách áp vào mỗi đầu ngắn của chồng khăn giấy.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), nhìn chéo: cùng chồng khăn giấy, hai quyển sách (bìa xanh lam, đỏ son trơn, không chữ) dựng đứng áp sát hai đầu ngắn. Không tay, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): books standing at ends of paper stack
image.alt.en: Two books standing at the ends of the stack
image.alt.vi: Hai quyển sách dựng ở hai đầu chồng khăn giấy

#### step exp_s3
text.en: Slowly push one book towards the other. Stop and look from the side.
text.vi: Đẩy chậm một quyển sách về phía quyển kia. Dừng lại và nhìn từ bên cạnh.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), nhìn ngang ngay mép bàn: quyển sách đỏ son có hai bản mờ phía sau như vừa trượt vào một chút; chồng khăn giấy ở giữa chỉ vẽ phần mép phẳng gần quyển xanh, phần giữa che bằng một mảng giấy kem trơn (không lộ kết quả). Một chấm tròn đỏ son ngang mặt bàn đánh dấu "chỗ mắt nhìn". Không tay, không người, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): book pushed along table side view
image.alt.en: A book sliding in, seen from the table's edge
image.alt.vi: Quyển sách trượt vào, nhìn từ mép bàn

#### step exp_s4
text.en: Push a little more. Compare the folds with what you saw before.
text.vi: Đẩy thêm một chút. So các nếp uốn với lúc trước.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng góc nhìn ngang: hai quyển sách gần nhau hơn bước ba; phần giữa vẫn là mảng giấy kem trơn che chồng khăn (không lộ kết quả). Không tay, không chữ, không mũi tên, không dấu hỏi. Từ khoá tìm ảnh (EN): two books pushed closer side view
image.alt.en: The two books pushed closer together
image.alt.vi: Hai quyển sách được đẩy lại gần nhau hơn
> Hình bước ba, bốn không vẽ sẵn kết quả (để không lộ Quan sát).

#### observe exp_obs_folds
label.en: It folds up into hills
label.vi: Nó uốn lên thành đồi
image.brief: Dùng lại hình `exp_pred_folds`.
image.alt.en: A stack of towels folded into hills between books
image.alt.vi: Chồng khăn giấy uốn thành đồi giữa hai quyển sách

#### observe exp_obs_flat
label.en: It stays flat
label.vi: Nó vẫn phẳng
image.brief: Dùng lại hình `exp_pred_flat`.
image.alt.en: A flat stack of towels between two books
image.alt.vi: Chồng khăn giấy phẳng giữa hai quyển sách

#### observe exp_obs_slide
label.en: It slides off the table
label.vi: Nó trượt khỏi bàn
image.brief: Dùng lại hình `exp_pred_slide`.
image.alt.en: The towels hanging off the edge of the table
image.alt.vi: Chồng khăn giấy rủ ra ngoài mép bàn
> [CẦN KIỂM] Mô hình "đẩy chồng khăn hay vải để làm nếp uốn" là hoạt động phổ biến cho trẻ về núi uốn nếp (ví dụ USGS, NASA hay bảo tàng địa chất; nhiều bản dùng khăn ẩm). Bản này dùng khăn khô để đỡ bẩn; nếu nếp không rõ, người duyệt cân nhắc thêm bước "rắc vài giọt nước" (nước thường, không nóng).

## Quiz

> Hình tư duy: spectrum (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `fill_blank_bank` (q1), `single_choice` bốn lựa chọn (q2, q5), `true_false` (q3; q6 lời Na), `order_sequence` (q4, format bắt buộc của chủ đề). Không `multi_choice` (`_topic.md`). Một câu misconception: q6 `mountains_never_change`.
> Dãy format fbb, sc, tf, os, sc, tf khác bài 2 (tf, fbb, mc, sc, sc, tf) và bài 4 (sc, mc, fbb, tf, sc, tf).
> Kiểu hình: q1, q2, q4, q5 toàn giấy cắt; q3, q6 một ảnh thật.

### q1
id: 35de499b-ee53-4cea-b0b1-419c5e1c9ec8
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `exp_s2`.
image.alt.en: Two books standing at the ends of the stack
image.alt.vi: Hai quyển sách dựng ở hai đầu chồng khăn giấy
sentence.en: When two plates crash into each other, we say they {1}.
sentence.vi: Khi hai mảng đâm vào nhau, ta nói chúng {1}.
answers: q1_collide
hint.en: Think of a word that means two things bump hard into each other.
hint.vi: Em nghĩ tới từ chỉ hai vật đâm mạnh vào nhau.
explanation_correct.en: Yes. Colliding plates squeeze the rock between them.
explanation_correct.vi: Đúng rồi. Các mảng va vào nhau ép chặt lớp đá ở giữa.
explanation_wrong.en: The word is collide. Two plates collide and push rock up.
explanation_wrong.vi: Từ cần điền là va vào nhau. Hai mảng va vào nhau và đẩy đá lên.
> Câu Từ mới (SK-047), DOK 1: ô trống là từ core `collide`. Câu không chứa gốc từ. Bốn thẻ là động từ hay danh từ của bài và bài 2, cùng là giấy cắt. Hình câu hỏi là bước thí nghiệm (không là lựa chọn câu nào); app ẩn.

#### bank q1_collide
label.en: collide
label.vi: va vào nhau
image.brief: Dùng lại hình `read_p3`.
image.alt.en: Two plates pushing together, folding rock into peaks
image.alt.vi: Hai mảng xô vào nhau, uốn đá thành đỉnh núi

#### bank q1_fold
label.en: fold
label.vi: uốn nếp
feedback.en: Rock folds after the plates crash. The missing word is the crash.
feedback.vi: Đá uốn nếp sau khi các mảng đâm vào nhau. Từ còn thiếu là cú đâm ấy.
image.brief: Dùng lại hình `arrange_tight`.
image.alt.en: Rock layers bent into tight, close folds
image.alt.vi: Các lớp đá uốn thành nếp chặt, sát nhau

#### bank q1_uplift
label.en: uplift
label.vi: nâng lên
feedback.en: Uplift is rock being pushed up. It comes after the plates crash.
feedback.vi: Nâng lên là đá bị đẩy lên cao. Việc đó đến sau khi các mảng đâm vào nhau.
image.brief: Dùng lại hình `arrange_peaks`.
image.alt.en: Layers piled into tall, sharp, snowy peaks
image.alt.vi: Các lớp đá chồng thành đỉnh núi cao nhọn có tuyết

#### bank q1_drift
label.en: drift
label.vi: trôi dạt
feedback.en: Drifting is slow moving. Crashing together is a different word.
feedback.vi: Trôi dạt là di chuyển chậm. Đâm vào nhau là một từ khác.
image.brief: Dùng lại hình `read_think_slow` ở bài `trai-dat-chuyen-dong/cac-mang-troi-cham`.
image.alt.en: Two pieces of land, each just a tiny bit moved
image.alt.vi: Hai mảnh đất, mỗi mảnh vừa nhích đi một chút

### q2
id: 6147ca74-8ace-4267-a59a-083437b845ac
format: single_choice
version: 1
dok: 2
prompt.en: Why are there sea shell fossils high up in the Himalayas?
prompt.vi: Vì sao có hoá thạch vỏ sò biển ở trên cao dãy Hi-ma-lay-a?
image.brief: Dùng lại hình `read_p1`.
image.alt.en: Tall, sharp, snowy peaks of the Himalayas
image.alt.vi: Những đỉnh núi cao, nhọn, phủ tuyết của dãy Hi-ma-lay-a
hint.en: Think about where that rock first formed, and what happened next.
hint.vi: Em nghĩ xem lớp đá ấy hình thành ở đâu trước, rồi sau đó ra sao.
explanation_correct.en: Yes. The rock formed under the sea, so colliding plates must have pushed it up.
explanation_correct.vi: Đúng rồi. Đá hình thành dưới biển, nên các mảng va nhau hẳn đã đẩy nó lên cao.
explanation_wrong.en: The rock formed under the sea. Then plates pushed it up into mountains.
explanation_wrong.vi: Đá hình thành dưới biển. Rồi các mảng đẩy nó lên thành núi.
> DOK 2: trả lời câu hỏi mở màn của đoạn một bằng đoạn ba (nâng lên). Bốn lựa chọn giấy cắt khung dọc 4:5, cùng một sườn núi tuyết, chỉ khác chuyện xảy ra. Hình câu hỏi app ẩn.

#### option q2_lifted
correct: true
label.en: Sea floor rock was pushed up into mountains
label.vi: Đá đáy biển bị đẩy lên thành núi
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung dọc 4:5: một sườn núi tuyết cắt lộ các lớp đá trầm tích, trong một lớp gần đỉnh có vài vỏ sò kem nhỏ; dưới chân núi có một dải biển xanh lam mờ như ký ức. Bốn lựa chọn cùng sườn núi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): seashell fossils in mountain rock layers illustration
image.alt.en: Shells inside rock layers high on a mountain
image.alt.vi: Vỏ sò nằm trong lớp đá trên cao sườn núi

#### option q2_birds
correct: false
feedback.en: These shells are inside the rock. Birds could not put them there.
feedback.vi: Những vỏ sò này nằm trong đá. Chim không thể đặt chúng vào đó.
label.en: Birds carried the shells up there
label.vi: Chim mang vỏ sò lên đó
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng sườn núi: một con chim nâu nhỏ bay qua, mỏ ngậm một vỏ sò. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): bird carrying shell over mountain illustration
image.alt.en: A bird flying past with a shell
image.alt.vi: Một con chim bay qua, ngậm vỏ sò

#### option q2_flood
correct: false
feedback.en: The sea never rose that high. The rock itself was lifted up.
feedback.vi: Biển chưa bao giờ dâng cao như vậy. Chính lớp đá đã bị nâng lên.
label.en: The sea once rose to the mountaintops
label.vi: Biển từng dâng lên tới đỉnh núi
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng sườn núi nhưng nước biển xanh lam dâng ngập tới gần đỉnh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): sea flooding up to mountain top illustration
image.alt.en: Sea water rising almost to the peak
image.alt.vi: Nước biển dâng gần tới đỉnh núi

#### option q2_climbers
correct: false
feedback.en: The fossils are millions of years old, far older than any climber.
feedback.vi: Hoá thạch có tuổi hàng triệu năm, già hơn mọi người leo núi rất nhiều.
label.en: Climbers left them behind
label.vi: Người leo núi bỏ quên chúng
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng sườn núi: một chiếc ba lô giấy màu cam nằm trên tuyết, cạnh vài vỏ sò rơi ra. Không người, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): backpack on snowy slope illustration
image.alt.en: An orange backpack on the snow, with shells
image.alt.vi: Một chiếc ba lô cam trên tuyết, cạnh vài vỏ sò

### q3
id: 3ed3dae0-9d6b-4401-bb82-9ffc1562f0e7
format: true_false
version: 1
dok: 2
prompt.en: The Himalayas are still rising today.
prompt.vi: Ngày nay dãy Hi-ma-lay-a vẫn đang cao thêm.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: Tall, sharp, snowy peaks of the Himalayas
image.alt.vi: Những đỉnh núi cao, nhọn, phủ tuyết của dãy Hi-ma-lay-a
answer: true
hint.en: Is the plate carrying India still pushing into Asia?
hint.vi: Mảng mang Ấn Độ có còn đẩy vào châu Á không?
explanation_correct.en: Yes. The plates still push, so the Himalayas keep rising, a little each year.
explanation_correct.vi: Đúng rồi. Các mảng vẫn đẩy, nên dãy Hi-ma-lay-a mỗi năm vẫn cao thêm một chút.
explanation_wrong.en: It is true. The plates are still pushing, so the mountains still rise.
explanation_wrong.vi: Câu này đúng. Các mảng vẫn đang đẩy, nên núi vẫn cao thêm.
feedback_false.en: They have not stopped. The plates are still pushing them up.
feedback_false.vi: Núi chưa ngừng cao. Các mảng vẫn đang đẩy núi lên.
> DOK 2: suy ra từ "các mảng vẫn đang trôi" (bài 2) và đoạn ba. Hình câu q2 (ẩn) và q3 (hiện) là cùng ảnh; trong lượt chỉ hiện một lần.

### q4
id: 70db6612-e0ed-4ccf-b5cb-54e9ce29b9a4
format: order_sequence
version: 1
dok: 2
prompt.en: Put the sea shell's journey in order, from first to last.
prompt.vi: Em xếp hành trình của chiếc vỏ sò theo thứ tự, từ đầu tới cuối.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Rock layers bent into waves in a cliff
image.alt.vi: Các lớp đá uốn thành làn sóng trên vách núi
answer: q4_sea, q4_buried, q4_pushed, q4_uncovered
hint.en: Start where the animal lived. End where a climber could find it.
hint.vi: Em bắt đầu từ nơi con vật sống. Kết thúc ở nơi người leo núi có thể tìm thấy.
explanation_correct.en: Yes. Plates lifted the buried shell up high, so weather could then uncover it.
explanation_correct.vi: Đúng rồi. Các mảng nâng vỏ sò đang bị vùi lên cao, nên sau đó mưa gió mới làm lộ nó ra.
explanation_wrong.en: The order is sea floor, buried in rock, pushed up, then uncovered.
explanation_wrong.vi: Thứ tự là đáy biển, bị vùi trong đá, bị đẩy lên, rồi lộ ra.
> Soát K10: bước "uncovered" dựa trên đoạn một (người leo núi tìm thấy vỏ sò) và đoạn năm (mưa, băng, gió bào mòn núi). Đếm từ EN: hint 12; đúng 13; sai 12.
> DOK 2: ráp đoạn một, ba, năm thành một chuỗi mới (format bắt buộc của chủ đề). Khác chuỗi Chơi (mức ép). Bốn thẻ giấy cắt khung vuông 1:1 (khung `order_item`), cùng nền, cùng chiếc vỏ sò kem. Hình câu hỏi là ảnh thật (một kiểu riêng, không phải lựa chọn); app ẩn.

#### item q4_sea
label.en: A sea animal dies on the sea floor
label.vi: Một con vật biển chết dưới đáy biển
image.brief: [hình vẽ] Giấy cắt style E (SK-104), thẻ vuông 1:1: nước biển xanh lam, một vỏ sò kem nằm trên đáy cát vàng nhạt. Bốn thẻ cùng khung, cùng vỏ sò. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): seashell on sea floor illustration
image.alt.en: A shell lying on a sandy sea floor
image.alt.vi: Một vỏ sò nằm trên đáy biển cát

#### item q4_buried
label.en: Mud buries it and slowly turns to rock
label.vi: Bùn vùi lấp nó và dần thành đá
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung: vỏ sò nằm trong một lớp đá xám, trên đó thêm ba lớp đá kem, nâu nhạt, gạch; nước biển ở trên cùng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): shell buried in rock layers illustration
image.alt.en: The shell buried deep in layers of rock
image.alt.vi: Vỏ sò bị vùi sâu trong các lớp đá

#### item q4_pushed
label.en: Plates push the rock layers up high
label.vi: Các mảng đẩy lớp đá lên cao
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung: các lớp đá uốn nếp nhô thành núi, vỏ sò vẫn nằm bên trong một lớp, không lộ ra ngoài. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): shell inside folded mountain rock illustration
image.alt.en: The shell hidden inside rock in a mountain
image.alt.vi: Vỏ sò nằm khuất trong đá của một ngọn núi

#### item q4_uncovered
label.en: Rain and ice uncover it on a mountain
label.vi: Mưa và băng làm nó lộ ra trên núi
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung: sườn núi tuyết, vài giọt mưa xanh, mặt đá bị mòn để lộ vỏ sò trên bề mặt. Không mũi tên, không chữ, không người. Từ khoá tìm ảnh (EN): fossil shell exposed on mountain slope illustration
image.alt.en: The shell showing on a worn mountain slope
image.alt.vi: Vỏ sò lộ ra trên sườn núi bị mòn

### q5
id: 33768eda-4665-4f0c-b28b-2b0c8c1ac335
format: single_choice
version: 1
dok: 3
prompt.en: Mountain A is tall with sharp peaks. Mountain B is low and rounded. What is the best reason?
prompt.vi: Núi A cao, đỉnh nhọn. Núi B thấp và tròn. Lý do đúng nhất là gì?
image.brief: Dùng lại hình `read_p5`.
image.alt.en: Low, rounded, forest-covered hills fading into blue haze
image.alt.vi: Những ngọn đồi thấp, tròn, phủ rừng, mờ dần trong sương xanh
hint.en: Think about what happens to mountains over a very long time.
hint.vi: Em nghĩ xem núi thay đổi thế nào qua một thời gian rất dài.
explanation_correct.en: Yes. Mountain B is older, so rain, ice and wind have worn it down longer.
explanation_correct.vi: Đúng rồi. Núi B già hơn, nên mưa, băng và gió đã bào mòn nó lâu hơn.
explanation_wrong.en: Mountain B is older. It has been worn down for much longer.
explanation_wrong.vi: Núi B già hơn. Nó đã bị bào mòn lâu hơn rất nhiều.
> Soát K10: dựa trên đoạn năm (núi trẻ cao nhọn, núi già thấp tròn vì bị bào mòn). Đếm từ EN: câu hỏi 8 · 6 · 5; hint 11; đúng 14; sai 12; feedback dài nhất 11.
> DOK 3 "chọn lý do đúng nhất": bé nối đoạn ba (núi trẻ vẫn đang cao) với đoạn năm (núi già bị mòn). Bốn lựa chọn giấy cắt khung dọc 4:5, cùng hai ngọn núi A (trái, nhọn) và B (phải, tròn thấp), chỉ khác vật thêm vào để minh hoạ lý do. Hình câu hỏi app ẩn. Câu hỏi ba câu, tám, sáu, năm từ.

#### option q5_older
correct: true
label.en: B is much older, so it has worn down longer
label.vi: B già hơn nhiều, nên đã bị mòn lâu hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung dọc 4:5: hai ngọn núi cạnh nhau, A nhọn có tuyết, B thấp tròn phủ rừng; trên B có vài giọt mưa xanh và một dải gió kem mảnh. Bốn lựa chọn cùng hai ngọn núi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): young and old mountains weathering illustration
image.alt.en: Rain and wind on the low, rounded mountain
image.alt.vi: Mưa và gió trên ngọn núi thấp, tròn

#### option q5_younger
correct: false
feedback.en: Young mountains are the tall, sharp ones. Low, rounded ones are old.
feedback.vi: Núi trẻ là núi cao, nhọn. Núi thấp, tròn là núi già.
label.en: B is younger and has not grown yet
label.vi: B trẻ hơn và chưa kịp cao
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng hai ngọn núi: dưới chân B có một mầm cây nhỏ xanh như "vừa mới mọc". Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): small sprout at foot of hill illustration
image.alt.en: A tiny sprout at the foot of the low mountain
image.alt.vi: Một mầm cây nhỏ dưới chân ngọn núi thấp

#### option q5_same
correct: false
feedback.en: Mountains change. They grow, then rain, ice and wind wear them down.
feedback.vi: Núi có thay đổi. Núi cao lên, rồi mưa, băng và gió bào mòn núi.
label.en: They were made that way and never change
label.vi: Chúng sinh ra đã vậy và không đổi
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng hai ngọn núi, không thêm gì, trời trong lặng gió. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): two mountains still calm illustration
image.alt.en: The two mountains under a calm, clear sky
image.alt.vi: Hai ngọn núi dưới bầu trời trong, lặng gió

#### option q5_sun
correct: false
feedback.en: The Sun does not make mountains grow. Colliding plates push them up.
feedback.vi: Mặt Trời không làm núi cao lên. Các mảng va vào nhau đẩy núi lên.
label.en: A is closer to the Sun, so it grows
label.vi: A gần Mặt Trời hơn, nên cao lên
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng hai ngọn núi: Mặt Trời vàng hoè to ngay trên đỉnh A. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): sun above sharp mountain peak illustration
image.alt.en: A big Sun right above the sharp mountain
image.alt.vi: Mặt Trời to ngay trên ngọn núi nhọn

### q6
id: f3d6c5da-257a-48fc-be69-53b747f72e9a
format: true_false
version: 1
dok: 3
misconception: mountains_never_change
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Mountains have always looked the same. They never grow or shrink.
statement.vi: Núi xưa nay vẫn trông như vậy. Núi không bao giờ cao lên hay thấp đi.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A long chain of snowy peaks in the Andes
image.alt.vi: Một dãy dài đỉnh núi tuyết của dãy An-đét
hint.en: Think about the rising Himalayas and the old, rounded hills.
hint.vi: Em nghĩ tới dãy Hi-ma-lay-a đang cao thêm và những ngọn đồi già, tròn.
explanation_correct.en: Mountains grow when plates push, and they slowly wear down over time.
explanation_correct.vi: Núi cao lên khi các mảng đẩy, và từ từ mòn thấp đi theo thời gian.
explanation_wrong.en: It is false. Mountains grow as plates push and shrink as weather wears them.
explanation_wrong.vi: Câu này sai. Núi cao lên khi các mảng đẩy và thấp đi khi bị mưa gió bào mòn.
feedback_true.en: They only seem the same, because the changes take millions of years.
feedback_true.vi: Núi chỉ có vẻ như không đổi, vì thay đổi mất hàng triệu năm.
> Soát K10: dựa trên đoạn ba (Hi-ma-lay-a vẫn đang cao) và đoạn năm (núi già mòn thấp). Đếm từ EN: lời Na 11; hint 10; đúng 12; sai 14; feedback 11.
> DOK 3: bắt lỗi lời Na (ý sai `mountains_never_change`), dùng hai ví dụ trái chiều (núi đang cao lên, núi đã mòn). `explanation_correct` đứng một mình (thẻ ôn), mười hai từ. Hình câu hỏi là ảnh An-đét (khác ảnh câu q3, q5).

## Câu hỏi mở

> Câu "Vì sao…" (DOK 3), nối ý chính một, hai (va nhau, nâng lên) với đoạn bốn (dãy núi đánh dấu chỗ mảng gặp nhau). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: 049300f2-e670-4389-a2a4-290a1e26765a
type: open_response
version: 1
dok: 3
prompt.en: Why are most tall mountain ranges found near the edges of plates?
prompt.vi: Vì sao phần lớn các dãy núi cao nằm gần rìa các mảng?
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang: Trái Đất theo bộ mảnh chung của Discoverer #7 (không châu lục thật), mặt quả cầu chia thành vài tấm mảng giấy màu đất có mép rõ; dọc theo hai mép mảng có những dãy đỉnh núi nhỏ màu nâu có chóp trắng, giữa các tấm mảng trơn phẳng. Không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): mountain ranges along plate edges globe illustration
image.alt.en: A globe with mountains along the edges of plates
image.alt.vi: Quả cầu có núi mọc dọc theo rìa các mảng
hints.1.en: Think about what happens where two plates collide.
hints.1.vi: Em nghĩ xem điều gì xảy ra ở nơi hai mảng va vào nhau.
hints.2.en: Think about the middle of a plate. Is anything pushing there?
hints.2.vi: Em nghĩ tới phần giữa một mảng. Ở đó có gì đẩy không?
sample.en: Mountains grow where plates collide. The rock folds and is pushed up. Nothing pushes the rock in the middle of a plate. So tall mountains do not grow there.
sample.vi: Núi mọc lên ở nơi các mảng va vào nhau. Đá uốn nếp và bị đẩy lên. Ở giữa một mảng, không có gì đẩy đá. Vì vậy núi cao không mọc lên ở đó.
> Câu hỏi mười hai từ; câu mẫu hai mươi chín từ (giới hạn bốn mươi), câu dài nhất mười từ (lượt 7 tách câu ba theo `age_words_en`). Hình là sơ đồ quả cầu giấy cắt (không bản đồ thật, luật bản đồ).
> [CẦN KIỂM] Phần lớn dãy núi trẻ, cao nằm ở hay gần ranh giới mảng; vài dãy núi già nằm giữa mảng (Áp-pa-lát, U-ran) vì xưa kia ranh giới mảng ở đó. "Most tall" là cách nói cho trẻ. Nguồn (chưa mở): USGS, "This Dynamic Earth".

#### point open_collide
text.en: Plates collide at their edges
text.vi: Các mảng va nhau ở rìa

#### point open_fold
text.en: Rock folds and is lifted
text.vi: Đá uốn nếp và được nâng lên

#### point open_middle
text.en: No push in the middle
text.vi: Ở giữa mảng không có lực đẩy

## Từ vựng

> Bốn từ core (collide, fold, uplift, mountain range), cả bốn in đậm một lần ở phần Đọc (`folds` nhận đuôi -s; `**mountain ranges**{mountain_range}`). `erosion` không lặp (từ core Discoverer *Đá và đất* bài 6).

### collide
id: 26de80ea-8e19-4ee8-b077-b2dafcf2a3df
tier: core
term.en: collide
term.vi: va vào nhau
example.en: When two balls collide, they bounce apart.
example.vi: Khi hai quả bóng va vào nhau, chúng nảy ra hai phía.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: Two plates pushing together, folding rock into peaks
image.alt.vi: Hai mảng xô vào nhau, uốn đá thành đỉnh núi

### fold
id: 24f918b2-bcdb-4629-8146-4a16caa90d91
tier: core
term.en: fold
term.vi: nếp uốn
example.en: You can see big folds in the rock of some cliffs.
example.vi: Em có thể thấy những nếp uốn lớn trong đá của một số vách núi.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Rock layers bent into waves in a cliff
image.alt.vi: Các lớp đá uốn thành làn sóng trên vách núi

### uplift
id: 89c47954-fc11-4ee5-b327-cef806e47004
tier: core
term.en: uplift
term.vi: sự nâng lên
example.en: Uplift can carry sea floor rock to the top of a mountain.
example.vi: Sự nâng lên có thể đưa đá đáy biển lên tới đỉnh núi.
image.brief: Dùng lại hình `arrange_peaks`.
image.alt.en: Layers piled into tall, sharp, snowy peaks
image.alt.vi: Các lớp đá chồng thành đỉnh núi cao nhọn có tuyết

### mountain_range
id: 305838db-82f5-420e-812e-6d14841d7c20
tier: core
term.en: mountain range
term.vi: dãy núi
example.en: The Andes are the longest mountain range on land.
example.vi: Dãy An-đét là dãy núi dài nhất trên đất liền.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A long chain of snowy peaks in the Andes
image.alt.vi: Một dãy dài đỉnh núi tuyết của dãy An-đét
> [CẦN KIỂM] An-đét dài khoảng bảy nghìn ki-lô-mét, là dãy núi dài nhất trên đất liền (sống núi giữa đại dương dài hơn nhưng nằm dưới biển, bài 2). Nguồn (chưa mở): USGS hay National Geographic Education, "Andes".

## Thưởng

### matterhorn
id: 7b659b33-7963-4a2c-b7b9-4ca10c56ca6e
set: moving_earth
rarity: common
name.en: The Matterhorn
name.vi: Núi Mát-tơ-hon
tag.en: A peak built where two plates met
tag.vi: Một đỉnh núi dựng lên nơi hai mảng gặp nhau
fact.en: The top of the Matterhorn is rock that came from Africa's plate!
fact.vi: Phần đỉnh núi Mát-tơ-hon là đá đến từ mảng châu Phi!
image.brief: [ảnh] Núi Matterhorn (dãy An-pơ) đỉnh nhọn hình tháp, có tuyết, trời hoàng hôn hồng cam (Commons CC0; bản trời xanh đều CC BY-SA); không người, không cáp treo, không nhà, không chữ; cắt vuông. Từ khoá tìm ảnh (EN): Matterhorn sunset
image.alt.en: A sharp, snowy mountain peak under a pink sky
image.alt.vi: Một đỉnh núi tuyết nhọn dưới bầu trời hồng
> [CẦN KIỂM] Phần trên của Matterhorn thuộc lớp phủ Dent Blanche, gốc từ mảng A-đri-a-tích (mảnh của mảng châu Phi), bị đẩy chồng lên đá gốc châu Âu. Nguồn (chưa mở): Swiss Geological Survey (swisstopo), "Matterhorn geology"; tài liệu địa chất An-pơ (đọc đối chiếu). `fact` thẻ không trùng `fact` đoạn năm. Thẻ khớp đoạn bốn (An-pơ).

## Ghi chú cho hoạ sĩ

- **Ảnh thật:** Hi-ma-lay-a (`read_p1`), lớp đá uốn nếp (`read_p2`), An-đét (`read_p4`, bài 4 câu w2 dùng lại), núi Áp-pa-lát tròn thấp (`read_p5`), bốn lựa chọn w2 (vách đá nhiều lớp, dung nham, hồ đóng băng, cát ướt), thẻ thưởng Matterhorn. Không người leo núi, không lều, không cờ, không cáp treo, không chữ. Không ảnh bản đồ.
- **Giấy cắt style E (SK-104):** **bộ bốn lớp đá trầm tích chung** (kem, nâu nhạt, gạch, xám) cho `read_p3`, ba `think`, năm thẻ Chơi, bốn thẻ q4, bốn lựa chọn q2; bài 7 (người B) có thể dùng lại. Hai khối mảng xám ở thẻ Chơi xích lại gần dần, là manh mối thứ hai.
- **Chuỗi cùng cảnh (luật khung 8):** ba `think` cùng khung tròn, cùng bộ lớp; năm thẻ Chơi cùng khung, cùng đường đáy; ba hình Dự đoán cùng bàn, cùng hai quyển sách (bìa trơn, không chữ); bước ba, bốn cùng góc nhìn ngang, phần chồng khăn che bằng mảng kem trơn (không lộ kết quả); bốn lựa chọn q2 cùng sườn núi; bốn thẻ q4 cùng khung vuông và cùng chiếc vỏ sò; bốn lựa chọn q5 cùng hai ngọn núi A, B.
- **Hình câu hỏi mở:** quả cầu theo bộ mảnh Discoverer #7 chia mảng giấy, **không** châu lục thật (luật bản đồ Việt Nam).
- **Thí nghiệm:** không vẽ tay, không vẽ bé; khăn giấy trắng trơn, sách bìa trơn. Icon đồ dùng `paper_towel`, `book` từ thư viện chung.
- **Ảnh thật (cần tìm): chín** (`read_p1`, `read_p2`, `read_p4`, `read_p5`, bốn lựa chọn w2, thẻ thưởng). **Hình vẽ mới (giấy cắt): khoảng ba mươi** (`read_p3`; ba `think`; năm thẻ Chơi; ba Dự đoán; bốn bước; bốn lựa chọn q2; bốn thẻ q4; bốn lựa chọn q5; hình câu hỏi mở).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu q2 (ẩn), hình câu q3 (hiện) | 3 |
| `read_p2` | đoạn hai, hình câu q4 (ẩn), từ `fold` | 3 |
| `read_p3` | đoạn ba, thẻ từ `q1_collide`, từ `collide` | 3 |
| `read_p4` | đoạn bốn, hình câu q6 (hiện), từ `mountain_range` | 3 |
| `read_p5` | đoạn năm, hình câu q5 (ẩn) | 2 |
| `arrange_tight` | thẻ Chơi, thẻ từ `q1_fold` | 2 |
| `arrange_peaks` | thẻ Chơi, thẻ từ `q1_uplift`, từ `uplift` | 3 |
| `w2_pressed` | lựa chọn w2, hình câu w2 (ẩn) | 2 |
| `exp_pred_folds`, `exp_pred_flat`, `exp_pred_slide` | Dự đoán, Quan sát | 2 mỗi ảnh |
| `exp_s2` | bước hai, hình câu q1 (ẩn) | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: `read_p5` bài 2 (w1), bốn lựa chọn w2, bốn thẻ q1 (một mượn bài 2), bốn lựa chọn q2, `read_p1` (q3), bốn thẻ q4, bốn lựa chọn q5, `read_p4` (q6). Không ảnh nào hiện hai lần.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` (w1, ôn `trai-dat-chuyen-dong/cac-mang-troi-cham`), `single_choice` (w2, ôn `da-va-dat/da-sinh-ra-the-nao`). Đọc: `read_passage` (năm đoạn, `stop.after: 2`, ba `think`, một `fact` ở đoạn năm, bốn từ in đậm, `**mountain ranges**{mountain_range}`), `word_list` (bốn từ core). Chơi: `arrange_board` `axis` (năm ô, **không** `fixed`, năm thẻ bé đặt, `axis.low`/`axis.high`). Thí nghiệm: `home_experiment` (hai đồ dùng `paper_towel`, `book`; ba Dự đoán; bốn bước, không `adult.*`; ba Quan sát). Quiz: `fill_blank_bank` (bốn thẻ), `single_choice` ×2, `true_false` ×2 (q6 lời Na), `order_sequence` (bốn thẻ). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `matterhorn` (`common`, bộ `moving_earth`).
- **Tham chiếu:** `misconception: mountains_never_change` (q6) → `_topic.md`. `recall_from.lesson`: bài 2 cùng chủ đề (soạn cùng lượt), Discoverer `da-va-dat/da-sinh-ra-the-nao`. Ảnh mượn bài 2 (`read_p5` ở w1, `read_think_slow` ở q1): chạy `ids` bài 2 trước bài 3.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 36 · 39 · 41 · 37 · 36 = 189; câu Dừng lại nghĩ mười ba (hai câu); mục tiêu thí nghiệm 9; bước dài nhất 13; giải thích 34; câu hỏi mở 12; câu mẫu 30; ý chính 10 · 11 · 12. Câu EN dài nhất trong đoạn đọc mười hai từ. Giải thích, gợi ý, phản hồi Quiz đều dưới mười lăm từ (dài nhất: q2 đúng 14, q4 đúng 13, q6 sai 14).
- **SK-136 (08/12):** đoạn hai, bốn, năm viết lại chữ (câu đầu không thuật ngữ); `w2` đổi nhãn lựa chọn nên `version` 2; thêm `> Câu hỏi trục`; K14 = 4 (collide, fold, uplift, mountain range). Ảnh không đổi; không ảnh mới, không ảnh thừa.
- **An toàn (tự rà):** đồ dùng không có chữ cấm; không đồ ăn; đẩy sách chậm trên mặt bàn (`safety`); không chụp, quay, gửi. Không bước nào người lớn làm thay.
- **Giọng đọc:** VI không chữ số; nghe thử "Hi-ma-lay-a", "An-pơ", "An-đét", "Áp-pa-lát", "Ê-vơ-rét", "Mát-tơ-hon", "mi-li-mét", "nếp uốn". EN nghe thử "Himalayas", "Appalachians", "Matterhorn", "uplift".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** fossil, creatures, collide, crumple, folds, uplift, range, Himalayas, Alps, Andes, Appalachians, rounded, millimetres.
