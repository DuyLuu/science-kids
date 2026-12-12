---
id: 113df26f-7f2d-4a53-a086-aef17aa96c21
topic: cay-song-the-nao
slug: thi-nghiem-cay-thieu-mot-thu-thi-sao
order: 4
stage: core
est_minutes: 9
sensitive: false
archived: false
ai_draft: true
thinking_tool: spectrum
---

## Tiêu đề
en: Testing what plants need
vi: Thí nghiệm: cây thiếu một thứ thì sao?
> Khớp từng chữ danh mục (`content/syllabus.json`, key `what-plants-do-and-what-they-need`, bài 4).

## Mục tiêu
en: I can plan a fair test of what plants need.
vi: Em biết làm thử nghiệm công bằng để xem cây cần gì.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-095 lượt 6, ngày 02/12/2026. Mọi dòng `id:` để trống.
> Năm lesson Oak gộp một bài (lập kế hoạch, làm, đọc kết quả, chất khoáng): chỉ lấy ý. Thí nghiệm chỉ **kể** bằng giấy cắt (mục An toàn của `_topic.md`), không phải `home_experiment`.
> Ranh giới: chất khoáng là "nutrients", không gọi là "food" (bài 3, `plants_eat_soil`). Không dạy tên từng chất khoáng.
> G1–G5: tên bài, Mục tiêu, ý chính không có người, nghề, nước. Ví dụ: đậu, hướng dương, rau muống (gần bé) đứng cạnh cây sồi rụng lá, phân trộn vườn ở mọi nơi.

## Ý chính
1.en: Plants need light, water, air and warmth.
1.vi: Cây cần ánh sáng, nước, không khí và hơi ấm.
2.en: A fair test changes one thing. Everything else stays the same.
2.vi: Thử nghiệm công bằng chỉ đổi một thứ. Mọi thứ khác giữ nguyên.
3.en: Compare the results. The one change made the difference.
3.vi: So sánh kết quả. Thứ được đổi tạo ra khác biệt.
> Ba ý đi từ điều bé đã biết một phần (cây cần gì) tới cách thử (đổi một thứ) rồi tới cách kết luận (so kết quả). Bảy; sáu và bốn; ba và sáu từ. SK-157: ý một bỏ "nutrients" (K1: câu đầu ô đầu không có thuật ngữ mới; chất khoáng có ô riêng, tả bằng lời thường trước rồi mới gọi tên).
> K1–K16 (SK-157, 10/12): bậc viết lại chữ (trước trượt: K1 ô đầu có "nutrients" (máy `rubric_lead_sentence` 04:137); K3 ô Chất khoáng nêu tên "Nutrients" trước khi tả; K15 ô đầu mở thêm ý chất khoáng ở ví dụ hai) → sau 0/16. K14 = 2 (nutrients, fertiliser; `fair test`, `result` đã học ở *Đá và đất* hay từ thường). Tự soát K3, K5, K8, K10, K13 đạt; q6 chỉ đổi hai thứ (Na) nên bắt đúng lỗi "đổi hai thứ". Câu chính ≤ 10 từ; ví dụ ≤ 8 từ.
> [CẦN KIỂM] Cây cần ánh sáng, nước, không khí (khí các-bô-níc cho lá, ô-xi cho rễ), nhiệt độ thích hợp và chất khoáng từ đất. Nguồn: Royal Horticultural Society, "Plant nutrients"; Encyclopaedia Britannica, "Plant: nutrition". Chữ cho bé chỉ nói "air".

## Khởi động

> Hai câu, DOK một, hai dạng (w1 `true_false`, w2 `single_choice`). Bài này là bài thứ bảy mươi mốt của Discoverer.
> - w1 ôn bài 3 (hôm trước): lá cần ánh sáng để làm thức ăn. Mở đường cho Chơi (cây thiếu sáng).
> - w2 ôn *Nước thấm qua đất nào nhanh hơn* (khoảng ba mươi bảy bài trước, rất xa): thử nghiệm công bằng giữ nguyên lượng nước.
> Không câu ở mốc "khoảng một tuần": bài *Sông, hồ* không có ý nào nối với bài này; hai câu là đủ (luật hai tới ba câu).

### w1
id: 6c1d347c-0658-46e7-bce7-9e62bd7d7931
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-song-the-nao/la-lam-thuc-an-cho-cay
prompt.en: Leaves need light to make food.
prompt.vi: Lá cần ánh sáng để làm thức ăn.
image.brief: Dùng lại hình `explore_sun` ở bài `cay-song-the-nao/la-lam-thuc-an-cho-cay`. Từ khoá tìm ảnh (EN): sunlight through green leaves canopy
image.alt.en: Green leaves glowing in bright sunlight
image.alt.vi: Lá xanh sáng lên dưới nắng
answer: true
hint.en: Think what leaves catch from the sky.
hint.vi: Em nghĩ xem lá hứng gì từ bầu trời nhé.
explanation_correct.en: Yes! No light, no food. Today we test that.
explanation_correct.vi: Đúng rồi! Không có ánh sáng thì không có thức ăn. Hôm nay mình thử điều đó.
explanation_wrong.en: Leaves need light. They use it to make food.
explanation_wrong.vi: Lá cần ánh sáng. Lá dùng ánh sáng để làm thức ăn.
feedback_false.en: Leaves make food only while light shines on them.
feedback_false.vi: Lá chỉ làm được thức ăn khi có ánh sáng chiếu vào.
> Câu đúng ý chính hai và `fact` ô Làm thức ăn của bài 3. `explanation_correct` câu ba móc vào bài.

### w2
id: 2cc41113-5300-491c-ab4c-e45a685a0dc6
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: da-va-dat/nuoc-tham-qua-dat-nao-nhanh-hon
prompt.en: Testing two soils, what must stay the same?
prompt.vi: Khi thử hai loại đất, cái gì phải giữ nguyên?
image.brief: Dùng lại hình `explore_setup` ở bài `da-va-dat/nuoc-tham-qua-dat-nao-nhanh-hon`.
image.alt.en: Two test bottles of soil and a jug of water
image.alt.vi: Hai chai thí nghiệm đựng đất và một ca nước
hint.en: Think which thing you change, and which you keep.
hint.vi: Em nghĩ xem thứ nào mình đổi, thứ nào mình giữ.
explanation_correct.en: Yes! Same water for both, so only the soil differs.
explanation_correct.vi: Đúng rồi! Hai chai cùng lượng nước, nên chỉ có đất là khác.
explanation_wrong.en: The answer is the water. Keep it the same.
explanation_wrong.vi: Đáp án là lượng nước. Phải giữ nguyên lượng nước.
> Ôn ý chính hai của bài được ôn ("In a fair test, you change only one thing."). Hình câu hỏi app ẩn (mọi lựa chọn có hình). Ba lựa chọn là ảnh thẻ của bài được ôn, cùng kiểu.

#### option w2_water
correct: true
label.en: the amount of water
label.vi: lượng nước
image.brief: Dùng lại hình `q3_water` ở bài `da-va-dat/nuoc-tham-qua-dat-nao-nhanh-hon`.
image.alt.en: One jug of water for both bottles
image.alt.vi: Một ca nước dùng cho cả hai chai

#### option w2_soil
correct: false
feedback.en: The kind of soil is the one thing you change.
feedback.vi: Loại đất là thứ duy nhất mình đổi.
label.en: the kind of soil
label.vi: loại đất
image.brief: Dùng lại hình `q3_kind` ở bài `da-va-dat/nuoc-tham-qua-dat-nao-nhanh-hon`.
image.alt.en: A pile of sandy soil and a pile of clay
image.alt.vi: Một đống đất cát và một đống đất sét

#### option w2_drips
correct: false
feedback.en: That is the result. You watch it, not set it.
feedback.vi: Đó là kết quả. Mình quan sát nó, không đặt sẵn nó.
label.en: how much water drips out
label.vi: lượng nước nhỏ giọt ra
image.brief: [hình vẽ] Cùng nét bộ "Thí nghiệm chai": đáy một chai thí nghiệm nhỏ giọt xuống cốc nhựa trong, trong cốc có một ít nước, không có vạch số; nền kem trơn; không có chữ. SK-169 (11/12): hình gốc chuyển về đây từ món Chơi `tray_drips` của *Nước thấm qua đất nào nhanh hơn* (đã bỏ); không bài nào khác dùng lại. Designer chuyển mục chọn ảnh `tray.tray_drips` của bài đó sang `w2.w2_drips` của bài này.
image.alt.en: Water dripping into a cup
image.alt.vi: Nước nhỏ giọt vào cốc

## Học

> Câu hỏi trục: How can we find out what a plant needs? · Làm sao em biết một cây cần gì?

> Bốn ô ứng với ba ý chính và một ô chất khoáng (nối ý chính một, chuẩn bị câu q1).
> - Cây cần gì (ý chính một): luống đậu dưới nắng; nhắc Explorer *Cây cần gì để lớn* một câu ở ví dụ.
> - Chất khoáng: lá rụng mục thành đất màu.
> - Thử nghiệm công bằng (ý chính hai): giấy cắt hai chậu đậu giống nhau, một chậu trong hộp tối.
> - Kết quả (ý chính ba): giấy cắt hai chậu ấy sau một tuần.
> Ghép ý chính với ô (tính tay): ý một ghép ô What plants need (nguyên câu; ô Nutrients chung hai từ: plant, nutrient); ý hai ghép ô Fair test (nguyên câu; ô Results chung một từ: change); ý ba ghép ô Results (nguyên câu; ô Fair test chung một từ: change). Nhờ phiên chính chạy `validate --key-points`.
> `fact` (SK-076): bốn câu, không câu nào nói "chỉ đổi một thứ" (ý sửa câu q6).

### explore
id: 567fcf11-1e41-4db2-abbf-287f742306c1
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_needs
label.en: What plants need
label.vi: Cây cần gì
color: vang_hoe
sentence.en: Plants need light, water, air and warmth.
sentence.vi: Cây cần ánh sáng, nước, không khí và hơi ấm.
fact.en: Many seeds sprout in the dark, under the soil.
fact.vi: Nhiều hạt nảy mầm trong bóng tối, dưới lớp đất.
> [CẦN KIỂM] Phần lớn hạt nảy mầm không cần ánh sáng (dùng thức ăn dự trữ trong hạt); một số loài lại cần ánh sáng để nảy mầm. Nguồn (chưa mở): Royal Horticultural Society, "Seed sowing: germination", https://www.rhs.org.uk/; Encyclopaedia Britannica, "Germination", https://www.britannica.com/science/germination. Chữ "many" vì có loài cần sáng.
image.brief: [ảnh] Một luống đậu xanh (hay đậu cô ve) tươi tốt dưới nắng, đất ẩm sẫm màu giữa các gốc, chụp ngang tầm cây; không người, không dụng cụ, không biển, không chữ. Hình câu q1, q2 dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): healthy bean plants garden sunshine soil
image.alt.en: Healthy bean plants in sunny, damp soil
image.alt.vi: Luống đậu xanh tốt trên đất ẩm, dưới nắng
examples.1.en: light and air for the leaves
examples.1.vi: ánh sáng và không khí cho lá
examples.2.en: water from the soil
examples.2.vi: nước từ trong đất
examples.3.en: warmth to help it grow
examples.3.vi: hơi ấm giúp cây lớn
> Nhắc Explorer *Cây cần gì để lớn* (nước, ánh sáng, hơi ấm) bằng chính câu chính; thêm không khí là phần mới. Chất khoáng chuyển sang ô sau (SK-157).

#### group explore_nutrients
label.en: Nutrients
label.vi: Chất khoáng
color: nau_dat
sentence.en: Soil gives plants tiny things that keep them healthy. We call them nutrients.
sentence.vi: Đất cho cây những thứ rất nhỏ giúp cây khoẻ. Mình gọi đó là chất khoáng.
fact.en: Fallen leaves rot and put nutrients back into soil.
fact.vi: Lá rụng mục đi, trả chất khoáng lại cho đất.
> [CẦN KIỂM] Lá rụng bị nấm, vi khuẩn, giun phân huỷ, trả chất dinh dưỡng khoáng về đất. Nguồn (chưa mở): USDA Natural Resources Conservation Service, "Soil health: nutrient cycling", https://www.nrcs.usda.gov/; Encyclopaedia Britannica, "Decomposition", https://www.britannica.com/science/decomposition.
image.brief: [ảnh] Cận cảnh lớp lá rụng nâu đang mục trên nền đất mùn sẫm màu; không tay, không dụng cụ, không chữ. (Designer 02/12: ảnh chọn không có mầm cây; cùng ảnh với chủ đề *Đất* `q5_humus`, cắt 4:3.) Lựa chọn `q1_nutrients` và từ `nutrient` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): rotting leaves forest floor dark soil
image.alt.en: Brown leaves rotting into dark soil
image.alt.vi: Lá nâu đang mục dần thành đất sẫm màu
examples.1.en: like vitamins, they help but are not food
examples.1.vi: như vitamin, chúng giúp cây nhưng không phải thức ăn
examples.2.en: roots take them up with water
examples.2.vi: rễ hút chất khoáng cùng với nước
examples.3.en: without them, leaves can turn yellow
examples.3.vi: thiếu chất khoáng, lá có thể ngả vàng
> Ví dụ một giữ ranh giới với bài 3 (`plants_eat_soil`). [CẦN KIỂM] Thiếu đạm (ni-tơ) lá ngả vàng. Nguồn: Royal Horticultural Society, "Nutrient deficiencies". Chữ cho bé không nói tên chất.

#### group explore_fair
label.en: Fair test
label.vi: Thử nghiệm công bằng
color: gi_dong
sentence.en: A fair test changes one thing. Everything else stays the same.
sentence.vi: Thử nghiệm công bằng chỉ đổi một thứ. Mọi thứ khác giữ nguyên.
fact.en: Testing several plants, not just one, gives a surer answer.
fact.vi: Thử với nhiều cây, không chỉ một cây, cho kết quả chắc hơn.
> [CẦN KIỂM] Lặp lại thử nghiệm với nhiều mẫu giúp kết quả đáng tin hơn. Nguồn (chưa mở): Science Buddies, "Variables and fair tests", https://www.sciencebuddies.org/; Royal Society of Biology, "Practical biology: fair testing", https://practicalbiology.org/. Câu mười từ.
image.brief: [hình vẽ] Giấy cắt style E (SK-095), khung dọc: hai chậu cây đậu con giống hệt nhau (cùng cỡ chậu trơn, cùng đất nâu, cùng ba lá), đứng cạnh nhau trên bàn gỗ; chậu bên trái dưới vệt nắng vàng hoe từ cửa sổ, chậu bên phải trong một hộp giấy tối mở một mặt để thấy cây. Không mũi tên, không chữ, không số, không tay, chậu không nhãn. Thẻ từ `q2_fair_test` và từ `fair_test` dùng lại (bản 4:3).
image.alt.en: Two matching bean plants, one in a dark box
image.alt.vi: Hai cây đậu giống nhau, một cây trong hộp tối
examples.1.en: same seeds, same pots, same soil
examples.1.vi: cùng hạt, cùng chậu, cùng đất
examples.2.en: the same water every day
examples.2.vi: ngày nào cũng tưới như nhau
examples.3.en: only the light is different
examples.3.vi: chỉ có ánh sáng là khác
> Áp ý "đổi một thứ" của *Nước thấm qua đất nào nhanh hơn* vào cây. Không bảo bé tự làm (mục An toàn).

#### group explore_result
label.en: Results
label.vi: Kết quả
color: do_son
sentence.en: Compare the results. The one change made the difference.
sentence.vi: So sánh kết quả. Thứ được đổi tạo ra khác biệt.
fact.en: Plants kept in the dark grow tall, thin and pale.
fact.vi: Cây để trong tối mọc cao, gầy và nhợt nhạt.
> [CẦN KIỂM] Cây thiếu sáng vươn dài, thân mảnh, lá vàng nhợt (hiện tượng cây bị úa vàng, mọc vống). Nguồn (chưa mở): Encyclopaedia Britannica, "Etiolation", https://www.britannica.com/science/etiolation; Royal Horticultural Society, "Leggy seedlings", https://www.rhs.org.uk/. Không dạy chữ "etiolation".
image.brief: [hình vẽ] Giấy cắt style E (SK-095), khung dọc, cùng bộ mảnh và cùng bàn gỗ với `explore_fair`, sau một tuần: chậu dưới nắng cây xanh đậm, thân chắc, lá to; chậu đã lấy ra khỏi hộp tối cây vàng nhợt, thân cao gầy ngả nghiêng, lá nhỏ. Không mũi tên, không chữ, không số, không tay, chậu không nhãn. Thẻ từ `q2_result` và từ `result` dùng lại (bản 4:3).
image.alt.en: A green bean plant beside a pale, thin one
image.alt.vi: Cây đậu xanh tốt bên cạnh cây đậu nhợt, gầy
examples.1.en: the plant in the light stays green
examples.1.vi: cây ngoài sáng vẫn xanh tốt
examples.2.en: the plant in the dark turns pale
examples.2.vi: cây trong tối ngả vàng nhợt
examples.3.en: so light made the difference
examples.3.vi: vậy ánh sáng tạo ra khác biệt
> Cặp hình so sánh cùng cảnh, chỉ khác ánh sáng (luật ảnh 8). `fact` nói điều bất ngờ (cây trong tối lại cao hơn), khớp hình.

### new_words
id: bb1c9c0b-ce5d-463c-b89e-145c21d578d4
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: fair_test, nutrient, result

## Chơi

> `arrange_board` `axis` "Ít ánh sáng → Nhiều ánh sáng". Bốn chậu đậu cùng tuổi, cùng nước, cùng đất, chỉ khác ánh sáng; bé nhìn dáng cây (vàng nhợt, xanh nhạt, xanh, xanh đậm) để đặt lên trục. Bốn thẻ bé đặt, không ô mốc, không số đo: bậc 2 theo lộ trình (`axis` ráp rồi chấm, không nhãn).
> Trò chơi dùng ngay ý chính ba (đọc kết quả của một thử nghiệm chỉ đổi ánh sáng). Bốn thẻ giấy cắt cùng bộ mảnh với `explore_fair`, `explore_result` (luật ảnh 8: so sánh cùng cảnh), thẻ vuông 1:1.
> Kiểm trùng Quiz: câu q4 xếp các bước của thử nghiệm (không phải dáng cây), câu q5 đọc biểu đồ số lá.
> [CẦN KIỂM] Trong dải ánh sáng trong nhà tới nắng nhẹ, cây đậu nhiều sáng hơn thì lá xanh đậm hơn, thân chắc hơn. Nguồn: Royal Horticultural Society, "Light for plants". Không có thẻ "nắng gắt làm cháy lá" (giữ một chiều cho bé).

### arrange
id: 2ae1a7c3-5c41-407e-b5c6-aa4bf91c7bfc
type: arrange_board
version: 1
layout: axis
prompt.en: Order the bean plants from less light to more.
prompt.vi: Em xếp các cây đậu từ ít ánh sáng tới nhiều ánh sáng.
axis.low.en: Less light
axis.low.vi: Ít ánh sáng
axis.high.en: More light
axis.high.vi: Nhiều ánh sáng
messages.start.en: Same seeds, same water. Only the light changed.
messages.start.vi: Cùng hạt, cùng nước. Chỉ có ánh sáng là khác.
messages.done.en: Great! More light gave greener, stronger plants.
messages.done.vi: Tuyệt! Càng nhiều ánh sáng, cây càng xanh và khoẻ.

#### slot arrange_s1
answer: arrange_dark

#### slot arrange_s2
answer: arrange_dim

#### slot arrange_s3
answer: arrange_window

#### slot arrange_s4
answer: arrange_sun

#### card arrange_window
label.en: Green
label.vi: Xanh
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ vuông 1:1, cùng chậu trơn, cùng đất với ba thẻ kia: cây đậu xanh vừa, lá cỡ vừa, thân thẳng. Không mũi tên, không chữ, không số, không tay, chậu không nhãn.
image.alt.en: A green bean plant with medium leaves
image.alt.vi: Cây đậu xanh, lá vừa
feedback.en: Green leaves, but not the greenest here.
feedback.vi: Lá xanh, nhưng chưa phải xanh nhất ở đây.

#### card arrange_dark
label.en: Pale and thin
label.vi: Nhợt và gầy
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ vuông 1:1, cùng chậu, cùng đất: cây đậu vàng nhợt, thân cao gầy ngả nghiêng, lá nhỏ xíu. Không mũi tên, không chữ, không số, không tay.
image.alt.en: A pale yellow bean plant, tall and thin
image.alt.vi: Cây đậu vàng nhợt, cao và gầy
feedback.en: Pale and thin: this plant hardly saw light.
feedback.vi: Nhợt và gầy: cây này gần như không thấy ánh sáng.

#### card arrange_sun
label.en: Dark green
label.vi: Xanh đậm
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ vuông 1:1, cùng chậu, cùng đất: cây đậu xanh đậm, thân chắc, lá to và nhiều. Không mũi tên, không chữ, không số, không tay. Hình câu q3 dùng lại.
image.alt.en: A bushy, dark green bean plant
image.alt.vi: Cây đậu xanh đậm, lá rậm
feedback.en: The darkest green leaves got the most light.
feedback.vi: Lá xanh đậm nhất đã nhận nhiều ánh sáng nhất.

#### card arrange_dim
label.en: Pale green
label.vi: Xanh nhạt
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ vuông 1:1, cùng chậu, cùng đất: cây đậu xanh nhạt, thân hơi dài và ngả sang một bên, lá nhỏ. Không mũi tên, không chữ, không số, không tay.
image.alt.en: A pale green bean plant leaning to one side
image.alt.vi: Cây đậu xanh nhạt ngả sang một bên
feedback.en: Pale green leaves mean only a little light.
feedback.vi: Lá xanh nhạt nghĩa là chỉ có chút ít ánh sáng.
> Thẻ trong file không theo thứ tự đúng. `prompt` chín từ, `start` hai câu bốn và năm từ, `done` sáu từ, `feedback` dài nhất tám từ. Nhãn thẻ tả dáng cây, không nói chỗ đặt. Chữ mới, **cần clip** EN và VI (cả hai đầu trục).

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Sáu format: `single_choice` (q1), `fill_blank_bank` (q2), `multi_choice` (q3, **một** đáp án đúng), `order_sequence` (q4), `picture_bar_chart` (q5), `true_false` (q6 Sai, lời Na). Dãy format khác bài 3 và bài 5.
> Kiểu hình: q2, q4 toàn giấy cắt; q1, q3, q6 toàn ảnh chụp; q5 hình câu giấy cắt (cột không có hình).
> Ảnh hiện trong lượt không lặp (luật ảnh 11): w1 `explore_sun` bài 3; w2 ba ảnh bài *Nước thấm qua đất*; q1 `explore_nutrients`, `tray_sunlight`, `tray_sugar` bài 3; q2 `explore_fair`, `explore_result`, `q2_seedling`; q3 bốn ảnh mượn; q4 bốn thẻ giấy cắt; q5 hình câu `q5`; q6 ảnh mới. Hình câu w2, q1, q2, q3, q4 app ẩn.

### q1
id: 6fa6ae43-8029-41c3-b271-34e0ed1d8e88
format: single_choice
version: 1
dok: 1
prompt.en: What does soil give a plant, besides water?
prompt.vi: Ngoài nước, đất còn cho cây thứ gì?
image.brief: Dùng lại hình `explore_needs`. Từ khoá tìm ảnh (EN): healthy bean plants garden sunshine soil
image.alt.en: Healthy bean plants in sunny, damp soil
image.alt.vi: Luống đậu xanh tốt trên đất ẩm, dưới nắng
hint.en: Leaves make food. What else keeps a plant healthy?
hint.vi: Lá làm ra thức ăn. Còn gì giúp cây khoẻ nữa?
explanation_correct.en: Yes! Nutrients keep a plant healthy, like vitamins.
explanation_correct.vi: Đúng rồi! Chất khoáng giúp cây khoẻ, giống như vitamin.
explanation_wrong.en: The answer is nutrients. They come from the soil.
explanation_wrong.vi: Đáp án là chất khoáng. Chất khoáng đến từ đất.
> DOK 1: nhớ lại ô Chất khoáng. Bẫy đường (quan niệm `plants_eat_soil` của bài 3) và ánh nắng. Ba ảnh chụp.

#### option q1_nutrients
correct: true
label.en: nutrients
label.vi: chất khoáng
image.brief: Dùng lại hình `explore_nutrients`. Từ khoá tìm ảnh (EN): rotting leaves forest floor dark soil
image.alt.en: Brown leaves rotting into dark soil
image.alt.vi: Lá nâu đang mục dần thành đất sẫm màu

#### option q1_sunlight
correct: false
feedback.en: Sunlight shines down from the sky, not up from soil.
feedback.vi: Ánh nắng chiếu từ trên trời xuống, không đi lên từ đất.
label.en: sunlight
label.vi: ánh nắng
image.brief: Dùng lại hình `tray_sunlight` ở bài `cay-song-the-nao/la-lam-thuc-an-cho-cay`. Từ khoá tìm ảnh (EN): sunbeams through clouds sky
image.alt.en: Sunbeams shining down through the clouds
image.alt.vi: Tia nắng chiếu xuống qua những đám mây

#### option q1_sugar
correct: false
feedback.en: Leaves make sugar. Soil does not give it.
feedback.vi: Lá làm ra đường. Đất không cho cây đường.
label.en: sugar
label.vi: đường
image.brief: Dùng lại hình `tray_sugar` ở bài `cay-song-the-nao/la-lam-thuc-an-cho-cay`. Từ khoá tìm ảnh (EN): sugarcane stalks field close
image.alt.en: Tall sugarcane stems growing in a field
image.alt.vi: Thân mía cao mọc trên ruộng

### q2
id: 1a2c90a6-8dd0-4682-a330-06d40ccd8db2
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `explore_needs`. Từ khoá tìm ảnh (EN): healthy bean plants garden sunshine soil
image.alt.en: Healthy bean plants in sunny, damp soil
image.alt.vi: Luống đậu xanh tốt trên đất ẩm, dưới nắng
sentence.en: A {1} changes only one thing at a time.
sentence.vi: Một {1} mỗi lần chỉ đổi một thứ.
answers: q2_fair_test
hint.en: Remember the two matching bean pots.
hint.vi: Em nhớ lại hai chậu đậu giống hệt nhau nhé.
explanation_correct.en: Yes! One change only, so the test is fair.
explanation_correct.vi: Đúng rồi! Chỉ đổi một thứ, nên thử nghiệm công bằng.
explanation_wrong.en: The answer is fair test. It changes one thing.
explanation_wrong.vi: Đáp án là thử nghiệm công bằng. Nó chỉ đổi một thứ.
> Câu Từ mới (SK-047): ô trống là từ core `fair_test`. Câu EN, VI không chứa gốc từ của đáp án ("fair", "test", "công bằng", "thử nghiệm"). Ba thẻ cùng là danh từ số ít, cùng giấy cắt (một kiểu). Hình câu hỏi app ẩn.

#### bank q2_result
label.en: result
label.vi: kết quả
feedback.en: The result is what you see at the end.
feedback.vi: Kết quả là điều em thấy ở cuối cùng.
image.brief: Dùng lại hình `explore_result` (cắt riêng bản 4:3).
image.alt.en: A green bean plant beside a pale, thin one
image.alt.vi: Cây đậu xanh tốt bên cạnh cây đậu nhợt, gầy

#### bank q2_fair_test
label.en: fair test
label.vi: thử nghiệm công bằng
image.brief: Dùng lại hình `explore_fair` (cắt riêng bản 4:3).
image.alt.en: Two matching bean plants, one in a dark box
image.alt.vi: Hai cây đậu giống nhau, một cây trong hộp tối

#### bank q2_seedling
label.en: seedling
label.vi: cây con
feedback.en: A young plant is not a word that fits here.
feedback.vi: Từ này không hợp với chỗ trống trong câu.
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ 4:3: một cây đậu con hai lá mầm xanh nhú khỏi mặt đất nâu, nền kem trơn, không chậu. Không mũi tên, không chữ, không số, không tay.
image.alt.en: A small bean seedling with two first leaves
image.alt.vi: Cây đậu con có hai lá mầm

### q3
id: 7e7c965a-c5db-40c6-8b49-0fde134b26b9
format: multi_choice
version: 1
dok: 2
prompt.en: You want to test light. What do you change?
prompt.vi: Em muốn thử xem ánh sáng có quan trọng không. Em đổi thứ gì?
instruction.en: Pick the right answer or answers.
instruction.vi: Em chọn đáp án đúng (có thể nhiều hơn một).
> version giữ (SK-168): chỉ đổi instruction (A8).
image.brief: Dùng lại hình `arrange_sun`.
image.alt.en: A bushy, dark green bean plant
image.alt.vi: Cây đậu xanh đậm, lá rậm
hint.en: Think which one the test is about.
hint.vi: Em nghĩ xem thử nghiệm này nói về thứ gì nhé.
explanation_correct.en: Yes! Change the light only. Keep the rest the same.
explanation_correct.vi: Đúng rồi! Chỉ đổi ánh sáng. Mọi thứ khác giữ nguyên.
explanation_wrong.en: Change only the light. Water, soil and seeds stay the same.
explanation_wrong.vi: Chỉ đổi ánh sáng. Nước, đất và hạt giữ nguyên.
> DOK 2: áp ý chính hai vào một thử nghiệm mới. **Một đáp án đúng** trong bốn (bảng `multi_choice` ở `_topic.md`): bé phải nhận ra chỉ đổi một thứ, không chọn thêm. Bốn ảnh chụp mượn từ bài 1–3, cùng kiểu cận cảnh. Hình câu hỏi (thẻ Chơi giấy cắt) app ẩn.

#### option q3_light
correct: true
label.en: the light
label.vi: ánh sáng
image.brief: Dùng lại hình `explore_recall` ở bài `cay-song-the-nao/la-lam-thuc-an-cho-cay`. Từ khoá tìm ảnh (EN): backlit green leaf veins close up
image.alt.en: A green leaf with sun shining through it
image.alt.vi: Chiếc lá xanh có nắng chiếu xuyên qua
> `alt` sửa so với chỗ gốc (bỏ "veins"): câu này nói về ánh sáng.

#### option q3_water
correct: false
feedback.en: Water stays the same, so it cannot spoil the test.
feedback.vi: Nước giữ nguyên, để không làm hỏng thử nghiệm.
label.en: the water
label.vi: nước tưới
image.brief: Dùng lại ảnh `q2_rain` ở bài `nuoc-doi-dang/nong-len-lanh-di` (designer 02/12: trỏ thẳng tới gốc, cùng ảnh `tray_water` bài 3). Từ khoá tìm ảnh (EN): raindrops puddle rings
image.alt.en: Raindrops making rings on water
image.alt.vi: Giọt mưa rơi tạo vòng tròn trên mặt nước

#### option q3_soil
correct: false
feedback.en: Use the same soil in every pot.
feedback.vi: Mọi chậu dùng cùng một loại đất.
label.en: the soil
label.vi: đất
image.brief: Dùng lại hình `arrange_soil` ở bài `cay-song-the-nao/nuoc-di-trong-than-cay`. Từ khoá tìm ảnh (EN): moist dark garden soil close up after rain
image.alt.en: Dark, wet soil after rain
image.alt.vi: Đất sẫm màu, ẩm ướt sau mưa

#### option q3_seeds
correct: false
feedback.en: Use the same kind of seeds in every pot.
feedback.vi: Mọi chậu dùng cùng một loại hạt.
label.en: the seeds
label.vi: hạt giống
image.brief: [ảnh] Một nhúm hạt đậu xanh khô, chụp cận (designer 02/12: `Pasulj_mung.JPG`, PD; không dùng lại `q2_seeds` bài 1 vì hình đó là giấy cắt). Từ khoá tìm ảnh (EN): mung bean seeds close up
image.alt.en: A small pile of dry mung beans
image.alt.vi: Một nhúm hạt đậu xanh khô

### q4
id: ee52df30-8f52-4371-922b-79d4857586de
format: order_sequence
version: 1
dok: 2
prompt.en: Put the steps of the light test in order.
prompt.vi: Em xếp các bước của thử nghiệm ánh sáng theo thứ tự.
image.brief: Dùng lại hình `q5`.
image.alt.en: Three matching bean plants in pots
image.alt.vi: Ba chậu cây đậu giống hệt nhau
answer: q4_same, q4_dark, q4_water, q4_compare
hint.en: Start with plants that match.
hint.vi: Em bắt đầu bằng những cây giống hệt nhau nhé.
explanation_correct.en: Yes! Set up, change one thing, wait, then compare.
explanation_correct.vi: Đúng rồi! Chuẩn bị, đổi một thứ, chờ, rồi so sánh.
explanation_wrong.en: Same plants, one in the dark, same water, then compare.
explanation_wrong.vi: Hai cây giống nhau, một cây vào tối, tưới như nhau, rồi so sánh.
> DOK 2: xếp bốn bước của thử nghiệm (ý chính hai, ba). Bốn thẻ giấy cắt cùng bàn gỗ, cùng hai chậu, thẻ dọc khoảng 0,72:1 (luật khung 2, vẽ riêng, không `same_as` tới hình ô Học). Thẻ trong file không theo thứ tự đúng. Hình câu hỏi app ẩn.

#### item q4_water
label.en: both get the same water all week
label.vi: hai chậu được tưới như nhau cả tuần
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ dọc khoảng 0,72:1, cùng bàn gỗ, cùng hai chậu: chậu ngoài nắng và chậu trong hộp tối, trên mặt đất mỗi chậu có ba giọt nước chàm bằng nhau. Không bình tưới, không tay, không mũi tên, không chữ, không số.
image.alt.en: The same water drops on both pots
image.alt.vi: Hai chậu có số giọt nước như nhau

#### item q4_compare
label.en: compare after a week
label.vi: so sánh sau một tuần
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ dọc khoảng 0,72:1, cùng bàn gỗ: hai chậu đứng cạnh nhau ngoài sáng, một cây xanh khoẻ, một cây vàng nhợt cao gầy (cùng bộ mảnh với `explore_result`, vẽ riêng thẻ dọc). Không mũi tên, không chữ, không số, không tay.
image.alt.en: A green plant and a pale plant side by side
image.alt.vi: Cây xanh và cây nhợt đứng cạnh nhau

#### item q4_same
label.en: two matching bean plants
label.vi: hai cây đậu giống nhau
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ dọc khoảng 0,72:1, cùng bàn gỗ: hai chậu cây đậu con giống hệt nhau đứng cạnh nhau, cả hai ngoài sáng. Không mũi tên, không chữ, không số, không tay.
image.alt.en: Two matching bean seedlings side by side
image.alt.vi: Hai cây đậu con giống hệt nhau đứng cạnh nhau

#### item q4_dark
label.en: one goes in the dark
label.vi: một chậu vào chỗ tối
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ dọc khoảng 0,72:1, cùng bàn gỗ: một chậu vẫn ngoài nắng, chậu kia đã nằm trong hộp giấy tối mở một mặt; hai cây còn giống nhau. Không mũi tên, không chữ, không số, không tay.
image.alt.en: One bean pot in sun, one in a dark box
image.alt.vi: Một chậu đậu ngoài nắng, một chậu trong hộp tối

### q5
id: aa977287-9642-4ef4-89ac-8cc74120e514
format: picture_bar_chart
version: 1
dok: 2
prompt.en: Which plant had everything it needed?
prompt.vi: Cây nào có đủ mọi thứ nó cần?
image.brief: [hình vẽ] Giấy cắt style E (SK-095), dải ngang khoảng 2,9:1 (bản dải của câu biểu đồ; designer 02/12 xuất 1024×352): ba chậu cây đậu con giống hệt nhau xếp hàng trên bàn gỗ, lúc mới bắt đầu, chưa thấy khác nhau. Không mũi tên, không chữ, không số, không tay, chậu không nhãn. Hình câu q4 dùng lại (cắt riêng bản 4:3).
image.alt.en: Three matching bean plants in pots
image.alt.vi: Ba chậu cây đậu giống hệt nhau
chart.unit.en: green leaves after two weeks
chart.unit.vi: số lá xanh sau hai tuần
hint.en: Healthy plants keep lots of green leaves.
hint.vi: Cây khoẻ giữ được nhiều lá xanh.
explanation_correct.en: Yes! With light and water, it grew the most leaves.
explanation_correct.vi: Đúng rồi! Có đủ ánh sáng và nước, cây mọc nhiều lá nhất.
explanation_wrong.en: The answer is light and water. That bar is tallest.
explanation_wrong.vi: Đáp án là cây có ánh sáng và nước. Cột ấy cao nhất.
> DOK 2: đọc biểu đồ và nối với ý chính một (cây đủ thứ cần thì khoẻ nhất). Ba cột cùng một màu; câu hỏi không kể tên ba cây theo thứ tự. Hình câu không cho thấy kết quả (không lộ đáp án).
> [CẦN KIỂM] `value` ba, một, tám là số minh hoạ (cây trong tối rụng bớt lá, cây không nước héo rụng lá), chưa lấy từ thí nghiệm thật. Mỗi cột chỉ khác cột "light and water" một thứ (thiếu sáng, hay thiếu nước), đúng tinh thần thử nghiệm công bằng.
> SK-169 (12/12, pm nhận `arrange_layout_mismatch`; `version` giữ): bài có `thinking_tool: spectrum` khớp Chơi `axis` (thang ít → nhiều sáng); câu 5 là biểu đồ cột (`picture_bar_chart`), kỹ năng đọc số liệu từ một thử nghiệm, khác Chơi và không trùng chuỗi nào của Chơi hay câu khác (K10), nên không lệch ý dù validate báo hình `comparison` khác `spectrum`.

#### bar q5_bar_dark
label.en: in the dark
label.vi: để trong tối
value: 3

#### bar q5_bar_dry
label.en: no water
label.vi: không tưới nước
value: 1

#### bar q5_bar_both
label.en: light and water
label.vi: có ánh sáng và nước
value: 8

#### option q5_dark
correct: false
feedback.en: In the dark, it kept only a few leaves.
feedback.vi: Trong tối, cây chỉ còn vài chiếc lá.
label.en: in the dark
label.vi: để trong tối

#### option q5_dry
correct: false
feedback.en: With no water, it has the fewest leaves.
feedback.vi: Không có nước, cây còn ít lá nhất.
label.en: no water
label.vi: không tưới nước

#### option q5_both
correct: true
label.en: light and water
label.vi: có ánh sáng và nước

### q6
id: 2a203a1a-8620-4a1a-b0ff-f41cd0067bd2
format: true_false
version: 1
dok: 3
misconception: test_two_changes
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: My plant got less light and less water. It drooped. So light did it.
statement.vi: Cây của tớ bị thiếu sáng và thiếu nước. Cây rũ xuống. Vậy là do ánh sáng.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Ruộng ngô non héo rũ, lá cụp xuống, trên đất khô, chụp gần ngang tầm; không tay, không người, không chữ. (Designer 02/12: ảnh chọn là ruộng ngô non héo, đất không nứt.) Từ khoá tìm ảnh (EN): wilted young corn plants dry soil
image.alt.en: Young corn plants drooping in dry soil
image.alt.vi: Ngô non héo rũ trên đất khô
hint.en: Count how many things changed for Na's plant.
hint.vi: Em đếm xem cây của Na bị đổi mấy thứ nhé.
explanation_correct.en: In a fair test, change only one thing.
explanation_correct.vi: Trong thử nghiệm công bằng, em chỉ đổi một thứ.
explanation_wrong.en: Na mixed it up. Two things changed, so we cannot tell.
explanation_wrong.vi: Na nhầm rồi. Có hai thứ bị đổi, nên mình không biết do thứ nào.
feedback_true.en: Less water can make a plant droop, too.
feedback_true.vi: Thiếu nước cũng làm cây rũ xuống.
> DOK 3: bắt lỗi kết luận từ một thử nghiệm đổi hai thứ. Lời Na ba câu, tám, hai và bốn từ. `explanation_correct` đúng chữ `correction` của `test_two_changes`, đứng một mình được. `hint` trỏ cách nghĩ (đếm thứ bị đổi), không nói phán quyết.

## Từ vựng

### fair_test
id: df2a53ca-886d-4328-b501-2143b4f00bc0
tier: core
term.en: fair test
term.vi: thử nghiệm công bằng
example.en: In a fair test, only the light changes.
example.vi: Trong thử nghiệm công bằng, chỉ có ánh sáng thay đổi.
image.brief: Dùng lại hình `explore_fair` (cắt riêng bản 4:3).
image.alt.en: Two matching bean plants, one in a dark box
image.alt.vi: Hai cây đậu giống nhau, một cây trong hộp tối
> Từ đã gặp ở *Nước thấm qua đất nào nhanh hơn*; ở đây là từ chính của bài, áp vào cây (luật Discoverer cho dùng lại, ghi lý do).

### nutrient
id: 43b0d08b-8bd5-4b71-bea6-2b125758dcd3
tier: core
term.en: nutrient
term.vi: chất khoáng
example.en: Roots take up nutrients with the water.
example.vi: Rễ hút chất khoáng cùng với nước.
image.brief: Dùng lại hình `explore_nutrients`. Từ khoá tìm ảnh (EN): rotting leaves forest floor dark soil
image.alt.en: Brown leaves rotting into dark soil
image.alt.vi: Lá nâu đang mục dần thành đất sẫm màu

### result
id: 77bfbbfe-4be2-4626-bf5d-a0a24caf5b71
tier: core
term.en: result
term.vi: kết quả
example.en: The result showed that light makes plants green.
example.vi: Kết quả cho thấy ánh sáng làm cây xanh.
image.brief: Dùng lại hình `explore_result` (cắt riêng bản 4:3).
image.alt.en: A green bean plant beside a pale, thin one
image.alt.vi: Cây đậu xanh tốt bên cạnh cây đậu nhợt, gầy

### fertiliser
id: a92acd6d-1244-4953-afde-e61b63cf6cfa
tier: extra
term.en: fertiliser
term.vi: phân bón
example.en: Fertiliser adds extra nutrients to the soil.
example.vi: Phân bón thêm chất khoáng cho đất.
image.brief: [ảnh] Cỏ và lá đang ủ trong một thùng ủ phân trộn (compost) ngoài vườn, chụp gần; không túi phân bón có nhãn, không tay, không dụng cụ, không chữ. (Designer 02/12: ảnh chọn là đống ủ cỏ và lá trong thùng, không thấy vỏ rau.) Từ khoá tìm ảnh (EN): compost bin grass leaves
image.alt.en: Grass and leaves rotting in a compost bin
image.alt.vi: Cỏ và lá đang ủ mục trong thùng ủ phân
> Chính tả Anh "fertiliser". Phân trộn là một loại phân bón hữu cơ (ví dụ chung mọi nơi); không ảnh bao phân hoá học có nhãn.

## Thưởng

### sunflower_card
id: 4816d42d-0571-4509-b121-167ec659e966
set: plant_life
rarity: common
name.en: Sunflower
name.vi: Hướng dương
tag.en: Follows the Sun when young
tag.vi: Lúc non quay theo Mặt Trời
fact.en: Young sunflowers turn to follow the Sun each day.
fact.vi: Cây hướng dương non xoay theo Mặt Trời mỗi ngày.
image.brief: [ảnh] Một bông hướng dương nở to quay mặt về phía nắng trên nền trời xanh, chụp ngang tầm hoa; khác ảnh `tray_sunflower` của bài 1 (cây giữa ruộng); không người, không chữ. Thẻ vuông: bông hoa giữa khung. Từ khoá tìm ảnh (EN): sunflower head blue sky facing sun
image.alt.en: A big sunflower facing the sun
image.alt.vi: Bông hướng dương to quay về phía mặt trời
> [CẦN KIỂM] Cây hướng dương non xoay ngọn theo Mặt Trời từ đông sang tây ban ngày, quay lại về đêm; khi nở hẳn thì đứng yên quay về hướng đông. Nguồn (chưa mở): Atamian và cộng sự 2016, *Science*, "Circadian regulation of sunflower heliotropism"; University of California Davis, "Sunflowers move by the clock", https://www.ucdavis.edu/. Chữ cho bé nói "young".
> `fact` khác `fact` các ô Học; nối ý chính một (ánh sáng). Key không trùng thẻ đã có (grep 02/12).

## Ghi chú cho hoạ sĩ

- **Hình giấy cắt style E (mười ba, SK-095), cùng một bộ mảnh** (bàn gỗ, chậu trơn không nhãn, đất nâu, cây đậu, hộp giấy tối mở một mặt, vệt nắng vàng hoe): ô Học `explore_fair` (hai chậu, một trong hộp tối), `explore_result` (hai chậu sau một tuần); bốn thẻ Chơi vuông `arrange_dark`, `arrange_dim`, `arrange_window`, `arrange_sun` (cùng chậu, chỉ khác dáng và màu cây); thẻ từ `q2_seedling` (4:3); bốn thẻ q4 dọc khoảng 0,72:1; hình câu `q5` (dải ngang khoảng 2,9:1, ba chậu lúc đầu; bản 4:3 cho hình câu q4). Không mũi tên, không chữ, không số, không tay, không bình tưới.
- **Ảnh mới cần tìm (năm):** ô Học `explore_needs` (luống đậu dưới nắng), `explore_nutrients` (lá rụng mục thành đất); hình câu q6 (cây con héo trên đất khô); từ `fertiliser` (đống phân trộn); thẻ `sunflower_card`.
- **Ảnh mượn:** bài 3 `explore_sun` (w1), `tray_sunlight`, `tray_sugar` (q1), `explore_recall`, `tray_water` (q3); bài 2 `arrange_soil` (q3); bài 1 `q2_seeds` (q3); *Nước thấm qua đất nào nhanh hơn* `explore_setup` (hình câu w2, app ẩn), `tray_same_water`, `tray_sand_clay`, `tray_drips` (w2).
- **Số chỗ dùng mỗi ảnh trong bài (tối đa ba; không ảnh nào hiện hai lần trong lượt):**
  - `explore_needs`: ô Học, hình câu q1, q2 (app ẩn) (ba).
  - `explore_nutrients`: ô Học, lựa chọn `q1_nutrients`, từ `nutrient` (ba).
  - `explore_fair` (giấy cắt): ô Học, thẻ từ `q2_fair_test`, từ `fair_test` (ba).
  - `explore_result` (giấy cắt): ô Học, thẻ từ `q2_result`, từ `result` (ba).
  - `arrange_sun`: thẻ Chơi, hình câu q3 (app ẩn) (hai).
  - `q5` (giấy cắt): hình câu q5, hình câu q4 (app ẩn) (hai).
  - Mọi ảnh khác: một chỗ.
- **Đúng khoa học (luật ảnh 10):** cây trong tối vẽ vàng nhợt, thân **cao hơn** và gầy (không vẽ lùn); cây đủ sáng xanh đậm, thân chắc. Cây héo câu q6 là héo vì khô (lá cụp mềm), không phải cây chết khô nâu.
- **Màu:** Học: Cây cần gì `vang_hoe`, Chất khoáng `nau_dat`, Thử nghiệm công bằng `gi_dong`, Kết quả `do_son`.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (`explore`, bốn nhóm, mỗi nhóm có `fact`), `word_list` (`new_words`, ba từ core: fair_test, nutrient, result).
  - Chơi: `arrange_board` (`arrange`), `layout: axis`, bốn ô, bốn thẻ bé đặt, không `fixed`, không `tick`. Discoverer `check_all`. `thinking_tool: spectrum`.
  - Khởi động: w1 `true_false` Đúng (`cay-song-the-nao/la-lam-thuc-an-cho-cay`), w2 `single_choice` ba lựa chọn (`da-va-dat/nuoc-tham-qua-dat-nao-nhanh-hon`). DOK 1.
  - Quiz: `single_choice` (q1), `fill_blank_bank` (q2), `multi_choice` (q3, bốn lựa chọn, một đúng), `order_sequence` (q4, bốn thẻ), `picture_bar_chart` (q5, ba cột), `true_false` (q6 Sai, `speaker: na`, `misconception: test_two_changes`). Sáu format. DOK 1, 1, 2, 2, 2, 3.
- **Tham chiếu:** chạy `ids` sau bài 3 (w1 trỏ bài 3). Bài 5 trỏ bài này ở Khởi động.
- **Màn Chơi, ví dụ để kiểm:** mở màn → app đọc `start`; bé đặt Xanh đậm ở đầu "Less light", ba thẻ còn lại đúng chỗ → kiểm tra lần một: ba ô đúng khoá, thẻ Xanh đậm về kho, nút loa đọc `feedback`; đặt lại ở đầu "More light" → `done`, +10 XP.
- **Số từ EN trên một màn:** Học khoảng ba mươi ở ô Thử nghiệm công bằng (nhãn hai, câu mười, `fact` mười); Quiz nhiều chữ nhất q6 (khoảng hai mươi lăm).
- **Giọng đọc:** chuỗi VI không chữ số, không ký hiệu. Nghe thử VI "chất khoáng", "thử nghiệm công bằng", "phân trộn", "vitamin". Nghe thử EN "nutrients", "fair test", "fertiliser", "drooped".
- **Từ EN có thể ngoài Starters/Movers:** nutrient, fair, test, result, fertiliser, warmth, vitamins, rot, compare, difference, pale, droop, sprout, seedling, healthy.
