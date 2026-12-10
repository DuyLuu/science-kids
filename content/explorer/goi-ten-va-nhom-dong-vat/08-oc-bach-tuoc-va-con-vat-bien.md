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
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Soi lại lô E1 Explorer, ticket SK-161, ngày 10/12/2026 (content-editor S; bậc ghi ở dòng K1–K16 dưới Ý chính). Ticket gốc SK-041, ngày 13/11/2026.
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
> Đã kiểm E2 (kiến thức phổ thông): Ý hai: sao biển, nhím biển thuộc ngành da gai, da có gai nhỏ; ý ba: bọt biển (ngành thân lỗ) là động vật, sống bám một chỗ, lọc thức ăn từ nước.
> K1–K16 (SK-161, 10/12): bậc **sửa tại chỗ** (trước trượt K5 chưa có câu trục; K10 chưa có `> dựa trên ô`; K11 hai lời hỏi phủ định ở q4 "no backbone", q5 "None of them can walk"; K12 hint q4, q6 là câu có/không; K13 giải thích q2, q3, q6 chép kết luận hay câu hỏi; w3 `explanation_wrong` nhắc "omnivore" (gn/06 đã bỏ từ này) và `feedback_false` chín từ) → sau 0/16 (tự soát, chưa chạy máy). K1: câu chính ô đầu "Snails and octopuses have soft bodies." không có từ mới; K3 không cần. K5 câu trục "Which sea animals look unusual?" và ô cuối (sứa) chưa trả lời hẳn: bốn ô song song (tên nhóm ở nhãn ô, K5 kiểu song song). K6: câu chính + `fact` 11, 15, 15, 15 từ (không tính nhãn ô). K11: không giữ "no backbone" làm nhãn nhóm vì bài không có ô nhóm tên đó; q4, q5 viết khẳng định. **Đổi điều được hỏi nên bump `version` 1 → 2: q4 và q5** (xem từng câu). K14 dự kiến **2–3** (spiny skin, mollusc; brain ở `fact` bọt biển nếu máy tính là khái niệm: khi đó bỏ khối từ vựng `mollusc` `extra`, ví dụ ở ô Học không dùng; dev chạy `terms` rồi báo). starfish, octopus, jellyfish, sea sponge là tên thấy được. "Backbone" không còn ở bài này (K14 nhẹ hơn). K16: "three hearts" ba ≤ 10, tim không thấy trong ảnh: nói ở `fact`, không hỏi lại, đã ghi từ SK-070.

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
explanation_correct.en: Yes! A spider has eight legs.
explanation_correct.vi: Đúng rồi! Con nhện có tám chân.
explanation_wrong.en: The answer is the spider. It has eight legs.
explanation_wrong.vi: Đáp án là con nhện. Nhện có tám chân.
> ôn bài con-trung-va-con-vat-nhieu-chan, ô Spiders (con nhện có tám chân; ảnh nhện thấy tám chân). SK-161 (S): bỏ "bọ cạp" khỏi giải thích (không có ảnh ở bài này).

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
> ôn bài co-the-cac-con-vat, ô Fins (cá bơi bằng vây; ảnh cá vàng thấy vây).
> Rà chữ tester 13/11 (n12): câu cũ "Wings help birds fly." · "Cánh giúp chim bay." bỏ, vì chữ "cánh" của chim trùng chữ "cánh" của sao biển trong cùng bài, bé nghe dễ hình dung sao biển bay. Câu mới ôn bài năm, đúng chữ câu q2 bài năm (lặp có chủ ý ở bài tổng kết). Đáp án Sai, giải thích khi đúng không mở đầu bằng "Yes!".

### w3
id: 10280381-8968-4d9e-ae15-d9d905b21dbe
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/con-vat-an-gi
prompt.en: A hen eats both seeds and worms.
prompt.vi: Gà ăn cả thóc lẫn giun.
image.brief: Dùng lại hình `w3_hen` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): brown hen standing farmyard side view
image.alt.en: A hen in a yard
image.alt.vi: Con gà mái trong sân
answer: true
hint.en: Remember the Eat both picture.
hint.vi: Em nhớ lại ô Ăn tạp nhé.
explanation_correct.en: Yes! A hen eats plants and meat.
explanation_correct.vi: Đúng rồi! Gà ăn cả thực vật lẫn thịt.
explanation_wrong.en: This is true. A hen eats seeds and worms.
explanation_wrong.vi: Câu này đúng. Gà ăn thóc và ăn giun.
feedback_false.en: A hen pecks seeds and worms.
feedback_false.vi: Gà mổ thóc và mổ giun.
> ôn bài con-vat-an-gi, ô Eat both ("Some animals eat plants and meat."; thẻ Chơi gà vào giỏ Eat both, nay cùng ô). SK-161 (S): `explanation_wrong` bỏ "omnivore" (gn/06 đã bỏ từ này, tránh dựng lại K14); `feedback_false` còn sáu từ (cũ chín, vượt tám).
> E2 (content-editor 29/11 tối, nháp AI; SK-082 danh sách E2 #1 bài 8 · w3): câu cũ "A buffalo eats meat." (Sai; ôn ý hai bài sáu, ý hỏi quá nhiều) đổi sang ôn ý ba bài sáu (ăn tạp). Giữ ô w3, `true_false`, DOK 1, `recall_from` bài sáu. Gà ăn thóc và giun là ví dụ hai ô "Eat both" và đáp án câu q4 bài sáu; bài bảy w1 ôn ăn tạp bằng con vịt, nên ở đây dùng con gà. Đáp án Đúng (câu cũ Sai), nên dùng `feedback_false`. Hình là gà mái đứng trong sân (không thấy thức ăn), không phải ảnh mâm cơm của ô Học. Đổi cả câu.
> Ghi chú câu cũ: rà chữ tester 13/11 (n14) đã bỏ "A cat eats grass."; câu trâu thay vào, nay thay tiếp.

## Học

> Câu hỏi trục: Which sea animals look unusual? · Những con vật ở biển nào trông lạ?
> Vòng 2 (S, 10/12): K14 = 2 (spiny skin, mollusc): bỏ "hearts" (`fact` bạch tuộc) và "brain" (`fact` bọt biển) khỏi chữ Học theo pm (bộ phận không thấy, tính K14).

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
fact.en: An octopus has eight soft arms.
fact.vi: Bạch tuộc có tám cánh tay mềm.
> SK-161 vòng 2 (S, 10/12, L6): `fact` cũ "An octopus has three hearts." · "Bạch tuộc có ba quả tim." bỏ (bộ phận không thấy trong ảnh, tính K14 theo pm; nguồn Monterey Bay Aquarium "Day octopus", NOAA Ocean Service đã mở 25/11, chép lại nếu cần). `fact` mới nói điều đếm được trên ảnh: tám cánh tay mềm (kiến thức phổ thông; một con số, tám ≤ mười; ví dụ hai ô cũng nói tám xúc tu, từ `octopus` có câu "An octopus has eight arms."). Không trùng `fact` thẻ bạch tuộc ("An octopus can change colour to hide.").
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
> Đã kiểm E2 (kiến thức phổ thông): Ốc, bạch tuộc, mực thuộc ngành thân mềm. Người Việt hay gọi "cá mực", nhưng mực không phải cá; chữ cho bé dùng "con mực".
> Hình gốc, dùng lại ở thẻ Chơi `tray_octopus` (29/11; trước là ảnh giỏ "Soft body") và thẻ thưởng. Từ SK-071 đợt 4, câu q1, câu q5, từ `octopus` dùng ảnh bạch tuộc thứ hai (ảnh này dùng sáu chỗ, tối đa ba).

#### group explore_spiny
label.en: Spiny skin
label.vi: Da có gai
color: nau_dat
sentence.en: A starfish has spiny skin and arms.
sentence.vi: Sao biển có da gai và có nhiều cánh.
fact.en: Like starfish, sea urchins walk on tiny feet.
fact.vi: Giống sao biển, nhím biển đi bằng những bàn chân nhỏ xíu.
> Đã kiểm SK-111 (ASU Ask A Biologist, Two Oceans Aquarium) Sao biển và nhím biển cùng nhóm da gai; cả hai di chuyển bằng rất nhiều chân ống nhỏ. Nguồn (đã mở 25/11): Arizona State University, Ask A Biologist, "Sea urchins do research", https://askabiologist.asu.edu/explore/sea-urchins-do-research ("By attaching their tube feet to rocks, urchins can pull themselves along the rocky bottom…" · "One thing you can see with both the urchin and the starfish are their tube feet"); phụ: Two Oceans Aquarium, "Microscopic marvel: a very close look at sea urchins", https://aquarium.co.za/news/microscopic-marvel-a-very-close-look-at-sea-urchins ("Starfish, sea urchins and sea cucumbers all have tube feet…"). Trang Monterey Bay Aquarium dùng lúc đầu chặn máy (405), bỏ.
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
> Đã kiểm E2 (kiến thức phổ thông): Sao biển, nhím biển, hải sâm thuộc ngành da gai; phần lớn sao biển có năm cánh, có loài nhiều hơn. Ô này không nói "sao biển không phải là cá", để câu q6 vẫn là suy luận.
> Hình gốc, dùng lại ở câu q6 (giỏ "Spiny skin" bỏ 29/11). Từ SK-071 đợt 4, câu q3, câu q5, từ `starfish` dùng ảnh sao biển thứ hai (ảnh này dùng sáu chỗ và hiện ba lần trong lượt).

#### group explore_sponge
label.en: Full of holes
label.vi: Thân đầy lỗ
color: cham
sentence.en: A sponge is an animal full of holes.
sentence.vi: Bọt biển là một con vật, thân đầy lỗ nhỏ.
fact.en: A sponge stays in one place.
fact.vi: Bọt biển ở yên một chỗ.
> SK-161 vòng 2 (S, 10/12, L6): `fact` cũ "Sponges have no mouth and no brain." · "Bọt biển không có miệng, cũng không có não." bỏ (bộ phận không thấy, "brain" tính K14; nguồn NOAA Ocean Exploration, National Geographic đã mở 25/11 ghi ở dòng dưới, chép lại nếu cần). `fact` mới là ví dụ một cũ ("it stays in one place"): bọt biển trưởng thành bám một chỗ trên rạn (kiến thức phổ thông, ý chính ba đã ghi); ảnh bọt biển trên rạn khớp. Chữ in mười bốn từ.
> Đã kiểm SK-111 (NOAA Ocean Exploration, National Geographic) Bọt biển là động vật không có miệng, không có não. Nguồn (đã mở 25/11): NOAA Ocean Exploration, "What is a carnivorous sponge?", https://oceanexplorer.noaa.gov/ocean-fact/what-is-a-carnivorous-sponge/ ("Because sponges have no mouths or stomachs…" · "They have no nerves, blood, or internal organs of any kind."); National Geographic, "Simple sponges provide clues to origin of nervous system", https://www.nationalgeographic.com/science/article/simple-sponges-provide-clues-to-origin-of-nervous-system ("They have no brains or, for that matter, any neurons…").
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
> [CẦN KIỂM] Sứa dạt lên bãi biển vẫn có thể châm. Nguồn (đã mở 25/11): National Park Service, Gulf Islands, "Jellyfish and siphonophores", https://www.nps.gov/guis/learn/nature/jellyfish-and-siphonophores.htm ("Stay away from jellyfish washed up on the shore because some can still sting days after washed up."); NOAA Ocean Service, "Beach dangers", https://oceanservice.noaa.gov/hazards/beach-dangers/ ("Be careful around jellies washed up on the sand as some still sting…"). Phần "chỉ nhìn, đừng chạm" là lời dặn an toàn. SK-111 giữ cờ: dòng an toàn (châm); nguồn NPS, NOAA đỡ đúng câu, chờ người kiểm.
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
> Đã kiểm E2 (kiến thức phổ thông): Sứa thuộc ngành ruột khoang (Cnidaria), không thuộc thân mềm; tua sứa có tế bào châm. Ô này không xếp sứa vào nhóm nào khác, không có câu quiz về sứa, chỉ có từ `extra`.
> Ví dụ ba là lời dặn an toàn (cả sứa dạt vào bờ vẫn châm được) [CẦN KIỂM].

### new_words
id: bfb3c3e4-615b-4c35-b400-99e5d41a47e5
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: octopus, starfish, sponge

## Chơi

> **Bài ráp hình lớn của chủ đề** (SK-081 bậc 4, `capstone`; Duy 29/11 sáng: theo đề xuất PM, 3 giỏ chim · cá · thân mềm, mỗi giỏ 2 thẻ). Xếp vào giỏ (`sort_into_groups`), chế độ từng giỏ một (`rules.json › explorer.play_mode`). Ba giỏ mở lần lượt: "Bird" · "Chim" (chim cánh cụt, chim sẻ), "Fish" · "Cá" (cá chép, cá rô đồng), "Soft body" · "Thân mềm" (bạch tuộc, ốc sên). Sáu thẻ, 2·2·2; thẻ sai không vào giỏ; xếp hết sáu thẻ là xong. Nháp AI 29/11, content-editor.
> - **Thẻ lấy từ nhiều bài** (R4): chim từ bài 3, cá từ bài 4 và 5, thân mềm từ chính bài 8, nên bài cuối vẫn giữ ý của bài (ô "Soft bodies"). Chim cánh cụt gọi lại `all_birds_fly` (bài 3): chim không bay vẫn vào giỏ "Bird".
> - **Thứ tự giỏ:** "Bird" trước (lông vũ, mỏ dễ thấy nhất), rồi "Fish" (vây, đuôi), "Soft body" cuối (thân mềm khó nhìn nhất; ở giỏ cuối mọi thẻ còn lại đều đúng).
> - **Tên giỏ** theo quy ước SK-071: "Bird", "Fish" là tên loại; "Soft body" · "Thân mềm" là tên nhóm bé đã học ở ô Học (bảng Tên gọi ở `_topic.md`: nhãn "soft body"), không có tên loại nào ngắn hơn cho bé năm đến bảy tuổi ("mollusc" chỉ là từ `extra`). Lệch nhẹ luật "cùng một dạng ngữ pháp", ghi lý do ở đây.
> - **Ảnh giỏ khác loài với mọi thẻ:** "Bird" là con vịt (ảnh giỏ "Bird" của bài 3), "Fish" là đàn cá nhỏ (bài 1 `q4_fish`; bản cắt vuông có sẵn), "Soft body" là con mực (ảnh thẻ mực cũ của bài này, nay chuyển lên giỏ). Đổi thẻ mực thành ảnh giỏ vì mực có vây: để mực làm thẻ, bé ở giỏ "Fish" dễ chạm mực rồi bị từ chối dù nhìn đúng ("có vây"). Thẻ bạch tuộc dùng ảnh ô Học `explore_soft` (ba chỗ: ô Học, thẻ, thẻ thưởng).
> - **Bỏ khỏi Chơi** (29/11): giỏ "Spiny skin" và hai thẻ nhím biển, hải sâm. Ý "da có gai" vẫn ở ô Học "Spiny skin", câu q1, q3, q5, q6. Grep khoá trước khi bỏ (luật TEMPLATE): `tray_urchin` là hình gốc của `q1_urchin`, `q4_urchin` trong bài này, không bài nào khác trỏ; brief gốc chuyển xuống `q1_urchin`, `q4_urchin` trỏ `q1_urchin`. `tray_sea_cucumber`, `tray_spiny`, `tray_squid` không chỗ nào khác trỏ. Ảnh hải sâm (NOAA, Guam) không còn chỗ dùng; nguồn còn trong lịch sử file chọn ảnh.
> - Lịch sử: SK-071 bước 1 (27/11) có hai giỏ Thân mềm · Da có gai, bốn thẻ (ốc sên, con mực, nhím biển, hải sâm); trước nữa là khay `build_tray` có ba món bẫy (cá ngựa, cá heo, bọt biển). Ý "con biển có xương sống" của bẫy cũ ở câu q4, q5.

### tray
id: 17510c64-5e7c-431f-b26b-d02c97fc44d6
type: sort_into_groups
version: 1
prompt.en: Put each animal in its basket.
prompt.vi: Em xếp mỗi con vật vào đúng giỏ nhé.
messages.start.en: Look for feathers, fins or a soft body.
messages.start.vi: Em tìm lông vũ, vây hoặc thân mềm nhé.
messages.done.en: Great! You know so many animal groups.
messages.done.vi: Tuyệt! Em biết thật nhiều nhóm con vật rồi.
> 29/11: `start`, `done` đổi (chữ mới, cần clip). `done` cũ "None of them has a backbone." sai khi bộ thẻ có chim, cá. `prompt` sáu từ (giữ), `start` tám từ (nói cách nhìn để xếp, không thay câu chung của app), `done` bảy từ, đúng với cả bộ thẻ.

#### group tray_bird
label.en: Bird
label.vi: Chim
color: do_son
image.brief: Dùng lại hình `w1_duck` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): duck standing pond bank
image.alt.en: A duck standing on the grass
image.alt.vi: Con vịt đứng trên bãi cỏ
> Cùng ảnh giỏ "Bird" bài 3 (con vịt, gốc `w1_duck` bài 1; mục chọn ảnh chép bản cắt vuông `tray.tray_bird` của bài 3). Khác loài với chim cánh cụt, chim sẻ. Ba giỏ khác màu nhau.

#### group tray_fish
label.en: Fish
label.vi: Cá
color: cham
image.brief: Dùng lại hình `tray_clownfish` ở bài `noi-song-tren-trai-dat/bien-va-dai-duong`. Từ khoá tìm ảnh (EN): clownfish anemone
image.alt.en: A clownfish in an anemone
image.alt.vi: Cá hề trong hải quỳ
> SK-114 F7 (designer 01/12; content-editor sửa brief, `alt` vòng 2, nháp AI; pm chốt điểm 7): ảnh giỏ "Fish" nay là một con cá hề to trong hải quỳ (Public domain), thấy vây, đuôi; ảnh cũ đàn cá nhỏ trên cát (gốc 1023 px) cá quá nhỏ, không crop chặt được. Cá hề khác loài với cá chép, cá rô đồng (hai thẻ giỏ này), nên giỏ vẫn là "cá" chung, không trùng thẻ. `alt` chép đúng `alt` hình gốc ở *Những nơi sống trên Trái Đất* bài 5. Nhãn giỏ "Fish" · "Cá" giữ; không clip mới (`alt` là chữ VoiceOver).
> *(Lịch sử)* tới 01/12: đàn cá nhỏ (Openverse/Flickr, CC BY 2.0), dùng lại `q4_fish` của bài 1, `alt` "Small fish swimming in shallow water" · "Mấy con cá nhỏ bơi trong nước nông".

#### group tray_soft
label.en: Soft body
label.vi: Thân mềm
color: vang_hoe
image.brief: [ảnh] Một con mực ống còn sống bơi dưới nước biển xanh, ảnh ngang, nhìn nghiêng, thấy rõ thân mềm dài và các xúc tu; không phải mực ở chợ, trên đĩa hay phơi khô; không có thợ lặn, không có tay người, không có chữ. Ưu tiên ảnh NOAA trên Commons, không kèm logo (designer đã chọn `Bigfin Reef Squid 2.jpg`, CC BY 2.0, Silke Baron; cắt vuông). Từ khoá tìm ảnh (EN): squid swimming underwater side view
image.alt.en: A squid in the sea
image.alt.vi: Con mực dưới biển
> 29/11: hình gốc chuyển từ thẻ `tray_squid` (đã bỏ) lên giỏ; mục chọn ảnh `tray.tray_soft` nay là ảnh mực (trước là `same_as` ảnh bạch tuộc ô Học). Chữ cho bé gọi "con mực", không gọi "cá mực". [CẦN KIỂM] Mực thuộc ngành thân mềm.

#### item tray_penguin
label.en: Penguin
label.vi: Chim cánh cụt
group: tray_bird
image.brief: Dùng lại hình `tray_penguin` ở bài `goi-ten-va-nhom-dong-vat/chim-va-bo-sat`. Từ khoá tìm ảnh (EN): penguin standing rocks side view
image.alt.en: A penguin on a rock
image.alt.vi: Chim cánh cụt đứng trên tảng đá
feedback.en: Look! Does it have feathers and a beak?
feedback.vi: Em nhìn xem, nó có lông vũ và có mỏ không?
> Thẻ của bài 3, giữ khoá và `feedback` (tám từ EN). Gọi lại `all_birds_fly`: chim không bay vẫn là chim.

#### item tray_sparrow
label.en: Sparrow
label.vi: Chim sẻ
group: tray_bird
image.brief: Dùng lại hình `tray_sparrow` ở bài `goi-ten-va-nhom-dong-vat/chim-va-bo-sat`. Từ khoá tìm ảnh (EN): Eurasian tree sparrow perched branch
image.alt.en: A sparrow on a branch
image.alt.vi: Chim sẻ đậu trên cành
feedback.en: Look for feathers and a beak.
feedback.vi: Em tìm lông vũ và cái mỏ nhé.
> Thẻ của bài 3, giữ `feedback` (sáu từ EN).

#### item tray_carp
label.en: Carp
label.vi: Cá chép
group: tray_fish
image.brief: Dùng lại hình `explore_fish` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): common carp swimming underwater side view
image.alt.en: A carp swimming
image.alt.vi: Con cá chép đang bơi
feedback.en: Look! Does it have fins and scales?
feedback.vi: Em nhìn xem, nó có vây và có vảy không?
> Cá chép là ảnh giỏ "Fish" ở bài 4 và thẻ ở bài 5; ở đây là thẻ. Mục chọn ảnh trỏ bản cắt vuông `tray.tray_carp` bài 4. `feedback` bảy từ EN.

#### item tray_perch
label.en: Climbing perch
label.vi: Cá rô đồng
group: tray_fish
image.brief: Dùng lại hình `q1_perch` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): climbing perch Anabas testudineus live
image.alt.en: A climbing perch in water
image.alt.vi: Cá rô đồng dưới nước
feedback.en: Look for fins and a tail.
feedback.vi: Em tìm vây và đuôi của nó nhé.
> Thẻ của bài 4, giữ `feedback` (sáu từ EN).

#### item tray_octopus
label.en: Octopus
label.vi: Bạch tuộc
group: tray_soft
image.brief: Dùng lại hình `explore_soft`. Từ khoá tìm ảnh (EN): octopus on sea floor underwater
image.alt.en: An octopus under the sea
image.alt.vi: Con bạch tuộc dưới biển
feedback.en: Look! Does it have feathers or fins?
feedback.vi: Em nhìn xem, nó có lông vũ hay có vây không?
> Khoá mới (29/11). Ảnh ô Học, ba chỗ trong bài (ô Học, thẻ này, thẻ thưởng). Mục chọn ảnh trỏ `reward.octopus_card` (bản cắt vuông của cùng ảnh). `feedback` bảy từ EN: ở giỏ "Bird" hay "Fish", bé chạm bạch tuộc thì tự thấy nó không có lông vũ, không có vây.

#### item tray_snail
label.en: Snail
label.vi: Con ốc sên
group: tray_soft
image.brief: [ảnh] Một con ốc sên bò trên lá xanh, ảnh ngang, nhìn nghiêng, thấy rõ vỏ xoắn và phần thân mềm thò ra cùng hai râu; không có tay người, không có chữ. Từ khoá tìm ảnh (EN): garden snail on leaf side view
image.alt.en: A snail on a leaf
image.alt.vi: Con ốc sên trên lá
feedback.en: Look at the part out of its shell.
feedback.vi: Em nhìn phần thò ra khỏi vỏ nhé.
> Hình gốc, dùng lại ở câu q2, từ `mollusc` và các chủ đề khác (`sinh-vat-song-o-dau` bài 2, 3). Giữ khoá.
> `feedback` ốc sên chỉ vào phần thân thò ra (thấy được trong ảnh), không nói "mềm" (tên giỏ).
> `feedback` sáu thẻ sáu đến tám từ EN, chỉ chỗ cần nhìn (lông vũ, mỏ, vây, vảy, thân), không gọi tên giỏ.

## Quiz

> Hình tư duy: cluster (lộ trình ở `_topic.md`).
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
> dựa trên ô Soft bodies (câu chính: ốc và bạch tuộc có thân mềm; ảnh bạch tuộc thấy thân mềm, xúc tu). Hai con sai bé đã thấy cứng: cua ở bài bảy, nhím biển ở ô Spiny skin.
hint.en: Look for the body that can bend.
hint.vi: Em tìm thân mềm, uốn cong được nhé.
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
image.brief: [ảnh] Một con nhím biển đen gai dài nằm trên đá dưới nước nông, ảnh ngang, thấy cả con và các gai; không có tay người, không có chữ; không phải nhím biển đã tách vỏ để ăn. Từ khoá tìm ảnh (EN): sea urchin on rock underwater
image.alt.en: A sea urchin on a rock
image.alt.vi: Con nhím biển trên đá
> Đã kiểm E2 (kiến thức phổ thông): Nhím biển thuộc ngành da gai. Hình gốc từ 29/11 (thẻ `tray_urchin` bỏ khỏi Chơi); câu q4 dùng lại. Mục chọn ảnh `q1.q1_urchin` đã có ảnh riêng (NOAA, crop 5:2), không đổi.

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
explanation_wrong.en: This is true. A snail's body comes out wet.
explanation_wrong.vi: Câu này đúng. Thân ốc thò ra khỏi vỏ, ướt và mềm.
> dựa trên ô Soft bodies (ốc có thân mềm, mang vỏ trên lưng; ảnh ốc sên thấy phần thân thò ra).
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
hint.en: Remember the Full of holes picture.
hint.vi: Em nhớ hình Thân đầy lỗ nhé.
explanation_correct.en: Yes! A sponge has holes all over.
explanation_correct.vi: Đúng rồi! Thân bọt biển có lỗ khắp nơi.
explanation_wrong.en: The answer is the sponge. See its holes.
explanation_wrong.vi: Đáp án là bọt biển. Em nhìn những lỗ trên thân nó.
> dựa trên ô Full of holes (câu chính: bọt biển đầy lỗ; ảnh bọt biển thấy rõ lỗ). SK-161 (S): giải thích cũ chép câu hỏi hay nói "nước chảy qua lỗ" (ý ở ví dụ, app không đọc khi ô có `fact`).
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
version: 2
dok: 2
prompt.en: Which animal has spiny skin, like a starfish?
prompt.vi: Con nào có da gai, giống sao biển?
> dựa trên ô Spiny skin (câu chính "A starfish has spiny skin and arms."; `fact` "Like starfish, sea urchins walk on tiny feet."; ảnh sao biển thấy da sần có gai).
> SK-161 (S, 10/12): `version` 1 → 2 vì đổi điều được hỏi (K11: "no backbone" không phải nhãn nhóm của bài, phải viết khẳng định; pm 10/12). Đáp án vẫn nhím biển. Cần clip EN+VI mới cho prompt, hint, giải thích, hai `feedback`. K10: dựa trên ô Spiny skin (ảnh sao biển, nhím biển thấy gai; `fact` "Like starfish, sea urchins…"). DOK 2 giữ: bé nối nhím biển với sao biển qua da gai, không chọn theo chỗ sống (cá heo cũng ở biển). Ý "không có xương sống" bài không còn hỏi, vẫn ở bài bảy.
image.brief: Dùng lại hình `q3`. Từ khoá tìm ảnh (EN): empty beach blue sea
image.alt.en: A beach by the sea
image.alt.vi: Bãi biển vắng
hint.en: Remember the Spiny skin picture.
hint.vi: Em nhớ hình Da có gai nhé.
explanation_correct.en: Yes! A sea urchin has spines on its skin.
explanation_correct.vi: Đúng rồi! Nhím biển có gai trên da.
explanation_wrong.en: The answer is the sea urchin. Look at its spines.
explanation_wrong.vi: Đáp án là nhím biển. Em nhìn những chiếc gai của nó.
> DOK 2: phân loại. Cá heo sống dưới biển như nhím biển nhưng có xương sống; cá vàng là cá, có xương sống. Bé phải nghĩ về xương bên trong, không chọn theo chỗ sống. Rà chữ tester 13/11 (N5): thay ếch (con quen) bằng cá ngựa, dọn đường cho câu q5. 28/11 (tester đợt 4 SK-071, luật ảnh 11): cá ngựa đổi sang cá vàng, lý do ở dòng `>` dưới lựa chọn `q4_goldfish`. Nay hai con biển (cá heo, nhím biển), một con nuôi trong bể (cá vàng).
> Rà chữ tester 13/11 (n13): q4 "không có xương sống" và q5 "có xương sống" chỉ khác chữ "không"; không viết được dạng khẳng định giữ ý. Giữ q4 trước q5; đề xuất ios-dev ở Ghi chú cho dev.

#### option q4_dolphin
correct: false
feedback.en: A dolphin has smooth skin.
feedback.vi: Cá heo có da nhẵn.
label.en: dolphin
label.vi: cá heo
image.brief: Dùng lại hình `tray_dolphin` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): dolphin jumping out of sea NOAA
image.alt.en: A dolphin jumping out of the sea
image.alt.vi: Cá heo nhảy lên khỏi mặt biển

#### option q4_urchin
correct: true
label.en: sea urchin
label.vi: nhím biển
image.brief: Dùng lại hình `q1_urchin`. Từ khoá tìm ảnh (EN): sea urchin on rock underwater
image.alt.en: A sea urchin on a rock
image.alt.vi: Con nhím biển trên đá

#### option q4_goldfish
correct: false
feedback.en: A goldfish has scales, not spines.
feedback.vi: Cá vàng có vảy, không có gai.
label.en: goldfish
label.vi: cá vàng
image.brief: Dùng lại hình `tray_goldfish` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): goldfish aquarium plants side view
image.alt.en: A goldfish in a tank
image.alt.vi: Cá vàng trong bể
> Đã kiểm E2 (kiến thức phổ thông): Cá vàng là cá, có xương sống.
> SK-071 sau tester đợt 4 (28/11, PM chốt, luật ảnh 11): lựa chọn cá ngựa đổi sang cá vàng. Bản cũ dùng một ảnh cá ngựa ở câu này (lựa chọn sai của "không có xương sống") và câu q5 (đáp án của "có xương sống"): cùng ảnh, cùng một điều, hỏi ngược nhau, nên bé trả lời q5 bằng cách nhớ q4. Câu vẫn đúng ý: cá vàng có xương sống, nên là lựa chọn sai; đáp án vẫn là nhím biển. Ảnh cá vàng đã có ở câu w2 ("A fish uses legs to swim.", hỏi cách bơi): hai lần trong lượt, hai điều khác nhau (cách bơi; xương sống), đạt luật 11. `feedback` tám từ EN, nói luôn mắt xích "cá thì có xương sống" mà câu q5 cần.
> Cũ (lịch sử): `#### option q4_seahorse`, `feedback` "A seahorse has fins, like a fish." · "Cá ngựa có vây, giống các loài cá."; brief gốc ảnh cá ngựa nay chuyển xuống lựa chọn q5_seahorse.

### q5
id: b4bcbbdd-53e2-4526-9293-d023badfcc93
format: single_choice
version: 2
dok: 2
prompt.en: Which one is an animal?
prompt.vi: Cái nào là một con vật?
> dựa trên ô Full of holes (câu chính "A sponge is an animal full of holes."; ảnh bọt biển thấy lỗ trên thân).
> SK-161 (S, 10/12): `version` 1 → 2 vì bỏ câu mở "None of them can walk." (K11, pm 10/12); đáp án, ba lựa chọn giữ. Cần clip EN+VI mới cho prompt, hint, giải thích. K10: dựa trên ô Full of holes (câu chính "A sponge is an animal full of holes."). DOK 2 giữ: bọt biển ở yên, trông như cây hay đá, bé phải nhận nó là con vật giữa dương xỉ và hòn đá; câu mở cũ chỉ để chặn lối "chọn theo việc đi", nay bỏ vì dương xỉ, hòn đá cũng không đi, tester xem có còn đủ DOK 2.
image.brief: Dùng lại hình `q3` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): village house yard Vietnam morning
image.alt.en: A yard in a village
image.alt.vi: Sân nhà ở làng quê
hint.en: Remember the Full of holes picture.
hint.vi: Em nhớ hình Thân đầy lỗ nhé.
explanation_correct.en: Yes! It is an animal full of holes.
explanation_correct.vi: Đúng rồi! Đó là con vật có thân đầy lỗ.
explanation_wrong.en: The answer is the sea sponge. It has holes.
explanation_wrong.vi: Đáp án là bọt biển. Thân nó có nhiều lỗ.
> E2 (content-editor 29/11 tối, nháp AI; SK-082 danh sách E2 #1 bài 8 · q5): câu cũ "Which one has a backbone?" (bạch tuộc, sao biển, cá ngựa; ôn ý một bài bảy) đổi sang ý ba của bài (bọt biển là con vật), ý chỉ được hỏi ở DOK 1 (câu q3). Giữ ô q5, `single_choice`, DOK 2, ba lựa chọn (Lộ trình: câu 5 đổi sang hàng 4 thẻ khi SK-080 có `row`; tới lúc đó giữ `single_choice`). DOK 2: bọt biển không đi, không bơi, trông như cây hay như đá; bé phải xếp nó vào nhóm con vật, cạnh một cây (dương xỉ) và một vật không sống (hòn đá cuội). Câu đầu "None of them can walk." để bé không chọn theo việc đi lại. Đáp án dùng lại ảnh bọt biển ô Học (lý do ở lựa chọn). Dương xỉ, đá cuội bé đã gặp ở *Sinh vật sống ở đâu?*; cả ba đều là ảnh chụp.
> Bỏ ba lựa chọn cũ: `q5_octopus`, `q5_starfish` (dùng lại ảnh thứ hai của q1, q3) và `q5_seahorse` (**hình gốc**, chỉ dùng ở câu này: mục chọn ảnh `q5.q5_seahorse` thành khoá lạ, designer bỏ hoặc giữ cho bài sau). Ý "cá ngựa là cá, nên có xương sống" mất khỏi bài; ý "không có xương sống" vẫn ở câu q4.
> Ghi chú câu cũ: DOK 2, ôn cả chủ đề: cá ngựa không giống cá chép, nhưng là cá (bài bốn), nên có xương sống (bài bảy). Gợi ý cho bé một mắt xích, bé phải tự nhận ra cá ngựa là cá. Từ SK-071 đợt 4 cá ngựa không còn ở kệ Chơi (bỏ bẫy); từ 28/11 cũng không còn ở câu q4 (đổi sang cá vàng, luật ảnh 11), nên câu này là lần đầu bé gặp cá ngựa. Câu vẫn giữ DOK 2: bé nhìn vây trên ảnh, nhận ra cá ngựa là cá, rồi nối với "cá có xương sống" (gợi ý, và `feedback` cá vàng ở q4 nếu bé chọn nhầm). Hai lựa chọn sai (bạch tuộc, sao biển) là hai con bé đã học hôm nay không có xương sống.

#### option q5_sponge
correct: true
label.en: sea sponge
label.vi: bọt biển
image.brief: Dùng lại hình `explore_sponge`. Từ khoá tìm ảnh (EN): sea sponge on reef holes
image.alt.en: A sea sponge on a reef
image.alt.vi: Bọt biển trên rạn san hô
> Dùng lại ảnh ô Học, không tìm ảnh mới: ảnh mới làm đáp án thành ảnh mới duy nhất của câu (dương xỉ, đá cuội bé đã gặp), là lối tắt. Đổi lại ảnh bọt biển nay bốn chỗ trong bài (ô Học, q3_sponge, câu này, từ `sponge`), vượt trần ba chỗ; hai lần trong lượt (q3 hỏi lỗ nhỏ, câu này hỏi là con vật; luật ảnh 11). PM xem.

#### option q5_fern
correct: false
feedback.en: A fern is a plant. It grows in shade.
feedback.vi: Dương xỉ là cây, mọc ở chỗ râm.
label.en: fern
label.vi: dương xỉ
image.brief: Dùng lại hình `fern` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): fern plant close up forest floor
image.alt.en: A fern
image.alt.vi: Cây dương xỉ

#### option q5_stone
correct: false
feedback.en: A stone is not alive.
feedback.vi: Hòn đá không phải vật sống.
label.en: stone
label.vi: hòn đá
image.brief: Dùng lại hình `w1_stone` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): smooth pebble stone sand
image.alt.en: A smooth stone
image.alt.vi: Hòn đá cuội
> Khoa học (kiến thức phổ thông): bọt biển là động vật (ngành Thân lỗ), sống bám một chỗ khi trưởng thành; dương xỉ là thực vật; đá không sống. Như ý chính ba và ô Học "Full of holes" của bài.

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
hint.en: Look for fins on the starfish.
hint.vi: Em tìm vây trên người sao biển nhé.
explanation_correct.en: A starfish has arms, not fins.
explanation_correct.vi: Sao biển có cánh, không có vây.
explanation_wrong.en: This is false. A starfish has arms, not fins.
explanation_wrong.vi: Câu này sai. Sao biển có cánh, không có vây.
feedback_true.en: A starfish has arms, not fins.
feedback_true.vi: Sao biển có cánh, không có vây.
> dựa trên ô Spiny skin (ảnh sao biển thấy các cánh và da sần; không thấy vây). SK-161 (S): hint cũ là câu có/không (K12); giải thích cũ chép kết luận.
> Câu misconception (`starfish_is_fish`): tên tiếng Anh "starfish", "jellyfish" có chữ "fish"; tiếng Việt có "cá mực". Bé nghe tên hoặc thấy con vật sống dưới biển là nghĩ "cá", sẽ chạm ngón cái lên.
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
- **Màn giỏ, 29/11 (bài ráp hình lớn, SK-081):** ba giỏ mở lần lượt. "Bird": con vịt (ảnh giỏ "Bird" bài 3); thẻ chim cánh cụt, chim sẻ (bài 3). "Fish": đàn cá nhỏ (bài 1 `q4_fish`, bản cắt vuông có sẵn ở `cay-quanh-em`); thẻ cá chép, cá rô đồng (bài 4). "Soft body": con mực (ảnh thẻ mực cũ, nay là ảnh giỏ); thẻ bạch tuộc (ảnh ô Học), ốc sên. Không ảnh mới. Bỏ giỏ "Spiny skin", thẻ nhím biển, hải sâm; mục chọn ảnh `tray.tray_spiny`, `tray.tray_urchin`, `tray.tray_sea_cucumber`, `tray.tray_squid` không còn chỗ dùng (content-editor đã bỏ khỏi file chọn ảnh, thêm mục cho giỏ, thẻ mới; designer xem lại crop). Mục trên ("Màn giỏ (SK-071, đợt 4)") là lịch sử.
- **Màu** (rà chữ tester 13/11 N1): Học: thân mềm `vang_hoe`, da có gai `nau_dat`, thân đầy lỗ `cham`, sứa `gi_dong`. Giỏ (29/11): chim `do_son`, cá `cham`, thân mềm `vang_hoe`.
- **Số chỗ dùng mỗi ảnh trong bài** (dự kiến theo brief, đợt 4; chốt sau `images check`):

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ | Hiện trong lượt |
  | --- | --- | --- | --- |
  | `explore_soft` bạch tuộc | ô Học, thẻ Chơi `tray_octopus` (29/11; trước là giỏ "Soft body"), thẻ thưởng | 3 | 0 |
  | (29/11; giỏ "Fish" đổi sang cá hề `noi-song-tren-trai-dat/bien-va-dai-duong` `tray_clownfish` ngày 01/12, SK-114 F7) ảnh mực `tray_soft` · vịt `tray_bird` · cá hề `tray_fish` · chim cánh cụt, chim sẻ, cá chép, cá rô đồng (thẻ) | một chỗ mỗi ảnh trong bài | 1 | 0 |
  | ảnh mới `q1_octopus` bạch tuộc len khe đá | q1_octopus, q5_octopus, từ `octopus` | 3 | 2 (q1 đáp án "thân mềm"; q5 lựa chọn sai của "có xương sống") |
  | `explore_spiny` sao biển | ô Học, q6 (giỏ "Spiny skin" bỏ 29/11) | 2 | 1 |
  | ảnh mới `q3_starfish` sao biển khác màu | q3_starfish, q5_starfish, từ `starfish` | 3 | 2 (q3 "thân đầy lỗ"; q5 "có xương sống") |
  | `explore_sponge` bọt biển | ô Học, q3_sponge, từ `sponge` | 3 | 1 |
  | `tray_snail` ốc sên | thẻ, q2, từ `mollusc` | 3 | 1 |
  | `q1_urchin` nhím biển (gốc từ 29/11, trước là thẻ `tray_urchin`) | q1_urchin, q4_urchin | 2 | 2 (q1 lựa chọn sai của "thân mềm"; q4 đáp án "không có xương sống") |
  | `q5_seahorse` cá ngựa (khoá gốc đổi từ `q4_seahorse` 28/11) | q5_seahorse | 1 | 1 |
  | `tray_goldfish` cá vàng (bài một) | w2, q4_goldfish | 2 | 2 (w2 "cá bơi bằng chân"; q4 lựa chọn sai của "không có xương sống") |
  | `explore_crabs` cua (bài bảy) | q1_crab, q3_crab | 2 | 2 (q1 "thân mềm"; q3 "thân đầy lỗ") |
  | `explore_jelly` sứa | ô Học, từ `jellyfish` | 2 | 0 |
  | `q3` bãi biển | q3 (bị ẩn), q4 (bị ẩn) | 2 | 0 |
  | các ảnh còn lại (nhện, kiến, trâu, cá heo, ao làng, sân nhà, góc vườn) | một chỗ mỗi ảnh | 1 | ≤ 1 |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (octopus, starfish, sponge). Chơi `sort_into_groups`, từng giỏ một (29/11, bài ráp hình lớn): ba giỏ theo thứ tự `tray_bird`, `tray_fish`, `tray_soft`, sáu thẻ (`tray_penguin`, `tray_sparrow`, `tray_carp`, `tray_perch`, `tray_octopus`, `tray_snail`), không món bẫy. Khoá bỏ: `tray_spiny`, `tray_squid`, `tray_urchin`, `tray_sea_cucumber`; khoá mới: `tray_bird`, `tray_fish`, `tray_penguin`, `tray_sparrow`, `tray_carp`, `tray_perch`, `tray_octopus`. Khởi động `single_choice` (w1, hai lựa chọn), `true_false` (w2 Sai, w3 Sai). Quiz `single_choice` (q1, q3, q4, q5), `true_false` (q2 Đúng, q6 Sai). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`starfish_is_fish`).
- **q4 và q5 chỉ khác chữ "không"** ("Which animal has no backbone?" rồi "Which one has a backbone?"; rà chữ tester 13/11 n13): đề xuất ios-dev cho giọng đọc chậm hơn ở hai câu này hoặc nhấn chữ "no" · "không" (ví dụ chèn khoảng lặng ngắn trước chữ đó khi sinh giọng). Giữ thứ tự q4 trước q5.
- **Khoá `q3`** (n16, không đổi): hình gốc bãi biển mang khoá của câu hỏi `q3` bài này (khoá câu theo luật `q1`…`q6`, không đổi tên được). Câu q4 trỏ `q3` không có `ở bài`; câu q5 trỏ `q3` ở bài `ho-hap/vi-sao-ta-phai-tho` (sân nhà). Designer lưu ý khi dựng `same_as`.
- **Vị trí đáp án đúng:** hết hiệu lực 15/11 (SK-047, app xáo lựa chọn).
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một, 29/11):** mở màn → `start`, giỏ "Bird" mở (app đọc tên giỏ, câu chung); chạm Bạch tuộc → trượt về kệ, đọc `feedback` "Look! Does it have feathers or fins?"; chạm Chim cánh cụt → vào giỏ; chạm Chim sẻ → giỏ "Bird" đóng, giỏ "Fish" mở; chạm Cá chép, Cá rô đồng → giỏ "Soft body" mở (giỏ cuối); chạm Bạch tuộc, Ốc sên → `done`.
- **Syllabus:** bài mới, chưa có trong `content/syllabus.json`.
- **Từ EN có thể ngoài Starters/Movers:** octopus, starfish, sponge, jellyfish, sea urchin, seahorse, squid, mollusc, spiny, sting.
