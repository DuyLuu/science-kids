---
id: 4ec1578d-9595-4d16-9082-8a68703f8af6
topic: thoi-tiet-va-thien-tai
slug: sat-lo-dat-va-lu-quet
order: 5
stage: review
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: Landslides and flash floods
vi: Sạt lở đất và lũ quét
> Đúng từng chữ danh mục SK-062 bảng 1b (#5 bài 5). Bài mới của SK-063, đứng ở chỗ bài lưu kho `05-an-toan-khi-co-bao-lu.md` (file đó giữ nguyên, `archived: true`).

## Mục tiêu
en: I can explain why landslides and flash floods happen.
vi: Em giải thích được vì sao có sạt lở đất và lũ quét.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-063, ngày 22/11/2026. Mọi dòng `id:` để trống. Phiên chính chạy `ids` cho bài này sau `_topic.md` (misconception mới `trees_make_hills_slide`).
> Bài cuối chủ đề (`review`): dạy một hiện tượng mới (sạt lở, lũ quét) và ôn trộn cả chủ đề: Khởi động hỏi lại câu "Em nghĩ sao?" của bài một (w1, ôn bài bốn), ôn bài ba (w2); câu q2 có thẻ hạn hán (bài bốn), câu q4 so suối với sông (bài bốn), câu q5 đưa ý "mưa ở nơi xa" của bài bốn sang lũ quét; kệ Chơi có món "Bão đang tới" (bài ba).
> Nối *Đá và đất* bài 6 *Đá bị bào mòn theo thời gian* (SK-063 bảng A), không dạy lại: bài này không dùng chữ "phong hoá", "xói mòn". SK-137 bỏ ví dụ nối ở ô "Rễ cây"; SK-139 (08/12, content-editor H): **chỗ nối nay ở *Đá và đất* 06**, ví dụ ba ô "Erosion" ("a landslide in heavy rain is much faster") so xói mòn từ từ với sạt lở rất nhanh, và câu Khởi động w3 của bài đó (`recall_from` bài này) hỏi rễ giữ đất. *Đá và đất* đứng sau chủ đề này, nên bài này không có câu Khởi động trỏ sang đó.
> G3: câu an toàn của bài lưu kho (nghe lời người lớn, tránh xa nước chảy xiết) chỉ ở ô "Cùng người lớn"; không câu Khởi động, Quiz nào hỏi về an toàn. Không có người, nhà sập trong chữ hay hình.

## Ý chính
1.en: Heavy rain can make a steep hillside slide down.
1.vi: Mưa lớn có thể làm sườn đồi dốc sạt xuống.
2.en: Rain water rushes down very fast. We call it a flash flood.
2.vi: Nước mưa đổ xuống rất nhanh, rất mạnh. Ta gọi đó là lũ quét.
3.en: Tree roots hold the soil together.
3.vi: Rễ cây giữ chặt đất lại với nhau.
> Ba ý đi từ hai hiện tượng nhìn thấy được (sườn đồi sạt, nước đổ ào xuống suối), tới điều ẩn dưới đất (rễ cây giữ đất).
> [CẦN KIỂM] Mưa lớn, kéo dài làm đất trên sườn dốc ngấm đầy nước, nặng thêm và mất độ bám, nên trượt xuống. Lũ quét là lũ lên rất nhanh, thường trong vòng vài giờ sau mưa lớn, ở vùng núi dốc, suối hẹp. Rễ cây, rễ cỏ giữ lớp đất mặt; rừng làm giảm sạt lở nông (sạt lở sâu thì rễ không giữ được). Chữ cho trẻ là cách nói giản lược.
> K1–K16 (SK-137, 08/12): bậc viết lại chữ (tự chấm trước: trượt K4, K5, K10, K13, K15); giữ ý chính, nhãn, câu chính các ô, thứ tự và khoá ô (app test `KeyPointPicturesTests` ghép ý chính [1,2,3] và `SK047FlowUITests` mở bài này), Chơi, ảnh, đáp án, lựa chọn, từ vựng; trước trượt 5/16 → sau 0/16. K14 tay = 3 (landslide, flash flood, root; `slope`, `mud` là từ đời thường, tier extra, đề nghị dev xem). K4: đất ngấm nước nặng như miếng bọt biển ướt (ô Sạt lở đất), rễ toả như tấm lưới (ô Rễ cây, đã có). K5: trục ở dưới `## Học`; ô cuối "Steep places" trả lời; ví dụ một ô Lũ quét là câu hỏi dẫn "so what holds the soil in place?" nối sang ô Rễ cây. K10: Khởi động và Quiz hỏi điều Học nói; w2 nay nhắc bão mất nước biển ấm (bài ba). K13: mọi giải thích có "so", "but" hoặc so sánh. K15: ba ví dụ mỗi ô. K16: không số (đã bỏ chữ số nếu có).
> Vòng 2 (08/12, theo tester và pm). K14: `steep` nhận ở mức bài theo pm (tính từ quen với bé bảy tới chín tuổi, không phải khái niệm của bài; không đưa vào danh sách chung); bỏ vocab `slope`; còn landslide, flash flood, roots = 3. K8: ý chính 2 và câu q2 đổi sang tả trước, tên sau ("Rain water rushes down very fast. We call it a flash flood."); q2 cùng nghĩa nên `version` 1 giữ. K10: ví dụ một ô Lũ quét thêm "far up the mountain" (nền cho q5), giải thích q4 nói "valleys" như ô. K13: q3, q4 `explanation_correct` có "so". K11 (nhẹ, ghi nợ theo pm): q3 giữ lựa chọn "flat rice fields", "calm lakes" vì đổi cần ảnh mới.
> Soát K5, K8, K10, K13 (08/12): K5 đạt; K8 đạt (đã đổi khuôn ở vòng 2); K10 đạt; K13 đạt. Câu EN ≤ 10 từ đã đếm tay ở mọi câu đã đổi.

## Khởi động

> Ba câu, ba mốc, DOK một, mọi câu có hình:
> - w1 ôn bài bốn (một ngày): câu "Em nghĩ sao?" của bài một, hỏi lại dạng Đúng/Sai (đáp án Sai) để bé tự thấy mình đã sửa được `flood_only_where_it_rains`. Không gắn key (luật chỉ đếm câu misconception ở Quiz). Câu này trước ở bài lưu kho (w2), nay chuyển sang đây.
> - w2 ôn bài ba (hai ngày): vào đất liền bão yếu dần. Giải thích khi đúng bắc cầu sang bài này (mưa bão vẫn làm đồi núi ngấm nước).
> - w3 ôn *Bề mặt Trái Đất* bài một (khoảng một tháng): ngọn núi. Giải thích khi đúng bắc cầu sang ô "Sạt lở đất" (sườn núi dốc). Gợi ý đủ để bé chưa học chủ đề đó vẫn làm được.

### w1
id: df9d6b0f-fbdd-41bc-86a9-d72f20c67f2c
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: thoi-tiet-va-thien-tai/lu-lut-va-han-han
prompt.en: A river can only flood when it rains right here.
prompt.vi: Sông chỉ dâng lũ khi mưa ngay chỗ mình.
image.brief: Dùng lại hình `q6` ở bài `thoi-tiet-va-thien-tai/lu-lut-va-han-han`.
image.alt.en: A brown river on a sunny day
image.alt.vi: Dòng sông nước nâu ngày nắng
answer: false
hint.en: Think of rain falling on faraway mountains.
hint.vi: Em nghĩ tới mưa rơi trên núi ở rất xa nhé.
explanation_correct.en: Rivers carry far-away rain, so they can flood here.
explanation_correct.vi: Sông mang nước mưa từ xa về, nên sông có thể dâng lũ ở đây.
explanation_wrong.en: The river carries rain from the mountains to here.
explanation_wrong.vi: Dòng sông mang nước mưa từ núi về tới đây.
feedback_true.en: A river brings water from places far away.
feedback_true.vi: Sông mang nước từ những nơi rất xa về.
> Câu giữ đúng chữ `statement` của `flood_only_where_it_rains`; câu khẳng định, không có "not", nên khi đáp án là Sai bé không phải nghĩ qua phủ định hai lần. Giải thích khi đúng đứng một mình được.
> Gợi ý không trỏ lời Na ở câu q6 bài bốn (lời Na là phán quyết, SK-047); trỏ bằng chứng (mưa trên núi xa).

### w2
id: af0db533-24da-4609-b614-f9d37a95e88c
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: thoi-tiet-va-thien-tai/mua-mua-bao
prompt.en: Over land, a typhoon slowly gets weaker.
prompt.vi: Vào đất liền, bão yếu dần.
image.brief: Dùng lại hình `explore_storm` ở bài `thoi-tiet-va-thien-tai/mua-mua-bao`.
image.alt.en: A seaside village in a storm
image.alt.vi: Làng ven biển trong cơn bão
answer: true
hint.en: Think of what a typhoon needs to grow.
hint.vi: Em nghĩ xem bão cần gì để lớn mạnh nhé.
explanation_correct.en: Over land it loses its warm water, so it weakens.
explanation_correct.vi: Trên đất liền bão mất nước biển ấm, nên yếu dần.
explanation_wrong.en: Land has no warm sea water to feed it.
explanation_wrong.vi: Đất liền không có nước biển ấm nuôi bão.
feedback_false.en: Mountains and dry land slow a typhoon down.
feedback_false.vi: Núi và đất liền làm bão yếu dần.
> Câu giữ đúng chữ ý chính ba bài ba. Hình câu hỏi là cảnh bão ở làng ven biển, không cho thấy bão vào đất liền.

### w3
id: 1e93ab7b-3edc-4933-9436-a0ba7c0df510
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: be-mat-trai-dat/dat-va-nuoc-tren-trai-dat
prompt.en: Which one is a mountain?
prompt.vi: Hình nào là ngọn núi?
image.brief: Dùng lại hình `q1_rain` ở bài `be-mat-trai-dat/nui-lua`. Từ khoá tìm ảnh (EN): heavy rain house garden
image.alt.en: Heavy rain falling
image.alt.vi: Mưa to đang rơi
hint.en: Look for the highest, steepest land.
hint.vi: Em tìm vùng đất cao và dốc nhất nhé.
explanation_correct.en: Its sides are steep, so rain can make it slide.
explanation_correct.vi: Sườn núi dốc, nên mưa có thể làm đất sạt xuống.
explanation_wrong.en: A mountain is very high land with steep sides.
explanation_wrong.vi: Núi là vùng đất rất cao, sườn dốc.
> Ba ảnh là ba món nhóm "Không có nước" ở phần Chơi bài *Đất và nước trên Trái Đất* (cùng ảnh chụp, cùng số ít). Hình câu hỏi là mưa to (bối cảnh bài này), không cho thấy núi.

#### option w3_island
correct: false
feedback.en: An island is land with water all around.
feedback.vi: Đảo là vùng đất có nước bao quanh.
label.en: island
label.vi: hòn đảo
image.brief: Dùng lại hình `q3_island` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): island small sea aerial
image.alt.en: A small island in the sea
image.alt.vi: Hòn đảo nhỏ giữa biển

#### option w3_mountain
correct: true
label.en: mountain
label.vi: ngọn núi
image.brief: Dùng lại hình `q1_mountain` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): mountain green clouds peak
image.alt.en: A green mountain
image.alt.vi: Ngọn núi xanh

#### option w3_forest
correct: false
feedback.en: A forest is many trees growing close together.
feedback.vi: Rừng là nơi nhiều cây mọc gần nhau.
label.en: forest
label.vi: khu rừng
image.brief: Dùng lại hình `w1_forest` ở bài `thoi-tiet-va-thien-tai/lu-lut-va-han-han`. Từ khoá tìm ảnh (EN): forest green canopy aerial
image.alt.en: A green forest
image.alt.vi: Khu rừng xanh

## Học

> Câu hỏi trục: When and where does heavy rain make land slide? · Khi nào và ở đâu mưa lớn làm đất sạt xuống?
> SK-137 (08/12): trục mới. Ô cuối "Steep places" trả lời (nơi đất dốc, sau mưa lớn hay mùa mưa dài). Nhãn, câu chính, ý chính, thứ tự và khoá ô giữ nguyên.
> Năm ô: bốn ô tự nhiên, từ cụ thể tới trừu tượng, rồi ô "Cùng người lớn".
> - Sạt lở đất (ý chính một). Ví dụ một nhắc lại Explorer *Núi, sông và biển* bài 2 ("Mountains are very high and steep."), một câu, mức thấy; ba ví dụ sau đào sâu ở mức biết (đất ngấm nước, nặng và trơn, trượt cùng lúc).
> - Lũ quét (ý chính hai). Ô **không** nói "lũ quét tới cả nơi không mưa" (câu q5 để bé tự đưa ý của bài bốn sang) và không nói "suối nhỏ dâng nhanh nhất" (câu q4).
> - Rễ cây (ý chính ba). Ô **không** nói "đồi trọc dễ sạt hơn" (câu q6). (Ghi chú cũ nói ví dụ bốn là chỗ nối sang *Đá và đất* bài 6; SK-137 đã bỏ ví dụ đó, SK-139 08/12: chỗ nối nay nằm ở *Đá và đất* 06, không ở ô này.)
> - Nơi đất dốc: G5, sạt lở ở vùng đất dốc khắp thế giới (dãy Hi-ma-lay-a, Nhật Bản, Pê-ru); vùng núi phía bắc nước ta đứng cạnh, không là ví dụ duy nhất. Ví dụ bốn ôn bài ba (mưa bão) và Explorer mùa mưa.
> - Cùng người lớn: câu an toàn khi mưa lớn ở vùng đồi núi (G3).

### explore
id: 0cc401e8-f669-43b0-9fcd-a53920c24215
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_landslide
label.en: Landslide
label.vi: Sạt lở đất
color: nau_dat
sentence.en: Heavy rain can make a steep hillside slide down.
sentence.vi: Mưa lớn có thể làm sườn đồi dốc sạt xuống.
> K1: "steep" · "dốc" là tính từ quen với bé bảy tới chín tuổi (pm 08/12: nhận ở mức bài, không tính K14); câu mở bằng mưa lớn và sườn đồi, thứ bé đã thấy (ví dụ một nhắc lại Explorer *Núi, sông và biển* bài 2: "Mountains are very high and steep.").
image.brief: [ảnh] Một sườn đồi xanh có một vết sạt lở còn mới: dải đất nâu và đá trơ ra chạy từ lưng chừng đồi xuống chân đồi, hai bên vẫn là cây cỏ xanh; chụp từ rất xa; không có nhà, đường có xe, người, con vật, không có cảnh nhà cửa hư hại, không có chữ; ưu tiên ảnh public domain của USGS. Thẻ q2_landslide của câu q2 và từ landslide dùng lại ảnh này. Từ khoá tìm ảnh (EN): landslide scar green hillside
image.alt.en: A landslide on a green hillside
image.alt.vi: Vết sạt lở trên sườn đồi xanh
examples.1.en: hills and mountains have steep sides
examples.1.vi: đồi núi có sườn dốc
examples.2.en: like a wet sponge, soaked soil gets heavy
examples.2.vi: như miếng bọt biển ướt, đất ngấm nước trở nên nặng
examples.3.en: then mud and rocks slide down together
examples.3.vi: rồi bùn, đất, đá cùng trượt xuống
> SK-137 (08/12): ba ví dụ (trước bốn, K15); gộp "ngấm nước" và "nặng, trơn" thành so sánh bọt biển (K4), bỏ chữ "slippery".
> [CẦN KIỂM] như ghi chú ở ý chính một. So sánh mới: đất ngấm nước nặng lên như miếng bọt biển ướt (đúng ở điểm "ngấm đầy nước thì nặng"; đất không thấm đều như bọt biển).

#### group explore_flash_flood
label.en: Flash flood
label.vi: Lũ quét
color: cham
sentence.en: A flash flood is rain water rushing down very fast.
sentence.vi: Lũ quét là nước mưa đổ xuống rất nhanh, rất mạnh.
> Vòng 2 (08/12): câu chính ô giữ dạng định nghĩa (ô Học nhắc lại điều ý chính nói; ý chính 2 đã đổi sang tả trước, tên sau, và còn chung với câu này: rain, water, down, very, fast, flash, flood).
image.brief: [ảnh] Dòng nước nâu đục chảy xiết, sủi bọt qua một khe suối hẹp nhiều đá giữa hai vách núi, chụp từ bờ cao ở xa; không có người, nhà, xe, con vật, không có vật bị cuốn trôi ngoài cành cây, không có chữ; ưu tiên ảnh public domain (Cục Công viên Quốc gia Mỹ, USGS). Thẻ q2_flash_flood của câu q2 và từ flash flood dùng lại ảnh này. Từ khoá tìm ảnh (EN): flash flood muddy water canyon
image.alt.en: Muddy water rushing down a stream
image.alt.vi: Nước đục đổ ào xuống lòng suối
examples.1.en: rain far up the mountain rushes into valleys
examples.1.vi: mưa ở tít trên núi đổ dồn xuống thung lũng
examples.2.en: much faster than a river flood
examples.2.vi: nhanh hơn lũ sông rất nhiều
examples.3.en: so what holds the soil in place?
examples.3.vi: vậy cái gì giữ đất ở yên một chỗ?
> SK-137 (08/12): ba ví dụ (trước bốn, K15); bỏ "water carries mud, stones and logs" (thừa, ảnh đã cho thấy nước đục). Ví dụ ba là câu hỏi dẫn (K5) nối sang ô Rễ cây. Ví dụ hai vẫn nối bài bốn (lũ sông dâng từ từ). Câu q4 hỏi "suối dốc dâng nhanh" nay dựa vào ví dụ một và hai. [CẦN KIỂM] như ghi chú ở ý chính hai.

#### group explore_roots
label.en: Roots
label.vi: Rễ cây
color: gi_dong
sentence.en: Tree roots hold the soil together.
sentence.vi: Rễ cây giữ chặt đất lại với nhau.
image.brief: [ảnh] Bờ đất dốc bị lở một mảng, thấy rõ những rễ cây chằng chịt bám giữ lớp đất phía trên, cây vẫn đứng vững; chụp gần vừa; không có người, máy móc, không có chữ. Món kệ `tray_roots` và từ root dùng lại ảnh này. Từ khoá tìm ảnh (EN): tree roots holding soil bank
image.alt.en: Tree roots holding soil on a bank
image.alt.vi: Rễ cây bám giữ đất trên bờ dốc
examples.1.en: roots spread like a net underground
examples.1.vi: rễ toả ra như tấm lưới dưới đất
examples.2.en: they grip soil and small stones
examples.2.vi: rễ bám chặt đất và sỏi nhỏ
examples.3.en: grass roots help hold soil, too
examples.3.vi: rễ cỏ cũng giúp giữ đất
> SK-137 (08/12): ba ví dụ (trước bốn, K15); bỏ ví dụ bốn "rain also wears soil away slowly" (chỗ nối *Đá và đất* bài 6, không bài nào trong chủ đề hỏi; pm chốt 08/12, SK-139: chỗ nối chuyển sang *Đá và đất* 06, bài này không giữ ví dụ đó). Câu q6 ("bỏ cây là bỏ rễ") dựa vào ý chính ba.
> [CẦN KIỂM] như ghi chú ở ý chính ba.

#### group explore_where
label.en: Steep places
label.vi: Nơi đất dốc
color: vang_hoe
sentence.en: Landslides happen on steep land around the world.
sentence.vi: Sạt lở xảy ra ở vùng đất dốc khắp thế giới.
image.brief: [ảnh] Một thung lũng núi rất dốc, hai sườn núi dựng đứng, ít cây, một dòng sông nhỏ dưới đáy, chụp từ xa; không có làng, đường, người, không có chữ; không phải ảnh một vụ sạt lở có thật có người gặp nạn. Câu q1 (hình câu hỏi) và giỏ "Làm đất dễ sạt lở" dùng lại ảnh này (món kệ `tray_valley` bỏ ở SK-079). Từ khoá tìm ảnh (EN): steep mountain valley slopes Himalaya
image.alt.en: A steep mountain valley
image.alt.vi: Thung lũng núi dốc đứng
examples.1.en: steep hills in Japan and Peru
examples.1.vi: đồi dốc ở Nhật Bản và Pê-ru
examples.2.en: high mountains, like the Himalayas
examples.2.vi: núi cao, như dãy Hi-ma-lay-a
examples.3.en: after typhoon rain or long rainy seasons
examples.3.vi: sau mưa bão hay mùa mưa kéo dài
examples.4.en: mountains in northern Vietnam
examples.4.vi: vùng núi phía bắc nước ta
> SK-137 (08/12): ba ví dụ thế giới cộng ví dụ bốn Việt Nam (G5, không tính vào hạn ba). Ví dụ ba "khi nào" trả lời nửa đầu của trục.
> G5 (Duy chốt 22/11): ví dụ một, hai ở nơi khác; ví dụ ba (Việt Nam) đứng cạnh. Không nêu tên tỉnh, không nêu một vụ sạt lở có thật.
> [CẦN KIỂM] Dãy Himalaya, Nhật Bản, vùng núi Andes ở Pê-ru, vùng núi phía bắc và miền Trung Việt Nam là những nơi hay có sạt lở khi mưa lớn. Nghe thử giọng VI đọc "Hi-ma-lay-a", "Pê-ru".

#### group explore_grown_up
label.en: With grown-ups
label.vi: Cùng người lớn
color: do_son
sentence.en: In heavy rain, keep away from streams and steep slopes.
sentence.vi: Khi mưa lớn, em tránh xa suối và sườn đồi dốc.
image.brief: [hình vẽ] Một bạn nhỏ nắm tay một người lớn đi trên lối đất khô, rời xa một dòng suối nước đục đang dâng; vẽ cả hai từ phía sau, không vẽ nét mặt; mây mưa xám trên đồi xanh; không ai ở dưới nước, không có nhà hư hại, không có chữ. Cùng nét các hình vẽ có trẻ của chủ đề.
image.alt.en: A child and a grown-up on a dry path
image.alt.vi: Bạn nhỏ cùng người lớn trên lối đi khô
examples.1.en: stay away from fast, muddy water
examples.1.vi: tránh xa dòng nước chảy xiết, đục ngầu
examples.2.en: tell a grown-up about new cracks
examples.2.vi: thấy đất nứt mới, em báo ngay người lớn
examples.3.en: go where grown-ups say is safe
examples.3.vi: đi tới nơi người lớn bảo là an toàn
> SK-137 (08/12): bỏ ví dụ bốn "listen for warnings with your family" (K15, ba ví dụ).
> Ô "Cùng người lớn" (G3): câu an toàn của bài lưu kho `an-toan-khi-co-bao-lu` (ý chính một: nghe lời người lớn và nghe tin) cộng hai câu riêng cho vùng đồi núi. Câu về nước lũ, dây điện ở ô "Cùng người lớn" bài bốn; câu khi có bão ở bài ba. Không giao cho bé việc của người lớn (sơ tán, gia cố nhà).
> [CẦN KIỂM] Lời khuyên cho trẻ ở vùng có nguy cơ sạt lở, lũ quét theo khuyến cáo hiện hành của cơ quan phòng chống thiên tai Việt Nam: không lội qua suối, tràn khi nước chảy xiết; thấy vết nứt mới trên sườn đồi, nước suối đổi màu đục thì báo người lớn; đi tới nơi an toàn theo hướng dẫn.

### new_words
id: 4bd543b1-74a2-4df9-b581-10006a9f75a7
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: landslide, flash_flood, root

## Chơi

> Xếp vào hai giỏ cùng lúc (`sort_into_groups`, SK-079, 29/11, nháp AI; thay khay `build_tray` đã bỏ ở SK-078). **Chia giỏ lại** theo bảng rà SK-079: nhóm `limit` cũ (rễ cây, rừng trên đồi, đồi phủ kín cỏ) là ý chính ba (rễ cây giữ đất) và misconception của câu q6 (`trees_make_hills_slide`), không phải bẫy. Hai giỏ: "Makes slides likely" · "Làm đất dễ sạt lở" (năm thẻ: mưa lớn trên đồi, bão đang tới, sườn núi dốc nhiều đá, sườn đồi trọc, đất tơi sũng nước) và "Holds the soil" · "Giữ đất lại" (ba thẻ: rễ cây, rừng trên đồi, đồi phủ kín cỏ). Tám thẻ (trần Discoverer). Thẻ sai không vào giỏ; xếp hết tám thẻ là xong.
> - **Nhóm `limit` cũ thành giỏ thật** (PM chốt qua đêm, Duy xem lại). Không còn món bẫy. Thẻ "Bão đang tới" ôn bài ba (mưa bão).
> - Bỏ thẻ "A steep valley" (`tray_valley`; chỉ dùng lại ảnh ô Học `explore_where`, không bài nào trỏ khoá này) để tổng là tám; lệch 5·3. Giỏ "Làm đất dễ sạt lở" vẫn có mưa nhiều, sườn dốc, đất trống.
> - Kệ không bác lập luận "cây nặng" của câu q6: thẻ chỉ cho thấy rễ, rừng, cỏ giữ đất, như khay cũ. Câu q6 vẫn đòi bé tự nối "bỏ cây là bỏ rễ".
> - Nhãn thẻ giữ nguyên (không thẻ nào có tên giỏ; "Loose, wet soil" · "Đất tơi, sũng nước" có chữ "đất" chung cho cả hai giỏ, không lộ giỏ).
> - Cả kệ là ảnh chụp (Quy ước hình mục hai ở `_topic.md`). Không ảnh nào có nhà, người, cảnh hư hại.
> - Ảnh giỏ: "Làm đất dễ sạt lở" lấy ảnh ô Học `explore_where` (thung lũng núi dốc đứng; không còn là thẻ). "Giữ đất lại": ô Học `explore_roots` đã ba chỗ và trùng thẻ rễ cây; lấy hình vẽ khóm cỏ hương bài rễ dài của thẻ thưởng (`vetiver_roots`; hình vẽ, không giống thẻ ảnh chụp nào). Ô `explore_landslide` đã ba chỗ. Không trùng ảnh thẻ. Hình giỏ "Giữ đất lại" là hình của thẻ thưởng nên bé gặp trước khi nhận thẻ; PM xem có nhận không (phương án khác: ảnh mới đồi chè hay ruộng bậc thang phủ cây).

### tray
id: d189a5c2-d2e1-4654-854c-a12c69196735
type: sort_into_groups
version: 1
prompt.en: What makes a slide likely? What holds the soil?
prompt.vi: Điều gì làm đất dễ sạt lở? Điều gì giữ đất lại?
messages.start.en: Does each one cause landslides, or hold the soil?
messages.start.vi: Mỗi thứ làm đất dễ sạt lở, hay giữ đất lại?
> 29/11 (SK-079, Duy chốt: màn giỏ Discoverer chỉ tự đọc `start`): `start` cũ "Think about rain, slopes and roots." đứng một mình không nói bé phải làm gì. Câu mới chín từ EN. Chữ mới, cần clip.
messages.done.en: Great! Rain and steep slopes cause slides. Roots hold the soil.
messages.done.vi: Tuyệt! Mưa lớn, sườn dốc gây sạt lở. Rễ cây giữ đất lại.
> `prompt` hai câu năm và bốn từ (nêu hai câu hỏi của bài), `start` sáu từ, `done` hai câu sáu và bốn từ (nhắc ý chính một và ba). `done` là chữ mới: `balanced` cũ ("Together, these can make a hillside slide.") sai khi màn có cả thứ giữ đất. **Chạy lại `tts`** cho `prompt`, `start`, `done`.
> Bỏ `capacity`, `success_when`, `messages.full`, `messages.has_limited`, `messages.missing.*`. Ba nhóm cũ `tray_rain`, `tray_steep`, `tray_bare` gộp thành `tray_slide`; nhóm `tray_hold` bỏ `role: limit`, đổi nhãn, thành giỏ.

#### group tray_slide
label.en: Makes slides likely
label.vi: Làm đất dễ sạt lở
color: nau_dat
image.brief: Dùng lại hình `explore_where`. Từ khoá tìm ảnh (EN): steep mountain valley slopes Himalaya
image.alt.en: A steep mountain valley
image.alt.vi: Thung lũng núi dốc đứng
> `alt` chép đúng gốc. Màu nâu đất như ô Học "Sạt lở đất". Nhãn mười chín và mười bảy ký tự.

#### group tray_hold
label.en: Holds the soil
label.vi: Giữ đất lại
color: gi_dong
image.brief: Dùng lại hình `vetiver_roots`.
image.alt.en: Vetiver grass with very long roots
image.alt.vi: Khóm cỏ hương bài có bộ rễ rất dài
> Khoá giữ `tray_hold`; nhãn đổi từ "Not causing slides" · "Không gây sạt lở". Màu lá tre như ô Học "Rễ cây" (trước là `do_son`). `alt` chép đúng gốc thẻ thưởng.

#### item tray_hill_rain
label.en: Heavy rain on hills
label.vi: Mưa lớn trên đồi
group: tray_slide
feedback.en: What happens to hillsides soaked by heavy rain?
feedback.vi: Mưa lớn ngấm mãi vào sườn đồi thì sao?
image.brief: [ảnh] Màn mưa xám dày trút xuống những ngọn đồi xanh, chụp từ xa; mây đen thấp; không có nhà, người, xe, không có chữ. Lựa chọn q1_rain của câu q1 dùng lại ảnh này. Từ khoá tìm ảnh (EN): heavy rain over green hills
image.alt.en: Heavy rain hiding the hills
image.alt.vi: Mưa lớn phủ mờ dãy đồi
> Designer 22/11 (SK-063, lệch brief 5): ảnh là mưa mùa phủ xám, làm mờ dãy đồi; không thấy rõ màn mưa, mây không đen. `alt` đổi theo ảnh (trước: "Heavy rain over green hills" · "Mưa lớn trên những ngọn đồi xanh"), sửa cả lựa chọn q1_rain. Nhãn "Heavy rain on hills" · "Mưa lớn trên đồi" vẫn đúng, giữ. Chạy lại `tts` cho `alt` nếu `alt` có tiếng.

#### item tray_roots
label.en: Tree roots
label.vi: Rễ cây
group: tray_hold
feedback.en: What do these roots grip under the ground?
feedback.vi: Những rễ này bám chặt vào thứ gì?
image.brief: Dùng lại hình `explore_roots`. Từ khoá tìm ảnh (EN): tree roots holding soil bank
image.alt.en: Tree roots holding soil on a bank
image.alt.vi: Rễ cây bám giữ đất trên bờ dốc

#### item tray_steep_rock
label.en: A steep, rocky slope
label.vi: Sườn núi dốc, nhiều đá
group: tray_slide
feedback.en: On a slope this steep, where do loose stones go?
feedback.vi: Sườn dốc thế này, đá vụn sẽ đi đâu?
image.brief: [ảnh] Một sườn núi rất dốc phủ đá vụn và sỏi, không có cây, chụp từ xa; không có người, đường, nhà, không có chữ. Lựa chọn q3_mountain của câu q3 dùng lại ảnh này (từ slope bỏ ở vòng 2, 08/12). Từ khoá tìm ảnh (EN): steep rocky mountain slope scree
image.alt.en: A steep, rocky mountain slope
image.alt.vi: Sườn núi dốc, nhiều đá vụn

#### item tray_bare_hill
label.en: A bare hillside
label.vi: Sườn đồi trọc
group: tray_slide
feedback.en: No roots here. What keeps this hillside in place?
feedback.vi: Ở đây không có rễ cây. Cái gì níu sườn đồi?
image.brief: [ảnh] Một sườn đồi trơ đất nâu, gần như không còn cây cỏ, chỉ lác đác vài gốc cây thấp, chụp từ xa; không có máy móc, người, nhà, không có chữ; chưa có vết sạt lở (khác ảnh ô "Sạt lở đất"). Từ khoá tìm ảnh (EN): bare eroded hillside no trees
image.alt.en: A bare hillside with no trees
image.alt.vi: Sườn đồi trọc không có cây

#### item tray_typhoon
label.en: A typhoon arriving
label.vi: Bão đang tới
group: tray_slide
feedback.en: What does a typhoon bring to the hills?
feedback.vi: Bão mang gì tới vùng đồi núi?
image.brief: Dùng lại hình `q1_storm` ở bài `khung-long/vi-sao-khung-long-bien-mat`. Từ khoá tìm ảnh (EN): cyclone eye from space ocean
image.alt.en: A big storm seen from space
image.alt.vi: Cơn bão lớn nhìn từ vũ trụ
> Ôn bài ba: bão mang mưa to vào sâu trong đất liền (ô "Vào đất liền", ví dụ bốn).

#### item tray_forest
label.en: A forest on a hill
label.vi: Rừng trên đồi
group: tray_hold
feedback.en: What spreads under all these trees, like a net?
feedback.vi: Dưới cả khu rừng này, thứ gì toả ra như tấm lưới?
image.brief: Dùng lại hình `w1_forest` ở bài `thoi-tiet-va-thien-tai/lu-lut-va-han-han`. Từ khoá tìm ảnh (EN): forest green canopy aerial
image.alt.en: A green forest
image.alt.vi: Khu rừng xanh

#### item tray_loose_soil
label.en: Loose, wet soil
label.vi: Đất tơi, sũng nước
group: tray_slide
feedback.en: Is wet, loose ground firm, or heavy and slippery?
feedback.vi: Bùn tơi ướt thì chắc, hay nặng và trơn?
image.brief: [ảnh] Cận cảnh một mảng đất tơi, ướt sũng, lầy bùn sau mưa, có vài vũng nước nhỏ, không có cây cỏ; không có dấu chân, người, chữ. Từ mud dùng lại ảnh này. Từ khoá tìm ảnh (EN): wet muddy loose soil close up
image.alt.en: Loose, wet, muddy soil
image.alt.vi: Đất tơi, ướt sũng nước

#### item tray_grass
label.en: Hills covered in thick grass
label.vi: Đồi phủ kín cỏ xanh dày
group: tray_hold
feedback.en: Can grass roots help, too? Remember the lesson.
feedback.vi: Rễ cỏ có giúp ích không? Em nhớ phần Học nhé.
image.brief: [ảnh] Những ngọn đồi phủ kín cỏ xanh mọc dày, không thấy đất trống, chụp ngang; không có người, con vật, không có chữ. Từ khoá tìm ảnh (EN): grassy slope thick green grass
image.alt.en: Hills covered in thick grass
image.alt.vi: Đồi phủ kín cỏ xanh dày
> Designer 22/11 (SK-063, lệch brief 6): ảnh là đồi cỏ xanh dày nhưng thoai thoải, không dốc như brief (ảnh sườn dốc phủ cỏ hợp lệ đều có người leo núi). Nhãn và `alt` đổi theo ảnh (trước: "Thick grass on a slope" · "Cỏ mọc dày trên dốc"; `alt` "Thick green grass on a slope" · "Cỏ xanh mọc dày trên sườn dốc"). Món vẫn thuộc nhóm "Không gây sạt lở" (cỏ giữ đất; SK-079: nay là giỏ "Giữ đất lại"). Chạy lại `tts` EN và VI cho nhãn và `alt` mới.
> `feedback` tám thẻ tám tới mười từ EN, không có chữ của nhãn giỏ đúng ("slide", "likely", "makes"; "hold", "soil"; VI "sạt lở", "dễ", "làm", "đất", "giữ"), chỉ trỏ cách nghĩ: mưa ngấm vào sườn đồi, bão mang gì tới, dốc thế nào, rễ bám vào đâu, rễ toả ra như lưới.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 2, 2, 2, 3 (Discoverer 2·3·1). Bốn format: `single_choice` (q1, q4), `fill_blank_bank` (q2), `multi_choice` (q3, một đáp án đúng), `true_false` (q5 Đúng, q6 Sai). Mọi câu có hình ở câu hỏi; mọi lựa chọn, mọi thẻ từ có hình.
> Ôn trộn: q2 (thẻ hạn hán, bài bốn), q4 (suối và sông, bài bốn), q5 (mưa ở nơi xa, bài bốn).
> Không câu nào hỏi về an toàn. Vai của hình: ảnh mưa lớn trên đồi đúng ở kệ và câu q1; ảnh sườn núi dốc đúng ở kệ và câu q3; ảnh rừng ở giỏ "Giữ đất lại" (SK-079; trước là món sai, không gây sạt) và sai ở câu w3 (không phải núi), không trái nhau. Không hai câu nào dùng chung một hình lựa chọn.

### q1
id: 766530ad-7bf6-409e-8280-aac2bfdf7fcd
format: single_choice
version: 1
dok: 1
prompt.en: What can make a steep hillside slide down?
prompt.vi: Điều gì làm sườn đồi dốc sạt xuống?
image.brief: Dùng lại hình `explore_where`. Từ khoá tìm ảnh (EN): steep mountain valley slopes Himalaya
image.alt.en: A steep mountain valley
image.alt.vi: Thung lũng núi dốc đứng
hint.en: Think of how soil feels when it is soaked.
hint.vi: Em nghĩ xem đất sũng nước thì thế nào nhé.
explanation_correct.en: Rain soaks the soil, so it grows heavy and slips.
explanation_correct.vi: Mưa ngấm vào đất, nên đất nặng lên và trượt xuống.
explanation_wrong.en: Soaked soil is heavy and slippery on a steep slope.
explanation_wrong.vi: Đất sũng nước nặng và trơn trên sườn dốc.
> Câu nhớ lại ý chính một. Ba ảnh chụp thời tiết; nắng chói và gió nhẹ có sức hút vì cũng là thời tiết bé đã học ở bài một. Hình câu hỏi là thung lũng dốc (bối cảnh), không cho thấy mưa.

#### option q1_rain
correct: true
label.en: heavy rain
label.vi: mưa lớn
image.brief: Dùng lại hình `tray_hill_rain`. Từ khoá tìm ảnh (EN): heavy rain over green hills
image.alt.en: Heavy rain hiding the hills
image.alt.vi: Mưa lớn phủ mờ dãy đồi
> SK-063 (22/11): `alt` chép `alt` mới của `tray_hill_rain` (ghi chú designer, lệch brief 5). Chạy lại `tts` cho `alt` nếu `alt` có tiếng.

#### option q1_sun
correct: false
feedback.en: Sunshine dries the soil; it does not push it.
feedback.vi: Nắng làm đất khô, không đẩy đất trượt xuống.
label.en: bright sunshine
label.vi: nắng chói chang
image.brief: Dùng lại hình `q3_sun` ở bài `be-mat-trai-dat/nui-lua`. Từ khoá tìm ảnh (EN): sun bright blue sky
image.alt.en: The bright sun in the sky
image.alt.vi: Mặt Trời chói sáng trên trời

#### option q1_wind
correct: false
feedback.en: A gentle wind moves leaves, not whole hillsides.
feedback.vi: Gió nhẹ chỉ lay lá cây, không làm sạt đồi.
label.en: gentle wind
label.vi: gió nhẹ
image.brief: Dùng lại hình `w1` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): rice field wind waves Vietnam
image.alt.en: Wind blowing over a rice field
image.alt.vi: Gió thổi trên cánh đồng lúa

### q2
id: b1061644-9524-43ed-805a-ba06a1fba8c1
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `q1_storm` ở bài `khung-long/vi-sao-khung-long-bien-mat`. Từ khoá tìm ảnh (EN): cyclone eye from space ocean
image.alt.en: A big storm seen from space
image.alt.vi: Cơn bão lớn nhìn từ vũ trụ
sentence.en: Rain water rushes down very fast. We call it a {1}.
sentence.vi: Nước mưa đổ xuống rất nhanh, rất mạnh. Ta gọi đó là {1}.
answers: q2_flash_flood
hint.en: Think of a mountain stream after a huge storm.
hint.vi: Em nghĩ tới dòng suối trên núi sau cơn giông lớn nhé.
explanation_correct.en: Steep land makes rain water rush faster than a river.
explanation_correct.vi: Đất dốc làm nước mưa đổ nhanh hơn nước sông.
explanation_wrong.en: Water, not soil, rushes down in a flash flood.
explanation_wrong.vi: Lũ quét là nước đổ xuống, chứ không phải đất.
> Câu Từ mới (SK-047): ô trống là từ core `flash flood`; câu là ý chính hai, không chứa gốc từ "flash", "flood". Ba thẻ cùng danh từ đếm được số ít, đọc xuôi với "A …"; cùng là ảnh chụp. Thẻ "landslide" có sức hút (từ mới cùng bài); thẻ "drought" ôn bài bốn.
> Hình câu hỏi là cơn bão nhìn từ vũ trụ (ở A2 hình này ẩn vì mọi thẻ từ có hình).
> [CẦN KIỂM] như ghi chú ở ý chính hai.

#### bank q2_landslide
label.en: landslide
label.vi: sạt lở đất
feedback.en: A landslide is soil and rock sliding, not water.
feedback.vi: Sạt lở đất là đất đá trượt xuống, không phải nước.
image.brief: Dùng lại hình `explore_landslide`. Từ khoá tìm ảnh (EN): landslide scar green hillside
image.alt.en: A landslide on a green hillside
image.alt.vi: Vết sạt lở trên sườn đồi xanh

#### bank q2_flash_flood
label.en: flash flood
label.vi: lũ quét
image.brief: Dùng lại hình `explore_flash_flood`. Từ khoá tìm ảnh (EN): flash flood muddy water canyon
image.alt.en: Muddy water rushing down a stream
image.alt.vi: Nước đục đổ ào xuống lòng suối

#### bank q2_drought
label.en: drought
label.vi: hạn hán
feedback.en: A drought is too little rain for a long time.
feedback.vi: Hạn hán là mưa quá ít trong thời gian dài.
image.brief: Dùng lại hình `q2` ở bài `be-mat-trai-dat/dong-dat-va-song-than`. Từ khoá tìm ảnh (EN): mud cracked dry ground
image.alt.en: Dry ground cracked into pieces
image.alt.vi: Mặt đất khô nứt thành nhiều mảng
> Cùng ảnh ô "Hạn hán" và từ drought của bài bốn (trỏ thẳng hình gốc). *Bề mặt Trái Đất* bài năm đang sửa ở SK-063; nếu chỗ `q2` của bài đó đổi thì sửa dòng này cùng bài bốn.

### q3
id: ffbf5a41-c597-4444-b8d2-dfb1dfb77868
format: multi_choice
version: 1
dok: 2
prompt.en: Where do landslides happen most often?
prompt.vi: Sạt lở đất hay xảy ra ở đâu?
instruction.en: Pick the right answer or answers.
instruction.vi: Em chọn đáp án đúng (có thể nhiều hơn một).
> version giữ (SK-168): chỉ đổi instruction.
image.brief: Dùng lại hình `tray_dark_base` ở bài `thoi-tiet-va-thien-tai/giong-sam-va-set`. Từ khoá tìm ảnh (EN): shelf cloud storm approaching field
image.alt.en: Dark clouds rolling in
image.alt.vi: Mây đen ùn ùn kéo tới
hint.en: Think of which land is tilted the most.
hint.vi: Em nghĩ xem vùng đất nào nghiêng nhiều nhất nhé.
explanation_correct.en: Soil slides down steep land, so flat land rarely slides.
explanation_correct.vi: Đất trượt xuống ở nơi dốc, nên nơi bằng phẳng hiếm khi sạt.
explanation_wrong.en: Steep mountainsides slide most; flat places rarely do.
explanation_wrong.vi: Sườn núi dốc hay sạt nhất, nơi bằng phẳng ít khi sạt.
> DOK 2: phân loại bốn cảnh theo độ dốc. Một đáp án đúng (luật phân bố MC của chủ đề, `_topic.md`); `instruction` là "Pick the right answer or answers." (SK-168; trước SK-047 là "Pick all the right answers."). Ba lựa chọn sai là ba nơi bằng phẳng bé quen. Bốn nhãn cùng dạng cụm danh từ số nhiều.
> Hình câu hỏi là mây đen kéo tới (sắp mưa lớn), không cho thấy nơi nào dốc.

#### option q3_field
correct: false
feedback.en: Flat fields have no slope for soil to slide.
feedback.vi: Ruộng phẳng không có dốc để đất trượt.
label.en: flat rice fields
label.vi: ruộng lúa bằng phẳng
image.brief: Dùng lại hình `q2_rice` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): green rice paddy field Vietnam wide view
image.alt.en: A green rice field
image.alt.vi: Ruộng lúa xanh

#### option q3_mountain
correct: true
label.en: steep mountainsides
label.vi: sườn núi dốc
image.brief: Dùng lại hình `tray_steep_rock`. Từ khoá tìm ảnh (EN): steep rocky mountain slope scree
image.alt.en: A steep, rocky mountain slope
image.alt.vi: Sườn núi dốc, nhiều đá vụn

#### option q3_lake
correct: false
feedback.en: A lake is still water with no slope.
feedback.vi: Hồ là nước đứng yên, không có dốc.
label.en: calm lakes
label.vi: hồ nước phẳng lặng
image.brief: Dùng lại hình `tray_lake` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): lake calm trees shore
image.alt.en: A calm lake with trees
image.alt.vi: Hồ nước có hàng cây

#### option q3_beach
correct: false
feedback.en: A flat beach has almost no slope to slide.
feedback.vi: Bãi cát phẳng gần như không có dốc.
label.en: flat sandy beaches
label.vi: bãi cát bằng phẳng
image.brief: Dùng lại hình `w3` ở bài `be-mat-trai-dat/nui-lua`. Từ khoá tìm ảnh (EN): beach small island palm trees
image.alt.en: A beach on a small island
image.alt.vi: Bãi cát trên một hòn đảo nhỏ

### q4
id: 3d7dd465-d384-4ce6-87f8-fa65312f4d9b
format: single_choice
version: 1
dok: 2
prompt.en: After heavy mountain rain, which floods fastest?
prompt.vi: Mưa to trên núi, chỗ nào dâng nước nhanh nhất?
image.brief: Dùng lại hình `q1_mountain` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): mountain green clouds peak
image.alt.en: A green mountain
image.alt.vi: Ngọn núi xanh
hint.en: Think of where the rain water rushes first.
hint.vi: Em nghĩ xem nước mưa đổ dồn về đâu trước nhé.
explanation_correct.en: Rain rushes into valleys, so streams rise first.
explanation_correct.vi: Mưa đổ dồn xuống thung lũng, nên suối dâng nước trước tiên.
explanation_wrong.en: A small stream is steep and close to the rain.
explanation_wrong.vi: Suối nhỏ thì dốc và ở gần chỗ mưa.
> DOK 2: dự đoán từ ô "Lũ quét" (nước dồn xuống thung lũng hẹp, nhanh hơn lũ sông) và bài bốn (sông ở đồng bằng dâng từ từ). Ba ảnh nơi có nước của *Đất và nước trên Trái Đất*, cùng ảnh chụp. Câu w2 bài bốn dùng ảnh sông, ao này để hỏi "hình nào là dòng sông": ở đây khác bài, khác ý.
> [CẦN KIỂM] Suối nhỏ ở núi dốc, gần chỗ mưa dâng nhanh nhất; sông lớn ở đồng bằng dâng chậm hơn, có khi sau nhiều giờ, nhiều ngày; ao không nối với suối núi thì không dâng nhanh như vậy (cách nói giản lược).

#### option q4_river
correct: false
feedback.en: A wide river on flat land rises more slowly.
feedback.vi: Sông rộng ở đồng bằng dâng nước chậm hơn.
label.en: a wide river on the plain
label.vi: sông rộng ở đồng bằng
image.brief: Dùng lại hình `tray_river` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): river boat countryside Vietnam
image.alt.en: A river with a small boat
image.alt.vi: Dòng sông có con đò nhỏ

#### option q4_stream
correct: true
label.en: a small mountain stream
label.vi: suối nhỏ trên núi
image.brief: Dùng lại hình `tray_stream` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): stream small rocks clear water
image.alt.en: A small stream over rocks
image.alt.vi: Con suối nhỏ chảy qua đá

#### option q4_pond
correct: false
feedback.en: A pond gets no rushing water from the mountain.
feedback.vi: Ao làng không nhận nước dồn từ núi xuống.
label.en: a village pond
label.vi: ao làng
image.brief: Dùng lại hình `tray_pond` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): pond village lotus leaves
image.alt.en: A small pond with lotus leaves
image.alt.vi: Cái ao nhỏ có lá sen

### q5
id: 80e3e92a-fbd3-4818-a373-2be366a3100b
format: true_false
version: 1
dok: 2
prompt.en: A flash flood can rush down on a sunny day.
prompt.vi: Lũ quét có thể ập xuống vào ngày nắng.
image.brief: Dùng lại hình `explore_land` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): hills tea plantation Vietnam village
image.alt.en: Hills, mountains and a village
image.alt.vi: Đồi, núi và làng quê
answer: true
hint.en: Think of where mountain streams get their water.
hint.vi: Em nghĩ xem suối trên núi lấy nước từ đâu nhé.
explanation_correct.en: Rain far up the mountain rushes down the stream here.
explanation_correct.vi: Mưa ở tít trên núi đổ ào xuống theo suối về đây.
explanation_wrong.en: Rain far away can send a flash flood here.
explanation_wrong.vi: Mưa ở nơi xa có thể đưa lũ quét tới đây.
feedback_false.en: It can be sunny here and rainy up the mountain.
feedback_false.vi: Ở đây nắng, nhưng trên núi vẫn có thể mưa.
> DOK 2 (ôn trộn): đưa ý "mưa ở nơi xa" của bài bốn (misconception `flood_only_where_it_rains`, đã hỏi lại ở w1) sang lũ quét, một hiện tượng mới. Ô "Lũ quét" không nói "tới cả nơi không mưa". Câu khẳng định, đáp án Đúng. Không gắn key (bài chỉ một câu misconception, ở q6).
> Hình câu hỏi là đồi núi và làng quê ngày quang (bối cảnh), không thấy mưa hay suối.
> [CẦN KIỂM] Lũ quét có thể tới nơi trời đang nắng, do mưa lớn ở thượng nguồn.

### q6
id: 4c70a5d6-4ec3-4b0e-94cd-d9cf8de0080e
format: true_false
version: 1
dok: 3
misconception: trees_make_hills_slide
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
image.brief: [hình vẽ] Một ngọn đồi dốc phủ rừng xanh dưới trời mưa xám, mưa đang rơi; chưa có sạt lở; không có nhà, người, máy móc, gốc cây bị chặt, không có chữ. Cùng nét hình vẽ ô "Cùng người lớn".
image.alt.en: A steep, forest-covered hill in the rain
image.alt.vi: Đồi dốc phủ rừng dưới trời mưa
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Without heavy trees, this hill will slide less.
statement.vi: Bỏ bớt cây nặng đi, đồi này sẽ ít sạt hơn.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
hint.en: Think of what lies under the trees.
hint.vi: Em nghĩ xem dưới những hàng cây có gì nhé.
explanation_correct.en: No trees means no roots, so soil slides more easily.
explanation_correct.vi: Không cây thì không rễ, nên đất dễ trượt hơn.
explanation_wrong.en: Without roots, the soaked soil slides more easily.
explanation_wrong.vi: Không còn rễ giữ, đất sũng nước dễ sạt hơn.
feedback_true.en: Trees are heavy, but their roots hold the soil.
feedback_true.vi: Cây nặng thật, nhưng rễ cây giữ đất lại.
> DOK 3: Na đưa ra một lập luận nghe hợp lý (cây nặng, bỏ cây đi đồi nhẹ hơn). Bé phải dùng ý chính ba (rễ giữ đất) và ý chính một (đất sũng nước trượt xuống) để thấy bỏ cây là bỏ rễ, đồi dễ sạt hơn. Ô "Rễ cây" không có câu "đồi trọc dễ sạt hơn"; kệ Chơi cho bé thấy rừng, rễ là thứ giữ đất, nhưng không bác lập luận "cây nặng".
> Câu khẳng định, đáp án Sai; giải thích khi đúng đứng một mình được. Câu nói về tự nhiên (đồi có sạt không), không nói việc bé phải làm.
> [CẦN KIỂM] như `trees_make_hills_slide` ở `_topic.md`.

## Từ vựng

### landslide
id: b2014787-043a-4090-9f43-4a74ce6c1187
tier: core
term.en: landslide
term.vi: sạt lở đất
example.en: Heavy rain can cause a landslide.
example.vi: Mưa lớn có thể gây sạt lở đất.
image.brief: Dùng lại hình `explore_landslide`. Từ khoá tìm ảnh (EN): landslide scar green hillside
image.alt.en: A landslide on a green hillside
image.alt.vi: Vết sạt lở trên sườn đồi xanh

### flash_flood
id: 9a1ee20a-58ac-4691-a8fa-0d23a0ee798e
tier: core
term.en: flash flood
term.vi: lũ quét
example.en: A flash flood comes very fast.
example.vi: Lũ quét ập tới rất nhanh.
image.brief: Dùng lại hình `explore_flash_flood`. Từ khoá tìm ảnh (EN): flash flood muddy water canyon
image.alt.en: Muddy water rushing down a stream
image.alt.vi: Nước đục đổ ào xuống lòng suối

### root
id: 211d4904-0d5c-40ad-88a1-6c18d418ad8a
tier: core
term.en: root
term.vi: rễ cây
example.en: Roots hold the soil on the hill.
example.vi: Rễ cây giữ đất trên đồi.
image.brief: Dùng lại hình `explore_roots`. Từ khoá tìm ảnh (EN): tree roots holding soil bank
image.alt.en: Tree roots holding soil on a bank
image.alt.vi: Rễ cây bám giữ đất trên bờ dốc
> *Cây sống thế nào?* (Discoverer #11 bài 1, chưa soạn) sẽ dạy rễ hút nước; bài này chỉ dạy rễ giữ đất.

> Vòng 2 (08/12, pm): bỏ khối từ vựng `slope` (id cũ `08f398c0-934c-4ecd-8b71-76c7ed8a09ec`, `tier: extra`; từ thứ hai cho cùng ý "dốc"). Từ vựng còn bốn (landslide, flash flood, root, mud) nên đủ luật ≥ 4 mà không thêm từ mới; `mud` là từ thường, máy không đếm vào K14 (đo dev pha A: máy 5 gồm steep, slope; không có mud). Không từ mới, không ảnh mới.

### mud
id: 14f1dca2-25bd-49b9-8d56-59586bb77d66
tier: extra
term.en: mud
term.vi: bùn
example.en: Rain turns loose soil into mud.
example.vi: Mưa làm đất tơi thành bùn.
image.brief: Dùng lại hình `tray_loose_soil`. Từ khoá tìm ảnh (EN): wet muddy loose soil close up
image.alt.en: Loose, wet, muddy soil
image.alt.vi: Đất tơi, ướt sũng nước

## Thưởng

### vetiver_roots
id: 296d1cf5-418d-4268-9ca2-7e894e63a20a
set: weather
rarity: common
name.en: Vetiver grass
name.vi: Cỏ hương bài
tag.en: Roots
tag.vi: Rễ cây
fact.en: Vetiver grass roots grow deeper than a grown-up is tall. They hold soil on steep slopes.
fact.vi: Rễ cỏ hương bài mọc sâu hơn cả chiều cao một người lớn. Rễ giữ đất trên những sườn dốc.
> [CẦN KIỂM] Cỏ vetiver (tên Việt: cỏ hương bài, cỏ vetiver), rễ chùm mọc thẳng xuống sâu khoảng hai tới bốn mét; được trồng ở nhiều nước, có Việt Nam, để giữ đất trên sườn dốc, bờ đê. Thẻ nói chuyện của rễ cây, không nói việc con người trồng. Nghe thử giọng EN đọc "Vetiver".
image.brief: [hình vẽ] Một khóm cỏ hương bài (vetiver) được nhổ lên, bộ rễ chùm dày và dài rủ xuống, dài hơn hẳn phần lá, vẽ ngang trên nền trơn; không có tay, người, chữ, nhãn. Designer 22/11 không tìm được ảnh rễ cỏ hương bài hợp lệ (Commons, Openverse), nên vẽ.
image.alt.en: Vetiver grass with very long roots
image.alt.vi: Khóm cỏ hương bài có bộ rễ rất dài

## Ghi chú cho hoạ sĩ

- **File chọn ảnh mới:** `content/images/discoverer/thoi-tiet-va-thien-tai/sat-lo-dat-va-lu-quet.json` (bài lưu kho `an-toan-khi-co-bao-lu.json` giữ nguyên, vì bài ba, bài bốn dùng lại hai hình vẽ của nó).
- **Loại hình:** gần như toàn ảnh chụp (sạt lở, lũ quét, rễ cây, thung lũng dốc có nhiều ảnh public domain của USGS, Cục Công viên Quốc gia Mỹ). Hình vẽ chỉ ở ô "Cùng người lớn" (có trẻ) và câu q6 (đồi rừng trong mưa).
- **Ảnh mới cần tìm (mười):** vết sạt lở trên đồi xanh (`explore_landslide`); nước đục đổ ào qua khe suối (`explore_flash_flood`); rễ cây giữ đất trên bờ lở (`explore_roots`); thung lũng núi dốc đứng (`explore_where`); mưa lớn trên đồi (`tray_hill_rain`); sườn núi dốc nhiều đá vụn (`tray_steep_rock`); sườn đồi trọc (`tray_bare_hill`); đất tơi sũng nước (`tray_loose_soil`); sườn dốc phủ cỏ dày (`tray_grass`; designer chọn đồi cỏ thoai thoải, xem ghi chú ở món). Thẻ thưởng (khóm cỏ hương bài) nay là hình vẽ, nên ảnh mới là chín, hình vẽ mới là ba.
- **Hình vẽ mới (hai):** bạn nhỏ cùng người lớn đi xa dòng suối đục (`explore_grown_up`); đồi dốc phủ rừng trong mưa (`q6`).
- **Dùng lại:** từ bài bốn `q6` (w1); từ bài ba `explore_storm` (w2); từ bài hai `tray_dark_base` (hình câu q3); từ *Đất và nước trên Trái Đất* `tray_island`, `tray_mountain`, `tray_forest` (w3; `tray_mountain` cả hình câu q4; `tray_forest` cả kệ), `tray_lake` (q3), `tray_river`, `tray_stream`, `tray_pond` (q4), `explore_land` (hình câu q5); từ *Núi lửa* `q1_rain` (hình câu w3), `q3_sun` (q1), `w3` (q3_beach); từ *Hô hấp* `vi-sao-ta-phai-tho/w1` (q1_wind); từ *Khủng long* `vi-sao-khung-long-bien-mat/q1_storm` (kệ, hình câu q2), `trai-dat-rat-lau-ve-truoc/q2_rice` (q3_field); từ *Động đất và sóng thần* `q2` (thẻ q2_drought).
- **Không gây sợ:** không có người, con vật, nhà, xe trong ảnh sạt lở, lũ quét; không chọn ảnh một vụ có người gặp nạn hay nhà cửa hư hại (SK-063 mục E). Ảnh lũ quét chụp từ xa, trên bờ cao.
- **Không có chữ:** ảnh USGS, Cục Công viên hay có biển chỉ dẫn, cọc đo có số; cắt bỏ.
- **Các lựa chọn trong một câu cùng khung, cùng kiểu:** w3 ba ảnh nơi chốn; q1 ba ảnh thời tiết; q2 ba ảnh chụp (lũ quét, sạt lở, đất nứt); q3 bốn ảnh phong cảnh; q4 ba ảnh nơi có nước.
- **Màn giỏ (SK-079):** hai giỏ, tám thẻ (kệ ba hàng, spec designer). Ảnh giỏ: "Làm đất dễ sạt lở" ảnh ô Học `explore_where` (thung lũng núi dốc đứng); "Giữ đất lại" hình vẽ khóm cỏ hương bài của thẻ thưởng (`vetiver_roots`). Không trùng ảnh thẻ, không ảnh mới. Bỏ thẻ `tray_valley` (mục chọn ảnh `tray.tray_valley` không còn chỗ trỏ, designer bỏ được). Ảnh giỏ là một ảnh chụp và một hình vẽ, như các lượt trước.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ; SK-079, dự kiến theo brief, chốt sau khi chạy `images check`):

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `explore_where` thung lũng dốc | ô Học, hình câu q1, giỏ | 3 |
  | `explore_landslide` vết sạt lở | ô Học, thẻ q2_landslide, từ `landslide` | 3 |
  | `explore_roots` rễ cây | ô Học, thẻ, từ `root` | 3 |
  | `tray_steep_rock` sườn núi dốc | thẻ, q3_mountain (từ `slope` bỏ 08/12) | 2 |
  | `vetiver_roots` cỏ hương bài | thẻ thưởng, giỏ | 2 |
  | `tray_hill_rain`, `tray_loose_soil` | thẻ, và q1_rain, từ `mud` | 2 mỗi ảnh |
  | `vi-sao-khung-long-bien-mat/q1_storm` (thẻ bão), `lu-lut-va-han-han/w1_forest` (thẻ rừng) | thẻ, và hình câu q2, w3_forest | 2 mỗi ảnh |
  | `tray_bare_hill`, `tray_grass` | thẻ | 1 mỗi ảnh |
- **Màu:** Học: sạt lở đất `nau_dat`, lũ quét `cham`, rễ cây `gi_dong`, nơi đất dốc `vang_hoe`, cùng người lớn `do_son`. Chơi (giỏ, SK-079): Làm đất dễ sạt lở `nau_dat`, Giữ đất lại `gi_dong`.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (`explore`, năm nhóm: bốn ô tự nhiên và ô "Cùng người lớn"), `word_list` (`new_words`, ba từ core: landslide, flash_flood, root).
  - Chơi: `sort_into_groups` (`tray`, SK-079): **hai** giỏ cùng lúc (`tray_slide` năm thẻ, `tray_hold` ba thẻ), **tám thẻ**, không món bẫy; giỏ và thẻ có nhãn chữ EN/VI; mọi thẻ có `feedback`. Khoá giỏ `tray_slide` mới (ba nhóm cũ gộp lại).
  - Khởi động: `true_false` (w1 Sai, `recall_from.lesson: thoi-tiet-va-thien-tai/lu-lut-va-han-han`; w2 Đúng, `thoi-tiet-va-thien-tai/mua-mua-bao`), `single_choice` (w3, `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`). Ba bài được trỏ đều đã có id. DOK một.
  - Quiz: `single_choice` (q1, q4), `fill_blank_bank` (q2, ba thẻ có hình), `multi_choice` (q3, bốn lựa chọn, một đúng), `true_false` (q5 Đúng; q6 Sai, `speaker: na`).
  - DOK từ q1 tới q6: 1, 1, 2, 2, 2, 3. Câu có `misconception`: q6, key `trees_make_hills_slide` (key mới, thêm ở `_topic.md`).
- **`ids`:** chạy sau `_topic.md`. Câu q3 trỏ hình `tray_dark_base` của bài hai mới: file chọn ảnh bài hai cần có trước khi `images fetch` bài này.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, SK-079):** mở màn → tự đọc `start`; Rừng trên đồi vào giỏ "Làm đất dễ sạt lở" → thẻ trượt về kệ, hiện `feedback` "What spreads under all these trees, like a net?"; sai lần hai → giỏ "Giữ đất lại" sáng; Sườn đồi trọc vào "Làm đất dễ sạt lở" → thẻ vào giỏ, đọc tên giỏ; xếp hết tám thẻ → `done`, mũi tên sang Quiz. Kệ tám thẻ: ba hàng.
- **Nhãn dài:** "Hills covered in thick grass", "Sườn núi dốc, nhiều đá", "Đồi phủ kín cỏ xanh dày" (thẻ Chơi), "Makes slides likely" · "Làm đất dễ sạt lở" (giỏ, mười chín và mười bảy ký tự), "a wide river on the plain" (q4). Nhãn món "Loose, wet soil" và "Sườn núi dốc, nhiều đá" có dấu phẩy (nhãn món, không phải nhãn nhóm). Nhờ tester xem trên iPhone bề rộng nhỏ nhất.
- **Số từ EN trên một màn:** Học khoảng ba mươi lăm (mục tiêu 9, hướng dẫn 3, năm nhãn 9, câu dài nhất 10, ô Từ mới 4), cao hơn ngân sách vì ô thứ năm "Cùng người lớn", như bài hai, ba, bốn. Nhiều chữ nhất ở Quiz là q4 (khoảng hai mươi tư). Chơi (giỏ, SK-079) khoảng bốn mươi: tám tên thẻ 24, hai tên giỏ 6, lời dài nhất 10 (`done`), lệnh 9.
- **Từ EN có thể ngoài Starters/Movers:** từ mới landslide, flash flood, root, mud; hillside, steep, soaks, slippery, valleys, logs, grip, Himalayas, Japan, Peru, cracks, warnings, vetiver, typhoon, drought, mountainsides, plain.
- **Giọng đọc:** EN "Himalayas", "Peru", "Vetiver"; VI "Hi-ma-lay-a", "Pê-ru". Chuỗi VI không có chữ số, ký hiệu, dấu "—".
- **Asset:** không có audio, `asset` trong markdown.
