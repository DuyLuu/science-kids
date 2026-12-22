---
id: 4d6e4679-3579-49de-b6c2-32ab409227cd
topic: da-dang-su-song
slug: khoa-phan-loai
order: 7
stage: apply
est_minutes: 14
sensitive: false
archived: false
ai_draft: true
thinking_tool: layer
---

## Tiêu đề
en: Classification keys
vi: Khoá phân loại: hỏi có hay không
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (bài 7).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-107, ngày 04/12/2026 (người B, soạn bài 5–8). Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can use and build a key of yes-or-no questions to identify living things.
vi: Em dùng và dựng được một khoá gồm những câu hỏi có hay không để nhận ra sinh vật.
> Stage `apply`: dùng mọi nhóm đã học ở bài 2 tới 6 (có xương sống, không xương sống, thực vật, nấm, vi sinh vật). Từ cụ thể tới trừu tượng: một con vật lạ dưới khúc gỗ → mỗi câu hỏi chia nhóm làm hai → chạy thử một khoá → câu hỏi tốt là câu về đặc điểm không đổi → tự dựng khoá, nhiều khoá đều đúng.
> **Khoá là cách suy luận** (kỹ năng khoa học "phân loại, dựng và dùng khoá", `_topic.md` Lộ trình), không phải dụng cụ (G2): tên bài, Mục tiêu, ý chính nói câu hỏi và đặc điểm, không nói sách hay ứng dụng tra cứu.
> G4: Explorer *Gọi tên và nhóm động vật* bài 7 dạy "côn trùng, nhện không có xương sống" (`backbone`, `insect`, `spider` core); Explorer *Cơ thể của em* có `feature` core. Bài này dùng các từ đó không in đậm; điều mới là khoá nhiều bậc, câu hỏi có hay không, đặc điểm quan sát được, câu hỏi tốt và kém.
> Thí nghiệm "Build a seed key" là thí nghiệm của bài này (dựng khoá cho bốn loại hạt khô; không ăn, không ngửi, không cho hạt vào miệng, mũi, tai). Không dùng lá vì bài 1 đã có thí nghiệm xếp lá.
> G5: ví dụ chung (bọ cánh cứng, nhện, ếch, thằn lằn, ong, bướm, bọ cạp, lá rụng); không nêu tên nước.

## Ý chính
1.en: A classification key asks yes-or-no questions to name a living thing.
1.vi: Khoá phân loại hỏi những câu có hay không để gọi tên một sinh vật.
2.en: Each question splits a group in two, using observable features.
2.vi: Mỗi câu hỏi chia một nhóm làm hai, dựa vào đặc điểm quan sát được.
3.en: A good key asks about clear features that do not change.
3.vi: Khoá tốt hỏi về những đặc điểm rõ ràng, không thay đổi.
> Từ cụ thể tới trừu tượng: khoá để làm gì → mỗi câu hỏi làm gì → câu hỏi thế nào là tốt. Câu EN mười hai (mười bốn nếu đếm "yes-or-no" là ba), mười, mười một từ.
> K1–K16 (SK-147, 09/12): bậc sửa tại chỗ. Trước trượt 3 tiêu chí (K5 thiếu trục, K15 đoạn hai quá ngưỡng, câu EN > 12 từ ở đoạn hai, bốn; K14 nhẹ ở câu q3 dùng pollinate, hibernate); sau 0 (tay). K14 = 4 (classification key, identify, split, observable; in đậm + Từ vựng), đúng trần. Thí nghiệm hạt khô giữ nguyên (chỉ đổi chữ ở bước nếu cần). Khoá là cách suy luận (G2): không có "sách tra", "ứng dụng" trong tên bài, Mục tiêu, ý chính.
> Vòng 4 (SK-147, 09/12): câu đầu đoạn một "use" → "ask" ("You can ask yes-or-no questions to name a living thing.", mười một từ, 55 ký tự, độ dài đoạn không đổi) để có thêm một từ chung với ý một ("asks") nếu máy ghép theo gốc từ; nếu ghép theo chữ nguyên thì vẫn 4 như cũ, không yếu đi. Không đổi ô ghép dự kiến.
> Vòng 3 (SK-147, 09/12): K8 ý một "A classification key asks yes-or-no questions to name a living thing." (chỉ `classification key` là thuật ngữ; `identify` ra khỏi ý, còn ở đoạn một); ghép ý một ↔ đoạn một: câu đầu đoạn một "You can use yes-or-no questions to name a living thing" chung yes, question, name, living, thing = 5; đoạn bốn chung key, ask = 2 (hơn 3); K11 q4 `instruction` "Pick the question that works." (một đáp án); K13 q2, q3, q6 `explanation_correct` có lý do ("so", "because") thay chép câu đoạn.
> Soát K5, K8, K10, K13: K5 đạt (trục + câu dẫn + đoạn năm trả lời); K8 đạt (ý chính không "X is called Y"); K10 đạt (mỗi câu có dòng `>` dựa trên đoạn nào); K13 đạt (giải thích đúng có "because", "so" hay so sánh).
> Ghép ý chính (đếm tay) với **câu đầu** đoạn đọc (dev chạy `validate --key-points`): ý một ↔ đoạn một (trùng nguyên câu, bỏ `**`); ý hai ↔ đoạn hai (trùng nguyên câu, bỏ `**`); ý ba ↔ đoạn bốn (trùng nguyên câu). Đoạn ba ("Try it with a spider.") không chung từ nào với ý ba; đoạn một chung với ý hai một từ (question).

## Khởi động

> Ba câu, hai dạng (bài apply ôn rộng): w1 `true_false` ôn bài 2 (người A: con vật có xương sống gọi là động vật có xương sống; nền cho Chơi tầng bốn), w2 `single_choice` ôn bài 6 (nấm men, nấm mốc là nấm; nền cho Chơi tầng ba), w3 `true_false` ôn Explorer *Gọi tên và nhóm động vật* bài 7 (nhện không có sáu chân; nền cho đoạn ba). DOK một. w1 Đúng, w3 Sai. Giãn cách: bài 6 khoảng một ngày, bài 2 khoảng năm ngày; bài Explorer ôn dài hạn.
> w1 ôn bài 2 của người A ở mức từ `vertebrate` (khung `_topic.md` Chấm Mức D3 ghi vertebrate là từ của chủ đề). Nếu bài 2 không dùng từ này làm từ core, người A báo để đổi câu.

### w1
id: af65aa55-3915-4182-b196-f99acf8bd3d1
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: da-dang-su-song/dong-vat-co-xuong-song
prompt.en: Animals with a backbone are called vertebrates.
prompt.vi: Mọi con vật có xương sống được gọi chung là động vật có xương sống.
image.brief: [ảnh] Bộ xương một con rắn hay một con cá trưng bày trên nền trơn sẫm màu, thấy rõ chuỗi xương sống dài; ảnh bảo tàng Commons CC0 hay CC BY (không CC BY-SA); không người, không tủ kính có nhãn, không chữ, không số. Từ khoá tìm ảnh (EN): snake skeleton spine museum plain background
image.alt.en: A long skeleton with a clear chain of backbones
image.alt.vi: Bộ xương dài có chuỗi xương sống rõ
answer: true
hint.en: Think about the name of the big group that fish, birds and mammals share.
hint.vi: Em nghĩ tới tên nhóm lớn mà cá, chim và thú cùng thuộc về.
explanation_correct.en: Yes. Fish, amphibians, reptiles, birds and mammals are all vertebrates.
explanation_correct.vi: Đúng rồi. Cá, lưỡng cư, bò sát, chim và thú đều là động vật có xương sống.
explanation_wrong.en: It is true. Vertebrates are animals with a backbone.
explanation_wrong.vi: Câu này đúng. Con vật nào có xương sống cũng thuộc nhóm này.
feedback_false.en: Vertebrate is the scientific word for any animal with a backbone.
feedback_false.vi: Động vật có xương sống là tên khoa học cho mọi con vật có xương sống.
> "Vertebrate" tiếng Việt chính là "động vật có xương sống", nên câu VI dùng "được gọi chung là" để nghe như câu đặt tên nhóm, không lặp ý (sửa 05/12); `explanation_wrong.vi` cũng bỏ câu lặp.

### w2
id: 5f5beacf-ee32-40b3-aa01-cb5b974b1d96
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: da-dang-su-song/xep-nhom-vi-sinh-vat
prompt.en: Which group do yeast and mould belong to?
prompt.vi: Nấm men và nấm mốc thuộc nhóm nào?
image.brief: Dùng lại hình `arrange_decompose` ở bài `da-dang-su-song/xep-nhom-vi-sinh-vat`.
image.alt.en: A brown leaf with white mould threads and holes
image.alt.vi: Lá nâu có sợi mốc trắng và lỗ thủng
hint.en: Think about which group cannot make food from sunlight and feeds on other things.
hint.vi: Em nghĩ xem nhóm nào không tự làm thức ăn từ ánh nắng, mà ăn những thứ khác.
explanation_correct.en: Yes. Yeast and mould are fungi, like mushrooms.
explanation_correct.vi: Đúng rồi. Nấm men và nấm mốc là nấm, giống nấm mũ.
explanation_wrong.en: The answer is fungi. Yeast and mould feed on other things.
explanation_wrong.vi: Đáp án là nấm. Nấm men và nấm mốc ăn những thứ khác.
> Bốn lựa chọn giấy cắt khung tròn nền kem, mỗi lựa chọn một nhóm (vẽ đại diện). Hình câu hỏi mượn thẻ Chơi bài 6 (ẩn). Lựa chọn đúng không vẽ nấm men, nấm mốc (khỏi trùng hình câu hỏi): vẽ nấm mũ.

#### option w2_fungi
correct: true
label.en: Fungi
label.vi: Nấm
image.brief: [hình vẽ] Giấy cắt style E (SK-107), khung tròn nền kem: hai cây nấm mũ nâu mọc trên khúc gỗ. Bốn lựa chọn cùng khung tròn, mỗi lựa chọn một nhóm. Không mũi tên, không chữ.
image.alt.en: Two brown mushrooms growing on a log
image.alt.vi: Hai cây nấm mũ nâu mọc trên khúc gỗ

#### option w2_plants
correct: false
feedback.en: Plants make food from sunlight. Yeast and mould cannot.
feedback.vi: Cây tự làm thức ăn từ ánh nắng. Nấm men và nấm mốc thì không.
label.en: Plants
label.vi: Thực vật
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung tròn: một cây non có ba lá xanh mọc lên từ đất. Không mũi tên, không chữ.
image.alt.en: A young green plant growing from the soil
image.alt.vi: Một cây non xanh mọc từ đất

#### option w2_algae
correct: false
feedback.en: Tiny algae make their own food. Yeast and mould feed on other things.
feedback.vi: Tảo tí hon tự làm thức ăn. Nấm men và nấm mốc ăn những thứ khác.
label.en: Tiny algae
label.vi: Tảo tí hon
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung tròn: vài tảo xanh tròn và một tảo silic vàng nâu trong vòng tròn sáng. Không mũi tên, không chữ.
image.alt.en: Round green algae and a golden alga
image.alt.vi: Tảo xanh tròn và một tảo vàng nâu

#### option w2_animals
correct: false
feedback.en: Animals move about to find food. Yeast and mould do not.
feedback.vi: Con vật di chuyển để tìm thức ăn. Nấm men và nấm mốc thì không.
label.en: Animals
label.vi: Động vật
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung tròn: một con thỏ nâu đang nhảy trên cỏ. Không mũi tên, không chữ.
image.alt.en: A brown rabbit hopping on grass
image.alt.vi: Con thỏ nâu nhảy trên cỏ

### w3
id: 9f936152-8ca0-42c8-a8a1-0947dd20e508
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan
prompt.en: Spiders have six legs, just like insects.
prompt.vi: Nhện có sáu chân, giống côn trùng.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A spider resting on a green leaf
image.alt.vi: Con nhện đậu trên chiếc lá xanh
answer: false
hint.en: Count the legs on the spider in the picture.
hint.vi: Em đếm số chân của con nhện trong hình.
explanation_correct.en: Spiders have eight legs, so they are not insects.
explanation_correct.vi: Nhện có tám chân, nên nhện không phải côn trùng.
explanation_wrong.en: It is false. Spiders have eight legs; insects have six.
explanation_wrong.vi: Câu này sai. Nhện có tám chân; côn trùng có sáu chân.
feedback_true.en: Count again: a spider has four pairs of legs.
feedback_true.vi: Em đếm lại nhé: nhện có bốn đôi chân.
> Đáp án Sai: `explanation_correct` đứng một mình (thẻ ôn). Ảnh phải thấy rõ đủ tám chân.

## Đọc

> Câu hỏi trục: How can a few questions name any living thing? · Làm sao vài câu hỏi có thể gọi tên một sinh vật bất kỳ?
> Sửa 09/12 (SK-147, nháp AI): cắt đoạn hai, bốn, năm cho câu EN ≤ 12 từ và ≤ 245 ký tự. Ký tự EN (bỏ `**`, đếm tay): khoảng 217 · 227 · 212 · 222 · 236. VI khoảng 210 · 215 · 215 · 218 · 237 (máy đếm lại). Câu dẫn trục: câu hỏi "Does it have six legs?" (đoạn hai), ví dụ con nhện (đoạn ba), câu dừng nghĩ; đoạn năm trả lời trục ("A few good questions can name any living thing"). Đoạn năm vẫn có đủ năm bước của q2 (list, feature, question, repeat, stop); "measure" bỏ khỏi đoạn hai.
> Mạch: một con vật lạ dưới khúc gỗ, khoá hỏi từng câu → mỗi câu chia nhóm làm hai bằng đặc điểm quan sát được → chạy thử với con nhện; khoá dùng cho mọi nhóm, cả vi sinh vật → câu hỏi tốt là về đặc điểm không đổi; màu, cỡ là kém → tự dựng khoá; nhiều khoá đều đúng.
> Dừng lại nghĩ sau đoạn ba: khoá hỏi "Nó có màu xanh không?" về ếch, có tốt không; đoạn bốn trả lời. Không chấm (D6).
> Từ in đậm: classification key, identify (đoạn một), splits (`split`), observable (đoạn hai). `feature`, `backbone`, `insect`, `spider` là từ core Explorer, không in đậm.
> Hình: hai ảnh thật (bọ cánh cứng trên gỗ mục; con nhện trên lá) và ba hình giấy cắt (một nhóm tách làm hai; ba con ếch cùng loài khác cỡ, khác màu; bốn chiếc lá xếp theo hai cách).

### read
id: 87eabd27-5c92-4f60-97e7-0f1ef1a65062
type: read_passage
version: 1
stop.after: 3
stop.question.en: A key asks, "Is it green?" to sort frogs. Is that a good question?
stop.question.vi: Một khoá hỏi "Nó có màu xanh không?" để xếp ếch. Câu hỏi đó có tốt không?

#### paragraph read_p1
text.en: You can ask yes-or-no questions to name a living thing. A **classification key** does this. Imagine you spot a small creature under a log. You do not know its name. A key asks one question at a time. Your answers help you **identify** it.
text.vi: Em có thể hỏi những câu có hay không để gọi tên một sinh vật. Khoá phân loại làm đúng việc đó. Thử tưởng tượng em thấy một con vật nhỏ dưới khúc gỗ. Em không biết tên nó. Khoá hỏi từng câu một. Câu trả lời của em giúp em nhận ra nó.
image.brief: [ảnh] Một con bọ cánh cứng đen nhỏ bò trên một khúc gỗ mục ẩm ở nền rừng, chụp cận ngoài trời. Commons CC0 hay CC BY (không CC BY-SA), USFWS, NPS; không tay, không người, không chữ, không lọ, không bẫy. Bé chỉ nhìn, không bắt (luật chủ đề). Từ khoá tìm ảnh (EN): ground beetle on rotting log forest floor
image.alt.en: A small black beetle on a damp, rotting log
image.alt.vi: Con bọ cánh cứng đen nhỏ trên khúc gỗ mục ẩm

#### paragraph read_p2
text.en: Each question divides a group in two, using clear features. **Observable** features, like legs or wings, can be seen or counted. Does it have six legs? A yes leads one way; a no leads the other. Step by step, the group **splits** and gets smaller.
text.vi: Mỗi câu hỏi chia một nhóm làm hai, dựa vào đặc điểm rõ ràng. Đặc điểm quan sát được, như chân hay cánh, là điều em nhìn hay đếm được. Nó có sáu chân không? Có thì đi một đường; không thì đi đường kia. Từng bước, nhóm chia nhỏ dần.
image.brief: [hình vẽ] Giấy cắt style E (SK-107), mẫu `keySplit` khung ngang nền kem: phía trên một nhóm bốn con vật giấy cắt đứng cạnh nhau (con ong, con bướm, con nhện, con giun đất); từ nhóm đó hai dải giấy mảnh rẽ xuống trái và phải; dưới trái là con ong và con bướm, dưới phải là con nhện và con giun. Dải giấy là nhánh, **không mũi tên**, không chữ "yes/no", không số, không dấu hỏi.
image.alt.en: A group of four animals splitting into two pairs
image.alt.vi: Nhóm bốn con vật tách thành hai cặp
> [CẦN KIỂM] Khoá phân loại hai nhánh (dichotomous key): mỗi bước một câu hỏi có hai câu trả lời, dựa vào đặc điểm quan sát được. Nguồn (chưa mở): Natural History Museum (London), "How to use an identification key"; Encyclopaedia Britannica, "Dichotomous key"; Field Studies Council, "Identification keys". Hình chia nhóm theo "có cánh" (ong, bướm) và "không có cánh" (nhện, giun), không ghi câu hỏi trong hình.

#### paragraph read_p3
text.en: Try it with a spider. Does it have a backbone? No. Does it have six legs? No. Does it have eight legs? Yes. So it is a spider, not an insect. Keys can sort any group: animals, plants, fungi, even microorganisms.
text.vi: Thử với một con nhện nhé. Nó có xương sống không? Không. Nó có sáu chân không? Không. Nó có tám chân không? Có. Vậy nó là nhện, không phải côn trùng. Khoá có thể xếp bất kỳ nhóm nào: con vật, cây, nấm, cả vi sinh vật.
image.brief: [ảnh] Một con nhện (nhện nhảy hay nhện vườn) đậu trên một chiếc lá xanh, chụp cận ngoài trời, thấy rõ đủ tám chân. Commons CC0 hay CC BY (không CC BY-SA); không tay, không người, không chữ; không con mồi trong mạng. Từ khoá tìm ảnh (EN): spider on green leaf eight legs close up
image.alt.en: A spider resting on a green leaf
image.alt.vi: Con nhện đậu trên chiếc lá xanh
> Khoá ở đoạn này là khoá ví dụ cho một nhóm con vật không xương sống quen (côn trùng, nhện, giun, ốc); "tám chân thì là nhện" đúng trong nhóm ấy (bọ cạp, ve cũng có tám chân nhưng không có trong nhóm). [CẦN KIỂM] Nguồn như đoạn hai; Natural History Museum, "Spiders: identification". Khoá dùng được cho vi sinh vật: các nhà vi sinh vật học dùng khoá theo hình dạng, cách bắt màu (chỉ nói một chữ "even microorganisms").

#### think read_think_easy
label.en: Yes, colour is easy to see
label.vi: Tốt, màu dễ nhìn thấy
image.brief: [hình vẽ] Giấy cắt style E (SK-107), khung tròn nền kem: một con ếch xanh lá ngồi trên lá súng, màu xanh rõ. Ba lựa chọn Dừng lại nghĩ cùng khung tròn, cùng lá súng. Không mũi tên, không chữ, không dấu tích.
image.alt.en: A bright green frog on a lily pad
image.alt.vi: Con ếch xanh lá trên lá súng

#### think read_think_varies
label.en: No, frogs can change colour
label.vi: Không tốt, ếch có thể đổi màu
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung tròn, cùng lá súng: hai con ếch cùng hình dáng, cùng loài, một con xanh lá, một con nâu xám. Không mũi tên, không chữ.
image.alt.en: Two frogs of one kind, one green, one grey
image.alt.vi: Hai con ếch cùng loài, một xanh, một xám

#### think read_think_big
label.en: Only for very big frogs
label.vi: Chỉ tốt với ếch thật to
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung tròn, cùng lá súng: một con ếch xanh rất to chiếm gần hết lá súng. Không mũi tên, không chữ.
image.alt.en: One very big green frog filling a lily pad
image.alt.vi: Một con ếch xanh rất to chiếm gần hết lá súng
> Ba hình là kết quả, không chấm; đoạn bốn trả lời. Câu hỏi hai câu, chín và sáu từ; lựa chọn dài nhất sáu từ.

#### paragraph read_p4
text.en: A good key asks about clear features that do not change. Colour and size are poor choices. A young frog is smaller than an adult. Some frogs change colour. Legs, wings and backbones stay the same, so everyone agrees.
text.vi: Khoá tốt hỏi về những đặc điểm rõ ràng, không thay đổi. Màu sắc và kích thước là lựa chọn kém. Ếch non nhỏ hơn ếch trưởng thành. Có loài ếch đổi màu. Chân, cánh và xương sống thì không đổi, nên ai cũng trả lời giống nhau.
image.brief: [hình vẽ] Giấy cắt style E (SK-107), mẫu `threeFrogs` khung ngang nền kem: ba con ếch **cùng loài**, cùng hình dáng, đứng thành hàng trên bờ ao: một ếch non nhỏ màu xanh, một ếch trưởng thành to màu xanh, một ếch trưởng thành to màu nâu xám; cả ba cùng có bốn chân rõ. Không mũi tên, không chữ, không số.
image.alt.en: Three frogs of one kind: small, big green, big grey
image.alt.vi: Ba con ếch cùng loài: nhỏ, to xanh, to xám
> [CẦN KIỂM] Có loài ếch cây đổi màu theo nền, nhiệt độ (ví dụ ếch cây xám *Hyla versicolor*, ếch cây Thái Bình Dương). Nguồn (chưa mở): Encyclopaedia Britannica, "Tree frog"; Smithsonian's National Zoo, "Gray tree frog". Chữ cho trẻ nói "some frogs", không nêu loài. Đoạn này trả lời Dừng lại nghĩ.

#### paragraph read_p5
text.en: To build a key, list the living things. Then find one feature that splits them in two. Keep asking new questions until each group holds just one. Different keys can work for the same group. A few good questions can name any living thing.
text.vi: Để dựng một khoá, em liệt kê các sinh vật. Rồi tìm một đặc điểm chia chúng làm hai. Cứ đặt câu hỏi mới tới khi mỗi nhóm chỉ còn một sinh vật. Cùng một nhóm có thể dùng nhiều khoá khác nhau. Vài câu hỏi tốt có thể gọi tên mọi sinh vật.
image.brief: [hình vẽ] Giấy cắt style E (SK-107), mẫu `leafKey` khung ngang 2:1 nền kem: bốn chiếc lá rụng khác nhau (lá tròn mép trơn, lá dài mép răng cưa, lá xẻ thuỳ, lá hình kim) xếp hai lần: hàng trên chia thành hai cặp theo mép lá, hàng dưới chia thành hai cặp khác theo hình lá; giữa hai cặp mỗi hàng có một khe trống. Không mũi tên, không chữ, không số, không tay. Cắt khung 2:1 để dùng chung cho câu hỏi mở 5:2.
image.alt.en: Four leaves sorted into pairs in two different ways
image.alt.vi: Bốn chiếc lá chia cặp theo hai cách khác nhau
> Đoạn này bác ý sai `only_one_key` (câu q6) và nối thí nghiệm.

### new_words
id: a880fa1b-da5f-440f-8d81-9e924e2069af
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: classification_key, identify, split, observable

## Chơi

> Tầng `arrange_board` / `stack` (khớp `thinking_tool: layer`): chạy một khoá dạng thang năm tầng, mỗi tầng là một câu hỏi có hay không (nhãn tầng); bé đặt mỗi sinh vật vào **tầng đầu tiên nó trả lời "có"**. Năm ô, không ô mốc, bé đặt năm thẻ: vi khuẩn (Quá nhỏ để thấy?) → cây dương xỉ (Tự làm thức ăn?) → nấm mũ (Mọc yên một chỗ?) → con ếch (Có xương sống?) → con nhện (Có tám chân?). Có hình nền. Chế độ `check_all`.
> Bậc 2 (cột Scientist bảng SK-081: `stack`). Năm sinh vật lấy từ năm nhóm của bài 2 tới 6 (có xương sống, không xương sống, thực vật, nấm, vi sinh vật). Chỉ có một cách đặt đúng khi chạy từ trên xuống: dương xỉ cũng "mọc yên một chỗ", nhưng đã trả lời "có" ở tầng hai; nấm không tự làm thức ăn nên xuống tới tầng ba; ếch di chuyển được nên xuống tới tầng bốn; nhện xuống tới tầng năm.
> Năm thẻ vuông giấy cắt cùng nền kem (một kiểu hình). Nhãn tầng là câu hỏi (không gọi tên sinh vật, không lộ đáp án; SK-080 "nhãn tầng không được lộ đáp án"). Nhãn thẻ và nhãn tầng: EN tối đa mười tám, VI tối đa mười bảy ký tự (luật tạm SK-107). Không trùng câu Quiz: q4, q5 hỏi chọn câu hỏi để chia một cặp, một nhóm mới, không chạy lại thang này.
> Kề nhau: bài 6 `cycle`, bài 8 `axis`.

### arrange
id: 243eda67-f344-47ea-b6b5-7e7e09f57845
type: arrange_board
version: 1
layout: stack
prompt.en: Run the key from the top. Put each living thing at its first yes.
prompt.vi: Em chạy khoá từ trên xuống. Đặt mỗi sinh vật vào câu hỏi đầu tiên nó trả lời "có".
background_image.brief: [hình vẽ] Giấy cắt style E (SK-107), nền bảng khung dọc 5:6: năm dải giấy ngang chồng nhau từ trên xuống, màu nhạt dần (kem, vàng nhạt, xanh lá nhạt, xanh nước nhạt, nâu nhạt), mép giấy hơi lượn, bóng giấy nhẹ. Không mũi tên, không chữ, không số, không hình con vật.
background_image.alt.en: Five paper layers stacked from top to bottom
background_image.alt.vi: Năm lớp giấy chồng từ trên xuống
messages.start.en: Ask the top question first. Which living thing says yes?
messages.start.vi: Em hỏi câu trên cùng trước. Sinh vật nào trả lời "có"?
messages.done.en: Yes! Each question split off one living thing, until none were left.
messages.done.vi: Đúng rồi! Mỗi câu hỏi tách ra một sinh vật, tới khi không còn sinh vật nào.

#### slot arrange_s1
answer: arrange_bacterium
label.en: Too small to see?
label.vi: Quá nhỏ để thấy?

#### slot arrange_s2
answer: arrange_fern
label.en: Makes own food?
label.vi: Tự làm thức ăn?

#### slot arrange_s3
answer: arrange_mushroom
label.en: Grows in one spot?
label.vi: Mọc yên một chỗ?

#### slot arrange_s4
answer: arrange_frog
label.en: Has a backbone?
label.vi: Có xương sống?

#### slot arrange_s5
answer: arrange_spider
label.en: Has eight legs?
label.vi: Có tám chân?

#### card arrange_frog
label.en: Frog
label.vi: Con ếch
image.brief: [hình vẽ] Giấy cắt style E (SK-107), thẻ vuông nền kem: một con ếch xanh lá đang nhảy, bốn chân duỗi. Năm thẻ cùng nền kem, cùng khung. Không mũi tên, không chữ, không số.
image.alt.en: A green frog in mid-hop
image.alt.vi: Con ếch xanh đang nhảy
feedback.en: A frog hops about, so it does not grow in one spot. What else does it have?
feedback.vi: Ếch nhảy khắp nơi, nên không mọc yên một chỗ. Ếch còn có gì nữa?

#### card arrange_fern
label.en: Fern
label.vi: Cây dương xỉ
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng thẻ: một khóm dương xỉ xanh với lá xẻ lông chim mọc từ đất. Không mũi tên, không chữ.
image.alt.en: A green fern with feathery leaves
image.alt.vi: Khóm dương xỉ xanh lá xẻ như lông chim
feedback.en: A fern grows in one spot, but it says yes to an earlier question first.
feedback.vi: Dương xỉ mọc yên một chỗ, nhưng nó trả lời "có" ở một câu hỏi phía trên trước.

#### card arrange_spider
label.en: Spider
label.vi: Con nhện
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng thẻ: một con nhện nâu tám chân đứng trên mặt đất (không mạng nhện có mồi). Không mũi tên, không chữ.
image.alt.en: A brown spider standing on its eight legs
image.alt.vi: Con nhện nâu đứng trên tám chân
feedback.en: A spider has no backbone, so it keeps going down. Count its legs.
feedback.vi: Nhện không có xương sống, nên đi tiếp xuống dưới. Em đếm chân nhện nhé.

#### card arrange_mushroom
label.en: Mushroom
label.vi: Nấm mũ
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng thẻ: hai cây nấm mũ nâu mọc trên khúc gỗ. Khác hình `w2_fungi` (thẻ vuông, một khúc gỗ khác, góc nhìn khác). Không mũi tên, không chữ.
image.alt.en: Brown mushrooms growing on a log
image.alt.vi: Nấm mũ nâu mọc trên khúc gỗ
feedback.en: A mushroom cannot make its own food. Which question comes after that?
feedback.vi: Nấm không tự làm được thức ăn. Câu hỏi nào đứng sau câu ấy?

#### card arrange_bacterium
label.en: Bacterium
label.vi: Vi khuẩn
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng thẻ: trong vòng tròn sáng (mẫu `microbeDisc` bài 5), vài vi khuẩn hình que cam nhạt. Hình mới, khác thẻ `arrange_bacterium` của bài 5 (khác bố cục). Không mũi tên, không chữ.
image.alt.en: Tiny rod-shaped bacteria in a bright circle
image.alt.vi: Vi khuẩn hình que tí hon trong vòng tròn sáng
feedback.en: A bacterium is far too small to see. Which question asks about that?
feedback.vi: Vi khuẩn nhỏ quá, mắt không thấy được. Câu hỏi nào hỏi điều đó?
> Thẻ trong file không theo thứ tự đúng. `feedback` nói đặc điểm của sinh vật và nhắc luật "câu đầu tiên trả lời có", không nói tầng số mấy. Nhãn thẻ dài nhất EN chín ký tự ("Bacterium"), VI mười một ký tự ("Cây dương xỉ"); nhãn tầng dài nhất EN mười tám ("Grows in one spot?"), VI mười sáu ("Mọc yên một chỗ?" và "Quá nhỏ để thấy?"). `prompt` mười ba từ (hai câu), `start` mười từ, `done` mười hai từ; `feedback` dài nhất mười lăm từ (`arrange_frog`).
> [CẦN KIỂM] Dương xỉ quang hợp (thực vật); nấm mũ là quả thể của nấm, không quang hợp, mọc yên một chỗ; ếch có xương sống; nhện có tám chân. Nguồn: Encyclopaedia Britannica, "Fern", "Mushroom", "Spider".

## Thí nghiệm

> Thí nghiệm "Build a seed key" · "Dựng khoá cho hạt khô": đặt bốn loại hạt khô lên đĩa, tìm đặc điểm chia bốn loại thành hai cặp, viết câu hỏi có hay không ra giấy, rồi nhờ người nhà chọn thầm một hạt và trả lời khoá. Dự đoán và Quan sát: câu hỏi nào ai cũng trả lời giống nhau ("Nó có dẹt không?" về hình dạng; "Nó có đẹp không?" là ý kiến; "Nó có màu sẫm không?" tuỳ mắt người nhìn). Nối thẳng đoạn hai (quan sát được), đoạn bốn, năm, câu q2 (thứ tự dựng khoá), q6 (nhiều khoá đều đúng).
> Dùng **hạt khô**, không dùng lá: bài 1 (người A) đã có thí nghiệm xếp lá rụng; `_topic.md` Lộ trình 07 gợi ý hạt khô (đổi 05/12). Câu hỏi mở hỏi về "Nó có to không?" nên Dự đoán không lấy cỡ hạt.
> Đồ dùng bốn món, đều trong `material_ids`: `seeds`, `plate`, `paper`, `pencil`. Không lửa, dao, kéo, điện, nước nóng, hoá chất; không nếm, không ngửi, không ăn hạt; không đưa hạt vào miệng, mũi, tai (hạt nhỏ). Người lớn chọn hạt khô sạch trong bếp (bước một). Đây là thí nghiệm duy nhất của bài 5–8.

### exp
id: 45dcae95-707c-477b-afec-e516e2436693
type: home_experiment
version: 1
minutes: 15
title.en: Build a seed key
title.vi: Dựng khoá cho hạt khô
goal.en: Find out if someone else can use your seed key.
goal.vi: Tìm hiểu xem người khác có dùng được khoá hạt của em không.
safety.en: Never put seeds in your mouth, nose or ears.
safety.vi: Không bao giờ cho hạt vào miệng, mũi hay tai.
predict.question.en: Which question will everyone answer the same way?
predict.question.vi: Câu hỏi nào mọi người sẽ trả lời giống nhau?
observe.question.en: Which question did everyone at home answer the same way?
observe.question.vi: Câu hỏi nào mọi người trong nhà đã trả lời giống nhau?
explanation.en: Everyone agreed on "Is it flat?", because shape is easy to observe. "Pretty" is an opinion, and people see "dark" differently. A good key asks about features anyone can observe the same way.
explanation.vi: Ai cũng đồng ý với câu "Nó có dẹt không?", vì hình dạng dễ quan sát. "Đẹp" là ý kiến riêng, còn "sẫm màu" thì mỗi người nhìn một khác. Khoá tốt hỏi về đặc điểm ai cũng quan sát giống nhau.
> Giải thích ba mươi bốn từ EN (giới hạn bốn mươi lăm). Mục tiêu mười từ. Câu dự đoán tám từ, câu quan sát mười từ.
> Kết quả ở nhà có thể khác: cả nhà có thể cùng gọi một hạt là "sẫm màu". Giải thích nói điều thường thấy (ý kiến và màu sẫm nhạt dễ khác nhau) và nối về đoạn hai, bốn; không nói "nếu em thấy khác là em làm sai".
> [CẦN KIỂM] Hạt khô (đậu, hạt hướng dương, hạt bí, hạt ngô) có hình dạng, bề mặt, màu khác nhau, dùng được để tập dựng khoá hai nhánh. Nguồn (chưa mở): Field Studies Council, "Identification keys"; Royal Society of Biology, "Classification keys (primary)". Chỉ đọc đối chiếu.

#### material exp_seeds
material_id: seeds
label.en: four kinds of dry seeds, like beans
label.vi: bốn loại hạt khô, như hạt đậu

#### material exp_plate
material_id: plate
label.en: a plate
label.vi: một cái đĩa

#### material exp_paper
material_id: paper
label.en: a sheet of paper
label.vi: một tờ giấy

#### material exp_pencil
material_id: pencil
label.en: a pencil
label.vi: một cây bút chì

#### predict exp_pred_flat
label.en: "Is it flat?"
label.vi: "Nó có dẹt không?"
image.brief: [hình vẽ] Giấy cắt style E (SK-107), mẫu `seedTraits` khung tròn nền kem: một hạt bí trắng dẹt nằm cạnh một hạt đậu tròn căng, nhìn nghiêng để thấy rõ hạt bí mỏng, hạt đậu dày. Ba hình Dự đoán cùng khung tròn, cùng nền. Không tay, không kính lúp, không mũi tên, không chữ.
image.alt.en: A flat seed beside a plump, round bean
image.alt.vi: Hạt dẹt bên hạt đậu tròn căng

#### predict exp_pred_pretty
label.en: "Is it pretty?"
label.vi: "Nó có đẹp không?"
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung tròn: một hạt hướng dương sọc đen trắng, quanh hạt có vài chấm sáng lấp lánh. Không tim, không mũi tên, không chữ.
image.alt.en: A striped sunflower seed with a little sparkle
image.alt.vi: Hạt hướng dương sọc có chấm lấp lánh

#### predict exp_pred_dark
label.en: "Is it dark?"
label.vi: "Nó có sẫm màu không?"
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung tròn: hai hạt đậu cùng hình, một hạt nâu đỏ vừa, một hạt nâu sẫm hơn một chút (khó nói hạt nào "sẫm"). Không mũi tên, không chữ.
image.alt.en: Two beans of one shape in two close browns
image.alt.vi: Hai hạt đậu cùng hình, hai màu nâu gần nhau
> Ba nhãn là câu hỏi trong ngoặc kép (EN tối đa mười một ký tự kể dấu ngoặc). Không lấy cỡ hạt (câu hỏi mở đã hỏi "Is it big?").

#### step exp_s1
text.en: Put four kinds of dry seeds on a plate, a few of each.
text.vi: Đặt bốn loại hạt khô lên đĩa, mỗi loại vài hạt.
adult.en: A grown-up chooses clean, dry seeds from the kitchen.
adult.vi: Người lớn chọn hạt khô, sạch trong bếp.
image.brief: [hình vẽ] Giấy cắt style E (SK-107), khung ngang nền kem: một cái đĩa trắng trên bàn gỗ sáng, trên đĩa bốn nhóm hạt nhỏ: hạt đậu đỏ, hạt hướng dương sọc, hạt bí trắng dẹt, hạt ngô vàng. Không bao bì, không nhãn hiệu, không tay, không mũi tên, không chữ.
image.alt.en: A plate with four small piles of different seeds
image.alt.vi: Cái đĩa có bốn nhóm hạt khác nhau
> Bước một hai mươi mốt từ (cả `adult`).

#### step exp_s2
text.en: Look closely at each seed's shape, size, colour and surface.
text.vi: Nhìn kỹ hình dạng, kích thước, màu và bề mặt của từng loại hạt.
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng bộ: tờ giấy trắng trên bàn gỗ sáng, bốn hạt (mỗi loại một hạt) xếp cách đều trên giấy, thấy rõ sọc hạt hướng dương, mặt bóng hạt đậu. Không tay, không bút, không mũi tên, không chữ.
image.alt.en: Four different seeds set out on white paper
image.alt.vi: Bốn loại hạt đặt cách đều trên giấy trắng

#### step exp_s3
text.en: Find one feature that splits them into two pairs. Write it as a yes-or-no question.
text.vi: Tìm một đặc điểm chia bốn loại hạt thành hai cặp. Viết nó thành một câu hỏi có hay không.
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng tờ giấy: bốn hạt đã dời thành hai cặp (hai hạt dẹt một bên, hai hạt tròn một bên), một khe trống ở giữa; cây bút chì nằm bên cạnh, phía trên giấy có vài nét kẻ xám mờ như dòng chữ (không chữ thật). Không tay, không mũi tên.
image.alt.en: The seeds moved into two pairs beside a pencil
image.alt.vi: Bốn hạt dời thành hai cặp bên cây bút chì

#### step exp_s4
text.en: Write one more question for each pair, so every seed ends up on its own.
text.vi: Viết thêm một câu hỏi cho mỗi cặp, để hạt nào cũng đứng riêng một mình.
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng tờ giấy: bốn hạt đứng tách riêng thành bốn chỗ, thêm vài nét kẻ xám mờ như dòng chữ (không chữ thật), bút chì bên cạnh. Không tay, không mũi tên.
image.alt.en: Four seeds now each in their own spot
image.alt.vi: Bốn hạt giờ mỗi hạt một chỗ riêng

#### step exp_s5
text.en: Ask someone at home to pick a seed secretly and answer your questions.
text.vi: Nhờ một người trong nhà chọn thầm một hạt rồi trả lời các câu hỏi của em.
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng tờ giấy: một hạt được đẩy nhích ra khỏi hàng và úp dưới một chiếc cốc giấy nhỏ, các hạt kia vẫn nằm yên. Không người, không tay, không mũi tên, không chữ.
image.alt.en: One seed hidden under a small paper cup
image.alt.vi: Một hạt được úp dưới chiếc cốc giấy nhỏ
> Không bước nào bảo bé chụp ảnh, ghi âm hay gõ chữ vào app; câu hỏi viết ra giấy ở nhà. Bước dài nhất mười sáu từ (bước ba). Cốc giấy ở bước năm chỉ là hình, không thêm vào đồ dùng.

#### observe exp_obs_flat
label.en: "Is it flat?"
label.vi: "Nó có dẹt không?"
image.brief: Dùng lại hình `exp_pred_flat`.
image.alt.en: A flat seed beside a plump, round bean
image.alt.vi: Hạt dẹt bên hạt đậu tròn căng

#### observe exp_obs_pretty
label.en: "Is it pretty?"
label.vi: "Nó có đẹp không?"
image.brief: Dùng lại hình `exp_pred_pretty`.
image.alt.en: A striped sunflower seed with a little sparkle
image.alt.vi: Hạt hướng dương sọc có chấm lấp lánh

#### observe exp_obs_dark
label.en: "Is it dark?"
label.vi: "Nó có sẫm màu không?"
image.brief: Dùng lại hình `exp_pred_dark`.
image.alt.en: Two beans of one shape in two close browns
image.alt.vi: Hai hạt đậu cùng hình, hai màu nâu gần nhau

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Năm format: `true_false` (q1; q6 lời Na), `order_sequence` (q2, năm thẻ), `fill_blank_bank` (q3, câu Từ mới), `multi_choice` (q4, năm lựa chọn, **một** đáp án đúng), `single_choice` bốn lựa chọn (q5). Một câu misconception: q6 `only_one_key` (đề xuất thêm vào `_topic.md`).
> Dãy format tf · os · fbb · mc · sc · tf. Khác bài 6 (sc · fbb · tf · mc · sc · tf) và bài 8 (tf · fbb · os · sc · sc · tf). `order_sequence` (format bắt buộc của chủ đề) có ở bài này và bài 8.
> Kiểu hình: q1, q6 một hình mỗi câu (q1, q6 giấy cắt); q2, q3, q4, q5 toàn giấy cắt.

### q1
id: 17d835f7-53d4-4d20-93c0-218b837dd900
format: true_false
version: 1
dok: 1
prompt.en: A classification key uses questions with yes-or-no answers.
prompt.vi: Khoá phân loại dùng những câu hỏi có câu trả lời có hay không.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: A group of four animals splitting into two pairs
image.alt.vi: Nhóm bốn con vật tách thành hai cặp
answer: true
hint.en: Think about how many ways a group can split at each step.
hint.vi: Em nghĩ xem ở mỗi bước, nhóm tách ra được thành mấy phần.
explanation_correct.en: Yes. Each question has two answers, so the group splits in two.
explanation_correct.vi: Đúng rồi. Mỗi câu hỏi có hai câu trả lời, nên nhóm tách làm hai.
explanation_wrong.en: It is true. Each step of a key asks a yes-or-no question.
explanation_wrong.vi: Câu này đúng. Mỗi bước của khoá hỏi một câu có hay không.
feedback_false.en: Every question in a key has just two answers: yes or no.
feedback_false.vi: Câu hỏi nào trong khoá cũng chỉ có hai câu trả lời: có hoặc không.

### q2
id: de5ad503-adb8-479a-ab0d-d109aea6e26a
format: order_sequence
version: 1
dok: 2
prompt.en: Put the steps for building a key in order.
prompt.vi: Em xếp các bước dựng một khoá phân loại theo thứ tự nhé.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: Four leaves sorted into pairs in two different ways
image.alt.vi: Bốn chiếc lá chia cặp theo hai cách khác nhau
answer: q2_list, q2_feature, q2_question, q2_repeat, q2_done
hint.en: Think about what you need before you can write any question.
hint.vi: Em nghĩ xem cần có gì trước khi viết được câu hỏi nào.
explanation_correct.en: Yes. Questions need a list and a feature first, so those steps come before asking.
explanation_correct.vi: Đúng rồi. Muốn hỏi phải có danh sách và đặc điểm trước, nên các bước đó đứng trước.
explanation_wrong.en: List them, find a feature, write the question, repeat, then stop at one each.
explanation_wrong.vi: Liệt kê, tìm đặc điểm, viết câu hỏi, hỏi tiếp, rồi dừng khi mỗi nhóm còn một.
> DOK 2: áp đoạn năm vào một chuỗi bước. Năm thẻ giấy cắt khung `order_item` cùng một nhóm bốn con vật (ong, bướm, nhện, giun, như `read_p2`), mỗi thẻ đổi một chút. Thẻ trong file theo thứ tự đúng ở dòng `answer`; app xáo. Hình câu hỏi app ẩn. Câu dài nhất mười lăm từ (`explanation_correct`, đếm "yes or no" ba từ).

#### item q2_list
label.en: List the living things to sort
label.vi: Liệt kê các sinh vật cần xếp
image.brief: [hình vẽ] Giấy cắt style E (SK-107), thẻ `order_item` mẫu `keySplit`: bốn con vật (ong, bướm, nhện, giun) đứng thành một hàng sát nhau, chưa tách. Năm thẻ cùng bốn con vật, cùng nền kem. Không mũi tên, không chữ, không số.
image.alt.en: A bee, a butterfly, a spider and a worm together
image.alt.vi: Ong, bướm, nhện và giun đứng cùng nhau

#### item q2_feature
label.en: Find a feature that splits them in two
label.vi: Tìm một đặc điểm chia chúng làm hai
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng thẻ: bốn con vật vẫn đứng cùng hàng, nhưng cánh của ong và bướm được làm nổi (giấy sáng hơn). Không mũi tên, không chữ.
image.alt.en: The same four animals, the wings standing out
image.alt.vi: Bốn con vật ấy, phần cánh nổi rõ

#### item q2_question
label.en: Turn it into a yes-or-no question
label.vi: Đặt thành câu hỏi có hay không
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng thẻ: bốn con vật tách thành hai cặp bằng một dải giấy rẽ hai nhánh (ong, bướm một bên; nhện, giun bên kia). Không mũi tên, không chữ, không dấu hỏi.
image.alt.en: The animals splitting into two pairs on two branches
image.alt.vi: Bốn con vật tách thành hai cặp trên hai nhánh

#### item q2_repeat
label.en: Ask a new question for each smaller group
label.vi: Hỏi tiếp cho từng nhóm nhỏ hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng thẻ: mỗi cặp lại rẽ thêm hai nhánh nhỏ, các con vật bắt đầu tách riêng. Không mũi tên, không chữ.
image.alt.en: Each pair branching again into smaller parts
image.alt.vi: Mỗi cặp lại rẽ nhánh nhỏ hơn

#### item q2_done
label.en: Stop when each group holds just one
label.vi: Dừng khi mỗi nhóm chỉ còn một
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng thẻ: bốn con vật mỗi con đứng riêng ở cuối một nhánh. Không mũi tên, không chữ.
image.alt.en: Four animals, each alone at a branch end
image.alt.vi: Bốn con vật, mỗi con đứng riêng ở cuối nhánh

### q3
id: 9a836d61-573e-4505-be2f-1ac3f444d5ff
format: fill_blank_bank
version: 2
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A small black beetle on a damp, rotting log
image.alt.vi: Con bọ cánh cứng đen nhỏ trên khúc gỗ mục ẩm
sentence.en: Mai spots a beetle under a log. Her key helps her {1} it as a ground beetle.
sentence.vi: Mai thấy một con bọ cánh cứng dưới khúc gỗ. Khoá giúp Mai {1} đó là bọ chân chạy.
answers: q3_identify
hint.en: Think about the new word for finding out what a living thing is.
hint.vi: Em nghĩ tới từ mới chỉ việc tìm ra một sinh vật là loài gì.
explanation_correct.en: Yes. Each question splits the group, so you can identify the right living thing.
explanation_correct.vi: Đúng rồi. Mỗi câu hỏi chia nhóm ra, nên em nhận ra được sinh vật đúng.
explanation_wrong.en: The word is identify. Mai found out what the beetle was with her key.
explanation_wrong.vi: Từ cần điền là nhận ra. Nhờ khoá, Mai biết con bọ đó là loài gì.
> Câu Từ mới (SK-047), DOK 2: ô trống là từ core `identify`, đặt vào cảnh mới (Mai và con bọ, chỉ nhìn, không bắt). Câu không chứa gốc "identif". Bốn thẻ động từ nguyên mẫu; ba thẻ sai là từ đã học (`decompose` bài 6; `germinate` và `reproduce` Scientist *Vòng đời và sinh sản*; đổi 09/12 thay `pollinate`, `hibernate` của Discoverer; hai thẻ sai nay có hình mới; vòng 2 pm 09/12: `version` tăng 1 → 2 vì lựa chọn đổi). Bốn thẻ giấy cắt mới cùng khung ngang nền kem. Hai câu, bảy và mười từ. Hình câu hỏi app ẩn. Tên VI "bọ chân chạy" (ground beetle) [CẦN KIỂM] thuật ngữ.

#### bank q3_identify
label.en: identify
label.vi: nhận ra
image.brief: [hình vẽ] Giấy cắt style E (SK-107), khung ngang nền kem: một con bọ cánh cứng đen trên khúc gỗ, bên cạnh là một dải giấy rẽ nhánh nhỏ mà đầu nhánh cuối có đúng hình con bọ ấy (khoá dẫn tới con bọ). Bốn thẻ cùng khung ngang nền kem. Không mũi tên, không chữ.
image.alt.en: A beetle and a key that ends at it
image.alt.vi: Con bọ và khoá dẫn tới nó

#### bank q3_decompose
label.en: decompose
label.vi: phân huỷ
feedback.en: Decompose means break down dead things. Mai is only looking at a living beetle.
feedback.vi: Phân huỷ là làm xác sinh vật vụn ra. Mai chỉ đang nhìn một con bọ còn sống.
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung: một chiếc lá nâu mục có sợi mốc trắng, mép lá vụn. Khác thẻ Chơi bài 6 (khung ngang, chỉ một lá). Không mũi tên, không chữ.
image.alt.en: A crumbling brown leaf with white mould threads
image.alt.vi: Lá nâu đang vụn có sợi mốc trắng

#### bank q3_germinate
label.en: germinate
label.vi: nảy mầm
feedback.en: Seeds germinate when they start to grow. Mai is looking at a beetle.
feedback.vi: Hạt nảy mầm khi bắt đầu lớn lên. Mai đang nhìn một con bọ.
image.brief: [hình vẽ] HÌNH MỚI (09/12, thay thẻ `pollinate`). Giấy cắt style E, cùng khung ngang nền kem: một hạt đậu nứt vỏ, rễ trắng nhỏ nhú ra và một mầm xanh nhỏ nhô lên. Không mũi tên, không chữ.
image.alt.en: A bean seed with a white root and green shoot
image.alt.vi: Hạt đậu có rễ trắng nhỏ và mầm xanh

#### bank q3_reproduce
label.en: reproduce
label.vi: sinh sản
feedback.en: Reproduce means make more of itself. Mai is only looking closely.
feedback.vi: Sinh sản là tạo thêm sinh vật mới. Mai chỉ đang nhìn thật kỹ.
image.brief: [hình vẽ] HÌNH MỚI (09/12, thay thẻ `hibernate`). Giấy cắt style E, cùng khung ngang nền kem: một con gà mái nâu và ba con gà con vàng đứng cạnh nhau. Không mũi tên, không chữ.
image.alt.en: A brown hen with three yellow chicks
image.alt.vi: Gà mái nâu và ba gà con vàng

### q4
id: 63d22915-f99a-48e9-8a97-337592b94f3e
format: multi_choice
version: 1
dok: 2
prompt.en: Which question would split a frog from a lizard?
prompt.vi: Câu hỏi nào tách được con ếch và con thằn lằn?
instruction.en: Pick the right answer or answers.
instruction.vi: Chọn đáp án đúng, có thể hơn một.
image.brief: [hình vẽ] Giấy cắt style E (SK-107), khung ngang nền kem: một con ếch xanh và một con thằn lằn nâu cùng ngồi trên một hòn đá. Không mũi tên, không chữ.
image.alt.en: A frog and a lizard sitting on one rock
image.alt.vi: Con ếch và con thằn lằn ngồi trên cùng hòn đá
hint.en: Think about a feature that only one of the two animals has.
hint.vi: Em nghĩ tới một đặc điểm mà chỉ một trong hai con có.
explanation_correct.en: Yes. A lizard has dry, scaly skin; a frog has smooth, damp skin.
explanation_correct.vi: Đúng rồi. Thằn lằn có da khô, có vảy; ếch có da trơn, ẩm.
explanation_wrong.en: Only one question works: dry, scaly skin. Lizards have it; frogs do not.
explanation_wrong.vi: Chỉ một câu hỏi tách được: da khô có vảy. Thằn lằn có; ếch thì không.
> DOK 2: áp đoạn hai, bốn (câu hỏi phải chia nhóm làm hai) vào một cặp mới; nối bài 2 (lưỡng cư và bò sát). `multi_choice` năm lựa chọn, **một** đáp án đúng (vòng 3, 09/12: `instruction` đổi từ "Pick all the right answers." thành "Pick the question that works." vì chỉ một đáp án đúng, K11; `format` giữ `multi_choice`, `version` giữ; SK-192: `instruction` đổi sang câu chung của `multi_choice`). Bốn lựa chọn sai: hai con đều có xương sống, đều bốn chân, đều có mắt; màu không rõ (cả hai đều có con xanh). Năm lựa chọn giấy cắt khung tròn nền kem, mỗi lựa chọn làm nổi một bộ phận trên cùng cặp ếch và thằn lằn. Hình câu hỏi app ẩn.
> [CẦN KIỂM] Thằn lằn (bò sát) có da khô phủ vảy sừng; ếch (lưỡng cư) có da trơn, ẩm, không vảy. Nguồn (chưa mở): Encyclopaedia Britannica, "Reptile", "Amphibian"; San Diego Zoo Wildlife Alliance, "Amphibians", "Reptiles".

#### option q4_scales
correct: true
label.en: Does it have dry, scaly skin?
label.vi: Nó có da khô, có vảy không?
image.brief: [hình vẽ] Giấy cắt style E (SK-107), khung tròn nền kem: con ếch và con thằn lằn cạnh nhau, lớp vảy trên lưng thằn lằn được làm nổi (giấy sáng hơn), da ếch trơn. Năm lựa chọn cùng cặp ếch và thằn lằn, cùng khung tròn. Không mũi tên, không chữ.
image.alt.en: A frog and a lizard, the lizard's scales standing out
image.alt.vi: Ếch và thằn lằn, vảy thằn lằn nổi rõ

#### option q4_backbone
correct: false
feedback.en: A frog and a lizard both have a backbone, so both answer yes.
feedback.vi: Ếch và thằn lằn đều có xương sống, nên cả hai đều trả lời có.
label.en: Does it have a backbone?
label.vi: Nó có xương sống không?
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung tròn: cùng cặp, một dải giấy kem mảnh dọc lưng mỗi con (gợi xương sống, không vẽ xương thật). Không mũi tên, không chữ.
image.alt.en: A frog and a lizard with pale spine stripes
image.alt.vi: Ếch và thằn lằn có dải nhạt dọc lưng

#### option q4_legs
correct: false
feedback.en: Frogs and lizards both have four legs, so the group does not split.
feedback.vi: Ếch và thằn lằn đều có bốn chân, nên nhóm không tách ra.
label.en: Does it have four legs?
label.vi: Nó có bốn chân không?
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung tròn: cùng cặp, bốn chân của mỗi con được làm nổi. Không mũi tên, không chữ, không số.
image.alt.en: A frog and a lizard, their four legs standing out
image.alt.vi: Ếch và thằn lằn, bốn chân nổi rõ

#### option q4_green
correct: false
feedback.en: Some frogs and some lizards are green. Colour is not a clear feature.
feedback.vi: Có ếch xanh và có thằn lằn xanh. Màu không phải đặc điểm rõ ràng.
label.en: Is it green?
label.vi: Nó có màu xanh không?
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung tròn: một con ếch xanh và một con thằn lằn xanh cùng màu cạnh nhau. Không mũi tên, không chữ.
image.alt.en: A green frog beside a green lizard
image.alt.vi: Ếch xanh bên thằn lằn xanh

#### option q4_eyes
correct: false
feedback.en: Both animals have eyes, so this question does not split them.
feedback.vi: Cả hai con đều có mắt, nên câu hỏi này không tách được chúng.
label.en: Does it have eyes?
label.vi: Nó có mắt không?
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung tròn: cùng cặp, mắt của mỗi con được làm nổi. Không mũi tên, không chữ.
image.alt.en: A frog and a lizard, their eyes standing out
image.alt.vi: Ếch và thằn lằn, đôi mắt nổi rõ

### q5
id: 3552e1e0-b10e-4f9c-87de-437979a44c87
format: single_choice
version: 1
dok: 3
prompt.en: Split a bee, a butterfly, a spider and a scorpion into two pairs. Which question works?
prompt.vi: Tách con ong, con bướm, con nhện và con bọ cạp thành hai cặp. Câu hỏi nào làm được?
image.brief: [hình vẽ] Giấy cắt style E (SK-107), khung ngang nền kem: bốn con vật đứng thành một hàng: con ong, con bướm, con nhện, con bọ cạp (bọ cạp nhỏ, càng khép, không giơ đuôi doạ). Không mũi tên, không chữ.
image.alt.en: A bee, a butterfly, a spider and a scorpion
image.alt.vi: Ong, bướm, nhện và bọ cạp
hint.en: Check each question against all four animals, one at a time.
hint.vi: Em thử từng câu hỏi với cả bốn con vật, lần lượt từng con.
explanation_correct.en: Yes. Bees and butterflies have wings; spiders and scorpions do not.
explanation_correct.vi: Đúng rồi. Ong và bướm có cánh; nhện và bọ cạp thì không.
explanation_wrong.en: Ask about wings. Bees and butterflies say yes; spiders and scorpions say no.
explanation_wrong.vi: Hãy hỏi về cánh. Ong và bướm trả lời có; nhện và bọ cạp trả lời không.
> DOK 3 "chọn câu hỏi đúng nhất": bé thử từng câu hỏi với bốn con vật mới (bọ cạp chưa gặp), loại câu ý kiến, câu cả bốn cùng "có", câu về màu. Câu hỏi hai câu, mười ba và ba từ. Bốn lựa chọn giấy cắt khung dọc 4:5 cùng bốn con vật, mỗi lựa chọn làm nổi một điều. Hình câu hỏi app ẩn.
> [CẦN KIỂM] Ong, bướm (côn trùng) có cánh; nhện, bọ cạp (lớp hình nhện) có tám chân, không cánh. Nguồn (chưa mở): Encyclopaedia Britannica, "Arachnid", "Insect".

#### option q5_wings
correct: true
label.en: Does it have wings?
label.vi: Nó có cánh không?
image.brief: [hình vẽ] Giấy cắt style E (SK-107), khung dọc 4:5 nền kem, cùng bốn con vật xếp hai hàng: cánh ong và cánh bướm được làm nổi (giấy sáng hơn); nhện và bọ cạp nhạt đi. Bốn lựa chọn cùng bốn con vật. Không mũi tên, không chữ.
image.alt.en: The bee's and butterfly's wings standing out
image.alt.vi: Cánh ong và cánh bướm nổi rõ

#### option q5_pretty
correct: false
feedback.en: That is an opinion, so people give different answers. A key needs observable features.
feedback.vi: Đó là ý kiến riêng, nên mỗi người trả lời một khác. Khoá cần đặc điểm quan sát được.
label.en: Is it nice to look at?
label.vi: Nó có đẹp không?
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng bốn con vật: con bướm được làm nổi, có vài chấm lấp lánh quanh cánh. Không mũi tên, không chữ, không tim.
image.alt.en: The butterfly standing out with a little sparkle
image.alt.vi: Con bướm nổi rõ, có chấm lấp lánh

#### option q5_legs
correct: false
feedback.en: All four have legs, so every one answers yes and nothing splits.
feedback.vi: Cả bốn con đều có chân, nên con nào cũng trả lời có và nhóm không tách ra.
label.en: Does it have legs?
label.vi: Nó có chân không?
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng bốn con vật: chân của cả bốn con được làm nổi. Không mũi tên, không chữ.
image.alt.en: All four animals with their legs standing out
image.alt.vi: Cả bốn con vật, chân nổi rõ

#### option q5_black
correct: false
feedback.en: Colours vary, even within one kind of animal. Colour is not a clear feature.
feedback.vi: Màu sắc thay đổi, kể cả trong cùng một loài. Màu không phải đặc điểm rõ ràng.
label.en: Is it black?
label.vi: Nó có màu đen không?
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng bốn con vật: con nhện và con bọ cạp màu đen được làm nổi. Không mũi tên, không chữ.
image.alt.en: The black spider and black scorpion standing out
image.alt.vi: Con nhện đen và bọ cạp đen nổi rõ
> Lựa chọn "màu đen" cũng chia được bốn con vật trong hình thành hai cặp, nhưng chỉ vì màu của những con này; đoạn bốn dạy màu là lựa chọn kém, và `feedback` nói rõ. Nếu người duyệt thấy bé có thể cãi "màu đen cũng tách được", đổi hình lựa chọn này: nhện nâu, bọ cạp vàng, ong đen vàng (chỉ một con đen).

### q6
id: 6cee50eb-a7bb-45f6-b57a-6bb3c040a608
format: true_false
version: 2
dok: 3
misconception: only_one_key
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: For these four leaves, there is more than one good key.
statement.vi: Với bốn chiếc lá này, có hơn một khoá đúng.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: true
image.brief: [hình vẽ] Giấy cắt style E (SK-107): bốn chiếc lá rụng khác hình nhau (tròn, dài răng cưa, xẻ thuỳ, hình kim hay lá nhỏ) xếp cách đều trên nền gỗ, nhìn thẳng từ trên xuống; không tay, không giấy có chữ, không chữ. Đổi sang giấy cắt 05/12 vì không có ảnh hợp giấy phép. Đây là cảnh làm Na nghĩ vậy, không lộ đáp án. Từ khoá tìm ảnh (EN): four different fallen leaves flat lay illustration
image.alt.en: Four different fallen leaves laid out flat
image.alt.vi: Bốn chiếc lá rụng khác nhau xếp phẳng
hint.en: Think about which features you could use for these four leaves.
hint.vi: Em nghĩ xem có thể dùng những đặc điểm nào của bốn chiếc lá.
explanation_correct.en: Different clear features can split the same group, so keys can differ.
explanation_correct.vi: Những đặc điểm rõ ràng khác nhau đều chia được một nhóm, nên khoá có thể khác nhau.
explanation_wrong.en: It is true. Edge and shape can each split these four leaves.
explanation_wrong.vi: Câu này đúng. Mép lá hay hình lá đều tách được bốn chiếc lá.
feedback_false.en: You could split leaves by edge first, or by shape first.
feedback_false.vi: Em có thể tách lá theo mép trước, hay theo hình trước.
> DOK 3: bắt lỗi lời Na (ý sai `only_one_key`: nghĩ khoá như đáp án có sẵn, chỉ một cách đúng). Gợi ý trỏ hình bốn lá, không trỏ câu cuối đoạn năm. `explanation_correct` đứng một mình (thẻ ôn), mười hai từ. SK-192: lời Na đổi thành câu đúng (bé nghĩ chỉ có một khoá sẽ cãi), `answer` true, `version` 1 → 2. Lời Na mười một từ.

## Câu hỏi mở

> Câu "Vì sao…" (DOK 3): bé nối đoạn bốn (đặc điểm không đổi), đoạn hai (quan sát được, ai cũng trả lời giống nhau) với một câu hỏi cụ thể. Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: ae25c3d1-63c3-41f4-af6f-6cd76a8e63e7
type: open_response
version: 1
dok: 3
prompt.en: Why is "Is it big?" a poor question for a key?
prompt.vi: Vì sao "Nó có to không?" là câu hỏi kém cho một khoá phân loại?
image.brief: Dùng lại hình `read_p5`.
image.alt.en: Four leaves sorted into pairs in two different ways
image.alt.vi: Bốn chiếc lá chia cặp theo hai cách khác nhau
hints.1.en: Think about a young animal and a grown-up one.
hints.1.vi: Em nghĩ tới một con vật non và một con đã trưởng thành.
hints.2.en: Think about whether two people would always agree.
hints.2.vi: Em nghĩ xem hai người có luôn đồng ý với nhau không.
sample.en: Big is not a clear feature. A young animal is small, then grows. Two people may judge size differently. A good key asks about features that stay the same.
sample.vi: To không phải đặc điểm rõ ràng. Con vật non thì nhỏ, rồi lớn lên. Hai người có thể nhìn to nhỏ khác nhau. Khoá tốt hỏi về những đặc điểm không thay đổi.
> Câu hỏi mười từ; câu mẫu hai mươi chín từ (giới hạn bốn mươi), câu dài nhất mười từ. Hình mượn đoạn năm (hai cách chia lá), không có chữ trả lời.

#### point open_grows
text.en: Size changes as it grows
text.vi: Cỡ thay đổi khi lớn lên
#### point open_judge
text.en: People judge size differently
text.vi: Mỗi người nhìn to nhỏ khác nhau
#### point open_same
text.en: Use features that stay the same
text.vi: Dùng đặc điểm không thay đổi

## Từ vựng

> Bốn từ core (classification key, identify, split, observable), không từ `extra`. Cả bốn in đậm một lần ở phần Đọc: `**classification key**`, `**identify**` (đoạn một), `**splits**` (`split`), `**observable**` (đoạn hai). `feature` core Explorer *Cơ thể của em*; `branch` core Explorer *Cây quanh em* (nghĩa cành cây): không dùng làm từ mới.

### classification_key
id: e8aba856-b147-427d-98a2-8588d1d6c4d2
tier: core
term.en: classification key
term.vi: khoá phân loại
example.en: A classification key helped us name the beetle under the log.
example.vi: Khoá phân loại giúp chúng em gọi đúng tên con bọ dưới khúc gỗ.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: A group of four animals splitting into two pairs
image.alt.vi: Nhóm bốn con vật tách thành hai cặp

### identify
id: 2212e5d4-46d4-4910-bfc1-8add791bca4a
tier: core
term.en: identify
term.vi: nhận ra (gọi đúng tên)
example.en: You can identify a spider by counting its eight legs.
example.vi: Em có thể nhận ra con nhện bằng cách đếm tám chân của nó.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A spider resting on a green leaf
image.alt.vi: Con nhện đậu trên chiếc lá xanh

### split
id: 8b59071b-1719-4168-a4b6-5aa4f054c162
tier: core
term.en: split
term.vi: chia, tách
example.en: The question about wings splits the group into two.
example.vi: Câu hỏi về cánh chia nhóm thành hai.
image.brief: Dùng lại hình `q2_question`.
image.alt.en: The animals splitting into two pairs on two branches
image.alt.vi: Bốn con vật tách thành hai cặp trên hai nhánh

### observable
id: 27d96110-6ebe-493c-a3f2-6529c3f7a041
tier: core
term.en: observable
term.vi: quan sát được
example.en: The number of legs is an observable feature.
example.vi: Số chân là một đặc điểm quan sát được.
image.brief: Dùng lại hình `exp_pred_flat`.
image.alt.en: A flat seed beside a plump, round bean
image.alt.vi: Hạt dẹt bên hạt đậu tròn căng

## Thưởng

### leafy_seadragon
id: 60c867b0-f95f-4e7a-8d3a-67574b342d9c
set: variety_of_life
rarity: common
name.en: Leafy seadragon
name.vi: Rồng biển lá
tag.en: A fish that looks like seaweed
tag.vi: Chú cá trông như rong biển
fact.en: It looks like drifting seaweed, but it is a fish with a backbone!
fact.vi: Trông nó như rong biển trôi, nhưng nó là cá, có xương sống!
image.brief: [ảnh] Một con rồng biển lá (*Phycodurus eques*) màu vàng nâu với những dải như lá rong, bơi giữa nước biển xanh hay bên rong biển. Commons CC0 hay CC BY (không CC BY-SA); ưu tiên ảnh dưới biển; nếu ảnh thuỷ cung thì không thấy kính có chữ, không biển tên, không người. Thẻ vuông: con cá giữa khung. Từ khoá tìm ảnh (EN): leafy seadragon Phycodurus eques
image.alt.en: A yellow-brown fish covered in leaf-like flaps
image.alt.vi: Chú cá vàng nâu phủ những dải như lá
> [CẦN KIỂM] Rồng biển lá sống ở vùng biển nam và tây nước Úc, thuộc họ cá ngựa, có xương sống; các phần phụ như lá giúp ngụy trang giữa rong. Nguồn (chưa mở): Australian Museum, "Leafy Seadragon"; Encyclopaedia Britannica, "Sea dragon". Thẻ nối ý bài: khoá hỏi đặc điểm (xương sống), không hỏi trông giống gì. `fact` không trùng chữ đoạn đọc. Bộ thẻ `variety_of_life` là đề xuất (xem bài 5).

## Ghi chú cho hoạ sĩ

- **Ảnh thật mới:** w1 (bộ xương rắn hay cá, nền trơn), `read_p1` (bọ cánh cứng trên gỗ mục), `read_p3` (con nhện trên lá, đủ tám chân), thẻ thưởng (rồng biển lá). `q6` (bốn lá rụng khác hình trên nền gỗ) là giấy cắt vì không có ảnh hợp giấy phép; bốn lá xếp hàng đều, không chia cặp như `leafKey`. Không CC BY-SA, không ảnh AI, không rawpixel; không tay, không người, không lọ bắt côn trùng.
- **Mẫu giấy cắt của bài (đề xuất tên trong kit chủ đề):**
  - `keySplit`: nhóm bốn con vật (ong, bướm, nhện, giun) và dải giấy rẽ nhánh (đoạn hai khung ngang; năm thẻ q2 khung `order_item`, mỗi thẻ một chặng tách). Dải giấy là nhánh, **không mũi tên**, không chữ "yes/no", không dấu hỏi.
  - `threeFrogs`: ba con ếch cùng loài (non nhỏ xanh; trưởng thành to xanh; trưởng thành to nâu xám) (đoạn bốn); ba `think` khung tròn cùng lá súng.
  - `leafKey`: bốn lá rụng (tròn mép trơn, dài răng cưa, xẻ thuỳ, hình kim) chia cặp theo hai cách (đoạn năm, khung 2:1 dùng chung câu hỏi mở 5:2).
  - `seedTraits`: hạt khô trong khung tròn (hạt bí dẹt bên hạt đậu tròn; hạt hướng dương lấp lánh; hai hạt đậu hai màu nâu gần nhau) (ba Dự đoán, ba Quan sát dùng lại).
  - Bộ thí nghiệm: đĩa trắng có bốn nhóm hạt khô (đậu đỏ, hướng dương, bí, ngô); tờ giấy trên bàn gỗ, bốn hạt, bút chì; cốc giấy nhỏ úp một hạt; "dòng chữ" là nét kẻ xám mờ, không chữ thật. Không bao bì, không nhãn hiệu.
  - `stackKey`: nền bảng 5:6 năm dải giấy ngang màu nhạt (không hình, không chữ); năm thẻ vuông (vi khuẩn trong vòng sáng, dương xỉ, nấm mũ trên gỗ, ếch đang nhảy, nhện nâu).
  - `frogLizard`: ếch xanh và thằn lằn nâu cạnh nhau (hình câu q4; năm lựa chọn khung tròn làm nổi một bộ phận).
  - `fourBugs`: ong, bướm, nhện, bọ cạp (hình câu q5; bốn lựa chọn khung dọc 4:5). Bọ cạp nhỏ, càng khép, không giơ đuôi doạ.
- **Không vẽ** mũi tên, chữ, số, dấu hỏi, dấu tích, kính lúp, tay. "Làm nổi" là giấy sáng hơn hay viền giấy sáng, không vẽ vòng khoanh.
- **Chuỗi cùng cảnh (luật khung 8):** bốn lựa chọn w2 cùng khung tròn; ba `think` cùng lá súng; năm thẻ Chơi cùng nền; ba Dự đoán cùng khung tròn; các bước thí nghiệm cùng tờ giấy; năm thẻ q2 cùng bốn con vật; bốn thẻ q3 cùng khung ngang; năm lựa chọn q4 cùng cặp ếch, thằn lằn; bốn lựa chọn q5 cùng bốn con vật.
- **Số hình cần làm:** ảnh thật mới bốn; hình vẽ giấy cắt mới năm mươi mốt (đếm lại 05/12 sau khi `q6` đổi sang giấy cắt; `q6`, `read_p2`, `read_p4`, `read_p5`, ba `think`, nền Chơi, năm thẻ Chơi, bốn lựa chọn w2, ba Dự đoán, năm bước, năm thẻ q2, bốn thẻ q3, hình câu q4 và năm lựa chọn q4, hình câu q5 và bốn lựa chọn q5). Mượn bài 6: w2 (`arrange_decompose`).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu q3 (ẩn) | 2 |
| `read_p2` | đoạn hai, hình câu q1 (hiện), từ `classification_key` | 3 |
| `read_p3` | đoạn ba, hình câu w3 (hiện), từ `identify` | 3 |
| `read_p5` | đoạn năm, hình câu q2 (ẩn), câu hỏi mở (hiện) | 3 |
| `q2_question` | thẻ q2 (hiện), từ `split` | 2 |
| `exp_pred_flat` | Dự đoán, Quan sát, từ `observable` | 3 |
| `exp_pred_pretty`, `exp_pred_dark` | Dự đoán, Quan sát | 2 |
| còn lại | một chỗ | 1 |

- Bài 6: `arrange_decompose` thành ba chỗ (thẻ Chơi, từ `mould` bài 6; w2 bài 7, ẩn).
- Trong lượt, ảnh hiện: w1, bốn lựa chọn w2, `read_p3` (w3), `read_p2` (q1), năm thẻ q2, bốn thẻ q3, năm lựa chọn q4, bốn lựa chọn q5, `q6`, `read_p5` (câu hỏi mở). Không ảnh nào hiện hai lần (`read_p5` ở q2 bị ẩn). `w2_fungi` (nấm mũ) và thẻ Chơi `arrange_mushroom` là hai hình khác nhau.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` ×2 (w1 ôn `da-dang-su-song/dong-vat-co-xuong-song`, bài 2 người A; w3 ôn `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`, Explorer), `single_choice` (w2 ôn `da-dang-su-song/xep-nhom-vi-sinh-vat`). Đọc: `read_passage` (năm đoạn, `stop.after: 3`, ba `think`, không `fact`, bốn từ in đậm: `**classification key**`, `**identify**`, `**splits**`, `**observable**`), `word_list` (bốn core). Chơi: `arrange_board` `stack` (năm tầng có nhãn, không ô mốc, năm thẻ bé đặt, `background_image` 5:6). Thí nghiệm: `home_experiment` "Build a seed key" (bốn đồ: `seeds`, `plate`, `paper`, `pencil`; ba Dự đoán, năm bước, ba Quan sát; nhãn Dự đoán là câu hỏi trong ngoặc kép). Quiz: `true_false` ×2 (q6 lời Na), `order_sequence` (năm thẻ), `fill_blank_bank` (bốn thẻ), `multi_choice` (năm lựa chọn, một đúng), `single_choice`. DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `leafy_seadragon` (`common`, bộ `variety_of_life` đề xuất).
- **Nhãn tầng `stack`:** năm nhãn là câu hỏi ngắn có dấu "?" (EN tối đa mười tám ký tự). Nhờ ios-dev xem nhãn tầng trái vừa khung trên iPhone 16 (SK-080 mục 7: nhãn tầng là thẻ giấy bên trái); tràn thì báo content-editor rút chữ.
- **Recall và ảnh mượn:** w1 trỏ bài 2 (người A), w2 trỏ bài 6 và mượn `arrange_decompose` bài 6. Chạy `ids` theo thứ tự bài 1 → 8.
- **Tham chiếu:** `misconception: only_one_key` (q6) → `_topic.md` (đề xuất).
- **Thí nghiệm:** `experiment_topic_count` tính bài này và bài 1 (người A): hai trên tám; bài 5, 6, 8 không có.
- **Dạng Chơi bài 5–8 (đổi so với khung của người A, giữ luật kề nhau):** stack · cycle · stack · axis. Bài 7 giữ `stack` (khoá chạy từ trên xuống, nhãn tầng là câu hỏi) thay vì `row` khung gợi ý, vì `row` không có nhãn ô nên không hiện được câu hỏi của khoá; bài 8 vì thế không được `stack`, dùng `axis`.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 44 · 46 · 41 · 43 · 38 = 212; câu Dừng lại nghĩ mười lăm (hai câu); câu hỏi mở 10; câu mẫu 29; giải thích thí nghiệm 34. Câu EN dài nhất mười lăm từ (`explanation_correct` q2, q6; `feedback` `arrange_frog`, `arrange_fern`).
- **Giọng đọc:** VI không chữ số; nghe thử "khoá phân loại", "quan sát được", "dương xỉ", "nấm mũ", "bọ cạp", "bọ chân chạy", "thằn lằn", "rồng biển lá", "ngủ đông", "hạt bí", "hạt hướng dương", "sẫm màu". EN nghe thử "classification key", "identify", "observable", "scorpion", "seadragon", "hibernate".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** classification key, identify, observable, splits, creature, log, measure, beetle, ground beetle, scorpion, lizard, scaly, amphibians, reptiles, vertebrates, fern, mushroom, bacterium, opinion, plump, sunflower, secretly, pollinate, decompose, hibernate, hedgehog, seadragon, seaweed.
