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
image.brief: [ảnh] Bờ đất dốc bị lở một mảng, thấy rõ những rễ cây chằng chịt bám giữ lớp đất phía trên, cây vẫn đứng vững; chụp gần vừa; không có người, máy móc, không có chữ. Từ root dùng lại ảnh này (SK-169: thẻ Chơi `tray_roots` đã bỏ). Từ khoá tìm ảnh (EN): tree roots holding soil bank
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
image.brief: [ảnh] Một thung lũng núi rất dốc, hai sườn núi dựng đứng, ít cây, một dòng sông nhỏ dưới đáy, chụp từ xa; không có làng, đường, người, không có chữ; không phải ảnh một vụ sạt lở có thật có người gặp nạn. Câu q1 (hình câu hỏi) và giỏ "Landslide" (SK-169; trước "Làm đất dễ sạt lở") dùng lại ảnh này (món kệ `tray_valley` bỏ ở SK-079). Từ khoá tìm ảnh (EN): steep mountain valley slopes Himalaya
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

> SK-169 (content-editor D, 12/12, nháp AI): **Chơi capstone** của chủ đề (bài cuối, `tier: 4`, `capstone: true`, `thinking_tool: cluster`). Giữ dạng giỏ `sort_into_groups`; đổi từ hai giỏ "Làm đất dễ sạt lở / Giữ đất lại" (chỉ ý bài này, bậc 2) sang **ba giỏ Bão · Lũ · Sạt lở đất, tám thẻ (3 · 3 · 2)**; mỗi thẻ là một dấu hiệu tả điều nhìn thấy, bé phải nhận ra dấu hiệu ấy thuộc hiện tượng nào.
> Ráp ý cả chủ đề, thẻ lấy từ ba bài: **Bão (bài 3):** nước biển ấm (ô "Warm sea"), mây xoáy tròn trên biển (ô "Warm sea", ví dụ hai), hàng dừa cong rạp trong gió mạnh (ô "Typhoon"). **Lũ (bài 4, 5):** mưa đổ đầy con suối (ô "Flood", vòng 2; trước là mưa trên núi xa), dòng sông nước đục dâng cao (ô "Flood"), nước đổ ào xuống thung lũng (ô "Flash flood", bài này). **Sạt lở đất (bài 5):** sườn đồi trọc, đất tơi sũng nước (ô "Landslide").
> Thẻ chỉ tả hiện tượng, không có chữ "typhoon", "flood", "slide" của tên giỏ; ảnh chụp từ xa, không người, không nhà, không cảnh hư hại (`_topic.md`, Quy ước hình mục bốn). `feedback` hỏi cách nghĩ, không nói giỏ.
> **Bỏ:** hai giỏ cũ, thẻ rễ cây, rừng trên đồi, đồi phủ kín cỏ, sườn núi dốc nhiều đá, mưa lớn trên đồi (vòng 2: cũng bỏ nốt thẻ "Rain on far mountains"). Ý "rễ cây giữ đất" (ý chính ba, misconception `trees_make_hills_slide` của câu q6) nay chỉ ở ô Học "Tree roots", câu q6 và thẻ thưởng: bé vẫn có ô Học để suy ra; ghi cho tester xem K10.
> Kiểm trùng Quiz (K10): q1 (cái gì làm sườn đồi dốc sạt) và q3 (sạt lở hay xảy ra ở đâu) hỏi nguyên nhân và nơi chốn, khác việc nhận dấu hiệu theo hiện tượng; q2 (từ landslide, flash flood, drought) trùng ba tên giỏ chung chữ: câu q2 cho nghĩa, bé chọn từ, không đọc tên giỏ để đáp án, nhưng tester soát lại. q5 ("lũ quét có thể đổ xuống ngày nắng") không trùng thẻ nào.
> Vòng 2 (12/12): thẻ mưa trên đồi đã bỏ (nhập nhằng với sạt lở); giỏ Lũ nay là sông dâng, nước đổ ào, mưa đổ đầy con suối (xem L1 ở thẻ `tray_stream_rain`).

### tray
id: d189a5c2-d2e1-4654-854c-a12c69196735
type: sort_into_groups
version: 2
prompt.en: Sort each clue: typhoon, flood or landslide?
prompt.vi: Em xếp từng dấu hiệu: bão, lũ hay sạt lở đất?
messages.start.en: Which event does each clue show?
messages.start.vi: Mỗi dấu hiệu cho thấy hiện tượng nào?
messages.done.en: Great! You can tell them apart.
messages.done.vi: Tuyệt! Em phân biệt được rồi.
> version giữ (SK-170): rút lời mascot EN để bong bóng vừa không cần thu 85% (bản ghi `first cut` hiển thị 40, cần 61 ký tự). `start` "Look closely at each clue. Which event does it show?" (52 ký tự, hai câu) → "Which event does each clue show?" (32 ký tự, sáu từ, một câu; ý "nhìn kỹ" đã nằm ở nhãn thẻ và `feedback`); `done` "Great! You can tell typhoons, floods and landslides apart." (58 ký tự) → "Great! You can tell them apart." (31 ký tự; ba tên hiện tượng đã ở nhãn ba giỏ ngay trên màn). VI giữ nguyên (không ai báo VI vượt; nếu `fit85` VI còn cắt thì rút tiếp, đề xuất "Hình này cho thấy hiện tượng nào?" và "Tuyệt! Em phân biệt được rồi."). **Cần sinh lại clip EN** `start`, `done`; clip VI giữ.
> SK-170 (phiên chính): VI rút theo EN — `start` "Em nhìn kỹ từng dấu hiệu. Hình này cho thấy hiện tượng nào?" (57) → "Mỗi dấu hiệu cho thấy hiện tượng nào?" (37); `done` "Tuyệt! Em phân biệt được bão, lũ và sạt lở đất rồi." → "Tuyệt! Em phân biệt được rồi."; version giữ.
> version 1 thành 2 (SK-169): đổi giỏ (hai giỏ → ba giỏ), đổi thẻ; `id` giữ. `prompt` bảy từ; `start` hai câu bốn và năm từ, không nêu tên giỏ; `done` chín từ ("Great!" không tính). Chữ mới, **cần clip** EN và VI (`prompt`, `start`, `done`, ba nhãn giỏ, tám nhãn thẻ, các `feedback` thẻ mới hay đổi). Tên ba giỏ là ba hiện tượng của chủ đề (bài 3, 4, 5); thẻ không có chữ của tên giỏ.
> Giỏ `tray_slide` giữ khoá, đổi nhãn; `tray_hold` thôi dùng; thêm `tray_storm`, `tray_flood`.

#### group tray_storm
label.en: Typhoon
label.vi: Bão
color: do_son
image.brief: Dùng lại hình `explore_storm` ở bài `thoi-tiet-va-thien-tai/mua-mua-bao`. Từ khoá tìm ảnh (EN): seaside village storm rain palm trees
image.alt.en: A seaside village in a storm
image.alt.vi: Làng ven biển trong cơn bão
> Ảnh giỏ là hình vẽ ô Học "Typhoon" của bài 3 (cùng màu `do_son`), không phải thẻ nào của bảng; giỏ khác kiểu hình với thẻ ảnh chụp, như các lượt trước (`_topic.md`, Quy ước hình mục hai).

#### group tray_flood
label.en: Flood
label.vi: Lũ
color: cham
image.brief: Dùng lại hình `tray_river_over` ở bài `thoi-tiet-va-thien-tai/lu-lut-va-han-han`. Từ khoá tìm ảnh (EN): brown river over banks illustration
image.alt.en: A brown river spilling over its banks
image.alt.vi: Dòng sông nước nâu tràn qua bờ
> Ảnh giỏ là hình vẽ thẻ Chơi bài 4 (màu chàm như ô Học "Flood"). Thẻ "A muddy, high river" là ảnh chụp khác, không dùng chung hình này.

#### group tray_slide
label.en: Landslide
label.vi: Sạt lở đất
color: nau_dat
image.brief: Dùng lại hình `explore_where`. Từ khoá tìm ảnh (EN): steep mountain valley slopes Himalaya
image.alt.en: A steep mountain valley
image.alt.vi: Thung lũng núi dốc đứng
> `alt` chép đúng gốc. Màu nâu đất như ô Học "Sạt lở đất". SK-169: nhãn đổi từ "Makes slides likely" · "Làm đất dễ sạt lở".

#### item tray_stream_rain
label.en: Rain filling a stream
label.vi: Mưa đổ đầy con suối
group: tray_flood
feedback.en: The stream is rising fast. Where will the water go?
feedback.vi: Con suối đang dâng nhanh. Nước sẽ chảy đi đâu?
image.brief: [hình vẽ] Giấy cắt cùng nét giỏ Lũ: một con suối nhỏ nước nâu đục đã dâng đầy gần sát mép bờ cỏ, mưa rơi lất phất làm mặt nước gợn tròn; không có nhà, cầu, người, xe, không có chữ; không có đất đá sạt xuống. Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): rain falling swollen brown stream grass banks
image.alt.en: Rain falling on a wide, muddy stream
image.alt.vi: Mưa rơi trên con suối rộng nước nâu đục
> version giữ (SK-169): alt theo ảnh (giữ alt cũ; ảnh là hình vẽ giấy cắt).
> version giữ (SK-170): designer thay ảnh `tray_stream_rain` theo bảng ảnh: nước nâu đục, lòng suối rộng, hai bờ rõ, cùng bảng màu `tray_river_high`. Brief ở trên đã đúng ý; alt đổi "swollen brown stream" → "wide, muddy stream" (tả cái bé thấy: lòng suối rộng, nước đục; "dâng đầy" là suy ra, không phải điều nhìn thấy). **Designer đối chiếu alt với ảnh cuối cùng**; nếu ảnh khác thì sửa alt, không sửa nhãn.
> SK-169 vòng 2 (12/12, L1): thay thẻ `tray_hill_rain` ("Rain on far mountains"). Thẻ cũ dùng ảnh mưa phủ mờ đồi, trùng đáp án đúng q1 (mưa lớn làm đồi sạt) mà bé phải bỏ vào giỏ Lũ, nên nhập nhằng với giỏ Sạt lở; ảnh không thấy "xa". Thẻ mới chỉ có dòng nước dâng trong lòng suối: chỉ hợp giỏ Lũ (ô "Flood", ví dụ hai: sông đầy nước), không có đồi, không có đất đổ, không có gió xoáy, không có cảnh hư hại. Khác thẻ `tray_river_high` (sông lớn dâng giữa đồng) bằng cỡ nước (suối nhỏ) và có mưa đang rơi. Phân bố giữ 3 · 3 · 2. Feedback hai câu, năm từ và bảy từ. **Cần designer tìm ảnh/vẽ mới `tray.tray_stream_rain`.** Chữ mới cần clip EN và VI (nhãn, `feedback`, `alt` nếu có tiếng).

#### item tray_bare_hill
label.en: A bare hillside
label.vi: Sườn đồi trọc
group: tray_slide
feedback.en: No roots here. What keeps this hillside in place?
feedback.vi: Ở đây không có rễ cây. Cái gì níu sườn đồi?
image.brief: [hình vẽ] Giấy cắt cùng nét bảng: một sườn đồi trơ đất nâu, có vài rãnh xói, gần như không còn cây cỏ, chỉ lác đác vài gốc cây thấp, trời xám, nhìn từ xa; không tuyết, không máy móc, người, nhà, không có chữ; chưa có vết sạt lở (khác ảnh ô "Sạt lở đất"). Từ khoá tìm ảnh (EN): bare eroded hillside no trees
image.alt.en: A steep, bare hillside with no trees
image.alt.vi: Sườn đồi dốc trọc, không có cây
> version giữ (SK-170): designer thay ảnh `tray_bare_hill` theo bảng ảnh: sườn dốc trọc, không còn gò tròn (gò tròn trông như đống đất, không thấy "dốc"). Alt thêm "steep" · "dốc" vì dốc là điều làm đất dễ sạt (ô Học "Landslide"). **Designer đối chiếu alt với ảnh cuối cùng**; nếu ảnh khác thì sửa alt.

#### item tray_typhoon
label.en: Clouds spinning over the sea
label.vi: Mây xoáy tròn trên biển
group: tray_storm
feedback.en: Look at the spin. Where does it start?
feedback.vi: Em nhìn vòng xoáy nhé. Nó bắt đầu ở đâu?
image.brief: Dùng lại hình `q1_storm` ở bài `khung-long/vi-sao-khung-long-bien-mat`. Từ khoá tìm ảnh (EN): cyclone eye from space ocean
image.alt.en: A big storm seen from space
image.alt.vi: Cơn bão lớn nhìn từ vũ trụ
> SK-169: nhãn đổi từ "A typhoon arriving" · "Bão đang tới" (có chữ "typhoon" của tên giỏ); thẻ ở giỏ Bão (bài 3, ô "Warm sea", ví dụ hai: mây tụ lại và bắt đầu xoay). Ảnh chỉ thấy mây và biển, không thấy đất liền.

#### item tray_warm_sea
label.en: Warm sea water
label.vi: Nước biển ấm
group: tray_storm
feedback.en: Is this water warm or cold? What can it feed?
feedback.vi: Nước này ấm hay lạnh? Nó nuôi được thứ gì?
image.brief: Dùng lại hình `tray_sunny_sea` ở bài `thoi-tiet-va-thien-tai/mua-mua-bao`. Từ khoá tìm ảnh (EN): tropical sea sparkling sunlight noon
image.alt.en: Sunlight sparkling on a warm sea
image.alt.vi: Nắng lấp lánh trên mặt biển ấm
> Thẻ mới (SK-169), bài 3, ô "Warm sea" (ví dụ ba: nước biển ấm cứ nuôi cơn bão lớn dần). Nhãn không có chữ "typhoon", "storm". `feedback` hai câu, năm và năm từ EN.

#### item tray_wind
label.en: Palm trees bent by wind
label.vi: Hàng dừa cong rạp trong gió
group: tray_storm
feedback.en: Is this just a breeze? Look how they bend.
feedback.vi: Đây chỉ là gió nhẹ sao? Em nhìn cây cong kìa.
image.brief: Dùng lại hình `q3_wind` ở bài `thoi-tiet-va-thien-tai/mua-mua-bao`. Từ khoá tìm ảnh (EN): palm trees bending storm wind beach
image.alt.en: Palm trees bending in strong wind
image.alt.vi: Hàng dừa cong rạp trong gió mạnh
> Thẻ mới (SK-169), bài 3, ô "Typhoon" (câu chính: gió mạnh, mưa to, sóng lớn). Ảnh chụp từ xa, không người, không nhà hư hại. [CẦN KIỂM] Hàng dừa cong rạp vì gió mạnh cũng có ở ngày giông; ba thẻ giỏ Bão (biển ấm, mây xoáy, gió mạnh) cùng nhau chỉ về bão, một thẻ đứng riêng thì chưa chắc.

#### item tray_river_high
label.en: A muddy, high river
label.vi: Dòng sông nước đục dâng cao
group: tray_flood
feedback.en: The water is high and brown. Where is it going?
feedback.vi: Nước sông dâng cao và đục. Nó đang chảy đi đâu?
image.brief: [hình vẽ] Giấy cắt cùng nét bảng: nhìn từ trên cao, một con sông nước nâu đục uốn khúc dâng đầy, lấn lên bãi cỏ, vài cây đứng ở mép; không có nhà, người, thuyền, xe, cây đổ, không có chữ. Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): muddy brown river high water fields from above
image.alt.en: A brown river from above, full to its banks
image.alt.vi: Dòng sông nâu nhìn từ trên cao, đầy sát bờ
> version giữ (SK-169): alt theo ảnh.
> Thẻ mới (SK-169), bài 4, ô "Flood" (ví dụ hai: sông đầy nước, tràn qua bờ). Không dùng ảnh lũ có nhà, người; nếu không có ảnh hợp lệ, designer báo để chuyển sang hình vẽ cả bảng (một kiểu hình cho cả bảng).

#### item tray_rush
label.en: Water rushing down rocks
label.vi: Nước đổ ào xuống vách đá
group: tray_flood
feedback.en: This water moves very fast. What fed it?
feedback.vi: Nước này chảy rất nhanh. Cái gì đã nuôi nó?
image.brief: [ảnh] Dòng nước nâu đục đổ nhanh xuống một vách đá, nước trắng xoá ở mép, chụp từ xa; không có nhà, cầu, đường, người, xe, cây đổ, không có chữ. Thẻ vuông 1:1 (NPS, CC BY 2.0). Từ khoá tìm ảnh (EN): muddy brown waterfall rock cliff
image.alt.en: Brown water pouring down a rock wall
image.alt.vi: Nước nâu đục đổ xuống vách đá
> version giữ (SK-169): alt theo ảnh; nhãn thẻ đổi "valley" thành "rocks" cho khớp, vẫn hợp ô "Flash flood" (nước mưa đổ rất nhanh).
> Thẻ mới (SK-169), bài này, ô "Flash flood" (nước mưa đổ xuống rất nhanh, rất mạnh). Không dùng ảnh một trận lũ quét có thật có người gặp nạn (`_topic.md`, Quy ước hình mục bốn).

#### item tray_loose_soil
label.en: Loose, wet soil
label.vi: Đất tơi, sũng nước
group: tray_slide
feedback.en: Is wet, loose ground firm, or heavy and slippery?
feedback.vi: Bùn tơi ướt thì chắc, hay nặng và trơn?
image.brief: [ảnh] Cận cảnh một mảng đất tơi, ướt sũng, lầy bùn sau mưa, có vài vũng nước nhỏ, không có cây cỏ; không có dấu chân, người, chữ. Từ mud dùng lại ảnh này. Từ khoá tìm ảnh (EN): wet muddy loose soil close up
image.alt.en: Loose, wet, muddy soil
image.alt.vi: Đất tơi, ướt sũng nước

> SK-169: bỏ năm thẻ cũ `tray_roots`, `tray_steep_rock`, `tray_forest`, `tray_grass` (và `tray_hold` giỏ). Ảnh `tray_steep_rock` còn là lựa chọn `q3_mountain` (brief đầy đủ nay ở q3_mountain); `explore_roots` còn là ô Học và từ `root`; `w1_forest` còn ở bài 4 và lựa chọn `w3_forest`. `tray_grass` hết dùng (ảnh đồi cỏ): designer grep trước khi bỏ khoá.
> `feedback` tám thẻ chín tới mười từ EN, không có chữ của tên giỏ ("typhoon", "flood", "landslide", "slide"; VI "bão", "lũ", "sạt lở"), chỉ trỏ cách nghĩ: vòng xoáy bắt đầu ở đâu, nước ấm nuôi gì, gió cong cây, mưa chảy đi đâu, sông dâng cao chảy đi đâu, nước chảy nhanh do đâu, sườn đồi không rễ cây, đất sũng nước nặng và trơn.
> Phân bố 3 · 3 · 2 (bão 3: bài 3; lũ 3: bài 4, 5; sạt lở đất 2: bài 5); ba bài trước đều có thẻ.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 2, 2, 2, 3 (Discoverer 2·3·1). Bốn format: `single_choice` (q1, q4), `fill_blank_bank` (q2), `multi_choice` (q3, một đáp án đúng), `true_false` (q5 Đúng, q6 Sai). Mọi câu có hình ở câu hỏi; mọi lựa chọn, mọi thẻ từ có hình.
> Ôn trộn: q2 (thẻ hạn hán, bài bốn), q4 (suối và sông, bài bốn), q5 (mưa ở nơi xa, bài bốn).
> Không câu nào hỏi về an toàn. Vai của hình (SK-169): ảnh mưa lớn trên đồi chỉ còn ở câu q1 (đúng, làm đồi dốc sạt; thẻ Chơi "Rain on far mountains" đã bỏ ở vòng 2); ảnh sườn núi dốc đúng ở câu q3 (không còn là thẻ Chơi); ảnh rừng sai ở câu w3 (không phải núi). K10: Chơi giỏ phân loại dấu hiệu theo hiện tượng, không có câu `order_sequence`. Không hai câu nào dùng chung một hình lựa chọn.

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
image.brief: [ảnh] Màn mưa xám dày trút xuống những ngọn đồi xanh, chụp từ xa; mây đen thấp; không có nhà, người, xe, không có chữ. SK-169 vòng 2 (12/12): ảnh gốc chuyển về đây từ thẻ Chơi `tray_hill_rain` (đã bỏ, L1); không còn chỗ dùng nào khác. Từ khoá tìm ảnh (EN): heavy rain over green hills
image.alt.en: Heavy rain hiding the hills
image.alt.vi: Mưa lớn phủ mờ dãy đồi
> SK-063 (22/11): `alt` theo ảnh designer chọn (ảnh là mưa phủ xám làm mờ dãy đồi). Chạy lại `tts` cho `alt` nếu `alt` có tiếng.
> version giữ (SK-169): chỉ chuyển gốc ảnh về đây (không đổi câu, đáp án).

#### option q1_sun
correct: false
feedback.en: Sunshine dries the soil; it does not push it.
feedback.vi: Nắng làm đất khô, không đẩy đất trượt xuống.
label.en: bright sunshine
label.vi: nắng chói chang
image.brief: Dùng lại hình `q1` ở bài `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat`. Từ khoá tìm ảnh (EN): sun bright blue sky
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
sentence.en: In minutes, this small stream became a roaring torrent. It is a {1}.
sentence.vi: Chỉ vài phút, con suối nhỏ đã thành dòng nước ầm ầm. Đó là {1}.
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
instruction.vi: Chọn đáp án đúng, có thể hơn một.
> version giữ (SK-168): chỉ đổi instruction.
image.brief: Dùng lại hình `q3` ở bài `thoi-tiet-va-thien-tai/giong-sam-va-set`. Từ khoá tìm ảnh (EN): shelf cloud storm approaching field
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
image.brief: [ảnh] Một sườn núi rất dốc phủ đá vụn và sỏi, không có cây, chụp từ xa; không có người, đường, nhà, không có chữ. SK-169: brief gốc chuyển từ thẻ Chơi cũ `tray_steep_rock` (đã bỏ) xuống đây, ảnh và `alt` không đổi; designer giữ mục chọn ảnh `tray.tray_steep_rock` hay chuyển sang `q3.q3_mountain`. Từ khoá tìm ảnh (EN): steep rocky mountain slope scree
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
version: 2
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
label.en: a small, steep stream
label.vi: suối nhỏ và dốc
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
- **Màn giỏ (SK-169, capstone):** ba giỏ, tám thẻ (kệ ba hàng). Ảnh giỏ: "Typhoon" hình vẽ `explore_storm` (bài 3); "Flood" hình vẽ `tray_river_over` (bài 4); "Landslide" ảnh ô Học `explore_where`. Thẻ toàn ảnh chụp từ xa, không người, không nhà: giữ khoá `tray_hill_rain`, `tray_bare_hill`, `tray_loose_soil`, `tray_typhoon` (`q1_storm`); mượn `tray_warm_sea` (`tray_sunny_sea` bài 3), `tray_wind` (`q3_wind` bài 3); **mới hai ảnh**: `tray_river_high` (sông đục dâng cao, chụp xa), `tray_rush` (nước đổ xuống thung lũng, chụp rất xa). Nếu không có ảnh hợp lệ, designer báo để pm quyết (không có ảnh AI). **Bỏ khoá** `tray_roots`, `tray_steep_rock` (brief nay ở `q3_mountain`), `tray_forest`, `tray_grass`, giỏ `tray_hold`; `vetiver_roots` còn là thẻ thưởng. Grep `same_as` toàn `content/` trước khi bỏ.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ; SK-079, dự kiến theo brief, chốt sau khi chạy `images check`):

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `explore_where` thung lũng dốc | ô Học, hình câu q1, giỏ | 3 |
  | `explore_landslide` vết sạt lở | ô Học, thẻ q2_landslide, từ `landslide` | 3 |
  | `explore_roots` rễ cây | ô Học, thẻ, từ `root` | 3 |
  | `tray_steep_rock` sườn núi dốc | thẻ, q3_mountain (từ `slope` bỏ 08/12) | 2 |
  | `vetiver_roots` cỏ hương bài | thẻ thưởng, giỏ | 2 |
  | `q1_rain` (gốc cũ `tray_hill_rain`, bỏ thẻ ở vòng 2), `tray_loose_soil` | q1_rain 1 chỗ; `tray_loose_soil` thẻ và từ `mud` | 1 · 2 |
  | `vi-sao-khung-long-bien-mat/q1_storm` (thẻ bão), `lu-lut-va-han-han/w1_forest` (thẻ rừng) | thẻ, và hình câu q2, w3_forest | 2 mỗi ảnh |
  | `tray_bare_hill`, `tray_grass` | thẻ | 1 mỗi ảnh |
- **Màu:** Học: sạt lở đất `nau_dat`, lũ quét `cham`, rễ cây `gi_dong`, nơi đất dốc `vang_hoe`, cùng người lớn `do_son`. Chơi (giỏ, SK-169): Bão `do_son`, Lũ `cham`, Sạt lở đất `nau_dat`.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (`explore`, năm nhóm: bốn ô tự nhiên và ô "Cùng người lớn"), `word_list` (`new_words`, ba từ core: landslide, flash_flood, root).
  - Chơi (capstone, SK-169): `sort_into_groups` (`tray`, `version` 2, giữ `id`): **ba** giỏ cùng lúc (`tray_storm` ba thẻ, `tray_flood` ba thẻ, `tray_slide` hai thẻ), **tám thẻ**, không món bẫy; giỏ và thẻ có nhãn chữ EN/VI; mọi thẻ có `feedback`. Lộ trình: `tier: 4`, `capstone: true`.
  - Khởi động: `true_false` (w1 Sai, `recall_from.lesson: thoi-tiet-va-thien-tai/lu-lut-va-han-han`; w2 Đúng, `thoi-tiet-va-thien-tai/mua-mua-bao`), `single_choice` (w3, `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`). Ba bài được trỏ đều đã có id. DOK một.
  - Quiz: `single_choice` (q1, q4), `fill_blank_bank` (q2, ba thẻ có hình), `multi_choice` (q3, bốn lựa chọn, một đúng), `true_false` (q5 Đúng; q6 Sai, `speaker: na`).
  - DOK từ q1 tới q6: 1, 1, 2, 2, 2, 3. Câu có `misconception`: q6, key `trees_make_hills_slide` (key mới, thêm ở `_topic.md`).
- **`ids`:** chạy sau `_topic.md`. Câu q3 trỏ hình `tray_dark_base` của bài hai mới: file chọn ảnh bài hai cần có trước khi `images fetch` bài này.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, SK-079):** mở màn → tự đọc `start`; "Warm sea water" vào giỏ "Landslide" → thẻ trượt về kệ, hiện `feedback` "Is this water warm or cold? What can it feed?"; sai lần hai → giỏ "Typhoon" sáng; "A bare hillside" vào "Landslide" → thẻ vào giỏ, đọc tên giỏ; xếp hết tám thẻ → `done`, mũi tên sang Quiz. Kệ tám thẻ: ba hàng.
- **Nhãn dài (SK-169):** "Clouds spinning over the sea", "Mây xoáy tròn trên biển", "Water rushing down a valley", "Nước đổ ào xuống thung lũng", "Dòng sông nước đục dâng cao" (thẻ Chơi), "a wide river on the plain" (q4). Nhãn món "A muddy, high river" và "Loose, wet soil" có dấu phẩy (nhãn món, không phải nhãn nhóm); ba nhãn giỏ ngắn. Nhờ tester xem trên iPhone bề rộng nhỏ nhất.
- **Số từ EN trên một màn:** Học khoảng ba mươi lăm (mục tiêu 9, hướng dẫn 3, năm nhãn 9, câu dài nhất 10, ô Từ mới 4), cao hơn ngân sách vì ô thứ năm "Cùng người lớn", như bài hai, ba, bốn. Nhiều chữ nhất ở Quiz là q4 (khoảng hai mươi tư). Chơi (giỏ, SK-079) khoảng bốn mươi: tám tên thẻ 24, hai tên giỏ 6, lời dài nhất 10 (`done`), lệnh 9.
- **Từ EN có thể ngoài Starters/Movers:** từ mới landslide, flash flood, root, mud; hillside, steep, soaks, slippery, valleys, logs, grip, Himalayas, Japan, Peru, cracks, warnings, vetiver, typhoon, drought, mountainsides, plain.
- **Giọng đọc:** EN "Himalayas", "Peru", "Vetiver"; VI "Hi-ma-lay-a", "Pê-ru". Chuỗi VI không có chữ số, ký hiệu, dấu "—".
- **Asset:** không có audio, `asset` trong markdown.
