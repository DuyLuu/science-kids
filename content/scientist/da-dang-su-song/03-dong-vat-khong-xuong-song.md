---
id: 81750c70-59d3-497d-b3a4-f231e740e555
topic: da-dang-su-song
slug: dong-vat-khong-xuong-song
order: 3
stage: core
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: feedback_loop
---

## Tiêu đề
en: Animals without backbones
vi: Động vật không xương sống
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (`why-we-group-and-classify-living-things` bài 3; `oak_lessons: []`, không ghi lại lesson của bài 2 để tránh `syllabus_duplicate`).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-107, ngày 04/12/2026, người A. Mọi dòng `id:` để trống; dev chạy `ids` sau bài 2.

## Mục tiêu
en: I can describe the main groups of invertebrates.
vi: Em mô tả được các nhóm chính của động vật không xương sống.
> Tám từ EN. G1–G5: một nhóm sinh vật chung. Ví dụ: côn trùng, nhện, bọ cạp, cua, tôm, bọ cuộn, giun, ốc, sên, bạch tuộc, sứa, sao biển, ve sầu; không ví dụ nào chỉ có ở Việt Nam.
> Ranh giới (G4): Explorer *Gọi tên và nhóm động vật* bài 7 đã đếm chân (côn trùng sáu, nhện tám, cua mười, cuốn chiếu rất nhiều) và dạy `backbone`, `insect`, `spider`, `crab`, `arthropod`; bài 8 dạy `mollusc`, `octopus`, `starfish`, `jellyfish`. Không in đậm lại; đếm chân chỉ dùng ở câu q3 để áp dụng. Phần mới: phần lớn loài động vật không có xương sống, bộ xương ngoài và lột xác, phần cơ thể (ba và hai), lớp hình nhện, giáp xác, nhóm thân mềm có loài không vỏ (sên).

## Ý chính
1.en: Most kinds of animals have no backbone: they are invertebrates.
1.vi: Phần lớn các loài động vật không có xương sống: chúng là động vật không xương sống.
2.en: An exoskeleton cannot grow, so the animal moults to get bigger.
2.vi: Bộ xương ngoài không lớn lên được, nên con vật lột xác để to ra.
3.en: Scientists group invertebrates by body features, like legs, body parts and shells.
3.vi: Các nhà khoa học xếp nhóm động vật không xương sống theo đặc điểm cơ thể, như chân, phần cơ thể và vỏ.
> Từ cụ thể tới trừu tượng: một sự thật về số loài → một đặc điểm và hệ quả của nó (bộ xương ngoài, lột xác) → cách xếp nhóm chung. Câu EN mười, mười một, mười hai từ.
> Ghép ý chính với đoạn đọc (đếm tay; máy chạy `--key-points` lại): ý một ↔ đoạn một (câu đầu chung kinds, animals, backbone); ý hai ↔ đoạn ba (câu đầu chung exoskeleton, grow; đoạn hai chỉ chung exoskeleton); ý ba ↔ đoạn năm (trùng nguyên câu đầu). Đoạn hai, bốn không ghép ý chính.

## Khởi động

> Hai câu, khác dạng, DOK một: w1 `single_choice` ôn Explorer *Gọi tên và nhóm động vật* bài 7 (con vật không có xương sống); w2 `true_false` ôn bài 2 chủ đề này (cá heo là thú).

### w1
id: 9623cc9c-81d7-48d5-a8cd-aba63c3d21c3
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan
prompt.en: Which of these animals has no backbone?
prompt.vi: Con vật nào dưới đây không có xương sống?
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A rock pool with starfish, snails and sea anemones
image.alt.vi: Một vũng đá có sao biển, ốc và hải quỳ
hint.en: Picture the bones inside each animal's body.
hint.vi: Em hình dung xương bên trong cơ thể mỗi con vật.
explanation_correct.en: Yes. A butterfly is an insect, and insects have no backbone.
explanation_correct.vi: Đúng rồi. Con bướm là côn trùng, mà côn trùng không có xương sống.
explanation_wrong.en: The answer is the butterfly. Insects have no backbone.
explanation_wrong.vi: Đáp án là con bướm. Côn trùng không có xương sống.
> Bốn lựa chọn ảnh chụp ngoài trời, con vật đứng riêng, nhìn nghiêng. Hình câu hỏi là ảnh đoạn một; app ẩn.

#### option w1_butterfly
correct: true
label.en: Butterfly
label.vi: Con bướm
image.brief: [ảnh] Một con bướm đậu trên bông hoa, cánh mở (Commons CC0, CC BY); khác ảnh bướm của Explorer *Lớn lên*. Không người, không tay, không chữ. Từ khoá tìm ảnh (EN): butterfly on flower wings open
image.alt.en: A butterfly resting on a flower
image.alt.vi: Con bướm đậu trên bông hoa

#### option w1_frog
correct: false
feedback.en: A frog has a backbone. It is an amphibian.
feedback.vi: Con ếch có xương sống. Nó là lưỡng cư.
label.en: Frog
label.vi: Con ếch
image.brief: [ảnh] Một con ếch nâu ngồi trên đất ẩm hay lá rụng, nhìn nghiêng (Commons CC0, CC BY); khác các ảnh ếch của bài 2. Không người, không tay, không chữ. Từ khoá tìm ảnh (EN): brown frog sitting on leaves
image.alt.en: A brown frog sitting on fallen leaves
image.alt.vi: Con ếch nâu ngồi trên lá rụng

#### option w1_sparrow
correct: false
feedback.en: A sparrow has a backbone. It is a bird.
feedback.vi: Chim sẻ có xương sống. Nó là chim.
label.en: Sparrow
label.vi: Chim sẻ
image.brief: [ảnh] Một con chim sẻ đậu trên cành hay hàng rào gỗ, nhìn nghiêng (Commons CC0, CC BY). Không người, không chữ. Từ khoá tìm ảnh (EN): sparrow perched branch side view
image.alt.en: A sparrow perched on a twig
image.alt.vi: Chim sẻ đậu trên cành nhỏ

#### option w1_mouse
correct: false
feedback.en: A mouse has a backbone. It is a mammal.
feedback.vi: Con chuột có xương sống. Nó là thú.
label.en: Mouse
label.vi: Con chuột
image.brief: [ảnh] Một con chuột đồng hay chuột rừng ngồi trên khúc gỗ hay bãi cỏ (Commons CC0, CC BY). Không người, không tay, không bẫy, không chữ. Từ khoá tìm ảnh (EN): field mouse sitting on log
image.alt.en: A small mouse sitting on a log
image.alt.vi: Con chuột nhỏ ngồi trên khúc gỗ

### w2
id: db4dfa19-6635-47b8-a936-62e35b233cf2
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: da-dang-su-song/dong-vat-co-xuong-song
prompt.en: A dolphin is a mammal, because it breathes air and feeds its calf milk.
prompt.vi: Cá heo là thú, vì cá heo thở không khí và nuôi con bằng sữa.
image.brief: Dùng lại hình `read_p4` ở bài `da-dang-su-song/dong-vat-co-xuong-song`.
image.alt.en: A dolphin breathing at the surface through its blowhole
image.alt.vi: Cá heo nhô lên mặt nước thở qua lỗ thở
answer: true
hint.en: Remember how a dolphin breathes when it comes up to the surface.
hint.vi: Em nhớ lại cá heo thở thế nào khi ngoi lên mặt nước.
explanation_correct.en: Yes. Breathing air and feeding young milk make a dolphin a mammal.
explanation_correct.vi: Đúng rồi. Thở không khí và nuôi con bằng sữa cho biết cá heo là thú.
explanation_wrong.en: It is true. A dolphin breathes air and feeds its calf milk.
explanation_wrong.vi: Câu này đúng. Cá heo thở không khí và nuôi con bằng sữa.
feedback_false.en: A dolphin has fins, but it breathes through a blowhole like a whale.
feedback_false.vi: Cá heo có vây, nhưng nó thở qua lỗ thở như cá voi.
> Mượn ảnh đoạn bốn bài 2 (ảnh hiện; trong lượt bài này chỉ hiện một lần). Bài 2 phải có `id` trước.

## Đọc

> Năm đoạn, hai trăm hai mươi từ EN (đếm tay 04/12: ba mươi tám, bốn mươi lăm, bốn mươi sáu, bốn mươi ba, bốn mươi tám), mỗi câu tối đa mười bốn từ. Ký tự EN (bỏ `**`, `{key}`, đếm tay): khoảng 245 · 275 · 235 · 255 · 260. VI khoảng 255 · 250 · 240 · 240 · 260. Dưới mức 290 / 270 (đoạn hai EN sát, máy đếm lại).
> Mạch: phần lớn loài động vật không có xương sống → nhóm lớn nhất có chân có khớp và bộ xương ngoài: côn trùng, lớp hình nhện, giáp xác → bộ xương ngoài không lớn được nên phải lột xác → những con thân mềm không có chân có khớp: giun, thân mềm, sứa, sao biển → xếp nhóm theo chân, phần cơ thể, vỏ; nhện không phải côn trùng.
> Dừng lại nghĩ sau đoạn hai: bộ xương ngoài không giãn, cua lớn lên bằng cách nào; đoạn ba trả lời. Không chấm (D6).
> Từ in đậm: invertebrate (đoạn một), exoskeleton, arachnids, crustaceans (đoạn hai), moults (đoạn ba).
> Hình: năm ảnh thật (vũng đá, cua trên đá, xác ve sầu, ốc sên, bọ cuộn); ba `think` giấy cắt.

### read
id: c66f40e0-ba58-4e45-8316-8bbee0ea054e
type: read_passage
version: 1
stop.after: 2
stop.question.en: An exoskeleton cannot stretch. How can a crab grow bigger?
stop.question.vi: Bộ xương ngoài không giãn ra được. Làm sao con cua lớn lên được?

#### paragraph read_p1
text.en: Most kinds of animals on Earth have no backbone. An animal without a backbone is an **invertebrate**. Insects, spiders, worms, snails and jellyfish are all invertebrates. In fact, about nineteen in every twenty kinds of animals are invertebrates.
text.vi: Phần lớn các loài động vật trên Trái Đất không có xương sống. Con vật không có xương sống gọi là động vật không xương sống. Côn trùng, nhện, giun, ốc và sứa đều thuộc nhóm này. Thật ra, cứ hai mươi loài động vật thì khoảng mười chín loài không có xương sống.
image.brief: [ảnh] Một vũng nước đọng giữa đá ở bờ biển khi triều xuống, thấy sao biển, ốc, hải quỳ, có thể có cua nhỏ (Commons CC0, CC BY, hoặc NPS, NOAA phạm vi công cộng); khác ảnh vùng triều của Discoverer *Đại dương* bài 7. Không người, không tay, không chữ. Từ khoá tìm ảnh (EN): rock pool starfish snails anemones
image.alt.en: A rock pool with starfish, snails and sea anemones
image.alt.vi: Một vũng đá có sao biển, ốc và hải quỳ
> Ba mươi tám từ; câu dài nhất mười hai từ.
> [CẦN KIỂM] Động vật không xương sống chiếm khoảng chín mươi lăm tới chín mươi bảy phần trăm số loài động vật đã mô tả (côn trùng riêng đã khoảng một triệu loài; động vật có xương sống khoảng bảy mươi nghìn loài). Chữ cho trẻ nói "about nineteen in every twenty". Nguồn (chưa mở): IUCN Red List, "Summary statistics, Table 1a"; Natural History Museum (London), "What is an invertebrate?".

#### paragraph read_p2
text.en: Many invertebrates have jointed legs and a hard **exoskeleton**. This is a skeleton on the outside of the body. Insects have six legs and three body parts. **Arachnids**, like spiders and scorpions, have eight legs and two body parts. Crabs and shrimps are **crustaceans**.
text.vi: Nhiều động vật không xương sống có chân có khớp và bộ xương ngoài cứng. Đó là bộ xương nằm ở bên ngoài cơ thể. Côn trùng có sáu chân và ba phần cơ thể. Lớp hình nhện, như nhện và bọ cạp, có tám chân và hai phần cơ thể. Cua và tôm là giáp xác.
image.brief: [ảnh] Một con cua đứng trên đá ở bờ biển, nhìn chéo từ trên thấy rõ mai cứng và các chân có khớp (Commons CC0, CC BY, hoặc NOAA phạm vi công cộng). Không người, không tay, không xô chậu, không chữ. Từ khoá tìm ảnh (EN): crab on rock jointed legs shell
image.alt.en: A crab with a hard shell and jointed legs
image.alt.vi: Con cua có mai cứng và chân có khớp
> Bốn mươi lăm từ; câu dài nhất mười ba từ (câu bốn). `**Arachnids**` (viết hoa đầu câu, đuôi -s) trỏ từ `arachnid`; `**crustaceans**` trỏ từ `crustacean` (extra). Đoạn chuẩn bị bác ý sai `spiders_are_insects` (đoạn năm bác).
> [CẦN KIỂM] Ngành Chân khớp (côn trùng, lớp hình nhện, giáp xác, nhiều chân) có bộ xương ngoài bằng ki-tin, chân có khớp; là ngành có nhiều loài nhất. Nguồn (chưa mở): Natural History Museum (London), "What is an arthropod?"; Australian Museum, "Arthropods". Chữ "arthropod" đã là core Explorer, đoạn này không nhắc để giữ mức ký tự.

#### think read_think_new
label.en: It grows a new, bigger case
label.vi: Nó làm một lớp vỏ mới to hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-107), khung tròn trên nền giấy điệp: một con cua đỏ cam đứng cạnh một lớp vỏ cua rỗng nhỏ hơn, cùng hình dáng. Ba lựa chọn cùng khung, cùng một con cua, cùng nền cát. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): crab beside smaller empty shell illustration
image.alt.en: A crab beside a smaller empty shell
image.alt.vi: Con cua đứng cạnh lớp vỏ rỗng nhỏ hơn

#### think read_think_stretch
label.en: Its case stretches slowly
label.vi: Vỏ của nó giãn ra từ từ
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung: một con cua có mai phồng căng ra hai bên như quả bóng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): crab with bulging stretched shell illustration
image.alt.en: A crab with a bulging shell
image.alt.vi: Con cua có mai phồng căng

#### think read_think_same
label.en: It stays the same size
label.vi: Nó giữ nguyên cỡ
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung: hai con cua cùng cỡ đứng cạnh nhau, giống hệt nhau. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): two same size crabs illustration
image.alt.en: Two crabs of the very same size
image.alt.vi: Hai con cua cùng một cỡ
> Câu hỏi mười từ (hai câu, bốn và sáu); lựa chọn dài nhất sáu từ. Ba hình là kết quả, không chấm; đoạn ba trả lời.

#### paragraph read_p3
text.en: An exoskeleton protects the body, but it cannot grow. So the animal **moults**: it splits its old case and climbs out. Its new case is soft at first. The animal swells up, and then the new case hardens. A crab moults many times as it grows.
text.vi: Bộ xương ngoài che chở cơ thể, nhưng nó không lớn lên được. Vì vậy con vật lột xác: nó làm nứt lớp vỏ cũ rồi chui ra. Lớp vỏ mới lúc đầu còn mềm. Con vật phồng to ra, rồi lớp vỏ mới cứng lại. Con cua lột xác nhiều lần trong khi lớn lên.
image.brief: [ảnh] Một xác ve sầu rỗng còn bám trên thân cây, thấy rõ đường nứt trên lưng xác (Commons CC0, CC BY); không có con ve sầu trưởng thành bên cạnh. Không người, không tay, không chữ. Từ khoá tìm ảnh (EN): empty cicada shell on tree bark
image.alt.en: An empty cicada shell left on a tree
image.alt.vi: Xác ve sầu rỗng còn bám trên thân cây
> Bốn mươi sáu từ; câu dài nhất mười hai từ. `**moults**` trỏ từ `moult` (đuôi -s). Ảnh xác ve sầu (côn trùng) cho thấy lột xác không chỉ ở cua.
> [CẦN KIỂM] Chân khớp tiết lớp vỏ mới mềm bên dưới vỏ cũ, tách vỏ cũ, chui ra, hút nước hay không khí để phồng to rồi vỏ mới cứng lại trong vài giờ tới vài ngày. Nguồn (chưa mở): Encyclopaedia Britannica, "Molting"; NOAA Fisheries, "Blue crab molting". Không nói côn trùng trưởng thành thường không lột xác nữa (chi tiết thừa).

#### paragraph read_p4
text.en: Other invertebrates have soft bodies and no jointed legs. Worms are long and soft. Molluscs, like snails and octopuses, have a soft body, and many grow a shell. Jellyfish have soft, see-through bodies and stinging arms. Starfish have five arms and spiny skin.
text.vi: Những động vật không xương sống khác có thân mềm và không có chân có khớp. Giun dài và mềm. Thân mềm, như ốc và bạch tuộc, có cơ thể mềm, nhiều loài có vỏ. Sứa có thân mềm, trong suốt và những tua có thể chích. Sao biển có năm cánh và da gai.
image.brief: [ảnh] Một con ốc sên bò trên đất ẩm có cỏ non, thấy rõ vỏ xoắn và thân mềm (Commons CC0, CC BY). Không người, không tay, không chữ. Từ khoá tìm ảnh (EN): snail with shell on damp soil
image.alt.en: A snail with its shell on damp soil
image.alt.vi: Con ốc sên mang vỏ trên đất ẩm
> Bốn mươi ba từ; câu dài nhất mười bốn từ (câu ba). `Molluscs` là core Explorer, không in đậm. Sứa: chữ nói đặc điểm cơ thể, không kể chuyện bị chích (`_topic.md` An toàn).
> [CẦN KIỂM] Thân mềm (Mollusca) gồm ốc, sên (không vỏ ngoài), trai, mực, bạch tuộc; sứa (Thích ty bào) có tế bào gai ở tua; sao biển (Da gai) phần lớn có năm cánh. Nguồn (chưa mở): Natural History Museum (London), "Molluscs"; Smithsonian Ocean, "Invertebrates".

#### paragraph read_p5
text.en: Scientists group invertebrates by body features, like legs, body parts and shells. Count the legs and body parts of a spider: eight legs, two parts. So a spider is an arachnid, not an insect. A woodlouse has fourteen legs, so it is a crustacean that lives on land!
text.vi: Các nhà khoa học xếp nhóm động vật không xương sống theo đặc điểm cơ thể, như chân, phần cơ thể và vỏ. Đếm chân, phần cơ thể của nhện: tám chân, hai phần. Vậy nhện thuộc lớp hình nhện, không phải côn trùng. Bọ cuộn có mười bốn chân: nó là giáp xác sống trên cạn!
image.brief: [ảnh] Một con bọ cuộn (rận gỗ) màu xám bò trên vỏ cây hay lá mục, chụp cận thấy rõ các đốt và chân (Commons CC0, CC BY). Không người, không tay, không chữ. Từ khoá tìm ảnh (EN): woodlouse on bark close up
image.alt.en: A grey woodlouse walking on tree bark
image.alt.vi: Con bọ cuộn xám bò trên vỏ cây
> Bốn mươi tám từ; câu dài nhất mười bốn từ (câu bốn). Đoạn bác ý sai `spiders_are_insects`.
> [CẦN KIỂM] Bọ cuộn, rận gỗ (bộ Chân đều, Isopoda) là giáp xác sống trên cạn, có bảy đôi chân (mười bốn chân). Tên VI "bọ cuộn" (loài cuộn tròn thành viên) hay "rận gỗ"; PM chốt, nghe thử TTS. Nguồn (chưa mở): Natural History Museum (London), "Woodlice"; Encyclopaedia Britannica, "Isopod".

### new_words
id: 9360f149-9795-4c61-8a5a-36da9a2cf817
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: invertebrate, exoskeleton, moult, arachnid

## Chơi

> Vòng `arrange_board` / `cycle` (khớp `thinking_tool: feedback_loop`): "cua lớn lên", ý chính hai. Năm ô, ô một đặt sẵn (vỏ vừa khít), bé đặt bốn thẻ: vỏ chật dần → vỏ cũ nứt ra → cua chui ra → vỏ mới cứng lại → về ô đầu (vỏ mới lại vừa khít, cua lại lớn). Chế độ `check_all`. Bậc 2: `cycle` có ô mốc, không nhãn mũi tên.
> Năm thẻ giấy cắt vuông một trên một, cùng một con cua đỏ cam, cùng nền cát nhạt; chỉ khác cỡ cua và trạng thái vỏ. Có hình nền 5:6.
> Nhãn thẻ dài nhất: EN "New shell hardens" mười bảy ký tự; VI "Vỏ mới cứng lại" mười lăm ký tự (giới hạn tạm EN mười tám, VI mười bảy). Chữ thẻ dùng "shell" · "vỏ" (từ bé quen cho mai cua); đoạn đọc dùng "exoskeleton" và "case".
> G4: chủ đề *Vòng đời và sinh sản* bài 3 có vòng chuồn chuồn (thiếu trùng lột xác nhiều lần) nhưng không giải thích vì sao; bài này nói vì sao (vỏ không lớn được). Khác Chơi bài 2 (`row`) và bài 4 (`axis`). Câu q3 `order_sequence` xếp số chân, không lặp chuỗi này.

### arrange
id: f2566ec2-d69d-49eb-849a-934b1b722196
type: arrange_board
version: 1
layout: cycle
prompt.en: How does a crab grow? Put the stages around the circle.
prompt.vi: Con cua lớn lên thế nào? Em xếp các chặng quanh vòng tròn.
fixed: arrange_s1
background_image.brief: [hình vẽ] Nền giấy cắt style E (SK-107), khung 5:6, tông nhạt: đáy biển nông có cát vàng nhạt, vài hòn đá xám và một dải rong xanh ở mép; không con vật nào. Không chữ, không mũi tên. Từ khoá tìm ảnh (EN): pale shallow seabed sand rocks background illustration
background_image.alt.en: A pale sandy seabed with a few rocks
background_image.alt.vi: Đáy biển cát nhạt có vài hòn đá
messages.start.en: The crab in its snug shell is set. What happens as it grows?
messages.start.vi: Con cua trong lớp vỏ vừa khít đã đặt sẵn. Khi cua lớn lên thì sao?
messages.done.en: Yes! Grow, split, climb out, harden, and then the crab grows again.
messages.done.vi: Đúng rồi! Lớn lên, nứt vỏ, chui ra, vỏ cứng lại, rồi cua lại lớn tiếp.

#### slot arrange_s1
answer: arrange_fits

#### slot arrange_s2
answer: arrange_tight

#### slot arrange_s3
answer: arrange_split

#### slot arrange_s4
answer: arrange_out

#### slot arrange_s5
answer: arrange_harden

#### card arrange_fits
label.en: Shell fits well
label.vi: Vỏ vừa khít
image.brief: [hình vẽ] Giấy cắt style E (SK-107), thẻ vuông nền cát nhạt: một con cua đỏ cam đứng nhìn từ trên chéo, mai vừa vặn với thân. Năm thẻ cùng con cua, cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): crab with well fitting shell card illustration
image.alt.en: A crab in a shell that fits well
image.alt.vi: Con cua trong lớp vỏ vừa khít

#### card arrange_tight
label.en: Shell gets tight
label.vi: Vỏ chật dần
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng nền: cùng con cua, thân mềm màu hồng nhạt hơi phình ra ở mép mai, mai trông chật. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): crab body squeezed in tight shell card illustration
image.alt.en: A crab squeezed inside a tight shell
image.alt.vi: Con cua bị chật trong lớp vỏ
feedback.en: The body is growing inside a case that cannot stretch.
feedback.vi: Cơ thể đang lớn bên trong một lớp vỏ không giãn được.

#### card arrange_split
label.en: Old shell splits
label.vi: Vỏ cũ nứt ra
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng nền: cùng con cua, mai cũ có một đường nứt sáng ngang phía sau. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): crab shell cracking open at back card illustration
image.alt.en: A crab shell with a crack across the back
image.alt.vi: Mai cua có một vết nứt ngang phía sau
feedback.en: A shell only splits once it has become too tight.
feedback.vi: Vỏ chỉ nứt khi nó đã quá chật.

#### card arrange_out
label.en: Crab climbs out
label.vi: Cua chui ra
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng nền: con cua màu nhạt, mềm, đang lùi ra khỏi lớp vỏ cũ đã nứt, nửa thân còn ở trong. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): soft crab backing out of old shell card illustration
image.alt.en: A soft crab backing out of its old shell
image.alt.vi: Con cua mềm lùi ra khỏi lớp vỏ cũ
feedback.en: The crab can only climb out after the old shell has split.
feedback.vi: Cua chỉ chui ra được sau khi vỏ cũ đã nứt.

#### card arrange_harden
label.en: New shell hardens
label.vi: Vỏ mới cứng lại
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng nền: con cua to hơn hẳn, màu đỏ cam đậm lại, đứng cạnh lớp vỏ cũ rỗng nhỏ hơn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): bigger crab beside empty old shell card illustration
image.alt.en: A bigger crab beside its empty old shell
image.alt.vi: Con cua to hơn bên lớp vỏ cũ rỗng
feedback.en: The new shell is soft at first. When does it turn hard?
feedback.vi: Vỏ mới lúc đầu còn mềm. Khi nào nó cứng lại?
> `feedback` nói về chính thẻ hay điều phải có trước nó, không nói ô số mấy. `prompt` mười một từ (hai câu), `start` mười hai từ (hai câu), `done` mười một từ; `feedback` dài nhất mười hai từ.
> Thẻ `arrange_harden` và lựa chọn `read_think_new` cùng ý (cua cạnh vỏ cũ) nhưng là hai hình riêng, khác khung (thẻ vuông, `think` tròn).

## Quiz

> Hình tư duy: feedback_loop (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `true_false` (q1; q6 lời Na), `fill_blank_bank` (q2, câu Từ mới), `order_sequence` (q3, năm thẻ), `single_choice` bốn lựa chọn (q4, q5). Một câu misconception: q6 `spiders_are_insects`.
> Dãy format tf, fbb, os, sc, sc, tf (`_topic.md`); khác bài 2 và bài 4.
> Kiểu hình mỗi câu (kể cả hình câu hỏi bị ẩn): q1 ảnh thật; q2 ảnh thật; q3 ảnh thật; q4 ảnh thật; q5 giấy cắt; q6 ảnh thật.

### q1
id: 1769c884-b16e-4f50-8c8f-f08773e19869
format: true_false
version: 1
dok: 1
prompt.en: Most kinds of animals have a backbone.
prompt.vi: Phần lớn các loài động vật có xương sống.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A rock pool with starfish, snails and sea anemones
image.alt.vi: Một vũng đá có sao biển, ốc và hải quỳ
answer: false
hint.en: Compare how many kinds of insects there are with kinds of mammals.
hint.vi: Em so số loài côn trùng với số loài thú.
explanation_correct.en: Most kinds of animals have no backbone. They are invertebrates.
explanation_correct.vi: Phần lớn các loài động vật không có xương sống. Chúng là động vật không xương sống.
explanation_wrong.en: It is false. About nineteen in every twenty kinds of animals are invertebrates.
explanation_wrong.vi: Câu này sai. Cứ hai mươi loài động vật thì khoảng mười chín loài không có xương sống.
feedback_true.en: Insects alone have far more kinds than all the vertebrates together.
feedback_true.vi: Riêng côn trùng đã có nhiều loài hơn mọi động vật có xương sống cộng lại.
> Ảnh đoạn một (vũng đá): tả vật được nói tới, không tả bằng chứng. `explanation_correct` đứng một mình (thẻ ôn).

### q2
id: 31d27084-b71a-4375-8028-6ed3e2d9462c
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p2`.
image.alt.en: A crab with a hard shell and jointed legs
image.alt.vi: Con cua có mai cứng và chân có khớp
sentence.en: A scorpion has eight legs and two body parts. Scorpions are {1}.
sentence.vi: Bọ cạp có tám chân và hai phần cơ thể. Bọ cạp thuộc {1}.
answers: q2_arachnids
hint.en: Count the legs and body parts, then recall which group matches.
hint.vi: Em đếm chân và phần cơ thể, rồi nhớ xem nhóm nào khớp.
explanation_correct.en: Yes. Scorpions are arachnids, like spiders, with eight legs and two body parts.
explanation_correct.vi: Đúng rồi. Bọ cạp thuộc lớp hình nhện, giống nhện, có tám chân và hai phần cơ thể.
explanation_wrong.en: The word is arachnids. Animals with eight legs and two body parts are arachnids.
explanation_wrong.vi: Từ cần điền là lớp hình nhện. Con vật có tám chân và hai phần cơ thể thuộc lớp hình nhện.
> Câu Từ mới (SK-047), DOK 2: dùng từ core `arachnid` (số nhiều -s) cho một con vật mới (bọ cạp chỉ được nhắc ở đoạn hai). Câu không chứa gốc từ. Bốn thẻ là danh từ số nhiều, cùng ảnh chụp cận khung thẻ từ 4:3; ảnh thẻ đúng là nhện chân dài (không phải bọ cạp, không phải nhện thường) để thẻ đúng không lộ vì trùng con vật trong câu. Hình câu hỏi là ảnh đoạn hai; app ẩn.
> [CẦN KIỂM] Nhện chân dài (harvestman, bộ Opiliones) thuộc lớp hình nhện nhưng không phải nhện; thân một khối tròn. Nguồn (chưa mở): Australian Museum, "Harvestmen". Nếu không có ảnh tốt thì dùng ảnh một con ve rừng trên lá (cũng thuộc lớp hình nhện), không ảnh ve bám da người hay con vật.

#### bank q2_arachnids
label.en: arachnids
label.vi: lớp hình nhện
image.brief: [ảnh] Một con nhện chân dài (harvestman) đứng trên vỏ cây hay lá, thấy rõ tám chân rất dài, mảnh (Commons CC0, CC BY). Không người, không tay, không chữ. Từ khoá tìm ảnh (EN): harvestman long legs on bark
image.alt.en: A harvestman with long thin legs on bark
image.alt.vi: Nhện chân dài có chân mảnh trên vỏ cây

#### bank q2_insects
label.en: insects
label.vi: côn trùng
feedback.en: Insects have six legs and three body parts.
feedback.vi: Côn trùng có sáu chân và ba phần cơ thể.
image.brief: [ảnh] Một con bọ cánh cứng xanh ánh kim trên lá, chụp cận thấy rõ ba phần cơ thể và sáu chân (Commons CC0, CC BY); khác ảnh bọ cánh cứng ở Chơi bài 1. Không người, không chữ. Từ khoá tìm ảnh (EN): green beetle on leaf close up
image.alt.en: A shiny green beetle on a leaf
image.alt.vi: Con bọ cánh cứng xanh ánh kim trên lá

#### bank q2_crustaceans
label.en: crustaceans
label.vi: giáp xác
feedback.en: Crustaceans, like shrimps and crabs, usually have ten or more legs.
feedback.vi: Giáp xác, như tôm và cua, thường có mười chân trở lên.
image.brief: [ảnh] Một con tôm sống bơi hay đậu trên đá dưới nước (Commons CC0, CC BY, hoặc NOAA phạm vi công cộng); không tôm đã nấu, không đĩa ăn. Không người, không chữ. Từ khoá tìm ảnh (EN): live shrimp underwater rock
image.alt.en: A see-through shrimp on a rock underwater
image.alt.vi: Con tôm trong suốt trên đá dưới nước

#### bank q2_molluscs
label.en: molluscs
label.vi: thân mềm
feedback.en: Molluscs have soft bodies and no jointed legs.
feedback.vi: Thân mềm có cơ thể mềm và không có chân có khớp.
image.brief: [ảnh] Một cụm trai, vẹm bám trên đá bờ biển khi triều xuống (Commons CC0, CC BY, hoặc NOAA phạm vi công cộng). Không người, không chữ. Từ khoá tìm ảnh (EN): mussels on rocks low tide
image.alt.en: Dark mussels clinging to a rock
image.alt.vi: Những con vẹm sẫm màu bám trên đá

### q3
id: 4b8b4102-c94b-4da4-ae1e-503c6cae4432
format: order_sequence
version: 1
dok: 2
prompt.en: Put these animals in order, from fewest legs to most legs.
prompt.vi: Em xếp các con vật theo thứ tự, từ ít chân nhất tới nhiều chân nhất.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: A grey woodlouse walking on tree bark
image.alt.vi: Con bọ cuộn xám bò trên vỏ cây
answer: q3_worm, q3_ant, q3_spider, q3_crab, q3_woodlouse
hint.en: Count each animal's legs, or think of the group it belongs to.
hint.vi: Em đếm chân từng con, hay nghĩ xem nó thuộc nhóm nào.
explanation_correct.en: Yes. Earthworm none, ant six, spider eight, crab ten and woodlouse fourteen.
explanation_correct.vi: Đúng rồi. Giun đất không có chân, kiến sáu, nhện tám, cua mười, bọ cuộn mười bốn.
explanation_wrong.en: The order is earthworm, ant, spider, crab, then woodlouse.
explanation_wrong.vi: Thứ tự là giun đất, kiến, nhện, cua, rồi bọ cuộn.
> DOK 2: áp số chân của từng nhóm (đoạn hai, năm) để xếp năm con vật. Năm thẻ ảnh chụp khung vuông một trên một (khung `order_item`), con vật đứng riêng thấy rõ chân. Hình câu hỏi là ảnh đoạn năm; app ẩn. Thẻ bọ cuộn là ảnh khác ảnh đoạn năm (không dùng hình câu hỏi làm thẻ của chính câu đó).
> [CẦN KIỂM] Cua (bộ Mười chân) có mười chân kể cả hai càng. Nguồn (chưa mở): Encyclopaedia Britannica, "Decapod".

#### item q3_worm
label.en: Earthworm
label.vi: Giun đất
image.brief: [ảnh] Một con giun đất nằm trên mặt đất ẩm, thấy rõ thân dài nhiều đốt, không chân (Commons CC0, CC BY); khác ảnh thẻ thưởng giun đất của Discoverer. Không người, không tay, không chữ. Từ khoá tìm ảnh (EN): earthworm on damp soil
image.alt.en: An earthworm on damp soil
image.alt.vi: Con giun đất trên đất ẩm

#### item q3_ant
label.en: Ant
label.vi: Con kiến
image.brief: [ảnh] Một con kiến chụp cận đứng trên lá hay cành, thấy rõ sáu chân (Commons CC0, CC BY). Không người, không chữ. Từ khoá tìm ảnh (EN): ant close up on leaf six legs
image.alt.en: An ant standing on a leaf
image.alt.vi: Con kiến đứng trên lá

#### item q3_spider
label.en: Spider
label.vi: Con nhện
image.brief: [ảnh] Một con nhện nhảy chụp cận trên lá, thấy rõ tám chân (Commons CC0, CC BY); khác ảnh nhện ở câu q6. Không người, không tay, không chữ. Từ khoá tìm ảnh (EN): jumping spider close up leaf
image.alt.en: A jumping spider on a leaf
image.alt.vi: Con nhện nhảy trên lá

#### item q3_crab
label.en: Crab
label.vi: Con cua
image.brief: [ảnh] Một con cua nhỏ đứng trên cát ướt nhìn từ trên, thấy rõ mười chân kể cả hai càng (Commons CC0, CC BY); khác ảnh cua ở đoạn hai. Không người, không tay, không chữ. Từ khoá tìm ảnh (EN): small crab on wet sand top view
image.alt.en: A small crab on wet sand
image.alt.vi: Con cua nhỏ trên cát ướt

#### item q3_woodlouse
label.en: Woodlouse
label.vi: Bọ cuộn
image.brief: [ảnh] Một con bọ cuộn nâu xám bò trên lá mục, chụp cận nhìn nghiêng thấy rõ hàng chân (Commons CC0, CC BY); khác ảnh đoạn năm. Không người, không tay, không chữ. Từ khoá tìm ảnh (EN): woodlouse side view legs leaf litter
image.alt.en: A woodlouse crawling over dead leaves
image.alt.vi: Con bọ cuộn bò trên lá mục

### q4
id: 984a30fd-3771-4994-9a23-7462499c0d55
format: single_choice
version: 1
dok: 2
prompt.en: Which of these animals is a mollusc?
prompt.vi: Con vật nào dưới đây thuộc nhóm thân mềm?
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A snail with its shell on damp soil
image.alt.vi: Con ốc sên mang vỏ trên đất ẩm
hint.en: Remember the snail and the octopus, then look for their relative.
hint.vi: Em nhớ lại con ốc và con bạch tuộc, rồi tìm họ hàng của chúng.
explanation_correct.en: Yes. A slug is a mollusc. It is like a snail without a shell.
explanation_correct.vi: Đúng rồi. Con sên thuộc nhóm thân mềm. Nó giống con ốc nhưng không có vỏ.
explanation_wrong.en: The answer is the slug. It is a mollusc, like a snail with no shell.
explanation_wrong.vi: Đáp án là con sên. Nó thuộc nhóm thân mềm, như con ốc không có vỏ.
> DOK 2: áp ý "thân mềm có cơ thể mềm, nhiều loài có vỏ" (đoạn bốn) vào một con vật không có vỏ; bé phải biết "nhiều loài" không phải "mọi loài". Bốn ảnh chụp ngoài trời. Hình câu hỏi là ảnh đoạn bốn; alt nói "snail" (không phải đáp án); app ẩn.
> [CẦN KIỂM] Sên trần (slug) là thân mềm chân bụng, không có vỏ ngoài hay chỉ còn vỏ nhỏ bên trong. Nguồn (chưa mở): Royal Horticultural Society, "Slugs and snails"; Natural History Museum (London), "Slugs".

#### option q4_slug
correct: true
label.en: Slug
label.vi: Con sên
image.brief: [ảnh] Một con sên trần màu nâu hay cam bò trên lá ướt, không có vỏ (Commons CC0, CC BY). Không người, không tay, không chữ. Từ khoá tìm ảnh (EN): slug on wet leaf no shell
image.alt.en: A slug with no shell on a wet leaf
image.alt.vi: Con sên không vỏ trên lá ướt

#### option q4_centipede
correct: false
feedback.en: A centipede has a hard case and many jointed legs.
feedback.vi: Con rết có vỏ cứng và rất nhiều chân có khớp.
label.en: Centipede
label.vi: Con rết
image.brief: [ảnh] Một con rết bò trên đá hay lá khô, thấy rõ nhiều chân (Commons CC0, CC BY). Không người, không tay, không chữ. Từ khoá tìm ảnh (EN): centipede on rock many legs
image.alt.en: A centipede with many legs on a rock
image.alt.vi: Con rết nhiều chân trên hòn đá

#### option q4_jellyfish
correct: false
feedback.en: A jellyfish is soft, but it has stinging arms and belongs to its own group.
feedback.vi: Con sứa mềm, nhưng nó có tua chích và thuộc một nhóm riêng.
label.en: Jellyfish
label.vi: Con sứa
image.brief: [ảnh] Một con sứa màu cam hay trắng trôi trong nước biển (NOAA phạm vi công cộng, Commons CC0, CC BY); khác ảnh sứa của bài 1. Không thợ lặn, không chữ. Từ khoá tìm ảnh (EN): orange jellyfish in sea
image.alt.en: An orange jellyfish drifting in the sea
image.alt.vi: Con sứa màu cam trôi trong biển

#### option q4_starfish
correct: false
feedback.en: A starfish has five arms and spiny skin. It has its own group.
feedback.vi: Sao biển có năm cánh và da gai. Nó thuộc một nhóm riêng.
label.en: Starfish
label.vi: Sao biển
image.brief: [ảnh] Một con sao biển nằm trên đá ngầm hay cát dưới nước nông (Commons CC0, CC BY, hoặc NOAA phạm vi công cộng); khác ảnh vũng đá đoạn một. Không người, không tay, không chữ. Từ khoá tìm ảnh (EN): starfish on rock underwater
image.alt.en: A starfish lying on an underwater rock
image.alt.vi: Sao biển nằm trên đá dưới nước

### q5
id: cf49d482-c9a2-468f-81a9-9baf06b003e0
format: single_choice
version: 1
dok: 3
prompt.en: Just after moulting, a crab hides under a rock for days. What is the best reason?
prompt.vi: Ngay sau khi lột xác, con cua trốn dưới hòn đá nhiều ngày. Lý do đúng nhất là gì?
image.brief: Dùng lại hình `read_think_new`.
image.alt.en: A crab beside a smaller empty shell
image.alt.vi: Con cua đứng cạnh lớp vỏ rỗng nhỏ hơn
hint.en: Think about the new case right after the crab climbs out.
hint.vi: Em nghĩ tới lớp vỏ mới ngay sau khi cua chui ra.
explanation_correct.en: Yes. A soft new shell gives poor protection, so the crab hides until it hardens.
explanation_correct.vi: Đúng rồi. Vỏ mới còn mềm nên che chở kém, cua trốn tới khi vỏ cứng lại.
explanation_wrong.en: The answer is the soft shell. It takes time to harden, so the crab hides.
explanation_wrong.vi: Đáp án là vỏ còn mềm. Vỏ cần thời gian để cứng lại, nên cua trốn đi.
> DOK 3 "chọn lý do đúng nhất": suy từ đoạn ba (vỏ mới lúc đầu mềm) ra một hành vi chưa đọc. Câu hỏi hai câu, mười một và năm từ. Bốn lựa chọn giấy cắt cùng khung dọc 4:5, cùng con cua của Chơi, nền dưới hòn đá. Hình câu hỏi là hình `think` (giấy cắt); app ẩn.
> [CẦN KIỂM] Cua mới lột xác (cua lột, cua vỏ mềm) dễ bị săn, thường trốn tới khi vỏ cứng; thời gian vài giờ tới vài ngày tuỳ loài. Nguồn (chưa mở): NOAA Fisheries, "Blue crab"; Smithsonian Environmental Research Center, "Blue crab molting".

#### option q5_soft
correct: true
label.en: Its new shell is still soft
label.vi: Vỏ mới của nó còn mềm
image.brief: [hình vẽ] Giấy cắt style E (SK-107), khung dọc 4:5, nền cát nhạt: con cua màu nhạt, mềm, nép dưới một hòn đá xám. Bốn lựa chọn cùng con cua, cùng hòn đá. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): pale soft crab hiding under rock illustration
image.alt.en: A pale soft crab tucked under a rock
image.alt.vi: Con cua màu nhạt nép dưới hòn đá

#### option q5_legs
correct: false
feedback.en: A crab climbs out of its old shell with all its legs.
feedback.vi: Con cua chui ra khỏi vỏ cũ với đủ mọi chân.
label.en: It has lost its legs
label.vi: Nó bị mất chân
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng nền: con cua cạnh hòn đá, chỉ còn vài chân ngắn. Không máu, không vết thương, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): crab with few legs beside rock illustration
image.alt.en: A crab with only a few legs
image.alt.vi: Con cua chỉ còn vài chân

#### option q5_shade
correct: false
feedback.en: Shade helps on hot days, but crabs hide after every moult, rain or shine.
feedback.vi: Bóng râm giúp ích ngày nóng, nhưng cua trốn sau mỗi lần lột xác, nắng hay mưa.
label.en: It needs shade to cool down
label.vi: Nó cần bóng râm cho mát
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng nền: con cua dưới bóng hòn đá, trên cao có Mặt Trời tròn vàng chói. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): crab in rock shade under bright sun illustration
image.alt.en: A crab in the shade on a sunny day
image.alt.vi: Con cua trong bóng râm ngày nắng

#### option q5_old
correct: false
feedback.en: The old shell is empty now, and the crab does not use it again.
feedback.vi: Vỏ cũ giờ đã rỗng, và cua không dùng lại nó.
label.en: It is guarding its old shell
label.vi: Nó canh giữ vỏ cũ
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng nền: con cua đứng chắn trước lớp vỏ cũ rỗng đặt dưới hòn đá. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): crab standing by empty old shell illustration
image.alt.en: A crab standing beside its empty old shell
image.alt.vi: Con cua đứng cạnh lớp vỏ cũ rỗng
> [CẦN KIỂM] Một số loài cua ăn lại vỏ cũ để lấy khoáng chất; `feedback` nói "does not use it again" là nét chung để bác lý do "canh giữ". Người duyệt chuyên môn xem; nếu cần, đổi thành "The old shell is empty. Guarding it would not keep the crab safe." · "Vỏ cũ đã rỗng. Canh nó không giúp cua an toàn."

### q6
id: 1018383e-0e47-4682-95fe-98616285a380
format: true_false
version: 1
dok: 3
misconception: spiders_are_insects
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: A spider is an insect, because it is small and has no backbone.
statement.vi: Nhện là côn trùng, vì nhện nhỏ và không có xương sống.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Một con nhện vườn ngồi giữa mạng tơ, nền lá cây mờ (Commons CC0, CC BY); khác ảnh nhện nhảy ở câu q3. Không người, không tay, không chữ. Từ khoá tìm ảnh (EN): garden spider in web
image.alt.en: A garden spider sitting in its web
image.alt.vi: Con nhện vườn ngồi giữa mạng tơ
hint.en: Count a spider's legs and body parts, then compare them with an ant's.
hint.vi: Em đếm chân và phần cơ thể của nhện, rồi so với con kiến.
explanation_correct.en: A spider has eight legs and two body parts. It is an arachnid, not an insect.
explanation_correct.vi: Nhện có tám chân và hai phần cơ thể. Nhện thuộc lớp hình nhện, không phải côn trùng.
explanation_wrong.en: It is false. Insects have six legs, but a spider has eight.
explanation_wrong.vi: Câu này sai. Côn trùng có sáu chân, còn nhện có tám chân.
feedback_true.en: Small and no backbone fits a worm too. Count the legs instead.
feedback_true.vi: Nhỏ và không có xương sống thì con giun cũng thế. Em đếm chân thì hơn.
> DOK 3: bắt lỗi lời Na (ý sai `spiders_are_insects`): lý do của Na đúng nhưng không đủ để xếp vào côn trùng. Câu `statement` mười hai từ. `explanation_correct` đứng một mình (thẻ ôn): hai câu tám và tám từ. Ảnh nhện giữa mạng: tả con vật được nói tới.

## Câu hỏi mở

> Câu "vì sao" (DOK 3), nối ý chính hai với đoạn hai (bộ xương ngoài cứng), đoạn ba và Chơi. Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: 3f8416ba-a50f-48fe-9db2-c4fecdbb9832
type: open_response
version: 1
dok: 3
prompt.en: Why does a crab have to moult to grow bigger?
prompt.vi: Vì sao con cua phải lột xác mới to ra được?
image.brief: [hình vẽ] Giấy cắt style E (SK-107), khung ngang 5:2, nền cát nhạt: con cua đỏ cam to đứng bên trái, lớp vỏ cũ rỗng nhỏ hơn nằm bên phải, cùng một dáng. Không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): big crab and its smaller empty shell illustration
image.alt.en: A big crab and its smaller old shell
image.alt.vi: Con cua to và lớp vỏ cũ nhỏ hơn
hints.1.en: Think about what an exoskeleton is like.
hints.1.vi: Em nghĩ xem bộ xương ngoài cứng hay mềm.
hints.2.en: What happens to the new case right after a moult?
hints.2.vi: Lớp vỏ mới thế nào ngay sau khi lột xác?
sample.en: A crab's exoskeleton is hard and cannot stretch. To grow, the crab splits it and climbs out. The new case is soft, so the crab swells up before it hardens.
sample.vi: Bộ xương ngoài của cua cứng và không giãn được. Muốn lớn, cua làm nứt nó rồi chui ra. Vỏ mới còn mềm, nên cua phồng to ra trước khi vỏ cứng lại.
> Câu hỏi mười từ; câu mẫu ba mươi hai từ (giới hạn bốn mươi). Ý chấm bốn, năm, bốn từ.

#### point open_no_stretch
text.en: Hard case cannot stretch
text.vi: Vỏ cứng không giãn được

#### point open_climb_out
text.en: Crab climbs out of it
text.vi: Cua chui ra khỏi vỏ cũ

#### point open_harden
text.en: New case hardens later
text.vi: Vỏ mới cứng lại sau

## Từ vựng

> Bốn từ core (invertebrate, exoskeleton, moult, arachnid) và một từ extra (crustacean); cả năm in đậm một lần ở phần Đọc. Không lặp từ core đã học (`backbone`, `insect`, `spider`, `crab`, `arthropod`, `mollusc`, `jellyfish`, `starfish`, `vertebrate`).

### invertebrate
id: 31853222-3baa-4791-bd99-d48d58517684
tier: core
term.en: invertebrate
term.vi: động vật không xương sống
example.en: A snail is an invertebrate with a soft body.
example.vi: Con ốc là động vật không xương sống có thân mềm.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A snail with its shell on damp soil
image.alt.vi: Con ốc sên mang vỏ trên đất ẩm

### exoskeleton
id: b002a40e-a518-45af-b0e8-34f903213edd
tier: core
term.en: exoskeleton
term.vi: bộ xương ngoài
example.en: A beetle's exoskeleton is hard and shiny.
example.vi: Bộ xương ngoài của bọ cánh cứng thì cứng và bóng.
image.brief: Dùng lại hình `q2_insects`.
image.alt.en: A shiny green beetle on a leaf
image.alt.vi: Con bọ cánh cứng xanh ánh kim trên lá

### moult
id: 1207c8ca-b90a-455b-b9cc-77c361fbc617
tier: core
term.en: moult
term.vi: lột xác
example.en: A cicada moults and leaves its old case on a tree.
example.vi: Ve sầu lột xác và để lại lớp vỏ cũ trên thân cây.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: An empty cicada shell left on a tree
image.alt.vi: Xác ve sầu rỗng còn bám trên thân cây

### arachnid
id: fcde820f-9261-411e-9683-7759baa2dc85
tier: core
term.en: arachnid
term.vi: lớp hình nhện
example.en: A harvestman is an arachnid with very long legs.
example.vi: Nhện chân dài là một loài thuộc lớp hình nhện, có chân rất dài.
image.brief: Dùng lại hình `q2_arachnids`.
image.alt.en: A harvestman with long thin legs on bark
image.alt.vi: Nhện chân dài có chân mảnh trên vỏ cây

### crustacean
id: 85420cf0-b673-4325-9b93-f9412e4053eb
tier: extra
term.en: crustacean
term.vi: giáp xác
example.en: A shrimp is a crustacean that lives in water.
example.vi: Con tôm là giáp xác sống dưới nước.
image.brief: Dùng lại hình `q2_crustaceans`.
image.alt.en: A see-through shrimp on a rock underwater
image.alt.vi: Con tôm trong suốt trên đá dưới nước

## Thưởng

### coconut_crab
id: c4fc6dcf-d3c5-4f78-bbc9-a546da67f523
set: variety_of_life
rarity: common
name.en: Coconut crab
name.vi: Cua dừa
tag.en: The biggest arthropod on land
tag.vi: Loài chân khớp trên cạn lớn nhất
fact.en: A coconut crab can climb palm trees. Its legs can span about one metre.
fact.vi: Cua dừa leo được cây dừa. Sải chân của nó có thể dài khoảng một mét.
image.brief: [ảnh] Một con cua dừa trên thân cây dừa hay trên nền đất cát rừng ven biển, thấy rõ thân xanh tím hay cam và chân to (Commons CC0, CC BY, **không** CC BY-SA). Không người, không tay, không chữ. Từ khoá tìm ảnh (EN): coconut crab climbing palm trunk
image.alt.en: A coconut crab climbing a palm tree
image.alt.vi: Con cua dừa leo thân cây dừa
> [CẦN KIỂM] Cua dừa (*Birgus latro*) là loài chân khớp sống trên cạn lớn nhất, sải chân tới khoảng một mét, nặng tới khoảng bốn ki-lô-gam; leo được cây dừa; sống trên các đảo Ấn Độ Dương và Thái Bình Dương. Nguồn (chưa mở): Smithsonian Magazine, "Coconut crabs"; Encyclopaedia Britannica, "Coconut crab". `fact` không nhắc lột xác (để khỏi trùng đoạn ba, câu q5).

## Ghi chú cho hoạ sĩ

- **Ảnh thật (hai mươi ba):** bốn lựa chọn w1 (bướm, ếch nâu, chim sẻ, chuột); `read_p1` vũng đá; `read_p2` cua trên đá; `read_p3` xác ve sầu; `read_p4` ốc sên trên đất ẩm có cỏ non; `read_p5` bọ cuộn trên vỏ cây; bốn thẻ q2 (nhện chân dài, bọ cánh cứng xanh, tôm sống, vẹm trên đá); năm thẻ q3 (giun đất, kiến, nhện nhảy, cua nhỏ trên cát, bọ cuộn trên lá mục); bốn lựa chọn q4 (sên trần, rết, sứa cam, sao biển); q6 nhện vườn giữa mạng; thẻ thưởng cua dừa. Mượn: w2 ảnh cá heo `read_p4` của bài 2. Không người, không tay cầm con vật, không chữ, không tôm cua đã nấu, không vết chích.
- **Giấy cắt style E (SK-107), mười bốn hình mới:** ba `think` (cùng một con cua, khung tròn); năm thẻ Chơi `cycle` (cùng con cua đỏ cam, nền cát) và hình nền 5:6; bốn lựa chọn q5 (cùng con cua, cùng hòn đá); câu hỏi mở 5:2. Không mũi tên, không chữ, không số; q5 "mất chân" không máu, không vết thương.
- **Chuỗi cùng cảnh (luật khung 8):** năm thẻ Chơi một con cua, một nền; chỉ khác cỡ, màu (mềm thì nhạt) và trạng thái vỏ. Bốn lựa chọn q5 cùng con cua, cùng hòn đá.
- **Mẫu giấy cắt mới cho kit chủ đề:** `crab(size, {soft, cracked, backingOut})`, `emptyShell`, `seabedPale` (nền 5:6), `rockHide`.
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu w1 (ẩn), hình câu q1 (hiện) | 3 |
| `read_p2` | đoạn hai, hình câu q2 (ẩn) | 2 |
| `read_p3` | đoạn ba, từ `moult` | 2 |
| `read_p4` | đoạn bốn, hình câu q4 (ẩn), từ `invertebrate` | 3 |
| `read_p5` | đoạn năm, hình câu q3 (ẩn) | 2 |
| `read_think_new` | Dừng lại nghĩ, hình câu q5 (ẩn) | 2 |
| `q2_insects` | thẻ q2, từ `exoskeleton` | 2 |
| `q2_arachnids` | thẻ q2, từ `arachnid` | 2 |
| `q2_crustaceans` | thẻ q2, từ `crustacean` | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: bốn lựa chọn w1, cá heo (w2, mượn bài 2), `read_p1` (q1), bốn thẻ q2, năm thẻ q3, bốn lựa chọn q4, bốn lựa chọn q5, nhện vườn q6. Không ảnh nào hiện hai lần; không ảnh nào vừa là lựa chọn vừa là thẻ. Ba ảnh nhện khác nhau (nhện chân dài q2, nhện nhảy q3, nhện vườn q6); hai ảnh cua khác nhau (cua trên đá đoạn hai chỉ là hình ẩn, cua trên cát q3).
- **Kiểu hình mỗi câu** (kể cả hình câu hỏi ẩn): w1, q2, q3, q4 ảnh (hình câu hỏi `read_p1`, `read_p2`, `read_p5`, `read_p4` ảnh); q5 giấy cắt (hình câu hỏi `read_think_new` giấy cắt).
- **Khó tìm, đúng khoa học (luật khung 10):** nhện chân dài không nhầm nhện thường (thân một khối tròn); bọ cuộn đúng giáp xác Chân đều, không nhầm cuốn chiếu (cuốn chiếu nhiều chân hơn hẳn); xác ve sầu là xác lột rỗng có đường nứt lưng, không phải ve sầu chết; sên trần không nhầm ốc có vỏ nhỏ; cua q3 thấy đủ mười chân. Tôm: tôm sống trong nước, không tôm luộc.

## Ghi chú cho dev

- **Block và format:** Khởi động `single_choice` (w1, ôn `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`), `true_false` (w2, ôn `da-dang-su-song/dong-vat-co-xuong-song`, mượn `read_p4` bài đó; bài 2 phải có `id` trước). Đọc: `read_passage` (năm đoạn, `stop.after: 2`, ba `think`, không `fact`, năm từ in đậm), `word_list` (bốn từ core). Chơi: `arrange_board` `cycle` (năm ô, `fixed: arrange_s1`, bốn thẻ bé đặt, có `background_image` 5:6). Không Thí nghiệm. Quiz: `true_false` ×2 (q6 lời Na), `fill_blank_bank` (bốn thẻ), `order_sequence` (năm thẻ), `single_choice` ×2. DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `coconut_crab` (common, bộ `variety_of_life`).
- **Tham chiếu:** `misconception: spiders_are_insects` (q6) → `_topic.md`. Mượn hình: w2 → `da-dang-su-song/dong-vat-co-xuong-song` `read_p4`.
- **Bold khác dạng từ:** `**Arachnids**` (viết hoa đầu câu, đuôi -s), `**crustaceans**` (đuôi -s, từ extra), `**moults**` (đuôi -s).
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 38 · 45 · 46 · 43 · 48 = 220; câu Dừng lại nghĩ mười; câu hỏi mở 10; câu mẫu 32; ý dài nhất 5. Câu EN dài nhất mười bốn từ (đoạn bốn câu ba, đoạn năm câu bốn, `feedback` q5_shade, `prompt` q5 câu một mười một). Mục tiêu tám từ. Đoạn hai sát mức ký tự EN (khoảng 275): nhờ máy đếm.
- **Giọng đọc:** VI không chữ số; nghe thử "lớp hình nhện", "giáp xác", "bọ cuộn", "nhện chân dài", "lột xác", "vẹm", "cua dừa". EN nghe thử "invertebrate", "exoskeleton", "arachnid", "crustacean", "woodlouse", "harvestman".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** invertebrate, exoskeleton, arachnid, crustacean, moult, jointed, scorpion, woodlouse, harvestman, mollusc, centipede, slug, cicada, mussel.
