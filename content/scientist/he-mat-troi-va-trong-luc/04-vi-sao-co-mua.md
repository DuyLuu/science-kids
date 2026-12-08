---
id: 1ab2572a-882b-4887-aaf0-35ad26c852c4
topic: he-mat-troi-va-trong-luc
slug: vi-sao-co-mua
order: 4
stage: core
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: causal_chain
---

## Tiêu đề
en: Why do we have seasons?
vi: Vì sao có mùa? Trục Trái Đất nghiêng
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` (SK-100). Tên VI dài: pm chốt giữ (SK-101 lượt 2 mục e), header iPhone xuống hai dòng.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-101, ngày 02/12/2026. Bài mẫu Scientist đầu tiên, có đủ ba block mới (`read_passage` có Dừng lại nghĩ, `home_experiment`, `open_response`) để chạy toàn đường markdown → gói → app. Mọi dòng `id:` để trống; phiên chính chạy `ids`.

## Mục tiêu
en: I can explain how Earth's tilt causes the seasons.
vi: Em giải thích được trục Trái Đất nghiêng làm nên các mùa thế nào.
> G1–G5: tên bài, Mục tiêu, ý chính nói một hiện tượng chung của Trái Đất. Ví dụ Việt Nam (miền Nam mùa mưa, mùa khô) chỉ ở đoạn năm và câu q4, đứng cạnh miền bắc nước Úc và Ca-na-đa.
> Kế thừa Discoverer *Hệ Mặt Trời* bài 2 (quỹ đạo gần tròn; hai nửa Trái Đất trái mùa; ý sai "mùa do khoảng cách" đã bác bằng bằng chứng). Bài này không dạy lại các ý đó: Khởi động ôn hai ý, phần Đọc đào sâu cơ chế (trục nghiêng → góc nắng và độ dài ngày). Bé chưa học Discoverer vẫn theo được vì đoạn một và hai nhắc lại.
> Không dạy: số độ nghiêng (chỉ ở dòng cần kiểm), điểm chí, điểm phân, vòng cực, chí tuyến, vành đai mưa nhiệt đới; trọng lực (bài 2, 3).

## Ý chính
1.en: Earth spins on a line that always leans the same way.
1.vi: Trái Đất quay quanh một đường luôn nghiêng về cùng một phía.
2.en: The half leaning towards the Sun gets direct light and long days.
2.vi: Nửa ngả về phía Mặt Trời được nắng chiếu thẳng và có ngày dài.
3.en: Seasons come from the tilt, not from distance.
3.vi: Các mùa đến từ trục nghiêng, không phải từ khoảng cách.
> Từ cụ thể tới trừu tượng: một vật (con quay, đường nghiêng) → điều nó gây ra (nắng thẳng, ngày dài) → kết luận chung (mùa do trục nghiêng, không do khoảng cách). Câu EN mười một · mười hai · tám từ (K9 ≤ 12).
> K1–K16 (SK-133, 08/12): bậc viết lại chữ (bài mẫu SK-101, giữ khung: năm đoạn, một Dừng lại nghĩ sau đoạn ba, một thí nghiệm, một câu hỏi mở, các định dạng câu Quiz); trước trượt (tự chấm, chưa có bản rà riêng): K1 (câu đầu đoạn một có in đậm, đoạn hai có dạng định nghĩa), K8 (ý một và hai gọi tên thuật ngữ), K9 (ý dài), K14 (sáu từ in đậm), K15 (đoạn hai, bốn dồn ý), thiếu câu hỏi trục, thiếu dòng K10, độ dài đoạn (EN 281, VI 270 ký tự, quá trần 260) → sau 0/16 (tự chấm, chờ tester); K14 = 4 (axis, tilt, hemisphere, equator). Bỏ khỏi từ vựng: `season` (id `6f26ac1b-50e5-4768-ac5b-21564f55d364`, đã là từ core của Discoverer *Hệ Mặt Trời* bài 2) và `slant` (id `a9f03420-6bc3-45d0-a686-69812d4e731f`, từ này vẫn còn như từ thường trong đoạn bốn và lựa chọn `q3_slant`, nên đếm tay có thể tính thành năm; xem Thảo luận).
> Ghép ý chính với câu đầu đoạn (đếm tay theo luật 6.2, máy kiểm bằng `validate --key-points`): ý một ↔ đoạn hai "Earth spins like a top that leans to one side." (earth, spin, lean); ý hai ↔ đoạn ba "When your half leans towards the Sun, the Sun climbs high." (half, lean, toward, sun); ý ba ↔ đoạn một "Every year, the seasons come back." (season, come). Ý một với câu đầu đoạn ba chỉ chung "leans" (một), thấp hơn đoạn hai (ba). K8: ý một và hai không có thuật ngữ; ý ba có "tilt" (một thuật ngữ). Màn Tổng kết hiện chưa có luật ghép cho `read_passage` (`KeyPointPictures.match` chỉ đọc `explore_groups`): xem Ghi chú cho dev.

## Khởi động

> Ba câu DOK một. w1, w2 `true_false`, `prior_knowledge` (soạn khi bài một tới ba chưa có file). w3 `single_choice` ôn bài ba (tốc độ cộng lực kéo thành quỹ đạo), `recall_from.kind: lesson`, thêm 02/12 (SK-102 lượt 6) khi bài ba đã có `id`; `id` của w3 để trống, dev chạy `ids`.
> - w1: quỹ đạo gần tròn (Discoverer *Hệ Mặt Trời* bài 2, ô Quỹ đạo). Chuẩn bị bác ý "mùa do khoảng cách" ở q5.
> - w2: hai nửa Trái Đất trái mùa (cùng bài Discoverer, ô Bắc và nam). Câu khẳng định, đáp án Sai.

### w1
id: 0c7f26cd-e5b8-4614-98e6-5214863855fb
format: true_false
version: 1
dok: 1
recall_from.kind: prior_knowledge
recall_from.note.en: Prior knowledge. Earth travels around the Sun once a year, on a path that is almost a circle. In the app this is in the Discoverer topic The Solar System, lesson 2.
recall_from.note.vi: Kiến thức nền. Mỗi năm Trái Đất đi quanh Mặt Trời một vòng, trên đường đi gần như hình tròn. Trong app, ý này ở chủ đề Hệ Mặt Trời của nhóm Discoverer, bài hai.
prompt.en: Earth's path around the Sun is almost a circle.
prompt.vi: Đường Trái Đất đi quanh Mặt Trời gần như một vòng tròn.
image.brief: Dùng lại hình `surface` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): Earth from space Africa
image.alt.en: Earth seen from space
image.alt.vi: Trái Đất nhìn từ vũ trụ
answer: true
hint.en: Picture Earth's yearly trip, seen from high above the Sun.
hint.vi: Em hình dung chuyến đi một năm của Trái Đất, nhìn từ trên cao xuống Mặt Trời nhé.
explanation_correct.en: Yes. The orbit is almost round, so Earth's distance changes only a little.
explanation_correct.vi: Đúng rồi. Quỹ đạo gần như tròn, nên khoảng cách của Trái Đất chỉ đổi một chút.
explanation_wrong.en: It is true. The orbit is nearly round, not a long oval, so the distance hardly changes.
explanation_wrong.vi: Câu này đúng. Quỹ đạo gần tròn, không phải bầu dục dài, nên khoảng cách gần như không đổi.
feedback_false.en: Earth's path is not a long, thin oval. It is nearly round.
feedback_false.vi: Đường đi của Trái Đất không phải hình bầu dục dài. Nó gần như tròn.
> K10: kiến thức nền, và đoạn một nhắc ý "mùa không do khoảng cách". Hình câu hỏi là Trái Đất (vật được nói tới), không phải sơ đồ quỹ đạo, để hình không trả lời thay bé. Ảnh `surface` không thấy vùng Đông Nam Á (đã kiểm ở bài gốc).
> [CẦN KIỂM] Quỹ đạo Trái Đất có độ lệch tâm khoảng không phẩy không mười bảy; khoảng cách tới Mặt Trời đổi khoảng ba phần trăm trong năm (gần nhất khoảng một trăm bốn mươi bảy triệu ki-lô-mét, xa nhất khoảng một trăm năm mươi hai triệu ki-lô-mét). Nguồn (chưa mở): NASA, "Earth Fact Sheet", https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html (trang ghi perihelion, aphelion, eccentricity).

### w2
id: a16d14fc-19d3-4503-98e0-971f37af81ec
format: true_false
version: 1
dok: 1
recall_from.kind: prior_knowledge
recall_from.note.en: Prior knowledge. When the north of Earth has summer, the south has winter. In the app this is in the Discoverer topic The Solar System, lesson 2.
recall_from.note.vi: Kiến thức nền. Khi nửa phía bắc Trái Đất là mùa hè thì nửa phía nam là mùa đông. Trong app, ý này ở chủ đề Hệ Mặt Trời của nhóm Discoverer, bài hai.
prompt.en: All of Earth has summer at the same time.
prompt.vi: Cả Trái Đất cùng có mùa hè một lúc.
image.brief: Dùng lại hình `q4_summer` ở bài `he-mat-troi/trai-dat-quay-quanh-mat-troi-mot-nam`. Từ khoá tìm ảnh (EN): summer beach Mediterranean sunny
image.alt.en: A sunny summer beach
image.alt.vi: Bãi biển mùa hè đầy nắng
answer: false
hint.en: Think about July in Japan and in Australia.
hint.vi: Em nghĩ tới tháng Bảy ở Nhật Bản và ở nước Úc nhé.
explanation_correct.en: When the north has summer, the south has winter, so no season is everywhere.
explanation_correct.vi: Khi nửa phía bắc là mùa hè thì nửa phía nam là mùa đông, nên không mùa nào có khắp nơi cùng lúc.
explanation_wrong.en: In July, Japan has summer while Australia has winter, so the seasons are opposite.
explanation_wrong.vi: Tháng Bảy, Nhật Bản đang mùa hè còn nước Úc đang mùa đông, nên hai nơi trái mùa nhau.
feedback_true.en: If so, Australia and Japan would both be hot in July.
feedback_true.vi: Nếu vậy thì tháng Bảy cả nước Úc và Nhật Bản đều nóng.
> K10: kiến thức nền, và đoạn bốn nhắc "nửa bên kia đang mùa hè". `explanation_correct` đứng một mình được (thẻ ôn "Ý sai → Ý đúng"). Gợi ý khác gợi ý câu q6 của bài Discoverer (bài đó dùng châu Âu).
> [CẦN KIỂM] Tháng Bảy: Nhật Bản mùa hè, nước Úc mùa đông (tháng Sáu tới tháng Tám).

### w3
id: b1cf98c5-0d31-405f-8964-35f9386af3fa
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi-va-trong-luc/trong-luc-giu-cac-hanh-tinh
prompt.en: Earth races along, and the Sun's gravity pulls it in. What path does Earth take?
prompt.vi: Trái Đất lao đi rất nhanh, và trọng lực Mặt Trời kéo nó vào. Trái Đất đi theo đường nào?
image.brief: Dùng lại hình `arrange_sun` ở bài `he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat`.
image.alt.en: The glowing Sun against a black sky
image.alt.vi: Mặt Trời rực sáng trên nền trời đen
hint.en: Remember the ball swinging on a string.
hint.vi: Em nhớ lại quả bóng buộc dây đang quay vòng nhé.
explanation_correct.en: Yes. Speed and the Sun's pull bend Earth's path, so it circles in an orbit.
explanation_correct.vi: Đúng rồi. Tốc độ và lực kéo của Mặt Trời uốn đường đi của Trái Đất, nên nó đi vòng thành quỹ đạo.
explanation_wrong.en: The answer is a loop, because speed and pull together make an orbit.
explanation_wrong.vi: Đáp án là một vòng quanh Mặt Trời, vì tốc độ và lực kéo cùng tạo nên quỹ đạo.
> K10: dựa trên bài 3, đoạn ba và bốn (tốc độ, lực kéo uốn đường đi thành quỹ đạo). Thêm 02/12 (SK-102, pm chốt lượt 6): ôn bài 3 (tốc độ cộng lực kéo thành quỹ đạo), khoảng một ngày sau. Khác câu q2 bài 3 (hỏi "hai điều gì giữ hành tinh", ở đây hỏi "đường đi ra sao"); bốn hình mượn bốn lựa chọn q2 bài 3, cùng khung lựa chọn. Hình câu hỏi trung tính (Mặt Trời), app ẩn vì mọi lựa chọn có hình.

#### option w3_loop
correct: true
label.en: A loop around the Sun
label.vi: Một vòng quanh Mặt Trời
image.brief: Dùng lại hình `q2_both` ở bài `he-mat-troi-va-trong-luc/trong-luc-giu-cac-hanh-tinh`.
image.alt.en: A planet moving around the Sun on a loop
image.alt.vi: Hành tinh đi vòng quanh Mặt Trời

#### option w3_into_sun
correct: false
feedback.en: Earth also moves sideways very fast, so it keeps missing the Sun.
feedback.vi: Trái Đất còn lao ngang rất nhanh, nên cứ trượt qua Mặt Trời.
label.en: Straight into the Sun
label.vi: Lao thẳng vào Mặt Trời
image.brief: Dùng lại hình `q2_pull_only` ở bài `he-mat-troi-va-trong-luc/trong-luc-giu-cac-hanh-tinh`.
image.alt.en: A planet heading straight into the Sun
image.alt.vi: Hành tinh lao thẳng vào Mặt Trời

#### option w3_away
correct: false
feedback.en: That would happen only with no pull. The Sun's gravity bends the path.
feedback.vi: Chỉ khi không có lực kéo mới như vậy. Trọng lực Mặt Trời uốn cong đường đi.
label.en: Straight off into space
label.vi: Bay thẳng ra ngoài vũ trụ
image.brief: Dùng lại hình `q2_speed_only` ở bài `he-mat-troi-va-trong-luc/trong-luc-giu-cac-hanh-tinh`.
image.alt.en: A planet flying away in a straight line
image.alt.vi: Hành tinh bay ra xa theo đường thẳng

#### option w3_wind
correct: false
feedback.en: Space has almost no air, so no wind can push Earth.
feedback.vi: Vũ trụ gần như không có không khí, nên không có gió nào đẩy được Trái Đất.
label.en: Wherever the wind pushes it
label.vi: Theo hướng gió đẩy
image.brief: Dùng lại hình `q2_wind` ở bài `he-mat-troi-va-trong-luc/trong-luc-giu-cac-hanh-tinh`.
image.alt.en: A planet with swirls of wind and sun rays
image.alt.vi: Hành tinh giữa những vòng gió và tia nắng

## Đọc

> Câu hỏi trục: What makes the seasons? · Điều gì làm nên các mùa?
> SK-133 (08/12): viết lại chữ năm đoạn, giữ năm đoạn, một Dừng lại nghĩ sau đoạn ba, một `fact`, hình đoạn, hai lựa chọn Dừng lại nghĩ. Hai trăm mười bảy từ EN (đếm tay: ba mươi chín, bốn mươi hai, bốn mươi bảy, bốn mươi bốn, bốn mươi lăm), mỗi câu tối đa mười hai từ (không câu nào 13–15 từ). Số ký tự mỗi đoạn (bỏ dấu in đậm và `{key}`, đếm tay, làm tròn): EN khoảng 205 · 225 · 250 · 225 · 240, dài nhất đoạn ba khoảng hai trăm năm mươi; VI khoảng 210 · 240 · 230 · 205 · 240, dài nhất khoảng hai trăm bốn mươi. Dưới trần 260 (trước: EN 281, VI 270); máy đếm lại, ios-dev đo lại trên iPhone 16 bật VI.
> Mạch (K15: mỗi đoạn tối đa ba câu ý mới, có câu bổ trợ): hai tin đồn về mùa và một cú "không phải khoảng cách" → con quay nghiêng, trục nghiêng, bán cầu → ngả về Mặt Trời (nắng thẳng, đèn pin, ngày dài) = mùa hè → ngả ra xa (nắng xiên, ngày ngắn) = mùa đông → gần xích đạo ấm quanh năm, xa xích đạo bốn mùa; câu cuối trả lời câu hỏi trục: trục nghiêng, không phải khoảng cách, làm nên các mùa.
> Dừng lại nghĩ sau đoạn ba: bé vừa đọc "Mặt Trời cao thì đất ấm nhanh", đoán điều ngược lại trước khi đọc đoạn bốn. Không chấm (D6).
> Từ in đậm: axis, tilt (dạng `tilted`), hemisphere (đoạn hai), equator (đoạn năm). `season` và `slant` không còn in đậm (SK-133). Đoạn một không còn từ in đậm: thẻ từ đầu tiên của bài nay ở đoạn hai (ios-dev xem test chạm từ in đậm ở đoạn một nếu có).
> Soát K4 và K5 (vòng 2, 08/12): K5 đoạn một thêm câu hỏi dẫn "Is Earth closer to the Sun in summer?" (câu đầu đoạn vẫn "Every year, the seasons come back."; ghép ý ba giữ). Hình ảnh mới: con quay nghiêng (đoạn hai), đèn pin rọi thẳng xuống thành vệt nhỏ sáng (đoạn ba, nối thí nghiệm). K16: đoạn nào cũng không có số. Câu đầu mỗi đoạn không có in đậm, không từ mới, không dạng định nghĩa. Câu "Earth spins like a top" là so sánh mới. Dòng [CẦN KIỂM] bên dưới.
> [CẦN KIỂM] So sánh mới: Trái Đất quay như con quay đang nghiêng (chỉ để hình dung trục nghiêng, không nói Trái Đất lắc như con quay); đèn pin rọi thẳng xuống cho vệt nhỏ sáng (đúng với đèn chiếu vuông góc).
> Hình: bốn hình giấy cắt style E (đoạn một tới bốn là sơ đồ, ảnh không chụp được) và một ảnh chụp (đoạn năm). Đoạn hai có Trái Đất nhìn từ vũ trụ: theo ngoại lệ sơ đồ của Discoverer #7 (SK-065 Quyết định 3), pm đã nới sang mọi chủ đề Scientist mạch Trái Đất và bầu trời (SK-101 lượt 2 mục d).

### read
id: d69a17ca-32cc-44b2-b651-09373013decc
type: read_passage
version: 1
stop.after: 3
stop.question.en: In winter, the Sun stays low. Will the ground warm faster or slower?
stop.question.vi: Mùa đông, Mặt Trời ở thấp. Mặt đất sẽ ấm nhanh hơn hay chậm hơn?

#### paragraph read_p1
text.en: Every year, the seasons come back. Summer is hot and winter is cold. Is Earth closer to the Sun in summer? Many people guess so. But that is not the reason. The real reason starts with how Earth leans.
text.vi: Năm nào các mùa cũng trở lại. Mùa hè nóng còn mùa đông lạnh. Mùa hè, Trái Đất có gần Mặt Trời hơn không? Nhiều người đoán là có. Nhưng đó không phải lý do. Lý do thật bắt đầu từ cách Trái Đất ngả sang một bên.
image.brief: [hình vẽ] Giấy cắt style E (SK-101), hai khung cùng một cảnh đặt cạnh nhau (trái hè, phải đông; khung đoạn đọc là ba trên hai, nằm ngang): một cây lớn trên ngọn đồi thấp. Khung trái mùa hè: cây đầy lá xanh, cỏ xanh, Mặt Trời vàng hoè ở cao gần đỉnh khung. Khung phải mùa đông: cùng cây trụi lá, đồi phủ tuyết trắng, Mặt Trời nhỏ ở thấp sát chân trời. Hai khung cùng góc nhìn, cùng vị trí cây, chỉ khác mùa và độ cao Mặt Trời. Không người, không con vật, không mũi tên, không chữ, không số.
image.alt.en: The same tree and hill in summer and in winter
image.alt.vi: Cùng một cái cây trên đồi vào mùa hè và mùa đông
> Ý "nhiều người đoán Trái Đất lại gần Mặt Trời" là ý sai `seasons_from_distance`; đoạn này chỉ nêu, đoạn bốn (fact) và câu q5 bác.

#### paragraph read_p2
text.en: Earth spins like a top that leans to one side. It spins around an imaginary line, the **axis**, through the Poles. The axis is **tilted**{tilt}, and it always leans the same way. Each half, a **hemisphere**, takes turns leaning towards the Sun.
text.vi: Trái Đất quay như một con quay đang nghiêng về một bên. Nó quay quanh một đường tưởng tượng xuyên qua hai cực, gọi là trục. Trục này nghiêng, và luôn nghiêng về cùng một phía. Mỗi nửa Trái Đất, gọi là bán cầu, lần lượt ngả về phía Mặt Trời.
image.brief: [hình vẽ] Giấy cắt style E (SK-101), sơ đồ không đúng tỉ lệ, nhìn ngang mặt phẳng quỹ đạo. Nền vũ trụ chàm sẫm, vài chấm sao. Giữa khung là đĩa Mặt Trời vàng hoè, không vẽ mặt. Hai bên Mặt Trời là hai bản Trái Đất (bộ mảnh chung của Discoverer #7: biển xanh, vài mảng đất xanh lá tròn méo không giống châu lục thật nào, vài dải mây trắng), mỗi bản có một que trục mảnh màu mực xuyên qua hai cực. Hai que trục **nghiêng cùng một góc, cùng một phía** (nghiêng sang phải khoảng một phần tư góc vuông), để thấy trục luôn chỉ một hướng: bản bên trái có nửa trên ngả về Mặt Trời, bản bên phải có nửa dưới ngả về Mặt Trời. Một dải quỹ đạo kem nhạt mảnh nối hai bản (gần tròn, nhìn nghiêng nên dẹt). Nửa Trái Đất quay về Mặt Trời tô giấy sáng, nửa kia chàm sẫm. Không mũi tên, không chữ, không số, không đường xích đạo, không bản đồ.
image.alt.en: Earth at two points of its orbit, tilted one way
image.alt.vi: Trái Đất ở hai chỗ trên quỹ đạo, trục nghiêng về cùng một phía
> [CẦN KIỂM] Trục Trái Đất nghiêng khoảng hai mươi ba phẩy bốn độ so với đường vuông góc với mặt phẳng quỹ đạo, và gần như giữ nguyên hướng trong không gian suốt năm. Nguồn (chưa mở): NASA Space Place, "What Causes the Seasons?", https://spaceplace.nasa.gov/seasons/en/ (trang nói mùa do trục nghiêng, không do khoảng cách); NASA, "Earth Fact Sheet" (obliquity). Chữ cho trẻ không nói số độ.
> Hình không có đường xích đạo để không lộ thẻ `q1_equator`.

#### paragraph read_p3
text.en: When your half leans towards the Sun, the Sun climbs high. Its light hits the ground directly, in a small patch. A torch pointed straight down also makes a small, bright patch. So the ground warms up fast, and long days keep it warming. That is summer.
text.vi: Khi nửa của em ngả về phía Mặt Trời, Mặt Trời lên cao. Nắng chiếu thẳng xuống đất, dồn vào một vệt nhỏ. Đèn pin rọi thẳng xuống cũng cho một vệt nhỏ, sáng. Nên đất ấm lên nhanh, và ngày dài giữ cho đất ấm mãi. Đó là mùa hè.
image.brief: [hình vẽ] Giấy cắt style E (SK-101), cảnh nhìn ngang: một cánh đồng phẳng màu cỏ, trên cao gần đỉnh khung là đĩa Mặt Trời vàng hoè. Một chùm nắng là dải giấy vàng nhạt trong mờ, thẳng đứng, hẹp, đổ từ Mặt Trời xuống, chạm đất thành một vệt sáng nhỏ, đậm màu. Bầu trời xanh sáng. Không mũi tên, không chữ, không số, không người. Cùng bố cục, cùng cánh đồng với hình đoạn bốn (cặp so sánh, luật khung 8).
image.alt.en: A high Sun shining straight down on a small patch
image.alt.vi: Mặt Trời trên cao chiếu thẳng xuống một vệt nhỏ trên cánh đồng
> [CẦN KIỂM] Nắng chiếu càng thẳng (Mặt Trời càng cao) thì năng lượng trên mỗi mét vuông mặt đất càng lớn; ngày dài thêm thời gian nhận nắng. Nguồn (chưa mở): NASA Space Place, như trên; NOAA SciJinks, "What Causes the Seasons?", https://scijinks.gov/earths-seasons/ .

#### think read_think_faster
label.en: It warms faster
label.vi: Ấm nhanh hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-101), cùng cánh đồng của đoạn ba, mặt đất màu vàng cam ấm, vài dải hơi nóng gợn sóng mảnh bốc lên từ mặt đất; không vẽ Mặt Trời. Không mũi tên, không chữ, không số, không nhiệt kế.
image.alt.en: A field with heat rising from the ground
image.alt.vi: Cánh đồng có hơi nóng bốc lên từ mặt đất

#### think read_think_slower
label.en: It warms more slowly
label.vi: Ấm chậm hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-101), cùng cánh đồng của đoạn ba, mặt đất màu cỏ úa nhạt, phủ một lớp sương giá trắng mỏng lấm tấm; không vẽ Mặt Trời. Không mũi tên, không chữ, không số, không nhiệt kế.
image.alt.en: A field with a thin layer of frost
image.alt.vi: Cánh đồng phủ một lớp sương giá mỏng
> Hai lựa chọn không vẽ Mặt Trời để hình là kết quả, không là gợi ý. Không chấm; đoạn bốn cho câu trả lời.

#### paragraph read_p4
text.en: Six months later, your half leans away, and days are short. The Sun stays low, so its light comes in at a slant. The same light spreads over a bigger patch, so it warms slowly. That is winter, while the other half has summer.
text.vi: Sáu tháng sau, nửa của em ngả ra xa, và ngày ngắn đi. Mặt Trời ở thấp, nên nắng chiếu xiên. Cùng lượng nắng ấy trải ra một vệt rộng hơn, nên đất ấm chậm. Đó là mùa đông, còn nửa bên kia đang mùa hè.
image.brief: [hình vẽ] Giấy cắt style E (SK-101), cùng cánh đồng, cùng khung, cùng góc nhìn với hình đoạn ba; chỉ khác: đĩa Mặt Trời nhỏ ở thấp gần chân trời bên trái, chùm nắng là dải giấy vàng nhạt trong mờ **xiên**, cùng bề rộng chùm như đoạn ba, chạm đất thành một vệt sáng dài, rộng gấp mấy lần và nhạt màu hơn. Bầu trời xanh nhạt hơi xám. Không mũi tên, không chữ, không số, không người, không tuyết (để không lẫn với lựa chọn Dừng lại nghĩ).
image.alt.en: A low Sun slanting its light over a wide patch
image.alt.vi: Mặt Trời thấp chiếu xiên xuống một vệt rộng trên cánh đồng
fact.en: Earth is closest to the Sun in early January. That is winter in the north!
fact.vi: Trái Đất ở gần Mặt Trời nhất vào đầu tháng Một. Lúc đó nửa phía bắc đang là mùa đông!
> [CẦN KIỂM] Trái Đất qua điểm cận nhật khoảng ngày hai tới ngày năm tháng Một mỗi năm, khi bán cầu bắc đang mùa đông. Nguồn (chưa mở): NASA Space Place, "What Causes the Seasons?", https://spaceplace.nasa.gov/seasons/en/ ; NASA, "Earth Fact Sheet" (perihelion). Câu này là bằng chứng cho ý chính ba và câu q5; không trùng `fact` thẻ thưởng.
> SK-133: "days are short" nằm cùng câu đầu với "leans away", không đứng riêng và không nói "ngày ngắn nên là mùa đông" (ngày ngắn chỉ là một phần lý do; lý do chính là nắng xiên trải rộng).

#### paragraph read_p5
text.en: Near the middle line of Earth, the Sun stays high all year. That line is the **equator**. So places like southern Vietnam stay warm, with rainy and dry seasons. Far from it, Canada has four clear seasons. So the tilt, not distance, makes the seasons.
text.vi: Gần đường chạy quanh giữa Trái Đất, Mặt Trời luôn lên cao. Đường ấy là xích đạo. Nên những nơi như miền Nam Việt Nam ấm quanh năm, có mùa mưa và mùa khô. Xa xích đạo, Ca-na-đa có bốn mùa rõ rệt. Vậy trục nghiêng, không phải khoảng cách, làm nên các mùa.
image.brief: [ảnh] Ruộng lúa vùng nhiệt đới ngập nước giữa mùa mưa, mây mưa xám thấp phủ trời, màn mưa ở xa; chụp từ xa; không người làm chủ thể, không nhà làm chủ thể, không biển báo, không chữ. Không cần là Việt Nam (ô nói ý chung, G5). Câu q4 dùng lại cho lựa chọn đúng. Designer đã chọn ảnh 02/12 (ruộng lúa ngập ở Chiang Rai, CC0). Từ khoá tìm ảnh (EN): monsoon rain rice field tropical
image.alt.en: Rain clouds over flooded rice fields
image.alt.vi: Mây mưa trên ruộng lúa ngập nước
> SK-133 (08/12): đoạn năm viết lại (khoảng 244 ký tự EN, 245 VI; trước 246 và 212 sau hai lần rút để vừa iPhone, ios-dev đo lại). Nhắc "miền bắc nước Úc" đã bỏ (đoạn còn miền Nam Việt Nam và Ca-na-đa, vẫn G5); `q4` vẫn khớp (hint "how high the Sun gets", "stays warm"). Chữ đoạn chỉ nói "mùa mưa", không nói "mưa rào lớn", nên khớp ảnh ruộng ngập dưới mây mưa. Câu cuối là câu trả lời câu hỏi trục.
> Đoạn năm sửa lần hai 02/12 (SK-102, nợ SK-101: bật VI trên iPhone 16 vẫn thiếu khoảng hai mươi mốt điểm): gộp câu một và hai ("Sun stays high, so it is warm all year"), bỏ câu "The light hits directly" (đoạn ba đã nói nắng thẳng), dời "instead" về cuối câu, rút câu Ca-na-đa. Còn bốn mươi ba từ; khoảng hai trăm bốn mươi sáu ký tự EN và hai trăm mười hai ký tự VI (đếm tay, trước khoảng 283 và 266), dưới đích 250 / 240. Giữ đủ ý: gần xích đạo nắng cao, ấm quanh năm; nhiều nơi có mùa mưa, mùa khô (miền Nam Việt Nam, miền bắc nước Úc); xa xích đạo bốn mùa (Ca-na-đa). Câu q4 (`hint` "how high the Sun gets", `explanation` "stays warm") vẫn khớp. VI "lại có" mang nghĩa "instead".
> [CẦN KIỂM] (1) Gần xích đạo, Mặt Trời buổi trưa lên cao quanh năm, nhiệt độ ít đổi theo mùa. (2) Nhiều nơi nhiệt đới có mùa mưa và mùa khô (do vành đai mưa dịch theo Mặt Trời; chữ cho trẻ không nói lý do này). (3) Miền Nam Việt Nam: mùa mưa khoảng tháng Năm tới tháng Mười Một, mùa khô khoảng tháng Mười Hai tới tháng Tư. (4) Miền bắc nước Úc (vùng Darwin): mùa mưa khoảng tháng Mười Một tới tháng Tư, mùa khô khoảng tháng Năm tới tháng Mười. (5) Ca-na-đa có bốn mùa rõ. Nguồn (chưa mở): Bureau of Meteorology (Úc), "Climate of Darwin" hoặc trang mùa của người bản địa Top End, http://www.bom.gov.au/climate/ ; Met Office, "What are the tropics?"; nguồn Việt Nam cho mùa mưa Nam Bộ (Trung tâm Dự báo khí tượng thuỷ văn quốc gia). Người duyệt chuyên môn xem có cần nói "gần xích đạo" thay cho "vùng nhiệt đới" không (Darwin ở khoảng mười hai độ nam).
> Miền Bắc Việt Nam (có mùa đông lạnh) không nhắc, để đoạn không rối; G5 giữ vì miền Nam Việt Nam đứng cạnh nước Úc và Ca-na-đa.

### new_words
id: 653d3677-de4c-48c8-b53f-72f714a67687
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: axis, tilt, hemisphere, equator

## Chơi

> Ráp chuỗi nhân quả `arrange_board` / `row` (khớp `thinking_tool: causal_chain`): từ trục nghiêng tới mùa hè, đúng mạch đoạn hai và ba. Sáu ô, ô một đặt sẵn (trục nghiêng), bé đặt năm thẻ (trong `arrange_card_count` bốn tới sáu của Scientist). Chế độ `check_all`: đặt đủ rồi kiểm tra.
> Cả bảng là hình giấy cắt style E, thẻ vuông một trên một. Không trùng câu Quiz nào (Quiz không có câu `order_sequence`).

### arrange
id: 78024361-08d9-46e3-8285-8ddbc80f48f1
type: arrange_board
version: 1
layout: row
prompt.en: How does the tilt bring summer? Build the chain.
prompt.vi: Trục nghiêng mang mùa hè tới thế nào? Em ráp chuỗi nhé.
fixed: arrange_s1
messages.start.en: The tilted axis is set. What does it cause next?
messages.start.vi: Trục nghiêng đã đặt sẵn. Nó gây ra điều gì tiếp theo?
messages.done.en: Yes! The tilt leads, step by step, to summer.
messages.done.vi: Đúng rồi! Trục nghiêng dẫn tới mùa hè, từng bước một.

#### slot arrange_s1
answer: arrange_tilt

#### slot arrange_s2
answer: arrange_lean

#### slot arrange_s3
answer: arrange_high

#### slot arrange_s4
answer: arrange_packed

#### slot arrange_s5
answer: arrange_warm

#### slot arrange_s6
answer: arrange_summer

#### card arrange_tilt
label.en: The axis is tilted
label.vi: Trục đang nghiêng
image.brief: [hình vẽ] Giấy cắt style E (SK-101), thẻ vuông: một Trái Đất (bộ mảnh chung) với que trục mực nghiêng sang phải, nền chàm sẫm; không Mặt Trời, không chữ, không mũi tên.
image.alt.en: Earth with a tilted axis
image.alt.vi: Trái Đất có trục nghiêng

#### card arrange_lean
label.en: Our half leans to the Sun
label.vi: Nửa của mình ngả về Mặt Trời
image.brief: [hình vẽ] Giấy cắt style E (SK-101), thẻ vuông: một góc đĩa Mặt Trời vàng hoè ở mép trái, Trái Đất trục nghiêng có nửa trên ngả về phía Mặt Trời, nửa trên tô giấy sáng; không chữ, không mũi tên.
image.alt.en: Earth's top half leaning towards the Sun
image.alt.vi: Nửa trên Trái Đất ngả về phía Mặt Trời
feedback.en: A tilted axis means one half of Earth leans towards the Sun.
feedback.vi: Trục nghiêng làm một nửa Trái Đất ngả về phía Mặt Trời.

#### card arrange_high
label.en: Sun high in the sky
label.vi: Mặt Trời lên cao
image.brief: [hình vẽ] Giấy cắt style E (SK-101), thẻ vuông: bầu trời xanh sáng, đĩa Mặt Trời vàng hoè ở gần đỉnh thẻ, một dải mặt đất mỏng ở đáy; không chùm nắng, không chữ, không mũi tên.
image.alt.en: The Sun high in a blue sky
image.alt.vi: Mặt Trời trên cao giữa trời xanh
feedback.en: When our half leans towards the Sun, where does the Sun climb?
feedback.vi: Khi nửa của mình ngả về Mặt Trời, Mặt Trời lên tới đâu?

#### card arrange_packed
label.en: Light packed in a small patch
label.vi: Nắng dồn vào một vệt nhỏ
image.brief: [hình vẽ] Giấy cắt style E (SK-101), thẻ vuông, cận mặt đất: một vệt sáng tròn nhỏ, đậm màu vàng hoè trên nền đất cỏ, chùm nắng thẳng đứng hẹp đổ xuống vệt đó; không thấy Mặt Trời, không chữ, không mũi tên.
image.alt.en: A small, bright patch of sunlight on the ground
image.alt.vi: Một vệt nắng nhỏ, sáng trên mặt đất
feedback.en: Light from high up hits directly. What does that do to its patch?
feedback.vi: Nắng từ trên cao chiếu thẳng. Vệt nắng khi đó sẽ thế nào?

#### card arrange_warm
label.en: Ground warms up quickly
label.vi: Mặt đất ấm lên nhanh
image.brief: Dùng lại hình `read_think_faster`, cắt riêng bản vuông.
image.alt.en: A field with heat rising from the ground
image.alt.vi: Cánh đồng có hơi nóng bốc lên từ mặt đất
feedback.en: Light packed into a small patch heats that patch fast.
feedback.vi: Nắng dồn vào một vệt nhỏ thì vệt đó nóng lên nhanh.

#### card arrange_summer
label.en: It is summer
label.vi: Đang là mùa hè
image.brief: [hình vẽ] Giấy cắt style E (SK-101), thẻ vuông: một hàng cây đầy lá xanh bên bờ cỏ xanh, vài bông hoa dại, trời xanh sáng không mây; khác cây, khác đồi với `read_p1` (ảnh đó đã đủ ba chỗ). Không người, không chữ, không mũi tên, không Mặt Trời.
image.alt.en: Green trees and flowers on a sunny summer day
image.alt.vi: Hàng cây xanh và hoa trong một ngày hè nắng
feedback.en: Warm ground and long days bring which season?
feedback.vi: Đất ấm và ngày dài mang tới mùa nào?
> SK-133 (08/12): nhãn thẻ "Tilted axis" và "Summer" (hai từ và một từ; máy `terms` đếm "tilted axis" và "summer" như từ khoá, HEAD K14 = 7) đổi thành "The axis is tilted" và "It is summer" (bốn và ba từ, máy không đếm). Cùng nghĩa, giữ `version`. Dev kiểm lại ví dụ màn Chơi ở Ghi chú cho dev ("Tilted axis" → "The axis is tilted").
> `feedback` nói nguyên nhân hay hệ quả của chính thẻ, không nói ô số mấy. Scientist in câu này, bé bấm loa mới nghe.

## Thí nghiệm

> Thí nghiệm mô hình góc nắng: đèn pin là Mặt Trời, giấy kẻ ô là mặt đất. Nối thẳng đoạn ba, bốn và câu q2. Đồ dùng bốn món, đều trong thư viện `material_ids`. Không lửa, không dao, không điện lưới, không nước nóng. Đèn pin chạy pin; người lớn cầm đèn (`adult.*` ở bước hai, ba).
> Kết quả ở nhà có thể khác (đèn chiếu loang, giấy nhỏ): Quan sát không chấm (D6), Giải thích nói điều thường thấy.

### exp
id: d381b0d7-de49-493d-94d9-617d6a7ac13e
type: home_experiment
version: 1
minutes: 10
title.en: Straight and slanted light
title.vi: Nắng thẳng, nắng xiên
goal.en: See how slanted light spreads out.
goal.vi: Xem ánh sáng chiếu xiên trải rộng ra thế nào.
safety.en: Use a battery torch only. Never shine it into anyone's eyes.
safety.vi: Chỉ dùng đèn pin chạy pin. Không bao giờ chiếu vào mắt ai.
predict.question.en: If you tilt the torch, what will happen to the patch of light?
predict.question.vi: Nếu em nghiêng đèn pin, vệt sáng sẽ thế nào?
observe.question.en: What happened to the patch when the torch was tilted?
observe.question.vi: Khi nghiêng đèn pin, vệt sáng đã thế nào?
explanation.en: The same light spread over more squares, so each square got less light. Low winter sunlight spreads out in the same way. Each part of the ground gets less heat, so it warms more slowly.
explanation.vi: Cùng một lượng ánh sáng trải ra nhiều ô hơn, nên mỗi ô nhận ít sáng hơn. Nắng mùa đông chiếu thấp cũng trải ra như vậy. Mỗi chỗ trên mặt đất nhận ít hơi ấm hơn, nên ấm lên chậm hơn.
> Giải thích ba mươi bốn từ EN.

#### material exp_torch
material_id: torch
label.en: torch (battery)
label.vi: đèn pin (chạy pin)

#### material exp_paper
material_id: squared_paper
label.en: squared paper
label.vi: giấy kẻ ô

#### material exp_pencil
material_id: pencil
label.en: pencil
label.vi: bút chì

#### material exp_ruler
material_id: ruler
label.en: ruler
label.vi: thước kẻ

#### predict exp_pred_bigger
label.en: It gets bigger and dimmer
label.vi: To hơn và mờ hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-101), nhìn từ trên xuống tờ giấy kẻ ô trên bàn gỗ: một vệt sáng bầu dục dài, rộng, màu vàng rất nhạt. Không đèn pin, không tay, không chữ, không số, không mũi tên. Ba hình Dự đoán cùng tờ giấy, cùng góc nhìn, chỉ khác vệt sáng.
image.alt.en: A big, pale patch of light on squared paper
image.alt.vi: Vệt sáng to, nhạt trên giấy kẻ ô

#### predict exp_pred_smaller
label.en: It gets smaller and brighter
label.vi: Nhỏ hơn và sáng hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-101), cùng tờ giấy kẻ ô, cùng góc nhìn như `exp_pred_bigger`: một vệt sáng tròn rất nhỏ, vàng đậm. Không đèn pin, không tay, không chữ, không số.
image.alt.en: A small, bright patch of light on squared paper
image.alt.vi: Vệt sáng nhỏ, đậm trên giấy kẻ ô

#### predict exp_pred_same
label.en: It stays the same
label.vi: Vẫn như cũ
image.brief: [hình vẽ] Giấy cắt style E (SK-101), cùng tờ giấy kẻ ô, cùng góc nhìn: một vệt sáng tròn cỡ vừa, vàng vừa, ở giữa tờ giấy. Không đèn pin, không tay, không chữ, không số.
image.alt.en: A round patch of light on squared paper
image.alt.vi: Vệt sáng tròn trên giấy kẻ ô

#### step exp_s1
text.en: Put the squared paper flat on a table. Make the room a little darker.
text.vi: Đặt tờ giấy kẻ ô nằm phẳng trên bàn. Làm phòng tối bớt một chút.
image.brief: [hình vẽ] Giấy cắt style E (SK-101), tờ giấy kẻ ô nằm trên mặt bàn gỗ, cạnh đó bút chì và thước kẻ; phòng hơi tối, rèm cửa khép. Không người, không tay, không chữ, không số trên thước.
image.alt.en: Squared paper, a pencil and a ruler on a table
image.alt.vi: Giấy kẻ ô, bút chì và thước kẻ trên bàn

#### step exp_s2
text.en: Hold the torch straight down, thirty centimetres above the paper. Draw around the light.
text.vi: Cầm đèn pin chiếu thẳng xuống, cách tờ giấy ba mươi xăng-ti-mét. Vẽ viền quanh vệt sáng.
adult.en: A grown-up holds the torch. You draw.
adult.vi: Người lớn cầm đèn, em vẽ.
image.brief: [hình vẽ] Giấy cắt style E (SK-101), sơ đồ nhìn ngang: đèn pin dựng thẳng đứng phía trên tờ giấy kẻ ô, chùm sáng là dải giấy vàng nhạt trong mờ thẳng xuống, tạo vệt tròn nhỏ có viền bút chì; cây thước dựng cạnh để thấy khoảng cách. Không vẽ tay (đèn như treo trong sơ đồ), không chữ, không số trên thước, không mũi tên.
image.alt.en: A torch shining straight down on squared paper
image.alt.vi: Đèn pin chiếu thẳng xuống giấy kẻ ô

#### step exp_s3
text.en: Keep it thirty centimetres away, but tilt the torch. Draw around the new patch.
text.vi: Vẫn giữ cách ba mươi xăng-ti-mét, nhưng nghiêng đèn pin. Vẽ viền quanh vệt sáng mới.
adult.en: A grown-up tilts the torch. You draw.
adult.vi: Người lớn nghiêng đèn, em vẽ.
image.brief: [hình vẽ] Giấy cắt style E (SK-101), cùng sơ đồ với bước hai: đèn pin nghiêng khoảng nửa góc vuông, chùm sáng xiên, tạo vệt bầu dục dài có viền bút chì; vệt tròn của bước hai vẫn còn viền bút chì mờ bên cạnh. Không tay, không chữ, không số, không mũi tên.
image.alt.en: A tilted torch making a long patch of light
image.alt.vi: Đèn pin nghiêng tạo vệt sáng dài

#### step exp_s4
text.en: Count the squares inside each patch. Which patch looks brighter?
text.vi: Đếm số ô trong mỗi vệt sáng. Vệt nào trông sáng hơn?
image.brief: [hình vẽ] Giấy cắt style E (SK-101), nhìn từ trên xuống tờ giấy kẻ ô có hai viền bút chì: một vòng tròn nhỏ và một hình bầu dục dài; vài ô trong mỗi viền được đánh dấu chấm nhỏ. Không đèn, không tay, không chữ, không số.
image.alt.en: Two pencil outlines on squared paper: one small, one long
image.alt.vi: Hai viền bút chì trên giấy kẻ ô, một nhỏ, một dài
> Bước dài nhất: bước ba, mười bốn từ cộng bảy từ người lớn, hai mươi mốt từ (bước hai hai mươi từ). "thirty centimetres" viết bằng chữ, không viết tắt; thước kẻ ba mươi xăng-ti-mét phổ biến nên dùng chính thước để đo. [CẦN KIỂM] Nếu thước nhà bé chỉ dài hai mươi xăng-ti-mét thì bước vẫn làm được (đo hai lần); PM xem có cần câu "về chừng một cây thước dài" không.

#### observe exp_obs_bigger
label.en: It got bigger and dimmer
label.vi: To hơn và mờ hơn
image.brief: Dùng lại hình `exp_pred_bigger`.
image.alt.en: A big, pale patch of light on squared paper
image.alt.vi: Vệt sáng to, nhạt trên giấy kẻ ô

#### observe exp_obs_smaller
label.en: It got smaller and brighter
label.vi: Nhỏ hơn và sáng hơn
image.brief: Dùng lại hình `exp_pred_smaller`.
image.alt.en: A small, bright patch of light on squared paper
image.alt.vi: Vệt sáng nhỏ, đậm trên giấy kẻ ô

#### observe exp_obs_same
label.en: It stayed the same
label.vi: Vẫn như cũ
image.brief: Dùng lại hình `exp_pred_same`.
image.alt.en: A round patch of light on squared paper
image.alt.vi: Vệt sáng tròn trên giấy kẻ ô
> Quan sát dùng lại đúng ba hình Dự đoán (hai màn khác nhau, không cùng lúc trên màn): bé so điều đoán với điều thấy. Mỗi hình hai chỗ.

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `fill_blank_bank` (q1), `single_choice` bốn lựa chọn (q2, q4, q5), `multi_choice` (q3, hai đáp án đúng trong năm), `true_false` lời Na (q6). Hai câu misconception: q5 `seasons_from_distance`, q6 `tilt_brings_closer`.
> Kiểu hình: q1, q2, q3, q5 toàn hình giấy cắt (sơ đồ); q4 toàn ảnh chụp; q6 một hình giấy cắt.

### q1
id: 2da7b969-2361-4cbd-bc63-4127958d908d
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: [hình vẽ] Giấy cắt style E (SK-101), một con quay gỗ đang quay, hơi nghiêng, trên mặt bàn; vài vệt mờ quanh thân cho thấy đang quay. Không tay, không chữ, không mũi tên. Từ `tilt` dùng lại.
image.alt.en: A spinning top leaning a little as it spins
image.alt.vi: Con quay hơi nghiêng khi đang quay
sentence.en: Earth spins around an imaginary line called its {1}.
sentence.vi: Trái Đất tự quay quanh một đường tưởng tượng gọi là {1}.
answers: q1_axis
hint.en: Think of a spinning top. What does it turn around?
hint.vi: Em nghĩ tới con quay. Nó quay quanh cái gì?
explanation_correct.en: Yes. Like a top, Earth spins around a line through its Poles, the axis.
explanation_correct.vi: Đúng rồi. Như con quay, Trái Đất quay quanh một đường xuyên qua hai cực, là trục.
explanation_wrong.en: The word is axis, because a top spins around its axis and so does Earth.
explanation_wrong.vi: Từ cần điền là trục, vì con quay quay quanh trục của nó và Trái Đất cũng vậy.
> K10: dựa trên đoạn hai (con quay nghiêng; đường tưởng tượng xuyên qua hai cực là trục). Đây là câu "định nghĩa → tên" duy nhất của bài (tối đa hai, K11).
> Câu Từ mới (SK-047): ô trống là từ core `axis`; câu không chứa gốc từ. Bốn thẻ là bốn từ core của bài trừ `tilt` (tính từ, khác loại), cùng là danh từ số ít. Mỗi thẻ một sơ đồ Trái Đất giấy cắt cùng cỡ, mỗi sơ đồ làm nổi một thứ khác nhau.

#### bank q1_axis
label.en: axis
label.vi: trục
image.brief: [hình vẽ] Giấy cắt style E (SK-101), một Trái Đất (bộ mảnh chung) có que trục mực xuyên qua hai cực, que nghiêng nhẹ, nền chàm sẫm. Không xích đạo, không quỹ đạo, không chữ, không mũi tên. Từ `axis` dùng lại.
image.alt.en: Earth with a thin rod through its poles
image.alt.vi: Trái Đất có một que mảnh xuyên qua hai cực

#### bank q1_orbit
label.en: orbit
label.vi: quỹ đạo
feedback.en: An orbit is Earth's path around the Sun, not a line through Earth.
feedback.vi: Quỹ đạo là đường Trái Đất đi quanh Mặt Trời, không phải đường xuyên qua Trái Đất.
image.brief: [hình vẽ] Giấy cắt style E (SK-101), Mặt Trời vàng hoè ở giữa, dải quỹ đạo kem gần tròn quanh đó, một Trái Đất nhỏ trên dải; nền chàm sẫm. Không que trục, không chữ, không mũi tên.
image.alt.en: Earth on a path around the Sun
image.alt.vi: Trái Đất trên đường đi quanh Mặt Trời

#### bank q1_equator
label.en: equator
label.vi: xích đạo
feedback.en: The equator goes around Earth's middle. Earth does not spin around it.
feedback.vi: Xích đạo chạy vòng quanh giữa Trái Đất. Trái Đất không quay quanh nó.
image.brief: [hình vẽ] Giấy cắt style E (SK-101), một Trái Đất (bộ mảnh chung) có một dải giấy kem mảnh chạy ngang vòng quanh chính giữa; nền chàm sẫm. Không que trục, không chữ, không mũi tên. Từ `equator` dùng lại.
image.alt.en: Earth with a band around its middle
image.alt.vi: Trái Đất có một dải chạy quanh chính giữa

#### bank q1_hemisphere
label.en: hemisphere
label.vi: bán cầu
feedback.en: A hemisphere is one half of Earth, not a line.
feedback.vi: Bán cầu là một nửa Trái Đất, không phải một đường.
image.brief: [hình vẽ] Giấy cắt style E (SK-101), một Trái Đất (bộ mảnh chung) có nửa trên tô giấy sáng, nửa dưới phủ một lớp giấy chàm trong mờ; nền chàm sẫm. Không que trục, không dải xích đạo riêng, không chữ, không mũi tên. Từ `hemisphere` dùng lại.
image.alt.en: Earth with its top half lit up
image.alt.vi: Trái Đất có nửa trên sáng lên

### q2
id: 7d5d3736-2088-4331-825f-3ef6312e39d0
format: single_choice
version: 1
dok: 2
prompt.en: Look at the Sun in each picture. When does the field warm up most?
prompt.vi: Em nhìn Mặt Trời trong từng hình. Lúc nào cánh đồng ấm lên nhiều nhất?
image.brief: [hình vẽ] Giấy cắt style E (SK-101), cánh đồng phẳng màu cỏ kéo dài tới chân trời, bầu trời trống; không vẽ Mặt Trời, không nắng, không chữ.
image.alt.en: A flat field under an empty sky
image.alt.vi: Cánh đồng phẳng dưới bầu trời trống
hint.en: Think about which light gets packed into the smallest patch.
hint.vi: Em nghĩ xem nắng nào dồn vào vệt nhỏ nhất nhé.
explanation_correct.en: Light from high overhead hits directly, so its heat is packed tightly.
explanation_correct.vi: Nắng từ trên đỉnh đầu chiếu thẳng, nên hơi ấm dồn lại một chỗ.
explanation_wrong.en: The answer is the Sun high overhead, so its light hits directly and warms most.
explanation_wrong.vi: Đáp án là Mặt Trời trên đỉnh đầu, nên nắng chiếu thẳng và làm ấm nhiều nhất.
> K10: dựa trên đoạn ba (Mặt Trời cao, nắng thẳng, vệt nhỏ, ấm nhanh) và đoạn bốn (Mặt Trời thấp, nắng xiên, vệt rộng, ấm chậm). DOK 2: áp đoạn ba, bốn vào bốn độ cao Mặt Trời mới (không chỉ hai cảnh của bài). Bốn hình cùng cánh đồng, cùng khung (luật khung 8), chỉ khác độ cao Mặt Trời và chùm nắng; khác bố cục hình đoạn ba, bốn (vẽ mới, Mặt Trời to hơn, chùm nắng không vẽ vệt trên đất) để không trùng ảnh.

#### option q2_overhead
correct: true
label.en: Sun high overhead
label.vi: Mặt Trời trên đỉnh đầu
image.brief: [hình vẽ] Giấy cắt style E (SK-101), cùng cánh đồng của hình câu hỏi, đĩa Mặt Trời ở chính giữa đỉnh khung, chùm nắng dải giấy trong mờ thẳng đứng. Không chữ, không số, không mũi tên.
image.alt.en: The Sun straight above the field
image.alt.vi: Mặt Trời ngay trên cánh đồng

#### option q2_halfway
correct: false
feedback.en: Halfway up, the light comes in a little slanted and spreads a bit.
feedback.vi: Mặt Trời lưng chừng thì nắng hơi xiên và trải ra một chút.
label.en: Sun halfway up
label.vi: Mặt Trời lưng chừng trời
image.brief: [hình vẽ] Giấy cắt style E (SK-101), cùng cánh đồng, đĩa Mặt Trời ở lưng chừng trời bên trái, chùm nắng xiên vừa. Không chữ, không số, không mũi tên.
image.alt.en: The Sun halfway up the sky
image.alt.vi: Mặt Trời ở lưng chừng trời

#### option q2_low
correct: false
feedback.en: Low sunlight comes in at a slant and spreads over a big patch.
feedback.vi: Nắng từ Mặt Trời thấp chiếu xiên và trải ra một vệt rộng.
label.en: Sun low in the sky
label.vi: Mặt Trời ở thấp
image.brief: [hình vẽ] Giấy cắt style E (SK-101), cùng cánh đồng, đĩa Mặt Trời ở thấp, cao chừng một phần năm khung, bên trái; chùm nắng rất xiên. Không chữ, không số, không mũi tên.
image.alt.en: The Sun low in the sky
image.alt.vi: Mặt Trời ở thấp trên bầu trời

#### option q2_rising
correct: false
feedback.en: A rising Sun's light skims the ground and spreads out the most.
feedback.vi: Nắng lúc Mặt Trời vừa mọc lướt sát mặt đất và trải ra rộng nhất.
label.en: Sun just rising
label.vi: Mặt Trời vừa mọc
image.brief: [hình vẽ] Giấy cắt style E (SK-101), cùng cánh đồng, nửa đĩa Mặt Trời nhô lên ở chân trời bên trái, chùm nắng gần nằm ngang; trời vàng cam nhạt. Không chữ, không số, không mũi tên.
image.alt.en: The Sun just coming up over the field
image.alt.vi: Mặt Trời vừa nhô lên bên cánh đồng

### q3
id: bb5f6eaa-5b99-4bd3-965b-de26ac9692da
format: multi_choice
version: 1
dok: 2
prompt.en: Your hemisphere leans towards the Sun. What happens there?
prompt.vi: Bán cầu của em đang ngả về phía Mặt Trời. Ở đó có những điều gì?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Earth at two points of its orbit, tilted one way
image.alt.vi: Trái Đất ở hai chỗ trên quỹ đạo, trục nghiêng về cùng một phía
hint.en: Think about a summer day where you live.
hint.vi: Em nghĩ tới một ngày hè ở nơi em sống nhé.
explanation_correct.en: Your half leans towards the Sun, so the Sun is high. That also makes days long.
explanation_correct.vi: Nửa của em ngả về phía Mặt Trời, nên Mặt Trời lên cao. Điều đó cũng làm ngày dài.
explanation_wrong.en: The right answers are the high Sun and long days. The half leans towards the Sun, so it gets both.
explanation_wrong.vi: Đáp án đúng là Mặt Trời lên cao và ngày dài. Nửa ấy ngả về phía Mặt Trời, nên có cả hai.
> K10: dựa trên đoạn ba (Mặt Trời lên cao, ngày dài) và đoạn bốn (nắng xiên, ngày ngắn của nửa ngả ra xa; ý sai "lại gần Mặt Trời" từ đoạn một). Hai đáp án đúng, được gọi tên trong `explanation_wrong`. DOK 2: phân loại năm điều theo mùa hè hay mùa đông, cộng một ý sai về khoảng cách. **Hai đáp án đúng** trong năm (bảng `multi_choice` của chủ đề ghi khi có thêm câu). Hình câu hỏi ẩn khi mọi lựa chọn có hình; `alt` không gọi tên đáp án.

#### option q3_high
correct: true
label.en: The Sun climbs high
label.vi: Mặt Trời lên cao
image.brief: [hình vẽ] Giấy cắt style E (SK-101), một khung bầu trời: cung đường đi của Mặt Trời là một dải giấy kem mảnh vồng rất cao, đĩa Mặt Trời ở đỉnh cung; dải đất mỏng ở đáy. Không chữ, không số, không mũi tên.
image.alt.en: The Sun at the peak of a high path
image.alt.vi: Mặt Trời ở đỉnh một đường đi cao trên bầu trời

#### option q3_long_days
correct: true
label.en: Days are long
label.vi: Ngày dài
image.brief: [hình vẽ] Giấy cắt style E (SK-101), chuỗi một khung dài nằm ngang: bầu trời xanh sáng chiếm gần hết bề ngang, chỉ hai mẩu tối hẹp ở hai đầu (đêm ngắn); không vẽ Mặt Trời ở đỉnh. Không chữ, không số, không đồng hồ, không mũi tên. Khung ngược màu với `q3_long_nights`.
image.alt.en: A long bright day between two short nights
image.alt.vi: Một ngày sáng dài giữa hai đêm ngắn

#### option q3_slant
correct: false
feedback.en: Slanted light belongs to the half that leans away from the Sun.
feedback.vi: Nắng xiên là của nửa đang ngả ra xa Mặt Trời.
label.en: Sunlight comes in at a slant
label.vi: Nắng chiếu xiên
image.brief: [hình vẽ] Giấy cắt style E (SK-101), mặt đất cỏ, chùm nắng dải giấy vàng nhạt xiên rất thấp từ trái sang, tạo vệt sáng dài nhạt; không thấy Mặt Trời. Không chữ, không mũi tên. Từ `slant` dùng lại.
image.alt.en: Sunlight coming in low and slanted
image.alt.vi: Nắng chiếu thấp và xiên

#### option q3_closer
correct: false
feedback.en: Earth's distance from the Sun hardly changes during the year.
feedback.vi: Khoảng cách từ Trái Đất tới Mặt Trời gần như không đổi trong năm.
label.en: Earth moves much closer to the Sun
label.vi: Trái Đất đi lại gần Mặt Trời hơn nhiều
image.brief: [hình vẽ] Giấy cắt style E (SK-101), nền chàm sẫm, đĩa Mặt Trời vàng hoè rất to bên trái, một Trái Đất nhỏ (bộ mảnh chung) nằm sát cạnh Mặt Trời. Không que trục, không chữ, không mũi tên.
image.alt.en: Earth right next to the Sun
image.alt.vi: Trái Đất nằm sát cạnh Mặt Trời

#### option q3_long_nights
correct: false
feedback.en: Long nights come in winter, when your half leans away.
feedback.vi: Đêm dài đến vào mùa đông, khi nửa của em ngả ra xa.
label.en: Nights are long
label.vi: Đêm dài
image.brief: [hình vẽ] Giấy cắt style E (SK-101), cùng khung dài nằm ngang như `q3_long_days` nhưng ngược lại: bầu trời đêm chàm sẫm có sao chiếm gần hết bề ngang, chỉ một mẩu sáng hẹp ở giữa (ngày ngắn). Không chữ, không số, không đồng hồ, không mũi tên.
image.alt.en: A long dark night around a short day
image.alt.vi: Đêm tối dài quanh một ngày ngắn

### q4
id: bbb80ee4-48ec-4d91-aa1d-9d6f144f27e9
format: single_choice
version: 1
dok: 2
prompt.en: A town is near the equator. Which seasons will it most likely have?
prompt.vi: Một thị trấn ở gần xích đạo. Nhiều khả năng nơi đó có những mùa nào?
image.brief: [ảnh] Mái nhà của một thị trấn nhỏ chụp từ trên cao, trời xanh; không thấy cây cối, tuyết hay mưa (để không lộ mùa), không biển hiệu, không chữ, không người làm chủ thể. Từ khoá tìm ảnh (EN): small town rooftops aerial view
image.alt.en: Rooftops of a small town
image.alt.vi: Mái nhà của một thị trấn nhỏ
hint.en: Think about how high the Sun gets there, all year long.
hint.vi: Em nghĩ xem ở đó Mặt Trời lên cao tới đâu, suốt cả năm.
explanation_correct.en: The Sun stays high near the equator, so it is warm. Many places there have rainy and dry seasons.
explanation_correct.vi: Gần xích đạo Mặt Trời luôn cao, nên trời ấm. Nhiều nơi ở đó có mùa mưa và mùa khô.
explanation_wrong.en: The answer is a rainy and a dry season. The Sun stays high there, so it is warm all year.
explanation_wrong.vi: Đáp án là mùa mưa và mùa khô. Ở đó Mặt Trời luôn cao, nên ấm quanh năm.
> K10: dựa trên đoạn năm (gần xích đạo Mặt Trời cao quanh năm, có mùa mưa và mùa khô; xa xích đạo như Ca-na-đa có bốn mùa rõ). Lựa chọn "tháng đêm đông tối mịt" là nhiễu, không nằm trong đoạn đọc nhưng không phải điều đoạn đọc nói về gần xích đạo. DOK 2: áp đoạn năm vào một nơi bé chưa gặp (không nói tên nơi). Bốn ảnh chụp ngoài trời, cùng kiểu ảnh màu. Đáp án đúng là ảnh của đoạn năm (bé đã thấy ở phần Đọc); ba ảnh sai là ảnh mới, trừ `q4_autumn` mượn từ Discoverer: người duyệt xem đáp án có nổi lên vì "quen" không, nếu có thì đổi `q4_wet_dry` sang ảnh mưa nhiệt đới mới.

#### option q4_wet_dry
correct: true
label.en: A rainy season and a dry season
label.vi: Mùa mưa và mùa khô
image.brief: Dùng lại hình `read_p5`. Từ khoá tìm ảnh (EN): monsoon rain rice field tropical
image.alt.en: Rain clouds over flooded rice fields
image.alt.vi: Mây mưa trên ruộng lúa ngập nước

#### option q4_snow
correct: false
feedback.en: Near the equator, the Sun stays high, so it never gets that cold.
feedback.vi: Gần xích đạo, Mặt Trời luôn lên cao, nên không lạnh tới mức đó.
label.en: A long, snowy winter
label.vi: Mùa đông dài, nhiều tuyết
image.brief: [ảnh] Rừng cây lá kim phủ tuyết dày, trời xám, tuyết đọng trên cành; không người, không nhà, không đường, không chữ. Designer đã chọn ảnh 02/12 (rừng vân sam ở Denali, phạm vi công cộng). Từ khoá tìm ảnh (EN): snowy pine forest winter
image.alt.en: A forest under deep snow
image.alt.vi: Rừng cây phủ tuyết dày

#### option q4_autumn
correct: false
feedback.en: Four clear seasons come with places far from the equator.
feedback.vi: Bốn mùa rõ rệt là ở những nơi xa xích đạo.
label.en: Four very different seasons
label.vi: Bốn mùa rất khác nhau
image.brief: Dùng lại hình `q3_autumn` ở bài `he-mat-troi/trai-dat-tu-quay-ngay-va-dem`. Từ khoá tìm ảnh (EN): autumn trees yellow red leaves
image.alt.en: Trees with yellow and red leaves
image.alt.vi: Hàng cây lá vàng, lá đỏ

#### option q4_polar
correct: false
feedback.en: Months of dark winter happen near the poles, far from the equator.
feedback.vi: Những tháng đông tối mịt là ở gần hai cực, xa xích đạo.
label.en: Months of dark winter nights
label.vi: Những tháng đêm đông tối mịt
image.brief: [ảnh] Cánh đồng tuyết vùng cực lúc giữa trưa mùa đông mà trời vẫn tối xanh thẫm, không thấy Mặt Trời, có thể có chút ánh hồng ở chân trời; không người, không nhà, không chữ, không cực quang chiếm khung (để ảnh nói về bóng tối, không về ánh sáng màu). Từ khoá tìm ảnh (EN): polar night snow landscape twilight
image.alt.en: A snowy land under a dark blue winter sky
image.alt.vi: Vùng tuyết dưới bầu trời mùa đông xanh thẫm
> [CẦN KIỂM] Ảnh phải đúng đêm vùng cực (chụp ban ngày theo giờ, trên vòng cực, giữa mùa đông); người chọn ảnh đọc mô tả trang gốc (luật khung 10).

### q5
id: 4351ced7-e612-40bb-8cc0-25bb8deca7de
format: single_choice
version: 1
dok: 3
misconception: seasons_from_distance
prompt.en: In July, Australia has winter but Japan has summer. What is the best reason?
prompt.vi: Tháng Bảy, nước Úc đang mùa đông còn Nhật Bản đang mùa hè. Lý do nào đúng nhất?
image.brief: Dùng lại hình `read_p1`.
image.alt.en: The same tree and hill in summer and in winter
image.alt.vi: Cùng một cái cây trên đồi vào mùa hè và mùa đông
hint.en: Look for a reason that works for one half of Earth but not the other.
hint.vi: Em tìm lý do đúng với một nửa Trái Đất mà không đúng với nửa kia.
explanation_correct.en: In July, the southern half leans away, so it gets slanted sunlight.
explanation_correct.vi: Tháng Bảy, nửa phía nam ngả ra xa Mặt Trời, nên nắng ở đó chiếu xiên.
explanation_wrong.en: The lean is the reason, because the southern half leans away in July.
explanation_wrong.vi: Độ ngả là lý do, vì tháng Bảy nửa phía nam ngả ra xa.
> K10: dựa trên đoạn một (ý đoán "lại gần Mặt Trời"), đoạn bốn (ngả ra xa thì mùa đông, nửa bên kia mùa hè) và `fact` (gần Mặt Trời nhất vào tháng Một, lúc đó là mùa đông ở nửa bắc). DOK 3: "chọn lý do đúng nhất" (syllabus-progression mục 7), cần ghép bằng chứng (hai nước cùng một Trái Đất, cùng khoảng cách) với cơ chế. Ba lý do sai đều nghe hợp lý; mỗi `feedback` bác bằng một bằng chứng, không nói đáp án. Lựa chọn `q5_farther` là ý sai `seasons_from_distance`.
> Bốn hình cùng kiểu sơ đồ giấy cắt Trái Đất và Mặt Trời, cùng cỡ.

#### option q5_lean
correct: true
label.en: The southern half leans away from the Sun
label.vi: Nửa phía nam ngả ra xa Mặt Trời
image.brief: [hình vẽ] Giấy cắt style E (SK-101), nền chàm sẫm, góc đĩa Mặt Trời ở mép trái, một Trái Đất (bộ mảnh chung) có que trục nghiêng: nửa trên ngả về phía Mặt Trời (tô sáng), nửa dưới ngả ra xa (chàm trong mờ). Không chữ, không mũi tên, không bản đồ.
image.alt.en: Earth with its bottom half leaning away from the Sun
image.alt.vi: Trái Đất có nửa dưới ngả ra xa Mặt Trời

#### option q5_farther
correct: false
feedback.en: Australia and Japan are about the same distance from the Sun.
feedback.vi: Nước Úc và Nhật Bản cùng trên một Trái Đất, cách Mặt Trời gần như bằng nhau.
label.en: Australia is farther from the Sun
label.vi: Nước Úc ở xa Mặt Trời hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-101), nền chàm sẫm, đĩa Mặt Trời ở mép trái, một Trái Đất nhỏ ở mép phải rất xa, giữa hai vật là khoảng trống lớn có vài chấm sao. Không que trục, không chữ, không mũi tên.
image.alt.en: Earth very far from the Sun
image.alt.vi: Trái Đất ở rất xa Mặt Trời
> Câu `feedback` mười lăm từ EN, đúng mức trần Scientist; nếu `age_words_en` báo thì rút "about the same distance" thành "the same distance away".

#### option q5_cloudy
correct: false
feedback.en: Clouds come and go. They cannot keep a whole half of Earth cold.
feedback.vi: Mây đến rồi đi. Mây không làm cả một nửa Trái Đất lạnh được.
label.en: Thick clouds cover Australia in July
label.vi: Mây dày che nước Úc suốt tháng Bảy
image.brief: [hình vẽ] Giấy cắt style E (SK-101), nền chàm sẫm, một Trái Đất (bộ mảnh chung) có nửa dưới phủ kín các lớp mây giấy trắng xám dày. Không que trục, không chữ, không mũi tên, không bản đồ.
image.alt.en: Earth with thick clouds over its bottom half
image.alt.vi: Trái Đất có mây dày phủ nửa dưới

#### option q5_dim
correct: false
feedback.en: If the Sun shone less in July, Japan would be cold too.
feedback.vi: Nếu tháng Bảy Mặt Trời toả nắng ít đi, Nhật Bản cũng sẽ lạnh.
label.en: The Sun shines less in July
label.vi: Tháng Bảy Mặt Trời toả nắng ít hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-101), nền chàm sẫm, đĩa Mặt Trời màu vàng nhạt, mờ, nhỏ hơn hẳn các hình khác, không có quầng. Không Trái Đất, không chữ, không mũi tên.
image.alt.en: A dim, pale Sun
image.alt.vi: Mặt Trời mờ, nhạt màu
> [CẦN KIỂM] Lượng năng lượng Mặt Trời toả ra gần như không đổi trong năm (dao động rất nhỏ); khoảng cách đổi khoảng ba phần trăm làm nắng tới Trái Đất đổi khoảng bảy phần trăm, nhưng không gây mùa. Nguồn (chưa mở): NASA Space Place, như trên.

### q6
id: b1f851a7-2052-490b-9411-7d73d0c9a86b
format: true_false
version: 1
dok: 3
misconception: tilt_brings_closer
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Summer is hot because the tilt brings our half closer to the Sun.
statement.vi: Mùa hè nóng vì trục nghiêng đưa nửa của mình lại gần Mặt Trời hơn.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Earth at two points of its orbit, tilted one way
image.alt.vi: Trái Đất ở hai chỗ trên quỹ đạo, trục nghiêng về cùng một phía
hint.en: Compare how far away the Sun is with the size of Earth.
hint.vi: Em so xem Mặt Trời ở xa tới đâu, với Trái Đất to cỡ nào.
explanation_correct.en: The tilt barely changes our distance, so it cannot make summer hot. It changes how directly sunlight hits.
explanation_correct.vi: Trục nghiêng gần như không đổi khoảng cách, nên nó không làm mùa hè nóng. Nó đổi góc nắng chiếu xuống.
explanation_wrong.en: The Sun is very far away. A small tilt cannot bring us much closer.
explanation_wrong.vi: Mặt Trời ở rất xa. Trục nghiêng một chút không đưa ta lại gần hơn bao nhiêu.
feedback_true.en: Earth is tiny next to its distance from the Sun. Tilting moves us very little.
feedback_true.vi: Trái Đất rất nhỏ so với khoảng cách tới Mặt Trời. Nghiêng đi chỉ dời ta một chút xíu.
> K10: dựa trên đoạn một (ý "lại gần Mặt Trời" không phải lý do), đoạn ba (mùa hè do nắng thẳng, ngày dài) và `fact` (gần Mặt Trời nhất lúc mùa đông ở nửa bắc). DOK 3: bắt lỗi một lời giải thích "nghe có lý" (ý sai `tilt_brings_closer`, mức Scientist, khác ý sai của câu q6 Discoverer). Gợi ý chỉ cách nghĩ (so hai cỡ), không nói đáp án. `explanation_correct` hai câu, chín và sáu từ, đứng một mình được (thẻ ôn).
> [CẦN KIỂM] Khi nghiêng, một nửa Trái Đất lại gần Mặt Trời thêm nhiều nhất vài nghìn ki-lô-mét (bán kính Trái Đất khoảng sáu nghìn ba trăm bảy mươi ki-lô-mét), quá nhỏ so với khoảng một trăm năm mươi triệu ki-lô-mét tới Mặt Trời. Nguồn (chưa mở): NASA, "Earth Fact Sheet"; bài phân tích ý sai này: Philips, W. C. (1991), "Earth Science Misconceptions", The Science Teacher (nguồn đỡ một phần, cần chuyên môn xem).

## Câu hỏi mở

> Câu "Điều gì sẽ xảy ra nếu…" (DOK 3), bé nói to với người lớn, rồi xem câu mẫu và tự đánh dấu ý. Không chấm, không nhập chữ (D6, luật trẻ dưới mười ba tuổi). Nối ý chính một và hai; hai gợi ý trỏ hai nhánh của chuỗi (góc nắng, độ dài ngày).

### open
id: 9c5c7429-5013-471a-80bc-da517589d07f
type: open_response
version: 1
dok: 3
prompt.en: What would happen to the seasons if Earth's axis were not tilted?
prompt.vi: Nếu trục Trái Đất không nghiêng thì các mùa sẽ ra sao?
image.brief: [hình vẽ] Giấy cắt style E (SK-101), nền chàm sẫm, đĩa Mặt Trời vàng hoè bên trái, một Trái Đất (bộ mảnh chung) bên phải có que trục mực **thẳng đứng**, không nghiêng; nửa quay về Mặt Trời tô sáng. Không chữ, không mũi tên, không dấu hỏi.
image.alt.en: Earth with a straight, upright axis next to the Sun
image.alt.vi: Trái Đất có trục thẳng đứng cạnh Mặt Trời
hints.1.en: Think about how sunlight would hit each place all year.
hints.1.vi: Em nghĩ xem nắng sẽ chiếu xuống mỗi nơi thế nào suốt cả năm.
hints.2.en: Think about how long the days would be.
hints.2.vi: Em nghĩ xem ngày sẽ dài hay ngắn.
sample.en: Sunlight would hit each place the same way all year. Days would stay the same length. So summer and winter would almost disappear.
sample.vi: Nắng sẽ chiếu xuống mỗi nơi như nhau suốt cả năm. Ngày sẽ dài như nhau. Vì vậy mùa hè và mùa đông gần như biến mất.
> K10: dựa trên đoạn hai (trục nghiêng) và đoạn ba, bốn (nắng thẳng và ngày dài, nắng xiên và ngày ngắn). Câu hỏi mười hai từ; câu mẫu hai mươi ba từ (giới hạn bốn mươi). "almost" vì quỹ đạo không tròn hẳn. [CẦN KIỂM] Nếu trục không nghiêng, khác biệt theo mùa chỉ còn do khoảng cách đổi chút ít trong năm (nhỏ). Nguồn (chưa mở): NASA Space Place, như trên.

#### point open_same_light
text.en: Same sunlight all year
text.vi: Nắng như nhau cả năm

#### point open_same_days
text.en: Same day length all year
text.vi: Ngày dài như nhau cả năm

#### point open_no_seasons
text.en: Almost no summer or winter
text.vi: Gần như không có hè, đông

## Từ vựng

> Bốn từ core (axis, tilt, hemisphere, equator; Scientist ba tới năm), không từ thêm. Bốn từ, trong khoảng bốn tới tám. Cả bốn in đậm một lần ở phần Đọc. Trang Từ vựng cuối phần Đọc chỉ liệt kê từ core.

### axis
id: d9746253-5bbf-4093-af31-4dc78a2bd7a4
tier: core
term.en: axis
term.vi: trục
example.en: Earth spins around its axis once a day.
example.vi: Mỗi ngày, Trái Đất tự quay quanh trục một vòng.
image.brief: Dùng lại hình `q1_axis`.
image.alt.en: Earth with a thin rod through its poles
image.alt.vi: Trái Đất có một que mảnh xuyên qua hai cực

### tilt
id: 0a4839d7-a170-45a3-a7de-21866e6a366a
tier: core
term.en: tilt
term.vi: nghiêng
example.en: Earth's axis tilts to one side.
example.vi: Trục Trái Đất nghiêng về một bên.
image.brief: Dùng lại hình `q1`.
image.alt.en: A spinning top leaning a little as it spins
image.alt.vi: Con quay hơi nghiêng khi đang quay
> Dạng in đậm ở đoạn hai là "tilted" (`**tilted**{tilt}`).

### hemisphere
id: c5b5b011-4c8b-417d-8555-38f763a613dc
tier: core
term.en: hemisphere
term.vi: bán cầu
example.en: Australia is in the southern hemisphere.
example.vi: Nước Úc nằm ở bán cầu nam.
image.brief: Dùng lại hình `q1_hemisphere`.
image.alt.en: Earth with its top half lit up
image.alt.vi: Trái Đất có nửa trên sáng lên

### equator
id: c8c383e8-0377-40a3-820a-0fad2d7e0e70
tier: core
term.en: equator
term.vi: xích đạo
example.en: The equator goes around the middle of Earth.
example.vi: Xích đạo chạy vòng quanh chính giữa Trái Đất.
image.brief: Dùng lại hình `q1_equator`.
image.alt.en: Earth with a band around its middle
image.alt.vi: Trái Đất có một dải chạy quanh chính giữa

> SK-133 (08/12): bỏ hai khối từ thêm `season` (id `6f26ac1b-50e5-4768-ac5b-21564f55d364`) và `slant` (id `a9f03420-6bc3-45d0-a686-69812d4e731f`) để K14 còn bốn. "season" đã là từ của Discoverer *Hệ Mặt Trời* bài 2; "slant" còn dùng như từ thường ở đoạn bốn và lựa chọn `q3_slant`. VI giữ "nghiêng" cho trục và "xiên" cho nắng để bé không lẫn.

## Thưởng

### midnight_sun
id: 6966a974-8531-4fe7-a104-eb9e68f8880d
set: solar_system
rarity: common
name.en: Midnight Sun
name.vi: Mặt Trời lúc nửa đêm
tag.en: Summer days with no night
tag.vi: Ngày hè không có đêm
fact.en: Near the North Pole, the summer Sun does not set for weeks. It shines at midnight!
fact.vi: Gần cực Bắc, mùa hè Mặt Trời không lặn suốt nhiều tuần. Nửa đêm vẫn có nắng!
image.brief: [ảnh] Mặt Trời lúc nửa đêm mùa hè ở vùng cực, trên biển có băng trôi; trời còn xanh, Mặt Trời chưa xuống sát chân trời. Không người, không thuyền có chữ, không nhà, không chữ, không khung ngày giờ. Designer đã chọn ảnh 02/12 (biển Chukchi gần Utqiagvik, đầu tháng Bảy, phạm vi công cộng). Từ khoá tìm ảnh (EN): midnight sun Arctic horizon
image.alt.en: The Sun over the sea and ice at midnight
image.alt.vi: Mặt Trời trên biển và băng lúc nửa đêm
> [CẦN KIỂM] Trên vòng Bắc Cực, quanh ngày hạ chí Mặt Trời không lặn ít nhất một ngày; gần cực Bắc thì nhiều tháng. Nguồn (chưa mở): NOAA hoặc Norwegian Polar Institute; NASA Earth Observatory, "Midnight Sun". Ý nối đoạn ba (ngày hè dài) tới mức cực đoan; không trùng `fact` của đoạn bốn. Không chọn thẻ Sao Thiên Vương (ý "quay nằm nghiêng") vì Discoverer *Hệ Mặt Trời* bài 6 đã có chữ về Sao Thiên Vương; để dành ý đó cho bài 6 của chủ đề này nếu cần.

## Ghi chú cho hoạ sĩ

- **Ngoại lệ Trái Đất từ vũ trụ:** các sơ đồ `read_p2`, `arrange_tilt`, `arrange_lean`, bốn thẻ q1, `q3_closer`, bốn lựa chọn q5, hình câu hỏi mở vẽ Trái Đất theo bộ mảnh chung của Discoverer #7 (SK-065 Quyết định 3: quả cầu biển xanh, mảng đất tròn méo không giống châu lục thật nào, mây trắng; không châu lục thật, không bản đồ, không bờ biển). pm đã nới ngoại lệ sang Scientist mạch Trái Đất và bầu trời (SK-101 lượt 2 mục d).
- **Giấy cắt style E, không mũi tên, không chữ, không số** ở mọi hình vẽ của bài. Chùm nắng là dải giấy vàng nhạt trong mờ (không phải mũi tên). Đường đi của Mặt Trời là dải giấy kem mảnh.
- **Cặp, chuỗi so sánh (luật khung 8):** `read_p1` (hai khung cùng cảnh, khác mùa); `read_p3` và `read_p4` cùng cánh đồng, cùng khung, cùng bề rộng chùm nắng; bốn lựa chọn q2 cùng cánh đồng với hình câu hỏi q2 (vẽ khác `read_p3`, `read_p4` để không trùng ảnh); ba hình Dự đoán cùng tờ giấy, cùng góc nhìn; `q3_long_days` và `q3_long_nights` cùng khung, ngược màu.
- **Thí nghiệm:** không vẽ tay; đèn pin trong sơ đồ như treo. Icon đồ dùng (`torch`, `squared_paper`, `pencil`, `ruler`) lấy từ thư viện icon chung, không cần hình riêng.
- **Ảnh chụp (năm, designer đã chọn 02/12, SK-101 lượt 3):** `read_p5` (ruộng lúa ngập dưới mây mưa), `q4` (mái nhà thị trấn nhìn từ trên cao), `q4_snow` (rừng vân sam phủ tuyết), `q4_polar` (đêm vùng cực, trang gốc ghi rõ giữa trưa đêm vùng cực), thẻ thưởng `midnight_sun` (Mặt Trời nửa đêm trên biển có băng). `alt` của `read_p5`, `q4_wet_dry`, `q4_snow`, `midnight_sun` đã sửa theo ảnh thật; `read_p1` brief đổi thành hai khung cạnh nhau. Ảnh mượn từ Discoverer: `surface` (w1), `q4_summer` (w2), `q3_autumn` (`q4_autumn`); xét lại như ảnh mới (luật khung 11).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; lượt Khởi động cộng Quiz mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu q5 (ẩn) | 2 |
| `read_p2` | đoạn hai, hình câu q3 (ẩn), hình câu q6 (hiện) | 3 |
| `read_p5` | đoạn năm, lựa chọn `q4_wet_dry` | 2 |
| `read_think_faster` | Dừng lại nghĩ, thẻ `arrange_warm` (bản vuông) | 2 |
| `q1` (con quay) | hình câu q1 (ẩn), từ `tilt` | 2 |
| `q1_axis`, `q1_equator`, `q1_hemisphere` | thẻ từ q1, từ vựng cùng tên | 2 mỗi ảnh |
| `q3_slant` | lựa chọn q3 | 1 |
| `exp_pred_*` | Dự đoán, Quan sát (cùng key đuôi) | 2 mỗi ảnh |
| còn lại | một chỗ | 1 |

- Trong lượt Khởi động cộng Quiz, ảnh hiện: `surface`, `q4_summer`, bốn lựa chọn w3 (mượn bốn lựa chọn q2 bài 3, thêm 02/12), bốn thẻ q1, bốn lựa chọn q2, năm lựa chọn q3, bốn lựa chọn q4, bốn lựa chọn q5, `read_p2` (q6). Không ảnh nào hiện hai lần; không ảnh nào vừa là lựa chọn vừa là thẻ từ.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` ×2 (`prior_knowledge`) + `single_choice` w3 (`recall_from.kind: lesson`, bài 3; thêm 02/12, `id` trống, chạy `ids`). Đọc: `read_passage` (`read`, năm đoạn, `stop.after: 3`, hai `think`, một `fact` ở đoạn bốn, bốn từ in đậm: axis, `**tilted**{tilt}`, hemisphere, equator; không còn từ in đậm ở đoạn một), `word_list` (`new_words`, bốn từ core; không còn khối từ `season`, `slant`). Chơi: `arrange_board` `row` (sáu ô, `fixed: arrange_s1`, năm thẻ bé đặt). Thí nghiệm: `home_experiment` (bốn đồ dùng trong thư viện, ba Dự đoán, bốn bước, `adult.*` ở bước hai, ba, ba Quan sát). Quiz: `fill_blank_bank`, `single_choice` ×3 (bốn lựa chọn), `multi_choice` (năm lựa chọn, hai đúng), `true_false` lời Na. DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `midnight_sun`.
- **Fixture toàn đường:** bài này dùng được làm fixture SK-101 (đủ ba block, có Dừng lại nghĩ, có `fact`, có `{key}`). Build cần `--min-app-version 0.4.0`.
- **Tham chiếu:** `misconception: seasons_from_distance` (q5), `tilt_brings_closer` (q6) → `_topic.md` (thêm 02/12, `id` trống, chạy `ids` cho `_topic.md` trước bài). Không có `recall_from.lesson`. Ảnh mượn: `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (`surface`), `he-mat-troi/trai-dat-quay-quanh-mat-troi-mot-nam` (`q4_summer`), `he-mat-troi/trai-dat-tu-quay-ngay-va-dem` (`q3_autumn`).
- **Dùng lại hình của phần tử con mới:** brief "Dùng lại hình `read_p1`", `read_p2`, `read_p5`, `read_think_faster`, `q1`, `exp_pred_*` trỏ tới key của `#### paragraph`, `#### think`, `#### predict` và câu q1. Cần `images search` hiểu các key này (khoá ảnh đầy đủ có thể là `learn.read.read_p1`, `experiment.exp_pred_bigger`…); nếu chưa, dev báo để biên tập đổi cách viết.
- **Màn Chơi, ví dụ để kiểm:** ô một có sẵn "The axis is tilted" (SK-133, trước là "Tilted axis"). Bản đặt sai cho lần kiểm tra một: đổi chỗ `arrange_high` và `arrange_packed` → hai ô đó trả thẻ về kho, ô hai, năm, sáu khoá; bé bấm loa ở `arrange_packed` nghe "Light from high up hits directly. What does that do to its patch?". Lần hai đặt đúng → `messages.done`.
- **Số từ (đếm tay 08/12, máy đếm lại):** năm đoạn 39 · 42 · 47 · 44 · 45 = 217 (150–250); ký tự mỗi đoạn EN tối đa khoảng 250 (đoạn ba), VI tối đa khoảng 245 (đoạn năm); trước SK-133 là 281 và 270; ios-dev đo lại trên iPhone 16 bật VI (bỏ `**`, `{key}`); `alt.en` mọi hình ≤ 10 từ (sửa bảy chỗ `alt_words_en` 02/12); câu Dừng lại nghĩ 13; lựa chọn tối đa 4; mục tiêu thí nghiệm 6; bước dài nhất 21 (gồm `adult`); giải thích 34; câu hỏi mở 12; câu mẫu 23; ý dài nhất 5. Câu EN dài nhất 15 từ (`feedback` của `q5_farther`).
- **Ghép ý chính ở Tổng kết:** `KeyPointPictures.match` chưa đọc `read_passage`. Đề xuất: lấy câu đầu mỗi đoạn làm "nhãn cộng câu chính" để ghép; khi đó ý một ↔ đoạn hai, ý hai ↔ đoạn ba, ý ba ↔ đoạn một (cùng "closer", "sun", "earth"). Cần dev hoặc ios-dev chốt. SK-133: ý một vẫn ↔ đoạn hai, ý hai ↔ đoạn ba, ý ba ↔ đoạn một (nay ghép theo "season", "come" ở câu đầu đoạn một, không còn theo "closer", "sun", "earth").
- **Giọng đọc:** VI không chữ số, không ký hiệu; nghe thử "ba mươi xăng-ti-mét", "Ca-na-đa", "bán cầu", "xích đạo". EN nghe thử "hemisphere", "equator", "thirty centimetres". Dấu chấm than ở `fact` đoạn bốn và thẻ thưởng.
- **Từ EN có thể ngoài Starters/Movers/Flyers:** imaginary, axis, tilted, hemisphere, equator, slant, packed, patch, overhead, Australia, Japan, Canada, Vietnam, torch, centimetres, squared paper, midnight, Pole.
