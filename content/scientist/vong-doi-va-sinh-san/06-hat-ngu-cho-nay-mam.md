---
id: e2522f79-bf74-4be9-b1e0-d6e84cd319d3
topic: vong-doi-va-sinh-san
slug: hat-ngu-cho-nay-mam
order: 6
stage: core
est_minutes: 14
sensitive: false
archived: false
ai_draft: true
thinking_tool: causal_chain
---

## Tiêu đề
en: Seeds that wait to grow
vi: Hạt ngủ chờ ngày nảy mầm
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (bài 6).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-106, ngày 04/12/2026 (người B, soạn bài 5–8). Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can explain how a dry seed stays alive, and what wakes it up.
vi: Em giải thích được hạt khô vẫn sống thế nào, và điều gì đánh thức hạt.
> Stage `core`. Góc Scientist (`_topic.md` Danh sách bài, thay "Ngân hàng hạt giống" vì G2, G3): giữ ý sinh học của lesson Oak, hạt sống được rất lâu và vì sao; ngân hàng hạt chỉ là **một câu ví dụ** ở đoạn năm và một câu q5. Từ cụ thể tới trừu tượng: bên trong hạt có gì → hạt khô vẫn sống nhưng ngủ → mỗi loại hạt chờ một tín hiệu → nước, hơi ấm, không khí đánh thức hạt.
> G4: Explorer *Cây quanh em* bài 1 đã dạy "rễ mọc xuống, chồi mọc lên" (`seed`, `root`, `shoot`, `soil` core); Explorer *Lớn lên* bài 5 có `seedling`; Discoverer *Cây sống thế nào?* bài 4 làm thí nghiệm "cây thiếu một thứ thì sao" (cây đã mọc, không phải hạt); bài 7 dạy hạt đi xa. Bài này không dạy lại: điều mới là phôi, vỏ hạt, kho thức ăn, trạng thái ngủ, tín hiệu đánh thức, thứ tự nảy mầm (hút nước, trương, nứt vỏ, rễ trước chồi sau).
> Thí nghiệm "Wake up a bean" là thí nghiệm của bài này (quan sát hạt nảy mầm, ticket cho phép "gieo hạt, quan sát được"). Không nuôi, bắt con vật.
> G5: ví dụ chung (sa mạc nở hoa, cây vùng lạnh, hạt sen cổ, ngân hàng hạt); không nêu tên nước.

## Ý chính
1.en: A seed holds a tiny plant, a food store and a tough coat.
1.vi: Trong hạt có một cây tí hon, một kho thức ăn và một lớp vỏ cứng.
2.en: A dry seed is alive but asleep, and it uses little food.
2.vi: Hạt khô vẫn sống nhưng đang ngủ, và dùng rất ít thức ăn.
3.en: Water, warmth and air wake a seed, and it starts to grow.
3.vi: Nước, hơi ấm và không khí đánh thức hạt, rồi hạt bắt đầu lớn.
> Từ cụ thể tới trừu tượng: bên trong hạt → hạt ngủ → điều đánh thức. Câu EN mười hai, mười một, mười hai từ; không thuật ngữ trong ý chính (K8; `dormant`, `germinate` chỉ ở đoạn đọc và từ vựng).
> K1–K16 (SK-143, 08/12): bậc viết lại chữ (nặng trượt K1, K3, K4, K8 ở lời đọc cũ; giữ thứ tự đoạn, Chơi, thí nghiệm, ảnh); trước trượt 9/16 (K1, K3, K4, K5, K8, K10, K11, K13, K16) → sau 0/16 (đếm tay); K14 = 4 (embryo, seed coat, dormant, germinate; nhóm dưới dùng không in đậm: seed, root, shoot, soil; "seed bank" bỏ khỏi chữ).
> Soát K5, K8, K10, K13: K5 câu hỏi trục + câu hỏi đầu đoạn ba và năm, từ nối "But", "First", "Then", "So"; K8 ba ý không thuật ngữ; K10 mỗi câu Quiz có dòng "dựa trên đoạn n" hoặc thí nghiệm; K13 giải thích có "so"/"because"/so sánh trẻ ngủ.
> Ghép ý chính với **câu đầu** đoạn đọc (đếm tay, dev chạy `validate --key-points`): ý một ↔ đoạn một ("A dry bean looks hard, but it holds a tiny plant.": hold, tiny, plant = 3); ý hai ↔ đoạn hai ("A dry seed in a bag does not look alive.": dry, seed, alive = 3); ý ba ↔ đoạn bốn ("You can wake a dry seed with water, warmth and air.": water, warmth, air, wake, seed = 5). SK-143 vòng 3 (tester: ý hai hoà ô 2 và ô 4): ý hai bỏ "until it gets water" (trùng đoạn bốn) và thêm "uses little food" (ý của đoạn hai); nay đoạn hai chung dry, seed, alive = 3, đoạn bốn chung chỉ dry, seed = 2. Ý EN mười hai từ. Bảng [1, 2, 4] giữ nguyên.

## Khởi động

> Hai câu `true_false`, một Đúng một Sai, DOK một. w1 ôn bài 5 (hạt hình thành khi phấn kết hợp với noãn; nền cho đoạn một "phôi"), w2 ôn Discoverer *Cây sống thế nào?* bài 7 (hạt đi xa khỏi cây mẹ; nền cho đoạn ba). Giãn cách: bài 5 khoảng một ngày; bài Discoverer ôn dài hạn.

### w1
id: a33939ce-4466-42ca-8fa6-ce6cc9afca41
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: vong-doi-va-sinh-san/hat-hay-canh
prompt.en: A seed forms when pollen joins an ovule.
prompt.vi: Hạt hình thành khi phấn kết hợp với noãn.
image.brief: Dùng lại hình `arrange_pollinate` ở bài `vong-doi-va-sinh-san/hat-hay-canh`.
image.alt.en: Yellow pollen on the tip in a flower's middle
image.alt.vi: Phấn vàng trên chóp ở giữa bông hoa
answer: true
hint.en: Think about what happens after pollen lands on the stigma.
hint.vi: Em nghĩ xem điều gì xảy ra sau khi phấn rơi lên đầu nhuỵ.
explanation_correct.en: Yes. The joined ovule grows into a seed, so seeds start with pollen.
explanation_correct.vi: Đúng rồi. Noãn kết hợp với phấn lớn thành hạt, nên hạt bắt đầu từ phấn hoa.
explanation_wrong.en: It is true. When pollen joins an ovule, the ovule becomes a seed.
explanation_wrong.vi: Câu này đúng. Khi phấn kết hợp với noãn, noãn thành hạt.
feedback_false.en: Pollen joins an ovule, and that ovule becomes a seed.
feedback_false.vi: Phấn kết hợp với một noãn, và noãn đó thành hạt.
> Hình mượn thẻ Chơi bài 5 (một chỗ ở bài 5); alt không gọi tên đáp án.

### w2
id: 657c750e-16a0-48e5-a381-b4abd2d1dc92
format: true_false
version: 2
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-song-the-nao/hat-di-xa
prompt.en: Wind cannot carry seeds away from their parent plant.
prompt.vi: Gió không thể mang hạt đi xa khỏi cây mẹ.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung ngang: một cây bồ công anh có quả cầu lông trắng bên trái, nhiều hạt có túm lông bay theo gió sang phải trên nền trời xanh nhạt, rơi xuống những chỗ đất xa. Không mũi tên, không chữ, không người. Từ khoá tìm ảnh (EN): dandelion seeds blowing away in wind illustration
image.alt.en: Fluffy dandelion seeds drifting away on the wind
image.alt.vi: Hạt bồ công anh có lông bay theo gió
answer: false
hint.en: Think about the white puff of a dandelion.
hint.vi: Em nghĩ tới quả cầu lông trắng của bồ công anh.
explanation_correct.en: Right. Wind carries light seeds far away, so they find new space.
explanation_correct.vi: Đúng vậy. Gió mang những hạt nhẹ đi thật xa, nên hạt tìm được chỗ mới.
explanation_wrong.en: It is false. Light seeds, like a dandelion's, float far on the wind.
explanation_wrong.vi: Câu này sai. Hạt nhẹ, như hạt bồ công anh, bay thật xa theo gió.
feedback_true.en: Under the parent, a seedling gets little light and space. So seeds travel.
feedback_true.vi: Dưới gốc cây mẹ, cây con có ít ánh sáng và chỗ. Vì thế hạt đi xa.
> Đáp án Sai: `explanation_correct` đứng một mình (thẻ ôn). SK-143: bỏ "always" (K11: chữ tuyệt đối lộ đáp án), đổi sang câu phủ định về gió; `version` 1 → 2 (câu đổi chữ và hướng hỏi; cùng ý "hạt đi xa").

## Đọc

> Câu hỏi trục: How can a dry seed wait for years, then grow? · Hạt khô làm sao chờ được nhiều năm rồi mới mọc?
> Viết lại 08/12 (SK-143, content-editor F, nháp AI), đếm tay: năm đoạn, 210 từ EN (40 · 45 · 43 · 37 · 45); câu EN dài nhất 12 từ; ký tự EN (bỏ `**`) 191 · 210 · 230 · 191 · 244; ký tự VI 193 · 209 · 214 · 173 · 243. **Đoạn > 230: EN đoạn năm 244, VI đoạn năm 243; EN đoạn ba 230 (đúng ngưỡng); không đoạn nào > 245.**
> Mạch: hạt đậu khô trông như hòn sỏi nhưng chứa một cây tí hon (đoạn một) → hạt khô có sống không: vẫn sống, như đứa trẻ ngủ say (hai) → hạt ngủ chờ gì (ba) → nước, hơi ấm, không khí đánh thức hạt, rễ trước chồi sau (bốn) → hạt sen một nghìn ba trăm năm chờ được vì sự sống gần như dừng (năm, trả lời câu hỏi trục).
> Dừng lại nghĩ sau đoạn hai: hạt sa mạc đã chờ nhiều năm, rồi mưa lớn; đoạn ba trả lời ("What does a sleeping seed wait for?"). Không chấm (D6).
> Từ in đậm: embryo, seed coat (đoạn một), dormant (đoạn hai), germinate (đoạn bốn), mỗi từ đứng sau câu tả (K3). `seed`, `root`, `shoot`, `soil` là từ Explorer, không in đậm. Chữ "seed banks" bỏ khỏi đoạn năm (thành "cold, dry rooms").
> Hình: ba ảnh thật (các loại hạt khô; sa mạc nở hoa; gương sen và hạt sen) và hai hình giấy cắt (mặt cắt hạt đậu; hạt đang nảy mầm).

### read
id: d57d126a-45ee-45d6-96bd-a4ff0a8a9f83
type: read_passage
version: 1
stop.after: 2
stop.question.en: A desert seed has waited for years. Then heavy rain falls. What happens?
stop.question.vi: Một hạt ở sa mạc đã chờ nhiều năm. Rồi trời mưa lớn. Chuyện gì xảy ra?

#### paragraph read_p1
text.en: A dry bean looks hard, but it holds a tiny plant. We call it the **embryo**. Beside it is a food store that feeds it later. A tough coat keeps everything safe and dry. That coat is the **seed coat**.
text.vi: Hạt đậu khô trông cứng, nhưng bên trong có một cây tí hon. Ta gọi nó là phôi. Cạnh phôi là kho thức ăn, để nuôi phôi về sau. Một lớp vỏ cứng giữ mọi thứ an toàn và khô ráo. Lớp vỏ ấy là vỏ hạt.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), mẫu `seedInside` khung ngang: một hạt đậu to bổ đôi theo chiều dọc: vỏ hạt nâu mỏng bao ngoài, hai nửa kho thức ăn màu kem vàng chiếm gần hết, một phôi nhỏ màu xanh nhạt ở mép có rễ đầu tiên nhọn và chồi hai lá non xíu. Không mũi tên, không chữ, không số, không nhãn. Từ khoá tìm ảnh (EN): bean seed cross section embryo cotyledon seed coat diagram
image.alt.en: A split bean showing its coat, food store and embryo
image.alt.vi: Hạt đậu bổ đôi thấy vỏ, kho thức ăn và phôi
> [CẦN KIỂM] Hạt gồm phôi (có rễ mầm, chồi mầm, lá mầm), chất dự trữ (ở lá mầm hay nội nhũ) và vỏ hạt bảo vệ. Ở hạt đậu, chất dự trữ nằm trong hai lá mầm. Nguồn (chưa mở): Encyclopaedia Britannica, "Seed", "Germination"; Royal Botanic Gardens Kew, "Seed structure" (Millennium Seed Bank). Chữ cho trẻ gọi chung "food store", không tách lá mầm và nội nhũ. Thuật ngữ VI "phôi", "vỏ hạt"; người duyệt chốt.

#### paragraph read_p2
text.en: A dry seed in a bag does not look alive. But it is, like a child fast asleep. It holds very little water, so its life almost stops. It uses so little food that it can wait for years. We say the seed is **dormant**.
text.vi: Hạt khô trong túi trông không còn sống. Nhưng nó vẫn sống, như đứa trẻ đang ngủ say. Hạt chứa rất ít nước, nên sự sống gần như dừng lại. Hạt dùng ít thức ăn đến mức chờ được nhiều năm. Ta nói hạt đang ngủ.
image.brief: [ảnh] Nhiều loại hạt khô xếp cạnh nhau trên nền trơn, chụp từ trên xuống (ảnh đã chọn: CSIRO, có cả hạt đậu tách đôi). Commons CC0 hay CC BY (không CC BY-SA); không tay, không bao bì, không nhãn, không chữ. Khác ảnh câu q6 (một đống đậu xanh). Từ khoá tìm ảnh (EN): assorted dry seeds top view
image.alt.en: Many kinds of dry seeds laid out side by side
image.alt.vi: Nhiều loại hạt khô xếp cạnh nhau
> [CẦN KIỂM] Hạt chín khô thường chỉ còn khoảng năm tới mười lăm phần trăm nước; hô hấp và trao đổi chất giảm rất thấp; hạt "ngủ" (dormant) theo nghĩa rộng là sống mà chưa nảy mầm. Nhà thực vật học tách "ngủ" (có điều kiện vẫn chưa nảy mầm) với "nghỉ" (chỉ thiếu nước); chữ cho trẻ gộp làm một. Nguồn (chưa mở): Royal Botanic Gardens Kew, "Seed dormancy"; Encyclopaedia Britannica, "Dormancy"; Baskin & Baskin, *Seeds* (sách chuyên khảo). Bài này bác ý sai `dry_seeds_are_dead` (câu q6) cùng thí nghiệm.
> [CẦN KIỂM] So sánh mới (K4): "hạt khô vẫn sống như đứa trẻ đang ngủ say" cho "sự sống gần như dừng": đúng ở điểm "nhìn bên ngoài thì không động đậy, bên trong vẫn sống"; khác ở chỗ hạt ngủ gần như không trao đổi chất, trẻ ngủ vẫn thở, tim vẫn đập, và hạt ngủ được hàng năm (nói ở câu sau). Hướng sửa nếu người duyệt thấy lệch: "hạt khô như một cái điện thoại tắt màn hình, vẫn còn pin".
> K15 đoạn hai: sự kiện mới 3 (hạt khô vẫn sống; ít nước nên sự sống gần như dừng; dùng ít thức ăn nên chờ được nhiều năm), câu đỡ 2 (câu mở "does not look alive", câu đặt tên `dormant`). Bỏ "months, or even years" (K16: không số).

#### think read_think_sprout
label.en: It soaks up water and sprouts
label.vi: Hạt hút nước và nảy mầm
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung tròn nền kem: mặt cắt cát vàng ẩm, một hạt nứt vỏ có rễ trắng xuống và chồi xanh nhô lên khỏi cát, vài vệt mưa phía trên. Ba lựa chọn Dừng lại nghĩ cùng khung tròn, cùng lớp cát, cùng hạt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): seed sprouting in wet sand illustration
image.alt.en: A seed sprouting in damp sand after rain
image.alt.vi: Hạt nảy mầm trong cát ẩm sau mưa

#### think read_think_sleep
label.en: It stays asleep forever
label.vi: Hạt ngủ mãi mãi
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung tròn, cùng lớp cát: hạt vẫn nguyên vẹn, nằm yên dưới cát ướt, không có rễ, không có chồi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): unchanged seed in wet sand illustration
image.alt.en: The seed lying unchanged in the wet sand
image.alt.vi: Hạt nằm nguyên trong cát ướt

#### think read_think_rot
label.en: It rots away at once
label.vi: Hạt thối rữa ngay
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung tròn, cùng lớp cát: hạt sẫm màu, vỡ vụn thành mảnh nhỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): crumbling dark seed in sand illustration
image.alt.en: A dark seed crumbling into bits in the sand
image.alt.vi: Hạt sẫm màu vỡ vụn trong cát
> Ba hình là kết quả, không chấm; đoạn ba trả lời. Câu hỏi ba câu, bảy, bốn, hai từ; lựa chọn dài nhất sáu từ.

#### paragraph read_p3
text.en: What does a sleeping seed wait for? Each kind waits for its own signal. In a desert, seeds lie in the sand until heavy rain falls. Then flowers cover the ground within weeks. Some tree seeds first wait through a long, cold winter.
text.vi: Hạt đang ngủ chờ điều gì? Mỗi loại hạt chờ một tín hiệu riêng. Ở sa mạc, hạt nằm trong cát tới khi có mưa lớn. Rồi chỉ vài tuần sau, hoa phủ kín mặt đất. Hạt của vài loài cây còn phải qua một mùa đông dài lạnh giá.
image.brief: [ảnh] Sa mạc nở hoa sau mưa: một thung lũng khô có thảm hoa vàng trải rộng trên nền đất cát, núi trơ ở xa (ảnh đã chọn: Thung lũng Chết, CC BY 4.0, chỉ có hoa vàng, không có hoa tím). Không người, không đường, không xe, không biển tên, không chữ. **Khác** ảnh thẻ thưởng (cúc Na-ma-qua-len). Từ khoá tìm ảnh (EN): Death Valley superbloom NPS wildflowers desert
image.alt.en: Yellow flowers carpeting a dry desert valley
image.alt.vi: Thảm hoa vàng phủ thung lũng sa mạc khô
> [CẦN KIỂM] (1) Nhiều cây một năm ở sa mạc có hạt nằm trong đất nhiều năm, chỉ nảy mầm sau một trận mưa đủ lớn; hoa nở rộ trong vài tuần (ví dụ "superbloom" ở Thung lũng Chết, năm 2005, 2016). (2) Hạt nhiều cây vùng ôn đới (táo, phong, sồi đỏ) cần một thời gian lạnh ẩm (phân tầng lạnh) mới nảy mầm. Nguồn (chưa mở): National Park Service, "Death Valley wildflowers"; Royal Botanic Gardens Kew, "Seed dormancy"; Encyclopaedia Britannica, "Stratification". Chữ cho trẻ không nêu tên nơi, tên loài.

#### paragraph read_p4
text.en: You can wake a dry seed with water, warmth and air. First the seed soaks up water, swells and splits its coat. Then the root grows down before the shoot grows up. We say the seed **germinates**.
text.vi: Em có thể đánh thức một hạt khô bằng nước, hơi ấm và không khí. Trước hết hạt hút nước, trương lên và nứt vỏ. Rồi rễ mọc xuống trước khi chồi mọc lên. Ta nói hạt nảy mầm.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), mẫu `germBean` khung ngang: mặt cắt đất nâu ẩm có vài giọt nước xanh; một hạt đậu đã trương to, vỏ nâu nứt toác; một rễ trắng dài mọc xuống có vài rễ con; một chồi xanh cong nhô lên gần mặt đất. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): germinating bean root down shoot up cross section illustration
image.alt.en: A swollen bean with a split coat, root and shoot
image.alt.vi: Hạt đậu trương to, vỏ nứt, có rễ và chồi
> [CẦN KIỂM] Hạt nảy mầm cần nước, nhiệt độ thích hợp và ô-xy; phần lớn hạt không cần ánh sáng (một số loài như xà lách cần). Hạt hút nước (trương), vỏ nứt, rễ mầm nhú ra trước, rồi chồi mầm; cây con dùng chất dự trữ tới khi lá xanh tự làm thức ăn. Nguồn (chưa mở): Encyclopaedia Britannica, "Germination"; Royal Horticultural Society, "Seed sowing: germination"; BBC Bitesize KS2, "What do seeds need to germinate?" (chỉ đọc đối chiếu). Chữ cho trẻ nói "air", không nói "oxygen".

#### paragraph read_p5
text.en: How long can a sleeping seed wait? A lotus seed about thirteen hundred years old was planted. It grew! Scientists keep seeds asleep in cold, dry rooms. So a dry seed waits because its life almost stops.
text.vi: Hạt đang ngủ chờ được bao lâu? Một hạt sen khoảng một nghìn ba trăm năm tuổi đã được gieo. Nó mọc lên! Nhà khoa học giữ hạt ngủ trong phòng lạnh, khô. Vậy hạt khô chờ được vì sự sống gần như dừng.
image.brief: [ảnh] Một gương sen khô màu nâu có hạt sen tròn nằm trong các lỗ, vài hạt sen khô rời bên cạnh, trên nền trơn hay nền gỗ. Cắt khung 2:1 để dùng chung cho câu hỏi mở 5:2. Commons CC0 hay CC BY (không CC BY-SA); không tay, không chữ, không bao bì. Từ khoá tìm ảnh (EN): dried lotus seed pod with seeds
image.alt.en: A dry lotus seed head with round seeds inside
image.alt.vi: Gương sen khô có hạt sen tròn bên trong
> [CẦN KIỂM] (1) Hạt sen (*Nelumbo nucifera*) lấy từ lòng hồ khô ở đông bắc Trung Quốc, định tuổi các-bon khoảng một nghìn hai trăm tám mươi tám năm, đã nảy mầm (Shen-Miller và cộng sự, 1995, *American Journal of Botany*). (2) Ngân hàng hạt giống làm khô hạt rồi giữ ở khoảng âm hai mươi độ C; ví dụ Ngân hàng hạt Thiên niên kỷ (Kew), Kho hạt toàn cầu Svalbard. Nguồn (chưa mở): Shen-Miller et al. (1995), "Exceptional seed longevity and robust growth: ancient sacred lotus from China"; Royal Botanic Gardens Kew, "Millennium Seed Bank"; Crop Trust, "Svalbard Global Seed Vault". Chữ cho trẻ không nêu tên nước, tên kho (G2, G3: ngân hàng hạt chỉ là một ví dụ). "Thirteen hundred" là làm tròn của khoảng một nghìn hai trăm tám mươi tám.
> Vòng 2 (08/12): bỏ câu so sánh "thirteen times a long human life" để đoạn năm chỉ còn một con số (K16; "thirteen hundred"). K15 đoạn năm: sự kiện mới 3 (hạt sen một nghìn ba trăm năm mọc được; nhà khoa học giữ hạt trong phòng lạnh, khô; vì sự sống gần như dừng nên chờ được), câu đỡ 2 (câu hỏi, "It grew!"). Đoạn cuối trả lời câu hỏi trục. Ý "ngân hàng hạt giống" chỉ còn là "phòng lạnh, khô" (G2, G3).

### new_words
id: 43151ce7-e412-4eb6-bcc4-be747b4edf28
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: embryo, seed_coat, dormant, germinate

## Chơi

> Chuỗi `arrange_board` / `row` (khớp `thinking_tool: causal_chain`): một hạt ngủ thức dậy thế nào. Năm ô, **không ô mốc**, bé đặt cả năm thẻ: hạt khô nằm ngủ, gần như không tiêu thức ăn → mưa thấm vào, hạt trương lên → vỏ hạt nứt ra → rễ nhú ra và mọc xuống → chồi mọc lên nhờ kho thức ăn. Chế độ `check_all`.
> Bậc 2 (cột Scientist bảng SK-081: `row` không mốc). Mỗi nhãn nói rõ điều cần có trước (hạt đã trương thì vỏ mới nứt; rễ ra trước chồi theo đoạn bốn), nên chỉ có một thứ tự đúng. Năm thẻ bé đặt nằm trong `arrange_card_count`.
> Năm thẻ vuông giấy cắt cùng mẫu `germBean` (một kiểu hình). Không trùng câu Quiz: q2 gọi tên "nảy mầm", q4 hỏi hạt cần gì, không hỏi lại chuỗi này. Explorer *Cây quanh em* bài 1 dạy "rễ xuống, chồi lên"; chuỗi này thêm chặng ngủ, hút nước, nứt vỏ (G4).
> Kề nhau: bài 5 `cycle`, bài 7 `cycle`.

### arrange
id: 735dca8f-22ab-49a3-ae71-0bae4bc4ce6a
type: arrange_board
version: 1
layout: row
prompt.en: How does a dormant seed wake up and grow? Put the steps in order.
prompt.vi: Hạt đang ngủ thức dậy và lớn lên thế nào? Em xếp các bước theo thứ tự nhé.
messages.start.en: The seed is dry and resting. What has to happen first?
messages.start.vi: Hạt đang khô và nằm nghỉ. Điều gì phải xảy ra trước tiên?
messages.done.en: Yes! It rests, soaks, splits, sends a root down, then a shoot up.
messages.done.vi: Đúng rồi! Hạt ngủ, hút nước, nứt vỏ, ra rễ xuống, rồi ra chồi lên.

#### slot arrange_s1
answer: arrange_rest

#### slot arrange_s2
answer: arrange_soak

#### slot arrange_s3
answer: arrange_split

#### slot arrange_s4
answer: arrange_root

#### slot arrange_s5
answer: arrange_shoot

#### card arrange_split
label.en: The seed coat splits open
label.vi: Vỏ hạt nứt ra
image.brief: [hình vẽ] Giấy cắt style E (SK-106), thẻ vuông mẫu `germBean`: phóng vào hạt đậu đã trương trong đất ẩm, vỏ nâu nứt một đường, thấy phần kem bên trong, chưa có rễ. Năm thẻ cùng hạt, cùng đất, mỗi thẻ một chặng. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): bean seed coat splitting illustration
image.alt.en: A swollen bean with a crack in its coat
image.alt.vi: Hạt đậu trương có vết nứt trên vỏ
feedback.en: A seed coat only splits once the seed has swollen with water.
feedback.vi: Vỏ hạt chỉ nứt khi hạt đã hút nước trương lên.

#### card arrange_shoot
label.en: A shoot grows up, fed by the food store
label.vi: Chồi mọc lên nhờ kho thức ăn
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng thẻ: rễ trắng dài trong đất, chồi xanh cong vừa nhô khỏi mặt đất, hạt đã teo bớt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): bean shoot emerging from soil illustration
image.alt.en: A green shoot pushing up out of the soil
image.alt.vi: Chồi xanh nhô lên khỏi mặt đất
feedback.en: In a bean, the root comes out before the shoot.
feedback.vi: Ở hạt đậu, rễ ra trước chồi.

#### card arrange_rest
label.en: A dry seed rests
label.vi: Hạt khô nằm ngủ
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng thẻ: hạt đậu nhỏ, nhăn, khô nằm trong đất nâu khô nứt nhẹ, không có giọt nước. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dry wrinkled bean in dry soil illustration
image.alt.en: A small, dry, wrinkled bean in dry soil
image.alt.vi: Hạt đậu nhỏ, khô, nhăn trong đất khô
feedback.en: This is where it all starts: the seed waits, dry and resting.
feedback.vi: Mọi thứ bắt đầu từ đây: hạt khô, nằm chờ.

#### card arrange_root
label.en: A root pushes out and grows down
label.vi: Rễ nhú ra và mọc xuống
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng thẻ: hạt nứt vỏ, một rễ trắng nhọn mọc thẳng xuống đất ẩm, chưa có chồi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): first root growing down from bean illustration
image.alt.en: A white root growing down from a split bean
image.alt.vi: Rễ trắng mọc xuống từ hạt đậu nứt vỏ
feedback.en: The root needs a way out. What must open first?
feedback.vi: Rễ cần lối ra. Cái gì phải mở ra trước?

#### card arrange_soak
label.en: Rain soaks in, and the seed swells
label.vi: Mưa thấm vào, hạt trương lên
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng thẻ: đất ẩm sẫm màu có vài giọt nước xanh, hạt đậu căng tròn, to hơn, vỏ còn nguyên. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): swollen bean in wet soil illustration
image.alt.en: A plump bean in damp soil with water drops
image.alt.vi: Hạt đậu căng tròn trong đất ẩm có giọt nước
feedback.en: The seed was dry before. Water is what wakes it.
feedback.vi: Trước đó hạt còn khô. Nước là thứ đánh thức hạt.
> Thẻ trong file không theo thứ tự đúng. `feedback` nói điều xảy ra trước, không nói ô số mấy. `prompt` mười ba từ (hai câu), `start` mười một từ (hai câu), `done` mười ba từ; `feedback` dài nhất mười hai từ.

## Thí nghiệm

> Thí nghiệm "Wake up a bean" · "Đánh thức hạt đậu": hai đĩa, mỗi đĩa một tờ giấy ăn gấp đôi và năm hạt đậu xanh khô; một tờ giữ ẩm, một tờ để khô; ba ngày. Hạt trên giấy ẩm nảy mầm, hạt trên giấy khô vẫn ngủ. Nối thẳng đoạn hai, bốn, Dừng lại nghĩ, câu q4, q6 (hạt khô vẫn sống; không cần đất). Hoạt động phổ biến ở tiểu học.
> Đồ dùng bốn món, đều trong `material_ids`: `seeds`, `paper_towel`, `plate`, `water`. Không lửa, dao, kéo, điện, nước nóng, hoá chất; không nếm, không ăn hạt sống: `safety` nói rõ. Không nuôi, bắt con vật. Đây là thí nghiệm duy nhất của bài 5–8.

### exp
id: 54e954bf-c67c-426c-9f01-3127fcb08341
type: home_experiment
version: 1
minutes: 10
title.en: Wake up a bean
title.vi: Đánh thức hạt đậu
goal.en: Find out if water can wake up a dry bean.
goal.vi: Tìm hiểu xem nước có đánh thức được hạt đậu khô không.
safety.en: Do not eat the beans. Wash your hands after touching them.
safety.vi: Không ăn hạt đậu. Rửa tay sau khi chạm vào hạt.
predict.question.en: One towel is damp, one is dry. Which beans will start to germinate?
predict.question.vi: Một tờ giấy ẩm, một tờ khô. Hạt nào sẽ bắt đầu nảy mầm?
observe.question.en: After three days, which beans started to germinate?
observe.question.vi: Sau ba ngày, hạt nào đã bắt đầu nảy mầm?
explanation.en: The beans on the damp towel soaked up water, swelled and sprouted. The dry beans stayed dormant, but alive. Water woke them up. They needed no soil: their food store fed them.
explanation.vi: Hạt trên giấy ẩm hút nước, trương lên và nảy mầm. Hạt trên giấy khô vẫn ngủ, nhưng vẫn sống. Nước đã đánh thức hạt. Hạt không cần đất: kho thức ăn trong hạt nuôi chúng.
> Giải thích ba mươi hai từ EN (giới hạn bốn mươi lăm). Mục tiêu mười từ. Câu dự đoán hai câu, bảy và bảy từ.
> Kết quả ở nhà có thể khác: phòng rất lạnh thì hạt nảy mầm chậm hơn; giấy ngập nước quá thì hạt thiếu không khí, có thể thối. Bước hai dặn "ẩm, không ngập", bước ba dặn chỗ ấm. Giải thích nói điều thường thấy. Có thể đặt lại hạt khô lên giấy ẩm sau ngày thứ ba để thấy chúng vẫn sống (không bắt buộc, không ghi bước).
> [CẦN KIỂM] Đậu xanh khô nảy mầm trên giấy ẩm ở nhiệt độ phòng (khoảng hai mươi tới ba mươi độ C) trong khoảng một tới ba ngày. Nguồn (chưa mở): Royal Horticultural Society, "Sprouting seeds"; Science Buddies, "Seed germination" (hoạt động lớp học, chỉ đọc đối chiếu).

#### material exp_beans
material_id: seeds
label.en: ten dry mung beans
label.vi: mười hạt đậu xanh khô

#### material exp_towel
material_id: paper_towel
label.en: two paper towels
label.vi: hai tờ giấy ăn

#### material exp_plate
material_id: plate
label.en: two plastic plates
label.vi: hai cái đĩa nhựa

#### material exp_water
material_id: water
label.en: a little tap water
label.vi: một ít nước máy

#### predict exp_pred_damp
label.en: Only the beans on the damp towel
label.vi: Chỉ hạt trên giấy ẩm
image.brief: [hình vẽ] Giấy cắt style E (SK-106), mẫu `twoPlates` (nhìn chéo từ trên xuống hai đĩa nhựa trắng trên mặt bàn gỗ sáng; đĩa trái giấy ăn sẫm màu vì ẩm, đĩa phải giấy ăn trắng khô; mỗi đĩa năm hạt đậu xanh): hạt đĩa trái đã nứt vỏ, có rễ trắng ngắn; hạt đĩa phải vẫn nhỏ, khô. Ba hình Dự đoán cùng hai đĩa, cùng bàn. Không tay, không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): sprouted beans on damp towel dry beans on dry towel illustration
image.alt.en: Sprouted beans on the damp towel, dry ones unchanged
image.alt.vi: Hạt trên giấy ẩm nảy mầm, hạt trên giấy khô vẫn nguyên

#### predict exp_pred_dry
label.en: Only the beans on the dry towel
label.vi: Chỉ hạt trên giấy khô
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng mẫu `twoPlates`: hạt đĩa phải (giấy khô) có rễ trắng ngắn; hạt đĩa trái (giấy ẩm) vẫn nguyên. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): sprouted beans on dry towel illustration
image.alt.en: Sprouted beans on the dry towel, damp ones unchanged
image.alt.vi: Hạt trên giấy khô nảy mầm, hạt trên giấy ẩm vẫn nguyên

#### predict exp_pred_both
label.en: The beans on both towels
label.vi: Hạt trên cả hai tờ giấy
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng mẫu `twoPlates`: hạt cả hai đĩa đều có rễ trắng ngắn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): sprouted beans on both plates illustration
image.alt.en: Sprouted beans on both plates
image.alt.vi: Hạt nảy mầm ở cả hai đĩa

#### step exp_s1
text.en: Fold a paper towel onto each plate. Put five dry beans on each towel.
text.vi: Gấp một tờ giấy ăn đặt lên mỗi đĩa. Đặt năm hạt đậu khô lên mỗi tờ.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), mẫu `twoPlates`: hai đĩa có giấy ăn trắng khô, mỗi đĩa năm hạt đậu xanh nhỏ. Không tay, không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): two plates paper towels dry mung beans illustration
image.alt.en: Two plates, each with a towel and five beans
image.alt.vi: Hai đĩa, mỗi đĩa có giấy ăn và năm hạt đậu

#### step exp_s2
text.en: Sprinkle water on one towel until it is damp, not flooded. Leave the other towel dry.
text.vi: Rắc nước lên một tờ giấy tới khi giấy ẩm, không ngập. Để tờ kia khô.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng cảnh: giấy ăn đĩa trái sẫm màu vì ẩm, vài giọt nước xanh nhỏ; đĩa phải vẫn trắng khô; hạt hai đĩa chưa đổi (không lộ kết quả). Không tay, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): damp towel and dry towel with beans illustration
image.alt.en: One damp towel and one dry towel, beans unchanged
image.alt.vi: Một tờ giấy ẩm, một tờ khô, hạt chưa đổi
> Bước hai mười sáu từ.

#### step exp_s3
text.en: Put both plates in a warm spot, out of strong sunlight.
text.vi: Đặt hai đĩa ở chỗ ấm, tránh nắng gắt.
adult.en: A grown-up helps you choose a safe place.
adult.vi: Người lớn giúp em chọn chỗ an toàn.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng hai đĩa đặt trên một kệ gỗ trong nhà, ánh sáng dịu, không có tia nắng chiếu thẳng. Không tay, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): two plates on indoor shelf soft light illustration
image.alt.en: The two plates resting on a shelf indoors
image.alt.vi: Hai đĩa đặt trên kệ trong nhà

#### step exp_s4
text.en: Each day, add a little water to the damp towel. Check both plates for three days.
text.vi: Mỗi ngày, thêm một ít nước vào tờ giấy ẩm. Xem cả hai đĩa trong ba ngày.
image.brief: Dùng lại hình `exp_s2`.
image.alt.en: One damp towel and one dry towel, beans unchanged
image.alt.vi: Một tờ giấy ẩm, một tờ khô, hạt chưa đổi
> Bước bốn dùng lại hình bước hai (không lộ Quan sát). Bước dài nhất mười sáu từ (bước hai, bốn).

#### observe exp_obs_damp
label.en: Only the beans on the damp towel
label.vi: Chỉ hạt trên giấy ẩm
image.brief: Dùng lại hình `exp_pred_damp`.
image.alt.en: Sprouted beans on the damp towel, dry ones unchanged
image.alt.vi: Hạt trên giấy ẩm nảy mầm, hạt trên giấy khô vẫn nguyên

#### observe exp_obs_dry
label.en: Only the beans on the dry towel
label.vi: Chỉ hạt trên giấy khô
image.brief: Dùng lại hình `exp_pred_dry`.
image.alt.en: Sprouted beans on the dry towel, damp ones unchanged
image.alt.vi: Hạt trên giấy khô nảy mầm, hạt trên giấy ẩm vẫn nguyên

#### observe exp_obs_both
label.en: The beans on both towels
label.vi: Hạt trên cả hai tờ giấy
image.brief: Dùng lại hình `exp_pred_both`.
image.alt.en: Sprouted beans on both plates
image.alt.vi: Hạt nảy mầm ở cả hai đĩa

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `true_false` (q1; q6 lời Na), `fill_blank_bank` (q2, câu Từ mới), `single_choice` bốn lựa chọn (q3, q5), `multi_choice` (q4, năm lựa chọn, **ba** đáp án đúng). Một câu misconception: q6 `dry_seeds_are_dead` (thêm vào `_topic.md`).
> Dãy format tf · fbb · sc · mc · sc · tf. Khác bài 5 (sc · fbb · mc · tf · sc · tf) và bài 7 (fbb · mc · tf · sc · sc · tf).
> Câu q5 (DOK 3) áp đoạn hai, bốn vào hai cách cất hạt. Kiểu hình: q1, q6 một hình (q1 giấy cắt, q6 ảnh chụp); q2, q3, q4, q5 toàn giấy cắt.

### q1
id: d7579933-ce7c-4419-a580-7d93148d94ed
format: true_false
version: 1
dok: 1
prompt.en: The embryo is the tiny plant inside a seed.
prompt.vi: Phôi là cây tí hon nằm bên trong hạt.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A split bean showing its coat, food store and embryo
image.alt.vi: Hạt đậu bổ đôi thấy vỏ, kho thức ăn và phôi
answer: true
hint.en: Think about the three parts inside a seed.
hint.vi: Em nghĩ tới ba phần bên trong hạt.
explanation_correct.en: Yes. It is the tiny plant, so it grows into the new plant.
explanation_correct.vi: Đúng rồi. Phôi là cây tí hon, nên nó sẽ lớn thành cây mới.
explanation_wrong.en: It is true. The embryo is the tiny plant waiting inside the seed.
explanation_wrong.vi: Câu này đúng. Phôi là cây tí hon nằm chờ bên trong hạt.
feedback_false.en: A seed holds an embryo, a food store and a coat. The embryo is the plant.
feedback_false.vi: Trong hạt có phôi, kho thức ăn và vỏ. Phôi chính là cây.

### q2
id: 489491fc-1cf4-46dc-8987-c61f245aae8d
format: fill_blank_bank
version: 2
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `arrange_soak`.
image.alt.en: A plump bean in damp soil with water drops
image.alt.vi: Hạt đậu căng tròn trong đất ẩm có giọt nước
sentence.en: Rain soaks a pumpkin seed in the soil. Its coat splits, and a root pushes out. The seed has begun to {1}.
sentence.vi: Mưa thấm vào một hạt bí trong đất. Vỏ hạt nứt ra, và rễ nhú ra. Hạt đã bắt đầu {1}.
answers: q2_germinate
hint.en: Think about the new word for a seed starting to grow.
hint.vi: Em nghĩ tới từ mới chỉ việc hạt bắt đầu lớn lên.
explanation_correct.en: Yes. When a seed wakes and sends out a root, it germinates.
explanation_correct.vi: Đúng rồi. Hạt thức dậy và ra rễ là hạt nảy mầm.
explanation_wrong.en: The word is germinate. The seed has woken up and started to grow.
explanation_wrong.vi: Từ cần điền là nảy mầm. Hạt đã thức dậy và bắt đầu lớn.
> Câu Từ mới (SK-047), DOK 2: ô trống là từ core `germinate`, đặt vào hạt mới (hạt bí). Câu không chứa gốc "germin". Bốn thẻ động từ nguyên mẫu ("begun to {1}"); ba thẻ sai là giấy cắt mới cùng khung ngang, thẻ đúng dùng lại `read_p4`. Ba câu, tám, tám, sáu từ. Hình câu hỏi app ẩn.
> SK-143 (F), K11/K14: bỏ ba thẻ lấp chỗ `evaporate`, `pollinate`, `migrate` (không bé nào nghĩ hạt "di cư"; hai từ nhóm dưới); thay bằng ba ý sai bé có thể nghĩ thật: `rot` (hạt ướt thì thối), `shrink`, `rest` (hạt vừa nằm nghỉ). `version` 1 → 2 (đổi lựa chọn). Dựa trên đoạn bốn (hạt hút nước, nứt vỏ, ra rễ).

#### bank q2_germinate
label.en: germinate
label.vi: nảy mầm
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A swollen bean with a split coat, root and shoot
image.alt.vi: Hạt đậu trương to, vỏ nứt, có rễ và chồi

#### bank q2_rot
label.en: rot
label.vi: thối
feedback.en: A seed that grows a root is not rotting. It is waking up.
feedback.vi: Hạt ra rễ không phải đang thối. Hạt đang thức dậy.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung ngang nền kem: một hạt đậu nâu sẫm, hơi xẹp, nằm trong đất ẩm, không có rễ, không mốc, không côn trùng. Cùng khung với hai thẻ `q2_shrink`, `q2_rest`. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dull soft bean in damp soil illustration
image.alt.en: A dull brown bean lying in damp soil
image.alt.vi: Hạt đậu nâu sẫm nằm trong đất ẩm

#### bank q2_shrink
label.en: shrink
label.vi: co lại
feedback.en: Water makes a seed swell, not shrink.
feedback.vi: Nước làm hạt trương lên, không làm hạt co lại.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung ngang nền kem: hai hạt đậu cạnh nhau, bên trái căng tròn, bên phải nhỏ nhăn hơn hẳn. Cùng khung với hai thẻ `q2_rot`, `q2_rest`. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): plump bean beside shrivelled bean illustration
image.alt.en: A plump bean beside a small wrinkled one
image.alt.vi: Hạt đậu căng bên cạnh hạt đậu nhỏ nhăn

#### bank q2_rest
label.en: rest
label.vi: nghỉ
feedback.en: The seed was resting before. Now it is waking up.
feedback.vi: Trước đó hạt đang nghỉ. Giờ hạt đang thức dậy.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung ngang nền kem: một hạt đậu khô nằm yên trên mặt đất khô, không rễ, không chồi. Cùng khung với hai thẻ `q2_rot`, `q2_shrink`. Không mũi tên, không chữ, không mặt người. Từ khoá tìm ảnh (EN): dry bean lying still on dry soil illustration
image.alt.en: A dry bean lying still on dry soil
image.alt.vi: Hạt đậu khô nằm yên trên đất khô

### q3
id: f86968ec-3876-4310-b342-4a277000d97b
format: single_choice
version: 1
dok: 2
prompt.en: Why can a dry seed stay alive for years?
prompt.vi: Vì sao hạt khô sống được nhiều năm?
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Many kinds of dry seeds laid out side by side
image.alt.vi: Nhiều loại hạt khô xếp cạnh nhau
hint.en: Think about what a dry seed is doing while it waits.
hint.vi: Em nghĩ xem hạt khô đang làm gì trong lúc chờ.
explanation_correct.en: Yes. With so little water, its life almost stops, so its food lasts.
explanation_correct.vi: Đúng rồi. Có rất ít nước nên sự sống gần như dừng, thức ăn dùng được lâu.
explanation_wrong.en: A dry seed has very little water, so it uses hardly any food.
explanation_wrong.vi: Hạt khô có rất ít nước, nên hầu như không tiêu thức ăn.
> DOK 2: giải thích bằng đoạn hai. Ba lựa chọn sai: hạt ăn đất (nhầm với rễ), hạt uống mưa mỗi ngày (hạt ngủ thì khô), vỏ hạt làm ra thức ăn (vỏ chỉ bảo vệ). Bốn lựa chọn giấy cắt khung tròn nền kem, cùng một hạt đậu. Hình câu hỏi app ẩn.

#### option q3_little_water
correct: true
label.en: It has little water, so it uses hardly any food
label.vi: Hạt có rất ít nước, nên hầu như không tiêu thức ăn
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung tròn nền kem: một hạt đậu khô bổ đôi, kho thức ăn kem vàng gần như đầy nguyên, không có giọt nước. Bốn lựa chọn cùng khung tròn, cùng hạt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dry seed full food store illustration
image.alt.en: A dry, split seed with a full food store
image.alt.vi: Hạt khô bổ đôi, kho thức ăn còn đầy

#### option q3_soil
correct: false
feedback.en: A seed has no roots yet. Its food comes from its own store.
feedback.vi: Hạt chưa có rễ. Thức ăn của hạt lấy từ kho của chính nó.
label.en: It feeds on the soil around it
label.vi: Hạt ăn đất xung quanh
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung tròn: hạt nằm trong đất nâu, vài hạt đất nhỏ như đang bị hút vào hạt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): seed absorbing soil illustration
image.alt.en: A seed seeming to suck in bits of soil
image.alt.vi: Hạt như đang hút các hạt đất

#### option q3_rain
correct: false
feedback.en: Rain would wake it up. A dormant seed stays dry.
feedback.vi: Mưa sẽ đánh thức hạt. Hạt đang ngủ thì vẫn khô.
label.en: It drinks rain every day
label.vi: Hạt uống nước mưa mỗi ngày
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung tròn: hạt dưới một đám mây nhỏ đang mưa xuống. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): seed under small rain cloud illustration
image.alt.en: A seed under a small, rainy cloud
image.alt.vi: Hạt dưới đám mây nhỏ đang mưa

#### option q3_coat
correct: false
feedback.en: The seed coat protects the seed. It does not make food.
feedback.vi: Vỏ hạt bảo vệ hạt. Vỏ không làm ra thức ăn.
label.en: Its seed coat keeps making new food
label.vi: Vỏ hạt liên tục làm ra thức ăn mới
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung tròn: vỏ hạt nâu sáng lên như đang làm việc, có vài chấm vàng nhỏ quanh vỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): glowing seed coat illustration
image.alt.en: A glowing seed coat with little yellow dots
image.alt.vi: Vỏ hạt sáng lên, có chấm vàng nhỏ

### q4
id: ecd87481-c53b-42b2-9b55-7dc03e02d7be
format: multi_choice
version: 1
dok: 2
prompt.en: What does a bean seed need to start to germinate?
prompt.vi: Hạt đậu cần gì để bắt đầu nảy mầm?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: Dùng lại hình `arrange_rest`.
image.alt.en: A small, dry, wrinkled bean in dry soil
image.alt.vi: Hạt đậu nhỏ, khô, nhăn trong đất khô
hint.en: Think about the beans on the paper towel.
hint.vi: Em nghĩ tới hạt đậu trên tờ giấy ăn.
explanation_correct.en: Yes. Water, warmth and air wake a bean. It needs no soil or light yet.
explanation_correct.vi: Đúng rồi. Nước, hơi ấm và không khí đánh thức hạt đậu. Lúc này hạt chưa cần đất hay ánh sáng.
explanation_wrong.en: Three are right: water, warmth and air. The food store does the rest.
explanation_wrong.vi: Có ba điều đúng: nước, hơi ấm và không khí. Kho thức ăn lo phần còn lại.
> DOK 2: gom đoạn bốn và thí nghiệm (giấy ăn, không đất). `multi_choice` năm lựa chọn, **ba** đáp án đúng. Hai lựa chọn sai: đất (thí nghiệm cho thấy không cần), ánh sáng mạnh (hạt đậu nảy mầm trong bóng tối; cây con cần ánh sáng sau, khi lá mọc). Năm lựa chọn giấy cắt khung tròn nền kem, cùng hạt đậu. Hình câu hỏi app ẩn.
> [CẦN KIỂM] Hạt đậu nảy mầm không cần ánh sáng; một số hạt nhỏ (xà lách, cỏ) cần ánh sáng. Nguồn như đoạn bốn.

#### option q4_water
correct: true
label.en: Water
label.vi: Nước
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung tròn nền kem: hạt đậu với vài giọt nước xanh trong suốt quanh hạt. Năm lựa chọn cùng khung tròn, cùng hạt, mỗi lựa chọn thêm một thứ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): bean seed with water drops illustration
image.alt.en: A bean with clear water drops around it
image.alt.vi: Hạt đậu có giọt nước quanh hạt

#### option q4_warmth
correct: true
label.en: Warmth
label.vi: Hơi ấm
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung tròn: hạt đậu với một quầng giấy cam ấm nhạt bao quanh, nền tối dịu (không Mặt Trời, không tia nắng). Không mũi tên, không chữ, không nhiệt kế. Từ khoá tìm ảnh (EN): bean seed warm glow illustration
image.alt.en: A bean wrapped in a soft, warm orange glow
image.alt.vi: Hạt đậu trong quầng cam ấm dịu

#### option q4_air
correct: true
label.en: Air
label.vi: Không khí
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung tròn: hạt đậu với vài dải giấy trắng mờ cong mềm lượn quanh (không khí). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): bean seed with swirling air illustration
image.alt.en: A bean with pale swirls of air around it
image.alt.vi: Hạt đậu có dải không khí trắng mờ lượn quanh

#### option q4_soil
correct: false
feedback.en: Beans sprout on a damp paper towel. Soil helps later, not at the start.
feedback.vi: Hạt đậu nảy mầm trên giấy ăn ẩm. Đất có ích về sau, chưa cần lúc đầu.
label.en: Soil
label.vi: Đất
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung tròn: hạt đậu nằm trên một ụ đất nâu. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): bean seed on mound of soil illustration
image.alt.en: A bean sitting on a small mound of soil
image.alt.vi: Hạt đậu nằm trên ụ đất nhỏ

#### option q4_light
correct: false
feedback.en: A bean can germinate in the dark. Its leaves need light later.
feedback.vi: Hạt đậu nảy mầm được trong bóng tối. Lá cây mới cần ánh sáng về sau.
label.en: Bright light
label.vi: Ánh sáng mạnh
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung tròn: hạt đậu dưới vài dải sáng vàng chói chiếu xuống từ trên. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): bean seed under bright light beams illustration
image.alt.en: A bean under bright yellow beams of light
image.alt.vi: Hạt đậu dưới những dải sáng vàng chói

### q5
id: 69fb68ef-fe58-4c5a-8268-ab910057443b
format: single_choice
version: 1
dok: 3
prompt.en: Seeds are stored in two boxes. One is cold and dry. One is warm and damp. Which keeps seeds alive longer?
prompt.vi: Hạt được cất trong hai hộp. Một hộp lạnh và khô. Một hộp ấm và ẩm. Hộp nào giữ hạt sống lâu hơn?
image.brief: [hình vẽ] Giấy cắt style E (SK-106), mẫu `twoBoxes` khung ngang: hai hộp nhựa trong đậy nắp cạnh nhau, mỗi hộp đựng một nắm hạt giống nhau; hộp trái có viền giấy trắng xanh như sương giá, hộp phải có viền cam ấm và vài giọt nước đọng trên thành. Hạt hai hộp chưa đổi (không lộ đáp án). Không mũi tên, không chữ, không số, không nhiệt kế. Từ khoá tìm ảnh (EN): two seed storage boxes cold dry warm damp illustration
image.alt.en: Two boxes of seeds: one frosty, one warm and damp
image.alt.vi: Hai hộp hạt: một hộp giá lạnh, một hộp ấm ẩm
hint.en: Think about what water and warmth do to a seed.
hint.vi: Em nghĩ xem nước và hơi ấm làm gì với hạt.
explanation_correct.en: Yes. Cold and dry keep seeds dormant, so they use their food very slowly.
explanation_correct.vi: Đúng rồi. Lạnh và khô giữ hạt ngủ, nên hạt tiêu thức ăn rất chậm.
explanation_wrong.en: Cold and dry. Warmth and water wake seeds up, and they use up their food.
explanation_wrong.vi: Hộp lạnh và khô. Hơi ấm và nước đánh thức hạt, và hạt tiêu hết thức ăn.
> DOK 3 "chọn lý do đúng nhất": áp đoạn hai (ít nước thì sự sống gần như dừng) và đoạn bốn (nước, hơi ấm đánh thức hạt) vào hai cách cất. Bốn câu, sáu, sáu, sáu, sáu từ. Bốn lựa chọn giấy cắt khung dọc 4:5 cùng hai hộp `twoBoxes`, mỗi lựa chọn làm nổi một hộp và kết quả. Hình câu hỏi app ẩn.
> [CẦN KIỂM] Hạt "chính thống" (orthodox) sống lâu hơn khi độ ẩm và nhiệt độ thấp; ngân hàng hạt sấy khô hạt rồi giữ khoảng âm hai mươi độ C. Hạt ấm, ẩm thì nảy mầm hoặc bị nấm mốc, mất sức sống nhanh. Nguồn: như đoạn năm; Royal Botanic Gardens Kew, "Seed storage". Có loài hạt không chịu được khô (bơ, xoài): không nói ở đây.

#### option q5_cold_dry
correct: true
label.en: The cold, dry box: the seeds stay dormant
label.vi: Hộp lạnh, khô: hạt vẫn ngủ
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung dọc 4:5, cùng hai hộp `twoBoxes`: hộp lạnh khô nổi rõ, hạt bên trong khô nguyên vẹn; hộp kia nhạt đi. Bốn lựa chọn cùng hai hộp, chỉ khác phần nổi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): cold dry box seeds intact illustration
image.alt.en: The frosty box stands out, its seeds dry and whole
image.alt.vi: Hộp giá lạnh nổi rõ, hạt khô nguyên vẹn

#### option q5_warm_damp
correct: false
feedback.en: Warmth and water wake seeds. Awake seeds use up their food, or rot.
feedback.vi: Hơi ấm và nước đánh thức hạt. Hạt thức dậy sẽ tiêu hết thức ăn, hoặc thối.
label.en: The warm, damp box: seeds like warmth
label.vi: Hộp ấm, ẩm: hạt thích hơi ấm
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng hai hộp: hộp ấm ẩm nổi rõ, hạt bên trong khô nguyên vẹn; hộp kia nhạt đi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): warm damp box seeds illustration
image.alt.en: The warm, damp box stands out
image.alt.vi: Hộp ấm, ẩm nổi rõ

#### option q5_water
correct: false
feedback.en: Water is what wakes a seed. A seed stays dormant only while it is dry.
feedback.vi: Nước là thứ đánh thức hạt. Hạt chỉ ngủ khi còn khô.
label.en: The warm, damp box: water keeps seeds alive
label.vi: Hộp ấm, ẩm: nước giữ cho hạt sống
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng hai hộp: hộp ấm ẩm nổi rõ, nhiều giọt nước to đọng trên thành hộp. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): box with big water drops seeds illustration
image.alt.en: The warm box stands out, covered in big drops
image.alt.vi: Hộp ấm nổi rõ, đọng nhiều giọt nước to

#### option q5_same
correct: false
feedback.en: Storage matters. Water and warmth wake seeds; cold and dryness keep them resting.
feedback.vi: Cách cất có ảnh hưởng. Nước và hơi ấm đánh thức hạt; lạnh và khô giữ hạt nằm nghỉ.
label.en: Both the same: seeds never change
label.vi: Như nhau: hạt không bao giờ thay đổi
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng hai hộp: cả hai hộp nổi rõ như nhau. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): two equal seed boxes illustration
image.alt.en: Both boxes standing out just the same
image.alt.vi: Cả hai hộp nổi rõ như nhau

### q6
id: f8e2aa68-4367-4835-aecd-76da26e29cf5
format: true_false
version: 1
dok: 3
misconception: dry_seeds_are_dead
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Dry seeds in a bag are dead. They are just hard little bits.
statement.vi: Hạt khô trong túi là hạt chết. Chúng chỉ là những mẩu nhỏ cứng.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Một đống hạt đậu xanh khô, chụp cận, nền trơn (ảnh đã chọn, designer 04/12: không có bát). Commons CC0 hay CC BY (không CC BY-SA); không tay, không bao bì có nhãn, không chữ. Khác ảnh đoạn hai (nhiều loại hạt). Đây là cảnh làm Na nghĩ vậy, không lộ đáp án. Từ khoá tìm ảnh (EN): dry mung beans close up
image.alt.en: A pile of dry green beans
image.alt.vi: Một đống hạt đậu xanh khô
hint.en: Think about the beans on the damp paper towel.
hint.vi: Em nghĩ tới hạt đậu trên tờ giấy ăn ẩm.
explanation_correct.en: A dry seed is alive but asleep, like a child. Water and warmth wake it.
explanation_correct.vi: Hạt khô vẫn sống nhưng đang ngủ, như một đứa trẻ. Nước và hơi ấm đánh thức hạt.
explanation_wrong.en: Dry seeds are alive. Inside each one, an embryo waits to grow.
explanation_wrong.vi: Hạt khô vẫn sống. Trong mỗi hạt, một phôi đang chờ lớn lên.
feedback_true.en: A dead seed could never sprout. Dry beans sprout on a damp towel.
feedback_true.vi: Hạt chết thì không bao giờ nảy mầm. Hạt đậu khô nảy mầm trên giấy ẩm.
> DOK 3: bắt lỗi lời Na (ý sai `dry_seeds_are_dead`: hạt khô, cứng, không động đậy nên nghĩ là chết). Gợi ý trỏ thí nghiệm, không trỏ câu đầu đoạn hai. `explanation_correct` đứng một mình (thẻ ôn), hai câu, bảy và tám từ.

## Câu hỏi mở

> Câu "Vì sao…" (DOK 3): nối đoạn một (kho thức ăn, vỏ hạt) với đoạn hai (ít nước, sự sống gần như dừng) và đoạn năm (hạt sen cổ). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: 0c9af5f6-66d5-47a9-a37e-5f68abba8a98
type: open_response
version: 1
dok: 3
prompt.en: A lotus seed waited about thirteen hundred years. How did it stay alive?
prompt.vi: Một hạt sen đã chờ khoảng một nghìn ba trăm năm. Làm sao hạt vẫn sống?
image.brief: Dùng lại hình `read_p5`.
image.alt.en: A dry lotus seed head with round seeds inside
image.alt.vi: Gương sen khô có hạt sen tròn bên trong
hints.1.en: Think about how much water a dry seed holds.
hints.1.vi: Em nghĩ xem hạt khô giữ bao nhiêu nước.
hints.2.en: Think about the food store and the seed coat.
hints.2.vi: Em nghĩ tới kho thức ăn và vỏ hạt.
sample.en: The seed was dry, so its life almost stopped. It used only a tiny bit of its food store. Its tough coat kept it safe until water woke it.
sample.vi: Hạt khô nên sự sống gần như dừng lại. Hạt chỉ dùng một chút xíu thức ăn trong kho. Lớp vỏ cứng giữ hạt an toàn tới khi nước đánh thức nó.
> Câu hỏi mười hai từ (hai câu, bảy và năm); câu mẫu hai mươi chín từ (giới hạn bốn mươi), câu dài nhất mười một từ.

#### point open_dry
text.en: Dry, so life almost stops
text.vi: Khô, sự sống gần như dừng
#### point open_food
text.en: Uses its food very slowly
text.vi: Tiêu thức ăn rất chậm
#### point open_coat
text.en: Tough coat keeps it safe
text.vi: Vỏ cứng giữ hạt an toàn

## Từ vựng

> Bốn từ core (embryo, seed coat, dormant, germinate), không từ `extra`. Cả bốn in đậm một lần ở phần Đọc: `**embryo**`, `**seed coat**` (đoạn một), `**dormant**` (đoạn hai), `**germinate**` (đoạn bốn). `seed`, `root`, `shoot`, `soil` core Explorer *Cây quanh em*; `seedling` core Explorer *Lớn lên*: không lặp.

### embryo
id: 69c648db-b2bd-4fab-b04f-686068edb3ad
tier: core
term.en: embryo
term.vi: phôi
example.en: The embryo inside a bean already has a tiny root.
example.vi: Phôi trong hạt đậu đã có sẵn một rễ tí hon.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A split bean showing its coat, food store and embryo
image.alt.vi: Hạt đậu bổ đôi thấy vỏ, kho thức ăn và phôi

### seed_coat
id: 512f1371-d340-4518-af64-69228230e978
tier: core
term.en: seed coat
term.vi: vỏ hạt
example.en: The seed coat splits when the seed swells with water.
example.vi: Vỏ hạt nứt ra khi hạt hút nước trương lên.
image.brief: Dùng lại hình `arrange_split`.
image.alt.en: A swollen bean with a crack in its coat
image.alt.vi: Hạt đậu trương có vết nứt trên vỏ

### dormant
id: 9bf4e89f-d07d-451d-a91f-56556805d55f
tier: core
term.en: dormant
term.vi: ngủ (đang nghỉ)
example.en: A dormant seed can wait for years before it grows.
example.vi: Hạt đang ngủ có thể chờ nhiều năm rồi mới mọc.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Many kinds of dry seeds laid out side by side
image.alt.vi: Nhiều loại hạt khô xếp cạnh nhau

### germinate
id: 32716bde-4e6d-4757-8a69-f7f455837d1e
tier: core
term.en: germinate
term.vi: nảy mầm
example.en: Beans germinate quickly on a damp paper towel.
example.vi: Hạt đậu nảy mầm nhanh trên tờ giấy ăn ẩm.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A swollen bean with a split coat, root and shoot
image.alt.vi: Hạt đậu trương to, vỏ nứt, có rễ và chồi
> Thuật ngữ VI `dormant`: "ngủ" là cách nói sách Sinh học phổ thông ("hạt ở trạng thái ngủ"); thẻ từ ghi "ngủ (đang nghỉ)" cho dễ hiểu; người duyệt chốt.

## Thưởng

### namaqualand_daisies
id: 555c544d-0434-4760-9577-1184ad7fd1b3
set: new_life
rarity: common
name.en: Namaqualand daisies
name.vi: Cúc Na-ma-qua-len
tag.en: Seeds that wait for rain
tag.vi: Những hạt chờ mưa
fact.en: After good winter rain, sleeping seeds wake and paint dry hills bright orange!
fact.vi: Sau một mùa đông mưa tốt, những hạt đang ngủ thức dậy, nhuộm cam rực cả đồi khô!
image.brief: [ảnh] Thảm cúc dại màu cam rực (*Dimorphotheca sinuata* hay cúc Na-ma-qua-len) phủ kín một sườn đồi khô vào mùa xuân, trời xanh. Commons CC0 hay CC BY (không CC BY-SA); không người, không xe, không đường, không chữ. **Khác** ảnh đoạn ba (Thung lũng Chết). Thẻ vuông: thảm hoa giữa khung. Từ khoá tìm ảnh (EN): Namaqualand daisies orange spring flowers hillside
image.alt.en: A hillside covered in bright orange daisies
image.alt.vi: Sườn đồi phủ kín cúc dại màu cam rực
> [CẦN KIỂM] Vùng Na-ma-qua-len (tây bắc Nam Phi, nam Na-mi-bi-a) bán khô hạn; sau mùa đông mưa đủ, hạt cây một năm trong đất nảy mầm, nở rộ khoảng tháng Tám, tháng Chín, phủ cam, vàng, trắng. Nguồn (chưa mở): South African National Biodiversity Institute (SANBI), "Namaqualand flowers"; Encyclopaedia Britannica, "Namaqualand". `fact` không trùng chữ đoạn ba. Bộ thẻ `new_life` theo `_topic.md` (người A).

## Ghi chú cho hoạ sĩ

- **Ảnh thật mới:** `read_p2` (nhiều loại hạt khô, có cả đậu tách đôi, CSIRO), `read_p3` (Thung lũng Chết nở hoa, chỉ hoa vàng), `read_p5` (gương sen khô có hạt, cắt 2:1), `q6` (đống đậu xanh khô, không bát), thẻ thưởng (cúc Na-ma-qua-len). Không CC BY-SA, không ảnh AI, không người, không tay, không bao bì có nhãn.
- **Mẫu giấy cắt của bài (đề xuất tên trong kit chủ đề):**
  - `seedInside`: hạt đậu bổ dọc (vỏ nâu, kho thức ăn kem vàng, phôi xanh nhạt có rễ nhọn và chồi). Dùng cho `read_p1`; bốn lựa chọn q3 dùng hạt này thu nhỏ trong khung tròn.
  - `germBean`: mặt cắt đất, một hạt đậu qua năm chặng (khô nhăn; trương; nứt vỏ; rễ xuống; chồi lên). Dùng cho `read_p4` (khung ngang, chặng rễ và chồi), năm thẻ Chơi (thẻ vuông), năm lựa chọn q4 (hạt trong khung tròn), ba `think` (hạt trong cát).
  - `twoPlates`: hai đĩa nhựa trắng trên bàn gỗ sáng, giấy ăn ẩm (sẫm) và khô (trắng), mỗi đĩa năm hạt đậu xanh. Dùng cho thí nghiệm (ba Dự đoán, bước một, hai, ba).
  - `twoBoxes`: hai hộp nhựa trong có hạt, một hộp giá lạnh khô, một hộp ấm ẩm. Hình câu q5 và bốn lựa chọn khung dọc 4:5.
- **Không vẽ** nhiệt kế, Mặt Trời trong lựa chọn "hơi ấm" (để khác "ánh sáng"). Không mũi tên, không chữ, không số.
- **Chuỗi cùng cảnh (luật khung 8):** ba `think` cùng khung tròn, cùng lớp cát; năm thẻ Chơi cùng hạt; ba Dự đoán cùng hai đĩa; ba thẻ q2 sai cùng khung ngang nền kem; bốn lựa chọn q3 cùng hạt; năm lựa chọn q4 cùng hạt; bốn lựa chọn q5 cùng hai hộp.
- **Số hình cần làm:** ảnh thật mới năm; hình vẽ giấy cắt mới ba mươi sáu (w2, `read_p1`, `read_p4`, ba `think`, năm thẻ Chơi, ba Dự đoán, ba bước (một, hai, ba), ba thẻ q2 `q2_rot`, `q2_shrink`, `q2_rest` (SK-143: thay `q2_evaporate`, `q2_pollinate`, `q2_migrate`; designer gỡ ba hình cũ), bốn lựa chọn q3, năm lựa chọn q4, hình câu q5 và bốn lựa chọn q5). Mượn bài 5: chỉ w1 (`arrange_pollinate`).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu q1 (hiện), từ `embryo` | 3 |
| `read_p2` | đoạn hai, hình câu q3 (ẩn), từ `dormant` | 3 |
| `read_p4` | đoạn bốn, thẻ `q2_germinate` (hiện), từ `germinate` | 3 |
| `read_p5` | đoạn năm, câu hỏi mở (hiện) | 2 |
| `arrange_soak` | thẻ Chơi, hình câu q2 (ẩn) | 2 |
| `arrange_rest` | thẻ Chơi, hình câu q4 (ẩn) | 2 |
| `arrange_split` | thẻ Chơi, từ `seed_coat` | 2 |
| `exp_s2` | bước hai, bước bốn | 2 |
| `exp_pred_*` | Dự đoán, Quan sát (ba hình, mỗi hình hai chỗ) | 2 |
| còn lại | một chỗ | 1 |

- Bài 5: `arrange_pollinate` thành hai chỗ (thẻ Chơi bài 5, w1 bài 6).
- Trong lượt, ảnh hiện: w1, w2, `read_p1` (q1), bốn thẻ q2, bốn lựa chọn q3, năm lựa chọn q4, bốn lựa chọn q5, `q6`, `read_p5` (câu hỏi mở). Không ảnh nào hiện hai lần.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` ×2 (w1 ôn `vong-doi-va-sinh-san/hat-hay-canh`, w2 ôn `cay-song-the-nao/hat-di-xa`). Đọc: `read_passage` (năm đoạn, `stop.after: 2`, ba `think`, không `fact`, bốn từ in đậm: `**embryo**`, `**seed coat**`, `**dormant**`, `**germinate**`), `word_list` (bốn core). Chơi: `arrange_board` `row` (năm ô, không ô mốc, năm thẻ bé đặt). Thí nghiệm: `home_experiment` "Wake up a bean" (bốn đồ: `seeds`, `paper_towel`, `plate`, `water`; ba Dự đoán, bốn bước, ba Quan sát). Quiz: `true_false` ×2 (q6 lời Na), `fill_blank_bank` (bốn thẻ), `single_choice` ×2, `multi_choice` (năm lựa chọn, ba đúng). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `namaqualand_daisies` (`common`, bộ `new_life`).
- **Recall và ảnh mượn:** w1 trỏ bài 5 (chạy `ids` bài 5 trước bài 6); một hình mượn bài 5 (`arrange_pollinate`).
- **Tham chiếu:** `misconception: dry_seeds_are_dead` (q6) → `_topic.md` (thêm 04/12, `id` trống).
- **Số từ (đếm tay 08/12 SK-143, máy đếm lại):** năm đoạn 40 · 45 · 43 · 37 · 45 = 210; câu Dừng lại nghĩ mười ba (ba câu); câu hỏi mở 12; câu mẫu 29; giải thích thí nghiệm 32. Câu EN dài nhất mười lăm từ (câu hỏi q5 tính theo câu, mỗi câu dưới bảy).
- **Giọng đọc:** VI không chữ số; nghe thử "phôi", "vỏ hạt", "nảy mầm", "trương lên", "gương sen", "Na-ma-qua-len", "một nghìn ba trăm năm". EN nghe thử "embryo", "dormant", "germinate", "lotus", "Namaqualand".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** embryo, seed coat, dormant, signal, germinate, swells, splits, lotus, thirteen hundred, seed banks, mung beans, paper towel, damp, flooded, sprinkle, sprouted, pumpkin, evaporate, pollinate, migrate, daisies, Namaqualand.
