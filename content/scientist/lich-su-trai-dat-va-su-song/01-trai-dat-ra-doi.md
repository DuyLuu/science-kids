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
1.en: Earth formed from dust and rocks that clumped together around the young Sun.
1.vi: Trái Đất hình thành từ bụi và đá kết lại với nhau quanh Mặt Trời non.
2.en: Young Earth was hot and melted, so heavy iron sank to its centre.
2.vi: Trái Đất non rất nóng và nóng chảy, nên sắt nặng chìm xuống giữa.
3.en: As Earth cooled, rain fell for a very long time and filled the oceans.
3.vi: Khi Trái Đất nguội dần, mưa rơi rất lâu và lấp đầy các đại dương.
> Từ cụ thể tới trừu tượng: kết khối → nóng chảy, xếp lớp theo độ nặng → nguội, có biển. Câu EN mười ba, mười ba, mười bốn từ.
> Ghép ý chính với đoạn đọc (đếm tay; máy chạy `--key-points` lại): ý một ↔ đoạn hai (trùng nguyên câu đầu); ý hai ↔ đoạn ba (trùng nguyên câu đầu); ý ba ↔ đoạn năm (trùng nguyên câu đầu). Đoạn một, bốn không ghép ý chính. Câu đầu đoạn một chỉ chung "earth" với ý một.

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

> Năm đoạn, một trăm chín mươi sáu từ EN (đếm tay 05/12: ba mươi chín, ba mươi chín, bốn mươi, ba mươi sáu, bốn mươi hai), mỗi câu tối đa mười bốn từ. Ký tự EN (bỏ `**`, `{key}`, đếm tay): khoảng 195 · 235 · 225 · 200 · 235. VI khoảng 190 · 255 · 205 · 215 · 235. Dưới mức 290 / 270 (đoạn hai VI sát nhất, máy đếm lại).
> Mạch: Mặt Trời non trong tinh vân, đĩa bụi quanh nó (nhắc lại) → bụi đá kết khối thành Trái Đất → va chạm làm nóng chảy, sắt chìm xuống giữa → cú va chạm lớn sinh ra Mặt Trăng → nguội, núi lửa phun hơi nước, mưa lấp đầy đại dương.
> Dừng lại nghĩ sau đoạn hai: đá cứ lao vào thì Trái Đất nóng lên hay lạnh đi; đoạn ba trả lời. Không chấm (D6).
> Từ in đậm: billion (đoạn một), clumped (đoạn hai), iron, impact (đoạn ba). Không in đậm `nebula`, `gravity`, `core` (từ core của chủ đề trước).
> Hình: năm hình giấy cắt style E (sơ đồ không chụp được: Trái Đất bốn tỉ rưỡi năm trước không có ảnh). Không châu lục thật, không bản đồ.

### read
id: 8525e629-2f5c-4763-afbf-f728185a4070
type: read_passage
version: 1
stop.after: 2
stop.question.en: Rocks kept crashing into young Earth. Did Earth get hotter or colder?
stop.question.vi: Đá cứ lao vào Trái Đất non. Trái Đất nóng lên hay lạnh đi?

#### paragraph read_p1
text.en: Earth is about four and a half **billion** years old. Before that, there was no Earth at all. The young Sun had just formed in a nebula. Around it spun a flat disc of leftover gas, dust and ice.
text.vi: Trái Đất khoảng bốn tỉ rưỡi năm tuổi. Trước đó, hoàn toàn chưa có Trái Đất. Mặt Trời non vừa hình thành trong một tinh vân. Quanh nó là một cái đĩa dẹt gồm khí, bụi và băng còn thừa, đang quay tròn.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 3:2, nền vũ trụ xanh đen: Mặt Trời non tròn vàng cam ở giữa, quanh nó một đĩa dẹt nghiêng gồm nhiều dải bụi nâu, hạt đá nhỏ và chấm băng trắng; vài ngôi sao xa. Chưa có hành tinh tròn nào. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): young sun dust disc illustration
image.alt.en: A young Sun inside a flat, spinning disc of dust
image.alt.vi: Mặt Trời non giữa một đĩa bụi dẹt đang quay
> Ba mươi chín từ; câu dài nhất mười một từ.
> [CẦN KIỂM] Trái Đất khoảng bốn phẩy năm tư tỉ năm tuổi (đo bằng tuổi thiên thạch và đá cổ); Mặt Trời và các hành tinh hình thành từ một đĩa khí bụi quanh Mặt Trời non. Nguồn (chưa mở): NASA Science, "Earth: Facts"; USGS, "Age of the Earth". Chữ cho trẻ "khoảng bốn tỉ rưỡi năm" khớp *Các vì sao và vũ trụ* bài 1 (Mặt Trời sáng khoảng bốn tỉ rưỡi năm).

#### paragraph read_p2
text.en: Earth formed from dust and rocks that **clumped**{clump} together around the young Sun. Tiny grains stuck together into pebbles, then boulders. Bigger clumps pulled in more with their gravity. Over millions of years, one clump grew into our planet.
text.vi: Trái Đất hình thành từ bụi và đá kết lại với nhau quanh Mặt Trời non. Những hạt bụi tí hon dính lại thành sỏi, rồi thành tảng đá lớn. Khối lớn hơn hút thêm đá bụi bằng trọng lực. Qua hàng triệu năm, một khối lớn dần thành hành tinh của chúng ta.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 3:2, cùng nền vũ trụ với `read_p1`: trong dải đĩa bụi, từ trái sang phải có hạt bụi, sỏi nhỏ, tảng đá, rồi một khối đá tròn méo lớn đang hút các mảnh nhỏ bay quanh. Không mũi tên (thể hiện bằng các khối to dần), không chữ, không số. Từ khoá tìm ảnh (EN): dust rocks clumping into planet illustration
image.alt.en: Dust and rocks clumping into a growing ball
image.alt.vi: Bụi và đá kết lại thành một khối tròn đang lớn dần
> Ba mươi chín từ; câu dài nhất mười ba từ (câu một). `**clumped**{clump}`: máy nhận đuôi -ed, ghi key cho chắc.
> [CẦN KIỂM] Bụi trong đĩa dính thành hạt lớn dần, thành các khối cỡ vài ki-lô-mét (vi hành tinh), rồi va vào nhau và dùng trọng lực hút thêm, lớn thành hành tinh trong vài chục triệu năm. Nguồn (chưa mở): NASA Science, "How did the solar system form?"; Encyclopaedia Britannica, "Solar system: Origin".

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
text.en: Young Earth was hot and melted, so heavy **iron** sank to its centre. Rocks from space kept crashing into it, and each **impact** gave out heat. Lighter rock floated up towards the surface. The iron centre became Earth's core.
text.vi: Trái Đất non rất nóng và nóng chảy, nên sắt nặng chìm xuống giữa. Đá từ vũ trụ cứ lao vào, mỗi cú va chạm lại toả ra nhiệt. Đá nhẹ hơn nổi lên phía mặt ngoài. Phần sắt ở giữa trở thành lõi Trái Đất.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 3:2, nền vũ trụ: Trái Đất non bổ đôi, mặt cắt rực cam đỏ, những giọt màu xám sẫm (sắt) ở nhiều tầng, giọt càng gần giữa càng tụ lại thành khối sẫm; hai khối đá nhỏ đang bay tới mặt ngoài. Không châu lục, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): molten young earth iron sinking cutaway illustration
image.alt.en: A glowing young Earth with heavy drops sinking inward
image.alt.vi: Trái Đất non rực sáng, những giọt nặng chìm vào trong
> Bốn mươi từ; câu dài nhất mười bốn từ (câu hai). `core` là từ core của *Trái Đất chuyển động* bài 1 và Discoverer *Bề mặt Trái Đất* bài 3: không in đậm.
> [CẦN KIỂM] Năng lượng va chạm và nhiệt phân rã phóng xạ làm Trái Đất non nóng chảy phần lớn; sắt và ni-ken nặng chìm xuống thành lõi, đá nhẹ hơn nổi lên thành lớp phủ và vỏ (phân dị). Nguồn (chưa mở): Encyclopaedia Britannica, "Earth: Origin and evolution"; NASA Science, "Earth: In depth". Chữ cho trẻ chỉ nói va chạm toả nhiệt, không nói phóng xạ.

#### paragraph read_p4
text.en: One huge impact changed Earth forever. A young planet about the size of Mars hit Earth. Rock blasted into space and gathered into the Moon. Moon rocks are very like the rocks deep inside Earth.
text.vi: Một cú va chạm rất lớn đã thay đổi Trái Đất mãi mãi. Một hành tinh non cỡ Sao Hoả đâm vào Trái Đất. Đá văng ra vũ trụ rồi gom lại thành Mặt Trăng. Đá Mặt Trăng rất giống đá nằm sâu trong lòng Trái Đất.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 3:2, nền vũ trụ: Trái Đất non rực cam ở bên trái, một hành tinh nhỏ hơn đang chạm vào mép của nó, một vòng mảnh đá sáng toả ra quanh Trái Đất, ở phía xa của vòng có một khối tròn nhỏ đang gom lại (Mặt Trăng non). Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): giant impact moon forming ring of debris illustration
image.alt.en: A big rock hits Earth and a rock ring forms
image.alt.vi: Một khối đá lớn đâm vào Trái Đất, tạo vòng mảnh đá
> Ba mươi sáu từ; câu dài nhất mười một từ. Câu bốn là bằng chứng cho câu q5 (DOK 3), không nói kết luận thay bé.
> [CẦN KIỂM] Giả thuyết va chạm lớn: một thiên thể cỡ Sao Hoả (thường gọi Theia) va vào Trái Đất non khoảng bốn phẩy năm tỉ năm trước; mảnh văng ra gom lại thành Mặt Trăng; đá Mặt Trăng mang về có thành phần (đồng vị ô-xi) rất giống lớp phủ Trái Đất. Đây là giả thuyết được nhiều nhà khoa học chấp nhận nhất, chưa phải điều chắc chắn. Nguồn (chưa mở): NASA Science, "Moon: Formation"; Natural History Museum (London), "How did the Moon form?". Nếu người duyệt muốn nói rõ hơn mức chắc chắn thì đổi câu hai thành "Scientists think a young planet…" (mười hai từ).

#### paragraph read_p5
text.en: As Earth cooled, rain fell for a very long time and filled the oceans. First, a thin rocky crust hardened on top. Volcanoes puffed out steam and other gases. The steam cooled into clouds, and rain poured down again and again.
text.vi: Khi Trái Đất nguội dần, mưa rơi rất lâu và lấp đầy các đại dương. Trước hết, một lớp vỏ đá mỏng cứng lại ở bên ngoài. Núi lửa phun ra hơi nước và các khí khác. Hơi nước nguội thành mây, và mưa trút xuống hết lần này tới lần khác.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 3:2: mặt đất đá sẫm dưới bầu trời xám nặng mây, hai ngọn núi lửa phun cột hơi nước trắng, mưa xiên dày rơi xuống những vùng trũng đang đọng nước xanh xám. Không cây, không con vật, không người, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): early earth volcanoes steam rain filling basins illustration
image.alt.en: Volcanoes puffing steam as heavy rain fills low land
image.alt.vi: Núi lửa phun hơi nước, mưa lớn lấp đầy vùng trũng
> Bốn mươi hai từ; câu dài nhất mười bốn từ (câu một). `crust`, `water vapour`, `condense` là từ core của chủ đề Discoverer: không in đậm, dùng "steam".
> [CẦN KIỂM] Vỏ Trái Đất đầu tiên cứng lại khi bề mặt nguội; khí từ núi lửa (có hơi nước) tạo bầu khí quyển sớm; hơi nước ngưng tụ, mưa tạo đại dương; đã có nước lỏng từ khoảng bốn phẩy bốn tỉ năm trước (bằng chứng tinh thể zircon). Một phần nước có thể đến từ thiên thạch, sao chổi chứa băng. Nguồn (chưa mở): USGS, "How did the oceans form?" hoặc NOAA Ocean Service, "How did the ocean form?"; NASA, "Where did Earth's water come from?". Chữ cho trẻ không nói số năm của đại dương, không nói sao chổi (giữ một ý).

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
messages.start.en: The cloud of gas and dust is set. What happened next?
messages.start.vi: Đám mây khí và bụi đã đặt sẵn. Tiếp theo là gì?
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
label.en: Gas and dust
label.vi: Khí và bụi
image.brief: [hình vẽ] Giấy cắt style E (SK-108), vuông 1:1, nền vũ trụ xanh đen: một đám mây khí bụi mềm màu tím nâu, giữa có đốm sáng vàng nhỏ (Mặt Trời sắp ra đời). Năm thẻ cùng bộ mảnh, cùng tông. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): cloud of gas and dust space illustration
image.alt.en: A soft cloud of gas and dust
image.alt.vi: Một đám mây khí và bụi mềm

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
feedback.en: Volcanoes need a hard crust first. Was the crust there from the start?
feedback.vi: Núi lửa cần có lớp vỏ cứng trước. Lớp vỏ có ngay từ đầu không?

#### card arrange_rain
label.en: Rain fills oceans
label.vi: Mưa tạo đại dương
image.brief: [hình vẽ] Giấy cắt style E (SK-108), vuông 1:1, nền trời xám: mưa xiên dày rơi xuống một vùng biển rộng xanh xám, xa xa một ngọn núi lửa nhỏ. Không cây, không con vật, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): heavy rain over early ocean illustration
image.alt.en: Heavy rain falling on a wide grey sea
image.alt.vi: Mưa lớn rơi xuống một vùng biển xám rộng
feedback.en: Rain comes from steam that cooled. Where did the steam come from?
feedback.vi: Mưa đến từ hơi nước nguội đi. Hơi nước từ đâu ra?
> `feedback` hỏi về chính thẻ, không nói ô số mấy; mỗi câu tối đa mười ba từ. Chữ EN dài nhất sáu mươi tám ký tự (`arrange_melted`), VI dài nhất tám mươi hai ký tự (`arrange_melted`).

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
explanation_correct.en: Yes. Earth formed about four and a half billion years ago, with the Sun.
explanation_correct.vi: Đúng rồi. Trái Đất hình thành khoảng bốn tỉ rưỡi năm trước, cùng thời với Mặt Trời.
explanation_wrong.en: It is true. Earth is about four and a half billion years old.
explanation_wrong.vi: Câu này đúng. Trái Đất khoảng bốn tỉ rưỡi năm tuổi.
feedback_false.en: Earth formed around the same time as the Sun, billions of years ago.
feedback_false.vi: Trái Đất hình thành cùng khoảng thời gian với Mặt Trời, hàng tỉ năm trước.
> Hình đoạn một (giấy cắt đĩa bụi): tả lúc được nói tới, không lộ đáp án.

### q2
id: c5e53749-a839-4e8b-b1ed-b8fb590af73e
format: single_choice
version: 1
dok: 2
prompt.en: Why did heavy iron sink to the middle of young Earth?
prompt.vi: Vì sao sắt nặng chìm xuống giữa Trái Đất non?
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A glowing young Earth with heavy drops sinking inward
image.alt.vi: Trái Đất non rực sáng, những giọt nặng chìm vào trong
hint.en: Think about what lets a heavy stone sink through honey but not through ice.
hint.vi: Em nghĩ xem vì sao hòn đá nặng chìm được trong mật ong, mà không chìm qua cục đá lạnh.
explanation_correct.en: Yes. In melted rock, heavy iron could flow down, and lighter rock floated up.
explanation_correct.vi: Đúng rồi. Trong đá nóng chảy, sắt nặng chảy xuống được, còn đá nhẹ nổi lên.
explanation_wrong.en: The answer is melted rock. Iron sank because young Earth was melted.
explanation_wrong.vi: Đáp án là đá nóng chảy. Sắt chìm xuống vì Trái Đất non đang nóng chảy.
> DOK 2: áp ý "nóng chảy nên vật nặng chìm" (đoạn ba) để chọn nguyên nhân. Bốn lựa chọn giấy cắt cùng khung dọc 4:5, nền vũ trụ xanh đen. Hình câu hỏi là hình đoạn ba (giấy cắt); app ẩn. Gợi ý so sánh mật ong và nước đá: chỉ cách nghĩ (chất lỏng và chất rắn), không gọi tên lựa chọn.

#### option q2_melted
correct: true
label.en: The rock was melted, so heavy iron could sink
label.vi: Đá đang nóng chảy, nên sắt nặng chìm được
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung dọc 4:5, nền vũ trụ: một quả cầu bổ đôi rực cam, những giọt xám sẫm ở nhiều tầng, càng vào giữa càng dày. Bốn lựa chọn cùng nền, cùng cỡ quả cầu. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): molten planet heavy drops sinking illustration
image.alt.en: A glowing planet with dark drops near its middle
image.alt.vi: Quả cầu rực sáng, giọt sẫm tụ gần giữa

#### option q2_rain
correct: false
feedback.en: There was no rain or ocean yet. Earth was still far too hot.
feedback.vi: Khi đó chưa có mưa hay biển. Trái Đất còn quá nóng.
label.en: Rain washed the iron down into the ground
label.vi: Mưa cuốn sắt xuống sâu trong đất
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: quả cầu đá xám có mây mưa xám bao quanh, những vệt mưa xiên. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): rocky planet with rain clouds illustration
image.alt.en: A grey planet wrapped in rain clouds
image.alt.vi: Quả cầu đá xám được mây mưa bao quanh

#### option q2_moon
correct: false
feedback.en: The Moon pulls on the seas a little. It cannot push iron inside Earth.
feedback.vi: Mặt Trăng chỉ kéo nước biển một chút. Nó không đẩy được sắt vào trong Trái Đất.
label.en: The Moon pushed the iron inwards
label.vi: Mặt Trăng đẩy sắt vào trong
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: quả cầu đá xám và một Mặt Trăng trắng nhỏ ở rất gần, cạnh nhau. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): planet with moon very close illustration
image.alt.en: A grey planet with a small Moon close by
image.alt.vi: Quả cầu đá xám, một Mặt Trăng nhỏ ở sát bên

#### option q2_frozen
correct: false
feedback.en: Heavy things cannot sink through solid ice or solid rock.
feedback.vi: Vật nặng không thể chìm xuyên qua băng rắn hay đá rắn.
label.en: Earth froze, and iron dropped through the ice
label.vi: Trái Đất đóng băng, sắt rơi xuyên qua băng
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: quả cầu phủ băng trắng xanh, có vài vết nứt băng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): frozen icy planet cracks illustration
image.alt.en: A planet covered in cracked white ice
image.alt.vi: Quả cầu phủ băng trắng có vết nứt
> [CẦN KIỂM] Mặt Trăng gây thuỷ triều bằng lực hấp dẫn, không làm sắt trong Trái Đất chìm; sắt chìm nhờ Trái Đất non nóng chảy (đoạn ba). Nguồn như đoạn ba.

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
hint.en: Look for the word for the moment two things hit each other.
hint.vi: Em tìm từ chỉ lúc hai vật đâm vào nhau.
explanation_correct.en: Yes. Each impact turned movement into heat and helped melt young Earth.
explanation_correct.vi: Đúng rồi. Mỗi cú va chạm biến chuyển động thành nhiệt và làm Trái Đất non nóng chảy.
explanation_wrong.en: The word is impact. An impact is a hard crash between two things.
explanation_wrong.vi: Từ cần điền là va chạm. Va chạm là lúc hai vật đâm mạnh vào nhau.
> Câu Từ mới (SK-047), DOK 2: dùng từ core `impact` vào tình huống. Câu không chứa gốc từ. VI để ô trống sau chữ "Cú", đọc nghe tự nhiên ("cú va chạm"). Bốn thẻ danh từ số ít, giấy cắt khung thẻ từ vuông 1:1. Hình câu hỏi là hình đoạn bốn (giấy cắt); app ẩn; `alt` dùng chữ "hits", không gọi tên từ cần điền.

#### bank q3_impact
label.en: impact
label.vi: va chạm
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung vuông 1:1, nền vũ trụ: một khối đá chạm vào mép một quả cầu, chỗ chạm loé sáng vàng trắng với các mảnh nhỏ văng ra. Bốn thẻ cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): rock striking planet flash illustration
image.alt.en: A rock striking a planet with a bright flash
image.alt.vi: Khối đá đâm vào quả cầu, loé sáng

#### bank q3_cloud
label.en: cloud
label.vi: đám mây
feedback.en: A cloud is made of tiny drops. It cannot crash and make heat.
feedback.vi: Mây là những giọt nước tí hon. Mây không đâm vào đâu để tạo ra nhiệt.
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
feedback.en: A volcano is a mountain on a planet. It does not fly in from space.
feedback.vi: Núi lửa là ngọn núi trên hành tinh. Nó không bay tới từ vũ trụ.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung vuông: một ngọn núi lửa nâu sẫm phun cột hơi xám. Không lửa ngọn, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): volcano puffing grey smoke illustration
image.alt.en: A brown volcano puffing grey smoke
image.alt.vi: Ngọn núi lửa nâu phun khói xám

### q4
id: 1fb57612-2f3c-4697-9bad-da0bfd95c02f
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these helped fill Earth's first oceans?
prompt.vi: Những điều nào dưới đây giúp lấp đầy các đại dương đầu tiên của Trái Đất?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A young Sun inside a flat, spinning disc of dust
image.alt.vi: Mặt Trời non giữa một đĩa bụi dẹt đang quay
hint.en: Think about where the water came from, and what was not there yet.
hint.vi: Em nghĩ xem nước từ đâu ra, và thứ gì khi đó chưa có.
explanation_correct.en: Yes. Volcanoes gave out steam, and the steam fell back as rain for ages.
explanation_correct.vi: Đúng rồi. Núi lửa phun hơi nước, và hơi nước rơi lại thành mưa suốt rất lâu.
explanation_wrong.en: Two are right: steam from volcanoes and rain falling again and again.
explanation_wrong.vi: Hai đáp án đúng: hơi nước từ núi lửa, và mưa rơi hết lần này tới lần khác.
> DOK 2: áp chuỗi "núi lửa phun hơi nước → mưa → biển" (đoạn năm) và loại hai thứ chưa có (băng tuyết, cây). `multi_choice` hai đáp án đúng (`_topic.md`). Hai đáp án đúng khác hẳn nhau về màu, bố cục (núi lửa sẫm có cột hơi trắng; màn mưa xám trên vùng trũng không có núi). Bốn hình giấy cắt cùng khung dọc 4:5. Hình câu hỏi là hình đoạn một; app ẩn; `alt` không nói hơi nước hay mưa.

#### option q4_steam
correct: true
label.en: Steam from volcanoes
label.vi: Hơi nước từ núi lửa
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung dọc 4:5, nền trời xám: hai ngọn núi lửa đá sẫm phun cột hơi nước trắng cao. Bốn lựa chọn cùng nền trời, cùng tông. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): two volcanoes tall white steam illustration
image.alt.en: Two dark volcanoes puffing tall white steam
image.alt.vi: Hai ngọn núi lửa sẫm phun hơi trắng cao

#### option q4_rain
correct: true
label.en: Rain that fell again and again
label.vi: Mưa rơi hết lần này tới lần khác
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: màn mưa xiên dày từ mây xám rơi xuống một vùng trũng đang đọng nước; không có núi lửa trong khung. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): heavy rain filling low basin illustration
image.alt.en: Thick rain pouring into a low hollow
image.alt.vi: Mưa dày trút xuống một vùng trũng

#### option q4_snow
correct: false
feedback.en: Young Earth was far too hot for snow and ice on mountains.
feedback.vi: Trái Đất non còn quá nóng, núi không thể có băng tuyết.
label.en: Snow melting on mountains
label.vi: Tuyết tan trên núi
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: dãy núi có đỉnh tuyết trắng, dòng nước tan chảy xuống sườn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): snowy mountains melting streams illustration
image.alt.en: Snowy mountains with melting streams
image.alt.vi: Núi tuyết có dòng nước tan chảy

#### option q4_plants
correct: false
feedback.en: There were no plants yet. Living things came much later.
feedback.vi: Khi đó chưa có cây. Sinh vật xuất hiện sau đó rất lâu.
label.en: Water given out by plants
label.vi: Nước do cây thải ra
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: một đám cây lá xanh, trên lá có những giọt nước nhỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): green plants water droplets on leaves illustration
image.alt.en: Green plants with drops of water on leaves
image.alt.vi: Cây xanh có giọt nước trên lá
> [CẦN KIỂM] Cây thoát hơi nước, nhưng thực vật lên cạn chỉ khoảng bốn trăm bảy mươi triệu năm trước, sau khi đã có đại dương rất lâu. Nguồn (chưa mở): Natural History Museum (London), "When did plants first appear on land?".

### q5
id: 7969dbfb-db88-4f4a-8be3-57b0e24eeb42
format: single_choice
version: 1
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
> DOK 3 "chọn kết luận có bằng chứng": từ một bằng chứng (đá giống nhau, đoạn bốn câu bốn) chọn kết luận hợp nhất, loại ba kết luận không theo bằng chứng. Bốn lựa chọn giấy cắt cùng khung dọc 4:5, nền vũ trụ. Hình câu hỏi là hình đoạn hai (giấy cắt), không gợi Mặt Trăng; app ẩn.

#### option q5_from_earth
correct: true
label.en: The Moon formed from bits of young Earth
label.vi: Mặt Trăng hình thành từ mảnh của Trái Đất non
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
feedback.en: Stars are balls of glowing gas. Moon rock is solid, like Earth's rock.
feedback.vi: Sao là quả cầu khí phát sáng. Đá Mặt Trăng là đá rắn, giống đá Trái Đất.
label.en: The Moon was once a star
label.vi: Mặt Trăng từng là một ngôi sao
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
hint.en: Think about how hot young Earth was, and what liquid water needs.
hint.vi: Em nghĩ xem Trái Đất non nóng tới đâu, và nước lỏng cần điều gì.
explanation_correct.en: Young Earth was hot and melted. Oceans came only after it cooled, and life came later still.
explanation_correct.vi: Trái Đất non nóng và nóng chảy. Đại dương chỉ có sau khi Trái Đất nguội, còn sự sống có muộn hơn nữa.
explanation_wrong.en: It is false. Young Earth was melted, so oceans and life came later.
explanation_wrong.vi: Câu này sai. Trái Đất non đang nóng chảy, nên đại dương và sự sống có sau.
feedback_true.en: Rocks kept crashing in and melting the surface. Could water or life last there?
feedback_true.vi: Đá cứ lao vào làm mặt ngoài nóng chảy. Nước hay sinh vật có tồn tại được không?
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
hints.2.en: Was there any liquid water yet?
hints.2.vi: Khi đó đã có nước lỏng chưa?
sample.en: Young Earth was melted and very hot. Rocks from space kept crashing in. There were no oceans yet, and living things need water.
sample.vi: Trái Đất non nóng chảy và rất nóng. Đá từ vũ trụ cứ lao vào. Khi đó chưa có đại dương, mà sinh vật cần nước.
> Câu hỏi mười từ; câu mẫu hai mươi bốn từ (giới hạn bốn mươi). Ý chấm bốn, bốn, năm từ.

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
example.en: The impact of a space rock leaves a round crater.
example.vi: Cú va chạm của một khối đá vũ trụ để lại một hố tròn.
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
fact.en: Tiny zircon crystals from Australia are about four point four billion years old.
fact.vi: Những tinh thể zircon tí hon ở Úc có tuổi khoảng bốn tỉ bốn trăm triệu năm.
image.brief: [ảnh] Một tinh thể zircon hình lăng trụ, đục, màu nâu xám, chụp cận (Commons CC0, CC BY, **không** CC BY-SA); cắt vuông. Zircon thật trên Commons có giấy phép hợp lệ đều đục nâu xám, không trong suốt (designer 1, 05/12). Không thước đo, không nhãn, không chữ, không tay. Từ khoá tìm ảnh (EN): zircon crystal close up
image.alt.en: A small greyish-brown zircon crystal
image.alt.vi: Một tinh thể zircon nhỏ màu nâu xám
> [CẦN KIỂM] Tinh thể zircon ở Jack Hills (Tây Úc) có tuổi khoảng bốn phẩy bốn tỉ năm, là vật liệu cổ nhất của Trái Đất từng định tuổi được; ảnh thẻ không cần là zircon Jack Hills. Nguồn (chưa mở): University of Wisconsin–Madison, "Oldest bit of crust firmly dated" (2014); NASA Earth Observatory, "Jack Hills". `fact` nối ý "đá cổ kể chuyện Trái Đất non" (đoạn năm), không trùng câu đọc nào. EN mười ba từ. Giọng đọc VI: nghe thử "zircon" (đề xuất phiên âm "zi-côn" nếu TTS đọc sai).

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
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 39 · 39 · 40 · 36 · 42 = 196; câu Dừng lại nghĩ mười hai; câu hỏi mở mười; câu mẫu hai mươi bốn; ý dài nhất năm. Câu EN dài nhất mười bốn từ (đoạn ba câu hai, đoạn năm câu một). Mục tiêu mười từ. Đoạn hai VI sát mức ký tự (khoảng 255): nhờ máy đếm.
- **Nhãn Chơi (SK-116 tạm):** EN dài nhất mười tám ("Steaming volcanoes"), VI dài nhất mười bảy ("Quả cầu nóng chảy", "Mưa tạo đại dương"), từ EN dài nhất chín ("volcanoes"). Lời Chơi dài nhất: EN sáu mươi tám ký tự, VI tám mươi hai ký tự.
- **Giọng đọc:** VI không chữ số; nghe thử "bốn tỉ rưỡi năm", "tinh vân", "zircon", "Sao Hoả", "lớp phủ". EN nghe thử "nebula", "zircon", "four point four billion".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** billion, clump, impact, iron, nebula, disc, leftover, boulder, crust, meteorite, zircon, crater.
