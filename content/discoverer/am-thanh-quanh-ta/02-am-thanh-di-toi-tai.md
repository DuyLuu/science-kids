---
id: fa446674-01b3-4577-8b2f-b999cf5f10af
topic: am-thanh-quanh-ta
slug: am-thanh-di-toi-tai
order: 2
stage: core
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
thinking_tool: causal_chain
---

## Tiêu đề
en: Sound travels to our ears
vi: Âm thanh đi tới tai
> Khớp từng chữ danh mục (`content/syllabus.json`, key `introduction-to-sound`, bài 2).

## Mục tiêu
en: I can explain how a sound reaches my ears.
vi: Em giải thích được âm thanh đi tới tai em thế nào.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-097, ngày 03/12/2026. Mọi dòng `id:` để trống.
> Lesson Oak *how-vibrations-travel*, *vibrations-and-solid-materials* (chỉ lấy mục tiêu). Mức biết: rung động lan qua không khí, qua vật rắn; tai đón rung động. Không dạy màng nhĩ, ốc tai, tốc độ âm thanh bằng số.
> Âm thanh trong nước để dành bài 3 (G4): bài này chỉ nhắc nước một lần ở `correction` của misconception.
> An toàn: không rủ bé áp tai xuống đất, không chọc gì vào tai, không tai nghe. "Áp tai vào thân cây" không dùng.

## Ý chính
1.en: Vibrations travel through the air to our ears.
1.vi: Rung động lan qua không khí tới tai ta.
2.en: Sound also travels through solids, like ground and wood.
2.vi: Âm thanh cũng đi qua vật rắn, như mặt đất và gỗ.
3.en: Ears catch the vibrations. Big ears catch more sound.
3.vi: Tai đón lấy rung động. Tai to đón được nhiều âm thanh hơn.
> Từ đường đi quen (qua không khí) tới đường đi lạ (qua vật rắn), rồi tới chỗ âm thanh tới (tai). Tám; chín; bốn và năm từ.
> [CẦN KIỂM] Âm thanh truyền qua chất khí, lỏng, rắn; không truyền qua chân không. Vành tai to hứng được nhiều năng lượng âm hơn (ví dụ cáo sa mạc, thỏ rừng). Nguồn (chưa mở): BBC Bitesize KS2 "How does sound travel?"; Institute of Physics, "Sound needs a medium".
> K1–K16 (SK-159, 10/12): bậc **sửa tại chỗ** (trước trượt K4 "rung lan ra" và "tai đón" chưa so sánh, K5 chưa có câu trục, K10 feedback hải cẩu, rùa nói "vành tai" mà ô Học chỉ có "outer ears", K13 q1–q3 giải thích không có lý do; 4 thẻ Chơi `arrange_label_long`; "tiếng vang" 02:171; `q2_cloud` trỏ chết) → sau 0/16 (tự soát, chưa chạy máy). K14 = 2 (rumble, woodpecker; máy HEAD = 2; `travel`, `solid` đã gặp). Tự soát K3, K5, K8, K10, K13 đạt. Câu chính ≤ 10 từ; ví dụ ≤ 8; ≤ 3 ví dụ mỗi ô. Ví dụ: vượn (châu Á), voi (châu Phi), gõ kiến, cáo sa mạc (Bắc Phi), nhện, rắn.

## Khởi động

> Hai câu, DOK một, hai format. Bài này là bài thứ tám mươi sáu của Discoverer.
> - w1 ôn bài 1 (hôm trước): âm thanh bắt đầu từ vật rung. Dựa trên bài 1 ô Vibration ("Every sound starts with something shaking.").
> - w2 ôn *Thể rắn, lỏng và khí* (ba mươi hai bài trước, rất xa): không khí là chất khí. Mở đường cho ý chính một, hai. Dựa trên `nuoc-doi-dang/the-ran-long-va-khi` ô Gases ("A gas spreads out to fill any space." và "a bubble holds air, and air is a gas").

### w1
id: e8e2c7d9-6764-4bf1-a8a1-f005e10b2cff
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong
prompt.en: Every sound starts with something shaking.
prompt.vi: Mọi âm thanh đều bắt đầu từ một vật đang rung.
image.brief: Dùng lại hình `explore_vibration` ở bài `am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong`. Từ khoá tìm ảnh (EN): honeybee in flight blurred wings flower
image.alt.en: A honeybee flying, its wings a blur
image.alt.vi: Con ong mật đang bay, cánh nhòe đi
answer: true
hint.en: Look at the bee's wings.
hint.vi: Em nhìn đôi cánh con ong.
explanation_correct.en: Yes! That shaking is called vibration.
explanation_correct.vi: Đúng rồi! Cái rung ấy gọi là rung động.
explanation_wrong.en: It is true. Every sound starts with a vibration.
explanation_wrong.vi: Câu này đúng. Mọi âm thanh đều bắt đầu từ rung động.
feedback_false.en: The wings are a blur. What are they doing?
feedback_false.vi: Cánh ong nhòe đi. Cánh đang làm gì?

### w2
id: 72170094-6b04-4ad5-ad55-7b8c74689212
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: nuoc-doi-dang/the-ran-long-va-khi
prompt.en: Which one is a gas?
prompt.vi: Thứ nào là chất khí?
image.brief: Dùng lại hình `explore_around` ở bài `nuoc-doi-dang/the-ran-long-va-khi`. Từ khoá tìm ảnh (EN): mountain stream boulders blue sky
image.alt.en: Big rocks by a mountain stream
image.alt.vi: Những tảng đá lớn bên dòng suối trên núi
hint.en: Think of what fills a balloon.
hint.vi: Em nghĩ tới thứ làm phồng quả bóng bay.
explanation_correct.en: Yes! Bubbles are air, and air is a gas.
explanation_correct.vi: Đúng rồi! Bọt khí là không khí, mà không khí là chất khí.
explanation_wrong.en: The answer is air bubbles. Air is a gas.
explanation_wrong.vi: Đáp án là bọt khí. Không khí là chất khí.
> Ba ảnh mượn, `alt` chép đúng chỗ gốc. Hình câu hỏi app ẩn.

#### option w2_bubbles
correct: true
label.en: air bubbles
label.vi: bọt khí
image.brief: Dùng lại hình `explore_gas` ở bài `nuoc-doi-dang/the-ran-long-va-khi`. Từ khoá tìm ảnh (EN): air bubbles underwater rising clear water
image.alt.en: Bubbles rising through clear water
image.alt.vi: Bọt khí nổi lên trong làn nước trong

#### option w2_pebbles
correct: false
feedback.en: Pebbles keep their own shape. They are solids.
feedback.vi: Đá cuội giữ nguyên hình dạng. Đó là vật rắn.
label.en: pebbles
label.vi: đá cuội
image.brief: Dùng lại hình `explore_solid` ở bài `nuoc-doi-dang/the-ran-long-va-khi`. Từ khoá tìm ảnh (EN): river pebbles stones close up
image.alt.en: Smooth pebbles of many sizes
image.alt.vi: Những hòn cuội nhẵn đủ cỡ

#### option w2_stream
correct: false
feedback.en: Stream water flows. It is a liquid.
feedback.vi: Nước suối chảy. Đó là chất lỏng.
label.en: stream water
label.vi: nước suối
image.brief: Dùng lại hình `tray_stream` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): stream small rocks clear water
image.alt.en: A small stream over rocks
image.alt.vi: Con suối nhỏ chảy qua đá

## Học

> Câu hỏi trục: How does a sound reach your ears? · Âm thanh tới tai em bằng cách nào?

> Bốn ô: qua không khí (ý một), qua mặt đất (ý hai), qua gỗ (ví dụ thêm), tai đón âm thanh (ý ba). Ô cuối trả lời câu trục (tai đón rung động là chặng cuối). Câu hỏi dẫn ở ví dụ một ô Through the air.
> Ghép ý chính với ô: ý một ghép ô Through the air; ý hai ghép ô Through the ground; ý ba ghép ô Catching sound (đều nguyên câu). Nhờ dev chạy `validate --key-points`.

### explore
id: 6d19fd0e-d59f-4d48-aa5a-7c23aaf226aa
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_air
label.en: Through the air
label.vi: Qua không khí
color: cham
sentence.en: Vibrations travel through the air to our ears.
sentence.vi: Rung động lan qua không khí tới tai ta.
fact.en: Space has no air, so space is silent.
fact.vi: Ngoài vũ trụ không có không khí, nên ở đó im lặng.
> [CẦN KIỂM] Âm thanh cần môi trường để truyền; khoảng không giữa các hành tinh gần như chân không. Nguồn (chưa mở): NASA Space Place, "Is there sound in space?"; Institute of Physics, "Sound in a vacuum". `fact` mang ý cho câu q5 (luật `fact` số 6).
image.brief: [ảnh] Một con vượn (gibbon) đang đu trên cành cao giữa rừng, miệng ngậm, chụp từ dưới lên; không người, không chuồng, không dây, không chữ. Hình câu q1 (app ẩn) và từ `travel` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): gibbon swinging in rainforest canopy
image.alt.en: A gibbon swinging high in the rainforest
image.alt.vi: Con vượn đu cành trên cao giữa rừng mưa
examples.1.en: how does a gibbon's song reach you?
examples.1.vi: tiếng hót của vượn tới tai em bằng cách nào?
examples.2.en: the shaking spreads like ripples on a pond
examples.2.vi: rung động lan ra như vòng sóng trên mặt ao
examples.3.en: then it reaches the ears of other gibbons
examples.3.vi: rồi tới tai những con vượn khác
> [CẦN KIỂM] So sánh mới (SK-159): rung động trong không khí lan ra như vòng sóng trên mặt ao, vì từ chỗ vật rung, rung động truyền dần sang chỗ kế bên theo mọi hướng. Chỗ khác: sóng nước nhấp nhô lên xuống mặt nước, còn không khí rung tới lui theo hướng đi; câu cho bé chỉ nói "lan ra". Nguồn (chưa mở): BBC Bitesize KS2 "How does sound travel?"; Institute of Physics, "Sound and vibration".

#### group explore_ground
label.en: Through the ground
label.vi: Qua mặt đất
color: nau_dat
sentence.en: Sound also travels through solids, like ground and wood.
sentence.vi: Âm thanh cũng đi qua vật rắn, như mặt đất và gỗ.
fact.en: Elephants may feel far-off rumbles through their feet.
fact.vi: Voi có thể cảm nhận tiếng gầm trầm từ xa qua bàn chân.
> [CẦN KIỂM] Voi phát tiếng rất trầm, rung động truyền qua đất; nghiên cứu cho thấy voi cảm nhận được qua chân. Nguồn (chưa mở): O'Connell-Rodwell, "Keeping an ear to the ground", Physiology 2007; Smithsonian's National Zoo, "Asian elephant". Viết "may" vì vẫn đang nghiên cứu.
image.brief: [ảnh] Một đàn voi châu Phi đi bên bờ sông, thấy rõ chân voi, chụp ngang từ xa; không người, không xe, không chữ. Lựa chọn `q3_elephant` và từ `rumble` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): African elephant herd walking by river
image.alt.en: A herd of elephants walking beside a river
image.alt.vi: Đàn voi đi bên bờ sông
examples.1.en: an elephant's deep rumble shakes the ground
examples.1.vi: tiếng gầm trầm của voi làm mặt đất rung
examples.2.en: a spider feels a fly land on its web
examples.2.vi: nhện cảm nhận được con ruồi đậu vào mạng
examples.3.en: some snakes feel footsteps through the ground
examples.3.vi: vài loài rắn cảm nhận bước chân qua mặt đất

#### group explore_wood
label.en: Drumming on wood
label.vi: Gõ trên gỗ
color: vang_hoe
sentence.en: A woodpecker drums on a tree. The trunk carries the sound.
sentence.vi: Chim gõ kiến gõ vào thân cây. Thân cây mang âm thanh đi.
fact.en: Hollow trees carry the drumming even better.
fact.vi: Cây rỗng mang tiếng gõ đi còn tốt hơn.
> [CẦN KIỂM] SK-159 vòng 2: fact đổi để minh hoạ "thân cây mang âm thanh" (không nói to nhỏ, bài 04 mới dạy); thân rỗng dội tiếng gõ vang xa hơn thân đặc. Gõ kiến chọn chỗ gỗ khô, rỗng để tiếng gõ báo lãnh thổ vang xa. Nguồn (chưa mở): Cornell Lab of Ornithology, "Why do woodpeckers drum?", https://www.allaboutbirds.org/; Audubon, "Woodpecker drumming".
image.brief: [ảnh] Một con gõ kiến bám dọc cành cây có địa y, chụp nghiêng (mỏ chưa chạm vỏ); không người, không chữ khắc trên cây. Hình câu q6 và từ `woodpecker` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): woodpecker clinging to branch lichen
image.alt.en: A woodpecker clinging to a branch with lichen
image.alt.vi: Chim gõ kiến bám trên cành cây có địa y
examples.1.en: tap, tap, tap goes the woodpecker
examples.1.vi: cốc, cốc, cốc, chim gõ kiến gõ
examples.2.en: the whole trunk shakes a little
examples.2.vi: cả thân cây rung nhẹ
examples.3.en: other woodpeckers hear it far away
examples.3.vi: những con gõ kiến khác ở xa nghe thấy

#### group explore_ears
label.en: Catching sound
label.vi: Đón âm thanh
color: do_son
sentence.en: Ears catch the vibrations. Big ears catch more sound.
sentence.vi: Tai đón lấy rung động. Tai to đón được nhiều âm thanh hơn.
fact.en: Big fox ears also let out heat in the desert.
fact.vi: Đôi tai to còn giúp cáo toả bớt hơi nóng ở sa mạc.
> [CẦN KIỂM] Tai cáo sa mạc (fennec) vừa nghe tiếng con mồi nhỏ, vừa toả nhiệt. Nguồn (chưa mở): Smithsonian's National Zoo, "Fennec fox", https://nationalzoo.si.edu/animals/fennec-fox; San Diego Zoo Wildlife Alliance, "Fennec fox".
image.brief: [ảnh] Một con cáo sa mạc (fennec) tai rất to dựng đứng, đứng trên đất đá, chụp chính diện hay hơi nghiêng; không người, không chuồng, không chữ. Lựa chọn `q4_fox` dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): fennec fox big ears sand
image.alt.en: A desert fox with very big ears
image.alt.vi: Con cáo sa mạc có đôi tai rất to
examples.1.en: a fox turns its ears toward a sound
examples.1.vi: cáo xoay tai về phía có tiếng động
examples.2.en: an ear scoops up sound, like a bowl
examples.2.vi: tai hứng âm thanh như cái bát múc nước
examples.3.en: our outer ears help catch sound too
examples.3.vi: vành tai của em cũng giúp đón âm thanh
> [CẦN KIỂM] So sánh mới (SK-159): vành tai hứng âm thanh như cái bát múc nước, vì vành tai to gom được nhiều rung động hơn vành tai nhỏ. Chỗ khác: tai không chứa âm thanh như bát chứa nước, chỉ dồn rung động vào trong; câu cho bé chỉ nói "hứng". Nguồn (chưa mở): BBC Bitesize KS2 "How do we hear?"; Smithsonian's National Zoo, "Fennec fox".

### new_words
id: 4c06ccf3-d47b-40ac-b7f0-ee2b95e6a231
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: travel, solid, rumble

## Chơi

> Ráp chuỗi (`arrange_board` `row`, `causal_chain`), bậc 1: bốn ô, ô một là ô mốc (cổ họng ếch rung), ba thẻ bé đặt. Không nhãn mũi tên.
> Bộ bốn thẻ giấy cắt cùng cảnh: ao đêm, một con ếch trên lá súng, một con thỏ trên bờ. Rung động vẽ bằng **vòng cung giấy mảnh** (không mũi tên, không chữ), lan dần từ ếch tới tai thỏ.
> Trò chơi dùng ngay ý chính một và ba. Bài 7 (capstone) dùng lại chuỗi này và nối dài thêm (dội lại, tiếng vọng).

### arrange
id: 37adcaf6-b05d-4b10-83be-c5662f39e28b
type: arrange_board
version: 1
layout: row
prompt.en: How does the frog's croak reach the rabbit?
prompt.vi: Tiếng ếch kêu đi tới thỏ như thế nào?
fixed: arrange_s1
messages.start.en: The frog's throat is set. What shakes next?
messages.start.vi: Cổ họng ếch đã đặt sẵn. Tiếp theo cái gì rung?
messages.done.en: Great! Vibrations travel through the air to ears.
messages.done.vi: Tuyệt! Rung động đi qua không khí tới tai.
> `prompt` tám từ; `start` năm và ba từ; `done` tám từ. Chữ mới, **cần clip**.

#### slot arrange_s1
answer: arrange_throat

#### slot arrange_s2
answer: arrange_air

#### slot arrange_s3
answer: arrange_spread

#### slot arrange_s4
answer: arrange_ear

#### card arrange_throat
label.en: Frog's throat shakes
label.vi: Cổ họng ếch rung
image.brief: [hình vẽ] Giấy cắt style E (SK-097), thẻ vuông 1:1: một con ếch xanh ngồi trên lá súng giữa ao đêm, túi kêu phồng tròn, hai vòng cung giấy mảnh sát quanh túi kêu. Không chữ, không mũi tên, không số.
image.alt.en: A frog on a lily pad, its throat puffed out
image.alt.vi: Con ếch trên lá súng, túi kêu phồng to
> Thẻ ô mốc, không cần `feedback`.

#### card arrange_ear
label.en: Rabbit ears catch it
label.vi: Tai thỏ đón tiếng
feedback.en: Hearing comes last, when the shaking arrives.
feedback.vi: Nghe thấy là bước cuối, khi rung động đã tới nơi.
image.brief: [hình vẽ] Giấy cắt style E (SK-097), thẻ vuông 1:1: cùng ao đêm; con thỏ nâu trên bờ, hai tai dựng đứng quay về phía ao; vài vòng cung giấy mảnh vừa chạm tới tai thỏ. Không chữ, không mũi tên, không số.
image.alt.en: A rabbit on the bank, ears turned to the pond
image.alt.vi: Con thỏ trên bờ dựng tai về phía ao

#### card arrange_spread
label.en: Shaking spreads out
label.vi: Rung động lan ra xa
feedback.en: The shaking must start near the frog first.
feedback.vi: Rung động phải bắt đầu sát bên con ếch trước đã.
image.brief: [hình vẽ] Giấy cắt style E (SK-097), thẻ vuông 1:1: cùng ao đêm, nhìn rộng; nhiều vòng cung giấy mảnh to dần trải ngang mặt ao, từ phía con ếch nhỏ ở mép trái sang phía bờ; không thấy thỏ. Không chữ, không mũi tên, không số.
image.alt.en: Rings of shaking air spreading across the pond
image.alt.vi: Những vòng không khí rung lan khắp mặt ao

#### card arrange_air
label.en: Nearby air shakes
label.vi: Không khí kế bên rung
feedback.en: Before it spreads, the air close by must shake.
feedback.vi: Trước khi lan xa, không khí sát bên phải rung đã.
image.brief: [hình vẽ] Giấy cắt style E (SK-097), thẻ vuông 1:1: phóng to quanh túi kêu của con ếch; ba bốn vòng cung giấy mảnh màu nhạt dày sát nhau ngay cạnh túi kêu. Không chữ, không mũi tên, không số.
image.alt.en: Close rings of air shaking beside the frog
image.alt.vi: Những vòng không khí rung sát bên con ếch
> `feedback` mọi thẻ tối đa mười từ, nói trước sau bằng ý khoa học, không nói số ô.
> SK-159: rút nhãn bốn thẻ cho `arrange_label_long` (EN ≤ 22, VI ≤ 21 ký tự, đếm tay: EN 20 · 20 · 19 · 17; VI 17 · 17 · 19 · 21). Cùng nghĩa, `version` giữ. Thứ tự thẻ, ảnh, đáp án không đổi.

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Bốn format: `single_choice` (q1, q4), `fill_blank_bank` (q2), `multi_choice` (q3, **hai** đáp án đúng), `true_false` (q5 Đúng, q6 Đúng lời Na). Toàn ảnh chụp.
> Ảnh hiện trong lượt không lặp: w1 `explore_vibration` (bài 1); w2 ba ảnh *Thể rắn, lỏng và khí*; q1 ba ảnh mượn; q2 ba ảnh mượn; q3 bốn ảnh; q4 ba ảnh; q5 ảnh Trái Đất; q6 `explore_wood`.

### q1
id: c6c4bc78-00ad-4706-9bf6-9c65c2f04c07
format: single_choice
version: 1
dok: 1
prompt.en: What carries the gibbon's song to your ears?
prompt.vi: Cái gì mang tiếng hót của vượn tới tai em?
image.brief: Dùng lại hình `explore_air`. Từ khoá tìm ảnh (EN): gibbon swinging in rainforest canopy
image.alt.en: A gibbon swinging high in the rainforest
image.alt.vi: Con vượn đu cành trên cao giữa rừng mưa
hint.en: Remember the game with the frog and the rabbit.
hint.vi: Em nhớ trò chơi con ếch và con thỏ.
explanation_correct.en: Yes! Shaking air spreads like pond ripples to our ears.
explanation_correct.vi: Đúng rồi! Không khí rung lan ra như vòng sóng ao, tới tai ta.
explanation_wrong.en: The answer is the air. Vibrations travel through it.
explanation_wrong.vi: Đáp án là không khí. Rung động lan qua không khí.
> DOK 1: nhớ ý chính một. Hình câu hỏi app ẩn.
> Dựa trên ô Through the air (ví dụ "the shaking spreads like ripples on a pond").

#### option q1_air
correct: true
label.en: the air
label.vi: không khí
image.brief: Dùng lại hình `explore_sky` ở bài `nuoc-doi-dang/khong-khi-o-quanh-ta`. Từ khoá tìm ảnh (EN): clear blue sky flat grassy field
image.alt.en: A clear sky over a flat, grassy field
image.alt.vi: Bầu trời trong trên cánh đồng cỏ phẳng

#### option q1_sunlight
correct: false
feedback.en: Sunlight brings light, not sound.
feedback.vi: Ánh nắng mang ánh sáng, không mang âm thanh.
label.en: sunlight
label.vi: ánh nắng
image.brief: Dùng lại hình `tray_sunlight` ở bài `cay-song-the-nao/la-lam-thuc-an-cho-cay`. Từ khoá tìm ảnh (EN): sunbeams through clouds sky
image.alt.en: Sunbeams shining down through the clouds
image.alt.vi: Tia nắng chiếu xuống qua những đám mây

#### option q1_cloud
correct: false
feedback.en: Clouds are high up. The song goes through the air near us.
feedback.vi: Mây ở trên cao. Tiếng hót đi qua không khí ngay gần ta.
label.en: the clouds
label.vi: những đám mây
image.brief: Dùng lại hình `w3_cloud` ở bài `cay-song-the-nao/re-hut-nuoc` (SK-159: khoá cũ `q2_cloud` của `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` không còn). Từ khoá tìm ảnh (EN): white cloud blue sky
image.alt.en: A white cloud in the sky
image.alt.vi: Đám mây trắng trên trời

### q2
id: 7cd4582f-87cd-49e3-b9c9-bb952c443dee
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `explore_around` ở bài `nuoc-doi-dang/the-ran-long-va-khi`. Từ khoá tìm ảnh (EN): mountain stream boulders blue sky
image.alt.en: Big rocks by a mountain stream
image.alt.vi: Những tảng đá lớn bên dòng suối trên núi
sentence.en: Sound can {1} through the ground.
sentence.vi: Âm thanh có thể {1} qua mặt đất.
answers: q2_travel
hint.en: Sound moves from one place to another. Which word?
hint.vi: Âm thanh chuyển từ chỗ này sang chỗ khác. Từ nào?
explanation_correct.en: Yes! Ground is a solid, and solids carry sound.
explanation_correct.vi: Đúng rồi! Mặt đất là vật rắn, mà vật rắn mang được âm thanh.
explanation_wrong.en: The answer is travel. Sound moves through the ground.
explanation_wrong.vi: Đáp án là đi. Âm thanh đi qua được mặt đất.
> Dựa trên ô Through the ground ("Sound also travels through solids, like ground and wood.").
> Câu Từ mới (SK-047): ô trống là từ core `travel`. Ba thẻ cùng là động từ. Hình câu hỏi app ẩn (cùng ảnh với hình câu w2, cũng ẩn).

#### bank q2_travel
label.en: travel
label.vi: đi
image.brief: Dùng lại hình `explore_migrate` ở bài `dai-duong/ca-voi-va-rua-bien-di-xa`. Từ khoá tìm ảnh (EN): humpback whales migrating ocean
image.alt.en: Whales swimming from a cold sea to a warm sea
image.alt.vi: Cá voi bơi từ biển lạnh tới biển ấm

#### bank q2_grow
label.en: grow
label.vi: mọc
feedback.en: Plants grow. Sound does not grow from soil.
feedback.vi: Cây thì mọc. Âm thanh không mọc lên từ đất.
image.brief: Dùng lại hình `tray_sunflower` ở bài `cay-song-the-nao/re-hut-nuoc`. Từ khoá tìm ảnh (EN): tall sunflower field
image.alt.en: Sunflowers growing tall in a field
image.alt.vi: Hướng dương cao mọc trên ruộng

#### bank q2_sparkle
label.en: sparkle
label.vi: lấp lánh
feedback.en: Sparkling is about light, not sound.
feedback.vi: Lấp lánh là chuyện của ánh sáng, không phải âm thanh.
image.brief: Dùng lại hình `explore_bounced` ở bài `anh-sang-bong-va-cau-vong/nguon-sang-trong-tu-nhien`. Từ khoá tìm ảnh (EN): sunlight sparkling on sea water glitter
image.alt.en: Sunlight sparkling on the sea by rocky cliffs
image.alt.vi: Ánh nắng lấp lánh trên mặt biển cạnh bờ đá

### q3
id: 24b67871-e6cb-41c7-bdf5-969e8e41ca3f
format: multi_choice
version: 1
dok: 2
prompt.en: Which animals can feel sounds through the ground?
prompt.vi: Những con vật nào cảm nhận được âm thanh qua mặt đất?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng
image.brief: Dùng lại hình `explore_recall` ở bài `song-ho-va-vong-tuan-hoan-nuoc/thac-nuoc-va-hem-nui`. Từ khoá tìm ảnh (EN): clear stream smooth round stones
image.alt.en: Clear water flowing over smooth, round stones
image.alt.vi: Nước trong chảy qua những hòn đá tròn nhẵn
hint.en: Which ones rest their body or feet on the ground?
hint.vi: Con nào đặt thân hay chân trên mặt đất?
explanation_correct.en: Yes! They touch the ground, so they feel it shake.
explanation_correct.vi: Đúng rồi! Chúng chạm mặt đất, nên cảm nhận được nó rung.
explanation_wrong.en: The elephant and the snake. They touch the ground.
explanation_wrong.vi: Đáp án là voi và rắn. Chúng chạm vào mặt đất.
> Dựa trên ô Through the ground (ví dụ "an elephant's deep rumble shakes the ground", "some snakes feel footsteps through the ground").
> DOK 2: áp ý chính hai vào con vật; bé suy từ chỗ con vật chạm đất. **Hai đáp án đúng.** Hình câu hỏi app ẩn.
> [CẦN KIỂM] Nhiều loài rắn cảm nhận rung động mặt đất qua hàm và thân. Nguồn (chưa mở): Friedel và cộng sự 2008, "Sand-borne vibrations prompt the snake to strike", Physical Review Letters; Encyclopaedia Britannica, "Snake: hearing".

#### option q3_elephant
correct: true
label.en: an elephant
label.vi: con voi
image.brief: Dùng lại hình `explore_ground`. Từ khoá tìm ảnh (EN): African elephant herd walking by river
image.alt.en: A herd of elephants walking beside a river
image.alt.vi: Đàn voi đi bên bờ sông

#### option q3_snake
correct: true
label.en: a snake
label.vi: con rắn
image.brief: [ảnh] Một con rắn nằm sát mặt đất cát hay đất khô, thân uốn cong, chụp ngang tầm thấp; không tay, không gậy bắt rắn, không người, không chữ; không cảnh rắn há miệng tấn công. Từ khoá tìm ảnh (EN): snake resting on sandy ground
image.alt.en: A snake lying flat on sandy ground
image.alt.vi: Con rắn nằm sát trên mặt đất cát

#### option q3_eagle
correct: false
feedback.en: This eagle flies high, far from the ground.
feedback.vi: Đại bàng này bay trên cao, xa mặt đất.
label.en: a soaring eagle
label.vi: đại bàng đang bay lượn
image.brief: Dùng lại hình `q3_eagle` ở bài `am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong`. Từ khoá tìm ảnh (EN): eagle soaring wings spread blue sky
image.alt.en: An eagle soaring with its wings held out
image.alt.vi: Đại bàng lượn trên trời, cánh dang thẳng

#### option q3_dolphin
correct: false
feedback.en: A dolphin swims in the sea, not on the ground.
feedback.vi: Cá heo bơi dưới biển, không ở trên mặt đất.
label.en: a dolphin
label.vi: cá heo
image.brief: Dùng lại hình `explore_breathe` ở bài `nuoc-doi-dang/khong-khi-o-quanh-ta`. Từ khoá tìm ảnh (EN): wild dolphin surfacing breathing blowhole
image.alt.en: A dolphin coming up for air
image.alt.vi: Cá heo ngoi lên mặt nước để thở

### q4
id: 9385ff05-f9a3-4923-ba4b-6bf8e8e072db
format: single_choice
version: 1
dok: 2
prompt.en: Which ears could catch the most sound?
prompt.vi: Đôi tai nào đón được nhiều âm thanh nhất?
image.brief: Dùng lại hình `explore_far_below` ở bài `dai-duong/bien-sau-toi-tam`. Từ khoá tìm ảnh (EN): open ocean underwater looking down deep blue
image.alt.en: Sunlight fading into deep blue water
image.alt.vi: Nắng nhạt dần trong làn nước xanh thẳm
hint.en: Think of a bowl that scoops up water.
hint.vi: Em nghĩ tới cái bát múc nước.
explanation_correct.en: Yes! Big ears scoop up more sound.
explanation_correct.vi: Đúng rồi! Tai to hứng được nhiều âm thanh hơn.
explanation_wrong.en: The desert fox. Big ears scoop up more sound.
explanation_wrong.vi: Đáp án là cáo sa mạc. Tai to đón nhiều âm thanh hơn.
> Dựa trên ô Catching sound (ví dụ "an ear scoops up sound, like a bowl", "our outer ears help catch sound too"). SK-159 (K10): feedback hải cẩu, rùa chỉ nói "không có vành tai" / "tai nhỏ"; bỏ "lỗ tai nhỏ sau mắt" ngoài ô.
> DOK 2: áp ý chính ba vào ba con vật. Hình câu hỏi app ẩn.

#### option q4_fox
correct: true
label.en: a desert fox
label.vi: cáo sa mạc
image.brief: Dùng lại hình `explore_ears`. Từ khoá tìm ảnh (EN): fennec fox big ears sand
image.alt.en: A desert fox with very big ears
image.alt.vi: Con cáo sa mạc có đôi tai rất to

#### option q4_seal
correct: false
feedback.en: A seal has no outer ears to catch sound.
feedback.vi: Hải cẩu không có vành tai để đón âm thanh.
label.en: a seal
label.vi: hải cẩu
image.brief: [ảnh] Đầu một con hải cẩu thường nhìn nghiêng trên bãi đá, thấy lỗ tai nhỏ sau mắt, không có vành tai, chụp gần; không người, không bể nuôi, không chữ. Từ khoá tìm ảnh (EN): harbor seal head side view ear hole
image.alt.en: A seal's head with a tiny ear hole
image.alt.vi: Đầu hải cẩu với lỗ tai nhỏ xíu

#### option q4_tortoise
correct: false
feedback.en: A tortoise has no outer ears. It catches little sound.
feedback.vi: Rùa cạn không có vành tai. Nó đón được ít âm thanh.
> [CẦN KIỂM] Rùa cạn không có vành tai ngoài (có màng tai phẳng ở hai bên đầu); chữ bé chỉ nói "không có vành tai, đón ít âm thanh". Nguồn (chưa mở): Encyclopaedia Britannica, "Turtle: sensory systems".
label.en: a tortoise
label.vi: rùa cạn
image.brief: [ảnh] Đầu một con rùa cạn nhìn nghiêng, cổ vươn ra, chụp gần trên nền đất; không tay, không người, không chữ. Từ khoá tìm ảnh (EN): tortoise head side view close up
image.alt.en: A tortoise's head, seen from the side
image.alt.vi: Đầu con rùa cạn nhìn từ bên cạnh

### q5
id: 3335a1c4-9414-4b48-b598-03fc860f1e85
format: true_false
version: 1
dok: 2
prompt.en: Space is silent because there is no air.
prompt.vi: Ngoài vũ trụ im lặng vì không có không khí.
image.brief: Dùng lại hình `surface` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): Earth from space blue marble
image.alt.en: Earth seen from space
image.alt.vi: Trái Đất nhìn từ vũ trụ
answer: true
hint.en: Remember the frog game. What carried the shaking?
hint.vi: Em nhớ trò con ếch. Cái gì mang rung động đi?
explanation_correct.en: Yes! With no air, vibrations cannot travel.
explanation_correct.vi: Đúng rồi! Không có không khí, rung động không đi được.
explanation_wrong.en: It is true. Sound needs something to travel through.
explanation_wrong.vi: Câu này đúng. Âm thanh cần một thứ để đi qua.
feedback_false.en: Sound needs something to travel through. What is in space?
feedback_false.vi: Âm thanh cần có thứ để đi qua. Vũ trụ có gì?
> Dựa trên ô Through the air (`fact`: "Space has no air, so space is silent."). DOK 2: áp ý chính một vào nơi không có không khí. Nối *Hệ Mặt Trời*.

### q6
id: 5acb45c9-c2a7-43c7-b080-a71a1d49eb9f
format: true_false
version: 1
dok: 3
misconception: sound_only_in_air
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: A woodpecker drums on wood. The tree carries the sound.
statement.vi: Chim gõ kiến gõ vào gỗ. Thân cây mang âm thanh đi.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: true
image.brief: Dùng lại hình `explore_wood`. Từ khoá tìm ảnh (EN): woodpecker clinging to branch lichen
image.alt.en: A woodpecker clinging to a branch with lichen
image.alt.vi: Chim gõ kiến bám trên cành cây có địa y
hint.en: Remember the elephants and the ground.
hint.vi: Em nhớ đàn voi và mặt đất.
explanation_correct.en: Sound travels through air, water and solids like wood.
explanation_correct.vi: Âm thanh đi qua không khí, nước và vật rắn như gỗ.
explanation_wrong.en: Na is right. Solid wood carries sound well.
explanation_wrong.vi: Na nói đúng. Gỗ là vật rắn, mang âm thanh đi tốt.
feedback_false.en: Elephants feel rumbles through solid ground. What about wood?
feedback_false.vi: Voi cảm nhận tiếng gầm qua mặt đất rắn. Còn gỗ thì sao?
> Dựa trên ô Drumming on wood ("The trunk carries the sound.") và ô Through the ground.
> DOK 3, **Na nói đúng**: bé còn giữ ý sai "âm thanh chỉ đi qua không khí" sẽ chọn "Na chưa đúng". Lời Na hai câu, sáu và năm từ. `explanation_correct` đúng chữ `correction` của `sound_only_in_air`.

## Từ vựng

### travel
id: b6080564-b9a6-428f-b918-537b5b6a3931
tier: core
term.en: travel
term.vi: đi; truyền đi
example.en: Sound can travel a long way.
example.vi: Âm thanh có thể đi rất xa.
image.brief: Dùng lại hình `explore_air`. Từ khoá tìm ảnh (EN): gibbon swinging in rainforest canopy
image.alt.en: A gibbon swinging high in the rainforest
image.alt.vi: Con vượn đu cành trên cao giữa rừng mưa

### solid
id: 2056bd55-292f-4c3b-bb87-323cfc6f958d
tier: core
term.en: solid
term.vi: vật rắn
example.en: Rock and wood are solids.
example.vi: Đá và gỗ là vật rắn.
image.brief: Dùng lại hình `explore_solid` ở bài `nuoc-doi-dang/the-ran-long-va-khi`. Từ khoá tìm ảnh (EN): river pebbles stones close up
image.alt.en: Smooth pebbles of many sizes
image.alt.vi: Những hòn cuội nhẵn đủ cỡ

### rumble
id: 4cebb7e9-1393-485d-8543-8f61963dbb06
tier: core
term.en: rumble
term.vi: tiếng ầm ầm trầm
example.en: An elephant's rumble is very deep.
example.vi: Tiếng gầm của voi rất trầm.
image.brief: Dùng lại hình `explore_ground`. Từ khoá tìm ảnh (EN): African elephant herd walking by river
image.alt.en: A herd of elephants walking beside a river
image.alt.vi: Đàn voi đi bên bờ sông

### woodpecker
id: 59e28116-a3e9-4dc6-b0ff-770401ca4107
tier: extra
term.en: woodpecker
term.vi: chim gõ kiến
example.en: The woodpecker drums on a dead tree.
example.vi: Chim gõ kiến gõ vào cây khô.
image.brief: Dùng lại hình `explore_wood`. Từ khoá tìm ảnh (EN): woodpecker clinging to branch lichen
image.alt.en: A woodpecker clinging to a branch with lichen
image.alt.vi: Chim gõ kiến bám trên cành cây có địa y

## Thưởng

### golden_mole_card
id: 3f39d6eb-03c6-45a6-9b73-f59e698c0787
set: nature_sounds
rarity: common
name.en: Golden mole
name.vi: Chuột chũi vàng
tag.en: Listens through the sand
tag.vi: Nghe qua lớp cát
fact.en: It feels sand shake to find termites in the dark.
fact.vi: Nó cảm nhận cát rung để tìm mối trong bóng tối.
image.brief: [ảnh] Một con chuột chũi vàng sa mạc Namib (lông vàng óng, không thấy mắt) trên cát, chụp gần; không tay, không người, không chữ. Nếu không có ảnh hợp giấy phép thì báo content-editor đổi thẻ. Thẻ vuông. Từ khoá tìm ảnh (EN): Grant's golden mole Namib desert sand
image.alt.en: A golden mole on desert sand
image.alt.vi: Chuột chũi vàng trên cát sa mạc
> [CẦN KIỂM] Chuột chũi vàng Namib (Eremitalpa granti) gần như mù, dùng rung động trong cát để tìm gò mối. Nguồn (chưa mở): Narins và Lewis 1984, "The vertebrate ear as an exquisite seismic sensor", JASA; Encyclopaedia Britannica, "Golden mole". [CẦN KIỂM] tên VI "chuột chũi vàng" (không phải chuột chũi thật, là họ Chrysochloridae).

## Ghi chú cho hoạ sĩ

- **Hình giấy cắt style E (bốn):** bốn thẻ Chơi vuông 1:1 cùng cảnh ao đêm (ếch xanh trên lá súng, thỏ nâu trên bờ). Rung động là vòng cung giấy mảnh màu nhạt (như bài 1 câu q4): sát túi kêu (ô mốc), dày sát nhau cạnh túi kêu, lan rộng ngang mặt ao, chạm tai thỏ. **Không mũi tên, không chữ, không số.**
- **Ảnh mới cần tìm (tám):** ô Học `explore_air` (vượn đu cành; không có ảnh hợp lệ vượn đang hót), `explore_ground` (đàn voi bên sông), `explore_wood` (gõ kiến), `explore_ears` (cáo fennec); lựa chọn `q3_snake`, `q4_seal`, `q4_tortoise`; thẻ `golden_mole_card`.
- **Ảnh mượn:** `explore_vibration`, `q3_eagle` (bài 1); `explore_around`, `explore_gas`, `explore_solid` (*Thể rắn, lỏng và khí*); `tray_stream`, `surface` (*Đất và nước trên Trái Đất*); `w3_cloud` (*Rễ hút nước*, thay `q2_cloud` đã mất, SK-159); `explore_sky`, `explore_breathe` (*Không khí ở quanh ta*); `tray_sunlight` (*Lá làm thức ăn cho cây*); `explore_migrate` (*Cá voi và rùa biển đi xa*); `tray_sunflower` (*Rễ hút nước*); `explore_bounced` (*Nguồn sáng trong tự nhiên*).
- **Số chỗ dùng mỗi ảnh (tối đa ba):** `explore_air` ba (ô Học, hình câu q1 ẩn, từ travel); `explore_ground` ba (ô Học, lựa chọn q3, từ rumble); `explore_wood` ba (ô Học, hình câu q6, từ woodpecker); `explore_ears` hai (ô Học, lựa chọn q4); `explore_solid` hai (w2, từ solid); `explore_around` hai (hình câu w2 và q2, đều ẩn).
- **Ảnh mượn thêm cho hình câu ẩn:** `explore_recall` (*Thác nước và hẻm núi*, câu q3), `explore_far_below` (*Biển sâu tối tăm*, câu q4).
- **Đúng khoa học:** gõ kiến bám dọc cành theo tư thế gõ kiến (không đậu ngang như chim sẻ); cáo là fennec thật (tai rất to), không phải cáo đỏ; hải cẩu là hải cẩu thật (không vành tai), không phải sư tử biển (có vành tai nhỏ); rắn nằm sát đất, không ngóc đầu tấn công.
- **Màu:** Học: Qua không khí `cham`, Qua mặt đất `nau_dat`, Gõ trên gỗ `vang_hoe`, Đón âm thanh `do_son`.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm, có `fact`), `word_list` (travel, solid, rumble).
  - Chơi: `arrange_board` `layout: row`, bốn ô, `fixed: arrange_s1`, ba thẻ bé đặt, không `arrow`. `thinking_tool: causal_chain`.
  - Khởi động: w1 `true_false` Đúng (trỏ bài 1 của chủ đề này; chạy `ids` cho bài 1 trước), w2 `single_choice` (trỏ *Thể rắn, lỏng và khí*).
  - Quiz: `single_choice` (q1, q4, ba lựa chọn), `fill_blank_bank` (q2), `multi_choice` (q3, bốn lựa chọn, **hai** đúng), `true_false` (q5 Đúng; q6 Đúng, `speaker: na`, `misconception: sound_only_in_air`). DOK 1, 1, 2, 2, 2, 3.
- **Màn Chơi, ví dụ để kiểm:** đặt "The rabbit's ears catch it" ở ô hai → Kiểm tra → thẻ về kho, in `feedback` "Hearing comes last, when the shaking arrives."; đặt đúng → `done`.
- **Giọng đọc:** nghe thử VI "vượn", "gõ kiến", "cốc, cốc, cốc", "fennec" (chỉ ở brief), "chuột chũi vàng", "hải cẩu"; EN "gibbon", "rumble", "woodpecker", "tortoise".
- **Từ EN có thể ngoài Starters/Movers:** travel, solid, rumble, woodpecker, gibbon, vibration, trunk, hollow, desert fox, seal, tortoise, termite, scoop.
