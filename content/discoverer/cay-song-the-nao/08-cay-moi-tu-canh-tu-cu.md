---
id: adf0cbbf-726b-448d-ac6b-2e93bd6a239a
topic: cay-song-the-nao
slug: cay-moi-tu-canh-tu-cu
order: 8
stage: core
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
thinking_tool: feedback_loop
---

## Tiêu đề
en: New plants from cuttings
vi: Cây mới từ cành, từ củ
> Khớp từng chữ danh mục (`content/syllabus.json`, key `what-plants-do-and-what-they-need`, bài 8).

## Mục tiêu
en: I can tell how stems and tubers grow plants.
vi: Em kể được cây mới mọc lên từ cành và từ củ thế nào.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-095 lượt 6, ngày 02/12/2026. Mọi dòng `id:` để trống.
> Bài mở rộng, không có lesson Oak (bảng map `_topic.md`). Mức biết: có cây mọc từ đoạn thân, củ, ngó; cây mới giống cây mẹ. Không dạy chữ "vô tính", "nhân giống", "clone" (mức hiểu, để Scientist *Vòng đời và sinh sản*).
> Tên gọi: khoai tây là thân củ; bài chỉ nói "củ" · "tuber", không gọi là rễ (`_topic.md` Tên gọi, SK-051 dòng 100).
> G1–G5: khoai tây (Nam Mỹ, trồng khắp thế giới), dâu tây, liễu (ôn đới), húng quế, lan chi đứng cạnh rau muống, khoai lang (gần bé). Không bảo bé tự cắt cành (mục An toàn): chữ nói "a piece of stem", không dao, kéo.

## Ý chính
1.en: Some plants grow again from a piece of stem.
1.vi: Có cây mọc lại được từ một đoạn thân.
2.en: A potato has eyes. Each eye can grow a new plant.
2.vi: Củ khoai tây có mắt. Mỗi mắt có thể mọc thành một cây mới.
3.en: The baby plant is a copy of its parent.
3.vi: Cây con là bản sao của cây mẹ.
> Ba ý đi từ thấy được (đoạn cành ra rễ) tới củ có mắt rồi tới ý chung (cây mới giống cây mẹ). Chín; năm và bảy; chín từ.
> K1–K16 (SK-157, 10/12, content-editor L): K1 đạt (ô đầu nhắc hạt, bé đã học); K3 đạt (tả "mọc từ đoạn thân" rồi mới gọi "cutting"); K5 đạt (ô cuối trả lời câu trục); K8 đạt; K9 đạt; K10, K13 soát rồi; K14 tự đếm 2 (tuber, leafy plant theo máy; `cutting`, `eye` là từ thường trong ngữ cảnh, `runner` SK-144 đã nhận); K15 ≤ 3 ví dụ mỗi ô; K16 một số mỗi ô, bỏ số trong `fact` ô Mắt khoai tây. Ghép ý chính (tính tay): ý ba đổi chữ để hết gap 1 (trước đây chung "new", "plants" với ô From a seed và ô Potato eyes): nay ý ba ghép ô Just like the parent với chung baby, plant, copy, parent; các ô khác chỉ chung "plant" (1), gap ≥ 3.
> [CẦN KIỂM] Cành giâm ra rễ (húng quế, rau muống, liễu); mắt khoai tây là chồi ngủ, mỗi mắt mọc được một mầm; cây mọc từ cành, củ, ngó mang gen y như cây mẹ. Nguồn: Royal Horticultural Society, "Propagation: cuttings"; University of Minnesota Extension, "Growing potatoes in the home garden".

## Khởi động

> Hai câu, DOK một, hai dạng (w1 `true_false`, w2 `single_choice`). Bài này là bài thứ bảy mươi lăm.
> - w1 ôn bài 7 (hôm trước): quả ké móc vào lông thú. Đáp án Đúng.
> - w2 ôn bài 3 (năm bài trước, khoảng một tuần): cây để dành thức ăn trong rễ. Nối thẳng sang ý củ của bài này.

### w1
id: 3f4dc380-c008-41ac-90f0-10ec377d6b25
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-song-the-nao/hat-di-xa
prompt.en: Burrs travel by hooking onto animal fur.
prompt.vi: Quả ké đi xa bằng cách móc vào lông thú.
image.brief: Dùng lại hình `explore_animals` ở bài `cay-song-the-nao/hat-di-xa`. Từ khoá tìm ảnh (EN): cocklebur burrs on plant close up
image.alt.en: Hooked burrs growing on a plant
image.alt.vi: Quả ké có gai móc, dễ móc vào lông thú
answer: true
hint.en: Look at the tiny hooks on each burr.
hint.vi: Em nhìn những cái móc nhỏ trên quả ké nhé.
explanation_correct.en: Yes! Tiny hooks grab fur, and the burr rides along.
explanation_correct.vi: Đúng rồi! Móc nhỏ bám vào lông, và quả ké đi theo.
explanation_wrong.en: It is true. Burrs hook onto fur and ride along.
explanation_wrong.vi: Câu này đúng. Quả ké móc vào lông thú và đi theo.
feedback_false.en: Look again. The hooks catch on passing fur.
feedback_false.vi: Em nhìn lại nhé. Móc của quả ké mắc vào lông con vật đi qua.

### w2
id: 7cbfee52-b61b-4740-bcfc-5b794dbf26a1
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-song-the-nao/la-lam-thuc-an-cho-cay
prompt.en: Where can a plant store extra food?
prompt.vi: Cây có thể để dành thức ăn dư ở đâu?
image.brief: Dùng lại hình `tray_makes` ở bài `cay-song-the-nao/la-lam-thuc-an-cho-cay`. Từ khoá tìm ảnh (EN): ripe mangoes hanging on tree leaves
image.alt.en: Ripe mangoes hanging among green leaves
image.alt.vi: Những quả xoài chín treo giữa lá xanh
hint.en: Think of a carrot under the ground.
hint.vi: Em nghĩ tới củ cà rốt dưới đất nhé.
explanation_correct.en: Yes! Plants store food in roots, fruit and seeds.
explanation_correct.vi: Đúng rồi! Cây để dành thức ăn trong rễ, quả và hạt.
explanation_wrong.en: The answer is in its roots, like a carrot.
explanation_wrong.vi: Đáp án là trong rễ, như củ cà rốt.
> Hình câu hỏi app ẩn. Ba lựa chọn ảnh chụp mượn.

#### option w2_roots
correct: true
label.en: in its roots
label.vi: trong rễ
image.brief: [ảnh] Mấy củ cà rốt còn lá đặt trên bàn gỗ, crop 4:3 (SK-157 designer 10/12: ảnh riêng của bài này, bài 1 đã bỏ từ `taproot`; CC BY 2.0, cogdogblog). Từ khoá tìm ảnh (EN): fresh carrots with leaves on table
image.alt.en: Fresh carrots with green tops on a table
image.alt.vi: Mấy củ cà rốt còn lá đặt trên bàn

#### option w2_air
correct: false
feedback.en: Air goes into leaves. Food is not kept there.
feedback.vi: Không khí đi vào lá. Thức ăn không cất ở đó.
label.en: in the air
label.vi: trong không khí
image.brief: Dùng lại hình `tray_air` ở bài `cay-song-the-nao/la-lam-thuc-an-cho-cay`. Từ khoá tìm ảnh (EN): tall grass bending in wind
image.alt.en: Tall grass bending in the wind
image.alt.vi: Cỏ cao ngả rạp theo gió

#### option w2_soil
correct: false
feedback.en: Soil gives water and nutrients. Plants keep food inside.
feedback.vi: Đất cho nước và chất khoáng. Cây cất thức ăn bên trong mình.
label.en: in the soil
label.vi: trong đất
image.brief: Dùng lại hình `arrange_soil` ở bài `cay-song-the-nao/nuoc-di-trong-than-cay`. Từ khoá tìm ảnh (EN): moist dark garden soil close up after rain
image.alt.en: Dark, wet soil after rain
image.alt.vi: Đất sẫm màu, ẩm ướt sau mưa
## Học

> Câu hỏi trục: Do new plants from stems and tubers match their parent? · Cây mới mọc từ cành, từ củ có giống cây mẹ không?

> Bốn ô. Ô đầu nhắc lại cách quen (hạt), ba ô sau ứng với ba ý chính. Ô cuối "Just like the parent" trả lời câu trục.
> - Hạt (nhắc lại, Explorer *Lớn lên*): hạt đậu nảy mầm.
> - Cành giâm (ý chính một): cành húng quế ra rễ trong cốc nước trơn.
> - Mắt củ (ý chính hai): củ khoai tây mọc mầm ở mắt.
> - Giống cây mẹ (ý chính ba): cây dâu tây thả ngó, cây con mọc ở đầu ngó.
> Ghép ý chính với ô (tính tay): ý một ghép ô From a stem; ý hai ghép ô Potato eyes; ý ba ghép ô Just like the parent (đều nguyên câu). Nhờ phiên chính chạy `validate --key-points`.
> `fact` (SK-076): không câu nào nói "có cây mọc từ đoạn thân hay củ" bằng chữ của ý sửa câu q6.

### explore
id: cddeed7d-b18a-4adf-a464-621d0bc558d4
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_seed
label.en: From a seed
label.vi: Từ hạt
color: vang_hoe
sentence.en: Many new plants grow from seeds.
sentence.vi: Nhiều cây mới mọc lên từ hạt.
fact.en: A bean seed holds a tiny plant folded inside.
fact.vi: Trong hạt đậu có một cây con tí hon nằm gập lại.
> [CẦN KIỂM] Hạt đậu có phôi (rễ mầm, chồi mầm, hai lá mầm) gập bên trong. Nguồn (chưa mở): Royal Horticultural Society, "Seeds: how they germinate", https://www.rhs.org.uk/; Encyclopaedia Britannica, "Seed", https://www.britannica.com/science/seed-plant-reproductive-part. Câu chín từ.
image.brief: [ảnh] Một hạt đậu vừa nảy mầm: thân mầm cong nhú lên, hai lá mầm còn khép, chụp cận; không tay, không cốc có chữ, không chữ. (Designer 02/12: ảnh chọn thấy thân cong và hai lá mầm, không thấy rễ; alt không nói rễ.) Thẻ từ câu q2 `q2_seed` dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): bean seed germinating shoot seed leaves
image.alt.en: A bean seed sprouting
image.alt.vi: Hạt đậu đang nảy mầm
examples.1.en: rice, beans and sunflowers grow from seeds
examples.1.vi: lúa, đậu và hướng dương mọc lên từ hạt
examples.2.en: but seeds are not the only way
examples.2.vi: nhưng hạt không phải cách duy nhất
examples.3.en: some plants also grow from their own parts
examples.3.vi: có cây còn mọc lên từ chính một phần của mình
> Ô nhắc lại (Explorer *Lớn lên* bài 5, *Cây mọc lên từ hạt*). Ví dụ hai, ba mở ý bài mà không dùng chữ của ý sửa câu q6.

#### group explore_cutting
label.en: From a stem
label.vi: Từ đoạn thân
color: gi_dong
sentence.en: Some plants grow again from a piece of stem.
sentence.vi: Có cây mọc lại được từ một đoạn thân.
fact.en: Willow twigs pushed into wet ground often grow into trees.
fact.vi: Cành liễu cắm xuống đất ướt thường mọc thành cây.
> [CẦN KIỂM] Cành liễu ra rễ rất dễ; người ta cắm cành liễu ven bờ sông cho mọc thành cây giữ bờ. Nguồn (chưa mở): Royal Horticultural Society, "Salix: propagation", https://www.rhs.org.uk/; U.S. Department of Agriculture Natural Resources Conservation Service, "Willow cuttings for streambank planting", https://www.nrcs.usda.gov/. Câu mười từ.
image.brief: [ảnh] Mấy cành húng quế (hay rau muống) cắm trong một cốc thuỷ tinh trơn đựng nước, thấy rõ rễ trắng mảnh mọc ra ở đoạn thân ngập nước, đặt trên bậu cửa sổ có nắng, chụp cận; không tay, không cốc có chữ, không nhãn, không chữ. Thẻ từ câu q2 `q2_cutting` và từ `cutting` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): basil cuttings rooting in glass of water
image.alt.en: Stem pieces with new white roots in water
image.alt.vi: Mấy đoạn thân ra rễ trắng mới trong cốc nước
examples.1.en: water spinach stems root fast in water
examples.1.vi: ngọn rau muống cắm nước ra rễ rất nhanh
examples.2.en: basil and mint grow from stem pieces
examples.2.vi: húng quế và bạc hà mọc từ đoạn thân
examples.3.en: roots grow first, then new leaves
examples.3.vi: rễ mọc trước, rồi lá mới mọc sau
> [CẦN KIỂM] Rau muống, húng quế, bạc hà ra rễ khi cắm đoạn thân vào nước. Nguồn: Royal Horticultural Society, "Herbs: propagation"; University of Florida IFAS Extension, "Water spinach". G5: rau muống (gần bé) đứng cạnh húng quế, bạc hà (khắp thế giới).

#### group explore_eyes
label.en: Potato eyes
label.vi: Mắt khoai tây
color: nau_dat
sentence.en: A potato has eyes. Each eye can grow a new plant.
sentence.vi: Củ khoai tây có mắt. Mỗi mắt có thể mọc thành một cây mới.
fact.en: A potato plant can grow many new potatoes.
fact.vi: Một cây khoai tây có thể ra nhiều củ khoai mới.
> [CẦN KIỂM] Một khóm khoai tây thường cho khoảng năm tới hai mươi củ tuỳ giống, đất. Nguồn (chưa mở): University of Minnesota Extension, "Growing potatoes in the home garden", https://extension.umn.edu/; International Potato Center (CIP), "Potato facts", https://cipotato.org/. SK-157: bỏ số ("ten or more") để hết cảnh báo `fact_numbers`; chữ "many" đứng đúng với khoảng năm tới hai mươi. Câu tám từ.
image.brief: [ảnh] Một củ khoai tây đã mọc mầm: từ mấy chỗ lõm (mắt) trên vỏ nhú ra những mầm ngắn xanh tím, chụp cận trên nền gỗ hay nền đất trơn; không tay, không túi có chữ, không chữ. Thẻ Chơi `arrange_shoot` và lựa chọn `q1_eyes` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): sprouting potato tuber close up shoots from eyes
image.alt.en: A potato with short shoots growing from its eyes
image.alt.vi: Củ khoai tây có mầm ngắn mọc ra từ mắt
examples.1.en: a potato is a tuber with small dips called eyes
examples.1.vi: khoai tây là một loại củ, có những chỗ lõm nhỏ gọi là mắt
examples.2.en: a shoot grows out of each eye
examples.2.vi: mỗi mắt nhú ra một mầm
examples.3.en: sweet potatoes sprout new shoots too
examples.3.vi: củ khoai lang cũng nảy mầm mới
> [CẦN KIỂM] Khoai lang (rễ củ) cũng nảy chồi, người ta trồng bằng dây hay củ. Nguồn: Encyclopaedia Britannica, "Sweet potato". Ví dụ ba chỉ nói "củ", không phân biệt thân củ, rễ củ. Không rủ bé ăn khoai tây mọc mầm (mục An toàn: không câu nào nói ăn).

#### group explore_copy
label.en: Just like the parent
label.vi: Giống cây mẹ
color: do_son
sentence.en: The baby plant is a copy of its parent.
sentence.vi: Cây con là bản sao của cây mẹ.
fact.en: Strawberry runners grow roots wherever they touch soil.
fact.vi: Ngó dâu tây chạm đất ở đâu là ra rễ ở đó.
> [CẦN KIỂM] Cây dâu tây thả ngó (thân bò), đầu ngó chạm đất ra rễ thành cây con. Nguồn (chưa mở): Royal Horticultural Society, "Strawberries: propagating from runners", https://www.rhs.org.uk/; University of Minnesota Extension, "Growing strawberries", https://extension.umn.edu/. Câu tám từ.
image.brief: [ảnh] Một cây dâu tây có một ngó dài bò trên mặt đất, đầu ngó là một cây con nhỏ đã cắm rễ, lá giống hệt cây mẹ, chụp từ trên chéo xuống; không tay, không chậu có chữ, không chữ. (Designer 02/12: ảnh chọn thấy ngó và cây con giữa đá, không thấy cây mẹ; alt chỉ tả ngó và cây con.) Hình câu q4 (app ẩn) và từ `runner` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): strawberry runner baby plant rooting soil
image.alt.en: A baby strawberry plant on a long runner
image.alt.vi: Cây dâu tây con ở đầu một ngó dài
examples.1.en: a red rose cutting grows red roses
examples.1.vi: cành giâm hoa hồng đỏ cho hoa hồng đỏ
examples.2.en: a spider plant's babies hang from long stems
examples.2.vi: cây con của lan chi treo trên những cọng dài
> version giữ (SK-168 A7, K10): ví dụ 2 dạy lan chi trước q4 (`q4_spider`); ví dụ cũ "lá giống hệt cây mẹ" đã có ở câu chính và `fact`. Ví dụ 8 từ. Dữ kiện lan chi cùng [CẦN KIỂM] ở `q4_spider` (RHS; University of Wisconsin–Madison Extension).
examples.3.en: farmers grow sweet bananas from shoots this way
examples.3.vi: người trồng chuối lấy cây con mọc từ gốc để trồng tiếp
> [CẦN KIỂM] Chuối trồng (giống không hạt) nhân bằng chồi con ở gốc. Nguồn: Encyclopaedia Britannica, "Banana"; FAO, "Banana propagation". Ví dụ một ngược với câu q3 (q3 hỏi hoa hồng đỏ cho hoa vàng): bé được nghe ý đúng trước khi gặp câu q3.

### new_words
id: ff0cb2cd-2c8d-4351-bf96-0fedbe9f2ea7
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: cutting, tuber, eye

## Chơi

> Ráp vòng `arrange_board` `cycle` "Vòng của cây khoai tây". Bốn ô theo chiều mũi tên: Củ có mắt (ô mốc, đặt sẵn) → Mầm → Cây lá xanh → Củ mới; ba thẻ bé đặt. Bốn mũi tên có nhãn (bậc 3 theo lộ trình: `cycle` gắn tên mũi tên): "sprouts" · "nảy mầm" (củ → mầm), "grows up" · "lớn lên" (mầm → cây), "stores food" · "cất thức ăn" (cây → củ mới), "is planted" · "đem trồng" (củ mới → củ có mắt). Mũi tên ô một mang mũi tên từ ô bốn về, như *Vòng tuần hoàn của nước*.
> Trò chơi dùng ngay ý chính hai và ba (củ mới mọc ra cây giống hệt; vòng quay lại), và nối câu w2 (cây cất thức ăn). Không ô hạt, không ô hoa: vòng này không qua hạt.
> Nền: hình giấy cắt style E (SK-095) mới, khung 5:6. Thẻ: bốn ảnh chụp cùng một kiểu (cây khoai tây ngoài ruộng hay củ trên nền đất), crop vuông 1:1; như *Vòng tuần hoàn của nước* (thẻ ảnh chụp trên nền giấy cắt).
> Kiểm trùng Quiz: câu q5 xếp cành giâm (chuỗi thẳng), không phải vòng khoai tây.

### arrange
id: c5479a74-139a-4460-b4c9-a346cd95ba9c
type: arrange_board
version: 1
layout: cycle
prompt.en: Finish the potato loop. What comes next?
prompt.vi: Em ghép tiếp vòng của cây khoai tây. Tiếp theo là gì?
fixed: arrange_s1
background_image.brief: [hình vẽ] Giấy cắt style E (SK-095), khung 5:6: một luống đất nâu nhìn nghiêng có lát cắt dưới mặt đất; góc dưới trái là đất trống có một chỗ trũng nhỏ, góc trên trái là mặt đất với một chấm mầm nhỏ, góc trên phải là mấy khóm lá khoai tây xanh dưới nắng, góc dưới phải là lát cắt đất có vài hình củ tròn mờ; Mặt Trời ở giữa trên; giữa vòng để trống. Không chữ, không mũi tên, không số, không người, không dụng cụ.
background_image.alt.en: A garden bed above and below the ground
background_image.alt.vi: Một luống đất, thấy cả trên và dưới mặt đất
messages.start.en: The potato is set. Follow the arrows round.
messages.start.vi: Củ khoai tây đã đặt sẵn. Em đi theo mũi tên một vòng nhé.
messages.done.en: Great! New potatoes can start the loop again.
messages.done.vi: Tuyệt! Củ mới lại bắt đầu một vòng nữa.
> `prompt` hai câu năm và bốn từ; `start` bảy từ; `done` bảy từ. Chữ mới, **cần clip** EN và VI.

#### slot arrange_s1
answer: arrange_tuber
arrow.en: is planted
arrow.vi: đem trồng

#### slot arrange_s2
answer: arrange_shoot
arrow.en: sprouts
arrow.vi: nảy mầm

#### slot arrange_s3
answer: arrange_plant
arrow.en: grows up
arrow.vi: lớn lên

#### slot arrange_s4
answer: arrange_new
arrow.en: stores food
arrow.vi: cất thức ăn

#### card arrange_new
label.en: New potatoes
label.vi: Củ mới
image.brief: [ảnh] Một khóm khoai tây vừa được đào lên, dưới gốc lộ ra nhiều củ mới tròn, vàng nâu, còn dính đất, chụp ngang mặt đất; không người, không tay, không xẻng, không giỏ có chữ, không chữ. Thẻ vuông 1:1. Hình câu q6 dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): potato plant dug up new tubers soil
image.alt.en: A dug-up potato plant with many new potatoes
image.alt.vi: Khóm khoai tây đào lên, có nhiều củ mới
feedback.en: Where does the plant keep its extra food?
feedback.vi: Cây cất thức ăn dư ở đâu?

#### card arrange_plant
label.en: Leafy plant
label.vi: Cây lá xanh
image.brief: [ảnh] Một hàng cây khoai tây xanh tốt, lá rậm, vài chùm hoa trắng nhỏ, mọc trên luống đất ngoài ruộng, chụp ngang tầm; không người, không máy, không biển, không chữ. Thẻ vuông 1:1. Hình câu q2 (app ẩn) dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): potato plants growing field rows green leaves
image.alt.en: Leafy green potato plants growing in rows
image.alt.vi: Những cây khoai tây lá xanh mọc thành hàng
feedback.en: The shoot grows tall first. Then what?
feedback.vi: Mầm lớn lên trước. Rồi sao nữa?

#### card arrange_tuber
label.en: Potato with eyes
label.vi: Củ có mắt
image.brief: [ảnh] Một củ khoai tây chưa nảy mầm, thấy rõ mấy chỗ lõm nhỏ (mắt) trên vỏ, chụp cận trên nền đất trơn; khác ảnh `explore_eyes` (chưa có mầm); không tay, không chữ. Thẻ vuông 1:1. (Designer 02/12: ảnh chọn là crop một củ khoai đỏ vừa đào, cùng loạt với `arrange_new`; mắt chỉ là chấm nhỏ, nên gợi ý câu q1 nói "chấm nhỏ".) Hình câu q1 (app ẩn) và từ `tuber` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): potato tuber eyes close up unsprouted
image.alt.en: A freshly dug red potato with tiny eyes
image.alt.vi: Củ khoai tây đỏ vừa đào, có mắt nhỏ

#### card arrange_shoot
label.en: Shoots
label.vi: Mầm
image.brief: Dùng lại hình `explore_eyes`. Từ khoá tìm ảnh (EN): sprouting potato tuber close up shoots from eyes
image.alt.en: A potato with short shoots growing from its eyes
image.alt.vi: Củ khoai tây có mầm ngắn mọc ra từ mắt
feedback.en: What grows out of the eyes first?
feedback.vi: Thứ gì nhú ra từ mắt trước tiên?
> `feedback` thẻ không gọi tên ô.

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Năm format: `single_choice` (q1), `fill_blank_bank` (q2), `true_false` (q3 Sai; q6 Sai lời Na), `multi_choice` (q4, một đáp án đúng), `order_sequence` (q5). Dãy format khác bài 7 và bài 9.
> Kiểu hình: q5 toàn giấy cắt; mọi câu khác toàn ảnh chụp.
> Ảnh hiện trong lượt không lặp (luật ảnh 11): w1 ảnh bài 7; w2 ba ảnh mượn; q1 `explore_eyes`, `q1_petals` bài 6, `q1_leaves` bài 1; q2 `explore_cutting`, `explore_seed`, `tray_hibiscus` bài 5; q3 ảnh mới; q4 ảnh mới và hai ảnh mượn; q5 năm hình giấy cắt; q6 `arrange_new`. Hình câu w2, q1, q2, q4, q5 app ẩn.

### q1
id: 24279590-afa2-40d2-ad63-e686bdd26dd0
format: single_choice
version: 1
dok: 1
prompt.en: Which part of a potato grows a new plant?
prompt.vi: Phần nào của củ khoai tây mọc thành cây mới?
image.brief: Dùng lại hình `arrange_tuber`. Từ khoá tìm ảnh (EN): potato tuber eyes close up unsprouted
image.alt.en: A freshly dug red potato with tiny eyes
image.alt.vi: Củ khoai tây đỏ vừa đào, có mắt nhỏ
hint.en: Look for tiny spots on the skin.
hint.vi: Em tìm những chấm nhỏ trên vỏ nhé.
explanation_correct.en: Yes! Each eye can grow a new plant.
explanation_correct.vi: Đúng rồi! Mỗi mắt có thể mọc thành một cây mới.
explanation_wrong.en: The answer is the eyes. Shoots grow out of them.
explanation_wrong.vi: Đáp án là mắt củ. Mầm nhú ra từ đó.
> DOK 1: nhớ lại ý chính hai. Ba ảnh chụp. Hình câu hỏi app ẩn.

#### option q1_eyes
correct: true
label.en: its eyes
label.vi: mắt củ
image.brief: Dùng lại hình `explore_eyes`. Từ khoá tìm ảnh (EN): sprouting potato tuber close up shoots from eyes
image.alt.en: A potato with short shoots growing from its eyes
image.alt.vi: Củ khoai tây có mầm ngắn mọc ra từ mắt

#### option q1_petals
correct: false
feedback.en: Petals are on flowers, not on a potato.
feedback.vi: Cánh hoa ở trên hoa, không ở trên củ khoai tây.
label.en: petals
label.vi: cánh hoa
image.brief: Dùng lại ảnh `q1_petals` ở bài `cay-song-the-nao/ong-buom-giup-hoa` (cánh hoa đồng tiền rời).
image.alt.en: Loose pink and red petals
image.alt.vi: Những cánh hoa hồng đỏ rời

#### option q1_leaves
correct: false
feedback.en: A potato has no leaves. Look at its skin.
feedback.vi: Củ khoai tây không có lá. Em nhìn vỏ củ nhé.
label.en: leaves
label.vi: lá
image.brief: Dùng lại hình `q1_leaves` ở bài `cay-song-the-nao/re-hut-nuoc`. Từ khoá tìm ảnh (EN): fresh green leaves on a branch
image.alt.en: Fresh green leaves on a branch
image.alt.vi: Cành lá xanh tươi

### q2
id: fa89f119-01b2-4895-a72e-2cac29c73028
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `arrange_plant`. Từ khoá tìm ảnh (EN): potato plants growing field rows green leaves
image.alt.en: Leafy green potato plants growing in rows
image.alt.vi: Những cây khoai tây lá xanh mọc thành hàng
sentence.en: A piece of stem that grows roots is a {1}.
sentence.vi: Một đoạn thân mọc ra rễ gọi là {1}.
answers: q2_cutting
hint.en: Think of basil stems in a glass of water.
hint.vi: Em nghĩ tới mấy cành húng quế trong cốc nước nhé.
explanation_correct.en: Yes! A cutting grows roots and becomes a plant.
explanation_correct.vi: Đúng rồi! Cành giâm ra rễ và thành một cây.
explanation_wrong.en: The answer is cutting. It grows into a new plant.
explanation_wrong.vi: Đáp án là cành giâm. Nó mọc thành một cây mới.
> Câu Từ mới (SK-047): ô trống là từ core `cutting`. Câu EN, VI không chứa gốc từ của đáp án ("cut", "giâm"). Câu EN mười từ (tính `{1}` là một từ). Ba thẻ ảnh chụp cận. Hình câu hỏi app ẩn.

#### bank q2_seed
label.en: seed
label.vi: hạt
feedback.en: A seed is not a piece of stem.
feedback.vi: Hạt không phải là một đoạn thân.
image.brief: Dùng lại hình `explore_seed`. Từ khoá tìm ảnh (EN): bean seed germinating shoot seed leaves
image.alt.en: A bean seed sprouting
image.alt.vi: Hạt đậu đang nảy mầm

#### bank q2_cutting
label.en: cutting
label.vi: cành giâm
image.brief: Dùng lại hình `explore_cutting`. Từ khoá tìm ảnh (EN): basil cuttings rooting in glass of water
image.alt.en: Stem pieces with new white roots in water
image.alt.vi: Mấy đoạn thân ra rễ trắng mới trong cốc nước

#### bank q2_flower
label.en: flower
label.vi: bông hoa
feedback.en: A flower makes seeds. It is not a stem piece.
feedback.vi: Hoa giúp tạo hạt. Hoa không phải đoạn thân.
image.brief: Dùng lại hình `tray_hibiscus` ở bài `cay-song-the-nao/hoa-va-su-thu-phan`. Từ khoá tìm ảnh (EN): pink hibiscus flower open close up
image.alt.en: A big pink flower with wide petals
image.alt.vi: Bông hoa hồng to có cánh rộng

### q3
id: ef072184-1c97-4f46-8e4a-1fec4a803464
format: true_false
version: 1
dok: 2
prompt.en: A cutting from a red rose will grow yellow roses.
prompt.vi: Cành giâm từ cây hồng đỏ sẽ nở hoa hồng vàng.
image.brief: [ảnh] Một khóm hoa hồng đỏ đang nở ngoài vườn, lá xanh, chụp cận ngang tầm; không người, không tay, không lọ, không nơ, không chữ. Từ khoá tìm ảnh (EN): red rose bush blooming garden
image.alt.en: A rose bush with bright red flowers
image.alt.vi: Khóm hoa hồng nở hoa đỏ tươi
answer: false
hint.en: Is a new plant like its parent plant?
hint.vi: Cây mới có giống cây mẹ không?
explanation_correct.en: A cutting grows just like its parent. It grows red roses.
explanation_correct.vi: Cành giâm lớn lên giống hệt cây mẹ. Nó nở hoa hồng đỏ.
explanation_wrong.en: New plants match the parent. Red roses grow red roses.
explanation_wrong.vi: Cây mới giống cây mẹ. Hồng đỏ cho hoa hồng đỏ.
feedback_true.en: A cutting copies its parent. The roses stay red.
feedback_true.vi: Cành giâm giống hệt cây mẹ. Hoa vẫn màu đỏ.
> DOK 2: áp ý chính ba vào một cây mới (hoa hồng). Đáp án Sai; `explanation_correct` đứng một mình được. Câu EN mười từ.
> `explanation_correct.en` hai câu, bảy và bốn từ.

### q4
id: 46c55ad5-b886-4495-93f7-66eef30535b0
format: multi_choice
version: 1
dok: 2
prompt.en: Which one shows a new plant growing without seeds?
prompt.vi: Hình nào cho thấy cây mới mọc lên mà không cần hạt?
instruction.en: Pick the right answer or answers.
instruction.vi: Em chọn đáp án đúng (có thể nhiều hơn một).
> version giữ (SK-168): chỉ đổi instruction (A8).
image.brief: Dùng lại hình `explore_copy`. Từ khoá tìm ảnh (EN): strawberry runner baby plant rooting soil
image.alt.en: A baby strawberry plant on a long runner
image.alt.vi: Cây dâu tây con ở đầu một ngó dài
hint.en: Look for tiny new plants hanging from the parent.
hint.vi: Em tìm những cây con tí hon treo trên cây mẹ nhé.
explanation_correct.en: Yes! The spider plant grows babies on its stems.
explanation_correct.vi: Đúng rồi! Cây lan chi mọc cây con trên những cọng dài.
explanation_wrong.en: Only the spider plant. Its babies hang on long stems.
explanation_wrong.vi: Chỉ có cây lan chi. Cây con treo trên những cọng dài.
> DOK 2: nhận ra cách mới (cây con trên cọng) từ ý chính một, ba; lan chi đã được dạy ở ví dụ 2 ô Giống cây mẹ (SK-168 A7), bé nhận lại hình chứ không đoán từ chưa học. **Một đáp án đúng.** Bẫy: ong mang phấn (giúp tạo hạt, bài 5) và lá mục (chất khoáng, bài 4). Câu EN chín từ. Ba lựa chọn (`option_count` cho phép hai tới sáu), ba ảnh chụp.

#### option q4_spider
correct: true
label.en: spider plant babies
label.vi: cây con của lan chi
image.brief: [ảnh] Một chậu cây lan chi (Chlorophytum comosum) treo, có mấy cọng dài rủ xuống, đầu mỗi cọng là một cây con nhỏ có lá sọc, chụp ngang tầm; chậu trơn, không nhãn, không tay, không chữ. (Designer 02/12: cây con lủng lẳng ở đầu ngó, hơi mờ trong khung 5:2; alt nói một cây con.) Từ khoá tìm ảnh (EN): spider plant plantlets hanging runners
image.alt.en: A baby plant dangling from a spider plant stem
image.alt.vi: Cây con treo lủng lẳng ở đầu cọng lan chi
> [CẦN KIỂM] Lan chi (cỏ lan chi, cây dây nhện) mọc cây con ở đầu cọng hoa dài; cây con ra rễ khi chạm đất. Nguồn: Royal Horticultural Society, "Chlorophytum comosum"; University of Wisconsin–Madison Extension, "Spider plant".

#### option q4_bee
correct: false
feedback.en: The bee carries pollen. That helps make seeds.
feedback.vi: Con ong mang phấn hoa. Việc đó giúp tạo ra hạt.
label.en: a bee in a flower
label.vi: con ong trong bông hoa
image.brief: Dùng lại hình `explore_animals` ở bài `cay-song-the-nao/hoa-va-su-thu-phan`. Từ khoá tìm ảnh (EN): bee covered in pollen on flower
image.alt.en: A bee dusted with yellow pollen on a flower
image.alt.vi: Con ong lấm tấm phấn vàng đậu trên hoa

#### option q4_leaves
correct: false
feedback.en: These leaves are rotting. They feed the soil.
feedback.vi: Những chiếc lá này đang mục. Lá mục làm đất tốt hơn.
label.en: rotting leaves
label.vi: lá mục
image.brief: Dùng lại hình `explore_nutrients` ở bài `cay-song-the-nao/thi-nghiem-cay-thieu-mot-thu-thi-sao`. Từ khoá tìm ảnh (EN): fallen leaves rotting into soil
image.alt.en: Brown leaves rotting into dark soil
image.alt.vi: Lá nâu đang mục dần thành đất sẫm màu

### q5
id: f3e10a97-a9ba-423d-b8a2-d04777964bc2
format: order_sequence
version: 1
dok: 2
prompt.en: Put the cutting's story in order.
prompt.vi: Em xếp câu chuyện của cành giâm theo thứ tự.
image.brief: [hình vẽ] Giấy cắt style E (SK-095), khung 4:3: một bậu cửa sổ có nắng, trên đó một cốc thuỷ tinh trơn đựng nước và một chậu đất trơn cạnh nhau, chưa có cây. Không mũi tên, không chữ, không số, không người, không dao, kéo. Cùng bộ mảnh với bốn thẻ.
image.alt.en: A glass of water and a pot on a sill
image.alt.vi: Cốc nước và chậu đất trên bậu cửa có nắng
answer: q5_glass, q5_roots, q5_soil, q5_plant
hint.en: Roots must grow before it goes in soil.
hint.vi: Rễ phải mọc ra trước khi trồng xuống đất.
explanation_correct.en: Yes! Stem in water, roots grow, then it is planted.
explanation_correct.vi: Đúng rồi! Cắm thân vào nước, rễ mọc, rồi đem trồng.
explanation_wrong.en: Stem in water, roots, into soil, then a bushy plant.
explanation_wrong.vi: Thân cắm nước, ra rễ, trồng xuống đất, rồi thành cây rậm lá.
> DOK 2: xếp bốn khung cùng cảnh (ý chính một). Thẻ dọc khoảng 0,72:1, giấy cắt cùng bộ mảnh, chỉ khác đoạn thân ở đâu, có rễ chưa (luật ảnh 8). Thẻ trong file không theo thứ tự đúng. Hình câu hỏi app ẩn.

#### item q5_soil
label.en: it is planted in soil
label.vi: đem trồng xuống đất
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ dọc khoảng 0,72:1, cùng bộ mảnh: đoạn thân có chùm rễ trắng đã cắm trong chậu đất, vẫn chỉ vài lá; cốc nước trống bên cạnh. Không mũi tên, không chữ, không số.
image.alt.en: The rooted stem now planted in a pot
image.alt.vi: Đoạn thân có rễ đã trồng trong chậu đất

#### item q5_glass
label.en: a stem piece goes in water
label.vi: cắm đoạn thân vào nước
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ dọc khoảng 0,72:1, cùng bộ mảnh: một đoạn thân có vài lá cắm trong cốc nước, phần ngập nước trơn, chưa có rễ; chậu đất trống bên cạnh. Không mũi tên, không chữ, không số.
image.alt.en: A leafy stem piece standing in a glass of water
image.alt.vi: Đoạn thân có lá cắm trong cốc nước

#### item q5_plant
label.en: it grows into a bushy plant
label.vi: lớn thành cây rậm lá
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ dọc khoảng 0,72:1, cùng bộ mảnh: chậu đất có một cây rậm lá, cao hơn hẳn; cốc nước trống bên cạnh. Không mũi tên, không chữ, không số.
image.alt.en: A bushy plant growing in the pot
image.alt.vi: Một cây rậm lá mọc trong chậu

#### item q5_roots
label.en: white roots grow
label.vi: rễ trắng mọc ra
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ dọc khoảng 0,72:1, cùng bộ mảnh: cùng đoạn thân trong cốc nước, ở phần ngập nước có một chùm rễ trắng mảnh; chậu đất trống bên cạnh. Không mũi tên, không chữ, không số.
image.alt.en: White roots growing from the stem in water
image.alt.vi: Rễ trắng mọc ra từ đoạn thân trong nước

### q6
id: 41e8ff14-1a94-4d7b-bc67-ae18a26b3b3e
format: true_false
version: 1
dok: 3
misconception: plants_only_from_seeds
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Every plant starts as a seed. There is no other way.
statement.vi: Cây nào cũng bắt đầu từ hạt. Không có cách nào khác.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `arrange_new`. Từ khoá tìm ảnh (EN): potato plant dug up new tubers soil
image.alt.en: A dug-up potato plant with many new potatoes
image.alt.vi: Khóm khoai tây đào lên, có nhiều củ mới
hint.en: Think about a potato with eyes.
hint.vi: Em nghĩ tới củ khoai tây có mắt nhé.
explanation_correct.en: Some plants grow from a stem piece or a tuber.
explanation_correct.vi: Có cây mọc lên từ một đoạn thân hay một củ.
explanation_wrong.en: Na mixed it up. A potato eye can grow a plant.
explanation_wrong.vi: Na nhầm rồi. Mắt khoai tây cũng mọc thành cây được.
feedback_true.en: Remember the basil in water. It had no seed.
feedback_true.vi: Em nhớ cành húng quế trong cốc nước. Nó không có hạt.
> DOK 3: kiểm một khẳng định chung bằng hai bằng chứng của Chơi và Học (củ, cành giâm). Lời Na hai câu, sáu và năm từ. `explanation_correct` đúng chữ `correction` của `plants_only_from_seeds` (mười từ; lượt 6 rút từ mười một từ, sửa cả `_topic.md`), đứng một mình được.

## Từ vựng

### cutting
id: 2fb9a367-05f6-4eeb-8aba-02cb08448cff
tier: core
term.en: cutting
term.vi: cành giâm
example.en: A cutting grows roots in a glass of water.
example.vi: Cành giâm ra rễ trong cốc nước.
image.brief: Dùng lại hình `explore_cutting`. Từ khoá tìm ảnh (EN): basil cuttings rooting in glass of water
image.alt.en: Stem pieces with new white roots in water
image.alt.vi: Mấy đoạn thân ra rễ trắng mới trong cốc nước

### tuber
id: bc99bd2e-27a1-48cb-8ee6-0b05a613231f
tier: core
term.en: tuber
term.vi: củ
example.en: A potato is a tuber that grows underground.
example.vi: Khoai tây là một loại củ lớn lên dưới đất.
image.brief: Dùng lại hình `arrange_tuber`. Từ khoá tìm ảnh (EN): potato tuber eyes close up unsprouted
image.alt.en: A freshly dug red potato with tiny eyes
image.alt.vi: Củ khoai tây đỏ vừa đào, có mắt nhỏ

### eye
id: 5802190f-59e7-4501-8e99-f416997423af
tier: core
term.en: eye
term.vi: mắt củ khoai
example.en: A shoot pokes out of each potato eye.
example.vi: Mỗi mắt khoai tây nhú ra một mầm.
image.brief: [ảnh] Cận cảnh một mắt khoai tây: chỗ lõm nhỏ trên vỏ có một mầm tím nhỏ xíu vừa nhú, chụp macro; không tay, không chữ. Khác ảnh `explore_eyes` và `arrange_tuber`. Từ khoá tìm ảnh (EN): potato eye macro tiny sprout
image.alt.en: A tiny sprout poking out of a potato eye
image.alt.vi: Mầm nhỏ xíu nhú ra từ một mắt khoai tây
> Ảnh riêng để `arrange_tuber` không quá ba chỗ.

### runner
id: 00003eb6-62d5-4f69-84fe-57417437b099
tier: extra
term.en: runner
term.vi: ngó; thân bò
example.en: A strawberry runner grows a baby plant at its end.
example.vi: Ngó dâu tây mọc ra một cây con ở đầu ngó.
image.brief: Dùng lại hình `explore_copy`. Từ khoá tìm ảnh (EN): strawberry runner baby plant rooting soil
image.alt.en: A baby strawberry plant on a long runner
image.alt.vi: Cây dâu tây con ở đầu một ngó dài

## Thưởng

### mother_of_thousands_card
id: 1c478c6e-7244-46e4-86b2-c30ec633a2ae
set: plant_life
rarity: common
name.en: Mother of thousands
name.vi: Cây mẹ ngàn con
tag.en: Babies on every leaf
tag.vi: Cây con trên mép lá
fact.en: Tiny baby plants grow along the edges of its leaves.
fact.vi: Những cây con tí hon mọc dọc mép lá của nó.
image.brief: [ảnh] Cận cảnh một chiếc lá cây Kalanchoe daigremontiana (hay cây sống đời Kalanchoe pinnata), dọc mép lá có hàng cây con tí hon có rễ nhỏ, chụp macro; không tay, không chậu có chữ, không chữ. Thẻ vuông: chiếc lá giữa khung. Từ khoá tìm ảnh (EN): Kalanchoe daigremontiana plantlets leaf edge
image.alt.en: A leaf edge lined with tiny baby plants
image.alt.vi: Mép lá có một hàng cây con tí hon
> [CẦN KIỂM] Kalanchoe daigremontiana (Madagascar) mọc cây con dọc mép lá, cây con rụng xuống đất mọc thành cây mới; cây sống đời (Kalanchoe pinnata), phổ biến ở nước ta, cũng mọc cây con ở khía lá. Nguồn (chưa mở): Royal Botanic Gardens Kew, "Kalanchoe daigremontiana", https://powo.science.kew.org/; Missouri Botanical Garden, "Kalanchoe daigremontiana", https://www.missouribotanicalgarden.org/. Tên VI "cây mẹ ngàn con" là biên tập dịch theo nghĩa; [CẦN KIỂM] nếu chuyên môn muốn dùng "cây sống đời" thì đổi `name.en` thành "Life plant" và ảnh sang K. pinnata. Đổi thẻ so với kế hoạch (`strawberry_card`) vì dâu tây đã là ô Học; thẻ này bất ngờ hơn. Key không trùng thẻ đã có (grep 02/12).
> `fact` mười từ, khác `fact` các ô Học.

## Ghi chú cho hoạ sĩ

- **Hình giấy cắt style E (sáu, SK-095):**
  - Nền vòng Chơi `arrange.background_image` (khung 5:6, luống đất thấy trên và dưới mặt đất; bốn góc khớp bốn ô: đất trống dưới trái, mầm trên trái, khóm lá trên phải, củ dưới phải). Không chữ, không mũi tên.
  - Bộ mảnh "bậu cửa sổ": hình câu q5 (4:3) và bốn thẻ q5 dọc khoảng 0,72:1 (thân trong cốc chưa rễ; thân trong cốc có rễ; thân có rễ trong chậu; cây rậm lá trong chậu). Cốc, chậu trơn, không chữ, không dao, kéo, không tay.
- **Ảnh mới cần tìm (mười):** ô Học `explore_seed` (đậu nảy mầm), `explore_cutting` (cành húng quế ra rễ trong cốc), `explore_eyes` (khoai tây mọc mầm), `explore_copy` (ngó dâu tây có cây con); thẻ Chơi `arrange_tuber` (củ có mắt, chưa mầm), `arrange_plant` (ruộng khoai tây), `arrange_new` (khóm khoai đào lên); lựa chọn `q4_spider` (lan chi có cây con); hình câu q3 (khóm hồng đỏ); từ `eye` (mắt khoai macro); thẻ `mother_of_thousands_card`.
- **Ảnh mượn:** bài 7 `explore_animals` (w1); bài 3 `explore_store` (hình câu w2, app ẩn), `tray_air` (w2); bài 1 từ `taproot` (w2), `q1_leaves` (q1); bài 6 `q1_petals` (q1); bài 2 `arrange_soil` (w2); bài 5 `tray_hibiscus` (q2), `explore_animals` (q4); bài 4 `explore_nutrients` (q4).
- **Số chỗ dùng mỗi ảnh trong bài (tối đa ba; không ảnh nào hiện hai lần trong lượt):**
  - `explore_eyes`: ô Học, thẻ Chơi `arrange_shoot`, lựa chọn `q1_eyes` (ba).
  - `explore_cutting`: ô Học, thẻ từ `q2_cutting`, từ `cutting` (ba).
  - `explore_copy`: ô Học, hình câu q4 (app ẩn), từ `runner` (ba).
  - `arrange_tuber`: thẻ Chơi, hình câu q1 (app ẩn), từ `tuber` (ba). Từ `eye` dùng ảnh riêng.
  - `explore_seed`: ô Học, thẻ từ `q2_seed` (hai).
  - `arrange_plant`: thẻ Chơi, hình câu q2 (app ẩn) (hai).
  - `arrange_new`: thẻ Chơi, hình câu q6 (hai).
  - Mọi ảnh khác: một chỗ.
- **Đúng khoa học (luật ảnh 10):** mắt khoai tây là chỗ lõm có chồi, không nhầm vết dập; mầm khoai tây ngắn, chắc (mọc trong chỗ có ánh sáng), không cần mầm dài trắng; rễ cành giâm mọc từ đoạn thân ngập nước, không phải rễ đã có sẵn; ngó dâu tây là thân bò trên mặt đất, cây con ở đầu ngó; lan chi có cây con ở đầu cọng, không nhầm cỏ lan chi khác. Cốc, chậu trơn, không nhãn.
- **Màu:** Học: Từ hạt `vang_hoe`, Từ đoạn thân `gi_dong` (đổi từ `xanh_la` 02/12: màu hợp lệ chỉ có `do_son` · `vang_hoe` · `gi_dong` · `cham` · `nau_dat`), Mắt khoai tây `nau_dat`, Giống cây mẹ `do_son`.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (`explore`, bốn nhóm, mỗi nhóm có `fact`), `word_list` (`new_words`, ba từ core: cutting, tuber, eye).
  - Chơi (SK-080): `arrange_board` (`arrange`), `layout: cycle`, bốn ô theo chiều mũi tên, `fixed: arrange_s1` (củ có mắt), ba thẻ bé đặt, bốn `arrow.*` (ô một mang mũi tên từ ô bốn về), `background_image` (giấy cắt mới, khung 5:6). Discoverer `check_all`. `thinking_tool: feedback_loop` ở frontmatter.
  - Khởi động: w1 `true_false` Đúng (`cay-song-the-nao/hat-di-xa`), w2 `single_choice` ba lựa chọn (`cay-song-the-nao/la-lam-thuc-an-cho-cay`). DOK 1.
  - Quiz: `single_choice` (q1), `fill_blank_bank` (q2), `true_false` (q3 Sai), `multi_choice` (q4, ba lựa chọn, một đúng), `order_sequence` (q5, bốn thẻ), `true_false` (q6 Sai, `speaker: na`, `misconception: plants_only_from_seeds`). Năm format. DOK 1, 1, 2, 2, 2, 3.
- **Tham chiếu:** chạy `ids` sau bài 7. Bài 9 trỏ bài này ở Khởi động.
- **Màn Chơi, ví dụ để kiểm:** mở màn → app đọc `start`; củ có mắt đặt sẵn; bé đặt Cây lá xanh vào ô hai → bấm Kiểm tra → sai, `feedback` của thẻ; đặt đúng Mầm, Cây lá xanh, Củ mới → `done`, +10 XP.
- **Số từ EN trên một màn:** Học khoảng hai mươi tám ở ô Mắt khoai tây; Quiz nhiều chữ nhất q6 (khoảng hai mươi lăm).
- **Giọng đọc:** chuỗi VI không chữ số, không ký hiệu. Nghe thử VI "cành giâm", "mắt củ", "ngó dâu tây", "lan chi", "cây mẹ ngàn con". Nghe thử EN "cutting", "tuber", "runner", "willow", "basil", "spider plant".
- **Từ EN có thể ngoài Starters/Movers:** cutting, tuber, runner, willow, twigs, basil, mint, spinach, sprout, shoot, bushy, parent, rotting, pollen.
