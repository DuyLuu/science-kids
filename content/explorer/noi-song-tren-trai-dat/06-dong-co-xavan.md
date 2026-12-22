---
id: f64fffc7-207f-4f54-9f01-c3fd5c3a51e1
topic: noi-song-tren-trai-dat
slug: dong-co-xavan
order: 6
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Savannas
vi: Đồng cỏ xavan
> Giữ đúng tên ở `content/syllabus.json` (key `new-habitats-around-the-world`, bài số sáu).

## Mục tiêu
en: I can say what a savanna is like.
vi: Em nói được đồng cỏ xavan như thế nào.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Lô E2 (SK-162), dựng lại 10/12/2026: bỏ thuật ngữ `herd` (đổi "group"), bỏ thẻ voi khỏi Chơi (voi ăn cả lá lẫn cỏ), `fact` ô Dry season và Giraffe viết lại cho câu Quiz. Ticket gốc SK-048.
> Không có lesson Oak KS1 nào cho xavan (`_topic.md` mục Nguồn). Ý chính, loài, ảnh theo `docs/explorer-habitats-proposal.md` mục 4 bài 6 và mục 7: bỏ cặp ảnh mùa mưa, mùa khô và ảnh vũng nước; không câu hỏi nào dựa vào ảnh mùa.
> Bài core: nơi nóng, khô theo mùa, đứng giữa rừng mưa (bài 3) và sa mạc (bài 7). Sửa `lions_live_in_jungle` ở `fact` ô Học "Savanna" (từ SK-070, 25/11; trước là ví dụ ba, nay app không đọc `examples`), nhóm "Eats meat" ở phần Chơi, giải thích đúng câu q5 và câu q6 (gắn key).

## Ý chính
1.en: A savanna is hot, with tall grass.
1.vi: Đồng cỏ xavan nóng và có cỏ cao.
2.en: It has a rainy and a dry season.
2.vi: Ở đó có mùa mưa và mùa khô.
3.en: Big groups walk far to find water.
3.vi: Những đàn thú lớn đi rất xa để tìm nước.
> K1–K16 (SK-162, 10/12): K1 ô đầu cảnh cỏ cao, cây thưa, K3 nói dấu hiệu ngay trong câu chính; K2 mỗi ô một ý; K4 không có ý bé không thấy; K5 mạch kể nơi, mùa, đàn đi xa, ô cuối ăn lá; K6 câu ≤ 8 từ; K8, K9 ý chính ghép câu chính ô; K10 mọi câu có dòng dựa trên; K11 không phủ định; K12 hint không "?"; K13 một lý do; K14 = 2 (savanna, dry season; `herd` đổi "group"); K15 `fact` một ý; K16 không số. Bỏ `herd`, bỏ thẻ voi.
> Lệch `_topic.md`: ý một bản VI ở `_topic.md` là "Đồng cỏ xavan nóng, cỏ cao, ít cây.", nói thêm "ít cây" mà bản EN không có (Lỗi hay gặp số bảy). Bản EN thêm "and few trees" thì thành mười từ, nên giữ EN và bỏ "ít cây" ở VI. Ý "ít cây" dạy ở câu chính ô "Savanna" (cũng là chữ câu q2). Đề nghị phiên chính sửa dòng ý chính bài 6 ở `_topic.md`.
> Từ cụ thể tới trừu tượng: cảnh nhìn thấy (cỏ cao, nóng), rồi thay đổi theo mùa (mùa mưa, mùa khô, chỉ giới thiệu; mùa dạy ở chủ đề Explorer số năm *Thời tiết và các mùa*, đứng ngay sau), rồi điều con vật làm vì nơi đó khô (đàn thú đi xa tìm nước).
> [CẦN KIỂM] Xavan châu Phi có mùa mưa và mùa khô; đàn linh dương đầu bò, ngựa vằn đi theo mưa để tìm cỏ và nước.

## Khởi động

> Hai câu `true_false`, cả hai đáp án Sai (đúng bảng Khởi động ở `_topic.md`). w1 ôn bài ngay trước (bài 5, rạn san hô ấm và sáng). w2 ôn *Gọi tên và nhóm động vật* bài sáu (mốc dài: cá sấu ăn thịt), chuẩn bị cho phần Chơi nhóm theo thức ăn (ăn cỏ, ăn lá, ăn thịt).

### w1
id: 21638a2c-8945-471d-b726-9dd63c9263e4
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: noi-song-tren-trai-dat/bien-va-dai-duong
prompt.en: Coral reefs are cold and dark.
prompt.vi: Rạn san hô lạnh và tối.
image.brief: Dùng lại hình `q4` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): coral reef underwater fish NOAA
image.alt.en: A coral reef under the sea
image.alt.vi: Rạn san hô dưới biển
answer: false
hint.en: Look at the colours in the water.
hint.vi: Em nhìn màu sắc dưới nước nhé.
explanation_correct.en: Coral reefs are warm and full of fish.
explanation_correct.vi: Rạn san hô ấm và có rất nhiều cá.
explanation_wrong.en: This is false. Coral reefs are warm and bright.
explanation_wrong.vi: Câu này sai. Rạn san hô ấm và sáng sủa.
feedback_true.en: The deep sea is cold and dark.
feedback_true.vi: Biển sâu mới lạnh và tối.
> Câu nói đặc điểm của biển sâu gán cho rạn san hô (đúng ý `sea_same_everywhere` của bài 5). Ảnh rạn san hô nhiều màu, nước trong là bằng chứng cho phía đúng, không đẩy bé về phía sai. Gợi ý trỏ tới màu sắc nhìn thấy trong ảnh.
> `explanation_correct` đứng một mình được (thẻ "Ý sai → Ý đúng" ở Tổng kết), dùng lại đúng chữ "warm and full of fish" bé đã nghe ở bài 5.
> ôn bài bien-va-dai-duong, ô Coral reef (câu chính "Coral reefs are warm and full of fish.")

### w2
id: 19a25e55-8851-47df-a112-be93898e89b8
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/con-vat-an-gi
prompt.en: A crocodile eats grass and leaves.
prompt.vi: Cá sấu ăn cỏ và lá cây.
image.brief: Dùng lại hình `tray_croc` ở bài `noi-song-tren-trai-dat/bac-cuc`. Từ khoá tìm ảnh (EN): Crocodylus siamensis
image.alt.en: A crocodile on a riverbank
image.alt.vi: Con cá sấu trên bờ sông
answer: false
hint.en: Look at the crocodile's long, strong jaws.
hint.vi: Em nhìn cái hàm dài và khoẻ của cá sấu nhé.
explanation_correct.en: Crocodiles eat meat, like fish.
explanation_correct.vi: Cá sấu ăn thịt, ví dụ như cá.
explanation_wrong.en: This is false. A crocodile eats meat.
explanation_wrong.vi: Câu này sai. Cá sấu ăn thịt.
feedback_true.en: A crocodile catches fish in the river.
feedback_true.vi: Cá sấu bắt cá dưới sông.
> Câu mới, không chép câu cũ của bài đó. Ôn ba nhóm "ăn thực vật, ăn thịt" của *Gọi tên và nhóm động vật* bài sáu (trước là ví dụ "a crocodile eats fish"; từ SK-070 lô 1, 25/11, là `fact` ô "Meat-eaters" "Crocodiles and egrets both like to eat fish."), để bé vào phần Chơi hôm nay với ý "con vật ăn gì". Gợi ý trỏ tới cái hàm dài, khoẻ nhìn thấy trong ảnh (dấu hiệu con vật bắt mồi), không nói thẳng "ăn thịt".
> "Bắt", không "giết" (mục An toàn).
> ôn bài con-vat-an-gi, ô Meat-eaters (`fact` "Crocodiles and egrets both like to eat fish.")
> Sửa 16/11 theo ảnh mới (designer đổi ảnh cá sấu cả chủ đề sang `tray_croc` bài 1, cá sấu Xiêm non miệng khép, không thấy răng): `hint` cũ "Look at the crocodile's sharp teeth." · "Em nhìn hàm răng nhọn của cá sấu nhé." bảo bé nhìn thứ không có trong ảnh. Câu mới trỏ tới cái hàm dài vẫn thấy rõ; không lặp ý `feedback_true` (bắt cá dưới sông).

## Học
> Câu hỏi trục: What is a savanna like? · Đồng cỏ xavan như thế nào?

> Bốn ô, từ cảnh tới con vật: nơi sống (cỏ cao, ít cây, nóng), mùa khô (một ô nói cả hai mùa bằng lời, chỉ có ảnh mùa khô), đàn thú đi xa tìm nước, hươu cao cổ (con vật ăn lá cây cao, chuẩn bị câu q4).
> Ô "Savanna" mang ý sửa misconception: `fact` "Lions here sleep most of the day." (từ SK-070; trước là ví dụ ba "lions rest in the tall grass", nay app không đọc). Ảnh ô này không có sư tử (cảnh trống, là đáp án câu q5).
> SK-070 (25/11, nháp AI): mỗi ô có thêm `fact` ("Bé có biết?"); ô có `fact` thì app không đọc `examples` nữa. Ý quiz cần đã chuyển sang `fact`: sư tử sống ở đồng cỏ (câu q6, giải thích câu q5) ở ô "Savanna"; mùa mưa (ý chính hai; bài 7 câu q4) ở ô "Herd"; hươu cao cổ cao hơn voi (câu q4) ở ô "Giraffe". Bảng hệ quả ở SK-070.
> Không nói Việt Nam có xavan, không so mùa ở xavan với mùa ở miền Nam nước mình (`_topic.md` mục Đúng khoa học còn `[CẦN KIỂM]`; mùa ở Việt Nam dạy ở chủ đề Explorer số năm *Thời tiết và các mùa*, bài 4 của chủ đề đó có câu Khởi động ôn ô này bằng ý "mùa khô", không nói miền Nam giống xavan).

### explore
id: 6b987166-826d-426c-b6d3-d2bab270cb6f
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_savanna
label.en: Savanna
label.vi: Đồng cỏ xavan
color: vang_hoe
sentence.en: A savanna has tall grass and few trees.
sentence.vi: Đồng cỏ xavan có cỏ cao và ít cây.
fact.en: Lions here sleep most of the day.
fact.vi: Sư tử ở đây ngủ gần như cả ngày.
> K1, K3: `explore_savanna` cho thấy cỏ cao và cây thưa; câu chính nói đúng hai dấu hiệu đó, tên `savanna` đã ở nhãn ô cùng hình.
> Đã kiểm SK-111 (San Diego Zoo Wildlife Alliance; dòng ghi lại lời trang) Sư tử châu Phi sống ở xavan, đồng cỏ; phần lớn thời gian trong ngày là ngủ, nằm nghỉ. Nguồn (đã mở 25/11): San Diego Zoo Wildlife Alliance, "Lion", https://animals.sandiegozoo.org/animals/lion (trang nói sư tử dành phần lớn đời mình để ngủ và nằm nghỉ, tổng cộng tới khoảng hai mươi mốt giờ mỗi ngày; sống ở rừng thưa, đồng cỏ rậm).
> `fact` giữ ý "sư tử ở đồng cỏ" của ví dụ ba ("lions rest in the tall grass") cho câu q6 (`lions_live_in_jungle`) và giải thích câu q5 (SK-070 B4): chữ "here" · "ở đây" là đồng cỏ xavan của ô. Ảnh ô này không có sư tử; câu nói chung về sư tử ở xavan, không tả ảnh.
> VI sửa 25/11 theo tester (Nên sửa 1): bản trước "Sư tử sống ở đây và ngủ gần như suốt ngày." có thêm "sống ở đây" mà EN không có. Nay VI cùng nội dung với EN.
image.brief: [ảnh] Đồng cỏ xavan ở châu Phi chụp rộng, ảnh ngang, trời nắng: thảm cỏ cao trải tới chân trời, cây keo tán rộng và phẳng đứng thưa, đồi thấp phía xa, nhìn rõ là nhiều cỏ và rất ít cây; không có con vật, không có người, xe, đường, lều, khói, lửa hay chữ. Trang gốc phải ghi chụp ở châu Phi, vì ví dụ một của ô nói "ở châu Phi" (alt không có tên nơi). Phải khác hẳn ảnh ô Mùa khô: không cùng ảnh, không cùng góc. Từ khoá tìm ảnh (EN): savanna acacia tree; Masai Mara plains
image.alt.en: A wide plain with a few trees
image.alt.vi: Đồng bằng rộng có vài cây
examples.1.en: in Africa, very far away
examples.1.vi: ở châu Phi, rất xa
examples.2.en: warm all year long
examples.2.vi: trời ấm quanh năm
examples.3.en: lions rest in the tall grass
examples.3.vi: sư tử nằm nghỉ trong đám cỏ cao
> Hình gốc của cả chủ đề (bài 7 câu q4 dùng lại). `alt` không có chữ "grass", vì ảnh là đáp án câu q5 ("Which place is hot, with tall grass?").
> Ví dụ một thay bản đồ (Duy chốt câu 6 = a): nói vị trí bằng lời, như bài 1 nói "tận phía bắc". Ví dụ ba dạy sẵn ý đúng của `lions_live_in_jungle` trước câu q6.
> `brief` sửa 16/11 theo ảnh thật (designer): ảnh chụp ở Masai Mara (Kenya), một cây keo, đồi phía sau, nên bỏ tên Serengeti cả ở lời tả và ở truy vấn đầu (`savanna Serengeti acacia` thành `savanna acacia tree`; mọi chỗ dùng lại ở bài này, bài 7 và bảng từ khoá ở `_topic.md` chép theo). Ví dụ một "in Africa, very far away" vẫn đúng với ảnh; chữ bé nghe không nêu Serengeti nên không đổi. `alt` giữ.
> Ví dụ hai sửa 16/11 (tester n10): "hot all year long" · "trời nóng quanh năm" nói hơi mạnh (xavan Đông Phi ở cao, ban đêm mát); điều không đổi giữa hai mùa là trời ấm, nhiệt độ ít chênh. Ý chính một và câu q5 vẫn nói "hot" (ban ngày nóng), không mâu thuẫn.
> [CẦN KIỂM] Xavan châu Phi ấm quanh năm (nhiệt độ ít đổi giữa hai mùa, chủ yếu lượng mưa đổi; ban ngày nóng); sư tử châu Phi sống ở xavan, đồng cỏ, rừng thưa, hay nằm nghỉ trong cỏ, không sống trong rừng mưa nhiệt đới rậm.

#### group explore_dry
label.en: Dry season
label.vi: Mùa khô
color: nau_dat
sentence.en: In the dry season, the grass turns yellow.
sentence.vi: Vào mùa khô, cỏ chuyển sang màu vàng.
fact.en: Ponds dry up. Animals dig for water.
fact.vi: Ao hồ cạn nước. Con vật phải đào đất tìm nước.
> SK-162 (10/12): `fact` đổi để câu q4 ("Ponds dry up in the dry season") có dấu hiệu ở chữ bé nghe, và bỏ tên `elephant` (hình ô là cỏ vàng, không có voi). Ô 8 + 7 = 15 từ. Ý "voi đào giếng ở lòng sông cạn" đã kiểm SK-111 ở dòng trên vẫn đúng với câu chung "con vật đào tìm nước".
> Đã kiểm SK-111 (National Geographic, ElephantVoices; dòng ghi lại lời trang) Mùa khô, voi châu Phi đào lòng sông cạn đầy cát để lấy nước ngầm. Nguồn (đã mở 25/11): National Geographic, "African savanna elephant", https://www.nationalgeographic.com/animals/mammals/facts/african-savanna-elephant (trang nói mùa khô voi đào đất để lộ mạch nước ngầm) và ElephantVoices, "Dig water", https://www.elephantvoices.org/the-elephant-ethogram/dig-water (trang nói voi đào giếng để lấy nước dưới mặt lòng sông đầy cát).
> Ảnh cỏ vàng không có voi, không có lòng sông; câu nói một việc voi làm được trong mùa khô, không tả ảnh. Voi bé gặp ở kệ Chơi và câu q4.
image.brief: [ảnh] Đồng cỏ xavan châu Phi vào mùa khô: thảm cỏ khô màu vàng, cao, phủ kín phần gần, vài cây thưa ở xa, trời nắng; ảnh ngang chụp rộng; không có con vật, không có người, xe, khói, lửa, đất cháy đen hay chữ. Khác hẳn ảnh ô Đồng cỏ xavan: không cùng ảnh, không cùng góc. Không cần ảnh cặp mùa mưa (proposal mục 7 đã bỏ). Từ khoá tìm ảnh (EN): savanna dry season; dry grass savanna; dry savanna grassland
image.alt.en: Yellow grass in the dry season
image.alt.vi: Cỏ vàng mùa khô
examples.1.en: very little rain falls
examples.1.vi: trời rất ít mưa
examples.2.en: pools of water dry up
examples.2.vi: các vũng nước cạn dần
examples.3.en: in the rainy season, grass turns green
examples.3.vi: vào mùa mưa, cỏ lại xanh tươi
> Hình gốc (câu q2, từ `dry_season`). Ảnh cũng phải thấy cỏ cao và ít cây, vì câu q2 ("A savanna has tall grass and few trees.") dùng ảnh này và gợi ý câu đó bảo bé nhìn cỏ và cây.
> Mùa mưa chỉ nói bằng lời, không có ảnh (luật `_topic.md`: không câu hỏi nào dựa vào ảnh mùa). Trước SK-070 ý này ở ví dụ ba ô này; từ 25/11 app không đọc `examples`, mùa mưa bé nghe ở `fact` ô "Herd" ("They follow the rain to find green grass."). Câu chính ô "Herd" (đi xa tìm nước) thay cho ví dụ hai. Không nói cháy cỏ (mục An toàn: không cháy rừng).
> [CẦN KIỂM] Mùa khô ở xavan: cỏ khô vàng, các vũng nước cạn dần; mùa mưa cỏ mọc xanh lại.

#### group explore_herd
label.en: Big group
label.vi: Đàn lớn
color: cham
sentence.en: Wildebeest walk far to find water.
sentence.vi: Linh dương đầu bò đi rất xa để tìm nước.
fact.en: They follow the rain to find green grass.
fact.vi: Cả đàn đi theo những cơn mưa để tìm cỏ xanh.
> Đã kiểm SK-111 (NASA Earth Observatory; dòng ghi lại lời trang) Đàn linh dương đầu bò đi theo mưa tới nơi cỏ mới mọc xanh. Nguồn (đã mở 25/11): NASA Earth Observatory, "Circling the Serengeti", https://science.nasa.gov/earth/earth-observatory/circling-the-serengeti-145568/ (trang nói đàn linh dương đầu bò đi vòng quanh đồng bằng, theo những cơn mưa và đám cỏ xanh tốt mà mưa làm mọc lên).
> `fact` mang ý của ví dụ ba, vì ý chính hai (có mùa mưa) và bài 7 câu q4 (xavan đứng giữa sa mạc và rừng mưa, giải thích nói "rainy and dry seasons") cần chữ "mưa" ở bài này, mà ví dụ nói mùa mưa ở ô "Dry season" không còn được đọc (SK-070 B4).
image.brief: [ảnh] Một đàn linh dương đầu bò rất đông trên đồng cỏ xavan, ảnh ngang, thấy rõ rất nhiều con đứng, đi sát nhau; vài con ngựa vằn đi lẫn trong đàn cũng được; không có cảnh lội qua sông, không cá sấu, không sư tử, không con vật bị thương hay nằm chết, không có người, xe, khinh khí cầu hay chữ. Ảnh dùng ở khung vuông (Học; món Chơi cần một mục cắt vuông riêng thấy rõ vài con), thẻ ba lựa chọn rất ngang (câu q3) và thẻ hai lựa chọn ở bài 7. Từ khoá tìm ảnh (EN): wildebeest herd; Connochaetes taurinus; wildebeest migration
image.alt.en: Many wildebeest together
image.alt.vi: Rất nhiều linh dương đầu bò
examples.1.en: many wildebeest walk together
examples.1.vi: rất nhiều linh dương đầu bò đi cùng nhau
examples.2.en: zebras often walk with them
examples.2.vi: ngựa vằn thường đi cùng
examples.3.en: they follow the rain to green grass
examples.3.vi: cả đàn đi theo mưa, tới nơi cỏ xanh
> Hình gốc của cả chủ đề (bài 7 câu w1 dùng lại). Câu chính dạy sẵn chữ "walk far" cho câu q3 (dòng "Chữ cần dạy trước khi hỏi" ở `_topic.md`) và cho câu w1 bài 7.
> [CẦN KIỂM] Đàn linh dương đầu bò đi xa theo mưa để tìm cỏ và nước (vùng Serengeti, Masai Mara); ngựa vằn thường đi cùng đàn.
> `brief` sửa 16/11 theo ảnh thật (designer): đàn rất đông đứng sát nhau ở Maasai Mara mùa di cư, chụp gần hơn brief cũ, không thành hàng dài; bỏ "nối nhau thành hàng dài" và "chụp từ xa". `alt` giữ; câu chính và ví dụ nói chuyện đi xa của cả đàn, không tả dáng trong ảnh, nên không đổi.

#### group explore_giraffe
label.en: Giraffe
label.vi: Hươu cao cổ
color: gi_dong
sentence.en: Giraffes eat leaves from tall trees.
sentence.vi: Hươu cao cổ ăn lá trên những cây cao.
fact.en: A giraffe is the tallest animal on land.
fact.vi: Hươu cao cổ là con vật cao nhất trên cạn.
> SK-162 (10/12): `fact` đổi từ "taller than an elephant" (tên `elephant` không có hình ở ô; thẻ voi bỏ khỏi Chơi). Câu q4 cũ về chiều cao đã bỏ từ 29/11 nên không câu nào cần so với voi. Nguồn kiểm SK-111 ở dòng dưới nói thẳng "cao nhất trên cạn" (San Diego Zoo, National Geographic): hết cờ "nguồn đỡ một phần". Thẻ thưởng `giraffe_card` giữ `fact` về cái lưỡi nên không trùng.
> [CẦN KIỂM] Hươu cao cổ trưởng thành cao hơn voi châu Phi (đo tới đỉnh đầu). Nguồn (đã mở 25/11): National Geographic, "Giraffe", https://www.nationalgeographic.com/animals/mammals/facts/giraffe (trang nói hươu cao cổ là loài thú cao nhất thế giới) và San Diego Zoo Wildlife Alliance, "Giraffe", https://animals.sandiegozoo.org/animals/giraffe (trang nói hươu cao cổ là con vật cao nhất trên cạn). **Nguồn đỡ một phần:** không trang nào nói thẳng "cao hơn voi"; câu suy ra vì voi cũng là con vật trên cạn. Người duyệt chuyên môn xem; muốn câu so sánh trực tiếp thì cần thêm nguồn. SK-111 giữ cờ: nguồn đỡ một phần (không trang nào so trực tiếp với voi).
> `fact` mang ý của ví dụ hai, vì câu q4 (xếp ngựa vằn, voi, hươu cao cổ từ thấp tới cao) cần ý này (SK-070 B4). Từ 25/11 (tester Nên sửa 3) `fact` thẻ `giraffe_card` đổi sang ý khác (cái lưỡi), nên ô này và thẻ không còn gần trùng.
image.brief: Dùng lại hình `tray_africa` ở bài `be-mat-trai-dat/cac-chau-luc-va-dai-duong`. Từ khoá tìm ảnh (EN): savanna giraffe acacia
image.alt.en: A giraffe on wide grassland
image.alt.vi: Hươu cao cổ trên đồng cỏ rộng
examples.1.en: a very long neck
examples.1.vi: cái cổ rất dài
examples.2.en: even taller than an elephant
examples.2.vi: còn cao hơn cả con voi
examples.3.en: big brown spots all over
examples.3.vi: những đốm nâu to khắp mình
> Ảnh gốc ở vườn quốc gia Nairobi (châu Phi), chụp từ xa cạnh cây tán rộng (`_topic.md` mục Hình của chủ đề khác). Ví dụ hai chuẩn bị câu q4 (xếp từ thấp tới cao); từ SK-070 ý này bé nghe ở `fact` của ô. Thẻ thưởng (từ 25/11) nói cái lưỡi, không nói chiều cao.
> [CẦN KIỂM] Hươu cao cổ ăn lá cây cao (cây keo); cao hơn voi châu Phi (tính tới đỉnh đầu).

### new_words
id: af671947-7601-40cd-94b7-a8f189ed37e7
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: savanna, dry_season

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): ba giỏ theo thức ăn: "Eats leaves" · "Ăn lá cây" (hươu cao cổ), "Eats grass" · "Ăn cỏ" (ngựa vằn, linh dương đầu bò), "Eats meat" · "Ăn thịt" (sư tử). **Bốn thẻ** (SK-162 bỏ thẻ voi, ăn cả lá lẫn cỏ), đều là con vật xavan. Thẻ sai không vào giỏ; xếp hết bốn thẻ là xong. Các dòng ghi chú dưới có chỗ còn nhắc "hai thẻ giỏ lá" và voi: đọc theo dòng này.
> Theo luật ticket (mỗi nhóm `required` một giỏ). Giỏ nối ý chính một (cỏ cao: thức ăn của đàn thú) và ô Học "Giraffe" (ăn lá cây cao). Sư tử ở giỏ "Eats meat" cạnh ngựa vằn, hươu cao cổ: `done` nói cả ba sống ở đồng cỏ xavan (sửa `lions_live_in_jungle`). Nhóm `limit` "Not a savanna animal" không phải ý chính của bài, nên bỏ cả ba món bẫy (trâu, con lười, gấu trắng), không thành giỏ. Ý của bẫy cũ (con vật nơi khác không sống ở xavan) vẫn ở câu q1 (lựa chọn sai chim cánh cụt hoàng đế, con lười) và q6.
> Thứ tự giỏ: "Eats leaves" mở trước (hươu cao cổ cổ dài, dễ thấy nhất), rồi "Eats grass", "Eats meat" là giỏ cuối. Voi ăn cả lá lẫn cỏ (`[CẦN KIỂM]` dưới thẻ voi): giỏ lá mở trước nên voi vào giỏ lá trước khi giỏ cỏ mở, không có lần từ chối nào trái với ý có lý của bé.
> Ảnh giỏ không lấy ô Học: "Savanna", "Dry season" (cỏ) đã ba chỗ; "Herd" (linh dương đầu bò) và "Giraffe" là thẻ và đã bốn, năm chỗ. Mỗi giỏ dùng ảnh một con vật khác loài thẻ, ăn đúng thứ ghi trên giỏ, bé đã gặp ở chủ đề trước: "Eats leaves" là con voọc trên cây (*Gọi tên và nhóm động vật*; `fact` "Doucs climb tall trees to eat leaves." ở *Sinh vật sống ở đâu?* bài bốn), "Eats grass" là con trâu gặm cỏ (ô Học "Plant-eaters" *Gọi tên và nhóm động vật* bài sáu), "Eats meat" là cá sấu (câu w2 hôm nay: cá sấu ăn thịt). Ba con này không sống ở xavan, nhưng ảnh giỏ chỉ là ví dụ của cách ăn, không phải thẻ.
> Ăn thịt chỉ nói bằng lời "ăn thịt"; ảnh sư tử nằm nghỉ, ảnh cá sấu miệng khép; không chuỗi, không mũi tên, không cảnh săn mồi (ranh giới *Chuỗi thức ăn*; `_topic.md` Còn mở số ba).

### tray
id: 39e87ff7-8327-4de0-baf6-79b799185d06
type: sort_into_groups
version: 1
prompt.en: Put each animal in its basket.
prompt.vi: Em xếp mỗi con vật vào đúng giỏ nhé.
messages.start.en: What does each animal eat?
messages.start.vi: Mỗi con vật ăn gì nhỉ?
messages.done.en: Great! Lions, zebras and giraffes live on the savanna.
messages.done.vi: Tuyệt! Sư tử, ngựa vằn và hươu cao cổ đều sống ở đồng cỏ xavan.
> E2 (29/11 tối; tester E1e SK-071 mục 8, `age_words_en`): `done` câu sau chín từ → tám ("all" bỏ). VI không đổi. Cần clip EN mới cho `done`.
> `prompt` sáu từ, `start` năm từ, `done` mười từ (đúng với cả bộ thẻ; sửa `lions_live_in_jungle`). Lời `balanced`, `has_limited` của khay SK-072 bỏ. Sinh lại clip `prompt`, `start`, `done` EN và VI.

#### group tray_leaves
label.en: Eats leaves
label.vi: Ăn lá cây
color: gi_dong
image.brief: Dùng lại hình `explore_wild` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): red-shanked douc langur tree
image.alt.en: A douc in a tree
image.alt.vi: Con voọc trên cây

#### group tray_grass
label.en: Eats grass
label.vi: Ăn cỏ
color: vang_hoe
image.brief: Dùng lại hình `explore_plants` ở bài `goi-ten-va-nhom-dong-vat/con-vat-an-gi`. Từ khoá tìm ảnh (EN): water buffalo grazing grass field
image.alt.en: A buffalo eating grass
image.alt.vi: Con trâu gặm cỏ

#### group tray_meat
label.en: Eats meat
label.vi: Ăn thịt
color: nau_dat
image.brief: Dùng lại hình `tray_croc` ở bài `noi-song-tren-trai-dat/bac-cuc`. Từ khoá tìm ảnh (EN): Crocodylus siamensis
image.alt.en: A crocodile on a riverbank
image.alt.vi: Con cá sấu trên bờ sông

#### item tray_zebra
label.en: Zebra
label.vi: Ngựa vằn
group: tray_grass
image.brief: [ảnh] Một con ngựa vằn đứng trên đồng cỏ xavan châu Phi, nhìn ngang, thấy cả con và sọc đen trắng rõ; ảnh ngang có khoảng trống quanh con vật (dùng khung vuông kệ Chơi, thẻ ba lựa chọn rất ngang câu q1, thẻ vuông câu q4 và hình từ zebra); không có người, xe, hàng rào, vòng cổ, sư tử, cảnh săn mồi hay chữ. Ảnh khó (Commons khoảng bốn ảnh qua luật): nếu chỉ có ảnh đàn ngựa vằn thì designer cắt riêng một con cho từng khung; tìm thêm ở Openverse. Nếu ảnh không chụp ở Serengeti thì bỏ tên nơi ở brief (alt không có tên nơi). Từ khoá tìm ảnh (EN): zebra Serengeti; Equus quagga; zebra Botswana
image.alt.en: A zebra on the plain
image.alt.vi: Ngựa vằn trên đồng rộng
feedback.en: Look down. What grows by its feet?
feedback.vi: Em nhìn xuống. Dưới chân nó mọc gì?
> Hình gốc (câu q1, q4, từ `zebra`). Một ảnh cho mọi chỗ (proposal mục 7 ý 3).
> [CẦN KIỂM] Ngựa vằn ăn cỏ.

#### item tray_giraffe
label.en: Giraffe
label.vi: Hươu cao cổ
group: tray_leaves
image.brief: Dùng lại hình `tray_africa` ở bài `be-mat-trai-dat/cac-chau-luc-va-dai-duong`. Từ khoá tìm ảnh (EN): savanna giraffe acacia
image.alt.en: A giraffe on wide grassland
image.alt.vi: Hươu cao cổ trên đồng cỏ rộng
feedback.en: Look at its very long neck.
feedback.vi: Em nhìn cái cổ rất dài của nó nhé.

#### item tray_lion
label.en: Lion
label.vi: Sư tử
group: tray_meat
image.brief: [ảnh] Một con sư tử hoang dã nằm nghỉ trên nền đất ở xavan, miệng khép, mắt mở hoặc lim dim, nhìn ngang, thấy cả con; ảnh ngang có khoảng trống quanh con vật (khung vuông kệ Chơi); không có con mồi, máu, xác, không há miệng nhe nanh, không có người, xe safari, vòng cổ hay chữ. Câu q6 cần một mục cắt riêng sát con sư tử, nền mờ, không thấy rõ cỏ hay cây phía sau. Từ khoá tìm ảnh (EN): lion savanna; Panthera leo resting
image.alt.en: A lion resting
image.alt.vi: Sư tử đang nằm nghỉ
feedback.en: Does a lion nibble grass or leaves?
feedback.vi: Sư tử có gặm cỏ hay ăn lá không nhỉ?
> Hình gốc (câu q6). Truy vấn ngắn: `lion resting savanna grass` ra không ảnh nào, `lion savanna` ra hai mươi bảy (proposal mục 7).
> `brief` sửa 16/11 theo ảnh thật (designer): sư tử đực hoang dã nằm nghỉ trên nền đất trống, miệng khép (Ngorongoro, Tanzania), nên "trên cỏ khô" thành "trên nền đất". `alt` giữ. Ví dụ ba ô "Savanna" ("lions rest in the tall grass") nói chung về sư tử, đi với ảnh đồng cỏ trống, không đi với ảnh này, nên không đổi.

#### item tray_wildebeest
label.en: Wildebeest
label.vi: Linh dương đầu bò
group: tray_grass
image.brief: Dùng lại hình `explore_herd`. Từ khoá tìm ảnh (EN): wildebeest herd
image.alt.en: Many wildebeest together
image.alt.vi: Rất nhiều linh dương đầu bò
feedback.en: What covers the ground where they walk?
feedback.vi: Mặt đất chỗ chúng đi phủ đầy gì nhỉ?
> Ảnh đàn; designer làm mục cắt vuông riêng thấy rõ một vài con, để món tên "Wildebeest" (số ít) khớp hình.
> [CẦN KIỂM] Linh dương đầu bò ăn cỏ.

> **Thẻ voi (`tray_elephant`) bỏ khỏi Chơi (SK-162, 10/12; pm chốt (f)):** voi châu Phi ăn cả lá lẫn cỏ nên thẻ hai nghĩa. Khoá ảnh `tray_elephant` là hình gốc mà `goi-ten-va-nhom-dong-vat/02-dong-vat-co-vu` (thẻ `arrange_elephant`) mượn: giữ ảnh trong JSON, designer/dev xử lý chỗ trỏ (ghi ở Thảo luận ticket). `feedback` các thẻ còn lại không đổi.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q5; ba lựa chọn), `true_false` (q2 Đúng, q3 Đúng, q6 Sai), `order_sequence` (q4, ba thẻ). *(q3 đổi SC → TF 29/11 tối, SK-081.)*
> Hình câu `single_choice` và `order_sequence` là hàng rào tre trung tính (app Explorer ẩn hình câu hỏi khi mọi lựa chọn có hình). Câu nào cũng tự đủ nghĩa khi chỉ nghe.
> Ranh giới Oak: không câu nào hỏi voi sống ở đâu (cặp voi với xavan của quiz Oak Science); voi chỉ ở kệ Chơi và câu q4.

### q1
id: ef0fa17f-5d59-4f3d-9c38-57e04ccabb96
format: single_choice
version: 1
dok: 1
prompt.en: Which animal lives on the savanna?
prompt.vi: Con nào sống ở đồng cỏ xavan?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of hot, wide land with tall grass.
hint.vi: Em nghĩ tới vùng đất rộng, nóng, có cỏ cao nhé.
explanation_correct.en: Yes! Zebras eat the tall grass there.
explanation_correct.vi: Đúng rồi! Ngựa vằn ăn cỏ cao ở đó.
explanation_wrong.en: The answer is the zebra. It eats savanna grass.
explanation_wrong.vi: Đáp án là ngựa vằn. Ngựa vằn ăn cỏ ở đồng cỏ xavan.
> Hai lựa chọn sai là con vật của hai nơi bé đã học trong chủ đề (Nam Cực, rừng mưa); đáp án là món bé vừa gặp ở kệ Chơi, không phải ảnh mới duy nhất.
> dựa trên ô Savanna (cỏ cao) và thẻ Chơi: ngựa vằn ở giỏ "Eats grass", câu `done` "…live on the savanna".

#### option q1_emperor
correct: false
feedback.en: An emperor penguin lives on icy land.
feedback.vi: Chim cánh cụt hoàng đế sống ở vùng đất phủ băng.
label.en: emperor penguin
label.vi: chim cánh cụt hoàng đế
image.brief: Dùng lại hình `tray_emperor` ở bài `noi-song-tren-trai-dat/nam-cuc`. Từ khoá tìm ảnh (EN): Aptenodytes forsteri
image.alt.en: An emperor penguin on the ice
image.alt.vi: Chim cánh cụt hoàng đế trên băng

#### option q1_zebra
correct: true
label.en: zebra
label.vi: ngựa vằn
image.brief: Dùng lại hình `tray_zebra`. Từ khoá tìm ảnh (EN): zebra Serengeti
image.alt.en: A zebra on the plain
image.alt.vi: Ngựa vằn đứng giữa vùng đất rộng

#### option q1_sloth
correct: false
feedback.en: A sloth hangs in rainforest trees.
feedback.vi: Con lười treo mình trên cây ở rừng mưa nhiệt đới.
label.en: sloth
label.vi: con lười
image.brief: Dùng lại hình `explore_trees` ở bài `noi-song-tren-trai-dat/rung-mua-nhiet-doi`. Từ khoá tìm ảnh (EN): Bradypus sloth
image.alt.en: A sloth hanging from a branch
image.alt.vi: Con lười treo trên cành cây

### q2
id: 8735a9ba-73f7-4339-a75c-099c28670e8d
format: single_choice
version: 2
dok: 1
> dựa trên ô Giraffe (`fact` "A giraffe is the tallest animal on land.", câu chính "Giraffes eat leaves from tall trees.")
> SK-193 (22/12): thay câu "phủ mặt đất ở xavan" vì đáp án (cỏ cao) lộ câu q5.
prompt.en: Which one eats from the tallest trees?
prompt.vi: Con nào ăn được lá trên cây cao nhất?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of a very, very long neck.
hint.vi: Em nghĩ tới cái cổ dài thật dài nhé.
explanation_correct.en: Yes! A giraffe has a very long neck.
explanation_correct.vi: Đúng rồi! Hươu cao cổ có cái cổ rất dài.
explanation_wrong.en: The answer is the giraffe. Its neck is long.
explanation_wrong.vi: Đáp án là hươu cao cổ. Cổ nó rất dài.

#### option q2_rabbit
correct: false
feedback.en: A rabbit nibbles low, green grass.
feedback.vi: Thỏ gặm cỏ thấp dưới đất.
label.en: rabbit
label.vi: con thỏ
image.brief: Dùng lại hình `q5_rabbit` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): white rabbit grass
image.alt.en: A small white animal on the grass
image.alt.vi: Con vật nhỏ lông trắng trên cỏ

#### option q2_giraffe
correct: true
label.en: giraffe
label.vi: hươu cao cổ
image.brief: [ảnh] Hươu cao cổ ăn lá ngọn cây (chép mục từ Discoverer `bao-ve-thien-nhien/san-moi-va-can-bang-tu-nhien` `q2_giraffe`). Từ khoá tìm ảnh (EN): giraffe eating leaves
image.alt.en: A spotted animal with a long neck
image.alt.vi: Con vật lông đốm, cổ dài

#### option q2_buffalo
correct: false
feedback.en: A buffalo munches grass on the ground.
feedback.vi: Trâu gặm cỏ dưới đất.
label.en: buffalo
label.vi: con trâu
image.brief: Dùng lại hình `q1_buffalo` ở bài `chuoi-thuc-an/moi-loai-mot-vai`. Từ khoá tìm ảnh (EN): water buffalo
image.alt.en: A dark animal with big horns
image.alt.vi: Con vật sẫm màu, sừng to

### q3
id: 388b1b3f-04cb-4627-b9c3-e376abadf333
format: single_choice
version: 2
dok: 1
> dựa trên ô Big group (câu chính "Wildebeest walk far to find water.", `fact` "They follow the rain to find green grass.")
> SK-193 (22/12): câu đúng/sai thứ ba, đổi sang chọn hình.
prompt.en: Which one walks far to find water?
prompt.vi: Con nào đi rất xa để tìm nước?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of a very big herd.
hint.vi: Em nghĩ tới một đàn thật đông nhé.
explanation_correct.en: Yes! They follow the rain together.
explanation_correct.vi: Đúng rồi! Cả đàn đi theo những cơn mưa.
explanation_wrong.en: The answer is the wildebeest. They follow the rain.
explanation_wrong.vi: Đáp án là linh dương đầu bò. Chúng đi theo mưa.

#### option q3_sloth
correct: false
feedback.en: A sloth moves very, very slowly.
feedback.vi: Con lười đi rất, rất chậm.
label.en: sloth
label.vi: con lười
image.brief: Dùng lại hình `q4_sloth` ở bài `noi-song-tren-trai-dat/rung-mua-nhiet-doi`. Từ khoá tìm ảnh (EN): sloth branch
image.alt.en: A furry animal on a branch
image.alt.vi: Con vật lông xù trên cành

#### option q3_herd
correct: true
label.en: wildebeest
label.vi: linh dương đầu bò
image.brief: Dùng lại hình `w1_herd` ở bài `noi-song-tren-trai-dat/sa-mac`. Từ khoá tìm ảnh (EN): wildebeest herd
image.alt.en: A big group with curved horns
image.alt.vi: Đàn đông có sừng cong

#### option q3_lizard
correct: false
feedback.en: A lizard stays near its hole.
feedback.vi: Thằn lằn ở gần cái hang của nó.
label.en: lizard
label.vi: thằn lằn
image.brief: Dùng lại hình `q1_lizard` ở bài `noi-song-tren-trai-dat/sa-mac`. Từ khoá tìm ảnh (EN): spiny-tailed lizard
image.alt.en: A small animal with a spiny tail
image.alt.vi: Con vật nhỏ, đuôi có gai

### q4
id: 85ea40b0-c016-4f7e-87d4-35d4f5e588ca
format: true_false
version: 1
dok: 2
prompt.en: The dry season has lots of water.
prompt.vi: Mùa khô có thật nhiều nước.
image.brief: Dùng lại hình `tray_zebra`. Từ khoá tìm ảnh (EN): zebra Serengeti
image.alt.en: A zebra on the plain
image.alt.vi: Ngựa vằn trên đồng rộng
answer: false
hint.en: Think about the yellow grass.
hint.vi: Em nghĩ tới đám cỏ vàng nhé.
explanation_correct.en: Ponds dry up in the dry season.
explanation_correct.vi: Mùa khô, ao hồ cạn nước.
explanation_wrong.en: This is false. Water is hard to find then.
explanation_wrong.vi: Câu này sai. Mùa khô rất khó tìm nước.
feedback_true.en: Wildebeest walk far to find water then.
feedback_true.vi: Lúc đó linh dương đầu bò phải đi xa để tìm nước.
> E2 (content-editor 29/11 tối, nháp AI; SK-082 danh sách E2 #4 bài 6 · q4): câu cũ `order_sequence` "Order from shortest to tallest." (ngựa vằn, voi, hươu cao cổ) không gắn ý chính nào; đổi sang `true_false` về ý hai (xavan có mùa mưa và mùa khô), nối ý ba (đàn thú đi xa tìm nước), ý hai trước chưa có câu nào hỏi. Không thêm OS mới (bỏ OS cũ được, vì câu không gắn ý). Giữ ô q4, DOK 2: bé suy từ "mùa khô" ra "ít nước", không có câu Học nào nói thẳng. Đáp án Sai, giải thích khi đúng không mở đầu bằng "Yes!". Hình là ngựa vằn trên đồng (thẻ Chơi), không phải ảnh cỏ vàng mùa khô của ô Học (bằng chứng). Dãy bài này thành SC · TF · TF · TF · SC · TF, khác bài 5 (SC · TF · SC · OS · SC · TF) và bài 7 (SC · TF · SC · OS · SC · TF). Đổi cả câu; bỏ ba thẻ `q4_giraffe` (mục ảnh cắt vuông riêng, thành khoá lạ, designer bỏ), `q4_zebra`, `q4_elephant`. Ý "hươu cao cổ cao hơn voi" còn ở `fact` ô "Giraffe". Cờ cũ (so chiều cao ba con) hết chỗ dùng.
> dựa trên ô Dry season (câu chính "the grass turns yellow", `fact` "Ponds dry up."). SK-162: hint đổi (bản cũ kết thúc "?"), giải thích chỉ còn một lý do ≤ 8 từ.

### q5
id: 8031b951-ff01-49b6-b444-b23f2bfc3ab3
format: single_choice
version: 2
dok: 2
prompt.en: Which place is hot, with tall grass?
prompt.vi: Nơi nào nóng và có cỏ cao?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think about where zebras find their food.
hint.vi: Em nghĩ xem ngựa vằn tìm thức ăn ở đâu nhé.
explanation_correct.en: Yes! Zebras live in that tall grass.
explanation_correct.vi: Đúng rồi! Ngựa vằn sống giữa đám cỏ cao ấy.
explanation_wrong.en: The answer is the savanna. Tall grass grows there.
explanation_wrong.vi: Đáp án là đồng cỏ xavan. Ở đó cỏ mọc cao.
> DOK 2: áp ý chính một vào ba nơi, xét cùng lúc hai điều (nóng và cỏ cao). Rừng mưa cũng nóng nhưng đầy cây cao; băng biển không nóng, không cỏ. Ba cảnh khác nhau rõ bằng mắt; hai lựa chọn sai là ô Học của bài 1 và bài 3.
> `alt` của đáp án không có chữ "grass", "hot". Giải thích đúng nhắc lại ý sư tử ở đồng cỏ ngay trước câu q6; ở Học ý này nằm ở `fact` ô "Savanna" ("Lions here sleep most of the day.", từ SK-070; trước là ví dụ ba, nay app không đọc).
> `hint` giữ (tester n2, 16/11): ngựa vằn không có trên màn, bé vẫn phải nhớ nơi sống của ngựa vằn rồi so với ba cảnh; câu thay "Think about where tall grass grows best." lại nhắc chữ "grass" của câu hỏi.
> dựa trên ô Savanna (câu chính "tall grass and few trees", hình `explore_savanna`).

#### option q5_savanna
correct: true
label.en: savanna
label.vi: đồng cỏ xavan
image.brief: Dùng lại hình `explore_savanna`. Từ khoá tìm ảnh (EN): savanna acacia tree
image.alt.en: A wide plain with a few trees
image.alt.vi: Đồng bằng rộng có vài cây

#### option q5_rainforest
correct: false
feedback.en: This rainforest is full of tall trees.
feedback.vi: Rừng mưa nhiệt đới này đầy cây cao.
label.en: rainforest
label.vi: rừng mưa nhiệt đới
image.brief: Dùng lại hình `explore_vietnam` ở bài `noi-song-tren-trai-dat/rung-mua-nhiet-doi`. Từ khoá tìm ảnh (EN): Cat Tien forest
image.alt.en: Tall trees in a thick forest
image.alt.vi: Cây cao trong khu rừng rậm

#### option q5_ice
correct: false
feedback.en: This sea ice is very cold.
feedback.vi: Băng biển này rất lạnh.
label.en: sea ice
label.vi: băng biển
image.brief: Dùng lại hình `explore_ice` ở bài `noi-song-tren-trai-dat/bac-cuc`. Từ khoá tìm ảnh (EN): Arctic sea ice
image.alt.en: Sea ice on a cold sea
image.alt.vi: Băng nổi trên biển lạnh

### q6
id: f9528334-2590-4ba5-b50f-d4bffdbd908a
format: true_false
version: 2
dok: 2
misconception: lions_live_in_jungle
prompt.en: Lions live on wide, grassy land.
prompt.vi: Sư tử sống ở vùng đất rộng đầy cỏ.
image.brief: Dùng lại hình `explore_savanna`. Từ khoá tìm ảnh (EN): savanna tall grass few trees
image.alt.en: Yellow grass and a few trees
image.alt.vi: Cỏ vàng mênh mông và vài cái cây
answer: true
hint.en: Think where lions sleep in the day.
hint.vi: Em nghĩ xem ban ngày sư tử ngủ ở đâu nhé.
explanation_correct.en: Yes! Lions live on the savanna.
explanation_correct.vi: Đúng rồi! Sư tử sống ở đồng cỏ xavan.
explanation_wrong.en: This is true. Lions live on the savanna.
explanation_wrong.vi: Câu này đúng. Sư tử sống ở đồng cỏ xavan.
feedback_false.en: Lions hide in tall grass to hunt.
feedback_false.vi: Sư tử nấp trong cỏ cao để săn mồi.
> Câu misconception (`lions_live_in_jungle`), bằng hình, DOK 2: bé còn nhớ câu "sư tử là chúa tể rừng xanh" sẽ chạm ngón cái lên. Bé áp điều đã học (`fact` ô "Savanna" từ SK-070, trước là ví dụ ba; sư tử ở giỏ "Eats meat" cạnh ngựa vằn, hươu cao cổ ở Chơi, câu `done` "Lions, zebras and giraffes all live on the savanna."; giải thích câu q5) để bác câu nói. Câu chỉ kiểm một việc: sư tử sống ở rừng mưa rậm hay không.
> Hình là mục cắt riêng của `tray_lion`: sát con sư tử, nền mờ, không thấy cỏ hay cây (`_topic.md` Quy ước hình số tám), nên ảnh không làm bằng chứng cho phía nào.
> Gợi ý là cách nghĩ (sư tử nằm phơi nắng), phản hồi nói rừng mưa râm mát dưới tán cây: hai câu không lặp ý, ghép lại thành lý do.
> `explanation_correct` đứng một mình được, đúng chữ `correction.en` ở `_topic.md`: "Lions live in the thick rainforest." → "Lions live on the grassy savanna.".
> [CẦN KIỂM] Sư tử châu Phi không sống trong rừng mưa nhiệt đới rậm; rừng mưa râm, tán cây dày.
> dựa trên ô Savanna (`fact` "Lions here sleep most of the day.") và thẻ Chơi: sư tử ở xavan (`done`).

## Từ vựng

### savanna
id: 5a326e80-4a4e-41d9-bae3-5737ab8d02ef
tier: core
term.en: savanna
term.vi: đồng cỏ xavan
example.en: Zebras eat grass on the savanna.
example.vi: Ngựa vằn ăn cỏ trên đồng cỏ xavan.
image.brief: Dùng lại hình `explore_savanna`. Từ khoá tìm ảnh (EN): savanna acacia tree
image.alt.en: A wide plain with a few trees
image.alt.vi: Đồng bằng rộng có vài cây

### wildebeest
id: 443e1e93-c899-445b-9c31-923354b43124
tier: extra
term.en: wildebeest
term.vi: linh dương đầu bò
example.en: Wildebeest walk far to find water.
example.vi: Linh dương đầu bò đi rất xa để tìm nước.
image.brief: Dùng lại hình `explore_herd`. Từ khoá tìm ảnh (EN): wildebeest herd
image.alt.en: Many wildebeest together
image.alt.vi: Rất nhiều linh dương đầu bò
> SK-162 (10/12): thay từ `herd` (K14; bài 06 từ 3 xuống 2). Khối `herd` (id `377c325e-2ead-4649-b2fb-4c7f6e7f9087`) bỏ có lý do này; khối mới để trống `id:`.
> SK-179 (content-editor 15/12): khoá manifest của từ này là `vocab.wildebeest`; mục cũ `vocab.herd` (`same_as learn.explore.explore_herd`) là khoá của từ đã bỏ, dev đổi tên thành `vocab.wildebeest`, giữ nguyên nội dung.
> SK-180 (15/12): thẻ từ này không còn `same_as` mà là mục riêng `vocab.wildebeest` cắt từ cùng ảnh gốc với `explore_herd`, crop 2:1 (3888×1944) giữ đàn, sừng, đầu cho vừa khung thẻ từ. `alt` giữ nguyên.

### zebra
id: b2c7d6f8-8dd7-4fd6-9361-da7c5deb1b1c
tier: extra
term.en: zebra
term.vi: ngựa vằn
example.en: A zebra has black and white stripes.
example.vi: Ngựa vằn có sọc đen và sọc trắng.
image.brief: Dùng lại hình `tray_zebra`. Từ khoá tìm ảnh (EN): zebra Serengeti
image.alt.en: A zebra on the plain
image.alt.vi: Ngựa vằn trên đồng rộng

### giraffe
id: 0934ecba-a465-4b60-9948-75088d03d5af
tier: extra
term.en: giraffe
term.vi: hươu cao cổ
example.en: A giraffe has a very long neck.
example.vi: Hươu cao cổ có cái cổ rất dài.
image.brief: Dùng lại hình `tray_africa` ở bài `be-mat-trai-dat/cac-chau-luc-va-dai-duong`. Từ khoá tìm ảnh (EN): savanna giraffe acacia
image.alt.en: A giraffe on wide grassland
image.alt.vi: Hươu cao cổ trên đồng cỏ rộng

### dry_season
id: c1622d23-881b-43e0-b362-ce00d0cf535f
tier: core
term.en: dry season
term.vi: mùa khô
example.en: Little rain falls in the dry season.
example.vi: Mùa khô trời rất ít mưa.
image.brief: Dùng lại hình `explore_dry`. Từ khoá tìm ảnh (EN): savanna dry season
image.alt.en: Yellow grass in the dry season
image.alt.vi: Cỏ vàng mùa khô
> SK-162 (10/12): nâng lên `core` (thay `herd`): câu q4 hỏi chữ này, ô Học "Dry season" dạy. Mùa dạy kỹ ở chủ đề Explorer số năm *Thời tiết và các mùa* (bài 4 cố ý trùng từ này).

## Thưởng

### giraffe_card
id: 271a2bc7-5f9b-43e6-8d91-00bb67d860db
set: animals
rarity: common
name.en: Giraffe
name.vi: Hươu cao cổ
tag.en: Eats from the treetops
tag.vi: Ăn lá trên ngọn cây
fact.en: Its long tongue grabs leaves like a hand.
fact.vi: Cái lưỡi dài của hươu cao cổ cuốn lá như một bàn tay.
image.brief: Dùng lại hình `tray_africa` ở bài `be-mat-trai-dat/cac-chau-luc-va-dai-duong`. Từ khoá tìm ảnh (EN): savanna giraffe acacia
image.alt.en: A giraffe on wide grassland
image.alt.vi: Hươu cao cổ trên đồng cỏ rộng
> Đã kiểm SK-111 (Giraffe Conservation Foundation; dòng ghi lại lời trang) Hươu cao cổ có lưỡi dài, cầm nắm được (lưỡi quấn quanh cành, kéo lá vào miệng). Nguồn (đã mở 25/11, phiên chính): Giraffe Conservation Foundation, "How long is a giraffe's tongue?", https://giraffeconservation.org/facts-about-giraffe/how-long-is-a-giraffes-tongue-what-color-is-it/ — trang nói lưỡi cầm nắm được, dùng như bàn tay, quấn cành để tuốt lá. Nguồn phụ, đỡ một phần: National Geographic "Giraffe" (lưỡi giúp bứt lá trên cành), https://www.nationalgeographic.com/animals/mammals/facts/giraffe.
> `fact` đổi 25/11 theo tester (Nên sửa 3): bản trước "It is the tallest animal on land." · "Hươu cao cổ là con vật cao nhất trên cạn." gần trùng `fact` ô Học "Giraffe" ("A giraffe is even taller than an elephant."), làm mất bất ngờ của thẻ. Ô Học giữ ý "cao hơn voi" vì câu q4 cần. Câu mới nói điều bé chưa nghe ở bài, nối với `tag` "Eats from the treetops"; so với bàn tay em (vật quen), không con số.
> Bộ `set: animals` đã có; hươu cao cổ chưa có thẻ. `tag` dùng lại "treetops" (từ `core` của bài 3).

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q2, q3, q6, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** toàn ảnh chụp thật. Không bản đồ, không quả địa cầu. Con vật hoang dã: không chuồng, hàng rào sở thú, vòng cổ, người, xe safari, khinh khí cầu, chữ. Không cảnh săn mồi, con mồi, máu, xác; sư tử nằm nghỉ, miệng khép. Không cảnh cháy cỏ, đất cháy đen.
- **Ảnh mới (sáu):** đồng cỏ xavan có cây keo, không con vật (`explore_savanna`); xavan mùa khô cỏ vàng (`explore_dry`); đàn linh dương đầu bò (`explore_herd`); ngựa vằn (`tray_zebra`); voi châu Phi (`tray_elephant`, SK-162: không dùng ở bài này nữa, giữ khoá trong JSON cho `dong-vat-co-vu`); sư tử nằm nghỉ (`tray_lion`). Sáu ảnh đều là hình gốc của cả chủ đề (bảng Hình dùng chung ở `_topic.md`): giữ đúng key và `alt`.
- **Ảnh dùng lại:**
  - trong chủ đề: `tray_emperor` bài 2 (q1); `explore_trees` bài 3 (kệ Chơi, q1, q3); `explore_vietnam` bài 3 (q5); `explore_crab` bài 4 (q3); `explore_ice` bài 1 (q5); `explore_bear` bài 1 (gấu trắng: kệ Chơi) và `tray_croc` bài 1 (cá sấu: w2), từ 16/11 thay `tray_arctic` của *Bề mặt Trái Đất* và `q1_reptiles` của *Khủng long*;
  - chủ đề khác: *Bề mặt Trái Đất* bài hai `tray_africa` (hươu cao cổ: ô Học, kệ Chơi, q4, từ, thẻ); *Hô hấp* bài một `q4` (rạn san hô: w1); *Khủng long* `w1_buffalo` (trâu: kệ Chơi); *Gọi tên và nhóm động vật* `w1` (hàng rào tre: hình câu q1, q3, q4, q5).
- **Một ảnh, nhiều khung** (làm mục `crop` riêng cho từng khung):
  - ngựa vằn: vuông (kệ Chơi, q4, từ) và thẻ ba lựa chọn rất ngang 5:2 (q1);
  - đàn linh dương đầu bò: ngang (Học, từ), vuông thấy rõ vài con (món Chơi "Wildebeest"), 5:2 (q3), 17:10 (bài 7 w1);
  - sư tử: vuông (kệ Chơi) và một mục cắt sát, nền mờ cho câu q6 (không thấy cỏ hay cây);
  - câu q4: ba thẻ vuông, ngựa vằn, voi, hươu cao cổ **cùng cỡ con vật trong khung**; ảnh hươu cao cổ cắt bỏ cây tán rộng bên cạnh (cây làm thước đo).
- **Ảnh khó:**
  - ngựa vằn (Commons khoảng bốn ảnh qua luật) và voi châu Phi (khoảng hai): mỗi loài một ảnh cho mọi chỗ; tìm thêm Openverse nếu cần;
  - đàn linh dương đầu bò: tránh cảnh lội sông có cá sấu, cảnh sư tử đuổi;
  - xavan mùa khô: tránh ảnh có lửa, khói, đất cháy;
  - đồng cỏ xavan: trang gốc phải ghi châu Phi (ví dụ một của ô Học nói "ở châu Phi"). Ảnh đã chọn chụp ở Masai Mara, `brief` đã bỏ tên Serengeti (16/11).
- **Cần kiểm ảnh dùng lại (xong 16/11):** `q1_reptiles` (*Khủng long*) há miệng thấy răng; designer đã đổi sang ảnh cá sấu Xiêm miệng khép (`tray_croc` bài 1). `hint` câu w2 đổi theo (không còn thấy răng trong ảnh).
- **Màu:** Học: đồng cỏ xavan `vang_hoe`, mùa khô `nau_dat`, đàn thú `cham`, hươu cao cổ `gi_dong`. Giỏ (SK-071, 29/11): ăn lá cây `gi_dong`, ăn cỏ `vang_hoe`, ăn thịt `nau_dat` (như ba nhóm khay cũ; nhóm `limit` `do_son` bỏ).
- **Màn giỏ (SK-071 bước 2):** "Eats leaves" là con voọc trên cây (*Gọi tên và nhóm động vật*; thẻ: hươu cao cổ, voi), "Eats grass" là con trâu gặm cỏ (*Gọi tên và nhóm động vật* bài sáu; thẻ: ngựa vằn, linh dương đầu bò), "Eats meat" là cá sấu miệng khép trên bờ sông (bài 1; thẻ: sư tử). Khung vuông `tray_item`: voọc thấy lá cây quanh nó; trâu thấy rõ đang gặm cỏ; cá sấu thấy cả con. Không ảnh giỏ nào có cảnh săn mồi.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; chốt sau khi phiên chính chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `goi-ten…/explore_wild` voọc | giỏ "Eats leaves" | 1 |
  | `goi-ten…/explore_plants` trâu gặm cỏ | giỏ "Eats grass" | 1 |
  | `bac-cuc/tray_croc` cá sấu | w2, giỏ "Eats meat" | 2 |
  | `tray_zebra` ngựa vằn | thẻ, q1_zebra, q4_zebra, từ `zebra` | 4 (quá luật 7 từ trước, không do giỏ; SK-077) |
  | `tray_lion` sư tử | thẻ, q6 | 2 |
  | `tray_elephant` voi | (SK-162: không còn chỗ dùng trong bài này) | 0 |
  | `explore_herd` linh dương đầu bò | ô Học, thẻ, q3_herd, từ `herd` | 4 (quá luật 7 từ trước; SK-077) |
  | `be-mat-trai-dat/tray_africa` hươu cao cổ | ô Học, thẻ, q4_giraffe, từ `giraffe`, thẻ thưởng | 5 (quá luật 7 từ trước; SK-077) |
  | `rung-mua…/explore_trees` con lười | q1_sloth, q3_sloth | 2 (bỏ thẻ) |
  | `explore_savanna`, `explore_dry` | ô Học, câu hỏi, từ | 3 mỗi ảnh (không dùng ở giỏ) |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (savanna, herd). Chơi `sort_into_groups` (SK-071 bước 2): ba giỏ (`tray_leaves`, `tray_grass`, `tray_meat`, theo thứ tự mở), năm thẻ (hai, hai, một), không món bẫy. Khởi động `true_false` (w1 Sai, w2 Sai). Quiz `single_choice` (q1, q3, q5; ba lựa chọn), `true_false` (q2 Đúng, q6 Sai), `order_sequence` (q4, ba thẻ, `answer: q4_zebra, q4_elephant, q4_giraffe`). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`lions_live_in_jungle`). Không có `labels` ở câu `true_false`.
- **Vị trí đáp án:** app xáo lựa chọn (SK-047). Thứ tự trong file theo bảng ở `_topic.md`: q1 đáp án ở chỗ hai, q3 chỗ ba, q5 chỗ một. Thẻ `order_sequence` trong file không theo thứ tự đúng.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Eats leaves" mở; chạm Ngựa vằn → thẻ về kệ, đọc `feedback` ("Look down. What grows by its feet?"); chạm Hươu cao cổ, Con voi → giỏ đóng, giỏ "Eats grass" mở; chạm Sư tử → thẻ về kệ, đọc `feedback` ("Does a lion nibble grass or leaves?"); chạm Ngựa vằn, Linh dương đầu bò → giỏ đóng, giỏ "Eats meat" mở; chạm Sư tử → `done` và mũi tên sang Quiz.
- **Khởi động trỏ sang bài khác:** w1 → `noi-song-tren-trai-dat/bien-va-dai-duong` (bài 5, cần có id trước: chạy `ids` theo thứ tự bài), w2 → `goi-ten-va-nhom-dong-vat/con-vat-an-gi` (đã có id).
- **Key thẻ khác key giỏ:** giỏ `tray_leaves`, `tray_grass`, `tray_meat`; thẻ `tray_zebra`, `tray_giraffe`, `tray_lion`, `tray_wildebeest` (SK-162: bỏ thẻ `tray_elephant`). Bỏ `tray_buffalo`, `tray_sloth`, `tray_bear` (SK-071; đều là ảnh dùng lại, khoá gốc ở bài khác còn nguyên).
- **Từ EN có thể ngoài Starters/Movers:** savanna, herd, wildebeest, zebra, giraffe, coral reef, crocodile, jaws, emperor penguin, sloth, fiddler crab, rainforest, sea ice, plain, season, pools, spots, shady, grassy. Nghe thử giọng EN đọc "savanna", "wildebeest"; giọng VI đọc "xavan", "linh dương đầu bò".
