---
id: 3b374a1a-4962-4187-a9a1-0fa46ac57ec6
topic: am-thanh-quanh-ta
slug: tieng-vong-trong-hang-va-trong-nui
order: 7
stage: review
est_minutes: 10
sensitive: false
archived: false
ai_draft: true
thinking_tool: causal_chain
---

## Tiêu đề
en: Echoes in caves and mountains
vi: Tiếng vọng trong hang và trong núi
> Khớp từng chữ danh mục (`content/syllabus.json`, key `introduction-to-sound`, bài 7).

## Mục tiêu
en: I can explain where echoes are loud or fade away.
vi: Em giải thích được ở đâu tiếng vọng to, ở đâu tiếng vọng mất dần.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-097, ngày 03/12/2026. Mọi dòng `id:` để trống.
> Bài mở rộng, không có lesson Oak. Bài cuối chủ đề, **capstone bậc 4**: màn Chơi nối cả chủ đề thành một chuỗi sáu bước (rung động của bài 1, đi qua không khí và tới tai của bài 2, nhỏ dần khi đi xa của bài 4, dội lại của bài 6 và bài này).
> An toàn (G3): không rủ bé hét trong hang hay trên núi, không bảo bé vào hang. Tiếng gọi trong bài là tiếng sói tru, tiếng vỗ tay nói chung. Bản rà 20/11: *Hang động* (Explorer chủ đề 9, bài 6) trỏ sang bài này.
> Tên "canyon", "cliff" đã là từ vựng của *Thác nước và hẻm núi*; bài này không lặp làm từ vựng, chỉ dùng trong câu.

## Ý chính
1.en: Hard, flat walls like cliffs bounce sound back as echoes.
1.vi: Vách cứng và phẳng như vách núi hắt âm thanh lại thành tiếng vọng.
2.en: A far wall makes the echo come back later.
2.vi: Vách càng xa thì tiếng vọng càng về muộn.
3.en: Soft snow and leaves soak up sound. Echoes fade.
3.vi: Tuyết mềm và lá cây hút bớt âm thanh. Tiếng vọng mất dần.
> Từ chỗ có tiếng vọng (vách núi) tới thời gian (vách xa) rồi tới chỗ tiếng vọng mất (vật mềm). Mười; chín; tám và hai từ.
> [CẦN KIỂM] Mặt cứng, nhẵn phản xạ âm tốt; vật mềm, xốp (tuyết mới, lá, rêu) hấp thụ âm; vách càng xa thì tiếng vọng về càng muộn. Nguồn (chưa mở): BBC Bitesize KS3 "Reflection and absorption of sound"; Encyclopaedia Britannica, "Echo"; U.S. National Park Service, "Soundscapes: snow and sound".

## Khởi động

> Hai câu, DOK một, hai format. Bài này là bài thứ chín mươi mốt của Discoverer.
> - w1 ôn bài 6 (hôm trước): cá heo dùng tiếng vọng.
> - w2 ôn *Thác nước và hẻm núi* (hai mươi chín bài trước, mốc "khoảng một tháng"): hẻm núi có vách đá dựng. Nối sang vách hắt tiếng vọng.

### w1
id: 0ee877f6-1886-441b-8081-83da87b0ce4d
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: am-thanh-quanh-ta/doi-va-ca-heo-nhin-bang-am-thanh
prompt.en: Dolphins use echoes to find fish.
prompt.vi: Cá heo dùng tiếng vọng để tìm cá.
image.brief: Dùng lại hình `explore_dolphin` ở bài `am-thanh-quanh-ta/doi-va-ca-heo-nhin-bang-am-thanh`. Từ khoá tìm ảnh (EN): bottlenose dolphins underwater wild
image.alt.en: Dolphins swimming under the sea
image.alt.vi: Đàn cá heo bơi dưới biển
answer: true
hint.en: Remember the clicks in murky water.
hint.vi: Em nhớ tiếng lách cách trong nước đục.
explanation_correct.en: Yes! Dolphins click and listen for the echoes.
explanation_correct.vi: Đúng rồi! Cá heo phát tiếng lách cách rồi nghe tiếng vọng.
explanation_wrong.en: It is true. Echoes show dolphins where fish are.
explanation_wrong.vi: Câu này đúng. Tiếng vọng cho cá heo biết cá ở đâu.
feedback_false.en: How does a dolphin find fish in murky water?
feedback_false.vi: Trong nước đục, cá heo tìm cá bằng cách nào?

### w2
id: 18f618d0-5e02-41f3-b877-96360f706601
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: song-ho-va-vong-tuan-hoan-nuoc/thac-nuoc-va-hem-nui
prompt.en: Which picture shows a deep gorge?
prompt.vi: Hình nào là một hẻm núi sâu?
image.brief: Dùng lại hình `explore_recall` ở bài `song-ho-va-vong-tuan-hoan-nuoc/thac-nuoc-va-hem-nui`. Từ khoá tìm ảnh (EN): smooth round pebbles stream bed clear water
image.alt.en: Clear water flowing over smooth, round stones
image.alt.vi: Nước trong chảy qua những hòn đá tròn nhẵn
hint.en: Look for steep rock walls on both sides.
hint.vi: Em tìm hai vách đá dựng đứng hai bên.
explanation_correct.en: Yes! A gorge has steep walls and a river below.
explanation_correct.vi: Đúng rồi! Hẻm núi có vách dựng đứng và dòng sông dưới đáy.
explanation_wrong.en: The narrow gorge. Its rock walls are very steep.
explanation_wrong.vi: Đáp án là hẻm núi hẹp. Vách đá của nó dựng đứng.
> Ba ảnh mượn, `alt` chép đúng chỗ gốc. Hình câu hỏi app ẩn.

#### option w2_gorge
correct: true
label.en: a narrow gorge
label.vi: hẻm núi hẹp
image.brief: Dùng lại hình `tray_gorge` ở bài `song-ho-va-vong-tuan-hoan-nuoc/thac-nuoc-va-hem-nui`. Từ khoá tìm ảnh (EN): narrow deep gorge river below cliffs
image.alt.en: A narrow, deep gorge with a river far below
image.alt.vi: Hẻm núi hẹp, sâu, dòng sông tít dưới đáy

#### option w2_falls
correct: false
feedback.en: This is a waterfall. The water drops down.
feedback.vi: Đây là thác nước. Nước đổ từ trên xuống.
label.en: a waterfall
label.vi: thác nước
image.brief: Dùng lại hình `tray_forest_falls` ở bài `song-ho-va-vong-tuan-hoan-nuoc/thac-nuoc-va-hem-nui`. Từ khoá tìm ảnh (EN): waterfall forest cliff
image.alt.en: A waterfall pouring over a cliff
image.alt.vi: Thác nước đổ xuống vách đá

#### option w2_rapids
correct: false
feedback.en: This stream rushes over rocks. There are no deep walls.
feedback.vi: Suối này chảy xiết qua đá. Không có vách sâu.
label.en: a rushing stream
label.vi: suối chảy xiết
image.brief: Dùng lại hình `q1_rapids` ở bài `song-ho-va-vong-tuan-hoan-nuoc/thac-nuoc-va-hem-nui`. Từ khoá tìm ảnh (EN): white water stream foam rapids rocks
image.alt.en: White, bubbly water rushing over rocks
image.alt.vi: Nước suối sủi bọt trắng chảy qua đá

## Học

> Bốn ô: vách núi (ý một), tiếng vọng là tiếng của chính mình (giấy cắt, chuẩn bị cho câu q6), hang lớn và vách xa (ý hai), tuyết và lá mềm (ý ba).
> Ghép ý chính với ô: ý một ghép ô Cliffs; ý hai ghép ô Big caves; ý ba ghép ô Soft places (đều nguyên câu). Ô Your own sound chung "sound", "back", "echo" với ý một (ba từ, khác câu). Nhờ dev chạy `validate --key-points`.

### explore
id: 8dd72e38-f258-48f7-8b8b-b1be1c661510
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_cliffs
label.en: Cliffs
label.vi: Vách núi
color: nau_dat
sentence.en: Hard, flat walls like cliffs bounce sound back as echoes.
sentence.vi: Vách cứng và phẳng như vách núi hắt âm thanh lại thành tiếng vọng.
fact.en: In deep canyons, one call can echo back several times.
fact.vi: Trong hẻm núi sâu, một tiếng gọi có thể vọng lại nhiều lần.
> [CẦN KIỂM] Tiếng vọng lặp nhiều lần khi âm dội qua lại giữa hai vách. Nguồn (chưa mở): U.S. National Park Service, "Grand Canyon soundscape"; Encyclopaedia Britannica, "Echo".
image.brief: [ảnh] Thung lũng Yosemite: hai vách đá granit cao dựng đứng hai bên (El Capitan bên trái), cây rừng ở đáy thung lũng (Commons CC BY 2.0); không người leo núi, không đường, không xe, không chữ. Khác ảnh hẻm núi `tray_gorge`, `explore_canyon` của *Thác nước và hẻm núi*. Hình câu q1 và từ `wall` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): tall granite cliffs valley no people
image.alt.en: Tall rock cliffs on both sides of a valley
image.alt.vi: Vách đá cao dựng đứng hai bên thung lũng
examples.1.en: a wolf howls near a cliff
examples.1.vi: con sói tru gần vách núi
examples.2.en: the hard rock bounces the howl back
examples.2.vi: đá cứng hắt tiếng tru trở lại
examples.3.en: the wolf hears the same howl again
examples.3.vi: con sói nghe lại đúng tiếng tru ấy

#### group explore_own
label.en: Your own sound
label.vi: Tiếng của chính mình
color: cham
sentence.en: An echo is your own sound bouncing back.
sentence.vi: Tiếng vọng là âm thanh của chính em dội ngược lại.
fact.en: An echo sounds just like the call, only quieter.
fact.vi: Tiếng vọng nghe giống hệt tiếng gọi, chỉ nhỏ hơn.
> [CẦN KIỂM] Tiếng vọng giữ cao độ của tiếng gốc, yếu hơn vì đi xa hơn và một phần bị hút. Nguồn (chưa mở): BBC Bitesize KS3 "Reflection of sound"; Encyclopaedia Britannica, "Echo". Câu của ô là `correction` của `echo_is_new_sound` (bé nghe trước khi gặp câu q6).
image.brief: [hình vẽ] Giấy cắt style E (SK-097), khung Học, chạng vạng tím: con sói xám đứng trên mỏm đá bên trái, ngửa cổ tru; vách núi nâu đất bên phải; vòng cung giấy vàng hoe từ miệng sói tới vách, vòng cung chàm nhỏ hơn quay về phía sói (cùng màu với bài 6). Không chữ, không mũi tên, không số. Từ `fade` dùng lại (hai chỗ).
image.alt.en: A wolf's howl bouncing back from a cliff
image.alt.vi: Tiếng tru của sói dội lại từ vách núi
examples.1.en: the cliff makes no sound of its own
examples.1.vi: vách núi không tự phát ra tiếng
examples.2.en: it only sends your sound back
examples.2.vi: nó chỉ gửi trả lại tiếng của em
examples.3.en: a clap comes back as a clap
examples.3.vi: tiếng vỗ tay vọng lại vẫn là tiếng vỗ tay

#### group explore_cave
label.en: Big caves
label.vi: Hang lớn
color: gi_dong
sentence.en: A far wall makes the echo come back later.
sentence.vi: Vách càng xa thì tiếng vọng càng về muộn.
fact.en: Cave swiftlets and oilbirds use echoes inside dark caves.
fact.vi: Chim yến hang và chim dầu dùng tiếng vọng trong hang tối.
> [CẦN KIỂM] Nguồn như bài 6 (q3 `q3_swiftlet`, thẻ `oilbird_card`): Encyclopaedia Britannica, "Swiftlet"; Brinkløv và cộng sự 2013, Frontiers in Physiology. `fact` gần câu đã học ở bài 6; giữ vì là câu nối, không cần cho câu hỏi nào.
image.brief: [ảnh] Lòng hang ống dung nham Sentinel (Lava Beds) vòm cao, một cột nắng rọi từ lỗ trần xuống, chụp rộng (Flickr CC BY 2.0, đã cắt bỏ người cầm điện thoại); không người, không đèn điện, không lối đi, lan can, không chữ. Khác ảnh `q3_cave_beam` của *Ánh sáng đi theo đường thẳng*. Lựa chọn `q3_cave` dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): Sentinel Cave sun beam lava tube
image.alt.en: A big rock cave with a beam of sunlight
image.alt.vi: Hang đá lớn có một cột nắng rọi vào
examples.1.en: a near wall sends a quick echo
examples.1.vi: vách gần gửi tiếng vọng về nhanh
examples.2.en: a far wall sends a slow echo
examples.2.vi: vách xa gửi tiếng vọng về chậm
examples.3.en: big caves can echo again and again
examples.3.vi: hang lớn có thể vọng đi vọng lại nhiều lần

#### group explore_soft
label.en: Soft places
label.vi: Nơi mềm xốp
color: do_son
sentence.en: Soft snow and leaves soak up sound. Echoes fade.
sentence.vi: Tuyết mềm và lá cây hút bớt âm thanh. Tiếng vọng mất dần.
fact.en: Fresh snow makes a forest sound very quiet.
fact.vi: Tuyết mới rơi làm khu rừng trở nên rất yên tĩnh.
> [CẦN KIỂM] Tuyết mới, xốp hút âm tốt, nên rừng sau trận tuyết rất yên. Nguồn (chưa mở): U.S. National Park Service, "Soundscapes: snow"; Albert 2001, "Acoustic waveform inversion with application to seasonal snow covers", Journal of the Acoustical Society of America. Câu q5 dùng ý này với ảnh khác (núi tuyết).
image.brief: [ảnh] Rừng vân sam phủ tuyết mới ở Denali, tuyết đang rơi, chụp ngang (NPS, phạm vi công cộng); không người, không dấu chân, không đường, không chữ. Khác ảnh tuyết rơi `q3_snow` của bài 4. Thẻ từ `q2_fade` dùng lại (hai chỗ); `q4_snow` là ảnh riêng. Từ khoá tìm ảnh (EN): Denali first snow spruce forest
image.alt.en: Spruce trees covered in fresh snow
image.alt.vi: Rừng vân sam phủ tuyết mới
examples.1.en: soft snow soaks up the sound
examples.1.vi: tuyết mềm hút bớt âm thanh
examples.2.en: thick moss and leaves do it too
examples.2.vi: rêu dày và lá cây cũng vậy
examples.3.en: the echo is weak, then gone
examples.3.vi: tiếng vọng yếu đi rồi mất hẳn

### new_words
id: 448327d6-b407-4c21-8574-704dcd955d2f
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: wall, soak_up, fade

## Chơi

> **Capstone bậc 4** (`arrange_board` `row`, `causal_chain`): sáu ô, ô một là ô mốc, năm thẻ bé đặt, **không nhãn mũi tên**, không ô trống làm mẫu. Chuỗi gộp cả chủ đề: cổ họng sói rung (bài 1) → tiếng tru đi qua không khí (bài 2) → chạm vách núi → dội lại (bài 6, bài này) → đi về, nhỏ dần (bài 4) → sói nghe tiếng vọng của chính mình (bài 2, câu q6).
> Bộ sáu thẻ giấy cắt vuông 1:1 cùng cảnh như ô Học `explore_own` (sói trên mỏm đá trái, vách núi phải, chạng vạng tím). Tiếng đi ra vàng hoe, tiếng vọng chàm, như bài 6. Kế chuỗi ếch–thỏ của bài 2 (bậc 1, bốn ô), nay dài gấp rưỡi và có đoạn quay về.
> Thẻ khó: "It hits the cliff" và "It bounces back" (khác nhau ở màu và hướng vòng cung); "It travels back, quieter" và "The wolf hears its echo" (khác ở chỗ vòng cung đã chạm tai chưa).
> Kiểm trùng Quiz: câu q4 xếp nơi chốn theo độ mạnh tiếng vọng, không xếp chuỗi.

### arrange
id: e2571d65-5740-49ff-9b61-79c816abda0c
type: arrange_board
version: 1
layout: row
prompt.en: How does the wolf hear its own echo?
prompt.vi: Con sói nghe được tiếng vọng của chính nó như thế nào?
fixed: arrange_s1
messages.start.en: The wolf's throat is set. Build the whole trip.
messages.start.vi: Cổ họng sói đã đặt sẵn. Em ghép cả đường đi của tiếng tru.
messages.done.en: Great! The howl went out, bounced, and came back.
messages.done.vi: Tuyệt! Tiếng tru đi ra, dội lại, rồi quay về.
> `prompt` tám từ; `start` năm và bốn từ; `done` tám từ. Chữ mới, **cần clip**.

#### slot arrange_s1
answer: arrange_throat

#### slot arrange_s2
answer: arrange_out

#### slot arrange_s3
answer: arrange_hit

#### slot arrange_s4
answer: arrange_bounce

#### slot arrange_s5
answer: arrange_back

#### slot arrange_s6
answer: arrange_hear

#### card arrange_throat
label.en: The wolf's throat shakes
label.vi: Cổ họng sói rung
image.brief: [hình vẽ] Giấy cắt style E (SK-097), thẻ vuông 1:1: con sói xám trên mỏm đá bên trái, ngửa cổ tru; hai vòng cung giấy mảnh sát quanh cổ họng; vách núi nâu đất bên phải, chưa có vòng nào gần vách. Không chữ, không mũi tên, không số.
image.alt.en: A howling wolf, small rings by its throat
image.alt.vi: Con sói đang tru, vòng nhỏ quanh cổ họng
> Thẻ ô mốc, không cần `feedback`.

#### card arrange_back
label.en: It travels back, quieter
label.vi: Tiếng đi về, nhỏ dần
feedback.en: The echo is on its way. Has it arrived yet?
feedback.vi: Tiếng vọng đang trên đường về. Nó đã tới chưa?
image.brief: [hình vẽ] Giấy cắt style E (SK-097), thẻ vuông 1:1, cùng cảnh: vài vòng cung chàm mảnh và nhạt dần ở khoảng giữa vách và sói, chưa chạm sói. Không chữ, không mũi tên, không số.
image.alt.en: Faint echo rings halfway back to the wolf
image.alt.vi: Vòng tiếng vọng mờ dần, đi được nửa đường về sói

#### card arrange_hit
label.en: It hits the cliff
label.vi: Tiếng chạm vách núi
feedback.en: The howl must reach something hard first. Where is it?
feedback.vi: Tiếng tru phải chạm vật cứng trước. Vật đó ở đâu?
image.brief: [hình vẽ] Giấy cắt style E (SK-097), thẻ vuông 1:1, cùng cảnh: vòng cung vàng hoe lớn nhất chạm vào mặt vách núi bên phải; chưa có vòng chàm nào. Không chữ, không mũi tên, không số.
image.alt.en: Big sound rings touching the cliff
image.alt.vi: Vòng âm thanh lớn chạm vào vách núi

#### card arrange_hear
label.en: The wolf hears its echo
label.vi: Sói nghe tiếng vọng
feedback.en: Is this the start of the trip, or the end?
feedback.vi: Đây là lúc tiếng tru mới bắt đầu, hay lúc đã về?
image.brief: [hình vẽ] Giấy cắt style E (SK-097), thẻ vuông 1:1, cùng cảnh: con sói đã ngậm miệng, tai dựng; một vòng cung chàm nhỏ, nhạt chạm tai sói. Không chữ, không mũi tên, không số.
image.alt.en: A faint echo ring reaching the wolf's ear
image.alt.vi: Vòng tiếng vọng nhạt chạm tới tai sói

#### card arrange_out
label.en: The howl travels through the air
label.vi: Tiếng tru đi qua không khí
feedback.en: Right after the throat shakes, what moves out?
feedback.vi: Ngay sau khi cổ họng rung, cái gì lan ra?
image.brief: [hình vẽ] Giấy cắt style E (SK-097), thẻ vuông 1:1, cùng cảnh: vòng cung vàng hoe to dần ở khoảng giữa sói và vách, chưa chạm vách. Không chữ, không mũi tên, không số.
image.alt.en: Sound rings spreading from the wolf toward the cliff
image.alt.vi: Vòng âm thanh lan từ sói về phía vách núi

#### card arrange_bounce
label.en: It bounces back
label.vi: Tiếng dội lại
feedback.en: The howl reached the cliff. What does hard rock do?
feedback.vi: Tiếng tru đã chạm vách. Đá cứng làm gì với nó?
image.brief: [hình vẽ] Giấy cắt style E (SK-097), thẻ vuông 1:1, cùng cảnh: sát mặt vách núi có vài vòng cung chàm đầu tiên quay ngược về phía sói, còn rõ màu. Không chữ, không mũi tên, không số.
image.alt.en: Echo rings starting back from the cliff
image.alt.vi: Vòng tiếng vọng bắt đầu dội ra từ vách núi
> `feedback` mọi thẻ tối đa mười từ, không gọi tên ô. Thẻ xếp lẫn trong kho; dev không xếp theo thứ tự đúng.

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Bốn format: `true_false` (q1, q5, q6), `fill_blank_bank` (q2), `multi_choice` (q3, **hai** đáp án đúng), `order_sequence` (q4, ba ảnh chụp). Dãy q1 tới q4 khác bài 6 (`single_choice` ở q1).
> Ảnh hiện trong lượt không lặp: w1 `explore_dolphin` (bài 6); w2 bốn ảnh *Thác nước và hẻm núi*; q1 `explore_cliffs`; q2 `explore_bat` (bài 6) và ba thẻ; q3 `explore_far` (bài 4) và bốn ảnh; q4 `explore_wood` (bài 2) và ba ảnh; q5 `tray_snow`; q6 `tray_wolf` (bài 1).

### q1
id: 471a6594-b40e-480f-9174-1ba928b9fdeb
format: true_false
version: 1
dok: 1
prompt.en: An echo is a sound that bounces back.
prompt.vi: Tiếng vọng là âm thanh dội ngược lại.
image.brief: Dùng lại hình `explore_cliffs`. Từ khoá tìm ảnh (EN): tall granite cliffs valley no people
image.alt.en: Tall rock cliffs on both sides of a valley
image.alt.vi: Vách đá cao dựng đứng hai bên thung lũng
answer: true
hint.en: Remember the wolf and the cliff.
hint.vi: Em nhớ con sói và vách núi.
explanation_correct.en: Yes! Hard walls bounce the sound back to us.
explanation_correct.vi: Đúng rồi! Vách cứng hắt âm thanh trở lại phía ta.
explanation_wrong.en: It is true. An echo is sound bouncing back.
explanation_wrong.vi: Câu này đúng. Tiếng vọng là âm thanh dội lại.
feedback_false.en: Think of the bat's clicks. What came back?
feedback_false.vi: Em nghĩ tới tiếng lách cách của dơi. Cái gì quay về?
> DOK 1: nhớ ô Học bài 6 và bài này. Tám từ EN.

### q2
id: 1e5b9c17-6ccd-445e-bb7b-68fbcd0144a7
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `explore_bat` ở bài `am-thanh-quanh-ta/doi-va-ca-heo-nhin-bang-am-thanh`. Từ khoá tìm ảnh (EN): bat flying at night mouth open echolocating
image.alt.en: A bat flying at night with its mouth open
image.alt.vi: Con dơi bay trong đêm, miệng hé mở
sentence.en: In a snowy forest, echoes quickly {1}.
sentence.vi: Trong rừng tuyết, tiếng vọng nhanh chóng {1}.
answers: q2_fade
hint.en: Soft snow soaks up sound. What happens to echoes?
hint.vi: Tuyết mềm hút bớt âm thanh. Tiếng vọng sẽ thế nào?
explanation_correct.en: Yes! Soft snow soaks up sound, so echoes fade.
explanation_correct.vi: Đúng rồi! Tuyết mềm hút âm thanh, nên tiếng vọng mất dần.
explanation_wrong.en: The answer is fade. Snow soaks up the sound.
explanation_wrong.vi: Đáp án là mất dần. Tuyết hút bớt âm thanh.
> Câu Từ mới (SK-047): ô trống là từ core `fade`. Ba thẻ cùng là động từ. Hình câu hỏi app ẩn.

#### bank q2_fade
label.en: fade
label.vi: mất dần
image.brief: Dùng lại hình `explore_soft`. Từ khoá tìm ảnh (EN): Denali first snow spruce forest
image.alt.en: Spruce trees covered in fresh snow
image.alt.vi: Rừng vân sam phủ tuyết mới

#### bank q2_bounce
label.en: bounce
label.vi: dội lại
feedback.en: Snow is soft. Hard rock bounces sound best.
feedback.vi: Tuyết mềm. Đá cứng mới hắt âm thanh tốt nhất.
image.brief: Dùng lại hình `explore_everything` ở bài `anh-sang-bong-va-cau-vong/mat-ho-guong-va-anh-sang-phan-chieu`. Từ khoá tìm ảnh (EN): layered sandstone sea cliff rough
image.alt.en: A rough, layered sandstone cliff by the sea
image.alt.vi: Vách đá cát nhiều lớp sần sùi bên bờ biển

#### bank q2_freeze
label.en: freeze
label.vi: đóng băng
feedback.en: Water can freeze. Sounds cannot.
feedback.vi: Nước có thể đóng băng. Âm thanh thì không.
image.brief: Dùng lại hình `explore_freeze` ở bài `nuoc-doi-dang/bang-tan-nuoc-dong-bang`. Từ khoá tìm ảnh (EN): frozen lake winter
image.alt.en: A frozen lake in winter
image.alt.vi: Mặt hồ đóng băng giữa mùa đông

### q3
id: 417fbfc4-6bc6-4cd6-8a3d-692080477245
format: multi_choice
version: 1
dok: 2
prompt.en: Where would a call make a strong echo?
prompt.vi: Ở đâu một tiếng gọi sẽ vọng lại rõ?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng
image.brief: Dùng lại hình `explore_far` ở bài `am-thanh-quanh-ta/to-va-nho-gan-va-xa`. Từ khoá tìm ảnh (EN): howling wolf Blacktail Deer Plateau
image.alt.en: A tiny wolf howling in a wide, snowy valley
image.alt.vi: Con sói nhỏ xíu tru giữa thung lũng tuyết rộng
hint.en: Look for hard rock walls.
hint.vi: Em tìm những vách đá cứng.
explanation_correct.en: Yes! The canyon and the cave both have hard rock walls.
explanation_correct.vi: Đúng rồi! Hẻm núi và hang đều có vách đá cứng.
explanation_wrong.en: The canyon and the cave. Hard walls bounce sound back.
explanation_wrong.vi: Đáp án là hẻm núi và hang. Vách cứng hắt âm thanh lại.
> DOK 2: áp ý một cho nơi mới. **Hai đáp án đúng.** Hai chỗ sai là nơi rộng, không có vách. Hình câu hỏi app ẩn.

#### option q3_canyon
correct: true
label.en: a deep canyon
label.vi: hẻm núi sâu
image.brief: Dùng lại hình `explore_canyon` ở bài `song-ho-va-vong-tuan-hoan-nuoc/thac-nuoc-va-hem-nui`. Từ khoá tìm ảnh (EN): Grand Canyon Colorado River from rim NPS
image.alt.en: A deep canyon with a green river far below
image.alt.vi: Hẻm núi sâu, dòng sông xanh tít dưới đáy

#### option q3_field
correct: false
feedback.en: A flat, open field has no walls to bounce sound.
feedback.vi: Cánh đồng phẳng, trống trải không có vách để hắt âm thanh.
label.en: a wide, flat field
label.vi: cánh đồng phẳng rộng
image.brief: Dùng lại hình `explore_sky` ở bài `nuoc-doi-dang/khong-khi-o-quanh-ta`. Từ khoá tìm ảnh (EN): clear blue sky flat grassy field
image.alt.en: A clear sky over a flat, grassy field
image.alt.vi: Bầu trời trong trên cánh đồng cỏ phẳng

#### option q3_cave
correct: true
label.en: a big cave
label.vi: hang lớn
image.brief: Dùng lại hình `explore_cave`. Từ khoá tìm ảnh (EN): Sentinel Cave sun beam lava tube
image.alt.en: A big rock cave with a beam of sunlight
image.alt.vi: Hang đá lớn có một cột nắng rọi vào

#### option q3_desert
correct: false
feedback.en: The sound spreads out. There is no wall nearby.
feedback.vi: Âm thanh toả ra khắp nơi. Gần đó không có vách nào.
label.en: an open desert
label.vi: sa mạc trống trải
image.brief: Dùng lại hình `explore_recall` ở bài `cay-song-the-nao/cay-thich-nghi-voi-noi-kho`. Từ khoá tìm ảnh (EN): dry desert few yellow flowers
image.alt.en: A dry desert with a few yellow flowers
image.alt.vi: Sa mạc khô có vài khóm hoa vàng
> `explore_canyon` của *Thác nước và hẻm núi* là ảnh món `tray_grand` ở bài gốc (cùng một ảnh).

### q4
id: 6ede9ee0-f6f9-422e-9f5c-640a4c757308
format: order_sequence
version: 1
dok: 2
prompt.en: Order these places from strongest echo to weakest.
prompt.vi: Em xếp các nơi này từ tiếng vọng rõ nhất tới yếu nhất.
image.brief: Dùng lại hình `explore_wood` ở bài `am-thanh-quanh-ta/am-thanh-di-toi-tai`. Từ khoá tìm ảnh (EN): woodpecker clinging to branch lichen
image.alt.en: A woodpecker clinging to a branch with lichen
image.alt.vi: Chim gõ kiến bám trên cành cây có địa y
answer: q4_rock, q4_forest, q4_snow
hint.en: Hard rock bounces most. Soft snow soaks up most.
hint.vi: Đá cứng hắt lại nhiều nhất. Tuyết mềm hút nhiều nhất.
explanation_correct.en: Yes! Bare rock, then a leafy forest, then soft snow.
explanation_correct.vi: Đúng rồi! Vách đá trơ, rồi rừng nhiều lá, rồi tuyết mềm.
explanation_wrong.en: Rock wall first, then the forest, then the snowy forest.
explanation_wrong.vi: Vách đá trước, rồi khu rừng, rồi rừng tuyết.
> DOK 2: áp ý một và ý ba, xếp theo mức. Ba ảnh chụp cùng kiểu (cảnh ngoài trời, chụp ngang). Hình câu hỏi app ẩn.
> [CẦN KIỂM] Rừng lá có thân cây phản xạ một phần, lá và nền rừng hút một phần, nên tiếng vọng yếu hơn vách đá trơ nhưng mạnh hơn rừng phủ tuyết mới. Nguồn (chưa mở): Encyclopaedia Britannica, "Sound: absorption"; U.S. National Park Service, "Soundscapes". Nếu chuyên gia thấy thứ tự rừng và rừng tuyết chưa chắc, đổi mục giữa thành bãi cỏ thưa.

#### item q4_snow
label.en: Snowy forest
label.vi: Rừng tuyết
image.brief: [ảnh] Rừng cây phủ tuyết mùa đông gần lối vào vườn quốc gia Denali (NPS, phạm vi công cộng), ảnh riêng: không dùng lại `explore_soft` vì thẻ từ `q2_fade` đã hiện ảnh đó trong cùng lượt Quiz. Không người, không chữ. Từ khoá tìm ảnh (EN): Denali entrance forest winter scene
image.alt.en: A forest of snowy trees in winter
image.alt.vi: Khu rừng cây phủ tuyết mùa đông

#### item q4_rock
label.en: Bare rock wall
label.vi: Vách đá trơ
image.brief: [ảnh] Vách đá trơ dựng đứng ở hẻm Santa Elena (Big Bend, phạm vi công cộng), cắt phần trên, bỏ xuồng và người; không người leo, không dây, không chữ khắc. Khác ảnh `explore_cliffs` (thung lũng hai vách). Từ khoá tìm ảnh (EN): bare smooth rock cliff face no vegetation
image.alt.en: A bare, smooth rock wall
image.alt.vi: Vách đá trơ, nhẵn
> Ảnh mới, một chỗ. `q4_snow` cũng là ảnh mới một chỗ (đổi 03/12).

#### item q4_forest
label.en: Leafy forest
label.vi: Rừng nhiều lá
image.brief: Dùng lại hình `explore_forest` ở bài `anh-sang-bong-va-cau-vong/anh-sang-di-theo-duong-thang`. Từ khoá tìm ảnh (EN): dense rainforest interior dim light tall trunks
image.alt.en: Tall trees and dim light inside a rainforest
image.alt.vi: Cây cao và ánh sáng lờ mờ trong rừng mưa

### q5
id: 1bdae233-4776-42d2-a8b2-51338af94196
format: true_false
version: 1
dok: 2
prompt.en: Fresh snow makes echoes stronger.
prompt.vi: Tuyết mới rơi làm tiếng vọng mạnh hơn.
image.brief: Dùng lại hình `tray_snow` ở bài `anh-sang-bong-va-cau-vong/nguon-sang-trong-tu-nhien`. Từ khoá tìm ảnh (EN): snowy mountain peak bright sunshine blue sky
image.alt.en: A snowy mountain peak shining in the sun
image.alt.vi: Đỉnh núi tuyết sáng loá dưới nắng
answer: false
hint.en: Is fresh snow hard or soft?
hint.vi: Tuyết mới rơi cứng hay mềm?
explanation_correct.en: Yes! Soft snow soaks up sound. Echoes get weaker.
explanation_correct.vi: Đúng rồi! Tuyết mềm hút âm thanh. Tiếng vọng yếu đi.
explanation_wrong.en: It is false. Snow soaks up sound, so echoes fade.
explanation_wrong.vi: Câu này sai. Tuyết hút âm thanh, nên tiếng vọng mất dần.
feedback_true.en: The rocks are hard. But what covers them now?
feedback_true.vi: Đá thì cứng. Nhưng giờ thứ gì phủ lên đá?
> DOK 2: áp ý ba vào cảnh mới (núi đá phủ tuyết): bé phải nhận ra tuyết phủ lên đá cứng. Năm từ EN.

### q6
id: 1e3c7461-9fa8-4ece-84dd-4af2ab1a91ef
format: true_false
version: 1
dok: 3
misconception: echo_is_new_sound
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: The cliff sent back a howl. So cliffs make sounds.
statement.vi: Vách núi gửi lại một tiếng tru. Vậy vách núi tự tạo ra âm thanh.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `tray_wolf` ở bài `am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong`. Từ khoá tìm ảnh (EN): grey wolf howling side view
image.alt.en: A grey wolf howling with its head up
image.alt.vi: Con sói xám ngửa cổ tru
hint.en: Whose howl was it in the first place?
hint.vi: Lúc đầu, tiếng tru ấy là của ai?
explanation_correct.en: An echo is your own sound bouncing back.
explanation_correct.vi: Tiếng vọng là âm thanh của chính em dội ngược lại.
explanation_wrong.en: Na mixed it up. The wolf howled. The cliff only bounced it.
explanation_wrong.vi: Na nhầm rồi. Sói tru. Vách núi chỉ hắt tiếng tru lại.
feedback_true.en: Does a cliff shake by itself to make a sound?
feedback_true.vi: Vách núi có tự rung để tạo ra tiếng không?
> DOK 3: bắt lỗi "tiếng vọng là tiếng mới của vách"; `feedback_true` nối bài 1 (mọi âm thanh bắt đầu từ vật rung). Lời Na hai câu, bảy và bốn từ. `explanation_correct` đúng chữ `correction` của `echo_is_new_sound` (cũng là câu ô Học Your own sound).

## Từ vựng

### wall
id: 1b794c72-4c2d-4c21-95e7-c3458828335c
tier: core
term.en: wall
term.vi: vách đá
example.en: Sound bounces off a hard rock wall.
example.vi: Âm thanh dội lại từ vách đá cứng.
image.brief: Dùng lại hình `explore_cliffs`. Từ khoá tìm ảnh (EN): tall granite cliffs valley no people
image.alt.en: Tall rock cliffs on both sides of a valley
image.alt.vi: Vách đá cao dựng đứng hai bên thung lũng

### soak_up
id: 0742410c-0ae1-4747-98d5-b6c0ad47f3de
tier: core
term.en: soak up
term.vi: hút, thấm (hút bớt)
example.en: Thick moss soaks up sound.
example.vi: Lớp rêu dày hút bớt âm thanh.
image.brief: Dùng lại hình `explore_moss` ở bài `cay-song-the-nao/re-hut-nuoc`. Từ khoá tìm ảnh (EN): soft green moss cushion on rock
image.alt.en: A soft green cushion of moss on a rock
image.alt.vi: Đệm rêu xanh mềm trên hòn đá

### fade
id: d42b6bd0-1e61-494b-b952-4c9aef117699
tier: core
term.en: fade
term.vi: mất dần, nhạt dần
example.en: The echo fades as it travels back.
example.vi: Tiếng vọng nhỏ dần trên đường quay về.
image.brief: Dùng lại hình `explore_own`. Từ khoá tìm ảnh (EN): paper cut wolf howl bouncing off cliff
image.alt.en: A wolf's howl bouncing back from a cliff
image.alt.vi: Tiếng tru của sói dội lại từ vách núi

### howl
id: ea7a1b82-1db4-4aaf-b4a6-80100d70efbb
tier: extra
term.en: howl
term.vi: tiếng tru; tru
example.en: The wolf's howl came back as an echo.
example.vi: Tiếng tru của sói vọng lại thành tiếng vọng.
image.brief: Dùng lại hình `tray_wolf` ở bài `am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong`. Từ khoá tìm ảnh (EN): grey wolf howling side view
image.alt.en: A grey wolf howling with its head up
image.alt.vi: Con sói xám ngửa cổ tru
> Không lấy "bounce" (từ `core` *Cần ánh sáng để nhìn thấy*), "cave" (*Đá bị bào mòn theo thời gian*), "cliff", "canyon" (*Thác nước và hẻm núi*) làm từ mới lần hai; các từ ấy chỉ dùng trong câu.

## Thưởng

### singing_dunes_card
id: 046f9e00-9902-4f7a-9055-f60c74e188dd
set: nature_sounds
rarity: rare
name.en: Singing dunes
name.vi: Cồn cát biết hát
tag.en: A rare desert song
tag.vi: Tiếng hát hiếm có của sa mạc
fact.en: When sand slides down some dunes, they boom like drums.
fact.vi: Khi cát trượt xuống sườn vài cồn cát, cồn cát kêu ù ù như tiếng trống.
image.brief: [ảnh] Một cồn cát cao, sườn dốc, cát chảy thành vệt xuống từ đỉnh, nắng chiều, chụp ngang (ví dụ cồn cát Kelso, Mỹ, hay cồn cát ở Ma-rốc, Ô-man); không người, không xe, không dấu chân, không chữ. Thẻ vuông. Khác ảnh đồi cát `w2_desert` của bài 3. Từ khoá tìm ảnh (EN): sand avalanche on steep dune slip face Kelso dunes
image.alt.en: Sand sliding down the steep side of a dune
image.alt.vi: Cát trượt xuống sườn dốc của cồn cát
> **Thẻ hiếm duy nhất** của bộ `nature_sounds`. Lý do: khoảng ba mươi nơi trên thế giới mới có cồn cát biết hát; là âm thanh tự nhiên lạ, không phải con vật.
> [CẦN KIỂM] Cồn cát "hát" hay "gầm" khi lớp cát khô trượt xuống sườn dốc; có ở khoảng ba mươi nơi. Nguồn (chưa mở): Andreotti 2004, "The song of dunes as a wave-particle mode locking", Physical Review Letters; U.S. National Park Service, "Kelso Dunes, Mojave National Preserve". Số "ba mươi" chỉ ở ghi chú, không ở chữ bé nghe.

## Ghi chú cho hoạ sĩ

- **Hình giấy cắt style E (bảy):**
  - Ô Học `explore_own`: sói trên mỏm đá trái, vách núi phải, chạng vạng tím; vòng ra vàng hoe, vòng về chàm nhỏ hơn.
  - Chơi capstone, sáu thẻ vuông 1:1 cùng cảnh với `explore_own`: cổ họng sói rung; vòng vàng hoe lan giữa sói và vách; vòng vàng hoe chạm vách; vòng chàm đầu tiên rời vách (còn đậm); vòng chàm nhạt ở nửa đường về; vòng chàm nhạt chạm tai sói (sói đã ngậm miệng).
  - **Không mũi tên, không chữ, không số.** Phân biệt các thẻ bằng vị trí, màu, độ nhạt của vòng cung. Màu tiếng ra và tiếng vọng giống bài 6.
- **Ảnh mới (sáu, đã chọn 03/12):** ô Học `explore_cliffs` (thung lũng Yosemite, hai vách granit, có cây), `explore_cave` (hang ống dung nham Sentinel có cột nắng, không phải hang đá vôi có nhũ), `explore_soft` (rừng vân sam phủ tuyết mới, Denali); mục `q4_rock` (vách đá trơ hẻm Santa Elena), `q4_snow` (rừng tuyết gần lối vào Denali, ảnh riêng); thẻ `singing_dunes_card`.
- **Ảnh mượn:** `explore_dolphin`, `explore_bat` (bài 6); `tray_gorge`, `tray_forest_falls`, `q1_rapids`, `explore_recall`, `explore_canyon` (*Thác nước và hẻm núi*); `explore_everything` (*Mặt hồ, gương và ánh sáng phản chiếu*); `explore_freeze` (*Băng tan, nước đóng băng*); `explore_far` (bài 4); `explore_sky` (*Không khí ở quanh ta*); `explore_recall` (*Cây thích nghi với nơi khó*); `explore_wood` (bài 2); `explore_forest` (*Ánh sáng đi theo đường thẳng*); `tray_snow` (*Nguồn sáng trong tự nhiên*); `tray_wolf` (bài 1); `explore_moss` (*Rễ hút nước*).
- **Số chỗ dùng mỗi ảnh (tối đa ba):** `explore_cliffs` ba (ô Học, hình câu q1, từ wall); `explore_soft` hai (ô Học, thẻ từ q2; mục q4 có ảnh riêng); `explore_cave` hai (ô Học, lựa chọn q3); `explore_own` hai (ô Học, từ fade); `tray_wolf` (bài 1) hai (hình câu q6, từ howl).
- **Đúng khoa học và an toàn:** không người trong hang, không người leo vách, không ai đang hét; cồn cát không xe, không người trượt cát.
- **Màu:** Học: Vách núi `nau_dat`, Tiếng của chính mình `cham`, Hang lớn `gi_dong`, Nơi mềm xốp `do_son`.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm, có `fact`), `word_list` (wall, soak_up, fade).
  - Chơi: `arrange_board` `layout: row`, **sáu ô**, `fixed: arrange_s1`, năm thẻ bé đặt, không `arrow.*`. Capstone bậc 4 (đánh dấu ở `_topic.md › ## Lộ trình`). `thinking_tool: causal_chain`.
  - Khởi động: w1 `true_false` Đúng (trỏ bài 6), w2 `single_choice` (trỏ *Thác nước và hẻm núi*).
  - Quiz: `true_false` (q1 Đúng), `fill_blank_bank` (q2), `multi_choice` (q3, bốn lựa chọn, **hai** đúng), `order_sequence` (q4, ba ảnh chụp), `true_false` (q5 Sai; q6 Sai, `speaker: na`, `misconception: echo_is_new_sound`). DOK 1, 1, 2, 2, 2, 3.
- **Hai key `explore_recall` khác nhau trong lượt:** của *Thác nước và hẻm núi* (hình câu w2, ẩn) và của *Cây thích nghi với nơi khó* (lựa chọn q3): cùng key, khác bài, khác ảnh.
- **Key từ `soak_up`** có dấu gạch dưới; `term.en` là "soak up" (hai chữ). Kiểm `term_keys` khớp.
- **Màn Chơi, ví dụ để kiểm:** đặt "The wolf hears its echo" ở ô hai → Kiểm tra → thẻ về kho, in `feedback` "Is this the start of the trip, or the end?"; đặt đúng sáu ô → `done`.
- **Giọng đọc:** nghe thử VI "vọng đi vọng lại", "ù ù", "mất dần", "granit" (không có trong chữ bé nghe); EN "echo", "canyon", "soak up", "fade", "dunes".
- **Từ EN có thể ngoài Starters/Movers:** echo, cliff, canyon, bounce, soak up, fade, cave, swiftlet, oilbird, dune, howl, quieter.
