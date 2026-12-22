---
id: ead3df2f-8be3-4dd1-a9b8-3796d7e021a0
topic: noi-song-tren-trai-dat
slug: sa-mac
order: 7
stage: apply
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Deserts
vi: Sa mạc
> Giữ đúng tên ở `content/syllabus.json` (key `new-habitats-around-the-world`, bài số bảy).

## Mục tiêu
en: I can say how animals live in deserts.
vi: Em biết con vật sống ở sa mạc ra sao.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Lô E2 (SK-162), sửa tại chỗ 10/12/2026: câu chính ô Sahara nói cát, `fact` ô Oasis thêm so sánh cái giếng, bỏ chữ `herd` (bài 6 đổi "group"), thêm dòng ôn bài / dựa trên. Ticket gốc SK-048.
> Sườn một phần: Oak Địa lý Year 2, unit 4 *Hot places*, lesson 3 `hot-deserts-climate-and-location` (`docs/oak/geography-y2-cold-and-hot-places.md`). Dùng ý, viết lại: Xa-ha-ra là sa mạc nóng rất rộng ở châu Phi; ban ngày rất nóng, rất ít mưa; ít sự sống (nói "ít", không nói "không có"). Không chép câu quiz. Bỏ con người, người Tuareg, ý "Xa-ha-ra đang rộng ra" (biến đổi khí hậu), câu "cây ở sa mạc là xương rồng", con số người sống ở đó. Lesson đó không nêu tên con vật nào; loài theo `_topic.md`.
> Bài `apply`: so sánh với bài 1 (cáo Bắc Cực: câu w3, câu q5, thẻ của giỏ "In the Arctic" ở Chơi, SK-071; trước là món bẫy), bài 3 và bài 6 (câu q4 từ khô tới ướt), bài 5 (rùa biển, câu q1). Sửa `camel_hump_water` ở `fact` ô Học "Camel" ("Its hump stores fat, like a lunchbox.", từ SK-070 25/11; trước là ví dụ một, nay app không đọc `examples`) và câu q6 (gắn key).

## Ý chính
1.en: A desert is dry and sandy. Rain is rare.
1.vi: Sa mạc khô và nhiều cát, hiếm khi có mưa.
2.en: Camels walk far on hot sand.
2.vi: Lạc đà đi xa trên cát nóng.
3.en: Big ears help desert animals stay cool.
3.vi: Đôi tai to giúp con vật sa mạc mát mẻ.
> SK-162 vòng 2 (L6, `key_point_picture`): ba ý chính viết lại dùng đúng chữ câu chính ô Học để ghép ảnh: ý một ↔ ô Sahara ("dry, sandy desert"), ý hai ↔ ô Camel, ý ba ↔ ô Fennec fox. Ý "ngày nóng, đêm lạnh" vẫn ở `fact` ô Sahara; ý "trốn nắng" ở `fact` ô Fennec fox. Dev A1 đo lại `--key-points`; `KeyPointPicturesTests` (ios-dev) cần theo.
> K1–K16 (SK-162, 10/12): K1, K3 ô đầu `explore_sahara` thấy đồi cát, câu chính nói "dry, sandy" cùng tên desert; K2 mỗi ô một ý; K4 nước ốc đảo sâu dưới đất so với cái giếng (`> [CẦN KIỂM]`); K5 mạch nơi, nước, hai con vật; K6 câu ≤ 8 từ; K8, K9 ý chính ghép ô Sahara, Oasis (ngày nóng, đêm lạnh), Fennec; K10 mọi câu có dòng dựa trên, q4 ôn ba nơi đã học có ghi bài; K11 không phủ định; K12 hint không "?" và ≤ 8 từ; K13 một lý do, q4 có câu quan hệ; K14 = 2 (desert, oasis); K15 `fact` một ý; K16 không số.
> Từ cụ thể tới trừu tượng: điều nhìn thấy (khô, ít mưa), rồi điều phải nghĩ mới biết (ngày nóng, đêm lạnh: chỉ nói bằng lời, không có ảnh đêm), rồi cách con vật sống ở đó (trốn nắng). Nói "giúp", không nói con vật "thay đổi để" (Duy chốt câu 5 = a).
> [CẦN KIỂM] Ở Xa-ha-ra ban ngày rất nóng, ban đêm có thể lạnh; cáo fennec ngủ trong hang ban ngày, ra ngoài ban đêm.

## Khởi động

> Ba câu, theo bảng Khởi động ở `_topic.md`: w1 ôn bài ngay trước (bài 6, đàn thú đi xa tìm nước); w2 ôn *Gọi tên và nhóm động vật* bài ba (mốc dài: thằn lằn da khô phủ vảy, chuẩn bị nhóm "Has scales" ở phần Chơi); w3 ôn bài 1 (cách sáu bài: cáo Bắc Cực tai nhỏ, chuẩn bị câu q5).

### w1
id: 20a2e18e-4ae4-41e9-be84-383fde2c0ea0
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: noi-song-tren-trai-dat/dong-co-xavan
> version giữ 1 (SK-162, vòng 2): chỉ đổi nhãn lựa chọn "herd" thành "wildebeest" (cùng ảnh, cùng điều hỏi, cùng đáp án).
prompt.en: Which ones walk far to find water?
prompt.vi: Con nào đi rất xa để tìm nước?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Remember the yellow grass of the dry season.
hint.vi: Em nhớ lại thảm cỏ vàng của mùa khô nhé.
explanation_correct.en: Yes! Wildebeest follow the rain to fresh grass.
explanation_correct.vi: Đúng rồi! Linh dương đầu bò đi theo mưa tới nơi cỏ xanh.
explanation_wrong.en: The answer is the wildebeest. They walk far.
explanation_wrong.vi: Đáp án là linh dương đầu bò. Chúng đi rất xa.
> Ôn ý chính ba của bài 6. Gợi ý nhắc ô "Dry season" (cỏ vàng, vũng nước cạn), không nhắc ô "Big group" (câu chính của ô đó là phán quyết). Nối sang bài hôm nay: sa mạc còn khô hơn mùa khô ở xavan. SK-162: bài 6 bỏ chữ `herd`, nhãn lựa chọn đổi thành "wildebeest".
> ôn bài dong-co-xavan, ô Big group (câu chính "Wildebeest walk far to find water.")

#### option w1_sloth
correct: false
feedback.en: A sloth moves very slowly in the trees.
feedback.vi: Con lười di chuyển rất chậm trên cây.
label.en: sloth
label.vi: con lười
image.brief: Dùng lại hình `explore_trees` ở bài `noi-song-tren-trai-dat/rung-mua-nhiet-doi`. Từ khoá tìm ảnh (EN): Bradypus sloth
image.alt.en: A sloth hanging from a branch
image.alt.vi: Con lười treo trên cành cây

#### option w1_herd
correct: true
label.en: wildebeest
label.vi: linh dương đầu bò
image.brief: Dùng lại hình `explore_herd` ở bài `noi-song-tren-trai-dat/dong-co-xavan`. Từ khoá tìm ảnh (EN): wildebeest herd
image.alt.en: Many wildebeest together
image.alt.vi: Rất nhiều linh dương đầu bò

### w2
id: 7c92c2eb-7f3c-4a7b-9d88-048b6a13b693
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/chim-va-bo-sat
prompt.en: A lizard has dry skin with scales.
prompt.vi: Thằn lằn có da khô phủ vảy.
image.brief: Dùng lại hình `w3_lizard` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): common sun skink Eutropis multifasciata on rock
image.alt.en: A lizard on a rock
image.alt.vi: Con thằn lằn trên hòn đá
answer: true
hint.en: Look closely at the lizard's skin.
hint.vi: Em nhìn kỹ da của con thằn lằn nhé.
explanation_correct.en: Yes! Many lizards live in hot, dry places.
explanation_correct.vi: Đúng rồi! Nhiều loài thằn lằn sống ở nơi nóng và khô.
explanation_wrong.en: This is true. Lizards are reptiles, like crocodiles.
explanation_wrong.vi: Câu này đúng. Thằn lằn là bò sát, giống cá sấu.
feedback_false.en: This lizard's skin is covered in scales.
feedback_false.vi: Da con thằn lằn này phủ đầy vảy.
> Câu mới, không chép ý chính hai của bài đó ("Reptiles have dry skin with scales."): câu nói về một con thằn lằn cụ thể trong ảnh bé đã gặp ở bài đó. Ảnh thằn lằn bóng chỉ dùng ở câu này; thằn lằn đuôi gai của bài hôm nay ở câu khác (luật Explorer số bảy).
> [CẦN KIỂM] Nhiều loài thằn lằn sống ở nơi nóng và khô.
> ôn bài chim-va-bo-sat, ô Reptiles (bò sát có da khô phủ vảy)

### w3
id: 5aabf82f-ed57-433d-8a29-3bd15876d26c
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: noi-song-tren-trai-dat/bac-cuc
prompt.en: An Arctic fox has small ears.
prompt.vi: Cáo Bắc Cực có đôi tai nhỏ.
image.brief: Dùng lại hình `explore_fox` ở bài `noi-song-tren-trai-dat/bac-cuc`. Từ khoá tìm ảnh (EN): Vulpes lagopus
image.alt.en: An Arctic fox in the snow
image.alt.vi: Cáo Bắc Cực trên tuyết
answer: true
hint.en: Look at the top of the fox's head.
hint.vi: Em nhìn phía trên đầu con cáo nhé.
explanation_correct.en: Yes! Small ears help it keep warm.
explanation_correct.vi: Đúng rồi! Đôi tai nhỏ giúp cáo giữ ấm.
explanation_wrong.en: This is true. The fox has small, round ears.
explanation_wrong.vi: Câu này đúng. Cáo Bắc Cực có đôi tai nhỏ và tròn.
feedback_false.en: Its ears are short and furry.
feedback_false.vi: Tai cáo ngắn và nhiều lông.
> Nhớ lại `fact` ô "Arctic fox" của bài 1 ("Small ears and furry feet keep it warm.", từ SK-070; trước là ví dụ ba "small, round ears"). Câu này chuẩn bị câu q5 (so tai cáo Bắc Cực với tai cáo fennec).
> [CẦN KIỂM] Tai nhỏ giúp cáo Bắc Cực giữ ấm (ít mất nhiệt); tai cáo Bắc Cực ngắn, có lông.
> ôn bài bac-cuc, ô Arctic fox (`fact` "Small ears and furry feet keep it warm.")

## Học
> Câu hỏi trục: How do animals live in a desert? · Con vật sống ở sa mạc ra sao?

> Bốn ô: nơi sống (đồi cát Xa-ha-ra), chỗ có nước (ốc đảo), rồi hai con vật, mỗi con sống được ở sa mạc nhờ một điều nhìn thấy (lạc đà đi xa trên cát nóng; cáo fennec tai to, trốn nắng). Thằn lằn đuôi gai gặp ở phần Chơi.
> "Ban đêm lạnh" chỉ nói bằng lời (ví dụ ba ô "Sahara"; từ SK-070 là `fact` của ô đó); không ảnh sa mạc ban đêm. Không bọ cạp, không chuột nhảy, không linh dương Dorcas, không xương rồng, không con người sống ở sa mạc. Không gọi lạc đà là động vật hoang dã.
> Không thêm ví dụ "Việt Nam không có sa mạc" (`_topic.md` Còn mở số sáu, chờ PM).
> SK-070 (25/11, nháp AI): mỗi ô có thêm `fact` ("Bé có biết?"); ô có `fact` thì app không đọc `examples` nữa. Ý cần đã chuyển: "rất khô" (ý chính một; câu q2, q4; bài 8 câu q4) vào câu chính ô "Sahara"; "ban đêm lạnh" (ý chính hai) vào `fact` ô "Sahara"; "bướu chứa mỡ" (câu q6) vào `fact` ô "Camel"; "ngủ trong hang suốt ban ngày" (ý chính ba) vào `fact` ô "Fennec fox". Ý "phần lớn lạc đà do người nuôi" (ví dụ ba ô "Camel") không câu nào hỏi; bài vẫn không gọi lạc đà là động vật hoang dã. Bảng hệ quả ở SK-070.
> Ghép ý chính với ô Học (`KeyPointPictures.match`) tính lại sau khi đổi câu chính ô "Sahara": ý 1 → Sahara (hai từ chung: desert, dry; trước một từ), ý 2 và ý 3 không ô nào chung từ hai từ trở lên nên lấy ô cùng thứ tự (Oasis, Camel), như trước. Kết quả ghép không đổi.

### explore
id: d58e6dad-6725-4255-9604-58d618b8fe3e
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_sahara
label.en: Sahara
label.vi: Xa-ha-ra
color: vang_hoe
sentence.en: The Sahara is a dry, sandy desert.
sentence.vi: Xa-ha-ra là sa mạc khô, đầy cát.
fact.en: At night, the sand can get cold.
fact.vi: Ban đêm, cát nóng ở đây có thể trở nên lạnh.
> K1, K3: `explore_sahara` cho thấy đồi cát; câu chính nói "dry, sandy" (dấu hiệu thấy được) cùng câu với tên `desert`. SK-162: bỏ "huge, hot" (ý rất rộng bé không thấy, "hot" không thấy trong ảnh); "ngày nóng" bé nghe ở Ý chính hai và `fact` về đêm lạnh.
> [CẦN KIỂM] Ở Xa-ha-ra, ban ngày nóng nhưng ban đêm nhiệt độ hạ nhanh, có thể lạnh (mùa đông có đêm gần không độ C). Nguồn (đã mở 25/11): NASA Earth Observatory, "Dust plumes off western Africa", https://science.nasa.gov/earth/earth-observatory/dust-plumes-off-western-africa-39014/ (trang nói nhiệt độ mặt đất Xa-ha-ra đi từ mức đóng băng ban đêm tới hơn năm mươi tư độ C ban ngày). SK-111 giữ cờ: dòng số liệu (độ C); nguồn đỡ, chờ người kiểm.
> Câu chính đổi 25/11 (SK-070 B4): bản trước "The Sahara is a huge, hot desert." · "Sa mạc Xa-ha-ra rất rộng và rất nóng." Ý "khô, ít mưa" chỉ có ở ví dụ hai, mà câu q2 ("Deserts get lots of rain."), câu q4 (khô tới ướt) và bài 8 câu q4 cần ý này. `fact` mang ý của ví dụ ba (ý chính hai, ban đêm lạnh), không ảnh đêm.
> **Ngoại lệ ghi ở TEMPLATE (25/11, tester Nên sửa 2):** `fact` này gần trùng ý chính hai ("Days are hot. Nights can be cold."). Giữ, vì ý chính chỉ đọc ở Tổng kết (sau Quiz) và ô Học không còn chỗ nào khác nói ban đêm lạnh: đổi sang ý khác thì bé không nghe ý chính hai trước Tổng kết. Câu chính đã dài tám từ, không thêm được. Chưa có ý thay nào có nguồn mở.
image.brief: [ảnh] Những đồi cát lớn màu vàng cam ở sa mạc Xa-ha-ra, chụp rộng, ảnh ngang, trời xanh, nắng gắt, thấy gợn sóng trên cát; không có người, lạc đà, xe, lều, đường, cây xương rồng hay chữ, không thấy dấu chân người rõ. Trang gốc phải ghi chụp ở Xa-ha-ra (ví dụ đồi cát Erg Chebbi ở Ma Rốc, hay ở Algeria, Libya); nếu ảnh không chụp ở Xa-ha-ra thì bỏ tên nơi: alt đổi thành Big sand dunes in a desert và Những đồi cát lớn ở sa mạc ở mọi chỗ dùng. Không dùng ảnh đồi cát Việt Nam (Mũi Né, Ninh Thuận): đồi cát Việt Nam không phải sa mạc. Từ khoá tìm ảnh (EN): Sahara dunes; Erg Chebbi; Sahara desert
image.alt.en: Big sand dunes in the Sahara
image.alt.vi: Những đồi cát lớn ở Xa-ha-ra
examples.1.en: in Africa, very far away
examples.1.vi: ở châu Phi, rất xa
examples.2.en: sand, rocks and very little rain
examples.2.vi: có cát, có đá và rất ít mưa
examples.3.en: cold nights under bright stars
examples.3.vi: ban đêm lạnh, dưới bầu trời đầy sao
> Hình gốc của cả chủ đề (bài 8 dùng lại ở ô "Hot and dry", câu q3, q4, từ `hot` và hình ghép `earth`).
> Ví dụ một nói vị trí bằng lời, khớp ô "Savanna" bài 6 (cùng ở châu Phi). Ví dụ hai nhắc "đá" để bé không nghĩ sa mạc chỉ toàn cát, nhưng không thành câu hỏi. Ví dụ ba là chỗ duy nhất nói ban đêm lạnh (ý chính hai), không ảnh.
> [CẦN KIỂM] Xa-ha-ra là sa mạc nóng rất rộng ở châu Phi; phần lớn Xa-ha-ra là đá, sỏi, không chỉ đồi cát; ban đêm có thể lạnh.

#### group explore_oasis
label.en: Oasis
label.vi: Ốc đảo
color: gi_dong
sentence.en: An oasis has water and date palms.
sentence.vi: Ốc đảo có nước và cây chà là.
fact.en: Its water is deep underground, like a well.
fact.vi: Nước ở ốc đảo nằm sâu dưới đất, giống nước giếng.
> [CẦN KIỂM] SK-162 (K4): so sánh "like a well" · "giống nước giếng": nước giếng cũng là nước ngầm lấy từ dưới đất; đúng ở điểm được so (nước nằm dưới đất), không nói ốc đảo là giếng. Nguồn National Geographic Education ở dòng trên (mạch nước ngầm, tầng chứa nước). Người duyệt chuyên môn xác nhận.
> Đã kiểm SK-111 (National Geographic Education; dòng ghi lại lời trang) Phần lớn ốc đảo có nước từ mạch nước ngầm (tầng chứa nước dưới lòng đất). Nguồn (đã mở 25/11): National Geographic Education, "Oasis", https://education.nationalgeographic.org/resource/oasis/ (trang nói phần lớn ốc đảo được cấp nước từ các mạch nước ngầm gọi là tầng chứa nước).
> `fact` đổi 25/11 theo tester (LC1, LC2): bản trước "Tiny fish can live in some oasis ponds." · "Ở vài hồ nước trong ốc đảo có cả những chú cá nhỏ." có link hỏng, và không trang mở được nào nói có cá trong hồ ốc đảo (trang cá pupfish nói suối sa mạc ở Mỹ). Câu mới mang ý ví dụ một ("water from deep under the ground"), không còn được đọc; ý bất ngờ với bé: giữa sa mạc khô vẫn có nước, vì nước ở dưới đất. "Its" là ốc đảo của ô. Hợp ảnh (thấy mặt nước), không trùng câu chính ("An oasis has water and date palms."). Không câu Khởi động, Chơi, Quiz nào dựa vào ý cá ở hồ ốc đảo (đã rà 25/11).
image.brief: [ảnh] Một ốc đảo giữa sa mạc: hàng cây chà là xanh mọc quanh một hồ nước nhỏ, xung quanh là cát; chụp rộng, ảnh ngang, trời nắng; mặt nước phải nhìn thấy rõ (ảnh là đáp án câu q3 hỏi con vật tìm nước ở đâu); không có người, nhà, lều, xe, đường, lạc đà có yên, cây xương rồng hay chữ. Trang gốc ghi Xa-ha-ra hay Bắc Phi thì tốt, không bắt buộc (brief và alt không ghi tên nơi). Từ khoá tìm ảnh (EN): oasis date palms; oasis Sahara; oasis Libya
image.alt.en: Palm trees in the desert
image.alt.vi: Hàng cây chà là giữa sa mạc
examples.1.en: water from deep under the ground
examples.1.vi: nước từ sâu dưới lòng đất
examples.2.en: sweet dates grow on the palms
examples.2.vi: quả chà là ngọt mọc trên cây
examples.3.en: animals come here to drink
examples.3.vi: con vật tìm tới đây uống nước
> Hình gốc. `alt` không có chữ "water", vì ảnh là đáp án câu q3 ("Where can desert animals find water?"). Câu chính dạy sẵn chữ "water" cho câu q3 (dòng "Chữ cần dạy trước khi hỏi" ở `_topic.md`).
> Cây chà là chỉ làm cảnh (ranh giới *Cây quanh em*: không dạy bộ phận cây).
> [CẦN KIỂM] Nước ở ốc đảo phần lớn từ mạch nước ngầm; cây chà là mọc ở ốc đảo Xa-ha-ra; con vật tới ốc đảo uống nước.

#### group explore_camel
label.en: Camel
label.vi: Lạc đà
color: nau_dat
sentence.en: A camel can walk far on hot sand.
sentence.vi: Lạc đà đi được rất xa trên cát nóng.
fact.en: Its hump stores fat, like a lunchbox.
fact.vi: Bướu lạc đà chứa mỡ, như một hộp cơm mang theo.
> [CẦN KIỂM] Bướu lạc đà chứa mỡ, là nguồn năng lượng dự trữ cơ thể dùng dần khi thiếu thức ăn; bướu không chứa nước. Cách so "như hộp cơm mang theo" người chuyên môn xác nhận chấp nhận được. Nguồn (đã mở 25/11): San Diego Zoo Wildlife Alliance, "Camel", https://animals.sandiegozoo.org/animals/camel (trang nói lạc đà trữ mỡ, không trữ nước, trong bướu; mỡ thành nguồn năng lượng cho lạc đà). SK-111 giữ cờ: sự thật về bướu nguồn đỡ, nhưng chính dòng chờ người chuyên môn duyệt cách so "như hộp cơm mang theo".
> `fact` mang ý của ví dụ một ("its hump stores fat"), vì câu q6 (`camel_hump_water`) cần ý này (SK-070 B4). Câu không nói "không phải nước", để câu q6 vẫn bắt bé nghĩ; ý "thức ăn để dành" khớp gợi ý câu q6. Không so mỡ với người.
image.brief: [ảnh] Một con lạc đà một bướu đứng hoặc đi trên cát sa mạc, nhìn ngang, thấy cả con, rõ cái bướu, đôi chân dài và bàn chân; ảnh ngang có khoảng trống quanh con vật (dùng khung vuông Học, kệ Chơi, hình câu q6, từ camel và từ hump); không có yên, dây cương, dây buộc, chuông, khăn trang trí, người, xe, nhà, hàng rào hay chữ; không phải lạc đà hai bướu. Một con là tốt nhất; ảnh có nhiều con thì designer cắt một con. Ảnh khó: phần lớn ảnh lạc đà có người và yên cương. Từ khoá tìm ảnh (EN): Camelus dromedarius; dromedary desert; dromedary camel
image.alt.en: A camel on the sand
image.alt.vi: Lạc đà trên cát
examples.1.en: its hump stores fat
examples.1.vi: bướu lạc đà chứa mỡ
examples.2.en: wide feet for soft sand
examples.2.vi: bàn chân rộng, hợp với cát mềm
examples.3.en: most camels live with people
examples.3.vi: phần lớn lạc đà do người nuôi
> Hình gốc của cả chủ đề (bài 8 dùng lại ở câu w1, q1 và ảnh giỏ "Hot and dry" từ SK-071; bài này dùng ở ảnh giỏ "In the desert"). Ví dụ một dạy sẵn ý đúng của `camel_hump_water` trước câu q6 (dòng "Chữ cần dạy trước khi hỏi"). Ví dụ ba theo `_topic.md`: không gọi lạc đà là động vật hoang dã; ảnh không có người.
> Nói "mỡ" như một bộ phận giúp con vật; không so với người (mục An toàn).
> [CẦN KIỂM] Bướu lạc đà chứa mỡ, không chứa nước; lạc đà có bàn chân rộng, đi trên cát mềm không lún; lạc đà một bướu hầu như không còn sống hoang dã, phần lớn do người nuôi.

#### group explore_fennec
label.en: Fennec fox
label.vi: Cáo fennec
color: cham
sentence.en: Big ears help a fennec fox stay cool.
sentence.vi: Đôi tai to giúp cáo fennec mát mẻ.
fact.en: It sleeps under the sand all day.
fact.vi: Cả ngày, cáo fennec ngủ trong hang dưới cát.
> [CẦN KIỂM] Cáo fennec đào hang trong cát, ngủ trong hang ban ngày, ra ngoài ban đêm. Nguồn: Smithsonian's National Zoo, "Fennec fox", https://nationalzoo.si.edu/animals/fennec-fox · SK-111 giữ cờ: nguồn chỉ có tên trang, không câu trích hay lời trang.
> `fact` mang ý của ví dụ một (ý chính ba "Some animals hide from the sun all day"), vì ý chính này chỉ có ở `examples` (SK-070 B4). Không trùng `fact` thẻ ("It has the biggest ears of any fox.").
> **Ngoại lệ ghi ở TEMPLATE (25/11, tester Nên sửa 2):** `fact` này gần ý chính ba. Giữ, vì ý chính chỉ đọc ở Tổng kết (sau Quiz), ô Học không còn chỗ nào khác nói con vật trốn nắng, và câu chính ("Big ears help a fennec fox stay cool.") phải giữ cho bài 8 câu q5. Đổi sang ý khác thì bé không nghe ý chính ba trước Tổng kết. Câu cụ thể (cáo fennec ngủ dưới cát) vẫn là điều bé tò mò, không chép chữ của ý chính.
image.brief: [ảnh] Một con cáo fennec ngồi hoặc đứng trên cát, nhìn thẳng hoặc hơi nghiêng, thấy cả con, rõ đôi tai rất to và bộ lông màu cát; nền cát, không phải nền tuyết hay cỏ; ảnh ngang có khoảng trống quanh con vật (dùng khung vuông Học, kệ Chơi, thẻ hai lựa chọn câu q5, từ fennec fox, thẻ thưởng); con vật hoang dã: không chuồng, lưới, kính, vòng cổ, dây, tay người, nền gạch, cỏ trồng hay đồ chơi của sở thú, không chữ. Ảnh khó: nhiều ảnh cáo fennec chụp ở sở thú. Từ khoá tìm ảnh (EN): Vulpes zerda; fennec fox desert
image.alt.en: A sandy-coloured fox
image.alt.vi: Con cáo màu cát
examples.1.en: sleeps in a hole all day
examples.1.vi: ngủ trong hang suốt ban ngày
examples.2.en: comes out at night to eat
examples.2.vi: ban đêm mới ra ngoài kiếm ăn
examples.3.en: sandy fur, like the desert
examples.3.vi: bộ lông màu cát, giống sa mạc
> Hình gốc của cả chủ đề (bài 8 dùng lại ở kệ Chơi, câu q5). `alt` không có chữ "ears", vì bài 8 câu q5 hỏi "Which one has ears that keep it cool?" và ảnh này là đáp án.
> Ví dụ một, hai dạy ý chính ba (trốn nắng suốt ban ngày). Câu chính nói "giúp" (Duy chốt câu 5 = a).
> [CẦN KIỂM] Cáo fennec ngủ trong hang ban ngày, ra ngoài kiếm ăn ban đêm; tai to giúp toả bớt nhiệt; lông màu cát.

### new_words
id: c6db2b0e-59d2-4cdf-87d8-7a278616dcb3
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: desert, camel

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): hai giỏ "In the desert" · "Ở sa mạc" (cáo fennec, thằn lằn) và "In the Arctic" · "Ở Bắc Cực" (cáo Bắc Cực, gấu trắng). Bốn thẻ, hai và hai. Thẻ sai không vào giỏ; xếp hết bốn thẻ là xong.
> **Lệch luật "mỗi nhóm `required` một giỏ" (PM chốt qua đêm, Duy xem lại):** ba nhóm `required` cũ (tai to, có bướu, có vảy) mỗi nhóm chỉ có một con, và không có con nào khác có bướu để làm ảnh giỏ. Khay cũ thực ra chỉ hỏi "con nào sống ở sa mạc" (kệ chỉ có đúng ba món đúng). Bài là bài `apply`: so sa mạc với Bắc Cực của bài 1 (câu w3, q5: tai to của cáo fennec, tai nhỏ của cáo Bắc Cực). Vì vậy giỏ thứ hai lấy hai món bẫy Bắc Cực cũ (cáo Bắc Cực, gấu trắng) và gọi đúng nơi của chúng; hai bẫy kia (hươu cao cổ ở xavan, cá sấu ở sông) bỏ, không thành giỏ. Hai con cáo ở hai giỏ là chỗ bé cần nghĩ: cùng là cáo, khác tai, khác lông, khác nơi sống (ý chung bài 8 "cơ thể giúp con vật sống ở nơi đó"). Mọi thẻ đều có giỏ: không còn món bẫy.
> Ảnh giỏ: "In the desert" lấy ảnh ô Học "Camel" (lạc đà trên cát), nên bỏ thẻ lạc đà; ảnh này đã năm chỗ từ trước, thẻ cũ thành ảnh giỏ nên số chỗ không tăng. Ô "Sahara" (năm chỗ), "Oasis" (ba chỗ) không dùng được; ô "Fennec fox" là thẻ. "In the Arctic" dùng ảnh hải mã trên băng (ô Học bài 1, đã có ở câu q1 bài này), khác loài hai thẻ.
> **Thứ tự giỏ** (dòng này có từ 29/11; ghi rõ nhãn 29/11 chiều theo tester SK-071 mục d, thứ tự không đổi): giỏ "In the desert" mở trước (bài hôm nay, cát vàng và lạc đà dễ thấy nhất). Lúc giỏ này mở, chạm cáo Bắc Cực thì thẻ về kệ và bé nghe `feedback` "Look at its small ears and the snow.". "In the Arctic" là giỏ cuối.
> Ý của hai bẫy bỏ (hươu cao cổ, cá sấu không sống ở sa mạc) không là ý chính; câu q1 vẫn có lựa chọn sai rùa biển, hải mã (con vật nơi khác).

### tray
id: 8f3ec25f-e408-481b-aa52-e414b0865893
type: sort_into_groups
version: 1
prompt.en: Put each animal in its basket.
prompt.vi: Em xếp mỗi con vật vào đúng giỏ nhé.
messages.start.en: Does it live somewhere hot or cold?
messages.start.vi: Con này sống ở nơi nóng hay nơi lạnh nhỉ?
messages.done.en: Great! A fennec fox stays cool. An Arctic fox stays warm.
messages.done.vi: Tuyệt! Cáo fennec giữ được mát. Cáo Bắc Cực giữ được ấm.
> `prompt` sáu từ, `start` bảy từ, `done` mười một từ (hai câu ngắn, so hai con cáo như câu q5). Lời `balanced`, `has_limited` của khay SK-072 bỏ. Sinh lại clip `prompt`, `start`, `done` EN và VI.

#### group tray_in_desert
label.en: In the desert
label.vi: Ở sa mạc
color: vang_hoe
image.brief: Dùng lại hình `explore_camel`. Từ khoá tìm ảnh (EN): Camelus dromedarius
image.alt.en: A camel on the sand
image.alt.vi: Lạc đà trên cát

#### group tray_in_arctic
label.en: In the Arctic
label.vi: Ở Bắc Cực
color: cham
image.brief: Dùng lại hình `explore_walrus` ở bài `noi-song-tren-trai-dat/bac-cuc`. Từ khoá tìm ảnh (EN): walrus ice Odobenus
image.alt.en: A walrus resting on the ice
image.alt.vi: Hải mã nằm nghỉ trên băng

#### item tray_fennec
label.en: Fennec fox
label.vi: Cáo fennec
group: tray_in_desert
image.brief: Dùng lại hình `explore_fennec`. Từ khoá tìm ảnh (EN): Vulpes zerda
image.alt.en: A sandy-coloured fox
image.alt.vi: Con cáo màu cát
feedback.en: Look at its big ears and sandy fur.
feedback.vi: Em nhìn đôi tai to và bộ lông màu cát của nó.

#### item tray_fox
label.en: Arctic fox
label.vi: Cáo Bắc Cực
group: tray_in_arctic
image.brief: Dùng lại hình `explore_fox` ở bài `noi-song-tren-trai-dat/bac-cuc`. Từ khoá tìm ảnh (EN): Vulpes lagopus
image.alt.en: An Arctic fox in the snow
image.alt.vi: Cáo Bắc Cực trên tuyết
feedback.en: Look at its small ears and the snow.
feedback.vi: Em nhìn đôi tai nhỏ của nó, và tuyết quanh nó nữa.

#### item tray_lizard
label.en: Lizard
label.vi: Thằn lằn
group: tray_in_desert
image.brief: [ảnh] Một con thằn lằn đuôi gai nằm trên cát hoặc trên đá sa mạc, nhìn ngang, thấy cả con, rõ cái đuôi to phủ gai và lớp vảy; ảnh ngang có khoảng trống quanh con vật (dùng khung vuông kệ Chơi và thẻ ba lựa chọn rất ngang câu q1); con vật hoang dã: không bể kính, tay người, chậu, thảm lót, đèn sưởi hay chữ. Trông khác hẳn thằn lằn bóng ở câu w2. Trang gốc ghi Xa-ha-ra hay Bắc Phi thì tốt; brief và alt không ghi tên nơi. Từ khoá tìm ảnh (EN): Uromastyx; spiny-tailed lizard desert
image.alt.en: A spiny-tailed lizard
image.alt.vi: Con thằn lằn đuôi gai
feedback.en: Look at the ground under it.
feedback.vi: Em nhìn mặt đất bên dưới nó nhé.
> Hình gốc (câu q1; bài 8 dùng lại khoá `tray_lizard`, giữ nguyên). Thay bọ cạp của proposal (mục An toàn của `_topic.md`).
> [CẦN KIỂM] Thằn lằn đuôi gai (Uromastyx) sống ở sa mạc Bắc Phi, kể cả Xa-ha-ra; đuôi phủ gai.

#### item tray_bear
label.en: Polar bear
label.vi: Gấu trắng
group: tray_in_arctic
image.brief: Dùng lại hình `explore_bear` ở bài `noi-song-tren-trai-dat/bac-cuc`. Từ khoá tìm ảnh (EN): polar bear sea ice
image.alt.en: A polar bear on floating ice
image.alt.vi: Gấu trắng trên tảng băng trôi
feedback.en: Look at its thick white fur.
feedback.vi: Em nhìn bộ lông trắng và dày của nó nhé.
> `feedback` sáu tới tám từ EN, không gọi tên giỏ (không nói "desert", "Arctic"). Hai con cáo: trỏ đôi tai và nền ảnh (cát, tuyết), đúng điều câu q5 so; thằn lằn: trỏ mặt đất cát, đá; gấu trắng: trỏ bộ lông dày.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1 ba lựa chọn; q3, q5 hai lựa chọn), `true_false` (q2 Sai, q6 Sai), `order_sequence` (q4, ba thẻ).
> Hình câu `single_choice` và `order_sequence` là hàng rào tre trung tính. Câu nào cũng tự đủ nghĩa khi chỉ nghe.
> Ranh giới Oak: không câu nào hỏi lạc đà sống ở đâu (cặp lạc đà với sa mạc của quiz Oak Science); lạc đà chỉ ở câu q6 (bướu) và ảnh giỏ "In the desert" ở Chơi (SK-071; trước là món kệ). Không câu xương rồng, không câu con người (quiz Oak Địa lý).
> Không câu nào dựa vào ảnh sa mạc ban đêm (không có ảnh).

### q1
id: 4c284840-0027-425d-8dc5-aced7a0eb96b
format: single_choice
version: 1
dok: 1
prompt.en: Which animal lives in the desert?
prompt.vi: Con nào sống ở sa mạc?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of a hot, dry place with sand.
hint.vi: Em nghĩ tới một nơi nóng, khô, nhiều cát nhé.
explanation_correct.en: Yes! It rests on hot, dry ground.
explanation_correct.vi: Đúng rồi! Nó nằm nghỉ trên nền đất nóng và khô.
explanation_wrong.en: The answer is the lizard. It lives in hot, dry places.
explanation_wrong.vi: Đáp án là con thằn lằn. Thằn lằn sống ở nơi nóng và khô.
> Hai lựa chọn sai là con vật của hai nơi nhiều nước bé đã học (hải mã ở bài 1, rùa biển ở bài 5); đáp án là món bé vừa gặp ở kệ Chơi, không phải ảnh mới duy nhất.
> dựa trên ô Sahara (câu chính "dry, sandy desert") và thẻ Chơi: thằn lằn ở giỏ "In the desert". SK-162: giải thích đúng đổi từ "đuôi gai" (không ở ô nào) sang lý do thấy được trong hình.

#### option q1_walrus
correct: false
feedback.en: A walrus rests on cold sea ice.
feedback.vi: Hải mã nằm nghỉ trên băng biển lạnh.
label.en: walrus
label.vi: hải mã
image.brief: Dùng lại hình `explore_walrus` ở bài `noi-song-tren-trai-dat/bac-cuc`. Từ khoá tìm ảnh (EN): walrus ice Odobenus
image.alt.en: A walrus resting on the ice
image.alt.vi: Hải mã nằm nghỉ trên băng

#### option q1_turtle
correct: false
feedback.en: A sea turtle swims in the wide sea.
feedback.vi: Rùa biển bơi ngoài biển rộng.
label.en: sea turtle
label.vi: rùa biển
image.brief: Dùng lại hình `tray_sea_turtle` ở bài `noi-song-tren-trai-dat/bien-va-dai-duong`. Từ khoá tìm ảnh (EN): Chelonia mydas
image.alt.en: A sea turtle swimming
image.alt.vi: Rùa biển đang bơi

#### option q1_lizard
correct: true
label.en: lizard
label.vi: thằn lằn
image.brief: Dùng lại hình `tray_lizard`. Từ khoá tìm ảnh (EN): Uromastyx
image.alt.en: A spiny-tailed lizard
image.alt.vi: Con thằn lằn đuôi gai

### q2
id: e8c8d51a-16b9-4468-becd-498db1244d49
format: true_false
version: 2
dok: 1
> dựa trên ô Sahara (`fact` "At night, the sand can get cold.")
> SK-193 (22/12): câu cũ ("Deserts get lots of rain.") quá dễ đoán là Sai.
prompt.en: At night, desert sand can get cold.
prompt.vi: Ban đêm, cát sa mạc có thể lạnh.
image.brief: Dùng lại hình `explore_sahara`. Từ khoá tìm ảnh (EN): Sahara dunes
image.alt.en: Big sand dunes in the Sahara
image.alt.vi: Những đồi cát lớn ở Xa-ha-ra
answer: true
hint.en: Think: is the Sun out at night?
hint.vi: Em nghĩ xem ban đêm có Mặt Trời không nhé.
explanation_correct.en: Yes! The heat leaves after sunset.
explanation_correct.vi: Đúng rồi! Mặt Trời lặn, hơi nóng bay đi.
explanation_wrong.en: This is true. The Sun is gone then.
explanation_wrong.vi: Câu này đúng. Lúc đó không còn Mặt Trời.
feedback_false.en: Hot sand cools down after dark.
feedback_false.vi: Trời tối, cát nóng nguội dần.

### q3
id: 96074282-2e73-4aea-8cec-7c12cf34921e
format: single_choice
version: 2
dok: 1
> dựa trên ô Camel (câu chính "A camel can walk far on hot sand.")
> SK-193 (22/12): câu cũ (cáo fennec trốn nắng) có hai lựa chọn và cùng đáp án với q5.
prompt.en: Which one can carry you across a desert?
prompt.vi: Con nào chở em qua sa mạc được?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of a hump on its back.
hint.vi: Em nghĩ tới cái bướu trên lưng nhé.
explanation_correct.en: Yes! A camel can walk far without water.
explanation_correct.vi: Đúng rồi! Lạc đà đi xa mà chưa cần uống nước.
explanation_wrong.en: The answer is the camel. It needs little water.
explanation_wrong.vi: Đáp án là lạc đà. Lạc đà cần ít nước.

#### option q3_elephant
correct: false
feedback.en: An elephant drinks lots of water each day.
feedback.vi: Mỗi ngày voi uống rất nhiều nước.
label.en: elephant
label.vi: con voi
image.brief: Dùng lại hình `q3_elephant` ở bài `goi-ten-va-nhom-dong-vat/con-vat-an-gi`. Từ khoá tìm ảnh (EN): elephants in water
image.alt.en: Two big grey animals in water
image.alt.vi: Hai con vật to màu xám dưới nước

#### option q3_camel
correct: true
label.en: camel
label.vi: lạc đà
image.brief: Dùng lại hình `q1_camel` ở bài `noi-song-tren-trai-dat/moi-con-vat-mot-noi-song`. Từ khoá tìm ảnh (EN): camel on sand
image.alt.en: A tall animal on the sand
image.alt.vi: Con vật cao trên cát

#### option q3_buffalo
correct: false
feedback.en: A buffalo needs wet mud to stay cool.
feedback.vi: Trâu cần bùn ướt để mát người.
label.en: buffalo
label.vi: con trâu
image.brief: Dùng lại hình `q1_buffalo` ở bài `chuoi-thuc-an/moi-loai-mot-vai`. Từ khoá tìm ảnh (EN): water buffalo
image.alt.en: A dark animal with big horns
image.alt.vi: Con vật sẫm màu, sừng to

### q4
id: c1edc6d9-6091-4ab4-9404-53d1fd770788
format: order_sequence
version: 1
dok: 2
prompt.en: Order from driest to wettest.
prompt.vi: Xếp từ khô nhất tới ướt nhất.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
answer: q4_desert, q4_savanna, q4_rainforest
hint.en: Think about how much rain each place gets.
hint.vi: Em nghĩ xem mỗi nơi có nhiều mưa hay ít mưa nhé.
explanation_correct.en: Yes! The savanna has rainy and dry seasons.
explanation_correct.vi: Đúng rồi! Đồng cỏ xavan có mùa mưa và mùa khô.
explanation_wrong.en: The order is desert, savanna, rainforest. Each place gets more rain.
explanation_wrong.vi: Thứ tự là sa mạc, đồng cỏ xavan, rừng mưa nhiệt đới. Nơi sau mưa nhiều hơn nơi trước.
> DOK 2, câu `apply`: so sánh ba nơi sống của ba bài (bài 3 "rất mưa", bài 6 "mùa mưa và mùa khô", bài 7 "hiếm khi có mưa") theo lượng mưa. Chỉ một thứ tự đúng. Thẻ trong file không theo thứ tự đúng.
> Giải thích đúng nói vì sao xavan đứng giữa (có mùa mưa, cũng có mùa khô). Ba cảnh cùng cắt vuông, cùng cỡ.
> [CẦN KIỂM] Đồng cỏ xavan mưa nhiều hơn sa mạc, ít hơn rừng mưa nhiệt đới.
> dựa trên ô Sahara (câu chính "dry, sandy desert").
> ôn bài dong-co-xavan, ô Dry season (câu chính "In the dry season, the grass turns yellow."; Ý chính hai: mùa mưa và mùa khô)
> ôn bài rung-mua-nhiet-doi, ô Hot, rainy forest (câu chính "Hot, rainy forests are called rainforests.")
> pm 10/12: không miễn K10; ba nơi, ba dòng nguồn. SK-162 K13: giải thích sai có thêm câu quan hệ ("Each place gets more rain.").

#### item q4_rainforest
label.en: rainforest
label.vi: rừng mưa nhiệt đới
image.brief: Dùng lại hình `explore_vietnam` ở bài `noi-song-tren-trai-dat/rung-mua-nhiet-doi`. Từ khoá tìm ảnh (EN): Cat Tien forest
image.alt.en: Tall trees in a thick forest
image.alt.vi: Cây cao trong khu rừng rậm

#### item q4_desert
label.en: desert
label.vi: sa mạc
image.brief: Dùng lại hình `explore_sahara`. Từ khoá tìm ảnh (EN): Sahara dunes
image.alt.en: Big sand dunes in the Sahara
image.alt.vi: Những đồi cát lớn ở Xa-ha-ra

#### item q4_savanna
label.en: savanna
label.vi: đồng cỏ xavan
image.brief: Dùng lại hình `explore_savanna` ở bài `noi-song-tren-trai-dat/dong-co-xavan`. Từ khoá tìm ảnh (EN): savanna acacia tree
image.alt.en: A wide plain with a few trees
image.alt.vi: Đồng bằng rộng có vài cây

### q5
id: a2dc2113-fa18-4552-94d6-15e8d908ca7a
format: single_choice
version: 2
dok: 2
prompt.en: Which animal can live in the hot desert?
prompt.vi: Con nào sống được ở sa mạc nóng?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look at each animal's ears.
hint.vi: Em nhìn đôi tai của mỗi con nhé.
explanation_correct.en: Yes! Its big ears let heat out.
explanation_correct.vi: Đúng rồi! Đôi tai to giúp nó toả bớt nóng.
explanation_wrong.en: The answer is the fennec fox. Big ears keep it cool.
explanation_wrong.vi: Đáp án là cáo fennec. Đôi tai to giúp cáo mát mẻ.
> DOK 2, câu `apply`: so hai con cáo (cùng là cáo, khác tai, khác lông) rồi suy ra con nào hợp nơi nóng, dùng câu chính ô "Fennec fox" và câu w3 (cáo Bắc Cực tai nhỏ). Gợi ý trỏ tới bằng chứng nhìn thấy (tai), không nói tai nào hợp nơi nào.
> Hai ảnh khác nhau rõ bằng mắt (lông trắng trên tuyết, lông màu cát trên cát). `alt` của đáp án không có chữ "desert", "hot".
> `explanation_correct.en` sửa 16/11 (tester n1): bản trước mở đầu "It" không có chủ ngữ, trong khi VI gọi tên cáo fennec; nay EN cũng gọi tên (tám từ sau "Yes!"), VI giữ nguyên.
> dựa trên ô Fennec fox (câu chính "Big ears help a fennec fox stay cool.") và ôn bài bac-cuc, ô Arctic fox (tai nhỏ).

#### option q5_fox
correct: false
feedback.en: An Arctic fox's thick fur keeps it warm.
feedback.vi: Bộ lông dày giữ ấm cho cáo Bắc Cực.
label.en: Arctic fox
label.vi: cáo Bắc Cực
image.brief: Dùng lại hình `explore_fox` ở bài `noi-song-tren-trai-dat/bac-cuc`. Từ khoá tìm ảnh (EN): Vulpes lagopus
image.alt.en: An Arctic fox in the snow
image.alt.vi: Cáo Bắc Cực trên tuyết

#### option q5_fennec
correct: true
label.en: fennec fox
label.vi: cáo fennec
image.brief: Dùng lại hình `explore_fennec`. Từ khoá tìm ảnh (EN): Vulpes zerda
image.alt.en: A sandy-coloured fox
image.alt.vi: Con vật màu cát, đôi tai to

#### option q5_reindeer
correct: false
feedback.en: A reindeer has thick fur for the cold.
feedback.vi: Tuần lộc có lông dày để chống rét.
label.en: reindeer
label.vi: tuần lộc
image.brief: Dùng lại hình `q4_reindeer` ở bài `noi-song-tren-trai-dat/bac-cuc`. Từ khoá tìm ảnh (EN): reindeer
image.alt.en: An animal with antlers on cold land
image.alt.vi: Con vật có gạc trên vùng đất lạnh

### q6
id: 75305184-5957-4458-9eca-0966519ad164
format: true_false
version: 2
dok: 2
misconception: camel_hump_water
prompt.en: A camel's hump has fat inside.
prompt.vi: Trong bướu lạc đà có mỡ.
image.brief: Dùng lại hình `explore_camel`. Từ khoá tìm ảnh (EN): Camelus dromedarius
image.alt.en: A camel on the sand
image.alt.vi: Lạc đà trên cát
answer: true
hint.en: Think about food for very long walks.
hint.vi: Em nghĩ tới thức ăn cho những chuyến đi rất xa nhé.
explanation_correct.en: Yes! The fat is food for later.
explanation_correct.vi: Đúng rồi! Mỡ là thức ăn để dành.
explanation_wrong.en: This is true. The hump stores fat.
explanation_wrong.vi: Câu này đúng. Bướu lạc đà chứa mỡ.
feedback_false.en: Remember the lunchbox a camel carries.
feedback_false.vi: Em nhớ hộp cơm lạc đà mang theo nhé.
> Câu misconception (`camel_hump_water`), bằng hình, DOK 2: bé đã nghe "lạc đà trữ nước trong bướu" sẽ chạm ngón cái lên. Bé áp điều đã học (`fact` ô "Camel": "Its hump stores fat, like a lunchbox.", từ SK-070; trước là ví dụ một) để bác câu nói. Câu chỉ kiểm một việc: trong bướu có gì.
> Hình là lạc đà đứng trên cát, thấy bướu; ảnh không làm bằng chứng cho phía nào. Gợi ý là cách nghĩ (mỡ là thức ăn để dành cho chuyến đi xa), không trỏ tới ô "Camel" (`fact` của ô là phán quyết, từ SK-070; trước là ví dụ một). Phản hồi nói chỗ nước thật sự đi vào (lạc đà uống rất nhiều một lần), không lặp ý gợi ý.
> `explanation_correct` đứng một mình được, đúng chữ `correction.en` ở `_topic.md`: "A camel keeps water in its hump." → "A camel's hump is full of fat.".
> [CẦN KIỂM] Bướu lạc đà chứa mỡ, là thức ăn để dành khi đi xa; lạc đà uống được rất nhiều nước trong một lần.
> dựa trên ô Camel (`fact` "Its hump stores fat, like a lunchbox.").

## Từ vựng

### desert
id: 0147a533-7c0d-4ba7-b578-aaa8d1d29e9b
tier: core
term.en: desert
term.vi: sa mạc
example.en: A desert gets very little rain.
example.vi: Sa mạc có rất ít mưa.
image.brief: Dùng lại hình `explore_sahara`. Từ khoá tìm ảnh (EN): Sahara dunes
image.alt.en: Big sand dunes in the Sahara
image.alt.vi: Những đồi cát lớn ở Xa-ha-ra

### camel
id: a426bc77-f617-4164-b5e0-dd470c146dc9
tier: core
term.en: camel
term.vi: lạc đà
example.en: A camel has long legs and wide feet.
example.vi: Lạc đà có chân dài và bàn chân rộng.
image.brief: Dùng lại hình `explore_camel`. Từ khoá tìm ảnh (EN): Camelus dromedarius
image.alt.en: A camel on the sand
image.alt.vi: Lạc đà trên cát

### hump
id: 57761682-165f-4e31-85b5-1c51d04fbea2
tier: extra
term.en: hump
term.vi: bướu
example.en: This camel has one big hump.
example.vi: Con lạc đà này có một cái bướu to.
image.brief: Dùng lại hình `explore_camel`. Từ khoá tìm ảnh (EN): Camelus dromedarius
image.alt.en: A camel on the sand
image.alt.vi: Lạc đà trên cát
> Cùng ảnh với từ `camel` (bảng Hình dùng chung ở `_topic.md`); designer có thể làm mục cắt riêng thấy rõ cái bướu.

### oasis
id: db9acb78-615d-4a2d-9639-c431c5a3894e
tier: extra
term.en: oasis
term.vi: ốc đảo
example.en: Date palms grow at the oasis.
example.vi: Cây chà là mọc ở ốc đảo.
image.brief: Dùng lại hình `explore_oasis`. Từ khoá tìm ảnh (EN): oasis date palms
image.alt.en: Palm trees in the desert
image.alt.vi: Hàng cây chà là giữa sa mạc

### fennec_fox
id: 4c75d973-c907-4351-b3da-577b7665e21a
tier: extra
term.en: fennec fox
term.vi: cáo fennec
example.en: A fennec fox has very big ears.
example.vi: Cáo fennec có đôi tai rất to.
image.brief: Dùng lại hình `explore_fennec`. Từ khoá tìm ảnh (EN): Vulpes zerda
image.alt.en: A sandy-coloured fox
image.alt.vi: Con cáo màu cát

## Thưởng

### fennec_card
id: 1c1a0686-2ca0-4f43-b39d-0adbcf5342f8
set: animals
rarity: common
name.en: Fennec fox
name.vi: Cáo fennec
tag.en: Sleeps in the day
tag.vi: Ngủ ban ngày
fact.en: It has the biggest ears of any fox.
fact.vi: Cáo fennec có đôi tai to nhất trong các loài cáo.
image.brief: Dùng lại hình `explore_fennec`. Từ khoá tìm ảnh (EN): Vulpes zerda
image.alt.en: A sandy-coloured fox
image.alt.vi: Con cáo màu cát
> [CẦN KIỂM] Cáo fennec có đôi tai to nhất trong các loài cáo (so với cỡ thân).
> Bộ `set: animals` đã có; cáo fennec chưa có thẻ.

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q3, q5, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** toàn ảnh chụp thật. Không bản đồ, không quả địa cầu. Không người, không người cưỡi lạc đà, không yên cương. Không xương rồng. Không ảnh đồi cát Việt Nam làm sa mạc. Không ảnh sa mạc ban đêm, không chuột nhảy, không bọ cạp, không linh dương Dorcas.
- **Ảnh mới (năm):** đồi cát Xa-ha-ra (`explore_sahara`); ốc đảo có cây chà là và mặt nước (`explore_oasis`); lạc đà một bướu không yên cương (`explore_camel`); cáo fennec trên cát (`explore_fennec`); thằn lằn đuôi gai (`tray_lizard`). Năm ảnh đều là hình gốc của cả chủ đề (bảng Hình dùng chung ở `_topic.md`): giữ đúng key và `alt`.
- **Ảnh dùng lại:**
  - trong chủ đề: `explore_fox` bài 1 (w3, kệ Chơi, q5); `explore_walrus` bài 1 (q1); `explore_bear` bài 1 (gấu trắng: kệ Chơi) và `tray_croc` bài 1 (cá sấu: kệ Chơi), từ 16/11 thay `tray_arctic` của *Bề mặt Trái Đất* và `q1_reptiles` của *Khủng long*; `explore_trees` bài 3 (w1); `explore_vietnam` bài 3 (q4); `tray_sea_turtle` bài 5 (q1); `explore_herd` bài 6 (w1); `explore_savanna` bài 6 (q4);
  - chủ đề khác: *Bề mặt Trái Đất* bài hai `tray_africa` (hươu cao cổ: kệ Chơi); *Khủng long* `w3_lizard` (thằn lằn bóng: w2); *Gọi tên và nhóm động vật* `w1` (hàng rào tre: hình câu w1, q1, q3, q4, q5).
- **Một ảnh, nhiều khung** (làm mục `crop` riêng cho từng khung):
  - đồi cát Xa-ha-ra: ngang (Học, q2, từ), thẻ hai lựa chọn 17:10 (q3), vuông (q4);
  - ốc đảo: ngang (Học, từ), 17:10 (q3), mặt nước phải còn thấy trong khung 17:10;
  - lạc đà: vuông (Học, kệ Chơi), hình câu q6, từ `camel` và `hump`;
  - cáo fennec: vuông (Học, kệ Chơi, thẻ thưởng), 17:10 (q5), từ;
  - thằn lằn đuôi gai: vuông (kệ Chơi), thẻ ba lựa chọn rất ngang 5:2 (q1);
  - câu q4: ba cảnh vuông cùng cỡ (đồi cát, đồng cỏ xavan, rừng mưa); đồng cỏ xavan phải thấy rõ cỏ và cây để khác hẳn đồi cát.
- **Ảnh khó:**
  - lạc đà: phần lớn ảnh có người, yên, dây cương; chọn ảnh lạc đà thả rông, không đồ trên mình;
  - cáo fennec: nhiều ảnh ở sở thú (lưới, kính, nền gạch); chọn ảnh nền cát;
  - ốc đảo: nhiều ảnh có nhà, làng, đường; cần thấy mặt nước;
  - đồi cát: trang gốc phải ghi Xa-ha-ra; không thì sửa `alt` ở mọi chỗ dùng (ghi trong brief) và nhãn câu q3;
  - thằn lằn đuôi gai: nhiều ảnh nuôi trong bể kính.
- **Cần kiểm ảnh dùng lại (xong 16/11):** `q1_reptiles` (*Khủng long*) há miệng thấy răng; designer đã đổi sang ảnh cá sấu Xiêm miệng khép (`tray_croc` bài 1).
- **Màu:** Học: Xa-ha-ra `vang_hoe`, ốc đảo `gi_dong`, lạc đà `nau_dat`, cáo fennec `cham`. Giỏ (SK-071, 29/11): "In the desert" `vang_hoe`, "In the Arctic" `cham`. (Khay cũ: tai to `vang_hoe`, có bướu `nau_dat`, có vảy `gi_dong`, không sống ở sa mạc `do_son`.)
- **Màn giỏ (SK-071 bước 2):** "In the desert" là ảnh lạc đà trên cát của ô Học "Camel" (thẻ: cáo fennec, thằn lằn), dùng mục `crop` vuông cũ của thẻ lạc đà; "In the Arctic" là ảnh hải mã nằm trên băng của bài 1 (thẻ: cáo Bắc Cực, gấu trắng). Mục ảnh `tray.tray_camel` của bài này đổi thành mục giỏ `tray.tray_in_desert` (cùng ảnh, cùng crop); `tray.tray_giraffe`, `tray.tray_croc` của bài này không còn chỗ nào trỏ tới (khoá gốc ở bài khác còn nguyên).
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; chốt sau khi phiên chính chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `explore_camel` lạc đà | ô Học, giỏ "In the desert", q6, từ `camel`, từ `hump` | 5 (thẻ cũ thành ảnh giỏ, không tăng; quá luật 7 từ trước, SK-077) |
  | `bac-cuc/explore_walrus` hải mã | q1_walrus, giỏ "In the Arctic" | 2 |
  | `explore_fennec` cáo fennec | ô Học, thẻ, q5_fennec, từ `fennec_fox`, thẻ thưởng | 5 (quá luật 7 từ trước; SK-077) |
  | `bac-cuc/explore_fox` cáo Bắc Cực | w3, thẻ, q5_fox | 3 |
  | `tray_lizard` thằn lằn | thẻ, q1_lizard | 2 |
  | `bac-cuc/explore_bear` gấu trắng | thẻ | 1 |
  | `explore_sahara`, `explore_oasis` | ô Học, câu hỏi, từ | 5 và 3 (không dùng ở giỏ) |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (desert, camel). Chơi `sort_into_groups` (SK-071 bước 2): hai giỏ (`tray_in_desert`, `tray_in_arctic`, theo thứ tự mở), bốn thẻ (hai, hai), không món bẫy. Khởi động `single_choice` (w1, hai lựa chọn), `true_false` (w2 Đúng, w3 Đúng). Quiz `single_choice` (q1 ba lựa chọn; q3, q5 hai lựa chọn), `true_false` (q2 Sai, q6 Sai), `order_sequence` (q4, ba thẻ, `answer: q4_desert, q4_savanna, q4_rainforest`). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`camel_hump_water`). Không có `labels` ở câu `true_false`.
- **Vị trí đáp án:** app xáo lựa chọn (SK-047). Thứ tự trong file theo bảng ở `_topic.md`: w1 đáp án ở chỗ hai (trên hai), q1 chỗ ba, q3 chỗ một (trên hai), q5 chỗ hai (trên hai). Thẻ `order_sequence` trong file không theo thứ tự đúng.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "In the desert" mở; chạm Cáo Bắc Cực → thẻ về kệ, đọc `feedback` ("Look at its small ears and the snow."); chạm Cáo fennec, Thằn lằn → giỏ đóng, giỏ "In the Arctic" mở; chạm Cáo Bắc Cực, Gấu trắng → `done` và mũi tên sang Quiz.
- **Khởi động trỏ sang bài khác:** w1 → `noi-song-tren-trai-dat/dong-co-xavan` (bài 6), w3 → `noi-song-tren-trai-dat/bac-cuc` (bài 1): hai bài này cần có id trước, chạy `ids` theo thứ tự bài; w2 → `goi-ten-va-nhom-dong-vat/chim-va-bo-sat` (đã có id).
- **Key thẻ khác key giỏ:** giỏ `tray_in_desert`, `tray_in_arctic`; thẻ `tray_fennec`, `tray_fox`, `tray_lizard`, `tray_bear`. Bỏ `tray_camel`, `tray_giraffe`, `tray_croc` (SK-071; không bài nào dùng lại ba khoá này của bài 7; `tray_lizard` bài 8 dùng lại, giữ).
- **Từ EN có thể ngoài Starters/Movers:** desert, Sahara, oasis, date palms, dunes, camel, hump, fat, fennec fox, Arctic fox, lizard, scales, reptiles, spiny, wildebeest, herd, sloth, walrus, sea turtle, savanna, rainforest, rare, huge. Nghe thử giọng EN đọc "Sahara", "oasis", "fennec"; giọng VI đọc "Xa-ha-ra", "cáo fennec", "ốc đảo".
