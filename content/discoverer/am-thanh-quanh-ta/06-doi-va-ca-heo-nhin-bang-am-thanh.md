---
id: be0a9e44-5b78-400b-8f75-502b2e204c10
topic: am-thanh-quanh-ta
slug: doi-va-ca-heo-nhin-bang-am-thanh
order: 6
stage: apply
est_minutes: 9
sensitive: false
archived: false
ai_draft: true
thinking_tool: feedback_loop
---

## Tiêu đề
en: Bats and dolphins use echoes
vi: Dơi và cá heo "nhìn" bằng âm thanh
> Khớp từng chữ danh mục (`content/syllabus.json`, key `introduction-to-sound`, bài 6). Dấu ngoặc kép trong tên VI giữ nguyên; dev kiểm parser và TTS đọc không vấp.

## Mục tiêu
en: I can explain how bats and dolphins use echoes.
vi: Em giải thích được dơi và cá heo dùng tiếng vọng thế nào.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-097, ngày 03/12/2026. Mọi dòng `id:` để trống.
> Bài mở rộng, không có lesson Oak. Bản rà 20/11: dơi và cá heo thuộc bài này (#13/6); bài 7 lo tiếng vọng ở vách núi, hang. Không dùng chữ "định vị bằng tiếng vang" trong câu bé nghe (từ khó); chỉ "click" và "echo".
> Bài trước tiếng vọng đầy đủ (bài 7): ở đây chỉ cần "tiếng vọng là âm thanh dội lại", đủ để hiểu dơi, cá heo.

## Ý chính
1.en: Bats click and listen for echoes to find food.
1.vi: Dơi phát tiếng lách cách rồi nghe tiếng vọng để tìm mồi.
2.en: Dolphins click to find fish in murky water.
2.vi: Cá heo phát tiếng lách cách để tìm cá trong nước đục.
3.en: A quick echo means close. A slow echo means far.
3.vi: Tiếng vọng về nhanh là vật ở gần. Tiếng vọng về chậm là vật ở xa.
> Từ con vật cụ thể (dơi, cá heo) tới quy luật thời gian của tiếng vọng. Chín; tám; năm và năm từ.
> [CẦN KIỂM] Phần lớn loài dơi ăn côn trùng và cá heo dùng tiếng vọng để tìm mồi, tìm đường; tiếng vọng về càng muộn thì vật càng xa. Nguồn (chưa mở): Bat Conservation International, "Echolocation"; NOAA Fisheries, "Bottlenose dolphin"; Smithsonian Ocean, "Echolocation".

## Khởi động

> Hai câu, DOK một, hai format. Bài này là bài thứ chín mươi của Discoverer.
> - w1 ôn bài 5 (hôm trước): rung chậm thì tiếng thấp (đáp án Sai). Nối sang "tiếng lách cách của dơi rất cao".
> - w2 ôn *Mặt hồ, gương và ánh sáng phản chiếu* (bảy bài trước, mốc "khoảng một tuần"): ánh sáng dội lại trên mặt lặng. Bài này: âm thanh cũng dội lại.

### w1
id: 4b16fccd-aa68-407f-972a-35b06e8878d5
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: am-thanh-quanh-ta/am-cao-va-am-thap
prompt.en: Slow vibrations make high sounds.
prompt.vi: Rung chậm thì tiếng cao.
image.brief: Dùng lại hình `explore_speed` ở bài `am-thanh-quanh-ta/am-cao-va-am-thap`. Từ khoá tìm ảnh (EN): paper cut mosquito frog sound rings
image.alt.en: Close rings by a mosquito, wide rings by a frog
image.alt.vi: Vòng âm thanh dày quanh con muỗi, thưa quanh con ếch
answer: false
hint.en: Remember the mosquito's whine and the bullfrog's croak.
hint.vi: Em nhớ tiếng vo ve của muỗi và tiếng kêu của ễnh ương.
explanation_correct.en: Yes! Fast vibrations make high sounds. Slow ones sound low.
explanation_correct.vi: Đúng rồi! Rung nhanh thì tiếng cao. Rung chậm thì tiếng thấp.
explanation_wrong.en: It is false. Slow vibrations make low sounds.
explanation_wrong.vi: Câu này sai. Rung chậm thì tiếng thấp.
feedback_true.en: Think of the bullfrog. Is its slow croak high?
feedback_true.vi: Em nghĩ tới ễnh ương. Tiếng kêu rung chậm có cao không?
> Hình câu là hình giấy cắt; câu Đúng/Sai không có lựa chọn ảnh nên không lẫn kiểu hình.

### w2
id: 2399e2ce-3f9b-4595-a43a-99b261a6cda5
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: anh-sang-bong-va-cau-vong/mat-ho-guong-va-anh-sang-phan-chieu
prompt.en: Which one shows a clear reflection?
prompt.vi: Hình nào cho thấy hình phản chiếu rõ?
image.brief: Dùng lại hình `explore_ripples` ở bài `anh-sang-bong-va-cau-vong/mat-ho-guong-va-anh-sang-phan-chieu`. Từ khoá tìm ảnh (EN): ripples breaking tree reflection pond
image.alt.en: Ripples breaking up the trees' reflection
image.alt.vi: Sóng gợn làm vỡ hình hàng cây phản chiếu
hint.en: Look for water that is smooth and still.
hint.vi: Em tìm mặt nước nhẵn và lặng.
explanation_correct.en: Yes! Still water bounces light back clearly.
explanation_correct.vi: Đúng rồi! Nước lặng hắt ánh sáng lại thật rõ.
explanation_wrong.en: The heron on the calm pond. Still water reflects clearly.
explanation_wrong.vi: Đáp án là con diệc trên ao lặng. Nước lặng phản chiếu rõ.
> Ba ảnh mượn, `alt` chép đúng chỗ gốc. Hình câu hỏi app ẩn. Câu này trùng chữ câu q1 của bài gốc; được vì là câu ôn (`recall_from`), lựa chọn khác.

#### option w2_heron
correct: true
label.en: a heron on a calm pond
label.vi: con diệc trên ao lặng
image.brief: Dùng lại hình `tray_heron` ở bài `anh-sang-bong-va-cau-vong/mat-ho-guong-va-anh-sang-phan-chieu`. Từ khoá tìm ảnh (EN): heron standing in calm water reflection
image.alt.en: A heron and its clear reflection in a pond
image.alt.vi: Con diệc và hình phản chiếu rõ trên mặt ao

#### option w2_windy
correct: false
feedback.en: The wind makes ripples. They break the picture.
feedback.vi: Gió làm mặt nước gợn sóng. Hình phản chiếu bị vỡ.
label.en: a windy lake
label.vi: hồ có gió
image.brief: Dùng lại hình `tray_windy` ở bài `anh-sang-bong-va-cau-vong/mat-ho-guong-va-anh-sang-phan-chieu`. Từ khoá tìm ảnh (EN): choppy lake water wind waves no reflection
image.alt.en: Choppy water on a windy lake
image.alt.vi: Mặt hồ gợn sóng lăn tăn vì gió

#### option w2_bark
correct: false
feedback.en: Bark is rough. It scatters the light.
feedback.vi: Vỏ cây sần sùi. Nó làm ánh sáng toả lung tung.
label.en: tree bark
label.vi: vỏ cây
image.brief: Dùng lại hình `tray_bark` ở bài `anh-sang-bong-va-cau-vong/mat-ho-guong-va-anh-sang-phan-chieu`. Từ khoá tìm ảnh (EN): rough tree bark close up sunlight texture
image.alt.en: Rough, cracked tree bark up close
image.alt.vi: Vỏ cây sần sùi, nứt nẻ chụp gần

## Học

> Bốn ô: tiếng vọng là gì (giấy cắt), dơi (ý một), cá heo (ý hai), gần và xa (ý ba, giấy cắt).
> Ghép ý chính với ô: ý một ghép ô Bats; ý hai ghép ô Dolphins; ý ba ghép ô Near or far (đều nguyên câu). Ô What is an echo? chung "echo" với các ý (một từ). Nhờ dev chạy `validate --key-points`.

### explore
id: 85ecb5dd-b893-4131-af92-faa459a3d467
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_echo
label.en: What is an echo?
label.vi: Tiếng vọng là gì?
color: cham
sentence.en: An echo is a sound that bounces back to you.
sentence.vi: Tiếng vọng là âm thanh dội ngược lại phía em.
fact.en: Bat clicks are often too high for people to hear.
fact.vi: Tiếng lách cách của dơi thường cao tới mức người không nghe được.
> [CẦN KIỂM] Phần lớn tiếng định vị của dơi là siêu âm, cao hơn ngưỡng tai người. Nguồn (chưa mở): Bat Conservation International, "Echolocation"; Encyclopaedia Britannica, "Echolocation". Nối bài 5 (rung nhanh, tiếng cao).
image.brief: [hình vẽ] Giấy cắt style E (SK-097), khung Học: đêm tím sẫm; một con dơi giấy cắt bay bên trái, miệng mở; bên phải một vách đá xám; giữa dơi và vách là các vòng cung giấy mảnh màu vàng hoe toả từ miệng dơi, sát vách thì có các vòng cung màu chàm quay ngược về phía dơi. Không chữ, không mũi tên, không số. Từ `echo` dùng lại (hai chỗ).
image.alt.en: A bat's sound rings bouncing back from a rock wall
image.alt.vi: Vòng âm thanh của dơi dội lại từ vách đá
examples.1.en: the bat sends out a click
examples.1.vi: dơi phát ra một tiếng lách cách
examples.2.en: the click hits something and bounces
examples.2.vi: tiếng lách cách chạm vào vật và dội lại
examples.3.en: the bat hears the echo come back
examples.3.vi: dơi nghe tiếng vọng quay về

#### group explore_bat
label.en: Bats
label.vi: Dơi
color: vang_hoe
sentence.en: Bats click and listen for echoes to find food.
sentence.vi: Dơi phát tiếng lách cách rồi nghe tiếng vọng để tìm mồi.
fact.en: A bat can catch hundreds of insects each night.
fact.vi: Mỗi đêm, con dơi có thể bắt hàng trăm con côn trùng.
> [CẦN KIỂM] Dơi nâu nhỏ (*Myotis lucifugus*) và nhiều loài dơi ăn côn trùng bắt hàng trăm con mồi nhỏ mỗi đêm. Nguồn (chưa mở): U.S. Fish and Wildlife Service, "Bats: natural pest control"; Bat Conservation International, "Little brown bat".
image.brief: [ảnh] Một con dơi ăn côn trùng đang bay ban đêm, cánh dang rộng, miệng hé mở, nền tối, chụp bằng đèn chớp; không người, không tay, không lồng, không chữ; không cảnh đang cắn mồi. Thẻ từ `q2_echo` dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): bat flying at night mouth open echolocating
image.alt.en: A bat flying at night with its mouth open
image.alt.vi: Con dơi bay trong đêm, miệng hé mở
examples.1.en: a bat flies out at night
examples.1.vi: dơi bay ra ngoài lúc đêm
examples.2.en: it clicks again and again
examples.2.vi: nó phát tiếng lách cách liên tục
examples.3.en: echoes show it where a moth is
examples.3.vi: tiếng vọng cho nó biết con bướm đêm ở đâu

#### group explore_dolphin
label.en: Dolphins
label.vi: Cá heo
color: gi_dong
sentence.en: Dolphins click to find fish in murky water.
sentence.vi: Cá heo phát tiếng lách cách để tìm cá trong nước đục.
fact.en: Dolphins can find a fish hidden under the sand.
fact.vi: Cá heo tìm được cả con cá trốn dưới cát.
> [CẦN KIỂM] Cá heo mũi chai dùng tiếng vọng tìm cá vùi dưới cát đáy biển. Nguồn (chưa mở): NOAA Fisheries, "Common bottlenose dolphin"; Smithsonian Ocean, "Dolphins and echolocation"; Rossbach và Herzing 1997, Marine Mammal Science.
image.brief: [ảnh] Ba con cá heo mũi chai bơi dưới nước biển xanh, chụp ngang dưới nước ngoài tự nhiên; không người, không thợ lặn, không bể nuôi, không chữ. Lựa chọn `q3_dolphin` và từ `click` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): bottlenose dolphins underwater wild
image.alt.en: Dolphins swimming under the sea
image.alt.vi: Đàn cá heo bơi dưới biển
examples.1.en: in murky water, eyes see very little
examples.1.vi: trong nước đục, mắt thấy rất ít
examples.2.en: a dolphin's clicks travel well in water
examples.2.vi: tiếng lách cách của cá heo đi tốt trong nước
examples.3.en: echoes come back from a fish
examples.3.vi: tiếng vọng dội lại từ con cá

#### group explore_distance
label.en: Near or far
label.vi: Gần hay xa
color: do_son
sentence.en: A quick echo means close. A slow echo means far.
sentence.vi: Tiếng vọng về nhanh là vật ở gần. Tiếng vọng về chậm là vật ở xa.
fact.en: Some moths can hear bat clicks and dodge away.
fact.vi: Có loài bướm đêm nghe được tiếng dơi và né đi.
> [CẦN KIỂM] Nhiều loài bướm đêm có tai nghe được siêu âm của dơi và bay né; vài loài còn phát tiếng lách cách gây nhiễu. Nguồn (chưa mở): Encyclopaedia Britannica, "Moth: hearing"; Corcoran, Barber và Conner 2009, "Tiger moth jams bat sonar", Science.
image.brief: [hình vẽ] Giấy cắt style E (SK-097), khung Học, đêm tím sẫm: một con dơi bên trái; một con bướm đêm gần dơi, một con bướm đêm xa ở mép phải; các vòng cung giấy mảnh từ dơi tới hai con bướm; vòng cung dội về từ con gần ngắn, từ con xa dài. Không chữ, không mũi tên, không số. Hình câu q4 (app ẩn) và từ `moth` dùng lại (ba chỗ).
image.alt.en: A bat, a near moth and a far moth
image.alt.vi: Con dơi, một con bướm đêm ở gần và một con ở xa
examples.1.en: a near moth sends a quick echo
examples.1.vi: bướm đêm ở gần gửi tiếng vọng về nhanh
examples.2.en: a far moth sends a slow echo
examples.2.vi: bướm đêm ở xa gửi tiếng vọng về chậm
examples.3.en: the bat flies toward the echo
examples.3.vi: dơi bay về phía tiếng vọng

### new_words
id: 93f530e4-367e-4140-a98a-7c7cabb5c22e
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: echo, click, murky

## Chơi

> Ráp vòng `arrange_board` `cycle` "Vòng săn mồi của dơi" (`feedback_loop`), bậc 3 theo lộ trình: mũi tên có nhãn. Bốn ô theo chiều mũi tên: Dơi phát tiếng lách cách (ô mốc, đặt sẵn) → Tiếng chạm con bướm đêm → Tiếng vọng dội về → Dơi nghe tiếng vọng; rồi quay lại dơi phát tiếng mới, gần con mồi hơn. Mũi tên ô một mang mũi tên từ ô bốn về, như *Cây mới từ cành, từ củ*.
> Nhãn mũi tên: "clicks again" · "kêu lần nữa" (ô bốn → ô một), "flies out" · "bay ra" (ô một → ô hai), "bounces back" · "dội lại" (ô hai → ô ba), "reaches its ears" · "tới tai" (ô ba → ô bốn).
> Nền: giấy cắt style E mới, khung 5:6. Bốn thẻ giấy cắt vuông 1:1 cùng cảnh, cùng con dơi và con bướm đêm; vòng cung âm thanh vẽ theo kiểu bài 1, bài 2 (không mũi tên).
> Kiểm trùng Quiz: câu q4 xếp ba con bướm đêm theo khoảng cách, không xếp vòng săn.

### arrange
id: ae0f6eb4-a874-481c-97f4-326cd3407877
type: arrange_board
version: 1
layout: cycle
prompt.en: Finish the bat's hunting loop. What comes next?
prompt.vi: Em ghép tiếp vòng săn mồi của dơi. Tiếp theo là gì?
fixed: arrange_s1
background_image.brief: [hình vẽ] Giấy cắt style E (SK-097), khung 5:6: đêm tím sẫm trên một bìa rừng; trăng khuyết ở góc trên phải; góc dưới trái là cửa hang tối; ngọn cây đen dọc mép dưới; giữa vòng để trống. Không chữ, không mũi tên, không số, không người.
background_image.alt.en: A night sky over a forest edge and a cave
background_image.alt.vi: Bầu trời đêm trên bìa rừng và cửa hang
messages.start.en: The bat's click is set. Follow the arrows round.
messages.start.vi: Tiếng lách cách của dơi đã đặt sẵn. Em đi theo mũi tên một vòng nhé.
messages.done.en: Great! Each echo helps the bat click again, closer.
messages.done.vi: Tuyệt! Mỗi tiếng vọng giúp dơi kêu tiếp và bay lại gần hơn.
> `prompt` năm và bốn từ; `start` năm và bốn từ; `done` tám từ. Chữ mới, **cần clip** EN và VI.

#### slot arrange_s1
answer: arrange_click
arrow.en: clicks again
arrow.vi: kêu lần nữa

#### slot arrange_s2
answer: arrange_hit
arrow.en: flies out
arrow.vi: bay ra

#### slot arrange_s3
answer: arrange_bounce
arrow.en: bounces back
arrow.vi: dội lại

#### slot arrange_s4
answer: arrange_hear
arrow.en: reaches its ears
arrow.vi: tới tai

#### card arrange_hear
label.en: The bat hears the echo
label.vi: Dơi nghe tiếng vọng
feedback.en: The echo has come back. Who catches it?
feedback.vi: Tiếng vọng đã quay về. Ai đón lấy nó?
image.brief: [hình vẽ] Giấy cắt style E (SK-097), thẻ vuông 1:1, đêm tím sẫm: con dơi bên trái, hai tai dựng, vài vòng cung giấy màu chàm chạm tai dơi; con bướm đêm nhỏ ở bên phải. Không chữ, không mũi tên, không số.
image.alt.en: Echo rings reaching the bat's ears
image.alt.vi: Vòng tiếng vọng chạm tới tai dơi

#### card arrange_click
label.en: The bat clicks
label.vi: Dơi phát tiếng lách cách
image.brief: [hình vẽ] Giấy cắt style E (SK-097), thẻ vuông 1:1, cùng cảnh: con dơi há miệng, vài vòng cung giấy vàng hoe nhỏ ngay trước miệng; con bướm đêm ở bên phải, chưa có vòng cung nào gần nó. Không chữ, không mũi tên, không số.
image.alt.en: A bat clicking, small sound rings by its mouth
image.alt.vi: Dơi phát tiếng, vòng âm thanh nhỏ trước miệng
> Thẻ ô mốc, không cần `feedback`.

#### card arrange_bounce
label.en: The echo bounces back
label.vi: Tiếng vọng dội lại
feedback.en: The click hit the moth. What happens next?
feedback.vi: Tiếng lách cách đã chạm con bướm đêm. Rồi sao nữa?
image.brief: [hình vẽ] Giấy cắt style E (SK-097), thẻ vuông 1:1, cùng cảnh: vài vòng cung giấy màu chàm toả từ con bướm đêm về phía dơi, ở khoảng giữa hai con, chưa chạm dơi. Không chữ, không mũi tên, không số.
image.alt.en: Echo rings moving from the moth back toward the bat
image.alt.vi: Vòng tiếng vọng đi từ bướm đêm về phía dơi

#### card arrange_hit
label.en: The click hits a moth
label.vi: Tiếng chạm con bướm đêm
feedback.en: The click flies out first. Where does it go?
feedback.vi: Tiếng lách cách bay ra trước. Nó đi tới đâu?
image.brief: [hình vẽ] Giấy cắt style E (SK-097), thẻ vuông 1:1, cùng cảnh: các vòng cung giấy vàng hoe to dần, vòng lớn nhất chạm vào con bướm đêm bên phải. Không chữ, không mũi tên, không số.
image.alt.en: Sound rings from the bat reaching a moth
image.alt.vi: Vòng âm thanh của dơi chạm tới con bướm đêm
> `feedback` thẻ không gọi tên ô. Màu vòng cung: tiếng đi ra vàng hoe, tiếng vọng về chàm (giống ô Học `explore_echo`).

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Năm format: `single_choice` (q1), `fill_blank_bank` (q2), `multi_choice` (q3, **ba** đáp án đúng), `order_sequence` (q4, ba thẻ giấy cắt), `true_false` (q5 Đúng, q6 Sai lời Na).
> Ảnh hiện trong lượt không lặp: w1 `explore_speed` (bài 5); w2 bốn ảnh #12/7; q1 `q1_moon` và ba ảnh; q2 `explore_ears` (bài 2) và ba thẻ; q3 `explore_whale` (bài 3) và bốn ảnh; q4 bốn hình giấy cắt; q5 `q5_river_dolphin`; q6 `q6_fruit_bat`.

### q1
id: 31de8327-2b06-4dd6-9489-b01f41edca0c
format: single_choice
version: 1
dok: 1
prompt.en: Which animal finds food with echoes?
prompt.vi: Con vật nào tìm mồi bằng tiếng vọng?
image.brief: Dùng lại hình `q1_moon` ở bài `he-mat-troi/trai-dat-quay-quanh-mat-troi-mot-nam`. Từ khoá tìm ảnh (EN): full moon sharp black sky NASA
image.alt.en: A bright full Moon in a black sky
image.alt.vi: Trăng tròn sáng trên nền trời đen
hint.en: Which one hunts in the dark?
hint.vi: Con nào săn mồi trong bóng tối?
explanation_correct.en: Yes! A bat clicks and listens for echoes.
explanation_correct.vi: Đúng rồi! Dơi phát tiếng lách cách và nghe tiếng vọng.
explanation_wrong.en: The bat. It clicks and listens for echoes.
explanation_wrong.vi: Đáp án là con dơi. Nó phát tiếng và nghe tiếng vọng.
> DOK 1: nhớ ô Bats. Hình câu hỏi app ẩn.

#### option q1_bat
correct: true
label.en: a bat
label.vi: con dơi
image.brief: [ảnh] Một đàn dơi bay ra trên vách đá ở cửa hang lúc chạng vạng; không người, không đèn, không chữ. Khác ảnh `explore_bat` (bay đêm, đèn chớp) và `q6_fruit_bat`. Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): bats emerging from cave at dusk
image.alt.en: Bats flying out of a cave at dusk
image.alt.vi: Đàn dơi bay ra khỏi hang lúc chạng vạng

#### option q1_butterfly
correct: false
feedback.en: A butterfly finds flowers with its eyes.
feedback.vi: Bướm tìm hoa bằng mắt.
label.en: a butterfly
label.vi: con bướm
image.brief: Dùng lại hình `q3_butterfly` ở bài `am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong`. Từ khoá tìm ảnh (EN): butterfly in flight wildflowers
image.alt.en: A butterfly flying over wildflowers
image.alt.vi: Con bướm bay trên hoa dại

#### option q1_eagle
correct: false
feedback.en: An eagle finds food with its sharp eyes.
feedback.vi: Đại bàng tìm mồi bằng đôi mắt tinh.
label.en: an eagle
label.vi: đại bàng
image.brief: Dùng lại hình `q3_eagle` ở bài `am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong`. Từ khoá tìm ảnh (EN): eagle soaring wings spread
image.alt.en: An eagle soaring with its wings held out
image.alt.vi: Đại bàng lượn trên trời, cánh dang thẳng

### q2
id: b6e5c1a9-9c08-4727-b1e4-d4b610d0e26d
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `explore_ears` ở bài `am-thanh-quanh-ta/am-thanh-di-toi-tai`. Từ khoá tìm ảnh (EN): fennec fox big ears sand
image.alt.en: A desert fox with very big ears
image.alt.vi: Con cáo sa mạc có đôi tai rất to
sentence.en: Bats listen for the {1} of their clicks.
sentence.vi: Dơi lắng nghe {1} của tiếng lách cách mình phát ra.
answers: q2_echo
hint.en: It is the sound that bounces back.
hint.vi: Đó là âm thanh dội ngược lại.
explanation_correct.en: Yes! Bats listen for the echo.
explanation_correct.vi: Đúng rồi! Dơi lắng nghe tiếng vọng.
explanation_wrong.en: The answer is echo. It bounces back to the bat.
explanation_wrong.vi: Đáp án là tiếng vọng. Nó dội ngược về phía dơi.
> Câu Từ mới (SK-047): ô trống là từ core `echo`. Ba thẻ cùng là danh từ. Hình câu hỏi app ẩn.

#### bank q2_echo
label.en: echo
label.vi: tiếng vọng
image.brief: Dùng lại hình `explore_bat`. Từ khoá tìm ảnh (EN): bat flying at night mouth open echolocating
image.alt.en: A bat flying at night with its mouth open
image.alt.vi: Con dơi bay trong đêm, miệng hé mở

#### bank q2_colour
label.en: colour
label.vi: màu sắc
feedback.en: Colour is something we see, not hear.
feedback.vi: Màu sắc là thứ ta nhìn, không phải thứ ta nghe.
image.brief: Dùng lại hình `explore_reef` ở bài `am-thanh-quanh-ta/am-thanh-duoi-nuoc`. Từ khoá tìm ảnh (EN): colourful reef fish coral
image.alt.en: Many colourful fish around a coral reef
image.alt.vi: Rất nhiều cá nhiều màu quanh rạn san hô

#### bank q2_smell
label.en: smell
label.vi: mùi
feedback.en: A smell is not made by a click.
feedback.vi: Tiếng lách cách không tạo ra mùi.
image.brief: Dùng lại hình `w1_lotus` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): pink lotus flower pond
image.alt.en: A lotus flower on a pond
image.alt.vi: Bông hoa sen trên mặt ao

### q3
id: f7ab687e-a093-4593-8ac9-497e8a977a23
format: multi_choice
version: 1
dok: 2
prompt.en: Which animals click to find their way?
prompt.vi: Những con vật nào phát tiếng lách cách để tìm đường?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng
image.brief: Dùng lại hình `explore_whale` ở bài `am-thanh-quanh-ta/am-thanh-duoi-nuoc`. Từ khoá tìm ảnh (EN): humpback whales swimming underwater
image.alt.en: Two humpback whales swimming in blue water
image.alt.vi: Hai con cá voi lưng gù bơi trong nước xanh
hint.en: Three of them live in dark places or murky water.
hint.vi: Ba con sống ở chỗ tối hay nước đục.
explanation_correct.en: Yes! The dolphin, the beluga and the swiftlet all click.
explanation_correct.vi: Đúng rồi! Cá heo, cá voi trắng và chim yến đều phát tiếng lách cách.
explanation_wrong.en: The dolphin, the beluga and the swiftlet. The owl does not.
explanation_wrong.vi: Đáp án là cá heo, cá voi trắng và chim yến. Cú thì không.
> DOK 2: áp ý một, ý hai cho con vật mới (cá voi trắng, chim yến hang). **Ba đáp án đúng.** Hình câu hỏi app ẩn.

#### option q3_dolphin
correct: true
label.en: a dolphin
label.vi: cá heo
image.brief: Dùng lại hình `explore_dolphin`. Từ khoá tìm ảnh (EN): bottlenose dolphins underwater wild
image.alt.en: Dolphins swimming under the sea
image.alt.vi: Đàn cá heo bơi dưới biển

#### option q3_owl
correct: false
feedback.en: Owls hunt with sharp ears, but they do not click.
feedback.vi: Cú săn mồi nhờ tai thính, nhưng cú không phát tiếng lách cách.
label.en: an owl
label.vi: con cú
image.brief: Dùng lại hình `q3_owl` ở bài `am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong`. Từ khoá tìm ảnh (EN): barn owl flying over bushes
image.alt.en: A barn owl flying low over bushes
image.alt.vi: Cú lợn bay thấp trên bụi cây

#### option q3_beluga
correct: true
label.en: a beluga
label.vi: cá voi trắng
image.brief: Dùng lại hình `tray_beluga` ở bài `am-thanh-quanh-ta/am-thanh-duoi-nuoc`. Từ khoá tìm ảnh (EN): beluga whale underwater white
image.alt.en: A white beluga whale swimming under water
image.alt.vi: Cá voi trắng bơi dưới nước

#### option q3_swiftlet
correct: true
label.en: a cave swiftlet
label.vi: chim yến hang
image.brief: [ảnh] Một con chim yến hàng (edible-nest swiftlet) đậu cạnh tổ trong hang tối, chụp gần (Flickr CC BY 2.0); không người, không thang, không tổ yến bị khai thác, không chữ. Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): edible-nest swiftlet nest cave
image.alt.en: A swiftlet resting by its nest in a dark cave
image.alt.vi: Chim yến đậu cạnh tổ trong hang tối
> [CẦN KIỂM] Nhiều loài yến hang (chi *Aerodramus*) phát tiếng lách cách nghe được để bay trong hang tối. Nguồn (chưa mở): Encyclopaedia Britannica, "Swiftlet"; Thomassen và cộng sự 2004, "Evolution of echolocation in swiftlets", Molecular Phylogenetics and Evolution.

### q4
id: affd1ad5-d127-43e5-a2e3-10ef9a865b04
format: order_sequence
version: 1
dok: 2
prompt.en: Which moth's echo comes back first? Put them in order.
prompt.vi: Tiếng vọng từ con bướm đêm nào về trước? Em xếp theo thứ tự.
image.brief: Dùng lại hình `explore_distance`. Từ khoá tìm ảnh (EN): paper cut bat near moth far moth sound rings
image.alt.en: A bat, a near moth and a far moth
image.alt.vi: Con dơi, một con bướm đêm ở gần và một con ở xa
answer: q4_near, q4_middle, q4_far
hint.en: A quick echo comes from something close.
hint.vi: Tiếng vọng về nhanh là từ vật ở gần.
explanation_correct.en: Yes! The nearest moth's echo comes back first.
explanation_correct.vi: Đúng rồi! Tiếng vọng từ con bướm gần nhất về trước.
explanation_wrong.en: Near moth first, then the middle, then the far one.
explanation_wrong.vi: Con gần về trước, rồi con ở giữa, rồi con ở xa.
> DOK 2: áp ý ba. Ba thẻ giấy cắt dọc 3:4 cùng cảnh, chỉ khác khoảng cách con bướm đêm; **không vẽ vòng âm thanh** (bé suy từ khoảng cách). Hình câu hỏi (giấy cắt, app ẩn) cùng kiểu hình với thẻ.

#### item q4_far
label.en: A far moth
label.vi: Bướm đêm ở xa
image.brief: [hình vẽ] Giấy cắt style E (SK-097), thẻ dọc 3:4 (khung CARD), đêm tím sẫm: con dơi ở đáy thẻ; con bướm đêm nhỏ xíu ở tận đỉnh thẻ. Không chữ, không mũi tên, không số, không vòng âm thanh.
image.alt.en: A bat with a moth far above it
image.alt.vi: Con dơi, phía trên rất xa là con bướm đêm

#### item q4_near
label.en: A near moth
label.vi: Bướm đêm ở gần
image.brief: [hình vẽ] Giấy cắt style E (SK-097), thẻ dọc 3:4 (khung CARD), cùng cảnh: con dơi ở đáy thẻ; con bướm đêm ngay phía trên đầu dơi, rất gần. Không chữ, không mũi tên, không số, không vòng âm thanh.
image.alt.en: A bat with a moth just above it
image.alt.vi: Con dơi, con bướm đêm ở ngay phía trên

#### item q4_middle
label.en: A moth in the middle
label.vi: Bướm đêm ở giữa
image.brief: [hình vẽ] Giấy cắt style E (SK-097), thẻ dọc 3:4 (khung CARD), cùng cảnh: con dơi ở đáy thẻ; con bướm đêm ở khoảng giữa thẻ. Không chữ, không mũi tên, không số, không vòng âm thanh.
image.alt.en: A bat with a moth halfway up
image.alt.vi: Con dơi, con bướm đêm ở khoảng giữa

### q5
id: 422aa721-9deb-4c29-b4cc-928f1d36af76
format: true_false
version: 1
dok: 2
prompt.en: In muddy river water, this dolphin can still find fish.
prompt.vi: Trong nước sông đục ngầu, con cá heo này vẫn tìm được cá.
image.brief: [ảnh] Một con cá heo sông Amazon (cá heo hồng) nhô đầu lên khỏi mặt nước sông nâu đục, chụp ngang; không người, không thuyền, không tay cho ăn, không chữ. Từ `murky` dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): Amazon river dolphin boto muddy water
image.alt.en: A pink river dolphin in muddy brown water
image.alt.vi: Cá heo hồng trong làn nước sông nâu đục
answer: true
hint.en: Does it need clear water to find fish?
hint.vi: Nó có cần nước trong mới tìm được cá không?
explanation_correct.en: Yes! Its echoes work even when it cannot see.
explanation_correct.vi: Đúng rồi! Tiếng vọng vẫn giúp nó dù mắt không thấy gì.
explanation_wrong.en: It is true. Echoes help it find fish in muddy water.
explanation_wrong.vi: Câu này đúng. Tiếng vọng giúp nó tìm cá trong nước đục.
feedback_false.en: Dolphins use clicks, not only eyes. Think again.
feedback_false.vi: Cá heo dùng tiếng lách cách, không chỉ dùng mắt. Em nghĩ lại nhé.
> DOK 2: áp ý hai cho loài cá heo mới. Mười từ EN. Câu hỏi `fact` khác ô Dolphins (cá heo biển, cát).
> [CẦN KIỂM] Cá heo sông Amazon (*Inia geoffrensis*) sống trong nước đục, dùng tiếng vọng để tìm cá. Nguồn (chưa mở): WWF, "Amazon river dolphin"; NOAA Fisheries, "Amazon river dolphin".

### q6
id: 771acd1f-31df-4260-afe8-ff9161b73e0a
format: true_false
version: 1
dok: 3
misconception: bats_are_blind
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Bats hunt with sound. So bats must be blind.
statement.vi: Dơi săn mồi bằng âm thanh. Vậy chắc là dơi bị mù.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Một con dơi ăn quả (dơi quạ hay dơi ăn quả châu Phi) treo ngược trên cành, đôi mắt to tròn nhìn thẳng ống kính, chụp gần ban ngày; không người, không lồng, không chữ. Từ khoá tìm ảnh (EN): fruit bat big eyes hanging branch close up
image.alt.en: A fruit bat with big eyes hanging from a branch
image.alt.vi: Dơi ăn quả mắt to treo trên cành
hint.en: Look closely at this bat's face.
hint.vi: Em nhìn kỹ khuôn mặt con dơi này.
explanation_correct.en: Bats can see. Echoes help them hunt in the dark.
explanation_correct.vi: Dơi nhìn thấy được. Tiếng vọng giúp dơi săn mồi trong bóng tối.
explanation_wrong.en: Na mixed it up. Bats have eyes and can see.
explanation_wrong.vi: Na nhầm rồi. Dơi có mắt và nhìn thấy được.
feedback_true.en: Look at its big eyes. Can a bat see?
feedback_true.vi: Em nhìn đôi mắt to kia. Dơi có nhìn thấy không?
> DOK 3: bắt lỗi "dùng âm thanh nghĩa là mù". Lời Na hai câu, năm và bốn từ. `explanation_correct` đúng chữ `correction` của `bats_are_blind`.
> [CẦN KIỂM] Không loài dơi nào mù; dơi ăn quả nhìn rất tốt và nhiều loài không định vị bằng tiếng vang. Nguồn (chưa mở): Bat Conservation International, "Bat myths"; U.S. Fish and Wildlife Service, "Bat myths and facts".

## Từ vựng

### echo
id: 6b855f6f-cc94-4ccf-961b-0064a4bad72b
tier: core
term.en: echo
term.vi: tiếng vọng
example.en: The bat hears the echo of its click.
example.vi: Dơi nghe tiếng vọng của tiếng lách cách.
image.brief: Dùng lại hình `explore_echo`. Từ khoá tìm ảnh (EN): paper cut bat sound rings rock wall
image.alt.en: A bat's sound rings bouncing back from a rock wall
image.alt.vi: Vòng âm thanh của dơi dội lại từ vách đá

### click
id: 48b8ac0a-f0fd-4ba9-a275-a083df3b2080
tier: core
term.en: click
term.vi: tiếng lách cách
example.en: A dolphin makes fast clicks to find fish.
example.vi: Cá heo phát tiếng lách cách thật nhanh để tìm cá.
image.brief: Dùng lại hình `explore_dolphin`. Từ khoá tìm ảnh (EN): bottlenose dolphins underwater wild
image.alt.en: Dolphins swimming under the sea
image.alt.vi: Đàn cá heo bơi dưới biển

### murky
id: ea6d97c1-4b49-438a-aaad-a8b6ffb2807b
tier: core
term.en: murky
term.vi: đục, khó nhìn xuyên qua
example.en: The river water is murky and brown.
example.vi: Nước sông đục ngầu và có màu nâu.
image.brief: Dùng lại hình `q5`. Từ khoá tìm ảnh (EN): Amazon river dolphin boto muddy water
image.alt.en: A pink river dolphin in muddy brown water
image.alt.vi: Cá heo hồng trong làn nước sông nâu đục
> Ảnh câu q5 không có key lựa chọn; dev gắn theo key câu `q5` như các bài trước.

### moth
id: 2d4563d5-ef96-4390-8a90-7fc9af80374e
tier: extra
term.en: moth
term.vi: bướm đêm
example.en: The moth flies at night, and so does the bat.
example.vi: Bướm đêm bay ban đêm, dơi cũng vậy.
image.brief: Dùng lại hình `explore_distance`. Từ khoá tìm ảnh (EN): paper cut bat near moth far moth sound rings
image.alt.en: A bat, a near moth and a far moth
image.alt.vi: Con dơi, một con bướm đêm ở gần và một con ở xa

## Thưởng

### oilbird_card
id: 07c7f52c-a952-4af8-9790-7a5a94b4a5f7
set: nature_sounds
rarity: common
name.en: Oilbird
name.vi: Chim dầu
tag.en: A bird that clicks in caves
tag.vi: Loài chim lách cách trong hang
fact.en: Oilbirds click to find their way through very dark caves.
fact.vi: Chim dầu phát tiếng lách cách để tìm đường trong hang rất tối.
image.brief: [ảnh] Một con chim dầu nâu đỏ (đúng loài) đậu trên gờ đá, mắt to, chụp gần; không người, không chữ. Thẻ vuông. Từ khoá tìm ảnh (EN): oilbird Steatornis caripensis rock ledge
image.alt.en: A reddish-brown oilbird resting on a rock ledge
image.alt.vi: Chim dầu nâu đỏ đậu trên gờ đá
> [CẦN KIỂM] Chim dầu (*Steatornis caripensis*, Nam Mỹ) sống trong hang, ăn quả ban đêm, phát tiếng lách cách người nghe được để bay trong hang tối. Nguồn (chưa mở): Cornell Lab of Ornithology, Birds of the World, "Oilbird"; Brinkløv và cộng sự 2013, "Echolocation in oilbirds and swiftlets", Frontiers in Physiology. [CẦN KIỂM] tên VI "chim dầu".

## Ghi chú cho hoạ sĩ

- **Hình giấy cắt style E (mười):**
  - Ô Học `explore_echo` (dơi, vách đá, vòng ra vàng hoe, vòng về chàm) và `explore_distance` (dơi, bướm đêm gần và xa).
  - Chơi: nền 5:6 (đêm, bìa rừng, cửa hang, trăng khuyết) và bốn thẻ vuông 1:1 cùng con dơi, cùng con bướm đêm: dơi kêu; vòng chạm bướm; vòng chàm dội về; vòng chàm chạm tai dơi.
  - Câu q4, ba thẻ dọc 3:4 (khung CARD): dơi ở đáy, bướm đêm ở gần, giữa, xa. **Không vòng âm thanh.**
  - **Không mũi tên, không chữ, không số.** Tiếng đi ra màu vàng hoe, tiếng vọng màu chàm, giữ cố định cho bài 7.
- **Ảnh mới cần tìm (bảy):** ô Học `explore_bat`, `explore_dolphin`; lựa chọn `q1_bat`, `q3_swiftlet`; hình câu `q5` (cá heo sông Amazon), `q6` (dơi ăn quả mắt to); thẻ `oilbird_card`.
- **Ảnh mượn:** `explore_speed` (bài 5); `tray_heron`, `tray_windy`, `tray_bark`, `explore_ripples` (*Mặt hồ, gương và ánh sáng phản chiếu*); `q1_moon` (*Trái Đất quay quanh Mặt Trời*); `q3_butterfly`, `q3_eagle`, `q3_owl` (bài 1); `explore_ears` (bài 2); `explore_reef`, `explore_whale`, `tray_beluga` (bài 3); `w1_lotus` (*Con vật nuôi trong nhà*).
- **Số chỗ dùng mỗi ảnh (tối đa ba):** `explore_dolphin` ba (ô Học, lựa chọn q3, từ click); `explore_distance` ba (ô Học, hình câu q4, từ moth); `explore_bat` hai (ô Học, thẻ từ q2); `explore_echo` hai (ô Học, từ echo); `q5` hai (câu q5, từ murky).
- **Đúng khoa học:** ba ảnh dơi khác nhau (bay đêm, ra hang, dơi ăn quả mắt to); không cảnh dơi cắn mồi, không dơi trong tay người; chim yến đậu cạnh tổ trong hang (ảnh đã chọn), không cảnh khai thác tổ.
- **Màu:** Học: Tiếng vọng là gì `cham`, Dơi `vang_hoe`, Cá heo `gi_dong`, Gần hay xa `do_son`.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm, có `fact`), `word_list` (echo, click, murky).
  - Chơi: `arrange_board` `layout: cycle`, bốn ô, `fixed: arrange_s1`, bốn mũi tên có nhãn (`arrow.*` ở mỗi ô), `background_image` 5:6. `thinking_tool: feedback_loop`.
  - Khởi động: w1 `true_false` Sai (trỏ bài 5), w2 `single_choice` (trỏ *Mặt hồ, gương và ánh sáng phản chiếu*).
  - Quiz: `single_choice` (q1), `fill_blank_bank` (q2), `multi_choice` (q3, bốn lựa chọn, **ba** đúng), `order_sequence` (q4, ba thẻ giấy cắt), `true_false` (q5 Đúng; q6 Sai, `speaker: na`, `misconception: bats_are_blind`). DOK 1, 1, 2, 2, 2, 3.
- **Tên bài có dấu ngoặc kép** (`"nhìn"`): kiểm parser `## Tiêu đề` và TTS VI đọc không vấp.
- **Màn Chơi, ví dụ để kiểm:** đặt "The bat hears the echo" ở ô hai → Kiểm tra → thẻ về kho, in `feedback` "The echo has come back. Who catches it?"; đặt đúng → `done`.
- **Giọng đọc:** nghe thử VI "lách cách", "bướm đêm", "chim yến", "chim dầu", "đục ngầu"; EN "echo", "murky", "beluga", "swiftlet", "oilbird", "moth".
- **Từ EN có thể ngoài Starters/Movers:** echo, click, murky, moth, beluga, swiftlet, oilbird, dodge, insects, hunt, ledge.
