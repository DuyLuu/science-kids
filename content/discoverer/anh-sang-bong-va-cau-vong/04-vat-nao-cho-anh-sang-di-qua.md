---
id: 4ab4111a-d973-4126-aff3-d16470f0f94f
topic: anh-sang-bong-va-cau-vong
slug: vat-nao-cho-anh-sang-di-qua
order: 4
stage: core
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: What lets light through?
vi: Vật nào cho ánh sáng đi qua?
> Khớp từng chữ danh mục (`content/syllabus.json`, key `introduction-to-light-and-shadows`, bài 4).

## Mục tiêu
en: I can sort things by how much light passes through.
vi: Em phân loại được các vật theo lượng ánh sáng đi qua.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-096, ngày 03/12/2026. Mọi dòng `id:` để trống.
> Lesson Oak *opaque-transparent-and-translucent* (chỉ lấy mục tiêu). Chỉ vật tự nhiên (G1, G2): nước, băng, sứa, cánh chuồn chuồn, cánh hoa, lá, sương mù, đá, mai rùa, thân cây. Không kính cửa sổ, không túi ni lông, không đồ thuỷ tinh.
> Ba từ dài dồn ở bài này; mỗi từ có một ô Học, một giỏ, một thẻ từ mang đúng tên.

## Ý chính
1.en: Light passes right through clear water. It is transparent.
1.vi: Ánh sáng đi xuyên qua nước trong. Nước trong là vật trong suốt.
2.en: Light glows through thin petals, but shapes look blurry. They are translucent.
2.vi: Ánh sáng xuyên qua cánh hoa mỏng, nhưng hình trông nhoè. Cánh hoa là vật trong mờ.
3.en: A rock blocks all light. It is opaque.
3.vi: Hòn đá chặn hết ánh sáng. Hòn đá là vật chắn sáng.
> Ba nhóm xếp theo lượng ánh sáng đi qua: tất cả, một phần, không có. Mỗi ý tả bằng một vật quen trước, tên gọi sau (K3, K8). Sáu và ba; chín và ba; năm và ba từ.
> [CẦN KIỂM] Định nghĩa ba nhóm theo chương trình tiểu học. Tên VI theo SGK (mục Tên gọi ở `_topic.md`). Nguồn: BBC Bitesize KS2 "Transparent, translucent and opaque"; Science Learning Hub, "Light and materials".
> K1–K16 (SK-158, 10/12): bậc viết lại chữ (đổi ý chính và câu chính ba ô, sửa Học và Quiz; không đổi thứ tự, số ô, hình) (trước trượt: K1 ô đầu mở bằng thuật ngữ mới (máy báo `rubric_lead_sentence` 04:129), K3 và K8 ý chính "X things let light through" mở bằng tên gọi, K4 "trong mờ" chưa có so sánh, K5 không câu trục và không câu hỏi dẫn, K10 q5 (nước đục), q6 (đá phấn, màu sắc) chưa có ở ô Học và `correction` "dù có màu gì" chưa được dạy, K12 q4 hint chép ý, K13 q2, q3 giải thích không có lý do) → sau 0/16, riêng K1 ô đầu dùng lệnh miễn `> K1, K3:` (xin pm nhận, lý do ở ô Transparent). K14 = 3 (transparent, translucent, opaque; chạm trần, không thêm thuật ngữ nào: `blurry` đã gặp ở *Sương, mây và giọt nước* theo máy, giữ trong từ vựng). Tự soát K3, K5, K8, K10, K13 đạt. Câu chính: ô 2 dài nhất 9 từ mỗi câu ≤ 10; ví dụ ≤ 8 từ; ≤ 3 ví dụ mỗi ô.

## Khởi động

> Hai câu, DOK một, hai format. Bài này là bài thứ tám mươi của Discoverer.
> - w1 ôn *Ánh sáng đi theo đường thẳng* (hôm trước).
> - w2 ôn *Sương, mây và giọt nước* (hai mươi mốt bài trước, rất xa): sương mù là giọt nước nhỏ. Mở đường cho thẻ sương mù (trong mờ).

### w1
id: d1f5b918-7a39-4858-b965-50c438e96203
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: anh-sang-bong-va-cau-vong/anh-sang-di-theo-duong-thang
prompt.en: Light travels in straight lines.
prompt.vi: Ánh sáng đi theo đường thẳng.
image.brief: Dùng lại hình `explore_beams` ở bài `anh-sang-bong-va-cau-vong/anh-sang-di-theo-duong-thang`. Từ khoá tìm ảnh (EN): sunbeams through misty forest trees crepuscular rays
image.alt.en: Straight sunbeams shining through a misty forest
image.alt.vi: Tia nắng thẳng tắp chiếu qua khu rừng có sương
answer: true
hint.en: Look at the edges of the sunbeams.
hint.vi: Em nhìn mép của các tia nắng.
explanation_correct.en: Yes! Light goes straight. It cannot turn corners.
explanation_correct.vi: Đúng rồi! Ánh sáng đi thẳng, không rẽ qua góc được.
explanation_wrong.en: It is true. Sunbeams show light going straight.
explanation_wrong.vi: Câu này đúng. Tia nắng cho thấy ánh sáng đi thẳng.
feedback_false.en: Are these beams curvy or straight?
feedback_false.vi: Các tia nắng này cong hay thẳng?

### w2
id: ebbadc23-3b49-43c3-95f0-51dd48781fb8
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: nuoc-doi-dang/suong-may-va-giot-nuoc
prompt.en: What is fog made of?
prompt.vi: Sương mù được tạo thành từ gì?
image.brief: Dùng lại hình `explore_fog` ở bài `nuoc-doi-dang/suong-may-va-giot-nuoc`. Từ khoá tìm ảnh (EN): fog filling valley below hills
image.alt.en: White fog filling a valley below hills
image.alt.vi: Sương mù trắng phủ kín thung lũng dưới chân đồi
hint.en: Fog is a cloud near the ground.
hint.vi: Sương mù là mây sát mặt đất.
explanation_correct.en: Yes! Fog is lots of tiny water drops.
explanation_correct.vi: Đúng rồi! Sương mù là rất nhiều giọt nước nhỏ li ti.
explanation_wrong.en: The answer is tiny water drops, like a low cloud.
explanation_wrong.vi: Đáp án là giọt nước nhỏ li ti, như mây thấp.
> Ba ảnh chụp mượn, `alt` chép đúng chỗ gốc. Hình câu hỏi app ẩn.

#### option w2_drops
correct: true
label.en: tiny water drops
label.vi: giọt nước nhỏ li ti
image.brief: Dùng lại hình `explore_dew` ở bài `nuoc-doi-dang/suong-may-va-giot-nuoc`. Từ khoá tìm ảnh (EN): dew drops spider web morning
image.alt.en: Shiny drops on a spider web
image.alt.vi: Những giọt nước lấp lánh trên mạng nhện

#### option w2_sand
correct: false
feedback.en: Sand is in dust storms. Fog is wet.
feedback.vi: Cát có trong bão bụi. Sương mù thì ướt.
label.en: grains of sand
label.vi: hạt cát
image.brief: Dùng lại hình `w1_sand` ở bài `dai-duong/ca-voi-va-rua-bien-di-xa`. Từ khoá tìm ảnh (EN): sand grains macro
image.alt.en: Grains of sand up close
image.alt.vi: Những hạt cát chụp gần

#### option w2_salt
correct: false
feedback.en: Salt stays in the sea. Fog is made of water.
feedback.vi: Muối ở lại trong biển. Sương mù là nước.
label.en: salt
label.vi: muối
image.brief: Ảnh tinh thể muối ăn hình khối chụp rất gần trên nền tối (gốc ở chính khoá này, `w2_salt`; trước ở `q2_salty` bài 01, khoá đó đã bỏ). Từ khoá tìm ảnh (EN): salt crystals macro cubes
image.alt.en: Tiny salt crystals shaped like cubes
image.alt.vi: Tinh thể muối nhỏ hình khối vuông

## Học

> Câu hỏi trục: Which things let no light through at all? · Thứ nào không cho chút ánh sáng nào đi qua?

> SK-158: câu chính ba ô Transparent, Translucent, Opaque tả bằng vật quen trước rồi mới đặt tên (K1, K3, K8); ví dụ ba ô Transparent là câu hỏi dẫn; ô Translucent so sánh sương mù; ô cuối Opaque trả lời trục và nói thêm "đá màu trắng cũng chắn sáng" (q6 cần). `fact` ô Transparent đổi thành "bùn làm nước đục" (q5 cần). Không đổi thứ tự hay số ô. Ghép ý chính: ô 1 nay là câu chính mới, kỳ vọng vẫn [1,3,4] → dev chạy lại `--key-points`, ios-dev xem dòng `QuizWaveOneTests`.
> Bốn ô, theo lượng ánh sáng đi qua: trong suốt (nước), trong suốt (sứa, ví dụ con vật), trong mờ (cánh hoa), chắn sáng (đá).
> Ghép ý chính với ô: ý một ghép ô Transparent; ý hai ghép ô Translucent; ý ba ghép ô Opaque (đều nguyên câu). Ô See-through animals là ví dụ thêm. Nhờ dev chạy `validate --key-points`.

### explore
id: c6739d33-1438-4f5d-a06a-71db7086bc12
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_clear
label.en: Transparent
label.vi: Trong suốt
color: cham
sentence.en: Light passes right through clear water. It is transparent.
sentence.vi: Ánh sáng đi xuyên qua nước trong. Nước trong là vật trong suốt.
fact.en: Mud turns clear water brown and cloudy.
fact.vi: Bùn làm nước trong thành nước nâu và đục.
> [CẦN KIỂM] `fact` mới (SK-158, K10): bùn lơ lửng làm nước đục, ánh sáng qua được ít hơn (độ đục); câu không nói "chặn thêm ánh sáng" để q5 còn việc suy ra. Thay `fact` cũ "nước sâu trông xanh lam" (ý ngoài ba ý chính). Nguồn (chưa mở): USGS Water Science School, "Turbidity and water"; Encyclopaedia Britannica, "Turbidity".
image.brief: [ảnh] Dòng suối nông nước trong vắt, thấy rõ từng viên sỏi nhiều màu dưới đáy, chụp từ trên xuống; không người, không chân, không chữ. Lựa chọn `q1_clear` và từ `transparent` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): crystal clear stream water pebbles bottom
image.alt.en: Clear stream water with pebbles on the bottom
image.alt.vi: Nước suối trong vắt, thấy sỏi dưới đáy
examples.1.en: clear water lets us see pebbles below
examples.1.vi: nước trong cho ta thấy sỏi bên dưới
examples.2.en: clear ice lets light pass through
examples.2.vi: băng trong cho ánh sáng đi qua
examples.3.en: but can light pass through everything?
examples.3.vi: nhưng ánh sáng có đi qua được mọi thứ không?
> K1, K3: ô đầu của bài này chính là ô dạy từ `transparent`, và ý chính một phải còn tên gọi để Tổng kết nghe được. Câu đầu tả bằng nước trong ("Light passes right through clear water."), tên gọi ở câu hai ("It is transparent."), ví dụ ba là câu hỏi dẫn. Giữ câu chính nguyên chữ với ý chính một. Máy báo `rubric_lead_sentence` vì câu hai có thuật ngữ mới (04:129 trước, nặng hơn: mở bằng thuật ngữ); xin pm nhận lệnh miễn. Cách khác (bỏ tên gọi khỏi ý chính một) làm ba ý lệch nhau: ý hai, ba có thuật ngữ, ý một không; đổi thứ tự ô để ô đầu không dạy thuật ngữ thì là dựng lại.

#### group explore_jelly
label.en: See-through animals
label.vi: Con vật trong suốt
color: gi_dong
sentence.en: Some animals are see-through, like this jellyfish.
sentence.vi: Có những con vật trong suốt, như con sứa này.
fact.en: A jellyfish's body is almost all water.
fact.vi: Cơ thể sứa gần như toàn là nước.
> [CẦN KIỂM] Khoảng chín mươi lăm phần trăm. Nguồn (chưa mở): Smithsonian Ocean, "Jellyfish and comb jellies", https://ocean.si.edu/ocean-life/invertebrates/jellyfish-and-comb-jellies; Encyclopaedia Britannica, "Jellyfish".
image.brief: [ảnh] Một con sứa trong suốt bơi trong nước biển xanh, thấy rõ nền xanh xuyên qua thân, chụp dưới nước; không người, không bể có chữ. Từ khoá tìm ảnh (EN): transparent jellyfish blue water moon jelly
image.alt.en: A see-through jellyfish in blue water
image.alt.vi: Con sứa trong suốt trong làn nước xanh
examples.1.en: we can see the blue sea through it
examples.1.vi: ta thấy được biển xanh xuyên qua thân sứa
examples.2.en: being see-through helps it hide
examples.2.vi: trong suốt giúp sứa ẩn nấp
examples.3.en: some shrimps and fish are see-through too
examples.3.vi: vài loài tôm và cá cũng trong suốt

#### group explore_translucent
label.en: Translucent
label.vi: Trong mờ
color: vang_hoe
sentence.en: Light glows through thin petals, but shapes look blurry. They are translucent.
sentence.vi: Ánh sáng xuyên qua cánh hoa mỏng, nhưng hình trông nhoè. Cánh hoa là vật trong mờ.
fact.en: Thin petals glow when the sun shines behind them.
fact.vi: Cánh hoa mỏng sáng lên khi nắng chiếu từ phía sau.
> [CẦN KIỂM] Cánh hoa mỏng cho ánh sáng tán xạ đi qua. Nguồn (chưa mở): Royal Horticultural Society, "Flower structure"; Science Learning Hub, "Light and materials".
image.brief: [ảnh] Cánh hoa anh túc đỏ hay hoa sen hồng mỏng được nắng chiếu từ phía sau, sáng rực, thấy gân cánh, chụp ngược sáng; Mặt Trời không có trong khung; không người, không chữ. Lựa chọn `q3_petal` và từ `translucent` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): backlit poppy petals glowing translucent
image.alt.en: Thin red petals glowing with sun behind them
image.alt.vi: Cánh hoa đỏ mỏng sáng lên vì nắng chiếu sau lưng
examples.1.en: light glows through thin leaves and petals
examples.1.vi: ánh sáng xuyên qua lá và cánh hoa mỏng
examples.2.en: thick fog is like that: trees look blurry
examples.2.vi: sương mù dày cũng vậy: cây trông nhoè
> [CẦN KIỂM] So sánh mới (SK-158, K4): sương mù dày giống cánh hoa mỏng ở chỗ cho ánh sáng đi qua nhưng làm hình nhoè (sương là vô số giọt nước nhỏ làm ánh sáng toả đi, như bài *Sương, mây và giọt nước*). Chỗ khác thật: sương không phải vật rắn mỏng. "Sương mù là vật trong mờ" vẫn nằm trong mục "Còn mở" 3 của `_topic.md`. Nguồn (chưa mở): BBC Bitesize KS2 "Transparent, translucent and opaque"; UK Met Office, "How fog forms".
examples.3.en: we see light, but not clear shapes
examples.3.vi: ta thấy ánh sáng, nhưng không thấy rõ hình

#### group explore_opaque
label.en: Opaque
label.vi: Chắn sáng
color: nau_dat
sentence.en: A rock blocks all light. It is opaque.
sentence.vi: Hòn đá chặn hết ánh sáng. Hòn đá là vật chắn sáng.
fact.en: Cave walls are opaque, so deep caves stay dark.
fact.vi: Vách hang chắn sáng, nên hang sâu tối đen.
> SK-158 vòng 2: `fact` cũ "nước trong sâu cũng không cho ánh sáng qua" mâu thuẫn với ô Transparent (nước trong cho ánh sáng đi qua); thay bằng ý cùng ô, nối bài một (hang tối đen). Đá hang là đá, đã nằm trong ví dụ một.
image.brief: [ảnh, đã chọn 03/12] Một tảng đá tròn phủ địa y vàng nằm giữa cỏ khô dưới nắng, chụp ngang tầm; không người, không chữ khắc. Thẻ `q2_opaque` và từ `opaque` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): round boulder yellow lichen dry grass
image.alt.en: A round rock with yellow lichen in dry grass
image.alt.vi: Tảng đá tròn phủ địa y vàng giữa cỏ khô
examples.1.en: rocks, tree trunks and shells are opaque
examples.1.vi: đá, thân cây và vỏ ốc là vật chắn sáng
examples.2.en: white rocks block all the light, too
examples.2.vi: đá màu trắng cũng chặn hết ánh sáng
examples.3.en: light stops at them, like at a wall
examples.3.vi: ánh sáng dừng lại ở chúng, như dừng trước bức tường
> SK-158: ví dụ hai thay "no light comes out the other side" (lặp lại câu chính) bằng ý "màu không quyết định" (q6; K10). Ví dụ ba là so sánh bức tường (K4). Bỏ ví dụ "darkest shadows" vì bài 5 sẽ dạy bóng; q4 hỏi vệt tối nhất nên bé suy từ "chặn hết ánh sáng". [CẦN KIỂM] So sánh bức tường: vật chắn sáng giống bức tường với ánh sáng (cả hai không cho đi qua). Chỗ khác thật: ánh sáng bị chặn chứ không "đập vào" như bóng; ví dụ không nói chỗ ấy. Nguồn (chưa mở): BBC Bitesize KS2 "Transparent, translucent and opaque"; Science Learning Hub, "Light and materials".

### new_words
id: 23b12a2f-f398-4916-87a7-1946bdcb9b9b
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: transparent, translucent, opaque

## Chơi

> Ba giỏ (`sort_into_groups`): "Transparent" · "Trong suốt", "Translucent" · "Trong mờ", "Opaque" · "Chắn sáng". Sáu thẻ, hai mỗi giỏ, toàn ảnh chụp. Bậc 2 theo lộ trình: ba nhóm và thẻ gần ranh giới (cánh chuồn chuồn trong suốt nhưng có gân; sương mù là nước mà lại trong mờ).
> Ảnh giỏ: sứa (ô Học, trong suốt), sương mù thung lũng (mượn, trong mờ), hòn đá cuội (mượn, chắn sáng). Không dùng ảnh ba ô Học chính cho giỏ, để mỗi ảnh tối đa ba chỗ (ô Học, câu Quiz, từ vựng). Ảnh giỏ khác vật với mọi thẻ.

### tray
id: 770f43b1-737c-4350-b802-29864eade7d3
type: sort_into_groups
version: 1
prompt.en: How much light passes through each one?
prompt.vi: Mỗi thứ cho bao nhiêu ánh sáng đi qua?
messages.start.en: Ask: can I see clearly through it?
messages.start.vi: Em tự hỏi: mình có nhìn rõ qua nó không?
messages.done.en: Great! All light, some light, or no light.
messages.done.vi: Tuyệt! Qua hết, qua một phần, hay không qua chút nào.
> `prompt` bảy từ; `start` bảy từ; `done` tám từ. Chữ mới, **cần clip**.

#### group tray_transparent
label.en: Transparent
label.vi: Trong suốt
color: cham
image.brief: Dùng lại hình `explore_jelly`. Từ khoá tìm ảnh (EN): transparent jellyfish blue water moon jelly
image.alt.en: A see-through jellyfish in blue water
image.alt.vi: Con sứa trong suốt trong làn nước xanh

#### group tray_translucent
label.en: Translucent
label.vi: Trong mờ
color: vang_hoe
image.brief: Dùng lại hình `explore_fog` ở bài `nuoc-doi-dang/suong-may-va-giot-nuoc`. Từ khoá tìm ảnh (EN): fog filling valley below hills
image.alt.en: White fog filling a valley below hills
image.alt.vi: Sương mù trắng phủ kín thung lũng dưới chân đồi

#### group tray_opaque
label.en: Opaque
label.vi: Chắn sáng
color: nau_dat
image.brief: Dùng lại hình `w1_stone` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): smooth stone pebble
image.alt.en: A smooth stone
image.alt.vi: Hòn đá cuội

#### item tray_icicle
label.en: Clear icicle
label.vi: Cột băng trong
group: tray_transparent
feedback.en: Can you see the sky clearly through it?
feedback.vi: Em có nhìn rõ bầu trời qua nó không?
image.brief: [ảnh; chủ ảnh chuyển về bài này ở SK-168 B3, trước mượn `q3_ice` của bài `02`, nay bài 02 đổi lựa chọn nên khoá `02` `q3_ice` bỏ: designer chuyển file ảnh cột băng sang khoá `tray_icicle` ở đây; bài `05` `q3_ice` và `q3_ice` bài 04 trỏ về `tray_icicle`] Một cột băng trong suốt rủ xuống từ cành cây, nắng chiếu xuyên qua làm lấp lánh, nền trời xanh, chụp gần; không mái nhà, không người, không chữ. Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): clear icicle hanging from branch sunlight
image.alt.en: A clear icicle sparkling in the sun
image.alt.vi: Cột băng trong suốt lấp lánh dưới nắng

#### item tray_wing
label.en: Dragonfly wing
label.vi: Cánh chuồn chuồn
group: tray_transparent
feedback.en: Look past the thin lines. Is the leaf clear?
feedback.vi: Em nhìn qua các đường gân mảnh. Lá phía sau có rõ không?
image.brief: [ảnh] Một con chuồn chuồn đậu trên cành, cánh trong suốt, thấy rõ lá cây phía sau qua cánh, chụp gần; không tay, không chữ. Thẻ vuông 1:1. Hình câu q3 dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): dragonfly clear wings close up leaf behind
image.alt.en: A dragonfly with clear wings on a twig
image.alt.vi: Con chuồn chuồn cánh trong suốt đậu trên cành

#### item tray_leaf
label.en: Leaf in the sun
label.vi: Lá trong nắng
group: tray_translucent
feedback.en: Light glows through, but can you see shapes?
feedback.vi: Ánh sáng xuyên qua, nhưng em có thấy rõ hình không?
image.brief: Dùng lại hình `explore_recall` ở bài `cay-song-the-nao/la-lam-thuc-an-cho-cay`. Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): backlit green leaf veins sunlight
image.alt.en: A green leaf with its veins lit by the sun
image.alt.vi: Chiếc lá xanh có gân lá sáng lên dưới nắng

#### item tray_mist
label.en: Foggy forest
label.vi: Rừng sương mù
group: tray_translucent
feedback.en: Fog is water. Are the far trees clear?
feedback.vi: Sương mù là nước. Cây ở xa có rõ không?
image.brief: [ảnh] Một khu rừng thông trong sương mù dày, cây gần còn rõ, cây xa nhoè dần rồi mất, chụp ngang tầm; không người, không đường, không chữ. Khác ảnh `explore_fog` (thung lũng). Thẻ vuông 1:1. Lựa chọn `q3_fog` và từ `blurry` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): foggy pine forest trees fading into mist
image.alt.en: Trees fading into thick fog in a forest
image.alt.vi: Hàng cây nhoè dần trong sương mù dày

#### item tray_tortoise
label.en: Tortoise shell
label.vi: Mai rùa
group: tray_opaque
feedback.en: Can any light get through this hard shell?
feedback.vi: Có chút ánh sáng nào lọt qua mai cứng này không?
image.brief: [ảnh] Một con rùa cạn bò trên cỏ dưới nắng, thấy rõ mai dày có vân, chụp ngang tầm thấp; không tay người, không chữ. Thẻ vuông 1:1. Lựa chọn `q3_tortoise` dùng lại; bài 5 câu w1 mượn. Từ khoá tìm ảnh (EN): tortoise walking on grass shell sunlight
image.alt.en: A tortoise with a thick shell on the grass
image.alt.vi: Con rùa có mai dày trên bãi cỏ

#### item tray_trunk
label.en: Tree trunk
label.vi: Thân cây
group: tray_opaque
feedback.en: Can you see what is behind a thick trunk?
feedback.vi: Em có thấy gì phía sau một thân cây to không?
image.brief: [ảnh] Thân một cây cổ thụ to, vỏ sần, đứng giữa rừng, chụp ngang tầm; không người, không chữ khắc, không biển. Thẻ vuông 1:1. Lựa chọn `q1_trunk` dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): thick old tree trunk bark forest
image.alt.en: A thick old tree trunk in a forest
image.alt.vi: Thân cây cổ thụ to trong rừng
> `feedback` mọi thẻ tối đa mười từ, không gọi tên giỏ.

## Quiz

> Dựa trên ô (K10): q1 ô Transparent (nước trong, băng trong; hai bẫy là đá, thân cây ở ô Opaque); q2 ô Opaque (hòn đá); q3 ô Translucent (cánh hoa, sương mù dày; hai bẫy: băng trong ở ô Transparent, mai rùa ở ô Opaque); q4 ô Opaque (vỏ ốc) và ô Transparent, Translucent (hai bẫy); q5 ô Transparent (`fact` bùn làm nước đục) và ô Opaque; q6 ô Opaque (ví dụ hai, đá màu trắng).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Năm format: `single_choice` (q1, q4), `fill_blank_bank` (q2), `multi_choice` (q3, **hai** đáp án đúng), `true_false` (q5 Đúng, q6 Sai lời Na).
> Kiểu hình: q4 toàn giấy cắt; mọi câu khác toàn ảnh chụp.

### q1
id: 93427d51-49ce-4d74-8e51-d580a8a75a6b
format: single_choice
version: 2
dok: 1
prompt.en: Which one is transparent?
prompt.vi: Vật nào trong suốt?
image.brief: Dùng lại hình `explore_far_below` ở bài `dai-duong/bien-sau-toi-tam`. Từ khoá tìm ảnh (EN): sunlight fading deep blue ocean water
image.alt.en: Sunlight fading into deep blue water
image.alt.vi: Nắng nhạt dần trong làn nước xanh thẳm
hint.en: Which one can you see clearly through?
hint.vi: Em nhìn rõ được qua vật nào?
explanation_correct.en: Yes! We see the pebbles clearly through the water.
explanation_correct.vi: Đúng rồi! Ta thấy rõ sỏi qua làn nước.
explanation_wrong.en: The answer is clear water. Light passes right through.
explanation_wrong.vi: Đáp án là nước trong. Ánh sáng đi qua hết.
> DOK 1: nhận ra ví dụ của ô Học. Hình câu hỏi app ẩn.

#### option q1_clear
correct: true
label.en: stream water
label.vi: nước suối
image.brief: Dùng lại hình `explore_clear`. Từ khoá tìm ảnh (EN): crystal clear stream water pebbles bottom
image.alt.en: Clear stream water with pebbles on the bottom
image.alt.vi: Nước suối trong vắt, thấy sỏi dưới đáy

#### option q1_leaf
correct: false
feedback.en: Light glows through a leaf. But shapes look blurry.
feedback.vi: Ánh sáng xuyên qua lá. Nhưng nhìn qua thì hình bị nhoè.
label.en: a leaf in the sun
label.vi: chiếc lá trong nắng
image.brief: Dùng lại hình `explore_recall` ở bài `cay-song-the-nao/la-lam-thuc-an-cho-cay`. Từ khoá tìm ảnh (EN): backlit green leaf veins close up
image.alt.en: A green leaf with its veins lit by the sun
image.alt.vi: Chiếc lá xanh có gân lá sáng lên dưới nắng

#### option q1_trunk
correct: false
feedback.en: A trunk blocks all light. We cannot see through.
feedback.vi: Thân cây chặn hết ánh sáng. Ta không nhìn xuyên qua được.
label.en: a tree trunk
label.vi: thân cây
image.brief: Dùng lại hình `tray_trunk`. Từ khoá tìm ảnh (EN): thick old tree trunk bark forest
image.alt.en: A thick old tree trunk in a forest
image.alt.vi: Thân cây cổ thụ to trong rừng

### q2
id: 6448629a-2f66-4463-ae12-311cbc0a8946
format: fill_blank_bank
version: 2
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `tray_trunk`. Từ khoá tìm ảnh (EN): thick old tree trunk bark forest
image.alt.en: A thick old tree trunk in a forest
image.alt.vi: Thân cây cổ thụ to trong rừng
sentence.en: This tree trunk stops all the light. It is {1}.
sentence.vi: Thân cây này chặn hết ánh sáng. Nó là vật {1}.
answers: q2_opaque
hint.en: It blocks all the light. Which word means that?
hint.vi: Nó chặn hết ánh sáng. Từ nào có nghĩa đó?
explanation_correct.en: Yes! No light passes a trunk, so it is opaque.
explanation_correct.vi: Đúng rồi! Không chút ánh sáng nào qua thân cây, nên nó chắn sáng.
explanation_wrong.en: The answer is opaque. The trunk blocks all light.
explanation_wrong.vi: Đáp án là chắn sáng. Thân cây chặn hết ánh sáng.
> SK-194 (22/12): hai thẻ sai cũ (ướt, mềm) không nói về ánh sáng. Nay ba thẻ là ba từ mới của bài.

#### bank q2_opaque
label.en: opaque
label.vi: chắn sáng
image.brief: Dùng lại hình `explore_opaque`. Từ khoá tìm ảnh (EN): round boulder yellow lichen dry grass
image.alt.en: A round rock with yellow lichen in dry grass
image.alt.vi: Tảng đá tròn phủ địa y vàng giữa cỏ khô

#### bank q2_transparent
feedback.en: We see clearly through transparent things, like this jellyfish.
feedback.vi: Vật trong suốt thì nhìn xuyên qua được, như con sứa này.
label.en: transparent
label.vi: trong suốt
image.brief: Dùng lại hình `explore_jelly`. Từ khoá tìm ảnh (EN): transparent jellyfish blue water moon jelly
image.alt.en: A see-through jellyfish in blue water
image.alt.vi: Con sứa trong suốt trong làn nước xanh

#### bank q2_translucent
feedback.en: Some light glows through translucent things. Here, none does.
feedback.vi: Vật trong mờ cho một phần ánh sáng qua. Ở đây thì không.
label.en: translucent
label.vi: trong mờ
image.brief: Dùng lại hình `explore_sun` ở bài `cay-song-the-nao/la-lam-thuc-an-cho-cay`. Từ khoá tìm ảnh (EN): sunlight through green leaves canopy
image.alt.en: Green leaves glowing in bright sunlight
image.alt.vi: Lá xanh sáng lên dưới nắng

### q3
id: 9b9c4fd9-f8ed-4dd1-bd61-e1402b94b641
format: multi_choice
version: 2
dok: 2
prompt.en: Which let some light through, but look blurry?
prompt.vi: Thứ nào cho một phần ánh sáng qua, nhưng trông nhoè?
instruction.en: Pick the right answer or answers.
instruction.vi: Chọn đáp án đúng, có thể hơn một.
image.brief: Dùng lại hình `tray_wing`. Từ khoá tìm ảnh (EN): dragonfly clear wings close up leaf behind
image.alt.en: A dragonfly with clear wings on a twig
image.alt.vi: Con chuồn chuồn cánh trong suốt đậu trên cành
hint.en: Think of a leaf held up to the sun.
hint.vi: Em nghĩ tới chiếc lá giơ lên trước mặt trời.
explanation_correct.en: Yes! Petals and fog pass some light but blur shapes.
explanation_correct.vi: Đúng rồi! Cánh hoa và sương mù cho một phần ánh sáng qua nhưng làm hình nhoè.
explanation_wrong.en: Petals and fog are translucent. Clear ice is transparent.
explanation_wrong.vi: Cánh hoa và sương mù trong mờ. Băng trong thì trong suốt.
> DOK 2: áp ý chính hai, phân biệt với hai nhóm kia. **Hai đáp án đúng.** Hình câu hỏi app ẩn.

#### option q3_petal
correct: true
label.en: thin petals in the sun
label.vi: cánh hoa mỏng trong nắng
image.brief: Dùng lại hình `explore_translucent`. Từ khoá tìm ảnh (EN): backlit poppy petals glowing translucent
image.alt.en: Thin red petals glowing with sun behind them
image.alt.vi: Cánh hoa đỏ mỏng sáng lên vì nắng chiếu sau lưng

#### option q3_ice
correct: false
feedback.en: We see clearly through clear ice. It is transparent.
feedback.vi: Ta nhìn rõ qua băng trong. Băng trong là vật trong suốt.
label.en: a clear icicle
label.vi: cột băng trong
image.brief: Dùng lại hình `tray_icicle`. Từ khoá tìm ảnh (EN): clear icicle hanging from branch sunlight
image.alt.en: A clear icicle sparkling in the sun
image.alt.vi: Cột băng trong suốt lấp lánh dưới nắng

#### option q3_fog
correct: true
label.en: thick fog
label.vi: sương mù dày
image.brief: Dùng lại hình `tray_mist`. Từ khoá tìm ảnh (EN): foggy pine forest trees fading into mist
image.alt.en: Trees fading into thick fog in a forest
image.alt.vi: Hàng cây nhoè dần trong sương mù dày

#### option q3_tortoise
correct: false
feedback.en: No light gets through a shell. It is opaque.
feedback.vi: Không chút ánh sáng nào qua được mai rùa. Mai rùa chắn sáng.
label.en: a tortoise shell
label.vi: mai rùa
image.brief: Dùng lại hình `tray_tortoise`. Từ khoá tìm ảnh (EN): tortoise walking on grass shell sunlight
image.alt.en: A tortoise with a thick shell on the grass
image.alt.vi: Con rùa có mai dày trên bãi cỏ

### q4
id: 9f9bbb4c-9bd6-4d67-a189-d92adeffba94
format: single_choice
version: 1
dok: 2
prompt.en: The Sun shines on each one. Which leaves the darkest patch?
prompt.vi: Nắng chiếu vào từng thứ. Thứ nào để lại vệt tối nhất?
image.brief: [hình vẽ] Giấy cắt style E (SK-096), khung 4:3: Mặt Trời ở góc trên, một dải giấy mảnh vàng hoe thẳng chiếu xuống một nền đất phẳng màu nâu nhạt; nền trống, chưa có vật. Không chữ, không mũi tên, không số.
image.alt.en: The Sun shining down on flat, empty ground
image.alt.vi: Mặt Trời chiếu xuống nền đất phẳng, trống
hint.en: Which one stops the Sun's light best?
hint.vi: Thứ nào chặn ánh nắng tốt nhất?
explanation_correct.en: Yes! The opaque shell blocks all the light.
explanation_correct.vi: Đúng rồi! Vỏ ốc là vật chắn sáng, chặn hết ánh sáng.
explanation_wrong.en: The shell. It is opaque, so its patch is darkest.
explanation_wrong.vi: Vỏ ốc. Vỏ ốc chắn sáng, nên vệt tối nhất.
> DOK 2: nối ba nhóm với lượng ánh sáng xuống đất (mở đường cho bài 5). Câu EN hai câu, sáu và năm từ. Ba lựa chọn giấy cắt cùng cảnh, mỗi hình có một vật nằm trên đường nắng và vệt dưới đất **chưa vẽ** (bé suy ra, không nhìn đáp án). Không đèn pin (đèn pin chỉ ở bài 5).

#### option q4_ice
correct: false
feedback.en: Clear ice lets light through. The ground stays bright.
feedback.vi: Băng trong cho ánh sáng qua. Mặt đất vẫn sáng.
label.en: a clear ice cube
label.vi: viên băng trong
image.brief: [hình vẽ] Giấy cắt style E (SK-096), cùng cảnh câu q4, khung 4:3: một viên băng trong (giấy xanh rất nhạt, hơi trong) lơ lửng giữa Mặt Trời và mặt đất trên dải nắng; không vẽ vệt dưới đất. Không chữ, không mũi tên, không số.
image.alt.en: A clear piece of ice in the sunbeam
image.alt.vi: Miếng băng trong nằm trên đường nắng

#### option q4_leaf
correct: false
feedback.en: Some light glows through a leaf. The patch is dim.
feedback.vi: Một phần ánh sáng xuyên qua lá. Vệt chỉ hơi tối.
label.en: a thin leaf
label.vi: chiếc lá mỏng
image.brief: [hình vẽ] Giấy cắt style E (SK-096), cùng cảnh câu q4, khung 4:3: một chiếc lá xanh mỏng lơ lửng trên dải nắng; không vẽ vệt dưới đất. Không chữ, không mũi tên, không số.
image.alt.en: A thin green leaf in the sunbeam
image.alt.vi: Chiếc lá xanh mỏng nằm trên đường nắng

#### option q4_shell
correct: true
label.en: a thick shell
label.vi: vỏ ốc dày
image.brief: [hình vẽ] Giấy cắt style E (SK-096), cùng cảnh câu q4, khung 4:3: một vỏ ốc nâu dày lơ lửng trên dải nắng; không vẽ vệt dưới đất. Không chữ, không mũi tên, không số.
image.alt.en: A thick brown shell in the sunbeam
image.alt.vi: Vỏ ốc nâu dày nằm trên đường nắng

### q5
id: 79d7b9e3-c2a3-4712-ad7e-2203c167eb9b
format: true_false
version: 1
dok: 2
prompt.en: Muddy water blocks more light than clear water.
prompt.vi: Nước đục chặn nhiều ánh sáng hơn nước trong.
image.brief: [ảnh] Một con sông nước đục màu nâu phù sa chảy qua rừng, không thấy đáy, chụp ngang tầm; không người, không thuyền, không chữ. Từ khoá tìm ảnh (EN): muddy brown river jungle
image.alt.en: A muddy brown river flowing through a forest
image.alt.vi: Con sông nước nâu đục chảy qua rừng
answer: true
hint.en: Think of mud turning clear water brown.
hint.vi: Em nghĩ tới bùn làm nước trong thành nước nâu.
explanation_correct.en: Yes! Mud blocks light, so we cannot see the bottom.
explanation_correct.vi: Đúng rồi! Bùn chặn ánh sáng, nên ta không thấy đáy.
explanation_wrong.en: It is true. Mud in water blocks light.
explanation_wrong.vi: Câu này đúng. Bùn trong nước chặn ánh sáng.
feedback_false.en: Compare it with the clear stream. Which shows pebbles?
feedback_false.vi: Em so với dòng suối trong. Chỗ nào thấy được sỏi?
> DOK 2: so sánh hai vật cùng là nước (trong suốt và gần như chắn sáng).

### q6
id: c44a298f-ee83-4978-8733-4d6858bbcc21
format: true_false
version: 1
dok: 3
misconception: opaque_means_dark
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Chalk cliffs are white. So light passes right through them.
statement.vi: Vách đá phấn màu trắng. Vậy ánh sáng đi xuyên qua được.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Một dãy vách đá phấn trắng cao bên bờ biển xanh dưới nắng, chụp xa từ bãi biển hay trên đồi; không người, không ngọn hải đăng, không chữ. Từ khoá tìm ảnh (EN): white chalk cliffs coast sunny Seven Sisters
image.alt.en: Tall white chalk cliffs beside a blue sea
image.alt.vi: Vách đá phấn trắng cao bên biển xanh
hint.en: Can you see the sea through the cliff?
hint.vi: Em có thấy biển xuyên qua vách đá không?
explanation_correct.en: Opaque things block light, whatever their colour.
explanation_correct.vi: Vật chắn sáng chặn ánh sáng, dù nó màu gì.
explanation_wrong.en: Na mixed it up. White cliffs still block all light.
explanation_wrong.vi: Na nhầm rồi. Vách đá trắng vẫn chặn hết ánh sáng.
feedback_true.en: Think of the rock. Does colour change that?
feedback_true.vi: Em nghĩ tới tảng đá. Màu sắc có đổi điều đó không?
> DOK 3: tách hai ý "sáng màu" và "cho ánh sáng qua". Lời Na hai câu, bốn và sáu từ. `explanation_correct` đúng chữ `correction` của `opaque_means_dark`.

## Từ vựng

### transparent
id: 899ad1d0-b501-4f36-b800-557a57017dee
tier: core
term.en: transparent
term.vi: trong suốt
example.en: The stream water is transparent.
example.vi: Nước suối trong suốt.
image.brief: Dùng lại hình `explore_clear`. Từ khoá tìm ảnh (EN): crystal clear stream water pebbles bottom
image.alt.en: Clear stream water with pebbles on the bottom
image.alt.vi: Nước suối trong vắt, thấy sỏi dưới đáy

### translucent
id: fbeb1050-7d6b-4db5-97b3-8f93d68ac068
tier: core
term.en: translucent
term.vi: trong mờ
example.en: Thin petals are translucent in the sun.
example.vi: Cánh hoa mỏng trong mờ dưới nắng.
image.brief: Dùng lại hình `explore_translucent`. Từ khoá tìm ảnh (EN): backlit poppy petals glowing translucent
image.alt.en: Thin red petals glowing with sun behind them
image.alt.vi: Cánh hoa đỏ mỏng sáng lên vì nắng chiếu sau lưng

### opaque
id: f8ae5f74-a60e-4c55-b95b-7745bb9499a6
tier: core
term.en: opaque
term.vi: chắn sáng
example.en: The big rock is opaque.
example.vi: Tảng đá to là vật chắn sáng.
image.brief: Dùng lại hình `explore_opaque`. Từ khoá tìm ảnh (EN): round boulder yellow lichen dry grass
image.alt.en: A round rock with yellow lichen in dry grass
image.alt.vi: Tảng đá tròn phủ địa y vàng giữa cỏ khô

### blurry
id: 7eecb458-3f25-4c8b-8968-09df2861e3cd
tier: extra
term.en: blurry
term.vi: nhoè; mờ nhoè
example.en: The trees look blurry in the fog.
example.vi: Hàng cây trông nhoè trong sương mù.
image.brief: Dùng lại hình `tray_mist`. Từ khoá tìm ảnh (EN): foggy pine forest trees fading into mist
image.alt.en: Trees fading into thick fog in a forest
image.alt.vi: Hàng cây nhoè dần trong sương mù dày

## Thưởng

### glass_frog_card
id: 7f66df64-10bb-4ae7-a4d1-dd81b6be0aef
set: light_colour
rarity: common
name.en: Glass frog
name.vi: Ếch thuỷ tinh
tag.en: See-through belly
tag.vi: Bụng trong suốt
fact.en: From below, you can see a glass frog's heart beat.
fact.vi: Nhìn từ dưới lên, em thấy được tim ếch thuỷ tinh đang đập.
image.brief: [ảnh] Một con ếch thuỷ tinh xanh nhạt đậu trên mặt dưới của chiếc lá, chụp từ dưới lên thấy bụng trong suốt và các cơ quan bên trong; không tay người, không chữ. Thẻ vuông. Từ khoá tìm ảnh (EN): glass frog transparent belly underside leaf Centrolenidae
image.alt.en: A glass frog with a see-through belly
image.alt.vi: Con ếch thuỷ tinh có bụng trong suốt
> [CẦN KIỂM] Ếch họ Centrolenidae ở Trung và Nam Mỹ; da bụng trong suốt, nhìn thấy tim. Nguồn (chưa mở): Smithsonian Magazine, "Glass frogs hide by storing blood in their livers" (2022); Encyclopaedia Britannica, "Glass frog". Không nhắc "thuỷ tinh" như đồ vật bé cầm; tên con vật thì giữ.

## Ghi chú cho hoạ sĩ

- **Hình giấy cắt style E (bốn):** hình câu q4 (Mặt Trời, dải nắng, nền đất trống) và ba lựa chọn `q4_ice`, `q4_leaf`, `q4_shell` cùng cảnh, mỗi hình một vật trên dải nắng; **không vẽ vệt dưới đất**. Không đèn pin (đã đổi khỏi danh sách cũ của `_topic.md`).
- **Ảnh mới cần tìm (mười hai):** ô Học `explore_clear`, `explore_jelly`, `explore_translucent`, `explore_opaque`; thẻ Chơi `tray_wing`, `tray_mist`, `tray_tortoise`, `tray_trunk`; hình câu q5 (sông đục), q6 (vách đá phấn); thẻ `glass_frog_card`.
- **Ảnh mượn:** `explore_beams` (bài 3), `explore_fog`, `explore_dew` (*Sương, mây và giọt nước*); `w1_sand` (*Cá voi và rùa biển đi xa*); `crystal` (*Vì sao nước biển mặn*; SK-168: trước mượn `q2_salty` bài 1; `tray_icicle` nay là ảnh của bài này, trước mượn `q3_ice` bài 2); `explore_recall` (*Lá làm thức ăn cho cây*, thẻ `tray_leaf`); `explore_far_below` (*Biển sâu tối tăm*); `w1_stone` (*Vì sao ta phải thở*); `arrange_soil` (*Nước đi trong thân cây*); `explore_moss` (*Rễ hút nước*).
- **Số chỗ dùng mỗi ảnh (tối đa ba):** `explore_clear` ba (ô Học, lựa chọn q1, từ); `explore_translucent` ba (ô Học, lựa chọn q3, từ); `explore_opaque` ba (ô Học, thẻ q2, từ); `explore_jelly` ba (ô Học, giỏ, hình câu q2 ẩn); `explore_fog` hai (hình câu w2 ẩn, giỏ); `w1_stone` hai (giỏ, lựa chọn q1); `tray_mist` ba (thẻ, q3, từ blurry); `tray_icicle` hai; `tray_tortoise` hai; `tray_trunk` hai; `tray_wing` hai.
- **Đúng khoa học:** chuồn chuồn có cánh trong suốt thật (không phải cánh màu); vách đá phấn không có hang thủng ánh sáng; ếch thuỷ tinh chụp từ dưới (thấy bụng).
- **Màu:** Học: Trong suốt `cham`, Con vật trong suốt `gi_dong`, Trong mờ `vang_hoe`, Chắn sáng `nau_dat`. Giỏ: Trong suốt `cham`, Trong mờ `vang_hoe`, Chắn sáng `nau_dat`.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm, có `fact`), `word_list` (transparent, translucent, opaque).
  - Chơi: `sort_into_groups` (`tray`), **ba** giỏ, sáu thẻ (hai mỗi giỏ). `thinking_tool: cluster`.
  - Khởi động: w1 `true_false` Đúng (trỏ bài 3), w2 `single_choice`.
  - Quiz: `single_choice` (q1, q4, ba lựa chọn), `fill_blank_bank` (q2), `multi_choice` (q3, bốn lựa chọn, **hai** đúng), `true_false` (q5 Đúng; q6 Sai, `speaker: na`, `misconception: opaque_means_dark`). DOK 1, 1, 2, 2, 2, 3.
- **Màn Chơi, ví dụ để kiểm:** đặt Rừng sương mù vào "Transparent" → Kiểm tra → thẻ về kho, in `feedback` "Fog is water. Are the far trees clear?"; đặt lại đúng → `done`.
- **Giọng đọc:** nghe thử VI "trong mờ", "chắn sáng", "nhoè", "đá phấn", "phù sa"; EN "transparent", "translucent", "opaque" (ba từ khó, cần clip rõ).
- **Từ EN có thể ngoài Starters/Movers:** transparent, translucent, opaque, blurry, jellyfish, dragonfly, tortoise, chalk, cliff, icicle.
