---
id: df200358-cc28-4746-bfed-f3609dafcde0
topic: trai-dat-dang-nong-len
slug: nang-luong-tu-anh-nang
order: 5
stage: core
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: causal_chain
---

## Tiêu đề
en: Energy from sunlight
vi: Năng lượng từ ánh nắng
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (bài 5, khoá `climate-change-and-sustainability-non-statutory`).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-110, ngày 05/12/2026 (người B, soạn bài 5–8). Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can explain how living things use energy from sunlight.
vi: Em giải thích được sinh vật dùng năng lượng từ ánh nắng thế nào.
> Góc tự nhiên (pm 05/12, phương án A): nắng mang năng lượng; cây hứng nắng, cất năng lượng trong đường; năng lượng ấy truyền sang con vật theo chuỗi thức ăn; có con vật dùng thẳng hơi nóng của nắng (phơi nắng); nắng không cạn. Tấm pin mặt trời chỉ là **một** ví dụ ở cuối đoạn năm (một câu, một ảnh), không tả cấu tạo, không logo (G1, G3).
> **Ranh giới G4 với bài 1 của người A:** bài 1 đã dạy "năng lượng trong than vốn là ánh nắng cây xưa hứng lấy" và `non-renewable`. Bài này chỉ ôn ý đó ở Khởi động w1, không viết lại đoạn về than; dạy mặt kia: `renewable`. Từ `absorb` đã là từ core của Scientist *Khí hậu* bài 2, nên ở đây dùng mà không in đậm.
> Điều tích cực của bài (luật riêng SK-110): nắng là nguồn năng lượng không cạn; chín mươi phút nắng mang tới nhiều năng lượng hơn mọi người dùng trong một năm.
> G5: ví dụ chung thế giới (đồng cỏ, sâu, chim, thằn lằn, cá sấu, bướm, thỏ, cây xoài, dê, nấm). Không ví dụ chỉ của Việt Nam.

## Ý chính
1.en: Sunshine feels warm because sunlight carries energy.
1.vi: Nắng thấy ấm vì ánh nắng mang năng lượng.
2.en: Plants catch sunlight and store its energy in sugar.
2.vi: Cây hứng ánh nắng và cất năng lượng của nó trong đường.
3.en: Sunlight keeps coming, because the Sun keeps shining.
3.vi: Ánh nắng cứ đến mãi, vì Mặt Trời cứ chiếu sáng.
> Từ cụ thể tới trừu tượng: điều em cảm thấy trên da (nắng ấm) → cây cất năng lượng → nắng đến mãi. Câu EN bảy, chín, tám từ; không thuật ngữ nào trong ý chính (K8).
> Ghép ý chính với **câu đầu** đoạn đọc (dev chạy `validate --key-points` và dán bảng): ý một ↔ đoạn một, ý hai ↔ đoạn hai, ý ba ↔ đoạn năm (đều trùng nguyên câu, bỏ `**`). Đoạn ba (chuỗi thức ăn), đoạn bốn (con vật phơi nắng) là ví dụ. Ô ghép `[1,2,5]` không đổi.
> K1–K16 (SK-156, 10/12): bậc viết lại chữ; trước trượt khoảng 6/16 (K1, K5, K6, K15, K16, ký tự đoạn) → sau 0/16 (tự chấm); K14 = 4 (bask, renewable, solar, solar panel; bỏ `run out`).
> Soát K3, K5, K8, K10, K13: K3 `bask`, `renewable`, `solar`, `solar panels` đứng sau câu tả ý; K5 đoạn năm trả lời câu trục; K8 ba ý không có thuật ngữ; K10 mọi câu Quiz, thẻ Chơi dùng điều đoạn hai, ba, bốn (xem dòng `> dựa trên`); K13 có "vì", "nên".

## Khởi động

> Hai câu `true_false`, DOK một: w1 ôn bài 1 của người A (năng lượng trong than vốn là ánh nắng cây xưa hứng lấy; nền cho đoạn hai: cây cất năng lượng của nắng), w2 ôn Scientist *Khí hậu trên Trái Đất* bài 2 (gần xích đạo nắng trưa cao, mạnh; nền cho đoạn một). w2 đáp án Sai để bé không quen chọn Đúng. Không ôn Discoverer *Cây sống thế nào?* bài 3 vì bài 1 của người A đã ôn bài ấy ở w2. Giãn cách: bài 1 khoảng bốn ngày, *Khí hậu* khoảng năm tuần.

### w1
id: 0884a8c0-bde7-4a7f-8ed9-636c4acfde12
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: trai-dat-dang-nong-len/nhien-lieu-hoa-thach
prompt.en: The energy in coal first came from sunlight caught by ancient plants.
prompt.vi: Năng lượng trong than đá vốn là ánh nắng mà cây xưa đã hứng lấy.
image.brief: Dùng lại hình `read_p2` ở bài `trai-dat-dang-nong-len/nhien-lieu-hoa-thach`. Từ khoá tìm ảnh (EN): coal swamp forest giant ferns cutaway peat coal layer illustration
image.alt.en: An ancient swamp forest, with peat and coal below
image.alt.vi: Rừng đầm lầy xưa, bên dưới có than bùn và than đá
answer: true
hint.en: Think about what the swamp plants needed to grow.
hint.vi: Em nghĩ xem cây đầm lầy cần gì để lớn lên.
explanation_correct.en: Yes. The plants stored the Sun's energy, and it stayed inside the coal.
explanation_correct.vi: Đúng rồi. Cây đã cất năng lượng của Mặt Trời, và năng lượng ấy nằm lại trong than.
explanation_wrong.en: It is true. Swamp plants caught sunlight, and their energy ended up in coal.
explanation_wrong.vi: Câu này đúng. Cây đầm lầy hứng ánh nắng, và năng lượng của chúng nằm lại trong than.
feedback_false.en: Coal formed from swamp plants. Those plants grew using sunlight.
feedback_false.vi: Than hình thành từ cây đầm lầy. Những cây ấy lớn lên nhờ ánh nắng.
> Câu mười hai từ, nhắc gần nguyên câu hai đoạn bốn bài 1 của người A. `alt` chép đúng chỗ gốc (A, 05/12); A đổi `alt` thì B chép theo.

### w2
id: 4cb42b0c-bc01-4d89-a0fd-5076f148536b
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: khi-hau-tren-trai-dat/vi-sao-xich-dao-nong
prompt.en: Near the equator, the midday Sun stays low in the sky all year.
prompt.vi: Gần xích đạo, Mặt Trời buổi trưa ở thấp trên trời quanh năm.
image.brief: Dùng lại hình `read_p2` ở bài `khi-hau-tren-trai-dat/vi-sao-xich-dao-nong`. Từ khoá tìm ảnh (EN): Amazon rainforest canopy aerial
image.alt.en: Sunlit rainforest treetops seen from a plane
image.alt.vi: Ngọn cây rừng mưa đầy nắng nhìn từ máy bay
answer: false
hint.en: Think about why rainforests near the equator are so warm.
hint.vi: Em nghĩ xem vì sao rừng mưa gần xích đạo lại ấm như vậy.
explanation_correct.en: Near the equator, the midday Sun is high all year, so sunlight is strong.
explanation_correct.vi: Gần xích đạo, Mặt Trời buổi trưa ở cao quanh năm, nên nắng rất mạnh.
explanation_wrong.en: It is false. The midday Sun is high there, so its light is strong.
explanation_wrong.vi: Câu này sai. Ở đó Mặt Trời buổi trưa ở cao, nên nắng rất mạnh.
feedback_true.en: A low Sun gives weak, slanted light. The equator gets strong, straight light.
feedback_true.vi: Mặt Trời thấp cho nắng xiên, yếu. Xích đạo nhận nắng chiếu thẳng, mạnh.
> `explanation_correct` đứng một mình (thẻ ôn, câu đáp án Sai), mười bốn từ.

## Đọc

> Câu hỏi trục: Can living things keep using the Sun's energy? · Sinh vật có thể dùng mãi năng lượng của Mặt Trời không?
> (J, 10/12, SK-156) Viết lại chữ cả năm đoạn. Câu EN ≤ 12 từ (dài nhất 12). Ký tự EN/VI (đếm tay, bỏ `**`, `{…}`): p1 201/~190 · p2 197/~195 · p3 215/~205 · p4 212/~200 · p5 191/~200; đều ≤ 245, không đoạn nào EN > 235 khi VI ≥ 235. Có câu hỏi dẫn: `stop.question` và p3 trả lời; mạch kể nắng → cây → con vật → nắng không cạn.
> Mạch: nắng ấm trên da là năng lượng → cây hứng nắng, cất trong đường → năng lượng truyền theo chuỗi thức ăn → có con vật dùng thẳng hơi nóng của nắng (phơi nắng) → nắng đến mãi, sinh vật dùng mãi được; tấm pin là một ví dụ. Điều tích cực: nắng đến mỗi ngày, không cạn.
> Dừng lại nghĩ sau đoạn hai: năng lượng của con sâu ban đầu từ đâu; đoạn ba trả lời. Không chấm (D6).
> Từ in đậm: bask (đoạn bốn); renewable, run out (chỉ còn là chữ thường ở đoạn năm, khối `run_out` bỏ), solar, solar panel (`extra`, `**solar panels**{solar_panel}`) (đoạn năm). `absorb` (đoạn hai) không in đậm: từ core của Scientist *Khí hậu* bài 2.
> Đã bỏ khỏi đoạn năm số "chín mươi phút" và "hàng tỉ năm" (K16: số lớn không mốc; luật nội dung nhạy cảm: không dự báo). Câu "Almost every food chain starts with sunlight" bỏ khỏi đoạn ba (hết chỗ; ngoại lệ miệng phun thuỷ nhiệt không còn cần nêu).
> Hình: ba ảnh thật (đồng cỏ buổi sáng; thằn lằn phơi nắng trên đá; tấm pin giữa đồng cỏ có cừu) và hai hình giấy cắt (cây non hứng nắng; sâu và chim).

### read
id: a364d6f0-846f-4a2f-95c8-f724f5048bb4
type: read_passage
version: 1
stop.after: 2
stop.question.en: A caterpillar eats only leaves. Where did its energy first come from?
stop.question.vi: Con sâu chỉ ăn lá. Năng lượng của nó ban đầu đến từ đâu?

#### paragraph read_p1
text.en: Sunshine feels warm because sunlight carries energy. Stand outside, and your skin soon warms up. Light from the Sun takes about eight minutes to reach us. Without it, Earth would be dark and very cold.
text.vi: Nắng thấy ấm vì ánh nắng mang năng lượng. Em đứng ngoài trời, da chẳng mấy chốc ấm lên. Ánh sáng Mặt Trời đi khoảng tám phút mới tới chỗ ta. Không có nắng, Trái Đất sẽ tối và rất lạnh.
image.brief: [ảnh] Nắng sớm chiếu xiên qua một đồng cỏ xanh có sương, Mặt Trời thấp ở chân trời nhưng không chói loá hết khung, vài cây xa; không người, không nhà, không cột điện, không chữ. Commons CC0 hay CC BY (không CC BY-SA). Cắt khung 3:2 (khung `read_paragraph`). Từ khoá tìm ảnh (EN): morning sunlight meadow dew sunrise
image.alt.en: Morning sunlight shining across a dewy meadow
image.alt.vi: Nắng sớm chiếu qua đồng cỏ đọng sương
> [CẦN KIỂM] Ánh sáng đi từ Mặt Trời tới Trái Đất mất khoảng tám phút hai mươi giây (khoảng cách trung bình khoảng một trăm năm mươi triệu ki-lô-mét). Nguồn (chưa mở): NASA Space Place, "How long does it take sunlight to reach Earth?"; NASA, "Sun: Facts". Câu "Earth would be dark and frozen" là cách nói đơn giản: không có Mặt Trời, bề mặt Trái Đất lạnh dần xuống rất sâu dưới không độ.

#### paragraph read_p2
text.en: Plants catch sunlight and store its energy in sugar. Green leaves absorb the light. In a leaf, that energy joins water and air to make sugar. Plants use it to grow roots, leaves, flowers and fruit.
text.vi: Cây hứng ánh nắng và cất năng lượng của nó trong đường. Lá xanh hấp thụ ánh sáng. Trong lá, năng lượng ấy cùng nước và không khí làm ra đường. Cây dùng đường để mọc rễ, lá, hoa và quả.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `sunPlant` khung 3:2 (khung `read_paragraph`) nền kem: một cây non có tán lá xanh đứng trên dải đất nâu; vài dải giấy mảnh vàng hoe chiếu xiên xuống lá (ánh nắng, không đầu mũi tên); vài chấm nước xanh ở rễ; vài hạt tròn trong suốt nhỏ quanh lá (không khí); trong thân và một quả tròn trên cành có vài hạt trắng nhỏ như hạt đường. Khác hình lá của Discoverer *Cây sống thế nào?* bài 3 (cả cây, không phải một lá). Không mũi tên, không chữ, không số.
image.alt.en: A young tree catching sunlight, with sugar inside
image.alt.vi: Cây non hứng nắng, bên trong có đường
> [CẦN KIỂM] Quang hợp: lá dùng năng lượng ánh sáng, nước và khí các-bô-níc làm ra đường (glucose), thải ô-xi; đường dùng để lớn và cất dưới dạng tinh bột. Nguồn (chưa mở): Royal Society of Biology, "Photosynthesis"; Encyclopaedia Britannica, "Photosynthesis". Chữ cho trẻ nói "air" như Discoverer *Cây sống thế nào?* bài 3; từ "photosynthesis" không lặp (đã dạy ở Discoverer).

#### think read_think_soil
label.en: From the soil
label.vi: Từ đất
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `caterpillarThink` khung tròn nền kem: một con sâu xanh trên chiếc lá, bên dưới là một mảng đất nâu sẫm nổi rõ. Ba lựa chọn cùng khung tròn, cùng con sâu, cùng chiếc lá. Không mũi tên, không chữ.
image.alt.en: A caterpillar on a leaf above brown soil
image.alt.vi: Con sâu trên lá, phía dưới là đất nâu

#### think read_think_sun
label.en: From the Sun
label.vi: Từ Mặt Trời
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung tròn: con sâu xanh trên chiếc lá, góc trên có Mặt Trời vàng hoe tròn và vài dải nắng mảnh. Không mũi tên, không chữ.
image.alt.en: A caterpillar on a leaf under the Sun
image.alt.vi: Con sâu trên lá dưới Mặt Trời

#### think read_think_rain
label.en: From the rain
label.vi: Từ nước mưa
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung tròn: con sâu xanh trên chiếc lá, phía trên có một đám mây xám và vài giọt mưa. Không mũi tên, không chữ.
image.alt.en: A caterpillar on a leaf under a rain cloud
image.alt.vi: Con sâu trên lá dưới đám mây mưa
> Ba hình là kết quả, không chấm; đoạn ba trả lời. Câu hỏi hai câu, sáu và chín từ; lựa chọn dài nhất ba từ.

#### paragraph read_p3
text.en: Animals cannot make food from sunlight, so a caterpillar eats leaves. It gets the energy that the leaves stored. A bird eats the caterpillar, and the energy passes on. So a bird's flight runs on energy from the Sun.
text.vi: Con vật không tự làm thức ăn từ ánh nắng được, nên con sâu ăn lá. Nó nhận năng lượng mà lá đã cất. Chim ăn sâu, thế là năng lượng được truyền tiếp. Vậy chim bay được nhờ năng lượng từ Mặt Trời.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `energyChain` khung 3:2 (khung `read_paragraph`) nền kem: ba khung rời ngang hàng, cùng cỡ, đọc trái sang phải, không nối, không mũi tên: trái một cây non dưới nắng; giữa một con sâu xanh gặm mép lá; phải một con chim nhỏ đang bay, mỏ ngậm nhẹ một con sâu (không máu, không cảnh xé). Không mũi tên, không chữ, không số.
image.alt.en: A sunlit plant, a caterpillar and a flying bird
image.alt.vi: Cây dưới nắng, con sâu và con chim đang bay
> Chuỗi thức ăn đã học ở Explorer *Chuỗi thức ăn*, Discoverer *Bảo vệ thiên nhiên* bài 1; đoạn này chỉ thêm góc năng lượng. Câu "Animals cannot make food from sunlight" là nền cho q2 (dê, bướm) và q5 (dơi).

#### paragraph read_p4
text.en: Some animals use the Sun's heat directly. Lizards and crocodiles lie on warm rocks in the morning. They **bask**, so their bodies warm up and move fast. Butterflies spread their wings in the sunshine before they fly.
text.vi: Một số con vật dùng thẳng hơi nóng của Mặt Trời. Thằn lằn và cá sấu nằm trên đá ấm vào buổi sáng. Chúng phơi nắng, nên cơ thể ấm lên và cử động nhanh. Bướm xoè cánh dưới nắng rồi mới bay.
image.brief: [ảnh] Một con thằn lằn nằm phơi nắng trên một tảng đá sáng màu, thân áp sát đá, nắng chiếu rõ; thấy cả con, nhìn nghiêng; không người, không tay, không lồng kính, không chữ. Commons CC0 hay CC BY. Cắt khung 3:2 (khung `read_paragraph`). Từ khoá tìm ảnh (EN): lizard basking sun rock
image.alt.en: A lizard basking on a sunny rock
image.alt.vi: Con thằn lằn phơi nắng trên tảng đá
> Đoạn ví dụ thứ hai: dùng nắng không qua thức ăn (hơi nóng). Không trùng bài 1 của người A (than là nắng xưa). Không nói "máu lạnh" (từ dễ hiểu sai); nói "their bodies warm up".
> [CẦN KIỂM] Bò sát (thằn lằn, cá sấu) điều hoà thân nhiệt bằng cách phơi nắng; thân ấm thì cơ hoạt động nhanh hơn. Nhiều loài bướm xoè cánh phơi nắng để làm ấm cơ bay trước khi bay. Nguồn (chưa mở): Smithsonian's National Zoo, "Reptiles"; Butterfly Conservation (UK), "Basking"; Encyclopaedia Britannica, "Thermoregulation".

#### paragraph read_p5
text.en: Sunlight keeps coming, because the Sun keeps shining. It does not run out, so we call it **renewable**. Living things can keep using its energy. People catch this **solar** energy with **solar panels**{solar_panel}.
text.vi: Ánh nắng cứ đến mãi, vì Mặt Trời cứ chiếu sáng. Nắng không cạn kiệt, nên ta gọi là năng lượng tái tạo. Sinh vật có thể dùng mãi năng lượng ấy. Người ta cũng hứng năng lượng mặt trời bằng tấm pin mặt trời.
image.brief: [ảnh] Mấy hàng tấm pin mặt trời thấp đặt giữa đồng cỏ xanh, vài con cừu đang gặm cỏ giữa các hàng, trời nắng xanh; chụp từ xa, ngang tầm mắt, thấy cỏ và cừu nhiều hơn chi tiết máy. Không logo, không chữ, không biển báo, không hàng rào có chữ, không người. Commons CC0 hay CC BY. Cắt khung 3:2. Từ khoá tìm ảnh (EN): sheep grazing solar panels meadow
image.alt.en: Sheep grazing between rows of solar panels
image.alt.vi: Đàn cừu gặm cỏ giữa những hàng tấm pin mặt trời
> Một ví dụ máy duy nhất của bài (một câu, một ảnh), không tả cấu tạo tấm pin (ngoài phạm vi SK-110). `renewable` là mặt kia của `non-renewable` (từ core bài 1). Câu dài nhất mười hai từ (câu ba đoạn năm: bảy từ; câu hai mười từ). Đoạn năm không còn số nào (K16). Chữ "does not run out" nói ở thì hiện tại, không dự báo.
> [CẦN KIỂM] Mặt Trời chiếu sáng đều đặn mỗi ngày; chữ không nêu tuổi hay tương lai của Mặt Trời. Nguồn (chưa mở): NASA, "Sun: Facts". Số "chín mươi phút" của bản cũ đã bỏ, nên cũng bỏ nguồn U.S. Department of Energy (ngoài bốn nguồn cho phép) khỏi đoạn này.

### new_words
id: c88b5b4b-aa05-4646-962f-fc570882431b
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: bask, renewable, solar

## Chơi

> Ráp hình `arrange_board` / `row` (khớp `thinking_tool: causal_chain`): chuỗi năng lượng từ Mặt Trời tới một con thỏ đang nhảy. Năm ô, **không ô mốc**, bé đặt cả năm thẻ (Mặt Trời chiếu sáng → cỏ hấp thụ nắng → cỏ làm ra đường → thỏ ăn cỏ → thỏ nhảy đi). Không nhãn mũi tên. Chế độ `check_all`.
> Bậc 2 (`row` không mốc, bảng SK-081 cột Scientist). Ví dụ thỏ khác ví dụ sâu, chim của đoạn ba để bé áp dụng sang tình huống mới. Hai cặp cần nghĩ: "hấp thụ nắng" trước "làm ra đường"; "thỏ ăn cỏ" trước "thỏ nhảy đi" (nhảy dùng năng lượng đã ăn).
> Năm thẻ vuông giấy cắt cùng nền đồng cỏ (một kiểu hình). Nhãn thẻ: EN dài nhất mười chín ký tự ("Grass absorbs light"), VI dài nhất mười chín ("Mặt Trời chiếu sáng", "Cỏ hấp thụ ánh nắng"); từ EN dài nhất bảy ký tự ("absorbs"). Không trùng câu Quiz: không câu nào xếp thứ tự chuỗi này.
> Kề nhau: bài 4 `cycle` (người A đổi từ `row` theo đề nghị của B), bài 6 `cycle`.

### arrange
id: 3145a1c6-9b64-4415-8b8a-c55157119458
type: arrange_board
version: 1
layout: row
prompt.en: Follow the Sun's energy all the way to a hopping rabbit.
prompt.vi: Em lần theo năng lượng của Mặt Trời tới tận chú thỏ đang nhảy.
messages.start.en: Every step needs energy. Where does the energy start?
messages.start.vi: Bước nào cũng cần năng lượng. Năng lượng bắt đầu từ đâu?
messages.done.en: Yes! The rabbit's hops run on energy from sunlight.
messages.done.vi: Đúng rồi! Thỏ nhảy được là nhờ năng lượng từ ánh nắng.

#### slot arrange_s1
answer: arrange_sun

#### slot arrange_s2
answer: arrange_absorb

#### slot arrange_s3
answer: arrange_sugar

#### slot arrange_s4
answer: arrange_eat

#### slot arrange_s5
answer: arrange_hop

#### card arrange_eat
label.en: Rabbit eats grass
label.vi: Thỏ ăn cỏ
image.brief: [hình vẽ] Giấy cắt style E (SK-110), thẻ vuông nền đồng cỏ xanh nhạt mẫu `rabbitCards`: một con thỏ nâu ngồi gặm một nắm cỏ. Năm thẻ cùng nền, cùng khung, cùng con thỏ, cùng cỡ chủ thể. Không mũi tên, không chữ.
image.alt.en: A brown rabbit nibbling grass
image.alt.vi: Con thỏ nâu đang gặm cỏ
feedback.en: The rabbit can only get energy once the grass has stored some.
feedback.vi: Thỏ chỉ nhận được năng lượng khi cỏ đã cất sẵn năng lượng.

#### card arrange_sun
label.en: Sun shines
label.vi: Mặt Trời chiếu sáng
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng thẻ: Mặt Trời vàng hoe tròn trên bầu trời xanh nhạt, vài dải nắng mảnh chiếu xuống đồng cỏ trống. Không mũi tên, không chữ.
image.alt.en: The Sun shining down on an empty meadow
image.alt.vi: Mặt Trời chiếu xuống đồng cỏ trống
feedback.en: Look for the step where the energy first arrives on Earth.
feedback.vi: Em tìm bước năng lượng vừa mới tới Trái Đất.

#### card arrange_hop
label.en: Rabbit hops away
label.vi: Thỏ nhảy đi
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng thẻ: con thỏ nâu đang nhảy giữa không trung trên đồng cỏ, hai bản mờ phía sau chỉ chuyển động. Không mũi tên, không chữ.
image.alt.en: The rabbit leaping across the meadow
image.alt.vi: Con thỏ nhảy vọt qua đồng cỏ
feedback.en: Hopping uses up energy. What must the rabbit do first?
feedback.vi: Nhảy làm tốn năng lượng. Thỏ phải làm gì trước đã?

#### card arrange_sugar
label.en: Grass makes sugar
label.vi: Cỏ làm ra đường
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng thẻ: cận cảnh vài ngọn cỏ xanh, trong mỗi lá có vài hạt trắng nhỏ như hạt đường. Không mũi tên, không chữ.
image.alt.en: Grass blades with tiny sugar grains inside
image.alt.vi: Lá cỏ có những hạt đường li ti bên trong
feedback.en: Sugar is made inside the grass, using energy it has already caught.
feedback.vi: Đường được làm ra trong lá cỏ, bằng năng lượng cỏ đã hứng được.

#### card arrange_absorb
label.en: Grass absorbs light
label.vi: Cỏ hấp thụ ánh nắng
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng thẻ: vài ngọn cỏ xanh, dải nắng vàng mảnh chiếu thẳng vào lá cỏ, lá sáng lên. Không hạt đường, không mũi tên, không chữ.
image.alt.en: Sunbeams falling on bright green grass
image.alt.vi: Tia nắng chiếu lên lá cỏ xanh sáng
feedback.en: The grass must catch the light before it can use it.
feedback.vi: Cỏ phải hứng được ánh nắng rồi mới dùng được.
> Thẻ trong file không theo thứ tự đúng. `feedback` nói ý của chính thẻ, không nói ô số mấy. `prompt` mười một từ; `start` chín từ (năm mươi bốn ký tự); `done` chín từ (năm mươi mốt ký tự EN, khoảng năm mươi lăm VI); `feedback` dài nhất `arrange_sugar` (sáu mươi chín ký tự EN), `arrange_eat` (sáu mươi tám). Dưới bảy mươi tám EN, một trăm VI.

## Quiz

> Hình tư duy: causal_chain (lộ trình ở `_topic.md`).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Năm format: `true_false` (q1; q6 lời Na), `single_choice` bốn lựa chọn (q2, q5), `fill_blank_bank` (q3, câu Từ mới), `multi_choice` (q4, bốn lựa chọn, **hai** đáp án đúng). Một câu misconception: q6 `plants_get_food_from_soil` (thêm vào `_topic.md`).
> Dãy format tf · sc · fbb · mc · sc · tf (đề nghị người A tránh dãy này ở bài 4).
> Kiểu hình: q1, q6 ảnh thật (một hình mỗi câu); q2, q3, q4, q5 toàn giấy cắt.

### q1
id: ceb88f7a-de57-45ba-8604-0663cf16379f
format: true_false
version: 1
dok: 1
prompt.en: Sunlight brings both light and heat to Earth.
prompt.vi: Ánh nắng mang cả ánh sáng và hơi nóng tới Trái Đất.
image.brief: [ảnh] Một bãi đá ven hồ núi dưới nắng trưa, mặt hồ lấp lánh, trời xanh trong; không người, không thuyền, không nhà, không chữ. Commons CC0 hay CC BY. Khác ảnh đoạn một (không phải đồng cỏ, không phải nắng sớm). Từ khoá tìm ảnh (EN): sunny mountain lake rocky shore
image.alt.en: A rocky lake shore on a bright, sunny day
image.alt.vi: Bờ hồ nhiều đá trong ngày nắng đẹp
answer: true
hint.en: Think about how a rock feels after a sunny afternoon.
hint.vi: Em nghĩ xem hòn đá sờ vào thế nào sau một buổi chiều nắng.
explanation_correct.en: Yes. Both the light and the warmth are energy from the Sun.
explanation_correct.vi: Đúng rồi. Cả ánh sáng lẫn hơi ấm đều là năng lượng từ Mặt Trời.
explanation_wrong.en: It is true. Sunlight lets us see, and it warms land, water and skin.
explanation_wrong.vi: Câu này đúng. Nắng giúp ta nhìn thấy, và sưởi ấm đất, nước, làn da.
feedback_false.en: Rocks and sand get warm in the sun. That warmth comes from sunlight.
feedback_false.vi: Đá và cát ấm lên dưới nắng. Hơi ấm ấy đến từ ánh nắng.

> q1 dựa trên đoạn 1 (nắng ấm, ánh sáng Mặt Trời).

### q2
id: 1087ef13-2f2c-48c4-b2dd-a0700099770a
format: single_choice
version: 1
dok: 2
prompt.en: Which living thing makes its own food from sunlight?
prompt.vi: Sinh vật nào tự làm ra thức ăn từ ánh nắng?
image.brief: [hình vẽ] Giấy cắt style E (SK-110), khung ngang nền kem: một khoảnh vườn có cỏ, một gốc cây và vài khóm lá dưới nắng nhẹ; không con vật, không nấm, không mũi tên, không chữ.
image.alt.en: A sunny garden corner with grass and leaves
image.alt.vi: Một góc vườn đầy nắng có cỏ và lá
hint.en: Think about which one has green leaves to catch the light.
hint.vi: Em nghĩ xem sinh vật nào có lá xanh để hứng ánh nắng.
explanation_correct.en: Yes. A mango tree's green leaves use sunlight to make sugar.
explanation_correct.vi: Đúng rồi. Lá xanh của cây xoài dùng ánh nắng để làm ra đường.
explanation_wrong.en: The answer is the mango tree. Its green leaves make food from sunlight.
explanation_wrong.vi: Đáp án là cây xoài. Lá xanh của cây làm ra thức ăn từ ánh nắng.
> DOK 2: phân loại sinh vật theo cách lấy năng lượng (đoạn hai, ba). Nấm là lựa chọn gần ranh giới (đứng yên như cây nhưng không có lá xanh). Bốn lựa chọn giấy cắt khung tròn nền kem. Hình câu hỏi app ẩn.
> [CẦN KIỂM] Nấm không quang hợp, lấy thức ăn từ chất hữu cơ (gỗ mục, lá rụng). Nguồn (chưa mở): Royal Botanic Gardens, Kew, "Fungi"; Encyclopaedia Britannica, "Fungus".

#### option q2_mango
correct: true
label.en: A mango tree
label.vi: Cây xoài
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `whoMakesFood` khung tròn nền kem: một cây xoài tán lá xanh thẫm, vài quả xoài vàng lủng lẳng. Bốn lựa chọn cùng khung tròn, cùng cỡ chủ thể. Không mũi tên, không chữ.
image.alt.en: A leafy mango tree with yellow fruit
image.alt.vi: Cây xoài lá xanh có quả vàng
> Xoài trồng ở nhiều nước nhiệt đới (Ấn Độ, châu Phi, châu Mỹ, Đông Nam Á), không chỉ Việt Nam (G5).

#### option q2_mushroom
correct: false
feedback.en: A mushroom has no green leaves to absorb the light.
feedback.vi: Nấm không có lá xanh để hấp thụ ánh sáng.
label.en: A mushroom
label.vi: Cây nấm
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung tròn: hai cây nấm mũ nâu mọc trên một khúc gỗ mục. Không mũi tên, không chữ.
image.alt.en: Two brown mushrooms on a rotting log
image.alt.vi: Hai cây nấm nâu trên khúc gỗ mục

#### option q2_goat
correct: false
feedback.en: A goat is an animal. Animals cannot make food from sunlight.
feedback.vi: Con dê là con vật. Con vật không tự làm thức ăn từ ánh nắng được.
label.en: A goat
label.vi: Con dê
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung tròn: một con dê trắng đứng trên cỏ. Không mũi tên, không chữ.
image.alt.en: A white goat standing on grass
image.alt.vi: Con dê trắng đứng trên cỏ

#### option q2_butterfly
correct: false
feedback.en: A butterfly is an animal. Animals cannot make food from sunlight.
feedback.vi: Con bướm là con vật. Con vật không tự làm thức ăn từ ánh nắng được.
label.en: A butterfly
label.vi: Con bướm
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung tròn: một con bướm cam đậu trên bông hoa. Không mũi tên, không chữ.
image.alt.en: An orange butterfly resting on a flower
image.alt.vi: Con bướm cam đậu trên bông hoa

> q2 dựa trên đoạn 2, 3 (lá xanh làm đường; con vật không tự làm thức ăn).

### q3
id: e6161194-b164-4516-b28d-c2d5c5c516b6
format: fill_blank_bank
version: 2
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: [hình vẽ] Giấy cắt style E (SK-110), khung ngang nền kem: một bờ sông cát buổi sáng, Mặt Trời thấp vừa lên, vài tảng đá phẳng sáng màu; không con vật, không mũi tên, không chữ.
image.alt.en: A sandy riverbank with flat rocks at sunrise
image.alt.vi: Bờ sông cát có đá phẳng lúc Mặt Trời mọc
sentence.en: In the early morning, crocodiles {1} in the sun to warm their bodies.
sentence.vi: Sáng sớm, cá sấu {1} để cơ thể ấm lên.
answers: q3_bask
hint.en: Think about what a cold animal does when the morning sun comes out.
hint.vi: Em nghĩ xem một con vật đang lạnh làm gì khi nắng sớm lên.
explanation_correct.en: Yes. Once warm, a crocodile can swim and move much faster.
explanation_correct.vi: Đúng rồi. Ấm người rồi, cá sấu bơi và cử động nhanh hơn nhiều.
explanation_wrong.en: The word is bask. Crocodiles lie in the sun to soak up its heat.
explanation_wrong.vi: Từ cần điền là phơi nắng. Cá sấu nằm dưới nắng để hứng hơi nóng.
> Câu Từ mới (SK-047), DOK 2: ô trống là từ core `bask`, áp vào con vật khác ví dụ đọc (đoạn bốn nói thằn lằn trước, cá sấu sau; câu này chỉ cá sấu). Câu không chứa gốc từ. Bốn thẻ động từ nguyên mẫu: `bask`, `hide`, `dig`, `sleep`. Câu mười ba từ kể `{1}`. VI "phơi nắng" đã gồm "dưới nắng", nên câu VI bỏ "in the sun" cho khỏi lặp. Bốn thẻ giấy cắt cùng khung vuông 1:1 (khung `bank`) nền kem. Hình câu hỏi app ẩn.

#### bank q3_bask
label.en: bask
label.vi: phơi nắng
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `crocVerbs` khung vuông 1:1 (khung `bank`) nền kem: một con cá sấu nằm duỗi trên bờ cát, há nhẹ miệng, dải nắng vàng mảnh chiếu lên lưng. Bốn thẻ cùng khung vuông, cùng con cá sấu, cùng bờ cát. Không mũi tên, không chữ.
image.alt.en: A crocodile lying in the sun on sand
image.alt.vi: Con cá sấu nằm phơi nắng trên cát

#### bank q3_hide
label.en: hide
label.vi: trốn
feedback.en: A crocodile in the shade does not get the Sun's heat.
feedback.vi: Cá sấu nằm trong bóng râm thì không nhận được hơi nóng Mặt Trời.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung: cùng con cá sấu nằm dưới bóng râm của bụi cây ven sông, chỉ thấy nửa thân. Không mũi tên, không chữ.
image.alt.en: A crocodile resting in the shade of bushes
image.alt.vi: Con cá sấu nằm trong bóng râm bụi cây

#### bank q3_dig
label.en: dig
label.vi: đào
feedback.en: A crocodile in a hole does not get the Sun's heat.
feedback.vi: Cá sấu nằm trong hố thì không nhận được hơi nóng Mặt Trời.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung: cùng bờ sông, một cái hố bùn ướt sẫm màu, chóp mõm cá sấu nhô lên ở mép hố. Không mũi tên, không chữ.
image.alt.en: A crocodile's snout poking out of a muddy hole
image.alt.vi: Mõm cá sấu nhô lên từ hố bùn

#### bank q3_swim
label.en: swim
label.vi: bơi
feedback.en: Swimming in cool water does not use the Sun's heat directly.
feedback.vi: Bơi trong nước mát thì không dùng thẳng hơi nóng của Mặt Trời.
> (J vòng 2, 10/12) "sleep" bị bỏ vì cá sấu ngủ dưới nắng cũng ấm lên (tester `05:359`); đổi thành "swim"; `version` q3 1 → 2. → designer: ảnh của thẻ này (dòng `image.*` bên dưới, còn là cá sấu nhắm mắt ngủ dưới nước đêm) cần vẽ lại: cùng con cá sấu đang bơi dưới nước mát, trời mây, không nắng chiếu lên lưng. Feedback hide, dig đổi chỉ dùng chữ đoạn bốn ("the Sun's heat").
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung: cùng con cá sấu đang bơi dưới nước mát, trời nhiều mây xám, không nắng chiếu lên lưng (SK-156 designer 10/12: đã vẽ lại). Không mũi tên, không chữ.
image.alt.en: A crocodile swimming in cool water under clouds
image.alt.vi: Cá sấu bơi dưới nước mát, trời nhiều mây

> q3 dựa trên đoạn 4 (phơi nắng, cơ thể ấm lên, cử động nhanh).

### q4
id: d8694302-8a39-4877-9ede-0806360f5467
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these hold energy that first came from the Sun?
prompt.vi: Những thứ nào chứa năng lượng ban đầu đến từ Mặt Trời?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), khung ngang nền kem: một tấm khay gỗ trống trên mặt bàn, nắng nhẹ chiếu xiên. Không vật nào trên khay, không mũi tên, không chữ.
image.alt.en: An empty wooden tray in soft sunlight
image.alt.vi: Khay gỗ trống dưới nắng nhẹ
hint.en: Think about which ones were once living things.
hint.vi: Em nghĩ xem thứ nào từng là sinh vật.
explanation_correct.en: Yes. A banana and coal both came from plants that stored sunlight.
explanation_correct.vi: Đúng rồi. Quả chuối và than đều từ cây đã cất năng lượng của nắng.
explanation_wrong.en: The banana and the coal. Both came from plants that stored the Sun's energy.
explanation_wrong.vi: Đáp án là quả chuối và cục than. Cả hai đều từ cây đã cất năng lượng Mặt Trời.
> DOK 2: áp đoạn hai, bốn để phân loại vật có nguồn gốc từ sinh vật quang hợp. `multi_choice` bốn lựa chọn, **hai** đáp án đúng; hai đáp án đúng khác hẳn nhau về màu, hình (quả vàng tươi, cục than đen). Bốn lựa chọn giấy cắt khung tròn nền kem. Hình câu hỏi app ẩn.

#### option q4_banana
correct: true
label.en: A ripe banana
label.vi: Quả chuối chín
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `sunStores` khung tròn nền kem: một quả chuối vàng chín nằm nghiêng. Bốn lựa chọn cùng khung tròn, cùng cỡ chủ thể. Không mũi tên, không chữ.
image.alt.en: A ripe yellow banana
image.alt.vi: Quả chuối vàng chín

#### option q4_coal
correct: true
label.en: A lump of coal
label.vi: Một cục than
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung tròn: một cục than đá đen bóng, cạnh góc cạnh. Không lửa, không khói, không mũi tên, không chữ.
image.alt.en: A shiny black lump of coal
image.alt.vi: Cục than đen bóng

#### option q4_pebble
correct: false
feedback.en: A pebble is not a plant, so it cannot store sunlight energy.
feedback.vi: Hòn cuội không phải thực vật, nên không cất được năng lượng của nắng.
label.en: A river pebble
label.vi: Hòn cuội sông
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung tròn: một hòn cuội xám tròn nhẵn. Không mũi tên, không chữ.
image.alt.en: A smooth grey pebble
image.alt.vi: Hòn cuội xám nhẵn

#### option q4_nail
correct: false
feedback.en: An iron nail is not a plant, so it holds no sunlight energy.
feedback.vi: Chiếc đinh sắt không phải thực vật, nên không chứa năng lượng của nắng.
label.en: An iron nail
label.vi: Cây đinh sắt
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung tròn: một cây đinh sắt xám nằm ngang. Không mũi tên, không chữ.
image.alt.en: A grey iron nail
image.alt.vi: Cây đinh sắt xám

> q4 dựa trên đoạn 2, 3 (cây cất năng lượng; chuỗi thức ăn); than: bài 01 qua w1.

### q5
id: da6a27e3-c0cb-4e55-875a-5644fd6d82ba
format: single_choice
version: 1
dok: 3
prompt.en: Bats sleep all day in a dark cave with no plants. Where does their energy come from?
prompt.vi: Dơi ngủ cả ngày trong hang tối không có cây. Năng lượng của dơi đến từ đâu?
image.brief: [hình vẽ] Giấy cắt style E (SK-110), khung ngang nền kem: trong lòng một hang đá tối màu chàm, vài con dơi nâu treo ngược ngủ trên vòm hang; cửa hang xa xa sáng nhẹ. Không cây, không côn trùng, không mũi tên, không chữ.
image.alt.en: Bats hanging asleep inside a dark cave
image.alt.vi: Những con dơi treo ngược ngủ trong hang tối
hint.en: Think about what bats do when they leave the cave at night.
hint.vi: Em nghĩ xem dơi làm gì khi rời hang lúc đêm xuống.
explanation_correct.en: Yes. The insects ate plants, and plants caught the Sun's energy.
explanation_correct.vi: Đúng rồi. Côn trùng ăn cây, còn cây hứng năng lượng của Mặt Trời.
explanation_wrong.en: They eat insects outside. Those insects ate plants, which stored sunlight energy.
explanation_wrong.vi: Dơi ăn côn trùng ở bên ngoài. Côn trùng ấy ăn cây, mà cây cất năng lượng của nắng.
> DOK 3 "chọn lý do đúng nhất": áp chuỗi năng lượng (đoạn ba) vào một nơi không có nắng; ba lựa chọn sai bắt ba ý sai (năng lượng từ đá; tự làm thức ăn không cần nắng; ngủ thì không dùng năng lượng). Câu hỏi hai câu, mười một và sáu từ. Bốn lựa chọn giấy cắt khung tròn nền kem, cùng vòm hang. Hình câu hỏi app ẩn.
> [CẦN KIỂM] Nhiều loài dơi ngủ ngày trong hang, đêm bay ra ăn côn trùng; ngủ vẫn tiêu năng lượng (dơi hạ thân nhiệt để tiết kiệm). Nguồn (chưa mở): Bat Conservation International, "Bat facts"; Encyclopaedia Britannica, "Bat".

#### option q5_insects
correct: true
label.en: Insects they catch outside, which ate plants
label.vi: Côn trùng dơi bắt bên ngoài, vốn ăn cây
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `batCave` khung tròn nền kem: cửa hang lúc chập tối, một con dơi bay ra về phía mấy con bướm đêm nhỏ bay gần một bụi cây. Bốn lựa chọn cùng khung tròn, cùng vòm hang. Không cảnh bắt mồi cận, không mũi tên, không chữ.
image.alt.en: A bat flying out towards moths near a bush
image.alt.vi: Con dơi bay ra phía mấy con bướm đêm gần bụi cây

#### option q5_rock
correct: false
feedback.en: Cave rock was never alive. It holds no stored sunlight energy.
feedback.vi: Đá trong hang chưa từng sống. Đá không cất năng lượng của nắng.
label.en: The cave rock they hang from
label.vi: Vách đá mà dơi treo mình
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung tròn: cận cảnh vòm đá xám của hang, một con dơi treo ngược bám vào đá. Không mũi tên, không chữ.
image.alt.en: A bat clinging to grey cave rock
image.alt.vi: Con dơi bám vào vách đá xám

#### option q5_dark
correct: false
feedback.en: No animal makes food from darkness. Food-making needs light energy.
feedback.vi: Không con vật nào làm ra thức ăn từ bóng tối. Làm thức ăn cần năng lượng ánh sáng.
label.en: Food they make in the dark
label.vi: Thức ăn dơi tự làm trong bóng tối
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung tròn: lòng hang tối đen chàm, một con dơi treo ngược, không gì khác. Không mũi tên, không chữ.
image.alt.en: A bat hanging alone in deep darkness
image.alt.vi: Con dơi treo một mình trong bóng tối

#### option q5_none
correct: false
feedback.en: A bat is an animal. It gets energy from the food it eats.
feedback.vi: Dơi là con vật. Nó lấy năng lượng từ thức ăn nó ăn.
label.en: They need no energy while asleep
label.vi: Khi ngủ dơi không cần năng lượng
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung tròn: ba con dơi treo ngược ngủ sát nhau, cánh bọc quanh mình. Không mũi tên, không chữ.
image.alt.en: Three bats asleep, wrapped in their wings
image.alt.vi: Ba con dơi ngủ, cánh bọc quanh mình

> q5 dựa trên đoạn 3 (chuỗi sâu, chim; con vật không tự làm thức ăn).

### q6
id: 8334d54f-ddf6-4b02-81aa-2fd86450e454
format: true_false
version: 1
dok: 3
misconception: plants_get_food_from_soil
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: A tree gets its food from the soil, through its roots.
statement.vi: Cây lấy thức ăn từ đất, qua bộ rễ.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Một cây cổ thụ lớn đứng một mình giữa đồng cỏ, rễ to nổi trên mặt đất quanh gốc, tán lá xanh rộng; chụp từ xa thấy cả cây; không người, không ghế, không hàng rào, không chữ. Commons CC0 hay CC BY. Cảnh làm Na nghĩ "rễ to thế thì lấy thức ăn từ đất", không lộ đáp án. Từ khoá tìm ảnh (EN): huge old tree exposed roots meadow
image.alt.en: A huge old tree with thick roots above ground
image.alt.vi: Cây cổ thụ lớn có rễ to nổi trên mặt đất
hint.en: Think about what a plant needs sunlight for.
hint.vi: Em nghĩ xem cây cần ánh nắng để làm gì.
explanation_correct.en: A tree makes its own food in its leaves, from sunlight, air and water.
explanation_correct.vi: Cây tự làm ra thức ăn trong lá, từ ánh nắng, không khí và nước.
explanation_wrong.en: Na is not right. Leaves make the food, using sunlight.
explanation_wrong.vi: Na chưa đúng. Lá mới làm ra thức ăn, nhờ ánh nắng.
feedback_true.en: The food is made in the leaves, from sunlight, water and air.
feedback_true.vi: Thức ăn được làm ra trong lá, từ ánh nắng, nước và không khí.
> DOK 3: bắt lỗi lời Na (ý sai `plants_get_food_from_soil`), áp cho cây trong ảnh. `explanation_correct` đứng một mình (thẻ ôn), mười bốn từ. Lời Na mười một từ.
> [CẦN KIỂM] Cây lấy nước và chất khoáng từ đất; phần lớn khối lượng khô của cây đến từ khí các-bô-níc trong không khí (thí nghiệm cây liễu của van Helmont là ví dụ kinh điển; không nêu tên trong bài, G2). Nguồn (chưa mở): Royal Society of Chemistry, "Photosynthesis misconceptions"; AAAS Project 2061, "Students' ideas about plant food".

> q6 dựa trên đoạn 2 (lá làm thức ăn từ ánh nắng, nước, không khí).

## Câu hỏi mở

> Câu "vì sao" nối hai đường năng lượng của bài: qua thức ăn (đoạn hai, ba) và qua hơi nóng trực tiếp (đoạn bốn). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: 80dc12c6-b374-49ce-b9a8-3a3e7dfd401f
type: open_response
version: 1
dok: 3
prompt.en: How does a basking, insect-eating lizard get energy from the Sun?
prompt.vi: Một con thằn lằn vừa phơi nắng vừa ăn côn trùng lấy năng lượng Mặt Trời thế nào?
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A lizard basking on a sunny rock
image.alt.vi: Con thằn lằn phơi nắng trên tảng đá
hints.1.en: Think about what the warm rock and sunshine do for its body.
hints.1.vi: Em nghĩ xem tảng đá ấm và ánh nắng giúp gì cho cơ thể nó.
hints.2.en: Think about where the insects got their energy.
hints.2.vi: Em nghĩ xem côn trùng lấy năng lượng từ đâu.
sample.en: When it basks, it takes in the Sun's heat directly. It also eats insects. The insects ate plants, and the plants stored sunlight energy.
sample.vi: Khi phơi nắng, nó nhận thẳng hơi nóng của Mặt Trời. Nó còn ăn côn trùng. Côn trùng ăn cây, mà cây đã cất năng lượng của nắng.
> Câu hỏi mười một từ ("insect-eating" tính một); câu mẫu hai mươi lăm từ (giới hạn bốn mươi), câu dài nhất mười một từ. Ảnh hiện lần duy nhất trong lượt (đoạn bốn không tính lượt).

#### point open_heat
text.en: Basking gives heat directly
text.vi: Phơi nắng nhận thẳng hơi nóng
#### point open_insects
text.en: Insects ate plants
text.vi: Côn trùng đã ăn cây
#### point open_plants
text.en: Plants stored sunlight energy
text.vi: Cây đã cất năng lượng của nắng

## Từ vựng

> Ba từ core (bask, renewable, solar) và một từ `extra` (solar panel). Cả bốn in đậm một lần ở phần Đọc: `**bask**` (đoạn bốn), `**renewable**`, `**solar**`, `**solar panels**{solar_panel}` (đoạn năm). Khối `run_out` bỏ (SK-156, J, 10/12): ví dụ cũ nói "sẽ cạn" là dự báo, và bỏ để K14 còn bốn; `run out` giờ là chữ thường ở đoạn năm. `energy`, `food chain`, `photosynthesis` (Explorer, Discoverer), `absorb` (Scientist *Khí hậu* bài 2) không lặp. `fossil fuel`, `carbon dioxide`, `non-renewable` là từ core bài 1 của người A; bài này dạy mặt kia (`renewable`).

### bask
id: b18f4d82-b4f6-4122-9c1e-3394d461279b
tier: core
term.en: bask
term.vi: phơi nắng
example.en: A lizard basks on a rock to warm up in the morning.
example.vi: Thằn lằn phơi nắng trên đá để ấm người vào buổi sáng.
image.brief: Dùng lại hình `q3_bask`.
image.alt.en: A crocodile lying in the sun on sand
image.alt.vi: Con cá sấu nằm phơi nắng trên cát
> Câu ví dụ nói thằn lằn, hình là cá sấu (thẻ q3): cả hai đều phơi nắng; đổi sang `read_p4` thì `read_p4` thành ba chỗ, vẫn hợp luật nếu designer thích.

### renewable
id: 9cb4f481-4db0-478f-8fc9-43435e9896f0
tier: core
term.en: renewable
term.vi: tái tạo
example.en: Sunlight is renewable, because the Sun shines again every day.
example.vi: Ánh nắng là năng lượng tái tạo, vì ngày nào Mặt Trời cũng lại chiếu sáng.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: Morning sunlight shining across a dewy meadow
image.alt.vi: Nắng sớm chiếu qua đồng cỏ đọng sương
> [CẦN KIỂM thuật ngữ VI] "tái tạo" (năng lượng tái tạo) là cách gọi phổ biến; câu ví dụ VI thêm "năng lượng" cho tự nhiên.

### solar
id: 9c78ad00-e491-449c-833f-1136ab708fa0
tier: core
term.en: solar
term.vi: thuộc về Mặt Trời
example.en: Solar energy is energy that comes from the Sun.
example.vi: Năng lượng mặt trời là năng lượng đến từ Mặt Trời.
image.brief: Dùng lại hình `arrange_sun`.
image.alt.en: The Sun shining down on an empty meadow
image.alt.vi: Mặt Trời chiếu xuống đồng cỏ trống
> [CẦN KIỂM thuật ngữ VI] Tính từ "solar" không có một từ VI gọn; ghi "thuộc về Mặt Trời", câu ví dụ dùng "năng lượng mặt trời".

### solar_panel
id: e38a74fe-c6a7-4633-b560-d1f9577a3fce
tier: extra
term.en: solar panel
term.vi: tấm pin mặt trời
example.en: A solar panel turns sunlight into electricity.
example.vi: Tấm pin mặt trời biến ánh nắng thành điện.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: Sheep grazing between rows of solar panels
image.alt.vi: Đàn cừu gặm cỏ giữa những hàng tấm pin mặt trời

## Thưởng

### giant_sequoia
id: d95d6451-f082-4170-be52-bc88ec211a43
set: green_planet
rarity: common
name.en: Giant sequoia
name.vi: Cây cự sam khổng lồ
tag.en: Built from air and sunlight
tag.vi: Lớn lên từ không khí và nắng
fact.en: Giant sequoias are among the biggest living things on Earth. Most of their wood was built from air!
fact.vi: Cây cự sam là một trong những sinh vật lớn nhất trên Trái Đất. Phần lớn gỗ của chúng được làm từ không khí!
image.brief: [ảnh] Thân cây cự sam khổng lồ (*Sequoiadendron giganteum*) vỏ nâu đỏ, chụp từ gốc nhìn lên, thấy thân to và tán xanh trên cao, giữa rừng; không người, không hàng rào, không biển tên, không chữ. Commons CC0 hay CC BY, hoặc ảnh NPS phạm vi công cộng. Thẻ vuông: thân cây giữa khung. Từ khoá tìm ảnh (EN): giant sequoia trunk looking up NPS
image.alt.en: A giant sequoia's red-brown trunk rising into green branches
image.alt.vi: Thân cây cự sam nâu đỏ vươn lên tán xanh
> (J vòng 2) `fact` đã bỏ số "mười cá voi xanh" (ước tính cũ ~1.900 tấn không chắc); còn ý "một trong những sinh vật lớn nhất", không số. Ghi chú số cũ giữ để tham khảo, không còn trong chữ: cây General Sherman ước tính khoảng một nghìn chín trăm tấn, cá voi xanh lớn nhất khoảng một trăm năm mươi tới một trăm tám mươi tấn.
> [CẦN KIỂM] Giữ ý "lớn nhất" và "gỗ làm từ khí các-bô-níc". Phần lớn khối lượng khô của gỗ là các-bon và ô-xi lấy từ khí các-bô-níc. Nguồn (chưa mở): National Park Service, Sequoia and Kings Canyon, "The General Sherman Tree"; NOAA Fisheries, "Blue whale". `fact` nối q6 (cây không ăn đất) và bài 8 (rừng giữ các-bon); không trùng chữ đoạn đọc. Bộ thẻ `green_planet` theo bài 1 của người A. Thẻ `common`. Alt EN chín từ ("red-brown" tính một).

## Ghi chú cho hoạ sĩ

- **Ảnh thật mới:** `read_p1` (nắng sớm trên đồng cỏ có sương), `read_p4` (thằn lằn phơi nắng trên đá), `read_p5` (cừu giữa hàng tấm pin mặt trời, không logo), `q1` (bờ hồ đá ngày nắng), `q6` (cây cổ thụ rễ nổi), thẻ thưởng `giant_sequoia`. Không CC BY-SA, không ảnh AI, không rawpixel; không người, không tay, không chữ, không logo.
- **Mẫu giấy cắt của bài (đề xuất tên trong kit chủ đề):**
  - `sunPlant`: cây non hứng nắng, có giọt nước ở rễ, hạt không khí quanh lá, hạt đường trong thân và quả (đoạn hai).
  - `caterpillarThink`: ba `think` khung tròn cùng con sâu, cùng chiếc lá (đất nâu; Mặt Trời; mây mưa).
  - `energyChain`: ba khung rời cây · sâu · chim bay (đoạn ba). Chim ngậm nhẹ con sâu, không máu, không xé.
  - `rabbitCards`: năm thẻ Chơi cùng nền đồng cỏ, cùng con thỏ nâu.
  - `whoMakesFood`: bốn lựa chọn q2 (cây xoài, nấm trên gỗ mục, dê trắng, bướm cam) và hình câu q2 (góc vườn).
  - `crocVerbs`: bốn thẻ q3 cùng con cá sấu (phơi nắng trên cát; nằm trong bóng râm; mõm nhô khỏi hố bùn; ngủ dưới nước lúc đêm) và hình câu q3 (bờ sông cát lúc Mặt Trời mọc, không con vật).
  - `sunStores`: bốn lựa chọn q4 (chuối, than, cuội, đinh sắt) và hình câu q4 (khay gỗ trống).
  - `batCave`: hình câu q5 và bốn lựa chọn cùng vòm hang.
- **Không vẽ** mũi tên, chữ, số, lửa, khói, ống khói, nhà máy. Ánh nắng là dải giấy mảnh vàng hoe, không đầu nhọn. Chuỗi năng lượng ở đoạn ba là ba khung rời, không nối.
- **Khung:** mọi ô `read_paragraph` 3:2; bốn thẻ q3 (`bank`) vuông 1:1; năm thẻ Chơi vuông 1:1.
- **Chuỗi cùng cảnh (luật khung 8):** ba `think` cùng sâu, cùng lá; năm thẻ Chơi cùng nền, cùng thỏ; bốn lựa chọn q2, q4 cùng khung tròn; bốn lựa chọn q5 cùng vòm hang.
- **Số hình cần làm:** ảnh thật mới sáu; hình giấy cắt mới khoảng ba mươi (đoạn hai, ba; ba `think`; năm thẻ Chơi; hình câu và bốn lựa chọn q2; hình câu và bốn thẻ q3; hình câu và bốn lựa chọn q4; hình câu và bốn lựa chọn q5; hình từ `run_out` 4:3 cùng cục than `q4_coal`). Mượn: w1 (bài 1 của người A `read_p2`), w2 (*Khí hậu* bài 2 `read_p2`).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, từ `renewable` | 2 |
| `read_p4` | đoạn bốn, câu hỏi mở (hiện) | 2 |
| `read_p5` | đoạn năm, từ `solar_panel` | 2 |
| `arrange_sun` | thẻ Chơi, từ `solar` | 2 |
| `q3_bask` | thẻ q3 (hiện), từ `bask` | 2 |
| `q4_coal` | lựa chọn q4 (hiện) | 1 |
| còn lại | một chỗ | 1 |

- Ảnh mượn: bài 1 của người A `read_p2` (giấy cắt rừng đầm lầy, than bùn, than); ở bài này một chỗ. *Khí hậu* bài 2 `read_p2` cũng là ảnh `q3_tropical` bài 3 của chủ đề đó; ở bài này một chỗ. Hình w1 (giấy cắt có vỉa than) và lựa chọn `q4_coal` (giấy cắt cục than) khác hình, khác câu hỏi; `q4_coal` không lộ đáp án w1 vì w1 hỏi nguồn năng lượng, không hỏi than là gì.
- Trong lượt, ảnh hiện: w1, w2 (mượn), `q1`, bốn lựa chọn q2, bốn thẻ q3, bốn lựa chọn q4, bốn lựa chọn q5, `q6`, `read_p4` (câu hỏi mở). Không ảnh nào hiện hai lần. `q4_coal` là lựa chọn ở q4; hình từ `run_out` là hình vẽ riêng cùng cục than, khung 4:3 (không phải thẻ của câu khác).

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` ×2 (w1 ôn `trai-dat-dang-nong-len/nhien-lieu-hoa-thach` của người A, w2 ôn `khi-hau-tren-trai-dat/vi-sao-xich-dao-nong`, đáp án Sai). Đọc: `read_passage` (năm đoạn, `stop.after: 2`, ba `think`, không `fact`, năm từ in đậm: `**bask**`, `**renewable**`, `**run out**`, `**solar**`, `**solar panels**{solar_panel}`), `word_list` (bốn core). Chơi: `arrange_board` `row` (năm ô, không ô mốc, không nhãn mũi tên). Không thí nghiệm. Quiz: `true_false` ×2 (q6 lời Na), `single_choice` ×2, `fill_blank_bank`, `multi_choice` (bốn lựa chọn, hai đúng). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `giant_sequoia` (common, bộ `green_planet`).
- **Lộ trình đề xuất cho `_topic.md`** (người A ghi): `05-nang-luong-tu-anh-nang`: `thinking_tool: causal_chain`, `play: arrange_board/row`, `q5: single_choice`, `q6: true_false`, `tier: 2`.
- **Bold cần máy xác nhận:** `**run out**` (cụm, key `run_out`); `**solar panels**{solar_panel}` (cụm số nhiều, key `solar_panel`) đứng ngay sau `**solar**` trong cùng câu.
- **Tham chiếu:** `misconception: plants_get_food_from_soil` (q6) → `_topic.md` (B thêm cuối mục Misconceptions). w1 trỏ bài 1 của người A: chạy `ids` sau bài 1–4 của người A.
- **`play_message_long`:** mọi `feedback`, `messages` đếm tay dưới bảy mươi tám ký tự EN, một trăm ký tự VI; dài nhất `arrange_sugar` (sáu mươi chín EN).
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 41 · 45 · 45 · 43 · 42 = 216; câu Dừng lại nghĩ sáu và chín từ; câu hỏi mở mười một; câu mẫu hai mươi lăm. Câu EN dài nhất mười lăm từ (đoạn năm, câu ba). Đoạn năm VI khoảng 268 ký tự, sát mức.
- **Giọng đọc:** VI không chữ số; nghe thử "cự sam", "phơi nắng", "tái tạo", "cạn kiệt". EN nghe thử "sequoia", "bask", "renewable".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** energy, absorb, bask, renewable, solar, panel, electricity, caterpillar, crocodile, mushroom, sequoia, coal, minerals, nectar.
