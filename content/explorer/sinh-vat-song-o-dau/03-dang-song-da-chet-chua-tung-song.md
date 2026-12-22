---
id: fb0322fc-35e0-4e21-a340-6936cd9e20a2
topic: sinh-vat-song-o-dau
slug: dang-song-da-chet-chua-tung-song
order: 3
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Alive, dead and never alive
vi: Đang sống, đã chết, chưa từng sống
> Giữ đúng tên ở `content/syllabus.json` (bài số ba).

## Mục tiêu
en: I can tell alive, dead and never alive.
vi: Em phân biệt được vật đang sống, đã chết và chưa từng sống.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Soi rubric Explorer lô E1 (SK-161, content-editor T, 10/12): bậc sửa tại chỗ; chưa có người duyệt.
> Sửa `non_living_means_dead` ở ô Học "Never alive", phần Chơi (giỏ "Đã chết" từ chối vật chưa từng sống; SK-071 bước 2) và câu q6 (gắn key).
> **Nói về cái chết nhẹ nhàng** (sườn ghi nội dung nhạy cảm: bé có thể vừa mất người thân hay thú cưng). Vật "đã chết" trong bài chỉ là lá khô, cành khô, vỏ sò rỗng (ví dụ chữ, không có ảnh). Không có con vật chết, bộ xương, xương cá, thú cưng; không nói vì sao vật chết. Cờ `sensitive` để `false` vì cờ này dành cho nội dung dậy thì (app ẩn bài); xem `_topic.md`, mục An toàn.
> **Đúng khoa học:** lá rụng là "đã chết" (từng sống), không phải "không sống" như một câu quiz của nguồn tham khảo. Vật "chưa từng sống" chỉ lấy nhựa, thuỷ tinh, đá. Không đưa đồ gỗ, giấy, vải bông, đồ da vào nhóm "chưa từng sống": các thứ đó làm từ cây hay con vật từng sống.

## Ý chính
1.en: A green leaf on a tree is alive.
1.vi: Chiếc lá xanh trên cây đang sống.
2.en: A dry leaf was alive once. Now it is dead.
2.vi: Chiếc lá khô đã từng sống. Bây giờ lá đã chết.
3.en: A stone was never alive.
3.vi: Hòn đá chưa bao giờ sống.
> Từ cụ thể tới trừu tượng: cùng một chiếc lá lúc sống và lúc đã chết, rồi một vật chưa bao giờ sống.
> K1–K16 (SK-161, 10/12): bậc sửa tại chỗ. K14 dự kiến 0 (dead, never alive: máy đếm theo từ vựng và nhãn, dev đo lại; mốc 10/12 là 0). K8 ba ý ≤ 2 câu, mỗi câu ≤ 8 từ. K4: "đã từng sống" bé không thấy trực tiếp, nên dắt bằng cặp lá xanh (ô Alive) rồi chính chiếc lá đó khô (ô Dead); không so sánh mới, không `[CẦN KIỂM]` thêm. K16 0 số. Ý chính → ô dự kiến: ý 1 → ô 1 Alive (green, leaf, alive = 3), ý 2 → ô 2 Dead (dead, leaf, alive, once, now = 5), ý 3 → ô 3 Never alive (stone, never, alive = 3) = [1,2,3], khớp mặc định, không đổi bảng ios-dev.
> K11: ý chính 3 và `prompt` q3 "Which one was never alive?" có "never": cụm là nhãn nhóm Học (ô "Never alive") và giỏ Chơi "Never alive" của chính bài (pm nhận 10/12); true_false 0 phủ định.

## Khởi động

> Hai câu: w1 ôn bài hai (bài trước), w2 ôn bài một.

### w1
id: 52d8e051-3d7d-4983-a580-f39a15a8b640
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: sinh-vat-song-o-dau/vat-song-nao-cung-cu-dong
prompt.en: Which one is alive?
prompt.vi: Cái nào là vật sống?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for one that grows.
hint.vi: Em tìm cái biết lớn lên nhé.
explanation_correct.en: Yes! A vine grows and climbs slowly.
explanation_correct.vi: Đúng rồi! Dây mướp lớn lên và leo chầm chậm.
explanation_wrong.en: The answer is the vine. It grows and climbs.
explanation_wrong.vi: Đáp án là dây mướp. Dây mướp lớn lên và leo cao.
> ôn bài vat-song-nao-cung-cu-dong, ô Plants move slowly

#### option w1_car
correct: false
feedback.en: A toy car moves, but never grows.
feedback.vi: Ô tô đồ chơi chạy được, nhưng không lớn lên.
label.en: toy car
label.vi: ô tô đồ chơi
image.brief: Dùng lại hình `tray_car` ở bài `sinh-vat-song-o-dau/vat-song-hay-khong-song`. Từ khoá tìm ảnh (EN): red plastic toy car side view
image.alt.en: A red toy car
image.alt.vi: Chiếc ô tô đồ chơi màu đỏ

#### option w1_vine
correct: true
label.en: vine
label.vi: dây mướp
image.brief: Dùng lại hình `explore_slow_plants` ở bài `sinh-vat-song-o-dau/vat-song-nao-cung-cu-dong`. Từ khoá tìm ảnh (EN): gourd vine tendril curling bamboo
image.alt.en: A vine curling around a stick
image.alt.vi: Ngọn dây leo quấn quanh thanh tre

### w2
id: 7e8ec287-fa87-455f-9f3c-50ce2bda21bd
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: sinh-vat-song-o-dau/vat-song-hay-khong-song
prompt.en: Living things need water.
prompt.vi: Vật sống cần nước.
image.brief: Dùng lại hình `explore_plants` ở bài `sinh-vat-song-o-dau/vat-song-hay-khong-song`. Từ khoá tìm ảnh (EN): young vegetable seedlings soil row
image.alt.en: Young plants in the soil
image.alt.vi: Cây non mọc trên đất
answer: true
hint.en: Think of a plant on a hot day.
hint.vi: Em nghĩ tới cái cây trong ngày nắng nóng nhé.
explanation_correct.en: Yes! Plants and animals all need water.
explanation_correct.vi: Đúng rồi! Cây và con vật đều cần nước.
explanation_wrong.en: This is true. Plants and animals drink water.
explanation_wrong.vi: Câu này đúng. Cây và con vật đều uống nước.
feedback_false.en: Young plants dry up with no water.
feedback_false.vi: Cây non thiếu nước sẽ héo khô.
> ôn bài vat-song-hay-khong-song, ô Plants
> Ảnh cây non trên đất ẩm, không có bình tưới, không có giọt nước (không làm bằng chứng).

## Học

> Câu hỏi trục: Was it ever alive? · Nó đã từng sống chưa?
> Trật tự ô (K5): mạch kể một chiếc lá: lá xanh đang sống, chính chiếc lá đó khô và đã chết, rồi hòn đá chưa từng sống. Ô cuối trả lời trục bằng ví dụ đối chiếu.
> Ba ô: đang sống, đã chết, chưa từng sống. Ô "Alive" và ô "Dead" cùng nói về chiếc lá, để bé thấy "đã chết" là "đã từng sống".
> Ô "Never alive" sửa `non_living_means_dead`: vật chưa từng sống thì không chết được.
> SK-070 lô 1 (25/11, nháp AI): mỗi ô có thêm `fact` ("Bé có biết?"); ô có `fact` thì app không đọc `examples` nữa. Theo brief PM, ba `fact` không nói về cái chết: ô "Dead" nói giun kéo lá khô xuống đất (lá khô có ích cho vật đang sống), không nói vì sao lá chết. Câu q5 (cành khô đã chết) trước dựa vào ví dụ hai ô "Dead" ("a dry stick"); nay là câu suy luận DOK 2 từ câu chính ô "Dead" (từng sống, nay không) và gợi ý "grew once, but not now"; giải thích của câu q5 dạy lại ý này. Bảng hệ quả ở SK-070 mục "Content-editor lô 1".

### explore
id: 808e93a3-9a65-4568-be1a-453707a05b55
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_alive
label.en: Alive
label.vi: Đang sống
color: gi_dong
sentence.en: This green leaf is living now. It can grow.
sentence.vi: Chiếc lá xanh này đang sống. Lá còn lớn lên được.
fact.en: Leaves turn to face the light.
fact.vi: Lá cây xoay mình về phía ánh sáng.
> Đã kiểm SK-111 (New York Botanical Garden) Lá và ngọn cây quay dần về phía có ánh sáng. Nguồn (đã mở 25/11): New York Botanical Garden, LibAnswers, "Phototropism", https://libanswers.nybg.org/faq/222884 (trang lấy ví dụ "…leaves that orient their flat surfaces towards the light.").
> Câu chính chín từ, nên `fact` sáu từ (chữ in mười lăm). Nối bài hai (cây cũng cử động). Luật 7: ảnh tĩnh, không thấy lá xoay.
image.brief: [ảnh] Một cành cây bàng có những chiếc lá xanh to còn trên cây, ảnh ngang, chụp gần; nền trời hoặc tán lá mờ; không có người, không có chữ. Từ khoá tìm ảnh (EN): Terminalia catappa green leaves branch
image.alt.en: Green leaves on a branch
image.alt.vi: Lá xanh trên cành cây
examples.1.en: a green leaf on a tree
examples.1.vi: chiếc lá xanh trên cây
examples.2.en: a snail on a leaf
examples.2.vi: con ốc sên trên lá
examples.3.en: you, too
examples.3.vi: cả em nữa
> Hình gốc, dùng lại ở câu q1, câu q4, từ `leaf`, và bài bốn.

#### group explore_dead
label.en: Dead
label.vi: Đã chết
color: nau_dat
sentence.en: This leaf was alive once. Now it is not.
sentence.vi: Chiếc lá này đã từng sống. Bây giờ không còn sống nữa.
fact.en: Worms pull dry leaves underground.
fact.vi: Giun đất kéo lá khô xuống hang của mình.
> Đã kiểm SK-111 (Missouri Department of Conservation, WSU Ask Dr. Universe) Giun đất kéo lá rụng xuống hang trong đất. Nguồn (đã mở 25/11): Missouri Department of Conservation, "Earthworms", https://mdc.mo.gov/discover-nature/field-guide/earthworms ("…eats dead leaves at the soil surface, sometimes dragging the leaves down into its burrows."); Washington State University, Ask Dr. Universe, "Worms", https://askdruniverse.wsu.edu/2021/05/14/worms-2/ ("Worms sometimes bring leaves and grasses down into their burrows…").
> Câu chính chín từ, nên `fact` năm từ (chữ in mười bốn). Không nói về cái chết (brief PM lô 1); nối với giun ở bài sáu, bảy. Luật 7: ảnh chỉ có chiếc lá khô, không có giun.
> VI đổi 25/11 theo tester lô 1 (Whisper nghe "xuống dưới đất" thành "dùng đất"): "Giun đất kéo lá khô xuống dưới đất." → "Giun đất kéo lá khô xuống hang của mình." Sát nguồn MDC ("dragging the leaves down into its burrows"); EN "underground" cùng ý.
image.brief: [ảnh] Một chiếc lá khô màu nâu vàng vừa rụng nằm trên mặt đất, chụp thẳng từ trên xuống; không có người, không có giun, không có chữ. Hình gốc từ 29/11: món `tray_dry_leaf` của *Đá và đất* bài bảy (Discoverer) đã bỏ, brief gốc chuyển về đây; *Sinh vật sống ở đâu* bài bốn, *Thời tiết và các mùa* bài hai, *Đá và đất* bài mười dùng lại. Từ khoá tìm ảnh (EN): dry fallen leaf on ground top view
image.alt.en: A dry fallen leaf
image.alt.vi: Chiếc lá khô vừa rụng
examples.1.en: a dry leaf on the ground
examples.1.vi: chiếc lá khô rụng dưới đất
examples.2.en: a dry stick
examples.2.vi: cành cây khô
examples.3.en: an empty seashell on the sand
examples.3.vi: vỏ sò rỗng trên bãi cát
> [CẦN KIỂM] Vỏ sò rỗng là phần còn lại của một con sò đã chết (biên tập chắc, chỉ nhờ chuyên môn xác nhận cách nói cho bé năm tuổi). Ví dụ vỏ sò chỉ là chữ, không có ảnh, không có câu hỏi.

#### group explore_never
label.en: Never alive
label.vi: Chưa từng sống
color: cham
sentence.en: This stone was never alive. It cannot die.
sentence.vi: Hòn đá này chưa bao giờ sống, nên không thể chết.
fact.en: Stones get smooth as water rolls them.
fact.vi: Hòn đá nhẵn dần khi nước cuốn nó lăn đi lăn lại.
> Đã kiểm SK-111 (National Park Service) Đá ở sông, suối bị nước cuốn lăn, cọ vào nhau nên tròn, nhẵn dần. Nguồn (đã mở 25/11): National Park Service (Zion), video, https://www.nps.gov/media/video/view.htm?id=27C873CB-155D-451F-6707380D4C1BBE6B ("The river's tumbling action smoothes jagged rocks to rounded stones."); National Park Service, Great Smoky Mountains, "Geology", https://www.nps.gov/grsm/learn/nature/geology.htm ("The boulders are carried downstream, rounded…").
> Ảnh hòn đá cuội nhẵn: câu khớp ảnh. Không nói về cái chết. Chữ in mười lăm từ (câu chính tám, `fact` bảy). Câu q3 (chai nhựa chưa từng sống) dựa vào câu chính ô này và quả bóng ở bài một, không cần ví dụ chai nhựa.
image.brief: Dùng lại hình `w1_stone` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): smooth pebble stone sand
image.alt.en: A smooth stone
image.alt.vi: Hòn đá cuội
examples.1.en: a stone
examples.1.vi: hòn đá
examples.2.en: a glass marble
examples.2.vi: viên bi thuỷ tinh
examples.3.en: a plastic bottle
examples.3.vi: cái chai nhựa
examples.4.en: a metal spoon
examples.4.vi: cái thìa kim loại

### new_words
id: 76d4244c-d31d-4b5c-973e-4464b55a6429
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: dead, never_alive

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 28–29/11, nháp AI; chế độ từng giỏ một): ba giỏ đúng ba loại của mục tiêu bài: "Alive" · "Đang sống" (ốc sên, cây non), "Dead" · "Đã chết" (cành khô), "Never alive" · "Chưa từng sống" (chai nhựa, bi thuỷ tinh). Năm thẻ. Thẻ sai không vào giỏ; xếp hết năm thẻ là xong.
> **Nhóm `limit` cũ "Never alive" thành giỏ thật**, như bài một: mục tiêu bài là phân biệt cả ba loại, nên ranh giới giữa ba giỏ là ý chính. Mọi thẻ có giỏ, nên **không còn món bẫy** (SK-071 Quyết định 2). Lệch luật "mỗi nhóm `required` một giỏ" (PM chốt qua đêm, Duy xem lại).
> Lấy lại ý chính hai mà SK-072 làm yếu: giỏ "Đã chết" phải có cành khô. `non_living_means_dead` thành phép thử ngay trong Chơi: ở giỏ hai ("Đã chết"), bé mang quan niệm "vật không sống là vật đã chết" sẽ chạm chai nhựa hay bi thuỷ tinh, thẻ về kệ và `feedback` hỏi "nó có bao giờ lớn lên không".
> Thứ tự giỏ: "Đang sống" (dễ thấy nhất: con vật, cây xanh), "Đã chết", rồi "Chưa từng sống" là giỏ cuối.
> Ảnh giỏ: "Đã chết" là ảnh lá khô của ô Học "Dead" (thẻ lá khô bỏ, chỉ còn cành khô: lá khô và cành khô đều khô, nâu; đó chính là dấu hiệu bé cần nhìn, không phải hai hình giống hệt). "Chưa từng sống" là hòn đá của ô Học "Never alive" (thẻ hòn đá bỏ). "Đang sống" **không** lấy ảnh lá bàng xanh của ô Học "Alive": ảnh đó đã dùng bốn chỗ (ô Học, q1, q4, từ `leaf`; luật 7 tối đa ba). Dùng bàn tay em bé, ví dụ ba của ô đó ("you, too"), cùng ảnh giỏ "Alive" ở bài một. Đổi ảnh thẻ thành ảnh giỏ không thêm chỗ dùng cho lá khô, hòn đá.

### tray
id: 742c7155-f279-4ee9-a727-7391d8471e36
type: sort_into_groups
version: 1
prompt.en: Put each one in its basket.
prompt.vi: Em xếp mỗi thứ vào đúng giỏ nhé.
messages.start.en: Is it alive now? Was it alive once?
messages.start.vi: Nó đang sống không? Nó đã từng sống không?
messages.done.en: Great! Dead things were alive once.
messages.done.vi: Tuyệt! Vật đã chết thì đã từng sống.
> `prompt` sáu từ, `start` tám từ (hai câu hỏi, đúng hai bước nghĩ), `done` sáu từ. `done` nói thẳng ý sửa `non_living_means_dead`. Nói về cái chết nhẹ nhàng: chỉ lá khô, cành khô. Lời `balanced`, `has_limited` cũ bỏ (khay SK-072).

#### group tray_alive
label.en: Alive
label.vi: Đang sống
color: gi_dong
image.brief: Dùng lại hình `explore_people` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): baby hand holding adult finger
image.alt.en: A baby's hand holding a finger
image.alt.vi: Bàn tay em bé nắm ngón tay người lớn

#### group tray_dead
label.en: Dead
label.vi: Đã chết
color: nau_dat
image.brief: Dùng lại hình `explore_dead`. Từ khoá tìm ảnh (EN): dry fallen leaf on ground top view
image.alt.en: A dry fallen leaf
image.alt.vi: Chiếc lá khô vừa rụng

#### group tray_never
label.en: Never alive
label.vi: Chưa từng sống
color: cham
image.brief: Dùng lại hình `explore_never`. Từ khoá tìm ảnh (EN): smooth pebble stone sand
image.alt.en: A smooth stone
image.alt.vi: Hòn đá cuội

#### item tray_snail
label.en: Snail
label.vi: Con ốc sên
group: tray_alive
image.brief: Dùng lại hình `tray_snail` ở bài `goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien`. Từ khoá tìm ảnh (EN): garden snail on leaf side view
image.alt.en: A snail on a leaf
image.alt.vi: Con ốc sên trên lá
feedback.en: Does it eat and grow?
feedback.vi: Nó có ăn và lớn lên không?

#### item tray_bottle
label.en: Plastic bottle
label.vi: Chai nhựa
group: tray_never
image.brief: Dùng lại hình `q4_bottle` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): plastic water bottle no label
image.alt.en: A bottle of water
image.alt.vi: Chai nước
feedback.en: Did it ever grow, like a plant?
feedback.vi: Nó có bao giờ lớn lên như cái cây không?

#### item tray_seedlings
label.en: Young plants
label.vi: Cây non
group: tray_alive
image.brief: Dùng lại hình `explore_plants` ở bài `sinh-vat-song-o-dau/vat-song-hay-khong-song`. Từ khoá tìm ảnh (EN): young vegetable seedlings soil row
image.alt.en: Young plants in the soil
image.alt.vi: Cây non mọc trên đất
feedback.en: Are these little plants still growing?
feedback.vi: Những cây nhỏ này có còn lớn thêm không?

#### item tray_stick
label.en: Dry stick
label.vi: Cành khô
group: tray_dead
image.brief: [ảnh] Một cành cây khô đã gãy, không còn lá, nằm ngang trên mặt đất, ảnh ngang; không có người, không có chữ. Từ khoá tìm ảnh (EN): dry fallen branch stick ground
image.alt.en: A dry stick on the ground
image.alt.vi: Cành cây khô trên mặt đất
feedback.en: Was it part of a tree once?
feedback.vi: Nó đã từng là một phần của cây không?
> Hình gốc, dùng lại ở câu q5 và bài năm. Cành nằm ngang, hợp thẻ rất ngang.

#### item tray_marble
label.en: Glass marbles
label.vi: Bi thuỷ tinh
group: tray_never
image.brief: [ảnh] Vài viên bi thuỷ tinh trong có vân màu nằm trên nền trơn, chụp gần, ảnh ngang; không có tay, không có chữ. Từ khoá tìm ảnh (EN): glass marbles close up
image.alt.en: Glass marbles
image.alt.vi: Những viên bi thuỷ tinh
feedback.en: Were marbles ever a plant or animal?
feedback.vi: Bi thuỷ tinh có bao giờ là cây hay con vật không?
> Hình gốc, dùng lại ở câu q5.
> `feedback` năm tới bảy từ EN, hỏi đúng bước nghĩ (đang lớn, từng là cây, từng lớn lên), không gọi tên giỏ.
> Sửa theo góp ý tester 29/11: ba câu VI (chai nhựa, cây non, bi thuỷ tinh) không còn kết bằng "chưa?" hay chứa "đang lớn", vì nghe trùng chữ của nhãn giỏ "Chưa từng sống", "Đang sống". EN không đổi. **Chạy lại `tts` VI** cho ba câu này.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q5 hai lựa chọn; q3 ba lựa chọn), `true_false` (q2, q6), `order_sequence` (q4).

### q1
id: 885162f6-90c8-46d1-a14a-1190483e62be
format: single_choice
version: 2
dok: 1
prompt.en: Which one is alive now?
prompt.vi: Cái nào đang sống?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for one that still grows.
hint.vi: Em tìm cái vẫn còn lớn lên nhé.
explanation_correct.en: Yes! Green leaves on a tree are alive.
explanation_correct.vi: Đúng rồi! Lá xanh còn trên cây là đang sống.
explanation_wrong.en: The answer is the green leaves. They still grow.
explanation_wrong.vi: Đáp án là lá xanh. Lá vẫn đang lớn.
> dựa trên ô Alive (lá xanh) và ô Dead (lá khô)
> Hai lá khác nhau rõ bằng mắt (xanh trên cành, nâu khô dưới đất); đó chính là điều bé cần nhìn.

#### option q1_green
correct: true
label.en: green leaves
label.vi: lá xanh
image.brief: [ảnh] Ảnh đã có của câu này, giữ nguyên. Từ khoá tìm ảnh (EN): green leaves branch
image.alt.en: Bright shapes on a branch
image.alt.vi: Những phiến màu tươi trên cành

#### option q1_dry_leaf
correct: false
feedback.en: This leaf was alive once. Now it is dead.
feedback.vi: Chiếc lá này từng sống. Bây giờ nó đã chết.
label.en: dry leaf
label.vi: lá khô
image.brief: [ảnh] Ảnh đã có của câu này, giữ nguyên. Từ khoá tìm ảnh (EN): dry fallen leaf
image.alt.en: A pale yellow shape on the ground
image.alt.vi: Vật màu vàng nhạt nằm trên đất

#### option q1_stone
correct: false
feedback.en: A stone was never alive.
feedback.vi: Hòn đá chưa từng sống.
label.en: stone
label.vi: hòn đá
image.brief: Dùng lại hình `q5_stone` ở bài `sinh-vat-song-o-dau/vat-song-hay-khong-song`. Từ khoá tìm ảnh (EN): smooth stone
image.alt.en: A smooth yellow lump
image.alt.vi: Vật màu vàng, nhẵn

### q2
id: 5e48c7e1-07d8-44b1-a5fc-139ea0a5049e
format: true_false
version: 1
dok: 1
prompt.en: A dry leaf was once alive.
prompt.vi: Chiếc lá khô đã từng sống.
image.brief: Dùng lại hình `explore_dead`. Từ khoá tìm ảnh (EN): dry fallen leaf on ground top view
image.alt.en: A dry fallen leaf
image.alt.vi: Chiếc lá khô vừa rụng
answer: true
hint.en: Look for the tree it fell from.
hint.vi: Em tìm cái cây mà chiếc lá đã rụng xuống nhé.
explanation_correct.en: Yes! It grew on a tree, then fell.
explanation_correct.vi: Đúng rồi! Lá mọc trên cây, rồi rụng xuống.
explanation_wrong.en: This is true. The leaf grew on a tree.
explanation_wrong.vi: Câu này đúng. Chiếc lá đã mọc trên cây.
feedback_false.en: This leaf grew on a tree before.
feedback_false.vi: Chiếc lá này từng mọc trên cây.
> dựa trên ô Dead

### q3
id: 0d65868c-3906-4f95-bf86-835085a15c81
format: single_choice
version: 2
dok: 1
prompt.en: Which one was never alive?
prompt.vi: Cái nào chưa từng sống?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Remember the smooth stone.
hint.vi: Em nhớ lại hòn đá nhẵn nhé.
explanation_correct.en: Yes! People made this bottle in a factory.
explanation_correct.vi: Đúng rồi! Chai nhựa do người làm ra trong nhà máy.
explanation_wrong.en: The answer is the bottle. People made it.
explanation_wrong.vi: Đáp án là chai nhựa. Do người làm ra.
> dựa trên ô Never alive (hòn đá); tên chai nhựa, ốc sên, cành khô đã gặp ở thẻ Chơi của bài
> Version 2 (SK-161): đổi lựa chọn `q3_dry_leaf` thành `q3_stick` để ảnh lá khô chỉ hiện hai lần trong lượt (q1, q2). Gợi ý đổi từ "Remember the Never alive picture." (tên ô là nhóm của đáp án) sang vật trong ảnh ô: hòn đá.
> Gợi ý nhắc ô Học có ảnh hòn đá, không phải ảnh của đáp án. Chai nhựa, ốc sên là hai thẻ bé vừa xếp ở Chơi; lá khô là ảnh giỏ "Dead" và ảnh ô Học (SK-071 bước 2).

#### option q3_bottle
correct: true
label.en: plastic bottle
label.vi: chai nhựa
image.brief: Dùng lại hình `q4_bottle` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): plastic water bottle no label
image.alt.en: A bottle of water
image.alt.vi: Chai nước

#### option q3_snail
correct: false
feedback.en: A snail is alive and eats leaves.
feedback.vi: Ốc sên đang sống, biết ăn lá.
label.en: snail
label.vi: ốc sên
image.brief: Dùng lại hình `tray_snail` ở bài `goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien`. Từ khoá tìm ảnh (EN): garden snail on leaf side view
image.alt.en: A snail on a leaf
image.alt.vi: Con ốc sên trên lá

#### option q3_stick
correct: false
feedback.en: A dry stick grew on a tree once.
feedback.vi: Cành khô đã từng mọc trên cây.
label.en: dry stick
label.vi: cành khô
image.brief: Dùng lại hình `tray_stick`. Từ khoá tìm ảnh (EN): dry fallen branch stick ground
image.alt.en: A dry stick on the ground
image.alt.vi: Cành cây khô trên mặt đất

### q4
id: a6cdfd6b-5432-4c67-8382-9402ba81cf13
format: order_sequence
version: 1
dok: 2
prompt.en: Tap to show how a leaf changes.
prompt.vi: Em chạm theo thứ tự chiếc lá thay đổi.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
answer: q4_green, q4_yellow, q4_dry
hint.en: Start with the fresh green leaf.
hint.vi: Em bắt đầu từ chiếc lá xanh tươi nhé.
explanation_correct.en: Yes! Old leaves turn yellow, then fall.
explanation_correct.vi: Đúng rồi! Lá già vàng đi, rồi rụng xuống.
explanation_wrong.en: The order is green, yellow, then dry.
explanation_wrong.vi: Thứ tự là lá xanh, lá vàng, rồi lá khô.
> dựa trên ô Alive (lá xanh) và ô Dead (lá khô)
> Ảnh thẻ `q4_green` và `q4_dry` đổi (SK-161): thẻ xếp thứ tự không dùng chung ảnh với lựa chọn của q1, q3 (`option_and_card`); xem brief mới ở từng thẻ.
> DOK 2: sắp thứ tự một vật từ đang sống tới đã chết. Thẻ trong file không theo thứ tự đúng. Ba thẻ cùng cỡ lá trong khung vuông; khác nhau rõ bằng màu.
> [CẦN KIỂM] Nhiều loài cây có lá già chuyển vàng (hay đỏ, như lá bàng) trước khi rụng. Chủ đề *Thời tiết và các mùa* (Explorer số năm) dạy lá đổi màu theo mùa ở bài 3 (có cây lá vàng mùa thu, lá bàng đỏ mùa đông); câu này chỉ dùng ý "lá từ sống tới chết", không nói chuyện mùa.

#### item q4_yellow
label.en: yellow leaf
label.vi: lá vàng
image.brief: [ảnh] Một chiếc lá vàng còn dính trên cành, chụp gần, nền lá xanh hoặc trời mờ; không có người, không có chữ. Từ khoá tìm ảnh (EN): single yellow leaf on branch close up
image.alt.en: A yellow leaf on a branch
image.alt.vi: Chiếc lá vàng trên cành

#### item q4_dry
label.en: dry leaf
label.vi: lá khô
image.brief: [ảnh] Một chiếc lá khô màu nâu nằm trên cỏ, thẻ dọc khoảng 0,72:1, khác ảnh `explore_dead` (không cùng một chiếc lá, không cùng nền); không có người, không có tay, không có chữ. Từ khoá tìm ảnh (EN): single brown dry leaf ground vertical
image.alt.en: A brown dry leaf on the grass
image.alt.vi: Chiếc lá khô màu nâu trên cỏ

#### item q4_green
label.en: green leaves
label.vi: lá xanh
image.brief: [ảnh] Một hai chiếc lá xanh tươi còn dính trên cành, chụp gần, thẻ dọc khoảng 0,72:1, khác ảnh `explore_alive` (không cùng cành bàng); nền lá mờ; không có người, không có tay, không có chữ. Từ khoá tìm ảnh (EN): fresh green leaf branch close up vertical
image.alt.en: Fresh green leaves on a branch
image.alt.vi: Lá xanh tươi trên cành

### q5
id: 7b15d98f-ff0a-476b-853e-0e2b451ea816
format: single_choice
version: 2
dok: 2
prompt.en: Which one can still grow bigger?
prompt.vi: Cái nào vẫn còn lớn lên được?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of which one is alive.
hint.vi: Em nghĩ xem cái nào đang sống nhé.
explanation_correct.en: Yes! Young plants are alive, so they grow.
explanation_correct.vi: Đúng rồi! Cây non đang sống nên còn lớn.
explanation_wrong.en: The answer is the young plants. They are alive.
explanation_wrong.vi: Đáp án là cây non. Cây non đang sống.
> dựa trên ô Alive (lớn lên được) và ô Dead (từng sống, nay không); tên cây non, cành khô đã gặp ở thẻ Chơi của bài
> E2 (content-editor 29/11 tối, nháp AI; SK-082 danh sách E2 #2 bài 3 · q5): câu cũ "Which one is dead now?" (ốc sên, cành khô, viên bi; ý hai, đã hỏi năm lần) đổi sang ý một (vật đang sống), ý chỉ hỏi ở DOK 1. Giữ ô q5, `single_choice`, DOK 2 (khớp Lộ trình câu 5). DOK 2: cả hai đều là phần của cây; bé không chọn được theo "cây hay đồ vật", phải nghĩ cái nào còn lớn lên. Hai lựa chọn (cây non, cành khô) đều là thẻ Chơi bé vừa xếp; không thêm lá khô vì ảnh lá khô đã nhiều chỗ trong bài. Đổi cả câu: `prompt`, `hint`, hai `explanation`; lựa chọn mới `q5_plants`, `q5_stick` thành lựa chọn sai (có `feedback`); bỏ `q5_snail`, `q5_marble` (dùng lại ảnh, không chỗ nào trỏ).

#### option q5_plants
correct: true
label.en: young plants
label.vi: cây non
image.brief: Dùng lại hình `q5_seedlings` ở bài `sinh-vat-song-o-dau/vat-song-hay-khong-song`. Từ khoá tìm ảnh (EN): young vegetable seedlings
image.alt.en: Small green sprouts in the soil
image.alt.vi: Mầm xanh nhỏ mọc trên đất

#### option q5_stick
correct: false
feedback.en: This stick is dead. It cannot grow.
feedback.vi: Cành này đã chết, không lớn được nữa.
label.en: dry stick
label.vi: cành khô
image.brief: [ảnh] Cành khô trên đất (ảnh đã có của câu này). Từ khoá tìm ảnh (EN): dry fallen branch stick ground
image.alt.en: Brown wood on the ground
image.alt.vi: Khúc gỗ nâu trên mặt đất

#### option q5_bottle
correct: false
feedback.en: A bottle was never alive.
feedback.vi: Cái chai chưa từng sống.
label.en: plastic bottle
label.vi: chai nhựa
image.brief: [ảnh] Chai nhựa trong có nắp. Từ khoá tìm ảnh (EN): plastic water bottle
image.alt.en: A clear shape with a dark lid
image.alt.vi: Vật trong suốt có nắp

### q6
id: eb08905a-c82e-4a1b-8ad8-1cbeba508419
format: true_false
version: 1
dok: 2
misconception: non_living_means_dead
prompt.en: A stone is dead.
prompt.vi: Hòn đá đã chết.
image.brief: Dùng lại hình `w1_stone` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): smooth pebble stone sand
image.alt.en: A smooth stone
image.alt.vi: Hòn đá cuội
answer: false
hint.en: Look closely at the stone.
hint.vi: Em nhìn kỹ hòn đá nhé.
explanation_correct.en: Dead things once grew. A stone never did.
explanation_correct.vi: Vật đã chết từng lớn lên. Hòn đá thì chưa.
explanation_wrong.en: This is false. Only living things can die.
explanation_wrong.vi: Câu này sai. Chỉ vật sống mới chết được.
> dựa trên ô Never alive (hòn đá) và ô Dead (đã chết là đã từng sống)
feedback_true.en: A stone never grew, ate or drank.
feedback_true.vi: Hòn đá chưa bao giờ lớn lên, ăn hay uống.
> Câu misconception (`non_living_means_dead`): bé nghĩ "vật không sống là vật đã chết" sẽ chạm ngón cái lên. DOK 2: áp định nghĩa "đã chết là đã từng sống" vào một vật bé thấy hằng ngày. Đáp án Sai, giải thích khi đúng không mở đầu bằng "Yes!".

## Từ vựng

### dead
id: 9db69af8-11b5-4342-ab52-451e0b8e790f
tier: core
term.en: dead
term.vi: đã chết
example.en: This dry leaf is dead.
example.vi: Chiếc lá khô này đã chết.
image.brief: Dùng lại hình `explore_dead`. Từ khoá tìm ảnh (EN): dry fallen leaf on ground top view
image.alt.en: A dry fallen leaf
image.alt.vi: Chiếc lá khô vừa rụng

### never_alive
id: 54460ba8-7573-4af0-9093-093ec785603d
tier: core
term.en: never alive
term.vi: chưa từng sống
example.en: A stone was never alive.
example.vi: Hòn đá chưa từng sống.
image.brief: Dùng lại hình `w1_stone` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): smooth pebble stone sand
image.alt.en: A smooth stone
image.alt.vi: Hòn đá cuội

### leaf
id: 3c766f4d-3439-4857-8f06-6ae523620cd7
tier: extra
term.en: leaf
term.vi: chiếc lá
example.en: A green leaf grows on a tree.
example.vi: Lá xanh mọc trên cây.
image.brief: Dùng lại hình `explore_alive`. Từ khoá tìm ảnh (EN): Terminalia catappa green leaves branch
image.alt.en: Green leaves on a branch
image.alt.vi: Lá xanh trên cành cây

### plastic
id: 473b810b-b844-4709-9216-d5de20c2a3d3
tier: extra
term.en: plastic
term.vi: nhựa
example.en: This bottle is made of plastic.
example.vi: Cái chai này làm bằng nhựa.
image.brief: Dùng lại hình `q4_bottle` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): plastic water bottle no label
image.alt.en: A bottle of water
image.alt.vi: Chai nước

## Thưởng

### almond_card
id: 75fed3fb-0962-4680-888e-82dd20b88d91
set: living_things
rarity: common
name.en: Indian almond tree
name.vi: Cây bàng
tag.en: Leaves that turn red
tag.vi: Lá chuyển màu đỏ
fact.en: Its big leaves turn red, then fall.
fact.vi: Lá bàng to chuyển màu đỏ, rồi rụng xuống.
image.brief: [ảnh] Một cành bàng có những chiếc lá to đã chuyển màu đỏ cam, chụp gần, ảnh vuông được; không có người, không có chữ. Từ khoá tìm ảnh (EN): Terminalia catappa red leaves
image.alt.en: Red leaves on an Indian almond tree
image.alt.vi: Lá bàng chuyển màu đỏ
> [CẦN KIỂM] Lá bàng chuyển đỏ trước khi rụng (rõ nhất vào mùa đông ở miền Bắc). Thẻ nối ý của câu q4 (lá già đổi màu rồi rụng). Tên EN "Indian almond tree" (cây bàng, Terminalia catappa); nghe thử giọng đọc.

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q1, q5, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** toàn ảnh chụp thật. Ảnh lựa chọn chọn ảnh ngang (thẻ hai lựa chọn khung 17:10, ba lựa chọn 5:2).
- **Ảnh cần tìm (năm):** cành bàng lá xanh (ô Học "Alive"); cành khô nằm trên đất; bi thuỷ tinh; một lá vàng còn trên cành (q4); cành bàng lá đỏ (thẻ).
- **Hình gốc chuyển về bài này (29/11, sửa `image_reuse_target_missing`):** lá khô vừa rụng, nay là `explore_dead` (brief đầy đủ). Món `tray_dry_leaf` của *Đá và đất* bài bảy đã bỏ khi đổi khay sang giỏ (SK-079). Designer chuyển mục chọn ảnh `tray.tray_dry_leaf` của `discoverer/da-va-dat/hoa-thach-hinh-thanh-the-nao` sang `explore.explore_dead` của bài này; năm chỗ khác trong bài trỏ `explore_dead`. *Sinh vật sống ở đâu* bài bốn, *Thời tiết và các mùa* bài hai, *Đá và đất* bài mười trỏ về đây.
- **An toàn:** không ảnh con vật chết, xương, vỏ sò, hoa héo; lá khô và cành khô là vật "đã chết" duy nhất có ảnh.
- **q4 (`order_sequence`):** lá xanh, lá vàng, lá khô cùng cỡ lá trong khung vuông; lá xanh (ô Học) là cả cành, cắt sát một hai lá.
- **Dùng lại:** bài một (`explore_plants`, `tray_car`), bài hai (`explore_slow_plants`); chủ đề *Gọi tên và nhóm động vật* (`w1`, `tray_snail`); *Hô hấp* (`w1_stone`, `q4_bottle`).
- **Màu:** Học: đang sống `gi_dong`, đã chết `nau_dat`, chưa từng sống `cham`. Giỏ: cùng ba màu đó.
- **Màn giỏ (SK-071 bước 2):** giỏ "Alive" là bàn tay em bé (như bài một; thẻ: ốc sên, cây non); giỏ "Dead" là lá khô của ô Học (thẻ: cành khô); giỏ "Never alive" là hòn đá cuội của ô Học (thẻ: chai nhựa, bi thuỷ tinh). Ảnh giỏ khung vuông `tray_item`. Không ảnh mới. Không ảnh con vật chết (mục An toàn giữ nguyên).
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; chốt sau khi phiên chính chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `explore_people` bàn tay em bé (chủ đề trước) | giỏ "Alive" | 1 |
  | `explore_dead` lá khô (gốc từ 29/11; trước là `da-va-dat/tray_dry_leaf`) | ô Học, giỏ "Dead", q1, q2, từ `dead` | 5 (SK-161: q3, q4 đổi ảnh; trong lượt hiện hai lần: q1, q2) |
  | `q4_dry`, `q4_green` ảnh mới (SK-161) | thẻ q4 | 1 mỗi ảnh (dọc 0,72:1, khác `explore_dead`, `explore_alive`) |
  | `ho-hap/w1_stone` hòn đá | ô Học, giỏ "Never alive", q6, từ `never_alive` | 4 (trước khi đổi cũng 4; SK-077) |
  | `tray_snail` ốc sên | thẻ, q3_snail, q5_snail | 3 |
  | `explore_plants` cây non (bài một) | w2, thẻ | 2 |
  | `tray_stick` cành khô | thẻ, q3_stick, q5_stick | 3 (SK-161: q3_stick thay q3_dry_leaf; lượt: q3, q5 = hai lần, hai điều khác nhau) |
  | `q4_bottle` chai nhựa | thẻ, q3_bottle, từ `plastic` | 3 |
  | `tray_marble` bi thuỷ tinh | thẻ, q5_marble | 2 |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` ba nhóm + `word_list` (dead, never alive). Chơi `sort_into_groups` (SK-071 bước 2): ba giỏ (`tray_alive`, `tray_dead`, `tray_never`), năm thẻ (hai, một, hai), không món bẫy. Khởi động `single_choice` (w1, hai lựa chọn), `true_false` (w2 Đúng). Quiz `single_choice` (q1, q3, q5), `true_false` (q2 Đúng, q6 Sai), `order_sequence` (q4). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`non_living_means_dead`).
- **Vị trí đáp án đúng:** hết hiệu lực 15/11 (SK-047, app xáo lựa chọn và thẻ xếp thứ tự). q4 thứ tự đúng: lá xanh, lá vàng, lá khô.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Alive" mở; chạm Con ốc sên, Cây non → giỏ đóng, giỏ "Dead" mở; chạm Chai nhựa → thẻ về kệ, đọc `feedback` ("Did it ever grow, like a plant?"); chạm Cành khô → giỏ đóng, giỏ "Never alive" mở; chạm Chai nhựa, Bi thuỷ tinh → `done` và mũi tên sang Quiz.
- **Câu hỏi chiều phủ định** (rà chữ tester 14/11 n4): q3 "Which one was never alive?" · "Cái nào chưa từng sống?" không viết khẳng định được; đề xuất ios-dev cho giọng đọc chậm và nhấn "never" · "chưa từng".
- **Giọng đọc:** chữ "dead" · "đã chết" đọc bình thường, không nhấn; không thêm âm thanh buồn ở màn này.
- **Từ EN có thể ngoài Starters/Movers:** alive, dead, never alive, plastic, marble, stick, Indian almond tree, factory.
