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
2.en: Dolphins click to find fish in muddy water.
2.vi: Cá heo phát tiếng lách cách để tìm cá trong nước đục.
3.en: A quick echo means close. A slow echo means far.
3.vi: Tiếng vọng về nhanh là vật ở gần. Tiếng vọng về chậm là vật ở xa.
> Từ con vật cụ thể (dơi, cá heo) tới quy luật thời gian của tiếng vọng. Chín; tám; năm và năm từ. Ý hai đổi "murky water" → "muddy water" (K3: lời thường trước, `murky` nằm ở ví dụ một ô Dolphins và từ vựng); nghĩa không đổi.
> [CẦN KIỂM] Phần lớn loài dơi ăn côn trùng và cá heo dùng tiếng vọng để tìm mồi, tìm đường; tiếng vọng về càng muộn thì vật càng xa. Nguồn (chưa mở): Bat Conservation International, "Echolocation"; NOAA Fisheries, "Bottlenose dolphin"; Smithsonian Ocean, "Echolocation".
> K1–K16 (SK-159, 10/12): bậc **viết lại chữ**. Trước: `rubric_lead_sentence` K1/K3 ô đầu ("An echo is a sound that bounces back to you." có từ mới và dạng định nghĩa); K4 (vọng nhanh = gần chưa có so sánh); K5 (chưa có câu trục; ô cuối không trả lời); K10 (q6 hỏi "dơi nhìn thấy được" mà ô Học không nói; q3 chim yến, cá voi trắng chưa ở ô nào); K12 (q2 hint chép định nghĩa; q5 hint hỏi có/không; q3 hint nói số "ba"); K13 (q1, q2, q4, q5 giải thích không có lý do). Sau: tự chấm 0/16 trượt. K14 = 3 (echo, click, murky; click nằm trong K14 vì O bỏ "clicking" khỏi bài 01, nên bài này là chỗ gặp đầu). Tự soát K3, K5 (ô cuối "Near or far" trả lời câu trục), K8, K10, K13 đạt. Giữ thứ tự ô, ảnh, Chơi (chỉ rút hai nhãn thẻ).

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
explanation_correct.en: Yes! Slow shakes make low sounds, like a bullfrog's croak.
explanation_correct.vi: Đúng rồi! Rung chậm thì tiếng thấp, như tiếng ễnh ương kêu.
explanation_wrong.en: False. A bullfrog shakes slowly, so its croak is low.
explanation_wrong.vi: Câu này sai. Ễnh ương rung chậm nên tiếng kêu trầm.
feedback_true.en: Think of the bullfrog. Is its slow croak high?
feedback_true.vi: Em nghĩ tới ễnh ương. Tiếng kêu rung chậm có cao không?
> dựa trên bài 5 (`am-cao-va-am-thap`), ô Fast and slow (ý chính hai; cánh muỗi rung nhanh) và ô High and low (ễnh ương kêu trầm). Hình câu là hình giấy cắt; câu Đúng/Sai không có lựa chọn ảnh nên không lẫn kiểu hình. K13 (SK-159): giải thích có "so" hay so sánh ễnh ương. `version` giữ 1 (câu, đáp án không đổi).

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
hint.en: Think of a mirror.
hint.vi: Em nghĩ tới tấm gương.
explanation_correct.en: Yes! Still water bounces light back, so it is clear.
explanation_correct.vi: Đúng rồi! Nước lặng hắt ánh sáng lại, nên hình rõ.
explanation_wrong.en: The heron's pond is still, so its picture is clear.
explanation_wrong.vi: Đáp án là ao của con diệc. Ao lặng nên hình phản chiếu rõ.
> dựa trên bài *Mặt hồ, gương và ánh sáng phản chiếu* (#12 bài 7), ô `explore_still` ("Smooth, still water reflects a clear picture, like a mirror."; M/N giữ ý, SK-158). Ba ảnh mượn, `alt` chép đúng chỗ gốc. Hình câu hỏi app ẩn. Câu này trùng chữ câu q1 của bài gốc; được vì là câu ôn (`recall_from`), lựa chọn khác. K12: gợi ý cũ chép "smooth and still" của ô; nay nhắc cảnh quen. K13: có "so". `version` giữ 1.
> Nếu SK-158 đổi câu chính ô `explore_still`, soát lại câu này (→ content-editor N).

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

> Câu hỏi trục: How does a bat know where a moth is in the dark? · Làm sao dơi biết con bướm đêm ở đâu trong bóng tối?

> Bốn ô, giữ thứ tự: tiếng vọng là gì (giấy cắt; mở bằng cảnh quen "âm thanh dội như quả bóng", rồi mới tên), dơi (ý một), cá heo (ý hai), gần và xa (ý ba, giấy cắt; **ô cuối trả lời câu trục**: dơi biết xa gần nhờ tiếng vọng về nhanh hay chậm).
> Ghép ý chính với ô: ý một ghép ô Bats; ý hai ghép ô Dolphins; ý ba ghép ô Near or far (đều nguyên câu). Ô What is an echo? không còn từ "echo" trong câu chính (chỉ ở nhãn). Nhờ dev chạy `validate --key-points`.
> **`version` 1 → 2** (SK-159): câu chính ô đầu đổi từ định nghĩa sang cảnh quen (hỏi điều khác); ví dụ ba ô đổi; ô Bats thêm "dơi nhìn thấy được" (K10 cho q6) và chim yến (K10 cho q3); ô Dolphins thêm cá voi trắng (K10 cho q3).
> `rubric_lead_sentence` 06:130 hết: câu chính ô đầu không còn từ mới, không còn dạng "X is a ...".

### explore
id: 85ecb5dd-b893-4131-af92-faa459a3d467
type: explore_groups
version: 3
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_echo
label.en: What is an echo?
label.vi: Tiếng vọng là gì?
color: cham
sentence.en: Sound can bounce off a wall, like a ball.
sentence.vi: Âm thanh có thể dội lại từ vách, như quả bóng.
fact.en: A bat's click hits a wall and comes back.
fact.vi: Tiếng lách cách của dơi chạm vào vách rồi dội lại.
> SK-170 vòng 2 (13/12): `explore` `version` 2 thành 3 (`fact` đổi nghĩa: từ tiếng hét trong phòng sang tiếng lách cách của dơi). `fact` đổi từ căn phòng sang cảnh trong ảnh giấy cắt (dơi, vòng âm thanh dội về từ vách đá) để chữ và hình cùng một cảnh; ý vẫn là "âm thanh dội lại khi gặp vách cứng". 9 từ EN. Cần clip EN và VI cho `fact` của ô. Không trùng `fact` ô Bat (hàng trăm côn trùng mỗi đêm).
> [CẦN KIỂM] Dơi ăn côn trùng phát tiếng kêu rất cao (người không nghe), tiếng đó chạm vật cứng rồi dội lại; bài dùng "tiếng lách cách" như ví dụ ô này (Sườn: dơi và cá heo dùng tiếng dội để tìm đường và mồi). Nguồn (chưa mở): Encyclopaedia Britannica, "Echolocation"; BBC Bitesize KS3 "Reflection of sound".
> SK-168 (C7): `fact` cũ (tiếng dơi quá cao, người không nghe) lệch ý ô (âm thanh dội lại, tiếng vọng). `fact` mới nói đúng ý ô bằng cảnh quen, không trùng ví dụ ô (dơi, bướm đêm) và không trùng bài 7 (hang, núi). Ảnh ô là hình giấy cắt dơi và vách đá; `fact` nói về căn phòng nên không tả ảnh, chấp nhận vì `fact` đứng cạnh câu chính "âm thanh dội lại từ vách". `version` giữ (SK-168): chỉ đổi `fact`.
> [CẦN KIỂM] Tiếng hét trong căn phòng lớn, trống, tường cứng (hội trường, nhà thờ, phòng tập) dội lại thành tiếng vọng. Nguồn (chưa mở): BBC Bitesize KS3 "Reflection of sound"; Encyclopaedia Britannica, "Echo".
> [CẦN KIỂM] So sánh mới (K4): âm thanh dội lại từ vách giống quả bóng nảy lại khỏi tường. Chỗ khác thật: âm thanh không phải vật, nhưng cũng "bật" lại khi gặp vách cứng; ví dụ dưới nói rõ đó là tiếng vọng. Nguồn (chưa mở): BBC Bitesize KS3 "Reflection of sound"; Encyclopaedia Britannica, "Echo".
image.brief: [hình vẽ] Giấy cắt style E (SK-097), khung Học: đêm tím sẫm; một con dơi giấy cắt bay bên trái, miệng mở; bên phải một vách đá xám; giữa dơi và vách là các vòng cung giấy mảnh màu vàng hoe toả từ miệng dơi, sát vách thì có các vòng cung màu chàm quay ngược về phía dơi. Không chữ, không mũi tên, không số. Từ `echo` dùng lại (hai chỗ).
image.alt.en: A bat's sound rings bouncing back from a rock wall
image.alt.vi: Vòng âm thanh của dơi dội lại từ vách đá
examples.1.en: the bat sends out a click
examples.1.vi: dơi phát ra một tiếng lách cách
examples.2.en: the click hits a moth and bounces
examples.2.vi: tiếng lách cách chạm con bướm đêm và dội lại
examples.3.en: a sound that comes back is an echo
examples.3.vi: âm thanh quay lại gọi là tiếng vọng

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
examples.1.en: a bat can see, but night is dark
examples.1.vi: dơi nhìn thấy được, nhưng đêm rất tối
examples.2.en: it clicks again and again
examples.2.vi: nó phát tiếng lách cách liên tục
examples.3.en: cave swiftlets click in dark caves too
examples.3.vi: chim yến hang cũng kêu lách cách trong hang tối
> [CẦN KIỂM] Ví dụ một: dơi có mắt, nhìn được (nhiều loài nhìn rất tốt), dùng tiếng vọng thêm khi trời tối (K10 cho q6, quan niệm "dơi mù"). Ví dụ ba: chim yến hang (*Aerodramus*) phát tiếng lách cách người nghe được; ý này đã ở ghi chú q3 `q3_swiftlet`, nay dạy ở Học (K10). Nguồn (chưa mở): Bat Conservation International, "Bat myths"; Encyclopaedia Britannica, "Swiftlet".

#### group explore_dolphin
label.en: Dolphins
label.vi: Cá heo
color: gi_dong
sentence.en: Dolphins click to find fish in muddy water.
sentence.vi: Cá heo phát tiếng lách cách để tìm cá trong nước đục.
fact.en: Dolphins can find a fish hidden under the sand.
fact.vi: Cá heo tìm được cả con cá trốn dưới cát.
> [CẦN KIỂM] Cá heo mũi chai dùng tiếng vọng tìm cá vùi dưới cát đáy biển. Nguồn (chưa mở): NOAA Fisheries, "Common bottlenose dolphin"; Smithsonian Ocean, "Dolphins and echolocation"; Rossbach và Herzing 1997, Marine Mammal Science.
image.brief: [ảnh] Ba con cá heo mũi chai bơi dưới nước biển xanh, chụp ngang dưới nước ngoài tự nhiên; không người, không thợ lặn, không bể nuôi, không chữ. Lựa chọn `q3_dolphin` và từ `click` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): bottlenose dolphins underwater wild
image.alt.en: Dolphins swimming under the sea
image.alt.vi: Đàn cá heo bơi dưới biển
examples.1.en: in muddy, murky water, eyes see little
examples.1.vi: trong nước đục ngầu, mắt thấy rất ít
examples.2.en: belugas and dolphins click in water
examples.2.vi: cá voi trắng và cá heo phát tiếng lách cách dưới nước
examples.3.en: echoes come back from a fish
examples.3.vi: tiếng vọng dội lại từ con cá
> [CẦN KIỂM] Cá voi trắng (*Delphinapterus leucas*) cũng dùng tiếng lách cách để tìm đường, tìm mồi (K10 cho q3; cá voi trắng đã gặp ở bài 3). Nguồn (chưa mở): NOAA Fisheries, "Beluga whale"; Discovery of Sound in the Sea (DOSITS), "Beluga".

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
examples.1.en: how does a bat know how far?
examples.1.vi: làm sao dơi biết xa hay gần?
examples.2.en: from a near wall, a ball returns fast
examples.2.vi: từ bức tường gần, quả bóng về nhanh
examples.3.en: so a far moth gives a slow echo
examples.3.vi: nên bướm đêm ở xa cho tiếng vọng về chậm
> [CẦN KIỂM] So sánh mới (K4): ném bóng vào tường gần thì bóng nảy về nhanh, tường xa thì về chậm. Chỗ khác thật: âm thanh đi nhanh hơn quả bóng nhiều (chậm thế nào chỉ là so sánh tương đối); bé không cần số. Nguồn (chưa mở): BBC Bitesize KS3 "Echoes"; Encyclopaedia Britannica, "Echo".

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
> SK-159: rút hai nhãn thẻ VI (`arrange_click` "Dơi phát tiếng lách cách" 24 → "Dơi kêu lách cách"; `arrange_hit` "Tiếng chạm con bướm đêm" 23 → "Tiếng chạm bướm đêm", trần 21) để hết `arrange_label_long` 06:264, :281. Nghĩa giữ; EN không đổi. Ba bước thẻ (kêu, chạm bướm rồi dội lại, nghe) khớp ba ví dụ ô What is an echo?; nhãn "clicks again" (bước quay lại) khớp ví dụ hai ô Bats.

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
label.vi: Dơi kêu lách cách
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
label.vi: Tiếng chạm bướm đêm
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
explanation_correct.en: Yes! Echoes show a bat where food is.
explanation_correct.vi: Đúng rồi! Tiếng vọng cho dơi biết mồi ở đâu.
explanation_wrong.en: The bat. Echoes show it where food is.
explanation_wrong.vi: Đáp án là con dơi. Tiếng vọng cho nó biết mồi ở đâu.
> dựa trên ô Bats (câu chính). DOK 1: nhớ ô Bats. Hình câu hỏi app ẩn. K13: giải thích nói vì sao (cũ chép câu chính ô). `version` giữ 1.

#### option q1_bat
correct: true
label.en: a bat
label.vi: con dơi
image.brief: [ảnh] Một đàn dơi bay ra trên vách đá ở cửa hang lúc chạng vạng; không người, không đèn, không chữ. Khác ảnh `explore_bat` (bay đêm, đèn chớp) và `q6_fruit_bat`. Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): bats emerging from cave at dusk
image.alt.en: Bats flying out of a cave at dusk
image.alt.vi: Đàn dơi bay ra khỏi hang lúc chạng vạng

#### option q1_butterfly
correct: false
feedback.en: A butterfly makes no clicks, so it uses its eyes.
feedback.vi: Bướm không phát tiếng lách cách nên dùng mắt để tìm hoa.
label.en: a butterfly
label.vi: con bướm
image.brief: Dùng lại hình `q3_butterfly` ở bài `am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong`. Từ khoá tìm ảnh (EN): butterfly in flight wildflowers
image.alt.en: A butterfly flying over wildflowers
image.alt.vi: Con bướm bay trên hoa dại

#### option q1_eagle
correct: false
feedback.en: An eagle hunts by day, so it uses sharp eyes.
feedback.vi: Đại bàng săn mồi ban ngày nên dùng đôi mắt tinh.
label.en: an eagle
label.vi: đại bàng
image.brief: Dùng lại hình `q3_eagle` ở bài `am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong`. Từ khoá tìm ảnh (EN): eagle soaring wings spread
image.alt.en: An eagle soaring with its wings held out
image.alt.vi: Đại bàng lượn trên trời, cánh dang thẳng

### q2
id: b6e5c1a9-9c08-4727-b1e4-d4b610d0e26d
format: fill_blank_bank
version: 3
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `explore_ears` ở bài `am-thanh-quanh-ta/am-thanh-di-toi-tai`. Từ khoá tìm ảnh (EN): fennec fox big ears sand
image.alt.en: A desert fox with very big ears
image.alt.vi: Con cáo sa mạc có đôi tai rất to
sentence.en: The click hits a moth. Then the bat hears the {1}.
sentence.vi: Tiếng lách cách chạm con bướm đêm. Rồi dơi nghe thấy {1}.
answers: q2_echo
hint.en: What does the bat hear coming back?
hint.vi: Dơi nghe thấy gì quay về?
explanation_correct.en: Yes! Clicks bounce back, so bats hear echoes.
explanation_correct.vi: Đúng rồi! Tiếng lách cách dội lại, nên dơi nghe được tiếng vọng.
explanation_wrong.en: Echo. A click bounces back, so the bat hears it.
explanation_wrong.vi: Đáp án là tiếng vọng. Tiếng lách cách dội lại nên dơi nghe được.
> dựa trên ô What is an echo? (ví dụ ba: dơi nghe tiếng vọng quay về). Câu Từ mới (SK-047): ô trống là từ core `echo`. Ba thẻ cùng là danh từ. Hình câu hỏi app ẩn. K12: gợi ý cũ chép định nghĩa; nay hỏi điều bé nghe. K13: có "so".
> SK-168 (C4, K11) `version` 1 → 2: thẻ sai "smell" (không có ở bài nào của chủ đề) thay bằng "flash" ("ánh chớp", bài 4 ô Flash, then boom: thứ ta nhìn thấy). Đáp án `q2_echo` và câu trống không đổi. Hai thẻ sai cùng là thứ bé nhìn thấy nên `feedback` phải khác nhau: "colour" = thứ ta nhìn; "flash" = từ tia sét.

#### bank q2_echo
label.en: echo
label.vi: tiếng vọng
image.brief: Dùng lại hình `explore_bat`. Từ khoá tìm ảnh (EN): bat flying at night mouth open echolocating
image.alt.en: A bat flying at night with its mouth open
image.alt.vi: Con dơi bay trong đêm, miệng hé mở

#### bank q2_buzz
feedback.en: The moth stays quiet. The bat's own click comes back.
feedback.vi: Bướm đêm không kêu. Chính tiếng của dơi dội về.
label.en: buzz
label.vi: tiếng vo ve
image.brief: Dùng lại hình `tray_fly` ở bài `am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong`. Từ khoá tìm ảnh (EN): fly on the leaf macro
image.alt.en: A fly on a green leaf
image.alt.vi: Con ruồi đậu trên lá xanh

#### bank q2_flash
label.en: flash
label.vi: ánh chớp
feedback.en: A flash comes from lightning, not from a click.
feedback.vi: Ánh chớp đến từ tia sét, không phải từ tiếng lách cách.
image.brief: Dùng lại hình `explore_lightning` ở bài `thoi-tiet-va-thien-tai/giong-sam-va-set`. Từ khoá tìm ảnh (EN): lightning bolt night sky field
image.alt.en: A lightning bolt in the night sky
image.alt.vi: Tia sét trên bầu trời đêm

### q3
id: f7ab687e-a093-4593-8ac9-497e8a977a23
format: multi_choice
version: 1
dok: 2
prompt.en: Which animals click to find their way?
prompt.vi: Những con vật nào phát tiếng lách cách để tìm đường?
instruction.en: Pick the right answer or answers.
instruction.vi: Chọn đáp án đúng, có thể hơn một.
image.brief: Dùng lại hình `explore_whale` ở bài `am-thanh-quanh-ta/am-thanh-duoi-nuoc`. Từ khoá tìm ảnh (EN): humpback whales swimming underwater
image.alt.en: Two humpback whales swimming in blue water
image.alt.vi: Hai con cá voi lưng gù bơi trong nước xanh
hint.en: Think of dark caves and muddy water.
hint.vi: Em nghĩ tới hang tối và nước đục.
explanation_correct.en: Yes! All three click, so echoes show them the way.
explanation_correct.vi: Đúng rồi! Cả ba đều kêu lách cách, nên tiếng vọng chỉ đường cho chúng.
explanation_wrong.en: Dolphin, beluga and swiftlet click. An owl does not.
explanation_wrong.vi: Cá heo, cá voi trắng và chim yến kêu lách cách. Cú thì không.
> dựa trên ô Dolphins (ví dụ hai: cá voi trắng và cá heo; ví dụ một: nước đục) và ô Bats (ví dụ ba: chim yến hang trong hang tối). DOK 2: áp ý một, ý hai cho con vật mới. **Ba đáp án đúng.** Hình câu hỏi app ẩn. K12: gợi ý cũ nói "ba con" (lộ số đáp án); nay trỏ hai cảnh. K13: có "so". Cú là lựa chọn sai bé có thể nghĩ thật (săn đêm như dơi). `version` giữ 1.

#### option q3_dolphin
correct: true
label.en: a dolphin
label.vi: cá heo
image.brief: Dùng lại hình `explore_dolphin`. Từ khoá tìm ảnh (EN): bottlenose dolphins underwater wild
image.alt.en: Dolphins swimming under the sea
image.alt.vi: Đàn cá heo bơi dưới biển

#### option q3_owl
correct: false
feedback.en: Owls hunt in the dark, but they do not click.
feedback.vi: Cú cũng săn mồi trong tối, nhưng không phát tiếng lách cách.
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
hint.en: Think of a ball bounced off a near wall.
hint.vi: Em nghĩ tới quả bóng nảy lại từ bức tường gần.
explanation_correct.en: Yes! Like a ball, a close moth's echo comes first.
explanation_correct.vi: Đúng rồi! Như quả bóng, tiếng vọng từ bướm đêm ở gần về trước.
explanation_wrong.en: Near, middle, far. A farther moth makes a slower echo.
explanation_wrong.vi: Gần, giữa, xa. Bướm đêm càng xa thì tiếng vọng về càng chậm.
> dựa trên ô Near or far (câu chính; ví dụ hai, ba: như quả bóng, ở gần thì về nhanh). K12: gợi ý cũ chép câu chính ô; nay nhắc so sánh quả bóng. K13: giải thích dùng so sánh bóng hay lý do. `version` giữ 1.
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
version: 2
dok: 2
prompt.en: This river is muddy. The dolphin must wait for clear water.
prompt.vi: Sông này đục ngầu. Cá heo phải đợi nước trong mới săn được.
image.brief: [ảnh] Một con cá heo sông Amazon (cá heo hồng) nhô đầu lên khỏi mặt nước sông nâu đục, chụp ngang; không người, không thuyền, không tay cho ăn, không chữ. Từ `murky` dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): Amazon river dolphin boto muddy water
image.alt.en: A pink river dolphin in muddy brown water
image.alt.vi: Cá heo hồng trong làn nước sông nâu đục
answer: false
hint.en: Remember what dolphins listen for.
hint.vi: Em nhớ cá heo lắng nghe điều gì.
explanation_correct.en: Echoes show the dolphin where fish are, even in mud.
explanation_correct.vi: Tiếng vọng cho cá heo biết cá ở đâu, dù nước đục.
explanation_wrong.en: It is false. Echoes work in muddy water, too.
explanation_wrong.vi: Câu này sai. Trong nước đục, tiếng vọng vẫn dùng được.
feedback_true.en: Eyes see little here. What else can a dolphin use?
feedback_true.vi: Ở đây mắt nhìn được ít. Cá heo còn dùng được gì nữa?
> dựa trên ô Dolphins (câu chính "muddy water"; ví dụ một: nước đục, mắt thấy rất ít; ví dụ ba: tiếng vọng từ con cá). DOK 2: áp ý hai cho loài cá heo mới (cá heo sông). Mười từ EN. Câu hỏi `fact` khác ô Dolphins (cá heo biển, cát). K12 (B6 cùng loại): gợi ý cũ "Does it need clear water...?" là câu có/không quyết định đáp án (trái SK-047); nay nhắc điều cá heo lắng nghe. K13: có "so", "but". `version` giữ 1.
> [CẦN KIỂM] Cá heo sông Amazon (*Inia geoffrensis*) sống trong nước đục, dùng tiếng vọng để tìm cá. Nguồn (chưa mở): WWF, "Amazon river dolphin"; NOAA Fisheries, "Amazon river dolphin".
> SK-194 (22/12): câu cũ gần như chép ô Học. Nay là ý sai thật: nước đục thì không săn được.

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
hint.en: Look at the eyes. What are eyes for?
hint.vi: Em nhìn đôi mắt. Mắt dùng để làm gì?
explanation_correct.en: Bats can see. Echoes help them hunt in the dark.
explanation_correct.vi: Dơi nhìn thấy được. Tiếng vọng giúp dơi săn mồi trong bóng tối.
explanation_wrong.en: Not right. Bats have eyes, so they can see too.
explanation_wrong.vi: Na chưa đúng. Dơi có mắt nên cũng nhìn thấy được.
feedback_true.en: It has big eyes, so it can see too.
feedback_true.vi: Nó có đôi mắt to nên cũng nhìn thấy được.
> dựa trên ô Bats (ví dụ một: dơi nhìn thấy được, nhưng đêm rất tối; câu chính: tiếng vọng để tìm mồi). K10: trước đây ô Học không nói dơi nhìn thấy; nay có. DOK 3: bắt lỗi "dùng âm thanh nghĩa là mù". Lời Na hai câu, năm và bốn từ. `explanation_correct` đúng chữ `correction` của `bats_are_blind` (miễn K13). K12: gợi ý cũ nhắc "khuôn mặt" (trỏ hình), nay là một bước suy luận về mắt. K13: `explanation_wrong`, `feedback_true` có "so". `version` giữ 1.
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
- **Ảnh mượn:** `explore_speed` (bài 5); `tray_heron`, `tray_windy`, `tray_bark`, `explore_ripples` (*Mặt hồ, gương và ánh sáng phản chiếu*); `q1_moon` (*Trái Đất quay quanh Mặt Trời*); `q3_butterfly`, `q3_eagle`, `q3_owl` (bài 1); `explore_ears` (bài 2); `explore_reef`, `explore_whale`, `tray_beluga` (bài 3); `explore_lightning` (*Giông, sấm và sét*; SK-168 thay `w1_lotus` của thẻ `q2_smell`).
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
