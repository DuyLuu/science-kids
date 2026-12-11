---
id: 5959b0bb-c2a9-4581-99e8-2c93a1f86ca2
topic: co-the-cua-em
slug: nem-va-so
order: 6
stage: review
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: More about taste and touch
vi: Nếm và sờ
> Giữ đúng tên ở `content/syllabus.json` (key `human-body-parts`, bài số sáu).

## Mục tiêu
en: I can tell things by taste and touch.
vi: Em nhận ra mọi thứ nhờ nếm và sờ.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Soi lại lô E2 Explorer, ticket SK-162, ngày 10/12/2026 (content-editor V2; bậc ở dòng K1–K16 dưới Ý chính). Ticket gốc SK-049, ngày 17/11/2026.
> Sườn: lesson 6 `more-about-taste-and-touch` (`docs/oak/human-body-parts.md`). Dùng ý, viết lại. Không dùng ví dụ cánh tay chạm kim loại lạnh làm bằng chứng "nhiều giác quan cùng lúc" (chỉ một giác quan); dùng ăn xoài, ăn súp (SK-164: trước là "ăn phở", G5). Hộp sờ của sườn thay bằng mít, gối bông, đá viên. Ý "chỉ sờ bằng bàn tay" đã gắn key ở bài 4; bài này chỉ ôn ở câu q5, không gắn key.
> Bài `review`: Khởi động ba câu ôn bài 5, bài 3 và *Chuỗi thức ăn*. Sửa `one_sense_at_a_time` ở ý chính ba, ô "Many senses" và câu q6 (gắn key).
> An toàn: chỉ nếm thứ người lớn đưa cho (ô "Ask first"; từ SK-071 bước 2 kệ Chơi không còn món bẫy bi thuỷ tinh, xà phòng); không câu nào rủ bé nếm, ngửi, sờ đồ lạ; không "nóng" trong ví dụ sờ. Không bản đồ lưỡi, không "mũi giúp nếm" (`taste_only_tongue` thuộc Discoverer *Não bộ và giác quan*).

## Ý chính
1.en: Your tongue tastes sweet and sour.
1.vi: Lưỡi em nếm được vị ngọt và vị chua.
> [CẦN KIỂM] Lưỡi nhận vị ở mọi vùng có nụ vị giác; "bản đồ lưỡi" (mỗi vùng một vị) là sai; còn vị umami, bài không dạy.
2.en: Your skin feels soft, hard, prickly or cold.
2.vi: Da em cảm nhận được mềm, cứng, có gai hay lạnh.
3.en: You use many senses at the same time.
3.vi: Em dùng nhiều giác quan cùng một lúc.
> K1–K16 (SK-162, 10/12): bậc **sửa tại chỗ** (trước: K8 ý 1 liệt kê ba vị; K1, K3 ô Tastes một câu nêu bốn vị, ảnh chỉ quả chanh; `kp_name`; K5 chưa có câu trục; K10 thiếu `> dựa trên`) → nay 0/16 (tự soát, chưa chạy máy). K1, K3: câu chính ô Tastes tách mỗi vị một câu ngắn ghép ảnh chanh ("Lime tastes sour. Sugar tastes sweet."), `sour`, `sweet` là chữ thường; `salty`, `bitter`, `prickly` đã vào danh sách chữ thường Explorer (phiên chính 10/12). Ý chính 1 chỉ giữ hai vị bé nghe ở ô Tastes (ngọt, chua); `salty`, `bitter` còn ở Chơi, Quiz q2, q4 và Từ vựng. K14: sour, salty, bitter, prickly không tính (đã nhận); không thuật ngữ khái niệm. K4: ô Many senses ("You see, smell, taste and feel it.") là điều bé làm được khi ăn xoài. K16: không số. Không bump `version`. Nợ nhẹ: ô Touch `fact` "biggest fruit" giữ cờ [CẦN KIỂM] cũ (so sánh).
> Từ cụ thể tới trừu tượng: bốn vị lưỡi nếm được, các cảm giác da nhận ra khi chạm, rồi ý "một lúc dùng nhiều giác quan" (sửa misconception) và lời dặn hỏi người lớn trước khi nếm.

## Khởi động

> Ba câu DOK 1 (bài `review`): w1 ôn bài trước (mùi khét báo nguy hiểm); w2 ôn bài 3 cách ba bài (tim trong lồng ngực); w3 ôn *Chuỗi thức ăn* bài 1 (chủ đề cách xa, con người và con vật đều cần thức ăn).

### w1
id: f9eb936e-b258-4982-baf7-7d8ed4dd971b
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: co-the-cua-em/nhin-ngui-va-nghe
> ôn bài nhin-ngui-va-nghe, ô Keep safe
prompt.en: A burning smell means you need a grown-up.
prompt.vi: Ngửi thấy mùi khét là phải đi tìm người lớn.
image.brief: Dùng lại hình `tray_burnt` ở bài `co-the-cua-em/nhin-ngui-va-nghe`. Từ khoá tìm ảnh (EN): burnt toast plate
image.alt.en: A burnt slice of bread
image.alt.vi: Lát bánh mì cháy đen
answer: true
hint.en: Think about smoke from burning straw.
hint.vi: Em nghĩ tới khói đốt rơm rạ nhé.
explanation_correct.en: Yes! Your nose helps keep you safe.
explanation_correct.vi: Đúng rồi! Mũi giúp em giữ an toàn.
explanation_wrong.en: This is true. Burning can mean danger.
explanation_wrong.vi: Câu này đúng. Mùi khét có thể báo nguy hiểm.
feedback_false.en: This bread burnt and turned black.
feedback_false.vi: Lát bánh mì này đã cháy đen.

### w2
id: ae94c8a4-938f-44d2-96ff-7c6c32576083
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: co-the-cua-em/bo-phan-ben-trong-co-the
> ôn bài bo-phan-ben-trong-co-the, ô Heart (câu `fact` tim đập) và ô Inside you (hình tim giữa lồng ngực)
prompt.en: Which part is inside your chest?
prompt.vi: Bộ phận nào nằm trong lồng ngực em?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Put a hand on your chest and feel.
hint.vi: Em đặt bàn tay lên ngực và cảm nhận nhé.
explanation_correct.en: Yes! Your heart beats all day and night.
explanation_correct.vi: Đúng rồi! Tim đập suốt ngày đêm.
explanation_wrong.en: The answer is the heart. It is in your chest.
explanation_wrong.vi: Đáp án là trái tim. Tim nằm trong lồng ngực.
> Gợi ý là một việc bé tự làm được (đặt bàn tay lên ngực, thấy tim đập), như ví dụ "feel it beat with your hand" của bài 3 (từ SK-070 lô 2 ví dụ đó không còn được đọc; việc đặt tay lên ngực bé tự làm được ngay). "Lồng ngực" cho bên trong, "ngực" cho bên ngoài (bảng Tên gọi).

#### option w2_heart
correct: true
label.en: heart
label.vi: trái tim
image.brief: Dùng lại hình `heart` ở bài `ho-hap/tho-khi-chay-nhay`.
image.alt.en: A heart
image.alt.vi: Trái tim

#### option w2_stomach
correct: false
feedback.en: Your stomach is inside your tummy.
feedback.vi: Dạ dày nằm trong bụng em.
label.en: stomach
label.vi: dạ dày
image.brief: Dùng lại hình `stomach` ở bài `ho-hap/duong-di-cua-khong-khi`.
image.alt.en: A stomach
image.alt.vi: Dạ dày

### w3
id: 011bcc07-cf7c-46b4-a6d8-97bcabe3c99a
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: chuoi-thuc-an/con-vat-kiem-an-the-nao
> ôn bài con-vat-kiem-an-the-nao, ô Need food
prompt.en: People and animals both need food.
prompt.vi: Con người và con vật đều cần thức ăn.
image.brief: Dùng lại hình `explore_fed` ở bài `chuoi-thuc-an/con-vat-kiem-an-the-nao`. Từ khoá tìm ảnh (EN): hand feeding chickens grain yard
image.alt.en: A hand feeding rice to hens
image.alt.vi: Bàn tay rải thóc cho gà
answer: true
hint.en: Think about your rice bowl and the hens.
hint.vi: Em nghĩ tới bát cơm của em và đàn gà nhé.
explanation_correct.en: Yes! Food helps people and animals grow.
explanation_correct.vi: Đúng rồi! Thức ăn giúp con người và con vật lớn lên.
explanation_wrong.en: This is true. Hens eat rice, and so do you.
explanation_wrong.vi: Câu này đúng. Gà ăn thóc, còn em ăn cơm.
feedback_false.en: These hens are eating rice grains.
feedback_false.vi: Đàn gà này đang ăn thóc.
> Câu mới, không chép câu của *Chuỗi thức ăn* hay của bài 1 chủ đề này ("People need food, water and air, too.").

## Học

> Câu hỏi trục: How do we taste and touch things? · Em nếm và sờ mọi thứ bằng cách nào?
> Bốn ô: các vị (lưỡi), các cảm giác khi chạm (da), một lúc dùng nhiều giác quan (ăn xoài), và lời dặn hỏi người lớn trước khi nếm.
> Ô "Tastes" chỉ nói vị, không vẽ, không nói vùng lưỡi. Ô "Many senses" nói mũi ngửi thấy mùi thơm, không nói mũi giúp nếm.
> SK-070 lô 2 (26/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Bốn ví dụ bắt buộc ô "Many senses" (nhìn, ngửi, nếm, sờ khi ăn xoài; câu q6 `one_sense_at_a_time`) nay gộp thành `fact` ô đó ("You see, smell, taste and feel it."); câu q6 vẫn là áp dụng sang bát súp (DOK 2). Lời dặn "chỉ nếm thứ người lớn đưa cho" (ví dụ một ô "Ask first") đã ở câu chính ô đó; `fact` thêm lý do (luật 5). Câu q1 (chanh chua) dựa vào ảnh chanh ô "Tastes" (câu chính có "sour"), món quả chanh ở nhóm "Sour" của kệ Chơi (từ SK-071 bước 2: ảnh chanh là ảnh giỏ "Sour") và gợi ý (app không đọc câu ví dụ từ vựng; `sour` không ở `term_keys`; tester lô 2 Nên sửa 1); câu q2 (đường không mặn) là hiểu biết đời thường; câu q3 (mít có gai) dựa vào câu chính ô "Touch" ("prickly") và ảnh quả mít. Bảng hệ quả ở SK-070 mục "Content-editor lô 2".

### explore
id: 8c524c35-ecdd-4de5-be4b-c68a5c83b298
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_tastes
label.en: Tastes
label.vi: Các vị
color: vang_hoe
sentence.en: Lime tastes sour. Sugar tastes sweet.
sentence.vi: Quả chanh có vị chua. Đường có vị ngọt.
fact.en: Tiny bumps help your tongue taste.
fact.vi: Những nốt nhỏ xíu giúp lưỡi em nếm được vị.
> Đã kiểm SK-111 (KidsHealth, NIDCD) Mặt lưỡi có nhiều nốt nhỏ (gai lưỡi), trong đó có nụ vị giác giúp nếm. Nguồn (đã mở 26/11): KidsHealth (Nemours), "Your Tongue", https://kidshealth.org/en/kids/tongue.html ("the top of your tongue is covered with a layer of bumps called papillae" · "they contain your taste buds"); US National Institute on Deafness and Other Communication Disorders, "Taste Disorders", https://www.nidcd.nih.gov/health/taste-disorders ("Many of the small bumps on the tip of your tongue contain taste buds.").
> Không chữ "nụ vị giác" (khái niệm mới), không bản đồ lưỡi (nốt có ở khắp lưỡi), không "mũi giúp nếm". Luật 7: ảnh quả chanh, không thấy lưỡi.
image.brief: Dùng lại hình `q1` ở bài `nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao`. Từ khoá tìm ảnh (EN): lime cut in half wooden board
image.alt.en: A lime cut in half
image.alt.vi: Quả chanh cắt đôi
examples.1.en: sour lime
examples.1.vi: chanh chua
examples.2.en: salty salt
examples.2.vi: muối mặn
examples.3.en: bitter melon
examples.3.vi: mướp đắng
examples.4.en: sweet ripe mango
examples.4.vi: xoài chín ngọt
> [CẦN KIỂM] "Mướp đắng" (Bắc) hay "khổ qua" (Nam); phiên chính chốt giữ "mướp đắng".

#### group explore_feel
label.en: Touch
label.vi: Sờ
color: gi_dong
sentence.en: Your skin feels soft, hard, prickly or cold.
sentence.vi: Da em cảm nhận được mềm, cứng, có gai hay lạnh.
fact.en: Jackfruit is the biggest fruit on trees.
fact.vi: Quả mít là loại quả to nhất mọc trên cây.
> Đã kiểm SK-111 (Guinness World Records, Fairchild Garden) Mít là loại quả mọc trên cây to nhất thế giới. Nguồn (đã mở 26/11): Guinness World Records, "Largest tree-borne fruit", https://www.guinnessworldrecords.com/world-records/503857-largest-tree-bearing-fruit ("The largest tree-borne fruit are those of the jackfruit tree"); Fairchild Tropical Botanic Garden, https://fairchildgarden.org/visit/jackfruit-the-largest-fruit-in-the-world/ ("Jackfruit is the world's largest tree-borne fruit"). Phụ: UF/IFAS Extension Miami-Dade, https://blogs.ifas.ufl.edu/miamidadeco/2021/05/25/tropical-fruit-jackfruit/.
> Hợp ảnh quả mít. Không chữ "prickly" của câu q3 (DOK 1 vẫn dựa vào câu chính). Không rủ bé bóp, sờ mạnh vỏ mít. Không trùng câu ví dụ từ `prickly`.
image.brief: [ảnh] Một quả mít nguyên quả (vỏ xanh vàng, đầy gai nhỏ), trên nền trơn hay chiếu, chụp gần thấy rõ gai; không bổ, không dao, không người, không chữ; chỉ có ảnh mít trên cây thì cắt sát quả; ảnh ngang có khoảng trống quanh quả (dùng ở khung vuông ô Học, thẻ ba lựa chọn năm hai câu q3 và thẻ từ hai một). Từ khoá tìm ảnh (EN): jackfruit whole close up
image.alt.en: A jackfruit
image.alt.vi: Quả mít
examples.1.en: a prickly jackfruit
examples.1.vi: quả mít vỏ sần sùi gai
examples.2.en: a soft pillow
examples.2.vi: cái gối bông mềm
examples.3.en: a cold ice cube
examples.3.vi: cục đá lạnh
examples.4.en: a hard pebble
examples.4.vi: viên đá cuội cứng
> Hình gốc của cả chủ đề. `alt` cố ý không có chữ "prickly" (chữ của câu q3). Không "nóng" trong ví dụ sờ; câu không rủ bé bóp mạnh vỏ mít.
> [CẦN KIỂM] Gai vỏ mít tù, sờ nhẹ không đau (khác sầu riêng, gai sắc; bài không dùng sầu riêng).

#### group explore_mango
label.en: Many senses
label.vi: Nhiều giác quan
color: cham
sentence.en: Eating a mango uses many senses.
sentence.vi: Khi ăn xoài, em dùng nhiều giác quan.
fact.en: You see, smell, taste and feel it.
fact.vi: Em nhìn, ngửi, nếm và sờ được quả xoài.
> Đã kiểm SK-111 (Penn State Extension, NIDCD) Khi ăn, mình dùng cùng lúc nhiều giác quan: mắt nhìn, mũi ngửi, lưỡi nếm, da cảm nhận. Nguồn (đã mở 26/11): Penn State Extension, Better Kid Care, lesson eat3, https://extension.psu.edu/programs/betterkidcare/lessons/eat3 (khám phá thức ăn bằng "the five basic senses of sight, touch, taste, smell and hearing"); US National Institute on Deafness and Other Communication Disorders, "Taste Disorders", https://www.nidcd.nih.gov/health/taste-disorders ("the sensations of heat, cold, and texture, combine with a food's aroma to produce a perception of flavor."). Ghép hai trang. Câu không nói mũi giúp nếm.
> `fact` gộp bốn ví dụ bắt buộc (ngoại lệ một luật 4): câu q6 (`one_sense_at_a_time`) cần. Bốn việc, mỗi việc một giác quan, không nói mũi giúp nếm. Không có chi tiết bất ngờ ngoài việc kể đủ bốn giác quan trong một miếng ăn (lệch Quyết định 21, ghi ở bảng `fact`). Câu q6 áp sang bát súp (ảnh bát phở), chữ khác ("one sense at a time"), nên vẫn là DOK 2. "it" là quả xoài (câu chính vừa đọc); bản VI gọi tên.
image.brief: Dùng lại hình `explore_join` ở bài `nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao`. Từ khoá tìm ảnh (EN): ripe yellow mango whole plain background
image.alt.en: A ripe yellow mango
image.alt.vi: Quả xoài chín vàng
examples.1.en: eyes see it is yellow
examples.1.vi: mắt thấy xoài vàng
examples.2.en: your nose smells it
examples.2.vi: mũi ngửi thấy mùi thơm
examples.3.en: your tongue tastes it is sweet
examples.3.vi: lưỡi nếm thấy vị ngọt
examples.4.en: hands feel its smooth skin
examples.4.vi: bàn tay sờ thấy vỏ nhẵn
> Bốn ví dụ (bắt buộc) là bốn giác quan cùng lúc, mỗi giác quan một việc riêng (từ SK-070 lô 2 gộp vào `fact` ô này). Ví dụ mũi chỉ nói "ngửi thấy mùi thơm", không nói mũi giúp nếm.

#### group explore_ask
label.en: Ask first
label.vi: Hỏi người lớn
color: nau_dat
sentence.en: Ask a grown-up before you taste.
sentence.vi: Em hỏi người lớn trước khi nếm.
fact.en: Some things look tasty but are not food.
fact.vi: Có thứ trông ngon nhưng không phải đồ ăn.
> [CẦN KIỂM] Nhiều đồ trong nhà (bi, xà phòng thơm, thuốc, viên giặt) trông giống kẹo, đồ ăn nhưng không ăn được. Nguồn (đã mở 26/11): Poison Control (National Capital Poison Center), "Is it a pill or candy?", https://www.poison.org/articles/is-it-a-pill-or-candy ("Many medicines look like something good to eat or drink." · "A child can't tell these apart."); Oregon Poison Center (OHSU), "Household Products", https://www.ohsu.edu/oregon-poison-center/household-products (viên giặt có "candy-like appearance"; đồ tẩy rửa "look like food and drinks commonly found in the home."). Câu là một sự thật (đồ trông như đồ ăn), làm lý do cho lời dặn ở câu chính, không lặp lời dặn. SK-111 giữ cờ: dòng an toàn (ngộ độc); nguồn đỡ đúng câu, chờ người kiểm.
> Lý do của lời dặn ở câu chính (luật 5, Quyết định 22), trước khớp hai món bẫy kệ Chơi (bi thuỷ tinh, xà phòng trông như kẹo; bỏ từ SK-071 bước 2, ý nay chỉ ở ô này). Không nhắc thuốc, hoá chất trong chữ bé nghe. Khác `fact` ô Taste bài 4 ("Ask a grown-up, because some things are unsafe."). Luật 7: ảnh sạp hoa quả, không thấy đồ giả.
image.brief: Dùng lại hình `q5` ở bài `nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao`. Từ khoá tìm ảnh (EN): Vietnam market fruit stall baskets
image.alt.en: A fruit stall at a market
image.alt.vi: Sạp hoa quả ở chợ
examples.1.en: taste only what grown-ups give
examples.1.vi: chỉ nếm thứ người lớn đưa cho em
examples.2.en: marbles and soap are not food
examples.2.vi: bi và xà phòng không phải đồ ăn
examples.3.en: a grown-up washes the fruit first
examples.3.vi: người lớn rửa quả trước cho em
> Ví dụ hai báo trước món bẫy của kệ Chơi (món bẫy bỏ từ SK-071 bước 2; từ SK-070 lô 2 không còn được đọc; `fact` ô này nói ý chung "trông ngon nhưng không phải đồ ăn"). Không nhắc thuốc, hoá chất, cây lạ, dị ứng; không bảo bé tự thử nếm ở nhà.
> [CẦN KIỂM] "Xà phòng" (Bắc) hay "xà bông" (Nam); phiên chính chốt giữ "xà phòng".

### new_words
id: a6e366f3-2083-44e1-b389-370c94594d08
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: taste, touch

## Chơi

> **Bài ráp hình lớn của chủ đề** (SK-081, content-editor 29/11 tối, nháp AI; kế hoạch `docs/explorer-device-plan.md` E1a; lộ trình ở `_topic.md`, khối 06, bậc 4, `capstone`). Xếp vào giỏ (`sort_into_groups`, chế độ từng giỏ một): ba giỏ là ba giác quan, cùng tên và cùng ảnh giỏ với bài bốn, "Hear" · "Nghe" (gà trống gáy, mưa trên mái nhà), "Smell" · "Ngửi" (hoa nhài, mùi khét), "Taste" · "Nếm" (xoài xanh, muối). Sáu thẻ, hai mỗi giỏ: bốn thẻ lấy từ bài bốn, năm (gà trống, mưa, hoa nhài: bài bốn; bánh mì cháy: bài năm), hai thẻ vị của chính bài này (xoài xanh, muối). Thẻ sai không vào giỏ; xếp hết sáu thẻ là xong.
> Ráp lại phần giác quan của chủ đề (bài bốn: năm giác quan; bài năm: nghe, ngửi để biết điều gì xảy ra; bài sáu: nếm). Ý chính một của bài này (lưỡi nếm vị) ở giỏ cuối; ý "nhiều giác quan cùng lúc" (ý chính ba) ở câu q6. Giống Chơi bài bốn ở ba giỏ và ba thẻ (gà trống, mưa, hoa nhài), có chủ ý: bài ráp hình lớn gọi lại hình của bài trước; phần mới là mùi khét (bài năm) và hai vị của bài này.
> *(Lịch sử, giỏ SK-071 bước 2, 29/11 sáng tới 29/11 tối: ba giỏ theo vị "Sweet" (xoài chín, nải chuối), "Sour" (xoài xanh), "Salty" (muối), bốn thẻ. Đổi sang ba giỏ bộ phận để thành bài ráp hình lớn. Bỏ thẻ xoài chín, nải chuối (ảnh "Dùng lại hình"; grep 29/11 tối không bài nào trỏ `tray_ripe_mango`, `tray_banana` của bài này). Giữ `tray_green_mango` (hình gốc, *Cây quanh em* bài bốn, năm và *Lớn lên* bài năm trỏ khoá này) và `tray_salt` (hình gốc). Ý ba vị ngọt, chua, mặn còn ở ô Học "Tastes", câu q1 (chua), q2 (đường không mặn), q4 (ngọt). Bỏ ba ảnh giỏ mía, chanh, cánh đồng muối khỏi Chơi.)*
> Thứ tự giỏ: "Hear" trước (tiếng gà gáy, tiếng mưa: bé nghĩ ra tiếng ngay khi nhìn ảnh), "Smell" thứ hai, "Taste" là giỏ cuối (phần của bài này). Thẻ bánh mì cháy là "mùi khét" (nhãn), không phải món để nếm.
> Ảnh giỏ là ba ảnh chụp giỏ của bài bốn (trống trường, bó sả, bát mì nước), khác mọi thẻ; không dùng hình vẽ tai, mũi, lưỡi để kệ chỉ có một loại hình (ảnh chụp). Bát mì nước cũng là hình câu q6 (hai chỗ trong bài).

### tray
id: f21a84a2-f66a-4a7e-8d46-9c3d48ce178f
type: sort_into_groups
version: 1
prompt.en: Put each one in its basket.
prompt.vi: Em xếp mỗi hình vào đúng giỏ nhé.
messages.start.en: Hear it, smell it, or taste it?
messages.start.vi: Em nghe, ngửi hay nếm thấy nó?
messages.done.en: Great! Your senses tell you so much.
messages.done.vi: Tuyệt! Các giác quan cho em biết thật nhiều điều.
> **E2 29/11 tối:** `messages.start.en` rút từ chín từ (đếm "Do you hear it, smell it, or taste it?" là chín, vượt trần tám) còn sáu từ, cùng dạng bài bốn; VI giữ. Cần `tts` `messages.start.en`. Ảnh giỏ cùng vật với thẻ (tester E1e mục 4, `tray_salty` cánh đồng muối với thẻ muối): **đã hết** từ khi E1a đổi Chơi sang ba giỏ giác quan; giỏ "Taste" là bát mì nước, thẻ là muối hột và xoài xanh.
> `prompt` sáu từ, `start` sáu từ, `done` bảy từ EN. Chữ mới **cần clip** EN và VI: `prompt`, `start`, `done`, ba nhãn giỏ (cùng chữ bài bốn, khoá khác thì sinh lại), bốn thẻ mới (nhãn và `feedback`).

#### group tray_hear
label.en: Hear
label.vi: Nghe
color: vang_hoe
image.brief: Dùng lại hình `explore_send` ở bài `nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao`. Từ khoá tìm ảnh (EN): Vietnamese school drum wooden stand
image.alt.en: A school drum
image.alt.vi: Chiếc trống trường

#### group tray_smell
label.en: Smell
label.vi: Ngửi
color: gi_dong
image.brief: Dùng lại hình `tray_smell` ở bài `co-the-cua-em/nam-giac-quan-cua-em`. Từ khoá tìm ảnh (EN): lemongrass stalks bundle
image.alt.en: Fresh lemongrass
image.alt.vi: Bó sả tươi

#### group tray_taste
label.en: Taste
label.vi: Nếm
color: cham
image.brief: Dùng lại hình `explore_taste` ở bài `nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao`. Từ khoá tìm ảnh (EN): pho bowl steaming Vietnamese noodle soup
image.alt.en: A bowl of noodle soup
image.alt.vi: Bát mì nước
> Ba tên giỏ đúng chữ giỏ bài bốn (một ý một nhãn). `alt` bát mì nước theo `alt` riêng của chủ đề (bỏ chữ "hot" · "nóng", như câu q6). SK-164 (11/12, version giữ 1): `alt` đổi từ "A bowl of pho" · "Bát phở" cho nhất quán G5 với q6; ảnh vẫn là `explore_taste`.

#### item tray_rooster
label.en: Rooster crowing
label.vi: Gà trống gáy
group: tray_hear
image.brief: Dùng lại hình `w1` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`. Từ khoá tìm ảnh (EN): rooster crowing farm yard
image.alt.en: A rooster crowing
image.alt.vi: Con gà trống đang gáy
feedback.en: Cock-a-doodle-doo! How do you know?
feedback.vi: Ò ó o! Em biết nhờ đâu?

#### item tray_jasmine
label.en: Jasmine
label.vi: Hoa nhài
group: tray_smell
image.brief: Dùng lại hình `w2` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`. Từ khoá tìm ảnh (EN): jasmine flowers white close up
image.alt.en: White jasmine flowers
image.alt.vi: Những bông hoa nhài trắng
feedback.en: Can you hear a flower? Try a sniff.
feedback.vi: Hoa có kêu không? Em thử hít hà xem.

#### item tray_salt
label.en: Salt
label.vi: Muối
group: tray_taste
image.brief: [ảnh] Một bát nhỏ đựng muối hạt to (muối hột) trắng, vài hạt rơi ra mặt bàn, chụp gần; không bao bì, không nhãn, không chữ. Từ khoá tìm ảnh (EN): coarse sea salt bowl
image.alt.en: Coarse salt
image.alt.vi: Muối hột
feedback.en: Think of a tiny pinch in soup.
feedback.vi: Em nghĩ tới một nhúm nhỏ cho vào canh.

#### item tray_rain
label.en: Rain on the roof
label.vi: Mưa trên mái nhà
group: tray_hear
image.brief: Dùng lại hình `tray_rain_roof` ở bài `nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao`. Từ khoá tìm ảnh (EN): rain on corrugated metal roof close up
image.alt.en: Rain on a roof
image.alt.vi: Mưa rơi trên mái nhà
feedback.en: Pitter-patter on the roof. How do you know?
feedback.vi: Lộp độp trên mái. Em biết nhờ đâu?

#### item tray_green_mango
label.en: Green mango
label.vi: Xoài xanh
group: tray_taste
image.brief: [ảnh] Một quả xoài xanh nguyên quả, vỏ xanh đậm, nền trơn; khác rõ màu xoài chín vàng `explore_join`; không tem, không chữ. Từ khoá tìm ảnh (EN): green mango whole unripe
image.alt.en: A green mango
image.alt.vi: Quả xoài xanh
feedback.en: Still green! Is it sweet or sour?
feedback.vi: Quả này còn xanh. Ngọt hay chua nhỉ?
> [CẦN KIỂM] Xoài xanh thường có vị chua.
> Hình gốc của cả chủ đề và của *Cây quanh em* bài bốn, năm, sáu, *Lớn lên* bài năm (trỏ `tray_green_mango` ở bài này): giữ là thẻ, khoá không đổi.

#### item tray_burnt
label.en: Burnt bread
label.vi: Bánh mì cháy
group: tray_smell
image.brief: Dùng lại hình `tray_burnt` ở bài `co-the-cua-em/nhin-ngui-va-nghe`. Từ khoá tìm ảnh (EN): burnt toast plate
image.alt.en: A burnt slice of bread
image.alt.vi: Lát bánh mì cháy đen
feedback.en: Something is burning! How do you know?
feedback.vi: Có gì đó bị cháy! Em biết nhờ đâu?
> `feedback` sáu tới tám từ EN, gợi điều bé cảm nhận (tiếng, mùi, vị), không chứa chữ của tên giỏ đúng ở EN lẫn VI ("hear", "nghe"; "smell", "ngửi"; "taste", "nếm"). Nhãn thẻ cũng không chứa tên giỏ: thẻ bánh mì cháy gọi "Burnt bread" · "Bánh mì cháy" (bài năm gọi "Burning smell" · "Mùi khét", có chữ "smell" của giỏ). Thẻ bé có thể chạm sai: hoa nhài, bánh mì cháy, xoài xanh, muối khi giỏ "Hear" mở; xoài xanh, muối khi giỏ "Smell" mở. Câu hoa nhài hỏi hoa có kêu không (không, nên không thuộc giỏ nghe) rồi gợi "hít hà".
> Ảnh bánh mì cháy là ảnh câu w1 (hai chỗ trong bài).

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format: `single_choice` (q1, q3, q4; ba lựa chọn), `true_false` (q2 Sai, q5 Đúng, q6 Sai). Không `order_sequence`: các ý của bài không có thứ tự tự nhiên.
> Hình câu `single_choice` là hàng rào tre trung tính. Câu nào cũng tự đủ nghĩa khi chỉ nghe. Mọi lựa chọn là ảnh chụp. Không câu nào rủ bé tự nếm hay sờ.

### q1
id: 87f0f3c4-9f4a-4810-8239-17ede5f3afe8
format: single_choice
version: 1
dok: 1
> dựa trên ô Tastes (câu chính "Lime tastes sour.")
prompt.en: Which one tastes sour?
prompt.vi: Thứ nào có vị chua?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of a fruit you squeeze into water.
hint.vi: Em nghĩ tới thứ quả vắt vào cốc nước nhé.
explanation_correct.en: Yes! Green mangoes taste sour, too.
explanation_correct.vi: Đúng rồi! Xoài xanh cũng có vị chua.
explanation_wrong.en: The answer is the lime. Limes taste sour.
explanation_wrong.vi: Đáp án là quả chanh. Chanh có vị chua.
> DOK 1: nhớ lại ví dụ "sour lime" của ô "Tastes" (và bài 4; từ SK-070 lô 2 không còn được đọc: ảnh ô "Tastes" là quả chanh cắt đôi, câu chính có "sour", kệ Chơi có quả chanh ở nhóm "Sour", từ SK-071 là ảnh giỏ "Sour"; app không đọc câu ví dụ từ vựng). Đường, bánh mì là hai món bé đã gặp ở bài 4, bài 5. Không có muối trong câu (bát đường và bát muối trông giống nhau).

#### option q1_lime
correct: true
label.en: lime
label.vi: quả chanh
image.brief: Dùng lại hình `q1` ở bài `nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao`. Từ khoá tìm ảnh (EN): lime cut in half wooden board
image.alt.en: A lime cut in half
image.alt.vi: Quả chanh cắt đôi

#### option q1_sugar
correct: false
feedback.en: Sugar tastes sweet on your tongue.
feedback.vi: Đường có vị ngọt trên lưỡi em.
label.en: sugar
label.vi: đường
image.brief: Dùng lại hình `tray_sugar` ở bài `co-the-cua-em/nam-giac-quan-cua-em`. Từ khoá tìm ảnh (EN): white sugar bowl spoon
image.alt.en: A bowl of sugar
image.alt.vi: Bát đường

#### option q1_bread
correct: false
feedback.en: Fresh bread is soft and smells yummy.
feedback.vi: Bánh mì mới nướng mềm và thơm.
label.en: fresh bread
label.vi: bánh mì mới nướng
image.brief: Dùng lại hình `explore_bread` ở bài `co-the-cua-em/nhin-ngui-va-nghe`. Từ khoá tìm ảnh (EN): Vietnamese baguette
image.alt.en: Fresh bread
image.alt.vi: Ổ bánh mì mới nướng

### q2
id: 0255139d-fe11-4a85-a276-914ac973ab50
format: true_false
version: 1
dok: 1
> dựa trên ô Tastes (câu chính "Sugar tastes sweet.")
prompt.en: Sugar tastes salty.
prompt.vi: Đường có vị mặn.
image.brief: Dùng lại hình `tray_sugar` ở bài `co-the-cua-em/nam-giac-quan-cua-em`. Từ khoá tìm ảnh (EN): white sugar bowl spoon
image.alt.en: A bowl of sugar
image.alt.vi: Bát đường
answer: false
hint.en: Think of sugar in lime juice.
hint.vi: Em nghĩ tới đường pha trong nước chanh nhé.
explanation_correct.en: Sugar tastes sweet, not salty.
explanation_correct.vi: Đường có vị ngọt, không mặn.
explanation_wrong.en: This is false. Sugar tastes sweet.
explanation_wrong.vi: Câu này sai. Đường có vị ngọt.
feedback_true.en: Salt is the one that tastes salty.
feedback_true.vi: Muối mới là thứ có vị mặn.
> DOK 1: nhớ lại "sweet sugar" (ô Taste bài 4) và "salty salt" (ô Tastes); từ SK-070 lô 2 hai ví dụ này không còn được đọc: đường ngọt là hiểu biết đời thường, gợi ý (nước chanh đường) dẫn bé, giải thích dạy lại. `explanation_correct` đứng một mình cho thẻ "Ý sai → Ý đúng": "Sugar tastes salty." → "Sugar tastes sweet, not salty.".

### q3
id: 164e11e7-a56a-42c5-919c-e0c2db2bfbd3
format: single_choice
version: 1
dok: 1
> dựa trên ô Touch (câu chính "Your skin feels soft, hard, prickly or cold.", ảnh quả mít)
prompt.en: Which one feels prickly when you touch it?
prompt.vi: Thứ nào sờ vào thấy sần sùi, có gai?
> **E2 29/11 tối (SK-082 danh sách Quiz Explorer, #6 6·q3):** giữ ý 6.2, SC, DOK 1, ba lựa chọn và đáp án; `prompt.en` thêm từ `core` "touch" (trước "Which one feels prickly?"). Tám từ EN; VI đã có "sờ vào", giữ. Cần `tts` lại `prompt.en` (id giữ).
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for little bumps all over.
hint.vi: Em tìm thứ có nhiều mấu nhỏ khắp vỏ nhé.
explanation_correct.en: Yes! Inside, a jackfruit is soft and sweet.
explanation_correct.vi: Đúng rồi! Bên trong, múi mít mềm và ngọt.
explanation_wrong.en: The answer is the jackfruit. Its skin is prickly.
explanation_wrong.vi: Đáp án là quả mít. Vỏ mít sần sùi, có gai.
> DOK 1: nhớ lại câu chính và ví dụ "a prickly jackfruit" của ô "Touch" (từ SK-070 lô 2 ví dụ không còn được đọc; câu chính có "prickly", ảnh ô là quả mít). Ba thứ khác nhau rõ bằng mắt (gối trắng mềm, đá viên trong suốt, mít xanh vàng đầy gai). Đá viên là ảnh mới nhưng là lựa chọn sai; mít bé đã thấy ở ô Học.

#### option q3_pillow
correct: false
feedback.en: A pillow feels soft and fluffy.
feedback.vi: Cái gối sờ vào thấy mềm và êm.
label.en: pillow
label.vi: cái gối
image.brief: Dùng lại hình `q5_pillow` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`. Từ khoá tìm ảnh (EN): white pillow plain background
image.alt.en: A pillow
image.alt.vi: Cái gối

#### option q3_jackfruit
correct: true
label.en: jackfruit
label.vi: quả mít
image.brief: Dùng lại hình `explore_feel`. Từ khoá tìm ảnh (EN): jackfruit whole close up
image.alt.en: A jackfruit
image.alt.vi: Quả mít

#### option q3_ice
correct: false
feedback.en: Ice cubes feel cold and smooth.
feedback.vi: Đá viên sờ vào thấy lạnh và trơn.
label.en: ice cubes
label.vi: đá viên
image.brief: [ảnh] Mấy viên đá lạnh trong suốt trong bát hay trên đĩa, chụp gần, nền trơn; không đồ uống có nhãn, không chữ; ảnh ngang có khoảng trống (thẻ ba lựa chọn năm hai). Từ khoá tìm ảnh (EN): ice cubes close up
image.alt.en: Ice cubes
image.alt.vi: Đá viên

### q4
id: fa11ccce-903f-4b90-b790-a9ccc6c5cb7c
format: single_choice
version: 1
dok: 2
> dựa trên ô Tastes (câu chính "Sugar tastes sweet.")
prompt.en: Which one tastes sweet, like sugar?
prompt.vi: Thứ nào có vị ngọt, giống đường?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of ripe fruit from the market.
hint.vi: Em nghĩ tới quả chín mua ở chợ nhé.
explanation_correct.en: Yes! Ripe bananas are sweet, like ripe mangoes.
explanation_correct.vi: Đúng rồi! Chuối chín ngọt, giống xoài chín.
explanation_wrong.en: The answer is the bananas. Ripe bananas taste sweet.
explanation_wrong.vi: Đáp án là nải chuối. Chuối chín có vị ngọt.
> DOK 2: chuối không có trong ô Học (chỉ có ở kệ Chơi, nhóm Sweet; từ SK-071 là thẻ giỏ "Sweet", nên câu gần nhớ lại hơn, như khay cũ); bé xếp ba thứ theo vị và chọn vị giống đường. Mướp đắng và chanh là hai vị khác bé vừa học (đắng, chua).
> Đáp án (nải chuối) là ảnh dùng lại, mướp đắng là ảnh mới: đáp án không là ảnh mới duy nhất.

#### option q4_bitter_melon
correct: false
feedback.en: A bitter melon has a bitter taste.
feedback.vi: Mướp đắng có vị đắng.
label.en: bitter melon
label.vi: mướp đắng
image.brief: [ảnh] Một quả mướp đắng xanh nguyên quả, vỏ sần, nằm trên nền trơn, ảnh ngang; không nhãn, không chữ; có khoảng trống hai bên (thẻ ba lựa chọn năm hai và thẻ từ hai một). Từ khoá tìm ảnh (EN): bitter melon whole
image.alt.en: A bitter melon
image.alt.vi: Quả mướp đắng
> Hình gốc của cả chủ đề (từ `bitter` dùng lại).

#### option q4_lime
correct: false
feedback.en: A lime makes your mouth feel sour.
feedback.vi: Quả chanh làm miệng em thấy chua.
label.en: lime
label.vi: quả chanh
image.brief: Dùng lại hình `q1` ở bài `nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao`. Từ khoá tìm ảnh (EN): lime cut in half wooden board
image.alt.en: A lime cut in half
image.alt.vi: Quả chanh cắt đôi

#### option q4_banana
correct: true
label.en: bananas
label.vi: nải chuối
image.brief: Dùng lại hình `q4_banana` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): bunch ripe bananas wooden table
image.alt.en: A bunch of bananas
image.alt.vi: Nải chuối chín

### q5
id: 6b8a48c5-ec0f-4795-b5b2-7e5abeb78928
format: true_false
version: 1
dok: 2
> ôn bài nam-giac-quan-cua-em, ô Touch (da khắp cơ thể); ô Touch của bài này (câu chính, "cold")
prompt.en: Your feet can feel cold, wet grass.
prompt.vi: Bàn chân em cảm nhận được cỏ ướt và lạnh.
image.brief: Dùng lại hình `explore_touch` ở bài `co-the-cua-em/nam-giac-quan-cua-em`. Từ khoá tìm ảnh (EN): child bare feet grass
image.alt.en: Bare feet on the grass
image.alt.vi: Đôi bàn chân trần trên bãi cỏ
answer: true
hint.en: Think about walking outside after the rain.
hint.vi: Em nghĩ tới lúc đi ra sân sau cơn mưa nhé.
explanation_correct.en: Yes! Skin all over your body can feel.
explanation_correct.vi: Đúng rồi! Da khắp cơ thể em đều cảm nhận được.
explanation_wrong.en: This is true. Wet grass feels cold on bare feet.
explanation_wrong.vi: Câu này đúng. Bàn chân trần thấy cỏ ướt mát lạnh.
feedback_false.en: Skin on your feet can feel, too.
feedback_false.vi: Da ở bàn chân em cũng cảm nhận được.
> DOK 2: áp ý "da khắp cơ thể cảm nhận được" của bài 4 vào tình huống mới (cỏ ướt sau mưa). Ôn ý `touch_only_hands`, không gắn key (key đã gắn ở bài 4 câu q6). Ô "Touch" bài này dạy "cold"; "wet" là từ Movers.

### q6
id: 89913d66-f1fe-46da-a217-13bf0a7562ca
format: true_false
version: 1
dok: 2
misconception: one_sense_at_a_time
> dựa trên ô Many senses (câu chính và `fact` "You see, smell, taste and feel it.")
prompt.en: You use one sense at a time.
prompt.vi: Mỗi lúc em chỉ dùng được một giác quan.
image.brief: Dùng lại hình `explore_taste` ở bài `nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao`. Từ khoá tìm ảnh (EN): pho bowl steaming Vietnamese noodle soup
image.alt.en: A bowl of noodle soup
image.alt.vi: Bát mì nước
answer: false
hint.en: Think about lunch with your family.
hint.vi: Em nghĩ tới bữa cơm cùng cả nhà nhé.
explanation_correct.en: Eating soup, you see, smell and taste it.
explanation_correct.vi: Khi ăn bát mì nước, em vừa nhìn, vừa ngửi, vừa nếm.
explanation_wrong.en: This is false. You use many senses at once.
explanation_wrong.vi: Câu này sai. Em dùng nhiều giác quan cùng một lúc.
feedback_true.en: Your nose smells the soup as you eat.
feedback_true.vi: Mũi em ngửi được mùi của bát mì nước khi em ăn.
> `alt` riêng của chủ đề (bảng "alt riêng" ở `_topic.md`): bỏ chữ "hot" · "nóng" của `alt` gốc (quy ước không nhấn đồ nóng). Từ khoá chép đúng truy vấn đầu của hình gốc.
> SK-164 (11/12, version giữ 1; G5): chữ bé nghe đổi từ "phở" sang "súp": hint q1 "Think of a fruit you squeeze on pho." · "…vắt vào bát phở nhé." → "…into water." · "…vắt vào cốc nước nhé."; `explanation_correct` "Eating pho, …" → "Eating soup, …" · "Khi ăn bát súp, …"; `feedback_true` "…the pho…" → "…the soup…" · "…mùi món súp…". Ảnh vẫn là bát phở (một bát súp mì); ô Many senses (xoài) đứng cạnh nên G5 đạt. `alt` q6 đổi "A bowl of pho" · "Bát phở" → "A bowl of noodle soup" · "Bát mì nước" (→ designer: sửa `alt` q6 trong JSON `nem-va-so.json`, giỏ Taste `:284` cùng ảnh sẽ sửa sau khi pm chốt; `alt` chỉ là nhãn VoiceOver). Câu vẫn DOK 2 (áp ô Many senses sang món khác); K10: `> dựa trên ô Many senses`; K12: hint q1 không nói tên đáp án.
> Câu misconception (`one_sense_at_a_time`), bằng hình, DOK 2: bé còn nghĩ "mỗi lúc một giác quan" sẽ chạm Đúng. Bé áp ô "Many senses" (ăn xoài) vào một món mới (bát mì nước, câu nói "súp"). Câu chỉ kiểm một việc: một lúc có dùng được nhiều giác quan không.
> Hình là bát mì nước (đúng vật bé ăn), không có người, không đẩy về phía nào. Gợi ý là cảnh quen (bữa cơm cả nhà), không trỏ tới ô Học. Phản hồi nói mũi ngửi thấy mùi khi ăn, không nói mũi giúp nếm.
> `explanation_correct` đứng một mình cho thẻ "Ý sai → Ý đúng": "You use one sense at a time." → "Eating soup, you see, smell and taste it.".

## Từ vựng

### taste
id: baf70991-b65c-47d1-a7fc-ace61f6a3d76
tier: core
term.en: taste
term.vi: vị, nếm
example.en: Ripe mangoes have a sweet taste.
example.vi: Xoài chín có vị ngọt.
image.brief: Dùng lại hình `explore_join` ở bài `nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao`. Từ khoá tìm ảnh (EN): ripe yellow mango whole plain background
image.alt.en: A ripe yellow mango
image.alt.vi: Quả xoài chín vàng

### touch
id: 92e4e065-d626-444d-b7bb-c07437c05f7e
tier: core
term.en: touch
term.vi: sờ
example.en: A pillow is soft to touch.
example.vi: Cái gối sờ vào thấy mềm.
image.brief: Dùng lại hình `q5_pillow` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`. Từ khoá tìm ảnh (EN): white pillow plain background
image.alt.en: A pillow
image.alt.vi: Cái gối

### sour
id: 8cfc1654-3e32-4434-bed2-a67e45550124
tier: extra
term.en: sour
term.vi: chua
example.en: A lime tastes sour.
example.vi: Quả chanh có vị chua.
image.brief: Dùng lại hình `q1` ở bài `nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao`. Từ khoá tìm ảnh (EN): lime cut in half wooden board
image.alt.en: A lime cut in half
image.alt.vi: Quả chanh cắt đôi

### bitter
id: b72e723c-8711-4c44-baa5-4a614b097d9c
tier: extra
term.en: bitter
term.vi: đắng
example.en: Bitter melon has a bitter taste.
example.vi: Mướp đắng có vị đắng.
image.brief: Dùng lại hình `q4_bitter_melon`. Từ khoá tìm ảnh (EN): bitter melon whole
image.alt.en: A bitter melon
image.alt.vi: Quả mướp đắng

### prickly
id: 66c9e9a0-c85f-4e54-a836-eda29af9fbb6
tier: extra
term.en: prickly
term.vi: có gai
example.en: A jackfruit has prickly skin.
example.vi: Quả mít có vỏ sần sùi gai.
image.brief: Dùng lại hình `explore_feel`. Từ khoá tìm ảnh (EN): jackfruit whole close up
image.alt.en: A jackfruit
image.alt.vi: Quả mít

## Thưởng

### skin_card
id: 269030da-46a0-4a4f-8fc5-057bea1f6660
set: body
rarity: rare
name.en: Skin
name.vi: Làn da
tag.en: Feels all over you
tag.vi: Cảm nhận khắp cơ thể
fact.en: Your skin covers you from head to toe.
fact.vi: Da bao phủ em từ đầu đến chân.
> Tester 17/11 mục N5: bỏ câu "da là bộ phận lớn nhất" (chỉ đúng với nghĩa "organ", chữ cấm của chủ đề). Câu mới dùng lại cụm "head to toe" · "từ đầu đến chân" của bài 2 câu q4, khớp hình đôi bàn chân trần.
image.brief: Dùng lại hình `explore_touch` ở bài `co-the-cua-em/nam-giac-quan-cua-em`. Từ khoá tìm ảnh (EN): child bare feet grass
image.alt.en: Bare feet on the grass
image.alt.vi: Đôi bàn chân trần trên bãi cỏ
> Bộ `set: body`; thẻ Skin chưa có. Thẻ hiếm cuối chủ đề.

## Ghi chú cho hoạ sĩ

- **Ảnh mới (sáu):** `explore_feel` (quả mít nguyên quả, rõ gai; không bổ, không dao), `q4_bitter_melon` (mướp đắng nguyên quả, ảnh ngang), `q3_ice` (đá viên trong bát hay trên đĩa), `tray_green_mango` (xoài xanh nguyên quả, khác rõ màu xoài chín), `tray_salt` (bát muối hột trắng), `tray_soap` (bánh xà phòng không chữ khắc, không nhãn hiệu). `explore_feel` và `q4_bitter_melon` là hình gốc của cả chủ đề: giữ đúng key.
- **Hình vẽ mới:** không có.
- **Hình dùng lại:**
  - Trong chủ đề: `tray_burnt`, `explore_bread` ở bài `co-the-cua-em/nhin-ngui-va-nghe` (w1, q1); `tray_sugar`, `explore_touch` ở bài `co-the-cua-em/nam-giac-quan-cua-em` (q1, q2, q5, thẻ).
  - *Não bộ và giác quan* bài 3 `giac-quan-gui-tin-ve-nao`: `q1` chanh (ô Tastes, kệ, q1, q4, từ `sour`), `explore_join` xoài chín (ô Many senses, kệ, từ `taste`), `q5` sạp hoa quả (ô Ask first), `explore_taste` bát mì nước (q6, giỏ Taste, `alt` riêng).
  - *Não bộ và giác quan* bài 1 `nao-dieu-khien-co-the`: `q5_pillow` (q3, từ `touch`).
  - *Hô hấp* `tho-khi-chay-nhay/heart`, `duong-di-cua-khong-khi/stomach` (w2, hình vẽ).
  - *Gọi tên và nhóm động vật* bài 1: `w1` hàng rào tre (hình câu w2, q1, q3, q4), `q4_banana` nải chuối (kệ, q4).
  - *Sinh vật sống ở đâu?*: `tray_marble` bi thuỷ tinh (kệ).
  - *Chuỗi thức ăn* bài 1: `explore_fed` (w3).
- **Crop riêng:** `explore_feel` ở khung vuông, thẻ năm hai (q3), thẻ từ hai một; `q4_bitter_melon` ở thẻ năm hai và thẻ từ hai một; `tray_sugar` ở thẻ năm hai (q1) và khung bốn ba (q2); `explore_touch` ở khung bốn ba (q5) và sticker vuông (thẻ); `explore_taste` bát mì nước ở khung bốn ba (q6). Hình vẽ `tray_heart`, `tray_stomach` ở thẻ hai lựa chọn mười bảy mười: đệm nền kem hai bên.
- **Không đặt cạnh nhau:** bát đường và bát muối không cùng một câu hay một kệ (q1 có đường, kệ có muối, không câu nào có cả hai).
- **An toàn:** không đồ nóng đang dùng (bát mì nước là ảnh gốc, chỉ đổi `alt`; designer kiểm ảnh không có nồi sôi, bếp lửa); không dao cạnh quả mít.
- **Màu:** Học: Tastes `vang_hoe`, Touch `gi_dong`, Many senses `cham`, Ask first `nau_dat`. Chơi (giỏ, SK-071): Ngọt `vang_hoe`, Chua `gi_dong`, Mặn `cham`.
- **Chơi từ SK-081 (29/11 tối, bài ráp hình lớn), không ảnh mới:** ba giỏ "Hear" (trống trường `explore_send` của *Não bộ và giác quan* bài ba), "Smell" (bó sả `tray_smell` của bài bốn), "Taste" (bát mì nước `explore_taste`, cùng ảnh câu q6, `alt` riêng); sáu thẻ: gà trống gáy (`w1` *Não bộ* bài một), mưa trên mái (`tray_rain_roof`), hoa nhài (`w2` *Não bộ* bài một), bánh mì cháy (`tray_burnt` bài năm), xoài xanh (`tray_green_mango`, gốc), muối (`tray_salt`, gốc). Crop vuông. Designer: bỏ mục `tray.tray_sweet`, `tray.tray_sour`, `tray.tray_salty`, `tray.tray_ripe_mango`, `tray.tray_banana`; thêm `tray.tray_hear`, `tray.tray_smell`, `tray.tray_taste`, `tray.tray_rooster`, `tray.tray_jasmine`, `tray.tray_rain`, `tray.tray_burnt` (ảnh có sẵn, `same_as` như bài bốn, năm); giữ `tray.tray_green_mango`, `tray.tray_salt`. Bảng số chỗ dưới là trước 29/11 tối: `explore_join` nay hai chỗ (ô Học, từ `taste`), `q4_banana` một (q4), `q1` chanh bốn (ô Tastes, q1, q4, từ `sour`), `tray_burnt` hai (w1, thẻ), `explore_taste` hai (giỏ, q6).
- *(Lịch sử)* **Chơi từ SK-071 bước 2 (29/11, nháp AI):** ba giỏ. "Sweet" là bó mía tím (`q2` của `cay-quanh-em/rau-qua-ta-an-la-phan-nao-cua-cay`), "Sour" là quả chanh cắt đôi (`q1` của *Não bộ và giác quan* bài ba; thẻ cũ thành ảnh giỏ), "Salty" là cánh đồng muối (`salty` của `be-mat-trai-dat/cac-chau-luc-va-dai-duong`, Discoverer). Thẻ: xoài chín, nải chuối; xoài xanh; muối (bốn ảnh chụp). Bỏ thẻ bi thuỷ tinh, xà phòng (ảnh xà phòng nếu đã chọn thì để kho, không chỗ nào trỏ). Không cần ảnh mới. Mục chọn ảnh (designer): `tray.tray_lime` → `tray.tray_sour` (cùng ảnh, crop vuông); thêm `tray.tray_sweet` (`same_as` `q2` của bài mía), `tray.tray_salty` (`same_as` `salty` của bài Discoverer; nếu `same_as` không sang được nhóm tuổi khác thì chép mục), crop vuông; bỏ `tray.tray_marbles`, `tray.tray_soap` nếu không còn chỗ trỏ. Ảnh giỏ "Salty" phải thấy rõ đống muối trắng, không thấy mặt người.
- **Không đặt cạnh nhau (SK-071):** bát đường không làm ảnh giỏ "Sweet" vì thẻ muối hột trông giống.
- **Số chỗ dùng mỗi ảnh (luật 7, sau SK-071; chốt sau `images check`):** `explore_join` (ô Many senses, thẻ, từ `taste`) ba; `q4_banana` (thẻ, q4) hai; `tray_green_mango`, `tray_salt`, mía, cánh đồng muối mỗi ảnh một; `q1` chanh (ô Tastes, giỏ, q1, q4, từ `sour`) năm, có từ trước, thẻ thành ảnh giỏ nên không tăng (SK-077).

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (taste, touch). Chơi `sort_into_groups` (SK-081, 29/11 tối, bài ráp hình lớn, từng giỏ một): ba giỏ (`tray_hear`, `tray_smell`, `tray_taste`, theo thứ tự mở), sáu thẻ (hai, hai, hai), không món bẫy; `thinking_tool: cluster` ở frontmatter. Khởi động `true_false` (w1 Đúng, w3 Đúng), `single_choice` (w2, hai lựa chọn). Quiz `single_choice` (q1, q3, q4; ba lựa chọn), `true_false` (q2 Sai, q5 Đúng, q6 Sai). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`one_sense_at_a_time`). Không có `labels` ở câu `true_false`.
- **Thứ tự trong file** (app xáo, SK-047): w2 đáp án chỗ một, q1 chỗ một, q3 chỗ hai, q4 chỗ ba.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** giỏ "Hear" mở trước. Chạm Hoa nhài → thẻ lắc, về kệ, đọc "Can you hear a flower? Try a sniff.". Chạm Gà trống gáy, Mưa trên mái nhà → giỏ đóng, giỏ "Smell" mở. Chạm Muối → về kệ, đọc "Think of a tiny pinch in soup.". Chạm Hoa nhài, Bánh mì cháy → giỏ "Taste" mở. Chạm Xoài xanh, Muối → `messages.done` "Great! Your senses tell you so much.", mũi tên sang Quiz.
- **Khởi động trỏ bài khác:** w1 → `co-the-cua-em/nhin-ngui-va-nghe`, w2 → `co-the-cua-em/bo-phan-ben-trong-co-the` (bài 3 do biên tập viên khác viết song song), w3 → `chuoi-thuc-an/con-vat-kiem-an-the-nao` (đã có id). Chạy `ids` cho bài 1 đến 5 trước bài này.
- **Từ EN có thể ngoài Starters/Movers:** sense, senses, tongue, skin, sour, salty, bitter, bitter melon, prickly, jackfruit, pebble, pillow, fluffy, squeeze, bumps, grown-up, burnt, stomach, tummy, chest, marbles, soap, lime. Nghe thử giọng EN đọc "bitter melon", "jackfruit", "prickly"; VI "mướp đắng", "sần sùi", "mùi khét".
