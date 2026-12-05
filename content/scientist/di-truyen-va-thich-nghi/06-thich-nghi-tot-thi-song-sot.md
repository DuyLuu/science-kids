---
id: c4651cf4-47ae-4b20-915a-b43d66dda5b4
topic: di-truyen-va-thich-nghi
slug: thich-nghi-tot-thi-song-sot
order: 6
stage: review
est_minutes: 15
sensitive: false
archived: false
ai_draft: true
thinking_tool: feedback_loop
---

## Tiêu đề
en: The best-suited survive
vi: Thích nghi tốt thì sống sót
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (bài 6, khoá `evolution-and-inheritance`).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-109, ngày 05/12/2026 (người B, soạn bài 4–6). Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can explain how natural selection changes living things over many generations.
vi: Em giải thích được chọn lọc tự nhiên làm sinh vật thay đổi qua nhiều thế hệ thế nào.
> **Bài capstone** (`tier: 4`, `capstone: true` ở `_topic.md` Lộ trình): câu hỏi mở chính là Câu hỏi lớn của chủ đề ("Why do living things look like their parents, and how do they fit their homes?"). Nối **hai mạch** (R4 SK-081, `capstone_strands_min: 2`): mạch **di truyền** (con giống bố mẹ nhưng hơi khác: bài 1; đặc điểm truyền từ bố mẹ: bài 2) và mạch **thích nghi** (động vật bài 3, thực vật bài 4, bằng chứng mỏ chim bài 5). Chơi ráp hình lớn `cycle` sáu ô: mỗi chặng của vòng chọn lọc lấy ý từ một bài.
> **Cầu từ** *Lịch sử Trái Đất và sự sống* bài 7: bài ấy dạy động từ `evolve` và hỏi "vì sao mỗi con non hơi khác bố mẹ?"; bài này trả lời trọn và đưa danh từ `evolution` (đoạn năm, w2). Đoạn năm nhắc lại hoá thạch.
> **Luật riêng SK-109:** chọn lọc tự nhiên qua nhiều thế hệ; không cảnh săn mồi có máu (chim "spot" bọ, không tả chim ăn; thẻ Chơi vẽ chim bay qua, bọ xanh vắng đi, không xác); không gen, ADN; không ví dụ người, không gia đình người; không xếp hạng "loài cao, loài thấp", không "thang tiến hoá".
> G2: không nêu tên nhà khoa học. G5: rùa biển, bồ công anh (khắp thế giới), bướm sâu đo bạch dương (nước Anh), chim sẻ đảo (bài 5), bọ cánh cứng mô hình; thí nghiệm bằng giấy và đất.

## Ý chính
1.en: Living things have more young than can survive, and the young all differ a little.
1.vi: Sinh vật sinh ra nhiều con hơn số có thể sống sót, và mỗi con hơi khác nhau.
2.en: The best-suited survive and pass on their features: this is natural selection.
2.vi: Những con thích nghi tốt nhất sống sót và truyền lại đặc điểm: đó là chọn lọc tự nhiên.
3.en: Over many generations, natural selection makes living things evolve.
3.vi: Qua rất nhiều thế hệ, chọn lọc tự nhiên làm sinh vật tiến hoá.
> Từ cụ thể tới trừu tượng: điều ai cũng thấy (nhiều con non, mỗi con một khác) → quy luật có tên (chọn lọc tự nhiên) → hệ quả rất lâu dài (tiến hoá). Câu EN mười lăm, mười hai, chín từ.
> Ghép ý chính với **câu đầu** đoạn đọc (dev chạy `validate --key-points` và dán bảng): ý một ↔ đoạn một, ý hai ↔ đoạn ba, ý ba ↔ đoạn năm (đều trùng nguyên câu, bỏ `**`). Đoạn hai là ví dụ bọ cánh cứng, đoạn bốn là nơi sống đổi thay (bướm).

## Khởi động

> Ba câu, hai dạng (bài review ôn rộng), DOK một: w1 `true_false` ôn bài 5 (chim sẻ mỏ to sống sót qua hạn; nền cho câu q4); w2 `single_choice` ôn *Lịch sử Trái Đất và sự sống* bài 7 (hoá thạch ngựa: sinh vật thay đổi qua hàng triệu năm; cầu sang đoạn năm); w3 `true_false` ôn *Vòng đời và sinh sản* bài 8 (ếch đẻ hàng nghìn trứng, phần lớn không lớn nổi; nền cho đoạn một). Giãn cách: bài 5 một ngày; *Lịch sử Trái Đất* bài 7 khoảng tám ngày; *Vòng đời* bài 8 lâu hơn.

### w1
id: 062da9d3-7403-4b75-a504-711fe0c1e67d
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: di-truyen-va-thich-nghi/mo-chim-tren-dao
prompt.en: In the drought, finches with bigger beaks were more likely to survive.
prompt.vi: Trong năm hạn hán, chim sẻ mỏ to hơn dễ sống sót hơn.
image.brief: Dùng lại hình `read_p3` ở bài `di-truyen-va-thich-nghi/mo-chim-tren-dao`. Từ khoá tìm ảnh (EN): Daphne Major island Galapagos
image.alt.en: A tiny rocky island in a blue sea
image.alt.vi: Một hòn đảo đá nhỏ giữa biển xanh
answer: true
hint.en: Think about the big, hard seeds that were left in the dry year.
hint.vi: Em nghĩ tới những hạt to, cứng còn lại trong năm khô hạn.
explanation_correct.en: Yes. Only bigger beaks could crack the hard seeds that were left.
explanation_correct.vi: Đúng rồi. Chỉ mỏ to hơn mới bổ được những hạt cứng còn lại.
explanation_wrong.en: It is true. Bigger-beaked finches could still eat, so more of them survived.
explanation_wrong.vi: Câu này đúng. Chim sẻ mỏ to hơn vẫn ăn được, nên nhiều con sống sót hơn.
feedback_false.en: In the dry year, only big, hard seeds were left to eat.
feedback_false.vi: Trong năm khô hạn, chỉ còn hạt to, cứng để ăn.
> Hình hòn đảo, không dùng hình chim bổ hạt (đoạn bốn bài 5) vì hình ấy lộ đáp án.

### w2
id: ed1f096e-a043-46e4-a574-eef0c2c8c150
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: lich-su-trai-dat-va-su-song/sinh-vat-thay-doi-qua-thoi-gian
prompt.en: Which clue shows that horses have changed over millions of years?
prompt.vi: Dấu hiệu nào cho thấy ngựa đã thay đổi qua hàng triệu năm?
image.brief: Dùng lại hình `q4` ở bài `lich-su-trai-dat-va-su-song/sinh-vat-thay-doi-qua-thoi-gian`.
image.alt.en: A herd of horses of many colours grazing
image.alt.vi: Đàn ngựa nhiều màu đang gặm cỏ
hint.en: Think about which clue compares horses from very different times.
hint.vi: Em nghĩ xem dấu hiệu nào so những con ngựa ở các thời rất khác nhau.
explanation_correct.en: Yes. Only fossils compare horses across millions of years.
explanation_correct.vi: Đúng rồi. Chỉ hoá thạch mới so được ngựa qua hàng triệu năm.
explanation_wrong.en: The answer is the fossils: older horse fossils have more toes.
explanation_wrong.vi: Đáp án là hoá thạch: hoá thạch ngựa cổ hơn có nhiều ngón hơn.
> Bốn lựa chọn dùng lại bốn hình lựa chọn q4 của bài nguồn (giấy cắt, cùng khung tròn); nhãn giữ, `feedback` viết lại ngắn hơn. Bài nguồn là `multi_choice` một đáp án; ở đây `single_choice` nhớ lại (DOK 1). Hình câu hỏi app ẩn.

#### option w2_toes
correct: true
label.en: Older horse fossils have more toes
label.vi: Hoá thạch ngựa cổ hơn có nhiều ngón hơn
image.brief: Dùng lại hình `q4_toes` ở bài `lich-su-trai-dat-va-su-song/sinh-vat-thay-doi-qua-thoi-gian`.
image.alt.en: A four-toed fossil foot beside a one-hoofed foot
image.alt.vi: Chân hoá thạch bốn ngón bên chân một móng

#### option w2_colours
correct: false
feedback.en: Horses in one herd differ in colour, but that is not change over time.
feedback.vi: Ngựa trong một đàn khác màu nhau, nhưng đó không phải thay đổi qua thời gian.
label.en: Horses today come in many colours
label.vi: Ngựa ngày nay có nhiều màu lông
image.brief: Dùng lại hình `q4_colours` ở bài `lich-su-trai-dat-va-su-song/sinh-vat-thay-doi-qua-thoi-gian`.
image.alt.en: A brown, a black and a white horse
image.alt.vi: Ngựa nâu, ngựa đen và ngựa trắng

#### option w2_foal
correct: false
feedback.en: A foal grows up in a few years. That is one life, not millions of years.
feedback.vi: Ngựa con lớn lên trong vài năm. Đó là một đời, không phải hàng triệu năm.
label.en: A foal grows bigger as it ages
label.vi: Ngựa con lớn dần theo tuổi
image.brief: Dùng lại hình `q4_foal` ở bài `lich-su-trai-dat-va-su-song/sinh-vat-thay-doi-qua-thoi-gian`.
image.alt.en: A foal beside a grown horse with the same markings
image.alt.vi: Ngựa con bên ngựa lớn có cùng đốm lông

#### option w2_fast
correct: false
feedback.en: Running fast is something horses do now. It does not compare times.
feedback.vi: Chạy nhanh là việc ngựa làm được bây giờ. Nó không so các thời với nhau.
label.en: Horses can run very fast
label.vi: Ngựa chạy được rất nhanh
image.brief: Dùng lại hình `q4_fast` ở bài `lich-su-trai-dat-va-su-song/sinh-vat-thay-doi-qua-thoi-gian`.
image.alt.en: A horse galloping with its mane flying
image.alt.vi: Con ngựa phi nước đại, bờm tung bay

### w3
id: 11abf42d-334d-4ae8-b602-4bde690014ad
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: vong-doi-va-sinh-san/loai-de-it
prompt.en: Frogs lay thousands of eggs, but most never grow up.
prompt.vi: Ếch đẻ hàng nghìn trứng, nhưng phần lớn không lớn nổi.
image.brief: Dùng lại hình `read_p1` ở bài `vong-doi-va-sinh-san/loai-de-it`. Từ khoá tìm ảnh (EN): frogspawn clump in pond
image.alt.en: A clump of jelly-like frog eggs in a pond
image.alt.vi: Một đám trứng ếch như thạch trong ao
answer: true
hint.en: Think about how many frogs one pond could feed.
hint.vi: Em nghĩ xem một cái ao nuôi được bao nhiêu con ếch.
explanation_correct.en: Yes. Only a few of all those eggs become adult frogs.
explanation_correct.vi: Đúng rồi. Trong ngần ấy trứng, chỉ vài quả thành ếch trưởng thành.
explanation_wrong.en: It is true. Most frog eggs and tadpoles never become adult frogs.
explanation_wrong.vi: Câu này đúng. Phần lớn trứng ếch và nòng nọc không thành ếch trưởng thành.
feedback_false.en: One pond cannot feed thousands of frogs, so most never grow up.
feedback_false.vi: Một cái ao không nuôi nổi hàng nghìn con ếch, nên phần lớn không lớn nổi.

## Đọc

> Năm đoạn, khoảng hai trăm mười bốn từ EN (đếm tay 05/12: bốn mươi bảy, bốn mươi mốt, bốn mươi, bốn mươi ba, bốn mươi ba; "best-suited", "well-hidden", "easy-to-see" tính một), câu dài nhất mười lăm từ (câu đầu đoạn một). Ký tự EN (bỏ `**`, `{…}`, đếm tay): khoảng 254 · 213 · 260 · 248 · 257. VI khoảng 259 · 222 · 264 · 235 · 247. Dưới mức soạn 290 / 270; đoạn ba sát nhất, máy đếm lại.
> Mạch: nhiều con non hơn số sống được, mỗi con hơi khác (nối bài 1, *Vòng đời* bài 8) → một khác biệt có ích ở một nơi (nối bài 3, 4) → con hợp nhất sống sót, truyền đặc điểm (nối bài 2, bài 5): chọn lọc tự nhiên; "hợp nhất" không phải "to khoẻ nhất" → nơi sống đổi thì đặc điểm hợp nhất cũng đổi (bướm) → qua rất nhiều thế hệ: tiến hoá, loài mới; hoá thạch và mỏ chim là bằng chứng (nối *Lịch sử Trái Đất* bài 7, bài 5).
> Dừng lại nghĩ sau đoạn hai: con của bọ nâu phần lớn màu gì; đoạn ba trả lời. Không chấm (D6).
> Từ in đậm: compete (đoạn một); best-suited (`extra`), pass on, natural selection (đoạn ba); evolution (đoạn năm). `evolve` (Scientist *Lịch sử Trái Đất* bài 7) không in đậm.
> Không `fact` (thẻ thưởng bướm giữ điều bất ngờ).
> Hình: một ảnh thật (rùa biển con bò ra biển) và bốn hình giấy cắt (bọ trên đất nâu; bọ xanh to và bọ nâu nhỏ; bướm trên hai kiểu vỏ cây; hoá thạch và chim sẻ).

### read
id: 9a8ca7d8-a90a-4c7c-90d0-1e32b1829812
type: read_passage
version: 1
stop.after: 2
stop.question.en: Brown beetles survive and have young. What colour will most of the young be?
stop.question.vi: Bọ nâu sống sót và sinh con. Phần lớn bọ con sẽ có màu gì?

#### paragraph read_p1
text.en: Living things have more young than can survive, and the young all differ a little. A sea turtle lays about a hundred eggs at a time. A dandelion makes hundreds of seeds. They all **compete** for food and space. Some hatchlings crawl a little faster than the rest.
text.vi: Sinh vật sinh ra nhiều con hơn số có thể sống sót, và mỗi con hơi khác nhau. Một con rùa biển đẻ khoảng một trăm trứng mỗi lần. Một cây bồ công anh cho hàng trăm hạt. Tất cả cạnh tranh để giành thức ăn và chỗ ở. Có rùa con bò nhanh hơn những con khác một chút.
image.brief: [ảnh] Nhiều rùa biển con vừa nở bò trên cát về phía mép sóng, chụp thấp gần mặt cát; không người, không tay, không đèn, không chim săn, không chữ. Ảnh NOAA, USFWS (phạm vi công cộng; đọc dòng credit) hay Commons CC0, CC BY (không CC BY-SA). Cắt khung 3:2. Khác ảnh trứng ếch của *Vòng đời* bài 8 (bài ấy đã dùng ví dụ ếch). Từ khoá tìm ảnh (EN): sea turtle hatchlings crawling to ocean
image.alt.en: Many baby sea turtles crawling across sand to the sea
image.alt.vi: Nhiều rùa biển con bò trên cát ra biển
> [CẦN KIỂM] (1) Rùa biển đẻ mỗi ổ khoảng tám mươi tới một trăm hai mươi trứng (tuỳ loài), một mùa vài ổ; rất ít con sống tới trưởng thành. (2) Một bông bồ công anh có khoảng một trăm năm mươi tới hai trăm hạt; một cây cho hàng trăm tới hàng nghìn hạt. Nguồn (chưa mở): NOAA Fisheries, "Sea turtles"; U.S. Fish and Wildlife Service, "Green sea turtle"; Encyclopaedia Britannica, "Dandelion". Không nhắc chuyện con non bị ăn (luật riêng SK-109).

#### paragraph read_p2
text.en: Some of those small differences help in a certain home. Imagine beetles living on brown soil. A brown beetle is hard for a bird to spot. A green one stands out. So more brown beetles survive long enough to have young.
text.vi: Vài khác biệt nhỏ ấy có ích ở một nơi sống nhất định. Hãy tưởng tượng bọ cánh cứng sống trên đất nâu. Chim khó nhìn thấy con bọ màu nâu. Con màu xanh thì nổi bật. Vì vậy, nhiều bọ nâu sống đủ lâu để sinh con hơn.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `beetleSoil` khung 3:2 (khung `read_paragraph`) nền đất nâu: mười con bọ cánh cứng nhỏ cùng dáng rải trên đất nâu, năm con màu nâu gần như lẫn vào đất, năm con màu xanh lá nổi bật; góc trên một con chim nhỏ đang bay, nhìn xuống. Không chim mổ bọ, không mũi tên, không chữ.
image.alt.en: Brown beetles blend into brown soil; green ones stand out
image.alt.vi: Bọ nâu lẫn vào đất nâu, bọ xanh nổi bật
> Ví dụ bọ cánh cứng là **mô hình** (nói "Imagine"), khớp thí nghiệm "Hidden beetles", Chơi và câu q2. Ngụy trang đã học ở bài 3 (từ core `camouflage`); bài này không dạy lại ngụy trang mà dùng nó làm ví dụ cho chọn lọc.

#### think read_think_brown
label.en: Brown, like their parents
label.vi: Màu nâu, giống bố mẹ
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `beetleThink` khung tròn nền đất nâu: hai con bọ nâu lớn, cạnh đó bốn bọ con màu nâu. Ba lựa chọn cùng khung tròn, cùng hai bọ nâu lớn, chỉ khác màu bọ con. Không mũi tên, không chữ.
image.alt.en: Two brown beetles with four brown young
image.alt.vi: Hai bọ nâu với bốn bọ con màu nâu
#### think read_think_green
label.en: Mostly green
label.vi: Phần lớn màu xanh
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khung tròn: hai con bọ nâu lớn, cạnh đó bốn bọ con màu xanh lá. Không mũi tên, không chữ.
image.alt.en: Two brown beetles with four green young
image.alt.vi: Hai bọ nâu với bốn bọ con màu xanh
#### think read_think_random
label.en: Any colour at all
label.vi: Màu nào cũng được
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khung tròn: hai con bọ nâu lớn, cạnh đó bốn bọ con bốn màu khác nhau (đỏ, vàng, xanh, nâu). Không mũi tên, không chữ.
image.alt.en: Two brown beetles with young of four colours
image.alt.vi: Hai bọ nâu với bọ con bốn màu khác nhau
> Ba hình là kết quả, không chấm; đoạn ba trả lời. Câu hỏi hai câu, sáu và chín từ; lựa chọn dài nhất bốn từ.

#### paragraph read_p3
text.en: The **best-suited** survive and **pass on** their features: this is **natural selection**. Young brown beetles are mostly brown, like their parents. Best-suited does not mean biggest or strongest. A small, well-hidden beetle can do better than a big, easy-to-see one.
text.vi: Những con thích nghi tốt nhất sống sót và truyền lại đặc điểm: đó là chọn lọc tự nhiên. Bọ nâu con phần lớn cũng màu nâu, giống bố mẹ. Thích nghi tốt nhất không có nghĩa là to nhất hay khoẻ nhất. Một con bọ nhỏ, khéo ẩn mình có thể sống tốt hơn một con to, dễ thấy.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `bigSmall` khung 3:2 (khung `read_paragraph`) nền đất nâu: một con bọ cánh cứng xanh lá to, bóng loáng, nổi rõ giữa khung; một con bọ nâu nhỏ gần như lẫn vào đất ở góc; bóng mờ một con chim nhỏ lướt phía trên. Không chim mổ bọ, không mũi tên, không chữ.
image.alt.en: A big green beetle shows; a small brown one hides
image.alt.vi: Bọ xanh to nổi bật, bọ nâu nhỏ ẩn mình
> Câu "Best-suited does not mean biggest or strongest." bác ý sai `fittest_means_strongest` (câu q6). "Survival of the fittest" không dịch thẳng; tên bài pm chốt "The best-suited survive" · "Thích nghi tốt thì sống sót".
> [CẦN KIỂM] Chọn lọc tự nhiên: trong một quần thể có biến dị di truyền, cá thể có đặc điểm hợp môi trường hơn sống sót và sinh sản nhiều hơn, nên đặc điểm ấy phổ biến dần qua các thế hệ; "fittest" nghĩa là hợp môi trường nhất, không phải khoẻ nhất. Nguồn (chưa mở): UCMP, "Understanding Evolution: Natural selection", "Misconceptions about natural selection"; Natural History Museum (London), "What is natural selection?". Tên VI "chọn lọc tự nhiên" theo sách Sinh học Việt Nam.

#### paragraph read_p4
text.en: When a home changes, the best-suited features can change too. Peppered moths rest on tree bark. Long ago, smoke blackened trees in England. Dark moths were harder to spot there, so they became common. When the air got cleaner, pale moths came back.
text.vi: Khi nơi sống đổi, đặc điểm hợp nhất cũng có thể đổi theo. Bướm sâu đo bạch dương hay đậu trên vỏ cây. Ngày xưa, khói làm đen thân cây ở nước Anh. Bướm sẫm màu khó thấy hơn, nên dần nhiều lên. Khi không khí sạch lại, bướm màu nhạt quay về.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `mothBark` khung 3:2 (khung `read_paragraph`) nền kem: hai khung rời ngang hàng, cùng cỡ, không nối: trái một khúc thân cây vỏ nhạt có địa y xám, trên đó một bướm nhạt lốm đốm gần như lẫn vào vỏ và một bướm sẫm nổi rõ; phải cùng khúc thân cây nhưng vỏ đen sẫm, bướm sẫm lẫn vào, bướm nhạt nổi rõ. Không ống khói, không nhà máy, không chim, không mũi tên, không chữ.
image.alt.en: Pale and dark moths on pale bark and dark bark
image.alt.vi: Bướm nhạt và bướm sẫm trên vỏ cây nhạt và vỏ cây sẫm
> [CẦN KIỂM] Bướm sâu đo bạch dương (*Biston betularia*): ở Anh thế kỷ mười chín, bồ hóng làm đen thân cây, dạng sẫm màu tăng mạnh (ở vùng Manchester có lúc tới khoảng chín mươi tám phần trăm); sau luật không khí sạch (từ những năm một nghìn chín trăm năm mươi), dạng nhạt trở lại phổ biến. Chim ăn bướm là tác nhân chọn lọc chính (thí nghiệm của Majerus khẳng định lại). Nguồn (chưa mở): Natural History Museum (London), "Peppered moth"; UCMP, "Understanding Evolution: The peppered moth"; Cook và cộng sự, *Biology Letters* 2012. Tên VI "bướm sâu đo bạch dương" theo sách Sinh học 12; nhờ chuyên môn chốt. Chữ cho trẻ không tả chim ăn bướm.
> G2: nước Anh là ví dụ bên trong đoạn, không lên tên bài, Mục tiêu, ý chính.

#### paragraph read_p5
text.en: Over many generations, natural selection makes living things evolve. This slow change is called **evolution**. Small changes add up, and one species can split into new ones. Fossils show evolution over millions of years. Finch beaks show it working within a few years.
text.vi: Qua rất nhiều thế hệ, chọn lọc tự nhiên làm sinh vật tiến hoá. Sự đổi thay chậm ấy là tiến hoá. Thay đổi nhỏ cộng dồn, một loài có thể tách thành loài mới. Hoá thạch cho thấy tiến hoá qua hàng triệu năm. Mỏ chim sẻ cho thấy nó diễn ra trong vài năm.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `twoEvidence` khung 3:2 (khung `read_paragraph`) nền kem: hai khung rời ngang hàng, không nối: trái một vách đá ba lớp, mỗi lớp có hoá thạch chân ngựa (dưới bốn ngón, trên một móng); phải ba chú chim sẻ nhìn nghiêng trên đá, ba kiểu mỏ (dày, mảnh, dài). Không cây phát sinh, không "thang tiến hoá", không mũi tên, không chữ, không số.
image.alt.en: Horse fossils in rock layers beside finches with different beaks
image.alt.vi: Hoá thạch ngựa trong lớp đá bên chim sẻ nhiều kiểu mỏ
> Nối *Lịch sử Trái Đất* bài 7 (hoá thạch ngựa, `evolve`) và bài 5 (mỏ chim). Không nói "con người tiến hoá từ khỉ", không vẽ cây phát sinh. "Finch beaks show it working within a few years" nói về chọn lọc tự nhiên thấy được trong vài năm (thay đổi nhỏ trong một loài); câu trước nói loài mới cần rất nhiều thế hệ.
> [CẦN KIỂM] Tiến hoá là sự thay đổi đặc điểm di truyền của quần thể qua các thế hệ; loài mới hình thành khi các nhóm tách ra và khác dần. Nguồn (chưa mở): UCMP, "Evolution 101"; Natural History Museum (London), "What is evolution?". Tên VI "tiến hoá" (danh từ "sự tiến hoá"; đoạn viết "là tiến hoá" cho gọn, nhờ chuyên môn xem).

### new_words
id: 9ec0d050-f422-4892-b30b-6b6a90b6e844
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: compete, natural_selection, pass_on, evolution

## Chơi

> **Ráp hình lớn của chủ đề** `arrange_board` / `cycle` (khớp `thinking_tool: feedback_loop`): vòng chọn lọc tự nhiên, sáu ô, **một ô mốc** (ô đầu "Many young hatch"), bé đặt năm thẻ, có hình nền. Mũi tên cuối nối "Group slowly changes" về "Many young hatch" (thế hệ sau lại nở ra). Không nhãn mũi tên. Chế độ `check_all`.
> Bậc 4 (capstone; bảng bậc SK-081 Scientist bậc 4 "ráp hình lớn"): năm thẻ bé đặt, mỗi chặng lấy ý từ một bài: con non hơi khác nhau (bài 1), có con hợp nơi sống (bài 3, 4), con hợp sống sót (bài 5), con non giống bố mẹ (bài 2), cả nhóm đổi dần (bài 6, *Lịch sử Trái Đất* bài 7). Ô mốc "nhiều con non nở ra" là đoạn một và *Vòng đời* bài 8. Hai cặp khó: "Some suit the home" trước "Suited ones survive"; "Features passed on" trước "Group slowly changes".
> Một ví dụ chạy suốt vòng (bọ cánh cứng xanh và nâu trên đất nâu) để bé thấy một câu chuyện liền, nhãn thẻ là ý chung của từng bài. Cùng ví dụ với đoạn hai, thí nghiệm, câu q2.
> Sáu thẻ vuông giấy cắt cùng nền đất nâu (một kiểu hình). Nhãn thẻ: EN dài nhất hai mươi mốt ký tự ("Young differ a little"), VI dài nhất mười chín ("Nhiều con non nở ra", "Có con hợp nơi sống", "Con non giống bố mẹ"); từ EN dài nhất tám ký tự ("Features"). Dưới mức SK-116 (EN 22, VI 21, từ 10).
> Kề nhau: bài 5 `row`. Không trùng Quiz: q2 xếp bốn ảnh chụp nhanh đàn bọ theo thời gian (`order_sequence`), không xếp các chặng của vòng.

### arrange
id: ec91d93e-13e9-47f5-bd2f-e934dc6bb076
type: arrange_board
version: 1
layout: cycle
prompt.en: Put the steps of natural selection in a cycle.
prompt.vi: Em xếp các bước của chọn lọc tự nhiên thành một vòng.
fixed: arrange_s1
background_image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `selectionRing` khung 5:6: nền đất nâu với vài viên sỏi, lá khô nhỏ ở mép; giữa khung một vòng sáu chỗ trống tròn sáng màu kem đặt đều. Không bọ, không chim, không mũi tên (app vẽ mũi tên), không chữ.
background_image.alt.en: Brown soil with a ring of six empty spaces
background_image.alt.vi: Nền đất nâu với một vòng sáu chỗ trống
messages.start.en: Many young have hatched. What happens to them next?
messages.start.vi: Nhiều con non đã nở ra. Điều gì xảy ra với chúng tiếp theo?
messages.done.en: Yes! Round after round, natural selection changes the group.
messages.done.vi: Đúng rồi! Vòng này qua vòng khác, chọn lọc tự nhiên làm cả nhóm đổi thay.

#### slot arrange_s1
answer: arrange_many

#### slot arrange_s2
answer: arrange_differ

#### slot arrange_s3
answer: arrange_suit

#### slot arrange_s4
answer: arrange_survive

#### slot arrange_s5
answer: arrange_pass

#### slot arrange_s6
answer: arrange_change

#### card arrange_survive
label.en: Suited ones survive
label.vi: Con hợp sống sót
image.brief: [hình vẽ] Giấy cắt style E (SK-109), thẻ vuông nền đất nâu mẫu `selectionCards`: một con chim nhỏ bay qua phía trên; trên đất còn sáu bọ nâu và chỉ một bọ xanh. Sáu thẻ cùng nền, cùng khung, cùng dáng bọ. Không chim mổ bọ, không xác, không mũi tên, không chữ.
image.alt.en: A bird flies over; mostly brown beetles remain
image.alt.vi: Chim bay qua; trên đất còn lại phần lớn bọ nâu
feedback.en: The well-hidden ones are more likely to live long enough to breed.
feedback.vi: Những con khéo ẩn mình dễ sống đủ lâu để sinh con hơn.

#### card arrange_change
label.en: Group slowly changes
label.vi: Cả nhóm đổi dần
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng thẻ: một đàn mười hai bọ trên đất nâu, mười một con nâu, một con xanh. Không mũi tên, không chữ.
image.alt.en: A crowd of beetles, almost all brown
image.alt.vi: Một đàn bọ, gần như toàn màu nâu
feedback.en: After many rounds, most of the group shares the helpful feature.
feedback.vi: Sau nhiều vòng, phần lớn cả nhóm mang đặc điểm có ích.

#### card arrange_differ
label.en: Young differ a little
label.vi: Mỗi con hơi khác
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng thẻ: năm bọ con xếp hàng ngang, màu chuyển dần từ xanh lá tới nâu sẫm. Không mũi tên, không chữ.
image.alt.en: Five young beetles from green to dark brown
image.alt.vi: Năm bọ con màu từ xanh lá tới nâu sẫm
feedback.en: Even young from the same parents are not all the same.
feedback.vi: Ngay cả con non cùng bố mẹ cũng không giống hệt nhau.

#### card arrange_many
label.en: Many young hatch
label.vi: Nhiều con non nở ra
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng thẻ: một ổ trứng bọ nhỏ màu kem trên đất, nhiều bọ con li ti vừa bò ra, màu xanh và nâu lẫn lộn. Không mũi tên, không chữ.
image.alt.en: Lots of tiny beetles hatching from eggs on soil
image.alt.vi: Rất nhiều bọ con li ti nở ra từ trứng trên đất

#### card arrange_pass
label.en: Features passed on
label.vi: Con non giống bố mẹ
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng thẻ: hai bọ nâu lớn, cạnh đó ba bọ con nâu cùng dáng. Khác `read_think_brown` (khung vuông, ba bọ con). Không mũi tên, không chữ.
image.alt.en: Two brown beetles beside three brown young
image.alt.vi: Hai bọ nâu lớn bên ba bọ con màu nâu
feedback.en: Young of the survivors get their features from their parents.
feedback.vi: Con non của những con sống sót nhận đặc điểm từ bố mẹ.

#### card arrange_suit
label.en: Some suit the home
label.vi: Có con hợp nơi sống
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng thẻ: trên đất nâu, ba bọ nâu gần như lẫn vào đất, ba bọ xanh nổi rõ. Khác hình đoạn hai (khung vuông, không chim, ít bọ hơn). Không mũi tên, không chữ.
image.alt.en: Brown beetles hidden on soil, green ones easy to see
image.alt.vi: Bọ nâu ẩn trên đất, bọ xanh dễ thấy
feedback.en: A difference only helps if it fits the place where they live.
feedback.vi: Một khác biệt chỉ có ích khi nó hợp với nơi chúng sống.
> Thẻ trong file không theo thứ tự đúng. Thẻ ô mốc `arrange_many` không có `feedback`. `feedback` nói ý của chính thẻ, không nói ô số mấy. `prompt` chín từ; `start` chín từ (năm mươi mốt ký tự); `done` chín từ (sáu mươi ký tự EN, khoảng bảy mươi ba VI); `feedback` dài nhất `arrange_survive` (sáu mươi lăm ký tự EN), `arrange_change` (sáu mươi bốn). Dưới bảy mươi tám EN, một trăm VI.
> Nhãn "Con non giống bố mẹ" (VI) nói ý di truyền theo cách bé quen; EN "Features passed on" dùng từ core `pass on`.

## Thí nghiệm

> Thí nghiệm "Hidden beetles" · "Bọ cánh cứng ẩn mình": mô hình chọn lọc tự nhiên qua ba thế hệ. Bé làm "người nhặt" (không đóng vai chim) nhặt nhanh bọ giấy trên khay đất; con nào còn lại thì "sinh một con" cùng màu; sau ba vòng đếm màu. Nối thẳng đoạn hai, ba, Chơi (vòng) và câu q2.
> Đồ dùng bốn món, đều trong `material_ids`: `paper`, `crayons`, `soil`, `tray`. Không kéo (xé giấy bằng tay), không lửa, dao, điện, nước nóng, hoá chất; không ăn, không nếm. Nguy hiểm riêng: đất có thể bẩn, nên rửa tay và không đưa vào miệng.
> Luật vòng: luôn nhặt tới khi còn mười con, nên mỗi vòng thêm mười con và đất lúc nào cũng có hai mươi con; bọ đã nhặt để riêng làm kho, nên đủ giấy cho ba vòng (kiểm tay: kho mười nâu mười xanh, nhặt bỏ bao nhiêu thì kho tăng bấy nhiêu).
> `minutes: 15`: xé, tô khoảng năm phút; ba vòng khoảng mười phút. "Nhặt" là trò chơi bằng tay với giấy, không có cảnh chim ăn (luật riêng SK-109).

### exp
id: 056723c6-ec91-4e56-ab21-f33ec5806633
type: home_experiment
version: 1
minutes: 15
title.en: Hidden beetles
title.vi: Bọ cánh cứng ẩn mình
goal.en: See how hiding well helps a colour spread over generations.
goal.vi: Xem khéo ẩn mình giúp một màu lan rộng qua các thế hệ thế nào.
safety.en: Wash your hands after touching soil, and keep paper and soil out of your mouth.
safety.vi: Rửa tay sau khi chạm vào đất, và không cho giấy hay đất vào miệng.
predict.question.en: After three rounds, which beetles will be most common on the soil?
predict.question.vi: Sau ba vòng, bọ màu nào sẽ nhiều nhất trên đất?
observe.question.en: Which beetles were most common after three rounds?
observe.question.vi: Sau ba vòng, bọ màu nào nhiều nhất?
explanation.en: Brown beetles are usually harder to spot on brown soil. So more of them were left each round. Each one left had a young one of its colour. After a few rounds, most beetles were brown. Natural selection works this way, over many generations.
explanation.vi: Bọ nâu thường khó thấy hơn trên đất nâu. Vì vậy mỗi vòng còn lại nhiều bọ nâu hơn. Mỗi con còn lại sinh một con cùng màu. Sau vài vòng, phần lớn bọ có màu nâu. Chọn lọc tự nhiên cũng diễn ra như vậy, qua rất nhiều thế hệ.
> Giải thích bốn mươi bốn từ EN (giới hạn bốn mươi lăm), câu dài nhất mười từ. Mục tiêu mười từ. Câu dự đoán mười hai từ, câu quan sát tám từ.
> Kết quả ở nhà có thể khác (bé nhặt ngẫu nhiên, đất sáng màu): giải thích nói "usually", điều thường thấy, và nối về chọn lọc tự nhiên; không nói "nếu em thấy khác là em làm sai".
> [CẦN KIỂM] Mô hình "săn mồi bằng mắt" với mảnh giấy hai màu là hoạt động lớp học phổ biến để mô phỏng chọn lọc tự nhiên (ví dụ HHMI BioInteractive, Understanding Evolution "Bead bugs", "Natural selection simulation"). Nguồn (chưa mở).

#### material exp_paper
material_id: paper
label.en: a sheet of white paper
label.vi: một tờ giấy trắng

#### material exp_crayons
material_id: crayons
label.en: a brown and a green crayon
label.vi: một bút sáp nâu và một bút sáp xanh lá

#### material exp_soil
material_id: soil
label.en: some dry garden soil
label.vi: một ít đất vườn khô

#### material exp_tray
material_id: tray
label.en: a tray
label.vi: một cái khay

#### predict exp_pred_brown
label.en: Mostly brown
label.vi: Phần lớn màu nâu
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `beetleTray` khung tròn nền kem: nhìn từ trên xuống một khay đất nâu, trên đất hai mươi mảnh giấy nhỏ, phần lớn tô nâu, vài mảnh tô xanh. Ba hình Dự đoán cùng khay, cùng số mảnh, chỉ khác tỉ lệ màu. Không tay, không mũi tên, không chữ, không số.
image.alt.en: A soil tray with mostly brown paper beetles
image.alt.vi: Khay đất có phần lớn bọ giấy màu nâu

#### predict exp_pred_green
label.en: Mostly green
label.vi: Phần lớn màu xanh
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khay, cùng khung tròn: phần lớn mảnh giấy tô xanh, vài mảnh tô nâu. Không tay, không mũi tên, không chữ.
image.alt.en: A soil tray with mostly green paper beetles
image.alt.vi: Khay đất có phần lớn bọ giấy màu xanh

#### predict exp_pred_same
label.en: About the same
label.vi: Gần bằng nhau
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khay, cùng khung tròn: mảnh giấy nâu và xanh gần bằng nhau. Không tay, không mũi tên, không chữ.
image.alt.en: A soil tray with equal brown and green beetles
image.alt.vi: Khay đất có bọ giấy nâu và xanh gần bằng nhau

#### step exp_s1
text.en: Spread the soil on the tray. Tear the paper into forty small pieces.
text.vi: Rải đất lên khay. Xé tờ giấy thành bốn mươi mảnh nhỏ.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `beetleTray` khung ngang nền kem: một khay phủ đất nâu trên bàn gỗ sáng, bên cạnh một đống mảnh giấy trắng nhỏ xé tay. Không tay, không kéo, không mũi tên, không chữ, không số.
image.alt.en: A tray of soil beside a pile of torn paper
image.alt.vi: Khay đất bên đống giấy xé nhỏ

#### step exp_s2
text.en: Colour twenty pieces brown and twenty green. These are your beetles.
text.vi: Tô nâu hai mươi mảnh và tô xanh hai mươi mảnh. Đó là những con bọ của em.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng bàn: hai đống mảnh giấy nhỏ, một đống tô nâu, một đống tô xanh lá, cạnh đó hai cây bút sáp nâu và xanh nằm ngang. Không tay, không mũi tên, không chữ.
image.alt.en: Two piles of paper pieces, one brown, one green
image.alt.vi: Hai đống mảnh giấy, một đống nâu, một đống xanh

#### step exp_s3
text.en: Scatter ten of each colour over the soil. Keep the rest aside.
text.vi: Rải mười mảnh mỗi màu lên đất. Để riêng số còn lại.
adult.en: A grown-up scatters them while you look away.
adult.vi: Người lớn rải bọ trong lúc em quay đi chỗ khác.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khay: mười mảnh nâu và mười mảnh xanh rải đều trên đất; cạnh khay hai đống nhỏ còn lại (nâu, xanh). Không tay, không mũi tên, không chữ.
image.alt.en: Brown and green paper beetles scattered on the soil
image.alt.vi: Bọ giấy nâu và xanh rải trên đất
> Bước ba hai mươi từ (cả `adult`).

#### step exp_s4
text.en: Be the picker: pick up beetles fast, one by one, until ten are left.
text.vi: Em làm người nhặt: nhặt thật nhanh từng con bọ, tới khi chỉ còn mười con.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khay: trên đất chỉ còn mười mảnh giấy (nhiều nâu hơn xanh), bên cạnh khay một đống nhỏ những mảnh đã nhặt; không vẽ tay, không chim, không đĩa (đồ dùng chỉ có bốn món). Không mũi tên, không chữ.
image.alt.en: Ten paper beetles left, the picked ones in a pile
image.alt.vi: Còn mười bọ giấy trên đất, bọ đã nhặt gom thành đống
> Bé nhặt bằng tay (bước không vẽ tay, theo luật hình Scientist). Hình bước bốn để mảnh nâu nhiều hơn một chút, nhưng không rõ tới mức lộ kết quả cuối.

#### step exp_s5
text.en: For each beetle left, add one more of its colour from the pile. Do two more rounds.
text.vi: Với mỗi con bọ còn lại, lấy thêm một con cùng màu từ đống để riêng. Làm thêm hai vòng nữa.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khay: mỗi mảnh giấy còn lại có thêm một mảnh cùng màu đặt sát bên (từng cặp), đống để riêng nhỏ đi; mặt đất để **mờ** tỉ lệ màu, không lộ kết quả sau ba vòng. Không tay, không mũi tên, không chữ.
image.alt.en: Each beetle left now has a new one beside it
image.alt.vi: Mỗi con bọ còn lại có thêm một con mới bên cạnh
> Không bước nào bảo bé chụp ảnh, ghi âm hay gõ chữ vào app. Bước dài nhất mười bảy từ (bước năm). "Do two more rounds" là làm lại bước bốn và năm hai lần.

#### observe exp_obs_brown
label.en: Mostly brown
label.vi: Phần lớn màu nâu
image.brief: Dùng lại hình `exp_pred_brown`.
image.alt.en: A soil tray with mostly brown paper beetles
image.alt.vi: Khay đất có phần lớn bọ giấy màu nâu

#### observe exp_obs_green
label.en: Mostly green
label.vi: Phần lớn màu xanh
image.brief: Dùng lại hình `exp_pred_green`.
image.alt.en: A soil tray with mostly green paper beetles
image.alt.vi: Khay đất có phần lớn bọ giấy màu xanh

#### observe exp_obs_same
label.en: About the same
label.vi: Gần bằng nhau
image.brief: Dùng lại hình `exp_pred_same`.
image.alt.en: A soil tray with equal brown and green beetles
image.alt.vi: Khay đất có bọ giấy nâu và xanh gần bằng nhau

## Quiz

> Hình tư duy: feedback_loop (lộ trình ở `_topic.md`).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Năm format: `true_false` (q1; q6 lời Na), `order_sequence` (q2, bốn thẻ; format bắt buộc của chủ đề), `fill_blank_bank` (q3, câu Từ mới), `multi_choice` (q4, bốn lựa chọn, **hai** đáp án đúng), `single_choice` bốn lựa chọn (q5). Một câu misconception: q6 `fittest_means_strongest` (thêm vào `_topic.md`).
> Dãy format tf · os · fbb · mc · sc · tf. Khác bài 5 (tf · sc · fbb · mc · sc · tf).
> Kiểu hình: q1, q6 ảnh thật (một hình mỗi câu); q2, q3, q4, q5 toàn giấy cắt.

### q1
id: e0da1e2e-df18-4546-afa4-74159cc51d9c
format: true_false
version: 1
dok: 1
prompt.en: Most living things have more young than can survive.
prompt.vi: Phần lớn sinh vật sinh ra nhiều con hơn số có thể sống sót.
image.brief: [ảnh] Một quả bồ công anh tròn trắng đầy hạt có lông tơ, chụp gần, nền trời hay cỏ mờ; không tay, không người, không chữ. Commons CC0 hay CC BY (không CC BY-SA). Từ khoá tìm ảnh (EN): dandelion seed head close up
image.alt.en: A round dandelion seed head full of seeds
image.alt.vi: Quả bồ công anh tròn đầy hạt
answer: true
hint.en: Think about how many seeds one dandelion makes, and how many grow.
hint.vi: Em nghĩ xem một cây bồ công anh cho bao nhiêu hạt, và bao nhiêu hạt mọc được.
explanation_correct.en: Yes. A dandelion makes hundreds of seeds, but only a few grow into plants.
explanation_correct.vi: Đúng rồi. Bồ công anh cho hàng trăm hạt, nhưng chỉ vài hạt mọc thành cây.
explanation_wrong.en: It is true. Many more young are born than can grow up.
explanation_wrong.vi: Câu này đúng. Số con sinh ra nhiều hơn hẳn số có thể lớn lên.
feedback_false.en: A sea turtle lays about a hundred eggs, but few grow up.
feedback_false.vi: Rùa biển đẻ khoảng một trăm trứng, nhưng ít con lớn được.
> DOK 1: nhớ lại đoạn một. Ảnh khác đoạn một (rùa).

### q2
id: 8803b221-892f-4f31-9514-b7d8a9948be4
format: order_sequence
version: 1
dok: 2
prompt.en: Birds spot green beetles more easily on brown soil. Put the groups in order, first to last.
prompt.vi: Trên đất nâu, chim dễ thấy bọ xanh hơn. Em xếp các đàn bọ theo thứ tự, từ đầu tới cuối.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Brown beetles blend into brown soil; green ones stand out
image.alt.vi: Bọ nâu lẫn vào đất nâu, bọ xanh nổi bật
answer: q2_half, q2_more, q2_most, q2_all
hint.en: Think about which colour survives better in each generation.
hint.vi: Em nghĩ xem ở mỗi thế hệ, màu nào sống sót tốt hơn.
explanation_correct.en: Yes. Each generation, a few more brown beetles survive to have young.
explanation_correct.vi: Đúng rồi. Mỗi thế hệ, lại thêm vài bọ nâu sống sót để sinh con.
explanation_wrong.en: First half and half, then more and more brown, until almost all are brown.
explanation_wrong.vi: Đầu tiên nửa nọ nửa kia, rồi nâu nhiều dần, tới khi gần như toàn nâu.
> DOK 2: áp đoạn hai, ba (và thí nghiệm) vào bốn ảnh chụp nhanh của một đàn qua các thế hệ. Bốn thẻ giấy cắt khung `order_item` (vuông 1:1) cùng một mảng đất nâu, cùng mười hai con bọ, chỉ khác tỉ lệ màu. Thẻ trong file theo thứ tự đúng ở dòng `answer`; app xáo. Câu hỏi hai câu, chín và tám từ. Hình câu hỏi app ẩn. Khác thẻ Chơi `arrange_change` (thẻ Chơi có một con xanh trong mười hai; thẻ q2 `q2_all` vẽ khác bố cục).

#### item q2_half
label.en: Half green, half brown
label.vi: Nửa xanh, nửa nâu
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `beetleTimeline` thẻ `order_item` vuông nền đất nâu: mười hai con bọ cùng dáng, sáu xanh, sáu nâu. Bốn thẻ cùng mảng đất, cùng số bọ, chỉ khác màu. Không mũi tên, không chữ, không số.
image.alt.en: Twelve beetles on soil, six green and six brown
image.alt.vi: Mười hai con bọ trên đất, sáu xanh, sáu nâu

#### item q2_more
label.en: A few more brown
label.vi: Nâu nhiều hơn một chút
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng thẻ: mười hai con bọ, bốn xanh, tám nâu. Không mũi tên, không chữ.
image.alt.en: Twelve beetles on soil, four green and eight brown
image.alt.vi: Mười hai con bọ trên đất, bốn xanh, tám nâu

#### item q2_most
label.en: Mostly brown
label.vi: Phần lớn màu nâu
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng thẻ: mười hai con bọ, hai xanh, mười nâu. Không mũi tên, không chữ.
image.alt.en: Twelve beetles on soil, two green and ten brown
image.alt.vi: Mười hai con bọ trên đất, hai xanh, mười nâu

#### item q2_all
label.en: Almost all brown
label.vi: Gần như toàn nâu
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng thẻ: mười hai con bọ đều nâu, một con hơi ngả xanh ở góc. Không mũi tên, không chữ.
image.alt.en: Twelve beetles on soil, nearly all brown
image.alt.vi: Mười hai con bọ trên đất, gần như đều nâu

### q3
id: d09b65fd-25d1-42be-92f5-3f32aa5fd17a
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 4:3 nền kem: một bờ cỏ có ba chú chim sẻ mỏ dày đứng cạnh những hạt to, phía xa một chú chim sẻ mỏ nhỏ bay đi. Không mũi tên, không chữ.
image.alt.en: Deep-beaked finches by big seeds; a small-beaked one leaves
image.alt.vi: Chim sẻ mỏ dày bên hạt to; một con mỏ nhỏ bay đi
sentence.en: The best-suited survive and pass on their features. This is called {1}.
sentence.vi: Những con thích nghi tốt nhất sống sót và truyền lại đặc điểm. Điều này gọi là {1}.
answers: q3_natural_selection
hint.en: Think about how the brown beetles came to fill the brown soil.
hint.vi: Em nghĩ xem vì sao bọ nâu dần phủ kín đất nâu.
explanation_correct.en: Yes. Nature keeps the best-suited, generation after generation.
explanation_correct.vi: Đúng rồi. Tự nhiên giữ lại những con thích nghi tốt nhất, thế hệ này qua thế hệ khác.
explanation_wrong.en: The words are natural selection: the best-suited survive and pass on features.
explanation_wrong.vi: Từ cần điền là chọn lọc tự nhiên: con thích nghi tốt nhất sống sót và truyền lại đặc điểm.
> Câu Từ mới (SK-047), DOK 2: áp định nghĩa vào chim sẻ (bài 5). Ô trống là từ core `natural selection`. Câu không chứa "natural", "selection". Bốn thẻ danh từ chỉ quá trình; ba thẻ sai là từ đã học ở *Vòng đời và sinh sản* (`metamorphosis` bài 3, `germination` bài 6, `pollination` Discoverer). Câu hai câu, chín và năm từ (kể `{1}`). Bốn thẻ giấy cắt khung vuông 1:1 (khung `bank`) nền kem. Hình câu hỏi app ẩn.

#### bank q3_natural_selection
label.en: natural selection
label.vi: chọn lọc tự nhiên
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `wordFour` khung vuông 1:1 nền kem: một mảng đất nâu có bốn bọ nâu khó thấy và một bọ xanh dễ thấy, phía trên bóng một chú chim bay. Bốn thẻ cùng khung vuông, cùng nền kem viền. Khác thẻ Chơi `arrange_suit` (có bóng chim, năm bọ). Không chim mổ bọ, không mũi tên, không chữ.
image.alt.en: A bird flies over hidden brown beetles and one green
image.alt.vi: Chim bay trên những bọ nâu ẩn mình và một bọ xanh

#### bank q3_metamorphosis
label.en: metamorphosis
label.vi: biến thái
feedback.en: Metamorphosis is a big body change as one animal grows up.
feedback.vi: Biến thái là sự đổi dáng lớn của một con vật khi nó lớn lên.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khung: một con sâu xanh trên lá và một con bướm bên cạnh. Không mũi tên, không chữ.
image.alt.en: A green caterpillar on a leaf beside a butterfly
image.alt.vi: Sâu xanh trên lá bên một con bướm

#### bank q3_germination
label.en: germination
label.vi: nảy mầm
feedback.en: Germination is when a seed wakes up and starts to grow.
feedback.vi: Nảy mầm là lúc hạt thức dậy và bắt đầu mọc.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khung: một hạt đậu nứt vỏ, nhú rễ trắng và mầm xanh trên đất ẩm. Không mũi tên, không chữ.
image.alt.en: A bean seed splitting open with a root and shoot
image.alt.vi: Hạt đậu nứt vỏ, nhú rễ và mầm

#### bank q3_pollination
label.en: pollination
label.vi: thụ phấn
feedback.en: Pollination moves pollen between flowers so that seeds can form.
feedback.vi: Thụ phấn đưa phấn hoa từ hoa này sang hoa khác để tạo hạt.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khung: một con ong đậu trên bông hoa vàng, chân dính phấn. Khác hình ong của *Vòng đời* bài 5 (bố cục vuông, hoa khác). Không mũi tên, không chữ.
image.alt.en: A bee with pollen on a yellow flower
image.alt.vi: Con ong dính phấn đậu trên bông hoa vàng

### q4
id: edb695e9-d5c7-4161-a7f0-7146fee278c1
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these are examples of natural selection?
prompt.vi: Đâu là những ví dụ về chọn lọc tự nhiên?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 4:3 nền kem: một đồng cỏ có cây, bụi, vài con vật nhỏ khác nhau (chim, bướm, bọ), không con nào giống lựa chọn. Không mũi tên, không chữ.
image.alt.en: A meadow with small birds, moths and beetles
image.alt.vi: Đồng cỏ có chim nhỏ, bướm và bọ
hint.en: Think about which ones change a whole group over generations.
hint.vi: Em nghĩ xem điều nào làm cả một nhóm đổi thay qua các thế hệ.
explanation_correct.en: Yes. In both, the best-suited survived and passed on their features.
explanation_correct.vi: Đúng rồi. Ở cả hai, con thích nghi tốt nhất sống sót và truyền lại đặc điểm.
explanation_wrong.en: Two are right: the dark moths and the big-beaked finches.
explanation_wrong.vi: Có hai đáp án đúng: bướm sẫm màu và chim sẻ mỏ to.
> DOK 2: phân loại thay đổi qua thế hệ (chọn lọc) với điều học được, lớn lên trong một đời. `multi_choice` bốn lựa chọn, **hai** đáp án đúng (SK-047). Hai đáp án đúng khác hẳn nhau (bướm trên vỏ cây, chim sẻ bổ hạt), `alt` không chung chữ gọi tên đáp án (luật khung 7). Bốn lựa chọn giấy cắt khung tròn nền kem. Hình câu hỏi app ẩn.

#### option q4_moths
correct: true
label.en: Dark moths became common on sooty trees
label.vi: Bướm sẫm màu nhiều lên trên cây ám khói
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `selectFour` khung tròn nền kem: một khúc thân cây vỏ đen sẫm, trên đó ba bướm sẫm gần như lẫn vào vỏ. Bốn lựa chọn cùng khung tròn. Khác hình đoạn bốn (một khung, chỉ bướm sẫm). Không mũi tên, không chữ.
image.alt.en: Three dark moths on black tree bark
image.alt.vi: Ba con bướm sẫm trên vỏ cây đen

#### option q4_finches
correct: true
label.en: Big-beaked finches survived a drought
label.vi: Chim sẻ mỏ to sống sót qua hạn hán
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khung tròn: hai chú chim sẻ mỏ dày đứng trên đất khô nứt cạnh hạt to có gai. Khác thẻ Chơi bài 5. Không mũi tên, không chữ.
image.alt.en: Two deep-beaked birds on dry, cracked ground
image.alt.vi: Hai chú chim mỏ dày trên đất khô nứt

#### option q4_trick
correct: false
feedback.en: A trick is learned in one life. Puppies do not get it from parents.
feedback.vi: Một trò là thứ học được trong một đời. Chó con không nhận nó từ bố mẹ.
label.en: A dog learns a new trick
label.vi: Một chú chó học trò mới
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khung tròn: một chú chó ngồi, giơ một chân trước lên, cạnh một quả bóng. Không người, không tay, không mũi tên, không chữ.
image.alt.en: A dog sitting with one front paw raised
image.alt.vi: Chú chó ngồi giơ một chân trước

#### option q4_tall
correct: false
feedback.en: Growing taller happens in one tree's life, not over generations.
feedback.vi: Cao lên là chuyện trong đời một cái cây, không phải qua các thế hệ.
label.en: A tree grows taller each year
label.vi: Một cái cây cao thêm mỗi năm
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khung tròn: một cây non và chính cây ấy lúc đã cao hơn đứng cạnh nhau (cùng dáng, cùng màu lá). Không mũi tên, không chữ.
image.alt.en: A young tree beside the same tree, now taller
image.alt.vi: Cây non bên chính cây ấy lúc đã cao hơn

### q5
id: de3e3151-e1a9-4ba4-bb0d-a35eac0ef73c
format: single_choice
version: 1
dok: 3
prompt.en: When the air got cleaner, pale moths became common again. What best explains this?
prompt.vi: Khi không khí sạch lại, bướm màu nhạt lại nhiều lên. Điều gì giải thích hợp lý nhất?
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 4:3 nền kem: một thân cây vỏ nhạt có địa y xám dưới trời trong, vài con bướm đậu trên vỏ (khó phân biệt màu ở cỡ nhỏ). Không mũi tên, không chữ.
image.alt.en: A pale tree trunk under a clear sky
image.alt.vi: Thân cây vỏ nhạt dưới bầu trời trong
hint.en: Think about which moths birds could see easily on clean, pale bark.
hint.vi: Em nghĩ xem trên vỏ cây sạch, nhạt màu, chim dễ thấy bướm nào.
explanation_correct.en: Yes. On clean, pale bark, pale moths hid better, so more survived to breed.
explanation_correct.vi: Đúng rồi. Trên vỏ cây sạch, nhạt màu, bướm nhạt ẩn tốt hơn, nên nhiều con sống sót để sinh sản.
explanation_wrong.en: Pale moths hid better on clean bark, so more of them survived and bred.
explanation_wrong.vi: Bướm nhạt ẩn tốt hơn trên vỏ cây sạch, nên nhiều con sống sót và sinh sản hơn.
> DOK 3 "chọn lý do đúng nhất": đoạn bốn chỉ nêu sự việc (bướm nhạt quay về), không nêu lý do; bé nối đoạn hai, ba (khéo ẩn thì sống sót) với nơi sống đổi. Ba lựa chọn sai bắt ba ý sai: cá thể tự đổi màu; hết tác nhân chọn lọc vẫn có màu thắng; cố gắng thì đổi. Câu hỏi hai câu, chín và bốn từ. Bốn lựa chọn giấy cắt khung tròn nền kem, cùng khúc thân cây. Hình câu hỏi app ẩn.

#### option q5_hidden
correct: true
label.en: Pale moths were harder to spot on clean bark
label.vi: Bướm nhạt khó bị thấy hơn trên vỏ cây sạch
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `mothWhy` khung tròn nền kem: khúc thân cây vỏ nhạt có địa y, một bướm nhạt gần như lẫn vào vỏ, một bướm sẫm nổi rõ. Bốn lựa chọn cùng khúc thân cây, cùng khung. Khác hình đoạn bốn (một khung tròn). Không mũi tên, không chữ.
image.alt.en: Pale moth hidden on pale bark, dark moth showing
image.alt.vi: Bướm nhạt ẩn trên vỏ nhạt, bướm sẫm lộ rõ

#### option q5_turned
correct: false
feedback.en: A moth keeps the same colour all its life. It cannot change it.
feedback.vi: Một con bướm giữ nguyên màu suốt đời. Nó không tự đổi màu được.
label.en: Dark moths turned pale in clean air
label.vi: Bướm sẫm tự chuyển sang màu nhạt khi không khí sạch
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng thân cây: cùng một con bướm hai lần, lần đầu sẫm, lần sau nhạt (cùng hoa văn cánh). Không mũi tên, không chữ.
image.alt.en: The same moth twice, first dark, then pale
image.alt.vi: Cùng một con bướm hai lần, lúc sẫm, lúc nhạt

#### option q5_stopped
correct: false
feedback.en: If birds stopped looking, neither colour would do better than the other.
feedback.vi: Nếu chim thôi tìm bướm, thì không màu nào có lợi hơn màu nào.
label.en: Birds stopped looking for moths
label.vi: Chim thôi tìm bướm để ăn
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng thân cây: một chú chim nhỏ quay lưng bay đi, trên vỏ cây hai bướm nhạt và sẫm. Không mũi tên, không chữ.
image.alt.en: A bird flying away from moths on bark
image.alt.vi: Chú chim bay đi khỏi những con bướm trên vỏ cây

#### option q5_tried
correct: false
feedback.en: Trying harder cannot change how easy a moth is to see.
feedback.vi: Cố gắng hơn không làm đổi việc con bướm dễ thấy hay khó thấy.
label.en: Pale moths tried harder to hide
label.vi: Bướm nhạt cố gắng ẩn nấp hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng thân cây: một bướm nhạt nép sát vào kẽ vỏ cây, cánh khép. Không mũi tên, không chữ.
image.alt.en: A pale moth squeezed into a crack in the bark
image.alt.vi: Bướm nhạt nép vào kẽ vỏ cây

### q6
id: 1e274921-fed9-4c68-a59a-36c17d859692
format: true_false
version: 1
dok: 3
misconception: fittest_means_strongest
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: In nature, only the biggest and strongest animals survive.
statement.vi: Trong tự nhiên, chỉ những con vật to nhất, khoẻ nhất mới sống sót.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Một con bọ hung tê giác (*Xylotrupes*, có ở Đông Nam Á và Việt Nam) đực to, sừng dài, đứng trên mặt gỗ, chụp gần, thấy cả con; không tay, không người, không hộp nuôi, không chữ. Commons CC0 hay CC BY (không CC BY-SA). Cảnh làm Na nghĩ "to khoẻ thế này mới sống được", không lộ đáp án. Từ khoá tìm ảnh (EN): rhinoceros beetle Xylotrupes on wood
image.alt.en: A big rhinoceros beetle with a long horn
image.alt.vi: Con bọ hung tê giác to có sừng dài
hint.en: Think about the small brown beetles on brown soil.
hint.vi: Em nghĩ tới những con bọ nâu nhỏ trên đất nâu.
explanation_correct.en: The best-suited survive, not always the strongest. A small, well-hidden animal can survive best.
explanation_correct.vi: Con thích nghi tốt nhất mới sống sót, không phải lúc nào cũng là con khoẻ nhất. Một con vật nhỏ, khéo ẩn mình có thể sống sót tốt nhất.
explanation_wrong.en: Na is not right. A small, hidden beetle can outlive a big, easy-to-see one.
explanation_wrong.vi: Na chưa đúng. Một con bọ nhỏ, khéo ẩn có thể sống lâu hơn một con to mà dễ thấy.
feedback_true.en: Being big and strong does not help if birds can spot you easily.
feedback_true.vi: To và khoẻ cũng chẳng giúp gì nếu chim dễ dàng nhìn thấy mình.
> DOK 3: bắt lỗi lời Na (ý sai `fittest_means_strongest`), áp cho con bọ to trong ảnh. `explanation_correct` đứng một mình (thẻ ôn), hai câu tám và bảy từ. Lời Na chín từ. "Bọ hung tê giác" là con vật quen với bé Việt Nam, đứng cạnh ví dụ ở nơi khác của bài (G5).
> [CẦN KIỂM] Bọ hung tê giác *Xylotrupes gideon* phân bố Đông Nam Á, có ở Việt Nam. Nguồn (chưa mở): Encyclopaedia Britannica, "Rhinoceros beetle"; Australian Museum, "Rhinoceros beetle".

## Câu hỏi mở

> Câu trả lời lại Câu hỏi lớn của chủ đề (capstone, DOK 3), dùng nguyên câu của `_topic.md`. Bé gộp mạch di truyền (bài 1: con hơi khác bố mẹ; bài 2: đặc điểm truyền từ bố mẹ) và mạch thích nghi (bài 3, 4: đặc điểm hợp nơi sống; bài 5: bằng chứng; bài 6: chọn lọc qua nhiều thế hệ). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: 016f7f5d-f734-4cee-9ea3-8098d01b3ef1
type: open_response
version: 1
dok: 3
prompt.en: Why do living things look like their parents, and how do they fit their homes?
prompt.vi: Vì sao con giống bố mẹ, và sinh vật hợp với nơi sống thế nào?
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung 5:2 (khung `open_response`) nền kem: ba cảnh nhỏ ngang hàng, không nối: trái hai bọ nâu lớn và bọ con nâu trên đất nâu; giữa một cây lá chóp dài dưới mưa và cây con giống nó; phải chim sẻ mỏ dày bố mẹ và chim non mỏ dày. Vẽ riêng đúng khung. Không người, không mũi tên, không chữ.
image.alt.en: Beetles, plants and finches, each with young like them
image.alt.vi: Bọ, cây và chim sẻ, mỗi loài có con giống mình
hints.1.en: Think about what young get from their parents.
hints.1.vi: Em nghĩ xem con non nhận được gì từ bố mẹ.
hints.2.en: Think about which young survive in a home, and why.
hints.2.vi: Em nghĩ xem ở một nơi sống, con non nào sống sót, và vì sao.
hints.3.en: Think about what happens over many generations.
hints.3.vi: Em nghĩ xem điều gì xảy ra qua rất nhiều thế hệ.
sample.en: Young inherit features from their parents, but each is a little different. The best-suited survive and have young. Over many generations, natural selection makes a group fit its home.
sample.vi: Con non thừa hưởng đặc điểm từ bố mẹ, nhưng mỗi con hơi khác. Những con thích nghi tốt nhất sống sót và sinh con. Qua rất nhiều thế hệ, chọn lọc tự nhiên làm cả nhóm hợp với nơi sống.
> Câu hỏi mười bốn từ (đúng Câu hỏi lớn); câu mẫu hai mươi chín từ (giới hạn bốn mươi), câu dài nhất mười hai từ. Câu mẫu dùng "inherit" (từ core bài 1 của người A, không in đậm ở đây).
> Ảnh hiện lần duy nhất trong lượt.

#### point open_parents
text.en: Features come from parents
text.vi: Đặc điểm đến từ bố mẹ
#### point open_differ
text.en: Each young is a little different
text.vi: Mỗi con non hơi khác nhau
#### point open_selection
text.en: Best-suited survive and breed
text.vi: Con hợp nhất sống sót, sinh con

## Từ vựng

> Bốn từ core (compete, natural selection, pass on, evolution) và một từ `extra` (best-suited). Cả năm in đậm một lần ở phần Đọc: `**compete**` (đoạn một), `**best-suited**`, `**pass on**`, `**natural selection**` (đoạn ba), `**evolution**` (đoạn năm). `evolve`, `generation`, `ancestor` (Scientist *Lịch sử Trái Đất* bài 7), `population`, `offspring` (Scientist *Vòng đời và sinh sản*), `survive` (Discoverer *Khủng long*), `species` (Discoverer *Bảo vệ thiên nhiên*) không lặp.

### compete
id: a384a601-d4b8-4190-9dd5-c0e605ef5bab
tier: core
term.en: compete
term.vi: cạnh tranh
example.en: Young plants compete for light, water and space.
example.vi: Cây non cạnh tranh nhau để giành ánh sáng, nước và chỗ mọc.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: Many baby sea turtles crawling across sand to the sea
image.alt.vi: Nhiều rùa biển con bò trên cát ra biển

### natural_selection
id: 98ca7a66-affb-4deb-b05e-6c376ae57884
tier: core
term.en: natural selection
term.vi: chọn lọc tự nhiên
example.en: Natural selection made brown beetles common on brown soil.
example.vi: Chọn lọc tự nhiên làm bọ nâu trở nên phổ biến trên đất nâu.
image.brief: Dùng lại hình `arrange_suit`.
image.alt.en: Brown beetles hidden on soil, green ones easy to see
image.alt.vi: Bọ nâu ẩn trên đất, bọ xanh dễ thấy

### pass_on
id: 6f0ea794-3a00-4ace-b30d-640adbe2faf7
tier: core
term.en: pass on
term.vi: truyền lại
example.en: Parents pass on their features to their young.
example.vi: Bố mẹ truyền lại đặc điểm của mình cho con.
image.brief: Dùng lại hình `arrange_pass`.
image.alt.en: Two brown beetles beside three brown young
image.alt.vi: Hai bọ nâu lớn bên ba bọ con màu nâu

### evolution
id: 7a6f2c47-198f-45f7-93f7-fdc3c141ac74
tier: core
term.en: evolution
term.vi: sự tiến hoá
example.en: Fossils and finch beaks are evidence of evolution.
example.vi: Hoá thạch và mỏ chim sẻ là bằng chứng của sự tiến hoá.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: Horse fossils in rock layers beside finches with different beaks
image.alt.vi: Hoá thạch ngựa trong lớp đá bên chim sẻ nhiều kiểu mỏ

### best_suited
id: 3ccd1e26-2fc4-468a-a3b5-49c8772d30ac
tier: extra
term.en: best-suited
term.vi: thích nghi tốt nhất
example.en: On brown soil, brown beetles are the best-suited.
example.vi: Trên đất nâu, bọ nâu là những con thích nghi tốt nhất.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A big green beetle shows; a small brown one hides
image.alt.vi: Bọ xanh to nổi bật, bọ nâu nhỏ ẩn mình
> Câu ví dụ EN tám, chín, tám, tám, tám từ. Ví dụ `pass_on` nói bố mẹ con vật nói chung, ảnh là bọ (không gia đình người). Khoá `pass_on`, `natural_selection`, `best_suited` là từ nhiều chữ, có gạch nối.

## Thưởng

### peppered_moth
id: 5bf2d115-f0bb-4842-a719-682b0001a55d
set: adaptations
rarity: rare
name.en: Peppered moth
name.vi: Bướm sâu đo bạch dương
tag.en: One species, two colours
tag.vi: Một loài, hai màu
fact.en: Its caterpillar looks just like a twig, so birds fly right past it!
fact.vi: Sâu non của nó trông y hệt một cành cây nhỏ, nên chim bay ngang qua mà không thấy!
image.brief: [hình vẽ] Giấy cắt style E (SK-109), thẻ vuông: hai con bướm sâu đo bạch dương (*Biston betularia*), một dạng nhạt lốm đốm, một dạng sẫm, đậu cạnh nhau trên một vỏ cây trung tính; khác hình đoạn bốn (bố cục vuông). Không tay, không ghim, không mũi tên, không chữ. Đã chọn bản vẽ giấy cắt: không ảnh CC0, CC BY nào có cả hai dạng trong một khung (ảnh CC BY chỉ một con mỗi ảnh, nhiều ảnh khác là CC BY-SA). Từ khoá tìm ảnh (EN): peppered moth Biston betularia typica carbonaria
image.alt.en: A pale and a dark peppered moth on bark
image.alt.vi: Bướm sâu đo bạch dương nhạt và sẫm trên vỏ cây
> [CẦN KIỂM] Sâu non bướm sâu đo bạch dương giống cành cây nhỏ, có thể đổi màu nâu hay xanh theo màu cành nó ăn. Nguồn (chưa mở): Natural History Museum (London), "Peppered moth"; Butterfly Conservation, "Peppered moth"; Eacock và cộng sự, *Communications Biology* 2019. **Thẻ `rare` của bài capstone** (cả chủ đề hai rare: `white_lion` bài 1 của người A và thẻ này). Bộ thẻ `adaptations` (người A chốt). `fact` không trùng chữ đoạn bốn (đoạn bốn nói con trưởng thành, thẻ nói sâu non).

## Ghi chú cho hoạ sĩ

- **Ảnh thật mới:** `read_p1` (rùa biển con bò ra biển), `q1` (quả bồ công anh), `q6` (bọ hung tê giác đứng trên mặt gỗ). Thẻ thưởng (bướm sâu đo bạch dương hai dạng) là **giấy cắt** vì không có ảnh hợp lệ. Không CC BY-SA, không ảnh AI, không rawpixel; không người, không tay, không chữ, không hộp mẫu, không ghim.
- **Luật riêng SK-109:** không cảnh săn có máu: chim chỉ bay qua hay nhìn xuống, không mổ, không ngậm bọ hay bướm; không xác; bọ xanh "vắng đi" thì vẽ ít hơn, không vẽ bọ chết. Không người, không gia đình người. Không "thang tiến hoá", không cây phát sinh.
- **Ảnh đúng khoa học (luật khung 10):** `read_p1` là rùa biển con vừa nở (không phải rùa cạn, rùa nuôi); `q6` là bọ hung tê giác thật (*Xylotrupes* hay họ hàng gần), không phải bọ kẹp kìm; thẻ thưởng đúng *Biston betularia*.
- **Mẫu giấy cắt của bài (đề xuất tên trong kit chủ đề):**
  - Một **dáng bọ cánh cứng chung** cho cả bài (đoạn hai, ba; ba `think`; sáu thẻ Chơi; bốn thẻ q2; thẻ q3; thí nghiệm dùng mảnh giấy, không phải bọ vẽ): thân bầu dục, sáu chân ngắn, hai màu xanh lá và nâu (nâu gần màu đất nền), không mặt cười.
  - `beetleSoil` (đoạn hai), `bigSmall` (đoạn ba: bọ xanh to, bọ nâu nhỏ), `mothBark` (đoạn bốn: hai khung vỏ nhạt và vỏ sẫm), `twoEvidence` (đoạn năm: vách đá có hoá thạch chân ngựa, ba chim sẻ ba kiểu mỏ; dáng chân ngựa theo `horseClues` của *Lịch sử Trái Đất* bài 7, dáng chim theo `beakThree` bài 5).
  - `beetleThink`: ba `think` khung tròn (cùng hai bọ nâu lớn; bọ con nâu; bọ con xanh; bọ con bốn màu).
  - `selectionRing`: hình nền Chơi `cycle` khung 5:6 (đất nâu, vòng sáu chỗ trống). `selectionCards`: sáu thẻ Chơi vuông (ổ trứng nở bọ con; năm bọ con xanh tới nâu; bọ nâu ẩn, bọ xanh lộ; chim bay qua, còn phần lớn bọ nâu; bố mẹ nâu và bọ con nâu; đàn gần toàn nâu).
  - `beetleTray`: ba hình Dự đoán khung tròn (khay đất nhìn từ trên, hai mươi mảnh giấy, khác tỉ lệ màu) và năm bước khung ngang (khay đất và đống giấy xé; hai đống giấy tô màu và hai bút sáp; giấy rải trên đất; còn mười mảnh, mảnh đã nhặt trong đĩa; từng cặp mảnh cùng màu, tỉ lệ để mờ). Đồ dùng không vẽ (icon chung theo `material_id`).
  - `beetleTimeline`: bốn thẻ q2 `order_item` vuông (mười hai bọ, tỉ lệ xanh nâu sáu sáu, bốn tám, hai mười, gần toàn nâu).
  - `wordFour`: bốn thẻ q3 (bóng chim trên bọ nâu ẩn và một bọ xanh; sâu và bướm; hạt đậu nảy mầm; ong trên hoa) và hình câu q3 (chim sẻ mỏ dày bên hạt to).
  - `selectFour`: bốn lựa chọn q4 (ba bướm sẫm trên vỏ đen; hai chim sẻ mỏ dày trên đất khô; chó giơ chân; cây non và cây cao) và hình câu q4.
  - `mothWhy`: bốn lựa chọn q5 cùng khúc thân cây vỏ nhạt và hình câu q5.
  - Câu hỏi mở: ba cảnh khung 5:2, vẽ riêng.
- **Không vẽ** mũi tên (app vẽ mũi tên vòng Chơi), chữ, số; không tay ở bước thí nghiệm.
- **Một kiểu hình mỗi câu, mỗi kệ:** sáu thẻ Chơi cùng giấy cắt; q2, q3, q4, q5 toàn giấy cắt (cả hình câu hỏi bị ẩn); q1, q6 một ảnh thật; w2 mượn bốn lựa chọn giấy cắt cùng bài nguồn.
- **Chuỗi cùng cảnh (luật khung 8):** ba `think` cùng hai bọ lớn; ba hình Dự đoán cùng khay; bốn thẻ q2 cùng mảng đất, cùng số bọ; bốn lựa chọn q5 cùng khúc thân cây.
- **Số hình cần làm:** ảnh thật mới ba, thêm thẻ thưởng (ảnh hoặc giấy cắt); hình giấy cắt mới khoảng bốn mươi (đoạn hai tới năm; ba `think`; hình nền và sáu thẻ Chơi; ba Dự đoán, năm bước; bốn thẻ q2; hình câu và bốn thẻ q3; hình câu và bốn lựa chọn q4; hình câu và bốn lựa chọn q5; câu hỏi mở). Mượn: w1 (bài 5 `read_p3`), w2 (*Lịch sử Trái Đất* bài 7 `q4` và bốn lựa chọn), w3 (*Vòng đời* bài 8 `read_p1`).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, từ `compete` | 2 |
| `read_p2` | đoạn hai, hình câu q2 (ẩn) | 2 |
| `read_p3` | đoạn ba, từ `best_suited` | 2 |
| `read_p5` | đoạn năm, từ `evolution` | 2 |
| `arrange_suit` | thẻ Chơi, từ `natural_selection` | 2 |
| `arrange_pass` | thẻ Chơi, từ `pass_on` | 2 |
| `exp_pred_brown`, `exp_pred_green`, `exp_pred_same` | Dự đoán, Quan sát | 2 mỗi ảnh |
| còn lại | một chỗ | 1 |

- Ảnh mượn từ bài khác tính một chỗ ở bài này (luật 7 đếm trong một bài). Bài 5 `read_p3` thành hai chỗ ở bài 5 và một ở bài này; *Lịch sử Trái Đất* bài 7 `q4_toes` đã hai chỗ ở bài ấy (lựa chọn q4, từ `hoof`), thêm một ở đây.
- Trong lượt, ảnh hiện: w1, bốn lựa chọn w2, w3 (mượn), `q1`, bốn thẻ q2, bốn thẻ q3, bốn lựa chọn q4, bốn lựa chọn q5, `q6`, câu hỏi mở. Không ảnh nào hiện hai lần. Thẻ Chơi không trùng ảnh lựa chọn, thẻ nào (`option_and_card` 0).

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` ×2 (w1 ôn `di-truyen-va-thich-nghi/mo-chim-tren-dao`, w3 ôn `vong-doi-va-sinh-san/loai-de-it`), `single_choice` (w2 ôn `lich-su-trai-dat-va-su-song/sinh-vat-thay-doi-qua-thoi-gian`, bốn lựa chọn mượn hình q4 bài ấy). Đọc: `read_passage` (năm đoạn, `stop.after: 2`, ba `think`, không `fact`, năm từ in đậm: `**compete**`, `**best-suited**`, `**pass on**`, `**natural selection**`, `**evolution**`), `word_list` (bốn core). Chơi: `arrange_board` `cycle` (sáu ô, `fixed: arrange_s1`, có `background_image`). **Thí nghiệm** `home_experiment` (bốn đồ dùng, ba Dự đoán, năm bước, ba Quan sát, `minutes: 15`). Quiz: `true_false` ×2 (q6 lời Na), `order_sequence` (bốn thẻ), `fill_blank_bank` (bốn thẻ), `multi_choice` (bốn lựa chọn, hai đúng), `single_choice`. DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (ba gợi ý, ba ý). Thưởng: `peppered_moth` (`rare`, bộ `adaptations`).
- **Capstone:** khối `06-thich-nghi-tot-thi-song-sot` ở `_topic.md` nên là `thinking_tool: feedback_loop`, `play: arrange_board/cycle`, `q5: single_choice`, `q6: true_false`, `tier: 4`, `capstone: true`; đề xuất ở ticket cho người A.
- **Khoá từ vựng nhiều chữ:** `natural_selection` (term "natural selection"), `pass_on` ("pass on"), `best_suited` ("best-suited", có gạch nối). In đậm đúng dạng term.
- **Recall và ảnh mượn:** w1 trỏ bài 5 (cần id trước), w2 trỏ `lich-su-trai-dat-va-su-song/sinh-vat-thay-doi-qua-thoi-gian` (đã có id), w3 trỏ `vong-doi-va-sinh-san/loai-de-it` (đã có id). Chạy `ids` theo thứ tự `_topic.md` → bài 1 → 6.
- **Tham chiếu:** `misconception: fittest_means_strongest` (q6) → `_topic.md` (B đã thêm).
- **Thí nghiệm:** bốn đồ dùng, đều trong `material_ids`; không chữ cấm (đã rà: không "knife", "scissors", "fire"; "Tear" xé tay). Bước dài nhất (bước ba, cả `adult`) hai mươi từ; giải thích bốn mươi bốn từ.
- **`play_message_long`:** mọi `feedback`, `messages` đếm tay dưới bảy mươi tám ký tự EN, một trăm ký tự VI; dài nhất `arrange_survive` (sáu mươi lăm EN), `messages.done.vi` (khoảng bảy mươi ba VI).
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 47 · 41 · 40 · 43 · 43 = 214; câu Dừng lại nghĩ hai câu sáu và chín từ; câu hỏi mở mười bốn; câu mẫu hai mươi chín. Câu EN dài nhất mười lăm từ (câu đầu đoạn một, ý chính một). Ký tự đoạn ba EN khoảng 260, VI khoảng 264, nhờ máy đếm.
- **Giọng đọc:** VI không chữ số; nghe thử "chọn lọc tự nhiên", "tiến hoá", "bướm sâu đo bạch dương", "bọ hung tê giác", "bồ công anh". EN nghe thử "best-suited", "natural selection", "peppered moth", "hatchlings".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** compete, hatchling, dandelion, beetle, best-suited, natural selection, pass on, peppered moth, bark, soot (chỉ ở nhãn "sooty"), evolution, evolve, species, fossil, rhinoceros beetle, metamorphosis, germination, pollination, crayon.
