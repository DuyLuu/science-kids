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
---

## Tiêu đề
en: What animals need to grow
vi: Muốn lớn lên, con vật cần gì?
> Giữ đúng tên ở `content/syllabus.json` (key `new-life`, bài số sáu).

## Mục tiêu
en: I know what all animals need to grow.
vi: Em biết con vật nào cũng cần thức ăn, nước và không khí.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ngày 18/11/2026. Ticket SK-053. Mọi dòng `id:` để trống; chạy `ids` sau bài 5 (Khởi động trỏ bài 5 và bài 1).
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
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: co-the-cua-em/bo-phan-ben-trong-co-the
prompt.en: Your stomach helps you breathe.
prompt.vi: Dạ dày giúp em thở.
image.brief: Dùng lại hình `tray_stomach` ở bài `ho-hap/duong-di-cua-khong-khi`.
image.alt.en: A stomach
image.alt.vi: Dạ dày
answer: false
hint.en: Think of the parts in your chest.
hint.vi: Em nghĩ tới bộ phận trong ngực nhé.
explanation_correct.en: Your lungs help you breathe.
explanation_correct.vi: Phổi giúp em thở.
explanation_wrong.en: This is false. Your lungs help you breathe.
explanation_wrong.vi: Câu này sai. Phổi mới giúp em thở.
feedback_true.en: Your stomach holds and mixes your food.
feedback_true.vi: Dạ dày chứa và nhào trộn thức ăn.
> Câu mới; bài nguồn có câu q3 "Which part do you breathe with?" (chọn hình), không có câu Đúng/Sai này.

## Học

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
fact.en: Cats can hardly taste sweet food.
fact.vi: Loài mèo hầu như không nếm được vị ngọt.
> [CẦN KIỂM] Mèo thiếu thụ thể vị ngọt nên gần như không nếm được vị ngọt. Nguồn (đã mở 26/11): Li và cộng sự (2005), *PLoS Genetics*, "Pseudogenization of a Sweet-Receptor Gene Accounts for Cats' Indifference toward Sugar", https://journals.plos.org/plosgenetics/article?id=10.1371/journal.pgen.0010003 ("the cat lacks the receptor likely necessary for detection of sweet stimuli" · tóm tắt: "may be unable to detect the sweetness of sugars"; trang mở được bằng máy); Monell Chemical Senses Center, thông cáo trên EurekAlert, https://www.eurekalert.org/news-releases/547458 ("The T1R2 protein is not made and thus is unavailable to join with T1R3 to form a working sweet taste receptor."; trang chặn máy, mở bằng trình duyệt). Đổi 26/11: bỏ "at all" (chốt nguồn), rồi "cannot" → "can hardly" · "hầu như không" (sau tester lô 3, cho sát chữ "may be unable" của bài gốc). Quyết định 30: "hardly" có thể ngoài Starters/Movers (một từ). EN sáu từ, chữ in mười hai.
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
> [CẦN KIỂM] Chó uống nước bằng cách cong lưỡi về phía sau (về phía hàm dưới), kéo một cột nước lên miệng. Nguồn (đã mở 26/11): Scientific American, blog Dog Spies, "Drinking: An acrobatic tongue act", https://www.scientificamerican.com/blog/dog-spies/drinking-an-acrobatic-tongue-act/ ("the tongue curls backward to create a spoon shape"); Virginia Tech News (2015), https://news.vt.edu/articles/2015/12/121515-engineering-dogresearch.html (chó "curl the underside of their tongues to bring a tiny ladle of water upward"). Đổi 26/11 (chốt nguồn): bản đầu "A dog's tongue scoops water like a spoon." **không đỡ**: nghiên cứu cho thấy phần lớn nước trong "thìa" rơi ra, chó uống nhờ kéo cột nước lên; "múc như thìa" dễ thành hiểu sai.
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
fact.en: A cow breathes much slower than a mouse.
fact.vi: Con bò thở chậm hơn chú chuột rất nhiều.
> [CẦN KIỂM] Lúc nghỉ, chuột thở khoảng chín mươi tới một trăm tám mươi lần mỗi phút, bò khoảng hai mươi sáu tới năm mươi lần. Nguồn (đã mở 26/11): University Medical Center Groningen, "Murine physiology", https://www.rug.nl/research/pediatrics/liverdigestivemetabolicdiseases/mousephysiology (chuột "90 - 180 breaths/min"); MSD Veterinary Manual, bảng "Resting respiratory rates", https://www.msdvetmanual.com/multimedia/table/resting-respiratory-rates ("Dairy cow | 26–50"). Phụ: Jackson Laboratory, Green Book, https://informatics.jax.org/greenbook/tables/table16-6.shtml (chuột "163 (84-230)/minute"). Đổi 26/11 (chốt nguồn): bản đầu "Small animals breathe faster than big ones." chỉ đỡ một phần (một nguồn cũ nói quy luật chung; bảng MSD có chỗ ngược quy luật).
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
fact.en: Your breath has water in it.
fact.vi: Trong hơi thở của em có nước đấy.
> [CẦN KIỂM] Hơi thở ra có hơi nước; trời lạnh hơi nước gặp lạnh thành giọt nhỏ, nên thấy "khói" khi thở. Nguồn (đã mở 26/11): University of Illinois Physics, Ask the Van, https://van.physics.illinois.edu/ask/listing/1475 ("Your breath is saturated with water vapor"); Washington State University, Ask Dr. Universe, "Why do mirrors fog when you breathe on them?", https://askdruniverse.wsu.edu/2021/02/26/mirrors-fog-breathe/ ("you also breathe out teeny tiny droplets of water.").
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

> Bé chọn ba thứ con vật cần; kệ có thức ăn (cỏ, chuối), nước, không khí (khăn phơi bay trong gió; ảnh đổi 19/11). Đạt khi khay có đủ ba món con vật cần (SK-072, `fill_no_limit`: không cần mỗi nhóm một món; cỏ tươi, nải chuối, cốc nước vẫn đạt). Đồ chơi không vào khay: nó trượt về kệ và app đọc `has_limited`.
> SK-072 (25/11): **Chơi mất ý chính của bài** (con vật nào cũng cần cả ba: thức ăn, nước, không khí). Kệ có hai món thức ăn, nên bé chọn hai món ăn và nước (hay hai món ăn và không khí) vẫn đạt, bỏ sót một thứ cần. `prompt` cũ "Food, water and air" · "Thức ăn, nước và không khí" và `balanced` cũ "Great! Every animal needs all three." · "Tuyệt! Con vật nào cũng cần cả ba thứ." ("cả ba thứ" chỉ ba món trên khay) sai khi khay thiếu một thứ; đổi cả hai. Đã báo trong ticket SK-072, chờ SK-071.
> Món bẫy: ô tô đồ chơi, bóng cao su. Không đặt cá lên kệ (ảnh cá có cả nước, dễ nước đôi giữa "Food" và "Water"). Kệ sáu món, toàn ảnh chụp.

### tray
id: 6e672b1c-809e-45f4-a6cb-5b2bebc40050
type: build_tray
version: 1
prompt.en: Pick three things animals need
prompt.vi: Chọn ba thứ con vật cần
capacity: 3
success_when: fill_no_limit
messages.start.en: Pick three things animals need.
messages.start.vi: Em chọn ba thứ con vật cần nhé.
messages.balanced.en: Great! Animals need food, water and air.
messages.balanced.vi: Tuyệt! Con vật cần thức ăn, nước và không khí.
messages.has_limited.en: Animals do not need toys to live.
messages.has_limited.vi: Con vật không cần đồ chơi để sống.
> Lời nhắn `has_limited` đúng với cả hai món bẫy (ô tô đồ chơi, bóng cao su). Lời nhắn `balanced` là câu chung nhắc đủ ba thứ con vật cần, không nói riêng món trên khay, nên đúng với mọi bộ ba đạt (kể cả khi khay thiếu nước hay không khí, câu khen vẫn nhắc lại đủ ba).
> SK-072 (25/11): `success_when` đổi sang `fill_no_limit`; bỏ `messages.full` và ba `messages.missing.*`. Đổi `prompt`, `start` (cũ "Pick food, water and air for animals." · "Em chọn thức ăn, nước và không khí cho con vật nhé.") và `balanced` (ghi chú ở mục Chơi). Sinh lại sáu clip (`prompt`, `start`, `balanced`, EN và VI).

#### group tray_food
label.en: Food
label.vi: Thức ăn
color: vang_hoe
role: required

#### group tray_water
label.en: Water
label.vi: Nước
color: cham
role: required

#### group tray_air
label.en: Air
label.vi: Không khí
color: gi_dong
role: required

#### group tray_toys
label.en: Toys
label.vi: Đồ chơi
color: do_son
role: limit

#### item tray_grass
label.en: Grass
label.vi: Cỏ tươi
group: tray_food
image.brief: Dùng lại hình `q4_grass` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): bundle fresh green grass
image.alt.en: Fresh green grass
image.alt.vi: Cỏ tươi

#### item tray_car
label.en: Toy car
label.vi: Ô tô đồ chơi
group: tray_toys
image.brief: Dùng lại hình `tray_car` ở bài `sinh-vat-song-o-dau/vat-song-hay-khong-song`. Từ khoá tìm ảnh (EN): red plastic toy car side view
image.alt.en: A red toy car
image.alt.vi: Chiếc ô tô đồ chơi màu đỏ

#### item tray_glass
label.en: Water
label.vi: Cốc nước
group: tray_water
image.brief: Dùng lại hình `w1_water` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): glass of water wooden table
image.alt.en: A glass of water
image.alt.vi: Cốc nước

#### item tray_wind
label.en: Air
label.vi: Không khí
group: tray_air
image.brief: [ảnh] Một dây phơi với những chiếc khăn vải nhiều màu bay lệch hẳn theo gió, nền trời xanh; không người, không chữ, không nhãn hiệu. Ảnh mới của bài (19/11, designer lượt 4; thay hình `w1` ruộng lúa rạp gió của Discoverer *Hô hấp*, rồi thay ảnh chiếc diều của lượt 3). Món Chơi vuông; thẻ từ `air` có mục cắt 2:1 riêng. Từ khoá tìm ảnh (EN): laundry blowing in wind; washing line windy; cloths on clothesline wind
image.alt.en: Cloths blowing on a washing line
image.alt.vi: Khăn vải phơi bay phấp phới trên dây
> Không khí không nhìn thấy được; khăn bay lệch theo gió, tức không khí đang chuyển động. Ảnh ruộng lúa và ảnh diều không còn dùng ở bài này.
> Quyết định 19/11 (phiên chính theo PM): giữ nhóm bẫy "Toys", bỏ ảnh diều vì diều cũng là đồ chơi, dễ lẫn với nhóm bẫy trên kệ chỉ có ảnh. Khăn phơi là đồ dùng trong nhà, không phải đồ chơi, không phải thức ăn, không phải nước.

#### item tray_bananas
label.en: Bananas
label.vi: Nải chuối
group: tray_food
image.brief: Dùng lại hình `q4_banana` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): bunch ripe bananas wooden table
image.alt.en: A bunch of bananas
image.alt.vi: Nải chuối chín

#### item tray_ball
label.en: Rubber balls
label.vi: Bóng cao su
group: tray_toys
image.brief: Dùng lại hình `tray_ball` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): colourful rubber bouncy balls
image.alt.en: Colourful rubber balls
image.alt.vi: Những quả bóng cao su nhiều màu

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format: `single_choice` (q1, q4; ba lựa chọn), `true_false` (q2 Đúng, q3 Sai, q5 Đúng, q6 Sai).
> Hình câu `single_choice` là hàng rào tre trung tính. Câu nào cũng tự đủ nghĩa khi chỉ nghe.

### q1
id: 1731c66e-36d3-4722-a6aa-be39ddc5cc33
format: single_choice
version: 1
dok: 1
prompt.en: Which one can animals drink?
prompt.vi: Con vật uống được thứ nào?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of what you drink when hot.
hint.vi: Em nghĩ xem trời nóng em uống gì nhé.
explanation_correct.en: Yes! Every animal needs water to drink.
explanation_correct.vi: Đúng rồi! Con vật nào cũng cần nước để uống.
explanation_wrong.en: The answer is the water. Animals drink it.
explanation_wrong.vi: Đáp án là cốc nước. Con vật uống nước.
> DOK 1: nhớ lại ô Water. Ba ảnh bé đã gặp (cốc nước, ô tô ở kệ Chơi; đá cuội ở bài 5).

#### option q1_stone
correct: false
feedback.en: A stone is hard and dry.
feedback.vi: Hòn đá cứng và khô.
label.en: pebble
label.vi: hòn đá cuội
image.brief: Dùng lại hình `w1_stone` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): smooth pebble stone sand
image.alt.en: A smooth stone
image.alt.vi: Hòn đá cuội

#### option q1_water
correct: true
label.en: water
label.vi: cốc nước
image.brief: Dùng lại hình `w1_water` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): glass of water wooden table
image.alt.en: A glass of water
image.alt.vi: Cốc nước

#### option q1_car
correct: false
feedback.en: A toy car is just for playing.
feedback.vi: Ô tô đồ chơi chỉ để chơi thôi.
label.en: toy car
label.vi: ô tô đồ chơi
image.brief: Dùng lại hình `tray_car` ở bài `sinh-vat-song-o-dau/vat-song-hay-khong-song`. Từ khoá tìm ảnh (EN): red plastic toy car side view
image.alt.en: A red toy car
image.alt.vi: Chiếc ô tô đồ chơi màu đỏ

### q2
id: 15c5c9ea-768a-4fdd-833b-4463a551e248
format: true_false
version: 1
dok: 1
prompt.en: Animals need air to breathe.
prompt.vi: Con vật cần không khí để thở.
image.brief: Dùng lại hình `explore_air`. Từ khoá tìm ảnh (EN): dog panting
image.alt.en: A dog panting with its tongue out
image.alt.vi: Chú chó thè lưỡi thở hổn hển
answer: true
hint.en: Look at how this dog breathes.
hint.vi: Em nhìn chú chó này thở nhé.
explanation_correct.en: Yes! They breathe all day and night.
explanation_correct.vi: Đúng rồi! Con vật thở cả ngày lẫn đêm.
explanation_wrong.en: This is true. Animals need air.
explanation_wrong.vi: Câu này đúng. Con vật cần không khí.
feedback_false.en: This dog breathes fast after running.
feedback_false.vi: Chú chó này chạy xong nên thở nhanh.
> DOK 1: nhớ lại ô Air.
> Phản hồi chỉ tả việc chó thở nhanh, không nói mục đích: chó thở hổn hển chủ yếu để hạ nhiệt, không phải để lấy thêm không khí (tester N1, 19/11).

### q3
id: f1d7340d-c3b9-4634-a045-6f788b971646
format: true_false
version: 1
dok: 1
prompt.en: A dog only needs food to live.
prompt.vi: Chú chó chỉ cần thức ăn là sống được.
image.brief: Dùng lại hình `explore_water`. Từ khoá tìm ảnh (EN): dog drinking water
image.alt.en: A dog drinking water
image.alt.vi: Chú chó đang uống nước
answer: false
hint.en: Look at what this dog is doing.
hint.vi: Em nhìn xem chú chó đang làm gì nhé.
explanation_correct.en: A dog needs food, water and air.
explanation_correct.vi: Chú chó cần thức ăn, nước và không khí.
explanation_wrong.en: This is false. It needs water, too.
explanation_wrong.vi: Câu này sai. Chó còn cần nước nữa.
feedback_true.en: This dog needs water, too.
feedback_true.vi: Chú chó này cũng cần nước.
> DOK 1: nhớ lại ý chính một, nhìn ảnh. "Only" giữ câu khẳng định. Câu nói về một con vật (chó), không phải câu so nhiều con vật như câu q6.

### q4
id: 4cf862f5-8f7e-4c35-acfd-3e6e70459b19
format: single_choice
version: 1
dok: 2
prompt.en: A buffalo and a cat both need what?
prompt.vi: Trâu và mèo đều cần thứ gì?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of what every animal needs.
hint.vi: Em nghĩ tới thứ con vật nào cũng cần nhé.
explanation_correct.en: Yes! Different food, but both need water.
explanation_correct.vi: Đúng rồi! Ăn món khác nhau, nhưng đều cần nước.
explanation_wrong.en: The answer is the water. Both drink it.
explanation_wrong.vi: Đáp án là cốc nước. Cả hai đều uống nước.
> DOK 2: so nhu cầu của hai con vật ăn khác nhau (ý "món khác nhau, nhu cầu giống nhau"). Hai lựa chọn sai là món chỉ một trong hai con ăn. Không dùng ảnh cá làm lựa chọn sai (ảnh cá có nước).

#### option q4_grass
correct: false
feedback.en: A cat does not eat grass.
feedback.vi: Mèo không ăn cỏ.
label.en: grass
label.vi: cỏ tươi
image.brief: Dùng lại hình `q4_grass` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): bundle fresh green grass
image.alt.en: Fresh green grass
image.alt.vi: Cỏ tươi

#### option q4_water
correct: true
label.en: water
label.vi: cốc nước
image.brief: Dùng lại hình `w1_water` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): glass of water wooden table
image.alt.en: A glass of water
image.alt.vi: Cốc nước

#### option q4_mouse
correct: false
feedback.en: A buffalo does not eat mice.
feedback.vi: Trâu không ăn chuột.
label.en: mouse
label.vi: con chuột
image.brief: Dùng lại hình `w2` ở bài `chuoi-thuc-an/chuoi-thuc-an-la-gi`. Từ khoá tìm ảnh (EN): rice field rat sitting ground
image.alt.en: A mouse on the ground
image.alt.vi: Con chuột trên mặt đất
> Ảnh chuột sống, sạch (như gốc). Không cảnh mèo bắt chuột.

### q5
id: c6f13d56-5001-48c0-828a-5859698eef91
format: true_false
version: 1
dok: 2
prompt.en: People need food, water and air, like animals.
prompt.vi: Người cũng cần thức ăn, nước và không khí như con vật.
image.brief: Dùng lại hình `explore_you`. Từ khoá tìm ảnh (EN): child blowing bubbles from behind
image.alt.en: Soap bubbles floating in the air
image.alt.vi: Bong bóng xà phòng bay trong không khí
answer: true
hint.en: Think of what you did today.
hint.vi: Em nghĩ xem hôm nay em đã ăn, uống và thở thế nào nhé.
explanation_correct.en: Yes! People are animals, too.
explanation_correct.vi: Đúng rồi! Con người cũng là động vật.
explanation_wrong.en: This is true. You need all three, too.
explanation_wrong.vi: Câu này đúng. Em cũng cần cả ba thứ.
feedback_false.en: You eat, drink and breathe every day.
feedback_false.vi: Ngày nào em cũng ăn, uống và thở.
> DOK 2: áp ba nhu cầu sang người, nối *Cơ thể của em* bài 1. Câu khẳng định, đáp án Đúng.

### q6
id: 1acd9ad1-7be8-4575-8973-0c3b29211c12
format: true_false
version: 1
dok: 2
misconception: animals_need_different_things
prompt.en: Each animal needs different things to live.
prompt.vi: Mỗi con vật cần những thứ khác nhau để sống.
image.brief: Dùng lại hình `w3_cat` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): tabby cat on step side view
image.alt.en: A cat on a step
image.alt.vi: Con mèo trên bậc thềm
answer: false
hint.en: Think of a cat and a buffalo.
hint.vi: Em nghĩ về con mèo và con trâu nhé.
explanation_correct.en: All animals need food, water and air.
explanation_correct.vi: Con vật nào cũng cần thức ăn, nước và không khí.
explanation_wrong.en: This is false. Their needs are the same.
explanation_wrong.vi: Câu này sai. Con vật cần những thứ giống nhau.
feedback_true.en: A cat and a buffalo both drink water.
feedback_true.vi: Mèo và trâu đều uống nước.
> Câu misconception (`animals_need_different_things`), DOK 2: bé thấy mỗi con ăn một món nên nghĩ nhu cầu khác nhau, sẽ chạm Đúng. Bé áp ô Food (món khác nhau) cùng ô Water, Air và câu q4 để bác.
> Hình là một con mèo đứng yên (vật bé nghĩ tới), không ăn, không uống; không tự làm bằng chứng. `explanation_correct` là đúng câu `correction` ở `_topic.md`.
> Khác key `all_animals_eat_same` (*Gọi tên và nhóm động vật* bài 6, quan niệm ngược: "con nào cũng ăn giống nhau"). Hai câu cùng dạy "món khác nhau", câu này thêm "nhu cầu giống nhau".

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

- **Loại hình:** toàn ảnh chụp thật, trừ hình câu w3 (`tray_stomach`, hình của Discoverer *Hô hấp*, câu `true_false` một hình). Không hình tự vẽ mới, không hình ghép.
- **Ảnh mới chỉ dùng ở bài này:** chó uống nước (`explore_water`), chó thở hổn hển (`explore_air`), bong bóng xà phòng bay (`explore_you`; brief xin bạn nhỏ thổi bong bóng không thấy mặt, ảnh đã chọn 19/11 chỉ có bong bóng trên phố, không có người), khăn vải phơi bay trên dây trong gió (`tray_wind`, từ `air` có mục cắt 2:1 riêng; thêm 19/11, thay hình gió trên cánh đồng lúa của Discoverer *Hô hấp*; không dùng ảnh diều vì diều là đồ chơi, trùng nhóm bẫy).
- **Ảnh dùng lại:** bài 1 `explore_old` (w2), bài 5 `explore_dry` (w1); *Gọi tên và nhóm động vật* bài 1 `w1` (hàng rào tre), `q4_grass` (món Chơi, q4), `q4_banana` (món Chơi), bài 2 `explore_big_small` (thẻ thưởng), bài 6 `explore_plants` (ô Food, từ `need`); *Chuỗi thức ăn* bài 2 `w2` chuột (q4); *Sinh vật sống ở đâu?* bài 1 `tray_car` (món Chơi, q1); *Thời tiết và các mùa* bài 1 `tray_ball` (món Chơi); Discoverer *Hô hấp* `w1_water` (món Chơi, q1, q4), `w1_stone` (q1), `tray_stomach` (w3); Discoverer *Khủng long* `w3_cat` (q6).
- **Người trong ảnh:** `explore_you` không nhận ra mặt bạn nhỏ (chụp từ sau, hay chỉ thấy tay và bong bóng). Ảnh đã chọn không có người.
- **Không có:** vòng cổ, bát, lọ xà phòng có chữ hay nhãn hiệu; chó ốm; cảnh mèo bắt chuột.
- **Màu:** Học: thức ăn `vang_hoe`, nước `cham`, không khí `gi_dong`, người cũng vậy `nau_dat`. Chơi: thức ăn `vang_hoe`, nước `cham`, không khí `gi_dong`, đồ chơi `do_son`.

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (air, need). Chơi `build_tray` ba chỗ, ba nhóm `required`, một nhóm `limit`, sáu món. Khởi động `true_false` (w1 Đúng, w2 Sai, w3 Sai). Quiz `single_choice` (q1, q4; ba lựa chọn), `true_false` (q2 Đúng, q3 Sai, q5 Đúng, q6 Sai). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`animals_need_different_things`). Không có `labels` ở câu `true_false`.
- **Màn Chơi, ví dụ để kiểm (SK-072, `fill_no_limit`):** Cỏ tươi, Cốc nước, Không khí → `balanced`; Cỏ tươi, Nải chuối, Cốc nước → `balanced`; Cốc nước, Không khí (hai món) → `start`; đưa Ô tô đồ chơi hay Bóng cao su vào → món bị từ chối, trượt về kệ, app đọc `has_limited`, khay không đổi.
- **Khởi động trỏ:** w1 → `lon-len/vong-doi-cua-cay` (chạy `ids` bài 5 trước), w2 → `lon-len/vat-song-nao-cung-co-vong-doi`, w3 → `co-the-cua-em/bo-phan-ben-trong-co-the` (đã có id).
- **Thưởng:** `set: life_cycles`, `rarity: rare`.
- **Từ EN có thể ngoài Starters/Movers:** breathe, air, need, buffalo, pants, gills, lungs, stomach, bubbles, elephant, trunk, pebble.
