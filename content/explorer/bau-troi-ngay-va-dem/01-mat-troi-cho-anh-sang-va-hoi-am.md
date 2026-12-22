---
id: dddece7f-427c-4ea9-b318-8963c692b905
topic: bau-troi-ngay-va-dem
slug: mat-troi-cho-anh-sang-va-hoi-am
order: 1
stage: opener
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: The Sun gives light and warmth
vi: Mặt Trời cho ánh sáng và hơi ấm
> Giữ đúng tên bài 1 ở bảng Phần B của SK-061 (key `new-sky-day-and-night`). `id` để trống; chạy `ids` sau `_topic.md`.

## Mục tiêu
en: I can say what the Sun gives us.
vi: Em kể được Mặt Trời cho mình những gì.
> Trạng thái: nháp do AI soạn, chưa duyệt. Lô SK-163 (11/12/2026): soi theo rubric K1–K16 ngưỡng Explorer, sửa chữ vòng 1. Ticket gốc SK-061.
> Bài mở chủ đề: Mặt Trời cho ánh sáng (trời sáng), hơi ấm (sưởi ấm, phơi khô), cây cần nắng; và an toàn mắt là ý chính (SK-061 khuyến nghị 3). Không nói Mặt Trời là một ngôi sao, không nói Mặt Trời "đi" đâu (Discoverer #7).

## Ý chính
1.en: The Sun gives us light by day.
1.vi: Ban ngày, Mặt Trời cho mình ánh sáng.
2.en: Sunshine keeps us warm and dries things.
2.vi: Nắng sưởi ấm mình và phơi khô đồ.
3.en: Never look right at the Sun.
3.vi: Không bao giờ nhìn thẳng vào Mặt Trời.
> Từ cụ thể tới trừu tượng: điều bé thấy (trời sáng), điều bé cảm thấy và thấy nắng làm (ấm, khô), rồi một quy tắc giữ an toàn.
> K1–K16 (SK-163, 11/12): K1 Đ (ô đầu `explore_light`, nắng xuyên tán lá, "The Sun lights up the day."); K3 Đ; K4 không áp (ý đều thấy được); K5 Đ (mạch: ánh sáng, hơi ấm, an toàn mắt, cây); K8, K9 Đ (mỗi ý một câu ≤ 8 từ, 0 thuật ngữ); K10 Đ (mọi câu có dòng dựa trên ô); K11 Đ (0 phủ định ở prompt); K12 Đ (q5 hint bỏ "?"); K13 Đ, riêng q6 xem dòng `> K13 miễn`; K14 máy chờ dev (sun, sunshine thường); K15 Đ; K16 Đ (bỏ "six sunny hours" ở `fact` ô Plants need sun).
> Ghép với ô Học (`KeyPointPictures.match`): ý 1 → Light (sun, light, day), ý 2 → Warm sunshine (sunshin, warm, dri), ý 3 → Keep eyes safe (never, look, right, sun). Ô Plants need sun không ghép.

## Khởi động

> Hai câu, đều ôn chủ đề khác vì đây là bài đầu: w1 ôn *Thời tiết và các mùa* bài 1 (Mặt Trời sau mây, `sun_gone_when_cloudy`; SK-061 khuyến nghị 4), w2 ôn *Cây quanh em* bài 2 (cây cần ánh sáng). Cả hai là mốc "rất xa".

### w1
id: 64c6dd02-8b96-48bd-b1c7-26fccf76cfd3
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: thoi-tiet-va-cac-mua/thoi-tiet-hom-nay
> ôn bài thoi-tiet-va-cac-mua/thoi-tiet-hom-nay, ô Cloudy ("Clouds can hide the Sun for a while.")
prompt.en: The Sun is behind the clouds.
prompt.vi: Mặt Trời đang ở sau những đám mây.
image.brief: Dùng lại hình `explore_cloudy` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): sun behind clouds
image.alt.en: Sunbeams through the clouds
image.alt.vi: Tia nắng xuyên qua mây
answer: true
hint.en: Look at the light around the clouds.
hint.vi: Em nhìn ánh sáng quanh đám mây nhé.
explanation_correct.en: Yes! Clouds hide the Sun for a while.
explanation_correct.vi: Đúng rồi! Mây chỉ che Mặt Trời một lúc.
explanation_wrong.en: This is true. The Sun is behind them.
explanation_wrong.vi: Câu này đúng. Mặt Trời ở sau đám mây.
feedback_false.en: Sunbeams shine out around the clouds.
feedback_false.vi: Tia nắng lọt ra quanh đám mây.
> Ôn ô Cloudy và câu q6 của #5 bài 1 bằng một câu mới (câu cũ "On cloudy days, the Sun goes away."). Không làm lại key `sun_gone_when_cloudy`.

### w2
id: 3e41ff28-fdd4-441f-ae3d-86ad34f8cae3
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-quanh-em/cay-can-gi-de-lon
> ôn bài cay-quanh-em/cay-can-gi-de-lon, ô What plants need ("Plants need water, light and warmth.")
prompt.en: A plant by a sunny window grows well.
prompt.vi: Cây đặt bên cửa sổ có nắng lớn tốt.
image.brief: Dùng lại hình `explore_needs` ở bài `cay-quanh-em/cay-can-gi-de-lon`.
image.alt.en: A green plant by a sunny window
image.alt.vi: Chậu cây xanh bên cửa sổ có nắng
answer: true
hint.en: Look at the leaves of this plant.
hint.vi: Em nhìn lá của chậu cây này nhé.
explanation_correct.en: Yes! Plants need light and warmth.
explanation_correct.vi: Đúng rồi! Cây cần ánh sáng và hơi ấm.
explanation_wrong.en: This is true. Light helps plants grow.
explanation_wrong.vi: Câu này đúng. Ánh sáng giúp cây lớn.
feedback_false.en: This plant has green, healthy leaves.
feedback_false.vi: Cây này có lá xanh, khoẻ mạnh.
> Ôn ý chính một của *Cây quanh em* bài 2 ("Plants need water, light and warmth."), nối sang ô Plants need sun của bài này. Câu mới, không chép câu cũ.

## Học

> Câu hỏi trục: What does the Sun do for us? · Mặt Trời làm gì cho mình?
> Bốn ô: ba ảnh chụp và một hình vẽ giấy cắt (ô Keep eyes safe, designer vẽ 20/11 vì không có ảnh hợp lệ). Ô Keep eyes safe mang ý chính ba (an toàn mắt); hình không có người nhìn lên trời.
> SK-070 lô 4 (27/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Câu q6 (`safe_to_look_at_sun`) dựa vào câu chính ô Keep eyes safe ("Never look right at the Sun."); vế "It hurts your eyes" (ví dụ một) nay chỉ nghe ở `explanation_correct` sau khi chọn, `fact` không nói (Quyết định 26, brief lô 4). Câu q1, q2, q3, q5 dựa vào câu chính các ô Light, Warm sunshine, Plants need sun. Câu q4 (DOK 2, dép ướt) dựa vào câu chính ô Warm sunshine ("dries clothes") và gợi ý. Món "thóc phơi", "mèo sưởi nắng" của kệ Chơi (ví dụ một, hai ô Warm sunshine) bé thấy bằng ảnh món, nhãn món đọc khi chạm. Bảng hệ quả ở SK-070 mục "Content-editor lô 4".
> Chữ cần dạy trước khi hỏi (trước SK-070): "lights up the day" (q1) ở ô Light; "dries clothes" (q2), "farmers dry rice" (kệ, q4) ở ô Warm sunshine; "plants grow well in the sunshine" (q3, q5) ở ô Plants need sun; "it can hurt your eyes" (q6) ở ô Keep eyes safe.

### explore
id: 5106ec9a-3e87-41af-9f8d-7f2ff409ef80
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_light
label.en: Light
label.vi: Ánh sáng
color: vang_hoe
sentence.en: The Sun lights up the day.
sentence.vi: Mặt Trời làm ban ngày sáng bừng.
fact.en: Morning sunlight helps your body wake up.
fact.vi: Nắng buổi sáng giúp cơ thể em tỉnh táo.
> Đã kiểm E2 (nguồn đã dẫn) Ánh sáng ban ngày, nhất là buổi sáng, chỉnh "đồng hồ sinh học" của cơ thể, giúp người tỉnh táo ban ngày, ngủ ngon ban đêm. Nguồn (đã mở 27/11): Johns Hopkins Medicine, "Sleep/Wake Cycles", https://www.hopkinsmedicine.org/health/conditions-and-diseases/sleepwake-cycles (mở bằng trình duyệt: "The optic nerve in your eyes senses the morning light. Then the SCN triggers the release of cortisol and other hormones to help you wake up."); Cleveland Clinic, "Circadian Rhythm", https://my.clevelandclinic.org/health/articles/circadian-rhythm ("Go outside when it's light out to boost your sense of wakefulness."). Thêm (mở bằng máy): Sleep Foundation, https://www.sleepfoundation.org/bedroom-environment/light-and-sleep ("getting morning sunlight and reducing evening light exposure"); NIGMS (NIH), https://www.nigms.nih.gov/education/fact-sheets/Pages/circadian-rhythms ("Light and dark have the biggest influence on circadian rhythms"). Khớp, không đổi câu. Câu không nói "đồng hồ sinh học" (khái niệm mới).
> Khớp ảnh (nắng sáng xuyên tán lá). Không chép ví dụ ("we see well in daylight", "sunlight comes in through windows", "the sky turns bright and blue"). Không nói nhìn Mặt Trời (q6), không nói khô, nhanh (q4), không nói tối (q5). Không trùng `fact` thẻ `sun_card` ("The Sun is huge, but very far away."). Câu chính sáu từ, `fact` bảy từ (chữ in mười ba). Từ ngoài: "sunlight" (?).
image.brief: [ảnh] Buổi sáng, nắng chiếu xiên qua tán cây xanh thành từng vệt sáng rơi xuống một khoảng sân hay con đường làng; đĩa Mặt Trời bị lá che hoặc chỉ là một đốm sáng nhỏ sau lá, ảnh không chói cả khung; không người nhìn lên trời, không người rõ mặt, không chữ. Ảnh ngang có khoảng trống (khung vuông ở Học, thẻ hai lựa chọn 17:10 câu q1, thẻ ba lựa chọn không dùng, khung 4:3 câu q6, thẻ từ 2:1). Từ khoá tìm ảnh (EN): sunlight through trees morning; sun rays through leaves; sunbeams forest path
image.alt.en: Bright rays through green leaves
image.alt.vi: Tia sáng xuyên qua tán lá xanh
examples.1.en: we see well in daylight
examples.1.vi: ban ngày mình nhìn rõ mọi thứ
examples.2.en: sunlight comes in through windows
examples.2.vi: nắng chiếu vào nhà qua cửa sổ
examples.3.en: the sky turns bright and blue
examples.3.vi: bầu trời sáng và xanh
> Hình gốc của bài (câu q1, q6, từ `sun`, `bright`). `alt` không có chữ "Sun", "light", "day" · "Mặt Trời", "ánh sáng", "ban ngày", vì câu q1 hỏi "What lights up the sky by day?" và đáp án là ảnh này.
> Theo Quy ước hình số bốn: Mặt Trời chỉ qua tán cây, không chói toàn khung.

#### group explore_warm
label.en: Warm sunshine
label.vi: Nắng ấm
color: nau_dat
sentence.en: Sunshine warms us and dries clothes.
sentence.vi: Nắng sưởi ấm mình và phơi khô quần áo.
fact.en: Wet clothes dry fast on sunny days.
fact.vi: Ngày có nắng, quần áo ướt mau khô.
> K2, K3 (SK-163): `fact` cũ nói thằn lằn, hình ô là quần áo phơi trên dây (`explore_warm`) nên đổi sang điều thấy trong hình; ý nguồn "nắng làm khô đồ" đã ghi `> [CẦN KIỂM]` ở ví dụ dưới. Chữ thằn lằn bỏ, nhãn nguồn ở dòng "Đã kiểm E2" phía trên là của câu cũ.
> Đã kiểm E2 (nguồn đã dẫn) Bò sát (thằn lằn, rắn, rùa) không tự giữ ấm cơ thể như người, nên nằm phơi nắng cho ấm. Nguồn (đã mở 27/11): San Diego Zoo Wildlife Alliance, "Reptiles", https://animals.sandiegozoo.org/animals/reptiles ("Ectothermic - depend on warmth from sunlight to become warm and active." · "…must bask in the sun or find a warm spot to get warm and become active."); National Park Service, Zion National Park, "Reptiles", https://home.nps.gov/zion/learn/nature/reptiles.htm ("…ectotherms that soak up the sun to warm up internally and get moving." · "Larger lizards will begin to bask later in the morning…"). Khớp, không đổi câu. Câu không nói "máu lạnh" (khái niệm mới).
> Luật 7: ảnh ô là quần áo phơi trên dây, không có thằn lằn (ô ngoài ảnh duy nhất của bài, Quyết định 40). Khớp nhóm "Keeps warm" của kệ Chơi (món mèo sưởi nắng); không lặp ví dụ một ("a cat naps in the warm sun"). Tránh khuôn câu w1 bài 2 ("Cats lie in the sun to keep warm."): bản nháp "Lizards lie in the sun to warm up." chung năm chữ liền, đã đổi. Không nói khô, nhanh (câu q4 "Where do wet sandals dry fastest?", DOK 2). Không chép ví dụ hai, ba. Câu chính sáu từ, `fact` tám từ (chữ in mười bốn). Từ ngoài: "lizards".
image.brief: [ảnh] Quần áo nhiều màu phơi trên dây ngoài sân, nắng chiếu rõ, trời xanh; thấy cả dây phơi; quần áo trơn, không chữ, không hình in, không nhãn hiệu; không người. Ưu tiên sân nhà Việt Nam (tường vôi, cây cau, chum nước). Ảnh ngang có khoảng trống (khung vuông ở Học và kệ Chơi, khung 4:3 câu q2). Từ khoá tìm ảnh (EN): clothes drying line sunny yard; laundry hanging sunshine; washing line sun
image.alt.en: Clothes hanging on a line
image.alt.vi: Quần áo phơi trên dây
examples.1.en: a cat naps in the warm sun
examples.1.vi: mèo nằm sưởi nắng
examples.2.en: farmers dry rice in the sun
examples.2.vi: bà con phơi thóc ngoài nắng
examples.3.en: sunny mornings feel warm
examples.3.vi: buổi sáng có nắng thấy ấm áp
> Ví dụ một, hai dạy trước hai món của kệ Chơi (mèo sưởi nắng, thóc phơi) và câu q4.
> [CẦN KIỂM] Nắng làm quần áo, thóc mau khô (kinh nghiệm phổ thông; *Thời tiết và các mùa* bài 1 đã dùng ý "wet clothes dry fast").

#### group explore_safe
label.en: Keep eyes safe
label.vi: Giữ an toàn cho mắt
color: do_son
sentence.en: Never look right at the Sun.
sentence.vi: Không bao giờ nhìn thẳng vào Mặt Trời.
fact.en: A wide hat keeps sun off your face.
fact.vi: Nón rộng vành che nắng cho mặt em.
> Đã kiểm E2 (nguồn đã dẫn) Mũ, nón rộng vành che nắng cho mặt, mắt, tai, cổ. Nguồn (đã mở 27/11): World Health Organization, "Radiation: Protecting against skin cancer", https://www.who.int/news-room/questions-and-answers/item/radiation-protecting-against-skin-cancer ("A hat with a wide brim offers UV protection for the eyes, ears, face, and the back of the neck."); Cancer Council Australia, "Be SunSmart", https://www.cancer.org.au/cancer-information/causes-and-prevention/sun-safety/be-sunsmart ("Choose, a broad-brimmed, legionnaire or bucket style hat which shades your face, nose, neck and ears"). Khớp, không đổi câu. Hai nguồn nói chuyện ung thư da; câu bé nghe không nhắc.
> Khớp hình (bạn nhỏ đội nón đi trên đường nắng). Brief lô 4: câu chính đã mang lời dặn "Never look right at the Sun.", nên `fact` **không** nhắc lại lời dặn và không nói mệnh đề sửa câu q6 (`safe_to_look_at_sun`: "It hurts your eyes.", Quyết định 26, 29). Câu mang ý ví dụ ba ("wear a hat outside") bằng một sự thật (nón che nắng cho mặt), không phải lời dặn mới. Ví dụ một ("it can hurt your eyes") và ví dụ hai ("even with sunglasses on") thôi được đọc: xem bảng "ví dụ bắt buộc" ở ticket. PM xác nhận 27/11 (Quyết định 47): ví dụ kính râm bỏ, câu chính "Never look right at the Sun." đã là lời dặn tuyệt đối, không cần ngoại lệ; giữ `fact` nón. Câu chính sáu từ, `fact` tám từ (chữ in mười bốn). Từ ngoài: "wide" (?).
image.brief: [hình vẽ] Giấy cắt style E (designer vẽ 20/11 vì không có ảnh hợp lệ): một bạn nhỏ đội nón lá đi trên đường ruộng đầy nắng, chụp từ phía sau hoặc nghiêng xa, đầu hơi cúi nhìn đường; không thấy mặt, không thấy Mặt Trời trong khung; không người nhìn lên trời; không chữ, không logo trên nón hay áo. Ảnh ngang có khoảng trống (khung vuông ở Học, khung 4:3 câu w3 bài 5). Từ khoá tìm ảnh (EN): child sun hat walking from behind; kid wearing hat sunny path; child back view hat sunshine
image.alt.en: A child in a sun hat, from behind
image.alt.vi: Bạn nhỏ đội nón, nhìn từ phía sau
examples.1.en: it can hurt your eyes
examples.1.vi: mắt em có thể bị đau
examples.2.en: even with sunglasses on
examples.2.vi: kể cả khi đeo kính râm
examples.3.en: wear a hat outside
examples.3.vi: ra nắng thì đội nón
> Ý chính ba (an toàn mắt, SK-061 khuyến nghị 3). Câu chính có "Never" (phủ định) được, vì ô Học không phải câu Đúng/Sai. Màu `do_son` cho ô quy tắc an toàn.
> Ví dụ một là chữ cần dạy trước câu q6 ("It hurts your eyes").
> [CẦN KIỂM] "kể cả khi đeo kính râm": kính râm thường không đủ để nhìn thẳng vào Mặt Trời. Không nói gì về ống nhòm, kính lúp (SK-061 khuyến nghị 3).
> Ví dụ hai (kính râm) từ SK-070 lô 4 không còn được đọc và không vào `fact`: bỏ, Quyết định 47 (PM 27/11). Chữ bé nghe không đổi.

#### group explore_plants
label.en: Plants need sun
label.vi: Cây cần nắng
color: gi_dong
sentence.en: Plants grow well in the sunshine.
sentence.vi: Cây lớn tốt khi có nắng.
fact.en: Most vegetables need lots of sunshine.
fact.vi: Phần lớn các loại rau cần rất nhiều nắng.
> K16 (SK-163): bỏ "six sunny hours a day" (số có đơn vị giờ, `fact_numbers`); nguồn Iowa State, Illinois ở dòng dưới vẫn đỡ ý "cần nhiều nắng".
> Đã kiểm E2 (nguồn đã dẫn) Phần lớn rau trồng trong vườn cần ít nhất sáu tới tám giờ nắng trực tiếp mỗi ngày. Nguồn (đã mở 27/11): Iowa State University Extension, "Which vegetables will grow in partial shade?", https://yardandgarden.extension.iastate.edu/faq/which-vegetables-will-grow-partial-shade ("Most vegetables require at least 6 hours of direct sun each day to produce a good crop."); University of Illinois Extension, "Get started" (gardening), https://extension.illinois.edu/gardening/get-started ("Most fruiting vegetables need at least 6 to 8 hours of sunlight for best growth."). Illinois nói rau ăn quả, Iowa State nói "most vegetables". RHS không có trang nêu con số. Khớp, không đổi câu. Một con số (sáu), không quá mười (luật 2).
> Khớp ảnh (luống rau xanh trong nắng). Không chữ "dark", "cupboard" của câu q5 (DOK 2 "Plants grow well in a dark cupboard.", Sai); câu chính đã mang ý cây cần nắng, `fact` thêm chi tiết (bao lâu). Không quang hợp (`_topic.md`). Không chép ví dụ ("rice grows in sunny fields", "vegetables grow in sunny gardens", "trees love the sunshine"). Câu chính năm từ, `fact` tám từ (chữ in mười ba). Từ ngoài: "vegetables" (từ của bài, nhãn kệ).
image.brief: [ảnh] Một vườn rau xanh tốt (rau muống, rau cải) trong nắng sáng, chụp ngang tầm thấp thấy rõ từng luống; không người, không biển, không chữ, không nhà kính. Ảnh ngang có khoảng trống (khung vuông ở Học và kệ Chơi, thẻ ba lựa chọn 5:2 câu q3, khung 4:3 câu w2 bài 4). Từ khoá tìm ảnh (EN): vegetable garden sunshine Vietnam; green vegetable rows sunny; water spinach garden
image.alt.en: Rows of green vegetables
image.alt.vi: Luống rau xanh mướt
examples.1.en: rice grows in sunny fields
examples.1.vi: lúa lớn trên ruộng đầy nắng
examples.2.en: vegetables grow in sunny gardens
examples.2.vi: rau lớn trong vườn có nắng
examples.3.en: trees love the sunshine
examples.3.vi: cây cối thích nắng
> `alt` không có chữ "plant", "grow", "sunshine" vì câu q3 hỏi "Which one needs sunshine to grow?" và đáp án là ảnh này.
> Không quang hợp, không "lá cần ánh sáng để làm thức ăn" (Discoverer).

### new_words
id: 346d0332-38cd-4a39-b38d-86b80d383340
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: sun, sunshine

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): ba giỏ là ba việc nắng làm, "Dries things" · "Làm khô đồ" (thóc phơi), "Helps plants grow" · "Giúp cây lớn" (chậu cây bên cửa sổ, lúa non) và "Warms animals" · "Sưởi ấm con vật" (mèo sưởi nắng). Bốn thẻ: một, hai, một. Thẻ sai không vào giỏ; xếp hết bốn thẻ là xong.
> Theo luật: ba nhóm `required` cũ thành ba giỏ, đổi tên cho cùng một dạng (việc làm cộng thứ được nắng giúp; nhãn cũ "Dried by the sun / Helps plants / Keeps warm" lệch dạng). **Bỏ nhóm `limit` "Uses electricity"** (đèn bàn, máy sấy tóc), không thành giỏ: ý chính và mục tiêu của bài là những gì Mặt Trời cho mình, không phải phân biệt nắng với điện. Ý của bẫy cũ đã có ở Quiz: câu q1 (đèn bàn là lựa chọn sai), q3 (đèn bàn, máy sấy tóc là lựa chọn sai). Không đề xuất câu mới.
> Ảnh giỏ: hai giỏ đầu dùng đúng ảnh ô Học (quần áo phơi `explore_warm`, vườn rau `explore_plants`), nên hai thẻ cũ cùng ảnh ("Drying clothes", "Vegetable garden") bỏ; thay bằng hai thẻ cây dùng lại ảnh có sẵn (chậu cây bên cửa sổ của câu w2, lúa non của *Sinh vật sống ở đâu?*). Giỏ "Warms animals" dùng ảnh thằn lằn bóng trên đá (`fact` ô Warm sunshine "Lizards warm up by sitting in the sun."), khác loài với thẻ mèo; ô Học không có ảnh con vật nào.
> Thứ tự giỏ: "Dries things" mở trước (quần áo trên dây dễ nhận nhất), rồi "Helps plants grow", rồi "Warms animals". Không thẻ nào thuộc hai giỏ. Lúc giỏ phơi mở, chạm Lúa non (cũng là lúa như thóc) thì thẻ về kệ và bé nghe `feedback` "Look! It is still green, in the field.".

### tray
id: 77223bda-95fc-465f-9572-dbf61e2ec363
type: sort_into_groups
version: 1
prompt.en: Put each picture in its basket.
prompt.vi: Em xếp mỗi hình vào đúng giỏ nhé.
messages.start.en: What does sunshine do for each one?
messages.start.vi: Nắng làm gì cho mỗi thứ này nhỉ?
messages.done.en: Great! Sunshine helps in many ways.
messages.done.vi: Tuyệt! Nắng giúp mình nhiều việc lắm.
> `prompt` sáu từ, `start` bảy từ, `done` sáu từ (đúng chữ `balanced` cũ; đúng với cả bộ thẻ: ba việc khác nhau). Lời `has_limited` của khay SK-072 bỏ. Sinh lại clip `prompt`, `start` EN và VI; `done` cùng chữ `balanced` cũ.

#### group tray_dry
label.en: Dries things
label.vi: Làm khô đồ
color: vang_hoe
image.brief: Dùng lại hình `explore_warm`. Từ khoá tìm ảnh (EN): clothes drying line sunny yard
image.alt.en: Clothes hanging on a line
image.alt.vi: Quần áo phơi trên dây

#### group tray_grow
label.en: Helps plants grow
label.vi: Giúp cây lớn
color: gi_dong
image.brief: Dùng lại hình `explore_plants`. Từ khoá tìm ảnh (EN): vegetable garden sunshine Vietnam
image.alt.en: Rows of green vegetables
image.alt.vi: Luống rau xanh mướt

#### group tray_warm
label.en: Warms animals
label.vi: Sưởi ấm con vật
color: nau_dat
image.brief: Dùng lại hình `w3_lizard` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): common sun skink Eutropis multifasciata on rock
image.alt.en: A lizard on a rock
image.alt.vi: Con thằn lằn trên hòn đá
> Ba nhãn cùng dạng (việc làm cộng thứ được giúp), không gọi tên thẻ; "Helps plants grow" mười bảy ký tự, "Sưởi ấm con vật" mười lăm. Màu giữ như khay cũ.
> Ảnh thằn lằn là ảnh Discoverer (`khung-long/khung-long-la-gi` `w3_lizard`, đã dùng ở *Cơ thể của em* bài một): designer xem khung vuông có thấy nắng trên đá không. Nếu trông như ở chỗ râm, dùng ảnh cá sấu Xiêm phơi nắng `q1_reptiles` cùng bài đó (đã có), báo content-editor đổi brief.

#### item tray_rice
label.en: Drying rice
label.vi: Phơi thóc
group: tray_dry
image.brief: [ảnh] Thóc vàng trải đều trên sân gạch hay sân xi măng dưới nắng, có vệt cào đều, có thể có cái cào gỗ nằm trên thóc; chụp chếch từ trên; không người rõ mặt, không chữ, không bao tải in chữ. Ưu tiên sân phơi ở Việt Nam. Ảnh ngang có khoảng trống (thẻ Chơi vuông, thẻ ba lựa chọn 5:2 câu q4 bài 2, thẻ từ 2:1). Từ khoá tìm ảnh (EN): rice drying yard Vietnam; drying paddy rice sun; rice grain drying courtyard
image.alt.en: Golden grain spread on a yard
image.alt.vi: Thóc vàng trải trên sân
feedback.en: Look at the grain spread in the sun.
feedback.vi: Em nhìn thóc trải đều dưới nắng nhé.
> Hình gốc của chủ đề (từ `sunshine`; bài 2 câu q4). Giữ là thẻ, khoá không đổi.

#### item tray_window
label.en: Pot by the window
label.vi: Chậu bên cửa sổ
group: tray_grow
image.brief: Dùng lại hình `explore_needs` ở bài `cay-quanh-em/cay-can-gi-de-lon`.
image.alt.en: A green plant by a sunny window
image.alt.vi: Chậu cây xanh bên cửa sổ có nắng
feedback.en: Look at its green leaves in the light.
feedback.vi: Em nhìn những chiếc lá xanh trong nắng nhé.
> Cùng ảnh câu w2 (hai chỗ). Nhãn không có chữ "plant" · "cây" của tên giỏ. `alt` gốc (của *Cây quanh em*, không sửa ở đây) có "plant" · "cây": nếu máy quét `alt` SK-054 báo, PM chọn giữ (chữ chung, không phải đáp án) hay nhờ phiên `cay-quanh-em` đổi `alt` gốc.

#### item tray_young_rice
label.en: Young rice
label.vi: Lúa non
group: tray_grow
image.brief: Dùng lại hình `tray_rice` ở bài `sinh-vat-song-o-dau/noi-song-cua-cay`. Từ khoá tìm ảnh (EN): young rice plants flooded paddy
image.alt.en: Young rice in a wet field
image.alt.vi: Lúa non trên ruộng nước
feedback.en: Look! It is still green, in the field.
feedback.vi: Em nhìn xem, lúa còn xanh, ở ngoài ruộng.
> Khác ảnh với thẻ `tray_rice` của bài này (thóc phơi): hai khoá cùng tên ở hai bài, designer trỏ đúng bài. Hai thẻ lúa đặt cạnh nhau là chỗ bé cần nghĩ: thóc đã gặt đem phơi, lúa non còn đang lớn ngoài ruộng.

#### item tray_cat
label.en: Cat in the sun
label.vi: Mèo sưởi nắng
group: tray_warm
image.brief: [ảnh] Một con mèo nằm duỗi dài, mắt lim dim, trong một vệt nắng trên sàn, bậu cửa hay bậc thềm; thấy cả con và vệt nắng; không người, không chữ. Ảnh ngang có khoảng trống (thẻ Chơi vuông, khung 4:3 câu w1 bài 2, thẻ từ 2:1). Từ khoá tìm ảnh (EN): cat sunbathing; cat lying in sunlight; cat napping sun patch
image.alt.en: A cat stretched out in bright light
image.alt.vi: Con mèo nằm duỗi trong vệt sáng
feedback.en: How does the cat feel, lying there?
feedback.vi: Mèo nằm ở đó thấy thế nào nhỉ?
> Hình gốc của chủ đề (từ `warmth`; bài 2 w1). Giữ là thẻ, khoá không đổi.
> `feedback` bảy tới tám từ EN, không chứa chữ của tên giỏ đúng ở EN lẫn VI (thẻ giỏ phơi không có "dry", "things", "khô", "đồ", "làm"; thẻ giỏ cây không có "helps", "plants", "grow", "giúp", "cây", "lớn"; thẻ mèo không có "warm", "animals", "sưởi", "ấm", "con vật"). Ở chế độ từng giỏ một, ba thẻ có thể bị từ chối: chậu cây, lúa non (lúc giỏ phơi mở), mèo (lúc giỏ phơi hay giỏ cây mở).
> Thẻ bỏ: `tray_clothes`, `tray_veg` (dùng lại ảnh ô Học, nay là ảnh giỏ); `tray_lamp`, `tray_dryer` (hình gốc; brief chuyển nguyên văn sang lựa chọn `q1_lamp`, `q3_dryer`, chỗ còn dùng). Đã grep cả `content/` (`.md`): không bài nào khác trỏ bốn khoá này.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format: `single_choice` (q1 tới q4, ba lựa chọn), `true_false` (q5 Sai, q6 Đúng). SK-193 (22/12); các dòng mô tả hình phía dưới có chỗ là lịch sử.
> Hình câu `single_choice` là hàng rào tre trung tính. Câu nào cũng tự đủ nghĩa khi chỉ nghe.
> Loại hình: q1, q2, q3, q6 ảnh chụp (q1, q3 lựa chọn đều đã gặp ở Học hay kệ Chơi); q4 ba **hình vẽ** giấy cắt mới, q5 dùng lại một hình vẽ của q4 (designer vẽ 20/11 vì không có ảnh hợp lệ). Câu q4 không có ảnh chụp nào.

### q1
id: 09c7bae9-1ccf-4b2c-b23c-ce4be8e1a0d8
format: single_choice
version: 2
dok: 1
> dựa trên ô Light ("The Sun lights up the day.")
> SK-193 (22/12): bỏ đèn bàn (lộ); ba lựa chọn đều là thứ phát sáng. Các dòng `>` cũ là lịch sử.
prompt.en: What lights up the sky by day?
prompt.vi: Ban ngày, cái gì làm bầu trời sáng?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of a sunny morning outside.
hint.vi: Em nghĩ tới buổi sáng có nắng ngoài trời nhé.
explanation_correct.en: Yes! Its light reaches the whole sky.
explanation_correct.vi: Đúng rồi! Ánh sáng của nó chiếu khắp bầu trời.
> version giữ 1 (SK-164): K13, giải thích cũ thêm ý khác (đồng ruộng, phố phường); nay nói lý do đáp án (ánh sáng chiếu khắp bầu trời).
explanation_wrong.en: The answer is the Sun. It lights the day.
explanation_wrong.vi: Đáp án là Mặt Trời. Mặt Trời làm ban ngày sáng.
> DOK 1: nhớ lại ô Light. Hai lựa chọn (đèn bàn là món bẫy kệ Chơi, bé đã gặp).
> SK-071 (29/11): kệ cũ bỏ, đèn bàn không còn ở Chơi; bé gặp ảnh đèn bàn lần đầu ở câu này. Đáp án (ảnh ô Học) là ảnh quen duy nhất cạnh một ảnh mới: PM chọn (a) chấp nhận (đèn bàn là vật quen ngoài đời; DOK không đổi) hay (b) đổi lựa chọn sai. Content-editor nghiêng về (a). Brief gốc của ảnh đèn bàn chuyển về `q1_lamp` (khoá `tray_lamp` bỏ cùng thẻ).

#### option q1_sun
correct: true
label.en: the Sun
label.vi: Mặt Trời
image.brief: Dùng lại hình `explore_light`. Từ khoá tìm ảnh (EN): sunlight through trees morning
image.alt.en: Bright rays through green leaves
image.alt.vi: Những tia vàng xuyên qua tán lá

#### option q1_stars
correct: false
feedback.en: We see these twinkle at night.
feedback.vi: Mình thấy sao lấp lánh vào ban đêm.
label.en: the stars
label.vi: các vì sao
image.brief: Dùng lại hình `explore_twinkle` ở bài `bau-troi-ngay-va-dem/cac-vi-sao`. Từ khoá tìm ảnh (EN): bright stars night sky
image.alt.en: Many tiny dots in darkness
image.alt.vi: Nhiều chấm nhỏ trong đêm tối

#### option q1_lamps
correct: false
feedback.en: Street lamps only light up a road.
feedback.vi: Đèn đường chỉ soi sáng con đường.
label.en: street lamps
label.vi: đèn đường
image.brief: Dùng lại hình `explore_lights` ở bài `bau-troi-ngay-va-dem/mat-troi-moc-mat-troi-lan`. Từ khoá tìm ảnh (EN): village street lamps dusk
image.alt.en: Lamps along a village road
image.alt.vi: Hàng đèn dọc đường làng

### q2
id: f7128ccf-d7d2-4a75-a7cf-42b9bc06daec
format: single_choice
version: 2
dok: 1
> dựa trên ô Warm sunshine (câu chính "Sunshine warms us and dries clothes.")
> SK-193 (22/12): đổi từ `true_false` chép câu Học sang ba hình.
prompt.en: What dries our wet clothes?
prompt.vi: Cái gì làm quần áo ướt khô đi?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of washing hung out to dry.
hint.vi: Em nghĩ tới quần áo giặt xong đem phơi nhé.
explanation_correct.en: Yes! Warm sunshine takes the water away.
explanation_correct.vi: Đúng rồi! Nắng ấm làm nước bay đi.
explanation_wrong.en: The answer is sunshine. It is warm.
explanation_wrong.vi: Đáp án là nắng. Nắng thì ấm.

#### option q2_rain
correct: false
feedback.en: Rain makes our clothes even wetter.
feedback.vi: Mưa làm quần áo ướt thêm.
label.en: heavy rain
label.vi: mưa to
image.brief: Dùng lại hình `q4_rain` ở bài `thoi-tiet-va-cac-mua/mua-mua-va-mua-kho`. Từ khoá tìm ảnh (EN): heavy rain street
image.alt.en: Water pouring onto a street
image.alt.vi: Nước mưa trút xuống đường

#### option q2_sunshine
correct: true
label.en: sunshine
label.vi: nắng
image.brief: Dùng lại hình `q3_sunny` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`.
image.alt.en: A bright glow in the sky
image.alt.vi: Quầng sáng chói trên trời

#### option q2_night
correct: false
feedback.en: The night air is cool and dim.
feedback.vi: Ban đêm trời mát và tối.
label.en: the night
label.vi: ban đêm
image.brief: Dùng lại hình `explore_starry` ở bài `bau-troi-ngay-va-dem/cac-vi-sao`. Từ khoá tìm ảnh (EN): starry night meadow
image.alt.en: A dark sky over trees
image.alt.vi: Trời tối trên rặng cây

### q3
id: 20b9e0f1-7539-43e3-a680-a7d0b1a0d743
format: single_choice
version: 2
dok: 1
> dựa trên ô Plants need sun ("Plants grow well in the sunshine."; hình luống rau)
> SK-193 (22/12): bỏ đèn bàn, máy sấy tóc; thay đống đá, đôi dép. Các dòng `>` cũ là lịch sử.
prompt.en: Which one needs sunshine to grow?
prompt.vi: Cái nào cần nắng để lớn?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for something green and living.
hint.vi: Em tìm thứ màu xanh và đang sống nhé.
explanation_correct.en: Yes! Vegetables grow tall in sunny gardens.
explanation_correct.vi: Đúng rồi! Rau lớn nhanh trong vườn có nắng.
explanation_wrong.en: The answer is the vegetables. Plants need sunshine.
explanation_wrong.vi: Đáp án là vườn rau. Cây cần nắng.
> DOK 1: nhớ lại ô Plants need sun. Hai lựa chọn sai là hai món bẫy của kệ Chơi (đồ vật, không lớn lên).
> SK-071 (29/11): hai món bẫy không còn ở Chơi. Đáp án (vườn rau, ảnh ô Học và ảnh giỏ "Helps plants grow") là ảnh quen duy nhất giữa hai ảnh mới; câu cũng dễ hơn một chút vì bé vừa thấy ảnh này trên giỏ cây. PM chọn như câu q1; content-editor nghiêng về chấp nhận (vẫn DOK 1). Brief gốc ảnh máy sấy tóc chuyển về `q3_dryer`.

#### option q3_rocks
correct: false
feedback.en: Rocks stay the same size in sunshine.
feedback.vi: Đá phơi nắng vẫn to như cũ.
label.en: rocks
label.vi: đá
image.brief: Dùng lại hình `q1_rocky` ở bài `nui-song-va-bien/bai-bien-dao-va-vinh`. Từ khoá tìm ảnh (EN): rocky beach
image.alt.en: Grey stones by the sea
image.alt.vi: Những tảng đá xám bên biển

#### option q3_veg
correct: true
label.en: vegetables
label.vi: vườn rau
image.brief: Dùng lại hình `explore_plants`. Từ khoá tìm ảnh (EN): vegetable garden sunshine Vietnam
image.alt.en: Rows of green vegetables
image.alt.vi: Luống rau xanh mướt

#### option q3_sandals
correct: false
feedback.en: Sandals are things. They stay small.
feedback.vi: Dép là đồ vật, dép không lớn lên.
label.en: sandals
label.vi: đôi dép
image.brief: Dùng lại hình `q1_sandals` ở bài `sinh-vat-song-o-dau/vat-song-hay-khong-song`. Từ khoá tìm ảnh (EN): plastic sandals
image.alt.en: A pair of plastic sandals
image.alt.vi: Một đôi dép nhựa

### q4
id: b4a5609a-c298-4aba-be9b-60b025a4bd05
format: single_choice
version: 1
dok: 2
> dựa trên ô Warm sunshine (câu chính "dries clothes" và `fact` "Wet clothes dry fast on sunny days."; dép ướt là cùng việc, áp vào chỗ mới)
prompt.en: Where do wet sandals dry fastest?
prompt.vi: Dép ướt để đâu mau khô nhất?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of where clothes dry fast.
hint.vi: Em nghĩ xem quần áo phơi ở đâu mau khô nhé.
explanation_correct.en: Yes! Sunshine warms and dries the sandals.
explanation_correct.vi: Đúng rồi! Nắng sưởi ấm và làm khô đôi dép.
explanation_wrong.en: The answer is the sunny step. It is warm.
explanation_wrong.vi: Đáp án là bậc thềm có nắng. Chỗ đó ấm.
> DOK 2: áp ý "nắng phơi khô đồ" (ý chính hai) vào một việc mới trong nhà. Ba hình vẽ mới, cùng nét, cùng kiểu một chỗ trống trong nhà, không có dép trong hình (để không lộ đáp án).

#### option q4_cupboard
correct: false
feedback.en: Inside a cupboard, it is dark and cool.
feedback.vi: Trong tủ tối và mát.
label.en: inside a cupboard
label.vi: trong tủ
image.brief: [hình vẽ] Giấy cắt style E, cùng nét với hai hình kia của câu q4 (designer vẽ 20/11 vì không có ảnh hợp lệ): bên trong một cái tủ gỗ mở hé, ngăn tủ tối, có vài cái hộp hay chồng khăn gấp gọn; không nhãn hiệu, không chữ, không người. Ảnh ngang (thẻ ba lựa chọn 5:2, khung 4:3 câu q5). Từ khoá tìm ảnh (EN): inside dark cupboard shelves; open wooden cabinet interior
image.alt.en: Dim shelves inside a wooden cabinet
image.alt.vi: Ngăn tủ gỗ tối mờ
> Hình gốc của bài (câu q5).

#### option q4_step
correct: true
label.en: sunny step
label.vi: bậc thềm có nắng
image.brief: [hình vẽ] Giấy cắt style E, cùng nét với hai hình kia của câu q4: bậc thềm gạch hay xi măng trước cửa nhà, nắng chiếu rực cả bậc, trống trơn; không dép, không người, không chữ. Ưu tiên nhà Việt Nam. Ảnh ngang (thẻ ba lựa chọn 5:2). Từ khoá tìm ảnh (EN): sunny doorstep steps; house front steps sunlight
image.alt.en: Bright steps by a front door
image.alt.vi: Bậc thềm sáng trước cửa nhà
> `alt` không có chữ "wet", "sandals", "dry" · "dép", "ướt", "khô" của câu hỏi.

#### option q4_bathroom
correct: false
feedback.en: This bathroom is dim and damp.
feedback.vi: Phòng tắm này tối và ẩm.
label.en: dim bathroom
label.vi: phòng tắm tối
image.brief: [hình vẽ] Giấy cắt style E, cùng nét với hai hình kia của câu q4: một góc phòng tắm nhỏ ánh sáng mờ, sàn gạch hơi ướt, có xô hay gáo nước; không người, không nhãn hiệu chai lọ, không chữ. Ảnh ngang (thẻ ba lựa chọn 5:2). Từ khoá tìm ảnh (EN): small dim bathroom tiles; bathroom corner bucket
image.alt.en: A small, dim room with tiles
image.alt.vi: Căn phòng nhỏ lát gạch, tối mờ

### q5
id: 2f99e606-5735-4274-8fb7-ee32be4c00c4
format: true_false
version: 2
dok: 2
> dựa trên ô Plants need sun (câu chính "Plants grow well in the sunshine."; hình ruộng ngô xanh trong nắng)
> SK-164 (R vòng 2, 11/12): dựng lại vì q5 cũ ("On cloudy days, the Sun still shines.") trùng w1 ("The Sun is behind the clouds.") về ý, ảnh `explore_cloudy`, hint, đáp án Đúng, và trượt K10 (ô Light không nói gì về mây). Câu mới hỏi ô khác: Plants need sun, `true_false` Sai, DOK 2 (bé áp câu chính vào một chỗ không có nắng, tủ tối, và nhìn hình để bác). Đổi điều được hỏi và đáp án (Đúng → Sai) nên `version` 1 thành 2. Giữ `id`. Câu này là câu cũ trước E2 29/11 ("Plants grow well in a dark cupboard.") nay có hình đối chứng khác, hint khác hẳn w1.
prompt.en: Plants grow well in a dark cupboard.
prompt.vi: Cây lớn tốt trong tủ tối.
image.brief: [ảnh] Khoá manifest `q5` (câu `true_false` không có lựa chọn; SK-179 content-editor 15/12: manifest đổi khoá cũ `q5.q5_sunny_plants` thành `q5`) (designer, Jernej Furman, CC BY 2.0): ruộng ngô xanh mọc dưới nắng, trời có mây; ảnh nói điều ngược lại với câu, bé nhìn để bác. Từ khoá tìm ảnh (EN): green corn field sunshine
image.alt.en: Green corn growing in the sunshine
image.alt.vi: Cây ngô xanh mọc dưới nắng
answer: false
hint.en: Look at where these plants stand.
hint.vi: Em nhìn xem những cây này đứng ở đâu nhé.
explanation_correct.en: These plants grow out in the sun.
explanation_correct.vi: Những cây này lớn ngoài nắng.
explanation_wrong.en: This is false. Plants need sunshine to grow.
explanation_wrong.vi: Câu này sai. Cây cần nắng để lớn.
feedback_true.en: Look! These plants stand in bright sunshine.
feedback_true.vi: Em nhìn kìa! Những cây này đứng giữa nắng sáng.
> DOK 2: áp câu chính ô Plants vào một chỗ mới (tủ tối) và nhìn hình để bác. K10: điều cần để chọn ở câu chính ô Plants need sun và thấy ở hình ruộng ngô trong nắng. K11 (TF): một ý. K12: hint trỏ chỗ nhìn, không nói Đúng/Sai. K13: lý do thấy được (cây ngoài nắng). Không câu nào khác của bài hỏi tủ tối (câu q4 là ba chỗ phơi dép).
> Lịch sử (đã bỏ ở SK-164): q5 "On cloudy days, the Sun still shines." (Đúng; dựa ô Light, hình `explore_cloudy`, hint "Look at the light around the clouds."), khớp w1 nên trùng.
> **E2 29/11 tối (SK-082 danh sách Quiz Explorer, #10 1·q5):** câu cũ "Plants grow well in a dark cupboard." (ngoài chữ ý chính, ghi 1.2; ý "cây cần nắng" đã hỏi sáu lần) thay bằng câu hỏi ý chính một (1.1, trước chỉ có câu DOK 1). Cùng ô, `true_false` (đúng khoá câu 5 ở `## Lộ trình`), DOK 2; đáp án đổi Sai → Đúng. Câu thay, giữ `id` cũ của ô (gắn lại 29/11 đêm), cần `tts` `prompt`, `hint`, giải thích, `feedback_false`.
> Lịch sử (q5 cũ, đã bỏ ở SK-164): DOK 2: áp ý "Mặt Trời cho ánh sáng ban ngày" vào ngày nhiều mây (bé dễ nghĩ mây che thì không còn ánh sáng Mặt Trời). Hình tia nắng xuyên mây là bằng chứng (cũng là hình câu w1, ôn *Thời tiết và các mùa*). Mọi câu EN tối đa tám từ.
> Lịch sử (q5 cũ): đúng khoa học (kiến thức phổ thông, không cần cờ): ngày nhiều mây vẫn sáng vì ánh sáng Mặt Trời xuyên và tán qua lớp mây. Câu không giải thích vì sao.
> Lịch sử (q5 cũ, 29/11 đêm; SK-164 đã giải bằng cách đổi câu): câu này cùng ảnh `explore_cloudy` và gần ý câu w1 ("The Sun is behind the clouds.") cùng bài; w1 hỏi Mặt Trời ở đâu (nhớ lại *Thời tiết*), q5 hỏi trời có còn sáng không (áp ý chính một), nên giữ. Ảnh `explore_cloudy` hai chỗ trong bài (w1, q5).

### q6
id: ec31dc41-42cc-41c5-91db-cc934107f186
format: true_false
version: 2
dok: 2
misconception: safe_to_look_at_sun
> dựa trên ô Keep eyes safe ("Never look right at the Sun.")
> SK-193 (22/12): đổi sang câu Đúng, giữ nguyên ý an toàn; hình là bạn nhỏ đội nón, không nhìn lên trời. Các dòng `>` cũ là lịch sử.
prompt.en: Looking at the Sun can hurt eyes.
prompt.vi: Nhìn thẳng vào Mặt Trời có thể đau mắt.
image.brief: Dùng lại hình `explore_safe`. Từ khoá tìm ảnh (EN): child in sun hat from behind
image.alt.en: A child in a sun hat
image.alt.vi: Bạn nhỏ đội nón đi dưới nắng
answer: true
hint.en: Think how bright the Sun is.
hint.vi: Em nhớ xem Mặt Trời chói thế nào nhé.
explanation_correct.en: Yes! Never look right at the Sun.
explanation_correct.vi: Đúng rồi! Không bao giờ nhìn thẳng vào Mặt Trời.
explanation_wrong.en: This is true. Bright sunlight hurts your eyes.
explanation_wrong.vi: Câu này đúng. Nắng chói làm đau mắt em.
feedback_false.en: Sunlight is too strong for our eyes.
feedback_false.vi: Ánh nắng quá mạnh với mắt mình.
> Câu misconception (`safe_to_look_at_sun`), bằng hình, DOK 2: bé còn nghĩ "nhìn một chút cũng được" sẽ chạm ngón cái lên. Câu chỉ kiểm một việc. Hình là nắng xuyên tán lá, không có người nhìn lên trời (SK-061 quyết định 8: câu Đúng/Sai này không cần ảnh cảnh nguy hiểm).
> Câu gợi ý của ticket "It is OK to look at the Sun." đổi "OK" thành "safe" (không chữ viết tắt). Câu VI tránh "cũng không sao" (có chữ "không", luật Explorer số năm).
> `explanation_correct` là đúng câu `correction` ở `_topic.md` (hai câu ngắn, mỗi câu tối đa tám từ EN), đứng một mình cho thẻ "Ý sai → Ý đúng".
> [CẦN KIỂM] Quan niệm `safe_to_look_at_sun` và độ nguy hiểm (mục Misconceptions ở `_topic.md`).

## Từ vựng

### sun
id: 52ed1316-d5a3-417d-9770-d34b4c65844a
tier: core
term.en: Sun
term.vi: Mặt Trời
example.en: We see the Sun by day.
example.vi: Ban ngày mình thấy Mặt Trời.
image.brief: Dùng lại hình `explore_light`. Từ khoá tìm ảnh (EN): sunlight through trees morning
image.alt.en: Bright rays through green leaves
image.alt.vi: Tia sáng xuyên qua tán lá xanh

### sunshine
id: 4cc27474-8f52-4c8e-a458-5794150b8c3e
tier: core
term.en: sunshine
term.vi: nắng
example.en: Sunshine dries the rice in the yard.
example.vi: Nắng làm khô thóc phơi ngoài sân.
image.brief: Dùng lại hình `tray_rice`. Từ khoá tìm ảnh (EN): rice drying yard Vietnam
image.alt.en: Golden grain spread on a yard
image.alt.vi: Thóc vàng trải trên sân

### bright
id: f474b814-ce79-47b3-84c5-bc1d35abf2a5
tier: extra
term.en: bright
term.vi: sáng
example.en: The morning sky is bright and clear.
example.vi: Trời buổi sáng sáng sủa và trong xanh.
image.brief: Dùng lại hình `explore_light`. Từ khoá tìm ảnh (EN): sunlight through trees morning
image.alt.en: Bright rays through green leaves
image.alt.vi: Tia sáng xuyên qua tán lá xanh

### warmth
id: ffbbf641-5032-4c4b-9a69-b99c0188821e
tier: extra
term.en: warmth
term.vi: hơi ấm
example.en: My cat loves the Sun's warmth.
example.vi: Con mèo nhà em thích hơi ấm của nắng.
image.brief: Dùng lại hình `tray_cat`. Từ khoá tìm ảnh (EN): cat sunbathing
image.alt.en: A cat stretched out in bright light
image.alt.vi: Con mèo nằm duỗi trong vệt sáng
> "light", "warm" đã là từ của *Cây quanh em* bài 2 (và "warm" ở *Thời tiết và các mùa* bài 6) nên bài này dùng "bright", "warmth".

## Thưởng

### sun_card
id: 21566b2a-9cc7-4fdb-8d6c-0bc66f21cd49
set: sky
rarity: common
name.en: The Sun
name.vi: Mặt Trời
tag.en: Light and warmth for all
tag.vi: Ánh sáng và hơi ấm cho muôn loài
fact.en: The Sun is huge, but very far away.
fact.vi: Mặt Trời rất to, nhưng ở rất xa.
image.brief: [ảnh] Mặt Trời buổi sáng sớm nhìn qua lớp mây mỏng hay màn sương, vầng tròn dịu màu vàng nhạt không chói, phía dưới là rặng tre hay cánh đồng; ảnh không chụp qua kính lọc (không quả cầu cam có vết đốm), không người, không chữ. Khung vuông, vầng Mặt Trời nằm giữa. Từ khoá tìm ảnh (EN): sun through haze morning; hazy sun over field; sun behind thin clouds
image.alt.en: A soft, pale disc in a hazy sky
image.alt.vi: Vầng tròn dịu trên bầu trời mờ sương
> Bộ mới `set: sky` (SK-061 quyết định 9; ios-dev thêm khoá `collectible.set.sky`). Fact mô tả khoảng cách, cùng ý với `stars_are_tiny` bài 5; không nói Mặt Trời là một ngôi sao (Discoverer #7).
> [CẦN KIỂM] Mặt Trời rất to (đường kính khoảng một trăm lần Trái Đất) nhưng ở rất xa; ảnh nhìn qua mây, sương không làm bé nghĩ nhìn thẳng được (nếu người duyệt lo, đổi sang ảnh nắng qua tán cây).

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q1, q2, q3, q6, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** ảnh chụp (CC0, PD, PDM, CC BY có ghi công), trừ bốn hình vẽ giấy cắt designer vẽ 20/11 (`explore_safe`, `q4_cupboard`, `q4_step`, `q4_bathroom`; mục `own`).
- **Mặt Trời:** chỉ qua tán cây (`explore_light`), qua sương mây mỏng (`sun_card`). Không ảnh chói cả khung, không ảnh qua kính lọc, không người nhìn lên trời (SK-061 khuyến nghị designer 3).
- **Một câu, một kệ, một loại hình:** kệ Chơi sáu ảnh; câu q1, q3 ảnh đã gặp; câu q4 ba hình vẽ mới cùng kiểu (một chỗ trống trong nhà, không có dép).
- **Ảnh mới (mười hai):** `explore_light`, `explore_warm`, `explore_safe`, `explore_plants`, `tray_rice`, `tray_cat`, `tray_lamp`, `tray_dryer`, `q4_cupboard`, `q4_step`, `q4_bathroom`, `sun_card`. Các ảnh `explore_light`, `explore_warm`, `explore_safe`, `explore_plants`, `tray_rice`, `tray_cat` là hình gốc của chủ đề (bảng Hình dùng chung ở `_topic.md`): giữ đúng key và `alt`.
- **Dùng lại:** `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha` `w1` (hàng rào tre); `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay` `explore_cloudy` (w1); `cay-quanh-em/cay-can-gi-de-lon` `explore_needs` (w2).
- **Trẻ trong ảnh:** `explore_safe` chụp từ phía sau, không thấy mặt.
- **Không chữ, không logo:** đèn bàn, máy sấy, quần áo, nón.
- **Màu:** Học: Light `vang_hoe`, Warm sunshine `nau_dat`, Keep eyes safe `do_son`, Plants need sun `gi_dong`. Giỏ (SK-071, 29/11): Làm khô đồ `vang_hoe`, Giúp cây lớn `gi_dong`, Sưởi ấm con vật `nau_dat` (nhóm Chạy bằng điện `do_son` bỏ).
- **Màn giỏ (SK-071 bước 2):** "Dries things" là ảnh quần áo phơi (`explore_warm`; thẻ: thóc phơi), "Helps plants grow" là ảnh vườn rau (`explore_plants`; thẻ: chậu cây bên cửa sổ, lúa non), "Warms animals" là ảnh thằn lằn bóng trên đá (`khung-long/khung-long-la-gi` `w3_lizard`, Discoverer; thẻ: mèo sưởi nắng). Giỏ và kệ toàn ảnh chụp. Khung vuông: quần áo thấy cả dây phơi; vườn rau thấy luống, khác hẳn chậu cây trong nhà và ruộng lúa; thằn lằn thấy nắng trên đá (dòng `>` dưới giỏ).
- **Việc ảnh (mục ảnh `content/images/explorer/bau-troi-ngay-va-dem/mat-troi-cho-anh-sang-va-hoi-am.json`):** chuyển `tray.tray_lamp` → `q1.q1_lamp`, `tray.tray_dryer` → `q3.q3_dryer` (cùng ảnh, cùng crop). Thêm mục giỏ dùng lại ảnh có sẵn: `tray_dry` (`explore_warm`), `tray_grow` (`explore_plants`), `tray_warm` (Discoverer `khung-long/khung-long-la-gi` `w3_lizard`; chép mục nếu `same_as` không sang được nhóm tuổi khác). Thêm thẻ: `tray_window` (`cay-quanh-em/cay-can-gi-de-lon` `explore_needs`), `tray_young_rice` (`sinh-vat-song-o-dau/noi-song-cua-cay` `tray_rice`). Bỏ: `tray.tray_clothes`, `tray.tray_veg`. Giữ: `tray_rice`, `tray_cat` (hình gốc, bài 2 trỏ tới). Không cần ảnh mới.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), sau khi đổi giỏ; chốt sau khi chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `explore_warm` quần áo phơi | Học, giỏ "Dries things", q2 | 3 (thẻ thành giỏ, không tăng) |
  | `explore_plants` vườn rau | Học, giỏ "Helps plants grow", q3_veg | 3 (thẻ thành giỏ, không tăng) |
  | `explore_light` nắng qua tán lá | Học, q1_sun, q6, từ `sun`, từ `bright` | 5 (không dùng ở Chơi; quá từ trước, SK-077) |
  | `tray_rice` thóc phơi, `tray_cat` mèo | thẻ, từ `sunshine` / từ `warmth` | 2 mỗi ảnh |
  | `q1_lamp` đèn bàn | q1, q3 | 2 (trước ba, bỏ thẻ) |
  | `cay-quanh-em/cay-can-gi-de-lon` `explore_needs` | w2, thẻ chậu cây | 2 |
  | `q3_dryer`, `w3_lizard`, `sinh-vat-song-o-dau/noi-song-cua-cay` `tray_rice` | một chỗ | 1 mỗi ảnh |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (sun, sunshine). Chơi `sort_into_groups` (SK-071 bước 2, 29/11): ba giỏ (`tray_dry`, `tray_grow`, `tray_warm`, theo thứ tự mở), bốn thẻ (một, hai, một), không món bẫy. Khởi động `true_false` (w1 Đúng, w2 Đúng). Quiz `single_choice` (q1 hai lựa chọn; q3, q4 ba lựa chọn), `true_false` (q2 Đúng, q5 Sai, q6 Sai). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`safe_to_look_at_sun`). Không có `labels` ở câu `true_false`.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Dries things" mở; chạm Lúa non → thẻ về kệ, đọc `feedback` ("Look! It is still green, in the field."); chạm Phơi thóc → giỏ đóng, giỏ "Helps plants grow" mở; chạm Mèo sưởi nắng → thẻ về kệ, đọc `feedback` ("How does the cat feel, lying there?"); chạm Chậu bên cửa sổ, Lúa non → giỏ đóng, giỏ "Warms animals" mở; chạm Mèo sưởi nắng → `done` và mũi tên sang Quiz.
- *(Lịch sử, khay SK-072 trước 29/11: Phơi quần áo, Vườn rau, Mèo sưởi nắng → `balanced`; kéo Đèn bàn hay Máy sấy tóc vào khay → bị từ chối, đọc `has_limited`.)*
- **Khởi động trỏ sang chủ đề khác:** w1 → `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`, w2 → `cay-quanh-em/cay-can-gi-de-lon` (đã có id).
- **Thẻ thưởng:** `sun_card`, bộ mới `sky` (cần khoá `collectible.set.sky`).
- **Từ EN có thể ngoài Starters/Movers:** sunshine, warmth, sunglasses, daylight, cupboard, sandals, damp, dim, electricity, hair dryer, haze. Nghe thử giọng VI đọc "sáng bừng", "tối om", "sưởi nắng".
