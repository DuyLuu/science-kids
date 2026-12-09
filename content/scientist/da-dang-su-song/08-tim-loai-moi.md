---
id: bd5777b4-4546-47f4-9ffb-b09e7b3e2335
topic: da-dang-su-song
slug: tim-loai-moi
order: 8
stage: review
est_minutes: 14
sensitive: false
archived: false
ai_draft: true
thinking_tool: spectrum
---

## Tiêu đề
en: Discovering new species
vi: Tìm ra loài mới
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (bài 8).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-107, ngày 05/12/2026 (người B, soạn bài 5–8). Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can explain how scientists find, check and name a new species.
vi: Em giải thích được các nhà khoa học tìm, kiểm tra và đặt tên một loài mới thế nào.
> **Bài capstone** (`tier: 4`, `capstone: true` ở `_topic.md` Lộ trình): câu hỏi mở trả lời lại Câu hỏi lớn "How do scientists sort millions of different living things?". Nối **hai mạch** (R4 SK-081): mạch **động vật** (có xương sống bài 2, không xương sống bài 3) và mạch **thực vật, nấm, vi sinh vật** (bài 1 giới, bài 4, 5, 6), cùng cách suy luận của bài 7 (đặc điểm quan sát được). Chơi ráp hình lớn `axis`: sáu nhóm lồng nhau của một loài mới (sao la), từ "nhóm lớn nhất" tới "một loài", bé chuyển chuỗi của con hổ ở đoạn năm sang một loài khác.
> G2: không xoay quanh một nhà khoa học; chữ nói "scientists", "other scientists". Ý tên khoa học hai phần lấy từ lesson Oak về Linnaeus nhưng không nêu tên ông (`_topic.md` Lệch Oak).
> G5: sao la, mang lớn (rừng Việt Nam và Lào) đứng cạnh ếch tí hon ở Pa-pua Niu Ghi-nê, bọ cánh cứng, nấm, vi sinh vật khắp nơi; thẻ thưởng chồn olinguito ở Nam Mỹ. Không bản đồ.
> G4: `species` core Discoverer *Bảo vệ thiên nhiên*; `kingdom`, `fungus` bài 1; `vertebrate` bài 2; `arachnid` bài 3; `microorganism` bài 5: dùng không in đậm. Điều mới: mẫu vật, so với họ hàng, tên khoa học hai phần, chi. Không thí nghiệm (chủ đề đã có bài 1, bài 7).

## Ý chính
1.en: Scientists still find thousands of new species every year.
1.vi: Mỗi năm, các nhà khoa học vẫn tìm ra hàng nghìn loài mới.
2.en: Scientists compare a new species with all its known relatives.
2.vi: Các nhà khoa học so một loài mới với mọi loài họ hàng đã biết.
3.en: Each species gets a two-part scientific name that shows its group.
3.vi: Mỗi loài có một tên khoa học gồm hai phần, cho biết nhóm của loài đó.
> Từ cụ thể tới trừu tượng: vẫn còn loài mới → làm sao chắc là mới → đặt tên thế nào cho cả thế giới hiểu. Câu EN chín, mười bốn, mười hai từ ("two-part" tính hai).
> K1–K16 (SK-147, 09/12): bậc viết lại chữ (giữ khung, Chơi, Quiz). Trước trượt: K15 (đoạn một, hai, ba vượt 245), K14 (4 từ mới + `family`), K5 (thiếu trục, đoạn cuối chưa trả lại Câu hỏi lớn), K16 (số "thirty years"), câu EN > 12 từ; sau 0 (tay), riêng `family` xin pm nhận. K14 bài = 3 (specimen, scientific name, genus). G2: không nhà khoa học nào làm trung tâm; G5: sao la, mang lớn đứng cạnh ếch ở Pa-pua Niu Ghi-nê, bọ cánh cứng, hổ, sư tử, không bản đồ.
> Vòng 3 (SK-147, 09/12): K5 trục đổi thành "Have scientists found every kind of living thing yet?" (đoạn năm trả lời "Many species are still unknown" và "sorting them, group by group"; câu dẫn vẫn là "What else is still hidden?" cuối đoạn một; đoạn năm EN ~238 ký tự, VI ~236, năm câu ≤ 12 từ); K10 q5 thêm dòng `> dựa trên bài 03 đoạn hai và đoạn năm (capstone ôn)`; K13 q1, q3, q5, q6 `explanation_correct` có lý do; q6 feedback_true bỏ "thirty years" (số mới); hint q1 thêm bọ nhỏ (G5). `version` giữ. Đoạn năm bỏ "Groups fit inside bigger groups" để đủ chỗ cho câu trả lời trục. Ghép ý chính không đổi (đoạn một, ba, bốn). K14 giữ.
> Soát K5, K8, K10, K13: K5 đạt; K8 đạt (ý chính không "X is called Y"; ý hai đổi thành câu 10 từ); K10 đạt; K13 đạt.
> Ghép ý chính (đếm tay) với **câu đầu** đoạn đọc (dev chạy `validate --key-points`): ý một ↔ đoạn một (trùng nguyên câu); ý hai ↔ đoạn ba (trùng nguyên câu mới, "relatives" nay chữ thường); ý ba ↔ đoạn bốn (trùng nguyên câu, bỏ `**`). Đoạn hai ("Big animals can still surprise us.") không chung từ nào với ý hai; đoạn năm chung với ý ba một từ (group), ít hơn đoạn bốn.

## Khởi động

> Ba câu, hai dạng (bài review ôn rộng): w1 `true_false` ôn bài 7 (khoá tốt hỏi về đặc điểm không đổi; nền cho đoạn ba "đo, đếm đặc điểm"), w2 `true_false` ôn bài 5 (vi sinh vật sống khắp nơi; nền cho đoạn một), w3 `single_choice` ôn Explorer *Gọi tên và nhóm động vật* bài 2 (thú; nền cho Chơi tầng "Thú"). DOK một. w1 Đúng, w2 Sai. Giãn cách: bài 7 khoảng một ngày, bài 5 khoảng ba ngày; bài Explorer ôn dài hạn.

### w1
id: 76e465b9-5280-4261-8bdf-2d0d04248dd6
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: da-dang-su-song/khoa-phan-loai
prompt.en: A good key asks about clear features that do not change.
prompt.vi: Khoá tốt hỏi về những đặc điểm rõ ràng, không thay đổi.
image.brief: Dùng lại hình `read_p4` ở bài `da-dang-su-song/khoa-phan-loai`.
image.alt.en: Three frogs of one kind: small, big green, big grey
image.alt.vi: Ba con ếch cùng loài: nhỏ, to xanh, to xám
answer: true
hint.en: Think about whether everyone would answer "Is it green?" the same way.
hint.vi: Em nghĩ xem mọi người có trả lời câu "Nó có màu xanh không?" giống nhau không.
explanation_correct.en: Yes. Legs and backbones stay the same, so everyone gets the same answer.
explanation_correct.vi: Đúng rồi. Chân và xương sống không đổi, nên ai cũng trả lời giống nhau.
explanation_wrong.en: It is true. Colour and size can change, so they make poor questions.
explanation_wrong.vi: Câu này đúng. Màu và cỡ có thể đổi, nên đó là câu hỏi kém.
feedback_false.en: A frog can change colour and grow, but its four legs stay the same.
feedback_false.vi: Ếch có thể đổi màu và lớn lên, nhưng bốn chân của ếch thì không đổi.

### w2
id: 4da2420c-25a9-44d1-a120-094b10eb177b
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: da-dang-su-song/vi-sinh-vat
prompt.en: Microorganisms live only in ponds.
prompt.vi: Vi sinh vật chỉ sống trong ao.
image.brief: Dùng lại hình `read_p5` ở bài `da-dang-su-song/vi-sinh-vat`.
image.alt.en: A hot spring ringed with orange and green bands
image.alt.vi: Suối nước nóng có những vòng màu cam và xanh
answer: false
hint.en: Think about the hot spring in the picture.
hint.vi: Em nghĩ tới suối nước nóng trong hình.
explanation_correct.en: Microorganisms live almost everywhere: in soil, air, hot springs and deep seas.
explanation_correct.vi: Vi sinh vật sống gần như khắp nơi: trong đất, không khí, suối nước nóng và biển sâu.
explanation_wrong.en: It is false. Microorganisms live in soil, air, hot springs and seas too.
explanation_wrong.vi: Câu này sai. Vi sinh vật còn sống trong đất, không khí, suối nước nóng và biển.
feedback_true.en: The coloured bands in this hot spring are made by microorganisms.
feedback_true.vi: Những vòng màu trong suối nước nóng này là do vi sinh vật tạo ra.
> Đáp án Sai: `explanation_correct` đứng một mình (thẻ ôn).

### w3
id: f65fdefe-cc40-4bea-98f1-bb528b39b75a
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/dong-vat-co-vu
prompt.en: Which of these animals is a mammal?
prompt.vi: Con vật nào dưới đây là thú?
image.brief: [hình vẽ] Giấy cắt style E (SK-107), khung ngang nền kem: một đàn bò, dê và vài con chim đứng trên đồng cỏ (cảnh chung, không con nào nổi hơn). Không mũi tên, không chữ.
image.alt.en: Cows, goats and birds together on a meadow
image.alt.vi: Bò, dê và chim cùng trên đồng cỏ
hint.en: Think about which animal has fur and feeds its babies milk.
hint.vi: Em nghĩ xem con nào có lông mao và nuôi con bằng sữa.
explanation_correct.en: Yes. A bat has fur and feeds its babies milk, so it is a mammal.
explanation_correct.vi: Đúng rồi. Dơi có lông mao và nuôi con bằng sữa, nên dơi là thú.
explanation_wrong.en: The answer is the bat. It has fur and feeds its babies milk.
explanation_wrong.vi: Đáp án là con dơi. Dơi có lông mao và nuôi con bằng sữa.
> Bốn lựa chọn giấy cắt khung tròn nền kem. Dơi biết bay nhưng là thú (nối `flying_animals_one_group` bài 1). Hình câu hỏi app ẩn.

#### option w3_bat
correct: true
label.en: Bat
label.vi: Con dơi
image.brief: [hình vẽ] Giấy cắt style E (SK-107), khung tròn nền kem: một con dơi nâu lông mềm treo ngược trên cành. Bốn lựa chọn cùng khung tròn. Không mũi tên, không chữ.
image.alt.en: A furry brown bat hanging upside down
image.alt.vi: Con dơi nâu lông mềm treo ngược

#### option w3_penguin
correct: false
feedback.en: A penguin has feathers and lays eggs. It is a bird.
feedback.vi: Chim cánh cụt có lông vũ và đẻ trứng. Nó là chim.
label.en: Penguin
label.vi: Chim cánh cụt
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung tròn: một con chim cánh cụt đứng trên băng. Không mũi tên, không chữ.
image.alt.en: A penguin standing on ice
image.alt.vi: Chim cánh cụt đứng trên băng

#### option w3_shark
correct: false
feedback.en: A shark breathes with gills. It is a fish.
feedback.vi: Cá mập thở bằng mang. Nó là cá.
label.en: Shark
label.vi: Cá mập
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung tròn: một con cá mập xám bơi trong nước xanh (miệng khép). Không mũi tên, không chữ.
image.alt.en: A grey shark swimming with its mouth closed
image.alt.vi: Cá mập xám bơi, miệng khép

#### option w3_frog
correct: false
feedback.en: A frog has moist skin and lays eggs in water. It is an amphibian.
feedback.vi: Ếch có da ẩm và đẻ trứng trong nước. Ếch là lưỡng cư.
label.en: Frog
label.vi: Con ếch
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung tròn: một con ếch nâu ngồi bên mép ao. Khác các hình ếch của bài 7. Không mũi tên, không chữ.
image.alt.en: A brown frog sitting at a pond's edge
image.alt.vi: Con ếch nâu ngồi bên mép ao

## Đọc

> Câu hỏi trục: Have scientists found every kind of living thing yet? · Các nhà khoa học đã tìm ra mọi loài sinh vật chưa?
> Vòng 3 (09/12, K5): trục đổi sang câu nối Câu hỏi lớn và ý sai `all_species_known`; đoạn một mở bằng "thousands of new species" và kết "What else is still hidden?" (câu dẫn); mạch tìm → kiểm tra → đặt tên ở đoạn hai, ba, bốn là mạch kể; đoạn năm trả lời trục ("Many species are still unknown") và Câu hỏi lớn ("sorting them, group by group"). Mục tiêu bài ("find, check and name") giữ.
> Sửa 09/12 (SK-147, nháp AI): cắt đoạn một, hai, ba, năm cho ≤ 245 ký tự và câu EN ≤ 12 từ. Ký tự EN (bỏ `**`, đếm tay): khoảng 240 · 226 · 221 · 245 · 240. VI khoảng 233 · 225 · 225 · 240 · 203 (máy đếm lại). Câu dẫn trục: cuối đoạn một "What else is still hidden?", câu dừng nghĩ sau đoạn hai; đoạn năm trả lời lại Câu hỏi lớn ("So scientists sort millions of species, group by group"). K16: đoạn một "thousands", đoạn năm "millions" là cỡ chung, không số cụ thể; đã bỏ "over thirty years ago" ở đoạn hai.
> Mạch: vẫn còn hàng nghìn loài mới mỗi năm, phần lớn nhỏ → cả con vật lớn: sao la, mang lớn; ếch tí hon ở nơi khác → làm sao chắc là mới: mẫu vật, so với họ hàng, nhà khoa học khác kiểm tra → tên khoa học hai phần, chi → nhóm lồng trong nhóm, từ loài tới mọi sinh vật.
> Dừng lại nghĩ sau đoạn hai: em thấy một con bọ trông lạ, làm sao nhà khoa học chắc nó là loài mới; đoạn ba trả lời. Không chấm (D6).
> Từ in đậm: specimen (đoạn ba), scientific name, genus (đoạn bốn). "relatives" (họ hàng) nay là chữ thường, không in đậm, không ở Từ vựng (xuống K14 = 3 khái niệm mới của bài; `family` là chữ thường ở đoạn năm và thẻ Chơi: xin pm nhận).
> Hình: một ảnh thật (rừng mưa rậm) và bốn hình giấy cắt (sao la, mang lớn, ếch tí hon; ngăn kéo bảo tàng; hổ và sư tử; nhóm lồng nhau bằng số con vật ít dần). Sao la, mang lớn rất hiếm ảnh tự do giấy phép nên vẽ giấy cắt.

### read
id: 8a8f89c7-1b0d-4cef-95cf-736dc81d7b06
type: read_passage
version: 1
stop.after: 2
stop.question.en: You spot a beetle that looks new. How could a scientist be sure?
stop.question.vi: Em thấy một con bọ trông như loài mới. Làm sao nhà khoa học chắc chắn được?

#### paragraph read_p1
text.en: Scientists still find thousands of new species every year. Most are small, like beetles, fungi and microorganisms. Some live deep in the sea or high on mountains. Others hide in thick rainforests. What else is still hidden?
text.vi: Mỗi năm, các nhà khoa học vẫn tìm ra hàng nghìn loài mới. Phần lớn là sinh vật nhỏ, như bọ cánh cứng, nấm và vi sinh vật. Có loài sống dưới biển sâu hay trên núi cao. Có loài ẩn trong rừng mưa rậm rạp. Còn điều gì đang ẩn giấu nữa?
image.brief: [ảnh] Rừng mưa nhiệt đới rậm rạp nhiều tầng lá, có sương mù, chụp từ lối mòn hay bờ suối; không người, không biển chữ, không nhà. Commons CC0 hay CC BY (không CC BY-SA), NPS (rừng mưa ôn đới cũng được). Không nêu nước trong `credit.title` nếu tên ảnh có địa danh nhạy cảm. Từ khoá tìm ảnh (EN): dense rainforest mist layers of leaves
image.alt.en: A thick, misty rainforest with many layers of leaves
image.alt.vi: Rừng mưa rậm rạp, nhiều tầng lá, có sương mù
> [CẦN KIỂM] Mỗi năm các nhà khoa học mô tả khoảng mười lăm tới mười tám nghìn loài mới, phần lớn là côn trùng và chân khớp khác, rồi tới thực vật, nấm; vi sinh vật được mô tả thêm hằng năm. Nguồn (chưa mở): SUNY College of Environmental Science and Forestry, "State of Observed Species" (báo cáo hằng năm); Natural History Museum (London), "How many species are there?"; Royal Botanic Gardens Kew, "State of the World's Plants and Fungi". Chữ cho trẻ nói "thousands", không nêu số.

#### paragraph read_p2
text.en: Big animals can still surprise us. Scientists found the saola in the forests of Vietnam and Laos. Soon after, they found the giant muntjac, a large deer, nearby. In Papua New Guinea, they found a frog smaller than a fingernail.
text.vi: Những con vật lớn vẫn có thể làm ta bất ngờ. Các nhà khoa học tìm ra sao la trong rừng Việt Nam và Lào. Ít lâu sau, họ tìm ra mang lớn, một loài hươu to, ở gần đó. Ở Pa-pua Niu Ghi-nê, họ tìm ra một loài ếch nhỏ hơn móng tay.
image.brief: [hình vẽ] Giấy cắt style E (SK-107), mẫu `newFinds` khung ngang nền kem, ba ô cạnh nhau cùng nền rừng xanh: ô trái một con sao la nâu sẫm có hai sừng dài thẳng hơi cong ra sau và vệt trắng trên mặt; ô giữa một con mang lớn nâu vàng, sừng ngắn; ô phải một con ếch nâu tí hon ngồi trên một chiếc lá rụng nhỏ bên cạnh một quả sồi (để thấy ếch rất nhỏ). Không người, không tay, không bản đồ, không cờ, không mũi tên, không chữ.
image.alt.en: A saola, a giant muntjac and a tiny frog
image.alt.vi: Sao la, mang lớn và một chú ếch tí hon
> [CẦN KIỂM] (1) Sao la (*Pseudoryx nghetinhensis*) được giới khoa học biết tới năm một nghìn chín trăm chín mươi hai ở Vũ Quang, Hà Tĩnh; sống ở dãy Trường Sơn giữa Việt Nam và Lào; họ Trâu bò. (2) Mang lớn (*Muntiacus vuquangensis*) được mô tả năm một nghìn chín trăm chín mươi tư, cùng vùng. (3) Ếch *Paedophryne amauensis* ở Pa-pua Niu Ghi-nê, mô tả năm hai nghìn không trăm mười hai, dài khoảng bảy mi-li-mét. Nguồn (chưa mở): IUCN Red List, "Pseudoryx nghetinhensis", "Muntiacus vuquangensis"; WWF, "Saola"; PLOS ONE (Rittmeyer và cộng sự, 2012), mô tả *Paedophryne amauensis*. Không nêu năm trong chữ cho trẻ ("over thirty years ago"). Không bản đồ (luật bản đồ). Hình sao la vẽ theo ảnh tham khảo, không chép ảnh.

#### think read_think_compare
label.en: Compare it with known beetles
label.vi: So với các loài bọ đã biết
image.brief: [hình vẽ] Giấy cắt style E (SK-107), khung tròn nền kem: một con bọ cánh cứng xanh lam đặt cạnh hàng bọ cánh cứng khác hình gần giống. Ba lựa chọn Dừng lại nghĩ cùng khung tròn, cùng con bọ xanh lam. Không tay, không mũi tên, không chữ.
image.alt.en: A blue beetle beside a row of similar beetles
image.alt.vi: Con bọ xanh lam bên hàng bọ trông gần giống

#### think read_think_name
label.en: Give it a name straight away
label.vi: Đặt tên cho nó ngay
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung tròn: cùng con bọ xanh lam đứng một mình, bên cạnh một tấm thẻ giấy trắng trơn (không chữ). Không mũi tên.
image.alt.en: The blue beetle alone beside a blank card
image.alt.vi: Con bọ xanh lam bên tấm thẻ trắng

#### think read_think_colour
label.en: Check its colour only
label.vi: Chỉ xem màu của nó
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung tròn: cùng con bọ xanh lam, màu xanh lam của lưng được làm nổi rất sáng. Không mũi tên, không chữ.
image.alt.en: The blue beetle with its bright blue back
image.alt.vi: Con bọ xanh lam, lưng xanh sáng rực
> Ba hình là kết quả, không chấm; đoạn ba trả lời (và bài 7 đã dạy màu là đặc điểm kém). Câu hỏi hai câu, bảy và tám từ; lựa chọn dài nhất sáu từ.

#### paragraph read_p3
text.en: Scientists compare a new species with all its known relatives. They study a **specimen**, a real example kept in a museum. They measure its body and count its features. Other scientists check the work before the name is used.
text.vi: Các nhà khoa học so một loài mới với mọi loài họ hàng đã biết. Họ nghiên cứu một mẫu vật, là một cá thể thật giữ trong bảo tàng. Họ đo cơ thể và đếm các đặc điểm của nó. Các nhà khoa học khác kiểm tra lại trước khi dùng tên.
image.brief: [hình vẽ] Giấy cắt style E (SK-107), mẫu `museumDrawer` khung ngang nền kem: một ngăn kéo gỗ mở, trong đó ba hàng bọ cánh cứng cùng dáng nằm ngay ngắn trên nền trắng; một con ở góc khác hơn một chút (sọc trên lưng khác), không làm nổi quá. Không nhãn, không chữ, không ghim to, không tay, không mũi tên.
image.alt.en: A museum drawer with rows of similar beetles
image.alt.vi: Ngăn kéo bảo tàng có những hàng bọ gần giống nhau
> [CẦN KIỂM] Mô tả loài mới: so mẫu vật với các loài họ hàng gần (hình thái, thường thêm ADN); chọn một mẫu chuẩn (holotype) lưu ở bảo tàng; bài mô tả được nhà khoa học khác đọc duyệt trước khi in. Nguồn (chưa mở): Natural History Museum (London), "How are new species discovered and named?"; International Commission on Zoological Nomenclature, "What is a type specimen?". Chữ cho trẻ không nói ADN. Đoạn này trả lời Dừng lại nghĩ.

#### paragraph read_p4
text.en: Each species gets a two-part name that shows its group. The tiger is Panthera tigris. The lion is Panthera leo. The first word is the **genus**, a small group of close relatives. Scientists in every country use the same **scientific name**.
text.vi: Mỗi loài có một cái tên gồm hai phần, cho biết nhóm của loài đó. Hổ là Panthera tigris. Sư tử là Panthera leo. Chữ đầu là tên chi, một nhóm nhỏ gồm các loài họ hàng gần. Nhà khoa học ở mọi nước dùng cùng một tên khoa học.
image.brief: [hình vẽ] Giấy cắt style E (SK-107), mẫu `bigCats` khung ngang nền kem: một con hổ và một con sư tử đứng cạnh nhau trên đồng cỏ khô, cùng tư thế, thấy rõ dáng mèo lớn giống nhau. Không chữ, không tên Latinh, không mũi tên.
image.alt.en: A tiger and a lion standing side by side
image.alt.vi: Hổ và sư tử đứng cạnh nhau
> [CẦN KIỂM] Hổ *Panthera tigris*, sư tử *Panthera leo*, cùng chi *Panthera* (với báo hoa mai, báo đốm). Tên hai phần: chi và tính ngữ loài, dùng chung mọi ngôn ngữ. Nguồn (chưa mở): Encyclopaedia Britannica, "Binomial nomenclature", "Panthera"; Natural History Museum (London), "What is a scientific name?". Chữ cho trẻ không in nghiêng (định dạng chỉ có `**`). **Cách đọc (pm 05/12, quyết định 4):** chữ trên màn giữ "Panthera tigris", "Panthera leo"; giọng EN đọc nguyên; giọng VI đọc phiên âm: Panthera đọc là Pan-te-ra, tigris đọc là ti-grít, leo (trong "Panthera leo" và "tigris và leo") đọc là lê-ô. Định dạng bài không có dòng chữ đọc riêng, nên dev đưa cách đọc vào bảng phiên âm `READINGS` của CLI (xem Ghi chú cho dev).

#### paragraph read_p5
text.en: The tiger belongs to the cat family. Cats are mammals, and mammals are vertebrates. Animals, plants, fungi and microorganisms are living things. Many species are still unknown. Scientists keep finding them and sorting them, group by group.
text.vi: Hổ thuộc họ mèo. Họ mèo là thú, và thú là động vật có xương sống. Động vật, thực vật, nấm và vi sinh vật đều là sinh vật sống. Nhiều loài vẫn chưa ai biết. Các nhà khoa học cứ tiếp tục tìm ra và xếp chúng vào nhóm, từng nhóm một.
image.brief: [hình vẽ] Giấy cắt style E (SK-107), mẫu `nestedCount` khung ngang 2:1 nền kem: sáu cụm giấy cắt xếp thành hàng từ trái sang phải, mỗi cụm ít thành viên hơn cụm trước: cụm một (cây, nấm mũ, vòng tròn sáng có vi sinh vật, cá, chim, con hổ); cụm hai (cá, ong, chim, con hổ); cụm ba (cá, chim, con hổ); cụm bốn (dơi, con hổ); cụm năm (mèo nhà, con hổ); cụm sáu (chỉ con hổ). Cùng một con hổ ở mọi cụm. **Không** vòng tròn lồng có nhãn, không cành cây nối nhóm (không cây phát sinh), không mũi tên, không chữ, không số. Cắt khung 2:1 để dùng chung câu hỏi mở 5:2.
image.alt.en: Six groups shrinking down to just one tiger
image.alt.vi: Sáu nhóm nhỏ dần tới chỉ còn một con hổ
> Đúng luật `_topic.md` Quy ước hình: nhóm lồng nhau thể hiện bằng số con vật ít dần. Đoạn này là chuỗi mẫu cho Chơi (bé chuyển sang sao la).

### new_words
id: a8e9571c-253d-4901-bfab-b922be479ecc
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: specimen, scientific_name, genus, relative

## Chơi

> **Ráp hình lớn của chủ đề** `arrange_board` / `axis` (khớp `thinking_tool: spectrum`): sáu nhóm lồng nhau của sao la, từ "nhóm lớn nhất" tới "một loài". Sáu ô, **không ô mốc**, bé đặt cả sáu thẻ: sinh vật → động vật → có xương sống → thú → họ trâu bò → sao la. Hai nhãn đầu trục. Chế độ `check_all`.
> Bậc 4 (`_topic.md` Lộ trình, capstone; bảng SK-081 Scientist bậc 4 "ráp hình lớn"): sáu thẻ (tối đa `arrange_card_count`), mỗi thẻ lấy một tầng của cả chủ đề: sinh vật và giới (bài 1, nhóm lớn nhất gồm cả thực vật, nấm, vi sinh vật của bài 4, 5, 6), có xương sống và thú (bài 2), họ và loài (bài 8). Bé phải **chuyển** chuỗi của con hổ ở đoạn năm sang một loài khác, với một tầng chưa học (họ trâu bò: phải suy "họ" nằm giữa "thú" và "loài"). Khác Chơi bài 2 (`row` năm ô có ô mốc, thu hẹp từ động vật tới cá heo): bài này không ô mốc, thêm tầng sinh vật và tầng họ, trục hai đầu có nhãn, loài là loài mới tìm ra.
> Sáu thẻ vuông giấy cắt cùng nền kem (một kiểu hình), mỗi thẻ là một cụm thành viên của nhóm, ít dần (luật `_topic.md`); thẻ nào cũng có sao la nhỏ ở góc để bé thấy sao la thuộc mọi nhóm. Nhãn thẻ: EN tối đa mười ba ký tự, VI tối đa mười ba (luật tạm SK-107: mười tám / mười bảy). Không trùng câu Quiz: q4 hỏi chi của hổ và sư tử, không hỏi lại thứ tự này.
> Kề nhau: bài 7 `stack`. Dãy Chơi bài 5–8: stack · cycle · stack · axis.

### arrange
id: f7bc4127-37db-4521-bacd-43ff8fe63fc3
type: arrange_board
version: 1
layout: axis
prompt.en: The saola is a new species. Order its groups from the biggest to one species.
prompt.vi: Sao la là một loài mới. Em xếp các nhóm của sao la từ nhóm lớn nhất tới một loài.
axis.low.en: Biggest group
axis.low.vi: Nhóm lớn nhất
axis.high.en: One species
axis.high.vi: Một loài
messages.start.en: Start with the group that holds every living thing.
messages.start.vi: Em bắt đầu từ nhóm chứa mọi sinh vật.
messages.done.en: Yes! Each group sits inside a bigger one, right down to the saola.
messages.done.vi: Đúng rồi! Mỗi nhóm nằm trong một nhóm lớn hơn, xuống tới tận sao la.

#### slot arrange_s1
answer: arrange_living

#### slot arrange_s2
answer: arrange_animals

#### slot arrange_s3
answer: arrange_vertebrates

#### slot arrange_s4
answer: arrange_mammals

#### slot arrange_s5
answer: arrange_cattle

#### slot arrange_s6
answer: arrange_saola

#### card arrange_mammals
label.en: Mammals
label.vi: Thú
image.brief: [hình vẽ] Giấy cắt style E (SK-107), thẻ vuông nền kem mẫu `nestedCount`: một con dơi, một con khỉ, một con bò và sao la nhỏ ở góc. Sáu thẻ cùng nền kem, cùng khung, cùng con sao la nhỏ. Không mũi tên, không chữ, không số.
image.alt.en: A bat, a monkey, a cow and a small saola
image.alt.vi: Dơi, khỉ, bò và một sao la nhỏ
feedback.en: Mammals have fur and feed their young milk. They hold many families.
feedback.vi: Thú có lông mao và nuôi con bằng sữa. Thú gồm nhiều họ.

#### card arrange_saola
label.en: Saola
label.vi: Sao la
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng thẻ: chỉ một con sao la đứng giữa thẻ, to hơn sao la ở góc các thẻ khác. Không mũi tên, không chữ.
image.alt.en: One saola standing alone
image.alt.vi: Một con sao la đứng một mình
feedback.en: The saola is one species. It is the smallest group here.
feedback.vi: Sao la là một loài. Đó là nhóm nhỏ nhất ở đây.

#### card arrange_living
label.en: Living things
label.vi: Sinh vật
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng thẻ: một cây nhỏ, một cây nấm mũ, một vòng tròn sáng có vi sinh vật, một con cá, một con chim, sao la nhỏ ở góc. Không mũi tên, không chữ.
image.alt.en: A tree, mushroom, microbes, fish, bird and saola
image.alt.vi: Cây, nấm, vi sinh vật, cá, chim và sao la
feedback.en: Plants, fungi, microorganisms and animals all belong here. No group is bigger.
feedback.vi: Thực vật, nấm, vi sinh vật và động vật đều ở đây. Không nhóm nào lớn hơn.

#### card arrange_cattle
label.en: Cattle family
label.vi: Họ trâu bò
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng thẻ: một con bò, một con dê, một con linh dương và sao la nhỏ ở góc. Không mũi tên, không chữ.
image.alt.en: A cow, a goat, an antelope and a small saola
image.alt.vi: Bò, dê, linh dương và một sao la nhỏ
feedback.en: The cattle family holds cows, goats and antelopes. It is one mammal family.
feedback.vi: Họ trâu bò gồm bò, dê và linh dương. Đó là một họ trong nhóm thú.

#### card arrange_animals
label.en: Animals
label.vi: Động vật
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng thẻ: một con cá, một con ong, một con chim, một con ếch và sao la nhỏ ở góc. Không mũi tên, không chữ.
image.alt.en: A fish, bee, bird, frog and small saola
image.alt.vi: Cá, ong, chim, ếch và một sao la nhỏ
feedback.en: Animals include bees, which have no backbone. Which group is even bigger?
feedback.vi: Động vật có cả ong, con không có xương sống. Nhóm nào còn lớn hơn nữa?

#### card arrange_vertebrates
label.en: Has a backbone
label.vi: Có xương sống
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng thẻ: một con cá, một con chim, một con ếch (không ong) và sao la nhỏ ở góc. Không mũi tên, không chữ.
image.alt.en: A fish, a bird, a frog and a small saola
image.alt.vi: Cá, chim, ếch và một sao la nhỏ
feedback.en: Vertebrates are animals with a backbone. Fish, birds and mammals fit inside.
feedback.vi: Động vật có xương sống là con vật có xương sống. Cá, chim và thú đều ở trong.
> Thẻ trong file không theo thứ tự đúng. `feedback` nói nhóm gồm những gì, không nói ô số mấy. Nhãn thẻ dài nhất EN mười bốn ký tự ("Has a backbone"; đổi từ "Vertebrates" vì một từ quá mười ký tự sẽ gãy trên thẻ), VI mười ba ("Có xương sống"). `prompt` mười sáu từ (hai câu, câu dài nhất mười một), `start` chín từ, `done` mười hai từ; `feedback` dài nhất mười bốn từ.
> Nhãn "Có xương sống" là tên nhóm rút gọn (đủ là "Động vật có xương sống", mười chín ký tự, quá giới hạn tạm). Nhãn VI "Thú" theo cách gọi của bài 1–2 (người A).
> [CẦN KIỂM] Sao la thuộc họ Trâu bò (Bovidae), bộ Guốc chẵn, lớp Thú; họ Trâu bò gồm bò, trâu, dê, cừu, linh dương. Nguồn (chưa mở): IUCN Red List, "Pseudoryx nghetinhensis"; Encyclopaedia Britannica, "Bovid". Chuỗi bỏ qua tầng ngành và bộ cho vừa sáu thẻ (đoạn năm cũng bỏ).

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `true_false` (q1; q6 lời Na), `fill_blank_bank` (q2, câu Từ mới), `order_sequence` (q3, năm thẻ), `single_choice` bốn lựa chọn (q4, q5). Không `multi_choice`. Một câu misconception: q6 `all_species_known` (đề xuất thêm vào `_topic.md`).
> Dãy format tf · fbb · os · sc · sc · tf. Khác bài 7 (tf · os · fbb · mc · sc · tf). Trùng bài 3 của người A (không kề nhau).
> Kiểu hình: q1, q6 ảnh chụp (một hình mỗi câu); q2, q3, q4, q5 toàn giấy cắt.

### q1
id: 8ea3db71-6026-4b4f-b7b9-75ae1f3c94ec
format: true_false
version: 1
dok: 1
prompt.en: Scientists still find new species every year.
prompt.vi: Mỗi năm, các nhà khoa học vẫn tìm ra loài mới.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A thick, misty rainforest with many layers of leaves
image.alt.vi: Rừng mưa rậm rạp, nhiều tầng lá, có sương mù
answer: true
hint.en: Think about the tiny frog and the many small beetles.
hint.vi: Em nghĩ tới chú ếch tí hon và rất nhiều loài bọ nhỏ.
explanation_correct.en: Yes. Many species are hidden in the sea, mountains and rainforests, so more are found.
explanation_correct.vi: Đúng rồi. Nhiều loài ẩn dưới biển, trên núi và trong rừng mưa, nên vẫn tìm ra thêm.
explanation_wrong.en: It is true. Scientists find thousands of new species each year.
explanation_wrong.vi: Câu này đúng. Mỗi năm các nhà khoa học tìm ra hàng nghìn loài mới.
feedback_false.en: Even big animals, like the saola, were found not long ago.
feedback_false.vi: Cả con vật lớn như sao la cũng mới được tìm ra cách đây không lâu.

### q2
id: 128b648d-4dc5-41b3-a5f1-7ecf732fbb7f
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A museum drawer with rows of similar beetles
image.alt.vi: Ngăn kéo bảo tàng có những hàng bọ gần giống nhau
sentence.en: The team keeps the new frog in a museum as a {1} for study.
sentence.vi: Nhóm nghiên cứu giữ chú ếch mới trong bảo tàng làm {1} để nghiên cứu.
answers: q2_specimen
hint.en: Think about the new word for a real example kept for study.
hint.vi: Em nghĩ tới từ mới chỉ một cá thể thật được giữ lại để nghiên cứu.
explanation_correct.en: Yes. A specimen lets other scientists check the new species for themselves.
explanation_correct.vi: Đúng rồi. Mẫu vật giúp các nhà khoa học khác tự kiểm tra loài mới.
explanation_wrong.en: The word is specimen: a real example kept safely for study.
explanation_wrong.vi: Từ cần điền là mẫu vật: một cá thể thật được giữ cẩn thận để nghiên cứu.
> Câu Từ mới (SK-047), DOK 2: ô trống là từ core `specimen`, đặt vào cảnh mới (chú ếch mới). Câu không chứa gốc "specimen". Bốn thẻ danh từ; ba thẻ sai là từ đã học (`fossil` Discoverer *Đá và đất*; `habitat` Explorer; `predator` Discoverer *Bảo vệ thiên nhiên*). Câu mười ba từ kể `{1}`. Bốn thẻ giấy cắt cùng khung ngang nền kem. Hình câu hỏi app ẩn.

#### bank q2_specimen
label.en: specimen
label.vi: mẫu vật
image.brief: [hình vẽ] Giấy cắt style E (SK-107), khung ngang nền kem: một chú ếch nâu tí hon nằm yên trên tấm đệm trắng trong một hộp gỗ nhỏ mở nắp. Bốn thẻ cùng khung ngang nền kem. Không nhãn, không chữ, không tay.
image.alt.en: A tiny frog resting in a small wooden box
image.alt.vi: Chú ếch tí hon nằm trong hộp gỗ nhỏ

#### bank q2_fossil
label.en: fossil
label.vi: hoá thạch
feedback.en: A fossil is the stony remains of life from long ago. This frog lives today.
feedback.vi: Hoá thạch là dấu vết hoá đá của sinh vật từ rất lâu. Chú ếch này đang sống ngày nay.
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung: một hòn đá xám có hình vỏ ốc xoắn in trong đá. Không mũi tên, không chữ.
image.alt.en: A grey stone with a spiral shell print
image.alt.vi: Hòn đá xám có hình vỏ ốc xoắn

#### bank q2_habitat
label.en: habitat
label.vi: nơi sống
feedback.en: A habitat is the wild place where a living thing lives, not a museum.
feedback.vi: Nơi sống là chốn hoang dã sinh vật sống, không phải bảo tàng.
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung: một góc rừng ẩm có rêu, lá rụng và một vũng nước nhỏ. Không con vật, không mũi tên, không chữ.
image.alt.en: A damp forest corner with moss and a puddle
image.alt.vi: Góc rừng ẩm có rêu và vũng nước

#### bank q2_predator
label.en: predator
label.vi: con săn mồi
feedback.en: A predator hunts other animals. The team is keeping the frog to study it.
feedback.vi: Con săn mồi là con vật đi săn con khác. Nhóm nghiên cứu giữ ếch để nghiên cứu.
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung: một con cú nâu đậu trên cành, mắt mở to (không con mồi, không móng vuốt giơ lên). Không mũi tên, không chữ.
image.alt.en: A brown owl perched on a branch
image.alt.vi: Con cú nâu đậu trên cành

### q3
id: bc4e934b-3da5-4444-8169-d119ab554414
format: order_sequence
version: 1
dok: 2
prompt.en: Put the steps for naming a new species in order.
prompt.vi: Em xếp các bước đặt tên một loài mới theo thứ tự nhé.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: A saola, a giant muntjac and a tiny frog
image.alt.vi: Sao la, mang lớn và một chú ếch tí hon
answer: q3_spot, q3_collect, q3_compare, q3_check, q3_name
hint.en: Think about what scientists need before they can compare anything.
hint.vi: Em nghĩ xem nhà khoa học cần có gì trước khi so sánh.
explanation_correct.en: Yes. Scientists need a specimen to compare, so keeping one comes before comparing.
explanation_correct.vi: Đúng rồi. Các nhà khoa học cần mẫu vật để so sánh, nên giữ mẫu vật đứng trước bước so sánh.
explanation_wrong.en: First spot it and keep a specimen. Compare, get it checked, then name it.
explanation_wrong.vi: Trước hết phát hiện và giữ mẫu vật. So sánh, nhờ kiểm tra, rồi mới đặt tên.
> DOK 2: áp đoạn ba, bốn vào một chuỗi bước. Năm thẻ giấy cắt khung `order_item` cùng một con bọ cánh cứng xanh lam (như ba `think`), mỗi thẻ một chặng. Thẻ trong file theo thứ tự đúng ở dòng `answer`; app xáo. Hình câu hỏi app ẩn.
> Bước "nhà khoa học khác kiểm tra" đứng trước "đặt tên" theo đoạn ba ("before the new name is used"). [CẦN KIỂM] Thực tế tên được đề xuất trong bài mô tả rồi bài được bình duyệt trước khi công bố; chữ cho trẻ gộp thành "tên được dùng sau khi kiểm tra".

#### item q3_spot
label.en: Spot a living thing that looks unusual
label.vi: Thấy một sinh vật trông lạ
image.brief: [hình vẽ] Giấy cắt style E (SK-107), thẻ `order_item` mẫu `newBeetle`: con bọ cánh cứng xanh lam trên một chiếc lá giữa rừng. Năm thẻ cùng con bọ, cùng nền kem. Không tay, không mũi tên, không chữ.
image.alt.en: A blue beetle on a leaf in a forest
image.alt.vi: Con bọ xanh lam trên lá giữa rừng

#### item q3_collect
label.en: Keep a specimen to study
label.vi: Giữ một mẫu vật để nghiên cứu
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng thẻ: cùng con bọ xanh lam nằm trong một hộp nhựa trong nhỏ có lỗ thoáng. Không tay, không mũi tên, không chữ.
image.alt.en: The blue beetle in a small clear box
image.alt.vi: Con bọ xanh lam trong hộp nhựa trong nhỏ

#### item q3_compare
label.en: Compare it with its known relatives
label.vi: So nó với các loài họ hàng đã biết
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng thẻ: con bọ xanh lam đặt cạnh ngăn kéo bảo tàng có hàng bọ gần giống (mẫu `museumDrawer`). Không chữ, không mũi tên.
image.alt.en: The blue beetle beside a drawer of similar beetles
image.alt.vi: Con bọ xanh lam bên ngăn kéo bọ gần giống

#### item q3_check
label.en: Other scientists check the work
label.vi: Các nhà khoa học khác kiểm tra
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng thẻ: con bọ xanh lam dưới ba chiếc kính lúp giấy cắt chĩa vào từ ba phía (không tay, không người). Không chữ, không mũi tên.
image.alt.en: Three magnifying glasses looking at the blue beetle
image.alt.vi: Ba kính lúp cùng soi con bọ xanh lam

#### item q3_name
label.en: Give it a two-part name
label.vi: Đặt cho nó tên gồm hai phần
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng thẻ: con bọ xanh lam bên cạnh một tấm thẻ giấy trắng gồm hai ô trống liền nhau (gợi tên hai phần, không chữ). Không mũi tên.
image.alt.en: The blue beetle beside a card with two blank parts
image.alt.vi: Con bọ xanh lam bên tấm thẻ có hai ô trống

### q4
id: 828fd608-e59f-45e4-86d5-5f1a1e4d4012
format: single_choice
version: 1
dok: 2
prompt.en: The tiger is Panthera tigris. The lion is Panthera leo. What does "Panthera" show?
prompt.vi: Hổ là Panthera tigris. Sư tử là Panthera leo. Chữ "Panthera" cho biết điều gì?
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A tiger and a lion standing side by side
image.alt.vi: Hổ và sư tử đứng cạnh nhau
hint.en: Think about what the first word of a scientific name tells you.
hint.vi: Em nghĩ xem chữ đầu của tên khoa học cho biết điều gì.
explanation_correct.en: Yes. Tigers and lions share the genus Panthera, so they are close relatives.
explanation_correct.vi: Đúng rồi. Hổ và sư tử cùng chi Panthera, nên chúng là họ hàng gần.
explanation_wrong.en: The first word is the genus. Tigers and lions are in the same genus.
explanation_wrong.vi: Chữ đầu là tên chi. Hổ và sư tử ở cùng một chi.
> DOK 2: áp đoạn bốn (chữ đầu là chi) vào hai tên. Bốn lựa chọn giấy cắt khung tròn nền kem, cùng cặp hổ và sư tử, mỗi lựa chọn đổi một điều. Hình câu hỏi hiện (lần duy nhất trong lượt).

#### option q4_genus
correct: true
label.en: They are in the same genus
label.vi: Chúng cùng một chi
image.brief: [hình vẽ] Giấy cắt style E (SK-107), khung tròn nền kem: hổ và sư tử đứng sát nhau cùng trên một tấm giấy màu chung, như cùng một nhóm. Bốn lựa chọn cùng cặp hổ, sư tử, cùng khung tròn. Không chữ, không mũi tên.
image.alt.en: A tiger and a lion together on one patch
image.alt.vi: Hổ và sư tử cùng đứng trên một mảng giấy

#### option q4_place
correct: false
feedback.en: Tigers live in Asia and most lions live in Africa. The name shows the group.
feedback.vi: Hổ sống ở châu Á, còn phần lớn sư tử sống ở châu Phi. Tên cho biết nhóm.
label.en: They live in the same place
label.vi: Chúng sống cùng một nơi
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung tròn: hổ trong rừng rậm xanh, sư tử trên đồng cỏ vàng, hai nửa khung khác cảnh. Không bản đồ, không chữ.
image.alt.en: A tiger in a forest, a lion on grassland
image.alt.vi: Hổ trong rừng, sư tử trên đồng cỏ

#### option q4_day
correct: false
feedback.en: The shared word is about the group, not about when they were named.
feedback.vi: Chữ chung nói về nhóm, không nói về lúc chúng được đặt tên.
label.en: They were named on one day
label.vi: Chúng được đặt tên cùng ngày
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung tròn: hổ và sư tử, phía trên có một mặt trời giấy cắt (gợi một ngày). Không lịch, không số, không chữ.
image.alt.en: A tiger and a lion under one sun
image.alt.vi: Hổ và sư tử dưới cùng một mặt trời

#### option q4_species
correct: false
feedback.en: The second words differ, tigris and leo, so they are two species.
feedback.vi: Chữ thứ hai khác nhau, tigris và leo, nên đó là hai loài.
label.en: They are the same species
label.vi: Chúng là cùng một loài
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung tròn: hổ và sư tử, mỗi con soi bóng xuống một vũng nước, bóng của cả hai giống hệt nhau. Không chữ, không mũi tên.
image.alt.en: A tiger and a lion with matching reflections
image.alt.vi: Hổ và sư tử có bóng giống hệt nhau
> [CẦN KIỂM] Hổ sống ở châu Á; sư tử phần lớn ở châu Phi, còn một quần thể nhỏ ở Ấn Độ (nên "most lions"). Nguồn: Encyclopaedia Britannica, "Lion", "Tiger". Lựa chọn dài nhất sáu từ.

### q5
id: cbccc408-29af-4640-ae5d-11e48d093334
format: single_choice
version: 1
dok: 3
prompt.en: In a cave, scientists find a new tiny animal. It has eight legs and no wings. Which group should they compare it with first?
prompt.vi: Trong một hang động, các nhà khoa học tìm thấy một con vật tí hon mới. Nó có tám chân và không có cánh. Họ nên so nó với nhóm nào trước?
image.brief: [hình vẽ] Giấy cắt style E (SK-107), khung ngang nền kem: một góc hang đá tối, trên vách đá có một con vật tí hon nhạt màu tám chân (dáng hình nhện, không mạng, không con mồi). Không người, không đèn có chữ, không mũi tên, không chữ.
image.alt.en: A tiny pale eight-legged animal on a cave wall
image.alt.vi: Con vật tí hon nhạt màu tám chân trên vách hang
hint.en: Count its legs, then think about which group shares that feature.
hint.vi: Em đếm chân nó, rồi nghĩ xem nhóm nào có cùng đặc điểm ấy.
explanation_correct.en: Yes. Spiders and scorpions have eight legs and no wings, so the new animal matches arachnids.
explanation_correct.vi: Đúng rồi. Nhện và bọ cạp có tám chân và không có cánh, nên con vật mới giống lớp hình nhện.
explanation_wrong.en: Compare it with arachnids. They have eight legs and no wings.
explanation_wrong.vi: Hãy so với lớp hình nhện. Chúng có tám chân và không có cánh.
> dựa trên bài 03 đoạn hai và đoạn năm (capstone ôn; pm nhận 09/12): nhóm lớp hình nhện, tám chân, đã dạy ở bài 03 của chủ đề; bài 08 không nhắc lại trong đoạn đọc.
> DOK 3 "chọn bằng chứng và suy": bé dùng đặc điểm quan sát được (bài 7) và nhóm của bài 3 (người A: `arachnid` core; vòng 2 SK-147: nhãn sai "Crustaceans, like crabs" đổi thành "Crabs and shrimps", bỏ chữ `crustacean`, cùng ý, giữ `version`) cho một con vật mới trong cảnh mới; bước "so với họ hàng" của đoạn ba. Câu hỏi ba câu, chín, bảy và chín từ. Bốn lựa chọn giấy cắt khung dọc 4:5 nền kem, mỗi lựa chọn một nhóm đại diện. Hình câu hỏi app ẩn.
> [CẦN KIỂM] Lớp hình nhện: tám chân, không cánh, không râu (nhện, bọ cạp, ve, bét; nhiều loài sống trong hang). Côn trùng: sáu chân. Giáp xác như cua: mười chân. Nguồn như `_topic.md` mục `spiders_are_insects`.

#### option q5_arachnids
correct: true
label.en: Arachnids, like spiders
label.vi: Lớp hình nhện, như nhện
image.brief: [hình vẽ] Giấy cắt style E (SK-107), khung dọc 4:5 nền kem: một con nhện nâu và một con bọ cạp nhỏ (càng khép) trên đá. Bốn lựa chọn cùng khung, cùng nền đá. Không chữ, không mũi tên.
image.alt.en: A brown spider and a small scorpion on a rock
image.alt.vi: Con nhện nâu và bọ cạp nhỏ trên đá

#### option q5_insects
correct: false
feedback.en: Insects have six legs, and many have wings. This animal has eight legs.
feedback.vi: Côn trùng có sáu chân, nhiều loài có cánh. Con vật này có tám chân.
label.en: Insects, like beetles
label.vi: Côn trùng, như bọ cánh cứng
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung, cùng nền đá: một con bọ cánh cứng và một con ong. Không chữ, không mũi tên.
image.alt.en: A beetle and a bee on a rock
image.alt.vi: Bọ cánh cứng và con ong trên đá

#### option q5_crustaceans
correct: false
feedback.en: Crabs have ten legs and a hard shell. Count this animal's legs again.
feedback.vi: Cua có mười chân và mai cứng. Em đếm lại chân con vật này nhé.
label.en: Crabs and shrimps
label.vi: Cua và tôm
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung, cùng nền đá: một con cua đỏ nâu càng khép. Không chữ, không mũi tên.
image.alt.en: A red-brown crab on a rock
image.alt.vi: Con cua nâu đỏ trên đá

#### option q5_mammals
correct: false
feedback.en: Bats live in caves, but they are mammals with fur and a backbone.
feedback.vi: Dơi sống trong hang, nhưng dơi là thú, có lông mao và xương sống.
label.en: Mammals, like bats
label.vi: Thú, như dơi
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung, cùng nền đá: một con dơi nâu treo ngược trên trần đá. Khác hình `w3_bat` (khung dọc, nền đá hang). Không chữ, không mũi tên.
image.alt.en: A brown bat hanging from a rock ceiling
image.alt.vi: Con dơi nâu treo ngược trên trần đá

### q6
id: 020e14e1-c10f-4537-b82e-9aea6815fba1
format: true_false
version: 1
dok: 3
misconception: all_species_known
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Scientists have already found and named every kind of living thing.
statement.vi: Các nhà khoa học đã tìm ra và đặt tên mọi loài sinh vật rồi.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Một con bướm quen thuộc (bướm cải trắng hay bướm vàng) đậu trên bông hoa trong vườn, chụp cận ngoài trời. Commons CC0 hay CC BY (không CC BY-SA); không người, không tay, không chữ. Đây là cảnh quen làm Na nghĩ "loài nào cũng biết rồi", không lộ đáp án. Từ khoá tìm ảnh (EN): cabbage white butterfly on garden flower
image.alt.en: A white butterfly on a garden flower
image.alt.vi: Con bướm trắng đậu trên bông hoa trong vườn
hint.en: Think about the frog smaller than a fingernail.
hint.vi: Em nghĩ tới chú ếch nhỏ hơn móng tay.
explanation_correct.en: Many species are still unknown, so scientists keep finding and naming new ones.
explanation_correct.vi: Nhiều loài vẫn chưa ai biết, nên các nhà khoa học cứ tìm ra và đặt tên loài mới.
explanation_wrong.en: Na is not right. Scientists still find new species every year.
explanation_wrong.vi: Na chưa đúng. Mỗi năm các nhà khoa học vẫn tìm ra loài mới.
feedback_true.en: The saola was found only recently. More are still out there.
feedback_true.vi: Sao la mới được tìm ra cách đây không lâu. Còn nhiều loài nữa ngoài kia.
> DOK 3: bắt lỗi lời Na (ý sai `all_species_known`). `explanation_correct` đứng một mình (thẻ ôn), mười bốn từ. Lời Na mười một từ.
> [CẦN KIỂM] Ước tính số loài trên Trái Đất lớn hơn nhiều số đã đặt tên (khoảng hai triệu loài đã mô tả; ước tính tổng từ vài triệu tới hàng chục triệu, chưa kể vi sinh vật). Nguồn (chưa mở): Mora và cộng sự (2011), PLOS Biology, "How many species are there on Earth and in the ocean?"; Natural History Museum (London). Chữ cho trẻ không nêu số.

## Câu hỏi mở

> Câu trả lời lại Câu hỏi lớn của chủ đề (capstone, DOK 3): bé gộp bài 1 (đặc điểm kiểm tra được, nhóm lồng nhau), bài 7 (khoá), bài 8 (so với họ hàng, tên hai phần). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: c5e3a779-d0a1-4347-b811-745b9f2df624
type: open_response
version: 1
dok: 3
prompt.en: How do scientists sort millions of living things, even brand-new ones?
prompt.vi: Các nhà khoa học xếp nhóm hàng triệu sinh vật thế nào, kể cả loài mới toanh?
image.brief: Dùng lại hình `read_p5`.
image.alt.en: Six groups shrinking down to just one tiger
image.alt.vi: Sáu nhóm nhỏ dần tới chỉ còn một con hổ
hints.1.en: Think about the features they check, and groups inside groups.
hints.1.vi: Em nghĩ tới những đặc điểm họ kiểm tra, và nhóm nằm trong nhóm.
hints.2.en: Think about what scientists do when something fits no known species.
hints.2.vi: Em nghĩ xem nhà khoa học làm gì khi một sinh vật không giống loài nào đã biết.
sample.en: They check observable features and use keys. Big groups split into smaller groups, down to one species. A new find is compared with its relatives. If it is new, it gets a two-part name.
sample.vi: Họ kiểm tra đặc điểm quan sát được và dùng khoá. Nhóm lớn chia thành nhóm nhỏ, tới tận một loài. Sinh vật mới được so với họ hàng của nó. Nếu đúng là loài mới, nó được đặt tên hai phần.
> Câu hỏi mười một từ; câu mẫu ba mươi tư từ (giới hạn bốn mươi), câu dài nhất mười từ. Câu hỏi gần nguyên Câu hỏi lớn ("How do scientists sort millions of different living things?") và thêm "even brand-new ones" cho bài 8.

#### point open_features
text.en: Check observable features, use keys
text.vi: Xem đặc điểm, dùng khoá
#### point open_nested
text.en: Groups inside bigger groups
text.vi: Nhóm nằm trong nhóm lớn hơn
#### point open_name
text.en: Compare, then give a name
text.vi: So sánh rồi đặt tên

## Từ vựng

> Bốn từ core (specimen, scientific name, genus, relative), không từ `extra`. Vòng 2 (SK-147, 09/12): schema đòi ≥ 4 từ nên đưa `relative` về lại mục Từ vựng, giữ id cũ. `relative` là từ thường (đoạn ba, bốn: "relatives" chữ thường, không in đậm) nên K14 máy vẫn 3 (máy đếm chữ in đậm và nhãn); nếu máy đếm thêm thì K14 = 4, đúng trần. Ba từ đầu in đậm một lần ở phần Đọc: `**specimen**` (đoạn ba), `**scientific name**`, `**genus**` (đoạn bốn). `species` core Discoverer *Bảo vệ thiên nhiên*; `kingdom` bài 1; `vertebrate` bài 2; `microorganism` bài 5: không lặp.

### specimen
id: 68ca2676-da18-45b5-a588-d426b3ec69c6
tier: core
term.en: specimen
term.vi: mẫu vật
example.en: The museum keeps a specimen of every new beetle.
example.vi: Bảo tàng giữ một mẫu vật của mỗi loài bọ mới.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A museum drawer with rows of similar beetles
image.alt.vi: Ngăn kéo bảo tàng có những hàng bọ gần giống nhau

### scientific_name
id: e6436cca-30dc-4a29-a58b-c6eea0a6d4f4
tier: core
term.en: scientific name
term.vi: tên khoa học
example.en: Every scientist knows the tiger by its scientific name.
example.vi: Nhà khoa học nào cũng biết hổ qua tên khoa học của nó.
image.brief: Dùng lại hình `q3_name`.
image.alt.en: The blue beetle beside a card with two blank parts
image.alt.vi: Con bọ xanh lam bên tấm thẻ có hai ô trống

### genus
id: 6dc4e6a8-a7dd-4775-be4c-b4241656c200
tier: core
term.en: genus
term.vi: chi (nhóm loài gần nhau)
example.en: Tigers and lions belong to the same genus.
example.vi: Hổ và sư tử thuộc cùng một chi.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A tiger and a lion standing side by side
image.alt.vi: Hổ và sư tử đứng cạnh nhau

### relative
id: 2dc663ea-0621-4e02-a74f-34d6498103e8
tier: core
term.en: relative
term.vi: họ hàng (loài gần nhau)
example.en: Scientists compare a new beetle with its close relatives.
example.vi: Các nhà khoa học so con bọ mới với họ hàng gần của nó.
image.brief: Dùng lại hình `read_think_compare`.
image.alt.en: A blue beetle beside a row of similar beetles
image.alt.vi: Con bọ xanh lam bên hàng bọ trông gần giống

## Thưởng

### olinguito
id: 5474b127-2a85-470f-b597-2c4583f408c8
set: variety_of_life
rarity: rare
name.en: Olinguito
name.vi: Chồn olinguito
tag.en: A mammal hiding in plain sight
tag.vi: Loài thú trốn ngay trước mắt
fact.en: For years, it sat in museum drawers under the wrong name!
fact.vi: Suốt nhiều năm, nó nằm trong ngăn kéo bảo tàng với một cái tên sai!
image.brief: [ảnh] Một con olinguito (*Bassaricyon neblina*) lông nâu cam dày, mặt tròn, mắt to, đậu trên cành cây rừng mây. Commons CC BY (không CC BY-SA); kiểm trang gốc (ảnh của Mark Gurney trên Commons ghi CC BY, cần mở xác nhận); không người, không chữ, không logo. Thẻ vuông: con vật giữa khung. Nếu không có ảnh hợp giấy phép thì vẽ giấy cắt style E. Từ khoá tìm ảnh (EN): olinguito Bassaricyon neblina
image.alt.en: A fluffy orange-brown olinguito on a branch
image.alt.vi: Chồn olinguito lông nâu cam xù trên cành cây
> [CẦN KIỂM] Olinguito được mô tả là loài mới năm hai nghìn không trăm mười ba, sống ở rừng mây dãy An-đét (Colombia, Ecuador); trước đó mẫu vật đã nằm trong bảo tàng nhiều thập kỷ, bị xếp nhầm là loài olingo. Họ Gấu mèo. Nguồn (chưa mở): Smithsonian Institution, "Smithsonian Announces Discovery of the Olinguito" (2013); Helgen và cộng sự (2013), ZooKeys. Thẻ `rare` thứ hai của chủ đề (bài 1 `okapi`); `fact` không trùng chữ đoạn ba (đoạn ba nói giữ mẫu vật, không nói bị đặt sai tên). Tên VI "chồn olinguito" là đề xuất (chưa có tên Việt phổ biến) [CẦN KIỂM thuật ngữ].

## Ghi chú cho hoạ sĩ

- **Ảnh thật mới:** `read_p1` (rừng mưa rậm có sương), `q6` (bướm trắng trên hoa vườn), thẻ thưởng (olinguito). Không CC BY-SA, không ảnh AI, không rawpixel; không người, không tay.
- **Không bản đồ** nơi tìm ra sao la, mang lớn, ếch (luật bản đồ của repo); không cờ.
- **Mẫu giấy cắt của bài (đề xuất tên trong kit chủ đề):**
  - `newFinds`: ba ô cùng nền rừng (sao la; mang lớn; ếch tí hon trên lá bên quả sồi) (đoạn hai). Sao la vẽ theo ảnh tham khảo của tổ chức bảo tồn (chỉ để đúng hình dáng: sừng dài thẳng, vệt trắng trên mặt), không chép ảnh.
  - `museumDrawer`: ngăn kéo gỗ, hàng bọ gần giống, không nhãn (đoạn ba; thẻ `q3_compare`).
  - `newBeetle`: con bọ cánh cứng xanh lam (ba `think` khung tròn; năm thẻ q3 khung `order_item`).
  - `bigCats`: hổ và sư tử (đoạn bốn; bốn lựa chọn q4 khung tròn).
  - `nestedCount`: cụm thành viên ít dần (đoạn năm khung 2:1 với con hổ; sáu thẻ Chơi vuông với sao la nhỏ ở góc). **Không** vòng tròn lồng có nhãn, không cây phát sinh, không "thang" (luật `_topic.md`).
  - Bốn thẻ q2 khung ngang (ếch trong hộp gỗ; hoá thạch vỏ ốc; góc rừng ẩm; cú), hình câu q5 (vách hang có con vật tám chân), bốn lựa chọn q5 khung dọc 4:5 cùng nền đá, bốn lựa chọn w3 khung tròn và hình câu w3.
- **Không vẽ** mũi tên, chữ, số, tên Latinh, lịch, bản đồ, tay. Kính lúp chỉ ở thẻ `q3_check` (ba kính lúp tự đứng, không tay).
- **Chuỗi cùng cảnh (luật khung 8):** ba `think` cùng con bọ xanh lam; năm thẻ q3 cùng con bọ; sáu thẻ Chơi cùng nền, cùng sao la nhỏ; bốn lựa chọn q4 cùng cặp hổ, sư tử; bốn lựa chọn q5 cùng nền đá; bốn lựa chọn w3 cùng khung tròn; bốn thẻ q2 cùng khung ngang.
- **Số hình cần làm:** ảnh thật mới ba; hình vẽ giấy cắt mới bốn mươi (`read_p2`, `read_p3`, `read_p4`, `read_p5`, ba `think`, sáu thẻ Chơi, hình câu và bốn lựa chọn w3, bốn thẻ q2, năm thẻ q3, bốn lựa chọn q4, hình câu và bốn lựa chọn q5). Mượn: w1 (bài 7 `read_p4`), w2 (bài 5 `read_p5`).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu q1 (hiện) | 2 |
| `read_p2` | đoạn hai, hình câu q3 (ẩn) | 2 |
| `read_p3` | đoạn ba, hình câu q2 (ẩn), từ `specimen` | 3 |
| `read_p4` | đoạn bốn, hình câu q4 (hiện), từ `genus` | 3 |
| `read_p5` | đoạn năm, câu hỏi mở (hiện) (từ `relative` đã bỏ 09/12) | 2 |
| `q3_name` | thẻ q3 (hiện), từ `scientific_name` | 2 |
| còn lại | một chỗ | 1 |

- Bài 7: `read_p4` thành hai chỗ (đoạn bốn bài 7; w1 bài 8). Bài 5: `read_p5` thành hai chỗ (đoạn năm bài 5; w2 bài 8).
- Trong lượt, ảnh hiện: w1 (bài 7 `read_p4`), w2 (bài 5 `read_p5`), bốn lựa chọn w3, `read_p1` (q1), bốn thẻ q2, năm thẻ q3, `read_p4` (q4) và bốn lựa chọn q4, bốn lựa chọn q5, `q6`, `read_p5` (câu hỏi mở). Không ảnh nào hiện hai lần. Câu q4: hình câu hỏi `read_p4` là giấy cắt cùng kiểu với bốn lựa chọn (một kiểu hình).

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` ×2 (w1 ôn `da-dang-su-song/khoa-phan-loai`, w2 ôn `da-dang-su-song/vi-sinh-vat`), `single_choice` (w3 ôn `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`). Đọc: `read_passage` (năm đoạn, `stop.after: 2`, ba `think`, không `fact`, bốn từ in đậm: `**relatives**{relative}`, `**specimen**`, `**scientific name**`, `**genus**`), `word_list` (bốn core). Chơi: `arrange_board` `axis` (sáu ô, không ô mốc, sáu thẻ bé đặt, hai nhãn đầu trục). Không thí nghiệm. Quiz: `true_false` ×2 (q6 lời Na), `fill_blank_bank` (bốn thẻ), `order_sequence` (năm thẻ), `single_choice` ×2. DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `olinguito` (`rare`, bộ `variety_of_life`).
- **Capstone:** `_topic.md` Lộ trình khối `08-tim-loai-moi` cần đổi `thinking_tool: spectrum`, `play: arrange_board/axis` (khung của người A ghi `layer`/`stack`); đề xuất ở ticket cho người A.
- **Recall và ảnh mượn:** w1 trỏ bài 7 (mượn `read_p4` bài 7), w2 trỏ bài 5 (mượn `read_p5` bài 5). Chạy `ids` theo thứ tự bài 1 → 8.
- **Tham chiếu:** `misconception: all_species_known` (q6) → `_topic.md`.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 44 · 48 · 44 · 44 · 37 = 217; câu Dừng lại nghĩ mười lăm (hai câu); câu hỏi mở 11; câu mẫu 34. Câu EN dài nhất mười lăm từ (`explanation_correct` q6, `done` Chơi tính lại); còn lại tối đa mười bốn.
- **Tên Latinh, giọng VI (pm 05/12):** chữ trên màn giữ nguyên; giọng VI đọc phiên âm "Pan-te-ra ti-grít", "Pan-te-ra lê-ô". Chỗ có tên: đoạn bốn `read_p4` (`text.vi`), câu q4 (`prompt.vi`, `explanation_correct.vi`), lựa chọn `q4_species` (`feedback.vi`: "tigris và leo"). Đề xuất thêm vào `READINGS`: `panthera` → "pan te ra", `tigris` → "ti grít". **Không** thêm `leo` một mình, vì "leo" là chữ tiếng Việt (leo cây) ở bài khác; cần khớp theo cụm ("Panthera leo", "tigris và leo") hoặc bảng nhận khoá nhiều chữ. Nếu CLI chưa làm được thì báo, biên tập cân nhắc cách khác.
- **Giọng đọc:** VI không chữ số; nghe thử "sao la", "mang lớn", "Pa-pua Niu Ghi-nê", "mẫu vật", "tên khoa học", "chi", "Panthera tigris", "Panthera leo", "lớp hình nhện", "cua và tôm", "họ trâu bò", "chồn olinguito". EN nghe thử "saola", "muntjac", "Papua New Guinea", "specimen", "genus", "Panthera tigris", "arachnids", "shrimps", "olinguito".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** species, microorganisms, rainforests, saola, muntjac, fingernail, relatives, specimen, museum, scientific, genus, Panthera, vertebrates, mammals, fossil, habitat, predator, arachnids, shrimps, cattle, antelope, olinguito, brand-new.
