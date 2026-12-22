---
id: 447565f9-50da-407e-b52b-7b3a33468761
topic: thoi-tiet-va-cac-mua
slug: mua-thu-va-mua-dong
order: 3
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: spectrum
---

## Tiêu đề
en: Autumn and winter
vi: Mùa thu và mùa đông
> Giữ đúng tên ở `content/syllabus.json` (key `new-weather-and-seasons`, bài số ba).

## Mục tiêu
en: I can name signs of autumn and winter.
vi: Em kể được dấu hiệu của mùa thu và mùa đông.
> Trạng thái: **nháp do AI soạn, chưa duyệt.** Soi Explorer lô E2 (SK-162, content-editor V1, 10/12): bậc sửa tại chỗ (ý chính 1 đổi cho ghép ô; q5 bỏ "foggy"; không bump). Tên autumn, winter nay bắt đầu ở bài này (bài 2 đã bỏ hai tên).
> Chủ đề mới, không bám Oak (`_topic.md` mục Nguồn). Ý lấy từ `signs-of-autumn`, `signs-of-winter`, `weather-in-autumn`, `weather-in-winter`, `day-length-in-winter`; viết lại bằng dấu hiệu miền Bắc Việt Nam; không chép câu, hình, câu quiz.
> Bài core. Sửa `winter_means_snow` ở ô Học "Winter" (ảnh phố mùa đông không tuyết) và câu q6 (gắn key).
> SK-165 (11/12): Chơi đổi từ giỏ sang `arrange_board/axis` nóng → lạnh (xem mục Chơi). K10 đạt: không câu Quiz nào dựa vào Chơi (q1 ô Winter; q2 ô Autumn; q3 ô Short days; q4 ô Autumn, Winter và bài 2; q5 ô Red leaves, Winter; q6 ô Winter). Ý chính, Khởi động, Học không đổi.
> SK-075 (27/11, nháp AI, G1–G5): tên bài, Mục tiêu, ba ý chính vốn không nói miền hay Việt Nam, giữ nguyên. Bài thôi gắn với miền Bắc: mùa thu, mùa đông là của "những nơi có bốn mùa" (ý chính một bài 2). Chỗ duy nhất bé nghe "Hà Nội" là giải thích câu q6; nay nói ý chung "nhiều nơi mùa đông không có tuyết" (sửa luôn `correction` của `winter_means_snow` ở `_topic.md`). Ví dụ Việt Nam còn lại (lá bàng đỏ, ảnh phố Hà Nội, ví dụ không đọc: Trung thu, hoa sữa) đều đứng cạnh ví dụ nơi khác trong cùng ô (`fact` ô "Autumn", "Red leaves" dẫn nguồn cây vùng ôn đới; `fact` ô "Winter" nói sương mù chung).

## Ý chính
1.en: Cool days with blue skies come in autumn.
1.vi: Mùa thu có những ngày mát, trời xanh.
2.en: Winter is cold. We wear warm clothes.
2.vi: Mùa đông trời lạnh. Mình mặc áo ấm.
3.en: Winter days are short. It gets dark early.
3.vi: Mùa đông ngày ngắn. Trời tối sớm.
> K1–K16 (SK-162, 10/12): bậc sửa tại chỗ. K1, K3: ô đầu "Autumn" câu chính "Autumn days are cool, with blue skies." cạnh ảnh trời xanh, hàng cây; ý chính 1 mở bằng điều thấy ("cool days with blue skies") rồi mới gọi tên mùa; vòng 2 (11/12) đổi từ "Some leaves turn yellow in autumn." vì máy ghép nhầm ô Red leaves (`declared_mismatch`), nay ghép ô Autumn (chung cool, days, blue, skies, autumn). K5: mạch thu → đông → đông đỏ lá → ngày ngắn. K8: ý 1 → ô Autumn, ý 2 → ô Winter, ý 3 → ô Short days. K14 dự kiến 2 (autumn, winter; fog đã bỏ ở ô Winter, K14 hết tính fog). K16: 0 số.
> Từ cụ thể tới trừu tượng: điều nhìn thấy, cảm thấy ở mùa thu (trời mát, lá vàng), điều mình làm khi mùa đông lạnh (mặc áo ấm), rồi ý độ dài ngày (ngày ngắn, tối sớm). Không dạy vì sao ngày ngắn (Scientist #6).
> [CẦN KIỂM] Ở những nơi có bốn mùa, mùa thu mát, mùa đông lạnh, ngày mùa đông ngắn hơn ngày mùa hè (ví dụ Hà Nội: trời tối sớm hơn rõ).
> Ghép ý chính (theo `validate --key-points` 28/11): ý một ghép ô "Autumn" (chung `autumn`, `cool`), ý hai ghép ô "Winter" (chung `winter`, `cold`), ý ba ghép ô "Short days" (chung sáu từ). SK-075 không đổi chữ nào ở ba ý và bốn câu chính.

## Khởi động

> Hai câu, đúng bảng Khởi động ở `_topic.md`. w1 ôn bài ngay trước (bài 2, ô Summer: hoa phượng nở mùa hè), nối sang câu q1 và q4 hôm nay. w2 ôn *Sinh vật sống ở đâu?* bài ba (mốc dài: lá xanh, lá vàng, lá khô), chuẩn bị ý "có cây lá chuyển vàng" của mùa thu.

### w1
id: a1d8e585-b532-4080-b2ba-7c815ce07fc3
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: thoi-tiet-va-cac-mua/mua-xuan-va-mua-he
> ôn bài mua-xuan-va-mua-he, ô Summer
prompt.en: Which flower blooms in summer?
prompt.vi: Hoa nào nở vào mùa hè?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of hot days when school ends.
hint.vi: Em nghĩ tới những ngày nắng nóng, lúc được nghỉ hè nhé.
explanation_correct.en: Yes! Flame trees have red flowers in summer.
explanation_correct.vi: Đúng rồi! Cây phượng có hoa đỏ vào mùa hè.
explanation_wrong.en: The answer is the flame tree. It blooms in summer.
explanation_wrong.vi: Đáp án là hoa phượng. Hoa phượng nở vào mùa hè.
> Gợi ý trỏ tới một cảnh quen (những ngày nóng lúc nghỉ hè; thống nhất với bài 5 câu q5 "phượng nở đúng dịp nghỉ hè", sửa 17/11 theo rà chữ g7), không trỏ tới ô Summer (câu chính ô đó là phán quyết). `explanation_correct` thêm ý "hoa học trò" (khớp thẻ `flame_tree_card` bài 2).
> [CẦN KIỂM] Cách gọi "hoa học trò" (đã ghi ở `_topic.md` mục Thẻ thưởng); phượng nở rộ khoảng tháng Năm, tháng Sáu, nên nói "phượng nở lúc nghỉ hè" là chấp nhận được.

#### option w1_flame
correct: true
label.en: flame tree
label.vi: hoa phượng
image.brief: Dùng lại hình `explore_summer` ở bài `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he`. Từ khoá tìm ảnh (EN): Delonix regia
image.alt.en: Red petals covering a big tree
image.alt.vi: Những cánh đỏ phủ kín cây to

#### option w1_peach
correct: false
feedback.en: Peach trees have flowers in spring.
feedback.vi: Hoa đào nở dịp Tết, vào mùa xuân.
label.en: peach blossom
label.vi: hoa đào
image.brief: Dùng lại hình `explore_spring` ở bài `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he`. Từ khoá tìm ảnh (EN): Prunus persica blossom
image.alt.en: Pink blossoms on a branch
image.alt.vi: Cành hoa màu hồng

### w2
id: 3de929ec-d6da-4c81-b5aa-534cc073b1a0
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song
> ôn bài dang-song-da-chet-chua-tung-song, ô Dead
prompt.en: A yellow leaf was once green.
prompt.vi: Chiếc lá vàng từng là lá xanh.
image.brief: [ảnh] → designer (SK-162, 11/12): chiếc lá vàng thứ hai, khác `q4_yellow` (lá hoặc cành khác, góc khác), nền trời hoặc lá mờ, không tuyết, không người, không chữ; chỉ CC0, PD, CC BY. Để `q4_yellow` chỉ còn ở q2 và thẻ q4 (hết `twice_in_run`). Từ khoá tìm ảnh (EN): yellow leaf green leaves tree; autumn leaf on branch
image.alt.en: Yellow leaves on a branch
image.alt.vi: Cành lá vàng
answer: true
hint.en: Think of a fresh leaf on a tree.
hint.vi: Em nghĩ tới chiếc lá tươi vừa mọc trên cây nhé.
explanation_correct.en: Yes! Old leaves turn yellow, then fall.
explanation_correct.vi: Đúng rồi! Lá già chuyển vàng, rồi rụng xuống.
explanation_wrong.en: This is true. The leaf was green first.
explanation_wrong.vi: Câu này đúng. Lúc đầu chiếc lá màu xanh.
feedback_false.en: A leaf is green while it grows.
feedback_false.vi: Chiếc lá có màu xanh khi còn đang lớn.
> Câu mới, không chép câu q4 của bài đó (sắp thứ tự lá xanh, lá vàng, lá khô). Ảnh lá vàng không làm bằng chứng cho phía nào; gợi ý trỏ tới cảnh quen (lá tươi trên cây).
> Ảnh lá vàng là ảnh mới của chủ đề (gốc ở câu q4 bài này, `q4_yellow`, không tuyết), không dùng `q4_yellow` của bài đó (ảnh gốc có tuyết; phiên chính 18/11).

## Học

> Câu hỏi trục: What are autumn and winter like? · Mùa thu và mùa đông thế nào?
> Trật tự ô (K5): mùa thu → mùa đông → lá bàng đỏ (dấu hiệu mùa đông) → ngày ngắn.
> (đã bỏ, SK-162: ghi chú dưới đây nói `fact` ô Winter về sương mù và ví dụ; `fact` nay là "Winter wind feels cold on your face.", câu chính "Mornings are often grey.")
> Bốn ô: mùa thu (trời mát, trời xanh), mùa đông (lạnh, mặc áo ấm, không tuyết), lá bàng đỏ (dấu hiệu mùa đông nhìn thấy được), ngày ngắn (tối sớm). Đúng bốn ô của `_topic.md`.
> Ô "Winter" mang ý sửa misconception: ví dụ một bắt buộc "Hanoi is cold, but has no snow". Ảnh ô này là phố Hà Nội mùa đông trong sương mù, không tuyết (cũng là hình câu q6).
> Không "gió mùa đông bắc" (nói "gió lạnh"); Trung thu chỉ là dấu hiệu, không nói ngày trong lịch; không vì sao ngày ngắn; không nói cây rụng lá hay cây thường xanh (để dành *Cây quanh em*).
> SK-070 lô 2 (26/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Ý "có cây lá chuyển vàng" (ví dụ một ô "Autumn"; câu q2, ý chính một) nay ở `fact` ô "Autumn". Ví dụ bắt buộc "Hanoi is cold, but has no snow" (ô "Winter"; câu q6 `winter_means_snow`) **không chuyển vào `fact`**, để câu q6 (DOK 2) không thành nhớ lại (bài học lô 1 mục 6): câu chính tả mùa đông lạnh có sương mù, ảnh phố mùa đông không tuyết là bằng chứng, gợi ý q6 trỏ mặt đường, giải thích dạy lại. `fact` ô "Winter" nói sương mù (dấu hiệu câu q5). Ý "mặc áo khoác, quàng khăn" (ví dụ hai ô "Winter"; câu q5) có ở câu chính ô "Cold" bài 1 và ý chính hai. Gió lạnh (ví dụ ba) không còn được đọc. Bảng hệ quả ở SK-070 mục "Content-editor lô 2".

### explore
id: 88f58cc5-fce5-4429-8daf-67a7dda8a36f
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_autumn
label.en: Autumn
label.vi: Mùa thu
color: vang_hoe
sentence.en: Autumn days are cool, with blue skies.
sentence.vi: Mùa thu trời mát, bầu trời xanh trong.
fact.en: Some leaves turn yellow when their green fades.
fact.vi: Có những chiếc lá ngả vàng khi màu xanh nhạt dần.
> K1, K3: explore_autumn cho thấy tán cây xanh dưới bầu trời xanh trong ("blue skies" bé thấy ngay trên hình); câu chính tả điều thấy ("cool", "blue skies") trước, tên mùa là nhãn ô.
> Đã kiểm SK-111 (SUNY ESF, Harvard Forest) Lá chuyển vàng vì chất màu xanh (diệp lục) mất dần, màu vàng có sẵn trong lá hiện ra. Nguồn (đã mở 26/11): SUNY College of Environmental Science and Forestry, "Why Leaves Change Color", https://www.esf.edu/ecenter/eis/leaves.php ("The chlorophyll breaks down, the green color disappears, and the yellow to orange colors become visible"); Harvard Forest, "Leaf process", https://harvardforest.fas.harvard.edu/leaf-process ("Chlorophylls break down to reveal remaining carotenoids."). Nguồn nói cây vùng ôn đới.
> `fact` mang ý ví dụ một ("some leaves turn yellow"): câu q2 ("Some leaves turn yellow in autumn.", DOK 1) cần (ngoại lệ một luật 4), thêm chi tiết bất ngờ (màu xanh nhạt đi). Giữ chữ "some" như câu q2. Không chữ "diệp lục" (khái niệm mới). Luật 7: ảnh tán cây xanh dưới trời xanh, không thấy lá vàng (lá vàng ở câu w2, q2).
image.brief: [ảnh] Tán cây xanh dưới bầu trời xanh trong, nhìn từ dưới lên, nắng nhẹ; không có lá đỏ rực kiểu ôn đới, không tuyết, không người nhìn rõ mặt, không biển hiệu, biển số hay chữ. Hình gốc của cả chủ đề. Từ khoá tìm ảnh (EN): blue sky trees; autumn trees Hanoi; tree lined street blue sky
image.alt.en: Trees under a clear blue sky
image.alt.vi: Hàng cây dưới bầu trời xanh trong
examples.1.en: some leaves turn yellow
examples.1.vi: có cây lá chuyển vàng
examples.2.en: star lanterns at Mid-Autumn
examples.2.vi: đèn ông sao dịp Trung thu
examples.3.en: blackboard tree flowers smell strong
examples.3.vi: hoa sữa thơm nồng
> Ví dụ một dạy trước chữ câu q2. Ví dụ ba dùng tên EN "blackboard tree" như thẻ thưởng (`_topic.md` bảng Tên gọi: hoa sữa là "blackboard tree"), thay gợi ý "milk flowers" của `_topic.md`, để một vật một tên.
> Ảnh mang tên nơi chỉ khi trang gốc khớp (Quy ước hình số bảy); `alt` không ghi tên nơi.
> [CẦN KIỂM] Hoa sữa nở vào mùa thu ở Hà Nội, mùi thơm nồng; Trung thu rơi vào mùa thu (tháng Chín hoặc tháng Mười dương lịch); có cây lá chuyển vàng vào mùa thu ở miền Bắc.

#### group explore_winter
label.en: Winter
label.vi: Mùa đông
color: cham
sentence.en: Winter is cold. Mornings are often grey.
sentence.vi: Mùa đông trời lạnh. Sáng sớm thường xám xịt.
fact.en: Winter wind feels cold on your face.
fact.vi: Gió mùa đông thổi lạnh vào mặt em.
> Đã kiểm SK-111 (NOAA NESDIS, Met Office) Sương mù là mây (những giọt nước nhỏ) nằm sát mặt đất. Nguồn (đã mở 26/11): NOAA NESDIS (K-12), "What's the difference between fog and clouds?", https://www.nesdis.noaa.gov/about/k-12-education/atmosphere/whats-the-difference-between-fog-and-clouds ("Fog is a kind of cloud that touches the ground."); Met Office, "Fog", https://weather.metoffice.gov.uk/learn-about/weather/types-of-weather/fog ("Fog is essentially a cloud at ground level").
> Hợp ảnh phố trong sương mù. Nối với `fact` ô "Cloudy" bài 1 (mây là giọt nước). Không nói tuyết (câu q6 vẫn phải suy từ ảnh). Không trùng câu ví dụ từ `winter` ("Winter mornings can be cold and foggy.").
image.brief: [ảnh] Một khoảng đường ở Hà Nội trong sương mù dày buổi sáng mùa đông, mặt đường ướt, cây mờ trong sương, đèn đường ở xa; không người, không tuyết, không băng, không cây phủ trắng; không biển hiệu, biển số xe, không chữ. Hình gốc của cả chủ đề. Từ khoá tìm ảnh (EN): fog in Hanoi; foggy winter street
image.alt.en: A foggy winter street
image.alt.vi: Phố mùa đông trong sương mù
examples.1.en: Hanoi is cold, but has no snow
examples.1.vi: Hà Nội lạnh nhưng không có tuyết
examples.2.en: we wear coats and scarves
examples.2.vi: mình mặc áo khoác, quàng khăn
examples.3.en: a cold wind blows
examples.3.vi: gió lạnh thổi
> Ví dụ một bắt buộc (`_topic.md`), dạy sẵn ý đúng của `winter_means_snow` trước câu q6. Câu chính dạy trước dấu hiệu sương mù của câu q5. Từ SK-070 lô 2 ví dụ không còn được đọc (xử lý ở dòng `>` đầu mục Học).
> Sửa 18/11 theo ảnh mới (designer đổi ảnh phố Hà Nội 2008 sang ảnh sương mù Hà Nội, không người): câu chính nói điều bé thấy trong ảnh (sương mù); "we wear coats and scarves" chuyển xuống ví dụ hai, ý chính hai vẫn dạy mặc áo ấm (Chơi giỏ "Cold days" từ SK-071 tới SK-165, nay là `axis` nóng tới lạnh, không còn đồ dùng).
> Câu q6 có gợi ý "nhìn mặt đường": ảnh phải thấy mặt đường không tuyết (ảnh mới thấy mặt đường ướt).
> [CẦN KIỂM] Hà Nội không có tuyết vào mùa đông; tuyết, băng giá chỉ thỉnh thoảng có ở núi cao phía Bắc (Sa Pa, Mẫu Sơn); sáng sớm mùa đông miền Bắc hay có sương mù.

#### group explore_red_leaves
label.en: Red leaves
label.vi: Lá bàng đỏ
color: do_son
sentence.en: Indian almond leaves turn red in winter.
sentence.vi: Lá bàng chuyển đỏ vào mùa đông.
fact.en: Cool, sunny days help leaves turn bright red.
fact.vi: Ngày mát có nắng giúp lá chuyển đỏ rực.
> [CẦN KIỂM] Thời tiết mát, nhiều nắng (đêm mát nhưng không đóng băng) làm lá đỏ rực nhất. Nguồn (đã mở 26/11): University of Wisconsin–Madison Extension, "Leaf color change in autumn", https://hort.extension.wisc.edu/articles/leaf-color-change-autumn/ ("Cool, sunny weather will result in the brightest foliage colors." · "leaves exposed to direct sunlight are the brightest red."); PBS NewsHour, "Why do leaves change color?", https://www.pbs.org/newshour/science/why-do-leaves-change-color (thời tiết lý tưởng là "a rather dry, cool, sunny autumn … cool but frostless nights"). **Đỡ một phần:** nguồn nói cây ôn đới (phong), không nói cây bàng; chuyên môn xem có áp cho lá bàng được không. SK-111 giữ cờ: nguồn đỡ một phần (cây phong ôn đới, không phải bàng).
> Đổi 26/11 (chốt nguồn): "Cold" → "Cool", "lạnh" → "mát" (nguồn nói mát, không đóng băng). Không nói lá rụng (ví dụ một; để dành *Cây quanh em*). Hợp ảnh lá bàng đỏ.
image.brief: Dùng lại hình `almond_card` ở bài `sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song`. Từ khoá tìm ảnh (EN): Terminalia catappa red leaves
image.alt.en: Red leaves on an Indian almond tree
image.alt.vi: Lá bàng chuyển màu đỏ
examples.1.en: then they fall
examples.1.vi: rồi lá rụng
examples.2.en: new leaves come in spring
examples.2.vi: sang xuân lá non lại mọc
examples.3.en: a big tree in the schoolyard
examples.3.vi: cây bàng to ở sân trường
> Hình dùng lại thẻ `almond_card` của *Sinh vật sống ở đâu?* bài ba (bé đã gặp). Cũng là đáp án câu q1.
> [CẦN KIỂM] Lá bàng chuyển đỏ rồi rụng vào mùa đông ở miền Bắc; sang xuân cây bàng ra lá non.

#### group explore_short_days
label.en: Short days
label.vi: Ngày ngắn
color: nau_dat
sentence.en: Winter days are short. It gets dark early.
sentence.vi: Mùa đông ngày ngắn. Trời tối sớm.
fact.en: Hens lay fewer eggs on short days.
fact.vi: Khi ngày ngắn, gà mái đẻ ít trứng hơn.
> Đã kiểm SK-111 (Virginia Cooperative Extension, Penn State Extension) Gà mái đẻ ít trứng hơn khi ngày ngắn (ít giờ sáng), vào mùa thu, mùa đông. Nguồn (đã mở 26/11): Virginia Cooperative Extension (Virginia Tech), https://www.pubs.ext.vt.edu/2902/2902-1097/2902-1097.html ("Hens require 14 hours of light exposure or day length to sustain egg production." · "Once day length drops below 12 hours, production will decrease"); Penn State Extension, "Artificial Lighting for Winter Egg Production", https://extension.psu.edu/artificial-lighting-for-winter-egg-production ("Without sufficient light, hens will decrease or stop egg production in the winter months.").
> Không dạy vì sao ngày ngắn, không nói Mặt Trời lặn (câu D3). Luật 7: ảnh đèn đường lúc chiều tối, không thấy gà. Ví dụ một ("street lights come on early") không còn được đọc; gợi ý câu q3 vẫn là cảnh quen, ảnh ô này thấy đèn đường bật.
image.brief: [ảnh] Một dãy phố ven kênh lúc chiều tối, đèn đường và đèn nhà đã bật sáng, trời còn xanh sẫm (chưa đen hẳn); cắt bỏ số trên thuyền; không người ở gần, không ai nhìn rõ mặt, không biển hiệu, biển số xe đọc được, không đồng hồ, không chữ. Hình gốc của cả chủ đề. Từ khoá tìm ảnh (EN): street lights dusk; street lamps blue hour
image.alt.en: Street lights on in the evening
image.alt.vi: Đèn đường sáng lúc chiều tối
examples.1.en: street lights come on early
examples.1.vi: đèn đường bật sớm
examples.2.en: dark before dinner
examples.2.vi: chưa tới bữa tối trời đã tối
examples.3.en: summer days are long
examples.3.vi: mùa hè thì ngày dài
> Ô dạy trước chữ câu q3 ("short days"). Ý "tối sớm" chỉ là dấu hiệu mùa, không dạy ngày, đêm, Mặt Trời lặn (chủ đề bầu trời, câu D3 chưa chốt). Ví dụ ba nối với ý chính ba của bài 2.
> [CẦN KIỂM] Ở Hà Nội, mùa đông trời tối sớm hơn rõ so với mùa hè (khoảng năm giờ rưỡi chiều so với khoảng bảy giờ tối); "dark before dinner" đúng với bữa tối thường ngày của gia đình Việt Nam.

### new_words
id: f96af036-ea44-4083-a545-1a9edce85dc7
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: autumn, winter

## Chơi

> SK-165 (content-editor 11/12, nháp AI; pm chốt bước 0): Chơi đổi từ giỏ (`sort_into_groups`, hai giỏ "Cold days" · "Hot days", sáu thẻ đồ dùng) sang ráp hình `arrange_board` `axis` "lạnh tới nóng" (lật chiều 11/12, xem dòng `>` ở khối `### arrange`), đúng lộ trình ở `_topic.md` (khối 03, bậc 2, hình tư duy `spectrum`). Ba ô từ trái sang phải: ngày đông · ngày thu · ngày nắng. Không ô mốc (như *Gọi tên và nhóm động vật* bài 5); bé đặt cả ba thẻ, đúng "bậc 1–2 ba thẻ". Hai đầu trục có chữ "Cold" · "Lạnh" (trái) và "Hot" · "Nóng" (phải).
> **Vì sao chỉ ba mùa, không đặt mùa xuân:** xuân đầu năm ở miền Bắc mát, có mưa phùn, chưa chắc ấm hơn thu; xếp xuân với thu theo nhiệt độ là thứ tự giả. Nắng nóng (hè) → thu mát → đông lạnh đúng ở mọi nơi có bốn mùa. Ngày nắng là ảnh Mặt Trời ở bài 1 ("Sunny days are bright and often hot"); ảnh trời thu và phố mùa đông là hai ảnh ô Học của bài này.
> **Hai kiểu xếp trong một bài, ghi cho tester:** câu q4 vẫn là `order_sequence` bốn mùa theo lịch (xuân, hè, thu), còn Chơi xếp ngày theo lạnh tới nóng (đông, thu, nắng). Khác trục, khác thẻ, nhưng cùng "xếp thứ tự"; kiểm bé có lẫn không khi chơi thử trên iPhone 16.
> **Mất khỏi Chơi (pm chốt):** sáu thẻ đồ dùng (mũ len, khăn len, chăn bông, nón lá, quạt nan, áo cộc tay) và hai ảnh giỏ. Ý chính hai "Winter is cold. We wear warm clothes." nay chỉ còn ở ý chính, giải thích q5 ("We wear warm coats in winter.") và từ `coat`, `scarf`; Chơi không luyện "mặc áo ấm" nữa. pm cân. Bài 1 (giỏ đồ theo thời tiết) vẫn dạy ý đồ dùng theo trời.
> Chế độ từng ô một: ô ngày đông sáng trước. Sai thì thẻ nảy về, app tự đọc `feedback`; sai hai lần thì thẻ đúng sáng. Không nút Xong.
> `prompt` năm từ, `start` bảy từ, `done` tám từ EN; `prompt` cộng `start` mười hai từ. Chữ mới **cần clip** EN và VI: `prompt`, `start`, `done`, nhãn hai đầu trục (`axis.low`, `axis.high`), ba nhãn thẻ, ba `feedback`.
> *(Lịch sử, trước SK-165: giỏ SK-071 bước 2 29/11; giỏ "Cold days" (ảnh áo phao `explore_cold`; mũ len, khăn len, chăn bông) và "Hot days" (ảnh Mặt Trời `explore_sunny`; nón lá, quạt nan, áo cộc tay). Chi tiết xem git.)*

### arrange
id: afeea43f-caaf-4464-9f5c-811acd8e2084
type: arrange_board
version: 2
> version 1 thành 2 (SK-165): đổi dạng khối Chơi (`sort_into_groups` sang `arrange_board`); giữ `id` của khối.
layout: axis
prompt.en: Put the days in order.
prompt.vi: Em xếp các ngày theo thứ tự nhé.
axis.low.en: Cold
axis.low.vi: Lạnh
axis.high.en: Hot
axis.high.vi: Nóng
messages.start.en: Sort these days from cold to hot.
messages.start.vi: Em xếp các ngày từ lạnh đến nóng nhé.
messages.done.en: Great! Each day gets a bit warmer.
messages.done.vi: Tuyệt! Mỗi ngày lại ấm hơn một chút.
> Lật trục (11/12, phiên chính chốt phương án B của ios-dev): trước là nóng → lạnh. Cái nêm Explorer không chữ, mỏng ở trái, dày ở phải; các bài `axis` khác (`gn/02`, `gn/05`, `gn/07`) đều "càng phải càng nhiều", nên "Cold" ở đầu trái, "Hot" ở đầu phải. Trục đo độ nóng, không theo lịch nên không cần khớp q4. `version` giữ 2 (chưa phát hành). Cần `tts` lại `start`, `done`, hai nhãn đầu trục.

#### slot arrange_s1
answer: arrange_winter

#### slot arrange_s2
answer: arrange_autumn

#### slot arrange_s3
answer: arrange_sunny

#### card arrange_sunny
label.en: Sunny day
label.vi: Ngày nắng
image.brief: Ảnh hàng dừa cao dưới nắng, trời xanh đậm (designer chọn sau tester SK-165: *Coconut tree view in summer weather*, Harsh saha, CC0), crop vuông 1:1. Thay crop `explore_sunny` cũ (trông như ngày đông sương mù). Từ khoá tìm ảnh (EN): coconut palms bright blue sky sunny
image.alt.en: Tall coconut palms under a bright blue sky
image.alt.vi: Hàng dừa cao dưới trời xanh nắng chói
feedback.en: Palm trees stand in bright sunshine.
feedback.vi: Hàng dừa đứng dưới nắng chói.

#### card arrange_autumn
label.en: Autumn day
label.vi: Ngày thu
image.brief: Ảnh lá bạch quả vàng trên nền trời xanh (designer chọn ở SK-165), crop vuông 1:1. Từ khoá tìm ảnh (EN): yellow ginkgo leaves blue sky
image.alt.en: Yellow leaves against a blue sky
image.alt.vi: Lá vàng trên nền trời xanh
feedback.en: Look at the yellow leaves.
feedback.vi: Em nhìn những chiếc lá vàng.

#### card arrange_winter
label.en: Winter day
label.vi: Ngày đông
image.brief: [ảnh] Cỏ khô phủ sương giá trắng, không người, không chữ (designer chốt 11/12: *Dry grass with frost 2*, W.carter, CC0; không tìm được ảnh hợp luật có người mặc áo ấm). Vuông 1:1. Từ khoá tìm ảnh (EN): frost on dry grass winter
image.alt.en: Dry grass covered in white frost
image.alt.vi: Cỏ khô phủ sương giá trắng
feedback.en: White frost covers the grass.
feedback.vi: Sương giá trắng phủ cỏ.
> Ba thẻ toàn ảnh chụp, không ảnh mới (designer chỉ crop vuông). `feedback` ba thẻ năm tới sáu từ EN, tả điều nhìn thấy, không nói "hot", "cold", "nóng", "lạnh" (chữ hai đầu trục), không nói ô nào. Ảnh `explore_autumn`, `explore_winter` nay có thêm một chỗ dùng (xem bảng ở Ghi chú cho hoạ sĩ). `done` (vòng chỉnh ảnh 11/12, phiên chính sửa) là "Each day gets a bit warmer." (sau khi lật trục lạnh → nóng): không trộn "ngày" với "mùa", đúng chiều trục; không còn "summer", cả bài Chơi không nói mùa xuân. Ảnh thẻ thu đổi lá bạch quả vàng trên trời xanh; ảnh thẻ đông đang tìm (người mặc áo ấm), designer chốt ảnh cỏ phủ sương giá (CC0), nên `feedback` đông là "White frost covers the grass." (phiên chính sửa 11/12). Sau tester SK-165: thẻ nắng đổi ảnh hàng dừa dưới trời xanh, feedback "Palm trees stand in bright sunshine."; thẻ thu feedback đổi "Look at the yellow leaves." để trời xanh không là điểm của thẻ thu. Sương giá trên cỏ dùng được theo G1–G5 (ví dụ chung thế giới), không phải dạy "mùa đông Việt Nam có sương giá".
> [CẦN KIỂM] Ở nơi có bốn mùa, ngày nắng mùa hè nóng hơn ngày thu mát, ngày đông lạnh nhất (nhiệt độ trung bình tăng giảm theo mùa).

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q2, q5; ba lựa chọn), `true_false` (q3 Sai, q6 Đúng), `order_sequence` (q4, ba thẻ).
> SK-193 (content-editor, nháp AI): q1 đổi sang khăn quàng (hết trùng ý với q5); q2 đổi sang chọn hình bầu trời mùa thu (hết trùng câu q3 bài 6); q6 bỏ chữ "always", đổi sang câu Đúng.
> Hình câu `single_choice` và `order_sequence` là hàng rào tre trung tính (app Explorer ẩn hình câu hỏi khi mọi lựa chọn có hình). Câu nào cũng tự đủ nghĩa khi chỉ nghe.

### q1
id: f38b1cf8-0f22-4e47-90bd-db5e1e0846ac
format: single_choice
version: 2
dok: 1
> dựa trên ô Winter (`fact`: gió mùa đông lạnh) và từ `scarf`
prompt.en: A cold wind blows. What warms your neck?
prompt.vi: Gió lạnh thổi. Cái gì giữ ấm cổ em?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of something long and soft.
hint.vi: Em nghĩ tới một thứ dài và mềm nhé.
explanation_correct.en: Yes! You wrap a scarf around it.
explanation_correct.vi: Đúng rồi! Em quàng khăn quanh cổ.
explanation_wrong.en: The answer is the scarf. It wraps your neck.
explanation_wrong.vi: Đáp án là khăn quàng. Khăn quấn quanh cổ em.
> DOK 1. Ba món khác hẳn nhau bằng mắt: khăn len, áo cộc tay, nón lá.

#### option q1_scarf
correct: true
label.en: scarf
label.vi: khăn quàng
image.brief: Dùng lại hình `tray_scarf` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): knitted wool scarf
image.alt.en: A knitted scarf
image.alt.vi: Chiếc khăn len

#### option q1_tshirt
correct: false
feedback.en: This shirt leaves your neck bare.
feedback.vi: Áo này để hở cổ em.
label.en: T-shirt
label.vi: áo cộc tay
image.brief: Dùng lại hình `tray_tshirt` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): plain t-shirt
image.alt.en: A short-sleeved T-shirt
image.alt.vi: Chiếc áo cộc tay

#### option q1_hat
correct: false
feedback.en: A hat sits on your head.
feedback.vi: Nón thì đội ở trên đầu.
label.en: conical hats
label.vi: nón lá
image.brief: Dùng lại hình `w1_hat` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): Vietnamese conical hat non la
image.alt.en: Conical hats hanging in rows
image.alt.vi: Những chiếc nón lá treo thành hàng

### q2
id: cf5a87e3-fcb8-45ff-bd5a-8b7c8cb85e81
format: single_choice
version: 2
dok: 1
> dựa trên ô Autumn
prompt.en: What sky do autumn days often have?
prompt.vi: Ngày thu thường có bầu trời nào?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of cool, clear autumn days.
hint.vi: Em nghĩ tới những ngày thu mát và trong nhé.
explanation_correct.en: Yes! Autumn skies are often clear and blue.
explanation_correct.vi: Đúng rồi! Trời thu thường trong và xanh.
explanation_wrong.en: The answer is the blue sky. Autumn has it.
explanation_wrong.vi: Đáp án là trời xanh. Mùa thu thường thế.
> DOK 1: nhớ lại câu chính ô "Autumn". Ba ảnh trời khác nhau rõ.

#### option q2_blue
correct: true
label.en: blue sky
label.vi: trời xanh
image.brief: Dùng lại hình `explore_autumn`. Từ khoá tìm ảnh (EN): blue sky trees
image.alt.en: Branches against a clear background
image.alt.vi: Cành cây trên nền trong vắt

#### option q2_grey
correct: false
feedback.en: These are thick grey and white clouds.
feedback.vi: Đây là mây xám và trắng dày đặc.
label.en: cloudy sky
label.vi: trời nhiều mây
image.brief: Dùng lại hình `q3_cloudy` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): cloudy sky grey white clouds countryside
image.alt.en: White and grey clouds over the fields
image.alt.vi: Mây trắng và mây xám trên cánh đồng

#### option q2_rain
correct: false
feedback.en: Heavy rain is falling in this one.
feedback.vi: Hình này đang mưa rất to.
label.en: heavy rain
label.vi: mưa to
image.brief: Dùng lại hình `q4_rain` ở bài `thoi-tiet-va-cac-mua/mua-mua-va-mua-kho`. Từ khoá tìm ảnh (EN): heavy rain street
image.alt.en: Water pouring down on a street
image.alt.vi: Nước trút xuống đường phố

### q3
id: a31176da-9b25-49c7-84db-9722ee081de2
format: true_false
version: 1
dok: 1
> dựa trên ô Short days
prompt.en: Winter days are long.
prompt.vi: Ngày mùa đông dài.
image.brief: Dùng lại hình `explore_short_days`. Từ khoá tìm ảnh (EN): street lights dusk
image.alt.en: Street lights on in the evening
image.alt.vi: Đèn đường sáng lúc chiều tối
answer: false
hint.en: Think of when the street lights come on.
hint.vi: Em nghĩ xem đèn đường bật sáng lúc nào nhé.
explanation_correct.en: Winter days are short. It gets dark early.
explanation_correct.vi: Mùa đông ngày ngắn. Trời tối sớm.
explanation_wrong.en: This is false. Winter days are short.
explanation_wrong.vi: Câu này sai. Ngày mùa đông ngắn.
feedback_true.en: In winter, it gets dark before dinner.
feedback_true.vi: Mùa đông, chưa tới bữa tối trời đã tối.
> DOK 1: nhớ lại ô "Short days". Gợi ý trỏ tới ví dụ một của ô (đèn đường bật sớm; từ SK-070 lô 2 ví dụ không còn được đọc, nhưng ảnh ô "Short days" thấy đèn đường đã bật), là bằng chứng, không trỏ tới câu chính ô. `explanation_correct` đứng một mình được (thẻ "Ý sai → Ý đúng").

### q4
id: 39ccec28-a0b2-452d-837f-603f66a72332
format: order_sequence
version: 1
dok: 2
> dựa trên ô Autumn và ô Winter (thứ tự bốn mùa của hình ghép ô Four seasons bài mua-xuan-va-mua-he)
prompt.en: Spring comes first. Put them in order.
prompt.vi: Mùa xuân đến trước. Em xếp theo thứ tự nhé.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
answer: q4_peach, q4_flame, q4_yellow
hint.en: Think of the hot days after spring.
hint.vi: Em nghĩ tới những ngày nóng sau mùa xuân nhé.
explanation_correct.en: Yes! Flowers come first, then leaves turn yellow.
explanation_correct.vi: Đúng rồi! Hoa nở trước, rồi lá mới ngả vàng.
explanation_wrong.en: The order is peach, flame tree, yellow leaf.
explanation_wrong.vi: Thứ tự là hoa đào, hoa phượng, lá vàng.
> DOK 2: xếp ba dấu hiệu theo ba mùa liền nhau, bắt đầu từ mùa xuân (`prompt` nêu thẻ đầu, Lỗi hay gặp số mười chín). Gợi ý chỉ nhắc một mốc (mùa hè nóng sau mùa xuân), không gọi tên cả ba.
> Thẻ trong file không theo thứ tự đúng. Ba thẻ khác nhau rõ bằng màu: hồng, đỏ, vàng.
> [CẦN KIỂM] Thứ tự xuân, hè, thu đúng một chiều ở miền Bắc; hoa đào mùa xuân, hoa phượng mùa hè, lá vàng mùa thu.

#### item q4_yellow
label.en: yellow leaf
label.vi: lá vàng
image.brief: [ảnh] Một chiếc lá vàng tươi, lành, còn trên cành nhỏ, chụp gần, nền trời xanh; không tuyết, không băng, không lá đỏ rực, không đốm, không người, không chữ. Hình gốc của cả chủ đề (w2, q2 bài này; bài 2 q3 và hình ghép `explore_seasons`; bài 6 q3 dùng lại). Từ khoá tìm ảnh (EN): autumn leaf on branch; yellow leaf branch blue sky
image.alt.en: A yellow leaf on a branch
image.alt.vi: Chiếc lá vàng trên cành
> Ảnh mới thay `q4_yellow` của *Sinh vật sống ở đâu?* (ảnh gốc có tuyết; phiên chính 18/11). Ảnh designer chọn lượt hai (18/11, tester L3): lá bạch quả vàng tươi trên cành nhỏ, nền trời xanh, thay lá phong có đốm. Lá bạch quả không phải cây Việt Nam; chữ bé nghe chỉ nói "lá vàng", không gọi tên cây.

#### item q4_peach
label.en: peach blossom
label.vi: hoa đào
image.brief: [ảnh] → designer (SK-162, 11/12): một cành hoa đào hồng khác ảnh `explore_spring` (góc khác, không cùng cành), ảnh dọc cho thẻ xếp thứ tự, cánh hoa hồng rõ, nền mờ; không mai vàng, không người, không chữ; chỉ CC0, PD, CC BY. Thay ảnh dùng lại để hết `option_and_card` với `w1_peach`. Từ khoá tìm ảnh (EN): Prunus persica blossom vertical; peach blossom branch
image.alt.en: Pink blossoms on a branch
image.alt.vi: Cành hoa màu hồng

#### item q4_flame
label.en: flame tree
label.vi: hoa phượng
image.brief: [ảnh] → designer (SK-162, 11/12): chùm hoa phượng đỏ chụp gần, khác ảnh `explore_summer` (không thấy cả tán), ảnh dọc cho thẻ xếp thứ tự, nền lá hoặc trời mờ; không người, không biển hiệu, không chữ; chỉ CC0, PD, CC BY. Thay ảnh dùng lại để hết `option_and_card` với `w1_flame`. Từ khoá tìm ảnh (EN): Delonix regia flower cluster close; flame tree flowers close up
image.alt.en: A bunch of red flowers
image.alt.vi: Chùm hoa đỏ

### q5
id: 975492e6-7c20-418e-a237-50371798cbe8
format: single_choice
version: 1
dok: 2
> version giữ 1 (SK-162, 11/12): chỉ đổi lời ("foggy mornings" → "grey mornings"); cùng điều hỏi (mùa nào), đáp án mùa đông, cùng ba lựa chọn.
> dựa trên ô Red leaves và ô Winter (câu chính "Mornings are often grey")
prompt.en: Red leaves, grey mornings. Which season is it?
prompt.vi: Lá bàng đỏ, sáng sớm trời xám. Đang là mùa nào?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of the days when you feel cold.
hint.vi: Em nghĩ tới những ngày em thấy lạnh nhé.
explanation_correct.en: Yes! We wear warm coats in winter.
explanation_correct.vi: Đúng rồi! Mùa đông mình mặc áo khoác ấm.
explanation_wrong.en: The answer is winter. It is cold and grey.
explanation_wrong.vi: Đáp án là mùa đông. Trời lạnh và xám.
> DOK 2: nghe hai dấu hiệu (lá bàng đỏ, sương mù buổi sáng), nhận ra mùa, rồi chọn ảnh một dấu hiệu khác của cùng mùa (áo khoác ấm: câu chính ô "Cold" bài 1, ý chính hai; Chơi từng có giỏ "Cold days" đỡ ý này, SK-165 bỏ nên chỉ còn ý chính hai và từ `coat`; từ SK-070 lô 2 ví dụ hai ô "Winter" không còn được đọc). Mỗi lựa chọn là ảnh một dấu hiệu, `label` gọi tên mùa (`_topic.md` Khuôn chung). Dấu hiệu trên ảnh không trùng chữ trong `prompt`.
> Đổi 18/11: ảnh sương mù nay là ảnh ô Học "Winter" và câu q6 (cùng ảnh gốc), nên thẻ mùa đông đổi sang ảnh áo khoác `explore_cold` (như bài 2 q5) để bé không chọn theo trí nhớ hình vừa xem; `prompt` đổi "warm coats" thành "foggy mornings" để dấu hiệu trên ảnh không trùng chữ câu hỏi.
> `feedback` nói dấu hiệu trên ảnh bé chọn, không nói tên đáp án (Lỗi hay gặp số mười tám).

#### option q5_summer
correct: false
feedback.en: Beaches are busy on hot days.
feedback.vi: Ngày nóng, bãi biển đông vui.
label.en: summer
label.vi: mùa hè
image.brief: Dùng lại hình `tray_summer` ở bài `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he` (bãi biển vắng). Từ khoá tìm ảnh (EN): empty beach blue sea
image.alt.en: A beach by the sea
image.alt.vi: Bãi biển vắng
> SK-162 vòng 2 (11/12): ảnh lựa chọn đổi từ hoa phượng sang bãi biển để hết `option_and_card` với thẻ `q4_flame`; chỉ đổi hình và `feedback`, nhãn và đáp án giữ (version giữ 1).

#### option q5_spring
correct: false
feedback.en: New leaves grow in warm spring.
feedback.vi: Lộc non mọc vào mùa xuân ấm áp.
label.en: spring
label.vi: mùa xuân
image.brief: Dùng lại hình `explore_buds` ở bài `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he`. Từ khoá tìm ảnh (EN): leaf buds spring
image.alt.en: Tiny light-green leaves on a twig
image.alt.vi: Những chiếc lá nhỏ màu xanh nhạt trên cành

#### option q5_winter
correct: true
label.en: winter
label.vi: mùa đông
image.brief: Dùng lại hình `explore_cold` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): winter coat hanger
image.alt.en: A warm coat on a hanger
image.alt.vi: Chiếc áo khoác ấm trên móc
> [CẦN KIỂM] Sáng sớm mùa đông ở miền Bắc thường có sương mù.

### q6
id: 32a8251c-e4d5-475e-af73-b57d8e4f6ffb
format: true_false
version: 2
dok: 2
misconception: winter_means_snow
> dựa trên ô Winter (ảnh phố mùa đông không tuyết)
prompt.en: Some winters are cold but have no snow.
prompt.vi: Có nơi mùa đông lạnh mà không có tuyết.
image.brief: Dùng lại hình `explore_winter`. Từ khoá tìm ảnh (EN): fog in Hanoi
image.alt.en: A foggy winter street
image.alt.vi: Phố mùa đông trong sương mù
answer: true
hint.en: Look at the ground on this winter street.
hint.vi: Em nhìn mặt đường trên phố mùa đông này nhé.
explanation_correct.en: Yes! Many places get no snow.
explanation_correct.vi: Đúng rồi! Nhiều nơi không hề có tuyết.
explanation_wrong.en: This is true. This street has no snow.
explanation_wrong.vi: Câu này đúng. Phố này không có tuyết.
feedback_false.en: Snow falls in far, very cold places.
feedback_false.vi: Tuyết rơi ở những nơi rất lạnh và rất xa.
> Câu misconception (`winter_means_snow`), DOK 2: bé còn nghĩ "mùa đông là có tuyết" sẽ chạm ngón cái xuống. Bé áp điều đã học và nhìn ảnh phố mùa đông không tuyết. Từ SK-070 lô 2 ví dụ một ô "Winter" ("Hanoi is cold, but has no snow") không còn được đọc và cố ý không đưa vào `fact`: ở Học bé nghe mùa đông lạnh, có sương mù (không nói tuyết) và thấy phố không tuyết; câu này là suy luận từ ảnh, gợi ý trỏ mặt đường, giải thích dạy lại. Câu chỉ kiểm một việc: mùa đông có nhất thiết có tuyết không.
> Hình là phố Hà Nội một sáng mùa đông trong sương mù, mặt đường ướt, không tuyết (ảnh đổi 18/11, không còn người): là bằng chứng nhìn thấy, không đẩy bé về phía misconception. Gợi ý trỏ tới mặt đường trong ảnh.
> `explanation_correct` là đúng câu `correction` ở `_topic.md`, đứng một mình được: "Winter always brings snow." → "Many places have cold winters with no snow.".
> SK-075 (27/11, G5): `explanation_correct` cũ "Hanoi winters are cold, without snow." · "Mùa đông Hà Nội lạnh nhưng không có tuyết."; `explanation_wrong` cũ "This is false. Hanoi is cold, but has no snow." · "Câu này sai. Hà Nội lạnh nhưng không có tuyết." Hà Nội là ví dụ duy nhất của ý sửa; nay ý sửa nói chung, `explanation_wrong` trỏ ảnh (bằng chứng bé đang nhìn). Tám từ EN mỗi câu.
> `feedback_true` nối với Bắc Cực của *Những nơi sống trên Trái Đất* bài một (nơi rất lạnh, rất xa), không nói Sa Pa để khỏi rối bé.
> [CẦN KIỂM] Hà Nội không có tuyết; tuyết chỉ thỉnh thoảng ở núi cao phía Bắc. Nhiều nơi có mùa đông lạnh mà không có tuyết (vùng cận nhiệt đới, ven biển ôn hoà, ví dụ Hà Nội, Hồng Kông).

## Từ vựng

### autumn
id: 903d0091-506e-4786-a49e-bebf01be6544
tier: core
term.en: autumn
term.vi: mùa thu
example.en: In autumn, the sky is clear and blue.
example.vi: Mùa thu, bầu trời trong và xanh.
image.brief: Dùng lại hình `explore_autumn`. Từ khoá tìm ảnh (EN): blue sky trees
image.alt.en: Trees under a clear blue sky
image.alt.vi: Hàng cây dưới bầu trời xanh trong

### winter
id: bf8b74c3-cbe0-4c46-bf30-6ec8ffeeb6e0
tier: core
term.en: winter
term.vi: mùa đông
example.en: Winter mornings can be cold and foggy.
example.vi: Sáng mùa đông trời lạnh và có sương mù.
image.brief: Dùng lại hình `explore_winter`. Từ khoá tìm ảnh (EN): fog in Hanoi
image.alt.en: A foggy winter street
image.alt.vi: Phố mùa đông trong sương mù
> Câu ví dụ đổi 18/11 cho khớp ảnh sương mù (ảnh không còn người mặc áo khoác); từ `coat` có câu ví dụ riêng về áo khoác.

### cool
id: 5904c38d-b0ee-4323-bcc2-a1e83ac46d9d
tier: extra
term.en: cool
term.vi: mát
example.en: A cool wind blows in autumn.
example.vi: Mùa thu, gió mát thổi nhè nhẹ.
image.brief: Dùng lại hình `explore_autumn`. Từ khoá tìm ảnh (EN): blue sky trees
image.alt.en: Trees under a clear blue sky
image.alt.vi: Hàng cây dưới bầu trời xanh trong
> Từ `autumn` và `cool` cùng một ảnh, đúng bảng Từ vựng ở `_topic.md`.

### coat
id: 5b2f703a-41bb-478a-9d33-9c77e6eae64b
tier: extra
term.en: coat
term.vi: áo khoác
example.en: My coat keeps me warm.
example.vi: Áo khoác giữ ấm cho em.
image.brief: Dùng lại hình `explore_cold` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): winter coat hanger
image.alt.en: A warm coat on a hanger
image.alt.vi: Chiếc áo khoác ấm trên móc

### scarf
id: 1c69959e-3905-445d-96c4-ecf6b303ea47
tier: extra
term.en: scarf
term.vi: khăn quàng
example.en: I wrap a scarf around my neck.
example.vi: Em quàng khăn quanh cổ.
image.brief: Dùng lại hình `tray_scarf` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): knitted wool scarf
image.alt.en: A knitted scarf
image.alt.vi: Chiếc khăn len

## Thưởng

### blackboard_tree_card
id: 04b97fa3-6c14-4482-b922-54de15929326
set: weather
rarity: rare
name.en: Blackboard tree
name.vi: Cây hoa sữa
tag.en: Smells strong in autumn
tag.vi: Thơm nồng mùa thu
fact.en: Its tiny white flowers grow in bunches.
fact.vi: Hoa sữa nhỏ, trắng, mọc thành chùm.
image.brief: [ảnh] Những chùm hoa sữa nhỏ màu trắng ngà trên cành cây hoa sữa, chụp gần, thấy rõ từng chùm hoa và vài lá xanh dài xếp thành vòng quanh cành; nền trời hoặc lá mờ; không người, không chữ. Từ khoá tìm ảnh (EN): Alstonia scholaris flowers; blackboard tree flowers
image.alt.en: Bunches of tiny white flowers
image.alt.vi: Những chùm hoa nhỏ màu trắng
> Ảnh mới chỉ dùng ở bài này. Không dùng cây bàng (đã là thẻ `almond_card` của *Sinh vật sống ở đâu?*), không dùng sương mù (đã là ảnh ô Học "Winter" và câu q6).
> [CẦN KIỂM] Hoa sữa (*Alstonia scholaris*) nở mùa thu ở Hà Nội, hoa nhỏ màu trắng mọc thành chùm, mùi thơm nồng; tên EN "blackboard tree"; nghe thử giọng EN đọc.

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q1, q2, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** toàn ảnh chụp thật. Không tuyết, không băng trong bất kỳ ảnh nào của bài (bài sửa `winter_means_snow`). Không lá đỏ rực kiểu ôn đới cho mùa thu. Không thiên tai. Người trong cảnh ở xa, không nhận ra mặt; không biển hiệu, biển số, đồng hồ hay chữ.
- **Ảnh mới, hình gốc của cả chủ đề (giữ đúng key, `alt`, truy vấn đầu ở `_topic.md`):** tán cây dưới trời xanh trong, nhìn từ dưới lên (`explore_autumn`); phố Hà Nội mùa đông trong sương mù dày, mặt đường ướt, không người, không tuyết (`explore_winter`, cũng là hình câu q6 và từ `winter`; ảnh đổi 18/11); dãy phố ven kênh lên đèn lúc chiều tối (`explore_short_days`); chăn bông trắng trải phẳng trên giường (`tray_quilt`, bài 4 dùng lại); lá vàng trên cành, nền trời xanh (`q4_yellow`, ảnh mới không tuyết; w2, q2 bài này, bài 2, 6 dùng lại).
- **Ảnh mới chỉ dùng ở bài này:** chùm hoa sữa (`blackboard_tree_card`). (Mũ len `tray_wool_hat`, chồng quạt nan `tray_fan` hết chỗ dùng từ SK-165, xem Chơi.)
- **Ảnh dùng lại:** bài 1 `thoi-tiet-hom-nay`: `explore_cold` (áo khoác: từ `coat`, thẻ mùa đông câu q5 từ 18/11; hết ảnh giỏ "Cold days" ở SK-165), `explore_sunny` (Mặt Trời: thẻ `arrange_sunny` từ SK-165, crop vuông), `tray_scarf` (từ `scarf`). Bài 2 `mua-xuan-va-mua-he`: `explore_spring` (hoa đào), `explore_summer` (hoa phượng), `explore_buds` (lộc non), `tray_cicada`. *Sinh vật sống ở đâu?* bài ba: `almond_card` (lá bàng đỏ, ô Học và q1). *Gọi tên và nhóm động vật* bài một: `w1` (hàng rào tre, hình câu w1, q1, q4, q5), `w1_hat` (nón lá).
- **Câu q4 (sắp thứ tự):** ba thẻ khung vuông cùng kiểu ảnh hoa, lá chụp gần: hoa đào, hoa phượng, lá vàng. Ảnh hoa phượng gốc thấy cả tán; làm `crop` vuông gần chùm hoa để ba thẻ cùng cỡ vật.
- **Ảnh khó:** phố mùa đông Hà Nội không tuyết (18/11: không tìm được ảnh hợp luật có người mặc áo ấm ở xa, nên dùng ảnh sương mù Hà Nội không người; `alt` không ghi tên nơi); sương mù không tuyết (nhiều ảnh sương mù ôn đới có sương giá trắng trên cỏ: loại); hoa sữa đúng loài, không lẫn hoa nhài hay hoa ngọc lan.
- **`q4_yellow` (18/11):** đã thay bằng ảnh lá vàng mới không tuyết (lượt hai: lá bạch quả trên nền trời xanh), gốc ở câu q4 bài này; không dùng `q4_yellow` của *Sinh vật sống ở đâu?* (phiên chính 18/11).
- **Màu:** Học: mùa thu `vang_hoe`, mùa đông `cham`, lá bàng đỏ `do_son`, ngày ngắn `nau_dat`. Chơi `axis` không có màu giỏ (SK-165; màu giỏ cũ `nau_dat`, `vang_hoe` bỏ).
- **Màn `axis` nóng → lạnh (SK-165, 11/12), không ảnh mới:** ba thẻ vuông 1:1 toàn ảnh chụp, chỉ crop. `arrange.arrange_sunny` ← `explore_sunny` của `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay` (`same_as`; thấy đĩa Mặt Trời), `arrange.arrange_autumn` ← `explore_autumn` (ô Học bài này), `arrange.arrange_winter` ← `explore_winter` (ô Học bài này; thấy mặt đường ướt, không tuyết). Không đặt thẻ mùa xuân.
- **Khoá của màn giỏ cũ bị bỏ (designer xử lý; grep `content/` 11/12: không bài nào ngoài bài này trỏ khoá nào dưới đây):** nhóm `tray.tray_cold`, `tray.tray_hot` (ảnh `explore_cold`, `explore_sunny` là ảnh bài 1, còn ở đó); thẻ `tray.tray_hat` (`same_as` `w1_hat` của *Gọi tên và nhóm động vật* bài 1), `tray.tray_scarf`, `tray.tray_tshirt` (`same_as` ảnh bài 1 của chủ đề này). Ba ảnh gốc chỉ dùng ở bài này, **nay không còn chỗ nào dùng**: `tray.tray_wool_hat` (mũ len), `tray.tray_fan` (quạt nan), `tray.tray_quilt` (chăn bông); designer quyết giữ hay bỏ file (bài 4 từng trỏ `tray_quilt`, đã bỏ từ SK-071). Từ vựng `scarf` vẫn trỏ `tray_scarf` của bài 1, không đổi.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), sau SK-165; chốt khi chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `explore_autumn` trời thu | ô Học, từ `autumn`, từ `cool`, thẻ `arrange_autumn` | 4 (thêm một chỗ ở SK-165; quá luật 7, pm nhận hay đổi ảnh từ `cool`) |
  | `explore_winter` phố sương mù | ô Học, q6, từ `winter`, thẻ `arrange_winter` | 4 (thêm một chỗ ở SK-165; như trên) |
  | `thoi-tiet-hom-nay/explore_sunny` Mặt Trời | thẻ `arrange_sunny` | 1 |
  | `thoi-tiet-hom-nay/explore_cold` áo phao | q5_winter, từ `coat` | 2 (hết ảnh giỏ) |
  | `mua-xuan-va-mua-he/explore_summer` cây phượng | w1_flame, q4_flame | 2 |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (autumn, winter). Chơi `arrange_board` `axis` (SK-165, 11/12): ba ô (không ô mốc), ba thẻ bé đặt, `axis.low` "Cold" · `axis.high` "Hot" (lật 11/12), `thinking_tool: spectrum`, `version` 2 (đổi dạng khối). Khởi động `single_choice` (w1, hai lựa chọn), `true_false` (w2 Đúng). Quiz `single_choice` (q1, q2, q5; ba lựa chọn), `true_false` (q3 Sai, q6 Đúng), `order_sequence` (q4, ba thẻ). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`winter_means_snow`). Không có `labels` ở câu `true_false`.
- **`order_sequence`:** Explorer `order_sequence` có renderer từ app 0.1.0 (SK-040); `build` không báo `format_not_rendered`. Chủ đề dùng ở q4 bài 3, 5, 6 (bài 4 q4 đổi sang `single_choice` 18/11).
- **Màn Chơi, ví dụ để kiểm (`axis`, từng ô một):** mở màn → `start` ("Sort these days from cold to hot."), hai đầu trục "Cold" · "Lạnh" (trái) và "Hot" · "Nóng" (phải), ô thứ nhất sáng; chạm Ngày nắng → thẻ nảy về kệ, đọc `feedback` ("The Sun shines bright."); chạm Ngày đông → vào ô một; kế tiếp Ngày thu, Ngày nắng → `done` và mũi tên sang Quiz.
- **Cần dev chạy bằng máy (người soạn không chạy được lệnh):** `content-cli validate` Explorer (nhìn `arrange_layout_mismatch`, `arrange_feedback_required`, `arrange_label_long`, `age_words_en`, `play_message_long`, `topic_play_*`, `image_reuse_target_missing`); `measure-explorer` (`start`, `done`); kiểm app có vẽ chữ hai đầu `axis.low`/`axis.high` ở Explorer không (TEMPLATE: "Explorer thường không cần"; nếu app bỏ chữ thì cái nêm giấy đổi chiều có làm bé hiểu sai "nhỏ tới to" không, báo ios-dev).
- **Khởi động trỏ:** w1 → `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he` (bài 2 phải có id trước), w2 → `sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song` (đã có id).
- **Từ EN có thể ngoài Starters/Movers:** autumn, Mid-Autumn, star lanterns, blackboard tree, Indian almond, foggy, scarves, quilt, wool hat, hand fan, flame tree, peach blossom, cicada, Hanoi. Nghe thử giọng EN đọc "Hanoi", "Mid-Autumn", "Indian almond", "blackboard tree".
