---
id: 4288b2f5-b58c-4b4c-9e39-b04f2418b179
topic: he-mat-troi-va-trong-luc
slug: mat-troi-o-giua
order: 7
stage: apply
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: feedback_loop
---

## Tiêu đề
en: From Earth in the middle to Sun in the middle
vi: Từ "Trái Đất ở giữa" tới "Mặt Trời ở giữa"
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (bài 7).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-102, ngày 02/12/2026. Mọi dòng `id:` để trống; phiên chính chạy `ids`.

## Mục tiêu
en: I can explain how new evidence changed our model of the Solar System.
vi: Em giải thích được bằng chứng mới đã đổi mô hình Hệ Mặt Trời của con người thế nào.
> G2: bài xoay quanh **ý và bằng chứng**, không xoay quanh một nhà khoa học. Tên người (Tô-lê-mê, Cô-péc-ních, Ga-li-lê, Niu-tơn, A-rít-tác) **chỉ ở phần Đọc**; Khởi động, Chơi, Quiz, câu hỏi mở, Từ vựng, Thưởng không có tên người.
> Stage `apply`: bé dùng điều đã học (Trái Đất tự quay ở bài 4, trọng lực ở bài 2 và 3) để đánh giá bằng chứng. Kỹ năng Scientist mục 9: bằng chứng ủng hộ hay bác bỏ, dùng mô hình để giải thích.
> Không dạy: ngoại luân (epicycle), mô hình Tycho Brahe, quỹ đạo elip của Kepler, thị sai sao. Tránh kể chuyện xử án, tôn giáo (chủ đề nhạy cảm).

## Ý chính
1.en: Long ago, most people thought the Sun and planets circled a still Earth.
1.vi: Ngày xưa, phần lớn mọi người nghĩ Mặt Trời và các hành tinh quay quanh một Trái Đất đứng yên.
2.en: Telescopes found evidence that not everything circles Earth.
2.vi: Kính thiên văn tìm ra bằng chứng rằng không phải mọi thứ đều quay quanh Trái Đất.
3.en: Scientists change their ideas when strong new evidence appears.
3.vi: Nhà khoa học đổi ý khi có bằng chứng mới vững chắc.
> Từ cụ thể tới trừu tượng: một mô hình cụ thể ngày xưa → bằng chứng cụ thể (mặt trăng của Sao Mộc) → luật chung của khoa học. Câu EN dài nhất mười ba từ.
> Ghép với câu đầu mỗi đoạn đọc (đếm tay): ý một ↔ đoạn hai ("Long ago, many people built a model with Earth still in the middle.": long, ago, people, earth, still); ý hai ↔ đoạn bốn ("Then the telescope brought new evidence.": telescope, evidence); ý ba ↔ đoạn năm ("So scientists slowly changed their ideas.": scientist, change, idea). Máy đếm lại.

## Khởi động

> Ba câu DOK một. w1 `true_false` ôn bài 4 (Trái Đất tự quay quanh trục: nền cho câu q6 "Mặt Trời chỉ như đang di chuyển"). w2 `true_false` ôn Discoverer *Hệ Mặt Trời* bài 6 (Sao Mộc là hành tinh khổng lồ: nền cho bằng chứng mặt trăng Sao Mộc). w3 `single_choice` ôn bài 6 (mô hình tỉ lệ), thêm 02/12 (SK-102 lượt 6), `id` để trống, dev chạy `ids`.

### w1
id: 0d941c11-2e97-4747-b0c0-03e6adaeede9
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi-va-trong-luc/vi-sao-co-mua
prompt.en: Earth spins around an imaginary line called its axis.
prompt.vi: Trái Đất tự quay quanh một đường tưởng tượng gọi là trục.
image.brief: Dùng lại hình `q1_axis` ở bài `he-mat-troi-va-trong-luc/vi-sao-co-mua`.
image.alt.en: Earth with a thin rod through its poles
image.alt.vi: Trái Đất có một que mảnh xuyên qua hai cực
answer: true
hint.en: Think of a spinning top and the line it turns around.
hint.vi: Em nghĩ tới con quay và đường mà nó quay quanh.
explanation_correct.en: Yes. Earth spins once a day, and that gives us day and night.
explanation_correct.vi: Đúng rồi. Mỗi ngày Trái Đất tự quay một vòng, nên có ngày và đêm.
explanation_wrong.en: Earth spins around its axis. The axis goes through both poles.
explanation_wrong.vi: Trái Đất tự quay quanh trục. Trục đi qua hai cực.
feedback_false.en: Earth does spin, around a line through the North and South Poles.
feedback_false.vi: Trái Đất có tự quay, quanh một đường đi qua cực Bắc và cực Nam.

### w2
id: 59dc0919-e848-41f7-b2ba-4b865e978587
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi/cac-hanh-tinh-khong-lo
prompt.en: Jupiter is a small, rocky planet like Earth.
prompt.vi: Sao Mộc là một hành tinh đá nhỏ, giống Trái Đất.
image.brief: Dùng lại hình `tray_jupiter` ở bài `he-mat-troi/cac-hanh-tinh-da`. Từ khoá tìm ảnh (EN): Jupiter Great Red Spot Cassini
image.alt.en: A huge striped planet with a red spot
image.alt.vi: Hành tinh rất lớn có sọc và một vết đỏ
answer: false
hint.en: Think about the giant planets past Mars.
hint.vi: Em nghĩ tới các hành tinh khổng lồ ở xa hơn Sao Hoả.
explanation_correct.en: Jupiter is the biggest planet, made mostly of gas and liquid.
explanation_correct.vi: Sao Mộc là hành tinh lớn nhất, phần lớn là khí và chất lỏng.
explanation_wrong.en: Jupiter is a giant planet, much bigger than Earth, with no solid ground.
explanation_wrong.vi: Sao Mộc là hành tinh khổng lồ, to hơn Trái Đất rất nhiều, không có mặt đất rắn.
feedback_true.en: Jupiter is a giant. It is much bigger than Earth and has no rocky ground.
feedback_true.vi: Sao Mộc là hành tinh khổng lồ. Nó to hơn Trái Đất rất nhiều và không có mặt đất đá.

### w3
id: f38060f8-97d4-4ab8-ab0b-5c9a82ae96c3
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi-va-trong-luc/to-va-xa-co-nao
prompt.en: In a model, Earth is a tiny seed. Which is about the Sun's size?
prompt.vi: Trong một mô hình, Trái Đất là một hạt nhỏ xíu. Vật nào cỡ Mặt Trời?
image.brief: Dùng lại hình `q3` ở bài `he-mat-troi-va-trong-luc/to-va-xa-co-nao`.
image.alt.en: Dark space with a few stars
image.alt.vi: Vũ trụ tối có vài ngôi sao
hint.en: Remember the model you made in the last lesson.
hint.vi: Em nhớ lại mô hình em làm ở bài trước nhé.
explanation_correct.en: Yes. The Sun is about one hundred and nine times wider than Earth.
explanation_correct.vi: Đúng rồi. Mặt Trời rộng gấp chừng một trăm lẻ chín lần Trái Đất.
explanation_wrong.en: The answer is a football. If Earth is a seed, the Sun is a football.
explanation_wrong.vi: Đáp án là quả bóng đá. Nếu Trái Đất là một hạt nhỏ thì Mặt Trời là quả bóng đá.
> Thêm 02/12 (SK-102, pm chốt lượt 6): ôn bài 6 (mô hình tỉ lệ: Trái Đất hạt nhỏ khoảng hai mi-li-mét, Mặt Trời quả bóng đá), khoảng một ngày sau. Khác câu q2 bài 6 (ở đó Trái Đất là quả bóng, hỏi cỡ Mặt Trăng). Bốn hình mượn câu q2 bài 6 (hình câu hỏi quả bóng đá và ba lựa chọn), đều là ảnh chụp; hình câu hỏi trung tính, app ẩn.
> [CẦN KIỂM] Như bài 6: Trái Đất hai mi-li-mét thì Mặt Trời khoảng hai mươi hai xăng-ti-mét, cỡ bóng đá số năm; quả chanh khoảng sáu xăng-ti-mét, quả nho khoảng hai xăng-ti-mét, hạt gạo khoảng sáu mi-li-mét.

#### option w3_football
correct: true
label.en: a football
label.vi: một quả bóng đá
image.brief: Dùng lại hình `q2` ở bài `he-mat-troi-va-trong-luc/to-va-xa-co-nao`.
image.alt.en: A football on the grass
image.alt.vi: Quả bóng đá trên sân cỏ

#### option w3_lime
correct: false
feedback.en: Too small. The Sun must be about one hundred and nine seeds wide.
feedback.vi: Nhỏ quá. Mặt Trời phải rộng chừng một trăm lẻ chín hạt xếp ngang.
label.en: a lime
label.vi: một quả chanh
image.brief: Dùng lại hình `q2_lime` ở bài `he-mat-troi-va-trong-luc/to-va-xa-co-nao`.
image.alt.en: A green lime
image.alt.vi: Một quả chanh xanh

#### option w3_grape
correct: false
feedback.en: Far too small. A grape is only about ten seeds wide.
feedback.vi: Nhỏ quá nhiều. Quả nho chỉ rộng chừng mười hạt thôi.
label.en: a grape
label.vi: một quả nho
image.brief: Dùng lại hình `q2_grape` ở bài `he-mat-troi-va-trong-luc/to-va-xa-co-nao`.
image.alt.en: One green grape
image.alt.vi: Một quả nho xanh

#### option w3_rice
correct: false
feedback.en: A grain of rice is nearer to Earth's size in this model.
feedback.vi: Trong mô hình này, hạt gạo gần cỡ Trái Đất hơn.
label.en: a grain of rice
label.vi: một hạt gạo
image.brief: Dùng lại hình `q2_rice` ở bài `he-mat-troi-va-trong-luc/to-va-xa-co-nao`.
image.alt.en: Grains of white rice up close
image.alt.vi: Hạt gạo trắng chụp cận

## Đọc

> Năm đoạn, hai trăm mười lăm từ EN (đếm tay: ba mươi bảy, bốn mươi tám, bốn mươi tám, bốn mươi ba, ba mươi chín), mỗi câu tối đa mười bốn từ. Ký tự (bỏ `**`, đếm tay): EN dài nhất khoảng hai trăm sáu mươi chín (đoạn hai), VI dài nhất khoảng hai trăm sáu mươi sáu (đoạn năm); trong mức.
> Mạch: điều mắt thấy (mọi thứ như quay quanh ta) → mô hình Trái Đất ở giữa → điều lạ (Sao Hoả đi lùi) và ý mới Mặt Trời ở giữa → bằng chứng từ kính thiên văn → ý mới thắng dần; khoa học đổi ý theo bằng chứng.
> Dừng lại nghĩ sau đoạn ba: bé đoán kính thiên văn có thể thấy gì nếu không phải mọi thứ quay quanh Trái Đất; đoạn bốn trả lời. Không chấm.
> Từ in đậm: model (đoạn hai), telescope, evidence (đoạn bốn), theory (đoạn năm). Mỗi từ một lần.
> Tên người chỉ ở đây (G2, ghi chú ở `_topic.md`). Đọc tên bằng giọng VI: Tô-lê-mê, Cô-péc-ních, Ga-li-lê, Niu-tơn, A-rít-tác (cần nghe thử).

### read
id: 583d2c6e-088b-4f4e-bf7d-b93e78934258
type: read_passage
version: 1
stop.after: 3
stop.question.en: If not everything circles Earth, what could a telescope find?
stop.question.vi: Nếu không phải mọi thứ đều quay quanh Trái Đất, kính thiên văn có thể thấy gì?

#### paragraph read_p1
text.en: Watch the sky for a day. The Sun rises, crosses the sky and sets. At night, the stars move too. Earth feels still under your feet. So it is easy to think that everything moves around us.
text.vi: Em hãy để ý bầu trời suốt một ngày. Mặt Trời mọc, đi ngang bầu trời rồi lặn. Ban đêm, các vì sao cũng di chuyển. Dưới chân em, Trái Đất có vẻ đứng yên. Vì vậy rất dễ nghĩ rằng mọi thứ đều quay quanh ta.
image.brief: [ảnh] Ảnh phơi sáng lâu vệt sao (star trails): các vệt sáng cong đồng tâm quanh một điểm trên trời đêm, phía dưới là dãy đồi hay cây tối; không người, không lều, không đèn xe, không nhà làm chủ thể, không chữ, không khung ngày giờ. Ảnh Commons CC0 hoặc CC BY, hay ảnh cơ quan nhà nước Mỹ (NPS) phạm vi công cộng. Từ khoá tìm ảnh (EN): star trails long exposure night sky
image.alt.en: Stars drawing curved trails across the night sky
image.alt.vi: Các vì sao vẽ thành những vệt cong trên trời đêm
> "Watch the sky" không bảo nhìn Mặt Trời; câu tả Mặt Trời mọc, lặn là điều bé đã thấy.

#### paragraph read_p2
text.en: Long ago, many people built a **model** with Earth still in the middle. The Sun, Moon, planets and stars all circled it. Almost two thousand years ago, Ptolemy wrote it down in great detail. For over a thousand years, people used it to predict where planets would appear.
text.vi: Từ xa xưa, nhiều người dựng một mô hình có Trái Đất đứng yên ở giữa. Mặt Trời, Mặt Trăng, hành tinh và sao đều quay quanh nó. Gần hai nghìn năm trước, Tô-lê-mê ghi lại mô hình này rất tỉ mỉ. Hơn một nghìn năm, người ta dùng nó để đoán vị trí các hành tinh.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), sơ đồ mô hình Trái Đất ở giữa, khung ba trên hai nằm ngang, nền chàm sẫm: Trái Đất (bộ mảnh chung của Discoverer #7, không châu lục thật) ở chính giữa; quanh đó các dải quỹ đạo kem mảnh đồng tâm, trên đó lần lượt Mặt Trăng xám, vài hành tinh nhỏ nhiều màu, đĩa Mặt Trời vàng hoè; vòng ngoài cùng lấm tấm chấm sao. Không mũi tên, không chữ, không số, không người. Thẻ Chơi `arrange_model` dùng lại (cắt riêng bản vuông).
image.alt.en: A model with Earth in the middle of everything
image.alt.vi: Mô hình có Trái Đất ở giữa mọi thứ
> [CẦN KIỂM] Tô-lê-mê (Claudius Ptolemy) viết bộ *Almagest* khoảng năm một trăm năm mươi sau Công nguyên; mô hình Trái Đất ở giữa được dùng ở châu Âu và Trung Đông tới khoảng thế kỷ mười bảy. Ý Trái Đất ở giữa có ở nhiều nền văn hoá khác. Nguồn (chưa mở): NASA, "Ptolemy" hoặc Library of Congress, "Finding Our Place in the Cosmos: From Galileo to Sagan and Beyond", https://www.loc.gov/collections/finding-our-place-in-the-cosmos-with-carl-sagan/articles-and-essays/modeling-the-cosmos/ .

#### paragraph read_p3
text.en: But the planets did odd things. Mars sometimes seemed to loop backwards for weeks. About five hundred years ago, Copernicus tried a bold new idea. Put the Sun in the middle, and let Earth move around it. Then the loops are easy to explain: Earth is passing Mars.
text.vi: Nhưng các hành tinh có chuyển động lạ. Có lúc Sao Hoả như đi lùi suốt mấy tuần. Khoảng năm trăm năm trước, Cô-péc-ních thử một ý mới táo bạo. Đặt Mặt Trời ở giữa, cho Trái Đất đi quanh nó. Khi đó dễ hiểu vì sao Sao Hoả đi lùi: Trái Đất đang vượt qua nó.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), bầu trời đêm chàm sẫm trên dải đồi tối: một chuỗi khoảng mười hai chấm đỏ cam (Sao Hoả ở nhiều đêm) đi ngang trời, giữa chuỗi vòng lại thành một nút thắt hình chữ Z hay vòng nhỏ; chấm đầu chuỗi mờ, chấm cuối đậm. Vài chấm sao trắng cố định phía sau. Không mũi tên, không chữ, không số, không người.
image.alt.en: Mars making a loop across the night sky
image.alt.vi: Sao Hoả vẽ một vòng lùi trên trời đêm
fact.en: Over two thousand years ago, Aristarchus already said the Sun was in the middle. Few people believed him.
fact.vi: Hơn hai nghìn năm trước, A-rít-tác đã nói Mặt Trời ở giữa. Nhưng ít ai tin ông.
> [CẦN KIỂM] (1) Sao Hoả đi lùi (chuyển động nghịch hành) khoảng hai tháng, mỗi khoảng hai năm hai tháng, khi Trái Đất vượt Sao Hoả. (2) Cô-péc-ních (Nicolaus Copernicus) xuất bản thuyết Mặt Trời ở giữa năm một nghìn năm trăm bốn mươi ba. (3) A-rít-tác (Aristarchus xứ Samos) nêu ý Mặt Trời ở giữa khoảng năm hai trăm bảy mươi trước Công nguyên. Nguồn (chưa mở): NASA Science, "What is retrograde motion?" hoặc NASA Space Place, "Mars in retrograde", https://spaceplace.nasa.gov/ ; NASA, "Nicolaus Copernicus" (trang lịch sử); người duyệt chọn trang. `fact` cho thấy ý đúng mà thiếu bằng chứng thì chưa ai tin: dẫn vào đoạn bốn. Không trùng `fact` thẻ thưởng.

#### think read_think_moons
label.en: Moons circling another planet
label.vi: Mặt trăng quay quanh hành tinh khác
image.brief: [hình vẽ] Giấy cắt style E (SK-102), một vòng tròn khung tối như nhìn qua ống kính thiên văn: bên trong là một hành tinh sọc kem nâu nhỏ ở giữa, bốn chấm trắng nhỏ xếp gần một hàng ngang hai bên. Không chữ, không số, không mũi tên. Ba hình Dừng lại nghĩ cùng vòng khung tối. Thẻ Chơi `arrange_evidence` dùng lại (cắt riêng bản vuông).
image.alt.en: A striped planet with four tiny dots beside it
image.alt.vi: Một hành tinh có sọc và bốn chấm nhỏ bên cạnh

#### think read_think_stars
label.en: Every star circling Earth
label.vi: Mọi ngôi sao quay quanh Trái Đất
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng vòng khung tối: bên trong là Trái Đất nhỏ (bộ mảnh chung) ở giữa, quanh đó các vòng chấm sao trắng đồng tâm. Không chữ, không số, không mũi tên.
image.alt.en: Stars on rings all around Earth
image.alt.vi: Các ngôi sao xếp vòng quanh Trái Đất

#### think read_think_nothing
label.en: Nothing new at all
label.vi: Không có gì mới
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng vòng khung tối: bên trong chỉ có nền trời đen và vài chấm sao xa, không vật nào nổi bật. Không chữ, không số, không mũi tên.
image.alt.en: An empty circle of dark sky
image.alt.vi: Một khoảng trời tối trống trơn
> Ba lựa chọn tả điều có thể thấy qua kính, không chấm; đoạn bốn trả lời.

#### paragraph read_p4
text.en: Then the **telescope** brought new **evidence**. About four hundred years ago, Galileo pointed one at Jupiter. He saw four small moons circling Jupiter, not Earth. He also saw Venus change shape like our Moon. That only works if Venus goes around the Sun.
text.vi: Rồi kính thiên văn mang tới bằng chứng mới. Khoảng bốn trăm năm trước, Ga-li-lê hướng kính về Sao Mộc. Ông thấy bốn mặt trăng nhỏ quay quanh Sao Mộc, chứ không quanh Trái Đất. Ông còn thấy Sao Kim đổi hình như Mặt Trăng. Điều đó chỉ có thể khi Sao Kim đi quanh Mặt Trời.
image.brief: [ảnh] Sao Mộc và bốn mặt trăng lớn (Io, Europa, Ganymede, Callisto) chụp qua kính thiên văn nhỏ: Sao Mộc là đĩa sáng có thể thấy vài sọc mờ, bốn chấm sáng nhỏ gần một hàng ngang hai bên, nền đen. Ảnh Commons CC0 hoặc CC BY (ảnh nghiệp dư), hay ảnh NASA phạm vi công cộng. Không chữ, không nhãn tên, không khung ngày giờ (cắt bỏ nếu có). Ảnh designer chọn (02/12 lượt 6, ảnh nghiệp dư phạm vi công cộng) thấy ba mặt trăng (mặt trăng thứ tư khuất hay ở sát Sao Mộc là chuyện thường); cắt khoảng 1,8 trên 1, dùng chung cho câu hỏi mở. Từ khoá tìm ảnh (EN): Jupiter Galilean moons through telescope
image.alt.en: Jupiter and three tiny moons seen through a telescope
image.alt.vi: Sao Mộc và ba mặt trăng nhỏ nhìn qua kính thiên văn
> [CẦN KIỂM] Ga-li-lê (Galileo Galilei) thấy bốn mặt trăng của Sao Mộc tháng Một năm một nghìn sáu trăm mười, và thấy Sao Kim có đủ các pha (kể cả gần tròn) cuối năm đó; đủ pha nghĩa là Sao Kim đi quanh Mặt Trời. Nguồn (chưa mở): NASA Science, "Jupiter Moons", https://science.nasa.gov/jupiter/jupiter-moons/ ; NASA, "Galileo's observations of Venus" (người duyệt chọn trang). Câu hỏi mở dùng lại ảnh này.

#### paragraph read_p5
text.en: So scientists slowly changed their ideas. Most came to accept the Sun-centred **theory**. Later, Newton showed that gravity holds the planets on their paths. Today, spacecraft check this again and again. Strong new evidence can change any idea in science.
text.vi: Vì vậy các nhà khoa học dần dần đổi ý. Phần lớn đã chấp nhận thuyết Mặt Trời ở giữa. Sau đó, Niu-tơn chỉ ra trọng lực giữ các hành tinh trên quỹ đạo. Ngày nay, tàu vũ trụ kiểm chứng điều này nhiều lần. Bằng chứng mới vững chắc có thể đổi bất kỳ ý tưởng nào trong khoa học.
image.brief: [ảnh] Trái Đất và Mặt Trăng cùng trong một khung, chụp từ một tàu vũ trụ ở rất xa (ảnh NASA phạm vi công cộng, ví dụ ảnh của tàu Galileo năm một nghìn chín trăm chín mươi hai, tàu OSIRIS-REx hay Juno): hai quả cầu nhỏ trên nền đen. Phóng to kiểm **không thấy vùng Đông Nam Á** (luật quả địa cầu); thấy thì chọn ảnh khác. Không chữ, không logo, không khung số liệu. Từ khoá tìm ảnh (EN): Earth and Moon from spacecraft NASA
image.alt.en: Earth and the Moon seen from a far spacecraft
image.alt.vi: Trái Đất và Mặt Trăng chụp từ một tàu vũ trụ ở xa
> [CẦN KIỂM] Niu-tơn (Isaac Newton) công bố định luật vạn vật hấp dẫn năm một nghìn sáu trăm tám mươi bảy, giải thích vì sao các hành tinh đi quanh Mặt Trời. Nguồn (chưa mở): NASA Science, "Isaac Newton" hoặc trang tương đương. Câu "gravity holds the planets on their paths" nối bài 3 của chủ đề.

### new_words
id: 5a8eb3e0-b65e-415c-8c5d-0f9b6fd6d2ff
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: evidence, model, telescope, theory

## Chơi

> Ráp vòng `arrange_board` / `cycle` (khớp `thinking_tool: feedback_loop`): vòng khoa học kiểm một ý tưởng: quan sát → dựng mô hình → kiểm bằng dụng cụ tốt hơn → tìm bằng chứng mới → đổi mô hình → lại quan sát. Mỗi thẻ có hình lấy từ câu chuyện của bài (bầu trời, mô hình Trái Đất ở giữa, kính thiên văn, mặt trăng Sao Mộc, mô hình Mặt Trời ở giữa), nên vòng vừa là cách khoa học làm việc vừa là chuyện của bài.
> Năm ô, ô một (quan sát) đặt sẵn, bé đặt bốn thẻ. Không trùng câu Quiz: câu q2 `order_sequence` xếp **các sự kiện theo thời gian**, bảng này ráp **vòng các bước**.
> Cả bảng là giấy cắt style E, thẻ vuông. Hai thẻ cắt bản vuông từ hình phần Đọc (`read_p2`, `read_think_moons`).

### arrange
id: dfaee4d2-7ef8-4a25-9077-411906ecdfa6
type: arrange_board
version: 1
layout: cycle
prompt.en: How does science test an idea? Close the loop.
prompt.vi: Khoa học kiểm tra một ý tưởng thế nào? Em ráp cho kín vòng nhé.
fixed: arrange_s1
background_image.brief: [hình vẽ] Giấy cắt style E (SK-102), khung năm trên sáu: bầu trời đêm chàm sẫm, vài chấm sao, một dải đồi tối mỏng ở đáy; giữa khung để trống cho vòng ô. Không chữ, không số, không mũi tên, không người.
background_image.alt.en: A dark night sky over low hills
background_image.alt.vi: Bầu trời đêm tối trên dãy đồi thấp
messages.start.en: Watching the sky is set. What do scientists do next?
messages.start.vi: Bước quan sát bầu trời đã đặt sẵn. Nhà khoa học làm gì tiếp theo?
messages.done.en: Yes! Watch, explain, test, find evidence, change. Then watch again!
messages.done.vi: Đúng rồi! Quan sát, giải thích, kiểm tra, tìm bằng chứng, đổi ý. Rồi lại quan sát!

#### slot arrange_s1
answer: arrange_watch

#### slot arrange_s2
answer: arrange_model

#### slot arrange_s3
answer: arrange_test

#### slot arrange_s4
answer: arrange_evidence

#### slot arrange_s5
answer: arrange_change

#### card arrange_watch
label.en: Watch the planets move
label.vi: Quan sát các hành tinh di chuyển
image.brief: [hình vẽ] Giấy cắt style E (SK-102), thẻ vuông: bầu trời đêm chàm trên dải đồi tối, vài chấm hành tinh sáng màu kem, đỏ cam nằm dọc một đường cong mờ; vài chấm sao trắng nhỏ. Không người, không chữ, không số, không mũi tên.
image.alt.en: Bright planets in the night sky over hills
image.alt.vi: Các hành tinh sáng trên trời đêm, trên dãy đồi

#### card arrange_change
label.en: Change the model
label.vi: Đổi mô hình
image.brief: [hình vẽ] Giấy cắt style E (SK-102), thẻ vuông, mô hình Mặt Trời ở giữa: đĩa Mặt Trời vàng hoè ở chính giữa, quanh đó các dải quỹ đạo kem đồng tâm, trên đó các hành tinh nhỏ, có Trái Đất (bộ mảnh chung) ở vòng thứ ba. Cùng kiểu vẽ với `read_p2` để bé so hai mô hình. Không chữ, không số, không mũi tên.
image.alt.en: A model with the Sun in the middle
image.alt.vi: Mô hình có Mặt Trời ở giữa
feedback.en: New evidence can mean the old model has to change.
feedback.vi: Bằng chứng mới có thể khiến mô hình cũ phải đổi.

#### card arrange_test
label.en: Look again with a better tool
label.vi: Quan sát lại bằng dụng cụ tốt hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-102), thẻ vuông: một kính thiên văn ống dài kiểu cổ đặt trên chân đỡ, chĩa lên bầu trời đêm có vài chấm sao. Không người, không tay, không chữ, không mũi tên.
image.alt.en: A telescope on a stand under the stars
image.alt.vi: Kính thiên văn trên chân đỡ dưới bầu trời sao
feedback.en: To test a model, scientists look again, more closely.
feedback.vi: Để kiểm một mô hình, nhà khoa học quan sát lại, kỹ hơn.

#### card arrange_model
label.en: Make a model to explain it
label.vi: Dựng mô hình để giải thích
image.brief: Dùng lại hình `read_p2`, cắt riêng bản vuông quanh Trái Đất và hai vòng quỹ đạo trong.
image.alt.en: A model with Earth in the middle of everything
image.alt.vi: Mô hình có Trái Đất ở giữa mọi thứ
feedback.en: Before you can test an idea, you need an idea to test.
feedback.vi: Muốn kiểm tra thì trước hết phải có một ý tưởng để kiểm.

#### card arrange_evidence
label.en: Find new evidence
label.vi: Tìm ra bằng chứng mới
image.brief: Dùng lại hình `read_think_moons`, cắt riêng bản vuông.
image.alt.en: A striped planet with four tiny dots beside it
image.alt.vi: Một hành tinh có sọc và bốn chấm nhỏ bên cạnh
feedback.en: Looking with a new tool can turn up something unexpected.
feedback.vi: Nhìn bằng dụng cụ mới có thể thấy điều không ngờ tới.
> Thẻ trong file không theo thứ tự đúng. `feedback` nói vai của chính bước đó, không nói ô số mấy. Mũi tên cuối của `cycle` nối "Change the model" về "Watch the planets move": đổi mô hình xong thì lại quan sát, đúng nghĩa vòng.

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `fill_blank_bank` (q1), `order_sequence` (q2, bốn thẻ, đúng chỗ `_topic.md` và pm chốt cho chủ đề), `single_choice` bốn lựa chọn (q3, q4, q5), `true_false` lời Na (q6). Dãy format khác bài 6 và bài 8.
> Một câu misconception: q6 `sun_circles_earth` (thêm vào `_topic.md`). Câu q5 có lựa chọn "Mặt Trời mọc mỗi sáng" gần ý sai này nhưng không gắn key (một câu đủ, q5 là câu đánh giá bằng chứng).
> Không tên người trong Quiz (G2). Kiểu hình: mọi câu giấy cắt style E. Hình tư duy: feedback_loop (lộ trình ở `_topic.md`).

### q1
id: 60c2ad92-e0cc-42cd-a06a-64e62a47f046
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `arrange_watch`.
image.alt.en: Bright planets in the night sky over hills
image.alt.vi: Các hành tinh sáng trên trời đêm, trên dãy đồi
sentence.en: Things we observe that show if an idea is right are called {1}.
sentence.vi: Những điều ta quan sát được, cho biết một ý tưởng đúng hay sai, gọi là {1}.
answers: q1_evidence
hint.en: Think of what a detective collects to show what really happened.
hint.vi: Em nghĩ tới thứ thám tử thu thập để chứng tỏ chuyện gì đã xảy ra.
explanation_correct.en: Yes. Moons circling Jupiter were evidence against the old model.
explanation_correct.vi: Đúng rồi. Các mặt trăng quay quanh Sao Mộc là bằng chứng chống lại mô hình cũ.
explanation_wrong.en: The word is evidence. It is what we observe to test an idea.
explanation_wrong.vi: Từ cần điền là bằng chứng. Đó là điều ta quan sát để kiểm một ý tưởng.
> Câu Từ mới (SK-047): ô trống là từ core `evidence`; câu không chứa gốc từ. Bốn thẻ là bốn từ core của bài, danh từ. `evidence` không đếm được, ba từ kia số ít: cùng là danh từ chỉ khái niệm, chấp nhận (ghi cho người duyệt).

#### bank q1_evidence
label.en: evidence
label.vi: bằng chứng
image.brief: [hình vẽ] Giấy cắt style E (SK-102), bốn khung tròn tối nhỏ xếp một hàng ngang trên nền kem (như bốn đêm nhìn qua kính): khung nào cũng có một hành tinh sọc nhỏ ở giữa, bốn chấm trắng ở chỗ khác nhau mỗi khung. Không chữ, không số, không mũi tên. Khác `read_think_moons` (một khung).
image.alt.en: Four nights of a planet with moons moving around it
image.alt.vi: Bốn đêm nhìn một hành tinh có các mặt trăng đổi chỗ

#### bank q1_model
label.en: model
label.vi: mô hình
feedback.en: A model is a picture or idea that explains something.
feedback.vi: Mô hình là một hình hay một ý tưởng để giải thích điều gì đó.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), một mô hình đặt trên bàn: quả cầu xanh ở giữa trên một que đứng, quanh đó vài vòng dây kem mảnh có những viên bi nhỏ nhiều màu gắn trên vòng. Không chữ, không số, không mũi tên, không tay.
image.alt.en: A table model with small balls on rings
image.alt.vi: Mô hình để bàn có các viên bi nhỏ trên vòng

#### bank q1_telescope
label.en: telescope
label.vi: kính thiên văn
feedback.en: A telescope is a tool for seeing things far away.
feedback.vi: Kính thiên văn là dụng cụ để nhìn vật ở xa.
image.brief: Dùng lại hình `arrange_test`.
image.alt.en: A telescope on a stand under the stars
image.alt.vi: Kính thiên văn trên chân đỡ dưới bầu trời sao

#### bank q1_theory
label.en: theory
label.vi: thuyết
feedback.en: A theory is a big idea that explains many facts.
feedback.vi: Thuyết là một ý tưởng lớn giải thích được nhiều sự thật.
image.brief: Dùng lại hình `arrange_change`.
image.alt.en: A model with the Sun in the middle
image.alt.vi: Mô hình có Mặt Trời ở giữa

### q2
id: e18ec817-1357-4247-bb4f-e268718ac39d
format: order_sequence
version: 1
dok: 2
prompt.en: Put these in order, from longest ago to most recent.
prompt.vi: Em xếp theo thứ tự, từ xa xưa nhất tới gần đây nhất.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: Mars making a loop across the night sky
image.alt.vi: Sao Hoả vẽ một vòng lùi trên trời đêm
answer: q2_earth_middle, q2_sun_middle, q2_jupiter_moons, q2_gravity
hint.en: Think about what needed a telescope, and what came before telescopes.
hint.vi: Em nghĩ xem điều nào cần kính thiên văn, điều nào có từ trước khi có kính.
explanation_correct.en: Yes. Each step built on the one before it.
explanation_correct.vi: Đúng rồi. Mỗi bước dựa trên bước trước nó.
explanation_wrong.en: Earth in the middle, then the Sun, then Jupiter's moons, then gravity.
explanation_wrong.vi: Trái Đất ở giữa, rồi Mặt Trời ở giữa, rồi mặt trăng Sao Mộc, rồi trọng lực.
> DOK 2: xếp ý và phát hiện theo thời gian bằng lập luận (mặt trăng Sao Mộc cần kính thiên văn; trọng lực giải thích vì sao các hành tinh đi quanh Mặt Trời, nên đến sau ý Mặt Trời ở giữa). Nhãn không có tên người (G2). Thẻ dọc khoảng 0,72 trên 1, vẽ riêng (không trỏ `same_as` tới hình ngang của phần Đọc, luật khung 2). `order_sequence` không có `feedback`; app đọc `hint`.
> [CẦN KIỂM] Mốc: Tô-lê-mê khoảng năm một trăm năm mươi; Cô-péc-ních năm một nghìn năm trăm bốn mươi ba; Ga-li-lê năm một nghìn sáu trăm mười; Niu-tơn năm một nghìn sáu trăm tám mươi bảy. Nguồn như đoạn hai tới năm.

#### item q2_sun_middle
label.en: The Sun is put in the middle
label.vi: Đặt Mặt Trời ở giữa
image.brief: [hình vẽ] Giấy cắt style E (SK-102), thẻ dọc khoảng 0,72 trên 1: đĩa Mặt Trời vàng hoè ở giữa thẻ, ba dải quỹ đạo kem quanh đó, Trái Đất nhỏ (bộ mảnh chung) trên dải thứ ba. Không chữ, không số, không mũi tên.
image.alt.en: The Sun in the middle of planet paths
image.alt.vi: Mặt Trời ở giữa các đường đi của hành tinh

#### item q2_gravity
label.en: Gravity explains the planets' paths
label.vi: Trọng lực giải thích đường đi của hành tinh
image.brief: [hình vẽ] Giấy cắt style E (SK-102), thẻ dọc khoảng 0,72 trên 1: một cây táo dưới trời chạng vạng, một quả táo đỏ đang rơi giữa cành và mặt cỏ; trên trời cao một Mặt Trăng nhỏ. Không người, không chữ, không số, không mũi tên.
image.alt.en: An apple falling, with the Moon in the sky
image.alt.vi: Quả táo đang rơi, trên trời có Mặt Trăng

#### item q2_earth_middle
label.en: Earth sits still in the middle
label.vi: Trái Đất đứng yên ở giữa
image.brief: [hình vẽ] Giấy cắt style E (SK-102), thẻ dọc khoảng 0,72 trên 1: Trái Đất (bộ mảnh chung) ở giữa thẻ, ba dải quỹ đạo kem quanh đó, Mặt Trăng xám và đĩa Mặt Trời vàng hoè trên các dải. Không chữ, không số, không mũi tên.
image.alt.en: Earth in the middle, with the Sun going around
image.alt.vi: Trái Đất ở giữa, Mặt Trời đi vòng quanh

#### item q2_jupiter_moons
label.en: Moons are seen circling Jupiter
label.vi: Thấy các mặt trăng quay quanh Sao Mộc
image.brief: [hình vẽ] Giấy cắt style E (SK-102), thẻ dọc khoảng 0,72 trên 1: một hành tinh sọc kem nâu to ở giữa thẻ, bốn chấm mặt trăng trắng trên các dải quỹ đạo kem mảnh quanh nó. Không chữ, không số, không mũi tên.
image.alt.en: A striped planet with four moons going around it
image.alt.vi: Hành tinh có sọc với bốn mặt trăng quay quanh
> Thẻ trong file không theo thứ tự đúng.

### q3
id: 045fd151-bc23-4e34-aac8-13b86e021c9a
format: single_choice
version: 1
dok: 2
prompt.en: Why did the Earth-centred model seem right to people long ago?
prompt.vi: Vì sao người xưa thấy mô hình Trái Đất ở giữa có vẻ đúng?
image.brief: Dùng lại hình `arrange_watch`.
image.alt.en: Bright planets in the night sky over hills
image.alt.vi: Các hành tinh sáng trên trời đêm, trên dãy đồi
hint.en: Think about what you can see with no tools at all.
hint.vi: Em nghĩ xem không cần dụng cụ gì thì mắt thấy được gì.
explanation_correct.en: Yes. Everything seems to circle us, and Earth feels still.
explanation_correct.vi: Đúng rồi. Mọi thứ như quay quanh ta, còn Trái Đất có vẻ đứng yên.
explanation_wrong.en: The answer is the Sun's daily path. It looks like the Sun moves.
explanation_wrong.vi: Đáp án là đường đi hằng ngày của Mặt Trời. Trông như Mặt Trời di chuyển.
> DOK 2: giải thích vì sao một mô hình sai vẫn có vẻ hợp lý (đoạn một). Hình câu hỏi ẩn (mọi lựa chọn có hình), không hiện hai lần trong lượt dù q1 cũng dùng.

#### option q3_sun_moves
correct: true
label.en: The Sun seems to move across the sky
label.vi: Mặt Trời như đi ngang bầu trời
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cảnh đồng quê nhìn ngang dưới trời xanh: đĩa Mặt Trời vàng hoè ở năm chỗ dọc một cung từ trái sang phải (sáng mờ, trưa đậm, chiều mờ). Không người, không chữ, không số, không mũi tên.
image.alt.en: The Sun at five places along an arc
image.alt.vi: Mặt Trời ở năm chỗ dọc một cung trên trời

#### option q3_telescope
correct: false
feedback.en: There were no telescopes then. They came about four hundred years ago.
feedback.vi: Hồi đó chưa có kính thiên văn. Kính ra đời chừng bốn trăm năm trước.
label.en: Telescopes showed it
label.vi: Kính thiên văn cho thấy như vậy
image.brief: [hình vẽ] Giấy cắt style E (SK-102), một kính thiên văn nhỏ đặt trên bàn gỗ cạnh cửa sổ, ngoài cửa sổ là trời đêm. Khác hình `arrange_test` (ngoài trời, chân đỡ cao). Không người, không tay, không chữ, không mũi tên.
image.alt.en: A small telescope on a table by a window
image.alt.vi: Kính thiên văn nhỏ trên bàn cạnh cửa sổ

#### option q3_jupiter
correct: false
feedback.en: Jupiter's moons circle Jupiter. Seeing that helped end the old model.
feedback.vi: Các mặt trăng của Sao Mộc quay quanh Sao Mộc. Thấy điều đó đã giúp bỏ mô hình cũ.
label.en: Jupiter's moons circle Earth
label.vi: Các mặt trăng của Sao Mộc quay quanh Trái Đất
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm: Trái Đất (bộ mảnh chung) ở giữa, bốn chấm mặt trăng trắng nhỏ trên một dải quỹ đạo kem quanh Trái Đất. Không chữ, không số, không mũi tên.
image.alt.en: Four small moons going around Earth
image.alt.vi: Bốn mặt trăng nhỏ đi quanh Trái Đất

#### option q3_middle
correct: false
feedback.en: Earth is not in the middle of space. It circles the Sun.
feedback.vi: Trái Đất không nằm giữa vũ trụ. Nó đi quanh Mặt Trời.
label.en: Earth is in the exact middle of space
label.vi: Trái Đất nằm đúng chính giữa vũ trụ
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm đầy chấm sao đều khắp, Trái Đất (bộ mảnh chung) nhỏ ở chính giữa khung, không quỹ đạo. Không chữ, không số, không mũi tên.
image.alt.en: Earth alone in the middle of the stars
image.alt.vi: Trái Đất một mình giữa các vì sao

### q4
id: 4e586dd7-a8bb-4c4a-a28a-e922ea68ac4d
format: single_choice
version: 1
dok: 2
prompt.en: Venus goes through phases like our Moon. What does this show?
prompt.vi: Sao Kim cũng có lúc khuyết lúc tròn như Mặt Trăng. Điều này cho thấy gì?
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm: ba hình Sao Kim màu kem xếp một hàng ngang, lần lượt lưỡi liềm, bán nguyệt, gần tròn (phần tối là chàm, chỉ phần sáng tô kem). Không Mặt Trời, không chữ, không số, không mũi tên.
image.alt.en: Venus as a crescent, a half and nearly round
image.alt.vi: Sao Kim lúc lưỡi liềm, bán nguyệt và gần tròn
hint.en: Think about what makes our Moon change shape.
hint.vi: Em nghĩ xem điều gì làm Mặt Trăng đổi hình.
explanation_correct.en: Yes. As Venus circles the Sun, we see different parts of its lit side.
explanation_correct.vi: Đúng rồi. Khi Sao Kim đi quanh Mặt Trời, ta thấy những phần khác nhau của nửa được chiếu sáng.
explanation_wrong.en: The answer is that Venus goes around the Sun.
explanation_wrong.vi: Đáp án là Sao Kim đi quanh Mặt Trời.
> DOK 2: áp cách giải thích tuần trăng (Discoverer *Hệ Mặt Trời* bài 4) vào Sao Kim. Hình câu hỏi ẩn; `alt` tả hình dạng, không tả lý do.

#### option q4_around_sun
correct: true
label.en: Venus goes around the Sun
label.vi: Sao Kim đi quanh Mặt Trời
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm: đĩa Mặt Trời vàng hoè ở giữa, một dải quỹ đạo kem quanh đó, Sao Kim ở bốn chỗ trên dải, nửa quay về Mặt Trời tô sáng, nửa kia chàm. Không chữ, không số, không mũi tên.
image.alt.en: Venus at four places on a path around the Sun
image.alt.vi: Sao Kim ở bốn chỗ trên đường quanh Mặt Trời

#### option q4_own_light
correct: false
feedback.en: If Venus made its own light, it would always look round.
feedback.vi: Nếu Sao Kim tự phát sáng thì lúc nào nó cũng trông tròn.
label.en: Venus makes its own light
label.vi: Sao Kim tự phát ra ánh sáng
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm: Sao Kim tròn sáng đều khắp, có quầng sáng giấy kem quanh viền. Không Mặt Trời, không chữ, không mũi tên.
image.alt.en: Venus glowing all over
image.alt.vi: Sao Kim sáng rực khắp quả cầu

#### option q4_bigger
correct: false
feedback.en: Venus is a planet, much smaller than the Sun.
feedback.vi: Sao Kim là hành tinh, nhỏ hơn Mặt Trời rất nhiều.
label.en: Venus is bigger than the Sun
label.vi: Sao Kim to hơn Mặt Trời
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm: một Sao Kim màu kem rất to bên trái, một đĩa Mặt Trời vàng hoè nhỏ bên phải. Không chữ, không mũi tên.
image.alt.en: A huge Venus beside a small Sun
image.alt.vi: Sao Kim to bên cạnh Mặt Trời nhỏ

#### option q4_star
correct: false
feedback.en: Venus is a planet. It shines with light from the Sun.
feedback.vi: Sao Kim là hành tinh. Nó sáng nhờ ánh sáng Mặt Trời.
label.en: Venus is a star
label.vi: Sao Kim là một ngôi sao
image.brief: [hình vẽ] Giấy cắt style E (SK-102), trời chạng vạng xanh thẫm trên dải đồi tối, một chấm sáng trắng rất to nổi bật gần chân trời, vài chấm sao nhỏ. Không chữ, không mũi tên, không người.
image.alt.en: One very bright dot low in the evening sky
image.alt.vi: Một chấm rất sáng nằm thấp trên trời chiều

### q5
id: 3f205718-fd11-4388-a891-07d27dc5464f
format: single_choice
version: 1
dok: 3
prompt.en: Which evidence best shows that not everything circles Earth?
prompt.vi: Bằng chứng nào cho thấy rõ nhất không phải mọi thứ đều quay quanh Trái Đất?
image.brief: Dùng lại hình `read_think_nothing`.
image.alt.en: An empty circle of dark sky
image.alt.vi: Một khoảng trời tối trống trơn
hint.en: Look for something the old model says should never happen.
hint.vi: Em tìm điều mà mô hình cũ nói là không bao giờ xảy ra.
explanation_correct.en: Yes. Jupiter's moons circle Jupiter, so not everything circles Earth.
explanation_correct.vi: Đúng rồi. Các mặt trăng của Sao Mộc quay quanh Sao Mộc, nên không phải mọi thứ đều quay quanh Trái Đất.
explanation_wrong.en: The answer is moons circling Jupiter. The old model could not explain them.
explanation_wrong.vi: Đáp án là các mặt trăng quay quanh Sao Mộc. Mô hình cũ không giải thích được điều đó.
> DOK 3: "bằng chứng nào bác ý này" (syllabus-progression mục 7). Ba lựa chọn sai đều là điều có thật, nhưng hợp với cả hai mô hình, nên không phân định được; mỗi `feedback` nói đúng điều này. Hình câu hỏi ẩn; `alt` không gọi tên đáp án.

#### option q5_jupiter
correct: true
label.en: Moons circling Jupiter
label.vi: Các mặt trăng quay quanh Sao Mộc
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm: một hành tinh sọc kem nâu ở giữa, một dải quỹ đạo kem mảnh quanh nó, bốn chấm mặt trăng trắng trên dải. Không Trái Đất, không chữ, không mũi tên. Khác `q2_jupiter_moons` (thẻ dọc) và `read_think_moons` (khung kính tròn).
image.alt.en: Four moons on a path around a striped planet
image.alt.vi: Bốn mặt trăng trên đường quanh một hành tinh có sọc

#### option q5_sunrise
correct: false
feedback.en: Sunrise fits both models, so it cannot decide between them.
feedback.vi: Mặt Trời mọc hợp với cả hai mô hình, nên không phân định được.
label.en: The Sun rising each morning
label.vi: Mặt Trời mọc mỗi sáng
image.brief: [hình vẽ] Giấy cắt style E (SK-102), bình minh: nửa đĩa Mặt Trời vàng cam nhô lên sau dải đồi, trời cam nhạt. Không người, không chữ, không mũi tên.
image.alt.en: The Sun coming up behind the hills
image.alt.vi: Mặt Trời nhô lên sau dãy đồi

#### option q5_stars
correct: false
feedback.en: Moving stars fit the old model too, so they cannot decide.
feedback.vi: Sao di chuyển cũng hợp với mô hình cũ, nên không phân định được.
label.en: Stars moving across the night sky
label.vi: Các vì sao di chuyển trên trời đêm
image.brief: [hình vẽ] Giấy cắt style E (SK-102), trời đêm chàm: các vệt sao là những cung giấy kem mảnh đồng tâm (kiểu vệt sao phơi sáng lâu), dải đồi tối ở đáy. Không chữ, không mũi tên, không người.
image.alt.en: Curved star trails over dark hills
image.alt.vi: Vệt sao cong trên dãy đồi tối

#### option q5_moon
correct: false
feedback.en: The Moon really does circle Earth, so it fits both models.
feedback.vi: Mặt Trăng đúng là quay quanh Trái Đất, nên hợp với cả hai mô hình.
label.en: The Moon circling Earth
label.vi: Mặt Trăng quay quanh Trái Đất
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm: Trái Đất (bộ mảnh chung) ở giữa, dải quỹ đạo kem quanh đó, một Mặt Trăng xám trên dải. Không chữ, không mũi tên.
image.alt.en: The Moon on a path around Earth
image.alt.vi: Mặt Trăng trên đường quanh Trái Đất

### q6
id: 8820a5a6-14b5-4c1e-ab51-dd678e408b19
format: true_false
version: 1
dok: 3
misconception: sun_circles_earth
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: The Sun moves across the sky, so the Sun must go around Earth.
statement.vi: Mặt Trời đi ngang bầu trời, nên chắc chắn Mặt Trời quay quanh Trái Đất.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [hình vẽ] Giấy cắt style E (SK-102), buổi chiều: đĩa Mặt Trời vàng cam ở thấp, sát đỉnh dải đồi bên phải, trời cam hồng. Khác `q5_sunrise` (bên trái, trời cam nhạt, nửa đĩa). Không người, không chữ, không mũi tên.
image.alt.en: The Sun low over the hills in the evening
image.alt.vi: Mặt Trời ở thấp trên dãy đồi lúc chiều
hint.en: Think about how trees seem to move past when you ride in a car.
hint.vi: Em nghĩ xem khi ngồi trên ô tô, hàng cây bên đường như đang chạy lùi thế nào.
explanation_correct.en: The Sun only seems to move. Earth spins, and Earth goes around the Sun.
explanation_correct.vi: Mặt Trời chỉ trông như di chuyển. Trái Đất tự quay, và Trái Đất đi quanh Mặt Trời.
explanation_wrong.en: Earth's spin makes the Sun seem to move. Earth goes around the Sun.
explanation_wrong.vi: Trái Đất tự quay làm Mặt Trời trông như di chuyển. Trái Đất đi quanh Mặt Trời.
feedback_true.en: A spinning Earth would make the Sun seem to move in the same way.
feedback_true.vi: Trái Đất tự quay cũng làm Mặt Trời trông như di chuyển y như vậy.
> DOK 3: bắt lỗi suy luận "thấy chuyển động nên vật đó chuyển động" (ý sai `sun_circles_earth`, chính ý của người xưa ở đoạn một). Gợi ý trỏ một cảnh quen (ngồi xe thấy cây chạy lùi), không nói đáp án. `explanation_correct` đứng một mình được.

## Câu hỏi mở

> Câu "Vì sao…" (DOK 3), nối ý chính một (mô hình cũ nói gì) và hai (bằng chứng). Hai gợi ý trỏ hai nhánh: mô hình cũ khẳng định gì, các mặt trăng ấy quay quanh gì. Không tên người.

### open
id: 492d843e-8aba-4cc8-8aeb-c8e99248de2e
type: open_response
version: 1
dok: 3
prompt.en: Why did Jupiter's moons matter so much to the Sun-centred idea?
prompt.vi: Vì sao các mặt trăng của Sao Mộc lại quan trọng với ý tưởng Mặt Trời ở giữa?
image.brief: Dùng lại hình `read_p4`. Từ khoá tìm ảnh (EN): Jupiter Galilean moons through telescope
image.alt.en: Jupiter and three tiny moons seen through a telescope
image.alt.vi: Sao Mộc và ba mặt trăng nhỏ nhìn qua kính thiên văn
hints.1.en: Think about what the old model said about everything in the sky.
hints.1.vi: Em nghĩ xem mô hình cũ nói gì về mọi thứ trên bầu trời.
hints.2.en: Think about what those moons go around.
hints.2.vi: Em nghĩ xem các mặt trăng ấy đi quanh cái gì.
sample.en: The old model said everything circles Earth. But Jupiter's moons circle Jupiter. So the old model had to be wrong, at least in part.
sample.vi: Mô hình cũ nói mọi thứ đều quay quanh Trái Đất. Nhưng các mặt trăng của Sao Mộc quay quanh Sao Mộc. Vì vậy mô hình cũ phải sai, ít nhất là một phần.
> Câu hỏi mười một từ; câu mẫu hai mươi bốn từ. "at least in part": một bằng chứng bác một chỗ của mô hình cũ; ý Mặt Trời ở giữa còn cần thêm bằng chứng (Sao Kim, trọng lực).

#### point open_old_model
text.en: Old model: everything circles Earth
text.vi: Mô hình cũ: mọi thứ quanh Trái Đất

#### point open_moons
text.en: Jupiter's moons circle Jupiter
text.vi: Mặt trăng Sao Mộc quay quanh Sao Mộc

#### point open_wrong
text.en: So the old model failed
text.vi: Vậy mô hình cũ không đúng

## Từ vựng

> Bốn từ core (evidence, model, telescope, theory; Scientist bốn tới năm), không từ thêm. Cả bốn in đậm một lần ở phần Đọc. Câu ví dụ không có tên người (G2).

### evidence
id: c12c80a7-2a13-4ce5-af45-b227fbc33375
tier: core
term.en: evidence
term.vi: bằng chứng
example.en: Moons circling Jupiter were strong evidence.
example.vi: Các mặt trăng quay quanh Sao Mộc là bằng chứng vững chắc.
image.brief: Dùng lại hình `q1_evidence`.
image.alt.en: Four nights of a planet with moons moving around it
image.alt.vi: Bốn đêm nhìn một hành tinh có các mặt trăng đổi chỗ

### model
id: da62e4a0-c52b-4e55-9df7-ed91fe4de0be
tier: core
term.en: model
term.vi: mô hình
example.en: This old model puts Earth in the middle.
example.vi: Mô hình cũ này đặt Trái Đất ở giữa.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: A model with Earth in the middle of everything
image.alt.vi: Mô hình có Trái Đất ở giữa mọi thứ

### telescope
id: 9491c247-dc0b-4204-b97e-f0c9ca1bab1c
tier: core
term.en: telescope
term.vi: kính thiên văn
example.en: A telescope makes far things look bigger.
example.vi: Kính thiên văn làm vật ở xa trông to hơn.
image.brief: Dùng lại hình `arrange_test`.
image.alt.en: A telescope on a stand under the stars
image.alt.vi: Kính thiên văn trên chân đỡ dưới bầu trời sao

### theory
id: ac92afbf-1f06-4aa4-b9e5-81f97b9c09ff
tier: core
term.en: theory
term.vi: thuyết
example.en: The Sun-centred theory explains how the planets move.
example.vi: Thuyết Mặt Trời ở giữa giải thích các hành tinh chuyển động thế nào.
image.brief: Dùng lại hình `arrange_change`.
image.alt.en: A model with the Sun in the middle
image.alt.vi: Mô hình có Mặt Trời ở giữa
> "theory" trong khoa học là ý tưởng lớn đã được kiểm bằng nhiều bằng chứng, không phải "đoán bừa"; câu `feedback` của `q1_theory` nói đúng nghĩa này.

## Thưởng

### ganymede
id: 0053984c-8813-4509-b146-ece4e304e7f7
set: solar_system
rarity: common
name.en: Ganymede
name.vi: Ga-ni-mét
tag.en: Jupiter's biggest moon
tag.vi: Mặt trăng lớn nhất của Sao Mộc
fact.en: Ganymede is the biggest moon in the Solar System. It is even wider than Mercury!
fact.vi: Ga-ni-mét là mặt trăng lớn nhất trong Hệ Mặt Trời. Nó còn rộng hơn cả Sao Thuỷ!
image.brief: [ảnh] Mặt trăng Ganymede chụp từ tàu vũ trụ (Juno hoặc Galileo, NASA, phạm vi công cộng): trọn quả cầu màu xám nâu có những vùng sáng, nền đen. Đọc dòng credit ở trang gốc; ảnh JunoCam do người ngoài xử lý chỉ nhận khi trang ghi phạm vi công cộng hay CC BY. Không chữ, không logo. Từ khoá tìm ảnh (EN): Ganymede moon Juno NASA
image.alt.en: A grey and brown moon with bright patches
image.alt.vi: Một mặt trăng xám nâu có những mảng sáng
> [CẦN KIỂM] Ganymede đường kính khoảng năm nghìn hai trăm sáu mươi tám ki-lô-mét, Sao Thuỷ khoảng bốn nghìn tám trăm bảy mươi chín ki-lô-mét. Ganymede là một trong bốn mặt trăng Ga-li-lê thấy năm một nghìn sáu trăm mười. Nguồn (chưa mở): NASA Science, "Ganymede", https://science.nasa.gov/jupiter/moons/ganymede/ . Tên thẻ là tên một mặt trăng, không phải tên người (G2).

## Ghi chú cho hoạ sĩ

- **Ngoại lệ Trái Đất từ vũ trụ:** `read_p2`, `read_think_stars`, `arrange_change`, các thẻ q2, `q3_jupiter`, `q3_middle`, `q5_moon` vẽ Trái Đất theo bộ mảnh chung của Discoverer #7 (không châu lục thật).
- **Giấy cắt style E, không mũi tên, không chữ, không số** ở mọi hình vẽ. Chuyển động (Mặt Trời đi qua trời, Sao Hoả đi lùi, Sao Kim quanh Mặt Trời) vẽ bằng nhiều vị trí trên một hình, vị trí trước mờ hơn.
- **Hai mô hình là cặp so sánh:** `read_p2` (Trái Đất ở giữa) và `arrange_change` (Mặt Trời ở giữa) cùng kiểu vẽ, cùng số vòng, cùng màu, chỉ đổi vật ở giữa. Thẻ q2 `q2_earth_middle`, `q2_sun_middle` cũng là một cặp nhưng vẽ dọc riêng.
- **Không vẽ người:** không nhà khoa học, không chân dung, không tay cầm kính. Kính thiên văn đứng một mình.
- **Ảnh chụp mới:** `read_p1` (vệt sao), `read_p4` (Sao Mộc và các mặt trăng qua kính; ảnh chọn thấy ba), `read_p5` (Trái Đất và Mặt Trăng từ tàu vũ trụ, kiểm không thấy Đông Nam Á), `ganymede`. Mượn: `tray_jupiter` (w2), `q1_axis` bài 4 (w1).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; lượt Khởi động cộng Quiz mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p2` | đoạn hai, thẻ Chơi `arrange_model` (bản vuông), từ `model` | 3 |
| `read_p3` | đoạn ba, hình câu q2 | 2 |
| `read_p4` | đoạn bốn, hình câu hỏi mở | 2 |
| `read_think_moons` | Dừng lại nghĩ, thẻ Chơi `arrange_evidence` (bản vuông) | 2 |
| `read_think_nothing` | Dừng lại nghĩ, hình câu q5 (ẩn) | 2 |
| `arrange_watch` | thẻ Chơi, hình câu q1, hình câu q3 (ẩn) | 3 |
| `arrange_test` | thẻ Chơi, thẻ từ `q1_telescope`, từ `telescope` | 3 |
| `arrange_change` | thẻ Chơi, thẻ từ `q1_theory`, từ `theory` | 3 |
| `q1_evidence` | thẻ từ q1, từ `evidence` | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt Khởi động cộng Quiz, ảnh hiện: `q1_axis` bài 4 (w1), `tray_jupiter` (w2), bốn lựa chọn w3 (mượn câu q2 bài 6, thêm 02/12), hình câu q1 (`arrange_watch`), bốn thẻ q1, hình câu q2 (`read_p3`) và bốn thẻ q2, bốn lựa chọn q3, bốn lựa chọn q4, bốn lựa chọn q5, hình câu q6. Hình câu q3, q4, q5 ẩn. Không ảnh nào hiện hai lần; không ảnh nào vừa là lựa chọn vừa là thẻ. Thẻ từ q1 dùng lại hình thẻ Chơi (cùng là thẻ, không phải lựa chọn): người duyệt xem có chấp nhận không; không thì designer vẽ riêng `q1_telescope`, `q1_theory`.
- **Số hình cần làm:** ảnh thật mới 4 (`read_p1`, `read_p4`, `read_p5`, `ganymede`); hình vẽ giấy cắt mới 30 (đoạn hai, ba 2, Dừng lại nghĩ 3, nền Chơi 1, thẻ Chơi 3, thẻ q1 2, thẻ q2 4, lựa chọn q3 4, hình câu q4 1, lựa chọn q4 4, lựa chọn q5 4, `q6` 1, cộng hai bản cắt vuông); mượn 2.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` ×2 + `single_choice` w3 (cả ba `recall_from.kind: lesson`; w3 thêm 02/12, `id` trống, chạy `ids`). Đọc: `read_passage` (`read`, năm đoạn, `stop.after: 3`, ba `think`, một `fact` ở đoạn ba, bốn từ in đậm), `word_list` (bốn từ core). Chơi: `arrange_board` `cycle` (năm ô, `fixed: arrange_s1`, bốn thẻ bé đặt, có `background_image`). Không thí nghiệm. Quiz: `fill_blank_bank`, `order_sequence` (bốn thẻ), `single_choice` ×3, `true_false` lời Na. DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `ganymede`.
- **`order_sequence` của chủ đề:** câu q2 (pm chốt đặt ở bài 7); bài 3 câu q4 cũng là `order_sequence`, nên `topic.required_formats` đủ kể cả khi một trong hai bài đổi.
- **Tham chiếu:** `misconception: sun_circles_earth` (q6) → `_topic.md`. `recall_from.lesson`: `he-mat-troi-va-trong-luc/vi-sao-co-mua`, `he-mat-troi/cac-hanh-tinh-khong-lo`. Ảnh mượn: bài 4 (`q1_axis`), `he-mat-troi/cac-hanh-tinh-da` (`tray_jupiter`).
- **Màn Chơi, ví dụ để kiểm:** ô một có sẵn "Watch the planets move". Bản đặt sai cho lần kiểm tra một: đổi chỗ `arrange_test` và `arrange_evidence` → hai thẻ đó về kho, ô hai, năm khoá; bé bấm loa ở `arrange_evidence` nghe "Looking with a new tool can turn up something unexpected." Lần hai đặt đúng → `messages.done`.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 37 · 48 · 48 · 43 · 39 = 215; câu Dừng lại nghĩ 10; lựa chọn tối đa 4 từ; `fact` hai câu, mười bốn và bốn từ; câu hỏi mở 11; câu mẫu 24; ý dài nhất 5. Câu EN dài nhất 14 từ.
- **Giọng đọc:** VI không chữ số. Tên người viết phiên âm cho giọng VI (Tô-lê-mê, Cô-péc-ních, Ga-li-lê, Niu-tơn, A-rít-tác) và tên mặt trăng Ga-ni-mét: nghe thử từng tên; nếu giọng đọc lạ thì biên tập đổi cách viết. EN nghe thử "Ptolemy", "Copernicus", "Galileo", "Aristarchus", "Ganymede", "Sun-centred".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** model, predict, appear, odd, loop, backwards, bold, telescope, evidence, phases, theory, accept, spacecraft, Sun-centred, Earth-centred, unexpected, detective, observe.
