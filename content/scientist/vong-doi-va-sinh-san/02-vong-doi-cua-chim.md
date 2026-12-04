---
id: 835bde0e-f186-4f11-9b15-ce2b7bcb6274
topic: vong-doi-va-sinh-san
slug: vong-doi-cua-chim
order: 2
stage: core
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: spectrum
---

## Tiêu đề
en: Bird life cycles
vi: Vòng đời của chim
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (`reproduction-and-life-cycles-animals` bài 2).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-106, ngày 04/12/2026, người A. Mọi dòng `id:` để trống; dev chạy `ids` sau bài 1 (w2 ôn bài 1).

## Mục tiêu
en: I can describe a bird's life cycle and compare it with a mammal's.
vi: Em mô tả được vòng đời của chim và so sánh với vòng đời của thú.
> Mười hai từ EN. G1–G5: nhóm sinh vật chung. Ví dụ chim ruồi, đà điểu, gà, vịt, chim sẻ, cú, chim cánh cụt, gà tây bụi Úc, chim ki-wi; gà, vịt là ví dụ quen với trẻ Việt Nam, đứng cạnh ví dụ nơi khác.
> Phù hợp tuổi (ticket SK-106): chỉ nói "trứng được thụ tinh", không nói cách thụ tinh, không nhắc chim trống trong chuyện thụ tinh. Không ảnh trứng soi phôi, trứng vỡ.
> Ranh giới: Explorer *Lớn lên* bài 3 (`egg`, `hatch`, gà con nở từ trứng), Discoverer *Khủng long* bài 4 (`nest`, `hatch`). Không in đậm lại. Phần mới: trứng được thụ tinh và không được thụ tinh, ấp trứng, noãn hoàng, chim non yếu ớt hay tự đi ngay, chim mới tập bay, so với thú. Chuyện con non của thú ra đời đã đứng được để bài 4.

## Ý chính
1.en: A bird's life starts inside a fertilised egg.
1.vi: Cuộc đời một con chim bắt đầu trong một quả trứng đã được thụ tinh.
2.en: Parents keep the egg warm until the chick hatches.
2.vi: Chim bố mẹ giữ ấm cho trứng tới khi chim non nở.
3.en: A mammal baby grows inside its mother, but a chick grows inside an egg.
3.vi: Con non của thú lớn lên trong bụng mẹ, còn chim non lớn lên trong quả trứng.
> Từ cụ thể tới trừu tượng: quả trứng → việc bố mẹ ấp → so sánh hai nhóm. Câu EN tám, chín, mười bốn từ.
> Ghép ý chính với đoạn đọc (máy so câu đầu mỗi đoạn; đếm tay): ý một ↔ đoạn hai (trùng nguyên câu); ý hai ↔ đoạn ba (trùng nguyên câu); ý ba ↔ đoạn năm (trùng nguyên câu). Ý một chung với câu đầu đoạn năm hai từ (inside, egg), ít hơn đoạn hai; ý ba chung với câu đầu đoạn hai hai từ, ít hơn đoạn năm. Đoạn một, bốn không ghép ý chính.

## Khởi động

> Hai câu, khác dạng: w1 `true_false` ôn Explorer *Lớn lên* bài 3 (gà con nhỏ xíu nở từ trứng; nền cho đoạn hai, ba), w2 `single_choice` ôn bài 1 (con non của thú lớn trong bụng mẹ; nền cho đoạn năm). DOK một.

### w1
id: 4280a72e-aef8-4bdc-a59d-4edc69c86a3f
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: lon-len/con-vat-de-trung
prompt.en: A tiny chick, not a big hen, hatches out of a hen's egg.
prompt.vi: Từ quả trứng gà nở ra một chú gà con nhỏ xíu, không phải con gà mái to.
image.brief: [hình vẽ] Giấy cắt style E (SK-106): gà mái nâu mào đỏ ngồi ấp trong ổ rơm trước vách chuồng gỗ, không thấy trứng, không thấy gà con. Không người, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): hen sitting straw nest illustration
image.alt.en: A hen sitting in a straw nest
image.alt.vi: Gà mái nằm trong ổ rơm
answer: true
hint.en: Think about what you see when an egg first cracks open.
hint.vi: Em nghĩ xem khi quả trứng vừa nứt, em thấy gì.
explanation_correct.en: Yes. A small, damp chick hatches, then grows into a hen or rooster.
explanation_correct.vi: Đúng rồi. Một chú gà con nhỏ, lông còn ẩm nở ra, rồi lớn thành gà mái hay gà trống.
explanation_wrong.en: It is true. Chicks are tiny when they hatch. They grow up later.
explanation_wrong.vi: Câu này đúng. Gà con lúc mới nở rất nhỏ. Về sau chúng mới lớn lên.
feedback_false.en: A whole hen could never fit inside one egg.
feedback_false.vi: Cả một con gà mái không thể nằm vừa trong một quả trứng.
> Hình gà mái nằm ấp, không thấy trứng hay gà con: tả tình huống, không tả bằng chứng. Designer 04/12: không có ảnh CC0/CC BY dùng được nên vẽ giấy cắt.

### w2
id: 67227064-a475-45cf-8dcd-600e7353095d
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: vong-doi-va-sinh-san/vong-doi-dong-vat-co-vu
prompt.en: Where does a mammal baby grow before it is born?
prompt.vi: Trước khi ra đời, con non của thú lớn lên ở đâu?
image.brief: Dùng lại hình `read_p5`.
image.alt.en: A cat family and a bird family side by side
image.alt.vi: Gia đình mèo và gia đình chim cạnh nhau
hint.en: Remember the elephant calf in the last lesson.
hint.vi: Em nhớ lại voi con ở bài trước.
explanation_correct.en: Yes. It grows inside its mother, where it is warm and safe.
explanation_correct.vi: Đúng rồi. Con non lớn lên trong bụng mẹ, nơi ấm và an toàn.
explanation_wrong.en: The answer is inside its mother. It grows there until it is born.
explanation_wrong.vi: Đáp án là trong bụng mẹ. Con non lớn ở đó tới khi ra đời.
> Bốn lựa chọn giấy cắt cùng khung dọc 4:5, cùng nền kem. Hình câu hỏi là hình đoạn năm; app ẩn.

#### option w2_inside
correct: true
label.en: Inside its mother
label.vi: Trong bụng mẹ
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung dọc 4:5, nền kem: dáng mèo mẹ nhìn nghiêng, bụng tròn, bên trong là bóng mèo con cuộn tròn màu kem mờ, không chi tiết cơ thể. Bốn lựa chọn cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mother cat with kitten shape inside illustration
image.alt.en: A mother cat with a faint kitten shape inside
image.alt.vi: Mèo mẹ với bóng mèo con mờ bên trong

#### option w2_egg
correct: false
feedback.en: Most mammal babies do not grow in eggs. Bird babies do.
feedback.vi: Phần lớn con non của thú không lớn trong trứng. Chim non mới lớn trong trứng.
label.en: Inside an egg in a nest
label.vi: Trong quả trứng ở tổ
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: một quả trứng trắng trong cái tổ cỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): one egg in grass nest illustration
image.alt.en: One white egg in a grass nest
image.alt.vi: Một quả trứng trắng trong tổ cỏ

#### option w2_burrow
correct: false
feedback.en: Some mammals give birth in a burrow, but the baby grows somewhere else first.
feedback.vi: Có loài thú đẻ con trong hang, nhưng trước đó con non lớn ở chỗ khác.
label.en: In a burrow under the ground
label.vi: Trong hang dưới đất
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: mặt cắt đất nâu, một cái hang tròn trống dưới gốc cỏ. Không con vật, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): empty burrow underground illustration
image.alt.en: An empty burrow under the ground
image.alt.vi: Một cái hang trống dưới mặt đất

#### option w2_pond
correct: false
feedback.en: Frog eggs grow in ponds. A mammal baby needs its mother's body.
feedback.vi: Trứng ếch lớn trong ao. Con non của thú cần cơ thể mẹ.
label.en: In the water of a pond
label.vi: Trong nước ao
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: một góc ao xanh có lá sen, không có con vật, không có trứng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): pond with lily pads illustration
image.alt.en: A small pond with round leaves
image.alt.vi: Một góc ao có lá tròn

## Đọc

> Năm đoạn, một trăm chín mươi hai từ EN (đếm tay 04/12: ba mươi tám, ba mươi hai, bốn mươi, bốn mươi hai, bốn mươi), mỗi câu tối đa mười bốn từ. Ký tự EN (bỏ `**`, `{key}`, đếm tay): khoảng 215 · 170 · 225 · 245 · 220. VI khoảng 230 · 190 · 245 · 260 · 240. Dưới mức 290 / 270; đoạn bốn VI sát mức, máy đếm lại.
> Mạch: chim cũng sinh sản, loài nào cũng đẻ trứng → chỉ trứng được thụ tinh mới có chim non; trứng gà ăn thường không được thụ tinh → bố mẹ ấp, thiếu hơi ấm chim non không lớn; chim non ăn noãn hoàng → chim non yếu ớt hay tự đi ngay; chim mới tập bay → so với thú: trong bụng mẹ hay trong trứng; sữa hay mồi; cả hai đều chăm con.
> Dừng lại nghĩ sau đoạn hai: trứng đã thụ tinh nằm trong tổ lạnh nhiều ngày thì sao; đoạn ba trả lời. Không chấm (D6).
> Từ in đậm: fertilised (đoạn hai), incubating, yolk (đoạn ba), fledglings (đoạn bốn).
> Hình: bốn ảnh thật (tổ chim ruồi có hai trứng, trứng gà trong ổ rơm, chim ngồi ấp, chim sẻ non trụi lông) và một hình giấy cắt (so gia đình mèo và gia đình chim, đoạn năm).

### read
id: ecf6b2a2-9f6a-4522-9406-93a063770fb9
type: read_passage
version: 1
stop.after: 2
stop.question.en: A fertilised egg lies in a cold, empty nest for days. What happens?
stop.question.vi: Một quả trứng đã được thụ tinh nằm trong tổ lạnh, không có ai, nhiều ngày liền. Điều gì xảy ra?

#### paragraph read_p1
text.en: You know that chicks hatch from eggs. Like mammals, birds reproduce, but their babies start life in a very different place. Every bird, from a tiny hummingbird to an ostrich, lays eggs. Let's see what happens inside.
text.vi: Em đã biết gà con nở ra từ trứng. Giống loài thú, chim cũng sinh sản, nhưng chim non bắt đầu cuộc đời ở một nơi rất khác. Loài chim nào cũng đẻ trứng, từ chim ruồi bé xíu tới đà điểu. Mình cùng xem bên trong quả trứng có gì nhé.
image.brief: [ảnh] Một tổ chim ruồi nhỏ bằng mạng nhện và rêu trên cành cây, bên trong có hai quả trứng trắng nhỏ, chụp cận (Commons CC0, CC BY; USFWS phạm vi công cộng). Không chim, không tay, không thước, không chữ. Từ khoá tìm ảnh (EN): hummingbird nest two eggs
image.alt.en: A tiny hummingbird nest with two white eggs
image.alt.vi: Tổ chim ruồi nhỏ xíu có hai quả trứng trắng
> [CẦN KIỂM] Mọi loài chim đều đẻ trứng; trứng chim ruồi dài khoảng một xăng-ti-mét, trứng đà điểu khoảng mười lăm xăng-ti-mét. Nguồn (chưa mở): Cornell Lab of Ornithology, "All About Birds: Nesting"; Encyclopaedia Britannica, "Egg (biology)".

#### paragraph read_p2
text.en: A bird's life starts inside a **fertilised**{fertilise} egg. A hen often lays eggs that are not fertilised. No chick ever grows inside those. Most eggs that people eat are like this.
text.vi: Cuộc đời một con chim bắt đầu trong một quả trứng đã được thụ tinh. Gà mái thường đẻ cả những quả trứng không được thụ tinh. Không chim non nào lớn lên trong những quả trứng đó. Phần lớn trứng người ta ăn là như vậy.
image.brief: [ảnh] Năm sáu quả trứng gà nâu nguyên vỏ trong một ổ rơm, không có gà mái, không có gà con (Commons CC0, CC BY). Không trứng vỡ, không tay, không giỏ có nhãn, không chữ, không con dấu in trên vỏ. Từ khoá tìm ảnh (EN): brown hen eggs in straw nest
image.alt.en: Brown eggs lying in a straw nest
image.alt.vi: Những quả trứng nâu nằm trong ổ rơm
> Ba mươi hai từ. Phù hợp tuổi: không nói cách thụ tinh, không nhắc gà trống.
> [CẦN KIỂM] Gà mái đẻ trứng khi không có gà trống; trứng không được thụ tinh không có phôi; phần lớn trứng gà bán làm thực phẩm không được thụ tinh. Nguồn (chưa mở): University of Illinois Extension, "Incubation and embryology"; Penn State Extension, "Incubating eggs".

#### think read_think_hatch
label.en: A chick grows and hatches
label.vi: Chim non lớn lên và nở
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung tròn trên nền giấy điệp: cái tổ cỏ, quả trứng trắng nứt một đường, đầu một chim non lông vàng nhạt thò ra. Hai lựa chọn cùng khung, cùng tổ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): chick hatching from egg in nest illustration
image.alt.en: A chick breaking out of its egg
image.alt.vi: Chim non đang chui ra khỏi quả trứng

#### think read_think_nothing
label.en: Nothing grows inside
label.vi: Không có gì lớn lên
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung, cùng tổ: quả trứng trắng nguyên vẹn, phủ một quầng xanh lơ lạnh, vài bông tuyết giấy nhỏ quanh tổ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): cold egg in nest illustration
image.alt.en: A cold egg sitting in the nest
image.alt.vi: Quả trứng lạnh nằm trong tổ
> Câu hỏi mười hai từ; hai lựa chọn, dài nhất năm từ. Hai hình là kết quả, không chấm; đoạn ba trả lời.
> [CẦN KIỂM] Trứng đã thụ tinh để nguội thì phôi không phát triển (nhiều loài chim chờ đẻ đủ ổ mới ấp, nên trứng chưa ấp vẫn chờ được vài ngày). Câu trả lời "không có gì lớn lên" đúng với "trong tổ lạnh nhiều ngày". Nguồn như đoạn hai.

#### paragraph read_p3
text.en: Parents keep the egg warm until the chick hatches. This is called **incubating**{incubate}. Without warmth, the chick inside cannot grow. It feeds on the **yolk**, a food store packed in the egg. A hen's chicks hatch after about three weeks.
text.vi: Chim bố mẹ giữ ấm cho trứng tới khi chim non nở. Việc này gọi là ấp trứng. Thiếu hơi ấm, chim non bên trong không lớn được. Chim non ăn noãn hoàng, kho thức ăn có sẵn trong trứng. Gà con nở sau khoảng ba tuần.
image.brief: [ảnh] Một con chim hoang (vịt trời, thiên nga, chim cun cút hay chim nước) ngồi ấp trên tổ ven bờ nước hay trong bụi cỏ, thấy một phần trứng dưới bụng chim (Commons CC0, CC BY; USFWS phạm vi công cộng); khác ảnh gà mái câu w1. Không người, không chữ. Từ khoá tìm ảnh (EN): bird incubating eggs on nest
image.alt.en: A bird sitting on its eggs in a nest
image.alt.vi: Con chim ngồi ấp trứng trong tổ
> Bốn mươi từ. "Noãn hoàng" là lòng đỏ ([CẦN KIỂM] thuật ngữ VI; có thể nói "lòng đỏ" cho trẻ, PM chốt).
> [CẦN KIỂM] Trứng gà nở sau khoảng hai mươi mốt ngày ấp; noãn hoàng nuôi phôi, phần còn lại được hút vào bụng gà con ngay trước khi nở. Nguồn (chưa mở): University of Illinois Extension, "Embryology: day by day"; Encyclopaedia Britannica, "Yolk".

#### paragraph read_p4
text.en: Some chicks hatch bare and blind. Their parents feed them in the nest for weeks. Then they leave the nest as **fledglings**, still learning to fly. Other chicks, like ducklings, hatch covered in fluffy down. Within hours, they walk, swim and find food.
text.vi: Có chim non nở ra trụi lông và nhắm mắt. Bố mẹ mớm mồi cho chúng trong tổ suốt nhiều tuần. Rồi chúng rời tổ khi đang tập bay. Có chim non khác, như vịt con, nở ra đã phủ lông tơ. Chỉ vài giờ sau, chúng đi, bơi và tự kiếm ăn.
image.brief: [ảnh] Ba bốn chim sẻ non hay chim hét non mới nở trong tổ, da hồng trụi lông, mắt nhắm, mỏ vàng há ra, chụp từ trên xuống (Commons CC0, CC BY). Không bố mẹ trong khung, không tay, không chữ. Từ khoá tìm ảnh (EN): bare nestlings open beaks nest
image.alt.en: Bare, blind chicks with open beaks in a nest
image.alt.vi: Chim non trụi lông, nhắm mắt, há mỏ trong tổ
> Bốn mươi hai từ; câu dài nhất mười từ. Câu VI ba rút gọn "rời tổ khi đang tập bay" (chữ "chim mới tập bay" ở Từ vựng) cho đoạn VI dưới mức ký tự.
> [CẦN KIỂM] Chim sẻ, chim hét nở ra trụi lông, nhắm mắt, ở tổ khoảng hai tuần; vịt con nở ra phủ lông tơ, rời tổ theo mẹ trong vòng một ngày và tự kiếm ăn. Nguồn (chưa mở): Cornell Lab of Ornithology, "Altricial and precocial young"; RSPB, "Fledglings".

#### paragraph read_p5
text.en: A mammal baby grows inside its mother, but a chick grows inside an egg. A mother mammal feeds her baby milk. Bird parents bring food instead, or chicks find it. Both kinds of parents keep their young warm and safe.
text.vi: Con non của thú lớn lên trong bụng mẹ, còn chim non lớn lên trong quả trứng. Thú mẹ nuôi con bằng sữa. Chim bố mẹ thì mang mồi về, hoặc chim non tự tìm. Cả bố mẹ thú lẫn bố mẹ chim đều giữ cho con ấm và an toàn.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung ngang 3:2, hai nửa cạnh nhau cùng nền kem: nửa trái mèo mẹ nằm với ba mèo con; nửa phải một con chim mẹ đứng trên tổ, mỏ ngậm con sâu nhỏ, ba chim non há mỏ. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): cat family and bird family side by side illustration
image.alt.en: A cat family and a bird family side by side
image.alt.vi: Gia đình mèo và gia đình chim cạnh nhau
> Bốn mươi từ; câu dài nhất mười bốn từ (câu một). Không nói ngoại lệ "sữa diều" của bồ câu.
> [CẦN KIỂM] Bồ câu, chim hồng hạc, chim cánh cụt hoàng đế nuôi con bằng chất tiết giống sữa ("sữa diều"); câu "Bird parents bring food instead" đúng với phần lớn loài chim. Nguồn (chưa mở): Encyclopaedia Britannica, "Crop milk".

### new_words
id: 20d2028a-78b2-49a7-a881-79b6ce8c12be
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: fertilise, incubate, yolk, fledgling

## Chơi

> Trục `arrange_board` / `axis` (khớp `thinking_tool: spectrum`): chim non mới nở cần bố mẹ giúp nhiều hay ít, đoạn bốn. Năm ô, ô một đặt sẵn (chim sẻ non trụi lông, nhắm mắt, ở đầu "cần giúp nhiều"), bé đặt bốn thẻ: cú non lông tơ nằm trong tổ → chim cánh cụt non đi lại nhưng vẫn được mớm → gà con tự đi, tự mổ thức ăn → gà tây bụi Úc non bay được trong khoảng một ngày, không có bố mẹ. Chế độ `check_all`. Bậc 1: `axis` có ô mốc, không số đo.
> Năm thẻ giấy cắt vuông một trên một (designer 04/12: không có ảnh gà tây bụi Úc non hợp giấy phép, một câu chỉ một kiểu hình nên vẽ cả năm), chim non một mình hay trong tổ, không bố mẹ trong khung. Nhãn thẻ nói điều chim non làm được, để bé xếp bằng lý lẽ, không bằng cỡ chim.
> Khác Chơi bài 1 (`row`) và bài 3 (`cycle`).
> [CẦN KIỂM] Cú non nở ra phủ lông tơ trắng, mắt mở sau khoảng một tuần, ở tổ nhiều tuần; chim cánh cụt hoàng đế non đi lại, tụ thành nhóm, vẫn được bố mẹ mớm tới khoảng năm tháng; gà con tự mổ thức ăn từ ngày đầu, gà mẹ giữ ấm, che chở; gà tây bụi Úc non tự đào ra khỏi ụ đất, bay được trong vài giờ, không bao giờ gặp bố mẹ. Nguồn (chưa mở): Cornell Lab of Ornithology, "Altricial and precocial young"; Australian Museum, "Australian brush-turkey"; British Antarctic Survey, "Emperor penguin". Tên VI "gà tây bụi Úc": PM chốt.

### arrange
id: 43572715-65f1-4495-af94-3fc7226cf9f4
type: arrange_board
version: 1
layout: axis
prompt.en: How much help does each chick need after hatching? Put them on the line.
prompt.vi: Mỗi chim non cần bố mẹ giúp nhiều hay ít sau khi nở? Em xếp chúng lên trục.
fixed: arrange_s1
axis.low.en: Needs more help
axis.low.vi: Cần giúp nhiều
axis.high.en: Needs less help
axis.high.vi: Cần giúp ít
messages.start.en: The bare, blind sparrow chick is set. Which chick needs a bit less help?
messages.start.vi: Chim sẻ non trụi lông, nhắm mắt đã đặt sẵn. Chim non nào cần giúp ít hơn một chút?
messages.done.en: Yes! From bare nestlings to chicks that can fly alone in a day.
messages.done.vi: Đúng rồi! Từ chim non trụi lông tới chim non tự bay được chỉ sau một ngày.

#### slot arrange_s1
answer: arrange_sparrow

#### slot arrange_s2
answer: arrange_owl

#### slot arrange_s3
answer: arrange_penguin

#### slot arrange_s4
answer: arrange_hen_chick

#### slot arrange_s5
answer: arrange_brush_turkey

#### card arrange_sparrow
label.en: Sparrow chick: bare, eyes shut
label.vi: Chim sẻ non: trụi lông, nhắm mắt
image.brief: [hình vẽ] Giấy cắt style E (SK-106), thẻ vuông: ba chim sẻ non trụi lông, da hồng, mắt nhắm, há mỏ vàng trong tổ trên cành. Năm thẻ cùng kiểu giấy cắt. Không bố mẹ, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): bare sparrow chicks open beaks nest illustration
image.alt.en: Three bare sparrow chicks with open beaks
image.alt.vi: Ba chim sẻ non trụi lông đang há mỏ

#### card arrange_owl
label.en: Owl chick: fluffy, stays in the nest
label.vi: Cú non: lông tơ, nằm trong tổ
image.brief: [hình vẽ] Giấy cắt style E (SK-106), thẻ vuông, cùng kiểu: hai cú non phủ lông tơ ở miệng hốc cây, không có cú bố mẹ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): fluffy owl chicks tree hole illustration
image.alt.en: Two fluffy owl chicks in a tree hole
image.alt.vi: Hai cú non lông tơ ở miệng hốc cây
feedback.en: This chick has warm fluff, but it waits in the nest for food.
feedback.vi: Chim non này có lông tơ ấm, nhưng vẫn nằm chờ mồi trong tổ.

#### card arrange_penguin
label.en: Penguin chick: walks, but parents feed it
label.vi: Chim cánh cụt non: đi được, nhưng vẫn được mớm
image.brief: [hình vẽ] Giấy cắt style E (SK-106), thẻ vuông, cùng kiểu: một chim cánh cụt hoàng đế non lông tơ xám, đầu đen, mặt trắng, đứng trên băng. Không người, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): emperor penguin chick ice illustration
image.alt.en: A grey, fluffy penguin chick standing on ice
image.alt.vi: Chim cánh cụt non lông tơ xám đứng trên băng
feedback.en: It can walk about, but can it catch its own fish yet?
feedback.vi: Nó đi lại được, nhưng đã tự bắt được cá chưa?

#### card arrange_hen_chick
label.en: Hen's chick: walks and pecks its own food
label.vi: Gà con: tự đi, tự mổ thức ăn
image.brief: [hình vẽ] Giấy cắt style E (SK-106), thẻ vuông, cùng kiểu: một gà con lông vàng cúi mổ thóc trên sân đất. Không người, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): chick pecking grain illustration
image.alt.en: A yellow chick pecking at the ground
image.alt.vi: Gà con lông vàng đang mổ dưới đất
feedback.en: This chick finds its own food, but its mother still keeps it warm.
feedback.vi: Gà con tự tìm thức ăn, nhưng gà mẹ vẫn ủ ấm cho nó.

#### card arrange_brush_turkey
label.en: Brush-turkey chick: flies within a day, alone
label.vi: Gà tây bụi Úc non: tự bay sau một ngày
image.brief: [hình vẽ] Giấy cắt style E (SK-106), thẻ vuông, cùng kiểu: một gà tây bụi Úc non lông nâu, chân dài, đứng trên lá khô. Không người, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): brush-turkey chick dry leaves illustration
image.alt.en: A small brown chick on dry forest leaves
image.alt.vi: Một chim non lông nâu trên lá khô trong rừng
feedback.en: This chick never meets its parents. How much help can it get?
feedback.vi: Chim non này không bao giờ gặp bố mẹ. Nó được giúp nhiều hay ít?
> `feedback` nói điều chim non làm được, không nói ô số mấy. `prompt` mười ba từ (hai câu), `start` mười ba từ, `done` mười hai từ; `feedback` dài nhất mười ba từ.

## Quiz

> Hình tư duy: spectrum (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Năm format: `single_choice` bốn lựa chọn (q1, q5), `multi_choice` (q2, hai đáp án đúng trong năm), `true_false` (q3; q6 lời Na), `fill_blank_bank` (q4, câu Từ mới). Một câu misconception: q6 `every_egg_hatches`.
> Dãy format sc, mc, tf, fbb, sc, tf (`_topic.md`); khác bài 1 và bài 3.
> Kiểu hình: q1, q2, q4, q5 giấy cắt; q3, q6 ảnh thật.

### q1
id: 1f9aaebb-840b-4207-8f86-e1d7fae97c54
format: single_choice
version: 1
dok: 1
prompt.en: What does a growing chick feed on inside its egg?
prompt.vi: Chim non đang lớn trong trứng ăn gì?
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A bird sitting on its eggs in a nest
image.alt.vi: Con chim ngồi ấp trứng trong tổ
hint.en: Think about the food store packed in the egg.
hint.vi: Em nhớ lại kho thức ăn có sẵn trong trứng.
explanation_correct.en: Yes. The yolk feeds the chick until it hatches.
explanation_correct.vi: Đúng rồi. Noãn hoàng nuôi chim non tới khi nở.
explanation_wrong.en: The answer is the yolk. It is the food packed inside the egg.
explanation_wrong.vi: Đáp án là noãn hoàng. Đó là thức ăn có sẵn trong trứng.
> Bốn lựa chọn giấy cắt cùng khung dọc 4:5, cùng nền kem. Hình câu hỏi là ảnh đoạn ba; app ẩn.

#### option q1_yolk
correct: true
label.en: The yolk
label.vi: Noãn hoàng
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung dọc 4:5, nền kem: mặt cắt một quả trứng: vỏ kem, lòng trắng trong nhạt, lòng đỏ vàng tròn ở giữa, sát lòng đỏ là bóng chim non cuộn tròn màu kem mờ. Không mạch máu, không chi tiết cơ thể, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): egg cross section yolk chick shape illustration
image.alt.en: Inside an egg, a big yellow yolk
image.alt.vi: Bên trong quả trứng có lòng đỏ vàng to

#### option q1_shell
correct: false
feedback.en: The shell protects the chick. It is not its food.
feedback.vi: Vỏ trứng che chở chim non. Vỏ không phải là thức ăn.
label.en: The shell
label.vi: Vỏ trứng
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: hai nửa vỏ trứng trắng rỗng nằm cạnh nhau, mép răng cưa, không lòng đỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): empty eggshell halves illustration
image.alt.en: Two empty halves of an eggshell
image.alt.vi: Hai nửa vỏ trứng rỗng

#### option q1_worms
correct: false
feedback.en: Parents bring worms only after the chick has hatched.
feedback.vi: Bố mẹ chỉ mang sâu về sau khi chim non đã nở.
label.en: Worms from its parents
label.vi: Sâu do bố mẹ mang về
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: một mỏ chim ngậm con sâu nhỏ màu hồng nâu, phía dưới là một quả trứng nguyên vẹn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): bird beak with worm above egg illustration
image.alt.en: A beak holding a worm above an egg
image.alt.vi: Mỏ chim ngậm con sâu phía trên quả trứng

#### option q1_milk
correct: false
feedback.en: Milk is food for mammal babies. Birds do not feed milk to eggs.
feedback.vi: Sữa là thức ăn của con non loài thú. Chim không nuôi trứng bằng sữa.
label.en: Its mother's milk
label.vi: Sữa của mẹ
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: một giọt sữa trắng to cạnh một quả trứng. Không chai, không cốc có nhãn, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): milk drop beside egg illustration
image.alt.en: A white drop of milk beside an egg
image.alt.vi: Một giọt sữa trắng bên cạnh quả trứng

### q2
id: d2641628-5664-43bb-95c2-e578b26d5b0b
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these are true for both birds and mammals?
prompt.vi: Những điều nào đúng với cả chim lẫn thú?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: A cat family and a bird family side by side
image.alt.vi: Gia đình mèo và gia đình chim cạnh nhau
hint.en: Check each idea twice: once for a cat, once for a duck.
hint.vi: Em kiểm từng ý hai lần: một lần với con mèo, một lần với con vịt.
explanation_correct.en: Yes. Both care for their young, and both grow up and reproduce.
explanation_correct.vi: Đúng rồi. Cả hai đều chăm con, và đều lớn lên rồi sinh sản.
explanation_wrong.en: Two are right: parents care for young, and young grow up to reproduce.
explanation_wrong.vi: Hai ý đúng: bố mẹ chăm con, và con non lớn lên rồi sinh sản.
> DOK 2: so sánh hai nhóm (đoạn năm). `multi_choice` hai đáp án đúng (`_topic.md`: bài 2 hai, bài 3 ba). Năm lựa chọn giấy cắt cùng khung, mỗi hình một con mèo và một con vịt nhỏ đứng cạnh nhau, chỉ khác cảnh. Hai đáp án đúng khác bố cục (một có mèo mẹ, vịt mẹ với con; một là chuỗi lớn lên). Hình câu hỏi là hình đoạn năm; app ẩn.

#### option q2_care
correct: true
label.en: Parents care for their young
label.vi: Bố mẹ chăm sóc con non
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung dọc 4:5, nền kem: nửa trên mèo mẹ nằm ủ hai mèo con, nửa dưới vịt mẹ đứng che ba vịt con dưới cánh. Năm lựa chọn cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mother cat and mother duck with young illustration
image.alt.en: A mother cat and a mother duck with young
image.alt.vi: Mèo mẹ và vịt mẹ bên con non

#### option q2_grow
correct: true
label.en: Young grow up and can reproduce
label.vi: Con non lớn lên và có thể sinh sản
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: hai hàng ngang, hàng trên mèo con → mèo lớn bên mèo con mới, hàng dưới vịt con → vịt lớn bên vịt con mới; các con xếp liền nhau, không mũi tên. Không chữ. Từ khoá tìm ảnh (EN): kitten to cat and duckling to duck rows illustration
image.alt.en: A kitten and a duckling growing into parents
image.alt.vi: Mèo con và vịt con lớn lên thành bố mẹ

#### option q2_milk
correct: false
feedback.en: Only mammals make milk. Ducklings find their own food.
feedback.vi: Chỉ loài thú có sữa. Vịt con tự kiếm ăn.
label.en: Mothers feed babies milk
label.vi: Mẹ nuôi con bằng sữa
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: mèo con bú mẹ ở nửa trên; nửa dưới vịt con đứng cạnh một giọt sữa trắng to. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): kitten nursing and duckling with milk drop illustration
image.alt.en: A kitten drinking milk and a duckling by milk
image.alt.vi: Mèo con bú sữa và vịt con cạnh giọt sữa

#### option q2_feathers
correct: false
feedback.en: Feathers belong to birds only. Kittens are covered in fur.
feedback.vi: Chỉ chim mới có lông vũ. Mèo con phủ lông mao.
label.en: Young are covered in feathers
label.vi: Con non phủ lông vũ
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: một chiếc lông vũ to nằm giữa mèo con và vịt con. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): feather between kitten and duckling illustration
image.alt.en: A feather between a kitten and a duckling
image.alt.vi: Chiếc lông vũ giữa mèo con và vịt con

#### option q2_inside
correct: false
feedback.en: A duckling grows inside an egg, not inside its mother.
feedback.vi: Vịt con lớn lên trong quả trứng, không phải trong bụng mẹ.
label.en: Babies grow inside their mother
label.vi: Con non lớn lên trong bụng mẹ
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: nửa trên mèo mẹ có bóng mèo con mờ bên trong bụng; nửa dưới vịt mẹ đứng cạnh một quả trứng trắng trong tổ cỏ. Không chi tiết cơ thể, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mother cat with kitten shape and duck beside egg illustration
image.alt.en: Cat with a kitten inside; duck beside an egg
image.alt.vi: Mèo mẹ có bóng mèo con bên trong, vịt mẹ cạnh quả trứng
> Hình đúng khoa học (luật khung 10): không vẽ vịt con trong bụng vịt mẹ; hình cho thấy chỗ khác nhau, nên lựa chọn sai này bé bác được bằng hình.

### q3
id: 5bab0e05-c0ba-450d-bcd6-e524ad3f32df
format: true_false
version: 1
dok: 2
prompt.en: Every chick hatches covered in fluffy down.
prompt.vi: Chim non nào nở ra cũng đã phủ lông tơ.
image.brief: [ảnh] Một đàn vịt con lông tơ vàng nâu đứng trên bãi cỏ hay mép nước, không có vịt mẹ (Commons CC0, CC BY); khác ảnh vịt con của Explorer *Lớn lên*. Không người, không hộp, không chữ. Từ khoá tìm ảnh (EN): fluffy ducklings standing grass
image.alt.en: Fluffy ducklings standing on the grass
image.alt.vi: Đàn vịt con lông tơ đứng trên cỏ
answer: false
hint.en: Think about the chicks with open beaks in the nest.
hint.vi: Em nhớ lại những chim non há mỏ trong tổ.
explanation_correct.en: Some chicks hatch fluffy, but others hatch bare and blind.
explanation_correct.vi: Có chim non nở ra đã có lông tơ, nhưng có loài nở ra trụi lông và nhắm mắt.
explanation_wrong.en: It is false. Sparrow chicks hatch with bare, pink skin.
explanation_wrong.vi: Câu này sai. Chim sẻ non nở ra da hồng, trụi lông.
feedback_true.en: Ducklings hatch fluffy, but sparrow chicks hatch bare.
feedback_true.vi: Vịt con nở ra có lông tơ, nhưng chim sẻ non nở ra trụi lông.
> DOK 2: kiểm một lời khái quát bằng hai ví dụ trái nhau (đoạn bốn). Ảnh vịt con lông tơ là tình huống quen, không tả bằng chứng phía "Sai". `explanation_correct` đứng một mình (thẻ ôn).

### q4
id: 60cac603-bd34-40db-a46d-04a3bec14545
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Bare, blind chicks with open beaks in a nest
image.alt.vi: Chim non trụi lông, nhắm mắt, há mỏ trong tổ
sentence.en: A young robin hops under a bush, still learning to fly. It is a {1}.
sentence.vi: Một chú chim cổ đỏ non nhảy dưới bụi cây, vẫn đang tập bay. Nó là một {1}.
answers: q4_fledgling
hint.en: Which word names a young bird that has just left the nest?
hint.vi: Từ nào chỉ chim non vừa rời tổ?
explanation_correct.en: Yes. A fledgling has left the nest but cannot fly well yet.
explanation_correct.vi: Đúng rồi. Chim mới tập bay đã rời tổ nhưng chưa bay giỏi.
explanation_wrong.en: The word is fledgling: a young bird out of the nest, learning to fly.
explanation_wrong.vi: Từ cần điền là chim mới tập bay: chim non đã rời tổ, đang tập bay.
> Câu Từ mới (SK-047), DOK 2: dùng từ core `fledgling` cho một con chim mới. Câu không chứa gốc từ. Bốn thẻ là danh từ số ít, cùng giấy cắt khung thẻ từ 4:3, cùng nền đất có bụi cây. Không dùng hình noãn hoàng (đã là lựa chọn câu q1). Hình câu hỏi là ảnh đoạn bốn; app ẩn.
> [CẦN KIỂM] Chim non nhiều loài (chim cổ đỏ châu Âu, chim hét) rời tổ khi chưa bay giỏi, nhảy dưới bụi cây vài ngày, bố mẹ vẫn mớm. Nguồn (chưa mở): RSPB, "Fledglings: what to do if you find a baby bird".

#### bank q4_fledgling
label.en: fledgling
label.vi: chim mới tập bay
image.brief: [hình vẽ] Giấy cắt style E (SK-106), thẻ từ khung ngang 4:3, nền đất nâu nhạt có một bụi cây: một chim non lông nâu đốm, đuôi ngắn, đứng dưới bụi cây, cánh hơi xoè. Bốn thẻ cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): fledgling bird under bush illustration
image.alt.en: A young speckled bird hopping under a bush
image.alt.vi: Chim non lông đốm nhảy dưới bụi cây

#### bank q4_nest
label.en: nest
label.vi: tổ
feedback.en: A nest is the home the chick has just left.
feedback.vi: Tổ là ngôi nhà mà chim non vừa rời đi.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: một cái tổ cỏ trống trên cành bụi cây. Không chim, không trứng, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): empty nest in bush illustration
image.alt.en: An empty nest in a bush
image.alt.vi: Một cái tổ trống trong bụi cây

#### bank q4_shell
label.en: shell
label.vi: vỏ trứng
feedback.en: The shell stays behind after hatching. It cannot hop or fly.
feedback.vi: Vỏ trứng nằm lại sau khi nở. Nó không nhảy, không bay được.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: vài mảnh vỏ trứng xanh nhạt nằm dưới bụi cây. Không lòng đỏ, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): pale blue eggshell pieces under bush illustration
image.alt.en: Pieces of pale blue eggshell on the ground
image.alt.vi: Mảnh vỏ trứng xanh nhạt trên mặt đất

#### bank q4_feather
label.en: feather
label.vi: lông vũ
feedback.en: A feather is one part of a bird, not a young bird.
feedback.vi: Lông vũ chỉ là một phần của con chim, không phải chim non.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: một chiếc lông vũ nâu nằm dưới bụi cây. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): brown feather under bush illustration
image.alt.en: A brown feather lying under a bush
image.alt.vi: Chiếc lông vũ nâu nằm dưới bụi cây

### q5
id: 6061bbe6-9a18-4d17-82f5-5483f78d6a8e
format: single_choice
version: 1
dok: 3
prompt.en: Ducks nest on the ground near water, where foxes hunt. Why does it help that ducklings hatch ready to walk?
prompt.vi: Vịt làm tổ dưới đất gần nước, nơi cáo hay săn mồi. Vịt con nở ra đã đi được thì có ích gì?
image.brief: Dùng lại hình `q3`.
image.alt.en: Fluffy ducklings standing on the grass
image.alt.vi: Đàn vịt con lông tơ đứng trên cỏ
hint.en: The nest is easy to find, so what can the ducklings do?
hint.vi: Tổ dưới đất dễ bị tìm thấy, vậy vịt con làm được gì?
explanation_correct.en: Yes. Ducklings can leave the nest quickly and follow their mother to safety.
explanation_correct.vi: Đúng rồi. Vịt con rời tổ ngay được và theo mẹ tới chỗ an toàn.
explanation_wrong.en: The answer is that they can follow their mother away from danger at once.
explanation_wrong.vi: Đáp án là vịt con theo mẹ rời khỏi chỗ nguy hiểm được ngay.
> DOK 3 "chọn lý do đúng nhất": suy ra lợi ích của chim non tự đi được ngay trong một tình huống mới (đoạn bốn). Câu hỏi hai câu, mười và mười từ. Bốn lựa chọn giấy cắt cùng nền ven ao, cùng đàn vịt con. Không cảnh cáo bắt vịt (An toàn `_topic.md`): cáo chỉ là một bóng xa trong một lựa chọn. Hình câu hỏi là ảnh câu q3; app ẩn.

#### option q5_follow
correct: true
label.en: They can follow their mother away at once
label.vi: Chúng theo mẹ rời đi được ngay
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung dọc 4:5, nền ven ao: vịt mẹ bơi ra giữa ao, ba vịt con bơi theo sau thành hàng; tổ trống trên bờ. Bốn lựa chọn cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): ducklings following mother across pond illustration
image.alt.en: Ducklings swimming after their mother across a pond
image.alt.vi: Vịt con bơi theo mẹ ra giữa ao

#### option q5_stay
correct: false
feedback.en: Staying in a ground nest keeps them where hunters can find them.
feedback.vi: Ở lại trong tổ dưới đất thì vịt con vẫn ở chỗ thú săn dễ tìm thấy.
label.en: They can stay in the nest longer
label.vi: Chúng ở trong tổ được lâu hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: ba vịt con nằm trong tổ cỏ trên bờ, bóng một con cáo đỏ nhỏ, xa, mờ ở bụi cỏ phía sau. Không cảnh săn, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): ducklings in ground nest fox far away illustration
image.alt.en: Ducklings in a ground nest, a fox far away
image.alt.vi: Vịt con nằm trong tổ dưới đất, con cáo ở xa

#### option q5_no_food
correct: false
feedback.en: Ducklings still need food every day. They just find it themselves.
feedback.vi: Vịt con vẫn cần ăn mỗi ngày. Chỉ là chúng tự kiếm ăn.
label.en: They will never need any food
label.vi: Chúng không bao giờ cần ăn
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: ba vịt con đứng cạnh một cái đĩa trống. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): ducklings beside empty dish illustration
image.alt.en: Ducklings beside an empty dish
image.alt.vi: Vịt con đứng cạnh cái đĩa trống

#### option q5_no_parents
correct: false
feedback.en: Duck mothers still guard their ducklings for weeks after hatching.
feedback.vi: Vịt mẹ vẫn trông vịt con nhiều tuần sau khi nở.
label.en: Their parents can stop caring for them
label.vi: Bố mẹ thôi không cần chăm chúng nữa
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: vịt mẹ bay đi xa trên trời, ba vịt con đứng một mình trên bờ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mother duck flying away ducklings alone illustration
image.alt.en: A mother duck flying away from her ducklings
image.alt.vi: Vịt mẹ bay đi xa khỏi đàn vịt con
> [CẦN KIỂM] Vịt trời (vịt cổ xanh) làm tổ trên mặt đất gần nước, vịt con rời tổ theo mẹ trong vòng một ngày sau khi nở; vịt mẹ trông con khoảng năm tới tám tuần. Nguồn (chưa mở): Cornell Lab of Ornithology, "Mallard"; RSPB, "Mallard".

### q6
id: e0025ae2-f0ac-4c79-bec6-8bcfbc5ee4b6
format: true_false
version: 1
dok: 3
misconception: every_egg_hatches
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Any egg from a hen will hatch if you keep it warm.
statement.vi: Quả trứng gà nào cũng sẽ nở nếu mình giữ ấm cho nó.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Brown eggs lying in a straw nest
image.alt.vi: Những quả trứng nâu nằm trong ổ rơm
hint.en: Think about the eggs that people buy to eat.
hint.vi: Em nghĩ tới những quả trứng người ta mua để ăn.
explanation_correct.en: Only a fertilised egg that is kept warm can grow into a chick.
explanation_correct.vi: Chỉ quả trứng đã được thụ tinh và được giữ ấm mới lớn thành chim non.
explanation_wrong.en: It is false. Warmth only helps if the egg is fertilised.
explanation_wrong.vi: Câu này sai. Hơi ấm chỉ có ích khi trứng đã được thụ tinh.
feedback_true.en: Many hen eggs are not fertilised. No chick can grow in them.
feedback_true.vi: Nhiều quả trứng gà không được thụ tinh. Không có gà con nào lớn được trong đó.
> DOK 3: bắt lỗi lời Na (ý sai `every_egg_hatches`). Câu `statement` mười một từ. `explanation_correct` đứng một mình (thẻ ôn), đúng câu `correction` ở `_topic.md`. Ảnh đoạn hai: chỉ q6 hiện trong lượt.

## Câu hỏi mở

> Câu "Vì sao…" (DOK 3), nối ý chính hai và ba. Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: 61d8bf03-cfa7-4649-9508-8d35680be2a4
type: open_response
version: 1
dok: 3
prompt.en: Why do bird parents sit on their eggs, while mammal mothers do not need to?
prompt.vi: Vì sao chim bố mẹ phải ngồi ấp trứng, còn thú mẹ thì không cần?
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung ngang 5:2, hai nửa cùng nền kem: nửa trái chim mẹ ngồi trên tổ, nửa phải mèo mẹ nằm nghỉ, bụng tròn. Không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): bird on nest and resting cat side by side illustration
image.alt.en: A bird on its nest beside a resting cat
image.alt.vi: Chim mẹ ngồi trên tổ bên cạnh mèo mẹ nằm nghỉ
hints.1.en: Where does each baby grow before it is born or hatched?
hints.1.vi: Mỗi con non lớn lên ở đâu trước khi ra đời hay nở?
hints.2.en: What does a growing chick need to keep growing?
hints.2.vi: Chim non đang lớn cần gì để lớn tiếp?
sample.en: A chick grows in an egg outside its mother, so the egg can get cold. Parents sit on it to keep it warm. A mammal baby grows inside its mother, where it is already warm.
sample.vi: Chim non lớn lên trong quả trứng nằm ngoài cơ thể mẹ, nên trứng có thể bị lạnh. Bố mẹ ngồi ấp để giữ ấm. Con non của thú lớn trong bụng mẹ, ở đó vốn đã ấm.
> Câu hỏi mười bốn từ; câu mẫu ba mươi lăm từ (giới hạn bốn mươi). Ý chấm bốn, năm, năm từ.

#### point open_outside
text.en: Egg is outside the mother
text.vi: Trứng nằm ngoài cơ thể mẹ

#### point open_warm
text.en: Chick needs warmth to grow
text.vi: Chim non cần hơi ấm để lớn

#### point open_inside
text.en: Mammal baby stays warm inside
text.vi: Con non của thú được ấm trong bụng mẹ

## Từ vựng

> Bốn từ core (fertilise, incubate, yolk, fledgling), cả bốn in đậm một lần ở phần Đọc. Không lặp từ core đã học (`egg`, `hatch`, `nest`, `bird`, `feathers`, `reproduce`).

### fertilise
id: 7f4bf4b1-2175-4591-a638-c2a1f96516db
tier: core
term.en: fertilise
term.vi: thụ tinh
example.en: Only a fertilised egg can hatch into a chick.
example.vi: Chỉ quả trứng đã được thụ tinh mới nở thành chim non.
image.brief: Dùng lại hình `read_think_hatch`.
image.alt.en: A chick breaking out of its egg
image.alt.vi: Chim non đang chui ra khỏi quả trứng
> Phù hợp tuổi: câu ví dụ chỉ nói kết quả (trứng nở được), không nói cách thụ tinh.

### incubate
id: 4d9448ff-0622-46ab-8685-a63131b3825f
tier: core
term.en: incubate
term.vi: ấp (trứng)
example.en: A swan incubates its eggs for over a month.
example.vi: Thiên nga ấp trứng hơn một tháng.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A bird sitting on its eggs in a nest
image.alt.vi: Con chim ngồi ấp trứng trong tổ
> [CẦN KIỂM] Thiên nga trắng ấp khoảng ba mươi lăm tới bốn mươi mốt ngày. Nguồn (chưa mở): RSPB, "Mute swan".

### yolk
id: 7ea95e92-d381-4ede-ab9e-7556538b897d
tier: core
term.en: yolk
term.vi: noãn hoàng (lòng đỏ)
example.en: The yolk is the yellow food store inside an egg.
example.vi: Noãn hoàng là kho thức ăn màu vàng trong quả trứng.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), thẻ từ khung ngang 4:3, cùng cảnh `q1_yolk`: mặt cắt quả trứng, lòng đỏ vàng, bóng chim non kem mờ. Không mạch máu, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): egg cross section yolk illustration
image.alt.en: Inside an egg, a big yellow yolk
image.alt.vi: Bên trong quả trứng có lòng đỏ vàng to

### fledgling
id: 4e50d2b1-4189-4fe4-ab7c-2d2c4a369815
tier: core
term.en: fledgling
term.vi: chim mới tập bay
example.en: The fledgling flapped its wings on a low branch.
example.vi: Chú chim mới tập bay vỗ cánh trên một cành thấp.
image.brief: Dùng lại hình `q4_fledgling`.
image.alt.en: A young speckled bird hopping under a bush
image.alt.vi: Chim non lông đốm nhảy dưới bụi cây

## Thưởng

### kiwi
id: 440dfec6-41bb-4788-94b1-df26c680b41e
set: new_life
rarity: common
name.en: Kiwi
name.vi: Chim ki-wi
tag.en: A small bird with a giant egg
tag.vi: Chú chim nhỏ có quả trứng khổng lồ
fact.en: A kiwi egg can weigh about one fifth as much as its mother!
fact.vi: Một quả trứng chim ki-wi có thể nặng bằng khoảng một phần năm con mẹ!
image.brief: [ảnh] Một chim ki-wi nâu mỏ dài đứng trên nền rừng ẩm hay lá mục (Commons CC0, CC BY, **không** CC BY-SA), cắt vuông. Không người, không tay, không chữ, không biển vườn thú. Từ khoá tìm ảnh (EN): kiwi bird forest floor
image.alt.en: A brown kiwi with a long beak
image.alt.vi: Chim ki-wi lông nâu, mỏ dài
> [CẦN KIỂM] Trứng chim ki-wi nâu nặng khoảng mười lăm tới hai mươi phần trăm cân nặng con mẹ, một trong những tỉ lệ lớn nhất ở loài chim. Nguồn (chưa mở): Department of Conservation (New Zealand), "Kiwi"; Te Ara Encyclopedia of New Zealand, "Kiwi". `fact` thẻ không trùng đoạn đọc (đoạn không nói chim ki-wi).

## Ghi chú cho hoạ sĩ

- **Ảnh thật (sáu):** `read_p1` tổ chim ruồi có hai trứng; `read_p2` trứng gà nâu trong ổ rơm (không con dấu trên vỏ); `read_p3` chim hoang ngồi ấp; `read_p4` chim non trụi lông há mỏ; q3 đàn vịt con; thẻ thưởng chim ki-wi. Không người, không tay, không chữ; không trứng vỡ, không trứng soi phôi.
- **Giấy cắt style E (SK-106):** w1 gà mái nâu mào đỏ ngồi ổ rơm trước vách chuồng gỗ (không có ảnh hợp giấy phép); năm thẻ Chơi cùng kiểu (ba chim sẻ non trụi lông trong tổ trên cành, hai cú non ở miệng hốc cây, chim cánh cụt hoàng đế non trên băng, gà con mổ thóc trên sân đất, gà tây bụi Úc non chân dài trên lá khô; không có ảnh gà tây bụi Úc non hợp giấy phép, một câu một kiểu hình); từ `yolk` dựng lại cùng cảnh `q1_yolk` khung 4:3; bốn lựa chọn w2 (mèo mẹ có bóng con mờ, trứng trong tổ, hang trống, góc ao); hai `think` cùng tổ; hình đoạn năm (gia đình mèo, gia đình chim); bốn lựa chọn q1 (mặt cắt quả trứng, vỏ rỗng, mỏ ngậm sâu, giọt sữa); năm lựa chọn q2 (mèo và vịt); bốn thẻ q4 (cùng nền bụi cây); bốn lựa chọn q5 (cùng nền ven ao, vịt con); câu hỏi mở. Mặt cắt trứng: lòng đỏ vàng, bóng chim non kem mờ, **không mạch máu, không chi tiết cơ thể** (Quy ước hình `_topic.md`). Không mũi tên, không chữ, không số.
- **Chuỗi cùng cảnh (luật khung 8):** hai `think` cùng tổ; năm lựa chọn q2 cùng mèo và vịt; bốn thẻ q4 cùng bụi cây; bốn lựa chọn q5 cùng ven ao.
- **Ảnh thật: sáu. Hình vẽ (giấy cắt) mới: ba mươi hai** (w1; bốn w2; hai `think`; một đoạn; năm thẻ Chơi; bốn q1; năm q2; bốn q4; bốn q5; câu hỏi mở; từ `yolk`). Mượn bài khác: không.
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p2` | đoạn hai, hình câu q6 (hiện) | 2 |
| `read_p3` | đoạn ba, hình câu q1 (ẩn), từ `incubate` | 3 |
| `read_p4` | đoạn bốn, hình câu q4 (ẩn) | 2 |
| `read_p5` | đoạn năm, hình câu w2 (ẩn), hình câu q2 (ẩn) | 3 |
| `read_think_hatch` | Dừng lại nghĩ, từ `fertilise` | 2 |
| `q3` | hình câu q3 (hiện), hình câu q5 (ẩn) | 2 |
| `q4_fledgling` | thẻ q4, từ `fledgling` | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: w1 gà mái ấp, bốn lựa chọn w2, bốn lựa chọn q1, năm lựa chọn q2, `q3` vịt con, bốn thẻ q4, bốn lựa chọn q5, `read_p2` (q6). Không ảnh nào hiện hai lần; không ảnh nào vừa là lựa chọn vừa là thẻ (`q1_yolk` là lựa chọn, thẻ q4 không có noãn hoàng).
- **Đã giải quyết (designer 04/12):** gà tây bụi Úc non và gà mái ấp không có ảnh hợp giấy phép → vẽ giấy cắt (w1, cả năm thẻ Chơi); tổ chim ruồi có trứng là ảnh thật.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` (w1, ôn `lon-len/con-vat-de-trung`), `single_choice` (w2, ôn `vong-doi-va-sinh-san/vong-doi-dong-vat-co-vu`, cần `id` bài 1 trước). Đọc: `read_passage` (năm đoạn, `stop.after: 2`, hai `think`, không `fact`, bốn từ in đậm), `word_list` (bốn từ core). Chơi: `arrange_board` `axis` (năm ô, `fixed: arrange_s1`, bốn thẻ bé đặt, hai nhãn đầu trục, không `tick`). Không Thí nghiệm. Quiz: `single_choice` ×2, `multi_choice` (năm lựa chọn, hai đúng), `true_false` ×2 (q6 lời Na), `fill_blank_bank` (bốn thẻ). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `kiwi` (common, bộ `new_life`).
- **Tham chiếu:** `misconception: every_egg_hatches` (q6) → `_topic.md`. Không mượn hình bài khác.
- **Bold khác dạng từ:** `**fertilised**{fertilise}` (đoạn hai), `**incubating**{incubate}` (đoạn ba), `**fledglings**` (đoạn bốn, đuôi -s → `fledgling`).
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 38 · 32 · 40 · 42 · 40 = 192; câu Dừng lại nghĩ mười hai; câu hỏi mở 14; câu mẫu 35; ý dài nhất 5. Câu EN dài nhất mười bốn từ (đoạn một câu hai, đoạn năm câu một, câu q4, câu hỏi mở). Mục tiêu mười hai từ.
- **Giọng đọc:** VI không chữ số; nghe thử "noãn hoàng", "thụ tinh", "ấp trứng", "chim mới tập bay", "gà tây bụi Úc", "chim ki-wi", "chim cổ đỏ". EN nghe thử "fertilised", "incubating", "fledglings", "brush-turkey".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** fertilise, incubate, yolk, fledgling, hummingbird, ostrich, down, robin, brush-turkey, kiwi.
