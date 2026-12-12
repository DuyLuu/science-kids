---
id: 544810db-3b27-4dbf-bf7a-fab6a40d61ae
topic: anh-sang-bong-va-cau-vong
slug: nguon-sang-trong-tu-nhien
order: 2
stage: core
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Natural light sources
vi: Nguồn sáng trong tự nhiên: Mặt Trời, tia sét, đom đóm
> Khớp từng chữ danh mục (`content/syllabus.json`, key `introduction-to-light-and-shadows`, bài 2).

## Mục tiêu
en: I can name natural things that make light.
vi: Em kể được những thứ trong tự nhiên tự phát ra ánh sáng.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-096, ngày 03/12/2026. Mọi dòng `id:` để trống.
> Lesson Oak *light-sources* (chỉ lấy mục tiêu). Bài chỉ dùng nguồn sáng tự nhiên (G1–G5: không đèn, không nến, không lửa, không dụng cụ).
> Phân biệt hai nhóm: tự phát sáng (nguồn sáng) và chỉ hắt ánh sáng lại. Không dạy vì sao vật nóng phát sáng, không dạy phát quang sinh học bằng hoá học.

## Ý chính
1.en: The Sun makes its own light.
1.vi: Mặt Trời tự phát ra ánh sáng.
2.en: Lightning, fireflies and some sea animals make light, too.
2.vi: Tia sét, đom đóm và vài con vật biển cũng phát ra ánh sáng.
3.en: Many bright things only bounce light, like water and snow.
3.vi: Nhiều thứ sáng lấp lánh chỉ hắt ánh sáng lại, như nước và tuyết.
> Từ cụ thể (Mặt Trời) tới nhiều ví dụ, rồi tới ranh giới khó (thứ sáng nhưng không phải nguồn sáng). Sáu; chín; mười từ.
> [CẦN KIỂM] Nguồn sáng tự nhiên gồm Mặt Trời và các ngôi sao, tia sét, dung nham, sinh vật phát quang; Mặt Trăng, nước, tuyết chỉ phản xạ. Nguồn: BBC Bitesize KS2 "Light sources"; Science Learning Hub, "Bioluminescence".
> K1–K16 (SK-158, 10/12): bậc viết lại chữ có sửa Học (trước trượt: K1 ô đầu mở bằng định nghĩa "A light source makes its own light" (máy báo `rubric_lead_sentence` 02:158), K3/K8 ý chính một dạng "X là <thuật ngữ>", K5 không câu trục, ô cuối không nói cách phân biệt, K10 q3 đáp án "glowing waves" chỉ có ở từ vựng và q4 lựa chọn sai "rainbow", "sunbeams" chưa có ở ô Học, K4 "hắt lại" chưa có so sánh, K13 q1, q3, q5 giải thích không có lý do) → sau 0/16. K14 = 1 (light source; `lava`, `sparkle`, `glow` là từ thường hay đã học ở bài trước theo máy). Tự soát K3, K5, K8, K10, K13 đạt. Câu chính ≤ 10 từ (dài nhất 10, ý chính ba); ví dụ ≤ 9 từ; ≤ 3 ví dụ mỗi ô. Câu chính ô Bounced giữ nguyên chữ cho *Âm thanh* (`02:217`).

## Khởi động

> Ba câu, DOK một, hai format (w1, w3 `true_false`; w2 `single_choice`). Bài này là bài thứ bảy mươi tám của Discoverer.
> - w1 ôn *Cần ánh sáng để nhìn thấy* (hôm trước): tối đen thì không thấy gì.
> - w2 ôn *Thí nghiệm: cây thiếu một thứ thì sao?* (bảy bài trước): cây đậu trong hộp tối. Toàn giấy cắt (khớp kiểu hình của bài gốc).
> - w3 ôn *Mặt Trăng tròn khuyết* (ba mươi bảy bài trước, rất xa): Mặt Trăng không tự phát sáng. Mở đường cho ý chính ba.

### w1
id: 8c87e576-73ce-4d86-843c-128f08bbb9bd
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: anh-sang-bong-va-cau-vong/can-anh-sang-de-nhin-thay
prompt.en: In total darkness, no eyes can see.
prompt.vi: Trong bóng tối hoàn toàn, không mắt nào nhìn thấy được.
image.brief: Dùng lại hình `explore_dark` ở bài `anh-sang-bong-va-cau-vong/can-anh-sang-de-nhin-thay`. Từ khoá tìm ảnh (EN): blind cave fish Astyanax mexicanus no eyes
image.alt.en: A pale cave fish with no eyes
image.alt.vi: Con cá hang màu nhạt, không có mắt
answer: true
hint.en: Remember the deep cave. Could even owls see?
hint.vi: Em nhớ hang sâu. Đến cú có thấy được không?
explanation_correct.en: Yes! Eyes always need some light.
explanation_correct.vi: Đúng rồi! Mắt luôn cần có chút ánh sáng.
explanation_wrong.en: It is true. With no light, nobody can see.
explanation_wrong.vi: Câu này đúng. Không có ánh sáng thì không ai nhìn thấy.
feedback_false.en: Think of the cave. Is there any light?
feedback_false.vi: Em nghĩ tới hang sâu. Ở đó có chút ánh sáng nào không?

### w2
id: 38ff41a6-40b5-4735-ad8f-36906e3e7f83
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-song-the-nao/thi-nghiem-cay-thieu-mot-thu-thi-sao
prompt.en: Which bean plant grew in the dark box?
prompt.vi: Cây đậu nào đã lớn trong hộp tối?
image.brief: Dùng lại hình `explore_fair` ở bài `cay-song-the-nao/thi-nghiem-cay-thieu-mot-thu-thi-sao` (giấy cắt).
image.alt.en: Two matching bean plants, one in a dark box
image.alt.vi: Hai cây đậu giống nhau, một cây trong hộp tối
hint.en: Plants with no light lose their green colour.
hint.vi: Cây thiếu ánh sáng sẽ mất màu xanh.
explanation_correct.en: Yes! With no light, it grew pale and thin.
explanation_correct.vi: Đúng rồi! Thiếu ánh sáng, cây mọc vàng nhợt và gầy.
explanation_wrong.en: The pale, thin plant grew in the dark.
explanation_wrong.vi: Cây vàng nhợt, gầy là cây lớn trong hộp tối.
> Ôn ý chính của bài thí nghiệm: thiếu ánh sáng thì cây yếu. Ba hình giấy cắt mượn, `alt` chép đúng chỗ gốc. Hình câu hỏi app ẩn.

#### option w2_dark
correct: true
label.en: the pale, thin plant
label.vi: cây vàng nhợt, gầy
image.brief: Dùng lại hình `arrange_dark` ở bài `cay-song-the-nao/thi-nghiem-cay-thieu-mot-thu-thi-sao` (giấy cắt).
image.alt.en: A pale yellow bean plant, tall and thin
image.alt.vi: Cây đậu vàng nhợt, cao và gầy

#### option w2_sun
correct: false
feedback.en: This plant got lots of sunlight.
feedback.vi: Cây này được nhiều ánh nắng.
label.en: the bushy, dark green plant
label.vi: cây xanh đậm, lá rậm
image.brief: Dùng lại hình `arrange_sun` ở bài `cay-song-the-nao/thi-nghiem-cay-thieu-mot-thu-thi-sao` (giấy cắt).
image.alt.en: A bushy, dark green bean plant
image.alt.vi: Cây đậu xanh đậm, lá rậm

#### option w2_window
correct: false
feedback.en: This plant still got some light.
feedback.vi: Cây này vẫn có chút ánh sáng.
label.en: the green plant
label.vi: cây xanh, lá vừa
image.brief: Dùng lại hình `arrange_window` ở bài `cay-song-the-nao/thi-nghiem-cay-thieu-mot-thu-thi-sao` (giấy cắt).
image.alt.en: A green bean plant with medium leaves
image.alt.vi: Cây đậu xanh, lá vừa

### w3
id: 4768aa24-5f78-403c-be49-d528f9be7660
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi/mat-trang-trang-tron-trang-khuyet
prompt.en: The Moon makes its own light.
prompt.vi: Mặt Trăng tự phát ra ánh sáng.
image.brief: Dùng lại hình `explore_sunlit` ở bài `he-mat-troi/mat-trang-trang-tron-trang-khuyet`. Từ khoá tìm ảnh (EN): half moon first quarter night sky
image.alt.en: Half of the Moon, bright on one side
image.alt.vi: Nửa vầng trăng sáng một bên
answer: false
hint.en: Which side of the Moon is lit?
hint.vi: Phía nào của Mặt Trăng được chiếu sáng?
explanation_correct.en: Yes! The Moon shines with light from the Sun.
explanation_correct.vi: Đúng rồi! Mặt Trăng sáng nhờ ánh sáng của Mặt Trời.
explanation_wrong.en: It is not true. Sunlight lights up the Moon.
explanation_wrong.vi: Câu này chưa đúng. Ánh nắng chiếu sáng Mặt Trăng.
feedback_true.en: Look: only the side facing the Sun is bright.
feedback_true.vi: Em nhìn xem: chỉ phía quay về Mặt Trời là sáng.
> Đáp án Sai (khác w1). Mở đường cho ý chính ba (thứ sáng chưa chắc là nguồn sáng).

## Học

> Câu hỏi trục: How can we tell if something makes its own light? · Làm sao biết một thứ có tự phát ra ánh sáng hay không?

> SK-158: ô The Sun: câu chính và ý chính một còn "The Sun makes its own light." (tên "nguồn sáng" chuyển xuống ví dụ hai, sau phần tả). Ô Living lights bỏ ví dụ "sứa và cá biển sâu" thay bằng "nấm và sóng biển" (q3 hỏi nấm, sóng nên ô phải nói; q5 dựa vào câu chính "some sea animals"), ví dụ ba là câu hỏi dẫn sang ô cuối. Ô cuối Bounced trả lời trục bằng phép thử "trong bóng tối nó còn sáng không?" và có so sánh quả bóng. Ô Sun: ví dụ một nói tia nắng, cầu vồng cần Mặt Trời (q4 dùng làm lựa chọn sai). Không đổi thứ tự hay số ô; ghép ý chính vẫn [1,3,4] → ios-dev: dòng `QuizWaveOneTests` không đổi.
> Bốn ô, từ nguồn sáng lớn nhất tới thứ chỉ hắt lại.
> - Mặt Trời (ý chính một): Mặt Trời lặn trên biển.
> - Tia sét (ví dụ thêm).
> - Ánh sáng sống (ý chính hai): đom đóm trong rừng đêm.
> - Ánh sáng hắt lại (ý chính ba): nắng lấp lánh trên mặt biển.
> Ghép ý chính với ô: ý một ghép ô The Sun; ý hai ghép ô Living lights; ý ba ghép ô Bounced light (đều nguyên câu). Nhờ dev chạy `validate --key-points`.
> An toàn: ví dụ ô Mặt Trời dặn "never look straight at the Sun"; ảnh Mặt Trời là lúc lặn, mờ qua mây.

### explore
id: af3f74e9-75c1-4d7e-b2c7-46203b386e44
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_sun
label.en: The Sun
label.vi: Mặt Trời
color: vang_hoe
sentence.en: The Sun makes its own light.
sentence.vi: Mặt Trời tự phát ra ánh sáng.
fact.en: Sunlight takes about eight minutes to reach Earth.
fact.vi: Ánh nắng đi khoảng tám phút mới tới Trái Đất.
> [CẦN KIỂM] Khoảng tám phút hai mươi giây. Nguồn (chưa mở): NASA Science, "Sun: facts", https://science.nasa.gov/sun/facts/; Encyclopaedia Britannica, "Sun", https://www.britannica.com/place/Sun.
image.brief: [ảnh] Mặt Trời lặn sát mặt biển, đĩa Mặt Trời cam mờ sau lớp mây mỏng, trời cam hồng, chụp ngang; không người, không thuyền, không chữ. Nhóm `tray_own` và từ `light source` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): sunset over the sea orange sky
image.alt.en: The orange Sun setting over the sea
image.alt.vi: Mặt Trời màu cam lặn trên biển
examples.1.en: sunbeams and rainbows need the Sun
examples.1.vi: tia nắng và cầu vồng đều cần Mặt Trời
examples.2.en: the Sun and far stars are light sources
examples.2.vi: Mặt Trời và các ngôi sao xa là những nguồn sáng
examples.3.en: never look straight at the Sun
examples.3.vi: không bao giờ nhìn thẳng vào Mặt Trời
> Ví dụ hai nối *Hệ Mặt Trời* bài 3 (Mặt Trời là ngôi sao gần ta nhất) và là chỗ đầu tiên gọi tên "nguồn sáng", sau khi câu chính đã tả "tự phát ra ánh sáng" (K1, K3: ô đầu hết thuật ngữ mới, máy báo `rubric_lead_sentence` 02:158 trước). Ý chính một và câu chính ô đầu rút còn một câu, vẫn khớp nguyên chữ.

#### group explore_lightning
label.en: Lightning
label.vi: Tia sét
color: cham
sentence.en: Lightning makes a huge, bright flash of light.
sentence.vi: Tia sét loé lên một vệt sáng rất to.
fact.en: Lightning is hotter than the surface of the Sun.
fact.vi: Tia sét còn nóng hơn cả bề mặt Mặt Trời.
> [CẦN KIỂM] Tia sét khoảng ba mươi nghìn độ, bề mặt Mặt Trời khoảng năm nghìn rưỡi độ. Nguồn (chưa mở): NOAA National Weather Service, "Lightning science", https://www.weather.gov/safety/lightning-science-overview; NASA Science, "Sun: facts".
image.brief: [ảnh] Một tia sét chẻ nhánh trên biển hay đồng trống lúc đêm, trời tím thẫm, chụp xa; không người, không nhà, không cột điện, không chữ. Lựa chọn `q1_lightning` dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): lightning bolt over sea at night
image.alt.en: A lightning bolt flashing over the sea at night
image.alt.vi: Tia sét loé sáng trên biển lúc đêm
examples.1.en: lightning flashes during big storms
examples.1.vi: tia sét loé lên trong những cơn giông lớn
examples.2.en: very hot lava glows like this, too
examples.2.vi: dung nham rất nóng cũng phát sáng như thế
examples.3.en: the flash lights up the whole sky
examples.3.vi: vệt sáng làm cả bầu trời sáng bừng

#### group explore_living
label.en: Living lights
label.vi: Ánh sáng sống
color: gi_dong
sentence.en: Lightning, fireflies and some sea animals make light, too.
sentence.vi: Tia sét, đom đóm và vài con vật biển cũng phát ra ánh sáng.
fact.en: Each kind of firefly flashes its own pattern.
fact.vi: Mỗi loài đom đóm nhấp nháy theo một kiểu riêng.
> [CẦN KIỂM] Đom đóm đực mỗi loài có nhịp nháy riêng để con cái nhận ra. Nguồn (chưa mở): Smithsonian Magazine, "Fireflies"; Encyclopaedia Britannica, "Firefly", https://www.britannica.com/animal/firefly.
image.brief: [ảnh] Rất nhiều đom đóm phát sáng vàng xanh giữa rừng cây lúc đêm, chụp phơi sáng lâu; không người, không đèn, không đường, không chữ. Khác thẻ `tray_firefly` (một con đom đóm chụp gần). Thẻ `q2_source` dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): fireflies glowing in forest at night long exposure
image.alt.en: Many fireflies glowing in a forest at night
image.alt.vi: Rất nhiều đom đóm phát sáng trong rừng đêm
examples.1.en: fireflies glow to find each other
examples.1.vi: đom đóm phát sáng để tìm nhau
examples.2.en: some mushrooms and sea waves glow at night
examples.2.vi: vài loài nấm và sóng biển phát sáng ban đêm
examples.3.en: but does every bright thing make light?
examples.3.vi: nhưng thứ nào sáng cũng tự phát ra ánh sáng sao?
> SK-158: ví dụ hai thay "sứa và cá biển sâu" (câu chính đã nói "some sea animals"; q5 nối *Biển sâu tối tăm* bằng chính ảnh của bài đó) bằng nấm và sóng biển để q3 đúng K10. Ví dụ ba là câu hỏi dẫn (K5) sang ô Bounced light. [CẦN KIỂM] Sóng biển phát sáng do sinh vật phù du phát quang khi bị khuấy động (đã có nguồn ở q3 `q3_waves`); câu không nói "do sinh vật nào".

#### group explore_bounced
label.en: Bounced light
label.vi: Ánh sáng hắt lại
color: do_son
sentence.en: Many bright things only bounce light, like water and snow.
sentence.vi: Nhiều thứ sáng lấp lánh chỉ hắt ánh sáng lại, như nước và tuyết.
fact.en: Fresh snow bounces back most of the sunlight.
fact.vi: Tuyết mới rơi hắt lại gần hết ánh nắng.
> [CẦN KIỂM] Tuyết mới có độ phản xạ khoảng tám mươi tới chín mươi phần trăm. Nguồn (chưa mở): NASA Earth Observatory, "Albedo"; National Snow and Ice Data Center, "Snow and climate", https://nsidc.org/learn/parts-cryosphere/snow.
image.brief: [ảnh, đã chọn 03/12] Bờ biển đá, nắng lấp lánh thành muôn đốm sáng trên mặt biển, Mặt Trời không có trong khung; không người, không thuyền, không chữ. Nhóm `tray_bounce` và từ `sparkle` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): sunlight sparkling on sea water glitter
image.alt.en: Sunlight sparkling on the sea by rocky cliffs
image.alt.vi: Ánh nắng lấp lánh trên mặt biển cạnh bờ đá
examples.1.en: the sea bounces sunlight, like a ball
examples.1.vi: mặt biển hắt ánh nắng lại, như quả bóng nảy ra
examples.2.en: the Moon bounces sunlight down to us
examples.2.vi: Mặt Trăng hắt ánh nắng xuống chỗ ta
examples.3.en: ask: would it still shine in the dark?
examples.3.vi: em hỏi: trong bóng tối nó còn sáng không?
> [CẦN KIỂM] So sánh mới (SK-158, K4): mặt biển, tuyết hắt ánh nắng lại giống quả bóng nảy khỏi bức tường (như bài một). Chỗ khác thật: ánh sáng hắt đi mọi hướng; ví dụ không nói chỗ ấy. Ví dụ ba là phép thử cho câu trục, trùng lời nhắn `start` của Chơi và gợi ý q6. Nguồn (chưa mở): Institute of Physics, "Light sources and reflection"; BBC Bitesize KS2 "Light sources".

### new_words
id: cd89ef2b-ff9b-4f8e-ba29-0aef0256ed6e
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: light_source, glow, sparkle

## Chơi

> Xếp vào hai giỏ (`sort_into_groups`): "Makes light" · "Tự phát sáng" và "Bounces light" · "Hắt ánh sáng". Sáu thẻ, ba và ba, toàn ảnh chụp. Bậc 1 theo lộ trình: một tiêu chí, có ô Học làm mẫu cho từng giỏ.
> Trò chơi dùng ngay ý chính hai và ba. Thẻ khó nằm ở ranh giới: con bọ cánh cứng óng ánh và đỉnh núi tuyết rất sáng nhưng không tự phát sáng.
> Ảnh giỏ là ảnh ô Học; ảnh thẻ khác ô Học (luật ảnh 11).

### tray
id: 0f223b38-3e4c-402d-a191-ebbda574ccb6
type: sort_into_groups
version: 1
prompt.en: Does it make light, or bounce light?
prompt.vi: Thứ này tự phát sáng hay hắt ánh sáng lại?
messages.start.en: Ask: would it shine in total darkness?
messages.start.vi: Em tự hỏi: trong bóng tối đen, nó có sáng không?
messages.done.en: Great! Light sources shine even in the dark.
messages.done.vi: Tuyệt! Nguồn sáng vẫn sáng cả trong bóng tối.
> `prompt` bảy từ; `start` bảy từ; `done` tám từ. Chữ mới, **cần clip**.

#### group tray_own
label.en: Makes light
label.vi: Tự phát sáng
color: vang_hoe
image.brief: Dùng lại hình `explore_sun`. Từ khoá tìm ảnh (EN): sunset over the sea orange sky
image.alt.en: The orange Sun setting over the sea
image.alt.vi: Mặt Trời màu cam lặn trên biển

#### group tray_bounce
label.en: Bounces light
label.vi: Hắt ánh sáng
color: do_son
image.brief: Dùng lại hình `explore_bounced`. Từ khoá tìm ảnh (EN): sunlight sparkling on sea water glitter
image.alt.en: Sunlight sparkling on the sea by rocky cliffs
image.alt.vi: Ánh nắng lấp lánh trên mặt biển cạnh bờ đá

#### item tray_firefly
label.en: Firefly
label.vi: Đom đóm
group: tray_own
feedback.en: Its light comes from its own body.
feedback.vi: Ánh sáng đến từ chính cơ thể nó.
image.brief: [ảnh, đã chọn 03/12] Một con đom đóm đậu trên đá, bụng phát sáng vàng, chụp gần lúc trời tối mờ (ảnh hơi nhoè); không tay người, không lọ, không chữ. Thẻ vuông 1:1. Lựa chọn `q4_firefly` dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): firefly glowing on rock close up
image.alt.en: A firefly on a rock, its tail glowing
image.alt.vi: Con đom đóm đậu trên đá, đuôi phát sáng

#### item tray_lava
label.en: Hot lava
label.vi: Dung nham nóng
group: tray_own
feedback.en: Very hot rock glows by itself.
feedback.vi: Đá cực nóng tự phát sáng.
image.brief: [ảnh] Dòng dung nham đỏ cam chảy trên đá đen lúc chạng vạng, chụp xa; không người, không nhà, không chữ. Thẻ vuông 1:1. Từ `lava` dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): glowing lava flow Hawaii dusk
image.alt.en: Glowing orange lava flowing over black rock
image.alt.vi: Dung nham cam rực chảy trên đá đen

#### item tray_storm
label.en: Lightning storm
label.vi: Cơn giông có sét
group: tray_own
feedback.en: Would this flash shine on a dark night?
feedback.vi: Vệt sáng này có sáng trong đêm tối không?
image.brief: [ảnh] Vài tia sét toả xuống một đồng cỏ rộng lúc chạng vạng, mây giông đen, chụp xa; không người, không nhà, không cột điện, không chữ. Khác ảnh `explore_lightning` (một tia trên biển lúc đêm). Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): lightning storm over grassland dusk
image.alt.en: Lightning striking down over a wide grassland
image.alt.vi: Tia sét đánh xuống đồng cỏ rộng

#### item tray_beetle
label.en: Shiny beetle
label.vi: Bọ cánh cứng óng ánh
group: tray_bounce
feedback.en: Its shell is shiny. Would it shine in the dark?
feedback.vi: Vỏ nó óng ánh. Trong bóng tối nó có sáng không?
image.brief: [ảnh] Một con bọ cánh cứng xanh lục óng ánh như kim loại đậu trên lá dưới nắng, chụp gần; không tay người, không ghim tiêu bản, không chữ. Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): shiny metallic green beetle on leaf
image.alt.en: A shiny green beetle on a leaf in the sun
image.alt.vi: Con bọ cánh cứng xanh óng đậu trên lá dưới nắng

#### item tray_snow
label.en: Snowy mountain
label.vi: Núi tuyết
group: tray_bounce
feedback.en: Snow is bright in sun. What about at night?
feedback.vi: Tuyết sáng dưới nắng. Còn ban đêm thì sao?
image.brief: [ảnh] Một đỉnh núi phủ tuyết trắng sáng loá dưới nắng, trời xanh đậm, chụp xa; không người, không cáp treo, không chữ. Thẻ vuông 1:1. Hình câu q6 dùng lại (hai chỗ trong bài); *Nước đổi dạng* bài 7 thẻ Chơi `arrange_icy_peak` dùng lại (SK-117 lô 2, cắt bỏ người leo núi). Từ khoá tìm ảnh (EN): snowy mountain peak bright sunshine blue sky
image.alt.en: A snowy mountain peak shining in the sun
image.alt.vi: Đỉnh núi tuyết sáng loá dưới nắng

#### item tray_dew
label.en: Dewdrops
label.vi: Giọt sương
group: tray_bounce
feedback.en: Dew sparkles in the morning sun only.
feedback.vi: Sương chỉ lấp lánh dưới nắng sớm.
image.brief: Dùng lại hình `explore_dew` ở bài `nuoc-doi-dang/suong-may-va-giot-nuoc`. Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): dew drops spider web morning
image.alt.en: Shiny drops on a spider web
image.alt.vi: Những giọt nước lấp lánh trên mạng nhện
> `feedback` mọi thẻ tối đa mười từ, không gọi tên giỏ.

## Quiz

> Dựa trên ô (K10): q1 ô Lightning (đáp án), ô Bounced light (hai bẫy: Mặt Trăng, mặt hồ); q2 ô Living lights (đom đóm) và từ `light source` ở ô The Sun; q3 ô Living lights (nấm, sóng biển; ví dụ hai) và ô Bounced light (hai bẫy: tuyết, nước hắt ánh nắng); q4 ô Living lights (đom đóm) và ô The Sun (tia nắng, cầu vồng cần Mặt Trời); q5 ô Living lights ("some sea animals"); q6 ô Bounced light.
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Năm format: `single_choice` (q1, q4), `fill_blank_bank` (q2), `multi_choice` (q3, **hai** đáp án đúng), `true_false` (q5 Đúng, q6 Sai lời Na). Toàn ảnh chụp.
> Ảnh hiện trong lượt không lặp: w1 `explore_dark`, w2 bốn hình giấy cắt, w3 `explore_sunlit`; q1 `q1_cloud` (bài *Nhật thực*) và ba ảnh; q2 bốn ảnh; q3 năm ảnh mới; q4 bốn ảnh; q5 `explore_glow`; q6 `tray_snow`.

### q1
id: f41237b4-74ab-46dd-aede-702dab18fc3b
format: single_choice
version: 1
dok: 1
prompt.en: Which one makes its own light?
prompt.vi: Thứ nào tự phát ra ánh sáng?
image.brief: Dùng lại hình `q1_cloud` ở bài `he-mat-troi/nhat-thuc-va-nguyet-thuc`. Từ khoá tìm ảnh (EN): thick cloud sunlight edge silver lining
image.alt.en: A thick cloud with sunlight around its edge
image.alt.vi: Đám mây dày, nắng toả quanh mép mây
hint.en: Which one would shine on a dark night?
hint.vi: Thứ nào vẫn sáng trong đêm tối?
explanation_correct.en: Yes! A storm flash needs no Sun to shine.
explanation_correct.vi: Đúng rồi! Tia sét loé sáng mà không cần Mặt Trời.
explanation_wrong.en: The answer is lightning. It shines without the Sun.
explanation_wrong.vi: Đáp án là tia sét. Tia sét sáng mà không cần Mặt Trời.
> DOK 1: nhận ra một nguồn sáng của ô Học. Hai bẫy đều sáng mà không tự phát sáng. Hình câu hỏi app ẩn.

#### option q1_lightning
correct: true
label.en: lightning
label.vi: tia sét
image.brief: Dùng lại hình `explore_lightning`. Từ khoá tìm ảnh (EN): lightning bolt over sea at night
image.alt.en: A lightning bolt flashing over the sea at night
image.alt.vi: Tia sét loé sáng trên biển lúc đêm

#### option q1_moon
correct: false
feedback.en: The Moon only bounces light from the Sun.
feedback.vi: Mặt Trăng chỉ hắt lại ánh sáng của Mặt Trời.
label.en: the Moon
label.vi: Mặt Trăng
image.brief: Dùng lại hình `q1_moon` ở bài `he-mat-troi/trai-dat-quay-quanh-mat-troi-mot-nam`. Từ khoá tìm ảnh (EN): full moon sharp black sky NASA
image.alt.en: A bright full Moon in a black sky
image.alt.vi: Trăng tròn sáng trên nền trời đen

#### option q1_lake
correct: false
feedback.en: A lake only shines when light falls on it.
feedback.vi: Mặt hồ chỉ sáng khi có ánh sáng chiếu vào.
label.en: a still lake
label.vi: mặt hồ phẳng lặng
image.brief: Dùng lại hình `q1_water` ở bài `nuoc-doi-dang/khong-khi-o-quanh-ta` (trước SK-117 khoá `tray_still_lake`). Từ khoá tìm ảnh (EN): still lake reflection mirror calm
image.alt.en: A still lake like a mirror
image.alt.vi: Mặt hồ phẳng lặng như gương

### q2
id: 102a3f79-5c18-4331-b8a9-d2b42d6d81dc
format: fill_blank_bank
version: 2
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `tray_storm`. Từ khoá tìm ảnh (EN): lightning storm over grassland dusk
image.alt.en: Lightning striking down over a wide grassland
image.alt.vi: Tia sét đánh xuống đồng cỏ rộng
sentence.en: A firefly is a tiny {1} with wings.
sentence.vi: Đom đóm là một {1} nhỏ xíu có cánh.
answers: q2_source
hint.en: It makes its own light. What do we call that?
hint.vi: Nó tự phát ra ánh sáng. Ta gọi thứ đó là gì?
explanation_correct.en: Yes! A firefly makes its own light.
explanation_correct.vi: Đúng rồi! Đom đóm tự phát ra ánh sáng.
explanation_wrong.en: The answer is light source. It makes its own light.
explanation_wrong.vi: Đáp án là nguồn sáng. Đom đóm tự phát ra ánh sáng.
> Câu Từ mới (SK-047): ô trống là từ core `light source`. Ba thẻ cùng là danh từ, cùng ảnh chụp. Hình câu hỏi mượn thẻ Chơi `tray_storm` (app ẩn).

#### bank q2_source
label.en: light source
label.vi: nguồn sáng
image.brief: Dùng lại hình `explore_living`. Từ khoá tìm ảnh (EN): fireflies glowing in forest at night long exposure
image.alt.en: Many fireflies glowing in a forest at night
image.alt.vi: Rất nhiều đom đóm phát sáng trong rừng đêm

#### bank q2_dewdrop
label.en: dewdrop
label.vi: giọt sương
feedback.en: A dewdrop sparkles, but it makes no light.
feedback.vi: Giọt sương lấp lánh nhưng không tự phát sáng.
image.brief: [ảnh] Một giọt sương tròn lớn đọng trên ngọn lá cỏ, chụp rất gần; không tay, không chữ. Khác `tray_dew` và `explore_dew` (mạng nhện đẫm sương). Từ khoá tìm ảnh (EN): single dewdrop on grass blade macro morning sun
image.alt.en: A big dewdrop on a blade of grass
image.alt.vi: Một giọt sương lớn trên ngọn cỏ

#### bank q2_moon
label.en: moon
label.vi: mặt trăng
feedback.en: The Moon bounces sunlight. It makes none.
feedback.vi: Mặt Trăng chỉ hắt ánh nắng, không tự phát sáng.
image.brief: Dùng lại hình `explore_shapes` ở bài `he-mat-troi/mat-trang-trang-tron-trang-khuyet` (trăng khuyết lúc hoàng hôn). Khác `q1_moon` (trăng tròn, q1 cùng bài) và `explore_sunlit` (nửa trăng, hình câu w3). Từ khoá tìm ảnh (EN): crescent moon sunset
image.alt.en: A crescent moon at sunset
image.alt.vi: Trăng khuyết lúc hoàng hôn
> Thay hai thẻ "rock", "leaf" (SK-168 B2, K11): "a tiny rock/leaf with wings" là lỗ hổng, vì chưa từng được dạy là vật hắt sáng, và hòn đá, chiếc lá chưa nằm trong bài. Hai danh từ mới là vật hắt ánh sáng đã dạy ở bài (giọt sương: thẻ Chơi `tray_dew`; Mặt Trăng: ô Bounced light, q1), cùng loại với đáp án "light source", không dùng "beetle" (đom đóm là bọ cánh cứng nên câu sẽ đúng). Khoá cũ `q2_rock` (mượn `w1_stone` của `ho-hap`), `q2_leaf` (mượn `q1_leaves` của `cay-song-the-nao/re-hut-nuoc`) bỏ, không bài nào mượn lại. `version` 1 → 2.

### q3
id: c179dc06-1d62-4726-96db-fdd07b8ef378
format: multi_choice
version: 2
dok: 2
prompt.en: Which of these make their own light?
prompt.vi: Những thứ nào tự phát ra ánh sáng?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng
image.brief: [ảnh] Một khu rừng ẩm lúc tối, nền lá mục có vài đốm sáng xanh nhạt mờ mờ, chụp thấp; không người, không đèn, không chữ. Khác ảnh lựa chọn `q3_mushroom` (nấm phát sáng chụp gần). Từ khoá tìm ảnh (EN): dark rainforest floor night
image.alt.en: A dark, damp forest floor at night
image.alt.vi: Nền rừng ẩm và tối lúc đêm
hint.en: Would it still shine on a moonless night?
hint.vi: Trong đêm không trăng nó có còn sáng không?
explanation_correct.en: Yes! They glow with no Sun, so they make light.
explanation_correct.vi: Đúng rồi! Chúng sáng mà không cần Mặt Trời, nên chúng tự tạo ra ánh sáng.
explanation_wrong.en: The mushrooms and the waves glow. The others bounce light.
explanation_wrong.vi: Nấm và sóng tự phát sáng. Hai thứ kia chỉ hắt ánh sáng.
> DOK 2: áp ý chính hai, ba vào ví dụ mới. **Hai đáp án đúng.** Hình câu hỏi app ẩn; khó tìm thì thay bằng ảnh rừng tối bất kỳ.

#### option q3_mushroom
correct: true
label.en: glowing mushrooms
label.vi: nấm phát sáng
image.brief: [ảnh] Một cụm nấm nhỏ phát sáng xanh lục trên khúc gỗ mục trong đêm, chụp gần; không tay, không đèn, không chữ. Từ khoá tìm ảnh (EN): bioluminescent mushrooms glowing green Mycena
image.alt.en: Little mushrooms glowing green on a log
image.alt.vi: Những cây nấm nhỏ phát sáng xanh trên khúc gỗ

#### option q3_beetle
correct: false
feedback.en: A shiny beetle bounces light. It makes none.
feedback.vi: Bọ cánh cứng óng ánh chỉ hắt ánh sáng lại.
label.en: a shiny beetle
label.vi: bọ cánh cứng óng ánh
image.brief: [ảnh, khác thẻ Chơi `tray_beetle`] Một con bọ cánh cứng xanh óng ánh, nhìn từ trên, nền trắng, chụp gần; không tay người, không ghim tiêu bản, không chữ. Khác ảnh `tray_beetle` (bọ xanh lục trên lá). Từ khoá tìm ảnh (EN): shiny jewel beetle white background close up
image.alt.en: A shiny green beetle
image.alt.vi: Con bọ cánh cứng xanh óng ánh
> Thay "a shiny seashell" (SK-168 B3, K11: vỏ ốc chưa dạy). Bọ cánh cứng óng ánh đã dạy ở thẻ Chơi `tray_beetle`.

#### option q3_waves
correct: true
label.en: glowing waves
label.vi: sóng phát sáng
image.brief: [ảnh] Sóng vỗ vào bờ cát ban đêm, bọt sóng phát sáng xanh lam vì sinh vật phù du phát quang, chụp ngang; không người, không đèn, không chữ. Từ `glow` dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): bioluminescent waves blue glowing beach night
image.alt.en: Waves glowing blue on a beach at night
image.alt.vi: Sóng phát sáng xanh lam trên bãi biển đêm
> Nối *Đại dương* bài 8 (sinh vật phù du). [CẦN KIỂM] Ánh sáng do tảo đơn bào phát quang khi bị khuấy động. Nguồn (chưa mở): NOAA Ocean Service, "What is bioluminescence?", https://oceanservice.noaa.gov/facts/bioluminescence.html; Smithsonian Ocean, "Bioluminescence".

#### option q3_mountain
correct: false
feedback.en: Snow shines in sun, but it makes no light.
feedback.vi: Tuyết sáng dưới nắng nhưng không tự phát sáng.
label.en: a snowy mountain
label.vi: núi tuyết
image.brief: [ảnh, khác thẻ `tray_snow` và hình câu q6] Dãy núi phủ tuyết trắng nhiều đỉnh, nhìn từ trên cao, chụp xa; không người, không cáp treo, không chữ. Khác `tray_snow` (một đỉnh núi tuyết). Từ khoá tìm ảnh (EN): snow covered mountain range aerial
image.alt.en: A range of snowy mountains
image.alt.vi: Dãy núi phủ tuyết
> Thay "a sparkling icicle" (SK-168 B3, K11: cột băng chưa dạy). Núi tuyết đã dạy ở thẻ Chơi `tray_snow` và ô Bounced light ("water and snow"). **Khoá cũ `q3.q3_ice` (cột băng) còn được bài 04 (`tray_icicle`) và bài 05 (`q3_ice`) mượn: đã sửa brief ở hai bài ấy, chủ ảnh cột băng chuyển sang `04` `tray_icicle`, bài 05 trỏ về `04`. Designer chuyển file ảnh sang khoá `tray_icicle` của bài 04 (hay giữ khoá cũ trong JSON tới khi `same_as` đổi), không để `same_as` chết.** `version` của q3: 1 → 2.

### q4
id: 983a51e8-a4f4-4a91-9703-8c5c97ca51d8
format: single_choice
version: 1
dok: 2
prompt.en: Which light could you see on a moonless night?
prompt.vi: Trong đêm không trăng, em có thể thấy ánh sáng nào?
image.brief: Dùng lại hình `arrange_starry` ở bài `anh-sang-bong-va-cau-vong/can-anh-sang-de-nhin-thay`. Từ khoá tìm ảnh (EN): starry night sky dark trees silhouette no moon
image.alt.en: Stars above dark trees on a moonless night
image.alt.vi: Sao trên hàng cây tối trong đêm không trăng
hint.en: Which one does not need the Sun?
hint.vi: Thứ nào không cần tới Mặt Trời?
explanation_correct.en: Yes! A firefly makes light, even at night.
explanation_correct.vi: Đúng rồi! Đom đóm tự phát sáng, cả ban đêm.
explanation_wrong.en: The firefly. Rainbows and sunbeams need the Sun.
explanation_wrong.vi: Đáp án là đom đóm. Cầu vồng và tia nắng cần Mặt Trời.
> DOK 2: áp ý chính một, hai vào tình huống mới (không có Mặt Trời).

#### option q4_firefly
correct: true
label.en: a firefly
label.vi: con đom đóm
image.brief: Dùng lại hình `tray_firefly`. Từ khoá tìm ảnh (EN): firefly glowing on rock close up
image.alt.en: A firefly on a rock, its tail glowing
image.alt.vi: Con đom đóm đậu trên đá, đuôi phát sáng

#### option q4_rainbow
correct: false
feedback.en: A rainbow needs sunlight. There is none at night.
feedback.vi: Cầu vồng cần ánh nắng. Ban đêm không có nắng.
label.en: a rainbow
label.vi: cầu vồng
image.brief: [ảnh, đã chọn 03/12] Một cầu vồng rõ trên đồi khô, trời xám, chụp xa; không người, không nhà, không đường, không chữ. Bài 8 có thể dùng lại. Từ khoá tìm ảnh (EN): rainbow over dry hills grey sky
image.alt.en: A rainbow over dry hills under a grey sky
image.alt.vi: Cầu vồng trên đồi khô dưới trời xám

#### option q4_sunbeams
correct: false
feedback.en: Sunbeams come from the Sun. It has set.
feedback.vi: Tia nắng đến từ Mặt Trời. Mặt Trời đã lặn rồi.
label.en: sunbeams
label.vi: tia nắng
image.brief: Dùng lại hình `tray_sunlight` ở bài `cay-song-the-nao/la-lam-thuc-an-cho-cay`. Từ khoá tìm ảnh (EN): sunbeams through clouds sky
image.alt.en: Sunbeams shining down through the clouds
image.alt.vi: Tia nắng chiếu xuống qua những đám mây

### q5
id: 698ea514-923b-4add-812e-b16ee13c5f57
format: true_false
version: 1
dok: 2
prompt.en: Deep sea animals can glow where sunlight never reaches.
prompt.vi: Con vật biển sâu có thể phát sáng ở nơi ánh nắng không bao giờ tới.
image.brief: Dùng lại hình `explore_glow` ở bài `dai-duong/bien-sau-toi-tam`. Từ khoá tìm ảnh (EN): deep sea bioluminescent animals glowing spots
image.alt.en: Deep sea animals with glowing spots in the dark
image.alt.vi: Con vật biển sâu có đốm sáng trong bóng tối
answer: true
hint.en: Does any sunlight reach that deep?
hint.vi: Ánh nắng có xuống tới chỗ sâu thế không?
explanation_correct.en: Yes! With no sunlight, the glow must be their own.
explanation_correct.vi: Đúng rồi! Không có ánh nắng, nên ánh sáng ấy phải là của chính chúng.
explanation_wrong.en: It is true. Their glow is their own light.
explanation_wrong.vi: Câu này đúng. Ánh sáng đó do chúng tự phát ra.
feedback_false.en: No sunlight is down there. Where does the glow come from?
feedback_false.vi: Dưới đó không có nắng. Ánh sáng ấy từ đâu ra?
> DOK 2: áp ý chính hai vào ảnh của bài cũ (*Biển sâu tối tăm*): ở đó không có nắng, nên ánh sáng phải do con vật tự phát ra.

### q6
id: b05de1a3-a721-476a-98cb-6fd3397f495d
format: true_false
version: 1
dok: 3
misconception: shiny_means_light_source
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Snow sparkles brightly in the sun. So snow makes light.
statement.vi: Tuyết lấp lánh dưới nắng. Vậy tuyết tự phát ra ánh sáng.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `tray_snow`. Từ khoá tìm ảnh (EN): snowy mountain peak bright sunshine blue sky
image.alt.en: A snowy mountain peak shining in the sun
image.alt.vi: Đỉnh núi tuyết sáng loá dưới nắng
hint.en: Would the snow shine on a moonless night?
hint.vi: Trong đêm không trăng tuyết có còn sáng không?
explanation_correct.en: Many bright things only bounce light from the Sun.
explanation_correct.vi: Nhiều thứ sáng chỉ hắt lại ánh sáng của Mặt Trời.
explanation_wrong.en: Na mixed it up. Snow bounces sunlight. It makes none.
explanation_wrong.vi: Na nhầm rồi. Tuyết hắt ánh nắng lại, không tự phát sáng.
feedback_true.en: Think of the sparkling sea at night. Does it sparkle?
feedback_true.vi: Em nghĩ tới mặt biển lấp lánh lúc đêm. Còn lấp lánh không?
> DOK 3: bắt lỗi "sáng nghĩa là nguồn sáng" bằng phép thử của Chơi (trong tối đen có sáng không). Lời Na hai câu, sáu và bốn từ; "in the sun" là manh mối cho bé. `explanation_correct` đúng chữ `correction`.

## Từ vựng

### light_source
id: a9266791-9ce7-454d-85d5-db00c6294703
tier: core
term.en: light source
term.vi: nguồn sáng
example.en: The Sun is our biggest light source.
example.vi: Mặt Trời là nguồn sáng lớn nhất của chúng ta.
image.brief: Dùng lại hình `explore_sun`. Từ khoá tìm ảnh (EN): sunset over the sea orange sky
image.alt.en: The orange Sun setting over the sea
image.alt.vi: Mặt Trời màu cam lặn trên biển

### glow
id: 7c06440f-23c3-4209-9568-33197c8636c4
tier: core
term.en: glow
term.vi: phát sáng dịu
example.en: The waves glow blue at night.
example.vi: Những con sóng phát sáng xanh lam lúc đêm.
image.brief: Dùng lại hình `q3_waves`. Từ khoá tìm ảnh (EN): bioluminescent waves blue glowing beach night
image.alt.en: Waves glowing blue on a beach at night
image.alt.vi: Sóng phát sáng xanh lam trên bãi biển đêm

### sparkle
id: 01132a6a-bb0d-47d7-a0de-80361ac60125
tier: core
term.en: sparkle
term.vi: lấp lánh
example.en: The sea sparkles in the sunshine.
example.vi: Mặt biển lấp lánh dưới nắng.
image.brief: Dùng lại hình `explore_bounced`. Từ khoá tìm ảnh (EN): sunlight sparkling on sea water glitter
image.alt.en: Sunlight sparkling on the sea by rocky cliffs
image.alt.vi: Ánh nắng lấp lánh trên mặt biển cạnh bờ đá

### lava
id: 1cbda8aa-0e6f-42f6-86aa-49d39240c240
tier: extra
term.en: lava
term.vi: dung nham
example.en: Hot lava glows red and orange.
example.vi: Dung nham nóng phát sáng màu đỏ cam.
image.brief: Dùng lại hình `tray_lava`. Từ khoá tìm ảnh (EN): glowing lava flow Hawaii dusk
image.alt.en: Glowing orange lava flowing over black rock
image.alt.vi: Dung nham cam rực chảy trên đá đen

## Thưởng

### glowworm_card
id: c6447fd7-5c74-496f-a2ba-eda2244ee5bf
set: light_colour
rarity: common
name.en: Glowworm
name.vi: Ấu trùng phát sáng
tag.en: Stars on a cave roof
tag.vi: Sao trên trần hang
fact.en: In some caves, glowworms make the roof look starry.
fact.vi: Trong vài hang động, ấu trùng phát sáng làm trần hang trông như trời sao.
image.brief: [ảnh] Trần một hang đá đầy những đốm sáng xanh lam li ti như bầu trời sao (hang ấu trùng phát sáng ở New Zealand hay Úc), có sợi tơ dính rủ xuống nếu thấy được, chụp phơi sáng; không người, không thuyền, không chữ. Thẻ vuông. Từ khoá tìm ảnh (EN): glowworm cave ceiling blue lights New Zealand
image.alt.en: Tiny blue lights covering a cave ceiling
image.alt.vi: Những đốm sáng xanh nhỏ phủ kín trần hang
> [CẦN KIỂM] Ấu trùng ruồi nấm Arachnocampa luminosa phát sáng để dụ côn trùng vào sợi tơ dính. Nguồn (chưa mở): Encyclopaedia Britannica, "Glowworm", https://www.britannica.com/animal/glowworm; Te Ara Encyclopedia of New Zealand, "Glow-worms". Không gọi "đom đóm" vì đây là ấu trùng ruồi nấm. [CẦN KIỂM] tên VI.

## Ghi chú cho hoạ sĩ

- **Hình giấy cắt:** không có hình mới; w2 mượn bốn hình giấy cắt của *Thí nghiệm: cây thiếu một thứ thì sao?*.
- **Ảnh mới cần tìm (mười bốn):** ô Học `explore_sun` (Mặt Trời lặn mờ trên biển), `explore_lightning`, `explore_living` (đom đóm phơi sáng), `explore_bounced` (nắng lấp lánh trên biển); thẻ Chơi `tray_firefly`, `tray_lava`, `tray_storm`, `tray_beetle`, `tray_snow`; hình câu q3 (rừng tối); lựa chọn `q3_mushroom`, `q3_beetle`, `q3_waves`, `q3_mountain`, `q4_rainbow` (SK-168 B3: `q3_beetle`, `q3_mountain` thay `q3_shell`, `q3_ice`); thẻ từ `q2_dewdrop`, `q2_moon` (SK-168 B2); thẻ `glowworm_card`.
- **Ảnh mượn:** `explore_dark`, `arrange_starry` (bài 1); bốn hình giấy cắt *Thí nghiệm: cây thiếu một thứ*; `explore_sunlit` (*Mặt Trăng tròn khuyết*); `q1_cloud` (*Nhật thực*; SK-117 lô 3, khoá cũ `tray_cloud_sun`); `q1_moon` (*Trái Đất quay quanh Mặt Trời*); `tray_still_lake` (*Không khí ở quanh ta*); `tray_sunlight` (*Lá làm thức ăn cho cây*); `explore_glow` (*Biển sâu tối tăm*); `explore_dew` (*Sương, mây và giọt nước*).
- **Số chỗ dùng mỗi ảnh (tối đa ba):** `explore_sun` ba (ô Học, giỏ, từ); `explore_bounced` ba (ô Học, giỏ, từ); `explore_living` hai (ô Học, thẻ `q2_source`); `explore_lightning` hai; `tray_firefly` hai (thẻ Chơi, lựa chọn q4); `tray_storm` hai (thẻ Chơi, hình câu q2 ẩn); `tray_snow` hai; `tray_lava` hai; `q3_waves` hai.
- **Ảnh khó:** đom đóm ảnh thật hợp giấy phép (nhiều ảnh phơi sáng ở Commons, tránh ảnh ghép); nấm phát sáng (Mycena, Panellus; chọn ảnh không chỉnh màu quá đà); sóng phát sáng (nhiều ảnh Maldives, California). Hang ấu trùng phát sáng: ưu tiên ảnh Commons hay của cơ quan bảo tồn.
- **An toàn:** ảnh Mặt Trời chỉ lúc lặn, mờ qua mây; không ảnh người nhìn Mặt Trời; không lửa trại, không nến.
- **Màu:** Học: Mặt Trời `vang_hoe`, Tia sét `cham`, Ánh sáng sống `gi_dong`, Ánh sáng hắt lại `do_son`. Giỏ: Tự phát sáng `vang_hoe`, Hắt ánh sáng `do_son`.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm, có `fact`), `word_list` (light_source, glow, sparkle).
  - Chơi: `sort_into_groups` (`tray`), hai giỏ, sáu thẻ (ba và ba). `thinking_tool: cluster`.
  - Khởi động: w1 `true_false` Đúng, w2 `single_choice` (giấy cắt), w3 `true_false` Sai. w1 trỏ bài 1 của chủ đề này (chạy `ids` cho bài 1 trước).
  - Quiz: `single_choice` (q1, q4, ba lựa chọn), `fill_blank_bank` (q2), `multi_choice` (q3, bốn lựa chọn, **hai** đúng), `true_false` (q5 Đúng; q6 Sai, `speaker: na`, `misconception: shiny_means_light_source`). DOK 1, 1, 2, 2, 2, 3.
- **Từ khoá `light_source`:** term hai chữ "light source"; key dùng gạch dưới.
- **Màn Chơi, ví dụ để kiểm:** đặt Núi tuyết vào "Makes light" → Kiểm tra → thẻ về kho, in `feedback` "Snow is bright in sun. What about at night?"; đặt lại đúng → `done`.
- **Giọng đọc:** nghe thử VI "dung nham", "xà cừ", "loé", "ấu trùng"; EN "lava", "glowworm", "beetle".
- **Từ EN có thể ngoài Starters/Movers:** light source, glow, sparkle, lava, lightning, firefly, beetle, dewdrop, glowworm.
