---
id: 59af5aa1-127c-4ce5-835a-35aa72accc07
topic: he-mat-troi-va-trong-luc
slug: trong-luc-giu-cac-hanh-tinh
order: 3
stage: core
est_minutes: 11
sensitive: false
archived: false
ai_draft: true
thinking_tool: layer
---

## Tiêu đề
en: Gravity keeps the planets in orbit
vi: Trọng lực giữ các hành tinh quay quanh Mặt Trời
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json`.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-102, ngày 02/12/2026. Mọi dòng `id:` để trống; dev chạy `ids` (bài 2 trước, vì w1 trỏ bài 2).

## Mục tiêu
en: I can explain how gravity keeps planets moving around the Sun.
vi: Em giải thích được trọng lực giữ các hành tinh đi quanh Mặt Trời thế nào.
> G1–G5: bài nói một quy luật chung của vũ trụ; không nêu tên nhà khoa học (bài 7 mới nói chuyện các ý tưởng qua thời gian). Không có ví dụ riêng của nước nào.
> Kế thừa Discoverer *Hệ Mặt Trời* bài 2 (Trái Đất đi quanh Mặt Trời một năm, từ `orbit`) và bài 2 của chủ đề này (trọng lực, khối lượng). Bài này dạy **vì sao** có quỹ đạo: tốc độ cộng lực kéo.
> Không dạy: quỹ đạo hình elip, định luật Kepler, công thức, vận tốc vũ trụ, thuỷ triều (bài 5), kích thước và khoảng cách thật (bài 6). Không có thí nghiệm (quả bóng buộc dây ở đoạn hai là thí nghiệm nghĩ trong đầu: quay bóng buộc dây trong nhà dễ va người, đồ vật).

## Ý chính
1.en: Without a pull, a planet would fly off in a straight line.
1.vi: Nếu không có lực kéo, hành tinh sẽ bay thẳng đi.
2.en: The Sun's gravity pulls each planet, bending its path into an orbit.
2.vi: Trọng lực Mặt Trời kéo mỗi hành tinh, uốn đường đi của nó thành quỹ đạo.
3.en: Gravity shapes the paths of moons, planets and even the Sun.
3.vi: Trọng lực uốn đường đi của mặt trăng, hành tinh và cả Mặt Trời.
> Từ cụ thể tới trừu tượng: điều xảy ra khi không có lực kéo → lực kéo cộng tốc độ thành quỹ đạo → một quy luật cho mọi tầng của vũ trụ. Câu EN mười hai · mười hai · mười một từ (K9 ≤ 12).
> K1–K16 (SK-133, 08/12): bậc viết lại chữ; trước trượt: K1 (câu đầu đoạn năm có từ mới), K2 và K15 (đoạn bốn, năm dồn ý, không câu bổ trợ), K3 (galaxy chỉ có ở cuối bài), K4 ("keeps missing" thiếu hình ảnh), K9 (ý dài), K10 (q4), K12 (gợi ý q6), K13 (q1, q3, w2), K16 (số ở đoạn ba không có mốc) theo bản rà mẫu B1 (`docs/audit/sk-125-ra-mau-scientist.md`) → sau 0/16 (tự chấm, chờ tester); K14 = 3 theo máy ước tính từ số HEAD của dev (HEAD: orbit, path, galaxy, spacecraft; nay orbit, galaxy, "spacecraft" ở nhãn thẻ Chơi; `Milky Way` HEAD không được đếm, `straight` là từ thường); đếm tay 4 nếu tính Milky Way. Bỏ khỏi bài: từ `path` (id `a85f89ce-a462-4757-b425-9b6a5e09ad9e`, hết in đậm; "path" vẫn dùng như từ thường). Thay q1 `horizon`, `shadow` (lạc đề, K11) bằng `force`, `mass` (từ bài 2).
> Vòng 2 (08/12): soát K5 (đoạn một có câu hỏi dẫn "So why does it not fly away into space?", đoạn cuối trả lời câu hỏi trục) và K10 (mọi câu Khởi động, Quiz hỏi điều đoạn đọc đã nói): đạt, không đổi chữ trẻ đọc; chỉ rút câu EN > 15 từ ở `feedback`/`explanation` (q1, w2, q6). Tự chấm giữ 0/16.
> Ghép ý chính với câu đầu đoạn (đếm tay theo luật 6.2, máy kiểm bằng `validate --key-points`): ý một ↔ đoạn ba "If the string snaps, the ball will fly off in a line." (fly, line); ý hai ↔ đoạn bốn "The Sun's gravity pulls on Earth, just like the string did." (sun, gravity, pull); ý ba ↔ đoạn năm "Gravity shapes paths all through space." (gravity, shape, path). Ý hai với câu đầu đoạn năm chỉ chung "gravity", "path" (hai), thấp hơn đoạn bốn (ba). Đoạn một, hai không ghép ý chính. K8: ý hai và ba mô tả trước, "orbit" đứng cuối; "straight" là từ thường.

## Khởi động

> Hai câu `true_false` DOK một: w1 ôn bài 2 (`recall_from.kind: lesson`), w2 kiến thức nền Discoverer. w1 đáp án Đúng, w2 đáp án Sai.

### w1
id: 6b7e9026-e09b-4cfe-8524-29cc4c31baac
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat
prompt.en: Everything pulls on everything else.
prompt.vi: Mọi vật đều kéo mọi vật khác.
image.brief: Dùng lại hình `read_p2` ở bài `he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat`.
image.alt.en: A big Earth next to a much smaller Moon
image.alt.vi: Trái Đất to bên cạnh Mặt Trăng nhỏ hơn nhiều
answer: true
hint.en: Think about why the Moon pulls more weakly than Earth.
hint.vi: Em nghĩ xem vì sao Mặt Trăng kéo yếu hơn Trái Đất.
explanation_correct.en: Yes. The Moon pulls too, but more weakly than Earth, because it has less mass.
explanation_correct.vi: Đúng rồi. Mặt Trăng cũng kéo, nhưng yếu hơn Trái Đất, vì nó có ít khối lượng hơn.
explanation_wrong.en: It is true. Everything pulls, and a big thing pulls harder than a small one.
explanation_wrong.vi: Câu này đúng. Mọi vật đều kéo, và vật lớn kéo mạnh hơn vật nhỏ.
feedback_false.en: Earth is not the only one that pulls. The Moon pulls too, only more weakly.
feedback_false.vi: Không chỉ Trái Đất kéo. Mặt Trăng cũng kéo, chỉ là yếu hơn.
> K10: dựa trên bài 2, đoạn hai (mọi vật kéo mọi vật khác; nhiều chất thì kéo mạnh hơn). Câu này chuẩn bị câu q6 (Trái Đất cũng kéo Mặt Trời). Chữ đổi theo bài 2 mới (SK-133); đáp án và ý không đổi.

### w2
id: a04232eb-1403-4472-b90c-8fd43c14f21a
format: true_false
version: 1
dok: 1
recall_from.kind: prior_knowledge
recall_from.note.en: Prior knowledge. Earth travels around the Sun once a year. In the app this is in the Discoverer topic The Solar System, lesson 2.
recall_from.note.vi: Kiến thức nền. Mỗi năm Trái Đất đi quanh Mặt Trời một vòng. Trong app, ý này ở chủ đề Hệ Mặt Trời của nhóm Discoverer, bài hai.
prompt.en: Earth takes one day to go around the Sun.
prompt.vi: Trái Đất đi quanh Mặt Trời một vòng mất một ngày.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: Earth on its path around the Sun
image.alt.vi: Trái Đất trên đường đi quanh Mặt Trời
answer: false
hint.en: Think about how often your birthday comes round.
hint.vi: Em nghĩ xem bao lâu thì sinh nhật em lại tới.
explanation_correct.en: Earth takes one year to circle the Sun, so one day is too short.
explanation_correct.vi: Trái Đất đi quanh Mặt Trời mất một năm, nên một ngày là quá ngắn.
explanation_wrong.en: It is false. The trip around the Sun takes a year, not a day.
explanation_wrong.vi: Câu này sai. Một vòng quanh Mặt Trời mất một năm, không phải một ngày.
feedback_true.en: One day is one spin of Earth. The trip around the Sun is much longer.
feedback_true.vi: Một ngày là một lần Trái Đất tự quay. Một vòng quanh Mặt Trời lâu hơn nhiều.
> K10: kiến thức nền, và đoạn một nhắc lại ngay ("Earth travels around the Sun once a year"). `explanation_correct` đứng một mình được (thẻ ôn).

## Đọc

> Câu hỏi trục: Why do planets keep going around the Sun? · Vì sao các hành tinh cứ đi quanh Mặt Trời?
> Năm đoạn, khoảng hai trăm linh bảy từ EN (đếm tay 08/12: bốn mươi, ba mươi sáu, bốn mươi hai, bốn mươi ba, bốn mươi sáu), mỗi câu tối đa mười hai từ. Số ký tự mỗi đoạn (bỏ dấu in đậm và `{key}`, đếm tay, làm tròn): EN khoảng 195 · 195 · 220 · 217 · 245, dài nhất đoạn năm khoảng hai trăm bốn mươi lăm; VI khoảng 205 · 200 · 225 · 245 · 250, dài nhất đoạn năm khoảng hai trăm năm mươi. Dưới mức 260; máy đếm lại.
> Mạch (K15: mỗi đoạn tối đa ba câu ý mới, có câu bổ trợ): Trái Đất đi quanh Mặt Trời mà không có dây giữ → quả bóng buộc dây (lực kéo vào trong uốn đường đi) → dây đứt thì bay đi theo đường thẳng; hành tinh cũng chạy rất nhanh → trọng lực Mặt Trời là "sợi dây", Trái Đất cứ rơi mà cứ trượt qua → cùng quy luật cho Mặt Trăng, hành tinh gần xa, cả Mặt Trời quanh thiên hà; câu cuối trả lời câu hỏi trục.
> Dừng lại nghĩ sau đoạn hai: dây đứt thì quả bóng bay hướng nào; đoạn ba trả lời. Không chấm (D6).
> Từ in đậm: orbit (đoạn một), straight (đoạn ba), galaxy, Milky Way (đoạn năm; Milky Way là từ thêm). "Path" không còn in đậm (SK-133).
> Soát K16: đoạn ba có một số ("ba mươi ki-lô-mét mỗi giây") kèm mốc "nhanh hơn máy bay phản lực"; các đoạn khác không có số. [CẦN KIỂM] so sánh mới: Trái Đất đi nhanh hơn máy bay phản lực nhiều lần (ba mươi ki-lô-mét mỗi giây so với khoảng một phần tư ki-lô-mét mỗi giây của máy bay phản lực chở khách, nguồn chưa mở). Ví dụ mới khác: dây đứt thì bóng bay thẳng (đã có từ bản cũ).
> Câu đầu mỗi đoạn không có in đậm, không có từ mới, không có dạng định nghĩa.
> Hình: bốn sơ đồ giấy cắt (đoạn một tới bốn: vị trí và đường đi không chụp được) và một ảnh thật (đoạn năm, dải Ngân Hà).

### read
id: 3059ea99-f2e9-46b8-884b-3a59021b2de9
type: read_passage
version: 1
stop.after: 2
stop.question.en: Suddenly, the string snaps. Which way will the ball go?
stop.question.vi: Bỗng sợi dây đứt. Quả bóng sẽ bay theo hướng nào?

#### paragraph read_p1
text.en: Earth travels around the Sun once a year. Its path is an **orbit**. No rope or rail holds Earth in place. So why does it not fly away into space? The answer is gravity, the pull that holds you down.
text.vi: Mỗi năm Trái Đất đi quanh Mặt Trời một vòng. Đường đi ấy là quỹ đạo. Chẳng có sợi dây hay đường ray nào giữ Trái Đất. Vậy sao Trái Đất không bay vụt vào vũ trụ? Câu trả lời là trọng lực, lực kéo giữ em xuống đất.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), sơ đồ nhìn từ trên xuống, không đúng tỉ lệ, nền vũ trụ chàm sẫm có vài chấm sao: đĩa Mặt Trời vàng hoè ở giữa, một dải quỹ đạo kem mảnh gần tròn quanh Mặt Trời, một Trái Đất nhỏ (bộ mảnh chung của Discoverer #7) nằm trên dải. Không que trục, không mũi tên, không chữ, không số. Khác hình `q1_orbit` của bài 4 (vẽ mới, góc nhìn từ trên xuống, Trái Đất ở vị trí khác).
image.alt.en: Earth on its path around the Sun
image.alt.vi: Trái Đất trên đường đi quanh Mặt Trời
> Chỉ "orbit" in đậm ở đây (lần gặp đầu); "path" là từ thường từ SK-133. Câu hỏi "So why does it not fly away into space?" giữ từ bản cũ (câu dẫn tốt).

#### paragraph read_p2
text.en: Imagine swinging a ball on a string. The string keeps pulling the ball inwards, towards your hand. That steady pull bends the ball's path into a circle. So the ball keeps turning and never gets closer.
text.vi: Em hình dung đang quay một quả bóng buộc dây. Sợi dây luôn kéo quả bóng vào trong, về phía tay em. Lực kéo đều ấy uốn đường đi của quả bóng thành vòng tròn. Nên bóng cứ quay vòng mà không lại gần tay em.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nhìn từ trên xuống, nền kem trơn: ở giữa là một nút gỗ tròn nhỏ (chỗ giữ dây, không vẽ tay), một sợi dây mảnh màu mực nối từ nút ra một quả bóng đỏ son; quanh nút là sáu bản mờ của quả bóng xếp thành vòng tròn (bản trước mờ hơn) để thấy bóng đang quay. Không mũi tên, không tay, không người, không chữ.
image.alt.en: A ball on a string, swinging in a circle
image.alt.vi: Quả bóng buộc dây đang quay vòng tròn
> "Imagine": thí nghiệm nghĩ, không bảo bé quay bóng thật (an toàn). Câu "The ball never gets closer to your hand" đúng với chuyển động tròn đều: lực kéo vào trong chỉ đổi hướng, không kéo bóng lại gần.

#### think read_think_straight
label.en: Straight off in a line
label.vi: Bay thẳng ra theo một đường
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khung nhìn từ trên xuống với `read_p2`: nút gỗ ở giữa, sợi dây đứt chỉ còn một mẩu ngắn ở nút; quả bóng đỏ son với bốn bản mờ đi theo **một đường thẳng** tiếp tuyến với vòng tròn cũ, ra tới mép khung. Vòng tròn cũ là dải kem rất nhạt. Không mũi tên, không tay, không chữ. Ba lựa chọn cùng khung.
image.alt.en: A ball moving off in a straight line
image.alt.vi: Quả bóng bay ra theo một đường thẳng

#### think read_think_circle
label.en: Keeps going in a circle
label.vi: Vẫn bay vòng tròn
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khung: sợi dây đứt chỉ còn một mẩu ngắn ở nút; quả bóng với bốn bản mờ vẫn nằm trên vòng tròn quanh nút. Không mũi tên, không tay, không chữ.
image.alt.en: A ball still going around in a circle
image.alt.vi: Quả bóng vẫn bay vòng tròn

#### think read_think_inward
label.en: Towards the middle
label.vi: Vào phía giữa
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khung: sợi dây đứt chỉ còn một mẩu ngắn ở nút; quả bóng với bốn bản mờ đi thẳng vào phía nút ở giữa. Không mũi tên, không tay, không chữ.
image.alt.en: A ball moving in towards the middle
image.alt.vi: Quả bóng đi vào phía giữa
> Ba hình là kết quả, không chấm; đoạn ba cho câu trả lời. Câu q5 không hỏi lại tình huống này (q5 hỏi Sao Thuỷ).

#### paragraph read_p3
text.en: If the string snaps, the ball will fly off in a line. Planets are the same: they race along. Earth moves about thirty kilometres every second, far faster than a jet. Without a pull, Earth would fly off in a **straight** line.
text.vi: Nếu sợi dây đứt, quả bóng bay vụt đi theo một đường. Các hành tinh cũng lao đi rất nhanh. Mỗi giây Trái Đất đi khoảng ba mươi ki-lô-mét, nhanh hơn máy bay phản lực nhiều lần. Không có lực kéo, Trái Đất sẽ bay thẳng ra vũ trụ.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nhìn từ trên xuống, nền vũ trụ chàm sẫm: Mặt Trời vàng hoè bên trái, dải quỹ đạo kem rất nhạt quanh Mặt Trời; Trái Đất nhỏ (bộ mảnh chung) với bốn bản mờ rời khỏi dải quỹ đạo theo một đường thẳng tiếp tuyến, đi ra mép phải khung. Không mũi tên, không chữ, không số.
image.alt.en: Earth leaving its orbit in a straight line
image.alt.vi: Trái Đất rời quỹ đạo theo đường thẳng
> [CẦN KIỂM] Tốc độ trung bình của Trái Đất trên quỹ đạo khoảng hai mươi chín phẩy tám ki-lô-mét mỗi giây. Nguồn (chưa mở): NASA, "Earth Fact Sheet", https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html (mean orbital velocity). So sánh "far faster than a jet" (SK-133): máy bay phản lực chở khách bay khoảng chín trăm ki-lô-mét mỗi giờ, tức khoảng một phần tư ki-lô-mét mỗi giây; nguồn chưa mở, người duyệt xem. Câu "Without a pull, Earth would fly off in a straight line" là định luật quán tính, chữ cho trẻ không nêu tên định luật.

#### paragraph read_p4
text.en: The Sun's gravity pulls on Earth, just like the string did. Earth falls towards the Sun but races sideways, so it keeps missing. That pull bends its path into an orbit. Earth pulls the Sun too, but the Sun has far more mass.
text.vi: Trọng lực Mặt Trời kéo Trái Đất, như sợi dây vừa rồi. Trái Đất rơi về phía Mặt Trời nhưng lao ngang rất nhanh, nên cứ trượt qua. Lực kéo ấy uốn đường đi của nó thành quỹ đạo. Trái Đất cũng kéo Mặt Trời, nhưng Mặt Trời có khối lượng lớn hơn nhiều.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nhìn từ trên xuống, cùng khung và cùng cỡ vật với `read_p3`: Mặt Trời bên trái, Trái Đất với bốn bản mờ đi **theo** dải quỹ đạo kem cong quanh Mặt Trời; từ bản Trái Đất đầu tiên có một vệt thẳng rất mờ đi tiếp theo đường tiếp tuyến (đường Trái Đất sẽ đi nếu không có lực kéo), để thấy đường thật bị uốn vào trong. Không mũi tên, không chữ, không số. Cặp so sánh với `read_p3` (luật khung 8).
image.alt.en: Earth's path bending around the Sun
image.alt.vi: Đường đi của Trái Đất uốn cong quanh Mặt Trời
> [CẦN KIỂM] (1) Hành tinh trên quỹ đạo luôn "rơi" về phía Mặt Trời nhưng nhờ tốc độ ngang nên không rơi vào. (2) Trái Đất và Mặt Trời hút nhau với lực bằng nhau; Mặt Trời nặng gấp khoảng ba trăm ba mươi ba nghìn lần Trái Đất nên gần như không dời chỗ. Nguồn (chưa mở): NASA Science, "Orbits and Kepler's Laws", https://science.nasa.gov/solar-system/orbits-and-keplers-laws/ ; NASA Space Place, "What Is an Orbit?", https://spaceplace.nasa.gov/orbits/en/ . "keeps missing" là cách nói phổ biến trong sách phổ thông; người duyệt xem có hợp bé chín tuổi không. VI dùng "cứ trượt qua", không dịch sát.

#### paragraph read_p5
text.en: Gravity shapes paths all through space. It holds the Moon and spacecraft in orbit. Planets nearer the Sun feel a stronger pull and move faster. The Sun circles the centre of our **galaxy**, the **Milky Way**{milky_way}. So gravity is why planets keep circling the Sun.
text.vi: Trọng lực uốn đường đi khắp vũ trụ. Nó giữ Mặt Trăng và tàu vũ trụ trên quỹ đạo. Hành tinh càng gần Mặt Trời càng bị kéo mạnh và đi càng nhanh. Mặt Trời đi quanh tâm thiên hà của ta, dải Ngân Hà. Vậy trọng lực khiến các hành tinh cứ đi quanh Mặt Trời.
image.brief: [ảnh] Vùng lõi sáng của dải Ngân Hà trên bầu trời đêm rất tối, thấy rõ dải sao dày và các vệt bụi tối; có thể có đường chân trời đen ở đáy; không người, không đèn, không lều, không chữ, không vệt sao băng lớn, không nhãn. Ảnh ESO (CC BY 4.0), NPS hay Commons CC BY, PD. Từ khoá tìm ảnh (EN): Milky Way galactic centre night sky
image.alt.en: The bright middle of the Milky Way at night
image.alt.vi: Vùng giữa sáng rực của dải Ngân Hà ban đêm
> [CẦN KIỂM] (1) Tàu vũ trụ đã bay quanh Mặt Trăng (ví dụ tàu Lunar Reconnaissance Orbiter của NASA). (2) Hành tinh gần Mặt Trời hơn chịu lực kéo mạnh hơn và đi nhanh hơn trên quỹ đạo. (3) Mặt Trời đi quanh tâm dải Ngân Hà, một vòng khoảng hai trăm ba mươi triệu năm. Nguồn (chưa mở): NASA Science, "Lunar Reconnaissance Orbiter"; NASA Science, "Orbits and Kepler's Laws" (như trên); NASA Space Place, "What Is a Galaxy?" hay NASA Science, "Milky Way Galaxy". "Spacecraft" vừa số ít vừa số nhiều.

### new_words
id: 0619ed41-7634-4ecb-a5b9-6ce74102ee6d
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: orbit, straight, galaxy

## Chơi

> Xếp tầng `arrange_board` / `stack` (khớp `thinking_tool: layer`): "ai đi quanh ai", từ trên xuống, mỗi vật đi quanh vật ở ngay trên nó (ý chính ba, đoạn năm). Năm ô, ô một đặt sẵn (tâm dải Ngân Hà), bé đặt bốn thẻ: Mặt Trời → Trái Đất → Mặt Trăng → tàu vũ trụ. Chế độ `check_all`.
> Năm thẻ là ảnh chụp thật (một kiểu hình, crop vuông một trên một); bốn thẻ mượn từ đoạn năm và bài 1, 2. Không đặt nhãn tầng (nhãn sẽ lộ đáp án). Nền `background_image` giấy cắt khung năm trên sáu.
> Bậc 2 (Scientist: `arrange_board`), không giảm so với bài 1, 2. Khác dạng Chơi với bài 2 (`axis`) và bài 4 (`row`).

### arrange
id: db90401f-21af-40d0-b271-181ffc86bed7
type: arrange_board
version: 1
layout: stack
prompt.en: Who circles whom? Each one goes around the one above it.
prompt.vi: Ai đi quanh ai? Mỗi vật đi quanh vật ở ngay trên nó.
fixed: arrange_s1
background_image.brief: [hình vẽ] Nền giấy cắt style E (SK-102), khung năm trên sáu, năm tầng ngang cao bằng nhau xếp từ trên xuống, mỗi tầng một dải giấy màu vũ trụ đậm nhạt khác nhau (tầng trên cùng tím chàm có quầng sáng mờ, xuống dưới chàm nhạt dần); giữa các tầng là một dải quỹ đạo kem mảnh cong nhẹ, như mỗi tầng ôm tầng dưới. Không vật, không mũi tên, không chữ, không số.
background_image.alt.en: Five layers of space, one above another
background_image.alt.vi: Năm tầng vũ trụ xếp chồng lên nhau
messages.start.en: The centre of our galaxy is at the top. What circles it?
messages.start.vi: Tâm thiên hà của ta ở trên cùng. Cái gì đi quanh nó?
messages.done.en: Yes! Gravity holds each one in orbit around the next.
messages.done.vi: Đúng rồi! Trọng lực giữ mỗi vật trên quỹ đạo quanh vật ở trên.

#### slot arrange_s1
answer: arrange_centre

#### slot arrange_s2
answer: arrange_sun

#### slot arrange_s3
answer: arrange_earth

#### slot arrange_s4
answer: arrange_moon

#### slot arrange_s5
answer: arrange_craft

#### card arrange_centre
label.en: Centre of the Milky Way
label.vi: Tâm dải Ngân Hà
image.brief: Dùng lại hình `read_p5`, cắt riêng bản vuông quanh vùng lõi sáng. Từ khoá tìm ảnh (EN): Milky Way galactic centre night sky
image.alt.en: The bright middle of the Milky Way at night
image.alt.vi: Vùng giữa sáng rực của dải Ngân Hà ban đêm

#### card arrange_sun
label.en: The Sun
label.vi: Mặt Trời
image.brief: Dùng lại hình `arrange_sun` ở bài `he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat`. Từ khoá tìm ảnh (EN): Sun full disk SDO NASA
image.alt.en: The glowing Sun against a black sky
image.alt.vi: Mặt Trời rực sáng trên nền trời đen
feedback.en: The Sun and all its planets circle something even bigger.
feedback.vi: Mặt Trời cùng các hành tinh đi quanh một thứ còn lớn hơn nữa.

#### card arrange_earth
label.en: Earth
label.vi: Trái Đất
image.brief: Dùng lại hình `read_p5` ở bài `he-mat-troi-va-trong-luc/lam-sao-biet-trai-dat-tron`, cắt riêng bản vuông. Từ khoá tìm ảnh (EN): whole Earth from space DSCOVR Americas
image.alt.en: The whole round Earth seen from space
image.alt.vi: Cả quả Trái Đất tròn nhìn từ vũ trụ
feedback.en: Earth takes a year to go around something huge and bright.
feedback.vi: Trái Đất mất một năm để đi quanh một thứ khổng lồ và sáng rực.

#### card arrange_moon
label.en: The Moon
label.vi: Mặt Trăng
image.brief: Dùng lại hình `arrange_moon` ở bài `he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat`. Từ khoá tìm ảnh (EN): full Moon telescope NASA
image.alt.en: The full Moon against a black sky
image.alt.vi: Trăng tròn trên nền trời đen
feedback.en: The Moon circles a planet. Which planet is it?
feedback.vi: Mặt Trăng đi quanh một hành tinh. Đó là hành tinh nào?

#### card arrange_craft
label.en: A spacecraft
label.vi: Tàu vũ trụ
image.brief: [ảnh] Ảnh chụp thật một tàu vũ trụ đang bay quanh Mặt Trăng, mặt Mặt Trăng xám ở phía dưới (ảnh Apollo của NASA, phạm vi công cộng, ví dụ tàu chỉ huy chụp từ tàu đổ bộ); không người, **chữ trên thân tàu không đọc được** (hay chọn góc không thấy chữ), không khung ngày giờ. Thẻ vuông. Từ khoá tìm ảnh (EN): Apollo command module in lunar orbit
image.alt.en: A spacecraft flying above the Moon's grey surface
image.alt.vi: Tàu vũ trụ bay trên mặt Mặt Trăng xám
feedback.en: It is the smallest here. Which nearby world could it circle?
feedback.vi: Đây là vật nhỏ nhất. Nó có thể bay quanh thế giới nào ở gần?
> `feedback` nói cách nghĩ, không nói tầng số mấy. `prompt` mười một từ (hai câu), `start` mười một từ, `done` mười từ; `feedback` dài nhất mười một từ. Ảnh designer chọn (02/12 lượt 6): tàu chỉ huy Apollo mười một chụp từ tàu đổ bộ trên quỹ đạo Mặt Trăng (AS11-37-5443, bản in MET CC0), đúng ý "đang bay quanh Mặt Trăng".

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Năm format: `fill_blank_bank` (q1), `single_choice` bốn lựa chọn (q2, q5), `multi_choice` (q3, **một** đáp án đúng trong bốn: chủ đề đã có ba đúng ở bài 1, hai đúng ở bài 4), `order_sequence` (q4, bốn thẻ; format bắt buộc của chủ đề, pm đặt ở bài 7, bài này có thêm), `true_false` lời Na (q6). Hai câu misconception: q5 `heavy_falls_faster` (dùng lại key bài 2), q6 `gravity_one_way`.
> Dãy format fbb, sc, mc, os, sc, tf khác bài 2 (fbb, tf, sc, sc, sc, tf) và bài 4 (fbb, sc, mc, sc, sc, tf).
> Kiểu hình: q1, q2, q5 toàn giấy cắt; q3, q4 toàn ảnh NASA; q6 một hình giấy cắt.

### q1
id: ddb4eedb-875d-40dd-a473-5ee17569a022
format: fill_blank_bank
version: 2
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Earth's path bending around the Sun
image.alt.vi: Đường đi của Trái Đất uốn cong quanh Mặt Trời
sentence.en: The curved path of a planet around the Sun is called its {1}.
sentence.vi: Đường cong mà một hành tinh đi quanh Mặt Trời được gọi là {1} của nó.
answers: q1_orbit
hint.en: Think back to the first paragraph about Earth's yearly trip.
hint.vi: Em nhớ lại đoạn đọc đầu tiên về chuyến đi một năm của Trái Đất nhé.
explanation_correct.en: Yes. Earth's yearly trip follows a curved path, so it is an orbit.
explanation_correct.vi: Đúng rồi. Chuyến đi một năm của Trái Đất theo một đường cong, nên đó là quỹ đạo.
explanation_wrong.en: The word is orbit, because it is the curved path of a planet.
explanation_wrong.vi: Từ cần điền là quỹ đạo, vì đó là đường cong một hành tinh đi quanh Mặt Trời.
> K10: dựa trên đoạn một ("Its path is an orbit"). Đây là câu "định nghĩa → tên" duy nhất của bài (tối đa hai, K11).
> Câu Từ mới (SK-047): ô trống là từ core `orbit`; câu không chứa gốc từ. SK-133: hai thẻ nhiễu `horizon`, `shadow` (từ bài 1, lạc đề, K11) đổi thành `force`, `mass` (từ bài 2, cùng chủ đề lực), nên `version` 1 → 2. Bốn thẻ là danh từ số ít; `orbit`, `galaxy` giấy cắt, `force`, `mass` mượn ảnh bài 2 (khác kiểu hình, designer xem). Hình câu hỏi app ẩn.

#### bank q1_orbit
label.en: orbit
label.vi: quỹ đạo
image.brief: [hình vẽ] Giấy cắt style E (SK-102), thẻ bốn trên ba, nền vũ trụ chàm sẫm: một hành tinh nhỏ màu xanh lá trên một dải quỹ đạo kem khép kín quanh một đĩa Mặt Trời vàng hoè nhỏ. Hành tinh không phải Trái Đất (để khác `read_p1`). Không mũi tên, không chữ. Từ `orbit` dùng lại. Bốn thẻ q1 cùng nền.
image.alt.en: A small planet on a loop around the Sun
image.alt.vi: Một hành tinh nhỏ trên vòng quanh Mặt Trời

#### bank q1_galaxy
label.en: galaxy
label.vi: thiên hà
feedback.en: A galaxy is a group of stars, so it is not one planet's path.
feedback.vi: Thiên hà là một đám rất nhiều sao, nên nó không phải đường đi của một hành tinh.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng nền chàm: một thiên hà xoắn ốc bằng nhiều lớp giấy kem và tím nhạt, lõi vàng nhạt, các cánh xoắn lấm tấm chấm sao. Không mũi tên, không chữ. Từ `galaxy` dùng lại.
image.alt.en: A spiral of stars with a bright middle
image.alt.vi: Một vòng xoắn đầy sao có lõi sáng

#### bank q1_force
label.en: force
label.vi: lực
feedback.en: A force is a push or a pull, so it is not the path itself.
feedback.vi: Lực là một cái đẩy hay cái kéo, nên nó không phải là đường đi.
image.brief: Dùng lại hình `q1_force` ở bài `he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat` (chuỗi diều kéo căng dây; ảnh thật). Khác kiểu giấy cắt của hai thẻ kia: designer 08/12 chốt giữ ảnh thật dùng lại (không vẽ giấy cắt; hai thẻ ảnh thật cùng là thẻ nhiễu nên không lộ đáp án). Từ khoá tìm ảnh (EN): kite flying string taut blue sky
image.alt.en: A line of kites pulling hard on a string
image.alt.vi: Chuỗi diều kéo căng sợi dây

#### bank q1_mass
label.en: mass
label.vi: khối lượng
feedback.en: Mass is how much stuff something has, so it is not a path.
feedback.vi: Khối lượng là một vật có nhiều hay ít chất, nên nó không phải đường đi.
image.brief: Dùng lại hình `q1_mass` ở bài `he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat` (tảng đá lớn nằm trên đồng cỏ; ảnh thật). Từ khoá tìm ảnh (EN): huge boulder alone in meadow
image.alt.en: A huge boulder sitting in a meadow
image.alt.vi: Tảng đá khổng lồ nằm giữa đồng cỏ

### q2
id: c9f8d4cc-5fda-4ca9-a650-9c482a34029a
format: single_choice
version: 1
dok: 2
prompt.en: A planet races around the Sun. What two things keep it in orbit?
prompt.vi: Một hành tinh lao quanh Mặt Trời. Hai điều gì giữ nó trên quỹ đạo?
image.brief: Dùng lại hình `read_p2`.
image.alt.en: A ball on a string, swinging in a circle
image.alt.vi: Quả bóng buộc dây đang quay vòng tròn
hint.en: Remember the ball on the string. What made it go around?
hint.vi: Em nhớ lại quả bóng buộc dây. Điều gì làm nó quay vòng?
explanation_correct.en: Yes. Its speed carries it forward and the pull bends its path, so it circles.
explanation_correct.vi: Đúng rồi. Tốc độ đưa nó đi tới và lực kéo uốn đường đi, nên nó đi vòng quanh.
explanation_wrong.en: The answer is its speed and the Sun's pull. Without the pull it flies off; without speed it falls in.
explanation_wrong.vi: Đáp án là tốc độ của nó và lực kéo của Mặt Trời. Thiếu lực kéo thì nó bay đi; thiếu tốc độ thì nó rơi vào.
> K10: dựa trên đoạn ba (tốc độ, không có lực kéo thì bay đi) và đoạn bốn (lực kéo uốn đường đi). DOK 2: ghép hai ý của đoạn ba (tốc độ) và đoạn bốn (lực kéo). Bốn lựa chọn cùng sơ đồ giấy cắt nhìn từ trên xuống, cùng Mặt Trời, cùng hành tinh, chỉ khác đường đi; mỗi hình là hệ quả của lựa chọn, không phải chữ. Hình câu hỏi app ẩn.

#### option q2_both
correct: true
label.en: Its speed and the Sun's pull
label.vi: Tốc độ của nó và lực kéo của Mặt Trời
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nhìn từ trên xuống, nền chàm sẫm: Mặt Trời vàng hoè ở giữa, một hành tinh xanh lá với bốn bản mờ đi theo dải quỹ đạo kem cong quanh Mặt Trời. Không mũi tên, không chữ. Bốn lựa chọn q2 cùng khung.
image.alt.en: A planet moving around the Sun on a loop
image.alt.vi: Hành tinh đi vòng quanh Mặt Trời

#### option q2_pull_only
correct: false
feedback.en: With no sideways speed, the pull would drag the planet into the Sun.
feedback.vi: Nếu không lao ngang, lực kéo sẽ kéo hành tinh rơi vào Mặt Trời.
label.en: The Sun's pull alone
label.vi: Chỉ lực kéo của Mặt Trời
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khung: hành tinh xanh lá với bốn bản mờ đi thẳng vào Mặt Trời. Không mũi tên, không chữ.
image.alt.en: A planet heading straight into the Sun
image.alt.vi: Hành tinh lao thẳng vào Mặt Trời

#### option q2_speed_only
correct: false
feedback.en: With speed but no pull, the planet would fly off in a straight line.
feedback.vi: Có tốc độ mà không có lực kéo, hành tinh sẽ bay thẳng đi.
label.en: Its speed alone
label.vi: Chỉ tốc độ của nó
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khung: hành tinh xanh lá với bốn bản mờ đi theo một đường thẳng, rời xa Mặt Trời ra mép khung. Không mũi tên, không chữ.
image.alt.en: A planet flying away in a straight line
image.alt.vi: Hành tinh bay ra xa theo đường thẳng

#### option q2_wind
correct: false
feedback.en: Space has almost no air, so there is no wind. Sunlight does not hold planets.
feedback.vi: Vũ trụ gần như không có không khí, nên không có gió. Ánh nắng không giữ được hành tinh.
label.en: Wind and sunlight
label.vi: Gió và ánh nắng
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khung: hành tinh xanh lá đứng yên cạnh Mặt Trời, vài dải giấy xoăn trắng như gió quanh hành tinh, vài tia giấy vàng nhạt từ Mặt Trời. Không mũi tên, không chữ.
image.alt.en: A planet with swirls of wind and sun rays
image.alt.vi: Hành tinh giữa những vòng gió và tia nắng

### q3
id: 68f828b2-3de5-44d8-8f2b-bcdf6b194c10
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these does Earth's gravity hold in orbit around Earth?
prompt.vi: Trọng lực Trái Đất giữ vật nào trên quỹ đạo quanh Trái Đất?
instruction.en: Pick the right answer or answers.
instruction.vi: Em chọn đáp án đúng (có thể nhiều hơn một).
> version giữ 1 (SK-167): chỉ đổi `instruction` (câu có một đáp án đúng, không báo trước số đáp án); lựa chọn, đáp án, điều hỏi giữ nguyên.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: Earth on its path around the Sun
image.alt.vi: Trái Đất trên đường đi quanh Mặt Trời
hint.en: Ask of each one: what does it go around?
hint.vi: Với mỗi vật, em hỏi: nó đi quanh cái gì?
explanation_correct.en: Yes. Only the Moon circles Earth, so only it is held by Earth's gravity.
explanation_correct.vi: Đúng rồi. Chỉ Mặt Trăng đi quanh Trái Đất, nên chỉ Mặt Trăng bị trọng lực Trái Đất giữ.
explanation_wrong.en: The answer is only the Moon, because the other three do not circle Earth.
explanation_wrong.vi: Đáp án chỉ có Mặt Trăng, vì ba vật còn lại không đi quanh Trái Đất.
> K10: dựa trên đoạn năm ("It holds the Moon and spacecraft in orbit"; Mặt Trời đi quanh tâm thiên hà) và đoạn bốn (hành tinh đi quanh Mặt Trời). Một đáp án đúng, được gọi tên: Mặt Trăng. DOK 2: phân loại theo "đi quanh cái gì" (đoạn năm, Chơi). **Một đáp án đúng** trong bốn (giữ `instruction` "Pick all…" như luật SK-047; chủ đề có câu ba đúng ở bài 1, hai đúng ở bài 4). Bốn ảnh NASA cùng kiểu: vật thấy trọn trên nền đen. Hình câu hỏi app ẩn; `alt` không gọi tên đáp án.

#### option q3_moon
correct: true
label.en: The Moon
label.vi: Mặt Trăng
image.brief: Dùng lại hình `arrange_moon` ở bài `he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat`. Từ khoá tìm ảnh (EN): full Moon telescope NASA
image.alt.en: The full Moon against a black sky
image.alt.vi: Trăng tròn trên nền trời đen

#### option q3_sun
correct: false
feedback.en: Earth circles the Sun, not the other way round.
feedback.vi: Trái Đất đi quanh Mặt Trời, chứ không phải ngược lại.
label.en: The Sun
label.vi: Mặt Trời
image.brief: Dùng lại hình `arrange_sun` ở bài `he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat`. Từ khoá tìm ảnh (EN): Sun full disk SDO NASA
image.alt.en: The glowing Sun against a black sky
image.alt.vi: Mặt Trời rực sáng trên nền trời đen

#### option q3_jupiter
correct: false
feedback.en: Jupiter is a giant planet. It circles the Sun, far beyond Earth.
feedback.vi: Sao Mộc là hành tinh khổng lồ. Nó đi quanh Mặt Trời, ở xa hơn Trái Đất nhiều.
label.en: Jupiter
label.vi: Sao Mộc
image.brief: Dùng lại hình `tray_jupiter` ở bài `he-mat-troi/cac-hanh-tinh-da`. Từ khoá tìm ảnh (EN): Jupiter full disk Cassini
image.alt.en: Jupiter with its striped clouds
image.alt.vi: Sao Mộc với những dải mây kẻ sọc

#### option q3_saturn
correct: false
feedback.en: Saturn and its rings circle the Sun, very far from Earth.
feedback.vi: Sao Thổ và các vành của nó đi quanh Mặt Trời, rất xa Trái Đất.
label.en: Saturn
label.vi: Sao Thổ
image.brief: Dùng lại hình `explore_saturn` ở bài `he-mat-troi/cac-hanh-tinh-khong-lo`. Từ khoá tìm ảnh (EN): Saturn rings Cassini full view
image.alt.en: Saturn with its wide rings
image.alt.vi: Sao Thổ với những vành rộng

### q4
id: 28d6ce7a-8927-4380-9ead-7c7b41551acf
format: order_sequence
version: 1
dok: 2
prompt.en: Order these planets by the length of their year, shortest first.
prompt.vi: Em xếp các hành tinh theo độ dài một năm, từ ngắn nhất.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: Earth leaving its orbit in a straight line
image.alt.vi: Trái Đất rời quỹ đạo theo đường thẳng
answer: q4_mercury, q4_venus, q4_earth, q4_mars
hint.en: Think about which planets are closest to the Sun.
hint.vi: Em nghĩ xem hành tinh nào ở gần Mặt Trời nhất.
explanation_correct.en: Yes. Closer planets have shorter paths and move faster, so their years are shorter.
explanation_correct.vi: Đúng rồi. Hành tinh càng gần thì đường đi càng ngắn và đi càng nhanh, nên một năm càng ngắn.
explanation_wrong.en: Mercury, Venus, Earth, then Mars. The closer to the Sun, the shorter the year.
explanation_wrong.vi: Sao Thuỷ, Sao Kim, Trái Đất, rồi Sao Hoả. Càng gần Mặt Trời, một năm càng ngắn.
> K10: dựa trên đoạn năm ("gần Mặt Trời hơn thì kéo mạnh hơn, đi nhanh hơn") và đoạn một (một năm là một vòng quanh Mặt Trời). DOK 2: áp đoạn năm ("gần hơn, nhanh hơn") vào thứ tự các hành tinh đá bé đã học ở Discoverer *Hệ Mặt Trời* bài 5 (G5: bé chưa học thì gợi ý trỏ "gần Mặt Trời"). Bốn thẻ là ảnh NASA cùng kiểu (hành tinh thấy trọn trên nền đen); ba ảnh chép từ Discoverer *Hệ Mặt Trời* bài 5, designer cắt lại khoảng 1,19 trên 1 cho khung Scientist. Không có câu nào khác trong lượt dùng bốn ảnh này.
> [CẦN KIỂM] Chu kỳ quỹ đạo: Sao Thuỷ khoảng tám mươi tám ngày, Sao Kim khoảng hai trăm hai mươi lăm ngày, Trái Đất khoảng ba trăm sáu mươi lăm ngày, Sao Hoả khoảng sáu trăm tám mươi bảy ngày. Nguồn (chưa mở): NASA, "Planetary Fact Sheet", https://nssdc.gsfc.nasa.gov/planetary/factsheet/ (orbital period).

#### item q4_mercury
label.en: Mercury
label.vi: Sao Thuỷ
image.brief: Dùng lại hình `explore_mercury` ở bài `he-mat-troi/cac-hanh-tinh-da`. Từ khoá tìm ảnh (EN): Mercury planet MESSENGER full disk
image.alt.en: Grey, cratered Mercury
image.alt.vi: Sao Thuỷ xám đầy hố

#### item q4_venus
label.en: Venus
label.vi: Sao Kim
image.brief: Dùng lại hình `explore_venus` ở bài `he-mat-troi/cac-hanh-tinh-da`. Từ khoá tìm ảnh (EN): Venus planet clouds NASA full disk
image.alt.en: Venus covered in pale yellow clouds
image.alt.vi: Sao Kim phủ mây vàng nhạt

#### item q4_earth
label.en: Earth
label.vi: Trái Đất
image.brief: Dùng lại hình `arrange_earth` ở bài `he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat` (bản vuông của ảnh Trái Đất bài một). Từ khoá tìm ảnh (EN): whole Earth from space DSCOVR Americas
image.alt.en: The whole round Earth seen from space
image.alt.vi: Cả quả Trái Đất tròn nhìn từ vũ trụ

#### item q4_mars
label.en: Mars
label.vi: Sao Hoả
image.brief: Dùng lại hình `explore_mars` ở bài `he-mat-troi/cac-hanh-tinh-da`. Từ khoá tìm ảnh (EN): Mars planet full disk Hubble
image.alt.en: Red-orange Mars
image.alt.vi: Sao Hoả đỏ cam
> Ảnh `q4_earth` cũng là thẻ Chơi `arrange_earth` (cùng ảnh gốc bài 1): Chơi không nằm trong lượt, nên trong lượt ảnh này hiện một lần.

### q5
id: 6bda57a6-31d6-4cb0-8638-feeb3f0dbbe0
format: single_choice
version: 1
dok: 3
misconception: heavy_falls_faster
prompt.en: Mercury moves much faster than Earth. What is the best reason?
prompt.vi: Sao Thuỷ chạy nhanh hơn Trái Đất nhiều. Lý do nào đúng nhất?
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nhìn từ trên xuống, nền chàm sẫm: Mặt Trời vàng hoè ở giữa, hai dải quỹ đạo kem (một trong, một ngoài) không có hành tinh nào. Không mũi tên, không chữ.
image.alt.en: The Sun with two empty orbit paths
image.alt.vi: Mặt Trời với hai đường quỹ đạo trống
hint.en: Compare where Mercury and Earth are.
hint.vi: Em so xem Sao Thuỷ và Trái Đất ở đâu.
explanation_correct.en: Closer in, the Sun pulls harder, so Mercury must race to stay in orbit.
explanation_correct.vi: Ở gần, Mặt Trời kéo mạnh hơn, nên Sao Thuỷ phải lao thật nhanh mới giữ được quỹ đạo.
explanation_wrong.en: The answer is that it is closer, so the Sun's pull on it is stronger.
explanation_wrong.vi: Đáp án là nó ở gần hơn, nên lực kéo của Mặt Trời lên nó mạnh hơn.
> K10: dựa trên đoạn năm (hành tinh gần Mặt Trời hơn thì bị kéo mạnh hơn, đi nhanh hơn) và bài 2, đoạn bốn (vật nặng nhẹ rơi như nhau, bác lựa chọn `q5_lighter`). DOK 3: chọn lý do đúng nhất, nối đoạn năm (gần thì kéo mạnh, đi nhanh) với bài 2 (trọng lực làm vật nặng nhẹ chuyển động như nhau). Lựa chọn `q5_lighter` là ý sai `heavy_falls_faster` ở dạng mới: "vật nhẹ thì bị kéo đi nhanh hơn". Bốn lựa chọn cùng khung giấy cắt; hình câu hỏi app ẩn.
> [CẦN KIỂM] (1) Tốc độ trên quỹ đạo gần tròn chỉ phụ thuộc khối lượng Mặt Trời và khoảng cách, không phụ thuộc khối lượng hành tinh (khi hành tinh nhỏ hơn Mặt Trời rất nhiều). (2) Sao Thuỷ đi khoảng bốn mươi bảy ki-lô-mét mỗi giây, Trái Đất khoảng ba mươi. (3) Sao Thuỷ không có mặt trăng. Nguồn (chưa mở): NASA, "Mercury Fact Sheet", https://nssdc.gsfc.nasa.gov/planetary/factsheet/mercuryfact.html ; NASA Science, "Orbits and Kepler's Laws".

#### option q5_closer
correct: true
label.en: It is closer, where the Sun pulls harder
label.vi: Nó ở gần hơn, nơi Mặt Trời kéo mạnh hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng khung câu hỏi: trên dải trong là Sao Thuỷ nhỏ màu xám, trên dải ngoài là Trái Đất (bộ mảnh chung). Không mũi tên, không chữ. Bốn lựa chọn cùng khung.
image.alt.en: Mercury on the inner path, Earth on the outer
image.alt.vi: Sao Thuỷ ở đường trong, Trái Đất ở đường ngoài

#### option q5_lighter
correct: false
feedback.en: Gravity moves light and heavy things the same way. Mass does not set its speed.
feedback.vi: Trọng lực làm vật nhẹ và vật nặng chuyển động như nhau. Khối lượng không quyết định tốc độ của nó.
label.en: It has less mass than Earth
label.vi: Nó có khối lượng nhỏ hơn Trái Đất
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng nền chàm, không dải quỹ đạo: Sao Thuỷ xám nhỏ đặt cạnh Trái Đất to hơn hẳn, để so cỡ. Không mũi tên, không chữ.
image.alt.en: Small Mercury next to a bigger Earth
image.alt.vi: Sao Thuỷ nhỏ bên cạnh Trái Đất to hơn

#### option q5_hotter
correct: false
feedback.en: Heat does not push a planet along its orbit.
feedback.vi: Hơi nóng không đẩy hành tinh đi trên quỹ đạo.
label.en: It is hotter than Earth
label.vi: Nó nóng hơn Trái Đất
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng nền chàm: Sao Thuỷ phủ lớp giấy cam đỏ như đang nóng rực, có quầng cam nhạt. Không mũi tên, không chữ, không lửa.
image.alt.en: Mercury glowing orange with heat
image.alt.vi: Sao Thuỷ nóng rực màu cam

#### option q5_no_moon
correct: false
feedback.en: A moon does not slow a planet down on its orbit.
feedback.vi: Có mặt trăng hay không cũng không làm hành tinh đi chậm lại.
label.en: It has no moon
label.vi: Nó không có mặt trăng
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng nền chàm: Sao Thuỷ xám nhỏ đứng một mình, bên cạnh là Trái Đất với Mặt Trăng nhỏ đi kèm. Không mũi tên, không chữ.
image.alt.en: Mercury alone, Earth with its Moon
image.alt.vi: Sao Thuỷ một mình, Trái Đất có Mặt Trăng

### q6
id: 4fc76966-4c54-4309-902e-46241e907f97
format: true_false
version: 1
dok: 3
misconception: gravity_one_way
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: The Sun pulls on Earth, but Earth does not pull on the Sun.
statement.vi: Mặt Trời kéo Trái Đất, nhưng Trái Đất không kéo Mặt Trời.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Earth's path bending around the Sun
image.alt.vi: Đường đi của Trái Đất uốn cong quanh Mặt Trời
hint.en: Think of a tug-of-war rope. Does it pull one way only?
hint.vi: Em nghĩ tới sợi dây kéo co. Nó chỉ kéo về một phía thôi sao?
explanation_correct.en: Both pull. The Sun hardly moves because it has far more mass than Earth.
explanation_correct.vi: Cả hai đều kéo. Mặt Trời gần như không nhúc nhích vì nó có khối lượng lớn hơn Trái Đất rất nhiều.
explanation_wrong.en: They pull each other, but the Sun has more mass, so it hardly moves.
explanation_wrong.vi: Hai bên kéo lẫn nhau, nhưng Mặt Trời có khối lượng lớn hơn nhiều, nên gần như không dời chỗ.
feedback_true.en: Earth has mass, and everything with mass pulls on other things.
feedback_true.vi: Trái Đất có khối lượng, mà mọi vật có khối lượng đều kéo vật khác.
> K10: dựa trên đoạn bốn ("Earth pulls the Sun too, but the Sun has far more mass") và w1 (mọi vật đều kéo mọi vật khác). DOK 3: bắt lỗi lời Na (ý sai `gravity_one_way`), nối bài 2 (mọi vật có khối lượng đều kéo, câu w1) với đoạn bốn. Gợi ý hỏi ngược để bé tự suy. `explanation_correct` hai câu, sáu và chín từ, đứng một mình được (thẻ ôn). Hình câu hỏi hiện (câu `true_false`), lần duy nhất trong lượt.
> [CẦN KIỂM] Lực hút giữa Trái Đất và Mặt Trời bằng nhau về độ lớn (định luật ba Niu-tơn); Mặt Trời chỉ lắc rất nhẹ quanh khối tâm chung. Nguồn (chưa mở): NASA Space Place, "What Is Gravity?"; NASA Science, "Orbits and Kepler's Laws".

## Câu hỏi mở

> Câu "Vì sao…" (DOK 3), nối ý chính một (tốc độ) và hai (lực kéo uốn đường đi) vào Mặt Trăng (ý chính ba). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: f63cfe80-0836-48f0-8086-b2c2c160f70b
type: open_response
version: 1
dok: 3
prompt.en: Earth's gravity pulls on the Moon. Why does the Moon not fall onto Earth?
prompt.vi: Trọng lực Trái Đất kéo Mặt Trăng. Vì sao Mặt Trăng không rơi xuống Trái Đất?
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền vũ trụ chàm sẫm: Trái Đất (bộ mảnh chung) ở giữa, một dải quỹ đạo kem quanh Trái Đất, Mặt Trăng xám nhỏ với ba bản mờ trên dải. Không mũi tên, không chữ, không dấu hỏi.
image.alt.en: The Moon moving on its path around Earth
image.alt.vi: Mặt Trăng đi trên đường quanh Trái Đất
hints.1.en: Think about the ball swinging on a string.
hints.1.vi: Em nghĩ tới quả bóng buộc dây đang quay.
hints.2.en: Think about how the Moon is moving all the time.
hints.2.vi: Em nghĩ xem Mặt Trăng lúc nào cũng chuyển động thế nào.
sample.en: Earth's gravity does pull the Moon. But the Moon moves sideways very fast. So it keeps falling around Earth, not onto it.
sample.vi: Trọng lực Trái Đất có kéo Mặt Trăng. Nhưng Mặt Trăng lao ngang rất nhanh. Vì vậy nó cứ rơi vòng quanh Trái Đất, chứ không rơi xuống.
> K10: dựa trên đoạn bốn (rơi về Mặt Trời nhưng lao ngang nên cứ trượt qua) và đoạn năm (trọng lực giữ Mặt Trăng trên quỹ đạo). Câu hỏi mười bốn từ (hai câu: sáu và tám); câu mẫu hai mươi hai từ (giới hạn bốn mươi). [CẦN KIỂM] Mặt Trăng đi trên quỹ đạo khoảng một ki-lô-mét mỗi giây. Nguồn (chưa mở): NASA, "Moon Fact Sheet" (mean orbital velocity). Chữ cho trẻ không nói số.

#### point open_pull
text.en: Earth's gravity pulls the Moon
text.vi: Trọng lực Trái Đất kéo Mặt Trăng

#### point open_sideways
text.en: The Moon moves sideways fast
text.vi: Mặt Trăng lao ngang rất nhanh

#### point open_around
text.en: It falls around, not onto
text.vi: Nó rơi vòng quanh, không rơi xuống

## Từ vựng

> Ba từ core (orbit, straight, galaxy; Scientist ba tới năm), một từ thêm (Milky Way). Bốn từ, trong khoảng bốn tới tám. Cả bốn in đậm một lần ở phần Đọc. Bỏ `path` (SK-133, id `a85f89ce-a462-4757-b425-9b6a5e09ad9e`) để K14 còn bốn theo máy. `orbit` đã là từ core Discoverer *Hệ Mặt Trời* bài 2; ở đây là từ core lần nữa vì bài dạy **vì sao** có quỹ đạo (Scientist được nhắc lại từ cũ ở mức sâu hơn).

### orbit
id: abd96ec1-a388-41c6-90c4-95f02628c1a1
tier: core
term.en: orbit
term.vi: quỹ đạo
example.en: The Moon takes about a month to go once around its orbit.
example.vi: Mặt Trăng mất khoảng một tháng để đi hết một vòng quỹ đạo.
image.brief: Dùng lại hình `q1_orbit`.
image.alt.en: A small planet on a loop around the Sun
image.alt.vi: Một hành tinh nhỏ trên vòng quanh Mặt Trời

### straight
id: d72c932b-30ad-4a7e-8516-52aa02236e24
tier: core
term.en: straight
term.vi: thẳng
example.en: With no pull, a moving ball goes in a straight line.
example.vi: Không có lực kéo, quả bóng đang bay sẽ đi theo đường thẳng.
image.brief: Dùng lại hình `read_think_straight`.
image.alt.en: A ball moving off in a straight line
image.alt.vi: Quả bóng bay ra theo một đường thẳng

### galaxy
id: 6004dc32-7cdd-4d52-81d2-451ca07ff130
tier: core
term.en: galaxy
term.vi: thiên hà
example.en: Our galaxy holds billions of stars.
example.vi: Thiên hà của chúng ta có hàng tỉ ngôi sao.
image.brief: Dùng lại hình `q1_galaxy`.
image.alt.en: A spiral of stars with a bright middle
image.alt.vi: Một vòng xoắn đầy sao có lõi sáng
> [CẦN KIỂM] Dải Ngân Hà có khoảng một trăm tới bốn trăm tỉ ngôi sao. Nguồn (chưa mở): NASA Science, "Milky Way Galaxy".

### milky_way
id: 5151952b-c011-4e71-9682-aea49de7331f
tier: extra
term.en: Milky Way
term.vi: dải Ngân Hà
example.en: On a dark night, the Milky Way looks like a misty band of light.
example.vi: Vào đêm tối trời, dải Ngân Hà trông như một dải sáng mờ như sương.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: The bright middle of the Milky Way at night
image.alt.vi: Vùng giữa sáng rực của dải Ngân Hà ban đêm
> Dạng in đậm ở đoạn năm là `**Milky Way**{milky_way}`.

## Thưởng

### galactic_year
id: 914fb677-73d9-4cbb-a552-658361f3be02
set: solar_system
rarity: common
name.en: The galactic year
name.vi: Năm thiên hà
tag.en: The Sun's very long trip
tag.vi: Chuyến đi rất dài của Mặt Trời
fact.en: The Sun takes about 230 million years to go once around our galaxy!
fact.vi: Mặt Trời mất khoảng hai trăm ba mươi triệu năm để đi hết một vòng quanh thiên hà của ta!
image.brief: [hình vẽ] Giấy cắt style E (SK-102), thẻ vuông: một thiên hà xoắn ốc nhìn từ trên xuống bằng nhiều lớp giấy tím nhạt, kem, chàm, lõi vàng nhạt; trên một cánh xoắn, cách lõi khoảng hai phần ba bán kính, có một chấm vàng hoè nhỏ có quầng (Mặt Trời) và một dải quỹ đạo kem mảnh rất nhạt vòng quanh lõi đi qua chấm đó. Khác `q1_galaxy` (có chấm Mặt Trời và dải quỹ đạo). Không mũi tên, không chữ, không số.
image.alt.en: A spiral galaxy with the Sun far from its centre
image.alt.vi: Thiên hà xoắn ốc, Mặt Trời ở xa tâm
> [CẦN KIỂM] Mặt Trời mất khoảng hai trăm hai mươi lăm tới hai trăm năm mươi triệu năm cho một vòng quanh tâm dải Ngân Hà; Mặt Trời cách tâm khoảng hai mươi sáu nghìn năm ánh sáng (khoảng hai phần ba bán kính đĩa sáng). Nguồn (chưa mở): NASA Science, "Milky Way Galaxy"; NASA Space Place, "What Is a Galaxy?". `fact` không trùng chữ đoạn năm (đoạn năm chỉ nói Mặt Trời đi quanh tâm, không nói thời gian).

## Ghi chú cho hoạ sĩ

- **Ngoại lệ Trái Đất từ vũ trụ:** `read_p1`, `read_p3`, `read_p4`, `q5_closer`, `q5_lighter`, `q5_no_moon`, hình câu hỏi mở vẽ Trái Đất theo bộ mảnh chung của Discoverer #7. Ảnh thật Trái Đất (`arrange_earth`, `q4_earth`) mượn từ bài 1, không thấy vùng Đông Nam Á.
- **Giấy cắt style E, không mũi tên, không chữ, không số.** Chuyển động vẽ bằng nhiều bản nối nhau (bản trước mờ hơn); đường "sẽ đi nếu không có lực kéo" ở `read_p4` là một vệt thẳng rất mờ, không phải mũi tên.
- **Chuỗi, cặp cùng cảnh (luật khung 8):** `read_p3` và `read_p4` cùng khung, cùng cỡ vật (cặp "không kéo" và "có kéo"); ba lựa chọn Dừng lại nghĩ cùng khung với `read_p2`; bốn lựa chọn q2 cùng khung; bốn thẻ q1 cùng nền; bốn lựa chọn q5 cùng nền với hình câu hỏi q5.
- **Ảnh thật cần tìm mới: hai** (`read_p5` lõi Ngân Hà, cắt thêm bản vuông cho thẻ Chơi `arrange_centre`; `arrange_craft` tàu vũ trụ quanh Mặt Trăng). Năm ảnh hành tinh (`q3_jupiter`, `q3_saturn`, `q4_mercury`, `q4_venus`, `q4_mars`) dùng lại ảnh Discoverer *Hệ Mặt Trời* bài 5, 6 (designer 02/12 lượt 6 chép mục vào file chọn ảnh, cắt lại cho khung Scientist).
- **Ảnh mượn từ bài 1, 2 (không tìm mới):** `arrange_sun`, `arrange_moon` (bài 2), `read_p5` Trái Đất (bài 1), `read_p2` (bài 2, câu w1), `q1_force`, `q1_mass` (bài 2, thẻ q1 mới thay `q1_horizon`, `q1_shadow`; hai hình giấy cắt cũ của hai thẻ đó bỏ). Hình vẽ mới giảm hai (từ hai mươi lăm xuống hai mươi ba).
- **Hình vẽ mới (giấy cắt): hai mươi lăm** (`read_p1` tới `read_p4`; ba `think`; nền `background_image` Chơi; bốn thẻ q1; bốn lựa chọn q2; hình câu q5 và bốn lựa chọn q5; hình câu hỏi mở; thẻ thưởng).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu w2 (hiện), hình câu q3 (ẩn) | 3 |
| `read_p2` | đoạn hai, hình câu q2 (ẩn) | 2 |
| `read_p3` | đoạn ba, hình câu q4 (ẩn nếu app ẩn hình câu `order_sequence`; nếu hiện thì vẫn một lần trong lượt) | 2 |
| `read_p4` | đoạn bốn, hình câu q1 (ẩn), hình câu q6 (hiện) | 3 |
| `read_p5` | đoạn năm, thẻ Chơi `arrange_centre`, từ `milky_way` | 3 |
| `read_think_straight` | Dừng lại nghĩ, từ `straight` | 2 |
| `q1_orbit`, `q1_galaxy` | thẻ từ q1, từ vựng cùng tên | 2 mỗi ảnh |
| `arrange_moon`, `arrange_sun` (ảnh gốc bài 2) | thẻ Chơi, lựa chọn q3 | 2 mỗi ảnh |
| `read_p5` bài 1 (Trái Đất, bản vuông `arrange_earth` bài 2) | thẻ Chơi `arrange_earth`, thẻ `q4_earth` | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: `read_p2` bài 2 (w1), `read_p1` (w2), bốn thẻ q1, bốn lựa chọn q2, bốn lựa chọn q3, bốn thẻ q4, bốn lựa chọn q5, `read_p4` (q6). Không ảnh nào hiện hai lần; không ảnh nào vừa là lựa chọn vừa là thẻ (ảnh Mặt Trăng, Mặt Trời là lựa chọn q3 và thẻ Chơi, Chơi không thuộc lượt).

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` ×2 (w1 `recall_from.lesson` bài 2: chạy `ids` cho bài 2 trước; w2 `prior_knowledge`). Đọc: `read_passage` (`read`, năm đoạn, `stop.after: 2`, ba `think`, không `fact`, bốn từ in đậm: orbit, straight, galaxy, `**Milky Way**{milky_way}`), `word_list` (`new_words`, ba từ core; không còn khối từ `path`). Chơi: `arrange_board` `stack` (năm ô, `fixed: arrange_s1`, bốn thẻ bé đặt, có `background_image`, không nhãn tầng). Không có `## Thí nghiệm`. Quiz: `fill_blank_bank`, `single_choice` ×2, `multi_choice` (bốn lựa chọn, một đúng), `order_sequence` (bốn thẻ), `true_false` lời Na. DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `galactic_year`.
- **Tham chiếu:** `misconception: heavy_falls_faster` (q5, key của bài 2), `gravity_one_way` (q6) → `_topic.md` (thêm 02/12, `id` trống). Ảnh mượn: bài 1 `read_p5`; bài 2 `read_p2`, `arrange_sun`, `arrange_moon`.
- **SK-133 (08/12):** `q1` `version` 1 → 2 (hai thẻ nhiễu `horizon`, `shadow` thành `force`, `mass`, mượn ảnh bài 2). `path` bỏ khỏi từ vựng. Chữ `w1` đổi theo bài 2 mới (ý, đáp án giữ). Ảnh thẻ `q1_force`, `q1_mass` ở đây dùng lại ảnh bài 2 nên bộ thẻ q1 gồm hai ảnh giấy cắt và hai ảnh thật.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 40 · 36 · 42 · 43 · 46 = 207; ký tự EN dài nhất khoảng 245 (đoạn năm), VI dài nhất khoảng 250 (đoạn năm); câu Dừng lại nghĩ 10; câu hỏi mở 14; câu mẫu 22; ý dài nhất 5. Câu EN dài nhất trong Đọc mười hai từ; ngoài Đọc có câu mười ba từ (câu thứ hai `explanation_correct` q4; câu `feedback` của `q2_pull_only`).
- **Giọng đọc:** VI không chữ số; nghe thử "ba mươi ki-lô-mét", "hai trăm ba mươi triệu năm", "dải Ngân Hà", "Sao Thuỷ". EN nghe thử "230 million", "Milky Way", "spacecraft", "galaxy".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** orbit, path, straight (đã có ở Flyers), galaxy, Milky Way, inwards, sideways, spacecraft, snaps, Mercury, Venus, Jupiter, Saturn, Mars, kilometres, steady.
