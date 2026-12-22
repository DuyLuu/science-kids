---
id: 9a159700-2718-4930-88b9-d95454061c51
topic: cay-song-the-nao
slug: hat-di-xa
order: 7
stage: core
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: How seeds travel
vi: Hạt đi xa: nhờ gió, nước và con vật
> Khớp từng chữ danh mục (`content/syllabus.json`, key `what-plants-do-and-what-they-need`, bài 7).

## Mục tiêu
en: I can name three ways seeds travel.
vi: Em kể được hạt đi xa nhờ gió, nước và con vật.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-095 lượt 6, ngày 02/12/2026. Mọi dòng `id:` để trống.
> Lesson Oak *seed-formation-and-seed-dispersal*: chỉ lấy ý hạt đi xa; bỏ phần vòng đời (Explorer *Lớn lên* bài 5; Scientist *Vòng đời và sinh sản* bài 5). Không dạy chữ "dispersal" (mục Chữ cấm); dùng "travel", "spread".
> G1–G5: cây phong, bồ công anh, bạch dương, sồi (ôn đới), dừa (bờ biển nhiệt đới khắp thế giới) đứng cạnh cỏ may, cây gạo, đước, sen (gần bé). Hạt ké, cỏ may chỉ nhìn (mục An toàn).

## Ý chính
1.en: Seeds that land far away get room to grow.
1.vi: Hạt rơi xa cây mẹ thì có chỗ để mọc.
2.en: Light seeds with wings or fluff ride the wind.
2.vi: Hạt nhẹ có cánh hay có lông bay theo gió.
3.en: Some seeds float away. Animals carry hooked seeds and fruit.
3.vi: Có hạt trôi theo nước. Con vật mang đi hạt có móc và hạt trong quả.
> Ba ý đi từ vì sao (cần chỗ trống) tới cách đi bằng gió rồi bằng nước và con vật. Tám; chín; bốn và sáu từ.
> K1–K16 (SK-157, 10/12, content-editor L): K1 đạt (ô đầu mở bằng cây con trong rừng, bé quen); K3 đạt ("spread", "float" sau khi tả ý); K5 đạt (ô cuối trả lời câu trục); K8 đạt; K9 đạt; K10, K13 soát rồi; K14 tự đếm 3 theo `--unbold group` (hook, parachute, mangrove; `spread`, `float` là từ thường máy không tính ở HEAD; `mangrove` là tên cây có ảnh, không đổi so với HEAD); K15 ≤ 3 ví dụ mỗi ô; K16 không số. Không Lamarck: ý một bỏ "để tìm chỗ" (ý định của hạt), nói hạt rơi xa thì có chỗ mọc. Ví dụ bốn châu lục: cây phong (Bắc Mỹ), bồ công anh (châu Âu), cây dầu (châu Á), dừa (vùng biển nhiệt đới), sồi, bông gạo/gòn (Mỹ, Phi, Á). Ghép ý chính (tính tay): ý một ghép ô Room to grow (chung `grow`, `room`, `seeds`...; các ô khác chỉ chung `seeds`), gap ≥ 3.
> [CẦN KIỂM] Hạt phát tán nhờ gió (hạt nhẹ, có cánh, có lông), nước (quả nổi), con vật (quả thịt được ăn, hạt có móc bám lông, hạt được chôn giấu); hạt mọc ngay dưới cây mẹ phải tranh ánh sáng, nước. Nguồn: Royal Botanic Gardens Kew, "Seed dispersal"; Smithsonian Gardens, "Seed dispersal".

## Khởi động

> Hai câu, DOK một, hai dạng (w1 `true_false`, w2 `single_choice`). Bài này là bài thứ bảy mươi tư.
> - w1 ôn bài 6 (hôm trước): ong không chỉ làm mật. Đáp án Sai.
> - w2 ôn bài 2 (năm bài trước, khoảng một tuần): nước đi lên theo thân.

### w1
id: fe59d12b-f40f-47c8-81b9-5a410eace95f
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-song-the-nao/ong-buom-giup-hoa
prompt.en: Bees are only useful because they make honey.
prompt.vi: Ong chỉ có ích vì ong làm ra mật.
image.brief: Dùng lại hình `explore_recall` ở bài `cay-song-the-nao/ong-buom-giup-hoa`. Từ khoá tìm ảnh (EN): honeybee pollen basket legs macro flower
image.alt.en: A honeybee with balls of yellow pollen on its legs
image.alt.vi: Ong mật có những viên phấn vàng trên chân
answer: false
hint.en: Think what bees carry on their legs.
hint.vi: Em nghĩ xem ong mang gì trên chân nhé.
explanation_correct.en: Bees also carry pollen, so plants can make fruit.
explanation_correct.vi: Ong còn mang phấn hoa, nhờ đó cây kết được quả.
explanation_wrong.en: Bees carry pollen too. That helps plants make fruit.
explanation_wrong.vi: Ong còn mang phấn hoa. Việc đó giúp cây kết quả.
feedback_true.en: Bees carry pollen, too. Fruit trees need that.
feedback_true.vi: Ong còn mang phấn hoa. Cây ăn quả cần việc đó.
> Đáp án Sai; `explanation_correct` đứng một mình được. Không gắn `misconception:` (key `bees_only_make_honey` đã gắn ở câu q6 bài 6). `alt` chép đúng ảnh gốc bài 6.

### w2
id: b6e2f951-90f2-4621-9aca-0f295bf16f7d
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-song-the-nao/nuoc-di-trong-than-cay
prompt.en: Where does water go after the roots take it in?
prompt.vi: Rễ hút nước vào rồi, nước đi đâu tiếp?
image.brief: Dùng lại hình `explore_tubes` ở bài `cay-song-the-nao/nuoc-di-trong-than-cay`.
image.alt.en: A stem cut open, with thin tubes running up inside
image.alt.vi: Thân cây cắt dọc, bên trong có những ống mảnh chạy lên
hint.en: Remember the white flower in blue water.
hint.vi: Em nhớ lại bông hoa trắng cắm trong nước xanh nhé.
explanation_correct.en: Yes! Water travels up the stem to the leaves.
explanation_correct.vi: Đúng rồi! Nước đi lên theo thân tới lá.
explanation_wrong.en: The answer is up the stem, to the leaves.
explanation_wrong.vi: Đáp án là đi lên theo thân, tới lá.
> Hình câu hỏi app ẩn. Ba lựa chọn ảnh chụp mượn.

#### option w2_up
correct: true
label.en: up the stem
label.vi: lên theo thân
image.brief: Dùng lại hình `explore_up` ở bài `cay-song-the-nao/nuoc-di-trong-than-cay`. Từ khoá tìm ảnh (EN): sunflower stem from below leaves sky
image.alt.en: Tall green corn stems reaching up to leaves
image.alt.vi: Thân ngô xanh cao vươn lên tới lá

#### option w2_soil
correct: false
feedback.en: Roots took it from the soil. It moves on.
feedback.vi: Rễ đã lấy nước từ đất. Nước đi tiếp.
label.en: back into the soil
label.vi: trở lại đất
image.brief: Dùng lại hình `arrange_soil` ở bài `cay-song-the-nao/nuoc-di-trong-than-cay`. Từ khoá tìm ảnh (EN): moist dark garden soil close up after rain
image.alt.en: Dark, wet soil after rain
image.alt.vi: Đất sẫm màu, ẩm ướt sau mưa

#### option w2_down
correct: false
feedback.en: Water inside a plant travels up, not down.
feedback.vi: Nước trong cây đi lên, không đi xuống.
label.en: deeper down into the ground
label.vi: xuống sâu hơn trong đất
image.brief: Dùng lại hình `explore_roots` ở bài `da-va-dat/the-nao-la-dat-tot`. Từ khoá tìm ảnh (EN): plant roots in soil close up
image.alt.en: Plant roots spreading through soil
image.alt.vi: Rễ cây len trong đất

## Học

> Câu hỏi trục: How do seeds get far from their parent plant? · Hạt đi xa khỏi cây mẹ bằng cách nào?

> Bốn ô ứng với ba ý chính; ý ba có hai ô (nước, con vật) để chuẩn bị Chơi ba giỏ. Ô cuối "By animals" nhắc lại ba cách đi (gió, nước, con vật) nên trả lời câu trục.
> - Chỗ để mọc (ý chính một): cây con mọc ở khoảng trống có nắng trong rừng.
> - Nhờ gió (ý chính hai): quả cánh cây phong.
> - Nhờ nước (ví dụ của ý ba): quả dừa nảy mầm trên bãi cát.
> - Nhờ con vật (ý chính ba): chùm quả ké có gai móc trên cây (không có ảnh hợp giấy phép cho ké bám lông chó).
> Ghép ý chính với ô (tính tay): ý một ghép ô Room to grow (nguyên câu); ý hai ghép ô By wind (nguyên câu); ý ba ghép ô By animals (nguyên câu; ô By water chung một từ: float). Nhờ phiên chính chạy `validate --key-points`.
> `fact` (SK-076): không câu nào nói "nhiều hạt đi rất xa" bằng chữ của ý sửa câu q6.

### explore
id: ddfa406b-db2d-406c-b6b8-9edf2c1bd58f
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_space
label.en: Room to grow
label.vi: Chỗ để mọc
color: nau_dat
sentence.en: Seeds that land far away get room to grow.
sentence.vi: Hạt rơi xa cây mẹ thì có chỗ để mọc.
fact.en: Some seeds can wait for years before they sprout.
fact.vi: Có loại hạt chờ nhiều năm rồi mới nảy mầm.
> [CẦN KIỂM] Nhiều hạt ngủ nghỉ trong đất nhiều năm, chờ đủ nước, ánh sáng, hơi ấm mới nảy mầm. Nguồn (chưa mở): Royal Botanic Gardens Kew, "Millennium Seed Bank: seed dormancy", https://www.kew.org/; Encyclopaedia Britannica, "Dormancy", https://www.britannica.com/science/dormancy.
image.brief: [ảnh] Một cây con mọc ở khoảng trống có nắng giữa rừng, xung quanh là thân cây lớn và bóng râm, chụp ngang tầm; không người, không lối đi, không chữ. Hình câu q1 (app ẩn) và từ `spread` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): tree seedling forest gap sunlight
image.alt.en: A young tree growing in a sunny forest gap
image.alt.vi: Cây non mọc ở khoảng trống có nắng trong rừng
examples.1.en: under the parent tree it is dark and crowded
examples.1.vi: dưới gốc cây mẹ thì tối và chật chội
examples.2.en: far away there may be light and water
examples.2.vi: ở xa có thể có ánh sáng và nước
examples.3.en: so seeds that land far get more room
examples.3.vi: nên hạt rơi xa có thêm chỗ để mọc

#### group explore_wind
label.en: By wind
label.vi: Nhờ gió
color: cham
sentence.en: Light seeds with wings or fluff ride the wind.
sentence.vi: Hạt nhẹ có cánh hay có lông bay theo gió.
fact.en: Maple seeds spin like tiny helicopters as they fall.
fact.vi: Quả cây phong xoay tít như chiếc trực thăng tí hon khi rơi.
> [CẦN KIỂM] Quả cánh (samara) của cây phong xoay khi rơi, rơi chậm nên gió mang đi xa hơn. Nguồn (chưa mở): U.S. Forest Service, "Maple seeds", https://www.fs.usda.gov/; Smithsonian Magazine, "How maple seeds fly", https://www.smithsonianmag.com/. Câu chín từ.
image.brief: [ảnh] Chùm quả cánh của cây phong (maple samara) treo trên cành, mỗi quả có một cánh mỏng, chụp cận nền trời hay lá xanh; không tay, không chữ. Giỏ `tray_wind` và lựa chọn `q1_maple` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): maple seeds samara hanging branch
image.alt.en: Winged maple seeds hanging from a branch
image.alt.vi: Quả cây phong có cánh treo trên cành
examples.1.en: dandelion seeds have fluffy parachutes
examples.1.vi: hạt bồ công anh có chiếc dù lông
examples.2.en: maple seeds have one thin wing
examples.2.vi: quả cây phong có một chiếc cánh mỏng
examples.3.en: some rainforest tree fruits have long wings
examples.3.vi: quả của vài loài cây rừng mưa có cánh dài
> Ví dụ ba: cây dầu (Dipterocarpus) ở rừng Đông Nam Á, có ở nước ta, đứng cạnh cây phong ôn đới (G5).

#### group explore_water
label.en: By water
label.vi: Nhờ nước
color: gi_dong
sentence.en: Coconuts float across the sea to new beaches.
sentence.vi: Quả dừa trôi qua biển tới những bãi cát mới.
fact.en: A floating coconut can drift at sea for months.
fact.vi: Quả dừa có thể trôi trên biển nhiều tháng liền.
> [CẦN KIỂM] Quả dừa có vỏ xơ nhiều khí, nổi được và vẫn nảy mầm sau nhiều tháng trôi trên biển. Nguồn (chưa mở): Encyclopaedia Britannica, "Coconut palm", https://www.britannica.com/plant/coconut-palm; Smithsonian Tropical Research Institute, "Coconut dispersal". **Nguồn đỡ một phần:** khoảng thời gian thay đổi; chữ cho bé nói "months".
image.brief: [ảnh] Một quả dừa nâu đã nảy mầm (lá non xanh nhú lên) nằm trên bãi cát ven biển, sóng phía sau, chụp gần ngang mặt cát; không người, không rác, không chữ. Giỏ `tray_water` và lựa chọn `q1_coconut` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): sprouting coconut on beach sand
image.alt.en: A coconut sprouting on a sandy beach
image.alt.vi: Quả dừa nảy mầm trên bãi cát
examples.1.en: a coconut has a thick, airy husk
examples.1.vi: quả dừa có lớp vỏ xơ dày, nhiều khí
examples.2.en: rivers carry seeds downstream
examples.2.vi: sông mang hạt trôi xuôi dòng
examples.3.en: lotus pods drop seeds into the pond
examples.3.vi: gương sen thả hạt xuống ao

#### group explore_animals
label.en: By animals
label.vi: Nhờ con vật
color: do_son
sentence.en: Some seeds float away. Animals carry hooked seeds and fruit.
sentence.vi: Có hạt trôi theo nước. Con vật mang đi hạt có móc và hạt trong quả.
fact.en: Birds eat berries and drop the seeds far away.
fact.vi: Chim ăn quả mọng rồi thả hạt ở nơi rất xa.
> [CẦN KIỂM] Nhiều loài chim ăn quả mọng, hạt đi qua ruột và rơi xuống nơi khác. Nguồn (chưa mở): Royal Botanic Gardens Kew, "Seed dispersal by animals", https://www.kew.org/; Smithsonian's National Zoo, "Birds as seed dispersers", https://nationalzoo.si.edu/. Câu chín từ.
image.brief: [ảnh] Chùm quả ké có gai móc (ké đầu ngựa, cocklebur) còn trên cây, chụp cận; không người, không tay, không chữ. (Designer 02/12: không có ảnh CC0/PD/CC BY nào cho ké bám lông chó; ảnh chọn là chùm quả ké đầu ngựa trên cây. Lời ô Học vẫn giữ ý con vật mang hạt đi; alt nói móc dễ mắc vào lông thú.) Giỏ `tray_animals` và lựa chọn `q1_burr` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): cocklebur burrs on plant close up
image.alt.en: Hooked burrs growing on a plant
image.alt.vi: Quả ké có gai móc, dễ móc vào lông thú
examples.1.en: burrs hook onto fur and ride along
examples.1.vi: quả ké móc vào lông thú rồi đi theo
examples.2.en: squirrels bury nuts and forget some
examples.2.vi: sóc chôn hạt rồi quên mất vài hạt
examples.3.en: forgotten nuts can grow into new trees
examples.3.vi: hạt bị quên có thể mọc thành cây mới
> Câu chính ô này là nguyên ý chính ba (hai câu), nên câu một nhắc lại ô Nhờ nước; ý ba ghép đúng ô này (nhiều từ chung nhất).

### new_words
id: 5ebf2b2e-a3f8-4f91-98f8-3c68ee5ca1f7
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: spread, hook, float

## Chơi

> Xếp vào ba giỏ cùng lúc (`sort_into_groups`): "Wind" · "Gió", "Water" · "Nước", "Animals" · "Con vật". Sáu thẻ, hai mỗi giỏ. Bậc 3 theo lộ trình: ba giỏ, thẻ **không có con vật, không có nước trong ảnh**, bé phải nhìn hình dạng hạt, quả để đoán cách đi; có thẻ gần ranh giới (trụ mầm đước trông như que, bông gạo trông như bông vải, quả mọng không thấy chim).
> Trò chơi dùng ngay ý chính hai, ba. Toàn ảnh chụp ngoài trời.
> Ảnh giỏ khác vật với mọi thẻ: giỏ gió là quả phong; giỏ nước là dừa; giỏ con vật là chùm quả ké trên cây. Riêng thẻ `tray_mangrove` là cây đước con đứng trong nước nông (không có ảnh trụ mầm đang trôi). Thẻ: bồ công anh, bông gạo · trụ mầm đước, gương sen · quả mọng đỏ, hạt sồi.

### tray
id: b63525ee-1a61-405e-84fc-1518d89b28f4
type: sort_into_groups
version: 1
prompt.en: How does each seed travel? Sort the seeds.
prompt.vi: Mỗi hạt đi xa bằng cách nào? Em xếp hạt vào đúng giỏ nhé.
messages.start.en: Look for wings, fluff, floats, or sweet fruit.
messages.start.vi: Em tìm cánh, lông tơ, vỏ nổi, hay quả ngọt.
messages.done.en: Great! Wind, water and animals carry seeds far.
messages.done.vi: Tuyệt! Gió, nước và con vật mang hạt đi xa.
> `prompt` hai câu năm và ba từ; `start` tám từ; `done` tám từ. Chữ mới, **cần clip** EN và VI.

#### group tray_wind
label.en: Wind
label.vi: Gió
color: cham
image.brief: Dùng lại hình `explore_wind`. Từ khoá tìm ảnh (EN): maple seeds samara hanging branch
image.alt.en: Winged maple seeds hanging from a branch
image.alt.vi: Quả cây phong có cánh treo trên cành

#### group tray_water
label.en: Water
label.vi: Nước
color: gi_dong
image.brief: Dùng lại hình `explore_water`. Từ khoá tìm ảnh (EN): sprouting coconut on beach sand
image.alt.en: A coconut sprouting on a sandy beach
image.alt.vi: Quả dừa nảy mầm trên bãi cát

#### group tray_animals
label.en: Animals
label.vi: Con vật
color: do_son
image.brief: Dùng lại hình `explore_animals`. Từ khoá tìm ảnh (EN): cocklebur burrs on plant close up
image.alt.en: Hooked burrs growing on a plant
image.alt.vi: Quả ké có gai móc, dễ móc vào lông thú

#### item tray_dandelion
label.en: Dandelion seeds
label.vi: Hạt bồ công anh
group: tray_wind
feedback.en: Each seed has a fluffy top, light as a feather.
feedback.vi: Mỗi hạt có chùm lông tơ, nhẹ như chiếc lông chim.
image.brief: Dùng lại hình `q3_seeds` ở bài `nuoc-doi-dang/khong-khi-o-quanh-ta`. Từ khoá tìm ảnh (EN): dandelion seed head fluffy
image.alt.en: Fluffy dandelion seeds ready to fly
image.alt.vi: Hạt bồ công anh sắp bay

#### item tray_kapok
label.en: Kapok fluff
label.vi: Bông gạo
group: tray_wind
feedback.en: Soft white fluff wraps these tiny seeds.
feedback.vi: Lớp bông trắng mềm bọc quanh những hạt nhỏ này.
image.brief: [ảnh] Quả gạo hay quả gòn (cây gạo Bombax, cây gòn Ceiba) nứt vỏ, bông trắng xốp bung ra trên cành, chụp cận nền trời; không người, không chữ. Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): kapok pod open white fluff seeds branch
image.alt.en: An open pod full of white, fluffy seeds
image.alt.vi: Quả nứt vỏ đầy bông trắng xốp
> [CẦN KIỂM] Hạt cây gạo, cây gòn có bông, bay theo gió. Nguồn: Encyclopaedia Britannica, "Kapok"; Royal Botanic Gardens Kew, "Ceiba pentandra". Cây gòn có ở châu Mỹ, châu Phi, châu Á (G5).

#### item tray_mangrove
label.en: Mangrove seedling
label.vi: Trụ mầm cây đước
group: tray_water
feedback.en: This young tree grew from a seedling that floated here.
feedback.vi: Cây con này mọc từ một trụ mầm đã trôi tới đây.
image.brief: [ảnh] Một cây đước con (Rhizophora) mọc lên từ trụ mầm cắm xuống bùn, đứng trong nước nông ven rừng ngập mặn, chụp gần; không người, không thuyền, không rác, không chữ. Thẻ vuông 1:1. (Designer 02/12: không có ảnh trụ mầm đang trôi hợp giấy phép; ảnh chọn *Baby red mangrove*. Ảnh có nước nông, lệch quy ước "thẻ không có nước"; bé vẫn phải nối trụ mầm với nước qua `feedback`.) Từ `float` dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): baby red mangrove seedling shallow water
image.alt.en: A young mangrove growing from a seedling in mud
image.alt.vi: Cây đước con mọc lên từ trụ mầm cắm xuống bùn
> [CẦN KIỂM] Trụ mầm đước nảy mầm ngay trên cây mẹ, rơi xuống, trôi theo nước rồi cắm rễ ở bãi bùn. Nguồn: Smithsonian Ocean, "Mangroves"; Encyclopaedia Britannica, "Mangrove". `alt` không nói "đang trôi" vì ảnh là cây con đã cắm bùn.

#### item tray_lotus_pod
label.en: Lotus seed pod
label.vi: Gương sen
group: tray_water
feedback.en: This pod grows over a pond. Where does it drop?
feedback.vi: Gương sen mọc trên mặt ao. Hạt rơi xuống đâu?
image.brief: [ảnh] Một gương sen xanh có những hạt sen trong lỗ, trên cuống dài vươn khỏi mặt ao, chụp cận; không người, không tay, không chữ. Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): lotus seed pod pond green
image.alt.en: A green lotus seed pod above a pond
image.alt.vi: Gương sen xanh vươn trên mặt ao
> [CẦN KIỂM] Gương sen già cúi xuống, hạt rơi vào nước; gương khô có thể trôi. Nguồn: Encyclopaedia Britannica, "Lotus (Nelumbo)". Thẻ gần ranh giới: bé phải nối "mọc trên ao" với nước.

#### item tray_berries
label.en: Red berries
label.vi: Quả mọng đỏ
group: tray_animals
feedback.en: Bright, sweet berries. Who likes to eat them?
feedback.vi: Quả mọng ngọt, màu đỏ tươi. Ai thích ăn chúng?
image.brief: [ảnh] Chùm quả mọng đỏ (quả thanh lương trà, quả nhựa ruồi hay quả cà phê chín) trên cành, chụp cận; không chim, không tay, không chữ. Thẻ vuông 1:1. Lựa chọn `q3_berries` dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): red berries cluster branch close up
image.alt.en: A cluster of shiny red berries on a branch
image.alt.vi: Chùm quả mọng đỏ bóng trên cành
> Ảnh không thấy chim (bé suy ra). Không rủ bé ăn quả lạ (mục An toàn); `feedback` hỏi "ai thích ăn", không nói em ăn.

#### item tray_acorn
label.en: Acorns
label.vi: Hạt sồi
group: tray_animals
feedback.en: Who gathers nuts and buries them for winter?
feedback.vi: Con vật nào nhặt hạt và chôn để dành cho mùa đông?
image.brief: [ảnh] Vài quả sồi (acorn) có mũ nằm trên lớp lá khô dưới gốc cây, chụp cận; không sóc, không tay, không chữ. Thẻ vuông 1:1. Lựa chọn `q3_acorns` và hình câu q2 (app ẩn) dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): acorns on fallen leaves ground
image.alt.en: A few acorns lying on dry leaves
image.alt.vi: Vài hạt sồi nằm trên lá khô
> `feedback` mọi thẻ tối đa mười từ, không gọi tên giỏ. Hai thẻ mỗi giỏ (luật chia đều).

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Năm format: `single_choice` (q1), `fill_blank_bank` (q2), `multi_choice` (q3, ba đáp án đúng), `order_sequence` (q4), `true_false` (q5 Sai, q6 Sai lời Na). Dãy format khác bài 6 và bài 8.
> Kiểu hình: q4 toàn giấy cắt; mọi câu khác toàn ảnh chụp.
> Ảnh hiện trong lượt không lặp (luật ảnh 11): w1 `explore_recall` bài 6; w2 ba ảnh mượn; q1 ba ảnh ô Học; q2 `q2_hooks`, `q2_wings`, `q2_petals` (ảnh `q1_petals` bài 6); q3 `tray_berries`, `tray_acorn`, `q3_grass`, `tray_dandelion`; q4 bốn thẻ giấy cắt; q5 ảnh mới; q6 ảnh mới. Hình câu w2, q1, q2, q3, q4 app ẩn (`tray_acorn` ở hình câu q2 bị ẩn, chỉ hiện ở q3).

### q1
id: efcc1a33-3177-46d2-9d86-4d85009d5330
format: single_choice
version: 2
dok: 1
prompt.en: Which one needs a windy day to travel far?
prompt.vi: Thứ nào cần ngày có gió để đi xa?
image.brief: Dùng lại hình `explore_space`. Từ khoá tìm ảnh (EN): tree seedling forest gap sunlight
image.alt.en: A young tree growing in a sunny forest gap
image.alt.vi: Cây non mọc ở khoảng trống có nắng trong rừng
hint.en: Think which seed is light enough to fly.
hint.vi: Em nghĩ xem hạt nào đủ nhẹ để bay nhé.
explanation_correct.en: Yes! Its thin wing spins it far from the tree.
explanation_correct.vi: Đúng rồi! Chiếc cánh mỏng làm nó xoay tít, bay xa khỏi cây.
explanation_wrong.en: The answer is the maple seed. Its wing catches wind.
explanation_wrong.vi: Đáp án là quả cây phong. Cánh của nó đón gió.
> DOK 1: nhớ lại ý chính hai. Ba lựa chọn là ảnh ba ô Học (ba cách đi). Hình câu hỏi app ẩn.

#### option q1_maple
correct: true
label.en: maple seeds
label.vi: quả cây phong
image.brief: Dùng lại hình `explore_wind`. Từ khoá tìm ảnh (EN): maple seeds samara hanging branch
image.alt.en: Winged maple seeds hanging from a branch
image.alt.vi: Quả cây phong có cánh treo trên cành

#### option q1_coconut
correct: false
feedback.en: A coconut is too heavy to fly. It floats.
feedback.vi: Quả dừa quá nặng để bay. Nó trôi trên nước.
label.en: a coconut
label.vi: quả dừa
image.brief: Dùng lại hình `explore_water`. Từ khoá tìm ảnh (EN): sprouting coconut on beach sand
image.alt.en: A coconut sprouting on a sandy beach
image.alt.vi: Quả dừa nảy mầm trên bãi cát

#### option q1_burr
correct: false
feedback.en: Burrs hook onto fur. They do not fly.
feedback.vi: Quả ké móc vào lông thú. Quả ké không bay.
label.en: burrs
label.vi: quả ké
image.brief: Dùng lại hình `explore_animals`. Từ khoá tìm ảnh (EN): cocklebur burrs on plant close up
image.alt.en: Hooked burrs growing on a plant
image.alt.vi: Quả ké có gai móc, dễ móc vào lông thú

### q2
id: dece338e-2006-4811-9fef-40289b80c95b
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `tray_acorn`. Từ khoá tìm ảnh (EN): acorns on fallen leaves ground
image.alt.en: A few acorns lying on dry leaves
image.alt.vi: Vài hạt sồi nằm trên lá khô
sentence.en: A burr held on to my sock with tiny {1}.
sentence.vi: Quả ké bám vào tất của tớ nhờ những {1} nhỏ xíu.
answers: q2_hooks
hint.en: Look closely at the burr's prickly tips.
hint.vi: Em nhìn kỹ những đầu gai của quả ké nhé.
explanation_correct.en: Yes! Tiny hooks grab fur, and the seed rides along.
explanation_correct.vi: Đúng rồi! Móc nhỏ bám vào lông, và hạt đi theo.
explanation_wrong.en: The answer is hooks. They catch on fur.
explanation_wrong.vi: Đáp án là móc. Móc vướng vào lông thú.
> Câu Từ mới (SK-047): ô trống là từ core `hook` (số nhiều). Câu EN, VI không chứa gốc từ của đáp án. Ba thẻ cùng là danh từ số nhiều, cùng ảnh chụp cận. Hình câu hỏi app ẩn.

#### bank q2_wings
label.en: wings
label.vi: cánh
feedback.en: Wings help seeds fly. Burrs grab fur instead.
feedback.vi: Cánh giúp hạt bay. Quả ké thì bám vào lông.
image.brief: [ảnh] Mấy quả cây dầu (Dipterocarpus) có hai cánh dài màu hồng nâu rơi trên nền lá rừng, chụp cận; không tay, không chữ. Từ khoá tìm ảnh (EN): dipterocarp winged fruits forest floor
image.alt.en: Fruits with two long wings on the forest floor
image.alt.vi: Quả có hai cánh dài nằm trên nền rừng

#### bank q2_hooks
label.en: hooks
label.vi: móc
image.brief: [ảnh] Cận cảnh một quả ké (burdock) thấy rõ những gai đầu cong như lưỡi câu nhỏ, chụp macro trên nền trơn hay nền lá; không tay, không chữ. Từ `hook` dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): burdock burr hooks macro
image.alt.en: A burr covered in tiny curved hooks
image.alt.vi: Quả ké phủ đầy móc cong nhỏ xíu

#### bank q2_petals
label.en: petals
label.vi: cánh hoa
feedback.en: Petals fall off flowers. They cannot grab fur.
feedback.vi: Cánh hoa rụng khỏi hoa. Cánh hoa không bám lông được.
image.brief: Dùng lại ảnh `q1_petals` ở bài `cay-song-the-nao/ong-buom-giup-hoa` (cánh hoa đồng tiền rời), crop 1:1 riêng cho thẻ từ.
image.alt.en: Loose pink and red petals
image.alt.vi: Những cánh hoa hồng đỏ rời

### q3
id: c4e9ce78-93d5-4ab8-9ee7-ed2e0d8bce9d
format: multi_choice
version: 1
dok: 2
prompt.en: Which seeds do animals help to travel?
prompt.vi: Những hạt nào đi xa nhờ con vật?
instruction.en: Pick the right answer or answers.
instruction.vi: Chọn đáp án đúng, có thể hơn một.
image.brief: Dùng lại hình `tray_kapok`. Từ khoá tìm ảnh (EN): kapok pod open white fluff seeds branch
image.alt.en: An open pod full of white, fluffy seeds
image.alt.vi: Quả nứt vỏ đầy bông trắng xốp
hint.en: Think about fur, beaks and hungry tummies.
hint.vi: Em nghĩ tới bộ lông, cái mỏ và những cái bụng đói nhé.
explanation_correct.en: Yes! Animals eat, bury or carry these seeds.
explanation_correct.vi: Đúng rồi! Con vật ăn, chôn hay mang theo những hạt này.
explanation_wrong.en: Berries, acorns and sticky grass seeds travel with animals.
explanation_wrong.vi: Quả mọng, hạt sồi và hạt cỏ bám dính đi xa nhờ con vật.
> DOK 2: phân loại theo ý chính ba, mỗi đáp án đúng một cách khác (ăn, chôn, bám). **Ba đáp án đúng**, trông khác hẳn nhau (chùm quả đỏ trên cành; hạt sồi trên lá khô; hạt cỏ mắc trên áo). Bẫy bồ công anh (gió). Bốn ảnh chụp. Hình câu hỏi app ẩn.

#### option q3_berries
correct: true
label.en: red berries
label.vi: quả mọng đỏ
image.brief: Dùng lại hình `tray_berries`. Từ khoá tìm ảnh (EN): red berries cluster branch close up
image.alt.en: A cluster of shiny red berries on a branch
image.alt.vi: Chùm quả mọng đỏ bóng trên cành

#### option q3_acorns
correct: true
label.en: acorns
label.vi: hạt sồi
image.brief: Dùng lại hình `tray_acorn`. Từ khoá tìm ảnh (EN): acorns on fallen leaves ground
image.alt.en: A few acorns lying on dry leaves
image.alt.vi: Vài hạt sồi nằm trên lá khô

#### option q3_grass
correct: true
label.en: sticky grass seeds
label.vi: hạt cỏ bám dính
image.brief: [ảnh] Cận cảnh hạt cỏ có gai bám trên quần áo hay lông thú, chụp cận; không người, không chân, không tay, không chữ. (Designer 02/12: không có ảnh cỏ may hợp giấy phép; ảnh chọn *Ventenata seeds in clothing*, PD: hạt cỏ khá nhỏ mắc cạnh khuy áo. Nhãn VI đổi "hạt cỏ may" thành "hạt cỏ bám dính" cho khớp ảnh.) Từ khoá tìm ảnh (EN): grass seeds stuck in clothing
image.alt.en: Small grass seeds caught on clothing by a button
image.alt.vi: Hạt cỏ nhỏ mắc vào áo, cạnh chiếc khuy
> [CẦN KIỂM] Nhiều loại hạt cỏ (cỏ may, Ventenata) có gai hay râu nhỏ, bám vào lông thú, quần áo. Nguồn: Encyclopaedia Britannica, "Chrysopogon"; CABI, "Chrysopogon aciculatus".

#### option q3_dandelion
correct: false
feedback.en: Dandelion seeds float on the wind, not on animals.
feedback.vi: Hạt bồ công anh bay theo gió, không nhờ con vật.
label.en: dandelion seeds
label.vi: hạt bồ công anh
image.brief: Dùng lại hình `q3_seeds` ở bài `nuoc-doi-dang/khong-khi-o-quanh-ta` (thẻ Chơi `tray_dandelion`). Từ khoá tìm ảnh (EN): dandelion seed head fluffy
image.alt.en: Fluffy dandelion seeds ready to fly
image.alt.vi: Hạt bồ công anh sắp bay

### q4
id: c9ca0eef-d5f8-4287-a2bd-a5469999e6de
format: order_sequence
version: 1
dok: 2
prompt.en: Put the coconut's trip in order.
prompt.vi: Em xếp chuyến đi của quả dừa theo thứ tự.
image.brief: [hình vẽ] Giấy cắt style E (SK-095), khung 4:3: một bãi biển có cây dừa nghiêng ra biển, vài quả dừa xanh trên ngọn, sóng biển; xa xa một bãi cát nhỏ trống. Không mũi tên, không chữ, không số, không người. Cùng bộ mảnh với bốn thẻ.
image.alt.en: A palm tree leaning over the sea
image.alt.vi: Cây dừa nghiêng ra biển
answer: q4_fall, q4_float, q4_land, q4_sprout
hint.en: It starts on the tree and ends as a plant.
hint.vi: Nó bắt đầu trên cây và kết thúc thành một cây non.
explanation_correct.en: Yes! The sea carried it to a new beach.
explanation_correct.vi: Đúng rồi! Biển đã đưa quả dừa tới một bãi cát mới.
explanation_wrong.en: Fall, float, wash ashore, then sprout into a palm.
explanation_wrong.vi: Rơi xuống, trôi đi, dạt vào bờ, rồi nảy mầm thành cây dừa.
> DOK 2: xếp bốn khung cùng cảnh (ô Nhờ nước, ý chính một). Thẻ dọc khoảng 0,72:1, giấy cắt cùng bộ mảnh, chỉ khác quả dừa ở đâu (luật ảnh 8). Thẻ trong file không theo thứ tự đúng. Hình câu hỏi app ẩn.

#### item q4_land
label.en: it washes onto a new beach
label.vi: dạt vào một bãi cát mới
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ dọc khoảng 0,72:1, cùng bộ mảnh: quả dừa nằm trên bãi cát nhỏ trống, sóng nhẹ phía sau, không có cây dừa nào gần. Không mũi tên, không chữ, không số.
image.alt.en: A coconut lying on an empty beach
image.alt.vi: Quả dừa nằm trên bãi cát trống

#### item q4_sprout
label.en: a new palm sprouts
label.vi: cây dừa non nảy mầm
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ dọc khoảng 0,72:1, cùng bãi cát nhỏ: từ quả dừa nhú lên mấy lá xanh non, rễ nhỏ cắm xuống cát. Không mũi tên, không chữ, không số.
image.alt.en: Green leaves growing out of a coconut
image.alt.vi: Lá xanh non mọc ra từ quả dừa

#### item q4_fall
label.en: it falls from the palm
label.vi: rơi xuống từ cây dừa
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ dọc khoảng 0,72:1, cùng bộ mảnh: cây dừa nghiêng ra biển, một quả dừa nâu nằm ở mép nước dưới gốc. Không mũi tên, không chữ, không số.
image.alt.en: A coconut at the water's edge under its palm
image.alt.vi: Quả dừa ở mép nước dưới gốc cây dừa

#### item q4_float
label.en: it floats out to sea
label.vi: trôi ra biển
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ dọc khoảng 0,72:1, cùng bộ mảnh: quả dừa nổi giữa những lớp sóng biển xanh chàm, không thấy bờ. Không mũi tên, không chữ, không số.
image.alt.en: A coconut bobbing on the open sea
image.alt.vi: Quả dừa nhấp nhô giữa biển khơi

### q5
id: 3becd248-3907-4309-81d7-2a3551c9ff1f
format: single_choice
version: 2
dok: 2
prompt.en: Many seedlings sprout under one big tree. What do they lack?
prompt.vi: Nhiều cây con mọc ngay dưới một cây to. Chúng thiếu gì?
image.brief: Dùng lại hình `q2_seedling` ở bài `cay-song-the-nao/thi-nghiem-cay-thieu-mot-thu-thi-sao`.
image.alt.en: A small bean seedling with two first leaves
image.alt.vi: Cây đậu con có hai lá mầm
hint.en: What do the big tree's leaves block?
hint.vi: Tán lá cây to che mất thứ gì nhỉ?
explanation_correct.en: Yes! The big tree takes most of the light and room.
explanation_correct.vi: Đúng rồi! Cây to chiếm gần hết ánh sáng và chỗ.
explanation_wrong.en: They lack light and room. The big tree takes most.
explanation_wrong.vi: Chúng thiếu ánh sáng và chỗ. Cây to chiếm gần hết rồi.
> SK-194 (22/12): ý chính một ("hạt đi xa để có chỗ mọc") trước đây không câu nào hỏi. Thay câu Đúng/Sai về hạt nặng (đoán được).

#### option q5_wind
correct: false
feedback.en: Wind moves light seeds. Seedlings do not need it to grow.
feedback.vi: Gió mang hạt nhẹ đi. Cây con không cần gió mạnh để lớn.
label.en: a strong wind
label.vi: gió mạnh
image.brief: Dùng lại hình `tray_air` ở bài `cay-song-the-nao/la-lam-thuc-an-cho-cay`. Từ khoá tìm ảnh (EN): palm trees in wind
image.alt.en: Palm trees bending in the wind
image.alt.vi: Hàng dừa nghiêng trong gió

#### option q5_room
correct: true
label.en: light and room
label.vi: ánh sáng và chỗ
image.brief: Dùng lại hình `q6` ở bài `cay-song-the-nao/la-lam-thuc-an-cho-cay`. Từ khoá tìm ảnh (EN): open sunny meadow
image.alt.en: An open green field in the sun
image.alt.vi: Đồng cỏ rộng đầy nắng

#### option q5_animals
correct: false
feedback.en: Animals can carry seeds. These seeds have already sprouted.
feedback.vi: Con vật mang hạt đi được. Nhưng hạt ở đây đã nảy mầm rồi.
label.en: animal visitors
label.vi: con vật ghé thăm
image.brief: Dùng lại hình `q3_butterfly` ở bài `cay-song-the-nao/hoa-va-su-thu-phan`. Từ khoá tìm ảnh (EN): butterfly on flower
image.alt.en: A yellow butterfly on a pink flower
image.alt.vi: Con bướm vàng trên bông hoa hồng

### q6
id: 5a7c0a8c-8546-4615-a137-5eba4eda98a3
format: true_false
version: 1
dok: 3
misconception: seeds_fall_under_parent
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Apples fall under the tree. So the seeds can't get away.
statement.vi: Táo rụng ngay dưới gốc cây. Vậy hạt chẳng đi đâu được.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Vài quả táo chín đỏ rụng nằm trên cỏ dưới gốc cây táo, chụp gần ngang mặt cỏ, thấy gốc cây phía sau; không người, không giỏ, không chữ. Từ khoá tìm ảnh (EN): fallen apples grass under tree
image.alt.en: Ripe apples lying in the grass under a tree
image.alt.vi: Những quả táo chín nằm trên cỏ dưới gốc cây
hint.en: Think who comes to eat a fallen apple.
hint.vi: Em nghĩ xem ai sẽ tới ăn quả táo rụng nhé.
explanation_correct.en: Many seeds travel far, by wind, water or animals.
explanation_correct.vi: Nhiều hạt đi rất xa, nhờ gió, nước hay con vật.
explanation_wrong.en: Na mixed it up. Animals eat apples and carry seeds away.
explanation_wrong.vi: Na nhầm rồi. Con vật ăn táo và mang hạt đi xa.
feedback_true.en: Fallen apples get eaten, and the seeds move on.
feedback_true.vi: Táo rụng bị con vật ăn, và hạt đi tiếp.
> DOK 3: bắt lỗi kết luận vội (thấy táo rụng gần nên nghĩ hạt không đi) bằng ý chính ba. Lời Na hai câu, sáu và bốn từ. `explanation_correct` đúng chữ `correction` của `seeds_fall_under_parent`, đứng một mình được.
> [CẦN KIỂM] Táo rụng được hươu, nai, chim, chuột ăn và mang hạt đi. Nguồn: Royal Botanic Gardens Kew, "Seed dispersal".

## Từ vựng

### spread
id: 3e1b3e20-098f-466e-a516-2cf589834eae
tier: core
term.en: spread
term.vi: lan ra; đi khắp nơi
example.en: Wind and animals help seeds spread far.
example.vi: Gió và con vật giúp hạt lan ra xa.
image.brief: Dùng lại hình `explore_space`. Từ khoá tìm ảnh (EN): tree seedling forest gap sunlight
image.alt.en: A young tree growing in a sunny forest gap
image.alt.vi: Cây non mọc ở khoảng trống có nắng trong rừng

### hook
id: 3857921c-a388-4128-883d-19a0c9973fb6
tier: core
term.en: hook
term.vi: móc
example.en: A burr hooks onto a dog's fur.
example.vi: Quả ké móc vào lông con chó.
image.brief: Dùng lại hình `q2_hooks`. Từ khoá tìm ảnh (EN): burdock burr hooks macro
image.alt.en: A burr covered in tiny curved hooks
image.alt.vi: Quả ké phủ đầy móc cong nhỏ xíu

### float
id: 9576f3ff-b844-4121-bd79-f5acfbaa557e
tier: core
term.en: float
term.vi: nổi; trôi
example.en: Coconuts and mangrove seedlings float on water.
example.vi: Quả dừa và trụ mầm đước nổi trên mặt nước.
image.brief: Dùng lại hình `tray_mangrove`. Từ khoá tìm ảnh (EN): baby red mangrove seedling shallow water
image.alt.en: A young mangrove growing from a seedling in mud
image.alt.vi: Cây đước con mọc lên từ trụ mầm cắm xuống bùn

### parachute
id: 8d123592-1936-4c13-90cf-69b72bba6778
tier: extra
term.en: parachute
term.vi: chiếc dù
example.en: Each dandelion seed hangs from a fluffy parachute.
example.vi: Mỗi hạt bồ công anh treo dưới một chiếc dù lông tơ.
image.brief: Dùng lại hình `q3_seeds` ở bài `nuoc-doi-dang/khong-khi-o-quanh-ta` (thẻ Chơi `tray_dandelion`). Từ khoá tìm ảnh (EN): dandelion seed head fluffy
image.alt.en: Fluffy dandelion seeds ready to fly
image.alt.vi: Hạt bồ công anh sắp bay

## Thưởng

### squirting_cucumber_card
id: 884544bb-9082-4ec9-8136-b489a768a44b
set: plant_life
rarity: common
name.en: Squirting cucumber
name.vi: Dưa phun hạt
tag.en: Shoots out its own seeds
tag.vi: Tự bắn hạt ra xa
fact.en: When ripe, it bursts and squirts its seeds out.
fact.vi: Khi chín, quả nổ tung và phun hạt ra ngoài.
image.brief: [ảnh] Cây dưa phun (Ecballium elaterium) bò trên đất khô, có mấy quả nhỏ xanh thuôn dài phủ lông, chụp cận; không tay, không người, không chữ. Thẻ vuông: quả giữa khung. Từ khoá tìm ảnh (EN): Ecballium elaterium squirting cucumber fruit
image.alt.en: Small, hairy green fruits on a low plant
image.alt.vi: Những quả nhỏ xanh có lông trên cây bò sát đất
> [CẦN KIỂM] Quả dưa phun (vùng Địa Trung Hải) khi chín rời cuống, phụt hạt cùng nước ra xa vài mét. Nguồn (chưa mở): Royal Botanic Gardens Kew, "Ecballium elaterium", https://powo.science.kew.org/; Encyclopaedia Britannica, "Squirting cucumber", https://www.britannica.com/plant/squirting-cucumber. Tên VI "dưa phun hạt" là tên biên tập đặt theo nghĩa, [CẦN KIỂM] xem có tên VI quen dùng không. Đổi thẻ so với kế hoạch (`coconut_card`) vì ô Học "Nhờ nước" đã dùng quả dừa; thẻ này thêm cách thứ tư (cây tự bắn hạt), bé chưa gặp ở Học. Key không trùng thẻ đã có (grep 02/12).
> `fact` khác `fact` các ô Học.

## Ghi chú cho hoạ sĩ

- **Hình giấy cắt style E (năm, SK-095), bộ mảnh "bãi dừa":** hình câu q4 (4:3, cây dừa nghiêng ra biển, bãi cát xa) và bốn thẻ q4 dọc khoảng 0,72:1 (quả dừa ở mép nước dưới gốc; quả dừa nổi giữa sóng; quả dừa trên bãi cát trống; lá non nhú ra từ quả). Không mũi tên, không chữ, không số, không người.
- **Ảnh mới cần tìm (mười ba):** ô Học `explore_space` (cây con ở khoảng trống rừng), `explore_wind` (quả cánh cây phong), `explore_water` (dừa nảy mầm trên cát), `explore_animals` (chùm quả ké trên cây); thẻ Chơi `tray_kapok`, `tray_mangrove`, `tray_lotus_pod`, `tray_berries`, `tray_acorn`; thẻ từ `q2_wings` (quả dầu hai cánh), `q2_hooks` (móc quả ké macro); lựa chọn `q3_grass` (cỏ may bám vải); hình câu q5 (hạt dẻ), q6 (táo rụng dưới gốc); thẻ `squirting_cucumber_card`.
- **Ảnh mượn:** bài 6 `explore_recall` (w1); bài 2 `explore_tubes` (hình câu w2, app ẩn), `explore_up`, `arrange_soil` (w2); *Thế nào là đất tốt* `explore_roots` (w2); *Không khí ở quanh ta* `tray_seeds` (thẻ Chơi `tray_dandelion`); bài 6 `q1_petals` (q2, crop 1:1 riêng).
- **Số chỗ dùng mỗi ảnh trong bài (tối đa ba; không ảnh nào hiện hai lần trong lượt):**
  - `explore_space`: ô Học, hình câu q1 (app ẩn), từ `spread` (ba).
  - `explore_wind`, `explore_water`, `explore_animals`: ô Học, giỏ, lựa chọn q1 (ba mỗi ảnh).
  - `tray_dandelion` (ảnh `tray_seeds` mượn): thẻ Chơi, lựa chọn `q3_dandelion`, từ `parachute` (ba).
  - `tray_acorn`: thẻ Chơi, hình câu q2 (app ẩn), lựa chọn `q3_acorns` (ba).
  - `tray_berries`: thẻ Chơi, lựa chọn `q3_berries` (hai).
  - `tray_kapok`: thẻ Chơi, hình câu q3 (app ẩn) (hai).
  - `tray_mangrove`: thẻ Chơi, từ `float` (hai).
  - `q2_hooks`: thẻ từ, từ `hook` (hai).
  - Mọi ảnh khác: một chỗ.
- **Đúng khoa học (luật ảnh 10):** quả phong là quả cánh (samara) thật, không nhầm lá; trụ mầm đước là trụ mầm (que dài xanh nâu), không nhầm cành gãy; quả ké có móc cong thật (burdock, cocklebur), không nhầm hạt dẻ gai; hạt sồi có mũ; bông ở `tray_kapok` bung từ quả trên cây (không phải bông vải trồng trên ruộng). Thẻ giỏ con vật **không có con vật** (ảnh giỏ con vật là chùm quả ké trên cây).
- **Màu:** Học: Chỗ để mọc `nau_dat`, Nhờ gió `cham`, Nhờ nước `gi_dong`, Nhờ con vật `do_son`. Chơi: giỏ Gió `cham`, Nước `gi_dong`, Con vật `do_son`.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (`explore`, bốn nhóm, mỗi nhóm có `fact`), `word_list` (`new_words`, ba từ core: spread, hook, float).
  - Chơi: `sort_into_groups` (`tray`), ba giỏ mở cùng lúc, sáu thẻ (hai mỗi giỏ). `thinking_tool: cluster`.
  - Khởi động: w1 `true_false` Sai (`cay-song-the-nao/ong-buom-giup-hoa`), w2 `single_choice` ba lựa chọn (`cay-song-the-nao/nuoc-di-trong-than-cay`). DOK 1.
  - Quiz: `single_choice` (q1), `fill_blank_bank` (q2), `multi_choice` (q3, bốn lựa chọn, ba đúng), `order_sequence` (q4, bốn thẻ), `true_false` (q5 Sai; q6 Sai, `speaker: na`, `misconception: seeds_fall_under_parent`). Năm format. DOK 1, 1, 2, 2, 2, 3.
- **Tham chiếu:** chạy `ids` sau bài 6. Bài 8 trỏ bài này ở Khởi động.
- **Màn Chơi, ví dụ để kiểm:** mở màn → app đọc `start`; bé thả Trụ mầm cây đước vào "Wind" → nảy về, `feedback`; thả vào "Water" → khoá; xếp năm thẻ còn lại → `done`, +10 XP.
- **Số từ EN trên một màn:** Học khoảng hai mươi chín ở ô Nhờ con vật (nhãn hai, câu mười, `fact` chín); Quiz nhiều chữ nhất q6 (khoảng hai mươi ba).
- **Giọng đọc:** chuỗi VI không chữ số, không ký hiệu. Nghe thử VI "trụ mầm đước", "gương sen", "bông gạo", "cỏ may", "quả ké", "dưa phun hạt". Nghe thử EN "maple", "kapok", "mangrove", "acorns", "burrs", "parachute", "squirting cucumber".
- **Từ EN có thể ngoài Starters/Movers:** spread, hook, float, parachute, burr, maple, kapok, mangrove, lotus, acorn, chestnut, husk, helicopters, downstream, squirrels, berries, sprout, ashore.
