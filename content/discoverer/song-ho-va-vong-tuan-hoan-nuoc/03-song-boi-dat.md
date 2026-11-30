---
id: e4cac1dd-b05f-4bcb-ae6d-b76910694791
topic: song-ho-va-vong-tuan-hoan-nuoc
slug: song-boi-dat
order: 3
stage: core
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
thinking_tool: causal_chain
---

## Tiêu đề
en: Rivers build land: deltas
vi: Sông bồi đất: đồng bằng và châu thổ
> Khớp từng chữ danh mục (`new-rivers-and-lakes` bài 3). Slug rút gọn, bỏ phần sau dấu hai chấm (SK-068 mục A).

## Mục tiêu
en: I can tell how rivers build plains and deltas.
vi: Em kể được sông bồi nên đồng bằng và châu thổ thế nào.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-068, ngày 24/11/2026. Mọi dòng `id:` để trống.
> G1–G5: ý chính chỉ có sông, cát, bùn, phù sa, đồng bằng, châu thổ. Ví dụ ba châu lục (Nin và Ô-ca-van-gô ở châu Phi, Mi-xi-xi-pi ở Bắc Mỹ, A-ma-dôn ở Nam Mỹ) đứng cạnh sông Hồng, sông Mê Kông, châu thổ sông Hồng, sông Cửu Long. Không nói trồng lúa (#11 bài 4): "đất phù sa màu mỡ nên cây cỏ tốt tươi" là một câu, không nói cây trồng.
> Kế thừa: ô Học đầu nhắc lại *Đá bị bào mòn theo thời gian* (sông mang đất đá đi, gọi là xói mòn; câu q4 bãi đất mới ở cửa sông), *Các loại đất ở Việt Nam* (đất phù sa do sông bồi) và Explorer *Núi, sông và biển* bài 3 (đồng bằng gần sông lớn), mỗi ý một câu. Không dạy lại.
> Không dạy: trồng lúa; đê, kênh, đắp đập (#14); nước mặn lấn vào đồng bằng (#14, Scientist); lũ, cảnh ngập nhà ("mùa nước lên" là hiện tượng tự nhiên); châu thổ đang lở; chữ "bồi tụ", "deposition".

## Ý chính
1.en: When a river slows, its sand and mud settle.
1.vi: Sông chảy chậm lại thì cát và bùn lắng xuống đáy.
2.en: In the rainy season, a river spills over its banks. It leaves new silt on the plain.
2.vi: Mùa nước lên, sông tràn bờ, phủ một lớp phù sa mới lên đồng bằng.
3.en: At the river mouth, silt builds a delta. The river splits into many branches.
3.vi: Ở cửa sông, phù sa bồi thành châu thổ, chia dòng sông thành nhiều nhánh.
> Ba ý của SK-068 mục B bài 3, sửa chữ, không đổi ý. Ý hai, ý ba tách hai câu (mười và bảy từ; tám và sáu từ EN). EN nói "rainy season" (mùa mưa, mùa nước lên), không nói "flood" (mục C: bài 3 không dạy lũ); không viết "high-water" để máy đếm từ không tính dấu gạch nối thành hai từ. VI giữ đúng chữ ticket "mùa nước lên".
> [CẦN KIỂM] Sông chậm lại thì phù sa lắng (USGS Water Science School, mục "Sediment and suspended sediment"); bãi bồi ven sông được phủ phù sa khi nước tràn bờ (USGS, mục "Floodplains"); châu thổ hình thành ở cửa sông, sông chia nhánh (NOAA Ocean Service, mục "What is a delta?").

## Khởi động

> Ba câu, DOK một, hai dạng (w1 `single_choice` từ 29/11, SK-081 R5; w2, w3 `true_false`), trỏ ba bài Discoverer (bảng Khởi động ở `_topic.md`). Bài này là bài thứ sáu mươi ba của Discoverer.
> - w1 ôn bài 2 (hôm trước): nước bào mòn đá mềm nhanh hơn đá cứng (ý chính hai bài 2).
> - w2 ôn *Các loại đất ở Việt Nam* (ba mươi mốt bài trước, rất xa): đất đỏ không do sông bồi, đất phù sa mới do sông bồi. Đáp án Sai.
> - w3 ôn bài 1 (hai bài trước): nước sông luôn chảy từ cao xuống thấp. Giải thích khi đúng bắc cầu sang ý chính một (sông mang bùn xuống nơi thấp).

### w1
id: 5baf19b0-2cad-4ad3-8aa0-8b17278e4a99
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: song-ho-va-vong-tuan-hoan-nuoc/thac-nuoc-va-hem-nui
prompt.en: Which rock does running water wear away fastest?
prompt.vi: Nước chảy bào mòn loại đá nào nhanh nhất?
image.brief: Dùng lại hình `explore_recall` ở bài `song-ho-va-vong-tuan-hoan-nuoc/thac-nuoc-va-hem-nui`. Từ khoá tìm ảnh (EN): smooth round pebbles stream bed clear water
image.alt.en: Clear water flowing over smooth, round stones
image.alt.vi: Nước trong chảy qua những hòn đá tròn nhẵn
hint.en: Think which rock a fingernail scratches easily.
hint.vi: Em nghĩ xem móng tay dễ cào xước loại đá nào nhé.
explanation_correct.en: Yes! That is how a step forms for a waterfall.
explanation_correct.vi: Đúng rồi! Nhờ thế mà lòng sông thành bậc cho thác đổ.
explanation_wrong.en: Soft rock wears away faster. Hard rock lasts longer.
explanation_wrong.vi: Đá mềm mòn nhanh hơn. Đá cứng bền lâu hơn.
> Hình là cuội (tình huống), không phải lát cắt thác `explore_steps` (bằng chứng).
> 29/11 (SK-081 R5, lượt sửa Khởi động; Duy 29/11 sáng: theo đề xuất PM): đổi từ `true_false` ("Water wears away soft rock faster than hard rock.", Đúng) sang `single_choice`, giữ ý (đá mềm mòn nhanh hơn) và `recall_from`. Ba lựa chọn đá phấn, đá hoa cương, đá ba-dan cùng ảnh câu q3 bài 2 (bé đã gặp); chữ câu hỏi khác câu q3 bài 2. Hình câu hỏi giữ (app ẩn). Chữ mới: `prompt`; nhãn, `feedback` chép câu q3 bài 2 (đã có clip).

#### option w1_chalk
correct: true
label.en: chalk
label.vi: đá phấn
image.brief: Dùng lại hình `explore_soft` ở bài `da-va-dat/da-nao-cung-hon`. Từ khoá tìm ảnh (EN): chalk rock sample
image.alt.en: A white rock
image.alt.vi: Hòn đá màu trắng

#### option w1_granite
correct: false
feedback.en: Granite is hard, so water wears it slowly.
feedback.vi: Đá hoa cương cứng, nên nước bào mòn rất chậm.
label.en: granite
label.vi: đá hoa cương
image.brief: Dùng lại hình `explore_hard` ở bài `da-va-dat/da-nao-cung-hon`. Từ khoá tìm ảnh (EN): granite rock sample
image.alt.en: A grey rock
image.alt.vi: Hòn đá màu xám

#### option w1_basalt
correct: false
feedback.en: Basalt is hard, so it wears away slowly.
feedback.vi: Đá ba-dan cứng, nên mòn rất chậm.
label.en: basalt
label.vi: đá ba-dan
image.brief: Dùng lại hình `q3_basalt` ở bài `song-ho-va-vong-tuan-hoan-nuoc/thac-nuoc-va-hem-nui`. Từ khoá tìm ảnh (EN): vesicular basalt rock sample
image.alt.en: A dark grey rock with round holes
image.alt.vi: Hòn đá xám sẫm có nhiều lỗ tròn

### w2
id: 4535669c-a064-4c04-a18f-9d6798a0fd7b
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: da-va-dat/cac-loai-dat-o-viet-nam
prompt.en: Red soil is made by rivers.
prompt.vi: Đất đỏ là do sông bồi nên.
image.brief: [hình vẽ] Giấy cắt style E (SK-068), khung 4:3: ruộng đất đỏ vừa cày ở gần, xa là một ngọn núi lửa cũ thấp, tròn, phủ cỏ, trời xanh; không sông, không người, máy cày, nhà, rào, cột điện; không mũi tên, chữ, số. Designer sửa theo tester vòng 2 (25/11): ảnh đất đỏ mượn (Terra roxa, cắt 499×228) dưới sáu trăm điểm ảnh, và không có ảnh đất đỏ ba-dan hợp lệ đủ lớn, sạch. Câu `true_false` một hình nên không trộn kiểu.
image.alt.en: A red ploughed field below a low, round hill
image.alt.vi: Ruộng đất đỏ vừa cày dưới một ngọn đồi tròn thấp
answer: false
hint.en: Think where the red soil's rock came from.
hint.vi: Em nghĩ xem đất đỏ đến từ loại đá nào nhé.
explanation_correct.en: Rivers make alluvial soil. Old lava rock makes red soil.
explanation_correct.vi: Sông bồi nên đất phù sa. Đá núi lửa xưa tạo nên đất đỏ.
explanation_wrong.en: Red soil comes from old volcano rock, not rivers.
explanation_wrong.vi: Đất đỏ đến từ đá núi lửa xưa, không phải do sông.
feedback_true.en: Rivers leave alluvial soil. Red soil comes from old lava.
feedback_true.vi: Sông để lại đất phù sa. Đất đỏ đến từ đá núi lửa xưa.
> Đáp án Sai; `explanation_correct` đúng nguyên ý chính hai của bài được ôn, đứng một mình được. Câu nhắc chữ "đất phù sa" ngay trước bài học về phù sa.

### w3
id: 57f2f6d4-6fbf-47f0-bee5-a5aa367d3521
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: song-ho-va-vong-tuan-hoan-nuoc/song-bat-dau-tu-dau
prompt.en: River water always flows downhill.
prompt.vi: Nước sông luôn chảy từ cao xuống thấp.
image.brief: Dùng lại hình `explore_join` ở bài `song-ho-va-vong-tuan-hoan-nuoc/song-bat-dau-tu-dau`. Từ khoá tìm ảnh (EN): confluence two streams forest from above
image.alt.en: Two rivers meeting and winding across a green valley
image.alt.vi: Hai con sông gặp nhau, uốn khúc qua thung lũng xanh
answer: true
hint.en: Think which way water moves on a slope.
hint.vi: Em nghĩ xem trên dốc, nước chảy theo hướng nào nhé.
explanation_correct.en: Yes! So rivers carry their mud down to low land.
explanation_correct.vi: Đúng rồi! Vì thế sông mang bùn xuống tận nơi thấp.
explanation_wrong.en: Water flows from high places down to low places.
explanation_wrong.vi: Nước chảy từ chỗ cao xuống chỗ thấp.
feedback_false.en: Water cannot climb uphill by itself. It flows down.
feedback_false.vi: Nước không tự chảy ngược lên dốc được. Nước chảy xuống.
> Câu khẳng định khớp câu đầu ý chính ba bài 1.

## Học

> Bốn ô: ô đầu nhắc lại, ba ô ứng với ba ý chính, đi từ khúc sông (lắng) ra đồng bằng (mùa nước lên) rồi ra cửa sông (châu thổ).
> - Sông mang đi (nhắc lại ba ý, mỗi ý một câu; ví dụ bốn là câu hỏi dẫn vào bài).
> - Lắng xuống (ý chính một): bãi cát bồi ở khúc sông cong; lọ nước bùn để yên (nối *Đất gồm những gì*, đất lắng thành lớp).
> - Mùa nước lên (ý chính hai): A-ma-dôn, sông Hồng, sông Mê Kông.
> - Châu thổ (ý chính ba): Nin, Mi-xi-xi-pi, Ô-ca-van-gô, sông Hồng và sông Cửu Long.
> Ghép ý chính với ô (`KeyPointPictures.match`, tính tay, bảng ở `_topic.md`): ý một ghép ô Settling (năm từ; ô Carried away một từ), ý hai ghép ô High water (chín từ; ô Settling một từ), ý ba ghép ô Deltas (bảy từ; ô High water hai từ). Mỗi ô dùng đúng nguyên câu ý chính.

### explore
id: f0798eb9-42e4-419d-82d0-7a1029e54d25
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_recall
label.en: Carried away
label.vi: Sông mang đi
color: vang_hoe
sentence.en: Rivers carry bits of rock and soil downhill.
sentence.vi: Sông mang đá vụn và đất từ trên cao xuống.
image.brief: [ảnh] Một dòng sông rộng nước nâu đục màu phù sa giữa hai bờ rừng xanh, chụp từ máy bay (designer đã chọn `ArialViewIquazuFallsTurbidRiver.JPG`, phạm vi công cộng, sông I-goa-xu phía trên thác); khác `explore_erosion` của *Đá bị bào mòn* (ảnh đó nước xanh đục, bờ lở); không thuyền, cầu, nhà, người, chữ; không cảnh lũ ngập. Hình câu q1, q2 (app ẩn) dùng lại. Từ khoá tìm ảnh (EN): muddy brown river green hills
image.alt.en: A wide, muddy brown river between green forests
image.alt.vi: Dòng sông rộng nước nâu đục giữa rừng xanh
examples.1.en: this carrying is called erosion
examples.1.vi: việc sông mang đất đá đi gọi là xói mòn
examples.2.en: rivers leave soft alluvial soil
examples.2.vi: sông để lại đất phù sa mềm
examples.3.en: big plains often lie by big rivers
examples.3.vi: đồng bằng rộng thường nằm cạnh sông lớn
examples.4.en: so where does all the mud go?
examples.4.vi: vậy bao nhiêu bùn ấy đi đâu?
> Câu chính nhắc *Đá bị bào mòn* ô Xói mòn; ví dụ hai nhắc *Các loại đất ở Việt Nam*; ví dụ ba nhắc Explorer *Núi, sông và biển* bài 3 (chỉ ở ô Học). "Xói mòn" chỉ ở đây (mục C).

#### group explore_settle
label.en: Settling
label.vi: Lắng xuống
color: cham
sentence.en: When a river slows, its sand and mud settle.
sentence.vi: Sông chảy chậm lại thì cát và bùn lắng xuống đáy.
image.brief: [ảnh] Một khúc sông cong nhìn từ máy bay: bờ trong khúc cong có bãi cát bồi nhạt màu (designer đã chọn `Meandering river aerial photography.jpg`, phạm vi công cộng, USFWS, A-lát-xca); cảnh tự nhiên; không thuyền, nhà, ruộng, người, chữ; không ảnh vệ tinh. Không dùng ảnh đã làm ô Học bài 1 (`Alatna.jpg` nếu designer chọn cho `explore_join`; luật ảnh 11). Món kệ `tray_sandbar`, thẻ `q2_settle` dùng lại. Từ khoá tìm ảnh (EN): river bend sandbar point bar aerial
image.alt.en: A river bend with a pale sandbank on the inside
image.alt.vi: Khúc sông cong có bãi cát bồi nhạt màu ở bờ trong
examples.1.en: fast water carries mud along
examples.1.vi: nước chảy xiết cuốn bùn đi theo
examples.2.en: slow water lets it drop
examples.2.vi: nước chảy chậm thả bùn xuống
examples.3.en: sandbanks grow on the inside of river bends
examples.3.vi: bãi cát bồi lớn dần ở bờ trong khúc sông cong
examples.4.en: in a still jar, mud sinks to the bottom
examples.4.vi: trong lọ nước để yên, bùn chìm xuống đáy
> Ví dụ bốn nối *Đất gồm những gì* (đất lắng thành lớp trong lọ nước), là nền cho câu q4. Không dùng chữ "bồi tụ" (luật chung 4).
> [CẦN KIỂM] Bãi bồi hình thành ở bờ trong khúc sông cong, nơi nước chảy chậm (USGS; National Geographic Education, mục "Point bar").

#### group explore_high_water
label.en: High water
label.vi: Mùa nước lên
color: gi_dong
sentence.en: In the rainy season, a river spills over its banks. It leaves new silt on the plain.
sentence.vi: Mùa nước lên, sông tràn bờ, phủ một lớp phù sa mới lên đồng bằng.
image.brief: [ảnh] Một con sông mùa nước lên tràn vào rừng ven sông, nước bùn nâu giữa những thân cây xanh (designer đã chọn `Floresta inundada - panoramio (1).jpg`, CC BY 3.0, James Martins, Bra-xin); cảnh tự nhiên, không nhà, ruộng, đường bị ngập, không người, thuyền, chữ (mục C: không cảnh lũ ngập nhà); ưu tiên rừng ngập theo mùa ven sông A-ma-dôn hay bãi bồi tự nhiên nơi khác; không ảnh vệ tinh. Lựa chọn `q3_plain`, từ `plain` dùng lại. Từ khoá tìm ảnh (EN): river high water floodplain natural forest
image.alt.en: Muddy water spreading into a green forest
image.alt.vi: Nước bùn nâu tràn vào rừng xanh
examples.1.en: the Amazon rises high every rainy season
examples.1.vi: sông A-ma-dôn dâng cao vào mỗi mùa mưa
examples.2.en: the Red River and the Mekong rise, too
examples.2.vi: sông Hồng và sông Mê Kông cũng dâng nước
examples.3.en: when the water goes down, new silt is left
examples.3.vi: nước rút đi, để lại lớp phù sa mới
examples.4.en: plants grow well in this soft, rich soil
examples.4.vi: cây cỏ mọc tốt trên lớp đất mềm, màu mỡ ấy
> Không lấy sông Nin làm ví dụ mùa nước lên: sông Nin nay không còn dâng mỗi năm như xưa (lý do là đập, chữ cho trẻ không nói; Quyết định 9). Ví dụ bốn là câu duy nhất về đất màu mỡ, không nói trồng lúa.
> [CẦN KIỂM] Sông A-ma-dôn dâng nhiều mét mỗi mùa mưa, rừng ven sông ngập theo mùa (Britannica, mục "Amazon River"); sông Hồng, sông Mê Kông dâng vào mùa mưa (khoảng tháng sáu tới tháng mười); trước khi có đập lớn, sông Nin dâng mỗi mùa hè, mang phù sa (chỉ ghi ở đây).

#### group explore_delta
label.en: Deltas
label.vi: Châu thổ
color: nau_dat
sentence.en: At the river mouth, silt builds a delta. The river splits into many branches.
sentence.vi: Ở cửa sông, phù sa bồi thành châu thổ, chia dòng sông thành nhiều nhánh.
image.brief: [ảnh] Một châu thổ thật chụp từ máy bay: sông nâu chia thành nhiều nhánh khi ra tới biển (designer đã chọn châu thổ Wax Lake, Mỹ: `Sea Grant - Wax Lake Outlet.jpg`, CC BY 2.0, Louisiana Sea Grant, khung dọc); phải là châu thổ nhiều nhánh, không phải một cửa sông thường (luật ảnh 9); ảnh máy bay, không ảnh vệ tinh thấy Đông Nam Á (Quyết định 11; ảnh NASA từ vũ trụ chỉ dùng khi khung không có Đông Nam Á, không chữ, không đường biên); khác thẻ `delta_card` (ứng viên designer cho ô này: `Sea Grant - Wax Lake Outlet.jpg`, khổ dọc); không thành phố, thuyền, người, chữ. Lựa chọn `q3_delta`, từ `delta` dùng lại. Từ khoá tìm ảnh (EN): river delta aerial branches distributaries
image.alt.en: A brown river splitting into many branches at the sea
image.alt.vi: Sông nâu chia nhiều nhánh khi ra tới biển
examples.1.en: the Nile Delta in Egypt is shaped like a fan
examples.1.vi: châu thổ sông Nin ở Ai Cập có hình cái quạt
examples.2.en: the Mississippi Delta looks like a bird's foot
examples.2.vi: châu thổ sông Mi-xi-xi-pi ở Mỹ trông như bàn chân chim
examples.3.en: the Okavango fans out on dry land
examples.3.vi: sông Ô-ca-van-gô toả ra giữa vùng đất khô
examples.4.en: the Red River and Mekong deltas in Vietnam
examples.4.vi: châu thổ sông Hồng và sông Cửu Long ở nước ta
> G5: châu Phi (Nin, Ô-ca-van-gô), Bắc Mỹ (Mi-xi-xi-pi); hai châu thổ Việt Nam đứng cạnh, không là ví dụ duy nhất. Tên VI "sông Cửu Long" cho phần sông Mê Kông ở nước ta, như *Đá bị bào mòn*, *Các loại đất ở Việt Nam*. Không nói châu thổ đang lấn ra biển hay đang lở (SK-068 mục B bài 3).
> [CẦN KIỂM] Châu thổ sông Nin hình quạt, châu thổ sông Mi-xi-xi-pi hình chân chim (NOAA Ocean Service; USGS); Ô-ca-van-gô là châu thổ giữa đất liền, toả ra ở vùng Ka-la-ha-ri, không đổ ra biển (UNESCO, mục "Okavango Delta").

### new_words
id: 5b6bfd7c-5896-43b9-bd75-896111892bd8
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: delta, silt, settle

## Chơi

> SK-080 đợt 1 (content-editor 29/11 chiều, nháp AI): ráp hình `arrange_board` `row` "Chuỗi nhân quả, mắt giữa trống" (PM chốt 29/11 trưa): năm ô, hai ô mốc ở hai đầu (suối xiết cuốn bùn · châu thổ lớn dần), ba thẻ bé đặt ở giữa (sông chảy chậm → bùn lắng → phù sa bồi ở cửa sông). Bậc 2 theo lộ trình `_topic.md`. App tự vẽ mũi tên, không nhãn mũi tên. Thay khay `build_tray` cũ (SK-078).
> Trò chơi dùng ngay ý chính một (nước chậm thì bùn lắng) và ba (phù sa bồi thành châu thổ ở cửa sông). Mắt giữa buộc bé nghĩ nguyên nhân: biết hai đầu, phải tự nối "vì sao".
> Cả bảng là ảnh chụp, đều dùng lại, không ảnh mới: suối núi (*Thể rắn, lỏng và khí*), sông uốn khúc trên đất bằng (bài 1 ô Học), bãi cát bồi (ô Học bài này), cửa sông Elwha (từ `river_mouth` bài 1), châu thổ trẻ (thẻ thưởng bài này).
> Bỏ khay cũ: mọi món là "Dùng lại hình" (không món nào là ảnh gốc); grep 29/11 không bài nào trỏ khoá khay bài 3. Ý "đồi cát, núi lửa không có nước sông" (nhóm `limit`) đã có ở câu q1 (dung nham, cát do gió là lựa chọn sai).
> Câu q5 (suối xiết không thả bùn) và câu q6 (sông còn bồi đất) gần ý bảng: bảng là luyện tập trước Quiz, câu q5, q6 vẫn là áp dụng vào cảnh khác; ghi để PM xem.

### arrange
id: 5243f7d4-afb1-476a-80fb-604dfdf2062c
type: arrange_board
version: 1
layout: row
prompt.en: How do rivers build a delta? Fill the chain.
prompt.vi: Sông bồi nên châu thổ thế nào? Em điền tiếp chuỗi nhé.
fixed: arrange_s1, arrange_s5
messages.start.en: The two ends are set. What happens in between?
messages.start.vi: Hai đầu đã đặt sẵn. Ở giữa xảy ra điều gì?
messages.done.en: Great! Slow water drops silt, and new land grows.
messages.done.vi: Tuyệt! Nước chậm thả phù sa, đất mới lớn dần.

#### slot arrange_s1
answer: arrange_carry

#### slot arrange_s2
answer: arrange_slow

#### slot arrange_s3
answer: arrange_settle

#### slot arrange_s4
answer: arrange_pile

#### slot arrange_s5
answer: arrange_delta

#### card arrange_carry
label.en: Fast stream carries mud
label.vi: Suối xiết cuốn bùn đi
image.brief: Dùng lại hình `explore_around` ở bài `nuoc-doi-dang/the-ran-long-va-khi`. Từ khoá tìm ảnh (EN): mountain stream boulders blue sky
image.alt.en: Big rocks by a mountain stream
image.alt.vi: Những tảng đá lớn bên dòng suối trên núi

#### card arrange_slow
label.en: River slows on flat land
label.vi: Sông chảy chậm trên đất bằng
image.brief: Dùng lại hình `explore_recall` ở bài `song-ho-va-vong-tuan-hoan-nuoc/song-bat-dau-tu-dau`. Từ khoá tìm ảnh (EN): river winding green valley from above
image.alt.en: A river winding through green fields and forest
image.alt.vi: Dòng sông uốn khúc qua đồng cỏ và rừng xanh
feedback.en: What must the water do before mud can drop?
feedback.vi: Nước phải thế nào thì bùn mới lắng được?

#### card arrange_settle
label.en: Mud settles
label.vi: Bùn lắng xuống
image.brief: Dùng lại hình `explore_settle`. Từ khoá tìm ảnh (EN): river bend sandbar point bar aerial
image.alt.en: A river bend with a pale sandbank on the inside
image.alt.vi: Khúc sông cong có bãi cát bồi nhạt màu ở bờ trong
feedback.en: Mud settles in slow water. Is the water slow yet?
feedback.vi: Bùn lắng ở chỗ nước chậm. Nước đã chậm lại chưa?

#### card arrange_pile
label.en: Silt piles up at the mouth
label.vi: Phù sa bồi ở cửa sông
image.brief: Dùng lại hình `river_mouth` ở bài `song-ho-va-vong-tuan-hoan-nuoc/song-bat-dau-tu-dau`. Từ khoá tìm ảnh (EN): river mouth sediment aerial
image.alt.en: A river flowing out into the misty sea
image.alt.vi: Dòng sông chảy ra biển có sương mờ
feedback.en: This happens where the river meets the sea.
feedback.vi: Việc này xảy ra ở chỗ sông gặp biển.

#### card arrange_delta
label.en: A delta grows
label.vi: Châu thổ lớn dần
image.brief: Dùng lại hình `delta_card`. Từ khoá tìm ảnh (EN): young river delta aerial new land channels
image.alt.en: Brown river channels around new muddy land
image.alt.vi: Các nhánh sông nâu quanh bãi bùn mới
> Ba thẻ bé đặt (`arrange_slow`, `arrange_settle`, `arrange_pile`) nằm trong `arrange_card_count` Discoverer ba tới sáu; hai thẻ ô mốc không cần `feedback`. `prompt` hai câu sáu và ba từ, `start` hai câu năm và bốn từ, `done` chín từ, `feedback` dài nhất chín từ. Mọi chữ mới, **cần clip** EN và VI.
> Nhãn thẻ là câu ngắn tả việc xảy ra (chuỗi nhân quả), không lộ ô (ô không có nhãn).

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Năm format: `single_choice` (q1), `fill_blank_bank` (q2), `multi_choice` (q3, hai đáp án đúng), `order_sequence` (q4), `true_false` (q5, q6). Mọi câu có hình ở câu hỏi; mọi lựa chọn, thẻ từ, thẻ xếp thứ tự có hình.
> Kiểu hình: q4 toàn giấy cắt (hình câu hỏi và ba thẻ); mọi câu khác toàn ảnh chụp.
> Câu q4 là câu thí nghiệm quan sát lắng (lọ nước bùn để yên) theo gợi ý ticket, DOK 2.

### q1
id: 4a6bbd7e-b644-47f8-b9fd-93bcef0d98c1
format: single_choice
version: 1
dok: 1
prompt.en: What builds a delta?
prompt.vi: Điều gì bồi nên châu thổ?
image.brief: Dùng lại hình `explore_recall`. Từ khoá tìm ảnh (EN): muddy brown river green hills
image.alt.en: A wide, muddy brown river between green forests
image.alt.vi: Dòng sông rộng nước nâu đục giữa rừng xanh
hint.en: Think what a river carries down from the hills.
hint.vi: Em nghĩ xem sông mang gì từ trên đồi xuống nhé.
explanation_correct.en: Yes! Silt from the river piles up at its mouth.
explanation_correct.vi: Đúng rồi! Phù sa của sông bồi dần ở cửa sông.
explanation_wrong.en: The answer is river silt. It builds up at the mouth.
explanation_wrong.vi: Đáp án là phù sa của sông. Phù sa bồi dần ở cửa sông.
> DOK 1: nhớ lại ý chính ba. Hai bẫy: dung nham (bồi đất núi lửa, *Núi lửa*), cát do gió (đồi cát, *Đá bị bào mòn*). Ba ảnh chụp.

#### option q1_lava
correct: false
feedback.en: Lava builds volcano land, not river deltas.
feedback.vi: Dung nham bồi nên đất núi lửa, không bồi nên châu thổ.
label.en: lava from a volcano
label.vi: dung nham từ núi lửa
image.brief: Dùng lại hình `explore_erupt` ở bài `be-mat-trai-dat/nui-lua`. Từ khoá tìm ảnh (EN): volcano erupting lava night distant
image.alt.en: A volcano with red lava
image.alt.vi: Núi lửa có dung nham đỏ

#### option q1_silt
correct: true
label.en: silt from the river
label.vi: phù sa của sông
image.brief: Dùng lại hình `explore_downhill` ở bài `song-ho-va-vong-tuan-hoan-nuoc/song-bat-dau-tu-dau`. Từ khoá tìm ảnh (EN): river mouth meets sea aerial sediment plume
image.alt.en: A wide, braided river spreading into the blue sea
image.alt.vi: Dòng sông rộng nhiều nhánh loang ra biển xanh

#### option q1_wind_sand
correct: false
feedback.en: Wind piles sand into dunes, not deltas.
feedback.vi: Gió thổi cát thành đồi cát, không thành châu thổ.
label.en: sand blown by wind
label.vi: cát do gió thổi
image.brief: Dùng lại hình `tray_sand` ở bài `nuoc-doi-dang/the-ran-long-va-khi`. Từ khoá tìm ảnh (EN): dry sand flowing down dune close up
image.alt.en: Dry sand trickling down a dune
image.alt.vi: Cát khô chảy xuống sườn đồi cát

### q2
id: 015c1c94-5a05-4373-a54e-f97ebcb9639c
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `explore_recall`. Từ khoá tìm ảnh (EN): muddy brown river green hills
image.alt.en: A wide, muddy brown river between green forests
image.alt.vi: Dòng sông rộng nước nâu đục giữa rừng xanh
sentence.en: In slow water, sand and mud {1} to the bottom.
sentence.vi: Ở chỗ nước chảy chậm, cát và bùn {1} xuống đáy.
answers: q2_settle
hint.en: Think of a still jar of muddy water.
hint.vi: Em nghĩ tới lọ nước bùn để yên nhé.
explanation_correct.en: Yes! Settled mud slowly builds new land.
explanation_correct.vi: Đúng rồi! Bùn lắng lại dần dần bồi nên đất mới.
explanation_wrong.en: The answer is settle. Slow water lets mud settle.
explanation_wrong.vi: Đáp án là lắng. Nước chảy chậm để bùn lắng xuống.
> Câu Từ mới (SK-047): ô trống là từ core `settle`. Câu EN, VI không chứa gốc từ của đáp án. Ba thẻ cùng là động từ, cùng ảnh chụp. Không có thẻ "sink" (cũng đúng nghĩa) để chỉ một đáp án.

#### bank q2_float
label.en: float
label.vi: nổi
feedback.en: Floating things stay on top, not at the bottom.
feedback.vi: Vật nổi ở trên mặt nước, không xuống đáy.
image.brief: Dùng lại hình `explore_three` ở bài `nuoc-doi-dang/the-ran-long-va-khi`. Từ khoá tìm ảnh (EN): ice floes river spring thaw
image.alt.en: Ice floating on a cold lake
image.alt.vi: Băng nổi trên mặt hồ lạnh

#### bank q2_freeze
label.en: freeze
label.vi: đóng băng
feedback.en: Freezing turns water into ice. It does not drop mud.
feedback.vi: Đóng băng làm nước thành băng, không làm bùn lắng xuống.
image.brief: Dùng lại hình `explore_freeze` ở bài `nuoc-doi-dang/bang-tan-nuoc-dong-bang`. Từ khoá tìm ảnh (EN): frozen lake winter ice cracks
image.alt.en: A frozen lake in winter
image.alt.vi: Mặt hồ đóng băng giữa mùa đông

#### bank q2_settle
label.en: settle
label.vi: lắng
image.brief: Dùng lại hình `explore_settle`. Từ khoá tìm ảnh (EN): river bend sandbar point bar aerial
image.alt.en: A river bend with a pale sandbank on the inside
image.alt.vi: Khúc sông cong có bãi cát bồi nhạt màu ở bờ trong

### q3
id: ee49ba4b-302e-46fe-abbf-c4063a615bf2
format: multi_choice
version: 1
dok: 2
prompt.en: Which ones did a river build?
prompt.vi: Những nơi nào do dòng sông bồi nên?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng
image.brief: Dùng lại hình `explore_downhill` ở bài `song-ho-va-vong-tuan-hoan-nuoc/song-bat-dau-tu-dau`. Từ khoá tìm ảnh (EN): river mouth meets sea aerial sediment plume
image.alt.en: A wide, braided river spreading into the blue sea
image.alt.vi: Dòng sông rộng nhiều nhánh loang ra biển xanh
hint.en: Did the river add land there, or take it away?
hint.vi: Ở đó dòng sông bồi thêm đất, hay cuốn đất đi?
explanation_correct.en: Yes! River silt built the delta and the riverside land.
explanation_correct.vi: Đúng rồi! Phù sa của sông bồi nên châu thổ và bãi đất ven sông.
explanation_wrong.en: The delta and the land along the river. Silt built them.
explanation_wrong.vi: Đáp án là châu thổ và bãi đất ven sông. Phù sa của sông bồi nên.
> DOK 2: phân loại bốn cảnh: sông bồi đất hay sông khoét đất (nối bài 2), cộng một cảnh không do sông. **Hai đáp án đúng** (bảng `multi_choice` ở `_topic.md`). Hai đáp án đúng trông khác hẳn (nhánh sông nhìn từ máy bay; nước nâu tràn bãi cỏ); `alt` không chung chữ gọi tên đáp án. Bẫy hẻm núi nhắm quan niệm `rivers_only_take_land` từ phía ngược lại (câu q6). Bốn ảnh chụp.
> `hint` là câu hỏi hai vế, mỗi lựa chọn bé tự trả lời; câu hỏi không chỉ ra lựa chọn nào (SK-047).

#### option q3_delta
correct: true
label.en: delta
label.vi: châu thổ
image.brief: Dùng lại hình `explore_delta`. Từ khoá tìm ảnh (EN): river delta aerial branches distributaries
image.alt.en: A brown river splitting into many branches at the sea
image.alt.vi: Sông nâu chia nhiều nhánh khi ra tới biển

#### option q3_canyon
correct: false
feedback.en: A river cut this canyon. It took rock away.
feedback.vi: Dòng sông khoét nên hẻm núi này, cuốn đá đi.
label.en: canyon
label.vi: hẻm núi
image.brief: Dùng lại hình `explore_canyon` ở bài `song-ho-va-vong-tuan-hoan-nuoc/thac-nuoc-va-hem-nui`. Từ khoá tìm ảnh (EN): Grand Canyon Colorado River from rim NPS
image.alt.en: A deep canyon with a green river far below
image.alt.vi: Hẻm núi sâu, dòng sông xanh tít dưới đáy

#### option q3_plain
correct: true
label.en: land along a river
label.vi: bãi đất ven sông
image.brief: Dùng lại hình `explore_high_water`. Từ khoá tìm ảnh (EN): river high water floodplain natural forest
image.alt.en: Muddy water spreading into a green forest
image.alt.vi: Nước bùn nâu tràn vào rừng xanh

#### option q3_glacier
correct: false
feedback.en: Thick ice fills this valley, not river silt.
feedback.vi: Lớp băng dày lấp thung lũng này, không phải phù sa.
label.en: glacier
label.vi: sông băng
image.brief: Dùng lại hình `explore_glacier` ở bài `nuoc-doi-dang/bang-o-hai-cuc-va-tren-nui-cao`. Từ khoá tìm ảnh (EN): valley glacier Alaska NPS
image.alt.en: A wide band of ice between mountains
image.alt.vi: Dải băng rộng nằm giữa những ngọn núi

### q4
id: 39932b47-96cd-445d-8798-1793de58584d
format: order_sequence
version: 1
dok: 2
prompt.en: Muddy water sits still. Put it in order.
prompt.vi: Nước bùn để yên. Em xếp theo thứ tự nhé.
image.brief: [hình vẽ] Giấy cắt style E (SK-068), khung 4:3: một khúc sông nước nâu đất chảy giữa hai bờ cỏ, vài tảng đá ở bờ; không lọ, không người, không tay. Cùng bộ mảnh với ba thẻ. Không mũi tên, không chữ, không số.
image.alt.en: A brown, muddy river
image.alt.vi: Dòng sông nước nâu đục
answer: q4_cloudy, q4_settling, q4_clear
hint.en: Heavy bits sink first, little by little.
hint.vi: Những hạt nặng chìm xuống trước, từng chút một.
explanation_correct.en: Yes! Mud settles the same way in a slow river.
explanation_correct.vi: Đúng rồi! Ở khúc sông chảy chậm, bùn cũng lắng y như thế.
explanation_wrong.en: Cloudy first, then clearing, then clear with mud below.
explanation_wrong.vi: Đầu tiên đục, rồi trong dần, rồi trong hẳn, bùn nằm dưới đáy.
> DOK 2: quan sát theo thời gian, xếp ba khung lọ nước bùn để yên (ý chính một; nối *Đất gồm những gì*). Ba thẻ giấy cắt cùng một lọ, cùng nền, cùng ánh sáng (luật ảnh 4), thẻ dọc khoảng 0,72:1. Lọ là đồ vật, chỉ ở câu này (luật chung 3). Thẻ trong file không theo thứ tự đúng. `order_sequence` không có `feedback`; app đọc `hint`.

#### item q4_clear
label.en: clear, mud at the bottom
label.vi: trong hẳn, bùn dưới đáy
image.brief: [hình vẽ] Giấy cắt style E (SK-068), thẻ dọc khoảng 0,72:1: một lọ thuỷ tinh không nắp, không nhãn, đặt trên tảng đá phẳng bên bờ sông (cùng nền với hai thẻ kia); nước trong lọ trong hẳn, ngả xanh, dưới đáy hai lớp rõ: lớp cát vàng nhạt rồi lớp bùn nâu sẫm mịn bên trên. Không tay, không người, không mũi tên, không chữ, không số, không vạch đo. Từ `settle` dùng lại (cắt riêng bản 4:3).
image.alt.en: A jar of clear water, mud at the bottom
image.alt.vi: Lọ nước trong, bùn nằm dưới đáy

#### item q4_cloudy
label.en: cloudy brown water
label.vi: nước nâu đục
image.brief: [hình vẽ] Giấy cắt style E (SK-068), thẻ dọc khoảng 0,72:1, cùng lọ, cùng nền: cả lọ nước nâu đục đều màu, vài hạt cát lơ lửng. Không tay, không người, không mũi tên, không chữ, không số.
image.alt.en: A jar of cloudy, brown water
image.alt.vi: Lọ nước nâu đục

#### item q4_settling
label.en: clearing at the top
label.vi: phía trên trong dần
image.brief: [hình vẽ] Giấy cắt style E (SK-068), thẻ dọc khoảng 0,72:1, cùng lọ, cùng nền: nửa trên nước đục nâu nhạt, còn vài hạt bùn đang chìm; nửa dưới nâu đặc; lớp cát mỏng ở đáy. Tương phản đủ để khác hẳn thẻ `q4_clear` ở cỡ ô nhỏ (designer vẽ lại theo tester vòng 2, 25/11). Không tay, không người, không mũi tên, không chữ, không số.
image.alt.en: A jar, lighter at the top, darker below
image.alt.vi: Lọ nước, phía trên nhạt, phía dưới còn đậm

### q5
id: bbe22e3b-f947-40b9-a539-262272d5fd9f
format: true_false
version: 1
dok: 2
prompt.en: Fast mountain streams drop most of their mud.
prompt.vi: Suối trên núi chảy xiết thả xuống gần hết bùn của nó.
image.brief: Dùng lại hình `explore_signs` ở bài `nuoc-doi-dang/khong-khi-o-quanh-ta`. Từ khoá tìm ảnh (EN): white water stream foam rapids rocks
image.alt.en: White, bubbly water rushing over rocks
image.alt.vi: Nước suối sủi bọt trắng chảy qua đá
answer: false
hint.en: Think how fast water and slow water differ.
hint.vi: Em nghĩ xem nước chảy xiết và nước chảy chậm khác nhau thế nào nhé.
explanation_correct.en: Fast water carries mud along. Slow water drops it.
explanation_correct.vi: Nước chảy xiết cuốn bùn đi theo. Nước chảy chậm mới thả bùn xuống.
explanation_wrong.en: Fast streams keep their mud moving. It settles where water slows.
explanation_wrong.vi: Suối chảy xiết cuốn bùn đi tiếp. Bùn lắng xuống ở chỗ nước chậm.
feedback_true.en: Fast water keeps mud moving, so it cannot settle.
feedback_true.vi: Nước xiết cuốn bùn đi, nên bùn không lắng được.
> DOK 2: áp ý chính một vào một dòng suối xiết. Đáp án Sai; `explanation_correct` đúng nguyên hai ví dụ một, hai của ô Lắng xuống, đứng một mình được.

### q6
id: 4cbaadc8-9b26-473b-a00c-1975559f97c9
format: true_false
version: 1
dok: 3
misconception: rivers_only_take_land
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Rivers wash land away. So they never build new land.
statement.vi: Sông cuốn đất đi. Vậy sông không bao giờ bồi thêm đất mới.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `explore_erosion` ở bài `da-va-dat/da-bi-bao-mon-theo-thoi-gian`. Từ khoá tìm ảnh (EN): muddy river eroded riverbank
image.alt.en: A river with a worn bank
image.alt.vi: Dòng sông có bờ bị lở
hint.en: Think where the river's mud ends up.
hint.vi: Em nghĩ xem bùn của sông cuối cùng đi đâu nhé.
explanation_correct.en: Rivers also build land. Their silt makes plains and deltas.
explanation_correct.vi: Sông còn bồi đất. Phù sa của sông làm nên đồng bằng và châu thổ.
explanation_wrong.en: Rivers take land here and build it somewhere else.
explanation_wrong.vi: Sông lấy đất ở chỗ này, rồi bồi đất ở chỗ khác.
feedback_true.en: The mud a river carries settles and builds deltas.
feedback_true.vi: Bùn sông mang đi sẽ lắng lại, bồi nên châu thổ.
> DOK 3: bắt lỗi một lập luận chỉ thấy một nửa (thấy bờ lở, kết luận sông không bao giờ bồi). Bé dùng ý chính một tới ba. Lời Na hai câu, bốn và sáu từ EN.
> `explanation_correct` đúng chữ `correction` của `rivers_only_take_land`, đứng một mình được. Hình là tình huống Na nhìn thấy (bờ sông lở), không phải bằng chứng. Ảnh mượn (luật ảnh 10): designer mở lại, phóng to.

## Từ vựng

### delta
id: 05720a8b-cceb-411f-b29c-3308c4e8cad0
tier: core
term.en: delta
term.vi: châu thổ
example.en: The river splits into branches across its delta.
example.vi: Dòng sông chia thành nhiều nhánh trên châu thổ.
image.brief: Dùng lại hình `explore_delta`. Từ khoá tìm ảnh (EN): river delta aerial branches distributaries
image.alt.en: A brown river splitting into many branches at the sea
image.alt.vi: Sông nâu chia nhiều nhánh khi ra tới biển

### silt
id: 1cc4b19b-9b44-43ef-9d8f-e4ae11bc85c5
tier: core
term.en: silt
term.vi: phù sa
example.en: Silt is fine mud carried by a river.
example.vi: Phù sa là bùn mịn do sông mang theo.
image.brief: Dùng lại hình `explore_downhill` ở bài `song-ho-va-vong-tuan-hoan-nuoc/song-bat-dau-tu-dau`. Từ khoá tìm ảnh (EN): river mouth meets sea aerial sediment plume
image.alt.en: A wide, braided river spreading into the blue sea
image.alt.vi: Dòng sông rộng nhiều nhánh loang ra biển xanh
> `silt` là từ core của *Đất gồm những gì* (bùn mịn trong đất). Dùng lại làm core ở đây vì là từ trung tâm của bài (ticket gợi ý), nghĩa mở rộng: phù sa do sông mang và bồi (luật Discoverer: từ core dùng lại được, ghi lý do).

### settle
id: e4dad5cc-45df-4030-a974-90be686dfa26
tier: core
term.en: settle
term.vi: lắng xuống
example.en: Let muddy water stand, and the mud will settle.
example.vi: Để nước bùn đứng yên, bùn sẽ lắng xuống.
image.brief: Dùng lại hình `q4_clear`. (Thẻ từ 4:3: cắt riêng bản 4:3 quanh cái lọ.)
image.alt.en: A jar of clear water, mud at the bottom
image.alt.vi: Lọ nước trong, bùn nằm dưới đáy

### plain
id: c40fb3e7-6110-4200-b1cc-2d549360e2cc
tier: extra
term.en: plain
term.vi: đồng bằng
example.en: In the rainy season, the river covers the plain.
example.vi: Mùa nước lên, nước sông phủ kín đồng bằng.
image.brief: Dùng lại hình `explore_high_water`. Từ khoá tìm ảnh (EN): river high water floodplain natural forest
image.alt.en: Muddy water spreading into a green forest
image.alt.vi: Nước bùn nâu tràn vào rừng xanh
> `plain` là từ core Explorer *Đồng bằng và ruộng lúa*; ở đây là `extra`. Ticket gợi ý thêm `branch`; biên tập bỏ vì không còn ảnh riêng (một ảnh không làm hình cho hai từ khác nghĩa, luật ảnh 11) và "branch" là từ core Explorer với nghĩa cành cây. Bài có bốn từ.

## Thưởng

### delta_card
id: 414cb58f-654c-44c2-93c9-581d02b6f09b
set: rivers_lakes
rarity: common
name.en: River delta
name.vi: Châu thổ
tag.en: Land built by a river
tag.vi: Đất do sông bồi nên
fact.en: Some deltas grow bigger every year, as silt piles up.
fact.vi: Có châu thổ năm nào cũng lớn thêm, nhờ phù sa bồi dần.
image.brief: [ảnh] Một châu thổ trẻ chụp từ máy bay: các nhánh sông nâu tách ra quanh những bãi đất bùn mới, đổ ra biển; ngoài châu Á, không phải châu thổ Mê Kông (đã có `mekong_delta_card` ở Explorer), không ảnh vệ tinh; khác ảnh ô Học `explore_delta` (ứng viên designer 24/11: `Sea Grant - Wax Lake Pass.jpg`, CC BY 2.0, Louisiana Sea Grant, cắt bỏ mép cửa sổ máy bay); không người, máy bay, thuyền, chữ. Thẻ vuông: các nhánh sông ở giữa khung. Món kệ `tray_delta` dùng lại. Từ khoá tìm ảnh (EN): young river delta aerial new land channels
image.alt.en: Brown river channels around new muddy land
image.alt.vi: Các nhánh sông nâu quanh bãi bùn mới
> [CẦN KIỂM] Châu thổ Wax Lake (Louisiana, Mỹ) lớn thêm mỗi năm nhờ phù sa (USGS; Louisiana Sea Grant). Chữ cho trẻ nói "có châu thổ", không nói tên, không nói châu thổ nào đang lở (SK-068 mục B bài 3). Bản trước dùng Ô-ca-van-gô; designer 24/11 không tìm được ảnh máy bay đạt (ảnh có thanh chống cánh máy bay), nên đổi. Ô-ca-van-gô còn ở ví dụ ba ô Châu thổ. Bộ `set: rivers_lakes`; key không trùng thẻ đã có.

## Ghi chú cho hoạ sĩ

- **Hình giấy cắt style E (bốn, SK-068 mục E):** hình câu q4 (khúc sông nước nâu, không lọ) và ba thẻ q4 `q4_cloudy`, `q4_settling`, `q4_clear` (thẻ dọc khoảng 0,72:1, cùng một lọ thuỷ tinh không nhãn, cùng tảng đá bên bờ sông, cùng ánh sáng; chỉ khác độ trong của nước và lớp lắng). Đúng phương án ticket "chuỗi khung lọ nước bùn để yên". Không tay, không mũi tên, không chữ, không số, không vạch đo. Từ `settle` dùng lại `q4_clear` (bản 4:3). Thêm 25/11 (designer sửa theo tester vòng 2): hình câu w2, ruộng đất đỏ vừa cày dưới ngọn núi lửa cũ thấp tròn (khung 4:3).
- **Ảnh mới cần tìm (năm):** ô Học `explore_recall` (sông nâu đục giữa đồi), `explore_settle` (bãi cát bồi ở bờ trong khúc cong, nhìn từ cao), `explore_high_water` (sông mùa nước lên tràn bãi bồi tự nhiên, không nhà ngập), `explore_delta` (châu thổ thật nhiều nhánh, ảnh máy bay, ngoài châu Á); thẻ `delta_card` (châu thổ trẻ từ máy bay, khác `explore_delta`; ứng viên `Sea Grant - Wax Lake Pass.jpg`). Nếu ô Học `explore_delta` dùng `Sea Grant - Wax Lake Outlet.jpg` thì hai ảnh cùng một châu thổ: được (khác ảnh, khác `alt`), nhưng designer chọn hai góc nhìn khác hẳn.
- **Ảnh phải đúng khoa học (luật ảnh 9):** `explore_delta` là châu thổ nhiều nhánh thật, không phải một cửa sông thường; `explore_settle` thấy rõ bãi bồi ở bờ trong (không phải bãi cát do người đổ); `explore_high_water` là nước sông dâng tự nhiên mùa mưa, không phải hồ, không phải ruộng ngập. Ảnh nào designer không chắc thì ghi "chưa chắc đúng khoa học" vào ticket.
- **Ảnh mượn (luật ảnh 10):** bài 1 `explore_downhill`, `explore_join`; bài 2 `explore_recall`, `explore_canyon`; *Nước đổi dạng* `explore_around`, `tray_sand`, `explore_three` (bài 1), `explore_signs` (bài 2), `explore_freeze` (bài 3), `explore_glacier` (bài 7); *Các loại đất ở Việt Nam* `explore_red` (không dùng nữa từ 25/11: câu w2 thành giấy cắt vì ảnh gốc dưới sáu trăm điểm ảnh); *Núi lửa* `explore_erupt`; *Đá bị bào mòn* `explore_erosion`.
- **Số chỗ dùng mỗi ảnh trong bài (tối đa ba; không ảnh nào hiện hai lần trong lượt quiz):**
  - `explore_recall`: ô Học, hình câu q1, hình câu q2 (hai hình câu app ẩn) (ba).
  - `explore_settle`: ô Học, thẻ Chơi `arrange_settle`, thẻ `q2_settle` (ba).
  - `explore_high_water`: ô Học, lựa chọn `q3_plain`, từ `plain` (ba).
  - `explore_delta`: ô Học, lựa chọn `q3_delta`, từ `delta` (ba).
  - `explore_downhill` (bài 1): lựa chọn `q1_silt`, hình câu q3 (app ẩn), từ `silt` (ba).
  - `delta_card`: thẻ thưởng, thẻ Chơi `arrange_delta` (ô mốc) (hai).
  - `q4_clear`: thẻ q4, từ `settle` (hai).
  - `explore_signs`: hình câu q5 (một).
  - `tray_sand`: lựa chọn `q1_wind_sand` (một).
  - `explore_erupt`: lựa chọn `q1_lava` (một).
  - (29/11, Chơi) `explore_around` (*Thể rắn, lỏng và khí*): thẻ `arrange_carry` (ô mốc) (một); `explore_recall` của bài 1: thẻ `arrange_slow` (một); `river_mouth` của bài 1 (cửa sông Elwha): thẻ `arrange_pile` (một).
  - Mọi ảnh khác: một chỗ.
- **Chơi `arrange_board` (SK-080, 29/11):** năm thẻ ảnh chụp, crop vuông 1:1 (khung `arrange_card`), chủ thể giữa khung; không ảnh mới. Ảnh suối núi `explore_around` nước trong: nhãn nói "cuốn bùn" là việc nước xiết làm, ảnh không cần thấy bùn; designer thấy lệch thì ghi ticket.
- **Màu:** Học: Sông mang đi `vang_hoe`, Lắng xuống `cham`, Mùa nước lên `gi_dong`, Châu thổ `nau_dat`. Chơi: bảng `arrange_board` không dùng màu nhóm.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (`explore`, bốn nhóm), `word_list` (`new_words`, ba từ core: delta, silt, settle).
  - Chơi (SK-080, 29/11): `arrange_board` (`arrange`), `layout: row`, năm ô `arrange_s1`…`arrange_s5`, `fixed: arrange_s1, arrange_s5`, ba thẻ bé đặt; không `arrows` có nhãn. Discoverer `check_all`. `thinking_tool: causal_chain` ở frontmatter.
  - Khởi động: w1 `single_choice` (`recall_from.lesson: song-ho-va-vong-tuan-hoan-nuoc/thac-nuoc-va-hem-nui`), w2, w3 `true_false` (w2 Sai, `da-va-dat/cac-loai-dat-o-viet-nam`; w3 Đúng, `song-ho-va-vong-tuan-hoan-nuoc/song-bat-dau-tu-dau`). DOK 1. Bài 1, 2 chủ đề này chưa có id: chạy `ids` theo thứ tự.
  - Quiz: `single_choice` (q1, ba lựa chọn), `fill_blank_bank` (q2), `multi_choice` (q3, bốn lựa chọn, hai đúng), `order_sequence` (q4, ba thẻ), `true_false` (q5 Sai; q6 Sai, `speaker: na`, `misconception: rivers_only_take_land`). Năm format. DOK 1, 1, 2, 2, 2, 3.
- **Tham chiếu:** `topic: song-ho-va-vong-tuan-hoan-nuoc`; `misconception: rivers_only_take_land` (key mới ở `_topic.md`).
- **Màn Chơi, ví dụ để kiểm (SK-080):** mở màn → ô một (suối xiết) và ô năm (châu thổ) hiện sẵn có ghim; kho ba thẻ. Đặt Bùn lắng ở ô hai, Sông chậm ở ô ba, Phù sa bồi ở ô bốn → kiểm tra lần một: ô bốn khoá, hai thẻ về kho; đặt lại → lần hai đúng hết → `done`, +10 XP. Chạm ô mốc → không đổi gì (`fixed.arrange_s1`).
- **Số từ EN trên một màn:** Học khoảng ba mươi lăm từ (mục tiêu chín, hướng dẫn ba, bốn nhãn bảy, câu dài nhất mười bảy ở ô Mùa nước lên (hai câu), ô Từ mới khoảng năm), hơi quá ba mươi như #7 tới #9. Quiz nhiều chữ nhất: q6 (khoảng hai mươi hai).
- **Giọng đọc:** chuỗi VI không chữ số, không ký hiệu, không dấu "—". Nghe thử VI "phù sa", "châu thổ", "lắng xuống", "Mi-xi-xi-pi", "Ô-ca-van-gô", "sông Cửu Long", "nước rút". Nghe thử EN "silt", "delta", "settle", "Mississippi", "Okavango".
- **Từ EN có thể ngoài Starters/Movers:** delta, silt, settle, plain, erosion, alluvial, sandbank, bend, branch, spill, glacier, lava, dunes.
