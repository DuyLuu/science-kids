---
id: 989c3996-66ed-4b8c-ade7-e08e605383f1
topic: vong-doi-va-sinh-san
slug: vong-doi-dong-vat-co-vu
order: 1
stage: opener
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: sequence
---

## Tiêu đề
en: Mammal life cycles
vi: Vòng đời động vật có vú
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (`reproduction-and-life-cycles-animals` bài 1).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-106, ngày 04/12/2026, người A. Mọi dòng `id:` để trống; dev chạy `ids` (sau `_topic.md`).

## Mục tiêu
en: I can describe the life cycle of a mammal.
vi: Em mô tả được vòng đời của một con vật có vú.
> Chín từ EN. G1–G5: tên bài và mục tiêu là một nhóm sinh vật chung. Ví dụ voi (châu Phi, châu Á), mèo, chuột túi, thú mỏ vịt, gấu túi; không ví dụ nào chỉ có ở Việt Nam.
> Phù hợp tuổi (ticket SK-106): con non "lớn trong bụng mẹ", không giải phẫu; người chỉ ở mức năm chặng vòng đời (đoạn năm, câu q3), không mang thai, không sinh nở ở người.
> Ranh giới: Explorer *Lớn lên* bài 1 đã dạy bốn chặng của chó (`life_cycle`, `born`); Explorer *Gọi tên và nhóm động vật* bài 2 đã dạy `mammal`, `milk`, `fur`. Không in đậm lại. Phần mới: con non lớn trong bụng mẹ, ba cách bắt đầu cuộc đời (thú thường, thú có túi, thú đẻ trứng), chữ `reproduce`, `offspring`, năm chặng đời người. Số liệu thời gian mang thai để bài 4.

## Ý chính
1.en: A mammal baby grows inside its mother before it is born.
1.vi: Con non của thú lớn lên trong bụng mẹ trước khi ra đời.
2.en: After birth, a mother mammal feeds her baby with milk.
2.vi: Sau khi ra đời, thú mẹ nuôi con non bằng sữa.
3.en: A grown-up mammal can reproduce, and the life cycle starts again.
3.vi: Thú trưởng thành có thể sinh sản, và vòng đời lại bắt đầu.
> Từ cụ thể tới trừu tượng: con non trong bụng mẹ → bú sữa sau khi ra đời → cả vòng đời khép lại khi con trưởng thành sinh sản. Câu EN mười một, mười, mười một từ.
> Ghép ý chính với đoạn đọc (máy so câu đầu mỗi đoạn; đếm tay): ý một ↔ đoạn hai (trùng nguyên câu); ý hai ↔ đoạn ba (trùng nguyên câu); ý ba ↔ đoạn năm (trùng nguyên câu). Ý một chung với câu đầu đoạn ba ba từ (mammal, baby, mother), ít hơn đoạn hai. Đoạn một, bốn không ghép ý chính.

## Khởi động

> Hai câu, khác dạng: w1 `true_false` ôn Explorer *Lớn lên* bài 2 (mèo con do mẹ đẻ ra, không nở từ trứng; nền cho đoạn hai), w2 `single_choice` ôn Explorer *Gọi tên và nhóm động vật* bài 2 (nhận ra con vật có vú). DOK một.

### w1
id: f186d1b7-e7a5-4f6e-b01b-0a9453bfc864
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: lon-len/con-vat-de-con
prompt.en: A kitten hatches out of an egg, just like a chick.
prompt.vi: Mèo con nở ra từ quả trứng, giống như gà con.
image.brief: [ảnh] Mấy chú mèo con lông mềm nằm cuộn ngủ bên nhau, không có mèo mẹ, không có trứng, không có vỏ trứng (Commons CC0, CC BY). Không người, không tay, không vòng cổ, không chữ. Từ khoá tìm ảnh (EN): kittens sleeping basket
image.alt.en: Fluffy kittens sleeping curled up together
image.alt.vi: Mấy chú mèo con lông mềm nằm cuộn ngủ bên nhau
answer: false
hint.en: Think about where a kitten is before it is born.
hint.vi: Em nghĩ xem trước khi ra đời, mèo con ở đâu.
explanation_correct.en: Kittens are born from their mother. Chicks are the ones that hatch from eggs.
explanation_correct.vi: Mèo con do mèo mẹ đẻ ra. Gà con mới là con nở ra từ trứng.
explanation_wrong.en: It is false. A mother cat gives birth to her kittens.
explanation_wrong.vi: Câu này sai. Mèo mẹ đẻ ra mèo con.
feedback_true.en: Cats are mammals. A mother cat gives birth to live kittens.
feedback_true.vi: Mèo là con vật có vú. Mèo mẹ đẻ ra mèo con.
> `explanation_correct` đứng một mình (thẻ ôn): hai câu bảy và tám từ. Ảnh mèo con nằm ngủ: tả vật được hỏi, không tả bằng chứng (không mèo mẹ đang cho bú, không trứng).

### w2
id: 014b732f-6d5d-4d19-99ac-6a1aee350de9
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/dong-vat-co-vu
prompt.en: Which of these animals is a mammal?
prompt.vi: Con vật nào dưới đây là con vật có vú?
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A young elephant drinking milk beside its mother
image.alt.vi: Voi con đang bú sữa bên cạnh voi mẹ
hint.en: Look for fur, and think about which mother makes milk.
hint.vi: Em tìm con có lông mao, và nghĩ xem con mẹ nào có sữa.
explanation_correct.en: Yes. A cow has hair and feeds her calf with milk.
explanation_correct.vi: Đúng rồi. Con bò có lông và nuôi bê con bằng sữa.
explanation_wrong.en: The answer is the cow. It has hair and makes milk for its calf.
explanation_wrong.vi: Đáp án là con bò. Bò có lông và có sữa nuôi bê con.
> Bốn lựa chọn ảnh chụp ngoài trời, cùng khung, con vật nhìn nghiêng, đứng một mình. Hình câu hỏi là ảnh đoạn ba; app ẩn.

#### option w2_cow
correct: true
label.en: Cow
label.vi: Con bò
image.brief: [ảnh] Một con bò trưởng thành đứng trên đồng cỏ, nhìn nghiêng thấy cả thân, không có bê (Commons CC0, CC BY). Không người, không thẻ tai có chữ, không hàng rào có biển, không chữ. Từ khoá tìm ảnh (EN): cow standing pasture side view
image.alt.en: A cow standing in a green field
image.alt.vi: Con bò đứng trên đồng cỏ xanh

#### option w2_hen
correct: false
feedback.en: A hen has feathers and lays eggs. It is a bird.
feedback.vi: Gà mái có lông vũ và đẻ trứng. Nó là chim.
label.en: Hen
label.vi: Gà mái
image.brief: [ảnh] Một con gà mái đứng trên sân đất hay bãi cỏ, nhìn nghiêng, không có gà con, không có trứng (Commons CC0, CC BY). Không người, không chữ. Từ khoá tìm ảnh (EN): hen standing grass side view
image.alt.en: A brown hen standing on the grass
image.alt.vi: Con gà mái nâu đứng trên cỏ

#### option w2_frog
correct: false
feedback.en: A frog has smooth, wet skin and no fur. It is an amphibian.
feedback.vi: Con ếch có da trơn, ướt và không có lông. Nó là lưỡng cư.
label.en: Frog
label.vi: Con ếch
image.brief: [ảnh] Một con ếch ngồi trên lá hay mép ao, nhìn nghiêng, thấy rõ da ướt (Commons CC0, CC BY); khác ảnh ếch của Explorer. Không người, không tay, không chữ. Từ khoá tìm ảnh (EN): frog sitting leaf side view
image.alt.en: A green frog sitting on a leaf
image.alt.vi: Con ếch xanh ngồi trên lá

#### option w2_crocodile
correct: false
feedback.en: A crocodile has scales and lays eggs. It is a reptile.
feedback.vi: Cá sấu có vảy và đẻ trứng. Nó là bò sát.
label.en: Crocodile
label.vi: Cá sấu
image.brief: [ảnh] Một con cá sấu nằm phơi nắng trên bờ sông, nhìn nghiêng, miệng khép (Commons CC0, CC BY, hoặc USFWS, NPS phạm vi công cộng). Không người, không con mồi, không chữ. Từ khoá tìm ảnh (EN): crocodile resting riverbank side view
image.alt.en: A crocodile resting on a riverbank
image.alt.vi: Con cá sấu nằm trên bờ sông

## Đọc

> Năm đoạn, một trăm chín mươi tám từ EN (đếm tay 04/12: bốn mươi ba, ba mươi tư, bốn mươi, ba mươi tám, bốn mươi ba), mỗi câu tối đa mười bốn từ. Ký tự EN (bỏ `**`, đếm tay): khoảng 245 · 175 · 215 · 225 · 240. VI khoảng 255 · 185 · 235 · 245 · 250. Dưới mức 290 / 270. Máy đếm lại.
> Mạch: vật sống sinh sản, đời con; em đã biết vòng đời chó → con non lớn trong bụng mẹ → bú sữa, được chăm, học theo đàn → không phải thú nào cũng bắt đầu giống nhau: thú có túi, thú đẻ trứng → con trưởng thành sinh sản, vòng đời lại bắt đầu; người cũng là thú (năm chặng); chuột đi nhanh, voi đi chậm.
> Dừng lại nghĩ sau đoạn ba: chuột túi mới sinh bé bằng hạt lạc, lớn tiếp ở đâu; đoạn bốn trả lời. Không chấm (D6).
> Từ in đậm: reproduce, offspring (đoạn một), marsupials, pouch (đoạn bốn), teenager (đoạn năm, từ `extra`).
> Hình: bốn ảnh thật (mèo mẹ và một mèo con mới sinh, voi con bú mẹ, chuột túi có con trong túi, đàn voi nhiều thế hệ) và một hình giấy cắt (voi mẹ với bóng con non bên trong, đoạn hai).

### read
id: 739d5416-6486-41e5-838e-06c2c2cd515d
type: read_passage
version: 1
stop.after: 3
stop.question.en: A newborn kangaroo is about as small as a peanut. Where does it grow next?
stop.question.vi: Chuột túi mới sinh chỉ bé bằng hạt lạc. Tiếp theo, nó lớn lên ở đâu?

#### paragraph read_p1
text.en: Living things **reproduce**, which means they make new living things like themselves. You already know that a dog is born, grows, has puppies and grows old. Scientists call the young of any living thing its **offspring**. Let's follow the life cycle of a mammal.
text.vi: Vật sống sinh sản, nghĩa là chúng tạo ra những vật sống mới giống mình. Em đã biết chó sinh ra, lớn lên, có chó con rồi già đi. Các nhà khoa học gọi chung con non của mọi vật sống là đời con. Mình cùng theo dõi vòng đời của một con vật có vú nhé.
image.brief: [ảnh] Một con mèo mẹ nằm nghỉ, sát bên là một mèo con mới sinh (Commons CC0, CC BY). Không người, không tay, không vòng cổ, không đồ có chữ. Từ khoá tìm ảnh (EN): mother cat with newborn kitten
image.alt.en: A mother cat resting with her newborn kitten
image.alt.vi: Mèo mẹ nằm nghỉ cùng mèo con mới sinh
> Ảnh đã chọn (designer 04/12): mèo mẹ với **một** mèo con mới sinh (Meitei, CC0), không phải ba bốn con; alt và câu q1 nói số ít theo ảnh.
> Câu dài nhất mười bốn từ (câu hai). "Đời con" là cách nói cho trẻ của "offspring" ([CẦN KIỂM] thuật ngữ VI, PM chốt; sách sinh học dùng "thế hệ con").

#### paragraph read_p2
text.en: A mammal baby grows inside its mother before it is born. Inside, it is warm and safe. It gets food and air from its mother's body. When it is big enough, the baby is born.
text.vi: Con non của thú lớn lên trong bụng mẹ trước khi ra đời. Ở trong đó, con non được ấm và an toàn. Nó nhận thức ăn và không khí từ cơ thể mẹ. Khi đủ lớn, con non ra đời.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung ngang 3:2, nền kem: dáng một con voi mẹ nhìn nghiêng, màu xám ấm, bụng tròn; bên trong bụng là một bóng voi con cuộn tròn màu kem nhạt, mờ, không chi tiết cơ thể, không cơ quan bên trong. Cỏ thấp dưới chân. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): mother elephant with calf silhouette inside illustration
image.alt.en: A mother elephant with a faint calf shape inside
image.alt.vi: Voi mẹ với bóng voi con mờ bên trong
> Ba mươi tư từ. Phù hợp tuổi: chỉ "lớn trong bụng mẹ", không tên cơ quan, không cách con non vào đó. Hình theo Quy ước hình `_topic.md` (bóng con non mờ, không vẽ cơ quan).
> [CẦN KIỂM] Con non của thú có nhau thai nhận chất dinh dưỡng và ô-xi từ máu mẹ qua nhau thai; chữ cho trẻ nói "food and air from its mother's body". Nguồn (chưa mở): Natural History Museum (London), "What is a mammal?"; Encyclopaedia Britannica, "Placental mammal".

#### paragraph read_p3
text.en: After birth, a mother mammal feeds her baby with milk. Milk is the baby's first food. Mammal parents also keep their young warm and safe. Young elephants stay with their family for years and learn where to find water.
text.vi: Sau khi ra đời, thú mẹ nuôi con non bằng sữa. Sữa là thức ăn đầu tiên của con non. Bố mẹ thú còn giữ cho con ấm và an toàn. Voi con ở cùng gia đình nhiều năm và học cách tìm tới chỗ có nước.
image.brief: [ảnh] Một voi con đứng dưới bụng voi mẹ, đang bú sữa, ngoài tự nhiên (xa-van hay rừng thưa), thấy rõ cả hai con (Commons CC0, CC BY, hoặc USFWS phạm vi công cộng). Không người, không xe, không hàng rào vườn thú, không chữ. Từ khoá tìm ảnh (EN): elephant calf suckling mother wild
image.alt.en: A young elephant drinking milk beside its mother
image.alt.vi: Voi con đang bú sữa bên cạnh voi mẹ
> Bốn mươi từ; câu dài nhất mười bốn từ (câu bốn).
> [CẦN KIỂM] Voi con bú sữa tới khoảng hai tới bốn năm và ở trong đàn do voi cái già nhất dẫn; voi đầu đàn nhớ đường tới chỗ có nước trong mùa khô. Nguồn (chưa mở): San Diego Zoo Wildlife Alliance, "African elephant"; Smithsonian's National Zoo, "Asian elephant".

#### think read_think_pouch
label.en: In its mother's pouch
label.vi: Trong túi của mẹ
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung tròn trên nền giấy điệp: chuột túi mẹ nhìn nghiêng, chiếc túi trước bụng hơi phồng. Ba lựa chọn cùng khung, cùng nền cỏ khô. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): kangaroo mother pouch illustration
image.alt.en: A kangaroo mother with a rounded pouch
image.alt.vi: Chuột túi mẹ với chiếc túi phồng trước bụng

#### think read_think_nest
label.en: In a nest of leaves
label.vi: Trong tổ lá
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung: một cái tổ tròn kết bằng lá khô nằm trên mặt đất, trống. Không con vật, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): nest of dry leaves on ground illustration
image.alt.en: An empty nest of dry leaves
image.alt.vi: Một cái tổ lá khô còn trống

#### think read_think_grass
label.en: Alone in the long grass
label.vi: Một mình trong bãi cỏ cao
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung: bãi cỏ cao vàng nhạt, không có con vật nào. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): tall dry grass illustration
image.alt.en: Tall grass with nobody in it
image.alt.vi: Bãi cỏ cao không có ai
> Câu hỏi mười bốn từ (hai câu); lựa chọn dài nhất năm từ. Ba hình là kết quả, không chấm; đoạn bốn trả lời.
> [CẦN KIỂM] Chuột túi đỏ mới sinh dài khoảng hai xăng-ti-mét, nặng dưới một gam, tự bò vào túi mẹ và ở đó khoảng tám tháng. Nguồn (chưa mở): Australian Museum, "Red kangaroo"; San Diego Zoo Wildlife Alliance, "Kangaroo".

#### paragraph read_p4
text.en: Not every mammal starts life the same way. **Marsupials**, like kangaroos, are born tiny and crawl into a **pouch**. They drink milk there for months. Platypuses and echidnas even lay eggs! Their babies hatch, then drink milk too.
text.vi: Không phải con vật có vú nào cũng bắt đầu cuộc đời giống nhau. Thú có túi, như chuột túi, sinh ra rất nhỏ rồi bò vào túi của mẹ. Chúng bú sữa trong túi suốt nhiều tháng. Thú mỏ vịt và thú lông nhím còn đẻ trứng! Con non nở ra, rồi cũng bú sữa.
image.brief: [ảnh] Một con chuột túi mẹ đứng trên đồng cỏ khô, đầu chuột túi con thò ra khỏi túi trước bụng mẹ, thấy rõ cả hai (Commons CC0, CC BY). Không người, không hàng rào vườn thú, không biển chữ. Từ khoá tìm ảnh (EN): kangaroo joey in pouch
image.alt.en: A young kangaroo peeking out of its mother's pouch
image.alt.vi: Chuột túi con thò đầu ra khỏi túi của mẹ
> Ba mươi tám từ. Đoạn bác ý sai `all_mammals_give_birth` (thú mỏ vịt, thú lông nhím đẻ trứng mà vẫn bú sữa).
> [CẦN KIỂM] Thú mỏ vịt, bốn loài thú lông nhím đẻ trứng vỏ mềm; con non nở ra bú sữa. Nguồn (chưa mở): Australian Museum, "Monotremes". Tên VI "thú lông nhím" (echidna) hay "thú lông nhím mỏ ngắn"; PM chốt.

#### paragraph read_p5
text.en: A grown-up mammal can reproduce, and the life cycle starts again. Humans are mammals, too. A baby grows into a child, then a **teenager**, then an adult. Later, adults grow older. Mice race through these stages in months, but elephants take many years.
text.vi: Thú trưởng thành có thể sinh sản, và vòng đời lại bắt đầu. Con người cũng là thú. Em bé lớn lên thành trẻ em, rồi thiếu niên, rồi người lớn. Về sau, người lớn già đi. Chuột đi hết các chặng này trong vài tháng, còn voi cần rất nhiều năm.
image.brief: [ảnh] Một đàn voi đi qua đồng cỏ hay bãi sông: vài voi trưởng thành lớn, một voi già, hai ba voi con nhỏ đi giữa đàn, thấy rõ nhiều cỡ khác nhau (Commons CC0, CC BY); khác ảnh đoạn ba. Không người, không xe, không chữ. Từ khoá tìm ảnh (EN): elephant herd adults calves walking
image.alt.en: An elephant herd with adults and small calves
image.alt.vi: Một đàn voi có voi lớn và voi con
> Bốn mươi ba từ; câu dài nhất mười hai từ. Người chỉ ở mức năm chặng vòng đời (ticket SK-106); ảnh là voi, không ảnh người.
> [CẦN KIỂM] Chuột nhắt có thể sinh sản khi khoảng sáu tới tám tuần tuổi; voi cái thường có con đầu lòng khi khoảng mười tới mười lăm tuổi. Nguồn (chưa mở): Animal Diversity Web, "Mus musculus", "Loxodonta africana".

### new_words
id: a0875276-00de-4f3e-8255-60e454622009
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: reproduce, offspring, marsupial, pouch

## Chơi

> Hàng `arrange_board` / `row` (khớp `thinking_tool: sequence`): cuộc đời một con voi, ý chính một, hai, ba. Năm ô, ô một đặt sẵn (con non lớn trong bụng mẹ), bé đặt bốn thẻ: ra đời và bú sữa → học theo đàn → lớn thành voi trưởng thành → có voi con của mình. Chế độ `check_all`. Bậc 1: `row` có ô mốc, không nhãn mũi tên, không số đo.
> Năm thẻ giấy cắt vuông một trên một, cùng một dáng voi giấy cắt (cùng màu xám ấm, cùng nền cỏ kem), chỉ khác cỡ voi và cảnh. Không nền (`row` không có `background_image`).
> Khác Chơi bài 2 (`axis`). Câu q3 `order_sequence` xếp năm chặng đời người, không lặp chuỗi này.

### arrange
id: ec6628c2-6f76-4778-955e-a4b242f89285
type: arrange_board
version: 1
layout: row
prompt.en: Put an elephant's life in order, from before birth to its own calf.
prompt.vi: Em xếp cuộc đời một con voi theo thứ tự, từ trước khi ra đời tới lúc có voi con.
fixed: arrange_s1
messages.start.en: The first stage is set. What happens when the calf is born?
messages.start.vi: Chặng đầu đã đặt sẵn. Khi voi con ra đời thì sao?
messages.done.en: Yes! Inside mum, milk, family, adult, then a calf of its own.
messages.done.vi: Đúng rồi! Trong bụng mẹ, bú sữa, học theo đàn, trưởng thành, rồi có voi con.

#### slot arrange_s1
answer: arrange_inside

#### slot arrange_s2
answer: arrange_milk

#### slot arrange_s3
answer: arrange_learn

#### slot arrange_s4
answer: arrange_adult

#### slot arrange_s5
answer: arrange_calf

#### card arrange_inside
label.en: Grows inside its mother
label.vi: Lớn lên trong bụng mẹ
image.brief: [hình vẽ] Giấy cắt style E (SK-106), thẻ vuông: voi mẹ xám ấm nhìn nghiêng, bụng tròn, bóng voi con cuộn tròn màu kem mờ bên trong; nền cỏ kem. Năm thẻ cùng dáng voi, cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mother elephant calf inside card illustration
image.alt.en: A mother elephant with a calf shape inside
image.alt.vi: Voi mẹ với bóng voi con bên trong

#### card arrange_milk
label.en: Is born and drinks milk
label.vi: Ra đời và bú sữa
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: voi con rất nhỏ đứng sát dưới bụng voi mẹ, vòi cong lên. Không mũi tên, không chữ, không chi tiết cơ thể. Từ khoá tìm ảnh (EN): baby elephant drinking milk card illustration
image.alt.en: A tiny calf drinking milk under its mother
image.alt.vi: Voi con nhỏ xíu bú sữa dưới bụng mẹ
feedback.en: A newborn calf cannot find food alone yet. What does its mother give it?
feedback.vi: Voi con mới sinh chưa tự tìm được thức ăn. Voi mẹ cho nó gì?

#### card arrange_learn
label.en: Learns from its family
label.vi: Học theo gia đình
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: voi con cỡ vừa đi giữa hai voi lớn, cả ba hướng về một vũng nước xanh nhỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): young elephant walking with family to water card illustration
image.alt.en: A young elephant walking with its family
image.alt.vi: Voi con đi cùng gia đình
feedback.en: This calf is bigger and walks with the herd. Is it still drinking milk only?
feedback.vi: Voi con này đã lớn hơn và đi cùng đàn. Nó còn chỉ bú sữa nữa không?

#### card arrange_adult
label.en: Grows into an adult
label.vi: Lớn thành voi trưởng thành
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: một con voi to, đứng một mình, ngà trắng ngắn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): adult elephant standing card illustration
image.alt.en: A big adult elephant standing alone
image.alt.vi: Một con voi to trưởng thành đứng một mình
feedback.en: This elephant is fully grown. What must happen before it can have a calf?
feedback.vi: Con voi này đã lớn hẳn. Điều gì phải xảy ra trước khi nó có voi con?

#### card arrange_calf
label.en: Has a calf of its own
label.vi: Có voi con của mình
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: một con voi trưởng thành đứng cạnh một voi con mới, nhỏ xíu. Khác thẻ `arrange_milk` (voi con đứng cạnh, không ở dưới bụng). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): adult elephant with new calf card illustration
image.alt.en: A grown elephant beside a brand new calf
image.alt.vi: Voi trưởng thành đứng cạnh một voi con mới sinh
feedback.en: Here a grown elephant has a baby. Does that happen early or late in life?
feedback.vi: Ở đây một con voi lớn đã có con. Điều đó xảy ra sớm hay muộn trong đời?
> `feedback` hỏi về chính thẻ, không nói ô số mấy. `prompt` mười ba từ, `start` mười một từ (hai câu), `done` mười hai từ; `feedback` dài nhất mười bốn từ (hai câu).

## Quiz

> Hình tư duy: sequence (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `true_false` (q1; q6 lời Na), `single_choice` bốn lựa chọn (q2, q5), `order_sequence` (q3, năm thẻ), `fill_blank_bank` (q4, câu Từ mới). Một câu misconception: q6 `all_mammals_give_birth`.
> Dãy format tf, sc, os, fbb, sc, tf (`_topic.md`); khác bài 2.
> Kiểu hình: q1, q6 ảnh thật; q2, q4 ảnh thật; q3, q5 giấy cắt.

### q1
id: a492db2c-b543-4a18-afcb-8ca5453ebf7b
format: true_false
version: 1
dok: 1
prompt.en: After birth, a mother mammal feeds her baby with milk.
prompt.vi: Sau khi ra đời, con non của thú được mẹ nuôi bằng sữa.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A mother cat resting with her newborn kitten
image.alt.vi: Mèo mẹ nằm nghỉ cùng mèo con mới sinh
answer: true
hint.en: Think about the young elephant and its mother.
hint.vi: Em nhớ lại voi con và voi mẹ.
explanation_correct.en: Yes. Milk is a mammal baby's first food.
explanation_correct.vi: Đúng rồi. Sữa là thức ăn đầu tiên của con non loài thú.
explanation_wrong.en: It is true. Every mammal mother makes milk for her young.
explanation_wrong.vi: Câu này đúng. Thú mẹ nào cũng có sữa nuôi con.
feedback_false.en: Kittens, calves and even baby platypuses all drink their mother's milk.
feedback_false.vi: Mèo con, bê con và cả thú mỏ vịt con đều bú sữa mẹ.
> Ảnh đoạn một (mèo mẹ nằm nghỉ với một mèo con mới sinh): tả vật được hỏi.

### q2
id: d86974c8-ce66-45d7-b684-c5d722635f7e
format: single_choice
version: 1
dok: 2
prompt.en: Which of these animals is a marsupial?
prompt.vi: Con vật nào dưới đây là thú có túi?
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A young kangaroo peeking out of its mother's pouch
image.alt.vi: Chuột túi con thò đầu ra khỏi túi của mẹ
hint.en: Which baby is born tiny and keeps growing outside its mother's body?
hint.vi: Con non nào sinh ra rất nhỏ rồi lớn tiếp bên ngoài cơ thể mẹ?
explanation_correct.en: Yes. A koala baby grows in its mother's pouch, like a kangaroo.
explanation_correct.vi: Đúng rồi. Gấu túi con lớn lên trong túi của mẹ, giống chuột túi.
explanation_wrong.en: The answer is the koala. Its tiny baby grows in a pouch.
explanation_wrong.vi: Đáp án là gấu túi. Con non bé xíu của nó lớn lên trong túi.
> DOK 2: áp ý "thú có túi" (đoạn bốn) vào một con vật mới. Gấu trúc là lựa chọn nhiễu có chủ ý (con non rất nhỏ nhưng không có túi). Bốn ảnh chụp ngoài trời, con vật trưởng thành một mình, không thấy con non, không thấy túi (để ảnh không lộ đáp án). Hình câu hỏi là ảnh đoạn bốn; app ẩn.
> [CẦN KIỂM] Gấu túi con ở trong túi mẹ khoảng sáu tháng; gấu trúc lớn sơ sinh nặng khoảng một trăm gam nhưng là thú có nhau thai. Nguồn (chưa mở): Australian Koala Foundation, "Koala life cycle"; Smithsonian's National Zoo, "Giant panda".

#### option q2_koala
correct: true
label.en: Koala
label.vi: Gấu túi
image.brief: [ảnh] Một con gấu túi trưởng thành ôm cành bạch đàn, một mình, không thấy con non (Commons CC0, CC BY). Không người, không tay, không chữ. Từ khoá tìm ảnh (EN): koala sitting eucalyptus tree
image.alt.en: A koala holding on to a tree branch
image.alt.vi: Gấu túi ôm cành cây

#### option q2_panda
correct: false
feedback.en: A panda cub is tiny at birth, but it grows inside its mother.
feedback.vi: Gấu trúc con sinh ra rất nhỏ, nhưng nó lớn lên trong bụng mẹ.
label.en: Giant panda
label.vi: Gấu trúc
image.brief: [ảnh] Một con gấu trúc lớn trưởng thành ngồi ăn tre trong rừng tre hay khu nuôi có cây xanh, không thấy hàng rào có chữ, không có con non (Commons CC0, CC BY). Không người, không chữ. Từ khoá tìm ảnh (EN): giant panda eating bamboo
image.alt.en: A giant panda eating bamboo
image.alt.vi: Gấu trúc đang ăn tre

#### option q2_rabbit
correct: false
feedback.en: Baby rabbits grow inside their mother and are born in a burrow.
feedback.vi: Thỏ con lớn lên trong bụng mẹ và ra đời trong hang.
label.en: Rabbit
label.vi: Con thỏ
image.brief: [ảnh] Một con thỏ hoang hay thỏ nâu ngồi trên bãi cỏ, nhìn nghiêng (Commons CC0, CC BY). Không người, không lồng, không chữ. Từ khoá tìm ảnh (EN): wild rabbit sitting grass
image.alt.en: A brown rabbit sitting on the grass
image.alt.vi: Con thỏ nâu ngồi trên cỏ

#### option q2_monkey
correct: false
feedback.en: A baby monkey grows inside its mother, then clings to her fur.
feedback.vi: Khỉ con lớn lên trong bụng mẹ, rồi bám vào lông mẹ.
label.en: Monkey
label.vi: Con khỉ
image.brief: [ảnh] Một con khỉ trưởng thành ngồi trên cành cây trong rừng, một mình, không có khỉ con (Commons CC0, CC BY). Không người, không chữ. Từ khoá tìm ảnh (EN): macaque monkey sitting branch
image.alt.en: A monkey sitting on a branch
image.alt.vi: Con khỉ ngồi trên cành cây

### q3
id: 8940e040-fb64-4792-a902-682cc3b5c00f
format: order_sequence
version: 1
dok: 2
prompt.en: Humans are mammals, too. Put the stages of a human life in order.
prompt.vi: Con người cũng là thú. Em xếp các chặng trong đời người theo thứ tự.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: An elephant herd with adults and small calves
image.alt.vi: Một đàn voi có voi lớn và voi con
answer: q3_baby, q3_child, q3_teen, q3_adult, q3_older
hint.en: Start with the smallest person. Who grows into whom?
hint.vi: Em bắt đầu từ người nhỏ nhất. Ai lớn lên thành ai?
explanation_correct.en: Yes. A baby becomes a child, a teenager, an adult, then an older adult.
explanation_correct.vi: Đúng rồi. Em bé lớn thành trẻ em, thiếu niên, người lớn, rồi người già.
explanation_wrong.en: The order is baby, child, teenager, adult, then older adult.
explanation_wrong.vi: Thứ tự là em bé, trẻ em, thiếu niên, người lớn, rồi người già.
> DOK 2: áp các chặng của thú vào đời người (đoạn năm). Chỉ mức vòng đời (ticket SK-106). Năm thẻ giấy cắt khung vuông một trên một (khung `order_item`), bộ hình người ở Quy ước hình `_topic.md`. Khác chuỗi Chơi (voi). Hình câu hỏi là ảnh đoạn năm; app ẩn.

#### item q3_baby
label.en: Baby
label.vi: Em bé
image.brief: [hình vẽ] Giấy cắt style E (SK-106), thẻ vuông nền kem: em bé mặc áo liền quần đang bò, nhìn nghiêng, không nét mặt. Năm thẻ cùng nền, cùng hướng nhìn, quần áo đầy đủ. Không chữ, không số. Từ khoá tìm ảnh (EN): baby crawling paper cut illustration
image.alt.en: A baby crawling
image.alt.vi: Em bé đang bò

#### item q3_child
label.en: Child
label.vi: Trẻ em
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: một bạn nhỏ khoảng sáu tuổi đứng, đeo cặp sách nhỏ, nhìn nghiêng, không nét mặt. Không chữ. Từ khoá tìm ảnh (EN): young child standing paper cut illustration
image.alt.en: A young child standing with a small bag
image.alt.vi: Một bạn nhỏ đứng đeo cặp

#### item q3_teen
label.en: Teenager
label.vi: Thiếu niên
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: một bạn thiếu niên cao hơn hẳn, mặc áo phông quần dài, đứng nhìn nghiêng, không nét mặt. Không chữ. Từ khoá tìm ảnh (EN): teenager standing paper cut illustration
image.alt.en: A tall teenager standing
image.alt.vi: Một bạn thiếu niên cao đứng thẳng

#### item q3_adult
label.en: Adult
label.vi: Người lớn
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: một người lớn đứng, mặc áo sơ mi, nhìn nghiêng, không nét mặt. Không chữ. Từ khoá tìm ảnh (EN): adult standing paper cut illustration
image.alt.en: An adult standing
image.alt.vi: Một người lớn đứng

#### item q3_older
label.en: Older adult
label.vi: Người già
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: một người già tóc bạc, lưng hơi còng, chống gậy, nhìn nghiêng, không nét mặt. Không chữ. Từ khoá tìm ảnh (EN): older adult with walking stick paper cut illustration
image.alt.en: An older adult with grey hair and a stick
image.alt.vi: Người già tóc bạc chống gậy

### q4
id: 86857d33-71b0-4268-83b7-2b44d176cddf
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A young elephant drinking milk beside its mother
image.alt.vi: Voi con đang bú sữa bên cạnh voi mẹ
sentence.en: Kittens, foals and calves are all the {1} of mammals.
sentence.vi: Mèo con, ngựa con và bê con đều là {1} của thú.
answers: q4_offspring
hint.en: Which word means the young that living things make?
hint.vi: Từ nào chỉ những con non mà vật sống sinh ra?
explanation_correct.en: Yes. Young animals are the offspring of their parents.
explanation_correct.vi: Đúng rồi. Con non là đời con của bố mẹ chúng.
explanation_wrong.en: The word is offspring. It means the young of a living thing.
explanation_wrong.vi: Từ cần điền là đời con. Đó là con non của một vật sống.
> Câu Từ mới (SK-047), DOK 2: dùng từ core `offspring` cho ba con non mới. Câu không chứa gốc từ. Bốn thẻ là danh từ số nhiều, cùng ảnh chụp ngoài trời khung thẻ từ 4:3. Hình câu hỏi là ảnh đoạn ba; app ẩn.

#### bank q4_offspring
label.en: offspring
label.vi: đời con
image.brief: [ảnh] Một ngựa con đứng sát bên ngựa mẹ trên đồng cỏ, ngựa con chiếm phần lớn khung (Commons CC0, CC BY). Không người, không yên cương, không hàng rào có biển, không chữ. Từ khoá tìm ảnh (EN): foal standing beside mare meadow
image.alt.en: A foal standing close to its mother
image.alt.vi: Ngựa con đứng sát bên ngựa mẹ

#### bank q4_parents
label.en: parents
label.vi: bố mẹ
feedback.en: Parents are the grown-ups. Kittens and foals are the young ones.
feedback.vi: Bố mẹ là con vật đã lớn. Mèo con và ngựa con là con non.
image.brief: [ảnh] Hai con ngựa trưởng thành đứng cạnh nhau trên đồng cỏ, không có ngựa con (Commons CC0, CC BY); khác ảnh `q4_offspring`. Không người, không yên cương, không chữ. Từ khoá tìm ảnh (EN): two adult horses meadow
image.alt.en: Two grown horses standing together
image.alt.vi: Hai con ngựa lớn đứng cạnh nhau

#### bank q4_eggs
label.en: eggs
label.vi: trứng
feedback.en: Kittens, foals and calves are born. They do not come from eggs.
feedback.vi: Mèo con, ngựa con và bê con do mẹ đẻ ra. Chúng không nở từ trứng.
image.brief: [ảnh] Ba bốn quả trứng chim nguyên vỏ trong một cái tổ cỏ khô ngoài trời (Commons CC0, CC BY). Không trứng vỡ, không tay, không chữ. Từ khoá tìm ảnh (EN): bird eggs in grass nest
image.alt.en: Whole eggs in a grass nest
image.alt.vi: Những quả trứng nguyên vỏ trong tổ cỏ

#### bank q4_nests
label.en: nests
label.vi: tổ
feedback.en: A nest is a home some animals build. It is not a young animal.
feedback.vi: Tổ là nhà mà một số con vật làm. Tổ không phải là con non.
image.brief: [ảnh] Một cái tổ chim trống kết bằng cành nhỏ trên chạc cây (Commons CC0, CC BY). Không trứng, không chim, không tay, không chữ. Từ khoá tìm ảnh (EN): empty bird nest twigs tree
image.alt.en: An empty nest of twigs in a tree
image.alt.vi: Một cái tổ cành cây trống trên cây

### q5
id: 9108dd35-df9c-4e73-b54e-8a48840be48e
format: single_choice
version: 1
dok: 3
prompt.en: Baby sea turtles live without a parent. Why does a newborn mammal need one?
prompt.vi: Rùa biển con sống được mà không cần bố mẹ. Vì sao thú mới sinh lại cần mẹ?
image.brief: Dùng lại hình `read_p2`.
image.alt.en: A mother elephant with a faint calf shape inside
image.alt.vi: Voi mẹ với bóng voi con mờ bên trong
hint.en: What is a mammal baby's very first food, and who gives it?
hint.vi: Thức ăn đầu tiên của thú con là gì, và ai cho nó?
explanation_correct.en: Yes. Only its mother can give it milk, so it must stay close.
explanation_correct.vi: Đúng rồi. Chỉ mẹ mới cho được sữa, nên thú con phải ở gần mẹ.
explanation_wrong.en: The answer is milk. A newborn mammal needs its mother's milk to live.
explanation_wrong.vi: Đáp án là sữa. Thú mới sinh cần sữa mẹ để sống.
> DOK 3 "chọn lý do đúng nhất": so một con vật không được chăm (rùa biển) với thú, nối đoạn ba. Câu hỏi hai câu, sáu và bảy từ. Bốn lựa chọn giấy cắt cùng nền kem, cùng một thú con nhìn nghiêng (bê con), chỉ khác cảnh. Hình câu hỏi là hình đoạn hai; app ẩn.
> [CẦN KIỂM] Rùa biển mẹ đẻ trứng trên bãi cát rồi bỏ đi; rùa con tự nở, tự bò ra biển. Nguồn (chưa mở): NOAA Fisheries, "Sea turtles"; Discoverer *Đại dương* bài 6 đã nói rùa biển về bãi đẻ.

#### option q5_milk
correct: true
label.en: It needs its mother's milk to live
label.vi: Nó cần sữa mẹ để sống
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung dọc 4:5, nền kem: bê con đứng sát dưới bụng bò mẹ đang bú, vài giọt sữa trắng nhỏ. Bốn lựa chọn cùng nền, cùng dáng bê con. Không mũi tên, không chữ, không chi tiết cơ thể. Từ khoá tìm ảnh (EN): calf drinking milk from mother illustration
image.alt.en: A calf drinking milk from its mother
image.alt.vi: Bê con bú sữa mẹ

#### option q5_bigger
correct: false
feedback.en: Being bigger does not feed a baby. It still needs food from somewhere.
feedback.vi: To hơn không làm con non no bụng. Nó vẫn cần thức ăn từ đâu đó.
label.en: It is born much bigger than a turtle
label.vi: Nó sinh ra to hơn rùa con nhiều
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: bê con đứng cạnh một rùa biển con nhỏ xíu, thấy rõ chênh lệch cỡ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): calf beside tiny turtle hatchling illustration
image.alt.en: A calf beside a tiny baby turtle
image.alt.vi: Bê con đứng cạnh rùa con nhỏ xíu

#### option q5_shell
correct: false
feedback.en: Many mammals have no shell and do well. The real need is food.
feedback.vi: Nhiều loài thú không có mai mà vẫn sống tốt. Điều cần thật sự là thức ăn.
label.en: It has no shell to protect it
label.vi: Nó không có mai để che chở
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: bê con đứng một mình, cạnh đó một chiếc mai rùa rỗng nhỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): calf beside empty turtle shell illustration
image.alt.en: A calf next to an empty turtle shell
image.alt.vi: Bê con cạnh một chiếc mai rùa rỗng

#### option q5_eyes
correct: false
feedback.en: Calves and foals can see at birth, yet they still need milk.
feedback.vi: Bê con và ngựa con sinh ra đã nhìn thấy, nhưng vẫn cần bú sữa.
label.en: It cannot see when it is born
label.vi: Nó sinh ra chưa nhìn thấy gì
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng nền: bê con nằm cuộn trên cỏ, mắt là một vệt cong khép lại. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): calf lying eyes closed illustration
image.alt.en: A calf lying down with its eyes shut
image.alt.vi: Bê con nằm, mắt nhắm
> [CẦN KIỂM] Bê con, ngựa con sinh ra đã mở mắt; mèo con, chó con mới sinh nhắm mắt khoảng một tới hai tuần. Nguồn (chưa mở): Encyclopaedia Britannica, "Calf"; ASPCA hay RSPCA, "Kitten development".

### q6
id: d8643f01-3b46-49c9-9e0c-7fd05886360d
format: true_false
version: 1
dok: 3
misconception: all_mammals_give_birth
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: A platypus lays eggs, so it cannot be a mammal.
statement.vi: Thú mỏ vịt đẻ trứng, nên nó không thể là con vật có vú.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Một con thú mỏ vịt bơi gần mặt nước hay nằm trên bờ suối, thấy rõ mỏ dẹt và lông nâu (Commons CC0, CC BY); khác ảnh thẻ thưởng. Không trứng, không con non, không người, không tay, không chữ. Từ khoá tìm ảnh (EN): platypus swimming stream
image.alt.en: A platypus swimming in a stream
image.alt.vi: Thú mỏ vịt bơi trong suối
hint.en: Think about what a baby platypus drinks after it hatches.
hint.vi: Em nghĩ xem thú mỏ vịt con uống gì sau khi nở.
explanation_correct.en: Platypuses lay eggs, but they have fur and feed their babies milk. They are mammals.
explanation_correct.vi: Thú mỏ vịt đẻ trứng, nhưng chúng có lông mao và nuôi con bằng sữa. Chúng là thú.
explanation_wrong.en: It is false. A platypus has fur and makes milk, so it is a mammal.
explanation_wrong.vi: Câu này sai. Thú mỏ vịt có lông mao và có sữa, nên nó là thú.
feedback_true.en: Baby platypuses drink milk from their mother. That is what mammals do.
feedback_true.vi: Thú mỏ vịt con bú sữa mẹ. Đó là điều loài thú làm.
> DOK 3: bắt lỗi lời Na (ý sai `all_mammals_give_birth`). Câu `statement` mười từ. `explanation_correct` đứng một mình (thẻ ôn): hai câu mười hai và ba từ. Ảnh thú mỏ vịt bơi: tả con vật được nói tới, không tả trứng.

## Câu hỏi mở

> Câu so sánh (DOK 3), nối ý chính một và hai với đoạn bốn. Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: 5e28a59c-4e5e-429b-9b30-ccf0b0f8f669
type: open_response
version: 1
dok: 3
prompt.en: How is a kangaroo's start in life different from an elephant's?
prompt.vi: Chuột túi bắt đầu cuộc đời khác voi như thế nào?
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung ngang 5:2, hai nửa cạnh nhau cùng nền cỏ kem: nửa trái chuột túi mẹ có đầu chuột túi con thò ra khỏi túi, nửa phải voi mẹ với voi con đứng sát bên. Không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): kangaroo with joey and elephant with calf side by side illustration
image.alt.en: A kangaroo with joey beside an elephant with calf
image.alt.vi: Chuột túi mẹ có con bên cạnh voi mẹ có con
hints.1.en: Think about where each baby grows before it is born.
hints.1.vi: Em nghĩ xem mỗi con non lớn lên ở đâu trước khi ra đời.
hints.2.en: How big is each baby at birth, and where does it go next?
hints.2.vi: Mỗi con non to cỡ nào khi ra đời, và sau đó nó ở đâu?
sample.en: An elephant calf grows inside its mother for a long time and is born big. A kangaroo is born tiny. Then it grows in its mother's pouch, drinking milk.
sample.vi: Voi con lớn lên trong bụng mẹ rất lâu và sinh ra đã to. Chuột túi sinh ra rất nhỏ. Rồi nó lớn tiếp trong túi của mẹ và bú sữa.
> Câu hỏi mười một từ; câu mẫu ba mươi từ (giới hạn bốn mươi). Ý chấm bốn, ba, bốn từ.

#### point open_inside
text.en: Elephant grows inside mother
text.vi: Voi con lớn trong bụng mẹ

#### point open_tiny
text.en: Kangaroo born tiny
text.vi: Chuột túi sinh ra rất nhỏ

#### point open_pouch
text.en: Kangaroo grows in pouch
text.vi: Chuột túi lớn tiếp trong túi

## Từ vựng

> Bốn từ core (reproduce, offspring, marsupial, pouch), cả bốn in đậm một lần ở phần Đọc; một từ extra (teenager, in đậm ở đoạn năm). Không lặp từ core đã học (`mammal`, `milk`, `fur`, `life_cycle`, `born`, `baby`, `adult`).

### reproduce
id: 326c0990-b9a0-47d9-b9c3-a6d0e89e13fb
tier: core
term.en: reproduce
term.vi: sinh sản
example.en: Cats reproduce by having kittens.
example.vi: Mèo sinh sản bằng cách đẻ ra mèo con.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: An elephant herd with adults and small calves
image.alt.vi: Một đàn voi có voi lớn và voi con

### offspring
id: b781feb1-98f9-433a-9efd-3a5eee9d08cc
tier: core
term.en: offspring
term.vi: đời con
example.en: A foal is the offspring of a horse.
example.vi: Ngựa con là đời con của ngựa.
image.brief: Dùng lại hình `q4_offspring`.
image.alt.en: A foal standing close to its mother
image.alt.vi: Ngựa con đứng sát bên ngựa mẹ

### marsupial
id: c6e49522-9adf-4f3c-88fe-e555422c0436
tier: core
term.en: marsupial
term.vi: thú có túi
example.en: A koala is a marsupial from Australia.
example.vi: Gấu túi là một loài thú có túi ở nước Úc.
image.brief: Dùng lại hình `q2_koala`.
image.alt.en: A koala holding on to a tree branch
image.alt.vi: Gấu túi ôm cành cây

### pouch
id: 0517de82-27fb-4e79-aeab-6c325efa2a2a
tier: core
term.en: pouch
term.vi: cái túi (của thú có túi)
example.en: The joey peeks out of its mother's pouch.
example.vi: Chuột túi con thò đầu ra khỏi túi của mẹ.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A young kangaroo peeking out of its mother's pouch
image.alt.vi: Chuột túi con thò đầu ra khỏi túi của mẹ

### teenager
id: 4bce62fb-27fe-4329-97de-ebead4736b4a
tier: extra
term.en: teenager
term.vi: thiếu niên
example.en: A teenager is older than a child but not yet an adult.
example.vi: Thiếu niên lớn hơn trẻ em nhưng chưa là người lớn.
image.brief: Dùng lại hình `q3_teen`.
image.alt.en: A tall teenager standing
image.alt.vi: Một bạn thiếu niên cao đứng thẳng

## Thưởng

### platypus
id: 29dfb18f-7d6f-475e-a659-fa02bb029d24
set: new_life
rarity: rare
name.en: Platypus
name.vi: Thú mỏ vịt
tag.en: A mammal that lays eggs
tag.vi: Loài thú đẻ trứng
fact.en: A platypus lays one to three eggs, each smaller than a grape. They hatch after about ten days.
fact.vi: Thú mỏ vịt đẻ một tới ba quả trứng, mỗi quả nhỏ hơn quả nho. Trứng nở sau khoảng mười ngày.
image.brief: [ảnh] Thú mỏ vịt trên bờ suối hay dưới nước trong, cắt vuông, thấy rõ mỏ dẹt, chân màng (Commons CC0, CC BY, **không** CC BY-SA); khác ảnh câu q6. Không người, không tay, không chữ. Từ khoá tìm ảnh (EN): platypus close up bill
image.alt.en: A platypus with its flat bill and webbed feet
image.alt.vi: Thú mỏ vịt với chiếc mỏ dẹt và chân có màng
> [CẦN KIỂM] Thú mỏ vịt cái thường đẻ hai trứng (một tới ba), trứng dài khoảng mười một tới mười bốn mi-li-mét, ấp khoảng mười ngày. Nguồn (chưa mở): Australian Museum, "Platypus"; Animal Diversity Web, "Ornithorhynchus anatinus". `fact` thẻ không trùng đoạn bốn (đoạn chỉ nói "đẻ trứng").

## Ghi chú cho hoạ sĩ

- **Ảnh thật (mười bảy):** w1 mèo con ngủ; bốn con vật w2 (bò, gà mái, ếch, cá sấu); `read_p1` mèo mẹ và một mèo con mới sinh; `read_p3` voi con bú mẹ; `read_p4` chuột túi con thò đầu khỏi túi; `read_p5` đàn voi nhiều cỡ; bốn con vật q2 (gấu túi, gấu trúc, thỏ, khỉ; không thấy con non, không thấy túi); bốn thẻ q4 (ngựa con bên mẹ, hai ngựa lớn, trứng trong tổ cỏ, tổ cành trống); q6 thú mỏ vịt bơi; thẻ thưởng thú mỏ vịt cận cảnh. Không người, không tay, không chữ, không vòng cổ, thẻ tai; không cảnh sinh nở, không giao phối, không trứng vỡ.
- **Giấy cắt style E (SK-106):** voi mẹ có bóng con non mờ bên trong (`read_p2`, `arrange_inside`; chỉ dáng, không cơ quan); ba `think` cùng khung tròn; năm thẻ Chơi cùng dáng voi; năm hình người q3 (bộ chung của chủ đề, Quy ước hình); bốn lựa chọn q5 cùng dáng bê con; câu hỏi mở hai nửa. Không mũi tên, không chữ, không số.
- **Chuỗi cùng cảnh (luật khung 8):** năm thẻ Chơi một dáng voi, một nền; năm hình người cùng nền, cùng hướng; bốn lựa chọn q5 cùng bê con.
- **Ảnh thật: mười bảy. Hình vẽ (giấy cắt) mới: mười chín** (một đoạn; ba `think`; năm thẻ Chơi; năm thẻ q3; bốn lựa chọn q5; câu hỏi mở). Mượn bài khác: không.
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu q1 (hiện) | 2 |
| `read_p2` | đoạn hai, hình câu q5 (ẩn) | 2 |
| `read_p3` | đoạn ba, hình câu w2 (ẩn), hình câu q4 (ẩn) | 3 |
| `read_p4` | đoạn bốn, hình câu q2 (ẩn), từ `pouch` | 3 |
| `read_p5` | đoạn năm, hình câu q3 (ẩn), từ `reproduce` | 3 |
| `q2_koala` | lựa chọn q2, từ `marsupial` | 2 |
| `q3_teen` | thẻ q3, từ `teenager` | 2 |
| `q4_offspring` | thẻ q4, từ `offspring` | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: w1 mèo con ngủ, bốn lựa chọn w2, `read_p1` (q1), bốn lựa chọn q2, năm thẻ q3, bốn thẻ q4, bốn lựa chọn q5, ảnh thú mỏ vịt q6. Không ảnh nào hiện hai lần; không ảnh nào vừa là lựa chọn vừa là thẻ.
- **Khó tìm:** voi con bú mẹ ngoài tự nhiên CC BY (nếu chỉ có ảnh vườn thú, chọn ảnh không thấy hàng rào, biển); thú lông nhím không cần ảnh (chỉ trong chữ). Thú mỏ vịt hai ảnh khác nhau (q6 bơi, thẻ thưởng cận cảnh).

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` (w1, ôn `lon-len/con-vat-de-con`), `single_choice` (w2, ôn `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`, cả hai đã có `id`). Đọc: `read_passage` (năm đoạn, `stop.after: 3`, ba `think`, không `fact`, năm từ in đậm), `word_list` (bốn từ core). Chơi: `arrange_board` `row` (năm ô, `fixed: arrange_s1`, bốn thẻ bé đặt, không nền). Không Thí nghiệm. Quiz: `true_false` ×2 (q6 lời Na), `single_choice` ×2, `order_sequence` (năm thẻ), `fill_blank_bank` (bốn thẻ). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `platypus` (`rare`, bộ mới `new_life`).
- **Tham chiếu:** `misconception: all_mammals_give_birth` (q6) → `_topic.md`. Không mượn hình bài khác. Chạy `ids` theo thứ tự `_topic.md` → bài 1 → 2 → 3 → 4 (bài 2, 3, 4 ôn và mượn hình bài trước).
- **Bold khác dạng từ:** `**Marsupials**` (đoạn bốn, viết hoa đầu câu, đuôi -s) trỏ từ `marsupial`. `**teenager**` là từ `extra`.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 43 · 34 · 40 · 38 · 43 = 198; câu Dừng lại nghĩ mười bốn; câu hỏi mở 11; câu mẫu 30; ý dài nhất 4. Câu EN dài nhất mười bốn từ (đoạn một câu hai, đoạn ba câu bốn, `feedback` Chơi). Mục tiêu chín từ.
- **Giọng đọc:** VI không chữ số; nghe thử "thú mỏ vịt", "thú lông nhím", "đời con", "gấu túi", "thiếu niên". EN nghe thử "marsupial", "echidnas", "platypuses", "offspring".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** reproduce, offspring, marsupial, pouch, platypus, echidna, kangaroo, koala, foal, teenager, peanut.
