---
id: e9269938-5b72-4298-aa1f-22d1a7f535bb
topic: vong-doi-va-sinh-san
slug: vong-doi-ech-va-con-trung
order: 3
stage: core
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: feedback_loop
---

## Tiêu đề
en: Frog and insect life cycles
vi: Vòng đời ếch và côn trùng
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (`reproduction-and-life-cycles-animals` bài 3).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-106, ngày 04/12/2026, người A. Mọi dòng `id:` để trống; dev chạy `ids` sau bài 2 (w2 ôn bài 2).

## Mục tiêu
en: I can compare the life cycles of frogs and insects.
vi: Em so sánh được vòng đời của ếch và côn trùng.
> Chín từ EN. G1–G5: nhóm sinh vật chung. Ví dụ ếch, bướm, bọ rùa, ong, muỗi, bướm đêm, chuồn chuồn, châu chấu, bọ xít, sâu bột, phù du; không ví dụ nào chỉ có ở Việt Nam.
> Ranh giới (G4): Explorer *Lớn lên* bài 4 đã có vòng ếch (trứng → nòng nọc → ếch con → ếch) và vòng bướm cải trắng (sâu → nhộng → bướm), từ core `tadpole`, `caterpillar`, `butterfly`. Bài này nhắc hai vòng đó ở đoạn một, hai (không in đậm lại), rồi đào sâu: chữ `metamorphosis`, bốn chặng có tên `larva`, `pupa`, và **kiểu không có nhộng** (`nymph`: chuồn chuồn, châu chấu). Chơi là vòng chuồn chuồn, không lặp vòng ếch, vòng bướm.
> An toàn: không câu nào rủ bé bắt nòng nọc, sâu, chuồn chuồn, nuôi sâu ở nhà. Ảnh muỗi không đậu trên da người.

## Ý chính
1.en: Metamorphosis is a big change in body shape as an animal grows.
1.vi: Biến thái là sự thay đổi lớn về hình dạng cơ thể khi con vật lớn lên.
2.en: A butterfly's life has four stages: egg, larva, pupa and adult.
2.vi: Đời con bướm có bốn chặng: trứng, ấu trùng, nhộng và con trưởng thành.
3.en: Some insects have no pupa stage, and their young are called nymphs.
3.vi: Có côn trùng không có chặng nhộng, và con non của chúng gọi là thiếu trùng.
> Từ cụ thể tới trừu tượng: một con vật đổi hình (ếch) → kiểu bốn chặng (bướm) → kiểu ba chặng (chuồn chuồn), so hai kiểu. Câu EN mười hai, mười một, mười hai từ.
> Ghép ý chính với đoạn đọc (máy so câu đầu mỗi đoạn; đếm tay): ý một ↔ đoạn hai (trùng nguyên câu); ý hai ↔ đoạn ba (trùng nguyên câu); ý ba ↔ đoạn bốn (some, insect, pupa, stage). Ý ba chung với câu đầu đoạn ba hai từ (pupa, stage), ít hơn đoạn bốn; ý hai chung với câu đầu đoạn bốn hai từ, ít hơn đoạn ba. Đoạn một, năm không ghép ý chính.

## Khởi động

> Hai câu, khác dạng: w1 `true_false` ôn Explorer *Lớn lên* bài 4 (nòng nọc không giống ếch; nền cho đoạn hai), w2 `single_choice` ôn bài 2 (bố mẹ giữ ấm cho trứng; nền cho đoạn một "côn trùng, ếch đẻ trứng mà không ấp"). DOK một.

### w1
id: f6ca971c-46f1-4f5f-9ad8-13193915fa49
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: lon-len/con-vat-doi-hinh-dang
prompt.en: A tadpole looks just like a small frog.
prompt.vi: Nòng nọc trông y như một con ếch nhỏ.
image.brief: [ảnh] Một con ếch trưởng thành ngồi ở mép ao, nửa người dưới nước, nhìn nghiêng (Commons CC0, CC BY); khác ảnh ếch câu w2 bài 1. Không nòng nọc trong khung, không người, không tay, không chữ. Từ khoá tìm ảnh (EN): frog sitting pond edge water
image.alt.en: A frog sitting at the edge of a pond
image.alt.vi: Con ếch ngồi ở mép ao
answer: false
hint.en: Think about the tail and the legs of a tadpole.
hint.vi: Em nghĩ tới cái đuôi và đôi chân của nòng nọc.
explanation_correct.en: A tadpole has a tail and no legs. It looks very different from a frog.
explanation_correct.vi: Nòng nọc có đuôi và không có chân. Nó trông rất khác con ếch.
explanation_wrong.en: It is false. A tadpole swims with a tail, and it has no legs at first.
explanation_wrong.vi: Câu này sai. Nòng nọc bơi bằng đuôi, và lúc đầu chưa có chân.
feedback_true.en: A tadpole has a long tail and no legs. A frog has four legs.
feedback_true.vi: Nòng nọc có đuôi dài và không có chân. Con ếch có bốn chân.
> Ảnh con ếch: tả con vật được so, không tả nòng nọc. `explanation_correct` đứng một mình (thẻ ôn).

### w2
id: 9f2960d7-b2c1-4a6f-b896-badbc348932e
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: vong-doi-va-sinh-san/vong-doi-cua-chim
prompt.en: What do bird parents do so that a fertilised egg can hatch?
prompt.vi: Chim bố mẹ làm gì để quả trứng đã được thụ tinh nở được?
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A dragonfly nymph on the bottom of a pond
image.alt.vi: Thiếu trùng chuồn chuồn dưới đáy ao
hint.en: Remember the cold egg in the empty nest.
hint.vi: Em nhớ lại quả trứng lạnh trong tổ không có ai.
explanation_correct.en: Yes. They sit on the egg to keep it warm. That is incubating.
explanation_correct.vi: Đúng rồi. Chim bố mẹ ngồi ấp để giữ ấm cho trứng. Đó là ấp trứng.
explanation_wrong.en: The answer is that they keep it warm. Without warmth, no chick grows.
explanation_wrong.vi: Đáp án là giữ ấm cho trứng. Thiếu hơi ấm, chim non không lớn được.
> Bốn lựa chọn giấy cắt cùng khung dọc 4:5, cùng một quả trứng trong tổ cỏ. Hình câu hỏi là ảnh đoạn bốn; app ẩn.

#### option w2_warm
correct: true
label.en: They keep it warm
label.vi: Giữ ấm cho trứng
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung dọc 4:5, nền kem: một con chim mẹ xù lông ngồi trùm lên tổ cỏ, quầng cam ấm nhạt quanh tổ. Bốn lựa chọn cùng tổ, cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): bird sitting on nest warm glow illustration
image.alt.en: A bird sitting on its nest
image.alt.vi: Chim mẹ ngồi trên tổ

#### option w2_water
correct: false
feedback.en: Bird eggs need air and warmth. Water would chill them.
feedback.vi: Trứng chim cần không khí và hơi ấm. Nước sẽ làm trứng lạnh đi.
label.en: They put it in water
label.vi: Thả trứng xuống nước
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: quả trứng trắng nằm dưới làn nước xanh trong một vũng nhỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): egg under water puddle illustration
image.alt.en: An egg lying under the water
image.alt.vi: Quả trứng nằm dưới nước

#### option w2_bury
correct: false
feedback.en: Cold soil takes warmth away. Most birds keep eggs warm with their bodies.
feedback.vi: Đất lạnh làm trứng mất hơi ấm. Phần lớn loài chim ủ ấm trứng bằng cơ thể.
label.en: They bury it in cold soil
label.vi: Chôn trứng trong đất lạnh
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: mặt cắt đất xám xanh lạnh, quả trứng nằm vùi bên dưới, vài bông tuyết giấy nhỏ trên mặt đất. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): egg buried in cold soil illustration
image.alt.en: An egg buried in cold soil
image.alt.vi: Quả trứng vùi trong đất lạnh

#### option w2_milk
correct: false
feedback.en: Birds do not make milk. The chick inside feeds on the yolk.
feedback.vi: Chim không có sữa. Chim non trong trứng ăn noãn hoàng.
label.en: They feed it milk
label.vi: Cho trứng uống sữa
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: một giọt sữa trắng to rơi xuống quả trứng trong tổ. Không chai, không cốc có nhãn, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): milk drop over egg in nest illustration
image.alt.en: A drop of milk falling onto an egg
image.alt.vi: Một giọt sữa rơi xuống quả trứng
> [CẦN KIỂM] Gà tây bụi Úc (bài 2, Chơi) ủ trứng trong ụ lá mục, không ngồi ấp: `feedback` của `w2_bury` nói "Phần lớn loài chim" để không sai với loài này.

## Đọc

> Năm đoạn, hai trăm mười một từ EN (đếm tay 04/12: bốn mươi mốt, bốn mươi lăm, bốn mươi ba, bốn mươi ba, ba mươi chín), mỗi câu tối đa mười ba từ. Ký tự EN (bỏ `**`, đếm tay): khoảng 215 · 230 · 245 · 230 · 215. VI khoảng 235 · 250 · 265 · 255 · 230. Dưới mức 290 / 270; đoạn ba VI sát mức, máy đếm lại.
> Mạch: em đã biết nòng nọc thành ếch, sâu thành bướm; ếch, côn trùng đẻ trứng rồi để đó → biến thái: nòng nọc mọc chân, phổi, tiêu đuôi → bướm bốn chặng; trong nhộng, cơ thể được làm lại; bọ cánh cứng, ruồi, ong cũng vậy → chuồn chuồn không có nhộng: thiếu trùng sống dưới nước, lột xác, bò lên thân cây → hai kiểu vòng đời côn trùng; châu chấu non như con lớn không cánh.
> Dừng lại nghĩ sau đoạn ba: chuồn chuồn non sống dưới nước có qua chặng nhộng không; đoạn bốn trả lời. Không chấm (D6).
> Từ in đậm: metamorphosis (đoạn hai), larva, pupa (đoạn ba), nymph (đoạn bốn).
> Hình: bốn ảnh thật (trứng ếch trong ao, bướm chui ra khỏi nhộng, thiếu trùng chuồn chuồn dưới nước, châu chấu non không cánh) và một hình giấy cắt (ếch con còn đuôi trên hòn đá, đoạn hai).

### read
id: 9689d4d3-de51-4a20-b10d-d935970ae5cb
type: read_passage
version: 1
stop.after: 3
stop.question.en: A young dragonfly lives underwater. Will it go through a pupa stage?
stop.question.vi: Chuồn chuồn non sống dưới nước. Nó có trải qua chặng nhộng không?

#### paragraph read_p1
text.en: You have seen a tadpole turn into a frog. A caterpillar becomes a butterfly, too. Their babies look nothing like their parents. Frogs and insects lay eggs, but most never sit on them. How do these animals change so much?
text.vi: Em đã thấy nòng nọc lớn lên thành ếch. Sâu cũng lớn lên thành bướm. Con non của chúng trông chẳng giống bố mẹ chút nào. Ếch và côn trùng đẻ trứng, nhưng phần lớn không ấp. Vì sao những con vật này thay đổi nhiều đến thế?
image.brief: [ảnh] Một đám trứng ếch trong suốt như thạch nổi ở mép ao, thấy rõ chấm đen trong từng trứng, có lá cỏ nước quanh (Commons CC0, CC BY). Không nòng nọc lớn, không tay, không chai lọ, không chữ. Từ khoá tìm ảnh (EN): frogspawn floating pond
image.alt.en: A clump of jelly-like frog eggs in a pond
image.alt.vi: Một đám trứng ếch như thạch trong ao
> Bốn mươi mốt từ. "Most never sit on them" ([CẦN KIỂM] có loài ếch, côn trùng giữ trứng, như ếch phi tiêu cõng nòng nọc, bọ cạp mẹ cõng con; chữ nói "most").

#### paragraph read_p2
text.en: **Metamorphosis** is a big change in body shape as an animal grows. A tadpole breathes with gills and swims with a tail. Slowly it grows legs and lungs, and its tail shrinks. It climbs out of the water as a young frog.
text.vi: Biến thái là sự thay đổi lớn về hình dạng cơ thể khi con vật lớn lên. Nòng nọc thở bằng mang và bơi bằng đuôi. Dần dần nó mọc chân, có phổi, và đuôi ngắn lại. Nó bò lên khỏi mặt nước thành một con ếch con.
image.brief: [hình vẽ] Giấy cắt style E (SK-106): ếch con còn đuôi ngắn ngồi trên hòn đá giữa ao, thấy rõ bốn chân và đuôi; khác hình ếch con của Explorer *Lớn lên* bài 4. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): froglet with short tail on rock in pond illustration
image.alt.en: A young frog with a short tail on a rock
image.alt.vi: Ếch con còn đuôi ngắn ngồi trên hòn đá
> Designer 04/12: không có ảnh ếch con còn đuôi hợp giấy phép nên vẽ giấy cắt; từ `metamorphosis` dùng lại hình này.
> Bốn mươi lăm từ; câu dài nhất mười hai từ. Ếch là lưỡng cư, không phải côn trùng; bài không xếp ếch vào kiểu "có nhộng" hay "không nhộng".
> [CẦN KIỂM] Nòng nọc thở bằng mang; khi biến thái, chân sau mọc trước, rồi chân trước, phổi phát triển, đuôi được cơ thể hấp thu dần. Nguồn (chưa mở): Natural History Museum (London), "Frog life cycle"; Amphibian and Reptile Conservation (UK), "Frog".

#### paragraph read_p3
text.en: A butterfly's life has four stages: egg, **larva**, **pupa** and adult. The larva is the caterpillar. It eats and grows, shedding its skin several times. Inside the pupa, its body is rebuilt into a butterfly. Beetles, flies and bees change in this way, too.
text.vi: Đời con bướm có bốn chặng: trứng, ấu trùng, nhộng và con trưởng thành. Ấu trùng chính là con sâu. Nó ăn và lớn, lột xác vài lần. Trong nhộng, cơ thể nó được làm lại thành con bướm. Bọ cánh cứng, ruồi và ong cũng đổi hình như vậy.
image.brief: [ảnh] Một con bướm vừa chui ra, đang bám dưới vỏ nhộng rỗng trên cành hay lá, cánh còn nhăn (Commons CC0, CC BY; USFWS phạm vi công cộng); loài nào cũng được nếu ảnh rõ, ví dụ bướm vua. Không tay, không lồng nuôi, không chữ. Từ khoá tìm ảnh (EN): butterfly emerging from chrysalis
image.alt.en: A butterfly climbing out of its pupa
image.alt.vi: Con bướm đang chui ra khỏi nhộng
> Bốn mươi ba từ. "Body is rebuilt" là cách nói cho trẻ ([CẦN KIỂM]: trong nhộng, phần lớn mô ấu trùng bị phân giải, các đĩa mầm phát triển thành cơ quan con trưởng thành). Nguồn (chưa mở): Scientific American, "Caterpillar to butterfly"; Natural History Museum (London), "What is metamorphosis?". Chữ VI "nhộng" chọn ảnh bướm thật rõ, không liên tưởng nhộng tằm (Explorer *Lớn lên* mục đọc bằng máy).

#### think read_think_yes
label.en: Yes, like a butterfly
label.vi: Có, giống con bướm
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung tròn trên nền giấy điệp: một cái nhộng xanh nâu treo trên thân cỏ nước, mặt ao phía dưới. Ba lựa chọn cùng khung, cùng thân cỏ, cùng mặt ao. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): pupa hanging on reed above pond illustration
image.alt.en: A pupa hanging on a reed above a pond
image.alt.vi: Một cái nhộng treo trên thân cỏ trên mặt ao

#### think read_think_no
label.en: No, it skips the pupa
label.vi: Không, nó bỏ qua chặng nhộng
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung: con chuồn chuồn non nâu xanh đang bò thẳng lên thân cỏ từ mặt ao, không có nhộng nào. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dragonfly nymph climbing reed illustration
image.alt.en: A young dragonfly climbing straight up a reed
image.alt.vi: Chuồn chuồn non bò thẳng lên thân cỏ

#### think read_think_tadpole
label.en: It turns into a tadpole
label.vi: Nó biến thành nòng nọc
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung: một con nòng nọc đen bơi gần thân cỏ dưới mặt ao. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): tadpole near reed illustration
image.alt.en: A tadpole swimming near a reed
image.alt.vi: Một con nòng nọc bơi gần thân cỏ
> Câu hỏi mười hai từ (hai câu); lựa chọn dài nhất năm từ. Ba hình là kết quả, không chấm; đoạn bốn trả lời.

#### paragraph read_p4
text.en: Some insects have no pupa stage at all. A dragonfly egg hatches into a **nymph** that lives underwater. The nymph hunts and grows, shedding its skin many times. One day it climbs up a stem, and an adult dragonfly breaks out.
text.vi: Có côn trùng hoàn toàn không có chặng nhộng. Trứng chuồn chuồn nở ra thiếu trùng sống dưới nước. Thiếu trùng săn mồi, lớn lên và lột xác nhiều lần. Một ngày, nó bò lên một thân cây, và chuồn chuồn trưởng thành chui ra.
image.brief: [ảnh] Một thiếu trùng chuồn chuồn (bộ Odonata, phân bộ chuồn chuồn ngô Anisoptera: thân to, ngắn, không có ba đuôi lá) bò trên đáy ao hay cành ngập nước, chụp dưới nước (Commons CC0, CC BY); đúng loài, không nhầm phù du hay cà cuống. Không tay, không khay, không chữ. Từ khoá tìm ảnh (EN): dragonfly nymph underwater pond
image.alt.en: A dragonfly nymph on the bottom of a pond
image.alt.vi: Thiếu trùng chuồn chuồn dưới đáy ao
> Bốn mươi ba từ; câu dài nhất mười ba từ. Đoạn bác ý sai `every_insect_has_pupa`.
> [CẦN KIỂM] Thiếu trùng chuồn chuồn sống dưới nước vài tháng tới vài năm tuỳ loài, lột xác khoảng mười tới mười lăm lần, rồi bò lên thân cây để con trưởng thành chui ra, bỏ lại lớp vỏ. Nguồn (chưa mở): British Dragonfly Society, "Dragonfly life cycle"; Natural History Museum (London), "Dragonflies and damselflies".

#### paragraph read_p5
text.en: So insects have two kinds of life cycle. A butterfly has four stages. A dragonfly has three: egg, nymph and adult. Grasshopper nymphs look like small adults without wings. Each time they shed their skin, they grow bigger.
text.vi: Vậy côn trùng có hai kiểu vòng đời. Con bướm có bốn chặng. Con chuồn chuồn có ba chặng: trứng, thiếu trùng và con trưởng thành. Châu chấu non trông như châu chấu lớn thu nhỏ, chưa có cánh. Mỗi lần lột xác, chúng lại lớn hơn.
image.brief: [ảnh] Một con châu chấu non (chưa có cánh, chỉ có mầm cánh nhỏ) đậu trên lá cỏ, chụp cận (Commons CC0, CC BY); đúng giai đoạn thiếu trùng. Không tay, không chữ. Từ khoá tìm ảnh (EN): grasshopper nymph on leaf
image.alt.en: A young grasshopper with no wings on a leaf
image.alt.vi: Châu chấu non chưa có cánh đậu trên lá
> Ba mươi chín từ. [CẦN KIỂM] Thiếu trùng châu chấu giống con trưởng thành, chưa có cánh hoàn chỉnh (mầm cánh lớn dần qua mỗi lần lột xác), lột xác khoảng năm lần. Nguồn (chưa mở): Amateur Entomologists' Society, "Grasshoppers"; Encyclopaedia Britannica, "Grasshopper".

### new_words
id: ac9dd8ab-1375-41cd-84ad-8a41526e31c1
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: metamorphosis, larva, pupa, nymph

## Chơi

> Vòng `arrange_board` / `cycle` (khớp `thinking_tool: feedback_loop`): vòng đời chuồn chuồn, ý chính ba. Năm ô, ô một đặt sẵn (trứng dưới nước), bé đặt bốn thẻ: thiếu trùng săn mồi dưới nước → thiếu trùng lột xác, lớn lên → con trưởng thành chui ra trên thân cây → con trưởng thành bay và đẻ trứng → về ô đầu. Chế độ `check_all`. Bậc 2: `cycle` không nhãn mũi tên.
> Năm thẻ giấy cắt vuông một trên một, cùng một góc ao (mặt nước, thân cỏ, đáy ao), cùng màu chuồn chuồn xanh lam; chỉ khác chặng. Không cặp chuồn chuồn ghép đôi (An toàn `_topic.md`). Nền `background_image` khung năm trên sáu: mặt ao nhạt có thân cỏ, giữa để trống cho vòng ô.
> Khác Chơi bài 2 (`axis`) và bài 4 (`axis`). Không trùng chuỗi câu q3 (bọ rùa, bốn chặng có nhộng).

### arrange
id: 5007a8be-0f9f-40d8-be44-d51c22f48a65
type: arrange_board
version: 1
layout: cycle
prompt.en: Close the loop of a dragonfly's life, from egg back to egg.
prompt.vi: Em ráp kín vòng đời con chuồn chuồn, từ trứng quay về trứng.
fixed: arrange_s1
background_image.brief: [hình vẽ] Nền giấy cắt style E (SK-106), khung năm trên sáu: một góc ao nhạt màu, mặt nước xanh lơ ở nửa dưới, vài thân cỏ nước mảnh hai bên, trời kem rất nhạt; giữa khung để trống cho vòng ô. Không con vật, không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): pale pond with reeds background illustration
background_image.alt.en: A pale pond with thin reeds
background_image.alt.vi: Mặt ao nhạt màu có vài thân cỏ mảnh
messages.start.en: The eggs are set in the pond. What hatches out of them?
messages.start.vi: Trứng đã đặt sẵn dưới ao. Cái gì nở ra từ trứng?
messages.done.en: Yes! Egg, nymph, bigger nymph, adult, then eggs again. No pupa!
messages.done.vi: Đúng rồi! Trứng, thiếu trùng, thiếu trùng lớn, con trưởng thành, rồi lại trứng. Không có nhộng!

#### slot arrange_s1
answer: arrange_eggs

#### slot arrange_s2
answer: arrange_nymph

#### slot arrange_s3
answer: arrange_moult

#### slot arrange_s4
answer: arrange_emerge

#### slot arrange_s5
answer: arrange_lay

#### card arrange_eggs
label.en: Eggs in the water
label.vi: Trứng dưới nước
image.brief: [hình vẽ] Giấy cắt style E (SK-106), thẻ vuông: góc ao, dưới mặt nước một chùm trứng nhỏ màu kem bám trên thân cỏ. Năm thẻ cùng góc ao. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dragonfly eggs on underwater stem illustration
image.alt.en: Tiny eggs on a stem under the water
image.alt.vi: Trứng nhỏ bám trên thân cỏ dưới nước

#### card arrange_nymph
label.en: Nymph hunts underwater
label.vi: Thiếu trùng săn mồi dưới nước
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng góc ao: một thiếu trùng nhỏ nâu xanh bò trên đáy ao, phía trước có vài con bọ gậy li ti. Không cảnh ăn thịt, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): small dragonfly nymph on pond bottom illustration
image.alt.en: A small nymph crawling on the pond bottom
image.alt.vi: Thiếu trùng nhỏ bò dưới đáy ao
feedback.en: Something hatches from the eggs and stays underwater. What is it called?
feedback.vi: Có một con vật nở ra từ trứng và ở lại dưới nước. Nó gọi là gì?

#### card arrange_moult
label.en: Nymph sheds its skin and grows
label.vi: Thiếu trùng lột xác và lớn lên
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng góc ao: một thiếu trùng to hơn hẳn bên cạnh một lớp vỏ cũ rỗng màu nhạt, cả hai dưới nước. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): bigger nymph beside shed skin illustration
image.alt.en: A bigger nymph beside its old empty skin
image.alt.vi: Thiếu trùng lớn hơn bên lớp vỏ cũ rỗng
feedback.en: This nymph is bigger and has left an old skin behind. Is it still underwater?
feedback.vi: Thiếu trùng này lớn hơn và đã bỏ lại lớp vỏ cũ. Nó còn ở dưới nước không?

#### card arrange_emerge
label.en: Adult breaks out on a stem
label.vi: Con trưởng thành chui ra trên thân cây
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng góc ao: trên thân cỏ nhô khỏi mặt nước, một chuồn chuồn xanh lam đang chui ra khỏi lớp vỏ thiếu trùng, cánh còn gấp, trong suốt nhạt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dragonfly emerging from nymph skin on reed illustration
image.alt.en: A dragonfly breaking out of its skin on a reed
image.alt.vi: Chuồn chuồn chui ra khỏi lớp vỏ trên thân cỏ
feedback.en: The nymph has climbed out of the water. What comes out of its skin?
feedback.vi: Thiếu trùng đã bò lên khỏi nước. Cái gì chui ra khỏi lớp vỏ?

#### card arrange_lay
label.en: Adult flies and lays eggs
label.vi: Con trưởng thành bay và đẻ trứng
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng góc ao: một con chuồn chuồn xanh lam (chỉ một con) bay sát mặt ao, chót đuôi chạm nước, vài vòng sóng nhỏ. Không cặp đôi, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): single dragonfly dipping tail in pond illustration
image.alt.en: A dragonfly dipping its tail into the pond
image.alt.vi: Chuồn chuồn chấm đuôi xuống mặt ao
feedback.en: Its wings are ready. What must a grown dragonfly do so the cycle goes on?
feedback.vi: Cánh đã cứng cáp. Chuồn chuồn trưởng thành phải làm gì để vòng đời tiếp tục?
> `feedback` nói về chính thẻ, không nói ô số mấy. `prompt` mười hai từ, `start` mười một từ (hai câu), `done` mười một từ; `feedback` dài nhất mười bốn từ (hai câu).
> [CẦN KIỂM] Nhiều loài chuồn chuồn đẻ trứng bằng cách chấm đuôi xuống nước hay cắm trứng vào thân cây thuỷ sinh. Nguồn: British Dragonfly Society (như đoạn bốn).

## Quiz

> Hình tư duy: feedback_loop (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Năm format: `true_false` (q1; q6 lời Na), `fill_blank_bank` (q2, câu Từ mới), `order_sequence` (q3, bốn thẻ), `multi_choice` (q4, ba đáp án đúng trong năm), `single_choice` bốn lựa chọn (q5). Một câu misconception: q6 `every_insect_has_pupa` (q4 cũng chạm ý này nhưng không gắn key).
> Dãy format tf, fbb, os, mc, sc, tf (`_topic.md`); khác bài 2 và bài 4.
> Kiểu hình: q1, q2, q3, q4, q6 ảnh thật; q5 giấy cắt.

### q1
id: 77956a44-1f89-45fe-80b0-20271db45eb8
format: true_false
version: 1
dok: 1
prompt.en: A butterfly's larva is called a caterpillar.
prompt.vi: Ấu trùng của con bướm gọi là con sâu.
image.brief: [ảnh] Một con sâu bướm (ví dụ sâu bướm vua sọc vàng đen trắng, hay sâu bướm phượng xanh) bò trên lá, chụp cận (Commons CC0, CC BY; USFWS phạm vi công cộng); đúng là sâu của loài bướm ngày. Không tay, không chữ. Từ khoá tìm ảnh (EN): monarch caterpillar on leaf
image.alt.en: A striped caterpillar crawling on a leaf
image.alt.vi: Con sâu sọc bò trên lá
answer: true
hint.en: Think about the stage that eats and grows before the pupa.
hint.vi: Em nghĩ tới chặng ăn và lớn trước chặng nhộng.
explanation_correct.en: Yes. The caterpillar is the larva stage. It eats leaves and grows fast.
explanation_correct.vi: Đúng rồi. Con sâu là chặng ấu trùng. Nó ăn lá và lớn rất nhanh.
explanation_wrong.en: It is true. A butterfly's larva is the caterpillar.
explanation_wrong.vi: Câu này đúng. Ấu trùng của con bướm là con sâu.
feedback_false.en: The stage between egg and pupa is the caterpillar, the larva.
feedback_false.vi: Chặng ở giữa trứng và nhộng là con sâu, tức ấu trùng.
> Câu nói "ấu trùng của bướm là sâu", không nói "con sâu nào cũng thành bướm" (có sâu thành bướm đêm; Explorer *Lớn lên* "this caterpillar").

### q2
id: 54634263-b99b-4f5a-b798-9956ef1e410b
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A clump of jelly-like frog eggs in a pond
image.alt.vi: Một đám trứng ếch như thạch trong ao
sentence.en: A mealworm turns into a beetle with a whole new body. This is {1}.
sentence.vi: Con sâu bột biến thành con bọ cánh cứng với cơ thể hoàn toàn mới. Đó là {1}.
answers: q2_metamorphosis
hint.en: Which word names a big change in body shape while growing up?
hint.vi: Từ nào chỉ sự thay đổi lớn về hình dạng khi lớn lên?
explanation_correct.en: Yes. A mealworm is a beetle larva, and it goes through metamorphosis.
explanation_correct.vi: Đúng rồi. Sâu bột là ấu trùng của bọ cánh cứng, và nó trải qua biến thái.
explanation_wrong.en: The word is metamorphosis: a big change in body shape as it grows.
explanation_wrong.vi: Từ cần điền là biến thái: sự thay đổi lớn về hình dạng khi lớn lên.
> Câu Từ mới (SK-047), DOK 2: dùng từ core `metamorphosis` cho một con vật mới (sâu bột). Câu không chứa gốc từ. Bốn thẻ là danh từ chỉ quá trình, cùng ảnh chụp ngoài trời, khung thẻ từ 4:3. Hình câu hỏi là ảnh đoạn một (không trùng thẻ nào của câu, luật khung 3); app ẩn.
> [CẦN KIỂM] Sâu bột là ấu trùng của bọ cánh cứng *Tenebrio molitor*, qua nhộng rồi thành con trưởng thành. Nguồn (chưa mở): Encyclopaedia Britannica, "Mealworm".

#### bank q2_metamorphosis
label.en: metamorphosis
label.vi: biến thái
image.brief: Dùng lại hình `read_p3`. Từ khoá tìm ảnh (EN): butterfly emerging from chrysalis
image.alt.en: A butterfly climbing out of its pupa
image.alt.vi: Con bướm đang chui ra khỏi nhộng
> Thẻ đáp án dùng lại ảnh đoạn ba (hai chỗ).

#### bank q2_migration
label.en: migration
label.vi: di cư
feedback.en: Migration is a long journey. The beetle's body changes, not its home.
feedback.vi: Di cư là chuyến đi xa. Ở đây cơ thể con bọ thay đổi, không phải nơi ở.
image.brief: [ảnh] Một đàn chim lớn bay thành hình chữ V trên nền trời (Commons CC0, CC BY; USFWS phạm vi công cộng). Không máy bay, không chữ. Từ khoá tìm ảnh (EN): geese flying V formation sky
image.alt.en: Birds flying in a V across the sky
image.alt.vi: Đàn chim bay thành hình chữ V trên trời

#### bank q2_hibernation
label.en: hibernation
label.vi: ngủ đông
feedback.en: Hibernation is a long winter sleep. The animal's shape stays the same.
feedback.vi: Ngủ đông là giấc ngủ dài qua mùa đông. Hình dạng con vật vẫn giữ nguyên.
image.brief: [ảnh] Một con chuột sóc hay nhím châu Âu cuộn tròn ngủ trong ổ lá khô (Commons CC0, CC BY). Không tay, không hộp, không chữ. Từ khoá tìm ảnh (EN): dormouse hibernating curled nest
image.alt.en: A small animal curled up asleep in leaves
image.alt.vi: Con vật nhỏ cuộn tròn ngủ trong lá

#### bank q2_germination
label.en: germination
label.vi: nảy mầm
feedback.en: Germination is when a seed starts to grow. Beetles do not grow from seeds.
feedback.vi: Nảy mầm là khi hạt bắt đầu mọc. Bọ cánh cứng không mọc từ hạt.
image.brief: [ảnh] Một hạt đậu vừa nảy mầm trên mặt đất ẩm, rễ trắng nhỏ và hai lá mầm, chụp cận (Commons CC0, CC BY). Không tay, không chậu có chữ. Từ khoá tìm ảnh (EN): bean seed sprouting soil close up
image.alt.en: A seed sprouting in damp soil
image.alt.vi: Hạt đậu nảy mầm trên đất ẩm

### q3
id: efa81684-0f60-4cb2-bc11-a949cc85f36a
format: order_sequence
version: 1
dok: 2
prompt.en: Ladybirds are beetles. Put a ladybird's life cycle in order.
prompt.vi: Bọ rùa là một loài bọ cánh cứng. Em xếp vòng đời con bọ rùa theo thứ tự.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A clump of jelly-like frog eggs in a pond
image.alt.vi: Một đám trứng ếch như thạch trong ao
answer: q3_eggs, q3_larva, q3_pupa, q3_adult
hint.en: Beetles change like butterflies. Which stage comes before the adult?
hint.vi: Bọ cánh cứng đổi hình giống con bướm. Chặng nào đứng ngay trước con trưởng thành?
explanation_correct.en: Yes. Egg, larva, pupa, adult: four stages, just like a butterfly.
explanation_correct.vi: Đúng rồi. Trứng, ấu trùng, nhộng, con trưởng thành: bốn chặng, giống con bướm.
explanation_wrong.en: The order is egg, larva, pupa, then adult ladybird.
explanation_wrong.vi: Thứ tự là trứng, ấu trùng, nhộng, rồi bọ rùa trưởng thành.
> DOK 2: áp kiểu bốn chặng (đoạn ba) vào một loài mới, format bắt buộc của chủ đề. Bốn thẻ ảnh chụp cận ngoài trời, khung vuông một trên một (khung `order_item`). Ảnh đã chọn (designer 04/12): ấu trùng, nhộng, con trưởng thành cùng loài bọ rùa châu Á (*Harmonia axyridis*); chùm trứng trên lá mận không ghi loài, nên chữ chỉ nói "ladybird" chung, không nói cùng loài. Ấu trùng bọ rùa trông không giống bọ rùa: bé phải nhớ kiểu bốn chặng. Khác chuỗi Chơi (chuồn chuồn, không nhộng). Hình câu hỏi là ảnh đoạn một; app ẩn.
> [CẦN KIỂM] Bọ rùa: trứng vàng xếp chùm dưới lá → ấu trùng đen có gai, chấm cam → nhộng bám trên lá → bọ rùa trưởng thành. Nguồn (chưa mở): Natural History Museum (London), "Ladybird life cycle"; Royal Horticultural Society, "Ladybirds".

#### item q3_eggs
label.en: Eggs
label.vi: Trứng
image.brief: [ảnh] Một chùm trứng bọ rùa nhỏ màu vàng đứng sát nhau trên lá (ảnh đã chọn: lá mận, loài bọ rùa không ghi), chụp cận (Commons CC0, CC BY). Không tay, không chữ. Thẻ vuông theo khung app. Từ khoá tìm ảnh (EN): ladybird eggs under leaf
image.alt.en: A cluster of tiny yellow eggs on a leaf
image.alt.vi: Một chùm trứng nhỏ màu vàng trên lá

#### item q3_larva
label.en: Larva
label.vi: Ấu trùng
image.brief: [ảnh] Một ấu trùng bọ rùa thân dài, màu đen xám có gai và chấm cam, bò trên lá (Commons CC0, CC BY); đúng ấu trùng bọ rùa. Không tay, không chữ. Từ khoá tìm ảnh (EN): ladybird larva on leaf
image.alt.en: A spiky dark larva with orange spots
image.alt.vi: Ấu trùng sẫm màu có gai và chấm cam

#### item q3_pupa
label.en: Pupa
label.vi: Nhộng
image.brief: [ảnh] Một nhộng bọ rùa màu cam đốm đen bám trên mặt lá, chụp cận (Commons CC0, CC BY). Không tay, không chữ. Từ khoá tìm ảnh (EN): ladybird pupa on leaf
image.alt.en: An orange and black pupa stuck to a leaf
image.alt.vi: Một cái nhộng màu cam đốm đen bám trên lá

#### item q3_adult
label.en: Adult
label.vi: Con trưởng thành
image.brief: [ảnh] Một con bọ rùa đỏ chấm đen đậu trên lá xanh, chụp cận (Commons CC0, CC BY); ảnh đã chọn là bọ rùa châu Á *Harmonia axyridis*, cùng loài với ấu trùng và nhộng. Không tay, không chữ. Từ khoá tìm ảnh (EN): Harmonia axyridis ladybird on leaf
image.alt.en: A red ladybird with black spots on a leaf
image.alt.vi: Con bọ rùa đỏ chấm đen trên lá

### q4
id: 0c5746a9-2d2d-42f0-aefa-c08a4869e46c
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these insects go through a pupa stage?
prompt.vi: Những côn trùng nào dưới đây có trải qua chặng nhộng?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: A young grasshopper with no wings on a leaf
image.alt.vi: Châu chấu non chưa có cánh đậu trên lá
hint.en: Do the young look like the adults, or completely different?
hint.vi: Con non trông giống con lớn, hay khác hẳn?
explanation_correct.en: Yes. Bees, mosquitoes and moths all have a pupa. Grasshoppers and shield bugs do not.
explanation_correct.vi: Đúng rồi. Ong, muỗi và bướm đêm đều có chặng nhộng. Châu chấu và bọ xít thì không.
explanation_wrong.en: Three are right: bee, mosquito and moth. Their larvae look nothing like adults.
explanation_wrong.vi: Ba con đúng: ong, muỗi và bướm đêm. Ấu trùng của chúng khác hẳn con lớn.
> DOK 2: phân loại năm loài theo hai kiểu vòng đời (đoạn ba, năm). `multi_choice` ba đáp án đúng (`_topic.md`: bài 2 hai, bài 3 ba). Năm ảnh chụp cận con trưởng thành trên nền cây cỏ, cùng khung. Ba đáp án đúng khác nhau rõ (ong vàng đen trên hoa, muỗi mảnh đậu trên mặt nước, bướm đêm nâu trên vỏ cây). Hình câu hỏi là ảnh đoạn năm; app ẩn.
> [CẦN KIỂM] Ong, muỗi (bọ gậy, quăng), bướm đêm: biến thái hoàn toàn. Châu chấu, bọ xít: biến thái không hoàn toàn. Nguồn (chưa mở): Natural History Museum (London), "What is metamorphosis?".

#### option q4_bee
correct: true
label.en: Honeybee
label.vi: Ong mật
image.brief: [ảnh] Một con ong mật đậu trên bông hoa, chụp cận (Commons CC0, CC BY; USDA phạm vi công cộng). Không tay, không thùng ong có chữ, không chữ. Từ khoá tìm ảnh (EN): honeybee on flower close up
image.alt.en: A honeybee resting on a flower
image.alt.vi: Con ong mật đậu trên bông hoa

#### option q4_mosquito
correct: true
label.en: Mosquito
label.vi: Con muỗi
image.brief: [ảnh] Một con muỗi đậu trên mặt nước (ảnh đã chọn: muỗi đực *Culex*), chụp cận (Commons CC0, CC BY; CDC phạm vi công cộng). **Không** đậu trên da người, không máu, không tay, không chữ. Từ khoá tìm ảnh (EN): mosquito resting on leaf
image.alt.en: A thin mosquito resting on the water
image.alt.vi: Con muỗi mảnh đậu trên mặt nước

#### option q4_moth
correct: true
label.en: Moth
label.vi: Bướm đêm
image.brief: [ảnh] Một con bướm đêm nâu xám đậu trên vỏ cây, cánh xoè phẳng, chụp cận (Commons CC0, CC BY). Không tay, không bóng đèn, không chữ. Từ khoá tìm ảnh (EN): moth resting on tree bark
image.alt.en: A brown moth resting on tree bark
image.alt.vi: Con bướm đêm nâu đậu trên vỏ cây

#### option q4_grasshopper
correct: false
feedback.en: Young grasshoppers are nymphs. They look like small adults, so there is no pupa.
feedback.vi: Châu chấu non là thiếu trùng. Chúng trông như con lớn thu nhỏ, nên không có nhộng.
label.en: Grasshopper
label.vi: Châu chấu
image.brief: [ảnh] Một con châu chấu trưởng thành có cánh đầy đủ đậu trên cọng cỏ, nhìn nghiêng (Commons CC0, CC BY); khác ảnh châu chấu non đoạn năm. Không tay, không chữ. Từ khoá tìm ảnh (EN): adult grasshopper on grass stem
image.alt.en: A grown grasshopper on a grass stem
image.alt.vi: Châu chấu trưởng thành đậu trên cọng cỏ

#### option q4_shield_bug
correct: false
feedback.en: Shield bug nymphs look like small adults. They shed their skin, with no pupa.
feedback.vi: Bọ xít non trông như bọ xít lớn thu nhỏ. Chúng lột xác, không có nhộng.
label.en: Shield bug
label.vi: Bọ xít
image.brief: [ảnh] Một con bọ xít xanh hình khiên đậu trên lá, chụp cận (Commons CC0, CC BY). Không tay, không chữ. Từ khoá tìm ảnh (EN): green shield bug on leaf
image.alt.en: A green shield-shaped bug on a leaf
image.alt.vi: Con bọ xít xanh hình khiên trên lá

### q5
id: a2df8a1b-c938-47e7-85ce-c1137e9ef8ee
format: single_choice
version: 1
dok: 3
prompt.en: A scientist finds an empty pupa case on a twig. What does this tell her?
prompt.vi: Một nhà khoa học tìm thấy một vỏ nhộng rỗng trên cành cây. Điều này cho cô biết gì?
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung ngang 4:3, nền kem: một cành cây nhỏ nằm ngang, treo dưới cành là một vỏ nhộng rỗng màu nâu nhạt, đầu vỏ tách mở. Không con vật, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): empty pupa case hanging on twig illustration
image.alt.en: An empty case hanging from a twig
image.alt.vi: Một cái vỏ rỗng treo dưới cành cây
hint.en: Which kind of life cycle has a pupa in it?
hint.vi: Kiểu vòng đời nào có chặng nhộng?
explanation_correct.en: Yes. Only insects with four stages make a pupa. One grew up here.
explanation_correct.vi: Đúng rồi. Chỉ côn trùng có bốn chặng mới làm nhộng. Đã có một con lớn lên ở đây.
explanation_wrong.en: The answer is an insect with four stages. Only they make a pupa.
explanation_wrong.vi: Đáp án là một côn trùng có bốn chặng. Chỉ chúng mới làm nhộng.
> DOK 3 "bằng chứng nào cho biết": suy từ một dấu vết (vỏ nhộng) ra kiểu vòng đời (đoạn ba, bốn, năm). Bốn lựa chọn giấy cắt cùng nền kem, cùng cành cây nhỏ, mỗi hình một con vật đậu trên cành. Hình câu hỏi là hình mới (vỏ nhộng); app ẩn, `alt` không nói tên con vật.

#### option q5_four
correct: true
label.en: An insect with four life stages grew here
label.vi: Một côn trùng có bốn chặng đã lớn lên ở đây
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung dọc 4:5, nền kem, cùng cành cây: một con bướm cánh cam đậu trên cành. Bốn lựa chọn cùng cành, cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): butterfly perched on twig illustration
image.alt.en: A butterfly perched on a twig
image.alt.vi: Con bướm đậu trên cành cây

#### option q5_dragonfly
correct: false
feedback.en: Dragonflies have no pupa. They leave an empty nymph skin instead.
feedback.vi: Chuồn chuồn không có nhộng. Chúng chỉ để lại lớp vỏ thiếu trùng rỗng.
label.en: A dragonfly grew up here
label.vi: Một con chuồn chuồn đã lớn lên ở đây
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền, cùng cành cây: một chuồn chuồn xanh lam đậu trên cành. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dragonfly perched on twig illustration
image.alt.en: A dragonfly perched on a twig
image.alt.vi: Con chuồn chuồn đậu trên cành cây

#### option q5_frog
correct: false
feedback.en: Frogs are amphibians. A tadpole changes in the water, not in a pupa.
feedback.vi: Ếch là lưỡng cư. Nòng nọc đổi hình dưới nước, không ở trong nhộng.
label.en: A frog grew up here
label.vi: Một con ếch đã lớn lên ở đây
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền, cùng cành cây: một con ếch xanh nhỏ ngồi trên cành. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): small frog sitting on twig illustration
image.alt.en: A small frog sitting on a twig
image.alt.vi: Con ếch nhỏ ngồi trên cành cây

#### option q5_grasshopper
correct: false
feedback.en: Grasshoppers grow as nymphs and shed their skin. They never make a pupa.
feedback.vi: Châu chấu lớn lên ở dạng thiếu trùng và lột xác. Chúng không bao giờ làm nhộng.
label.en: A grasshopper grew up here
label.vi: Một con châu chấu đã lớn lên ở đây
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền, cùng cành cây: một con châu chấu xanh đậu trên cành. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): grasshopper perched on twig illustration
image.alt.en: A grasshopper perched on a twig
image.alt.vi: Con châu chấu đậu trên cành cây

### q6
id: c3e5b942-e410-4708-9e07-e540d4cd865c
format: true_false
version: 1
dok: 3
misconception: every_insect_has_pupa
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Every insect changes inside a pupa, just like a butterfly.
statement.vi: Côn trùng nào cũng đổi hình bên trong một cái nhộng, giống con bướm.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Một con chuồn chuồn ngô trưởng thành đậu trên ngọn cỏ hay cành khô bên ao, cánh xoè, chụp cận (Commons CC0, CC BY); khác ảnh `read_p4`. Không cặp đôi, không tay, không chữ. Từ khoá tìm ảnh (EN): dragonfly perched on stem wings spread
image.alt.en: A dragonfly resting with its wings spread
image.alt.vi: Con chuồn chuồn đậu, cánh xoè rộng
hint.en: Think about where a dragonfly spends its young life.
hint.vi: Em nghĩ xem chuồn chuồn sống thời còn non ở đâu.
explanation_correct.en: Some insects, like dragonflies and grasshoppers, have no pupa. Their young are called nymphs.
explanation_correct.vi: Có côn trùng không có giai đoạn nhộng, như chuồn chuồn và châu chấu. Con non của chúng gọi là thiếu trùng.
explanation_wrong.en: It is false. A dragonfly nymph turns straight into an adult, with no pupa.
explanation_wrong.vi: Câu này sai. Thiếu trùng chuồn chuồn lớn thẳng thành con trưởng thành, không qua nhộng.
feedback_true.en: A dragonfly nymph climbs a stem and the adult breaks out. There is no pupa.
feedback_true.vi: Thiếu trùng chuồn chuồn bò lên thân cây rồi con trưởng thành chui ra. Không có nhộng.
> DOK 3: bắt lỗi lời Na (ý sai `every_insect_has_pupa`). Câu `statement` mười từ. `explanation_correct` đứng một mình (thẻ ôn), đúng câu `correction` ở `_topic.md`. Ảnh chuồn chuồn trưởng thành: tả con vật được nói tới, không tả chặng thiếu trùng.

## Câu hỏi mở

> Câu so sánh (DOK 3), nối ý chính hai và ba. Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: fa4c5529-35ca-4a08-bd0e-656bb55cec2d
type: open_response
version: 1
dok: 3
prompt.en: How is a dragonfly's life cycle different from a butterfly's?
prompt.vi: Vòng đời con chuồn chuồn khác vòng đời con bướm thế nào?
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung ngang 5:2, hai nửa cạnh nhau cùng nền kem: nửa trái con bướm cánh cam đậu cạnh vỏ nhộng rỗng trên cành; nửa phải con chuồn chuồn xanh lam đậu trên thân cỏ cạnh lớp vỏ thiếu trùng rỗng, mặt ao phía dưới. Không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): butterfly with empty pupa and dragonfly with empty nymph skin illustration
image.alt.en: A butterfly by its pupa, a dragonfly by its skin
image.alt.vi: Con bướm cạnh vỏ nhộng, chuồn chuồn cạnh lớp vỏ cũ
hints.1.en: Count the stages in each life cycle.
hints.1.vi: Em đếm số chặng trong mỗi vòng đời.
hints.2.en: Where does each young insect live, and how does it grow?
hints.2.vi: Mỗi côn trùng non sống ở đâu, và lớn lên thế nào?
sample.en: A butterfly has four stages: egg, larva, pupa and adult. A dragonfly has only three, with no pupa. Its nymph lives underwater and grows by shedding its skin.
sample.vi: Con bướm có bốn chặng: trứng, ấu trùng, nhộng và con trưởng thành. Chuồn chuồn chỉ có ba chặng, không có nhộng. Thiếu trùng của nó sống dưới nước và lớn lên bằng cách lột xác.
> Câu hỏi mười từ; câu mẫu hai mươi chín từ (giới hạn bốn mươi). Ý chấm bốn, bốn, bốn từ.

#### point open_four
text.en: Butterfly has four stages
text.vi: Bướm có bốn chặng

#### point open_no_pupa
text.en: Dragonfly has no pupa
text.vi: Chuồn chuồn không có nhộng

#### point open_nymph
text.en: Nymph sheds its skin
text.vi: Thiếu trùng lột xác để lớn

## Từ vựng

> Bốn từ core (metamorphosis, larva, pupa, nymph), cả bốn in đậm một lần ở phần Đọc. Không lặp từ core đã học (`tadpole`, `caterpillar`, `butterfly`, `insect`, `amphibian`).

### metamorphosis
id: 44072974-3edf-4322-9872-410ff33c5116
tier: core
term.en: metamorphosis
term.vi: biến thái
example.en: A tadpole goes through metamorphosis to become a frog.
example.vi: Nòng nọc trải qua biến thái để thành con ếch.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: A young frog with a short tail on a rock
image.alt.vi: Ếch con còn đuôi ngắn ngồi trên hòn đá

### larva
id: 153abb24-ab95-47c8-9914-d51be112bf48
tier: core
term.en: larva
term.vi: ấu trùng
example.en: A mosquito larva wriggles in still water.
example.vi: Ấu trùng muỗi (bọ gậy) ngoe nguẩy trong nước đọng.
image.brief: Dùng lại hình `q1`.
image.alt.en: A striped caterpillar crawling on a leaf
image.alt.vi: Con sâu sọc bò trên lá

### pupa
id: 745c6804-6094-4913-9646-c6905786a28a
tier: core
term.en: pupa
term.vi: nhộng
example.en: A ladybird pupa sticks to a leaf until the adult comes out.
example.vi: Nhộng bọ rùa bám trên lá tới khi con trưởng thành chui ra.
image.brief: Dùng lại hình `q3_pupa`.
image.alt.en: An orange and black pupa stuck to a leaf
image.alt.vi: Một cái nhộng màu cam đốm đen bám trên lá

### nymph
id: 5e8cbe0c-f0a9-4e79-b504-fcd78f12ddde
tier: core
term.en: nymph
term.vi: thiếu trùng
example.en: A dragonfly nymph can live underwater for years.
example.vi: Thiếu trùng chuồn chuồn có thể sống dưới nước nhiều năm.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A dragonfly nymph on the bottom of a pond
image.alt.vi: Thiếu trùng chuồn chuồn dưới đáy ao
> [CẦN KIỂM] Thuật ngữ VI "thiếu trùng" (`_topic.md` key `every_insect_has_pupa`); PM chốt, nghe thử TTS.

## Thưởng

### mayfly
id: 8f2015ea-4a86-4a1d-969c-1cf487bc1f1b
set: new_life
rarity: common
name.en: Mayfly
name.vi: Phù du
tag.en: Years underwater, one day in the air
tag.vi: Nhiều năm dưới nước, một ngày trên không
fact.en: A mayfly nymph may live underwater for a year or more. The flying adult often lives just one day.
fact.vi: Thiếu trùng phù du có thể sống dưới nước một năm hay lâu hơn. Phù du trưởng thành biết bay thường chỉ sống một ngày.
image.brief: [ảnh] Một con phù du trưởng thành (cánh trong dựng đứng, hai ba sợi đuôi dài) đậu trên lá hay cọng cỏ ven sông (ảnh đã chọn: phù du trên lá nho, NPS phạm vi công cộng), cắt vuông (Commons CC0, CC BY, **không** CC BY-SA); đúng loài phù du, không nhầm chuồn chuồn kim. Không tay, không chữ. Từ khoá tìm ảnh (EN): mayfly adult long tails leaf
image.alt.en: A mayfly with upright wings and long tails
image.alt.vi: Con phù du cánh dựng đứng, đuôi dài
> [CẦN KIỂM] Thiếu trùng phù du sống dưới nước vài tháng tới hai, ba năm tuỳ loài; phù du trưởng thành không ăn, thường sống vài giờ tới một hai ngày. Nguồn (chưa mở): Natural History Museum (London), "Mayflies"; Encyclopaedia Britannica, "Mayfly". `fact` thẻ không trùng đoạn đọc (đoạn không nói phù du).

## Ghi chú cho hoạ sĩ

- **Ảnh thật (mười chín):** w1 ếch ở mép ao; `read_p1` trứng ếch; `read_p3` bướm chui ra khỏi nhộng; `read_p4` thiếu trùng chuồn chuồn ngô dưới nước; `read_p5` châu chấu non không cánh; q1 sâu bướm; ba thẻ q2 mới (đàn chim chữ V, con vật ngủ đông, hạt nảy mầm); bốn thẻ q3 bọ rùa (trứng trên lá mận không ghi loài; ấu trùng, nhộng, con trưởng thành cùng loài bọ rùa châu Á); năm lựa chọn q4 (ong mật, muỗi đực đậu trên mặt nước, không đậu trên da, bướm đêm, châu chấu trưởng thành, bọ xít); q6 chuồn chuồn trưởng thành; thẻ thưởng phù du. Đúng loài, đúng giai đoạn (luật khung 10): thiếu trùng chuồn chuồn ngô không nhầm phù du, cà cuống; châu chấu non chưa có cánh. Không tay, không chữ, không cặp côn trùng ghép đôi.
- **Giấy cắt style E (SK-106):** `read_p2` ếch con còn đuôi ngắn ngồi trên hòn đá giữa ao (không có ảnh hợp giấy phép; từ `metamorphosis` dùng lại); bốn lựa chọn w2 (cùng tổ cỏ); ba `think` cùng góc ao; nền và năm thẻ Chơi (cùng góc ao, chuồn chuồn xanh lam một con); hình câu q5 (vỏ nhộng rỗng) và bốn lựa chọn q5 (cùng cành cây); câu hỏi mở. Không mũi tên, không chữ, không số.
- **Chuỗi cùng cảnh (luật khung 8):** ba `think` và năm thẻ Chơi cùng góc ao; bốn lựa chọn q5 cùng cành; bốn thẻ q3 bọ rùa (ba thẻ sau cùng loài, thẻ trứng không ghi loài).
- **Ảnh thật: mười chín (mười tám ảnh mới; `q2_metamorphosis` dùng lại `read_p3`). Hình vẽ (giấy cắt) mới: hai mươi** (`read_p2`; bốn w2; ba `think`; nền và năm thẻ Chơi; hình câu và bốn lựa chọn q5; câu hỏi mở). Mượn bài khác: không.
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu q2 (ẩn), hình câu q3 (ẩn) | 3 |
| `read_p2` | đoạn hai, từ `metamorphosis` | 2 |
| `read_p3` | đoạn ba, thẻ q2 `q2_metamorphosis` | 2 |
| `read_p4` | đoạn bốn, hình câu w2 (ẩn), từ `nymph` | 3 |
| `read_p5` | đoạn năm, hình câu q4 (ẩn) | 2 |
| `q1` | hình câu q1 (hiện), từ `larva` | 2 |
| `q3_pupa` | thẻ q3, từ `pupa` | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: w1 ếch, bốn lựa chọn w2, `q1` sâu bướm, bốn thẻ q2, bốn thẻ q3, năm lựa chọn q4, bốn lựa chọn q5, q6 chuồn chuồn. Không ảnh nào hiện hai lần; không ảnh nào vừa là lựa chọn vừa là thẻ; hình câu không trùng thẻ hay lựa chọn của chính câu.
- **Đã chọn (designer 04/12):** thiếu trùng chuồn chuồn ngô là ảnh thật; bộ bọ rùa: ba chặng sau cùng loài, trứng không ghi loài (chữ chỉ nói "ladybird" chung, không đổi); phù du trưởng thành trên lá nho (NPS).

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` (w1, ôn `lon-len/con-vat-doi-hinh-dang`), `single_choice` (w2, ôn `vong-doi-va-sinh-san/vong-doi-cua-chim`, cần `id` bài 2 trước). Đọc: `read_passage` (năm đoạn, `stop.after: 3`, ba `think`, không `fact`, bốn từ in đậm), `word_list` (bốn từ core). Chơi: `arrange_board` `cycle` (năm ô, `fixed: arrange_s1`, bốn thẻ bé đặt, `background_image` năm trên sáu). Không Thí nghiệm. Quiz: `true_false` ×2 (q6 lời Na), `fill_blank_bank` (bốn thẻ), `order_sequence` (bốn thẻ), `multi_choice` (năm lựa chọn, ba đúng), `single_choice` (q5). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `mayfly` (common, bộ `new_life`).
- **Tham chiếu:** `misconception: every_insect_has_pupa` (q6) → `_topic.md`. Không mượn hình bài khác.
- **Bold:** bốn từ đúng dạng (`**Metamorphosis**` viết hoa đầu câu, `**larva**`, `**pupa**`, `**nymph**`).
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 41 · 45 · 43 · 43 · 39 = 211; câu Dừng lại nghĩ mười hai; câu hỏi mở 10; câu mẫu 29; ý dài nhất 4. Câu EN dài nhất mười ba từ (đoạn bốn câu bốn, câu q5 `prompt`). Mục tiêu chín từ.
- **Giọng đọc:** VI không chữ số; nghe thử "biến thái", "ấu trùng", "nhộng", "thiếu trùng", "lột xác", "bọ gậy", "phù du", "bọ xít", "sâu bột". EN nghe thử "metamorphosis", "larva", "larvae", "pupa", "nymph", "mealworm".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** metamorphosis, larva, larvae, pupa, nymph, gills, lungs, mealworm, beetle, mosquito, moth, shield bug, mayfly, hibernation, germination, migration.
