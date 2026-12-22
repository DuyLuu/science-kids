---
id: f826002a-556a-4578-8711-c5b7a5ac3231
topic: lon-len
slug: vong-doi-cua-cay
order: 5
stage: apply
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: feedback_loop
---

## Tiêu đề
en: The life cycle of a plant
vi: Vòng đời của cây
> Giữ đúng tên ở `content/syllabus.json` (key `new-life`, bài số năm, `extension: true`).

## Mục tiêu
en: I can order a plant's life cycle.
vi: Em xếp được vòng đời của cây.
> Trạng thái: **nháp do AI soạn, chưa duyệt; soi Explorer lô E3 (SK-163, 11/12).** Ticket gốc SK-053.
> Ticket ghi "I can put the life cycle of a plant in order." (mười một từ); rút còn bảy từ. Câu VI giữ đúng ticket.
> Bài mới (`extension: true`), không có trong unit Oak *New life*. Misconception lấy từ starter quiz Oak Y2 *Growing plants* L1 (hạt do cây làm ra). Không chép câu, hình, ví dụ của sườn.
> `stage: apply`: áp ý vòng đời (bài 1–4, con vật) sang cây.
> Ranh giới (SK-053): *Cây quanh em* bài 1 dừng ở hạt → hạt nảy mầm → cây con, bài 4 ở nụ → hoa → quả. Bài này nối hai đoạn thành một vòng, thêm chặng già đi; không dạy lại bộ phận cây. Không giải thích thụ phấn ("hoa thành quả" là đủ). Không dùng chuối, dứa làm ví dụ "quả có hạt".
> Chữ "die" · "chết" chỉ ở ý chính ba và ô Grow old, gắn với cây, nối liền với "hạt lại mọc thành cây mới" (SK-053).

## Ý chính
1.en: A seed grows into a young plant.
1.vi: Hạt mọc thành cây con.
2.en: Flowers turn into fruit with seeds.
2.vi: Hoa thành quả có hạt.
3.en: Seeds grow new plants again.
3.vi: Hạt lại mọc thành cây mới.
> K1–K16 (SK-163, 11/12): K1 ô đầu ảnh cây đậu con (bé đã gặp ở Cây quanh em bài 1), nhãn "seedling" đi cùng hình; K2 mỗi ô một ý; K3 "pod" lần đầu ở ô Fruit and seeds cùng hình quả đậu, "seedling" cùng hình cây con; K4 không có ý bé không thấy; K5 mạch kể hạt, cây con, hoa, quả có hạt, cây già; K6 câu ≤ 8 từ; K8, K9 ý chính 2, 3 mỗi ý một việc (cắt "die" và "flowers and makes" ở ý chính, giữ ở câu chính ô); K10 mọi câu có dòng dựa trên; K11 không phủ định ở prompt; K12 hint không "?", không nói "tomato" (ảnh không có); K13 một lý do; K14 = 0 (seedling, pod, mung bean vào danh sách tên); K15 `fact` một ý; K16 bỏ "a few days".
> Lệch chữ "Bảng soạn": ý hai "The plant flowers and makes seeds." thêm "fruit with" cho EN khớp câu VI "kết quả có hạt" (tám từ).
> Một vòng đời cây đậu: hạt đậu → cây đậu con → hoa đậu → quả đậu có hạt → cây đậu khô cuối vụ. Chữ bé nghe nói "bean plant" · "cây đậu" chung, không nói "cây đậu xanh này", không nói các ảnh là cùng một cây (ảnh hạt, hoa, quả là đậu xanh; ảnh cây khô `explore_dry` là đậu tương; designer 19/11, SK-053 mục 5).

## Khởi động

> Hai câu. w1 ôn *Cây quanh em* bài 4 (nụ nở thành hoa), theo SK-053; câu mới, khác câu w1 "What comes after the flower?" của *Cây quanh em* bài 5. w2 ôn bài 4 hôm trước (bướm chui ra từ nhộng).

### w1
id: 91a0ca43-e107-4e53-bbdb-4b16e7ffb667
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-quanh-em/cay-co-hoa-re-than-la-hoa
> ôn bài cay-quanh-em/cay-co-hoa-re-than-la-hoa, ô Bud, flower, fruit (nụ nở thành hoa; hình nụ bí `tray_bud`). Nếu W đổi khoá ảnh hay thẻ đó thì báo X.
prompt.en: A bud opens into a flower.
prompt.vi: Nụ nở ra thành bông hoa.
image.brief: Dùng lại hình `tray_bud` ở bài `cay-quanh-em/cay-co-hoa-re-than-la-hoa`. Từ khoá tìm ảnh (EN): pumpkin flower bud
image.alt.en: Closed yellow petals on a vine
image.alt.vi: Cánh vàng còn khép trên dây bí
answer: true
hint.en: Look at the closed yellow petals.
hint.vi: Em nhìn những cánh vàng còn khép nhé.
explanation_correct.en: Yes! Then the flower makes a fruit.
explanation_correct.vi: Đúng rồi! Rồi bông hoa thành quả.
explanation_wrong.en: This is true. Buds open into flowers.
explanation_wrong.vi: Câu này đúng. Nụ nở ra thành hoa.
feedback_false.en: This closed bud will open soon.
feedback_false.vi: Nụ đang khép này sắp nở rồi.

### w2
id: b7d4eb07-fb05-4272-ac8e-dcd3e2d09931
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: lon-len/con-vat-doi-hinh-dang
> ôn bài lon-len/con-vat-doi-hinh-dang, ô Butterfly (hình vòng bướm: trứng, sâu, nhộng, bướm; câu chính "This caterpillar becomes a butterfly.")
prompt.en: What comes out of a chrysalis?
prompt.vi: Cái gì chui ra từ cái nhộng?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Remember the circle on the cabbage leaf.
hint.vi: Em nhớ lại vòng đời trên lá cải nhé.
explanation_correct.en: Yes! A butterfly comes out with wings.
explanation_correct.vi: Đúng rồi! Con bướm có cánh chui ra.
explanation_wrong.en: The answer is the butterfly. It has wings.
explanation_wrong.vi: Đáp án là con bướm. Bướm có đôi cánh.

#### option w2_caterpillar
correct: false
feedback.en: The caterpillar makes the chrysalis first.
feedback.vi: Con sâu hoá thành nhộng trước.
label.en: caterpillar
label.vi: con sâu
image.brief: Dùng lại hình `explore_plant_food` ở bài `chuoi-thuc-an/chuoi-thuc-an-la-gi`. Từ khoá tìm ảnh (EN): cabbage white caterpillar eating leaf
image.alt.en: A caterpillar on a cabbage leaf
image.alt.vi: Con sâu trên lá cải

#### option w2_butterfly
correct: true
label.en: butterfly
label.vi: con bướm
image.brief: Dùng lại hình `q4_butterfly` ở bài `lon-len/con-vat-doi-hinh-dang`. Từ khoá tìm ảnh (EN): Pieris rapae
image.alt.en: A white butterfly on a flower
image.alt.vi: Con bướm trắng trên bông hoa

## Học

> Câu hỏi trục: How does a bean plant's life go round? · Vòng đời cây đậu đi qua những chặng nào?
> Bốn ô theo vòng đời một cây đậu: hạt thành cây con (ảnh cây đậu con của *Cây quanh em* bài 1), ra hoa, quả đậu có hạt, cây già khô rồi hạt mọc lại. Ô Fruit and seeds sửa trước `seeds_not_from_plants`.
> SK-070 lô 3 (26/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Ý câu q2 ("hoa đậu thành quả đậu", ví dụ hai ô Flowers) nay ở `fact` ô Flowers. Ý câu q3 và câu w1 bài 6 ("cây đậu già khô, ngả nâu", ví dụ một ô Grow old) dựa vào ảnh ô Grow old (cũng là hình hai câu đó) và câu chính ô đó. Gợi ý câu q6 ("Think of a tomato cut in half.") trước dựa vào ví dụ hai ô Fruit and seeds; nay dựa vào câu chính *Cây quanh em* bài 5 ô Fruits and seeds ("A tomato is a fruit with seeds inside.") và món cà chua bổ đôi ở kệ Chơi. `fact` ô Fruit and seeds không nói hạt ở trong quả (ý sửa câu q6, Quyết định 26; bằng chứng là câu chính ô đó). Bảng hệ quả ở SK-070 mục "Content-editor lô 3".
> Ba ảnh mới (hoa đậu, quả đậu, cây đậu khô) nên cùng một loài đậu, tốt nhất đậu xanh (*Vigna radiata*) như ảnh hạt `explore_seeds` và cây con `tray_seedling` của *Cây quanh em* bài 1.
> Ảnh đã chọn 19/11: hoa (`explore_flowers`), quả (`explore_pods`) là đậu xanh; cây khô (`explore_dry`) là đậu tương (*Glycine max*) cuối vụ, vì ảnh ruộng đậu xanh cuối vụ hợp giấy phép còn quá xanh. Đã rà: mọi chữ gắn với ảnh cây khô (ô Grow old, q3, bài 6 w1) nói "bean plants" · "cây đậu" chung, không có "đậu xanh"; "đậu xanh" chỉ ở món, thẻ, lựa chọn dùng ảnh hạt `explore_seeds` (đúng đậu xanh) và tên thẻ `bean_card` (ảnh quả đậu xanh). Chuỗi vẫn mạch lạc vì ô Học nói vòng đời của cây đậu nói chung.

### explore
id: bc755369-3c76-45ab-a2d9-29e184fc86a9
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_seedling
label.en: Seed to seedling
label.vi: Hạt thành cây con
color: nau_dat
sentence.en: A seed grows into a young plant.
sentence.vi: Hạt mọc thành cây con.
fact.en: A bean seedling grows taller every day.
fact.vi: Cây đậu con cao thêm mỗi ngày.
> SK-163 (K3, K16): `fact` cũ "Bean sprouts grow in just a few days." nói tên "bean sprouts" khi ảnh ô là cây đậu con có lá (không phải giá), lại có "a few days" như số đo. Đổi sang điều thấy trong hình, mốc quen "every day". Dòng `[CẦN KIỂM]` số ngày ngay dưới không còn áp dụng cho chữ bé nghe.
> [CẦN KIỂM] Ủ hạt đậu xanh làm giá đỗ mất khoảng ba tới bảy ngày. Nguồn (đã mở 26/11): University of Arkansas Division of Agriculture, FSA-6090 (PDF), https://www.uaex.uada.edu/publications/PDF/FSA-6090.pdf ("Produces sprouts in 3 to 5 days" · đậu xanh "Sprouts in 5 days"); NC State Extension, "Bean Sprouts and Other Vegetable Seed Sprouts", https://content.ces.ncsu.edu/bean-sprouts-and-other-vegetable-seed-sprouts (mầm đủ lớn sau "3 to 7 days" tuỳ nhiệt độ). Đổi 26/11 (chốt nguồn): bản đầu "Bean seeds can sprout in just two days." không có nguồn nói hai ngày. SK-111 giữ cờ: dòng số liệu (số ngày); nguồn đỡ, chờ người kiểm.
> Không con số. Câu chính bảy từ, `fact` tám từ (chữ in mười lăm). Nối *Cây quanh em* bài 1 (giá đỗ là hạt đậu nảy mầm, kệ Chơi) và bài 2 (ô No light). Khác ý `fact` *Cây quanh em* bài 2 ô No light ("Bean sprouts turn green in sunlight.": màu) và thẻ giá đỗ ("Bean sprouts grow from mung bean seeds."): câu này nói tốc độ. Khác câu ví dụ từ `bean` ("A bean seed grows into a bean plant."). Luật 7: ảnh cây đậu con đã có lá, không phải giá đỗ.
image.brief: Dùng lại hình `soil` ở bài `cay-quanh-em/cay-moc-len-tu-hat`. Từ khoá tìm ảnh (EN): bean seedling soil
image.alt.en: A young bean plant in the soil
image.alt.vi: Cây đậu con trên đất
examples.1.en: a bean seed sprouts in wet soil
examples.1.vi: hạt đậu nảy mầm trong đất ẩm
examples.2.en: the seedling grows new leaves
examples.2.vi: cây con mọc thêm lá
examples.3.en: it grows taller day by day
examples.3.vi: cây cao dần lên từng ngày
> Ô nhắc lại đoạn *Cây quanh em* bài 1 đã dạy (hạt → cây con), để mở vòng.

#### group explore_flowers
label.en: Flowers
label.vi: Ra hoa
color: vang_hoe
sentence.en: The bean plant grows flowers.
sentence.vi: Cây đậu ra hoa.
fact.en: Bean flowers open from small buds.
fact.vi: Hoa đậu nở ra từ những nụ nhỏ.
> SK-163 vòng 2 (X2, 11/12, K3): `fact` vòng 1 "A long fruit grows where a flower was." nói quả mà hình ô chỉ có nụ và hoa. Đổi sang điều thấy trong hình (nụ và hoa). Ý "quả mọc ở chỗ bông hoa" dời sang q2 (`feedback_false`, `explanation_wrong`) và ý chính hai; tên "pod" lần đầu vẫn ở ô Fruit and seeds, cùng hình quả đậu (đã đạt K3). Dòng nguồn PASSEL, USA-NPN ngay dưới giữ cho ý hoa thành quả ở q2.
> Đã kiểm SK-111 (Nebraska PASSEL, USA National Phenology Network) Quả đậu phát triển từ hoa, ở đúng chỗ hoa đã nở. Nguồn (đã mở 26/11): University of Nebraska–Lincoln, PASSEL, bài về hoa và quả đậu, https://passel2.unl.edu/view/lesson/a4de8d747720/5 ("Within a couple of days, the seed pod (arrow) appears under the senesced (dead) flower."); USA National Phenology Network, mục "Pods", https://usanpn.org/taxonomy/term/570 ("A dry, several-seeded fruit that has developed from one flower … (such as peas, beans); often a long pod.").
> Mang ý ví dụ hai ("the flowers turn into pods"; câu q2 "Bean flowers turn into pods.", DOK 1) kèm chi tiết nhìn thấy (đúng chỗ hoa). Chung hai chữ với ví dụ hai (pods, flowers). Không thụ phấn, không ong (SK-053). Gần ý `fact` *Cây quanh em* bài 4 ô Bud, flower, fruit (ớt bắt đầu từ hoa trắng): khác cây, khác chủ đề, cùng một ý của mạch. Không trùng `fact` thẻ cây đậu ("One bean plant can make many pods."). Luật 7: ảnh hoa vàng trên cây đậu, chưa thấy quả.
image.brief: [ảnh] Một cây đậu xanh (*Vigna radiata*) đang có vài bông hoa nhỏ màu vàng nhạt trên thân, lá xanh xung quanh, chụp gần ngoài vườn; nếu không có ảnh đậu xanh hợp lệ thì lấy một loài đậu khác (đậu đũa, đậu cô ve) và ghi loài để `explore_pods`, `explore_dry` cùng loài; không tay, không cọc có chữ, không chữ. Ảnh ngang có khoảng trống (khung vuông ô Học, thẻ `order_sequence`, khung 4:3 câu q2). Từ khoá tìm ảnh (EN): mung bean flowers; Vigna radiata flower; bean plant flowers
image.alt.en: Small yellow flowers on a bean plant
image.alt.vi: Hoa vàng nhỏ trên cây đậu
examples.1.en: small flowers grow on the stem
examples.1.vi: hoa nhỏ mọc trên thân cây
examples.2.en: the flowers turn into pods
examples.2.vi: hoa dần thành quả đậu
examples.3.en: a pumpkin vine has flowers, too
examples.3.vi: dây bí cũng ra hoa
> Không nói thụ phấn, ong, phấn hoa (SK-053). Ví dụ ba nối *Cây quanh em* bài 4.
> [CẦN KIỂM] Hoa đậu xanh màu vàng nhạt; hoa đậu thành quả đậu.

#### group explore_pods
label.en: Fruit and seeds
label.vi: Quả và hạt
color: gi_dong
sentence.en: A bean pod has seeds inside.
sentence.vi: Trong quả đậu có hạt.
fact.en: Some bean pods grow longer than your arm.
fact.vi: Có loại quả đậu dài hơn cả cánh tay em.
> [CẦN KIỂM] Quả đậu đũa (*Vigna unguiculata* subsp. *sesquipedalis*) dài khoảng ba mươi lăm tới bảy mươi lăm xăng-ti-mét, dài hơn cánh tay một em năm tới bảy tuổi. Nguồn (đã mở 26/11): University of Florida IFAS Extension, Charlotte County, "Yard-long beans", https://blogs.ifas.ufl.edu/charlotteco/2020/06/04/yard-long-beans-plus-or-minus-thirty-six-inches/ ("all types have pods that are at least eighteen-inches long – some grow up to four-feet long!"); National Research Council (National Academies), *Lost Crops of Africa* Vol. II, chương "Long Bean", https://www.nationalacademies.org/read/11763/chapter/14 ("it is pencil-thin and as much as a meter long."). Một mét và bốn feet đều dài hơn cánh tay trẻ năm tới bảy tuổi; có nguồn ghi ngắn hơn, nên giữ "Some". SK-111 giữ cờ: dòng số liệu (chiều dài quả); nguồn đỡ, chờ người kiểm.
> So với vật bé quen (cánh tay em), không con số. Không nói hạt ở trong quả (ý sửa câu q6 `seeds_not_from_plants`; Quyết định 26). Không trùng `fact` thẻ cây đậu ("One bean plant can make many pods."). Không so cơ thể bé với bạn. Luật 7: ảnh quả đậu xanh ngắn; câu nói "some" (loài khác).
image.brief: [ảnh] Vài quả đậu cùng loài với `explore_flowers`, một quả đã tách đôi thấy hàng hạt nằm bên trong, đặt trên nền gỗ hay nền trơn (hoặc còn trên cây); không tay, không túi, không tem, không chữ. Ảnh ngang có khoảng trống (khung vuông ô Học và món Chơi, thẻ ba lựa chọn 5:2 câu q1, thẻ từ 2:1, thẻ thưởng vuông). Hình gốc của cả chủ đề. Từ khoá tìm ảnh (EN): mung bean pods seeds; bean pod open seeds; Vigna radiata pods
image.alt.en: Bean pods with seeds inside
image.alt.vi: Quả đậu có hạt bên trong
examples.1.en: a bean pod is a fruit
examples.1.vi: quả đậu cũng là một loại quả
examples.2.en: a tomato has seeds inside, too
examples.2.vi: quả cà chua cũng có hạt bên trong
examples.3.en: new seeds can grow new plants
examples.3.vi: hạt mới mọc được cây mới
> Ô sửa trước `seeds_not_from_plants` (câu q6). Ví dụ một "quả đậu là quả" theo "Bảng soạn" SK-053.
> [CẦN KIỂM] Quả đậu là quả (theo nghĩa bộ phận cây); cà chua có hạt trong quả.

#### group explore_dry
label.en: Grow old
label.vi: Già đi
color: cham
sentence.en: Old plants die. Seeds grow new plants.
sentence.vi: Cây già rồi chết. Hạt lại mọc thành cây mới.
fact.en: Seeds from dry pods can be planted again.
fact.vi: Những hạt trong quả khô có thể đem gieo lại.
> Đã kiểm SK-111 (RHS, Seed Savers Exchange) Để quả đậu khô trên cây, lấy hạt giữ lại để mùa sau gieo. Nguồn (đã mở 26/11): Royal Horticultural Society, "Saving beans for free plants next year", https://www.rhs.org.uk/advice/grow-your-own/features/sowing-holey-beans ("I leave the last few pods on the plants after harvesting and wait for them to dry out in late summer."); Seed Savers Exchange, "How to Grow Beans", https://seedsavers.org/grow-bean ("the pods of most varieties of common beans can be left on the plant to dry fully without fear of losing seeds to shattering."). Ý "gieo lại" ở tựa bài RHS.
> Nối vòng (ý chính ba) bằng việc bé thấy được, không nói thêm về cái chết (chữ "chết" chỉ ở câu chính ô này, SK-053). Lưu ý Quyết định 26: câu q6 ("Seeds just come from the soil.") có ý sửa "Seeds grow inside the fruit of a plant."; `fact` nói hạt lấy từ quả khô, là một bằng chứng thêm cạnh câu chính ô Fruit and seeds, không nói câu sửa. Tester xem có làm câu q6 dễ quá không; nếu có, đổi sang "Old bean stems turn brown and dry." (bảy từ; đỡ câu w1 bài 6). Không trùng câu ví dụ từ `pod` ("A pod holds the bean seeds."). Luật 7: ảnh ruộng đậu khô, không thấy hạt.
image.brief: [ảnh] Một luống cây đậu cuối vụ đã khô, thân và quả khô ngả nâu, gần như không còn lá (ảnh đã chọn: đậu tương, sửa brief 19/11 theo ảnh), chụp ngoài ruộng hay vườn, cùng loài với `explore_flowers` nếu được; không người, không lửa đốt rơm, không máy, không chữ. Ảnh ngang có khoảng trống (khung vuông ô Học, khung 4:3 câu q3; bài 6 câu w1 dùng lại). Hình gốc của cả chủ đề. Từ khoá tìm ảnh (EN): dry bean plants end of season; dried bean plants field; mature dry bean crop
image.alt.en: Dry, brown bean plants
image.alt.vi: Cây đậu khô, ngả nâu
examples.1.en: the stems and pods dry and turn brown
examples.1.vi: thân và quả khô lại, ngả nâu
examples.2.en: big trees grow old very slowly
examples.2.vi: cây to già đi rất chậm
examples.3.en: the seeds start a new life cycle
examples.3.vi: hạt bắt đầu một vòng đời mới
> Câu chính là chỗ có chữ "die" · "chết" của bài: gắn với cây, câu sau nối ngay "hạt lại mọc thành cây mới" (SK-053).
> [CẦN KIỂM] Cây đậu sống một vụ: ra quả rồi khô, chết cuối vụ; cây to sống rất lâu nhưng cũng già đi.
> Ảnh thật là ruộng đậu tương cuối vụ: thân và quả khô màu xám nâu, gần như không còn lá, vài lá còn xanh (tester B1, 19/11). Quyết định B1 (b): giữ ảnh, dấu hiệu "già" của cây đậu là **thân và quả khô lại, ngả nâu**, không nói lá vàng. Đã đổi ở bốn chỗ: ví dụ một ô này ("the leaves turn yellow and dry" · "lá vàng úa, khô dần"), gợi ý và `explanation_correct` câu q3, bài 6 w1; cùng `alt` (bỏ "yellow" · "vàng") và `feedback_true` q3. Không ghi tên loài để khỏi lệch với hoa, quả đậu xanh.

### new_words
id: 45b6345d-b7d7-4dd1-9d56-649bef260574
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: seedling, pod

## Chơi

> **Ghi chú chờ của SK-071 bước 2 (đã làm ở SK-080 ngày 29/11, xem dòng `>` ngay dưới và khối `### arrange`).** *(29/11, nháp AI; PM chốt qua đêm, Duy xem lại.)* Mục tiêu bài là "order a plant's life cycle" và ba ý chính là một vòng (hạt → cây con → hoa → quả có hạt → cây già, hạt mọc lại), đúng kiểu "chu kỳ → `cycle`". Không ép thành giỏ "Seed / Seedling / Fruit": ảnh hạt, cây con, quả của bài đều là thẻ, ô Học không còn ảnh giỏ khác loài; giỏ chặng cũng chỉ là phân loại, mất ý "vòng". **Đề xuất cho bảng lộ trình SK-081 (PM ghi):** `arrange_board/cycle` năm ô trên vòng: hạt đậu xanh (`cay-quanh-em/cay-moc-len-tu-hat` `explore_seeds`), cây đậu con (`tray_seedling` cùng bài), hoa đậu (`explore_flowers`), quả đậu có hạt (`explore_pods`), cây đậu khô (`explore_dry`), mũi tên cuối về hạt; hạt mít, cà chua bổ đôi làm thẻ thừa nếu SK-080 cho kho có thẻ thừa. Bỏ hai món bẫy (bi thuỷ tinh, hòn đá cuội) khi soạn lại; ý "không phải của cây" không là ý chính (câu q6 đã dạy hạt từ quả của cây). Câu q4 (`order_sequence` hạt, cây con, hoa) gần trùng phần đầu vòng: khi soạn SK-080 thì vòng nên có đủ năm ô để khác câu q4.
> SK-080 đợt 1 (content-editor 29/11 chiều, nháp AI): ráp hình `arrange_board` `cycle` "Vòng đời cây đậu", đúng đề xuất ở dòng trên: năm ô theo chiều mũi tên, Hạt đậu (ô mốc, đặt sẵn) → Cây đậu con → Hoa đậu → Quả đậu → Cây đậu già, khô → về Hạt đậu (hạt trong quả khô lại mọc thành cây mới). Bốn thẻ bé đặt (bậc 3 của Explorer: bốn tới năm thẻ; bài 5 trên sáu). Vòng năm ô khác câu q4 (`order_sequence` ba thẻ hạt, cây con, hoa; *E2 29/11 tối: câu q4 nay `true_false`, xem dòng `>` ở q4*). App tự vẽ năm mũi tên, Explorer không nhãn mũi tên.
> Chế độ từng ô một: ô Cây đậu con sáng trước (ngay sau ô mốc). Sai thì thẻ nảy về, app tự đọc `feedback`; sai hai lần thì thẻ đúng sáng. Không nút Xong.
> Bỏ khay cũ (SK-078): hạt mít, cà chua không làm thẻ thừa (Explorer không có thẻ nhiễu); bi thuỷ tinh, đá cuội bỏ. Ảnh gốc `tray_tomato` chuyển sang từ `fruit` (chỗ dùng lại duy nhất; grep 29/11 không bài nào khác trỏ). Ảnh cây đậu con trỏ từ `soil` ở *Cây quanh em* bài 1 (ảnh gốc `tray_seedling` của bài đó chuyển sang từ `soil` cùng lượt này, vì khay bài đó cũng bỏ).
> **Hệ quả cho câu q6** (`seeds_not_from_plants`): gợi ý "Think of a tomato cut in half." trước dựa một phần vào món cà chua ở kệ Chơi; nay dựa vào câu chính *Cây quanh em* bài 5 ô Fruits and seeds và thẻ từ `fruit` (cà chua bổ đôi, app không đọc câu ví dụ từ vựng nhưng bé thấy ảnh ở màn Từ vựng sau Quiz). Bảng Chơi cho thấy hạt nằm trong quả đậu (thẻ Quả đậu, ảnh quả tách đôi) và quả khô lại cho hạt: thêm bằng chứng cho câu q6. Tester xem gợi ý còn đỡ được không.

### arrange
id: 1816d416-fe80-429f-afce-7212533a761a
type: arrange_board
version: 1
layout: cycle
prompt.en: Make the bean plant's life cycle.
prompt.vi: Em ghép vòng đời cây đậu nhé.
fixed: arrange_s1
messages.start.en: The seeds are here. Tap what comes next.
messages.start.vi: Hạt đậu đây rồi. Em chạm vào hình tiếp theo nhé.
messages.done.en: The seeds grow new plants again!
messages.done.vi: Hạt lại mọc thành cây mới!

#### slot arrange_s1
answer: arrange_seeds

#### slot arrange_s2
answer: arrange_seedling

#### slot arrange_s3
answer: arrange_flowers

#### slot arrange_s4
answer: arrange_pods

#### slot arrange_s5
answer: arrange_dry

#### card arrange_seeds
label.en: Bean seeds
label.vi: Hạt đậu
image.brief: Dùng lại hình `explore_seeds` ở bài `cay-quanh-em/cay-moc-len-tu-hat`. Từ khoá tìm ảnh (EN): mung bean seeds
image.alt.en: Small mung beans
image.alt.vi: Đậu xanh nhỏ

#### card arrange_seedling
label.en: Young bean plant
label.vi: Cây đậu con
image.brief: Dùng lại hình `soil` ở bài `cay-quanh-em/cay-moc-len-tu-hat`. Từ khoá tìm ảnh (EN): bean seedling soil
image.alt.en: A young bean plant in the soil
image.alt.vi: Cây đậu con trên đất
feedback.en: Look! It has only a few leaves.
feedback.vi: Em nhìn kìa, cây mới có vài chiếc lá.

#### card arrange_flowers
label.en: Bean flowers
label.vi: Hoa đậu
image.brief: Dùng lại hình `explore_flowers`. Từ khoá tìm ảnh (EN): mung bean flowers
image.alt.en: Small yellow flowers on a bean plant
image.alt.vi: Hoa vàng nhỏ trên cây đậu
feedback.en: Flowers grow on a bigger plant.
feedback.vi: Hoa mọc trên cây đã lớn.

#### card arrange_pods
label.en: Bean pods
label.vi: Quả đậu
image.brief: Dùng lại hình `explore_pods`. Từ khoá tìm ảnh (EN): mung bean pods seeds
image.alt.en: Bean pods with seeds inside
image.alt.vi: Quả đậu có hạt bên trong
feedback.en: Pods grow where the flowers were.
feedback.vi: Quả đậu mọc ở chỗ bông hoa lúc trước.

#### card arrange_dry
label.en: Old, dry plants
label.vi: Cây đậu già, khô
image.brief: Dùng lại hình `explore_dry`. Từ khoá tìm ảnh (EN): dry bean plants end of season
image.alt.en: Dry, brown bean plants
image.alt.vi: Cây đậu khô, ngả nâu
feedback.en: Look! These old plants are dry and brown.
feedback.vi: Em nhìn kìa, cây già đã khô và ngả nâu.
> Explorer không đọc chữ: thẻ chỉ có ảnh, `label` là tên app đọc sau khi chạm. `feedback` tả điều nhìn thấy hay điều đã học ở ô Học (`fact` ô Flowers: quả mọc ở chỗ hoa), không nói ô nào; dài nhất tám từ. `prompt` sáu từ, `start` hai câu bốn và bốn từ, `done` sáu từ. Năm thẻ (bốn bé đặt) vừa kho Explorer hai hàng (designer: năm thẻ là 3 + 2, ô 100). Chữ mới **cần clip** EN và VI: `prompt`, `start`, `done`, nhãn "Bean seeds", "Bean flowers", "Old, dry plants", bốn `feedback` (nhãn "Young bean plant", "Bean pods" đã có clip ở khay cũ, khoá khác thì sinh lại).
> Chữ "die" · "chết" không có ở bảng (chỉ ở ô Grow old, SK-053).

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format (từ E2 29/11 tối): `single_choice` (q1, q5; ba lựa chọn), `true_false` (q2 Đúng, q3 Sai, q4 Đúng, q6 Sai). Câu q4 `order_sequence` cũ bỏ vì nằm trọn trong bảng ráp.
> Hình câu `single_choice` là hàng rào tre trung tính. Câu nào cũng tự đủ nghĩa khi chỉ nghe.

### q1
id: 3783cc30-980f-4456-b8b5-71017b412122
format: single_choice
version: 1
dok: 1
> dựa trên ô Seed to seedling (câu chính "A seed grows into a young plant.", hình cây đậu con); hạt đậu và quả đậu là hình ô Fruit and seeds, bài Cây quanh em bài 1
prompt.en: Which one is a seedling?
prompt.vi: Cái nào là cây con?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for small green leaves.
hint.vi: Em tìm cây có lá non xanh nhé.
explanation_correct.en: Yes! A seedling is a young plant.
explanation_correct.vi: Đúng rồi! Cây con là cây mới mọc.
explanation_wrong.en: The answer is the young bean plant.
explanation_wrong.vi: Đáp án là cây đậu con.
> DOK 1: nhớ lại từ `seedling` và ô Seed to seedling. Ba hình là ba chặng của cây đậu, khác nhau rõ bằng mắt (hạt tròn, cây có lá, quả dài).

#### option q1_beans
correct: false
feedback.en: These are seeds. They have not sprouted.
feedback.vi: Đây là hạt đậu, chưa nảy mầm.
label.en: mung beans
label.vi: hạt đậu xanh
image.brief: Dùng lại hình `explore_seeds` ở bài `cay-quanh-em/cay-moc-len-tu-hat`. Từ khoá tìm ảnh (EN): mung bean seeds
image.alt.en: Small mung beans
image.alt.vi: Đậu xanh nhỏ

#### option q1_seedling
correct: true
label.en: young bean plant
label.vi: cây đậu con
image.brief: Dùng lại hình `soil` ở bài `cay-quanh-em/cay-moc-len-tu-hat`. Từ khoá tìm ảnh (EN): bean seedling soil
image.alt.en: A young bean plant in the soil
image.alt.vi: Mầm đậu non mọc trên đất

#### option q1_pods
correct: false
feedback.en: Bean pods hold the seeds.
feedback.vi: Quả đậu chứa hạt bên trong.
label.en: bean pods
label.vi: quả đậu
image.brief: Dùng lại hình `explore_pods`. Từ khoá tìm ảnh (EN): mung bean pods seeds
image.alt.en: Bean pods with seeds inside
image.alt.vi: Quả đậu có hạt bên trong

### q2
id: c85d088d-3181-454e-88c4-d72f0c150bea
format: single_choice
version: 2
dok: 1
> dựa trên ô Flowers (câu chính "The bean plant grows flowers.") và ô Fruit and seeds
prompt.en: What turns into a bean pod?
prompt.vi: Cái gì biến thành quả đậu?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of what grows before the pod.
hint.vi: Em nghĩ xem trước quả đậu là gì nhé.
explanation_correct.en: Yes! The pod grows where the flower was.
explanation_correct.vi: Đúng rồi! Quả đậu mọc ở đúng chỗ bông hoa.
explanation_wrong.en: The answer is the flower. Pods grow there.
explanation_wrong.vi: Đáp án là bông hoa. Quả đậu mọc ở chỗ hoa.
> DOK 1: nhớ lại ô Flowers, ô Fruit and seeds.

#### option q2_leaves
correct: false
feedback.en: Leaves catch light for the plant.
feedback.vi: Lá đón ánh sáng cho cây.
label.en: green leaves
label.vi: lá xanh
image.brief: Dùng lại hình `q1_green` ở bài `sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song`. Từ khoá tìm ảnh (EN): green leaves branch
image.alt.en: A leafy branch
image.alt.vi: Cành cây nhiều lá

#### option q2_flowers
correct: true
label.en: flowers
label.vi: bông hoa
image.brief: Dùng lại hình `q5_flowers`. Từ khoá tìm ảnh (EN): bean flower
image.alt.en: Small yellow petals
image.alt.vi: Những cánh nhỏ màu vàng

#### option q2_stems
correct: false
feedback.en: Dry stems have stopped growing.
feedback.vi: Thân khô thì không lớn nữa.
label.en: dry stems
label.vi: thân cây khô
image.brief: Dùng lại hình `q5_stems`. Từ khoá tìm ảnh (EN): dry bean stems
image.alt.en: Brown, dry stalks
image.alt.vi: Những cọng nâu và khô

### q3
id: 494c7c2e-3cfb-46be-b17d-57d2d43e29ab
format: single_choice
version: 2
dok: 1
> dựa trên ô Seedling (câu chính "A seed grows into a young plant.")
> SK-193 (22/12): tester vòng 1: câu cũ có chữ phủ định.
prompt.en: Which one was once a seed?
prompt.vi: Cái nào ngày xưa là một cái hạt?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of what grows in soil.
hint.vi: Em nghĩ xem cái gì mọc lên từ đất nhé.
explanation_correct.en: Yes! This tall tree grew from a seed.
explanation_correct.vi: Đúng rồi! Cây cao này mọc lên từ hạt.
explanation_wrong.en: The answer is the tree. It grew from a seed.
explanation_wrong.vi: Đáp án là cái cây. Cây mọc lên từ hạt.

#### option q3_chick
correct: false
feedback.en: A chick hatches from an egg.
feedback.vi: Gà con nở ra từ quả trứng.
label.en: chick
label.vi: gà con
image.brief: [ảnh] Gà con lông vàng. Từ khoá tìm ảnh (EN): yellow chick
image.alt.en: A small yellow bird
image.alt.vi: Con chim nhỏ màu vàng

#### option q3_tree
correct: true
label.en: big tree
label.vi: cây to
image.brief: [ảnh] Cây to giữa đồng cỏ, trời xanh. Từ khoá tìm ảnh (EN): tree field
image.alt.en: Tall and leafy under a blue sky
image.alt.vi: Tán lá cao dưới trời xanh

#### option q3_kitten
correct: false
feedback.en: A kitten grows inside its mum.
feedback.vi: Mèo con lớn lên trong bụng mẹ.
label.en: kitten
label.vi: mèo con
image.brief: Dùng lại hình `q2_kitten` ở bài `lon-len/muon-lon-len-con-vat-can-gi`. Từ khoá tìm ảnh (EN): kitten looking up
image.alt.en: A small grey animal looking up
image.alt.vi: Con vật nhỏ màu xám đang ngước nhìn

### q4
id: b66480ca-5bcb-40a3-b3f9-b3485182a416
format: true_false
version: 1
dok: 2
> dựa trên ô Seed to seedling (hình cây đậu con chưa có hoa, `fact` "A bean seedling grows taller every day.") và ô Flowers (hình cây đã có hoa)
> version giữ 1 (SK-163): chỉ đổi lời hint (bỏ "?").
prompt.en: A bean plant grows big before it flowers.
prompt.vi: Cây đậu lớn lên rồi mới ra hoa.
image.brief: Dùng lại hình `soil` ở bài `cay-quanh-em/cay-moc-len-tu-hat`. Từ khoá tìm ảnh (EN): bean seedling soil
image.alt.en: A young bean plant in the soil
image.alt.vi: Cây đậu con trên đất
answer: true
hint.en: Look for flowers on this young plant.
hint.vi: Em nhìn cây đậu con này. Đã có hoa chưa?
explanation_correct.en: Yes! A seedling grows bigger, then it flowers.
explanation_correct.vi: Đúng rồi! Cây con lớn dần, rồi mới ra hoa.
explanation_wrong.en: This is true. The plant grows big, then flowers.
explanation_wrong.vi: Câu này đúng. Cây lớn lên rồi mới ra hoa.
feedback_false.en: This young plant has leaves, but no flowers.
feedback_false.vi: Cây đậu con này mới có lá, chưa có hoa.
> **E2 29/11 tối (PM chốt sau E1 mục 8; tester SK-071 E1e mục 6):** câu cũ `order_sequence` "Start with the bean seeds. Put them in order." (hạt → cây con → cây ra hoa) nằm trọn trong vòng năm ô của bảng ráp ngay trước, nên đổi sang `true_false` cùng vai (ô q4, DOK 2, ý 5.1 nối 5.2: thứ tự cây con → cây ra hoa). Câu khẳng định, đáp án Đúng. Câu thay, giữ `id` cũ của ô (gắn lại 29/11 đêm), cần `tts` `prompt`, `hint`, giải thích, `feedback_false`. Ba khoá thẻ cũ `q4_seeds`, `q4_seedling`, `q4_flowers` bỏ (đều "Dùng lại hình"; grep 29/11 tối: không chỗ nào trỏ ba khoá này của bài này; `lon-len/_topic.md` bảng thứ tự `order_sequence` có nhắc, đã sửa).
> DOK 2: suy từ bảng ráp (ô Cây đậu con trước ô Hoa đậu) và ảnh cây đậu con (chỉ có lá) rằng cây phải lớn rồi mới ra hoa. Mọi câu EN tối đa tám từ.

### q5
id: 203fbe43-bbd4-4f49-9faf-8e44d6863dcb
format: single_choice
version: 1
dok: 2
> dựa trên ô Grow old (câu chính "Seeds grow new plants.") và ô Fruit and seeds (hình quả đậu có hạt); bảng ráp vòng cây đậu vừa chơi (`done` "The seeds grow new plants again!")
prompt.en: Old bean plants dry up. What makes new plants?
prompt.vi: Cây đậu già khô đi. Cái gì mọc thành cây mới?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think where the life cycle starts again.
hint.vi: Em nghĩ xem vòng đời bắt đầu lại từ đâu nhé.
explanation_correct.en: Yes! Seeds from the pods grow new plants.
explanation_correct.vi: Đúng rồi! Hạt trong quả đậu mọc thành cây mới.
explanation_wrong.en: The answer is the seeds. They grow new plants.
explanation_wrong.vi: Đáp án là hạt. Hạt mọc thành cây mới.
> **E2 29/11 tối (SK-082 danh sách Quiz Explorer, #8 5·q5):** câu cũ "Which one has a seed inside?" (ý 5.2) thay bằng câu hỏi ý chính ba (5.3, trước chỉ có câu DOK 1 q3). `## Lộ trình` ghi câu 5 là `single_choice`: câu mới **giữ SC**, không đổi khoá format; ô DOK 2 còn lại là q4 (vừa đổi sang TF ý 5.1, 5.2) và q6 (misconception). Câu thay, giữ `id` cũ của ô (gắn lại 29/11 đêm), cần `tts` `prompt`, `hint`, giải thích, nhãn và `feedback` ba lựa chọn.
> DOK 2: nối chặng cuối (cây già khô) với chặng đầu (hạt) như mũi tên cuối của bảng ráp; không chữ "die" (chỉ ở ô Grow old). Không đặt "soil" · "đất" làm lựa chọn (là câu q6 `seeds_not_from_plants`). Đáp án đúng vẫn ở chỗ hai trong file. Ý 5.2 (quả có hạt) vẫn có ở câu q2, ô Học và thẻ Quả đậu.

#### option q5_flowers
correct: false
feedback.en: Flowers turn into pods first.
feedback.vi: Hoa phải thành quả đậu trước đã.
label.en: bean flowers
label.vi: hoa đậu
image.brief: Dùng lại hình `explore_flowers`. Từ khoá tìm ảnh (EN): mung bean flowers
image.alt.en: Small yellow flowers on a bean plant
image.alt.vi: Hoa vàng nhỏ trên cây đậu

#### option q5_seeds
correct: true
label.en: seeds in the pods
label.vi: hạt trong quả đậu
image.brief: Dùng lại hình `explore_pods`. Từ khoá tìm ảnh (EN): mung bean pods seeds
image.alt.en: Bean pods with seeds inside
image.alt.vi: Quả đậu có hạt bên trong

#### option q5_stems
correct: false
feedback.en: Dry stems stay dry and brown.
feedback.vi: Thân khô cứ khô và nâu như vậy.
label.en: dry stems
label.vi: thân cây khô
image.brief: Dùng lại hình `explore_dry`. Từ khoá tìm ảnh (EN): dry bean plants end of season
image.alt.en: Dry, brown bean plants
image.alt.vi: Cây đậu khô, ngả nâu
> [CẦN KIỂM] Cây đậu (cây một vụ) khô hẳn cuối vụ, không mọc lại từ thân khô; cây mới mọc từ hạt.

### q6
id: 892fc3b6-5c29-4b1b-a303-6ce24824fc5f
format: true_false
version: 2
dok: 2
misconception: seeds_not_from_plants
> dựa trên ô Fruit and seeds (câu chính "A bean pod has seeds inside.", hình quả đậu tách đôi thấy hạt) và bảng ráp vòng (thẻ Quả đậu)
> version giữ 1 (SK-163): chỉ đổi lời hint (bỏ "tomato": ảnh ô không có cà chua, cà chua chỉ ở màn Từ vựng sau Quiz).
prompt.en: The soil makes bean seeds.
prompt.vi: Hạt đậu do đất làm ra.
image.brief: Dùng lại hình `explore_seeds` ở bài `cay-quanh-em/cay-moc-len-tu-hat`. Từ khoá tìm ảnh (EN): mung bean seeds
image.alt.en: Small mung beans
image.alt.vi: Đậu xanh nhỏ
answer: false
hint.en: Think of what is inside a pod.
hint.vi: Em nghĩ xem trong quả đậu có gì nhé.
explanation_correct.en: Seeds grow inside the pods of a plant.
explanation_correct.vi: Hạt lớn lên trong quả đậu của cây.
explanation_wrong.en: This is false. Seeds come from plants.
explanation_wrong.vi: Câu này sai. Hạt do cây làm ra.
feedback_true.en: Bean seeds grow inside a bean pod.
feedback_true.vi: Hạt đậu nằm trong quả đậu.
> Câu misconception (`seeds_not_from_plants`), DOK 2: bé nghĩ "hạt tự có trong đất, mình nhặt hay mua về" sẽ chạm Đúng. Bé áp ô Fruit and seeds và món cà chua ở kệ Chơi để bác.
> Câu `statement` của key ("Seeds do not come from plants.") có chữ "not"; câu hỏi viết khẳng định (luật Explorer số năm). Không dùng "made in a factory" (đã là câu q6 của *Cây quanh em* bài 5).
> Hình là hạt đậu (vật bé phải nghĩ tới), không phải quả đậu; không tự làm bằng chứng. `explanation_correct` là đúng câu `correction` ở `_topic.md`.

## Từ vựng

### seedling
id: 6a067b12-c737-428d-a4a1-3e71b604db68
tier: core
term.en: seedling
term.vi: cây con
example.en: A seedling grows into a big plant.
example.vi: Cây con lớn lên thành cây to.
image.brief: Dùng lại hình `soil` ở bài `cay-quanh-em/cay-moc-len-tu-hat`. Từ khoá tìm ảnh (EN): bean seedling soil
image.alt.en: A young bean plant in the soil
image.alt.vi: Cây đậu con trên đất
> *Cây quanh em* chỉ dùng "seedling" ở `brief` và gọi "young plant" · "cây non" trong chữ bé nghe. Bài này đưa "seedling" thành từ mới theo gợi ý SK-053; ô Học vẫn nói "young plant" ở ý chính một, rồi nối sang từ "seedling".

### pod
id: effb292e-24b1-4120-bea3-2d8bf199deee
tier: core
term.en: pod
term.vi: quả đậu
example.en: A pod holds the bean seeds.
example.vi: Quả đậu chứa những hạt đậu.
image.brief: Dùng lại hình `explore_pods`. Từ khoá tìm ảnh (EN): mung bean pods seeds
image.alt.en: Bean pods with seeds inside
image.alt.vi: Quả đậu có hạt bên trong

### bean
id: c90ff141-f76e-4782-b6a1-91e434e5512e
tier: extra
term.en: bean
term.vi: hạt đậu
example.en: A bean seed grows into a bean plant.
example.vi: Hạt đậu mọc thành cây đậu.
image.brief: Dùng lại hình `explore_seeds` ở bài `cay-quanh-em/cay-moc-len-tu-hat`. Từ khoá tìm ảnh (EN): mung bean seeds
image.alt.en: Small mung beans
image.alt.vi: Đậu xanh nhỏ

### fruit
id: 1d83942d-967c-4420-9947-3d70393033c9
tier: extra
term.en: fruit
term.vi: quả
example.en: Seeds grow inside the fruit.
example.vi: Hạt nằm bên trong quả.
image.brief: [ảnh] Một quả cà chua đỏ bổ đôi trên thớt gỗ hay nền trơn, thấy rõ hạt bên trong; không dao, không tay, không tem, không chữ. Ảnh vuông hoặc ngang có khoảng trống (thẻ từ 2:1). Ảnh gốc ở từ này từ 29/11 (trước là món kệ `tray_tomato`, khay bỏ ở SK-080). Từ khoá tìm ảnh (EN): tomato cut in half seeds; halved tomato; tomato cross section
image.alt.en: A tomato cut in half
image.alt.vi: Quả cà chua bổ đôi
> Trùng có chủ ý: `fruit` là từ `core` ở *Cây quanh em* bài 5 (bộ phận ta ăn); ở đây `extra`, nghĩa "quả chứa hạt" của vòng đời, hình khác (cà chua bổ đôi).

## Thưởng

### bean_card
id: 0048b249-28e7-4f6f-a159-f4800ce4c88a
set: life_cycles
rarity: common
name.en: Mung bean plant
name.vi: Cây đậu xanh
tag.en: From seeds to seeds
tag.vi: Từ hạt lại ra hạt
fact.en: One bean plant can make many pods.
fact.vi: Một cây đậu ra được rất nhiều quả.
image.brief: Dùng lại hình `explore_pods`. Từ khoá tìm ảnh (EN): mung bean pods seeds
image.alt.en: Bean pods with seeds inside
image.alt.vi: Quả đậu có hạt bên trong
> Bộ `set: life_cycles` (SK-053 quyết định 9: bộ chung cho cả con vật và cây). Khác thẻ `bean_sprout_card` (giá đỗ, bộ `plants`, *Cây quanh em* bài 2).
> [CẦN KIỂM] Một cây đậu xanh ra nhiều quả; tên thẻ "Mung bean plant" phải khớp loài trong ảnh `explore_pods` (đổi tên nếu designer chọn loài đậu khác).

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q2, q3, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** toàn ảnh chụp thật. Không hình tự vẽ, không hình ghép.
- **Ảnh mới, hình gốc của cả chủ đề (giữ đúng key, `alt`, truy vấn đầu ở `_topic.md`):** quả đậu có hạt (`explore_pods`), cây đậu khô cuối vụ (`explore_dry`; bài 6 w1 dùng lại).
- **Ảnh mới chỉ dùng ở bài này:** cây đậu ra hoa (`explore_flowers`), quả cà chua bổ đôi (`fruit`; trước 29/11 là `tray_tomato`, designer đổi khoá mục ảnh `tray.tray_tomato` thành `vocab.fruit`).
- **Chơi `arrange_board` (SK-080, 29/11):** năm thẻ ảnh chụp crop vuông 1:1 (khung `arrange_card`), chủ thể giữa khung: hạt đậu xanh (ô mốc), cây đậu con, hoa đậu, quả đậu, cây đậu khô. Không ảnh mới, không nền. Ảnh `explore_jackfruit_seeds`, `explore_plants`, `tray_marble`, `w1_stone` không còn dùng ở Chơi bài này.
- **Chuỗi cây đậu nhất quán (SK-053):** hoa, quả, cây khô cùng một loài đậu, tốt nhất đậu xanh *Vigna radiata* như hạt `explore_seeds` và cây con `tray_seedling` của *Cây quanh em* bài 1. Chọn loài khác (đậu đũa, đậu cô ve) thì ghi loài ở `note` và báo content-editor để đổi tên thẻ thưởng, từ "mung beans" ở thẻ q4. Ảnh đã chọn 19/11: hoa, quả đậu xanh; cây khô `explore_dry` là đậu tương. Chữ gắn với ảnh cây khô nói "cây đậu" chung; tên thẻ "Cây đậu xanh" giữ vì thẻ dùng ảnh quả đậu xanh.
- **Ảnh dùng lại:** *Cây quanh em* bài 1 `soil` (ảnh cây đậu con, trước 29/11 khoá `tray_seedling`: ô Học, thẻ Chơi, q1, q4, từ `seedling`), `explore_seeds` (thẻ Chơi ô mốc, q1, q4, q6, từ `bean`), bài 4 `tray_bud` (w1), bài 5 `explore_eat_roots`, `explore_eat_leaves` (q5); *Cơ thể của em* bài 6 `tray_green_mango` (q5); *Sinh vật sống ở đâu?* bài 1 `explore_plants` (món Chơi), bài 3 `tray_marble` (món Chơi); bài 4 chủ đề này `q4_butterfly` (w2); *Chuỗi thức ăn* bài 2 `explore_plant_food` (w2); *Gọi tên và nhóm động vật* bài 1 `w1` (hàng rào tre); Discoverer *Hô hấp* `w1_stone` (món Chơi).
- **Không có:** chuối, dứa; ong, phấn hoa; dao, tay người; tem, túi có chữ; lửa đốt rơm.
- **Ảnh khó:** quả đậu tách đôi thấy hạt; cây đậu khô trông "già" mà không cháy, không bị nhổ.
- **Màu:** Học: hạt thành cây con `nau_dat`, ra hoa `vang_hoe`, quả và hạt `gi_dong`, già đi `cham`. Chơi: bảng `arrange_board` không dùng màu nhóm.

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (seedling, pod). Chơi (SK-080, 29/11) `arrange_board` (`arrange`), `layout: cycle`, năm ô, `fixed: arrange_s1` (hạt đậu), bốn thẻ bé đặt, không nhãn mũi tên; Explorer `one_slot_at_a_time`; `thinking_tool: feedback_loop` ở frontmatter. Khởi động `true_false` (w1 Đúng), `single_choice` hai lựa chọn (w2). Quiz `single_choice` (q1, q5; ba lựa chọn), `true_false` (q2 Đúng, q3 Sai, q6 Sai), `order_sequence` (q4). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`seeds_not_from_plants`). Không có `labels` ở câu `true_false`.
- **`order_sequence` q4:** *(bỏ E2 29/11 tối; q4 nay `true_false` Đúng "A bean plant grows big before it flowers.", giữ `id` cũ; q5 nay hỏi ý 5.3, lựa chọn `q5_flowers`, `q5_seeds` ✓, `q5_stems`.)* Thứ tự cũ `q4_seeds`, `q4_seedling`, `q4_flowers`.
- **Màn Chơi, ví dụ để kiểm (SK-080, từng ô một):** ô Hạt đậu hiện sẵn có ghim; ô Cây đậu con sáng; chạm Quả đậu → nảy về, đọc "Pods grow where the flowers were."; chạm Cây đậu con → vào ô, ô Hoa đậu sáng; chạm Hoa đậu, Quả đậu, Cây đậu già, khô lần lượt → đọc `done`, mũi tên sang Quiz. Kho năm thẻ (một thẻ là ô mốc, hiện trên bảng), bốn thẻ trong kho.
- **Khởi động trỏ:** w1 → `cay-quanh-em/cay-co-hoa-re-than-la-hoa` (đã có id), w2 → `lon-len/con-vat-doi-hinh-dang` (chạy `ids` bài 4 trước).
- **Thưởng:** `set: life_cycles`.
- **Từ EN có thể ngoài Starters/Movers:** seedling, pod, bean, sprouts, chrysalis, butterfly, caterpillar, cabbage, pumpkin vine, carrot, water spinach, mango, marbles, pebble.
