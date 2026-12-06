---
id: 341f9c06-3622-4be2-92bf-437e0586c3be
topic: trai-dat-dang-nong-len
slug: khi-nha-kinh
order: 2
stage: core
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: causal_chain
---

## Tiêu đề
en: Greenhouse gases trap heat
vi: Khí nhà kính giữ nhiệt
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (`climate-change-and-sustainability-non-statutory` bài 2).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-110, ngày 05/12/2026, người A. Mọi dòng `id:` để trống; dev chạy `ids` sau bài 1.

## Mục tiêu
en: I can explain how greenhouse gases keep Earth warm, and read a line graph.
vi: Em giải thích được khí nhà kính giữ ấm Trái Đất thế nào, và đọc được đồ thị đường.
> Mười bốn từ EN. G1: một hiện tượng của bầu khí quyển, đúng ở mọi nơi. G2: không xoay quanh một nhà khoa học, một trạm đo, một nước. Kỹ năng Scientist: đọc **đồ thị đường lần đầu** (đoạn năm, câu q2, q3); đồ thị là hình giấy cắt không số trục (ticket SK-110).
> Điều tích cực của bài (luật riêng SK-110): không có khí nhà kính thì Trái Đất quá lạnh, nên chúng giữ cho sự sống; rừng và biển hút bớt khoảng một nửa lượng khí thêm vào (cầu sang bài 8).

## Ý chính
1.en: Greenhouse gases in the air trap some of Earth's heat.
1.vi: Khí nhà kính trong không khí giữ lại một phần hơi nóng của Trái Đất.
2.en: Without greenhouse gases, Earth would be too cold for most life.
2.vi: Không có khí nhà kính, Trái Đất sẽ quá lạnh với hầu hết sự sống.
3.en: Burning fossil fuels adds carbon dioxide, and Earth slowly warms.
3.vi: Đốt nhiên liệu hoá thạch thêm khí các-bô-níc, và Trái Đất ấm dần lên.
> Từ cụ thể tới trừu tượng: khí giữ nhiệt như tấm chăn → khí nhà kính có ích, không có thì quá lạnh (bác ý sai `greenhouse_gases_all_bad`) → thêm khí thì ấm dần lên, đọc trên đồ thị đường. Câu EN mười, mười, mười từ.
> Ghép ý chính với đoạn đọc (đếm tay; máy chạy `--key-points` lại): ý một ↔ đoạn hai (trùng nguyên câu đầu; chung với đoạn một chỉ "air", "heat"); ý hai ↔ đoạn ba (trùng nguyên câu đầu; chung với đoạn hai ba từ); ý ba ↔ đoạn bốn (trùng nguyên câu đầu; chung với đoạn ba một từ, đoạn hai ba từ).

## Khởi động

> Hai câu, DOK một: w1 ôn Scientist *Khí hậu trên Trái Đất* bài 2 (mặt sẫm hấp thụ nhiều nắng, nên ấm lên; nền cho đoạn một: nắng sưởi ấm mặt đất); w2 ôn bài 1 (đốt than sinh ra khí các-bô-níc; nền cho đoạn bốn).

### w1
id: ea340d42-4062-4eb2-b453-474a56bf76ff
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: khi-hau-tren-trai-dat/vi-sao-xich-dao-nong
prompt.en: On a sunny day, which surface absorbs the most sunlight?
prompt.vi: Vào ngày nắng, bề mặt nào hấp thụ nhiều ánh nắng nhất?
image.brief: [ảnh] Một vùng quê nhìn từ xa dưới trời nắng, có ruộng, đồi, bãi đất (Commons CC0, CC BY). Không người, không nhà có chữ, không xe. Từ khoá tìm ảnh (EN): sunny countryside fields hills
image.alt.en: Sunny countryside with fields and hills
image.alt.vi: Vùng quê có ruộng và đồi dưới nắng
hint.en: Remember why polar ice stays cold even in bright sunshine.
hint.vi: Em nhớ lại vì sao băng ở hai cực vẫn lạnh dù nắng chói.
explanation_correct.en: Yes. Dark ground absorbs more sunlight, so it warms up more.
explanation_correct.vi: Đúng rồi. Đất sẫm màu hấp thụ nhiều nắng hơn, nên ấm lên nhiều hơn.
explanation_wrong.en: The answer is the dark soil. Pale surfaces reflect much of the light.
explanation_wrong.vi: Đáp án là đất sẫm màu. Bề mặt màu nhạt phản chiếu đi nhiều ánh sáng.
> Bốn lựa chọn ảnh chụp màu ngoài trời, cùng trời nắng. Hình câu hỏi ảnh (app ẩn), `alt` không gọi tên đáp án.

#### option w1_soil
correct: true
label.en: Dark, freshly dug soil
label.vi: Đất sẫm mới cày
image.brief: [ảnh] Một thửa ruộng đất nâu sẫm vừa cày, luống đất rõ, dưới nắng (Commons CC0, CC BY). Không người, không máy cày, không chữ. Từ khoá tìm ảnh (EN): dark ploughed field soil sunny
image.alt.en: A dark brown ploughed field in the sun
image.alt.vi: Ruộng đất nâu sẫm vừa cày dưới nắng

#### option w1_snow
correct: false
feedback.en: White snow reflects most of the sunlight back up.
feedback.vi: Tuyết trắng phản chiếu phần lớn ánh nắng ngược lên.
label.en: Fresh white snow
label.vi: Tuyết trắng mới rơi
image.brief: [ảnh] Một cánh đồng phủ tuyết trắng mịn dưới trời xanh nắng (Commons CC0, CC BY). Không người, không dấu xe, không chữ. Từ khoá tìm ảnh (EN): snow covered field blue sky sunny
image.alt.en: A field of white snow under blue sky
image.alt.vi: Cánh đồng tuyết trắng dưới trời xanh

#### option w1_sand
correct: false
feedback.en: Pale sand reflects quite a lot of light. Darker ground absorbs more.
feedback.vi: Cát màu nhạt phản chiếu khá nhiều ánh sáng. Đất sẫm hơn hấp thụ nhiều hơn.
label.en: Pale beach sand
label.vi: Cát biển màu nhạt
image.brief: [ảnh] Một bãi cát trắng ngà phẳng dưới nắng, xa xa có biển (Commons CC0, CC BY). Không người, không ô dù, không chữ. Từ khoá tìm ảnh (EN): pale white sand beach sunny
image.alt.en: A pale sandy beach in the sun
image.alt.vi: Bãi cát màu nhạt dưới nắng

#### option w1_salt
correct: false
feedback.en: A white salt flat shines brightly. It reflects most of the light.
feedback.vi: Cánh đồng muối trắng sáng loá. Nó phản chiếu phần lớn ánh sáng.
label.en: A white salt flat
label.vi: Cánh đồng muối trắng
image.brief: [ảnh] Một cánh đồng muối khô tự nhiên trắng xoá, mặt nứt thành ô, dưới trời nắng (Commons CC0, CC BY). Không người, không xe, không chữ. Từ khoá tìm ảnh (EN): white salt flat cracked surface sunny
image.alt.en: A cracked white salt flat in the sun
image.alt.vi: Cánh đồng muối trắng nứt ô dưới nắng

### w2
id: c47e0b20-30e1-46e8-a376-974946c397d0
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: trai-dat-dang-nong-len/nhien-lieu-hoa-thach
prompt.en: Burning coal gives out carbon dioxide.
prompt.vi: Đốt than đá sinh ra khí các-bô-níc.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), khung ngang 4:3: một cục than nằm trên nền đá, một nửa cục cháy hồng, phía trên vài dải mờ trong suốt bay lên. Không khói đen dày, không người, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): half glowing coal lump on stone illustration
image.alt.en: A lump of coal, half of it glowing
image.alt.vi: Cục than một nửa đang cháy hồng
answer: true
hint.en: Think about where the carbon in coal came from, long ago.
hint.vi: Em nghĩ xem các-bon trong than đá đã đến từ đâu, từ rất lâu.
explanation_correct.en: Yes. Burning sends the old carbon in coal back into the air.
explanation_correct.vi: Đúng rồi. Đốt cháy trả các-bon xưa trong than về lại không khí.
explanation_wrong.en: It is true. Burning any fossil fuel gives out carbon dioxide.
explanation_wrong.vi: Câu này đúng. Đốt bất kỳ nhiên liệu hoá thạch nào cũng sinh ra khí các-bô-níc.
feedback_false.en: Ancient plants took carbon from the air. Burning gives it back.
feedback_false.vi: Cây xưa lấy các-bon từ không khí. Đốt cháy trả nó lại.

## Đọc

> Năm đoạn, hai trăm mười chín từ EN (đếm tay 05/12: ba mươi tám, bốn mươi lăm, bốn mươi lăm, bốn mươi ba, bốn mươi tám), mỗi câu tối đa mười ba từ. Ký tự EN (bỏ `**`, `{key}`, đếm tay): khoảng 192 · 224 · 257 · 237 · 252. VI khoảng 205 · 230 · 225 · 245 · 265. Dưới mức 290 / 270; sát nhất là đoạn năm VI, nhờ máy đếm lại.
> Mạch: nắng sưởi ấm mặt đất, mặt đất toả hơi nóng → khí nhà kính giữ lại một phần, như tấm chăn → không có chúng thì quá lạnh, nên chúng không chỉ có hại → đốt nhiên liệu hoá thạch thêm khí, Trái Đất ấm dần (số mốc lớn) → đọc đồ thị đường; rừng và biển hút bớt một nửa lượng khí thêm vào.
> Dừng lại nghĩ sau đoạn ba: thêm khí nhà kính thì sao; đoạn bốn trả lời.
> Từ in đậm: greenhouse gases, trap (đoạn hai), global warming (đoạn bốn), line graph (đoạn năm). Không in đậm `carbon dioxide`, `fossil fuel` (bài 1), `absorb`, `climate`, `average`, `climate graph` (*Khí hậu trên Trái Đất*), `atmosphere` (*Hệ Mặt Trời và trọng lực*), `heat`, `temperature`, `gas` (Discoverer).
> Ranh giới với *Khí hậu trên Trái Đất*: chủ đề đó không dùng "global warming", "climate change"; bài này dạy lần đầu. Không dùng "climate change" làm từ core (chỉ cần một khái niệm). Không nói tầng ô-dôn trong đoạn đọc; ý sai "lỗ thủng ô-dôn làm Trái Đất nóng" chỉ bác ở `feedback` câu q5.

### read
id: dcc1491c-e0e1-4c78-b4b8-dc1c4a95fc7e
type: read_passage
version: 1
stop.after: 3
stop.question.en: What do you think happens if the air gets more greenhouse gas?
stop.question.vi: Em đoán điều gì xảy ra nếu không khí có thêm khí nhà kính?

#### paragraph read_p1
text.en: Sunlight passes through the air and warms the ground. You can feel this on a sunny path at noon. The warm ground then gives off heat. We cannot see this heat, and it travels back up towards space.
text.vi: Ánh nắng đi qua không khí và sưởi ấm mặt đất. Em cảm nhận được điều này trên con đường đầy nắng lúc giữa trưa. Mặt đất ấm sau đó toả hơi nóng. Ta không nhìn thấy hơi nóng này, và nó đi ngược lên phía vũ trụ.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), khung ngang 3:2 (vẽ thay vì Commons không có ảnh hợp lệ đúng cảnh): một con đường đất nhỏ chạy giữa đồng cỏ dưới nắng trưa gắt, bóng cây ngắn, mặt đường sáng. Không người, không xe, không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): sunny dirt path through meadow midday illustration
image.alt.en: A sunny dirt path through a meadow at noon
image.alt.vi: Con đường đất giữa đồng cỏ lúc trưa nắng
> Ba mươi tám từ; câu dài nhất mười hai từ (câu bốn). Đoạn nhắc lại: mặt đất hấp thụ nắng rồi ấm lên (*Khí hậu trên Trái Đất* bài 2). "Heat… travels back up" là cách nói đơn giản cho bức xạ hồng ngoại; chữ cho trẻ không nói "hồng ngoại".

#### paragraph read_p2
text.en: **Greenhouse gases**{greenhouse_gas} in the air **trap** some of Earth's heat. Carbon dioxide is one of them, and water vapour is another. They work a little like a blanket on a cool night. A blanket does not make heat. It keeps heat in for longer.
text.vi: Khí nhà kính trong không khí giữ lại một phần hơi nóng của Trái Đất. Khí các-bô-níc là một loại, hơi nước là một loại khác. Chúng giống như tấm chăn trong một đêm mát. Tấm chăn không tự làm ra hơi ấm. Nó giữ hơi ấm ở lại lâu hơn.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `heatBlanket`, khung ngang 3:2: mặt cắt một vùng đồng cỏ nhìn ngang; trên cao là một dải màn mỏng màu xanh nhạt trong mờ trải ngang bầu trời (lớp khí); dải nắng vàng thuôn đi xuyên qua màn xuống đất; từ mặt đất bốc lên những dải đỏ cam lượn sóng, một số xuyên qua màn ra ngoài, một số dội ngược xuống. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): greenhouse effect sunlight in heat trapped by sky layer illustration
image.alt.en: Sunlight comes in; some heat bounces back from the sky
image.alt.vi: Nắng đi vào; một phần hơi nóng dội lại từ bầu trời
> Bốn mươi lăm từ; câu dài nhất mười một từ (câu hai, ba). So sánh "tấm chăn" là so sánh đơn giản, câu bốn, năm nói rõ giới hạn của so sánh (chăn không làm ra hơi ấm). Không dùng so sánh "nhà kính trồng cây" (cơ chế khác, dễ thành ý sai).
> [CẦN KIỂM] Khí nhà kính (hơi nước, khí các-bô-níc, mê-tan…) hấp thụ và phát lại bức xạ hồng ngoại từ mặt đất, làm bề mặt ấm hơn. Nguồn (chưa mở): NASA Climate Kids, "What is the greenhouse effect?"; Met Office, "What is the greenhouse effect?".

#### paragraph read_p3
text.en: Without greenhouse gases, Earth would be too cold for most life. Its average temperature would be about eighteen degrees below zero. Today it is about fifteen degrees above zero. So these gases are not simply bad. The trouble comes when the air holds too much.
text.vi: Không có khí nhà kính, Trái Đất sẽ quá lạnh với hầu hết sự sống. Nhiệt độ trung bình sẽ vào khoảng âm mười tám độ. Ngày nay, nó vào khoảng mười lăm độ. Vậy những khí này không chỉ có hại. Rắc rối đến khi không khí chứa quá nhiều.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `twoValleys`, khung ngang 3:2, hai khung cạnh nhau cùng một thung lũng có sông: khung trái phủ băng trắng xanh, sông đóng băng, cây trụi; khung phải cỏ cây xanh tươi, sông chảy, vài con chim bay. Cùng dáng đồi, cùng góc nhìn. Không người, không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): same valley frozen and green side by side illustration
image.alt.en: One valley, frozen on one side, green on the other
image.alt.vi: Cùng một thung lũng, một bên đóng băng, một bên xanh tươi
> Bốn mươi lăm từ; câu dài nhất mười một từ (câu hai). Đoạn bác ý sai `greenhouse_gases_all_bad`; câu q6 kiểm lại. "Degrees" là độ C; chữ cho trẻ không viết "Celsius" cho gọn.
> [CẦN KIỂM] Không có hiệu ứng nhà kính, nhiệt độ trung bình bề mặt Trái Đất khoảng âm mười tám độ C; hiện nay khoảng mười lăm độ C. Nguồn (chưa mở): NASA Earth Observatory, "Climate and Earth's energy budget"; Met Office, "What is the greenhouse effect?".

#### think read_think_warmer
label.en: Earth warms up
label.vi: Trái Đất ấm lên
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `twoValleys`, khung tròn: thung lũng xanh, Mặt Trời to, cả cảnh phủ một lớp màu cam ấm nhạt. Ba lựa chọn cùng thung lũng, cùng góc. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): green valley warm orange tint illustration
image.alt.en: The green valley with a warm orange glow
image.alt.vi: Thung lũng xanh ửng màu cam ấm

#### think read_think_cooler
label.en: Earth cools down
label.vi: Trái Đất lạnh đi
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng thung lũng: cỏ phủ sương giá trắng, sông có mép băng, cả cảnh phủ màu xanh lạnh nhạt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): valley with frost cool blue tint illustration
image.alt.en: The valley covered in frost, with a cold blue tint
image.alt.vi: Thung lũng phủ sương giá, màu xanh lạnh

#### think read_think_same
label.en: Nothing changes
label.vi: Không có gì thay đổi
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng thung lũng xanh như thường, màu tự nhiên, không phủ màu. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): green valley natural colours illustration
image.alt.en: The green valley looking just as usual
image.alt.vi: Thung lũng xanh như thường ngày
> Câu hỏi mười hai từ; lựa chọn dài nhất ba từ. Không chấm; đoạn bốn trả lời.

#### paragraph read_p4
text.en: Burning fossil fuels adds carbon dioxide, and Earth slowly warms. More of the gas traps more heat. This is called **global warming**. For every two parts of carbon dioxide in 1800, there are now three. Earth has warmed by more than one degree.
text.vi: Đốt nhiên liệu hoá thạch thêm khí các-bô-níc, và Trái Đất ấm dần lên. Thêm khí thì giữ thêm hơi nóng. Đó là sự nóng lên toàn cầu. Cứ hai phần khí các-bô-níc năm một nghìn tám trăm, nay đã thành ba phần. Trái Đất đã ấm thêm hơn một độ.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `airJars`, khung ngang 3:2: hai hộp trong suốt giống hệt nhau đứng cạnh nhau trên nền kem, mỗi hộp là một "mẫu không khí": hộp trái có hai quả bóng nhỏ màu xám xanh, hộp phải có ba quả bóng như vậy; phía sau hộp phải nền ửng cam nhạt. Không chữ, không số, không mũi tên, không nhãn hộp. Từ khoá tìm ảnh (EN): two clear boxes two and three grey balls illustration
image.alt.en: Two air samples: one with two balls, one with three
image.alt.vi: Hai mẫu không khí: một có hai quả bóng, một có ba
> Bốn mươi ba từ; câu dài nhất mười ba từ (câu bốn). Số mốc lớn, không phần trăm (bé chín tới mười một tuổi chưa chắc quen); "cứ hai thành ba" vẽ được bằng hai và ba quả bóng.
> [CẦN KIỂM] Khí các-bô-níc trong không khí khoảng hai trăm tám mươi phần triệu trước thời công nghiệp (khoảng năm một nghìn tám trăm), nay hơn bốn trăm hai mươi phần triệu (tỉ lệ khoảng hai trên ba). Nhiệt độ trung bình toàn cầu đã tăng khoảng một phẩy hai độ C so với cuối thế kỷ mười chín. Nguồn (chưa mở): NOAA Climate.gov, "Climate change: atmospheric carbon dioxide"; NASA, "Global temperature" (climate.nasa.gov/vital-signs); IPCC AR6 tóm tắt cho nhà hoạch định chính sách. Không nêu tên nước, ngành, công ty nào thải nhiều (luật riêng).

#### paragraph read_p5
text.en: A **line graph** shows how something changes over time. Years run along the bottom, from long ago to now. Higher up means warmer. Earth's line wobbles from year to year, but overall it climbs. Luckily, forests and oceans soak up about half the extra gas.
text.vi: Đồ thị đường cho thấy một điều thay đổi thế nào theo thời gian. Các năm chạy dọc cạnh dưới, từ xa xưa tới bây giờ. Càng lên cao là càng ấm. Đường của Trái Đất lên xuống theo từng năm, nhưng nhìn chung đi lên. May mắn là rừng và biển hút bớt khoảng một nửa lượng khí thêm vào.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `warmLine`, khung ngang 3:2, nền kem: hai dải giấy mảnh màu nâu đặt vuông góc làm trục (một dải nằm ngang ở dưới, một dải đứng bên trái), không vạch, không số; một dải giấy đỏ cam mảnh chạy từ trái sang phải, lượn lên xuống nhỏ liên tục, nửa trái gần như đi ngang, nửa phải đi lên rõ; trong đường có vài chỗ trũng nhỏ thấy được. Góc trên bên phải có một chiếc lá xanh nhỏ và một con sóng xanh lam nhỏ (rừng và biển). Không chữ, không số, không mũi tên, không lưới. Từ khoá tìm ảnh (EN): paper cut line graph wobbly rising line no numbers illustration
image.alt.en: A wobbly line that climbs from left to right
image.alt.vi: Đường kẻ lên xuống, đi lên từ trái sang phải
> Bốn mươi tám từ; câu dài nhất mười hai từ (câu bốn). Đồ thị đường lần đầu: đoạn dạy cách đọc (trục ngang là năm, lên cao là ấm hơn), câu q2 chọn loại đồ thị, câu q3 đọc chỗ trũng. Hình đúng dáng chuỗi nhiệt độ thật nhưng không số (designer theo dáng đường NASA GISTEMP, ghi nguồn tham khảo ở ticket).
> [CẦN KIỂM] Rừng, đất và đại dương hấp thụ khoảng một nửa lượng khí các-bô-níc con người thải thêm mỗi năm. Nguồn (chưa mở): Global Carbon Project, "Global Carbon Budget"; NASA Earth Observatory, "The carbon cycle". Đường nhiệt độ toàn cầu đi gần ngang tới khoảng năm một nghìn chín trăm ba mươi rồi tăng rõ từ khoảng năm một nghìn chín trăm tám mươi: nguồn NASA GISTEMP.

### new_words
id: 80c98465-8dd5-4d1b-92fd-fa601acd213d
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: greenhouse_gas, trap, global_warming, line_graph

## Chơi

> Chuỗi `arrange_board` / `row` (khớp `thinking_tool: causal_chain`): "khí nhà kính giữ ấm thế nào", ý chính một. Năm ô, ô một đặt sẵn (nắng chiếu xuống), bé đặt bốn thẻ: mặt đất ấm lên → đất toả hơi nóng → khí giữ lại một phần hơi nóng → không khí còn ấm. Chế độ `check_all`. Bậc 1: `row` có ô mốc, không nhãn mũi tên.
> Năm thẻ giấy cắt style E mẫu `heatBlanket`, cùng một mặt cắt đồng cỏ, mỗi thẻ sáng một phần (nắng, đất, dải hơi nóng, màn khí, không khí ấm), crop vuông một trên một. `row` không có `background_image`.
> Nhãn thẻ dài nhất: EN "Ground gives off heat" hai mươi mốt ký tự, từ dài nhất "Sunshine" tám ký tự; VI "Khí giữ lại hơi nóng" hai mươi ký tự (luật SK-116: EN hai mươi hai, VI hai mươi mốt, từ EN mười).
> Khác Chơi bài 1 (`axis`) và bài 3 (`axis`). Quiz bài này không có `order_sequence`.

### arrange
id: ddc7f332-e55a-4eec-8e59-0ad8a4e1168e
type: arrange_board
version: 1
layout: row
prompt.en: How do greenhouse gases keep us warm? Put the steps in order.
prompt.vi: Khí nhà kính giữ ấm cho ta thế nào? Em xếp các bước theo thứ tự.
fixed: arrange_s1
messages.start.en: The sunshine is set. Follow the energy: where does it go next?
messages.start.vi: Nắng đã đặt sẵn. Em theo dấu năng lượng: tiếp theo nó đi đâu?
messages.done.en: Yes! Gases trap heat from the warm ground, so the air stays warm.
messages.done.vi: Đúng rồi! Khí giữ lại hơi nóng từ mặt đất ấm, nên không khí còn ấm.

#### slot arrange_s1
answer: arrange_sun

#### slot arrange_s2
answer: arrange_ground

#### slot arrange_s3
answer: arrange_glow

#### slot arrange_s4
answer: arrange_trap

#### slot arrange_s5
answer: arrange_warm

#### card arrange_sun
label.en: Sunshine pours down
label.vi: Nắng chiếu xuống
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `heatBlanket`, vuông 1:1: cùng mặt cắt đồng cỏ có màn khí mờ trên cao; Mặt Trời góc trên và các dải nắng vàng thuôn đi xuống sáng lên, phần còn lại nhạt. Năm thẻ cùng cảnh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): sunlight bands shining down onto meadow illustration
image.alt.en: Bands of sunlight shining down onto a meadow
image.alt.vi: Những dải nắng chiếu xuống đồng cỏ

#### card arrange_ground
label.en: The ground warms up
label.vi: Mặt đất ấm lên
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng cảnh: mặt đất và đá ửng màu cam ấm sáng lên, phần còn lại nhạt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): meadow ground glowing warm orange illustration
image.alt.en: The ground glowing warm orange
image.alt.vi: Mặt đất ửng màu cam ấm
feedback.en: Sunlight lands on soil and rock. What happens to them in the sun?
feedback.vi: Nắng rơi xuống đất đá. Đất đá phơi nắng thì sao?

#### card arrange_glow
label.en: Ground gives off heat
label.vi: Đất toả hơi nóng
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng cảnh: từ mặt đất bốc lên những dải đỏ cam lượn sóng sáng lên, phần còn lại nhạt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): wavy heat bands rising from ground illustration
image.alt.en: Wavy bands of heat rising from the ground
image.alt.vi: Dải hơi nóng lượn sóng bốc lên từ mặt đất
feedback.en: Only something warm can give off heat. Is the ground warm yet?
feedback.vi: Chỉ vật đang ấm mới toả hơi nóng. Mặt đất đã ấm chưa?

#### card arrange_trap
label.en: Gases trap some heat
label.vi: Khí giữ lại hơi nóng
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng cảnh: màn khí xanh nhạt trên cao sáng lên, vài dải đỏ cam chạm màn rồi dội ngược xuống. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): sky layer sending heat bands back down illustration
image.alt.en: The sky layer sending some heat back down
image.alt.vi: Màn khí trên cao dội một phần hơi nóng xuống
feedback.en: Gases can only trap heat that is rising. Where does that heat come from?
feedback.vi: Khí chỉ giữ được hơi nóng đang bay lên. Hơi nóng ấy từ đâu ra?

#### card arrange_warm
label.en: The air stays warm
label.vi: Không khí còn ấm
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng cảnh lúc chiều tối, trời chuyển tím, nhưng lớp không khí sát mặt đất vẫn ửng cam ấm sáng lên. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): meadow at dusk air near ground still warm illustration
image.alt.en: At dusk, the air near the ground still glows warm
image.alt.vi: Chiều tối, không khí sát mặt đất vẫn ấm
feedback.en: Warm air is the result. What has to happen to the heat first?
feedback.vi: Không khí ấm là kết quả. Hơi nóng phải thế nào trước đã?
> `feedback` hỏi về chính thẻ, không nói ô số mấy; EN dài nhất bảy mươi ba ký tự (`arrange_trap`), VI dài nhất sáu mươi hai ký tự (`arrange_trap`). `start` sáu mươi hai ký tự EN, `done` sáu mươi bốn ký tự EN, sáu mươi chín VI (luật: bảy mươi tám EN, một trăm VI). Nhờ máy đếm lại.

## Quiz

> Hình tư duy: causal_chain (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `single_choice` bốn lựa chọn (q1, q5), `fill_blank_bank` (q2, câu Từ mới), `true_false` (q3 đọc đồ thị; q6 lời Na), `multi_choice` (q4, **một** đáp án đúng). Một câu misconception: q6 `greenhouse_gases_all_bad`.
> Dãy format sc, fbb, tf, mc, sc, tf (`_topic.md`); khác bài 1 (tf, fbb, os, mc, sc, tf) và bài 3 (tf, sc, fbb, mc, sc, tf).
> Đồ thị đường ở câu `true_false` (q3) vì app hiện hình câu `true_false`; câu `single_choice` có lựa chọn hình thì app ẩn hình câu hỏi, bé không đọc được đồ thị.
> Kiểu hình mỗi câu (kể cả hình câu hỏi bị ẩn): w1 ảnh; w2 giấy cắt; q1 giấy cắt; q2 giấy cắt; q3 giấy cắt; q4 giấy cắt; q5 giấy cắt; q6 ảnh.

### q1
id: f8e34285-363b-4b95-b57a-bafc55fb4333
format: single_choice
version: 1
dok: 1
prompt.en: What do greenhouse gases do?
prompt.vi: Khí nhà kính làm gì?
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `heatBlanket`, khung ngang 4:3: đồng cỏ dưới bầu trời xanh, trên cao có màn khí mờ, không có dải nắng hay dải hơi nóng nào. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): meadow under faint sky layer illustration
image.alt.en: A meadow under a faint layer high in the sky
image.alt.vi: Đồng cỏ dưới một màn mờ trên cao
hint.en: Remember the blanket on a cool night.
hint.vi: Em nhớ lại tấm chăn trong đêm mát.
explanation_correct.en: Yes. They keep some heat near the ground for longer.
explanation_correct.vi: Đúng rồi. Chúng giữ một phần hơi nóng ở gần mặt đất lâu hơn.
explanation_wrong.en: The answer is that they trap some of Earth's heat.
explanation_wrong.vi: Đáp án là chúng giữ lại một phần hơi nóng của Trái Đất.
> Bốn lựa chọn giấy cắt cùng mẫu `heatBlanket` khung dọc 4:5, khác nhau ở điều màn khí làm. Hình câu hỏi giấy cắt (app ẩn), không dải nhiệt để khỏi lộ đáp án.

#### option q1_trap
correct: true
label.en: Trap some of Earth's heat
label.vi: Giữ lại một phần hơi nóng
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `heatBlanket`, khung dọc 4:5: dải nắng đi xuống, dải hơi nóng đỏ cam đi lên, một số dội ngược từ màn khí xuống đất. Bốn lựa chọn cùng cảnh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): heat bands bouncing back from sky layer illustration
image.alt.en: Some rising heat bounces back down from the sky
image.alt.vi: Một phần hơi nóng dội lại từ trên cao

#### option q1_make
correct: false
feedback.en: A blanket does not make heat. These gases do not make heat either.
feedback.vi: Tấm chăn không tự làm ra hơi ấm. Những khí này cũng vậy.
label.en: Make brand-new heat
label.vi: Tự làm ra hơi nóng mới
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng cảnh: màn khí trên cao đỏ rực như một tấm sưởi, tự toả các dải đỏ xuống. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): sky layer glowing red like heater illustration
image.alt.en: The sky layer glowing red like a heater
image.alt.vi: Màn khí đỏ rực như tấm sưởi

#### option q1_block
correct: false
feedback.en: Sunlight passes through these gases and reaches the ground.
feedback.vi: Ánh nắng đi xuyên qua những khí này và tới được mặt đất.
label.en: Block all the sunlight
label.vi: Chặn hết ánh nắng
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng cảnh: màn khí trên cao dày sẫm, các dải nắng dừng lại trên màn, đồng cỏ bên dưới tối. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): thick dark sky layer stopping sunlight illustration
image.alt.en: A thick dark layer stopping the sunlight
image.alt.vi: Màn dày sẫm chặn ánh nắng lại

#### option q1_rain
correct: false
feedback.en: Rain falls from clouds of water drops, not from these gases.
feedback.vi: Mưa rơi từ đám mây gồm những giọt nước, không phải từ những khí này.
label.en: Make rain fall
label.vi: Làm mưa rơi
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng cảnh: dưới màn khí là những đám mây xám, mưa rơi thành vệt xuống đồng cỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): grey clouds rain over meadow illustration
image.alt.en: Grey clouds raining onto the meadow
image.alt.vi: Mây xám đổ mưa xuống đồng cỏ

### q2
id: 1057d4cd-9932-4b5d-b041-94db92a516ff
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: [hình vẽ] Giấy cắt style E (SK-110), khung ngang 4:3: một tờ giấy trắng trống và một cây bút chì đặt trên bàn gỗ sáng. Không tay, không chữ, không hình vẽ trên giấy. Từ khoá tìm ảnh (EN): blank paper and pencil on wooden table illustration
image.alt.en: A blank sheet of paper and a pencil
image.alt.vi: Một tờ giấy trắng và cây bút chì
sentence.en: To show how warm each year was, from 1900 until now, draw a {1}.
sentence.vi: Để cho thấy mỗi năm ấm thế nào, từ năm một nghìn chín trăm tới nay, em vẽ một {1}.
answers: q2_line_graph
hint.en: Which drawing can show one thing changing over many years?
hint.vi: Hình vẽ nào cho thấy một điều thay đổi qua nhiều năm?
explanation_correct.en: Yes. A line graph joins each year's point, so you see the change.
explanation_correct.vi: Đúng rồi. Đồ thị đường nối điểm của từng năm, nên em thấy được sự thay đổi.
explanation_wrong.en: The word is line graph. It shows change over time.
explanation_wrong.vi: Từ cần điền là đồ thị đường. Nó cho thấy sự thay đổi theo thời gian.
> Câu Từ mới (SK-047), DOK 2: dùng từ core `line_graph` cho một việc mới (chọn loại hình vẽ). Câu không chứa gốc từ. Bốn thẻ là bốn loại sơ đồ bé đã học (lưới thức ăn: Discoverer *Bảo vệ thiên nhiên* bài 1; cây gia đình: *Di truyền và thích nghi* bài 1; biểu đồ khí hậu: *Khí hậu trên Trái Đất* bài 1), cùng là danh từ số ít. Bốn thẻ giấy cắt vuông 1:1, nền kem, không chữ. Câu mười bốn từ kể `{1}`.

#### bank q2_line_graph
label.en: line graph
label.vi: đồ thị đường
image.brief: [hình vẽ] Giấy cắt style E (SK-110), vuông 1:1, nền kem: hai dải giấy nâu làm trục, một dải đỏ cam lượn lên xuống chạy từ trái sang phải. Khác hình `read_p5` (đường đi xuống rồi đi lên, không lá, không sóng). Bốn thẻ cùng nền. Không chữ, không số, không mũi tên. Từ khoá tìm ảnh (EN): simple paper line graph illustration
image.alt.en: A simple graph with one wavy line
image.alt.vi: Một đồ thị đơn giản có một đường lượn

#### bank q2_food_web
label.en: food web
label.vi: lưới thức ăn
feedback.en: A food web shows who eats whom, not change over years.
feedback.vi: Lưới thức ăn cho biết con nào ăn con nào, không cho thấy thay đổi qua các năm.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng nền: một bụi cỏ, một con thỏ, một con cáo, một con chim nối với nhau bằng dải giấy mảnh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): simple food web grass rabbit fox bird illustration
image.alt.en: Grass, rabbit, fox and bird joined by paper strips
image.alt.vi: Cỏ, thỏ, cáo và chim nối bằng dải giấy

#### bank q2_family_tree
label.en: family tree
label.vi: cây gia đình
feedback.en: A family tree shows parents and offspring, not how warm each year was.
feedback.vi: Cây gia đình cho thấy bố mẹ và con, không cho thấy mỗi năm ấm thế nào.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng nền: ba đầu ngựa trong ô tròn ở ba hàng, nối bằng dải giấy mảnh như cây gia đình. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): horse family tree three generations illustration
image.alt.en: A family tree of horse heads in circles
image.alt.vi: Cây gia đình các đầu ngựa trong ô tròn

#### bank q2_climate_graph
label.en: climate graph
label.vi: biểu đồ khí hậu
feedback.en: A climate graph shows one usual year, month by month, not many years.
feedback.vi: Biểu đồ khí hậu cho thấy một năm thường lệ, theo từng tháng, không phải nhiều năm.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng nền: hai hàng mười hai cột giấy, hàng trên cột cam, hàng dưới cột xanh lam (theo quy ước biểu đồ khí hậu của *Khí hậu trên Trái Đất*). Không chữ, không số. Từ khoá tìm ảnh (EN): climate graph orange and blue columns illustration
image.alt.en: Two rows of orange and blue columns
image.alt.vi: Hai hàng cột cam và xanh lam

### q3
id: edb76c69-2233-429d-a26b-30c405468619
format: true_false
version: 1
dok: 2
prompt.en: This graph shows Earth got warmer every single year.
prompt.vi: Đồ thị này cho thấy năm nào Trái Đất cũng ấm hơn năm trước.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: A wobbly line that climbs from left to right
image.alt.vi: Đường kẻ lên xuống, đi lên từ trái sang phải
answer: false
hint.en: Follow the line from left to right. Does it ever dip a little?
hint.vi: Em dò theo đường kẻ từ trái sang phải. Có chỗ nào nó trũng xuống một chút không?
explanation_correct.en: The line dips in some years, but overall it climbs.
explanation_correct.vi: Đường kẻ trũng xuống ở vài năm, nhưng nhìn chung là đi lên.
explanation_wrong.en: It is false. Some years were a little cooler, though the line climbs overall.
explanation_wrong.vi: Câu này sai. Có những năm hơi mát hơn, dù nhìn chung đường kẻ đi lên.
feedback_true.en: Look for the small dips. Some years were cooler than the year before.
feedback_true.vi: Em tìm những chỗ trũng nhỏ. Có năm mát hơn năm trước đó.
> DOK 2: đọc đồ thị đường (phân biệt "xu hướng chung" với "năm nào cũng"). App hiện hình câu `true_false`, bé đọc được đồ thị. `explanation_correct` đứng một mình (thẻ ôn): một câu mười từ.

### q4
id: a5092bf3-0e5b-4de5-b3bb-067e2b6a51e0
format: multi_choice
version: 1
dok: 2
prompt.en: Which change would trap more heat near the ground?
prompt.vi: Thay đổi nào sẽ giữ thêm hơi nóng ở gần mặt đất?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `airJars`, khung ngang 4:3: một hộp trong suốt có hai quả bóng xám xanh đứng một mình trên nền kem. Không chữ, không số, không mũi tên. Từ khoá tìm ảnh (EN): one clear box two grey balls illustration
image.alt.en: One air sample with two grey balls
image.alt.vi: Một mẫu không khí có hai quả bóng xám
hint.en: Ask which change puts more greenhouse gas into the air.
hint.vi: Em tự hỏi thay đổi nào đưa thêm khí nhà kính vào không khí.
explanation_correct.en: Yes. Only adding carbon dioxide thickens the blanket of gas.
explanation_correct.vi: Đúng rồi. Chỉ có thêm khí các-bô-níc mới làm "tấm chăn" khí dày thêm.
explanation_wrong.en: Only one is right: adding more carbon dioxide to the air.
explanation_wrong.vi: Chỉ một đáp án đúng: thêm khí các-bô-níc vào không khí.
> DOK 2: áp ý chính một, ba vào bốn thay đổi. `multi_choice` **một** đáp án đúng (`_topic.md`; vẫn giữ `instruction` chung, SK-047). Bốn lựa chọn giấy cắt khung dọc 4:5, nền kem. Hình câu hỏi giấy cắt (app ẩn), khác hình `read_p4` (một hộp, không nền cam).

#### option q4_add
correct: true
label.en: Adding more carbon dioxide to the air
label.vi: Thêm khí các-bô-níc vào không khí
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `airJars`, khung dọc 4:5, nền kem: một hộp trong suốt có bốn quả bóng xám xanh, thêm một quả đang rơi vào từ trên. Bốn lựa chọn cùng nền. Không chữ, không số, không mũi tên. Từ khoá tìm ảnh (EN): clear box more grey balls dropping in illustration
image.alt.en: More grey balls going into an air sample
image.alt.vi: Thêm bóng xám vào mẫu không khí

#### option q4_forest
correct: false
feedback.en: Growing trees take carbon dioxide out of the air, so less heat is trapped.
feedback.vi: Cây đang lớn lấy khí các-bô-níc ra khỏi không khí, nên giữ ít hơi nóng hơn.
label.en: Planting a new forest
label.vi: Trồng một khu rừng mới
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng nền: một sườn đồi có nhiều cây non xanh mới trồng thành hàng. Không người, không tay, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): hillside young trees planted rows illustration
image.alt.en: A hillside of young new trees
image.alt.vi: Sườn đồi có nhiều cây non mới trồng

#### option q4_remove
correct: false
feedback.en: Taking the gas out makes the blanket thinner, not thicker.
feedback.vi: Lấy bớt khí ra làm "tấm chăn" mỏng đi, không dày thêm.
label.en: Taking carbon dioxide out of the air
label.vi: Lấy bớt khí các-bô-níc khỏi không khí
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `airJars`, cùng nền: một hộp trong suốt chỉ còn một quả bóng xám, một quả đang bay ra ngoài phía trên. Không chữ, không số, không mũi tên. Từ khoá tìm ảnh (EN): clear box one grey ball leaving illustration
image.alt.en: A grey ball leaving an air sample
image.alt.vi: Một quả bóng xám ra khỏi mẫu không khí

#### option q4_sun
correct: false
feedback.en: Getting energy from sunlight burns no fuel, so it adds no carbon dioxide.
feedback.vi: Lấy năng lượng từ ánh nắng thì không đốt nhiên liệu, nên không thêm khí các-bô-níc.
label.en: Using sunlight instead of coal
label.vi: Dùng ánh nắng thay cho than
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng nền: Mặt Trời to toả nắng xuống một cánh đồng hoa hướng dương, bên cạnh là một đống than nguội không cháy. Không tấm pin có chữ, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): bright sun over sunflowers beside cold coal pile illustration
image.alt.en: Bright sun over sunflowers, beside a cold coal pile
image.alt.vi: Nắng chiếu cánh đồng hướng dương, cạnh đống than nguội
> Lựa chọn `q4_sun` là cầu sang bài 5 (năng lượng từ ánh nắng), không vẽ tấm pin để không lấn bài của người B.

### q5
id: ec90c45d-1028-459d-9427-1bc98ec531b8
format: single_choice
version: 1
dok: 3
prompt.en: Since 1800, carbon dioxide and Earth's temperature have both climbed. What is the best explanation?
prompt.vi: Từ năm một nghìn tám trăm, khí các-bô-níc và nhiệt độ Trái Đất cùng tăng. Cách giải thích nào hợp nhất?
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `warmLine`, khung ngang 4:3: hai dải giấy mảnh trên cùng một khung trục, một dải xám xanh và một dải đỏ cam, cả hai cùng đi lên về phía phải. Không chữ, không số, không mũi tên. Từ khoá tìm ảnh (EN): two rising lines grey and orange paper graph illustration
image.alt.en: Two lines, grey and orange, both rising
image.alt.vi: Hai đường xám và cam cùng đi lên
hint.en: Which answer links the extra gas to the extra warmth?
hint.vi: Đáp án nào nối lượng khí thêm vào với độ ấm tăng thêm?
explanation_correct.en: Yes. More carbon dioxide traps more heat, so Earth warms.
explanation_correct.vi: Đúng rồi. Thêm khí các-bô-níc thì giữ thêm hơi nóng, nên Trái Đất ấm lên.
explanation_wrong.en: The answer is that more carbon dioxide traps more heat.
explanation_wrong.vi: Đáp án là thêm khí các-bô-níc thì giữ thêm hơi nóng.
> DOK 3 "chọn lý do đúng nhất": hai đường cùng tăng, chọn cơ chế đã học, loại ba ý sai thường gặp (Mặt Trời sáng hơn; lỗ thủng tầng ô-dôn, ý sai ghi ở `_topic.md`; núi lửa). Câu hỏi hai câu, mười và năm từ. Hình câu hỏi giấy cắt (app ẩn). Bốn lựa chọn giấy cắt khung dọc 4:5, nền kem.
> [CẦN KIỂM] Đo bằng vệ tinh cho thấy độ sáng Mặt Trời gần như không đổi từ khoảng năm một nghìn chín trăm bảy mươi tám; lỗ thủng tầng ô-dôn là vấn đề khác (do khí CFC, nay đang hồi phục), không phải nguyên nhân chính của nóng lên; tro bụi núi lửa lớn làm Trái Đất mát đi vài năm, núi lửa thải ít khí các-bô-níc hơn con người rất nhiều. Nguồn (chưa mở): NASA, "Is the Sun causing global warming?"; NOAA Climate.gov, "Are the ozone hole and global warming related?"; USGS, "Volcanoes can affect climate".

#### option q5_gas
correct: true
label.en: More carbon dioxide traps more heat
label.vi: Thêm khí các-bô-níc thì giữ thêm hơi nóng
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `heatBlanket`, khung dọc 4:5, nền kem: màn khí trên cao dày hơn bình thường, nhiều dải hơi nóng đỏ cam dội ngược xuống đất. Bốn lựa chọn cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): thicker sky layer more heat bouncing back illustration
image.alt.en: A thicker sky layer sending more heat back
image.alt.vi: Màn khí dày hơn dội lại nhiều hơi nóng hơn

#### option q5_sun
correct: false
feedback.en: Satellites show the Sun's brightness has hardly changed in that time.
feedback.vi: Vệ tinh cho thấy độ sáng của Mặt Trời gần như không đổi trong thời gian đó.
label.en: The Sun has grown much brighter
label.vi: Mặt Trời đã sáng hơn nhiều
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng nền: một Mặt Trời rất to, chói, nhiều tia vàng toả ra. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): huge very bright sun illustration
image.alt.en: A huge, very bright Sun
image.alt.vi: Mặt Trời rất to và chói

#### option q5_ozone
correct: false
feedback.en: The ozone hole is a different problem. It is not what traps the extra heat.
feedback.vi: Lỗ thủng tầng ô-dôn là một vấn đề khác. Nó không phải thứ giữ thêm hơi nóng.
label.en: A hole in the ozone layer lets heat in
label.vi: Lỗ thủng tầng ô-dôn cho hơi nóng lọt vào
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng nền: một dải màn xanh nhạt trên bầu trời có một lỗ tròn thủng ở giữa. Không bản đồ, không quả địa cầu, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): sky layer with round hole illustration
image.alt.en: A pale sky layer with a round hole
image.alt.vi: Màn trời xanh nhạt có một lỗ tròn

#### option q5_volcano
correct: false
feedback.en: Volcanoes have not erupted much more. Their dust can even cool Earth for a while.
feedback.vi: Núi lửa không phun nhiều hơn. Tro bụi núi lửa còn có thể làm Trái Đất mát đi một thời gian.
label.en: Volcanoes have erupted much more
label.vi: Núi lửa phun nhiều hơn hẳn
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng nền: hai ngọn núi lửa phun cột tro xám. Không người, không làng, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): two volcanoes erupting ash illustration
image.alt.en: Two volcanoes sending up grey ash
image.alt.vi: Hai ngọn núi lửa phun tro xám
> `q5_volcano` `feedback` hai câu, chín và mười từ.

### q6
id: 0f9f9816-f981-4c76-8fac-0eb0a3e270b2
format: true_false
version: 1
dok: 3
misconception: greenhouse_gases_all_bad
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Greenhouse gases are always bad for Earth.
statement.vi: Khí nhà kính lúc nào cũng có hại cho Trái Đất.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Một thung lũng xanh tươi có sông uốn khúc, đồi cỏ và rừng; khung cắt không cần trời (Commons CC0, CC BY). Không người, không nhà, không đường, không chữ. Từ khoá tìm ảnh (EN): green valley winding river forest
image.alt.en: A green valley with a winding river
image.alt.vi: Một thung lũng xanh có dòng sông uốn khúc
hint.en: Imagine a cold night with no blanket at all. Would that be better?
hint.vi: Em thử nghĩ tới một đêm lạnh không có chăn. Như vậy có tốt hơn không?
explanation_correct.en: Without greenhouse gases, Earth would be too cold for most life. Too much is the problem.
explanation_correct.vi: Không có khí nhà kính, Trái Đất sẽ quá lạnh với hầu hết sự sống. Quá nhiều mới là vấn đề.
explanation_wrong.en: It is false. Some greenhouse gas keeps Earth warm enough for life.
explanation_wrong.vi: Câu này sai. Một lượng khí nhà kính giữ cho Trái Đất đủ ấm cho sự sống.
feedback_true.en: Without them, Earth's average would be about eighteen degrees below zero.
feedback_true.vi: Không có chúng, nhiệt độ trung bình của Trái Đất vào khoảng âm mười tám độ.
> DOK 3: bắt lỗi lời Na (ý sai `greenhouse_gases_all_bad`). Câu `statement` bảy từ. `explanation_correct` đứng một mình (thẻ ôn): hai câu mười và năm từ. Ảnh thung lũng xanh tả "Trái Đất đủ ấm cho sự sống", không lộ đáp án bằng chữ.

## Câu hỏi mở

> Câu "vì sao" (DOK 3), nối ý chính hai (một ít khí nhà kính là cần) với ý chính ba (thêm nhiều thì ấm dần). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: 8d9ae7e8-1874-4cd5-bbcf-a4b39139bc00
type: open_response
version: 1
dok: 3
prompt.en: Why is some greenhouse gas helpful, but too much a problem?
prompt.vi: Vì sao một ít khí nhà kính là có ích, còn quá nhiều lại là vấn đề?
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `heatBlanket`, khung ngang 5:2, ba khung cùng đồng cỏ cạnh nhau: khung trái không có màn khí, đất phủ băng; khung giữa màn khí mỏng, đồng cỏ xanh; khung phải màn khí dày, đồng cỏ khô vàng, không khí ửng cam. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): three frames no thin thick sky layer meadow illustration
image.alt.en: No layer, a thin layer, and a thick layer
image.alt.vi: Không có màn khí, màn mỏng, và màn dày
hints.1.en: Think about Earth with no greenhouse gas at all.
hints.1.vi: Em nghĩ tới Trái Đất hoàn toàn không có khí nhà kính.
hints.2.en: What happens when the blanket of gas gets thicker?
hints.2.vi: Điều gì xảy ra khi "tấm chăn" khí dày thêm?
sample.en: Some greenhouse gas keeps Earth warm enough for life. Too much traps extra heat, so Earth slowly warms.
sample.vi: Một lượng khí nhà kính giữ cho Trái Đất đủ ấm cho sự sống. Quá nhiều thì giữ thêm hơi nóng, nên Trái Đất ấm dần lên.
> Câu hỏi mười một từ; câu mẫu mười chín từ, câu dài nhất mười từ (giới hạn câu mẫu bốn mươi). Ý chấm năm, năm, ba từ.

#### point open_some
text.en: Some gas keeps Earth warm
text.vi: Một ít khí giữ ấm Trái Đất

#### point open_extra
text.en: Too much traps extra heat
text.vi: Quá nhiều giữ thêm hơi nóng

#### point open_warms
text.en: Earth slowly warms
text.vi: Trái Đất ấm dần lên

## Từ vựng

> Bốn từ core (greenhouse gas, trap, global warming, line graph), cả bốn in đậm một lần ở phần Đọc. Không lặp từ core đã học (`carbon_dioxide`, `fossil_fuel` bài 1; `absorb`, `climate`, `average`, `climate_graph`; `atmosphere`, `heat`, `gas`, `temperature`).

### greenhouse_gas
id: 4fee3451-516d-4b54-9290-80ac832e5ad4
tier: core
term.en: greenhouse gas
term.vi: khí nhà kính
example.en: Water vapour is a greenhouse gas that traps heat.
example.vi: Hơi nước là một loại khí nhà kính giữ lại hơi nóng.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Sunlight comes in; some heat bounces back from the sky
image.alt.vi: Nắng đi vào; một phần hơi nóng dội lại từ bầu trời

### trap
id: 24ad5657-c7e7-45a8-9607-6dbe21f9fec8
tier: core
term.en: trap
term.vi: giữ lại
example.en: A thick blanket traps the warmth of your body.
example.vi: Tấm chăn dày giữ lại hơi ấm của cơ thể em.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), khung thẻ từ 4:3 (vẽ thay vì Commons không có ảnh hợp lệ đúng cảnh): một tấm chăn len dày màu đỏ son gấp gọn đặt trên ghế gỗ, ánh sáng ấm. Không người, không tay, không nhãn, không chữ. Từ khoá tìm ảnh (EN): folded thick wool blanket on chair illustration
image.alt.en: A thick folded blanket on a chair
image.alt.vi: Tấm chăn dày gấp gọn trên ghế
> `term.vi` "giữ lại" (nghĩa trong bài là giữ nhiệt), không dịch "bẫy" để khỏi nghĩ tới bẫy thú.

### global_warming
id: f6cc3d2d-fc4d-4cfd-accd-7bc48e8ce2d5
tier: core
term.en: global warming
term.vi: sự nóng lên toàn cầu
example.en: Global warming means Earth's average temperature is slowly rising.
example.vi: Sự nóng lên toàn cầu nghĩa là nhiệt độ trung bình của Trái Đất đang tăng dần.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), khung thẻ từ 4:3: ba khung nhỏ cùng một đỉnh núi có tuyết xếp cạnh nhau, chỏm tuyết nhỏ dần từ trái sang phải, nền trời ửng cam dần. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): same snowy peak three frames snow shrinking illustration
image.alt.en: One snowy peak in three frames, snow shrinking
image.alt.vi: Một đỉnh núi trong ba khung, tuyết nhỏ dần

### line_graph
id: 97ecd44a-73bd-4c7a-ba83-4a0bc526ccc7
tier: core
term.en: line graph
term.vi: đồ thị đường
example.en: The line graph shows the river rising after each storm.
example.vi: Đồ thị đường cho thấy mực nước sông dâng lên sau mỗi cơn bão.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: A wobbly line that climbs from left to right
image.alt.vi: Đường kẻ lên xuống, đi lên từ trái sang phải

## Thưởng

### ice_core
id: c0e46fa1-b53f-4d35-87bd-7cb040c3f8db
set: green_planet
rarity: rare
name.en: Ice core
name.vi: Lõi băng
tag.en: A tube of very old ice
tag.vi: Một ống băng rất cổ
fact.en: Bubbles in Antarctic ice hold air from eight hundred thousand years ago!
fact.vi: Bọt khí trong băng Nam Cực giữ không khí từ tám trăm nghìn năm trước!
image.brief: [ảnh] Một đoạn lõi băng hình trụ vừa cắt từ sâu trong lớp băng phủ, đặt nằm, chụp cận (NOAA, NSF, USGS, NASA phạm vi công cộng, hoặc Commons CC0, CC BY). Không người, không găng tay, không nhãn, không chữ, không thước. Cắt vuông. Bọt khí không cần thấy ở cỡ thẻ. Từ khoá tìm ảnh (EN): ice core section close up
image.alt.en: A freshly cut tube of ice from an ice sheet
image.alt.vi: Một đoạn lõi băng vừa cắt từ sâu trong lớp băng
> [CẦN KIỂM] Lõi băng Nam Cực (dự án EPICA Dome C) chứa bọt khí từ khoảng tám trăm nghìn năm trước, cho biết lượng khí các-bô-níc thời xưa. Nguồn (chưa mở): NOAA NCEI, "Ice cores"; British Antarctic Survey, "Ice cores and climate change". Thẻ `rare` (một trong hai thẻ rare của chủ đề; người B giữ thẻ rare còn lại). `fact` không trùng câu đoạn đọc.

## Ghi chú cho hoạ sĩ

- **Ảnh thật (bảy):** hình câu w1 vùng quê nắng; bốn lựa chọn w1 (ruộng đất sẫm mới cày, cánh đồng tuyết, bãi cát nhạt, cánh đồng muối trắng; cùng trời nắng); q6 thung lũng xanh có sông uốn khúc; thẻ `ice_core` lõi băng vừa cắt. `read_p1` con đường đất lúc trưa và từ `trap` tấm chăn len nay là giấy cắt (vẽ thay, không có ảnh hợp lệ).
- **Giấy cắt style E (SK-110), khoảng ba mươi chín hình mới:** w2; `read_p2` (mẫu `heatBlanket`), `read_p3` (mẫu `twoValleys`), `read_p4` (mẫu `airJars`), `read_p5` (mẫu `warmLine`, **đồ thị đường lần đầu**); ba `think` (mẫu `twoValleys`); năm thẻ Chơi (mẫu `heatBlanket`); hình câu hỏi và bốn lựa chọn q1; hình câu hỏi và bốn thẻ q2; hình câu hỏi và bốn lựa chọn q4; hình câu hỏi và bốn lựa chọn q5; câu hỏi mở 5:2; từ `global_warming`.
- **Đồ thị đường (mẫu `warmLine`):** hai dải giấy nâu làm trục, không vạch, không số, không chữ, không lưới, không mũi tên ở đầu trục. Đường đỏ cam theo dáng chuỗi nhiệt độ toàn cầu thật (gần ngang lúc đầu, đi lên rõ về sau, có chỗ trũng nhỏ thấy rõ để bé làm câu q3). Designer ghi nguồn dáng đường (NASA GISTEMP) ở ticket. Câu q2 thẻ `q2_line_graph` là đồ thị khác (lượn đều, không lá, không sóng); câu q5 hai đường cùng đi lên.
- **Chuỗi cùng cảnh:** `heatBlanket` giữ cùng đồng cỏ, cùng màn khí qua `read_p2`, năm thẻ Chơi, q1, q5 `q5_gas`, câu hỏi mở; `twoValleys` giữ cùng thung lũng qua `read_p3` và ba `think`; `airJars` giữ cùng hộp, cùng bóng qua `read_p4`, hình câu q4, `q4_add`, `q4_remove`.
- **Không:** nhà kính trồng cây (so sánh dễ thành ý sai); quả địa cầu, bản đồ, ảnh Trái Đất từ vũ trụ; nhà máy, ống khói, xe; tấm pin, tua-bin (vùng của bài 5, 6); người, tay.
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p2` | đoạn hai, từ `greenhouse_gas` | 2 |
| `read_p5` | đoạn năm, hình câu q3 (app hiện), từ `line_graph` | 3 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: bốn lựa chọn w1, hình w2, bốn lựa chọn q1, bốn thẻ q2, hình `read_p5` ở q3, bốn lựa chọn q4, bốn lựa chọn q5, ảnh thung lũng q6. Không ảnh nào hiện hai lần; không ảnh nào vừa là lựa chọn vừa là thẻ.
- **Kiểu hình mỗi câu** (kể cả hình câu hỏi ẩn): w1 ảnh; w2 giấy cắt; q1 giấy cắt; q2 giấy cắt; q3 giấy cắt; q4 giấy cắt; q5 giấy cắt; q6 ảnh.
- **Khó tìm:** ruộng đất sẫm mới cày không máy, không người; cánh đồng muối tự nhiên không xe; lõi băng không găng tay, không nhãn.

## Ghi chú cho dev

- **Block và format:** Khởi động `single_choice` (w1 ôn `khi-hau-tren-trai-dat/vi-sao-xich-dao-nong`, đã có `id`), `true_false` (w2 ôn `trai-dat-dang-nong-len/nhien-lieu-hoa-thach`, **cần `id` bài 1 trước**). Đọc: `read_passage` (năm đoạn, `stop.after: 3`, ba `think`, không `fact`, bốn từ in đậm), `word_list` (bốn từ core). Chơi: `arrange_board` `row` (năm ô, `fixed: arrange_s1`, không `arrow`). Không thí nghiệm. Quiz: `single_choice` ×2, `fill_blank_bank` (bốn thẻ), `true_false` ×2 (q3 đọc đồ thị; q6 lời Na), `multi_choice` (bốn lựa chọn, **một** đúng). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `ice_core` (`rare`, bộ `green_planet`).
- **Tham chiếu:** `misconception: greenhouse_gases_all_bad` (q6) → `_topic.md`. Chạy `ids` sau bài 1.
- **Bold khác dạng từ:** `**Greenhouse gases**{greenhouse_gas}` (viết hoa đầu câu, số nhiều), `**trap**`, `**global warming**`, `**line graph**` (cụm, key có `_`).
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 38 · 45 · 45 · 43 · 48 = 219; câu Dừng lại nghĩ mười hai; câu hỏi mở mười một; câu mẫu mười chín; ý dài nhất năm. Câu EN dài nhất mười bốn từ (q2 `sentence` kể `{1}`). Mục tiêu mười bốn từ. Câu q5 `prompt` câu một mười từ.
- **Ký tự sát mức:** đoạn năm VI khoảng 265 (mức 270); nếu máy báo quá, bỏ "từng" trong câu bốn VI.
- **Nhãn Chơi (SK-116):** EN dài nhất hai mươi mốt ký tự ("Ground gives off heat"), từ EN dài nhất tám ("Sunshine"); VI dài nhất hai mươi ("Khí giữ lại hơi nóng"). Lời Chơi dài nhất: EN bảy mươi ba ký tự, VI sáu mươi chín. Nhờ máy đếm lại và quét `fit85`.
- **Số trong chữ VI:** "năm một nghìn tám trăm", "năm một nghìn chín trăm", "âm mười tám độ", "mười lăm độ", "tám trăm nghìn năm" đều viết bằng chữ; EN giữ "1800", "1900" dạng số năm (như các bài Scientist trước). Nghe thử VI "âm mười tám độ", "khí các-bô-níc", "tầng ô-dôn".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** greenhouse gas, trap, global warming, line graph, absorb, vapour, temperature, degrees, overall, wobbles, ozone, satellites, volcanoes, erupted, Antarctic.
