---
id: b9db74d6-e188-49d8-a5fb-d56c13aad5f7
topic: cay-song-the-nao
slug: nuoc-di-trong-than-cay
order: 2
stage: core
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
thinking_tool: sequence
---

## Tiêu đề
en: Water moves up the stem
vi: Nước đi trong thân cây
> Khớp từng chữ danh mục (`content/syllabus.json`, key `what-plants-do-and-what-they-need`, bài 2).

## Mục tiêu
en: I can tell how water travels up a plant.
vi: Em kể được nước đi lên trong cây thế nào.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-095, ngày 02/12/2026. Mọi dòng `id:` để trống.
> Bài nối tiếp bài 1 (nước đã vào rễ), dừng ở lá. Không nói nước rời lá (chữ "thoát hơi nước" cấm, mục Chữ cấm của `_topic.md`); không nói lá dùng nước làm gì (bài 3).
> Lesson Oak *how-water-is-transported-in-plants*: chỉ lấy ý (nước đi lên trong thân qua ống nhỏ; bằng chứng nước màu). Thí nghiệm chỉ **kể** bằng ảnh và giấy cắt; không bảo bé cắt cần tây (không dao, kéo; mục An toàn).
> G5: cần tây, hoa trắng là thí nghiệm làm được ở mọi nơi; cây gỗ đỏ (Bắc Mỹ) đứng cạnh cây tre, cây dừa (ví dụ gần bé).

## Ý chính
1.en: Water travels up the stem, from roots to leaves.
1.vi: Nước đi lên trong thân cây, từ rễ tới lá.
2.en: Inside the stem, tiny tubes carry the water.
2.vi: Bên trong thân có những ống nhỏ li ti dẫn nước.
3.en: Even the tallest trees lift water to their top leaves.
3.vi: Cả những cây cao nhất cũng đưa được nước lên tới lá trên ngọn.
> Ba ý đi từ điều thấy được bằng thí nghiệm (nước lên tới lá) tới điều không thấy (ống nhỏ trong thân) rồi tới điều khó tin (cây rất cao). Chín, tám và mười từ.
> [CẦN KIỂM] Nước đi lên qua mạch gỗ (xylem), những ống rất nhỏ chạy từ rễ lên lá. Nguồn: Science Learning Hub (University of Waikato), "Plant transport"; Encyclopaedia Britannica, "Xylem". Chữ cho bé chỉ nói "tiny tubes" · "ống nhỏ li ti".
> K1–K16 (SK-157, 10/12): bậc sửa tại chỗ (trước trượt 3/16: K4 ống nhỏ chưa so sánh; K12 hint q5 dùng chữ định nghĩa "tiny tubes"; hint w3 (VI) nói tên đáp án "nước", máy `hint_reveals_answer` 02:103) → sau 0/16. K14 = 1 (celery; `stem`, `travel`, `tube` là từ của bài, `stem` đã học ở Explorer; máy HEAD = 1). Tự soát K3, K5, K8, K10, K13 đạt. Câu chính ≤ 10 từ; ví dụ ≤ 8 từ; ≤ 3 ví dụ mỗi ô. Ví dụ cây: gỗ đỏ (Bắc Mỹ), bạch đàn (Úc), tre (châu Á), hướng dương, ngô (châu Mỹ), cần tây (châu Âu).

## Khởi động

> Ba câu, DOK một, hai dạng (w1, w2 `true_false`; w3 `single_choice`, lượt 6), trỏ ba bài Discoverer (bảng Khởi động ở `_topic.md`). Bài này là bài thứ sáu mươi chín.
> - w1 ôn bài 1 (hôm trước): rễ hút nước, không phải lá. Đáp án Sai. Hỏi lại quan niệm `plants_drink_through_leaves` (không gắn key).
> - w2 ôn *Sông bắt đầu từ đâu?* (tám bài trước, khoảng một tuần): nước sông luôn chảy xuống. Giải thích khi đúng tạo điều bất ngờ: trong cây, nước đi **lên**.
> - w3 ôn *Đất gồm những gì* (ba mươi tám bài trước, rất xa): đất có nước, không khí. Nối với nước rễ hút.

### w1
id: 2f58ba2a-a2e1-455d-ad53-2d116ea5d8af
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-song-the-nao/re-hut-nuoc
prompt.en: Leaves take up water from the soil.
prompt.vi: Lá hút nước từ đất.
image.brief: Dùng lại hình `q1_leaves` ở bài `cay-song-the-nao/re-hut-nuoc`. Từ khoá tìm ảnh (EN): green leaves on branch close up
image.alt.en: Fresh green leaves on a branch
image.alt.vi: Cành lá xanh tươi
answer: false
hint.en: Think which part of a plant touches the soil.
hint.vi: Em nghĩ xem bộ phận nào của cây chạm vào đất nhé.
explanation_correct.en: Roots take up water from the soil, not leaves.
explanation_correct.vi: Rễ hút nước từ đất, không phải lá.
explanation_wrong.en: Leaves are up high. Roots take water from the soil.
explanation_wrong.vi: Lá ở trên cao. Rễ mới hút nước từ đất.
feedback_true.en: Leaves cannot reach the soil. They are up high.
feedback_true.vi: Lá không chạm tới đất. Lá ở trên cao.
> Đáp án Sai; `explanation_correct` đứng một mình được. Không gắn `misconception:` (key đã gắn ở câu q6 bài 1).

### w2
id: d6c1d632-b25a-41c2-bedd-57d3a0f3be7e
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
hint.en: Think of water poured on a slope.
hint.vi: Em nghĩ tới nước đổ trên một con dốc nhé.
explanation_correct.en: Yes! But inside a plant, water travels up.
explanation_correct.vi: Đúng rồi! Nhưng trong thân cây, nước lại đi lên.
explanation_wrong.en: River water flows from high places down to low places.
explanation_wrong.vi: Nước sông chảy từ chỗ cao xuống chỗ thấp.
feedback_false.en: Water runs down a slope by itself.
feedback_false.vi: Nước tự chảy xuống dốc.
> Câu khẳng định đúng nguyên ý chính ba của bài được ôn. `explanation_correct` là câu móc vào bài (điều bất ngờ).

### w3
id: 2b9ef9cf-00bf-47bb-ac5e-cf7fb57b1bb0
format: single_choice
version: 2
dok: 1
recall_from.kind: lesson
recall_from.lesson: da-va-dat/dat-gom-nhung-gi
prompt.en: Soil has tiny bits of rock and air. What else?
prompt.vi: Đất có những mảnh đá nhỏ và không khí. Còn gì nữa?
image.brief: Dùng lại hình `explore_jar` ở bài `da-va-dat/dat-gom-nhung-gi`.
image.alt.en: A jar of water with layers of soil
image.alt.vi: Lọ nước có các lớp đất
hint.en: Remember the jar of soil that settled into layers.
hint.vi: Em nhớ lại lọ đất đã lắng thành từng lớp nhé.
explanation_correct.en: Yes! Roots take up the water hidden in soil.
explanation_correct.vi: Đúng rồi! Rễ hút phần nước nằm ẩn trong đất.
explanation_wrong.en: The answer is water. Roots take it from the soil.
explanation_wrong.vi: Đáp án là nước. Rễ lấy nước từ trong đất.
> SK-095 lượt 6 (dev `warmup_same_format`): đổi `true_false` sang `single_choice` để Khởi động có hai dạng; `version` 2, giữ `id`. Ôn đúng ý chính hai của bài được ôn ("Soil has tiny bits of rock, air and water."). Hình câu hỏi app ẩn (mọi lựa chọn có hình); ba lựa chọn ảnh chụp, không ảnh nào hiện lại trong Quiz bài này.

#### option w3_water
correct: true
label.en: water
label.vi: nước
image.brief: Dùng lại ảnh `q2_rain` ở bài `nuoc-doi-dang/nong-len-lanh-di`, cắt riêng 5:2 (designer 02/12). Từ khoá tìm ảnh (EN): raindrops puddle rings
image.alt.en: Raindrops falling into a puddle, making rings
image.alt.vi: Giọt mưa rơi xuống vũng nước thành những vòng tròn

#### option w3_sunlight
correct: false
feedback.en: Sunlight stays on top. Under the ground, it is dark.
feedback.vi: Ánh nắng ở trên mặt đất. Dưới đất thì tối.
label.en: sunlight
label.vi: ánh nắng
image.brief: Dùng lại hình `tray_sunlight` ở bài `cay-song-the-nao/la-lam-thuc-an-cho-cay`. Từ khoá tìm ảnh (EN): sunbeams through clouds sky
image.alt.en: Sunbeams shining down through the clouds
image.alt.vi: Tia nắng chiếu xuống qua những đám mây

#### option w3_cloud
correct: false
feedback.en: Clouds float high in the sky, far above soil.
feedback.vi: Mây trôi trên trời cao, xa hẳn mặt đất.
label.en: clouds
label.vi: mây
image.brief: Dùng lại hình `w3_cloud` ở bài `cay-song-the-nao/re-hut-nuoc` (SK-157: ảnh `q2_cloud` của bài cũ không còn). Từ khoá tìm ảnh (EN): cloud white blue sky
image.alt.en: A white cloud in the sky
image.alt.vi: Đám mây trắng trên trời

## Học

> Câu hỏi trục: How does water reach the top of a tall tree? · Nước lên tới ngọn một cây rất cao bằng cách nào?

> Năm ô: ô đầu nhắc bài 1, ba ô ứng với ba ý chính, thêm ô "Nước pha màu" (bằng chứng cho ý một, hai; chuẩn bị câu q4, q6).
> - Từ rễ (nhắc bài 1).
> - Lên theo thân (ý chính một): thân hướng dương, thân tre.
> - Ống nhỏ (ý chính hai): lát cắt giấy cắt thân cây non.
> - Nước pha màu (bằng chứng): hoa trắng đổi màu, cần tây.
> - Cây rất cao (ý chính ba): cây gỗ đỏ, cây dừa.
> Ghép ý chính với ô (tính tay): ý một ghép ô Up the stem (nguyên câu; ô From the roots chung hai từ: root, water); ý hai ghép ô Tiny tubes (nguyên câu; ô Up the stem chung hai từ: stem, water); ý ba ghép ô Tall trees (nguyên câu; ô Tiny tubes chung một từ: water). Nhờ phiên chính chạy `validate --key-points`.
> `fact` (SK-076): không nói ý sửa câu q6 (thân dẫn nước) bằng chữ; `fact` ô Ống nhỏ nói sợi cần tây, là bằng chứng, không phải câu sửa.

### explore
id: e966c5e1-6463-47db-a568-755aed08cb02
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_recall
label.en: From the roots
label.vi: Từ rễ
color: nau_dat
sentence.en: Roots take up water from the soil.
sentence.vi: Rễ hút nước từ đất.
fact.en: Roots keep taking up water, by day and by night.
fact.vi: Rễ hút nước cả ngày lẫn đêm.
> [CẦN KIỂM] Rễ vẫn hút nước ban đêm (ít hơn ban ngày; áp suất rễ đẩy nước lên khi lá không mất nước). Nguồn (chưa mở): Encyclopaedia Britannica, "Root pressure", https://www.britannica.com/science/root-pressure; Science Learning Hub, "Plant transport", https://www.sciencelearn.org.nz/. **Nguồn đỡ một phần:** lượng nước ban đêm nhỏ; câu chỉ nói "vẫn hút".
image.brief: [ảnh] Cây ngô non mọc trên đất phủ rơm rạ, chụp sát mặt đất, thấy gốc cây cắm vào đất; không người, không máy, không chữ. (Designer 02/12: ảnh chọn là ngô non giữa rơm rạ, đất không ướt sẫm; alt bỏ ý đất ướt.) Khác mọi ảnh ô Học bài 1. Từ khoá tìm ảnh (EN): young corn seedling straw mulch soil
image.alt.en: A young corn plant growing among straw
image.alt.vi: Cây ngô non mọc giữa rơm rạ
examples.1.en: tiny root hairs soak up water
examples.1.vi: lông hút nhỏ li ti hút nước
examples.2.en: now the water is inside the root
examples.2.vi: lúc này nước đã vào trong rễ
examples.3.en: where does it go next?
examples.3.vi: rồi nước đi đâu tiếp?

#### group explore_up
label.en: Up the stem
label.vi: Lên theo thân
color: gi_dong
sentence.en: Water travels up the stem, from roots to leaves.
sentence.vi: Nước đi lên trong thân cây, từ rễ tới lá.
fact.en: On a hot day, plants pull up much more water.
fact.vi: Ngày nắng nóng, cây kéo nước lên nhiều hơn hẳn.
> [CẦN KIỂM] Trời nóng, nắng, lá mất nước nhanh hơn nên cây hút và đưa nước lên nhiều hơn. Nguồn (chưa mở): U.S. Geological Survey, "Evapotranspiration and the water cycle", https://www.usgs.gov/special-topics/water-science-school/science/evapotranspiration-and-water-cycle; Encyclopaedia Britannica, "Transpiration". Chữ cho bé không nói "transpiration" (mục Chữ cấm); chỉ nói cây kéo nước lên nhiều hơn.
image.brief: [ảnh] Thân xanh cây ngô cao trong ruộng, chụp ngước lên, thấy thân thẳng vươn lên tới các lá to; không người, không cọc buộc có nhãn, không chữ. (Designer 02/12: ảnh chọn là ruộng ngô chụp ngước lên, khung ngang 3:2, dùng chung cho ô vuông, khung 5:2 và 4:3 nên không làm khung dọc.) Lựa chọn `q1_stem` và từ `stem` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): sunflower stem from below leaves sky
image.alt.en: Tall green corn stems reaching up to leaves
image.alt.vi: Thân ngô xanh cao vươn lên tới lá
examples.1.en: a sunflower stem stands tall and green
examples.1.vi: thân hướng dương cao và xanh
examples.2.en: bamboo stems carry water up, too
examples.2.vi: thân tre cũng đưa nước lên
examples.3.en: water reaches every leaf and flower
examples.3.vi: nước tới từng chiếc lá, từng bông hoa

#### group explore_tubes
label.en: Tiny tubes
label.vi: Ống nhỏ
color: cham
sentence.en: Inside the stem, tiny tubes carry the water.
sentence.vi: Bên trong thân có những ống nhỏ li ti dẫn nước.
fact.en: The stringy bits in celery hold bundles of these tubes.
fact.vi: Những sợi xơ trong cọng cần tây chứa từng bó ống nhỏ như vậy.
> [CẦN KIỂM] Sợi xơ của cuống cần tây là các bó mạch (có mạch dẫn nước) kèm mô nâng đỡ. Nguồn (chưa mở): Science Learning Hub, "Celery experiment", https://www.sciencelearn.org.nz/; Royal Society of Biology hay Nuffield Foundation, "Investigating water transport in celery", https://practicalbiology.org/. **Nguồn đỡ một phần:** sợi xơ gồm cả mô nâng đỡ; câu nói "hold", không nói "are".
image.brief: [hình vẽ] Giấy cắt style E (SK-095), khung dọc: lát cắt dọc một thân cây non xanh lá, bên trong có ba bốn dải ống mảnh màu chàm chạy thẳng từ rễ (dưới mép khung, trong đất nâu) lên tới cuống hai chiếc lá ở trên; vài chấm nước gỉ đồng nằm trong ống ở các độ cao khác nhau. Không mũi tên, không chữ, không số, không tay. Từ `tube` dùng lại (bản 4:3).
image.alt.en: A stem cut open, with thin tubes running up inside
image.alt.vi: Thân cây cắt dọc, bên trong có những ống mảnh chạy lên
examples.1.en: the tubes run from the roots to each leaf
examples.1.vi: ống chạy từ rễ lên tới từng chiếc lá
examples.2.en: each tube is like a very thin straw
examples.2.vi: mỗi ống giống một chiếc ống hút rất mảnh
examples.3.en: they are much thinner than a hair
examples.3.vi: ống còn mảnh hơn sợi tóc rất nhiều
> [CẦN KIỂM] Mạch gỗ rộng cỡ vài phần trăm tới vài phần mười mi-li-mét, nhiều mạch mảnh hơn sợi tóc. Nguồn: Encyclopaedia Britannica, "Xylem". Ví dụ ba không có số.
> [CẦN KIỂM] So sánh mới (SK-157): ống nhỏ trong thân như những ống hút rất mảnh, vì nước đi dọc theo một ống hẹp. Chỗ khác thật: cây không "hút" như người hút ống hút; nước bị kéo lên khi lá mất nước. Câu cho bé chỉ nói hình dạng, không nói cách nước lên. Nguồn (chưa mở): Science Learning Hub, "Plant transport"; Royal Society of Biology, "Water transport in plants".

#### group explore_colour
label.en: Coloured water
label.vi: Nước pha màu
color: do_son
sentence.en: Put a white flower in blue water. The petals turn blue.
sentence.vi: Cắm bông hoa trắng vào nước pha màu xanh. Cánh hoa sẽ ngả xanh.
fact.en: White roses can turn red, blue or green this way.
fact.vi: Hoa hồng trắng có thể ngả đỏ, xanh dương hay xanh lá theo cách này.
> [CẦN KIỂM] Hoa trắng cắm trong nước có màu thực phẩm thì cánh hoa ngả màu sau vài giờ tới một ngày. Nguồn (chưa mở): Science Buddies, "Colour-changing flowers", https://www.sciencebuddies.org/; Royal Society of Chemistry hay American Chemical Society, hoạt động "Colourful carnations". `fact` bám ảnh (hoa trắng ngả màu).
image.brief: [hình vẽ] Giấy cắt style E (SK-095): bông hoa trắng mép cánh ngả xanh, cắm trong cốc nước xanh trơn trên bàn; không chữ, không tay, không mũi tên. (Designer 02/12: Commons không có ảnh hợp giấy phép, đã vẽ thay.) Từ `travel` dùng lại.
image.alt.en: A white flower turning blue in blue water
image.alt.vi: Hoa trắng ngả xanh trong cốc nước màu xanh
examples.1.en: wait one day and look again
examples.1.vi: chờ một ngày rồi nhìn lại
examples.2.en: celery leaves turn red in red water
examples.2.vi: lá cần tây ngả đỏ khi ngâm nước màu đỏ
examples.3.en: the colour shows where the water went
examples.3.vi: màu cho thấy nước đã đi tới đâu
> Thí nghiệm chỉ kể, không bảo bé cắt cuống hoa, cần tây (mục An toàn của `_topic.md`). Câu chính hai câu, bảy và bốn từ.

#### group explore_tall
label.en: Tall trees
label.vi: Cây rất cao
color: vang_hoe
sentence.en: Even the tallest trees lift water to their top leaves.
sentence.vi: Cả những cây cao nhất cũng đưa được nước lên tới lá trên ngọn.
fact.en: Water may take a whole day to reach the top.
fact.vi: Nước có khi mất cả một ngày mới lên tới ngọn cây.
> [CẦN KIỂM] Tốc độ nhựa nguyên đi lên ở cây lá kim khoảng một tới vài mét mỗi giờ; cây cao gần trăm mét thì nước mất khoảng một ngày hay hơn. Nguồn (chưa mở): Encyclopaedia Britannica, "Sap"; Koch và cộng sự 2004, *Nature*, "The limits to tree height" (cây gỗ đỏ). **Nguồn đỡ một phần:** con số thay đổi theo cây và thời tiết; chữ cho bé nói "có khi", "cả một ngày", không có số.
image.brief: [ảnh] Rừng cây gỗ đỏ ven biển (Sequoia sempervirens) chụp từ gốc ngước lên, thân nâu đỏ thẳng vút lên tới tán xanh rất cao; không người, không lối đi có lan can, không biển, không chữ. Khung dọc. Khác ảnh thẻ `redwood_card`. Từ khoá tìm ảnh (EN): coast redwood trunks looking up canopy NPS
image.alt.en: Very tall redwood trees seen from below
image.alt.vi: Những cây gỗ đỏ rất cao nhìn từ dưới gốc
examples.1.en: some redwoods are taller than a football field is long
examples.1.vi: có cây gỗ đỏ cao hơn chiều dài sân bóng đá
examples.2.en: a gum tree in Australia lifts water, too
examples.2.vi: cây bạch đàn ở nước Úc cũng đưa nước lên cao
examples.3.en: no pump, only tiny tubes
examples.3.vi: không có máy bơm, chỉ có những ống nhỏ
> [CẦN KIỂM] Bạch đàn núi (mountain ash, Eucalyptus regnans) ở Úc là cây có hoa cao nhất, cỡ trên một trăm mét. Nguồn (chưa mở): Forestry Tasmania hay Parks Victoria, "Eucalyptus regnans"; Encyclopaedia Britannica, "Eucalyptus". Thêm châu Đại Dương cho G5; cây dừa (châu Á) bỏ khỏi ô này.
> [CẦN KIỂM] Ví dụ một (SK-168 A2): cây gỗ đỏ cao nhất khoảng một trăm mười lăm mét (cây Hyperion), sân bóng đá tiêu chuẩn dài một trăm tới một trăm mười mét, nên cây cao hơn chiều dài sân. Chữ cho bé không có số; so với vật bé biết, thay "toà nhà rất cao" mơ hồ. Nguồn: U.S. National Park Service, Redwood National and State Parks; FIFA, Laws of the Game (kích thước sân).
> version giữ (SK-168): chỉ đổi ví dụ ô Tall trees (A2); câu ví dụ 10 từ, bằng câu cũ.

### new_words
id: 44bed54a-1e88-4360-886e-60767ac83a0f
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: stem, tube, travel

## Chơi

> SK-080 `arrange_board` `row` "Đường đi của nước trong cây". Bốn ô, bốn thẻ bé đặt, không ô mốc, không nhãn mũi tên (bậc 1; app tự vẽ ba mũi tên). Trò chơi dùng ngay ý chính một (từ rễ, lên thân, tới lá) và nối bài 1 (nước ở trong đất).
> Cả bảng là ảnh chụp, crop vuông 1:1. Khoá có tiền tố `arrange_`.
> Kiểm trùng với Quiz: câu q4 xếp thứ tự hoa trắng đổi màu theo thời gian (khác chuỗi này), không trùng.

### arrange
id: 435a7f73-f4f4-4547-b4d1-fca0a5dbe253
type: arrange_board
version: 1
layout: row
prompt.en: Follow the water from the soil to the leaves.
prompt.vi: Em theo dòng nước từ đất lên tới lá.
messages.start.en: Start in the ground. Where is the water first?
messages.start.vi: Bắt đầu từ dưới đất nhé. Lúc đầu nước ở đâu?
messages.done.en: Great! Soil, roots, stem, then leaves.
messages.done.vi: Tuyệt! Đất, rồi rễ, rồi thân, rồi tới lá.

#### slot arrange_s1
answer: arrange_soil

#### slot arrange_s2
answer: arrange_roots

#### slot arrange_s3
answer: arrange_stem

#### slot arrange_s4
answer: arrange_leaves

#### card arrange_soil
label.en: Wet soil
label.vi: Đất ẩm
image.brief: [ảnh] Cận cảnh mặt đất vườn sẫm màu, ẩm ướt sau mưa, vài giọt nước đọng; không cây lớn, không tay, không dụng cụ, không chữ. Thẻ vuông 1:1. (SK-168: lựa chọn `q3_soil` cũ đã bỏ; thẻ chỉ còn một chỗ.) Từ khoá tìm ảnh (EN): moist dark garden soil close up after rain
image.alt.en: Dark, wet soil after rain
image.alt.vi: Đất sẫm màu, ẩm ướt sau mưa
feedback.en: Where does a plant find its water first?
feedback.vi: Cây tìm thấy nước ở đâu trước tiên?

#### card arrange_roots
label.en: Roots
label.vi: Rễ
image.brief: Dùng lại hình `explore_anchor` ở bài `cay-song-the-nao/re-hut-nuoc`. Từ khoá tìm ảnh (EN): exposed tree roots gripping bank soil
image.alt.en: Thick tree roots gripping a bank of soil
image.alt.vi: Rễ cây to bám chặt bờ đất
feedback.en: Which part takes water in from the soil?
feedback.vi: Bộ phận nào lấy nước từ đất vào?

#### card arrange_stem
label.en: Stem
label.vi: Thân
image.brief: [ảnh] Thân một cây tre xanh (hay thân cây chuối non) thẳng, có đốt, chụp gần ngang tầm; khác ảnh `explore_up`; không người, không chữ khắc, không chữ. Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): green bamboo stem close up
image.alt.en: A straight green bamboo stem
image.alt.vi: Thân tre xanh thẳng
feedback.en: Which part carries water up from below?
feedback.vi: Bộ phận nào đưa nước từ dưới lên?

#### card arrange_leaves
label.en: Leaves
label.vi: Lá
image.brief: [ảnh] Tán lá xanh rộng (lá chuối, lá ráy hay lá cây gỗ) dưới trời sáng, chụp gần, không thấy đất; khác ảnh `q1_leaves` của bài 1; không tay, không chữ. Thẻ vuông 1:1. Lựa chọn `q3_leaf` dùng lại. Từ khoá tìm ảnh (EN): big green leaves canopy close up
image.alt.en: Big green leaves in bright light
image.alt.vi: Những chiếc lá xanh to dưới nắng
feedback.en: Where does the water end its trip?
feedback.vi: Nước kết thúc chuyến đi ở đâu?
> `prompt` chín từ, `start` hai câu bốn và năm từ, `done` sáu từ, `feedback` dài nhất tám từ. Nhãn thẻ một, hai từ, không lộ ô. Chữ mới, **cần clip** EN và VI.

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Bốn format: `single_choice` (q1, q5), `true_false` (q2, q6), `multi_choice` (q3, hai đáp án đúng), `order_sequence` (q4). Mọi câu có hình ở câu hỏi; mọi lựa chọn, thẻ xếp thứ tự có hình.
> Kiểu hình: q4 và q5 toàn giấy cắt (hình câu hỏi và mọi thẻ, lựa chọn); mọi câu khác toàn ảnh chụp.
> Ảnh hiện trong lượt không lặp (luật ảnh 11): w1 `q1_leaves` bài 1, w2 `explore_join`, w3 `explore_jar`; q1 ba ảnh; q2 `explore_recall`; q3 bốn ảnh; q4 bốn thẻ giấy cắt; q5 ba giấy cắt; q6 ảnh mới.

### q1
id: f29a89b4-d628-493a-be6e-12a42b486864
format: single_choice
version: 1
dok: 1
prompt.en: Which part carries water up to the leaves?
prompt.vi: Bộ phận nào đưa nước lên tới lá?
image.brief: Dùng lại hình `explore_tall`. Từ khoá tìm ảnh (EN): coast redwood trunks looking up canopy NPS
image.alt.en: Very tall redwood trees seen from below
image.alt.vi: Những cây gỗ đỏ rất cao nhìn từ dưới gốc
hint.en: Think which part joins the roots to the leaves.
hint.vi: Em nghĩ xem bộ phận nào nối rễ với lá nhé.
explanation_correct.en: Yes! Tiny tubes in the stem carry water up.
explanation_correct.vi: Đúng rồi! Những ống nhỏ trong thân dẫn nước lên.
explanation_wrong.en: The answer is the stem. Its tubes carry water up.
explanation_wrong.vi: Đáp án là thân cây. Ống nhỏ trong thân dẫn nước lên.
> DOK 1: nhớ lại ý chính một. Bẫy rễ (rễ hút vào, chưa đưa lên lá), hoa (ở trên, nhận nước). Ba ảnh chụp.

#### option q1_stem
correct: true
label.en: the stem
label.vi: thân cây
image.brief: Dùng lại hình `explore_up`. Từ khoá tìm ảnh (EN): sunflower stem from below leaves sky
image.alt.en: Tall green corn stems reaching up to leaves
image.alt.vi: Thân ngô xanh cao vươn lên tới lá

#### option q1_roots
correct: false
feedback.en: Roots take water in, but they stay in the soil.
feedback.vi: Rễ lấy nước vào, nhưng rễ nằm lại trong đất.
label.en: the roots
label.vi: rễ
image.brief: Dùng lại hình `explore_roots` ở bài `da-va-dat/the-nao-la-dat-tot`. Từ khoá tìm ảnh (EN): plant roots in soil close up
image.alt.en: Plant roots spreading through soil
image.alt.vi: Rễ cây len trong đất

#### option q1_flower
correct: false
feedback.en: A flower gets water, too. It does not carry it.
feedback.vi: Bông hoa cũng nhận nước, nhưng hoa không dẫn nước đi.
label.en: a flower
label.vi: bông hoa
image.brief: Dùng lại hình `q1_flower` ở bài `cay-song-the-nao/re-hut-nuoc`. Từ khoá tìm ảnh (EN): red hibiscus flower on plant close up
image.alt.en: A red flower on a green plant
image.alt.vi: Bông hoa đỏ trên cây xanh

### q2
id: 3b1ef549-45c5-4917-837a-ee05b95a4fc4
format: true_false
version: 1
dok: 1
prompt.en: Water travels up a plant's stem.
prompt.vi: Nước đi lên trong thân cây.
image.brief: Dùng lại hình `explore_recall`. Từ khoá tìm ảnh (EN): young corn seedling straw mulch soil
image.alt.en: A young corn plant growing among straw
image.alt.vi: Cây ngô non mọc giữa rơm rạ
answer: true
hint.en: Remember the white flower in blue water.
hint.vi: Em nhớ lại bông hoa trắng cắm trong nước xanh nhé.
explanation_correct.en: Yes! Water goes up, from the roots to the leaves.
explanation_correct.vi: Đúng rồi! Nước đi lên, từ rễ tới lá.
explanation_wrong.en: Water does travel up the stem, to every leaf.
explanation_wrong.vi: Nước có đi lên trong thân, tới từng chiếc lá.
feedback_false.en: The blue petals show water went up.
feedback_false.vi: Cánh hoa ngả xanh cho thấy nước đã đi lên.
> DOK 1: nhớ lại ý chính một. `hint` trỏ bằng chứng (ô Nước pha màu), không trỏ ô có tên là phán quyết. Hình là cây non trên đất (tình huống), không thấy nước đi.

### q3
id: 36e6cddc-34f0-4f49-b671-2c746e66568d
format: multi_choice
version: 2
dok: 2
prompt.en: Which parts get water from the stem?
prompt.vi: Những phần nào nhận nước từ thân cây?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng
image.brief: Dùng lại hình `arrange_stem`. Từ khoá tìm ảnh (EN): green bamboo stem close up
image.alt.en: A straight green bamboo stem
image.alt.vi: Thân tre xanh thẳng
hint.en: Water goes up. Which parts are above the stem?
hint.vi: Nước đi lên. Những phần nào ở phía trên thân?
explanation_correct.en: Yes! Leaves and flowers both get water from the stem.
explanation_correct.vi: Đúng rồi! Lá và hoa đều nhận nước từ thân.
explanation_wrong.en: Leaves and flowers get water from the stem. Roots send it.
explanation_wrong.vi: Lá và hoa nhận nước từ thân. Rễ là nơi gửi nước lên.
> DOK 2: phân loại theo chiều nước đi (ý chính một). **Hai đáp án đúng**, trông khác hẳn nhau (tán lá xanh; bông hoa trắng to). Bẫy rễ, lông hút: nơi nước đi **vào** rồi gửi lên thân, không nhận nước từ thân (lông hút dạy ở bài 1). SK-168 A3 (K11): `q3_soil` "đất" không phải bộ phận cây, đổi thành `q3_hairs`; `version` 1 → 2. Ba ảnh chụp, một hình giấy cắt (`q3_hairs`, mượn `q2_hairs` bài 1) nếu designer chưa có ảnh chụp lông hút; **khoá ảnh cho designer:** `q3_hairs` (bỏ khoá `q3_soil`, thẻ Chơi `arrange_soil` giữ).
> Hình câu hỏi app ẩn; `arrange_stem` là thẻ Chơi (không thuộc lượt).

#### option q3_leaf
correct: true
label.en: leaves
label.vi: lá
image.brief: Dùng lại hình `arrange_leaves`. Từ khoá tìm ảnh (EN): big green leaves canopy close up
image.alt.en: Big green leaves in bright light
image.alt.vi: Những chiếc lá xanh to dưới nắng

#### option q3_flower
correct: true
label.en: flowers
label.vi: hoa
image.brief: [ảnh] Một bông hoa súng trắng (hay hoa sứ trắng) nở to, chụp gần ngang tầm; khác hẳn hoa dâm bụt đỏ của câu q1 và hoa cẩm chướng của ô Học; không tay, không lọ, không chữ. Từ khoá tìm ảnh (EN): white flower open close up plant
image.alt.en: A large white flower, wide open
image.alt.vi: Bông hoa trắng to đang nở

#### option q3_roots
correct: false
feedback.en: Roots take in water and send it up the stem.
feedback.vi: Rễ hút nước rồi gửi nước lên thân.
label.en: roots
label.vi: rễ
image.brief: Dùng lại hình `explore_water` ở bài `cay-song-the-nao/re-hut-nuoc` (bèo cái thả rễ trong bể kính; designer 02/12). `feedback` không nói "từ đất" vì cây trong ảnh lấy nước thẳng từ nước. Từ khoá tìm ảnh (EN): water lettuce roots hanging in water
image.alt.en: Floating water lettuce with roots hanging in water
image.alt.vi: Bèo cái nổi, rễ thõng xuống nước

#### option q3_hairs
correct: false
feedback.en: Root hairs take water in. They are below the stem.
feedback.vi: Lông hút hút nước vào rễ. Chúng nằm dưới thân.
label.en: root hairs
label.vi: lông hút
image.brief: [hình vẽ] Giấy cắt style E (SK-095): dùng lại hình `q2_hairs` của bài `cay-song-the-nao/re-hut-nuoc` (rễ cây con có lớp lông hút trắng mịn, nền trơn; không tay, không chữ). Nếu designer tìm được ảnh chụp lông hút CC0/PD/CC BY thì thay. Từ khoá tìm ảnh (EN): root hairs seedling close up
image.alt.en: A seedling root covered in fine white hairs
image.alt.vi: Rễ cây con phủ lớp lông trắng mịn

### q4
id: 409d9b06-daea-46d4-9b57-4413ca8e611f
format: order_sequence
version: 1
dok: 2
prompt.en: A white flower stands in blue water. Put it in order.
prompt.vi: Bông hoa trắng cắm trong nước xanh. Em xếp theo thứ tự.
image.brief: [hình vẽ] Giấy cắt style E (SK-095), khung 4:3: một cốc nước xanh chàm trơn trên bàn gỗ, chưa cắm hoa; bên cạnh một bông hoa trắng nằm trên bàn. Không mũi tên, không chữ, không số, không tay. Cùng bộ mảnh với bốn thẻ.
image.alt.en: A glass of blue water and a white flower
image.alt.vi: Cốc nước xanh và một bông hoa trắng
answer: q4_white, q4_stem, q4_edges, q4_blue
hint.en: The blue water climbs from the bottom to the top.
hint.vi: Nước xanh leo từ dưới lên trên.
explanation_correct.en: Yes! The colour goes up the stem, then into the petals.
explanation_correct.vi: Đúng rồi! Màu đi lên theo thân, rồi vào cánh hoa.
explanation_wrong.en: White flower, blue stem, blue edges, then blue petals.
explanation_wrong.vi: Hoa trắng, thân ngả xanh, mép cánh xanh, rồi cả cánh xanh.
> DOK 2: xếp bốn khung theo thời gian (ý chính một, hai; ô Nước pha màu). Bốn thẻ giấy cắt cùng cảnh, cùng góc, chỉ khác màu đã lên tới đâu (luật ảnh 8). Thẻ dọc khoảng 0,72:1. Thẻ trong file không theo thứ tự đúng.

#### item q4_edges
label.en: blue edges on the petals
label.vi: mép cánh hoa ngả xanh
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ dọc khoảng 0,72:1, cùng cảnh với ba thẻ kia (bông hoa trắng cắm trong cốc nước xanh chàm trên bàn gỗ): thân hoa ngả xanh, mép các cánh hoa có viền xanh chàm nhạt, giữa cánh còn trắng. Không mũi tên, không chữ, không số.
image.alt.en: A white flower with pale blue petal edges
image.alt.vi: Hoa trắng có mép cánh ngả xanh nhạt

#### item q4_white
label.en: a white flower in blue water
label.vi: hoa trắng trong nước xanh
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ dọc khoảng 0,72:1, cùng cảnh: bông hoa trắng vừa cắm vào cốc nước xanh chàm, thân xanh lá, cánh trắng tinh. Không mũi tên, không chữ, không số.
image.alt.en: A white flower just put in blue water
image.alt.vi: Hoa trắng vừa cắm vào nước xanh

#### item q4_blue
label.en: blue petals
label.vi: cánh hoa xanh
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ dọc khoảng 0,72:1, cùng cảnh: cả bông hoa đã ngả xanh chàm nhạt, thân xanh, mực nước trong cốc thấp hơn một chút. Không mũi tên, không chữ, không số.
image.alt.en: A flower with pale blue petals, water a little lower
image.alt.vi: Hoa đã ngả xanh, nước trong cốc vơi đi một chút

#### item q4_stem
label.en: a blue tint in the stem
label.vi: thân hoa ngả xanh
image.brief: [hình vẽ] Giấy cắt style E (SK-095), thẻ dọc khoảng 0,72:1, cùng cảnh: thân hoa có vài vệt xanh chàm mảnh chạy dọc lên, cánh hoa còn trắng tinh. Không mũi tên, không chữ, không số.
image.alt.en: Thin blue lines up the stem, petals still white
image.alt.vi: Thân hoa có vệt xanh, cánh vẫn trắng

### q5
id: 4de702ef-1b92-4825-8af2-3a7f27c1139f
format: single_choice
version: 1
dok: 2
prompt.en: Celery stood in red water for a day. Then it was sliced. What do you see?
prompt.vi: Cọng cần tây ngâm trong nước đỏ một ngày, rồi được cắt ngang. Em thấy gì?
image.brief: [hình vẽ] Giấy cắt style E (SK-095), khung 4:3: hai cọng cần tây xanh đứng trong cốc nước đỏ son trên bàn gỗ, lá trên ngọn hơi ngả đỏ; không dao, không tay, không chữ, không số, không mũi tên.
image.alt.en: Celery standing in a glass of red water
image.alt.vi: Cọng cần tây đứng trong cốc nước đỏ
hint.en: Think of a thin straw standing in a glass.
hint.vi: Em nghĩ tới một chiếc ống hút mảnh cắm trong cốc nhé.
explanation_correct.en: Yes! Each red dot is a bundle of tiny tubes.
explanation_correct.vi: Đúng rồi! Mỗi chấm đỏ là một bó ống nhỏ.
explanation_wrong.en: The answer is red dots in a row. Those are tubes.
explanation_wrong.vi: Đáp án là một hàng chấm đỏ. Đó là những bó ống nhỏ.
> DOK 2: áp ý chính hai vào kết quả thí nghiệm (tình huống mới: nhìn lát cắt). Ba lựa chọn giấy cắt cùng nét, cùng cỡ: lát cắt hình chữ U của cọng cần tây. `prompt` ba câu, tám, bốn và bốn từ.
> [CẦN KIỂM] Lát cắt ngang cần tây sau khi ngâm nước màu thấy các chấm màu (bó mạch) xếp gần mặt ngoài cong của cuống. Nguồn: Nuffield Foundation / Royal Society of Biology, *Practical Biology*, "Investigating water transport in celery".

#### option q5_dots
correct: true
label.en: red dots in a row
label.vi: một hàng chấm đỏ
image.brief: [hình vẽ] Giấy cắt style E (SK-095): lát cắt ngang cọng cần tây hình chữ U xanh nhạt, gần mép cong ngoài có một hàng tám tới mười chấm đỏ son tròn nhỏ. Không chữ, không số, không mũi tên.
image.alt.en: A celery slice with a row of red dots
image.alt.vi: Lát cần tây có một hàng chấm đỏ

#### option q5_plain
correct: false
feedback.en: The red water did go up. Look for tubes.
feedback.vi: Nước đỏ có đi lên. Em tìm những ống nhỏ nhé.
label.en: no red at all
label.vi: không có chút đỏ nào
image.brief: [hình vẽ] Giấy cắt style E (SK-095): lát cắt ngang cọng cần tây hình chữ U xanh nhạt, không có chấm màu nào. Không chữ, không số, không mũi tên.
image.alt.en: A plain green celery slice
image.alt.vi: Lát cần tây xanh trơn

#### option q5_all
correct: false
feedback.en: Water moves in the tubes, not through every part.
feedback.vi: Nước đi trong ống nhỏ, không loang khắp mọi chỗ.
label.en: red all over
label.vi: đỏ khắp lát cắt
image.brief: [hình vẽ] Giấy cắt style E (SK-095): lát cắt ngang cọng cần tây hình chữ U, cả lát đều đỏ son đều màu. Không chữ, không số, không mũi tên.
image.alt.en: A celery slice that is red all over
image.alt.vi: Lát cần tây đỏ đều khắp

### q6
id: a0bb0bc6-4ca7-45a1-9d1d-97b230cc520a
format: true_false
version: 1
dok: 3
misconception: stem_only_holds_up
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: This celery turned red. So water went up its stem.
statement.vi: Cọng cần tây này ngả đỏ. Vậy nước đã đi lên trong thân nó.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: true
image.brief: [hình vẽ] Giấy cắt style E (SK-095): mấy cọng cần tây còn lá đứng trong cốc nước đỏ trơn, lá ngả đỏ; không tay, không dao, không chữ. (Designer 02/12: không có ảnh hợp giấy phép, dùng phương án giấy cắt.) Từ `celery` dùng lại.
image.alt.en: Celery with red leaves in red water
image.alt.vi: Cần tây có lá ngả đỏ, đứng trong cốc nước đỏ
hint.en: Think how the red reached the leaves.
hint.vi: Em nghĩ xem màu đỏ lên tới tận lá bằng cách nào nhé.
explanation_correct.en: A stem also carries water up to the leaves.
explanation_correct.vi: Thân cây còn đưa nước lên tới lá.
explanation_wrong.en: Na is right. Red water travelled up the stem's tubes.
explanation_wrong.vi: Na nói đúng. Nước đỏ đã đi lên theo ống nhỏ trong thân.
feedback_false.en: The red is up in the leaves. Only the stem joins them.
feedback_false.vi: Màu đỏ đã lên tới lá. Chỉ có thân nối tới lá.
> DOK 3: dùng bằng chứng (lá ngả đỏ) để kiểm một kết luận. **Na nói đúng** (đáp án Đúng): bé còn giữ ý "thân chỉ để giữ cây đứng" sẽ chọn "Na chưa đúng". Lời Na hai câu, năm và sáu từ.
> `explanation_correct` đúng chữ `correction` của `stem_only_holds_up`, đứng một mình được (thẻ "Ý sai → Ý đúng" hiện khi bé chọn sai).
> `hint` trỏ bằng chứng (màu đã lên tới lá), không hỏi có/không. `feedback_false` câu hai sáu từ.

## Từ vựng

### stem
id: 379e5bf2-7747-4752-8ec4-609adb1dcc4b
tier: core
term.en: stem
term.vi: thân cây
example.en: The stem carries water up to the leaves.
example.vi: Thân cây đưa nước lên tới lá.
image.brief: Dùng lại hình `explore_up`. Từ khoá tìm ảnh (EN): sunflower stem from below leaves sky
image.alt.en: Tall green corn stems reaching up to leaves
image.alt.vi: Thân ngô xanh cao vươn lên tới lá
> Dùng lại từ core Explorer *Cây có hoa: rễ, thân, lá, hoa* (luật Discoverer cho phép): ở đây là từ chính của bài, nghĩa sâu hơn (thân dẫn nước). Ngân sách core Discoverer ba tới bốn: ba (stem, tube, travel).

### tube
id: bd37683a-4094-4913-aa4a-9b44a40a26a5
tier: core
term.en: tube
term.vi: ống nhỏ
example.en: Tiny tubes inside the stem carry water.
example.vi: Những ống nhỏ li ti trong thân dẫn nước.
image.brief: Dùng lại hình `explore_tubes` (cắt riêng bản 4:3 quanh đoạn thân có ống).
image.alt.en: A stem cut open, with thin tubes running up inside
image.alt.vi: Thân cây cắt dọc, bên trong có những ống mảnh chạy lên

### travel
id: f2cff53c-4776-4375-a38c-b924b6b2c662
tier: core
term.en: travel
term.vi: đi; di chuyển
example.en: Blue water travels up to the white petals.
example.vi: Nước xanh đi lên tới những cánh hoa trắng.
image.brief: Dùng lại hình `explore_colour` (hình vẽ).
image.alt.en: A white flower turning blue in blue water
image.alt.vi: Hoa trắng ngả xanh trong cốc nước màu xanh

### celery
id: f0a66c3a-f8ec-415e-9f17-0c1a815e91e9
tier: extra
term.en: celery
term.vi: cần tây
example.en: Celery is a good plant for testing water travel.
example.vi: Cần tây rất hợp để thử xem nước đi trong cây.
image.brief: Dùng lại hình `q6` (hình vẽ).
image.alt.en: Celery with red leaves in red water
image.alt.vi: Cần tây có lá ngả đỏ, đứng trong cốc nước đỏ
> Câu ví dụ chín từ ("water travel" là cụm danh từ, không gạch nối).

## Thưởng

### redwood_card
id: 97f0d706-4347-4b56-9eec-070b64c71d27
set: plant_life
rarity: common
name.en: Coast redwood
name.vi: Cây gỗ đỏ ven biển
tag.en: The tallest tree
tag.vi: Cây cao nhất
fact.en: Coast redwoods are the tallest trees on Earth.
fact.vi: Cây gỗ đỏ ven biển là loài cây cao nhất trên Trái Đất.
image.brief: [ảnh] Một gốc cây gỗ đỏ ven biển khổng lồ, vỏ nâu đỏ xù xì, chụp từ xa đủ thấy thân to giữa rừng; khác ảnh `explore_tall` (ảnh ngước lên tán); không người, không lối đi có lan can, không biển, không chữ. (Designer 02/12: ảnh chọn không thấy dương xỉ; alt bỏ dương xỉ.) Thẻ vuông: thân giữa khung. Từ khoá tìm ảnh (EN): coast redwood giant trunk forest
image.alt.en: A giant red-brown redwood trunk in a forest
image.alt.vi: Thân cây gỗ đỏ khổng lồ giữa rừng
> [CẦN KIỂM] Cây gỗ đỏ ven biển (Sequoia sempervirens) là loài cây cao nhất được biết; cây cao nhất đo được khoảng một trăm mười lăm mét (cây Hyperion). Nguồn (chưa mở): U.S. National Park Service, "Redwood National and State Parks: About the trees", https://www.nps.gov/redw/learn/nature/about-the-trees.htm; Save the Redwoods League. Chữ cho bé không có số.
> `fact` khác `fact` ô Cây rất cao (nói thời gian nước lên ngọn).

## Ghi chú cho hoạ sĩ

- **Hình giấy cắt style E (mười, SK-095):** ô Học `explore_tubes` (lát cắt dọc thân non, ống chàm, chấm nước gỉ đồng); câu q4: hình câu hỏi và bốn thẻ dọc khoảng 0,72:1 **cùng một cảnh** (hoa trắng trong cốc nước xanh chàm trên bàn gỗ), chỉ khác màu đã lên tới đâu (trắng; vệt xanh ở thân; mép cánh xanh; cả cánh xanh, nước vơi một chút); câu q5: hình câu hỏi (cần tây trong nước đỏ) và ba lựa chọn lát cắt ngang chữ U cùng cỡ (hàng chấm đỏ gần mép cong ngoài; trơn; đỏ đều). Không mũi tên, không chữ, không số, không tay, không dao. Cốc trơn không nhãn.
- **Ảnh mới cần tìm (chín):** ô Học `explore_recall` (cây non trên đất ẩm), `explore_up` (thân hướng dương ngước lên), `explore_colour` (hoa trắng ngả xanh trong cốc nước xanh), `explore_tall` (rừng gỗ đỏ ngước lên); thẻ Chơi `arrange_soil` (đất ẩm), `arrange_stem` (thân tre), `arrange_leaves` (tán lá to); lựa chọn `q3_flower` (hoa trắng to), `q3_roots` (rễ trong nước trong bể kính); hình câu q6 (cần tây ngả đỏ; có phương án giấy cắt); thẻ `redwood_card`.
- **Ảnh mượn:** bài 1 `q1_leaves` (w1), `explore_anchor` (thẻ Chơi), `q1_flower` (q1); *Sông bắt đầu từ đâu?* `explore_join` (w2); *Đất gồm những gì* `explore_jar` (w3, hình câu app ẩn); lựa chọn w3: *Nóng lên, lạnh đi* `q2_rain` (cắt riêng 5:2), bài 3 `tray_sunlight`, *Đất và nước trên Trái Đất* `q2_cloud`; *Thế nào là đất tốt* `explore_roots` (q1).
- **Số chỗ dùng mỗi ảnh trong bài (tối đa ba; không ảnh nào hiện hai lần trong lượt Khởi động + Quiz):**
  - `explore_recall`: ô Học, hình câu q2 (hai).
  - `explore_up`: ô Học, lựa chọn `q1_stem`, từ `stem` (ba).
  - `explore_tubes` (giấy cắt): ô Học, từ `tube` (hai).
  - `explore_colour`: ô Học, từ `travel` (hai).
  - `explore_tall`: ô Học, hình câu q1 (app ẩn) (hai).
  - `arrange_soil`: thẻ Chơi (một; SK-168 A3: lựa chọn `q3_soil` đã đổi thành `q3_hairs`, mượn `q2_hairs` bài 1).
  - `arrange_stem`: thẻ Chơi, hình câu q3 (app ẩn) (hai).
  - `arrange_leaves`: thẻ Chơi, lựa chọn `q3_leaf` (hai).
  - `q6` (cần tây): hình câu q6, từ `celery` (hai).
  - Mọi ảnh khác: một chỗ.
- **Đúng khoa học (luật ảnh 10):** hoa trắng ngả màu phải là màu nhuộm đi lên từ nước (mép cánh, gân cánh đậm hơn), không phải hoa nhuộm phun sơn đều màu; cần tây ngả đỏ ở gân lá; cây gỗ đỏ là Sequoia sempervirens (không nhầm cự sam Sequoiadendron, thẻ ghi "ven biển").
- **Màu:** Học: Từ rễ `nau_dat`, Lên theo thân `gi_dong`, Ống nhỏ `cham`, Nước pha màu `do_son`, Cây rất cao `vang_hoe`. Chơi: bảng `arrange_board` không dùng màu nhóm.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (`explore`, năm nhóm, mỗi nhóm có `fact`), `word_list` (`new_words`, ba từ core: stem, tube, travel).
  - Chơi: `arrange_board` (`arrange`), `layout: row`, bốn ô `arrange_s1`…`arrange_s4`, bốn thẻ bé đặt, không `fixed`, không `arrow.*`. Discoverer `check_all`. `thinking_tool: sequence`.
  - Khởi động: w1 `true_false` Sai (`cay-song-the-nao/re-hut-nuoc`), w2 Đúng (`song-ho-va-vong-tuan-hoan-nuoc/song-bat-dau-tu-dau`), w3 `single_choice` ba lựa chọn (`da-va-dat/dat-gom-nhung-gi`; lượt 6 đổi từ `true_false`, `version` 2). DOK 1.
  - Quiz: `single_choice` (q1, ba lựa chọn; q5, ba lựa chọn), `true_false` (q2 Đúng; q6 Đúng, `speaker: na`, `misconception: stem_only_holds_up`), `multi_choice` (q3, bốn lựa chọn, hai đúng), `order_sequence` (q4, bốn thẻ). Bốn format. DOK 1, 1, 2, 2, 2, 3.
- **Tham chiếu:** chạy `ids` cho `_topic.md`, bài 1, rồi bài này (w1 trỏ bài 1). Bài 3 trỏ bài này ở Khởi động.
- **Màn Chơi, ví dụ để kiểm:** mở màn → app tự đọc `start`; đặt Thân vào ô một, Đất ẩm ô hai, Rễ ô ba, Lá ô bốn → bấm kiểm tra lần một: ô bốn khoá (đúng), ba thẻ về kho, nút loa "Nghe gợi ý" đọc `feedback` từng thẻ; đặt lại Đất ẩm, Rễ, Thân → lần hai đúng → `done`, +10 XP. Lần hai vẫn sai → `revealed`.
- **Số từ EN trên một màn:** Học khoảng ba mươi hai (ô Nước pha màu: nhãn hai, câu mười một, `fact` mười); Quiz nhiều chữ nhất q5 (prompt mười sáu, ba nhãn mười), q6 (khoảng hai mươi lăm).
- **Giọng đọc:** chuỗi VI không chữ số, không ký hiệu. Nghe thử VI "cần tây", "cẩm chướng", "gỗ đỏ", "ống nhỏ li ti", "ngả xanh". Nghe thử EN "celery", "redwood", "travels", "tube".
- **Từ EN có thể ngoài Starters/Movers:** stem, tube, travel, celery, petals, tint, slice, sliced, stringy, bundles, roses, redwoods, coconut palm, pump, bamboo, redwood.
