---
id: f4de12d5-5335-41f3-93a4-3d0cbd8d11ad
topic: he-mat-troi-va-trong-luc
slug: mat-trang-va-thuy-trieu
order: 5
stage: core
est_minutes: 10
sensitive: false
archived: false
ai_draft: true
thinking_tool: layer
---

## Tiêu đề
en: The Moon and the tides
vi: Mặt Trăng kéo nước biển: thuỷ triều
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (bài 5).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-102, ngày 02/12/2026. Mọi dòng `id:` để trống; phiên chính chạy `ids`.

## Mục tiêu
en: I can explain why most beaches get two high tides each day.
vi: Em giải thích được vì sao mỗi ngày phần lớn bờ biển có hai lần triều lên.
> G4: Discoverer *Đại dương* bài 3 đã dạy "Mặt Trăng kéo nước biển" và cố ý không nói số lần triều mỗi ngày, không nói phía bên kia Trái Đất, không nói triều cường, triều kém (Quyết định 3 của bài đó). Bài này đào sâu đúng ba chỗ ấy: hai khối nước phồng, hai lần triều lên mỗi ngày, Mặt Trời cùng kéo. Đoạn một nhắc lại ngắn cho bé chưa học Discoverer (G5).
> G1–G5: tên bài, Mục tiêu, ý chính nói một hiện tượng chung của Trái Đất. Ví dụ Việt Nam (miền bắc chỉ có một lần triều lên mỗi ngày) chỉ ở `fact` đoạn ba, đứng cạnh vịnh Mê-hi-cô.
> Không dạy: lực thuỷ triều bằng công thức, triều lệch pha do lục địa, điểm cận địa của Mặt Trăng, tên gọi nhật triều, bán nhật triều.

## Ý chính
1.en: The Moon's pull stretches the ocean on two sides of Earth.
1.vi: Lực kéo của Mặt Trăng làm nước biển dãn ra ở hai phía của Trái Đất.
2.en: As Earth spins, most beaches get two high tides a day.
2.vi: Trái Đất quay, nên phần lớn bờ biển mỗi ngày có hai lần triều lên.
3.en: When the Sun and Moon pull together, tides are big.
3.vi: Khi Mặt Trời và Mặt Trăng cùng kéo, thuỷ triều lớn hơn.
> K1–K16 (SK-133, 08/12, vòng 2, nháp AI): bậc dựng lại theo luật (trượt 5 tiêu chí nặng: K1, K3, K4, K5, K10), làm ở mức viết lại chữ vì giữ khung ảnh và Chơi; trước trượt 8/16 (K1 K2 K3 K4 K5 K10 K13 K15) → sau 0/16; K14 = 3 (tide, bulge, spring tide; gravity đã học ở bài 2; `neap tide` bỏ khỏi bài); K8: ba ý EN 10 · 11 · 10 từ, không thuật ngữ; K10: q3 bỏ số "mười hai tiếng rưỡi", q4 đổi câu hỏi theo đoạn bốn; K13: mọi giải thích có "so/vì" hoặc so sánh (quả bóng nước, hai bạn kéo xe, hai ngọn đèn); K16: một số mỗi đoạn (đoạn năm "fifty minutes", mốc: cỡ một tiết học).
> Từ cụ thể tới trừu tượng: nước phồng ở hai phía (một hình nhìn được) → vì sao hai lần triều mỗi ngày → luật chung khi hai lực cộng lại. Mỗi ý chính một điều, không thuật ngữ.
> Ghép với câu đầu mỗi đoạn đọc (đếm tay): ý một ↔ đoạn hai ("The Moon pulls on all of Earth.": moon, pull, earth); ý hai ↔ đoạn ba ("Earth spins once a day.": earth, spin, day); ý ba ↔ đoạn bốn ("The Sun makes tides too, about half as big as the Moon's.": sun, tide, big, moon). Đoạn một, năm không ghép ý chính. Máy đếm lại (`validate --key-points`).

## Khởi động

> Hai câu `true_false`, DOK một. w1 ôn bài 4 của chủ đề (bài trước, có `id`). w2 ôn Discoverer *Đại dương* bài 3 (khoảng một tháng trước), chuẩn bị cho việc đào sâu: nếu không phải gió thì lực nào, và kéo thế nào.

### w1
id: c5715c90-c435-4575-aa27-25c6be8400e0
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi-va-trong-luc/vi-sao-co-mua
prompt.en: Earth's tilted axis is the reason we have seasons.
prompt.vi: Trục Trái Đất nghiêng là lý do có các mùa.
image.brief: Dùng lại hình `read_p2` ở bài `he-mat-troi-va-trong-luc/vi-sao-co-mua`.
image.alt.en: Earth at two points of its orbit, tilted one way
image.alt.vi: Trái Đất ở hai chỗ trên quỹ đạo, trục nghiêng về cùng một phía
answer: true
hint.en: Think about what changes how directly sunlight hits the ground.
hint.vi: Em nghĩ xem điều gì làm nắng chiếu xuống mặt đất thẳng hay xiên.
explanation_correct.en: Yes. The tilt changes how directly sunlight hits, so the seasons change.
explanation_correct.vi: Đúng rồi. Trục nghiêng đổi góc nắng chiếu xuống, nên các mùa thay đổi.
explanation_wrong.en: Earth's distance from the Sun hardly changes, so the tilt must cause the seasons.
explanation_wrong.vi: Khoảng cách từ Trái Đất tới Mặt Trời gần như không đổi, nên trục nghiêng mới làm nên các mùa.
feedback_false.en: The distance hardly changes, so seasons come from the tilt.
feedback_false.vi: Khoảng cách gần như không đổi, nên các mùa do trục nghiêng.

### w2
id: 478263d5-5d46-436a-9ca9-d003990acf32
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: dai-duong/song-va-thuy-trieu
prompt.en: Strong winds are what make the tides.
prompt.vi: Gió mạnh là thứ làm ra thuỷ triều.
image.brief: Dùng lại hình `q5_high` ở bài `dai-duong/song-va-thuy-trieu`. Từ khoá tìm ảnh (EN): Hopewell Rocks high tide summer
image.alt.en: Sea water all around tall rocks at high tide
image.alt.vi: Nước biển dâng quanh các cột đá lúc triều lên
answer: false
hint.en: Think about a calm day at the beach, with no wind at all.
hint.vi: Em nghĩ tới một ngày lặng gió ở bãi biển nhé.
explanation_correct.en: Tides come from the Moon's pull, so they come even on calm days.
explanation_correct.vi: Thuỷ triều do Mặt Trăng kéo, nên ngày lặng gió vẫn có thuỷ triều.
explanation_wrong.en: Tides come on calm days too, so the Moon's pull must make them.
explanation_wrong.vi: Ngày lặng gió vẫn có thuỷ triều, nên lực kéo của Mặt Trăng mới làm ra chúng.
feedback_true.en: Tides come even on calm days, so wind cannot be the cause.
feedback_true.vi: Ngày lặng gió vẫn có thuỷ triều, nên gió không phải nguyên nhân.
> `explanation_correct` đứng một mình được (thẻ ôn "Ý sai → Ý đúng"). Ảnh mượn xét lại như ảnh mới (luật khung 11).

## Đọc

> Câu hỏi trục: What makes the sea rise and fall again and again? · Điều gì làm nước biển lên xuống hết lần này tới lần khác?
> SK-133 (08/12): viết lại chữ năm đoạn theo K1–K16; ảnh, Dừng lại nghĩ, Chơi giữ. Năm đoạn, hai trăm hai mươi sáu từ EN (đếm tay: bốn mươi mốt, ba mươi tám, bốn mươi tám, bốn mươi chín, năm mươi), câu dài nhất mười hai từ. Ký tự (bỏ `**`, `{key}`, đếm tay, máy đếm lại): EN dài nhất khoảng hai trăm năm mươi (đoạn bốn), VI dài nhất khoảng hai trăm năm mươi bốn (đoạn năm).
> Mạch: nước lên xuống mà sao hai lần (đoạn một, câu hỏi dẫn "Why two?") → Mặt Trăng kéo dãn nước thành hai chỗ phồng (hai) → Trái Đất quay qua hai chỗ, nên hai lần triều (ba, trả lời "Why two?") → Mặt Trời cùng kéo: triều cường, triều nhỏ (bốn) → triều muộn hơn mỗi ngày, trả lời câu hỏi trục (năm). Nối đoạn bằng "So", "Then" và câu hỏi.
> Dừng lại nghĩ sau đoạn ba: bé vừa biết Mặt Trăng kéo; đoán điều xảy ra khi Mặt Trời và Mặt Trăng thẳng hàng, đoạn bốn trả lời. Không chấm (D6).
> Từ in đậm: tides (đoạn một), gravity (đoạn hai, từ thêm, đã học bài 2), bulges (đoạn hai), spring tides (đoạn bốn). Mỗi từ một lần, ở lần gặp đầu. `neap tide` bỏ (K14, đoạn bốn quá dày): đoạn bốn nói "small tides".
> Hình: đoạn một là ảnh chụp; đoạn hai tới năm là sơ đồ giấy cắt style E (ảnh không chụp được). Sơ đồ Trái Đất nhìn từ vũ trụ theo ngoại lệ Discoverer #7 (SK-065 Quyết định 3), pm đã nới sang Scientist mạch Trái Đất và bầu trời (SK-101 lượt 2 mục d).

### read
id: 035aa5ec-ac50-4da8-9e2c-ec0446c3e2f0
type: read_passage
version: 1
stop.after: 3
stop.question.en: The Sun pulls on the sea too. What if the Sun and Moon line up?
stop.question.vi: Mặt Trời cũng kéo nước biển. Nếu Mặt Trời và Mặt Trăng thẳng hàng thì sao?

#### paragraph read_p1
text.en: At the beach, the sea moves up the sand, then back down. These changes are the **tides**. You may already know that the Moon pulls on the sea. But most beaches get two high tides every day, not just one. Why two?
text.vi: Ở bãi biển, nước dâng lên bãi cát rồi rút xuống. Những lần lên xuống ấy là thuỷ triều. Có thể em đã biết Mặt Trăng kéo nước biển. Nhưng phần lớn bờ biển có hai lần triều lên mỗi ngày, chứ không chỉ một. Vì sao lại là hai?
image.brief: [ảnh] Bãi triều rộng lúc nước ròng: bãi cát ướt phẳng trải dài, vài vũng nước nhỏ phản chiếu trời, mép nước ở rất xa; trời sáng; chụp từ xa, ngang tầm mắt. Không người, không thuyền làm chủ thể, không biển báo, không nhà làm chủ thể, không chữ. Không cần là Việt Nam (ô nói ý chung, G5). Ưu tiên ảnh Commons CC0 hoặc CC BY. Từ khoá tìm ảnh (EN): low tide wide wet sand beach
image.alt.en: Wide wet sand with the sea far away
image.alt.vi: Bãi cát ướt rộng, biển ở xa
> Câu "You may already know…" nhắc Discoverer *Đại dương* bài 3 mà không giả định bé đã học (G5). Từ vựng `tide` dùng lại ảnh này.

#### paragraph read_p2
text.en: The Moon pulls on all of Earth. Its **gravity** pulls hardest on the near side. It pulls least on the far side. Pull a water balloon: it stretches long. The ocean stretches too, into two heaps called **bulges**.
text.vi: Mặt Trăng kéo cả Trái Đất. Trọng lực của nó kéo mạnh nhất ở phía gần. Ở phía xa, lực kéo yếu nhất. Kéo một quả bóng nước, nó dãn dài ra. Nước biển cũng dãn ra, thành hai chỗ nước dâng cao, gọi là khối nước phồng.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), sơ đồ không đúng tỉ lệ, nhìn từ trên cao xuống cực Bắc. Nền vũ trụ chàm sẫm, vài chấm sao. Trái Đất (bộ mảnh chung của Discoverer #7: biển xanh, vài mảng đất xanh lá tròn méo không giống châu lục thật nào, vài dải mây trắng) ở giữa hơi lệch trái, bọc quanh bởi một lớp giấy xanh biển trong mờ hình bầu dục, phồng ra hai phía: một phía hướng về Mặt Trăng, một phía đối diện, hai chỗ phồng bằng nhau và vẽ phóng đại cho dễ thấy. Mặt Trăng nhỏ màu xám bạc ở mép phải, cùng hàng với hai chỗ phồng. Không mũi tên, không chữ, không số, không đường lực.
image.alt.en: Earth's ocean bulging on two sides, with the Moon
image.alt.vi: Nước biển quanh Trái Đất phồng ra hai phía, cạnh Mặt Trăng
> [CẦN KIỂM] Cách giải thích cho trẻ: lực hấp dẫn của Mặt Trăng giảm theo khoảng cách; phía gần bị kéo mạnh hơn tâm Trái Đất, phía xa bị kéo yếu hơn tâm, nên nước dãn ra thành hai chỗ phồng đối nhau (mô hình thuỷ triều cân bằng). Nguồn (chưa mở): NOAA Ocean Service, "Tides and Water Levels: What Causes Tides?", https://oceanservice.noaa.gov/education/tutorial_tides/tides02_cause.html ; NASA Science, "Tides", https://science.nasa.gov/moon/tides/ . So sánh mới (SK-133): quả bóng nước bị kéo thì dãn dài; người duyệt xem so sánh này có chấp nhận được không (bóng nước bị kéo ở một đầu, còn nước biển bị kéo vì lực giảm theo khoảng cách; chỗ giống: bị dãn ra hai đầu). Câu cũ "bị bỏ lại" đã bỏ.
> Soát K1 (SK-133): đoạn hai mở bằng "The Moon pulls on all of Earth." (điều bé đã biết từ đoạn một); `gravity` đứng ở câu hai, không ở câu đầu.
> Từ `bulge` và thẻ `q1_bulge` dùng lại ảnh này (ba chỗ).

#### paragraph read_p3
text.en: Earth spins once a day. The two bulges stay lined up with the Moon. A beach spins into one bulge, out, then into the other. So it gets two high and two low tides a day. It is like spinning between two lamps: you face a lamp twice.
text.vi: Trái Đất tự quay mỗi ngày một vòng. Hai khối nước phồng vẫn thẳng hàng với Mặt Trăng. Bờ biển quay vào một khối, ra khỏi nó, rồi vào khối kia. Vì thế mỗi ngày có hai triều lên, hai triều xuống. Như em quay giữa hai ngọn đèn: một vòng, thấy đèn hai lần.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng góc nhìn, cùng Trái Đất, cùng lớp nước bầu dục và Mặt Trăng như `read_p2` (cặp sơ đồ, luật khung 8). Thêm dấu "chỗ em đứng" (một mẩu giấy đỏ son nhỏ hình lá cờ cắm ở mép Trái Đất) ở bốn chỗ quanh mép: một dấu đậm ở chỗ phồng gần Mặt Trăng, ba dấu mờ dần ở chỗ giữa hai khối, chỗ phồng phía xa, và chỗ giữa còn lại. Không mũi tên, không chữ, không số, không đồng hồ.
image.alt.en: One beach marked at four places as Earth spins
image.alt.vi: Một bờ biển được đánh dấu ở bốn chỗ khi Trái Đất quay
fact.en: A few coasts get just one high tide a day. Northern Vietnam and parts of the Gulf of Mexico are like this.
fact.vi: Có vài vùng bờ biển mỗi ngày chỉ có một lần triều lên. Miền bắc Việt Nam và một phần vịnh Mê-hi-cô là như vậy.
> "Most beaches" vì có nơi chỉ một lần triều lên (do hình dạng biển và đáy biển); `fact` nói điều này để bé không hiểu "mọi nơi đều hai lần". Ví dụ Việt Nam đứng cạnh vịnh Mê-hi-cô (G5).
> [CẦN KIỂM] (1) Phần lớn bờ biển có bán nhật triều (hai lần lên, hai lần xuống trong khoảng hai mươi bốn giờ năm mươi phút). (2) Hòn Dấu, Hải Phòng có chế độ nhật triều đều (một lần lên, một lần xuống mỗi ngày). (3) Một phần bờ vịnh Mê-hi-cô (ví dụ Pensacola, Florida) có nhật triều. Nguồn (chưa mở): NOAA Ocean Service, "Tides and Water Levels: Types and Causes of Tidal Cycles", https://oceanservice.noaa.gov/education/tutorial_tides/tides07_cycles.html ; nguồn Việt Nam cho Hòn Dấu: Tổng cục Khí tượng Thuỷ văn, bảng thuỷ triều (người duyệt chọn trang). `fact` không trùng `fact` thẻ thưởng.
> [CẦN KIỂM] So sánh mới (SK-133): quay giữa hai ngọn đèn đặt đối nhau, một vòng thì nhìn thấy đèn hai lần (mô tả bờ biển quay qua hai chỗ nước phồng). Chỗ khác thật: bờ biển không "nhìn" đèn mà nằm trong chỗ phồng; bé không suy ra điều sai.

#### think read_think_bigger
label.en: Bigger tides
label.vi: Triều lớn hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-102), hai khung xếp trên dưới cùng một bãi biển nhìn ngang, mốc chung là một tảng đá có cây nhỏ trên đỉnh và hàng dừa trên bờ: khung trên nước dâng rất cao, gần chạm chân hàng dừa; khung dưới nước rút rất xa, lộ bãi cát ướt rất rộng. Không Mặt Trăng, không Mặt Trời, không người, không mũi tên, không chữ, không số. Ba hình Dừng lại nghĩ cùng bãi, cùng mốc, cùng khung, chỉ khác mực nước.
image.alt.en: A beach with very high and very low water
image.alt.vi: Bãi biển lúc nước lên rất cao và rút rất xa

#### think read_think_smaller
label.en: Smaller tides
label.vi: Triều nhỏ hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng bãi, cùng mốc, cùng hai khung như `read_think_bigger`; khung trên nước chỉ dâng lên một chút, khung dưới nước chỉ rút xuống một chút, hai mực nước gần nhau. Không Mặt Trăng, không Mặt Trời, không người, không mũi tên, không chữ, không số.
image.alt.en: A beach where the water rises and falls a little
image.alt.vi: Bãi biển nước chỉ lên xuống một chút

#### think read_think_none
label.en: No tides at all
label.vi: Không còn thuỷ triều
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng bãi, cùng mốc, cùng hai khung như `read_think_bigger`; mực nước hai khung y hệt nhau. Không Mặt Trăng, không Mặt Trời, không người, không mũi tên, không chữ, không số.
image.alt.en: A beach where the water stays at one level
image.alt.vi: Bãi biển nước đứng yên ở một mức
> Ba hình tả kết quả, không vẽ Mặt Trời hay Mặt Trăng để hình không gợi ý. Không chấm; đoạn bốn trả lời.

#### paragraph read_p4
text.en: The Sun makes tides too, about half as big as the Moon's. At new Moon and full Moon, the Sun and Moon line up. Their pulls add up, like two friends pulling a cart. Then we get big **spring tides**{spring_tide}. At half Moon, they pull different ways: small tides.
text.vi: Mặt Trời cũng tạo ra thuỷ triều, cỡ một nửa của Mặt Trăng. Lúc trăng non và trăng tròn, Mặt Trời và Mặt Trăng thẳng hàng. Lực kéo cộng lại, như hai bạn cùng kéo một xe. Ta có triều cường lớn. Lúc trăng bán nguyệt, chúng kéo mỗi bên một hướng: triều nhỏ.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), hai khung cạnh nhau (khung đoạn đọc ba trên hai, nằm ngang), cùng nền chàm, cùng cỡ vật. Khung trái: góc đĩa Mặt Trời vàng hoè ở mép trái, Trái Đất (bộ mảnh chung) ở giữa với lớp nước trong mờ bầu dục kéo dài rõ, Mặt Trăng tròn sáng ở bên phải, ba vật trên một đường thẳng. Khung phải: cùng Mặt Trời ở mép trái, cùng Trái Đất ở giữa với lớp nước bầu dục ngắn hơn hẳn, gần tròn, Mặt Trăng ở phía trên Trái Đất (góc vuông với hướng Mặt Trời), nửa sáng quay về Mặt Trời. Không mũi tên, không chữ, không số, không đường nối.
image.alt.en: Sun, Earth and Moon lined up, then at right angles
image.alt.vi: Mặt Trời, Trái Đất, Mặt Trăng thẳng hàng, rồi vuông góc
> "Sun makes tides about half as big as the Moon's": không viết "the Sun pulls less than the Moon" (sai: lực hút của Mặt Trời lên Trái Đất lớn hơn nhiều; chỉ phần chênh lệch lực giữa hai phía Trái Đất, tức lực thuỷ triều, là nhỏ hơn).
> [CẦN KIỂM] Lực thuỷ triều của Mặt Trời bằng khoảng bốn mươi sáu phần trăm của Mặt Trăng; triều cường quanh ngày trăng non và trăng tròn, triều kém quanh trăng bán nguyệt (thượng huyền, hạ huyền). Nguồn (chưa mở): NOAA Ocean Service, "Tides and Water Levels: Changing Angles and Tides" và "Spring and Neap Tides", https://oceanservice.noaa.gov/education/tutorial_tides/tides06_variations.html ; NOAA, "What is a spring tide?", https://oceanservice.noaa.gov/facts/springtide.html .
> [CẦN KIỂM] So sánh mới (SK-133): hai bạn cùng kéo một chiếc xe thì kéo mạnh hơn một bạn (hai lực cùng hướng cộng lại). Chỗ khác thật: lực của Mặt Trời và Mặt Trăng là lực thuỷ triều, không phải lực kéo xe; bé không suy ra điều sai ở điểm "cộng lại". "Small tides" ở đây là triều kém (neap), không dạy tên; "chúng kéo mỗi bên một hướng" là cách nói đơn giản của lực lệch hướng (mô hình trăng bán nguyệt, vuông góc).
> Soát K15 (đếm tay): ba câu sự kiện (Mặt Trời cũng tạo triều; thẳng hàng thì lực cộng lại thành triều cường, đếm hai câu liền là một sự kiện; trăng bán nguyệt thì triều nhỏ) và hai câu đỡ (hai bạn kéo xe; "Then we get big spring tides" là câu đặt tên). K1: câu đầu nối về câu hỏi Dừng lại nghĩ ("The Sun pulls on the sea too").

#### paragraph read_p5
text.en: Does the sea rise at the same time each day? No, high tide comes about fifty minutes later. The Moon moves along its path, so Earth must turn more. Two bulges and a spinning Earth keep the sea moving.
text.vi: Biển có dâng cùng giờ mỗi ngày không? Không, triều lên muộn hơn chừng năm mươi phút. Mặt Trăng đi dần trên đường của nó, nên Trái Đất phải quay thêm. Hai khối nước phồng và Trái Đất quay giữ biển lên xuống.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nhìn từ trên cao xuống cực Bắc, nền chàm sẫm: Trái Đất (bộ mảnh chung) ở giữa, không vẽ lớp nước phồng; một dải quỹ đạo kem mảnh quanh Trái Đất; Mặt Trăng ở hai chỗ gần nhau trên dải (chỗ trước mờ, chỗ sau đậm, lệch nhau khoảng một phần mười hai vòng); dấu "chỗ em đứng" đỏ son ở hai chỗ trên mép Trái Đất (chỗ trước mờ, chỗ sau đậm), mỗi dấu hướng về một vị trí Mặt Trăng. Không mũi tên, không chữ, không số, không đồng hồ.
image.alt.en: The Moon moves a little along its path each day
image.alt.vi: Mỗi ngày, Mặt Trăng đi thêm một đoạn trên đường của nó
> [CẦN KIỂM] Ngày Mặt Trăng dài khoảng hai mươi bốn giờ năm mươi phút, nên ở nơi bán nhật triều, triều lên cách nhau khoảng mười hai giờ hai mươi lăm phút và mỗi ngày đến muộn hơn khoảng năm mươi phút. Nguồn (chưa mở): NOAA Ocean Service, "Tides and Water Levels: The Lunar Day", https://oceanservice.noaa.gov/education/tutorial_tides/tides05_lunarday.html . Hình câu q3 (ẩn) dùng lại ảnh này.

### new_words
id: 2df40284-a38e-4f14-8022-8293725d4777
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: tide, bulge, spring_tide

## Chơi

> Ráp các mức nước `arrange_board` / `stack` (khớp `thinking_tool: layer`): bốn vạch nước trên một cột gỗ giữa biển, trên cao xuống thấp. Bé phải dùng đoạn bốn: triều cường lên cao hơn và rút thấp hơn triều kém, nên thứ tự là triều lên lúc trăng tròn, triều lên lúc trăng bán nguyệt, triều xuống lúc trăng bán nguyệt, triều xuống lúc trăng tròn.
> Vì sao `stack` mà không `axis`: các mức là vạch thật nằm chồng trên một cột, đọc từ trên xuống; bài 4 đã `row`, bài 6 dùng `axis` (hai bài liền nhau không cùng dạng, R2). Ghi ở `_topic.md`.
> Bốn ô, không ô mốc, bé đặt bốn thẻ (`arrange_card_count` Scientist bốn tới sáu). Không nhãn ô (nhãn sẽ lộ đáp án). Hình thẻ không lộ đáp án: hai thẻ triều lên vẽ cùng mực nước, hai thẻ triều xuống cùng mực nước; chỉ khác hình Mặt Trăng. Cả bảng là giấy cắt style E.
> Không trùng câu Quiz (Quiz không có câu `order_sequence`, không hỏi thứ tự mực nước).

### arrange
id: ba37a838-b13d-4f1a-883b-6cf1e1b1ac91
type: arrange_board
version: 1
layout: stack
prompt.en: Put the water marks in order, from highest to lowest.
prompt.vi: Em xếp các mức nước theo thứ tự, từ cao nhất tới thấp nhất nhé.
background_image.brief: [hình vẽ] Giấy cắt style E (SK-102), khung năm trên sáu: một cột gỗ của cầu cảng nhỏ cắm thẳng đứng giữa biển lặng, nhìn ngang; cột cao gần hết chiều cao khung, chân cột chìm trong nước, mặt biển ở khoảng giữa khung; trời xanh nhạt. Trên cột không vạch, không số, không chữ. Không Mặt Trăng, không người, không thuyền, không mũi tên.
background_image.alt.en: A tall wooden post standing in the sea
background_image.alt.vi: Cột gỗ cao đứng giữa biển
messages.start.en: Full Moon or half Moon: which one brings bigger tides?
messages.start.vi: Trăng tròn hay trăng bán nguyệt: lúc nào triều lớn hơn?
messages.done.en: Yes! Big tides go higher and lower than small tides.
messages.done.vi: Đúng rồi! Triều lớn lên cao hơn và rút thấp hơn triều nhỏ.

#### slot arrange_s1
answer: arrange_high_full

#### slot arrange_s2
answer: arrange_high_half

#### slot arrange_s3
answer: arrange_low_half

#### slot arrange_s4
answer: arrange_low_full

#### card arrange_low_half
label.en: Low tide at half Moon
label.vi: Triều xuống lúc trăng bán nguyệt
image.brief: [hình vẽ] Giấy cắt style E (SK-102), thẻ vuông: trời đêm chàm, trăng bán nguyệt (nửa phải sáng) ở góc trên; bên dưới một tảng đá đứng trên bãi, nước rút, lộ chân đá và một dải cát ướt. Bốn thẻ cùng tảng đá, cùng bố cục; hai thẻ triều xuống cùng mực nước. Không chữ, không số, không mũi tên, không người.
image.alt.en: A half Moon over a rock at low water
image.alt.vi: Trăng bán nguyệt trên tảng đá lúc nước rút
feedback.en: At half Moon, tides are gentle. The water does not fall very far.
feedback.vi: Lúc trăng bán nguyệt, triều nhẹ. Nước không rút xuống nhiều.

#### card arrange_high_full
label.en: High tide at full Moon
label.vi: Triều lên lúc trăng tròn
image.brief: [hình vẽ] Giấy cắt style E (SK-102), thẻ vuông, cùng tảng đá, cùng bố cục: trăng tròn sáng ở góc trên; nước dâng ngập gần tới đỉnh tảng đá. Hai thẻ triều lên vẽ cùng mực nước. Không chữ, không số, không mũi tên, không người.
image.alt.en: A full Moon over a rock at high water
image.alt.vi: Trăng tròn trên tảng đá lúc nước dâng
feedback.en: At full Moon, the Sun and Moon pull in a line.
feedback.vi: Lúc trăng tròn, Mặt Trời và Mặt Trăng kéo thẳng một hàng.

#### card arrange_low_full
label.en: Low tide at full Moon
label.vi: Triều xuống lúc trăng tròn
image.brief: [hình vẽ] Giấy cắt style E (SK-102), thẻ vuông, cùng tảng đá, cùng bố cục: trăng tròn sáng ở góc trên; nước rút, cùng mực nước với `arrange_low_half`. Không chữ, không số, không mũi tên, không người.
image.alt.en: A full Moon over a rock at low water
image.alt.vi: Trăng tròn trên tảng đá lúc nước rút
feedback.en: Spring tides pull the water extra far out, too.
feedback.vi: Triều cường cũng kéo nước rút ra xa hơn thường lệ.

#### card arrange_high_half
label.en: High tide at half Moon
label.vi: Triều lên lúc trăng bán nguyệt
image.brief: [hình vẽ] Giấy cắt style E (SK-102), thẻ vuông, cùng tảng đá, cùng bố cục: trăng bán nguyệt ở góc trên; nước dâng, cùng mực nước với `arrange_high_full`. Không chữ, không số, không mũi tên, không người.
image.alt.en: A half Moon over a rock at high water
image.alt.vi: Trăng bán nguyệt trên tảng đá lúc nước dâng
feedback.en: At half Moon, the pulls work in different directions.
feedback.vi: Lúc trăng bán nguyệt, các lực kéo theo hai hướng khác nhau.
> Thẻ trong file không theo thứ tự đúng. `feedback` nói về chính thẻ (lực kéo lúc đó), không nói ô số mấy. Scientist in câu này, bé bấm loa mới nghe.
> [CẦN KIỂM] Triều cường có đỉnh cao hơn và chân thấp hơn triều kém (biên độ lớn hơn, quanh cùng mực nước trung bình), nên thứ tự bốn mức là đúng ở nơi bán nhật triều thông thường. Nguồn như đoạn bốn.

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `fill_blank_bank` (q1), `multi_choice` (q2, ba đáp án đúng trong năm), `single_choice` bốn lựa chọn (q3, q5), `true_false` (q4, q6 lời Na). Dãy format khác bài 4 (bài 4: điền từ, chọn một, chọn nhiều, chọn một, chọn một, đúng sai).
> Hai câu misconception: q5 `sun_no_tides`, q6 `one_high_tide_a_day` (thêm vào `_topic.md`).
> Kiểu hình: mọi câu là giấy cắt, trừ q4 (một ảnh chụp, câu đúng sai). Hình tư duy: layer (lộ trình ở `_topic.md`).

### q1
id: 175dc072-259a-460b-b4aa-9e5ab4094958
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: [hình vẽ] Giấy cắt style E (SK-102), bờ đá nhìn ngang, nước biển dâng cao ngập gần hết chân đá, trời xanh sáng; không Mặt Trăng, không Mặt Trời, không người, không chữ, không mũi tên.
image.alt.en: High sea water around a rocky shore
image.alt.vi: Nước biển dâng cao quanh bờ đá
sentence.en: The Moon pulls ocean water into a {1} on each side of Earth.
sentence.vi: Mặt Trăng kéo nước biển thành một {1} ở mỗi phía Trái Đất.
answers: q1_bulge
hint.en: Think of a water balloon pulled long. What shape does it take?
hint.vi: Em nghĩ tới quả bóng nước bị kéo dài. Nó có hình gì nhỉ?
explanation_correct.en: Yes. The pull stretches the ocean, so it heaps up as a bulge on each side.
explanation_correct.vi: Đúng rồi. Lực kéo làm nước biển dãn ra, nên nước dâng thành một khối phồng ở mỗi phía.
explanation_wrong.en: The word is bulge, a heap of water. The pull stretches the ocean, so it heaps up on two sides.
explanation_wrong.vi: Từ cần điền là khối nước phồng, một đống nước dâng cao. Lực kéo làm nước biển dãn ra, nên nước dâng lên ở hai phía.
> Câu Từ mới (SK-047): ô trống là từ core `bulge`; câu không chứa gốc từ. Bốn thẻ là danh từ số ít: `bulge`, `wave`, `orbit` (từ của bài 3, bài 5 đoạn năm), `axis` (bài 4). Mọi thẻ giấy cắt, cùng kiểu với hình câu hỏi.

#### bank q1_bulge
label.en: bulge
label.vi: khối nước phồng
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Earth's ocean bulging on two sides, with the Moon
image.alt.vi: Nước biển quanh Trái Đất phồng ra hai phía, cạnh Mặt Trăng

#### bank q1_wave
label.en: wave
label.vi: sóng
feedback.en: A wave is pushed up by the wind, not pulled by the Moon.
feedback.vi: Sóng do gió đẩy lên, không phải do Mặt Trăng kéo.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), một con sóng biển đang cuộn, ngọn sóng giấy trắng, thân sóng xanh biển, nền trời xanh nhạt; không bờ, không người, không chữ, không mũi tên.
image.alt.en: A curling ocean wave
image.alt.vi: Một con sóng đang cuộn

#### bank q1_orbit
label.en: orbit
label.vi: quỹ đạo
feedback.en: An orbit is the Moon's path around Earth, not a heap of water.
feedback.vi: Quỹ đạo là đường Mặt Trăng đi quanh Trái Đất, không phải khối nước.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm, Trái Đất (bộ mảnh chung) ở giữa, một dải quỹ đạo kem mảnh gần tròn quanh đó, một Mặt Trăng nhỏ trên dải; không lớp nước phồng, không chữ, không mũi tên.
image.alt.en: The Moon on its path around Earth
image.alt.vi: Mặt Trăng trên đường đi quanh Trái Đất

#### bank q1_axis
label.en: axis
label.vi: trục
feedback.en: An axis is an imaginary line that Earth spins around.
feedback.vi: Trục là đường tưởng tượng mà Trái Đất tự quay quanh nó.
image.brief: Dùng lại hình `q1_axis` ở bài `he-mat-troi-va-trong-luc/vi-sao-co-mua`.
image.alt.en: Earth with a thin rod through its poles
image.alt.vi: Trái Đất có một que mảnh xuyên qua hai cực

### q2
id: fe594941-f334-4bba-a2b9-2ababf36145c
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these help explain two high tides a day?
prompt.vi: Những điều nào giúp giải thích vì sao mỗi ngày có hai lần triều lên?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: Dùng lại hình `q6`.
image.alt.en: Earth and the Moon seen from above
image.alt.vi: Trái Đất và Mặt Trăng nhìn từ trên cao
hint.en: Think of spinning between two lamps. How often do you face a lamp?
hint.vi: Em nghĩ tới việc quay giữa hai ngọn đèn. Em thấy đèn mấy lần trong một vòng?
explanation_correct.en: Earth spins past two bulges each day, so a beach gets two high tides.
explanation_correct.vi: Mỗi ngày Trái Đất quay qua hai khối nước phồng, nên bờ biển có hai lần triều lên.
explanation_wrong.en: The Moon's pull makes two bulges, and Earth spins past both. So there are two high tides.
explanation_wrong.vi: Lực kéo của Mặt Trăng tạo hai khối nước phồng, và Trái Đất quay qua cả hai. Vì thế có hai lần triều lên.
> DOK 2: chọn những ý nối thành lời giải thích, loại hai ý nghe hợp lý. **Ba đáp án đúng** trong năm (bài 4 câu q3 hai đáp án đúng; chủ đề cần trải số đáp án đúng, `multi_choice_correct_spread`). Hình câu hỏi ẩn khi mọi lựa chọn có hình; `alt` không gọi tên đáp án.
> Ba đáp án đúng có bố cục khác hẳn nhau (luật khung 7): `q2_near_pull` là cảnh mặt biển nhìn ngang, `q2_two_bulges` là Trái Đất to chiếm gần hết khung trên nền xanh biển nhạt, `q2_spin` là Trái Đất nhỏ trên nền chàm với dấu "chỗ em đứng".

#### option q2_near_pull
correct: true
label.en: The Moon pulls the near side hardest
label.vi: Mặt Trăng kéo phía gần mạnh nhất
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cảnh nhìn ngang mặt biển ban đêm: Mặt Trăng to, sáng ở gần mép trên, ngay dưới nó mặt biển nhô lên thành một gò nước thoải; trời chàm, vài chấm sao. Không bờ, không người, không chữ, không mũi tên.
image.alt.en: The sea heaped up under a big Moon
image.alt.vi: Mặt biển nhô lên ngay dưới Mặt Trăng to

#### option q2_two_bulges
correct: true
label.en: Ocean water bulges on two sides of Earth
label.vi: Nước biển phồng ra ở hai phía Trái Đất
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền xanh biển nhạt (khác nền chàm của các hình khác trong câu): Trái Đất (bộ mảnh chung) to, chiếm gần hết chiều cao khung, bọc lớp nước trong mờ phồng rõ ở bên trái và bên phải; không Mặt Trăng, không chữ, không mũi tên.
image.alt.en: Earth with water bulging out on both sides
image.alt.vi: Trái Đất có nước phồng ra ở cả hai bên

#### option q2_spin
correct: true
label.en: Earth spins once a day
label.vi: Trái Đất tự quay mỗi ngày một vòng
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm, Trái Đất (bộ mảnh chung) nhỏ ở giữa khung, dấu "chỗ em đứng" đỏ son ở hai chỗ trên mép (một mờ, một đậm, lệch nhau một phần tư vòng); không lớp nước phồng, không Mặt Trăng, không chữ, không mũi tên.
image.alt.en: A small Earth with one beach marked twice
image.alt.vi: Trái Đất nhỏ có một bờ biển được đánh dấu hai lần

#### option q2_wind
correct: false
feedback.en: Wind can blow at any time. It does not make the tides.
feedback.vi: Gió có thể thổi bất cứ lúc nào. Gió không làm ra thuỷ triều.
label.en: The wind blows twice a day
label.vi: Mỗi ngày gió thổi hai lần
image.brief: [hình vẽ] Giấy cắt style E (SK-102), bờ biển ban ngày, hai cây dừa nghiêng ngả trong gió, vài dải giấy trắng mảnh lượn ngang trời gợi gió; không người, không chữ, không mũi tên.
image.alt.en: Palm trees bending in the wind by the sea
image.alt.vi: Hàng dừa nghiêng ngả trong gió bên bờ biển

#### option q2_moon_twice
correct: false
feedback.en: The Moon moves only a little along its path each day.
feedback.vi: Mỗi ngày Mặt Trăng chỉ đi thêm một chút trên đường của nó.
label.en: The Moon circles Earth twice a day
label.vi: Mỗi ngày Mặt Trăng đi quanh Trái Đất hai vòng
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm, Trái Đất (bộ mảnh chung) ở giữa, dải quỹ đạo kem mảnh quanh đó, hai Mặt Trăng trên dải ở hai phía đối nhau (một mờ, một đậm); không lớp nước phồng, không chữ, không mũi tên. Khác hình `q1_orbit` (hình đó một Mặt Trăng).
image.alt.en: The Moon at two places on its path
image.alt.vi: Mặt Trăng ở hai chỗ trên đường đi của nó
> [CẦN KIỂM] Mặt Trăng đi quanh Trái Đất một vòng trong khoảng hai mươi bảy ngày (so với các vì sao), khoảng hai mươi chín ngày rưỡi từ trăng non tới trăng non. Nguồn (chưa mở): NASA, "Moon Fact Sheet", https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html .

### q3
id: daf28ed5-e94c-48ae-b747-21f7aaf1a796
format: single_choice
version: 2
dok: 2
prompt.en: It is high tide at a beach now. About when is the next high tide?
prompt.vi: Bờ biển đang triều lên. Khoảng bao lâu nữa thì triều lên lần sau?
image.brief: Dùng lại hình `read_p5`.
image.alt.en: The Moon moves a little along its path each day
image.alt.vi: Mỗi ngày, Mặt Trăng đi thêm một đoạn trên đường của nó
hint.en: Think of two lamps. How far do you turn to see the next?
hint.vi: Em nghĩ tới hai ngọn đèn. Em phải quay bao xa để thấy đèn kia?
explanation_correct.en: Yes. A beach meets one bulge, then the other, in one spin. So the next high tide is about half a day later.
explanation_correct.vi: Đúng rồi. Trong một vòng quay, bờ biển gặp khối nước này rồi khối kia. Nên triều lên lần sau cách chừng nửa ngày.
explanation_wrong.en: A beach gets two high tides a day, one at each bulge. So the next one is about half a day later.
explanation_wrong.vi: Mỗi ngày bờ biển có hai lần triều lên, mỗi khối nước một lần. Nên lần sau cách chừng nửa ngày.
> DOK 2: áp đoạn ba vào câu hỏi thời gian (SK-133, K10: bỏ số "mười hai tiếng rưỡi", đoạn đọc không nói số đó; bé suy từ "hai lần mỗi ngày" ra "nửa ngày"). Lựa chọn đúng đổi nhãn nên tăng `version` 1 → 2. Bốn hình cùng sơ đồ nhìn từ trên cao: Trái Đất, lớp nước bầu dục, Mặt Trăng ở mép phải; chỉ khác chỗ dấu "chỗ em đứng" (luật khung 8). Hình là vị trí, nhãn là thời gian: bé phải nối hai thứ.
> [CẦN KIỂM] Hai lần triều lên cách nhau khoảng mười hai giờ hai mươi lăm phút, "nửa ngày" là làm tròn. Nguồn như đoạn năm.

#### option q3_half_day
correct: true
label.en: In about half a day
label.vi: Chừng nửa ngày nữa
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm, nhìn từ trên cao: Trái Đất (bộ mảnh chung) với lớp nước bầu dục, Mặt Trăng nhỏ ở mép phải; dấu "chỗ em đứng" đỏ son ở chỗ phồng phía xa Mặt Trăng (bên trái Trái Đất). Không chữ, không số, không mũi tên, không đồng hồ.
image.alt.en: A beach in the bulge away from the Moon
image.alt.vi: Bờ biển ở khối nước phồng phía xa Mặt Trăng

#### option q3_six_hours
correct: false
feedback.en: After about six hours, the beach is between the bulges. That is low tide.
feedback.vi: Chừng sáu tiếng sau, bờ biển ở giữa hai khối nước phồng. Đó là lúc triều xuống.
label.en: In about six hours
label.vi: Chừng sáu tiếng nữa
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng sơ đồ; dấu "chỗ em đứng" ở mép trên Trái Đất, chỗ giữa hai khối nước phồng. Không chữ, không số, không mũi tên, không đồng hồ.
image.alt.en: A beach between the two bulges
image.alt.vi: Bờ biển ở giữa hai khối nước phồng

#### option q3_one_day
correct: false
feedback.en: In one day, the beach passes both bulges, so it gets two high tides.
feedback.vi: Trong một ngày, bờ biển đi qua cả hai khối nước, nên có hai lần triều lên.
label.en: In about one day
label.vi: Chừng một ngày nữa
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng sơ đồ; dấu "chỗ em đứng" ở chỗ phồng gần Mặt Trăng (bên phải Trái Đất), Mặt Trăng lệch lên một chút trên dải quỹ đạo mờ. Không chữ, không số, không mũi tên, không đồng hồ.
image.alt.en: A beach back in the bulge facing the Moon
image.alt.vi: Bờ biển quay lại khối nước phồng hướng về Mặt Trăng

#### option q3_one_month
correct: false
feedback.en: A month is far too long. High tides come twice every day.
feedback.vi: Một tháng lâu quá. Mỗi ngày triều lên hai lần cơ mà.
label.en: In about one month
label.vi: Chừng một tháng nữa
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng sơ đồ nhưng Mặt Trăng hiện ở tám chỗ mờ dần quanh dải quỹ đạo kem; dấu "chỗ em đứng" ở chỗ phồng gần Mặt Trăng đậm nhất. Không chữ, không số, không mũi tên, không đồng hồ.
image.alt.en: The Moon at many places around Earth
image.alt.vi: Mặt Trăng ở nhiều chỗ quanh Trái Đất

### q4
id: 53f503a2-9fe1-4f87-aa43-b706a1b54c77
format: true_false
version: 2
dok: 2
prompt.en: Big spring tides come at full Moon, but not at new Moon.
prompt.vi: Triều cường lớn đến lúc trăng tròn, nhưng không đến lúc trăng non.
image.brief: Dùng lại hình `tray_full_sea` ở bài `he-mat-troi/mat-trang-trang-tron-trang-khuyet`. Từ khoá tìm ảnh (EN): full moon over sea night
image.alt.en: A full Moon above the night sea
image.alt.vi: Trăng tròn trên mặt biển đêm
answer: false
hint.en: Think of two friends pulling one cart together.
hint.vi: Em nghĩ tới hai bạn cùng kéo một xe.
explanation_correct.en: The Sun and Moon line up at new Moon too, so tides are big.
explanation_correct.vi: Lúc trăng non, Mặt Trời và Mặt Trăng cũng thẳng hàng, nên triều lớn.
explanation_wrong.en: This is false. The Sun and Moon line up at new Moon too, so tides add up.
explanation_wrong.vi: Câu này sai. Lúc trăng non, Mặt Trời và Mặt Trăng cũng thẳng hàng, nên triều cộng lại.
feedback_true.en: New Moon also lines up the Sun and Moon, so tides are big.
feedback_true.vi: Trăng non cũng làm Mặt Trời và Mặt Trăng thẳng hàng, nên triều lớn.
> DOK 2 (SK-133, K10): đoạn bốn nói "At new Moon and full Moon … line up … big spring tides" nhưng không nói "hai lần mỗi tháng", nên câu cũ "chỉ một lần mỗi tháng" bỏ; câu mới hỏi điều đoạn bốn đã nói (cả trăng non lẫn trăng tròn). Đáp án giữ là Sai nhưng câu hỏi khác, tăng `version` 1 → 2. Hình câu là ảnh chụp trăng tròn (vật được nói tới), không là sơ đồ trả lời thay. `explanation_correct` đứng một mình được. Ảnh mượn xét lại như ảnh mới.

### q5
id: 3bc448f5-852b-4cea-803b-3615cf746e88
format: single_choice
version: 2
dok: 3
misconception: sun_no_tides
prompt.en: Tides are biggest near new Moon and full Moon. What is the best reason?
prompt.vi: Thuỷ triều lớn nhất vào quanh ngày trăng non và trăng tròn. Lý do nào đúng nhất?
image.brief: Dùng lại hình `read_think_bigger`.
image.alt.en: A beach with very high and very low water
image.alt.vi: Bãi biển lúc nước lên rất cao và rút rất xa
hint.en: Look for a reason that works at new Moon as well as full Moon.
hint.vi: Em tìm lý do đúng cả lúc trăng non lẫn lúc trăng tròn.
explanation_correct.en: Yes. The Sun and Moon pull together then, like two friends with a cart. So their tides add up.
explanation_correct.vi: Đúng rồi. Lúc trăng non và trăng tròn, Mặt Trời và Mặt Trăng cùng kéo, như hai bạn kéo một xe. Nên triều của chúng cộng lại.
explanation_wrong.en: The answer is the line-up. The Sun and Moon pull together then, so their tides add up.
explanation_wrong.vi: Đáp án là thẳng hàng. Khi đó Mặt Trời và Mặt Trăng cùng kéo, nên triều của chúng cộng lại.
> DOK 3: "chọn lý do đúng nhất"; bé phải kiểm từng lý do với cả hai lúc (trăng non thì không sáng, nên lý do "trăng sáng" hỏng). Lựa chọn `q5_only_moon` là ý sai `sun_no_tides` (chỉ Mặt Trăng làm ra thuỷ triều). Mỗi `feedback` bác bằng một bằng chứng, không nói đáp án.
> Hình câu hỏi ẩn; `alt` tả kết quả (triều lớn), không tả lý do.

#### option q5_line_up
correct: true
label.en: The Sun and Moon line up, so their pulls add up
label.vi: Mặt Trời và Mặt Trăng thẳng hàng, lực kéo cộng lại
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm: đĩa Mặt Trời vàng hoè ở mép trái, Trái Đất (bộ mảnh chung) ở giữa, Mặt Trăng ở bên phải, ba vật trên một đường thẳng; không lớp nước phồng (khác `read_p4`), không chữ, không mũi tên.
image.alt.en: The Sun, Earth and Moon in a straight line
image.alt.vi: Mặt Trời, Trái Đất và Mặt Trăng trên một đường thẳng

#### option q5_only_moon
correct: false
feedback.en: The Sun makes tides too. Big tides come when the Sun and Moon pull together.
feedback.vi: Mặt Trời cũng tạo ra thuỷ triều. Triều lớn đến khi Mặt Trời và Mặt Trăng cùng kéo.
label.en: Only the Moon makes tides
label.vi: Chỉ Mặt Trăng làm ra thuỷ triều
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm: Trái Đất (bộ mảnh chung) và một Mặt Trăng nhỏ ở hai bên khung, cách nhau vừa phải; không Mặt Trời, không lớp nước phồng, không chữ, không mũi tên. (Vòng 2, 08/12: đổi ý lựa chọn từ "ở gần nhất" sang "chỉ Mặt Trăng" nên hình cũ "Mặt Trăng rất sát Trái Đất" không còn khớp; → designer vẽ lại.)
image.alt.en: Earth and the Moon alone in space
image.alt.vi: Trái Đất và Mặt Trăng đứng riêng trong vũ trụ
> Vòng 2 (08/12): bỏ vế "nó ở gần nhất" (gộp hai ý, K11). Lựa chọn nay là ý sai `sun_no_tides` thẳng, không còn dính điểm cận địa nên bỏ dòng [CẦN KIỂM] cận địa.

#### option q5_bright
correct: false
feedback.en: Big tides come from the line-up, not from a bright Moon.
feedback.vi: Triều lớn do thẳng hàng, không do Mặt Trăng sáng.
label.en: A bright full Moon pulls harder
label.vi: Trăng tròn sáng nên kéo mạnh hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm: một đĩa trăng tròn rất sáng, có quầng sáng giấy kem nhạt quanh viền; không Trái Đất, không chữ, không mũi tên.
image.alt.en: A big, bright full Moon
image.alt.vi: Trăng tròn to và rất sáng

#### option q5_more_water
correct: false
feedback.en: The sea does not get extra water. The same water is pulled up higher.
feedback.vi: Biển không có thêm nước. Cùng chừng ấy nước chỉ bị kéo lên cao hơn.
label.en: The sea gets extra water then
label.vi: Lúc đó biển có thêm nước
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cảnh nhìn ngang: mây mưa xám dày trên biển, màn mưa là các dải giấy xám mảnh rủ xuống mặt biển; không bờ, không người, không chữ, không mũi tên.
image.alt.en: Heavy rain falling on the sea
image.alt.vi: Mưa to rơi xuống biển

### q6
id: 62962c2b-08c4-4fe1-82b9-537474681aac
format: true_false
version: 1
dok: 3
misconception: one_high_tide_a_day
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: The Moon pulls only our side, so there is one high tide a day.
statement.vi: Mặt Trăng chỉ kéo phía bên mình, nên mỗi ngày chỉ có một lần triều lên.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm, nhìn từ trên cao xuống cực Bắc: Trái Đất (bộ mảnh chung) bên trái, Mặt Trăng nhỏ bên phải; không lớp nước phồng (để hình không trả lời thay), không dấu "chỗ em đứng", không chữ, không mũi tên.
image.alt.en: Earth and the Moon seen from above
image.alt.vi: Trái Đất và Mặt Trăng nhìn từ trên cao
hint.en: Compare the Moon's pull on the near side and the far side.
hint.vi: Em so lực kéo của Mặt Trăng ở phía gần và phía xa.
explanation_correct.en: The pull stretches the ocean on both sides, like a pulled water balloon. So there are two bulges.
explanation_correct.vi: Lực kéo làm nước biển dãn ra ở cả hai phía, như quả bóng nước bị kéo. Nên có hai khối nước phồng.
explanation_wrong.en: The Moon pulls the far side least, so the ocean bulges there too. That gives most beaches two high tides.
explanation_wrong.vi: Mặt Trăng kéo phía xa yếu nhất, nên nước biển cũng phồng ở đó. Vì thế phần lớn bờ biển có hai lần triều lên.
feedback_true.en: The far side is pulled least, so the water stretches there too.
feedback_true.vi: Phía xa bị kéo yếu nhất, nên nước ở đó cũng dãn ra.
> DOK 3: bắt lỗi một lời giải thích nửa đúng (Mặt Trăng kéo thật, nhưng thiếu khối phía xa). `explanation_correct` hai câu, tám và bảy từ, đứng một mình được (thẻ ôn).

## Câu hỏi mở

> Câu "Điều gì sẽ xảy ra nếu…" (DOK 3), nối ý chính ba (Mặt Trời cũng tạo triều) với ý chính một (Mặt Trăng tạo hai khối nước). Hai gợi ý trỏ hai nhánh: còn lực nào, lực ấy lớn cỡ nào. Không chấm, không nhập chữ (D6).

### open
id: 3ae04a5a-8cc4-42bd-8628-350d7949d198
type: open_response
version: 1
dok: 3
prompt.en: What would the tides be like if Earth had no Moon?
prompt.vi: Nếu Trái Đất không có Mặt Trăng thì thuỷ triều sẽ ra sao?
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm: góc đĩa Mặt Trời vàng hoè ở mép trái, Trái Đất (bộ mảnh chung) ở bên phải với lớp nước trong mờ hơi bầu dục; không có Mặt Trăng ở đâu cả. Không chữ, không mũi tên, không dấu hỏi.
image.alt.en: Earth and the Sun, with no Moon
image.alt.vi: Trái Đất và Mặt Trời, không có Mặt Trăng
hints.1.en: Think about what else in space makes tides.
hints.1.vi: Em nghĩ xem trong vũ trụ còn vật nào tạo ra thuỷ triều.
hints.2.en: Think about how big the Sun's tides are.
hints.2.vi: Em nghĩ xem triều do Mặt Trời lớn cỡ nào.
sample.en: There would still be tides, made by the Sun. But they would be much smaller. There would be no big spring tides.
sample.vi: Vẫn có thuỷ triều, do Mặt Trời tạo ra. Nhưng triều sẽ nhỏ hơn nhiều. Sẽ không còn triều cường lớn.
> Câu hỏi mười một từ; câu mẫu hai mươi bốn từ (giới hạn bốn mươi). [CẦN KIỂM] Không có Mặt Trăng, chỉ còn triều do Mặt Trời, khoảng bốn mươi sáu phần trăm triều do Mặt Trăng, tức chừng một phần ba biên độ trung bình hiện nay; không còn chu kỳ triều cường, triều kém theo tuần trăng. Nguồn như đoạn bốn.

#### point open_sun_tides
text.en: Still some tides, from the Sun
text.vi: Vẫn có triều, do Mặt Trời

#### point open_smaller
text.en: Much smaller tides
text.vi: Triều nhỏ hơn nhiều

#### point open_no_spring
text.en: No big spring tides
text.vi: Không còn triều cường lớn

## Từ vựng

> Ba từ core (tide, bulge, spring tide; Scientist ba tới năm), một từ thêm (gravity, từ core của bài 2). Bốn từ, trong khoảng bốn tới tám. Cả bốn đều in đậm một lần ở phần Đọc. `spring tide` là cụm hai từ; ở đoạn bốn viết `**spring tides**{spring_tide}`. SK-133: bỏ `neap tide` (id `cfa7ba5c-318c-450e-8ce8-732ee40a860d`) vì K14 sát trần và đoạn bốn quá dày; thẻ từ gỡ, hình `read_think_smaller` còn ở Dừng lại nghĩ.

### tide
id: 31ee5e49-ea64-456a-b58c-c4c774a8c14f
tier: core
term.en: tide
term.vi: thuỷ triều
example.en: The tide comes in twice a day on this beach.
example.vi: Ở bãi biển này, mỗi ngày nước triều lên hai lần.
image.brief: Dùng lại hình `read_p1`. Từ khoá tìm ảnh (EN): low tide wide wet sand beach
image.alt.en: Wide wet sand with the sea far away
image.alt.vi: Bãi cát ướt rộng, biển ở xa

### bulge
id: e55eab8a-1e1f-4fce-b453-8dcd0c8cd107
tier: core
term.en: bulge
term.vi: khối nước phồng
example.en: The Moon pulls the ocean into a bulge.
example.vi: Mặt Trăng kéo nước biển phồng lên thành một khối.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Earth's ocean bulging on two sides, with the Moon
image.alt.vi: Nước biển quanh Trái Đất phồng ra hai phía, cạnh Mặt Trăng
> "bulge" nghĩa chung là "chỗ phồng"; trong bài chỉ dùng cho nước biển, nên VI là "khối nước phồng".

### spring_tide
id: ae34dfe8-8a7d-4f73-84b2-7fa6ad220fd4
tier: core
term.en: spring tide
term.vi: triều cường
example.en: A spring tide comes near full Moon.
example.vi: Triều cường đến vào quanh ngày trăng tròn.
image.brief: Dùng lại hình `read_think_bigger`.
image.alt.en: A beach with very high and very low water
image.alt.vi: Bãi biển lúc nước lên rất cao và rút rất xa

### gravity
id: 4f57209e-ab66-415d-a7af-b3e50145b8bc
tier: extra
term.en: gravity
term.vi: trọng lực
example.en: Gravity pulls things towards each other.
example.vi: Trọng lực kéo các vật lại gần nhau.
image.brief: Dùng lại hình `q6`.
image.alt.en: Earth and the Moon seen from above
image.alt.vi: Trái Đất và Mặt Trăng nhìn từ trên cao
> Từ core của bài 2 (người soạn bài 2 chốt `term.vi`); nếu bài 2 dịch khác ("lực hấp dẫn") thì sửa ở đây cho khớp.

## Thưởng

### tidal_bore
id: 2ce5c52b-c349-4174-a15a-1f1722657616
set: solar_system
rarity: common
name.en: Tidal bore
name.vi: Sóng triều trên sông
tag.en: A tide that runs up a river
tag.vi: Con triều chạy ngược dòng sông
fact.en: On a few rivers, the rising tide rushes upstream as one long wave!
fact.vi: Trên vài con sông, nước triều lên ùa ngược dòng thành một con sóng dài!
image.brief: [ảnh] Một con sóng triều (tidal bore) đang chạy ngược lên một con sông: một vệt sóng dài chắn ngang lòng sông, thấy hai bờ; chụp từ bờ hay từ cao. Không người làm chủ thể, không người lướt sóng, không thuyền, không biển báo, không chữ. Designer chọn (02/12 lượt 6): ảnh đen trắng của USGS (phạm vi công cộng), sóng triều sông Araguari, cắt vào phần có gợn sóng; chỉ ảnh CC0, PD hoặc CC BY (không CC BY-SA). Từ khoá tìm ảnh (EN): tidal bore river wave
image.alt.en: A long wave rolling up a river
image.alt.vi: Một con sóng dài cuộn ngược lên sông
> [CẦN KIỂM] Sóng triều sông (tidal bore) xảy ra ở một số cửa sông hình phễu có triều lớn, thường mạnh nhất lúc triều cường. Nguồn (chưa mở): NOAA, "What is a tidal bore?", https://oceanservice.noaa.gov/facts/tidal-bore.html . `fact` không trùng `fact` đoạn ba.

## Ghi chú cho hoạ sĩ

- **Ngoại lệ Trái Đất từ vũ trụ:** các sơ đồ `read_p2`, `read_p3`, `read_p4`, `read_p5`, `q1_orbit`, `q2_two_bulges`, `q2_spin`, `q2_moon_twice`, bốn lựa chọn q3, ba hình đầu q5, `q6`, hình câu hỏi mở vẽ Trái Đất theo bộ mảnh chung của Discoverer #7 (không châu lục thật, không bản đồ, không bờ biển). pm đã nới ngoại lệ sang Scientist mạch Trái Đất và bầu trời (SK-101 lượt 2 mục d).
- **Giấy cắt style E, không mũi tên, không chữ, không số** ở mọi hình vẽ. Lớp nước phồng là giấy xanh biển trong mờ, vẽ phóng đại. Dấu "chỗ em đứng" là mẩu giấy đỏ son nhỏ hình lá cờ; vị trí trước vẽ mờ hơn (thay mũi tên chuyển động).
- **Cặp, chuỗi so sánh (luật khung 8):** `read_p2` và `read_p3` cùng sơ đồ; ba hình Dừng lại nghĩ cùng bãi, cùng mốc, chỉ khác mực nước; bốn lựa chọn q3 cùng sơ đồ, chỉ khác chỗ dấu; bốn thẻ Chơi cùng tảng đá, hai thẻ triều lên cùng mực nước, hai thẻ triều xuống cùng mực nước (để hình không lộ thứ tự).
- **Chơi `stack`:** hình nền khung năm trên sáu (cột gỗ giữa biển); bốn ô xếp dọc trên cột. Thẻ vuông một trên một.
- **Ảnh chụp:** mới `read_p1` (bãi triều lúc nước ròng), `tidal_bore` (thẻ thưởng); mượn `q5_high` (w2, *Đại dương* bài 3; trước SK-117 khoá `tray_high_tide`), `tray_full_sea` (q4, *Hệ Mặt Trời* bài 4). Ảnh mượn xét lại như ảnh mới (luật khung 11).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; lượt Khởi động cộng Quiz mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, từ `tide` | 2 |
| `read_p2` | đoạn hai, thẻ `q1_bulge`, từ `bulge` | 3 |
| `read_p5` | đoạn năm, hình câu q3 (ẩn) | 2 |
| `read_think_bigger` | Dừng lại nghĩ, hình câu q5 (ẩn), từ `spring_tide` | 3 |
| `read_think_smaller` | Dừng lại nghĩ (SK-133: thẻ từ `neap_tide` đã gỡ) | 1 |
| `q6` | hình câu q6 (hiện), hình câu q2 (ẩn), từ `gravity` | 3 |
| còn lại | một chỗ | 1 |

- Trong lượt Khởi động cộng Quiz, ảnh hiện: `read_p2` bài 4 (w1), `q5_high` (w2), hình câu q1, bốn thẻ q1, năm lựa chọn q2, bốn lựa chọn q3, `tray_full_sea` (q4), bốn lựa chọn q5, `q6`. Không ảnh nào hiện hai lần; không ảnh nào vừa là lựa chọn vừa là thẻ từ. `q1_axis` mượn bài 4 chỉ là thẻ từ ở bài này.
- **Số hình cần làm:** ảnh thật mới 2 (`read_p1`, `tidal_bore`); hình vẽ giấy cắt mới 30 (đoạn hai tới năm 4, Dừng lại nghĩ 3, nền Chơi 1, thẻ Chơi 4, hình câu q1 1, thẻ q1 2, lựa chọn q2 5, lựa chọn q3 4, lựa chọn q5 4, `q6` 1, câu hỏi mở 1); mượn 4.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` ×2 (`recall_from.kind: lesson`, bài 4 và `dai-duong/song-va-thuy-trieu`). Đọc: `read_passage` (`read`, năm đoạn, `stop.after: 3`, ba `think`, một `fact` ở đoạn ba, năm từ in đậm, trong đó `**spring tides**{spring_tide}`, `**neap tides**{neap_tide}`), `word_list` (`new_words`, ba từ core + `gravity` extra; SK-133 bỏ `neap_tide`). Chơi: `arrange_board` `stack` (bốn ô, không ô mốc, có `background_image`). Không thí nghiệm. Quiz: `fill_blank_bank`, `multi_choice` (năm lựa chọn, ba đúng), `single_choice` ×2, `true_false` ×2 (q6 lời Na). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `tidal_bore`.
- **Tham chiếu:** `misconception: sun_no_tides` (q5), `one_high_tide_a_day` (q6) → `_topic.md` (thêm 02/12, `id` trống; chạy `ids` cho `_topic.md` trước bài). `recall_from.lesson`: `he-mat-troi-va-trong-luc/vi-sao-co-mua`, `dai-duong/song-va-thuy-trieu` (cả hai đã có `id`). Ảnh mượn: bài 4 (`read_p2`, `q1_axis`), `dai-duong/song-va-thuy-trieu` (`q5_high`), `he-mat-troi/mat-trang-trang-tron-trang-khuyet` (`tray_full_sea`).
- **Từ vựng cụm hai từ:** key `spring_tide`, `term.en` có dấu cách. Nếu máy không nhận `{spring_tide}` cho cụm "spring tides" thì báo biên tập.
- **Màn Chơi, ví dụ để kiểm:** bản đặt sai cho lần kiểm tra một: đổi chỗ `arrange_high_full` và `arrange_high_half` (hai ô trên) → hai thẻ đó về kho, ô ba, bốn khoá; bé bấm loa ở `arrange_high_half` nghe "At half Moon, the pulls work in different directions." Lần hai đặt đúng → `messages.done`.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 41 · 38 · 48 · 49 · 50 = 226 (SK-133); câu Dừng lại nghĩ 15; lựa chọn tối đa 4 từ; `fact` hai câu, 10 và 12 từ; câu hỏi mở 11; câu mẫu 24; ý dài nhất 6. Câu trong đoạn đọc dài nhất 12 từ. `alt.en` tối đa 10 từ.
- **Giọng đọc:** VI không chữ số, không ký hiệu. Nghe thử VI "triều cường", "trăng bán nguyệt", "vịnh Mê-hi-cô", "quả bóng nước". EN nghe thử "bulge", "Gulf of Mexico".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** tide, bulge, gravity, spring tide, ocean, orbit, axis, lined up, directions, heaped, upstream, tidal bore, Gulf of Mexico.
