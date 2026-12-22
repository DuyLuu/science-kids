---
id: e2c41a20-8702-4089-8b02-114cd93a5065
topic: di-truyen-va-thich-nghi
slug: di-truyen-hay-moi-truong
order: 2
stage: core
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: causal_chain
---

## Tiêu đề
en: Inherited or from the environment?
vi: Do di truyền hay do môi trường?
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (`evolution-and-inheritance` bài 2).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-109, ngày 05/12/2026, người A. Mọi dòng `id:` để trống; dev chạy `ids` sau bài 1.

## Mục tiêu
en: I can tell if a feature is inherited or comes from the environment.
vi: Em phân biệt được một đặc điểm là do di truyền hay do môi trường.
> Mười ba từ EN. G1–G5: một cách nhìn chung về sinh vật; ví dụ hổ, hồng hạc, ngựa, cây, không ví dụ người (ticket SK-109 Luật riêng: không "em cao vì ăn nhiều", không "em giống bố").

## Ý chính
1.en: Some features come from the parents, like a tiger cub's stripes.
1.vi: Có đặc điểm đến từ bố mẹ, như vằn của hổ con.
2.en: Some features come from what is around a living thing.
2.vi: Có đặc điểm đến từ những gì xung quanh sinh vật.
3.en: A feature gained during life is not passed on to the young.
3.vi: Đặc điểm có được trong đời không truyền sang con.
> Từ cụ thể tới trừu tượng: đặc điểm từ bố mẹ → đặc điểm từ những gì xung quanh (môi trường) → đặc điểm có được trong đời không truyền sang con (ý sai `acquired_traits_inherited`). Câu EN mười một, mười, mười hai từ. K8: cả ba ý không có thuật ngữ mới; `environment` chỉ ở đoạn ba, sau câu tả. Ý "nhiều đặc điểm do cả hai" và phép thử "đổi một thứ" nằm ở đoạn năm (trả lời câu hỏi trục) và câu q5.
> Ghép ý chính với **câu đầu** đoạn đọc (đếm tay 09/12, từ nội dung đã cắt đuôi): ý một ↔ đoạn một (câu đầu "A tiger cub is born with stripes, like its parents.": chung tiger, cub, stripe, parent = 4; đoạn bốn, năm chung feature = 1). Ý hai ↔ đoạn ba (câu đầu "What is around a living thing can change how it looks.": chung around, living, thing = 3; đoạn bốn, năm chung feature = 1; đoạn hai "Can food change how a flamingo looks?" chung 0). Ý ba ↔ đoạn bốn (câu đầu "Can a feature gained during life pass to the young?": chung feature, gain, life, pass, young = 5; đoạn năm chung feature = 1). Cần `--key-points` máy xác nhận.
> K1–K16 (SK-154, 09/12): bậc **viết lại chữ**; trước trượt khoảng 9/16 (K1 đoạn hai mở bằng `environment`; K3 `environment`, `pigments`, `diet`, `scar` ở câu đầu hay trước câu tả; K4 không so sánh; K5 thiếu câu hỏi trục; K8 ý hai, ba có thuật ngữ; K10 q4 "habitat", "sunlight", q1 "trimmed fur" ngoài đoạn; K11 `w1_bed`, `q1_haircut` vô lý; K12 gợi ý q1 nhắc "people"; K15 đoạn hai năm sự kiện) → sau 0/16 tự chấm. K14 tay = 4 (environment, diet, pigment, scar); `inherit`, `variation` đã học ở bài 1; `algae`, `cutting` đã học (*Đa dạng sự sống*, *Vòng đời*). Máy đo HEAD = 3 (environment, pigments, diet).
> Soát K3, K5, K8, K10, K13: K3 `pigment` sau "hold a pink colour", `diet` sau "What an animal eats is", `environment` sau cả cảnh cành giâm, `scar` sau "A cut on a horse's leg heals into a"; K5 câu hỏi trục dưới `## Đọc`, câu hỏi dẫn ở đoạn hai và bốn, đoạn năm trả lời, từ nối So (đoạn ba), But (đoạn bốn); K8 xem dòng trên; K10 mọi câu có `> dựa trên đoạn n`; K13 giải thích, gợi ý, phản hồi ≤ 15 từ (đếm tay), có "vì/nên/so" hay so sánh.

## Khởi động

> Hai câu, DOK một: w1 ôn bài 1 (con thừa hưởng đặc điểm từ cả bố và mẹ); w2 ôn Explorer *Sinh vật sống ở đâu?* bài 5 (cây cần ánh sáng), làm nền cho đoạn ba (cây ở chỗ râm).

### w1
id: 05e0ed3e-9653-45e3-9230-fc628bc968e3
format: single_choice
version: 2
dok: 1
recall_from.kind: lesson
recall_from.lesson: di-truyen-va-thich-nghi/con-giong-bo-me
prompt.en: Where do a puppy's inherited features come from?
prompt.vi: Những đặc điểm di truyền của chó con đến từ đâu?
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 4:3, nền kem: một chú chó con ngồi một mình trên thảm cỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): puppy sitting alone on grass illustration
image.alt.en: A puppy sitting on the grass
image.alt.vi: Chó con ngồi trên cỏ
hint.en: Remember the calf with its mother's face and its father's coat.
hint.vi: Em nhớ lại con bê có mặt giống mẹ và bộ lông giống bố.
explanation_correct.en: Yes. Each parent gives a handful of features, so the puppy gets both.
explanation_correct.vi: Đúng rồi. Mỗi bên bố mẹ cho con một nắm đặc điểm, nên chó con nhận từ cả hai.
explanation_wrong.en: The answer is both of its parents. Each one gives a handful of features.
explanation_wrong.vi: Đáp án là cả bố và mẹ. Mỗi bên cho con một nắm đặc điểm.
> dựa trên bài được trỏ `di-truyen-va-thich-nghi/con-giong-bo-me` đoạn hai (con nhận đặc điểm từ cả mẹ lẫn bố; nắm hạt cườm). SK-154: lựa chọn sai `w1_bed` (cái ổ, vô lý; K11) đổi thành `w1_siblings` "từ anh chị em của nó" (ý sai bé nghĩ thật; bài 1 đoạn ba nói con cùng bố mẹ khác nhau, không truyền cho nhau): `version` 1 → 2; **hình mới** (designer). Bốn lựa chọn giấy cắt khung dọc 4:5, nền kem; hình câu hỏi giấy cắt (app ẩn), `alt` không gọi tên đáp án. `w1_food` ("thức ăn") là ý sai bé nghĩ thật; bài này đoạn hai nói rõ thức ăn đổi vẻ ngoài chứ không phải đặc điểm di truyền.

#### option w1_both
correct: true
label.en: From both of its parents
label.vi: Từ cả bố và mẹ
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung dọc 4:5, nền kem: chó mẹ và chó bố đứng hai bên, chó con ngồi giữa. Bốn lựa chọn cùng nền. Không đường nối, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mother dog father dog puppy between illustration
image.alt.en: A mother dog and a father dog with their puppy
image.alt.vi: Chó mẹ, chó bố và chó con

#### option w1_mother
correct: false
feedback.en: The father passes on features too, not just the mother.
feedback.vi: Chó bố cũng truyền đặc điểm cho con, không chỉ chó mẹ.
label.en: From its mother alone
label.vi: Từ riêng mẹ
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: chỉ một chó mẹ đứng một mình. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mother dog standing alone illustration
image.alt.en: A mother dog standing alone
image.alt.vi: Một chó mẹ đứng một mình

#### option w1_food
correct: false
feedback.en: Food helps a puppy grow, but parents are who pass on features.
feedback.vi: Thức ăn giúp chó con lớn, nhưng bố mẹ mới là bên truyền đặc điểm.
label.en: From the food it eats
label.vi: Từ thức ăn nó ăn
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: một cái bát trơn đầy hạt thức ăn cho chó. Bát không chữ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): bowl of dog food illustration
image.alt.en: A bowl full of dog food
image.alt.vi: Một bát đầy thức ăn cho chó

#### option w1_siblings
correct: false
feedback.en: Brothers and sisters get features from the same parents, not from each other.
feedback.vi: Anh chị em nhận đặc điểm từ cùng bố mẹ, không nhận từ nhau.
label.en: From its brothers and sisters
label.vi: Từ các anh chị em của nó
image.brief: [hình vẽ, MỚI SK-154] Giấy cắt style E, cùng nền kem, khung dọc 4:5: ba chó con cùng một lứa nằm sát nhau (không có chó lớn), mỗi con hơi khác màu đốm. Bốn lựa chọn cùng nền. Không mũi tên, không chữ, không người. Từ khoá tìm ảnh (EN): three puppies of one litter lying together illustration
image.alt.en: Three puppies lying close together
image.alt.vi: Ba chó con nằm sát nhau

### w2
id: 472a4152-c1a7-469b-88c3-f9b8f2076450
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: sinh-vat-song-o-dau/noi-song-cua-cay
prompt.en: Plants need light to grow well.
prompt.vi: Cây cần ánh sáng để mọc tốt.
image.brief: [ảnh] Một chậu cây lá xanh đặt trên bậu cửa sổ có nắng chiếu vào (Commons CC0, CC BY). Chậu trơn, không nhãn, không chữ, không người, không tay. Từ khoá tìm ảnh (EN): potted plant sunny windowsill
image.alt.en: A green potted plant on a sunny windowsill
image.alt.vi: Chậu cây xanh trên bậu cửa sổ có nắng
answer: true
hint.en: Think about where plants grow best in a garden.
hint.vi: Em nghĩ xem trong vườn, cây mọc tốt nhất ở chỗ nào.
explanation_correct.en: Yes. Leaves use light to make food for the plant.
explanation_correct.vi: Đúng rồi. Lá dùng ánh sáng để làm thức ăn cho cây.
explanation_wrong.en: It is true. Plants need light, water and air to grow well.
explanation_wrong.vi: Câu này đúng. Cây cần ánh sáng, nước và không khí để mọc tốt.
feedback_false.en: Without light, a plant cannot make its own food.
feedback_false.vi: Không có ánh sáng, cây không tự làm được thức ăn.
> dựa trên bài được trỏ `sinh-vat-song-o-dau/noi-song-cua-cay` (Explorer *Sinh vật sống ở đâu?* bài 5: cây cần ánh sáng để mọc tốt; còn slug `noi-song-cua-cay`, đã grep 09/12). Nền cho đoạn ba (cây ở chỗ râm).

## Đọc

> Câu hỏi trục: How can we tell where a feature comes from? · Làm sao biết một đặc điểm đến từ đâu?
> Năm đoạn, hai trăm lẻ ba từ EN (đếm tay 09/12: 34 · 38 · 46 · 44 · 41), mỗi câu tối đa mười hai từ. Ký tự EN (bỏ `**`, đếm tay): 177 · 217 · 234 · 227 · 228; VI khoảng 175 · 214 · 235 · 235 · 240. Đoạn ba EN 234 (≤ 235 vì VI có thể ≥ 235); không đoạn nào VI quá 245. Nhờ máy đếm lại.
> Mạch: đặc điểm sinh ra đã có (hổ con, nhện) → thức ăn có đổi vẻ ngoài không: hồng hạc xám thành hồng (đoạn hai) → vậy những gì xung quanh đổi được vẻ ngoài: hai cành giâm giống hệt nhau, ở nắng và râm thì khác nhau, đó là môi trường (đoạn ba) → nhưng đặc điểm có được trong đời không truyền sang con: sẹo ngựa, hồng hạc hồng vẫn có chim con xám (đoạn bốn) → trả lời: nhiều đặc điểm do cả hai; muốn biết, đổi một thứ và giữ mọi thứ khác như nhau (đoạn năm).
> Dừng lại nghĩ sau đoạn ba: ngựa có sẹo, ngựa con có sẹo không; đoạn bốn trả lời.
> Từ in đậm: pigment, diet (đoạn hai), environment (đoạn ba), scar (đoạn bốn); mỗi từ đứng sau câu tả (K3). Không in đậm `inherit`, `variation` (bài 1), `algae` (*Đa dạng sự sống* bài 6), `fair test` (Discoverer). `scar` là từ thường (máy HEAD không đếm), vẫn giữ trong khối từ vựng.
> So sánh, nối ôn (K4): ý "thông tin truyền từ bố mẹ" nối lại nắm hạt cườm ở bài 1 (đoạn một); "những gì xung quanh" tả bằng cảnh cụ thể (nắng, râm, thức ăn), không trừu tượng; hai cành giâm là bản sao (đã học) làm "phép thử".
> K16: đoạn một có "tám chân" (một số); không đoạn nào có hai số.

### read
id: cf91037c-a1d4-4167-9c22-2d7fb2649762
type: read_passage
version: 1
stop.after: 3
stop.question.en: A horse gets a scar on its leg. Will its foal be born with one?
stop.question.vi: Một con ngựa bị sẹo ở chân. Ngựa con của nó sinh ra có sẹo không?

#### paragraph read_p1
text.en: A tiger cub is born with stripes, like its parents. A spider is born with eight legs. Remember the handful of beads each parent gives. Features that come this way are inherited.
text.vi: Hổ con sinh ra đã có vằn, giống bố mẹ. Nhện sinh ra đã có tám chân. Em nhớ nắm hạt cườm mà mỗi bên bố mẹ trao cho con nhé. Đặc điểm có theo cách này gọi là đặc điểm di truyền.
image.brief: [ảnh] Một hổ mẹ và một hổ con nằm cạnh nhau trên cỏ hay đá, thấy rõ vằn của cả hai (Commons CC0, CC BY, **không** CC BY-SA). Con vật hoang dã: không chuồng, lưới, hàng rào, tường, người, chữ. Từ khoá tìm ảnh (EN): tiger mother and cub stripes
image.alt.en: A tiger mother and her striped cub
image.alt.vi: Hổ mẹ và hổ con có vằn
> 34 từ; câu dài nhất 10 từ. Mở bằng thứ bé đã thấy (K1); câu ba nối lại nắm hạt cườm của bài 1 (đã học, K1, K4); `inherited` đã học ở bài 1 (không in đậm). Sự kiện mới: hổ con, nhện, đặc điểm có theo cách này; câu đỡ: nhắc hạt cườm. Bỏ "leaf shape", "eye colour" (K10: "màu mắt" gợi ví dụ người; câu cũ ngoài ví dụ đoạn đọc).
> [CẦN KIỂM] Hổ con sinh ra đã có vằn; kiểu vằn mỗi con một khác. Nguồn (chưa mở): Smithsonian's National Zoo, "Tiger"; San Diego Zoo Wildlife Alliance, "Tiger".

#### paragraph read_p2
text.en: Can food change how a flamingo looks? A flamingo chick hatches grey. Tiny shrimps and algae hold a pink colour, called a **pigment**. The chick eats them, so its feathers slowly turn pink. What an animal eats is its **diet**.
text.vi: Thức ăn có làm đổi vẻ ngoài của hồng hạc không? Hồng hạc con nở ra màu xám. Tôm tí hon và tảo chứa một màu hồng, gọi là sắc tố. Chim con ăn chúng, nên lông dần chuyển hồng. Thứ con vật ăn gọi là chế độ ăn của nó.
image.brief: [ảnh] Một chim hồng hạc con lông xám bông đứng cạnh một hồng hạc trưởng thành màu hồng, trên bùn nông ven hồ (Commons CC0, CC BY, **không** CC BY-SA). Không người, không chuồng, không vòng chân có chữ, không chữ. Từ khoá tìm ảnh (EN): grey flamingo chick with pink adult
image.alt.en: A grey flamingo chick next to a pink adult
image.alt.vi: Hồng hạc con màu xám cạnh hồng hạc lớn màu hồng
> 38 từ; câu dài nhất 11 từ (câu ba). Hai từ in đậm: `**pigment**` đứng sau "hold a pink colour", `**diet**` đứng sau "What an animal eats is" (K3). Sự kiện mới: chim con nở màu xám, tôm và tảo chứa màu hồng, chim ăn thì lông chuyển hồng; câu đỡ: câu hỏi mở đoạn, hai câu đặt tên. Bỏ câu về ngựa và sẹo (K15, chuyển sang đoạn bốn).
> [CẦN KIỂM] Hồng hạc con nở ra lông tơ xám hay trắng; màu hồng đến từ sắc tố ca-rô-ti-nô-ít trong tôm nước mặn và tảo, mất khoảng hai tới ba năm mới hồng hẳn. Nguồn (chưa mở): San Diego Zoo Wildlife Alliance, "Flamingo"; Smithsonian's National Zoo, "American flamingo". VI "sắc tố" không nêu tên chất (không cần cho bé).

#### paragraph read_p3
text.en: So what is around a living thing can change how it looks. Take cuttings from one plant, so they are exact copies. Grow one in sun and one in deep shade. The shaded one grows tall, thin and pale. We call all of this its **environment**.
text.vi: Vậy những gì ở quanh một sinh vật có thể đổi vẻ ngoài của nó. Cành giâm lấy từ một cây nên giống hệt nhau. Trồng một cành ở chỗ nắng, một cành ở chỗ râm. Cành ở chỗ râm mọc cao, mảnh và nhợt. Ta gọi tất cả những điều này là môi trường.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `twoPots`, khung ngang 3:2: hai chậu trơn giống hệt nhau, cùng một loại cây; chậu trái dưới nắng (vệt nắng vàng), cây thấp, rậm, lá xanh đậm; chậu phải trong bóng râm (nền xám xanh), cây cao, thân mảnh, lá nhỏ, màu xanh nhạt hơi vàng. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): two pots same plant sun bushy shade tall pale illustration
image.alt.en: Bushy plant in sun, tall pale copy in shade
image.alt.vi: Cây rậm ngoài nắng, cây giống hệt mọc cao, nhợt trong râm
> 46 từ; câu dài nhất 11 từ (câu hai). Mở bằng điều quen vừa thấy ở đoạn hai (K1), từ nối "So" (K5). `**environment**` ở câu cuối, sau khi tả nắng và râm (K3). Sự kiện mới: những gì xung quanh đổi vẻ ngoài; cành giâm ở nắng và râm; cây ở râm cao, mảnh, nhợt = ba; câu đỡ: nhắc cành giâm là bản sao, câu đặt tên. Cành giâm là bản sao: ôn *Vòng đời* bài 5, không dạy lại. Bỏ "Same information, different environment…" (ý đã nằm ở câu q2).
> [CẦN KIỂM] Cây thiếu sáng mọc vống: thân dài, mảnh, lá nhạt màu (hiện tượng vống cây). Nguồn (chưa mở): Royal Horticultural Society, "Leggy seedlings"; University of Minnesota Extension, "Light for plants".

#### think read_think_same
label.en: Yes, the same scar
label.vi: Có, cùng vết sẹo
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung tròn: ngựa mẹ nâu đứng, một vệt nhạt đã lành trên chân sau; ngựa con đứng cạnh có đúng vệt nhạt ấy ở cùng chỗ. Ba lựa chọn cùng nền đồng cỏ, cùng tư thế. Không máu, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mare and foal both with same leg scar illustration
image.alt.en: A mare and foal with the same leg scar
image.alt.vi: Ngựa mẹ và ngựa con có cùng vết sẹo ở chân

#### think read_think_none
label.en: No, smooth skin
label.vi: Không, da lành lặn
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: ngựa mẹ có vệt sẹo nhạt trên chân sau; ngựa con chân trơn, không vệt nào. Không máu, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mare with leg scar foal smooth legs illustration
image.alt.en: A mare with a leg scar, her foal with none
image.alt.vi: Ngựa mẹ có sẹo ở chân, ngựa con không có
> Hình này và hình đoạn bốn cùng ý; đoạn bốn là cảnh khác (ngựa nằm nghỉ), không dùng chung ảnh.

#### think read_think_smaller
label.en: A smaller scar
label.vi: Một vết sẹo nhỏ hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: ngựa mẹ có vệt sẹo nhạt trên chân sau; ngựa con có một vệt nhạt nhỏ hơn ở cùng chỗ. Không máu, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mare with scar foal with tiny scar illustration
image.alt.en: A scarred mare, her foal with a tiny scar
image.alt.vi: Ngựa mẹ có sẹo, ngựa con có vết sẹo nhỏ
> Câu hỏi mười bốn từ (hai câu, tám và sáu); lựa chọn dài nhất bốn từ. Ba hình là kết quả, không chấm; đoạn bốn trả lời. Sẹo vẽ là một đường nhạt đã lành, không máu (`_topic.md` An toàn).

#### paragraph read_p4
text.en: But can a feature gained during life pass to the young? A cut on a horse's leg heals into a **scar**. Its foal is still born with smooth skin. Pink flamingos still have grey chicks. So features gained during life are not passed on.
text.vi: Nhưng một đặc điểm có được trong đời có truyền sang con không? Vết đứt ở chân ngựa lành thành sẹo. Ngựa con vẫn sinh ra với da lành lặn. Hồng hạc màu hồng vẫn có chim con màu xám. Vậy đặc điểm có được trong đời không truyền sang con.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 3:2: một ngựa mẹ nằm nghỉ trên đồng cỏ, trên vai có một vệt nhạt đã lành; ngựa con nằm sát bên, bộ lông trơn, không vệt nào. Không máu, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): resting mare healed scar foal smooth coat illustration
image.alt.en: A resting mare with a healed scar, her foal unmarked
image.alt.vi: Ngựa mẹ có vết sẹo đã lành nằm cạnh ngựa con lành lặn
> 44 từ; câu dài nhất 11 từ (câu một). Câu hỏi dẫn ở câu một, từ nối "But" và "So" (K5). `**scar**` đứng sau "A cut on a horse's leg heals into a" (K3). Sự kiện mới: ngựa con sinh ra da lành, hồng hạc hồng vẫn có chim con xám, đặc điểm có được trong đời không truyền = ba; câu đỡ: câu hỏi, câu đặt tên sẹo. Đoạn bác ý sai `acquired_traits_inherited` bằng hai bằng chứng (ngựa, hồng hạc); câu q6 dùng ví dụ thứ ba (cây cong vì gió) để bé suy luận. Bỏ "Each chick must eat the right food…" và "Only inherited information passes to offspring" (K15; ý đã nằm ở câu kết).

#### paragraph read_p5
text.en: A sunflower seed holds information to grow tall. But in dry, shady soil, the plant stays short. To find the cause, change one thing and keep the rest.
text.vi: Hạt hướng dương mang thông tin để cây mọc cao. Nhưng ở đất khô và râm, cây vẫn thấp. Để tìm nguyên nhân, em đổi một thứ và giữ nguyên các thứ còn lại.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 3:2: hai cây hướng dương cùng giống, cùng tuổi; cây trái mọc cao, bông to, đất ẩm sẫm màu dưới nắng; cây phải thấp, bông nhỏ, đất khô nứt, có bóng râm che. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): tall sunflower moist soil short sunflower dry shade illustration
image.alt.en: Tall sunflower in good soil, short one in dry shade
image.alt.vi: Hướng dương cao ở đất tốt, cây thấp ở chỗ khô râm
> 28 từ EN (đếm tay 09/12 vòng 2); câu dài nhất 11 từ (câu ba). **Đoạn cuối trả lời câu hỏi trục** bằng một ý: muốn biết đặc điểm đến từ đâu thì đổi một thứ, giữ phần còn lại (phép thử công bằng, Discoverer đã dạy `fair test`; nối q3, q5), có hạt hướng dương làm ví dụ. Sự kiện: hạt mang thông tin để cao, đất khô và râm thì thấp, phép thử đổi một thứ = ba. SK-154 vòng 2: bỏ câu "Many features depend on both" (hai ý, "both" mơ hồ) và câu "Then any difference…" (câu thứ tư); `explanation_correct` q3 đổi thành "the light is the cause". Bỏ câu chó con (K15, K10: không còn ví dụ thức ăn của chó con ngoài câu hỏi mở). Ký tự: EN 150, VI 152.

### new_words
id: c90cd8e4-5a86-4c7b-89f2-8ad328435dc5
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: environment, diet, pigment, scar

## Chơi

> Chuỗi `arrange_board` / `row` (khớp `thinking_tool: causal_chain`): "hồng hạc chuyển hồng thế nào", ý chính hai và ba. Năm ô, ô một đặt sẵn (chim non xám nở ra), bé đặt bốn thẻ: ăn tôm nhỏ và tảo → chim non ửng hồng → chim lớn hồng tươi → con của nó nở ra màu xám. Chế độ `check_all`. Bậc 1: `row` có ô mốc, không nhãn mũi tên.
> Điểm mấu chốt là thẻ cuối: chim bố mẹ đã hồng mà con vẫn nở ra xám, nên màu hồng không di truyền. Chuỗi đi một chiều (không phải vòng đời; G4 với *Vòng đời và sinh sản*).
> Năm thẻ giấy cắt style E mẫu `flamingoStory`, cùng nền hồ nước mặn nông màu xanh nhạt, crop vuông một trên một. `row` không có `background_image`.
> Nhãn thẻ dài nhất: EN "Its chick hatches grey" hai mươi hai ký tự, "Eats shrimp and algae" hai mươi mốt, từ dài nhất "hatches" bảy ký tự; VI "Con nó nở ra màu xám" hai mươi ký tự (luật SK-116: EN hai mươi hai, VI hai mươi mốt, từ EN mười).
> Khác Chơi bài 1 và bài 3 (`axis`). Câu q3 `order_sequence` là chuỗi khác (các bước phép thử công bằng), không lặp chuỗi này.
> dựa trên đoạn 2 (chim non nở màu xám; ăn tôm, tảo thì lông chuyển hồng) và đoạn 4 (hồng hạc màu hồng vẫn có chim con màu xám). SK-154: phản hồi thẻ `arrange_adult` bỏ "years" (đoạn đọc chỉ nói "dần dần"); chữ khác giữ, `version` 1.

### arrange
id: 883ce68d-d84b-412b-bb4d-c478d9ed3b8c
type: arrange_board
version: 1
layout: row
prompt.en: How does a flamingo turn pink? Put the story in order.
prompt.vi: Hồng hạc chuyển sang màu hồng thế nào? Em xếp câu chuyện theo thứ tự.
fixed: arrange_s1
messages.start.en: The grey chick is set. What does it need first?
messages.start.vi: Chim non màu xám đã đặt sẵn. Trước tiên nó cần gì?
messages.done.en: Yes! Pink comes from food, so every new chick starts grey.
messages.done.vi: Đúng rồi! Màu hồng đến từ thức ăn, nên chim con nào cũng nở ra màu xám.

#### slot arrange_s1
answer: arrange_hatch

#### slot arrange_s2
answer: arrange_eat

#### slot arrange_s3
answer: arrange_pinkish

#### slot arrange_s4
answer: arrange_adult

#### slot arrange_s5
answer: arrange_new_chick

#### card arrange_hatch
label.en: Grey chick hatches
label.vi: Chim non xám nở ra
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `flamingoStory`, vuông 1:1, nền hồ nông xanh nhạt: một chim hồng hạc non lông tơ xám đứng trên ụ bùn hình nón, cạnh mảnh vỏ trứng trắng. Năm thẻ cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): grey fluffy flamingo chick on mud nest eggshell illustration
image.alt.en: A fluffy grey chick on a mud nest
image.alt.vi: Chim non lông tơ xám trên ụ bùn

#### card arrange_eat
label.en: Eats shrimp and algae
label.vi: Ăn tôm nhỏ và tảo
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: hồng hạc non lông xám chân dài, cúi đầu lọc nước nông; trong nước có những con tôm tí hon màu hồng cam và những sợi tảo xanh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): grey young flamingo feeding tiny shrimp algae illustration
image.alt.en: A grey young flamingo feeding on tiny shrimps
image.alt.vi: Hồng hạc non màu xám đang ăn tôm tí hon
feedback.en: The colour starts with food. Can anything change before the bird eats?
feedback.vi: Màu hồng bắt đầu từ thức ăn. Có gì thay đổi được trước khi chim ăn không?

#### card arrange_pinkish
label.en: Pinkish young bird
label.vi: Chim non ửng hồng
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: hồng hạc non gần lớn, lông phần lớn trắng xám, ửng hồng nhạt ở cổ và cánh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): young flamingo pale with faint pink illustration
image.alt.en: A young flamingo with a faint pink blush
image.alt.vi: Hồng hạc non lông ửng hồng nhạt
feedback.en: Only a little pink shows. Has it eaten for long, or just a while?
feedback.vi: Màu hồng mới ửng nhẹ. Chim đã ăn lâu rồi, hay mới một thời gian?

#### card arrange_adult
label.en: Bright pink adult
label.vi: Chim lớn hồng tươi
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: hồng hạc trưởng thành màu hồng tươi, đứng một chân. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): bright pink adult flamingo one leg illustration
image.alt.en: A bright pink grown-up flamingo
image.alt.vi: Hồng hạc trưởng thành màu hồng tươi
feedback.en: Bright pink comes after a lot of eating. Early in the story, or late?
feedback.vi: Hồng tươi đến sau khi ăn rất nhiều. Đây là đầu câu chuyện hay về sau?

#### card arrange_new_chick
label.en: Its chick hatches grey
label.vi: Con nó nở ra màu xám
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: hồng hạc trưởng thành hồng tươi đứng cạnh ụ bùn, trên ụ là một chim non lông tơ xám mới nở. Chim non cùng dáng với thẻ `arrange_hatch` nhưng có chim bố mẹ hồng bên cạnh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): pink flamingo parent beside new grey chick illustration
image.alt.en: A pink parent beside its new grey chick
image.alt.vi: Hồng hạc bố mẹ màu hồng cạnh chim non xám
feedback.en: A pink parent stands by a grey chick. Could the parent be pink yet?
feedback.vi: Chim bố mẹ màu hồng đứng cạnh chim non xám. Chim bố mẹ đã hồng chưa?
> `feedback` hỏi về chính thẻ, không nói ô số mấy; EN dài nhất bảy mươi lăm ký tự (`arrange_eat`), VI dài nhất bảy mươi chín ký tự (`arrange_eat`). `start` bốn mươi sáu ký tự EN, `done` năm mươi tám ký tự EN, bảy mươi mốt VI (luật: bảy mươi tám EN, một trăm VI). Nhờ máy đếm lại.
> [CẦN KIỂM] Thứ tự: chim non nở ra lông xám → ăn tôm, tảo qua nhiều tháng → lông ửng dần → khoảng hai tới ba năm thì hồng tươi → con của chim hồng vẫn nở ra xám. Nguồn như đoạn hai.

## Quiz

> Hình tư duy: causal_chain (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `single_choice` bốn lựa chọn (q1, q5), `true_false` (q2; q6 lời Na), `order_sequence` (q3, format bắt buộc của chủ đề), `fill_blank_bank` (q4, câu Từ mới). Không `multi_choice`. Một câu misconception: q6 `acquired_traits_inherited`.
> Dãy format sc, tf, os, fbb, sc, tf (`_topic.md`); khác bài 1 (tf, sc, fbb, mc, sc, tf) và bài 3 (tf, fbb, sc, mc, sc, tf).
> Kiểu hình mỗi câu (kể cả hình câu hỏi bị ẩn): w1 giấy cắt; w2 ảnh; q1 giấy cắt; q2 giấy cắt; q3 giấy cắt; q4 giấy cắt; q5 giấy cắt; q6 ảnh.

### q1
id: ddb54430-bc13-4599-b45e-5dea488a8ffb
format: single_choice
version: 2
dok: 1
prompt.en: Which of these features is inherited?
prompt.vi: Đặc điểm nào dưới đây là do di truyền?
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 4:3: một đồng cỏ có vài con vật nhỏ ở xa và vài cây, không con nào nhìn rõ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): meadow with distant animals and trees illustration
image.alt.en: A sunny meadow with animals far away
image.alt.vi: Đồng cỏ đầy nắng, xa xa có vài con vật
hint.en: Ask: was the animal born with it, or did something change it?
hint.vi: Em hỏi: con vật sinh ra đã có sẵn, hay có điều gì làm nó đổi?
explanation_correct.en: Yes. A cub is born with stripes, so they come from its parents.
explanation_correct.vi: Đúng rồi. Hổ con sinh ra đã có vằn, nên vằn đến từ bố mẹ.
explanation_wrong.en: The stripes. A cub is born with them, so they come from its parents.
explanation_wrong.vi: Đáp án là vằn. Hổ con sinh ra đã có vằn, nên vằn đến từ bố mẹ.
> dựa trên đoạn 1 (hổ con sinh ra đã có vằn), đoạn 2 (hồng hạc, thức ăn), đoạn 3 (cây ở chỗ râm), đoạn 4 (sẹo). SK-154: DOK 1, nhớ lại ví dụ đoạn một. Lựa chọn sai `q1_haircut` ("bộ lông được tỉa", ngoài đoạn đọc, gợi tay người) đổi thành `q1_shade` "cây cao, nhợt khi mọc trong râm" (ví dụ đoạn ba): `version` 1 → 2; **hình mới** (designer). Gợi ý bỏ chữ "people". Bốn lựa chọn giấy cắt khung dọc 4:5, nền kem. Hình câu hỏi giấy cắt (app ẩn).

#### option q1_stripes
correct: true
label.en: A tiger cub's stripes
label.vi: Vằn của hổ con
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung dọc 4:5, nền kem: một hổ con ngồi, vằn đen rõ trên nền lông cam. Bốn lựa chọn cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): tiger cub sitting stripes illustration
image.alt.en: A striped tiger cub sitting
image.alt.vi: Hổ con có vằn đang ngồi

#### option q1_scar
correct: false
feedback.en: A scar comes from an injury, so the horse was not born with it.
feedback.vi: Vết sẹo đến từ một vết thương, nên con ngựa không sinh ra đã có.
label.en: A scar on a horse's leg
label.vi: Vết sẹo trên chân ngựa
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: một con ngựa nâu đứng, có một vệt nhạt đã lành trên chân trước. Không máu, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): horse healed scar front leg illustration
image.alt.en: A horse with a pale mark on its leg
image.alt.vi: Con ngựa có vệt nhạt trên chân

#### option q1_pink
correct: false
feedback.en: The pink comes from food, so flamingo chicks hatch grey.
feedback.vi: Màu hồng đến từ thức ăn, nên hồng hạc con nở ra màu xám.
label.en: A flamingo's pink feathers
label.vi: Bộ lông hồng của hồng hạc
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: một con hồng hạc trưởng thành màu hồng đứng một chân (khác thẻ Chơi: nhìn chính diện hơn, cổ cong khác). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): pink flamingo standing front view illustration
image.alt.en: A pink flamingo standing tall
image.alt.vi: Con hồng hạc màu hồng đứng thẳng

#### option q1_shade
correct: false
feedback.en: Shade made the plant tall and pale, so it comes from its surroundings.
feedback.vi: Bóng râm làm cây cao và nhợt, nên đặc điểm ấy đến từ nơi cây mọc.
label.en: A tall, pale plant that grew in shade
label.vi: Cây cao, nhợt mọc trong bóng râm
image.brief: [hình vẽ, MỚI SK-154] Giấy cắt style E, cùng nền kem, khung dọc 4:5: một cây non cao, thân mảnh, lá nhỏ màu xanh nhạt hơi vàng, mọc trong chậu trơn, có mảng bóng râm xám xanh phủ lên. Khác hình `read_p3` (không có chậu nắng bên cạnh). Bốn lựa chọn cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): tall thin pale plant in pot under shade illustration
image.alt.en: A tall, thin, pale plant in a pot in shade
image.alt.vi: Cây cao, mảnh, nhợt trong chậu dưới bóng râm
> Không dùng cây cong vì gió (để dành cho câu q6).

### q2
id: 77bc6a1c-c151-4872-9e71-ca1f8578525d
format: true_false
version: 1
dok: 2
prompt.en: Two cuttings from one plant look different. Their environment must cause this.
prompt.vi: Hai cành giâm từ một cây trông khác nhau. Điều này hẳn là do môi trường.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: Bushy plant in sun, tall pale copy in shade
image.alt.vi: Cây rậm ngoài nắng, cây giống hệt mọc cao, nhợt trong râm
answer: true
hint.en: Think about what was the same, and what was not, for each cutting.
hint.vi: Em nghĩ xem mỗi cành giâm có điều gì giống nhau, điều gì không.
explanation_correct.en: Yes. Cuttings are exact copies, so only their surroundings can differ.
explanation_correct.vi: Đúng rồi. Cành giâm là bản sao, nên chỉ nơi chúng mọc mới có thể khác.
explanation_wrong.en: It is true. The cuttings are exact copies, so the difference comes from their surroundings.
explanation_wrong.vi: Câu này đúng. Hai cành giâm giống hệt nhau, nên khác biệt đến từ nơi chúng mọc.
feedback_false.en: Cuttings from one plant are exact copies, so they have the same features.
feedback_false.vi: Cành giâm từ một cây là bản sao giống hệt, nên chúng có cùng đặc điểm.
> dựa trên đoạn 3 (cành giâm là bản sao; nắng và râm; "environment"). SK-154: DOK 2, suy ra từ hai ý (cành giâm là bản sao; những gì xung quanh đổi vẻ ngoài). Gợi ý 13 từ, không nêu đáp án (K12). Câu hỏi hai câu, tám và năm từ. Hình là hình đoạn ba (giấy cắt), app hiện hình này; hình tả tình huống, không có chữ "môi trường".

### q3
id: cce38758-39bc-4e0e-876d-150a379f9c15
format: order_sequence
version: 2
dok: 2
prompt.en: Test if light changes how a plant grows. Put the steps in order.
prompt.vi: Thử xem ánh sáng có làm cây mọc khác đi không. Em xếp các bước theo thứ tự.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 4:3: một bàn gỗ có túi hạt đậu, hai chậu trơn, một bình tưới, đặt cạnh cửa sổ có nắng. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): bean seeds two pots watering can by window illustration
image.alt.en: Bean seeds, two pots and a watering can
image.alt.vi: Hạt đậu, hai chậu và một bình tưới
answer: q3_seeds, q3_sow, q3_place, q3_compare
hint.en: What must you have before you can grow anything?
hint.vi: Em phải có gì trước khi trồng được cây?
explanation_correct.en: Yes. Only the light changes, so the light is the cause.
explanation_correct.vi: Đúng rồi. Chỉ có ánh sáng thay đổi, nên ánh sáng là nguyên nhân.
explanation_wrong.en: Start with seeds, then same soil, then sun and shade, then compare.
explanation_wrong.vi: Bắt đầu bằng hạt, rồi đất giống nhau, rồi nắng và râm, rồi so sánh.
> SK-154 vòng 2: bỏ chữ ngoài đoạn đọc (gieo hạt, chậu, "ba tuần", "bean"); nhãn thẻ chỉ dùng chữ đoạn ba và năm; khoá thẻ giữ nguyên; `version` 1 → 2. Hình câu hỏi và hình thẻ `q3_sow`, `q3_compare` còn nói đậu, bình tưới: designer tuỳ chọn làm gọn (không bắt buộc).
> dựa trên đoạn 5 (đổi một thứ, giữ phần còn lại) và đoạn 3 (cành ở nắng, cành ở râm; hạt, chậu là cách làm tương tự). SK-154: DOK 2, áp đoạn năm vào một phép thử. Bốn thẻ giấy cắt vuông 1:1 (khung `order_item`), cùng bàn gỗ. Không trùng chuỗi Chơi.

#### item q3_seeds
label.en: Take seeds from one plant
label.vi: Lấy hạt từ cùng một cây
image.brief: [hình vẽ] Giấy cắt style E (SK-109), vuông 1:1, nền bàn gỗ sáng: một quả đậu tách đôi, những hạt đậu rơi ra cạnh đó. Bốn thẻ cùng nền. Không tay, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): open bean pod seeds on table illustration
image.alt.en: An open bean pod with its seeds
image.alt.vi: Quả đậu tách đôi và các hạt

#### item q3_sow
label.en: Grow them in the same soil
label.vi: Trồng chúng trong đất giống nhau
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: hai chậu trơn giống hệt nhau đầy đất, mỗi chậu có một hạt đậu nằm trên mặt đất. Không tay, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): two matching pots soil one bean each illustration
image.alt.en: Two matching pots of soil, each with a bean
image.alt.vi: Hai chậu đất giống nhau, mỗi chậu một hạt đậu

#### item q3_place
label.en: Put one in sun, one in shade
label.vi: Đặt một chậu nắng, một chậu râm
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: hai chậu đất (chưa thấy mầm), một chậu trong vệt nắng vàng, một chậu trong bóng râm xám xanh. Không tay, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): one pot in sunlight one pot in shade illustration
image.alt.en: One pot in sunlight, one pot in shade
image.alt.vi: Một chậu trong nắng, một chậu trong râm

#### item q3_compare
label.en: Compare how the plants look
label.vi: So sánh hình dạng hai cây
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: hai cây đậu đã lớn trong hai chậu đặt cạnh nhau, một cây thấp rậm xanh đậm, một cây cao mảnh nhạt màu. Không tay, không thước, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): two grown bean plants side by side different illustration
image.alt.en: Two grown bean plants side by side
image.alt.vi: Hai cây đậu đã lớn đặt cạnh nhau
> Bước "tưới hai chậu như nhau" không đặt thành thẻ (thứ tự với bước đặt chậu không duy nhất); `explanation_correct` nói ý "chỉ ánh sáng thay đổi".

### q4
id: 0dfbd8b9-2249-45df-8706-beb7448d27a6
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `flamingoStory`, khung ngang 4:3: một hồng hạc hồng cúi đầu lọc nước nông ven hồ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): pink flamingo feeding head down shallow water illustration
image.alt.en: A flamingo feeding in shallow water
image.alt.vi: Hồng hạc đang kiếm ăn ở chỗ nước nông
sentence.en: A flamingo turns pink because of its {1} of shrimps and algae.
sentence.vi: Hồng hạc chuyển sang màu hồng là nhờ {1} gồm tôm nhỏ và tảo.
answers: q4_diet
hint.en: Think about why a chick hatches grey but turns pink later.
hint.vi: Em nghĩ xem vì sao chim non nở ra màu xám mà về sau lại hồng.
explanation_correct.en: Yes. Shrimps and algae hold the pink colour, so its diet turns the feathers pink.
explanation_correct.vi: Đúng rồi. Tôm và tảo chứa màu hồng, nên chế độ ăn làm lông chuyển hồng.
explanation_wrong.en: The word is diet. What the bird eats holds the pink colour.
explanation_wrong.vi: Từ cần điền là chế độ ăn. Thứ chim ăn chứa màu hồng.
> dựa trên đoạn 2 ("What an animal eats is its diet"; tôm, tảo chứa màu hồng). Ba thẻ sai (habitat, sunlight, family) là từ quen, ý sai bé nghĩ thật; phản hồi chỉ nói vì sao không hợp. Câu Từ mới (SK-047), DOK 2: dùng từ core `diet` cho một câu giải thích mới. Câu không chứa gốc từ. Bốn thẻ danh từ số ít, giấy cắt vuông 1:1, cùng nền kem. Hình câu hỏi giấy cắt (app ẩn), khác thẻ Chơi `arrange_eat` (chim lớn, không phải chim non xám).

#### bank q4_diet
label.en: diet
label.vi: chế độ ăn
image.brief: [hình vẽ] Giấy cắt style E (SK-109), vuông 1:1, nền kem: một nắm tôm tí hon màu hồng cam và vài sợi tảo xanh trong một vũng nước nhỏ. Bốn thẻ cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): tiny pink shrimps green algae puddle illustration
image.alt.en: Tiny pink shrimps and green algae
image.alt.vi: Tôm tí hon màu hồng và tảo xanh

#### bank q4_habitat
label.en: habitat
label.vi: nơi sống
feedback.en: The lake is where it lives, not what it eats.
feedback.vi: Hồ là nơi nó sống, không phải thứ nó ăn.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: một hồ nước mặn nông, bờ trắng muối, không con vật nào. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): shallow salt lake white shore empty illustration
image.alt.en: A shallow lake with a pale shore
image.alt.vi: Một hồ nước nông, bờ màu trắng nhạt

#### bank q4_sunlight
label.en: sunlight
label.vi: ánh nắng
feedback.en: The pink comes from what the bird eats, not from sunlight.
feedback.vi: Màu hồng đến từ thứ chim ăn, không phải từ ánh nắng.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: Mặt Trời tròn vàng với các tia giấy toả ra trên nền trời. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): bright sun rays sky illustration
image.alt.en: A bright sun shining in the sky
image.alt.vi: Mặt Trời chiếu sáng trên trời

#### bank q4_family
label.en: family
label.vi: gia đình
feedback.en: Pink parents still have grey chicks, so family is not the cause.
feedback.vi: Bố mẹ màu hồng vẫn có con màu xám, nên gia đình không phải nguyên nhân.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: hai hồng hạc trưởng thành màu hồng đứng sát nhau, cổ cong thành hình trái tim. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): two pink flamingos necks heart shape illustration
image.alt.en: Two pink flamingos standing close together
image.alt.vi: Hai hồng hạc màu hồng đứng sát nhau
> `habitat` là từ của Explorer, Discoverer (bé đã gặp), làm thẻ sai hợp lý. VI "chế độ ăn" cho `diet` (từ của bài, giữ cùng chữ ở Từ vựng).

### q5
id: f935c4e0-db03-4b0f-bd2d-37d7bbcc8e33
format: single_choice
version: 2
dok: 3
prompt.en: Seeds from a tall sunflower grow in dry, shady soil. The plants stay short. What best explains this?
prompt.vi: Hạt của một cây hướng dương cao được trồng ở chỗ đất khô, râm. Các cây vẫn thấp. Điều gì giải thích hợp nhất?
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 4:3: một cây hướng dương cao đứng phía sau (cây mẹ), phía trước là một luống đất khô nứt trong bóng râm có ba cây hướng dương thấp, bông nhỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): tall sunflower behind short sunflowers dry shade illustration
image.alt.en: A tall sunflower behind short ones in dry shade
image.alt.vi: Hướng dương cao phía sau, cây thấp ở chỗ khô râm
hint.en: Compare what the seeds inherited with where they grew.
hint.vi: Em so điều hạt được thừa hưởng với nơi hạt mọc lên.
explanation_correct.en: Yes. The seeds could grow tall, but dry, shady soil held them back.
explanation_correct.vi: Đúng rồi. Hạt có thể mọc cao, nhưng đất khô và râm đã kìm cây lại.
explanation_wrong.en: The answer is the environment. Little water and light kept the plants short.
explanation_wrong.vi: Đáp án là môi trường. Ít nước và ít ánh sáng làm cây vẫn thấp.
> dựa trên đoạn 5 (hạt hướng dương mang thông tin để cao; đất khô, râm thì thấp; đổi một thứ). SK-154: lựa chọn `q5_parents` ("bố mẹ cao luôn có con thấp", chữ "always" báo trước sai; K11) đổi nhãn thành "Hạt mang thông tin để mọc thấp" (đoạn năm nói hạt mang thông tin để cao): `version` 1 → 2; hình giữ (cây cao cạnh cây nhỏ), `alt` giữ. DOK 3 "chọn lý do đúng nhất": tách thông tin thừa hưởng (cao) với môi trường (khô, râm), nối đoạn năm. Câu hỏi ba câu: mười, bốn, bốn từ. Bốn lựa chọn giấy cắt khung dọc 4:5, nền kem. Hình câu hỏi giấy cắt (app ẩn).

#### option q5_environment
correct: true
label.en: Their environment stopped them growing tall
label.vi: Môi trường đã không cho cây mọc cao
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung dọc 4:5, nền kem: một cây hướng dương thấp trên đất khô nứt, có một mảng bóng râm phủ lên. Bốn lựa chọn cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): short sunflower cracked dry soil shade illustration
image.alt.en: A short sunflower in dry, shaded soil
image.alt.vi: Cây hướng dương thấp trên đất khô, râm

#### option q5_parents
correct: false
feedback.en: A tall plant's seed holds information to grow tall, not short.
feedback.vi: Hạt của cây cao mang thông tin để mọc cao, không phải mọc thấp.
label.en: The seeds carried information to grow short
label.vi: Hạt mang thông tin để mọc thấp
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: một cây hướng dương cao và một cây con thấp bé đứng cạnh, đất ẩm, có nắng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): tall sunflower beside small sunflower moist soil illustration
image.alt.en: A tall sunflower beside a small one
image.alt.vi: Cây hướng dương cao cạnh một cây nhỏ

#### option q5_kind
correct: false
feedback.en: The seeds came from a sunflower, so they grew into sunflowers.
feedback.vi: Hạt lấy từ cây hướng dương, nên mọc thành cây hướng dương.
label.en: The seeds were from another kind of plant
label.vi: Hạt là của một loài cây khác
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: một cây cúc nhỏ mọc trên đất khô. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): small daisy plant dry soil illustration
image.alt.en: A small daisy growing in dry soil
image.alt.vi: Một cây cúc nhỏ mọc trên đất khô

#### option q5_no_need
correct: false
feedback.en: Plants need water and light, and these plants had too little.
feedback.vi: Cây cần nước và ánh sáng, mà những cây này có quá ít.
label.en: Sunflowers do not need water or light
label.vi: Hướng dương không cần nước hay ánh sáng
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: một cây hướng dương trong chậu đặt trong hộp tối, không có nắng, đất khô. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): sunflower pot in dark box dry soil illustration
image.alt.en: A sunflower pot inside a dark box
image.alt.vi: Chậu hướng dương trong một chiếc hộp tối

### q6
id: f6c8d686-28c3-427c-9e7c-dfe776108046
format: true_false
version: 2
dok: 3
misconception: acquired_traits_inherited
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Seeds from a wind-bent tree grow into straight trees in calm places.
statement.vi: Hạt của cây bị gió uốn cong, gieo nơi lặng gió, sẽ mọc thành cây thẳng.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: true
image.brief: [ảnh] Một cây đơn độc trên đồi trống hay bờ biển, thân và tán nghiêng hẳn về một phía vì gió (Commons CC0, CC BY). Không người, không hàng rào, không biển chữ. Từ khoá tìm ảnh (EN): windswept tree bent by wind hill
image.alt.en: A lone tree bent over by the wind
image.alt.vi: Một cây đơn độc bị gió uốn nghiêng
hint.en: Think of the horse with a scar. What did its foal get?
hint.vi: Em nghĩ tới con ngựa có sẹo. Ngựa con của nó nhận được gì?
explanation_correct.en: Wind bent this tree during its life, so the bend is not passed on.
explanation_correct.vi: Gió uốn cong cây này trong đời nó, nên chỗ cong không truyền sang con.
explanation_wrong.en: It is true. Seeds carry the parents' information, not a bend made by wind.
explanation_wrong.vi: Câu này đúng. Hạt mang thông tin của bố mẹ, không mang chỗ cong do gió.
feedback_false.en: The wind bent the parent tree during its life. Its seeds carry no bend.
feedback_false.vi: Gió uốn cong cây mẹ trong đời nó. Hạt của cây không mang chỗ cong ấy.
> dựa trên đoạn 4 (sẹo ngựa không truyền; đặc điểm có được trong đời không truyền sang con). SK-154: gợi ý trỏ ví dụ đoạn bốn (K12); giải thích có "nên". DOK 3: bắt lỗi lời Na (ý sai `acquired_traits_inherited`) bằng ví dụ mới, khác hai bằng chứng của đoạn bốn. SK-192: lời Na đổi thành câu đúng (bé mang ý sai sẽ cãi là cây con cũng cong), `answer` true, `version` 1 → 2. `statement` mười hai từ. `explanation_correct` đứng một mình (thẻ ôn): hai câu tám và bảy từ. Ảnh tả vật được nói tới, không lộ đáp án.
> [CẦN KIỂM] Hạt của cây bị gió uốn, trồng ở chỗ kín gió, mọc thẳng (cùng loài). Nguồn như `_topic.md` mục Misconceptions.

## Câu hỏi mở

> Câu "điều gì giải thích" (DOK 3), nối ý chính một (thừa hưởng) và hai (môi trường), với đoạn năm (cả hai). Ví dụ là chó con, không phải người (ticket SK-109 Luật riêng). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: 1ed09638-cc22-4ec8-828f-1a08b9ac0bf9
type: open_response
version: 1
dok: 3
prompt.en: Two puppies from one litter grow very different in size. What could explain this?
prompt.vi: Hai chó con cùng một lứa lớn lên to nhỏ rất khác nhau. Điều gì có thể giải thích?
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 5:2: hai con chó trưởng thành cùng màu lông, cùng kiểu tai, đứng cạnh nhau trên cỏ; một con to hơn hẳn con kia. Không người, không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): two grown dogs same coat one bigger illustration
image.alt.en: Two dogs from one litter, one much bigger
image.alt.vi: Hai con chó cùng lứa, một con to hơn hẳn
hints.1.en: Think about what each puppy got from its parents.
hints.1.vi: Em nghĩ xem mỗi chó con nhận được gì từ bố mẹ.
hints.2.en: Think about what was around each puppy as it grew.
hints.2.vi: Em nghĩ xem điều gì ở quanh mỗi chó con khi nó lớn lên.
sample.en: They may have inherited different sizes from their parents. They may also have eaten different amounts of food. Both parents and environment can play a part.
sample.vi: Có thể chúng thừa hưởng kích cỡ cơ thể khác nhau từ bố mẹ. Cũng có thể chúng ăn lượng thức ăn khác nhau. Cả bố mẹ và môi trường đều có thể góp phần.
> Câu hỏi mười bốn từ (hai câu, mười và bốn); câu mẫu hai mươi sáu từ, câu dài nhất mười từ (giới hạn bốn mươi). Ý chấm năm, ba, bốn từ.

#### point open_inherited
text.en: A different mix from parents
text.vi: Kiểu pha trộn khác từ bố mẹ

#### point open_food
text.en: Different amounts of food
text.vi: Lượng thức ăn khác nhau

#### point open_both
text.en: Both can play a part
text.vi: Cả hai đều góp phần

## Từ vựng

> Bốn từ core (environment, diet, pigment, scar), cả bốn in đậm một lần ở phần Đọc (đoạn hai). Không lặp từ core đã học (`inherit`, `variation` bài 1; `algae`; `fair test`; `habitat`).

### environment
id: 57dffafe-7599-4ccf-98af-835421495a72
tier: core
term.en: environment
term.vi: môi trường
example.en: A frog's environment includes the pond, the plants and the weather.
example.vi: Môi trường của con ếch gồm cái ao, cây cối và thời tiết.
image.brief: [ảnh] Một cái ao nhỏ có lá súng, cỏ lau ven bờ, trời nắng nhẹ, có một con ếch ngồi trên lá súng (Commons CC0, CC BY); khung thẻ từ 4:3. Không người, không chữ. Từ khoá tìm ảnh (EN): frog on lily pad pond reeds
image.alt.en: A frog on a lily pad in a pond
image.alt.vi: Con ếch trên lá súng giữa ao

### diet
id: 37fbfbd0-a0da-46fd-b946-833aa7551d76
tier: core
term.en: diet
term.vi: chế độ ăn
example.en: A giant panda's diet is mostly bamboo.
example.vi: Chế độ ăn của gấu trúc lớn chủ yếu là tre.
image.brief: [ảnh] Một con gấu trúc lớn ngồi ăn thân tre (Commons CC0, CC BY, **không** CC BY-SA); khung thẻ từ 4:3. Không chuồng, lưới, tường, người, chữ. Từ khoá tìm ảnh (EN): giant panda eating bamboo
image.alt.en: A giant panda eating bamboo
image.alt.vi: Gấu trúc lớn đang ăn tre
> [CẦN KIỂM] Thức ăn của gấu trúc lớn khoảng chín mươi chín phần trăm là tre. Nguồn (chưa mở): Smithsonian's National Zoo, "Giant panda". Chữ trẻ đọc nói "mostly", không nêu số.

### pigment
id: 0f527a94-1fa7-46c8-a130-0f67b94eb52b
tier: core
term.en: pigment
term.vi: sắc tố
example.en: Carrots get their orange colour from a pigment.
example.vi: Cà rốt có màu cam nhờ một loại sắc tố.
image.brief: [ảnh] Một bó cà rốt tươi màu cam còn lá, đặt trên mặt gỗ (Commons CC0, CC BY); khung thẻ từ 4:3. Không bao bì, nhãn, chữ, tay. Từ khoá tìm ảnh (EN): bunch of fresh carrots with leaves
image.alt.en: A bunch of orange carrots with leaves
image.alt.vi: Một bó cà rốt màu cam còn lá
> [CẦN KIỂM] Màu cam của cà rốt do sắc tố bê-ta ca-rô-ten, cùng nhóm chất làm hồng hạc hồng. Nguồn (chưa mở): Encyclopaedia Britannica, "Carotene".

### scar
id: d2b2aa07-d009-472a-8775-4e26f20d9603
tier: core
term.en: scar
term.vi: vết sẹo
example.en: The horse has a pale scar where it once cut its leg.
example.vi: Con ngựa có một vết sẹo nhạt ở chỗ chân từng bị đứt.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung thẻ từ 4:3: cận cảnh chân trước một con ngựa nâu, có một vệt lông nhạt màu đã lành. Không máu, không băng, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): horse leg pale healed scar close up illustration
image.alt.en: A horse's leg with a pale, healed scar
image.alt.vi: Chân ngựa có vết sẹo nhạt đã lành

## Thưởng

### hydrangea
id: e45bf7fe-9b76-4aec-904f-4f243fdd6c7e
set: adaptations
rarity: common
name.en: Hydrangea
name.vi: Cẩm tú cầu
tag.en: A flower that changes with the soil
tag.vi: Loài hoa đổi màu theo đất
fact.en: The same hydrangea can bloom blue in one soil and pink in another.
fact.vi: Cùng một cây cẩm tú cầu có thể nở hoa xanh ở đất này, hoa hồng ở đất khác.
image.brief: [ảnh] Một bụi cẩm tú cầu nở hoa, có cả chùm xanh lam và chùm hồng tím (Commons CC0, CC BY). Không người, không chậu có nhãn, không chữ. Cắt vuông. Từ khoá tìm ảnh (EN): hydrangea blue and pink flowers bush
image.alt.en: A hydrangea bush with blue and pink flowers
image.alt.vi: Bụi cẩm tú cầu có hoa xanh và hoa hồng
> [CẦN KIỂM] Màu hoa cẩm tú cầu lá to (*Hydrangea macrophylla*) phụ thuộc độ chua của đất: đất chua cho hoa xanh, đất kiềm cho hoa hồng (do nhôm trong đất). Nguồn (chưa mở): Royal Horticultural Society, "Hydrangea colour"; University of Georgia Extension, "Hydrangeas". `fact` là ví dụ môi trường đổi đặc điểm, không trùng câu đoạn đọc. Thẻ common.

## Ghi chú cho hoạ sĩ

- **Ảnh thật (tám):** w2 chậu cây trên bậu cửa có nắng; `read_p1` hổ mẹ và hổ con; `read_p2` hồng hạc con xám cạnh hồng hạc lớn; q6 cây bị gió uốn nghiêng; từ `environment` (ếch trên lá súng), `diet` (gấu trúc ăn tre), `pigment` (bó cà rốt); thẻ `hydrangea`.
- **Giấy cắt style E (SK-109), khoảng bốn mươi lăm hình mới:** hình câu hỏi và bốn lựa chọn w1; `read_p3` (mẫu `twoPots`), `read_p4`, `read_p5`; ba `think` (ngựa mẹ và ngựa con, sẹo); năm thẻ Chơi (mẫu `flamingoStory`); hình câu hỏi và bốn lựa chọn q1; hình câu hỏi và bốn thẻ q3; hình câu hỏi và bốn thẻ q4; hình câu hỏi và bốn lựa chọn q5; câu hỏi mở 5:2; từ `scar`. Không mũi tên, không chữ, không số.
- **Chuỗi cùng cảnh:** mẫu `flamingoStory` giữ cùng hồ nông xanh nhạt, cùng dáng chim qua năm thẻ Chơi; chim non ở thẻ đầu và thẻ cuối cùng dáng. Mẫu `twoPots` giữ hai chậu giống hệt nhau. Ba `think` cùng đồng cỏ, cùng tư thế ngựa.
- **Đúng khoa học:** hồng hạc non lông tơ xám (không hồng); tôm tí hon màu hồng cam, tảo xanh; cây trong râm cao, mảnh, nhợt (không chết héo); sẹo là vệt lông nhạt đã lành, không máu, không băng.
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p3` | đoạn ba, hình câu q2 (app hiện) | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: bốn lựa chọn w1, ảnh chậu cây w2, bốn lựa chọn q1, hình `read_p3` ở q2, bốn thẻ q3, bốn thẻ q4, bốn lựa chọn q5, ảnh cây cong q6. Không ảnh nào hiện hai lần; không ảnh nào vừa là lựa chọn vừa là thẻ. Hồng hạc q1 (lựa chọn), q4 (hình câu hỏi ẩn, thẻ `family`) và năm thẻ Chơi là các hình vẽ khác nhau.
- **Kiểu hình mỗi câu** (kể cả hình câu hỏi ẩn): w1 giấy cắt; w2 ảnh; q1 giấy cắt; q2 giấy cắt; q3 giấy cắt; q4 giấy cắt; q5 giấy cắt; q6 ảnh.
- **Khó tìm:** hồng hạc con xám đứng cạnh hồng hạc lớn, không vòng chân có chữ; hổ mẹ và hổ con không thấy chuồng; gấu trúc ăn tre không thấy chuồng, tường; cây bị gió uốn không có hàng rào, biển chữ.

## Ghi chú cho dev

- **Block và format:** Khởi động `single_choice` (w1 ôn bài 1 `di-truyen-va-thich-nghi/con-giong-bo-me`, cần bài 1 có `id` trước), `true_false` (w2 ôn `sinh-vat-song-o-dau/noi-song-cua-cay`, đã có `id`). Đọc: `read_passage` (năm đoạn, `stop.after: 3`, ba `think`, không `fact`, bốn từ in đậm), `word_list` (bốn từ core). Chơi: `arrange_board` `row` (năm ô, `fixed: arrange_s1`, không nhãn mũi tên). Không Thí nghiệm. Quiz: `single_choice` ×2, `true_false` ×2 (q6 lời Na), `order_sequence` (bốn thẻ), `fill_blank_bank` (bốn thẻ). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `hydrangea` (common, bộ `adaptations`).
- **Tham chiếu:** `misconception: acquired_traits_inherited` (q6) → `_topic.md`. Chạy `ids` sau bài 1.
- **Bold:** `**environment**`, `**diet**`, `**scar**` đúng dạng; `**pigments**{pigment}` số nhiều, ghi key.
- **SK-154 (09/12) đổi gì cho dev, designer:** ảnh giữ gần hết. **Mới:** `w1_siblings` (ba chó con cùng lứa, thay `w1_bed`), `q1_shade` (cây cao nhợt trong chậu dưới râm, thay `q1_haircut`). **Gỡ:** ảnh `w1_bed`, `q1_haircut`. `version`: w1, q1, q5 1 → 2 (đổi lựa chọn). Từ vựng giữ bốn khối. Chơi giữ (một phản hồi đổi chữ). `id:` giữ hết.
- **Số từ (đã thay 09/12; xem dòng `>` dưới `## Đọc`):** năm đoạn 34 · 38 · 46 · 44 · 41 = 203. (Cũ: 39 · 48 · 43 · 47 · 48 = 225; câu Dừng lại nghĩ mười bốn; câu hỏi mở mười bốn; câu mẫu hai mươi sáu; ý dài nhất năm. Câu EN dài nhất mười bốn từ (đoạn hai câu bốn, đoạn năm câu năm, q6 `statement`). Mục tiêu mười ba từ.
- **Ký tự đoạn đọc sát mức:** đoạn năm EN khoảng 273; đoạn hai VI khoảng 263. Nhờ máy đếm; nếu quá 290 / 270 thì báo, biên tập rút.
- **Nhãn Chơi (SK-116):** EN dài nhất hai mươi hai ký tự ("Its chick hatches grey", đúng mức), từ EN dài nhất bảy ("hatches"); VI dài nhất hai mươi ký tự ("Con nó nở ra màu xám"). Lời Chơi dài nhất: EN bảy mươi lăm ký tự, VI bảy mươi chín ký tự. Nhờ máy đếm lại và quét `fit85`.
- **Giọng đọc:** VI nghe thử "hồng hạc", "sắc tố", "chế độ ăn", "cẩm tú cầu", "tôm tí hon". EN nghe thử "flamingo", "pigments", "hydrangea", "algae".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** inherited, environment, diet, pigment, scar, injury, flamingo, shrimps, algae, cuttings, shade, pale, sunflower, hydrangea, trimmed.
