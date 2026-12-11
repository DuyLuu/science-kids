---
id: 519056eb-0785-4ed5-90f4-a4a669448d8d
topic: cac-vi-sao-va-vu-tru
slug: vu-tru-bat-dau-the-nao
order: 8
stage: review
est_minutes: 13
sensitive: false
archived: false
ai_draft: true
thinking_tool: causal_chain
---

## Tiêu đề
en: How did the universe begin?
vi: Vũ trụ bắt đầu thế nào?
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (bài 8).
> SK-130 (07/12): viết lại theo K1–K16, nháp AI, chưa người duyệt.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-103, ngày 03/12/2026 (người soạn bài 5–8). Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can explain how the universe began and grew, using evidence from light.
vi: Em giải thích được vũ trụ bắt đầu và lớn lên thế nào, dựa vào bằng chứng từ ánh sáng.
> **Bài capstone** (`tier: 4`, `capstone: true` ở `_topic.md`): trả lời lại Câu hỏi lớn "What are stars, and how big is the universe?" (câu hỏi mở) và nối nhiều mạch của chủ đề (R4 SK-081, Scientist nối ít nhất hai mạch): ánh sáng là bằng chứng về quá khứ (bài 6; đoạn một, câu q5), quy mô và thiên hà (bài 4, 5; đoạn một, hai), đời ngôi sao và siêu tân tinh (bài 1; đoạn bốn, năm), hành tinh hình thành (bài 7; đoạn năm), trọng lực (Scientist #1 bài 2; đoạn bốn). Chơi ráp một chuỗi lớn sáu ô từ vũ trụ sơ khai tới Mặt Trời và Trái Đất, thẻ lấy ý của các bài trước.
> Độ sâu cho trẻ mười tuổi (`_topic.md` ghi chú SK-100, [CẦN KIỂM] độ sâu): chỉ ba ý "thiên hà rời xa nhau, vũ trụ đang nở ra"; "xưa kia mọi thứ ở sát nhau, rất nóng và đặc"; "nguội đi thì trọng lực tạo sao, thiên hà, hành tinh". Không dạy: lạm phát vũ trụ, vật chất tối, năng lượng tối, "trước Vụ Nổ Lớn là gì", hình dạng vũ trụ. Không hình nào vẽ Vụ Nổ Lớn thành vụ nổ từ một điểm (ý sai `big_bang_explosion`).
> G1–G5: tên bài nói về vũ trụ, không người (không nhắc tên nhà khoa học tìm ra định luật Hubble, G2), không nước. Câu trả lời của bài là mô hình khoa học dựa trên bằng chứng; câu q5 hỏi cách ta biết.

## Ý chính
1.en: Galaxies are moving apart, so the universe is expanding.
1.vi: Các thiên hà đang rời xa nhau, nên vũ trụ đang nở ra.
2.en: Long ago, everything was packed close together and very hot.
2.vi: Từ rất lâu, mọi thứ ở sát gần nhau và rất nóng.
3.en: As the universe cooled, gravity built stars and galaxies.
3.vi: Khi vũ trụ nguội đi, trọng lực tạo nên các ngôi sao và thiên hà.
> K1–K16 (SK-130, 07/12): bậc dựng lại (năm tiêu chí nặng trượt: K1, K3, K4, K5, K14); trước trượt 10/16 → sau 0/16; K14 = 3 (expand, dense, Big Bang; "evidence" là từ cách làm khoa học đã gặp ở các bài trước, không tính); bỏ "hiđrô", "hê-li", mọi mốc "tỉ năm", "hàng trăm triệu năm" (K16) và câu mẫu "fusion" (bài 1 đã bỏ "fusion"); thêm so sánh xe buýt đông, bát canh nóng.
> Từ cụ thể tới trừu tượng: điều đo được hôm nay (thiên hà rời xa) → suy ngược về quá khứ (mọi thứ sát nhau, nóng) → từ đó tới sao, thiên hà, hành tinh. Câu EN chín, mười, chín từ.
> Ghép ý chính với câu đầu đoạn đọc (đếm tay, máy kiểm lại): ý một ↔ đoạn một ("Are galaxies standing still, or moving?": galaxies, moving); ý hai ↔ đoạn ba ("So rewind time: everything packs closer together.": everything, pack, together); ý ba ↔ đoạn bốn ("Like hot soup, the young universe cooled as it grew.": universe, cooled). Đoạn hai (quả bóng bay) và năm (sao già nổ, hành tinh mới) không ghép ý chính. [Chỗ hẹp: ý ba chỉ chung đúng hai từ với câu đầu đoạn bốn; nếu `validate --key-points` báo thiếu thì thêm "stars" hoặc "gravity" vào câu đầu đoạn bốn.]

## Khởi động

> Ba câu, hai dạng (bài capstone ôn rộng như Scientist #1 bài 8): w1 `single_choice` ôn bài 1 (sao mới hình thành trong tinh vân; nền cho đoạn bốn), w2 `true_false` ôn bài 6 (thiên hà xa cho thấy quá khứ; nền cho đoạn một và câu q5), w3 `true_false` ôn bài 5 (trọng lực gom thiên hà; nền cho đoạn bốn). DOK một. Giãn cách: bài 6 khoảng hai ngày, bài 5 khoảng ba ngày, bài 1 khoảng một tuần. w2 đáp án Sai, w3 Đúng.

### w1
id: f201643b-6477-43c8-9733-887ead490cc6
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di
prompt.en: Where do new stars form?
prompt.vi: Những ngôi sao mới hình thành ở đâu?
image.brief: Dùng lại hình `arrange_nebula` ở bài `cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di`.
image.alt.en: A soft cloud of gas and dust in space
image.alt.vi: Đám mây khí và bụi mềm trong vũ trụ
hint.en: Think about the giant clouds where gravity makes clumps.
hint.vi: Em nghĩ tới những đám mây khổng lồ nơi trọng lực gom khí thành cục.
explanation_correct.en: Yes. Gravity pulls clumps of a nebula together into new stars.
explanation_correct.vi: Đúng rồi. Trọng lực kéo các cục khí trong tinh vân lại thành sao mới.
explanation_wrong.en: New stars form inside nebulas, giant clouds of gas and dust.
explanation_wrong.vi: Sao mới hình thành trong tinh vân, những đám mây khí và bụi khổng lồ.
> Bốn lựa chọn là ảnh chụp thật mượn bài 1, Scientist #1 bài 2 và Discoverer *Hệ Mặt Trời* bài 5, 7. Hình câu hỏi giấy cắt (app ẩn).

#### option w1_nebula
correct: true
label.en: In clouds of gas and dust
label.vi: Trong những đám mây khí và bụi
image.brief: Dùng lại hình `read_p2` ở bài `cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di`.
image.alt.en: Tall clouds of gas and dust in space
image.alt.vi: Những cột mây khí và bụi cao vút trong vũ trụ

#### option w1_comet
correct: false
feedback.en: Comets are small icy balls. They cannot make stars.
feedback.vi: Sao chổi là những khối băng nhỏ. Chúng không tạo ra sao được.
label.en: Inside comets
label.vi: Bên trong sao chổi
image.brief: [ảnh] Chép nguyên ảnh `explore_comet` của Discoverer bài `he-mat-troi/sao-choi-thien-thach-va-sao-bang`, giữ credit (ESO/Sebastian Deiries, CC BY 4.0; `same_as` không sang nhóm tuổi khác), **thêm crop 4:5** lệch trái giữ đầu sao chổi và gốc đuôi: sao chổi McNaught trên chân trời lúc chạng vạng. Từ khoá tìm ảnh (EN): Comet McNaught twilight ESO
image.alt.en: A fuzzy light with a long glowing tail
image.alt.vi: Đốm sáng mờ có cái đuôi dài phát sáng

#### option w1_planet
correct: false
feedback.en: Planets form around stars. Stars do not form on planets.
feedback.vi: Hành tinh hình thành quanh ngôi sao. Ngôi sao không hình thành trên hành tinh.
label.en: On planets
label.vi: Trên các hành tinh
image.brief: [ảnh] Chép nguyên ảnh `explore_mars` của Discoverer bài `he-mat-troi/cac-hanh-tinh-da`, giữ crop và credit: Sao Hoả đỏ cam chụp bằng Hubble năm 2003 (NASA, ESA, Hubble Heritage Team; phạm vi công cộng), có chỏm băng trắng. Từ khoá tìm ảnh (EN): Mars Hubble 2003 polar cap
image.alt.en: A red-orange planet
image.alt.vi: Hành tinh màu đỏ cam

#### option w1_moon
correct: false
feedback.en: The Moon is rock. It has no gas to make a star.
feedback.vi: Mặt Trăng là đá. Nó không có khí để tạo ra một ngôi sao.
label.en: Inside the Moon
label.vi: Bên trong Mặt Trăng
image.brief: Dùng lại hình `arrange_moon` ở bài `he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat`.
image.alt.en: The full Moon against a black sky
image.alt.vi: Trăng tròn trên nền trời đen

### w2
id: 58aabf27-9c22-470c-94e6-3cb5a48736d9
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cac-vi-sao-va-vu-tru/nam-anh-sang
prompt.en: We see faraway galaxies exactly as they are today.
prompt.vi: Ta thấy những thiên hà ở rất xa đúng như chúng đang là hôm nay.
image.brief: Dùng lại hình `read_p5` ở bài `cac-vi-sao-va-vu-tru/nam-anh-sang`.
image.alt.en: Countless faraway galaxies, some just tiny red dots
image.alt.vi: Vô số thiên hà rất xa, có cái chỉ là chấm đỏ nhỏ xíu
answer: false
hint.en: Think about how long their light has been travelling.
hint.vi: Em nghĩ xem ánh sáng của chúng đã đi bao lâu.
explanation_correct.en: Faraway galaxies look as they were when their light left, long ago.
explanation_correct.vi: Những thiên hà rất xa trông như lúc ánh sáng rời chúng, từ rất lâu.
explanation_wrong.en: It is false. Their light is very old, so we see their past.
explanation_wrong.vi: Câu này sai. Ánh sáng của chúng rất cũ, nên ta thấy quá khứ của chúng.
feedback_true.en: Their light took a very long time to arrive. We see their past.
feedback_true.vi: Ánh sáng của chúng đi rất lâu mới tới. Ta thấy quá khứ của chúng.
> Đáp án Sai: `explanation_correct` đứng một mình (thẻ ôn).

### w3
id: 7f38aec7-a8b9-461d-a5c6-8204c145e62b
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cac-vi-sao-va-vu-tru/thien-ha-va-vu-tru
prompt.en: Gravity gathers galaxies into groups and clusters.
prompt.vi: Trọng lực gom các thiên hà thành nhóm và thành đám.
image.brief: Dùng lại hình `read_p3` ở bài `cac-vi-sao-va-vu-tru/thien-ha-va-vu-tru`.
image.alt.en: Five galaxies close together, two of them colliding
image.alt.vi: Năm thiên hà ở sát nhau, hai thiên hà đang va vào nhau
answer: true
hint.en: Think about the pull that everything with mass has.
hint.vi: Em nghĩ tới lực kéo mà mọi vật có khối lượng đều có.
explanation_correct.en: Yes. Gravity holds galaxies together in groups and clusters.
explanation_correct.vi: Đúng rồi. Trọng lực giữ các thiên hà lại với nhau thành nhóm và đám.
explanation_wrong.en: It is true. Gravity pulls galaxies into groups and huge clusters.
explanation_wrong.vi: Câu này đúng. Trọng lực kéo các thiên hà thành nhóm và những đám khổng lồ.
feedback_false.en: Gravity pulls on all mass, even whole galaxies.
feedback_false.vi: Trọng lực kéo mọi vật có khối lượng, kể cả cả một thiên hà.

## Đọc

> Câu hỏi trục: How did the universe become so big? · Vũ trụ đã lớn lên như thế nào?
> SK-130: năm đoạn, một trăm bảy mươi bảy từ EN (đếm tay: ba mươi tám, ba mươi bảy, bốn mươi hai, ba mươi ba, hai mươi bảy), mỗi câu tối đa mười hai từ. Ký tự EN (bỏ `**`, `{key}`, đếm tay): khoảng 207 · 205 · 227 · 185 · 165, dài nhất đoạn ba khoảng hai trăm hai mươi bảy. VI khoảng 205 · 215 · 217 · 195 · 175, dài nhất đoạn ba khoảng hai trăm mười bảy. Đều dưới mức chắc chắn 241 (EN) hoặc 254 (VI). Máy đếm lại.
> Mạch: hôm nay gần như mọi thiên hà rời xa ta, ánh sáng đỏ hơn là bằng chứng → quả bóng bay: không gian giãn ra khắp nơi, không có tâm → tua ngược: mọi thứ sát nhau, đặc, rất nóng (xe buýt đông); Vụ Nổ Lớn không phải vụ nổ trong khoảng trống → nguội đi (bát canh nóng), trọng lực tạo sao và thiên hà đầu tiên → sao già nổ, rải khí, sao và hành tinh mới; vũ trụ vẫn đang nở ra (đoạn một và năm trả lời câu hỏi trục). Nối đoạn: "So", "Like…", "Then". Câu hỏi dẫn ở đoạn một.
> K15 đoạn ba: câu một ("rewind") là bước suy ngược, tính là câu đỡ; câu hai (đặc, xe buýt) là câu đỡ định nghĩa; ba câu sự kiện mới: vũ trụ non trẻ đặc và nóng, tên Vụ Nổ Lớn, không phải vụ nổ. [Chỗ hơi chủ quan: người duyệt xem có tính câu một là sự kiện thứ tư không.]
> Dừng lại nghĩ sau đoạn ba: vũ trụ sơ khai rất nóng, khi nở ra thì sao; đoạn bốn trả lời. Không chấm (D6).
> Từ in đậm: evidence, expanding (đoạn một), dense, Big Bang (đoạn ba).
> Hình: hai ảnh thật (thiên hà rất trẻ của Webb; đĩa bụi tạo hành tinh quanh sao trẻ) và ba sơ đồ giấy cắt (thiên hà rời xa nhau; quả bóng bay; vũ trụ sơ khai nóng sáng khắp nơi, không có tâm).

### read
id: 250fe8b3-995e-477d-bac6-3232bd783fe3
type: read_passage
version: 1
stop.after: 3
stop.question.en: The early universe was extremely hot. What happened as it expanded?
stop.question.vi: Vũ trụ thuở sơ khai cực kỳ nóng. Khi nở ra, nó đã thế nào?

#### paragraph read_p1
text.en: Are galaxies standing still, or moving? Almost all are moving away from us. The farther away a galaxy is, the faster it goes. Their light is the **evidence**: it looks redder. So the whole universe is **expanding**{expand}.
text.vi: Các thiên hà đứng yên hay đang chuyển động? Gần như tất cả đều đang rời xa ta. Thiên hà càng ở xa thì đi càng nhanh. Ánh sáng của chúng là bằng chứng: nó trông đỏ hơn. Vậy cả vũ trụ đang nở ra.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung ngang nền vũ trụ chàm sẫm: một thiên hà xoắn ốc nhỏ ở giữa khung; quanh nó sáu thiên hà nhỏ (xoắn ốc, bầu dục) rải ra các phía, mỗi thiên hà có hai bản mờ hơn nằm phía gần giữa (chuyển động ra ngoài vẽ bằng bản trước mờ hơn); thiên hà càng xa giữa thì các bản cách nhau càng rộng. Thiên hà ở xa nhất ánh màu đỏ cam hơn. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): expanding universe galaxies moving apart illustration
image.alt.en: Galaxies drifting outward, the farthest moving fastest
image.alt.vi: Các thiên hà trôi ra xa, thiên hà xa nhất đi nhanh nhất
> [CẦN KIỂM] (1) Ánh sáng từ thiên hà xa bị dịch về phía đỏ; thiên hà càng xa rời đi càng nhanh (định luật Hubble–Lemaître). (2) Vài thiên hà rất gần, như Tiên Nữ, đang tiến về phía ta (bài 5), nên chữ nói "almost all". (3) "Stretched and redder" là cách nói cho trẻ về dịch chuyển đỏ do vũ trụ giãn nở. Nguồn (chưa mở): NASA Science, "What is the Big Bang?", https://spaceplace.nasa.gov/big-bang/ ; NASA, "Hubble's Law" (Imagine the Universe). Màu đỏ ở đây là ánh sáng bị kéo giãn, khác ý "sao đỏ nguội hơn" của bài 2: chữ không nối hai ý này; người duyệt xem có cần một câu phân biệt.
> [CẦN KIỂM] (SK-130) Đoạn một bỏ "stretched" và "faster it moves away", chỉ còn "it looks redder" (ánh sáng thiên hà xa dịch về phía đỏ); "Are galaxies standing still, or moving?" là câu hỏi mở đoạn, không thêm sự kiện. Bỏ chữ "must" ("hẳn") để câu kết gọn.

#### paragraph read_p2
text.en: Think of dots drawn on a balloon. Blow it up. Every dot moves away from every other dot. No dot is the centre. Space stretches the same way, everywhere at once. The galaxies are like the dots.
text.vi: Em hãy nghĩ tới những chấm vẽ trên một quả bóng bay. Thổi bóng to lên, chấm nào cũng rời xa mọi chấm khác. Không chấm nào là chính giữa. Không gian cũng giãn ra như vậy, ở mọi nơi cùng một lúc. Các thiên hà giống như những chấm ấy.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung ngang nền kem nhạt: hai quả bóng bay xanh lam cạnh nhau, cùng sáu chấm vàng ở cùng chỗ trên mặt bóng; quả trái nhỏ và mờ hơn (lúc trước), quả phải to hơn, các chấm cách nhau xa hơn. Không dây buộc rủ dài, không người, không tay, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): balloon expanding universe dots
image.alt.en: A small balloon and a bigger one, dots spread apart
image.alt.vi: Quả bóng nhỏ và quả bóng to hơn, các chấm xa nhau hơn
> Giới hạn của mô hình (người duyệt xem): thiên hà không phình to như chấm vẽ; mặt bóng là hai chiều. Chữ chỉ dùng ý "mọi chấm rời xa nhau, không chấm nào là tâm". Không có thí nghiệm bóng bay (chủ đề đã có ba thí nghiệm; bóng bay nổ có thể làm trẻ giật mình): bé chỉ nghĩ qua hình.

#### paragraph read_p3
text.en: So rewind time: everything packs closer together. Lots of stuff in little room is **dense**, like a crowded bus. The young universe was dense and extremely hot. We call that beginning the **Big Bang**{big_bang}. It was not a bang in empty space.
text.vi: Vậy tua ngược thời gian: mọi thứ ép lại gần nhau. Nhiều thứ trong chỗ nhỏ là đặc, như xe buýt đông nghẹt. Vũ trụ non trẻ đặc và cực kỳ nóng. Ta gọi khởi đầu ấy là Vụ Nổ Lớn. Đó không phải vụ nổ giữa khoảng không trống.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), mẫu `glowField` (dùng chung cho `arrange_hot` và ba `think`): kín cả khung là một lớp sáng trắng vàng đều khắp, dày đặc hạt li ti, không có tâm, không có tia toả ra từ một điểm, không viền. Không mũi tên, không chữ, không số. **Không** vẽ hình vụ nổ; hình nổ chỉ có ở `arrange_explode` (siêu tân tinh: lõi chói, tia, vỏ khí) và `q2_exploding` (mảnh bóng bay văng ra), hai kiểu khác hẳn nhau và khác lớp sáng này. Từ khoá tìm ảnh (EN): hot early universe glow
image.alt.en: A hot, bright glow filling everywhere, with no centre
image.alt.vi: Một vùng sáng nóng phủ khắp nơi, không có tâm
> [CẦN KIỂM] (1) Vũ trụ khoảng mười ba phẩy tám tỉ năm tuổi. (2) Vụ Nổ Lớn là sự giãn nở của chính không gian, xảy ra ở mọi nơi, không phải vụ nổ ở một điểm trong khoảng trống có sẵn. (3) "Packed close together" nói về vũ trụ nhìn thấy được; chữ cho trẻ không nói "một điểm nhỏ". Nguồn (chưa mở): NASA Space Place, "What is the Big Bang?"; NASA Science, "Universe: Overview", https://science.nasa.gov/universe/overview/ . Câu cuối đoạn là nơi bác ý sai `big_bang_explosion` (câu q6). Giọng đọc: nghe thử "Vụ Nổ Lớn". SK-130: đoạn ba không còn "gần mười bốn tỉ năm" (K16; ý (1) chỉ còn ở ghi chú nguồn).
> [CẦN KIỂM] (SK-130, so sánh mới) (1) "Nhiều thứ trong chỗ nhỏ là đặc, như xe buýt đông nghẹt": định nghĩa "đặc" bằng mật độ, quen thuộc với trẻ; (2) câu "everything packs closer together" nói về vũ trụ quan sát được (khớp ý (3) bên trên), chữ không nói "một điểm".

#### think read_think_cooled
label.en: It cooled down
label.vi: Nó nguội dần
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung tròn: lớp sáng trắng vàng ở mép trên chuyển dần xuống cam, đỏ sẫm, rồi chàm tối ở mép dưới, trong vùng tối có vài đốm sao xanh lam nhỏ. Không mũi tên, không chữ. Ba lựa chọn Dừng lại nghĩ cùng khung tròn. Từ khoá tìm ảnh (EN): early universe cooling first stars
image.alt.en: A glow fading from white to dark, with first stars
image.alt.vi: Vùng sáng nhạt dần từ trắng tới tối, có những ngôi sao đầu tiên

#### think read_think_hotter
label.en: It got even hotter
label.vi: Nó còn nóng hơn nữa
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn: lớp sáng trắng chói hơn nữa kín khung, quầng trắng xanh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): bright white glow
image.alt.en: An even brighter, whiter glow
image.alt.vi: Vùng sáng còn trắng và chói hơn

#### think read_think_same
label.en: It stayed just as hot
label.vi: Nó vẫn nóng như cũ
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn: lớp sáng trắng vàng giống hệt hình đoạn ba. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): hot early universe glow
image.alt.en: The same hot, bright glow as before
image.alt.vi: Vùng sáng nóng y như trước
> Ba hình là kết quả, không chấm; đoạn bốn trả lời. Câu hỏi hai câu, sáu và năm từ; lựa chọn dài nhất năm từ.

#### paragraph read_p4
text.en: Like hot soup, the young universe cooled as it grew. Then gravity pulled gas into huge clumps. The first stars lit up, and the first galaxies grew. This took a very long time.
text.vi: Như bát canh nóng, vũ trụ non trẻ nguội dần khi lớn lên. Rồi trọng lực kéo khí thành những cục khổng lồ. Những ngôi sao đầu tiên sáng lên, rồi những thiên hà đầu tiên lớn dần. Việc này mất rất lâu.
image.brief: [ảnh] Một vùng trường sâu JADES của kính Webb, bản "clean" không chữ, không vòng đánh dấu (ESA/Webb weic2317c, CC BY 4.0; trang gốc và Commons đều ghi CC BY 4.0): nền đen lấm tấm những thiên hà nhỏ xíu, nhiều chấm đỏ cam rất mờ. **Khác** trường sâu đầu tiên của Webb (bài 5) và trường siêu sâu Hubble (bài 6). Từ khoá tìm ảnh (EN): JADES Webb deep field clean
image.alt.en: Faint, young galaxies from the early universe
image.alt.vi: Những thiên hà trẻ, mờ từ vũ trụ thuở sơ khai
fact.en: Part of the water you drink is as old as the universe!
fact.vi: Một phần nước em uống già bằng cả vũ trụ!
> [CẦN KIỂM] (1) Hạt nhân hiđrô, hê-li hình thành trong vài phút đầu; nguyên tử trung hoà khoảng ba trăm tám mươi nghìn năm sau. (2) Những ngôi sao đầu tiên sáng lên khoảng một trăm tới hai trăm triệu năm sau Vụ Nổ Lớn. (3) Hầu hết hiđrô trong vũ trụ (cả trong nước) có từ thời đó. Nguồn (chưa mở): NASA Science, "Universe: Overview"; NASA, "Webb: Early Universe", https://science.nasa.gov/mission/webb/early-universe/ . "Formed" gộp hai mốc (1) cho trẻ. `fact` không trùng `fact` thẻ thưởng.
> [CẦN KIỂM] (SK-130, thay đổi) (1) Đoạn bốn không còn "hydrogen and helium" và "hundreds of millions of years" (K14, K16): chỉ còn "This took a very long time". (2) So sánh mới "Like hot soup, the young universe cooled as it grew": canh nóng nguội dần khi để lâu; so sánh chỉ nói "nguội đi dần". (3) `fact` đổi thành "Part of the water you drink is as old as the universe!": phần hiđrô trong phân tử nước có từ ngay sau Vụ Nổ Lớn, phần ôxi thì do sao tạo ra; câu "một phần nước" nói đúng phần hiđrô, người duyệt xem có chấp nhận cách nói đơn giản hoá này không (nếu không, dùng phương án "The hydrogen in water is as old as the universe!" nhưng cần thêm từ "hydrogen", sẽ tăng K14).

#### paragraph read_p5
text.en: Then those first stars grew old and exploded. Their gas spread out. From it came new stars, and planets like Earth. The universe is still expanding today.
text.vi: Rồi những ngôi sao đầu tiên ấy già đi và nổ tung. Khí của chúng toả ra khắp nơi. Từ đó có những ngôi sao mới, và hành tinh như Trái Đất. Ngày nay vũ trụ vẫn đang nở ra.
image.brief: [ảnh] Đĩa bụi tạo hành tinh quanh ngôi sao trẻ HL Tauri chụp bằng ALMA (ALMA (ESO/NAOJ/NRAO), CC BY 4.0; eso1436a): những vòng sáng cam đồng tâm xen các khe tối trên nền đen; bản không chữ, cắt 1,2:1. Từ khoá tìm ảnh (EN): HL Tauri ALMA protoplanetary disc
image.alt.en: Rings of dust around a young star, making planets
image.alt.vi: Những vòng bụi quanh một ngôi sao trẻ, nơi hành tinh đang hình thành
> [CẦN KIỂM] (1) Nguyên tố nặng hơn hê-li được tạo trong sao và vụ nổ siêu tân tinh, rồi góp vào thế hệ sao, hành tinh sau (bài 1 đoạn năm). (2) Hệ Mặt Trời hình thành khoảng bốn phẩy sáu tỉ năm trước. (3) Các khe trong đĩa HL Tauri có thể do hành tinh đang hình thành. Nguồn (chưa mở): NASA Science, "Solar System: Overview"; ESO, "ALMA image of HL Tauri" (eso1436). Nối bài 1, bài 7 và Scientist #1.
> [CẦN KIỂM] (SK-130) Đoạn năm bỏ "Our Sun and Earth formed about four and a half billion years ago" và "living things" (K16, K15); câu "Their gas spread out. From it came new stars, and planets like Earth" giữ ý nguyên tố từ sao già góp vào thế hệ sao và hành tinh sau (ý (1)).

### new_words
id: f669d8f8-9673-49cb-9f4c-1360092f5861
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: evidence, expand, dense, big_bang

## Chơi

> **Ráp hình lớn của chủ đề** `arrange_board` / `row` (khớp `thinking_tool: causal_chain`): chuỗi từ vũ trụ sơ khai tới Mặt Trời và Trái Đất. Mỗi thẻ là ý của một bài: vũ trụ nóng, đặc và nở ra, nguội đi (bài này); khí tụ thành sao đầu tiên (bài 1, trọng lực Scientist #1 bài 2); sao tụ thành thiên hà (bài 4, 5); sao già nổ, rải chất mới (bài 1); Mặt Trời và các hành tinh hình thành (bài 7, Scientist #1).
> Sáu ô, ô một (vũ trụ sơ khai) đặt sẵn, bé đặt năm thẻ (mức cao nhất của `arrange_card_count` Scientist; bậc 4 "ráp hình lớn" bảng SK-081, như Scientist #1 bài 8). Chế độ `check_all`.
> Cả bảng là giấy cắt style E, thẻ vuông, cùng nền chàm (thẻ đầu sáng nhất, nền tối dần qua các thẻ như vũ trụ nguội đi; không lộ thứ tự vì thẻ nào cũng có vật sáng ở giữa). Không trùng câu Quiz (Quiz không có `order_sequence`; q3 hỏi vũ trụ sơ khai ra sao, q5 hỏi cách ta biết).

### arrange
id: c4733e9c-e68f-4edd-8cd1-2bf923884d32
type: arrange_board
version: 1
layout: row
prompt.en: How did we get here? Build the story from the very beginning.
prompt.vi: Ta đã có mặt ở đây thế nào? Em ráp câu chuyện từ thuở ban đầu nhé.
fixed: arrange_s1
messages.start.en: The young universe is set. What happened as it grew?
messages.start.vi: Vũ trụ non trẻ đã đặt sẵn. Khi nó lớn lên, chuyện gì đã xảy ra?
messages.done.en: Yes! From a hot beginning to stars, galaxies and our own Earth.
messages.done.vi: Đúng rồi! Từ thuở ban đầu nóng rực tới các ngôi sao, thiên hà và Trái Đất của chúng ta.

#### slot arrange_s1
answer: arrange_hot

#### slot arrange_s2
answer: arrange_cool

#### slot arrange_s3
answer: arrange_first_stars

#### slot arrange_s4
answer: arrange_galaxies

#### slot arrange_s5
answer: arrange_explode

#### slot arrange_s6
answer: arrange_sun_earth

#### card arrange_hot
label.en: A hot, dense young universe
label.vi: Vũ trụ non trẻ, nóng và đặc
image.brief: [hình vẽ] Giấy cắt style E (SK-103), thẻ vuông: kín thẻ là lớp sáng trắng vàng chói, dày đặc hạt li ti, đều khắp, không tâm, không tia toả từ một điểm. Sáu thẻ cùng khung vuông, mỗi thẻ có một vật sáng ở giữa. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): hot early universe glow
image.alt.en: A card filled with a hot, bright glow
image.alt.vi: Tấm thẻ kín một vùng sáng nóng rực

#### card arrange_galaxies
label.en: Stars gather into galaxies
label.vi: Các ngôi sao tụ thành thiên hà
image.brief: [hình vẽ] Giấy cắt style E (SK-103), thẻ vuông nền chàm sẫm: hai thiên hà nhỏ (một xoắn ốc, một bầu dục) lấm tấm chấm sao. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): spiral and elliptical galaxies
image.alt.en: Two small galaxies full of stars
image.alt.vi: Hai thiên hà nhỏ đầy sao
feedback.en: Galaxies are huge groups of stars, so the first stars came before them.
feedback.vi: Thiên hà là nhóm sao khổng lồ, nên những ngôi sao đầu tiên có trước.

#### card arrange_cool
label.en: It expands and cools
label.vi: Vũ trụ nở ra và nguội đi
image.brief: [hình vẽ] Giấy cắt style E (SK-103), thẻ vuông: lớp sáng chuyển từ cam ở giữa ra đỏ sẫm, rồi chàm ở bốn mép, các hạt li ti thưa ra. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): universe cooling orange red glow
image.alt.en: A glow fading from orange to dark red
image.alt.vi: Vùng sáng nhạt dần từ cam sang đỏ sẫm
feedback.en: First the universe had to cool, or nothing could clump together.
feedback.vi: Trước hết vũ trụ phải nguội đi, nếu không thì chẳng gì tụ lại được.

#### card arrange_sun_earth
label.en: The Sun, Earth and planets form
label.vi: Mặt Trời, Trái Đất và các hành tinh hình thành
image.brief: [hình vẽ] Giấy cắt style E (SK-103), thẻ vuông nền chàm sẫm: Mặt Trời vàng hoè trẻ ở giữa, quanh là một đĩa bụi kem và nâu nhạt dẹt, trên đĩa vài hành tinh nhỏ, trong đó Trái Đất (bộ mảnh chung của Discoverer #7, không châu lục thật). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): young Sun protoplanetary disc planets forming
image.alt.en: A young Sun with planets in a dusty disc
image.alt.vi: Mặt Trời trẻ với các hành tinh trong một đĩa bụi
feedback.en: The Sun formed from gas that older stars had spread around.
feedback.vi: Mặt Trời hình thành từ khí do những ngôi sao già hơn rải ra.

#### card arrange_first_stars
label.en: Gas clumps into the first stars
label.vi: Khí tụ lại thành những ngôi sao đầu tiên
image.brief: [hình vẽ] Giấy cắt style E (SK-103), thẻ vuông nền chàm sẫm: những đám khí tím nhạt, giữa đó ba ngôi sao xanh lam to vừa sáng lên. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): first stars forming in gas clouds
image.alt.en: Three blue stars lighting up in purple gas
image.alt.vi: Ba ngôi sao xanh lam sáng lên trong khí tím
feedback.en: Gravity pulls gas into clumps that light up as stars, like in a nebula.
feedback.vi: Trọng lực kéo khí thành cục rồi sáng lên thành sao, như trong tinh vân.

#### card arrange_explode
label.en: Old stars explode
label.vi: Sao già nổ tung
image.brief: [hình vẽ] Giấy cắt style E (SK-103), thẻ vuông nền chàm sẫm: một chấm trắng chói ở giữa, quanh là vòng khí và tia giấy vàng, cam, đỏ toả ra (siêu tân tinh, cùng kiểu `q4_supernova` bài 1, vẽ lại thẻ vuông). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): supernova explosion illustration
image.alt.en: A star bursting, gas flying outwards
image.alt.vi: Một ngôi sao nổ tung, khí bay ra mọi phía
feedback.en: Only stars that have lived and died can spread new stuff.
feedback.vi: Chỉ những ngôi sao đã sống rồi tàn mới rải được chất mới.
> Thẻ trong file không theo thứ tự đúng. `feedback` nói thẻ là hệ quả của điều gì, không nói ô số mấy. `prompt` mười hai từ (hai câu), `start` mười từ (hai câu), `done` mười hai từ; `feedback` dài nhất mười bốn từ.
> Thẻ `arrange_explode` là hình siêu tân tinh (một ngôi sao nổ), khác thẻ `arrange_hot` (sáng đều khắp, không tâm): designer giữ hai hình thật khác để không củng cố ý sai "Vụ Nổ Lớn là một vụ nổ".
> [CẦN KIỂM] Thiên hà đầu tiên và ngôi sao đầu tiên hình thành gần như cùng thời (sao trong các "thiên hà mầm"); thứ tự "sao rồi thiên hà" là đơn giản hoá. Người duyệt xem.

## Quiz

> Hình tư duy: causal_chain (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `true_false` (q1; q6 lời Na), `fill_blank_bank` (q2, câu Từ mới), `multi_choice` (q3, bốn lựa chọn, **một** đáp án đúng), `single_choice` bốn lựa chọn (q4, q5). Một câu misconception: q6 `big_bang_explosion` (thêm vào `_topic.md`).
> Dãy format tf, fbb, mc, sc, sc, tf khác bài 7 (fbb, mc, tf, sc, sc, tf) và bài 4 (tf, fbb, sc, mc, sc, tf). `multi_choice` cả chủ đề: một đúng ở bài 4, 8; hai ở bài 2, 5; ba ở bài 3, 7.
> Câu q5 (DOK 3) là câu capstone: ghép bài 6 (ánh sáng xa là ánh sáng cũ) với bài này (vũ trụ có lịch sử) thành cách ta biết. Kiểu hình: q1, q6 một hình giấy cắt; q2, q3, q4, q5 toàn giấy cắt.

### q1
id: 3521eec8-f8e0-4a1f-bf56-331edea70b99
format: true_false
version: 1
dok: 1
prompt.en: Almost all galaxies are moving away from us.
prompt.vi: Gần như mọi thiên hà đều đang rời xa ta.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: Galaxies drifting outward, the farthest moving fastest
image.alt.vi: Các thiên hà trôi ra xa, thiên hà xa nhất đi nhanh nhất
answer: true
hint.en: Think about what the redder light from faraway galaxies shows.
hint.vi: Em nghĩ xem ánh sáng đỏ hơn từ những thiên hà xa cho ta biết điều gì.
explanation_correct.en: Yes. Almost every galaxy is moving away, because the universe is expanding.
explanation_correct.vi: Đúng rồi. Gần như mọi thiên hà đều đang rời xa, vì vũ trụ đang nở ra.
explanation_wrong.en: It is true. Their redder light shows they are moving away.
explanation_wrong.vi: Câu này đúng. Ánh sáng đỏ hơn của chúng cho thấy chúng đang rời xa.
feedback_false.en: Their light looks redder. That shows they are moving away.
feedback_false.vi: Ánh sáng của chúng trông đỏ hơn. Điều đó cho thấy chúng đang rời xa.

### q2
id: 9c67184c-f791-49be-bdb8-623e42180f73
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `arrange_galaxies`.
image.alt.en: Two small galaxies full of stars
image.alt.vi: Hai thiên hà nhỏ đầy sao
sentence.en: Galaxies keep moving apart, so the universe is {1}.
sentence.vi: Các thiên hà cứ rời xa nhau, nên vũ trụ đang {1}.
answers: q2_expanding
hint.en: Remember the dots on the balloon as it grows.
hint.vi: Em nhớ lại những chấm trên quả bóng bay khi bóng to dần.
explanation_correct.en: Yes. The universe is expanding, carrying galaxies apart like dots on a balloon.
explanation_correct.vi: Đúng rồi. Vũ trụ đang nở ra, đưa các thiên hà rời xa nhau như chấm trên quả bóng bay.
explanation_wrong.en: The word is expanding. Space stretches, so galaxies move apart.
explanation_wrong.vi: Từ cần điền là nở ra. Không gian giãn ra, nên các thiên hà rời xa nhau.
> Câu Từ mới (SK-047), DOK 2: ô trống là từ core `expand` (dạng `expanding`); bé chọn từ hợp với bằng chứng "thiên hà rời xa nhau". Câu không chứa gốc từ. Thẻ `exploding` bắt ý sai `big_bang_explosion`. Bốn thẻ giấy cắt cùng quả bóng bay xanh. Hình câu hỏi app ẩn.

#### bank q2_expanding
label.en: expanding
label.vi: nở ra
image.brief: [hình vẽ] Bản vuông vẽ riêng của cảnh đoạn hai (cùng mẫu bóng bay xanh sáu chấm vàng `balloon`, nền kem): quả nhỏ mờ hơn và quả to hơn, các chấm xa nhau hơn. Vẽ riêng vì ảnh 3:2 cắt vuông thì mất nửa mỗi quả bóng; bốn thẻ q2 cùng khung vuông. Không tay, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): balloon expanding dots spread apart
image.alt.en: A small balloon and a bigger one, dots spread apart
image.alt.vi: Quả bóng nhỏ và quả bóng to hơn, các chấm xa nhau hơn

#### bank q2_shrinking
label.en: shrinking
label.vi: co lại
feedback.en: If it were shrinking, galaxies would move closer, not apart.
feedback.vi: Nếu vũ trụ co lại, các thiên hà sẽ xích lại gần, chứ không rời xa.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng nền kem: quả bóng bay xanh lam to và mờ ở trái, quả nhỏ hơn ở phải, các chấm vàng xích lại gần nhau. Không tay, không mũi tên, không chữ. Bốn thẻ cùng quả bóng xanh, cùng sáu chấm. Từ khoá tìm ảnh (EN): balloon shrinking dots closer
image.alt.en: A big balloon and a smaller one, dots closer
image.alt.vi: Quả bóng to và quả nhỏ hơn, các chấm gần nhau hơn

#### bank q2_still
label.en: standing still
label.vi: đứng yên
feedback.en: Galaxies are moving apart, so the universe is not standing still.
feedback.vi: Các thiên hà đang rời xa nhau, nên vũ trụ không đứng yên.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng nền kem: hai quả bóng bay xanh lam giống hệt nhau, cùng cỡ, chấm ở cùng chỗ. Không tay, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): two identical blue balloons
image.alt.en: Two balloons exactly the same size
image.alt.vi: Hai quả bóng bay to y như nhau

#### bank q2_exploding
label.en: exploding
label.vi: nổ tung
feedback.en: Nothing is blowing apart from one spot. Space itself is stretching.
feedback.vi: Không có gì nổ tung ra từ một chỗ. Chính không gian đang giãn ra.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng nền kem: một quả bóng bay xanh lam vỡ thành nhiều mảnh giấy văng ra từ một điểm. Không tay, không người, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): balloon bursting pieces
image.alt.en: A balloon bursting into pieces
image.alt.vi: Quả bóng bay vỡ thành nhiều mảnh

### q3
id: 5cf92ad0-ba8e-44ea-b6bc-34fca6efdbcf
format: multi_choice
version: 1
dok: 2
prompt.en: Which describes the universe soon after the Big Bang?
prompt.vi: Điều nào tả đúng vũ trụ ngay sau Vụ Nổ Lớn?
instruction.en: Pick the right answer or answers.
instruction.vi: Em chọn đáp án đúng (có thể nhiều hơn một).
> version giữ 1 (SK-167): chỉ đổi `instruction` (câu có một đáp án đúng, không báo trước số đáp án); lựa chọn, đáp án, điều hỏi giữ nguyên.
image.brief: Dùng lại hình `read_think_hotter`.
image.alt.en: An even brighter, whiter glow
image.alt.vi: Vùng sáng còn trắng và chói hơn
hint.en: Rewind time. What happens as everything squeezes closer?
hint.vi: Em tua ngược thời gian. Khi mọi thứ ép lại gần nhau thì thế nào?
explanation_correct.en: Yes. Everything was packed close together, so the young universe was hot and dense.
explanation_correct.vi: Đúng rồi. Mọi thứ ở sát nhau, nên vũ trụ non trẻ nóng và đặc.
explanation_wrong.en: Only one is right. Everything was packed together, so it was hot and dense.
explanation_wrong.vi: Chỉ một điều đúng. Mọi thứ ở sát nhau, nên vũ trụ nóng và đặc.
> DOK 2: xếp lại thứ tự thời gian của cả chủ đề (thiên hà, hành tinh có sau). `multi_choice` bốn lựa chọn, **một** đáp án đúng (`_topic.md`; như bài 4). Bốn lựa chọn giấy cắt (`q3_planets` là bản 4:5 vẽ riêng theo sơ đồ bài 7). Hình câu hỏi app ẩn.

#### option q3_hot
correct: true
label.en: Extremely hot and dense
label.vi: Cực kỳ nóng và đặc
image.brief: Dùng lại hình `arrange_hot`.
image.alt.en: A card filled with a hot, bright glow
image.alt.vi: Tấm thẻ kín một vùng sáng nóng rực

#### option q3_cold
correct: false
feedback.en: It started hot. It only cooled as it expanded.
feedback.vi: Vũ trụ bắt đầu rất nóng. Nó chỉ nguội đi khi nở ra.
label.en: Cold, dark and empty
label.vi: Lạnh, tối và trống rỗng
image.brief: [hình vẽ] Giấy cắt style E (SK-103), thẻ vuông: nền chàm đen trơn, không một chấm sáng, vài vệt xanh lạnh rất mờ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dark empty space
image.alt.en: A cold, dark, empty square
image.alt.vi: Một ô vuông lạnh, tối và trống

#### option q3_galaxies
correct: false
feedback.en: Galaxies came later, after gas had clumped into stars.
feedback.vi: Thiên hà có về sau, khi khí đã tụ thành sao.
label.en: Already full of galaxies
label.vi: Đã đầy thiên hà
image.brief: Dùng lại hình `arrange_galaxies`.
image.alt.en: Two small galaxies full of stars
image.alt.vi: Hai thiên hà nhỏ đầy sao

#### option q3_planets
correct: false
feedback.en: Planets formed much later, from stuff spread by old stars.
feedback.vi: Hành tinh hình thành muộn hơn nhiều, từ chất do sao già rải ra.
label.en: Full of planets like Earth
label.vi: Đầy hành tinh như Trái Đất
image.brief: [hình vẽ] Bản 4:5 vẽ riêng theo sơ đồ đoạn một bài `cac-vi-sao-va-vu-tru/hanh-tinh-quanh-sao-khac`: ba ngôi sao khác màu xếp dọc, quanh mỗi sao dải quỹ đạo kem mảnh có hành tinh nhỏ. Vẽ riêng vì ảnh 3:2 cắt 4:5 thì mất ba trong bốn ngôi sao. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): stars with orbiting planets diagram
image.alt.en: Three stars, each with tiny planets circling it
image.alt.vi: Ba ngôi sao, mỗi sao có những hành tinh nhỏ quay quanh

### q4
id: 00ae4b9c-44d0-41dc-b69c-b9d0916c69f4
format: single_choice
version: 1
dok: 2
prompt.en: In the balloon model, what are the dots like?
prompt.vi: Trong mô hình quả bóng bay, những chấm giống với cái gì?
image.brief: Dùng lại hình `read_think_cooled`.
image.alt.en: A glow fading from white to dark, with first stars
image.alt.vi: Vùng sáng nhạt dần từ trắng tới tối, có những ngôi sao đầu tiên
hint.en: Think about what moves apart as space stretches.
hint.vi: Em nghĩ xem thứ gì rời xa nhau khi không gian giãn ra.
explanation_correct.en: Yes. Galaxies move apart as space stretches, like dots on a balloon.
explanation_correct.vi: Đúng rồi. Các thiên hà rời xa nhau khi không gian giãn ra, như chấm trên quả bóng bay.
explanation_wrong.en: The dots are like galaxies. Space stretches, so galaxies drift apart.
explanation_wrong.vi: Những chấm giống các thiên hà. Không gian giãn ra, nên thiên hà trôi xa nhau.
> DOK 2: nối mô hình (đoạn hai) với điều thật (đoạn một). Ba lựa chọn sai là những thứ trọng lực giữ gần nhau hay chuyển động vì lý do khác. Bốn lựa chọn giấy cắt khung tròn nền chàm. Hình câu hỏi app ẩn.

#### option q4_galaxies
correct: true
label.en: Galaxies
label.vi: Các thiên hà
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung tròn nền chàm sẫm: năm thiên hà nhỏ (xoắn ốc, bầu dục) rải đều cách xa nhau. Không mũi tên, không chữ. Bốn lựa chọn cùng khung tròn, cùng nền. Từ khoá tìm ảnh (EN): galaxies spread far apart
image.alt.en: Five small galaxies spread far apart
image.alt.vi: Năm thiên hà nhỏ cách xa nhau

#### option q4_constellation
correct: false
feedback.en: A constellation's stars are inside our galaxy. Space is not pulling them apart.
feedback.vi: Các sao của một chòm sao ở trong thiên hà của ta. Không gian không kéo chúng ra xa nhau.
label.en: Stars in one constellation
label.vi: Các ngôi sao trong một chòm sao
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn: bảy chấm sao hình chòm Lạp Hộ (một đỏ cam, một trắng xanh, ba sao thắt lưng), không dải nối. Không mũi tên, không chữ, không hình người. Từ khoá tìm ảnh (EN): Orion constellation stars
image.alt.en: Seven stars in the shape of Orion
image.alt.vi: Bảy ngôi sao xếp thành hình chòm Lạp Hộ

#### option q4_planets
correct: false
feedback.en: Gravity keeps the planets near the Sun. They do not drift apart.
feedback.vi: Trọng lực giữ các hành tinh ở gần Mặt Trời. Chúng không trôi xa nhau.
label.en: Planets around the Sun
label.vi: Các hành tinh quanh Mặt Trời
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn: Mặt Trời vàng hoè nhỏ ở giữa, ba dải quỹ đạo kem mảnh, mỗi dải một hành tinh nhỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): solar system planets orbits diagram
image.alt.en: The Sun with planets on paths around it
image.alt.vi: Mặt Trời và các hành tinh trên đường đi quanh nó

#### option q4_clouds
correct: false
feedback.en: Clouds drift with the wind, not because space stretches.
feedback.vi: Mây trôi theo gió, không phải vì không gian giãn ra.
label.en: Clouds in Earth's sky
label.vi: Mây trên bầu trời Trái Đất
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn nhưng nền trời xanh nhạt ban ngày, ba đám mây trắng trôi trên dãy đồi xanh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): white clouds over green hills
image.alt.en: White clouds drifting over green hills
image.alt.vi: Mây trắng trôi trên dãy đồi xanh

### q5
id: 6edf3d78-e0ec-438d-8ebe-ab1dae8f2821
format: single_choice
version: 1
dok: 3
prompt.en: How can scientists know what the universe was like so long ago?
prompt.vi: Làm sao các nhà khoa học biết được vũ trụ từ rất xa xưa trông thế nào?
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Faint, young galaxies from the early universe
image.alt.vi: Những thiên hà trẻ, mờ từ vũ trụ thuở sơ khai
hint.en: Think about what you see when you look at faraway galaxies.
hint.vi: Em nghĩ xem khi nhìn những thiên hà rất xa, em thấy điều gì.
explanation_correct.en: Yes. Light from far galaxies left long ago, so it shows the young universe.
explanation_correct.vi: Đúng rồi. Ánh sáng từ thiên hà rất xa rời đi từ lâu, nên cho thấy vũ trụ thuở trẻ.
explanation_wrong.en: Old light is the evidence. Far-off light shows the universe as it was.
explanation_wrong.vi: Ánh sáng cũ là bằng chứng. Ánh sáng từ rất xa cho thấy vũ trụ như nó từng là.
> DOK 3 (capstone) "bằng chứng nào": ghép bài 6 (nhìn xa là nhìn quá khứ) với bài này (vũ trụ có lịch sử); bé phải loại ba lý do nghe hợp lý (có người chứng kiến, đá trên Trái Đất ghi lại, chỉ là đoán bừa). `feedback` sửa đúng điều sai, không nói đáp án. Bốn lựa chọn giấy cắt khung tròn; hình câu hỏi là ảnh thật (ẩn).

#### option q5_light
correct: true
label.en: Old light from far away shows the past
label.vi: Ánh sáng cũ từ rất xa cho thấy quá khứ
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung tròn nền chàm sẫm: một thiên hà nhỏ ánh đỏ cam ở mép trên, một dải sáng kem rất dài, mảnh chạy từ nó xuống tới Trái Đất nhỏ (bộ mảnh chung) ở mép dưới. Không mũi tên, không chữ. Bốn lựa chọn cùng khung tròn. Từ khoá tìm ảnh (EN): light from distant galaxy reaching Earth
image.alt.en: A long light strip from a far galaxy to Earth
image.alt.vi: Dải sáng rất dài từ một thiên hà xa tới Trái Đất

#### option q5_watched
correct: false
feedback.en: No one was there. Earth formed much later.
feedback.vi: Không ai có mặt lúc đó. Trái Đất hình thành muộn hơn nhiều.
label.en: Someone watched it happen
label.vi: Có người đã chứng kiến
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn: một dãy đồi trống dưới trời đêm chàm, trên đỉnh đồi một chiếc ghế gấp bỏ không. Không người, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): empty folding chair on hill at night
image.alt.en: An empty chair on a hill at night
image.alt.vi: Một chiếc ghế trống trên đồi ban đêm

#### option q5_rocks
correct: false
feedback.en: Earth's rocks are far younger than the universe.
feedback.vi: Đá trên Trái Đất trẻ hơn vũ trụ rất nhiều.
label.en: Rocks on Earth recorded it
label.vi: Đá trên Trái Đất đã ghi lại
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn: một vách đá nhiều lớp màu nâu, cam, kem xếp chồng. Không người, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): layered rock cliff strata
image.alt.en: A cliff of layered rocks
image.alt.vi: Một vách đá có nhiều lớp

#### option q5_guess
correct: false
feedback.en: It is not a guess. It comes from evidence, like moving galaxies.
feedback.vi: Đó không phải đoán bừa. Nó đến từ bằng chứng, như các thiên hà đang rời xa.
label.en: It is only a wild guess
label.vi: Chỉ là đoán bừa
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn: một đồng xu vàng đang xoay giữa không trung trên nền chàm. Không mũi tên, không chữ, không số trên đồng xu. Từ khoá tìm ảnh (EN): spinning coin in the air
image.alt.en: A coin spinning in the air
image.alt.vi: Đồng xu đang xoay trên không
> [CẦN KIỂM] Đá cổ nhất trên Trái Đất khoảng bốn tỉ năm tuổi, trẻ hơn vũ trụ khoảng mười tỉ năm. Bằng chứng chính của mô hình Vụ Nổ Lớn: thiên hà rời xa (dịch chuyển đỏ), bức xạ phông vi sóng vũ trụ, lượng hiđrô và hê-li. Nguồn (chưa mở): NASA Science, "Universe: Overview"; NASA WMAP, "Tests of Big Bang Cosmology".

### q6
id: 0edf053c-37b1-43df-879f-899b667ca55b
format: true_false
version: 1
dok: 3
misconception: big_bang_explosion
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: The Big Bang was a giant bomb that exploded at one spot in empty space.
statement.vi: Vụ Nổ Lớn là một quả bom khổng lồ nổ tung ở một chỗ giữa khoảng không trống rỗng.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A hot, bright glow filling everywhere, with no centre
image.alt.vi: Một vùng sáng nóng phủ khắp nơi, không có tâm
hint.en: Think about the dots on the balloon. Is any dot the centre?
hint.vi: Em nghĩ tới những chấm trên quả bóng bay. Có chấm nào là chính giữa không?
explanation_correct.en: The Big Bang was space itself stretching everywhere, not a blast in empty space.
explanation_correct.vi: Vụ Nổ Lớn là chính không gian giãn ra ở mọi nơi, không phải một vụ nổ giữa khoảng trống.
explanation_wrong.en: There was no empty space outside. Space itself began stretching, everywhere at once.
explanation_wrong.vi: Không có khoảng trống nào ở bên ngoài. Chính không gian bắt đầu giãn ra, ở mọi nơi cùng lúc.
feedback_true.en: No dot on the balloon is the centre. Space stretches everywhere at once.
feedback_true.vi: Không chấm nào trên quả bóng là chính giữa. Không gian giãn ra ở mọi nơi cùng lúc.
> DOK 3: bắt lỗi lời Na (ý sai `big_bang_explosion`, cái tên "Big Bang" gợi ra ý này). Gợi ý trỏ mô hình quả bóng (không chấm nào là tâm), không trỏ câu cuối đoạn ba. `explanation_correct` đứng một mình (thẻ ôn), mười ba từ. Hình câu hỏi là vùng sáng đều khắp, không tâm (đúng điều Na chưa đúng), không phải hình vụ nổ.

## Câu hỏi mở

> **Trả lời lại Câu hỏi lớn của chủ đề** ("What are stars, and how big is the universe?", `_topic.md`), DOK 3, câu capstone: bé nối bài 1 (sao là gì, sáng nhờ đâu) với bài 5, 6, 8 (vũ trụ có hàng tỉ thiên hà, rộng vì đã nở ra rất lâu). Câu hỏi viết lại thành "why is the universe so big today?" để có lý do, không chỉ một con số. Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: b872e689-8a10-4d3f-80b6-d98ddf6f6d61
type: open_response
version: 1
dok: 3
prompt.en: What are stars, and why is the universe so big today?
prompt.vi: Các ngôi sao là gì, và vì sao ngày nay vũ trụ rộng lớn như vậy?
image.brief: [hình vẽ] Giấy cắt style E (SK-103), hai khung tròn cạnh nhau trên nền chàm: khung trái là một ngôi sao vàng có quầng, lõi sáng trắng; khung phải là nhiều thiên hà nhỏ rải rất xa nhau. Không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): star and distant galaxies
image.alt.en: A shining star, and galaxies spread far apart
image.alt.vi: Một ngôi sao toả sáng, và các thiên hà ở rất xa nhau
hints.1.en: Think about what makes a star shine.
hints.1.vi: Em nghĩ xem điều gì làm ngôi sao toả sáng.
hints.2.en: Think about what galaxies have been doing since the Big Bang.
hints.2.vi: Em nghĩ xem các thiên hà đã làm gì từ Vụ Nổ Lớn tới nay.
sample.en: Stars are huge balls of hot gas. They shine because they are very hot inside. The universe is so big because it has been stretching for a very long time.
sample.vi: Các ngôi sao là những quả cầu khí nóng khổng lồ. Chúng toả sáng vì bên trong rất nóng. Vũ trụ rộng lớn như vậy vì nó đã giãn ra rất lâu rồi.
> SK-130: câu hỏi mười một từ; câu mẫu ba mươi từ (giới hạn bốn mươi). Câu mẫu không còn "fusion" (bài 1 đã bỏ thuật ngữ này) và không còn "mười bốn tỉ năm" (K16); ba ý chấm cũng đổi cho khớp (không còn "hàng tỉ"). Câu mẫu là đơn giản hoá: vũ trụ nhìn thấy được rộng hơn mười bốn tỉ năm ánh sáng vì không gian giãn ra trong lúc ánh sáng đi; chữ cho trẻ không nói số đo này. [CẦN KIỂM] người duyệt xem câu "so big because it has been stretching for a very long time" và câu "They shine because they are very hot inside" (đơn giản hoá: sao sáng vì phản ứng ở lõi làm sao rất nóng).

#### point open_stars
text.en: Stars: hot balls of gas
text.vi: Sao: quả cầu khí nóng

#### point open_galaxies
text.en: Countless galaxies
text.vi: Vô số thiên hà

#### point open_expanding
text.en: Stretching for a very long time
text.vi: Giãn ra rất lâu rồi

## Từ vựng

> Bốn từ core (evidence, expand, dense, Big Bang; Scientist bốn tới năm). Cả bốn in đậm một lần ở phần Đọc: `**evidence**`, `**expanding**{expand}` (đoạn một), `**dense**`, `**Big Bang**{big_bang}` (đoạn ba). `evidence` là từ của cách làm khoa học, hợp bài capstone.

### evidence
id: 71da8890-7b9e-4d17-bf3b-d1caed9efc68
tier: core
term.en: evidence
term.vi: bằng chứng
example.en: Redder light is evidence that galaxies are moving away.
example.vi: Ánh sáng đỏ hơn là bằng chứng cho thấy các thiên hà đang rời xa.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: Galaxies drifting outward, the farthest moving fastest
image.alt.vi: Các thiên hà trôi ra xa, thiên hà xa nhất đi nhanh nhất

### expand
id: 0b317c8c-0bb2-47c2-b825-c9b131606901
tier: core
term.en: expand
term.vi: nở ra
example.en: A balloon expands when you blow it up.
example.vi: Quả bóng bay nở ra khi em thổi.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: A small balloon and a bigger one, dots spread apart
image.alt.vi: Quả bóng nhỏ và quả bóng to hơn, các chấm xa nhau hơn

### dense
id: 969f294d-d121-46fb-b8c4-96dbd20b2861
tier: core
term.en: dense
term.vi: đặc
example.en: Something dense has lots of stuff packed into a small space.
example.vi: Vật đặc có rất nhiều chất dồn vào một chỗ nhỏ.
image.brief: Dùng lại hình `arrange_hot`.
image.alt.en: A card filled with a hot, bright glow
image.alt.vi: Tấm thẻ kín một vùng sáng nóng rực

### big_bang
id: be97deb9-c7a2-4e9e-8bf7-6273aab451d4
tier: core
term.en: Big Bang
term.vi: Vụ Nổ Lớn
example.en: The Big Bang was the beginning of our universe.
example.vi: Vụ Nổ Lớn là khởi đầu của vũ trụ chúng ta.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A hot, bright glow filling everywhere, with no centre
image.alt.vi: Một vùng sáng nóng phủ khắp nơi, không có tâm
> Tên "Big Bang" · "Vụ Nổ Lớn" là tên gọi quen dùng; câu cuối đoạn ba và câu q6 nói rõ đó không phải vụ nổ trong khoảng trống.

## Thưởng

### oldest_light
id: 03c87d3b-9bfd-4f9e-a4af-cdea3d678464
set: universe
rarity: rare
name.en: The oldest light
name.vi: Ánh sáng xưa nhất
tag.en: A glow from the young universe
tag.vi: Ánh sáng từ vũ trụ thuở sơ khai
fact.en: This faint glow fills the whole sky. It is the oldest light we can see!
fact.vi: Ánh sáng mờ này phủ khắp bầu trời. Đó là ánh sáng xưa nhất mà ta thấy được!
image.brief: [ảnh ghép] Bản đồ bức xạ phông vi sóng vũ trụ chín năm của tàu WMAP (NASA / WMAP Science Team, phạm vi công cộng), cắt theo mép bầu dục, đặt giữa thẻ vuông nền đen (không cắt vuông ảnh 2:1); bầu dục lốm đốm xanh lam, xanh lá, vàng, cam; không chữ, không thang màu. **Không** dùng bản đồ Planck của ESA. Từ khoá tìm ảnh (EN): WMAP nine year cosmic microwave background map
image.alt.en: An oval map speckled with blue, green and orange
image.alt.vi: Một bản đồ bầu dục lốm đốm xanh lam, xanh lá và cam
> [CẦN KIỂM] (1) Bức xạ phông vi sóng vũ trụ là ánh sáng phát ra khoảng ba trăm tám mươi nghìn năm sau Vụ Nổ Lớn, nay đã giãn thành vi sóng, mắt không thấy; "we can see" nghĩa là kính đo được. (2) Bản đồ là màu giả. Nguồn (chưa mở): NASA, "WMAP: Cosmic Microwave Background", https://map.gsfc.nasa.gov/ . Thẻ cuối chủ đề, `rarity: rare` (chủ đề hai thẻ `rare`: bài 1 `crab_nebula`, bài 8; như thẻ bài cuối Scientist #1). `fact` không trùng `fact` đoạn bốn.

## Ghi chú cho hoạ sĩ

- **Không có hình vụ nổ cho Vụ Nổ Lớn:** `read_p3`, `arrange_hot`, `read_think_*` vẽ vùng sáng đều khắp, không tâm, không tia toả từ một điểm. Hình nổ chỉ ở `arrange_explode` (siêu tân tinh, một ngôi sao) và `q2_exploding` (quả bóng vỡ, lựa chọn sai). Hai kiểu phải khác hẳn nhau.
- **Ảnh thật mới (designer đã chọn 03/12):** `read_p4` (trường sâu JADES bản clean, ESA/Webb CC BY 4.0), `read_p5` (đĩa bụi HL Tauri, ALMA (ESO/NAOJ/NRAO) CC BY 4.0), thẻ thưởng (hình ghép: bầu dục WMAP của NASA trên thẻ vuông nền đen; không Planck ESA). Ảnh mượn: `arrange_nebula`, `read_p2` bài 1, `arrange_moon` Scientist #1 bài 2 (w1), `read_p5` bài 6 (w2), `read_p3` bài 5 (w3). Chép nguyên từ Discoverer (giữ credit): `explore_comet` (thêm crop 4:5), `explore_mars` (w1). Vẽ riêng thay vì mượn: `q2_expanding` (bản vuông của `read_p2`), `q3_planets` (bản 4:5 theo sơ đồ bài 7).
- **Vụ Nổ Lớn = mẫu `glowField`** (lớp sáng đều kín khung, không tâm, không tia) ở `read_p3`, `arrange_hot` và ba `think`; khác hẳn `arrange_explode` (lõi chói, tia, vỏ khí) và `q2_exploding` (mảnh bóng bay văng ra).
- **Giấy cắt style E (SK-103):** quả bóng bay xanh lam sáu chấm vàng là mẫu chung cho `read_p2` và bốn thẻ q2; thiên hà, Trái Đất (bộ mảnh chung Discoverer #7), siêu tân tinh theo mẫu các bài trước.
- **Chơi `row` sáu ô:** thẻ vuông; nền tối dần từ thẻ vũ trụ sơ khai tới thẻ Mặt Trời, nhưng thẻ nào cũng có một vật sáng ở giữa (không lộ thứ tự chỉ bằng độ tối). App vẽ mũi tên giữa các ô; thẻ không có mũi tên.
- **Chuỗi cùng cảnh (luật khung 8):** ba lựa chọn Dừng lại nghĩ cùng khung tròn; bốn thẻ q2 cùng quả bóng; bốn lựa chọn q4 cùng khung tròn; bốn lựa chọn q5 cùng khung tròn.
- **Số hình cần làm:** ảnh thật mới ba; hình vẽ giấy cắt mới hai mươi lăm (ba đoạn `read_p1` tới `read_p3`, ba `think`, sáu thẻ Chơi, ba thẻ q2, `q3_cold`, bốn lựa chọn q4, bốn lựa chọn q5, hình câu hỏi mở).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu q1 (hiện), từ `evidence` | 3 |
| `read_p2` | đoạn hai, từ `expand` (thẻ `q2_expanding` là bản vuông vẽ riêng) | 2 |
| `read_p3` | đoạn ba, hình câu q6 (hiện), từ `big_bang` | 3 |
| `read_p4` | đoạn bốn, hình câu q5 (ẩn) | 2 |
| `read_think_hotter` | Dừng lại nghĩ, hình câu q3 (ẩn) | 2 |
| `read_think_cooled` | Dừng lại nghĩ, hình câu q4 (ẩn) | 2 |
| `arrange_hot` | thẻ Chơi (ô mốc), lựa chọn `q3_hot`, từ `dense` | 3 |
| `arrange_galaxies` | thẻ Chơi, hình câu q2 (ẩn), lựa chọn `q3_galaxies` | 3 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: bốn lựa chọn w1, `read_p5` bài 6 (w2), `read_p3` bài 5 (w3), `read_p1` (q1), bốn thẻ q2, bốn lựa chọn q3, bốn lựa chọn q4, bốn lựa chọn q5, `read_p3` (q6). Không ảnh nào hiện hai lần.

## Ghi chú cho dev

- **Block và format:** Khởi động `single_choice` (w1, ôn `cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di`), `true_false` ×2 (w2 ôn `cac-vi-sao-va-vu-tru/nam-anh-sang`, w3 ôn `cac-vi-sao-va-vu-tru/thien-ha-va-vu-tru`). Đọc: `read_passage` (năm đoạn, `stop.after: 3`, ba `think`, một `fact` ở đoạn bốn, bốn từ in đậm có key: `**evidence**`, `**expanding**{expand}`, `**dense**`, `**Big Bang**{big_bang}`), `word_list` (bốn từ core). Chơi: `arrange_board` `row` (sáu ô, `fixed: arrange_s1`, năm thẻ bé đặt). Không thí nghiệm. Quiz: `true_false` ×2 (q6 lời Na), `fill_blank_bank` (bốn thẻ), `multi_choice` (bốn lựa chọn, một đúng), `single_choice` ×2. DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý), trả lời lại Câu hỏi lớn. Thưởng: `oldest_light` (`rare`, bộ `universe`).
- **Capstone:** `_topic.md` khối `### 08-vu-tru-bat-dau-the-nao` có `tier: 4`, `capstone: true`; các mạch nối ghi ở Mục tiêu.
- **Tham chiếu:** `misconception: big_bang_explosion` (q6) → `_topic.md` (thêm 03/12, `id` trống). Ảnh mượn trỏ bài 1, 5, 6, 7 chủ đề này, Scientist #1 bài 2, Discoverer *Hệ Mặt Trời* bài 5, 7.
- **SK-130 (07/12):** không thêm ảnh, không gỡ ảnh, không `id` bị bỏ, không `version` tăng (đáp án và lựa chọn mọi câu giữ nguyên; đổi gợi ý, giải thích, `feedback` w2, q1, q3, q5, đổi câu mẫu và ba ý chấm của câu hỏi mở, ví dụ từ `evidence`, `fact` đoạn bốn). Chơi và Thưởng không đổi.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 38 · 37 · 42 · 33 · 27 = 177; câu Dừng lại nghĩ mười một (hai câu); câu hỏi mở 11; câu mẫu 30; ý dài nhất mười. Câu EN dài nhất mười hai từ.
- **Giọng đọc:** VI không chữ số; nghe thử "Vụ Nổ Lớn", "xe buýt đông nghẹt", "bát canh nóng". EN nghe thử "Big Bang", "evidence", "dense", "rewind".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** galaxy, evidence, expanding, balloon, universe, dense, rewind, clumps, constellation, stretching.
