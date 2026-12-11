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
thinking_tool: cluster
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
> Sửa `all_plants_have_flowers` ở ý chính một, ô No flowers, phần Chơi (nhóm `limit`) và câu q6 (gắn key). *(SK-071 bước 2, 29/11: phần Chơi nay là giỏ "No flowers", không còn nhóm `limit`; 29/11 chiều giỏ này chuyển xuống mở cuối.)*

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
image.alt.en: Feathery green leaves
image.alt.vi: Lá xanh như lông chim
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

> **Bài ráp hình lớn của chủ đề** (SK-081, content-editor 29/11 tối, nháp AI; kế hoạch `docs/explorer-device-plan.md` E1a; lộ trình ở `_topic.md`, khối 07, bậc 4, `capstone`). Xếp vào giỏ (`sort_into_groups`, chế độ từng giỏ một): ba giỏ là ba chặng của bông hoa bé học ở bài bốn, năm, "Flowers" · "Hoa" (hoa sen, hoa giấy), "Fruits" · "Quả" (bí non, xoài xanh), "Seeds" · "Hạt" (lạc, đậu xanh). Sáu thẻ, hai mỗi giỏ: bí non, xoài xanh (bài bốn), lạc (bài năm), đậu xanh (bài một), hoa sen, hoa giấy (bài này). Thẻ sai không vào giỏ; xếp hết sáu thẻ là xong.
> Ráp lại cả chủ đề: hạt mọc thành cây (bài một), cây có hoa thì hoa thành quả, trong quả có hạt (bài bốn), mình ăn hoa, quả, hạt (bài năm), hoa nhiều màu (bài này). Giỏ đầu giữ ý của bài này (hoa sen hồng, hoa giấy hồng).
> *(Lịch sử, giỏ SK-071 bước 2, 29/11 sáng tới 29/11 tối: ba giỏ "Pink flowers" (hoa sen, hoa giấy), "Yellow flowers" (hoa hướng dương), "No flowers" (rêu), bốn thẻ; không thêm được thẻ thứ năm, sáu cho ba giỏ màu mà không trùng loài với ảnh giỏ hay nhãn có chữ của giỏ. Đổi sang ba giỏ hoa · quả · hạt để thành bài ráp hình lớn. Ý "có cây không có hoa" (`all_plants_have_flowers`) còn ở ô Học "No flowers", câu q6; ý màu hoa ở giỏ đầu, câu q1, q4. Thẻ rêu, hướng dương bỏ (ảnh "Dùng lại hình"; grep 29/11 tối không bài nào trỏ `tray_moss`, `tray_sunflower` của bài này). Các dòng `>` dưới về giỏ màu giữ làm lịch sử.)*
> Thứ tự giỏ: "Flowers" trước (cánh hoa dễ thấy nhất, ý của bài), rồi "Fruits", "Seeds" là giỏ cuối. Lúc giỏ "Flowers" mở, chạm bí non thì thẻ về kệ.
> Ảnh giỏ khác thẻ: hoa bí vàng (`tray_pumpkin_flower` bài bốn, như giỏ "Yellow flowers" cũ), cà chua trên cây (`explore_eat_fruits` bài năm), hạt sen trắng (`tray_lotus_seeds` bài năm). Hạt sen là hạt của cây sen (thẻ hoa sen ở giỏ đầu): khác hẳn hình (hạt trắng ngà, không cánh), nên bé không ghép theo hình; còn gợi được "hoa sen rồi thành hạt sen".
> **Nhóm `limit` "No flowers" thành giỏ thật** (PM chốt qua đêm 29/11, Duy xem lại; TEMPLATE "Khay đã bỏ"): đó là ý chính một và chỗ sửa `all_plants_have_flowers`. *(Lượt trước, đã đổi 29/11 chiều:)* Giỏ này mở **đầu**: bé phải tự nhận ra rêu là cây mà không có hoa, và các thẻ hoa bị từ chối kèm `feedback` chỉ cánh hoa. Đặt cuối thì rêu tự vào giỏ cuối, bé không phải nghĩ.
> **Ba nhóm màu chỉ còn hai giỏ** (tối đa ba giỏ): giữ "Pink", "Yellow" (mỗi màu có thẻ và ảnh giỏ khác loài), bỏ nhóm "Red" (chỉ có một thẻ hoa phượng, không có ảnh hoa đỏ khác loài để làm ảnh giỏ). Ý "hoa nhiều màu" (ý chính hai, mục tiêu so màu) còn ở hai giỏ màu, `done`, câu q1, q4. Hoa phượng còn là lựa chọn câu q4 (ảnh quen từ *Thời tiết và các mùa*).
> **Bỏ thẻ hoa mai:** nhãn EN "Yellow apricot blossoms" chứa đúng tên giỏ "Yellow flowers" (nói đáp án), mà tên EN của hoa mai không bỏ được chữ "yellow" ("apricot blossom" là hoa khác loài). Giỏ vàng còn một thẻ (hướng dương). Bỏ hoa mai cũng hết lo "hoa đào cạnh hoa mai".
> Tên giỏ cùng dạng "X flowers" ở EN; VI "Không có hoa", "Hoa màu hồng", "Hoa màu vàng" (không viết "Hoa hồng": trùng tên hoa hồng). "No flowers" giữ đúng nhãn ô Học (một ý một nhãn).
> **Ảnh giỏ:** "No flowers" là dương xỉ của ô Học (`explore_no_flowers`, mục chép từ Discoverer; thẻ cũ `tray_fern` thành ảnh giỏ, số chỗ không đổi); thẻ còn lại là rêu, khác loài. "Pink flowers" là hoa mười giờ hồng của bài 4 (`explore_look`). "Yellow flowers" là hoa bí của bài 4 (`tray_pumpkin_flower`). Ô Học "Petals", "Shapes", "Colours" là thẻ (sen, hướng dương, hoa giấy) nên không làm ảnh giỏ.
> Khay cũ (lịch sử trước 29/11): ba nhóm Pink, Yellow, Red và nhóm `limit` No flowers (dương xỉ, rêu), bảy món, `fill_no_limit`.

### tray
id: 51014ca1-8e88-4bba-b50b-f4480a39a96b
type: sort_into_groups
version: 1
prompt.en: Put each one in its basket.
prompt.vi: Em xếp mỗi hình vào đúng giỏ nhé.
messages.start.en: Flower, fruit or seed? Look closely.
messages.start.vi: Hoa, quả hay hạt? Em nhìn kỹ nhé.
messages.done.en: Great! Flowers become fruits. Fruits hold seeds.
messages.done.vi: Tuyệt! Hoa thành quả. Trong quả có hạt.
> `prompt` sáu từ, `start` sáu từ, `done` bảy từ EN. `done` là ý của bài bốn ("hoa thành quả, trong quả có hạt"), nối bài bảy với cả chủ đề. Chữ mới **cần clip** EN và VI: `prompt`, `start`, `done`, ba nhãn giỏ, bốn thẻ mới (nhãn và `feedback`).

#### group tray_flowers
label.en: Flowers
label.vi: Hoa
color: cham
image.brief: Dùng lại hình `tray_pumpkin_flower` ở bài `cay-quanh-em/cay-co-hoa-re-than-la-hoa`. Từ khoá tìm ảnh (EN): pumpkin flower
image.alt.en: An open yellow flower on a vine
image.alt.vi: Bông hoa vàng đã nở trên dây

#### group tray_fruits
label.en: Fruits
label.vi: Quả
color: vang_hoe
image.brief: Dùng lại hình `explore_eat_fruits` ở bài `cay-quanh-em/rau-qua-ta-an-la-phan-nao-cua-cay`. Từ khoá tìm ảnh (EN): tomato plant fruit
image.alt.en: Tomatoes on the plant
image.alt.vi: Quả cà chua trên cây

#### group tray_seeds
label.en: Seeds
label.vi: Hạt
color: gi_dong
image.brief: Dùng lại hình `tray_lotus_seeds` ở bài `cay-quanh-em/rau-qua-ta-an-la-phan-nao-cua-cay`. Từ khoá tìm ảnh (EN): lotus seeds fresh; lotus seeds bowl
image.alt.en: White lotus seeds
image.alt.vi: Hạt sen trắng
> Ba tên giỏ một từ, số nhiều EN cùng dạng. Nhãn VI giỏ "Quả", "Hạt" có trong nhãn VI thẻ ở bài bốn, năm ("Quả xoài xanh", "Hạt lạc"); ở bài này nhãn thẻ VI bỏ chữ "quả", "hạt" ("Xoài xanh", "Lạc") để nhãn không nói tên giỏ. Hai thẻ hoa giữ "Hoa sen", "Hoa giấy" (tên gọi tự nhiên, như giỏ "Hoa màu hồng" cũ).

#### item tray_pumpkin
label.en: Young pumpkin
label.vi: Bí non
group: tray_fruits
image.brief: Dùng lại hình `q4_pumpkin` ở bài `cay-quanh-em/cay-co-hoa-re-than-la-hoa`. Từ khoá tìm ảnh (EN): young pumpkin on vine
image.alt.en: A small pumpkin on the vine
image.alt.vi: Quả bí non trên dây
feedback.en: Look! It grew where a flower was.
feedback.vi: Em nhìn kìa, nó lớn lên từ chỗ bông hoa.

#### item tray_lotus
label.en: Lotus
label.vi: Hoa sen
group: tray_flowers
image.brief: Dùng lại hình `w1_lotus` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): pink lotus flower pond
image.alt.en: A lotus flower on a pond
image.alt.vi: Bông hoa sen trên mặt ao
feedback.en: Look at its big, soft petals.
feedback.vi: Em nhìn những cánh to, mềm kia nhé.

#### item tray_peanuts
label.en: Peanuts
label.vi: Lạc
group: tray_seeds
image.brief: Dùng lại hình `tray_peanuts` ở bài `cay-quanh-em/rau-qua-ta-an-la-phan-nao-cua-cay`. Từ khoá tìm ảnh (EN): peanuts in shell; raw peanuts shelled
image.alt.en: Peanuts in their shells
image.alt.vi: Lạc còn nguyên vỏ
feedback.en: Could a new plant grow from these?
feedback.vi: Cây mới có mọc lên từ những thứ này không?

#### item tray_mango
label.en: Green mango
label.vi: Xoài xanh
group: tray_fruits
image.brief: Dùng lại hình `tray_green_mango` ở bài `co-the-cua-em/nem-va-so`. Từ khoá tìm ảnh (EN): green mango whole unripe
image.alt.en: A green mango
image.alt.vi: Quả xoài xanh
feedback.en: What is inside it? A big stone!
feedback.vi: Bên trong nó có gì? Một cái hột to!

#### item tray_bougainvillea
label.en: Bougainvillea
label.vi: Hoa giấy
group: tray_flowers
image.brief: Dùng lại hình `explore_bougainvillea` (ảnh nhiều màu mới, SK-164). Từ khoá tìm ảnh (EN): multicolor bougainvillea wall
image.alt.en: Pink and white flowers among green leaves
image.alt.vi: Hoa hồng và trắng giữa những lá xanh
feedback.en: Look at the bright bunches of colour.
feedback.vi: Em nhìn những chùm màu rực rỡ nhé.

#### item tray_beans
label.en: Mung beans
label.vi: Đậu xanh
group: tray_seeds
image.brief: Dùng lại hình `explore_seeds` ở bài `cay-quanh-em/cay-moc-len-tu-hat`. Từ khoá tìm ảnh (EN): mung bean seeds
image.alt.en: Small mung beans
image.alt.vi: Đậu xanh nhỏ
feedback.en: Plant these, and what will grow?
feedback.vi: Gieo xuống đất thì cái gì mọc lên?
> `feedback` sáu tới tám từ EN, gợi chỗ cần nhìn (cánh, chùm, chỗ hoa cũ) hay việc cần nghĩ (cây mới mọc lên, bên trong có gì), không chứa chữ của tên giỏ đúng ở EN lẫn VI ("flower", "hoa"; "fruit", "quả"; "seed", "hạt"). Câu bí non nói "where a flower was" và câu VI "chỗ bông hoa": có chữ của giỏ đầu, không phải giỏ đúng (giỏ "Fruits"), nên gợi đường nghĩ "hoa thành quả" mà không nói đáp án. Câu xoài xanh dùng "stone" · "hột" (hột xoài) thay chữ "seed" · "hạt". Hai thẻ hoa thuộc giỏ đầu, không bao giờ bị từ chối (vẫn cần `feedback`); bí non, xoài xanh bị chạm sai khi giỏ "Flowers" mở; lạc, đậu xanh khi giỏ "Flowers" hay "Fruits" mở.
> Câu thẻ hoa giấy không nói "cánh" (phần màu là lá bắc; chủ đề chỉ nói "hoa giấy").
> [CẦN KIỂM] Lạc (đậu phộng): vỏ là quả, nhân là hạt; ảnh có cả lạc còn vỏ và nhân bóc vỏ, nhãn "Peanuts" · "Lạc" nói phần nhân. Đậu xanh là hạt (bài một, `explore_seeds`). Hột xoài là hạt của quả xoài.
> Bỏ thẻ hoa phượng (`tray_flame`), hoa mai (`tray_apricot`) từ SK-071 bước 2; bỏ rêu (`tray_moss`), hướng dương (`tray_sunflower`) 29/11 tối. Đã grep cả `content/`: không chỗ nào trỏ khoá thẻ của bài này.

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
version: 2
dok: 1
> dựa trên ô Petals (câu chính "A lotus has big, soft pink petals."; ý chính 3 "Petals are big and soft."; hình sen hồng)
> SK-164 (R vòng 1, 11/12): dựng lại theo ý chính ba mới. Câu cũ "We pick the flowers we see in parks." (Sai, dựa `fact` hoa héo) bỏ cùng ý chính ba cũ. Câu mới vẫn `true_false` DOK 1 đáp án Sai; đổi điều được hỏi nên `version` 1 thành 2. Giữ `id`.
prompt.en: These petals are hard and grey.
prompt.vi: Những cánh hoa này cứng và màu xám.
image.brief: Dùng lại hình `explore_look` ở bài `cay-quanh-em/cay-co-hoa-re-than-la-hoa` (hoa mười giờ hồng, cánh mềm, thấy rõ ở ảnh; không dùng ảnh sen vì sen đã nhiều chỗ). Từ khoá tìm ảnh (EN): Portulaca grandiflora. Thay `q3` cũ (luống hoa) trong JSON; luống hoa chuyển sang đáp án q5.
image.alt.en: A pink and white flower with thin green leaves
image.alt.vi: Bông hoa hồng và trắng với lá xanh mảnh
answer: false
hint.en: Look at the colour of the petals.
hint.vi: Em nhìn màu của các cánh hoa nhé.
explanation_correct.en: These petals are soft and pink.
explanation_correct.vi: Những cánh hoa này mềm và màu hồng.
explanation_wrong.en: This is false. These petals are soft.
explanation_wrong.vi: Câu này sai. Những cánh hoa này mềm.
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
> SK-164 (R vòng 1, 11/12): dựng lại. Câu cũ "Leave a flower on its plant. What can it become?" (hoa thành quả, miễn K10, gắn ý chính ba cũ "ngắm hoa, không hái") bỏ cùng ý chính ba cũ. Câu mới nối ý chính hai ("nhiều màu"), ô Colours: bé chọn hình có nhiều màu trong ba hình, đáp án quyết định bằng dấu hiệu thấy được (một màu hay nhiều màu). `single_choice` ba lựa chọn, DOK 2, giữ `id`; đổi điều được hỏi và lựa chọn nên `version` 1 thành 2. Đáp án đúng ở chỗ một trong file. Ý "hoa thành quả" vẫn ở bài 4 và Chơi bài này (`messages.done`), không còn gánh bằng câu Quiz.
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
> Câu misconception (`all_plants_have_flowers`), DOK 2: bé vừa xem nhiều hoa đẹp dễ nghĩ cây nào cũng có hoa và chạm Đúng. Bé áp ô No flowers và kệ Chơi để bác câu nói. Câu chỉ kiểm một việc. Từ SK-070 lô 3 gợi ý ("damp, shady forest floor") không còn ví dụ một ô No flowers đỡ; bé dựa vào ảnh dương xỉ ở nền rừng và câu chính ô đó. `fact` ô No flowers không nói ý sửa (Quyết định 26).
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
- **Màu:** Học: cánh hoa `cham`, nhiều hình `vang_hoe`, nhiều màu `nau_dat`, không có hoa `gi_dong`. Giỏ: không có hoa `gi_dong`, hoa màu hồng `cham`, hoa màu vàng `vang_hoe` (nhóm "Red" `nau_dat` và nhóm `limit` `do_son` cũ đã bỏ).
- **Màn giỏ SK-081 (29/11 tối, bài ráp hình lớn), không ảnh mới:** giỏ "Flowers" (hoa bí `tray_pumpkin_flower` bài bốn; mục `tray.tray_yellow` đổi khoá thành `tray.tray_flowers`, cùng ảnh, cùng crop), "Fruits" (cà chua `explore_eat_fruits` bài năm, mục mới `tray.tray_fruits`), "Seeds" (hạt sen `tray_lotus_seeds` bài năm, mục mới `tray.tray_seeds`); thẻ hoa sen, hoa giấy giữ; thẻ mới bí non (`q4_pumpkin` bài bốn), xoài xanh (`tray_green_mango` của *Cơ thể của em* bài sáu), lạc (`tray_peanuts` bài năm), đậu xanh (`explore_seeds` bài một), crop vuông. Bỏ `tray.tray_pink`, `tray.tray_no_flowers`, `tray.tray_moss`, `tray.tray_sunflower`. Số chỗ dùng ảnh: hoa sen sáu, hoa giấy bốn (không đổi, quá luật 7 từ trước; SK-077); `explore_sunflower` còn sáu (bỏ thẻ); `explore_no_flowers` còn ba (bỏ giỏ); bốn ảnh thẻ mới và ba ảnh giỏ mỗi ảnh một chỗ.
- *(Lịch sử)* **Màn giỏ (SK-071 bước 2, 29/11):** giỏ "No flowers" là dương xỉ `explore_no_flowers` (thẻ cũ `tray_fern` thành ảnh giỏ, cùng ảnh, cùng crop; thẻ: rêu `explore_wall`); giỏ "Pink flowers" là hoa mười giờ hồng `cay-quanh-em/cay-co-hoa-re-than-la-hoa` `explore_look` (thẻ: hoa sen, hoa giấy); giỏ "Yellow flowers" là hoa bí `cay-quanh-em/cay-co-hoa-re-than-la-hoa` `tray_pumpkin_flower` (thẻ: hướng dương). Ảnh giỏ khung vuông; màu giỏ phải thấy rõ (hồng, vàng). Bỏ thẻ hoa phượng (`explore_summer`, còn ở q4), hoa mai (`explore_tet`). Không ảnh mới. Dòng "Ảnh dùng lại" và "Ảnh khó … kệ Chơi" ở trên là trước SK-071.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; chốt sau khi phiên chính chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `explore_no_flowers` dương xỉ (chép mục Discoverer) | ô Học, giỏ "No flowers", từ `fern`, thẻ thưởng | 4 (từ trước, thẻ cũ thành giỏ; SK-077) |
  | `con-vat-nuoi-trong-nha/w1_lotus` hoa sen | w3, ô Học, thẻ, q1, q4, từ `petal` | 6 (từ trước; SK-077) |
  | `explore_sunflower` hướng dương | ô Học, thẻ, q1, q2, q4, q5, từ `bloom` | 7 (từ trước; SK-077) |
  | `explore_bougainvillea` hoa giấy | ô Học, thẻ, q1, từ `colour` | 4 (từ trước; SK-077) |
  | `nhung-noi-song-nho-xiu/explore_wall` rêu | thẻ | 1 |
  | `cay-co-hoa-re-than-la-hoa/explore_look` hoa mười giờ | giỏ "Pink flowers" | 1 |
  | `cay-co-hoa-re-than-la-hoa/tray_pumpkin_flower` hoa bí | giỏ "Yellow flowers" | 1 |
  | `mua-xuan-va-mua-he/explore_summer` hoa phượng | q4 | 1 (trước hai) |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (petal, colour). Chơi `sort_into_groups` (SK-081, 29/11 tối, bài ráp hình lớn): ba giỏ (`tray_flowers`, `tray_fruits`, `tray_seeds`, theo thứ tự mở), sáu thẻ (hai, hai, hai), không món bẫy; `thinking_tool: cluster` ở frontmatter. Khởi động `single_choice` (w1, hai lựa chọn), `true_false` (w2 Sai, w3 Đúng). Quiz `single_choice` (q1, q4, q5; ba lựa chọn), `true_false` (q2 Đúng, q3 Sai, q6 Sai). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`all_plants_have_flowers`). Không có `labels` ở câu `true_false`.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Flowers" mở; chạm Bí non → thẻ về kệ, đọc `feedback` ("Look! It grew where a flower was."); chạm Hoa sen, Hoa giấy → giỏ đóng, giỏ "Fruits" mở; chạm Lạc → về kệ, đọc "Could a new plant grow from these?"; chạm Bí non, Xoài xanh → giỏ "Seeds" mở; chạm Lạc, Đậu xanh → `done` và mũi tên sang Quiz.
- *(Lịch sử)* Chơi 29/11 sáng tới tối: ba giỏ `tray_pink`, `tray_yellow`, `tray_no_flowers`, bốn thẻ.
- **Khay cũ (lịch sử, `fill_no_limit`, SK-072):** ba nhóm màu `required`, nhóm `limit` No flowers, bảy món; ví dụ kiểm cũ không còn dùng.
- **Khoá Chơi đổi 29/11 (SK-071 bước 2):** nhóm `limit` `tray_no_flowers` thành giỏ thật (mở đầu); thẻ `tray_fern` thành ảnh giỏ `tray_no_flowers` (cùng ảnh `explore_no_flowers`); bỏ nhóm `tray_red`, thẻ `tray_flame`, `tray_apricot`; nhãn giỏ `tray_pink`, `tray_yellow` đổi thành "Pink flowers", "Yellow flowers".
- **Khởi động trỏ:** w1 → `cay-quanh-em/la-cay-nhieu-hinh-nhieu-co` (bài 6 phải có id trước), w2 → `cay-quanh-em/cay-to-re-than-canh-la`, w3 → `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he` (đã có id).
- **Hình chép từ Discoverer:** ô `explore_no_flowers` dùng `fern` của `khung-long/trai-dat-rat-lau-ve-truoc`; file chọn ảnh chép mục.
- **Từ EN có thể ngoài Starters/Movers:** petal, colour, bloom, fern, moss, sunflower, bougainvillea, peach blossoms, yellow apricot blossoms, thorns, damp, shady.
