---
id: 5a7d38b1-f7f7-455c-a951-81cb65ba0a34
topic: nui-song-va-bien
slug: song-va-ho
order: 4
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Rivers and lakes
vi: Sông và hồ
> Giữ đúng tên ở `content/syllabus.json` (key `new-mountains-rivers-and-seas`, bài số bốn). `id` là `lesson_id` của danh mục.

## Mục tiêu
en: I can tell rivers and lakes apart.
vi: Em phân biệt được sông và hồ.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ngày 19/11/2026, ticket SK-058; rà lại theo rubric K1–K16 ngưỡng Explorer ở lô SK-163 (11/12/2026, vòng 1, Y). Mọi dòng `id:` khác để trống.
> SK-058 khuyến nghị 2: chỉ dạy nhận ra sông (dài, nước chảy) và hồ (bờ bao quanh, nước đứng yên). Không dạy nước chảy từ đâu tới đâu (suối → sông → biển), không mưa, không nước ngầm, thác: để Discoverer #10 *Sông, hồ và vòng tuần hoàn nước* (SK-061; mưa ở mức thấy đã có ở Explorer #5). Một câu an toàn ở ô Học (khuyến nghị 7), không thành câu hỏi.

## Ý chính
1.en: A river is long. Its water flows.
1.vi: Sông dài. Nước sông chảy đi.
2.en: A lake has land all around. Its water is still.
2.vi: Hồ có đất bao quanh. Nước hồ đứng yên.
3.en: People live, travel and fish by rivers.
3.vi: Người ta sống, đi lại và đánh cá bên sông.
> K1–K16 (SK-163, 11/12): K1 Đ (ô đầu `> K1, K3:`) · K2 Đ · K3 Đ · K4 Đ (không ý trừu tượng) · K5 Đ (trục; ô River, Lake, Mekong, By the river) · K6 Đ (câu chính ô River tách hai câu ngắn) · K7 soát ở tester · K8, K9 Đ · K10 Đ (có dòng; q4 pond nay ở `fact` ô Lake, không còn ở `examples`) · K11 Đ (`q3_pool` giữ: hình bể bơi khác hẳn, câu hỏi "chở người" quyết bằng hình cái thuyền trên sông; tester xem) · K12 Đ (hint q4, q5, q6 đổi, không lộ đáp án) · K13 Đ · K14 0–1 (catfish, bank nếu máy đếm) · K15 Đ · K16 Đ (thẻ Ba Bể đổi sang thẻ hồ chung, không còn số "ba"). G5: ô Mekong đứng cạnh sông lớn khác ("flows through many countries").
> version giữ 1 (SK-163): chỉ đổi lời (câu chính ô River, `fact` ô Lake, hint q4, q5, q6); câu hỏi, lựa chọn, đáp án giữ.
> Từ cụ thể tới trừu tượng: hình dáng sông, rồi so với hồ, rồi con người sống cạnh sông. Ý chính một mang ý sửa `river_water_still`.
> Ghép với ô Học (`KeyPointPictures.match`): ý 1 → River (bốn từ chung), ý 2 → Lake (ba), ý 3 → By the river (năm). Ô The Mekong không ghép.
> [CẦN KIỂM] "Nước hồ đứng yên" ở mức thấy (hồ vẫn có sóng khi gió); "nước sông chảy đi" (vùng có thuỷ triều nước sông có lúc chảy chậm, chảy ngược).

## Khởi động

> Hai câu: w1 ôn bài trước (đồng bằng); w2 ôn *Những nơi sống trên Trái Đất* bài 4 (đầm lầy nước ngọt, như ao), nối sang ao, hồ của bài này. Câu w2 chỉ ôn, bài này không dạy lại đầm lầy (SK-058 khuyến nghị 3).

### w1
id: 73fe98df-6e39-4851-8c0a-46e90a91df7b
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: nui-song-va-bien/dong-bang-va-ruong-lua
> ôn bài nui-song-va-bien/dong-bang-va-ruong-lua, ô Plain (câu chính "A plain is wide, flat land.").
prompt.en: A plain is wide, flat land.
prompt.vi: Đồng bằng là vùng đất rộng và bằng phẳng.
image.brief: Dùng lại hình `explore_plain` ở bài `nui-song-va-bien/dong-bang-va-ruong-lua`. Từ khoá tìm ảnh (EN): Mekong Delta fields aerial
image.alt.en: Fields stretching far away
image.alt.vi: Ruộng đồng trải dài tít tắp
answer: true
hint.en: Think how far you can see there.
hint.vi: Em nghĩ xem ở đó nhìn được xa tới đâu nhé.
explanation_correct.en: Yes! Many plains have rice fields.
explanation_correct.vi: Đúng rồi! Nhiều đồng bằng có ruộng lúa.
explanation_wrong.en: This is true. Plains are wide and flat.
explanation_wrong.vi: Câu này đúng. Đồng bằng rộng và phẳng.
feedback_false.en: These fields stretch far, flat and wide.
feedback_false.vi: Ruộng đồng ở đây trải rộng, phẳng lì.
> Ôn ý chính một bài 3. Lượt sửa 19/11 (tester C1): `explanation_correct.vi` cũ "Ruộng lúa phủ khắp đồng bằng." đổi cho khớp EN và không đá với `plain_is_one_field`.

### w2
id: 5d67af20-a9ab-4cd8-a6ab-1c4811db5c83
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: noi-song-tren-trai-dat/rung-ngap-man-va-dam-lay
> ôn bài noi-song-tren-trai-dat/rung-ngap-man-va-dam-lay, ô Swamp (câu chính "Swamp water is fresh, like a pond."); ảnh đầm sen đúng ô đó.
prompt.en: Lotus swamps are full of salty water.
prompt.vi: Đầm sen đầy nước mặn.
image.brief: Dùng lại hình `explore_swamp` ở bài `noi-song-tren-trai-dat/rung-ngap-man-va-dam-lay`. Từ khoá tìm ảnh (EN): freshwater marsh lotus
image.alt.en: A swamp with lotus plants
image.alt.vi: Đầm lầy có cây sen
answer: false
hint.en: Think of a lotus pond in a village.
hint.vi: Em nghĩ tới ao sen ở làng nhé.
explanation_correct.en: Swamp water is fresh, like a pond.
explanation_correct.vi: Nước đầm lầy là nước ngọt, giống nước ao.
explanation_wrong.en: This is false. Swamp water is fresh.
explanation_wrong.vi: Câu này sai. Nước đầm lầy là nước ngọt.
feedback_true.en: Lotus grows in fresh, still water.
feedback_true.vi: Sen mọc ở nước ngọt, nước lặng.
> Ôn câu chính ô Swamp của #4 bài 4 ("Swamp water is fresh, like a pond."); `explanation_correct` là đúng câu đó, đứng một mình. Câu mới, khác w1 "Swamp water is salty, like the sea." của #4 bài 5.

## Học

> Câu hỏi trục: How are a river and a lake different? · Sông và hồ khác nhau thế nào?
> Bốn ô: sông, hồ (so hai loại nước trên đất liền), một con sông lớn (Mê Kông), rồi người sống bên sông.
> SK-070 lô 4 (27/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Câu an toàn ô River (ví dụ ba) nay ở `fact` kèm lý do (sông có chỗ sâu; PM chốt 27/11, Quyết định 46: bài 4 sông sâu, bài 5 đá ướt trơn, bài 6 hang tối). Câu q6 (`river_water_still`) dựa vào câu chính ô River ("its water flows") và ảnh sông gợn chảy; gợi ý q6 (chiếc lá thả xuống sông) là cảnh quen, không cần ví dụ một. Câu q4 (DOK 2, xếp ao, hồ, biển từ nhỏ tới lớn) trước có ví dụ hai ô Lake ("a pond is like a small lake"); nay bé dựa vào ba ảnh (ao làng nhỏ, hồ thấy bờ, biển tới chân trời), hiểu biết đời thường về ao và gợi ý q4 ("The sea is the biggest."). Câu q3 dựa vào câu chính ô By the river ("travel … by rivers") và ảnh bờ sông có thuyền. Câu q5 dựa vào ảnh `explore_water` (đã gặp ở bài 1, 3) và gợi ý "like a ribbon". Không `fact` nào nói nước sông chảy (câu sửa q6, Quyết định 26). Bảng hệ quả ở SK-070 mục "Content-editor lô 4".
> Chữ cần dạy trước khi hỏi (trước SK-070): "leaves float down the river" (q6 gợi ý) và "ripples" (q6 phản hồi) ở ô River; "the water stays still", "a pond is like a small lake" (q1, q4) ở ô Lake; "boats" (q3) ở ô By the river.
> **Câu an toàn** (SK-058 khuyến nghị 7): ví dụ ba ô River "go to rivers only with a grown-up" · "chỉ ra sông cùng người lớn". Không thành câu Khởi động, Quiz.
> **Tên nơi:** ô The Mekong cần ảnh đúng sông Mê Kông (câu dự phòng ở dòng `>` dưới ô). "Hoan Kiem Lake", "the Red River" chỉ ở lời ví dụ, không gắn ảnh (mục Pháp lý và tên nơi ở `_topic.md`).

### explore
id: ff222189-847f-43c8-8b4f-01f1e9adc0d2
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_river
label.en: River
label.vi: Sông
color: cham
> K1, K3: `explore_river` (sông rộng, gợn nước chảy) là cảnh bé quen; câu chính tả điều thấy trong ảnh (dài, nước chảy), không thuật ngữ mới ("river", "flow" là chữ thường).
sentence.en: A river is long. Its water flows.
sentence.vi: Sông dài. Nước sông chảy đi.
fact.en: Rivers can be deep; stay with grown-ups.
fact.vi: Sông có chỗ rất sâu, em nhớ đi cùng người lớn nhé.
> [CẦN KIỂM] Sông có chỗ sâu hơn mình nghĩ, đáy có thể sâu xuống đột ngột; trẻ nhỏ chỉ ra gần sông cùng người lớn. Nguồn (đã mở 27/11): Canal & River Trust (Anh), "Water safety information for children of primary school age", https://canalrivertrust.org.uk/explorers/schools/water-safety/information-and-advice/water-safety-information-for-children-of-primary-school-age ("Water can be much deeper or shallower than expected and cause serious harm if jumping in." · "Never go near water without an adult."); Safe Kids Worldwide, https://www.safekids.org/node/33197 ("there might be a sudden drop-off further out." · "open water rarely has depth markings, making it difficult to know if kids are getting into water…"). Thêm: Royal Life Saving Society Australia, "Rivers and creeks", https://www.royallifesaving.com.au/stay-safe-active/locations/inland-waterways/rivers-and-creeks (mở bằng trình duyệt: "Check the depth of the water and look for submerged objects by using a stick." · "Actively supervise children around water"). Nguồn là tổ chức an toàn, không phải cơ quan khoa học. Khớp điều kiện nguồn nhánh chính của Quyết định 46 (nguồn nói sông có chỗ sâu, độ sâu khó đoán). SK-111 giữ cờ: dòng an toàn (đuối nước); nguồn đỡ đúng câu, chờ người kiểm.
> Đổi 27/11 (PM, Quyết định 46): bản trước "Stay with a grown-up on slippery banks." · "Bờ sông trơn, em nhớ đi cùng người lớn nhé." có hai từ ngoài ("slippery", "banks"; lệch Quyết định 30) và cùng lý do "trơn" với `fact` ô Rocky beach bài 5. Nay mỗi bài một lý do: bài 4 sông sâu, bài 5 đá ướt trơn, bài 6 hang tối. **Lời dặn an toàn bắt buộc** (`_topic.md` An toàn: một câu an toàn ở ô River, SK-061 quyết định 3 giữ), trước là ví dụ ba ("go to rivers only with a grown-up"); từ SK-070 lô 4 ví dụ thôi được đọc nên đưa vào `fact`, kèm lý do (Quyết định 22, 29; một câu mỗi bài). Không nói nước chảy, chảy xiết, cuốn đi (câu sửa q6 `river_water_still`, Quyết định 26), không chữ đuối nước, chìm, lũ. Không rủ bé lội, bơi. Câu chính tám từ, `fact` bảy từ (chữ in mười lăm). Từ ngoài: "deep" (?), một từ; "grown-ups" là từ Starters.
image.brief: [ảnh] Một dòng sông rộng chụp từ bờ hay từ trên cầu, thấy cả hai bờ, mặt nước có gợn sóng, vệt nước chảy rõ (gợn nước kéo dài theo dòng, bọt nhỏ trôi); có thể có một con thuyền nhỏ ở xa; ưu tiên sông Việt Nam, `alt` không nêu tên nơi; không lũ, không nước tràn bờ, không người bơi, không trẻ em gần mép nước; không chữ, không biển báo. Ảnh ngang có khoảng trống (khung vuông Học, kệ; thẻ ba lựa chọn 5:2 q1; khung 4:3 q6; thẻ hai lựa chọn bài 5 w1). Từ khoá tìm ảnh (EN): wide river ripples; flowing river current; river Vietnam
image.alt.en: A wide river with ripples
image.alt.vi: Dòng sông rộng gợn sóng
examples.1.en: leaves float down the river
examples.1.vi: lá cây trôi theo dòng sông
examples.2.en: ripples show the water moving
examples.2.vi: gợn sóng cho thấy nước đang chảy
examples.3.en: go to rivers only with a grown-up
examples.3.vi: chỉ ra sông cùng người lớn
> Hình gốc của cả chủ đề (kệ, q1, q6, từ `river`; bài 5 kệ, w1; bài 6 kệ, q1). Ảnh phải thấy nước đang chảy (câu q6, bài 5 w1). `alt` có chữ "river" · "sông" được, vì không câu nào lấy ảnh này làm đáp án mà câu hỏi lại chứa chữ đó (bài 5 w1 hỏi "Which one has flowing water?"; ở câu q1 bài này và bài 6 q1 ảnh là lựa chọn sai).
> Ảnh lượt 2 (designer 19/11, c8): sông Lô (Hà Giang, PD), nước nâu rộng, mặt nước gợn, chảy uốn quanh bờ tre; đã cắt bỏ phố và núi. `alt` khớp. Không câu nào nói nước sông xanh; không đưa chữ "phù sa".
> Ví dụ ba là câu an toàn của bài (khuyến nghị 7). Ví dụ một, hai dạy trước câu q6.

#### group explore_lake
label.en: Lake
label.vi: Hồ
color: gi_dong
sentence.en: A lake has land all around it.
sentence.vi: Hồ có đất bao quanh.
fact.en: A pond is a small lake.
fact.vi: Ao là một cái hồ nhỏ.
> SK-163 (11/12): `fact` cũ "Calm lakes show the trees like a mirror." bỏ (không vừa với câu chính trong 15 từ cùng ý "ao là hồ nhỏ"); câu q4 xếp ao, hồ, biển cần "pond" ở chữ ô đọc được, vì `examples` (ví dụ hai "a pond is like a small lake") app không đọc khi ô có `fact`. Hai dòng `>` ngay dưới nói về "mirror" là lịch sử. "Pond" là chữ thường Explorer; câu 5 từ, `fact` 6 từ.
> Đã kiểm SK-111 (Science Learning Hub, The Physics Classroom) Mặt nước lặng, phẳng phản chiếu ánh sáng như gương (phản xạ gương); mặt nước gợn thì ảnh vỡ ra. Nguồn (đã mở 27/11): Science Learning Hub (New Zealand), "Reflection of light", https://www.sciencelearn.org.nz/resources/48-reflection-of-light ("When the water in a lake or sea is very still, the reflection of the landscape is perfect" · "if there are ripples or waves in the water, the reflection becomes distorted."); The Physics Classroom, "Specular vs. Diffuse Reflection", https://www.physicsclassroom.com/tutorial/reflection-and-mirrors/reflection/specular-vs-diffuse-reflection (mở bằng trình duyệt: "Reflection off of smooth surfaces such as mirrors or a calm body of water leads to a type of reflection known as specular reflection."). Khớp, không đổi câu.
> Khớp ảnh (mặt nước lặng phản chiếu trời và cây). Không chép ví dụ một ("the water stays still"): câu không có chữ "still". Không so to nhỏ hồ, ao, biển (câu q4, DOK 2), không nói nhìn từ trên cao (q5). Câu chính bảy từ, `fact` tám từ (chữ in mười lăm). Từ ngoài: "mirror" (?).
image.brief: [ảnh] Một hồ nước rộng, mặt nước phẳng lặng phản chiếu trời và cây, thấy rõ bờ bên kia và bờ hai bên (bờ bao quanh), hàng cây hay đồi thấp trên bờ; không công trình nổi tiếng (không tháp, chùa, cầu đỏ), không thuyền đạp vịt, không người, không chữ. Có thể chép mục `tray_lake` của Discoverer `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (Calm Waters, PD) nếu thấy bờ bao quanh. Ảnh ngang có khoảng trống (khung vuông, thẻ 5:2, 17:10, 4:3). Từ khoá tìm ảnh (EN): calm lake trees shore; still lake reflection; lake surrounded by trees
image.alt.en: Calm water ringed by trees
image.alt.vi: Mặt nước lặng, cây mọc quanh bờ
examples.1.en: the water stays still
examples.1.vi: nước hồ đứng yên
examples.2.en: a pond is like a small lake
examples.2.vi: ao giống một cái hồ nhỏ
examples.3.en: like Hoan Kiem Lake in Hanoi
examples.3.vi: như Hồ Gươm ở Hà Nội
> Hình gốc của cả chủ đề (kệ, q1, q2, q4, q5, từ `lake`; bài 5 kệ, q5, w1). `alt` không có chữ "lake" · "hồ" vì câu q1 hỏi "Which one is a lake?". Phải khác rõ `explore_river` (luật Explorer số bảy): hồ thấy bờ quanh, mặt nước lặng; sông là dải dài, có gợn chảy.
> Ví dụ ba: tên nơi chỉ ở lời, không gắn ảnh (ảnh không phải Hồ Gươm). Nếu PM áp khuyến nghị 6 cho mọi tên nơi thì đổi thành "ducks swim on the lake" · "vịt bơi trên mặt hồ".

#### group explore_mekong
label.en: The Mekong
label.vi: Sông Mê Kông
color: vang_hoe
sentence.en: The Mekong is a very long river.
sentence.vi: Sông Mê Kông là một con sông rất dài.
fact.en: Some catfish here grow longer than a bed.
fact.vi: Có loài cá tra dầu ở đây dài hơn chiếc giường.
> [CẦN KIỂM] Cá tra dầu (*Pangasianodon gigas*, Mekong giant catfish) sống ở sông Mê Kông, dài tới gần ba mét. Nguồn (đã mở 27/11): National Geographic, "Mekong giant catfish", https://www.nationalgeographic.com/animals/fish/facts/mekong-giant-catfish ("up to 10 feet" · "the murky waters of its native river, Southeast Asia's Mekong"); U.S. Fish and Wildlife Service, "Ecological Risk Screening Summary: Giant Mekong Catfish" (PDF), https://fws.gov/sites/default/files/documents/Ecological-Risk-Screening-Summary-Giant-Mekong-Catfish.pdf ("The species is one of the world's largest freshwater fish, measuring up to three meters in length…", trích Hogan 2011). "Dài hơn chiếc giường" suy từ ba mét. Wonders of the Mekong trả trang rỗng. Khớp, không đổi câu. So với chiếc giường (khoảng hai mét) theo luật 2; câu nói "some" vì không phải con nào cũng to vậy. SK-111 giữ cờ: dòng số liệu (chiều dài cá); nguồn đỡ, chờ người kiểm.
> Luật 7: ảnh ô là thuyền gỗ nhỏ trên sông nước nâu, không thấy cá (một ô duy nhất của bài nói con vật ngoài ảnh, Quyết định 40). Không nói loài sắp tuyệt chủng (luật 5). Không thêm tên nơi mới (G5). Không chép ví dụ ("it flows through many countries", "it reaches the south of Vietnam", "boats sail up and down it"). Không nói phù sa, nước nâu vì bùn (`_topic.md`). Câu chính bảy từ, `fact` tám từ (chữ in mười lăm). Từ ngoài: "catfish".
image.brief: [ảnh] **Cần ảnh đúng sông Mê Kông (kể cả sông Tiền, sông Hậu ở Việt Nam), giấy phép hợp lệ (CC0, PD, PDM, CC BY); thiếu thì bỏ tên** (ảnh sông lớn chung và câu dự phòng). Sông rất rộng, nước nâu đục, có thuyền, sà lan ở xa, bờ có hàng dừa hay cây xanh; trang gốc ghi rõ là sông Mê Kông; không chợ nổi đông người, không người nhìn rõ mặt, không chữ, không số trên thuyền; không lũ. Ảnh ngang. Từ khoá tìm ảnh (EN): Mekong River Vietnam; Mekong River boats; Tien River Vietnam
image.alt.en: A small boat on a brown river
image.alt.vi: Chiếc thuyền nhỏ trên dòng sông nước nâu
examples.1.en: it flows through many countries
examples.1.vi: sông chảy qua nhiều nước
examples.2.en: it reaches the south of Vietnam
examples.2.vi: sông chảy về miền Nam Việt Nam
examples.3.en: boats sail up and down it
examples.3.vi: thuyền đi lại trên sông
> Ảnh mới, chỉ dùng ở ô này. Bé kể được một con sông lớn ở Việt Nam (mục tiêu SK-058).
> Ảnh lượt 2 (designer 19/11, B1): "Vietnam 08 - 148 - life on the Mekong", CC BY 2.0, đúng sông Mê Kông; một thuyền gỗ nhỏ có mui chở củi trên sông nước nâu, bờ cây và lục bình; không chữ. Tên nơi giữ. `alt` cũ "A wide, brown river with boats" → "A small boat on a brown river" · "Chiếc thuyền nhỏ trên dòng sông nước nâu"; ví dụ ba cũ "big boats sail on it" · "thuyền lớn đi lại trên sông" → "boats sail up and down it" · "thuyền đi lại trên sông" (ảnh không có thuyền lớn).
> **Câu dự phòng khi thiếu ảnh đúng nơi:** `label` "Big river" · "Sông lớn"; `sentence` "Big rivers carry many boats." · "Sông lớn có nhiều thuyền qua lại."; ví dụ một "some rivers flow very far" · "có sông chảy rất xa"; ví dụ hai "the water can look brown" · "nước sông có khi trông nâu đục"; ví dụ ba "big boats sail on them" · "thuyền lớn đi lại trên sông"; `alt` giữ. Ghép ý chính không đổi (đã tính). Ghi tên nơi bị bỏ ở `_topic.md`.
> [CẦN KIỂM] Sông Mê Kông rất dài (khoảng bốn nghìn ba trăm tới bốn nghìn tám trăm cây số tuỳ nguồn; bài không nói số), chảy qua sáu nước, ở Việt Nam chảy qua đồng bằng sông Cửu Long. Nghe thử EN "Mekong", VI "Mê Kông".

#### group explore_by_river
label.en: By the river
label.vi: Bên sông
color: nau_dat
sentence.en: People live, travel and fish by rivers.
sentence.vi: Người ta sống, đi lại và đánh cá bên sông.
fact.en: Many old cities grew up beside big rivers.
fact.vi: Nhiều thành phố xưa mọc lên bên sông lớn.
> Đã kiểm SK-111 (UCLA World History for Us All, SUNY Herkimer) Từ rất lâu, nhiều thành phố cổ hình thành bên sông lớn (sông Nin, sông Hằng, sông Hoàng Hà…) vì có nước, đường thuyền, đất tốt. Nguồn (đã mở 27/11): University of California Los Angeles, World History for Us All, "Big Era Three, landscape teaching unit 3", https://whfua.history.ucla.edu/units/three/landscape/Era03_landscape3.php ("earliest civilizations that arose in the valleys of the Tigris-Euphrates River" · "the Nile River (Egypt), and the Indus River (today Pakistan and northwestern India)"); SUNY Herkimer (Lumen Learning, World Civilization, giáo trình mở do trường đăng), "River valley civilizations", https://courses.lumenlearning.com/suny-hccc-worldcivilization/chapter/river-valley-civilizations/ ("The first civilizations formed on the banks of rivers."). Nguồn nói "civilizations" (nền văn minh), câu nói "old cities" (nới nhẹ cho trẻ, chấp nhận). Khớp, không đổi câu. Câu không nêu tên sông nào (G5, không thêm tên nơi mới).
> Khớp ảnh (bờ sông tấp nập, thuyền, cầu, nhà). Không chép ví dụ ("boats carry people and goods", "houses line the riverbank", "like the Red River in Hanoi"). Không nói thuyền chở người (câu q3, đáp án là ảnh này). Câu chính bảy từ, `fact` tám từ (chữ in mười lăm). Từ ngoài: "cities" (?).
image.brief: [ảnh] Cảnh bên sông ở Việt Nam: vài ngôi nhà gỗ hay nhà sàn dọc bờ, một con đò hay thuyền nhỏ neo hay đang đi, có thể có lưới đánh cá phơi; người ở xa, không nhận ra mặt, không trẻ em bơi; không lũ; không biển hiệu, chữ, số trên thuyền. Có thể chép mục `tray_river` của Discoverer `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (sông miền Bắc có thuyền, CC0) nếu thấy nhà ven bờ. Ảnh ngang có khoảng trống (khung vuông Học, thẻ hai lựa chọn 17:10 q3). Từ khoá tìm ảnh (EN): river houses boats Vietnam; riverside village boats; stilt houses river
image.alt.en: A busy riverbank by a bridge
image.alt.vi: Bờ sông tấp nập, có cây cầu
examples.1.en: boats carry people and goods
examples.1.vi: thuyền chở người và hàng hoá
examples.2.en: houses line the riverbank
examples.2.vi: nhà cửa nằm dọc bờ sông
examples.3.en: like the Red River in Hanoi
examples.3.vi: như sông Hồng ở Hà Nội
> Ảnh mới (câu q3, từ `boat`). `alt` không có chữ "boat" · "thuyền" vì câu q3 hỏi "Where can a boat carry people?".
> Ảnh đã chọn (designer 19/11, lệch 5): bờ sông cù lao An Bình (Vĩnh Long), nhiều thuyền gỗ neo, nhà mái đỏ sau hàng cây; nhà không phải nhà gỗ. `alt` cũ "Wooden houses beside a river" · "Nhà gỗ bên bờ sông" → "A busy riverbank with houses" · "Bờ sông tấp nập, có nhà cửa". Không dùng đề xuất "Boats and houses by a river" của designer vì `alt` đáp án đúng câu q3 sẽ chứa chữ "boat" của câu hỏi (luật Lỗi hay gặp số mười hai).
> Lượt 2 (designer 19/11, c2): ảnh cắt bỏ thuyền có chữ sơn; còn dãy thuyền gỗ, cây cầu, cây xanh, một nhà nhỏ mép phải (nhà mái đỏ ra ngoài khung). `alt` → "A busy riverbank by a bridge" · "Bờ sông tấp nập, có cây cầu" (vẫn không có chữ "boat"). Câu chính ô ("People live, travel and fish by rivers.") và ví dụ là lời chung, giữ.
> Ví dụ ba: tên nơi chỉ ở lời, không gắn ảnh. Nếu PM áp khuyến nghị 6 cho mọi tên nơi thì đổi thành "fishing nets dry in the sun" · "lưới đánh cá phơi dưới nắng".
> [CẦN KIỂM] Sông Hồng chảy qua Hà Nội.

### new_words
id: 3545ac34-db17-4852-8915-7422e938a51c
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: river, lake

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): ba giỏ "Sea" · "Biển" (biển), "River" · "Sông" (sông rộng, sông nhìn từ trên cao), "Lake" · "Hồ" (hồ Ba Bể). Bốn thẻ, một, hai, một. Thẻ sai không vào giỏ; xếp hết bốn thẻ là xong.
> **Lấy lại ý SK-072 làm mất** (bài thuộc danh sách lấy lại ý "đủ nhóm"): ba nhóm `required` thành ba giỏ, bé phải tách sông khỏi hồ (mục tiêu "tell rivers and lakes apart"; ý chính một, hai). Theo luật.
> **Bỏ nhóm `limit` "Made by people"** (bể bơi, bể cá), theo SK-071 Quyết định 2: nguyên tắc N1 không là ý chính của bài này. Bể bơi còn ở câu q3 (lựa chọn sai); ý "bể do người làm, không phải hồ" không câu nào hỏi, không đề xuất câu mới (không là ý chính). Thẻ bể bơi là **hình gốc của cả chủ đề** (gốc ở khay bài 1, đã bỏ): brief gốc nay ở lựa chọn `q3_pool` của bài này (bài 6 trỏ về đó). Thẻ bể cá là ảnh mới chỉ dùng ở bài này, không chỗ nào trỏ: bỏ.
> Thứ tự giỏ: "Sea" trước (nước tới chân trời, dễ thấy nhất), rồi "River", "Lake" là giỏ cuối. Ở giỏ biển, bé phải để sông, hồ lại (thấy bờ); ở giỏ sông, bé phải để hồ Ba Bể lại (bờ bao quanh, không phải dải dài): hai lần nghĩ đúng ý bài.
> Ảnh giỏ: ô Học River, Lake là chính ảnh thẻ cũ. Giỏ "Lake" lấy thẻ cũ hồ lặng (`explore_lake`, ô Học; thẻ thành ảnh giỏ nên số chỗ không đổi), giỏ "River" lấy dòng nước chảy qua đá (Discoverer `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` `tray_stream`, chép mục; 29/11 chiều thay ô Học The Mekong vì giống thẻ sông rộng), giỏ "Sea" lấy bãi biển vắng (`goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien` `q3`, như bài 1 w1; ô Học bài này không có biển). Ảnh giỏ cùng loại với thẻ nhưng khác cảnh (tên giỏ chính là loại nơi có nước, như cò với sếu ở `noi-song-tren-trai-dat/04`).
> Toàn ảnh chụp.

### tray
id: f43a0299-85e6-4373-960e-97c8480c85fc
type: sort_into_groups
version: 1
prompt.en: Put each picture in its basket.
prompt.vi: Em xếp mỗi hình vào đúng giỏ nhé.
messages.start.en: Look at the edges of the water.
messages.start.vi: Em nhìn bờ quanh mặt nước nhé.
messages.done.en: Great! Water can flow or be still.
messages.done.vi: Tuyệt! Nước có chỗ chảy đi, có chỗ đứng yên.
> `prompt` sáu từ, `start` bảy từ, `done` bảy từ EN. `start` là cách nghĩ để xếp (bờ ở đâu), không gọi tên giỏ; gần gợi ý câu q2 ("Look at the edges of the water."), chấp nhận vì cùng một cách nhìn. `done` giữ đúng chữ `balanced` cũ (câu chung gộp ý chính một, hai). Lời `has_limited` cũ bỏ (khay SK-072).

#### group tray_seas
label.en: Sea
label.vi: Biển
color: vang_hoe
image.brief: Dùng lại hình `q3` ở bài `goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien`. Từ khoá tìm ảnh (EN): empty beach blue sea
image.alt.en: A beach by the sea
image.alt.vi: Bãi biển vắng
> Ảnh giỏ: bãi cát và biển, khác thẻ biển (chỉ có nước tới chân trời).

#### group tray_rivers
label.en: River
label.vi: Sông
color: cham
image.brief: Dùng lại hình `tray_stream` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): stream small rocks clear water
image.alt.en: Water flowing over rocks
image.alt.vi: Nước chảy qua những hòn đá
> Sửa 29/11 chiều (tester "Lô nội dung 2" mục a): ảnh cũ sông Mê Kông (sông rộng nước nâu, có thuyền) trông giống thẻ "Wide river" (sông Lô, cũng rộng, nước nâu). Nay là dòng nước trong chảy qua đá giữa hai bờ cây (ảnh thẻ suối của Discoverer *Bề mặt Trái Đất* bài 1; khác nhóm tuổi nên designer **chép mục**): khác cảnh với cả hai thẻ sông (nước trong, đá, hẹp), và cho thấy điều bé cần nhớ ở giỏ này: nước sông **chảy** (câu chính ô River). Nhãn giỏ vẫn là "River" · "Sông". `alt` riêng không có chữ "stream" để khỏi dạy thêm từ. Ô The Mekong giữ ở Học, nay một chỗ.

#### group tray_lakes
label.en: Lake
label.vi: Hồ
color: gi_dong
image.brief: Dùng lại hình `explore_lake`. Từ khoá tìm ảnh (EN): calm lake trees shore
image.alt.en: Calm water ringed by trees
image.alt.vi: Mặt nước lặng, cây mọc quanh bờ
> SK-071 bước 2 (29/11): thẻ cũ `tray_lake` (hồ lặng) thành ảnh giỏ; khoá thẻ cũ không chỗ nào trỏ (Discoverer có khoá `tray_lake` riêng ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`, khác bài). Khác thẻ hồ Ba Bể (hồ giữa núi). Designer đổi mục `tray.tray_lake` thành `tray.tray_lakes`, cùng ảnh, cùng crop.

#### item tray_sea
label.en: Open sea
label.vi: Biển khơi
group: tray_seas
image.brief: Dùng lại hình `tray_sea` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): open sea horizon
image.alt.en: Wide blue water to the sky
image.alt.vi: Nước xanh mênh mông tới chân trời
feedback.en: Look! Can you see the far shore?
feedback.vi: Em nhìn xem, có thấy bờ bên kia không?
> SK-071 bước 2: nhãn thẻ cũ "Sea" · "Biển" trùng tên giỏ, đổi thành "Open sea" · "Biển khơi" (chữ của bài 1 câu q4). Sinh lại hai clip nhãn.

#### item tray_river
label.en: Wide river
label.vi: Sông rộng
group: tray_rivers
image.brief: Dùng lại hình `explore_river`. Từ khoá tìm ảnh (EN): wide river ripples
image.alt.en: A wide river with ripples
image.alt.vi: Dòng sông rộng gợn sóng
feedback.en: Look! Can you see both banks?
feedback.vi: Em nhìn xem, có thấy cả hai bờ không?

#### item tray_river_above
label.en: River from above
label.vi: Sông nhìn từ trên cao
group: tray_rivers
image.brief: Dùng lại hình `explore_water` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): winding river aerial fields
image.alt.en: Water winding through rice fields
image.alt.vi: Dải nước uốn lượn qua ruộng lúa
feedback.en: Look! It winds along like a ribbon.
feedback.vi: Em nhìn xem, nó uốn lượn như dải lụa.

#### item tray_ba_be
label.en: Mountain lake
label.vi: Hồ trên núi
group: tray_lakes
image.brief: [ảnh] **Cần ảnh đúng hồ Ba Bể, giấy phép hợp lệ (CC0, PD, PDM, CC BY); thiếu thì bỏ tên** (ảnh hồ giữa núi đồi chung, nhãn dự phòng). Mặt hồ xanh lặng nằm giữa núi rừng, chụp từ trên cao hay từ bờ, thấy núi bao quanh; có thể có một con thuyền nhỏ ở xa; trang gốc ghi rõ là hồ Ba Bể; không người nhìn rõ, không chữ, không biển hiệu. Khác `explore_lake` (khác ảnh; hồ này có núi quanh). Ảnh vuông hay ngang (món Chơi vuông, thẻ thưởng vuông). Từ khoá tìm ảnh (EN): Ba Be Lake; Ba Be National Park lake; lake among mountains Vietnam
image.alt.en: A green lake among mountains
image.alt.vi: Hồ nước xanh giữa núi rừng
feedback.en: Look! Is there land on every side?
feedback.vi: Em nhìn xem, mọi phía đều có bờ không?
> Hình gốc (kệ Chơi, thẻ `ba_be_card`).
> **Nhãn dự phòng khi thiếu ảnh đúng nơi:** `label` "Lake in the hills" · "Hồ giữa núi đồi"; `alt` giữ.
> `feedback` bốn thẻ sáu tới bảy từ EN, chỉ chỗ cần nhìn (bờ bên kia, hai bờ, dải uốn lượn, bờ mọi phía), không chứa chữ của tên giỏ đúng ở EN lẫn VI ("sea", "biển"; "river", "sông"; "lake", "hồ"). Thẻ biển thuộc giỏ đầu nên không bao giờ bị từ chối (vẫn cần `feedback`); hai thẻ sông bị chạm sai khi giỏ "Sea" mở; hồ Ba Bể khi giỏ "Sea" hay "River" mở. Câu hồ Ba Bể gần gợi ý câu q1 ("Look for land on every side."), cùng một cách nhìn.
> SK-071 bước 2 (29/11): bỏ hai thẻ bẫy `tray_pool` (bể bơi; nơi giữ brief gốc nay là `q3_pool` của bài này) và `tray_fishtank` (bể cá, ảnh chỉ dùng ở bài này). Designer bỏ mục `tray.tray_fishtank`; mục `tray.tray_pool` của bài này bỏ, mục gốc `tray.tray_pool` ở `dat-lien-va-bien.json` chuyển thành `q3.q3_pool` ở `song-va-ho.json` (cùng ảnh, cùng crop).

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q2, q5; ba lựa chọn), `true_false` (q3 Đúng, q6 Đúng), `order_sequence` (q4). SK-193 (22/12).
> Hình câu `single_choice` và `order_sequence` là hàng rào tre trung tính. Mọi lựa chọn là ảnh chụp bé đã gặp hôm nay (ô Học hay kệ Chơi); câu q4 có ảnh ao của chủ đề #1 (thẻ xếp thứ tự, không có một đáp án riêng).

### q1
id: 3941efc6-7a95-4ea4-ac44-6a7178e42bbd
format: single_choice
version: 1
dok: 1
> dựa trên ô Lake (câu chính "A lake has land all around it.") và thẻ Lake ở Chơi.
prompt.en: Which one is a lake?
prompt.vi: Hình nào là cái hồ?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for land on every side.
hint.vi: Em tìm chỗ nước có bờ ở mọi phía nhé.
explanation_correct.en: Yes! Its water lies calm and still.
explanation_correct.vi: Đúng rồi! Nước hồ nằm yên, phẳng lặng.
explanation_wrong.en: The answer is the lake. Land is all around.
explanation_wrong.vi: Đáp án là cái hồ. Hồ có đất bao quanh.
> DOK 1: nhận ra hồ (ô Lake). Ba ảnh khác rõ: dải sông có gợn chảy, mặt hồ lặng có bờ quanh, biển tới chân trời. Gợi ý chỉ điều nhìn thấy, không gọi tên hồ.

#### option q1_river
correct: false
feedback.en: This river runs on and on.
feedback.vi: Dòng sông này chảy dài mãi.
label.en: river
label.vi: dòng sông
image.brief: Dùng lại hình `explore_river`. Từ khoá tìm ảnh (EN): wide river ripples
image.alt.en: A wide river with ripples
image.alt.vi: Dòng sông rộng gợn sóng

#### option q1_lake
correct: true
label.en: lake
label.vi: cái hồ
image.brief: Dùng lại hình `explore_lake`. Từ khoá tìm ảnh (EN): calm lake trees shore
image.alt.en: Calm water ringed by trees
image.alt.vi: Mặt nước lặng, cây mọc quanh bờ

#### option q1_sea
correct: false
feedback.en: This water stretches to the sky.
feedback.vi: Mặt nước này rộng tới tận chân trời.
label.en: sea
label.vi: biển
image.brief: Dùng lại hình `tray_sea` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): open sea horizon
image.alt.en: Wide blue water to the sky
image.alt.vi: Nước xanh mênh mông tới chân trời

### q2
id: 58d1df9c-4684-4762-93c5-a90f763eafd8
format: single_choice
version: 2
dok: 1
> dựa trên ô By the river (`fact` "Many old cities grew up beside big rivers.").
prompt.en: Where did many old cities grow?
prompt.vi: Nhiều thành phố xưa mọc lên ở đâu?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think where people get fresh water.
hint.vi: Em nghĩ xem người ta lấy nước ngọt ở đâu nhé.
explanation_correct.en: Yes! People there had water and boats.
explanation_correct.vi: Đúng rồi! Ở đó người ta có nước và thuyền.
explanation_wrong.en: The answer is by a big river.
explanation_wrong.vi: Đáp án là bên sông lớn.
> SK-193: câu Đúng cũ chép ý chính ô Lake (trùng q1).

#### option q2_river
correct: true
label.en: big river
label.vi: sông lớn
image.brief: Dùng lại hình `explore_by_river`. Từ khoá tìm ảnh (EN): river houses boats Vietnam
image.alt.en: A busy riverbank by a bridge
image.alt.vi: Bờ sông tấp nập, có cây cầu

#### option q2_dunes
correct: false
feedback.en: Dry sand hills hold little water.
feedback.vi: Đồi cát khô, rất ít nước.
label.en: sand hills
label.vi: đồi cát
image.brief: Dùng lại hình `q4_dunes` ở bài `sinh-vat-song-o-dau/noi-song-cua-con-vat`. Từ khoá tìm ảnh (EN): sand dunes
image.alt.en: Sand hills on a sunny day
image.alt.vi: Đồi cát ngày nắng

#### option q2_ice
correct: false
feedback.en: This icy sea is very cold.
feedback.vi: Vùng biển băng này lạnh lắm.
label.en: sea ice
label.vi: băng trên biển
image.brief: Dùng lại hình `q3_ice` ở bài `noi-song-tren-trai-dat/bac-cuc`. Từ khoá tìm ảnh (EN): arctic sea ice
image.alt.en: Sea ice on a cold sea
image.alt.vi: Băng trên vùng biển lạnh

### q3
id: 1d1f4799-1ea3-4919-a119-9dda86de8a56
format: true_false
version: 2
dok: 1
> dựa trên ô The Mekong (`fact` "Some catfish here grow longer than a bed.").
prompt.en: Some river fish are longer than beds.
prompt.vi: Có loài cá sông dài hơn cả chiếc giường.
image.brief: Dùng lại hình `explore_mekong`. Từ khoá tìm ảnh (EN): Mekong River boats
image.alt.en: A small boat on a brown river
image.alt.vi: Chiếc thuyền nhỏ trên dòng sông nước nâu
answer: true
hint.en: Think how big the Mekong is.
hint.vi: Em nghĩ xem sông Mê Kông lớn thế nào nhé.
explanation_correct.en: Yes! Giant catfish live in the Mekong.
explanation_correct.vi: Đúng rồi! Sông Mê Kông có cá tra dầu khổng lồ.
explanation_wrong.en: This is true. Some catfish are huge.
explanation_wrong.vi: Câu này đúng. Có loài cá tra rất to.
feedback_false.en: Big rivers can hide very big fish.
feedback_false.vi: Sông lớn là nhà của những con cá rất to.
> SK-193: câu thuyền chở người cũ trùng ý q5. Ảnh bể bơi chuyển sang q5.
> [CẦN KIỂM] Cá tra dầu sông Mê Kông dài tới khoảng ba mét.

### q4
id: c2a8310c-3843-40c3-9a9e-05a0d7b332ad
format: order_sequence
version: 1
dok: 2
> dựa trên ô Lake (`fact` "A pond is a small lake."; hình hồ) và hình biển mênh mông đã gặp ở kệ Chơi bài này và bài 1.
prompt.en: Start with the smallest. Put them in order.
prompt.vi: Bắt đầu từ chỗ nhỏ nhất. Em xếp theo thứ tự nhé.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
answer: q4_pond, q4_lake, q4_sea
hint.en: Look at how wide each water is.
hint.vi: Em nhìn xem mỗi chỗ nước rộng tới đâu nhé.
explanation_correct.en: Yes! The sea is far bigger than lakes.
explanation_correct.vi: Đúng rồi! Biển rộng hơn hồ rất nhiều.
explanation_wrong.en: The order is pond, lake, then sea.
explanation_wrong.vi: Thứ tự là ao, hồ, rồi biển.
> DOK 2: so độ rộng ba nơi có nước (ví dụ hai ô Lake "a pond is like a small lake"; bài 1 "the sea is much wider"). `prompt` nêu đầu nhỏ; gợi ý chỉ nhắc đầu kia. Thẻ trong file không theo thứ tự đúng. Ba thẻ là ảnh chụp, khung vuông.
> Ảnh ao phải thấy hết cái ao, nhỏ rõ ràng so với hồ; ảnh hồ thấy bờ bên kia; ảnh biển không thấy bờ (designer kiểm ba ảnh cạnh nhau).

#### item q4_lake
label.en: lake
label.vi: hồ
image.brief: [ảnh] Ảnh thật khác `explore_lake`: một cái hồ lặng, cây mọc quanh bờ, thấy bờ bên kia ("Mirror Lake", PD), không người, không chữ. Từ khoá tìm ảnh (EN): calm lake trees shore
image.alt.en: Calm water ringed by trees
image.alt.vi: Mặt nước lặng, cây mọc quanh bờ

#### item q4_sea
label.en: sea
label.vi: biển
image.brief: [ảnh] Ảnh thật khác `tray_sea`: biển xanh mở tới chân trời, không thấy bờ ("Open Ocean", CC BY 2.0), không người, không chữ. Từ khoá tìm ảnh (EN): open sea horizon
image.alt.en: Wide blue water to the sky
image.alt.vi: Nước xanh mênh mông tới chân trời

#### item q4_pond
label.en: pond
label.vi: ao
image.brief: Dùng lại hình `q1` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): village pond duckweed bank
image.alt.en: A small pond among trees
image.alt.vi: Cái ao nhỏ giữa rừng cây
> Tester c12 (19/11): ảnh `q1` của `ca-va-luong-cu` là ao trong rừng (Ba Lan), không phải làng; `alt` riêng của chỗ này đổi theo ảnh (`alt` gốc "A pond in a village" · "Cái ao ở làng quê"). Nếu designer đổi sang ảnh ao sen Bình Quới thì `alt` theo dòng phương án dưới.
> Nếu ảnh ao này không thấy hết bờ ao trong khung vuông (ảnh nhìn ngang, bờ xa), designer báo phiên chính: phương án là chép mục `tray_pond` của Discoverer `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (ao sen Bình Quới, CC BY 3.0, thấy hết ao), đặt key `q4_pond`, `alt` "A small pond with lotus leaves" · "Cái ao nhỏ có lá sen".

### q5
id: 7ca5fe2d-dfaf-4be4-88b7-f8305bcfe58a
format: single_choice
version: 2
dok: 2
> dựa trên ô By the river (câu chính "People live, travel and fish by rivers.") và ô River (nước chảy đi).
> SK-193 (22/12): thêm lựa chọn thứ ba (bể bơi).
prompt.en: Which one looks long, like a ribbon?
prompt.vi: Cái nào dài như một dải lụa?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look at the shape of the water.
hint.vi: Em nhìn hình dáng của mặt nước nhé.
explanation_correct.en: Yes! A river is long and thin.
explanation_correct.vi: Đúng rồi! Dòng sông dài và hẹp.
explanation_wrong.en: The answer is the river. It is long and winding.
explanation_wrong.vi: Đáp án là dòng sông. Sông dài và uốn lượn.
> **E2 29/11 tối (SK-082 danh sách Quiz Explorer, #9 4·q5):** câu cũ "From up high, which one is a river?" (ý 4.1) thay bằng câu hỏi ý chính ba (4.3, trước chỉ có câu DOK 1). `## Lộ trình` ghi câu 5 là `single_choice`: câu mới **giữ SC**, không đổi khoá format; không chuyển sang q4 (xem ô q4 bài này). Hai lựa chọn và đáp án giữ (dòng sông nhìn từ trên cao ✓, cái hồ); `feedback` hồ viết lại. Câu thay, giữ `id` cũ của ô (gắn lại 29/11 đêm), cần `tts` `prompt`, `hint`, giải thích, `feedback`.
> DOK 2: áp ý "người đi lại trên sông" và ý chính một, hai (sông dài, nước chảy; hồ có đất bao quanh, nước đứng yên) để chọn chỗ đi thuyền từ nơi này tới nơi khác. Hồ cũng có thuyền, nhưng hồ có đất bao quanh, không dẫn tới thị trấn khác: lựa chọn sai gần.

#### option q5_river
correct: true
label.en: river
label.vi: dòng sông
image.brief: Dùng lại hình `explore_water` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): winding river aerial fields
image.alt.en: Water winding through rice fields
image.alt.vi: Dòng nước uốn lượn giữa ruộng lúa

#### option q5_lake
correct: false
feedback.en: A lake has land all around it.
feedback.vi: Hồ có đất bao quanh.
label.en: lake
label.vi: cái hồ
image.brief: [ảnh] Ảnh thật khác `explore_lake` và `q4_lake`: hồ lặng có cây vàng mùa thu quanh bờ (Centennial Park, crop 5:2 riêng), không người, không chữ. Từ khoá tìm ảnh (EN): calm lake trees shore
image.alt.en: Calm water ringed by trees
image.alt.vi: Mặt nước lặng, cây mọc quanh bờ

#### option q5_pool
correct: false
feedback.en: A pool has walls on every side.
feedback.vi: Bể bơi có thành bể vây kín.
label.en: swimming pool
label.vi: bể bơi
image.brief: [ảnh] Một bể bơi ngoài trời vắng người, nước xanh trong, thành bể lát gạch, thấy rõ là bể do người xây; không người, không trẻ em, không biển báo, không chữ, không logo khách sạn. Từ khoá tìm ảnh (EN): empty outdoor swimming pool; swimming pool no people
image.alt.en: An empty swimming pool
image.alt.vi: Bể bơi vắng người

### q6
id: 8976d200-d41d-47b9-8b51-ff12ecc095a4
format: true_false
version: 2
dok: 2
misconception: river_water_still
> dựa trên ô River (câu chính "A river is long. Its water flows."; ảnh gợn sóng chảy).
> SK-193 (22/12): đổi từ câu Sai (chữ "just" lộ đáp án) sang câu Đúng. Các dòng `>` cũ phía dưới là lịch sử.
prompt.en: River water travels a long way.
prompt.vi: Nước sông đi được một quãng đường dài.
image.brief: Dùng lại hình `explore_river`. Từ khoá tìm ảnh (EN): wide river ripples
image.alt.en: A wide river with ripples
image.alt.vi: Dòng sông rộng gợn sóng
answer: true
hint.en: Look at the ripples on the water.
hint.vi: Em nhìn những gợn sóng trên mặt nước nhé.
explanation_correct.en: Yes! River water keeps flowing along.
explanation_correct.vi: Đúng rồi! Nước sông luôn chảy đi.
explanation_wrong.en: This is true. River water flows along.
explanation_wrong.vi: Câu này đúng. Nước sông chảy đi.
feedback_false.en: Ripples show this water is moving.
feedback_false.vi: Gợn sóng cho thấy nước đang chảy.
> Câu misconception (`river_water_still`), bằng hình, DOK 2: bé nghĩ sông là "cái hồ dài" sẽ chạm ngón cái lên. Câu chỉ kiểm một việc: nước sông có chảy không. Hình là dòng sông có gợn chảy (đúng vật được nói tới). `explanation_correct` là đúng câu `correction` ở `_topic.md`. Gợi ý (chiếc lá trôi) và phản hồi (gợn sóng) không lặp ý.
> Không nói nước chảy về đâu (Discoverer #10 *Sông, hồ và vòng tuần hoàn nước*).

## Từ vựng

### river
id: c393862a-015a-4cb9-888f-77a4923fcd52
tier: core
term.en: river
term.vi: sông
example.en: Boats go up and down the river.
example.vi: Thuyền đi ngược xuôi trên sông.
image.brief: Dùng lại hình `explore_river`. Từ khoá tìm ảnh (EN): wide river ripples
image.alt.en: A wide river with ripples
image.alt.vi: Dòng sông rộng gợn sóng

### lake
id: c8b1d1d6-8329-425d-bbca-ff340a17da4e
tier: core
term.en: lake
term.vi: hồ
example.en: Ducks swim on the calm lake.
example.vi: Vịt bơi trên mặt hồ phẳng lặng.
image.brief: Dùng lại hình `explore_lake`. Từ khoá tìm ảnh (EN): calm lake trees shore
image.alt.en: Calm water ringed by trees
image.alt.vi: Mặt nước lặng, cây mọc quanh bờ

### flow
id: a40d063f-56a8-4c2d-88f7-b95d0e9eca24
tier: extra
term.en: flow
term.vi: chảy
example.en: Watch the river water flow.
example.vi: Em ngắm nước sông chảy.
image.brief: Dùng lại hình `explore_water` ở bài `nui-song-va-bien/dat-lien-va-bien`. Từ khoá tìm ảnh (EN): winding river aerial fields
image.alt.en: Water winding through rice fields
image.alt.vi: Dải nước uốn lượn qua ruộng lúa

### boat
id: 0837575c-6adb-460c-8426-2ed6f891d65d
tier: extra
term.en: boat
term.vi: thuyền
example.en: A small boat crosses the river.
example.vi: Con đò nhỏ qua sông.
image.brief: Dùng lại hình `explore_by_river`. Từ khoá tìm ảnh (EN): river houses boats Vietnam
image.alt.en: A busy riverbank by a bridge
image.alt.vi: Bờ sông tấp nập, có cây cầu

## Thưởng

### mountain_lake_card
id: eac7b4b7-88a0-45ad-8316-3a2ff229c0af
set: landforms
rarity: common
name.en: Mountain lake
name.vi: Hồ trên núi
tag.en: A lake among mountains
tag.vi: Hồ giữa núi rừng
> SK-163 (11/12, G5): bộ `landforms` 5/6 thẻ là nơi ở Việt Nam; pm chốt tối đa một nửa. Thẻ Hồ Ba Bể đổi sang thẻ dự phòng "Mountain lake" (có sẵn ở dòng `>` dưới), key `ba_be_card` → `mountain_lake_card`, giữ `id`. **Dev: grep mọi chỗ trỏ `ba_be_card` (test, thẻ, CMS).** Ảnh giữ `tray_ba_be`, chữ bé nghe không nêu tên nơi.
fact.en: Some lakes lie high among mountains.
fact.vi: Có hồ nằm trên cao, giữa núi rừng.
image.brief: Dùng lại hình `tray_ba_be`. Từ khoá tìm ảnh (EN): lake among mountains
image.alt.en: A green lake among mountains
image.alt.vi: Hồ nước xanh giữa núi rừng
> Bộ `set: landforms`.
> **Thẻ dự phòng khi thiếu ảnh đúng nơi:** key `mountain_lake_card`, `name` "Mountain lake" · "Hồ trên núi", `tag` giữ, `fact` "Some lakes lie high among mountains." · "Có hồ nằm trên cao, giữa núi rừng.", hình dùng lại ảnh hồ giữa núi chung của món `tray_ba_be`.
> [CẦN KIỂM] Hồ Ba Bể gồm ba hồ nhỏ nối nhau (Pé Lầm, Pé Lù, Pé Lèng), tên "Ba Bể" nghĩa là "ba hồ"; nằm giữa núi đá vôi. Nghe thử EN "Ba Be".

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q2, q3, q5, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** toàn ảnh chụp thật (CC0, PD, PDM, CC BY có ghi công). Không hình vẽ.
- **Ảnh mới (sáu):** `explore_river` (sông rộng có gợn chảy), `explore_lake` (hồ lặng, thấy bờ quanh), `explore_mekong` (**cần ảnh đúng sông Mê Kông**), `explore_by_river` (nhà và thuyền ven sông), `tray_ba_be` (**cần ảnh đúng hồ Ba Bể**; thẻ `ba_be_card` dùng lại), `tray_fishtank` (bể cá). `explore_river`, `explore_lake` là **hình gốc của cả chủ đề** (bài 5, 6 dùng lại): giữ đúng key và `alt`.
- **Sông khác hồ rõ bằng mắt** (luật Explorer số bảy): sông là dải nước dài, thấy gợn chảy; hồ là mặt nước lặng, thấy bờ bao quanh. Câu q1, q5 đặt hai ảnh này cạnh nhau.
- **Câu q4:** ao, hồ, biển phải nhìn ra ngay nhỏ, vừa, lớn (ghi chú dưới thẻ `q4_pond`).
- **An toàn** (khuyến nghị 7): không trẻ em bơi, lội, đứng mép nước; không lũ, nước tràn bờ; không người đuối nước, thuyền lật.
- **Dùng lại trong chủ đề:** bài 1 `explore_water`, `tray_sea`, `tray_pool`; bài 3 `explore_plain` (w1). *(SK-071 bước 2, 29/11: `tray_pool` nay có nơi giữ brief gốc ở `q3_pool` bài này, không còn trỏ sang bài 1.)*
- **Dùng lại chủ đề khác:** `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha` `w1` (hàng rào tre); `goi-ten-va-nhom-dong-vat/ca-va-luong-cu` `q1` (ao, câu q4); `noi-song-tren-trai-dat/rung-ngap-man-va-dam-lay` `explore_swamp` (w2). *(SK-071 bước 2: thêm `goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien` `q3` cho giỏ "Sea".)*
- **Ảnh giỏ (SK-071 bước 2, 29/11), không ảnh mới:** giỏ "Sea" bãi biển vắng (`goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien` `q3`); giỏ "River" nước chảy qua đá (Discoverer `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` `tray_stream`, chép mục; 29/11 chiều thay `explore_mekong`); giỏ "Lake" `explore_lake` (thẻ cũ `tray_lake` thành giỏ, cùng ảnh, cùng crop). Mục ảnh: thêm `tray.tray_seas`, `tray.tray_rivers`; đổi `tray.tray_lake` → `tray.tray_lakes`; bỏ `tray.tray_fishtank`, `tray.tray_pool` (bài này); thêm `q3.q3_pool` mang ảnh gốc bể bơi (chuyển từ `dat-lien-va-bien.json`). Thẻ cùng giỏ: biển (giỏ biển); sông rộng, sông nhìn từ trên cao (giỏ sông); hồ Ba Bể (giỏ hồ).
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; chốt sau `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `oc-bach-tuoc-va-con-vat-bien/q3` bãi biển | giỏ "Sea" | 1 |
  | `explore_mekong` sông Mê Kông | ô Học | 1 (29/11 chiều: giỏ "River" đổi sang ảnh khác) |
  | Discoverer `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` `tray_stream` nước chảy qua đá | giỏ "River" | 1 (chép mục; designer xem crop vuông) |
  | `explore_lake` hồ lặng | ô Học, giỏ "Lake" (trước là thẻ), q1, q2, q4, q5, từ `lake` | bảy (từ trước, không do giỏ; SK-077) |
  | `explore_river` sông rộng | ô Học, thẻ, q1, q6, từ `river` | năm (từ trước; SK-077) |
  | `dat-lien-va-bien/explore_water` sông từ trên cao | thẻ, q5, từ `flow` | 3 |
  | `tray_ba_be` hồ Ba Bể | thẻ, thẻ thưởng | 2 |
  | `dat-lien-va-bien/tray_sea` biển | thẻ, q1, q4 | 3 |
  | `q3_pool` bể bơi | q3 | 1 (trước hai) |
- **Màu:** Học: River `cham`, Lake `gi_dong`, The Mekong `vang_hoe`, By the river `nau_dat`. Giỏ: Biển `vang_hoe`, Sông `cham`, Hồ `gi_dong` (nhóm Do người làm ra `do_son` đã bỏ).

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (river, lake). Chơi `sort_into_groups` (SK-071 bước 2): ba giỏ (`tray_seas`, `tray_rivers`, `tray_lakes`, theo thứ tự mở), bốn thẻ, không món bẫy. Khởi động `true_false` (w1 Đúng, w2 Sai). Quiz `single_choice` (q1 ba lựa chọn; q3, q5 hai lựa chọn), `true_false` (q2 Đúng, q6 Sai), `order_sequence` (q4, ba thẻ). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`river_water_still`). Không có `labels` ở câu `true_false`.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Sea" mở; chạm Sông rộng → thẻ về kệ, đọc `feedback` ("Look! Can you see both banks?"); chạm Biển khơi → giỏ đóng, giỏ "River" mở; chạm Hồ Ba Bể → thẻ về kệ, đọc `feedback` ("Look! Is there land on every side?"); chạm Sông rộng, Sông nhìn từ trên cao → giỏ đóng, giỏ "Lake" mở; chạm Hồ Ba Bể → `done` và mũi tên sang Quiz.
- **Khoá ảnh đổi chỗ:** nơi giữ brief gốc bể bơi là `q3_pool` (bài này; trước là `tray_pool` bài 1).
- **Khởi động:** w1 → `nui-song-va-bien/dong-bang-va-ruong-lua` (id có sẵn); w2 → `noi-song-tren-trai-dat/rung-ngap-man-va-dam-lay` (đã có id).
- **Thẻ thưởng:** `ba_be_card` (dự phòng `mountain_lake_card`), bộ `landforms`.
- **Từ EN có thể ngoài Starters/Movers:** ripples, flows, still, pond, riverbank, goods, Mekong, Hoan Kiem, Red River, swamp, lotus, ribbon, winds, goldfish, tank. Nghe thử giọng EN đọc "Mekong", "Hoan Kiem Lake", "Ba Be"; giọng VI đọc "Mê Kông", "Hồ Gươm", "Ba Bể", "ngược xuôi".
