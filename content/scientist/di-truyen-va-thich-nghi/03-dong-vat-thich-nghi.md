---
id: 959c93b8-eeb3-43f2-815d-8abe4e97fb53
topic: di-truyen-va-thich-nghi
slug: dong-vat-thich-nghi
order: 3
stage: core
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: spectrum
---

## Tiêu đề
en: How animals adapt
vi: Động vật thích nghi thế nào?
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (`evolution-and-inheritance` bài 3).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-109, ngày 05/12/2026, người A. Mọi dòng `id:` để trống; dev chạy `ids` sau bài 2.

## Mục tiêu
en: I can explain how an animal's features help it survive in its habitat.
vi: Em giải thích được đặc điểm của con vật giúp nó sống sót ở nơi sống thế nào.
> Mười ba từ EN. G1–G5: một hiện tượng chung; ví dụ lạc đà, hải cẩu, bọ que, cáo, ếch; ếch đồng Việt Nam đứng cạnh ếch ở Úc (G5).
> Ranh giới (G4): Explorer *Nơi sống trên Trái Đất* đã dạy "lông dày và mỡ giữ ấm", "con vật có cơ thể giúp sống ở nơi đó", cáo fennec tai to; Discoverer *Âm thanh quanh ta* bài 2 nói tai cáo fennec toả nhiệt. Bài này đào sâu: định nghĩa `adaptation` là đặc điểm **di truyền**, chia bộ phận cơ thể và tập tính, suy nơi sống từ đặc điểm (Chơi bốn loài cáo), và thích nghi hình thành qua nhiều thế hệ (ý sai `adapt_by_wanting`). Chọn lọc tự nhiên để bài 6.

## Ý chính
1.en: An adaptation is an inherited feature that helps a living thing survive.
1.vi: Đặc điểm thích nghi là đặc điểm di truyền giúp sinh vật sống sót.
2.en: Adaptations can be body parts or ways of behaving.
2.vi: Đặc điểm thích nghi có thể là bộ phận cơ thể hoặc cách hành động.
3.en: Adaptations build up over many generations, not in one lifetime.
3.vi: Đặc điểm thích nghi hình thành qua rất nhiều thế hệ, không phải trong một đời.
> Từ cụ thể tới trừu tượng: định nghĩa từ ví dụ lạc đà → hai loại (bộ phận, tập tính) → thích nghi đến từ nhiều thế hệ. Câu EN mười hai, chín, mười từ.
> Ghép ý chính với đoạn đọc (đếm tay; máy chạy `--key-points` lại): ý một ↔ đoạn hai (trùng nguyên câu đầu); ý hai ↔ đoạn ba (trùng nguyên câu đầu); ý ba ↔ đoạn năm (trùng nguyên câu đầu).

## Khởi động

> Hai câu, DOK một: w1 ôn Explorer *Nơi sống trên Trái Đất* bài 1 (lông dày và mỡ giữ ấm gấu Bắc Cực); w2 ôn Scientist *Lịch sử Trái Đất và sự sống* bài 7 (sinh vật thay đổi chậm qua rất nhiều thế hệ), làm nền cho đoạn năm.

### w1
id: 46a0cccb-f513-44e6-8fa0-ab5af4f546ca
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: noi-song-tren-trai-dat/bac-cuc
prompt.en: What keeps a polar bear warm on the ice?
prompt.vi: Điều gì giữ ấm cho gấu Bắc Cực trên băng?
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 4:3: một tảng băng trôi trắng trên biển xanh sẫm, trời xám, không con vật nào. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): empty ice floe dark sea illustration
image.alt.en: An empty ice floe on a dark sea
image.alt.vi: Tảng băng trống trên biển sẫm
hint.en: Think about what you wear to stay warm in winter.
hint.vi: Em nghĩ xem mùa đông em mặc gì cho ấm.
explanation_correct.en: Yes. Thick fur and a layer of fat keep body heat in.
explanation_correct.vi: Đúng rồi. Bộ lông dày và lớp mỡ giữ hơi ấm trong cơ thể.
explanation_wrong.en: The answer is thick fur and fat. They trap the bear's body heat.
explanation_wrong.vi: Đáp án là bộ lông dày và lớp mỡ. Chúng giữ hơi ấm cho gấu.
> Bốn lựa chọn giấy cắt khung dọc 4:5, nền kem, cùng một dáng gấu (chỉ khác bộ lông, tai, da). Hình câu hỏi giấy cắt (app ẩn), không có gấu.

#### option w1_fur_fat
correct: true
label.en: Thick fur and fat
label.vi: Lông dày và lớp mỡ
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung dọc 4:5, nền kem: một gấu Bắc Cực lông trắng dày, thân tròn đầy, tai nhỏ tròn. Bốn lựa chọn cùng dáng gấu, cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): polar bear thick white fur round body illustration
image.alt.en: A round polar bear with thick white fur
image.alt.vi: Gấu Bắc Cực tròn trịa, lông trắng dày

#### option w1_big_ears
correct: false
feedback.en: Big, thin ears let heat out. A polar bear's ears are small.
feedback.vi: Tai to và mỏng làm thoát nhiệt. Tai gấu Bắc Cực thì nhỏ.
label.en: Big, thin ears
label.vi: Tai to và mỏng
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng dáng gấu nhưng có đôi tai to, mỏng, dựng cao. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): bear with big thin ears illustration
image.alt.en: A white bear with big, thin ears
image.alt.vi: Gấu trắng có đôi tai to, mỏng

#### option w1_thin_fur
correct: false
feedback.en: Thin fur would let the bear's body heat escape on the ice.
feedback.vi: Lông mỏng sẽ để hơi ấm của gấu thoát ra trên băng.
label.en: Short, thin fur
label.vi: Lông ngắn và mỏng
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng dáng gấu nhưng gầy, lông ngắn sát da, thấy rõ dáng xương vai. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): thin bear short fur illustration
image.alt.en: A thin white bear with short fur
image.alt.vi: Gấu trắng gầy, lông ngắn

#### option w1_bare_skin
correct: false
feedback.en: Bare skin loses heat fast. It would not help on the ice.
feedback.vi: Da trần làm mất nhiệt nhanh. Điều đó không giúp gì trên băng.
label.en: Bare, pink skin
label.vi: Da trần màu hồng
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng dáng gấu nhưng không có lông, da hồng nhạt trơn. Không vết thương, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): hairless pink bear shape illustration
image.alt.en: A bear shape with bare, pink skin
image.alt.vi: Dáng gấu da trần màu hồng
> Ghi chú hoạ sĩ: gấu da trần là hình tưởng tượng, vẽ dễ thương, không gây sợ.

### w2
id: 4e4971b1-0037-44b3-a2cd-7bf738fc4158
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: lich-su-trai-dat-va-su-song/sinh-vat-thay-doi-qua-thoi-gian
prompt.en: Living things change slowly, over very many generations.
prompt.vi: Sinh vật thay đổi chậm, qua rất nhiều thế hệ.
image.brief: [ảnh] Một đàn ngựa hoang (ngựa Przewalski hay ngựa hoang khác) gặm cỏ trên thảo nguyên rộng (Commons CC0, CC BY). Không người, không hàng rào, không yên cương, không chữ. Từ khoá tìm ảnh (EN): wild horses grazing steppe
image.alt.en: A herd of wild horses grazing on grassland
image.alt.vi: Đàn ngựa hoang gặm cỏ trên đồng cỏ
answer: true
hint.en: Remember the horse fossils with fewer toes in younger rocks.
hint.vi: Em nhớ lại hoá thạch ngựa có ít ngón hơn ở các lớp đá trẻ.
explanation_correct.en: Yes. Small changes add up over very many generations.
explanation_correct.vi: Đúng rồi. Những thay đổi nhỏ cộng dồn qua rất nhiều thế hệ.
explanation_wrong.en: It is true. Fossils show living things changing slowly over many generations.
explanation_wrong.vi: Câu này đúng. Hoá thạch cho thấy sinh vật thay đổi chậm qua nhiều thế hệ.
feedback_false.en: Horse fossils show change over millions of years, not in one life.
feedback_false.vi: Hoá thạch ngựa cho thấy thay đổi qua hàng triệu năm, không phải trong một đời.

## Đọc

> Năm đoạn, hai trăm ba mươi mốt từ EN (đếm tay 05/12: bốn mươi lăm, bốn mươi tư, năm mươi, bốn mươi tám, bốn mươi tư), mỗi câu tối đa mười bốn từ. Ký tự EN (bỏ `**`, `{key}`, đếm tay): khoảng 228 · 251 · 260 · 244 · 246. VI khoảng 210 · 244 · 241 · 242 · 235. Dưới mức 290 / 270.
> Mạch: lạc đà và ba đặc điểm hợp sa mạc (nhắc lại, cụ thể) → định nghĩa đặc điểm thích nghi: di truyền, giúp sống sót, mỗi nơi một kiểu → hai loại: bộ phận cơ thể (mỡ hải cẩu, tai to toả nhiệt, nguỵ trang của bọ que) → tập tính (trốn hang ban ngày, ếch vùi bùn mùa khô ở Việt Nam và ở Úc) → thích nghi hình thành qua nhiều thế hệ, không mọc ra vì cần.
> Dừng lại nghĩ sau đoạn ba: con vật không có bộ phận đặc biệt chống nóng thì làm gì; đoạn bốn trả lời.
> Từ in đậm: adaptation (đoạn hai), blubber, camouflage (đoạn ba), behaviour (đoạn bốn). Không in đậm `survive` (Discoverer *Khủng long*), `habitat`, `generation`, `inherited`.

### read
id: e7bbcb02-cc45-41a6-8e0c-4118f09b5600
type: read_passage
version: 1
stop.after: 3
stop.question.en: Some desert animals have no special body part against heat. How else could they cope?
stop.question.vi: Có con vật sa mạc không có bộ phận đặc biệt chống nóng. Chúng còn cách nào khác?

#### paragraph read_p1
text.en: A camel lives in hot, dry deserts. Its wide feet do not sink into sand. Long eyelashes keep sand out of its eyes. Its hump stores fat, so it can go days without food. Each of these features helps the camel live where it does.
text.vi: Lạc đà sống ở sa mạc nóng và khô. Bàn chân rộng giúp nó không lún xuống cát. Lông mi dài che cho cát khỏi bay vào mắt. Cái bướu trữ mỡ, nên nó có thể nhịn ăn nhiều ngày. Mỗi đặc điểm ấy giúp lạc đà sống được ở nơi của nó.
image.brief: [ảnh] Một con lạc đà một bướu đứng giữa sa mạc sỏi khô, nhìn nghiêng, thấy rõ bướu và bàn chân rộng (Commons CC0, CC BY). Không người cưỡi, không yên, không dây, không xe, không chữ. Từ khoá tìm ảnh (EN): dromedary camel standing desert
image.alt.en: A one-humped camel standing in a dry desert
image.alt.vi: Lạc đà một bướu đứng giữa sa mạc khô
> Bốn mươi lăm từ; câu dài nhất mười một từ (câu bốn, năm).
> [CẦN KIỂM] Bướu lạc đà trữ mỡ, không trữ nước; lông mi dài hai hàng chắn cát; bàn chân rộng, đệm dày không lún cát. Nguồn (chưa mở): Smithsonian's National Zoo, "Dromedary camel"; San Diego Zoo Wildlife Alliance, "Camel".

#### paragraph read_p2
text.en: An **adaptation** is an inherited feature that helps a living thing survive. It helps the animal find food, stay safe or cope with heat and cold. Each habitat needs different adaptations. Fur that suits the Arctic would make a desert animal far too hot.
text.vi: Đặc điểm thích nghi là đặc điểm di truyền giúp sinh vật sống sót. Nó giúp con vật tìm thức ăn, giữ an toàn, hay chịu được nóng và lạnh. Mỗi nơi sống cần những đặc điểm thích nghi khác nhau. Bộ lông hợp với Bắc Cực sẽ làm một con vật sa mạc nóng quá mức.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 3:2, cảnh chia đôi không có vạch chia: nửa trái là bờ băng trắng xanh có một gấu Bắc Cực lông dày, nửa phải là đồi cát vàng có một lạc đà; hai nền nối vào nhau ở giữa. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): polar bear on ice and camel on sand split scene illustration
image.alt.en: A polar bear on ice beside a camel on sand
image.alt.vi: Gấu Bắc Cực trên băng bên cạnh lạc đà trên cát
> Bốn mươi bốn từ; câu dài nhất mười bốn từ (câu hai). `**adaptation**` đúng dạng.

#### paragraph read_p3
text.en: Adaptations can be body parts or ways of behaving. Seals keep warm with **blubber**, a thick layer of fat under the skin. Large, thin ears let out heat in hot places. **Camouflage** is a colour or pattern that helps an animal blend in. A stick insect looks like a twig.
text.vi: Đặc điểm thích nghi có thể là bộ phận cơ thể hoặc cách hành động. Hải cẩu giữ ấm nhờ lớp mỡ dày dưới da. Tai to và mỏng giúp toả nhiệt ở nơi nóng. Nguỵ trang là màu sắc hay hoa văn giúp con vật lẫn vào xung quanh. Bọ que trông giống một cành cây nhỏ.
image.brief: [ảnh] Một con bọ que màu nâu bám dọc một cành cây nhỏ, thân lẫn vào cành, chụp cận (Commons CC0, CC BY). Không tay, không người, không chữ. Từ khoá tìm ảnh (EN): stick insect camouflaged on twig
image.alt.en: A stick insect hidden along a twig
image.alt.vi: Bọ que nằm lẫn dọc một cành cây
> Năm mươi từ; câu dài nhất mười hai từ (câu hai, bốn). `**blubber**`, `**Camouflage**` (viết hoa đầu câu; nhờ máy khớp `term.en: camouflage` không phân biệt hoa thường, như `**Stone tools**` của SK-108).
> Câu ba (tai to toả nhiệt) là ý bé cần cho Chơi; cũng có ở Explorer *Nơi sống trên Trái Đất* bài 7.
> [CẦN KIỂM] Lớp mỡ dưới da hải cẩu dày tới vài xăng-ti-mét, giữ ấm trong nước lạnh; tai to nhiều mạch máu giúp toả nhiệt (quy tắc Allen). Nguồn (chưa mở): NOAA Fisheries, "Harbor seal"; Natural History Museum (London), "What is camouflage?".

#### think read_think_burrow
label.en: Hide in burrows by day
label.vi: Trốn trong hang ban ngày
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung tròn: mặt cắt đồi cát buổi trưa nắng gắt; dưới mặt cát là một cái hang, một con chuột nhảy sa mạc cuộn tròn ngủ trong hang. Ba lựa chọn cùng đồi cát, cùng Mặt Trời. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): desert jerboa sleeping in burrow cutaway noon illustration
image.alt.en: A desert mouse asleep in a cool burrow
image.alt.vi: Chuột sa mạc ngủ trong hang mát

#### think read_think_sun
label.en: Sit out in the sun
label.vi: Ngồi ngoài nắng
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng đồi cát: chuột nhảy sa mạc ngồi trên một tảng đá giữa trưa nắng gắt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): desert jerboa sitting on rock noon sun illustration
image.alt.en: A desert mouse sitting on a rock at noon
image.alt.vi: Chuột sa mạc ngồi trên đá giữa trưa

#### think read_think_run
label.en: Run around at noon
label.vi: Chạy khắp nơi lúc trưa
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng đồi cát: chuột nhảy sa mạc đang chạy trên mặt cát nóng giữa trưa, để lại vệt chân. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): desert jerboa running hot sand noon illustration
image.alt.en: A desert mouse running on hot sand
image.alt.vi: Chuột sa mạc chạy trên cát nóng
> Câu hỏi mười lăm từ (hai câu, mười và năm); lựa chọn dài nhất năm từ. Ba hình là kết quả, không chấm; đoạn bốn trả lời. Cùng một con chuột nhảy sa mạc ở ba hình.

#### paragraph read_p4
text.en: **Behaviour** is the way an animal acts. It can be an adaptation too. Many desert animals hide in burrows by day. In dry seasons, some frogs bury themselves in mud until rain returns. Field frogs in Vietnam do this, and so do frogs in Australia.
text.vi: Tập tính là cách một con vật hành động. Tập tính cũng có thể là một đặc điểm thích nghi. Nhiều con vật sa mạc trốn trong hang vào ban ngày. Vào mùa khô, có loài ếch vùi mình trong bùn cho tới khi mưa về. Ếch đồng ở Việt Nam làm vậy, ếch ở Úc cũng thế.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 3:2: mặt cắt mặt đất mùa khô, trên là đất nứt nẻ dưới nắng, bên dưới một buồng bùn ẩm có một con ếch nâu ngồi cuộn mình, mắt nhắm. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): frog curled in mud chamber under cracked dry ground cutaway illustration
image.alt.en: A frog resting in mud under dry, cracked ground
image.alt.vi: Con ếch nằm trong bùn dưới lớp đất khô nứt
> Bốn mươi tám từ; câu dài nhất mười bốn từ (câu bốn). `**Behaviour**` viết hoa đầu câu (như `**Camouflage**`). G5: ví dụ Việt Nam đứng cạnh ví dụ Úc; tên bài, ý chính không có Việt Nam.
> [CẦN KIỂM] Ếch đồng (*Hoplobatrachus rugulosus*) ở Việt Nam vùi mình trong hang bùn qua mùa khô, mùa lạnh; ếch giữ nước (*Ranoidea platycephala*) ở sa mạc Úc vùi trong đất, sống trong một lớp da bọc, chờ mưa. Nguồn (chưa mở): Australian Museum, "Water-holding Frog"; AmphibiaWeb, "Hoplobatrachus rugulosus". Nếu không xác nhận được ếch đồng, đổi câu năm thành "Some frogs in Asia do this, and so do frogs in Australia." · "Có loài ếch ở châu Á làm vậy, ếch ở Úc cũng thế."
> Thuật ngữ VI "tập tính" (sách Sinh học dùng) cho `behaviour`; nhờ người chuyên môn xem có nhẹ hơn được không ("cách sống", "thói quen").

#### paragraph read_p5
text.en: Adaptations build up over many generations, not in one lifetime. No animal can grow a new body part just because it needs one. Each animal is born with the adaptations it inherits. Changes come slowly, as features pass from parents to offspring.
text.vi: Đặc điểm thích nghi hình thành qua rất nhiều thế hệ, không phải trong một đời. Không con vật nào mọc được một bộ phận mới chỉ vì nó cần. Mỗi con vật sinh ra đã có những đặc điểm thích nghi nó thừa hưởng. Thay đổi đến rất chậm, khi đặc điểm truyền từ bố mẹ sang con.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 3:2: ba con lạc đà đi thành hàng trên đồi cát lúc hoàng hôn, to nhỏ khác nhau như ba đời (lạc đà già, lạc đà mẹ, lạc đà con), cùng bướu, cùng bàn chân rộng. Không mũi tên, không đường nối, không chữ. Từ khoá tìm ảnh (EN): three generations of camels walking in a line dunes sunset illustration
image.alt.en: Three generations of camels walking in a line
image.alt.vi: Ba đời lạc đà đi thành hàng
> Bốn mươi tư từ; câu dài nhất mười ba từ (câu hai). Câu hai bác ý sai `adapt_by_wanting`; câu q6 dùng ví dụ con cá trong ao cạn để bé tự suy. Không giải thích chọn lọc tự nhiên (bài 6).

### new_words
id: d33c972a-e00c-4eda-b2fe-6aa41435df28
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: adaptation, blubber, camouflage, behaviour

## Chơi

> Trục `arrange_board` / `axis` (khớp `thinking_tool: spectrum`): "nơi lạnh hơn → nơi nóng hơn", ý chính một và hai (đặc điểm cơ thể hợp nơi sống). Bốn ô, **không ô mốc**, bé đặt bốn loài cáo theo cỡ tai và độ dày lông: cáo Bắc Cực → cáo đỏ → cáo kit → cáo fennec. Chế độ `check_all`. Bậc 2: `axis` không mốc, bốn thẻ, bé phải suy nơi sống từ đặc điểm (đoạn ba câu ba: tai to toả nhiệt).
> Bốn thẻ giấy cắt style E mẫu `foxFour`: cùng góc nhìn ba phần tư, cùng cỡ đầu, cùng nền kem, crop vuông một trên một; chỉ khác cỡ tai (từ nhỏ tròn tới rất to) và lông (từ dày xù tới mỏng). Không vẽ nơi sống trên thẻ (không tuyết, không cát), để bé đọc đặc điểm. `axis` không có `background_image`.
> Tên "Arctic fox" tự nói nơi sống: chấp nhận, vì ba thẻ còn lại vẫn phải xếp theo tai. Không dùng nhãn tả tai ("Huge ears") để bé phải nhìn hình.
> Nhãn thẻ dài nhất: EN "Fennec fox", "Arctic fox" mười ký tự, từ dài nhất "Fennec", "Arctic" sáu ký tự; VI "Cáo Bắc Cực" mười một ký tự (luật SK-116).
> Khác Chơi bài 2 (`row`). Bài 1 cũng `axis` nhưng không kề bài này; hai trục khác hẳn (lượng lông trắng trong một lứa; nơi sống của bốn loài). Quiz bài này không có `order_sequence`.

### arrange
id: eae44334-e10b-47af-9d1f-ab95a7f4a80b
type: arrange_board
version: 1
layout: axis
prompt.en: Where does each fox live? Put them from colder homes to hotter homes.
prompt.vi: Mỗi loài cáo sống ở đâu? Em xếp từ nơi lạnh hơn tới nơi nóng hơn.
axis.low.en: Colder home
axis.low.vi: Nơi lạnh hơn
axis.high.en: Hotter home
axis.high.vi: Nơi nóng hơn
messages.start.en: Compare the ears and fur. Which fox could stay warmest in snow?
messages.start.vi: Em so tai và bộ lông. Con cáo nào giữ ấm tốt nhất trong tuyết?
messages.done.en: Yes! The hotter the home, the bigger the ears for losing heat.
messages.done.vi: Đúng rồi! Nơi càng nóng, tai cáo càng to để toả bớt nhiệt.

#### slot arrange_s1
answer: arrange_arctic

#### slot arrange_s2
answer: arrange_red

#### slot arrange_s3
answer: arrange_kit

#### slot arrange_s4
answer: arrange_fennec

#### card arrange_arctic
label.en: Arctic fox
label.vi: Cáo Bắc Cực
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `foxFour`, vuông 1:1, nền kem: đầu và thân trước một con cáo lông trắng dày xù, tai nhỏ tròn gần lẫn trong lông, mõm ngắn. Bốn thẻ cùng góc nhìn, cùng cỡ đầu. Không tuyết, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): arctic fox thick white fur tiny round ears illustration
image.alt.en: A fox with thick white fur and tiny ears
image.alt.vi: Cáo lông trắng dày, tai rất nhỏ
feedback.en: Tiny, furry ears lose very little heat. Where would that help most?
feedback.vi: Tai nhỏ, nhiều lông rất ít mất nhiệt. Điều đó giúp nhiều nhất ở đâu?

#### card arrange_red
label.en: Red fox
label.vi: Cáo đỏ
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng mẫu: cáo lông đỏ cam dày vừa, ngực trắng, tai nhọn cỡ vừa. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): red fox medium pointed ears illustration
image.alt.en: A red fox with medium, pointed ears
image.alt.vi: Cáo đỏ, tai nhọn cỡ vừa
feedback.en: Its ears and fur are middle-sized. Compare them with the other foxes.
feedback.vi: Tai và bộ lông của nó cỡ vừa. Em so với các con cáo khác nhé.

#### card arrange_kit
label.en: Kit fox
label.vi: Cáo kit
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng mẫu: cáo nhỏ lông xám vàng ngắn, thân mảnh, tai to (to hơn cáo đỏ rõ, nhỏ hơn cáo fennec rõ). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): kit fox big ears short grey fur illustration
image.alt.en: A slim grey fox with big ears
image.alt.vi: Cáo xám mảnh, tai to
feedback.en: Big ears let out heat. But is this the biggest pair of all?
feedback.vi: Tai to giúp toả nhiệt. Nhưng đây có phải đôi tai to nhất không?

#### card arrange_fennec
label.en: Fennec fox
label.vi: Cáo fennec
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng mẫu: cáo rất nhỏ lông màu kem mỏng, đôi tai rất to dựng cao, gần bằng cả đầu. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): fennec fox huge ears cream fur illustration
image.alt.en: A small cream fox with huge ears
image.alt.vi: Cáo nhỏ màu kem, tai rất to
feedback.en: These are the biggest ears of all. What do big ears help with?
feedback.vi: Đây là đôi tai to nhất. Tai to giúp được việc gì?
> `feedback` hỏi về chính thẻ, không nói ô số mấy; EN dài nhất bảy mươi ký tự (`arrange_red`), VI dài nhất bảy mươi bốn ký tự (`arrange_arctic`). `start` sáu mươi bốn ký tự EN, `done` sáu mươi mốt ký tự EN, năm mươi bốn VI.
> [CẦN KIỂM] Thứ tự theo khí hậu và cỡ tai (quy tắc Allen): cáo Bắc Cực (lãnh nguyên, tai ngắn tròn) → cáo đỏ (ôn đới, tai vừa) → cáo kit (sa mạc Bắc Mỹ, tai to) → cáo fennec (sa mạc Sahara, tai to nhất so với thân, tới khoảng mười lăm xăng-ti-mét). Nguồn (chưa mở): Smithsonian's National Zoo, "Fennec fox"; National Park Service, "Kit fox" (Death Valley); Alaska Department of Fish and Game, "Arctic fox". Tên VI "cáo kit" (*Vulpes macrotis*) chưa chắc, chờ người chuyên môn; "cáo fennec" giữ như Explorer *Nơi sống trên Trái Đất* bài 7.

## Quiz

> Hình tư duy: spectrum (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `true_false` (q1; q6 lời Na), `fill_blank_bank` (q2, câu Từ mới), `single_choice` bốn lựa chọn (q3, q5), `multi_choice` (q4, **ba** đáp án đúng). Một câu misconception: q6 `adapt_by_wanting`.
> Dãy format tf, fbb, sc, mc, sc, tf (`_topic.md`); khác bài 2 (sc, tf, os, fbb, sc, tf).
> Kiểu hình mỗi câu (kể cả hình câu hỏi bị ẩn): w1 giấy cắt; w2 ảnh; q1 ảnh; q2 giấy cắt; q3 giấy cắt; q4 giấy cắt; q5 giấy cắt; q6 ảnh.

### q1
id: 8ceb2c12-5466-40ee-bfb0-f11f5ee51d1a
format: true_false
version: 1
dok: 1
prompt.en: An adaptation is an inherited feature that helps a living thing survive.
prompt.vi: Đặc điểm thích nghi là đặc điểm di truyền giúp sinh vật sống sót.
image.brief: [ảnh] Một con báo tuyết lông dày, đuôi dài xù, đứng trên sườn núi đá có cỏ (Commons CC0, CC BY, **không** CC BY-SA). Con vật hoang dã: không chuồng, lưới, người, chữ. Ảnh không có tuyết: đây là ảnh hoang dã hợp lệ duy nhất, các ảnh có tuyết đều chụp trong chuồng. Từ khoá tìm ảnh (EN): snow leopard rocky slope wild
image.alt.en: A snow leopard on a rocky mountain slope
image.alt.vi: Báo tuyết trên sườn núi đá
answer: true
hint.en: Think of the camel's wide feet in the desert.
hint.vi: Em nghĩ tới bàn chân rộng của lạc đà ở sa mạc.
explanation_correct.en: Yes. Wide feet, long lashes and a fatty hump all help camels survive.
explanation_correct.vi: Đúng rồi. Bàn chân rộng, lông mi dài và bướu mỡ đều giúp lạc đà sống sót.
explanation_wrong.en: It is true. An adaptation is an inherited feature that helps survival.
explanation_wrong.vi: Câu này đúng. Đặc điểm thích nghi là đặc điểm di truyền giúp sinh vật sống sót.
feedback_false.en: A camel's wide feet help it survive in sand. That feature is an adaptation.
feedback_false.vi: Bàn chân rộng giúp lạc đà sống được trên cát. Đó là một đặc điểm thích nghi.
> Câu mười hai từ (trùng ý chính một, DOK 1). Ảnh báo tuyết tả một con vật có nhiều đặc điểm thích nghi; không lộ đáp án.

### q2
id: 1469ef47-85b2-4ec2-b2c3-71bae85c40c9
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 4:3: một cành cây đầy lá xanh, giữa các lá có một con bọ lá thân dẹt xanh hình chiếc lá, khó nhận ra. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): leaf insect hidden among green leaves illustration
image.alt.en: A green insect among green leaves
image.alt.vi: Một con côn trùng xanh giữa đám lá xanh
sentence.en: A leaf insect's green, leaf-shaped body hides it from hungry birds. This is {1}.
sentence.vi: Thân màu xanh, hình chiếc lá giúp bọ lá trốn khỏi chim đói. Đó là {1}.
answers: q2_camouflage
hint.en: Think about why a bird might fly right past it.
hint.vi: Em nghĩ xem vì sao con chim có thể bay ngang qua mà không thấy nó.
explanation_correct.en: Yes. Camouflage helps an animal blend in, so it is hard to spot.
explanation_correct.vi: Đúng rồi. Nguỵ trang giúp con vật lẫn vào xung quanh, nên khó bị nhìn thấy.
explanation_wrong.en: The word is camouflage. Its colour and shape help it blend in.
explanation_wrong.vi: Từ cần điền là nguỵ trang. Màu và hình dạng giúp nó lẫn vào xung quanh.
> Câu Từ mới (SK-047), DOK 2: dùng từ core `camouflage` cho một con vật mới (đoạn ba dùng bọ que). Câu không chứa gốc từ. Bốn thẻ danh từ không đếm được, đều là từ core của chủ đề (camouflage, blubber, behaviour bài 3; diet bài 2), giấy cắt vuông 1:1, cùng nền kem. Hình câu hỏi giấy cắt (app ẩn). "hungry birds" nói nhẹ, không cảnh săn.

#### bank q2_camouflage
label.en: camouflage
label.vi: nguỵ trang
image.brief: [hình vẽ] Giấy cắt style E (SK-109), vuông 1:1, nền kem: một con bướm lá (*Kallima*) khép cánh, đậu giữa vài chiếc lá khô nâu trên mặt đất; mặt dưới cánh nâu có gân như gân lá, gần như lẫn hẳn. Không phải bướm đêm, không vỏ cây (bài 6 dùng bướm sâu đo trên vỏ cây). Bốn thẻ cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dead leaf butterfly Kallima wings closed among dry leaves illustration
image.alt.en: A butterfly that looks like a dry leaf
image.alt.vi: Bướm lá trông như chiếc lá khô
> Đổi 05/12 (lượt 9, pm): trước là bướm đêm trên vỏ cây, trùng hình bướm sâu đo bạch dương bài 6 (bằng chứng chọn lọc). Bướm lá khô khác bọ lá xanh ở hình câu hỏi (lá khô nâu, không phải lá xanh; bướm, không phải bọ). [CẦN KIỂM] Bướm lá (*Kallima inachus*, châu Á nhiệt đới) khép cánh trông như lá khô. Nguồn (chưa mở): Natural History Museum (London), "Orange oakleaf butterfly". Tên VI "bướm lá" chờ người chuyên môn.

#### bank q2_blubber
label.en: blubber
label.vi: lớp mỡ dưới da
feedback.en: Blubber is fat under the skin. It keeps animals warm, not hidden.
feedback.vi: Lớp mỡ dưới da giữ ấm cho con vật, không giúp nó ẩn mình.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: mặt cắt thân một con hải cẩu, thấy lớp mỡ màu kem dày dưới lớp da xám. Không máu, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): seal body cutaway thick fat layer illustration
image.alt.en: A seal cut away to show its thick fat
image.alt.vi: Mặt cắt hải cẩu, thấy lớp mỡ dày

#### bank q2_behaviour
label.en: behaviour
label.vi: tập tính
feedback.en: Behaviour is something an animal does. Its leaf shape is a body feature.
feedback.vi: Tập tính là việc con vật làm. Hình chiếc lá là đặc điểm cơ thể.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: một chuột sa mạc đang chui vào cửa hang dưới đồi cát. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): desert mouse going into burrow illustration
image.alt.en: A desert mouse going into its burrow
image.alt.vi: Chuột sa mạc chui vào hang

#### bank q2_diet
label.en: diet
label.vi: chế độ ăn
feedback.en: Diet is what an animal eats. This sentence is about how it looks.
feedback.vi: Chế độ ăn là thứ con vật ăn. Câu này nói về vẻ ngoài của nó.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: một con chim nhỏ đang mổ chùm quả mọng đỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): small bird eating red berries illustration
image.alt.en: A small bird eating red berries
image.alt.vi: Chim nhỏ mổ chùm quả đỏ
> Chuột sa mạc ở thẻ `behaviour` khác dáng với chuột nhảy ở ba `think` (không cùng hình).

### q3
id: f4d91c4d-9fba-4568-b4e8-fa6c874cb33b
format: single_choice
version: 1
dok: 2
prompt.en: A desert lizard lifts its feet in turn to cool them on hot sand. What is this?
prompt.vi: Một con thằn lằn sa mạc lần lượt nhấc chân lên cho mát trên cát nóng. Đây là gì?
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 4:3: một con thằn lằn nhỏ trên đồi cát nóng, nhấc một chân trước và một chân sau lên khỏi cát. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): desert lizard lifting two feet hot sand illustration
image.alt.en: A lizard lifting two feet off hot sand
image.alt.vi: Thằn lằn nhấc hai chân khỏi cát nóng
hint.en: Is the lizard using a special body part, or doing something?
hint.vi: Thằn lằn đang dùng một bộ phận đặc biệt, hay đang làm một việc?
explanation_correct.en: Yes. Lifting its feet is something the lizard does, so it is a behaviour.
explanation_correct.vi: Đúng rồi. Nhấc chân là việc thằn lằn làm, nên đó là một tập tính.
explanation_wrong.en: The answer is a behaviour adaptation. The lizard acts to stay cool.
explanation_wrong.vi: Đáp án là đặc điểm thích nghi về tập tính. Thằn lằn hành động để giữ mát.
> DOK 2: phân loại một ví dụ mới vào hai loại của ý chính hai. Câu hỏi hai câu, mười bốn và ba từ. Bốn lựa chọn giấy cắt khung dọc 4:5, nền kem; mỗi lựa chọn là một ví dụ của loại ấy (khác con thằn lằn trong câu). Hình câu hỏi giấy cắt (app ẩn).
> [CẦN KIỂM] Thằn lằn cát Namib (*Meroles anchietae*) "nhảy múa nhiệt": nhấc chân luân phiên để chân bớt nóng trên cát. Nguồn (chưa mở): National Geographic, "Shovel-snouted lizard"; BBC Earth, "Dancing lizard of the Namib".

#### option q3_behaviour
correct: true
label.en: A behaviour adaptation
label.vi: Thích nghi về tập tính
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung dọc 4:5, nền kem: bốn con chim cánh cụt hoàng đế đứng sát nhau thành một cụm giữa gió tuyết. Bốn lựa chọn cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): emperor penguins huddling together illustration
image.alt.en: Penguins huddled close together in the wind
image.alt.vi: Chim cánh cụt đứng sát nhau giữa gió

#### option q3_body
correct: false
feedback.en: The lizard uses its feet, but lifting them is something it does.
feedback.vi: Thằn lằn dùng chân, nhưng nhấc chân lên là việc nó làm.
label.en: A body part adaptation
label.vi: Thích nghi về bộ phận cơ thể
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: cận cảnh bàn chân rộng có đệm dày của lạc đà trên cát. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): camel wide padded foot on sand illustration
image.alt.en: A camel's wide, padded foot on sand
image.alt.vi: Bàn chân rộng có đệm của lạc đà trên cát

#### option q3_camouflage
correct: false
feedback.en: Camouflage is a colour or pattern that hides an animal.
feedback.vi: Nguỵ trang là màu sắc hay hoa văn giúp con vật ẩn mình.
label.en: Camouflage
label.vi: Nguỵ trang
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: một con cú lông nâu xám đậu sát thân cây, lẫn vào vỏ cây. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): owl blending into tree trunk illustration
image.alt.en: An owl blending into a tree trunk
image.alt.vi: Con cú lẫn vào thân cây

#### option q3_diet
correct: false
feedback.en: Diet is what an animal eats. Lifting feet has nothing to do with food.
feedback.vi: Chế độ ăn là thứ con vật ăn. Nhấc chân không liên quan tới thức ăn.
label.en: Part of its diet
label.vi: Một phần chế độ ăn
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: một con thằn lằn khác màu đang nhìn một con bọ cánh cứng nhỏ trên lá khô (chưa ăn). Không máu, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): lizard looking at small beetle illustration
image.alt.en: A lizard looking at a small beetle
image.alt.vi: Thằn lằn nhìn một con bọ cánh cứng nhỏ
> Chim cánh cụt túm tụm là ví dụ của Explorer *Nơi sống trên Trái Đất* bài 2 (bé đã gặp), dùng làm hình cho "tập tính".

### q4
id: 5938d73c-5859-4a45-97a9-e38ec0134844
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these are adaptations for a very cold habitat?
prompt.vi: Những đặc điểm nào dưới đây là thích nghi với nơi sống rất lạnh?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 4:3: một vùng lãnh nguyên phủ tuyết, gió thổi tuyết bay, không cây cao, không con vật. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): snowy windy tundra no trees illustration
image.alt.en: A snowy, windy land with no trees
image.alt.vi: Vùng đất tuyết lộng gió, không có cây
hint.en: Which features would keep body heat in?
hint.vi: Đặc điểm nào sẽ giữ hơi ấm trong cơ thể?
explanation_correct.en: Yes. Thick fur, blubber and small ears all help keep body heat in.
explanation_correct.vi: Đúng rồi. Lông dày, lớp mỡ dưới da và tai nhỏ đều giúp giữ hơi ấm.
explanation_wrong.en: Three are right: thick fur, blubber and small ears. They keep heat in.
explanation_wrong.vi: Có ba đáp án đúng: lông dày, lớp mỡ dưới da và tai nhỏ. Chúng giữ hơi ấm.
> DOK 2: áp ý chính một, hai (và Chơi) vào năm đặc điểm. `multi_choice` **ba** đáp án đúng (`_topic.md`). Ba đáp án đúng khác hẳn nhau về hình (bò xạ lông dài; mặt cắt hải cẩu; thỏ pika tai tròn), `alt` không chung chữ. Năm lựa chọn giấy cắt khung dọc 4:5, nền kem. Hình câu hỏi giấy cắt (app ẩn).

#### option q4_thick_fur
correct: true
label.en: Long, thick fur
label.vi: Bộ lông dài và dày
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung dọc 4:5, nền kem: một con bò xạ hương lông nâu dài phủ gần chạm đất. Năm lựa chọn cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): musk ox long shaggy brown fur illustration
image.alt.en: A musk ox with long, shaggy fur
image.alt.vi: Bò xạ hương lông dài xù

#### option q4_blubber
correct: true
label.en: Blubber under the skin
label.vi: Lớp mỡ dày dưới da
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: một con hải mã nằm trên tảng băng, thân tròn đầy, nếp da dày. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): walrus lying on ice plump body illustration
image.alt.en: A plump walrus lying on ice
image.alt.vi: Hải mã tròn trịa nằm trên băng
> Hình hải mã (khác thẻ `blubber` câu q2 là mặt cắt hải cẩu, khác ảnh từ vựng là hải cẩu chụp thật).

#### option q4_small_ears
correct: true
label.en: Small, round ears
label.vi: Tai nhỏ và tròn
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: một con thỏ pika nhỏ ngồi trên đá núi, tai nhỏ tròn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): pika small round ears on rock illustration
image.alt.en: A pika with small, round ears
image.alt.vi: Thỏ pika có tai nhỏ, tròn
> [CẦN KIỂM] Thỏ pika sống ở núi cao lạnh, tai nhỏ tròn giúp giữ nhiệt. Nguồn (chưa mở): National Park Service, "American pika". Tên VI "thỏ pika" chờ người chuyên môn.

#### option q4_huge_ears
correct: false
feedback.en: Huge, thin ears let heat out. They suit hot places better.
feedback.vi: Tai rất to và mỏng làm thoát nhiệt. Chúng hợp với nơi nóng hơn.
label.en: Huge, thin ears
label.vi: Tai rất to và mỏng
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: một con thỏ rừng sa mạc đôi tai rất dài, mỏng, dựng cao. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): jackrabbit very long thin ears illustration
image.alt.en: A hare with very long, thin ears
image.alt.vi: Thỏ rừng có tai rất dài, mỏng

#### option q4_thin_fur
correct: false
feedback.en: Short, thin fur lets body heat escape fast.
feedback.vi: Lông ngắn và mỏng để hơi ấm cơ thể thoát ra nhanh.
label.en: Short, thin fur
label.vi: Lông ngắn và mỏng
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: một con linh dương nhỏ lông ngắn mịn màu cát, chân mảnh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): gazelle short smooth sandy fur illustration
image.alt.en: A gazelle with short, smooth fur
image.alt.vi: Linh dương lông ngắn, mịn

### q5
id: 9ba5aff5-bcef-4725-b2d6-c7fba626b3cf
format: single_choice
version: 1
dok: 3
prompt.en: Imagine a polar bear living in a hot desert. Why would it struggle most?
prompt.vi: Em thử tưởng tượng một con gấu Bắc Cực sống ở sa mạc nóng. Vì sao nó sẽ khó sống nhất?
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 4:3, cảnh tưởng tượng: một gấu Bắc Cực lông trắng dày đứng trên đồi cát vàng dưới Mặt Trời gay gắt, lè lưỡi như đang nóng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): polar bear on sand dune hot sun imaginary illustration
image.alt.en: A polar bear standing on a hot sand dune
image.alt.vi: Gấu Bắc Cực đứng trên đồi cát nóng
hint.en: Think about what thick fur and blubber are built to do.
hint.vi: Em nghĩ xem bộ lông dày và lớp mỡ sinh ra để làm gì.
explanation_correct.en: Yes. Fur and blubber keep heat in, so the bear would get far too hot.
explanation_correct.vi: Đúng rồi. Lông và lớp mỡ giữ nhiệt, nên con gấu sẽ nóng quá mức.
explanation_wrong.en: The answer is the heat. Thick fur and fat would trap far too much of it.
explanation_wrong.vi: Đáp án là cái nóng. Lông dày và lớp mỡ sẽ giữ lại quá nhiều nhiệt.
> DOK 3 "chọn lý do đúng nhất": nối đặc điểm thích nghi với nơi sống (ý chính một) và loại ý sai "một con tự đổi" (ý chính ba). Câu hỏi hai câu, chín và năm từ. Bốn lựa chọn giấy cắt khung dọc 4:5, nền kem. Hình câu hỏi giấy cắt (app ẩn). Là cảnh tưởng tượng, không nói chuyện đem con vật đi.

#### option q5_heat
correct: true
label.en: Its thick fur and fat would trap too much heat
label.vi: Lông dày và lớp mỡ sẽ giữ quá nhiều nhiệt
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung dọc 4:5, nền kem: mặt cắt thân gấu Bắc Cực, thấy lớp lông dày và lớp mỡ màu kem, phía ngoài là những vệt nắng đỏ cam bao quanh. Bốn lựa chọn cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): polar bear cutaway fur fat surrounded by heat illustration
image.alt.en: A bear's thick fur and fat wrapped in heat
image.alt.vi: Lông dày và lớp mỡ của gấu giữa cái nóng

#### option q5_grow_thin
correct: false
feedback.en: One bear cannot change its inherited fur to suit a new home.
feedback.vi: Một con gấu không thể đổi bộ lông nó thừa hưởng cho hợp nơi ở mới.
label.en: It would quickly grow thin fur to cope
label.vi: Nó sẽ mọc nhanh bộ lông mỏng để chịu được
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: một gấu trắng lông mỏng ngắn đứng trên cát, như vừa đổi bộ lông. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): white bear short thin fur on sand illustration
image.alt.en: A white bear with thin fur on sand
image.alt.vi: Gấu trắng lông mỏng đứng trên cát

#### option q5_hide
correct: false
feedback.en: White fur stands out on golden sand. And heat is the bigger problem.
feedback.vi: Lông trắng rất nổi trên cát vàng. Và cái nóng mới là chuyện lớn hơn.
label.en: Its white fur would hide it well on sand
label.vi: Lông trắng giúp nó ẩn mình tốt trên cát
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: một gấu trắng đứng giữa đồi cát vàng, nổi bật hẳn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): white bear standing out on golden sand illustration
image.alt.en: A white bear standing out on golden sand
image.alt.vi: Gấu trắng nổi bật trên cát vàng

#### option q5_seals
correct: false
feedback.en: Deserts have no seals. A polar bear's usual food would be gone.
feedback.vi: Sa mạc không có hải cẩu. Thức ăn quen của gấu Bắc Cực sẽ không còn.
label.en: It would find plenty of seals to eat
label.vi: Nó sẽ tìm được nhiều hải cẩu để ăn
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền: một con hải cẩu nằm phơi nắng trên tảng băng (cảnh băng, không có gấu). Không mũi tên, không chữ, không cảnh săn. Từ khoá tìm ảnh (EN): seal resting on ice floe illustration
image.alt.en: A seal resting on an ice floe
image.alt.vi: Hải cẩu nằm nghỉ trên tảng băng

### q6
id: cfb98dda-0c49-4c41-857f-b623a3d294c5
format: true_false
version: 1
dok: 3
misconception: adapt_by_wanting
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: If its pond dries up, a fish will grow legs to walk to water.
statement.vi: Nếu ao cạn nước, con cá sẽ mọc chân để đi tìm nước.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Một cái ao nhỏ đang cạn mùa khô, nước còn ít ở giữa, bờ là bùn khô nứt nẻ (Commons CC0, CC BY). Không cá chết, không con vật, không người, không chữ. Từ khoá tìm ảnh (EN): drying pond cracked mud edge dry season
image.alt.en: A small pond drying up, with cracked mud around it
image.alt.vi: Ao nhỏ đang cạn, bờ bùn nứt nẻ
hint.en: Think about how a camel got its wide feet.
hint.vi: Em nghĩ xem lạc đà có bàn chân rộng như thế nào.
explanation_correct.en: One animal cannot grow new body parts because it needs them. Adaptations build up over many generations.
explanation_correct.vi: Một con vật không thể mọc bộ phận mới chỉ vì nó cần. Đặc điểm thích nghi hình thành qua rất nhiều thế hệ.
explanation_wrong.en: It is false. A fish cannot grow legs in its lifetime, however much it needs them.
explanation_wrong.vi: Câu này sai. Con cá không thể mọc chân trong đời nó, dù cần tới đâu.
feedback_true.en: No fish can sprout legs in one lifetime. Body parts are inherited.
feedback_true.vi: Không con cá nào mọc được chân trong một đời. Bộ phận cơ thể là do thừa hưởng.
> DOK 3: bắt lỗi lời Na (ý sai `adapt_by_wanting`) bằng ví dụ mới (đoạn năm nói chung "không con vật nào mọc bộ phận mới vì cần"). `statement` mười ba từ. `explanation_correct` đứng một mình (thẻ ôn): hai câu mười và sáu từ. Ảnh ao cạn tả tình huống, không cá chết (`_topic.md` An toàn).

## Câu hỏi mở

> Câu "nêu hai cách" (DOK 3), nối ý chính hai (bộ phận cơ thể và tập tính) với đoạn ba, bốn và Chơi. Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: 71b3fff2-01e8-4269-a432-aa6ca16c4989
type: open_response
version: 1
dok: 3
prompt.en: How might an animal in a hot, dry desert keep cool? Give two ways.
prompt.vi: Một con vật ở sa mạc nóng và khô có thể giữ mát thế nào? Em nêu hai cách.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 5:2: một sa mạc lúc chiều tà, đồi cát dài, vài bụi cây khô, một cửa hang nhỏ dưới chân đồi, Mặt Trời thấp. Không con vật nào, không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): desert dunes at dusk small burrow entrance illustration
image.alt.en: A desert at dusk with a small burrow
image.alt.vi: Sa mạc lúc chiều tà, có một cửa hang nhỏ
hints.1.en: Think of a body part that could let heat out.
hints.1.vi: Em nghĩ tới một bộ phận cơ thể có thể toả bớt nhiệt.
hints.2.en: Think of something the animal could do at the hottest time of day.
hints.2.vi: Em nghĩ xem con vật có thể làm gì vào lúc nóng nhất trong ngày.
sample.en: It could have big ears that let out heat. It could also hide in a burrow by day and come out at night. One is a body part, one is a behaviour.
sample.vi: Nó có thể có đôi tai to để toả nhiệt. Nó cũng có thể trốn trong hang ban ngày và ra ngoài ban đêm. Một cách là bộ phận cơ thể, một cách là tập tính.
> Câu hỏi mười bốn từ (hai câu, mười một và ba); câu mẫu ba mươi hai từ, câu dài nhất mười bốn từ (giới hạn bốn mươi). Ý chấm bốn, năm, bốn từ.

#### point open_ears
text.en: Big ears let out heat
text.vi: Tai to giúp toả nhiệt

#### point open_burrow
text.en: Hide in a burrow by day
text.vi: Trốn trong hang ban ngày

#### point open_types
text.en: Body part and behaviour
text.vi: Bộ phận cơ thể và tập tính

## Từ vựng

> Bốn từ core (adaptation, blubber, camouflage, behaviour), cả bốn in đậm một lần ở phần Đọc. Không lặp từ core đã học (`survive` Discoverer *Khủng long*; `habitat`; `adapted` Discoverer *Cây sống thế nào?* bài 9; `predator`, `prey`; `environment`, `diet` bài 2).
> `adaptation` (danh từ) là bậc đào sâu của `adapted` (tính từ, Discoverer): Scientist định nghĩa rõ là đặc điểm di truyền.

### adaptation
id: dba710bd-a46c-46f1-ba7d-9846911e675e
tier: core
term.en: adaptation
term.vi: đặc điểm thích nghi
example.en: A camel's wide feet are an adaptation for walking on sand.
example.vi: Bàn chân rộng của lạc đà là đặc điểm thích nghi để đi trên cát.
image.brief: [ảnh] Cận cảnh bàn chân rộng của lạc đà đặt trên cát (Commons CC0, CC BY); khung thẻ từ 4:3; khác ảnh đoạn một (toàn thân). Không người, không dây, không chữ. Từ khoá tìm ảnh (EN): camel foot on sand close up
image.alt.en: A camel's wide foot on the sand
image.alt.vi: Bàn chân rộng của lạc đà trên cát

### blubber
id: 7d994e29-e5c1-4b97-9e39-62d46fde3c22
tier: core
term.en: blubber
term.vi: lớp mỡ dưới da
example.en: A thick layer of blubber keeps a seal warm in icy water.
example.vi: Lớp mỡ dày dưới da giữ ấm cho hải cẩu trong nước lạnh như băng.
image.brief: [ảnh] Một con hải cẩu tròn trịa nằm trên băng hay bãi đá lạnh (Commons CC0, CC BY, hoặc NOAA phạm vi công cộng); khung thẻ từ 4:3. Không người, không thẻ đánh dấu, không chữ. Từ khoá tìm ảnh (EN): seal resting on ice
image.alt.en: A plump seal resting on the ice
image.alt.vi: Hải cẩu tròn trịa nằm trên băng

### camouflage
id: 2bb8b125-9059-40c6-94a2-f8f324deabf2
tier: core
term.en: camouflage
term.vi: nguỵ trang
example.en: The owl's brown feathers are camouflage against the tree bark.
example.vi: Bộ lông nâu của con cú là nguỵ trang khi đậu trên vỏ cây.
image.brief: [ảnh] Một con cú (hay chim cú muỗi mỏ quặp) lông nâu xám đậu sát thân cây, gần như lẫn vào vỏ cây (Commons CC0, CC BY); khung thẻ từ 4:3. Không người, không chữ. Từ khoá tìm ảnh (EN): owl camouflaged against tree bark
image.alt.en: An owl hard to see against tree bark
image.alt.vi: Con cú khó thấy trên vỏ cây
> Ảnh thật, khác lựa chọn giấy cắt `q3_camouflage` (cũng là cú): một ảnh chụp, một hình vẽ, không cùng hình.

### behaviour
id: 1292ef63-fa1d-4b7a-bdf0-943ea27f216a
tier: core
term.en: behaviour
term.vi: tập tính
example.en: Hiding in a burrow by day is a behaviour that helps desert animals.
example.vi: Trốn trong hang ban ngày là một tập tính giúp con vật sa mạc.
image.brief: [ảnh] Vài con chồn đất (meerkat) đứng canh trên gò cát cạnh hang (Commons CC0, CC BY); khung thẻ từ 4:3. Con vật hoang dã: không chuồng, lưới, người, chữ. Từ khoá tìm ảnh (EN): meerkats standing guard near burrow
image.alt.en: Meerkats standing on guard near their burrow
image.alt.vi: Chồn đất đứng canh gần hang

## Thưởng

### wood_frog
id: 77be5309-7619-49b5-b876-ada778208604
set: adaptations
rarity: common
name.en: Wood frog
name.vi: Ếch rừng
tag.en: A frog that survives being frozen
tag.vi: Chú ếch sống sót khi bị đông cứng
fact.en: In winter, a wood frog can freeze nearly solid, then thaw out in spring.
fact.vi: Mùa đông, ếch rừng có thể đông cứng gần hết, rồi tan ra khi xuân về.
image.brief: [ảnh] Một con ếch rừng nâu có vệt sẫm quanh mắt như đeo mặt nạ, ngồi trên lá khô (Commons CC0, CC BY, hoặc USFWS, NPS phạm vi công cộng). Không tay, không người, không chữ. Cắt vuông. Từ khoá tìm ảnh (EN): wood frog Lithobates sylvaticus leaf litter
image.alt.en: A brown wood frog with a dark eye mask
image.alt.vi: Ếch rừng nâu có vệt sẫm quanh mắt
> [CẦN KIỂM] Ếch rừng (*Lithobates sylvaticus*, Bắc Mỹ) chịu được khi khoảng hai phần ba nước trong cơ thể đóng băng, tim ngừng đập, rồi sống lại khi tan băng; đường trong máu bảo vệ tế bào. Nguồn (chưa mở): National Park Service, "Wood frog" (Denali); Smithsonian Magazine, "Frozen frogs". Tên VI "ếch rừng" chờ người chuyên môn. `fact` khác đoạn bốn (ếch vùi bùn mùa khô). Thẻ common.

## Ghi chú cho hoạ sĩ

- **Ảnh thật (mười):** w2 đàn ngựa hoang; `read_p1` lạc đà một bướu đứng giữa sa mạc sỏi; `read_p3` bọ que trên cành; q1 báo tuyết trên sườn núi đá có cỏ (không tuyết; ảnh hoang dã hợp lệ duy nhất); q6 ao đang cạn; từ `adaptation` (bàn chân lạc đà), `blubber` (hải cẩu), `camouflage` (cú trên vỏ cây), `behaviour` (chồn đất đứng canh trên gò cát cạnh hang); thẻ `wood_frog`.
- **Giấy cắt style E (SK-109), khoảng bốn mươi tám hình mới:** hình câu hỏi và bốn lựa chọn w1 (cùng dáng gấu); `read_p2`, `read_p4`, `read_p5`; ba `think` (cùng chuột nhảy, cùng đồi cát); bốn thẻ Chơi (mẫu `foxFour`); hình câu hỏi và bốn thẻ q2; hình câu hỏi và bốn lựa chọn q3; hình câu hỏi và năm lựa chọn q4; hình câu hỏi và bốn lựa chọn q5; câu hỏi mở 5:2. Không mũi tên, không chữ, không số.
- **Mẫu `foxFour`** (quan trọng cho Chơi): bốn con cáo cùng góc nhìn ba phần tư, cùng cỡ đầu trong khung, cùng nền kem trơn, không cảnh nền. Cỡ tai tăng rõ từng bậc: cáo Bắc Cực tai nhỏ tròn lẫn trong lông → cáo đỏ tai nhọn vừa → cáo kit tai to → cáo fennec tai rất to (gần bằng đầu). Lông giảm dần từ dày xù tới mỏng. Màu theo loài thật.
- **Đúng khoa học:** lạc đà một bướu (bướu mỡ); bọ que, bọ lá đúng dáng; bướm lá (`q2_camouflage`) khép cánh, mặt dưới cánh nâu như lá khô, không vẽ thành bướm đêm trên vỏ cây (tránh trùng bướm sâu đo bài 6); ếch trong buồng bùn mắt nhắm, không chết khô; hải mã có ngà; bò xạ hương lông dài; pika tai nhỏ tròn; thỏ rừng sa mạc tai rất dài.
- **An toàn hình:** không cảnh săn, không con mồi bị bắt (thằn lằn chỉ nhìn bọ cánh cứng; hải cẩu nằm một mình); gấu da trần là hình tưởng tượng dễ thương; ao cạn không cá chết.
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần): mỗi ảnh một chỗ (không có "Dùng lại hình").
- Trong lượt, ảnh hiện: bốn lựa chọn w1, ảnh ngựa hoang w2, ảnh báo tuyết q1, bốn thẻ q2, bốn lựa chọn q3, năm lựa chọn q4, bốn lựa chọn q5, ảnh ao cạn q6. Không ảnh nào hiện hai lần; không ảnh nào vừa là lựa chọn vừa là thẻ. Cú giấy cắt (`q3_camouflage`) và cú ảnh thật (từ `camouflage`) là hai hình khác; mặt cắt hải cẩu (`q2_blubber`), hải mã (`q4_blubber`), hải cẩu trên băng (`q5_seals`) và ảnh hải cẩu (từ `blubber`) là bốn hình khác.
- **Kiểu hình mỗi câu** (kể cả hình câu hỏi ẩn): w1 giấy cắt; w2 ảnh; q1 ảnh; q2 giấy cắt; q3 giấy cắt; q4 giấy cắt; q5 giấy cắt; q6 ảnh.
- **Khó tìm:** báo tuyết hoang dã không chuồng (CC BY); bàn chân lạc đà cận cảnh không có người, dây; chồn đất không chuồng; ếch rừng (NPS, USFWS thường phạm vi công cộng); ao cạn không cá chết, không rác.

## Ghi chú cho dev

- **Block và format:** Khởi động `single_choice` (w1 ôn `noi-song-tren-trai-dat/bac-cuc`), `true_false` (w2 ôn `lich-su-trai-dat-va-su-song/sinh-vat-thay-doi-qua-thoi-gian`); cả hai đã có `id`. Đọc: `read_passage` (năm đoạn, `stop.after: 3`, ba `think`, không `fact`, bốn từ in đậm), `word_list` (bốn từ core). Chơi: `arrange_board` `axis` (bốn ô, **không** `fixed`, hai nhãn đầu trục). Không Thí nghiệm. Quiz: `true_false` ×2 (q6 lời Na), `fill_blank_bank` (bốn thẻ), `single_choice` ×2, `multi_choice` (năm lựa chọn, **ba** đúng). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `wood_frog` (common, bộ `adaptations`).
- **Tham chiếu:** `misconception: adapt_by_wanting` (q6) → `_topic.md`. Chạy `ids` sau bài 2.
- **Bold:** `**adaptation**`, `**blubber**` đúng dạng; `**Camouflage**`, `**Behaviour**` viết hoa đầu câu (nhờ máy xác nhận khớp không phân biệt hoa thường, như `**Stone tools**` SK-108).
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 45 · 44 · 50 · 48 · 44 = 231; câu Dừng lại nghĩ mười lăm (sát; nếu cảnh báo, bỏ "special"); câu hỏi mở mười bốn; câu mẫu ba mươi hai; ý dài nhất năm. Câu EN dài nhất mười bốn từ (đoạn hai câu hai, đoạn bốn câu bốn, q3 câu một, câu mẫu câu hai). Mục tiêu mười ba từ.
- **Nhãn Chơi (SK-116):** EN dài nhất mười ký tự ("Arctic fox", "Fennec fox"), từ EN dài nhất sáu; VI dài nhất mười một ("Cáo Bắc Cực"). Lời Chơi dài nhất: EN bảy mươi ký tự, VI bảy mươi bốn ký tự. Nhờ máy đếm lại và quét `fit85`.
- **Bậc (SK-081):** `axis` không ô mốc, bốn thẻ bé đặt → bậc 2; câu q5 `single_choice` không nâng bậc.
- **Giọng đọc:** VI nghe thử "cáo fennec" (máy từng nghe "phê nét" ở Explorer), "cáo kit", "nguỵ trang", "tập tính", "thỏ pika", "bò xạ hương", "chồn đất". EN nghe thử "blubber", "camouflage", "behaviour", "fennec".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** adaptation, blubber, camouflage, behaviour, eyelashes, hump, burrow, stick insect, leaf insect, lizard, walrus, musk ox, pika, gazelle, habitat, generations.
