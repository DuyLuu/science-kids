---
id: 35df83b7-5f23-4625-a11a-153ec52bf436
topic: vong-doi-va-sinh-san
slug: con-vat-mang-thai-bao-lau
order: 4
stage: core
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: spectrum
---

## Tiêu đề
en: How long are animals pregnant?
vi: Con vật mang thai bao lâu?
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (`reproduction-and-life-cycles-animals` bài 4).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-106, ngày 04/12/2026, người A. Mọi dòng `id:` để trống; dev chạy `ids` sau bài 1, 2 (w1 ôn bài 1, w2 ôn bài 2).

## Mục tiêu
en: I can use data to compare how long animals are pregnant.
vi: Em dùng số liệu để so sánh thời gian mang thai của các con vật.
> Mười một từ EN. G1–G5: hiện tượng chung của loài thú. Ví dụ chuột nhắt, mèo, bò, hươu cao cổ, voi châu Phi, linh dương đầu bò, chó, cừu, ngựa, tê giác, ngựa vằn, thỏ, ô-pốt; không ví dụ nào chỉ có ở Việt Nam.
> Phù hợp tuổi (ticket SK-106): **không** ví dụ người, không cột người trong biểu đồ, không nói mang thai ở người. "Pregnant" chỉ nói về con vật; hình con vật mang thai là dáng mẹ bụng tròn với bóng con non mờ, không cơ quan.
> Kỹ năng Scientist: đọc biểu đồ cột (câu q4 `picture_bar_chart`), xếp trục ngắn → dài (Chơi), tìm quy luật (con to mang thai lâu) và lý do (câu q5).
> Ranh giới: bài 1 đã nói con non lớn trong bụng mẹ (không số liệu); bài này thêm số tháng, chữ `gestation`, `pregnant`, và nối với bài 2 (chim non yếu ớt hay tự đi ngay): con non của thú cũng vậy.

## Ý chính
1.en: Gestation is the time a baby grows inside its mother.
1.vi: Thời gian mang thai là khoảng thời gian con non lớn trong bụng mẹ.
2.en: Bigger mammals are usually pregnant for longer.
2.vi: Thú càng to thường mang thai càng lâu.
3.en: Some newborn mammals can stand and walk within an hour.
3.vi: Có con thú mới sinh đã đứng và đi được trong vòng một giờ.
> Từ cụ thể tới trừu tượng: một khoảng thời gian có tên → quy luật theo cỡ con vật → hệ quả cho con non. Câu EN mười, bảy, mười từ.
> Ghép ý chính với đoạn đọc (máy so câu đầu mỗi đoạn; đếm tay): ý một ↔ đoạn hai (trùng nguyên câu); ý hai ↔ đoạn ba (trùng nguyên câu); ý ba ↔ đoạn bốn (trùng nguyên câu). Câu đầu đoạn một, năm không chung từ nào với ba ý chính.

## Khởi động

> Hai câu, khác dạng: w1 `true_false` ôn bài 1 (thú có túi; nền cho thẻ thưởng ô-pốt), w2 `single_choice` ôn bài 2 (chim sẻ non trụi lông được bố mẹ mớm; nền cho đoạn bốn, năm). DOK một.

### w1
id: 13391713-5c6b-4fd7-84a8-c60ed331d466
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: vong-doi-va-sinh-san/vong-doi-dong-vat-co-vu
prompt.en: A kangaroo is born tiny and keeps growing in its mother's pouch.
prompt.vi: Chuột túi sinh ra rất nhỏ và lớn tiếp trong túi của mẹ.
image.brief: [ảnh] Một con chuột túi trưởng thành đứng trên đồng cỏ khô, nhìn nghiêng, không thấy con non, không thấy rõ túi (Commons CC0, CC BY); khác ảnh đoạn bốn bài 1. Không người, không hàng rào vườn thú, không chữ. Từ khoá tìm ảnh (EN): kangaroo standing dry grassland
image.alt.en: A kangaroo standing on dry grass
image.alt.vi: Con chuột túi đứng trên cỏ khô
answer: true
hint.en: Remember the young kangaroo peeking out of its mother.
hint.vi: Em nhớ lại chuột túi con thò đầu ra khỏi người mẹ.
explanation_correct.en: Yes. Kangaroos are marsupials. The tiny baby drinks milk in the pouch for months.
explanation_correct.vi: Đúng rồi. Chuột túi là thú có túi. Con non bé xíu bú sữa trong túi suốt nhiều tháng.
explanation_wrong.en: It is true. A newborn kangaroo crawls into the pouch and grows there.
explanation_wrong.vi: Câu này đúng. Chuột túi mới sinh bò vào túi và lớn lên ở đó.
feedback_false.en: A kangaroo baby is about as small as a peanut when it is born.
feedback_false.vi: Chuột túi lúc mới sinh chỉ bé bằng hạt lạc.
> Ảnh chuột túi trưởng thành đứng một mình: tả con vật được hỏi, không tả bằng chứng (không thấy con trong túi).

### w2
id: 9da74c78-9d62-46ab-ad06-b22cf2b4868d
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: vong-doi-va-sinh-san/vong-doi-cua-chim
prompt.en: A sparrow chick hatches bare and blind. How does it get food?
prompt.vi: Chim sẻ non nở ra trụi lông và nhắm mắt. Nó lấy thức ăn bằng cách nào?
image.brief: Dùng lại hình `w1`.
image.alt.en: A kangaroo standing on dry grass
image.alt.vi: Con chuột túi đứng trên cỏ khô
hint.en: Think about the chicks with open beaks in the nest.
hint.vi: Em nhớ lại những chim non há mỏ trong tổ.
explanation_correct.en: Yes. Its parents bring food to the nest for weeks.
explanation_correct.vi: Đúng rồi. Chim bố mẹ mang mồi về tổ suốt nhiều tuần.
explanation_wrong.en: The answer is that its parents bring food. It cannot find food yet.
explanation_wrong.vi: Đáp án là bố mẹ mang mồi về. Nó chưa tự kiếm ăn được.
> Bốn lựa chọn giấy cắt cùng khung dọc 4:5, cùng tổ chim có chim sẻ non trụi lông. Hình câu hỏi là ảnh câu w1; app ẩn.

#### option w2_parents
correct: true
label.en: Its parents bring food
label.vi: Bố mẹ mang mồi về
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung dọc 4:5, nền kem: cái tổ có ba chim non hồng trụi lông há mỏ, một chim bố hay mẹ đậu mép tổ, mỏ ngậm con sâu nhỏ. Bốn lựa chọn cùng tổ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): parent bird feeding bare chicks in nest illustration
image.alt.en: A parent bird bringing a worm to bare chicks
image.alt.vi: Chim bố mẹ mang sâu về cho chim non trụi lông

#### option w2_milk
correct: false
feedback.en: Birds do not make milk. Only mammals do.
feedback.vi: Chim không có sữa. Chỉ loài thú mới có sữa.
label.en: It drinks its mother's milk
label.vi: Nó bú sữa mẹ
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng tổ: các chim non trụi lông, cạnh tổ một giọt sữa trắng to. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): bare chicks in nest beside milk drop illustration
image.alt.en: Bare chicks in a nest beside a drop of milk
image.alt.vi: Chim non trụi lông trong tổ cạnh giọt sữa

#### option w2_alone
correct: false
feedback.en: A blind chick with no feathers cannot leave the nest to hunt.
feedback.vi: Chim non nhắm mắt, chưa có lông thì chưa rời tổ đi kiếm ăn được.
label.en: It finds food on its own
label.vi: Nó tự đi kiếm ăn
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng tổ nhưng trống; một chim non trụi lông nằm một mình trên mặt đất dưới tổ. Không cảnh bị thương, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): bare chick alone on ground below nest illustration
image.alt.en: A bare chick alone on the ground
image.alt.vi: Chim non trụi lông nằm một mình dưới đất

#### option w2_yolk
correct: false
feedback.en: The yolk fed the chick inside the egg. After hatching, it needs more food.
feedback.vi: Noãn hoàng nuôi chim non lúc còn trong trứng. Nở rồi, nó cần thêm thức ăn.
label.en: It keeps eating the yolk
label.vi: Nó tiếp tục ăn noãn hoàng
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng tổ: chim non trụi lông cạnh nửa vỏ trứng có một ít lòng đỏ vàng bên trong. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): bare chick beside eggshell with yolk illustration
image.alt.en: A bare chick beside a half eggshell
image.alt.vi: Chim non trụi lông cạnh nửa vỏ trứng

## Đọc

> Năm đoạn, một trăm chín mươi bảy từ EN (đếm tay 04/12: bốn mươi mốt, ba mươi lăm, bốn mươi, ba mươi chín, bốn mươi hai), mỗi câu tối đa mười hai từ. Ký tự EN (bỏ `**`, đếm tay): khoảng 225 · 185 · 220 · 230 · 225. VI khoảng 240 · 205 · 240 · 250 · 245. Dưới mức 290 / 270. Máy đếm lại.
> Mạch: thú nào cũng bắt đầu trong bụng mẹ, nhưng thời gian rất khác → gọi tên: thời gian mang thai, mang thai; mèo hai tháng, bò chín tháng → con to mang thai lâu; hươu cao cổ mười lăm tháng, voi hai mươi hai tháng → có con mới sinh đứng được ngay: linh dương đầu bò, hươu cao cổ; mang thai lâu để con khoẻ trước khi ra đời → mang thai ngắn thường sinh con yếu ớt (chuột); các nhà khoa học vẽ biểu đồ để thấy quy luật.
> Dừng lại nghĩ sau đoạn ba: linh dương đầu bò con sinh ra nơi sư tử săn, vài phút sau nó làm được gì; đoạn bốn trả lời. Không chấm (D6).
> Từ in đậm: gestation, pregnant (đoạn hai), newborn, herd (đoạn bốn).
> Hình: năm ảnh thật (voi mẹ và voi con mới sinh, bò mẹ và bê, hươu cao cổ mẹ và con, đàn linh dương đầu bò có con non, chuột nhắt mới sinh trong ổ). Không cảnh sinh nở, không thú săn, không người.
> Số liệu thời gian mang thai làm tròn tới tháng (trừ chuột nhắt, tính tuần). [CẦN KIỂM] chung ở dòng `>` từng đoạn.

### read
id: 2d3fb0da-d026-4149-a430-cc93c9fcc57f
type: read_passage
version: 1
stop.after: 3
stop.question.en: A wildebeest calf is born where lions hunt. What can it do within minutes?
stop.question.vi: Linh dương đầu bò con ra đời ở nơi sư tử hay săn mồi. Chỉ vài phút sau, nó làm được gì?

#### paragraph read_p1
text.en: Mice, cats, cows and elephants all start life the same way. Each baby grows inside its mother before birth. But how long does it stay there? A mouse is born after about three weeks. An elephant calf waits almost two years!
text.vi: Chuột, mèo, bò và voi đều bắt đầu cuộc đời giống nhau. Con non nào cũng lớn trong bụng mẹ trước khi ra đời. Nhưng nó ở trong đó bao lâu? Chuột con ra đời sau khoảng ba tuần. Voi con phải chờ gần hai năm!
image.brief: [ảnh] Một voi con rất nhỏ (vài tuần tuổi) đứng sát chân voi mẹ trên đồng cỏ hay bãi sông (Commons CC0, CC BY; USFWS phạm vi công cộng); khác các ảnh voi bài 1. Ảnh đã chọn (designer 04/12): voi châu Á con đang bú mẹ ở Jim Corbett, cắt 3:2; alt giữ "beside its mother" vẫn đúng. Không người, không xe, không chữ. Từ khoá tìm ảnh (EN): newborn elephant calf beside mother
image.alt.en: A very young elephant calf beside its mother
image.alt.vi: Voi con rất nhỏ đứng cạnh voi mẹ
> Bốn mươi mốt từ. [CẦN KIỂM] Chuột nhắt mang thai khoảng mười chín tới hai mươi mốt ngày; voi châu Phi khoảng hai mươi hai tháng (khoảng sáu trăm năm mươi ngày). Nguồn (chưa mở): Animal Diversity Web, "Mus musculus", "Loxodonta africana"; San Diego Zoo Wildlife Alliance, "African elephant".

#### paragraph read_p2
text.en: **Gestation** is the time a baby grows inside its mother. While she carries the baby, the mother is **pregnant**. A cat is pregnant for about two months. A cow is pregnant for about nine months.
text.vi: Thời gian mang thai là khoảng thời gian con non lớn trong bụng mẹ. Trong lúc mang con non, con mẹ đang có thai. Mèo mang thai khoảng hai tháng. Bò mang thai khoảng chín tháng.
image.brief: [ảnh] Một con bò mẹ đứng trên đồng cỏ, bê con nhỏ đứng sát bên (Commons CC0, CC BY); khác ảnh bò câu w2 bài 1. Không người, không thẻ tai có chữ, không hàng rào có biển, không chữ. Từ khoá tìm ảnh (EN): cow with young calf pasture
image.alt.en: A cow and her young calf in a field
image.alt.vi: Bò mẹ và bê con trên đồng cỏ
> Ba mươi lăm từ. "Gestation" là thuật ngữ; VI dùng "thời gian mang thai" ([CẦN KIỂM] PM chốt, có sách dùng "thời kì mang thai").
> [CẦN KIỂM] Mèo nhà mang thai khoảng sáu mươi ba tới sáu mươi lăm ngày; bò khoảng hai trăm tám mươi ba ngày. Nguồn (chưa mở): Encyclopaedia Britannica, "Gestation"; Merck Veterinary Manual, "Reproductive cycle and gestation periods".

#### paragraph read_p3
text.en: Bigger mammals are usually pregnant for longer. A big body takes more time to build. A giraffe is pregnant for about fifteen months. An African elephant takes about twenty-two months. That is the longest of any mammal.
text.vi: Thú càng to thường mang thai càng lâu. Một cơ thể to cần nhiều thời gian hơn để lớn. Hươu cao cổ mang thai khoảng mười lăm tháng. Voi châu Phi mang thai khoảng hai mươi hai tháng. Đó là lâu nhất trong các loài thú.
image.brief: [ảnh] Một hươu cao cổ mẹ đứng trên xa-van, hươu cao cổ con đứng cạnh, thấy cả hai từ đầu tới chân (Commons CC0, CC BY). Không người, không xe, không hàng rào, không chữ. Từ khoá tìm ảnh (EN): giraffe mother and calf savanna
image.alt.en: A giraffe mother and her calf on the savanna
image.alt.vi: Hươu cao cổ mẹ và con trên xa-van
> Bốn mươi từ. "Usually" quan trọng: quy luật có ngoại lệ (cá voi xanh to nhất nhưng mang thai khoảng mười một tháng; không nói trong chữ cho trẻ).
> [CẦN KIỂM] Hươu cao cổ mang thai khoảng mười bốn tới mười lăm tháng (khoảng bốn trăm năm mươi ngày); voi châu Phi khoảng hai mươi hai tháng, dài nhất trong các loài thú. Nguồn (chưa mở): Smithsonian's National Zoo, "Giraffe"; Guinness World Records, "Longest gestation for a mammal"; Encyclopaedia Britannica, "Gestation".

#### think read_think_run
label.en: Stand up and run
label.vi: Đứng dậy và chạy
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung tròn trên nền giấy điệp: đồng cỏ vàng, một linh dương đầu bò con đang chạy cạnh chân mẹ. Ba lựa chọn cùng khung, cùng đồng cỏ. Không sư tử, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): wildebeest calf running beside mother illustration
image.alt.en: A wildebeest calf running beside its mother
image.alt.vi: Linh dương đầu bò con chạy cạnh mẹ

#### think read_think_sleep
label.en: Only lie still and sleep
label.vi: Chỉ nằm yên và ngủ
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung: linh dương đầu bò con nằm cuộn ngủ trên cỏ, mẹ đứng cạnh. Không sư tử, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): wildebeest calf lying asleep in grass illustration
image.alt.en: A wildebeest calf lying asleep in the grass
image.alt.vi: Linh dương đầu bò con nằm ngủ trên cỏ

#### think read_think_pouch
label.en: Climb into a pouch
label.vi: Bò vào một cái túi
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung: một chiếc túi giấy nâu mở miệng nằm trên cỏ cạnh linh dương đầu bò con. Không sư tử, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): calf beside open pouch shape illustration
image.alt.en: A calf next to an open pouch shape
image.alt.vi: Con non đứng cạnh một chiếc túi mở
> Câu hỏi mười bốn từ (hai câu); lựa chọn dài nhất năm từ. Ba hình là kết quả, không chấm; đoạn bốn trả lời. Sư tử chỉ có trong chữ, không trong hình (An toàn `_topic.md`).

#### paragraph read_p4
text.en: Some **newborn** mammals can stand and walk within an hour. A wildebeest calf stands within minutes and soon runs with its **herd**. Giraffe calves stand up within about an hour. A long gestation lets them grow strong before birth.
text.vi: Có con thú mới sinh đã đứng và đi được trong vòng một giờ. Linh dương đầu bò con đứng dậy chỉ sau vài phút và sớm chạy theo đàn. Hươu cao cổ con đứng được sau khoảng một giờ. Mang thai lâu giúp con non lớn khoẻ trước khi ra đời.
image.brief: [ảnh] Một đàn linh dương đầu bò đi hay chạy trên đồng cỏ, giữa đàn có vài con non lông nâu nhạt (Commons CC0, CC BY). Không sư tử, không xác, không người, không xe, không chữ. Từ khoá tìm ảnh (EN): wildebeest herd with calves grassland
image.alt.en: A wildebeest herd with young calves on the grassland
image.alt.vi: Đàn linh dương đầu bò có con non trên đồng cỏ
> Ba mươi chín từ. Đoạn bác ý sai `every_newborn_helpless`. Nối bài 2 (vịt con nở ra đã đi được).
> [CẦN KIỂM] Linh dương đầu bò con đứng trong khoảng ba tới bảy phút, chạy theo đàn trong vài giờ đầu; hươu cao cổ con đứng trong khoảng một giờ; thú có con non "sẵn sàng" thường mang thai lâu so với cỡ cơ thể. Nguồn (chưa mở): National Geographic, "Wildebeest"; Smithsonian's National Zoo, "Giraffe"; Encyclopaedia Britannica, "Precocial and altricial".

#### paragraph read_p5
text.en: Short gestations often mean helpless babies. Newborn mice are pink and blind, and they cannot walk. They stay safe in a nest for weeks. Scientists put gestation times into charts. Then patterns like these are easy to spot.
text.vi: Mang thai ngắn thường sinh ra con non yếu ớt. Chuột nhắt mới sinh da hồng, nhắm mắt và chưa biết đi. Chúng nằm an toàn trong ổ suốt nhiều tuần. Các nhà khoa học đưa thời gian mang thai vào biểu đồ. Nhờ vậy, những quy luật như thế này dễ thấy hơn.
image.brief: [ảnh] Một ổ chuột nhắt mới sinh da hồng, mắt nhắm, nằm sát nhau trong ổ bông vụn (ảnh đã chọn; Commons CC0, CC BY). Không tay, không lồng nuôi, không chuột mẹ đang cho bú, không chữ. Từ khoá tìm ảnh (EN): newborn mice pink nest
image.alt.en: Pink, newborn mice huddled in a nest
image.alt.vi: Chuột nhắt mới sinh da hồng nằm sát nhau trong ổ
> Bốn mươi hai từ. "Often" quan trọng (có thú mang thai ngắn mà con non lông đủ, như chuột lang). Câu cuối giới thiệu biểu đồ của câu q4.
> [CẦN KIỂM] Chuột nhắt sơ sinh không lông, nhắm mắt khoảng hai tuần, cai sữa khoảng ba tuần tuổi. Nguồn (chưa mở): Animal Diversity Web, "Mus musculus".

### new_words
id: 4ad3c9f0-90fb-4072-89ae-701bc1d95860
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: gestation, pregnant, newborn, herd

## Chơi

> Trục `arrange_board` / `axis` (khớp `thinking_tool: spectrum`): thời gian mang thai từ ngắn tới dài, ý chính hai. Năm ô **không ô mốc**, bé đặt cả năm thẻ: chuột nhắt → mèo → bò → hươu cao cổ → voi. Hai nhãn đầu trục, không số đo (số nằm trong đoạn đọc một tới ba). Chế độ `check_all`. Bậc 2: `axis` không mốc.
> Năm thẻ ảnh chụp vuông một trên một, mỗi thẻ một con vật trưởng thành (hươu cao cổ, voi, bò có thể kèm con non như ảnh đoạn đọc). Nhãn là tên con vật. Bé xếp bằng số đã đọc hay bằng quy luật "to thì lâu".
> Khác Chơi bài 3 (`cycle`). Bài 2 cũng là `axis` nhưng không liền kề; bài 2 có ô mốc (bậc 1), bài này không mốc (bậc 2).
> [CẦN KIỂM] Thứ tự đúng: chuột nhắt (khoảng ba tuần) < mèo (khoảng hai tháng) < bò (khoảng chín tháng) < hươu cao cổ (khoảng mười lăm tháng) < voi châu Phi (khoảng hai mươi hai tháng). Nguồn như đoạn một tới ba.

### arrange
id: 210e0bc2-e83f-4a57-bb45-0162a245dc3a
type: arrange_board
version: 1
layout: axis
prompt.en: Line up these mammals from the shortest pregnancy to the longest.
prompt.vi: Em xếp các con thú này từ mang thai ngắn nhất tới dài nhất.
axis.low.en: Shorter pregnancy
axis.low.vi: Mang thai ngắn hơn
axis.high.en: Longer pregnancy
axis.high.vi: Mang thai dài hơn
messages.start.en: Think about the numbers you read, or about each animal's size.
messages.start.vi: Em nhớ lại những con số vừa đọc, hay nghĩ tới cỡ của từng con vật.
messages.done.en: Yes! Mouse, cat, cow, giraffe, elephant. Bigger bodies usually take longer.
messages.done.vi: Đúng rồi! Chuột, mèo, bò, hươu cao cổ, voi. Cơ thể càng to thường càng lâu.

#### slot arrange_s1
answer: arrange_mouse

#### slot arrange_s2
answer: arrange_cat

#### slot arrange_s3
answer: arrange_cow

#### slot arrange_s4
answer: arrange_giraffe

#### slot arrange_s5
answer: arrange_elephant

#### card arrange_mouse
label.en: Mouse
label.vi: Con chuột
image.brief: [ảnh] Một con chuột nhỏ trưởng thành ngồi trên khúc gỗ ngoài trời, nhìn nghiêng (ảnh đã chọn: chuột rừng *Apodemus*, không phải chuột nhắt nhà; Commons CC0, CC BY). Không tay, không lồng, không bẫy, không chữ. Thẻ vuông. Từ khoá tìm ảnh (EN): wood mouse sitting on log
image.alt.en: A small grey mouse sitting on a log
image.alt.vi: Con chuột nhỏ màu xám ngồi trên khúc gỗ
> Nhãn VI "Con chuột" (không "Chuột nhắt") cho khớp ảnh chuột rừng; chuột rừng cũng mang thai khoảng ba tới bốn tuần, thứ tự trục không đổi ([CẦN KIỂM] Animal Diversity Web, "Apodemus sylvaticus").
feedback.en: A mouse is born after only about three weeks. Is that short or long?
feedback.vi: Chuột con ra đời chỉ sau khoảng ba tuần. Thế là ngắn hay dài?

#### card arrange_cat
label.en: Cat
label.vi: Con mèo
image.brief: [ảnh] Một con mèo trưởng thành nằm sưởi nắng trên bậc thềm hay bãi cỏ (Commons CC0, CC BY); khác các ảnh mèo bài 1, 2. Không người, không vòng cổ có chữ, không chữ. Thẻ vuông. Từ khoá tìm ảnh (EN): cat lying in sun
image.alt.en: A cat lying in the sunshine
image.alt.vi: Con mèo nằm sưởi nắng
feedback.en: A cat is pregnant for about two months. Which animals take longer than that?
feedback.vi: Mèo mang thai khoảng hai tháng. Những con nào mang thai lâu hơn thế?

#### card arrange_cow
label.en: Cow
label.vi: Con bò
image.brief: Dùng lại hình `read_p2`. Từ khoá tìm ảnh (EN): cow with young calf pasture
image.alt.en: A cow and her young calf in a field
image.alt.vi: Bò mẹ và bê con trên đồng cỏ
feedback.en: A cow is pregnant for about nine months. That is longer than a cat.
feedback.vi: Bò mang thai khoảng chín tháng. Lâu hơn mèo.

#### card arrange_giraffe
label.en: Giraffe
label.vi: Hươu cao cổ
image.brief: Dùng lại hình `read_p3`. Từ khoá tìm ảnh (EN): giraffe mother and calf savanna
image.alt.en: A giraffe mother and her calf on the savanna
image.alt.vi: Hươu cao cổ mẹ và con trên xa-van
feedback.en: A giraffe takes about fifteen months. Which one animal takes even longer?
feedback.vi: Hươu cao cổ mang thai khoảng mười lăm tháng. Con nào còn lâu hơn nữa?

#### card arrange_elephant
label.en: Elephant
label.vi: Con voi
image.brief: Dùng lại hình `read_p1`. Từ khoá tìm ảnh (EN): newborn elephant calf beside mother
image.alt.en: A very young elephant calf beside its mother
image.alt.vi: Voi con rất nhỏ đứng cạnh voi mẹ
feedback.en: The elephant has the longest pregnancy of any mammal. Where does it go?
feedback.vi: Voi mang thai lâu nhất trong các loài thú. Nó đứng ở đâu?
> `feedback` nhắc số đã đọc hay hỏi so sánh, không nói ô số mấy. `prompt` mười một từ, `start` mười hai từ, `done` mười một từ (hai câu); `feedback` dài nhất mười ba từ.

## Quiz

> Hình tư duy: spectrum (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter). Câu q4 `picture_bar_chart` (hình so sánh) đặt ở q4, không ở q5, để không lệch `thinking_tool` (máy chỉ so Chơi và câu 5).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `single_choice` bốn lựa chọn (q1, q5), `true_false` (q2; q6 lời Na), `fill_blank_bank` (q3, câu Từ mới), `picture_bar_chart` (q4, bốn cột). Một câu misconception: q6 `every_newborn_helpless`.
> Dãy format sc, tf, fbb, bc, sc, tf (`_topic.md`); khác bài 3.
> Kiểu hình: q1, q3, q5 giấy cắt; q2, q4, q6 ảnh thật (hình câu hiện).

### q1
id: 14041990-d0d7-4bf9-a99e-4a19780dd8ec
format: single_choice
version: 1
dok: 1
prompt.en: What is gestation?
prompt.vi: Thời gian mang thai là gì?
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A giraffe mother and her calf on the savanna
image.alt.vi: Hươu cao cổ mẹ và con trên xa-van
hint.en: Think about where the baby is during that time.
hint.vi: Em nghĩ xem trong khoảng thời gian đó, con non ở đâu.
explanation_correct.en: Yes. Gestation is the time a baby grows inside its mother.
explanation_correct.vi: Đúng rồi. Thời gian mang thai là khoảng thời gian con non lớn trong bụng mẹ.
explanation_wrong.en: The answer is the time a baby grows inside its mother.
explanation_wrong.vi: Đáp án là khoảng thời gian con non lớn trong bụng mẹ.
> Ba lựa chọn sai là ba khoảng thời gian của bài 1 tới 3 (bú sữa, ấp trứng, thiếu trùng dưới nước), để bé phân biệt. Bốn lựa chọn giấy cắt cùng khung dọc 4:5, cùng nền kem. Hình câu hỏi là ảnh đoạn ba; app ẩn.

#### option q1_inside
correct: true
label.en: The time a baby grows inside its mother
label.vi: Thời gian con non lớn trong bụng mẹ
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung dọc 4:5, nền kem: dáng hươu cao cổ mẹ nhìn nghiêng, bụng tròn, bên trong là bóng hươu con cuộn tròn màu kem mờ, không chi tiết cơ thể. Bốn lựa chọn cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mother giraffe with calf shape inside illustration
image.alt.en: A giraffe mother with a faint calf shape inside
image.alt.vi: Hươu cao cổ mẹ với bóng hươu con mờ bên trong

#### option q1_milk
correct: false
feedback.en: That is the time a baby drinks milk, after it is born.
feedback.vi: Đó là thời gian con non bú sữa, sau khi đã ra đời.
label.en: The time a baby drinks milk
label.vi: Thời gian con non bú sữa
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: hươu cao cổ con đứng dưới bụng mẹ, đang bú. Không chi tiết cơ thể, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): giraffe calf drinking milk illustration
image.alt.en: A giraffe calf drinking milk from its mother
image.alt.vi: Hươu cao cổ con bú sữa mẹ

#### option q1_egg
correct: false
feedback.en: Keeping an egg warm is incubating. That happens outside the mother.
feedback.vi: Giữ ấm cho trứng là ấp trứng. Việc đó diễn ra bên ngoài cơ thể mẹ.
label.en: The time an egg is kept warm
label.vi: Thời gian trứng được giữ ấm
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: một con chim ngồi ấp trên tổ, quầng cam ấm nhạt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): bird incubating nest warm glow illustration
image.alt.en: A bird keeping its nest warm
image.alt.vi: Con chim ủ ấm tổ trứng

#### option q1_nymph
correct: false
feedback.en: A nymph lives underwater after it hatches. That is not gestation.
feedback.vi: Thiếu trùng sống dưới nước sau khi nở. Đó không phải thời gian mang thai.
label.en: The time a nymph lives underwater
label.vi: Thời gian thiếu trùng sống dưới nước
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: mặt cắt một góc ao, một thiếu trùng chuồn chuồn nâu xanh trên đáy. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dragonfly nymph on pond bottom illustration
image.alt.en: A nymph on the bottom of a pond
image.alt.vi: Thiếu trùng dưới đáy ao

### q2
id: 646e1941-aa05-4f0b-8bff-730fe473cf5d
format: true_false
version: 1
dok: 2
prompt.en: A cat is pregnant for longer than a cow.
prompt.vi: Mèo mang thai lâu hơn bò.
image.brief: Dùng lại hình `arrange_cat`.
image.alt.en: A cat lying in the sunshine
image.alt.vi: Con mèo nằm sưởi nắng
answer: false
hint.en: Compare the two numbers, or compare the size of the two animals.
hint.vi: Em so hai con số, hay so cỡ của hai con vật.
explanation_correct.en: A cat is pregnant for about two months, and a cow for about nine.
explanation_correct.vi: Mèo mang thai khoảng hai tháng, còn bò khoảng chín tháng.
explanation_wrong.en: It is false. A cow's pregnancy is much longer than a cat's.
explanation_wrong.vi: Câu này sai. Bò mang thai lâu hơn mèo nhiều.
feedback_true.en: Two months is much shorter than nine. The bigger cow takes longer.
feedback_true.vi: Hai tháng ngắn hơn chín tháng nhiều. Con bò to hơn nên lâu hơn.
> DOK 2: so hai số liệu (đoạn hai). Hình câu là thẻ Chơi mèo (thẻ Chơi không thuộc lượt); trong lượt hiện một lần. `explanation_correct` đứng một mình (thẻ ôn).

### q3
id: 1474f17d-d59b-4cd7-83f5-da58a7ea223c
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A wildebeest herd with young calves on the grassland
image.alt.vi: Đàn linh dương đầu bò có con non trên đồng cỏ
sentence.en: This giraffe calf is one hour old, and it is already standing. It is {1}.
sentence.vi: Hươu cao cổ con này mới được một giờ tuổi, và đã đứng được. Nó còn {1}.
answers: q3_newborn
hint.en: Which word fits a baby that has only just arrived?
hint.vi: Từ nào hợp với một con non vừa mới chào đời?
explanation_correct.en: Yes. A newborn has just come into the world.
explanation_correct.vi: Đúng rồi. Con non mới sinh là con vừa ra đời.
explanation_wrong.en: The word is newborn. The calf is only one hour old.
explanation_wrong.vi: Từ cần điền là mới sinh. Hươu con mới được một giờ tuổi.
> Câu Từ mới (SK-047), DOK 2: dùng từ core `newborn` cho một tình huống mới. Câu không chứa gốc từ ("born"). Bốn thẻ là tính từ, cùng giấy cắt khung thẻ từ 4:3, cùng một hươu cao cổ trên đồng cỏ vàng, chỉ khác tuổi và dáng. Câu VI "Nó còn {1}" để thẻ "mới sinh" đọc tự nhiên. Hình câu hỏi là ảnh đoạn bốn; app ẩn.

#### bank q3_newborn
label.en: newborn
label.vi: mới sinh
image.brief: [hình vẽ] Giấy cắt style E (SK-106), thẻ từ khung ngang 4:3, nền đồng cỏ vàng: hươu cao cổ con chân còn run, đứng sát chân mẹ (chỉ thấy chân mẹ ở mép). Bốn thẻ cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): newborn giraffe calf wobbly legs illustration
image.alt.en: A wobbly giraffe calf beside its mother's legs
image.alt.vi: Hươu cao cổ con chân còn run cạnh chân mẹ

#### bank q3_pregnant
label.en: pregnant
label.vi: đang mang thai
feedback.en: A calf cannot be pregnant. Only a grown mother carries a baby.
feedback.vi: Con non không thể mang thai. Chỉ con mẹ trưởng thành mới mang con non.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: hươu cao cổ mẹ bụng tròn, bên trong là bóng hươu con mờ; khác hình `q1_inside` (đứng trên đồng cỏ vàng, khung ngang). Không chi tiết cơ thể, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): pregnant giraffe on grassland illustration
image.alt.en: A giraffe mother with a round belly
image.alt.vi: Hươu cao cổ mẹ bụng tròn

#### bank q3_grown
label.en: fully grown
label.vi: đã trưởng thành
feedback.en: A fully grown giraffe is many years old, not one hour.
feedback.vi: Hươu cao cổ trưởng thành đã nhiều tuổi, không phải một giờ tuổi.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: một hươu cao cổ trưởng thành rất cao đứng một mình, gặm lá cây keo. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): tall adult giraffe eating leaves illustration
image.alt.en: A tall adult giraffe eating leaves
image.alt.vi: Hươu cao cổ trưởng thành cao gặm lá

#### bank q3_old
label.en: very old
label.vi: rất già
feedback.en: A calf that is one hour old is the youngest it can be.
feedback.vi: Hươu con một giờ tuổi là lúc nó nhỏ tuổi nhất.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: một hươu cao cổ trưởng thành màu đốm sẫm hơn, cổ hơi cúi, đứng chậm rãi dưới gốc cây. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): old giraffe resting under tree illustration
image.alt.en: An older giraffe resting under a tree
image.alt.vi: Hươu cao cổ già đứng nghỉ dưới gốc cây

### q4
id: e43447d4-fe6f-45f0-92ff-e256035f30c3
format: picture_bar_chart
version: 1
dok: 2
prompt.en: Which animal is pregnant for longer than a horse?
prompt.vi: Con vật nào mang thai lâu hơn ngựa?
image.brief: Dùng lại hình `read_p2`.
image.alt.en: A cow and her young calf in a field
image.alt.vi: Bò mẹ và bê con trên đồng cỏ
chart.unit.en: months of pregnancy
chart.unit.vi: số tháng mang thai
hint.en: Find the horse's bar first. Which bar is taller?
hint.vi: Em tìm cột của ngựa trước. Cột nào cao hơn?
explanation_correct.en: Yes. A rhino is pregnant for about sixteen months, longer than a horse's eleven.
explanation_correct.vi: Đúng rồi. Tê giác mang thai khoảng mười sáu tháng, lâu hơn mười một tháng của ngựa.
explanation_wrong.en: The answer is the rhino. Its bar is the only one taller than the horse's.
explanation_wrong.vi: Đáp án là tê giác. Cột của nó là cột duy nhất cao hơn cột của ngựa.
> DOK 2: đọc biểu đồ cột và so với một cột mốc (đoạn năm: nhà khoa học đưa số vào biểu đồ). Bốn con khác năm con của Chơi. Cột xếp theo cỡ con vật (giữ thứ tự `#### bar`). `#### option` thứ i ứng với `#### bar` thứ i, cùng nhãn; lựa chọn không có hình (như *Hệ Mặt Trời* bài 6 câu q5). Giá trị mười một và mười sáu lớn hơn mười nên app vẽ cột liền. Hình câu hỏi là ảnh đoạn hai (bò, không nằm trong biểu đồ).
> [CẦN KIỂM] Chó khoảng sáu mươi ba ngày (làm tròn hai tháng); cừu khoảng một trăm năm mươi ngày (năm tháng); ngựa khoảng ba trăm bốn mươi ngày (mười một tháng); tê giác trắng khoảng mười sáu tháng. Nguồn (chưa mở): Merck Veterinary Manual, "Gestation periods"; Save the Rhino, "White rhino"; Encyclopaedia Britannica, "Gestation".

#### bar q4_bar_dog
label.en: Dog
label.vi: Chó
value: 2

#### bar q4_bar_sheep
label.en: Sheep
label.vi: Cừu
value: 5

#### bar q4_bar_horse
label.en: Horse
label.vi: Ngựa
value: 11

#### bar q4_bar_rhino
label.en: Rhino
label.vi: Tê giác
value: 16

#### option q4_dog
correct: false
feedback.en: The dog's bar is the shortest. A dog is pregnant for about two months.
feedback.vi: Cột của chó thấp nhất. Chó mang thai khoảng hai tháng.
label.en: Dog
label.vi: Chó

#### option q4_sheep
correct: false
feedback.en: The sheep's bar reaches about five, well below the horse's.
feedback.vi: Cột của cừu tới khoảng năm, thấp hơn cột của ngựa nhiều.
label.en: Sheep
label.vi: Cừu

#### option q4_horse
correct: false
feedback.en: The horse is the one we are comparing with. Look for a taller bar.
feedback.vi: Ngựa là con mình đang đem ra so. Em tìm cột cao hơn.
label.en: Horse
label.vi: Ngựa

#### option q4_rhino
correct: true
label.en: Rhino
label.vi: Tê giác

### q5
id: 2275120f-2c38-4f0f-8b74-8ef4b5bb7c3d
format: single_choice
version: 1
dok: 3
prompt.en: A zebra is pregnant for about a year. A rabbit, about one month. What is the best reason?
prompt.vi: Ngựa vằn mang thai khoảng một năm. Thỏ thì khoảng một tháng. Lý do đúng nhất là gì?
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A very young elephant calf beside its mother
image.alt.vi: Voi con rất nhỏ đứng cạnh voi mẹ
hint.en: Two of these are true facts. Which one explains the time?
hint.vi: Có hai lựa chọn là điều có thật. Điều nào giải thích được thời gian?
explanation_correct.en: Yes. A zebra foal has a much bigger body to build than a baby rabbit.
explanation_correct.vi: Đúng rồi. Ngựa vằn con có cơ thể to hơn thỏ con nhiều, nên cần nhiều thời gian hơn để lớn.
explanation_wrong.en: The best reason is size. A bigger body takes longer to grow inside the mother.
explanation_wrong.vi: Lý do đúng nhất là cỡ cơ thể. Cơ thể to hơn cần lâu hơn để lớn trong bụng mẹ.
> DOK 3 "chọn lý do đúng nhất": hai lựa chọn sai là điều **có thật** nhưng không giải thích được (ngựa vằn ăn nhiều cỏ; thỏ sống trong hang), một lựa chọn sai là ý lạ (sọc vằn). Nối đoạn ba. Câu hỏi ba câu, tám, bốn, năm từ. Bốn lựa chọn giấy cắt cùng nền đồng cỏ, cùng một ngựa vằn và một con thỏ. Hình câu hỏi là ảnh đoạn một; app ẩn.
> [CẦN KIỂM] Ngựa vằn đồng bằng mang thai khoảng mười hai tới mười ba tháng; thỏ châu Âu khoảng ba mươi mốt ngày. Nguồn (chưa mở): San Diego Zoo Wildlife Alliance, "Zebra"; Animal Diversity Web, "Oryctolagus cuniculus".

#### option q5_size
correct: true
label.en: A zebra has a much bigger body to build
label.vi: Ngựa vằn có cơ thể to hơn nhiều để lớn lên
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung dọc 4:5, nền đồng cỏ vàng nhạt: một ngựa vằn to đứng cạnh một con thỏ nâu nhỏ xíu, thấy rõ chênh lệch cỡ. Bốn lựa chọn cùng nền, cùng hai con vật. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): big zebra beside small rabbit illustration
image.alt.en: A big zebra beside a tiny rabbit
image.alt.vi: Ngựa vằn to đứng cạnh con thỏ nhỏ xíu

#### option q5_grass
correct: false
feedback.en: Zebras do eat lots of grass, but that does not set the pregnancy time.
feedback.vi: Ngựa vằn ăn nhiều cỏ thật, nhưng điều đó không quyết định thời gian mang thai.
label.en: Zebras eat a lot more grass
label.vi: Ngựa vằn ăn nhiều cỏ hơn hẳn
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: ngựa vằn cúi gặm một đám cỏ to, thỏ đứng xa. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): zebra grazing grass rabbit far illustration
image.alt.en: A zebra eating a big patch of grass
image.alt.vi: Ngựa vằn gặm một đám cỏ to

#### option q5_burrow
correct: false
feedback.en: Rabbits do live in burrows, but that does not explain the short wait.
feedback.vi: Thỏ sống trong hang thật, nhưng điều đó không giải thích thời gian ngắn.
label.en: Rabbits live in burrows
label.vi: Thỏ sống trong hang
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: con thỏ ngồi ở miệng hang đất, ngựa vằn đứng xa. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): rabbit at burrow entrance zebra far illustration
image.alt.en: A rabbit sitting at the mouth of a burrow
image.alt.vi: Con thỏ ngồi ở miệng hang

#### option q5_stripes
correct: false
feedback.en: Stripes grow with the foal. They do not make the wait longer.
feedback.vi: Sọc vằn lớn lên cùng ngựa con. Sọc không làm thời gian chờ lâu hơn.
label.en: Stripes take a long time to grow
label.vi: Sọc vằn cần rất lâu mới mọc
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: cận cảnh sườn ngựa vằn với các sọc đen trắng, thỏ nhỏ ở góc. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): zebra stripes close up illustration
image.alt.en: Close-up of a zebra's black and white stripes
image.alt.vi: Cận cảnh sọc đen trắng của ngựa vằn

### q6
id: 0256288c-1dac-426c-b0b5-d2397b09e7e2
format: true_false
version: 1
dok: 3
misconception: every_newborn_helpless
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Every newborn mammal is helpless and cannot walk for a long time.
statement.vi: Con thú nào mới sinh cũng yếu ớt và rất lâu sau mới đi được.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `read_p5`.
image.alt.en: Pink, newborn mice huddled in a nest
image.alt.vi: Chuột nhắt mới sinh da hồng nằm sát nhau trong ổ
hint.en: Think about the wildebeest calves on the grassland.
hint.vi: Em nhớ lại đàn linh dương đầu bò con trên đồng cỏ.
explanation_correct.en: Some newborn mammals stand within an hour, like giraffe and wildebeest calves.
explanation_correct.vi: Có con thú mới sinh đã đứng được trong vòng một giờ, như hươu cao cổ con và linh dương đầu bò con.
explanation_wrong.en: It is false. Mice are helpless, but wildebeest calves run within hours.
explanation_wrong.vi: Câu này sai. Chuột con yếu ớt, nhưng linh dương đầu bò con chạy được chỉ sau vài giờ.
feedback_true.en: Newborn mice are helpless, but a wildebeest calf stands within minutes.
feedback_true.vi: Chuột mới sinh yếu ớt, nhưng linh dương đầu bò con đứng dậy chỉ sau vài phút.
> DOK 3: bắt lỗi lời Na (ý sai `every_newborn_helpless`). Câu `statement` mười hai từ. Ảnh chuột nhắt mới sinh nghiêng về phía lời Na (bẫy có chủ ý, không lộ đáp án): bé phải nhớ ví dụ ngược lại. `explanation_correct` đứng một mình (thẻ ôn), đúng câu `correction` ở `_topic.md`.

## Câu hỏi mở

> Câu "Vì sao…" (DOK 3), nối ý chính hai và ba. Bé nói to với người lớn; không chấm, không nhập chữ (D6). Sư tử chỉ có trong chữ gợi ý, không trong hình.

### open
id: ca3da3d6-1e2c-4950-baf7-5e0d3cbf156b
type: open_response
version: 1
dok: 3
prompt.en: Why does a long gestation help a wildebeest calf survive?
prompt.vi: Vì sao mang thai lâu giúp linh dương đầu bò con sống sót?
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung ngang 5:2, đồng cỏ vàng trống trải không cây, một linh dương đầu bò mẹ và con non đứng cạnh nhau, đàn ở xa. Không sư tử, không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): wildebeest mother and calf open grassland illustration
image.alt.en: A wildebeest mother and calf on open grassland
image.alt.vi: Linh dương đầu bò mẹ và con trên đồng cỏ trống
hints.1.en: Is there a nest or a burrow to hide in on the open grassland?
hints.1.vi: Trên đồng cỏ trống có tổ hay hang nào để trốn không?
hints.2.en: What can the calf do soon after birth, and why does it need to?
hints.2.vi: Ngay sau khi ra đời con non làm được gì, và vì sao nó cần làm vậy?
sample.en: There is no nest to hide in on the open grassland, and lions hunt there. A long gestation lets the calf grow strong. Soon after birth, it can run with the herd.
sample.vi: Trên đồng cỏ trống không có tổ để trốn, và sư tử săn mồi ở đó. Mang thai lâu giúp con non lớn khoẻ. Ngay sau khi ra đời, nó đã chạy theo đàn được.
> Câu hỏi mười từ; câu mẫu ba mươi hai từ (giới hạn bốn mươi). Ý chấm năm, bốn, năm từ.

#### point open_no_nest
text.en: No nest on open grassland
text.vi: Đồng cỏ trống không có tổ

#### point open_strong
text.en: Grows strong before birth
text.vi: Lớn khoẻ trước khi ra đời

#### point open_herd
text.en: Runs with the herd soon
text.vi: Sớm chạy theo đàn

## Từ vựng

> Bốn từ core (gestation, pregnant, newborn, herd), cả bốn in đậm một lần ở phần Đọc. Không lặp từ core đã học (`born`, `baby`, `adult`, `offspring`, `mammal`).

### gestation
id: a116cd26-4811-4b10-8478-f7243161e411
tier: core
term.en: gestation
term.vi: thời gian mang thai
example.en: An elephant's gestation lasts almost two years.
example.vi: Thời gian mang thai của voi kéo dài gần hai năm.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), thẻ từ khung ngang 4:3, cùng cảnh `q1_inside`: hươu cao cổ mẹ nhìn nghiêng, bụng tròn, bóng hươu con kem mờ bên trong. Không chi tiết cơ thể, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mother giraffe with calf shape inside illustration
image.alt.en: A giraffe mother with a faint calf shape inside
image.alt.vi: Hươu cao cổ mẹ với bóng hươu con mờ bên trong

### pregnant
id: a631aede-e1d2-41ad-855f-1223eaa66e8c
tier: core
term.en: pregnant
term.vi: mang thai
example.en: The pregnant cow rested in the shade.
example.vi: Con bò đang mang thai nằm nghỉ trong bóng râm.
image.brief: Dùng lại hình `q3_pregnant`.
image.alt.en: A giraffe mother with a round belly
image.alt.vi: Hươu cao cổ mẹ bụng tròn
> Phù hợp tuổi: câu ví dụ nói về con vật.

### newborn
id: ff272d5b-9f9d-48a2-8a18-b2f793b6d133
tier: core
term.en: newborn
term.vi: mới sinh
example.en: The newborn foal stood up on wobbly legs.
example.vi: Ngựa con mới sinh đứng dậy trên đôi chân còn run.
image.brief: Dùng lại hình `q3_newborn`.
image.alt.en: A wobbly giraffe calf beside its mother's legs
image.alt.vi: Hươu cao cổ con chân còn run cạnh chân mẹ

### herd
id: 5f29e31c-dc59-4820-8d54-eab881acb811
tier: core
term.en: herd
term.vi: đàn (thú)
example.en: A herd of zebras crossed the river together.
example.vi: Một đàn ngựa vằn cùng nhau qua sông.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A wildebeest herd with young calves on the grassland
image.alt.vi: Đàn linh dương đầu bò có con non trên đồng cỏ

## Thưởng

### opossum
id: 80b3c351-627e-436b-9439-f208a5acecc3
set: new_life
rarity: common
name.en: Virginia opossum
name.vi: Ô-pốt Bắc Mỹ
tag.en: The shortest pregnancy of its group
tag.vi: Loài thú có túi mang thai ngắn nhất
fact.en: A Virginia opossum is pregnant for only about thirteen days. Its newborn babies are smaller than bees!
fact.vi: Ô-pốt Bắc Mỹ mang thai chỉ khoảng mười ba ngày. Con non mới sinh còn nhỏ hơn con ong!
image.brief: [ảnh] Một con ô-pốt Bắc Mỹ (Didelphis virginiana) trưởng thành trên cành cây hay nền lá, mặt trắng, đuôi trần (Commons CC0, CC BY; USFWS, NPS phạm vi công cộng), cắt vuông. Không người, không tay, không xe, không chữ. Từ khoá tìm ảnh (EN): Virginia opossum on branch
image.alt.en: An opossum with a white face on a branch
image.alt.vi: Con ô-pốt mặt trắng trên cành cây
> [CẦN KIỂM] Ô-pốt Bắc Mỹ mang thai khoảng mười hai tới mười ba ngày, một trong những thời gian ngắn nhất của loài thú; con non sơ sinh cỡ con ong mật, bò vào túi mẹ. `tag` VI nói "thú có túi" (nối bài 1); `tag` EN "of its group" chung chung, người duyệt xem có nên đổi "Shortest pregnancy of any marsupial" (năm từ) không. Tên VI "ô-pốt" phiên âm "opossum", PM chốt. Nguồn (chưa mở): Animal Diversity Web, "Didelphis virginiana"; National Wildlife Federation, "Virginia opossum". `fact` thẻ không trùng đoạn đọc.

## Ghi chú cho hoạ sĩ

- **Ảnh thật (chín):** w1 chuột túi đứng một mình; `read_p1` voi con rất nhỏ bên mẹ; `read_p2` bò mẹ và bê; `read_p3` hươu cao cổ mẹ và con; `read_p4` đàn linh dương đầu bò có con non (không sư tử; ảnh gần như đen trắng); `read_p5` chuột nhắt mới sinh trong ổ bông vụn (không chuột mẹ đang cho bú, không tay); thẻ Chơi chuột rừng *Apodemus* trên khúc gỗ, mèo nằm sưởi nắng; thẻ thưởng ô-pốt. Không người, không tay, không chữ; không cảnh sinh nở, không con vật ướt mới sinh, không thú săn, không xác.
- **Giấy cắt style E (SK-106):** bốn lựa chọn w2 (cùng tổ chim sẻ non); ba `think` (cùng đồng cỏ, linh dương đầu bò con); bốn lựa chọn q1 (hươu cao cổ mẹ có bóng con mờ, hươu con bú, chim ấp, thiếu trùng); bốn thẻ q3 (cùng hươu cao cổ trên đồng cỏ vàng); bốn lựa chọn q5 (ngựa vằn và thỏ); câu hỏi mở; từ `gestation` dựng lại cùng cảnh `q1_inside` khung 4:3. Dáng mẹ có bóng con non: chỉ bóng mờ, không cơ quan (Quy ước hình `_topic.md`). Không mũi tên, không chữ, không số; không sư tử trong hình nào.
- **Biểu đồ câu q4:** app vẽ (`picture_bar_chart`), không cần hình.
- **Ảnh thật: chín (ba thẻ Chơi bò, hươu cao cổ, voi dùng lại ảnh đoạn hai, ba, một). Hình vẽ (giấy cắt) mới: hai mươi mốt** (bốn w2; ba `think`; bốn q1; bốn q3; bốn q5; câu hỏi mở; từ `gestation`). Mượn bài khác: không.
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `w1` | hình câu w1 (hiện), hình câu w2 (ẩn) | 2 |
| `read_p1` | đoạn một, thẻ Chơi `arrange_elephant`, hình câu q5 (ẩn) | 3 |
| `read_p2` | đoạn hai, thẻ Chơi `arrange_cow`, hình câu q4 (hiện) | 3 |
| `read_p3` | đoạn ba, thẻ Chơi `arrange_giraffe`, hình câu q1 (ẩn) | 3 |
| `read_p4` | đoạn bốn, hình câu q3 (ẩn), từ `herd` | 3 |
| `read_p5` | đoạn năm, hình câu q6 (hiện) | 2 |
| `arrange_cat` | thẻ Chơi, hình câu q2 (hiện) | 2 |
| `q3_newborn`, `q3_pregnant` | thẻ q3, từ vựng | 2 mỗi hình |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: `w1` chuột túi, bốn lựa chọn w2, bốn lựa chọn q1, `arrange_cat` (q2), bốn thẻ q3, `read_p2` (q4, cùng biểu đồ app vẽ), bốn lựa chọn q5, `read_p5` (q6). Không ảnh nào hiện hai lần; không ảnh nào vừa là lựa chọn vừa là thẻ; hình câu không trùng lựa chọn, thẻ của chính câu.
- **Đã chọn (designer 04/12):** voi con bú mẹ cắt 3:2 cho đoạn một; chuột nhắt sơ sinh trong ổ bông vụn, không tay người; linh dương đầu bò có con non, không thú săn (ảnh gần như đen trắng, tester xem có chướng không); thẻ Chơi chuột là chuột rừng.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` (w1, ôn `vong-doi-va-sinh-san/vong-doi-dong-vat-co-vu`), `single_choice` (w2, ôn `vong-doi-va-sinh-san/vong-doi-cua-chim`; cần `id` bài 1, 2 trước). Đọc: `read_passage` (năm đoạn, `stop.after: 3`, ba `think`, không `fact`, bốn từ in đậm), `word_list` (bốn từ core). Chơi: `arrange_board` `axis` (năm ô, **không** `fixed`, năm thẻ bé đặt, hai nhãn đầu trục, không `tick`). Không Thí nghiệm. Quiz: `single_choice` ×2, `true_false` ×2 (q6 lời Na), `fill_blank_bank` (bốn thẻ), `picture_bar_chart` (q4, bốn cột, bốn lựa chọn không hình, `chart.unit`). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `opossum` (common, bộ `new_life`).
- **`picture_bar_chart` ở câu q4, không ở q5:** `checkLayoutMismatch` chỉ so Chơi và câu 5 với `thinking_tool`; Chơi `axis` hợp `spectrum`, câu 5 `single_choice` không bị so. Nếu để biểu đồ ở câu 5 thì máy báo `arrange_layout_mismatch` (biểu đồ là hình `comparison`).
- **Tham chiếu:** `misconception: every_newborn_helpless` (q6) → `_topic.md`. Không mượn hình bài khác.
- **Bold:** bốn từ đúng dạng (`**Gestation**` viết hoa đầu câu, `**pregnant**`, `**newborn**`, `**herd**`).
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 41 · 35 · 40 · 39 · 42 = 197; câu Dừng lại nghĩ mười bốn; câu hỏi mở 10; câu mẫu 32; ý dài nhất 5. Câu EN dài nhất mười bốn từ (`explanation_wrong` câu q4, `explanation_correct` câu q5, gợi ý một câu hỏi mở); trong phần Đọc dài nhất mười hai từ. Mục tiêu mười một từ.
- **Giọng đọc:** VI không chữ số; nghe thử "thời gian mang thai", "linh dương đầu bò", "hươu cao cổ", "tê giác", "ô-pốt Bắc Mỹ", "xa-van". EN nghe thử "gestation", "pregnant", "wildebeest", "rhino", "opossum".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** gestation, pregnant, newborn, herd, wildebeest, giraffe, rhino, zebra, opossum, helpless, savanna, chart, pattern.
