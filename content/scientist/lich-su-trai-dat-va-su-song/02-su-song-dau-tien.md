---
id: 857c1f13-e045-46fd-a6c9-e4f1ed1e381b
topic: lich-su-trai-dat-va-su-song
slug: su-song-dau-tien
order: 2
stage: core
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: timeline
---

## Tiêu đề
en: The first life in the sea
vi: Sự sống đầu tiên trong biển
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (`new-earth-history-and-life` bài 2).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-108, ngày 05/12/2026, người A. Mọi dòng `id:` để trống; dev chạy `ids` sau bài 1 (w1 ôn bài 1).

## Mục tiêu
en: I can explain what the first living things were like.
vi: Em giải thích được những sinh vật đầu tiên trông như thế nào.
> Mười từ EN. G1–G5: một ý chung về sự sống; vịnh có đá xtrô-ma-tô-lít sống chỉ nói chung "vài vịnh ấm", tên Shark Bay (Úc) chỉ ở thẻ thưởng.
> Ranh giới: *Đa dạng sự sống* bài 5 đã dạy `microorganism`, `bacteria`, `cell` (vi sinh vật là sinh vật sống, tế bào); Discoverer *Cây sống thế nào?* bài 3 dạy `oxygen` (lá thải ô-xi). Bài này dùng các từ đó không in đậm. Phần mới: sự sống đầu tiên là sinh vật đơn bào trong biển, đá xtrô-ma-tô-lít là bằng chứng, sinh vật tí hon làm không khí có ô-xi, rất lâu sau mới có sinh vật nhiều tế bào và con vật có vỏ.
> Không dạy nguồn gốc sự sống như một điều đã biết: đoạn hai nói rõ "chưa ai biết chắc".

## Ý chính
1.en: The first living things were tiny, and each was just one cell.
1.vi: Những sinh vật đầu tiên rất nhỏ, và mỗi sinh vật chỉ là một tế bào.
2.en: Tiny sea life used sunlight and slowly filled the air with oxygen.
2.vi: Sinh vật tí hon trong biển dùng ánh nắng và dần làm đầy không khí bằng ô-xi.
3.en: Over a very long time, life became bigger and more varied.
3.vi: Qua một thời gian rất dài, sự sống to dần lên và đa dạng hơn.
> Từ cụ thể tới trừu tượng: sinh vật đầu tiên trông thế nào → chúng đổi bầu không khí → sự sống thay đổi qua thời gian dài (bắc cầu tới bài 7). Câu EN mười một, mười một, mười một từ. Không thuật ngữ mới trong ý chính (K8; bỏ "single-celled", bỏ "billions of years").
> Ghép ý chính với câu đầu đoạn (đếm tay; dev chạy `--key-points`): ý một ↔ đoạn hai (câu đầu "Pond water holds living things too tiny to see.": chung living, things, tiny = 3; đoạn năm chỉ tiny = 1); ý hai ↔ đoạn bốn ("Plants use sunlight and give out oxygen.": chung use, sunlight, oxygen = 3; đoạn năm tiny, life = 2); ý ba ↔ đoạn năm ("For a very long time, life stayed tiny.": chung very, long, time, life = 4). Đoạn một, ba không ghép ý chính.
> K1–K16 (SK-151, 09/12): bậc viết lại chữ; trước trượt 8/16 (K1, K3, K4, K5, K8, K10, K14 sát, K16) → sau 0/16; K14 tay = 3 (single-celled, stromatolite, many-celled; bỏ `ancient` khỏi bài, xem Từ vựng; `sponge`, `shell`, `mat` là từ thường, `oxygen`, `fossil`, `cell` đã học). Số: một chỗ ở đoạn hai ("ba tỉ rưỡi năm", mốc "trước mọi con vật, cái cây"); đoạn khác không số.
> Vòng 3 (S1, 09/12): sửa K10 (q4 hỏi "ô-xi đầu tiên, từ rất lâu trước khi có cây", đoạn bốn nói rõ sinh vật tí hon làm ô-xi trước khi có cây, bỏ hint "Think of plants"; q1 "almost no oxygen"; q4_shelled bỏ "eat food"), K15 (đoạn ba còn ba câu sự kiện, đoạn bốn gộp "thải" và "tích lại"), K12 (q6 hint), K13 (q1 explanation_wrong có lý do). Tự chấm lại: 0/16 trượt.
> Soát K3, K5, K8, K10, K13: K3 ba từ in đậm (single-celled, stromatolites, many-celled) đều đứng sau câu tả; K5 có `> Câu hỏi trục`, câu hỏi dẫn đoạn một, nối Then, Later, So, đoạn năm trả lời; K8 ba ý không thuật ngữ; K10 mỗi câu có `> dựa trên` và chữ đáp án, lựa chọn, feedback có trong đoạn (đã đổi lựa chọn sai không có trong đoạn); K13 giải thích có lý do hoặc dùng lại so sánh (nước ao, chồng bánh, cây xanh).

## Khởi động

> Hai câu, khác dạng, DOK một: w1 `true_false` ôn bài 1 (mưa lấp đầy đại dương; sự sống bắt đầu trong biển ấy); w2 `single_choice` ôn Scientist *Đa dạng sự sống* bài 5 (sinh vật làm từ tế bào; nền cho đoạn hai).

### w1
id: fc8227e8-9d5c-4aa7-a4fb-330fe35be6be
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: lich-su-trai-dat-va-su-song/trai-dat-ra-doi
prompt.en: As young Earth cooled, rain fell for a long time and filled the oceans.
prompt.vi: Khi Trái Đất non nguội dần, mưa rơi rất lâu và lấp đầy các đại dương.
image.brief: Dùng lại hình `read_p5` ở bài `lich-su-trai-dat-va-su-song/trai-dat-ra-doi`.
image.alt.en: Volcanoes puffing steam as heavy rain fills low land
image.alt.vi: Núi lửa phun hơi nước, mưa lớn lấp đầy vùng trũng
answer: true
hint.en: Remember where the steam from the volcanoes went.
hint.vi: Em nhớ lại hơi nước từ núi lửa đã đi đâu.
explanation_correct.en: Yes. Rain filled the low places, and those first oceans became home to life.
explanation_correct.vi: Đúng rồi. Mưa lấp đầy những vùng trũng, và đại dương đầu tiên ấy thành nơi sự sống bắt đầu.
explanation_wrong.en: It is true. Steam cooled into rain, and rain filled the first oceans.
explanation_wrong.vi: Câu này đúng. Hơi nước nguội thành mưa, và mưa lấp đầy các đại dương đầu tiên.
feedback_false.en: Volcanoes puffed out steam, and the steam fell back as rain.
feedback_false.vi: Núi lửa phun hơi nước, và hơi nước rơi trở lại thành mưa.
> Hình mượn bài 1 (giấy cắt mưa và núi lửa) tả lúc được nói tới; câu đúng nên hình không lộ gì sai.

### w2
id: e3c94487-ca11-4a63-9e27-77711b4a3b27
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: da-dang-su-song/vi-sinh-vat
prompt.en: All living things are built from tiny units. What are these units called?
prompt.vi: Mọi sinh vật đều được tạo nên từ những đơn vị tí hon. Chúng gọi là gì?
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Tiny round and rod-shaped life in shallow water
image.alt.vi: Sinh vật tí hon hình tròn và hình que trong nước nông
hint.en: Remember the word for one tiny living unit, like one bacterium.
hint.vi: Em nhớ lại từ chỉ một đơn vị sống tí hon, như một con vi khuẩn.
explanation_correct.en: Yes. Some living things are just one cell, and others have billions.
explanation_correct.vi: Đúng rồi. Có sinh vật chỉ có một tế bào, có sinh vật có hàng tỉ tế bào.
explanation_wrong.en: The answer is cells. Every living thing is made of one cell or more.
explanation_wrong.vi: Đáp án là tế bào. Sinh vật nào cũng gồm một hay nhiều tế bào.
> Bốn lựa chọn giấy cắt cùng khung dọc 4:5, nền kem, mỗi hình một nhóm vật tí hon phóng to. Hình câu hỏi là hình đoạn hai (giấy cắt); app ẩn; `alt` không nói "cell".

#### option w2_cells
correct: true
label.en: Cells
label.vi: Tế bào
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung dọc 4:5, nền kem: một mảng gồm nhiều ô tròn xanh nhạt sát nhau, mỗi ô có một chấm sẫm ở giữa (như tế bào lá nhìn qua kính). Bốn lựa chọn cùng nền, cùng độ phóng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): many round cells close together illustration
image.alt.en: Many round units packed close together
image.alt.vi: Nhiều ô tròn xếp sát nhau

#### option w2_crystals
correct: false
feedback.en: Crystals are not alive. They grow from minerals, not by feeding.
feedback.vi: Tinh thể không phải sinh vật. Chúng lớn lên từ khoáng chất, không nhờ ăn.
label.en: Crystals
label.vi: Tinh thể
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: một chùm tinh thể nhọn trong suốt màu tím nhạt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): cluster of pointed crystals illustration
image.alt.en: A cluster of pointed purple crystals
image.alt.vi: Một chùm tinh thể nhọn màu tím

#### option w2_grains
correct: false
feedback.en: Sand grains are tiny bits of rock. Rock is not alive.
feedback.vi: Hạt cát là mẩu đá tí hon. Đá không phải sinh vật.
label.en: Sand grains
label.vi: Hạt cát
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: nhiều hạt cát vàng nâu méo phóng to, rời nhau. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): magnified sand grains illustration
image.alt.en: Big, uneven grains of sand
image.alt.vi: Những hạt cát to, méo

#### option w2_drops
correct: false
feedback.en: Water drops help life, but a drop of water is not alive.
feedback.vi: Giọt nước giúp sự sống, nhưng giọt nước không phải sinh vật.
label.en: Water drops
label.vi: Giọt nước
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: vài giọt nước xanh trong, to nhỏ khác nhau. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): clear water drops illustration
image.alt.en: A few clear drops of water
image.alt.vi: Vài giọt nước trong

## Đọc

> Câu hỏi trục: How did life begin, and how did it change? · Sự sống bắt đầu thế nào, và đổi thay ra sao?
> Viết lại 09/12 (SK-151). Mỗi câu EN tối đa mười hai từ. Số từ EN đếm tay: 40 · 43 · 45 · 35 · 40 = 203 (dev đo lại). Ký tự EN (bỏ `**`, `{key}`, đếm tay): khoảng 206 · 235 · 234 · 185 · 221. VI khoảng 200 · 232 · 215 · 200 · 227. Không đoạn EN nào quá 235; đoạn hai, ba EN 235 · 234, VI ≤ 235 nên đạt luật ≤ 235 (dev đo, nếu VI ≥ 235 thì EN đã ≤ 235).
> Mạch kể: Trái Đất có biển nhưng đất trơ trụi, không khí thiếu ô-xi, trong biển có gì sống chưa (câu hỏi dẫn) → sự sống đầu tiên giống những vật sống trong giọt nước ao, mỗi con một tế bào → chồng bánh rán lớn từng lớp, gò đá do sinh vật tí hon xây, là manh mối → như cây xanh, sinh vật tí hon dùng ánh nắng và thải ô-xi → rất lâu sau mới có nhiều tế bào, con vật có vỏ và mắt, tóm: sự sống bắt đầu tí hon rồi to dần.
> Số năm (K16): chỉ "ba tỉ rưỡi năm" ở đoạn hai, kèm mốc "trước mọi con vật và cái cây"; đoạn ba, bốn, năm không số (đã bỏ "hàng trăm triệu năm", "hàng tỉ năm"). Hai đoạn liền không cùng có số lớn.
> Dừng lại nghĩ sau đoạn hai: tế bào tí hon không để lại xương, làm sao biết chúng từng sống; đoạn ba trả lời. Không đổi chữ, không đổi ba hình.
> Từ in đậm: single-celled (đoạn hai), stromatolites (đoạn ba), many-celled (đoạn năm). Không in đậm `bacteria`, `cell`, `oxygen`, `fossil`, `sponge`. Đã bỏ `ancient` khỏi chữ bé đọc.
> Đã bỏ khỏi chữ đoạn: "Nobody knows exactly how life began" (đoạn hai không còn chỗ; đoạn hai chỉ nói "sống từ ít nhất ba tỉ rưỡi năm trước", không nói sự sống bắt đầu thế nào, nên không khẳng định nguồn gốc), "living stromatolites in warm bays" (đã có ở thẻ thưởng), "built up over hundreds of millions of years".
> Hình: bốn hình giấy cắt (biển xưa chưa có sự sống, sinh vật đơn bào phóng to, sinh vật làm ô-xi trong nước nông, biển xưa có bọt biển và con vật có vỏ) và một ảnh thật (đá xtrô-ma-tô-lít sống ở vịnh nông).

### read
id: 99efd1a7-89cc-4873-89f0-631e99393bd1
type: read_passage
version: 1
stop.after: 2
stop.question.en: Tiny cells leave no bones. How could scientists know they lived?
stop.question.vi: Tế bào tí hon không để lại xương. Làm sao các nhà khoa học biết chúng từng sống?

#### paragraph read_p1
text.en: After the oceans formed, Earth was still a strange place. On land there was only bare rock and sand. There was no grass, no trees and no animals. The air had almost no oxygen. Was anything alive in the sea?
text.vi: Sau khi có đại dương, Trái Đất vẫn là một nơi rất lạ. Trên cạn chỉ có đá trơ trụi và cát. Không có cỏ, không có cây, không có con vật nào. Không khí gần như không có ô-xi. Vậy trong biển đã có gì sống chưa?
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 3:2: bờ biển xưa trơ trụi, đá sẫm và núi lửa xa, bầu trời màu cam nâu nhạt, mặt biển xanh xám phẳng; không cây, không con vật, không người. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): bare ancient shore orange sky no life illustration
image.alt.en: A bare rocky shore under an orange sky
image.alt.vi: Bờ biển đá trơ trụi dưới bầu trời cam
> Bốn mươi từ; câu dài nhất mười từ. Câu một nhắc bài 1 (K1); câu cuối là câu hỏi dẫn (K5). K15: ba câu sự kiện (đất trơ trụi, chưa có cây và con vật, không khí gần như không ô-xi), hai câu đỡ (nhắc bài 1, câu hỏi). Không số, không in đậm. Đã bỏ "Yet in the sea, something new was about to begin" (ẩn dụ).
> dựa trên: q1 (đáp án sai nói cạn, không khí, rừng), q3, w1 (ôn bài 1); hình ảnh đoạn một vẫn là bờ biển trơ trụi.
> [CẦN KIỂM] Không khí sớm của Trái Đất gần như không có ô-xi tự do (chủ yếu ni-tơ, khí các-bô-níc, hơi nước); bầu trời có thể có màu cam hơi đục do khí mê-tan (một giả thuyết), hình chỉ tô cam nhạt. Nguồn (chưa mở): NASA Astrobiology, "The Great Oxygenation Event"; Encyclopaedia Britannica, "Atmosphere: Evolution". Nếu người duyệt thấy trời cam là chưa chắc thì designer tô trời xám nhạt.

#### paragraph read_p2
text.en: Pond water holds living things too tiny to see. The first living things were like that: each was one cell. We call this **single-celled**. They lived at least three and a half billion years ago. That is long before any animal or tree.
text.vi: Nước ao có những sinh vật tí hon, nhỏ tới mức không nhìn thấy. Những sinh vật đầu tiên cũng như vậy: mỗi con chỉ là một tế bào. Ta gọi đó là đơn bào. Chúng sống từ ít nhất ba tỉ rưỡi năm trước. Khi đó chưa có con vật hay cái cây nào.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 3:2, nền nước xanh lam nhạt như nhìn qua kính phóng to: nhiều sinh vật tí hon hình tròn và hình que, màu xanh lục nhạt và vàng nhạt, trôi rời nhau; vài hạt cát làm mốc cỡ. Không mũi tên, không chữ, không thước đo. Từ khoá tìm ảnh (EN): single cells round rod shapes water magnified illustration
image.alt.en: Tiny round and rod-shaped life in shallow water
image.alt.vi: Sinh vật tí hon hình tròn và hình que trong nước nông
> Bốn mươi ba từ (9 · 11 · 4 · 11 · 8); câu dài nhất mười một từ. `**single-celled**` trùng đúng `term.en` (key `single_celled`), đứng sau hai câu tả (K3). K15: ba câu sự kiện (sinh vật đầu tiên mỗi con một tế bào, sống ít nhất ba tỉ rưỡi năm trước, trước mọi con vật), hai câu đỡ (nước ao, câu gọi tên). Câu đầu ghép ý một. Đã bỏ "like bacteria today" (nhường chỗ cho nước ao), "Nobody knows exactly how life began", "Scientists are still searching for clues" (đoạn quá 245 ký tự nếu giữ).
> [CẦN KIỂM] So sánh mới: giọt nước ao đầy sinh vật tí hon không nhìn thấy, giống sự sống đầu tiên (đúng ở điểm "nhỏ, mỗi con một tế bào"; sinh vật ở nước ao ngày nay còn nhiều loại phức tạp hơn). Mốc "trước mọi con vật và cái cây": cây gỗ đầu tiên khoảng ba trăm tám mươi triệu năm trước, động vật khoảng sáu trăm triệu năm trước, đều sau sự sống đầu tiên hơn hai tỉ năm.
> dựa trên: q6, q5 (hình ẩn), w2 (hình ẩn), Chơi `arrange_cells`, từ `single-celled`.
> [CẦN KIỂM] Bằng chứng sự sống chắc chắn sớm nhất là đá xtrô-ma-tô-lít khoảng ba phẩy năm tỉ năm (Pilbara, Tây Úc); có công bố sớm hơn (ba phẩy bảy tỉ năm, Greenland) còn tranh luận. Nơi sự sống bắt đầu (miệng phun thuỷ nhiệt dưới đáy biển, hay vũng nước nông) chưa ai biết chắc. Nguồn (chưa mở): NASA Astrobiology, "Earliest evidence of life"; Natural History Museum (London), "Oldest fossils". Chữ cho trẻ "ít nhất ba tỉ rưỡi năm" và "chưa ai biết chắc".

#### think read_think_rocks
label.en: Rocks they built, layer by layer
label.vi: Khối đá chúng xây từng lớp
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung tròn, nền nước nông xanh: một gò đá tròn cắt ngang thấy nhiều lớp mỏng xếp chồng như vỏ hành. Ba lựa chọn cùng khung tròn, cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): layered rock mound cut open illustration
image.alt.en: A rock mound cut open, showing thin layers
image.alt.vi: Một gò đá cắt ngang, thấy nhiều lớp mỏng

#### think read_think_bones
label.en: Tiny bones in the sand
label.vi: Xương tí hon trong cát
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung: vài mẩu xương trắng tí hon nằm rải trên cát vàng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): tiny white bones on sand illustration
image.alt.en: Tiny white bones lying on sand
image.alt.vi: Những mẩu xương trắng tí hon trên cát

#### think read_think_tracks
label.en: Their footprints in the mud
label.vi: Dấu chân chúng trên bùn
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung: một hàng dấu chân nhỏ in trên bùn nâu. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): small footprints in brown mud illustration
image.alt.en: A line of small footprints in mud
image.alt.vi: Một hàng dấu chân nhỏ trên bùn
> Câu hỏi mười một từ (hai câu, năm và sáu); lựa chọn dài nhất sáu từ. Hai lựa chọn "xương", "dấu chân" là cách bé biết từ Discoverer *Khủng long* bài 3; đoạn ba cho thấy sinh vật đơn bào để lại bằng chứng khác.

#### paragraph read_p3
text.en: A stack of pancakes grows one layer at a time. Some tiny sea life built rock mounds the same way. Sticky mats trapped sand, layer after layer. We call these mounds **stromatolites**. Old ones in rocks are clues that life was there.
text.vi: Chồng bánh rán cao lên từng lớp. Một số sinh vật tí hon trong biển cũng xây gò đá theo cách ấy. Thảm dính giữ cát lại, hết lớp này đến lớp khác. Ta gọi những gò này là đá xtrô-ma-tô-lít. Gò cổ trong đá là manh mối cho thấy có sự sống.
image.brief: [ảnh] Đá xtrô-ma-tô-lít sống: nhiều gò đá tròn sẫm màu nhô lên khỏi mặt nước nông trong veo ở một vịnh ấm, chụp lúc nước ròng (Commons CC0, CC BY, **không** CC BY-SA). Không người, không lối đi gỗ, không biển chữ. Từ khoá tìm ảnh (EN): living stromatolites shallow bay
image.alt.en: Dark rounded rock mounds in clear shallow water
image.alt.vi: Những gò đá tròn sẫm trong làn nước nông trong veo
> Bốn mươi lăm từ (10 · 10 · 10 · 5 · 10); câu dài nhất mười từ. `**stromatolites**` nhận đuôi -s, đứng sau câu tả gò đá (K3). K15: ba câu sự kiện (sinh vật tí hon xây gò, thảm giữ cát, gò cổ là manh mối), hai câu đỡ (chồng bánh rán, câu gọi tên). Không số. Câu cuối trả lời câu Dừng lại nghĩ sau đoạn hai ("làm sao biết chúng từng sống"). Đã bỏ "shallow, sunny water" (đoạn dưới 245 ký tự; hình đoạn ba vẫn là gò đá trong nước nông) và "living stromatolites… warm bays" (đã có ở thẻ thưởng).
> [CẦN KIỂM] So sánh mới: chồng bánh rán lớn lên từng lớp giống gò đá lớn lên từng lớp (đúng ở điểm "từng lớp một chồng lên"; gò đá do sinh vật sống tạo, bánh do người làm; câu sau nói "the same way" chỉ về cách lớn lên từng lớp).
> Vòng 3 (S1): câu ba "Sticky mats trapped sand, layer after layer." (bỏ "and new mats grew on top"; K15 tester: bốn sự kiện → ba: tiny life built mounds, mats trapped sand, old ones are clues). EN khoảng 227 ký tự, VI khoảng 235.
> dựa trên: q1 (hình ẩn), q2, q5, thẻ Chơi `arrange_mounds`, từ `stromatolite`.
> [CẦN KIỂM] Xtrô-ma-tô-lít do thảm vi sinh vật (phần lớn là vi khuẩn lam) giữ cát và chất khoáng, mọc lớp này chồng lớp kia; còn sống ở vịnh Shark Bay (Tây Úc), Exuma (Bahamas) và vài nơi khác. Nguồn (chưa mở): Western Australian Museum, "Stromatolites of Shark Bay"; UNESCO World Heritage, "Shark Bay, Western Australia". Thuật ngữ VI "đá xtrô-ma-tô-lít" (viết phiên âm để giọng đọc VI đọc đúng) chờ người chuyên môn chốt.

#### paragraph read_p4
text.en: Plants use sunlight and fill the air with oxygen. Tiny sea life did the same, long before any tree grew. For ages, they gave out oxygen, and it slowly built up. Then animals could breathe it.
text.vi: Cây xanh dùng ánh nắng và làm đầy không khí bằng ô-xi. Sinh vật tí hon trong biển cũng làm vậy, từ rất lâu trước khi có cây. Suốt rất lâu, chúng thải ra ô-xi, và ô-xi dần tích lại. Rồi con vật mới thở được.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 3:2: mặt cắt vùng nước nông có nắng chiếu xiên xuống, dưới đáy là những thảm xanh lục mỏng (sinh vật tí hon), từ thảm nổi lên những bọt khí nhỏ tròn tới mặt nước; trên mặt nước là bầu trời. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): green mats in sunny shallow water bubbles rising illustration
image.alt.en: Green mats in sunny water, with bubbles rising
image.alt.vi: Thảm xanh dưới nước có nắng, bọt khí nổi lên
> Ba mươi lăm từ (7 · 7 · 9 · 7 · 5); câu dài nhất chín từ. `oxygen` là từ core Discoverer: không in đậm. Câu đầu (cây dùng nắng, thải ô-xi) là cảnh quen, ghép ý hai (chung use, sunlight, oxygen). K15: ba câu sự kiện (sinh vật tí hon cũng làm vậy, thải ô-xi suốt rất lâu, ô-xi đầy không khí, con vật mới thở được: gộp "thải suốt rất lâu" và "đầy không khí" thành một chuỗi), câu đỡ: câu cây xanh. Không số (đã bỏ "hundreds of millions of years"). Đã bỏ "Like plants today, they made food from sunlight" (thành câu đầu, bỏ "làm thức ăn": giữ một ý).
> Vòng 3 (S1): câu hai "Tiny sea life did the same, long before any tree grew." (mười một từ; thứ tự: sinh vật tí hon trước, cây sau, để q4 hỏi "ô-xi đầu tiên"); câu ba gộp "gave out" và "built up": "For ages, they gave out oxygen, and it slowly built up." (mười một từ). K15: ba câu sự kiện (tiny life did the same long before trees; gave out, built up; animals could breathe it), một câu đỡ (cây xanh). EN khoảng 189 ký tự, VI khoảng 206. Câu đầu giữ (ghép ý hai).
> [CẦN KIỂM] Cây gỗ đầu tiên khoảng ba trăm tám mươi triệu năm trước, sinh vật quang hợp tí hon thải ô-xi sớm hơn rất nhiều (xem dòng trên): "long before any tree grew" đúng.
> dựa trên: q3, q4 (hint, explanation), w2 không, Chơi không.
> [CẦN KIỂM] Vi khuẩn lam quang hợp và thải ô-xi; ô-xi tích trong khí quyển rõ rệt từ khoảng hai phẩy bốn tỉ năm trước (Sự kiện Ô-xi hoá Lớn), sau hàng trăm triệu năm bị đá và biển hấp thụ trước. Nguồn (chưa mở): NASA Astrobiology, "The Great Oxygenation Event"; Encyclopaedia Britannica, "Great Oxidation Event". Ticket SK-107 (pm 05/12) chốt không nhắc "vi khuẩn lam" ở *Đa dạng sự sống*; bài này cũng không gọi tên, nói "tiny sea life".

#### paragraph read_p5
text.en: For a very long time, life stayed tiny. Then life with many cells appeared, like sea sponges. We call it **many-celled**. Later, animals with shells and eyes swam the seas. So life began tiny, then grew bigger and more varied.
text.vi: Rất lâu, sự sống vẫn tí hon. Rồi xuất hiện sự sống có nhiều tế bào, như bọt biển. Ta gọi đó là đa bào. Về sau, những con vật có vỏ và có mắt bơi khắp biển. Vậy sự sống bắt đầu tí hon, rồi to dần và đa dạng dần.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 3:2, đáy biển xưa xanh lam: bên trái vài bọt biển hình ống mềm màu cam nhạt, bên phải vài con vật nhỏ có vỏ chia đốt và đôi mắt bò trên cát, một con vật có vỏ khác đang bơi. Không cá, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): ancient seafloor sponges shelled animals illustration
image.alt.en: An old seafloor with sponges and shelled animals
image.alt.vi: Đáy biển xưa có bọt biển và con vật có vỏ
> Bốn mươi từ (8 · 9 · 4 · 9 · 10); câu dài nhất mười từ. `**many-celled**` trùng đúng `term.en` (key `many_celled`), đứng sau câu tả "life with many cells" (K3). Đoạn cuối trả lời câu hỏi trục: câu cuối "life began tiny, then grew bigger and more varied" (K5). K15: ba câu sự kiện (rất lâu vẫn tí hon, nhiều tế bào, con vật có vỏ và mắt), hai câu đỡ (câu gọi tên, câu tóm). Không số. Con vật có vỏ chia đốt là bọ ba thuỳ, nhưng tên `trilobite` để bài 3, đoạn này không gọi tên. Đã bỏ `ancient`, "left many fossils", "soft", "hàng tỉ năm".
> dựa trên: q4 (đáp án sai bọt biển, con vật có vỏ), q5 (shells, sponges), Chơi `arrange_sponges`, `arrange_shelled`, từ `many-celled`.
> [CẦN KIỂM] Gần ba tỉ năm chỉ có sinh vật đơn bào; sinh vật nhiều tế bào lớn xuất hiện khoảng sáu trăm triệu năm trước, bọt biển thuộc nhóm động vật sớm nhất; khoảng năm trăm bốn mươi triệu năm trước (bùng nổ kỷ Cambri) có nhiều con vật có vỏ cứng, có mắt. Nguồn (chưa mở): Smithsonian National Museum of Natural History, "Burgess Shale"; Encyclopaedia Britannica, "Cambrian explosion".

### new_words
id: 21d814cf-7350-4fdd-8296-e35abde62c0d
type: word_list
version: 2
title.en: New words
title.vi: Từ vựng
term_keys: single_celled, stromatolite, many_celled, cell

## Chơi

> Trục `arrange_board` / `axis` (khớp `thinking_tool: timeline`): "sớm hơn → muộn hơn", ý chính ba (sự sống thay đổi qua thời gian dài). Năm ô, ô một đặt sẵn (biển chưa có sự sống), bé đặt bốn thẻ: sinh vật đơn bào → gò đá nhiều lớp → bọt biển → con vật có vỏ. Chế độ `check_all`. Bậc 1: `axis` có ô mốc, không số đo, không mốc năm.
> Năm thẻ giấy cắt style E cùng nền nước biển xanh, crop vuông một trên một (cảnh xưa không chụp được; một bảng một kiểu hình). Không nền (`axis` không có `background_image`).
> Nhãn thẻ dài nhất: EN "Shelled animals" mười lăm ký tự, từ dài nhất "Layered", "animals", "Shelled" bảy ký tự; VI "Sinh vật đơn bào" mười sáu ký tự (giới hạn tạm EN mười tám, VI mười bảy, từ EN mười). Thẻ gò đá gọi "Layered mounds" để tránh từ "Stromatolites" mười ba ký tự.
> Khác Chơi bài 1 (`row`). Quiz bài này không có `order_sequence`.

### arrange
id: 1a8cc477-d285-4b91-ad48-df2e2780932b
type: arrange_board
version: 1
layout: axis
prompt.en: When did each kind of life appear? Put them on the line.
prompt.vi: Mỗi kiểu sự sống xuất hiện khi nào? Em xếp chúng lên trục.
fixed: arrange_s1
axis.low.en: Earlier
axis.low.vi: Sớm hơn
axis.high.en: Later
axis.high.vi: Muộn hơn
messages.start.en: The empty ocean is set. Which life came first?
messages.start.vi: Biển còn trống đã đặt sẵn. Sự sống nào có trước?
messages.done.en: Yes! Life stayed tiny for ages, then grew bigger.
messages.done.vi: Đúng rồi! Sự sống tí hon rất lâu, rồi mới to dần lên.

#### slot arrange_s1
answer: arrange_empty

#### slot arrange_s2
answer: arrange_cells

#### slot arrange_s3
answer: arrange_mounds

#### slot arrange_s4
answer: arrange_sponges

#### slot arrange_s5
answer: arrange_shelled

#### card arrange_empty
label.en: Empty ocean
label.vi: Biển còn trống
image.brief: [hình vẽ] Giấy cắt style E (SK-108), vuông 1:1, nền nước biển xanh lam: một khoảng nước trống có vài lớp sóng nhạt, đáy cát trơn, không sinh vật nào. Năm thẻ cùng nền nước, cùng tông. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): empty sea water sandy bottom illustration
image.alt.en: Clear sea water over a bare, sandy bottom
image.alt.vi: Nước biển trong trên đáy cát trống trơn

#### card arrange_cells
label.en: Single cells
label.vi: Sinh vật đơn bào
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: vài sinh vật tí hon hình tròn và hình que phóng to trôi trong nước, cùng màu với `read_p2`. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): tiny round rod cells floating illustration
image.alt.en: A few tiny round and rod shapes floating
image.alt.vi: Vài sinh vật tí hon hình tròn, hình que trôi
feedback.en: Each of these is just one cell. Could any life be simpler?
feedback.vi: Mỗi sinh vật này chỉ là một tế bào. Có sự sống nào đơn giản hơn không?

#### card arrange_mounds
label.en: Layered mounds
label.vi: Gò đá nhiều lớp
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền nước nông có nắng: hai gò đá tròn thấp trên đáy, phủ thảm xanh lục mỏng, mặt cắt một gò thấy các lớp. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): layered rock mounds green mats shallow water illustration
image.alt.en: Low rock mounds covered in green mats
image.alt.vi: Gò đá thấp phủ thảm xanh
feedback.en: Single-celled life built these mounds. Did they come before or after it?
feedback.vi: Sinh vật đơn bào đã xây những gò này. Gò có trước hay sau sinh vật ấy?

#### card arrange_sponges
label.en: Sea sponges
label.vi: Bọt biển
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: ba bọt biển hình ống mềm màu cam nhạt mọc trên đáy cát. Không con vật khác, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): soft tube sponges seafloor illustration
image.alt.en: Soft orange tube sponges on the seabed
image.alt.vi: Bọt biển hình ống mềm màu cam dưới đáy
feedback.en: A sponge has many cells, but no shell and no eyes.
feedback.vi: Bọt biển có nhiều tế bào, nhưng không có vỏ, không có mắt.

#### card arrange_shelled
label.en: Shelled animals
label.vi: Con vật có vỏ
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: hai con vật nhỏ có vỏ cứng chia đốt và đôi mắt bò trên cát (cùng dáng với `read_p5`). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): small shelled segmented sea animals with eyes illustration
image.alt.en: Two small shelled animals with eyes on sand
image.alt.vi: Hai con vật nhỏ có vỏ và mắt trên cát
feedback.en: Hard shells and eyes are complex body parts. Early or late?
feedback.vi: Vỏ cứng và mắt là những bộ phận phức tạp. Có sớm hay muộn?
> `feedback` hỏi về chính thẻ, không nói ô số mấy; EN dài nhất bảy mươi ba ký tự (`arrange_mounds`), VI dài nhất bảy mươi hai ký tự (`arrange_mounds`). `prompt` mười một từ (hai câu), `start` chín từ, `done` chín từ (bốn mươi chín ký tự).
> [CẦN KIỂM] Thứ tự: sinh vật đơn bào (từ ít nhất ba phẩy năm tỉ năm) → xtrô-ma-tô-lít (sớm nhất khoảng ba phẩy năm tỉ năm, rất phổ biến khoảng hai tới một tỉ năm trước) → bọt biển (khoảng sáu trăm triệu năm) → con vật có vỏ, có mắt (khoảng năm trăm bốn mươi triệu năm). Thẻ đơn bào và thẻ gò đá gần nhau về thời gian: bé xếp theo ý "gò do sinh vật đơn bào xây nên", đúng với đoạn ba. Nguồn như đoạn hai, ba, năm.

## Quiz

> Hình tư duy: timeline (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `single_choice` bốn lựa chọn (q1, q5), `fill_blank_bank` (q2, câu Từ mới), `true_false` (q3; q6 lời Na), `multi_choice` (q4, **một** đáp án đúng). Một câu misconception: q6 `first_life_animals`.
> Dãy format sc, fbb, tf, mc, sc, tf (`_topic.md`); khác bài 1 (tf, sc, fbb, mc, sc, tf).
> Kiểu hình mỗi câu (kể cả hình câu hỏi bị ẩn): w1 giấy cắt; w2 giấy cắt; q1 ảnh; q2 giấy cắt; q3 giấy cắt; q4 giấy cắt; q5 giấy cắt; q6 ảnh.

### q1
id: 15f751aa-976f-4555-8497-81b99a296efc
format: single_choice
version: 1
dok: 1
prompt.en: Where did the first living things on Earth live?
prompt.vi: Những sinh vật đầu tiên trên Trái Đất sống ở đâu?
image.brief: Dùng lại hình `read_p3`.
image.alt.en: Dark rounded rock mounds in clear shallow water
image.alt.vi: Những gò đá tròn sẫm trong làn nước nông trong veo
hint.en: Remember what the land and the air were like.
hint.vi: Em nhớ lại đất liền và không khí khi đó như thế nào.
explanation_correct.en: Yes. The land was bare and the air had almost no oxygen. Life began in the sea.
explanation_correct.vi: Đúng rồi. Đất liền trơ trụi và không khí gần như không có ô-xi. Sự sống bắt đầu trong biển.
explanation_wrong.en: The answer is the sea. The land was bare, but tiny sea life built rock mounds.
explanation_wrong.vi: Đáp án là biển. Đất liền trơ trụi, nhưng sinh vật tí hon trong biển đã xây gò đá.
> dựa trên đoạn 1 (đất trơ trụi, chưa có cây, không khí gần như không ô-xi) và đoạn 2 (nước ao). SK-151: đổi hint, `explanation_correct`, và phản hồi ba lựa chọn sai cho khớp chữ đoạn một; lựa chọn, hình giữ; `version` giữ. DOK 1: nhớ lại. Bốn lựa chọn ảnh chụp màu ngoài trời, nhìn rộng, không người. Hình câu hỏi là ảnh đoạn ba; app ẩn; `alt` nói "water" nhưng không nói "sea" (chấp nhận được ở câu DOK 1; ảnh bị ẩn).

#### option q1_sea
correct: true
label.en: In the sea
label.vi: Trong biển
image.brief: [ảnh] Mặt biển xanh gợn sóng nhỏ phủ kín khung, không thấy chân trời (Commons CC0, CC BY, hoặc NOAA phạm vi công cộng); cắt 4:5. Ảnh có chân trời đủ lớn để cắt 4:5 đều có thuyền, người hoặc quá nhỏ (designer 1, 05/12). Không người, không thuyền, không chữ. Từ khoá tìm ảnh (EN): blue sea surface ripples
image.alt.en: Blue sea water with small ripples
image.alt.vi: Mặt biển xanh gợn sóng nhỏ

#### option q1_forest
correct: false
feedback.en: A forest needs trees, and there were no trees yet.
feedback.vi: Rừng cần có cây, mà khi đó chưa có cây nào.
label.en: In a forest
label.vi: Trong rừng
image.brief: [ảnh] Một khu rừng xanh rậm nhìn từ trong lối mòn, nắng xuyên tán lá (Commons CC0, CC BY, hoặc USDA Forest Service phạm vi công cộng). Không người, không biển chữ. Từ khoá tìm ảnh (EN): green forest sunlight trees
image.alt.en: A green forest with sunlight between the trees
image.alt.vi: Khu rừng xanh có nắng xuyên qua tán cây
> [CẦN KIỂM] Cây gỗ đầu tiên khoảng ba trăm tám mươi triệu năm trước (chữ cho trẻ chỉ nói "chưa có cây"). Nguồn (chưa mở): Natural History Museum (London), "The first forests".

#### option q1_desert
correct: false
feedback.en: On land there was only bare rock and sand.
feedback.vi: Trên cạn khi đó chỉ có đá trơ trụi và cát.
label.en: In a desert
label.vi: Trong sa mạc
image.brief: [ảnh] Những đồi cát vàng gợn sóng dưới trời xanh (Commons CC0, CC BY, hoặc NPS phạm vi công cộng). Không người, không xe, không dấu chân lớn, không chữ. Từ khoá tìm ảnh (EN): sand dunes desert blue sky
image.alt.en: Golden sand dunes under a blue sky
image.alt.vi: Đồi cát vàng dưới trời xanh

#### option q1_mountain
correct: false
feedback.en: Bare rock on land had no grass, no trees and no animals.
feedback.vi: Đá trơ trụi trên cạn không có cỏ, không có cây, không có con vật.
label.en: On a mountain top
label.vi: Trên đỉnh núi
image.brief: [ảnh] Một đỉnh núi đá trơ trụi không có cây, trời xanh (Commons CC0, CC BY, hoặc NPS phạm vi công cộng). Không người, không cột mốc, không chữ. Từ khoá tìm ảnh (EN): bare rocky mountain peak
image.alt.en: A bare, rocky mountain top
image.alt.vi: Một đỉnh núi đá trơ trụi
> [CẦN KIỂM] Đất liền sớm không có tầng ô-dôn che tia cực tím; sự sống đầu tiên trong nước được che chắn hơn. Nguồn (chưa mở): NASA Astrobiology, "Life on early Earth". Phản hồi chỉ nói "khô, không chỗ tránh nắng" cho dễ hiểu.

### q2
id: da966b6e-6654-439d-83bd-04119c6da9bb
format: fill_blank_bank
version: 2
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Green mats in sunny water, with bubbles rising
image.alt.vi: Thảm xanh dưới nước có nắng, bọt khí nổi lên
sentence.en: Tiny sea life trapped sand, layer by layer. It built rock mounds called {1}.
sentence.vi: Sinh vật tí hon trong biển giữ cát lại, từng lớp một. Chúng xây nên những gò đá gọi là {1}.
answers: q2_stromatolites
hint.en: Think of the stack of pancakes, one layer at a time.
hint.vi: Em nghĩ tới chồng bánh rán cao lên từng lớp một.
explanation_correct.en: Yes. Mats trapped sand, layer by layer, and the mounds are called stromatolites.
explanation_correct.vi: Đúng rồi. Thảm giữ cát lại từng lớp một, và các gò ấy gọi là đá xtrô-ma-tô-lít.
explanation_wrong.en: The word is stromatolites. They are rock mounds built by tiny life.
explanation_wrong.vi: Từ cần điền là đá xtrô-ma-tô-lít. Đó là gò đá do sinh vật tí hon xây nên.
> dựa trên đoạn 3 (câu "built rock mounds", "mats trapped sand", "We call these mounds stromatolites"); lựa chọn sai là từ có trong đoạn: `mats` (đoạn ba), `cells` (đoạn hai), `sponges` (đoạn năm). SK-151: thay ba lựa chọn sai `volcanoes`, `crystals`, `icebergs` (không có trong đoạn) bằng `mats`, `cells`, `sponges`; bỏ `hint` nhắc "bays" (đoạn không còn nói); `version` 1 → 2; ba hình mới (xem Ghi chú cho hoạ sĩ). Câu Từ mới (SK-047), DOK 2: dùng từ core `stromatolite` (số nhiều) cho một cách tả mới (giữ cát, gò đá). Câu không chứa gốc từ. Bốn thẻ danh từ số nhiều, giấy cắt khung thẻ từ vuông 1:1. Hình câu hỏi là hình đoạn bốn (giấy cắt); app ẩn.

#### bank q2_stromatolites
label.en: stromatolites
label.vi: đá xtrô-ma-tô-lít
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung vuông 1:1, nền nước nông xanh: hai gò đá tròn sẫm nhô lên mặt nước, gò gần cắt ngang thấy nhiều lớp mỏng. Bốn thẻ cùng nền xanh nhạt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): layered rock mounds shallow water illustration
image.alt.en: Layered rock mounds rising from shallow water
image.alt.vi: Gò đá nhiều lớp nhô lên khỏi nước nông

#### bank q2_mats
label.en: mats
label.vi: thảm
feedback.en: A mat is the sticky layer. The rock mound is what it built up.
feedback.vi: Thảm là lớp dính. Gò đá là thứ mà các lớp thảm tạo nên.
image.brief: [hình vẽ, MỚI SK-151] Giấy cắt style E, khung vuông 1:1, cùng nền nước nông xanh: một thảm xanh lục mỏng trải trên đáy cát, vài hạt cát dính trên mặt; không gò đá. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): thin green mat on sandy seabed illustration
image.alt.en: A thin green mat on a sandy seabed
image.alt.vi: Một thảm xanh mỏng trên đáy cát

#### bank q2_cells
label.en: cells
label.vi: tế bào
feedback.en: A cell is one tiny living unit, not a rock mound.
feedback.vi: Tế bào là một đơn vị sống tí hon, không phải gò đá.
image.brief: [hình vẽ, MỚI SK-151] Giấy cắt style E, khung vuông 1:1, cùng nền: vài sinh vật tí hon hình tròn và hình que trôi riêng rẽ; khác hình thẻ Chơi `arrange_cells` (bố cục, số lượng khác) và `read_p2`. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): few tiny round cells floating illustration
image.alt.en: A few tiny round cells floating in water
image.alt.vi: Vài tế bào tí hon hình tròn trôi trong nước

#### bank q2_sponges
label.en: sponges
label.vi: bọt biển
feedback.en: Sponges came much later than the first tiny life.
feedback.vi: Bọt biển xuất hiện sau sinh vật tí hon đầu tiên rất lâu.
image.brief: [hình vẽ, MỚI SK-151] Giấy cắt style E, khung vuông 1:1, cùng nền: hai bọt biển hình ống mềm màu cam nhạt mọc trên đáy; khác `arrange_sponges`, `q4_sponge` (số lượng, góc). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): two soft orange tube sponges card illustration
image.alt.en: Two soft orange tube sponges
image.alt.vi: Hai bọt biển hình ống mềm màu cam
> Ba hình `q2_mats`, `q2_cells`, `q2_sponges` thay `q2_volcanoes`, `q2_crystals`, `q2_icebergs` (designer gỡ hình cũ nếu không nơi khác dùng).

### q3
id: 18fe0a9b-8f21-4f2e-b64c-9375a3680ecf
format: true_false
version: 1
dok: 2
prompt.en: Early Earth's air already had plenty of oxygen before life began.
prompt.vi: Không khí của Trái Đất thuở đầu đã có nhiều ô-xi trước khi có sự sống.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A bare rocky shore under an orange sky
image.alt.vi: Bờ biển đá trơ trụi dưới bầu trời cam
answer: false
hint.en: Think about which living things give out oxygen, and when they appeared.
hint.vi: Em nghĩ xem sinh vật nào thải ra ô-xi, và chúng xuất hiện khi nào.
explanation_correct.en: Early air had almost no oxygen. Tiny sea life made it slowly, using sunlight.
explanation_correct.vi: Không khí thuở đầu gần như không có ô-xi. Sinh vật tí hon trong biển dần làm ra ô-xi, nhờ ánh nắng.
explanation_wrong.en: It is false. Oxygen built up only after tiny sea life started making it.
explanation_wrong.vi: Câu này sai. Ô-xi chỉ tích lại sau khi sinh vật tí hon trong biển bắt đầu làm ra nó.
feedback_true.en: Oxygen in the air is given out by living things. Were there any yet?
feedback_true.vi: Ô-xi trong không khí do sinh vật thải ra. Khi đó đã có sinh vật chưa?
> dựa trên đoạn 1 ("The air had almost no oxygen") và đoạn 4 (sinh vật tí hon thải ô-xi, ô-xi đầy không khí). SK-151: chữ giữ, đã khớp đoạn; `version` giữ. DOK 2: áp ý đoạn một, bốn vào một khẳng định mới. Đáp án Sai: `explanation_correct` đứng một mình (thẻ ôn), không mở đầu "Yes". Hình đoạn một (bờ biển trơ trụi) tả lúc được nói tới; không có thứ gì cho thấy ô-xi.

### q4
id: feaa4703-b232-4a1f-985d-89bc9f433c32
format: multi_choice
version: 2
dok: 2
prompt.en: Which of these gave out the first oxygen?
prompt.vi: Những sinh vật nào dưới đây đã thải ra ô-xi đầu tiên?
instruction.en: Pick the right answer or answers.
instruction.vi: Chọn đáp án đúng, có thể hơn một.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: An old seafloor with sponges and shelled animals
image.alt.vi: Đáy biển xưa có bọt biển và con vật có vỏ
hint.en: Think about what lived on Earth before any tree grew.
hint.vi: Em nghĩ xem trước khi có cây, Trái Đất có những gì sống.
explanation_correct.en: Yes. Tiny sea life used sunlight and gave out oxygen, long before trees.
explanation_correct.vi: Đúng rồi. Sinh vật tí hon trong biển dùng ánh nắng và thải ra ô-xi, từ rất lâu trước khi có cây.
explanation_wrong.en: Only one is right: tiny sea life using sunlight. Animals breathe oxygen in.
explanation_wrong.vi: Chỉ một đáp án đúng: sinh vật tí hon trong biển dùng ánh nắng. Con vật hít ô-xi vào.
> dựa trên đoạn 4 (cây xanh dùng nắng và thải ô-xi, sinh vật tí hon làm vậy, con vật thở ô-xi) và đoạn 1, 5 (chưa có cỏ, cây; con vật có vỏ, bọt biển xuất hiện sau). SK-151: thay lựa chọn sai `q4_volcano` (núi lửa không có trong đoạn) bằng `q4_trees` ("Grass and trees": đoạn một nói chưa có cỏ, cây); đổi phản hồi `q4_sponge` (bỏ "filters food", đoạn không nói); `version` 1 → 2; một hình mới. DOK 2: áp ý "dùng nắng thì thải ô-xi, con vật thở ô-xi vào" (đoạn bốn). `multi_choice` **một** đáp án đúng (`_topic.md`); SK-192: `instruction` dùng lời dặn chung "Pick the right answer or answers.". Bốn hình giấy cắt cùng khung dọc 4:5, cùng nền nước biển. Hình câu hỏi là hình đoạn năm; app ẩn.

#### option q4_tiny_life
correct: true
label.en: Tiny sea life using sunlight
label.vi: Sinh vật tí hon dùng ánh nắng
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung dọc 4:5, nền nước nông có nắng chiếu xiên: một thảm xanh lục mỏng trên đáy, vài bọt khí nhỏ nổi lên. Bốn lựa chọn cùng nền nước. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): green mat sunny water bubbles illustration
image.alt.en: A thin green mat in sunny water
image.alt.vi: Một thảm xanh mỏng dưới nước có nắng

#### option q4_trees
correct: false
feedback.en: There was no grass or trees yet.
feedback.vi: Khi đó chưa có cỏ và cây.
label.en: Grass and trees
label.vi: Cỏ và cây
image.brief: [hình vẽ, MỚI SK-151] Giấy cắt style E, khung dọc 4:5, cùng nền nước biển: một cụm cỏ xanh và hai cây lá xanh mọc trên một mỏm đất nhỏ nhô lên khỏi mặt nước. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): grass and trees on small island illustration
image.alt.en: Grass and two trees on a small island
image.alt.vi: Cỏ và hai cây trên một đảo nhỏ

#### option q4_shelled
correct: false
feedback.en: Animals with shells came later. They breathe oxygen in, not out.
feedback.vi: Con vật có vỏ xuất hiện sau. Chúng hít ô-xi vào, không thải ra.
label.en: Animals with shells
label.vi: Con vật có vỏ
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: hai con vật nhỏ có vỏ chia đốt và đôi mắt bò trên đáy cát. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): shelled segmented animals on seabed illustration
image.alt.en: Two shelled animals crawling on the seabed
image.alt.vi: Hai con vật có vỏ bò dưới đáy biển

#### option q4_sponge
correct: false
feedback.en: Sponges came much later than the first tiny life.
feedback.vi: Bọt biển xuất hiện sau sinh vật tí hon đầu tiên rất lâu.
label.en: Sea sponges
label.vi: Bọt biển
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: hai bọt biển hình ống mềm màu cam nhạt trên đáy cát. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): two soft tube sponges seabed illustration
image.alt.en: Two soft orange sponges on the seabed
image.alt.vi: Hai bọt biển mềm màu cam dưới đáy
> `q4_shelled`, `q4_sponge` khác hình thẻ Chơi `arrange_shelled`, `arrange_sponges` (bố cục, số con khác). Chơi không thuộc lượt, nhưng designer vẽ riêng để khỏi trùng `credit`.

### q5
id: 090bdc09-b196-4e5f-9960-db5e2cede149
format: single_choice
version: 2
dok: 3
prompt.en: Scientists find stromatolites in very old rocks. What does this show?
prompt.vi: Các nhà khoa học tìm thấy đá xtrô-ma-tô-lít trong những tảng đá rất cổ. Điều này cho thấy gì?
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Tiny round and rod-shaped life in shallow water
image.alt.vi: Sinh vật tí hon hình tròn và hình que trong nước nông
hint.en: Ask yourself who builds stromatolites, and where they grow.
hint.vi: Em tự hỏi ai xây nên đá xtrô-ma-tô-lít, và chúng mọc ở đâu.
explanation_correct.en: Yes. Stromatolites are built by living things, so tiny life was already there.
explanation_correct.vi: Đúng rồi. Đá xtrô-ma-tô-lít do sinh vật xây nên, nên khi đó đã có sự sống tí hon.
explanation_wrong.en: The answer is that tiny life already lived then. Only living mats build stromatolites.
explanation_wrong.vi: Đáp án là khi đó đã có sự sống tí hon. Chỉ thảm sinh vật sống mới xây được đá xtrô-ma-tô-lít.
> dựa trên đoạn 3 (sinh vật tí hon xây gò, "Old ones in rocks are clues that life was there") và đoạn 5 (bọt biển, con vật có vỏ đến sau). SK-151: bỏ "over three billion years old" khỏi câu hỏi (đoạn ba không có số, K10 và K16), thay lựa chọn sai `q5_volcano` (núi lửa không có trong đoạn) bằng `q5_sponges` (bọt biển xây gò: ý của bài đặt sai chỗ); `version` 1 → 2; một hình mới. DOK 3 "bằng chứng nói lên điều gì": từ một vật tìm thấy suy ra điều chắc chắn, loại kết luận sai thời (con vật có vỏ), sai người xây (bọt biển), trái bằng chứng (không có biển). Câu hỏi hai câu, mười một và bốn từ. Bốn lựa chọn giấy cắt cùng khung dọc 4:5. Hình câu hỏi là hình đoạn hai; app ẩn.

#### option q5_life
correct: true
label.en: Tiny life was already living then
label.vi: Khi đó đã có sự sống tí hon
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung dọc 4:5, nền nước nông xanh: một thảm xanh mỏng phủ trên gò đá thấp, quanh đó vài sinh vật tí hon hình tròn, hình que. Bốn lựa chọn cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): green mat on low rock mound tiny cells illustration
image.alt.en: A green mat on a low rock in water
image.alt.vi: Thảm xanh trên gò đá thấp dưới nước

#### option q5_shells
correct: false
feedback.en: Animals with shells came much later than the first tiny life.
feedback.vi: Con vật có vỏ xuất hiện sau sinh vật tí hon đầu tiên rất lâu.
label.en: Animals with shells lived then
label.vi: Khi đó đã có con vật có vỏ
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: một con vật có vỏ chia đốt bò cạnh gò đá. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): shelled animal beside rock mound illustration
image.alt.en: A shelled animal crawling beside a rock
image.alt.vi: Con vật có vỏ bò cạnh gò đá

#### option q5_sponges
correct: false
feedback.en: Sponges came much later than the first tiny life.
feedback.vi: Bọt biển xuất hiện sau sinh vật tí hon đầu tiên rất lâu.
label.en: Sea sponges built the mounds
label.vi: Bọt biển xây nên các gò đá
image.brief: [hình vẽ, MỚI SK-151] Giấy cắt style E, khung dọc 4:5, cùng nền nước nông xanh: một gò đá thấp, hai bọt biển hình ống màu cam nhạt mọc cạnh gò; khác hình bọt biển của `q4_sponge`, `q2_sponges`. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): sponges beside low rock mound illustration
image.alt.en: Two sponges beside a low rock mound
image.alt.vi: Hai bọt biển cạnh một gò đá thấp

#### option q5_no_sea
correct: false
feedback.en: Tiny sea life built stromatolites, so there must have been a sea.
feedback.vi: Sinh vật tí hon trong biển đã xây đá xtrô-ma-tô-lít, nên khi đó phải có biển rồi.
label.en: Earth had no seas then
label.vi: Khi đó Trái Đất chưa có biển
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung: mặt đất đá khô nứt nẻ, không có nước. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dry cracked rocky ground no water illustration
image.alt.en: Dry, cracked rocky ground with no water
image.alt.vi: Mặt đất đá khô nứt nẻ, không có nước

### q6
id: 361179c5-25d0-4623-aaac-b556fc83e309
format: true_false
version: 1
dok: 3
misconception: first_life_animals
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: The first living things on Earth were small animals, like little fish.
statement.vi: Những sinh vật đầu tiên trên Trái Đất là những con vật nhỏ, như cá con.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Một đàn cá nhỏ bạc bơi gần nhau trong nước biển xanh, chụp dưới nước (NOAA phạm vi công cộng, Commons CC0, CC BY). Không thợ lặn, không người, không chữ. Từ khoá tìm ảnh (EN): school of small silver fish underwater
image.alt.en: A school of small silver fish swimming
image.alt.vi: Một đàn cá nhỏ màu bạc đang bơi
hint.en: Remember the pond water and the first living things.
hint.vi: Em nhớ lại nước ao và những sinh vật đầu tiên.
explanation_correct.en: The first living things were tiny single cells. Animals came much later.
explanation_correct.vi: Những sinh vật đầu tiên là tế bào đơn lẻ tí hon. Con vật xuất hiện sau đó rất lâu.
explanation_wrong.en: It is false. Life began as single cells, far smaller than any animal.
explanation_wrong.vi: Câu này sai. Sự sống bắt đầu từ những tế bào đơn lẻ, nhỏ hơn mọi con vật rất nhiều.
feedback_true.en: Animals with shells and eyes came much later. Was early life like that?
feedback_true.vi: Con vật có vỏ và có mắt xuất hiện sau rất lâu. Sự sống đầu tiên có như vậy không?
> dựa trên đoạn 2 (mỗi con một tế bào, trước mọi con vật) và đoạn 5 (con vật có vỏ, có mắt đến sau). SK-151: đổi hint, giải thích, phản hồi để không dùng "cá" và "hàng tỉ năm" (đoạn không nói); lời Na giữ; `version` giữ (cùng ý, cùng đáp án). DOK 3: bắt lỗi lời Na (ý sai `first_life_animals`). Câu `statement` mười hai từ. `explanation_correct` đứng một mình (thẻ ôn): hai câu bảy và bảy từ. Ảnh đàn cá tả vật được nói tới, không lộ đáp án.
> [CẦN KIỂM] Cá sớm nhất khoảng năm trăm hai mươi triệu năm trước. Nguồn (chưa mở): Natural History Museum (London), "The first fish". `feedback_true` nói "hàng triệu tế bào": cá nhỏ có ít nhất hàng triệu tế bào (đúng ở mức "rất nhiều"), người duyệt xem lại.

## Câu hỏi mở

> Câu "vì sao" (DOK 3), nối ý chính hai (sinh vật tí hon làm ra ô-xi) với ý chính ba (sự sống to dần, đa dạng). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: 5043d941-5bc5-4c4b-8657-efd6aa9cd508
type: open_response
version: 1
dok: 3
prompt.en: Why could animals not live on Earth before tiny sea life made oxygen?
prompt.vi: Vì sao con vật chưa thể sống trên Trái Đất trước khi sinh vật tí hon trong biển làm ra ô-xi?
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 5:2: bên trái vùng nước nông có thảm xanh và bọt khí nổi lên, bên phải đáy biển xưa có bọt biển và con vật có vỏ; hai nửa liền một cảnh, ánh sáng giống nhau. Không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): green mats bubbles and ancient sea animals wide illustration
image.alt.en: Green mats making bubbles beside early sea animals
image.alt.vi: Thảm xanh tạo bọt khí bên những con vật biển xưa
hints.1.en: What do animals need to breathe?
hints.1.vi: Con vật cần gì để thở?
hints.2.en: How much of it was in the early air?
hints.2.vi: Không khí thuở đầu có nhiều thứ ấy không?
sample.en: Animals need oxygen to breathe. Early air had almost none. Tiny sea life made oxygen slowly, for a very long time. Only then could animals live.
sample.vi: Con vật cần ô-xi để thở. Không khí thuở đầu gần như không có ô-xi. Sinh vật tí hon trong biển làm ra ô-xi rất chậm, suốt một thời gian rất dài. Chỉ khi đó con vật mới sống được.
> Câu hỏi mười ba từ; câu mẫu hai mươi lăm từ (giới hạn bốn mươi). Ý chấm ba, năm, bốn từ.

#### point open_breathe
text.en: Animals breathe oxygen
text.vi: Con vật thở bằng ô-xi

#### point open_none
text.en: Early air had almost none
text.vi: Không khí xưa gần như không có

#### point open_slow
text.en: Tiny life made it slowly
text.vi: Sinh vật tí hon làm ra từ từ

## Từ vựng

> SK-151: ba từ core (single-celled, stromatolite, many-celled), cả ba in đậm một lần ở phần Đọc; bỏ `ancient` (tính từ thường, không còn trong chữ đoạn; bài còn ba từ, đúng mức core 3–5; đề xuất → pm: nếu cần đủ bốn từ thì thêm từ thường `mat`, tier extra, ví dụ "A green mat grew on the sand"). `version` của `new_words` 1 → 2. Không lặp từ core đã học (`cell`, `bacteria`, `microorganism`, `oxygen`, `fossil`, `species`).

### single_celled
id: 5d7e963c-8151-4776-a068-c4f05804ef8c
tier: core
term.en: single-celled
term.vi: đơn bào
example.en: Bacteria are single-celled, so each one is just one cell.
example.vi: Vi khuẩn là sinh vật đơn bào, nên mỗi con chỉ là một tế bào.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung thẻ từ 4:3, nền nước xanh nhạt phóng to: một sinh vật tí hon hình que đứng riêng ở giữa, to rõ, thấy viền và vài chấm bên trong. Không mũi tên, không chữ, không thước đo. Từ khoá tìm ảnh (EN): one rod-shaped cell magnified illustration
image.alt.en: One tiny rod-shaped living thing, magnified
image.alt.vi: Một sinh vật tí hon hình que, phóng to
> Hình riêng (không dùng lại `read_p2`, vì `read_p2` đã ba chỗ). Một tế bào đứng riêng cho đúng nghĩa "đơn bào".

### stromatolite
id: 6874a215-e4e3-4388-93f5-c2ceb9212ce1
tier: core
term.en: stromatolite
term.vi: đá xtrô-ma-tô-lít
example.en: A stromatolite grows a new layer on top, little by little.
example.vi: Đá xtrô-ma-tô-lít mọc thêm một lớp mới ở trên, từng chút một.
image.brief: Dùng lại hình `q2_stromatolites`.
image.alt.en: Layered rock mounds rising from shallow water
image.alt.vi: Gò đá nhiều lớp nhô lên khỏi nước nông
> Thẻ từ dùng hình giấy cắt có mặt cắt thấy lớp (dạy rõ ý "từng lớp" hơn ảnh đoạn ba).

### many_celled
id: 704250d3-4b40-49fc-8653-08c0f41d55c9
tier: core
term.en: many-celled
term.vi: đa bào
example.en: A sea sponge is many-celled, so it has lots of cells working together.
example.vi: Bọt biển là sinh vật đa bào, nên nó có rất nhiều tế bào cùng làm việc.
image.brief: [ảnh] Một bọt biển hình ống màu vàng cam mọc trên rạn đá dưới biển (NOAA phạm vi công cộng, Commons CC0, CC BY); khác ảnh bọt biển ở *Đa dạng sự sống* bài 1 `q4_sponge`; khung thẻ từ 4:3. Không thợ lặn, không chữ. Từ khoá tìm ảnh (EN): yellow tube sponge reef underwater
image.alt.en: A yellow tube sponge growing on a reef
image.alt.vi: Bọt biển hình ống màu vàng mọc trên rạn

### cell
id: fd76fb13-76cb-412b-9769-1f4184b9dd7f
tier: extra
term.en: cell
term.vi: tế bào
example.en: A bacterium is one cell, too small to see.
example.vi: Một con vi khuẩn là một tế bào, nhỏ tới mức không nhìn thấy.
image.brief: Dùng lại hình `read_p4` ở bài `da-dang-su-song/vi-sinh-vat`.
image.alt.en: Rod-shaped bacteria with thin tails swimming towards food
image.alt.vi: Vi khuẩn hình que có đuôi mảnh bơi về phía thức ăn
> SK-151 vòng 2 (09/12): khối thứ tư theo yêu cầu schema (cần ít nhất bốn từ). `cell` đã dạy ở Scientist *Đa dạng sự sống* bài 5, không in đậm ở phần Đọc, không tính K14; `same_as` theo designer A (`vocab.cell` đã có trong file chọn ảnh).


## Thưởng

### living_stromatolites
id: 8e0d5ddf-e6a1-4699-aad2-36500d53cb6b
set: earth_history
rarity: rare
name.en: Living stromatolites
name.vi: Đá xtrô-ma-tô-lít sống
tag.en: Rocks that are still growing
tag.vi: Những khối đá vẫn đang lớn
fact.en: They grow very slowly. A mound as tall as a ruler may be a thousand years old.
fact.vi: Chúng lớn rất chậm. Một gò cao bằng cây thước kẻ có thể đã một nghìn năm tuổi.
image.brief: [ảnh] Nhiều gò xtrô-ma-tô-lít sống sần sùi nằm dưới làn nước nông, nhìn gần hơn ảnh đoạn ba (Commons CC0, CC BY, **không** CC BY-SA); khác ảnh đoạn ba; cắt vuông. Ảnh thật là nhiều gò dưới nước nông, không phải một gò lúc nước ròng (designer 1, 05/12). Không người, không lối đi gỗ, không biển chữ. Từ khoá tìm ảnh (EN): stromatolite close up Shark Bay
image.alt.en: Bumpy living stromatolites under shallow water
image.alt.vi: Những gò xtrô-ma-tô-lít sống dưới nước nông
> [CẦN KIỂM] Xtrô-ma-tô-lít ở Shark Bay lớn khoảng ba phần mười mi-li-mét mỗi năm; gò cao khoảng ba mươi xăng-ti-mét có thể khoảng một nghìn năm tuổi. Nguồn (chưa mở): Western Australian Museum, "Stromatolites of Shark Bay"; Parks and Wildlife Service Western Australia, "Hamelin Pool". Thẻ `rare` thứ nhất của chủ đề (B được thêm tối đa một thẻ `rare`). `fact` hai câu, bốn và mười hai từ; không trùng câu năm đoạn ba ("still grow in a few warm bays").

## Ghi chú cho hoạ sĩ

- **Ảnh thật (chín):** `read_p3` bãi xtrô-ma-tô-lít sống; bốn lựa chọn q1 (mặt biển gợn sóng phủ kín khung, rừng, đồi cát, đỉnh núi đá trơ); q6 đàn cá nhỏ dưới nước; từ `many_celled` bọt biển hình ống trên rạn; thẻ thưởng nhiều gò xtrô-ma-tô-lít sống dưới nước nông, nhìn gần. Không người, không thợ lặn, không lối đi gỗ, không biển chữ.
- **Giấy cắt style E (SK-108), ba mươi hai hình mới:** bốn đoạn đọc (`read_p1`, `read_p2`, `read_p4`, `read_p5`); ba `think` (cùng khung tròn); bốn lựa chọn w2; năm thẻ Chơi; bốn thẻ q2; bốn lựa chọn q4; bốn lựa chọn q5; câu hỏi mở 5:2; từ `single_celled` (một tế bào hình que). Không mũi tên, không chữ, không số, không thước đo.
- **Bộ mảnh mới cho kit chủ đề:** `oldShore` (bờ biển xưa trơ trụi), `cellsMag` (sinh vật tí hon hình tròn, hình que phóng to), `matMound(cut)` (gò đá phủ thảm xanh, có hay không mặt cắt lớp), `oxygenMat` (thảm xanh có bọt khí), `oldSeafloor` (bọt biển ống, con vật có vỏ chia đốt có mắt). Con vật có vỏ chia đốt dùng lại ở bài 3 (bọ ba thuỳ): vẽ đúng dáng bọ ba thuỳ (ba thuỳ dọc, đầu hình bán nguyệt, mắt), để bài 3 dùng chung.
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu q3 (hiện) | 2 |
| `read_p2` | đoạn hai, hình câu w2 (ẩn), hình câu q5 (ẩn) | 3 |
| `read_p3` | đoạn ba, hình câu q1 (ẩn), từ `ancient` | 3 |
| `read_p4` | đoạn bốn, hình câu q2 (ẩn) | 2 |
| `read_p5` | đoạn năm, hình câu q4 (ẩn) | 2 |
| `q2_stromatolites` | thẻ q2, từ `stromatolite` | 2 |
| `trai-dat-ra-doi/read_p5` | hình câu w1 (hiện) | 1 trong bài này |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: `trai-dat-ra-doi/read_p5` (w1), bốn lựa chọn w2, bốn lựa chọn q1, bốn thẻ q2, `read_p1` (q3), bốn lựa chọn q4, bốn lựa chọn q5, ảnh đàn cá q6. Không ảnh nào hiện hai lần; không ảnh nào vừa là lựa chọn vừa là thẻ (`q2_crystals` khác `w2_crystals`).
- **Kiểu hình mỗi câu** (kể cả hình câu hỏi ẩn): w1 giấy cắt; w2 giấy cắt (hình câu hỏi `read_p2` giấy cắt); q1 ảnh (hình câu hỏi `read_p3` ảnh); q2 giấy cắt (`read_p4`); q3 giấy cắt; q4 giấy cắt (`read_p5`); q5 giấy cắt (`read_p2`); q6 ảnh.
- **Khó tìm:** xtrô-ma-tô-lít sống không có lối đi gỗ, biển chữ (Hamelin Pool có lối đi gỗ: chọn góc không thấy); bọt biển hình ống không trùng ảnh *Đa dạng sự sống*; đàn cá nhỏ không thợ lặn.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` (w1, ôn `lich-su-trai-dat-va-su-song/trai-dat-ra-doi`, mượn hình `read_p5` của bài đó), `single_choice` (w2, ôn `da-dang-su-song/vi-sinh-vat`, đã có `id`). Đọc: `read_passage` (năm đoạn, `stop.after: 2`, ba `think`, không `fact`, bốn từ in đậm), `word_list` (bốn từ core). Chơi: `arrange_board` `axis` (năm ô, `fixed: arrange_s1`, bốn thẻ bé đặt, hai nhãn đầu trục, không nền). Không thí nghiệm. Quiz: `single_choice` ×2, `fill_blank_bank` (bốn thẻ), `true_false` ×2 (q6 lời Na), `multi_choice` (bốn lựa chọn, **một** đúng). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `living_stromatolites` (`rare`, bộ `earth_history`).
- **Tham chiếu:** `misconception: first_life_animals` (q6) → `_topic.md`. Mượn hình bài 1 `read_p5` (w1). Chạy `ids` sau bài 1.
- **Bold khác dạng từ:** `**single-celled**` (key `single_celled`), `**many-celled**` (key `many_celled`), `**stromatolites**` (đuôi -s). Như `**warm-blooded**` (key `warm_blooded`) ở *Đa dạng sự sống* bài 2.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 37 · 42 · 47 · 45 · 45 = 216; câu Dừng lại nghĩ mười một; câu hỏi mở mười ba; câu mẫu hai mươi lăm; ý dài nhất năm. Câu EN dài nhất mười hai từ. Mục tiêu mười từ. Đoạn ba VI sát mức ký tự (khoảng 260): nhờ máy đếm.
- **Nhãn Chơi (SK-116 tạm):** EN dài nhất mười lăm ("Shelled animals"), VI dài nhất mười sáu ("Sinh vật đơn bào"), từ EN dài nhất bảy. Lời Chơi dài nhất: EN bảy mươi ba ký tự, VI bảy mươi hai ký tự.
- **Giọng đọc:** VI không chữ số; nghe thử "xtrô-ma-tô-lít", "đơn bào", "đa bào", "ô-xi", "ba tỉ rưỡi năm". EN nghe thử "stromatolites", "single-celled", "many-celled".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** single-celled, many-celled, stromatolite, ancient, oxygen, bacteria, sponge, varied, mound, sticky, bay, iceberg.
