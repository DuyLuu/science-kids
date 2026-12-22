---
id: aa01f485-bc5b-4d5c-910e-374ff6f01122
topic: lon-len
slug: muon-lon-len-con-vat-can-gi
order: 6
stage: review
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: What animals need to grow
vi: Muốn lớn lên, con vật cần gì?
> Giữ đúng tên ở `content/syllabus.json` (key `new-life`, bài số sáu).

## Mục tiêu
en: I know what all animals need to grow.
vi: Em biết con vật nào cũng cần thức ăn, nước và không khí.
> Trạng thái: **nháp do AI soạn, chưa duyệt; soi Explorer lô E3 (SK-163, 11/12).** Ticket gốc SK-053.
> Ticket ghi "I can say what all animals need to grow." (chín từ); đổi "can say" thành "know" còn tám từ. Câu VI giữ đúng ticket.
> Sườn: Oak Y2 *New life* L5 `the-basic-needs-of-animals` (con vật, kể cả người, cần thức ăn, nước, không khí; misconception "mỗi con vật cần những thứ khác nhau"). Không chép câu, hình, ví dụ của sườn.
> `stage: review`: Khởi động ôn trộn bài 1 và bài 5, cộng một câu ôn chủ đề cách khoảng một tháng.
> Ranh giới (SK-053): *Chuỗi thức ăn* bài 1 đã dạy "con vật cần thức ăn để sống"; *Sinh vật sống ở đâu?* bài 3 "vật sống cần nước"; *Cây quanh em* bài 2 cây cần gì. Bài này thêm **không khí** và **nhu cầu giống nhau dù món ăn khác nhau**; không dạy lại nơi sống, chuỗi thức ăn, nhu cầu của cây. Gắn với `all_animals_eat_same` (*Gọi tên và nhóm động vật* bài 6): món khác nhau, nhu cầu giống nhau; không dùng lại key đó. Không lấy cá làm câu hỏi về không khí; ví dụ cá ở ô Air khớp câu "cá thở trong nước bằng mang" của *Gọi tên và nhóm động vật* bài 4.

## Ý chính
1.en: Animals need food, water and air.
1.vi: Con vật cần thức ăn, nước và không khí.
2.en: They eat different food.
2.vi: Mỗi con ăn một món khác nhau.
3.en: People need the same things, too.
3.vi: Người cũng cần những thứ đó.
> K1–K16 (SK-163, 11/12): K1 ô đầu ảnh trâu gặm cỏ, bé thấy hằng ngày; K2 mỗi ô một ý; K3 không thuật ngữ mới (air, need là từ thường); K4 không có ý bé không thấy; K5 mạch kể thức ăn, nước, không khí, người cũng vậy; K6 câu ≤ 8 từ; K8, K9 ý chính ghép câu chính ô (ý 1 trải ba ô, ghép theo từ); K10 mọi câu có dòng dựa trên; K11 không phủ định ở prompt; K12 hint chỉ dấu hiệu, w3 bỏ "chest"; K13 một lý do; K14 = 0; K15 `fact` một ý; K16 không số.
> Đúng chữ ở "Bảng soạn" SK-053.

## Khởi động

> Ba câu (bài `review`). w1 ôn bài 5 hôm trước (cây đậu già khô). w2 ôn bài 1 (chó già từng là chó con). w3 ôn *Cơ thể của em* bài 3 (phổi giúp em thở), mốc khoảng một tháng (mười hai bài trước: bảy bài *Cây quanh em* và năm bài đầu chủ đề này, ba bài mỗi tuần), nối sang ô Air hôm nay.

### w1
id: 40bd7b3b-f503-487d-8c35-5f921da29ab6
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: lon-len/vong-doi-cua-cay
> ôn bài lon-len/vong-doi-cua-cay, ô Grow old (câu chính "Old plants die.", hình cây đậu khô ngả nâu)
prompt.en: Old bean plants dry and turn brown.
prompt.vi: Cây đậu già khô lại, ngả nâu.
image.brief: Dùng lại hình `explore_dry` ở bài `lon-len/vong-doi-cua-cay`. Từ khoá tìm ảnh (EN): dry bean plants end of season
image.alt.en: Dry, brown bean plants
image.alt.vi: Cây đậu khô, ngả nâu
answer: true
hint.en: Look at the stems and the pods.
hint.vi: Em nhìn thân cây và quả đậu nhé.
explanation_correct.en: Yes! Then their seeds grow new plants.
explanation_correct.vi: Đúng rồi! Rồi hạt của chúng mọc thành cây mới.
explanation_wrong.en: This is true. Old plants dry up.
explanation_wrong.vi: Câu này đúng. Cây già khô dần.
feedback_false.en: These bean plants are old and dry.
feedback_false.vi: Mấy cây đậu này đã già và khô.
> Câu mới, nói ngược chiều câu q3 của bài 5 ("Old bean plants stay green forever.", Sai). Không có chữ "die".
> 19/11 (tester B1, quyết định b): ảnh không có lá vàng, chỉ có thân và quả khô màu nâu. `prompt` đổi từ "Old bean plants turn dry and yellow." · "Cây đậu già khô dần và vàng úa."; gợi ý đổi từ "Look at the leaves and stems." · "Em nhìn lá và thân cây nhé."; `alt` đổi theo bài 5.

### w2
id: 5d91fdcf-3d92-414e-a494-a186a937a485
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: lon-len/vat-song-nao-cung-co-vong-doi
> ôn bài lon-len/vat-song-nao-cung-co-vong-doi, ô Born và ô Grow old (chó con mới sinh, chó mõm bạc)
prompt.en: An old dog was born old.
prompt.vi: Chú chó già sinh ra đã già rồi.
image.brief: Dùng lại hình `explore_old` ở bài `lon-len/vat-song-nao-cung-co-vong-doi`. Từ khoá tìm ảnh (EN): old dog grey muzzle
image.alt.en: A dog with a grey face
image.alt.vi: Chú chó có mõm bạc
answer: false
hint.en: Think of the newborn puppies.
hint.vi: Em nghĩ tới mấy chú chó con mới sinh nhé.
explanation_correct.en: Every old dog was a puppy once.
explanation_correct.vi: Chú chó già nào cũng từng là chó con.
explanation_wrong.en: This is false. It was a puppy first.
explanation_wrong.vi: Câu này sai. Chó già từng là chó con.
feedback_true.en: Old dogs were tiny puppies long ago.
feedback_true.vi: Chó già ngày xưa cũng là chó con bé xíu.
> Ôn bốn chặng của bài 1 và ý `grown_ups_never_babies` của bài 2 bằng con vật; không gắn key.

### w3
id: e871bcb7-5ef1-4a6c-8ca7-42a072be900f
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: co-the-cua-em/bo-phan-ben-trong-co-the
> ôn bài co-the-cua-em/bo-phan-ben-trong-co-the, ô Breathe (câu chính "Your lungs help you breathe.", hình phổi); đã kiểm 11/12: ô còn đúng chữ sau E2
> version giữ 1 (SK-163): chỉ đổi lời hint và `explanation_wrong` (bỏ "chest": không có trong ô nguồn).
prompt.en: Which part helps you breathe?
prompt.vi: Bộ phận nào giúp em thở?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of what fills with air.
hint.vi: Em nghĩ xem cái gì đầy không khí nhé.
explanation_correct.en: Yes! Your lungs help you breathe.
explanation_correct.vi: Đúng rồi! Phổi giúp em thở.
explanation_wrong.en: The answer is the lungs. They help you breathe.
explanation_wrong.vi: Đáp án là phổi. Phổi giúp em thở.
> SK-081 (29/11 tối, nháp AI): đổi `true_false` ("Your stomach helps you breathe.", Sai) → `single_choice` hai lựa chọn, cùng ý, vì ba câu Khởi động trước đều `true_false` (`warmup_same_format`, R5). Câu q3 *Cơ thể của em* bài 3 nay là `true_false` ("You breathe with your heart.", từ 29/11 tối), nên câu này không trùng câu bài nguồn. Hai hình vẽ cùng nét của *Hô hấp* (phổi, dạ dày), như câu w2 bài 6 *Cơ thể của em*. Chữ mới **cần clip**: `prompt`, `explanation_correct`, `explanation_wrong`, `feedback` của lựa chọn dạ dày (EN, VI).

#### option w3_lungs
correct: true
label.en: lungs
label.vi: phổi
image.brief: Dùng lại hình `tray_lungs` ở bài `ho-hap/duong-di-cua-khong-khi`.
image.alt.en: Two lungs
image.alt.vi: Hai lá phổi

#### option w3_stomach
correct: false
feedback.en: Your stomach holds and mixes your food.
feedback.vi: Dạ dày chứa và nhào trộn thức ăn.
label.en: stomach
label.vi: dạ dày
image.brief: Dùng lại hình `stomach` ở bài `ho-hap/duong-di-cua-khong-khi`.
image.alt.en: A stomach
image.alt.vi: Dạ dày

## Học

> Câu hỏi trục: What do all animals need to live? · Con vật nào cũng cần gì để sống và lớn lên?
> Bốn ô: thức ăn (món khác nhau), nước, không khí, người cũng vậy. Ô Food nhắc lại *Chuỗi thức ăn* bài 1 bằng một câu, nhấn ý "món khác nhau, cùng cần ăn".
> Ảnh mới chủ yếu là chó (uống nước, thở hổn hển) để bé thấy cùng một con vật cần cả nước và không khí; chó cũng là con vật của bài 1.
> SK-070 lô 3 (26/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Ý câu q4 (trâu và mèo ăn món khác nhau nhưng đều cần nước) dựa vào câu chính ô Food ("Animals eat different food to grow."), ô Water ("Animals need water to drink.") và ảnh trâu gặm cỏ; mèo bắt chuột là hiểu biết đời thường. Ý câu q5 (người cũng cần thức ăn, nước, không khí; ví dụ một tới ba ô People, too) dựa vào câu chính ô đó ("People need the same things, too."), cộng ba câu chính trước. Không `fact` nào nói ý sửa câu q6 ("All animals need food, water and air."; Quyết định 26). `fact` ô Air không nói mục đích thở hổn hển (`_topic.md`: chỉ tả "thở nhanh"). Bảng hệ quả ở SK-070 mục "Content-editor lô 3".

### explore
id: 224b07d0-7782-463e-8a8e-d061fd76151d
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_food
label.en: Food
label.vi: Thức ăn
color: vang_hoe
sentence.en: Animals eat different food to grow.
sentence.vi: Mỗi con vật ăn món khác nhau để lớn.
fact.en: A buffalo eats a lot of grass.
fact.vi: Con trâu ăn rất nhiều cỏ.
> SK-163 vòng 2 (X2, 11/12, K3): `fact` cũ nói mèo mà hình ô là trâu gặm cỏ; đổi sang điều thấy trong hình. Nguồn mèo (Li 2005) ở dòng dưới giữ làm lịch sử, `fact` mới là quan sát thường, không số liệu. Cần clip mới. Quiz không dựa vào `fact` này.
> Đã kiểm SK-111 (Li 2005 PLoS Genetics, Monell Center) Mèo thiếu thụ thể vị ngọt nên gần như không nếm được vị ngọt. Nguồn (đã mở 26/11): Li và cộng sự (2005), *PLoS Genetics*, "Pseudogenization of a Sweet-Receptor Gene Accounts for Cats' Indifference toward Sugar", https://journals.plos.org/plosgenetics/article?id=10.1371/journal.pgen.0010003 ("the cat lacks the receptor likely necessary for detection of sweet stimuli" · tóm tắt: "may be unable to detect the sweetness of sugars"; trang mở được bằng máy); Monell Chemical Senses Center, thông cáo trên EurekAlert, https://www.eurekalert.org/news-releases/547458 ("The T1R2 protein is not made and thus is unavailable to join with T1R3 to form a working sweet taste receptor."; trang chặn máy, mở bằng trình duyệt). Đổi 26/11: bỏ "at all" (chốt nguồn), rồi "cannot" → "can hardly" · "hầu như không" (sau tester lô 3, cho sát chữ "may be unable" của bài gốc). Quyết định 30: "hardly" có thể ngoài Starters/Movers (một từ). EN sáu từ, chữ in mười hai.
> Bất ngờ, gắn ý chính hai (mỗi con ăn món khác nhau). Không nói con vật cần thứ khác nhau (gần misconception câu q6): câu nói vị giác, không nói nhu cầu. Khác `fact` lô 1 về trâu (#1 bài 6 "A buffalo chews its food again and again.", #1 bài 1 "Buffaloes love to cool off in mud."). Luật 7: ảnh trâu gặm cỏ, không có mèo (mèo ở câu q4, q6).
image.brief: Dùng lại hình `explore_plants` ở bài `goi-ten-va-nhom-dong-vat/con-vat-an-gi`. Từ khoá tìm ảnh (EN): water buffalo grazing grass field
image.alt.en: A buffalo eating grass
image.alt.vi: Con trâu gặm cỏ
examples.1.en: a buffalo eats grass
examples.1.vi: trâu ăn cỏ
examples.2.en: a cat eats fish
examples.2.vi: mèo ăn cá
examples.3.en: a hen pecks rice
examples.3.vi: gà mổ thóc
> Ý chính hai. Không dạy lại nhóm ăn cỏ, ăn thịt (*Gọi tên và nhóm động vật* bài 6) hay cách kiếm ăn (*Chuỗi thức ăn* bài 1).

#### group explore_water
label.en: Water
label.vi: Nước
color: cham
sentence.en: Animals need water to drink.
sentence.vi: Con vật cần nước để uống.
fact.en: Dogs curl their tongue back to drink.
fact.vi: Chú chó cong lưỡi về phía sau để uống nước.
> Đã kiểm SK-111 (Scientific American, Virginia Tech) Chó uống nước bằng cách cong lưỡi về phía sau (về phía hàm dưới), kéo một cột nước lên miệng. Nguồn (đã mở 26/11): Scientific American, blog Dog Spies, "Drinking: An acrobatic tongue act", https://www.scientificamerican.com/blog/dog-spies/drinking-an-acrobatic-tongue-act/ ("the tongue curls backward to create a spoon shape"); Virginia Tech News (2015), https://news.vt.edu/articles/2015/12/121515-engineering-dogresearch.html (chó "curl the underside of their tongues to bring a tiny ladle of water upward"). Đổi 26/11 (chốt nguồn): bản đầu "A dog's tongue scoops water like a spoon." **không đỡ**: nghiên cứu cho thấy phần lớn nước trong "thìa" rơi ra, chó uống nhờ kéo cột nước lên; "múc như thìa" dễ thành hiểu sai.
> Hợp ảnh (chó đang uống nước). Khác `fact` thẻ voi ("An elephant sucks water into its trunk."): cùng chủ đề uống nước nhưng con vật khác, cách khác. Gần chữ câu ví dụ từ `drink` ("The dog drinks water from a bowl."), khác ý.
image.brief: [ảnh] Một chú chó đang cúi uống nước từ bát hay vũng nước sạch, nhìn ngang thấy cả con; không vòng cổ có chữ, không bát có chữ hay nhãn hiệu, không người, không chữ. Ảnh ngang có khoảng trống (khung vuông ô Học, khung 4:3 câu q3, thẻ từ 2:1). Từ khoá tìm ảnh (EN): dog drinking water; dog drinking from bowl; dog drinking puddle
image.alt.en: A dog drinking water
image.alt.vi: Chú chó đang uống nước
examples.1.en: a buffalo drinks from the stream
examples.1.vi: trâu uống nước suối
examples.2.en: chicks sip water, too
examples.2.vi: gà con cũng uống nước
examples.3.en: fish live in water
examples.3.vi: cá sống trong nước

#### group explore_air
label.en: Air
label.vi: Không khí
color: gi_dong
sentence.en: Animals breathe air all the time.
sentence.vi: Con vật lúc nào cũng hít thở không khí.
fact.en: A panting dog breathes very fast.
fact.vi: Chú chó thở hổn hển thở rất nhanh.
> SK-163 vòng 2 (X2, 11/12, K3): `fact` cũ nói bò, chuột mà hình ô là chó thở hổn hển; đổi sang điều thấy trong hình. Hết số liệu nhịp thở nên hết cờ `[CẦN KIỂM]` nguồn Groningen, MSD ở dòng dưới (giữ làm lịch sử). Cần clip mới. Quiz không dựa vào `fact` này.
> [CẦN KIỂM] Lúc nghỉ, chuột thở khoảng chín mươi tới một trăm tám mươi lần mỗi phút, bò khoảng hai mươi sáu tới năm mươi lần. Nguồn (đã mở 26/11): University Medical Center Groningen, "Murine physiology", https://www.rug.nl/research/pediatrics/liverdigestivemetabolicdiseases/mousephysiology (chuột "90 - 180 breaths/min"); MSD Veterinary Manual, bảng "Resting respiratory rates", https://www.msdvetmanual.com/multimedia/table/resting-respiratory-rates ("Dairy cow | 26–50"). Phụ: Jackson Laboratory, Green Book, https://informatics.jax.org/greenbook/tables/table16-6.shtml (chuột "163 (84-230)/minute"). Đổi 26/11 (chốt nguồn): bản đầu "Small animals breathe faster than big ones." chỉ đỡ một phần (một nguồn cũ nói quy luật chung; bảng MSD có chỗ ngược quy luật). SK-111 giữ cờ: dòng số liệu (nhịp thở); nguồn đỡ, chờ người kiểm.
> Đảo vế so với đề xuất agent ("A mouse breathes much faster than a cow.") để khỏi lặp khuôn "a mouse … much faster than" của `fact` lô 2 #6 bài 3 ("A mouse's heart beats much faster than yours."). Câu chính sáu từ, `fact` tám từ (chữ in mười bốn). Không nói mục đích thở hổn hển (`_topic.md`). Không nói cá, mang (SK-053). Gần chữ câu ví dụ từ `breathe` ("A dog breathes fast after running."), khác ý. Luật 7: ảnh một chú chó, không có bò, chuột. Câu nói nhịp thở khác nhau, **không** nói con vật cần thứ khác nhau (gần misconception câu q6 "Each animal needs different things to live."): cả bò lẫn chuột đều thở, chỉ nhanh chậm khác nhau (tester lô 3, Góp ý 2).
image.brief: [ảnh] Một chú chó thè lưỡi thở hổn hển sau khi chạy, đứng hay nằm trên cỏ, nhìn nghiêng hay chéo thấy cả con; chó trông khoẻ; không vòng cổ có chữ, không người, không chữ. Ảnh ngang có khoảng trống (khung vuông ô Học, khung 4:3 câu q2, thẻ từ 2:1). Từ khoá tìm ảnh (EN): dog panting; dog panting tongue out; dog panting grass
image.alt.en: A dog panting with its tongue out
image.alt.vi: Chú chó thè lưỡi thở hổn hển
examples.1.en: a dog pants after running
examples.1.vi: chó chạy xong thở hổn hển
examples.2.en: you breathe with your lungs
examples.2.vi: em thở bằng phổi
examples.3.en: fish breathe in water with gills
examples.3.vi: cá thở trong nước bằng mang
> Ví dụ ba khớp câu chính ô Gills của *Gọi tên và nhóm động vật* bài 4 ("Fish breathe in water with gills."); không giải thích khí trong nước. Không câu hỏi nào về cá và không khí (SK-053).
> [CẦN KIỂM] Con vật nào cũng cần không khí (cá lấy khí hoà trong nước qua mang); chó thở hổn hển sau khi chạy. Chó thở hổn hển chủ yếu để hạ nhiệt; chữ bé nghe chỉ tả "thở nhanh", "thở hổn hển", không nói mục đích.

#### group explore_you
label.en: People, too
label.vi: Người cũng vậy
color: nau_dat
sentence.en: People need the same things, too.
sentence.vi: Người cũng cần những thứ như con vật.
fact.en: Bubbles hold the air you blow out.
fact.vi: Bong bóng chứa hơi em thổi ra.
> SK-163 vòng 2 (X2, 11/12, K3): `fact` cũ nói nước trong hơi thở mà hình ô là bong bóng, không thấy nước; đổi sang điều thấy (bong bóng đầy hơi thổi). Cần clip mới. Quiz không dựa vào `fact` này.
> Đã kiểm SK-111 (Illinois Physics Ask the Van, WSU Ask Dr. Universe) Hơi thở ra có hơi nước; trời lạnh hơi nước gặp lạnh thành giọt nhỏ, nên thấy "khói" khi thở. Nguồn (đã mở 26/11): University of Illinois Physics, Ask the Van, https://van.physics.illinois.edu/ask/listing/1475 ("Your breath is saturated with water vapor"); Washington State University, Ask Dr. Universe, "Why do mirrors fog when you breathe on them?", https://askdruniverse.wsu.edu/2021/02/26/mirrors-fog-breathe/ ("you also breathe out teeny tiny droplets of water.").
> Nối ảnh bong bóng (hơi thở thổi bong bóng, ví dụ bốn) với hai nhu cầu nước và không khí. Không nói mệnh đề sửa câu q6 (Quyết định 26). Khác `fact` lô 1 #2 bài 1 ("You breathe air, even when you sleep."). Luật 7: ảnh bong bóng xà phòng, không thấy hơi nước.
image.brief: [ảnh] Một bạn nhỏ thổi bong bóng xà phòng ngoài trời, chụp từ phía sau hay nghiêng sao cho không nhận ra mặt (hoặc chỉ thấy bàn tay cầm que thổi và những quả bong bóng bay), nền cây xanh mờ; không chữ, không nhãn hiệu trên lọ xà phòng. Ảnh ngang có khoảng trống (khung vuông ô Học, khung 4:3 câu q5). Từ khoá tìm ảnh (EN): child blowing bubbles from behind; soap bubbles child outdoors; blowing bubbles hands
image.alt.en: Soap bubbles floating in the air
image.alt.vi: Bong bóng xà phòng bay trong không khí
examples.1.en: you eat rice and vegetables
examples.1.vi: em ăn cơm, ăn rau
examples.2.en: you drink water every day
examples.2.vi: em uống nước mỗi ngày
examples.3.en: you breathe in and out
examples.3.vi: em hít vào, thở ra
examples.4.en: your breath can blow bubbles
examples.4.vi: hơi thở của em thổi được bong bóng
> Ý chính ba. Nối *Cơ thể của em* bài 1 (người cũng là động vật) ở câu q5; không dùng lại key `humans_not_animals`, `people_not_animals`.
> Ảnh thật (designer 19/11, SK-053 mục 7): bong bóng xà phòng to bay trên phố, không có bạn nhỏ. Đã rà: câu chính "People need food, water and air, too." và câu q5 tự đủ nghĩa, không trỏ tới người trong ảnh; `alt` "Soap bubbles floating in the air" khớp, giữ. Thêm ví dụ bốn (19/11) để nối ảnh bong bóng với hơi thở của em; cần chạy `tts` cho câu mới.
> Lượt 3 (19/11, tester B6): câu chính đổi từ "People need food, water and air, too." · "Người cũng cần thức ăn, nước và không khí." thành "People need the same things, too." · "Người cũng cần những thứ như con vật.". Câu cũ lặp bốn chữ của ý chính một nên trang một Tổng kết (`KeyPointPictures.match`) ghép ý chính một (con vật) với ảnh bong bóng, ý chính ba (người) với ảnh chó. Câu mới trùng chữ với ý chính ba (people, need, same, things); tính theo luật ghép: ý chính một → ô Water (ảnh chó uống nước), ý chính hai → ô Food, ý chính ba → ô này. Ba thứ cụ thể vẫn ở ba ví dụ đầu (cơm và rau, nước, hít thở); câu VI nói "như con vật" để nghe một mình vẫn đủ nghĩa. Từ SK-070 lô 3 ví dụ không còn được đọc; "những thứ đó" bám vào ba câu chính trước (thức ăn, nước, không khí). Cần chạy `tts`.

### new_words
id: c941aef5-b29d-4bb2-a625-55da6d44718a
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: air, need

## Chơi

> **Bài ráp hình lớn của chủ đề** (SK-081, content-editor 29/11 tối, nháp AI; kế hoạch `docs/explorer-device-plan.md` E1a; lộ trình ở `_topic.md`, khối 06, bậc 4, `capstone`): giữ ba giỏ, thêm hai thẻ để đủ ba giỏ sáu thẻ (bảng bậc Explorer bậc 4). Thẻ thêm: mưa trên mái nhà (giỏ "Water"; ảnh bé gặp ở *Cơ thể của em* bài bốn), bong bóng xà phòng (giỏ "Air"; ảnh ô Học "People, too" hôm nay, nối ý chính ba: người cũng cần không khí). Bốn thẻ cũ cũng là ảnh của bài trước (*Gọi tên và nhóm động vật* bài một, bốn; *Hô hấp*). Chủ đề *Lớn lên* không có ảnh nào hợp ba giỏ thức ăn, nước, không khí, nên thẻ lấy từ chủ đề trước và chính bài; bài ráp ý "con vật nào cũng cần ba thứ này để lớn" của cả chủ đề (bài một tới năm nói con vật, cây lớn lên; bài sáu nói chúng cần gì). PM xem có muốn bài ráp hình lớn khác (ví dụ một vòng đời) không.
> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): ba giỏ "Food" · "Thức ăn" (cỏ tươi, nải chuối), "Water" · "Nước" (cái ao, mưa trên mái nhà), "Air" · "Không khí" (quả bóng bay, bong bóng xà phòng). Sáu thẻ, hai mỗi giỏ (trước 29/11 tối bốn thẻ, hai, một, một). Thẻ sai không vào giỏ; xếp hết sáu thẻ là xong.
> **Lấy lại ý SK-072 làm mất:** khay cũ cho chọn hai món ăn và nước mà bỏ sót không khí; nay mỗi thứ con vật cần là một giỏ, bé phải xếp đủ cả ba (ý chính một, ba; `animals_need_different_things`). Theo luật: ba nhóm `required` thành ba giỏ.
> **Bỏ nhóm `limit` "Toys"** (ô tô đồ chơi, bóng cao su), theo SK-071 Quyết định 2: không phải ý của bài. Ý "con vật không cần đồ chơi" còn ở câu q1 (ô tô đồ chơi là lựa chọn sai, có `feedback`). Không cần đề xuất câu mới. Bỏ bóng cao su cũng hết một chỗ trỏ khoá `tray_ball` của *Thời tiết và các mùa* bài một (đề xuất PM trong SK-071, lô chủ đề số năm).
> Ảnh giỏ: "Food" là trâu gặm cỏ của ô Học "Food" *(trước E2; từ E2 29/11 tối là bàn tay rải thóc cho gà, xem dòng `>` ở giỏ)*. Ô Học "Water", "Air" (chó uống nước, chó thở hổn hển) đã dùng ba chỗ mỗi ảnh (ô Học, câu q2 hay q3, từ vựng), nên hai giỏ lấy hai thẻ cũ: cốc nước (`w1_water`, giỏ "Water") và khăn phơi bay trong gió (`tray_wind`, giỏ "Air"; khoá giữ vì từ `air` dùng lại). Thẻ mới cho hai giỏ đó, khác hẳn ảnh giỏ: cái ao làng (`q1` của *Gọi tên và nhóm động vật* bài bốn) và quả bóng bay (`w1_balloon` của Discoverer *Hô hấp*, như *Sinh vật sống ở đâu?* bài một, hai; bóng bay căng vì được thổi đầy không khí). Ảnh giỏ "Food" có cỏ dưới chân trâu, còn thẻ cỏ tươi là một bó cỏ: chủ thể của giỏ là con trâu, chỗ bé cần nghĩ là nải chuối (con vật cũng ăn quả).
> Thứ tự giỏ: "Food" trước (con trâu đang ăn, dễ thấy nhất), rồi "Water", "Air" là giỏ cuối (không khí khó thấy nhất). Không đặt ảnh cá (nước đôi giữa "Food" và "Water", `_topic.md` luật hình chín); ảnh ao không có cá.

### tray
id: 6e672b1c-809e-45f4-a6cb-5b2bebc40050
type: sort_into_groups
version: 1
prompt.en: Put each thing in its basket.
prompt.vi: Em xếp mỗi thứ vào đúng giỏ nhé.
messages.start.en: Animals need three things. Find each one.
messages.start.vi: Con vật cần ba thứ. Em tìm từng thứ nhé.
messages.done.en: Great! Animals need food, water and air.
messages.done.vi: Tuyệt! Con vật cần thức ăn, nước và không khí.
> `prompt` sáu từ, `start` bảy từ, `done` bảy từ EN. `start` không nêu tên giỏ. `done` giữ đúng chữ `balanced` cũ (câu chung, đúng với cả bộ thẻ). Lời `has_limited` cũ bỏ (khay SK-072).
> `done` gần câu `correction` của câu q6 ("All animals need food, water and air."); `balanced` cũ đã như vậy, không mới. PM xem có muốn câu q6 xa hơn không (không sửa).

#### group tray_food
label.en: Food
label.vi: Thức ăn
color: vang_hoe
image.brief: Dùng lại hình `explore_fed` ở bài `chuoi-thuc-an/con-vat-kiem-an-the-nao`. Từ khoá tìm ảnh (EN): hand feeding chickens grain yard
image.alt.en: A hand feeding rice to hens
image.alt.vi: Bàn tay rải thóc cho gà
> **E2 29/11 tối (PM chốt sau E1 mục 5; tester SK-071 E1e mục 4):** ảnh giỏ cũ "trâu gặm cỏ" (ô Học Food) chứa luôn thứ của thẻ cỏ tươi. Đổi sang **ảnh chụp có sẵn** bàn tay rải thóc cho gà (khoá `explore_fed` của *Chuỗi thức ăn* bài một; *Cơ thể của em* bài sáu câu w3 đã dùng lại): con vật đang được cho ăn, món là thóc, khác cỏ và chuối của hai thẻ. Designer: mục `tray.tray_food` → `same_as` `learn.explore.explore_fed` của `chuoi-thuc-an/con-vat-kiem-an-the-nao` (crop vuông). Không cần `tts`. Ô Học Food vẫn là ảnh trâu gặm cỏ.

#### group tray_water
label.en: Water
label.vi: Nước
color: cham
image.brief: Dùng lại hình `w1_water` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): glass of water wooden table
image.alt.en: A glass of water
image.alt.vi: Cốc nước

#### group tray_wind
label.en: Air
label.vi: Không khí
color: gi_dong
image.brief: [ảnh] Một dây phơi với những chiếc khăn vải nhiều màu bay lệch hẳn theo gió, nền trời xanh; không người, không chữ, không nhãn hiệu. Ảnh mới của bài (19/11, designer lượt 4; thay hình `w1` ruộng lúa rạp gió của Discoverer *Hô hấp*, rồi thay ảnh chiếc diều của lượt 3). Ảnh giỏ vuông (SK-071 bước 2; trước là món Chơi vuông); thẻ từ `air` có mục cắt 2:1 riêng. Từ khoá tìm ảnh (EN): laundry blowing in wind; washing line windy; cloths on clothesline wind
image.alt.en: Cloths blowing on a washing line
image.alt.vi: Khăn vải phơi bay phấp phới trên dây
> Không khí không nhìn thấy được; khăn bay lệch theo gió, tức không khí đang chuyển động. Ảnh ruộng lúa và ảnh diều không còn dùng ở bài này.
> Quyết định 19/11 (phiên chính theo PM): giữ nhóm bẫy "Toys", bỏ ảnh diều vì diều cũng là đồ chơi. *(SK-071 bước 2, 29/11: nhóm bẫy đã bỏ; khăn phơi thành ảnh giỏ "Air". Khoá `tray_wind` giữ nguyên vì từ `air` "Dùng lại hình `tray_wind`"; designer đổi mục ảnh từ thẻ sang giỏ, cùng ảnh, cùng crop.)*

#### item tray_grass
label.en: Grass
label.vi: Cỏ tươi
group: tray_food
image.brief: Dùng lại hình `q4_grass` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): bundle fresh green grass
image.alt.en: Fresh green grass
image.alt.vi: Cỏ tươi
feedback.en: Who likes to munch this?
feedback.vi: Con nào thích nhai món này nhỉ?

#### item tray_pond
label.en: Pond
label.vi: Cái ao
group: tray_water
image.brief: Dùng lại hình `q1` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): village pond duckweed bank
image.alt.en: A pond in a village
image.alt.vi: Cái ao ở làng quê
feedback.en: What fills this pond?
feedback.vi: Ao này chứa đầy gì nhỉ?

#### item tray_bananas
label.en: Bananas
label.vi: Nải chuối
group: tray_food
image.brief: Dùng lại hình `q4_banana` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): bunch ripe bananas wooden table
image.alt.en: A bunch of bananas
image.alt.vi: Nải chuối chín
feedback.en: Can a hungry animal munch it?
feedback.vi: Con vật đói có nhai được không?

#### item tray_balloon
label.en: Balloon
label.vi: Quả bóng bay
group: tray_wind
image.brief: Dùng lại hình `w1_balloon` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): red balloon plain background
image.alt.en: A red balloon
image.alt.vi: Quả bóng bay màu đỏ
feedback.en: What was blown inside it?
feedback.vi: Người ta thổi gì vào trong nó nhỉ?

#### item tray_rain
label.en: Rain
label.vi: Mưa
group: tray_water
image.brief: Dùng lại hình `tray_rain_roof` ở bài `nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao`. Từ khoá tìm ảnh (EN): rain on corrugated metal roof close up
image.alt.en: Rain on a roof
image.alt.vi: Mưa rơi trên mái nhà
feedback.en: Drip, drop! What falls from the clouds?
feedback.vi: Tí tách! Thứ gì rơi xuống từ mây?
> Thẻ thêm 29/11 tối (SK-081). Ảnh của Discoverer *Não bộ và giác quan* bài ba, Explorer đã dùng ở *Cơ thể của em* bài bốn (thẻ "Rain on the roof"): designer chép mục như bài đó. Nhãn ngắn "Rain" · "Mưa" (ý chính là nước, không phải tiếng mưa).

#### item tray_bubbles
label.en: Soap bubbles
label.vi: Bong bóng xà phòng
group: tray_wind
image.brief: Dùng lại hình `explore_you`. Từ khoá tìm ảnh (EN): child blowing bubbles from behind
image.alt.en: Soap bubbles floating in the air
image.alt.vi: Bong bóng xà phòng bay trong không khí
feedback.en: What is inside each bubble?
feedback.vi: Bên trong mỗi quả bong bóng có gì?
> Thẻ thêm 29/11 tối (SK-081). Ảnh ô Học "People, too" (ba chỗ trong bài: ô Học, câu q5, thẻ). `alt` gốc có chữ "air" của giỏ "Air": VoiceOver ở thẻ Explorer đọc `label`, không đọc `alt`; giữ `alt` gốc để khớp ô Học. Nếu tester thấy cần, đổi `alt` riêng "Soap bubbles floating" · "Bong bóng xà phòng bay".
> [CẦN KIỂM] Bong bóng xà phòng chứa không khí (hơi thở thổi vào).
> `feedback` bốn tới bảy từ EN, gợi việc làm (nhai, thổi) hay chỗ cần nhìn (cái ao, mây, bên trong bong bóng), không chứa chữ của tên giỏ đúng ở EN lẫn VI ("food", "thức ăn", "ăn"; "water", "nước"; "air", "không khí"). Thẻ cái ao, mưa có thể bị chạm sai khi giỏ "Food" mở; thẻ bóng bay, bong bóng khi giỏ "Food" hay "Water" mở. Chữ mới **cần clip** (29/11 tối): hai nhãn thẻ mới, hai `feedback` mới (EN, VI).
> Ảnh `w1_balloon` thuộc Discoverer: `same_as` không sang nhóm tuổi khác, designer **chép mục** như *Sinh vật sống ở đâu?* bài một, hai đã làm (`_topic.md` bảng "Hình của chủ đề khác").
> [CẦN KIỂM] Bóng bay thổi bằng hơi thở hay bơm là đầy không khí (bóng bay bơm khí heli cũng là chất khí, nhưng không phải không khí). Ảnh bóng bay đỏ không cho thấy cách bơm; `feedback` nói "blown" (thổi), hợp bóng bay bé tự thổi.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format: `single_choice` (q1, q4; ba lựa chọn), `true_false` (q2 Đúng, q3 Sai, q5 Đúng, q6 Sai).
> Hình câu `single_choice` là hàng rào tre trung tính. Câu nào cũng tự đủ nghĩa khi chỉ nghe.

### q1
id: 1731c66e-36d3-4722-a6aa-be39ddc5cc33
format: single_choice
version: 2
dok: 1
> dựa trên ô Water (câu chính "Animals need water to drink.", hình chó uống nước)
prompt.en: A dog is thirsty. What does it need?
prompt.vi: Chó đang khát. Nó cần gì?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of what you drink when hot.
hint.vi: Em nghĩ xem trời nóng em uống gì nhé.
explanation_correct.en: Yes! Every animal needs water to drink.
explanation_correct.vi: Đúng rồi! Con vật nào cũng cần nước để uống.
explanation_wrong.en: The answer is the water. Animals drink it.
explanation_wrong.vi: Đáp án là cốc nước. Con vật uống nước.
> DOK 1: nhớ lại ô Water. Ba ảnh bé đã gặp (cốc nước, ô tô ở kệ Chơi; đá cuội ở bài 5). *(SK-071 bước 2, 29/11: cốc nước nay là ảnh giỏ "Water"; ô tô đồ chơi bỏ khỏi Chơi, bé đã gặp ở chủ đề số hai và câu w1 bài 1. Đáp án vẫn là ảnh quen.)*

#### option q1_cabbage
correct: false
feedback.en: That is food. The dog wants a drink.
feedback.vi: Đó là món ăn. Chó đang muốn uống.
label.en: cabbage leaf
label.vi: lá bắp cải
image.brief: Dùng lại hình `q1_cabbage` ở bài `chuoi-thuc-an/chuoi-thuc-an-la-gi`. Từ khoá tìm ảnh (EN): cabbage leaf
image.alt.en: A green vegetable leaf
image.alt.vi: Lá rau xanh

#### option q1_water
correct: true
label.en: water
label.vi: cốc nước
image.brief: [ảnh] Cốc nước trên bàn gỗ. Từ khoá tìm ảnh (EN): glass of water wooden table
image.alt.en: A clear glass on a table
image.alt.vi: Chiếc cốc trong trên bàn

#### option q1_ball
correct: false
feedback.en: A ball is for playing.
feedback.vi: Quả bóng để chơi thôi.
label.en: ball
label.vi: quả bóng
image.brief: Dùng lại hình `q1_ball` ở bài `sinh-vat-song-o-dau/vat-song-hay-khong-song`. Từ khoá tìm ảnh (EN): red ball
image.alt.en: A round red thing
image.alt.vi: Vật tròn màu đỏ

### q2
id: 15c5c9ea-768a-4fdd-833b-4463a551e248
format: single_choice
version: 2
dok: 1
> dựa trên ô Air (câu chính "Animals breathe air all the time.")
> SK-193 (22/12): tester vòng 1: câu cũ có chữ phủ định.
prompt.en: Which one is breathing right now?
prompt.vi: Cái nào đang thở?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of which one is alive.
hint.vi: Em nghĩ xem cái nào là vật sống nhé.
explanation_correct.en: Yes! A kitten breathes, even when asleep.
explanation_correct.vi: Đúng rồi! Mèo con vẫn thở, cả khi ngủ.
explanation_wrong.en: The answer is the kitten. It is alive.
explanation_wrong.vi: Đáp án là mèo con. Mèo con là vật sống.

#### option q2_car
correct: false
feedback.en: A toy car moves, but is not alive.
feedback.vi: Ô tô đồ chơi chạy được nhưng không sống.
label.en: toy car
label.vi: ô tô đồ chơi
image.brief: [ảnh] Ô tô đồ chơi. Từ khoá tìm ảnh (EN): toy car
image.alt.en: A small thing with wheels
image.alt.vi: Vật nhỏ có bánh xe

#### option q2_kitten
correct: true
label.en: kitten
label.vi: mèo con
image.brief: [ảnh] Mèo con xám ngước nhìn. Từ khoá tìm ảnh (EN): kitten looking up
image.alt.en: A small grey shape looking up
image.alt.vi: Con vật nhỏ màu xám đang ngước nhìn

#### option q2_balloon
correct: false
feedback.en: A balloon holds air, but is not alive.
feedback.vi: Bóng bay chứa không khí nhưng không sống.
label.en: balloon
label.vi: quả bóng bay
image.brief: [ảnh] Quả bóng bay đỏ trên trời xanh. Từ khoá tìm ảnh (EN): red balloon sky
image.alt.en: A round red shape in the sky
image.alt.vi: Vật tròn màu đỏ trên trời

### q3
id: f1d7340d-c3b9-4634-a045-6f788b971646
format: single_choice
version: 2
dok: 1
> dựa trên ô Water (`fact` "Dogs curl their tongue back to drink.")
prompt.en: Which one drinks with its tongue?
prompt.vi: Con nào uống nước bằng lưỡi?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of the pet lapping water.
hint.vi: Em nghĩ tới con vật liếm nước để uống nhé.
explanation_correct.en: Yes! A dog curls its tongue back.
explanation_correct.vi: Đúng rồi! Chó cuộn lưỡi lại để uống.
explanation_wrong.en: The answer is the dog. It laps water.
explanation_wrong.vi: Đáp án là con chó. Chó liếm nước để uống.
> DOK 1: nhớ lại `fact` ô Water.

#### option q3_hen
correct: false
feedback.en: A hen dips its beak in water.
feedback.vi: Gà nhúng mỏ vào nước để uống.
label.en: hen
label.vi: con gà mái
image.brief: Dùng lại hình `q3.q3_hen` ở bài `goi-ten-va-nhom-dong-vat/chim-va-bo-sat`.
image.alt.en: A hen in a yard
image.alt.vi: Con gà mái trong sân

#### option q3_dog
correct: true
label.en: dog
label.vi: con chó
image.brief: Dùng lại hình `q1.q1_old_dog` ở bài `lon-len/vat-song-nao-cung-co-vong-doi`.
image.alt.en: A dog with a grey face
image.alt.vi: Chú chó có mõm bạc

#### option q3_goldfish
correct: false
feedback.en: A goldfish lives inside the water.
feedback.vi: Cá vàng sống ngay trong nước.
label.en: goldfish
label.vi: cá vàng
image.brief: Dùng lại hình `q5.q5_goldfish` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`.
image.alt.en: A goldfish in a tank
image.alt.vi: Cá vàng trong bể

### q4
id: 4cf862f5-8f7e-4c35-acfd-3e6e70459b19
format: single_choice
version: 2
dok: 2
> dựa trên ô Food (câu chính "Animals eat different food to grow.", hình trâu gặm cỏ)
> ôn bài goi-ten-va-nhom-dong-vat/con-vat-an-gi (mèo ăn thịt, cá; hình cá chép đã gặp)
> version giữ 1 (SK-163): chỉ đổi lời hint (bỏ câu chép lại ý ô Food).
prompt.en: A buffalo eats grass. What does a cat eat?
prompt.vi: Trâu ăn cỏ. Còn mèo ăn gì?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of what a cat likes to eat.
hint.vi: Em nghĩ tới con mèo nhé.
explanation_correct.en: Yes! Cats love to eat fish.
explanation_correct.vi: Đúng rồi! Mèo rất thích ăn cá.
explanation_wrong.en: The answer is the fish. Cats like fish.
explanation_wrong.vi: Đáp án là con cá. Mèo thích ăn cá.
> **E2 29/11 tối (SK-082 danh sách Quiz Explorer, #8 6·q4):** câu cũ "A buffalo and a cat both need what?" (ý 6.1, đã hỏi năm lần) thay bằng câu hỏi ý chính hai (6.2, chưa hỏi): mỗi con vật ăn món khác nhau. Cùng ô, SC, DOK 2. `## Lộ trình` khoá câu 5 (TF) và câu 6, không khoá ô này. Câu thay, giữ `id` cũ của ô (gắn lại 29/11 đêm), cần `tts` `prompt`, `hint`, giải thích, nhãn và `feedback` ba lựa chọn.
> DOK 2: so món ăn của hai con vật (ô Food "Animals eat different food to grow.", ảnh trâu gặm cỏ). Cỏ là món của trâu (bẫy "con nào cũng ăn giống nhau", gần `all_animals_eat_same` của *Gọi tên và nhóm động vật* bài sáu, không gắn key); hòn đá cuội không phải thức ăn. Ảnh cá ở đây không nước đôi (không có lựa chọn "nước"). Đáp án đúng vẫn ở chỗ hai trong file.

#### option q4_grass
correct: false
feedback.en: Buffaloes munch grass all day.
feedback.vi: Trâu nhai cỏ cả ngày.
label.en: grass
label.vi: cỏ tươi
image.brief: Dùng lại hình `q4_grass` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): bundle fresh green grass
image.alt.en: Fresh green blades
image.alt.vi: Những ngọn xanh tươi

#### option q4_fish
correct: true
label.en: fish
label.vi: con cá
image.brief: Dùng lại hình `explore_fish` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): common carp swimming underwater side view
image.alt.en: A carp swimming
image.alt.vi: Con cá chép đang bơi

#### option q4_cabbage
correct: false
feedback.en: Caterpillars munch cabbage leaves.
feedback.vi: Sâu mới thích gặm lá bắp cải.
label.en: cabbage leaf
label.vi: lá bắp cải
image.brief: Dùng lại hình `q1_cabbage` ở bài `chuoi-thuc-an/chuoi-thuc-an-la-gi`. Từ khoá tìm ảnh (EN): cabbage leaf
image.alt.en: A green vegetable leaf
image.alt.vi: Lá rau xanh

### q5
id: c6f13d56-5001-48c0-828a-5859698eef91
format: true_false
version: 2
dok: 2
> dựa trên ô People, too (`fact` "Bubbles hold the air you blow out."). SK-193: câu cũ (người cũng cần ba thứ) trùng ý câu q6.
prompt.en: There is air inside soap bubbles.
prompt.vi: Trong bong bóng xà phòng có không khí.
image.brief: Dùng lại hình `explore_you`. Từ khoá tìm ảnh (EN): child blowing bubbles from behind
image.alt.en: Soap bubbles floating in the air
image.alt.vi: Bong bóng xà phòng bay trong không khí
answer: true
hint.en: Think of what you blow into them.
hint.vi: Em nghĩ xem mình thổi gì vào đó nhé.
explanation_correct.en: Yes! You blow your breath in.
explanation_correct.vi: Đúng rồi! Em thổi hơi của mình vào đó.
explanation_wrong.en: This is true. Your breath fills them.
explanation_wrong.vi: Câu này đúng. Hơi thở của em ở trong đó.
feedback_false.en: Blow gently. Your breath goes inside.
feedback_false.vi: Em thổi nhẹ xem, hơi đi vào trong đấy.

### q6
id: 1acd9ad1-7be8-4575-8973-0c3b29211c12
format: true_false
version: 2
dok: 2
> dựa trên ô Air (câu chính "Animals breathe air all the time.")
> SK-193 (22/12): tester vòng 1: câu cũ ("different things") bị câu q4 gợi ý và khó phân định.
misconception: animals_need_different_things
prompt.en: An ant and a cat need different things.
prompt.vi: Kiến và mèo cần những thứ khác nhau.
image.brief: Dùng lại hình `q1_ant` ở bài `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`. Từ khoá tìm ảnh (EN): ant leaf
image.alt.en: A tiny ant on a leaf
image.alt.vi: Con kiến bé xíu trên lá
answer: false
hint.en: Think of food, water and air.
hint.vi: Em nghĩ tới thức ăn, nước và không khí nhé.
explanation_correct.en: Both need food, water and air to live.
explanation_correct.vi: Cả hai đều cần thức ăn, nước và không khí để sống.
explanation_wrong.en: This is false. Both need food, water and air.
explanation_wrong.vi: Câu này sai. Cả hai đều cần thức ăn, nước và không khí.
feedback_true.en: A tiny ant breathes and drinks, too.
feedback_true.vi: Con kiến bé xíu cũng thở và uống nước.

## Từ vựng

### air
id: b4b043af-187b-463c-9dd2-be06eb97a875
tier: core
term.en: air
term.vi: không khí
example.en: Animals breathe air to live.
example.vi: Con vật hít thở không khí để sống.
image.brief: Dùng lại hình `tray_wind` (mục cắt 2:1 riêng của designer). Từ khoá tìm ảnh (EN): laundry blowing in wind
image.alt.en: Cloths blowing on a washing line
image.alt.vi: Khăn vải phơi bay phấp phới trên dây
> Trùng có chủ ý: `air` là từ `extra` ở *Sinh vật sống ở đâu?* bài 1; nâng lên `core` ở bài này (nhu cầu thứ ba của con vật). Từ 19/11 (designer lượt 4) thẻ dùng ảnh khăn phơi bay trong gió, khác hình gió trên cánh đồng lúa của bài đó.
> Câu ví dụ "Animals breathe air to live." giữ: nói nghĩa của từ trong bài này (con vật cần không khí); ảnh khăn bay cho thấy không khí bằng gió.

### need
id: 6d50fa51-fd94-4b24-a773-7c7bc14a1327
tier: core
term.en: need
term.vi: cần
example.en: Animals need food and water.
example.vi: Con vật cần thức ăn và nước.
image.brief: Dùng lại hình `explore_plants` ở bài `goi-ten-va-nhom-dong-vat/con-vat-an-gi`. Từ khoá tìm ảnh (EN): water buffalo grazing grass field
image.alt.en: A buffalo eating grass
image.alt.vi: Con trâu gặm cỏ

### breathe
id: 79a86fb8-10a1-43b6-ac2d-673e57738f2a
tier: extra
term.en: breathe
term.vi: thở
example.en: A dog breathes fast after running.
example.vi: Chó chạy xong thở rất nhanh.
image.brief: Dùng lại hình `explore_air`. Từ khoá tìm ảnh (EN): dog panting
image.alt.en: A dog panting with its tongue out
image.alt.vi: Chú chó thè lưỡi thở hổn hển

### drink
id: 6fa259cc-f910-44e0-a8eb-405b549cd7f9
tier: extra
term.en: drink
term.vi: uống
example.en: The dog drinks water from a bowl.
example.vi: Chú chó uống nước trong bát.
image.brief: Dùng lại hình `explore_water`. Từ khoá tìm ảnh (EN): dog drinking water
image.alt.en: A dog drinking water
image.alt.vi: Chú chó đang uống nước

## Thưởng

### elephant_card
id: 1b7b16e2-bb15-4cb4-90b2-39e261294a49
set: life_cycles
rarity: rare
name.en: Asian elephant
name.vi: Voi châu Á
tag.en: Drinks with its trunk
tag.vi: Uống nước nhờ cái vòi
fact.en: An elephant sucks water into its trunk.
fact.vi: Voi hút nước vào vòi, rồi đưa vào miệng.
image.brief: Dùng lại hình `explore_big_small` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): Asian elephant standing in water
image.alt.en: An elephant in the water
image.alt.vi: Con voi dưới nước
> Bộ `set: life_cycles`. Thẻ nối ô Water. Không trùng thẻ đã có (chưa có thẻ voi).
> [CẦN KIỂM] Voi hút nước vào vòi rồi phun vào miệng để uống (không uống trực tiếp qua vòi).

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q1, q2, q3, q4, q6, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** toàn ảnh chụp thật, trừ hình câu w3 (`tray_stomach`, hình của Discoverer *Hô hấp*, câu `true_false` một hình). Không hình tự vẽ mới, không hình ghép.
- **Ảnh mới chỉ dùng ở bài này:** chó uống nước (`explore_water`), chó thở hổn hển (`explore_air`), bong bóng xà phòng bay (`explore_you`; brief xin bạn nhỏ thổi bong bóng không thấy mặt, ảnh đã chọn 19/11 chỉ có bong bóng trên phố, không có người), khăn vải phơi bay trên dây trong gió (`tray_wind`, từ `air` có mục cắt 2:1 riêng; thêm 19/11, thay hình gió trên cánh đồng lúa của Discoverer *Hô hấp*; không dùng ảnh diều vì diều là đồ chơi, trùng nhóm bẫy).
- **Ảnh dùng lại:** bài 1 `explore_old` (w2), bài 5 `explore_dry` (w1); *Gọi tên và nhóm động vật* bài 1 `w1` (hàng rào tre), `q4_grass` (món Chơi, q4), `q4_banana` (món Chơi), bài 2 `explore_big_small` (thẻ thưởng), bài 6 `explore_plants` (ô Food, từ `need`); *Chuỗi thức ăn* bài 2 `w2` chuột (q4); *Sinh vật sống ở đâu?* bài 1 `tray_car` (món Chơi, q1); *Thời tiết và các mùa* bài 1 `tray_ball` (món Chơi); Discoverer *Hô hấp* `w1_water` (món Chơi, q1, q4), `w1_stone` (q1), `tray_stomach` (w3); Discoverer *Khủng long* `w3_cat` (q6).
- **Người trong ảnh:** `explore_you` không nhận ra mặt bạn nhỏ (chụp từ sau, hay chỉ thấy tay và bong bóng). Ảnh đã chọn không có người.
- **Không có:** vòng cổ, bát, lọ xà phòng có chữ hay nhãn hiệu; chó ốm; cảnh mèo bắt chuột.
- **Màu:** Học: thức ăn `vang_hoe`, nước `cham`, không khí `gi_dong`, người cũng vậy `nau_dat`. Giỏ: thức ăn `vang_hoe`, nước `cham`, không khí `gi_dong` (cùng màu ô Học).
- **Màn giỏ (SK-071 bước 2):** giỏ "Food" là trâu gặm cỏ của ô Học (thẻ: cỏ tươi, nải chuối); giỏ "Water" là cốc nước `ho-hap/vi-sao-ta-phai-tho` `w1_water` (thẻ cũ thành ảnh giỏ; thẻ: cái ao làng `goi-ten-va-nhom-dong-vat/ca-va-luong-cu` `q1`); giỏ "Air" là khăn phơi bay trong gió `tray_wind` (thẻ cũ thành ảnh giỏ, cùng ảnh, cùng crop vuông; thẻ: quả bóng bay `ho-hap/vi-sao-ta-phai-tho` `w1_balloon`, chép mục vì khác nhóm tuổi). Ảnh giỏ khung vuông `tray_item`; trâu thấy rõ đang ăn. Bỏ thẻ ô tô đồ chơi (`tray_car` còn ở q1), bóng cao su (`tray_ball` không còn ở bài này). Danh sách "Ảnh dùng lại" ở trên là trước SK-071. Không ảnh mới.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; chốt sau khi phiên chính chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `con-vat-an-gi/explore_plants` trâu gặm cỏ | ô Học "Food", giỏ "Food", từ `need` | 3 |
  | `vi-sao-ta-phai-tho/w1_water` cốc nước | giỏ "Water", q1, q4 | 3 |
  | `tray_wind` khăn phơi | giỏ "Air", từ `air` (mục cắt 2:1 riêng) | 2 |
  | `con-vat-nuoi-trong-nha/q4_grass` cỏ tươi | thẻ, q4 | 2 |
  | `con-vat-nuoi-trong-nha/q4_banana` nải chuối | thẻ | 1 |
  | `ca-va-luong-cu/q1` ao làng | thẻ | 1 |
  | `vi-sao-ta-phai-tho/w1_balloon` bóng bay | thẻ | 1 |
  | `vat-song-hay-khong-song/tray_car` ô tô đồ chơi | q1 | 1 |

- **SK-081 (29/11 tối):** thêm hai thẻ Chơi crop vuông, ảnh có sẵn: `tray.tray_rain` (chép mục `tray_rain_roof` của *Não bộ và giác quan* bài ba, như *Cơ thể của em* bài bốn), `tray.tray_bubbles` (`same_as` ô Học `explore_you`; ảnh nay ba chỗ: ô Học, q5, thẻ). Câu w3 nay là `single_choice` hai lựa chọn (hình vẽ phổi, dạ dày của *Hô hấp*, thẻ 17:10 như câu w2 bài 6 *Cơ thể của em*); hình câu là hàng rào tre (ẩn); ảnh dạ dày không còn là hình câu.

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (air, need). Chơi `sort_into_groups` (SK-071 bước 2; SK-081 29/11 tối thêm hai thẻ `tray_rain`, `tray_bubbles`): ba giỏ (`tray_food`, `tray_water`, `tray_wind`, theo thứ tự mở), sáu thẻ, không món bẫy; `thinking_tool: cluster` ở frontmatter. Khởi động `true_false` (w1 Đúng, w2 Sai), `single_choice` (w3, hai lựa chọn, đổi 29/11 tối). Quiz `single_choice` (q1, q4; ba lựa chọn), `true_false` (q2 Đúng, q3 Sai, q5 Đúng, q6 Sai). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`animals_need_different_things`). Không có `labels` ở câu `true_false`.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Food" mở; chạm Quả bóng bay → thẻ về kệ, đọc `feedback` ("What was blown inside it?"); chạm Cỏ tươi, Nải chuối → giỏ đóng, giỏ "Water" mở; chạm Bong bóng xà phòng → về kệ, đọc "What is inside each bubble?"; chạm Cái ao, Mưa → giỏ đóng, giỏ "Air" mở; chạm Quả bóng bay, Bong bóng xà phòng → `done` và mũi tên sang Quiz.
- **Khoá giỏ `tray_wind`** là khoá thẻ cũ (từ `air` trỏ "Dùng lại hình `tray_wind`"); mục ảnh đổi từ thẻ sang giỏ, cùng ảnh.
- **Khởi động trỏ:** w1 → `lon-len/vong-doi-cua-cay` (chạy `ids` bài 5 trước), w2 → `lon-len/vat-song-nao-cung-co-vong-doi`, w3 → `co-the-cua-em/bo-phan-ben-trong-co-the` (đã có id).
- **Thưởng:** `set: life_cycles`, `rarity: rare`.
- **Từ EN có thể ngoài Starters/Movers:** breathe, air, need, buffalo, pants, gills, lungs, stomach, bubbles, elephant, trunk, pebble.
