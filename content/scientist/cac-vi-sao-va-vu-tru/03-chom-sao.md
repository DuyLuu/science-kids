---
id: 78dd8f80-bf29-4ad2-96a7-56a392a555b7
topic: cac-vi-sao-va-vu-tru
slug: chom-sao
order: 3
stage: core
est_minutes: 14
sensitive: false
archived: false
ai_draft: true
thinking_tool: feedback_loop
---

## Tiêu đề
en: Constellations and the turning night sky
vi: Chòm sao và bầu trời đêm đổi theo mùa
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json`.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-103, ngày 03/12/2026. Mọi dòng `id:` để trống; dev chạy `ids`.
> SK-130 (07/12): viết lại theo K1–K16, nháp AI, chưa người duyệt.

## Mục tiêu
en: I can explain what constellations are and why the night sky changes.
vi: Em giải thích được chòm sao là gì và vì sao bầu trời đêm thay đổi.
> G1–G5: bài nói về bầu trời đêm ở mọi nơi. Ví dụ chính là chòm Lạp Hộ (thấy được từ gần như mọi nơi trên Trái Đất) và bảy sao Bắc Đẩu (nửa phía bắc); câu "nhìn từ nửa phía bắc" đứng cạnh để bé ở nửa phía nam không thấy sai. Tìm hướng bằng sao Bắc Cực (G3, đổi tên bài ở SK-100): SK-130 bỏ mệnh đề "travellers used it to find north" khỏi đoạn hai để đoạn chỉ còn một ý; đoạn hai vẫn nói "from the north" cho nửa phía bắc, bé ở nửa phía nam không thấy sai vì câu chỉ nói về nửa bắc.
> Không dạy: thần thoại về chòm sao (G5, không một nền văn hoá duy nhất), hoàng đạo, chiêm tinh, năm ánh sáng (bài 6), tuế sai (chỉ ở `fact`).

## Ý chính
1.en: People join stars into pictures, like a dot-to-dot game.
1.vi: Người ta nối các sao thành hình, như trò nối các chấm.
2.en: Stars that look close together can be very far apart.
2.vi: Những ngôi sao trông gần nhau có thể ở cách nhau rất xa.
3.en: Earth moves around the Sun, so each season shows different stars.
3.vi: Trái Đất đi quanh Mặt Trời, nên mỗi mùa ta thấy những ngôi sao khác nhau.
> Từ cụ thể tới trừu tượng: hình sao người ta nối → hình đó chỉ là góc nhìn từ Trái Đất → vì sao bầu trời đổi theo mùa. Câu EN mười · mười · mười một từ; không thuật ngữ mới trong cả ba ý (bản cũ: 13 · 13 · 13 từ, ý một dạng "X là Y" với "constellation").
> K1–K16 (SK-130, 07/12): bậc viết lại chữ (trượt bốn tiêu chí nặng K3, K4, K5, K8); trước trượt 11/16 (K2 K3 K4 K5 K6 K8 K9 K12 K13 K15 K16) → sau 0/16; K14 = 3 (constellation, North Star, glare; máy trước lô: 3); `pattern` khôi phục làm từ thường `tier: extra` (không tính K14).
> Ghép ý chính với câu đầu đoạn (đếm tay theo luật 6.2, máy kiểm bằng `validate --key-points`): ý một ↔ đoạn một "Have you ever joined dots to make a picture?" (join, picture, dot: 3; đoạn khác chỉ chung star: 1); ý hai ↔ đoạn ba "Street lamps in a row look close together from far away." (look, close, together, far: 4); ý ba ↔ đoạn bốn "Why do we see different stars in different seasons?" (star, season, different: 3; câu đầu đoạn năm chỉ chung earth: 1). Đoạn hai (bầu trời quay trong đêm) và năm (chòm Lạp Hộ qua một năm) không ghép ý chính. Ý chính soạn sau câu đầu đoạn.

## Khởi động

> Hai câu, khác dạng: w1 `true_false` ôn Scientist #1 bài 7 (sao như di chuyển trong đêm vì Trái Đất tự quay; nền cho đoạn hai), w2 `single_choice` ôn bài 2 (màu sao nóng nhất). DOK một. w1 đáp án Đúng.

### w1
id: 6282a14d-aea5-4d5a-a4c0-26814c2a580b
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi-va-trong-luc/mat-troi-o-giua
prompt.en: Stars seem to move across the night sky because Earth spins.
prompt.vi: Các ngôi sao như di chuyển ngang trời đêm vì Trái Đất tự quay.
image.brief: Dùng lại hình `read_p1` ở bài `he-mat-troi-va-trong-luc/mat-troi-o-giua`. Từ khoá tìm ảnh (EN): star trails long exposure night sky
image.alt.en: Stars drawing curved trails across the night sky
image.alt.vi: Các vì sao vẽ thành những vệt cong trên trời đêm
answer: true
hint.en: Think about why the Sun seems to cross the sky each day.
hint.vi: Em nghĩ xem vì sao mỗi ngày Mặt Trời như đi ngang bầu trời.
explanation_correct.en: Yes. Earth spins, so the whole sky seems to turn around us.
explanation_correct.vi: Đúng rồi. Trái Đất tự quay, nên cả bầu trời như quay quanh ta.
explanation_wrong.en: It is true. The stars stay put. Earth's spin makes them seem to move.
explanation_wrong.vi: Câu này đúng. Các ngôi sao đứng yên. Trái Đất tự quay làm chúng như di chuyển.
feedback_false.en: The stars only seem to move. It is Earth that turns.
feedback_false.vi: Các ngôi sao chỉ như đang di chuyển. Chính Trái Đất mới quay.
> "The stars stay put" là cách nói cho trẻ trong một đêm (sao có chuyển động riêng rất chậm, không thấy được).

### w2
id: 3e312ea4-2910-4bc7-91e9-b80298812b14
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cac-vi-sao-va-vu-tru/sao-co-nhieu-mau
prompt.en: What colour are the hottest stars?
prompt.vi: Những ngôi sao nóng nhất có màu gì?
image.brief: Dùng lại hình `read_p3` ở bài `cac-vi-sao-va-vu-tru/sao-co-nhieu-mau`. Từ khoá tìm ảnh (EN): Omega Centauri Hubble colourful stars
image.alt.en: Crowded stars of many colours: red, yellow, white and blue
image.alt.vi: Rất nhiều ngôi sao nhiều màu: đỏ, vàng, trắng và xanh lam
hint.en: Think of lava, then imagine something even hotter.
hint.vi: Em nghĩ tới dung nham, rồi tưởng tượng một thứ còn nóng hơn nữa.
explanation_correct.en: Yes. Blue is the hottest glow, hotter than white, yellow and red.
explanation_correct.vi: Đúng rồi. Màu xanh lam là ánh sáng nóng nhất, nóng hơn trắng, vàng và đỏ.
explanation_wrong.en: The answer is blue. Red stars are the coolest, blue the hottest.
explanation_wrong.vi: Đáp án là xanh lam. Sao đỏ nguội nhất, sao xanh lam nóng nhất.
> Bốn lựa chọn mượn bốn lựa chọn câu q3 bài 2 (cùng khung tròn có đồi, khác bài nên không trùng lượt). Hình câu hỏi app ẩn.

#### option w2_blue
correct: true
label.en: Blue
label.vi: Xanh lam
image.brief: Dùng lại hình `q3_blue` ở bài `cac-vi-sao-va-vu-tru/sao-co-nhieu-mau`.
image.alt.en: A blue star above a dark hill
image.alt.vi: Một sao xanh lam trên ngọn đồi tối

#### option w2_red
correct: false
feedback.en: Red stars are the coolest stars, like lava that is cooling down.
feedback.vi: Sao đỏ là sao nguội nhất, như dung nham đang nguội dần.
label.en: Red
label.vi: Đỏ
image.brief: Dùng lại hình `q3_red` ở bài `cac-vi-sao-va-vu-tru/sao-co-nhieu-mau`.
image.alt.en: A red star above a dark hill
image.alt.vi: Một sao đỏ trên ngọn đồi tối

#### option w2_white
correct: false
feedback.en: White stars are very hot, but one colour is hotter still.
feedback.vi: Sao trắng rất nóng, nhưng còn một màu nóng hơn nữa.
label.en: White
label.vi: Trắng
image.brief: Dùng lại hình `q3_white` ở bài `cac-vi-sao-va-vu-tru/sao-co-nhieu-mau`.
image.alt.en: A white star above a dark hill
image.alt.vi: Một sao trắng trên ngọn đồi tối

#### option w2_orange
correct: false
feedback.en: Orange stars are cooler than the yellow-white Sun.
feedback.vi: Sao cam nguội hơn Mặt Trời trắng vàng.
label.en: Orange
label.vi: Cam
image.brief: Dùng lại hình `q3_orange` ở bài `cac-vi-sao-va-vu-tru/sao-co-nhieu-mau`.
image.alt.en: An orange star above a dark hill
image.alt.vi: Một sao cam trên ngọn đồi tối

## Đọc

> Câu hỏi trục: Why does the night sky look different through the year? · Vì sao bầu trời đêm trông khác nhau qua các mùa?
> Năm đoạn, hai trăm ba mươi từ EN (đếm tay 07/12: bốn mươi bốn, năm mươi mốt, bốn mươi lăm, bốn mươi bốn, bốn mươi sáu), mỗi câu tối đa mười hai từ (không câu nào 13–15 từ). Ký tự EN (bỏ `**`, `{key}`, đếm tay, ±3): khoảng 241 · 249 · 245 · 233 · 248, dài nhất đoạn hai khoảng hai trăm bốn mươi chín. VI khoảng 239 · 245 · 252 · 253 · 255, dài nhất đoạn năm khoảng hai trăm năm mươi lăm. Dưới trần mới (EN ≈ ≤ 260, VI ≈ ≤ 260, SK-129); cần `SK102 fit` đoạn ba, bốn, năm bật VI. Máy đếm lại.
> Mạch kể: bé từng nối chấm thành hình; người ta nối sao thành chòm sao (một) → trời đêm như quay vì Trái Đất tự quay, sao Bắc Cực gần như đứng yên (hai) → sao trong chòm trông gần nhưng ở xa gần khác nhau, như hàng đèn đường (ba) → vì sao mỗi mùa thấy sao khác: đi vòng quanh cây đèn, Trái Đất đi quanh Mặt Trời (bốn) → chòm Lạp Hộ qua một năm; bầu trời buổi tối đổi cả năm (năm, trả lời câu hỏi trục).
> Từ nối giữa các đoạn: "Why" (bốn), "Let us follow" (năm), "So" (đầu câu cuối đoạn năm); trong đoạn: "like" (một, hai, ba), "so" (hai), "As" (bốn). Câu hỏi dẫn: đoạn một "Have you ever joined dots to make a picture?" và đoạn bốn "Why do we see different stars in different seasons?".
> Dừng lại nghĩ sau đoạn bốn: mỗi đêm một ngôi sao mọc sớm hơn một chút thì qua nhiều tháng sẽ ra sao; đoạn năm trả lời. Không chấm (D6).
> Từ in đậm: constellation (đoạn một), North Star (đoạn hai), glare (đoạn năm, sau lời tả "the Sun's bright light hides it"). Bỏ in đậm: pattern.
> SK-130: bỏ "eighty-eight constellations" và "travellers used it to find north" (đoạn một, hai mỗi đoạn một ý và một số); bỏ "From another star, Orion would look completely different" (không phục vụ câu hỏi nào); đoạn ba mở bằng hàng đèn đường (so sánh K4, nối bài 2); đoạn bốn dùng cây đèn (so sánh K4).
> Hình: ba ảnh thật (bảy sao Bắc Đẩu, vệt sao mọc, chòm Lạp Hộ lúc chạng vạng) và hai sơ đồ giấy cắt (sao ở xa gần khác nhau; Trái Đất trên quỹ đạo).

### read
id: 4396dd7f-0510-41a8-bfae-60862210dc9e
type: read_passage
version: 1
stop.after: 4
stop.question.en: A star rises a little earlier each night. What happens over many months?
stop.question.vi: Mỗi đêm một ngôi sao mọc sớm hơn một chút. Qua nhiều tháng thì sao?

#### paragraph read_p1
text.en: Have you ever joined dots to make a picture? Long ago, people did this with bright stars. A star picture is called a **constellation**{constellation}. Different peoples saw different pictures. The same seven stars look like a ladle to some people. Others see a plough.
text.vi: Em đã bao giờ nối các chấm để thành một bức hình chưa? Từ xa xưa, người ta cũng làm vậy với các sao sáng. Một hình sao như thế gọi là chòm sao. Mỗi nơi thấy một hình khác. Cùng bảy ngôi sao, có người thấy cái gáo. Người khác thấy cái cày.
image.brief: [ảnh] Bảy sao Bắc Đẩu (Big Dipper) trên cồn cát và núi tối (Vườn quốc gia Great Sand Dunes, NPS, phạm vi công cộng), thấy rõ hình cái gáo; không người, không nhà, không đèn, không chữ, **không nét nối sao vẽ thêm**, không nhãn tên sao. Từ khoá tìm ảnh (EN): Big Dipper Great Sand Dunes night sky
image.alt.en: Seven bright stars shaped like a ladle over dunes
image.alt.vi: Bảy ngôi sao sáng xếp thành hình cái gáo trên đồi cát
> [CẦN KIỂM] Bảy sao Bắc Đẩu được nhiều dân tộc thấy thành cái gáo, cái cày (Anh), đuôi con gấu (chòm Đại Hùng; SK-130 bỏ câu "đuôi con gấu" cho đoạn ngắn lại). Nguồn (chưa mở): IAU, "The Constellations", https://www.iau.org/public/themes/constellations/ ; NASA Space Place, "What Are Constellations?". Tiếng Việt gọi là "Bắc Đẩu" (đẩu là cái gáo); chữ cho trẻ không nói để giữ hai bản cùng nội dung.
> [CẦN KIỂM] So sánh mới: nối các chấm thành hình (trò nối chấm) giống người xưa nối sao thành chòm sao. Đúng ở điểm "ta tự nối, hình không có sẵn"; khác ở chỗ ta không vẽ nét lên trời. Nguồn: NASA Space Place, "What Are Constellations?" (chưa mở).
> Câu đầu đoạn là câu hỏi quen (K1, K5), có sẵn "join, picture, dot" của ý chính một. Tên "constellation" đứng sau lời tả "joined dots to make a picture … with bright stars" (K3). Một ý: chòm sao là hình ta nối từ sao. Câu sự kiện mới / câu đỡ: 3 / 3. Một con số ("seven"); bỏ "eighty-eight" (K16).

#### paragraph read_p2
text.en: Stars seem to move across the sky in one night. They rise in the east and set in the west. Earth spins like a roundabout, so the sky seems to turn. Seen from the north, the whole sky turns around one star. It hardly moves. We call it the **North Star**{north_star}.
text.vi: Các ngôi sao như di chuyển ngang trời trong một đêm. Chúng mọc ở phía đông và lặn ở phía tây. Trái Đất tự quay như đu quay, nên trời như quay theo. Nhìn từ nửa phía bắc, cả bầu trời quay quanh một ngôi sao. Sao ấy gần như đứng yên. Ta gọi nó là sao Bắc Cực.
image.brief: [ảnh] Ảnh phơi sáng lâu "Star stack" (Commons, Youniverse Multiverse, CC0): vệt sao đồng tâm quanh một điểm gần như đứng yên trong khung (sao Bắc Cực), ngọn cây tối ở đáy; **khác** ảnh vệt sao `read_p1` của Scientist #1 bài 7. Không người, không chữ. Từ khoá tìm ảnh (EN): circumpolar star trails Polaris
image.alt.en: Star trails circling one still star above treetops
image.alt.vi: Vệt sao xoay vòng quanh một ngôi sao đứng yên trên ngọn cây
fact.en: The North Star will change one day. In about twelve thousand years, Vega will take its place!
fact.vi: Sao Bắc Cực rồi sẽ đổi. Khoảng mười hai nghìn năm nữa, sao Chức Nữ sẽ thế chỗ!
> [CẦN KIỂM] (1) Polaris nằm gần cực bắc của bầu trời (cách khoảng dưới một độ), nên gần như đứng yên khi nhìn từ nửa phía bắc. (2) Do trục Trái Đất lắc chậm (tuế sai), khoảng năm mười bốn nghìn sau Công nguyên sao Vega (Chức Nữ) sẽ gần cực bắc bầu trời. Nguồn (chưa mở): NASA Space Place, "What Is the North Star?" ; NASA Science, "Polaris". Câu "sao mọc ở đông, lặn ở tây vì Trái Đất tự quay" nhắc Scientist #1 bài 7 (không dạy lại). Nửa phía nam: bầu trời quay quanh một vùng tối không có sao sáng; chữ cho trẻ không nói để giữ đoạn ngắn.
> Giọng đọc: nghe thử "Chức Nữ" (tên Việt của Vega, giữ cho bản VI dễ đọc; bản EN là "Vega").
> [CẦN KIỂM] So sánh mới: Trái Đất tự quay như cái đu quay (vòng quay trong công viên), nên bầu trời như quay theo (người ngồi trên đu quay thấy cảnh xung quanh quay quanh mình). Đúng ở điểm "ta quay nên cảnh như quay ngược lại"; khác ở chỗ Trái Đất quay một vòng mất một ngày. Nguồn: NASA Space Place, "Why Do Stars Move?" (chưa mở).
> Đoạn hai bỏ "Polaris" ở câu (tên riêng chỉ còn ở lời đọc thẻ nếu cần) và "travellers used it to find north"; `fact` đổi theo (bỏ "Polaris"). Câu đầu là điều bé tự thấy (K1, nhắc Scientist #1 bài 7). Một ý: bầu trời như quay trong một đêm. Câu sự kiện mới / câu đỡ: 3 / 3. Đoạn không ghép ý chính.

#### paragraph read_p3
text.en: Street lamps in a row look close together from far away. In fact, some are much farther behind than others. The stars of a constellation are the same. In Orion, Rigel is much farther from us than Betelgeuse. They only line up when seen from Earth.
text.vi: Những cột đèn đường xếp thành hàng trông gần nhau khi nhìn từ xa. Thật ra, có cột ở xa phía sau cột khác nhiều. Các sao trong chòm sao cũng vậy. Trong chòm Lạp Hộ, sao Ri-gen ở xa ta hơn sao Bê-tên-giơ nhiều. Chúng chỉ xếp hàng khi nhìn từ Trái Đất.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung ngang hai phần, nền vũ trụ chàm. Phần trái (nhìn từ Trái Đất): bảy chấm sao giấy (một đỏ cam ở trên trái, một trắng xanh ở dưới phải, ba chấm thẳng hàng ở giữa, hai chấm khác) nối nhau bằng dải giấy kem mảnh rất nhạt thành hình đồng hồ cát. Phần phải (nhìn ngang): cùng bảy chấm sao nằm rải ở những khoảng cách rất khác nhau, gần xa không đều, Trái Đất nhỏ (bộ mảnh chung của Discoverer #7) ở mép trái; không dải nối. Không mũi tên, không chữ, không số, không hình người, không hình thợ săn. Từ khoá tìm ảnh (EN): constellation stars different distances diagram
image.alt.en: Orion's stars from Earth, and the same stars side-on
image.alt.vi: Các sao Lạp Hộ nhìn từ Trái Đất, và nhìn ngang
> [CẦN KIỂM] Betelgeuse cách khoảng năm trăm năm mươi năm ánh sáng, Rigel khoảng tám trăm sáu mươi năm ánh sáng; ba sao thắt lưng từ khoảng một nghìn hai trăm tới hai nghìn năm ánh sáng. Nguồn (chưa mở): NASA Science, "Orion"; ESA Hipparcos. Chữ cho trẻ không nói số. Đoạn ba bác ý sai `constellation_stars_close`; thí nghiệm "Chòm sao bằng cốc" cho bé thấy tận mắt.
> [CẦN KIỂM] So sánh mới: hàng đèn đường trông gần nhau khi nhìn từ xa, nhưng thật ra có cột ở xa hơn cột khác (cùng một cách nhìn "dồn" nhiều khoảng cách vào một hình). Đúng ở điểm "trông gần, thật xa"; khác ở chỗ các cột đèn nằm trên một đường thẳng còn các sao rải khắp không gian. Nguồn: NASA Space Place, "What Are Constellations?" (chưa mở).
> Câu đầu là cảnh quen có sẵn "look, close, together, far" của ý chính hai (K1). Tên "constellation" đã học ở đoạn một. Một ý: sao trong chòm trông gần nhưng ở xa gần khác nhau. Câu sự kiện mới / câu đỡ: 3 / 2. Bỏ "From another star, Orion would look completely different" (ý thứ hai).

#### paragraph read_p4
text.en: Why do we see different stars in different seasons? Imagine walking around a lamp, always facing away from it. Earth goes around the Sun once a year. At night, we face away from the Sun. As Earth moves, we face new stars each season.
text.vi: Vì sao mỗi mùa ta thấy những ngôi sao khác nhau? Hãy tưởng tượng em đi quanh một cây đèn, luôn quay lưng lại nó. Trái Đất đi quanh Mặt Trời mỗi năm một vòng. Ban đêm, ta quay lưng lại Mặt Trời. Khi Trái Đất đi tiếp, mỗi mùa ta hướng về những ngôi sao mới.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), nhìn từ trên xuống, khung ngang nền chàm sẫm: Mặt Trời vàng hoè ở giữa, một dải quỹ đạo kem mảnh khép kín quanh nó; Trái Đất (bộ mảnh chung) ở hai chỗ đối diện trên dải, mỗi Trái Đất có nửa xa Mặt Trời tô tối hơn (phía đêm). Ở mép trái và mép phải khung, mỗi bên một nhóm sao giấy nhỏ có hình khác nhau, nhóm nào cũng ở phía mà nửa tối của một Trái Đất hướng tới. Không mũi tên, không chữ, không số, không dải nối sao. Từ khoá tìm ảnh (EN): Earth orbit night side seasonal constellations diagram
image.alt.en: Earth at two places around the Sun, facing different stars
image.alt.vi: Trái Đất ở hai chỗ quanh Mặt Trời, hướng về những nhóm sao khác nhau
> [CẦN KIỂM] Ban đêm ta nhìn theo hướng ngược Mặt Trời; Trái Đất đi quanh Mặt Trời nên hướng này đổi dần qua năm, nhóm sao thấy được vào buổi tối đổi theo mùa. Nguồn (chưa mở): NASA Space Place, "Why Do We See Different Stars in Different Seasons?"; NASA Science, "What's Up" (hằng tháng). "season" dùng chung cho nơi bốn mùa và nơi mùa mưa, mùa khô (G5): chữ chỉ nói "mỗi mùa".
> [CẦN KIỂM] So sánh mới: đi vòng quanh một cây đèn, luôn quay lưng lại nó, thì ở mỗi bước ta nhìn thấy cảnh khác phía sau (Trái Đất đi quanh Mặt Trời, ban đêm quay lưng lại Mặt Trời). Đúng ở điểm "hướng nhìn ra ngoài đổi theo vị trí trên vòng"; khác ở chỗ Trái Đất cũng tự quay nên ngày và đêm đổi trong một ngày (đã nói ở đoạn hai). Nguồn: NASA Space Place, "Why Do We See Different Stars in Different Seasons?" (chưa mở). Cần người duyệt xem bé có suy ra "Trái Đất không tự quay" không.
> Câu đầu là câu hỏi dẫn có sẵn "star, season, different" của ý chính ba (K1, K5). Một ý: vì sao mỗi mùa thấy sao khác. Câu sự kiện mới / câu đỡ: 3 / 2. Bỏ câu "So each season has its own constellations" (lặp ý, gộp vào câu cuối "each season").

#### think read_think_west
label.en: It slides west, then hides
label.vi: Trượt dần về tây, rồi khuất
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung tròn, dải đồi tối ở đáy, trời chạng vạng có ráng cam ở một phía: một ngôi sao vàng nhạt có ba bản nối nhau đi dần xuống phía ráng cam (bản đầu mờ nhất), bản cuối chạm mép đồi. Không mũi tên, không chữ. Ba lựa chọn Dừng lại nghĩ cùng khung, cùng đồi. Từ khoá tìm ảnh (EN): star setting in the west at dusk
image.alt.en: A star sinking towards the sunset glow
image.alt.vi: Một ngôi sao chìm dần về phía ráng chiều

#### think read_think_stay
label.en: It stays in the same place
label.vi: Đứng yên một chỗ
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung, trời đêm chàm: ngôi sao vàng nhạt đứng ở giữa trời, ba bản trùng khít nhau. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): single star night sky
image.alt.en: A star staying in the middle of the sky
image.alt.vi: Một ngôi sao đứng yên giữa trời

#### think read_think_brighter
label.en: It gets brighter and brighter
label.vi: Sáng dần lên mãi
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung, trời đêm chàm: ngôi sao vàng nhạt ở giữa trời, ba bản chồng nhau từ nhỏ mờ tới to chói. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): star getting brighter
image.alt.en: A star growing bigger and brighter
image.alt.vi: Một ngôi sao to và sáng dần lên
> Ba hình là kết quả, không chấm; đoạn năm trả lời. Câu hỏi mười ba từ (hai câu), lựa chọn dài nhất sáu từ.

#### paragraph read_p5
text.en: Let us follow Orion, seen almost everywhere on Earth. In January, it shines high in the evening sky. Each night it rises earlier, so it slides west. By June, the Sun's bright light hides it. We call this **glare**. So the evening sky changes all year.
text.vi: Ta theo dõi chòm Lạp Hộ, gần như nơi nào cũng thấy. Tháng Một, nó sáng cao trên trời buổi tối. Mỗi đêm nó mọc sớm hơn, nên trượt dần về phía tây. Tới tháng Sáu, ánh sáng chói của Mặt Trời che mất nó. Ta gọi đó là ánh chói. Vậy bầu trời buổi tối đổi theo cả năm.
image.brief: [ảnh] "Sirius, Orion and Venus" (Commons, Uroš Novina, CC BY 2.0): trời chạng vạng còn ráng hồng, chòm Lạp Hộ nhỏ trong khung trên rặng cây; Sao Kim và sao Thiên Lang cũng sáng trong khung; một mái nhà nhỏ tối ở góc dưới, không là chủ thể. **Khác** ảnh cận chòm Lạp Hộ `read_p1` của bài 2. Không người, không chữ, không nét nối sao, không nhãn. Chữ đoạn năm nói Lạp Hộ "cao" vào tháng Một; ảnh chỉ minh hoạ Lạp Hộ trên trời buổi tối, không phải cảnh tháng Một. Từ khoá tìm ảnh (EN): Sirius Orion and Venus twilight
image.alt.en: Orion above trees in a pink evening sky
image.alt.vi: Chòm Lạp Hộ trên rặng cây, trời chiều ửng hồng
> [CẦN KIỂM] (1) Lạp Hộ nằm trên xích đạo trời, thấy được từ gần như mọi nơi trừ vùng gần hai cực. (2) Tháng Một, Lạp Hộ ở cao trên trời lúc chín, mười giờ tối ở cả hai nửa Trái Đất. (3) Mỗi đêm sao mọc sớm hơn khoảng bốn phút. (4) Khoảng tháng Sáu, Mặt Trời ở gần hướng Lạp Hộ, nên không thấy chòm này; khoảng tháng Tám nó mọc ở phía đông trước bình minh. Nguồn (chưa mở): NASA Science, "Orion"; NASA Jet Propulsion Laboratory, "What's Up" (Orion, các tháng); EarthSky, "Orion the Hunter" (đối chiếu). Người duyệt chuyên môn xem câu "it slides west" (chòm sao ở cùng một giờ mỗi tối lệch dần về tây).
> Câu đầu "Let us follow Orion" nối đoạn bốn sang một ví dụ (K1, K5); "seen almost everywhere on Earth" giữ cho G5 (cả hai nửa Trái Đất thấy Lạp Hộ). Tên "glare" đứng sau lời tả "the Sun's bright light hides it" (K3, trước đây "hidden by the Sun's glare" đặt tên trước). Câu cuối trả lời câu hỏi trục. Câu sự kiện mới / câu đỡ: 3 / 3. Bỏ "a little" ("rises earlier": cùng nghĩa, ngắn hơn) và "daytime sky".

### new_words
id: 9f88aac9-9afb-4121-8675-9afa02549146
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: constellation, north_star, glare

## Chơi

> Vòng `arrange_board` / `cycle` (khớp `thinking_tool: feedback_loop`): chòm Lạp Hộ qua một năm, nhìn vào buổi tối hay đêm. Năm ô, ô một đặt sẵn (cao trên trời đêm, tháng Một), bé đặt bốn thẻ theo chiều vòng: thấp phía tây sau hoàng hôn → khuất trong ánh chói Mặt Trời → mọc phía đông trước bình minh → mọc phía đông lúc tối → về ô đầu. Chế độ `check_all`.
> Bé suy ra thứ tự từ đoạn hai (mọc đông, lặn tây) và đoạn năm (mỗi đêm mọc sớm hơn, trượt về tây, tháng Sáu khuất). Chặng "mọc trước bình minh" bé phải tự nghĩ (khuất trong nắng rồi thì hiện lại ở đâu trước), đó là phần suy luận của bậc 2.
> Năm thẻ giấy cắt cùng một cảnh dãy đồi (một kiểu hình, vuông một trên một), chỉ khác màu trời và chỗ của chòm sao. Nhãn thẻ nói phía (đông, tây), vì hình không có chữ, không la bàn. Nền `background_image` khung năm trên sáu là vòng quỹ đạo mờ quanh Mặt Trời nhỏ (một năm), không lộ thứ tự.
> Không trùng câu Quiz: q3 hỏi Trái Đất ở đâu trên quỹ đạo (sơ đồ nhìn từ trên), không hỏi lại vòng này.

### arrange
id: 69ca90c3-d8ac-487a-9559-21d04a27a749
type: arrange_board
version: 1
layout: cycle
prompt.en: Follow Orion through one year. Where is it in the evening sky?
prompt.vi: Em theo chòm Lạp Hộ qua một năm nhé. Buổi tối, nó ở đâu trên trời?
fixed: arrange_s1
background_image.brief: [hình vẽ] Nền giấy cắt style E (SK-103), khung năm trên sáu, nền chàm sẫm có vài chấm sao rất mờ: giữa khung một Mặt Trời vàng hoè nhỏ, quanh nó một dải quỹ đạo kem mảnh khép kín rất nhạt, không có Trái Đất trên dải. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): Sun with orbit ring background
background_image.alt.en: A faint ring around a small Sun
background_image.alt.vi: Một vòng mờ quanh Mặt Trời nhỏ
messages.start.en: Orion is high in January. Each night it rises a bit earlier. What comes next?
messages.start.vi: Tháng Một, chòm Lạp Hộ ở trên cao. Mỗi đêm nó mọc sớm hơn một chút. Tiếp theo là gì?
messages.done.en: Yes! Orion slides west, hides near the Sun, then returns in the east.
messages.done.vi: Đúng rồi! Lạp Hộ trượt về tây, khuất gần Mặt Trời, rồi hiện lại ở phía đông.

#### slot arrange_s1
answer: arrange_high

#### slot arrange_s2
answer: arrange_west

#### slot arrange_s3
answer: arrange_hidden

#### slot arrange_s4
answer: arrange_dawn

#### slot arrange_s5
answer: arrange_east

#### card arrange_high
label.en: High in the night sky
label.vi: Cao trên trời đêm
image.brief: [hình vẽ] Giấy cắt style E (SK-103), thẻ vuông: dãy đồi tối ở đáy, trời đêm chàm sẫm; giữa trời, cao, bảy chấm sao hình đồng hồ cát của Lạp Hộ (một đỏ cam, một trắng xanh, ba chấm thắt lưng), không dải nối. Năm thẻ cùng dãy đồi, cùng hình bảy chấm sao, chỉ khác màu trời và chỗ chòm sao. Không mũi tên, không chữ, không hình người. Từ khoá tìm ảnh (EN): Orion high in night sky
image.alt.en: Orion high in a dark night sky
image.alt.vi: Chòm Lạp Hộ ở cao trên trời đêm

#### card arrange_west
label.en: Low in the west after sunset
label.vi: Thấp ở phía tây sau hoàng hôn
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng cảnh: trời chạng vạng, ráng cam ở mép phải sát đồi; chòm sao thấp, nghiêng, ngay trên ráng cam. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): Orion setting at dusk
image.alt.en: Orion low above the sunset glow
image.alt.vi: Chòm Lạp Hộ thấp trên ráng chiều
feedback.en: After January, Orion sets a little earlier each night, closer to sunset.
feedback.vi: Sau tháng Một, mỗi đêm Lạp Hộ lặn sớm hơn một chút, gần hoàng hôn hơn.

#### card arrange_hidden
label.en: Hidden in the Sun's glare
label.vi: Khuất trong ánh chói Mặt Trời
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng cảnh: trời ban ngày xanh nhạt, đĩa Mặt Trời vàng hoè có quầng lớn ở giữa trời, không thấy sao nào. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): daytime sky Sun over hills
image.alt.en: A bright daytime sky with no stars
image.alt.vi: Trời ban ngày sáng rực, không thấy sao
feedback.en: When the Sun sits in Orion's part of the sky, sunlight hides it.
feedback.vi: Khi Mặt Trời nằm ở vùng trời của Lạp Hộ, ánh nắng che mất nó.

#### card arrange_dawn
label.en: East, before dawn
label.vi: Phía đông, rạng sáng
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng cảnh: trời rạng sáng, ráng hồng nhạt ở mép trái sát đồi; chòm sao vừa nhô lên trên đồi phía bên trái, trong nền trời còn chàm nhạt. Không mũi tên, không chữ. Ráng ở phía đối diện thẻ `arrange_west`. Từ khoá tìm ảnh (EN): Orion rising before dawn
image.alt.en: Orion rising in a pale dawn sky
image.alt.vi: Chòm Lạp Hộ mọc trên trời rạng sáng
feedback.en: Leaving the Sun's glare, Orion first appears just before sunrise.
feedback.vi: Ra khỏi ánh chói Mặt Trời, Lạp Hộ hiện ra trước tiên ngay trước lúc Mặt Trời mọc.

#### card arrange_east
label.en: East, in the evening
label.vi: Phía đông, đầu tối
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng cảnh: trời đêm chàm sẫm, không ráng; chòm sao vừa nhô lên trên đồi phía bên trái. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): Orion rising in the east at night
image.alt.en: Orion just rising in a dark evening sky
image.alt.vi: Chòm Lạp Hộ vừa mọc trên trời tối
feedback.en: Orion rises earlier and earlier, until it is up by the evening again.
feedback.vi: Lạp Hộ mọc mỗi lúc một sớm hơn, cho tới khi lại lên từ đầu tối.
> `feedback` nói điều phải xảy ra trước hay sau, không nói ô số mấy. `prompt` mười hai từ (hai câu), `start` mười bốn từ (ba câu), `done` mười hai từ; `feedback` dài nhất mười ba từ.
> [CẦN KIỂM] Mốc tháng (tháng Tư thấp phía tây sau hoàng hôn, tháng Sáu khuất, tháng Tám mọc trước bình minh, tháng Mười một mọc lúc tối) theo cùng nguồn đoạn năm. Thẻ không ghi tháng (bé suy theo thứ tự, không học thuộc tháng).

## Thí nghiệm

> Thí nghiệm "Chòm sao bằng cốc": năm ngôi sao giấy dán trên năm cốc nhựa úp, đặt gần xa khác nhau; nhìn từ một chỗ thấy hình chữ W, đi sang bên thì hình tan. Nối thẳng đoạn ba và câu q5, q6. Đồ dùng bốn món, đều trong `material_ids` (`cup`, `paper`, `crayons`, `sticky_tape`). Không kéo (xé giấy bằng tay), không lửa, không điện, không đứng lên ghế. Người lớn xếp cốc ở bước bốn (`adult.*`).
> Dự đoán và Quan sát hỏi điều đoạn ba nói nhưng bé chưa thấy tận mắt (hình tan khi đổi chỗ nhìn). Ở nhà, cốc gần xa ít thì hình chỉ méo, không tan hẳn: Giải thích nói điều thường thấy.

### exp
id: 6bd20e5b-388d-4109-91e3-66ca9d533b02
type: home_experiment
version: 1
minutes: 15
title.en: A constellation of cups
title.vi: Chòm sao bằng cốc
goal.en: See why the stars in a pattern only look close.
goal.vi: Xem vì sao các ngôi sao trong một hình chỉ trông như gần nhau.
safety.en: Set the cups away from doorways and steps, so nobody trips.
safety.vi: Đặt cốc tránh xa cửa ra vào và bậc thềm, để không ai vấp ngã.
predict.question.en: You see the stars make a W. What will happen when you look from the side?
predict.question.vi: Em thấy các ngôi sao tạo thành chữ W. Khi em nhìn từ một bên, chuyện gì sẽ xảy ra?
observe.question.en: What happened to the W when you looked from the side?
observe.question.vi: Khi em nhìn từ một bên, hình chữ W đã thế nào?
explanation.en: From one spot, near and far cups line up into a W. From the side, you see how far apart they really are. Constellation stars are the same: they only look close from Earth.
explanation.vi: Từ một chỗ, những cốc gần và xa xếp thành chữ W. Nhìn từ một bên, em thấy chúng thật ra cách nhau rất xa. Các ngôi sao trong chòm sao cũng vậy: chúng chỉ trông gần nhau khi nhìn từ Trái Đất.
> Giải thích ba mươi bốn từ EN (giới hạn bốn mươi lăm). Câu dự đoán hai câu, bảy và chín từ. Mục tiêu mười từ.
> "W" là chữ cái trong lời, không trong hình (hình vẽ năm chấm sao xếp hình chữ W, không viết chữ). Chòm Thiên Hậu (Cassiopeia) có hình chữ W; chữ cho trẻ không nói tên để khỏi thêm tên mới.

#### material exp_cups
material_id: cup
label.en: five plastic cups
label.vi: năm chiếc cốc nhựa

#### material exp_paper
material_id: paper
label.en: sheet of paper
label.vi: tờ giấy

#### material exp_crayons
material_id: crayons
label.en: crayons
label.vi: bút sáp màu

#### material exp_tape
material_id: sticky_tape
label.en: sticky tape
label.vi: băng dính

#### predict exp_pred_same
label.en: It keeps its W shape
label.vi: Vẫn giữ hình chữ W
image.brief: [hình vẽ] Giấy cắt style E (SK-103), sàn gỗ nhạt nhìn từ bên hông, tường kem: năm cốc trắng úp, mỗi cốc dán một ngôi sao giấy vàng; năm ngôi sao vẫn xếp thành hình chữ W gọn. Không tay, không người, không chữ, không mũi tên. Ba hình Dự đoán cùng khung, cùng năm cốc, chỉ khác chỗ đặt. Từ khoá tìm ảnh (EN): paper cups with stars W shape
image.alt.en: Five cups with paper stars still forming a W
image.alt.vi: Năm chiếc cốc dán sao vẫn xếp thành chữ W

#### predict exp_pred_apart
label.en: The W falls apart
label.vi: Hình chữ W tan ra
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung nhưng nhìn từ bên hông: năm cốc nằm rải dài trên sàn, gần xa không đều, các ngôi sao giấy không còn thành hình gì. Không tay, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): cups spread on floor side view
image.alt.en: Five cups spread out along the floor
image.alt.vi: Năm chiếc cốc nằm rải dài trên sàn

#### predict exp_pred_flip
label.en: The W turns upside down
label.vi: Chữ W lộn ngược
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: năm ngôi sao trên cốc xếp thành hình chữ M (chữ W lộn ngược). Không tay, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): stars in M shape
image.alt.en: Five paper stars in an upside-down W
image.alt.vi: Năm ngôi sao giấy xếp thành chữ W lộn ngược

#### step exp_s1
text.en: Tear five small squares of paper. Draw a big star on each one.
text.vi: Xé năm mẩu giấy vuông nhỏ. Vẽ một ngôi sao to lên mỗi mẩu.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), nhìn từ trên xuống mặt bàn gỗ nhạt: năm mẩu giấy trắng vuông mép xé lởm chởm, mỗi mẩu có một ngôi sao năm cánh tô sáp vàng, cạnh đó hai cây bút sáp. Không tay, không người, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): paper stars drawn with crayons
image.alt.en: Five torn paper squares, each with a crayon star
image.alt.vi: Năm mẩu giấy xé, mỗi mẩu có một ngôi sao tô sáp

#### step exp_s2
text.en: Turn the cups upside down. Tape one star to the side of each cup.
text.vi: Úp ngược năm chiếc cốc. Dán một ngôi sao lên thành mỗi cốc.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng mặt bàn, nhìn ngang: năm cốc trắng úp xếp hàng, mỗi cốc có một ngôi sao giấy dán bằng một mẩu băng dính trong. Không tay, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): upside down cups with paper stars taped
image.alt.en: Five upside-down cups, each with a paper star
image.alt.vi: Năm chiếc cốc úp, mỗi cốc dán một ngôi sao giấy

#### step exp_s3
text.en: Spread the cups across the floor, some near you and some far away.
text.vi: Đặt các cốc rải trên sàn, có cốc gần em, có cốc ở xa.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), sàn gỗ nhạt nhìn từ trên cao chéo xuống: năm cốc úp dán sao đặt rải rác, khoảng cách tới mép gần của khung khác nhau rõ. Không tay, không người, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): cups scattered on wooden floor
image.alt.en: Five cups spread near and far on a floor
image.alt.vi: Năm chiếc cốc đặt rải gần xa trên sàn

#### step exp_s4
text.en: Crouch at one spot and look at the stars.
text.vi: Ngồi xổm ở một chỗ và nhìn các ngôi sao.
adult.en: A grown-up slides the cups sideways until the stars make a W.
adult.vi: Người lớn đẩy các cốc sang ngang cho tới khi các ngôi sao thành chữ W.
image.brief: Dùng lại hình `exp_pred_same`.
image.alt.en: Five cups with paper stars still forming a W
image.alt.vi: Năm chiếc cốc dán sao vẫn xếp thành chữ W
> Bước bốn hai mươi mốt từ (chín cộng mười hai). Hình bước bốn là điều bé thấy từ chỗ ngồi (chữ W), trùng hình Dự đoán "vẫn giữ"; đây là cảnh trước khi đổi chỗ, không lộ Quan sát.

#### step exp_s5
text.en: Now walk to the side and look at the cups again.
text.vi: Giờ em đi sang một bên và nhìn lại các cốc.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), sàn gỗ nhạt, tường kem: năm cốc úp dán sao trên sàn, nhìn chéo từ góc phòng (không rõ thành hình gì, không gọn thành hàng). Không tay, không người, không chữ, không mũi tên. Khác `exp_pred_apart` ở góc nhìn (chéo, không ngang hẳn). Từ khoá tìm ảnh (EN): cups on floor seen from room corner
image.alt.en: The five cups seen from a corner of the room
image.alt.vi: Năm chiếc cốc nhìn từ góc phòng

#### observe exp_obs_same
label.en: It kept its W shape
label.vi: Vẫn giữ hình chữ W
image.brief: Dùng lại hình `exp_pred_same`.
image.alt.en: Five cups with paper stars still forming a W
image.alt.vi: Năm chiếc cốc dán sao vẫn xếp thành chữ W

#### observe exp_obs_apart
label.en: The W fell apart
label.vi: Hình chữ W tan ra
image.brief: Dùng lại hình `exp_pred_apart`.
image.alt.en: Five cups spread out along the floor
image.alt.vi: Năm chiếc cốc nằm rải dài trên sàn

#### observe exp_obs_flip
label.en: The W turned upside down
label.vi: Chữ W lộn ngược
image.brief: Dùng lại hình `exp_pred_flip`.
image.alt.en: Five paper stars in an upside-down W
image.alt.vi: Năm ngôi sao giấy xếp thành chữ W lộn ngược
> [CẦN KIỂM] Mô hình phối cảnh: các vật ở xa gần khác nhau thẳng hàng theo một hướng nhìn sẽ lệch nhau khi đổi chỗ nhìn (thị sai). Hoạt động thường gặp trong tài liệu dạy thiên văn (ví dụ NASA Space Place, "Make a Constellation Viewer"; hoạt động "3D constellation" của các bảo tàng khoa học). Người duyệt xem.

## Quiz

> Hình tư duy: feedback_loop (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `fill_blank_bank` (q1), `multi_choice` (q2, ba đáp án đúng), `single_choice` bốn lựa chọn (q3, q5), `true_false` (q4; q6 lời Na). Một câu misconception: q6 `constellation_stars_close`.
> Dãy format fbb, mc, sc, tf, sc, tf khác bài 2 (sc, fbb, mc, tf, sc, tf) và bài 4.
> Kiểu hình: q1 toàn ảnh thật; q2, q3, q5 toàn giấy cắt; q4, q6 một hình.

### q1
id: d891b922-8aae-473f-b61f-7c3cc251584f
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Star trails circling one still star above treetops
image.alt.vi: Vệt sao xoay vòng quanh một ngôi sao đứng yên trên ngọn cây
sentence.en: A group of stars that people join into a picture is a {1}.
sentence.vi: Một nhóm sao mà người ta nối thành hình là một {1}.
answers: q1_constellation
hint.en: Think of the seven stars shaped like a ladle.
hint.vi: Em nghĩ tới bảy ngôi sao có hình cái gáo.
explanation_correct.en: Yes. People join the stars like dots. Each star picture is a constellation.
explanation_correct.vi: Đúng rồi. Người ta nối các sao như nối chấm. Mỗi hình sao là một chòm sao.
explanation_wrong.en: The word is constellation. It is a star picture people see in the sky.
explanation_wrong.vi: Từ cần điền là chòm sao. Đó là hình sao người ta nhìn thấy trên trời.
> Câu Từ mới (SK-047): ô trống là từ core `constellation`; câu không chứa gốc từ (không chứa `pattern` để khỏi trùng từ core khác). Bốn thẻ danh từ số ít, cùng là ảnh chụp thật trời đêm hay vũ trụ. Hình câu hỏi app ẩn.

#### bank q1_constellation
label.en: constellation
label.vi: chòm sao
image.brief: Dùng lại hình `read_p1`.
image.alt.en: Seven bright stars shaped like a ladle over dunes
image.alt.vi: Bảy ngôi sao sáng xếp thành hình cái gáo trên đồi cát

#### bank q1_galaxy
label.en: galaxy
label.vi: thiên hà
feedback.en: A galaxy is billions of stars held together, not a picture we draw.
feedback.vi: Thiên hà là hàng tỉ ngôi sao gắn với nhau, không phải hình ta tự vẽ.
image.brief: Dùng lại hình `q1_galaxy` ở bài `cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di`.
image.alt.en: A spiral galaxy with a bright yellow middle
image.alt.vi: Thiên hà xoắn ốc có lõi vàng sáng

#### bank q1_nebula
label.en: nebula
label.vi: tinh vân
feedback.en: A nebula is a cloud of gas and dust, where stars are born.
feedback.vi: Tinh vân là đám mây khí và bụi, nơi sao ra đời.
image.brief: Dùng lại hình `read_p2` ở bài `cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di`.
image.alt.en: Tall clouds of gas and dust in space
image.alt.vi: Những cột mây khí và bụi cao vút trong vũ trụ

#### bank q1_comet
label.en: comet
label.vi: sao chổi
feedback.en: A comet is one ball of ice and dust, not a group of stars.
feedback.vi: Sao chổi là một khối băng và bụi, không phải một nhóm sao.
image.brief: Dùng lại hình `q1_comet` ở bài `cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di` (bản chép ảnh `explore_comet` của Discoverer, sao chổi McNaught).
image.alt.en: A fuzzy light with a long glowing tail
image.alt.vi: Đốm sáng mờ có cái đuôi dài phát sáng

### q2
id: 026d44b1-235c-4a99-be02-bc23d892407e
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these happen because Earth spins?
prompt.vi: Những điều nào xảy ra vì Trái Đất tự quay?
instruction.en: Pick the right answer or answers.
instruction.vi: Chọn đáp án đúng, có thể hơn một.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung ngang nền chàm sẫm: Trái Đất (bộ mảnh chung của Discoverer #7) ở giữa, có một que mảnh màu kem xuyên qua hai cực, xung quanh rải sao nhỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): Earth axis through poles illustration
image.alt.en: Earth with a thin rod through its poles, among stars
image.alt.vi: Trái Đất có que mảnh xuyên qua hai cực, giữa các vì sao
hint.en: Spinning takes one day. Which of these happen within one night?
hint.vi: Một vòng tự quay mất một ngày. Điều nào xảy ra ngay trong một đêm?
explanation_correct.en: Yes. Earth spins like a roundabout, so the sky seems to turn.
explanation_correct.vi: Đúng rồi. Trái Đất tự quay như đu quay, nên trời như quay theo.
explanation_wrong.en: Rising, setting and circling come from Earth's spin. New seasonal stars come from Earth's orbit.
explanation_wrong.vi: Sao mọc, lặn và xoay vòng là do Trái Đất tự quay. Chòm sao mới theo mùa là do Trái Đất đi quanh Mặt Trời.
> DOK 2: phân biệt hai chuyển động (tự quay trong một ngày, đi quanh Mặt Trời trong một năm), đoạn hai và đoạn bốn. Ba đáp án đúng (`_topic.md`: bài 2 hai, bài 3 ba, bài 4 một). Bốn lựa chọn giấy cắt cùng khung tròn dãy đồi đêm. Ba đáp án đúng khác bố cục rõ (luật khung 7). Hình câu hỏi app ẩn.

#### option q2_rise
correct: true
label.en: Stars rise in the east
label.vi: Sao mọc ở phía đông
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung tròn: dãy đồi tối, trời đêm chàm; ở mép trái, một nhóm ba ngôi sao có ba bản nối nhau đi chéo lên khỏi đỉnh đồi (bản thấp nhất mờ nhất). Không mũi tên, không chữ. Bốn lựa chọn q2 cùng khung, cùng dãy đồi. Từ khoá tìm ảnh (EN): stars rising in the east
image.alt.en: Stars climbing up from behind the hills
image.alt.vi: Các ngôi sao nhô lên từ sau dãy đồi

#### option q2_set
correct: true
label.en: Stars set in the west
label.vi: Sao lặn ở phía tây
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: ở mép phải, một nhóm ba ngôi sao có ba bản nối nhau đi chéo xuống chạm đỉnh đồi (bản cao nhất mờ nhất). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): stars setting in the west
image.alt.en: Stars sinking down behind the hills
image.alt.vi: Các ngôi sao chìm xuống sau dãy đồi

#### option q2_circle
correct: true
label.en: The sky circles the North Star
label.vi: Bầu trời quay quanh sao Bắc Cực
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung: giữa trời một ngôi sao trắng đứng yên, quanh nó ba vòng cung giấy kem mảnh đồng tâm (vệt sao). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): pole star with star trails
image.alt.en: Curved star trails around one still star
image.alt.vi: Những vệt sao cong quanh một ngôi sao đứng yên

#### option q2_season
correct: false
feedback.en: New stars each season come from Earth's trip around the Sun, not its spin.
feedback.vi: Sao mới theo mùa là do Trái Đất đi quanh Mặt Trời, không phải do tự quay.
label.en: Winter and summer skies show different stars
label.vi: Trời mùa đông và mùa hè có những sao khác nhau
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung chia đôi theo chiều dọc: nửa trái là một nhóm sao hình đồng hồ cát, nửa phải là một nhóm sao hình móc câu, cùng dãy đồi. Không mũi tên, không chữ, không dải nối. Từ khoá tìm ảnh (EN): Orion and Scorpius constellations
image.alt.en: Two halves of a sky with different star groups
image.alt.vi: Hai nửa bầu trời với hai nhóm sao khác nhau

### q3
id: a1b39bb9-c22f-4259-9840-cb93228b0c85
format: single_choice
version: 2
dok: 2
prompt.en: On a January evening, Orion is high. At that hour, week by week, it sits farther west, then hides. When is it high at that hour again?
prompt.vi: Một tối tháng Một, chòm Lạp Hộ ở cao. Tuần này qua tuần khác, vào giờ ấy nó lệch dần về tây, rồi khuất. Bao lâu nữa thì vào giờ ấy nó lại ở cao?
image.brief: Dùng lại hình `read_p5`.
image.alt.en: Orion above trees in a pink evening sky
image.alt.vi: Chòm Lạp Hộ trên rặng cây, trời chiều ửng hồng
hint.en: Think of walking around the lamp. When do you face the same view again?
hint.vi: Em nghĩ tới việc đi quanh cây đèn. Khi nào em lại hướng về cảnh cũ?
explanation_correct.en: Yes. After one full orbit, our night side faces Orion again.
explanation_correct.vi: Đúng rồi. Sau đúng một vòng quanh Mặt Trời, phía ban đêm của ta lại hướng về Lạp Hộ.
explanation_wrong.en: The answer is after one year. Earth must go all the way around the Sun.
explanation_wrong.vi: Đáp án là sau một năm. Trái Đất phải đi trọn một vòng quanh Mặt Trời.
> DOK 2: áp đoạn bốn, năm vào vị trí Trái Đất trên quỹ đạo. Bốn lựa chọn là cùng một sơ đồ nhìn từ trên (Mặt Trời, dải quỹ đạo), chỉ khác chỗ của Trái Đất: bé nối khoảng thời gian với chỗ trên vòng. Hình câu hỏi app ẩn; `alt` không nói đáp án. SK-192: nhãn đổi từ tên tháng sang khoảng thời gian, để câu hỏi không chứa chữ của đáp án; key lựa chọn giữ.

#### option q3_january
correct: true
label.en: After one year
label.vi: Sau một năm
image.brief: [hình vẽ] Giấy cắt style E (SK-103), nhìn từ trên xuống, nền chàm: Mặt Trời vàng hoè ở giữa, dải quỹ đạo kem khép kín; Trái Đất (bộ mảnh chung) ở đỉnh dải; một nhóm sao hình đồng hồ cát ở mép trên khung, ngay phía nửa tối của Trái Đất. Không mũi tên, không chữ, không số. Bốn lựa chọn cùng sơ đồ, cùng nhóm sao, chỉ khác chỗ của Trái Đất. Từ khoá tìm ảnh (EN): Earth orbit constellation visible at night diagram
image.alt.en: Earth at the top of its orbit, facing Orion
image.alt.vi: Trái Đất ở đỉnh quỹ đạo, hướng về chòm Lạp Hộ

#### option q3_june
correct: false
feedback.en: Half a year later, Earth is on the far side. The Sun's glare hides Orion.
feedback.vi: Nửa năm sau, Trái Đất ở phía bên kia. Lạp Hộ bị ánh chói Mặt Trời che mất.
label.en: After half a year
label.vi: Sau nửa năm
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng sơ đồ: Trái Đất ở đáy dải, Mặt Trời nằm giữa Trái Đất và nhóm sao. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): Sun between Earth and constellation diagram
image.alt.en: Earth at the bottom of its orbit, Sun in between
image.alt.vi: Trái Đất ở đáy quỹ đạo, Mặt Trời nằm ở giữa

#### option q3_april
correct: false
feedback.en: Three months later, Orion has slid west. It sets soon after the Sun.
feedback.vi: Ba tháng sau, Lạp Hộ đã trượt về tây. Nó lặn ngay sau Mặt Trời.
label.en: After three months
label.vi: Sau ba tháng
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng sơ đồ: Trái Đất ở cạnh phải dải. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): Earth orbit position diagram
image.alt.en: Earth a quarter of the way around its orbit
image.alt.vi: Trái Đất đi được một phần tư quỹ đạo

#### option q3_october
correct: false
feedback.en: Nine months later, Orion rises late at night, not in the evening.
feedback.vi: Chín tháng sau, Lạp Hộ mọc lúc khuya, không phải lúc đầu tối.
label.en: After nine months
label.vi: Sau chín tháng
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng sơ đồ: Trái Đất ở cạnh trái dải. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): Earth orbit position diagram
image.alt.en: Earth three quarters of the way around its orbit
image.alt.vi: Trái Đất đi được ba phần tư quỹ đạo
> [CẦN KIỂM] Tháng Mười, Lạp Hộ mọc khoảng nửa đêm; tháng Tư, lặn khoảng hai, ba giờ sau hoàng hôn. Nguồn như đoạn năm. Chiều đi trên vòng (`q3_april` bên phải, `q3_october` bên trái) designer chọn sao cho thống nhất với chiều ngược kim đồng hồ khi nhìn từ phía bắc; hình không có mũi tên nên bé không cần chiều.

### q4
id: 1b564dcb-e96c-49c6-9b55-2f6747c401ec
format: true_false
version: 1
dok: 2
prompt.en: The shape of a constellation changes from night to night.
prompt.vi: Hình của một chòm sao thay đổi theo từng đêm.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung ngang: dãy đồi tối ở đáy, trời đêm chàm sẫm; một nhóm bảy chấm sao xếp hình cái gáo ở một chỗ trên trời (một lần, không có bản mờ), vài sao nhỏ rải quanh. Không mũi tên, không chữ, không dải nối sao. Từ khoá tìm ảnh (EN): Big Dipper night sky
image.alt.en: Seven stars shaped like a ladle above hills
image.alt.vi: Bảy ngôi sao hình cái gáo trên dãy đồi
answer: false
hint.en: Think about what moves: each star, or the whole sky?
hint.vi: Em nghĩ xem cái gì di chuyển: từng ngôi sao, hay cả bầu trời?
explanation_correct.en: The stars rise and set together. So the picture keeps its shape.
explanation_correct.vi: Các ngôi sao cùng mọc và cùng lặn. Nên hình sao giữ nguyên hình dạng.
explanation_wrong.en: It is false. The pattern rises and sets as a whole, keeping its shape.
explanation_wrong.vi: Câu này sai. Cả hình sao cùng mọc, cùng lặn, giữ nguyên hình.
feedback_true.en: The pattern moves across the sky, but its shape stays the same.
feedback_true.vi: Hình sao di chuyển ngang trời, nhưng hình dạng của nó vẫn giữ nguyên.
> DOK 2: tách hai ý (cả bầu trời quay, hình chòm sao giữ nguyên) từ đoạn hai, ba. Hình câu hỏi là hình giấy cắt mới (`q4`), không dùng ảnh `read_p1` vì thẻ từ `q1_constellation` đã hiện ảnh đó trong lượt; hình chỉ có một vị trí, không vẽ chuyển động (không lộ bằng chứng).
> [CẦN KIỂM] Chuyển động riêng của các sao rất chậm: hình chòm sao đổi thấy rõ sau hàng chục nghìn năm. Nguồn (chưa mở): NASA Space Place, "What Are Constellations?".

### q5
id: 4c6cd4a3-3d32-45f5-99d1-b87cfffd9346
format: single_choice
version: 1
dok: 3
prompt.en: In a model, cups near and far make a W. What must stay the same to see it?
prompt.vi: Trong một mô hình, những cốc gần và xa tạo thành chữ W. Điều gì phải giữ nguyên để thấy được hình đó?
image.brief: Dùng lại hình `exp_s3`.
image.alt.en: Five cups spread near and far on a floor
image.alt.vi: Năm chiếc cốc đặt rải gần xa trên sàn
hint.en: Think about what changed when you walked to the side.
hint.vi: Em nghĩ xem điều gì đã đổi khi em đi sang một bên.
explanation_correct.en: Yes. Move away from that spot, and the W breaks up.
explanation_correct.vi: Đúng rồi. Em rời khỏi chỗ đó thì chữ W tan ra.
explanation_wrong.en: You must look from the same spot. Move, and the near and far cups no longer line up.
explanation_wrong.vi: Em phải nhìn từ cùng một chỗ. Đổi chỗ thì cốc gần và cốc xa không còn xếp hàng.
> DOK 3 "điều gì phải giữ nguyên": câu tự đủ, bé chưa làm thí nghiệm ("Làm sau") vẫn trả lời được nhờ đoạn ba ("They only line up when seen from Earth"). Bốn lựa chọn giấy cắt cùng phòng, cùng năm cốc. Hình câu hỏi app ẩn.

#### option q5_spot
correct: true
label.en: The spot you look from
label.vi: Chỗ em đứng nhìn
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng phòng sàn gỗ nhạt: năm cốc dán sao đặt gần xa; ở mép gần khung, một dấu chấm tròn đỏ son trên sàn đánh dấu "chỗ nhìn". Không người, không tay, không chữ, không mũi tên. Bốn lựa chọn cùng phòng, cùng năm cốc. Từ khoá tìm ảnh (EN): cups on floor viewing spot marker
image.alt.en: Five cups and a red dot marking one spot
image.alt.vi: Năm chiếc cốc và một chấm đỏ đánh dấu chỗ nhìn

#### option q5_distance
correct: false
feedback.en: This model is built with cups near and far. Look again.
feedback.vi: Mô hình này được xếp bằng cốc gần và cốc xa. Em xem lại nhé.
label.en: Cups equally far from you
label.vi: Cốc cách em xa như nhau
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng phòng: năm cốc xếp thành một hàng ngang thẳng tắp, cách mép gần khung bằng nhau. Không chữ, không mũi tên. Từ khoá tìm ảnh (EN): cups in a straight row
image.alt.en: Five cups in one straight row
image.alt.vi: Năm chiếc cốc xếp thành một hàng thẳng

#### option q5_colour
correct: false
feedback.en: The colour of the stars does not change where they appear to sit.
feedback.vi: Màu của ngôi sao không làm đổi chỗ chúng như đang đứng.
label.en: The colour of the stars
label.vi: Màu của các ngôi sao
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng phòng: năm cốc dán sao, mỗi ngôi sao một màu khác (đỏ, vàng, xanh lam, cam, trắng). Không chữ, không mũi tên. Từ khoá tìm ảnh (EN): cups with colourful paper stars
image.alt.en: Five cups with stars of different colours
image.alt.vi: Năm chiếc cốc dán sao khác màu nhau

#### option q5_dark
correct: false
feedback.en: The W shows in daylight too. Light does not decide the shape.
feedback.vi: Ban ngày vẫn thấy chữ W. Ánh sáng không quyết định hình.
label.en: The dark in the room
label.vi: Độ tối của căn phòng
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng phòng nhưng tối, tường chàm sẫm, năm cốc dán sao mờ trong bóng tối. Không chữ, không mũi tên. Từ khoá tìm ảnh (EN): dark room cups
image.alt.en: Five cups in a dark room
image.alt.vi: Năm chiếc cốc trong căn phòng tối

### q6
id: 8c2d32a2-fdd6-4eb5-a7d4-95359f5e5ec8
format: true_false
version: 2
dok: 3
misconception: constellation_stars_close
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Orion looks flat, but its stars are spread deep into space.
statement.vi: Chòm Lạp Hộ trông phẳng, nhưng các sao của nó rải sâu vào vũ trụ.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: true
image.brief: Dùng lại hình `arrange_high`.
image.alt.en: Orion high in a dark night sky
image.alt.vi: Chòm Lạp Hộ ở cao trên trời đêm
hint.en: Think about the cups that lined up from just one spot.
hint.vi: Em nghĩ tới những chiếc cốc chỉ xếp hàng khi nhìn từ một chỗ.
explanation_correct.en: Like street lamps in a row, Orion's stars only look close together.
explanation_correct.vi: Giống hàng đèn đường, các sao của Lạp Hộ chỉ trông như ở gần nhau.
explanation_wrong.en: It is true. Rigel, for example, is much farther away than Betelgeuse.
explanation_wrong.vi: Câu này đúng. Ví dụ, sao Ri-gen ở xa hơn sao Bê-tên-giơ rất nhiều.
feedback_false.en: Looking close is not being close. Think of the cups again.
feedback_false.vi: Trông gần chưa chắc là ở gần. Em nghĩ lại mấy chiếc cốc nhé.
> DOK 3: kiểm ý của Na (ý sai `constellation_stars_close`). SK-192: Na nói đúng, là điều bé tin "sao trong chòm ở gần nhau" sẽ cãi; `version` 2. Gợi ý trỏ bằng chứng (mô hình cốc). Hình câu hỏi là thẻ Chơi ô mốc (tình huống: Lạp Hộ như Na thấy); thẻ Chơi không nằm trong lượt, không là lựa chọn câu nào, nên hiện một lần. `explanation_correct` đứng một mình (thẻ ôn).

## Câu hỏi mở

> Câu "Vì sao…" (DOK 3), nối ý chính ba (Trái Đất đi quanh Mặt Trời, phía đêm hướng về sao khác) với đoạn năm (Lạp Hộ khuất tháng Sáu). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: 0b67a382-c11d-4827-b9f2-b646fb13a1e8
type: open_response
version: 1
dok: 3
prompt.en: Why do we see different constellations at different times of the year?
prompt.vi: Vì sao vào những thời điểm khác nhau trong năm, ta thấy những chòm sao khác nhau?
image.brief: [hình vẽ] Giấy cắt style E (SK-103), hai khung cạnh nhau cùng dãy đồi tối: khung trái trời đêm có một nhóm sao hình đồng hồ cát, khung phải trời đêm có một nhóm sao hình móc câu. Không Mặt Trời, không quỹ đạo, không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): winter and summer constellations night sky
image.alt.en: Two night skies with different star groups
image.alt.vi: Hai bầu trời đêm với hai nhóm sao khác nhau
hints.1.en: Think about where Earth is in January and in June.
hints.1.vi: Em nghĩ xem tháng Một và tháng Sáu, Trái Đất ở đâu.
hints.2.en: Think about which way the night side of Earth faces.
hints.2.vi: Em nghĩ xem phía ban đêm của Trái Đất hướng về đâu.
sample.en: Earth goes around the Sun once a year. At night we face away from the Sun. As Earth moves, the night side faces different stars.
sample.vi: Trái Đất đi quanh Mặt Trời mỗi năm một vòng. Ban đêm ta quay lưng lại Mặt Trời. Khi Trái Đất đi tiếp, phía ban đêm hướng về những ngôi sao khác.
> Câu hỏi mười hai từ; câu mẫu hai mươi lăm từ (giới hạn bốn mươi). Hình là điều bé thấy (hai bầu trời khác nhau), không vẽ quỹ đạo (lý do).

#### point open_orbit
text.en: Earth circles the Sun yearly
text.vi: Trái Đất quay quanh Mặt Trời mỗi năm

#### point open_away
text.en: Night side faces away
text.vi: Phía đêm quay lưng Mặt Trời

#### point open_new
text.en: New stars come into view
text.vi: Sao mới hiện ra

## Từ vựng

> SK-130: ba từ core + một từ extra (constellation, North Star, glare; Scientist ba tới năm, TEMPLATE mới). Cả ba in đậm một lần ở phần Đọc; `constellation`, `North Star` in đậm dạng `**constellation**{constellation}`, `**North Star**{north_star}`. Từ `pattern` (id `465464b2-d7db-4f5c-870a-f150302086e1`) **khôi phục làm `tier: extra`** (vòng 2, schema đòi tổng ≥ 4 từ): từ thường, không in đậm, không tính K14; dùng lại ảnh `read_p1`.

### constellation
id: b144ace1-2cf9-4aa2-8ed0-8744fc497349
tier: core
term.en: constellation
term.vi: chòm sao
example.en: Orion is a constellation we can see from almost everywhere.
example.vi: Lạp Hộ là một chòm sao mà gần như ở đâu ta cũng thấy được.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: Orion above trees in a pink evening sky
image.alt.vi: Chòm Lạp Hộ trên rặng cây, trời chiều ửng hồng

### north_star
id: db33507e-7a65-4668-951b-a9a548c8fcfe
tier: core
term.en: North Star
term.vi: sao Bắc Cực
example.en: The North Star hardly moves across the sky.
example.vi: Sao Bắc Cực gần như không di chuyển trên bầu trời.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Star trails circling one still star above treetops
image.alt.vi: Vệt sao xoay vòng quanh một ngôi sao đứng yên trên ngọn cây

### glare
id: 1949224e-11bb-42a2-bfa2-e3cef03963a4
tier: core
term.en: glare
term.vi: ánh chói
example.en: The Sun's glare hides the stars during the day.
example.vi: Ánh chói của Mặt Trời che các ngôi sao vào ban ngày.
image.brief: Dùng lại hình `arrange_hidden`.
image.alt.en: A bright daytime sky with no stars
image.alt.vi: Trời ban ngày sáng rực, không thấy sao

### pattern
id: 465464b2-d7db-4f5c-870a-f150302086e1
tier: extra
term.en: pattern
term.vi: hình mẫu
example.en: The seven bright stars make a pattern like a ladle.
example.vi: Bảy ngôi sao sáng tạo thành một hình mẫu giống cái muôi.
image.brief: Dùng lại hình `read_p1`. Từ thường, tier extra, không in đậm trong bài đọc, không tính K14 (khôi phục theo `id` cũ, SK-130 vòng 2).
image.alt.en: Seven bright stars shaped like a ladle over dunes
image.alt.vi: Bảy ngôi sao sáng xếp hình cái muôi trên cồn cát

## Thưởng

### orion
id: 1f826ecf-e423-4c84-ac5d-b965865cb0ce
set: universe
rarity: common
name.en: Orion
name.vi: Chòm Lạp Hộ
tag.en: Seen from almost everywhere on Earth
tag.vi: Thấy được từ gần như mọi nơi trên Trái Đất
fact.en: The fuzzy spot below Orion's belt is a nebula where new stars are being born!
fact.vi: Đốm mờ phía dưới thắt lưng Lạp Hộ là một tinh vân, nơi những ngôi sao mới đang ra đời!
image.brief: [ảnh] Tinh vân Lạp Hộ (M42), ảnh ghép Hubble năm 2006 (NASA, ESA, M. Robberto và nhóm Orion Treasury; phạm vi công cộng): đám khí sáng hồng, cam, xanh lam, nhiều sao, nền đen; không chữ. Thẻ vuông, tinh vân ở giữa. Từ khoá tìm ảnh (EN): Orion Nebula M42 Hubble mosaic
image.alt.en: A glowing pink and blue cloud full of stars
image.alt.vi: Đám mây khí sáng hồng và xanh lam đầy sao
> [CẦN KIỂM] Tinh vân Lạp Hộ nằm ở "thanh kiếm" dưới thắt lưng Lạp Hộ, thấy bằng mắt thường như một đốm mờ, là vùng hình thành sao gần nhất. Nguồn (chưa mở): NASA Science, "Messier 42 (The Orion Nebula)". `fact` không trùng `fact` đoạn hai. Thẻ nối bài 1 (tinh vân, sao mới).

## Ghi chú cho hoạ sĩ

- **Ảnh thật trời đêm** (Commons CC0, CC BY; NPS; ESO CC BY 4.0): không người, không đèn, không chữ, **không nét nối chòm sao vẽ thêm**, không nhãn tên sao. `read_p2` khác ảnh vệt sao Scientist #1 bài 7; `read_p5` khác ảnh Lạp Hộ bài 2.
- **Giấy cắt style E (SK-103):** chòm Lạp Hộ trong mọi hình giấy cắt dùng **một mẫu bảy chấm sao chung** (hình đồng hồ cát; một chấm đỏ cam trên trái, một chấm trắng xanh dưới phải, ba chấm thắt lưng thẳng hàng); không vẽ hình người thợ săn. Dải nối sao (nếu có, chỉ `read_p3` phần trái) là dải giấy kem mảnh rất nhạt. Màu sao theo bộ màu chung của bài 2.
- **Chuỗi cùng cảnh (luật khung 8):** năm thẻ Chơi cùng dãy đồi, chỉ khác màu trời (đêm, chạng vạng có ráng bên phải, ban ngày, rạng sáng có ráng bên trái, đêm) và chỗ chòm sao; ba lựa chọn Dừng lại nghĩ cùng khung tròn; ba hình Dự đoán cùng phòng, cùng năm cốc; bước ba tới năm cùng phòng; bốn lựa chọn q2 cùng khung tròn dãy đồi đêm; bốn lựa chọn q3 cùng sơ đồ quỹ đạo; bốn lựa chọn q5 cùng phòng, cùng năm cốc. "Khung tròn" designer vẽ thành cửa sổ tròn trên nền giấy điệp.
- `read_p3`, `read_p4`, hình câu q2, bốn lựa chọn q3 vẽ Trái Đất theo bộ mảnh chung của Discoverer #7.
- **Thí nghiệm:** không vẽ tay, không vẽ bé; cốc trắng trơn không chữ, không nhãn. Icon đồ dùng `cup`, `paper`, `crayons`, `sticky_tape` từ thư viện chung.
- **Ảnh thật (designer đã chọn 03/12): bốn** (`read_p1` Bắc Đẩu trên cồn cát NPS, `read_p2` vệt sao "Star stack" trên ngọn cây, `read_p5` Lạp Hộ lúc chạng vạng ráng hồng có cả Sao Kim, Thiên Lang và một mái nhà nhỏ ở góc, thẻ thưởng tinh vân Lạp Hộ Hubble 2006). Mượn, không tìm mới: `read_p1` Scientist #1 bài 7 (w1); `read_p3`, `q3_*` bài 2 (w2); `q1_galaxy`, `read_p2`, `q1_comet` bài 1 (thẻ q1; `q1_comet` bài 1 là bản chép ảnh Discoverer, `same_as` không trỏ thẳng sang Discoverer).
- **`arrange_high` là hình vẽ giấy cắt trực tiếp** (không `same_as`): bài 7 q1 mượn làm thẻ từ 1:1 cùng ba thẻ giấy cắt khác.
- **Hình vẽ mới (giấy cắt): ba mươi chín** (`read_p3`, `read_p4`; ba `think`; năm thẻ Chơi và nền; ba Dự đoán; bốn bước mới; hình câu q2 và bốn lựa chọn q2; bốn lựa chọn q3; bốn lựa chọn q5; hình câu hỏi mở; một hình q4 mới, xem bảng).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, thẻ từ `q1_constellation`, từ `pattern` | 3 |
| `read_p2` | đoạn hai, hình câu q1 (ẩn), từ `north_star` | 3 |
| `read_p5` | đoạn năm, hình câu q3 (ẩn), từ `constellation` | 3 |
| `arrange_high` | thẻ Chơi (ô mốc), hình câu q6 (hiện) | 2 |
| `arrange_hidden` | thẻ Chơi, từ `glare` | 2 |
| `exp_pred_same` | Dự đoán, bước bốn, Quan sát | 3 |
| `exp_pred_apart`, `exp_pred_flip` | Dự đoán, Quan sát | 2 mỗi ảnh |
| `exp_s3` | bước ba, hình câu q5 (ẩn) | 2 |
| `q4` | hình câu q4 (hiện) | 1 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: `read_p1` Scientist #1 bài 7 (w1), bốn lựa chọn w2 (bài 2), bốn thẻ q1, bốn lựa chọn q2, bốn lựa chọn q3, `q4` (q4), bốn lựa chọn q5, `arrange_high` (q6). Không ảnh nào hiện hai lần.

## Ghi chú cho dev

- > SK-130 (07/12): viết lại theo K1–K16, nháp AI, chưa người duyệt. Từ `pattern` (id `465464b2-d7db-4f5c-870a-f150302086e1`) khôi phục `tier: extra`; `term_keys` (từ in đậm) vẫn `constellation, north_star, glare`. `version` các câu không đổi (đổi chữ cùng nghĩa), trừ nếu `validate` báo khác.
- **Block và format:** Khởi động `true_false` (w1, ôn `he-mat-troi-va-trong-luc/mat-troi-o-giua`), `single_choice` (w2, ôn `cac-vi-sao-va-vu-tru/sao-co-nhieu-mau`). Đọc: `read_passage` (năm đoạn, `stop.after: 4`, ba `think`, một `fact` ở đoạn hai, ba từ in đậm, trong đó `**constellations**{constellation}`, `**North Star**{north_star}`), `word_list` (ba từ core). Chơi: `arrange_board` `cycle` (năm ô, `fixed: arrange_s1`, bốn thẻ bé đặt, `background_image`). Thí nghiệm: `home_experiment` (bốn đồ dùng `cup`, `paper`, `crayons`, `sticky_tape`; ba Dự đoán; năm bước, `adult.*` ở bước bốn; ba Quan sát). Quiz: `fill_blank_bank`, `multi_choice` (ba đúng), `single_choice` ×2, `true_false` ×2 (q6 lời Na). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `orion` (`common`, bộ `universe`).
- **Tham chiếu:** `misconception: constellation_stars_close` (q6) → `_topic.md`. Ảnh mượn Scientist #1 bài 7, bài 1 và 2 chủ đề này, Discoverer *Hệ Mặt Trời* bài 7.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn ≈ 230 từ (EN dài nhất ≈ 249 ký tự, VI dài nhất ≈ 258 ký tự; đoạn hai EN 249 và đoạn năm VI 255 sát trần, dev kiểm `SK102 fit` gap ≥ 0); câu Dừng lại nghĩ 13; mục tiêu thí nghiệm 10; bước dài nhất 21 (bước bốn, gồm `adult`); giải thích 34; câu hỏi mở 12; câu mẫu 25; ý dài nhất 5. Câu EN dài nhất mười lăm từ (đoạn hai câu ba; `prompt` q5 hai câu mười và chín).
- **An toàn (tự rà):** đồ dùng không có chữ cấm; không kéo (xé tay), không nếm, ngửi, ăn; không chụp, quay, gửi; câu `safety` nói chỗ đặt cốc. `adult.*` ở bước bốn (người lớn xếp cốc).
- **Giọng đọc:** VI không chữ số; nghe thử "Lạp Hộ", "Bắc Đẩu" (chỉ ở ghi chú), "Chức Nữ", "Ri-gen", "Bê-tên-giơ", "tám mươi tám", "mười hai nghìn năm", "chữ W" (giọng VI đọc "W" thế nào; nếu lạ, đổi thành "hình chữ W" vẫn đọc chữ cái: báo để biên tập đổi sang "hình như con dơi dang cánh" hay "hình răng cưa"). EN nghe thử "Polaris", "Orion", "Vega", "eighty-eight", "constellations".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** constellation, ladle, plough, Polaris, glare, travellers, crouch, sideways, viewpoint, orbit, seasonal.
