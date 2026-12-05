---
id: 0c5d0069-4f92-4e82-a2c6-548f3d1bfc86
topic: di-truyen-va-thich-nghi
slug: con-giong-bo-me
order: 1
stage: opener
est_minutes: 15
sensitive: false
archived: false
ai_draft: true
thinking_tool: spectrum
---

## Tiêu đề
en: Offspring: alike but not the same
vi: Con giống bố mẹ nhưng không y hệt
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (`evolution-and-inheritance` bài 1).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-109, ngày 05/12/2026, người A. Mọi dòng `id:` để trống; dev chạy `ids` sau `_topic.md`.

## Mục tiêu
en: I can explain why offspring look like their parents, but not exactly.
vi: Em giải thích được vì sao con giống bố mẹ, nhưng không giống hệt.
> Mười hai từ EN. G1–G5: một hiện tượng chung của sự sống; ví dụ là con vật và cây, không ví dụ người (ticket SK-109 Luật riêng).
> Ranh giới (G4): *Vòng đời và sinh sản* bài 5 đã dạy "hạt có hai bố mẹ nên mỗi cây con hơi khác; cành giâm một bố mẹ nên là bản sao". Bài này chỉ ôn ý đó ở w2, rồi đào sâu sang con vật: thừa hưởng từ cả hai bên, lứa con khác nhau, từ `variation`, cây gia đình của con vật.

## Ý chính
1.en: Offspring inherit features from both of their parents.
1.vi: Con thừa hưởng đặc điểm từ cả bố và mẹ.
2.en: Offspring of the same parents are all a little different.
2.vi: Các con của cùng bố mẹ đều hơi khác nhau.
3.en: A family tree shows how features pass down through generations.
3.vi: Cây gia đình cho thấy đặc điểm truyền qua các thế hệ thế nào.
> Từ cụ thể tới trừu tượng: con thừa hưởng từ hai bên → anh chị em cùng lứa khác nhau (biến dị) → đặc điểm truyền qua nhiều đời. Câu EN tám, mười, mười từ.
> Ghép ý chính với đoạn đọc (đếm tay; máy chạy `--key-points` lại): ý một ↔ đoạn hai (trùng nguyên câu đầu); ý hai ↔ đoạn ba (trùng nguyên câu đầu); ý ba ↔ đoạn bốn (trùng nguyên câu đầu). Đoạn một chung "offspring", "parents" với ý một (hai từ), ít hơn đoạn hai (năm từ).

## Khởi động

> Hai câu, DOK một: w1 ôn Explorer *Lớn lên* bài 4 (có con non sinh ra đã giống bố mẹ); w2 ôn Scientist *Vòng đời và sinh sản* bài 5 (cành giâm là bản sao của cây mẹ), làm nền cho đoạn hai: con vật có hai bố mẹ nên nhận một kiểu pha trộn.

### w1
id: fad30d1b-82bd-4750-b4b9-0b5c69042902
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: lon-len/con-vat-doi-hinh-dang
prompt.en: Which young animal already looks like its parents?
prompt.vi: Con non nào sinh ra đã trông giống bố mẹ?
image.brief: [ảnh] Một bãi cỏ xanh ven ao buổi sáng, có vài bụi lau, không con vật nào (Commons CC0, CC BY). Không người, không chữ, không hàng rào. Từ khoá tìm ảnh (EN): grassy meadow beside pond morning
image.alt.en: A grassy meadow beside a pond
image.alt.vi: Bãi cỏ xanh bên bờ ao
hint.en: Look for a young animal with the same body shape as a grown-up.
hint.vi: Em tìm con non có dáng cơ thể giống con trưởng thành.
explanation_correct.en: Yes. A foal is born with long legs and a mane, like its parents.
explanation_correct.vi: Đúng rồi. Ngựa con sinh ra đã có chân dài và bờm, giống bố mẹ.
explanation_wrong.en: The answer is the foal. It already has the body shape of a horse.
explanation_wrong.vi: Đáp án là ngựa con. Nó đã có dáng cơ thể của một con ngựa.
> Bốn lựa chọn ảnh chụp màu ngoài trời. Hình câu hỏi là cảnh trống (app ẩn); `alt` không gọi tên đáp án.

#### option w1_foal
correct: true
label.en: A foal
label.vi: Ngựa con
image.brief: [ảnh] Một con ngựa con đứng một mình trên đồng cỏ, nhìn nghiêng, thấy rõ chân dài và bờm ngắn (Commons CC0, CC BY); không phải ảnh đoạn một. Không người, không yên cương, không dây, không hàng rào nổi bật, không chữ. Từ khoá tìm ảnh (EN): foal standing meadow side view
image.alt.en: A young foal standing on grass
image.alt.vi: Một chú ngựa con đứng trên cỏ

#### option w1_tadpole
correct: false
feedback.en: A tadpole has a tail and no legs yet. It changes a lot first.
feedback.vi: Nòng nọc có đuôi và chưa có chân. Nó còn thay đổi nhiều.
label.en: A tadpole
label.vi: Nòng nọc
image.brief: [ảnh] Một con nòng nọc trong nước ao trong, chụp cận từ trên hoặc nhìn ngang, thấy đuôi, chưa có chân (Commons CC0, CC BY). Không tay, không lưới, không chữ. Từ khoá tìm ảnh (EN): tadpole pond water close up
image.alt.en: A tadpole swimming in clear water
image.alt.vi: Một con nòng nọc bơi trong nước trong

#### option w1_caterpillar
correct: false
feedback.en: A caterpillar must turn into a butterfly before it looks like its parents.
feedback.vi: Sâu bướm phải hoá thành bướm rồi mới giống bố mẹ.
label.en: A caterpillar
label.vi: Sâu bướm
image.brief: [ảnh] Một con sâu bướm xanh bò trên lá (Commons CC0, CC BY), không có bướm trong ảnh. Không tay, không chữ. Từ khoá tìm ảnh (EN): green caterpillar on leaf
image.alt.en: A green caterpillar on a leaf
image.alt.vi: Một con sâu bướm xanh trên lá

#### option w1_ladybird_larva
correct: false
feedback.en: A ladybird larva is long and spiky. Its parents are round and spotted.
feedback.vi: Ấu trùng bọ rùa dài và có gai. Bố mẹ nó thì tròn và có chấm.
label.en: A ladybird larva
label.vi: Ấu trùng bọ rùa
image.brief: [ảnh] Một ấu trùng bọ rùa dài, sẫm màu có đốm cam, bò trên lá (Commons CC0, CC BY), không có bọ rùa trưởng thành trong ảnh. Đúng ấu trùng bọ rùa, không nhầm sâu khác. Không tay, không chữ. Từ khoá tìm ảnh (EN): ladybird larva on leaf
image.alt.en: A long, spiky ladybird larva on a leaf
image.alt.vi: Ấu trùng bọ rùa dài, có gai trên lá
> Ba lựa chọn sai là con non biến thái (Explorer *Lớn lên* bài 4, *Vòng đời* bài 3), nên chỉ ngựa con giống bố mẹ ngay khi sinh.

### w2
id: 4ca449d5-eb42-404d-9f96-35b867794bcd
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: vong-doi-va-sinh-san/hat-hay-canh
prompt.en: A plant grown from a cutting is an exact copy of its parent.
prompt.vi: Cây mọc từ cành giâm là bản sao giống hệt cây mẹ.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `cuttingGlass`, khung ngang 4:3: một cành cây lá xanh cắm trong cốc nước trong, thấy rễ trắng mới mọc dưới nước, đặt trên bậu cửa có nắng. Cốc trơn, không nhãn, không chữ, không tay. (Vẽ thay ảnh: không có ảnh CC0, CC BY nào không chữ, không tay.) Từ khoá tìm ảnh (EN): plant cutting roots in glass of water illustration
image.alt.en: A plant cutting growing roots in water
image.alt.vi: Cành giâm đang ra rễ trong nước
answer: true
hint.en: Think about how many parents a cutting has.
hint.vi: Em nghĩ xem một cành giâm có mấy bố mẹ.
explanation_correct.en: Yes. A cutting has only one parent, so it carries the same information.
explanation_correct.vi: Đúng rồi. Cành giâm chỉ có một bố mẹ, nên mang cùng thông tin với cây mẹ.
explanation_wrong.en: It is true. A cutting has one parent, so it is an exact copy.
explanation_wrong.vi: Câu này đúng. Cành giâm có một bố mẹ, nên là bản sao giống hệt.
feedback_false.en: A cutting comes from just one plant. Nothing from a second parent mixes in.
feedback_false.vi: Cành giâm đến từ đúng một cây. Không có gì từ bố mẹ thứ hai trộn vào.

## Đọc

> Năm đoạn, hai trăm mười bảy từ EN (đếm tay 05/12: bốn mươi tư, bốn mươi, bốn mươi sáu, bốn mươi ba, bốn mươi tư), mỗi câu tối đa mười bốn từ. Ký tự EN (bỏ `**`, `{key}`, đếm tay): khoảng 215 · 235 · 267 · 262 · 244. VI khoảng 175 · 210 · 230 · 256 · 255. Dưới mức 290 / 270; dài nhất là đoạn ba EN.
> Mạch: con luôn cùng loài và giống bố mẹ (nhắc lại) → con thừa hưởng từ cả hai bên, mỗi con một kiểu pha trộn → anh chị em cùng lứa khác nhau, đó là biến dị → cây gia đình của ngựa cho thấy một đặc điểm truyền qua ba đời → biến dị có ở khắp nơi; có khác biệt do bố mẹ, có khác biệt do nơi sống (cầu sang bài 2).
> Dừng lại nghĩ sau đoạn hai: mèo mẹ có năm con, chúng có giống hệt nhau không; đoạn ba trả lời.
> Từ in đậm: inherit (đoạn hai), litter, variation (đoạn ba), family tree (đoạn bốn). Không in đậm `offspring`, `generation`, `characteristic` (từ của *Vòng đời*, *Đa dạng sự sống*).
> Không ví dụ người, không "em giống ai trong nhà" (ticket SK-109 Luật riêng). "Information" thay cho gen, ADN.

### read
id: 350fdabe-80d8-4754-8801-e03017272b18
type: read_passage
version: 1
stop.after: 2
stop.question.en: One mother cat has five kittens. Will they all look exactly the same?
stop.question.vi: Một mèo mẹ sinh năm mèo con. Chúng có giống hệt nhau không?

#### paragraph read_p1
text.en: A kitten grows up to be a cat, never a dog. Offspring are always the same kind of living thing as their parents. They also look a lot like them. A foal has long legs and a mane, just like its mum and dad.
text.vi: Mèo con lớn lên thành mèo, không bao giờ thành chó. Con luôn cùng loài với bố mẹ. Con cũng trông rất giống bố mẹ. Ngựa con có chân dài và bờm, cũng như ngựa bố và ngựa mẹ.
image.brief: [ảnh] Một con ngựa mẹ và ngựa con đứng cạnh nhau trên đồng cỏ, nhìn nghiêng, thấy rõ chân dài và bờm của cả hai (Commons CC0, CC BY); khác ảnh `w1_foal`. Không người, không yên cương, không chữ. Từ khoá tìm ảnh (EN): mare and foal meadow side view
image.alt.en: A mother horse and her foal on grass
image.alt.vi: Ngựa mẹ và ngựa con trên đồng cỏ
> Bốn mươi bốn từ; câu dài nhất mười hai từ (câu hai). Nhắc lại `offspring` (*Vòng đời* bài 1), không in đậm.

#### paragraph read_p2
text.en: Offspring **inherit** features from both of their parents. Information passes from each parent to the young. So a calf may have its mother's white face and its father's black coat. Each young animal gets its own mix of both parents.
text.vi: Con thừa hưởng đặc điểm từ cả bố và mẹ. Thông tin truyền từ bố và từ mẹ sang con. Vì vậy, một con bê có thể có mặt trắng giống mẹ và bộ lông đen giống bố. Mỗi con non nhận một kiểu pha trộn riêng của bố và mẹ.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 3:2, mẫu ba con bò đứng trên cỏ, cách nhau, nhìn nghiêng: bò mẹ lông nâu đỏ mặt trắng (bên trái), bò bố lông đen tuyền (bên phải), con bê lông đen mặt trắng ở giữa, nhỏ hơn. Không đường nối, không mũi tên, không chữ, không người. Từ khoá tìm ảnh (EN): red cow white face black bull black calf white face illustration
image.alt.en: Red cow, black bull and their white-faced calf
image.alt.vi: Bò mẹ nâu đỏ, bò bố đen và con bê mặt trắng
> Bốn mươi từ; câu dài nhất mười bốn từ (câu ba). `inherit` in đậm đúng dạng.
> [CẦN KIỂM] Bò Hereford (nâu đỏ, mặt trắng) lai bò Angus (đen) cho bê đen mặt trắng ("black baldy"): mặt trắng và lông đen đều là đặc điểm trội. Nguồn (chưa mở): Oklahoma State University, "Breeds of Livestock: Black Baldy"; University of Nebraska–Lincoln Extension, "Coat color inheritance in cattle". Chữ trẻ đọc nói "may have", không giải thích trội lặn.

#### think read_think_same
label.en: Yes, all exactly the same
label.vi: Có, giống hệt nhau
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `kittenLitter`, khung tròn: một mèo mẹ đen trắng nằm, cạnh là năm mèo con giống hệt nhau, cùng một kiểu đốm trắng. Ba lựa chọn cùng nền, cùng tư thế mèo mẹ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mother cat five identical kittens illustration
image.alt.en: A mother cat with five identical kittens
image.alt.vi: Mèo mẹ và năm mèo con giống hệt nhau

#### think read_think_different
label.en: No, each one a bit different
label.vi: Không, mỗi con hơi khác
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `kittenLitter`, cùng nền: mèo mẹ đen trắng và năm mèo con, mỗi con một lượng lông trắng khác, một con đuôi vằn, cỡ hơi khác nhau. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mother cat five different kittens illustration
image.alt.en: A mother cat with five different kittens
image.alt.vi: Mèo mẹ và năm mèo con khác nhau

#### think read_think_mum
label.en: All exactly like their mum
label.vi: Con nào cũng y như mẹ
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `kittenLitter`, cùng nền: mèo mẹ đen trắng và năm mèo con mỗi con là bản thu nhỏ y hệt mèo mẹ, cùng đốm. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mother cat five tiny copies kittens illustration
image.alt.en: A mother cat with five tiny copies of herself
image.alt.vi: Mèo mẹ và năm mèo con y hệt mẹ
> Câu hỏi mười ba từ (hai câu, bảy và sáu); lựa chọn dài nhất sáu từ. Ba hình là kết quả, không chấm; đoạn ba trả lời. Hai hình "giống hệt nhau" và "y như mẹ" khác nhau ở chỗ mèo con có giống mèo mẹ không.

#### paragraph read_p3
text.en: Offspring of the same parents are all a little different. Look at a **litter** of kittens, born together to one mother. One has more white fur, another has a striped tail. Their sizes differ, too. These differences between living things of one kind are called **variation**.
text.vi: Các con của cùng bố mẹ đều hơi khác nhau. Em hãy nhìn một lứa mèo con, cùng một mẹ sinh ra. Con này nhiều lông trắng hơn, con kia có đuôi vằn. Chúng cũng to nhỏ khác nhau. Sự khác nhau giữa các sinh vật cùng loài gọi là biến dị.
image.brief: [ảnh] Một lứa bốn tới sáu mèo con nằm chung trong một giỏ hay ổ vải, màu lông khác nhau rõ (đen trắng, vằn, vàng, xám), nhìn từ trên hơi chéo (Commons CC0, CC BY). Không người, không tay, không chữ, không nhãn trên giỏ. Từ khoá tìm ảnh (EN): litter of kittens different colours basket
image.alt.en: A litter of kittens with different coats
image.alt.vi: Một lứa mèo con với bộ lông khác nhau
> Bốn mươi sáu từ; câu dài nhất mười một từ (câu hai, câu năm). `**litter**`, `**variation**` đúng dạng.
> [CẦN KIỂM] Thuật ngữ VI "biến dị" (sách Sinh học lớp chín dùng "biến dị"); có thể nhẹ hơn cho bé chín tới mười một tuổi: "sự khác nhau giữa các cá thể". Nhờ pm hỏi người chuyên môn. Mèo con cùng lứa có thể khác bố (mèo mẹ giao phối với nhiều mèo đực); chữ trẻ đọc nói "one mother", không nói "one father".

#### paragraph read_p4
text.en: A **family tree** shows how features pass down through generations. Lines link grandparents to parents, and parents to their offspring. Look at one horse family. The grandmother, mother and foal all have a white face stripe. Other features change a little each time.
text.vi: Cây gia đình cho thấy đặc điểm truyền qua các thế hệ thế nào. Các đường nối ông bà với bố mẹ, rồi bố mẹ với con. Em hãy nhìn một gia đình ngựa. Ngựa bà, ngựa mẹ và ngựa con đều có một vệt trắng trên mặt. Những đặc điểm khác thì đổi đi một chút qua mỗi đời.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `horseTree`, khung ngang 3:2: cây gia đình ba đời của ngựa, đọc từ trên xuống. Hàng trên: ngựa bà (nâu, vệt trắng dọc mặt) và ngựa ông (xám); hàng giữa: ngựa mẹ (nâu nhạt, vệt trắng) và ngựa bố (đen); hàng dưới: ngựa con (nâu sẫm, vệt trắng). Mỗi con là một đầu ngựa nhìn chính diện trong một ô tròn; dải giấy mảnh nối cặp ông bà xuống ngựa mẹ, nối cặp bố mẹ xuống ngựa con. Không mũi tên, không chữ, không tên, không số. Từ khoá tìm ảnh (EN): horse family tree three generations white blaze illustration
image.alt.en: A horse family tree with a face stripe passed down
image.alt.vi: Cây gia đình ngựa, vệt trắng trên mặt truyền xuống
> Bốn mươi ba từ; câu dài nhất mười một từ (câu bốn). Cây gia đình chỉ vẽ cho ngựa, không người (ticket SK-109 Luật riêng). VI "Ngựa bà" nghe thử; nếu lạ tai thì đổi "Ngựa bà ngoại".
> [CẦN KIỂM] Vệt trắng trên mặt ngựa (blaze, star, stripe) phần lớn do di truyền, đi theo dòng họ. Nguồn (chưa mở): UC Davis Veterinary Genetics Laboratory, "Horse Coat Color Tests" phần white markings; The Horse, "Genetics of white markings". Thuật ngữ VI "cây gia đình" (bài dùng thay "sơ đồ phả hệ") chờ người chuyên môn chốt.

#### paragraph read_p5
text.en: Variation is everywhere in nature. No two zebras have the same stripes. No two leaves on a tree are exactly alike. Some differences come from parents, but some come from where a living thing grows. The next lesson shows how to tell them apart.
text.vi: Biến dị có ở khắp nơi trong tự nhiên. Không có hai con ngựa vằn nào có sọc giống nhau. Không có hai chiếc lá nào trên một cây giống hệt nhau. Có khác biệt do bố mẹ truyền cho, có khác biệt do nơi sinh vật lớn lên. Bài sau sẽ giúp em phân biệt hai loại này.
image.brief: [ảnh] Hai con ngựa vằn đứng sát cạnh nhau trên đồng cỏ khô, nhìn nghiêng, thấy rõ sọc mỗi con một kiểu (Commons CC0, CC BY, hoặc NPS, USFWS phạm vi công cộng). Không người, không xe, không hàng rào, không chữ. Từ khoá tìm ảnh (EN): two zebras side by side stripes
image.alt.en: Two zebras side by side with different stripes
image.alt.vi: Hai con ngựa vằn đứng cạnh nhau, sọc khác nhau
> Bốn mươi bốn từ; câu dài nhất mười bốn từ (câu bốn). Câu bốn, năm là cầu sang bài 2.
> [CẦN KIỂM] Mỗi con ngựa vằn có kiểu sọc riêng, không con nào trùng. Nguồn (chưa mở): Smithsonian's National Zoo, "Grevy's zebra"; San Diego Zoo Wildlife Alliance, "Zebra".

### new_words
id: 824b4d07-0a94-45c7-b2aa-90ed43147cf7
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: inherit, variation, litter, family_tree

## Chơi

> Trục `arrange_board` / `axis` (khớp `thinking_tool: spectrum`): "ít trắng → nhiều trắng", ý chính hai (con cùng bố mẹ khác nhau). Năm ô, ô ba đặt sẵn là mèo mẹ đen trắng, bé đặt bốn mèo con cùng lứa: hai con ít trắng hơn mẹ (bên trái), hai con nhiều trắng hơn mẹ (bên phải). Chế độ `check_all`. Bậc 1: `axis` có ô mốc, không số đo.
> Ý của bảng: mèo con cùng bố mẹ nằm rải hai bên mèo mẹ, không con nào y như mẹ, không con nào y như nhau: đó là biến dị. Bảng nối thẳng thí nghiệm đo hạt đậu (cũng xếp từ ít tới nhiều).
> Năm thẻ giấy cắt style E mẫu `kittenLitter`, cùng tư thế ngồi nhìn nghiêng, cùng nền kem, crop vuông một trên một; chỉ khác lượng lông trắng (và cỡ, tư thế tai một chút). `axis` không có `background_image`.
> Nhãn thẻ dài nhất: EN "Kitten in white socks" hai mươi mốt ký tự, từ dài nhất "White-chin" mười ký tự; VI "Mèo con đi tất trắng" hai mươi ký tự (luật SK-116: EN hai mươi hai, VI hai mươi mốt, từ EN mười). Nhãn tả chỗ lông trắng, không nói "ít", "nhiều": bé vẫn phải so với mèo mẹ.
> Khác Chơi bài 2 (`row`). Quiz bài này không có `order_sequence`.

### arrange
id: 1a43fb90-9737-48a6-9a00-54660f1ab828
type: arrange_board
version: 1
layout: axis
prompt.en: Put the kittens on the line, from less white to more white.
prompt.vi: Em xếp các mèo con lên trục, từ ít lông trắng tới nhiều lông trắng.
fixed: arrange_s3
axis.low.en: Less white
axis.low.vi: Ít trắng
axis.high.en: More white
axis.high.vi: Nhiều trắng
messages.start.en: Mum is set. Which kittens have less white than Mum?
messages.start.vi: Mèo mẹ đã đặt sẵn. Mèo con nào ít lông trắng hơn mẹ?
messages.done.en: Same parents, yet every kitten is different. That is variation!
messages.done.vi: Cùng bố mẹ, mà mỗi mèo con một khác. Đó là biến dị!

#### slot arrange_s1
answer: arrange_chin

#### slot arrange_s2
answer: arrange_socks

#### slot arrange_s3
answer: arrange_mum

#### slot arrange_s4
answer: arrange_patches

#### slot arrange_s5
answer: arrange_tail

#### card arrange_chin
label.en: White-chin kitten
label.vi: Mèo con cằm trắng
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `kittenLitter`, vuông 1:1, nền kem: một mèo con ngồi nhìn nghiêng, lông gần như đen hết, chỉ có một chấm trắng nhỏ ở cằm. Năm thẻ cùng tư thế, cùng cỡ đầu, cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): black kitten small white chin illustration
image.alt.en: A black kitten with only a white chin
image.alt.vi: Mèo con đen, chỉ có cằm trắng
feedback.en: Look closely. Is most of this kitten's fur black or white?
feedback.vi: Em nhìn kỹ nhé. Lông mèo con này phần lớn đen hay trắng?

#### card arrange_socks
label.en: Kitten in white socks
label.vi: Mèo con đi tất trắng
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng mẫu: mèo con đen, ngực trắng và bốn bàn chân trắng như đi tất; ít trắng hơn mèo mẹ rõ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): black kitten white paws white chest illustration
image.alt.en: A black kitten with white paws and chest
image.alt.vi: Mèo con đen, bàn chân và ngực trắng
feedback.en: White paws and a white chest. Is that more white than Mum, or less?
feedback.vi: Bàn chân trắng, ngực trắng. Vậy là nhiều trắng hơn mẹ, hay ít hơn?

#### card arrange_mum
label.en: Mum cat
label.vi: Mèo mẹ
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng mẫu nhưng là mèo trưởng thành, to hơn mèo con một chút trong khung: lông đen trắng chia khoảng một nửa (mặt có vệt trắng, ngực, bụng, chân trắng; lưng, đầu, đuôi đen). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): black and white cat half white illustration
image.alt.en: A black-and-white mother cat, about half white
image.alt.vi: Mèo mẹ đen trắng, trắng khoảng một nửa

#### card arrange_patches
label.en: Black-spot kitten
label.vi: Mèo con đốm đen
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng mẫu: mèo con trắng là chính, có ba mảng đen trên lưng và đầu; nhiều trắng hơn mèo mẹ rõ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): white kitten black patches on back illustration
image.alt.en: A mostly white kitten with black patches
image.alt.vi: Mèo con phần lớn trắng, có mảng đen
feedback.en: Only a few black patches. Is that more white than Mum, or less?
feedback.vi: Chỉ có vài mảng đen. Vậy là nhiều trắng hơn mẹ, hay ít hơn?

#### card arrange_tail
label.en: Black-tail kitten
label.vi: Mèo con đuôi đen
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng mẫu: mèo con trắng gần hết, chỉ đuôi và một chỏm nhỏ trên đầu màu đen. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): white kitten black tail black cap illustration
image.alt.en: A white kitten with a black tail and cap
image.alt.vi: Mèo con trắng, đuôi và chỏm đầu đen
feedback.en: Nearly all white, with just a black tail. Compare it with the others.
feedback.vi: Gần như trắng hết, chỉ có đuôi đen. Em so với các mèo con khác nhé.
> `feedback` hỏi về chính thẻ, không nói ô số mấy; EN dài nhất bảy mươi mốt ký tự (`arrange_tail`), VI dài nhất bảy mươi hai ký tự (`arrange_socks`). `start` năm mươi mốt ký tự EN, `done` sáu mươi ba ký tự EN, năm mươi ký tự VI (luật SK-108: bảy mươi tám EN, một trăm VI).
> [CẦN KIỂM] Ở mèo hai màu, lượng lông trắng (do gen đốm trắng) thay đổi nhiều giữa các mèo con cùng lứa, có con ít trắng hơn, có con nhiều trắng hơn bố mẹ. Nguồn (chưa mở): UC Davis Veterinary Genetics Laboratory, "Feline White Spotting"; International Cat Care, "Cat coat colours and genetics". Chữ trẻ đọc không nhắc gen.

## Thí nghiệm

> Thí nghiệm "Measure a handful of beans" · "Đo một nắm hạt đậu": bé chọn mười hạt đậu khô cùng một loại, đo chiều dài từng hạt bằng thước, ghi ra giấy kẻ ô, rồi xếp hạt từ ngắn tới dài. Bé thấy hạt cùng loại không dài bằng nhau: phần lớn ở khoảng giữa, vài hạt ngắn, vài hạt dài. Nối thẳng đoạn ba (biến dị), Chơi (xếp từ ít tới nhiều), câu q4, q5 và câu hỏi mở (con không y hệt bố mẹ).
> Không dạy lại "hạt có hai bố mẹ" (*Vòng đời* bài 5); giải thích chỉ nói hạt là con của cây, và con thì khác nhau. Khác *Đa dạng sự sống* bài 7 "Build a seed key" (phân loại hạt khác loài theo đặc điểm); ở đây đo hạt **cùng một loài**.
> Đồ dùng bốn món, đều trong `material_ids`: `seeds`, `ruler`, `squared_paper`, `pencil`. Không lửa, dao, kéo, điện, nước nóng, hoá chất; hạt đậu khô không ăn, không bỏ vào miệng, mũi, tai.

### exp
id: f4d4c4c2-6a54-4dfc-9385-356b4bfaafae
type: home_experiment
version: 1
minutes: 15
title.en: Measure a handful of beans
title.vi: Đo một nắm hạt đậu
goal.en: Measure beans of one kind to see variation.
goal.vi: Đo các hạt đậu cùng một loại để thấy biến dị.
safety.en: Never put beans in your mouth, nose or ears. Dried beans are not safe to eat.
safety.vi: Không bao giờ bỏ hạt đậu vào miệng, mũi hay tai. Hạt đậu khô sống không ăn được.
predict.question.en: Will ten beans of one kind all be the same length?
predict.question.vi: Mười hạt đậu cùng một loại có dài bằng nhau không?
observe.question.en: What did you find when you measured your beans?
observe.question.vi: Em thấy gì khi đo các hạt đậu?
explanation.en: Most beans are close in length, but they are rarely all the same. Each bean is the offspring of a plant, and offspring vary. Most sit near the middle, with a few short and a few long. Kittens in a litter vary too.
explanation.vi: Phần lớn hạt đậu dài gần bằng nhau, nhưng hiếm khi bằng hệt nhau. Mỗi hạt đậu là con của một cây, mà con thì khác nhau. Phần lớn nằm ở khoảng giữa, vài hạt ngắn, vài hạt dài. Mèo con trong một lứa cũng khác nhau như vậy.
> Giải thích bốn mươi ba từ EN (giới hạn bốn mươi lăm). Mục tiêu tám từ. Câu dự đoán mười từ.
> Kết quả ở nhà có thể khác: hạt đậu trong túi mua có thể đã được sàng cho đều cỡ, nên chênh lệch nhỏ, chỉ một hai mi-li-mét. Giải thích nói điều thường thấy, không nói em làm sai.
> [CẦN KIỂM] Hạt cùng giống, cùng túi vẫn chênh chiều dài vài mi-li-mét, phân bố dồn ở giữa. Nguồn (chưa mở): Royal Society of Biology, "Variation in seeds" (hoạt động lớp học); Science Learning Hub (New Zealand), "Variation". Kiểm thêm: đậu đỏ, đậu tây khô sống có chất độc nếu ăn (lectin), nên câu an toàn đúng.

#### material exp_beans
material_id: seeds
label.en: ten dried beans of one kind
label.vi: mười hạt đậu khô cùng một loại

#### material exp_ruler
material_id: ruler
label.en: a ruler with millimetres
label.vi: thước kẻ có vạch mi-li-mét

#### material exp_paper
material_id: squared_paper
label.en: squared paper
label.vi: giấy kẻ ô

#### material exp_pencil
material_id: pencil
label.en: a pencil
label.vi: bút chì

#### predict exp_pred_same
label.en: All the same length
label.vi: Dài bằng hệt nhau
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `beanPaper`, khung ngang 3:2: một tờ giấy kẻ ô trên mặt bàn gỗ sáng, mười hạt đậu đỏ nâu xếp thành một hàng ngang, hạt nào cũng dài bằng hệt nhau. Ba hình Dự đoán cùng giấy, cùng bàn, cùng màu hạt. Không tay, không thước, không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): ten identical beans in row on squared paper illustration
image.alt.en: Ten beans in a row, all the same length
image.alt.vi: Mười hạt đậu xếp hàng, dài bằng hệt nhau

#### predict exp_pred_little
label.en: A little different
label.vi: Hơi khác nhau
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng mẫu `beanPaper`: mười hạt đậu xếp từ ngắn tới dài, chênh nhau chút ít; phần lớn hạt gần cỡ giữa. Không tay, không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): ten beans slightly different lengths row illustration
image.alt.en: Ten beans in a row, a little different
image.alt.vi: Mười hạt đậu xếp hàng, hơi khác nhau

#### predict exp_pred_very
label.en: Very, very different
label.vi: Khác nhau rất nhiều
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng mẫu `beanPaper`: mười hạt đậu xếp hàng, có hạt tí xíu, có hạt to gấp ba. Không tay, không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): ten beans very different sizes row illustration
image.alt.en: Ten beans in a row, from tiny to huge
image.alt.vi: Mười hạt đậu xếp hàng, từ tí xíu tới rất to

#### step exp_s1
text.en: Pick ten dried beans of one kind from the same bag.
text.vi: Chọn mười hạt đậu khô cùng một loại, lấy trong cùng một túi.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `beanPaper`: một túi vải nhỏ mở miệng và mười hạt đậu đỏ nâu rải trên tờ giấy kẻ ô cạnh túi. Túi trơn, không nhãn. Không tay, không người, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): cloth bag ten beans on squared paper illustration
image.alt.en: Ten beans beside a small cloth bag
image.alt.vi: Mười hạt đậu cạnh một túi vải nhỏ
> Bước một mười một từ.

#### step exp_s2
text.en: Lay each bean along the ruler. Measure its length in millimetres.
text.vi: Đặt từng hạt đậu dọc theo thước. Đo chiều dài hạt bằng mi-li-mét.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng mẫu: một hạt đậu nằm dọc sát cạnh một cây thước gỗ có vạch (vạch là nét, không có chữ số), các hạt khác nằm chờ bên cạnh. Không tay, không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): bean lying along ruler illustration
image.alt.en: A bean lying along a ruler
image.alt.vi: Một hạt đậu nằm dọc theo thước
> Bước hai mười một từ.

#### step exp_s3
text.en: Write each length on the squared paper.
text.vi: Ghi chiều dài từng hạt lên giấy kẻ ô.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng mẫu: tờ giấy kẻ ô có một cột những nét bút chì ngắn (không đọc được chữ số), bút chì nằm cạnh. Không tay, không mũi tên, không chữ đọc được, không số. Từ khoá tìm ảnh (EN): squared paper pencil marks pencil beside illustration
image.alt.en: Pencil marks in a column on squared paper
image.alt.vi: Một cột nét bút chì trên giấy kẻ ô
> Bước ba bảy từ. Ghi ra giấy ở nhà, không nhập vào app.

#### step exp_s4
text.en: Line the beans up on the paper, from shortest to longest.
text.vi: Xếp các hạt đậu lên giấy, từ hạt ngắn nhất tới hạt dài nhất.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng mẫu: mười hạt đậu xếp hàng ngang trên giấy kẻ ô, từ ngắn bên trái tới dài bên phải, chênh nhau chút ít (giống `exp_pred_little` nhưng nhìn gần hơn, thấy ô giấy). Không tay, không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): beans lined shortest to longest squared paper illustration
image.alt.en: Beans lined up from shortest to longest
image.alt.vi: Hạt đậu xếp từ ngắn nhất tới dài nhất
> Bước bốn mười một từ.

#### step exp_s5
text.en: Find the most common length. Are any two beans exactly the same?
text.vi: Tìm chiều dài gặp nhiều nhất. Có hai hạt nào dài bằng hệt nhau không?
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng mẫu: hàng hạt đậu như bước bốn, ba hạt ở giữa cùng cỡ được tô sáng ấm hơn, các hạt khác nhạt. Không tay, không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): row of beans three middle beans highlighted illustration
image.alt.en: The row of beans, three middle ones lit up
image.alt.vi: Hàng hạt đậu, ba hạt ở giữa sáng lên
> Bước năm mười hai từ.

#### observe exp_obs_same
label.en: All the same length
label.vi: Dài bằng hệt nhau
image.brief: Dùng lại hình `exp_pred_same`.
image.alt.en: Ten beans in a row, all the same length
image.alt.vi: Mười hạt đậu xếp hàng, dài bằng hệt nhau

#### observe exp_obs_little
label.en: A little different
label.vi: Hơi khác nhau
image.brief: Dùng lại hình `exp_pred_little`.
image.alt.en: Ten beans in a row, a little different
image.alt.vi: Mười hạt đậu xếp hàng, hơi khác nhau

#### observe exp_obs_very
label.en: Very, very different
label.vi: Khác nhau rất nhiều
image.brief: Dùng lại hình `exp_pred_very`.
image.alt.en: Ten beans in a row, from tiny to huge
image.alt.vi: Mười hạt đậu xếp hàng, từ tí xíu tới rất to

## Quiz

> Hình tư duy: spectrum (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `true_false` (q1; q6 lời Na), `single_choice` bốn lựa chọn (q2, q5), `fill_blank_bank` (q3, câu Từ mới), `multi_choice` (q4, **hai** đáp án đúng). Một câu misconception: q6 `offspring_identical`.
> Dãy format tf, sc, fbb, mc, sc, tf (`_topic.md`); khác bài 2 (sc, tf, os, fbb, sc, tf).
> Kiểu hình mỗi câu (kể cả hình câu hỏi bị ẩn): w1 ảnh; w2 giấy cắt; q1 ảnh; q2 giấy cắt; q3 giấy cắt; q4 giấy cắt; q5 giấy cắt; q6 ảnh.

### q1
id: 12f98ea1-3c06-48f0-b5a0-418991900529
format: true_false
version: 1
dok: 1
prompt.en: Offspring are always the same kind of living thing as their parents.
prompt.vi: Con luôn cùng loài với bố mẹ.
image.brief: [ảnh] Một vịt mẹ bơi trên mặt ao, theo sau là một hàng vịt con (Commons CC0, CC BY). Không người, không thuyền, không chữ. Từ khoá tìm ảnh (EN): mother duck ducklings swimming pond
image.alt.en: A mother duck swimming with her ducklings
image.alt.vi: Vịt mẹ bơi cùng đàn vịt con
answer: true
hint.en: Think of any young animal you know. What does it grow into?
hint.vi: Em nghĩ tới một con non em biết. Nó lớn lên thành con gì?
explanation_correct.en: Yes. Ducklings grow into ducks, and kittens grow into cats.
explanation_correct.vi: Đúng rồi. Vịt con lớn thành vịt, mèo con lớn thành mèo.
explanation_wrong.en: It is true. Offspring are always the same kind as their parents.
explanation_wrong.vi: Câu này đúng. Con luôn cùng loài với bố mẹ.
feedback_false.en: A duckling never grows into a hen. It always becomes a duck.
feedback_false.vi: Vịt con không bao giờ lớn thành gà. Nó luôn thành vịt.
> Ảnh vịt mẹ và vịt con tả vật được nói tới. Câu mười hai từ.

### q2
id: 2a2dfe90-1979-4bba-a7b2-f90de7510ced
format: single_choice
version: 1
dok: 2
prompt.en: A puppy has its mother's floppy ears and its father's curly fur. Why?
prompt.vi: Một chú chó con có tai cụp giống mẹ và lông xoăn giống bố. Vì sao?
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 4:3: một chú chó con tai cụp, lông xoăn màu kem ngồi trên cỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): puppy floppy ears curly fur sitting illustration
image.alt.en: A puppy with floppy ears and curly fur
image.alt.vi: Chó con tai cụp, lông xoăn
hint.en: Think about where each of the puppy's features could come from.
hint.vi: Em nghĩ xem mỗi đặc điểm của chó con có thể đến từ đâu.
explanation_correct.en: Yes. Each puppy gets its own mix of features from Mum and Dad.
explanation_correct.vi: Đúng rồi. Mỗi chó con nhận một kiểu pha trộn đặc điểm riêng từ mẹ và bố.
explanation_wrong.en: The answer is that it inherited features from both parents. Each parent passes some on.
explanation_wrong.vi: Đáp án là nó thừa hưởng đặc điểm từ cả bố và mẹ. Mỗi bên truyền cho nó một phần.
> DOK 2: áp ý chính một vào một con vật mới (đoạn hai dùng con bê). Câu hỏi hai câu, mười hai và một từ. Bốn lựa chọn giấy cắt khung dọc 4:5, nền kem. Hình câu hỏi giấy cắt (app ẩn).

#### option q2_inherited
correct: true
label.en: It inherited features from both parents
label.vi: Nó thừa hưởng đặc điểm từ cả bố và mẹ
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung dọc 4:5, nền kem: chó mẹ tai cụp lông thẳng (trái), chó bố tai dựng lông xoăn (phải), chó con tai cụp lông xoăn ngồi giữa, nhỏ hơn. Bốn lựa chọn cùng nền. Không đường nối, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mother dog father dog puppy mix of features illustration
image.alt.en: A floppy-eared mum, a curly dad and their puppy
image.alt.vi: Chó mẹ tai cụp, chó bố lông xoăn và chó con

#### option q2_copied
correct: false
feedback.en: Copying is something an animal learns. Ear shape and fur are not learned.
feedback.vi: Bắt chước là điều con vật học được. Hình dạng tai và bộ lông thì không học được.
label.en: It copied its parents as it grew
label.vi: Nó bắt chước bố mẹ khi lớn lên
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: chó con đứng nhìn theo hai chó lớn đang đi phía trước, như đang học theo. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): puppy watching two adult dogs walking illustration
image.alt.en: A puppy watching two grown dogs walk ahead
image.alt.vi: Chó con nhìn theo hai chó lớn đi phía trước

#### option q2_food
correct: false
feedback.en: Food helps a puppy grow, but it does not set its ear shape.
feedback.vi: Thức ăn giúp chó con lớn, nhưng không quyết định hình dạng tai.
label.en: Its food made its ears floppy
label.vi: Thức ăn làm tai nó cụp xuống
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: chó con cúi ăn trong một cái bát trơn. Bát không chữ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): puppy eating from bowl illustration
image.alt.en: A puppy eating from a bowl
image.alt.vi: Chó con đang ăn trong bát

#### option q2_chose
correct: false
feedback.en: No animal can pick its features. It is born with them.
feedback.vi: Không con vật nào chọn được đặc điểm của mình. Nó sinh ra đã có.
label.en: It picked the features it liked
label.vi: Nó tự chọn đặc điểm nó thích
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: chó con ngồi trước một dây phơi có treo hai đôi tai giấy và hai mảng lông giấy khác nhau, như đang chọn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): puppy choosing paper ears on line illustration
image.alt.en: A puppy in front of paper ears and fur
image.alt.vi: Chó con ngồi trước những đôi tai và mảng lông giấy

### q3
id: aed28369-fb5a-405a-b548-5666c9fdbc1d
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 4:3: một thỏ mẹ nằm trong ổ cỏ khô lót lông, sáu thỏ con nhỏ xíu nằm sát bụng mẹ. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): mother rabbit six babies nest illustration
image.alt.en: A mother rabbit with six tiny babies in a nest
image.alt.vi: Thỏ mẹ và sáu thỏ con nhỏ xíu trong ổ
sentence.en: A mother rabbit gives birth to six babies at once. Together they are one {1}.
sentence.vi: Một thỏ mẹ sinh sáu thỏ con cùng một lúc. Chúng hợp thành một {1}.
answers: q3_litter
hint.en: Think about kittens born to one cat on the same day.
hint.vi: Em nghĩ tới những mèo con cùng một mẹ sinh ra trong một ngày.
explanation_correct.en: Yes. Kittens, puppies and baby rabbits are often born in a litter.
explanation_correct.vi: Đúng rồi. Mèo con, chó con và thỏ con thường được sinh ra theo lứa.
explanation_wrong.en: The word is litter. It means babies born together to one mother.
explanation_wrong.vi: Từ cần điền là lứa. Lứa là những con non cùng một mẹ sinh ra một lúc.
> Câu Từ mới (SK-047), DOK 2: dùng từ core `litter` cho một con vật mới (đoạn ba dùng mèo). Câu không chứa gốc từ. Bốn thẻ danh từ số ít, giấy cắt vuông 1:1, cùng nền kem. Hình câu hỏi giấy cắt (app ẩn); `alt` không gọi tên đáp án.

#### bank q3_litter
label.en: litter
label.vi: lứa
image.brief: [hình vẽ] Giấy cắt style E (SK-109), vuông 1:1, nền kem: năm chó con nhỏ màu khác nhau nằm chồng lên nhau ngủ trong một ổ vải. Bốn thẻ cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): litter of puppies sleeping together illustration
image.alt.en: Newborn puppies sleeping in a pile
image.alt.vi: Những chó con mới sinh ngủ thành đống

#### bank q3_herd
label.en: herd
label.vi: đàn bò
feedback.en: A herd is a group of big grazing animals, like cows or deer.
feedback.vi: Đàn bò là một nhóm con vật lớn ăn cỏ, như bò hay hươu.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: một đàn bò trưởng thành đứng gặm cỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): herd of cows grazing illustration
image.alt.en: A group of grown cows grazing
image.alt.vi: Một đàn bò lớn đang gặm cỏ

#### bank q3_flock
label.en: flock
label.vi: bầy chim
feedback.en: A flock is a group of birds or sheep moving together.
feedback.vi: Bầy là một nhóm chim hay cừu đi cùng nhau.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: một bầy chim trưởng thành bay theo hình chữ V trên trời. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): flock of birds flying illustration
image.alt.en: A group of birds flying together
image.alt.vi: Một bầy chim bay cùng nhau

#### bank q3_nest
label.en: nest
label.vi: tổ
feedback.en: A nest is a home that animals build. It is not a group of babies.
feedback.vi: Tổ là chỗ ở con vật làm ra. Tổ không phải một nhóm con non.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: một tổ chim đan bằng cành nhỏ, trống, đặt trên chạc cây. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): empty bird nest on branch illustration
image.alt.en: An empty bird nest on a branch
image.alt.vi: Một tổ chim trống trên chạc cây
> `herd` là từ core của *Vòng đời* bài 4 (bé đã gặp), làm thẻ sai hợp lý. VI "đàn bò" và "bầy chim" để phân biệt với nhau khi nghe; nhờ nghe thử. Cả bốn thẻ không có người.

### q4
id: 3b31719e-9f78-4180-beaf-9774bbb31b71
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these are examples of variation?
prompt.vi: Những điều nào dưới đây là ví dụ về biến dị?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 4:3, nền kem: bốn con chim cánh cụt cùng loài đứng thành hàng, cùng dáng, mảng trắng trên ngực mỗi con hơi khác. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): four penguins in a row slightly different chests illustration
image.alt.en: Four penguins of one kind standing in a row
image.alt.vi: Bốn chim cánh cụt cùng loài đứng thành hàng
hint.en: Variation compares living things of the same kind. Check each pair.
hint.vi: Biến dị là so các sinh vật cùng một loài. Em xét từng cặp nhé.
explanation_correct.en: Yes. Variation means differences between living things of the same kind.
explanation_correct.vi: Đúng rồi. Biến dị là sự khác nhau giữa các sinh vật cùng loài.
explanation_wrong.en: Two are right: the puppies and the snails. Each pair is one kind.
explanation_wrong.vi: Có hai đáp án đúng: các chó con và các con ốc. Mỗi cặp cùng một loài.
> DOK 2: áp định nghĩa `variation` (đoạn ba) vào bốn cặp mới. `multi_choice` **hai** đáp án đúng (`_topic.md`). Hai đáp án đúng khác hẳn nhau về hình (chó con đốm; vỏ ốc sọc), `alt` không chung chữ gọi tên đáp án. Bốn lựa chọn giấy cắt khung dọc 4:5, nền kem; hình câu hỏi giấy cắt riêng (app ẩn), khác con vật với mọi lựa chọn, để một câu một kiểu hình.

#### option q4_puppies
correct: true
label.en: Puppies in one litter have different spots
label.vi: Chó con cùng lứa có đốm khác nhau
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung dọc 4:5, nền kem: ba chó con trắng ngồi cạnh nhau, mỗi con một kiểu đốm đen khác (nhiều đốm, ít đốm, một mảng to). Bốn lựa chọn cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): three spotted puppies different spots illustration
image.alt.en: Three puppies, each with a different spot pattern
image.alt.vi: Ba chó con, mỗi con một kiểu đốm

#### option q4_snails
correct: true
label.en: Snails of one kind have different shell stripes
label.vi: Ốc sên cùng loài có sọc vỏ khác nhau
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: bốn ốc sên cùng cỡ, cùng dáng vỏ bò trên một chiếc lá to; vỏ màu vàng, hồng, nâu, có con không sọc, có con một sọc, có con năm sọc. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): grove snails different shell bands on leaf illustration
image.alt.en: Four snails on a leaf with varied shell bands
image.alt.vi: Bốn ốc sên trên lá, vỏ có dải màu khác nhau
> [CẦN KIỂM] Ốc sên rừng *Cepaea nemoralis* là ví dụ kinh điển về biến dị: cùng loài, màu vỏ vàng, hồng, nâu, từ không sọc tới năm sọc. Nguồn (chưa mở): Natural History Museum (London), "Evolution MegaLab: banded snails"; Open University, "Evolution MegaLab".

#### option q4_cat_dog
correct: false
feedback.en: Variation is about differences within one kind. A cat and a dog are two kinds.
feedback.vi: Biến dị là khác nhau trong cùng một loài. Mèo và chó là hai loài.
label.en: A cat and a dog look different
label.vi: Con mèo và con chó trông khác nhau
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: một con mèo và một con chó ngồi cạnh nhau. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): cat and dog sitting side by side illustration
image.alt.en: A cat and a dog sitting side by side
image.alt.vi: Con mèo và con chó ngồi cạnh nhau

#### option q4_tadpole
correct: false
feedback.en: A tadpole and a frog are one animal at two ages.
feedback.vi: Nòng nọc và ếch là cùng một con vật ở hai độ tuổi.
label.en: A tadpole looks different from a frog
label.vi: Nòng nọc trông khác con ếch
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: một nòng nọc trong nước và một con ếch ngồi trên lá súng phía trên. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): tadpole in water frog on lily pad illustration
image.alt.en: A tadpole in water below a frog
image.alt.vi: Nòng nọc dưới nước, ếch ở phía trên

### q5
id: baa04ba6-ee6d-4a6d-ba11-cb23619ac0a4
format: single_choice
version: 1
dok: 3
prompt.en: Seeds from one sunflower grow in one bed, with the same water and light. Their heights differ. What best explains this?
prompt.vi: Hạt của cùng một cây hướng dương mọc trong một luống, cùng nước, cùng ánh sáng. Các cây cao thấp khác nhau. Điều gì giải thích hợp nhất?
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 4:3: một luống đất có năm cây hướng dương cùng tuổi, cao thấp khác nhau một chút, cùng một bình tưới đặt cuối luống, Mặt Trời trên cao. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): row of sunflowers different heights one bed illustration
image.alt.en: Five sunflowers of different heights in one bed
image.alt.vi: Năm cây hướng dương cao thấp khác nhau trong một luống
hint.en: The water and light were the same. What else could make plants differ?
hint.vi: Nước và ánh sáng như nhau. Còn điều gì khác làm các cây khác nhau?
explanation_correct.en: Yes. The surroundings were the same, so the differences came from the parents.
explanation_correct.vi: Đúng rồi. Môi trường như nhau, nên sự khác nhau đến từ bố mẹ.
explanation_wrong.en: The answer is the mix from the parents. Water and light were kept the same.
explanation_wrong.vi: Đáp án là kiểu pha trộn từ bố mẹ. Nước và ánh sáng đã được giữ như nhau.
> DOK 3 "chọn lý do đúng nhất" và "điều gì phải giữ nguyên": môi trường giữ như nhau, nên khác biệt là biến dị thừa hưởng (ý chính một, hai); cầu sang bài 2 (phép thử công bằng). Câu hỏi ba câu: mười bốn, ba, bốn từ. Bốn lựa chọn giấy cắt khung dọc 4:5, nền kem. Hình câu hỏi giấy cắt (app ẩn).
> Ranh giới: *Vòng đời* bài 5 dạy "hạt có hai bố mẹ nên mỗi cây con hơi khác"; câu này dùng ý đó để suy luận, không dạy lại.

#### option q5_mix
correct: true
label.en: Each seed got a slightly different mix from its parents
label.vi: Mỗi hạt nhận một kiểu pha trộn hơi khác từ bố mẹ
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung dọc 4:5, nền kem: một bông hướng dương to nhìn chính diện, phía dưới năm hạt hướng dương xếp hàng, mỗi hạt sọc hơi khác (rộng, hẹp, sẫm, nhạt). Bốn lựa chọn cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): sunflower head five slightly different seeds illustration
image.alt.en: A sunflower above five slightly different seeds
image.alt.vi: Bông hướng dương và năm hạt hơi khác nhau

#### option q5_water
correct: false
feedback.en: The question says every plant got the same water and light.
feedback.vi: Câu hỏi nói mọi cây đều được cùng nước, cùng ánh sáng.
label.en: Some plants got more water than others
label.vi: Có cây được tưới nhiều nước hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: một bình tưới nghiêng rót nước vào một cây hướng dương, cây bên cạnh đất khô. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): watering can pouring on one sunflower illustration
image.alt.en: A watering can pouring on just one plant
image.alt.vi: Bình tưới chỉ rót nước cho một cây

#### option q5_tried
correct: false
feedback.en: Plants cannot try harder. Their growth comes from parents and surroundings.
feedback.vi: Cây không thể cố gắng hơn. Cây lớn nhờ bố mẹ và môi trường.
label.en: The tallest plants tried harder to grow
label.vi: Cây cao nhất đã cố gắng mọc hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: một cây hướng dương vươn thật cao, lá giơ lên như đang cố với. Không mặt người, không mắt mũi vẽ lên cây, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): sunflower stretching up tall illustration
image.alt.en: A sunflower stretching up very tall
image.alt.vi: Cây hướng dương vươn thật cao

#### option q5_kinds
correct: false
feedback.en: All the seeds came from one sunflower, so they are one kind.
feedback.vi: Mọi hạt đều từ một cây hướng dương, nên chúng cùng một loài.
label.en: The seeds came from different kinds of plant
label.vi: Các hạt đến từ những loài cây khác nhau
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: bốn hạt khác loài hẳn nhau (hạt hướng dương, hạt bí, hạt ngô, hạt đậu) xếp hàng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): four different kinds of seeds row illustration
image.alt.en: Four very different kinds of seeds
image.alt.vi: Bốn loại hạt khác hẳn nhau

### q6
id: 5ec0a20c-4101-41c6-8453-f845fe4a4bdb
format: true_false
version: 1
dok: 3
misconception: offspring_identical
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Kittens from the same two parents always look exactly alike.
statement.vi: Mèo con của cùng một cặp bố mẹ lúc nào cũng giống hệt nhau.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Một con mèo trưởng thành lông đen trắng nằm nghỉ trên bậc thềm hay bậu cửa có nắng, một mình, không có mèo con (Commons CC0, CC BY). Không người, không vòng cổ có chữ, không chữ. Từ khoá tìm ảnh (EN): black and white cat resting on step
image.alt.en: A black-and-white cat resting in the sun
image.alt.vi: Một con mèo đen trắng nằm nghỉ trong nắng
hint.en: Think of two kittens or puppies from one litter that you have seen.
hint.vi: Em nghĩ tới hai mèo con hay chó con cùng lứa mà em từng thấy.
explanation_correct.en: Each kitten gets its own mix of features from both parents. So kittens in a litter vary.
explanation_correct.vi: Mỗi mèo con nhận một kiểu pha trộn đặc điểm riêng từ cả bố và mẹ. Vì vậy các mèo con trong một lứa khác nhau.
explanation_wrong.en: It is false. Each kitten gets its own mix, so they look a little different.
explanation_wrong.vi: Câu này sai. Mỗi mèo con nhận một kiểu pha trộn riêng, nên trông hơi khác nhau.
feedback_true.en: Even kittens born on the same day have different coats and sizes.
feedback_true.vi: Ngay cả mèo con sinh cùng một ngày cũng có bộ lông và cỡ người khác nhau.
> DOK 3: bắt lỗi lời Na (ý sai `offspring_identical`), bé phải dùng ý chính một và hai. `statement` mười từ. `explanation_correct` đứng một mình (thẻ ôn): hai câu mười hai và năm từ. Ảnh một con mèo trưởng thành, không có mèo con, nên không lộ đáp án.

## Câu hỏi mở

> Câu "vì sao" (DOK 3), nối ý chính một (thừa hưởng từ cả bố và mẹ), hai (mỗi con một kiểu pha trộn) và ba (đặc điểm truyền qua thế hệ). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: 07a31a00-e398-43f1-9464-29b735c703b2
type: open_response
version: 1
dok: 3
prompt.en: Two horses both have a white face stripe. Will their foal have one? Why?
prompt.vi: Hai con ngựa đều có vệt trắng trên mặt. Ngựa con của chúng có vệt trắng không? Vì sao?
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `horseTree`, khung ngang 5:2: hai con ngựa trưởng thành đứng nghiêng, mặt có vệt trắng dọc, giữa hai con là một bụi cỏ cao che khuất một ngựa con, chỉ thấy đôi tai nhỏ nhô lên. Không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): two horses white face stripe foal hidden in grass illustration
image.alt.en: Two horses with face stripes, a foal hidden behind grass
image.alt.vi: Hai con ngựa có vệt trắng, ngựa con khuất sau bụi cỏ
hints.1.en: What does a foal get from each of its parents?
hints.1.vi: Ngựa con nhận được gì từ mỗi bên bố mẹ?
hints.2.en: Do offspring always look exactly like their parents?
hints.2.vi: Con có luôn giống hệt bố mẹ không?
sample.en: Probably, yes. The foal inherits features from both parents, and both have a stripe. But each foal gets its own mix, so it could look a little different.
sample.vi: Có lẽ là có. Ngựa con thừa hưởng đặc điểm từ cả bố và mẹ, mà cả hai đều có vệt trắng. Nhưng mỗi ngựa con có một kiểu pha trộn riêng, nên có thể trông hơi khác.
> Câu hỏi mười bốn từ (ba câu: chín, năm, một); câu mẫu hai mươi tám từ, câu dài nhất mười bốn từ (giới hạn bốn mươi). Ý chấm năm, sáu, năm từ. Hình: ngựa con khuất để bé tự đoán.
> [CẦN KIỂM] Hai bố mẹ đều có vệt trắng trên mặt thì con thường có vệt trắng, nhưng hình dạng, độ lớn có thể khác. Nguồn như đoạn bốn.

#### point open_both
text.en: Features come from both parents
text.vi: Đặc điểm đến từ cả bố và mẹ

#### point open_mix
text.en: Each foal gets its own mix
text.vi: Mỗi ngựa con một kiểu pha trộn

#### point open_likely
text.en: Probably yes, but not surely
text.vi: Có lẽ có, nhưng không chắc chắn

## Từ vựng

> Bốn từ core (inherit, variation, litter, family tree), cả bốn in đậm một lần ở phần Đọc. Không lặp từ core đã học (`offspring`, `reproduce`, `generation`, `characteristic`, `herd`).
> `litter` ở đây nghĩa **lứa con**; Discoverer *Bảo vệ thiên nhiên* bài 4 có `litter` nghĩa **rác**. Câu ví dụ và hình chỉ dùng nghĩa lứa con.

### inherit
id: 77442dad-4c11-4cd3-84b8-f13040844ba3
tier: core
term.en: inherit
term.vi: thừa hưởng
example.en: Kittens inherit their fur colour from their parents.
example.vi: Mèo con thừa hưởng màu lông từ bố mẹ.
image.brief: [ảnh] Một mèo mẹ lông vằn nâu nằm cạnh một mèo con cũng lông vằn nâu, cùng kiểu vằn (Commons CC0, CC BY); khung thẻ từ 4:3. Không người, không tay, không chữ. Từ khoá tìm ảnh (EN): tabby mother cat with tabby kitten
image.alt.en: A tabby mother cat beside her tabby kitten
image.alt.vi: Mèo mẹ lông vằn cạnh mèo con lông vằn

### variation
id: a0632e57-527c-4330-a427-3bba3ad02d77
tier: core
term.en: variation
term.vi: biến dị
example.en: Ladybirds of one kind show variation in their spots.
example.vi: Bọ rùa cùng một loài có biến dị về số chấm trên lưng.
image.brief: [ảnh] Nhiều con bọ rùa cùng loài (bọ rùa châu Á *Harmonia axyridis*) đậu gần nhau trên một mặt tường xám, màu và số chấm khác nhau (Commons CC0, CC BY); khung thẻ từ 4:3. Không tay, không chữ. Từ khoá tìm ảnh (EN): harlequin ladybirds different spots group
image.alt.en: A group of ladybirds with different spot patterns
image.alt.vi: Một nhóm bọ rùa có kiểu chấm khác nhau
> [CẦN KIỂM] *Harmonia axyridis* có từ không chấm tới khoảng mười chín chấm, nền đỏ, cam hay đen. Nguồn (chưa mở): Natural History Museum (London), "Harlequin ladybird"; UK Ladybird Survey. Thuật ngữ VI "biến dị" như đoạn ba.

### litter
id: 446af276-1ecd-48d8-ae46-4dca985391f2
tier: core
term.en: litter
term.vi: lứa
example.en: The fox had a litter of four cubs in her den.
example.vi: Cáo mẹ sinh một lứa bốn cáo con trong hang.
image.brief: [ảnh] Ba tới bốn cáo đỏ con ngồi trước cửa hang đất, không có cáo lớn (Commons CC0, CC BY, hoặc USFWS phạm vi công cộng); khung thẻ từ 4:3. Không người, không chữ, không con mồi. Từ khoá tìm ảnh (EN): red fox cubs at den entrance
image.alt.en: Fox cubs sitting outside their den
image.alt.vi: Những cáo con ngồi trước cửa hang

### family_tree
id: e4eb592b-2c13-4c8e-95dd-3e7afe6a5ace
tier: core
term.en: family tree
term.vi: cây gia đình
example.en: A family tree of horses links grandparents, parents and foals.
example.vi: Cây gia đình của ngựa nối ông bà, bố mẹ và ngựa con.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `horseTree`, khung thẻ từ 4:3, vẽ riêng (không dùng lại hình đoạn bốn vì khác khung): cây gia đình ba đời của ngựa, sáu đầu ngựa trong ô tròn nối bằng dải giấy mảnh, gọn hơn hình đoạn bốn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): horse family tree three rows illustration
image.alt.en: A small family tree of horses
image.alt.vi: Một cây gia đình nhỏ của ngựa

## Thưởng

### white_lion
id: dd1c5cea-e4cf-4973-8d5e-5cfecea16785
set: adaptations
rarity: rare
name.en: White lion
name.vi: Sư tử trắng
tag.en: A rare coat passed down in a family
tag.vi: Bộ lông hiếm truyền trong một gia đình
fact.en: Two golden lions can have a white cub. The colour was hidden in their family.
fact.vi: Hai sư tử lông vàng vẫn có thể sinh ra sư tử con màu trắng. Màu trắng ấy ẩn trong gia đình chúng.
image.brief: [ảnh] Một con sư tử trắng (lông trắng kem, mắt không đỏ) còn non nằm trên cỏ xanh (Commons CC0, CC BY, **không** CC BY-SA). Phần lớn sư tử trắng sống trong khu bảo tồn: không thấy chuồng, lưới, hàng rào, tường, người, chữ. Cắt vuông. Từ khoá tìm ảnh (EN): white lion lying grass
image.alt.en: A young white lion lying on green grass
image.alt.vi: Sư tử trắng non nằm trên cỏ xanh
> [CẦN KIỂM] Sư tử trắng không phải bạch tạng; màu trắng do một biến thể di truyền lặn, hai bố mẹ lông vàng cùng mang biến thể thì có thể sinh con trắng; gặp ngoài tự nhiên ở vùng Timbavati (Nam Phi). Nguồn (chưa mở): Smithsonian Magazine, "White lions"; một bài khoa học về biến thể gen sắc tố của sư tử trắng (người chuyên môn chọn nguồn). Kiểm thêm: ảnh không chụp trong chuồng. `fact` nói "hidden in their family", không nói gen; không trùng câu đoạn đọc. Thẻ `rare` thứ nhất của chủ đề.

## Ghi chú cho hoạ sĩ

- **Ảnh thật (mười bốn file):** hình câu hỏi w1 (bãi cỏ ven ao, không con vật); bốn lựa chọn w1 (ngựa con, nòng nọc, sâu bướm, ấu trùng bọ rùa); `read_p1` ngựa mẹ và ngựa con; `read_p3` lứa mèo con nhiều màu; `read_p5` hai ngựa vằn; q1 vịt mẹ và vịt con; q6 một con mèo đen trắng nằm nghỉ; từ `inherit` (mèo mẹ, mèo con vằn), `variation` (nhóm bọ rùa trên tường xám), `litter` (cáo con trước hang); thẻ `white_lion` (sư tử trắng non nằm trên cỏ xanh).
- **Giấy cắt style E (SK-109), khoảng bốn mươi tám hình mới:** w2 cành giâm ra rễ trong cốc nước (mẫu `cuttingGlass`, vẽ thay ảnh vì không có ảnh hợp lệ không chữ, không tay); `read_p2` bộ ba bò; `read_p4` cây gia đình ngựa (mẫu `horseTree`); ba `think` (mẫu `kittenLitter`); năm thẻ Chơi (mẫu `kittenLitter`); ba Dự đoán và năm bước thí nghiệm (mẫu `beanPaper`); hình câu hỏi và bốn lựa chọn q2; hình câu hỏi và bốn thẻ q3; hình câu hỏi (bốn chim cánh cụt) và bốn lựa chọn q4; hình câu hỏi và bốn lựa chọn q5; câu hỏi mở 5:2; từ `family_tree` 4:3. Không mũi tên, không chữ, không số; "sáng lên" là tô màu ấm hơn.
- **Chuỗi cùng cảnh (luật khung 8):** mẫu `kittenLitter` giữ cùng mèo mẹ đen trắng, cùng tư thế ngồi nhìn nghiêng, cùng nền kem qua ba `think` và năm thẻ Chơi; mèo con chỉ khác lượng lông trắng (và cỡ hơi khác). Mẫu `beanPaper` giữ cùng giấy kẻ ô, cùng bàn, cùng màu hạt đậu đỏ nâu qua ba Dự đoán và năm bước.
- **Đúng khoa học:** bò mẹ nâu đỏ mặt trắng, bò bố đen, bê đen mặt trắng (không vẽ bê nâu); vệt trắng trên mặt ngựa là một dải dọc từ trán xuống mũi; ấu trùng bọ rùa dài, sẫm, có đốm cam (không nhầm sâu khác); ốc sên q4 cùng dáng vỏ, chỉ khác màu và số sọc; sư tử trắng mắt nâu hay xanh, không mắt đỏ.
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `exp_pred_*` | Dự đoán, Quan sát (mỗi hình hai chỗ) | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: bốn lựa chọn w1, hình cành giâm w2, ảnh vịt q1, bốn lựa chọn q2, bốn thẻ q3, bốn lựa chọn q4, bốn lựa chọn q5, ảnh mèo q6. Không ảnh nào hiện hai lần; không ảnh nào vừa là lựa chọn vừa là thẻ. Ngựa con w1 khác ảnh `read_p1`; mèo q6 khác ảnh `read_p3` và từ `inherit`.
- **Kiểu hình mỗi câu** (kể cả hình câu hỏi ẩn): w1 ảnh; w2 giấy cắt; q1 ảnh; q2 giấy cắt; q3 giấy cắt; q4 giấy cắt; q5 giấy cắt; q6 ảnh.
- **Khó tìm:** ấu trùng bọ rùa rõ nét CC BY; lứa mèo con nhiều màu không có tay người; sư tử trắng không thấy chuồng, hàng rào (đã tìm được ảnh hợp lệ, 05/12); cáo con trước hang không có con mồi.
- **Icon đồ dùng:** `seeds`, `ruler`, `squared_paper`, `pencil` đã có trong `material_ids`; không cần icon mới.

## Ghi chú cho dev

- **Block và format:** Khởi động `single_choice` (w1 ôn `lon-len/con-vat-doi-hinh-dang`), `true_false` (w2 ôn `vong-doi-va-sinh-san/hat-hay-canh`); cả hai bài được trỏ đã có `id`. Đọc: `read_passage` (năm đoạn, `stop.after: 2`, ba `think`, không `fact`, bốn từ in đậm), `word_list` (bốn từ core). Chơi: `arrange_board` `axis` (năm ô, `fixed: arrange_s3`, hai nhãn đầu trục, không `background_image`). Thí nghiệm: `home_experiment` (bốn đồ dùng `seeds`, `ruler`, `squared_paper`, `pencil`; ba Dự đoán, năm bước, ba Quan sát; `minutes: 15`; không bước nào có `adult.*` vì không có việc người lớn phải làm). Quiz: `true_false` ×2 (q6 lời Na), `single_choice` ×2, `fill_blank_bank` (bốn thẻ), `multi_choice` (bốn lựa chọn, **hai** đúng). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `white_lion` (`rare`, bộ `adaptations`, khoá mới `collectible.set.adaptations`).
- **Tham chiếu:** `misconception: offspring_identical` (q6) → `_topic.md`. Chạy `ids` theo thứ tự `_topic.md` → bài 1 → bài 2 (bài 2 w1 trỏ bài này).
- **Bold:** `**inherit**`, `**litter**`, `**variation**` đúng dạng; `**family tree**` cụm hai chữ, key `family_tree` (nếu máy không tự khớp, ghi `**family tree**{family_tree}`).
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 44 · 40 · 46 · 43 · 44 = 217; câu Dừng lại nghĩ mười ba; câu hỏi mở mười bốn; câu mẫu hai mươi tám; ý dài nhất sáu; giải thích thí nghiệm bốn mươi ba. Câu EN dài nhất mười bốn từ (đoạn hai câu ba, đoạn năm câu bốn, q5 câu một, câu mẫu). Mục tiêu mười hai từ.
- **Nhãn Chơi (SK-116):** EN dài nhất hai mươi mốt ký tự ("Kitten in white socks"), từ EN dài nhất mười ("White-chin"); VI dài nhất hai mươi ký tự ("Mèo con đi tất trắng"). Lời Chơi dài nhất: EN bảy mươi mốt ký tự, VI bảy mươi hai ký tự. Nhờ máy đếm lại và quét `fit85`.
- **Giọng đọc:** VI nghe thử "biến dị", "cây gia đình", "thừa hưởng", "mi-li-mét", "Ngựa bà", "đàn bò" / "bầy chim". EN nghe thử "litter", "variation", "millimetres".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** inherit, variation, litter, family tree, offspring, mane, calf, larva, tadpole, caterpillar, floppy, curly, millimetres, generation.
