---
id: 4f4c988f-f94e-4cd2-af00-edbcdeea6461
topic: cay-quanh-em
slug: hoa-nhieu-mau-nhieu-hinh
order: 7
stage: review
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: feedback_loop
---

## Tiêu đề
en: Flowers of many colours
vi: Hoa nhiều màu, nhiều hình
> Giữ đúng tên ở `content/syllabus.json` (key `identifying-plants-and-their-basic-parts`, bài số bảy). Chính tả Anh "colours".

## Mục tiêu
en: I can compare flowers by colour and shape.
vi: Em so sánh được hoa theo màu và hình.
> Trạng thái: **nháp do AI soạn, chưa duyệt.** Soi Explorer lô E3 (SK-163, content-editor W, 11/12): viết lại chữ (w3 bump vì ô `recall_from` đã đổi ở E2; bỏ `bloom`, `moss`; bỏ số ở `fact` ô Petals; K13 q4). Ticket gốc SK-051 (18/11/2026). Mọi dòng `id:` để trống; chạy `ids` sau bài 6 (Khởi động trỏ bài 6 và bài 3).
> Sườn: Oak Y1 L6 `common-flowering-plants` (`docs/oak/identifying-plants-and-their-basic-parts.md`). Hoa của sườn (anh túc, lưu ly, cúc) thay bằng sen, hướng dương, hoa giấy, hoa mai, hoa phượng. Không app nhận diện cây (sườn có): gọi tên hoa bằng chọn hình.
> Bài `review`: Khởi động ôn trộn bài 6, bài 3 và *Thời tiết và các mùa* (mốc khoảng một tháng). (SK-164: q5 nay là câu hình nhiều màu, ô Colours; không còn câu nối bài 4.)
> Ví dụ cây không có hoa chỉ là dương xỉ, rêu; không cỏ, lúa, xoài. Chỉ nói "hoa giấy", không "cánh hoa giấy" (phần màu là lá bắc). (SK-164: lời dặn ngắm hoa, không hái đã bỏ khỏi bài.)
> Sửa `all_plants_have_flowers` ở ý chính một, ô No flowers và câu q6 (gắn key). *(Lịch sử: phần Chơi từng có nhóm `limit`, rồi giỏ "No flowers", rồi giỏ Hoa · Quả · Hạt; từ SK-165 Chơi là ráp hình `cycle` vòng đời cây xoài, không còn giỏ.)*
> SK-165 (11/12): Chơi đổi từ giỏ sang `arrange_board/cycle` (xem mục Chơi). Không câu Quiz nào dựa vào Chơi (K10 đạt): q1 dựa ô Shapes, Colours; q2 ô Shapes; q3 ô Petals; q4 ô Petals; q5 ô Colours; q6 ô No flowers. Ý chính, Khởi động, Học không đổi.

## Ý chính
1.en: Some plants have flowers. Some do not.
1.vi: Có cây có hoa, có cây không có hoa.
2.en: Flowers come in many colours and shapes.
2.vi: Hoa có nhiều màu, nhiều hình.
3.en: Petals are big and soft.
3.vi: Cánh hoa to và mềm.
> SK-164 (R vòng 1, 11/12, phiên chính chốt phương án 1; R vòng 2: "bright" đổi "big" vì "bright" chưa được nói ở ô Học nào, tester K9): ý 3 cũ "Look at flowers, but do not pick them." là lời dặn, không thấy được trong hình (G1) và chỉ ghép ô Petals bằng tay. Ý 3 mới là điều thấy ở ảnh sen hồng: cánh hoa to, mềm. 5 từ, không phủ định, chung `petals`, `big`, `soft` với câu chính ô Petals "A lotus has big, soft pink petals." (cả ba chữ bé đã nghe) nên máy ghép ô Petals. K8 ≤ 8 từ; 0 thuật ngữ mới (`petal` đã là tên thấy được ở ô Petals). Lời dặn ngắm hoa, không hái bỏ khỏi bài (không câu Quiz nào còn dựa).
> Lịch sử, K1–K16 (SK-163, 11/12; ý 3, q3, q5 đã đổi ở SK-164, đọc theo ghi chú SK-164): K1 Đạt (ô đầu bông sen); K2 Đạt; K3 sửa (bỏ `moss`, không có hình); K4 Đạt; K5 Đạt (khuôn song song: cánh, hình, màu, cây không hoa); K6 sửa ô Petals (16 thành 15 từ); K7 Đạt; K8–K9 Đạt (ý 3 ghép `fact` ô Colours); K10 sửa w3, thêm dòng `>`; q5 miễn `> K10:` (câu ôn nối bài 4); K11 Đạt; K12 Đạt; K13 sửa q4; K14 ≤ 2 (bỏ `bloom`, `moss`; `petal`, `fern` là tên thấy được); K15 Đạt; K16 sửa (bỏ "three days" ở `fact`). G5: sen, hoa giấy, phượng đứng cạnh hướng dương, dương xỉ.
> version: w3 bump 1 thành 2 (đổi điều được hỏi: hoa sen thành hoa phượng, theo ô `recall_from` còn lại ở E2). Các câu khác `> version giữ 1 (SK-163): chỉ đổi lời` (câu chính ô No flowers, `fact` ô Petals, giải thích q4, q6; từ vựng `bloom` thành `sunflower`).
> Lịch sử, K4 (SK-163 vòng 2; ý 3 cũ, đã thay ở SK-164): ý 1 nay chung hai gốc từ (`plant`, `flower`) với câu chính ô No flowers ("Ferns are plants with no flowers.") nên ghép ô đó. Ý 3 là lời dặn ứng xử, không có ô nào tả điều đó bằng chữ trùng; app lấy ô Petals cho ý 3 (0 từ chung, ô còn lại; ô Colours thuộc ý 2; khớp bảng `KeyPointPicturesTests` [4,3,1]). Miễn K4 cho ý 3.
> Lịch sử (SK-163 vòng 3, đã bỏ ở SK-164): ghép tay ý 3 cũ → ô Petals, pm nhận cảnh báo `key_point_picture`. Nay ý 3 mới chung từ với ô Petals nên máy tự ghép (`[4,3,1]` giữ).
> Vòng 2: câu chính ô No flowers thêm "plants" (6 từ, ô 13 từ). (q5 cũ, lịch sử: đã dựng lại ở SK-164.) Chỉ đổi lời: `> version giữ 1 (SK-163)`.
> Lịch sử: ý ba cũ đổi từ "We look at flowers, we do not pick them." (SK-051); bỏ ở SK-164.
> Thứ tự ô Học đi từ cụ thể (cánh hoa sen, hình hoa hướng dương, màu hoa giấy) tới ý phân loại (cây không có hoa).

## Khởi động

> Ba câu, ôn trộn: w1 bài 6 (bài trước, lá phượng li ti), w2 bài 3 (cách bốn bài, rễ ở dưới đất), w3 *Thời tiết và các mùa* bài 2 (mốc khoảng một tháng; ô Summer của bài đó chỉ còn hoa phượng đỏ, SK-163).

### w1
id: eeb444bd-b506-4480-98ca-b3d070cb72ea
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-quanh-em/la-cay-nhieu-hinh-nhieu-co
> ôn bài cay-quanh-em/la-cay-nhieu-hinh-nhieu-co, ô Tiny leaves (câu chính "Flame tree leaves are made of tiny leaves."; hình lá phượng)
prompt.en: Which leaf has lots of tiny leaves?
prompt.vi: Lá nào gồm rất nhiều lá li ti?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look closely at each leaf.
hint.vi: Em nhìn kỹ từng chiếc lá nhé.
explanation_correct.en: Yes! Flame tree leaves look like feathers.
explanation_correct.vi: Đúng rồi! Lá phượng trông như lông chim.
explanation_wrong.en: The answer is the flame tree leaf. It has tiny leaves.
explanation_wrong.vi: Đáp án là lá phượng. Lá phượng có nhiều lá li ti.

#### option w1_banana
correct: false
feedback.en: A banana leaf is one long leaf.
feedback.vi: Lá chuối là một chiếc lá dài.
label.en: banana leaf
label.vi: lá chuối
image.brief: Dùng lại hình `explore_banana_leaf` ở bài `cay-quanh-em/la-cay-nhieu-hinh-nhieu-co`. Từ khoá tìm ảnh (EN): banana leaf
image.alt.en: A big, long banana leaf
image.alt.vi: Tàu lá chuối to và dài

#### option w1_flame
correct: true
label.en: flame tree leaf
label.vi: lá phượng
image.brief: Dùng lại hình `explore_flame_leaf` ở bài `cay-quanh-em/la-cay-nhieu-hinh-nhieu-co`. Từ khoá tìm ảnh (EN): Delonix regia leaves
image.alt.en: Soft green parts like bird feathers
image.alt.vi: Những phần xanh mềm như lông chim
> `alt` riêng ở chỗ này (`alt` gốc "A leaf made of tiny leaves" có chữ của câu hỏi). Ảnh, key, `brief` giữ như hình gốc.

### w2
id: 36938ee2-9999-493f-bec6-123723626bde
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-quanh-em/cay-to-re-than-canh-la
> ôn bài cay-quanh-em/cay-to-re-than-canh-la, ô Roots (câu chính "Roots hide under the ground."; hình rễ ở gốc cây)
prompt.en: Roots grow at the top of a tree.
prompt.vi: Rễ mọc ở ngọn cây.
image.brief: Dùng lại hình `explore_roots` ở bài `cay-quanh-em/cay-to-re-than-canh-la`. Từ khoá tìm ảnh (EN): tree roots exposed
image.alt.en: Big roots at the bottom of a tree
image.alt.vi: Rễ to ở gốc cây
answer: false
hint.en: Look at the bottom of this tree.
hint.vi: Em nhìn phía dưới gốc cây nhé.
explanation_correct.en: Roots grow under the ground.
explanation_correct.vi: Rễ cây nằm dưới đất.
explanation_wrong.en: This is false. Roots are under the ground.
explanation_wrong.vi: Câu này sai. Rễ nằm dưới đất.
feedback_true.en: Leaves grow up high, not roots.
feedback_true.vi: Lá mới mọc ở trên cao, không phải rễ.
> Câu mới, khác câu q1 "Which part is under the ground?" bài 3.

### w3
id: ea462aff-0c7e-4107-80a3-8bc5837d5cf4
format: true_false
version: 2
dok: 1
recall_from.kind: lesson
recall_from.lesson: thoi-tiet-va-cac-mua/mua-xuan-va-mua-he
> ôn bài thoi-tiet-va-cac-mua/mua-xuan-va-mua-he, ô Summer (câu chính "Flame trees have red flowers in hot summer."; hình hoa phượng đỏ `explore_summer`)
prompt.en: Flame trees have red flowers in summer.
prompt.vi: Cây phượng có hoa đỏ vào mùa hè.
image.brief: Dùng lại hình `explore_summer` ở bài `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he` (SK-163: trước dùng `w1_lotus`; designer đổi `same_as`). Từ khoá tìm ảnh (EN): Delonix regia flowers
image.alt.en: A tree with red flowers
image.alt.vi: Cây có hoa đỏ
answer: true
hint.en: Think of hot, sunny days.
hint.vi: Em nghĩ tới những ngày nắng nóng nhé.
explanation_correct.en: Red flowers open on hot days.
explanation_correct.vi: Hoa đỏ nở vào những ngày nóng.
explanation_wrong.en: This is true. Flame trees have red flowers in summer.
explanation_wrong.vi: Câu này đúng. Cây phượng có hoa đỏ vào mùa hè.
feedback_false.en: Look at the red flowers on this tree.
feedback_false.vi: Em nhìn những bông hoa đỏ trên cây này.
> SK-163 (11/12, bump 1 thành 2): câu cũ hỏi "Lotus flowers bloom in summer." (Đúng) nhưng E2 (SK-162) bỏ hoa sen và `bloom` khỏi ô Summer của `mua-xuan-va-mua-he`; ô đó nay chỉ còn hoa phượng. Câu mới hỏi lại đúng điều ô còn dạy; không dùng `bloom`. Hoa sen vẫn ở ô Petals, giỏ Chơi và q4 của bài này.
> (Ghi chú cũ trước SK-163, về câu hoa sen:) Mốc ôn khoảng một tháng (`_topic.md` mục Khởi động). Ở bài nguồn hoa sen là món nhóm Hoa của kệ Chơi, không là câu hỏi; câu này mới. SK-070 lô 2 (26/11): ý "sen nở mùa hè" trước chỉ ở ví dụ ba ô Summer bài nguồn; nay ở `fact` ô đó ("Lotus flowers open in summer, too.", chốt nguồn 26/11).
> [CẦN KIỂM] Hoa sen nở vào mùa hè (đã ghi ở *Thời tiết và các mùa* mục Đúng khoa học).

## Học

> Câu hỏi trục: Hoa khác nhau thế nào, và cây nào không có hoa? (ô cuối "No flowers" cùng các ô cánh, hình, màu trả lời)
> Bốn ô: cánh hoa (sen), hình hoa (hướng dương), màu hoa (hoa giấy), cây không có hoa (dương xỉ, rêu). (SK-164: ô Colours không còn lời dặn ngắm, không hái; `fact` nói hoa giấy mọc thành chùm lớn, thấy trong ảnh.)
> Ô Shapes không nói hạt hướng dương ở đâu (ý hạt ở bài 4, 5; câu q5 cũ nối ý đó, đã thay ở SK-164).
> Lịch sử (SK-164: ý chính ba "ngắm hoa, không hái", `fact` "Picked flowers lose water and soon wilt." và câu q3 cũ đã bỏ; ô Colours nay có `fact` về giàn hoa giấy): SK-070 lô 3 (26/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Lý do của ý chính ba "ngắm hoa, không hái" (ví dụ hai ô Colours; câu q3) chuyển vào `fact` ô Colours bằng một sự thật khoa học ("Picked flowers lose water and soon wilt."); ngoại lệ hai luật 4 (một phần). Lời dặn "cành hoa giấy có gai nhọn" (ví dụ ba ô Colours) **không còn được đọc**: PM chốt bỏ 26/11, Quyết định 35. Câu q4 (hoa nào hồng như hoa đào) dựa vào chữ câu hỏi ("pink") và câu chính ô Petals (sen hồng), không cần ví dụ hoa đào. Gợi ý câu q6 ("Think of a damp, shady forest floor.") trước dựa vào ví dụ một ô No flowers (dương xỉ ưa râm, ẩm), nay dựa vào ảnh dương xỉ ở nền rừng; câu q6 dựa vào câu chính ô No flowers. `fact` ô Shapes không nói hạt hướng dương (câu q5). Bảng hệ quả ở SK-070 mục "Content-editor lô 3".

### explore
id: 4a6338ac-2ee3-4831-8ed5-a948db8797de
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_petals
label.en: Petals
label.vi: Cánh hoa
color: cham
sentence.en: A lotus has big, soft pink petals.
sentence.vi: Hoa sen có cánh to, mềm, màu hồng.
fact.en: A lotus flower lasts a few days.
fact.vi: Mỗi bông sen chỉ nở được vài ngày.
> K1, K3: `w1_lotus` cho thấy một bông sen hồng, cánh to, mềm; câu chính nói "petals" khi bé đang nhìn đúng những cánh đó (tên thấy được `petal`).
> SK-163 (11/12): `fact` bỏ số "three days" (K16: ảnh không đếm được ba ngày) và rút 8 thành 7 từ để ô ≤ 15 từ (8 + 7). "A few days" vẫn là điều thú vị, giữ `[CẦN KIỂM]` bên dưới (nguồn nói ba ngày).
> [CẦN KIỂM] Mỗi bông sen (*Nelumbo nucifera*) nở khoảng ba ngày rồi cánh rụng. Nguồn (đã mở 26/11): NC State Extension, Plant Toolbox, "Nelumbo nucifera", https://plants.ces.ncsu.edu/plants/nelumbo-nucifera/ ("Each blossom lasts for three days."); National Parks Board Singapore, Flora & Fauna Web, "Nelumbo nucifera", https://www.nparks.gov.sg/florafaunaweb/flora/8/4/8471 ("The flowers last for about 3 days, closing at night and re-opening the following morning."). SK-111 giữ cờ: dòng số liệu (số ngày hoa nở); nguồn đỡ đúng số, chờ người kiểm.
> Một con số (ba), không quá mười. Không trùng `fact` lô 1 về sen (#2 bài 5: "A lotus flower opens in the morning sun.", "Water rolls off a lotus leaf in drops.") và lô 2 (#5 bài 2: "Lotus flowers open in summer, too."). Không nói hạt (câu q5). (Ý chính ba cũ "ngắm hoa" đã bỏ ở SK-164; `fact` này giữ như điều thú vị.) Hợp ảnh bông sen trên ao.
image.brief: Dùng lại hình `w1_lotus` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): pink lotus flower pond
image.alt.en: A lotus flower on a pond
image.alt.vi: Bông hoa sen trên mặt ao
examples.1.en: petals are the bright parts
examples.1.vi: cánh hoa là phần có màu tươi
examples.2.en: there are white lotus flowers, too
examples.2.vi: có cả hoa sen trắng
examples.3.en: peach blossoms have small petals
examples.3.vi: hoa đào có cánh nhỏ
> Ví dụ ba dạy trước câu q4 (màu hoa đào; từ SK-070 lô 3 không còn được đọc, câu q4 tự nói "pink"). Không đặt hoa mai trong ô này (luật không đặt hoa đào cạnh hoa mai).
> [CẦN KIỂM] Có sen hồng, sen trắng; hoa đào cánh nhỏ, màu hồng.

#### group explore_sunflower
label.en: Shapes
label.vi: Nhiều hình
color: vang_hoe
sentence.en: A sunflower is round, like the Sun.
sentence.vi: Hoa hướng dương tròn như Mặt Trời.
fact.en: Young sunflowers follow the Sun across the sky.
fact.vi: Hoa hướng dương non xoay theo Mặt Trời suốt ngày.
> Đã kiểm SK-111 (Science News, NPR) Cây hướng dương non xoay ngọn theo Mặt Trời từ đông sang tây trong ngày; hoa đã nở hẳn thì quay về hướng đông. Nguồn (đã mở 26/11): Science News (Society for Science), "Internal clock helps young sunflowers follow the sun", https://www.sciencenews.org/article/internal-clock-helps-young-sunflowers-follow-sun ("Young sunflowers grow better when they track the sun's daily motion from east to west across the sky."); NPR, "The Mystery Of Why Sunflowers Turn To Follow The Sun — Solved", https://www.npr.org/sections/thetwo-way/2016/08/05/488891151/the-mystery-of-why-sunflowers-turn-to-follow-the-sun-solved ("A young flower faces east at dawn and greets the sun, then slowly turns west as the sun moves across the sky."). Hai trang là báo khoa học tường thuật bài *Science* 2016 (Atamian, Harmer, UC Davis); trang UC Davis chặn máy.
> Không nói hạt ở giữa bông (câu q5, DOK 2). Không bảo bé nhìn Mặt Trời. Khác khuôn `fact` lô 1 #2 bài 3 ("Leaves turn to face the light."): không dùng "turn to face". Luật 7: ảnh là bông hướng dương đã nở; câu nói cây non.
image.brief: [ảnh] Một bông hướng dương to, tròn, cánh vàng tươi xếp quanh, giữa màu nâu, chụp chính diện gần, nền trời hay lá xanh mờ; không người, không chữ. Ảnh vuông hoặc ngang (khung vuông ô Học, món Chơi, thẻ ba lựa chọn 5:2, khung 4:3 câu q2, thẻ từ 2:1). Hình gốc của cả chủ đề. Từ khoá tìm ảnh (EN): sunflower; Helianthus annuus flower head; sunflower close up
image.alt.en: A big yellow sunflower
image.alt.vi: Bông hướng dương vàng to
examples.1.en: it has many yellow petals
examples.1.vi: hoa có rất nhiều cánh vàng
examples.2.en: some flowers are tiny
examples.2.vi: có hoa nhỏ xíu
examples.3.en: a sunflower plant can grow very tall
examples.3.vi: cây hướng dương có thể cao hơn cả em
> Câu chính so với Mặt Trời là so hình, không bảo bé nhìn Mặt Trời. Ví dụ ba bản VI nói "cao hơn cả em" (bản EN "very tall", tám từ).
> [CẦN KIỂM] Cây hướng dương có thể cao hơn một đứa trẻ năm tới bảy tuổi.

#### group explore_bougainvillea
label.en: Colours
label.vi: Nhiều màu
color: nau_dat
sentence.en: Bougainvillea flowers come in many colours.
sentence.vi: Hoa giấy có rất nhiều màu.
fact.en: The flowers grow in big bunches.
fact.vi: Hoa mọc thành từng chùm lớn.
> version giữ 1 (SK-164): R vòng 1b. `fact` cũ ("Picked flowers lose water and soon wilt.") là lý do của ý chính ba cũ, đã bỏ. Vòng 1 viết "Bougainvillea climbs over walls and gates."; ảnh designer là bụi hoa trắng, hồng nhạt, tím giữa lá, không có tường, nên đổi sang điều thấy trong ảnh (hoa mọc thành chùm). Câu chính 6 từ, `fact` 6 từ (12). Không số, không so sánh, không lời dặn; không câu Quiz nào dựa vào `fact` này (q1 dựa ô Shapes và câu chính ô này, q5 mới dựa câu chính ô này).
> Lịch sử (SK-111, đã bỏ ở SK-164; `fact` cũ nói hoa hái thì héo): Đã kiểm Hoa bị ngắt khỏi cây mất nước nhanh nên héo. Nguồn (đã mở 26/11): Oklahoma State University Extension, "The Care and Handling of Cut Flowers", https://extension.okstate.edu/fact-sheets/the-care-and-handling-of-cut-flowers ("Water loss in cut flowers can occur rapidly leading to wilting."); McGill University, Office for Science and Society, "How to keep cut flowers looking fresh", https://www.mcgill.ca/oss/article/you-asked-general-science/how-keep-cut-flowers-looking-fresh-science ("If plants can't suck in enough water, their hydrostatic pressures fall, and you get wilting, floppy stems, leaves, and petals."). Đổi 26/11 (chốt nguồn): bản đầu "Picked flowers wilt fast, so leave them growing." có vế lời khuyên không nguồn nào đỡ.
> Lịch sử (đã bỏ ở SK-164): ngoại lệ TEMPLATE "`fact` mang lý do của ý chính ba cũ" không còn; ý chính ba nay là "Petals are big and soft.".
image.brief: [ảnh] **Ảnh mới (SK-164, K3): một bụi hoa giấy hai màu hồng đậm và trắng giữa lá xanh, không tường, không cổng** (không cam, không vàng để câu q1 "yellow petals" còn một đáp án), chụp ngang, nhiều chùm hoa; không người, không biển, không chữ. Đúng loài *Bougainvillea*. Ảnh một màu cũ thay (lý do "một màu cho món Chơi giỏ màu" hết từ SK-081). Ảnh ngang (khung vuông ô Học, món Chơi, thẻ ba lựa chọn 5:2 câu q1, thẻ từ 2:1). Hình gốc của cả chủ đề. Từ khoá tìm ảnh (EN): multicolor bougainvillea wall; pink white bougainvillea gate; bougainvillea two colours fence
image.alt.en: Pink and white flowers among green leaves
image.alt.vi: Hoa hồng và trắng giữa những lá xanh
examples.1.en: pink, purple, white or orange
examples.1.vi: hồng, tím, trắng hay cam
examples.2.en: bunches of flowers on a green bush
examples.2.vi: từng chùm hoa trên bụi cây xanh
examples.3.en: one bush can have many colours
examples.3.vi: một bụi hoa có thể có nhiều màu
> Chỉ nói "hoa giấy" · "bougainvillea flowers", không "cánh hoa giấy" (phần màu là lá bắc; SK-051). Ví dụ không còn lời dặn hái hoa hay gai (SK-164; app không đọc `examples` khi ô có `fact`). `alt` mới theo ảnh nhiều màu; khi designer chốt ảnh, sửa `alt` khớp màu thật.
> [CẦN KIỂM] Hoa giấy có nhiều màu (hồng, tím, trắng, cam); phần có màu là lá bắc (bài không nói); cây leo (ví dụ hai ô, app không đọc).

#### group explore_no_flowers
label.en: No flowers
label.vi: Không có hoa
color: gi_dong
sentence.en: Ferns are plants with no flowers.
sentence.vi: Dương xỉ là cây không có hoa.
> SK-163 (11/12): bỏ `moss` · "rêu" (ô chỉ có hình dương xỉ, K3: tên thấy được đi cùng hình của chính nó).
fact.en: Young fern leaves are curled like a snail.
fact.vi: Lá dương xỉ non cuộn tròn như con ốc.
> Đã kiểm SK-111 (NYBG, UF IFAS Extension) Lá non của dương xỉ mọc ra cuộn tròn (đọt cuộn, "fiddlehead"), rồi duỗi dần. Nguồn (đã mở 26/11): New York Botanical Garden, Steere Herbarium, The Hand Lens, https://sweetgum.nybg.org/science/the-hand-lens/explore/narratives-details/?irn=7484 ("Marvel for a moment at a fiddlehead, the new frond of a fern." · "It coils inward on itself"); University of Florida IFAS Extension, Escambia County, "Weekly What Is It: Ferns", https://blogs.ifas.ufl.edu/escambiaco/2023/06/27/weekly-what-is-it-ferns/ ("They emerge from the ground in springtime as thin, upright stems with curled tops."). "Như con ốc" là phép so sánh.
> Không nói mệnh đề sửa của câu q6 (`all_plants_have_flowers`, "Some plants, like ferns, have no flowers"; Quyết định 26): bằng chứng là câu chính ô này. Không trùng `fact` thẻ dương xỉ ("Ferns lived before the dinosaurs.") và `fact` lô 1 #2 bài 5 ("Ferns are older than the dinosaurs."). Không rủ bé hái đọt dương xỉ. Luật 7: ảnh dương xỉ (`tray_fern`) có thể không thấy đọt cuộn; designer xem.
image.brief: Dùng lại hình `fern` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): fern plant close up forest floor
image.alt.en: A fern
image.alt.vi: Cây dương xỉ
examples.1.en: ferns like shady, damp places
examples.1.vi: dương xỉ thích chỗ râm, ẩm
examples.2.en: a fern has many small leaves
examples.2.vi: dương xỉ có nhiều lá nhỏ
examples.3.en: they are plants, too
examples.3.vi: chúng cũng là cây
> Ô sửa `all_plants_have_flowers`. Chỉ dương xỉ, rêu làm ví dụ cây không có hoa (SK-051). Hình chép mục Discoverer `khung-long/trai-dat-rat-lau-ve-truoc` `fern` (`same_as` không sang nhóm tuổi khác), như *Sinh vật sống ở đâu?* bài 5.
> [CẦN KIỂM] Dương xỉ và rêu không có hoa.

### new_words
id: 7d978c33-df83-44d8-9f8d-b5f3a863d3cd
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: petal, colour

## Chơi

> **Bài ráp hình lớn của chủ đề** (SK-165, content-editor 11/12, nháp AI; pm chốt bước 0). Chơi đổi từ giỏ (`sort_into_groups`, ba giỏ Hoa · Quả · Hạt, sáu thẻ) sang ráp hình `arrange_board` `cycle` "vòng đời cây xoài", đúng lộ trình ở `_topic.md` (khối 07, bậc 4, `capstone`, hình tư duy `feedback_loop`). Năm ô theo chiều mũi tên: hạt xoài (ô mốc, đặt sẵn) → cây xoài con → cây xoài to → hoa xoài → quả xoài xanh, rồi mũi tên cuối đưa quả về hạt (trong quả có hạt, hạt lại mọc thành cây). Bốn thẻ bé đặt (bậc 4 của Explorer: bốn tới năm thẻ). App tự vẽ năm mũi tên, Explorer không nhãn mũi tên.
> **Vì sao là cây xoài:** ráp lại ý cả chủ đề: hạt mọc thành cây (bài một), cây có hoa thì hoa thành quả, trong quả có hạt (bài bốn, năm), hoa là chặng của bài này. Không chọn bí: hoa bí là lựa chọn q5 của chính bài (`option_and_card`). Không chọn đậu xanh: *Lớn lên* bài 5 đã làm vòng đời cây đậu. Xoài khớp thẻ xoài xanh bé đã gặp (bài bốn, năm; *Cơ thể của em* bài sáu).
> Chế độ từng ô một: ô cây xoài con sáng trước (ngay sau ô mốc). Sai thì thẻ nảy về, app tự đọc `feedback`; sai hai lần thì thẻ đúng sáng. Không nút Xong.
> **Mất khỏi Chơi (pm chốt, ghi để tester và pm biết):** sáu thẻ cũ hoa sen, hoa giấy, bí non, xoài xanh, lạc, đậu xanh và ba ảnh giỏ. Hoa sen, hoa giấy vẫn ở ô Học, q1, q4, từ `petal`, `colour`; ý "hoa nhiều màu" ở ô Colours, q1, q5. Chơi nay luyện ý "hoa rồi thành quả, trong quả có hạt" của cả chủ đề, không còn luyện trực tiếp "so hoa theo màu và hình" của mục tiêu bài: ghi cho pm cân.
> `prompt` sáu từ, `start` hai câu bốn và ba từ, `done` bảy từ EN; `prompt` cộng `start` mười ba từ. `done` đúng với cả vòng (quả có hạt, cây lại bắt đầu). Chữ mới **cần clip** EN và VI: `prompt`, `start`, `done`, bốn nhãn thẻ mới, bốn `feedback`, nhãn thẻ mốc "Mango seed" (nhãn "Green mango" · "Xoài xanh" khoá mới, sinh lại).
> *(Lịch sử, trước SK-165: giỏ SK-081 29/11 tối; trước đó giỏ màu SK-071 bước 2 và khay SK-072. Giỏ cũ: "Flowers" (hoa sen, hoa giấy; ảnh hoa bí `tray_pumpkin_flower`), "Fruits" (bí non, xoài xanh; ảnh cà chua `explore_eat_fruits`), "Seeds" (lạc, đậu xanh; ảnh hạt sen `tray_lotus_seeds`). Chi tiết xem git.)*

### arrange
id: 51014ca1-8e88-4bba-b50b-f4480a39a96b
type: arrange_board
version: 2
> version 1 thành 2 (SK-165): đổi dạng khối Chơi (`sort_into_groups` sang `arrange_board`); giữ `id` của khối.
layout: cycle
prompt.en: Make the mango tree's life cycle.
prompt.vi: Em ghép vòng đời cây xoài nhé.
fixed: arrange_s1
messages.start.en: The seed comes first. What is next?
messages.start.vi: Hạt đứng đầu. Tiếp theo là gì nhỉ?
messages.done.en: Great! Fruit holds seeds. Plants start again.
messages.done.vi: Tuyệt! Quả có hạt. Cây lại bắt đầu.

#### slot arrange_s1
answer: arrange_seed

#### slot arrange_s2
answer: arrange_young

#### slot arrange_s3
answer: arrange_tree

#### slot arrange_s4
answer: arrange_flowers

#### slot arrange_s5
answer: arrange_mango

#### card arrange_seed
label.en: Mango seed
label.vi: Hạt xoài
image.brief: [ảnh] Hạt xoài bổ đôi, vỏ hạt xanh nhạt, nhân trắng (ảnh *Mango kernels*, Commons, Public domain; designer chọn, pm chốt giữ), crop vuông 1:1. Thẻ ô mốc. Từ khoá tìm ảnh (EN): mango seed cut in half; mango kernel
image.alt.en: A mango seed cut in half
image.alt.vi: Một hạt xoài bổ đôi

#### card arrange_young
label.en: Young mango plant
label.vi: Cây xoài con
image.brief: [ảnh] Một cây xoài con mới mọc từ hạt, cao khoảng một gang tay, thân mảnh, vài lá non (xanh hay nâu đỏ), trong chậu nhỏ hoặc trên đất; thấy cả cây; không tay, không chữ. Crop vuông 1:1. Ảnh mới, hình gốc của bài. Từ khoá tìm ảnh (EN): mango seedling; young mango plant pot; Mangifera indica seedling
image.alt.en: A young mango plant with new leaves
image.alt.vi: Cây xoài con có lá non
feedback.en: Small, with soft new leaves.
feedback.vi: Nhỏ xíu, có lá non mềm.

#### card arrange_tree
label.en: Big mango tree
label.vi: Cây xoài to
image.brief: Dùng lại hình `explore_big_tree` ở bài `cay-quanh-em/cay-moc-len-tu-hat`. Crop vuông 1:1, thấy cả tán và thân; nếu ảnh thấy nhiều quả thì crop chỗ thân và tán để quả không là nét nổi bật. Từ khoá tìm ảnh (EN): mango tree
image.alt.en: A big mango tree
image.alt.vi: Cây xoài to
feedback.en: It is tall, with a thick trunk.
feedback.vi: Cây cao, thân to.

#### card arrange_flowers
label.en: Mango flowers
label.vi: Hoa xoài
image.brief: [ảnh] Một chùm hoa xoài nhỏ li ti màu vàng nhạt hay hồng nhạt mọc thành chùm dài trên cành, chụp gần; lá xanh làm nền, chưa có quả; không người, không chữ. Đúng loài *Mangifera indica*. Crop vuông 1:1. Ảnh mới, hình gốc của bài. Từ khoá tìm ảnh (EN): mango flowers; mango blossom panicle; Mangifera indica inflorescence
image.alt.en: Tiny mango flowers in a bunch
image.alt.vi: Chùm hoa xoài nhỏ li ti
feedback.en: Tiny flowers grow in a bunch.
feedback.vi: Hoa bé xíu mọc thành chùm.

#### card arrange_mango
label.en: Green mango
label.vi: Xoài xanh
image.brief: Dùng lại hình `tray_green_mango` ở bài `co-the-cua-em/nem-va-so`. Crop vuông 1:1. Từ khoá tìm ảnh (EN): green mango whole unripe
image.alt.en: A green mango
image.alt.vi: Quả xoài xanh
feedback.en: A green mango hangs down.
feedback.vi: Quả xoài xanh treo lủng lẳng.
> Explorer không đọc chữ: thẻ chỉ có ảnh, `label` là tên app đọc sau khi chạm. `feedback` tả điều nhìn thấy trong ảnh, năm tới bảy từ EN, không nói ô nào, không chứa tên chặng kế. Năm thẻ (bốn bé đặt) vừa kho Explorer hai hàng (3 + 2). Thẻ xoài xanh khoá mới `arrange_mango`, cùng ảnh `tray_green_mango` (designer: `same_as`).
> [CẦN KIỂM] Hoa xoài nhỏ, mọc thành chùm dài (cụm hoa); quả xoài xanh treo trên cuống dài; hạt xoài nằm trong quả (hột xoài) và mọc thành cây xoài con. Cây xoài trồng từ hạt phải vài năm mới ra hoa (bài không nói số năm).

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format: `single_choice` (q1, q4, q5; ba lựa chọn), `true_false` (q2 Đúng, q3 Sai, q6 Sai).
> Hình câu `single_choice` là hàng rào tre trung tính. Câu nào cũng tự đủ nghĩa khi chỉ nghe.

### q1
id: 937d7f4a-1e75-44a8-9eed-13228f02396b
format: single_choice
version: 1
dok: 1
> dựa trên ô Shapes (hình hướng dương cánh vàng quanh tâm) và ô Colours (hoa có nhiều màu)
prompt.en: Which flower has yellow petals?
prompt.vi: Hoa nào có cánh hoa màu vàng?
> **E2 29/11 tối (SK-082 danh sách Quiz Explorer, #7 7·q1):** giữ ý 7.2, SC, DOK 1, ba lựa chọn và đáp án; `prompt` thêm từ `core` "petals" (trước "Which flower is yellow?"). Cần `tts` lại `prompt.en`, `prompt.vi` (id giữ).
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of the colour of ripe bananas.
hint.vi: Em nghĩ tới màu chuối chín nhé.
explanation_correct.en: Yes! It has many yellow petals.
explanation_correct.vi: Đúng rồi! Hoa có rất nhiều cánh vàng.
explanation_wrong.en: The answer is the sunflower. It is yellow.
explanation_wrong.vi: Đáp án là hoa hướng dương. Hoa màu vàng.
> DOK 1: nhận ra màu. Ba hoa khác màu rõ (vàng, hồng nhạt, hồng tím). Gợi ý trỏ tới màu một vật quen, không gọi tên hoa.

#### option q1_lotus
correct: false
feedback.en: A lotus is pink.
feedback.vi: Hoa sen màu hồng.
label.en: lotus
label.vi: hoa sen
image.brief: Dùng lại hình `w1_lotus` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): pink lotus flower pond
image.alt.en: A lotus flower on a pond
image.alt.vi: Bông hoa sen trên mặt ao

#### option q1_sunflower
correct: true
label.en: sunflower
label.vi: hoa hướng dương
image.brief: Dùng lại hình `explore_sunflower`. Từ khoá tìm ảnh (EN): sunflower
image.alt.en: A big, round sunflower
image.alt.vi: Bông hướng dương to, tròn
> `alt` riêng ở chỗ này (`alt` gốc có chữ "yellow" của câu hỏi).

#### option q1_bougainvillea
correct: false
feedback.en: These flowers are pink and white.
feedback.vi: Những bông hoa này màu hồng và trắng.
> version giữ 1 (SK-164, R vòng 2): bỏ "tím · purple" (ảnh chốt hồng đậm và trắng, tester mở ảnh không thấy tím).
label.en: bougainvillea
label.vi: hoa giấy
image.brief: Dùng lại hình `explore_bougainvillea` (ảnh nhiều màu mới, SK-164). Từ khoá tìm ảnh (EN): multicolor bougainvillea wall
image.alt.en: Pink and white flowers among green leaves
image.alt.vi: Hoa hồng và trắng giữa những lá xanh
> SK-164 (R vòng 1): `feedback` đổi lời theo ảnh nhiều màu ("pink" một màu không còn đúng); designer sửa màu trong `feedback` nếu ảnh chốt khác (hồng, trắng, tím). `version` câu q1 giữ 1.

### q2
id: f96ded7a-6ba3-4434-ba3c-5bfd0db22fdb
format: true_false
version: 1
dok: 1
> dựa trên ô Shapes (câu chính "A sunflower is round, like the Sun."; hình hướng dương)
prompt.en: A sunflower is round, like the Sun.
prompt.vi: Hoa hướng dương tròn như Mặt Trời.
image.brief: Dùng lại hình `explore_sunflower`. Từ khoá tìm ảnh (EN): sunflower
image.alt.en: A big yellow sunflower
image.alt.vi: Bông hướng dương vàng to
answer: true
hint.en: Look at the shape of this flower.
hint.vi: Em nhìn hình dáng bông hoa nhé.
explanation_correct.en: Yes! Yellow petals grow all around it.
explanation_correct.vi: Đúng rồi! Cánh vàng mọc quanh bông hoa.
explanation_wrong.en: This is true. A sunflower is big and round.
explanation_wrong.vi: Câu này đúng. Hướng dương to và tròn.
feedback_false.en: This sunflower has a round shape.
feedback_false.vi: Bông hướng dương này có hình tròn.
> DOK 1: nhớ lại câu chính ô Shapes, nhìn ảnh. So hình với Mặt Trời, không bảo bé nhìn Mặt Trời.

### q3
id: 5cd7f243-c3ac-40e2-8f08-e507d04f9f2c
format: true_false
version: 3
dok: 1
> dựa trên ô Petals (câu chính "A lotus has big, soft pink petals."; ý chính 3 "Petals are big and soft."; hình sen hồng)
> SK-164 (R vòng 1, 11/12): dựng lại theo ý chính ba mới. Câu cũ "We pick the flowers we see in parks." (Sai, dựa `fact` hoa héo) bỏ cùng ý chính ba cũ. Câu mới vẫn `true_false` DOK 1 đáp án Sai; đổi điều được hỏi nên `version` 1 thành 2. Giữ `id`.
prompt.en: These petals are soft and yellow.
prompt.vi: Những cánh hoa này mềm và màu vàng.
> SK-170 (13/12, content-editor C, `version` 2 thành 3: đổi điều được hỏi): câu cũ "hard and grey" có cả hai vế đều sai rõ, bé gạt được mà không cần nhìn (xám, cứng không hợp bất kỳ hoa nào bé biết). Câu mới nửa đúng nửa sai: "soft" đúng (ô Petals, ý chính ba), "yellow" sai (ảnh hồng và trắng); bé phải kiểm màu trên ảnh. Vẫn `true_false` DOK 1, đáp án Sai, ngưỡng 6.6 (một thuộc tính nhìn thấy, từ đã nghe). Màu vàng là màu hoa hướng dương ở q1, nên bé không coi "vàng" là màu lạ.
image.brief: Dùng lại hình `explore_look` ở bài `cay-quanh-em/cay-co-hoa-re-than-la-hoa` (hoa mười giờ hồng, cánh mềm, thấy rõ ở ảnh; không dùng ảnh sen vì sen đã nhiều chỗ). Từ khoá tìm ảnh (EN): Portulaca grandiflora. Thay `q3` cũ (luống hoa) trong JSON; luống hoa chuyển sang đáp án q5.
image.alt.en: A pink and white flower with thin green leaves
image.alt.vi: Bông hoa hồng và trắng với lá xanh mảnh
answer: false
hint.en: Look at the colour of the petals.
hint.vi: Em nhìn màu của các cánh hoa nhé.
> hint giữ (đã trỏ màu, không nói đáp án).
explanation_correct.en: These petals are pink and white, not yellow.
explanation_correct.vi: Những cánh hoa này màu hồng và trắng, không phải màu vàng.
explanation_wrong.en: This is false. These petals are pink and white.
explanation_wrong.vi: Câu này sai. Những cánh hoa này màu hồng và trắng.
feedback_true.en: Look! The petals are pink and white.
feedback_true.vi: Em nhìn kìa! Cánh hoa màu hồng và trắng.
> SK-164 vòng 1b (11/12, theo ảnh designer: hoa mười giờ hồng pha trắng, cánh nếp mềm, lá mảnh như kim): `alt` bỏ "thick leaves", "bright"; `feedback_true` bỏ "bright, not grey" (ảnh không tươi chói), nói màu thấy được. Chỉ đổi lời, `version` giữ 2 (đã bump vòng 1). TF Sai "hard and grey" vẫn rõ: cánh hồng, trắng, mềm, không xám. Câu chính ô Petals "soft pink" khớp ảnh (hồng nhạt); `explanation_correct` "soft and pink" giữ.
> DOK 1: nhớ lại ý ô Petals (cánh hoa tươi, mềm) và nhìn hình. Câu có hai vế sai ("hard", "grey"); hình cho thấy cả màu hồng lẫn cánh mềm. K10: điều cần để bác (mềm, màu tươi) ở câu chính ô Petals ("soft pink") và thấy ở hình. K13: `explanation_correct` nói dấu hiệu thấy được (mềm, hồng). K12: hint trỏ màu, không nói đáp án. Hình hoa mười giờ có thể là hồng đậm: nếu designer chọn ảnh hoa khác thì sửa "pink" cho khớp.

### q4
id: 7eb4208c-b8d2-4d06-ab3d-e615be25cfe5
format: single_choice
version: 1
dok: 2
> dựa trên ô Petals (câu chính "A lotus has big, soft pink petals."; hình sen hồng); hoa đào hồng ở bài thoi-tiet-va-cac-mua/mua-xuan-va-mua-he, ô Spring
prompt.en: Which flower is pink, like peach blossoms?
prompt.vi: Hoa nào màu hồng, giống hoa đào?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for a soft, light colour.
hint.vi: Em tìm màu nhạt, dịu nhé.
explanation_correct.en: Yes! Its petals are soft and pink.
explanation_correct.vi: Đúng rồi! Cánh sen mềm, màu hồng.
explanation_wrong.en: The answer is the lotus. It is pink.
explanation_wrong.vi: Đáp án là hoa sen. Sen màu hồng.
> DOK 2: so màu một hoa bé nhớ (hoa đào, *Thời tiết và các mùa* bài 2, ví dụ ba ô Petals) với ba hoa trước mặt. Từ SK-070 lô 3 ví dụ ba ô Petals không còn được đọc; câu hỏi tự nói màu ("pink" · "hồng"), câu chính ô Petals nói sen màu hồng. Không có hoa mai trong câu (luật không đặt hoa đào cạnh hoa mai); không có hoa giấy (cũng hồng, sẽ hai đáp án).

#### option q4_flame
correct: false
feedback.en: Flame tree flowers are bright red.
feedback.vi: Hoa phượng màu đỏ rực.
label.en: flame tree flowers
label.vi: hoa phượng
image.brief: Dùng lại hình `explore_summer` ở bài `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he`. Từ khoá tìm ảnh (EN): Delonix regia
image.alt.en: Red flowers on a big tree
image.alt.vi: Hoa đỏ trên cây to

#### option q4_lotus
correct: true
label.en: lotus
label.vi: hoa sen
image.brief: Dùng lại hình `w1_lotus` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): pink lotus flower pond
image.alt.en: A lotus flower on a pond
image.alt.vi: Bông hoa sen trên mặt ao

#### option q4_sunflower
correct: false
feedback.en: A sunflower is bright yellow.
feedback.vi: Hoa hướng dương màu vàng tươi.
label.en: sunflower
label.vi: hoa hướng dương
image.brief: [ảnh] Ảnh thật khác `explore_sunflower`: một bông hướng dương vàng cận cảnh ngoài ruộng, không người, không chữ ("Closeup of field sunflower", CC BY 2.0). Từ khoá tìm ảnh (EN): sunflower closeup
image.alt.en: A big yellow sunflower
image.alt.vi: Bông hướng dương vàng to

### q5
id: 79eacef2-5f6f-4ca6-a9a9-c0a1088cb3ee
format: single_choice
version: 2
dok: 2
> dựa trên ô Colours (câu chính "Bougainvillea flowers come in many colours."; hình giàn hoa giấy nhiều màu)
> SK-164 (R vòng 1, 11/12): dựng lại. Câu cũ "Leave a flower on its plant. What can it become?" (hoa thành quả, miễn K10, gắn ý chính ba cũ "ngắm hoa, không hái") bỏ cùng ý chính ba cũ. Câu mới nối ý chính hai ("nhiều màu"), ô Colours: bé chọn hình có nhiều màu trong ba hình, đáp án quyết định bằng dấu hiệu thấy được (một màu hay nhiều màu). `single_choice` ba lựa chọn, DOK 2, giữ `id`; đổi điều được hỏi và lựa chọn nên `version` 1 thành 2. Đáp án đúng ở chỗ một trong file. Ý "hoa thành quả" vẫn ở bài 4 và Chơi bài này (vòng đời xoài, `messages.done`; SK-165), không còn gánh bằng câu Quiz.
prompt.en: Which picture shows flowers of many colours?
prompt.vi: Hình nào có hoa nhiều màu?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for more than one colour.
hint.vi: Em tìm hình có nhiều hơn một màu nhé.
explanation_correct.en: Yes! This bed has many colours.
explanation_correct.vi: Đúng rồi! Luống hoa này có nhiều màu.
explanation_wrong.en: The answer is the flower bed. It has many colours.
explanation_wrong.vi: Đáp án là luống hoa. Luống hoa có nhiều màu.
> Lịch sử (thay ở SK-164): **E2 29/11 tối (SK-082 danh sách Quiz Explorer, #7 7·q5):** câu cũ "Where do sunflower seeds grow?" (ôn ý 4.3, không gắn ý bài 7) thay bằng câu hỏi ý chính ba (7.3 ngắm hoa, không hái; trước chỉ có câu q3 DOK 1). `## Lộ trình` ghi câu 5 là `single_choice`: câu mới **giữ SC**, không đổi khoá format; không chuyển sang q4 (q4 là câu DOK 2 duy nhất của ý 7.2). Câu thay, giữ `id` cũ của ô (gắn lại 29/11 đêm), cần `tts` `prompt`, `hint`, giải thích, nhãn và `feedback` ba lựa chọn.
> DOK 2: so ba hình theo một dấu hiệu thấy được: hình nào có nhiều màu, hình nào chỉ một màu. Câu chính ô Colours nói hoa giấy nhiều màu và ảnh ô cho thấy (ảnh mới nhiều màu, SK-164). K11: ba hình khác nhau rõ (luống hoa nhiều màu; một hoa bí vàng; một hoa dâm bụt đỏ), không hai hình cùng mang dấu hiệu "nhiều màu"; không phủ định ở `prompt`, nhãn; không đếm quá ba. K12: hint trỏ dấu hiệu "hơn một màu", không nói tên đáp án. K13: giải thích một câu ≤ 8 từ, lý do thấy được. Ba hình chưa dùng ở câu nào khác của Quiz (q1 hoa giấy, hướng dương, sen; q3 hoa mười giờ; q4 phượng, sen, hướng dương): designer kiểm `twice_in_run`.

#### option q5_pumpkin_flower
correct: false
feedback.en: This flower is yellow.
feedback.vi: Bông hoa này màu vàng.
label.en: pumpkin flower
label.vi: hoa bí
image.brief: Dùng lại hình `tray_pumpkin_flower` ở bài `cay-quanh-em/cay-co-hoa-re-than-la-hoa` (bông hoa bí vàng đã nở). Từ khoá tìm ảnh (EN): pumpkin flower
image.alt.en: An open yellow flower on a vine
image.alt.vi: Bông hoa vàng đã nở trên dây

#### option q5_hibiscus
correct: false
feedback.en: This flower is all red.
feedback.vi: Bông hoa này màu đỏ cả bông.
label.en: hibiscus
label.vi: hoa dâm bụt
image.brief: [ảnh] **Ảnh mới (SK-164):** một bông hoa dâm bụt đỏ tươi, một màu, chụp gần ở bụi cây ngoài trời, nền lá xanh; không người, không chữ; không có bông hoa màu khác trong khung (CC0, PD hay CC BY, không AI). Khung thẻ ba lựa chọn 5:2. Từ khoá tìm ảnh (EN): red hibiscus flower close up; Hibiscus rosa-sinensis red
image.alt.en: A big red flower on a bush
image.alt.vi: Bông hoa đỏ to trên bụi cây

#### option q5_bed
correct: true
label.en: flower bed
label.vi: luống hoa
image.brief: Dùng lại hình `q1_flowers` ở bài `sinh-vat-song-o-dau/bao-ve-nhung-noi-song-nho` (chính là ảnh `q3` cũ của bài này: luống hoa nhiều màu). Từ khoá tìm ảnh (EN): colorful flower bed sunny garden
image.alt.en: A sunny flower bed
image.alt.vi: Luống hoa đầy nắng

### q6
id: b7bb65a8-e71d-4035-898b-e7bcf02b9757
format: true_false
version: 1
dok: 2
misconception: all_plants_have_flowers
> dựa trên ô No flowers (câu chính "Ferns are plants with no flowers."; hình dương xỉ)
prompt.en: Every plant has flowers.
prompt.vi: Cây nào cũng có hoa.
image.brief: Dùng lại hình `explore_plants` ở bài `sinh-vat-song-o-dau/vat-song-hay-khong-song`. Từ khoá tìm ảnh (EN): young vegetable seedlings soil row
image.alt.en: Young plants in the soil
image.alt.vi: Cây non mọc trên đất
answer: false
hint.en: Think of a damp, shady forest floor.
hint.vi: Em nghĩ tới nền rừng râm, ẩm nhé.
explanation_correct.en: Some plants, like ferns, have no flowers.
explanation_correct.vi: Có cây không có hoa, như dương xỉ.
explanation_wrong.en: This is false. Ferns have none.
explanation_wrong.vi: Câu này sai. Dương xỉ không có hoa.
feedback_true.en: A fern is a plant with no flowers.
feedback_true.vi: Dương xỉ là cây không có hoa.
> Câu misconception (`all_plants_have_flowers`), DOK 2: bé vừa xem nhiều hoa đẹp dễ nghĩ cây nào cũng có hoa và chạm Đúng. Bé áp ô No flowers (và ảnh dương xỉ) để bác câu nói; Chơi vòng đời xoài không dạy ý này (SK-165, K10 đạt vì q6 dựa ô No flowers). Câu chỉ kiểm một việc. Từ SK-070 lô 3 gợi ý ("damp, shady forest floor") không còn ví dụ một ô No flowers đỡ; bé dựa vào ảnh dương xỉ ở nền rừng và câu chính ô đó. `fact` ô No flowers không nói ý sửa (Quyết định 26).
> Hình là hàng cây non nói chung (vật được nói tới: "cây"), không phải luống hoa (đẩy bé về phía misconception) hay dương xỉ (bằng chứng của đáp án). Cây non chưa có hoa không phải là lý do: `explanation_correct` nói đúng lý do (dương xỉ). `explanation_correct` là đúng câu `correction` ở `_topic.md`.

## Từ vựng

### petal
id: 60b0df11-16f1-45a6-8d42-33ff7633fb79
tier: core
term.en: petal
term.vi: cánh hoa
example.en: A lotus has big, soft petals.
example.vi: Hoa sen có cánh to và mềm.
image.brief: Dùng lại hình `w1_lotus` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): pink lotus flower pond
image.alt.en: A lotus flower on a pond
image.alt.vi: Bông hoa sen trên mặt ao

### colour
id: f6fef8b1-5dca-4e1d-be6a-dc14b83f37db
tier: core
term.en: colour
term.vi: màu sắc
example.en: Flowers come in many colours.
example.vi: Hoa có nhiều màu sắc.
image.brief: Dùng lại hình `explore_bougainvillea` (ảnh nhiều màu mới, SK-164). Từ khoá tìm ảnh (EN): multicolor bougainvillea wall
image.alt.en: Pink and white flowers among green leaves
image.alt.vi: Hoa hồng và trắng giữa những lá xanh
> Chính tả Anh "colour" (như tên bài).

### fern
id: 35248c5c-6298-40b6-a512-544a8a822319
tier: extra
term.en: fern
term.vi: dương xỉ
example.en: A fern has no flowers.
example.vi: Cây dương xỉ không có hoa.
image.brief: Dùng lại hình `explore_no_flowers`. Từ khoá tìm ảnh (EN): fern plant close up forest floor
image.alt.en: A fern
image.alt.vi: Cây dương xỉ

### sunflower
id: b488fc7a-3225-4252-8879-f23f08cbc8c3
> id mới (SK-163 vòng 3): khối mới thay bloom
tier: extra
term.en: sunflower
term.vi: hoa hướng dương
example.en: A sunflower is round and yellow.
example.vi: Hoa hướng dương tròn và vàng.
image.brief: Dùng lại hình `explore_sunflower`. Từ khoá tìm ảnh (EN): sunflower
image.alt.en: A big yellow sunflower
image.alt.vi: Bông hướng dương vàng to
> Thêm cho đủ bốn từ (ticket gợi ý ba). "Bloom" đã xuất hiện trong câu ở *Thời tiết và các mùa* nhưng chưa là từ vựng.

## Thưởng

### fern_card
id: 598eb65f-abb2-44ab-8ef5-1cf871832882
set: plants
rarity: rare
name.en: Fern
name.vi: Dương xỉ
tag.en: A plant with no flowers
tag.vi: Cây không có hoa
fact.en: Ferns lived before the dinosaurs.
fact.vi: Dương xỉ đã có từ trước thời khủng long.
image.brief: Dùng lại hình `explore_no_flowers`. Từ khoá tìm ảnh (EN): fern plant close up forest floor
image.alt.en: A fern
image.alt.vi: Cây dương xỉ
> Thẻ hiếm khép chủ đề bằng chính ý sửa misconception của bài. Nối Discoverer *Khủng long* (dương xỉ là cây thời khủng long).
> [CẦN KIỂM] Dương xỉ đã có trên Trái Đất từ trước khi có khủng long.

## Ghi chú cho hoạ sĩ

- **SK-164 (R vòng 1, việc designer):** (1) ảnh hoa giấy nhiều màu mới thay `explore_bougainvillea` (4 khoá: `learn.explore.explore_bougainvillea`, `tray.tray_bougainvillea`, `q1.q1_bougainvillea`, `vocab.colour`; hồng, trắng, tím, không cam, không vàng; thấy giàn phủ tường hay cổng; `alt` mới đã ghi ở các khối, sửa khớp ảnh thật); (2) q3 dùng ảnh `explore_look` (cay/04) thay `q3` luống hoa; (3) q5: `q5_bed` dùng lại ảnh luống hoa (chuyển từ `q3` cũ, `q1_flowers` của `sinh-vat-song-o-dau/bao-ve-nhung-noi-song-nho`), `q5_pumpkin_flower` dùng lại `tray_pumpkin_flower`, `q5_hibiscus` ảnh mới (hoa dâm bụt đỏ một màu); bỏ khoá `q5_leaves`, `q5_roots`, `q5_fruit` (grep trước khi bỏ); (4) kiểm `twice_in_run` q1, q3, q4, q5 và luật 7. Bảng "khoá · ảnh · alt · chữ bé nghe tả ảnh cũ": hoa giấy cũ tả "hồng, một màu, trên cổng" ở `alt` ô, thẻ, q1, từ `colour`, `feedback` q1; ảnh `q3` cũ tả "luống hoa đầy nắng" ở `alt` và nay là đáp án q5.
- **Loại hình:** toàn ảnh chụp thật. Không người hái hoa, không trẻ cầm hoa; không biển, không chữ trên cổng, tường.
- **Ảnh mới, hình gốc của cả chủ đề (giữ đúng key, `alt`, truy vấn đầu ở `_topic.md`):** bông hướng dương (`explore_sunflower`), giàn hoa giấy hồng (`explore_bougainvillea`).
- **Ảnh dùng lại:** bài 3 `explore_roots` (w2, q5); bài 6 `explore_banana_leaf`, `explore_flame_leaf` (w1, `alt` riêng); *Sinh vật sống ở đâu?* bài 1 `explore_plants` (q6), bài 3 `explore_alive` (q5), bài 6 `explore_wall` (món Chơi), bài 7 `tray_flower_bed` (q3); *Thời tiết và các mùa* bài 2 `explore_summer` (món Chơi, q4), bài 5 `explore_tet` (món Chơi); *Gọi tên và nhóm động vật* bài 1 `w1` (hàng rào tre), `w1_lotus` (w3, ô Petals, món Chơi, q1, q4, từ `petal`; từ `petal` trỏ thẳng về `w1_lotus`, không qua `explore_petals`, sửa 18/11 tester C1); Discoverer *Khủng long* bài 1 `tray_fern` (chép mục: ô No flowers, món Chơi, từ `fern`, thẻ).
- **`alt` riêng:** w1 `w1_flame` ("Feathery green leaves" · "Lá xanh như lông chim"); q1 `q1_sunflower` ("A big, round sunflower" · "Bông hướng dương to, tròn"). (Lịch sử: q5 `q5_flower` cũ đã bỏ trước SK-164.)
- **Ảnh khó:** hoa giấy một màu hồng tím (ảnh nhiều màu sẽ nước đôi ở kệ Chơi); hướng dương chụp chính diện thấy rõ cánh và phần giữa (câu q5); loài hoa giấy, hoa mai, hoa phượng khớp trang gốc.
- **Màu:** Học: cánh hoa `cham`, nhiều hình `vang_hoe`, nhiều màu `nau_dat`, không có hoa `gi_dong`. Chơi `cycle` không có màu giỏ (SK-165; màu giỏ cũ `cham`, `vang_hoe`, `gi_dong` bỏ).
- **Màn ráp hình `cycle` vòng đời xoài (SK-165, 11/12):** năm thẻ vuông 1:1 toàn ảnh chụp, một kiểu hình. **Ba ảnh mới cần tìm** (CC0, PD hay CC BY, không AI), cùng loài xoài *Mangifera indica*: `arrange.arrange_seed` (hạt xoài), `arrange.arrange_young` (cây xoài con), `arrange.arrange_flowers` (hoa xoài). **Hai ảnh dùng lại, crop vuông:** `arrange.arrange_tree` ← `explore_big_tree` của `cay-quanh-em/cay-moc-len-tu-hat` (nếu ảnh thấy nhiều quả thì crop chỗ thân, tán; không có ảnh khác thì báo content-editor), `arrange.arrange_mango` ← `tray_green_mango` của `co-the-cua-em/nem-va-so` (`same_as`, khoá mới thay `tray.tray_mango`).
- **Khoá của màn giỏ cũ bị bỏ (designer xử lý `same_as`; grep `content/` 11/12: không bài nào ngoài bài này trỏ khoá nào dưới đây):** nhóm `tray.tray_flowers`, `tray.tray_fruits`, `tray.tray_seeds`; thẻ `tray.tray_pumpkin`, `tray.tray_lotus`, `tray.tray_peanuts`, `tray.tray_mango`, `tray.tray_bougainvillea`, `tray.tray_beans`. Các ảnh nguồn (`tray_pumpkin_flower`, `explore_eat_fruits`, `tray_lotus_seeds`, `q4_pumpkin`, `tray_peanuts`, `explore_seeds`) là ảnh của bài 1, 4, 5 nên còn ở đó; bài này chỉ bỏ mục `same_as`. Ảnh hoa sen (`w1_lotus`), hoa giấy (`explore_bougainvillea`) còn ở ô Học, q1, q4, từ vựng.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; chốt sau khi phiên chính chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài (SK-165, trước khi chạy `images check`) | Số chỗ |
  | --- | --- | --- |
  | `explore_no_flowers` dương xỉ (chép mục Discoverer) | ô Học, từ `fern`, thẻ thưởng | 3 (hết giỏ) |
  | `con-vat-nuoi-trong-nha/w1_lotus` hoa sen | ô Học, q1, q4, từ `petal` | 4 (hết thẻ Chơi) |
  | `explore_sunflower` hướng dương | ô Học, q1, q2, từ `sunflower` | 4 |
  | `explore_bougainvillea` hoa giấy | ô Học, q1, từ `colour` | 3 (hết thẻ Chơi) |
  | `mua-xuan-va-mua-he/explore_summer` hoa phượng | w3, q4 | 2 |
  | `cay-co-hoa-re-than-la-hoa/explore_look` hoa mười giờ | q3 | 1 (hết giỏ) |
  | `cay-co-hoa-re-than-la-hoa/tray_pumpkin_flower` hoa bí | q5 | 1 (hết giỏ) |
  | `cay-moc-len-tu-hat/explore_big_tree` cây xoài | thẻ `arrange_tree` | 1 |
  | `nem-va-so/tray_green_mango` xoài xanh | thẻ `arrange_mango` | 1 |
  | ba ảnh mới: hạt xoài, cây xoài con, hoa xoài | thẻ | 1 mỗi ảnh |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (petal, colour). Chơi `arrange_board` `cycle` (SK-165, 11/12, bài ráp hình lớn): năm ô (`arrange_s1` đặt sẵn = `fixed`), năm thẻ (bốn bé đặt), `thinking_tool: feedback_loop`; `version` 2 (đổi dạng khối). Khởi động `single_choice` (w1, hai lựa chọn), `true_false` (w2 Sai, w3 Đúng). Quiz `single_choice` (q1, q4, q5; ba lựa chọn), `true_false` (q2 Đúng, q3 Sai, q6 Sai). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`all_plants_have_flowers`). Không có `labels` ở câu `true_false`.
- **Màn Chơi, ví dụ để kiểm (`cycle`, từng ô một):** mở màn → `start` ("The seed comes first. What is next?"), ô Hạt xoài đã có thẻ, ô Cây xoài con sáng; chạm Hoa xoài → thẻ nảy về kệ, đọc `feedback` ("Tiny flowers grow in a bunch."); chạm Cây xoài con → vào ô, ô Cây xoài to sáng; kế tiếp Cây xoài to, Hoa xoài, Xoài xanh; ráp xong → `done` và mũi tên cuối từ quả về hạt, rồi mũi tên sang Quiz.
- **Khoá Chơi đổi 11/12 (SK-165):** bỏ khối `### tray` và mọi `group`, `item` `tray_*` (xem "Ghi chú cho hoạ sĩ"); thêm `### arrange` (id giữ `51014ca1…`), `slot` `arrange_s1`–`arrange_s5`, `card` `arrange_seed`, `arrange_young`, `arrange_tree`, `arrange_flowers`, `arrange_mango`. Cần `tts` EN và VI cho `prompt`, `start`, `done`, năm nhãn, bốn `feedback`.
- **Cần dev chạy bằng máy (người soạn không chạy được lệnh):** `content-cli validate` Explorer (nhìn `arrange_layout_mismatch`, `arrange_feedback_required`, `arrange_label_long`, `age_words_en`, `play_message_long`, `topic_play_*`, `image_reuse_target_missing`); `measure-explorer` (độ dài lời mascot `start`, `done`); `--key-points`.
- **Khởi động trỏ:** w1 → `cay-quanh-em/la-cay-nhieu-hinh-nhieu-co` (bài 6 phải có id trước), w2 → `cay-quanh-em/cay-to-re-than-canh-la`, w3 → `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he` (đã có id).
- **Hình chép từ Discoverer:** ô `explore_no_flowers` dùng `fern` của `khung-long/trai-dat-rat-lau-ve-truoc`; file chọn ảnh chép mục.
- **Từ EN có thể ngoài Starters/Movers:** petal, colour, bloom, fern, moss, sunflower, bougainvillea, peach blossoms, yellow apricot blossoms, thorns, damp, shady.
