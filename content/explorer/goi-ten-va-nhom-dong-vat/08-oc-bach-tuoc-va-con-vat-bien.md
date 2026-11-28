---
id: 9f50dd1d-663c-4592-8c0a-e35f1641f7a2
topic: goi-ten-va-nhom-dong-vat
slug: oc-bach-tuoc-va-con-vat-bien
order: 8
stage: review
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: Snails, octopuses and sea animals
vi: Ốc, bạch tuộc và những con vật ở biển
> Bài mở rộng, không có trong sườn Oak (Duy yêu cầu 13/11). Tên bài do biên tập đặt: không đặt "Con vật không xương sống ở biển" vì ốc sên sống trên cạn, và nhóm thân mềm có cả ốc ao, ốc vườn. PM thêm bài này vào `content/syllabus.json` và `syllabus.md`.

## Mục tiêu
en: I can name more animals with no backbone.
vi: Em gọi tên được thêm những con vật không có xương sống.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-041, ngày 13/11/2026. Mọi dòng `id:` để trống; chạy `ids` sau bài một đến bảy.
> Bài cuối của chủ đề (`review`): Khởi động ôn bài bảy, năm, sáu; quiz q5 hỏi lại "có xương sống" với một con cá trông lạ (cá ngựa). Rà chữ tester 13/11 (n5) đề xuất `core` hoặc `apply` vì bài có nhiều ý mới; biên tập giữ `review` vì chủ đề cần một bài tổng kết ở cuối (syllabus-progression mục 6) và bài sáu đã đổi sang `core`. PM chốt. Nhóm của bài: thân mềm (ốc, bạch tuộc, mực), da gai (sao biển, nhím biển, hải sâm), thân lỗ (bọt biển); sứa để riêng một ô.
> Không bắt bé nhớ tên ngành. Chữ cho bé dùng điều nhìn thấy: "thân mềm", "da có gai", "thân đầy lỗ nhỏ". "Mollusc" · "thân mềm" là từ `extra` để nghe; "da gai", "thân lỗ" không thành từ vựng (quá khó cho năm đến bảy tuổi).
> Sửa `starfish_is_fish` ở câu q6 (gắn key).

## Ý chính
1.en: Snails and octopuses have soft bodies.
1.vi: Ốc và bạch tuộc có thân mềm.
2.en: A starfish has spiny skin and arms.
2.vi: Sao biển có da gai và có nhiều cánh.
3.en: A sponge is an animal full of holes.
3.vi: Bọt biển là một con vật, thân đầy lỗ nhỏ.
> Từ cụ thể tới trừu tượng: con bé thấy ở chợ, ở vườn (ốc, mực), con ở biển bé có thể thấy khi đi chơi (sao biển), rồi một con vật không giống con vật chút nào (bọt biển).
> [CẦN KIỂM] Ý hai: sao biển, nhím biển thuộc ngành da gai, da có gai nhỏ; ý ba: bọt biển (ngành thân lỗ) là động vật, sống bám một chỗ, lọc thức ăn từ nước.

## Khởi động

> Ba câu ôn trộn: w1 bài bảy (bài trước), w2 bài năm, w3 bài sáu.

### w1
id: e84e33bf-a60e-4318-979f-572ea86d53a8
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan
prompt.en: Which one has eight legs?
prompt.vi: Con nào có tám chân?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Count the legs on each one.
hint.vi: Em đếm chân của từng con nhé.
explanation_correct.en: Yes! Spiders and scorpions have eight legs.
explanation_correct.vi: Đúng rồi! Nhện và bọ cạp đều có tám chân.
explanation_wrong.en: The answer is the spider. It has eight legs.
explanation_wrong.vi: Đáp án là con nhện. Nhện có tám chân.

#### option w1_spider
correct: true
label.en: spider
label.vi: con nhện
image.brief: Dùng lại hình `explore_spiders` ở bài `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`. Từ khoá tìm ảnh (EN): garden orb spider web
image.alt.en: A spider in its web
image.alt.vi: Con nhện trên mạng tơ

#### option w1_ant
correct: false
feedback.en: An ant has six legs.
feedback.vi: Con kiến có sáu chân.
label.en: ant
label.vi: con kiến
image.brief: Dùng lại hình `tray_ant` ở bài `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`. Từ khoá tìm ảnh (EN): weaver ant on leaf close up
image.alt.en: An ant on a leaf
image.alt.vi: Con kiến trên lá

### w2
id: 321d6887-2da9-45b6-a893-f052f6a41081
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/co-the-cac-con-vat
prompt.en: A fish uses legs to swim.
prompt.vi: Cá bơi bằng chân.
image.brief: Dùng lại hình `tray_goldfish` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): goldfish aquarium plants side view
image.alt.en: A goldfish in a tank
image.alt.vi: Cá vàng trong bể
answer: false
hint.en: Look closely at the fish's body.
hint.vi: Em nhìn kỹ thân con cá nhé.
explanation_correct.en: A fish has no legs. It swims with fins.
explanation_correct.vi: Cá không có chân. Cá bơi bằng vây và đuôi.
explanation_wrong.en: This is false. Fish swim with fins.
explanation_wrong.vi: Câu này sai. Cá bơi bằng vây.
feedback_true.en: A fish swims with fins, not legs.
feedback_true.vi: Cá bơi bằng vây, không bằng chân.
> Rà chữ tester 13/11 (n12): câu cũ "Wings help birds fly." · "Cánh giúp chim bay." bỏ, vì chữ "cánh" của chim trùng chữ "cánh" của sao biển trong cùng bài, bé nghe dễ hình dung sao biển bay. Câu mới ôn bài năm, đúng chữ câu q2 bài năm (lặp có chủ ý ở bài tổng kết). Đáp án Sai, giải thích khi đúng không mở đầu bằng "Yes!".

### w3
id: 10280381-8968-4d9e-ae15-d9d905b21dbe
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/con-vat-an-gi
prompt.en: A buffalo eats meat.
prompt.vi: Con trâu ăn thịt.
image.brief: Dùng lại hình `w1_buffalo` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): water buffalo drinking stream horns
image.alt.en: A buffalo drinking at a stream
image.alt.vi: Con trâu uống nước bên suối
answer: false
hint.en: Remember the Plant-eaters picture.
hint.vi: Em nhớ lại ô Ăn thực vật nhé.
explanation_correct.en: A buffalo eats grass, not meat.
explanation_correct.vi: Trâu ăn cỏ, không ăn thịt.
explanation_wrong.en: This is false. A buffalo eats plants.
explanation_wrong.vi: Câu này sai. Trâu ăn thực vật.
feedback_true.en: A buffalo eats grass in the field.
feedback_true.vi: Trâu gặm cỏ ngoài đồng.
> Rà chữ tester 13/11 (n14): câu cũ "A cat eats grass." bỏ (mèo có gặm cỏ thật, dễ tranh cãi); dùng phương án thay đã ghi sẵn. Hình là trâu bên suối, không phải ảnh trâu gặm cỏ của bài sáu (bằng chứng của đáp án).

## Học

> Bốn ô: thân mềm, da có gai, thân đầy lỗ nhỏ, sứa. Sứa để một ô riêng, không xếp vào thân mềm (Duy lưu ý 13/11).
> Ô "Jellyfish" bản VI không dùng chữ "thân mềm" để tả sứa (nghe trùng tên nhóm thân mềm); dùng "trong như thạch".
> SK-070 lô 1 (25/11, nháp AI): mỗi ô có thêm `fact` ("Bé có biết?"); ô có `fact` thì app không đọc `examples` nữa. Nhím biển (câu q4, đáp án) trước chỉ có ở ví dụ hai ô "Spiny skin"; nay `fact` ô đó đặt nhím biển cạnh sao biển, không nói "không có xương sống", để câu q4 vẫn là DOK 2. Lời dặn an toàn về sứa dạt bờ (ví dụ ba ô "Jellyfish") nay ở `fact` ô đó. Bảng hệ quả ở SK-070 mục "Content-editor lô 1".

### explore
id: 327080cf-37aa-4ca9-934b-75d8a8a01169
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_soft
label.en: Soft bodies
label.vi: Thân mềm
color: vang_hoe
sentence.en: Snails and octopuses have soft bodies.
sentence.vi: Ốc và bạch tuộc có thân mềm.
fact.en: An octopus has three hearts.
fact.vi: Bạch tuộc có ba quả tim.
> [CẦN KIỂM] Bạch tuộc có ba quả tim. Nguồn (đã mở 25/11): Monterey Bay Aquarium, "Day octopus", https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/day-octopus ("It has three hearts—one pumps blood through the body and the other two pump blood through the gills."); NOAA Ocean Service, https://oceanservice.noaa.gov/news/feb26/undersea-creatures-valentines-day.html ("They boast an unusual three hearts…").
> Ảnh bạch tuộc dưới biển: câu nói về con trong ảnh (tim không thấy). Một con số (ba). Không trùng `fact` thẻ bạch tuộc ("An octopus can change colour to hide.") và giải thích câu q1 (chui qua khe hẹp).
image.brief: [ảnh] Một con bạch tuộc đang bò trên đáy biển hoặc trên rạn đá dưới nước, ảnh ngang, thấy rõ thân mềm và các xúc tu; không có thợ lặn, không có tay người, không có chữ; không phải bạch tuộc ở chợ hay trên đĩa. Ưu tiên ảnh NOAA trên Commons, không kèm logo. Từ khoá tìm ảnh (EN): octopus on sea floor underwater
image.alt.en: An octopus under the sea
image.alt.vi: Con bạch tuộc dưới biển
examples.1.en: a snail carries its shell
examples.1.vi: ốc mang vỏ trên lưng
examples.2.en: an octopus has eight arms
examples.2.vi: bạch tuộc có tám xúc tu
examples.3.en: a squid swims fast
examples.3.vi: con mực bơi rất nhanh
examples.4.en: a garden snail, too
examples.4.vi: cả con ốc sên trong vườn
> [CẦN KIỂM] Ốc, bạch tuộc, mực thuộc ngành thân mềm. Người Việt hay gọi "cá mực", nhưng mực không phải cá; chữ cho bé dùng "con mực".
> Hình gốc, dùng lại ở giỏ "Soft body" và thẻ thưởng. Từ SK-071 đợt 4, câu q1, câu q5, từ `octopus` dùng ảnh bạch tuộc thứ hai (ảnh này dùng sáu chỗ, tối đa ba).

#### group explore_spiny
label.en: Spiny skin
label.vi: Da có gai
color: nau_dat
sentence.en: A starfish has spiny skin and arms.
sentence.vi: Sao biển có da gai và có nhiều cánh.
fact.en: Like starfish, sea urchins walk on tiny feet.
fact.vi: Giống sao biển, nhím biển đi bằng những bàn chân nhỏ xíu.
> [CẦN KIỂM] Sao biển và nhím biển cùng nhóm da gai; cả hai di chuyển bằng rất nhiều chân ống nhỏ. Nguồn (đã mở 25/11): Arizona State University, Ask A Biologist, "Sea urchins do research", https://askabiologist.asu.edu/explore/sea-urchins-do-research ("By attaching their tube feet to rocks, urchins can pull themselves along the rocky bottom…" · "One thing you can see with both the urchin and the starfish are their tube feet"); phụ: Two Oceans Aquarium, "Microscopic marvel: a very close look at sea urchins", https://aquarium.co.za/news/microscopic-marvel-a-very-close-look-at-sea-urchins ("Starfish, sea urchins and sea cucumbers all have tube feet…"). Trang Monterey Bay Aquarium dùng lúc đầu chặn máy (405), bỏ.
> `fact` mang ý của ví dụ hai ("a sea urchin"), đặt nhím biển cùng nhóm với sao biển bằng một điều bất ngờ (chân nhỏ xíu): câu q4 ("Which animal has no backbone?", nhím biển) cần, nhưng câu không nói "không có xương sống", để bé vẫn phải nối (ngoại lệ luật 4). Luật 7: ảnh sao biển trên đá, không thấy nhím biển, chân ống khó thấy. Chữ in mười lăm từ.
image.brief: [ảnh] Một con sao biển còn sống bám trên tảng đá dưới nước nông, ảnh ngang, nhìn từ trên xuống, thấy rõ năm cánh và lớp da sần có gai nhỏ; không phải sao biển phơi khô làm đồ lưu niệm, không có tay người, không có chữ. Từ khoá tìm ảnh (EN): starfish on rock tide pool
image.alt.en: A starfish on a rock
image.alt.vi: Con sao biển trên tảng đá
examples.1.en: a starfish on the rocks
examples.1.vi: sao biển trên đá
examples.2.en: a sea urchin
examples.2.vi: nhím biển
examples.3.en: a sea cucumber
examples.3.vi: hải sâm
examples.4.en: most starfish have five arms
examples.4.vi: phần lớn sao biển có năm cánh
> [CẦN KIỂM] Sao biển, nhím biển, hải sâm thuộc ngành da gai; phần lớn sao biển có năm cánh, có loài nhiều hơn. Ô này không nói "sao biển không phải là cá", để câu q6 vẫn là suy luận.
> Hình gốc, dùng lại ở giỏ "Spiny skin" và câu q6. Từ SK-071 đợt 4, câu q3, câu q5, từ `starfish` dùng ảnh sao biển thứ hai (ảnh này dùng sáu chỗ và hiện ba lần trong lượt).

#### group explore_sponge
label.en: Full of holes
label.vi: Thân đầy lỗ
color: cham
sentence.en: A sponge is an animal full of holes.
sentence.vi: Bọt biển là một con vật, thân đầy lỗ nhỏ.
fact.en: Sponges have no mouth and no brain.
fact.vi: Bọt biển không có miệng, cũng không có não.
> [CẦN KIỂM] Bọt biển là động vật không có miệng, không có não. Nguồn (đã mở 25/11): NOAA Ocean Exploration, "What is a carnivorous sponge?", https://oceanexplorer.noaa.gov/ocean-fact/what-is-a-carnivorous-sponge/ ("Because sponges have no mouths or stomachs…" · "They have no nerves, blood, or internal organs of any kind."); National Geographic, "Simple sponges provide clues to origin of nervous system", https://www.nationalgeographic.com/science/article/simple-sponges-provide-clues-to-origin-of-nervous-system ("They have no brains or, for that matter, any neurons…").
> `fact` đổi 25/11 (chốt nguồn): bản trước "Sponges have no mouth, eyes or brain." · "Bọt biển không có miệng, không có mắt, cũng không có não." có vế "mắt" không trang nào nói thẳng. Câu mới bỏ "mắt", sát hai trang trên. Chữ in mười lăm từ.
> Thay ví dụ một, hai, ba (ở yên một chỗ, nước chảy qua lỗ, ăn mẩu nhỏ) bằng một điều bất ngờ hơn. Câu q3 (con nào đầy lỗ nhỏ) nhìn được trong ảnh; giải thích câu q3 dạy "nước chảy qua lỗ". Ví dụ bốn (miếng mút rửa bát không phải vật sống) không câu nào cần. Ảnh bọt biển trên rạn san hô: câu không trái ảnh. Chữ in mười lăm từ.
image.brief: [ảnh] Một con bọt biển màu cam hoặc vàng mọc trên rạn san hô dưới biển, ảnh ngang, chụp cận vừa, thấy rõ các lỗ trên thân; không có thợ lặn, không có chữ. Ưu tiên ảnh NOAA trên Commons. Từ khoá tìm ảnh (EN): sea sponge on reef holes
image.alt.en: A sea sponge on a reef
image.alt.vi: Bọt biển trên rạn san hô
examples.1.en: it stays in one place
examples.1.vi: bọt biển ở yên một chỗ
examples.2.en: water flows through the holes
examples.2.vi: nước chảy qua các lỗ nhỏ
examples.3.en: it eats tiny bits in the water
examples.3.vi: bọt biển ăn những mẩu rất nhỏ trong nước
examples.4.en: a kitchen sponge is not alive
examples.4.vi: miếng mút rửa bát không phải vật sống
> [CẦN KIỂM] như ý chính ba. Ví dụ bốn tách bọt biển thật khỏi miếng mút rửa bát (tiếng Anh cùng chữ "sponge").
> Hình gốc, dùng lại ở câu q3, từ `sponge` (thẻ bọt biển bỏ khỏi kệ Chơi ở SK-071 đợt 4).

#### group explore_jelly
label.en: Jellyfish
label.vi: Sứa
color: gi_dong
sentence.en: A jellyfish is like jelly. It can sting.
sentence.vi: Sứa trong như thạch. Sứa có thể châm làm rát da.
fact.en: Keep away from jellyfish on the sand.
fact.vi: Tránh xa những con sứa nằm trên cát nhé.
> [CẦN KIỂM] Sứa dạt lên bãi biển vẫn có thể châm. Nguồn (đã mở 25/11): National Park Service, Gulf Islands, "Jellyfish and siphonophores", https://www.nps.gov/guis/learn/nature/jellyfish-and-siphonophores.htm ("Stay away from jellyfish washed up on the shore because some can still sting days after washed up."); NOAA Ocean Service, "Beach dangers", https://oceanservice.noaa.gov/hazards/beach-dangers/ ("Be careful around jellies washed up on the sand as some still sting…"). Phần "chỉ nhìn, đừng chạm" là lời dặn an toàn.
> `fact` mang lời dặn an toàn của ví dụ ba ("on the beach, do not touch it"), viết sát câu của NPS ("Stay away from jellyfish washed up on the shore"). Đổi 25/11 theo tester lô 1 (Nên sửa 4): bản trước "On the beach, look but never touch." · "Thấy sứa trên bãi biển, em chỉ nhìn, đừng bao giờ chạm vào." lặp khuôn "look, but never touch" của ô nhện bài bảy và ô ếch độc *Những nơi sống trên Trái Đất* bài 3; lô 1 chỉ giữ khuôn đó ở ô nhện. Luật 7: ảnh sứa trôi dưới nước, không phải trên bãi. Chữ in mười lăm từ.
image.brief: [ảnh] Một con sứa trong suốt đang trôi trong nước biển xanh, ảnh ngang, thấy cả thân và các tua; không phải sứa dạt trên bãi cát, không có người, không có chữ. Từ khoá tìm ảnh (EN): jellyfish swimming blue water
image.alt.en: A jellyfish in the sea
image.alt.vi: Con sứa dưới biển
examples.1.en: it has no bones at all
examples.1.vi: sứa không có xương
examples.2.en: it drifts in the sea
examples.2.vi: sứa trôi theo dòng nước
examples.3.en: on the beach, do not touch it
examples.3.vi: thấy sứa trên bãi biển, em đừng chạm vào
> [CẦN KIỂM] Sứa thuộc ngành ruột khoang (Cnidaria), không thuộc thân mềm; tua sứa có tế bào châm. Ô này không xếp sứa vào nhóm nào khác, không có câu quiz về sứa, chỉ có từ `extra`.
> Ví dụ ba là lời dặn an toàn (cả sứa dạt vào bờ vẫn châm được) [CẦN KIỂM].

### new_words
id: bfb3c3e4-615b-4c35-b400-99e5d41a47e5
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: octopus, starfish, sponge

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 1, 27/11, nháp AI): bé xếp bốn con vào hai giỏ: thân mềm (ốc sên, con mực), da có gai (nhím biển, hải sâm). Thẻ sai không vào giỏ; xếp hết bốn thẻ là xong.
> Dùng ngay ô "Soft bodies" và ô "Spiny skin": giỏ "Soft body" có ảnh bạch tuộc, giỏ "Spiny skin" có ảnh sao biển, đều là ảnh ô Học. Bé nhìn thân, nhìn da để xếp con vật khác cùng nhóm. Giỏ lấy lại việc xếp theo nhóm mà SK-072 làm yếu đi.
> **Hai giỏ, không ba** (lệch luật "mỗi nhóm `required` thành một giỏ", có lý do): khay cũ có thêm nhóm "Full of holes" chỉ có một món là bọt biển. Bọt biển phải là thẻ của giỏ đó, mà không có ảnh giỏ nào khác bọt biển để làm ảnh mẫu (ảnh giỏ không được giống thẻ). Ý "bọt biển thân đầy lỗ" vẫn ở ô Học "Full of holes" và câu q3.
> Thẻ đổi so với kệ cũ, để ảnh giỏ khác loài với mọi thẻ: bạch tuộc, sao biển thành ảnh giỏ (ảnh ô Học); thêm hai thẻ mới là con mực (thân mềm, `examples` ô "Soft bodies" có "a squid swims fast") và hải sâm có gai (da gai, `examples` ô "Spiny skin" có "a sea cucumber"). Hai ảnh mới, brief ở thẻ. App không đọc `examples` từ SK-070, nên đây là lần đầu bé nghe tên hai con này: bé xếp bằng điều nhìn thấy (thân mềm, da có gai), đúng ý chính một, hai.
> **Bỏ hai món bẫy** (cá ngựa, cá heo; nhóm "Has a backbone"), theo Duy chốt 25/11. Ý "con biển có xương sống" của bẫy cũ đã có ở Quiz: câu q4 (con nào không có xương sống: cá heo là lựa chọn sai), q5 (con nào có xương sống: cá ngựa). Không cần đề xuất câu mới.

### tray
id: 17510c64-5e7c-431f-b26b-d02c97fc44d6
type: sort_into_groups
version: 1
prompt.en: Put each animal in its basket.
prompt.vi: Em xếp mỗi con vật vào đúng giỏ nhé.
messages.start.en: Is its body soft or spiny?
messages.start.vi: Thân nó mềm hay có gai nhỉ?
messages.done.en: Great! None of them has a backbone.
messages.done.vi: Tuyệt! Không con nào có xương sống.
> `done` giữ chữ `balanced` cũ: cả bốn thẻ đều không có xương sống, nối ý xuyên suốt bài bảy, tám. `prompt` sáu từ, `start` sáu từ, `done` bảy từ.

#### group tray_soft
label.en: Soft body
label.vi: Thân mềm
color: vang_hoe
image.brief: Dùng lại hình `explore_soft`. Từ khoá tìm ảnh (EN): octopus on sea floor underwater
image.alt.en: An octopus under the sea
image.alt.vi: Con bạch tuộc dưới biển

#### group tray_spiny
label.en: Spiny skin
label.vi: Da có gai
color: nau_dat
image.brief: Dùng lại hình `explore_spiny`. Từ khoá tìm ảnh (EN): starfish on rock tide pool
image.alt.en: A starfish on a rock
image.alt.vi: Con sao biển trên tảng đá

#### item tray_squid
label.en: Squid
label.vi: Con mực
group: tray_soft
image.brief: [ảnh] Một con mực ống còn sống bơi dưới nước biển xanh, ảnh ngang, nhìn nghiêng, thấy rõ thân mềm dài và các xúc tu; không phải mực ở chợ, trên đĩa hay phơi khô; không có thợ lặn, không có tay người, không có chữ. Ưu tiên ảnh NOAA trên Commons, không kèm logo. Từ khoá tìm ảnh (EN): squid swimming underwater side view
image.alt.en: A squid in the sea
image.alt.vi: Con mực dưới biển
feedback.en: Look at its body. Any spines?
feedback.vi: Em nhìn thân nó. Có gai không?
> Ảnh mới (đợt 4). Chữ cho bé gọi "con mực", không gọi "cá mực" (bảng Tên gọi ở `_topic.md`). [CẦN KIỂM] Mực thuộc ngành thân mềm.

#### item tray_snail
label.en: Snail
label.vi: Con ốc sên
group: tray_soft
image.brief: [ảnh] Một con ốc sên bò trên lá xanh, ảnh ngang, nhìn nghiêng, thấy rõ vỏ xoắn và phần thân mềm thò ra cùng hai râu; không có tay người, không có chữ. Từ khoá tìm ảnh (EN): garden snail on leaf side view
image.alt.en: A snail on a leaf
image.alt.vi: Con ốc sên trên lá
feedback.en: Look at the part out of its shell.
feedback.vi: Em nhìn phần thò ra khỏi vỏ nhé.
> Hình gốc, dùng lại ở câu q2, từ `mollusc` và các chủ đề khác.
> `feedback` ốc sên chỉ vào phần thân thò ra (thấy được trong ảnh), không nói "mềm": vỏ ốc cứng, bé dễ xếp ốc vào giỏ "có gai".

#### item tray_urchin
label.en: Sea urchin
label.vi: Nhím biển
group: tray_spiny
image.brief: [ảnh] Một con nhím biển đen gai dài nằm trên đá dưới nước nông, ảnh ngang, thấy cả con và các gai; không có tay người, không có chữ; không phải nhím biển đã tách vỏ để ăn. Từ khoá tìm ảnh (EN): sea urchin on rock underwater
image.alt.en: A sea urchin on a rock
image.alt.vi: Con nhím biển trên đá
feedback.en: Look at the long points all over it.
feedback.vi: Em nhìn những mũi nhọn dài khắp mình nó nhé.
> [CẦN KIỂM] Nhím biển thuộc ngành da gai. Hình gốc, dùng lại ở câu q1, câu q4.

#### item tray_sea_cucumber
label.en: Sea cucumber
label.vi: Hải sâm
group: tray_spiny
image.brief: [ảnh] Một con hải sâm còn sống nằm trên cát hay rạn đá dưới biển, ảnh ngang, nhìn từ trên xuống hoặc nghiêng, thấy rõ cả con và lớp da có nhiều gai nhọn hay u nhọn nổi lên (ví dụ hải sâm dứa *Thelenota ananas*); không phải hải sâm khô ở chợ hay trên đĩa; không có thợ lặn, không có tay người, không có chữ. Từ khoá tìm ảnh (EN): prickly sea cucumber Thelenota ananas reef
image.alt.en: A sea cucumber with bumpy spines
image.alt.vi: Con hải sâm có nhiều gai nhỏ
feedback.en: Look closely at its bumpy skin.
feedback.vi: Em nhìn kỹ lớp da sần của nó nhé.
> Ảnh mới (đợt 4). [CẦN KIỂM] Hải sâm thuộc ngành da gai (như sao biển, nhím biển); nhiều loài có u, gai mềm trên da. Designer chọn loài thấy rõ gai bằng mắt. Không có ảnh hải sâm thấy rõ gai thì báo PM, đừng chọn ảnh hải sâm da trơn (bé không thấy "da có gai").
> `feedback` bốn thẻ năm đến tám từ EN, chỉ chỗ cần nhìn (thân, gai, da), không gọi tên giỏ.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format: `single_choice` (q1, q3, q4, q5; ba lựa chọn), `true_false` (q2, q6). Bài này không dùng `order_sequence`: các nhóm không có thứ tự tự nhiên.

### q1
id: 2bdb4681-ae25-48a7-8c07-5b1260cb1476
format: single_choice
version: 1
dok: 1
prompt.en: Which one has a soft body?
prompt.vi: Con nào có thân mềm?
image.brief: Dùng lại hình `q1` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): village pond duckweed bank
image.alt.en: A pond in a village
image.alt.vi: Cái ao ở làng quê
hint.en: Look for one with no hard shell.
hint.vi: Em tìm con không có vỏ cứng nhé.
explanation_correct.en: Yes! An octopus can squeeze into small gaps.
explanation_correct.vi: Đúng rồi! Thân bạch tuộc mềm, chui lọt cả khe nhỏ.
explanation_wrong.en: The answer is the octopus. Its body is soft.
explanation_wrong.vi: Đáp án là bạch tuộc. Thân bạch tuộc mềm.
> Hai lựa chọn sai đều cứng bên ngoài (cua có vỏ, nhím biển có gai). Rà chữ tester 13/11 (N5): thay rùa (con quen) bằng nhím biển (mới hôm nay), để bạch tuộc không là con mới duy nhất giữa hai con quen. Không dùng ốc ở câu này: ốc có vỏ cứng, dễ làm bé rối; câu q2 nói riêng về ốc.

#### option q1_crab
correct: false
feedback.en: A crab has a hard shell.
feedback.vi: Con cua có vỏ cứng.
label.en: crab
label.vi: con cua
image.brief: Dùng lại hình `explore_crabs` ở bài `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`. Từ khoá tìm ảnh (EN): freshwater rice field crab mud
image.alt.en: A crab on the mud
image.alt.vi: Con cua trên bùn

#### option q1_urchin
correct: false
feedback.en: A sea urchin is hard and spiny.
feedback.vi: Nhím biển cứng và đầy gai.
label.en: sea urchin
label.vi: nhím biển
image.brief: Dùng lại hình `tray_urchin`. Từ khoá tìm ảnh (EN): sea urchin on rock underwater
image.alt.en: A sea urchin on a rock
image.alt.vi: Con nhím biển trên đá

#### option q1_octopus
correct: true
label.en: octopus
label.vi: bạch tuộc
image.brief: [ảnh] Một con bạch tuộc khác ảnh ô "Soft bodies": bạch tuộc đang bơi hay đang len vào khe đá dưới nước, ảnh ngang, thấy rõ thân mềm và các xúc tu; khác góc, khác nền với ảnh ô Học (khác loài thì tốt); không có thợ lặn, không có tay người, không có chữ; không phải bạch tuộc ở chợ hay trên đĩa. Ưu tiên ảnh NOAA trên Commons, không kèm logo. Từ khoá tìm ảnh (EN): octopus swimming reef crevice underwater
image.alt.en: An octopus by the rocks
image.alt.vi: Con bạch tuộc bên khe đá
> SK-077 phần C (đợt 4): ảnh mới, brief mới cho designer. Ảnh bạch tuộc của ô "Soft bodies" dùng sáu chỗ trong bài (tối đa ba); từ đợt 4 ảnh đó là ô Học, giỏ "Soft body", thẻ thưởng. Ảnh mới dùng ở câu này, câu q5 và từ `octopus`. Ảnh len vào khe đá khớp giải thích khi đúng ("can squeeze into small gaps").

### q2
id: 85d58197-2210-4992-96c4-fb692fcf7887
format: true_false
version: 1
dok: 1
prompt.en: A snail has a soft body.
prompt.vi: Con ốc có thân mềm.
image.brief: Dùng lại hình `tray_snail`. Từ khoá tìm ảnh (EN): garden snail on leaf side view
image.alt.en: A snail on a leaf
image.alt.vi: Con ốc sên trên lá
answer: true
hint.en: Look at the part out of the shell.
hint.vi: Em nhìn phần thân thò ra khỏi vỏ nhé.
explanation_correct.en: Yes! The shell is hard. The body is soft.
explanation_correct.vi: Đúng rồi! Vỏ ốc cứng, nhưng thân ốc mềm.
explanation_wrong.en: This is true. A snail's body is soft.
explanation_wrong.vi: Câu này đúng. Thân con ốc mềm.
feedback_false.en: A snail's body comes out soft and wet.
feedback_false.vi: Thân ốc thò ra khỏi vỏ, mềm và ướt.

### q3
id: a85cce51-0ccb-448a-9249-9eb1403a5613
format: single_choice
version: 1
dok: 1
prompt.en: Which one is full of tiny holes?
prompt.vi: Con nào có thân đầy lỗ nhỏ?
image.brief: [ảnh] Mặt biển xanh và một bãi cát vắng, ảnh ngang, chụp rộng; không có con vật, không có người, không có thuyền, không có chữ. Từ khoá tìm ảnh (EN): empty beach blue sea
image.alt.en: A beach by the sea
image.alt.vi: Bãi biển vắng
hint.en: Look closely at each body.
hint.vi: Em nhìn thật kỹ thân của từng con nhé.
explanation_correct.en: Yes! Water flows through a sponge's holes.
explanation_correct.vi: Đúng rồi! Nước chảy qua những lỗ nhỏ trên thân bọt biển.
explanation_wrong.en: The answer is the sponge. It is full of holes.
explanation_wrong.vi: Đáp án là bọt biển. Thân bọt biển đầy lỗ nhỏ.
> Hình gốc của câu hỏi (bãi biển trung tính), dùng lại ở câu q4.

#### option q3_sponge
correct: true
label.en: sea sponge
label.vi: bọt biển
image.brief: Dùng lại hình `explore_sponge`. Từ khoá tìm ảnh (EN): sea sponge on reef holes
image.alt.en: A sea sponge on a reef
image.alt.vi: Bọt biển trên rạn san hô

#### option q3_starfish
correct: false
feedback.en: A starfish has spiny skin, not holes.
feedback.vi: Sao biển có da gai, không đầy lỗ.
label.en: starfish
label.vi: sao biển
image.brief: [ảnh] Một con sao biển còn sống khác ảnh ô "Spiny skin": sao biển màu khác (đỏ, cam hay xanh), nằm trên cát hay rạn đá dưới nước, ảnh ngang, nhìn từ trên xuống, thấy rõ các cánh và lớp da sần có gai nhỏ (khác loài thì tốt); không phải sao biển phơi khô làm đồ lưu niệm, không có tay người, không có chữ. Từ khoá tìm ảnh (EN): cushion sea star sand underwater
image.alt.en: A starfish on the sand
image.alt.vi: Con sao biển trên cát
> SK-077 phần C (đợt 4): ảnh mới, brief mới cho designer. Ảnh sao biển ô "Spiny skin" dùng sáu chỗ trong bài và hiện ba lần trong lượt (câu này, q5, q6). Từ đợt 4 ảnh đó là ô Học, giỏ "Spiny skin", câu q6; ảnh mới dùng ở câu này, câu q5, từ `starfish`. Designer chọn ảnh khác brief thì ghi câu tả ảnh thật (luật 12).

#### option q3_crab
correct: false
feedback.en: A crab has a hard, smooth shell.
feedback.vi: Con cua có vỏ cứng và nhẵn.
label.en: crab
label.vi: con cua
image.brief: Dùng lại hình `explore_crabs` ở bài `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`. Từ khoá tìm ảnh (EN): freshwater rice field crab mud
image.alt.en: A crab on the mud
image.alt.vi: Con cua trên bùn

### q4
id: c96a07a1-c26a-43f2-9a9e-86f5f233ac10
format: single_choice
version: 1
dok: 2
prompt.en: Which animal has no backbone?
prompt.vi: Con nào không có xương sống?
image.brief: Dùng lại hình `q3`. Từ khoá tìm ảnh (EN): empty beach blue sea
image.alt.en: A beach by the sea
image.alt.vi: Bãi biển vắng
hint.en: Which ones have bones inside?
hint.vi: Em nghĩ xem con nào có xương bên trong?
explanation_correct.en: Yes! A sea urchin has spines, not bones.
explanation_correct.vi: Đúng rồi! Nhím biển có gai, không có xương sống.
explanation_wrong.en: The answer is the sea urchin. It has no backbone.
explanation_wrong.vi: Đáp án là nhím biển. Nhím biển không có xương sống.
> DOK 2: phân loại. Cá heo sống dưới biển như nhím biển nhưng có xương sống; cá vàng là cá, có xương sống. Bé phải nghĩ về xương bên trong, không chọn theo chỗ sống. Rà chữ tester 13/11 (N5): thay ếch (con quen) bằng cá ngựa, dọn đường cho câu q5. 28/11 (tester đợt 4 SK-071, luật ảnh 11): cá ngựa đổi sang cá vàng, lý do ở dòng `>` dưới lựa chọn `q4_goldfish`. Nay hai con biển (cá heo, nhím biển), một con nuôi trong bể (cá vàng).
> Rà chữ tester 13/11 (n13): q4 "không có xương sống" và q5 "có xương sống" chỉ khác chữ "không"; không viết được dạng khẳng định giữ ý. Giữ q4 trước q5; đề xuất ios-dev ở Ghi chú cho dev.

#### option q4_dolphin
correct: false
feedback.en: A dolphin has a backbone, like us.
feedback.vi: Cá heo có xương sống, giống mình.
label.en: dolphin
label.vi: cá heo
image.brief: Dùng lại hình `tray_dolphin` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): dolphin jumping out of sea NOAA
image.alt.en: A dolphin jumping out of the sea
image.alt.vi: Cá heo nhảy lên khỏi mặt biển

#### option q4_urchin
correct: true
label.en: sea urchin
label.vi: nhím biển
image.brief: Dùng lại hình `tray_urchin`. Từ khoá tìm ảnh (EN): sea urchin on rock underwater
image.alt.en: A sea urchin on a rock
image.alt.vi: Con nhím biển trên đá

#### option q4_goldfish
correct: false
feedback.en: A goldfish has a backbone, like all fish.
feedback.vi: Cá vàng có xương sống, như mọi loài cá.
label.en: goldfish
label.vi: cá vàng
image.brief: Dùng lại hình `tray_goldfish` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): goldfish aquarium plants side view
image.alt.en: A goldfish in a tank
image.alt.vi: Cá vàng trong bể
> [CẦN KIỂM] Cá vàng là cá, có xương sống.
> SK-071 sau tester đợt 4 (28/11, PM chốt, luật ảnh 11): lựa chọn cá ngựa đổi sang cá vàng. Bản cũ dùng một ảnh cá ngựa ở câu này (lựa chọn sai của "không có xương sống") và câu q5 (đáp án của "có xương sống"): cùng ảnh, cùng một điều, hỏi ngược nhau, nên bé trả lời q5 bằng cách nhớ q4. Câu vẫn đúng ý: cá vàng có xương sống, nên là lựa chọn sai; đáp án vẫn là nhím biển. Ảnh cá vàng đã có ở câu w2 ("A fish uses legs to swim.", hỏi cách bơi): hai lần trong lượt, hai điều khác nhau (cách bơi; xương sống), đạt luật 11. `feedback` tám từ EN, nói luôn mắt xích "cá thì có xương sống" mà câu q5 cần.
> Cũ (lịch sử): `#### option q4_seahorse`, `feedback` "A seahorse has fins, like a fish." · "Cá ngựa có vây, giống các loài cá."; brief gốc ảnh cá ngựa nay chuyển xuống lựa chọn q5_seahorse.

### q5
id: b4bcbbdd-53e2-4526-9293-d023badfcc93
format: single_choice
version: 1
dok: 2
prompt.en: Which one has a backbone?
prompt.vi: Con nào có xương sống?
image.brief: Dùng lại hình `q3` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): village house yard Vietnam morning
image.alt.en: A yard in a village
image.alt.vi: Sân nhà ở làng quê
hint.en: Remember: fish have backbones.
hint.vi: Em nhớ nhé: cá có xương sống.
explanation_correct.en: Yes! A seahorse has fins. It is a fish.
explanation_correct.vi: Đúng rồi! Cá ngựa có vây nên là một loài cá.
explanation_wrong.en: The answer is the seahorse. It is a fish.
explanation_wrong.vi: Đáp án là cá ngựa. Cá ngựa là một loài cá.
> DOK 2, ôn cả chủ đề: cá ngựa không giống cá chép, nhưng là cá (bài bốn), nên có xương sống (bài bảy). Gợi ý cho bé một mắt xích, bé phải tự nhận ra cá ngựa là cá. Từ SK-071 đợt 4 cá ngựa không còn ở kệ Chơi (bỏ bẫy); từ 28/11 cũng không còn ở câu q4 (đổi sang cá vàng, luật ảnh 11), nên câu này là lần đầu bé gặp cá ngựa. Câu vẫn giữ DOK 2: bé nhìn vây trên ảnh, nhận ra cá ngựa là cá, rồi nối với "cá có xương sống" (gợi ý, và `feedback` cá vàng ở q4 nếu bé chọn nhầm). Hai lựa chọn sai (bạch tuộc, sao biển) là hai con bé đã học hôm nay không có xương sống.

#### option q5_octopus
correct: false
feedback.en: An octopus has a soft body, no bones.
feedback.vi: Bạch tuộc thân mềm, không có xương.
label.en: octopus
label.vi: bạch tuộc
image.brief: Dùng lại hình `q1_octopus`. Từ khoá tìm ảnh (EN): octopus swimming reef crevice underwater
image.alt.en: An octopus by the rocks
image.alt.vi: Con bạch tuộc bên khe đá
> SK-077 phần C (đợt 4): dùng ảnh bạch tuộc thứ hai (gốc ở câu q1).

#### option q5_starfish
correct: false
feedback.en: A starfish has spiny skin, no backbone.
feedback.vi: Sao biển có da gai, không có xương sống.
label.en: starfish
label.vi: sao biển
image.brief: Dùng lại hình `q3_starfish`. Từ khoá tìm ảnh (EN): cushion sea star sand underwater
image.alt.en: A starfish on the sand
image.alt.vi: Con sao biển trên cát
> SK-077 phần C (đợt 4): dùng ảnh sao biển thứ hai (gốc ở câu q3).

#### option q5_seahorse
correct: true
label.en: seahorse
label.vi: cá ngựa
image.brief: [ảnh] Một con cá ngựa bám đuôi vào cọng rong dưới nước, ảnh ngang, nhìn nghiêng, thấy cả con; không phải cá ngựa phơi khô, không có tay người, không có chữ. Từ khoá tìm ảnh (EN): seahorse underwater seagrass side view
image.alt.en: A seahorse under the sea
image.alt.vi: Con cá ngựa dưới biển
> [CẦN KIỂM] Cá ngựa là cá, có xương sống, có vây.
> Hình gốc (28/11): chuyển từ lựa chọn `q4_seahorse` (đã đổi sang cá vàng). Ảnh không đổi: designer đổi khoá mục ảnh `q4.q4_seahorse` thành `q5.q5_seahorse`, cùng ảnh (trước đó SK-071 đợt 4 đã đổi `tray.tray_seahorse` thành `q4.q4_seahorse`). Ảnh cá ngựa nay một chỗ trong bài.

### q6
id: 451a8f93-876c-4769-8068-c8a9e2873490
format: true_false
version: 1
dok: 2
misconception: starfish_is_fish
prompt.en: A starfish is a fish.
prompt.vi: Sao biển là một loài cá.
image.brief: Dùng lại hình `explore_spiny`. Từ khoá tìm ảnh (EN): starfish on rock tide pool
image.alt.en: A starfish on a rock
image.alt.vi: Con sao biển trên tảng đá
answer: false
hint.en: Does it have fins and a backbone?
hint.vi: Sao biển có vây và xương sống không?
explanation_correct.en: A starfish has no backbone. It is not a fish.
explanation_correct.vi: Sao biển không có xương sống. Sao biển không phải là cá.
explanation_wrong.en: This is false. A starfish is not a fish.
explanation_wrong.vi: Câu này sai. Sao biển không phải là cá.
feedback_true.en: A starfish has no fins and no backbone.
feedback_true.vi: Sao biển không có vây, không có xương sống.
> Câu misconception (`starfish_is_fish`): tên tiếng Anh "starfish", "jellyfish" có chữ "fish"; tiếng Việt có "cá mực". Bé nghe tên hoặc thấy con vật sống dưới biển là nghĩ "cá", sẽ chạm gật đầu.
> DOK 2: áp đặc điểm của cá (vây, mang, xương sống; bài bốn, bảy) vào một con vật biển. Đáp án Sai, giải thích khi đúng không mở đầu bằng "Yes!".

## Từ vựng

### octopus
id: 12129383-0829-4cb8-b651-32f33d4fd0fe
tier: core
term.en: octopus
term.vi: bạch tuộc
example.en: An octopus has eight arms.
example.vi: Bạch tuộc có tám xúc tu.
image.brief: Dùng lại hình `q1_octopus`. Từ khoá tìm ảnh (EN): octopus swimming reef crevice underwater
image.alt.en: An octopus by the rocks
image.alt.vi: Con bạch tuộc bên khe đá
> SK-077 phần C (đợt 4): dùng ảnh bạch tuộc thứ hai (gốc ở câu q1).

### starfish
id: 9045d4f1-2f26-4b78-a8ee-e3dcdc7c5dd6
tier: core
term.en: starfish
term.vi: sao biển
example.en: A starfish lives in the sea.
example.vi: Sao biển sống ở biển.
image.brief: Dùng lại hình `q3_starfish`. Từ khoá tìm ảnh (EN): cushion sea star sand underwater
image.alt.en: A starfish on the sand
image.alt.vi: Con sao biển trên cát
> SK-077 phần C (đợt 4): dùng ảnh sao biển thứ hai (gốc ở câu q3).

### sponge
id: 10006fcc-c492-41ee-8ddc-2b82dc45836f
tier: core
term.en: sea sponge
term.vi: bọt biển
example.en: A sea sponge is an animal.
example.vi: Bọt biển là một con vật.
image.brief: Dùng lại hình `explore_sponge`. Từ khoá tìm ảnh (EN): sea sponge on reef holes
image.alt.en: A sea sponge on a reef
image.alt.vi: Bọt biển trên rạn san hô

### jellyfish
id: 70ab23ed-7fcd-42ee-9e79-eb67f1330ca5
tier: extra
term.en: jellyfish
term.vi: con sứa
example.en: A jellyfish can sting.
example.vi: Con sứa có thể châm làm rát da.
image.brief: Dùng lại hình `explore_jelly`. Từ khoá tìm ảnh (EN): jellyfish swimming blue water
image.alt.en: A jellyfish in the sea
image.alt.vi: Con sứa dưới biển

### mollusc
id: eaf6490f-6a69-4890-916e-f71ff1a0abe6
tier: extra
term.en: mollusc
term.vi: động vật thân mềm
example.en: Snails and octopuses are molluscs.
example.vi: Ốc và bạch tuộc là động vật thân mềm.
image.brief: Dùng lại hình `tray_snail`. Từ khoá tìm ảnh (EN): garden snail on leaf side view
image.alt.en: A snail on a leaf
image.alt.vi: Con ốc sên trên lá
> Tên nhóm chỉ để nghe (`extra`). Chính tả Anh "mollusc".

## Thưởng

### octopus_card
id: a87d1c29-764a-44f7-8e7c-990c354811a0
set: animals
rarity: rare
name.en: Octopus
name.vi: Bạch tuộc
tag.en: A master of hiding
tag.vi: Bậc thầy ẩn nấp
fact.en: An octopus can change colour to hide.
fact.vi: Bạch tuộc đổi được màu da để ẩn nấp.
image.brief: Dùng lại hình `explore_soft`. Từ khoá tìm ảnh (EN): octopus on sea floor underwater
image.alt.en: An octopus under the sea
image.alt.vi: Con bạch tuộc dưới biển
> [CẦN KIỂM] Bạch tuộc đổi màu, đổi cả độ sần của da để ẩn mình (biên tập nhớ). Chính tả Anh "colour".

## Ghi chú cho hoạ sĩ

- **Loại hình:** toàn ảnh chụp thật, ảnh ngang. Con vật biển chụp còn sống dưới nước, không phải đồ khô, đồ ăn hay xác dạt bờ.
- **Ảnh cần tìm (tám):** bạch tuộc dưới biển; sao biển trên đá; bọt biển trên rạn san hô; sứa trôi trong nước; ốc sên trên lá; nhím biển trên đá; cá ngựa bám rong; bãi biển vắng (câu q3).
- **Ảnh khó:** bọt biển trông rõ là bọt biển (nhiều ảnh rạn san hô lẫn san hô, hải quỳ; chọn ảnh thấy rõ lỗ); bạch tuộc dưới nước không có thợ lặn; cá ngựa hoang dã (nhiều ảnh chụp ở bể thuỷ cung có kính phản chiếu).
- **Dùng lại:** bài 7 (`explore_spiders`, `tray_ant`, `explore_crabs`), bài 4 (`q1`), bài 2 (`tray_dolphin`), bài 1 (`w1`, `tray_goldfish`), *Khủng long* (`w1_buffalo`), *Hô hấp* (`q3`).
- **Ảnh mới (đợt 4), bốn ảnh** (brief ở chỗ gốc):
  - con mực còn sống dưới biển (thẻ `tray_squid`);
  - hải sâm có gai thấy rõ (thẻ `tray_sea_cucumber`);
  - bạch tuộc thứ hai, len khe đá (lựa chọn `q1_octopus`, dùng lại ở q5, từ `octopus`);
  - sao biển thứ hai, khác màu, trên cát (lựa chọn `q3_starfish`, dùng lại ở q5, từ `starfish`).
- **Màn giỏ (SK-071, đợt 4):** giỏ "Soft body" là bạch tuộc của ô Học (thẻ: ốc sên, con mực), giỏ "Spiny skin" là sao biển của ô Học (thẻ: nhím biển, hải sâm). Ảnh giỏ khác loài với mọi thẻ và không giống thẻ nào; bạch tuộc và mực cùng thân mềm, có xúc tu, nhưng dáng khác hẳn (mực thân dài, có vây). Ảnh mực chọn con thấy rõ thân dài, không chụp từ phía xúc tu. Ba món bẫy và thẻ bọt biển bỏ khỏi kệ; khoá ảnh `tray.tray_seahorse` đổi thành `q4.q4_seahorse` (cùng ảnh). **28/11 (sau tester đợt 4):** lựa chọn q4 cá ngựa đổi sang cá vàng; khoá ảnh cá ngựa đổi tiếp `q4.q4_seahorse` → `q5.q5_seahorse` (cùng ảnh); thêm `q4.q4_goldfish` trỏ `tray_goldfish` bài một.
- **Màu** (rà chữ tester 13/11 N1): Học: thân mềm `vang_hoe`, da có gai `nau_dat`, thân đầy lỗ `cham`, sứa `gi_dong`. Giỏ: thân mềm `vang_hoe`, da có gai `nau_dat`.
- **Số chỗ dùng mỗi ảnh trong bài** (dự kiến theo brief, đợt 4; chốt sau `images check`):

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ | Hiện trong lượt |
  | --- | --- | --- | --- |
  | `explore_soft` bạch tuộc | ô Học, giỏ "Soft body", thẻ thưởng | 3 | 0 |
  | ảnh mới `q1_octopus` bạch tuộc len khe đá | q1_octopus, q5_octopus, từ `octopus` | 3 | 2 (q1 đáp án "thân mềm"; q5 lựa chọn sai của "có xương sống") |
  | `explore_spiny` sao biển | ô Học, giỏ "Spiny skin", q6 | 3 | 1 |
  | ảnh mới `q3_starfish` sao biển khác màu | q3_starfish, q5_starfish, từ `starfish` | 3 | 2 (q3 "thân đầy lỗ"; q5 "có xương sống") |
  | `explore_sponge` bọt biển | ô Học, q3_sponge, từ `sponge` | 3 | 1 |
  | `tray_snail` ốc sên | thẻ, q2, từ `mollusc` | 3 | 1 |
  | `tray_urchin` nhím biển | thẻ, q1_urchin, q4_urchin | 3 | 2 (q1 lựa chọn sai của "thân mềm"; q4 đáp án "không có xương sống") |
  | `q5_seahorse` cá ngựa (khoá gốc đổi từ `q4_seahorse` 28/11) | q5_seahorse | 1 | 1 |
  | `tray_goldfish` cá vàng (bài một) | w2, q4_goldfish | 2 | 2 (w2 "cá bơi bằng chân"; q4 lựa chọn sai của "không có xương sống") |
  | `explore_crabs` cua (bài bảy) | q1_crab, q3_crab | 2 | 2 (q1 "thân mềm"; q3 "thân đầy lỗ") |
  | `explore_jelly` sứa | ô Học, từ `jellyfish` | 2 | 0 |
  | `q3` bãi biển | q3 (bị ẩn), q4 (bị ẩn) | 2 | 0 |
  | ảnh mới mực, hải sâm | thẻ | 1 mỗi ảnh | 0 |
  | các ảnh còn lại (nhện, kiến, trâu, cá heo, ao làng, sân nhà, góc vườn) | một chỗ mỗi ảnh | 1 | ≤ 1 |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (octopus, starfish, sponge). Chơi `sort_into_groups` (SK-071 đợt 4): hai giỏ (`tray_soft`, `tray_spiny`), bốn thẻ, không món bẫy. Khởi động `single_choice` (w1, hai lựa chọn), `true_false` (w2 Sai, w3 Sai). Quiz `single_choice` (q1, q3, q4, q5), `true_false` (q2 Đúng, q6 Sai). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`starfish_is_fish`).
- **q4 và q5 chỉ khác chữ "không"** ("Which animal has no backbone?" rồi "Which one has a backbone?"; rà chữ tester 13/11 n13): đề xuất ios-dev cho giọng đọc chậm hơn ở hai câu này hoặc nhấn chữ "no" · "không" (ví dụ chèn khoảng lặng ngắn trước chữ đó khi sinh giọng). Giữ thứ tự q4 trước q5.
- **Khoá `q3`** (n16, không đổi): hình gốc bãi biển mang khoá của câu hỏi `q3` bài này (khoá câu theo luật `q1`…`q6`, không đổi tên được). Câu q4 trỏ `q3` không có `ở bài`; câu q5 trỏ `q3` ở bài `ho-hap/vi-sao-ta-phai-tho` (sân nhà). Designer lưu ý khi dựng `same_as`.
- **Vị trí đáp án đúng:** hết hiệu lực 15/11 (SK-047, app xáo lựa chọn).
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, SK-071):** mở màn → `start`; Con ốc sên vào giỏ "Da có gai" → trượt về kệ, đọc `feedback` của ốc sên; Hải sâm vào "Da có gai" → nằm trong giỏ; xếp xong bốn thẻ → `done`.
- **Syllabus:** bài mới, chưa có trong `content/syllabus.json`.
- **Từ EN có thể ngoài Starters/Movers:** octopus, starfish, sponge, jellyfish, sea urchin, seahorse, squid, mollusc, spiny, sting.
