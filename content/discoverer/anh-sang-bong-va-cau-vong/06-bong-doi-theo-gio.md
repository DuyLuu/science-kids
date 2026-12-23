---
id: 58c50fd7-e071-4cc4-b14a-ee77100d48dd
topic: anh-sang-bong-va-cau-vong
slug: bong-doi-theo-gio
order: 6
stage: core
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
thinking_tool: feedback_loop
---

## Tiêu đề
en: Shadows change during the day
vi: Bóng đổi theo giờ
> Khớp từng chữ danh mục (`content/syllabus.json`, key `introduction-to-light-and-shadows`, bài 6).

## Mục tiêu
en: I can explain how shadows change as the Sun moves.
vi: Em giải thích được bóng thay đổi thế nào khi Mặt Trời di chuyển.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-096, ngày 03/12/2026. Mọi dòng `id:` để trống.
> Lesson Oak *shadow-size-plan*, *-do*, *-review* (chỉ lấy mục tiêu). Góc tự nhiên: bóng cây, bóng con vật trong một ngày; không đo bằng thước, không cắm que (G1, G3).
> Nói "Mặt Trời **như** đi ngang trời" (nối *Hệ Mặt Trời* bài 1). Không bảo bé nhìn lên tìm Mặt Trời; vị trí Mặt Trời suy từ bóng.
> Không dạy: bóng đổi theo mùa, theo vĩ độ (Scientist #3), chỉ một `fact` và thẻ thưởng nhắc nhẹ.

## Ý chính
1.en: The Sun seems to move across the sky each day.
1.vi: Mỗi ngày, Mặt Trời như đi ngang qua bầu trời.
2.en: When the Sun is low, shadows are long.
2.vi: Khi Mặt Trời ở thấp, bóng dài.
3.en: When the Sun is high, shadows are short.
3.vi: Khi Mặt Trời lên cao, bóng ngắn.
> Từ chuyển động thấy được của Mặt Trời tới hai quy luật đối nhau. Mười; tám; tám từ.
> K1–K16 (SK-158, 10/12, content-editor N): K1 đạt (w1 nhắc bài 5, ô đầu mở bằng Mặt Trời mọc, lên cao, lặn mà bé đã biết); K3 đạt (`sundial` chỉ ở ví dụ và từ vựng, sau khi bóng đã tả); K5 đạt (câu trục hỏi bóng ngả phía nào khi Mặt Trời đi; ô cuối "Opposite sides" trả lời bằng "A shadow always points away from the Sun", ví dụ một là câu hỏi dẫn); K8 đạt; K9 đạt; K10 đạt (q3 chọn "orange sunset sky" nay có trong ô Low Sun; q5 và explanation dựa ô Opposite sides); K13 đạt; K14 tự đếm 1 (sundial; `noon`, `dawn` đã học ở bài 01); K15 ≤ 3 ví dụ mỗi ô; K16 một số ("twelve") ở một `fact`. An toàn: không câu nào bảo bé nhìn lên tìm Mặt Trời. Ghép ý chính (tính tay): ý một, hai, ba giữ nguyên câu chính ô The Sun's path, Low Sun, High Sun (gap 5, 2, 2 theo dev); ô Low Sun, High Sun giữ nhãn "Low Sun", "High Sun" để không hoà.
> [CẦN KIỂM] Bóng ngắn nhất lúc giữa trưa theo Mặt Trời (Mặt Trời cao nhất), dài lúc sáng sớm, chiều muộn; bóng luôn ngả ngược phía Mặt Trời. Nguồn: BBC Bitesize KS2 "How do shadows change during the day?"; NASA Space Place, "Shadows and the Sun".

## Khởi động

> Hai câu, DOK một, hai format. Bài này là bài thứ tám mươi hai của Discoverer.
> - w1 ôn *Bóng từ đâu ra?* (hôm trước): gần nguồn sáng thì bóng to. Giấy cắt (khớp bài gốc).
> - w2 ôn *Trái Đất tự quay: ngày và đêm* (bốn mươi bốn bài trước, rất xa): Trái Đất quay nên Mặt Trời như đi ngang trời. Mở đường cho ý chính một.

### w1
id: 543bde97-f06f-4eac-86ae-93a4fcc4204b
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: anh-sang-bong-va-cau-vong/bong-tu-dau-ra
prompt.en: Which moth makes the biggest shadow?
prompt.vi: Con bướm đêm nào tạo ra bóng to nhất?
image.brief: Dùng lại hình `explore_closer` ở bài `anh-sang-bong-va-cau-vong/bong-tu-dau-ra` (giấy cắt).
image.alt.en: A moth near the light, then near the wall
image.alt.vi: Bướm đêm gần nguồn sáng, rồi gần vách hang
hint.en: Think how far each moth is from the light.
hint.vi: Em nghĩ xem mỗi con bướm cách nguồn sáng bao xa.
explanation_correct.en: Yes! Closer to the light, the shadow is bigger.
explanation_correct.vi: Đúng rồi! Càng gần nguồn sáng, bóng càng to.
explanation_wrong.en: The moth closest to the light. Closer means bigger.
explanation_wrong.vi: Con bướm gần nguồn sáng nhất. Càng gần thì bóng càng to.
> Ba thẻ giấy cắt của Chơi bài 5. `alt` đổi so với chỗ gốc để không còn chữ "torch", "đèn pin" ngoài bài 05 (SK-158, phiên chính 10/12); hình giữ nguyên, hoạ sĩ không phải vẽ lại.
> dựa trên bài `bong-tu-dau-ra` (ô Closer to light: bướm sát nguồn sáng thì bóng to).

#### option w1_wall
correct: false
feedback.en: This moth is far from the light. Its shadow is small.
feedback.vi: Con bướm này xa nguồn sáng. Bóng của nó nhỏ.
label.en: the moth on the wall
label.vi: bướm đậu trên vách
image.brief: Dùng lại hình `arrange_wall` ở bài `anh-sang-bong-va-cau-vong/bong-tu-dau-ra` (giấy cắt).
image.alt.en: A moth resting on the cave wall
image.alt.vi: Bướm đêm đậu sát trên vách hang

#### option w1_middle
correct: false
feedback.en: Halfway gives a middle size. Look closer to the light.
feedback.vi: Ở giữa thì bóng cỡ vừa. Em nhìn con gần nguồn sáng hơn.
label.en: the moth halfway
label.vi: bướm ở giữa
image.brief: Dùng lại hình `arrange_middle` ở bài `anh-sang-bong-va-cau-vong/bong-tu-dau-ra` (giấy cắt).
image.alt.en: A moth halfway between the light and the wall
image.alt.vi: Bướm đêm ở khoảng giữa nguồn sáng và vách

#### option w1_torch
correct: true
label.en: the moth closest to the light
label.vi: bướm gần nguồn sáng nhất
image.brief: Dùng lại hình `arrange_torch` ở bài `anh-sang-bong-va-cau-vong/bong-tu-dau-ra` (giấy cắt).
image.alt.en: A moth flying right next to the light
image.alt.vi: Bướm đêm bay sát nguồn sáng

### w2
id: 903e7cf5-df07-4fa1-aa4e-740a505bf301
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi/trai-dat-tu-quay-ngay-va-dem
prompt.en: Earth spins, so the Sun seems to cross the sky.
prompt.vi: Trái Đất tự quay, nên Mặt Trời như đi ngang bầu trời.
image.brief: Dùng lại hình `explore_rise` ở bài `he-mat-troi/trai-dat-tu-quay-ngay-va-dem`. Từ khoá tìm ảnh (EN): sunrise over horizon
image.alt.en: The Sun coming up over the horizon
image.alt.vi: Mặt Trời nhô lên ở chân trời
answer: true
hint.en: Does the Sun really move, or do we?
hint.vi: Mặt Trời thật sự di chuyển, hay là chúng ta?
explanation_correct.en: Yes! We spin with Earth, so the Sun seems to move.
explanation_correct.vi: Đúng rồi! Ta quay cùng Trái Đất, nên Mặt Trời như di chuyển.
explanation_wrong.en: It is true. Earth spins, and the Sun seems to move.
explanation_wrong.vi: Câu này đúng. Trái Đất quay, và Mặt Trời như di chuyển.
feedback_false.en: Remember: day and night come from Earth spinning.
feedback_false.vi: Em nhớ nhé: ngày và đêm là do Trái Đất quay.
> dựa trên bài `he-mat-troi/trai-dat-tu-quay-ngay-va-dem` (Trái Đất quay nên Mặt Trời như đi ngang trời).

## Học

> Câu hỏi trục: Which way does a shadow point as the Sun moves? · Khi Mặt Trời đi, bóng ngả về phía nào?

> Bốn ô: đường đi của Mặt Trời, Mặt Trời thấp, Mặt Trời cao, hai phía của bóng. Ô cuối "Opposite sides" trả lời câu trục (bóng luôn ngả ra xa Mặt Trời).
> Ghép ý chính với ô: ý một ghép ô The Sun's path; ý hai ghép ô Low Sun; ý ba ghép ô High Sun (đều nguyên câu). Ô Opposite sides là ví dụ thêm. Nhờ dev chạy `validate --key-points`.
> `version` explore 1 → 2 (SK-158): câu chính ô Opposite sides đổi ý (từ "bóng sáng và chiều ngả ngược nhau" sang "bóng luôn ngả ra xa Mặt Trời") để ô cuối trả lời câu trục và để q5 có chỗ dựa (K10).

### explore
id: b3c552e2-faed-4303-9864-d2b4c431b0f3
type: explore_groups
version: 2
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_path
label.en: The Sun's path
label.vi: Đường đi của Mặt Trời
color: vang_hoe
sentence.en: The Sun seems to move across the sky each day.
sentence.vi: Mỗi ngày, Mặt Trời như đi ngang qua bầu trời.
fact.en: Near the poles in summer, the Sun never sets.
fact.vi: Gần hai cực vào mùa hè, Mặt Trời không bao giờ lặn.
> [CẦN KIỂM] Hiện tượng "Mặt Trời nửa đêm" ở vùng cực vào mùa hè. Nguồn (chưa mở): Encyclopaedia Britannica, "Midnight sun", https://www.britannica.com/science/midnight-sun; NOAA, "Polar day". Nối *Nước đổi dạng* bài 7 (băng hai cực).
image.brief: [hình vẽ] Giấy cắt style E (SK-096), khung 4:3: một cái cây xanh giữa đồng cỏ; trên trời ba Mặt Trời giấy cắt vàng hoe theo một vòng cung: thấp bên trái, cao ở giữa, thấp bên phải; một dải giấy mảnh vàng nhạt nối ba Mặt Trời thành vòng cung, **không có đầu mũi tên**. Không vẽ bóng cây. Không chữ, không số, không người.
image.alt.en: Three Suns in an arc above a tree
image.alt.vi: Ba Mặt Trời theo vòng cung trên một cái cây
examples.1.en: the Sun rises low in the east
examples.1.vi: Mặt Trời mọc thấp ở phía đông
examples.2.en: it climbs high by the middle of the day
examples.2.vi: tới giữa ngày, Mặt Trời lên cao
examples.3.en: it sets in the west, and shadows vanish
examples.3.vi: Mặt Trời lặn ở phía tây, bóng biến mất
> Nối Explorer *Bầu trời ngày và đêm* (Mặt Trời mọc, lên cao, lặn).

#### group explore_long
label.en: Low Sun
label.vi: Mặt Trời thấp
color: do_son
sentence.en: When the Sun is low, shadows are long.
sentence.vi: Khi Mặt Trời ở thấp, bóng dài.
fact.en: A late afternoon shadow can be longer than the tree.
fact.vi: Bóng buổi chiều muộn có thể dài hơn cả cái cây.
> [CẦN KIỂM] So sánh mới (SK-158): khi Mặt Trời thấp hơn khoảng bốn mươi lăm độ thì bóng dài hơn vật; chiều muộn Mặt Trời rất thấp nên bóng thường dài hơn cây. Nguồn (chưa mở): NASA Space Place, "Shadows"; BBC Bitesize KS2 "Shadows during the day". Ý "bóng sáng ngả về phía tây" chuyển xuống ví dụ của ô Opposite sides.
> [CẦN KIỂM] Ví dụ ba: bầu trời ửng cam lúc Mặt Trời mọc và lặn (ánh sáng đi qua nhiều không khí hơn). Nguồn (chưa mở): NASA Space Place, "Why is the sky blue?"; UK Met Office, "Why are sunsets red?". Chữ cho bé chỉ nói "ửng cam", không giải thích vì sao.
image.brief: [ảnh, đã chọn 03/12] Một cái cây đứng một mình trên tuyết, bóng cây rất dài trên mặt tuyết, chụp ngang tầm; Mặt Trời không có trong khung; không người, không xe, không chữ. Không dùng hươu cao cổ: ảnh hợp giấy phép duy nhất không qua luật tiêu đề CC BY. Thẻ `q2_length` và từ `length` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): lone tree long shadow snow
image.alt.en: A lone tree with a very long shadow on snow
image.alt.vi: Cái cây đứng một mình, bóng rất dài trên tuyết
examples.1.en: in the early morning, shadows stretch far
examples.1.vi: sáng sớm, bóng kéo dài ra xa
examples.2.en: in the late afternoon, they stretch far again
examples.2.vi: chiều muộn, bóng lại kéo dài
examples.3.en: the sky glows orange at sunrise and sunset
examples.3.vi: bầu trời ửng cam lúc Mặt Trời mọc và lặn

#### group explore_short
label.en: High Sun
label.vi: Mặt Trời cao
color: gi_dong
sentence.en: When the Sun is high, shadows are short.
sentence.vi: Khi Mặt Trời lên cao, bóng ngắn.
fact.en: The Sun is highest at noon, not always at twelve.
fact.vi: Mặt Trời cao nhất lúc giữa trưa, không phải lúc nào cũng đúng mười hai giờ.
> [CẦN KIỂM] Giữa trưa theo Mặt Trời lệch giờ đồng hồ tuỳ kinh độ và múi giờ. Nguồn (chưa mở): Encyclopaedia Britannica, "Noon" / "Solar time"; Royal Museums Greenwich, "What is solar noon?".
image.brief: [ảnh] Một hàng cây dừa trên bãi cát lúc giữa trưa, bóng cây thu thành vệt tròn ngắn ngay dưới gốc, trời xanh gắt; Mặt Trời không có trong khung; không người, không ghế dù, không chữ. Lựa chọn `q1_noon` và từ `noon` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): palm trees midday short shadows directly below
image.alt.en: Palm trees at noon with short shadows below
image.alt.vi: Hàng dừa giữa trưa, bóng ngắn ngay dưới gốc
examples.1.en: at noon, the Sun is high above
examples.1.vi: buổi trưa, Mặt Trời ở cao trên đầu
examples.2.en: shadows shrink and stay close to things
examples.2.vi: bóng co lại, nằm sát chân vật
examples.3.en: animals find little shade at noon
examples.3.vi: buổi trưa con vật khó tìm được bóng râm

#### group explore_sides
label.en: Opposite sides
label.vi: Hai phía ngược nhau
color: cham
sentence.en: A shadow always points away from the Sun.
sentence.vi: Bóng luôn ngả ra xa phía Mặt Trời.
fact.en: A moving shadow can tell the time, like a sundial.
fact.vi: Một cái bóng di chuyển có thể chỉ giờ, như đồng hồ mặt trời.
> [CẦN KIỂM] Nguồn (chưa mở): Royal Museums Greenwich, "How does a sundial work?"; Encyclopaedia Britannica, "Sundial", https://www.britannica.com/technology/sundial. Bản rà 20/11 cho phép đồng hồ mặt trời làm ví dụ.
> [CẦN KIỂM] Mặt Trời mọc phía đông nên bóng buổi sáng ngả về phía tây; chiều ngược lại (đúng gần như khắp nơi trên Trái Đất; đúng hẳn đông, tây chỉ vào ngày phân). Nguồn (chưa mở): NASA Space Place, "Shadows"; BBC Bitesize KS2 "Shadows during the day". Ví dụ ba nối ô The Sun's path.
image.brief: [hình vẽ] Giấy cắt style E (SK-096), khung 4:3, chia hai nửa cùng một cái cây: nửa trái, Mặt Trời thấp bên trái, bóng cây dài ngả sang phải; nửa phải, Mặt Trời thấp bên phải, bóng cây dài ngả sang trái. Bóng màu xanh sẫm, ngả đúng phía ngược Mặt Trời. Không chữ, không mũi tên, không số.
image.alt.en: A tree's long shadow, morning one way, evening the other
image.alt.vi: Bóng dài của cây, sáng ngả một phía, chiều ngả phía kia
examples.1.en: which way does the shadow go?
examples.1.vi: bóng ngả về phía nào?
examples.2.en: in the morning, shadows point west
examples.2.vi: buổi sáng, bóng ngả về phía tây
examples.3.en: in the evening, the opposite way: east
examples.3.vi: buổi chiều, bóng ngả ngược lại, về phía đông

### scene
id: f28ccd8f-20f7-4edc-b34f-ce0d624bc93d
type: motion_scene
version: 1
min_app_version: 0.5.0
after_group: explore_path
title.en: A tree's shadow all day
title.vi: Bóng cây suốt một ngày
frame.width: 360
frame.height: 300
axis.unit: stage
axis.min: 0
axis.max: 12
axis.label.en: From morning to evening
axis.label.vi: Từ sáng tới chiều
predict.question.en: When is the tree's shadow the shortest?
predict.question.vi: Lúc nào bóng cây ngắn nhất?
predict.explanation_correct.en: Yes! The noon Sun is high, so the shadow is short.
predict.explanation_correct.vi: Đúng rồi! Buổi trưa Mặt Trời ở trên cao, nên bóng ngắn.
predict.explanation_wrong.en: Not quite, and that is fine. A low Sun makes a long shadow. The noon Sun is high, so the shadow is short.
predict.explanation_wrong.vi: Chưa đúng, không sao. Mặt Trời thấp thì bóng dài. Buổi trưa Mặt Trời lên cao, nên bóng ngắn.
> SK-195 (Duy duyệt bản HTML 23/12, nháp AI): cảnh đứng **sau ô Đường đi của Mặt Trời, trước ô Mặt Trời thấp, Mặt Trời cao**. Chiều dài bóng tính từ đường thẳng Mặt Trời, ngọn cây, mặt đất, không vẽ áng chừng.
> Giữ luật "Không dạy": không mùa, không vĩ độ. Hình câu đoán chỉ cho thấy chỗ Mặt Trời, không vẽ bóng, để không lộ đáp án.

#### predict guess_low
label.en: Early morning
label.vi: Sáng sớm
image.brief: [hình vẽ] Giấy cắt style E, thẻ vuông 1:1, hình "guess_low" trong script cảnh.
image.alt.en: A low Sun on the left
image.alt.vi: Mặt Trời thấp bên trái

#### predict guess_high
label.en: Noon
label.vi: Buổi trưa
image.brief: [hình vẽ] Giấy cắt style E, thẻ vuông 1:1, hình "guess_high" trong script cảnh.
image.alt.en: A Sun high above the tree
image.alt.vi: Mặt Trời ở cao trên ngọn cây
correct: true

#### predict guess_late
label.en: Late afternoon
label.vi: Chiều muộn
image.brief: [hình vẽ] Giấy cắt style E, thẻ vuông 1:1, hình "guess_late" trong script cảnh.
image.alt.en: A low Sun on the right
image.alt.vi: Mặt Trời thấp bên phải

#### layer sky_day
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "sky_day" trong script cảnh.
image.alt.en: A blue day sky
image.alt.vi: Bầu trời ban ngày
x: 180
y: 150
w: 360
h: 300

#### layer sky_dusk
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "sky_dusk" trong script cảnh.
image.alt.en: An orange sky
image.alt.vi: Bầu trời màu cam
x: 180
y: 150
w: 360
h: 300
opacity: 0.7

#### layer sun_sky
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "sun_sky" trong script cảnh.
image.alt.en: The Sun
image.alt.vi: Mặt Trời
x: 50.32
y: 161.8
w: 56
h: 56

#### layer ground
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "ground" trong script cảnh.
image.alt.en: Green ground
image.alt.vi: Mặt đất xanh
x: 180
y: 150
w: 360
h: 300

#### layer shadow_e
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "shadow_e" trong script cảnh.
image.alt.en: The tree's shadow to the right
image.alt.vi: Bóng cây ngả sang phải
x: 258
y: 248
w: 184
h: 24

#### layer cover_left
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "cover_left" trong script cảnh.
image.alt.en: Ground on the left
image.alt.vi: Mặt đất bên trái
x: 180
y: 150
w: 360
h: 300

#### layer shadow_w
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "shadow_w" trong script cảnh.
image.alt.en: The tree's shadow to the left
image.alt.vi: Bóng cây ngả sang trái
x: 268
y: 248
w: 184
h: 24
opacity: 0

#### layer cover_right
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "cover_right" trong script cảnh.
image.alt.en: Ground on the right
image.alt.vi: Mặt đất bên phải
x: 180
y: 150
w: 360
h: 300
opacity: 0

#### layer base_shade
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "base_shade" trong script cảnh.
image.alt.en: A small shadow under the tree
image.alt.vi: Chút bóng dưới gốc cây
x: 180
y: 248
w: 44
h: 16

#### layer tree
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "tree" trong script cảnh.
image.alt.en: A tree
image.alt.vi: Một cái cây
x: 180
y: 212
w: 64
h: 84

#### layer dim
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "dim" trong script cảnh.
image.alt.en: Ground getting dark
image.alt.vi: Mặt đất tối dần
x: 180
y: 150
w: 360
h: 300
opacity: 0

#### layer lab_east
kind: label
label.en: East
label.vi: Phía đông
x: 16
y: 274
anchor: leading
tone: light

#### layer lab_west
kind: label
label.en: West
label.vi: Phía tây
x: 292
y: 274
anchor: leading
tone: light

#### track sun_sky_x
layer: sun_sky
prop: x
kf.1: 0 | 50.32
kf.2: 0.38 | 54.93
kf.3: 0.75 | 60.49
kf.4: 1.13 | 66.96
kf.5: 1.5 | 74.29
kf.6: 1.88 | 82.42
kf.7: 2.25 | 91.3
kf.8: 2.63 | 100.85
kf.9: 3 | 111
kf.10: 3.38 | 121.68
kf.11: 3.75 | 132.8
kf.12: 4.13 | 144.28
kf.13: 4.5 | 156.04
kf.14: 4.88 | 167.97
kf.15: 5.25 | 180
kf.16: 5.63 | 192.03
kf.17: 6 | 203.96
kf.18: 6.38 | 215.72
kf.19: 6.75 | 227.2
kf.20: 7.13 | 238.32
kf.21: 7.5 | 249
kf.22: 7.88 | 259.15
kf.23: 8.25 | 268.7
kf.24: 8.63 | 277.58
kf.25: 9 | 285.71
kf.26: 9.38 | 293.04
kf.27: 9.75 | 299.51
kf.28: 10.13 | 305.07
kf.29: 10.5 | 309.68
kf.30: 10.88 | 313.3
kf.31: 11.25 | 315.9
kf.32: 11.63 | 317.47
kf.33: 12 | 318

#### track sun_sky_y
layer: sun_sky
prop: y
kf.1: 0 | 161.8
kf.2: 0.38 | 147.62
kf.3: 0.75 | 134
kf.4: 1.13 | 121.05
kf.5: 1.5 | 108.87
kf.6: 1.88 | 97.55
kf.7: 2.25 | 87.18
kf.8: 2.63 | 77.83
kf.9: 3 | 69.58
kf.10: 3.38 | 62.49
kf.11: 3.75 | 56.61
kf.12: 4.13 | 52
kf.13: 4.5 | 48.67
kf.14: 4.88 | 46.67
kf.15: 5.25 | 46
kf.16: 5.63 | 46.67
kf.17: 6 | 48.67
kf.18: 6.38 | 52
kf.19: 6.75 | 56.61
kf.20: 7.13 | 62.49
kf.21: 7.5 | 69.58
kf.22: 7.88 | 77.83
kf.23: 8.25 | 87.18
kf.24: 8.63 | 97.55
kf.25: 9 | 108.87
kf.26: 9.38 | 121.05
kf.27: 9.75 | 134
kf.28: 10.13 | 147.62
kf.29: 10.5 | 161.8
kf.30: 10.88 | 176.45
kf.31: 11.25 | 191.44
kf.32: 11.63 | 206.66
kf.33: 12 | 222

#### track sky_dusk_opacity
layer: sky_dusk
prop: opacity
kf.1: 0 | 0.75
kf.2: 1.6 | 0.1
kf.3: 2.4 | 0
kf.4: 8.4 | 0
kf.5: 10 | 0.5
kf.6: 12 | 1

#### track shadow_e_x
layer: shadow_e
prop: x
kf.1: 0 | 258
kf.2: 0.19 | 258
kf.3: 0.39 | 258
kf.4: 0.58 | 258
kf.5: 0.78 | 258
kf.6: 0.97 | 234.14
kf.7: 1.17 | 214.8
kf.8: 1.36 | 199.36
kf.9: 1.56 | 186.71
kf.10: 1.75 | 176.1
kf.11: 1.94 | 167.02
kf.12: 2.14 | 159.14
kf.13: 2.33 | 152.2
kf.14: 2.53 | 146
kf.15: 2.72 | 140.4
kf.16: 2.92 | 135.3
kf.17: 3.11 | 130.6
kf.18: 3.31 | 126.24
kf.19: 3.5 | 122.16
kf.20: 3.69 | 118.31
kf.21: 3.89 | 114.65
kf.22: 4.08 | 111.15
kf.23: 4.28 | 107.78
kf.24: 4.47 | 104.5
kf.25: 4.67 | 101.31
kf.26: 4.86 | 98.18
kf.27: 5.06 | 98
kf.28: 5.25 | 98
kf.29: 12 | 98

#### track shadow_e_opacity
layer: shadow_e
prop: opacity
kf.1: 0 | 1
kf.2: 5.25 | 1
kf.3: 5.27 | 0
kf.4: 12 | 0

#### track cover_left_opacity
layer: cover_left
prop: opacity
kf.1: 0 | 1
kf.2: 5.25 | 1 | hold
kf.3: 5.28 | 0
kf.4: 12 | 0

#### track cover_right_opacity
layer: cover_right
prop: opacity
kf.1: 0 | 0
kf.2: 5.25 | 0 | hold
kf.3: 5.26 | 1
kf.4: 12 | 1

#### track shadow_w_x
layer: shadow_w
prop: x
kf.1: 0 | 262
kf.2: 5.25 | 262
kf.3: 5.43 | 262
kf.4: 5.61 | 262
kf.5: 5.79 | 259.32
kf.6: 5.98 | 256.36
kf.7: 6.16 | 253.33
kf.8: 6.34 | 250.22
kf.9: 6.52 | 247.01
kf.10: 6.7 | 243.67
kf.11: 6.88 | 240.18
kf.12: 7.06 | 236.52
kf.13: 7.25 | 232.64
kf.14: 7.43 | 228.5
kf.15: 7.61 | 224.06
kf.16: 7.79 | 219.26
kf.17: 7.97 | 214.03
kf.18: 8.15 | 208.27
kf.19: 8.33 | 201.87
kf.20: 8.52 | 194.68
kf.21: 8.7 | 186.51
kf.22: 8.88 | 177.09
kf.23: 9.06 | 166.06
kf.24: 9.24 | 152.9
kf.25: 9.42 | 136.87
kf.26: 9.6 | 116.8
kf.27: 9.79 | 102
kf.28: 9.97 | 102
kf.29: 10.15 | 102
kf.30: 10.33 | 102
kf.31: 10.51 | 102
kf.32: 10.69 | 102
kf.33: 10.87 | 102
kf.34: 11.06 | 102
kf.35: 11.24 | 102
kf.36: 11.42 | 102
kf.37: 11.6 | 102

#### track shadow_w_opacity
layer: shadow_w
prop: opacity
kf.1: 0 | 0
kf.2: 5.25 | 0 | hold
kf.3: 5.27 | 1
kf.4: 11 | 1
kf.5: 11.7 | 0
kf.6: 12 | 0

#### track base_shade_opacity
layer: base_shade
prop: opacity
kf.1: 0 | 0.5
kf.2: 2 | 1
kf.3: 9 | 1
kf.4: 11 | 0.5
kf.5: 11.7 | 0
kf.6: 12 | 0

#### track dim_opacity
layer: dim
prop: opacity
kf.1: 0 | 0.2
kf.2: 1.6 | 0
kf.3: 10 | 0
kf.4: 12 | 0.5

#### cue c_early
t: 0
say.en: Early morning. The Sun is low. The shadow is long.
say.vi: Sáng sớm. Mặt Trời ở thấp. Bóng cây dài.
alt.en: The Sun is low on the left. The shadow stretches far to the right.
alt.vi: Mặt Trời ở thấp bên trái. Bóng cây kéo dài sang phải.

#### cue c_climb
t: 3
run_seconds: 4
say.en: The Sun climbs. The shadow shrinks.
say.vi: Mặt Trời lên cao dần. Bóng co lại.
alt.en: The Sun is higher. The shadow is about as long as the tree.
alt.vi: Mặt Trời cao hơn. Bóng dài gần bằng cây.

#### cue c_noon
t: 5.25
run_seconds: 3.5
say.en: Noon. The Sun is high. The shadow is short.
say.vi: Buổi trưa. Mặt Trời ở trên cao. Bóng ngắn.
alt.en: The Sun is high above. Only a small shadow is left under the tree.
alt.vi: Mặt Trời ở trên cao. Chỉ còn chút bóng dưới gốc cây.

#### cue c_late
t: 9.7
run_seconds: 4
say.en: Late afternoon. The shadow is long again, the other way.
say.vi: Chiều muộn. Bóng lại dài ra, nhưng ngả về phía kia.
alt.en: The Sun is low on the right. The shadow stretches far to the left.
alt.vi: Mặt Trời ở thấp bên phải. Bóng cây kéo dài sang trái.

#### cue c_set
t: 12
run_seconds: 3
say.en: The Sun sets. The shadow is gone.
say.vi: Mặt Trời lặn. Bóng cũng biến mất.
alt.en: The Sun is at the ground on the right. There is no shadow.
alt.vi: Mặt Trời sát mặt đất bên phải. Không còn bóng.

### new_words
id: c7c5259e-2ac3-4d61-95e9-9839fd1c9849
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: noon, length, opposite

## Chơi

> `arrange_board` `cycle` "một ngày của cái cây": bốn ô, ô mốc buổi sáng; ba thẻ bé đặt: buổi trưa, buổi chiều, ban đêm. Bốn nhãn mũi tên (bậc 3 theo lộ trình): bé đọc nguyên nhân (Mặt Trời lên cao, xuống thấp, lặn, mọc) để đặt kết quả (bóng ngắn, bóng dài ngả phía kia, không có bóng).
> Thẻ ban đêm (đêm không trăng, cây không có bóng) nối bài 5 (không có ánh sáng thì không có bóng).
> Nền và bốn thẻ giấy cắt cùng một cái cây (một kiểu hình). Bóng ngả đúng phía ngược Mặt Trời.
> Kiểm trùng Quiz: câu q4 xếp **bốn lúc trong ngày** bằng bộ hình khác (thẻ dọc, chỉ ban ngày, không ban đêm), hỏi theo chiều dài bóng; Chơi là vòng có nhãn nguyên nhân.

### arrange
id: fdc67bfc-948f-47b4-bfbe-b3016e9060f8
type: arrange_board
version: 1
layout: cycle
prompt.en: Follow the Sun round one day. How does the shadow change?
prompt.vi: Em đi theo Mặt Trời một ngày. Bóng cây đổi thế nào?
fixed: arrange_s1
background_image.brief: [hình vẽ] Nền giấy cắt style E (SK-096), khung 5:6: đồng cỏ xanh ở nửa dưới, bầu trời ở nửa trên chuyển dần từ hồng sớm mai (góc trái) qua xanh trưa (giữa) tới cam chiều (góc phải) và tím đêm (đáy vòng); giữa vòng để trống. Không Mặt Trời, không cây (cây nằm trong thẻ), không chữ, không mũi tên, không người.
background_image.alt.en: Sky colours of a whole day around a loop
background_image.alt.vi: Màu trời của cả một ngày quanh một vòng
messages.start.en: Morning is set. Read each arrow, then place a card.
messages.start.vi: Buổi sáng đã đặt sẵn. Em đọc từng mũi tên rồi đặt thẻ.
messages.done.en: Great! The Sun moves, so the shadow changes.
messages.done.vi: Tuyệt! Mặt Trời di chuyển, nên bóng thay đổi.
> `prompt` hai câu tám và năm từ; `start` hai câu ba và sáu từ; `done` tám từ. Chữ mới, **cần clip**.

#### slot arrange_s1
answer: arrange_morning
arrow.en: Sun rises
arrow.vi: Mặt Trời mọc

#### slot arrange_s2
answer: arrange_noon
arrow.en: Sun climbs high
arrow.vi: Mặt Trời lên cao

#### slot arrange_s3
answer: arrange_evening
arrow.en: Sun sinks low
arrow.vi: Mặt Trời xuống thấp

#### slot arrange_s4
answer: arrange_night
arrow.en: Sun sets
arrow.vi: Mặt Trời lặn

#### card arrange_morning
label.en: Morning
label.vi: Buổi sáng
image.brief: [hình vẽ] Giấy cắt style E (SK-096), thẻ vuông 1:1: cái cây xanh giữa đồng cỏ; Mặt Trời thấp ở góc trái; bóng cây dài, ngả sang phải. Không chữ, không mũi tên, không số.
image.alt.en: A tree with a long shadow pointing right
image.alt.vi: Cái cây có bóng dài ngả sang phải
> Thẻ ô mốc, không cần `feedback`.

#### card arrange_evening
label.en: Evening
label.vi: Buổi chiều
feedback.en: The Sun is low again. Which way does the shadow point?
feedback.vi: Mặt Trời lại xuống thấp. Bóng ngả về phía nào?
image.brief: [hình vẽ] Giấy cắt style E (SK-096), thẻ vuông 1:1, cùng cái cây: Mặt Trời thấp ở góc phải, trời cam; bóng cây dài, ngả sang trái. Không chữ, không mũi tên, không số.
image.alt.en: A tree with a long shadow pointing left
image.alt.vi: Cái cây có bóng dài ngả sang trái

#### card arrange_night
label.en: Night
label.vi: Ban đêm
feedback.en: The Sun has set. Is there light for a shadow?
feedback.vi: Mặt Trời đã lặn. Còn ánh sáng để có bóng không?
image.brief: [hình vẽ] Giấy cắt style E (SK-096), thẻ vuông 1:1, cùng cái cây: trời tím thẫm có vài ngôi sao, không trăng; cây sẫm màu, **không có bóng**. Không chữ, không mũi tên, không số.
image.alt.en: The tree at night with no shadow
image.alt.vi: Cái cây ban đêm, không có bóng

#### card arrange_noon
label.en: Noon
label.vi: Buổi trưa
feedback.en: The Sun is high now. Long or short shadow?
feedback.vi: Giờ Mặt Trời lên cao. Bóng dài hay ngắn?
image.brief: [hình vẽ] Giấy cắt style E (SK-096), thẻ vuông 1:1, cùng cái cây: Mặt Trời cao ngay trên đỉnh khung; bóng cây là một vệt tròn ngắn ngay dưới gốc. Không chữ, không mũi tên, không số.
image.alt.en: A tree with a short shadow right below it
image.alt.vi: Cái cây có bóng ngắn ngay dưới gốc
> `feedback` không nói ô đúng.

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Bốn format: `fill_blank_bank` (q1, q2), `multi_choice` (q3, **ba** đáp án đúng), `order_sequence` (q4), `true_false` (q5 Sai, q6 Đúng lời Na).
> Kiểu hình: q4 toàn giấy cắt; mọi câu khác toàn ảnh chụp.

### q1
id: 2e922b12-9f69-4732-a2c2-8f395ae19fdc
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `tray_sunlight` ở bài `cay-song-the-nao/la-lam-thuc-an-cho-cay`. Từ khoá tìm ảnh (EN): sunbeams through clouds sky
image.alt.en: Sunbeams shining down through the clouds
image.alt.vi: Tia nắng chiếu xuống qua những đám mây
sentence.en: The Sun is highest in the sky at {1}.
sentence.vi: Mặt Trời lên cao nhất trên bầu trời vào {1}.
answers: q1_noon
hint.en: When are shadows shortest?
hint.vi: Khi nào bóng ngắn nhất?
explanation_correct.en: Yes! At noon, the Sun is highest.
explanation_correct.vi: Đúng rồi! Giữa trưa, Mặt Trời lên cao nhất.
explanation_wrong.en: The answer is noon. Shadows are shortest then.
explanation_wrong.vi: Đáp án là buổi trưa. Lúc đó bóng ngắn nhất.
> DOK 1: nhớ lại ý chính một, ba. Ô trống là từ core `noon`. Ba thẻ cùng là lúc trong ngày. Hình câu hỏi app ẩn.
> dựa trên ô High Sun (ví dụ một: buổi trưa Mặt Trời ở cao; câu chính: Mặt Trời cao thì bóng ngắn) và ô The Sun's path (lúc bình minh Mặt Trời mọc thấp, ban đêm đã lặn).
> SK-096 (03/12, sau validate): đổi từ `single_choice` sang `fill_blank_bank` để dãy format bài 6 khác bài 5 và bài 7 (`topic_quiz_same_sequence`). Giữ `id`, giữ khoá và hình của ba thẻ.

#### bank q1_noon
label.en: noon
label.vi: buổi trưa
image.brief: Dùng lại hình `explore_short`. Từ khoá tìm ảnh (EN): palm trees midday short shadows directly below
image.alt.en: Palm trees at noon with short shadows below
image.alt.vi: Hàng dừa giữa trưa, bóng ngắn ngay dưới gốc

#### bank q1_dawn
feedback.en: At dawn, the Sun is still very low.
feedback.vi: Lúc bình minh, Mặt Trời còn rất thấp.
label.en: dawn
label.vi: lúc bình minh
image.brief: Dùng lại hình `arrange_dawn` ở bài `anh-sang-bong-va-cau-vong/can-anh-sang-de-nhin-thay`. Từ khoá tìm ảnh (EN): dawn pink sky over fields before sunrise
image.alt.en: A pink sky over fields just before sunrise
image.alt.vi: Trời hồng trên cánh đồng ngay trước bình minh

#### bank q1_night
feedback.en: At night, the Sun has set.
feedback.vi: Ban đêm, Mặt Trời đã lặn.
label.en: night
label.vi: ban đêm
image.brief: Dùng lại hình `arrange_starry` ở bài `anh-sang-bong-va-cau-vong/can-anh-sang-de-nhin-thay`. Từ khoá tìm ảnh (EN): starry night sky dark trees silhouette no moon
image.alt.en: Stars above dark trees on a moonless night
image.alt.vi: Sao trên hàng cây tối trong đêm không trăng

### q2
id: e8553f98-4aa6-4e6f-8765-8029c77c17e2
format: fill_blank_bank
version: 2
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `explore_block` ở bài `anh-sang-bong-va-cau-vong/bong-tu-dau-ra`. Từ khoá tìm ảnh (EN): lone acacia tree savanna shadow sunny
image.alt.en: A lone acacia tree and its shadow on dry land
image.alt.vi: Cây keo đứng một mình và bóng của nó trên đồng khô
sentence.en: A shadow changes its {1} during the day.
sentence.vi: Cái bóng thay đổi {1} trong ngày.
answers: q2_length
hint.en: Is it long or short? That word.
hint.vi: Bóng dài hay ngắn? Từ nói điều đó.
explanation_correct.en: Yes! Shadows grow long, then short, then long.
explanation_correct.vi: Đúng rồi! Bóng dài, rồi ngắn, rồi lại dài.
explanation_wrong.en: The answer is length. Shadows get longer and shorter.
explanation_wrong.vi: Đáp án là chiều dài. Bóng dài ra và ngắn lại.
> Câu Từ mới (SK-047): ô trống là từ core `length`. Ba thẻ cùng là danh từ. Hình câu hỏi app ẩn.
> dựa trên ô Low Sun (bóng kéo dài sáng sớm, chiều muộn) và ô High Sun (bóng co lại buổi trưa): bóng đổi chiều dài trong ngày.

#### bank q2_length
label.en: length
label.vi: chiều dài
image.brief: Dùng lại hình `explore_long`. Từ khoá tìm ảnh (EN): lone tree long shadow snow
image.alt.en: A lone tree with a very long shadow on snow
image.alt.vi: Cái cây đứng một mình, bóng rất dài trên tuyết

#### bank q2_colour
label.en: colour
label.vi: màu sắc
feedback.en: A shadow does not change colour. It stays dark.
feedback.vi: Bóng không đổi màu. Bóng luôn tối.
image.brief: Dùng lại hình `q1_flower` ở bài `cay-song-the-nao/re-hut-nuoc` (gốc, không trỏ qua `q2_colour` bài 05 để khỏi chuỗi `same_as`). Từ khoá tìm ảnh (EN): red flower green plant
image.alt.en: A red flower on a green plant
image.alt.vi: Bông hoa đỏ trên cây xanh

#### bank q2_darkness
label.en: darkness
label.vi: độ tối
feedback.en: A shadow stays dark. Only its length changes.
feedback.vi: Bóng vẫn tối. Chỉ chiều dài của bóng đổi.
image.brief: Dùng lại hình `explore_shape` (bóng lạc đà trên cát) ở bài 05 (`anh-sang-bong-va-cau-vong/bong-tu-dau-ra`); khác `explore_long` và `explore_block`. Từ khoá tìm ảnh (EN): dark sharp shadow on sand aerial
image.alt.en: A dark shadow on bright sand
image.alt.vi: Một cái bóng sẫm trên nền cát sáng
> Thay hai thẻ "smell", "taste" (SK-168 B8, K11: bóng "có mùi, có vị" vô nghĩa, bé gạt được không cần học). Hai danh từ mới cùng loại với "length", đã dạy ở bài 05 (bóng luôn tối, không mang màu của vật) và không đổi theo giờ; không dùng "direction", "shape", "position" (bóng thật sự đổi hướng, vị trí, hình, nên câu thành đúng). Khoá cũ `q2_smell` (cáo, bài 05 là chủ) và `q2_taste` (mượn `q2_salty` của bài 01) bỏ ở bài này. `version` 1 → 2.
> [CẦN KIỂM] "Bóng vẫn tối cả ngày, chỉ dài ngắn đổi" (SK-168 B8): ở mức bé 7–9 tuổi, bóng của vật chắn sáng luôn là chỗ thiếu ánh sáng trực tiếp; độ đậm nhạt phụ thuộc vật (ý bài 05: vật chắn sáng cho bóng tối nhất) và ánh sáng quanh, không phụ thuộc giờ ở mức bé cần. Nguồn (chưa mở): Institute of Physics, "Shadows"; BBC Bitesize KS2 "Shadows".

### q3
id: 46951e48-6bb9-4c0a-a4d6-8cbe7c457233
format: multi_choice
version: 1
dok: 2
prompt.en: Which show the Sun is low in the sky?
prompt.vi: Hình nào cho thấy Mặt Trời đang ở thấp?
instruction.en: Pick the right answer or answers.
instruction.vi: Chọn đáp án đúng, có thể hơn một.
image.brief: Dùng lại hình `explore_cloud` ở bài `anh-sang-bong-va-cau-vong/bong-tu-dau-ra`. Từ khoá tìm ảnh (EN): cloud shadows on dry brown hills
image.alt.en: Dark cloud shadows on dry brown hills
image.alt.vi: Bóng mây tối trên đồi nâu khô
hint.en: Look at the shadows. Long or short?
hint.vi: Em nhìn bóng. Dài hay ngắn?
explanation_correct.en: Yes! Long shadows and sunset skies mean a low Sun.
explanation_correct.vi: Đúng rồi! Bóng dài và trời hoàng hôn nghĩa là Mặt Trời ở thấp.
explanation_wrong.en: The rocks' short shadows mean a high Sun.
explanation_wrong.vi: Bóng ngắn của mấy hòn đá nghĩa là Mặt Trời ở cao.
> DOK 2: suy vị trí Mặt Trời từ bằng chứng (bóng, màu trời). **Ba đáp án đúng.** Hình câu hỏi app ẩn.
> dựa trên ô Low Sun (câu chính: Mặt Trời thấp thì bóng dài; ví dụ ba: trời ửng cam lúc mặt trời mọc và lặn) và ô High Sun (bóng ngắn khi Mặt Trời cao, cho lựa chọn sai "rocks").

#### option q3_cow
correct: true
label.en: a cow with a long shadow
label.vi: con bò có bóng dài
image.brief: [ảnh] Một con bò đứng trên đồng cỏ lúc chiều muộn, bóng bò dài gấp mấy lần thân, chụp ngang tầm; Mặt Trời không có trong khung; không người, không chữ. Từ khoá tìm ảnh (EN): cow long shadow pasture evening light
image.alt.en: A cow with a long shadow on a field
image.alt.vi: Con bò có cái bóng dài trên đồng cỏ

#### option q3_rock
correct: false
feedback.en: This shadow is short. The Sun is high.
feedback.vi: Bóng này ngắn. Mặt Trời đang ở cao.
label.en: rocks with short shadows
label.vi: mấy hòn đá có bóng ngắn
image.brief: [ảnh, đã chọn 03/12] Mấy hòn đá nhỏ trên một bãi phẳng ở Balos (Hy Lạp), bóng ngắn sát chân đá, nắng gắt, chụp ngang tầm; không người, không chữ. Từ khoá tìm ảnh (EN): small rocks flat ground short shadows Balos
image.alt.en: Small rocks with short shadows on flat ground
image.alt.vi: Mấy hòn đá nhỏ có bóng ngắn trên bãi phẳng

#### option q3_snow_tree
correct: true
label.en: trees with long shadows on snow
label.vi: hàng cây có bóng dài trên tuyết
image.brief: [ảnh] Mấy thân cây trên cánh đồng tuyết, bóng cây xanh sẫm kéo dài trên tuyết trắng, nắng xiên, chụp ngang tầm; không người, không dấu chân người, không chữ. Từ khoá tìm ảnh (EN): trees long shadows on snow low sun
image.alt.en: Trees with long shadows across the snow
image.alt.vi: Hàng cây có bóng dài trên tuyết

#### option q3_sunset
correct: true
label.en: an orange sunset sky
label.vi: trời hoàng hôn màu cam
image.brief: [ảnh] Bầu trời hoàng hôn cam đỏ trên một hồ nước, Mặt Trời đã xuống sát hay dưới chân trời sau mây, chụp ngang; không người, không thuyền, không chữ. Khác ảnh `explore_sun` bài 2 (Mặt Trời lặn trên biển). Từ khoá tìm ảnh (EN): orange sunset sky over lake after sun dipped
image.alt.en: An orange sunset sky over a lake
image.alt.vi: Trời hoàng hôn màu cam trên mặt hồ

### q4
id: 2d89fa1e-4629-4db9-8a9f-89b0c887a040
format: order_sequence
version: 1
dok: 2
prompt.en: Order one tree's shadow from early morning to noon.
prompt.vi: Em xếp bóng của một cái cây từ sáng sớm tới giữa trưa.
image.brief: [hình vẽ] Giấy cắt style E (SK-096), khung 4:3: một cái cây đứng một mình trên đồng cỏ, trời xanh, chưa có Mặt Trời và chưa có bóng. Không chữ, không mũi tên, không số.
image.alt.en: A lone tree on a grassy field
image.alt.vi: Cái cây đứng một mình trên đồng cỏ
answer: q4_early, q4_mid, q4_late, q4_noon
hint.en: Think of a tree's shadow just after sunrise.
hint.vi: Em nghĩ tới bóng cây ngay sau lúc Mặt Trời mọc.
explanation_correct.en: Yes! The shadow shrinks as the Sun climbs.
explanation_correct.vi: Đúng rồi! Bóng co lại khi Mặt Trời lên cao.
explanation_wrong.en: Longest first, shortest at noon.
explanation_wrong.vi: Bóng dài nhất trước, ngắn nhất lúc giữa trưa.
> DOK 2: xếp bốn mức theo ý chính hai, ba, chỉ nửa buổi sáng (khác vòng một ngày của Chơi). Bốn thẻ dọc khoảng 0,72:1, cùng cây; **không vẽ Mặt Trời trong thẻ** (bé xếp theo chiều dài bóng); bóng ngả sang phải, ngắn dần. Thẻ trong file không theo thứ tự đúng.
> dựa trên ô Low Sun, High Sun (Mặt Trời càng lên cao, bóng càng ngắn; sáng sớm dài, giữa trưa ngắn nhất).

#### item q4_late
label.en: mid-morning: a short shadow
label.vi: gần trưa: bóng ngắn
image.brief: [hình vẽ] Giấy cắt style E (SK-096), thẻ dọc khoảng 0,72:1, cùng cây: bóng ngả sang phải, dài khoảng nửa chiều cao cây. Không Mặt Trời, không chữ, không mũi tên, không số.
image.alt.en: The tree with a short shadow
image.alt.vi: Cái cây có bóng ngắn

#### item q4_noon
label.en: noon: the shortest shadow
label.vi: giữa trưa: bóng ngắn nhất
image.brief: [hình vẽ] Giấy cắt style E (SK-096), thẻ dọc khoảng 0,72:1, cùng cây: bóng là vệt tròn nhỏ ngay dưới gốc. Không Mặt Trời, không chữ, không mũi tên, không số.
image.alt.en: The tree with a tiny shadow right below
image.alt.vi: Cái cây có bóng nhỏ ngay dưới gốc

#### item q4_early
label.en: early morning: a very long shadow
label.vi: sáng sớm: bóng rất dài
image.brief: [hình vẽ] Giấy cắt style E (SK-096), thẻ dọc khoảng 0,72:1, cùng cây: bóng ngả sang phải, rất dài, chạy tới mép thẻ. Không Mặt Trời, không chữ, không mũi tên, không số.
image.alt.en: The tree with a very long shadow
image.alt.vi: Cái cây có bóng rất dài

#### item q4_mid
label.en: morning: a long shadow
label.vi: buổi sáng: bóng dài
image.brief: [hình vẽ] Giấy cắt style E (SK-096), thẻ dọc khoảng 0,72:1, cùng cây: bóng ngả sang phải, dài bằng chiều cao cây. Không Mặt Trời, không chữ, không mũi tên, không số.
image.alt.en: The tree with a long shadow
image.alt.vi: Cái cây có bóng dài

### q5
id: b62b6555-987a-472a-90e3-407dd0731697
format: true_false
version: 1
dok: 2
prompt.en: In the morning, a shadow points toward the Sun.
prompt.vi: Buổi sáng, bóng ngả về phía Mặt Trời.
image.brief: [ảnh, đã chọn 03/12] Hai cái cây trên bãi cỏ công viên, bóng cây dài, nắng xiên; Mặt Trời không có trong khung; không người, không chữ; không có sương giá. Từ khoá tìm ảnh (EN): two trees long shadows park lawn low sun
image.alt.en: Two trees with long shadows on a park lawn
image.alt.vi: Hai cái cây có bóng dài trên bãi cỏ công viên
answer: false
hint.en: Think where the tree blocks the light.
hint.vi: Em nghĩ xem cái cây chắn ánh sáng ở phía nào.
explanation_correct.en: Yes! Shadows always point away from the Sun.
explanation_correct.vi: Đúng rồi! Bóng luôn ngả ra xa Mặt Trời.
explanation_wrong.en: It is not true. A shadow points away from the Sun.
explanation_wrong.vi: Câu này chưa đúng. Bóng ngả ra xa Mặt Trời.
feedback_true.en: The tree blocks light. Where does the dark patch fall?
feedback_true.vi: Cái cây chắn ánh sáng. Chỗ tối rơi về phía nào?
> DOK 2: áp ý "bóng ngả ngược phía Mặt Trời" (ô Opposite sides, bài 5 ý chính một).
> dựa trên ô Opposite sides (câu chính: "A shadow always points away from the Sun"; ví dụ hai: buổi sáng bóng ngả về phía tây). Gợi ý dùng "opposite" là nhãn của ô.

### q6
id: 40b2285f-95c0-4701-8c27-be44bff1adba
format: true_false
version: 2
dok: 3
misconception: shadow_longest_at_noon
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: The Sun is going down. My shadow is getting longer.
statement.vi: Mặt Trời đang xuống thấp. Bóng của Na đang dài ra.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: true
image.brief: Dùng lại hình `arrange_evening`.
image.alt.en: A tree with a long shadow pointing left
image.alt.vi: Cái cây có bóng dài ngả sang trái
hint.en: After noon, does the Sun climb or drop?
hint.vi: Sau giữa trưa, Mặt Trời lên cao hay xuống thấp?
explanation_correct.en: At noon the Sun is high, so shadows are shortest.
explanation_correct.vi: Giữa trưa Mặt Trời ở cao, nên bóng ngắn nhất.
explanation_wrong.en: Na is right. A low Sun makes long shadows.
explanation_wrong.vi: Na nói đúng. Mặt Trời ở thấp thì bóng dài.
feedback_false.en: At noon the shadow was short. What happens after that?
feedback_false.vi: Giữa trưa bóng ngắn. Sau đó thì sao nhỉ?
> dựa trên ô High Sun (câu chính: Mặt Trời cao thì bóng ngắn; ví dụ hai: bóng co lại, nằm sát chân vật).
> SK-194 (22/12): câu cũ chỉ nói lại ô Học. Nay bé phải nghĩ tiếp sau giữa trưa; bé nghĩ bóng dài nhất lúc trưa sẽ cãi. Na vẫn nói đúng.

## Từ vựng

### noon
id: 4f78f242-1f2d-4e1e-a553-bfd0b48fb163
tier: core
term.en: noon
term.vi: giữa trưa; buổi trưa
example.en: At noon, the palm trees have short shadows.
example.vi: Giữa trưa, hàng dừa có bóng ngắn.
image.brief: Dùng lại hình `explore_short`. Từ khoá tìm ảnh (EN): palm trees midday short shadows directly below
image.alt.en: Palm trees at noon with short shadows below
image.alt.vi: Hàng dừa giữa trưa, bóng ngắn ngay dưới gốc

### length
id: 1b43c277-8b2d-49fa-9f5a-82062c3a5ad2
tier: core
term.en: length
term.vi: chiều dài
example.en: The shadows change length during the day.
example.vi: Những cái bóng đổi chiều dài trong ngày.
image.brief: Dùng lại hình `explore_long`. Từ khoá tìm ảnh (EN): lone tree long shadow snow
image.alt.en: A lone tree with a very long shadow on snow
image.alt.vi: Cái cây đứng một mình, bóng rất dài trên tuyết

### opposite
id: 2385d9d6-247d-48e1-8948-f2a34644a165
tier: core
term.en: opposite
term.vi: ngược nhau; phía đối diện
example.en: The shadow is opposite the Sun.
example.vi: Cái bóng ở phía đối diện với Mặt Trời.
image.brief: Dùng lại hình `explore_sides` (giấy cắt).
image.alt.en: A tree's long shadow, morning one way, evening the other
image.alt.vi: Bóng dài của cây, sáng ngả một phía, chiều ngả phía kia

### sundial
id: 12949b22-3362-4e0d-90a9-f52d5078ff55
tier: extra
term.en: sundial
term.vi: đồng hồ mặt trời
example.en: A sundial uses a shadow to show the time.
example.vi: Đồng hồ mặt trời dùng cái bóng để chỉ giờ.
image.brief: [ảnh, đã chọn 03/12] Một đồng hồ mặt trời, kim đổ bóng rõ lên mặt đồng hồ, mặt có khắc chữ số La Mã (designer không tìm được ảnh hợp giấy phép mà không có số; số La Mã chấp nhận, câu chữ không nhắc), không người. Từ khoá tìm ảnh (EN): sundial Roman numerals shadow
image.alt.en: A sundial with Roman numerals and a shadow
image.alt.vi: Đồng hồ mặt trời có chữ số La Mã và một cái bóng

## Thưởng

### zero_shadow_day_card
id: 2265e3ae-7722-493e-a425-3e900bcb3c89
set: light_colour
rarity: common
name.en: Zero shadow day
name.vi: Ngày không bóng
tag.en: Sun right overhead
tag.vi: Mặt Trời ngay đỉnh đầu
fact.en: In the tropics, a few noons have almost no shadows.
fact.vi: Ở vùng nhiệt đới, có vài buổi trưa gần như không có bóng.
image.brief: [ảnh, đã chọn 03/12] Một ki-ốt nhỏ ở Lahaina (Hawaii) giữa trưa ngày không bóng, gần như không thấy bóng dưới chân, chụp ngang tầm; không người làm chủ thể, không chữ. Thẻ vuông. Từ khoá tìm ảnh (EN): Lahaina noon kiosk no shadow
image.alt.en: A small kiosk at noon with almost no shadow
image.alt.vi: Ki-ốt nhỏ giữa trưa gần như không có bóng
> [CẦN KIỂM] Ở giữa hai chí tuyến, mỗi năm có một hoặc hai ngày Mặt Trời ở thiên đỉnh lúc giữa trưa. Nguồn (chưa mở): Astronomical Society of India, "Zero Shadow Day"; NASA, "Subsolar point". Ảnh là Lahaina (khoảng hai mươi mốt độ Bắc, trong chí tuyến; Hawaii gọi là "Lahaina Noon"); `fact` vòng 2 nói "In the tropics" (thay "near the equator") cho khớp ảnh Lahaina; `_topic.md` bảng Thẻ thưởng hàng 6 (M) cần đổi cùng chữ.

## Ghi chú cho hoạ sĩ

- **Hình giấy cắt style E:** ô Học `explore_path` (ba Mặt Trời theo vòng cung, không vẽ bóng), `explore_sides` (hai nửa, bóng ngả ngược nhau); nền Chơi 5:6 (màu trời một ngày, không cây, không Mặt Trời) và bốn thẻ Chơi cùng một cái cây (sáng, trưa, chiều, đêm không bóng); hình câu q4 và bốn thẻ q4 (không vẽ Mặt Trời, bóng ngắn dần).
- **Ảnh mới cần tìm (mười):** ô Học `explore_long` (cây một mình trên tuyết, bóng rất dài), `explore_short` (hàng dừa giữa trưa); lựa chọn `q3_cow`, `q3_rock` (mấy hòn đá nhỏ ở Balos), `q3_snow_tree`, `q3_sunset`; hình câu q5 (hai cây trên bãi cỏ công viên), q6 (ngựa vằn trong vườn thú); từ `sundial` (có số La Mã); thẻ `zero_shadow_day_card` (ki-ốt ở Lahaina).
- **Ảnh mượn:** bài 5 `explore_closer`, `arrange_wall`, `arrange_middle`, `arrange_torch`, `explore_block`, `explore_cloud` (SK-168 B8: bỏ `q2_smell`); bài 1 `arrange_dawn`, `arrange_starry`; *Trái Đất tự quay* `explore_rise`; *Lá làm thức ăn cho cây* `tray_sunlight`; *Rễ hút nước* `q1_flower` (thẻ `q2_colour`; bỏ `q2_salty` bài 1); thẻ `q2_darkness` mượn ảnh bóng sẫm bài 05 hay ảnh mới.
- **Số chỗ dùng mỗi ảnh (tối đa ba):** `explore_short` ba (ô Học, lựa chọn q1, từ noon); `explore_long` ba (ô Học, thẻ q2, từ length); `explore_sides` hai (ô Học, từ opposite). Mọi ảnh khác một chỗ.
- **Đúng khoa học:** bóng ngả **ngược** phía Mặt Trời ở mọi hình; thẻ Trưa bóng ngắn ngay dưới gốc; thẻ Đêm không có bóng (không trăng). Ảnh q5: bóng phải ngả về phía người chụp hay ra xa nguồn sáng, đúng hướng.
- **Màu:** Học: Đường đi của Mặt Trời `vang_hoe`, Mặt Trời thấp `do_son`, Mặt Trời cao `gi_dong`, Hai phía ngược nhau `cham`.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm, có `fact`), `word_list` (noon, length, opposite).
  - Chơi: `arrange_board` `layout: cycle`, bốn ô, `fixed: arrange_s1`, bốn `arrow` có nhãn (bậc 3), `background_image` 5:6. `thinking_tool: feedback_loop`.
  - Khởi động: w1 `single_choice` giấy cắt (trỏ bài 5), w2 `true_false` Đúng.
  - Quiz: `single_choice` (q1, ba lựa chọn), `fill_blank_bank` (q2), `multi_choice` (q3, bốn lựa chọn, **ba** đúng), `order_sequence` (q4, bốn thẻ), `true_false` (q5 Sai; q6 **Đúng**, `speaker: na`, `misconception: shadow_longest_at_noon`). DOK 1, 1, 2, 2, 2, 3.
- **Mũi tên cycle:** nhãn `arrow` của ô là mũi tên **đi vào** ô đó (như `song-ho-va-vong-tuan-hoan-nuoc/vong-tuan-hoan-cua-nuoc`): s1 "Sun rises" (từ đêm tới sáng), s2 "Sun climbs high", s3 "Sun sinks low", s4 "Sun sets".
- **Màn Chơi, ví dụ để kiểm:** đặt Ban đêm ở ô hai → Kiểm tra → thẻ về kho, in `feedback` "The Sun has set. Is there light for a shadow?"; đặt lại đúng → `done`.
- **Giọng đọc:** nghe thử VI "giữa trưa", "hoàng hôn", "đồng hồ mặt trời", "ngựa vằn", "chí tuyến" (chỉ trong ghi chú); EN "noon", "sundial", "zebra".
- **Từ EN có thể ngoài Starters/Movers:** noon, length, opposite, sundial, zebra, sunset, equator.
