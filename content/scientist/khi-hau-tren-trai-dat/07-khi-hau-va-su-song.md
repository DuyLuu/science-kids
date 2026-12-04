---
id: fe13f449-c132-4702-a645-86a12ddc8988
topic: khi-hau-tren-trai-dat
slug: khi-hau-va-su-song
order: 7
stage: review
est_minutes: 13
sensitive: false
archived: false
ai_draft: true
thinking_tool: layer
---

## Tiêu đề
en: Climate shapes where things live
vi: Khí hậu quyết định nơi sống của sinh vật
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (bài 7).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-105, ngày 03/12/2026 (người B, soạn bài 5–7). Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can explain how warmth and rain decide what lives in a place.
vi: Em giải thích được hơi ấm và mưa quyết định những gì sống ở một nơi như thế nào.
> **Bài capstone** (`tier: 4`, `capstone: true` ở `_topic.md`): câu hỏi mở trả lời lại Câu hỏi lớn "Why are some places on Earth hot, cold, wet or dry?" và nối thêm sự sống. Nối **hai mạch** (R4 SK-081, Scientist ít nhất hai mạch): mạch khí hậu (nắng thẳng, nắng xiên bài 2; đới khí hậu và độ cao bài 3; mưa bài 4, 5; dòng hải lưu bài 6) và mạch sự sống (cây cần hơi ấm và nước, con vật cần cây). Chơi ráp hình lớn: năm tầng sự sống trên một ngọn núi cao gần xích đạo, thẻ lấy ý của bài 2 (lạnh dần như về phía cực), bài 3 (độ cao), bài 5 (khí bốc lên thành mây, mưa; trên tầng mây khô như sa mạc), bài này (mỗi khí hậu một kiểu sự sống).
> G4: Explorer *Những nơi sống trên Trái Đất* đã gọi tên rừng mưa, xa-van, sa mạc, Bắc Cực, Nam Cực và con vật ở đó (`rainforest`, `savanna`, `habitat` là từ core ở đó); Discoverer *Cây sống thế nào?* bài 9 dạy cây thích nghi nơi khô (`adapted`); Discoverer *Bảo vệ thiên nhiên* bài 1 có lưới thức ăn (`grassland`). Bài này không dạy lại tên nơi sống, con vật; giải thích **vì sao** mỗi nơi có kiểu sự sống đó, và điều mới: khu sinh học, sự sống đổi theo độ cao, khí hậu giống nhau thì sự sống giống nhau dù ở xa. `altitude` là từ core bài 3, ở đây dùng không in đậm.
> G5: ví dụ khắp thế giới (Công-gô, Xa-ha-ra, vùng lãnh nguyên, Ki-li-man-gia-rô, sa mạc châu Mỹ và châu Phi, Na-míp ở thẻ thưởng). Không thí nghiệm (chủ đề đã có bài 4, 6). Không nói khí hậu "đang thay đổi" (Scientist #9).

## Ý chính
1.en: Warmth and water decide which plants grow, and plants decide which animals live there.
1.vi: Hơi ấm và nước quyết định cây nào mọc được, rồi cây quyết định con vật nào sống ở đó.
2.en: On a tall mountain, life changes with height, like a trip towards a pole.
2.vi: Trên một ngọn núi cao, sự sống đổi theo độ cao, như khi đi về phía một cực.
3.en: Places with similar climates have similar life, even far apart.
3.vi: Những nơi có khí hậu giống nhau có sinh vật giống nhau, dù ở rất xa.
> Từ cụ thể tới trừu tượng: hơi ấm và nước quyết định cây, cây quyết định con vật → một ngọn núi gói cả các khí hậu từ xích đạo tới cực → quy luật chung "khí hậu giống thì sự sống giống". Câu EN mười lăm, mười bốn, mười từ.
> Ghép ý chính với **câu đầu** đoạn đọc (đếm tay, dev chạy `validate --key-points`): ý một ↔ đoạn một ("Warmth and water decide which plants can grow in a place.": warmth, water, decide, plant, grow); ý hai ↔ đoạn bốn ("Climbing a tall mountain is like a trip towards a pole.": tall, mountain, like, trip, towards, pole); ý ba ↔ đoạn năm ("Places with similar climates have similar life, even far apart.": trùng nguyên câu). Đoạn ba chung với ý một hai từ (plant, grow), ít hơn đoạn một; đoạn hai chung với ý một một từ (grow).

## Khởi động

> Ba câu, hai dạng (bài capstone ôn rộng như Scientist #2 bài 8, Scientist #3 bài 7): w1 `true_false` ôn bài 6 (dòng nóng chở hơi ấm; nền cho câu q5), w2 `single_choice` ôn bài 5 (vùng bóng mưa; nền cho đoạn bốn "mây hình thành khi khí bốc lên"), w3 `true_false` ôn bài 1 (khí hậu là kiểu thời tiết nhiều năm; nền cho Câu hỏi mở). DOK một. w1 Đúng, w3 Sai. Giãn cách: bài 6 khoảng một ngày, bài 5 khoảng hai ngày, bài 1 khoảng sáu ngày.

### w1
id: 5ceb2c39-40c8-4ed4-8363-78862d8afc1d
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: khi-hau-tren-trai-dat/dong-hai-luu
prompt.en: Warm ocean currents carry heat towards the poles.
prompt.vi: Dòng hải lưu nóng chở hơi ấm về phía hai cực.
image.brief: Dùng lại hình `read_p3` ở bài `khi-hau-tren-trai-dat/dong-hai-luu`.
image.alt.en: Snowy mountains beside open, unfrozen sea water
image.alt.vi: Núi phủ tuyết bên mặt biển không đóng băng
answer: true
hint.en: Think about the harbours in northern Norway.
hint.vi: Em nghĩ tới các cảng ở miền bắc Na Uy.
explanation_correct.en: Yes. Warm currents carry heat from the tropics towards the poles.
explanation_correct.vi: Đúng rồi. Dòng hải lưu nóng chở hơi ấm từ vùng nhiệt đới về phía hai cực.
explanation_wrong.en: It is true. A warm current keeps Norway's harbours free of ice.
explanation_wrong.vi: Câu này đúng. Một dòng hải lưu nóng giữ cho cảng Na Uy không đóng băng.
feedback_false.en: Warm water flows from the tropics towards the poles, bringing heat.
feedback_false.vi: Nước ấm chảy từ vùng nhiệt đới về phía hai cực, mang theo hơi ấm.

### w2
id: 2921207e-3e6c-46a5-9fa9-896bf9feb6d4
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: khi-hau-tren-trai-dat/sa-mac-hinh-thanh
prompt.en: What is a rain shadow?
prompt.vi: Vùng bóng mưa là gì?
image.brief: Dùng lại hình `arrange_rain` ở bài `khi-hau-tren-trai-dat/sa-mac-hinh-thanh`.
image.alt.en: Grey clouds raining on the mountain's sea side
image.alt.vi: Mây xám đổ mưa xuống sườn núi phía biển
hint.en: Think about the dry side of a mountain.
hint.vi: Em nghĩ tới phía khô của ngọn núi.
explanation_correct.en: Yes. A rain shadow is dry land behind a mountain.
explanation_correct.vi: Đúng rồi. Vùng bóng mưa là vùng đất khô phía sau núi.
explanation_wrong.en: A rain shadow is the dry land behind a mountain.
explanation_wrong.vi: Vùng bóng mưa là vùng đất khô ở phía sau núi.
> Bốn lựa chọn mượn bốn thẻ câu q1 bài 5 (cùng giấy cắt; khác bài nên không trùng lượt), mỗi mục trỏ một bước tới hình gốc. Đáp án đúng mượn thẻ Chơi `arrange_desert` bài 5 (không mượn `read_p2` bài 5 vì ảnh đó đã đủ ba chỗ dùng; `arrange_desert` thành ba chỗ). Hình câu hỏi mượn thẻ `arrange_rain` bài 5 (hai chỗ), app ẩn; `alt` không gọi tên đáp án.

#### option w2_rain_shadow
correct: true
label.en: Dry land behind a mountain
label.vi: Vùng đất khô phía sau núi
image.brief: Dùng lại hình `arrange_desert` ở bài `khi-hau-tren-trai-dat/sa-mac-hinh-thanh`.
image.alt.en: Dry, sandy land behind the mountain
image.alt.vi: Đất cát khô ở phía sau núi

#### option w2_glacier
correct: false
feedback.en: A slow river of ice is a glacier.
feedback.vi: Dòng băng trôi chậm là sông băng.
label.en: A slow river of ice
label.vi: Dòng băng trôi chậm
image.brief: Dùng lại hình `q1_glacier` ở bài `khi-hau-tren-trai-dat/sa-mac-hinh-thanh`.
image.alt.en: A river of ice between grey mountains
image.alt.vi: Dòng băng giữa hai sườn núi xám

#### option w2_valley
correct: false
feedback.en: Low land between hills is a valley.
feedback.vi: Vùng đất thấp giữa các đồi là thung lũng.
label.en: Low land between hills
label.vi: Vùng đất thấp giữa các đồi
image.brief: Dùng lại hình `q1_valley` ở bài `khi-hau-tren-trai-dat/sa-mac-hinh-thanh`.
image.alt.en: A green valley with a stream between hills
image.alt.vi: Thung lũng xanh có con suối giữa các đồi

#### option w2_canyon
correct: false
feedback.en: A deep gap cut by a river is a canyon.
feedback.vi: Khe sâu do sông khoét là hẻm núi.
label.en: A deep gap cut by a river
label.vi: Khe sâu do sông khoét
image.brief: Dùng lại hình `q1_canyon` ở bài `khi-hau-tren-trai-dat/sa-mac-hinh-thanh`.
image.alt.en: A deep, red canyon with a thin river below
image.alt.vi: Hẻm núi sâu màu đỏ, dòng sông mảnh dưới đáy

### w3
id: 2b737a82-9507-418c-9ff4-d4849716d529
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: khi-hau-tren-trai-dat/thoi-tiet-va-khi-hau
prompt.en: Climate means the weather on just one day.
prompt.vi: Khí hậu là thời tiết của chỉ một ngày.
image.brief: Dùng lại hình `arrange_today` ở bài `khi-hau-tren-trai-dat/thoi-tiet-va-khi-hau`.
image.alt.en: One sky square, sunny then cloudy
image.alt.vi: Một ô bầu trời, nắng rồi có mây
answer: false
hint.en: Think about how many years climate covers.
hint.vi: Em nghĩ xem khí hậu tính trong bao nhiêu năm.
explanation_correct.en: Right. Climate is the usual weather of a place over many years.
explanation_correct.vi: Đúng vậy. Khí hậu là kiểu thời tiết quen thuộc của một nơi qua nhiều năm.
explanation_wrong.en: It is false. One day is weather. Climate is the pattern over many years.
explanation_wrong.vi: Câu này sai. Một ngày là thời tiết. Khí hậu là kiểu thời tiết qua nhiều năm.
feedback_true.en: One day is just weather. Climate is the usual weather over about thirty years.
feedback_true.vi: Một ngày chỉ là thời tiết. Khí hậu là kiểu thời tiết quen thuộc trong khoảng ba mươi năm.
> Đáp án Sai: `explanation_correct` đứng một mình (thẻ ôn). Ôn ý sai `weather_equals_climate` của bài 1 bằng câu khác lời Na. Chữ "about thirty years" theo `correction` của key đó (người A). Hình mượn thẻ Chơi `arrange_today` bài 1 (người A đổi khoá hình thì sửa ở đây).

## Đọc

> Năm đoạn, hai trăm mười sáu từ EN (đếm tay 03/12: ba mươi chín, bốn mươi ba, bốn mươi mốt, bốn mươi chín, bốn mươi tư), mỗi câu tối đa mười bốn từ. Ký tự EN (bỏ `**`, `{key}`, đếm tay): khoảng 218 · 220 · 216 · 276 · 270, dài nhất đoạn bốn khoảng hai trăm bảy mươi sáu. VI khoảng 216 · 233 · 227 · 264 · 266, dài nhất đoạn năm khoảng hai trăm sáu mươi sáu. Dưới mức soạn 290 / 270 (đoạn bốn, năm sát mức; máy đếm lại).
> Mạch: hơi ấm và nước quyết định cây, cây quyết định con vật; khu sinh học → nóng và mưa quanh năm thì rừng mưa, nóng mà khô thì Xa-ha-ra → lạnh thì rừng lá kim, lãnh nguyên → leo núi cao gần xích đạo như đi về phía cực: đồng cỏ, rừng mây mù, sa mạc đá, băng → khí hậu giống nhau thì sự sống giống nhau dù ở xa (xương rồng châu Mỹ và cây đại kích châu Phi).
> Dừng lại nghĩ sau đoạn ba: leo lên núi cao gần xích đạo thì không khí thế nào; đoạn bốn trả lời (ôn bài 3). Không chấm (D6).
> Từ in đậm: biome (đoạn một), conifer, tundra (đoạn ba), cloud forest (đoạn bốn).
> Hình: ba ảnh thật (rừng mưa Công-gô; lãnh nguyên mùa hè; hình ghép xương rồng châu Mỹ và cây đại kích châu Phi) và hai sơ đồ giấy cắt (nắng mưa, cây, con vật; ngọn núi năm tầng sự sống).

### read
id: ccec6b55-26a9-4678-af72-a827991217a6
type: read_passage
version: 1
stop.after: 3
stop.question.en: You climb a tall mountain near the equator. What happens to the air?
stop.question.vi: Em leo lên một ngọn núi cao gần xích đạo. Không khí sẽ thế nào?

#### paragraph read_p1
text.en: Warmth and water decide which plants can grow in a place. Plants then decide which animals can live there, because animals need food and shelter. A large area with its own climate, plants and animals is called a **biome**.
text.vi: Hơi ấm và nước quyết định loại cây nào mọc được ở một nơi. Rồi cây quyết định con vật nào sống được ở đó, vì con vật cần thức ăn và chỗ ở. Một vùng rộng có khí hậu, cây cối và con vật riêng gọi là một khu sinh học.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), mẫu `lifeLadder` khung ngang: trên cùng là Mặt Trời vàng và một đám mây xám có vài vệt mưa; giữa là cỏ và vài cây bụi xanh; dưới là một con linh dương nâu đang gặm cỏ và, xa hơn một chút, một con báo vàng đang nằm nghỉ trong bóng cây (không săn, không máu). Không mũi tên, không chữ, không số, không người, không nhà. Từ khoá tìm ảnh (EN): sun rain plants grazing antelope big cat illustration
image.alt.en: Sun and rain over plants, with animals that need them
image.alt.vi: Nắng và mưa trên cây cối, cùng những con vật cần cây
> [CẦN KIỂM] Khu sinh học (biome) là vùng lớn có khí hậu và kiểu thực vật, động vật đặc trưng; nhiệt độ và lượng mưa là hai yếu tố chính quyết định kiểu thực vật. Nguồn (chưa mở): National Geographic Education, "Biome" (chỉ đọc đối chiếu); NASA Earth Observatory, "Mission: Biomes"; Encyclopaedia Britannica, "Biome". Thuật ngữ VI "khu sinh học" theo sách Sinh học phổ thông ("khu sinh học", "biôm"); người duyệt chốt. Ý "con vật cần cây" nối Discoverer *Bảo vệ thiên nhiên* bài 1 (lưới thức ăn), không dạy lại.

#### paragraph read_p2
text.en: In hot places with rain all year, like the Congo, rainforests grow. They hold more kinds of life than anywhere else on land. The Sahara is hot too, but it gets little rain. Only a few tough plants and animals live there.
text.vi: Ở nơi nóng và mưa quanh năm, như vùng Công-gô, rừng mưa nhiệt đới mọc lên. Ở đó có nhiều loài sinh vật hơn mọi nơi khác trên đất liền. Xa-ha-ra cũng nóng, nhưng có rất ít mưa. Chỉ vài loài cây và con vật thật dẻo dai sống được ở đó.
image.brief: [ảnh] Bên trong một khu rừng mưa nhiệt đới ở lưu vực Công-gô (châu Phi): thân cây cao, dây leo, lá xanh nhiều tầng, ánh sáng lọt qua tán. Commons CC0 hay CC BY (không CC BY-SA); không người, không đường, không nhà, không chữ. **Khác** ảnh rừng mưa của bài 1 (`read_p3`, mây mù phủ đồi rừng nhìn từ xa) và thẻ thưởng `amazon_rainforest` bài 2. Từ khoá tìm ảnh (EN): Congo rainforest interior tall trees vines
image.alt.en: Tall trees, vines and layers of green leaves
image.alt.vi: Cây cao, dây leo và nhiều tầng lá xanh
> [CẦN KIỂM] (1) Rừng mưa nhiệt đới phủ một phần nhỏ đất liền nhưng là nơi sống của hơn một nửa số loài cây và con vật trên cạn. (2) Xa-ha-ra nóng, mưa rất ít, ít loài sinh sống. Nguồn (chưa mở): NASA Earth Observatory, "Tropical rainforest" (Mission: Biomes); WWF, "Congo Basin"; Encyclopaedia Britannica, "Sahara". Đoạn này bác ý sai `heat_alone_decides` (câu q6).

#### paragraph read_p3
text.en: Where it is cold for most of the year, fewer plants grow. **Conifer** forests of pine and spruce cover huge cold lands. Closer to the poles, it is too cold for trees. Only moss, grass and small bushes grow on the **tundra**.
text.vi: Ở nơi lạnh gần như quanh năm, ít loài cây mọc được hơn. Rừng lá kim gồm thông và vân sam phủ những vùng đất lạnh rộng lớn. Gần hai cực hơn nữa, trời quá lạnh để cây gỗ mọc. Trên vùng lãnh nguyên chỉ có rêu, cỏ và bụi cây thấp.
image.brief: [ảnh] Lãnh nguyên Bắc Cực mùa hè (A-lát-xca hay Ca-na-đa): mặt đất thấp phủ rêu, cỏ, bụi cây lùn xanh, đỏ, vàng, không có cây gỗ, núi thấp ở xa, trời rộng. Ảnh U.S. Fish and Wildlife Service, NPS hay NOAA (phạm vi công cộng; đọc dòng credit), hay Commons CC0, CC BY. Không người, không con vật làm chủ thể, không đường, không chữ. Từ khoá tìm ảnh (EN): Arctic tundra summer Alaska USFWS
image.alt.en: Low, mossy ground with no trees, under a wide sky
image.alt.vi: Mặt đất thấp phủ rêu, không cây gỗ, dưới trời rộng
> [CẦN KIỂM] (1) Rừng lá kim phương bắc (taiga) là khu sinh học trên cạn lớn nhất, gồm thông, vân sam, linh sam. (2) Lãnh nguyên: quá lạnh, mùa sinh trưởng quá ngắn cho cây gỗ; đất đóng băng vĩnh cửu bên dưới; chỉ rêu, địa y, cỏ, bụi lùn. Nguồn (chưa mở): NASA Earth Observatory, "Taiga", "Tundra" (Mission: Biomes); U.S. Fish and Wildlife Service, "Arctic National Wildlife Refuge: Tundra". Thuật ngữ VI "lãnh nguyên" (có sách gọi "đài nguyên"), "rừng lá kim"; người duyệt chốt.

#### think read_think_colder
label.en: It gets colder
label.vi: Không khí lạnh dần
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung tròn: sườn một ngọn núi, chân núi xanh lá ấm, càng lên cao màu càng nhạt sang xanh xám, đỉnh có tuyết trắng. Ba lựa chọn Dừng lại nghĩ cùng khung tròn, cùng dáng núi. Không mũi tên, không chữ, không nhiệt kế. Từ khoá tìm ảnh (EN): mountain slope colder towards snowy top illustration
image.alt.en: A slope turning green to grey, snow on top
image.alt.vi: Sườn núi đổi từ xanh sang xám, đỉnh có tuyết
> Hình này là đáp án đúng; vẽ khác `read_p4` (ngọn núi năm tầng) và thẻ Chơi.

#### think read_think_hotter
label.en: It gets hotter
label.vi: Không khí nóng dần
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn, cùng dáng núi: càng lên cao màu càng vàng cam, đỉnh núi ánh đỏ nóng, không tuyết. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mountain slope hotter towards top illustration
image.alt.en: A slope turning orange, the top glowing hot
image.alt.vi: Sườn núi chuyển cam, đỉnh núi ánh nóng

#### think read_think_same
label.en: It stays just the same
label.vi: Không khí vẫn như cũ
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn, cùng dáng núi: cả ngọn núi một màu xanh lá đều từ chân tới đỉnh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): evenly green mountain illustration
image.alt.en: A mountain the same green from bottom to top
image.alt.vi: Ngọn núi một màu xanh từ chân tới đỉnh
> Ba hình là kết quả, không chấm; đoạn bốn trả lời. Câu hỏi hai câu, chín và sáu từ; lựa chọn dài nhất bốn từ.

#### paragraph read_p4
text.en: Climbing a tall mountain is like a trip towards a pole. Air gets colder as altitude rises. On Kilimanjaro, near the equator, the hot, dry foot has grassland. Higher up, clouds form, and a misty **cloud forest** grows. Above the clouds lies cold, dry, rocky desert. The top is icy.
text.vi: Leo một ngọn núi cao giống như đi về phía một cực. Càng lên cao, trời càng lạnh. Trên núi Ki-li-man-gia-rô gần xích đạo, chân núi nóng, khô, có đồng cỏ. Lên cao hơn, mây hình thành và rừng mây mù mọc lên. Trên tầng mây là sa mạc đá lạnh và khô. Đỉnh núi phủ băng.
image.brief: [hình vẽ] Giấy cắt style E (SK-105), mẫu `lifeMountain` khung ngang (ngọn núi giữa khung, dáng núi lửa rộng chân, không phải hình ảnh thật của một ngọn núi): năm dải từ chân lên đỉnh, ranh giới mềm: đồng cỏ vàng có vài cây ô thấp tán dẹt ở chân; rừng xanh đậm có dải mây trắng vắt ngang; dải bụi thấp xanh xám có vài cây khổng lồ thân cột (cây cúc bạc khổng lồ, dáng như cây nến xanh); dải đá nâu xám trơ, lác đác vài khóm cỏ; đỉnh trắng băng tuyết. Trời xanh. Không mũi tên, không chữ, không số, không người, không con vật, không đường. Từ khoá tìm ảnh (EN): mountain vegetation zones Kilimanjaro illustration
image.alt.en: A mountain with grassland, cloud forest, bushes, rock and ice
image.alt.vi: Ngọn núi có đồng cỏ, rừng mây mù, bụi cây, đá và băng
> [CẦN KIỂM] (1) Càng lên cao không khí càng lạnh (trung bình khoảng sáu độ rưỡi mỗi một nghìn mét; số ở `_topic.md` key `same_latitude_same_climate`). (2) Các đai trên Ki-li-man-gia-rô (khoảng ba độ vĩ nam): đồng cỏ, ruộng ở chân (khoảng tám trăm tới một nghìn tám trăm mét), rừng núi mưa nhiều nhất (khoảng một nghìn tám trăm tới hai nghìn tám trăm mét), đai thạch nam và đầm lầy cao có cây cúc bạc khổng lồ (khoảng hai nghìn tám trăm tới bốn nghìn mét), sa mạc núi cao (khoảng bốn nghìn tới năm nghìn mét), đỉnh băng giá (trên năm nghìn mét). Nguồn (chưa mở): Tanzania National Parks, "Kilimanjaro National Park: vegetation zones"; UNESCO World Heritage, "Kilimanjaro National Park"; NASA Earth Observatory, "Kilimanjaro". Chữ cho trẻ không nêu số mét; không nói băng trên đỉnh đang tan (Scientist #9). Ruộng ở chân núi không nhắc (G1: không xoay quanh người). Bài 3 (người A) có thẻ thưởng `kilimanjaro`: đoạn này dùng tên núi như ví dụ, không dùng ảnh thật của núi (hình là giấy cắt), không trùng `fact` thẻ đó.

#### paragraph read_p5
text.en: Places with similar climates have similar life, even far apart. American deserts have cactuses. African deserts have other plants that look almost the same. Both have fat, spiny stems that store water. They are not close relatives. The same dry climate shaped them both.
text.vi: Những nơi có khí hậu giống nhau có sinh vật giống nhau, dù ở rất xa. Sa mạc châu Mỹ có cây xương rồng. Sa mạc châu Phi có loài cây khác trông gần y hệt. Cả hai đều có thân mập, có gai, trữ nước. Chúng không phải họ hàng gần. Cùng khí hậu khô đã làm chúng giống nhau.
image.brief: [ảnh ghép] Hai ảnh đặt cạnh nhau (trái phải, vì hai cây thân cột cao, xếp trên dưới thì cây quá nhỏ), cùng chiều cao, cùng kiểu khung cảnh khô: trái là một cây xương rồng thân cột nhiều nhánh ở sa mạc châu Mỹ (ví dụ xương rồng ống đàn ở Arizona, NPS, phạm vi công cộng); phải là một cây đại kích thân cột nhiều nhánh có gai ở châu Phi (ví dụ *Euphorbia ingens* hay *Euphorbia candelabrum*), Commons CC0 hay CC BY. Hai cây trông gần giống nhau. Không người, không nhà, không chữ, không biển tên. **Khác** ảnh sa-gu-a-rô của Discoverer *Cây sống thế nào?* bài 9. Từ khoá tìm ảnh (EN): organ pipe cactus NPS; Euphorbia ingens candelabra tree Africa
image.alt.en: An American cactus beside a look-alike African plant
image.alt.vi: Xương rồng châu Mỹ bên cạnh cây châu Phi trông giống hệt
> [CẦN KIỂM] Tiến hoá hội tụ: họ Xương rồng (Cactaceae, gần như chỉ ở châu Mỹ) và nhiều loài đại kích (*Euphorbia*, châu Phi) không họ hàng gần nhưng cùng có thân mọng nước, có gai, lá tiêu giảm vì cùng sống nơi khô nóng. Nguồn (chưa mở): Royal Botanic Gardens Kew, "Cacti and succulents: convergent evolution"; Encyclopaedia Britannica, "Convergent evolution", "Euphorbia". Chữ cho trẻ không dùng từ "tiến hoá" (để Scientist *Di truyền và thích nghi*); câu "The same dry climate shaped them both" nói kết quả, không nói cơ chế. Thuật ngữ VI "cây đại kích" chỉ ở ghi chú, chữ cho trẻ nói "loài cây khác".

### new_words
id: 5c71c2aa-607b-40cb-9fc3-ae4da3aa86a3
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: biome, conifer, tundra, cloud_forest

## Chơi

> **Ráp hình lớn của chủ đề** `arrange_board` / `stack` (khớp `thinking_tool: layer`): năm tầng sự sống trên một ngọn núi cao gần xích đạo, từ đỉnh xuống chân. Năm tầng, **không ô mốc**, bé đặt cả năm thẻ: băng tuyết trên đỉnh → đá trơ lạnh, khô → bụi thấp và cây khổng lồ, mát và nhiều sương → rừng mây mù, mưa nhiều nhất → đồng cỏ nóng, mùa khô dài ở chân. Không nhãn tầng; có hình nền (năm dải nhạt cùng màu, không lộ thứ tự). Chế độ `check_all`.
> Bậc 4 (`_topic.md` Lộ trình, capstone; bảng SK-081 Scientist bậc 4 "ráp hình lớn"): mỗi thẻ cần ý của một bài trước: lạnh dần khi lên cao, như về phía cực (bài 2, 3), khí bốc lên thành mây và mưa ở sườn, trên tầng mây khô (bài 5), mỗi khí hậu một kiểu cây (bài này). Hai cặp phải suy: đồng cỏ ở **dưới** rừng (chân núi nóng hơn nhưng khô hơn, mây hình thành cao hơn); đá trơ ở **trên** bụi thấp (lạnh hơn và trên tầng mây). Năm thẻ bé đặt nằm trong `arrange_card_count` (bốn tới sáu).
> Khác `stack` bài 3 (theo vĩ độ, không liền kề) và khác khung dự kiến của người A ("rừng mưa nhiệt đới ở chân núi"): theo đúng Ki-li-man-gia-rô, chân núi là đồng cỏ khô, rừng ở đai mây; điều này nối bài 5 (xem dòng `[CẦN KIỂM]` đoạn bốn). Năm thẻ vuông giấy cắt cùng mẫu `lifeMountain` (một kiểu hình), mỗi thẻ phóng một tầng. Không trùng câu Quiz: q4 hỏi điều đúng khi leo núi (không xếp tầng), q5 áp cả chủ đề vào một bờ biển mới.

### arrange
id: d3cac995-eebe-40ee-b635-fc0664f410fe
type: arrange_board
version: 1
layout: stack
prompt.en: Climb a tall mountain near the equator. Stack its life zones from top to bottom.
prompt.vi: Em leo một ngọn núi cao gần xích đạo. Xếp các tầng sự sống từ đỉnh xuống chân núi nhé.
background_image.brief: [hình vẽ] Nền giấy cắt style E (SK-105), khung 5:6: dáng một ngọn núi cao rộng chân (cùng dáng `lifeMountain`) trên nền trời xanh nhạt, thân núi chia năm dải ngang **cùng một màu kem nhạt**, chỉ khác nhau bằng đường ranh mềm (không lộ thứ tự); không cây, không mây, không băng. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): mountain silhouette five blank bands background
background_image.alt.en: A tall mountain split into five pale bands
background_image.alt.vi: Ngọn núi cao chia thành năm dải nhạt
messages.start.en: The top of the mountain is the coldest place. What is up there?
messages.start.vi: Đỉnh núi là nơi lạnh nhất. Trên đó có gì?
messages.done.en: Yes! Ice, bare rock, low bushes, cloud forest, then grassland at the foot.
messages.done.vi: Đúng rồi! Băng, đá trơ, bụi thấp, rừng mây mù, rồi đồng cỏ ở chân núi.

#### slot arrange_s1
answer: arrange_ice

#### slot arrange_s2
answer: arrange_rock

#### slot arrange_s3
answer: arrange_bushes

#### slot arrange_s4
answer: arrange_cloud

#### slot arrange_s5
answer: arrange_grass

#### card arrange_cloud
label.en: Cloud forest: warm, with the most rain
label.vi: Rừng mây mù: ấm, mưa nhiều nhất
image.brief: [hình vẽ] Giấy cắt style E (SK-105), thẻ vuông mẫu `lifeMountain`: phóng vào đai rừng xanh đậm, cây cao phủ rêu, dải mây trắng vắt ngang tán, vài vệt mưa. Năm thẻ cùng bộ màu, cùng kiểu giấy cắt, mỗi thẻ một tầng. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): misty montane cloud forest illustration
image.alt.en: Mossy green trees wrapped in white cloud
image.alt.vi: Cây xanh phủ rêu chìm trong mây trắng
feedback.en: Rising air makes clouds partway up. So the most rain falls on the middle slopes.
feedback.vi: Khí bốc lên tạo mây ở lưng chừng núi. Vì thế mưa nhiều nhất ở sườn giữa.

#### card arrange_ice
label.en: Ice and snow: too cold for plants
label.vi: Băng tuyết: quá lạnh cho cây cối
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng thẻ: phóng vào đỉnh núi trắng băng tuyết, trời xanh sẫm, không cây. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): icy snowy mountain summit illustration
image.alt.en: A white, icy summit under a dark blue sky
image.alt.vi: Đỉnh núi trắng băng dưới trời xanh sẫm
feedback.en: This is the coldest band. On a mountain, where is it coldest?
feedback.vi: Đây là dải lạnh nhất. Trên núi, chỗ nào lạnh nhất?

#### card arrange_grass
label.en: Grassland: hot, with a long dry season
label.vi: Đồng cỏ: nóng, có mùa khô dài
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng thẻ: phóng vào chân núi, cỏ vàng khô, vài cây ô thấp tán dẹt, trời nắng không mây. Không mũi tên, không chữ, không con vật. Từ khoá tìm ảnh (EN): dry savanna grassland acacia illustration
image.alt.en: Dry golden grass and flat-topped trees in sunshine
image.alt.vi: Cỏ vàng khô và cây tán dẹt dưới nắng
feedback.en: This is the hottest band. But clouds form higher up, so it is drier here.
feedback.vi: Đây là dải nóng nhất. Nhưng mây hình thành ở cao hơn, nên ở đây khô hơn.

#### card arrange_rock
label.en: Bare rock: cold, dry, with very few plants
label.vi: Đá trơ: lạnh, khô, rất ít cây
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng thẻ: phóng vào dải đá nâu xám trơ trụi, lác đác vài khóm cỏ nhỏ, trời trong, mây trắng ở phía dưới khung. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): alpine desert bare rock above clouds illustration
image.alt.en: Bare grey rock above the clouds, with tiny tufts
image.alt.vi: Đá xám trơ trên tầng mây, lác đác khóm cỏ nhỏ
feedback.en: Above the clouds, the air is cold and dry. It is just below the icy top.
feedback.vi: Trên tầng mây, không khí lạnh và khô. Dải này ở ngay dưới đỉnh băng.

#### card arrange_bushes
label.en: Low bushes and giant plants: cool and misty
label.vi: Bụi thấp và cây khổng lồ: mát, nhiều sương
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng thẻ: phóng vào dải bụi thấp xanh xám, có hai ba cây khổng lồ thân cột (cây cúc bạc khổng lồ, dáng như cây nến xanh), sương mù mỏng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): giant groundsel heath moorland mist illustration
image.alt.en: Low bushes and tall, candle-shaped plants in mist
image.alt.vi: Bụi thấp và cây cao hình cây nến trong sương
feedback.en: It is cooler than the forest, but not as bare as the rock above.
feedback.vi: Ở đây mát hơn rừng, nhưng chưa trơ trụi như dải đá phía trên.
> Thẻ trong file không theo thứ tự đúng. `feedback` nói điều so với tầng bên cạnh, không nói ô số mấy. `prompt` mười lăm từ (hai câu, sáu và chín), `start` mười ba từ (hai câu), `done` mười hai từ; `feedback` dài nhất mười lăm từ (hai câu, `arrange_cloud`, `arrange_grass`).
> [CẦN KIỂM] Đai thạch nam, đầm lầy cao (heath and moorland) của Ki-li-man-gia-rô có cây cúc bạc khổng lồ (*Dendrosenecio kilimanjari*) và cây lô-bê-li-a khổng lồ; nguồn như đoạn bốn. Chữ cho trẻ nói "giant plants", không nêu tên loài.

## Quiz

> Hình tư duy: layer (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Năm format: `true_false` (q1; q6 lời Na), `fill_blank_bank` (q2, câu Từ mới), `order_sequence` (q3), `multi_choice` (q4, năm lựa chọn, **một** đáp án đúng), `single_choice` bốn lựa chọn (q5). Một câu misconception: q6 `heat_alone_decides` (thêm vào `_topic.md`).
> Dãy format tf · fbb · os · mc · sc · tf, khác bài 6 (sc · fbb · tf · mc · sc · tf). Trùng ba câu đầu với bài 1 (tf · fbb · os) nhưng khác cả dãy và không liền kề.
> Câu q5 (DOK 3) là câu capstone: ghép bài 2, 3 (vùng nhiệt đới ấm), bài 6 (dòng lạnh làm không khí khô), bài 5 (sa mạc là nơi thiếu mưa) và bài này (ít nước thì ít cây). Kiểu hình: q1, q6 một hình; q2 toàn ảnh chụp; q3, q4, q5 toàn giấy cắt.

### q1
id: 862d1347-e856-4b7c-8593-9106bc81dfa2
format: true_false
version: 1
dok: 1
prompt.en: Warmth and water decide which plants can grow in a place.
prompt.vi: Hơi ấm và nước quyết định cây nào mọc được ở một nơi.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: Sun and rain over plants, with animals that need them
image.alt.vi: Nắng và mưa trên cây cối, cùng những con vật cần cây
answer: true
hint.en: Think about what a plant needs to grow.
hint.vi: Em nghĩ xem cây cần gì để lớn.
explanation_correct.en: Yes. The right warmth and enough water decide which plants can grow.
explanation_correct.vi: Đúng rồi. Hơi ấm vừa đủ và đủ nước quyết định cây nào mọc được.
explanation_wrong.en: It is true. Plants need the right warmth and enough water.
explanation_wrong.vi: Câu này đúng. Cây cần hơi ấm vừa đủ và đủ nước.
feedback_false.en: Warmth and water are what a climate gives plants. They decide what grows.
feedback_false.vi: Hơi ấm và nước là thứ khí hậu mang tới cho cây. Chúng quyết định cây nào mọc được.

### q2
id: 62d4580b-6325-4101-8d47-ef10df5a17c2
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_think_colder`.
image.alt.en: A slope turning green to grey, snow on top
image.alt.vi: Sườn núi đổi từ xanh sang xám, đỉnh có tuyết
sentence.en: In northern Canada, the ground stays frozen deep down. Only moss and low bushes grow. This treeless land is called {1}.
sentence.vi: Ở miền bắc Ca-na-đa, đất đóng băng tới tận sâu. Chỉ rêu và bụi thấp mọc được. Vùng đất không cây gỗ này gọi là {1}.
answers: q2_tundra
hint.en: Think about the new word for cold land with no trees.
hint.vi: Em nghĩ tới từ mới chỉ vùng đất lạnh không có cây gỗ.
explanation_correct.en: Yes. Cold, treeless land with moss and low bushes is tundra.
explanation_correct.vi: Đúng rồi. Vùng đất lạnh không cây gỗ, có rêu và bụi thấp là lãnh nguyên.
explanation_wrong.en: The word is tundra. It is too cold there for trees.
explanation_wrong.vi: Từ cần điền là lãnh nguyên. Ở đó quá lạnh cho cây gỗ.
> Câu Từ mới (SK-047), DOK 2: ô trống là từ core `tundra`, đặt vào nơi mới (miền bắc Ca-na-đa, đất đóng băng; đoạn ba chỉ nói "gần hai cực"). Câu không chứa gốc "tundra". Bốn thẻ danh từ không mạo từ ("called {1}"). `cloud_forest` là bẫy (từ cùng bài, nhưng có cây). Bốn thẻ ảnh chụp. Ba câu, mười, sáu, sáu từ. Hình câu hỏi app ẩn (`read_think_colder` không hiện trong lượt).
> [CẦN KIỂM] Miền bắc Ca-na-đa có lãnh nguyên trên đất đóng băng vĩnh cửu. Nguồn: như đoạn ba; Natural Resources Canada, "Permafrost".

#### bank q2_tundra
label.en: tundra
label.vi: lãnh nguyên
image.brief: Dùng lại hình `read_p3`.
image.alt.en: Low, mossy ground with no trees, under a wide sky
image.alt.vi: Mặt đất thấp phủ rêu, không cây gỗ, dưới trời rộng

#### bank q2_savanna
label.en: savanna
label.vi: xa-van
feedback.en: A savanna is a hot grassland with a long dry season.
feedback.vi: Xa-van là đồng cỏ nóng có mùa khô dài.
image.brief: [ảnh] Đồng cỏ xa-van châu Phi mùa khô: cỏ vàng, vài cây keo tán dẹt, trời xanh (ví dụ Serengeti hay Masai Mara). Commons CC0 hay CC BY; không người, không xe, không con vật làm chủ thể, không chữ. Khác ảnh xa-van của Explorer *Những nơi sống trên Trái Đất* bài 6. Từ khoá tìm ảnh (EN): African savanna dry season acacia trees
image.alt.en: Golden grass and flat-topped trees under a blue sky
image.alt.vi: Cỏ vàng và cây tán dẹt dưới trời xanh

#### bank q2_rainforest
label.en: rainforest
label.vi: rừng mưa
feedback.en: A rainforest is hot and wet, full of tall trees.
feedback.vi: Rừng mưa nóng và ẩm, đầy cây cao.
image.brief: [ảnh] Tán rừng mưa nhiệt đới xanh rậm nhìn từ trên đồi hay từ trên cao, có sương mỏng; Commons CC0 hay CC BY; không người, không đường, không chữ. **Khác** ảnh `read_p2` (bên trong rừng Công-gô), khác ảnh rừng mưa bài 1 (`read_p3`) và thẻ `amazon_rainforest` bài 2. Từ khoá tìm ảnh (EN): tropical rainforest canopy from above
image.alt.en: A thick green forest canopy seen from above
image.alt.vi: Tán rừng xanh rậm nhìn từ trên cao

#### bank q2_cloud_forest
label.en: cloud forest
label.vi: rừng mây mù
feedback.en: A cloud forest has tall trees. This land has none.
feedback.vi: Rừng mây mù có cây cao. Vùng đất này không có cây gỗ nào.
image.brief: [ảnh] Rừng mây mù trên núi nhiệt đới: cây phủ rêu và dương xỉ, sương mù trắng lơ lửng giữa thân cây (ví dụ Monteverde, Cô-xta Ri-ca, hay rừng núi châu Phi). Commons CC0 hay CC BY; không người, không cầu treo, không đường, không chữ. Từ khoá tìm ảnh (EN): cloud forest moss mist trees
image.alt.en: Mossy trees standing in thick white mist
image.alt.vi: Cây phủ rêu đứng trong sương mù trắng dày

### q3
id: ebef7ae3-2f1b-4777-aa4b-b3fcabe6853f
format: order_sequence
version: 1
dok: 2
prompt.en: How does climate decide which animals live in a place? Put it in order.
prompt.vi: Khí hậu quyết định con vật nào sống ở một nơi như thế nào? Em xếp theo thứ tự nhé.
image.brief: Dùng lại hình `arrange_grass`.
image.alt.en: Dry golden grass and flat-topped trees in sunshine
image.alt.vi: Cỏ vàng khô và cây tán dẹt dưới nắng
answer: q3_climate, q3_plants, q3_grazers, q3_hunters
hint.en: Think about what each living thing needs to eat.
hint.vi: Em nghĩ xem mỗi sinh vật cần ăn gì.
explanation_correct.en: Yes. Climate brings warmth and rain, plants grow, then animals follow the food.
explanation_correct.vi: Đúng rồi. Khí hậu mang hơi ấm và mưa, cây mọc lên, rồi con vật theo thức ăn tới.
explanation_wrong.en: First warmth and rain, then plants, then plant-eaters, then hunters.
explanation_wrong.vi: Trước là hơi ấm và mưa, rồi cây, rồi con vật ăn cây, rồi con vật săn mồi.
> DOK 2: áp đoạn một vào một chuỗi mới. Bốn thẻ giấy cắt vuông (khung `order_item` 1:1) cùng một đồng cỏ, mỗi thẻ thêm một thứ: đất trống có mây mưa và nắng → cỏ, cây bụi mọc lên → linh dương gặm cỏ → báo nằm rình xa xa (không săn, không máu). Thẻ trong file theo thứ tự đúng ở dòng `answer`; app xáo. Hình câu hỏi app ẩn.

#### item q3_climate
label.en: Warmth and rain arrive
label.vi: Hơi ấm và mưa tới
image.brief: [hình vẽ] Giấy cắt style E (SK-105), thẻ vuông mẫu `lifeLadder`: một vùng đất nâu trống, Mặt Trời vàng và một đám mây có vài vệt mưa phía trên. Bốn thẻ cùng vùng đất, cùng góc nhìn, mỗi thẻ thêm một thứ. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): bare land sun and rain cloud illustration
image.alt.en: Bare ground under the Sun and a rain cloud
image.alt.vi: Đất trống dưới Mặt Trời và mây mưa

#### item q3_plants
label.en: Plants that suit it grow
label.vi: Cây hợp với khí hậu đó mọc lên
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng thẻ: cỏ xanh và vài cây bụi đã mọc trên vùng đất, Mặt Trời và mây nhỏ hơn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): grass and bushes growing illustration
image.alt.en: Green grass and bushes covering the ground
image.alt.vi: Cỏ xanh và bụi cây phủ mặt đất

#### item q3_grazers
label.en: Plant-eaters come to eat the plants
label.vi: Con vật ăn cây tới ăn cây
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng thẻ: hai con linh dương nâu đang gặm cỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): antelopes grazing grassland illustration
image.alt.en: Two antelopes grazing on the grass
image.alt.vi: Hai con linh dương đang gặm cỏ

#### item q3_hunters
label.en: Hunters come to catch the plant-eaters
label.vi: Con vật săn mồi tới bắt con vật ăn cây
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng thẻ: linh dương gặm cỏ, xa xa một con báo vàng nằm rình trong cỏ cao (không vồ, không máu). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): big cat watching antelopes from grass illustration
image.alt.en: A big cat watching the antelopes from the grass
image.alt.vi: Con báo rình đàn linh dương từ bãi cỏ

### q4
id: c20a10b5-b2d6-4fef-9027-fa236d58befa
format: multi_choice
version: 1
dok: 2
prompt.en: You climb a tall mountain near the equator. Which of these is true?
prompt.vi: Em leo một ngọn núi cao gần xích đạo. Điều nào dưới đây là đúng?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A mountain with grassland, cloud forest, bushes, rock and ice
image.alt.vi: Ngọn núi có đồng cỏ, rừng mây mù, bụi cây, đá và băng
hint.en: Think about the air getting colder, and where the clouds form.
hint.vi: Em nghĩ tới không khí lạnh dần, và chỗ mây hình thành.
explanation_correct.en: Yes. As the air gets colder, the plants change band by band.
explanation_correct.vi: Đúng rồi. Không khí lạnh dần nên cây cối đổi theo từng dải.
explanation_wrong.en: Only one is right: the plants change as you climb.
explanation_wrong.vi: Chỉ có một điều đúng: cây cối đổi dần khi em leo lên.
> DOK 2: gom ý đoạn bốn và Chơi. `multi_choice` năm lựa chọn, **một** đáp án đúng (`_topic.md`: bài 4 một, bài 7 một; chủ đề mỗi số hai câu). Bốn lựa chọn sai: ấm hơn trên đỉnh (ngược), cây giống nhau suốt (bỏ qua độ cao), rừng mưa trên đỉnh băng, mưa nhiều nhất trên đỉnh (bỏ qua tầng mây). Năm lựa chọn giấy cắt khung tròn nền kem, cùng dáng núi nhỏ. Hình câu hỏi app ẩn.

#### option q4_change
correct: true
label.en: The plants change as you go up
label.vi: Cây cối đổi dần khi em lên cao
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung tròn nền kem: một ngọn núi nhỏ có ba dải cây khác nhau (cỏ vàng ở chân, rừng xanh ở giữa, đá xám ở trên). Năm lựa chọn cùng khung tròn, cùng dáng núi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mountain with changing plant bands illustration
image.alt.en: A small mountain with different plants in each band
image.alt.vi: Ngọn núi nhỏ, mỗi dải một kiểu cây

#### option q4_warmer
correct: false
feedback.en: Air gets colder as you climb. That is why the top is icy.
feedback.vi: Càng lên cao không khí càng lạnh. Vì vậy đỉnh núi phủ băng.
label.en: It gets warmer near the top
label.vi: Gần đỉnh núi trời ấm hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn: đỉnh núi ánh cam đỏ như nóng lên, chân núi xanh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mountain top glowing warm illustration
image.alt.en: A mountain top glowing warm orange
image.alt.vi: Đỉnh núi ánh cam ấm

#### option q4_same
correct: false
feedback.en: The climate changes as you climb, so the plants change too.
feedback.vi: Khí hậu đổi khi em leo lên, nên cây cối cũng đổi theo.
label.en: The same plants grow all the way up
label.vi: Cùng một loại cây mọc suốt từ chân tới đỉnh
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn: cả ngọn núi phủ một loại cây xanh giống nhau từ chân tới đỉnh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mountain covered in one kind of tree illustration
image.alt.en: One kind of tree covering the whole mountain
image.alt.vi: Một loại cây phủ kín cả ngọn núi

#### option q4_forest_top
correct: false
feedback.en: The icy top is far too cold for any forest.
feedback.vi: Đỉnh núi băng giá quá lạnh cho bất kỳ khu rừng nào.
label.en: Rainforest grows on the icy top
label.vi: Rừng mưa mọc trên đỉnh băng
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn: cây rừng xanh rậm mọc ngay giữa đỉnh băng trắng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): jungle on snowy peak illustration
image.alt.en: Green jungle trees sitting on a snowy peak
image.alt.vi: Cây rừng xanh mọc trên đỉnh tuyết

#### option q4_top_rain
correct: false
feedback.en: Clouds form partway up. Above them, the top is dry.
feedback.vi: Mây hình thành ở lưng chừng núi. Phía trên tầng mây, đỉnh núi khô.
label.en: The most rain falls at the very top
label.vi: Mưa nhiều nhất ở ngay trên đỉnh
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng khung tròn: một đám mây mưa xám đậu ngay trên đỉnh núi, mưa rơi xuống đỉnh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): rain cloud on mountain summit illustration
image.alt.en: A grey rain cloud pouring onto the summit
image.alt.vi: Mây mưa xám đổ mưa xuống đỉnh núi

### q5
id: a381472c-a716-4dc5-b6ce-bcf6309c6c97
format: single_choice
version: 1
dok: 3
prompt.en: A coast in the tropics has a cold current just offshore. What will most likely grow there?
prompt.vi: Một bờ biển ở vùng nhiệt đới có dòng hải lưu lạnh chảy sát ngoài khơi. Ở đó nhiều khả năng sẽ mọc gì?
image.brief: [hình vẽ] Giấy cắt style E (SK-105), mẫu `tropicCoast` khung ngang: mặt cắt một bờ biển, biển bên phải có một dải nước xanh lạnh sẫm sát bờ, đất liền bên trái để trống màu đất nhạt (chưa vẽ cây, không lộ đáp án), Mặt Trời vàng ở cao. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): tropical coast cold current blank land illustration
image.alt.en: A sunny coast with a cold band of sea offshore
image.alt.vi: Bờ biển nắng có dải nước lạnh ngoài khơi
hint.en: Think about warmth, rain and the cold current, all together.
hint.vi: Em nghĩ cùng lúc tới hơi ấm, mưa và dòng hải lưu lạnh.
explanation_correct.en: Yes. The cold current keeps rain away. With little water, few plants grow.
explanation_correct.vi: Đúng rồi. Dòng hải lưu lạnh giữ mưa ở xa. Ít nước thì ít cây mọc được.
explanation_wrong.en: It is warm, but the cold current keeps rain away. So it is a desert.
explanation_wrong.vi: Ở đó ấm, nhưng dòng hải lưu lạnh giữ mưa ở xa. Vì vậy đó là sa mạc.
> DOK 3, câu capstone "chọn điều có khả năng nhất": ghép bài 2, 3 (vùng nhiệt đới ấm, nên `q5_conifer`, `q5_tundra` sai), bài 6 (dòng lạnh làm ít mưa) và bài 5, 7 (ít mưa thì sa mạc, ít cây; nên `q5_rainforest` sai dù nóng). Hai câu, mười một và bảy từ. Bốn lựa chọn giấy cắt khung dọc 4:5 cùng bờ biển `tropicCoast`, chỉ khác cây trên đất. Hình câu hỏi app ẩn.
> [CẦN KIỂM] Ví dụ thật: bờ biển Na-míp (dòng lạnh Ben-gu-ê-la), bờ Pê-ru và bắc Chi-lê (dòng lạnh Pê-ru). Nguồn: như bài 6 đoạn bốn; Encyclopaedia Britannica, "Namib", "Benguela Current". Chữ cho trẻ không nêu tên nơi (để bé suy luận, không nhớ).

#### option q5_desert
correct: true
label.en: Very few plants, as in a desert
label.vi: Rất ít cây, như ở sa mạc
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung dọc 4:5, mẫu `tropicCoast`: đất liền là cát nâu khô, lác đác vài bụi cây nhỏ, dải nước lạnh sát bờ. Bốn lựa chọn cùng bờ biển, cùng dải nước, chỉ khác cây trên đất. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dry desert coast beside cold sea illustration
image.alt.en: Dry sand with a few small bushes by the sea
image.alt.vi: Cát khô lác đác vài bụi nhỏ bên biển

#### option q5_rainforest
correct: false
feedback.en: It is warm, but rainforests need lots of rain. The cold current keeps rain away.
feedback.vi: Ở đó ấm, nhưng rừng mưa cần nhiều mưa. Dòng hải lưu lạnh giữ mưa ở xa.
label.en: Thick rainforest, full of tall trees
label.vi: Rừng mưa rậm rạp, đầy cây cao
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng bờ: đất liền phủ rừng xanh rậm cây cao. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): thick rainforest on coast illustration
image.alt.en: Thick green forest right down to the sea
image.alt.vi: Rừng xanh rậm phủ tới sát biển

#### option q5_conifer
correct: false
feedback.en: Conifer forests grow where winters are long and cold, not in the tropics.
feedback.vi: Rừng lá kim mọc ở nơi mùa đông dài và lạnh, không phải vùng nhiệt đới.
label.en: Conifer forest, like in the far north
label.vi: Rừng lá kim, như ở miền cực bắc
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng bờ: đất liền phủ rừng thông xanh sẫm hình nón. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): pine forest on coast illustration
image.alt.en: Dark, pointed pine trees along the coast
image.alt.vi: Hàng thông xanh sẫm nhọn dọc bờ biển

#### option q5_tundra
correct: false
feedback.en: Tundra is too cold for trees. The tropics are warm all year.
feedback.vi: Lãnh nguyên quá lạnh cho cây gỗ. Vùng nhiệt đới ấm quanh năm.
label.en: Moss and low bushes, like the tundra
label.vi: Rêu và bụi thấp, như ở lãnh nguyên
image.brief: [hình vẽ] Giấy cắt style E (SK-105), cùng bờ: đất liền phủ rêu xanh, đỏ thấp, vài vệt tuyết. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mossy tundra coast illustration
image.alt.en: Low moss and patches of snow by the sea
image.alt.vi: Rêu thấp và vệt tuyết bên biển

### q6
id: 36b86ab2-fd0e-4462-a07f-378e463447ae
format: true_false
version: 1
dok: 3
misconception: heat_alone_decides
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Hot places always have lots of plants and animals. Heat is all they need.
statement.vi: Nơi nóng thì lúc nào cũng nhiều cây cối và con vật. Chỉ cần nóng là đủ.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Tall trees, vines and layers of green leaves
image.alt.vi: Cây cao, dây leo và nhiều tầng lá xanh
hint.en: Think about the Sahara. Is it hot? Is it full of life?
hint.vi: Em nghĩ tới Xa-ha-ra. Ở đó có nóng không? Có nhiều sinh vật không?
explanation_correct.en: Heat is not enough. Life needs water too, so hot deserts have few plants.
explanation_correct.vi: Chỉ nóng thì chưa đủ. Sự sống cần cả nước, nên sa mạc nóng có rất ít cây.
explanation_wrong.en: Hot places with little rain, like the Sahara, have few plants and animals.
explanation_wrong.vi: Nơi nóng mà ít mưa, như Xa-ha-ra, có rất ít cây và con vật.
feedback_true.en: The rainforest is hot and wet. The Sahara is hot and dry, with little life.
feedback_true.vi: Rừng mưa nóng và ẩm. Xa-ha-ra nóng và khô, có rất ít sự sống.
> DOK 3: bắt lỗi lời Na (ý sai `heat_alone_decides`: thấy rừng mưa nóng mà đầy sự sống, nên nghĩ chỉ cần nóng). Hình là rừng mưa (cảnh làm Na nghĩ vậy), không lộ đáp án. Gợi ý trỏ Xa-ha-ra, không trỏ câu đầu đoạn hai. `explanation_correct` đứng một mình (thẻ ôn), hai câu, bốn và mười từ.

## Câu hỏi mở

> **Trả lời lại Câu hỏi lớn của chủ đề** ("Why are some places on Earth hot, cold, wet or dry?", `_topic.md`) và nối sang sự sống, DOK 3, câu capstone: bé nối bài 2 (nắng thẳng, nắng xiên), bài 4, 5, 6 (gió, núi, dòng hải lưu quyết định mưa) và bài 7 (hơi ấm và mưa quyết định sự sống). Viết lại thành hai câu ngắn để vừa mười lăm từ. Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: f072f2f5-ef19-4caf-ab44-719928eb83e7
type: open_response
version: 1
dok: 3
prompt.en: Why are places hot, cold, wet or dry? How does that shape life there?
prompt.vi: Vì sao có nơi nóng, nơi lạnh, nơi mưa nhiều, nơi khô hạn? Điều đó quyết định sự sống ở đó thế nào?
image.brief: [hình vẽ] Giấy cắt style E (SK-105), khung ngang chia bốn ô bằng nhau (hai hàng hai cột) trên nền kem, không viền: ô một rừng mưa xanh đậm có mây mưa; ô hai đồi cát cam dưới nắng; ô ba lãnh nguyên rêu thấp có vệt tuyết; ô bốn mặt băng trắng vùng cực. Không con vật, không người, không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): four biomes rainforest desert tundra ice illustration
image.alt.en: Four places: wet forest, dry dunes, tundra and ice
image.alt.vi: Bốn nơi: rừng ẩm, đồi cát khô, lãnh nguyên và băng
hints.1.en: Think about how sunlight hits the equator and the poles.
hints.1.vi: Em nghĩ xem nắng chiếu xuống xích đạo và hai cực thế nào.
hints.2.en: Think about what decides where rain falls.
hints.2.vi: Em nghĩ xem điều gì quyết định mưa rơi ở đâu.
hints.3.en: Think about what plants and animals need.
hints.3.vi: Em nghĩ xem cây cối và con vật cần gì.
sample.en: Sunlight hits the equator straight on, but the poles at a slant. Winds, mountains and ocean currents decide where rain falls. Warmth and rain decide which plants grow, and so which animals live there.
sample.vi: Nắng chiếu thẳng xuống xích đạo, nhưng chiếu xiên xuống hai cực. Gió, núi và dòng hải lưu quyết định mưa rơi ở đâu. Hơi ấm và mưa quyết định cây nào mọc được, rồi con vật nào sống được ở đó.
> Câu hỏi mười bốn từ (hai câu, tám và sáu); câu mẫu ba mươi tư từ (giới hạn bốn mươi), câu dài nhất mười ba từ. Hình là bốn nơi cần giải thích, không phải câu trả lời. Không dùng từ in đậm của bài khác.

#### point open_sun
text.en: Sun angle: hot or cold
text.vi: Góc nắng: nóng hay lạnh

#### point open_rain
text.en: Winds, mountains, currents bring rain
text.vi: Gió, núi, hải lưu mang mưa

#### point open_life
text.en: Warmth and rain shape life
text.vi: Hơi ấm và mưa định sự sống

## Từ vựng

> Bốn từ core (biome, conifer, tundra, cloud forest; Scientist bốn tới năm), không từ `extra`. Cả bốn in đậm một lần ở phần Đọc: `**biome**` (đoạn một), `**Conifer**` (đoạn ba), `**tundra**` (đoạn ba), `**cloud forest**` (đoạn bốn). `rainforest`, `savanna`, `habitat` là core Explorer; `adapted` core Discoverer; `grassland` core Discoverer *Bảo vệ thiên nhiên*; `altitude` core bài 3 chủ đề này: không lặp.

### biome
id: e3674e60-8d42-409a-95f2-3896d9cf7fb9
tier: core
term.en: biome
term.vi: khu sinh học
example.en: A rainforest is one biome, and the tundra is another.
example.vi: Rừng mưa là một khu sinh học, lãnh nguyên là một khu sinh học khác.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: Sun and rain over plants, with animals that need them
image.alt.vi: Nắng và mưa trên cây cối, cùng những con vật cần cây

### conifer
id: 3ef7ba37-04f8-4935-bf52-c6d074eeb815
tier: core
term.en: conifer
term.vi: cây lá kim
example.en: A pine tree is a conifer, with needles and cones.
example.vi: Cây thông là cây lá kim, có lá hình kim và quả hình nón.
image.brief: [ảnh] Rừng lá kim phương bắc mùa đông: thông, vân sam xanh sẫm phủ tuyết, trời xanh nhạt (Ca-na-đa, Phần Lan hay A-lát-xca). Ảnh NPS, USFWS, USDA Forest Service (phạm vi công cộng) hay Commons CC0, CC BY; không người, không đường, không nhà, không chữ. Thẻ từ 4:3. Từ khoá tìm ảnh (EN): boreal conifer forest snow spruce
image.alt.en: Dark green pine and spruce trees dusted with snow
image.alt.vi: Thông và vân sam xanh sẫm phủ tuyết
> [CẦN KIỂM] Cây lá kim (thông, vân sam, linh sam) có lá hình kim, sinh sản bằng nón; nhiều loài chịu được mùa đông dài, lạnh. Nguồn như đoạn ba.

### tundra
id: 214e8bdc-5ce3-402e-a575-6a9eb16d9841
tier: core
term.en: tundra
term.vi: lãnh nguyên
example.en: The tundra is too cold for trees to grow.
example.vi: Lãnh nguyên quá lạnh, cây gỗ không mọc được.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: Low, mossy ground with no trees, under a wide sky
image.alt.vi: Mặt đất thấp phủ rêu, không cây gỗ, dưới trời rộng

### cloud_forest
id: 77473a8a-5046-40f4-a137-c650f1fe42f2
tier: core
term.en: cloud forest
term.vi: rừng mây mù
example.en: A cloud forest grows where clouds wrap a mountain's slopes.
example.vi: Rừng mây mù mọc ở nơi mây phủ quanh sườn núi.
image.brief: Dùng lại hình `arrange_cloud`.
image.alt.en: Mossy green trees wrapped in white cloud
image.alt.vi: Cây xanh phủ rêu chìm trong mây trắng

## Thưởng

### fog_beetle
id: eb265618-7f71-4926-aa88-a4f36363709d
set: climates
rarity: rare
name.en: Fog-basking beetle
name.vi: Bọ hứng sương
tag.en: A desert beetle that drinks the fog
tag.vi: Chú bọ sa mạc uống sương mù
fact.en: At dawn, it stands head-down and drinks the fog drops rolling down its back!
fact.vi: Lúc rạng sáng, chú đứng chúc đầu xuống và uống những giọt sương lăn trên lưng!
image.brief: [ảnh] Bọ cánh cứng hứng sương ở sa mạc Na-míp (*Onymacris unguicularis*) đứng trên đụn cát, lưng đen bóng. Commons CC0 hay CC BY (không CC BY-SA); không tay, không người, không chữ. Thẻ vuông: con bọ giữa khung. Ảnh đã chọn: con bọ đứng trên cát, không chúc đầu; alt không nói "chúc đầu", `fact` kể thói quen của loài nên giữ. Từ khoá tìm ảnh (EN): Namib fog-basking beetle Onymacris unguicularis dune
image.alt.en: A black beetle on a Namib sand dune
image.alt.vi: Chú bọ đen trên đụn cát sa mạc Na-míp
> [CẦN KIỂM] *Onymacris unguicularis* ở sa mạc Na-míp đứng chúc đầu trên đỉnh đụn cát vào những sáng có sương (sương sinh ra khi không khí ẩm gặp dòng biển lạnh Ben-gu-ê-la), giọt nước đọng trên lưng rồi lăn xuống miệng. Nguồn (chưa mở): Hamilton & Seely (1976), *Nature*, "Fog basking by the Namib Desert beetle"; Encyclopaedia Britannica, "Namib". Thẻ cuối chủ đề, `rarity: rare` (chủ đề hai thẻ `rare`: bài 4 `mawsynram`, bài 7). Nối bài 5 (sa mạc), bài 6 (dòng lạnh, sương) và bài 7 (sinh vật hợp khí hậu). `fact` không trùng chữ đoạn đọc. Không trùng nơi của các thẻ bài 1–6 (Nam Cực, A-ma-dôn, Ki-li-man-gia-rô, Mau-sin-ram, A-ta-ca-ma, Gơn-xtrim).

## Ghi chú cho hoạ sĩ

- **Không bản đồ.** Không bản đồ khu sinh học, không quả cầu có châu lục thật. Ngọn núi ở đoạn bốn, Chơi là dáng núi giấy cắt chung, không vẽ theo ảnh thật Ki-li-man-gia-rô (bài 3 có thẻ thưởng `kilimanjaro` là ảnh thật).
- **Ảnh thật mới:** `read_p2` (bên trong rừng mưa Công-gô), `read_p3` (lãnh nguyên mùa hè), `read_p5` (hình ghép hai ảnh đặt cạnh nhau: xương rồng thân cột châu Mỹ, cây đại kích thân cột châu Phi), ba thẻ q2 (`q2_savanna`, `q2_rainforest`, `q2_cloud_forest`), từ `conifer` (rừng lá kim mùa đông), thẻ thưởng (bọ hứng sương Na-míp). Ảnh rừng mưa phải khác nhau: `read_p2` (bên trong rừng), `q2_rainforest` (tán rừng nhìn từ trên), bài 1 `read_p3`, thẻ `amazon_rainforest` bài 2. Không CC BY-SA, không ảnh AI, không người.
- **Mẫu giấy cắt của bài (đề xuất tên trong kit chủ đề):**
  - `lifeMountain`: dáng núi cao rộng chân, năm dải từ chân lên đỉnh (đồng cỏ vàng có cây tán dẹt; rừng xanh đậm có dải mây trắng; bụi thấp xanh xám có cây khổng lồ thân cột như cây nến; đá nâu xám trơ; băng tuyết trắng). Dùng cho `read_p4` (khung ngang), năm thẻ Chơi (thẻ vuông, mỗi thẻ phóng một dải), hình nền Chơi (5:6, năm dải cùng một màu kem nhạt, không cây, không mây, không băng), năm lựa chọn q4 (núi nhỏ trong khung tròn).
  - `lifeLadder`: nắng, mưa ở trên; cỏ, bụi ở giữa; linh dương gặm cỏ; báo nằm rình xa (không săn, không máu). Dùng cho `read_p1` (đủ cả) và bốn thẻ q3 (mỗi thẻ thêm một thứ).
  - `tropicCoast`: mặt cắt bờ biển nhiệt đới, dải nước lạnh xanh sẫm sát bờ, Mặt Trời cao. Hình câu q5 để đất trống; bốn lựa chọn khung dọc 4:5 chỉ khác cây trên đất.
- **Màu dải đới** theo bộ màu chung của `_topic.md` (Quy ước hình): băng trắng xanh nhạt, đá và bụi thấp gần màu đới lạnh, rừng mây mù xanh lục đậm như đới nhiệt đới, đồng cỏ vàng cát nhạt hơn đới khô. Không mũi tên, không chữ, không số, không nhiệt kế.
- **Chuỗi cùng cảnh (luật khung 8):** ba `think` cùng khung tròn, cùng dáng núi; năm thẻ Chơi cùng ngọn núi; bốn thẻ q2 cùng là ảnh chụp cảnh tự nhiên; bốn thẻ q3 cùng đồng cỏ; năm lựa chọn q4 cùng khung tròn nền kem, cùng dáng núi nhỏ; bốn lựa chọn q5 cùng bờ biển.
- **Số hình cần làm:** ảnh thật mới tám (`read_p2`, `read_p3`, `read_p5` hình ghép hai ảnh, ba thẻ q2, từ `conifer`, thẻ thưởng); hình vẽ giấy cắt mới hai mươi tám (`read_p1`, `read_p4`, ba `think`, năm thẻ Chơi, hình nền Chơi, bốn thẻ q3, năm lựa chọn q4, hình câu q5 và bốn lựa chọn q5, hình câu hỏi mở). Mượn bài khác: w1 (`read_p3` bài 6), bốn lựa chọn w2 (`arrange_desert`, `q1_glacier`, `q1_valley`, `q1_canyon` bài 5), hình câu w2 (`arrange_rain` bài 5, ẩn), w3 (`arrange_today` bài 1).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu q1 (hiện), từ `biome` | 3 |
| `read_p2` | đoạn hai, hình câu q6 (hiện) | 2 |
| `read_p3` | đoạn ba, thẻ `q2_tundra` (hiện), từ `tundra` | 3 |
| `read_p4` | đoạn bốn, hình câu q4 (ẩn) | 2 |
| `read_think_colder` | Dừng lại nghĩ, hình câu q2 (ẩn) | 2 |
| `arrange_grass` | thẻ Chơi, hình câu q3 (ẩn) | 2 |
| `arrange_cloud` | thẻ Chơi, từ `cloud_forest` | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: w1 (`read_p3` bài 6), bốn lựa chọn w2 (ảnh bài 5), w3 (`arrange_today` bài 1), `read_p1` (q1), bốn thẻ q2 (`read_p3` qua `q2_tundra`), bốn thẻ q3, năm lựa chọn q4, bốn lựa chọn q5, `read_p2` (q6), hình câu hỏi mở. Không ảnh nào hiện hai lần.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` ×2 (w1 ôn `khi-hau-tren-trai-dat/dong-hai-luu`, w3 ôn `khi-hau-tren-trai-dat/thoi-tiet-va-khi-hau`), `single_choice` (w2 ôn `khi-hau-tren-trai-dat/sa-mac-hinh-thanh`). Đọc: `read_passage` (năm đoạn, `stop.after: 3`, ba `think`, không `fact`, bốn từ in đậm: `**biome**`, `**Conifer**`, `**tundra**`, `**cloud forest**`), `word_list` (bốn core). Chơi: `arrange_board` `stack` (năm tầng, không ô mốc, năm thẻ bé đặt, có `background_image`). Không thí nghiệm. Quiz: `true_false` ×2 (q6 lời Na), `fill_blank_bank` (bốn thẻ), `order_sequence` (bốn thẻ), `multi_choice` (năm lựa chọn, một đúng), `single_choice` (bốn lựa chọn). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (ba gợi ý, ba ý), trả lời lại Câu hỏi lớn. Thưởng: `fog_beetle` (`rare`, bộ `climates`).
- **Capstone:** `_topic.md` khối `### 07-khi-hau-va-su-song` có `tier: 4`, `capstone: true`; hai mạch (khí hậu, sự sống) ghi ở Mục tiêu.
- **Recall và ảnh mượn:** w1 bài 6, w2 bài 5 (năm hình: `arrange_rain`, `arrange_desert`, `q1_glacier`, `q1_valley`, `q1_canyon`), w3 bài 1 (`arrange_today`, của người A). Chạy `ids` theo thứ tự bài 1 → 7.
- **Tham chiếu:** `misconception: heat_alone_decides` (q6) → `_topic.md` (thêm 03/12, `id` trống).
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 39 · 43 · 41 · 49 · 44 = 216; câu Dừng lại nghĩ mười lăm (hai câu); câu hỏi mở 14; câu mẫu 34; ý dài nhất năm. Câu EN dài nhất mười lăm từ (ý chính một; `feedback` hai thẻ Chơi tính theo câu, mỗi câu dưới mười hai).
- **Giọng đọc:** VI không chữ số; nghe thử "Công-gô", "Xa-ha-ra", "Ki-li-man-gia-rô", "Ca-na-đa", "khu sinh học", "lãnh nguyên", "rừng lá kim", "vân sam", "rừng mây mù", "xa-van", "Bọ hứng sương". EN nghe thử "biome", "conifer", "spruce", "tundra", "Kilimanjaro", "cactuses", "fog-basking".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** warmth, shelter, biome, Congo, rainforests, Sahara, conifer, pine, spruce, tundra, moss, Kilimanjaro, equator, altitude, grassland, misty, cactuses, spiny, relatives, shaped, treeless, frozen, antelopes, beetle, dawn.
