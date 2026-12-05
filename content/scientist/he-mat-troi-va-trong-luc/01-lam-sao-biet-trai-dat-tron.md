---
id: 0827b01c-8098-4134-9758-9e37b84f7fa2
topic: he-mat-troi-va-trong-luc
slug: lam-sao-biet-trai-dat-tron
order: 1
stage: opener
est_minutes: 10
sensitive: false
archived: false
ai_draft: true
thinking_tool: sequence
---

## Tiêu đề
en: How did people know Earth is round?
vi: Làm sao người xưa biết Trái Đất tròn?
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json`.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-102, ngày 02/12/2026. Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can explain three pieces of evidence that Earth is round.
vi: Em giải thích được ba bằng chứng cho thấy Trái Đất tròn.
> G1–G5: bài nói một điều đúng ở mọi nơi (hình dạng Trái Đất), không xoay quanh một người hay một nước. Không nêu tên nhà khoa học nào (đoạn một chỉ nói "người ta, hơn hai nghìn năm trước"). Ví dụ Việt Nam chỉ ở đoạn bốn (chòm Nam Thập Tự), đứng cạnh nước Úc và Ca-na-đa.
> Kế thừa Discoverer *Hệ Mặt Trời* bài 1 ("Trái Đất là quả cầu", từ `sphere`) và bài 8 (nguyệt thực: bóng Trái Đất phủ Mặt Trăng). Bài này không dạy lại hai ý đó: Khởi động ôn, phần Đọc dạy **bằng chứng** (vì sao ta biết). Bé chưa học Discoverer vẫn theo được vì đoạn ba và năm nhắc lại.
> Không dạy: số đo chu vi Trái Đất, tên người đo, khúc xạ ánh sáng ở chân trời, trọng lực (bài 2).

## Ý chính
1.en: A ship sailing away disappears bottom first, behind the curve of Earth.
1.vi: Con tàu đi xa khuất phần dưới trước, sau mặt cong của Trái Đất.
2.en: In a lunar eclipse, Earth's shadow on the Moon always has a curved edge.
2.vi: Khi nguyệt thực, bóng Trái Đất trên Mặt Trăng luôn có mép cong.
3.en: Today, many clues agree, and the evidence shows Earth is a sphere.
3.vi: Ngày nay, nhiều dấu hiệu cùng khớp nhau, và bằng chứng cho thấy Trái Đất là quả cầu.
> Từ cụ thể tới trừu tượng: một cảnh nhìn được (con tàu) → một cái bóng (nguyệt thực) → kết luận chung (nhiều bằng chứng cùng khớp). Mỗi câu EN tối đa mười bốn từ.
> Ghép ý chính với đoạn đọc (tính tay, chờ `validate --key-points`): ý một ↔ đoạn hai (ship, sail, curve, earth, bottom); ý hai ↔ đoạn ba (lunar, eclipse, shadow, moon, always, curved, edge); ý ba ↔ đoạn năm (câu đầu "Today, the evidence is even stronger.": today, evidence). Ý ba thêm "Today" 02/12 lượt 6 (cảnh báo `key_point_picture`: Tổng kết ghép theo câu đầu mỗi đoạn, câu cũ chỉ chung một từ).

## Khởi động

> Hai câu DOK một, đều `prior_knowledge` (bài đầu của chủ đề). Hai dạng (`single_choice`, `true_false`).
> - w1: nguyệt thực là khi Trái Đất ở giữa Mặt Trời và Mặt Trăng (Discoverer *Hệ Mặt Trời* bài 8). Chuẩn bị đoạn ba.
> - w2: Trái Đất không dẹt như cái đĩa (Discoverer *Hệ Mặt Trời* bài 1). Chuẩn bị câu q6.

### w1
id: 2c9bfa84-66e0-433d-b2c8-a52286fa4727
format: single_choice
version: 1
dok: 1
recall_from.kind: prior_knowledge
recall_from.note.en: Prior knowledge. In a lunar eclipse, Earth's shadow covers the Moon. In the app this is in the Discoverer topic The Solar System, lesson 8.
recall_from.note.vi: Kiến thức nền. Khi nguyệt thực, bóng Trái Đất phủ lên Mặt Trăng. Trong app, ý này ở chủ đề Hệ Mặt Trời của nhóm Discoverer, bài tám.
prompt.en: Which picture shows a lunar eclipse?
prompt.vi: Hình nào cho thấy nguyệt thực?
image.brief: [ảnh] Trăng tròn trên bầu trời đêm đen, chụp qua kính thiên văn nhỏ hay ống kính dài, thấy rõ các vùng tối sáng trên mặt trăng; không cây, không nhà, không người, không chữ. Ảnh NASA (phạm vi công cộng) hay Commons CC BY. Từ khoá tìm ảnh (EN): full Moon night sky
image.alt.en: A full Moon in a dark sky
image.alt.vi: Trăng tròn trên bầu trời tối
hint.en: Where must the Moon be to sit inside a big shadow?
hint.vi: Mặt Trăng phải ở đâu thì mới nằm trong một cái bóng lớn?
explanation_correct.en: Yes. Earth blocks the sunlight, and its shadow falls on the Moon.
explanation_correct.vi: Đúng rồi. Trái Đất chắn ánh nắng, và bóng của nó đổ lên Mặt Trăng.
explanation_wrong.en: The answer is Earth between the Sun and the Moon. Earth's shadow covers the Moon.
explanation_wrong.vi: Đáp án là Trái Đất ở giữa Mặt Trời và Mặt Trăng. Bóng Trái Đất phủ lên Mặt Trăng.
> Bốn lựa chọn cùng là sơ đồ giấy cắt (một kiểu hình); hình câu hỏi là ảnh, app ẩn vì mọi lựa chọn có hình. `alt` câu hỏi không gọi tên đáp án.

#### option w1_earth_middle
correct: true
label.en: Earth between the Sun and the Moon
label.vi: Trái Đất ở giữa Mặt Trời và Mặt Trăng
image.brief: [hình vẽ] Giấy cắt style E (SK-102), sơ đồ không đúng tỉ lệ trên nền vũ trụ chàm sẫm: đĩa Mặt Trời vàng hoè bên trái, Trái Đất (bộ mảnh chung của Discoverer #7) ở giữa, Mặt Trăng nhỏ bên phải màu đỏ sẫm, ba vật nằm trên một hàng ngang. Không mũi tên, không chữ, không số. Bốn lựa chọn w1 cùng khung, cùng cỡ vật.
image.alt.en: Sun, Earth and Moon in line, Earth in the middle
image.alt.vi: Mặt Trời, Trái Đất, Mặt Trăng thẳng hàng, Trái Đất ở giữa

#### option w1_moon_middle
correct: false
feedback.en: That line-up makes a solar eclipse. The Moon blocks the Sun.
feedback.vi: Thẳng hàng như vậy là nhật thực. Mặt Trăng che Mặt Trời.
label.en: The Moon between the Sun and Earth
label.vi: Mặt Trăng ở giữa Mặt Trời và Trái Đất
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khung với `w1_earth_middle`: Mặt Trời bên trái, Mặt Trăng xám nhỏ ở giữa, Trái Đất bên phải, thẳng hàng. Không mũi tên, không chữ, không số.
image.alt.en: Sun, Moon and Earth in line, Moon in the middle
image.alt.vi: Mặt Trời, Mặt Trăng, Trái Đất thẳng hàng, Mặt Trăng ở giữa

#### option w1_cloud
correct: false
feedback.en: A cloud hides the Moon from one place only. It is not a shadow.
feedback.vi: Mây chỉ che Mặt Trăng ở một nơi. Mây không phải là bóng.
label.en: A cloud in front of the Moon
label.vi: Đám mây che trước Mặt Trăng
image.brief: [hình vẽ] Giấy cắt style E (SK-102), bầu trời đêm chàm sẫm, trăng tròn trắng bị một đám mây giấy xám che nửa dưới. Không mũi tên, không chữ.
image.alt.en: A cloud covering half of the full Moon
image.alt.vi: Đám mây che nửa trăng tròn

#### option w1_half
correct: false
feedback.en: A half Moon comes every month. We see only part of its lit side.
feedback.vi: Trăng nửa vầng tháng nào cũng có. Ta chỉ thấy một phần mặt được chiếu sáng.
label.en: A half Moon
label.vi: Trăng nửa vầng
image.brief: [hình vẽ] Giấy cắt style E (SK-102), bầu trời đêm chàm sẫm, Mặt Trăng nửa vầng: nửa phải trắng, nửa trái chàm, ranh giới **thẳng** (để khác mép cong của bóng Trái Đất). Không mũi tên, không chữ.
image.alt.en: A Moon with its right half lit
image.alt.vi: Mặt Trăng sáng nửa bên phải

### w2
id: ca3e1222-9878-4597-97d5-ebd2f883cdc9
format: true_false
version: 1
dok: 1
recall_from.kind: prior_knowledge
recall_from.note.en: Prior knowledge. Earth is a giant sphere, round on every side. In the app this is in the Discoverer topic The Solar System, lesson 1.
recall_from.note.vi: Kiến thức nền. Trái Đất là một quả cầu khổng lồ, tròn về mọi phía. Trong app, ý này ở chủ đề Hệ Mặt Trời của nhóm Discoverer, bài một.
prompt.en: Earth is shaped like a flat plate.
prompt.vi: Trái Đất có hình như một cái đĩa dẹt.
image.brief: Dùng lại hình `read_p1`. Từ khoá tìm ảnh (EN): flat grassland horizon wide
image.alt.en: Flat grassland stretching far away
image.alt.vi: Đồng cỏ phẳng trải ra rất xa
answer: false
hint.en: Think about what astronauts see when they look back at Earth.
hint.vi: Em nghĩ xem phi hành gia thấy gì khi nhìn lại Trái Đất.
explanation_correct.en: Earth is a sphere, round on every side like a ball.
explanation_correct.vi: Trái Đất là quả cầu, tròn về mọi phía như quả bóng.
explanation_wrong.en: Earth is not flat. It is a sphere, like a giant ball.
explanation_wrong.vi: Trái Đất không dẹt. Trái Đất là quả cầu, như một quả bóng khổng lồ.
feedback_true.en: A plate is flat and thin. Earth is round on every side.
feedback_true.vi: Cái đĩa thì dẹt và mỏng. Trái Đất tròn về mọi phía.
> Hình câu hỏi là cảnh mặt đất trông phẳng (tình huống dễ làm bé tin "phẳng"), không phải ảnh Trái Đất từ vũ trụ (ảnh đó là đáp án). `explanation_correct` đứng một mình được (thẻ ôn "Ý sai → Ý đúng").

## Đọc

> Năm đoạn, hai trăm hai mươi tư từ EN (đếm tay 02/12: bốn mươi tư, bốn mươi lăm, bốn mươi sáu, bốn mươi sáu, bốn mươi ba), mỗi câu tối đa mười lăm từ (câu dài nhất: câu Nam Thập Tự ở đoạn bốn, mười lăm từ). Số ký tự mỗi đoạn (bỏ dấu in đậm và `{key}`, đếm tay): EN khoảng 241 · 215 · 239 · 254 · 221, dài nhất đoạn bốn khoảng hai trăm năm mươi tư; VI khoảng 241 · 237 · 219 · 259 · 231, dài nhất đoạn bốn khoảng hai trăm năm mươi chín. Dưới mức soạn 290 / 270. Máy đếm lại.
> Mạch: mặt đất trông phẳng, người xưa dùng bằng chứng → con tàu khuất sau chân trời → bóng Trái Đất khi nguyệt thực (so với đồng xu dẹt) → các vì sao đổi khi đi bắc nam → ngày nay thêm bằng chứng, mọi dấu hiệu khớp nhau.
> Dừng lại nghĩ sau đoạn hai: bé đoán bóng của một Trái Đất dẹt như đồng xu có luôn tròn không; đoạn ba trả lời. Không chấm (D6).
> Từ in đậm: evidence (đoạn một), curve, horizon (đoạn hai), lunar eclipse (đoạn ba), sphere (đoạn năm, từ thêm). Mỗi từ một lần, ở lần gặp đầu.
> Hình: bốn ảnh thật (đoạn một, ba, bốn, năm) và một sơ đồ giấy cắt (đoạn hai: mặt biển cong phóng đại không chụp được). Hai lựa chọn Dừng lại nghĩ là giấy cắt.

### read
id: c7efd6f0-0665-4262-910a-6abd8375096f
type: read_passage
version: 1
stop.after: 2
stop.question.en: Imagine Earth were a flat coin. Would its shadow always look round?
stop.question.vi: Giả sử Trái Đất là một đồng xu dẹt. Bóng của nó có luôn tròn không?

#### paragraph read_p1
text.en: Where you stand, the ground looks flat. Yet more than two thousand years ago, people worked out that Earth is round. They had no rockets and no photos. They used clues they could see with their own eyes. Clues like these are called **evidence**.
text.vi: Chỗ em đứng, mặt đất trông phẳng. Vậy mà từ hơn hai nghìn năm trước, người ta đã tìm ra Trái Đất tròn. Hồi đó chưa có tên lửa, cũng chưa có ảnh chụp. Người ta dùng những dấu hiệu nhìn thấy bằng mắt. Những dấu hiệu như vậy gọi là bằng chứng.
image.brief: [ảnh] Đồng cỏ hay thảo nguyên rất phẳng trải tới tận chân trời, trời xanh có ít mây, đường chân trời thẳng, chụp ngang tầm mắt; không người, không nhà, không cột điện, không đường, không chữ. Không cần là Việt Nam (ý chung, G5). Từ khoá tìm ảnh (EN): flat grassland horizon wide
image.alt.en: Flat grassland stretching far away
image.alt.vi: Đồng cỏ phẳng trải ra rất xa
> [CẦN KIỂM] Khoảng năm ba trăm năm mươi trước Công nguyên, người Hy Lạp cổ đã lập luận Trái Đất là quả cầu bằng ba bằng chứng: bóng tròn khi nguyệt thực, sao đổi khi đi bắc nam, (và ở các nguồn khác) tàu khuất dần ở chân trời. Nguồn (chưa mở): Aristotle, *On the Heavens* (De Caelo), quyển hai, chương mười bốn; American Physical Society, APS News, "This Month in Physics History: Eratosthenes measures the Earth", https://www.aps.org/publications/apsnews/200606/history.cfm . Chữ cho trẻ không nêu tên người (G2), chỉ nói "hơn hai nghìn năm trước".

#### paragraph read_p2
text.en: Watch a big ship sail far away across a calm sea. It does not just shrink into a dot. Its bottom slips out of sight first. The top of its mast goes last. The ship is moving over the **curve** of Earth, past the **horizon**.
text.vi: Em hãy nhìn một con tàu lớn chạy thật xa trên mặt biển lặng. Con tàu không chỉ nhỏ dần thành một chấm. Phần thân dưới của tàu khuất trước. Đỉnh cột buồm khuất sau cùng. Con tàu đang đi qua mặt cong của Trái Đất, khuất sau đường chân trời.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), sơ đồ nhìn ngang, không đúng tỉ lệ, khung ngang ba trên hai: mặt biển là một vòng cung xanh lớn phồng lên ở giữa khung (độ cong phóng đại). Bên trái, trên một mỏm đá thấp ở mép biển, có một chấm tròn nhỏ màu đỏ son là "chỗ em đứng". Từ chấm đó một dải giấy kem mảnh thẳng (tầm nhìn) lướt qua đỉnh vòng cung và đi tiếp sang phải. Bên phải, sau đỉnh vòng cung, một con tàu buồm: thân tàu nằm dưới dải tầm nhìn (khuất), cánh buồm và cột buồm nhô lên trên dải. Trời xanh nhạt. Không mũi tên, không chữ, không số, không người.
image.alt.en: A curved sea hiding the bottom of a far ship
image.alt.vi: Mặt biển cong che phần dưới của con tàu ở xa
fact.en: From a beach, the horizon is only about five kilometres away!
fact.vi: Đứng trên bãi biển, đường chân trời chỉ cách em khoảng năm ki-lô-mét!
> [CẦN KIỂM] (1) Tàu đi xa khuất phần thân trước, cột buồm sau, vì mặt biển cong; cần ống nhòm khi tàu đã xa vài ki-lô-mét; khúc xạ không khí có lúc làm cảnh khác đi một chút. (2) Mắt cao khoảng một mét bảy thì đường chân trời cách khoảng bốn phẩy bảy ki-lô-mét (công thức gần đúng: ba phẩy năm bảy nhân căn bậc hai độ cao tính bằng mét). Nguồn (chưa mở): NOAA Ocean Service, "How far away is the horizon?" (hay trang tương đương của NOAA); Met Office hoặc trang giáo dục của Royal Museums Greenwich về "hull down". `fact` không trùng `fact` thẻ thưởng.
> Đoạn hai và Chơi cùng một ý (tàu khuất dần), nhưng hình đoạn là sơ đồ nhìn ngang (vì sao), còn thẻ Chơi là cảnh bé nhìn thấy (cái gì), nên hình đoạn không làm hộ trò chơi.

#### think read_think_round
label.en: Yes, always round
label.vi: Có, luôn tròn
image.brief: [hình vẽ] Giấy cắt style E (SK-102), một bức tường kem trơn, trên tường là một cái bóng tròn màu chàm sẫm cỡ vừa ở giữa. Không đồng xu, không đèn, không tay, không chữ, không số. Hai lựa chọn Dừng lại nghĩ cùng bức tường, cùng khung.
image.alt.en: A round dark shadow on a wall
image.alt.vi: Cái bóng tròn sẫm màu trên tường

#### think read_think_line
label.en: No, sometimes a thin line
label.vi: Không, có lúc là một vạch mảnh
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng bức tường kem trơn: trên tường là một cái bóng chỉ là một vạch ngang mảnh màu chàm sẫm. Không đồng xu, không đèn, không tay, không chữ, không số.
image.alt.en: A thin line of shadow on a wall
image.alt.vi: Cái bóng chỉ là một vạch mảnh trên tường
> Hai hình là kết quả (cái bóng), không vẽ đồng xu và đèn để hình không làm hộ việc nghĩ. Không chấm; đoạn ba cho câu trả lời.

#### paragraph read_p3
text.en: In a **lunar eclipse**{lunar_eclipse}, Earth's shadow falls on the Moon. Its edge is always curved, in every eclipse. A flat coin is different. Turn it edge-on to a torch, and its shadow becomes a thin line. Only a ball makes a round shadow from every side.
text.vi: Khi nguyệt thực, bóng Trái Đất đổ lên Mặt Trăng. Lần nào cũng vậy, mép bóng luôn cong. Đồng xu dẹt thì khác. Xoay cạnh đồng xu về phía đèn pin, bóng của nó thành một vạch mảnh. Chỉ quả cầu mới cho bóng tròn từ mọi phía.
image.brief: [ảnh] Nguyệt thực một phần, chụp qua kính thiên văn: Mặt Trăng tròn, một phần còn trắng sáng, phần kia tối hay đỏ sẫm, ranh giới giữa hai phần là một đường **cong tròn** rõ (mép bóng Trái Đất); nền trời đen; không cây, không người, không chữ, không khung ngày giờ. Ảnh NASA (phạm vi công cộng) hay Commons CC BY; **khác ảnh** `q3_lunar` (khoá cũ `tray_lunar_partial`) của Discoverer *Hệ Mặt Trời* bài 8 (luật hai ô Học của hai bài không chung ảnh). Từ khoá tìm ảnh (EN): partial lunar eclipse curved shadow edge
image.alt.en: The Moon partly covered by a curved shadow
image.alt.vi: Mặt Trăng bị một cái bóng có mép cong che một phần
> [CẦN KIỂM] (1) Ở mọi lần nguyệt thực, mép bóng Trái Đất trên Mặt Trăng là một cung tròn. (2) Trong các vật lồi, chỉ hình cầu cho bóng tròn từ mọi hướng chiếu. Nguồn (chưa mở): NASA Space Place, "What Is a Lunar Eclipse?", https://spaceplace.nasa.gov/eclipses/en/ ; Aristotle, *On the Heavens* quyển hai chương mười bốn (như trên). "Turn it edge-on to a torch" là thí nghiệm nghĩ trong đầu, không phải bước thí nghiệm (bài này không có thí nghiệm).

#### paragraph read_p4
text.en: The night sky gives another clue. Travel north or south, and the stars change. Some sink away, and new ones rise. The Southern Cross can be seen from Australia and southern Vietnam, but not from Canada. On a flat Earth, everyone would see the same stars.
text.vi: Trời đêm cho thêm một dấu hiệu. Đi về phía bắc hay phía nam, các vì sao đổi khác. Có sao khuất dần, có sao mới mọc lên. Từ nước Úc và miền Nam Việt Nam, ta thấy được chòm Nam Thập Tự, còn từ Ca-na-đa thì không. Nếu Trái Đất phẳng, ai cũng thấy cùng những vì sao.
image.brief: [ảnh] Chòm Nam Thập Tự trên bầu trời đêm: thấy rõ bốn sao sáng xếp hình chữ thập, có thể thấy dải Ngân Hà mờ và "Túi Than" tối bên cạnh; chân trời tối hay không có; không người, không cây làm chủ thể, không chữ, không đường kẻ nối các sao, không nhãn tên sao. Ảnh ESO (CC BY 4.0) hay Commons CC BY, PD. Từ khoá tìm ảnh (EN): Southern Cross constellation night sky
image.alt.en: The Southern Cross shining in the night sky
image.alt.vi: Chòm Nam Thập Tự sáng trên bầu trời đêm
> [CẦN KIỂM] Chòm Nam Thập Tự (Crux) có xích vĩ khoảng âm năm mươi bảy tới âm sáu mươi ba độ: nhìn thấy được trọn chòm từ nơi có vĩ độ dưới khoảng hai mươi lăm độ bắc; miền Nam Việt Nam (khoảng mười độ bắc) thấy thấp ở phía nam (rõ nhất các tối mùa xuân); Ca-na-đa (từ khoảng bốn mươi hai độ bắc trở lên) không thấy. Nguồn (chưa mở): Commons/IAU, "Crux (constellation)" ; ESO, "The Southern Cross", https://www.eso.org/public/images/ ; trang Hội Thiên văn học hay Đài thiên văn Việt Nam cho cách quan sát ở Nam Bộ. Câu "On a flat Earth, everyone would see the same stars" là mô hình đơn giản (sao rất xa, mặt phẳng); người duyệt chuyên môn xem.
> G5: miền Nam Việt Nam đứng cạnh nước Úc và Ca-na-đa; ý của đoạn là chung (đi bắc nam thì sao đổi).

#### paragraph read_p5
text.en: Today, the evidence is even stronger. People have sailed and flown all the way around Earth. Photos from space show a round planet. All the clues agree. Earth is a huge **sphere**, so big that the ground near you looks flat.
text.vi: Ngày nay, bằng chứng còn rõ hơn nữa. Con người đã đi tàu và bay vòng quanh Trái Đất. Ảnh chụp từ vũ trụ cho thấy một hành tinh tròn. Mọi dấu hiệu đều khớp nhau. Trái Đất là một quả cầu khổng lồ, to tới mức mặt đất gần em trông phẳng.
image.brief: [ảnh] Ảnh chụp thật cả quả Trái Đất từ vũ trụ (NASA, phạm vi công cộng; ví dụ ảnh của vệ tinh DSCOVR EPIC thấy châu Mỹ hay châu Phi), tròn trọn trong khung, nền đen. **Không thấy vùng Đông Nam Á, kể cả ở mép** (luật bản đồ, quả địa cầu). **Khác ảnh** `surface` (đã là ô Học của Discoverer *Hệ Mặt Trời* bài 1). Không chữ, không khung ngày giờ. Từ khoá tìm ảnh (EN): whole Earth from space DSCOVR Americas
image.alt.en: The whole round Earth seen from space
image.alt.vi: Cả quả Trái Đất tròn nhìn từ vũ trụ
> [CẦN KIỂM] Người đi tàu vòng quanh Trái Đất lần đầu (đoàn Magellan, Elcano, năm một nghìn năm trăm mười chín tới một nghìn năm trăm hai mươi hai) và ảnh từ vũ trụ là bằng chứng hiện đại. Chữ cho trẻ không nêu tên, năm. Nguồn (chưa mở): NASA Earth Observatory, "EPIC View of Earth", https://epic.gsfc.nasa.gov/ .

### new_words
id: 262d0806-af19-46e0-b6db-5b4c81d59275
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: evidence, curve, horizon, lunar_eclipse

## Chơi

> Ráp chuỗi `arrange_board` / `row` (khớp `thinking_tool: sequence`): con tàu đi xa, bé xếp những gì nhìn thấy theo thứ tự. Năm ô, ô một đặt sẵn (cả con tàu), bé đặt bốn thẻ (trong `arrange_card_count` bốn tới sáu của Scientist). Chế độ `check_all`.
> Năm thẻ là năm khung **cùng cảnh** giấy cắt (luật khung 8): cùng mặt biển, cùng đường chân trời, cùng con tàu buồm, chỉ khác phần tàu còn nhô lên. Thẻ vuông một trên một.
> Bậc 1 theo lộ trình (`_topic.md`): một hàng, có ô mốc, không nhãn mũi tên, thẻ khác nhau rõ. Xem dòng `>` ở khối lộ trình về thang bậc Scientist.

### arrange
id: 63f486a5-d8c5-4333-bd19-a7fe2a17d6e7
type: arrange_board
version: 1
layout: row
prompt.en: A ship sails away. Put what you see in order.
prompt.vi: Một con tàu chạy ra xa. Em xếp những gì em thấy theo thứ tự nhé.
fixed: arrange_s1
messages.start.en: The whole ship is set. What slips out of sight first?
messages.start.vi: Cả con tàu đã đặt sẵn. Phần nào khuất trước?
messages.done.en: Yes! The ship goes over the curve, bottom first.
messages.done.vi: Đúng rồi! Con tàu đi qua mặt cong, phần dưới khuất trước.

#### slot arrange_s1
answer: arrange_whole

#### slot arrange_s2
answer: arrange_low

#### slot arrange_s3
answer: arrange_sails

#### slot arrange_s4
answer: arrange_mast

#### slot arrange_s5
answer: arrange_gone

#### card arrange_whole
label.en: Whole ship
label.vi: Cả con tàu
image.brief: [hình vẽ] Giấy cắt style E (SK-102), thẻ vuông: biển xanh lặng ở nửa dưới, trời xanh nhạt ở nửa trên, đường chân trời thẳng ngang qua giữa thẻ. Trên đường chân trời là một con tàu buồm nhỏ thấy trọn: thân tàu nâu, ba cánh buồm kem, cột buồm có lá cờ đỏ son nhỏ trên đỉnh. Không người, không chữ, không số, không mũi tên. Năm thẻ cùng khung, cùng vị trí tàu, chỉ khác phần còn nhô lên.
image.alt.en: A whole sailing ship on the horizon
image.alt.vi: Cả con tàu buồm trên đường chân trời

#### card arrange_low
label.en: Bottom hidden
label.vi: Khuất phần dưới
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khung với `arrange_whole`: thân tàu đã khuất dưới đường chân trời, chỉ còn ba cánh buồm và cột buồm nhô lên. Không chữ, không mũi tên.
image.alt.en: A ship with its hull hidden below the horizon
image.alt.vi: Con tàu đã khuất phần thân dưới đường chân trời
feedback.en: What does the curve of the sea hide first?
feedback.vi: Mặt biển cong che phần nào trước?

#### card arrange_sails
label.en: Only the top sails
label.vi: Chỉ còn cánh buồm trên cùng
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khung: chỉ còn cánh buồm trên cùng và đỉnh cột buồm nhô lên khỏi đường chân trời. Không chữ, không mũi tên.
image.alt.en: Only the top sail above the horizon
image.alt.vi: Chỉ còn cánh buồm trên cùng nhô lên khỏi chân trời
feedback.en: More of the ship has gone. How much is still above the sea?
feedback.vi: Con tàu đã khuất thêm. Còn bao nhiêu phần ở trên mặt biển?

#### card arrange_mast
label.en: Only the mast tip
label.vi: Chỉ còn đỉnh cột buồm
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khung: chỉ còn đỉnh cột buồm với lá cờ đỏ son nhỏ nhô lên khỏi đường chân trời. Không chữ, không mũi tên.
image.alt.en: Only a flag on the mast tip above the horizon
image.alt.vi: Chỉ còn lá cờ trên đỉnh cột buồm nhô lên
feedback.en: The tallest part stays in view the longest.
feedback.vi: Phần cao nhất còn thấy được lâu nhất.

#### card arrange_gone
label.en: Empty sea
label.vi: Biển trống
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khung: biển và trời trống, không còn tàu. Không chữ, không mũi tên.
image.alt.en: An empty sea and sky
image.alt.vi: Biển và trời trống không
feedback.en: When is there nothing left to see?
feedback.vi: Khi nào thì không còn gì để thấy?
> `feedback` nói cách nghĩ, không nói ô số mấy. `prompt` mười từ, `start` mười từ, `done` chín từ.

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `fill_blank_bank` (q1), `single_choice` bốn lựa chọn (q2, q4, q5), `multi_choice` (q3, **ba** đáp án đúng trong năm: chủ đề đã có câu hai đúng ở bài 4), `true_false` lời Na (q6). Một câu misconception: q6 `looks_flat_is_flat`.
> Kiểu hình: q1 toàn ảnh chụp; q2, q3, q4, q5 toàn giấy cắt; q6 một ảnh chụp.

### q1
id: c1b6e099-1321-4a8a-b9a2-bf5f98b69216
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p3`. Từ khoá tìm ảnh (EN): partial lunar eclipse curved shadow edge
image.alt.en: The Moon partly covered by a curved shadow
image.alt.vi: Mặt Trăng bị một cái bóng có mép cong che một phần
sentence.en: Clues that help us find out what is true are called {1}.
sentence.vi: Những dấu hiệu giúp ta tìm ra điều gì là thật được gọi là {1}.
answers: q1_evidence
hint.en: Think back to the first paragraph you read.
hint.vi: Em nhớ lại đoạn đọc đầu tiên nhé.
explanation_correct.en: Yes. Scientists use evidence to check whether an idea is true.
explanation_correct.vi: Đúng rồi. Nhà khoa học dùng bằng chứng để kiểm tra một ý có đúng không.
explanation_wrong.en: The word is evidence. Evidence helps us know what is true.
explanation_wrong.vi: Từ cần điền là bằng chứng. Bằng chứng giúp ta biết điều gì là thật.
> Câu Từ mới (SK-047): ô trống là từ core `evidence`; câu không chứa gốc từ. Bốn thẻ là danh từ, cùng là ảnh chụp ngoài trời. Hình câu hỏi app ẩn (mọi thẻ có hình).

#### bank q1_evidence
label.en: evidence
label.vi: bằng chứng
image.brief: [ảnh] Một hàng dấu chân người in trên bãi cát ướt, đi xa dần, chụp từ trên xuống chéo; không thấy người, không chân, không đồ vật, không chữ. Từ `evidence` dùng lại. Từ khoá tìm ảnh (EN): footprints wet sand beach trail
image.alt.en: A trail of footprints in wet sand
image.alt.vi: Một hàng dấu chân trên cát ướt

#### bank q1_horizon
label.en: horizon
label.vi: đường chân trời
feedback.en: The horizon is where the sky seems to meet the land or sea.
feedback.vi: Đường chân trời là chỗ bầu trời như chạm vào đất hay biển.
image.brief: [ảnh] Biển lặng mênh mông, đường chân trời thẳng ngang giữa ảnh, trời xanh nhạt; không tàu, không người, không chữ; chấp nhận một đảo đá rất nhỏ ở chân trời. Từ `horizon` dùng lại. Từ khoá tìm ảnh (EN): calm sea horizon line
image.alt.en: A calm sea meeting the sky
image.alt.vi: Biển lặng giao với bầu trời

#### bank q1_curve
label.en: curve
label.vi: đường cong
feedback.en: A curve is a bend, like the edge of a ball.
feedback.vi: Đường cong là một chỗ uốn, như mép một quả bóng.
image.brief: [ảnh] Một con đường nhỏ uốn cong mềm qua cánh đồng xanh, phía xa có rừng và trời mây, chụp ngang tầm mắt; không xe, không người, không biển báo, không chữ. Cắt vuông (dùng cả ô lựa chọn và thẻ từ vựng). Từ `curve` dùng lại. Từ khoá tìm ảnh (EN): road curving through green field
image.alt.en: A road curving through a green field
image.alt.vi: Con đường uốn cong qua cánh đồng xanh

#### bank q1_shadow
label.en: shadow
label.vi: cái bóng
feedback.en: A shadow is a dark shape where light is blocked.
feedback.vi: Cái bóng là một hình tối ở chỗ ánh sáng bị chắn.
image.brief: [ảnh] Bóng một cây lớn đổ dài trên bãi cỏ dưới nắng chiều, thấy cả gốc cây; không người, không chữ. Từ khoá tìm ảnh (EN): tree shadow on grass sunny
image.alt.en: A tree's long shadow on the grass
image.alt.vi: Bóng cây đổ dài trên bãi cỏ

### q2
id: d1174a45-b7ef-4dbc-b37a-1f90c34ddbff
format: single_choice
version: 1
dok: 2
prompt.en: Only the top of a far ship shows. Where is the rest of it?
prompt.vi: Chỉ còn thấy đỉnh của một con tàu ở xa. Phần còn lại ở đâu?
image.brief: Dùng lại hình `arrange_mast`.
image.alt.en: Only a flag on the mast tip above the horizon
image.alt.vi: Chỉ còn lá cờ trên đỉnh cột buồm nhô lên
hint.en: Think about what lies between you and the ship.
hint.vi: Em nghĩ xem giữa em và con tàu có gì.
explanation_correct.en: The sea curves away from you, so the bottom of the ship drops from view.
explanation_correct.vi: Mặt biển cong dần ra xa, nên phần dưới con tàu khuất khỏi tầm mắt.
explanation_wrong.en: The answer is behind the curve of Earth. The sea curves away from you.
explanation_wrong.vi: Đáp án là sau mặt cong của Trái Đất. Mặt biển cong dần ra xa em.
> DOK 2: áp đoạn hai vào một lời giải thích (không chỉ nhắc lại thứ tự). Bốn lựa chọn là bốn sơ đồ nhìn ngang cùng khung giấy cắt; `q2_tiny` là ý hay gặp "tàu khuất vì nhỏ quá". Hình câu hỏi app ẩn.

#### option q2_curve
correct: true
label.en: Behind the curve of Earth
label.vi: Sau mặt cong của Trái Đất
image.brief: [hình vẽ] Giấy cắt style E (SK-102), sơ đồ nhìn ngang, vòng cung biển xanh phồng ở giữa khung; bên phải, sau đỉnh vòng cung, con tàu buồm có thân khuất sau vòng cung, cột buồm nhô lên. Không chấm "chỗ em đứng", không dải tầm nhìn (khác `read_p2`). Không mũi tên, không chữ. Bốn lựa chọn q2 cùng khung, cùng cỡ tàu.
image.alt.en: A ship's hull hidden behind a bulging sea
image.alt.vi: Thân tàu khuất sau mặt biển phồng cong

#### option q2_sunk
correct: false
feedback.en: The ship is still floating. It comes back into view as it sails closer.
feedback.vi: Con tàu vẫn đang nổi. Khi chạy lại gần, nó hiện ra trở lại.
label.en: Sunk under the water
label.vi: Chìm dưới nước
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khung nhưng mặt biển phẳng: con tàu buồm chìm nghiêng, nửa thân dưới mặt nước. Không mũi tên, không chữ, không người.
image.alt.en: A ship tilting and sinking into a flat sea
image.alt.vi: Con tàu nghiêng và chìm xuống mặt biển phẳng

#### option q2_waves
correct: false
feedback.en: The sea is calm. Small waves cannot hide a whole ship's hull.
feedback.vi: Biển đang lặng. Sóng nhỏ không che nổi cả thân tàu.
label.en: Hidden behind big waves
label.vi: Khuất sau những con sóng lớn
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khung, mặt biển phẳng nhưng có một con sóng giấy cao dựng lên che thân tàu. Không mũi tên, không chữ, không người.
image.alt.en: A tall wave in front of a ship
image.alt.vi: Một con sóng cao trước con tàu

#### option q2_tiny
correct: false
feedback.en: A ship too far to see would shrink evenly. It would not lose its bottom first.
feedback.vi: Tàu ở quá xa thì nhỏ đều cả con. Nó không mất phần dưới trước.
label.en: Too small to see
label.vi: Nhỏ quá nên không thấy
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khung, mặt biển phẳng: con tàu buồm thấy trọn nhưng rất nhỏ, chỉ như một chấm ở xa. Không mũi tên, không chữ.
image.alt.en: A whole ship, tiny and far away
image.alt.vi: Cả con tàu, rất nhỏ ở đằng xa

### q3
id: 452523e8-c8b0-47a3-b716-05947218ce2b
format: multi_choice
version: 1
dok: 2
prompt.en: Which clues show that Earth is round?
prompt.vi: Những dấu hiệu nào cho thấy Trái Đất tròn?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: Dùng lại hình `read_p5`. Từ khoá tìm ảnh (EN): whole Earth from space DSCOVR Americas
image.alt.en: The whole round Earth seen from space
image.alt.vi: Cả quả Trái Đất tròn nhìn từ vũ trụ
hint.en: Look for clues that could only happen on a curved Earth.
hint.vi: Em tìm những dấu hiệu chỉ xảy ra được khi Trái Đất cong.
explanation_correct.en: Ships, eclipse shadows and new stars all need a curved Earth.
explanation_correct.vi: Con tàu, bóng khi nguyệt thực và các vì sao mới đều cần Trái Đất cong.
explanation_wrong.en: The right answers: the hidden ship, the curved shadow and the new stars.
explanation_wrong.vi: Đáp án đúng là: con tàu khuất dần, cái bóng có mép cong, và những vì sao mới.
> DOK 2: phân loại năm điều thành "bằng chứng" hay "không phải bằng chứng". **Ba đáp án đúng** trong năm (chủ đề: bài 4 hai đúng, bài 3 một đúng). Năm hình cùng giấy cắt; hai đáp án đúng không trông giống nhau (tàu trên biển ban ngày, Mặt Trăng ban đêm, chòm sao ban đêm khác bố cục). Hình câu hỏi app ẩn; `alt` câu hỏi là Trái Đất tròn (bằng chứng chung), không gọi tên lựa chọn.

#### option q3_ship
correct: true
label.en: A far ship hides its bottom first
label.vi: Tàu ở xa khuất phần dưới trước
image.brief: Dùng lại hình `arrange_low`.
image.alt.en: A ship with its hull hidden below the horizon
image.alt.vi: Con tàu đã khuất phần thân dưới đường chân trời

#### option q3_shadow
correct: true
label.en: Earth's shadow on the Moon is curved
label.vi: Bóng Trái Đất trên Mặt Trăng có mép cong
image.brief: [hình vẽ] Giấy cắt style E (SK-102), bầu trời đêm chàm sẫm, một Mặt Trăng tròn lớn: phần trên trắng, phần dưới phủ lớp giấy đỏ sẫm, ranh giới là một cung tròn rõ. Không chữ, không mũi tên.
image.alt.en: A Moon with a curved dark red shadow
image.alt.vi: Mặt Trăng có cái bóng đỏ sẫm mép cong

#### option q3_stars
correct: true
label.en: New stars appear as you travel south
label.vi: Đi về phía nam, thấy những vì sao mới
image.brief: [hình vẽ] Giấy cắt style E (SK-102), bầu trời đêm chàm sẫm trên một dải đồi thấp màu chàm đậm hơn; bốn ngôi sao giấy vàng nhạt xếp hình chữ thập vừa nhô lên trên đỉnh đồi, vài sao nhỏ khác rải trên trời. Không đường nối sao, không chữ, không mũi tên.
image.alt.en: A cross of four stars rising over hills
image.alt.vi: Bốn ngôi sao hình chữ thập nhô lên trên đồi

#### option q3_flat
correct: false
feedback.en: The ground looks flat because Earth is huge. That tells us nothing about its shape.
feedback.vi: Mặt đất trông phẳng vì Trái Đất rất lớn. Điều đó chưa nói gì về hình dạng của nó.
label.en: The ground near you looks flat
label.vi: Mặt đất gần em trông phẳng
image.brief: [hình vẽ] Giấy cắt style E (SK-102), một cánh đồng cỏ phẳng tới chân trời dưới trời xanh, đường chân trời thẳng. Không người, không chữ, không mũi tên.
image.alt.en: A flat green field under a blue sky
image.alt.vi: Cánh đồng xanh phẳng dưới trời xanh

#### option q3_sunrise
correct: false
feedback.en: Sunrise shows that Earth spins. It does not show Earth's shape.
feedback.vi: Mặt Trời mọc cho thấy Trái Đất tự quay. Nó không cho thấy hình dạng Trái Đất.
label.en: The Sun rises every morning
label.vi: Sáng nào Mặt Trời cũng mọc
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nửa đĩa Mặt Trời vàng hoè nhô lên trên một dải đồi thấp, trời vàng cam nhạt. Không người, không chữ, không mũi tên.
image.alt.en: The Sun coming up over low hills
image.alt.vi: Mặt Trời nhô lên trên dãy đồi thấp
> [CẦN KIỂM] Giờ Mặt Trời mọc khác nhau theo kinh độ cũng là một bằng chứng Trái Đất cong; câu này chỉ nói "Mặt Trời mọc mỗi sáng" (một nơi) nên không phải bằng chứng hình dạng. Người duyệt xem lựa chọn này có gây tranh cãi không; nếu có thì đổi thành "Clouds float in the sky".

### q4
id: 3259146e-0a9d-416d-865c-da97c16d445c
format: single_choice
version: 1
dok: 2
prompt.en: A family flies from Canada to Australia. What will they notice at night?
prompt.vi: Một gia đình bay từ Ca-na-đa sang nước Úc. Ban đêm họ sẽ thấy gì?
image.brief: [ảnh] Bầu trời đêm đầy sao trên một cánh đồng tối, chụp phơi sáng dài nhưng sao vẫn là chấm (không vệt sao quay; chấp nhận một vệt sao băng mảnh); không người, không đèn, không chữ, không ảnh chòm Nam Thập Tự. Từ khoá tìm ảnh (EN): starry night sky over field
image.alt.en: A starry sky over a dark field
image.alt.vi: Bầu trời đầy sao trên cánh đồng tối
hint.en: Think about the paragraph on travellers and the night sky.
hint.vi: Em nhớ lại đoạn đọc về người đi xa và bầu trời đêm nhé.
explanation_correct.en: Australia faces a different part of the sky, so new stars appear.
explanation_correct.vi: Nước Úc nhìn ra một phần khác của bầu trời, nên có những vì sao mới.
explanation_wrong.en: The answer is new stars. On a curved Earth, each place sees different stars.
explanation_wrong.vi: Đáp án là những vì sao mới. Trên Trái Đất cong, mỗi nơi thấy những vì sao khác nhau.
> DOK 2: áp đoạn bốn vào một chuyến đi cụ thể. Bốn lựa chọn cùng khung giấy cắt "bầu trời đêm trên dải đồi". Hình câu hỏi là ảnh (app ẩn).

#### option q4_new
correct: true
label.en: Stars they never saw at home
label.vi: Những vì sao ở nhà chưa từng thấy
image.brief: [hình vẽ] Giấy cắt style E (SK-102), khung "bầu trời đêm trên dải đồi" chung của q4: một nhóm sao giấy vàng nhạt lạ, xếp thành hình con diều nghiêng, ở thấp trên đồi phía bên phải, vài sao nhỏ rải. Khác bố cục `q3_stars` (không hình chữ thập). Không đường nối sao, không chữ.
image.alt.en: An unfamiliar group of stars low over hills
image.alt.vi: Một nhóm sao lạ ở thấp trên dãy đồi

#### option q4_same
correct: false
feedback.en: Moving around Earth's curve, they look out at a new part of the sky.
feedback.vi: Khi đi vòng qua mặt cong Trái Đất, họ nhìn ra một phần khác của bầu trời.
label.en: Exactly the same stars
label.vi: Đúng những vì sao như ở nhà
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khung: bảy ngôi sao giấy xếp hình cái gáo (giống chòm Bắc Đẩu) ở cao giữa trời. Không đường nối sao, không chữ.
image.alt.en: Seven stars in the shape of a ladle
image.alt.vi: Bảy ngôi sao xếp hình cái gáo

#### option q4_none
correct: false
feedback.en: Clear nights in Australia are full of stars, just like in Canada.
feedback.vi: Đêm trời quang ở nước Úc cũng đầy sao, như ở Ca-na-đa.
label.en: No stars at all
label.vi: Không có ngôi sao nào
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khung: bầu trời đêm chàm sẫm trống, không có sao, không mây. Không chữ.
image.alt.en: An empty dark sky over hills
image.alt.vi: Bầu trời tối trống trên dãy đồi

#### option q4_bigger
correct: false
feedback.en: Stars are so far away that a trip on Earth cannot make them look bigger.
feedback.vi: Các vì sao ở rất xa, nên đi trên Trái Đất không làm chúng trông to hơn.
label.en: Much bigger stars
label.vi: Những vì sao to hơn nhiều
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khung: ba ngôi sao giấy to bất thường, mỗi sao to bằng một đồng xu trên khung. Không chữ.
image.alt.en: Three very large stars over hills
image.alt.vi: Ba ngôi sao rất to trên dãy đồi

### q5
id: d5cc5e15-1b61-43b8-b9a5-efc6d3375b5d
format: single_choice
version: 1
dok: 3
prompt.en: A flat plate can cast a round shadow too. Why is the eclipse clue still strong?
prompt.vi: Một cái đĩa dẹt cũng có thể có bóng tròn. Vậy vì sao bằng chứng nguyệt thực vẫn đáng tin?
image.brief: Dùng lại hình `read_think_round`.
image.alt.en: A round dark shadow on a wall
image.alt.vi: Cái bóng tròn sẫm màu trên tường
hint.en: A plate makes a round shadow only from some sides. What about Earth?
hint.vi: Cái đĩa chỉ cho bóng tròn từ vài phía. Còn Trái Đất thì sao?
explanation_correct.en: Eclipses happen with Earth turned every way. Its shadow is always round, so Earth is a ball.
explanation_correct.vi: Nguyệt thực xảy ra khi Trái Đất xoay đủ mọi hướng. Lần nào bóng cũng tròn, nên Trái Đất là quả cầu.
explanation_wrong.en: The answer is the shadow is curved in every eclipse. Only a ball does that.
explanation_wrong.vi: Đáp án là lần nguyệt thực nào bóng cũng cong. Chỉ quả cầu mới như vậy.
> DOK 3: "bằng chứng nào mạnh" (chọn lý do đúng nhất, syllabus-progression mục 7). Câu hỏi nêu phản biện thật (đĩa dẹt cũng cho bóng tròn khi đặt đúng hướng), bé phải nối đoạn ba (đồng xu xoay cạnh thành vạch) với "mọi lần nguyệt thực". Hai câu trong `prompt`: chín và bảy từ. Hình câu hỏi app ẩn.

#### option q5_every
correct: true
label.en: Earth's shadow is curved in every eclipse
label.vi: Lần nguyệt thực nào bóng Trái Đất cũng cong
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền đêm chàm sẫm, ba Mặt Trăng nhỏ xếp một hàng ngang, mỗi Mặt Trăng có một mảng bóng đỏ sẫm mép cong ở một phía khác nhau (trái, trên, phải). Không chữ, không mũi tên. Bốn lựa chọn q5 cùng nền.
image.alt.en: Three Moons with curved shadows on different sides
image.alt.vi: Ba Mặt Trăng, mỗi cái có bóng mép cong ở một phía khác

#### option q5_moon_round
correct: false
feedback.en: A straight shadow on a round Moon would still show a straight edge.
feedback.vi: Một cái bóng mép thẳng đổ lên Mặt Trăng tròn vẫn sẽ có mép thẳng.
label.en: The Moon itself is round
label.vi: Bản thân Mặt Trăng tròn
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng nền đêm: một trăng tròn trắng sáng trọn vẹn, không bóng. Không chữ, không mũi tên.
image.alt.en: A bright full Moon with no shadow
image.alt.vi: Trăng tròn sáng, không có bóng

#### option q5_dark
correct: false
feedback.en: How dark a shadow is says nothing about its shape.
feedback.vi: Bóng tối hay nhạt không cho biết gì về hình dạng của nó.
label.en: The shadow is very dark
label.vi: Cái bóng rất tối
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng nền đêm: một Mặt Trăng gần như phủ kín bóng đỏ nâu rất sẫm, chỉ còn viền mờ. Không chữ, không mũi tên.
image.alt.en: A Moon almost hidden in a very dark shadow
image.alt.vi: Mặt Trăng gần như chìm trong bóng rất tối

#### option q5_night
correct: false
feedback.en: Night is simply when we can see the Moon. It tells us nothing about shape.
feedback.vi: Ban đêm chỉ là lúc ta thấy được Mặt Trăng. Điều đó không nói gì về hình dạng.
label.en: Eclipses happen at night
label.vi: Nguyệt thực xảy ra vào ban đêm
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng nền đêm, phía dưới có dải đồi tối và vài ngôi sao: một trăng tròn nhỏ treo cao. Không chữ, không mũi tên.
image.alt.en: A small Moon high over dark hills
image.alt.vi: Mặt Trăng nhỏ treo cao trên dãy đồi tối

### q6
id: 6552889f-a4d7-4dba-8da5-10cb6bbe9518
format: true_false
version: 1
dok: 3
misconception: looks_flat_is_flat
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: The ground looks flat wherever I go, so Earth must be flat.
statement.vi: Đi đâu mặt đất cũng trông phẳng, nên Trái Đất phải phẳng.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Một con đường thẳng tắp chạy qua vùng đất phẳng tới tận chân trời, chụp ngang tầm mắt giữa đường; không xe, không người, không biển báo, không vạch sơn có chữ, không chữ. Khác ảnh `read_p1` (cánh đồng không đường). Từ khoá tìm ảnh (EN): straight road flat land horizon
image.alt.en: A straight road across flat land
image.alt.vi: Con đường thẳng băng qua vùng đất phẳng
hint.en: Think about how much of Earth you can see at once.
hint.vi: Em nghĩ xem mỗi lần em nhìn được bao nhiêu phần Trái Đất.
explanation_correct.en: Earth is so huge that the small part near you looks flat.
explanation_correct.vi: Trái Đất rất lớn, nên phần nhỏ gần em trông phẳng.
explanation_wrong.en: Each place you see is a tiny part of a giant ball. Tiny parts look flat.
explanation_wrong.vi: Mỗi nơi em nhìn thấy chỉ là một phần nhỏ xíu của quả cầu khổng lồ. Phần nhỏ thì trông phẳng.
feedback_true.en: An ant on a big ball would also think the ball is flat.
feedback_true.vi: Một con kiến trên quả bóng lớn cũng sẽ tưởng quả bóng phẳng.
> DOK 3: bắt lỗi lời Na (ý sai `looks_flat_is_flat`). Gợi ý chỉ cách nghĩ (mình thấy được bao nhiêu), không nói đáp án. `explanation_correct` mười hai từ, đứng một mình được (thẻ ôn).

## Câu hỏi mở

> Câu "Vì sao…" (DOK 3), bé nói to với người lớn rồi xem câu mẫu và tự đánh dấu ý. Không chấm, không nhập chữ (D6). Nối ba đoạn hai, ba, bốn.

### open
id: 950450c1-cfd7-41a5-b012-5e9111df2c81
type: open_response
version: 1
dok: 3
prompt.en: Long ago, with no photos, how could people be sure Earth is round?
prompt.vi: Ngày xưa chưa có ảnh chụp, làm sao người ta chắc chắn Trái Đất tròn?
image.brief: [hình vẽ] Giấy cắt style E (SK-102), bờ biển lúc chập tối: biển xanh sẫm, xa xa một con tàu buồm chỉ còn nửa trên nhô khỏi chân trời, trên trời một trăng tròn có mép bóng đỏ sẫm cong ở một góc, vài vì sao nhỏ. Không người, không chữ, không mũi tên, không dấu hỏi.
image.alt.en: A far ship, an eclipsed Moon and stars at dusk
image.alt.vi: Tàu ở xa, trăng nguyệt thực và các vì sao lúc chập tối
hints.1.en: Think about what happens to a ship sailing far away.
hints.1.vi: Em nghĩ xem con tàu chạy thật xa thì thế nào.
hints.2.en: Think about the night sky, in an eclipse and on a long trip.
hints.2.vi: Em nghĩ tới bầu trời đêm, lúc nguyệt thực và khi đi xa.
sample.en: Ships vanish bottom first over the curve. Earth's shadow on the Moon is always round. Travellers see new stars. All these clues agree.
sample.vi: Tàu khuất phần dưới trước khi đi qua mặt cong. Bóng Trái Đất trên Mặt Trăng luôn tròn. Người đi xa thấy những vì sao mới. Mọi dấu hiệu đều khớp nhau.
> Câu hỏi mười ba từ; câu mẫu hai mươi ba từ (giới hạn bốn mươi). Hai gợi ý trỏ hai chỗ cần nhìn (biển, trời), không nói kết luận.

#### point open_ship
text.en: Ships vanish bottom first
text.vi: Tàu khuất phần dưới trước

#### point open_shadow
text.en: Earth's shadow is always round
text.vi: Bóng Trái Đất luôn tròn

#### point open_stars
text.en: Different places, different stars
text.vi: Mỗi nơi thấy sao khác nhau

## Từ vựng

> Bốn từ core (evidence, curve, horizon, lunar eclipse; Scientist bốn tới năm), một từ thêm (sphere, đã là từ core Discoverer *Hệ Mặt Trời* bài 1, ở đây nhắc lại). Năm từ, trong khoảng bốn tới tám. Cả năm in đậm một lần ở phần Đọc.

### evidence
id: afb22999-fa57-478a-b93c-ebc8d9c994f7
tier: core
term.en: evidence
term.vi: bằng chứng
example.en: A curved shadow is evidence that Earth is round.
example.vi: Cái bóng có mép cong là bằng chứng cho thấy Trái Đất tròn.
image.brief: Dùng lại hình `q1_evidence`.
image.alt.en: A trail of footprints in wet sand
image.alt.vi: Một hàng dấu chân trên cát ướt

### curve
id: 392c2410-4920-4d7c-90e6-1cd4eb72159e
tier: core
term.en: curve
term.vi: đường cong
example.en: The road makes a gentle curve across the field.
example.vi: Con đường uốn một đường cong nhẹ qua cánh đồng.
image.brief: Dùng lại hình `q1_curve`.
image.alt.en: A road curving through a green field
image.alt.vi: Con đường uốn cong qua cánh đồng xanh

### horizon
id: 0d0a2061-9623-4262-91a5-7182f51008ba
tier: core
term.en: horizon
term.vi: đường chân trời
example.en: The Sun sinks below the horizon in the evening.
example.vi: Buổi tối, Mặt Trời lặn xuống dưới đường chân trời.
image.brief: Dùng lại hình `q1_horizon`.
image.alt.en: A calm sea meeting the sky
image.alt.vi: Biển lặng giao với bầu trời

### lunar_eclipse
id: 81d98c5e-059e-41e4-90b3-938dff469fae
tier: core
term.en: lunar eclipse
term.vi: nguyệt thực
example.en: A lunar eclipse can turn the Moon dark red.
example.vi: Nguyệt thực có thể làm Mặt Trăng đỏ sẫm.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: The Moon partly covered by a curved shadow
image.alt.vi: Mặt Trăng bị một cái bóng có mép cong che một phần
> Dạng in đậm ở đoạn ba là `**lunar eclipse**{lunar_eclipse}`. Discoverer *Hệ Mặt Trời* bài 8 cũng có từ này (key cùng tên, khác bài).

### sphere
id: b1617910-31bc-416f-9d58-505b2da8c833
tier: extra
term.en: sphere
term.vi: hình cầu
example.en: A ball and Earth are both spheres.
example.vi: Quả bóng và Trái Đất đều là hình cầu.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: The whole round Earth seen from space
image.alt.vi: Cả quả Trái Đất tròn nhìn từ vũ trụ

## Thưởng

### earths_shadow
id: c9b271f6-f26a-4ed1-b8e8-96f92bb9d840
set: solar_system
rarity: common
name.en: Earth's shadow in the sky
name.vi: Bóng Trái Đất trên bầu trời
tag.en: A dark band after sunset
tag.vi: Dải tối sau hoàng hôn
fact.en: Just after sunset, look east. The dark blue band low in the sky is Earth's own shadow!
fact.vi: Ngay sau khi Mặt Trời lặn, em nhìn về phía đông. Dải xanh sẫm thấp trên trời chính là bóng của Trái Đất!
image.brief: [ảnh] Bầu trời phía đông ngay sau hoàng hôn trên biển hay đồng bằng: sát chân trời là một dải xanh chàm sẫm (bóng Trái Đất), phía trên là dải hồng nhạt; không người, không nhà làm chủ thể, không chữ. Commons CC BY hay PD. Từ khoá tìm ảnh (EN): Earth's shadow belt of Venus twilight
image.alt.en: A dark blue band under a pink sky at dusk
image.alt.vi: Dải xanh sẫm dưới bầu trời hồng lúc chập tối
> [CẦN KIỂM] Dải tối xanh sát chân trời phía đông lúc chạng vạng là bóng Trái Đất chiếu lên khí quyển; dải hồng bên trên gọi là "vành đai Sao Kim". Nguồn (chưa mở): Atmospheric Optics (Les Cowley), "Earth's Shadow", https://atoptics.co.uk/ ; NASA APOD, "Earth's Shadow" (nhiều kỳ). Không trùng `fact` của đoạn hai.

## Ghi chú cho hoạ sĩ

- **Ngoại lệ Trái Đất từ vũ trụ:** `w1_earth_middle`, `w1_moon_middle` vẽ Trái Đất theo bộ mảnh chung của Discoverer #7 (pm nới sang Scientist mạch Trái Đất và bầu trời, SK-101 lượt 2 mục d). Ảnh thật `read_p5` không thấy vùng Đông Nam Á.
- **Giấy cắt style E, không mũi tên, không chữ, không số** ở mọi hình vẽ. Tầm nhìn ở `read_p2` là dải giấy kem mảnh (không phải mũi tên).
- **Chuỗi, cặp cùng cảnh (luật khung 8):** năm thẻ Chơi cùng khung, cùng con tàu buồm (cờ đỏ son trên đỉnh cột để thẻ `arrange_mast` đọc được); hai lựa chọn Dừng lại nghĩ cùng bức tường; bốn lựa chọn w1 cùng khung sơ đồ; bốn lựa chọn q2 cùng khung nhìn ngang; bốn lựa chọn q4 cùng khung "trời đêm trên dải đồi"; bốn lựa chọn q5 cùng nền đêm.
- **Ảnh thật cần tìm: mười hai** (bốn đoạn `read_p1`, `read_p3`, `read_p4`, `read_p5`; hai hình câu: w1 trăng tròn, q4 trời sao; bốn thẻ từ q1; ảnh câu q6 con đường thẳng; thẻ thưởng `earths_shadow`).
- **Hình vẽ mới (giấy cắt): hai mươi chín** (`read_p2`; hai `think`; năm thẻ Chơi; bốn lựa chọn w1; bốn lựa chọn q2; bốn lựa chọn q3 mới `q3_shadow`, `q3_stars`, `q3_flat`, `q3_sunrise`; bốn lựa chọn q4; bốn lựa chọn q5; hình câu hỏi mở). Nhiều hình cùng một khung nền (năm thẻ tàu, bốn khung q2, bốn khung q4, bốn khung q5), designer dựng nền một lần rồi đổi vật.
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt Khởi động cộng Quiz mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu w2 (hiện) | 2 |
| `read_p3` | đoạn ba, hình câu q1 (ẩn), từ `lunar_eclipse` | 3 |
| `read_p5` | đoạn năm, hình câu q3 (ẩn), từ `sphere` | 3 |
| `read_think_round` | Dừng lại nghĩ, hình câu q5 (ẩn) | 2 |
| `arrange_low` | thẻ Chơi, lựa chọn `q3_ship` | 2 |
| `arrange_mast` | thẻ Chơi, hình câu q2 (ẩn) | 2 |
| `q1_evidence`, `q1_horizon`, `q1_curve` | thẻ từ q1, từ vựng cùng tên | 2 mỗi ảnh |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: bốn lựa chọn w1, `read_p1` (w2), bốn thẻ q1, bốn lựa chọn q2, năm lựa chọn q3 (có `arrange_low`, không trùng thẻ từ), bốn lựa chọn q4, bốn lựa chọn q5, ảnh câu q6. Không ảnh nào hiện hai lần; không ảnh nào vừa là lựa chọn vừa là thẻ từ.

## Ghi chú cho dev

- **Block và format:** Khởi động `single_choice` (bốn lựa chọn) và `true_false`, cả hai `prior_knowledge`. Đọc: `read_passage` (`read`, năm đoạn, `stop.after: 2`, hai `think`, một `fact` ở đoạn hai, năm từ in đậm, trong đó `**lunar eclipse**{lunar_eclipse}`), `word_list` (`new_words`, bốn từ core). Chơi: `arrange_board` `row` (năm ô, `fixed: arrange_s1`, bốn thẻ bé đặt). Không có `## Thí nghiệm`. Quiz: `fill_blank_bank`, `single_choice` ×3, `multi_choice` (năm lựa chọn, ba đúng), `true_false` lời Na. DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `earths_shadow`.
- **Tham chiếu:** `misconception: looks_flat_is_flat` (q6) → `_topic.md` (thêm 02/12, `id` trống; chạy `ids` cho `_topic.md` trước bài). Bài 2 trỏ bài này ở câu w1, w2 (`recall_from.lesson`), nên chạy `ids` cho bài này trước bài 2 (hoặc chạy `ids` hai lượt).
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 44 · 45 · 46 · 46 · 43 = 224; ký tự EN dài nhất khoảng 254 (đoạn bốn), VI dài nhất khoảng 259 (đoạn bốn); câu Dừng lại nghĩ 12; câu hỏi mở 13; câu mẫu 23; ý dài nhất 5; `alt.en` dài nhất 10 (`q5_every`, `w1_earth_middle`). Câu EN dài nhất 15 từ (đoạn bốn, câu Nam Thập Tự; `prompt` q5 hai câu chín và bảy).
- **Giọng đọc:** VI không chữ số, không ký hiệu; nghe thử "Ca-na-đa", "Nam Thập Tự", "nguyệt thực", "năm ki-lô-mét". EN nghe thử "Southern Cross", "edge-on", "evidence", "lunar eclipse".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** evidence, curve, horizon, lunar eclipse, sphere, mast, edge-on, torch, Southern Cross, travellers, Canada, Australia, Vietnam, ladle, unfamiliar, hull, eclipse, astronauts.
