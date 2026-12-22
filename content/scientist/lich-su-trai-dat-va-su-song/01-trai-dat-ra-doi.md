---
id: 0751806b-2e7e-4f41-bc20-961ca2e483a2
topic: lich-su-trai-dat-va-su-song
slug: trai-dat-ra-doi
order: 1
stage: opener
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: sequence
---

## Tiêu đề
en: How Earth began
vi: Trái Đất ra đời
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (`new-earth-history-and-life` bài 1).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-108, ngày 05/12/2026, người A. Mọi dòng `id:` để trống; dev chạy `ids` (sau `_topic.md`).

## Mục tiêu
en: I can describe how Earth formed and got its oceans.
vi: Em kể được Trái Đất đã hình thành và có đại dương thế nào.
> Mười từ EN. G1–G5: một ý chung về hành tinh; không địa danh, không người. Ví dụ không xoay quanh Việt Nam (bài nói về cả hành tinh).
> Ranh giới: Scientist *Các vì sao và vũ trụ* bài 1 đã dạy `nebula` (sao sinh ra trong tinh vân); *Trái Đất chuyển động* bài 1 đã dạy `molten`, `dense`, lõi nóng. Bài này không in đậm lại các từ đó. Phần mới: Trái Đất kết khối từ bụi đá, nóng chảy, sắt chìm xuống giữa, Mặt Trăng ra đời từ một cú va chạm, mưa lấp đầy đại dương.

## Ý chính
1.en: Bits of dust and rock stuck together to make Earth.
1.vi: Những hạt bụi và đá dính lại với nhau thành Trái Đất.
2.en: Young Earth was melted, so heavy things sank to its middle.
2.vi: Trái Đất non nóng chảy, nên những thứ nặng chìm xuống giữa.
3.en: When hot Earth cooled, steam turned to rain and filled the oceans.
3.vi: Khi Trái Đất nóng nguội dần, hơi nước thành mưa và lấp đầy các đại dương.
> Từ cụ thể tới trừu tượng: bụi dính lại → nóng chảy, vật nặng chìm → nguội, có biển. Câu EN mười, mười một, mười hai từ. Không thuật ngữ mới trong ý chính (K8).
> Ghép ý chính với câu đầu đoạn (đếm tay; dev chạy `--key-points`): ý một ↔ đoạn hai (câu đầu "First, under a bed, bits of dust stick together into fluffy balls.": chung bits, dust, together = 3); ý hai ↔ đoạn ba ("Heavy things sink to the bottom of a pond.": chung heavy, things = 2; đoạn khác 0); ý ba ↔ đoạn năm ("Hot steam cools into drops on a pot lid.": chung hot, steam, cool = 3). Đoạn một, bốn không ghép ý chính.
> K1–K16 (SK-151, 09/12): bậc viết lại chữ; trước trượt 7/16 (K1, K3, K4, K5, K10, K14 sát trần, K16) → sau 0/16; K14 tay = 4 (billion, clump, impact, iron; clump, iron là từ thường, xin pm nhận nhãn thẻ và từ vựng, không vượt trần dù tính cả hai). Số lớn một chỗ (đoạn một, mốc "cây già nhất").
> Vòng 3 (S1, 09/12): sửa K4 (đoạn ba thêm so sánh xoa tay), K10 (q5_star, q2, q3 hint/feedback, q6 hint, câu hỏi mở: chỉ điều bài này nói), K2 (đoạn một một ý), K11 (q2 nhãn đáp án không còn dài nhất duy nhất), K12 (q3 hint), K13 (q1, q4 explanation_wrong), K16 (thẻ zircon `fact` 11 từ, mốc "gần bằng tuổi Trái Đất"). Tự chấm lại: 0/16 trượt.
> Soát K3, K5, K8, K10, K13: K3 bốn từ in đậm (billion, clumped, iron, impact) đều đứng sau câu tả ý; K5 có `> Câu hỏi trục`, câu hỏi dẫn ở đoạn một, nối First, Then, Then, So, đoạn năm trả lời trục; K8 ba ý không thuật ngữ; K10 mỗi câu Quiz, Khởi động, thẻ Chơi có `> dựa trên đoạn` và chữ đáp án, lựa chọn, feedback có trong đoạn đó; K13 giải thích có lý do hoặc dùng lại so sánh (ao, nắp nồi, vũng nước).

## Khởi động

> Hai câu, khác dạng, DOK một: w1 `true_false` ôn Scientist *Các vì sao và vũ trụ* bài 1 (sao sinh ra khi trọng lực gom khí bụi trong tinh vân; nền cho đoạn một); w2 `single_choice` ôn Scientist *Trái Đất chuyển động* bài 1 (lõi ở giữa Trái Đất; nền cho đoạn ba).

### w1
id: e9f4cf46-47ab-4886-8368-67d7b00d12d2
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di
prompt.en: Stars form when gravity pulls gas and dust in a nebula together.
prompt.vi: Sao hình thành khi trọng lực gom khí và bụi trong một tinh vân lại với nhau.
image.brief: [ảnh] Một tinh vân nhiều màu, những cột khí và bụi sẫm trước nền sao, chụp bằng kính thiên văn (NASA phạm vi công cộng, hoặc ESA/Hubble CC BY 4.0); khác ảnh tinh vân đã dùng ở *Các vì sao và vũ trụ* nếu có thể. Không chữ, không thước đo, không logo. Từ khoá tìm ảnh (EN): nebula pillars gas dust Hubble
image.alt.en: Tall clouds of gas and dust among stars
image.alt.vi: Những đám mây khí và bụi cao giữa các vì sao
answer: true
hint.en: Think about what pulls the gas and dust into clumps.
hint.vi: Em nghĩ xem điều gì kéo khí và bụi lại thành từng khối.
explanation_correct.en: Yes. Gravity pulls gas and dust into clumps, and the clumps become stars.
explanation_correct.vi: Đúng rồi. Trọng lực kéo khí và bụi thành từng khối, và các khối ấy thành sao.
explanation_wrong.en: It is true. Stars, like our Sun, form inside giant clouds called nebulas.
explanation_wrong.vi: Câu này đúng. Các ngôi sao, như Mặt Trời, hình thành trong những đám mây lớn gọi là tinh vân.
feedback_false.en: A nebula is where new stars are born, pulled together by gravity.
feedback_false.vi: Tinh vân là nơi các ngôi sao mới ra đời, nhờ trọng lực gom lại.
> Câu mở đường cho đoạn một: Mặt Trời ra đời trong tinh vân, phần thừa thành đĩa quanh nó. Ảnh tả vật được nói tới.

### w2
id: 01af2c26-e55c-42e6-b8f0-e045cd873224
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: trai-dat-chuyen-dong/cac-lop-cua-trai-dat
prompt.en: Which part of Earth is at its very centre?
prompt.vi: Phần nào nằm ở chính giữa Trái Đất?
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A glowing young Earth with heavy drops sinking inward
image.alt.vi: Trái Đất non rực sáng, những giọt nặng chìm vào trong
hint.en: Picture Earth cut in half, from the outside all the way in.
hint.vi: Em hình dung Trái Đất bị cắt đôi, nhìn từ ngoài vào tận trong.
explanation_correct.en: Yes. The core is at the centre, and it is mostly iron.
explanation_correct.vi: Đúng rồi. Lõi nằm ở chính giữa, và lõi phần lớn là sắt.
explanation_wrong.en: The answer is the core. It sits at the very centre of Earth.
explanation_wrong.vi: Đáp án là lõi. Lõi nằm ở chính giữa Trái Đất.
> Bốn lựa chọn giấy cắt cùng một hình Trái Đất bổ đôi, khung dọc 4:5, nền kem; mỗi hình làm sáng một phần (màu ấm hơn), các phần khác nhạt. Không mũi tên, không chữ. Hình câu hỏi là hình đoạn ba (giấy cắt); app ẩn; `alt` không gọi tên lõi.

#### option w2_core
correct: true
label.en: The core
label.vi: Lõi
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung dọc 4:5, nền kem: Trái Đất bổ đôi thấy bốn lớp (vỏ mỏng, lớp phủ dày, lõi ngoài, lõi trong); phần lõi ở giữa sáng màu cam vàng, các lớp khác nhạt. Không châu lục thật, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): earth cut in half centre highlighted illustration
image.alt.en: Earth cut in half, its centre glowing
image.alt.vi: Trái Đất bổ đôi, phần giữa sáng lên

#### option w2_mantle
correct: false
feedback.en: The mantle is the thick layer around the centre, not the centre itself.
feedback.vi: Lớp phủ là lớp dày bao quanh phần giữa, không phải chính phần giữa.
label.en: The mantle
label.vi: Lớp phủ
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng hình bổ đôi: lớp phủ dày sáng màu đỏ cam, các lớp khác nhạt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): earth cut in half thick middle layer highlighted illustration
image.alt.en: Earth cut in half, a thick middle layer glowing
image.alt.vi: Trái Đất bổ đôi, lớp dày ở giữa sáng lên

#### option w2_crust
correct: false
feedback.en: The crust is the thin outside skin that we live on.
feedback.vi: Vỏ là lớp da mỏng bên ngoài, nơi chúng ta sống.
label.en: The crust
label.vi: Vỏ Trái Đất
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng hình bổ đôi: lớp vỏ mỏng ngoài cùng sáng màu nâu, các lớp khác nhạt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): earth cut in half thin outer layer highlighted illustration
image.alt.en: Earth cut in half, its thin outer skin glowing
image.alt.vi: Trái Đất bổ đôi, lớp ngoài mỏng sáng lên

#### option w2_ocean
correct: false
feedback.en: Oceans lie on top of the crust, at the very outside.
feedback.vi: Đại dương nằm trên lớp vỏ, ở tận bên ngoài.
label.en: The ocean floor
label.vi: Đáy đại dương
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng hình bổ đôi: một mảng biển xanh mỏng trên mặt ngoài sáng lên, các lớp khác nhạt. Không châu lục thật, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): earth cut in half ocean on surface highlighted illustration
image.alt.en: Earth cut in half, a patch of sea glowing
image.alt.vi: Trái Đất bổ đôi, một mảng biển sáng lên

## Đọc

> Câu hỏi trục: How did a cloud of dust turn into a world with oceans? · Một đám bụi đã thành thế giới có đại dương như thế nào?
> Viết lại 09/12 (SK-151). Năm đoạn, mỗi câu EN tối đa mười hai từ. Số từ EN đếm tay: 38 · 40 · 31 · 40 · 42 = 191 (dev đo lại). Ký tự EN (bỏ `**`, đếm tay): khoảng 196 · 229 · 169 · 216 · 218. VI khoảng 190 · 230 · 140 · 233 · 235. Không đoạn EN nào quá 235; VI đoạn năm đúng 235 (EN 218, đạt luật ≤ 235).
> Mạch kể: em hỏi mặt đất dưới chân bao nhiêu tuổi (một con số, mốc cây già nhất) → bụi dính thành khối giống bụi dưới gầm giường → vật nặng chìm như hòn đá dưới đáy ao, đá lao vào làm nóng → hành tinh cỡ Sao Hoả va vào, tạo Mặt Trăng → hơi nước nguội như giọt trên nắp nồi, mưa lấp đầy đại dương, sự sống đến sau.
> Số năm (K16): chỉ một số ("bốn tỉ rưỡi năm", đoạn một) kèm mốc "cây già nhất cũng bé xíu"; các đoạn khác không số. Câu hỏi dẫn: "How old is the ground under your feet?" (đoạn một). Từ nối: First (đoạn hai), Then (đoạn bốn), Then và So (đoạn năm).
> Dừng lại nghĩ sau đoạn hai: đá cứ lao vào thì Trái Đất nóng lên hay lạnh đi; đoạn ba trả lời. Không chấm (D6).
> Từ in đậm: billion (đoạn một), clumped (đoạn hai), iron, impact (đoạn ba). Không in đậm `nebula`, `gravity`, `core` (đã học). Đã bỏ khỏi chữ bé đọc: `crust`, `disc`, `leftover`, `molten`, `water vapour`, `crater`, các số "vài triệu năm".
> Hình: năm hình giấy cắt style E, giữ cả năm (ảnh đoạn một vẫn là Mặt Trời non trong khí bụi, đúng câu cuối đoạn một mới). Không châu lục thật, không bản đồ.

### read
id: 8525e629-2f5c-4763-afbf-f728185a4070
type: read_passage
version: 1
stop.after: 2
stop.question.en: Rocks kept crashing into young Earth. Did Earth get hotter or colder?
stop.question.vi: Đá cứ lao vào Trái Đất non. Trái Đất nóng lên hay lạnh đi?

#### paragraph read_p1
text.en: How old is the ground under your feet? It is very old: about four and a half **billion** years. Even the oldest tree is tiny beside that.
text.vi: Mặt đất dưới chân em bao nhiêu tuổi? Nó rất già: khoảng bốn tỉ rưỡi năm. Cây già nhất cũng chỉ bé xíu so với con số ấy.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 3:2, nền vũ trụ xanh đen: Mặt Trời non tròn vàng cam ở giữa, quanh nó một đĩa dẹt nghiêng gồm nhiều dải bụi nâu, hạt đá nhỏ và chấm băng trắng; vài ngôi sao xa. Chưa có hành tinh tròn nào. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): young sun dust disc illustration
image.alt.en: A young Sun inside a flat, spinning disc of dust
image.alt.vi: Mặt Trời non giữa một đĩa bụi dẹt đang quay
> Vòng 3 (S1, 09/12): bỏ câu cuối "Before Earth, a young Sun was wrapped in gas and dust." (K2 tester: ý thứ hai ngoài tuổi Trái Đất); đoạn một nay một ý (tuổi). Hình `read_p1` còn Mặt Trời non trong đĩa bụi: → designer nợ, đổi hình đoạn một sang cảnh khác (ví dụ lớp đá cổ, mặt đất) khi có thể; chữ đổi, ảnh giữ. Hai mươi bảy từ EN (8 · 11 · 8); ký tự EN khoảng 134, VI khoảng 120. Câu một là câu hỏi dẫn (K5) và là cảnh quen (K1); số "bốn tỉ rưỡi" đứng sau câu "very old" (K3).
> [CẦN KIỂM] Trái Đất khoảng bốn phẩy năm tư tỉ năm tuổi (đo bằng tuổi thiên thạch và đá cổ); Mặt Trời và các hành tinh hình thành từ một đám khí bụi, Mặt Trời hình thành trước các hành tinh một chút. Nguồn (chưa mở): NASA Science, "Earth: Facts"; USGS, "Age of the Earth".
> [CẦN KIỂM] So sánh mới: "cây già nhất cũng bé xíu so với bốn tỉ rưỡi năm" (cây sống lâu nhất còn sống khoảng năm nghìn năm, tức nhỏ hơn bốn tỉ rưỡi năm cỡ chín trăm nghìn lần). Chỉ nói "bé xíu", không đưa số. Nguồn (chưa mở): Rocky Mountain Tree-Ring Research, "Oldest trees".
> dựa trên: q1, q4 (hình ẩn), w1 (ôn).

#### paragraph read_p2
text.en: First, under a bed, bits of dust stick together into fluffy balls. Around the young Sun, dust and rock did the same. They **clumped**{clump} into pebbles, then boulders. Bigger clumps pulled in more with gravity. The biggest clump became Earth.
text.vi: Trước hết, dưới gầm giường, những hạt bụi dính lại với nhau thành cục xốp. Quanh Mặt Trời non, bụi và đá cũng làm như vậy. Chúng kết khối thành sỏi, rồi thành tảng đá. Khối lớn hơn hút thêm bằng trọng lực. Khối lớn nhất thành Trái Đất.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 3:2, cùng nền vũ trụ với `read_p1`: trong dải đĩa bụi, từ trái sang phải có hạt bụi, sỏi nhỏ, tảng đá, rồi một khối đá tròn méo lớn đang hút các mảnh nhỏ bay quanh. Không mũi tên (thể hiện bằng các khối to dần), không chữ, không số. Từ khoá tìm ảnh (EN): dust rocks clumping into planet illustration
image.alt.en: Dust and rocks clumping into a growing ball
image.alt.vi: Bụi và đá kết lại thành một khối tròn đang lớn dần
> Bốn mươi từ; câu dài nhất mười hai từ (câu một). `**clumped**{clump}`: máy nhận đuôi -ed, ghi key cho chắc. "Clumped" in đậm sau hai câu tả (dính lại thành cục): K3 đạt. K15: ba câu sự kiện mới (kết khối thành sỏi, tảng; hút thêm bằng trọng lực; khối lớn nhất thành Trái Đất), hai câu đỡ (gầm giường, "did the same").
> [CẦN KIỂM] So sánh mới: bụi dưới gầm giường dính thành cục xốp giống cách bụi vũ trụ dính lại (đúng ở điểm "hạt nhỏ dính vào nhau"; ở vũ trụ có thêm va chạm nhẹ và trọng lực, câu sau đã nói trọng lực). Bụi trong đĩa dính thành hạt lớn dần, thành tảng đá, rồi khối lớn hút thêm bằng trọng lực thành hành tinh. Nguồn (chưa mở): NASA Science, "How did the solar system form?"; Encyclopaedia Britannica, "Solar system: Origin".
> dựa trên: q5 (hình ẩn), từ `clump`, thẻ Chơi `arrange_clumps`, w1.

#### think read_think_hotter
label.en: It got hotter
label.vi: Nóng lên
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung tròn trên nền vũ trụ xanh đen: Trái Đất non tròn rực cam đỏ, vài khối đá nhỏ quanh nó. Ba lựa chọn cùng khung, cùng cỡ quả cầu, cùng vị trí đá. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): glowing hot young planet illustration
image.alt.en: A young Earth glowing orange and red
image.alt.vi: Trái Đất non rực màu cam đỏ

#### think read_think_colder
label.en: It got colder
label.vi: Lạnh đi
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung: Trái Đất non màu xanh trắng phủ băng, cùng các khối đá quanh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): icy cold young planet illustration
image.alt.en: A young Earth covered in white ice
image.alt.vi: Trái Đất non phủ băng trắng

#### think read_think_same
label.en: It stayed the same
label.vi: Vẫn như cũ
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung: Trái Đất non màu nâu xám như đá thường, cùng các khối đá quanh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): grey rocky young planet illustration
image.alt.en: A young Earth of plain grey rock
image.alt.vi: Trái Đất non bằng đá xám bình thường
> Câu hỏi mười hai từ (hai câu, sáu và sáu); lựa chọn dài nhất bốn từ. Ba hình là kết quả, không chấm; đoạn ba trả lời.

#### paragraph read_p3
text.en: Heavy things sink to the bottom of a pond. Young Earth was melted, so heavy **iron** sank to its middle. Rocks from space kept crashing in. Each crash, or **impact**, made heat. Rub your hands hard and they warm up too.
text.vi: Vật nặng chìm xuống đáy ao. Trái Đất non nóng chảy, nên sắt nặng chìm xuống giữa. Đá từ vũ trụ cứ lao vào Trái Đất. Mỗi cú va chạm toả ra nhiệt. Em xoa mạnh hai bàn tay thì tay cũng ấm lên.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 3:2, nền vũ trụ: Trái Đất non bổ đôi, mặt cắt rực cam đỏ, những giọt màu xám sẫm (sắt) ở nhiều tầng, giọt càng gần giữa càng tụ lại thành khối sẫm; hai khối đá nhỏ đang bay tới mặt ngoài. Không châu lục, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): molten young earth iron sinking cutaway illustration
image.alt.en: A glowing young Earth with heavy drops sinking inward
image.alt.vi: Trái Đất non rực sáng, những giọt nặng chìm vào trong
> Ba mươi mốt từ; câu dài nhất mười một từ (câu hai). Đã bỏ "lighter rock floated up" và "became Earth's core" (đoạn dưới 245 ký tự, K15 ba câu sự kiện: sắt chìm, đá lao vào, va chạm toả nhiệt; câu ao là câu đỡ). "Iron" và "impact" in đậm sau câu tả ("heavy things sink"; "kept crashing in"): K3 đạt. Câu đầu "Heavy things sink to the bottom of a pond." ghép ý hai (chung heavy, things).
> Vòng 3 (S1): thêm câu đỡ "Rub your hands hard and they warm up too." (9 từ; K4 tester: va chạm sinh nhiệt chưa có so sánh). K15: ba câu sự kiện, hai câu đỡ (ao, xoa tay). EN khoảng 211 ký tự, VI khoảng 188. Câu đầu giữ nguyên (ghép ý hai).
> [CẦN KIỂM] So sánh mới (vòng 3): xoa mạnh hai bàn tay thì tay ấm lên giống va chạm mạnh toả nhiệt (đúng ở điểm "chuyển động mạnh bị cản thì thành nhiệt"; va chạm thiên thạch toả nhiệt nhiều hơn rất nhiều). Nguồn (chưa mở): NASA Science, "Heat and friction"; Encyclopaedia Britannica, "Friction".
> [CẦN KIỂM] So sánh mới: vật nặng chìm trong ao như sắt nặng chìm trong đá nóng chảy (đúng ở điểm "chất lỏng thì vật nặng chìm"; đá nóng chảy đặc quánh hơn nước nhiều, bài không nói). Năng lượng va chạm (và nhiệt phân rã phóng xạ) làm Trái Đất non nóng chảy phần lớn; sắt và ni-ken nặng chìm xuống thành lõi (phân dị). Chữ cho trẻ chỉ nói va chạm toả nhiệt, không nói phóng xạ, ni-ken. Nguồn (chưa mở): Encyclopaedia Britannica, "Earth: Origin and evolution"; NASA Science, "Earth: In depth".
> dựa trên: q2, q3, q6, w2 (ôn), từ `iron`, `impact`, thẻ Chơi `arrange_melted`.

#### paragraph read_p4
text.en: When a stone hits a puddle, water splashes out. Scientists think a planet as big as Mars hit young Earth. Then rock splashed into space and clumped into the Moon. Moon rocks are very like the rocks deep inside Earth.
text.vi: Khi hòn đá rơi trúng vũng nước, nước bắn tung ra. Các nhà khoa học cho rằng một hành tinh cỡ Sao Hoả từng đâm vào Trái Đất non. Rồi đá văng ra vũ trụ và kết khối thành Mặt Trăng. Đá Mặt Trăng rất giống đá nằm sâu trong lòng Trái Đất.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 3:2, nền vũ trụ: Trái Đất non rực cam ở bên trái, một hành tinh nhỏ hơn đang chạm vào mép của nó, một vòng mảnh đá sáng toả ra quanh Trái Đất, ở phía xa của vòng có một khối tròn nhỏ đang gom lại (Mặt Trăng non). Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): giant impact moon forming ring of debris illustration
image.alt.en: A big rock hits Earth and a rock ring forms
image.alt.vi: Một khối đá lớn đâm vào Trái Đất, tạo vòng mảnh đá
> Bốn mươi từ; câu dài nhất mười một từ. Câu bốn là bằng chứng cho câu q5 (DOK 3), không nói kết luận thay bé. K15: ba câu sự kiện (hành tinh đâm, đá văng thành Mặt Trăng, đá giống nhau), một câu đỡ (vũng nước). Không in đậm (không từ mới; `impact` đã dạy ở đoạn ba, không dùng lại ở đây). Đã bỏ "changed Earth forever" (ẩn dụ), "young planet", "blasted".
> [CẦN KIỂM] So sánh mới: hòn đá rơi vũng nước, nước bắn tung giống đá văng ra từ cú va chạm lớn (chỉ giống ở điểm "va mạnh thì mảnh văng ra"; hai thứ khác cỡ và chất). Chữ "Scientists think" giữ giọng "giả thuyết", không nói chắc.
> dựa trên: q5 (câu bốn), q3 (hình ẩn).
> [CẦN KIỂM] Giả thuyết va chạm lớn: một thiên thể cỡ Sao Hoả (thường gọi Theia) va vào Trái Đất non khoảng bốn phẩy năm tỉ năm trước; mảnh văng ra gom lại thành Mặt Trăng; đá Mặt Trăng mang về có thành phần (đồng vị ô-xi) rất giống lớp phủ Trái Đất. Đây là giả thuyết được nhiều nhà khoa học chấp nhận nhất, chưa phải điều chắc chắn. Nguồn (chưa mở): NASA Science, "Moon: Formation"; Natural History Museum (London), "How did the Moon form?". Nếu người duyệt muốn nói rõ hơn mức chắc chắn thì đổi câu hai thành "Scientists think a young planet…" (mười hai từ).

#### paragraph read_p5
text.en: Hot steam cools into drops on a pot lid. As Earth cooled, steam from its volcanoes turned into clouds. Then rain fell for ages and filled the oceans. So a cloud of dust became a world with oceans. Life came much later.
text.vi: Hơi nước nóng nguội đi thành giọt trên nắp nồi. Khi Trái Đất nguội dần, hơi nước từ núi lửa hoá thành mây. Rồi mưa rơi suốt rất lâu và lấp đầy các đại dương. Vì thế, một đám bụi thành thế giới có đại dương. Sự sống đến muộn hơn nhiều.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 3:2: mặt đất đá sẫm dưới bầu trời xám nặng mây, hai ngọn núi lửa phun cột hơi nước trắng, mưa xiên dày rơi xuống những vùng trũng đang đọng nước xanh xám. Không cây, không con vật, không người, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): early earth volcanoes steam rain filling basins illustration
image.alt.en: Volcanoes puffing steam as heavy rain fills low land
image.alt.vi: Núi lửa phun hơi nước, mưa lớn lấp đầy vùng trũng
> Bốn mươi hai từ; câu dài nhất mười từ. Đoạn cuối trả lời câu hỏi trục (câu bốn: "So a cloud of dust became a world with oceans."). K15: ba câu sự kiện (hơi nước núi lửa hoá mây, mưa lấp đầy đại dương, sự sống đến sau), hai câu đỡ (nắp nồi, câu tóm). Không số. Không in đậm. Dùng "steam", không dùng `crust`, `water vapour`, `condense`. Câu đầu ghép ý ba (chung hot, steam, cool). Đã bỏ "a thin rocky crust hardened" (cần cho thẻ Chơi: đã sửa feedback thẻ).
> [CẦN KIỂM] So sánh mới: hơi nước nóng nguội thành giọt trên nắp nồi giống hơi nước từ núi lửa nguội thành mây rồi mưa (đúng ở điểm "hơi nước gặp lạnh thì thành giọt nước"). Khí từ núi lửa (có hơi nước) tạo bầu khí quyển sớm; hơi nước ngưng tụ, mưa tạo đại dương; sự sống chắc chắn cổ nhất khoảng ba tỉ rưỡi năm trước, sau đại dương (khoảng bốn tỉ bốn trăm triệu năm) rất lâu. Một phần nước có thể đến từ thiên thạch, sao chổi chứa băng; chữ cho trẻ không nói số năm, không nói sao chổi (giữ một ý). Nguồn (chưa mở): USGS, "How did the oceans form?"; NOAA Ocean Service, "How did the ocean form?"; NASA, "Where did Earth's water come from?".
> dựa trên: q4, q6, w1 của bài 2 (ôn), thẻ Chơi `arrange_volcanoes`, `arrange_rain`.

### new_words
id: e7de484b-2f8f-404f-b74a-327ec260608a
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: billion, clump, impact, iron

## Chơi

> Hàng `arrange_board` / `row` (khớp `thinking_tool: sequence`): năm chặng ra đời của Trái Đất, nối ý chính một, hai, ba. Ô một đặt sẵn (đám mây khí bụi), bé đặt bốn thẻ: đá kết khối → quả cầu nóng chảy → núi lửa bốc hơi → mưa tạo đại dương. Chế độ `check_all`. Bậc 1: `row` có ô mốc, không nhãn mũi tên, không số đo.
> Năm thẻ giấy cắt style E cùng nền vũ trụ hay cùng bầu trời, crop vuông một trên một. Không nền (`row` không có `background_image`).
> Nhãn thẻ dài nhất: EN "Steaming volcanoes" mười tám ký tự, từ dài nhất "volcanoes" chín ký tự; VI "Quả cầu nóng chảy", "Mưa tạo đại dương" mười bảy ký tự (giới hạn tạm EN mười tám, VI mười bảy, từ EN mười; ticket SK-108). Lời Chơi dài nhất: `done` EN sáu mươi ký tự, VI bảy mươi ký tự (giới hạn bảy mươi tám, một trăm).
> Không có câu `order_sequence` trong Quiz bài này, nên không trùng chuỗi Chơi.

### arrange
id: f375fc4b-ed54-4c97-b122-4844cc646474
type: arrange_board
version: 1
layout: row
prompt.en: How did Earth begin? Put the stages in order.
prompt.vi: Trái Đất ra đời thế nào? Em xếp các chặng theo thứ tự.
fixed: arrange_s1
messages.start.en: The cloud of dust is set. What happened next?
messages.start.vi: Đám mây bụi đã đặt sẵn. Tiếp theo là gì?
messages.done.en: Yes! Dust became a planet, then a planet with oceans.
messages.done.vi: Đúng rồi! Bụi thành một hành tinh, rồi thành hành tinh có đại dương.

#### slot arrange_s1
answer: arrange_cloud

#### slot arrange_s2
answer: arrange_clumps

#### slot arrange_s3
answer: arrange_melted

#### slot arrange_s4
answer: arrange_volcanoes

#### slot arrange_s5
answer: arrange_rain

#### card arrange_cloud
label.en: A cloud of dust
label.vi: Đám mây bụi
image.brief: [hình vẽ] Giấy cắt style E (SK-108), vuông 1:1, nền vũ trụ xanh đen: một đám mây khí bụi mềm màu tím nâu, giữa có đốm sáng vàng nhỏ (Mặt Trời sắp ra đời). Năm thẻ cùng bộ mảnh, cùng tông. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): cloud of gas and dust space illustration
image.alt.en: A soft cloud of dust in space
image.alt.vi: Một đám mây bụi mềm trong vũ trụ

#### card arrange_clumps
label.en: Clumps of rock
label.vi: Đá kết thành khối
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: nhiều khối đá nâu xám to nhỏ trôi gần nhau, vài khối đang dính vào nhau. Chưa có quả cầu tròn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): rock clumps sticking together space illustration
image.alt.en: Rocks of many sizes sticking together
image.alt.vi: Nhiều khối đá to nhỏ dính vào nhau
feedback.en: Grains stick into pebbles, then boulders. Is there a planet yet?
feedback.vi: Hạt bụi dính thành sỏi, rồi thành tảng đá. Đã có hành tinh chưa?

#### card arrange_melted
label.en: Hot, melted Earth
label.vi: Quả cầu nóng chảy
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: một quả cầu tròn rực cam đỏ, mặt ngoài có vệt dung nham sáng, hai khối đá nhỏ đang bay tới. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): glowing molten planet illustration
image.alt.en: A round planet glowing orange and red
image.alt.vi: Một quả cầu rực màu cam đỏ
feedback.en: Crashing rocks made great heat. Could rain fall on such a hot planet?
feedback.vi: Đá lao vào tạo ra rất nhiều nhiệt. Mưa có rơi được trên hành tinh nóng thế không?

#### card arrange_volcanoes
label.en: Steaming volcanoes
label.vi: Núi lửa bốc hơi
image.brief: [hình vẽ] Giấy cắt style E (SK-108), vuông 1:1, nền trời xám: mặt đất đá sẫm đã cứng, ba ngọn núi lửa nhỏ phun cột hơi trắng, chưa có nước đọng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): volcanoes puffing steam dark land illustration
image.alt.en: Small volcanoes puffing white steam
image.alt.vi: Những ngọn núi lửa nhỏ phun hơi trắng
feedback.en: Volcanoes puffed out steam as Earth cooled. Was Earth already cooling?
feedback.vi: Núi lửa phun hơi nước khi Trái Đất nguội dần. Lúc đó Trái Đất đã nguội chưa?

#### card arrange_rain
label.en: Rain fills oceans
label.vi: Mưa tạo đại dương
image.brief: [hình vẽ] Giấy cắt style E (SK-108), vuông 1:1, nền trời xám: mưa xiên dày rơi xuống một vùng biển rộng xanh xám, xa xa một ngọn núi lửa nhỏ. Không cây, không con vật, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): heavy rain over early ocean illustration
image.alt.en: Heavy rain falling on a wide grey sea
image.alt.vi: Mưa lớn rơi xuống một vùng biển xám rộng
feedback.en: Rain comes from steam that cooled. Where did the steam come from?
feedback.vi: Mưa đến từ hơi nước nguội đi. Hơi nước từ đâu ra?
> `feedback` hỏi về chính thẻ, không nói ô số mấy; mỗi câu tối đa mười ba từ. Chữ EN dài nhất sáu mươi tám ký tự (`arrange_melted`), VI dài nhất tám mươi hai ký tự (`arrange_melted`).
> SK-151: đổi `feedback` thẻ `arrange_volcanoes` (bỏ chữ "crust" vì đoạn năm không còn nói tới); `version` Chơi giữ (cùng thứ tự, chữ nhắc cùng nghĩa). Vòng 3 (S1): thẻ đầu đổi nhãn "Gas and dust" → "A cloud of dust" và `messages.start` (đoạn một không còn nói khí; chữ "cloud of dust" có ở đoạn năm, "dust" ở đoạn hai); hình giữ, `alt` bỏ "gas". Dựa trên đoạn: dust (đoạn hai, năm), clumps (đoạn hai), melted (đoạn ba), volcanoes (đoạn năm), rain (đoạn năm). Mọi `feedback` còn lại khớp chữ đoạn: "pebbles, boulders" (đoạn hai), "crashing rocks made heat" (đoạn ba), "rain comes from steam that cooled" (đoạn năm). Câu EN của feedback ≤ 12 từ: "Volcanoes puffed out steam as Earth cooled." 7, "Was Earth already cooling?" 4.

## Quiz

> Hình tư duy: sequence (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `true_false` (q1; q6 lời Na), `single_choice` bốn lựa chọn (q2, q5), `fill_blank_bank` (q3, câu Từ mới), `multi_choice` (q4, hai đáp án đúng). Một câu misconception: q6 `earth_born_ready`.
> Dãy format tf, sc, fbb, mc, sc, tf (`_topic.md`).
> Kiểu hình mỗi câu (kể cả hình câu hỏi bị ẩn): w1 ảnh; w2 giấy cắt; q1 giấy cắt; q2 giấy cắt; q3 giấy cắt; q4 giấy cắt; q5 giấy cắt; q6 ảnh.

### q1
id: fa809148-25e2-4b80-9de1-7f3c7ab331ca
format: true_false
version: 1
dok: 1
prompt.en: Earth is about four and a half billion years old.
prompt.vi: Trái Đất khoảng bốn tỉ rưỡi năm tuổi.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A young Sun inside a flat, spinning disc of dust
image.alt.vi: Mặt Trời non giữa một đĩa bụi dẹt đang quay
answer: true
hint.en: Remember the first number you read about Earth's age.
hint.vi: Em nhớ lại con số đầu tiên em đọc về tuổi của Trái Đất.
explanation_correct.en: Yes. Earth is about four and a half billion years old, older than any tree.
explanation_correct.vi: Đúng rồi. Trái Đất khoảng bốn tỉ rưỡi năm tuổi, già hơn mọi cái cây.
explanation_wrong.en: It is true. Earth is far older than any tree, about four and a half billion years.
explanation_wrong.vi: Câu này đúng. Trái Đất già hơn mọi cái cây rất nhiều, khoảng bốn tỉ rưỡi năm.
feedback_false.en: Earth is very old, much older than the oldest tree.
feedback_false.vi: Trái Đất rất già, già hơn cây già nhất rất nhiều.
> dựa trên đoạn 1. Hình đoạn một (giấy cắt Mặt Trời non trong khí bụi): tả lúc được nói tới, không lộ đáp án. SK-151: chỉ đổi chữ giải thích và phản hồi (cùng nghĩa), `version` giữ. Mọi câu EN ≤ 15 từ (đếm tay: 14, 10).

### q2
id: c5e53749-a839-4e8b-b1ed-b8fb590af73e
format: single_choice
version: 2
dok: 2
prompt.en: Why did heavy iron sink to the middle of young Earth?
prompt.vi: Vì sao sắt nặng chìm xuống giữa Trái Đất non?
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A glowing young Earth with heavy drops sinking inward
image.alt.vi: Trái Đất non rực sáng, những giọt nặng chìm vào trong
hint.en: Think of heavy things sinking in a pond. What is Earth like then?
hint.vi: Em nghĩ tới những vật nặng chìm dưới ao. Lúc đó Trái Đất ra sao?
explanation_correct.en: Yes. Young Earth was melted, so heavy iron sank, like things in a pond.
explanation_correct.vi: Đúng rồi. Trái Đất non nóng chảy, nên sắt nặng chìm, như vật nặng chìm dưới ao.
explanation_wrong.en: The answer is melted rock. Heavy iron sank, as heavy things do in a pond.
explanation_wrong.vi: Đáp án là đá nóng chảy. Sắt nặng chìm xuống, như vật nặng chìm dưới ao.
> dựa trên đoạn 3 (câu ao, câu "melted, so heavy iron sank", câu crashing). DOK 2: áp ý "nóng chảy nên vật nặng chìm" (đoạn ba) để chọn nguyên nhân. SK-151: đổi lựa chọn sai `q2_moon` (Mặt Trăng kéo biển: thuỷ triều không có trong đoạn) thành `q2_crash` (đá lao vào đẩy sắt: ý bé có thể nghĩ, đoạn ba có nói đá lao vào); `version` 1 → 2. Gợi ý trỏ ao của đoạn ba, không lộ đáp án (hỏi "Trái Đất ra sao", không nói chữ melted). Bốn lựa chọn giấy cắt cùng khung dọc 4:5, nền vũ trụ xanh đen. Hình câu hỏi là hình đoạn ba (giấy cắt); app ẩn.

#### option q2_melted
correct: true
label.en: The rock was melted, so iron could sink
label.vi: Đá đang nóng chảy, nên sắt chìm được
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung dọc 4:5, nền vũ trụ: một quả cầu bổ đôi rực cam, những giọt xám sẫm ở nhiều tầng, càng vào giữa càng dày. Bốn lựa chọn cùng nền, cùng cỡ quả cầu. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): molten planet heavy drops sinking illustration
image.alt.en: A glowing planet with dark drops near its middle
image.alt.vi: Quả cầu rực sáng, giọt sẫm tụ gần giữa

#### option q2_rain
correct: false
feedback.en: Rain came later, after Earth cooled. Earth was still too hot.
feedback.vi: Mưa có sau, khi Trái Đất đã nguội. Lúc này Trái Đất còn quá nóng.
label.en: Rain washed the iron down into the ground
label.vi: Mưa cuốn sắt xuống sâu trong đất
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: quả cầu đá xám có mây mưa xám bao quanh, những vệt mưa xiên. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): rocky planet with rain clouds illustration
image.alt.en: A grey planet wrapped in rain clouds
image.alt.vi: Quả cầu đá xám được mây mưa bao quanh

#### option q2_crash
correct: false
feedback.en: Crashes made heat. The rock was melted, so heavy iron sank.
feedback.vi: Va chạm tạo nhiệt. Đá đã nóng chảy, nên sắt nặng chìm.
label.en: Rocks crashed in hard, so iron moved inward
label.vi: Đá lao vào mạnh, nên sắt dồn vào trong
image.brief: [hình vẽ, MỚI SK-151] Giấy cắt style E, khung dọc 4:5, cùng nền vũ trụ: quả cầu đá xám cùng cỡ các lựa chọn khác, hai khối đá nhỏ đang lao vào mặt ngoài, chưa có cam đỏ, chưa có giọt sắt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): two rocks flying towards grey planet illustration
image.alt.en: Two rocks flying towards a grey planet
image.alt.vi: Hai khối đá bay tới một quả cầu xám

#### option q2_frozen
correct: false
feedback.en: Heavy things sink in a pond, not in ice. Earth was melted, not frozen.
feedback.vi: Vật nặng chìm dưới ao, không chìm trong băng. Trái Đất non nóng chảy, không đóng băng.
label.en: Earth froze, and iron dropped through the ice
label.vi: Trái Đất đóng băng, sắt rơi xuyên qua băng
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: quả cầu phủ băng trắng xanh, có vài vết nứt băng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): frozen icy planet cracks illustration
image.alt.en: A planet covered in cracked white ice
image.alt.vi: Quả cầu phủ băng trắng có vết nứt
> [CẦN KIỂM] Đá va chạm làm Trái Đất nóng chảy (đoạn ba), nhưng sắt chìm vì nóng chảy và nặng, không phải bị đá "đẩy" xuống. Nguồn như đoạn ba. Hình mới `q2_crash` thay `q2_moon` (xoá hình cũ nếu không nơi khác dùng; designer grep).

### q3
id: 5aa5f2c6-487d-42ff-8798-85275542606d
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A big rock hits Earth and a rock ring forms
image.alt.vi: Một khối đá lớn đâm vào Trái Đất, tạo vòng mảnh đá
sentence.en: A space rock crashed into young Earth. The {1} gave out a lot of heat.
sentence.vi: Một khối đá vũ trụ lao vào Trái Đất non. Cú {1} toả ra rất nhiều nhiệt.
answers: q3_impact
hint.en: Think about what made young Earth hot.
hint.vi: Em nghĩ xem điều gì làm Trái Đất non nóng lên.
explanation_correct.en: Yes. Each crash, or impact, made heat, so young Earth stayed hot.
explanation_correct.vi: Đúng rồi. Mỗi cú va chạm toả ra nhiệt, nên Trái Đất non cứ nóng mãi.
explanation_wrong.en: The word is impact. An impact is a hard crash between two things.
explanation_wrong.vi: Từ cần điền là va chạm. Va chạm là lúc hai vật đâm mạnh vào nhau.
> dựa trên đoạn 3 (câu "Each crash, or impact, made heat"). SK-151: chỉ đổi chữ `explanation_correct` (bỏ "turned movement into heat", đoạn không nói); lựa chọn sai `cloud`, `ocean`, `volcano` có trong đoạn năm; `version` giữ. Câu Từ mới (SK-047), DOK 2: dùng từ core `impact` vào tình huống. Câu không chứa gốc từ. VI để ô trống sau chữ "Cú", đọc nghe tự nhiên ("cú va chạm"). Bốn thẻ danh từ số ít, giấy cắt khung thẻ từ vuông 1:1. Hình câu hỏi là hình đoạn bốn (giấy cắt); app ẩn; `alt` dùng chữ "hits", không gọi tên từ cần điền.

#### bank q3_impact
label.en: impact
label.vi: va chạm
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung vuông 1:1, nền vũ trụ: một khối đá chạm vào mép một quả cầu, chỗ chạm loé sáng vàng trắng với các mảnh nhỏ văng ra. Bốn thẻ cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): rock striking planet flash illustration
image.alt.en: A rock striking a planet with a bright flash
image.alt.vi: Khối đá đâm vào quả cầu, loé sáng

#### bank q3_cloud
label.en: cloud
label.vi: đám mây
feedback.en: Steam turned into clouds later. Clouds do not crash and make heat.
feedback.vi: Hơi nước hoá thành mây sau đó. Mây không lao vào đâu để toả nhiệt.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền vuông nhưng là bầu trời xanh nhạt: một đám mây trắng phồng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): white puffy cloud illustration
image.alt.en: A white puffy cloud
image.alt.vi: Một đám mây trắng phồng

#### bank q3_ocean
label.en: ocean
label.vi: đại dương
feedback.en: Young Earth had no ocean yet. Oceans came much later.
feedback.vi: Trái Đất non chưa có đại dương. Đại dương có sau đó rất lâu.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung vuông: mặt biển xanh rộng với vài lớp sóng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): wide blue ocean waves illustration
image.alt.en: A wide blue ocean with waves
image.alt.vi: Một vùng biển xanh rộng có sóng

#### bank q3_volcano
label.en: volcano
label.vi: núi lửa
feedback.en: Volcanoes puff out steam. They do not crash in from space.
feedback.vi: Núi lửa phun hơi nước. Núi lửa không lao tới từ vũ trụ.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung vuông: một ngọn núi lửa nâu sẫm phun cột hơi xám. Không lửa ngọn, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): volcano puffing grey smoke illustration
image.alt.en: A brown volcano puffing grey smoke
image.alt.vi: Ngọn núi lửa nâu phun khói xám

### q4
id: 1fb57612-2f3c-4697-9bad-da0bfd95c02f
format: multi_choice
version: 2
dok: 2
prompt.en: Which of these helped fill Earth's first oceans?
prompt.vi: Những điều nào dưới đây giúp lấp đầy các đại dương đầu tiên của Trái Đất?
instruction.en: Pick the right answer or answers.
instruction.vi: Chọn đáp án đúng, có thể hơn một.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A young Sun inside a flat, spinning disc of dust
image.alt.vi: Mặt Trời non giữa một đĩa bụi dẹt đang quay
hint.en: Think of the pot lid and its drops.
hint.vi: Em nghĩ tới cái nắp nồi và những giọt nước trên đó.
explanation_correct.en: Steam cooled into drops, like on a pot lid, and rain filled the oceans.
explanation_correct.vi: Hơi nước nguội thành giọt, như trên nắp nồi, và mưa lấp đầy các đại dương.
explanation_wrong.en: Two are right. Steam from volcanoes turned into clouds, and rain filled the oceans.
explanation_wrong.vi: Có hai đáp án đúng. Hơi nước từ núi lửa hoá thành mây, và mưa lấp đầy các đại dương.
> dựa trên đoạn 5 (câu "steam from its volcanoes turned into clouds", "rain fell for ages and filled the oceans"); lựa chọn sai là hai ý của đoạn ba, bốn đặt sai chỗ (sắt chìm, Mặt Trăng văng ra). SK-151: đổi hai lựa chọn sai (tuyết tan, nước do cây thải ra: đoạn không nhắc tuyết, cây) và nhãn lựa chọn đúng thứ hai ("fell for ages", khớp chữ đoạn năm); `version` 1 → 2. DOK 2: áp chuỗi "núi lửa phun hơi nước → mưa → biển" (đoạn năm). `multi_choice` hai đáp án đúng (`_topic.md`). Hai đáp án đúng khác hẳn nhau về màu, bố cục (núi lửa sẫm có cột hơi trắng; màn mưa xám trên vùng trũng không có núi). Bốn hình giấy cắt cùng khung dọc 4:5. Hình câu hỏi là hình đoạn một; app ẩn; `alt` không nói hơi nước hay mưa.

#### option q4_steam
correct: true
label.en: Steam from volcanoes
label.vi: Hơi nước từ núi lửa
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung dọc 4:5, nền trời xám: hai ngọn núi lửa đá sẫm phun cột hơi nước trắng cao. Bốn lựa chọn cùng nền trời, cùng tông. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): two volcanoes tall white steam illustration
image.alt.en: Two dark volcanoes puffing tall white steam
image.alt.vi: Hai ngọn núi lửa sẫm phun hơi trắng cao

#### option q4_rain
correct: true
label.en: Rain that fell for ages
label.vi: Mưa rơi suốt rất lâu
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: màn mưa xiên dày từ mây xám rơi xuống một vùng trũng đang đọng nước; không có núi lửa trong khung. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): heavy rain filling low basin illustration
image.alt.en: Thick rain pouring into a low hollow
image.alt.vi: Mưa dày trút xuống một vùng trũng

#### option q4_iron
correct: false
feedback.en: Heavy iron sank because Earth was melted. That did not fill oceans.
feedback.vi: Sắt nặng chìm vì Trái Đất nóng chảy. Điều đó không làm đầy đại dương.
label.en: Heavy iron sinking to the middle
label.vi: Sắt nặng chìm xuống giữa
image.brief: [hình vẽ, MỚI SK-151] Giấy cắt style E, khung dọc 4:5, cùng nền trời xám: một quả cầu bổ đôi cam đỏ nhìn từ xa, vài giọt xám sẫm chìm vào giữa; khác hình `read_p3` (nền trời xám, không có nền vũ trụ, không đá bay tới). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): grey drops sinking into glowing planet centre illustration
image.alt.en: Dark grey drops sinking into a glowing planet
image.alt.vi: Những giọt xám sẫm chìm vào một quả cầu rực sáng

#### option q4_moon
correct: false
feedback.en: The splash of rock made the Moon, not the oceans.
feedback.vi: Đá văng ra làm nên Mặt Trăng, không làm nên đại dương.
label.en: Rock splashing into space to make the Moon
label.vi: Đá văng ra vũ trụ thành Mặt Trăng
image.brief: [hình vẽ, MỚI SK-151] Giấy cắt style E, khung dọc 4:5, cùng nền trời xám: một khối đá tròn nhỏ ở trên cao, bên dưới là một quả cầu đá sẫm, giữa hai bên là vài mảnh đá nhỏ bay lên; khác hình `read_p4` (nền trời xám, không có hành tinh va chạm). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): rock bits flying up to small moon illustration
image.alt.en: Bits of rock flying up towards a small round moon
image.alt.vi: Những mảnh đá bay lên về phía một mặt trăng nhỏ
> [CẦN KIỂM] Mặt Trăng hình thành từ mảnh văng ra (giả thuyết va chạm lớn), không liên quan nước biển. Nguồn như đoạn bốn.

### q5
id: 7969dbfb-db88-4f4a-8be3-57b0e24eeb42
format: single_choice
version: 2
dok: 3
prompt.en: Moon rocks are very like the rocks deep inside Earth. What does this suggest?
prompt.vi: Đá Mặt Trăng rất giống đá nằm sâu trong lòng Trái Đất. Điều này gợi ý gì?
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Dust and rocks clumping into a growing ball
image.alt.vi: Bụi và đá kết lại thành một khối tròn đang lớn dần
hint.en: If two things are made of the same stuff, where might they come from?
hint.vi: Nếu hai vật làm từ cùng một thứ, chúng có thể đến từ đâu?
explanation_correct.en: Yes. The matching rock suggests the Moon formed from bits of young Earth.
explanation_correct.vi: Đúng rồi. Đá giống nhau gợi ý rằng Mặt Trăng hình thành từ mảnh của Trái Đất non.
explanation_wrong.en: The answer is that the Moon formed from bits of Earth. Its rock matches Earth's.
explanation_wrong.vi: Đáp án là Mặt Trăng hình thành từ mảnh của Trái Đất. Đá của nó giống đá Trái Đất.
> dựa trên đoạn 4 (câu "Moon rocks are very like the rocks deep inside Earth", câu "rock splashed into space and clumped into the Moon"); đoạn một có "young Sun". SK-151: đổi nhãn và phản hồi `q5_star` thành "tách ra từ Mặt Trời non" (đoạn không nói "star" hay "glowing gas"); hình `q5_star` (quả cầu vàng trắng nhỏ) giữ, `alt` vẫn đúng ("ball glowing like a star": designer đổi `alt` thành "glowing like the Sun" nếu muốn); `version` 1 → 2. DOK 3 "chọn kết luận có bằng chứng": từ một bằng chứng (đá giống nhau, đoạn bốn câu bốn) chọn kết luận hợp nhất, loại ba kết luận không theo bằng chứng. Bốn lựa chọn giấy cắt cùng khung dọc 4:5, nền vũ trụ. Hình câu hỏi là hình đoạn hai (giấy cắt), không gợi Mặt Trăng; app ẩn.

#### option q5_from_earth
correct: true
label.en: The Moon formed from bits of young Earth
label.vi: Mặt Trăng sinh ra từ mảnh Trái Đất non
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung dọc 4:5, nền vũ trụ: Trái Đất non màu cam ở dưới, một dải mảnh đá mảnh nối từ nó lên một Mặt Trăng tròn nhỏ ở trên. Bốn lựa chọn cùng nền, cùng cỡ Mặt Trăng. Không mũi tên (dải mảnh thay mũi tên), không chữ. Từ khoá tìm ảnh (EN): moon forming from earth debris band illustration
image.alt.en: A trail of rock bits linking Earth and the Moon
image.alt.vi: Một dải mảnh đá nối Trái Đất với Mặt Trăng

#### option q5_older
correct: false
feedback.en: Matching rock tells where the Moon came from, not which is older.
feedback.vi: Đá giống nhau cho biết Mặt Trăng từ đâu ra, không cho biết cái nào già hơn.
label.en: The Moon is much older than Earth
label.vi: Mặt Trăng già hơn Trái Đất rất nhiều
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: một Mặt Trăng xám nhiều hố đứng một mình giữa đĩa bụi, chưa có Trái Đất. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): cratered moon alone in dust disc illustration
image.alt.en: A cratered Moon alone in a dusty disc
image.alt.vi: Mặt Trăng nhiều hố một mình giữa đĩa bụi

#### option q5_star
correct: false
feedback.en: Moon rocks are like Earth's rocks. Rock from Earth became the Moon.
feedback.vi: Đá Mặt Trăng giống đá Trái Đất. Đá văng ra từ Trái Đất thành Mặt Trăng.
label.en: The Moon broke off from the young Sun
label.vi: Mặt Trăng tách ra từ Mặt Trời non
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: một quả cầu vàng trắng toả sáng như ngôi sao, cùng cỡ với Mặt Trăng ở các lựa chọn khác. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): small glowing star ball illustration
image.alt.en: A small ball glowing like a star
image.alt.vi: Một quả cầu nhỏ toả sáng như ngôi sao

#### option q5_drifted
correct: false
feedback.en: A Moon from far away would likely be made of different rock.
feedback.vi: Mặt Trăng từ nơi xa tới thì thường làm bằng loại đá khác.
label.en: The Moon formed far away, then drifted in
label.vi: Mặt Trăng hình thành ở xa rồi trôi tới
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: Trái Đất ở góc dưới, Mặt Trăng ở góc trên xa, sau Mặt Trăng là một dải sáng mờ dài cho thấy nó đi từ rất xa tới. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): moon travelling from far away faint trail illustration
image.alt.en: A Moon with a long faint trail from far away
image.alt.vi: Mặt Trăng có vệt mờ dài từ nơi xa

### q6
id: 0c3728d6-64df-4728-8572-9a3334c68bbd
format: true_false
version: 1
dok: 3
misconception: earth_born_ready
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: When Earth formed, it already had oceans and living things.
statement.vi: Khi Trái Đất vừa hình thành, nó đã có đại dương và sinh vật.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Sóng biển vỗ vào một bờ đá đen ngoài trời, nhìn ngang mặt biển, trời có mây (Commons CC0, CC BY, hoặc NOAA, NPS phạm vi công cộng). Không người, không thuyền, không nhà, không chữ. Từ khoá tìm ảnh (EN): ocean waves dark rocky shore
image.alt.en: Waves breaking on a dark rocky shore
image.alt.vi: Sóng vỗ vào bờ đá sẫm màu
hint.en: Think about how hot young Earth was, and when it cooled.
hint.vi: Em nghĩ xem Trái Đất non nóng tới đâu, và khi nào nó nguội.
explanation_correct.en: Young Earth was melted. Oceans came only after it cooled, and life came later still.
explanation_correct.vi: Trái Đất non nóng chảy. Đại dương chỉ có sau khi Trái Đất nguội, còn sự sống có muộn hơn nữa.
explanation_wrong.en: It is false. Young Earth was melted, so oceans and life came later.
explanation_wrong.vi: Câu này sai. Trái Đất non đang nóng chảy, nên đại dương và sự sống có sau.
feedback_true.en: Rocks kept crashing in and melting the surface. Could water or life last there?
feedback_true.vi: Đá cứ lao vào làm mặt ngoài nóng chảy. Nước hay sinh vật có tồn tại được không?
> dựa trên đoạn 3 ("Young Earth was melted") và đoạn 5 ("As Earth cooled…", "Life came much later"). SK-151: bỏ "hot and" ở `explanation_correct` cho khớp chữ đoạn; `version` giữ.
> DOK 3: bắt lỗi lời Na (ý sai `earth_born_ready`). Câu `statement` mười từ. `explanation_correct` đứng một mình (thẻ ôn): hai câu năm và mười hai từ. Ảnh biển ngày nay tả vật được nói tới, không lộ đáp án; là ảnh chụp duy nhất của Quiz, không phải lựa chọn.

## Câu hỏi mở

> Câu "vì sao" (DOK 3), nối ý chính hai (nóng chảy, va chạm) với ý chính ba (biển có sau khi nguội) và bắc cầu sang bài 2 (sự sống đầu tiên). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: b57972d5-6b24-409d-9db5-8003fad13925
type: open_response
version: 1
dok: 3
prompt.en: Why could nothing live on Earth when it first formed?
prompt.vi: Vì sao khi Trái Đất mới hình thành, chưa sinh vật nào sống được?
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 5:2, nền vũ trụ: Trái Đất non rực cam đỏ ở giữa, mặt ngoài có vệt dung nham, ba khối đá nhỏ đang bay tới từ hai bên. Không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): molten young earth rocks incoming wide illustration
image.alt.en: A glowing young Earth with rocks flying towards it
image.alt.vi: Trái Đất non rực sáng, đá đang bay tới
hints.1.en: Think about how hot young Earth was.
hints.1.vi: Em nghĩ xem Trái Đất non nóng tới mức nào.
hints.2.en: Was there any ocean yet?
hints.2.vi: Khi đó đã có đại dương chưa?
sample.en: Young Earth was melted and very hot. Rocks from space kept crashing in. There were no oceans yet, and life came much later.
sample.vi: Trái Đất non nóng chảy và rất nóng. Đá từ vũ trụ cứ lao vào. Khi đó chưa có đại dương, và sự sống đến muộn hơn nhiều.
> Câu hỏi mười từ; câu mẫu hai mươi bốn từ (giới hạn bốn mươi). Ý chấm bốn, bốn, năm từ. dựa trên đoạn 3, 5 (melted, crashing, oceans later). SK-151: giữ nguyên.

#### point open_melted
text.en: Earth was melted and hot
text.vi: Trái Đất nóng chảy và rất nóng

#### point open_crashes
text.en: Rocks kept crashing in
text.vi: Đá cứ lao vào

#### point open_no_water
text.en: No oceans of water yet
text.vi: Chưa có biển nước

## Từ vựng

> Bốn từ core (billion, clump, impact, iron), cả bốn in đậm một lần ở phần Đọc. Không lặp từ core đã học (`nebula`, `gravity`, `molten`, `core`, `crust`, `planet`, `water_vapour`, `million`).

### billion
id: f6c55a43-5d2e-4d9a-ad2a-0158c6780310
tier: core
term.en: billion
term.vi: tỉ
example.en: A big beach holds billions of grains of sand.
example.vi: Một bãi biển lớn có hàng tỉ hạt cát.
image.brief: [ảnh] Cận cảnh mặt cát vàng trên bãi biển, thấy rõ vô số hạt cát nhỏ, ánh nắng nghiêng (Commons CC0, CC BY); khung thẻ từ 4:3. Không người, không dấu chân rõ, không rác, không chữ. Từ khoá tìm ảnh (EN): sand grains close up beach
image.alt.en: Countless tiny grains of sand on a beach
image.alt.vi: Vô số hạt cát nhỏ trên bãi biển
> Ví dụ dùng hạt cát để bé hình dung số rất lớn; không nói số chính xác.

### clump
id: b5d4545c-b499-4c91-9096-001f41c0e0a6
tier: core
term.en: clump
term.vi: kết khối
example.en: In space, dust and rocks clumped together to make Earth.
example.vi: Trong vũ trụ, bụi và đá kết lại với nhau thành Trái Đất.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Dust and rocks clumping into a growing ball
image.alt.vi: Bụi và đá kết lại thành một khối tròn đang lớn dần

### impact
id: daee5b4f-a913-4846-b200-1c6932be68db
tier: core
term.en: impact
term.vi: cú va chạm
example.en: The impact of a space rock leaves a big hole.
example.vi: Cú va chạm của một khối đá vũ trụ để lại một cái hố lớn.
image.brief: Dùng lại hình `q3_impact`.
image.alt.en: A rock striking a planet with a bright flash
image.alt.vi: Khối đá đâm vào quả cầu, loé sáng

### iron
id: 09e96301-3fee-4356-955b-d57b1cdad43d
tier: core
term.en: iron
term.vi: sắt
example.en: Some rocks from space are made mostly of iron.
example.vi: Có những khối đá từ vũ trụ phần lớn làm bằng sắt.
image.brief: [ảnh] Một thiên thạch sắt nâu sẫm, mặt lồi lõm có vết lõm như dấu ngón tay, đặt ngoài trời trên đất hay đá (Commons CC0, CC BY, hoặc NASA phạm vi công cộng); khung thẻ từ 4:3. Không nhãn bảo tàng, không tay, không chữ. Từ khoá tìm ảnh (EN): iron meteorite on ground
image.alt.en: A dark brown iron meteorite on the ground
image.alt.vi: Một thiên thạch sắt nâu sẫm trên mặt đất
> [CẦN KIỂM] Thiên thạch sắt phần lớn là sắt và ni-ken. Nguồn (chưa mở): Natural History Museum (London), "Types of meteorites". `meteorite` là từ core Discoverer *Hệ Mặt Trời* bài 7: alt dùng, không in đậm (không có trong đoạn đọc).

## Thưởng

### zircon
id: cb38954c-a64d-4082-83e4-990a17387e36
set: earth_history
rarity: common
name.en: Zircon crystal
name.vi: Tinh thể zircon
tag.en: The oldest known bits of Earth
tag.vi: Những mẩu Trái Đất cổ nhất từng tìm thấy
fact.en: Tiny zircon crystals in Australia are almost as old as Earth.
fact.vi: Những tinh thể zircon tí hon ở Úc gần bằng tuổi Trái Đất.
image.brief: [ảnh] Một tinh thể zircon hình lăng trụ, đục, màu nâu xám, chụp cận (Commons CC0, CC BY, **không** CC BY-SA); cắt vuông. Zircon thật trên Commons có giấy phép hợp lệ đều đục nâu xám, không trong suốt (designer 1, 05/12). Không thước đo, không nhãn, không chữ, không tay. Từ khoá tìm ảnh (EN): zircon crystal close up
image.alt.en: A small greyish-brown zircon crystal
image.alt.vi: Một tinh thể zircon nhỏ màu nâu xám
> [CẦN KIỂM] Tinh thể zircon ở Jack Hills (Tây Úc) có tuổi khoảng bốn phẩy bốn tỉ năm, là vật liệu cổ nhất của Trái Đất từng định tuổi được; ảnh thẻ không cần là zircon Jack Hills. Nguồn (chưa mở): University of Wisconsin–Madison, "Oldest bit of crust firmly dated" (2014); NASA Earth Observatory, "Jack Hills". `fact` nối ý "đá cổ kể chuyện Trái Đất non" (đoạn năm), không trùng câu đọc nào. Vòng 3: `fact` bỏ số, còn mười một từ, mốc "gần bằng tuổi Trái Đất" (bốn phẩy bốn so với bốn phẩy năm tư tỉ năm là đúng "gần"). Giọng đọc VI: nghe thử "zircon" (đề xuất phiên âm "zi-côn" nếu TTS đọc sai).

## Ghi chú cho hoạ sĩ

- **Ảnh thật (bốn):** w1 tinh vân (NASA hoặc ESA/Hubble CC BY 4.0, khác ảnh tinh vân của *Các vì sao và vũ trụ* nếu được); q6 sóng vỗ bờ đá sẫm; từ `billion` cận cảnh hạt cát; từ `iron` thiên thạch sắt ngoài trời; thẻ thưởng tinh thể zircon lăng trụ đục nâu xám. Không người, không tay, không chữ, không nhãn bảo tàng.
- **Giấy cắt style E (SK-108), ba mươi ba hình mới:** năm đoạn đọc; ba `think` (quả cầu nóng, lạnh, như cũ, cùng khung tròn); bốn lựa chọn w2 (cùng hình Trái Đất bổ đôi, sáng một phần); năm thẻ Chơi; bốn lựa chọn q2; bốn thẻ q3; bốn lựa chọn q4; bốn lựa chọn q5; câu hỏi mở 5:2. Không mũi tên, không chữ, không số; Trái Đất không có châu lục thật (Trái Đất non không có châu lục; mặt ngoài là dung nham, đá sẫm hay biển).
- **Bộ mảnh dùng chung cho chủ đề (đề xuất tên):** `spaceBg` (nền vũ trụ xanh đen), `dustDisc` (đĩa bụi quanh Mặt Trời non), `youngEarth(state)` (quả cầu: `molten` rực cam, `icy`, `grey`, `cutaway` bổ đôi có giọt sắt), `cutEarth(highlight)` (Trái Đất bổ đôi bốn lớp, sáng một lớp), `earlyLand` (đất đá sẫm, núi lửa phun hơi, mưa xiên), `impactFlash`, `moonForming`.
- **Chuỗi cùng bộ mảnh (luật khung 8):** năm thẻ Chơi cùng tông, cùng cỡ quả cầu; bốn lựa chọn w2 cùng một hình bổ đôi; ba `think` cùng khung tròn, cùng vị trí khối đá.
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu q1 (hiện), hình câu q4 (ẩn) | 3 |
| `read_p2` | đoạn hai, hình câu q5 (ẩn), từ `clump` | 3 |
| `read_p3` | đoạn ba, hình câu w2 (ẩn), hình câu q2 (ẩn) | 3 |
| `read_p4` | đoạn bốn, hình câu q3 (ẩn) | 2 |
| `q3_impact` | thẻ q3, từ `impact` | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: w1 tinh vân, bốn lựa chọn w2, `read_p1` (q1), bốn lựa chọn q2, bốn thẻ q3, bốn lựa chọn q4, bốn lựa chọn q5, ảnh biển q6. Không ảnh nào hiện hai lần; không ảnh nào vừa là lựa chọn vừa là thẻ.
- **Kiểu hình mỗi câu** (kể cả hình câu hỏi ẩn): w1 ảnh; w2, q1, q2, q3, q4, q5 giấy cắt (hình câu hỏi `read_p3`, `read_p1`, `read_p4`, `read_p2` giấy cắt); q6 ảnh.
- **Khó tìm:** thiên thạch sắt ngoài trời không nhãn bảo tàng (nếu chỉ có ảnh trên nền trơn thì dùng, vì từ vựng đứng riêng, không trong câu hỏi); tinh thể zircon không CC BY-SA.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` (w1, ôn `cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di`), `single_choice` (w2, ôn `trai-dat-chuyen-dong/cac-lop-cua-trai-dat`; cả hai bài đã có `id`). Đọc: `read_passage` (năm đoạn, `stop.after: 2`, ba `think`, không `fact`, bốn từ in đậm), `word_list` (bốn từ core). Chơi: `arrange_board` `row` (năm ô, `fixed: arrange_s1`, bốn thẻ bé đặt, không nền). Không thí nghiệm. Quiz: `true_false` ×2 (q6 lời Na), `single_choice` ×2, `fill_blank_bank` (bốn thẻ), `multi_choice` (bốn lựa chọn, hai đúng). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `zircon` (common, bộ mới `earth_history`).
- **Tham chiếu:** `misconception: earth_born_ready` (q6) → `_topic.md`. Không mượn hình bài khác. Chạy `ids` theo thứ tự `_topic.md` → bài 1 → 2 → 3 → 4 (bài 2 w1 ôn bài 1 và mượn `read_p5`; bài 4 w2 ôn bài 3).
- **Bold khác dạng từ:** `**clumped**{clump}` (đuôi -ed, ghi key cho chắc). `**billion**`, `**iron**`, `**impact**` đúng dạng.
- **Số từ (đếm tay SK-151, máy đếm lại):** năm đoạn 38 · 40 · 31 · 40 · 42 = 191; câu Dừng lại nghĩ mười hai; câu hỏi mở mười; câu mẫu hai mươi bốn; ý chính mười, mười một, mười hai từ. Câu EN dài nhất mười hai từ. Mục tiêu mười từ. VI đoạn năm 235 ký tự (đếm tay, sát), đoạn hai và bốn 230 · 233: nhờ máy đếm.
- **SK-151 đổi so với HEAD:** q2 `version` 2 (đổi lựa chọn `q2_moon` → `q2_crash`, hình mới); q4 `version` 2 (`q4_snow` → `q4_iron`, `q4_plants` → `q4_moon`, nhãn `q4_rain` đổi; hai hình mới); q5 `version` 2 (đổi nhãn `q5_star`, hình giữ). Ảnh thật, ảnh các đoạn, Chơi giữ. Bỏ chữ `crust`, `disc`, `molten` khỏi chữ đoạn đọc (từ `crust` vẫn ở lựa chọn w2 vì đã học ở *Trái Đất chuyển động* bài 1).
- **Nhãn Chơi (SK-116 tạm):** EN dài nhất mười tám ("Steaming volcanoes"), VI dài nhất mười bảy ("Quả cầu nóng chảy", "Mưa tạo đại dương"), từ EN dài nhất chín ("volcanoes"). Lời Chơi dài nhất: EN sáu mươi tám ký tự, VI tám mươi hai ký tự.
- **Giọng đọc:** VI không chữ số; nghe thử "bốn tỉ rưỡi năm", "tinh vân", "zircon", "Sao Hoả", "lớp phủ". EN nghe thử "nebula", "zircon", "four point four billion".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** billion, clump, impact, iron, nebula, disc, leftover, boulder, crust, meteorite, zircon, crater.
