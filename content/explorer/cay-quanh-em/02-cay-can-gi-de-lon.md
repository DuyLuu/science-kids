---
id: 46e12eab-cb1a-40ff-a7c7-8805efea7f59
topic: cay-quanh-em
slug: cay-can-gi-de-lon
order: 2
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: What plants need to grow
vi: Cây cần gì để lớn?
> Giữ đúng tên ở `content/syllabus.json` (key `identifying-plants-and-their-basic-parts`, bài số hai).

## Mục tiêu
en: I can say what plants need to grow.
vi: Em kể được cây cần gì để lớn.
> Trạng thái: **nháp do AI soạn, chưa duyệt.** Soi Explorer lô E3 (SK-163, content-editor W, 11/12): viết lại chữ (câu chính ô No water, lời q4, hint q1). Ticket gốc SK-051 (18/11/2026). Mọi dòng `id:` để trống; chạy `ids` sau bài 1 (câu w2 trỏ bài 1; nhiều hình dùng lại của bài 1).
> Sườn: gộp bốn lesson Oak Y2 *Growing plants*: L3 `what-plants-need-to-grow-and-stay-healthy` (khung "nước, ánh sáng, hơi ấm"), L5 `plants-without-water` (ô No water), L7 `plants-without-light` (ô No light), L6 `plants-without-warmth` (ô Warmth). Thí nghiệm theo dõi nhiều tuần thành so sánh hai chậu cây (câu q3) và chuỗi "tươi, rũ, khô" (câu q4). Không fair test, không đo, không nhiệt kế.
> Ranh giới với *Sinh vật sống ở đâu?* bài 5 (đã dạy "Plants need water, light and air", nơi sống, xương rồng, sen): bài này nhắc lại nước, ánh sáng, thêm hơi ấm và dấu hiệu khi thiếu. Không dạy lại nơi sống; không câu hỏi xương rồng hay sen; không nói "cây cần đất".
> Sửa `more_water_is_better` ở ví dụ bắt buộc ô No water và câu q6 (gắn key).

## Ý chính
1.en: Plants need water, light and warmth.
1.vi: Cây cần nước, ánh sáng và hơi ấm.
2.en: With no water, a plant wilts.
2.vi: Thiếu nước, cây héo rũ.
3.en: With no light, leaves turn pale.
3.vi: Thiếu ánh sáng, lá vàng nhợt.
> K1–K16 (SK-163, 11/12): K1 Đạt; K2 Đạt; K3 Đạt; K4 Đạt; K5 Đạt (khung, thiếu nước, thiếu sáng, hơi ấm); K6 Đạt (ô No water 8 + 7 = 15 từ); K7 Đạt; K8–K9 Đạt; K10 sửa q4 (bước "khô" nay có ở câu chính ô No water) và thêm dòng `>`; K11 sửa q4 (bỏ "Nobody"); K12 sửa hint q1 (bỏ "sunny"); K13 Đạt; K14 ≤ 2 (`sprout` đã học ở bài 1; `bean sprouts`, `potato sprouts` là tên thấy được); K15 Đạt; K16 Đạt.
> version giữ 1 (SK-163): chỉ đổi lời (câu chính, `fact` ô No water; prompt q4; hint q1); đáp án, lựa chọn, điều được hỏi không đổi. Chạm Quyết định 33 (`fact` ô No water mang bằng chứng cho q6): `fact` nay "Pot holes let extra water out." (vòng 2: trả lại "extra" bằng cách rút còn 6 từ, 8 + 6 = 14) vẫn là bằng chứng nước thừa thoát ra, không có "too much", "weak", "bad"; lý do: câu chính thêm "then dries" nên phải rút `fact` để ≤ 15 từ, và dấu hiệu q6 phải ở câu app đọc.
> Ý một là khung; ý hai, ba là dấu hiệu nhìn thấy khi thiếu. Hơi ấm chỉ ở ô Warmth và ví dụ (thiếu ấm khó thấy ở Việt Nam).
> Không có "nhiệt độ", "temperature", số độ, nhiệt kế trong chữ bé nghe (SK-051).

## Khởi động

> Hai câu. w1 ôn *Sinh vật sống ở đâu?* bài 5 (cây cần nước), theo SK-051; không dùng xương rồng, sen. w2 ôn bài 1 (bài trước): hạt mọc thành cây; món bẫy bi thuỷ tinh là món bé vừa gặp ở kệ Chơi bài 1.
> SK-071 bước 2 (29/11): Chơi bài 1 chờ SK-080, không vào gói, nên bé chưa gặp bi thuỷ tinh ở bài 1. Câu w2 có đáp án quen (đậu xanh, ô Học bài 1) cạnh một lựa chọn sai mới (bi thuỷ tinh, đồ vật quen ngoài đời; ảnh có ở *Sinh vật sống ở đâu?* bài 3). PM chọn: (a) giữ (bi là vật quen, DOK không đổi; content-editor nghiêng về a); (b) đổi lựa chọn sai sang ảnh bé đã gặp trong chủ đề. Không sửa câu lượt này.

### w1
id: 924b6679-a0ec-41a8-bb2b-87c6e9d1d5b9
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: sinh-vat-song-o-dau/noi-song-cua-cay
> ôn bài sinh-vat-song-o-dau/noi-song-cua-cay, ô Plants (cây cần nước; hình lúa non trên ruộng nước)
prompt.en: Plants need water to stay alive.
prompt.vi: Cây cần nước để sống.
image.brief: Dùng lại hình `tray_rice` ở bài `sinh-vat-song-o-dau/noi-song-cua-cay`. Từ khoá tìm ảnh (EN): young rice plants flooded paddy
image.alt.en: Young rice in a wet field
image.alt.vi: Lúa non trên ruộng nước
answer: true
hint.en: Think of rice in a wet field.
hint.vi: Em nghĩ tới cây lúa trên ruộng nước nhé.
explanation_correct.en: Yes! Plants also need light and warmth.
explanation_correct.vi: Đúng rồi! Cây còn cần ánh sáng và hơi ấm.
explanation_wrong.en: This is true. Plants need water to live.
explanation_wrong.vi: Câu này đúng. Cây cần nước để sống.
feedback_false.en: With no water, plants dry up.
feedback_false.vi: Không có nước, cây sẽ khô héo.
> Câu mới, viết lại ý chính hai của bài nguồn ("Plants need water, light and air."), không chép. `explanation_correct` nhắc lại đủ ý bài nguồn để nối sang ý chính một hôm nay (thêm hơi ấm).

### w2
id: 14d0c275-a5f0-41ca-80a0-80ea4b072192
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-quanh-em/cay-moc-len-tu-hat
> ôn bài cay-quanh-em/cay-moc-len-tu-hat, ô Seeds (câu chính "Many plants grow from seeds.", hình hạt đậu xanh)
prompt.en: Which one can grow into a plant?
prompt.vi: Cái nào có thể mọc thành cây?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of what sprouts in wet soil.
hint.vi: Em nghĩ xem cái gì nảy mầm trong đất ẩm nhé.
explanation_correct.en: Yes! A bean seed sprouts, then grows.
explanation_correct.vi: Đúng rồi! Hạt đậu nảy mầm, rồi lớn lên.
explanation_wrong.en: The answer is the beans. They are seeds.
explanation_wrong.vi: Đáp án là đậu xanh. Đó là hạt.

#### option w2_marble
correct: false
feedback.en: Glass marbles are not alive.
feedback.vi: Bi thuỷ tinh không phải vật sống.
label.en: glass marbles
label.vi: bi thuỷ tinh
image.brief: Dùng lại hình `tray_marble` ở bài `sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song`. Từ khoá tìm ảnh (EN): glass marbles close up
image.alt.en: Glass marbles
image.alt.vi: Những viên bi thuỷ tinh

#### option w2_beans
correct: true
label.en: mung beans
label.vi: hạt đậu xanh
image.brief: Dùng lại hình `explore_seeds` ở bài `cay-quanh-em/cay-moc-len-tu-hat`. Từ khoá tìm ảnh (EN): mung bean seeds
image.alt.en: Small mung beans
image.alt.vi: Đậu xanh nhỏ

## Học

> Câu hỏi trục: Cây cần gì để lớn khoẻ, và thiếu thì cây ra sao? (ô cuối "Warmth" cùng các ô thiếu nước, thiếu sáng trả lời)
> Bốn ô: điều cây cần (khung), thiếu nước (héo), thiếu ánh sáng (vàng nhợt), hơi ấm. Mỗi ô thiếu có ví dụ "chữa kịp thì cây khoẻ lại" (Oak L5, L7).
> Ô No light nói thân dài ra thì luôn kèm "yếu" (SK-051). Ô No water có ví dụ bắt buộc "too much water is bad, too" (dạy trước câu q6), không giải thích úng rễ.
> SK-070 lô 3 (26/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Ví dụ bắt buộc "too much water is bad, too" (ô No water; câu q6 `more_water_is_better`) **không chuyển nguyên văn vào `fact`** (Quyết định 26: `fact` không nói mệnh đề sửa của câu q6 cùng bài). Câu chính, tên ô, ảnh ô này chỉ nói thiếu nước, nên theo Quyết định 33 (PM 26/11, bổ sung Quyết định 26) `fact` ô No water mang một **bằng chứng**, không mang mệnh đề sửa: "Pot holes let extra water out." (SK-163 vòng 2, rút từ "Pots have holes to let extra water out.") Câu q6 vẫn phải suy (nước thừa phải thoát ra, vậy càng nhiều nước chưa chắc càng tốt), nối với gợi ý "Think of a pot that stays soaking wet." Ví dụ "bean sprouts grow in the dark" (ô No light) không còn được đọc: câu q5 nay đúng DOK 2 hơn (bé suy từ màu nhợt), đúng điều dòng `>` câu q5 mong; câu w1 bài 3 dựa vào câu chính, tên ô và ảnh ô No light. "Che nilon" (ví dụ một ô Warmth) không còn được đọc; không câu hỏi nào cần. Bảng hệ quả ở cùng mục ticket.

### explore
id: 4d7d6ca4-2239-4a29-9970-b1940d41c94a
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_needs
label.en: What plants need
label.vi: Cây cần gì
color: gi_dong
sentence.en: Plants need water, light and warmth.
sentence.vi: Cây cần nước, ánh sáng và hơi ấm.
fact.en: A sunny window gives plants light.
fact.vi: Cửa sổ có nắng cho cây ánh sáng.
> SK-163 vòng 2 (K3, K4, K15): `fact` cũ "In space, plants grow under lamps." (NASA, ISS) xa với bé và hình chậu bên cửa sổ không có đèn; thay bằng điều thấy trong hình. Chỉ đổi lời, không đổi ý chính; nguồn NASA ở dòng dưới không còn đỡ câu này.
> Đã kiểm SK-111 (NASA, ISS National Lab) Trên trạm vũ trụ, cây được trồng dưới đèn (đèn LED thay ánh sáng Mặt Trời). Nguồn (đã mở 26/11): NASA, "Growing Plants in Space", https://www.nasa.gov/exploration-research-and-technology/growing-plants-in-space/ ("A bank of light emitting diodes (LEDs) above the plants produces a spectrum of light suited for the plants' growth."); ISS National Laboratory, "Which Lights Do Plants Like?", https://issnationallab.org/stem/lesson-plans/which-lights-do-plants-like-from-adventures-of-the-agronauts/ ("…astronauts in orbit are testing plant growth under various colors of LED light.").
> K1, K3: `explore_needs` cho thấy chậu cây xanh bên cửa sổ có nắng, vật bé thấy hằng ngày; câu chính nói nước, ánh sáng, hơi ấm sau khi bé thấy cây khoẻ.
> Ý "cây cần ánh sáng" bằng một ví dụ thế giới bất ngờ (G5). Không nói cây cần đất. Luật 7: ảnh chậu cây bên cửa sổ, không có đèn. Khác câu ví dụ từ `light` ("Plants need light from the Sun.").
image.brief: [ảnh] Một chậu cây lá xanh tươi, lá vươn thẳng, đặt cạnh cửa sổ có nắng chiếu vào, đất trong chậu hơi ẩm; chụp ngang thấy cả chậu và cây; không người, không chậu có chữ, không chữ. Ảnh vuông hoặc ngang có khoảng trống (khung vuông ô Học, món Chơi, khung 4:3 câu q2, thẻ từ 2:1). Hình gốc của cả chủ đề. Câu q3, q4 dùng bộ chậu vẽ (`q4_fresh`, `explore_wilt`, `q4_dry`), không dùng ảnh này. Từ khoá tìm ảnh (EN): healthy potted plant sunlight; houseplant by sunny window; green potted plant windowsill
image.alt.en: A green plant by a sunny window
image.alt.vi: Chậu cây xanh bên cửa sổ có nắng
examples.1.en: water from rain or a watering can
examples.1.vi: nước mưa hay nước tưới
examples.2.en: light from the Sun
examples.2.vi: ánh sáng Mặt Trời
examples.3.en: warm, sunny days
examples.3.vi: những ngày trời ấm áp
> Không nói "cây cần đất" (sen, bèo sống trong nước). Không lặp "air": bài nguồn đã dạy; `explanation_correct` của w1 nhắc lại.

#### group explore_wilt
label.en: No water
label.vi: Thiếu nước
color: cham
sentence.en: With no water, a plant wilts, then dries.
sentence.vi: Thiếu nước, cây héo rũ, rồi khô.
fact.en: Pot holes let extra water out.
fact.vi: Lỗ ở đáy chậu cho nước thừa chảy ra.
> SK-163 (11/12): câu chính thêm "then dries" để bước "khô" của q4 có ở ô Học (trước chỉ ở `examples.1`, app không đọc khi ô có `fact`). Vòng 2: `fact` thành "Pot holes let extra water out." (6 từ, tổng 8 + 6 = 14) để dấu hiệu "nước thừa" của q6 nằm ở câu app đọc; vẫn không có "too much", "weak", "bad" (Quyết định 33). Ý chính hai giữ.
> Đã kiểm SK-111 (Illinois Extension, RHS) Chậu trồng cây cần lỗ ở đáy để nước thừa thoát ra. Nguồn (đã mở 26/11): University of Illinois Extension, "Container drainage options", https://extension.illinois.edu/container-gardens/container-drainage-options ("A hole at the bottom of the container is critical. It allows water in the soil to drain freely so adequate air is available for the roots."); Royal Horticultural Society, "Growing plants in containers", https://www.rhs.org.uk/container-gardening/growing-plants-in-containers ("It is essential to have drainage holes in the base of a container").
> **Ngoại lệ theo Quyết định 33** (bổ sung Quyết định 26): câu chính, tên ô, ảnh ô này không mang được bằng chứng cho câu q6 (`more_water_is_better`), nên `fact` mang một bằng chứng (nước thừa phải thoát ra), **không** nói mệnh đề sửa; không chữ "too much", "weak", "bad". Câu q6 vẫn phải suy. Đổi 26/11 (PM) từ bản đầu "Most of a green plant is water." (có thể đẩy bé về "tưới càng nhiều càng tốt"). Quyết định 30: "extra" là từ ngoài Starters/Movers duy nhất (bản PM "drains out" thêm một từ nữa nên viết lại thành "let … out"). EN tám từ, chữ in mười bốn. Luật 7: hình vẽ chậu đất nung nhìn ngang, không thấy lỗ đáy chậu. Không trùng câu ví dụ từ `wilt`, `water`.
image.brief: [hình vẽ] Một chậu đất nung đặt trên mặt tủ trước cửa sổ có nắng, cây trong chậu héo rũ: thân cong gập, lá còn xanh nhưng cụp rũ xuống; đất trong chậu vẫn sẫm màu như ở `q4_fresh`, dấu hiệu nhìn thấy là lá rũ; vẽ gần thực tế, cùng nét, cùng nền, cùng chậu và cửa sổ với `q4_fresh`, `q4_dry` (bộ ba chậu tươi, rũ, khô); không người, không chữ, không nét viền. Khung vuông ô Học, thẻ `order_sequence`, thẻ hai lựa chọn 17:10, thẻ từ 2:1. Hình gốc của cả chủ đề.
image.alt.en: A drooping plant in a pot
image.alt.vi: Chậu cây rũ lá
examples.1.en: leaves droop and turn dry
examples.1.vi: lá rũ xuống, khô dần
examples.2.en: water it soon, and it stands up
examples.2.vi: tưới kịp, cây lại tươi
examples.3.en: too much water is bad, too
examples.3.vi: tưới quá nhiều nước cũng không tốt
> Ví dụ ba bắt buộc (sửa `more_water_is_better`, dạy trước câu q6; từ SK-070 lô 3 không còn được đọc; bằng chứng cho câu q6 nay ở `fact` ô này, Quyết định 33). `alt` không có chữ "water" (ảnh là đáp án câu q3 "Which plant needs water?").
> [CẦN KIỂM] Cây thiếu nước được tưới kịp thì tươi lại; tưới quá nhiều nước cũng làm nhiều loại cây yếu (không giải thích úng rễ).

#### group explore_dark
label.en: No light
label.vi: Thiếu ánh sáng
color: vang_hoe
sentence.en: With no light, leaves turn pale.
sentence.vi: Thiếu ánh sáng, lá vàng nhợt.
fact.en: Bean sprouts turn green in sunlight.
fact.vi: Ra chỗ có nắng, giá đỗ chuyển xanh.
> Đã kiểm SK-111 (Nebraska Extension, WSU Extension) Giá đỗ ủ tối có màu trắng nhợt; để ra chỗ có nắng vài giờ, lá mầm chuyển xanh. Nguồn (đã mở 26/11): Nebraska Extension, Lancaster County, "Growing Edible Sprouts at Home", https://lancaster.unl.edu/growing-edible-sprouts-home/ ("you can "green them up" by placing the jar in a sunny window for a few hours."); Washington State University Extension, Skagit County (PDF), https://wpcdn.web.wsu.edu/extension/uploads/sites/57/2014/03/021107.pdf ("If you like green leaves on your sprouts, place the jar in a sunny window or under a light for the last two days of the sprouting process."). Đổi 26/11 (chốt nguồn): bỏ "slowly" · "dần" (nguồn nói vài giờ).
> Mang một phần ví dụ ba ("back in the light, it gets better") bằng chi tiết cụ thể, nhìn thấy được. Không chữ "dark" của câu q5 ("Which plant grew in the dark?", DOK 2) và câu w1 bài 3, để hai câu vẫn phải suy từ màu. Không trùng `fact` thẻ giá đỗ ("Bean sprouts grow from mung bean seeds."). Luật 7: ảnh đĩa giá đỗ trắng, chưa xanh.
image.brief: [ảnh] Một đĩa giá đỗ sống trên bàn quán ăn, chụp gần: thân trắng dài, đầu có lá mầm vàng nhạt; mép khung có thể thấy một phần nồi inox và cái nĩa; không bao bì, không tem giá, không người, không chữ. Ảnh ngang có khoảng trống (khung vuông ô Học, món Chơi, thẻ ba lựa chọn 5:2 câu q5, thẻ thưởng vuông). Từ 18/11 câu q2 không dùng ảnh này (tester B1). Hình gốc của cả chủ đề (bài 3 câu w1 dùng lại). Từ khoá tìm ảnh (EN): bean sprouts; mung bean sprouts fresh
image.alt.en: White bean sprouts
image.alt.vi: Giá đỗ trắng
examples.1.en: bean sprouts grow in the dark
examples.1.vi: giá đỗ được ủ trong tối
examples.2.en: stems grow long, but weak
examples.2.vi: thân dài ra nhưng yếu ớt
examples.3.en: back in the light, it gets better
examples.3.vi: đưa ra chỗ sáng, cây khoẻ lại
> Ví dụ hai: thân vươn dài luôn đi kèm "yếu" (SK-051), để bé không hiểu "tối thì cây lớn tốt hơn". Ví dụ một dạy trước câu q2, q5.
> [CẦN KIỂM] Giá đỗ ủ tối thân trắng, dài, lá vàng nhợt; cây thiếu sáng lúc đầu vươn dài nhưng yếu; đưa ra chỗ sáng kịp thì cây khoẻ lại.

#### group explore_warm
label.en: Warmth
label.vi: Hơi ấm
color: nau_dat
sentence.en: Plants grow well when it is warm.
sentence.vi: Trời ấm áp, cây lớn tốt.
fact.en: Some seeds wait for warm days to sprout.
fact.vi: Có những hạt đợi ngày ấm áp mới nảy mầm.
> Đã kiểm SK-111 (RHS, Minnesota Extension) Nhiều loại hạt chỉ nảy mầm khi đất đủ ấm (hạt rau ăn quả như cà chua, bí, đậu). Nguồn (đã mở 26/11): Royal Horticultural Society, "How to sow seeds indoors", https://www.rhs.org.uk/propagation/how-to-sow-seeds-indoors ("Ideal for seeds that need warmth to germinate and grow, such as tender and half-hardy ornamentals and vegetables"); University of Minnesota Extension, "Starting seeds indoors", https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/starting-seeds-indoors ("Seeds of most plants started indoors germinate sooner and produce healthier roots when the potting mix is warm.").
> Câu chính bảy từ, `fact` tám từ (chữ in mười lăm). Nối ô Warmth với bài 1 (hạt nảy mầm). Luật 7: ảnh cây non trong nhà kính, không thấy hạt. Gần chữ câu ví dụ từ `warm` ("Plants grow well on warm days."), khác ý.
image.brief: [ảnh] Những hàng cây non xanh trong nhà kính có mái nilon trong suốt, chụp ngang thấy rõ cây non dưới mái nilon; không người nhìn rõ mặt, không biển, không chữ. Từ khoá tìm ảnh (EN): seedlings in greenhouse; young plants plastic greenhouse
image.alt.en: Young plants under a plastic roof
image.alt.vi: Cây non dưới mái nilon
examples.1.en: farmers cover young plants on cold days
examples.1.vi: trời rét, bà con che nilon cho cây non
examples.2.en: hot midday sun can wilt leaves
examples.2.vi: nắng gắt buổi trưa làm lá rau héo
examples.3.en: the Sun gives light and warmth
examples.3.vi: Mặt Trời cho ánh sáng và hơi ấm
> Ví dụ một là "thiếu ấm", ví dụ hai là "nóng quá" (ý misconception `hotter_is_better` của Oak L6, chỉ là ví dụ, không gắn key). Không nói cây chết rét, không số độ.
> Sửa 18/11 (SK-051 quyết định 14): ảnh designer chọn là cây non trong nhà kính mái nilon, không phải mạ; `alt`, `brief`, ví dụ một đổi "mạ" thành "cây non" cho khớp hình. Bỏ phương án thay "luống rau dưới nắng" (đã có ảnh).
> [CẦN KIỂM] Trời rét, bà con che nilon (nhà kính, vòm nilon) cho cây non; nắng gắt giữa trưa hè làm lá rau héo; ví dụ "thiếu ấm" trẻ ba miền đều hiểu (miền Nam ít rét: ví dụ này có thể lạ với trẻ miền Nam).

### new_words
id: 05b416f2-3eb5-45de-b2bb-d0c3bf6aea91
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: water, light

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): ba giỏ "Healthy" · "Khoẻ mạnh" (chậu cây xanh, hàng rau non), "No water" · "Thiếu nước" (cỏ mùa khô), "No light" · "Thiếu ánh sáng" (cây non vàng nhợt). Bốn thẻ, hai, một, một. Thẻ sai không vào giỏ; xếp hết bốn thẻ là xong.
> **Lấy lại ý SK-072 làm mất:** khay cũ cho chọn ba cây đang sống mà bỏ qua dấu hiệu thiếu; nay bé phải nhìn lá, màu để biết cây khoẻ, cây thiếu nước, cây thiếu ánh sáng (ý chính hai, ba; mục tiêu "cây cần gì để lớn"). Theo luật: ba nhóm `required` thành ba giỏ. Tên giỏ giữ đúng nhãn ô Học "No water", "No light" (một ý một nhãn); "Healthy" khác dạng ngữ pháp với hai giỏ kia (quy ước tên giỏ số năm), chấp nhận để giữ nhãn ô Học. PM đổi được thành "Gets everything" · "Đủ cả" nếu muốn cùng dạng.
> **Bỏ nhóm `limit` "Not alive"** (cành khô, ô tô đồ chơi), theo SK-071 Quyết định 2: không phải ý của bài (vật sống, không sống là ý *Sinh vật sống ở đâu?* bài một). Ý này còn ở câu w2 (bi thuỷ tinh là lựa chọn sai, `feedback` "not alive"). Không đề xuất câu mới. Hai khoá bỏ đều là "Dùng lại hình" (`tray_stick`, `tray_car` gốc ở *Sinh vật sống ở đâu?*), đã grep cả `content/`: không chỗ nào trỏ khoá của bài này.
> **Ảnh giỏ:** "Healthy" là cây xoài to của bài 1 (`explore_big_tree`; khác loài, khác dáng hẳn chậu cây và hàng rau non). "No water" là chậu cây khô nâu `q4_dry` (hình vẽ cùng bộ chậu của câu q4; ô Học `explore_wilt` đã bốn chỗ nên không dùng). "No light" là giá đỗ của ô Học (`explore_dark`; thẻ cũ thành ảnh giỏ, số chỗ không đổi). Ảnh giỏ "No water" là hình vẽ giữa hai ảnh chụp: kệ thẻ vẫn toàn ảnh chụp (như *Cơ thể của em* bài 2, 4); designer xem ba giỏ cạnh nhau.
> **Thẻ mới "Pale young plants" · "Cây non vàng nhợt"** (ảnh mới, brief ở dưới): giá đỗ thành ảnh giỏ nên giỏ "No light" cần một thẻ khác loài. Bé thấy cây non nhợt, nối với giá đỗ ủ trong tối của ô Học: suy từ dấu hiệu ra nguyên nhân. Hai thẻ "Young plants" (xanh) và "Pale young plants" (nhợt) cạnh nhau để bé so.
> Thẻ cỏ đổi nhãn từ "Thirsty grass" · "Cỏ thiếu nước" thành "Dry season grass" · "Cỏ mùa khô": nhãn cũ chứa đúng tên giỏ "Thiếu nước" (nói đáp án). Cành khô đã bỏ nên không còn cặp "khô sống, khô chết" mà tester SK-072 lo.
> Thứ tự giỏ: "Healthy" trước (lá xanh, vươn thẳng: dễ thấy nhất), rồi "No water", "No light" cuối. Cỏ mùa khô vàng có thể làm bé nghĩ tới "nhợt": giỏ "No water" mở trước "No light" nên cỏ vào giỏ đúng trước khi giỏ "No light" mở.
> [CẦN KIỂM] Cỏ xavan mùa khô vàng úa nhưng gốc vẫn sống, mùa mưa xanh lại (để xếp vào "No water"). Cây non mọc trong tối có thân dài, mảnh, lá vàng nhợt, không xanh (như giá đỗ).
> Khay cũ (lịch sử trước 29/11): ba nhóm Healthy, No water, No light và nhóm `limit` Not alive (cành khô, ô tô đồ chơi), sáu món, `fill_no_limit`.
> **E2 29/11 tối:** ảnh giỏ "No water" đổi từ hình vẽ chậu khô `q4_dry` sang ảnh chụp mặt ruộng nứt nẻ (cả kệ và ba giỏ nay đều ảnh chụp); thẻ "Pale young plants" đổi thành "Potato sprouts" · "Mầm khoai tây" (ảnh khoai tây mọc mầm nhợt trong hầm, CC0). Đoạn "Ảnh giỏ" và "Thẻ mới" ở trên, cùng câu tóm tắt đầu mục (thẻ "cây non vàng nhợt"), ghi trạng thái trước E2.

### tray
id: 3785a998-2f8c-452e-af58-00fd23c87e49
type: sort_into_groups
version: 1
prompt.en: Put each plant in its basket.
prompt.vi: Em xếp mỗi cây vào đúng giỏ nhé.
messages.start.en: Look at each plant's leaves and colour.
messages.start.vi: Em nhìn lá và màu của từng cây nhé.
messages.done.en: Great! Plants need water and light to grow.
messages.done.vi: Tuyệt! Cây cần nước và ánh sáng để lớn.
> `prompt` sáu từ, `start` bảy từ, `done` tám từ EN. `start` nói cách nghĩ (nhìn lá và màu), không nêu tên giỏ. `done` nói lại ý chính một bằng hai thứ bé vừa xếp (nước, ánh sáng); đúng với cả bộ thẻ. Lời `has_limited` cũ bỏ (khay SK-072).

#### group tray_healthy
label.en: Healthy
label.vi: Khoẻ mạnh
color: gi_dong
image.brief: Dùng lại hình `explore_big_tree` ở bài `cay-quanh-em/cay-moc-len-tu-hat`. Từ khoá tìm ảnh (EN): mango tree
image.alt.en: A big mango tree
image.alt.vi: Cây xoài to

#### group tray_no_water
label.en: No water
label.vi: Thiếu nước
color: cham
image.brief: Dùng lại hình `q2` ở bài `be-mat-trai-dat/dong-dat-va-song-than`. Từ khoá tìm ảnh (EN): mud cracked dry ground
image.alt.en: Dry ground cracked into pieces
image.alt.vi: Mặt đất khô nứt thành nhiều mảng
> **E2 29/11 tối (PM chốt sau E1 mục 5; tester SK-071 E1e mục 5):** ảnh giỏ hình vẽ `q4_dry` đứng giữa các thẻ ảnh chụp, đổi sang **ảnh chụp có sẵn**: mặt ruộng khô nứt nẻ (Flickr "Cracked mud on the Ka'ena Point Trail", CC BY 2.0, chris.rycroft; mục `q2` của Discoverer *Bề mặt Trái Đất* bài năm). Thiếu nước nhìn thấy ngay, không có cây (khác thẻ cỏ mùa khô, khác thẻ chậu cây xanh). `same_as` không qua nhóm tuổi: designer **chép mục ảnh** `q2` của `content/images/discoverer/be-mat-trai-dat/dong-dat-va-song-than.json` sang `tray.tray_no_water` (crop vuông, có `note` ghi nguồn). Cần `tts`: không (nhãn giỏ giữ); `alt` mới chỉ cho VoiceOver.
> *(Trước E2:)* Hình vẽ của bộ ba chậu câu q4 (đã vẽ). Ảnh giỏ vuông: designer cắt khung vuông từ hình thẻ `order_sequence` (cùng khung vuông). Câu q4 xếp tươi, rũ, khô: bé đã thấy chậu khô ở giỏ "No water" trước câu q4, nhưng câu vẫn hỏi thứ tự (rũ trước khô), không hỏi tên giỏ.

#### group tray_no_light
label.en: No light
label.vi: Thiếu ánh sáng
color: vang_hoe
image.brief: Dùng lại hình `explore_dark`. Từ khoá tìm ảnh (EN): bean sprouts
image.alt.en: White bean sprouts
image.alt.vi: Giá đỗ trắng
> Thẻ cũ `tray_sprouts` thành ảnh giỏ (cùng ảnh, cùng crop vuông). Câu q5 ("Which plant grew in the dark?", đáp án giá đỗ) gần nhớ lại hơn vì giá đỗ là ảnh giỏ tên "No light"; khay cũ cũng xếp giá đỗ vào nhóm "No light", không mới (dòng `>` câu q5 đã nói phương án b của tester).

#### item tray_window
label.en: Green plant
label.vi: Chậu cây xanh
group: tray_healthy
image.brief: Dùng lại hình `explore_needs`. Từ khoá tìm ảnh (EN): healthy potted plant sunlight
image.alt.en: A green plant by a sunny window
image.alt.vi: Chậu cây xanh bên cửa sổ có nắng
feedback.en: Are its leaves green and standing up?
feedback.vi: Lá của nó có xanh và vươn thẳng không?

#### item tray_dry_grass
label.en: Dry season grass
label.vi: Cỏ mùa khô
group: tray_no_water
image.brief: Dùng lại hình `explore_dry` ở bài `noi-song-tren-trai-dat/dong-co-xavan`. Từ khoá tìm ảnh (EN): savanna dry season
image.alt.en: Yellow grass in the dry season
image.alt.vi: Cỏ vàng mùa khô
feedback.en: Look at the yellow grass. Did it rain?
feedback.vi: Em nhìn đám cỏ vàng. Trời có mưa không?
> Nhãn đổi 29/11 (SK-071 bước 2) từ "Thirsty grass" · "Cỏ thiếu nước": nhãn cũ chứa tên giỏ "Thiếu nước". Nhãn mới khớp `alt` ("cỏ vàng mùa khô"). Không đổi key, nhóm, ảnh, `alt`. Sinh lại hai clip nhãn thẻ.
> Sửa theo tester SK-072 (25/11, góp ý 7, lịch sử): nhãn "Dry grass" · "Cỏ khô" từng đứng cạnh món bẫy "Dry stick"; món bẫy đã bỏ.

#### item tray_young_plants
label.en: Young plants
label.vi: Hàng rau non
group: tray_healthy
image.brief: Dùng lại hình `explore_plants` ở bài `sinh-vat-song-o-dau/vat-song-hay-khong-song`. Từ khoá tìm ảnh (EN): young vegetable seedlings soil row
image.alt.en: Young plants in the soil
image.alt.vi: Cây non mọc trên đất
feedback.en: Look at the colour of these leaves.
feedback.vi: Em nhìn màu của những chiếc lá này nhé.

#### item tray_pale
label.en: Potato sprouts
label.vi: Mầm khoai tây
group: tray_no_light
image.brief: [ảnh] Những củ khoai tây đã mọc mầm trong thùng, để ở tầng hầm tối: mầm dài, mảnh, màu trắng hay vàng nhợt, không xanh, mọc tua tủa từ củ; chụp gần thấy rõ màu mầm. Không người, không nhãn, không chữ. Ảnh vuông (thẻ), cắt lấy phần thấy rõ mầm nhợt. Designer lấy ảnh Commons "Sprouted potato boxes basement" (CC0; ứng viên designer đã tìm, SK-071 mục "designer 29/11 tối · ảnh Explorer", phương án b). Từ khoá tìm ảnh (EN): sprouted potatoes basement; potato sprouts in the dark
image.alt.en: Pale sprouts on potatoes in a box
image.alt.vi: Mầm khoai tây nhợt trong thùng
feedback.en: Look at their colour. Where did they grow?
feedback.vi: Em nhìn màu của mầm. Mầm đã mọc ở chỗ nào?
> **E2 29/11 tối (PM chốt sau E1 mục 1):** không có ảnh hợp lệ cây non nhợt mọc trong tối (designer đã tìm Commons, Openverse); thẻ đổi sang ảnh khoai tây mọc mầm nhợt trong hầm (phương án b). Ý vẫn đúng ý chính ba: mọc trong tối thì mầm nhợt, không xanh. Khác loài, khác dáng ảnh giỏ "No light" (đĩa giá đỗ). Nhãn đổi "Pale young plants" · "Cây non vàng nhợt" → "Potato sprouts" · "Mầm khoai tây" (không chứa chữ tên giỏ "light", "ánh sáng"). `feedback` giữ ý (bé nhìn màu, nghĩ chỗ củ đã nằm), đổi chữ sang số nhiều cho khớp nhãn "sprouts" (29/11 đêm: "Look at their colour. Where did they grow?" · "Em nhìn màu của mầm. Mầm đã mọc ở chỗ nào?", tám từ EN). Cần `tts` nhãn thẻ và `feedback` (EN, VI). Khoá giữ `tray_pale`.
> `feedback` bảy tới tám từ EN, gợi chỗ cần nhìn (lá, màu) hay điều cần nhớ (mưa, chỗ cây lớn), không chứa chữ của tên giỏ đúng ở EN lẫn VI ("healthy", "khoẻ", "mạnh"; "water", "thiếu", "nước"; "light", "ánh sáng"). Thẻ cây non nhợt có thể bị chạm sai khi giỏ "Healthy", "No water" mở; thẻ cỏ khi giỏ "Healthy" mở. Hai thẻ giỏ "Healthy" không bao giờ bị từ chối (giỏ đầu), `feedback` vẫn viết theo luật.
> [CẦN KIỂM] Củ khoai tây để trong chỗ tối mọc mầm dài, mảnh, trắng hay vàng nhợt (mầm thiếu ánh sáng; ra chỗ sáng thì mầm chuyển xanh). Cùng hiện tượng với giá đỗ ủ tối của ô No light (nguồn ở đó nói giá đỗ chuyển xanh khi ra nắng). Chưa có nguồn riêng cho khoai tây trong bài.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q5 ba lựa chọn; q3 hai lựa chọn), `true_false` (q2 Sai, q6 Sai), `order_sequence` (q4, ba thẻ).
> Hình câu `single_choice` và `order_sequence` là hàng rào tre trung tính. Câu nào cũng tự đủ nghĩa khi chỉ nghe.

### q1
id: 343a30c4-9ac8-408d-8412-bc1401409d70
format: single_choice
version: 1
dok: 1
> dựa trên ô What plants need (câu chính "Plants need water, light and warmth.")
prompt.en: Which one do plants need to grow?
prompt.vi: Cây cần thứ nào để lớn?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of a plant at a window.
hint.vi: Em nghĩ tới chậu cây đặt bên cửa sổ nhé.
explanation_correct.en: Yes! Plants need light, water and warmth.
explanation_correct.vi: Đúng rồi! Cây cần ánh sáng, nước và hơi ấm.
explanation_wrong.en: The answer is light. Plants need light to grow.
explanation_wrong.vi: Đáp án là ánh sáng. Cây cần ánh sáng để lớn.
> **E2 29/11 tối (SK-082 danh sách Quiz Explorer, #7 2·q1):** câu cũ "Which one helps a dry plant?" (đáp án bình tưới, từ "water" đã kiểm ở q3, q6) thay bằng câu cùng ý 2.1, đáp án "light" (từ `core` chưa kiểm). Cùng ô, SC, DOK 1. Bỏ lựa chọn bình tưới (nước cũng là thứ cây cần: hai đáp án đúng) và khăn len (cây cần hơi ấm, khăn len dễ làm bé nghĩ "giữ ấm"); thêm ô tô đồ chơi. Câu thay, giữ `id` cũ của ô (gắn lại 29/11 đêm), cần `tts` `prompt`, `hint`, giải thích, nhãn và `feedback` lựa chọn mới (`q1_light`, `q1_car`); `q1_ball` giữ chữ.
> DOK 1: nhớ lại câu chính ô What plants need ("Plants need water, light and warmth."). Ảnh "light" là tia nắng xuyên mây (ảnh có sẵn, không có cây, để không thành chạm lại ảnh chậu cây). Hai lựa chọn sai là đồ chơi, không phải thứ cây cần. Đáp án đúng vẫn ở chỗ hai trong file.

#### option q1_car
correct: false
feedback.en: A toy car is for playing.
feedback.vi: Ô tô đồ chơi để em chơi.
label.en: toy car
label.vi: ô tô đồ chơi
image.brief: Dùng lại hình `tray_car` ở bài `sinh-vat-song-o-dau/vat-song-hay-khong-song`. Từ khoá tìm ảnh (EN): red plastic toy car side view
image.alt.en: A red toy car
image.alt.vi: Chiếc ô tô đồ chơi màu đỏ

#### option q1_light
correct: true
label.en: light
label.vi: ánh sáng
image.brief: Dùng lại hình `explore_cloudy` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): sun behind clouds
image.alt.en: Sunbeams through the clouds
image.alt.vi: Tia nắng xuyên qua mây

#### option q1_ball
correct: false
feedback.en: Balls are for playing games.
feedback.vi: Quả bóng để chơi đùa.
label.en: rubber balls
label.vi: bóng cao su
image.brief: [ảnh] Những quả bóng nảy cao su nhiều màu chụp gần, nền sáng; không người, không nhãn hiệu, không chữ. Hình gốc từ 29/11: món `tray_ball` của *Thời tiết và các mùa* bài một đã bỏ, brief gốc chuyển về đây. Từ khoá tìm ảnh (EN): colourful rubber bouncy balls; rubber balls close up
image.alt.en: Colourful rubber balls
image.alt.vi: Những quả bóng cao su nhiều màu

### q2
id: bc49254f-8137-4a2e-8aeb-69d2f432176d
format: true_false
version: 1
dok: 1
> dựa trên ô No light (câu chính "With no light, leaves turn pale.", `fact` giá đỗ chuyển xanh ngoài nắng, hình giá đỗ trắng)
prompt.en: Plants grow best in the dark.
prompt.vi: Cây lớn tốt nhất ở chỗ tối.
image.brief: Dùng lại hình `explore_needs`. Từ khoá tìm ảnh (EN): healthy potted plant sunlight
image.alt.en: A green plant by a sunny window
image.alt.vi: Chậu cây xanh bên cửa sổ có nắng
answer: false
hint.en: Look where this green plant grows.
hint.vi: Em nhìn xem chậu cây xanh này đặt ở đâu nhé.
explanation_correct.en: Plants need light to grow strong.
explanation_correct.vi: Cây cần ánh sáng để lớn khoẻ.
explanation_wrong.en: This is false. Plants need light.
explanation_wrong.vi: Câu này sai. Cây cần ánh sáng.
feedback_true.en: In the dark, leaves turn pale and weak.
feedback_true.vi: Ở chỗ tối, lá vàng nhợt và yếu.
> DOK 1: nhớ lại ý chính một, ba. Hình là chậu cây xanh bên cửa sổ có nắng (`explore_needs`, vật được nói tới: cây), là bằng chứng cho phía đúng (cây xanh tốt ở chỗ sáng). `explanation_correct` đứng một mình được.
> Sửa 18/11 (tester B1, phương án a): hình đổi từ giá đỗ `explore_dark` sang `explore_needs`, `hint` đổi theo hình. Nội dung câu không cần hình giá đỗ: câu nói về chỗ tối, ảnh cây xanh dưới nắng cho thấy điều ngược lại. Nhờ vậy trước câu q5, giá đỗ chỉ còn ở ô Học và kệ Chơi. Mục chọn ảnh `q2` cần đổi sang `same_as explore_needs` (designer).

### q3
id: 62ce596c-9ac7-42d1-8f98-609d83e3620e
format: single_choice
version: 1
dok: 1
> dựa trên ô No water (câu chính "With no water, a plant wilts, then dries.", hình chậu cây rũ lá)
prompt.en: Which plant needs water?
prompt.vi: Cây nào đang cần nước?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look at the leaves.
hint.vi: Em nhìn những chiếc lá nhé.
explanation_correct.en: Yes! Its leaves droop and look dry.
explanation_correct.vi: Đúng rồi! Lá cây rũ xuống, khô dần.
explanation_wrong.en: The answer is the drooping plant. It is dry.
explanation_wrong.vi: Đáp án là chậu cây rũ lá. Cây đang khô.
> DOK 1: so hai chậu cây cạnh nhau (thay cho thí nghiệm của sườn): một cây đủ cả, một cây thiếu nước. Hai lựa chọn, khác nhau rõ bằng mắt (lá thẳng xanh; lá rũ).

#### option q3_green
correct: false
feedback.en: This plant is green and strong.
feedback.vi: Cây này xanh tươi, khoẻ mạnh.
label.en: green plant
label.vi: chậu cây xanh
image.brief: Dùng lại hình `q4_fresh`.
image.alt.en: A green plant by a sunny window
image.alt.vi: Chậu cây xanh bên cửa sổ có nắng

#### option q3_wilted
correct: true
label.en: drooping plant
label.vi: chậu cây rũ lá
image.brief: Dùng lại hình `explore_wilt`.
image.alt.en: A drooping plant in a pot
image.alt.vi: Chậu cây rũ lá

### q4
id: 0b7e0a85-6739-41f8-a449-ba69bd1f16aa
format: order_sequence
version: 1
dok: 2
> dựa trên ô No water (câu chính nói héo rũ, rồi khô; hình chậu rũ lá)
prompt.en: The pot stays dry for days. Start with the fresh plant.
prompt.vi: Chậu cây khô nhiều ngày. Em xếp từ lúc cây còn tươi nhé.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
answer: q4_fresh, q4_drooping, q4_dry
hint.en: A plant dries a little more each day.
hint.vi: Mỗi ngày, cây lại khô thêm một chút.
explanation_correct.en: Yes! The plant goes from fresh to dry.
explanation_correct.vi: Đúng rồi! Cây đi từ tươi tới khô.
explanation_wrong.en: The order is fresh, drooping, then dry.
explanation_wrong.vi: Thứ tự là tươi, rũ lá, rồi khô héo.
> DOK 2: xếp ba dáng cây theo thời gian không được tưới (Oak L5: một ngày, một tuần, một tháng; chữ bé nghe không nói số ngày). Đúng một thứ tự. `prompt` nêu thẻ đầu; gợi ý là cách nghĩ, không gọi tên ba thẻ. Thẻ trong file không theo thứ tự đúng.
> Ba thẻ là bộ hình vẽ cùng chậu, cùng cửa sổ (SK-051 quyết định 10, 12): `q4_fresh`, `explore_wilt`, `q4_dry`. Bỏ phương án thay `single_choice` (18/11, không cần nữa).
> [CẦN KIỂM] Cây không được tưới lâu dần: rũ lá rồi khô nâu, giòn.

#### item q4_drooping
label.en: drooping plant
label.vi: chậu cây rũ lá
image.brief: Dùng lại hình `explore_wilt`.
image.alt.en: A drooping plant in a pot
image.alt.vi: Chậu cây rũ lá

#### item q4_dry
label.en: dry plant
label.vi: chậu cây khô héo
image.brief: [hình vẽ] Cùng chậu đất nung, cùng mặt tủ trước cửa sổ có nắng với `q4_fresh`, `explore_wilt`: cây đã khô héo hẳn, thân nâu cong gập, lá nâu khô rũ xuống; đất trong chậu màu nâu nhạt; vành chậu có vài vết nứt nhỏ; hai lá khô rơi ở mặt trước tủ, dưới chậu; vẽ gần thực tế, cùng nét, cùng nền; không người, không chữ, không nét viền. Thẻ `order_sequence` vuông.
image.alt.en: A dry brown plant in a pot
image.alt.vi: Chậu cây khô nâu

#### item q4_fresh
label.en: fresh plant
label.vi: chậu cây tươi
image.brief: [hình vẽ] Một chậu đất nung đặt trên mặt tủ trước cửa sổ có nắng, cây trong chậu xanh tươi: thân thẳng, lá xanh đậm vươn lên, đất trong chậu sẫm màu ẩm; vẽ gần thực tế, cùng nét, cùng nền, cùng chậu và cửa sổ với `explore_wilt`, `q4_dry`; không người, không chữ, không nét viền. Thẻ `order_sequence` vuông và thẻ hai lựa chọn 17:10 câu q3. Hình gốc trong bài (câu q3 dùng lại).
image.alt.en: A green plant by a sunny window
image.alt.vi: Chậu cây xanh bên cửa sổ có nắng

### q5
id: b3c9e98d-67ce-40bd-8c2c-d5a19a0dad58
format: single_choice
version: 1
dok: 2
> dựa trên ô No light (câu chính "leaves turn pale", hình giá đỗ trắng nhợt)
prompt.en: Look closely. Which plant grew in the dark?
prompt.vi: Em nhìn kỹ nhé. Cây nào đã lớn lên ở chỗ tối?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Plants in the sun stay green.
hint.vi: Cây ở chỗ có nắng thì lá vẫn xanh.
explanation_correct.en: Yes! Bean sprouts grow pale in the dark.
explanation_correct.vi: Đúng rồi! Giá đỗ ủ trong tối nên trắng nhợt.
explanation_wrong.en: The answer is the bean sprouts. They are pale.
explanation_wrong.vi: Đáp án là giá đỗ. Giá đỗ trắng nhợt.
> DOK 2: suy từ dấu hiệu (thân trắng nhợt) ra nguyên nhân (thiếu sáng). Câu hỏi nói nguyên nhân ("grew in the dark"), ba thẻ chỉ cho thấy dấu hiệu (màu thân, màu lá); bé phải nối dấu hiệu với nguyên nhân. Hai lựa chọn sai là cây xanh dưới nắng bé đã gặp. Gợi ý nhắc cách nghĩ, không gọi tên giá đỗ, không tả đáp án.
> Sửa 18/11 (SK-051 quyết định 11): đáp án đổi từ cỏ vàng dưới tấm bạt (không có ảnh hợp giấy phép) sang giá đỗ (`q5_sprouts`, ảnh `explore_dark`). Cả ba lựa chọn là ảnh chụp bé đã gặp, không có ảnh mới lộ đáp án.
> Sửa 18/11 lượt 2 (tester B1, phiên chính chọn phương án a): câu q2 không dùng ảnh giá đỗ nữa, nên trước câu này giá đỗ chỉ còn ở ô Học (nhóm No light) và kệ Chơi (nhóm No light). Chừng đó chưa đủ DOK 2: `prompt` cũ "Which plant had no light for days?" trùng nhãn "No light", bé chỉ cần nhớ ảnh nằm ở nhóm nào. Vì vậy đổi `prompt` sang "Look closely. Which plant grew in the dark?" (tám từ): câu không nhắc nhãn, bắt bé nhìn dấu hiệu (lá, thân nhợt hay xanh) rồi suy ra cây nào đã ở chỗ tối. `hint` đổi thành cách loại trừ ("cây ở chỗ có nắng thì lá vẫn xanh"): hai lựa chọn sai xanh tươi, bé loại hai cây được nắng, còn lại cây nhợt. Không gọi tên giá đỗ, không tả đáp án. Giữ ba lựa chọn, key, DOK 2.
> SK-071 bước 2 (29/11): giá đỗ nay là ảnh giỏ "No light" ở Chơi (trước là thẻ trong nhóm "No light"); đường nhớ lại "ảnh ở giỏ nào" vẫn như khay cũ, không mạnh hơn. Không sửa câu.
> Còn lại (đã hết từ SK-070 lô 3): ô Học ví dụ một "bean sprouts grow in the dark" từng cho bé đường nhớ lại; nay ví dụ không còn được đọc, `fact` ô No light nói giá đỗ ra nắng thì chuyển xanh, không có chữ "dark". Nếu PM muốn DOK 2 chắc chắn, phương án (b) của tester là đổi đáp án sang một ảnh cây nhợt khác chưa gắn nhãn (cần ảnh mới).

#### option q5_young
correct: false
feedback.en: These young plants are green and strong.
feedback.vi: Hàng rau non này xanh và khoẻ.
label.en: young plants
label.vi: hàng rau non
image.brief: Dùng lại hình `explore_plants` ở bài `sinh-vat-song-o-dau/vat-song-hay-khong-song`. Từ khoá tìm ảnh (EN): young vegetable seedlings soil row
image.alt.en: Young plants in the soil
image.alt.vi: Cây non mọc trên đất

#### option q5_sprouts
correct: true
label.en: bean sprouts
label.vi: giá đỗ
image.brief: Dùng lại hình `explore_dark`. Từ khoá tìm ảnh (EN): bean sprouts
image.alt.en: White bean sprouts
image.alt.vi: Giá đỗ trắng

#### option q5_rice
correct: false
feedback.en: This rice is green in the sun.
feedback.vi: Lúa này xanh tốt dưới nắng.
label.en: rice plants
label.vi: cây lúa
image.brief: Dùng lại hình `tray_rice` ở bài `sinh-vat-song-o-dau/noi-song-cua-cay`. Từ khoá tìm ảnh (EN): young rice plants flooded paddy
image.alt.en: Young rice in a wet field
image.alt.vi: Lúa non trên ruộng nước

### q6
id: 396ce910-beee-4155-9688-77a7bc105de0
format: true_false
version: 1
dok: 2
misconception: more_water_is_better
> dựa trên ô No water (`fact` "Pot holes let extra water out." là bằng chứng: có nước thừa, phải cho thoát ra)
prompt.en: The more water, the better for plants.
prompt.vi: Tưới càng nhiều nước, cây càng tốt.
image.brief: Dùng lại hình `tray_watering_can` ở bài `thoi-tiet-va-cac-mua/mua-mua-va-mua-kho`. Từ khoá tìm ảnh (EN): watering can
image.alt.en: A watering can
image.alt.vi: Bình tưới cây
answer: false
hint.en: Think of a pot that stays soaking wet.
hint.vi: Em nghĩ tới chậu cây lúc nào cũng sũng nước nhé.
explanation_correct.en: Too much water makes plants weak.
explanation_correct.vi: Tưới quá nhiều nước làm cây yếu.
explanation_wrong.en: This is false. Too much water is bad.
explanation_wrong.vi: Câu này sai. Tưới quá nhiều cũng không tốt.
feedback_true.en: Some plants need only a little water.
feedback_true.vi: Có cây chỉ cần một chút nước.
> Câu misconception (`more_water_is_better`), DOK 2: bé vừa học "thiếu nước thì héo" dễ suy ra "càng nhiều càng tốt" và chạm Đúng. Bé áp ví dụ ba ô No water để bác câu nói (từ SK-070 lô 3 ví dụ này không còn được đọc; bằng chứng nay ở `fact` ô No water "Pot holes let extra water out.", Quyết định 33: bé suy từ "nước thừa phải thoát ra", không nghe câu sửa; gợi ý "a pot that stays soaking wet" nối với câu đó). Câu chỉ kiểm một việc: nhiều nước hơn có luôn tốt hơn không.
> Hình là bình tưới cây (vật được nói tới), không có chậu cây úng hay cây khô, nên không tự làm bằng chứng cho phía nào. `explanation_correct` là đúng câu `correction` ở `_topic.md`. Không giải thích úng rễ; `feedback_true` không nêu xương rồng (ranh giới với *Sinh vật sống ở đâu?* bài 5).

## Từ vựng

### water
id: 8c4f6c9a-00bb-4639-a1ca-195ea3a0c630
tier: core
term.en: water
term.vi: nước
example.en: Plants need water to grow.
example.vi: Cây cần nước để lớn.
image.brief: Dùng lại hình `tray_watering_can` ở bài `thoi-tiet-va-cac-mua/mua-mua-va-mua-kho`. Từ khoá tìm ảnh (EN): watering can
image.alt.en: A watering can
image.alt.vi: Bình tưới cây

### light
id: 17d27177-9c49-4282-a1ac-22e9e5ba6d31
tier: core
term.en: light
term.vi: ánh sáng
example.en: Plants need light from the Sun.
example.vi: Cây cần ánh sáng Mặt Trời.
image.brief: Dùng lại hình `explore_needs`. Từ khoá tìm ảnh (EN): healthy potted plant sunlight
image.alt.en: A green plant by a sunny window
image.alt.vi: Chậu cây xanh bên cửa sổ có nắng

### warm
id: 5ed31603-d61c-4434-9afe-cf2121abbe80
tier: extra
term.en: warm
term.vi: ấm
example.en: Plants grow well on warm days.
example.vi: Ngày ấm áp, cây lớn tốt.
image.brief: Dùng lại hình `explore_warm`. Từ khoá tìm ảnh (EN): seedlings in greenhouse
image.alt.en: Young plants under a plastic roof
image.alt.vi: Cây non dưới mái nilon
> Trùng có chủ ý với từ `core` `warm` của *Thời tiết và các mùa* bài 6 (`thoi-tiet-va-cac-mua/mua-lai-ve`); ở bài này là `extra`, nói về hơi ấm giúp cây lớn. App không gộp thẻ theo chữ (bộ thẻ theo bài, nhận theo `id`).

### wilt
id: 15d70043-b956-4801-9d58-db82d9249ce8
tier: extra
term.en: wilt
term.vi: héo
example.en: A dry plant will wilt and droop.
example.vi: Cây khô nước sẽ héo rũ.
image.brief: Dùng lại hình `explore_wilt`.
image.alt.en: A drooping plant in a pot
image.alt.vi: Chậu cây rũ lá

## Thưởng

### bean_sprout_card
id: 2f42589a-bf37-4c4d-bc45-5560c90b7c71
set: plants
rarity: common
name.en: Bean sprouts
name.vi: Giá đỗ
tag.en: Grown in the dark
tag.vi: Ủ trong bóng tối
fact.en: Bean sprouts grow from mung bean seeds.
fact.vi: Giá đỗ mọc lên từ hạt đậu xanh.
image.brief: Dùng lại hình `explore_dark`. Từ khoá tìm ảnh (EN): bean sprouts
image.alt.en: White bean sprouts
image.alt.vi: Giá đỗ trắng
> Thẻ nối bài 1 (hạt đậu xanh) với bài 2 (thiếu ánh sáng). Món ăn quen ở mâm cơm.
> [CẦN KIỂM] Giá đỗ phần lớn ủ từ hạt đậu xanh (cũng có giá đậu nành); miền Nam gọi "giá"; nghe thử "giá đỗ", "mung bean".

## Ghi chú cho hoạ sĩ

- **Loại hình:** ảnh chụp thật, trừ bộ ba chậu cây vẽ (SK-051 quyết định 10, 12). Không người nhìn rõ mặt; chậu cây không chữ, không nhãn; giá đỗ không bao bì, không tem giá.
- **Hình vẽ (đã vẽ, mục `own`, `changes: ["drawn"]`, credit "Science Kids"):** cùng chậu đất nung, cùng mặt tủ trước cửa sổ có nắng, gần thực tế, không chữ: chậu cây rũ lá (`explore_wilt`, hình gốc cả chủ đề: ô Học, q3, q4, từ `wilt`), chậu cây tươi (`q4_fresh`: q4, q3), chậu cây khô nâu (`q4_dry`: q4). Kệ Chơi không có hình vẽ nào.
- **Ảnh mới, hình gốc của cả chủ đề (giữ đúng key, `alt`, truy vấn đầu ở `_topic.md`):** chậu cây xanh bên cửa sổ có nắng (`explore_needs`: ô Học, kệ Chơi, q2, từ `light`), giá đỗ (`explore_dark`: ô Học, kệ Chơi, q5, thẻ). Sửa 18/11 lượt 2: hình câu q2 đổi từ `explore_dark` sang `explore_needs` (tester B1); mục chọn ảnh `q2` đổi `same_as` theo.
- **Ảnh mới chỉ dùng ở bài này:** cây non dưới mái nilon nhà kính (`explore_warm`, từ `warm`).
- **Hình gốc chuyển về bài này (29/11, sửa `image_reuse_target_missing`):** những quả bóng cao su (`q1_ball`). Món `tray_ball` của *Thời tiết và các mùa* bài một đã bỏ khi đổi khay sang giỏ, nên brief đầy đủ nằm ở `q1_ball`; designer chuyển mục chọn ảnh `tray.tray_ball` của `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay` sang `q1.q1_ball` của bài này (hoặc giữ cả hai, cùng nguồn). Bài một chủ đề này, *Thời tiết và các mùa* bài sáu, *Lớn lên* bài sáu còn trỏ `tray_ball` cũ trong khay chưa đổi; khi đổi khay sang giỏ thì trỏ về `cay-quanh-em/cay-can-gi-de-lon` `q1_ball`. *(29/11, SK-071 bước 2: bài một chủ đề này đã trỏ `q1_ball` (khay để nguyên, chờ SK-080); *Lớn lên* bài sáu đã bỏ bóng; còn *Thời tiết và các mùa* bài sáu.)*
- **Ảnh dùng lại:** bài 1 `explore_seeds` (w2); *Sinh vật sống ở đâu?* bài 1 `explore_plants`, `tray_car`, bài 3 `tray_marble`, `tray_stick`, bài 5 `tray_rice`; *Thời tiết và các mùa* bài 1 `tray_scarf`, bài 4 `tray_watering_can`; *Gọi tên và nhóm động vật* bài 1 `w1` (hàng rào tre); *Nơi sống trên Trái Đất* bài 6 `explore_dry` (cỏ vàng mùa khô, món `tray_dry_grass`, trỏ thẳng mục gốc ở `noi-song-tren-trai-dat/dong-co-xavan`).
- **Không trộn kiểu hình trong một câu, một kệ:** câu q3 hai thẻ vẽ, câu q4 ba thẻ vẽ; câu q5 ba ảnh chụp; kệ Chơi sáu ảnh chụp.
- **Màu:** Học: cây cần gì `gi_dong`, thiếu nước `cham`, thiếu ánh sáng `vang_hoe`, hơi ấm `nau_dat`. Giỏ: khoẻ mạnh `gi_dong`, thiếu nước `cham`, thiếu ánh sáng `vang_hoe` (nhóm `limit` `do_son` cũ đã bỏ).
- **Màn giỏ (SK-071 bước 2, 29/11; E2 29/11 tối đổi giỏ "No water" sang ảnh chụp mặt đất nứt nẻ và thẻ `tray_pale` sang mầm khoai tây, xem dòng `>` ở hai chỗ đó; phần dưới là trước E2):** giỏ "Healthy" là cây xoài to `cay-quanh-em/cay-moc-len-tu-hat` `explore_big_tree` (thẻ: chậu cây xanh, hàng rau non); giỏ "No water" là chậu cây khô nâu `q4_dry` (hình vẽ; cắt khung vuông từ thẻ q4; thẻ: cỏ mùa khô); giỏ "No light" là giá đỗ `explore_dark` (thẻ cũ thành ảnh giỏ, cùng ảnh, cùng crop; thẻ: cây non vàng nhợt). Kệ thẻ bốn ảnh chụp; ảnh giỏ "No water" là hình vẽ duy nhất trong ba giỏ: designer xem ba giỏ cạnh nhau, nếu lệch quá thì báo content-editor (phương án: ảnh chụp chậu cây khô héo, ảnh mới). Bỏ thẻ cành khô (`tray_stick`, còn ở *Sinh vật sống ở đâu?*), ô tô đồ chơi (`tray_car`, còn ở *Sinh vật sống ở đâu?*). Dòng "Ảnh dùng lại" và "Không trộn kiểu hình … kệ Chơi sáu ảnh chụp" ở trên là trước SK-071.
- **Ảnh mới (một):** thẻ `tray_pale` mầm khoai tây nhợt mọc trong hầm tối (E2 29/11 tối, PM chốt phương án b; Commons "Sprouted potato boxes basement", CC0, designer đã có ứng viên). Brief ở thẻ. Khác loài, khác dáng đĩa giá đỗ của giỏ. *(Trước E2: cây non vàng nhợt mọc trong tối; không tìm được ảnh hợp lệ.)*
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; chốt sau khi phiên chính chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `explore_dark` giá đỗ | ô Học, giỏ "No light", q5, thẻ thưởng | 4 (từ trước, thẻ cũ thành giỏ; SK-077) |
  | `explore_needs` chậu cây bên cửa sổ | ô Học, thẻ, q2, từ `light` | 4 (từ trước; SK-077) |
  | `q4_dry` chậu cây khô nâu | q4 | 1 (E2 29/11 tối: không còn là ảnh giỏ) |
  | `be-mat-trai-dat/dong-dat-va-song-than/q2` mặt đất khô nứt nẻ | giỏ "No water" | 1 (E2 29/11 tối, chép mục ảnh Discoverer) |
  | `cay-moc-len-tu-hat/explore_big_tree` cây xoài | giỏ "Healthy" | 1 |
  | `vat-song-hay-khong-song/explore_plants` hàng rau non | thẻ, q5 | 2 |
  | `dong-co-xavan/explore_dry` cỏ mùa khô | thẻ | 1 |
  | `tray_pale` mầm khoai tây nhợt (mới) | thẻ | 1 |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (water, light). Chơi `sort_into_groups` (SK-071 bước 2): ba giỏ (`tray_healthy`, `tray_no_water`, `tray_no_light`, theo thứ tự mở), bốn thẻ, không món bẫy. Khởi động `true_false` (w1 Đúng), `single_choice` (w2, hai lựa chọn). Quiz `single_choice` (q1, q5 ba lựa chọn; q3 hai lựa chọn), `true_false` (q2 Sai, q6 Sai), `order_sequence` (q4). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`more_water_is_better`). Không có `labels` ở câu `true_false`.
- **`order_sequence` q4:** thứ tự đúng `q4_fresh`, `q4_drooping`, `q4_dry`.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Healthy" mở; chạm Mầm khoai tây → thẻ về kệ, đọc `feedback` ("Look at their colour. Where did they grow?"); chạm Chậu cây xanh, Hàng rau non → giỏ đóng, giỏ "No water" mở; chạm Mầm khoai tây lần nữa → về kệ, đọc `feedback` (lần sai đầu của giỏ này: đếm sai về 0 khi mở giỏ mới; sai lần hai trong cùng giỏ thì thẻ Cỏ mùa khô sáng); chạm Cỏ mùa khô → giỏ đóng, giỏ "No light" mở; chạm Mầm khoai tây → `done` và mũi tên sang Quiz.
- **Khay cũ (lịch sử, `fill_no_limit`, SK-072):** ba nhóm `required`, nhóm `limit` Not alive, sáu món; ví dụ kiểm cũ không còn dùng.
- **Khoá Chơi đổi 29/11 (SK-071 bước 2):** thẻ `tray_sprouts` thành ảnh giỏ `tray_no_light` (cùng ảnh `explore_dark`); bỏ `tray_stick`, `tray_car`; thêm thẻ `tray_pale` (ảnh mới); nhãn `tray_dry_grass` đổi. **E2 29/11 tối:** nhãn, `feedback`, `alt`, brief `tray_pale` đổi (mầm khoai tây); ảnh giỏ `tray_no_water` đổi; câu q1 đổi chữ và hai lựa chọn (`q1_light`, `q1_car` mới; bỏ bình tưới, khăn len), giữ `id`.
- **Key đổi 18/11:** món kệ `tray_wilted` → `tray_dry_grass`; lựa chọn q5 `q5_grass` → `q5_sprouts`.
- **Đổi 18/11 lượt 2 (không đổi key):** hình câu q2 dùng lại `explore_needs` (trước là `explore_dark`); q5 đổi `prompt`, `hint`.
- **Khởi động trỏ:** w1 → `sinh-vat-song-o-dau/noi-song-cua-cay` (đã có id), w2 → `cay-quanh-em/cay-moc-len-tu-hat` (bài 1 phải có id trước).
- **Thưởng:** bộ `set: plants`.
- **Từ EN có thể ngoài Starters/Movers:** warmth, wilt, droop, pale, bean sprouts, watering can, scarf, rice, soaking, plastic roof, mung bean, dry season.
