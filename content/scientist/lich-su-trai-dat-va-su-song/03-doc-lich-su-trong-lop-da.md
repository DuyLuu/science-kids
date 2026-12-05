---
id: 4a218d1f-08a1-45f1-be14-158093e1a134
topic: lich-su-trai-dat-va-su-song
slug: doc-lich-su-trong-lop-da
order: 3
stage: core
est_minutes: 15
sensitive: false
archived: false
ai_draft: true
thinking_tool: layer
---

## Tiêu đề
en: Reading the past in rock layers
vi: Đọc lịch sử trong các lớp đá
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (`new-earth-history-and-life` bài 3). Tên đã đổi ở SK-100 (tránh trùng Discoverer *Khủng long* bài 3, G4).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-108, ngày 05/12/2026, người A. Mọi dòng `id:` để trống; dev chạy `ids` sau bài 2.

## Mục tiêu
en: I can use rock layers and fossils to tell which is older.
vi: Em dùng được các lớp đá và hoá thạch để biết cái nào cổ hơn.
> Mười hai từ EN. G1–G5: một cách đọc bằng chứng của tự nhiên; không xoay quanh một vách đá, một nước hay một nhà khoa học (không nêu tên Grand Canyon, đã là `fact` ở *Trái Đất chuyển động* bài 7).
> Ranh giới (G4): Discoverer *Khủng long* bài 3 dạy hoá thạch là xương, răng, trứng, dấu chân; Discoverer *Đá và đất* bài 7 dạy xương vỏ bị vùi thành đá, dấu in; Scientist *Trái Đất chuyển động* bài 7 dạy đá trầm tích hình thành từ các lớp (`sedimentary_rock`, `deposition`). Bài này không dạy lại cách hoá thạch hình thành; phần mới là **đọc thứ tự**: lớp dưới thường cổ hơn, hoá thạch cổ như lớp chứa nó, thứ tự hoá thạch giống nhau ở khắp nơi, và trường hợp lớp bị lật (câu q5).

## Ý chính
1.en: In layers of rock, the lower layers are usually older.
1.vi: Trong các lớp đá, lớp nằm dưới thường cổ hơn.
2.en: Fossils in each layer show what lived at that time.
2.vi: Hoá thạch trong mỗi lớp cho biết sinh vật nào sống vào thời đó.
3.en: The same order of fossils appears in rocks all over the world.
3.vi: Ở khắp thế giới, hoá thạch trong đá xếp theo cùng một thứ tự.
> Từ cụ thể tới trừu tượng: lớp dưới cổ hơn → hoá thạch mang tuổi của lớp → thứ tự chung trên cả hành tinh. Câu EN mười, mười, mười hai từ.
> Ghép ý chính với đoạn đọc (đếm tay; máy chạy `--key-points` lại): ý một ↔ đoạn hai (trùng nguyên câu đầu); ý hai ↔ đoạn ba (trùng nguyên câu đầu); ý ba ↔ đoạn năm (trùng nguyên câu đầu). Câu đầu đoạn một chung "rock", "layer" với ý một (hai từ), ít hơn đoạn hai (năm từ).

## Khởi động

> Hai câu, cùng dạng `single_choice` nhưng ôn hai chủ đề khác, DOK một: w1 ôn Discoverer *Khủng long* bài 3 (hoá thạch là dấu vết sinh vật từ rất lâu, đã thành đá); w2 ôn Scientist *Trái Đất chuyển động* bài 7 (đá trầm tích hình thành từ các lớp; nền cho đoạn một).

### w1
id: 48d30953-adae-41ab-b676-8414e9a86f4f
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: khung-long/hoa-thach-ke-chuyen-khung-long
prompt.en: Which of these is a fossil?
prompt.vi: Vật nào dưới đây là hoá thạch?
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A cliff with many flat stripes of rock
image.alt.vi: Vách đá có nhiều sọc đá nằm ngang
hint.en: A fossil is a sign of life from very long ago, kept in rock.
hint.vi: Hoá thạch là dấu vết sự sống từ rất lâu, được giữ lại trong đá.
explanation_correct.en: Yes. A footprint pressed in mud long ago can harden into rock.
explanation_correct.vi: Đúng rồi. Dấu chân in trên bùn từ rất lâu có thể cứng lại thành đá.
explanation_wrong.en: The answer is the footprint in rock. It was made by an animal long ago.
explanation_wrong.vi: Đáp án là dấu chân trên đá. Một con vật đã để lại nó từ rất lâu.
> Bốn lựa chọn ảnh chụp màu ngoài trời. Hình câu hỏi là ảnh đoạn một; app ẩn.

#### option w1_footprint
correct: true
label.en: A dinosaur footprint in rock
label.vi: Dấu chân khủng long trên đá
image.brief: [ảnh] Một dấu chân khủng long ba ngón in trên mặt đá phẳng ngoài trời, chụp từ trên xuống (Commons CC0, CC BY, hoặc NPS, BLM phạm vi công cộng); khác ảnh dấu chân đã dùng ở Discoverer *Khủng long* bài 3 nếu được. Không người, không thước, không biển chữ, không vạch sơn. Từ khoá tìm ảnh (EN): dinosaur footprint rock three toes
image.alt.en: A three-toed dinosaur footprint in flat rock
image.alt.vi: Dấu chân khủng long ba ngón trên đá phẳng

#### option w1_pebble
correct: false
feedback.en: A pebble is rounded by water. It holds no sign of life.
feedback.vi: Hòn sỏi được nước mài tròn. Nó không mang dấu vết sự sống.
label.en: A smooth river pebble
label.vi: Hòn sỏi trơn dưới suối
image.brief: [ảnh] Vài hòn sỏi tròn trơn dưới làn nước suối trong, nắng (Commons CC0, CC BY). Không người, không tay, không chữ. Từ khoá tìm ảnh (EN): smooth pebbles stream water
image.alt.en: Smooth pebbles under clear stream water
image.alt.vi: Những hòn sỏi trơn dưới nước suối trong

#### option w1_seashell
correct: false
feedback.en: This shell is from today. It has not turned to rock.
feedback.vi: Vỏ ốc này là của ngày nay. Nó chưa hoá đá.
label.en: A fresh seashell on a beach
label.vi: Vỏ sò mới trên bãi biển
image.brief: [ảnh] Một vỏ sò trắng hồng còn mới nằm trên cát ướt bãi biển (Commons CC0, CC BY). Không người, không tay, không chữ. Từ khoá tìm ảnh (EN): seashell on wet beach sand
image.alt.en: A pinkish seashell on wet sand
image.alt.vi: Một vỏ sò hồng nhạt trên cát ướt

#### option w1_leaf
correct: false
feedback.en: These leaves fell this year. They will rot away, not turn to rock.
feedback.vi: Những chiếc lá này mới rụng năm nay. Chúng sẽ mục đi, không hoá đá.
label.en: Fresh fallen leaves
label.vi: Lá mới rụng
image.brief: [ảnh] Hai chiếc lá đỏ mới rụng nằm trên một tảng đá ướt có rêu (Commons CC0, CC BY). Hình thật là hai lá trên đá ướt, không phải nền rừng (designer 1, 05/12). Không người, không chữ. Từ khoá tìm ảnh (EN): fallen leaves wet rock
image.alt.en: Two red fallen leaves on a wet rock
image.alt.vi: Hai chiếc lá đỏ rụng trên đá ướt
> (content-editor 05/12) Đổi `label` và `feedback` cho khớp hình: hình có hai lá trên đá, không phải một lá trên nền rừng. Đáp án, DOK giữ nguyên.

### w2
id: 1b3bbf28-4818-4862-8123-a8df697aa97d
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: trai-dat-chuyen-dong/chu-trinh-da
prompt.en: Which kind of rock forms when layers of mud and sand are pressed together?
prompt.vi: Loại đá nào hình thành khi các lớp bùn và cát bị ép lại với nhau?
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Mud and sand settling in layers under water
image.alt.vi: Bùn và cát lắng thành từng lớp dưới nước
hint.en: Remember the three kinds of rock in the rock cycle.
hint.vi: Em nhớ lại ba loại đá trong chu trình đá.
explanation_correct.en: Yes. Sedimentary rock forms in layers, and fossils are found in it.
explanation_correct.vi: Đúng rồi. Đá trầm tích hình thành theo từng lớp, và hoá thạch nằm trong loại đá này.
explanation_wrong.en: The answer is sedimentary rock. It forms from layers pressed together.
explanation_wrong.vi: Đáp án là đá trầm tích. Nó hình thành từ các lớp bị ép lại.
> Bốn lựa chọn giấy cắt cùng khung dọc 4:5, nền kem, mỗi hình một khối đá đứng riêng (một bảng một kiểu hình). Hình câu hỏi là hình đoạn hai (giấy cắt); app ẩn; `alt` không gọi tên loại đá.

#### option w2_sedimentary
correct: true
label.en: Sedimentary rock
label.vi: Đá trầm tích
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung dọc 4:5, nền kem: một khối đá có nhiều sọc ngang màu be, nâu, cam xếp chồng. Bốn lựa chọn cùng nền, cùng cỡ khối đá. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): striped layered rock block illustration
image.alt.en: A block of rock with flat, coloured stripes
image.alt.vi: Khối đá có các sọc màu nằm ngang

#### option w2_igneous
correct: false
feedback.en: Igneous rock forms when melted rock cools, not from layers.
feedback.vi: Đá mác-ma hình thành khi đá nóng chảy nguội đi, không phải từ các lớp.
label.en: Igneous rock
label.vi: Đá mác-ma
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: một khối đá lốm đốm hạt hồng, trắng, đen, không có sọc. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): speckled granite block illustration
image.alt.en: A speckled block of pink, white and black rock
image.alt.vi: Khối đá lốm đốm hồng, trắng, đen

#### option w2_metamorphic
correct: false
feedback.en: Metamorphic rock is changed by heat and squeezing deep underground.
feedback.vi: Đá biến chất bị nhiệt và sức ép sâu dưới đất làm thay đổi.
label.en: Metamorphic rock
label.vi: Đá biến chất
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: một khối đá có những dải sáng tối uốn lượn như bị bóp méo. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): rock block wavy bands illustration
image.alt.en: A rock block with wavy, squeezed bands
image.alt.vi: Khối đá có những dải uốn lượn bị ép

#### option w2_crystal
correct: false
feedback.en: A crystal grows from minerals. It does not build up from mud.
feedback.vi: Tinh thể lớn lên từ khoáng chất. Nó không tích lên từ bùn.
label.en: A quartz crystal
label.vi: Tinh thể thạch anh
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: một tinh thể thạch anh trong suốt sáu cạnh, đầu nhọn, đứng trên một mẩu đá. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): clear quartz crystal point illustration
image.alt.en: A clear, pointed quartz crystal on a rock
image.alt.vi: Tinh thể thạch anh trong, đầu nhọn trên đá
> Tên VI "đá mác-ma", "đá trầm tích", "đá biến chất", "thạch anh" lấy theo *Trái Đất chuyển động* bài 6, 7 (đã [CẦN KIỂM] ở đó).

## Đọc

> Năm đoạn, hai trăm mười lăm từ EN (đếm tay 05/12: bốn mươi tư, bốn mươi, bốn mươi bảy, bốn mươi, bốn mươi tư), mỗi câu tối đa mười bốn từ. Ký tự EN (bỏ `**`, `{key}`, đếm tay): khoảng 225 · 235 · 245 · 245 · 255. VI khoảng 215 · 225 · 245 · 245 · 250. Dưới mức 290 / 270.
> Mạch: các lớp đá như trang sách, sông biển thả bùn cát từng lớp (nhắc lại) → lớp dưới thường cổ hơn, đọc từ dưới lên → hoá thạch cổ như lớp chứa nó → bọ ba thuỳ ở lớp sâu, cúc đá và khủng long cao hơn, thú gần trên cùng; tất cả là hồ sơ hoá thạch → thứ tự này giống nhau ở khắp thế giới, nên so được lớp đá ở nơi xa.
> Dừng lại nghĩ sau đoạn hai: vỏ ốc ở thấp, xương ở cao, cái nào cổ hơn; đoạn ba trả lời.
> Từ in đậm: bury (đoạn ba), trilobites, ammonites, fossil record (đoạn bốn). Không in đậm `fossil`, `sedimentary rock`, `deposition`, `sediment`, `layer`.
> Hình: hai ảnh thật (vách đá nhiều lớp; dùng ở đoạn một) và bốn hình giấy cắt (lắng lớp, hoá thạch trong lớp, vách đá có bốn nhóm hoá thạch, hai vách đá ở hai nơi). Đoạn năm nói ba châu lục, không ví dụ Việt Nam (pm 05/12).

### read
id: f6ccb582-478e-4307-9385-70f34e49e84a
type: read_passage
version: 1
stop.after: 2
stop.question.en: A shell lies low in a cliff, and a bone higher up. Which is older?
stop.question.vi: Một vỏ ốc nằm thấp trong vách đá, một chiếc xương nằm cao hơn. Cái nào cổ hơn?

#### paragraph read_p1
text.en: Rock layers are like the pages of a history book. Rivers and seas drop mud and sand, one layer at a time. Over millions of years, the layers press into rock. You can see them as stripes in cliffs and riverbanks.
text.vi: Các lớp đá giống như những trang của một cuốn sách lịch sử. Sông và biển thả bùn, cát xuống, từng lớp một. Qua hàng triệu năm, các lớp bị ép thành đá. Em thấy chúng như những sọc ngang trên vách đá và bờ sông.
image.brief: [ảnh] Một vách đá trầm tích cao có nhiều lớp nằm ngang rõ, màu be, nâu, đỏ cam xen nhau, chụp ngoài trời ban ngày từ xa vừa (Commons CC0, CC BY, hoặc USGS, NPS phạm vi công cộng); không phải Grand Canyon (đã dùng ở *Trái Đất chuyển động* bài 7). Không người, không đường, không biển chữ, không hàng rào. Từ khoá tìm ảnh (EN): sedimentary rock layers cliff horizontal
image.alt.en: A cliff with many flat stripes of rock
image.alt.vi: Vách đá có nhiều sọc đá nằm ngang
> Bốn mươi tư từ; câu dài nhất mười ba từ (câu hai). So sánh "như trang sách" là so sánh đơn giản, đoạn hai giải thích thẳng.

#### paragraph read_p2
text.en: In layers of rock, the lower layers are usually older. Each new layer settles on top of the ones before. So the bottom layer formed first, and the top layer formed last. Scientists read the layers from the bottom up.
text.vi: Trong các lớp đá, lớp nằm dưới thường cổ hơn. Mỗi lớp mới lắng lên trên những lớp trước. Vì vậy lớp dưới cùng hình thành trước tiên, lớp trên cùng hình thành sau cùng. Các nhà khoa học đọc các lớp đá từ dưới lên.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 3:2: mặt cắt một vùng nước nông, dưới đáy có năm lớp bùn cát màu khác nhau xếp chồng (dưới sẫm, lên trên nhạt dần), một lớp mới mỏng đang lắng xuống trên cùng thành những hạt rơi. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): mud sand settling in layers under water cutaway illustration
image.alt.en: Mud and sand settling in layers under water
image.alt.vi: Bùn và cát lắng thành từng lớp dưới nước
> Bốn mươi từ; câu dài nhất mười hai từ (câu ba). "usually" vì lớp có thể bị lật khi mảng đá xô vào nhau (câu q5).
> [CẦN KIỂM] Nguyên lý chồng chất (lớp trầm tích chưa bị xáo trộn thì lớp dưới cổ hơn); ngoại lệ khi lớp bị uốn nếp lật ngược. Nguồn (chưa mở): USGS, "Relative dating" hoặc "Geologic time: Relative time scale"; Encyclopaedia Britannica, "Superposition, law of". Chữ cho trẻ không nêu tên nguyên lý (G2: không xoay quanh một người).

#### think read_think_shell
label.en: The shell, lower down
label.vi: Vỏ ốc, nằm thấp hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung tròn: mặt cắt vách đá năm lớp, một vỏ ốc hoá thạch ở lớp thứ hai từ dưới lên sáng lên, một chiếc xương ở lớp thứ tư mờ đi. Ba lựa chọn cùng vách, cùng vị trí hai hoá thạch. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): cliff layers shell low highlighted illustration
image.alt.en: Cliff layers with the low shell lit up
image.alt.vi: Các lớp vách đá, vỏ ốc ở thấp sáng lên

#### think read_think_bone
label.en: The bone, higher up
label.vi: Chiếc xương, nằm cao hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng vách: chiếc xương ở lớp thứ tư sáng lên, vỏ ốc mờ đi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): cliff layers bone high highlighted illustration
image.alt.en: Cliff layers with the high bone lit up
image.alt.vi: Các lớp vách đá, chiếc xương ở cao sáng lên

#### think read_think_same
label.en: Both the same age
label.vi: Cả hai cùng tuổi
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng vách: cả vỏ ốc và chiếc xương cùng sáng lên như nhau. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): cliff layers shell and bone both highlighted illustration
image.alt.en: Cliff layers with the shell and bone both lit
image.alt.vi: Các lớp vách đá, cả vỏ ốc và xương cùng sáng
> Câu hỏi mười lăm từ (hai câu, mười và năm); lựa chọn dài nhất bốn từ. Ba hình là kết quả, không chấm; đoạn ba trả lời.

#### paragraph read_p3
text.en: Fossils in each layer show what lived at that time. When a sea animal died, mud could **bury** it. Its shell or bones turned to rock inside that layer. So a fossil is as old as the layer it sits in. Lower fossils are older than higher ones.
text.vi: Hoá thạch trong mỗi lớp cho biết sinh vật nào sống vào thời đó. Khi một con vật biển chết, bùn có thể vùi lấp nó. Vỏ hay xương của nó hoá đá ngay trong lớp ấy. Vì vậy hoá thạch cũng cổ như lớp đá chứa nó. Hoá thạch nằm dưới cổ hơn hoá thạch nằm trên.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 3:2: mặt cắt năm lớp đá màu khác nhau; trong lớp thứ hai từ dưới có một vỏ ốc xoắn hoá đá màu xám, trong lớp thứ tư có một chiếc xương hoá đá màu be. Không con vật nguyên vẹn, không xác, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): rock layers with shell and bone fossils cutaway illustration
image.alt.en: Rock layers holding a shell low and a bone higher
image.alt.vi: Các lớp đá, vỏ ốc ở thấp và xương ở cao
> Bốn mươi bảy từ; câu dài nhất mười một từ. Câu hai, ba chỉ nhắc ngắn cách hoá thạch hình thành (Discoverer *Đá và đất* bài 7), không dạy lại; ý mới là câu bốn, năm. Không tả con vật chết (giọng trung tính, ticket SK-108 Luật riêng).

#### paragraph read_p4
text.en: Deep, old layers hold **trilobites**{trilobite}, sea animals with hard, jointed shells. Higher layers hold coiled shells called **ammonites**{ammonite}, and dinosaur bones. Near the top are many mammal bones. Together, all the fossils in all the layers make the **fossil record**{fossil_record}.
text.vi: Các lớp sâu, cổ có bọ ba thuỳ, loài vật biển có vỏ cứng chia đốt. Các lớp cao hơn có cúc đá, loài có vỏ cuộn tròn, và xương khủng long. Gần trên cùng có nhiều xương thú. Mọi hoá thạch trong mọi lớp đá hợp lại thành hồ sơ hoá thạch.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 3:2: mặt cắt một vách đá sáu lớp; lớp dưới cùng trơn (không hoá thạch), lớp hai có hai bọ ba thuỳ hoá đá (dáng ba thuỳ dọc, đầu bán nguyệt), lớp ba trơn, lớp bốn có một cúc đá xoắn và một xương khủng long, lớp năm có một răng và xương hàm thú nhỏ, lớp trên cùng là đất có cỏ. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): cliff cutaway trilobites ammonite dinosaur bone mammal jaw illustration
image.alt.en: A cliff with different fossils in different layers
image.alt.vi: Vách đá có những hoá thạch khác nhau ở từng lớp
> Bốn mươi từ; câu dài nhất mười ba từ (câu bốn). Ba từ in đậm số nhiều có `{key}` cho chắc (`trilobite`, `ammonite`, `fossil_record`).
> [CẦN KIỂM] Bọ ba thuỳ sống khoảng năm trăm hai mươi tới hai trăm năm mươi hai triệu năm trước; cúc đá khoảng bốn trăm tới sáu mươi sáu triệu năm trước (cùng thời khủng long ở phần sau); khủng long khoảng hai trăm ba mươi tới sáu mươi sáu triệu năm trước; thú lan rộng sau sáu mươi sáu triệu năm trước. Nguồn (chưa mở): Natural History Museum (London), "What are trilobites?", "What are ammonites?"; USGS, "Geologic time scale". Thuật ngữ VI "bọ ba thuỳ", "cúc đá", "hồ sơ hoá thạch" chờ người chuyên môn chốt.

#### paragraph read_p5
text.en: The same order of fossils appears in rocks all over the world. Trilobites lie below dinosaur bones in Asia, Africa and the Americas. Scientists use this order to match layers in faraway places. It helps them put Earth's history in order.
text.vi: Ở khắp thế giới, hoá thạch trong đá xếp theo cùng một thứ tự. Bọ ba thuỳ nằm dưới xương khủng long ở châu Á, châu Phi và châu Mỹ. Các nhà khoa học dùng thứ tự này để so các lớp đá ở những nơi xa nhau. Nhờ vậy, họ xếp được lịch sử Trái Đất theo thứ tự.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 3:2: hai vách đá đứng hai bên, giữa là một khoảng biển rộng (hai nơi xa nhau); hai vách có các lớp khác màu, khác dày, nhưng cùng thứ tự hoá thạch: bọ ba thuỳ ở lớp thấp, cúc đá và xương khủng long ở lớp giữa, xương thú ở lớp cao. Không bản đồ, không châu lục, không mũi tên, không đường nối, không chữ. Từ khoá tìm ảnh (EN): two cliffs across sea same fossil order illustration
image.alt.en: Two faraway cliffs with fossils in the same order
image.alt.vi: Hai vách đá xa nhau, hoá thạch cùng thứ tự
> Ba mươi chín từ; câu dài nhất mười hai từ (câu một). Đoạn giữ đủ ý chính: cùng thứ tự hoá thạch ở khắp thế giới, dùng để so lớp đá ở nơi xa. pm 05/12 bỏ câu "Vietnam has trilobite rocks too" (chưa xác nhận được; G5 không cần ví dụ Việt Nam).
> [CẦN KIỂM] Thứ tự các nhóm hoá thạch lặp lại ở mọi châu lục (nguyên lý kế tục hệ động vật), là cơ sở so tuổi các lớp đá ở nơi xa. Nguồn (chưa mở): USGS, "Fossil succession".

### new_words
id: 5ff20e1d-b753-4304-b45f-aa80b0bf8463
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: bury, trilobite, ammonite, fossil_record

## Chơi

> Tầng `arrange_board` / `stack` (khớp `thinking_tool: layer`): một vách đá bốn tầng, bé đặt bốn hoá thạch từ tầng trên (trẻ nhất) xuống tầng dưới (cổ nhất): xương thú → xương khủng long → bọ ba thuỳ → gò đá nhiều lớp (của bài 2). Nối ý chính một, hai và nối bài 2 (gò đá do sinh vật đơn bào xây). Chế độ `check_all`. Bậc 2: `stack` không ô mốc, không nhãn tầng.
> Không đặt cúc đá trên bảng: cúc đá sống cùng thời khủng long, đặt cạnh nhau thì thứ tự không rõ. Bốn nhóm chọn để không chồng thời gian: gò đá nhiều lớp (thời chỉ có sinh vật đơn bào), bọ ba thuỳ (tuyệt chủng trước khủng long), khủng long, thú (lan rộng sau khủng long).
> Bốn thẻ giấy cắt cùng nền đá, crop vuông một trên một; hình nền `background_image` là mặt cắt vách đá bốn lớp trơn, khung 5:6.
> Nhãn thẻ dài nhất: EN "Dinosaur bones" mười bốn ký tự, "Layered mounds" mười bốn ký tự, từ dài nhất "Trilobites" mười ký tự; VI "Xương khủng long" mười sáu ký tự (giới hạn tạm EN mười tám, VI mười bảy, từ EN mười).
> Khác Chơi bài 2 (`axis`) và bài 4 (`cycle`). Quiz bài này không có `order_sequence`.

### arrange
id: d624319f-4951-4dc4-92c4-16501a78e2b7
type: arrange_board
version: 1
layout: stack
prompt.en: Put each fossil in its layer. The top layer is the youngest.
prompt.vi: Em đặt mỗi hoá thạch vào đúng lớp. Lớp trên cùng là lớp trẻ nhất.
background_image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung 5:6: mặt cắt một vách đá bốn lớp nằm ngang, mỗi lớp một màu (trên cùng be nhạt, rồi nâu đỏ, xám xanh, nâu sẫm dưới cùng), trên đỉnh có một dải cỏ mỏng. Các lớp trống, không hoá thạch. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): cliff cutaway four flat layers illustration
background_image.alt.en: A cliff cut open, showing four flat layers
background_image.alt.vi: Vách đá bổ ra, thấy bốn lớp nằm ngang
messages.start.en: Start at the top. Which fossils are the youngest?
messages.start.vi: Em bắt đầu từ trên cùng. Hoá thạch nào trẻ nhất?
messages.done.en: Yes! Lower layers are older, so the oldest life lies deepest.
messages.done.vi: Đúng rồi! Lớp dưới cổ hơn, nên sự sống cổ nhất nằm sâu nhất.

#### slot arrange_s1
answer: arrange_mammal

#### slot arrange_s2
answer: arrange_dinosaur

#### slot arrange_s3
answer: arrange_trilobite

#### slot arrange_s4
answer: arrange_mounds

#### card arrange_mammal
label.en: Mammal bones
label.vi: Xương thú
image.brief: [hình vẽ] Giấy cắt style E (SK-108), vuông 1:1, nền đá be nhạt: một xương hàm thú nhỏ có răng và một xương chân nhỏ nằm trong đá. Bốn thẻ cùng kiểu nền đá, cùng cỡ hoá thạch. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): small mammal jaw fossil in rock illustration
image.alt.en: A small mammal jaw and bone in rock
image.alt.vi: Xương hàm và xương chân thú nhỏ trong đá
feedback.en: Many mammals spread after the dinosaurs died out.
feedback.vi: Nhiều loài thú lan rộng sau khi khủng long tuyệt chủng.

#### card arrange_dinosaur
label.en: Dinosaur bones
label.vi: Xương khủng long
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền nhưng đá nâu đỏ: một xương đùi khủng long to và hai đốt sống nằm trong đá. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dinosaur leg bone fossil in rock illustration
image.alt.en: A big dinosaur leg bone in rock
image.alt.vi: Một xương chân khủng long to trong đá
feedback.en: Dinosaurs lived long after the first sea animals with shells.
feedback.vi: Khủng long sống rất lâu sau những con vật biển có vỏ đầu tiên.

#### card arrange_trilobite
label.en: Trilobites
label.vi: Bọ ba thuỳ
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền nhưng đá xám xanh: hai bọ ba thuỳ hoá đá, thấy rõ ba thuỳ dọc, đầu bán nguyệt, đuôi tròn. Cùng dáng với con vật có vỏ ở bài 2 `read_p5`. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): two trilobite fossils in grey rock illustration
image.alt.en: Two trilobite fossils in grey rock
image.alt.vi: Hai hoá thạch bọ ba thuỳ trong đá xám
feedback.en: Trilobites died out before the first dinosaur walked on land.
feedback.vi: Bọ ba thuỳ tuyệt chủng trước khi con khủng long đầu tiên xuất hiện.

#### card arrange_mounds
label.en: Layered mounds
label.vi: Gò đá nhiều lớp
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền nhưng đá nâu sẫm: mặt cắt một gò đá tròn thấp có nhiều lớp mỏng cong như vỏ hành (xtrô-ma-tô-lít hoá đá), cùng dáng với bài 2 `arrange_mounds`. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): fossil stromatolite cut layers in rock illustration
image.alt.en: A rock mound cut open, with curved thin layers
image.alt.vi: Gò đá bổ ra, có nhiều lớp mỏng cong
feedback.en: Single-celled life built these. Was there any other life then?
feedback.vi: Sinh vật đơn bào đã xây những gò này. Khi đó đã có sự sống nào khác chưa?
> `feedback` hỏi về chính thẻ, không nói tầng số mấy; EN dài nhất sáu mươi bốn ký tự, VI dài nhất bảy mươi ba ký tự. `done` sáu mươi hai ký tự EN.
> [CẦN KIỂM] Xtrô-ma-tô-lít có cả ở lớp trẻ, nhưng lớp cổ nhất chỉ có xtrô-ma-tô-lít; bảng dạy "lớp chỉ có dấu vết sinh vật đơn bào thì cổ nhất". Nguồn như đoạn bốn và bài 2 đoạn ba.

## Thí nghiệm

> Thí nghiệm "Layers in a jar" · "Các lớp trong lọ": người lớn đổ đất, gạo, rồi ấn một hạt đậu sát thành lọ và đổ đất phủ lên, trong lúc bé nhắm mắt. Bé mở mắt, nhìn ngang lọ và kể lại thứ tự: lớp nào vào trước, hạt đậu (hoá thạch) đến lúc nào. Nối thẳng đoạn hai (lớp dưới vào trước), đoạn ba (hoá thạch cổ như lớp chứa nó), câu q3 (con cá nằm dưới cây dương xỉ) và câu hỏi mở. Là thí nghiệm duy nhất của bài 1–4 (`_topic.md` Lộ trình).
> Không dùng "dấu in hoá thạch bằng đất nặn" (gợi ý của phiên chính): Discoverer *Đá và đất* bài 7 đã dùng ý này (G4), và `material_ids` không có đất nặn. Không dùng "lắc lọ nước đất cho lắng lớp": ý lắng đọng đã dạy ở *Trái Đất chuyển động* bài 7; bài này cần ý đọc thứ tự.
> Đồ dùng bốn món, đều trong `material_ids`: `glass_jar` (nhãn có chữ "plastic" · "nhựa", luật `material_label_requires`), `soil`, `rice`, `seeds`. Không lửa, dao, kéo, điện, nước nóng, hoá chất; không ăn gạo, đậu; không lọ thuỷ tinh.

### exp
id: 476c015f-5495-4b65-adfa-2cd15ea99d03
type: home_experiment
version: 1
minutes: 10
title.en: Layers in a jar
title.vi: Các lớp trong lọ
goal.en: Read a jar of layers to find out what came first.
goal.vi: Đọc các lớp trong lọ để biết cái gì vào trước.
safety.en: Use a plastic jar, and wash your hands after touching soil. Never eat the rice or bean.
safety.vi: Dùng lọ nhựa, và rửa tay sau khi chạm vào đất. Không bao giờ ăn gạo hay hạt đậu.
predict.question.en: Which layer do you think the grown-up poured in first?
predict.question.vi: Em đoán người lớn đã đổ lớp nào vào trước tiên?
observe.question.en: Which layer went in first?
observe.question.vi: Lớp nào đã vào trước tiên?
explanation.en: Each new layer lands on top of the last one. So the bottom layer went in first. The bean sits between the rice and the top soil. So it arrived after the rice, before the top soil. Rock layers are read the same way.
explanation.vi: Mỗi lớp mới rơi lên trên lớp trước. Vì vậy lớp dưới cùng vào trước tiên. Hạt đậu nằm giữa lớp gạo và lớp đất trên cùng. Vậy nó vào sau lớp gạo, trước lớp đất trên cùng. Người ta đọc các lớp đá cũng như vậy.
> Giải thích bốn mươi bốn từ EN (giới hạn bốn mươi lăm). Mục tiêu mười một từ. Câu dự đoán mười từ.
> Kết quả ở nhà có thể khác: đất mịn có thể lọt xuống kẽ gạo, hạt đậu có thể lăn. Bước ba dặn ấn hạt đậu sát thành lọ để nhìn thấy; giải thích nói điều thường thấy, không nói em làm sai.

#### material exp_jar
material_id: glass_jar
label.en: a clear plastic jar
label.vi: một lọ nhựa trong

#### material exp_soil
material_id: soil
label.en: dry soil
label.vi: đất khô

#### material exp_rice
material_id: rice
label.en: dry rice
label.vi: gạo

#### material exp_bean
material_id: seeds
label.en: one dried bean
label.vi: một hạt đậu khô

#### predict exp_pred_bottom
label.en: The bottom layer
label.vi: Lớp dưới cùng
image.brief: [hình vẽ] Giấy cắt style E (SK-108), mẫu `layerJar`: một lọ nhựa trong trên mặt bàn gỗ sáng, nhìn ngang, có ba lớp (đất nâu dưới, gạo trắng giữa, đất nâu trên), một hạt đậu đỏ nâu nằm sát thành lọ giữa lớp gạo và lớp đất trên; lớp dưới cùng sáng lên (tô ấm hơn), hai lớp kia nhạt. Ba hình Dự đoán cùng lọ, cùng bàn, cùng vị trí hạt đậu. Không tay, không người, không nắp có chữ, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): jar soil rice soil layers bottom highlighted illustration
image.alt.en: A jar of layers with the bottom one lit up
image.alt.vi: Lọ có các lớp, lớp dưới cùng sáng lên

#### predict exp_pred_top
label.en: The top layer
label.vi: Lớp trên cùng
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng mẫu `layerJar`: lớp đất trên cùng sáng lên, hai lớp kia nhạt. Không tay, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): jar layers top highlighted illustration
image.alt.en: A jar of layers with the top one lit up
image.alt.vi: Lọ có các lớp, lớp trên cùng sáng lên

#### predict exp_pred_middle
label.en: The rice in the middle
label.vi: Lớp gạo ở giữa
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng mẫu `layerJar`: lớp gạo ở giữa sáng lên, hai lớp đất nhạt. Không tay, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): jar layers middle rice highlighted illustration
image.alt.en: A jar of layers with the middle rice lit up
image.alt.vi: Lọ có các lớp, lớp gạo ở giữa sáng lên

#### step exp_s1
text.en: Close your eyes, and keep them closed until step four.
text.vi: Nhắm mắt lại, và giữ nhắm cho tới bước bốn.
adult.en: A grown-up pours a thin layer of soil into the jar.
adult.vi: Người lớn đổ một lớp đất mỏng vào lọ.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), mẫu `layerJar`: cùng lọ, cùng bàn; trong lọ chỉ có một lớp đất nâu mỏng ở đáy; cạnh lọ là ba đồ: túi đất, bát gạo, một hạt đậu. Không tay, không người, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): jar with thin soil layer beside rice bowl bean illustration
image.alt.en: A jar with one thin layer of soil
image.alt.vi: Lọ có một lớp đất mỏng
> Bước một hai mươi mốt từ (cả `adult`).

#### step exp_s2
text.en: Keep your eyes closed and listen.
text.vi: Vẫn nhắm mắt và lắng nghe.
adult.en: The grown-up pours a layer of rice on top.
adult.vi: Người lớn đổ một lớp gạo lên trên.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng lọ: lớp đất nâu ở đáy, một lớp gạo trắng phía trên. Không tay, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): jar soil layer then rice layer illustration
image.alt.en: A jar with soil, then rice on top
image.alt.vi: Lọ có lớp đất, rồi lớp gạo ở trên

#### step exp_s3
text.en: Keep your eyes closed.
text.vi: Vẫn nhắm mắt nhé.
adult.en: The grown-up presses the bean against the side, then pours soil over it.
adult.vi: Người lớn ấn hạt đậu sát thành lọ, rồi đổ đất phủ lên.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng lọ: đất ở đáy, gạo ở giữa, hạt đậu nằm sát thành lọ trên mặt gạo, một lớp đất nâu phủ lên trên cùng. Không tay, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): jar soil rice bean soil layers side view illustration
image.alt.en: A jar with soil, rice, a bean, then soil
image.alt.vi: Lọ có đất, gạo, hạt đậu, rồi đất
> Bước ba mười bảy từ (cả `adult`). Hình bước ba là kết quả bé chưa thấy; app hiện hình bước khi tới bước, bé đang nhắm mắt nên người lớn xem.

#### step exp_s4
text.en: Open your eyes. Look at the jar from the side.
text.vi: Mở mắt ra. Nhìn lọ từ một bên.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng lọ đầy ba lớp và hạt đậu, nhìn ngang ở tầm mắt, mặt bàn thấp hơn. Không tay, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): jar of layers eye level side view illustration
image.alt.en: The jar of layers seen from the side
image.alt.vi: Lọ nhiều lớp nhìn từ một bên

#### step exp_s5
text.en: Tell the jar's story: which layer went in first, and when did the bean arrive?
text.vi: Kể lại câu chuyện của lọ: lớp nào vào trước, và hạt đậu đến lúc nào?
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng lọ nhìn ngang, cạnh lọ một tờ giấy trắng có ba ô vẽ bút chì: ô đất, ô gạo, ô hạt đậu (hình vẽ nhỏ, không chữ, không số). Không tay, không mũi tên. Từ khoá tìm ảnh (EN): jar of layers beside paper with three sketches illustration
image.alt.en: The jar beside three small pencil sketches
image.alt.vi: Lọ đặt cạnh ba hình vẽ bút chì nhỏ
> Bước năm mười lăm từ.

#### observe exp_obs_bottom
label.en: The bottom layer
label.vi: Lớp dưới cùng
image.brief: Dùng lại hình `exp_pred_bottom`.
image.alt.en: A jar of layers with the bottom one lit up
image.alt.vi: Lọ có các lớp, lớp dưới cùng sáng lên

#### observe exp_obs_top
label.en: The top layer
label.vi: Lớp trên cùng
image.brief: Dùng lại hình `exp_pred_top`.
image.alt.en: A jar of layers with the top one lit up
image.alt.vi: Lọ có các lớp, lớp trên cùng sáng lên

#### observe exp_obs_middle
label.en: The rice in the middle
label.vi: Lớp gạo ở giữa
image.brief: Dùng lại hình `exp_pred_middle`.
image.alt.en: A jar of layers with the middle rice lit up
image.alt.vi: Lọ có các lớp, lớp gạo ở giữa sáng lên

## Quiz

> Hình tư duy: layer (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `true_false` (q1; q6 lời Na), `fill_blank_bank` (q2, câu Từ mới), `single_choice` bốn lựa chọn (q3, q5), `multi_choice` (q4, **ba** đáp án đúng). Một câu misconception: q6 `all_fossils_same_age`.
> Dãy format tf, fbb, sc, mc, sc, tf (`_topic.md`); khác bài 2 (sc, fbb, tf, mc, sc, tf).
> Kiểu hình mỗi câu (kể cả hình câu hỏi bị ẩn): w1 ảnh; w2 giấy cắt; q1 ảnh; q2 giấy cắt; q3 giấy cắt; q4 giấy cắt; q5 giấy cắt; q6 ảnh.

### q1
id: 6634780a-db46-4a69-98fc-3573529159a3
format: true_false
version: 1
dok: 1
prompt.en: In layers of rock, the lower layers are usually older.
prompt.vi: Trong các lớp đá, lớp nằm dưới thường cổ hơn.
image.brief: [ảnh] Một bờ sông có vách đất đá nhiều lớp nằm ngang, màu xám, nâu xen nhau, nước sông ở dưới (Commons CC0, CC BY, hoặc USGS phạm vi công cộng); khác ảnh `read_p1` (bờ sông, không phải vách núi cao). Không người, không thuyền, không chữ. Từ khoá tìm ảnh (EN): riverbank layered sediment cliff
image.alt.en: A riverbank with flat layers of rock and mud
image.alt.vi: Bờ sông có các lớp đất đá nằm ngang
answer: true
hint.en: Think about which layer had to be there before the others could settle.
hint.vi: Em nghĩ xem lớp nào phải có trước thì các lớp khác mới lắng lên được.
explanation_correct.en: Yes. New layers settle on top, so the bottom ones formed first.
explanation_correct.vi: Đúng rồi. Lớp mới lắng lên trên, nên các lớp dưới hình thành trước.
explanation_wrong.en: It is true. Each layer settles on top of older ones.
explanation_wrong.vi: Câu này đúng. Mỗi lớp lắng lên trên những lớp cổ hơn.
feedback_false.en: In your jar, the first layer poured in stayed at the bottom.
feedback_false.vi: Trong lọ của em, lớp đổ vào đầu tiên nằm ở dưới cùng.
> Ảnh bờ sông nhiều lớp tả vật được nói tới. `feedback_false` nối thí nghiệm (bé có thể đã bỏ qua thí nghiệm; câu vẫn hiểu được vì đoạn hai nói cùng ý).

### q2
id: 16db5319-c015-4422-a4f3-218be6b54705
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A cliff with different fossils in different layers
image.alt.vi: Vách đá có những hoá thạch khác nhau ở từng lớp
sentence.en: Long ago, sea animals with hard, jointed shells crawled on the seabed. They were {1}.
sentence.vi: Từ rất lâu, những con vật biển có vỏ cứng chia đốt bò trên đáy biển. Chúng là {1}.
answers: q2_trilobites
hint.en: Look for animals whose shells were split into segments, like a woodlouse.
hint.vi: Em tìm con vật có vỏ chia thành nhiều đốt, giống con bọ cuộn.
explanation_correct.en: Yes. Trilobites lived for hundreds of millions of years, then died out.
explanation_correct.vi: Đúng rồi. Bọ ba thuỳ sống suốt hàng trăm triệu năm, rồi tuyệt chủng.
explanation_wrong.en: The word is trilobites. They had hard shells split into segments.
explanation_wrong.vi: Từ cần điền là bọ ba thuỳ. Chúng có vỏ cứng chia thành nhiều đốt.
> Câu Từ mới (SK-047), DOK 2: dùng từ core `trilobite` (số nhiều) cho một cách tả mới. Câu không chứa gốc từ. Bốn thẻ danh từ số nhiều (`jellyfish` số nhiều giữ nguyên), giấy cắt vuông 1:1, cùng nền đáy biển. Hình câu hỏi là hình đoạn bốn (giấy cắt); app ẩn; `alt` không gọi tên. Bọ cuộn (woodlouse) là ví dụ của *Đa dạng sự sống* bài 3.

#### bank q2_trilobites
label.en: trilobites
label.vi: bọ ba thuỳ
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung vuông 1:1, nền đáy biển xưa xanh lam: hai bọ ba thuỳ còn sống bò trên cát, thấy ba thuỳ dọc, đốt ngang, đôi mắt. Bốn thẻ cùng nền đáy biển. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): two trilobites crawling seabed illustration
image.alt.en: Two segmented sea animals crawling on sand
image.alt.vi: Hai con vật biển có vỏ chia đốt bò trên cát

#### bank q2_ammonites
label.en: ammonites
label.vi: cúc đá
feedback.en: Ammonites had coiled shells, round like a snail's, not jointed ones.
feedback.vi: Cúc đá có vỏ cuộn tròn như vỏ ốc, không chia đốt.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: hai cúc đá còn sống bơi, vỏ xoắn tròn có gờ, xúc tu ngắn thò ra. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): two ammonites swimming coiled shells illustration
image.alt.en: Two swimming animals with coiled shells
image.alt.vi: Hai con vật vỏ cuộn tròn đang bơi

#### bank q2_jellyfish
label.en: jellyfish
label.vi: con sứa
feedback.en: Jellyfish have soft bodies with no shell at all.
feedback.vi: Sứa có thân mềm, không có vỏ.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: hai con sứa trong mờ trôi, tua dài. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): two jellyfish drifting illustration
image.alt.en: Two see-through jellyfish drifting
image.alt.vi: Hai con sứa trong mờ đang trôi

#### bank q2_sponges
label.en: sponges
label.vi: bọt biển
feedback.en: Sponges stay in one place. They do not crawl, and they have no shell.
feedback.vi: Bọt biển đứng yên một chỗ. Chúng không bò, cũng không có vỏ.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: hai bọt biển hình ống mềm màu cam trên đáy cát (khác dáng thẻ bài 2). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): two orange tube sponges seabed illustration
image.alt.en: Two orange sponges on the seabed
image.alt.vi: Hai bọt biển màu cam dưới đáy biển

### q3
id: 0d70b598-4190-484b-bc50-f1bd74746305
format: single_choice
version: 1
dok: 2
prompt.en: In a cliff, a fish fossil lies two layers below a fern fossil. What can you say?
prompt.vi: Trong một vách đá, hoá thạch cá nằm thấp hơn hoá thạch dương xỉ hai lớp. Em nói được gì?
image.brief: Dùng lại hình `read_p3`.
image.alt.en: Rock layers holding a shell low and a bone higher
image.alt.vi: Các lớp đá, vỏ ốc ở thấp và xương ở cao
hint.en: Think about your jar: where did the first thing poured in end up?
hint.vi: Em nghĩ tới cái lọ: thứ đổ vào đầu tiên nằm ở đâu?
explanation_correct.en: Yes. The fish is in a lower layer, so it lived earlier.
explanation_correct.vi: Đúng rồi. Con cá nằm ở lớp thấp hơn, nên nó sống sớm hơn.
explanation_wrong.en: The answer is that the fish lived first. Its layer is lower, so it is older.
explanation_wrong.vi: Đáp án là con cá sống trước. Lớp của nó thấp hơn, nên cổ hơn.
> DOK 2: áp ý chính một, hai vào một vách đá mới; nối thí nghiệm. Bốn lựa chọn giấy cắt cùng một vách đá năm lớp (cùng vị trí hai hoá thạch), khác nhau ở phần sáng lên. Hình câu hỏi là hình đoạn ba; app ẩn.

#### option q3_fish_first
correct: true
label.en: The fish lived before the fern
label.vi: Con cá sống trước cây dương xỉ
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung dọc 4:5: mặt cắt vách đá năm lớp; hoá thạch cá ở lớp hai từ dưới sáng lên màu ấm, hoá thạch lá dương xỉ ở lớp bốn mờ. Bốn lựa chọn cùng vách, cùng vị trí hai hoá thạch. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): cliff layers fish fossil low highlighted fern above illustration
image.alt.en: Cliff layers with the low fish fossil lit up
image.alt.vi: Vách đá, hoá thạch cá ở thấp sáng lên

#### option q3_fern_first
correct: false
feedback.en: The fern is in a higher layer. Higher layers formed later.
feedback.vi: Cây dương xỉ ở lớp cao hơn. Lớp cao hơn hình thành sau.
label.en: The fern lived before the fish
label.vi: Cây dương xỉ sống trước con cá
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng vách: hoá thạch lá dương xỉ ở lớp bốn sáng lên, hoá thạch cá mờ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): cliff layers fern fossil high highlighted illustration
image.alt.en: Cliff layers with the high fern fossil lit up
image.alt.vi: Vách đá, hoá thạch dương xỉ ở cao sáng lên

#### option q3_same
correct: false
feedback.en: They are in different layers, and each layer formed at a different time.
feedback.vi: Chúng ở hai lớp khác nhau, mà mỗi lớp hình thành vào một thời khác nhau.
label.en: They lived at the same time
label.vi: Chúng sống cùng một thời
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng vách: cả hai hoá thạch cùng sáng lên như nhau. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): cliff layers both fossils highlighted illustration
image.alt.en: Cliff layers with both fossils lit up
image.alt.vi: Vách đá, cả hai hoá thạch cùng sáng lên

#### option q3_nothing
correct: false
feedback.en: The layers tell the order, even without knowing the exact years.
feedback.vi: Các lớp đá cho biết thứ tự, dù chưa biết chính xác bao nhiêu năm.
label.en: We cannot tell anything
label.vi: Không nói được gì cả
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng vách nhưng phủ một lớp sương trắng mờ, các lớp và hoá thạch nhìn không rõ. Không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): cliff layers covered in mist illustration
image.alt.en: Cliff layers hidden behind white mist
image.alt.vi: Vách đá bị sương trắng che mờ

### q4
id: 9b665942-f891-434b-bcc9-6c1e6b62d3b0
format: multi_choice
version: 1
dok: 2
prompt.en: What can the fossil record tell scientists?
prompt.vi: Hồ sơ hoá thạch cho các nhà khoa học biết những gì?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: Two faraway cliffs with fossils in the same order
image.alt.vi: Hai vách đá xa nhau, hoá thạch cùng thứ tự
hint.en: Ask what bones and shells in rock can keep, and what they cannot.
hint.vi: Em hỏi xem xương và vỏ trong đá giữ lại được gì, và không giữ được gì.
explanation_correct.en: Yes. Fossils show what lived, in what order, and which kinds are gone.
explanation_correct.vi: Đúng rồi. Hoá thạch cho biết sinh vật nào đã sống, theo thứ tự nào, và loài nào không còn.
explanation_wrong.en: Three are right: what lived, the order they lived in, and kinds now gone.
explanation_wrong.vi: Ba đáp án đúng: sinh vật nào đã sống, thứ tự chúng sống, và những loài không còn nữa.
> DOK 2: áp ý chính hai, ba (và đoạn bốn) vào bốn khẳng định. `multi_choice` **ba** đáp án đúng (`_topic.md`). Ba đáp án đúng khác hẳn nhau về hình (một con vật cổ, hàng ba hoá thạch từ thấp tới cao, một bộ xương với khoảng trống bên cạnh). Bốn hình giấy cắt cùng khung dọc 4:5, nền kem. Hình câu hỏi là hình đoạn năm; app ẩn.

#### option q4_what_lived
correct: true
label.en: Which living things lived long ago
label.vi: Sinh vật nào đã sống từ rất lâu
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung dọc 4:5, nền kem: một con bọ ba thuỳ còn sống bò trên đáy biển xưa có bọt biển. Bốn lựa chọn cùng nền kem. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): trilobite alive on ancient seabed illustration
image.alt.en: A trilobite crawling on an old seabed
image.alt.vi: Bọ ba thuỳ bò trên đáy biển xưa

#### option q4_order
correct: true
label.en: The order they lived in
label.vi: Thứ tự chúng đã sống
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: ba hoá thạch xếp chồng dọc từ dưới lên trong ba dải đá (bọ ba thuỳ dưới, cúc đá giữa, răng thú trên). Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): three fossils stacked low to high in rock bands illustration
image.alt.en: Three fossils stacked in rock, low to high
image.alt.vi: Ba hoá thạch xếp chồng trong đá, từ thấp lên cao

#### option q4_gone
correct: true
label.en: That some kinds are now gone
label.vi: Có những loài nay không còn
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: một bộ xương khủng long hoá thạch nằm trong đá, bên trên là cảnh đồng cỏ ngày nay có hươu, không có khủng long. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dinosaur fossil under modern meadow with deer illustration
image.alt.en: A dinosaur fossil under a meadow of deer
image.alt.vi: Hoá thạch khủng long dưới đồng cỏ có hươu

#### option q4_sound
correct: false
feedback.en: Bones and shells keep shape, but sound cannot turn into rock.
feedback.vi: Xương và vỏ giữ được hình dáng, nhưng âm thanh không thể hoá đá.
label.en: The exact sound each animal made
label.vi: Tiếng kêu chính xác của mỗi con vật
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: một con khủng long đang há miệng như đang kêu, quanh miệng có vài vòng cung mảnh (sóng âm). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dinosaur calling sound waves illustration
image.alt.en: A dinosaur with its mouth open, calling
image.alt.vi: Con khủng long há miệng như đang kêu
> [CẦN KIỂM] Một vài hoá thạch giữ manh mối về màu (sắc tố trong lông vũ) hay hộp sọ cho phép đoán tiếng kêu, nhưng không giữ được tiếng kêu thật; chữ cho trẻ nói "tiếng kêu chính xác". Nguồn (chưa mở): Natural History Museum (London), "What did dinosaurs sound like?".

### q5
id: 6b0eaaac-102d-4aef-adbd-03debc3b4c7d
format: single_choice
version: 1
dok: 3
prompt.en: In one cliff, trilobites lie above dinosaur bones. What is the best explanation?
prompt.vi: Ở một vách đá, bọ ba thuỳ nằm phía trên xương khủng long. Cách giải thích nào hợp nhất?
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 3:2: một vách đá có các lớp cong gập lại như chữ U nằm ngang, trong lớp trên thấy hoá thạch bọ ba thuỳ, lớp dưới thấy xương khủng long. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): folded rock layers trilobite above dinosaur bone illustration
image.alt.en: A cliff with trilobites above dinosaur bones
image.alt.vi: Vách đá có bọ ba thuỳ nằm trên xương khủng long
hint.en: Trilobites lie below dinosaurs everywhere else. What could change one cliff?
hint.vi: Ở mọi nơi khác, bọ ba thuỳ nằm dưới khủng long. Điều gì có thể làm đổi một vách đá?
explanation_correct.en: Yes. Pushing plates can fold layers until they flip upside down.
explanation_correct.vi: Đúng rồi. Các mảng đá xô vào nhau có thể uốn gập các lớp tới mức lật ngược.
explanation_wrong.en: The answer is that the layers were folded and flipped by moving plates.
explanation_wrong.vi: Đáp án là các lớp đá đã bị mảng đá xô vào uốn gập và lật ngược.
> DOK 3 "chọn lý do đúng nhất" và "bằng chứng nào bác ý này": một bằng chứng trái với thứ tự chung (ý chính ba) → loại "bọ ba thuỳ sống sau khủng long" (trái mọi nơi khác), chọn nguyên nhân địa chất đã học ở *Trái Đất chuyển động* bài 3 (`fold`, mảng xô vào nhau). Câu hỏi hai câu, tám và năm từ. Hình câu hỏi là giấy cắt riêng; các lựa chọn có hình nên app ẩn, `alt` chỉ tả điều câu hỏi đã nói. Bốn lựa chọn giấy cắt khung dọc 4:5, nền kem.
> [CẦN KIỂM] Uốn nếp đảo (overturned fold) làm thứ tự lớp đảo ngược ở một chỗ; các nhà địa chất nhận ra nhờ dấu hiệu "trên dưới" trong lớp và nhờ thứ tự hoá thạch. Nguồn (chưa mở): USGS, "Folds"; British Geological Survey, "Folding".

#### option q5_folded
correct: true
label.en: Moving plates folded the layers and flipped them
label.vi: Mảng đá xô vào nhau đã uốn gập và lật các lớp
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung dọc 4:5, nền kem: các lớp đá nhiều màu uốn cong gập lại như một tấm chăn gấp đôi nằm ngang, hai khối đá hai bên như đang ép vào. Bốn lựa chọn cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): rock layers folded over squeezed from sides illustration
image.alt.en: Coloured rock layers folded over, squeezed from both sides
image.alt.vi: Các lớp đá nhiều màu bị ép hai bên, gập lại

#### option q5_later
correct: false
feedback.en: Everywhere else, trilobites lie below dinosaurs. One cliff cannot change that order.
feedback.vi: Ở mọi nơi khác, bọ ba thuỳ nằm dưới khủng long. Một vách đá không đổi được thứ tự ấy.
label.en: Trilobites lived after the dinosaurs
label.vi: Bọ ba thuỳ sống sau khủng long
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: một bọ ba thuỳ bò cạnh chân một con khủng long lớn trên bờ nước. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): trilobite beside dinosaur foot illustration
image.alt.en: A trilobite crawling beside a dinosaur's foot
image.alt.vi: Bọ ba thuỳ bò cạnh chân khủng long

#### option q5_dug
correct: false
feedback.en: Dinosaurs walked on land. They did not dig deep under old sea rock.
feedback.vi: Khủng long đi trên cạn. Chúng không đào sâu xuống dưới lớp đá biển cổ.
label.en: Dinosaurs dug down under the rock
label.vi: Khủng long đào xuống dưới lớp đá
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: một con khủng long nhỏ đang cào đất trước một hang. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): small dinosaur digging burrow illustration
image.alt.en: A small dinosaur digging at a burrow
image.alt.vi: Con khủng long nhỏ đang đào hang

#### option q5_floated
correct: false
feedback.en: Fossils are rock stuck inside rock. They cannot float up through it.
feedback.vi: Hoá thạch là đá kẹt trong đá. Chúng không thể nổi lên xuyên qua đá.
label.en: The fossils floated up through the rock
label.vi: Hoá thạch nổi lên xuyên qua đá
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: một hoá thạch bọ ba thuỳ lơ lửng giữa các lớp đá, quanh nó vài bọt tròn như đang nổi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): fossil floating between rock layers bubbles illustration
image.alt.en: A trilobite fossil floating between rock layers
image.alt.vi: Hoá thạch bọ ba thuỳ lơ lửng giữa các lớp đá

### q6
id: 8f486ade-bb4b-4738-b2f8-545cdc3057d4
format: true_false
version: 1
dok: 3
misconception: all_fossils_same_age
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: All the fossils in one cliff lived at the same time.
statement.vi: Mọi hoá thạch trong một vách đá đều sống cùng một thời.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Một vách đá ven biển cao có nhiều lớp đá nằm ngang màu xám và be, dưới chân là bãi đá cuội, chụp ban ngày (Commons CC0, CC BY, hoặc USGS, NPS phạm vi công cộng); khác ảnh `read_p1` và q1. Không người, không biển chữ, không hàng rào. Từ khoá tìm ảnh (EN): sea cliff horizontal rock layers beach
image.alt.en: A tall sea cliff with grey and pale layers
image.alt.vi: Vách đá ven biển cao có lớp xám và be
hint.en: Think about how long it takes for each layer to settle.
hint.vi: Em nghĩ xem mỗi lớp cần bao lâu để lắng xuống.
explanation_correct.en: Each layer formed at a different time. Fossils in lower layers lived earlier.
explanation_correct.vi: Mỗi lớp hình thành vào một thời khác nhau. Hoá thạch ở lớp thấp hơn đã sống sớm hơn.
explanation_wrong.en: It is false. A cliff holds many layers, and each comes from a different time.
explanation_wrong.vi: Câu này sai. Một vách đá có nhiều lớp, mỗi lớp từ một thời khác nhau.
feedback_true.en: A tall cliff took millions of years to build, layer by layer.
feedback_true.vi: Một vách đá cao mất hàng triệu năm để hình thành, từng lớp một.
> DOK 3: bắt lỗi lời Na (ý sai `all_fossils_same_age`). Câu `statement` mười một từ. `explanation_correct` đứng một mình (thẻ ôn): hai câu bảy và sáu từ. Ảnh vách đá tả vật được nói tới, không lộ đáp án.

## Câu hỏi mở

> Câu "vì sao" (DOK 3), nối ý chính một (lớp dưới cổ hơn) với ý chính hai (hoá thạch mang tuổi của lớp) và thí nghiệm (hạt đậu nằm giữa hai lớp). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: f6e2a4fd-9c4e-4c9c-af24-9a5b23f91c6d
type: open_response
version: 1
dok: 3
prompt.en: Why do scientists always note which layer a fossil came from?
prompt.vi: Vì sao các nhà khoa học luôn ghi lại hoá thạch được lấy từ lớp nào?
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 5:2: mặt cắt một vách đá dài nhiều lớp, mỗi lớp có một hoá thạch khác nhau (gò đá nhiều lớp, bọ ba thuỳ, cúc đá, răng thú) từ thấp lên cao; bên phải một cái bàn chải nhỏ và một cái xẻng nhỏ nằm trên mỏm đá (không có người, không tay). Không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): long cliff fossils in layers small brush trowel illustration
image.alt.en: A long cliff with a different fossil in each layer
image.alt.vi: Vách đá dài, mỗi lớp một hoá thạch khác
hints.1.en: Think about what a layer tells you about time.
hints.1.vi: Em nghĩ xem một lớp đá cho em biết gì về thời gian.
hints.2.en: What would happen if the fossils got mixed up?
hints.2.vi: Điều gì sẽ xảy ra nếu các hoá thạch bị trộn lẫn?
sample.en: The layer shows how old the fossil is. Lower layers are older. Without the layer, scientists could not place the fossil in Earth's story.
sample.vi: Lớp đá cho biết hoá thạch cổ tới đâu. Lớp thấp hơn thì cổ hơn. Nếu không biết lớp, các nhà khoa học không xếp được hoá thạch vào câu chuyện của Trái Đất.
> Câu hỏi mười một từ; câu mẫu hai mươi bốn từ, câu dài nhất mười hai từ (giới hạn bốn mươi). Ý chấm năm, bốn, năm từ. Hình có bàn chải, xẻng nhỏ để gợi việc đào cẩn thận; chỉ là đồ vật nằm yên, không là chủ thể (G2).

#### point open_age
text.en: The layer shows the age
text.vi: Lớp đá cho biết tuổi

#### point open_lower
text.en: Lower layers are older
text.vi: Lớp thấp hơn thì cổ hơn

#### point open_order
text.en: Fossils go in order
text.vi: Hoá thạch xếp đúng thứ tự

## Từ vựng

> Bốn từ core (bury, trilobite, ammonite, fossil record), cả bốn in đậm một lần ở phần Đọc. Không lặp từ core đã học (`fossil`, `skeleton`, `footprint`, `sediment`, `imprint`, `sedimentary_rock`, `deposition`, `layer`, `evidence`).

### bury
id: 9661f58d-b1bc-4662-99cf-5b0f0cb4c150
tier: core
term.en: bury
term.vi: vùi lấp
example.en: Mud and sand can bury a shell on the seabed.
example.vi: Bùn và cát có thể vùi lấp một vỏ ốc dưới đáy biển.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung thẻ từ 4:3: mặt cắt đáy biển, một vỏ ốc xoắn nằm dưới một lớp bùn cát mới phủ lên, chỉ còn lộ một chút đỉnh vỏ. Không con vật sống, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): shell buried under mud seabed cutaway illustration
image.alt.en: A shell half buried under mud on the seabed
image.alt.vi: Vỏ ốc bị bùn vùi gần hết dưới đáy biển

### trilobite
id: 485a47fd-cb1b-47ce-bacd-e4737f68c004
tier: core
term.en: trilobite
term.vi: bọ ba thuỳ
example.en: A trilobite had a body split into three long parts.
example.vi: Bọ ba thuỳ có thân chia thành ba phần dài.
image.brief: [ảnh] Một hoá thạch bọ ba thuỳ nguyên vẹn trên mặt đá xám, chụp từ trên xuống, thấy rõ ba thuỳ dọc và đầu bán nguyệt (Commons CC0, CC BY, **không** CC BY-SA; ảnh mẫu bảo tàng trên nền trơn cũng được vì thẻ từ đứng riêng); khung thẻ từ 4:3. Không thước, không nhãn, không chữ, không tay. Từ khoá tìm ảnh (EN): trilobite fossil rock top view
image.alt.en: A whole trilobite fossil in grey rock
image.alt.vi: Một hoá thạch bọ ba thuỳ nguyên vẹn trong đá xám
> [CẦN KIỂM] Tên "trilobite" nghĩa là "ba thuỳ": thuỳ giữa và hai thuỳ bên chạy dọc thân. Nguồn (chưa mở): Natural History Museum (London), "What are trilobites?".

### ammonite
id: 29d40bd1-abc4-45aa-a25b-e813ac6c9e2c
tier: core
term.en: ammonite
term.vi: cúc đá
example.en: An ammonite lived inside a coiled shell, like a snail.
example.vi: Cúc đá sống trong một chiếc vỏ cuộn tròn, giống như ốc sên.
image.brief: [ảnh] Một hoá thạch cúc đá vỏ xoắn có gờ, nằm trong đá ngoài trời hay trên bãi đá (Commons CC0, CC BY, **không** CC BY-SA); khung thẻ từ 4:3; khác ảnh cúc đá ở Discoverer *Đá và đất* bài 7 nếu được. Không thước, không nhãn, không chữ, không tay. Từ khoá tìm ảnh (EN): ammonite fossil in rock
image.alt.en: A coiled ammonite fossil in rock
image.alt.vi: Hoá thạch cúc đá vỏ cuộn trong đá
> [CẦN KIỂM] Cúc đá là họ hàng của mực, ốc anh vũ (không phải ốc sên); câu ví dụ nói "like a snail" là so dáng vỏ. Nguồn (chưa mở): Natural History Museum (London), "What are ammonites?". Thẻ thưởng bài 4 (ốc anh vũ) nối lại ý họ hàng này.

### fossil_record
id: 4d8748fb-22f6-464a-8201-3bd8620bad7a
tier: core
term.en: fossil record
term.vi: hồ sơ hoá thạch
example.en: The fossil record shows that trilobites lived before dinosaurs.
example.vi: Hồ sơ hoá thạch cho thấy bọ ba thuỳ sống trước khủng long.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A cliff with different fossils in different layers
image.alt.vi: Vách đá có những hoá thạch khác nhau ở từng lớp

## Thưởng

### hallucigenia
id: 04803db0-557e-42a2-9e29-0055b526dd45
set: earth_history
rarity: common
name.en: Hallucigenia
name.vi: Ha-lu-xi-gê-ni-a
tag.en: A spiky worm from an ancient sea
tag.vi: Con sâu có gai ở biển cổ xưa
fact.en: Scientists first drew Hallucigenia upside down, walking on its spikes!
fact.vi: Lúc đầu, các nhà khoa học vẽ Ha-lu-xi-gê-ni-a lộn ngược, như đi bằng gai!
image.brief: [tranh phục dựng] Tranh phục dựng khoa học con Hallucigenia: thân dài mảnh, hàng gai nhọn trên lưng, nhiều chân mảnh bên dưới, trên nền đáy biển (Commons CC0, CC BY, **không** CC BY-SA; hoặc ảnh hoá thạch Hallucigenia của Smithsonian nếu giấy phép cho phép); không có thì `[hình vẽ]` giấy cắt style E theo tranh phục dựng có nguồn. Hình thật: giấy cắt style E theo mẫu phục dựng, cần người chuyên môn xem như luật khủng long (designer 1, 05/12). Cắt vuông. Không chữ, không thước, không nhãn. Từ khoá tìm ảnh (EN): Hallucigenia reconstruction
image.alt.en: A thin sea worm with spikes and many legs
image.alt.vi: Con sâu biển mảnh có gai và nhiều chân
> [CẦN KIỂM] Hallucigenia (đá phiến Burgess, khoảng năm trăm lẻ tám triệu năm trước) được mô tả lần đầu năm một nghìn chín trăm bảy mươi bảy theo dáng lộn ngược (gai làm chân) và ngược đầu đuôi; sau này mới sửa lại. Nguồn (chưa mở): Smithsonian National Museum of Natural History, "Hallucigenia sparsa" (Burgess Shale); University of Cambridge, "Fossil worm's head found at last" (2015). `fact` nối ý "đọc bằng chứng có thể nhầm, rồi sửa" (khoa học tự sửa), không trùng câu đọc. Giọng đọc VI: phiên âm "Ha-lu-xi-gê-ni-a"; `name.en` giữ tên khoa học.

## Ghi chú cho hoạ sĩ

- **Ảnh thật (chín, theo hình thật của designer 05/12):** `read_p1` vách đá trầm tích nhiều lớp (không Grand Canyon); bốn lựa chọn w1 (dấu chân khủng long trên đá, sỏi suối, vỏ sò mới trên cát, hai lá đỏ rụng trên đá ướt); q1 bờ sông nhiều lớp; q6 vách đá ven biển nhiều lớp; từ `trilobite`, `ammonite` hoá thạch; thẻ thưởng Hallucigenia (đã vẽ giấy cắt theo mẫu phục dựng, không phải ảnh thật; chờ chuyên môn xem). Ba ảnh vách đá (`read_p1`, q1, q6) phải là ba nơi khác nhau, trông khác nhau (vách núi cao, bờ sông, vách biển).
- **Giấy cắt style E (SK-108), năm mươi hai hình mới:** bốn đoạn đọc (`read_p2`…`read_p5`); ba `think` (cùng vách, sáng phần khác nhau); bốn lựa chọn w2; bốn thẻ Chơi và hình nền 5:6; ba Dự đoán và năm bước thí nghiệm (mẫu `layerJar`); bốn thẻ q2; bốn lựa chọn q3 (cùng vách); bốn lựa chọn q4; hình câu hỏi q5 và bốn lựa chọn q5; câu hỏi mở 5:2; từ `bury`. Không mũi tên, không chữ, không số; "sáng lên" là tô màu ấm hơn, phần còn lại nhạt.
- **Chuỗi cùng cảnh (luật khung 8):** mẫu `layerJar` giữ cùng lọ, cùng bàn gỗ, cùng màu đất, gạo, cùng vị trí hạt đậu qua ba Dự đoán và năm bước; mẫu `cliffHighlight` (vách năm lớp, hai hoá thạch) dùng cho ba `think` và bốn lựa chọn q3, khác hoá thạch giữa hai bộ (vỏ ốc và xương; cá và lá dương xỉ).
- **Bọ ba thuỳ:** cùng một dáng giấy cắt ở bài 2 (`read_p5`, `arrange_shelled`, `q4_shelled`), bài 3 (Chơi, q2, q4, q5) và bài 4. Dáng đúng khoa học: ba thuỳ dọc, đầu bán nguyệt, đốt ngang, mắt.
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu w1 (ẩn) | 2 |
| `read_p2` | đoạn hai, hình câu w2 (ẩn) | 2 |
| `read_p3` | đoạn ba, hình câu q3 (ẩn) | 2 |
| `read_p4` | đoạn bốn, hình câu q2 (ẩn), từ `fossil_record` | 3 |
| `read_p5` | đoạn năm, hình câu q4 (ẩn) | 2 |
| `exp_pred_*` | Dự đoán, Quan sát (mỗi hình hai chỗ) | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: bốn lựa chọn w1, bốn lựa chọn w2, ảnh bờ sông q1, bốn thẻ q2, bốn lựa chọn q3, bốn lựa chọn q4, bốn lựa chọn q5 (hình câu hỏi q5 ẩn), ảnh vách biển q6. Không ảnh nào hiện hai lần; không ảnh nào vừa là lựa chọn vừa là thẻ. `q2_trilobites` (con vật sống) khác `q4_what_lived` (bố cục khác, có bọt biển) và khác thẻ Chơi `arrange_trilobite` (hoá thạch).
- **Kiểu hình mỗi câu** (kể cả hình câu hỏi ẩn): w1 ảnh (hình câu hỏi `read_p1` ảnh); w2 giấy cắt (`read_p2`); q1 ảnh; q2 giấy cắt (`read_p4`); q3 giấy cắt (`read_p3`); q4 giấy cắt (`read_p5`); q5 giấy cắt; q6 ảnh.
- **Khó tìm:** dấu chân khủng long không vạch sơn, không thước; vách đá trầm tích không phải Grand Canyon; hoá thạch bọ ba thuỳ, cúc đá không CC BY-SA, không nhãn; Hallucigenia (nếu không có tranh phục dựng CC BY thì vẽ giấy cắt theo một tranh phục dựng có nguồn, ghi nguồn tham khảo).
- **Icon đồ dùng:** `glass_jar`, `soil`, `rice`, `seeds` đã có trong `material_ids`; không cần icon mới.

## Ghi chú cho dev

- **Block và format:** Khởi động `single_choice` ×2 (w1 ôn `khung-long/hoa-thach-ke-chuyen-khung-long`, w2 ôn `trai-dat-chuyen-dong/chu-trinh-da`; cả hai đã có `id`). Đọc: `read_passage` (năm đoạn, `stop.after: 2`, ba `think`, không `fact`, bốn từ in đậm), `word_list` (bốn từ core). Chơi: `arrange_board` `stack` (bốn tầng, không `fixed`, không nhãn tầng, có `background_image`). Thí nghiệm: `home_experiment` (bốn đồ dùng `glass_jar`, `soil`, `rice`, `seeds`; ba Dự đoán, năm bước, ba Quan sát; `minutes: 10`). Quiz: `true_false` ×2 (q6 lời Na), `fill_blank_bank` (bốn thẻ), `single_choice` ×2, `multi_choice` (bốn lựa chọn, **ba** đúng). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `hallucigenia` (common, bộ `earth_history`).
- **Tham chiếu:** `misconception: all_fossils_same_age` (q6) → `_topic.md`. Không mượn hình bài khác (chỉ ghi "cùng dáng" với bài 2 để designer vẽ thống nhất). Chạy `ids` sau bài 2; bài 4 w2 ôn bài này.
- **Bold khác dạng từ:** `**trilobites**{trilobite}`, `**ammonites**{ammonite}` (đuôi -s, ghi key cho chắc), `**fossil record**{fossil_record}` (cụm hai chữ). `**bury**` đúng dạng.
- **Thí nghiệm:** `glass_jar` có chữ "plastic" · "nhựa" ở nhãn (luật `material_label_requires`). Bước một, hai, ba có `adult.*`. Không chữ cấm (đã rà: không "knife", "boiling", "hoá chất"…).
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 44 · 40 · 47 · 40 · 44 = 215; câu Dừng lại nghĩ mười lăm; câu hỏi mở mười một; câu mẫu hai mươi chín; ý dài nhất năm; giải thích thí nghiệm bốn mươi bốn (giới hạn bốn mươi lăm, sát). Câu EN dài nhất mười lăm từ (bước năm; prompt q3 câu một mười lăm từ: nếu máy cảnh báo, bỏ "In a cliff,"). Mục tiêu mười hai từ.
- **Nhãn Chơi (SK-116 tạm):** EN dài nhất mười bốn ký tự, từ EN dài nhất mười ("Trilobites"); VI dài nhất mười sáu ("Xương khủng long"). Lời Chơi dài nhất: EN sáu mươi bốn ký tự, VI bảy mươi ba ký tự.
- **Giọng đọc:** VI không chữ số; nghe thử "bọ ba thuỳ", "cúc đá", "hồ sơ hoá thạch", "Ha-lu-xi-gê-ni-a", "đá mác-ma". EN nghe thử "trilobites", "ammonites", "Hallucigenia".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** bury, trilobite, ammonite, fossil record, jointed, coiled, sedimentary, igneous, metamorphic, quartz, pebble, segment, woodlouse, Hallucigenia.
