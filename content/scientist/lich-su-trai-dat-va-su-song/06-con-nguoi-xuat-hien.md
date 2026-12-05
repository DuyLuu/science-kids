---
id: fc7cbdff-cb3e-4087-bb61-1f95e1fe190a
topic: lich-su-trai-dat-va-su-song
slug: con-nguoi-xuat-hien
order: 6
stage: core
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: layer
---

## Tiêu đề
en: When humans appeared
vi: Con người xuất hiện
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (bài 6).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-108, ngày 05/12/2026 (người B, soạn bài 5–7). Mọi dòng `id:` để trống; dev chạy `ids`.
> **Luật riêng (pm 02/12, SK-100; ticket SK-108 Phạm vi):** viết theo bằng chứng (hộp sọ, răng, dấu chân, công cụ đá), giọng trung tính, `sensitive: false` (không gắn cờ "nội dung nhạy cảm"). Không đụng niềm tin tôn giáo, không tranh luận, không so "ai giỏi hơn". Không cảnh săn, cảnh đánh nhau, xác. Không vẽ hay chọn ảnh người phục dựng có mặt; chỉ hộp sọ, công cụ, dấu chân, hang.

## Mục tiêu
en: I can use skulls and stone tools as evidence about early humans.
vi: Em dùng được hộp sọ và công cụ đá làm bằng chứng về người cổ.
> Mười hai từ EN. G2: không xoay quanh một người, một nơi; ví dụ trải châu Phi, châu Âu, châu Á, In-đô-nê-xi-a. G3: công cụ là bằng chứng về quá khứ, không phải bài cách dùng đồ.
> G4: Discoverer *Khủng long* bài 1 đã dạy "con người đến rất lâu sau khủng long" (`people_with_dinosaurs`, Discoverer); bài này ôn ý đó ở w1, rồi đào sâu: bằng chứng nào, đã có mấy loại người. Discoverer *Não bộ và giác quan* bài 1 dạy `skull`: dùng không in đậm.

## Ý chính
1.en: Humans appeared very late in Earth's long history.
1.vi: Con người xuất hiện rất muộn trong lịch sử dài của Trái Đất.
2.en: Fossil skulls show that there were several kinds of early humans.
2.vi: Hộp sọ hoá thạch cho thấy từng có nhiều loại người cổ.
3.en: Stone tools show how early humans' skills changed over time.
3.vi: Công cụ đá cho thấy tay nghề của người cổ thay đổi theo thời gian.
> Từ cụ thể tới trừu tượng: con người đến lúc nào → hộp sọ cho biết điều gì → công cụ cho biết tay nghề đổi thay. Câu EN tám, mười một, mười từ.
> Ghép ý chính với **câu đầu** đoạn đọc (dev chạy `validate --key-points` và dán bảng): ý một ↔ đoạn một (trùng nguyên câu); ý hai ↔ đoạn ba (trùng nguyên câu); ý ba ↔ đoạn bốn (trùng nguyên câu, bỏ `**`). Đoạn hai chung với ý hai một từ (skull); máy đếm lại.

## Khởi động

> Ba câu, hai dạng: w1 `true_false` ôn Discoverer *Khủng long* bài 1 (người đến sau khủng long; nền cho đoạn một), w2 `single_choice` ôn Discoverer *Não bộ và giác quan* bài 1 (hộp sọ che chở não; nền cho đoạn hai), w3 `true_false` ôn bài 3 của chủ đề (lớp đá dưới cũ hơn; nền cho đoạn bốn và Chơi). DOK một. w1 Sai, w3 Đúng.

### w1
id: e0db64f8-597e-4e85-87e9-52ef0a3de390
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: khung-long/trai-dat-rat-lau-ve-truoc
prompt.en: People lived at the same time as the dinosaurs.
prompt.vi: Con người từng sống cùng thời với khủng long.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang nền kem: một con khủng long cổ dài đứng giữa rừng dương xỉ và cây vạn tuế. Không người, không nhà, không mũi tên, không chữ.
image.alt.en: A long-necked dinosaur in a forest of ferns
image.alt.vi: Khủng long cổ dài giữa rừng dương xỉ
answer: false
hint.en: Think about the long timeline of Earth you learned before.
hint.vi: Em nghĩ tới dòng thời gian dài của Trái Đất em đã học.
explanation_correct.en: Dinosaurs died out millions of years before the first humans appeared.
explanation_correct.vi: Khủng long tuyệt chủng hàng triệu năm trước khi những người đầu tiên xuất hiện.
explanation_wrong.en: It is false. No person ever saw a living dinosaur.
explanation_wrong.vi: Câu này sai. Chưa người nào từng thấy một con khủng long còn sống.
feedback_true.en: Dinosaur fossils lie in much older rock layers than any human fossil.
feedback_true.vi: Hoá thạch khủng long nằm trong lớp đá cổ hơn rất nhiều so với mọi hoá thạch người.
> Đáp án Sai: `explanation_correct` đứng một mình (thẻ ôn). Ý `people_with_dinosaurs` của Discoverer; câu này không gắn key (key ở chủ đề khác). Nếu người A thêm key tương tự vào `_topic.md` chủ đề này thì có thể gắn ở đây (xem Thảo luận).

### w2
id: e1eaf22c-acf4-45f0-b643-d25e63b7ba3e
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: nao-bo-va-giac-quan/nao-dieu-khien-co-the
prompt.en: What does your skull protect?
prompt.vi: Hộp sọ che chở bộ phận nào?
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang nền kem: một chiếc mũ bảo hiểm xe đạp trơn đặt trên bàn gỗ (gợi "che chở", không có đầu người). Không nhãn hiệu, không chữ, không mũi tên.
image.alt.en: A plain bike helmet on a wooden table
image.alt.vi: Chiếc mũ bảo hiểm trơn trên bàn gỗ
hint.en: Think about what sits inside your head.
hint.vi: Em nghĩ xem bên trong đầu em có gì.
explanation_correct.en: Yes. The hard skull wraps around the brain and keeps it safe.
explanation_correct.vi: Đúng rồi. Hộp sọ cứng bọc quanh não và giữ cho não an toàn.
explanation_wrong.en: The answer is the brain. The skull is a hard case around it.
explanation_wrong.vi: Đáp án là bộ não. Hộp sọ là lớp vỏ cứng bọc quanh não.
> Bốn lựa chọn giấy cắt khung tròn nền kem, mỗi hình một bộ phận đặt riêng trên nền trơn (không cơ thể người, không máu). Hình câu hỏi app ẩn.

#### option w2_brain
correct: true
label.en: The brain
label.vi: Bộ não
image.brief: [hình vẽ] Giấy cắt style E (SK-108), mẫu `organFour` khung tròn nền kem: một bộ não hồng nhạt nhìn nghiêng, nếp cuộn bằng giấy. Bốn lựa chọn cùng khung tròn, cùng nền, cùng cỡ. Không mũi tên, không chữ.
image.alt.en: A pink brain seen from the side
image.alt.vi: Bộ não hồng nhìn nghiêng

#### option w2_heart
correct: false
feedback.en: Your heart sits in your chest. Your ribs protect it.
feedback.vi: Tim nằm trong lồng ngực. Xương sườn che chở tim.
label.en: The heart
label.vi: Quả tim
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung tròn: một quả tim đỏ sẫm dạng giản lược (không phải hình trái tim biểu tượng). Không mũi tên, không chữ.
image.alt.en: A dark red heart
image.alt.vi: Quả tim đỏ sẫm

#### option w2_lungs
correct: false
feedback.en: Your lungs sit in your chest, behind your ribs.
feedback.vi: Phổi nằm trong lồng ngực, sau xương sườn.
label.en: The lungs
label.vi: Hai lá phổi
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung tròn: hai lá phổi hồng nhạt. Không mũi tên, không chữ.
image.alt.en: A pair of pale pink lungs
image.alt.vi: Hai lá phổi hồng nhạt

#### option w2_stomach
correct: false
feedback.en: Your stomach is in your belly. No bone wraps around it.
feedback.vi: Dạ dày nằm trong bụng. Không có xương nào bọc quanh nó.
label.en: The stomach
label.vi: Dạ dày
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung tròn: một dạ dày hồng cam hình túi cong. Không mũi tên, không chữ.
image.alt.en: A curved, bag-shaped stomach
image.alt.vi: Dạ dày hình túi cong

### w3
id: 6b89325b-25be-450b-a901-6748b105c93d
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: lich-su-trai-dat-va-su-song/doc-lich-su-trong-lop-da
prompt.en: In layers of rock, the lowest layers are usually the oldest.
prompt.vi: Trong các lớp đá, những lớp nằm dưới cùng thường là cổ nhất.
image.brief: [ảnh] Một vách đá trầm tích nhiều lớp ngang màu khác nhau (vàng, đỏ, xám), chụp thẳng vào vách, không có hoá thạch to lộ ra; không người, không thước, không chữ. NPS (Grand Canyon, Badlands, PD) hay Commons CC0, CC BY. Khác ảnh lớp đá người A dùng ở bài 3 (đối chiếu file chọn ảnh bài 3). Ảnh thật: vách đất nhiều lớp màu ở Zabriskie Point (CC0), thay ảnh Red Rock Canyon vì trùng bài 3 (designer 2, 05/12). Từ khoá tìm ảnh (EN): layered sedimentary rock cliff stripes
image.alt.en: A cliff with many coloured rock layers
image.alt.vi: Vách đá có nhiều lớp màu
answer: true
hint.en: Think about which layer had to be laid down first.
hint.vi: Em nghĩ xem lớp nào phải được đắp xuống trước tiên.
explanation_correct.en: Yes. New layers pile on top, so deeper layers are older.
explanation_correct.vi: Đúng rồi. Lớp mới chồng lên trên, nên lớp càng sâu càng cổ.
explanation_wrong.en: It is true. Each new layer settles on top of the older ones.
explanation_wrong.vi: Câu này đúng. Mỗi lớp mới lắng lên trên các lớp cũ hơn.
feedback_false.en: Mud and sand settle on top of what is already there.
feedback_false.vi: Bùn và cát lắng lên trên những gì đã có sẵn.
> Ôn bài 3 (người A), câu chung về luật lớp chồng; người A xác nhận chữ khớp bài 3 (Thảo luận). Bài 3 chưa có id; `ids` chạy theo thứ tự bài 1 → 7.

## Đọc

> Năm đoạn, khoảng hai trăm mười bốn từ EN (đếm tay 05/12: bốn mươi, bốn mươi tư, bốn mươi lăm, bốn mươi sáu, ba mươi chín), mỗi câu tối đa mười bốn từ. Ký tự EN (bỏ `**`, đếm tay): khoảng 248 · 225 · 258 · 276 · 232. VI khoảng 262 · 245 · 250 · 262 · 235. Dưới mức soạn 290 / 270 (đoạn bốn sát; máy đếm lại).
> Mạch: con người đến rất muộn, dấu vết nào cho ta biết → hộp sọ của ta và hộp sọ cổ khác nhau ở đâu → đã có nhiều loại người, có loại cùng thời với ta → công cụ đá, từ cuội ghè tới kim xương; công cụ cổ nằm lớp sâu → loài người bắt đầu ở châu Phi, đi khắp các châu, vẽ tranh hang.
> Dừng lại nghĩ sau đoạn ba: công cụ cổ nhất nằm ở lớp đất nào; đoạn bốn trả lời. Không chấm (D6).
> Từ in đậm: early humans (đoạn một); braincase, brow ridge (đoạn hai); stone tools, hand axes (đoạn bốn, `hand axe` là `extra`).
> Hình: năm hình giấy cắt (dải lịch sử Trái Đất; hai hộp sọ nhìn nghiêng; ba hộp sọ trên kệ; ba công cụ; vách hang có tranh). Ảnh hộp sọ, tranh hang thật hiếm khi có CC0, CC BY, và hộp sọ cần đúng một góc để so; nên vẽ giấy cắt theo mẫu bảo tàng.
> Giọng trung tính: "early humans" · "người cổ" là cách gọi chung các loài người đã tuyệt chủng và họ hàng gần; không dùng "người vượn", "người tiền sử", "tổ tiên khỉ" (xem Thảo luận → pm về thuật ngữ).

### read
id: e3c8431e-8de4-4b38-a095-5bc5eb103ecf
type: read_passage
version: 1
stop.after: 3
stop.question.en: Old tools lie buried in layers of soil. Where would the oldest be?
stop.question.vi: Công cụ cổ nằm vùi trong các lớp đất. Công cụ cổ nhất sẽ ở đâu?

#### paragraph read_p1
text.en: Humans appeared very late in Earth's long history. If Earth's history were one day, our species would arrive in its last seconds. The dinosaurs had died out long before. Scientists study the clues **early humans** left: skulls, teeth, footprints and tools.
text.vi: Con người xuất hiện rất muộn trong lịch sử dài của Trái Đất. Nếu cả lịch sử Trái Đất là một ngày, loài người chúng ta chỉ đến trong vài giây cuối. Khủng long đã tuyệt chủng từ rất lâu trước đó. Nhà khoa học tìm hiểu dấu vết người cổ để lại: hộp sọ, răng, dấu chân, công cụ.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), mẫu `historyDay` khung 3:2 (khung `read_paragraph`) nền kem: một dải giấy dài uốn thành vòng như mặt đồng hồ không số, từ màu xanh đậm (đêm) qua cam (bình minh), vàng (trưa) tới tím (tối); gần hết vòng là các mảnh nhỏ: vệt sóng biển, cá, dương xỉ, khủng long, rồi một mẩu cực nhỏ màu sáng ngay sát điểm cuối vòng. Không kim, không số, không người, không mũi tên, không chữ.
image.alt.en: Earth's history as one day, with humans at the end
image.alt.vi: Lịch sử Trái Đất như một ngày, con người ở cuối
> [CẦN KIỂM] Trái Đất khoảng bốn tỉ năm trăm bốn mươi triệu năm tuổi; loài người chúng ta (*Homo sapiens*) khoảng ba trăm nghìn năm; quy ra một ngày hai mươi bốn giờ thì khoảng sáu giây cuối (biên tập tự tính: ba trăm nghìn chia bốn tỉ năm trăm bốn mươi triệu, nhân tám mươi sáu nghìn bốn trăm giây). Chi người (*Homo*) khoảng hai triệu tám trăm nghìn năm, tức gần một phút cuối; câu nói "our species", nên "last seconds" đúng. Nguồn (chưa mở): Smithsonian National Museum of Natural History, "Human Evolution Timeline Interactive"; Natural History Museum (London), "Human evolution: our family tree". Dấu chân: Laetoli, Tan-da-ni-a, khoảng ba triệu sáu trăm nghìn năm (xem thẻ thưởng).

#### paragraph read_p2
text.en: Skulls are some of the best clues. Our skulls have a high, rounded **braincase** and a flat face. Above our eyes is only a small **brow ridge**. Many older skulls have a low braincase and a big brow ridge. Their faces stick out more.
text.vi: Hộp sọ là một trong những dấu vết quý nhất. Hộp sọ của chúng ta có vòm sọ cao, tròn và khuôn mặt phẳng. Phía trên mắt chỉ có gờ mày nhỏ. Nhiều hộp sọ cổ hơn có vòm sọ thấp và gờ mày to. Phần mặt của chúng nhô ra phía trước nhiều hơn.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), mẫu `twoSkulls` khung 3:2 (khung `read_paragraph`) nền kem: hai hộp sọ màu ngà nhìn nghiêng, đặt ngang hàng, cùng hướng, cùng cỡ. Trái: hộp sọ người ngày nay (vòm sọ cao tròn, trán đứng, gờ mày nhỏ, mặt phẳng, có cằm). Phải: hộp sọ cổ kiểu Nê-an-đéc-tan (vòm sọ dài thấp, gờ mày to, mặt nhô, không cằm). Không da, không mặt người, không máu, không mũi tên, không vạch, không chữ. Vẽ theo ảnh hộp sọ phục chế ở bảo tàng, không chép ảnh.
image.alt.en: Two skulls side by side, one modern and one older
image.alt.vi: Hai hộp sọ: một của người nay, một cổ hơn
> [CẦN KIỂM] Hộp sọ *Homo sapiens*: vòm sọ cao, tròn; mặt phẳng nằm dưới thuỳ trán; gờ mày nhỏ; có cằm. Hộp sọ nhiều loài người cổ (*Homo erectus*, người Nê-an-đéc-tan): vòm sọ dài, thấp; gờ mày to; mặt nhô ra trước. Nguồn (chưa mở): Smithsonian Human Origins, "Homo sapiens", "Homo neanderthalensis", "Homo erectus"; Australian Museum, "Homo sapiens - modern humans". Tên VI [CẦN KIỂM thuật ngữ]: braincase "vòm sọ" (hay "hộp não"), brow ridge "gờ mày" (gờ trên hốc mắt).

#### paragraph read_p3
text.en: Fossil skulls show that there were several kinds of early humans. Neanderthals lived in Europe and Asia. Small humans lived on an island in Indonesia. Some of these kinds lived at the same time as our species. Today, our species is the only kind left.
text.vi: Hộp sọ hoá thạch cho thấy từng có nhiều loại người cổ. Người Nê-an-đéc-tan sống ở châu Âu và châu Á. Một loại người nhỏ bé sống trên một hòn đảo ở In-đô-nê-xi-a. Có loại sống cùng thời với loài người chúng ta. Ngày nay, chỉ còn loài người chúng ta.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), mẫu `skullShelf` khung 3:2 (khung `read_paragraph`) nền kem: một kệ gỗ bảo tàng hai tầng, ba hộp sọ màu ngà nhìn thẳng từ phía trước, cỡ khác nhau rõ (tầng trên: một hộp sọ to vòm cao, một hộp sọ to gờ mày dày; tầng dưới: một hộp sọ nhỏ hẳn). Khác góc nhìn với đoạn hai (nhìn thẳng, không nhìn nghiêng). Không nhãn, không thẻ tên, không mặt người, không mũi tên, không chữ.
image.alt.en: Three skulls of different sizes on a museum shelf
image.alt.vi: Ba hộp sọ khác cỡ trên kệ bảo tàng
> [CẦN KIỂM] (1) Người Nê-an-đéc-tan sống ở châu Âu, Tây Á, Trung Á tới khoảng bốn mươi nghìn năm trước. (2) *Homo floresiensis* sống trên đảo Flores (In-đô-nê-xi-a), cao khoảng một mét, tới khoảng năm mươi nghìn năm trước. (3) Hai loài trên từng sống cùng thời với *Homo sapiens*; ngày nay chỉ còn *Homo sapiens*. Nguồn (chưa mở): Smithsonian Human Origins, "Homo neanderthalensis", "Homo floresiensis"; Natural History Museum (London), "Who were the Neanderthals?"; Australian Museum, "Homo floresiensis". Chữ cho trẻ không nói lai giống, không nói ADN. Tên VI "người Nê-an-đéc-tan" [CẦN KIỂM thuật ngữ].

#### think read_think_deep
label.en: In the deepest layer
label.vi: Ở lớp sâu nhất
image.brief: [hình vẽ] Giấy cắt style E (SK-108), mẫu `digLayers` khung tròn nền kem: mặt cắt đất bốn lớp ngang màu nâu khác nhau, một hòn đá ghè xám nằm ở lớp dưới cùng. Ba lựa chọn cùng mặt cắt, cùng hòn đá, chỉ khác chỗ nằm. Không người, không xẻng có chữ, không mũi tên, không chữ.
image.alt.en: A chipped stone in the bottom layer of soil
image.alt.vi: Hòn đá ghè nằm ở lớp đất dưới cùng

#### think read_think_top
label.en: In the top layer
label.vi: Ở lớp trên cùng
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung tròn, cùng mặt cắt: hòn đá ghè nằm ở lớp trên cùng, sát cỏ. Không mũi tên, không chữ.
image.alt.en: A chipped stone in the top layer of soil
image.alt.vi: Hòn đá ghè nằm ở lớp đất trên cùng

#### think read_think_any
label.en: In any layer at all
label.vi: Ở lớp nào cũng được
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung tròn, cùng mặt cắt: ba hòn đá ghè giống nhau rải ở ba lớp khác nhau. Không mũi tên, không chữ.
image.alt.en: Chipped stones scattered through every layer
image.alt.vi: Đá ghè rải rác ở mọi lớp
> Ba hình là kết quả, không chấm; đoạn bốn trả lời (và w3 đã ôn). Câu hỏi hai câu, tám và năm từ; lựa chọn dài nhất năm từ.

#### paragraph read_p4
text.en: **Stone tools** show how early humans' skills changed over time. The oldest, over three million years old, are sharp chipped pebbles. Later came **hand axes**, shaped carefully on both sides. Much later came thin stone points and bone needles. Older tools usually lie in deeper layers.
text.vi: Công cụ đá cho thấy tay nghề của người cổ thay đổi theo thời gian. Cổ nhất là những hòn cuội ghè sắc, hơn ba triệu năm tuổi. Sau đó có rìu tay, đẽo kỹ cả hai mặt. Muộn hơn nhiều mới có mũi nhọn đá mỏng và kim xương. Công cụ cổ hơn thường nằm ở lớp sâu hơn.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), mẫu `toolRow` khung 3:2 (khung `read_paragraph`) nền kem: ba công cụ đặt ngang hàng, đọc trái sang phải (cũ tới mới), trên nền giấy nâu cát: trái một hòn cuội xám bị ghè vài nhát ở một đầu; giữa một rìu tay hình giọt nước đẽo đều hai mặt; phải một kim xương mảnh màu ngà có lỗ xâu. Không tay, không người, không thước, không mũi tên, không chữ.
image.alt.en: A chipped pebble, a hand axe and a bone needle
image.alt.vi: Hòn cuội ghè, rìu tay và kim xương
> [CẦN KIỂM] (1) Công cụ đá cổ nhất được biết: Lomekwi 3 (Kê-ni-a), khoảng ba triệu ba trăm nghìn năm; chưa rõ loài nào làm, có thể là họ hàng của người trước chi *Homo*: "early humans" ở đây hiểu rộng. (2) Rìu tay (Acheulean) từ khoảng một triệu bảy trăm sáu mươi nghìn năm. (3) Mũi nhọn đá mỏng từ khoảng năm trăm tới ba trăm nghìn năm; kim xương có lỗ từ khoảng năm mươi tới bốn mươi nghìn năm. (4) Luật lớp chồng: lớp sâu thường cổ hơn. Nguồn (chưa mở): Smithsonian Human Origins, "Early Stone Age Tools", "Middle Stone Age Tools"; Harmand và cộng sự (2015), Nature, "3.3-million-year-old stone tools from Lomekwi 3"; Natural History Museum (London), "Stone tools".

#### paragraph read_p5
text.en: Our species began in Africa about three hundred thousand years ago. Over time, people spread to every continent except Antarctica. They made art, too. Some cave paintings in Indonesia are over forty thousand years old.
text.vi: Loài người chúng ta bắt đầu ở châu Phi khoảng ba trăm nghìn năm trước. Dần dần, con người đi tới mọi châu lục, trừ châu Nam Cực. Họ còn làm ra tranh. Có những bức vẽ trên vách hang ở In-đô-nê-xi-a đã hơn bốn mươi nghìn năm tuổi.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), mẫu `caveArt` khung 3:2 (khung `read_paragraph`): một vách hang đá vàng nâu, trên vách là hình một con vật bốn chân (dáng lợn rừng hay bò rừng) vẽ bằng màu đỏ son, nét giản lược như tranh hang cổ, ánh sáng dịu từ cửa hang. Không tay in, không người, không đèn, không mũi tên, không chữ. Không chép tranh hang thật nào (bản quyền ảnh chụp).
image.alt.en: A red animal painting on a cave wall
image.alt.vi: Hình con vật màu đỏ vẽ trên vách hang
> [CẦN KIỂM] (1) Hoá thạch *Homo sapiens* cổ nhất (Jebel Irhoud, Ma-rốc) khoảng ba trăm nghìn năm. (2) Con người tới Châu Đại Dương khoảng năm mươi tới sáu mươi lăm nghìn năm trước, tới châu Mỹ ít nhất khoảng hai mươi nghìn năm trước. (3) Tranh hang ở Sulawesi (In-đô-nê-xi-a) có niên đại ít nhất bốn mươi lăm nghìn năm (lợn rừng Sulawesi), có bức khoảng năm mươi mốt nghìn năm. Nguồn (chưa mở): Smithsonian Human Origins, "Homo sapiens"; Natural History Museum (London), "Oldest Homo sapiens fossils"; Brumm và cộng sự (2021), Science Advances, "Oldest cave art found in Sulawesi". Chữ cho trẻ: "over forty thousand years".

### new_words
id: d91d8d91-365d-4190-bfd5-a3343c919d10
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: early_human, braincase, brow_ridge, stone_tool

## Chơi

> Tầng `arrange_board` / `stack` (khớp `thinking_tool: layer`): một hố đào nhìn mặt cắt năm lớp, lớp trên mới nhất, lớp dưới cổ nhất; bé đặt mỗi đồ vật tìm được vào đúng lớp. Năm ô, **không ô mốc**, không nhãn tầng, bé đặt năm thẻ (từ trên xuống): nồi đất nung → kim xương → mũi nhọn đá → rìu tay → hòn cuội ghè. Có hình nền. Chế độ `check_all`.
> Bậc 2 (cột Scientist bảng SK-081: `stack` không mốc). Nối đoạn bốn (thứ tự công cụ, lớp sâu cổ hơn) và w3 (luật lớp chồng của bài 3). Nồi đất nung không có trong đoạn đọc: bé suy từ "đồ mới nhất nằm trên cùng" và từ chất liệu (đất nung, không phải đá ghè); `feedback` giúp.
> Năm thẻ vuông giấy cắt cùng nền kem (một kiểu hình). Nhãn thẻ: EN tối đa mười bốn, VI tối đa mười sáu ký tự; từ EN dài nhất bảy ký tự. Không trùng câu Quiz: q3 xếp mốc lịch sử (khủng long, công cụ đầu tiên, loài người, tranh hang), không xếp lại năm đồ này.
> Kề nhau: bài 5 `row`, bài 7 `axis`. Bài 3 của người A có thể cũng `stack` (lớp đá), không kề nhau.

### arrange
id: 69c7f152-40bc-4cb3-ab41-24098f5d5d39
type: arrange_board
version: 1
layout: stack
prompt.en: Scientists dig down through a cave floor. Put each find in its layer.
prompt.vi: Các nhà khoa học đào xuống nền hang. Em đặt mỗi đồ vật tìm thấy vào đúng lớp của nó.
background_image.brief: [hình vẽ] Giấy cắt style E (SK-108), nền bảng khung dọc 5:6: mặt cắt nền hang nhìn ngang, năm lớp đất đá chồng nhau từ trên xuống, màu sẫm dần (nâu nhạt, vàng đất, nâu đỏ, xám nâu, xám sẫm), mép lớp hơi lượn, trên cùng là mép cỏ và vòm hang tối. Không mũi tên, không chữ, không số, không đồ vật, không xương.
background_image.alt.en: Five layers of a cave floor, darker going down
background_image.alt.vi: Năm lớp nền hang, càng xuống càng sẫm
messages.start.en: Think about which find is the simplest to make.
messages.start.vi: Em nghĩ xem đồ vật nào làm ra đơn giản nhất.
messages.done.en: Yes! Deeper layers hold older tools, and skills grew over time.
messages.done.vi: Đúng rồi! Lớp càng sâu giữ công cụ càng cổ, và tay nghề tiến dần theo thời gian.

#### slot arrange_s1
answer: arrange_pot

#### slot arrange_s2
answer: arrange_needle

#### slot arrange_s3
answer: arrange_point

#### slot arrange_s4
answer: arrange_hand_axe

#### slot arrange_s5
answer: arrange_pebble

#### card arrange_hand_axe
label.en: Hand axe
label.vi: Rìu tay
image.brief: [hình vẽ] Giấy cắt style E (SK-108), thẻ vuông nền kem mẫu `toolCards`: một rìu tay đá xám nâu hình giọt nước, đẽo đều hai mặt (thấy các mặt ghè lõm). Năm thẻ cùng nền kem, cùng khung, cùng cỡ chủ thể. Khác hình đoạn bốn (bố cục, màu đá khác). Không tay, không mũi tên, không chữ.
image.alt.en: A stone hand axe shaped on both sides
image.alt.vi: Rìu tay bằng đá đẽo cả hai mặt
feedback.en: A hand axe took planning, but it is older than points and needles.
feedback.vi: Rìu tay cần tính toán, nhưng nó cổ hơn mũi nhọn và kim.

#### card arrange_pot
label.en: Clay pot
label.vi: Nồi đất nung
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng thẻ: một cái nồi đất nung đáy tròn màu nâu đỏ, miệng hơi sứt. Không hoa văn chữ, không mũi tên, không chữ.
image.alt.en: A round brown clay pot
image.alt.vi: Cái nồi đất nung tròn màu nâu
feedback.en: Clay pots are very new compared with stone tools. Where do new things lie?
feedback.vi: So với công cụ đá, nồi đất nung rất mới. Đồ mới nằm ở đâu?

#### card arrange_pebble
label.en: Chipped pebble
label.vi: Hòn cuội ghè
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng thẻ: một hòn cuội xám tròn bị ghè vài nhát ở một đầu, lộ cạnh sắc. Không mũi tên, không chữ.
image.alt.en: A round pebble chipped sharp at one end
image.alt.vi: Hòn cuội tròn bị ghè sắc một đầu
feedback.en: A chipped pebble is the simplest tool of all. Where do the oldest lie?
feedback.vi: Hòn cuội ghè là công cụ đơn giản nhất. Đồ cổ nhất nằm ở đâu?

#### card arrange_needle
label.en: Bone needle
label.vi: Kim xương
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng thẻ: một cây kim mảnh màu ngà làm từ xương, có lỗ xâu chỉ ở một đầu, nằm chéo trên thẻ. Không chỉ màu, không mũi tên, không chữ.
image.alt.en: A thin bone needle with an eye
image.alt.vi: Cây kim xương mảnh có lỗ xâu
feedback.en: A tiny needle needs great skill, so it came late. Is it the newest?
feedback.vi: Cây kim nhỏ cần tay nghề cao nên có muộn. Nó có phải mới nhất không?

#### card arrange_point
label.en: Stone point
label.vi: Mũi nhọn đá
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng thẻ: một mũi nhọn đá mỏng hình lá, cạnh sắc, màu xám xanh. Không cán, không dây buộc, không mũi tên, không chữ.
image.alt.en: A thin, leaf-shaped stone point
image.alt.vi: Mũi nhọn đá mỏng hình chiếc lá
feedback.en: A thin point is newer than a hand axe but older than needles.
feedback.vi: Mũi nhọn mỏng mới hơn rìu tay nhưng cổ hơn kim.
> Thẻ trong file không theo thứ tự đúng. `feedback` so thẻ với thẻ khác hay nhắc luật "đồ mới nằm trên", không nói ô số mấy. Nhãn dài nhất EN mười bốn ký tự ("Chipped pebble"), VI mười hai ("Nồi đất nung"); từ EN dài nhất bảy ký tự ("Chipped"). `prompt` mười ba từ (hai câu); `start` chín từ; `done` mười một từ (sáu mươi ba ký tự EN); `feedback` dài nhất bảy mươi ba ký tự EN.
> [CẦN KIỂM] Đồ gốm cổ nhất khoảng hai mươi nghìn năm (hang Tiên Nhân Động, Trung Quốc), ở nhiều nơi muộn hơn nhiều; luôn muộn hơn kim xương ở cùng một nơi đào là điều thường thấy, không tuyệt đối. Thứ tự năm lớp là mô hình, một hang thật hiếm khi có đủ cả năm. Nguồn (chưa mở): Wu và cộng sự (2012), Science, "Early pottery at 20,000 years ago in Xianrendong Cave"; Smithsonian Human Origins, "Stone tools".

## Quiz

> Hình tư duy: layer (lộ trình ở `_topic.md`).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Năm format: `single_choice` bốn lựa chọn (q1, q5), `fill_blank_bank` (q2, câu Từ mới), `order_sequence` (q3, bốn thẻ), `multi_choice` (q4, năm lựa chọn, **ba** đáp án đúng), `true_false` (q6 lời Na). Một câu misconception: q6 `only_one_kind_of_human` (thêm vào `_topic.md`).
> Dãy format sc · fbb · os · mc · sc · tf. Khác bài 5 (tf · sc · fbb · mc · sc · tf) và bài 7 (tf · os · fbb · mc · sc · tf).
> Kiểu hình: q6 ảnh thật (một hình); q1 tới q5 toàn giấy cắt.

### q1
id: 684fcc82-8301-49d3-8469-1f932aa4332d
format: single_choice
version: 1
dok: 1
prompt.en: When did our species first appear?
prompt.vi: Loài người chúng ta xuất hiện lần đầu khi nào?
image.brief: Dùng lại hình `read_p1`.
image.alt.en: Earth's history as one day, with humans at the end
image.alt.vi: Lịch sử Trái Đất như một ngày, con người ở cuối
hint.en: Think about the one-day picture of Earth's history.
hint.vi: Em nghĩ tới hình lịch sử Trái Đất gói trong một ngày.
explanation_correct.en: Yes. That is only the last few seconds of Earth's history day.
explanation_correct.vi: Đúng rồi. Đó chỉ là vài giây cuối trong "một ngày" lịch sử Trái Đất.
explanation_wrong.en: The answer is about three hundred thousand years ago, in Africa.
explanation_wrong.vi: Đáp án là khoảng ba trăm nghìn năm trước, ở châu Phi.
> DOK 1: nhớ lại đoạn một, năm. Bốn lựa chọn giấy cắt khung tròn nền kem mẫu `timeStrip`: cùng một dải thời gian giấy, một chấm sáng ở bốn chỗ khác nhau. Hình câu hỏi app ẩn (mọi lựa chọn có hình), nên dùng lại `read_p1` không lộ đáp án.
> [CẦN KIỂM] Mốc so sánh: khủng long sống khoảng hai trăm ba mươi tới sáu mươi sáu triệu năm trước; Trái Đất khoảng bốn tỉ năm trăm bốn mươi triệu năm. Nguồn như đoạn một.

#### option q1_300k
correct: true
label.en: About three hundred thousand years ago
label.vi: Khoảng ba trăm nghìn năm trước
image.brief: [hình vẽ] Giấy cắt style E (SK-108), mẫu `timeStrip` khung tròn nền kem: một dải giấy ngang chuyển màu từ xanh đậm (trái) tới vàng (phải), một chấm sáng trắng nằm sát mép phải. Bốn lựa chọn cùng dải, chỉ khác chỗ chấm. Không số, không mũi tên, không chữ.
image.alt.en: A time strip with a dot at the very end
image.alt.vi: Dải thời gian, chấm sáng ở sát cuối

#### option q1_300m
correct: false
feedback.en: Three hundred million years ago, there were not even dinosaurs yet.
feedback.vi: Ba trăm triệu năm trước, thậm chí còn chưa có khủng long.
label.en: About three hundred million years ago
label.vi: Khoảng ba trăm triệu năm trước
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng dải: chấm sáng nằm ở khoảng hai phần ba dải, lệch phải. Không số, không mũi tên, không chữ.
image.alt.en: A time strip with a dot two thirds along
image.alt.vi: Dải thời gian, chấm sáng ở khoảng hai phần ba

#### option q1_dinosaurs
correct: false
feedback.en: Dinosaurs died out millions of years before any humans lived.
feedback.vi: Khủng long tuyệt chủng hàng triệu năm trước khi có con người.
label.en: At the same time as dinosaurs
label.vi: Cùng thời với khủng long
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng dải: chấm sáng nằm gần cuối nhưng còn cách mép phải một đoạn rõ, cạnh một bóng khủng long nhỏ trên dải. Không số, không mũi tên, không chữ.
image.alt.en: A time strip with a dot beside a dinosaur
image.alt.vi: Dải thời gian, chấm sáng cạnh bóng khủng long

#### option q1_start
correct: false
feedback.en: When Earth was new, there was no life at all.
feedback.vi: Khi Trái Đất mới hình thành, chưa có sự sống nào.
label.en: When Earth first formed
label.vi: Khi Trái Đất mới hình thành
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng dải: chấm sáng nằm ở sát mép trái. Không số, không mũi tên, không chữ.
image.alt.en: A time strip with a dot at the very start
image.alt.vi: Dải thời gian, chấm sáng ở sát đầu

### q2
id: d0d3c57d-2eb0-4c9d-b5f3-106ed98b5433
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Two skulls side by side, one modern and one older
image.alt.vi: Hai hộp sọ: một của người nay, một cổ hơn
sentence.en: On many old skulls, a big {1} sticks out above the eyes.
sentence.vi: Trên nhiều hộp sọ cổ, một {1} to nhô ra phía trên mắt.
answers: q2_brow_ridge
hint.en: Think about the bony part just above where the eyes sit.
hint.vi: Em nghĩ tới phần xương ngay phía trên chỗ có mắt.
explanation_correct.en: Yes. A big brow ridge is a clue that a skull is not from our species.
explanation_correct.vi: Đúng rồi. Gờ mày to là dấu hiệu hộp sọ ấy không phải của loài người chúng ta.
explanation_wrong.en: The word is brow ridge: the bony ridge above the eyes.
explanation_wrong.vi: Từ cần điền là gờ mày: gờ xương phía trên mắt.
> Câu Từ mới (SK-047), DOK 2: ô trống là từ core `brow_ridge`, áp vào "nhiều hộp sọ cổ" (đoạn hai). Câu không chứa "brow", "ridge". Bốn thẻ danh từ số ít, ba thẻ sai là từ core của bài (`braincase`, `stone_tool`) và `footprint` (đoạn một). Câu mười hai từ kể `{1}`. Bốn thẻ giấy cắt cùng khung vuông 1:1 (khung `bank`) nền kem. Hình câu hỏi app ẩn.

#### bank q2_brow_ridge
label.en: brow ridge
label.vi: gờ mày
image.brief: [hình vẽ] Giấy cắt style E (SK-108), mẫu `skullBits` khung vuông 1:1 (khung `bank`) nền kem: cận cảnh phần trên một hộp sọ cổ nhìn nghiêng, gờ xương dày phía trên hốc mắt được làm sáng hơn. Bốn thẻ cùng khung vuông, cùng nền. Không mũi tên, không chữ.
image.alt.en: A thick bony ridge above an old skull's eye
image.alt.vi: Gờ xương dày phía trên hốc mắt hộp sọ cổ

#### bank q2_braincase
label.en: braincase
label.vi: vòm sọ
feedback.en: The braincase is the rounded top that holds the brain, not above the eyes.
feedback.vi: Vòm sọ là phần tròn phía trên chứa não, không nằm ngay trên mắt.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung: một hộp sọ người nay nhìn nghiêng, phần vòm tròn phía trên được làm sáng hơn. Không mũi tên, không chữ.
image.alt.en: A skull with its rounded top lit up
image.alt.vi: Hộp sọ với phần vòm tròn sáng lên

#### bank q2_stone_tool
label.en: stone tool
label.vi: công cụ đá
feedback.en: A stone tool is something early humans made. It is not part of a skull.
feedback.vi: Công cụ đá là đồ người cổ làm ra. Nó không phải một phần của hộp sọ.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung: một mảnh đá xám sắc cạnh nằm trên nền đất. Khác các thẻ Chơi. Không mũi tên, không chữ.
image.alt.en: A sharp grey flake of stone on the ground
image.alt.vi: Mảnh đá xám sắc cạnh trên mặt đất

#### bank q2_footprint
label.en: footprint
label.vi: dấu chân
feedback.en: A footprint is pressed into mud or ash. It is not on a skull.
feedback.vi: Dấu chân in xuống bùn hay tro. Nó không nằm trên hộp sọ.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung: một dấu chân trần in trên lớp tro xám mịn. Khác hình thẻ thưởng. Không mũi tên, không chữ.
image.alt.en: One bare footprint in fine grey ash
image.alt.vi: Một dấu chân trần in trên tro xám

### q3
id: 8a931787-bf7c-489c-95e1-35b49586455f
format: order_sequence
version: 1
dok: 2
prompt.en: Put these events in order, from the oldest to the newest.
prompt.vi: Em xếp các sự kiện này theo thứ tự, từ cổ nhất tới mới nhất.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: A red animal painting on a cave wall
image.alt.vi: Hình con vật màu đỏ vẽ trên vách hang
answer: q3_dinosaurs, q3_first_tools, q3_our_species, q3_cave_art
hint.en: Think about which event had to happen before the others were possible.
hint.vi: Em nghĩ xem sự kiện nào phải xảy ra trước thì các sự kiện kia mới có được.
explanation_correct.en: Yes. Dinosaurs died out, early humans made tools, our species began, then painted caves.
explanation_correct.vi: Đúng rồi. Khủng long tuyệt chủng, người cổ làm công cụ, loài người ta xuất hiện, rồi vẽ tranh hang.
explanation_wrong.en: First the dinosaurs died out. Then came tools, our species, and cave art.
explanation_wrong.vi: Trước hết khủng long tuyệt chủng. Rồi tới công cụ, loài người ta, và tranh hang.
> DOK 2: ghép mốc của đoạn một, bốn, năm thành một chuỗi. Bốn thẻ giấy cắt khung `order_item` (vuông 1:1) cùng nền kem. Thẻ trong file theo thứ tự đúng ở dòng `answer`; app xáo. Hình câu hỏi app ẩn. Khác Chơi (năm đồ trong lớp hang).
> [CẦN KIỂM] Khủng long (trừ chim) tuyệt chủng khoảng sáu mươi sáu triệu năm trước; công cụ đá cổ nhất khoảng ba triệu ba trăm nghìn năm; *Homo sapiens* khoảng ba trăm nghìn năm; tranh hang cổ nhất được biết khoảng năm mươi mốt tới bốn mươi lăm nghìn năm. Nguồn như các đoạn.

#### item q3_dinosaurs
label.en: The last dinosaurs die out
label.vi: Những con khủng long cuối cùng tuyệt chủng
image.brief: [hình vẽ] Giấy cắt style E (SK-108), thẻ `order_item` mẫu `eventCards`: một con khủng long cổ dài đứng dưới bầu trời xám mờ bụi, cây trụi lá. Bốn thẻ cùng nền kem, cùng khung. Không xác, không lửa, không mũi tên, không chữ.
image.alt.en: A dinosaur under a dark, dusty sky
image.alt.vi: Khủng long dưới bầu trời tối mờ bụi

#### item q3_first_tools
label.en: Early humans make the first stone tools
label.vi: Người cổ làm ra công cụ đá đầu tiên
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng thẻ: hai hòn cuội ghè và vài mảnh đá vụn trên nền đất đồng cỏ khô. Không tay, không người, không mũi tên, không chữ.
image.alt.en: Chipped pebbles and flakes on dry ground
image.alt.vi: Cuội ghè và mảnh đá vụn trên nền đất khô

#### item q3_our_species
label.en: Our species begins in Africa
label.vi: Loài người chúng ta bắt đầu ở châu Phi
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng thẻ: một hộp sọ người nay (vòm cao, mặt phẳng) đặt trên tảng đá giữa đồng cỏ xa-van có cây keo. Không mặt người, không mũi tên, không chữ.
image.alt.en: A modern human skull on a rock in grassland
image.alt.vi: Hộp sọ người nay trên tảng đá giữa đồng cỏ

#### item q3_cave_art
label.en: People paint animals on cave walls
label.vi: Con người vẽ con vật lên vách hang
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng thẻ: góc vách hang có hai hình con vật nhỏ vẽ màu đỏ son. Khác hình đoạn năm (con vật khác, bố cục dọc). Không tay in, không người, không mũi tên, không chữ.
image.alt.en: Two small red animal paintings in a cave
image.alt.vi: Hai hình con vật nhỏ màu đỏ trong hang

### q4
id: 1dae094a-cf50-48d2-bc89-0f3e44edfea4
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these are clues left by early humans?
prompt.vi: Những thứ nào là dấu vết người cổ để lại?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang nền kem: một hố đào nông trên sườn đồi khô, đất nâu nhiều lớp, vài chiếc bàn chải và xẻng nhỏ đặt bên mép hố (không người, không tay). Không mũi tên, không chữ.
image.alt.en: A shallow dig with small brushes beside it
image.alt.vi: Hố đào nông, bên cạnh có bàn chải nhỏ
hint.en: Think about which things a person had to make, leave or have.
hint.vi: Em nghĩ xem thứ nào phải do người làm ra, để lại hay mang trên mình.
explanation_correct.en: Yes. Skulls, footprints and tools all come from early humans themselves.
explanation_correct.vi: Đúng rồi. Hộp sọ, dấu chân và công cụ đều đến từ chính người cổ.
explanation_wrong.en: Three are right: a fossil skull, footprints and a stone tool.
explanation_wrong.vi: Có ba đáp án đúng: hộp sọ hoá thạch, dấu chân và công cụ đá.
> DOK 2: phân loại dấu vết theo đoạn một (bốn loại dấu vết). `multi_choice` năm lựa chọn, **ba** đáp án đúng; hai lựa chọn sai là hoá thạch của sinh vật khác (khủng long, dương xỉ). Năm lựa chọn giấy cắt khung tròn nền kem, cùng nền đá; ba đáp án đúng không trông giống nhau (hộp sọ, dấu chân, rìu). Hình câu hỏi app ẩn.

#### option q4_skull
correct: true
label.en: A fossil skull
label.vi: Hộp sọ hoá thạch
image.brief: [hình vẽ] Giấy cắt style E (SK-108), mẫu `findFive` khung tròn nền kem: một hộp sọ cổ màu nâu đá, gờ mày dày, nằm nghiêng trên nền đá. Năm lựa chọn cùng khung tròn, cùng nền đá. Không mũi tên, không chữ.
image.alt.en: A brown fossil skull lying on rock
image.alt.vi: Hộp sọ hoá thạch màu nâu nằm trên đá

#### option q4_footprints
correct: true
label.en: Footprints in old ash
label.vi: Dấu chân trong tro cổ
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung tròn: hai dấu chân trần nối nhau in trên lớp tro xám đã cứng. Khác thẻ `q2_footprint` (hai dấu chân, nền tro khác màu). Không mũi tên, không chữ.
image.alt.en: Two bare footprints set in hard grey ash
image.alt.vi: Hai dấu chân trần in trên tro xám cứng

#### option q4_hand_axe
correct: true
label.en: A stone hand axe
label.vi: Rìu tay bằng đá
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung tròn: một rìu tay đá hình giọt nước, màu xám vàng, nằm trên nền đá. Khác thẻ Chơi `arrange_hand_axe` (màu đá, góc nhìn khác). Không mũi tên, không chữ.
image.alt.en: A teardrop-shaped stone hand axe
image.alt.vi: Rìu tay đá hình giọt nước

#### option q4_dino_egg
correct: false
feedback.en: Dinosaur eggs are far older than any human. A dinosaur left this.
feedback.vi: Trứng khủng long cổ hơn mọi con người rất nhiều. Khủng long để lại nó.
label.en: A fossil dinosaur egg
label.vi: Trứng khủng long hoá thạch
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung tròn: một quả trứng khủng long hoá thạch tròn, vỏ nứt, màu nâu đá. Không mũi tên, không chữ.
image.alt.en: A round, cracked fossil egg
image.alt.vi: Quả trứng hoá thạch tròn, vỏ nứt

#### option q4_fern
correct: false
feedback.en: This is a plant that turned to stone. No person made or left it.
feedback.vi: Đây là một cây đã hoá đá. Không ai làm ra hay để lại nó.
label.en: A fossil fern leaf
label.vi: Lá dương xỉ hoá thạch
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung tròn: dấu một lá dương xỉ in trên phiến đá xám. Không mũi tên, không chữ.
image.alt.en: A fern leaf pressed into grey stone
image.alt.vi: Lá dương xỉ in trên phiến đá xám

### q5
id: 17bf6149-2b77-4872-940f-d8ff40f16fa1
format: single_choice
version: 1
dok: 3
prompt.en: Which find best shows that its maker planned its shape?
prompt.vi: Vật nào cho thấy rõ nhất người làm ra nó đã tính trước hình dạng?
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang nền kem: một bãi sỏi đá bên lòng suối cạn, nhiều hòn đá đủ hình (gợi "đá nào do người làm?"). Không người, không mũi tên, không chữ.
image.alt.en: Many stones on a dry stream bed
image.alt.vi: Nhiều hòn đá trên lòng suối cạn
hint.en: Think about which shape could not happen by chance.
hint.vi: Em nghĩ xem hình dạng nào không thể tình cờ mà có.
explanation_correct.en: Yes. Even chips on both sides take a plan. Rivers, frost and falls cannot do that.
explanation_correct.vi: Đúng rồi. Ghè đều cả hai mặt cần có tính toán. Sông, băng giá hay đá rơi không làm được.
explanation_wrong.en: The answer is the hand axe chipped evenly on both sides. Nature does not do that.
explanation_wrong.vi: Đáp án là rìu tay ghè đều cả hai mặt. Tự nhiên không làm được như vậy.
> DOK 3 "chọn bằng chứng tốt nhất": bé phân biệt dấu vết do người làm với đá vỡ tự nhiên, áp đoạn bốn ("shaped carefully on both sides"). Bốn lựa chọn giấy cắt khung tròn nền kem cùng nền sỏi. Hình câu hỏi app ẩn.
> [CẦN KIỂM] Nhà khảo cổ phân biệt công cụ với đá vỡ tự nhiên nhờ vết ghè có thứ tự, đối xứng, nhiều nhát cùng hướng. Nguồn (chưa mở): Smithsonian Human Origins, "Early Stone Age Tools"; Australian Museum, "Stone tools".

#### option q5_hand_axe
correct: true
label.en: A hand axe chipped evenly on both sides
label.vi: Rìu tay ghè đều cả hai mặt
image.brief: [hình vẽ] Giấy cắt style E (SK-108), mẫu `stoneFour` khung tròn nền sỏi: một rìu tay đá đối xứng, hai mặt đều có những vết ghè lõm cân nhau. Bốn lựa chọn cùng khung, cùng nền sỏi. Khác `q4_hand_axe` (màu đá xanh xám, nhìn từ mặt trên). Không mũi tên, không chữ.
image.alt.en: A neat, even hand axe on gravel
image.alt.vi: Rìu tay đều đặn trên nền sỏi

#### option q5_frost
correct: false
feedback.en: Frost can split a rock, but the pieces break at random.
feedback.vi: Băng giá làm vỡ được đá, nhưng các mảnh vỡ ngẫu nhiên.
label.en: A rock split by frost
label.vi: Hòn đá bị băng giá làm nứt
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung: một hòn đá nứt đôi theo đường gãy khấp khểnh, có chút sương giá trắng. Không mũi tên, không chữ.
image.alt.en: A rock cracked in two with frost on it
image.alt.vi: Hòn đá nứt đôi có sương giá

#### option q5_river
correct: false
feedback.en: A river rubs pebbles smooth and round, with no sharp edges.
feedback.vi: Dòng sông mài cuội tròn nhẵn, không có cạnh sắc.
label.en: A pebble rounded by a river
label.vi: Hòn cuội bị sông mài tròn
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung: một hòn cuội nhẵn bóng, tròn đều. Không mũi tên, không chữ.
image.alt.en: A smooth, round river pebble
image.alt.vi: Hòn cuội tròn nhẵn

#### option q5_fallen
correct: false
feedback.en: A falling rock can chip a stone once, but not neatly on both sides.
feedback.vi: Đá rơi có thể làm sứt hòn đá một lần, nhưng không đều cả hai mặt.
label.en: A stone chipped by a falling rock
label.vi: Hòn đá bị đá rơi làm sứt
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung: một hòn đá có một vết sứt lớn khấp khểnh ở một góc. Không mũi tên, không chữ.
image.alt.en: A stone with one rough chip on a corner
image.alt.vi: Hòn đá có một vết sứt thô ở góc

### q6
id: e40961da-447e-4fd4-98dd-882711bc8f0d
format: true_false
version: 1
dok: 3
misconception: only_one_kind_of_human
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: There has only ever been one kind of human: our kind.
statement.vi: Từ trước tới nay chỉ từng có một loại người: loài người chúng ta.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Cửa một hang đá vôi lớn nhìn từ bên ngoài, có cây xanh quanh miệng hang, ánh sáng ban ngày; không người, không cầu thang, không biển chữ, không đèn. Đây là cảnh "nơi người từng sống", không lộ đáp án. Commons CC0 hay CC BY (không CC BY-SA), hoặc NPS. Từ khoá tìm ảnh (EN): limestone cave entrance trees daylight
image.alt.en: The wide entrance of a limestone cave
image.alt.vi: Miệng một hang đá vôi rộng
hint.en: Think about the skulls found in Europe and on an island in Indonesia.
hint.vi: Em nghĩ tới những hộp sọ tìm thấy ở châu Âu và trên một hòn đảo ở In-đô-nê-xi-a.
explanation_correct.en: Several kinds of humans once lived, some at the same time. Only our species is left.
explanation_correct.vi: Từng có nhiều loại người, có loại sống cùng thời. Nay chỉ còn loài người chúng ta.
explanation_wrong.en: Na is not right. Fossil skulls show there were several kinds of early humans.
explanation_wrong.vi: Na chưa đúng. Hộp sọ hoá thạch cho thấy từng có nhiều loại người cổ.
feedback_true.en: Neanderthal skulls differ from ours, and Neanderthals lived at the same time as us.
feedback_true.vi: Hộp sọ người Nê-an-đéc-tan khác hộp sọ ta, và họ từng sống cùng thời với ta.
> DOK 3: bắt lỗi lời Na bằng bằng chứng đoạn hai, ba. `explanation_correct` đứng một mình (thẻ ôn), hai câu mười và năm từ. Lời Na mười từ.
> [CẦN KIỂM] Nguồn như đoạn ba. Câu không nói lai giống, không nói "tổ tiên".

## Câu hỏi mở

> DOK 3, nối hai ý: hộp sọ (đoạn hai, ba) và lớp đất (đoạn bốn, Chơi). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: 5d0d751c-681c-4083-a901-52810ff1bff1
type: open_response
version: 1
dok: 3
prompt.en: A skull and a hand axe lie in one deep layer. What can scientists learn?
prompt.vi: Một hộp sọ và một rìu tay nằm cùng ở một lớp đất sâu. Nhà khoa học biết được gì?
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 5:2 nền kem: mặt cắt đất nhiều lớp, ở lớp sâu nhất có một hộp sọ cổ và một rìu tay nằm cạnh nhau. Khác nền Chơi (bố cục ngang, có hộp sọ). Không người, không mũi tên, không chữ.
image.alt.en: A skull and a hand axe in a deep layer
image.alt.vi: Hộp sọ và rìu tay ở lớp đất sâu
hints.1.en: Think about what the shape of the skull can tell.
hints.1.vi: Em nghĩ xem hình dạng hộp sọ cho biết điều gì.
hints.2.en: Think about what a deep layer says about time.
hints.2.vi: Em nghĩ xem lớp đất sâu nói gì về thời gian.
sample.en: The skull's shape shows which kind of human lived there. The hand axe shows their skill. The deep layer shows they lived a very long time ago.
sample.vi: Hình dạng hộp sọ cho biết loại người nào từng sống ở đó. Rìu tay cho thấy tay nghề của họ. Lớp đất sâu cho thấy họ sống từ rất lâu.
> Câu hỏi hai câu, mười một và bốn từ, tổng mười lăm (đúng giới hạn). Câu mẫu hai mươi tám từ, câu dài nhất mười một từ.

#### point open_kind
text.en: Skull shape shows which kind
text.vi: Hình hộp sọ cho biết loại người
#### point open_skill
text.en: Tool shows their skill
text.vi: Công cụ cho thấy tay nghề
#### point open_old
text.en: Deep layer means very old
text.vi: Lớp sâu là rất cổ

## Từ vựng

> Bốn từ core (early human, braincase, brow ridge, stone tool) và một từ `extra` (hand axe). Cả năm in đậm một lần ở phần Đọc: `**early humans**` (đoạn một), `**braincase**`, `**brow ridge**` (đoạn hai), `**hand axes**`, `**stone tools**` (đoạn bốn). `skull` (Discoverer *Não bộ và giác quan*), `fossil` (Discoverer *Khủng long*, *Đá và đất*), `species` (Discoverer *Bảo vệ thiên nhiên*) không lặp.

### early_human
id: 4998ef21-cbdd-4965-af5a-630311d5e3e1
tier: core
term.en: early human
term.vi: người cổ
example.en: Early humans left stone tools in caves and by lakes.
example.vi: Người cổ để lại công cụ đá trong hang và bên bờ hồ.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: Three skulls of different sizes on a museum shelf
image.alt.vi: Ba hộp sọ khác cỡ trên kệ bảo tàng
> Tên VI [CẦN KIỂM thuật ngữ]: "người cổ" (gọi chung các loài người đã tuyệt chủng); sách giáo khoa Việt Nam có "người tối cổ" (chỉ *Homo erectus*), không dùng ở đây vì hẹp hơn.

### braincase
id: 8137e6dc-c8c6-4400-958f-ca5d7ef89132
tier: core
term.en: braincase
term.vi: vòm sọ
example.en: Our high, rounded braincase holds a large brain.
example.vi: Vòm sọ cao, tròn của chúng ta chứa một bộ não lớn.
image.brief: Dùng lại hình `q2_braincase`.
image.alt.en: A skull with its rounded top lit up
image.alt.vi: Hộp sọ với phần vòm tròn sáng lên

### brow_ridge
id: b378b082-06c3-4e84-8ca0-c3ac151cbd4c
tier: core
term.en: brow ridge
term.vi: gờ mày
example.en: Neanderthal skulls have a thick brow ridge above the eyes.
example.vi: Hộp sọ người Nê-an-đéc-tan có gờ mày dày phía trên mắt.
image.brief: Dùng lại hình `q2_brow_ridge`.
image.alt.en: A thick bony ridge above an old skull's eye
image.alt.vi: Gờ xương dày phía trên hốc mắt hộp sọ cổ

### stone_tool
id: d7cb7477-665c-4f33-997f-a87c866cb7ef
tier: core
term.en: stone tool
term.vi: công cụ đá
example.en: The oldest stone tools are over three million years old.
example.vi: Những công cụ đá cổ nhất đã hơn ba triệu năm tuổi.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A chipped pebble, a hand axe and a bone needle
image.alt.vi: Hòn cuội ghè, rìu tay và kim xương

### hand_axe
id: 58713242-567d-4cf1-8788-16aace8c3e66
tier: extra
term.en: hand axe
term.vi: rìu tay
example.en: A hand axe fits in the hand and has two sharp edges.
example.vi: Rìu tay vừa lòng bàn tay và có hai cạnh sắc.
image.brief: Dùng lại hình `q4_hand_axe`.
image.alt.en: A teardrop-shaped stone hand axe
image.alt.vi: Rìu tay đá hình giọt nước
> Tên VI [CẦN KIỂM thuật ngữ]: "rìu tay" (rìu cầm tay); không có cán.

## Thưởng

### laetoli_footprints
id: 2d693a1a-7d4e-470b-90e1-2995070a0dae
set: earth_history
rarity: common
name.en: Laetoli footprints
name.vi: Dấu chân Laetoli
tag.en: Footsteps turned to stone
tag.vi: Những bước chân hoá đá
fact.en: Early humans left these footprints in wet volcanic ash over three million years ago!
fact.vi: Người cổ để lại những dấu chân này trên tro núi lửa ướt từ hơn ba triệu năm trước!
image.brief: [hình vẽ] Giấy cắt style E (SK-108), thẻ vuông nền kem: hai hàng dấu chân trần nối nhau in trên mặt tro núi lửa xám đã cứng, nhìn từ trên cao, một hàng dấu to và một hàng dấu nhỏ hơn đi song song. Vẽ theo ảnh bản đúc dấu chân Laetoli, không chép ảnh. Không người, không mũi tên, không chữ. Hình thật: giấy cắt, vì ảnh Laetoli trên Commons đều CC BY-SA hoặc hình bài báo (designer 2, 05/12).
image.alt.en: Two trails of footprints in hard grey ash
image.alt.vi: Hai hàng dấu chân trên tro xám đã cứng
> [CẦN KIỂM] Dấu chân Laetoli (Tan-da-ni-a), khoảng ba triệu sáu trăm sáu mươi nghìn năm, nhiều khả năng do *Australopithecus afarensis* để lại; in trong tro núi lửa ướt rồi cứng lại. "Early humans" hiểu rộng (họ hàng gần của người), như đoạn bốn. Nguồn (chưa mở): Smithsonian Human Origins, "Laetoli Footprint Trails"; Natural History Museum (London), "Laetoli footprints". `fact` mười bốn từ, không trùng chữ đoạn một ("footprints" chỉ là một trong bốn dấu vết). Bộ thẻ `earth_history` chờ người A chốt.

## Ghi chú cho hoạ sĩ

- **Luật riêng bài này:** không hình người phục dựng có mặt, không thân người, không tay (kể cả tay in trên vách hang), không cảnh săn, không xác, không máu. Hộp sọ vẽ màu ngà hay nâu đá như mẫu bảo tàng, không đặt trong cảnh rùng rợn (không bóng tối, không mắt sáng). Hình hộp sọ vẽ theo ảnh hộp sọ phục chế của bảo tàng (Smithsonian, Natural History Museum, Australian Museum) để đúng hình dáng, không chép ảnh.
- **Ảnh thật mới:** `w3` (vách đất nhiều lớp màu Zabriskie Point, khác ảnh bài 3), `q6` (miệng hang đá vôi). Thẻ thưởng Laetoli là giấy cắt (không có ảnh hợp giấy phép).
- **Khung (theo hình thật, designer 2 05/12):** mọi ô `read_paragraph` là 3:2, không phải dọc 0,8; vật xếp ngang hàng, đọc trái sang phải. Thẻ `order_item` q3 vuông 1:1. Không CC BY-SA, không ảnh AI, không rawpixel; không người, không tay, không chữ.
- **Mẫu giấy cắt của bài (đề xuất tên trong kit chủ đề):**
  - `historyDay`: dải lịch sử Trái Đất uốn thành vòng một ngày (đoạn một).
  - `twoSkulls`: hai hộp sọ nhìn nghiêng ngang hàng, người nay bên trái (đoạn hai; luật khung 8: cùng góc, cùng cỡ).
  - `skullShelf`: ba hộp sọ khác cỡ nhìn thẳng trên kệ (đoạn ba).
  - `digLayers`: mặt cắt bốn lớp đất với hòn đá ghè (ba `think`).
  - `toolRow`: cuội ghè, rìu tay, kim xương (đoạn bốn); `toolCards`: năm thẻ Chơi (nồi đất nung, kim xương, mũi nhọn đá, rìu tay, cuội ghè).
  - `caveArt`: vách hang có hình con vật màu đỏ son (đoạn năm; thẻ `q3_cave_art`).
  - `timeStrip`: dải thời gian với chấm sáng ở bốn chỗ (bốn lựa chọn q1).
  - `skullBits`: cận gờ mày, cận vòm sọ (q2); `findFive`: năm lựa chọn q4 cùng nền đá; `stoneFour`: bốn lựa chọn q5 cùng nền sỏi; `eventCards`: bốn thẻ q3; `organFour`: bốn lựa chọn w2.
  - Nền Chơi `stack` khung 5:6 (năm lớp nền hang); hình câu w1, w2, q4, q5; hình câu hỏi mở 5:2; thẻ thưởng.
- **Không vẽ** mũi tên, chữ, số, kim đồng hồ, thước, nhãn bảo tàng, tay, người.
- **Số hình cần làm:** ảnh thật mới hai; hình giấy cắt mới khoảng bốn mươi tám (năm đoạn; ba `think`; nền Chơi và năm thẻ; hình câu và bốn lựa chọn w2; w1; bốn lựa chọn q1; bốn thẻ q2; bốn thẻ q3; hình câu và năm lựa chọn q4; hình câu và bốn lựa chọn q5; câu hỏi mở; thẻ thưởng). Không mượn hình bài khác.
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu q1 (ẩn) | 2 |
| `read_p2` | đoạn hai, hình câu q2 (ẩn) | 2 |
| `read_p3` | đoạn ba, từ `early_human` | 2 |
| `read_p4` | đoạn bốn, từ `stone_tool` | 2 |
| `read_p5` | đoạn năm, hình câu q3 (ẩn) | 2 |
| `q2_braincase` | thẻ q2 (hiện), từ `braincase` | 2 |
| `q2_brow_ridge` | thẻ q2 (hiện), từ `brow_ridge` | 2 |
| `q4_hand_axe` | lựa chọn q4 (hiện), từ `hand_axe` | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: w1, `w3`, bốn lựa chọn w2, bốn lựa chọn q1, bốn thẻ q2, bốn thẻ q3, năm lựa chọn q4, bốn lựa chọn q5, `q6`, hình câu hỏi mở. Không ảnh nào hiện hai lần; rìu tay có ba hình khác nhau (thẻ Chơi, `q4_hand_axe`, `q5_hand_axe`), designer giữ khác màu đá, góc nhìn.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` (w1 ôn `khung-long/trai-dat-rat-lau-ve-truoc`), `single_choice` (w2 ôn `nao-bo-va-giac-quan/nao-dieu-khien-co-the`), `true_false` (w3 ôn `lich-su-trai-dat-va-su-song/doc-lich-su-trong-lop-da`, bài 3 của người A). Đọc: `read_passage` (năm đoạn, `stop.after: 3`, ba `think`, không `fact`, năm từ in đậm: `**early humans**`, `**braincase**`, `**brow ridge**`, `**hand axes**`, `**stone tools**`), `word_list` (bốn core). Chơi: `arrange_board` `stack` (năm ô, không ô mốc, không nhãn tầng, có hình nền). Không thí nghiệm. Quiz: `single_choice` ×2, `fill_blank_bank` (bốn thẻ), `order_sequence` (bốn thẻ), `multi_choice` (năm lựa chọn, ba đúng), `true_false` (q6 lời Na). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `laetoli_footprints` (`common`, bộ `earth_history`, chờ A chốt).
- **Lộ trình:** khối `06-con-nguoi-xuat-hien` ở `_topic.md` nên là `thinking_tool: layer`, `play: arrange_board/stack`, `q5: single_choice`, `q6: true_false`, `tier: 2`; đề xuất ở ticket cho người A.
- **Tham chiếu:** `misconception: only_one_kind_of_human` (q6) → `_topic.md` (B đã thêm). w3 trỏ bài 3 (chưa có id): chạy `ids` theo thứ tự bài 1 → 7.
- **Bold:** `**Stone tools**` viết hoa ở đầu đoạn bốn; nhờ máy xác nhận khớp `term.en: stone tool` không phân biệt hoa thường (bài 8 *Đa dạng sự sống* có `**Arachnids**` của người A đã qua).
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 40 · 44 · 45 · 46 · 39 = 214; câu Dừng lại nghĩ hai câu tám và năm từ; câu hỏi mở mười lăm từ (hai câu); câu mẫu hai mươi tám. Câu EN dài nhất mười lăm (`explanation_correct` q3, q5 tính lại); còn lại tối đa mười bốn.
- **Giọng đọc:** VI không chữ số; nghe thử "người Nê-an-đéc-tan", "In-đô-nê-xi-a", "vòm sọ", "gờ mày", "rìu tay", "Laetoli" (đề xuất đọc "La-ê-tô-li"), "xa-van". EN nghe thử "Neanderthals", "braincase", "brow ridge", "Laetoli", "Indonesia".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** species, braincase, brow ridge, Neanderthals, Indonesia, continent, Antarctica, chipped, pebble, hand axe, needle, clay, footprints, volcanic, ash, frost, fossil, Laetoli.
