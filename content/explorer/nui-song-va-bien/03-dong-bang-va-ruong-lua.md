---
id: 1d63067e-e932-4b35-b4fe-b9d608cc3315
topic: nui-song-va-bien
slug: dong-bang-va-ruong-lua
order: 3
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Plains
vi: Đồng bằng
> Giữ đúng tên ở `content/syllabus.json` (key `new-mountains-rivers-and-seas`, bài số ba). `id` là `lesson_id` của danh mục.
> SK-075 (27/11, nháp AI, G2, G5; PM chốt theo đề xuất, Quyết định 3): tên cũ "Plains and rice fields" · "Đồng bằng và ruộng lúa". Tên mới gọi đúng địa hình bài dạy, theo khuôn tên một từ như bài 6 "Caves" · "Hang động". Slug `dong-bang-va-ruong-lua`, `id`, số bài giữ (slug là khoá nội bộ). Phiên chính sửa `content/syllabus.json`; PM sửa `syllabus.md`.

## Mục tiêu
en: I can tell what a plain looks like.
vi: Em nhận ra được đồng bằng.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ngày 19/11/2026, ticket SK-058; rà lại theo rubric K1–K16 ngưỡng Explorer ở lô SK-163 (11/12/2026, vòng 1, Y). Mọi dòng `id:` khác để trống.
> SK-075 (27/11): Mục tiêu giữ (đã nói đồng bằng chung). Hệ quả: `content/syllabus.json` (tên bài), `_topic.md` (bảng bài, ghép ý chính), `04-song-va-ho.md` w1 và `06-hang-dong.md` w3 (trỏ bài này; không đổi chữ, căn cứ vẫn còn: ý chính một, câu chính ô Plain).
> SK-058 khuyến nghị 8 (nguyên tắc N1, N5): trọng tâm là **đồng bằng**, một địa hình tự nhiên; ruộng lúa chỉ là hình quen để bé nhận ra đồng bằng. Không dạy trồng, cấy, gặt lúa (Discoverer #11 bài 4, lúa làm ví dụ; lộ trình 22/11). Không ruộng bậc thang ở bất kỳ chỗ nào (ruộng bậc thang nằm trên núi). Không phù sa, không vì sao có đồng bằng (Discoverer #10).

## Ý chính
1.en: Wide, flat land is a plain.
1.vi: Đất rộng và bằng phẳng gọi là đồng bằng.
2.en: Plains are often near big rivers.
2.vi: Đồng bằng thường ở gần những con sông lớn.
3.en: Farms, villages and towns are on plains.
3.vi: Trên đồng bằng có ruộng đồng, làng xóm và phố xá.
> K1–K16 (SK-163, 11/12): K1 Đ (ô đầu `> K1, K3:`) · K2 Đ · K3 Đ · K4 Đ (không ý trừu tượng) · K5 Đ (trục; ô Plain, Near rivers, Villages and towns, Rice fields) · K6 Đ · K7 soát ở tester · K8, K9 Đ (ý 1 viết lại phần tả trước, tên "plain" sau, 6 từ; ghép ô Plain vẫn bốn từ chung: wide, flat, land, plain) · K10 Đ (có dòng) · K11 Đ · K12 Đ (hint q4 đổi, 6 từ, không nêu lúa hay đáp án) · K13 Đ · K14 0–1 ("plain" đã học ở bài 1; "delta" thẻ thưởng nếu máy đếm) · K15 Đ · K16 Đ. G5 Đ: Hanoi cạnh đồng bằng Bali, `fact` Bắc Mỹ, châu Phi.
> version giữ 1 (SK-163): chỉ đổi lời (ý chính 1, hint q4); câu hỏi, lựa chọn, đáp án giữ.
> Từ cụ thể tới trừu tượng: hình dáng đồng bằng, rồi đồng bằng nằm cạnh gì (sông), rồi trên đồng bằng có gì (ruộng, làng, phố). Ý chính ba mang ý sửa `plain_is_one_field`.
> SK-075 (27/11, G2, G5): ý chính ba cũ "Rice fields, villages and towns are on plains." · "Trên đồng bằng có ruộng lúa, làng xóm và phố xá.". "Farms" · "ruộng đồng" là ý chung của thế giới (lúa ở châu Á, lúa mì ở đồng bằng Bắc Mỹ: `fact` ô "Rice fields"). Ruộng lúa giữ bên trong ô Học "Rice fields", câu w2, q3, kệ Chơi, từ `rice_field`, đứng cạnh `fact` "Many farms grow food on plains." (nguồn Mỹ) và ảnh đồng bằng Bali. Bảy từ EN.
> Ghép ý chính sau SK-075 (theo `validate --key-points` 28/11): ý một → Plain (`plain`, `wide`, `flat`, `land`), ý hai → Near rivers (năm từ), ý ba → Villages and towns (`villag`, `town`, `plain`; ô Rice fields nay chỉ chung `plain`). Kết quả như cũ, ý ba nay thắng rõ hơn.
> Ghép với ô Học (`KeyPointPictures.match`): ý 1 → Plain (bốn từ chung), ý 2 → Near rivers (năm), ý 3 → Villages and towns (ba: villag, town, plain; ô Rice fields cũng ba nhưng không hơn, máy chọn ô cùng thứ tự). Ô Rice fields không ghép. Lượt sửa 19/11 (tester n1): đổi chỗ hai ô cuối, Villages and towns lên thứ ba, để thẻ ôn ý chính ba có hình làng chứ không phải "một cánh đồng".
> [CẦN KIỂM] "Đồng bằng thường ở gần sông lớn": đúng với hai đồng bằng lớn của Việt Nam (sông Hồng, sông Mê Kông); có đồng bằng ven biển nhỏ ở miền Trung. Bài nói "often" · "thường", không nói vì sao.

## Khởi động

> Hai câu: w1 ôn bài trước (núi và đồi); w2 ôn *Thời tiết và các mùa* bài 4 (ruộng lúa xanh nhờ mưa), dùng đúng ảnh ruộng lúa bé sắp gặp lại ở ô Học.

### w1
id: 48e7d736-a631-44a2-8620-f380bb19f302
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: nui-song-va-bien/nui-va-doi
> ôn bài nui-song-va-bien/nui-va-doi, ô Hill (câu chính "Hills are lower and rounder than mountains.").
prompt.en: Which one is a hill?
prompt.vi: Hình nào là quả đồi?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look at the shape of each top.
hint.vi: Em nhìn hình dáng đỉnh của mỗi nơi nhé.
explanation_correct.en: Yes! A hill is easy to walk up.
explanation_correct.vi: Đúng rồi! Đi bộ lên đồi khá dễ.
explanation_wrong.en: The answer is the hill. It is low and round.
explanation_wrong.vi: Đáp án là quả đồi. Đồi thấp và tròn.
> Ôn ý chính hai bài 2. Khác câu q1 bài 2 ("Which one is a mountain?"): hỏi phía kia của cặp núi, đồi.

#### option w1_mountain
correct: false
feedback.en: This mountain is tall and steep.
feedback.vi: Ngọn núi này cao và dốc đứng.
label.en: mountain
label.vi: ngọn núi
image.brief: Dùng lại hình `tray_mountain` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): steep mountain peak clouds
image.alt.en: A tall, steep mountain
image.alt.vi: Ngọn núi cao, sườn dốc đứng

#### option w1_hill
correct: true
label.en: hill
label.vi: quả đồi
image.brief: Dùng lại hình `tray_hill` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): round green hill
image.alt.en: A low, round, green slope
image.alt.vi: Sườn đất thấp, tròn, xanh mướt

### w2
id: 2b1686b2-477e-4b02-b13a-fe41a2e825a6
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: thoi-tiet-va-cac-mua/mua-mua-va-mua-kho
> ôn bài thoi-tiet-va-cac-mua/mua-mua-va-mua-kho, ô Fields (câu chính "Rain makes the rice fields green."); ảnh ruộng lúa đúng ô đó.
prompt.en: Rain makes the rice fields dry.
prompt.vi: Mưa làm ruộng lúa khô cạn.
image.brief: Dùng lại hình `q2_rice` ở bài `discoverer/khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): green rice paddy field Vietnam wide view
image.alt.en: A green rice field
image.alt.vi: Ruộng lúa xanh
answer: false
hint.en: Think what plants need to grow.
hint.vi: Em nghĩ xem cây cần gì để lớn nhé.
explanation_correct.en: Rain makes the rice fields green.
explanation_correct.vi: Mưa làm ruộng lúa xanh tốt.
explanation_wrong.en: This is false. Rain keeps the fields wet.
explanation_wrong.vi: Câu này sai. Mưa giữ cho ruộng có nước.
feedback_true.en: These rice plants look green and wet.
feedback_true.vi: Lúa ở đây xanh tốt, đẫm nước.
> Ôn câu chính ô Rice fields của #5 bài 4 ("Rain makes the rice fields green."), viết lại thành câu khẳng định đáp án Sai; `explanation_correct` là đúng câu đó, đứng một mình. Không dạy mùa mưa.

## Học

> Câu hỏi trục: What is a plain like? · Đồng bằng trông thế nào?
> Bốn ô, từ hình dáng đồng bằng (ảnh nhìn từ trên cao) tới những gì có trên đồng bằng.
> SK-070 lô 4 (27/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Quyết định 44: bốn `fact` nói về đồng bằng nói chung, không nhắc lúa, ruộng, Việt Nam (SK-075 sẽ đổi tên bài và ý chính ba). Câu q4 (DOK 2, "Which land is easier to walk across?") trước dựa vào ví dụ ba ô Plain ("easy to walk across"); nay bé suy từ câu chính ô Plain ("wide, flat land") và ảnh đồi dốc của lựa chọn kia, đúng DOK 2; gợi ý q4 (đi lên dốc và đi trên đất bằng) đỡ thêm. Câu q2, q3, q6 đúng chữ câu chính các ô Near rivers, Rice fields, Villages and towns. Không `fact` nào nói câu sửa q6 (`plain_is_one_field`, Quyết định 26). Bảng hệ quả ở SK-070 mục "Content-editor lô 4".
> Chữ cần dạy trước khi hỏi (trước SK-070): "easy to walk across" (q4) ở ô Plain; "big rivers" (q2) ở ô Near rivers; "rice needs flat, wet fields" (q3) ở ô Rice fields; "villages", "towns" (q6) ở ô Villages and towns.

### explore
id: b28a189d-2632-492b-91d4-5ba61b25fcb4
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_plain
label.en: Plain
label.vi: Đồng bằng
color: vang_hoe
> K1, K3: `explore_plain` (ruộng trải dài tít tắp) cho thấy đất rộng và bằng; "plain" đã gặp ở ô Flat land bài 1, câu chính tả ý ngay khi ảnh hiện nên không là thuật ngữ mới.
sentence.en: A plain is wide, flat land.
sentence.vi: Đồng bằng là vùng đất rộng và bằng phẳng.
fact.en: A plain has no big hills.
fact.vi: Đồng bằng không có đồi núi lớn.
> SK-163 (11/12, vòng 2, K3): `fact` cũ "Some zebras are called plains zebras." bỏ vì hình ô không có ngựa vằn; nay nói điều thấy trong hình (đất phẳng, không đồi núi gần). Các dòng `>` về ngựa vằn ngay dưới là lịch sử. `fact` sáu từ. Từ ngoài: không. Không câu Quiz dựa vào `fact` này.
> Đã kiểm SK-111 (San Diego Zoo Wildlife Alliance, National Geographic) Ngựa vằn đồng bằng (*Equus quagga*, plains zebra) là loài ngựa vằn phổ biến nhất, sống ở đồng cỏ, xavan châu Phi. Nguồn (đã mở 27/11): San Diego Zoo Wildlife Alliance, "Zebra", https://animals.sandiegozoo.org/animals/zebra ("Plains zebras are the most abundant and the smallest of the three zebra species."); National Geographic, "Plains zebra", https://www.nationalgeographic.com/animals/mammals/p/plains-zebra ("Plains zebras are the most common species."). Animal Diversity Web chỉ ghi tên "Burchell's zebra", không dùng. Khớp, không đổi câu.
> Luật 7: ảnh ô là đồng bằng trồng cây nhìn từ flycam, không có ngựa vằn (một ô duy nhất của bài nói con vật ngoài ảnh, Quyết định 40). Quyết định 44: nói đồng bằng nói chung, không lúa, ruộng, Việt Nam. Không chữ "walk", "easy", "steep", "field" của câu q4, q5, q6 (DOK 2). Không chép ví dụ. Câu chính sáu từ, `fact` sáu từ (chữ in mười hai). Từ ngoài: "zebras" (?).
image.brief: [ảnh] Đồng bằng chụp từ flycam hay máy bay, nhìn chếch xuống: rất nhiều thửa ruộng xanh phẳng chia ô, vài con kênh hay một dòng sông nhỏ, vài cụm làng có mái nhà và cây xanh nằm giữa ruộng, đất phẳng trải tới chân trời; không núi gần, không đồi; không ruộng bậc thang; không ảnh vệ tinh, không thấy bờ biển; không người nhìn rõ, không chữ, không biển quảng cáo. Ưu tiên đồng bằng sông Cửu Long hay đồng bằng sông Hồng (`alt` không nêu tên nơi). Ảnh ngang có khoảng trống (khung vuông Học, kệ Chơi; thẻ ba lựa chọn 5:2 q1; thẻ hai lựa chọn 17:10 q4; khung 4:3 q5, q6; thẻ `order_sequence` vuông bài 6). Từ khoá tìm ảnh (EN): Mekong Delta fields aerial; Red River Delta aerial; flat farmland aerial Vietnam
image.alt.en: Fields stretching far away
image.alt.vi: Ruộng đồng trải dài tít tắp
examples.1.en: fields stretch far away
examples.1.vi: ruộng đồng trải dài tít tắp
examples.2.en: roads run long and straight
examples.2.vi: đường đi dài và thẳng
examples.3.en: easy to walk across
examples.3.vi: đi bộ qua rất dễ
> Hình gốc của cả chủ đề (q1, q4, q5, q6, từ `plain`, `wide`; bài 4 w1; bài 6 q4, w3; không vào kệ Chơi từ lượt sửa 19/11). Ảnh đã chọn (designer 19/11, lệch 3): đồng bằng trồng lúa nhìn từ flycam ở Bali, Indonesia (CC0), có đường thẳng, hàng dừa và nhà ở dải trên (tester c7; designer cắt lấy nửa phải để bỏ bờ thửa bậc nhẹ); không có ảnh đồng bằng Việt Nam nhìn từ trên cao hợp giấy phép. Chữ bé nghe không nói ảnh là Việt Nam; câu q6 `feedback_true` nói "houses stand among these fields". `alt` không có chữ "plain", "flat" · "đồng bằng", "bằng phẳng" vì câu q1, bài 6 w3 hỏi bằng các chữ đó.
> Ví dụ ba dạy trước câu q4.

#### group explore_near_rivers
label.en: Near rivers
label.vi: Gần sông
color: cham
sentence.en: Plains are often near big rivers.
sentence.vi: Đồng bằng thường ở gần những con sông lớn.
fact.en: On flat land, rivers bend like a snake.
fact.vi: Ở chỗ đất bằng, sông uốn lượn như con rắn.
> Đã kiểm SK-111 (National Park Service, UC Davis LibreTexts) Trên vùng đất bằng (đồng bằng), sông thường chảy uốn khúc thành nhiều khúc quanh (meander). Nguồn (đã mở 27/11): National Park Service, "Meandering stream", https://www.nps.gov/articles/meandering-stream.htm ("A meandering stream has a single channel that winds snakelike through its valley"); University of California Davis, GEL 109 (LibreTexts), "Meandering Rivers", https://geo.libretexts.org/Courses/University_of_California_Davis/GEL_109%3A_Sediments_and_Strata_(Sumner)/Textbook_Construction/Meandering_Rivers ("Meandering Rivers are located on flat terrain that reduces the flow speed of water, allowing the river to curve or "meander"."). NPS cũng có chữ "snakelike". National Geographic Education "Meander" trả 404. Khớp, không đổi câu.
> Khớp ảnh (sông uốn lượn qua đồng ruộng nhìn từ trên cao). Không nói phù sa, không nói sông làm ra đồng bằng (`_topic.md` ranh giới). Không chép ví dụ ("big rivers bring water to fields", "boats carry rice and fruit", "villages sit along the river"). Quyết định 44: không lúa, ruộng. Câu chính sáu từ, `fact` tám từ (chữ in mười bốn). Từ ngoài: "bend" (?), "snake" (Starters).
image.brief: Dùng lại hình `explore_water` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): winding river aerial fields
image.alt.en: Water winding through rice fields
image.alt.vi: Dải nước uốn lượn qua ruộng lúa
examples.1.en: big rivers bring water to fields
examples.1.vi: sông lớn đưa nước về ruộng
examples.2.en: boats carry rice and fruit
examples.2.vi: thuyền chở lúa gạo, hoa quả
examples.3.en: villages sit along the river
examples.3.vi: làng xóm nằm dọc bờ sông
> Không nói phù sa, không nói "sông làm ra đồng bằng" (Discoverer #10). Tên sông Hồng, sông Mê Kông để bài 4.

#### group explore_village
label.en: Villages and towns
label.vi: Làng và phố
color: nau_dat
sentence.en: Many villages and towns are on plains.
sentence.vi: Nhiều làng xóm và phố xá nằm trên đồng bằng.
fact.en: Houses stand close together in towns.
fact.vi: Trong thị trấn, nhà cửa đứng sát nhau.
> SK-163 (11/12, vòng 2, K3): `fact` cũ "Seen from up high, towns glow at night." bỏ vì hình ô là làng ban ngày; nay nói điều thấy (nhà cửa san sát). Các dòng `>` về đèn đêm ngay dưới là lịch sử. `fact` sáu từ. Từ ngoài: không. Không câu Quiz dựa vào `fact` này.
> Đã kiểm SK-111 (NASA Black Marble, ESA) Ban đêm, nhìn từ máy bay hay từ vũ trụ, thành phố, thị trấn là những đốm sáng đèn. Nguồn (đã mở 27/11): NASA, "Black Marble", https://www.nasa.gov/black-marble ("The night side of our planet twinkles with light, and the first thing to stand out is the cities."); European Space Agency, "Night lights", https://www.esa.int/ESA_Multimedia/Images/2013/10/Night_lights ("Photograph taken from onboard the International Space Station showing a nighttime Paris and London." · "London and Paris brighten up a European night"). Nguồn nói thành phố lớn; câu nói "towns" (nới nhẹ, chấp nhận). Link Earth Observatory cũ chuyển về trang chủ, NOAA NCEI 404. Khớp, không đổi câu. Câu không nói "từ vũ trụ" (ranh giới Discoverer #7).
> Luật 7: ảnh ô là làng ban ngày; câu nói lúc ban đêm, ảnh không thấy, không trái ảnh. Nối ý "từ trên cao" của bài 1. Không nói "đồng bằng chỉ là một cánh đồng" hay "có làng, có phố" (câu sửa q6 `plain_is_one_field`, Quyết định 26; câu chính đã mang ý có làng, phố). Không nêu tên nơi (G5), không chép ví dụ ("Hanoi lies on a plain", "roads link the villages", "many people live on plains"). Câu chính bảy từ, `fact` tám từ (chữ in mười lăm). Từ ngoài: "glow" (?).
image.brief: [ảnh] Một làng quê trên đồng bằng chụp từ xa hay từ flycam: mái nhà giữa luỹ tre, cây xanh, xung quanh là ruộng phẳng, có thể thấy một con đường làng; đất phẳng, không núi đồi gần; không người nhìn rõ, không biển hiệu, không chữ. Ảnh ngang có khoảng trống. Từ khoá tìm ảnh (EN): Vietnamese village rice fields; village bamboo rice paddies aerial; rural village Vietnam
image.alt.en: Houses among trees and fields
image.alt.vi: Nhà cửa giữa cây xanh và ruộng
examples.1.en: Hanoi lies on a plain
examples.1.vi: Hà Nội nằm trên đồng bằng
examples.2.en: roads link the villages
examples.2.vi: đường nối các làng với nhau
examples.3.en: many people live on plains
examples.3.vi: nhiều người sống ở đồng bằng
> Ảnh mới (kệ Chơi, từ `village`). Ô mang ý sửa `plain_is_one_field`.
> Ảnh đã chọn (designer 19/11, lệch 4): làng Hahoe (Hàn Quốc, CC0) nhìn từ trên cao, mái nhà giữa cây xanh, không thấy ruộng; ảnh làng Việt Nam hợp giấy phép đều có núi sau lưng. `alt` cũ "Houses among trees and fields" · "Nhà cửa giữa cây xanh và ruộng" → "Houses among the trees" · "Nhà cửa giữa cây xanh" (chung chung, không nói làng Việt Nam, không nói ruộng). Brief trên giữ làm mô tả lúc tìm; chữ bé nghe của ô không tả ảnh (ví dụ là lời chung), nên không đổi.
> Ảnh lượt 2 (designer 19/11, c6): làng ở Quảng Ngãi (Flickr, CC0), nhà mái tôn giữa luỹ tre, cây xanh, hàng dừa, ruộng lúa xanh phẳng phía trước, đã cắt bỏ dải núi mờ. `alt` trả lại "Houses among trees and fields" · "Nhà cửa giữa cây xanh và ruộng" (khớp ảnh). Câu ví dụ từ `village` đổi theo ảnh (không có cây đa).
> Ví dụ một là tên nơi chỉ ở lời, không gắn với ảnh (mục Pháp lý và tên nơi ở `_topic.md`). Nếu PM áp khuyến nghị 6 cho mọi tên nơi thì đổi thành "big cities lie on plains, too" · "thành phố lớn cũng nằm trên đồng bằng".
> [CẦN KIỂM] Hà Nội nằm trên đồng bằng sông Hồng; đồng bằng là nơi đông dân.

#### group explore_rice
label.en: Rice fields
label.vi: Ruộng lúa
color: gi_dong
sentence.en: Many rice fields grow on the plains.
sentence.vi: Trên đồng bằng có nhiều ruộng lúa.
fact.en: Many farms grow food on plains.
fact.vi: Nhiều nông trại trồng lương thực trên đồng bằng.
> Đã kiểm SK-111 (National Geographic Education, USDA ERS) Đồng bằng là đất trồng trọt tốt; nhiều nông trại nằm trên đồng bằng. Nguồn (đã mở 27/11): National Geographic Education, "Plain", https://education.nationalgeographic.org/resource/plain/ ("Flood plains are often rich in nutrients and create fertile farmland." · "most tallgrass prairies have been plowed under and are now farmland or pasture."); USDA Economic Research Service, "Wheat sector at a glance", https://www.ers.usda.gov/topics/crops/wheat/wheat-sector-at-a-glance (lúa mì đông "is grown primarily in the Great Plains (northern Texas through Montana)" · "accounts for about 40 percent of total U.S. wheat production"). Britannica 403, không dùng.
> Đổi 27/11 (chốt nguồn): bản trước "Lots of our food grows on plains." · "Nhiều thức ăn của mình được trồng trên đồng bằng." chỉ đỡ một phần (hai nguồn nói đồng bằng là đất trồng trọt, không nguồn nào nói "phần lớn thức ăn của ta"). Câu mới theo câu thay của agent web, đỡ đủ bởi hai trích trên. Quyết định 44: câu nói đồng bằng nói chung, không có "rice", "lúa", "ruộng", "Vietnam", "Việt Nam" (tên ô và câu chính vẫn có "ruộng lúa"; SK-075 sẽ sửa); VI dùng "nông trại", "lương thực", không "ruộng". Ảnh ô là ruộng lúa xanh; câu không trái ảnh. Gần khuôn câu chính ("Many rice fields grow on the plains."): chung "Many", "grow", "on", "plains", không chung ba chữ liền; `fact` nói rộng hơn (nông trại, thức ăn nói chung), giữ được khi SK-075 đổi câu chính. Không nói "one big field" hay "fields, villages and towns" (câu q6, Quyết định 26). Không chép ví dụ ("rice needs flat, wet fields", "egrets look for fish here", "green, then golden"). Câu chính bảy từ, `fact` sáu từ (chữ in mười ba). Từ ngoài: không ("farms", "food" trong Starters/Movers).
image.brief: Dùng lại hình `q2_rice` ở bài `discoverer/khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): green rice paddy field Vietnam wide view
image.alt.en: A green rice field
image.alt.vi: Ruộng lúa xanh
examples.1.en: rice needs flat, wet fields
examples.1.vi: lúa cần ruộng phẳng, có nước
examples.2.en: egrets look for fish here
examples.2.vi: cò trắng tìm cá trên ruộng
examples.3.en: green, then golden
examples.3.vi: lúa xanh rồi chín vàng
> Ruộng lúa là hình quen (SK-058 khuyến nghị 8). Ví dụ ba chỉ là màu nhìn thấy, không dạy gặt.
> SK-075 (27/11, G5): ô giữ. Ruộng lúa là ví dụ bên trong ô Học (không còn ở tên bài, ý chính); `fact` "Many farms grow food on plains." là ví dụ nơi khác (đồng bằng Bắc Mỹ trồng lúa mì, nguồn USDA) đứng cạnh. `fact` không đổi (Quyết định 44 SK-070 đã chuẩn bị cho lượt này).
> Lượt sửa 19/11 (tester C1): câu chính cũ "Green rice fields cover the plains." · "Ruộng lúa xanh phủ khắp đồng bằng." nói ruộng phủ kín đồng bằng, đá với câu q6 (`plain_is_one_field`). Ô chuyển xuống thứ tư (tester n1).
> [CẦN KIỂM] Lúa nước cần ruộng phẳng, giữ được nước; cò trắng kiếm cá trên ruộng.

### new_words
id: 56793e64-2761-4ebb-a4ae-4cf5a51dc591
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: plain, rice_field

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): hai giỏ "On a plain" · "Trên đồng bằng" (ruộng lúa, làng quê, dòng sông), "Up high" · "Trên cao" (ngọn núi, quả đồi). Năm thẻ, ba và hai. Thẻ sai không vào giỏ; xếp hết năm thẻ là xong.
> **Lệch luật "mỗi nhóm `required` một giỏ" (PM chốt qua đêm, Duy xem lại):** ba nhóm cũ (Ruộng lúa, Làng xóm, Sông) gộp thành giỏ "On a plain"; nhóm `limit` "Not on a plain" (núi, đồi) thành giỏ thật "Up high". Lý do: (1) tên ba nhóm cũ gọi đúng tên thẻ (trái quy ước tên giỏ số sáu) và ảnh ô Học của chúng đều là thẻ (ruộng lúa, làng) nên không có ảnh giỏ hợp lệ; (2) ranh giới đồng bằng với đất cao là ý chính một ("A plain is wide, flat land."), như PM chốt cho nhóm `limit` là ý chính; (3) giỏ "On a plain" nhận cả ruộng, làng lẫn sông, nên bé xếp đủ ba thứ vào một đồng bằng: **lấy lại phần ý chính ba SK-072 làm mất** (sửa `plain_is_one_field`).
> **Bỏ thẻ lúa non** (`tray_young_rice`): hai giỏ thì mỗi giỏ hai tới ba thẻ; lúa non cùng ý với ruộng lúa. Thẻ là "Dùng lại hình" (gốc `tray_rice` ở bài `sinh-vat-song-o-dau/noi-song-cua-cay`), không chỗ nào trỏ vào khoá của bài này. Không món bẫy nào bị bỏ (nhóm bẫy cũ nay là giỏ), nên không cần kiểm Quiz cho ý bẫy.
> Thứ tự giỏ: "On a plain" trước, "Up high" sau. Làng, sông cũng có ở vùng núi: chúng vào giỏ đồng bằng trước khi giỏ "Up high" mở, nên không có lần từ chối nào trái với điều bé biết. Núi, đồi bị từ chối ở giỏ đầu: đúng chỗ bé cần nghĩ (đồng bằng là đất phẳng).
> Ảnh giỏ: ô Học Plain (`explore_plain`) đã dùng bảy chỗ, ô Rice fields và Villages là thẻ, ô Near rivers (sông Tràng An) có núi đá; nên giỏ "On a plain" dùng đồng cỏ xavan phẳng (`noi-song-tren-trai-dat/dong-co-xavan` `explore_savanna`, như giỏ đất bằng bài 1, 2), giỏ "Up high" dùng biển mây dưới đỉnh núi (`nui-song-va-bien/nui-va-doi` `explore_cool`, như giỏ bài 1, 2). Cả hai khác mọi thẻ.
> Toàn ảnh chụp. Lượt sửa 19/11 (tester C2): bỏ món `tray_plain` (ảnh toàn cảnh đồng bằng có làng `explore_plain` từng nằm trong nhóm "Ruộng lúa", ngược câu q1, q6). Ảnh `explore_plain` không vào Chơi nữa.

### tray
id: 20339029-511b-4be5-a039-b5e088062004
type: sort_into_groups
version: 1
prompt.en: Put each place in its basket.
prompt.vi: Em xếp mỗi nơi vào đúng giỏ nhé.
messages.start.en: Is it flat and wide, or high?
messages.start.vi: Chỗ này rộng và phẳng, hay ở trên cao nhỉ?
messages.done.en: Great! You found what is on a plain.
messages.done.vi: Tuyệt! Em đã tìm ra những gì có ở đồng bằng.
> `prompt` sáu từ, `start` bảy từ, `done` tám từ EN. `start` là cách nghĩ để xếp, không gọi tên giỏ. `done` không chép câu `correction` của câu q6 ("A plain has fields, villages and towns."). Lời `balanced`, `has_limited` cũ bỏ (khay SK-072).

#### group tray_on_plain
label.en: On a plain
label.vi: Trên đồng bằng
color: gi_dong
image.brief: Dùng lại hình `explore_savanna` ở bài `noi-song-tren-trai-dat/dong-co-xavan`. Từ khoá tìm ảnh (EN): savanna acacia tree
image.alt.en: A wide plain with a few trees
image.alt.vi: Đồng bằng rộng có vài cây
> Ảnh giỏ: đồng cỏ phẳng tới chân trời (đồng bằng ở nơi khác, G5), khác thẻ ruộng lúa, làng, sông. Crop khung vuông sao cho đồi xa không nổi rõ.

#### group tray_highland
label.en: Up high
label.vi: Trên cao
color: nau_dat
image.brief: Dùng lại hình `explore_cool` ở bài `nui-song-va-bien/nui-va-doi`. Từ khoá tìm ảnh (EN): sea of clouds mountains
image.alt.en: Clouds below the mountain tops
image.alt.vi: Mây trắng dưới các đỉnh núi
> Lượt sửa 19/11 (tester n10): nhãn cũ "High land" · "Đất cao" là nhóm bắt buộc ở bài 1, 6 mà ở đây là nhóm bẫy; đổi nhãn để một nhãn không lúc đúng lúc sai. Key nhóm giữ.
> SK-071 bước 2 (29/11): nhóm bẫy "Not on a plain" · "Không ở đồng bằng" thành giỏ thật, nhãn mới "Up high" · "Trên cao" (cùng dạng chỉ nơi với "On a plain", không phủ định). Không dùng "High land" để giữ quy ước tester n10 ở trên. Màu `do_son` (màu bẫy) đổi sang `nau_dat` (màu đất cao của chủ đề).

#### item tray_fields
label.en: Rice field
label.vi: Ruộng lúa
group: tray_on_plain
image.brief: Dùng lại hình `q2_rice` ở bài `discoverer/khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): green rice paddy field Vietnam wide view
image.alt.en: A green rice field
image.alt.vi: Ruộng lúa xanh
feedback.en: Look! Is there any slope to climb?
feedback.vi: Em nhìn xem, có con dốc nào phải leo không?

#### item tray_village
label.en: Village
label.vi: Làng quê
group: tray_on_plain
image.brief: [ảnh riêng, không dùng lại `explore_village`; SK-111 T2, 01/12] Cụm nhà mái tôn giữa cây xanh, bên ruộng lúa phẳng; mặt đất quanh nhà phẳng, không đồi, không ruộng bậc thang. Ảnh đang dùng: Ramim Hosain, CC BY 4.0. Từ khoá tìm ảnh (EN): village houses trees flat rice field
image.alt.en: Houses among trees and fields
image.alt.vi: Nhà cửa giữa cây xanh và ruộng
feedback.en: Look at the ground around the houses.
feedback.vi: Em nhìn mặt đất quanh những ngôi nhà nhé.

#### item tray_river
label.en: River
label.vi: Dòng sông
group: tray_on_plain
image.brief: Dùng lại hình `explore_river` ở bài `nui-song-va-bien/song-va-ho`. Từ khoá tìm ảnh (EN): wide river ripples
image.alt.en: A wide river with ripples
image.alt.vi: Dòng sông rộng gợn sóng
feedback.en: Look! Is the land beside it steep?
feedback.vi: Em nhìn xem, đất hai bên bờ có dốc không?
> Lượt 4 (designer 19/11): ảnh Tràng An có ruộng lúa và núi đá, nước đôi với nhóm Ruộng lúa và nhóm bẫy; món nay dùng sông Lô. Nhãn giữ.

#### item tray_mountain
label.en: Mountain
label.vi: Ngọn núi
group: tray_highland
image.brief: Dùng lại hình `tray_mountain` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): steep mountain peak clouds
image.alt.en: A tall, steep mountain
image.alt.vi: Ngọn núi cao, sườn dốc đứng
feedback.en: Look at its steep, rocky sides.
feedback.vi: Em nhìn sườn núi dốc và nhiều đá nhé.

#### item tray_hill
label.en: Hill
label.vi: Quả đồi
group: tray_highland
image.brief: Dùng lại hình `hill` (từ vựng) ở bài `nui-song-va-bien/nui-va-doi`: vài quả đồi thấp phủ cỏ xanh, đỉnh tròn, sườn thoai thoải nối nhau, trời xanh (ảnh giỏ "Hill" bài 2 tới 01/12). Từ khoá tìm ảnh (EN): rolling grassy hills
image.alt.en: Soft, grassy slopes
image.alt.vi: Những quả đồi cỏ thoai thoải
feedback.en: Look! It rises in soft, round bumps.
feedback.vi: Em nhìn xem, nó nhô lên thành những gò tròn.
> SK-114 vòng 2 (content-editor 01/12, nháp AI; pm chốt điểm 7): giỏ `tray_grass_hills` bài 2 đổi sang ảnh đồi cỏ khô (F2), còn thẻ này **giữ ảnh đồi cỏ xanh cũ** (designer chép mục, không còn `same_as` giỏ). Brief đổi từ "Dùng lại hình `tray_grass_hills`" sang trỏ từ `hill` bài 2 (nay giữ ảnh cũ) kèm mô tả ảnh. `alt`, nhãn, `feedback` khớp ảnh cũ, không đổi; không clip mới.
> Lượt 4 (designer 19/11): ảnh đồi chè `tray_hill` (ảnh cũ) có luống chè giống ruộng, nước đôi với nhóm Ruộng lúa; món bẫy nay dùng đồi cỏ tròn của bài 2. Nhãn "Hill" · "Quả đồi" giữ. SK-111 C (01/12): `tray_hill` nay là đồi cỏ tròn (Commons, CC BY 2.0), hết luống chè, nên hết lý do nước đôi; giữ `tray_grass_hills` ở đây (không bắt buộc trỏ lại, không đổi chữ, `feedback` "soft, round bumps" khớp cả hai ảnh).
> `feedback` năm thẻ sáu tới bảy từ EN, chỉ chỗ cần nhìn (con dốc, mặt đất, bờ sông, sườn núi, chỗ nhô lên), không chứa chữ của tên giỏ đúng ở EN lẫn VI ("plain", "trên", "đồng", "bằng"; "up", "high", "cao"). Ba thẻ đồng bằng thuộc giỏ đầu nên không bao giờ bị từ chối (vẫn cần `feedback`); ngọn núi, quả đồi bị chạm sai khi giỏ "On a plain" mở. Câu ruộng lúa, ngọn núi giống bài 1 (cùng ảnh, cùng ý).
> SK-071 bước 2 (29/11): bỏ thẻ `tray_young_rice` (lúa non; lý do ở đầu mục Chơi). Designer bỏ mục `tray.tray_young_rice` trong `dong-bang-va-ruong-lua.json` nếu không chỗ nào trỏ; thêm mục giỏ `tray.tray_on_plain`, `tray.tray_highland`.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format: `single_choice` (q1 tới q4; ba lựa chọn), `true_false` (q5 Sai, q6 Đúng). SK-193 (22/12).
> Hình câu `single_choice` là hàng rào tre trung tính. Mọi lựa chọn là ảnh chụp bé đã gặp (hôm nay hay ở bài 1).

### q1
id: a22d9ce9-36d4-49fa-9e4e-aa6187a759e2
format: single_choice
version: 1
dok: 1
> dựa trên ô Plain (câu chính "A plain is wide, flat land.").
prompt.en: Which picture shows a plain?
prompt.vi: Hình nào là đồng bằng?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for land as flat as a table.
hint.vi: Em tìm chỗ đất phẳng như mặt bàn nhé.
explanation_correct.en: Yes! You can see far across it.
explanation_correct.vi: Đúng rồi! Đứng ở đó, em nhìn được rất xa.
explanation_wrong.en: The answer is the plain. It is wide and flat.
explanation_wrong.vi: Đáp án là đồng bằng. Đồng bằng rộng và phẳng.
> DOK 1: nhận ra đồng bằng (ý chính một). Ba ảnh khác hẳn nhau: ruộng phẳng tới chân trời, đỉnh núi, biển. `alt` đáp án không có chữ "plain" · "đồng bằng".

#### option q1_mountain
correct: false
feedback.en: This mountain is high and steep.
feedback.vi: Ngọn núi này cao và dốc.
label.en: mountain
label.vi: ngọn núi
image.brief: Dùng lại hình `tray_mountain` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): steep mountain peak clouds
image.alt.en: A tall, steep mountain
image.alt.vi: Ngọn núi cao, sườn dốc đứng

#### option q1_plain
correct: true
label.en: plain
label.vi: đồng bằng
image.brief: Dùng lại hình `explore_plain`. Từ khoá tìm ảnh (EN): Mekong Delta fields aerial
image.alt.en: Fields stretching far away
image.alt.vi: Những thửa ruộng trải dài tít tắp

#### option q1_sea
correct: false
feedback.en: This is water, as far as you see.
feedback.vi: Đây là nước, mênh mông tới chân trời.
label.en: sea
label.vi: biển
image.brief: Dùng lại hình `tray_sea` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): open sea horizon
image.alt.en: Wide blue water to the sky
image.alt.vi: Nước xanh mênh mông tới chân trời

### q2
id: 1ee407df-ad1e-4a22-be0c-5250a6448438
format: single_choice
version: 2
dok: 1
> dựa trên ô Near rivers (`fact` "On flat land, rivers bend like a snake.").
prompt.en: What bends like a snake across the land?
prompt.vi: Cái gì uốn lượn như con rắn trên mặt đất?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think what is long and winding.
hint.vi: Em nghĩ xem cái gì dài và ngoằn ngoèo nhé.
explanation_correct.en: Yes! The river turns left and right.
explanation_correct.vi: Đúng rồi! Sông lượn qua trái, qua phải.
explanation_wrong.en: The answer is the river. It winds along.
explanation_wrong.vi: Đáp án là dòng sông. Sông uốn lượn chảy đi.
> SK-193: câu Đúng cũ chép ý chính hai (trùng q4).

#### option q2_lake
correct: false
feedback.en: A lake sits still, ringed by land.
feedback.vi: Hồ nằm yên, có đất bao quanh.
label.en: lake
label.vi: cái hồ
image.brief: Dùng lại hình `explore_lake` ở bài `nui-song-va-bien/song-va-ho`. Từ khoá tìm ảnh (EN): calm lake trees shore
image.alt.en: Calm water ringed by trees
image.alt.vi: Mặt nước lặng, cây mọc quanh bờ

#### option q2_river
correct: true
label.en: river
label.vi: dòng sông
image.brief: Dùng lại hình `explore_water` ở bài `nui-song-va-bien/dat-lien-va-bien`.
image.alt.en: A wide river with ripples
image.alt.vi: Dòng sông rộng gợn sóng

#### option q2_rocks
correct: false
feedback.en: These are big, round rocks.
feedback.vi: Đây là những tảng đá tròn to.
label.en: rocks
label.vi: tảng đá
image.brief: Dùng lại hình `q1_rocky` ở bài `nui-song-va-bien/bai-bien-dao-va-vinh`. Từ khoá tìm ảnh (EN): rocky beach waves
image.alt.en: Big round rocks by the sea
image.alt.vi: Tảng đá tròn lớn bên bờ biển

### q3
id: 875627a9-6bdb-469f-adda-613deed3b596
format: single_choice
version: 2
dok: 1
> dựa trên ô Rice fields (câu chính "Many rice fields grow on the plains.").
prompt.en: What do people often grow on plains?
prompt.vi: Trên đồng bằng, người ta hay trồng cây gì?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of food we eat every day.
hint.vi: Em nghĩ tới món mình ăn hằng ngày nhé.
explanation_correct.en: Yes! Rice grows well in wet fields.
explanation_correct.vi: Đúng rồi! Lúa lớn tốt trên ruộng có nước.
explanation_wrong.en: The answer is rice. Plains grow much rice.
explanation_wrong.vi: Đáp án là lúa. Đồng bằng trồng nhiều lúa.
> SK-193: câu Đúng cũ chép nguyên câu ô Rice fields.

#### option q3_cactus
correct: false
feedback.en: A cactus grows in dry sand.
feedback.vi: Xương rồng mọc trên cát khô.
label.en: cactus
label.vi: cây xương rồng
image.brief: Dùng lại hình `q1_cactus` ở bài `sinh-vat-song-o-dau/noi-song-cua-cay`. Từ khoá tìm ảnh (EN): cactus desert sand
image.alt.en: A cactus on the sand
image.alt.vi: Cây xương rồng trên cát

#### option q3_rice
correct: true
label.en: rice
label.vi: lúa
image.brief: Dùng lại hình `q1_fields` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): green rice paddy field Vietnam wide view
image.alt.en: A green rice field
image.alt.vi: Ruộng lúa xanh

#### option q3_ferns
correct: false
feedback.en: Ferns like a shady, damp forest.
feedback.vi: Dương xỉ thích rừng râm, ẩm.
label.en: ferns
label.vi: cây dương xỉ
image.brief: Dùng lại hình `q4_ferns` ở bài `sinh-vat-song-o-dau/noi-song-cua-cay`. Từ khoá tìm ảnh (EN): fern forest
image.alt.en: A forest full of ferns
image.alt.vi: Khu rừng đầy dương xỉ
> Lượt sửa 19/11 (tester C1): câu cũ "Green rice fields cover the plains." · "Ruộng lúa xanh phủ khắp đồng bằng." đá với câu q6; gợi ý cũ "Think of fields far and wide." cũng gợi ý "phủ kín", đổi theo.

### q4
id: a71e544f-d9ec-4c91-80c6-3da14ae657f1
format: single_choice
version: 2
dok: 2
> dựa trên ô Near rivers (câu chính "Plains are often near big rivers.").
> SK-193 (22/12): thêm lựa chọn thứ ba (đồi cát).
prompt.en: Which land is often beside a big river?
prompt.vi: Cạnh những con sông lớn thường là vùng đất nào?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for land with no slope.
hint.vi: Em tìm chỗ đất không có dốc nhé.
explanation_correct.en: Yes! Plains are often near big rivers.
explanation_correct.vi: Đúng rồi! Đồng bằng thường ở gần những con sông lớn.
explanation_wrong.en: The answer is the plain. It lies near rivers.
explanation_wrong.vi: Đáp án là đồng bằng. Đồng bằng nằm gần sông.
> **E2 29/11 tối (SK-082 danh sách Quiz Explorer, #9 3·q4):** câu cũ "Which land is easier to walk across?" (ý 3.1, đã hỏi năm lần) thay bằng câu hỏi ý chính hai (3.2, trước chỉ có câu DOK 1). Cùng ô, SC hai lựa chọn, DOK 2; `## Lộ trình` khoá câu 5 (TF) và câu 6, không khoá ô này. Hai lựa chọn giữ (đồng bằng ✓, ngọn núi); `feedback` ngọn núi viết lại. Câu thay, giữ `id` cũ của ô (gắn lại 29/11 đêm), cần `tts` `prompt`, `hint`, giải thích, `feedback` lựa chọn sai.
> DOK 2: nối ý chính hai với ý "ruộng lúa cần nước" (ô Học, Chơi bài này) để chọn vùng đất cạnh sông lớn. "Often" · "thường": có núi cũng nằm cạnh sông, câu không nói "luôn".
> [CẦN KIỂM] Đồng bằng lớn thường do sông bồi đắp, nằm dọc hai bên và ở hạ lưu các sông lớn (đồng bằng sông Hồng, sông Cửu Long). Chữ bé nghe không nói "bồi đắp".

#### option q4_plain
correct: true
label.en: plain
label.vi: đồng bằng
image.brief: [ảnh] Ảnh thật khác `explore_plain`: ruộng phẳng thành luống kéo dài tới chân trời ("corn rows", CC BY 2.0), không người, không chữ. Từ khoá tìm ảnh (EN): flat crop field rows horizon
image.alt.en: Fields stretching far away
image.alt.vi: Ruộng đồng trải dài tít tắp

#### option q4_mountain
correct: false
feedback.en: Mountains are high, steep land.
feedback.vi: Núi là vùng đất cao, dốc.
label.en: mountain
label.vi: ngọn núi
image.brief: [ảnh] Ảnh thật khác `tray_mountain`: ba đỉnh núi cao phủ xanh, sườn dốc ("Three Peak Green", PD), không người, không chữ. Từ khoá tìm ảnh (EN): steep green mountain peaks
image.alt.en: A tall, steep mountain
image.alt.vi: Ngọn núi cao, sườn dốc đứng

#### option q4_dunes
correct: false
feedback.en: Sand hills are dry, with slopes.
feedback.vi: Đồi cát thì khô và có dốc.
label.en: sand hills
label.vi: đồi cát
image.brief: Dùng lại hình `q4_dunes` ở bài `sinh-vat-song-o-dau/noi-song-cua-con-vat`. Từ khoá tìm ảnh (EN): sand dunes
image.alt.en: Sand hills on a sunny day
image.alt.vi: Đồi cát ngày nắng

### q5
id: b30b7e03-e1ab-4dcf-8cee-08aedeb57237
format: true_false
version: 1
dok: 2
> dựa trên ô Plain (câu chính "A plain is wide, flat land.") và bài 2 (đồi dốc hơn đồi thoai thoải; ô Hill).
prompt.en: A plain is steeper than a hill.
prompt.vi: Đồng bằng dốc hơn quả đồi.
image.brief: Dùng lại hình `explore_plain`. Từ khoá tìm ảnh (EN): Mekong Delta fields aerial
image.alt.en: Fields stretching far away
image.alt.vi: Ruộng đồng trải dài tít tắp
answer: false
hint.en: Picture a ball rolling on each one.
hint.vi: Em tưởng tượng quả bóng lăn trên mỗi chỗ nhé.
explanation_correct.en: A hill slopes up. A plain stays flat.
explanation_correct.vi: Đồi thì dốc lên. Đồng bằng thì phẳng.
explanation_wrong.en: This is false. A plain is flat.
explanation_wrong.vi: Câu này sai. Đồng bằng bằng phẳng.
feedback_true.en: These fields lie flat, with no slope.
feedback_true.vi: Ruộng đồng ở đây phẳng, không dốc.
> DOK 2: so đồng bằng với đồi (bài 2). Câu khẳng định, đáp án Sai; `explanation_correct` đứng một mình. Gợi ý là cách nghĩ (quả bóng lăn xuống dốc, nằm yên trên chỗ phẳng), không nói đáp án.

### q6
id: e58ac1f9-5b26-4813-ba06-e25386368d67
format: true_false
version: 2
dok: 2
misconception: plain_is_one_field
> dựa trên ô Villages and towns (câu chính "Many villages and towns are on plains.") và ô Rice fields.
> SK-193 (22/12): đổi từ câu Sai "A plain is just one big field." (chữ "just" lộ đáp án) sang câu Đúng. Các dòng `>` cũ phía dưới là lịch sử.
prompt.en: Some plains have many houses.
prompt.vi: Có đồng bằng có rất nhiều nhà cửa.
image.brief: Dùng lại hình `explore_village`. Từ khoá tìm ảnh (EN): Vietnamese village rice fields
image.alt.en: Houses among trees and fields
image.alt.vi: Nhà cửa giữa cây xanh và ruộng
answer: true
hint.en: Think where many people make homes.
hint.vi: Em nghĩ xem nhiều người hay làm nhà ở đâu nhé.
explanation_correct.en: Yes! Plains have fields, villages and towns.
explanation_correct.vi: Đúng rồi! Đồng bằng có ruộng, có làng, có phố.
explanation_wrong.en: This is true. Villages stand on plains.
explanation_wrong.vi: Câu này đúng. Trên đồng bằng có làng xóm.
feedback_false.en: Look, houses stand beside these fields.
feedback_false.vi: Em xem, nhà cửa đứng bên ruộng kìa.
> version giữ 1 (SK-163 vòng 3): bỏ phủ định và chữ chưa dạy; cần clip.
> version giữ 1 (SK-163, đồng bộ ảnh vòng 2 11/12): ảnh q6 đổi sang đồng cỏ phẳng (không còn thấy nhà), nên chỉ đổi lời `feedback_true` cho khớp ảnh (K3); prompt, đáp án, giải thích không đổi. Cần `tts` `feedback_true`.
> Câu misconception (`plain_is_one_field`), bằng hình, DOK 2: bé hiểu "đồng bằng" là "một cánh đồng" sẽ chạm ngón cái lên. Câu chỉ kiểm một việc: đồng bằng rộng, có nhiều thứ, không chỉ một cánh đồng. Hình đồng bằng nhìn từ trên cao (đúng vật được nói tới). `explanation_correct` là đúng câu `correction` ở `_topic.md`.
> Lượt sửa 19/11 theo ảnh thật (designer lệch 3: đồng bằng Bali, thấy đường thẳng và hàng dừa, không thấy cụm nhà): `feedback_true` cũ "Look, houses stand among these fields." · "Nhìn kìa, giữa ruộng còn có nhà cửa." → "Look, roads and trees cross these fields." · "Nhìn kìa, giữa ruộng còn có đường và cây.". Rà ảnh tester c7 (phiên chính chốt): ảnh có nhà rõ ở dải trên (designer cắt lấy nửa phải), nên trả lại câu cũ "Look, houses stand among these fields." · "Nhìn kìa, giữa ruộng còn có nhà cửa." (bằng chứng mạnh hơn cho `plain_is_one_field`).
> [CẦN KIỂM] Quan niệm `plain_is_one_field` (mục Misconceptions ở `_topic.md`).

## Từ vựng

### plain
id: 12a53371-acf2-450e-94e2-5052818d35b0
tier: core
term.en: plain
term.vi: đồng bằng
example.en: Rice grows well on the plain.
example.vi: Lúa mọc tốt trên đồng bằng.
image.brief: Dùng lại hình `explore_plain`. Từ khoá tìm ảnh (EN): Mekong Delta fields aerial
image.alt.en: Fields stretching far away
image.alt.vi: Ruộng đồng trải dài tít tắp
> [CẦN KIỂM] "plain" cũng là tính từ ("trơn", như "plain t-shirt"); với trẻ năm tới bảy tuổi chỉ dạy nghĩa danh từ.

### rice_field
id: 132b59ff-5383-41b1-8adc-2bda78dc209c
tier: core
term.en: rice field
term.vi: ruộng lúa
example.en: Egrets walk in the rice field.
example.vi: Cò trắng lội trong ruộng lúa.
image.brief: Dùng lại hình `q2_rice` ở bài `discoverer/khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): green rice paddy field Vietnam wide view
image.alt.en: A green rice field
image.alt.vi: Ruộng lúa xanh
> Khác từ `field` (`extra` ở *Chuỗi thức ăn* bài 3). [CẦN KIỂM] "rice field" hay "paddy".

### village
id: 0015aa3b-0cfd-455e-9214-8f3998daac3c
tier: extra
term.en: village
term.vi: làng
example.en: The village sits among the rice fields.
example.vi: Làng nằm giữa cánh đồng lúa.
image.brief: Dùng lại hình `explore_village`. Từ khoá tìm ảnh (EN): Vietnamese village rice fields
image.alt.en: Houses among trees and fields
image.alt.vi: Nhà cửa giữa cây xanh và ruộng

### wide
id: d955107b-3d86-4542-ab9f-3bfb1ea4a5b2
tier: extra
term.en: wide
term.vi: rộng
example.en: The plain is wide and green.
example.vi: Đồng bằng rộng và xanh.
image.brief: Dùng lại hình `explore_plain`. Từ khoá tìm ảnh (EN): Mekong Delta fields aerial
image.alt.en: Fields stretching far away
image.alt.vi: Ruộng đồng trải dài tít tắp

## Thưởng

### mekong_delta_card
id: 7de5ae51-06b5-4486-b68a-871bcfe320cf
set: landforms
rarity: common
name.en: Mekong Delta
name.vi: Đồng bằng sông Cửu Long
tag.en: Rivers everywhere
tag.vi: Sông ngòi chằng chịt
fact.en: Here, many people travel by boat.
fact.vi: Ở đây, nhiều người đi lại bằng thuyền.
image.brief: [ảnh] **Cần ảnh đúng vùng đồng bằng sông Cửu Long, giấy phép hợp lệ (CC0, PD, PDM, CC BY); thiếu thì bỏ tên** (thẻ dự phòng dưới đây). Một con kênh hay rạch nước nâu, hai bên là hàng dừa nước và vườn cây, một chiếc xuồng nhỏ đang đi; người trên xuồng ở xa, không nhận ra mặt; không chợ nổi đông người, không biển hiệu, không chữ, không số trên xuồng. Ảnh vuông hay ngang có khoảng trống (thẻ vuông). Từ khoá tìm ảnh (EN): Mekong Delta canal boat; Mekong Delta waterway; Ben Tre canal
image.alt.en: A small boat on a palm-lined canal
image.alt.vi: Chiếc xuồng nhỏ trên kênh rợp dừa nước
> Bộ `set: landforms`. Ảnh mới, chỉ dùng ở thẻ này.
> **Thẻ dự phòng khi thiếu ảnh đúng nơi:** key `canal_card`, `name` "Canal" · "Kênh rạch", `tag` "Roads made of water" · "Đường đi trên mặt nước", `fact` "Boats go along canals like roads." · "Thuyền đi trên kênh như đi trên đường.", ảnh kênh có xuồng chung, `alt` giữ.
> [CẦN KIỂM] Ở đồng bằng sông Cửu Long nhiều người đi lại bằng thuyền, xuồng trên kênh rạch. Nghe thử EN "Mekong Delta", VI "Cửu Long".

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q2, q3, q4, q6, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** toàn ảnh chụp thật (CC0, PD, PDM, CC BY có ghi công). Không hình vẽ.
- **Ảnh mới (ba):** `explore_plain` (đồng bằng nhìn từ trên cao, **thấy cụm làng giữa ruộng**, không núi đồi, không ruộng bậc thang, không bờ biển), `explore_village` (làng quê giữa ruộng), `mekong_delta_card` (kênh rạch có xuồng; **cần ảnh đúng nơi**). Thêm từ 01/12 (SK-111 T2): `tray_village` thành ảnh riêng (cụm nhà mái tôn giữa cây bên ruộng lúa phẳng; Ramim Hosain, CC BY 4.0), không dùng lại `explore_village`. `explore_plain` là **hình gốc của cả chủ đề** (bài 4 w1; bài 6 q4, w3): giữ đúng key và `alt`.
- **Không ruộng bậc thang** ở bất kỳ ảnh nào (SK-058 khuyến nghị 8); ảnh đồi `tray_hill` dùng lại không được trông như ruộng bậc thang (từ SK-111 C, 01/12, là đồi cỏ tròn, không luống chè: đạt).
- **Dùng lại trong chủ đề (bài 1):** `explore_water` (ô Near rivers, kệ, q2), `tray_mountain`, `tray_hill`, `tray_sea`.
- **Dùng lại chủ đề khác:** `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha` `w1` (hàng rào tre); Discoverer `khung-long/trai-dat-rat-lau-ve-truoc` `q2_rice` (ruộng lúa, ô Rice fields, kệ, w2, q3, từ `rice_field`; *Thời tiết và các mùa* bài 4 đã chép mục ảnh này thành `explore_fields`; trỏ thẳng mục gốc theo tester n5); `sinh-vat-song-o-dau/noi-song-cua-cay` `tray_rice` (kệ). *(SK-071 bước 2: `tray_rice` không còn dùng ở bài này; thêm `noi-song-tren-trai-dat/dong-co-xavan` `explore_savanna` và bài 2 `explore_cool` cho hai giỏ.)*
- **Ảnh giỏ (SK-071 bước 2, 29/11), không ảnh mới:** giỏ "On a plain" `explore_savanna` (đồng cỏ phẳng; crop sao cho đồi xa không nổi); giỏ "Up high" `explore_cool` (bài `nui-song-va-bien/nui-va-doi`, biển mây dưới đỉnh núi). Thẻ cùng giỏ: ruộng lúa, làng quê, dòng sông (giỏ đồng bằng); ngọn núi, quả đồi cỏ (giỏ trên cao).
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; chốt sau `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `dong-co-xavan/explore_savanna` đồng cỏ | giỏ "On a plain" | 1 |
  | `nui-va-doi/explore_cool` biển mây | giỏ "Up high" | 1 |
  | `q2_rice` ruộng lúa | ô Rice fields, thẻ, w2, q3, từ `rice_field` | 5 (từ trước, không do giỏ; SK-077) |
  | `explore_village` làng | ô Học, từ `village` | 2 (thẻ đổi sang ảnh riêng `tray_village` từ 01/12, SK-111 T2) |
  | `tray_village` cụm nhà mái tôn bên ruộng | thẻ | 1 |
  | `song-va-ho/explore_river` sông | thẻ | 1 |
  | `tray_mountain` đỉnh núi | w1, thẻ, q1, q4 | 4 (từ trước; SK-077) |
  | `nui-va-doi/hill` (từ vựng) đồi cỏ xanh, ảnh giỏ bài 2 tới 01/12 | thẻ | 1 |
- **Màu:** Học (thứ tự ô từ 19/11): Plain `vang_hoe`, Near rivers `cham`, Villages and towns `nau_dat`, Rice fields `gi_dong`. Giỏ: Trên đồng bằng `gi_dong`, Trên cao `nau_dat`. (Khay cũ: Ruộng lúa `gi_dong`, Làng xóm `nau_dat`, Sông `cham`, Không ở đồng bằng `do_son`.)

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (plain, rice_field). Chơi `sort_into_groups` (SK-071 bước 2): hai giỏ (`tray_on_plain`, `tray_highland`, theo thứ tự mở), năm thẻ, không món bẫy. Khởi động `single_choice` (w1, hai lựa chọn), `true_false` (w2 Sai). Quiz `single_choice` (q1 ba lựa chọn, q4 hai lựa chọn), `true_false` (q2 Đúng, q3 Đúng, q5 Sai, q6 Sai). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`plain_is_one_field`). Không có `labels` ở câu `true_false`.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "On a plain" mở; chạm Ngọn núi → thẻ về kệ, đọc `feedback` ("Look at its steep, rocky sides."); chạm Ruộng lúa, Làng quê, Dòng sông → giỏ đóng, giỏ "Up high" mở; chạm Ngọn núi, Quả đồi → `done` và mũi tên sang Quiz.
- **Khoá giỏ `tray_highland`** là khoá nhóm bẫy cũ (nhãn mới "Up high"); `tray_on_plain` là khoá mới.
- **Khởi động:** w1 → `nui-song-va-bien/nui-va-doi` (id có sẵn); w2 → `thoi-tiet-va-cac-mua/mua-mua-va-mua-kho` (đã có id).
- **Thẻ thưởng:** `mekong_delta_card` (dự phòng `canal_card`), bộ `landforms`.
- **Từ EN có thể ngoài Starters/Movers:** plain, plains, steeper, slopes, egrets, golden, villages, towns, banyan, canal, Mekong Delta, Hanoi. Nghe thử giọng EN đọc "Mekong Delta", "Hanoi", "egrets"; giọng VI đọc "tít tắp", "Cửu Long".
