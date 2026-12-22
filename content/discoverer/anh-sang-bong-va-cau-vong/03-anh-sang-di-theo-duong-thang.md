---
id: b2a3a36b-bd4f-410c-a4e8-e810cc8b21a8
topic: anh-sang-bong-va-cau-vong
slug: anh-sang-di-theo-duong-thang
order: 3
stage: core
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
thinking_tool: layer
---

## Tiêu đề
en: Light travels in straight lines
vi: Ánh sáng đi theo đường thẳng
> Khớp từng chữ danh mục (`content/syllabus.json`, key `introduction-to-light-and-shadows`, bài 3, bài mở rộng).

## Mục tiêu
en: I can show that light travels in straight lines.
vi: Em chỉ ra được ánh sáng đi theo đường thẳng.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-096, ngày 03/12/2026. Mọi dòng `id:` để trống.
> Bài mở rộng (không có lesson Oak). Bằng chứng đều nhìn thấy được ngoài tự nhiên: tia nắng, đốm nắng qua kẽ lá, con vật nấp sau thân cây, nền rừng tối. Không thí nghiệm, không dụng cụ.
> Không dạy: ánh sáng bẻ cong khi qua nước (khúc xạ), tốc độ ánh sáng bằng con số.

## Ý chính
1.en: Sunbeams look straight. Light travels in straight lines.
1.vi: Tia nắng trông thẳng tắp. Ánh sáng đi theo đường thẳng.
2.en: Light cannot turn corners. We cannot see round them.
2.vi: Ánh sáng không rẽ qua góc được. Ta không nhìn được ra sau góc.
3.en: Leaves block straight light, so forest floors are dim.
3.vi: Lá chắn ánh sáng đi thẳng, nên nền rừng tối mờ.
> Từ thấy được (tia nắng) tới hệ quả (không nhìn qua góc), rồi tới áp dụng (rừng nhiều tầng). Ba và năm; bốn và năm; chín từ.
> [CẦN KIỂM] Ánh sáng đi thẳng trong một môi trường đồng nhất; rừng mưa nhiệt đới chỉ khoảng hai phần trăm ánh nắng tới nền rừng. Nguồn: Institute of Physics, "Light travels in straight lines"; Encyclopaedia Britannica, "Tropical rainforest: canopy".
> K1–K16 (SK-158, 10/12): bậc sửa tại chỗ có sửa Học (trước trượt: K5 không câu trục và không câu hỏi dẫn, K4 "đi thẳng" chưa có so sánh, K10 q3 đáp án "dưới biển", "vào hang" chỉ có ở từ vựng, K12 hint q5, q6 hỏi có/không, K13 q1, q2, q5 giải thích không có lý do hay chép ý chính; máy: `arrange_label_long` 03:266 thẻ "Dương xỉ trong bóng râm" 23 > 21 ký tự) → sau 0/16. K14 = 2 (treetops, ray). Tự soát K3, K5, K8, K10, K13 đạt. Câu chính ≤ 10 từ (dài nhất 9); ví dụ ≤ 10 từ (một ví dụ 10 từ ở ô Round corners, còn lại ≤ 8); ≤ 3 ví dụ mỗi ô. Câu chính ô Sunbeams giữ nguyên chữ cho *Âm thanh* (`03:133`).

## Khởi động

> Hai câu, DOK một, hai format. Bài này là bài thứ bảy mươi chín của Discoverer.
> - w1 ôn *Nguồn sáng trong tự nhiên* (hôm trước): đom đóm tự phát sáng.
> - w2 ôn *Nhật thực và nguyệt thực* (ba mươi bốn bài trước, rất xa): Mặt Trăng chắn Mặt Trời. Mở đường cho ý chính ba (vật chắn ánh sáng đi thẳng).

### w1
id: fc491424-e831-4842-95f1-dfa26827f823
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: anh-sang-bong-va-cau-vong/nguon-sang-trong-tu-nhien
prompt.en: A firefly makes its own light.
prompt.vi: Đom đóm tự phát ra ánh sáng.
image.brief: Dùng lại hình `explore_living` ở bài `anh-sang-bong-va-cau-vong/nguon-sang-trong-tu-nhien`. Từ khoá tìm ảnh (EN): fireflies glowing in forest at night long exposure
image.alt.en: Many fireflies glowing in a forest at night
image.alt.vi: Rất nhiều đom đóm phát sáng trong rừng đêm
answer: true
hint.en: Would it glow on a moonless night?
hint.vi: Trong đêm không trăng nó có phát sáng không?
explanation_correct.en: Yes! A firefly is a light source.
explanation_correct.vi: Đúng rồi! Đom đóm là một nguồn sáng.
explanation_wrong.en: It is true. Its glow comes from its own body.
explanation_wrong.vi: Câu này đúng. Ánh sáng đến từ chính cơ thể đom đóm.
feedback_false.en: Look: these lights shine in the dark forest.
feedback_false.vi: Em nhìn xem: những đốm sáng này sáng trong rừng tối.

### w2
id: ade21243-9862-459d-b5bb-7463a4f435af
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi/nhat-thuc-va-nguyet-thuc
prompt.en: In a solar eclipse, what blocks the Sun?
prompt.vi: Khi có nhật thực, thứ gì che Mặt Trời?
image.brief: Dùng lại hình `q1` ở bài `he-mat-troi/nhat-thuc-va-nguyet-thuc`. Từ khoá tìm ảnh (EN): total solar eclipse corona
image.alt.en: A black disc with a white glow around it
image.alt.vi: Đĩa đen tròn có quầng sáng trắng bao quanh
hint.en: It moves between the Sun and Earth.
hint.vi: Nó đi vào giữa Mặt Trời và Trái Đất.
explanation_correct.en: Yes! The Moon blocks the sunlight.
explanation_correct.vi: Đúng rồi! Mặt Trăng chắn ánh nắng.
explanation_wrong.en: The answer is the Moon. It blocks the sunlight.
explanation_wrong.vi: Đáp án là Mặt Trăng. Mặt Trăng chắn ánh nắng.
> Ôn ý chính của bài nhật thực. Ba ảnh chụp mượn, `alt` chép đúng chỗ gốc. Hình câu hỏi app ẩn.

#### option w2_cloud
correct: false
feedback.en: Clouds hide the Sun often. An eclipse is rarer.
feedback.vi: Mây hay che Mặt Trời. Nhật thực thì hiếm hơn.
label.en: a cloud
label.vi: đám mây
image.brief: Dùng lại hình `q1_cloud` ở bài `he-mat-troi/nhat-thuc-va-nguyet-thuc`. Từ khoá tìm ảnh (EN): thick cloud sunlight edge silver lining
image.alt.en: A thick cloud with sunlight around its edge
image.alt.vi: Đám mây dày, nắng toả quanh mép mây

#### option w2_moon
correct: true
label.en: the Moon
label.vi: Mặt Trăng
image.brief: Dùng lại hình `q1_moon` ở bài `he-mat-troi/trai-dat-quay-quanh-mat-troi-mot-nam`. Từ khoá tìm ảnh (EN): full moon sharp black sky NASA
image.alt.en: A bright full Moon in a black sky
image.alt.vi: Trăng tròn sáng trên nền trời đen

#### option w2_earth
correct: false
feedback.en: We stand on Earth. Something else moves in front.
feedback.vi: Ta đứng trên Trái Đất. Có thứ khác đi qua phía trước.
label.en: the Earth
label.vi: Trái Đất
image.brief: Dùng lại hình `surface` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): Earth from space blue marble
image.alt.en: Earth seen from space
image.alt.vi: Trái Đất nhìn từ vũ trụ

## Học

> Câu hỏi trục: What happens when something gets in light's way? · Chuyện gì xảy ra khi có vật cản đường ánh sáng?

> SK-158: ví dụ ô Sunbeams nói thêm hang và biển (q3 hỏi hai nơi ấy, trước chỉ có ở từ vựng) và có so sánh sợi dây căng; ví dụ một ô Round corners là câu hỏi dẫn; ô cuối Dim forest floor trả lời trục. Không đổi thứ tự hay số ô; ghép ý chính vẫn [1,2,4] → ios-dev: dòng `QuizWaveOneTests` không đổi.
> Bốn ô, từ thấy tận mắt tới suy ra.
> - Tia nắng (ý chính một): tia nắng xuyên sương trong rừng.
> - Qua góc (ý chính hai): con cáo nấp sau khúc gỗ đổ.
> - Kẽ lá (ví dụ thêm): đốm nắng tròn trên nền rừng.
> - Nền rừng tối (ý chính ba): bên trong rừng mưa rậm.
> Ghép ý chính với ô: ý một ghép ô Sunbeams; ý hai ghép ô Round corners; ý ba ghép ô Dim forest floor (đều nguyên câu). Nhờ dev chạy `validate --key-points`.

### explore
id: cc0f1540-5f92-461d-91fe-42d848e59200
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_beams
label.en: Sunbeams
label.vi: Tia nắng
color: vang_hoe
sentence.en: Sunbeams look straight. Light travels in straight lines.
sentence.vi: Tia nắng trông thẳng tắp. Ánh sáng đi theo đường thẳng.
fact.en: Dust or mist lets us see light's straight path.
fact.vi: Bụi hay sương cho ta thấy đường thẳng của ánh sáng.
> [CẦN KIỂM] SK-168 B6: `fact` cũ ("Nothing in the universe travels faster than light") nói tốc độ, lệch ý ô (đường thẳng); đã bỏ. Câu mới: ánh sáng đi qua không khí sạch thì mắt không thấy đường đi; hạt bụi, giọt sương nhỏ làm một phần ánh sáng toả ra mọi hướng nên mắt thấy tia sáng thẳng. Nguồn (chưa mở): Institute of Physics, "Light travels in straight lines"; Encyclopaedia Britannica, "Tyndall effect", https://www.britannica.com/science/Tyndall-effect; NASA Science, "Crepuscular rays". Không nói chữ "tán xạ" cho bé.
image.brief: [ảnh] Những tia nắng thẳng tắp xuyên qua màn sương giữa các thân cây trong rừng, chụp ngang tầm; Mặt Trời không có trong khung; không người, không đường, không chữ. Từ `straight` và `sunbeam` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): sunbeams through misty forest trees crepuscular rays
image.alt.en: Straight sunbeams shining through a misty forest
image.alt.vi: Tia nắng thẳng tắp chiếu qua khu rừng có sương
examples.1.en: sunbeams shine straight through gaps in clouds
examples.1.vi: tia nắng chiếu thẳng qua kẽ mây
examples.2.en: beams reach into caves and the sea, too
examples.2.vi: tia nắng cũng rọi vào hang và xuống biển
examples.3.en: each beam is straight, like a pulled string
examples.3.vi: mỗi tia nắng thẳng, như sợi dây kéo căng
> [CẦN KIỂM] So sánh mới (SK-158, K4): tia nắng thẳng như sợi dây kéo căng (cả hai là một đường thẳng giữa hai điểm). Chỗ khác thật: ánh sáng không cần "căng"; chỉ để bé hình dung đường thẳng. Ví dụ hai thay "sương và bụi giúp thấy tia nắng" (ý ấy chỉ để giải thích ảnh, không phải ý chính). Nguồn (chưa mở): Institute of Physics, "Light travels in straight lines"; BBC Bitesize KS2 "How light travels".

#### group explore_corner
label.en: Round corners
label.vi: Qua góc
color: cham
sentence.en: Light cannot turn corners. We cannot see round them.
sentence.vi: Ánh sáng không rẽ qua góc được. Ta không nhìn được ra sau góc.
fact.en: Sound goes round corners much more easily than light.
fact.vi: Âm thanh đi vòng qua góc dễ hơn ánh sáng rất nhiều.
> [CẦN KIỂM] Đơn giản hoá: ánh sáng cũng nhiễu xạ một chút, nhưng ở vật cỡ thân cây thì không thấy được; âm thanh nhiễu xạ rõ. Câu nói "dễ hơn rất nhiều" để không sai. Nguồn (chưa mở): Institute of Physics, "Diffraction"; Physics Classroom, "Diffraction of sound waves".
image.brief: [ảnh, đã chọn 03/12] Một con cáo ló mặt ra từ dưới một khúc gỗ đổ trong rừng, phần thân còn lại khuất sau khúc gỗ, chụp ngang tầm; không người, không chữ. Từ khoá tìm ảnh (EN): fox peeking from under fallen log
image.alt.en: A fox peeking out from under a fallen log
image.alt.vi: Con cáo ló mặt ra từ dưới khúc gỗ đổ
examples.1.en: can we see a fox behind a log or rock?
examples.1.vi: em có nhìn thấy con cáo sau khúc gỗ hay tảng đá không?
examples.2.en: light from the fox cannot bend to us
examples.2.vi: ánh sáng từ con cáo không vòng tới chỗ ta được
examples.3.en: we hear it rustle, but we cannot see it
examples.3.vi: ta nghe tiếng sột soạt nhưng không thấy nó

#### group explore_gaps
label.en: Gaps in leaves
label.vi: Kẽ lá
color: gi_dong
sentence.en: Light shines straight through small gaps between leaves.
sentence.vi: Ánh sáng chiếu thẳng qua những kẽ nhỏ giữa các lá.
fact.en: Round spots under trees are tiny pictures of the Sun.
fact.vi: Những đốm nắng tròn dưới gốc cây là hình Mặt Trời tí hon.
> [CẦN KIỂM] Kẽ lá nhỏ làm việc như lỗ kim của máy ảnh lỗ kim; mỗi đốm là ảnh của đĩa Mặt Trời. Nguồn (chưa mở): NASA Science, "Pinhole projection"; Exploratorium, "Sun spots under trees".
image.brief: [ảnh] Nhiều đốm nắng tròn, sáng lốm đốm trên nền đất hay lối mòn dưới tán cây, chụp nhìn xuống; không người, không chân, không chữ. Thẻ thưởng `sun_dapples_card` là ảnh khác (đốm lưỡi liềm khi nhật thực). Từ khoá tìm ảnh (EN): dappled sunlight spots on forest ground
image.alt.en: Round spots of sunlight on the forest ground
image.alt.vi: Những đốm nắng tròn trên nền đất trong rừng
examples.1.en: wind moves the leaves, and the spots dance
examples.1.vi: gió lay lá, các đốm nắng nhảy múa
examples.2.en: where leaves overlap, no light gets through
examples.2.vi: chỗ lá chồng lên nhau, ánh sáng không lọt qua
examples.3.en: big gaps let in big patches of sun
examples.3.vi: kẽ to thì vệt nắng to

#### group explore_forest
label.en: Dim forest floor
label.vi: Nền rừng tối mờ
color: nau_dat
sentence.en: Leaves block straight light, so forest floors are dim.
sentence.vi: Lá chắn ánh sáng đi thẳng, nên nền rừng tối mờ.
fact.en: Very little sunlight reaches a rainforest floor.
fact.vi: Rất ít ánh nắng xuống được tới nền rừng mưa.
> [CẦN KIỂM] Thường ghi khoảng hai phần trăm. Nguồn (chưa mở): Encyclopaedia Britannica, "Rainforest: forest floor"; Mongabay, "Rainforest structure", https://rainforests.mongabay.com/0201.htm.
image.brief: [ảnh] Bên trong một khu rừng mưa rậm: thân cây cao, dây leo, ánh sáng xanh lờ mờ, nền rừng tối có lá mục, chụp ngang tầm; không người, không lối đi lát gỗ, không biển, không chữ. Khác thẻ Chơi `arrange_floor` (nấm trên lá mục chụp gần). Thẻ `q2_block` và từ `block` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): dense rainforest interior dim light tall trunks
image.alt.en: Tall trees and dim light inside a rainforest
image.alt.vi: Cây cao và ánh sáng lờ mờ trong rừng mưa
examples.1.en: tall trees catch most of the sunlight
examples.1.vi: cây cao hứng gần hết ánh nắng
examples.2.en: each layer of leaves blocks a bit more
examples.2.vi: mỗi tầng lá chắn thêm một ít
examples.3.en: ferns and mosses grow well in the shade
examples.3.vi: dương xỉ và rêu mọc tốt trong bóng râm

### new_words
id: 9d47cd7a-433c-424d-84fa-f9a8fd8712ac
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: straight, block, sunbeam

## Chơi

> `arrange_board` `stack`: bốn tầng rừng mưa từ trên xuống (ngọn cây đầy nắng, khỉ trên cành có nắng lốm đốm, dương xỉ trong bóng râm, nền rừng tối). Không nhãn tầng, không ô mốc. Bậc 2 theo lộ trình: bé nối "ánh sáng đi thẳng từ trên xuống, mỗi tầng lá chắn bớt" để xếp từ sáng nhất ở trên tới tối nhất ở dưới.
> Nền giấy cắt; bốn thẻ ảnh chụp (một kiểu ảnh cho thẻ). Không có ô Học nào là thẻ.
> Kiểm trùng Quiz: không câu nào xếp lại bốn tầng.

### arrange
id: 4c128557-7672-4590-a399-1a84f6283c6c
type: arrange_board
version: 1
layout: stack
prompt.en: Which layer of the forest gets the most light?
prompt.vi: Tầng nào của khu rừng nhận nhiều ánh sáng nhất?
background_image.brief: [hình vẽ] Nền giấy cắt style E (SK-096), khung 5:6: lát cắt một khu rừng mưa bốn tầng cao bằng nhau. Tầng trên cùng là ngọn cây xanh tươi, nhiều mảng vàng hoe; tầng hai là cành lớn, dây leo, ít mảng vàng hơn; tầng ba là bụi cây thấp, xanh sẫm, vài đốm vàng nhỏ; tầng dưới cùng là nền đất nâu tối, lá mục. Vài dải giấy mảnh vàng hoe thẳng từ trên chiếu xuống, ngắn dần, chỉ một dải tới tầng ba, không dải nào tới đáy. Không chữ, không mũi tên, không người, không con vật.
background_image.alt.en: A rainforest, brightest at the top and darker below
background_image.alt.vi: Khu rừng mưa, sáng nhất ở trên và tối dần xuống dưới
messages.start.en: Put each card in its layer, top to bottom.
messages.start.vi: Em đặt mỗi thẻ vào đúng tầng, từ trên xuống dưới.
messages.done.en: Great! Each layer of leaves blocks more light.
messages.done.vi: Tuyệt! Mỗi tầng lá chắn thêm ánh sáng.
> `prompt` chín từ; `start` chín từ; `done` tám từ. Chữ mới, **cần clip**.

#### slot arrange_s1
answer: arrange_top

#### slot arrange_s2
answer: arrange_middle

#### slot arrange_s3
answer: arrange_shade

#### slot arrange_s4
answer: arrange_floor

#### card arrange_floor
label.en: Dark forest floor
label.vi: Nền rừng tối
feedback.en: Little light gets this far down. Where is that?
feedback.vi: Rất ít ánh sáng xuống được tới đây. Đó là tầng nào?
image.brief: [ảnh] Cụm nấm nhỏ mọc trên lá mục ở nền rừng tối, ánh sáng yếu, chụp gần sát đất; không tay, không chữ. Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): mushrooms on dark forest floor leaf litter
image.alt.en: Small mushrooms on dark leaves on the forest floor
image.alt.vi: Nấm nhỏ trên lá mục ở nền rừng tối

#### card arrange_top
label.en: Sunny treetops
label.vi: Ngọn cây đầy nắng
feedback.en: Nothing is above these leaves. How much light?
feedback.vi: Không có gì che phía trên lá này. Nhiều nắng hay ít?
image.brief: [ảnh] Tán rừng mưa nhìn từ trên cao dưới nắng sáng, ngọn cây xanh tươi nối nhau, trời xanh, chụp từ trên đồi hay tháp quan sát (tháp không có trong khung); không người, không chữ. Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): rainforest canopy from above bright sunlight
image.alt.en: Sunny rainforest treetops seen from above
image.alt.vi: Ngọn cây rừng mưa đầy nắng nhìn từ trên cao

#### card arrange_shade
label.en: Ferns in the shade
label.vi: Dương xỉ dưới tán lá
feedback.en: Ferns grow under trees. Is this high or low?
feedback.vi: Dương xỉ mọc dưới tán cây. Ở cao hay ở thấp?
image.brief: [ảnh] Đám dương xỉ xanh sẫm mọc dưới tán cây, vài đốm nắng nhỏ trên lá, chụp ngang tầm thấp; không người, không chữ. Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): ferns in shade forest understory
image.alt.en: Green ferns growing in the forest shade
image.alt.vi: Dương xỉ xanh mọc trong bóng râm của rừng

#### card arrange_middle
label.en: Monkey in the branches
label.vi: Khỉ trên cành cây
feedback.en: Leaves above block some light. Is it the darkest?
feedback.vi: Lá phía trên chắn bớt ánh sáng. Đây có tối nhất không?
image.brief: [ảnh, đã chọn 03/12] Một con khỉ mũ ngồi trên cành ở tầng giữa tán rừng, nắng lốm đốm, chụp ngang tầm; không người, không dây buộc, không chữ. Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): capuchin monkey on branch rainforest
image.alt.en: A capuchin monkey on a branch in patchy sunlight
image.alt.vi: Con khỉ mũ trên cành, nắng rơi lốm đốm
> `feedback` mọi thẻ tối đa mười từ, không nói số tầng.

## Quiz

> Dựa trên ô (K10): q1 ô Sunbeams; q2 ô Dim forest floor; q3 ô Sunbeams (ví dụ một, hai) và ô Dim forest floor (nền rừng không có tia; SK-168 thay hình ốc xoắn); q4 ô Round corners; q5 ô Round corners và ô Sunbeams (hang); q6 ô Round corners và ô Dim forest floor.
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Bốn format: `fill_blank_bank` (q1, q2), `single_choice` (q4), `multi_choice` (q3, **ba** đáp án đúng), `true_false` (q5 Sai, q6 Đúng lời Na).
> Kiểu hình: q4 toàn giấy cắt; mọi câu khác toàn ảnh chụp.
> Ảnh hiện trong lượt không lặp: w1 `explore_living` bài 2, w2 bốn ảnh mượn; q1 bốn ảnh; q2 bốn ảnh; q3 năm ảnh; q4 bốn hình giấy cắt; q5 `q3_cave` bài 1; q6 ảnh mới.

### q1
id: f73a5171-f940-491c-b7c3-fdfabcff3b43
format: fill_blank_bank
version: 2
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `explore_rise` ở bài `he-mat-troi/trai-dat-tu-quay-ngay-va-dem`. Từ khoá tìm ảnh (EN): sunrise over horizon
image.alt.en: The Sun coming up over the horizon
image.alt.vi: Mặt Trời nhô lên ở chân trời
sentence.en: Mist shows us each sunbeam. Every beam is {1}.
sentence.vi: Sương cho ta thấy từng tia nắng. Tia nào cũng {1}.
answers: q1_straight
hint.en: Think of the beams in the misty forest.
hint.vi: Em nghĩ tới những tia nắng trong rừng có sương.
explanation_correct.en: Yes! Like a pulled string, light goes straight.
explanation_correct.vi: Đúng rồi! Như sợi dây kéo căng, ánh sáng đi thẳng.
explanation_wrong.en: The answer is straight. Look at the edge of a beam.
explanation_wrong.vi: Đáp án là thẳng. Em nhìn mép của tia nắng nhé.
> DOK 1: nhớ lại ý chính một. Ô trống là từ core `straight`. Ba thẻ cùng là tính từ chỉ hình dạng đường. Hình câu hỏi app ẩn.
> SK-096 (03/12, sau validate): đổi từ `single_choice` sang `fill_blank_bank` để dãy format bài 3 khác bài 2 và bài 4 (`topic_quiz_same_sequence`). Giữ `id`, giữ khoá và hình của ba thẻ.

#### bank q1_straight
label.en: straight
label.vi: thẳng
image.brief: Dùng lại hình `explore_beams`. Từ khoá tìm ảnh (EN): sunbeams through misty forest trees crepuscular rays
image.alt.en: Straight sunbeams shining through a misty forest
image.alt.vi: Tia nắng thẳng tắp chiếu qua khu rừng có sương

#### bank q1_river
feedback.en: Rivers wind about. Light does not bend like that.
feedback.vi: Sông uốn khúc. Ánh sáng không cong như thế.
label.en: curvy
label.vi: uốn khúc
image.brief: [ảnh] Một con sông uốn khúc nhiều vòng giữa đồng cỏ xanh, chụp từ trên cao; không người, không đường, không nhà, không chữ. Bài 8 câu w2 dùng lại. Từ khoá tìm ảnh (EN): meandering river aerial green plain
image.alt.en: A river winding across a green plain
image.alt.vi: Con sông uốn khúc giữa đồng xanh

#### bank q1_drops
feedback.en: Rain falls in drops. Light makes one long beam.
feedback.vi: Mưa rơi thành giọt. Ánh sáng thành một tia dài.
label.en: dotted
label.vi: đứt quãng
image.brief: Dùng lại hình `tray_rain` ở bài `nuoc-doi-dang/nuoc-bay-hoi`. Từ khoá tìm ảnh (EN): raindrops puddle rings
image.alt.en: Raindrops falling into a puddle, making rings
image.alt.vi: Giọt mưa rơi xuống vũng nước thành những vòng tròn

### q2
id: aadb5c82-d46f-48b9-8816-1035e53ecfc8
format: fill_blank_bank
version: 3
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `arrange_shade`. Từ khoá tìm ảnh (EN): ferns in shade forest understory
image.alt.en: Green ferns growing in the forest shade
image.alt.vi: Dương xỉ xanh mọc trong bóng râm của rừng
sentence.en: Many leaves overlap here. They {1} the sunlight.
sentence.vi: Nhiều lớp lá chồng lên nhau ở đây. Chúng {1} ánh nắng.
answers: q2_block
hint.en: Is it bright or dim under all these leaves?
hint.vi: Dưới từng ấy lớp lá thì sáng hay tối mờ?
explanation_correct.en: Yes! Leaves block the light, so it is dim below.
explanation_correct.vi: Đúng rồi! Lá chắn ánh sáng, nên ở bên dưới tối mờ.
explanation_wrong.en: The answer is block. Leaves stop the light.
explanation_wrong.vi: Đáp án là chắn. Lá ngăn ánh sáng lại.
> Câu Từ mới (SK-047): ô trống là từ core `block`. Ba thẻ cùng là động từ. Hình câu hỏi app ẩn.

#### bank q2_block
label.en: block
label.vi: chắn
image.brief: Dùng lại hình `explore_forest`. Từ khoá tìm ảnh (EN): dense rainforest interior dim light tall trunks
image.alt.en: Tall trees and dim light inside a rainforest
image.alt.vi: Cây cao và ánh sáng lờ mờ trong rừng mưa

#### bank q2_make
label.en: make
label.vi: tạo ra
feedback.en: Leaves do not make sunlight. The Sun does.
feedback.vi: Lá không tạo ra ánh nắng. Mặt Trời mới tạo ra.
image.brief: [ảnh] Một bóng đèn dây tóc đang sáng rõ, ánh vàng toả ra, chụp gần; không có tay, không thấy mặt người, không có chữ hay nhãn hiệu. Ảnh gốc mới (SK-169), thay ảnh đom đóm mượn `explore_living` (đuôi đom đóm nhỏ, bé khó thấy hành động "tạo ra ánh sáng"); bài `07` thẻ `q2_make` dùng lại ảnh này. Chỉ ảnh CC0, phạm vi công cộng hoặc CC BY; không AI. Từ khoá tìm ảnh (EN): glowing light bulb close up
image.alt.en: A glowing light bulb
image.alt.vi: Bóng đèn đang sáng
> version giữ (SK-169): alt theo ảnh (bóng đèn đang sáng; nhãn "make" · "tạo ra" vẫn hợp: bóng đèn tạo ra ánh sáng).

#### bank q2_turn
label.en: turn
label.vi: làm rẽ
feedback.en: Leaves do not turn light. They stop it.
feedback.vi: Lá không làm ánh sáng rẽ hướng. Lá chặn ánh sáng lại.
image.brief: [ảnh] Những chiếc xe đạp đang rẽ ở một góc đường, chụp từ trên cao, thấy rõ đường đổi hướng; người đi xe nhỏ, không thấy mặt, không biển hiệu, không biển số, không chữ. Ảnh gốc mới (SK-169), thay ảnh cáo mượn `explore_corner` (cáo ló dưới khúc gỗ không có động tác "rẽ", bé khó gắn với động từ); nối ô Round corners ("Light cannot turn corners"). Chỉ ảnh CC0, phạm vi công cộng hoặc CC BY; không AI. Từ khoá tìm ảnh (EN): cyclist turning street corner rear view
image.alt.en: Bikes turning a street corner, seen from above
image.alt.vi: Những chiếc xe đạp rẽ ở góc đường, nhìn từ trên cao
> version giữ (SK-169): alt theo ảnh (đèn bàn không nói phòng tối hẳn; nhiều xe đạp, nhìn từ trên cao).
> version giữ (SK-169): chỉ đổi ảnh và `alt` của hai thẻ `q2_make`, `q2_turn` (đáp án `q2_block`, thẻ sai, điều được hỏi không đổi): ảnh cũ (đom đóm, con cáo) trừu tượng, bé khó gắn ảnh với động từ (SK-168). `q2_make` là ảnh bật đèn trong phòng tối (người bật đèn tạo ra ánh sáng); `q2_turn` là xe đạp đang rẽ ở góc đường. Cần clip `alt` nếu `alt` có tiếng.
> Thay hai thẻ "melt", "grow" (SK-168 B4, K11): hai động từ đó chưa nằm trong bài và "Leaves grow the sunlight" lạ tới mức bé gạt được không cần học. Hai động từ mới đã dạy: "make" (bài 2, "Makes light") và "turn" (ô Round corners: "Light cannot turn corners"). Không dùng "bounce" (lá có hắt một phần ánh sáng nên câu đúng một phần). Khoá cũ `q2_melt` (cột băng tan) còn **bài 07 mượn** (`07` thẻ `q2_melt`): designer giữ hay chuyển chủ; `q2_grow` (`tray_sunflower`) không bài nào mượn lại. `version` 1 → 2.

### q3
id: 6f76c329-7d0a-4d4f-bf6f-c34629414f0c
format: multi_choice
version: 2
dok: 2
prompt.en: Which pictures show light going in straight lines?
prompt.vi: Hình nào cho thấy ánh sáng đi theo đường thẳng?
instruction.en: Pick the right answer or answers.
instruction.vi: Chọn đáp án đúng, có thể hơn một.
image.brief: Dùng lại hình `arrange_top`. Từ khoá tìm ảnh (EN): rainforest canopy from above bright sunlight
image.alt.en: Sunny rainforest treetops seen from above
image.alt.vi: Ngọn cây rừng mưa đầy nắng nhìn từ trên cao
hint.en: Look for beams. Are their edges straight?
hint.vi: Em tìm các tia sáng. Mép tia có thẳng không?
explanation_correct.en: Yes! Beams in clouds, sea and caves are straight.
explanation_correct.vi: Đúng rồi! Tia nắng qua mây, dưới biển, vào hang đều thẳng.
explanation_wrong.en: The three sunbeams are straight. A dim floor shows no beam.
explanation_wrong.vi: Ba tia nắng đều thẳng. Nền rừng tối mờ thì không có tia nào.
> DOK 2: áp ý chính một vào ba nơi mới (trên trời, dưới nước, trong hang). **Ba đáp án đúng.** Hình câu hỏi app ẩn.

#### option q3_clouds
correct: true
label.en: sunbeams through clouds
label.vi: tia nắng qua mây
image.brief: Dùng lại hình `tray_sunlight` ở bài `cay-song-the-nao/la-lam-thuc-an-cho-cay`. Từ khoá tìm ảnh (EN): sunbeams through clouds sky
image.alt.en: Sunbeams shining down through the clouds
image.alt.vi: Tia nắng chiếu xuống qua những đám mây

#### option q3_floor
correct: false
feedback.en: Leaves block the light here. We see no beam.
feedback.vi: Lá chắn ánh sáng ở đây. Ta không thấy tia nào.
label.en: a dim forest floor
label.vi: nền rừng tối mờ
image.brief: [hình vẽ] Giấy cắt style E, khung 4:5: nền rừng tối mờ dưới tán cây dày, thân cây sẫm, lá khô, khúc gỗ đổ, dương xỉ; không tia nắng, không mảng trời, không người, không chữ. Khác `explore_forest` và thẻ Chơi `arrange_floor`/`arrange_shade`.
image.alt.en: A dim forest floor under thick trees
image.alt.vi: Nền rừng tối mờ dưới tán cây dày
> version giữ (SK-170): alt/brief theo ảnh giấy cắt mới của designer.
> Thay "a curly snail shell" (SK-168 B5, K11: vỏ ốc không liên quan ánh sáng, bé gạt được không cần học). Nền rừng tối mờ đã dạy ở ô Dim forest floor: lá chắn ánh sáng nên không có tia nào xuống tới. Ảnh phải không có tia nắng (nếu có thì đáp án thành mơ hồ). `version` của q3: 1 → 2.
> version giữ (SK-170): chỉ làm rõ brief ảnh (không cháy sáng); chữ, đáp án không đổi.

#### option q3_underwater
correct: true
label.en: sunbeams under the sea
label.vi: tia nắng dưới biển
image.brief: [ảnh, đã chọn 03/12] Những tia nắng thẳng chiếu xiên xuống làn nước biển xanh, nhìn từ dưới nước, có một con cá nhám voi bơi trong tia nắng; không thợ lặn, không chữ. Từ `ray` dùng lại (hai chỗ). Khác ảnh `explore_far_below` (nắng nhạt dần, không thấy tia). Từ khoá tìm ảnh (EN): whale shark sun rays underwater
image.alt.en: A whale shark swimming through straight sunbeams
image.alt.vi: Cá nhám voi bơi giữa những tia nắng thẳng

#### option q3_cave_beam
correct: true
label.en: a sunbeam into a cave
label.vi: tia nắng rọi vào hang
image.brief: [ảnh, đã chọn 03/12, ảnh đen trắng] Một cột nắng thẳng rọi từ lỗ trên trần hang xuống nền hang tối, chụp từ trong hang; không người, không cầu thang, không chữ. Từ khoá tìm ảnh (EN): sunbeam through cave ceiling opening light shaft
image.alt.en: A straight sunbeam shining down into a dark cave
image.alt.vi: Cột nắng thẳng rọi xuống hang tối

### q4
id: c5012d40-8b3b-42cd-a287-cc3a3f707915
format: single_choice
version: 1
dok: 2
prompt.en: Which mouse can the owl see?
prompt.vi: Cú nhìn thấy được con chuột nào?
image.brief: [hình vẽ] Giấy cắt style E (SK-096), khung 4:3: một con cú nâu đậu trên cành bên trái, nhìn sang phải; giữa khung là một tảng đá xám to và một khúc gỗ rỗng nằm ngang; không chuột. Trời chạng vạng tím nhạt. Không chữ, không mũi tên, không số.
image.alt.en: An owl on a branch, a rock and a log
image.alt.vi: Con cú trên cành, một tảng đá và một khúc gỗ
hint.en: Light from the mouse must go straight to the owl.
hint.vi: Ánh sáng từ con chuột phải đi thẳng tới cú.
explanation_correct.en: Yes! Nothing blocks the light from that mouse.
explanation_correct.vi: Đúng rồi! Không có gì chắn ánh sáng từ con chuột đó.
explanation_wrong.en: The mouse in front of the rock. Nothing blocks it.
explanation_wrong.vi: Con chuột ở trước tảng đá. Không có gì chắn nó.
> DOK 2: áp ý chính hai vào cảnh mới. Ba lựa chọn giấy cắt cùng cảnh với hình câu hỏi, mỗi hình thêm một con chuột ở một chỗ. Hình câu hỏi hiện (lựa chọn chỉ khác chỗ con chuột).

#### option q4_behind
correct: false
feedback.en: The rock is in the way. Light cannot bend round it.
feedback.vi: Tảng đá chắn ngang. Ánh sáng không vòng qua được.
label.en: the mouse behind the rock
label.vi: chuột sau tảng đá
image.brief: [hình vẽ] Giấy cắt style E (SK-096), cùng cảnh câu q4, khung 4:3: con chuột xám nấp phía sau tảng đá (phía xa cú), chỉ thấy chóp đuôi. Không chữ, không mũi tên, không số.
image.alt.en: A mouse hiding behind the rock
image.alt.vi: Con chuột nấp sau tảng đá

#### option q4_front
correct: true
label.en: the mouse in front of the rock
label.vi: chuột trước tảng đá
image.brief: [hình vẽ] Giấy cắt style E (SK-096), cùng cảnh câu q4, khung 4:3: con chuột xám đứng ở phía trước tảng đá, phía gần cú, giữa hai bên không có gì. Không chữ, không mũi tên, không số.
image.alt.en: A mouse in front of the rock, in the open
image.alt.vi: Con chuột ở trước tảng đá, chỗ trống

#### option q4_log
correct: false
feedback.en: The log is all round it. The light is blocked.
feedback.vi: Khúc gỗ bao quanh chuột. Ánh sáng bị chắn rồi.
label.en: the mouse inside the log
label.vi: chuột trong khúc gỗ
image.brief: [hình vẽ] Giấy cắt style E (SK-096), cùng cảnh câu q4, khung 4:3: con chuột xám nằm sâu trong lòng khúc gỗ rỗng (vẽ lát cắt khúc gỗ hở một bên phía người xem, miệng khúc gỗ quay ra xa cú). Không chữ, không mũi tên, không số.
image.alt.en: A mouse deep inside the hollow log
image.alt.vi: Con chuột nằm sâu trong khúc gỗ rỗng

### q5
id: 5adb767b-18e1-436f-a79c-12e97a8fbd1d
format: true_false
version: 2
> `version` 1 → 2 (SK-158 dev A2, phiên chính 10/12): câu hỏi đổi điều được hỏi (trước: ánh sáng có tới được sau khúc rẽ không; nay: tia nắng có cong quanh khúc rẽ không). Đáp án vẫn Sai.
dok: 2
prompt.en: A cave turns a corner. A sunbeam curves round the bend.
prompt.vi: Hang rẽ một khúc. Tia nắng cong theo khúc rẽ.
image.brief: Dùng lại hình `q3_cave` ở bài `anh-sang-bong-va-cau-vong/can-anh-sang-de-nhin-thay`. Từ khoá tìm ảnh (EN): cave entrance dark interior rock
image.alt.en: Looking out from a dark cave
image.alt.vi: Nhìn từ trong hang tối ra cửa hang
answer: false
hint.en: Think of the fox behind the log.
hint.vi: Em nghĩ tới con cáo nấp sau khúc gỗ.
explanation_correct.en: Yes! Light goes straight, so a beam cannot curve round.
explanation_correct.vi: Đúng rồi! Ánh sáng đi thẳng, nên tia nắng không cong theo khúc rẽ được.
explanation_wrong.en: It is not true. Light goes straight, not round bends.
explanation_wrong.vi: Câu này chưa đúng. Ánh sáng đi thẳng, không vòng qua khúc rẽ.
feedback_true.en: Remember the fox behind the log. Could light bend?
feedback_true.vi: Em nhớ con cáo sau khúc gỗ. Ánh sáng có vòng được không?
> DOK 2: áp ý chính hai, nối bài 1 (hang tối đen).

### q6
id: b0dd4daa-295c-439b-a4c1-f10f51194f60
format: true_false
version: 1
dok: 3
misconception: light_goes_round_corners
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Light goes straight. So the tree hides the owl.
statement.vi: Ánh sáng đi thẳng. Vậy thân cây che mất con cú.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: true
image.brief: [ảnh] Một con cú đậu sát sau một thân cây to, chỉ ló một phần đầu và một mắt ra ngoài, chụp ngang tầm; không người, không chữ. Khác ảnh cú bài 1. Từ khoá tìm ảnh (EN): owl hiding behind tree trunk peeking
image.alt.en: An owl half hidden behind a tree trunk
image.alt.vi: Con cú nấp một nửa sau thân cây
hint.en: What does a thick trunk do to light?
hint.vi: Thân cây to làm gì với ánh sáng?
explanation_correct.en: Light travels in straight lines. It cannot turn corners.
explanation_correct.vi: Ánh sáng đi theo đường thẳng. Ánh sáng không rẽ qua góc được.
explanation_wrong.en: Na is right. Light cannot bend round the tree.
explanation_wrong.vi: Na nói đúng. Ánh sáng không vòng qua thân cây được.
feedback_false.en: Think of the fox. Could you see its hidden half?
feedback_false.vi: Em nghĩ tới con cáo. Em có thấy nửa bị khuất không?
> DOK 3: Na nói **đúng** (một trong hai bài Na đúng, cùng bài 6). Bé phải xét lý lẽ chứ không theo thói quen "Na hay sai". `explanation_correct` đúng chữ `correction` của `light_goes_round_corners`.

## Từ vựng

### straight
id: b9bd728a-ebc8-4a5a-bed2-bf5eb0086834
tier: core
term.en: straight
term.vi: thẳng
example.en: The sunbeam is long and straight.
example.vi: Tia nắng dài và thẳng.
image.brief: Dùng lại hình `explore_beams`. Từ khoá tìm ảnh (EN): sunbeams through misty forest trees crepuscular rays
image.alt.en: Straight sunbeams shining through a misty forest
image.alt.vi: Tia nắng thẳng tắp chiếu qua khu rừng có sương

### block
id: 2058dedc-f4ca-4b69-98e1-20006c4f9b58
tier: core
term.en: block
term.vi: chắn; chặn
example.en: Tall trees block the sunlight.
example.vi: Cây cao chắn ánh nắng.
image.brief: Dùng lại hình `explore_forest`. Từ khoá tìm ảnh (EN): dense rainforest interior dim light tall trunks
image.alt.en: Tall trees and dim light inside a rainforest
image.alt.vi: Cây cao và ánh sáng lờ mờ trong rừng mưa

### sunbeam
id: 47b08649-38d5-44f6-993c-5b60eb852147
tier: core
term.en: sunbeam
term.vi: tia nắng
example.en: A sunbeam shines down into the dark cave.
example.vi: Một tia nắng rọi xuống hang tối.
image.brief: Dùng lại hình `q3_cave_beam`. Từ khoá tìm ảnh (EN): sunbeam through cave ceiling opening light shaft
image.alt.en: A straight sunbeam shining down into a dark cave
image.alt.vi: Cột nắng thẳng rọi xuống hang tối

### ray
id: 5406ef5b-c113-4d51-ad51-ffc7f484466b
tier: extra
term.en: ray
term.vi: tia sáng
example.en: Rays of sunlight shine into the sea.
example.vi: Những tia nắng chiếu xuống biển.
image.brief: Dùng lại hình `q3_underwater`. Từ khoá tìm ảnh (EN): whale shark sun rays underwater
image.alt.en: A whale shark swimming through straight sunbeams
image.alt.vi: Cá nhám voi bơi giữa những tia nắng thẳng

## Thưởng

### sun_dapples_card
id: 9cb80417-6b7a-4922-9aa2-0523f5487113
set: light_colour
rarity: common
name.en: Sun dapples
name.vi: Đốm nắng
tag.en: Light through tiny gaps
tag.vi: Nắng lọt qua kẽ lá
fact.en: During an eclipse, sun spots under trees become crescents.
fact.vi: Khi có nhật thực, đốm nắng dưới tán cây thành hình lưỡi liềm.
image.brief: [ảnh] Mặt đất hay vách tường dưới tán cây đầy những đốm nắng hình lưỡi liềm nhỏ, chụp trong lúc nhật thực một phần; không người, không bóng người, không chữ. Thẻ vuông. Từ khoá tìm ảnh (EN): crescent sun projections under tree solar eclipse
image.alt.en: Tiny crescent spots of sunlight under a tree
image.alt.vi: Những đốm nắng lưỡi liềm nhỏ dưới tán cây
> [CẦN KIỂM] Trong nhật thực một phần, ảnh lỗ kim của kẽ lá cho đĩa Mặt Trời bị khuyết thành lưỡi liềm. Nguồn (chưa mở): NASA Science, "Eclipse crescents under trees"; Exploratorium, "Eclipse: pinhole projection". Nếu không có ảnh hợp giấy phép không lộ người, thay bằng ảnh đốm nắng tròn (sửa `fact` theo).

## Ghi chú cho hoạ sĩ

- **Hình giấy cắt style E (năm):** nền Chơi `arrange.background_image` 5:6 (rừng mưa bốn tầng, dải sáng thẳng ngắn dần); hình câu q4 và ba lựa chọn `q4_front`, `q4_behind`, `q4_log` (cú trên cành, tảng đá, khúc gỗ rỗng; chuột ở ba chỗ). Không chữ, không mũi tên, không số.
- **Ảnh mới cần tìm (mười ba):** ô Học `explore_beams`, `explore_corner` (cáo ló dưới khúc gỗ đổ), `explore_gaps` (đốm nắng tròn), `explore_forest`; thẻ Chơi `arrange_top`, `arrange_middle`, `arrange_shade`, `arrange_floor`; lựa chọn `q1_river`, `q3_floor` (thay `q3_spiral`, SK-168), `q3_underwater`, `q3_cave_beam`; thẻ từ `q2_make` (ảnh bật đèn bàn trong phòng tối), `q2_turn` (xe đạp rẽ ở góc phố) (ảnh mới SK-169, trước mượn `explore_living`, `explore_corner`; thay `q2_melt`, `q2_grow`, SK-168); hình câu q6 (cú sau thân cây); thẻ `sun_dapples_card`.
- **Ảnh mượn:** `explore_living`, `q3_cave` (bài 1, 2 chủ đề này); `q1`, `q1_cloud` (*Nhật thực*; SK-117 lô 3, khoá cũ `tray_total_solar`, `tray_cloud_sun`); `q1_moon` (*Trái Đất quay quanh Mặt Trời*); `surface` (*Đất và nước trên Trái Đất*); `explore_rise` (*Trái Đất tự quay*); `tray_rain` (*Nước bay hơi*); `tray_sunflower` (*Rễ hút nước*); `tray_sunlight` (*Lá làm thức ăn cho cây*).
- **Số chỗ dùng mỗi ảnh (tối đa ba):** `explore_beams` ba (ô Học, thẻ từ q1, từ straight); `q3_cave_beam` hai (lựa chọn q3, từ sunbeam); `explore_forest` ba (ô Học, thẻ q2, từ block); `q3_underwater` hai; `arrange_shade` hai (thẻ Chơi, hình câu q2 ẩn); `arrange_top` hai (thẻ Chơi, hình câu q3 ẩn).
- **Ảnh khó:** cáo ló sau thân cây (có thể thay chồn, sóc, nai; sửa label và alt theo); cột nắng vào hang (nhiều ảnh hang Thái Lan, Mexico, xem giấy phép); đốm nắng lưỡi liềm không lộ bóng người.
- **Đúng khoa học:** tia nắng phải thẳng thật, không ảnh chỉnh hiệu ứng tia; con cú q6 thật sự nấp sau thân cây (một phần bị che).
- **Màu:** Học: Tia nắng `vang_hoe`, Qua góc `cham`, Kẽ lá `gi_dong`, Nền rừng tối mờ `nau_dat`.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm, có `fact`), `word_list` (straight, block, sunbeam).
  - Chơi: `arrange_board` `layout: stack`, bốn tầng, không nhãn, không `fixed`, có `background_image` 5:6. `thinking_tool: layer`.
  - Khởi động: w1 `true_false` Đúng (trỏ bài 2), w2 `single_choice`.
  - Quiz: `single_choice` (q1, q4, ba lựa chọn), `fill_blank_bank` (q2), `multi_choice` (q3, bốn lựa chọn, **ba** đúng), `true_false` (q5 Sai; q6 **Đúng**, `speaker: na`, `misconception: light_goes_round_corners`). DOK 1, 1, 2, 2, 2, 3.
- **Màn Chơi, ví dụ để kiểm:** đặt Khỉ trên cành ở tầng một, Ngọn cây ở tầng hai → Kiểm tra → hai thẻ về kho, in `feedback`; đặt lại đúng → `done`.
- **Giọng đọc:** nghe thử VI "lốm đốm", "dương xỉ", "lưỡi liềm", "sột soạt"; EN "sunbeam", "crescents", "dapples".
- **Từ EN có thể ngoài Starters/Movers:** straight, block, sunbeam, ray, rainforest, fern, crescent, eclipse.
