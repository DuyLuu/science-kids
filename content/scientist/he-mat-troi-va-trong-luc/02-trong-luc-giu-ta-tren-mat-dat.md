---
id: fdf2deba-29d8-4334-a6ff-7a701b42ad6b
topic: he-mat-troi-va-trong-luc
slug: trong-luc-giu-ta-tren-mat-dat
order: 2
stage: core
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: spectrum
---

## Tiêu đề
en: Gravity keeps us on the ground
vi: Trọng lực giữ ta trên mặt đất
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json`.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-102, ngày 02/12/2026. Mọi dòng `id:` để trống; dev chạy `ids` (bài 1 trước, vì w1, w2 trỏ bài 1).

## Mục tiêu
en: I can explain how gravity pulls on objects.
vi: Em giải thích được trọng lực kéo các vật thế nào.
> G1–G5: bài nói một lực có ở mọi nơi. Ví dụ nơi chốn (Ca-na-đa, Việt Nam, nước Úc) đứng cạnh nhau ở đoạn một và câu q3. Thí nghiệm là cách nhìn hiện tượng rơi, không phải bài về sách hay giấy (G3).
> Ý giữ lại từ chủ đề lực đã bỏ (bản rà 18/11 mục 3.1). Không dạy: công thức, đơn vị Niu-tơn, ma sát, gia tốc bằng số, quỹ đạo (bài 3), thuỷ triều (bài 5).

## Ý chính
1.en: Everything falls towards the centre of Earth, pulled by gravity.
1.vi: Mọi vật rơi về phía tâm Trái Đất, do trọng lực kéo.
2.en: More stuff means more pull, so Earth pulls harder than the Moon.
2.vi: Càng nhiều chất thì càng kéo mạnh, nên Trái Đất kéo mạnh hơn Mặt Trăng.
3.en: Without air, heavy and light things fall at the same speed.
3.vi: Khi không có không khí, vật nặng và vật nhẹ rơi nhanh như nhau.
> Từ cụ thể tới trừu tượng: hướng rơi (nhìn được) → vì sao lực mạnh yếu (nhiều chất thì kéo mạnh) → luật chung khi rơi (nặng nhẹ như nhau). Câu EN mười · mười hai · mười một từ (K9 ≤ 12).
> K1–K16 (SK-133, 08/12): bậc viết lại chữ; trước trượt khoảng 6/16 (K1 câu đầu đoạn có in đậm, K8 ý một dạng "X là Y", K9, K14, thiếu câu hỏi trục, thiếu dòng K10; tự chấm, chưa có bản rà riêng) → sau 0/16 (tự chấm, chờ tester); K14 = 4 (gravity, force, mass, weight). Bỏ khỏi bài: `astronaut` (không in đậm, không thẻ từ) và thẻ Chơi "Pebble" (đổi thành "Apple": máy đếm nhãn thẻ ≤ 2 từ không có trong danh sách từ thường). Đếm tay: `air`, `feather`, `hammer`, `tug-of-war`, `space station`, `pebble` (chỉ còn là lựa chọn nhiễu ở q4) là từ thường, không tính. Trước sửa: máy HEAD 5 (gravity, force, mass, weight, pebble); đếm tay 6 nếu tính `astronaut`.
> Soát K8: ý một có "gravity" đứng sau phần tả ("pulled by"); ý hai và ba không có thuật ngữ ("stuff" thay "mass": che "mass" thì ý vẫn nguyên); không ý nào dạng "X is a Y". Soát K4: so sánh mới ở đoạn hai (đội kéo co đông người kéo mạnh hơn đội ít người) và đoạn ba (cặp sách đầy nặng tay hơn cặp rỗng); ý "mọi vật rơi về tâm Trái Đất" tả bằng quả bóng thả tay.
> Ghép ý chính với câu đầu đoạn (đếm tay theo luật 6.2, máy kiểm bằng `validate --key-points`): ý một ↔ đoạn một "Let go of a ball, and it falls to Earth's centre." (fall, centre, earth); ý hai ↔ đoạn hai "A big tug-of-war team pulls harder than a small one." (pull, harder; vòng 2 đổi từ câu "Everything pulls on everything else…" sang ví dụ kéo co quen thuộc, K1); ý ba ↔ đoạn bốn "Do heavy things fall faster?" (heavy, thing, fall; vòng 2 đổi thành câu hỏi dẫn, K5).
> Vòng 2 (08/12, theo tester chấm lại): K5 thêm câu hỏi dẫn ở đoạn bốn; K4 đoạn năm thêm so sánh quả bóng ném thật nhanh; K1 đoạn hai mở bằng ví dụ kéo co; K12 hint q2, K13 giải thích q6 viết lại; `age_words_en` rút câu EN > 15 từ; dòng ghi chú K8, K16 đổi chữ để không thành lệnh miễn. Tự chấm sau vòng 2: 0/16 (chờ tester). Đoạn ba (trọng lượng) và năm (trong vũ trụ) không ghép ý chính; đoạn năm là chỗ bác ý sai `no_gravity_in_space` (câu q6).

## Khởi động

> Hai câu `true_false` DOK một, đều ôn bài 1 (`recall_from.kind: lesson`, bài trước, cách khoảng một ngày). w1 đáp án Đúng, w2 đáp án Sai.

### w1
id: 20717f9d-0424-4ab3-96dc-9b8c1a366619
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi-va-trong-luc/lam-sao-biet-trai-dat-tron
prompt.en: A ship sailing far away disappears from the bottom up.
prompt.vi: Con tàu chạy thật xa khuất dần từ dưới lên.
image.brief: Dùng lại hình `arrange_low` ở bài `he-mat-troi-va-trong-luc/lam-sao-biet-trai-dat-tron`.
image.alt.en: A ship with its bottom hidden behind the sea line
image.alt.vi: Con tàu đã khuất phần dưới sau đường biển
answer: true
hint.en: Picture a friend walking over a round hill.
hint.vi: Em hình dung một bạn đang đi qua ngọn đồi tròn.
explanation_correct.en: Yes. The sea curves like a hill, so the bottom of the ship hides first.
explanation_correct.vi: Đúng rồi. Mặt biển cong như ngọn đồi, nên phần dưới con tàu khuất trước.
explanation_wrong.en: It is true. The sea curves, so a far ship's bottom goes out of sight first.
explanation_wrong.vi: Câu này đúng. Mặt biển cong, nên phần dưới con tàu ở xa khuất trước.
feedback_false.en: A far ship does not just shrink. The curved sea hides its bottom first.
feedback_false.vi: Tàu ở xa không chỉ nhỏ đi. Mặt biển cong che phần dưới của nó trước.
> K10: dựa trên bài 1, đoạn hai (tàu khuất từ dưới lên, ví dụ ngọn đồi). Gợi ý nhắc ví dụ ngọn đồi, không nói đáp án.

### w2
id: 3a856e53-6345-4755-a474-7b885d8d4582
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi-va-trong-luc/lam-sao-biet-trai-dat-tron
prompt.en: In a lunar eclipse, Earth's shadow on the Moon has a straight edge.
prompt.vi: Khi nguyệt thực, bóng Trái Đất trên Mặt Trăng có mép thẳng.
image.brief: Dùng lại hình `w1` ở bài `he-mat-troi-va-trong-luc/lam-sao-biet-trai-dat-tron`. Từ khoá tìm ảnh (EN): full Moon night sky
image.alt.en: A full Moon in a dark sky
image.alt.vi: Trăng tròn trên bầu trời tối
answer: false
hint.en: Think about the shape of the thing that makes the shadow.
hint.vi: Em nghĩ xem vật tạo ra cái bóng có hình gì.
explanation_correct.en: Earth is round, so its shadow on the Moon always has a curved edge.
explanation_correct.vi: Trái Đất tròn, nên bóng của nó trên Mặt Trăng luôn có mép cong.
explanation_wrong.en: It is false. The edge is always curved, because Earth is round.
explanation_wrong.vi: Câu này sai. Mép bóng luôn cong, vì Trái Đất tròn.
feedback_true.en: A straight edge would mean a flat Earth. The edge is always curved.
feedback_true.vi: Mép thẳng thì Trái Đất phải dẹt. Mép bóng luôn cong.
> K10: dựa trên bài 1, đoạn ba (bóng Trái Đất trên Mặt Trăng có mép cong). Hình câu hỏi là trăng tròn (vật được hỏi), không phải ảnh nguyệt thực (ảnh đó là đáp án). `explanation_correct` đứng một mình được.

## Đọc

> Câu hỏi trục: Why does everything fall down? · Vì sao mọi vật đều rơi xuống?

> Năm đoạn, khoảng hai trăm linh hai từ EN (đếm tay 08/12: ba mươi chín, bốn mươi mốt, bốn mươi mốt, bốn mươi ba, ba mươi tám), mỗi câu tối đa mười hai từ. Số ký tự mỗi đoạn (bỏ dấu in đậm và `{key}`, đếm tay, làm tròn): EN khoảng 200 · 230 · 210 · 220 · 190, dài nhất khoảng 230 (đoạn hai); VI khoảng 215 · 235 · 205 · 225 · 215, dài nhất khoảng 235. Dưới mức 260; máy đếm lại.
> Mạch (K15: mỗi đoạn tối đa ba câu ý mới, có câu bổ trợ): thả bóng rơi về tâm Trái Đất → nhiều chất thì kéo mạnh (đội kéo co) → trọng lượng (cặp sách), Mặt Trăng kéo yếu → nặng nhẹ rơi như nhau, không khí làm khác → trọng lực còn ở xa trong vũ trụ, là lý do mọi vật rơi (trả lời câu hỏi trục).
> Dừng lại nghĩ sau đoạn ba: bé đoán bóng nặng hay bóng nhẹ chạm đất trước; đoạn bốn trả lời. Không chấm (D6). Thí nghiệm đi tiếp ý này với tờ giấy (vì sao có vật rơi chậm).
> Từ in đậm: force, gravity (đoạn một), mass (đoạn hai), weight (đoạn ba). Từ `astronaut` không còn in đậm (SK-133).
> Soát K16: đoạn ba có một số ("một phần sáu") kèm mốc "so với Trái Đất"; các đoạn khác không có số.
> [CẦN KIỂM] hai so sánh mới: đội kéo co đông người kéo mạnh hơn đội ít người (đoạn hai); cặp sách đầy nặng tay hơn cặp sách rỗng (đoạn ba). Cả hai chỉ là ví dụ gần đúng, chưa nói lực kéo giữa hai vật.
> Câu đầu mỗi đoạn không có in đậm, không có dạng định nghĩa; chỉ câu đầu đoạn năm có "gravity" (đã học ở đoạn một, có dòng miễn `> K1:` trong khối đoạn năm).
> Hình: ba sơ đồ giấy cắt (đoạn một, hai, bốn) và hai ảnh thật NASA (đoạn ba: vết giày trên Mặt Trăng; đoạn năm: trạm vũ trụ).

### read
id: 842ea7ad-b85e-4b9e-b6a8-e83be54f1583
type: read_passage
version: 1
stop.after: 3
stop.question.en: A heavy ball and a light ball drop together. Which lands first?
stop.question.vi: Một quả bóng nặng và một quả bóng nhẹ cùng rơi. Quả nào chạm đất trước?

#### paragraph read_p1
text.en: Let go of a ball, and it falls to Earth's centre. In Canada, Vietnam and Australia, down always means that way. A pull called **gravity** does this. Any push or pull is a **force**, so gravity is a force.
text.vi: Thả tay ra, quả bóng rơi về tâm Trái Đất. Ở Ca-na-đa, Việt Nam hay nước Úc, hướng xuống cũng luôn là hướng ấy. Một lực kéo gọi là trọng lực làm điều này. Mỗi cái đẩy hay cái kéo là một lực, nên trọng lực là một lực.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), sơ đồ không đúng tỉ lệ trên nền vũ trụ chàm sẫm: Trái Đất (bộ mảnh chung của Discoverer #7) ở giữa khung. Ở bốn phía (trên, dưới, trái, phải) Trái Đất, mỗi phía có một quả bóng nhỏ màu đỏ son đang rơi về phía mặt đất, thể hiện bằng ba bản bóng nối nhau, bản xa Trái Đất mờ nhất, bản gần đậm nhất. Không mũi tên, không người, không chữ, không số, không bản đồ.
image.alt.en: Balls falling towards Earth from four sides
image.alt.vi: Những quả bóng rơi về phía Trái Đất từ bốn phía
> [CẦN KIỂM] Trọng lực của Trái Đất hướng gần đúng về tâm Trái Đất ở mọi nơi. Nguồn (chưa mở): NASA Space Place, "What Is Gravity?", https://spaceplace.nasa.gov/what-is-gravity/en/ .
> G5: ba nơi ở ba châu lục, Việt Nam đứng giữa.

#### paragraph read_p2
text.en: A big tug-of-war team pulls harder than a small one. Everything pulls on everything else, and more stuff pulls harder. The amount of stuff in an object is its **mass**. Earth has more mass than the Moon, so it pulls harder.
text.vi: Một đội kéo co đông người kéo mạnh hơn một đội ít người. Mọi vật đều kéo mọi vật khác, và càng nhiều chất thì kéo càng mạnh. Lượng chất trong một vật là khối lượng của nó. Trái Đất có khối lượng lớn hơn Mặt Trăng, nên kéo mạnh hơn.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền vũ trụ chàm sẫm, không đúng tỉ lệ khoảng cách: Trái Đất (bộ mảnh chung) to bên trái, Mặt Trăng xám nhỏ bên phải, cỡ Mặt Trăng khoảng một phần tư bề ngang Trái Đất (gần đúng tỉ lệ cỡ). Không mũi tên, không chữ, không số, không dải quỹ đạo.
image.alt.en: A big Earth next to a much smaller Moon
image.alt.vi: Trái Đất to bên cạnh Mặt Trăng nhỏ hơn nhiều
> [CẦN KIỂM] (1) Mọi vật có khối lượng hút nhau; lực lớn hơn khi khối lượng lớn hơn (ở cùng khoảng cách). (2) Đường kính Mặt Trăng khoảng hai mươi bảy phần trăm đường kính Trái Đất; khối lượng khoảng một phần tám mươi mốt. Nguồn (chưa mở): NASA Space Place, như trên; NASA, "Moon Fact Sheet", https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html . Chữ cho trẻ không nói số. "More mass means a stronger pull" là ở cùng khoảng cách; Chơi so các vật theo cùng cách hiểu này (xem Chơi).

#### paragraph read_p3
text.en: A full school bag feels heavier than an empty one. Its **weight** is how hard gravity pulls it down. The Moon pulls about one sixth as hard as Earth. So on the Moon, you weigh less, and a jump goes higher.
text.vi: Cặp sách đầy thì nặng tay hơn cặp sách rỗng. Trọng lượng của nó cho biết trọng lực kéo nó xuống mạnh cỡ nào. Mặt Trăng kéo chỉ bằng khoảng một phần sáu Trái Đất. Vì vậy trên Mặt Trăng, em nhẹ hơn và nhảy cao hơn.
image.brief: [ảnh] Vết giày phi hành gia in rõ trên lớp bụi xám mịn của Mặt Trăng, chụp cận từ trên xuống chéo (ảnh Apollo của NASA, phạm vi công cộng); không người, không chân, không thiết bị, không chữ. Từ khoá tìm ảnh (EN): Apollo bootprint lunar soil
image.alt.en: A boot print in grey Moon dust
image.alt.vi: Vết giày in trên lớp bụi xám của Mặt Trăng
> [CẦN KIỂM] (1) Trọng lực trên mặt Mặt Trăng khoảng một phần sáu (không phẩy một sáu lăm) trên mặt Trái Đất. (2) "Nhảy cao gấp khoảng sáu lần" là gần đúng khi bỏ qua bộ đồ phi hành gia và lực chân như nhau. Nguồn (chưa mở): NASA, "Moon Fact Sheet" (surface gravity); NASA Space Place, "What Is Gravity?". Người duyệt chuyên môn xem câu nhảy cao.

#### think read_think_heavy
label.en: The heavy ball
label.vi: Quả bóng nặng
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nhìn ngang một sàn gỗ nhạt và tường kem: quả bóng to màu chàm sẫm (nặng) đã nằm trên sàn, quả bóng nhỏ màu vàng nhạt (nhẹ) còn lơ lửng giữa chừng. Không tay, không người, không chữ, không mũi tên. Ba lựa chọn Dừng lại nghĩ cùng khung, cùng hai quả bóng, chỉ khác vị trí.
image.alt.en: Heavy ball landed, light ball still falling
image.alt.vi: Bóng nặng đã chạm sàn, bóng nhẹ còn đang rơi

#### think read_think_same
label.en: Both together
label.vi: Cả hai cùng lúc
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khung: cả hai quả bóng cùng chạm sàn một lúc, nằm cạnh nhau. Không tay, không chữ, không mũi tên.
image.alt.en: Heavy and light balls landing side by side
image.alt.vi: Bóng nặng và bóng nhẹ chạm sàn cạnh nhau

#### think read_think_light
label.en: The light ball
label.vi: Quả bóng nhẹ
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khung: quả bóng nhỏ vàng nhạt đã nằm trên sàn, quả bóng to chàm sẫm còn lơ lửng giữa chừng. Không tay, không chữ, không mũi tên.
image.alt.en: Light ball landed, heavy ball still falling
image.alt.vi: Bóng nhẹ đã chạm sàn, bóng nặng còn đang rơi
> Ba hình là kết quả, không chấm; đoạn bốn cho câu trả lời.

#### paragraph read_p4
text.en: Do heavy things fall faster? Many people think so. Drop a heavy ball and a light ball together. They land at almost the same time! Air slows flat things like paper or a feather. With no air, all things fall at the same speed.
text.vi: Vật nặng có rơi nhanh hơn không? Nhiều người nghĩ vậy. Em thả cùng lúc một bóng nặng và một bóng nhẹ. Hai quả chạm đất gần như cùng lúc! Không khí cản những vật dẹt, như tờ giấy hay lông chim. Khi không có không khí, mọi vật rơi nhanh như nhau.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nhìn ngang trên nền tường kem: bên trái một quả bóng to chàm sẫm và một quả bóng nhỏ vàng nhạt rơi song song, mỗi quả có bốn bản nối nhau từ trên xuống (bản trên mờ nhất), các bản cách đều như nhau giữa hai quả (cùng tốc độ); bên phải một chiếc lông chim trắng có bốn bản nối nhau sát nhau hơn, lượn nhẹ (rơi chậm). Không mũi tên, không tay, không chữ, không số.
image.alt.en: Two balls falling side by side, a feather drifting slowly
image.alt.vi: Hai quả bóng rơi song song, chiếc lông chim lượn chậm
> [CẦN KIỂM] Bỏ qua sức cản không khí, mọi vật gần mặt đất rơi với cùng gia tốc (khoảng chín phẩy tám mét trên giây bình phương); hai quả bóng đặc cỡ vừa thả từ tầm cao một người chạm đất gần như cùng lúc. Nguồn (chưa mở): NASA Glenn Research Center, "Free Falling Object", https://www.grc.nasa.gov/www/k-12/airplane/ffall.html ; NASA Space Place, như trên. Ý sai `heavy_falls_faster` được nêu ở câu một và bác ở câu hai tới bốn; câu q5 bác lại trong tình huống mới.

#### paragraph read_p5
text.en: Gravity does not stop where the sky ends. It holds the Moon near Earth. Astronauts float because they fall around Earth with their station. Like a ball thrown very fast, the station keeps missing the ground. So gravity is why everything falls, near or far.
text.vi: Trọng lực không dừng lại ở nơi bầu trời kết thúc. Nó giữ Mặt Trăng ở gần Trái Đất. Phi hành gia lơ lửng vì họ cùng trạm rơi vòng quanh Trái Đất. Như quả bóng ném thật nhanh, trạm cứ rơi hụt mặt đất. Vì vậy trọng lực là lý do mọi vật rơi, dù gần hay xa.
image.brief: [ảnh] Trạm vũ trụ quốc tế chụp từ một tàu vũ trụ đang rời đi (NASA, phạm vi công cộng): trạm thấy trọn với các tấm pin mặt trời, phía dưới là mây và biển của Trái Đất. **Không thấy vùng Đông Nam Á, không thấy bờ biển có thể nhận ra**; không phi hành gia, không chữ đọc được (cờ, chữ trên thân trạm nhỏ đến mức không đọc được, hay chọn ảnh không thấy). Từ khoá tìm ảnh (EN): International Space Station above Earth NASA
image.alt.en: A space station high above Earth's clouds
image.alt.vi: Trạm vũ trụ bay cao trên mây của Trái Đất
fact.en: The space station falls all the way around Earth in about ninety minutes!
fact.vi: Trạm vũ trụ rơi vòng quanh hết Trái Đất trong khoảng chín mươi phút!
> [CẦN KIỂM] (1) Trạm vũ trụ quốc tế bay ở độ cao khoảng bốn trăm ki-lô-mét; trọng lực ở đó khoảng chín mươi phần trăm trên mặt đất. (2) Phi hành gia "không trọng lượng" vì cùng trạm rơi tự do quanh Trái Đất. (3) Một vòng quanh Trái Đất mất khoảng chín mươi hai phút. Nguồn (chưa mở): NASA, "What Is Microgravity?" (NASA Knows!), https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-microgravity-grades-5-8/ ; NASA, "International Space Station Facts and Figures". `fact` không trùng `fact` thẻ thưởng.
> K1: "gravity" ở câu đầu đã học ở đoạn một; câu đầu là điều bé đã biết (trọng lực ở xa bầu trời), không phải định nghĩa.
> [CẦN KIỂM] So sánh mới (vòng 2, K4): trạm vũ trụ như quả bóng ném ngang thật nhanh, cứ rơi hụt mặt đất vì Trái Đất cong (đại bác của Niu-tơn). Chữ cho trẻ chỉ nói "rơi hụt", chưa nói quỹ đạo; bài 3 giải.
> "It holds the Moon near Earth" chỉ nhắc ngắn; bài 3 dạy vì sao (quỹ đạo).

### new_words
id: 4380c7cd-5aa5-495a-9548-03193224f397
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: gravity, force, mass, weight

## Chơi

> Xếp trên trục `arrange_board` / `axis` (khớp `thinking_tool: spectrum`): sáu vật từ ít tới nhiều khối lượng, tức từ lực kéo yếu tới mạnh (ý chính hai). Ô một đặt sẵn (quả táo), bé đặt năm thẻ (trong bốn tới sáu). Chế độ `check_all`.
> Sáu thẻ là ảnh chụp thật (một kiểu hình, crop vuông một trên một): quả táo, con voi, ngọn núi, Mặt Trăng, Trái Đất, Mặt Trời. Thứ tự đúng theo khối lượng: táo < voi < núi < Mặt Trăng < Trái Đất < Mặt Trời.
> SK-133 (08/12): thẻ "hòn sỏi" đổi thành "quả táo" (key `arrange_pebble` → `arrange_apple`, slot `arrange_s1`), nên `version` 1 → 2. Lý do: nhãn "Pebble" bị máy đếm là từ khoá mới thứ năm (K14). Ảnh táo mới → designer.
> Trục so "lực kéo của chính vật đó" ở cùng một khoảng cách (cách hiểu của đoạn hai); không so lực bé cảm thấy (bé cảm thấy Trái Đất kéo mạnh nhất vì ở gần). `messages.start` và `feedback` nói "mass" để bé so bằng khối lượng.
> Bậc 1 theo lộ trình: một trục có hai nhãn đầu, có ô mốc, không số đo, sáu vật khác nhau rõ.

### arrange
id: 2216f912-383d-4f56-94d0-035220a7f5ce
type: arrange_board
version: 2
layout: axis
prompt.en: Which pulls harder? Order them from weakest to strongest pull.
prompt.vi: Vật nào kéo mạnh hơn? Em xếp từ lực kéo yếu nhất tới mạnh nhất nhé.
fixed: arrange_s1
axis.low.en: Weaker pull
axis.low.vi: Kéo yếu hơn
axis.high.en: Stronger pull
axis.high.vi: Kéo mạnh hơn
messages.start.en: The apple has the least mass. What comes next?
messages.start.vi: Quả táo có ít khối lượng nhất. Tiếp theo là gì?
messages.done.en: Yes! More mass means a stronger pull of gravity.
messages.done.vi: Đúng rồi! Khối lượng càng lớn, lực hút càng mạnh.

#### slot arrange_s1
answer: arrange_apple

#### slot arrange_s2
answer: arrange_elephant

#### slot arrange_s3
answer: arrange_mountain

#### slot arrange_s4
answer: arrange_moon

#### slot arrange_s5
answer: arrange_earth

#### slot arrange_s6
answer: arrange_sun

#### card arrange_apple
label.en: Apple
label.vi: Quả táo
image.brief: [ảnh] Một quả táo đỏ nguyên quả, còn cuống, đặt trên nền trắng trơn, chụp cận, không nhãn dán; không tay, không chữ. Thẻ vuông. Từ khoá tìm ảnh (EN): red apple white background. Ảnh đã chọn: Wikimedia Commons "Apple (1).jpg", Renee Comet (Viện Ung thư Quốc gia Mỹ), phạm vi công cộng. Thay ảnh hòn sỏi cũ (SK-133, để bỏ từ `pebble` khỏi nhãn thẻ).
image.alt.en: A single red apple
image.alt.vi: Một quả táo đỏ nguyên quả

#### card arrange_elephant
label.en: Elephant
label.vi: Con voi
image.brief: [ảnh] Một con voi trưởng thành đứng trên đồng cỏ khô, thấy trọn thân, chụp ngang; không người, không xe, không xích, không chữ. Thẻ vuông. Từ khoá tìm ảnh (EN): adult elephant standing savanna
image.alt.en: An elephant standing on dry grass
image.alt.vi: Con voi đứng trên đồng cỏ khô
feedback.en: An elephant has more mass than an apple, but far less than a mountain.
feedback.vi: Con voi có khối lượng lớn hơn quả táo, nhưng nhỏ hơn rất nhiều so với ngọn núi.

#### card arrange_mountain
label.en: Mountain
label.vi: Ngọn núi
image.brief: [ảnh] Một ngọn núi đá lớn đứng riêng, thấy trọn từ chân tới đỉnh, trời xanh; không nhà, không đường, không người, không chữ; không phải núi lửa đang phun. Thẻ vuông. Từ khoá tìm ảnh (EN): lone rocky mountain peak blue sky
image.alt.en: A big rocky mountain under a blue sky
image.alt.vi: Ngọn núi đá lớn dưới trời xanh
feedback.en: A mountain is huge, but it is tiny next to a whole moon.
feedback.vi: Ngọn núi rất to, nhưng rất nhỏ so với cả một mặt trăng.

#### card arrange_moon
label.en: The Moon
label.vi: Mặt Trăng
image.brief: [ảnh] Trăng tròn chụp qua kính thiên văn, thấy rõ các vùng tối sáng, nền đen (NASA, phạm vi công cộng); khác ảnh `w1` của bài 1 nếu được. Thẻ vuông. Từ khoá tìm ảnh (EN): full Moon telescope NASA
image.alt.en: The full Moon against a black sky
image.alt.vi: Trăng tròn trên nền trời đen
feedback.en: The Moon is a whole world, but it has less mass than Earth.
feedback.vi: Mặt Trăng là cả một thế giới, nhưng có khối lượng nhỏ hơn Trái Đất.

#### card arrange_earth
label.en: Earth
label.vi: Trái Đất
image.brief: Dùng lại hình `read_p5` ở bài `he-mat-troi-va-trong-luc/lam-sao-biet-trai-dat-tron`, cắt riêng bản vuông. Từ khoá tìm ảnh (EN): whole Earth from space DSCOVR Americas
image.alt.en: The whole round Earth seen from space
image.alt.vi: Cả quả Trái Đất tròn nhìn từ vũ trụ
feedback.en: Earth has more mass than the Moon. Is anything here bigger still?
feedback.vi: Trái Đất có khối lượng lớn hơn Mặt Trăng. Ở đây còn vật nào lớn hơn nữa không?

#### card arrange_sun
label.en: The Sun
label.vi: Mặt Trời
image.brief: [ảnh] Mặt Trời chụp bằng kính thiên văn vũ trụ (NASA SDO, phạm vi công cộng), đĩa tròn vàng cam thấy trọn trên nền đen; không chữ, không khung ngày giờ. Thẻ vuông. Từ khoá tìm ảnh (EN): Sun full disk SDO NASA
image.alt.en: The glowing Sun against a black sky
image.alt.vi: Mặt Trời rực sáng trên nền trời đen
feedback.en: The Sun has far more mass than Earth. Where does it belong?
feedback.vi: Mặt Trời có khối lượng lớn hơn Trái Đất rất nhiều. Nó nằm ở đâu?
> [CẦN KIỂM] Thứ tự khối lượng: voi (vài tấn) < núi (cỡ hàng tỉ tấn trở lên) < Mặt Trăng (khoảng bảy phẩy ba nhân mười mũ hai mươi hai ki-lô-gam) < Trái Đất (khoảng sáu nhân mười mũ hai mươi bốn) < Mặt Trời (khoảng hai nhân mười mũ ba mươi). Nguồn (chưa mở): NASA Sun, Earth, Moon Fact Sheets (nssdc.gsfc.nasa.gov/planetary/factsheet/).
> `feedback` nói cách so, không nói ô số mấy. `prompt` mười từ (hai câu), `start` chín từ, `done` chín từ; `feedback` dài nhất mười bốn từ (voi).

## Thí nghiệm

> Thí nghiệm "cuộc đua rơi": quyển sách và tờ giấy thả cùng lúc, ba lần (giấy phẳng, giấy vo tròn, giấy đặt trên sách). Nối thẳng đoạn bốn, câu q4, q5. Đồ dùng hai món, đều trong `material_ids` (`book`, `paper`). Không lửa, không dao, không điện lưới, không nước nóng, không đứng lên ghế. Người lớn đứng xem chỗ rơi (`adult.*` ở bước một và hai).
> Dự đoán và Quan sát hỏi phần bất ngờ nhất (bước ba: tờ giấy nằm trên sách). Kết quả ở nhà có thể khác (giấy to hơn sách thì mép giấy bị gió lật): bước ba nói "giấy nhỏ hơn bìa sách" ở nhãn đồ dùng; Giải thích nói điều thường thấy.

### exp
id: d990a961-d0bd-441c-85f4-787cce65dc4d
type: home_experiment
version: 1
minutes: 10
title.en: The falling race
title.vi: Cuộc đua rơi
goal.en: Find out why some things fall slowly.
goal.vi: Tìm hiểu vì sao có vật rơi chậm.
safety.en: Stand on the floor to drop things, and keep your toes clear of the book.
safety.vi: Đứng trên sàn nhà khi thả đồ, và để chân tránh xa chỗ quyển sách rơi.
predict.question.en: The paper lies flat on top of the book. What will it do when you drop the book?
predict.question.vi: Tờ giấy nằm phẳng trên quyển sách. Khi em thả quyển sách, tờ giấy sẽ thế nào?
observe.question.en: What did the paper on top of the book do?
observe.question.vi: Tờ giấy nằm trên quyển sách đã thế nào?
explanation.en: Gravity speeds up the book and the paper equally. Air pushes up on the flat paper, so on its own it falls slowly. Scrunched up or riding on the book, it meets little air. So it keeps up with the book.
explanation.vi: Trọng lực làm quyển sách và tờ giấy rơi nhanh dần như nhau. Không khí đẩy ngược lên tờ giấy phẳng, nên khi rơi một mình nó rơi chậm. Khi vo tròn hay nằm trên sách, nó gặp rất ít không khí. Vì vậy nó rơi kịp quyển sách.
> Giải thích bốn mươi mốt từ EN (giới hạn bốn mươi lăm). Câu dự đoán hai câu, tám và tám từ.
> [CẦN KIỂM] Tờ giấy nhỏ hơn bìa sách đặt trên sách rơi cùng sách vì sách chắn luồng không khí; giấy vo tròn rơi gần kịp sách thả từ tầm cao một người. Nguồn (chưa mở): NASA Glenn Research Center, "Air Resistance" / "Drag of a falling object", https://www.grc.nasa.gov/www/k-12/airplane/falling.html ; thí nghiệm phổ biến trong sách khoa học tiểu học (Royal Institution, "ExpeRimental" series). Người duyệt xem.

#### material exp_book
material_id: book
label.en: book (hardback)
label.vi: quyển sách (bìa cứng)

#### material exp_paper
material_id: paper
label.en: sheet of paper, smaller than the book
label.vi: tờ giấy nhỏ hơn bìa sách

#### predict exp_pred_together
label.en: It falls with the book
label.vi: Rơi cùng quyển sách
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nhìn ngang, nền tường kem, sàn gỗ nhạt: quyển sách bìa đỏ son nằm ngang đang rơi giữa chừng, tờ giấy trắng vẫn nằm sát trên bìa sách. Không tay, không người, không chữ trên bìa, không mũi tên. Ba hình Dự đoán cùng khung, cùng quyển sách ở cùng độ cao, chỉ khác tờ giấy.
image.alt.en: A falling book with the paper still on top
image.alt.vi: Quyển sách đang rơi, tờ giấy vẫn nằm trên
> Tờ giấy trên sách là tình huống của bước ba.

#### predict exp_pred_behind
label.en: It drifts down later
label.vi: Lượn xuống sau
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khung: quyển sách rơi giữa chừng, tờ giấy trắng tách ra lượn cao phía trên, hơi nghiêng. Không tay, không chữ, không mũi tên.
image.alt.en: A falling book, the paper drifting high above it
image.alt.vi: Quyển sách đang rơi, tờ giấy lượn cao phía trên

#### predict exp_pred_off
label.en: It slides off sideways
label.vi: Trượt ra một bên
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khung: quyển sách rơi giữa chừng, tờ giấy trắng trượt ra khỏi mép sách sang bên phải. Không tay, không chữ, không mũi tên.
image.alt.en: A falling book, the paper sliding off one side
image.alt.vi: Quyển sách đang rơi, tờ giấy trượt ra một bên

#### step exp_s1
text.en: Hold the book and the flat paper level, at the same height. Drop them together.
text.vi: Cầm quyển sách và tờ giấy phẳng nằm ngang, ở cùng độ cao. Thả cả hai cùng lúc.
adult.en: A grown-up watches which lands first.
adult.vi: Người lớn xem vật nào chạm sàn trước.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nhìn ngang: quyển sách bìa đỏ son và tờ giấy trắng phẳng treo cạnh nhau ở cùng độ cao, như vừa được thả; bên dưới là sàn gỗ nhạt. Không tay, không người, không chữ, không mũi tên.
image.alt.en: A book and a sheet of paper side by side
image.alt.vi: Quyển sách và tờ giấy phẳng ở cạnh nhau
> Bước một hai mươi mốt từ (mười lăm cộng sáu).

#### step exp_s2
text.en: Scrunch the paper into a tight ball. Drop it and the book together again.
text.vi: Vo tờ giấy thành một cục tròn chặt. Lại thả cục giấy và quyển sách cùng lúc.
adult.en: The grown-up watches the floor again.
adult.vi: Người lớn lại xem chỗ chạm sàn.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khung bước một: quyển sách bìa đỏ son và một cục giấy trắng vo tròn treo cạnh nhau ở cùng độ cao. Không tay, không chữ, không mũi tên.
image.alt.en: A book and a scrunched paper ball side by side
image.alt.vi: Quyển sách và cục giấy vo tròn ở cạnh nhau

#### step exp_s3
text.en: Flatten the paper and lay it on top of the book. Drop the book.
text.vi: Vuốt phẳng tờ giấy rồi đặt lên trên quyển sách. Thả quyển sách.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khung: quyển sách bìa đỏ son nằm ngang, một tờ giấy trắng nhỏ hơn bìa sách nằm phẳng trên bìa, trước lúc thả. Không tay, không chữ, không mũi tên.
image.alt.en: A flat sheet of paper on top of a book
image.alt.vi: Tờ giấy phẳng nằm trên quyển sách

#### step exp_s4
text.en: Compare your three drops. When did the paper keep up with the book?
text.vi: So sánh ba lần thả. Lần nào tờ giấy rơi kịp quyển sách?
image.brief: [hình vẽ] Giấy cắt style E (SK-102), ba khung nhỏ xếp ngang cùng một sàn gỗ: khung một tờ giấy phẳng còn lượn trên cao khi sách đã chạm sàn; khung hai cục giấy và sách cùng chạm sàn; khung ba giấy nằm trên sách cùng chạm sàn. Không tay, không chữ, không số, không mũi tên.
image.alt.en: Three drops of a book and paper, side by side
image.alt.vi: Ba lần thả sách và giấy, đặt cạnh nhau
> Hình bước bốn cho thấy kết quả thường thấy; bé đã quan sát xong ở bước một tới ba. Nếu PM thấy hình này làm lộ Quan sát thì đổi sang ba khung trống chỉ có sàn và quyển sách.

#### observe exp_obs_together
label.en: It fell with the book
label.vi: Rơi cùng quyển sách
image.brief: Dùng lại hình `exp_pred_together`.
image.alt.en: A falling book with the paper still on top
image.alt.vi: Quyển sách đang rơi, tờ giấy vẫn nằm trên

#### observe exp_obs_behind
label.en: It drifted down later
label.vi: Lượn xuống sau
image.brief: Dùng lại hình `exp_pred_behind`.
image.alt.en: A falling book, the paper drifting high above it
image.alt.vi: Quyển sách đang rơi, tờ giấy lượn cao phía trên

#### observe exp_obs_off
label.en: It slid off sideways
label.vi: Trượt ra một bên
image.brief: Dùng lại hình `exp_pred_off`.
image.alt.en: A falling book, the paper sliding off one side
image.alt.vi: Quyển sách đang rơi, tờ giấy trượt ra một bên

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Ba format: `fill_blank_bank` (q1), `true_false` (q2; q6 lời Na), `single_choice` bốn lựa chọn (q3, q4, q5). Hai câu misconception: q5 `heavy_falls_faster`, q6 `no_gravity_in_space`.
> Dãy format fbb, tf, sc, sc, sc, tf khác bài 1 (fbb, sc, mc, sc, sc, tf) và bài 3.
> Kiểu hình: q1 toàn ảnh ngoài trời; q2, q6 một ảnh NASA; q3, q5 toàn giấy cắt; q4 toàn ảnh vật trên nền trơn.

### q1
id: ab154b68-fc8c-4584-8692-b4392270c13d
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p1`.
image.alt.en: Balls falling towards Earth from four sides
image.alt.vi: Những quả bóng rơi về phía Trái Đất từ bốn phía
sentence.en: Any push or any pull is called a {1}.
sentence.vi: Mỗi cái đẩy hay cái kéo được gọi là một {1}.
answers: q1_force
hint.en: Think of a kite pulling on its string.
hint.vi: Em nghĩ tới con diều đang kéo sợi dây.
explanation_correct.en: Yes. Gravity pulls things down, so gravity is a force.
explanation_correct.vi: Đúng rồi. Trọng lực kéo mọi vật xuống, nên trọng lực là một lực.
explanation_wrong.en: The word is force. A kite pulls its string, and any pull is a force.
explanation_wrong.vi: Từ cần điền là lực. Con diều kéo dây, và mọi cái kéo đều là lực.
> K10: dựa trên đoạn một (cái đẩy hay cái kéo là một lực). Đây là câu "định nghĩa → tên" thứ nhất (tối đa hai, K11); q2 tới q6 không có câu nào cùng dạng.
> Câu Từ mới (SK-047): ô trống là từ core `force`; câu không chứa gốc từ. Bốn thẻ là danh từ, cùng là ảnh ngoài trời; `q1_horizon`, `q1_shadow` mượn ảnh bài 1 (khác bài, khác lượt). Hình câu hỏi app ẩn.

#### bank q1_force
label.en: force
label.vi: lực
image.brief: [ảnh] Một chuỗi diều nối trên một sợi dây bay cao giữa trời xanh, sợi dây căng thẳng chạy xuống ra khỏi mép ảnh (diều đang kéo dây); không tay, không người, không chữ trên diều. Từ `force` dùng lại. Từ khoá tìm ảnh (EN): kite flying string taut blue sky
image.alt.en: A line of kites pulling hard on a string
image.alt.vi: Chuỗi diều kéo căng sợi dây

#### bank q1_mass
label.en: mass
label.vi: khối lượng
feedback.en: Mass is the amount of stuff, so it is not a push or pull.
feedback.vi: Khối lượng là một vật có nhiều hay ít chất, nên nó không phải cái đẩy hay cái kéo.
image.brief: [ảnh] Một tảng đá rất lớn nằm riêng trên đồng cỏ, thấy trọn; không người, không chữ, không vật nhân tạo. Từ `mass` dùng lại. Từ khoá tìm ảnh (EN): huge boulder alone in meadow
image.alt.en: A huge boulder sitting in a meadow
image.alt.vi: Tảng đá khổng lồ nằm giữa đồng cỏ

#### bank q1_horizon
label.en: horizon
label.vi: đường chân trời
feedback.en: The horizon is where sea and sky seem to meet. It is not a pull.
feedback.vi: Đường chân trời là nơi trời và biển như chạm nhau, nên nó không phải cái kéo.
image.brief: Dùng lại hình `q1_horizon` ở bài `he-mat-troi-va-trong-luc/lam-sao-biet-trai-dat-tron`. Từ khoá tìm ảnh (EN): calm sea horizon line
image.alt.en: A calm sea meeting the sky
image.alt.vi: Biển lặng giao với bầu trời

#### bank q1_shadow
label.en: shadow
label.vi: cái bóng
feedback.en: A shadow is dark where light is blocked, so it does not push or pull.
feedback.vi: Cái bóng tối ở chỗ ánh sáng bị chắn, nên nó không đẩy hay kéo.
image.brief: Dùng lại hình `q1_shadow` ở bài `he-mat-troi-va-trong-luc/lam-sao-biet-trai-dat-tron`. Từ khoá tìm ảnh (EN): tree shadow on grass sunny
image.alt.en: A tree's long shadow on the grass
image.alt.vi: Bóng cây đổ dài trên bãi cỏ

### q2
id: 26ec124f-2b58-4235-b0a5-be97fd4c60e5
format: true_false
version: 1
dok: 2
prompt.en: You would weigh less on the Moon than on Earth.
prompt.vi: Trên Mặt Trăng, em sẽ có trọng lượng nhỏ hơn trên Trái Đất.
image.brief: Dùng lại hình `read_p3`. Từ khoá tìm ảnh (EN): Apollo bootprint lunar soil
image.alt.en: A boot print in grey Moon dust
image.alt.vi: Vết giày in trên lớp bụi xám của Mặt Trăng
answer: true
hint.en: Which has more stuff in it, Earth or the Moon?
hint.vi: Em nghĩ xem Trái Đất hay Mặt Trăng có nhiều chất hơn.
explanation_correct.en: Yes. The Moon has less mass, so it pulls less and you weigh less.
explanation_correct.vi: Đúng rồi. Mặt Trăng có ít khối lượng hơn Trái Đất, nên kéo em yếu hơn và em nhẹ hơn.
explanation_wrong.en: It is true. The Moon pulls you less than Earth does, so your weight is smaller.
explanation_wrong.vi: Câu này đúng. Mặt Trăng kéo em yếu hơn Trái Đất, nên ở đó trọng lượng của em nhỏ hơn.
feedback_false.en: The Moon has less mass, so it pulls on you more weakly.
feedback_false.vi: Mặt Trăng có khối lượng nhỏ hơn, nên kéo em yếu hơn.
> K10: dựa trên đoạn hai (Trái Đất nhiều khối lượng hơn Mặt Trăng, kéo mạnh hơn) và đoạn ba (trọng lượng, Mặt Trăng kéo yếu hơn). DOK 2: nối đoạn hai (khối lượng nhỏ, kéo yếu) với đoạn ba (trọng lượng). Bé đọc đoạn ba có nói "one sixth"; câu hỏi dùng chữ "weigh" (động từ), bé phải hiểu weigh là trọng lượng.

### q3
id: c4ea3672-51aa-4f8f-acb8-d94d960a1683
format: single_choice
version: 1
dok: 2
prompt.en: A girl in Australia drops her ball. Which way does it fall?
prompt.vi: Một bạn gái ở nước Úc làm rơi quả bóng. Quả bóng rơi về hướng nào?
image.brief: [hình vẽ] Giấy cắt style E (SK-102), Trái Đất (bộ mảnh chung) giữa nền vũ trụ chàm sẫm, một chấm đỏ son nhỏ ở phía dưới của quả cầu đánh dấu "chỗ bạn ấy đứng". Không người, không bóng, không mũi tên, không chữ, không bản đồ.
image.alt.en: Earth with a red dot on its lower side
image.alt.vi: Trái Đất có một chấm đỏ ở phía dưới
hint.en: Think about why people in Australia do not fall off Earth.
hint.vi: Em nghĩ xem vì sao người ở nước Úc không rơi khỏi Trái Đất.
explanation_correct.en: Yes. Gravity pulls towards Earth's centre in every country, so down is the same everywhere.
explanation_correct.vi: Đúng rồi. Ở nước nào trọng lực cũng kéo về tâm Trái Đất, nên phía dưới đâu cũng giống nhau.
explanation_wrong.en: The ball falls to Earth's centre, because down means that way everywhere.
explanation_wrong.vi: Quả bóng rơi về phía tâm Trái Đất, vì ở nước nào phía dưới cũng là hướng ấy.
> K10: dựa trên đoạn một (Ca-na-đa, Việt Nam, nước Úc: hướng xuống luôn về tâm Trái Đất). DOK 2: áp đoạn một vào một chỗ ở "phía dưới" quả cầu (bé hay nghĩ "xuống" là xuống dưới trang giấy). Bốn lựa chọn cùng sơ đồ Trái Đất với chấm đỏ, chỉ khác đường đi của quả bóng (ba bản nối nhau, bản đầu mờ nhất). Hình câu hỏi app ẩn; `alt` không nói hướng rơi.

#### option q3_centre
correct: true
label.en: Towards the centre of Earth
label.vi: Về phía tâm Trái Đất
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng sơ đồ câu hỏi: từ chấm đỏ ở phía dưới quả cầu, quả bóng vàng nhỏ có ba bản nối nhau đi **lên trang**, về phía mặt đất của quả cầu (bản xa quả cầu mờ nhất, bản sát mặt đất đậm nhất). Không mũi tên, không chữ. Bốn lựa chọn cùng khung.
image.alt.en: A ball falling up the page onto Earth's lower side
image.alt.vi: Quả bóng rơi ngược lên trang, về mặt dưới Trái Đất

#### option q3_space
correct: false
feedback.en: Gravity pulls things towards Earth, on every side of it.
feedback.vi: Trọng lực kéo mọi vật về phía Trái Đất, ở mọi phía của nó.
label.en: Away into space
label.vi: Bay ra ngoài vũ trụ
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng sơ đồ: quả bóng có ba bản nối nhau đi **xuống trang**, rời xa quả cầu ra vũ trụ (bản sát quả cầu mờ nhất). Không mũi tên, không chữ.
image.alt.en: A ball moving down the page, away from Earth
image.alt.vi: Quả bóng đi xuống trang, rời xa Trái Đất

#### option q3_north
correct: false
feedback.en: Gravity does not pull things north. It pulls towards Earth's centre.
feedback.vi: Trọng lực không kéo về phía bắc. Nó kéo về tâm Trái Đất.
label.en: Towards the North Pole
label.vi: Về phía cực Bắc
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng sơ đồ: quả bóng có ba bản nối nhau trượt vòng theo mép quả cầu, đi về phía đỉnh trên của quả cầu. Không mũi tên, không chữ.
image.alt.en: A ball sliding around Earth towards the top
image.alt.vi: Quả bóng trượt vòng quanh Trái Đất lên phía trên

#### option q3_still
correct: false
feedback.en: Earth's gravity pulls the ball, so it cannot hang still in the air.
feedback.vi: Trọng lực Trái Đất kéo quả bóng, nên nó không đứng yên giữa không trung được.
label.en: It stays floating
label.vi: Lơ lửng tại chỗ
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng sơ đồ: chỉ một quả bóng vàng đứng yên cách chấm đỏ một khoảng nhỏ, không có bản mờ. Không mũi tên, không chữ.
image.alt.en: A ball hanging still near Earth
image.alt.vi: Quả bóng đứng yên gần Trái Đất

### q4
id: 9448f7a2-5d7b-4895-9a8f-492d20e85497
format: single_choice
version: 1
dok: 2
prompt.en: You drop each of these from the same height. Which lands last?
prompt.vi: Em thả từng vật này từ cùng một độ cao. Vật nào chạm sàn sau cùng?
image.brief: Dùng lại hình `exp_s1`.
image.alt.en: A book and a sheet of paper side by side
image.alt.vi: Quyển sách và tờ giấy phẳng ở cạnh nhau
hint.en: Which one has the most flat surface for the air to push on?
hint.vi: Vật nào có mặt phẳng rộng nhất để không khí đẩy vào?
explanation_correct.en: Yes. A wide, flat sheet catches more air than a ball, so it falls slowest.
explanation_correct.vi: Đúng rồi. Tờ giấy rộng và phẳng hứng nhiều không khí hơn quả bóng, nên rơi chậm nhất.
explanation_wrong.en: The answer is the flat sheet. Its wide shape catches more air, so air slows it most.
explanation_wrong.vi: Đáp án là tờ giấy phẳng. Hình rộng của nó hứng nhiều không khí, nên không khí cản nó nhiều nhất.
> K10: dựa trên đoạn bốn (không khí cản vật dẹt như tờ giấy; không có không khí thì mọi vật rơi như nhau) và thí nghiệm (giấy vo tròn rơi kịp sách). DOK 2: áp đoạn bốn và thí nghiệm vào bốn vật mới. Bốn lựa chọn là hình vẽ giấy cắt cùng kiểu, cùng nền trơn (designer 02/12 lượt 6: không tìm được bốn ảnh cùng nền, cùng ánh sáng, luật khung 8). Hình câu hỏi app ẩn.

#### option q4_sheet
correct: true
label.en: A flat sheet of paper
label.vi: Tờ giấy phẳng
image.brief: [hình vẽ] Giấy cắt style E (SK-102), một tờ giấy trắng phẳng đặt nghiêng nhẹ trên nền trơn, thấy rõ mép giấy; không chữ, không dòng kẻ, không tay. Bốn hình q4 cùng nền, cùng cỡ vật.
image.alt.en: A blank sheet of white paper
image.alt.vi: Một tờ giấy trắng phẳng

#### option q4_crumpled
correct: false
feedback.en: Scrunched up, the paper meets little air, so it falls fast.
feedback.vi: Khi vo tròn, tờ giấy gặp ít không khí, nên rơi nhanh.
label.en: A scrunched-up paper ball
label.vi: Cục giấy vo tròn
image.brief: [hình vẽ] Giấy cắt style E (SK-102), một cục giấy trắng vo tròn trên nền trơn như `q4_sheet`; không chữ, không tay.
image.alt.en: A crumpled ball of white paper
image.alt.vi: Một cục giấy trắng vo tròn

#### option q4_pebble
correct: false
feedback.en: A small, heavy pebble pushes through the air easily.
feedback.vi: Hòn sỏi nhỏ mà nặng xuyên qua không khí dễ dàng.
label.en: A pebble
label.vi: Hòn sỏi
image.brief: [hình vẽ] Giấy cắt style E (SK-102), một hòn sỏi nhẵn trên nền trơn như `q4_sheet`; không chữ, không tay.
image.alt.en: A small smooth stone
image.alt.vi: Một viên đá nhỏ nhẵn

#### option q4_apple
correct: false
feedback.en: An apple is round and solid, so air hardly slows it.
feedback.vi: Quả táo tròn và đặc, nên không khí gần như không cản được.
label.en: An apple
label.vi: Quả táo
image.brief: [hình vẽ] Giấy cắt style E (SK-102), một quả táo đỏ trên nền trơn như `q4_sheet`, không nhãn dán; không chữ, không tay.
image.alt.en: A red apple
image.alt.vi: Một quả táo đỏ

### q5
id: 684a2b82-14df-480c-a1e7-3c2507c9f96d
format: single_choice
version: 1
dok: 3
misconception: heavy_falls_faster
prompt.en: There is no air on the Moon. A hammer and a feather are dropped together. What happens?
prompt.vi: Trên Mặt Trăng không có không khí. Thả cùng lúc một cái búa và một chiếc lông chim. Điều gì xảy ra?
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Two balls falling side by side, a feather drifting slowly
image.alt.vi: Hai quả bóng rơi song song, chiếc lông chim lượn chậm
hint.en: What slows a feather on Earth? Is it there on the Moon?
hint.vi: Trên Trái Đất, điều gì làm lông chim rơi chậm? Trên Mặt Trăng có điều đó không?
explanation_correct.en: Yes. Nothing slows the feather on the Moon, so both fall at the same speed.
explanation_correct.vi: Đúng rồi. Trên Mặt Trăng không gì cản lông chim, nên cả hai rơi nhanh như nhau.
explanation_wrong.en: They land together, because the Moon has no air to slow the feather.
explanation_wrong.vi: Hai vật chạm đất cùng lúc, vì trên Mặt Trăng không có không khí giữ lông chim lại.
> K10: dựa trên đoạn bốn (không có không khí thì mọi vật rơi như nhau) và đoạn ba, năm (Mặt Trăng kéo vật xuống). DOK 3: tình huống mới (Mặt Trăng, không khí), bé phải ghép đoạn bốn (không khí làm khác) với đoạn hai, ba (Mặt Trăng vẫn có trọng lực). Lựa chọn `q5_hammer` là ý sai `heavy_falls_faster`; `q5_floats` chạm ý sai "Mặt Trăng không có trọng lực". Hình câu hỏi app ẩn; `alt` không nói đáp án. Thẻ thưởng kể chuyện thật này sau Quiz.

#### option q5_together
correct: true
label.en: They land at the same time
label.vi: Chạm đất cùng lúc
image.brief: [hình vẽ] Giấy cắt style E (SK-102), mặt đất Mặt Trăng xám có vài hố nhỏ, trời đen: một cái búa và một chiếc lông chim trắng nằm cạnh nhau trên mặt đất. Không người, không tay, không chữ, không mũi tên. Bốn lựa chọn cùng khung, cùng búa, cùng lông.
image.alt.en: A hammer and a feather lying side by side
image.alt.vi: Cái búa và chiếc lông chim nằm cạnh nhau

#### option q5_hammer
correct: false
feedback.en: Gravity speeds up heavy and light things equally. Only air holds a feather back.
feedback.vi: Trọng lực làm vật nặng và vật nhẹ rơi như nhau. Chỉ không khí mới giữ lông chim lại.
label.en: The hammer lands first
label.vi: Búa chạm đất trước
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khung: cái búa đã nằm trên mặt đất, chiếc lông chim còn ở giữa chừng trên cao. Không chữ, không mũi tên.
image.alt.en: Hammer on the ground, feather still in the air
image.alt.vi: Búa đã chạm đất, lông chim còn trên cao

#### option q5_floats
correct: false
feedback.en: The Moon has gravity too. It pulls the feather down.
feedback.vi: Mặt Trăng cũng có trọng lực. Nó kéo lông chim xuống.
label.en: The feather floats away
label.vi: Lông chim bay lơ lửng đi mất
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khung: cái búa đã nằm trên mặt đất, chiếc lông chim bay lên cao gần mép trên khung. Không chữ, không mũi tên.
image.alt.en: A feather floating high above the ground
image.alt.vi: Lông chim bay lơ lửng trên cao

#### option q5_neither
correct: false
feedback.en: The Moon's pull is weaker than Earth's, but it still pulls things down.
feedback.vi: Lực kéo của Mặt Trăng yếu hơn Trái Đất, nhưng vẫn kéo mọi vật xuống.
label.en: Neither one falls
label.vi: Không vật nào rơi
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khung: cái búa và chiếc lông chim cùng lơ lửng giữa chừng, đứng yên trên mặt đất. Không chữ, không mũi tên.
image.alt.en: A hammer and a feather both hanging in the air
image.alt.vi: Búa và lông chim cùng treo lơ lửng
> [CẦN KIỂM] Chuyện thật: ngày hai tháng Tám năm một nghìn chín trăm bảy mươi mốt, trên Mặt Trăng, một phi hành gia Apollo mười lăm thả cùng lúc một cái búa và một chiếc lông chim ưng; chúng chạm đất cùng lúc. Nguồn (chưa mở): NASA NSSDCA, "The Apollo 15 Hammer-Feather Drop", https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo_15_feather_drop.html .

### q6
id: d62a2022-d89e-4b53-b5e5-8dc859a6cd2d
format: true_false
version: 1
dok: 3
misconception: no_gravity_in_space
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Astronauts float in the space station because there is no gravity in space.
statement.vi: Phi hành gia lơ lửng trong trạm vũ trụ vì ngoài vũ trụ không có trọng lực.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `read_p5`. Từ khoá tìm ảnh (EN): International Space Station above Earth NASA
image.alt.en: A space station high above Earth's clouds
image.alt.vi: Trạm vũ trụ bay cao trên mây của Trái Đất
hint.en: Think about what keeps the Moon near Earth.
hint.vi: Em nghĩ xem điều gì giữ Mặt Trăng ở gần Trái Đất.
explanation_correct.en: Gravity still pulls the astronauts. They and the station keep falling, so they float.
explanation_correct.vi: Trọng lực vẫn kéo phi hành gia. Họ và trạm cứ rơi mãi, nên họ lơ lửng.
explanation_wrong.en: Gravity still holds the Moon near Earth, so it pulls the astronauts too.
explanation_wrong.vi: Trọng lực vẫn giữ Mặt Trăng ở gần Trái Đất, nên nó cũng kéo phi hành gia.
feedback_true.en: If space had no gravity, the Moon would drift away from Earth.
feedback_true.vi: Nếu vũ trụ không có trọng lực, Mặt Trăng đã trôi xa khỏi Trái Đất.
> K10: dựa trên đoạn năm (trọng lực vươn xa vào vũ trụ, giữ Mặt Trăng; phi hành gia lơ lửng vì rơi quanh Trái Đất). DOK 3: bắt lỗi lời Na (ý sai `no_gravity_in_space`). Gợi ý trỏ một bằng chứng (Mặt Trăng ở gần), không trỏ câu phán quyết của đoạn năm. `explanation_correct` hai câu, sáu và chín từ, đứng một mình được (thẻ ôn).

## Câu hỏi mở

> Câu "Vì sao…" (DOK 3), nối ý chính hai (khối lượng, lực kéo) với đoạn ba (trọng lượng). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: e3fbbd83-b9c2-4e25-8cbb-a3efd4f62bc9
type: open_response
version: 1
dok: 3
prompt.en: Why can you jump much higher on the Moon than on Earth?
prompt.vi: Vì sao trên Mặt Trăng em nhảy cao hơn trên Trái Đất nhiều?
image.brief: [hình vẽ] Giấy cắt style E (SK-102), hai khung cạnh nhau cùng cỡ: khung trái mặt đất cỏ xanh dưới trời xanh, khung phải mặt đất Mặt Trăng xám dưới trời đen; ở mỗi khung một quả bóng đỏ son nảy lên thành một vòng cung bằng năm bản nối nhau, vòng cung khung phải cao gấp mấy lần khung trái. Không người, không chữ, không số, không mũi tên, không dấu hỏi.
image.alt.en: A ball bouncing low on Earth, high on the Moon
image.alt.vi: Quả bóng nảy thấp trên Trái Đất, nảy cao trên Mặt Trăng
hints.1.en: Think about how big the Moon is next to Earth.
hints.1.vi: Em nghĩ xem Mặt Trăng to cỡ nào so với Trái Đất.
hints.2.en: Think about how hard each world pulls you down.
hints.2.vi: Em nghĩ xem mỗi nơi kéo em xuống mạnh cỡ nào.
sample.en: The Moon has much less mass than Earth, so its pull is weaker. You weigh less there. The same jump carries you much higher.
sample.vi: Mặt Trăng có khối lượng nhỏ hơn Trái Đất nhiều, nên lực kéo yếu hơn. Ở đó em nhẹ hơn. Cùng một cú nhảy đưa em lên cao hơn nhiều.
> K10: dựa trên đoạn hai (Mặt Trăng ít khối lượng, kéo yếu hơn) và đoạn ba (trên Mặt Trăng em nhẹ hơn, cú nhảy cao hơn). Câu hỏi mười hai từ; câu mẫu hai mươi bốn từ (giới hạn bốn mươi). Hình là quả bóng (không vẽ người), hai vòng cung là điều bé thấy, không phải lý do.

#### point open_less_mass
text.en: The Moon has less mass
text.vi: Mặt Trăng ít khối lượng hơn

#### point open_weaker_pull
text.en: Weaker pull, smaller weight
text.vi: Kéo yếu hơn, nhẹ hơn

#### point open_same_jump
text.en: Same jump goes higher
text.vi: Cùng cú nhảy, lên cao hơn

## Từ vựng

> Bốn từ core (gravity, force, mass, weight; Scientist ba tới năm), không từ thêm. Bốn từ, trong khoảng bốn tới tám. Cả bốn in đậm một lần ở phần Đọc. `mass` và `weight` đi cặp: VI giữ "khối lượng" và "trọng lượng" để bé không lẫn.

### gravity
id: 7d964fde-1144-4f23-8ab2-b6c792a741a8
tier: core
term.en: gravity
term.vi: trọng lực
example.en: Gravity pulls a falling apple to the ground.
example.vi: Trọng lực kéo quả táo rơi xuống đất.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: Balls falling towards Earth from four sides
image.alt.vi: Những quả bóng rơi về phía Trái Đất từ bốn phía

### force
id: d469d9e9-84f4-422b-970b-39b15ed62aa4
tier: core
term.en: force
term.vi: lực
example.en: The wind puts a strong force on the kite.
example.vi: Gió tác dụng một lực mạnh lên con diều.
image.brief: Dùng lại hình `q1_force`.
image.alt.en: A line of kites pulling hard on a string
image.alt.vi: Chuỗi diều kéo căng sợi dây

### mass
id: 136d3497-5156-4623-952a-7387ca9daa1a
tier: core
term.en: mass
term.vi: khối lượng
example.en: A big rock has a lot of mass.
example.vi: Một tảng đá lớn có khối lượng lớn.
image.brief: Dùng lại hình `q1_mass`.
image.alt.en: A huge boulder sitting in a meadow
image.alt.vi: Tảng đá khổng lồ nằm giữa đồng cỏ

### weight
id: c768c7ad-e7c7-418b-a86a-9e8e4b4ef3f0
tier: core
term.en: weight
term.vi: trọng lượng
example.en: Your weight is smaller on the Moon.
example.vi: Trên Mặt Trăng, trọng lượng của em nhỏ hơn.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A boot print in grey Moon dust
image.alt.vi: Vết giày in trên lớp bụi xám của Mặt Trăng

> SK-133 (08/12): bỏ khối từ `astronaut` (id `2b7c6984-c2f8-4583-8e72-e1d2558b87f6`, tier extra) để K14 còn bốn; "astronaut" vẫn xuất hiện ở đoạn năm, q6, thẻ thưởng như từ thường, không in đậm. Nếu bài khác tham chiếu `astronaut` thì dev báo.

## Thưởng

### hammer_feather
id: 7ff5a365-c7bc-4e2a-ac48-810883185039
set: solar_system
rarity: rare
name.en: Hammer and feather
name.vi: Cái búa và chiếc lông chim
tag.en: A famous drop on the Moon
tag.vi: Lần thả đồ nổi tiếng trên Mặt Trăng
fact.en: In 1971, an astronaut dropped a hammer and a feather on the Moon. They landed together!
fact.vi: Năm một nghìn chín trăm bảy mươi mốt, một phi hành gia thả cái búa và chiếc lông chim trên Mặt Trăng. Chúng chạm đất cùng lúc!
image.brief: [hình vẽ] Giấy cắt style E (SK-102), thẻ vuông: mặt đất Mặt Trăng xám có vài hố nhỏ, trời đen có Trái Đất nhỏ (bộ mảnh chung) ở góc trên; giữa khung một cái búa và một chiếc lông chim ưng nâu đang rơi song song ở cùng độ cao. Không người, không tay, không chữ, không mũi tên. Khác `q5_together` (đang rơi, có Trái Đất trên trời). Không dùng ảnh Apollo vì ảnh có phi hành gia làm chủ thể (luật ảnh 9).
image.alt.en: A hammer and feather falling side by side
image.alt.vi: Cái búa và lông chim rơi song song trên Mặt Trăng
> [CẦN KIỂM] Như dòng kiểm ở câu q5 (Apollo mười lăm, hai tháng Tám năm một nghìn chín trăm bảy mươi mốt). Thẻ đến sau Quiz nên không lộ câu q5; `fact` không trùng `fact` đoạn năm. `rarity: rare` vì là chuyện thật nổi tiếng (như thẻ nhật thực của Discoverer); PM đổi nếu cần.

## Ghi chú cho hoạ sĩ

- **Ngoại lệ Trái Đất từ vũ trụ:** `read_p1`, `read_p2`, câu và bốn lựa chọn q3, thẻ thưởng vẽ Trái Đất theo bộ mảnh chung của Discoverer #7 (pm nới sang Scientist mạch Trái Đất và bầu trời). Ảnh thật `read_p5` (trạm vũ trụ) không thấy vùng Đông Nam Á, không bờ biển nhận ra được.
- **Giấy cắt style E, không mũi tên, không chữ, không số.** Chuyển động vẽ bằng nhiều bản nối nhau, bản trước mờ hơn (q3, `read_p1`, `read_p4`, câu hỏi mở).
- **Chuỗi, cặp cùng cảnh (luật khung 8):** ba lựa chọn Dừng lại nghĩ cùng khung, cùng hai quả bóng; ba hình Dự đoán cùng khung, cùng quyển sách ở cùng độ cao; bước một tới ba cùng khung; bốn lựa chọn q3 cùng sơ đồ; bốn lựa chọn q5 cùng khung Mặt Trăng; bốn hình vẽ q4 cùng nền trơn, cùng cỡ vật.
- **Thí nghiệm:** không vẽ tay; sách và giấy "treo" như vừa được thả. Bìa sách đỏ son trơn, không chữ. Icon đồ dùng `book`, `paper` lấy từ thư viện chung.
- **Ảnh thật cần tìm: chín** (đoạn ba vết giày, đoạn năm trạm vũ trụ; năm thẻ Chơi: táo (mới, thay sỏi), voi, núi, Mặt Trăng, Mặt Trời; hai thẻ từ q1: diều, tảng đá). Bốn lựa chọn q4 đã chuyển sang hình vẽ (designer 02/12 lượt 6). Mượn từ bài 1, không tìm mới: `arrange_earth` (`read_p5`), `q1_horizon`, `q1_shadow`, `w1` (câu w2).
- **Hình vẽ mới (giấy cắt): hai mươi tám** (`read_p1`, `read_p2`, `read_p4`; ba `think`; ba Dự đoán; bốn bước; hình câu q3 và bốn lựa chọn q3; bốn lựa chọn q4; bốn lựa chọn q5; hình câu hỏi mở; thẻ thưởng). Mượn từ bài 1: `arrange_low` (w1).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu q1 (ẩn), từ `gravity` | 3 |
| `read_p3` | đoạn ba, hình câu q2 (hiện), từ `weight` | 3 |
| `read_p4` | đoạn bốn, hình câu q5 (ẩn) | 2 |
| `read_p5` | đoạn năm, hình câu q6 (hiện) | 2 |
| `exp_s1` | bước một, hình câu q4 (ẩn) | 2 |
| `exp_pred_*` | Dự đoán, Quan sát (cùng key đuôi) | 2 mỗi ảnh |
| `q1_force`, `q1_mass` | thẻ từ q1, từ vựng cùng tên | 2 mỗi ảnh |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: `arrange_low` bài 1 (w1), `w1` bài 1 (w2), bốn thẻ q1, `read_p3` (q2), bốn lựa chọn q3, bốn lựa chọn q4, bốn lựa chọn q5, `read_p5` (q6). Không ảnh nào hiện hai lần.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` ×2 (`recall_from.lesson` bài 1: chạy `ids` cho bài 1 trước). Đọc: `read_passage` (`read`, năm đoạn, `stop.after: 3`, ba `think`, một `fact` ở đoạn năm, bốn từ in đậm: force, gravity, mass, weight), `word_list` (`new_words`, bốn từ core; không còn khối từ `astronaut`). Chơi: `arrange_board` `axis` (sáu ô, `fixed: arrange_s1`, năm thẻ bé đặt, `axis.low/high`). Thí nghiệm: `home_experiment` (hai đồ dùng `book`, `paper`; ba Dự đoán; bốn bước, `adult.*` ở bước một, hai; ba Quan sát). Quiz: `fill_blank_bank`, `true_false` ×2 (q6 lời Na), `single_choice` ×3. DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `hammer_feather` (`rare`).
- **Tham chiếu:** `misconception: heavy_falls_faster` (q5), `no_gravity_in_space` (q6) → `_topic.md` (thêm 02/12, `id` trống). Ảnh mượn từ bài 1: `arrange_low`, `w1`, `read_p5`, `q1_horizon`, `q1_shadow`.
- **Số từ (đếm tay 08/12, máy đếm lại):** năm đoạn 39 · 41 · 41 · 43 · 38 = 202; ký tự EN dài nhất khoảng 230 (đoạn hai), VI dài nhất khoảng 235 (đoạn hai); câu EN dài nhất trong Đọc 12 từ (đoạn một, `So gravity is a force` câu cuối); câu Dừng lại nghĩ 11; mục tiêu thí nghiệm 7; bước dài nhất 21 (bước một, gồm `adult`); giải thích 41; câu hỏi mở 12; câu mẫu 24; ý dài nhất 5. Câu EN dài nhất 15 từ (`safety`).
- **An toàn (tự rà):** đồ dùng không có chữ cấm; không nếm, ngửi, ăn; không chụp, quay, gửi; không đứng lên ghế (câu `safety`). Không có kéo nên không cần `adult` riêng cho kéo.
- **Giọng đọc:** VI không chữ số; nghe thử "một phần sáu", "chín mươi phút", "Ca-na-đa", "năm một nghìn chín trăm bảy mươi mốt" (thẻ thưởng). EN nghe thử "1971", "astronauts", "one sixth", "scrunched".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** gravity, force, mass, weight, astronaut, space station, centre, tug-of-war, pebble, scrunch, hardback, feather, hammer, boulder, meadow, kite, sideways, drift.
