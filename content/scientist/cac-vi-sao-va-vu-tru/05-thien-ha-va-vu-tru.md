---
id: b557c075-402f-4fae-a19e-f0eb0fe01d00
topic: cac-vi-sao-va-vu-tru
slug: thien-ha-va-vu-tru
order: 5
stage: core
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: spectrum
---

## Tiêu đề
en: Galaxies and the universe
vi: Thiên hà và vũ trụ
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (bài 5).
> SK-130 (07/12): viết lại theo K1–K16, nháp AI, chưa người duyệt.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-103, ngày 03/12/2026 (người soạn bài 5–8). Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can compare galaxy shapes and describe how big the universe is.
vi: Em so sánh được các hình dạng thiên hà và mô tả được vũ trụ rộng lớn thế nào.
> G1–G5: tên bài là một phần của tự nhiên (thiên hà, vũ trụ), không người, không nước, không dụng cụ. Kính thiên văn chỉ là cách ta biết (đoạn bốn), không làm ý chính.
> Ranh giới (`_topic.md`): bài 4 dừng ở dải Ngân Hà (một `fact` về hai đám Mây Ma-gien-lăng); bài này đi ra ngoài: thiên hà khác, hình dạng, nhóm và đám thiên hà, vũ trụ. Không dùng từ "năm ánh sáng" (bài 6); khoảng cách nói bằng "far beyond". Không nói Vụ Nổ Lớn, vũ trụ nở ra (bài 8). `galaxy` không là từ core lần nữa (Scientist #1 bài 3); từ core là bốn từ mới ở mức sâu hơn.

## Ý chính
1.en: Galaxies come in different shapes, some smooth and some messy.
1.vi: Thiên hà có nhiều hình dạng, có cái trơn, có cái lộn xộn.
2.en: Gravity pulls galaxies into groups, and some groups are huge.
2.vi: Trọng lực kéo các thiên hà lại thành nhóm, có nhóm rất lớn.
3.en: The universe holds countless galaxies, and ours is just one.
3.vi: Vũ trụ có vô số thiên hà, và thiên hà của ta chỉ là một.
> K1–K16 (SK-130, 07/12): bậc dựng lại (K14 vượt trần vì tên riêng Andromeda, Mây Ma-gien-lăng nằm ở đáp án q3; phải đổi q3); trước trượt 15/16 (chỉ K7 đạt) → sau 0/16; K14 = 4 (universe, elliptical, irregular, galaxy cluster). Ghi chú: "spiral" là từ thường, bài tả bằng "curving arms, like a pinwheel" và không gọi tên; Andromeda là tên riêng không còn là đáp án Quiz (tên riêng chỉ tính khi Quiz hỏi); K4: vệt mờ ↔ đèn thành phố nhìn từ xa, trọng lực ↔ nước mưa chảy vào ao, nhóm/đám ↔ làng/thành phố, hình dạng ↔ chong chóng/quả trứng; "countless" lấy mốc từ `fact` hạt cát ở đoạn bốn; K16: bỏ "billions of years", "dozens", "thousands" ở đoạn ba và "billions" ở đoạn năm.
> Ý chính EN mười, mười, mười từ; mỗi ý một điều, ý hai và ba không có thuật ngữ (ý ba còn "universe", che đi vẫn hiểu).
> Ghép ý chính với câu đầu đoạn đọc (đếm tay, máy kiểm lại): ý một ↔ đoạn hai ("Do all galaxies have the same shape?": galaxies, shape); ý hai ↔ đoạn ba ("Rain runs into a pond because gravity pulls it.": gravity, pull); ý ba ↔ đoạn năm ("So space is full of countless galaxies.": galaxies, countless). Đoạn một ("On a dark night, you may see a faint smudge.") và đoạn bốn ("But is a dark patch of sky really empty?") không ghép ý chính; câu đầu hai đoạn đó chung nhiều nhất một từ với một ý.

## Khởi động

> Hai câu, khác dạng: w1 `true_false` ôn bài 4 (mọi sao ta thấy đều thuộc Ngân Hà; nền cho đoạn một: vệt mờ Tiên Nữ thì **không**), w2 `fill_blank_bank` ôn Scientist #1 bài 2 (mọi vật có khối lượng đều kéo nhau; nền cho đoạn ba: trọng lực gom thiên hà). DOK một. Giãn cách: bài 4 khoảng một ngày, Scientist #1 bài 2 khoảng hai tuần.

### w1
id: b1440c15-ef0f-45a7-bce7-cc0c2f0dc0ff
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cac-vi-sao-va-vu-tru/dai-ngan-ha
prompt.en: Every star you can see at night belongs to the Milky Way.
prompt.vi: Mọi ngôi sao em thấy ban đêm đều thuộc dải Ngân Hà.
image.brief: Dùng lại hình `read_p2` ở bài `cac-vi-sao-va-vu-tru/dai-ngan-ha`. Từ khoá tìm ảnh (EN): Sagittarius star field Hubble Milky Way
image.alt.en: A crowded field of countless stars
image.alt.vi: Một vùng trời chen kín vô số ngôi sao
answer: true
hint.en: Think about the stars you see when you look out of the disc.
hint.vi: Em nghĩ tới những ngôi sao em thấy khi nhìn ra ngoài cái đĩa.
explanation_correct.en: Yes. We live inside the Milky Way, so its stars are all around us.
explanation_correct.vi: Đúng rồi. Ta sống bên trong dải Ngân Hà, nên các ngôi sao của nó ở khắp quanh ta.
explanation_wrong.en: It is true. We live inside our galaxy, so its stars are all around us.
explanation_wrong.vi: Câu này đúng. Ta sống bên trong thiên hà của mình, nên các ngôi sao của nó ở khắp quanh ta.
feedback_false.en: Even the stars far from the band are in our galaxy.
feedback_false.vi: Cả những ngôi sao ở xa dải sáng cũng thuộc thiên hà của ta.

### w2
id: 60fbe45d-f97e-4ee1-ad54-41d449e7ecdc
format: fill_blank_bank
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p1` ở bài `he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat`.
image.alt.en: Balls falling towards Earth from four sides
image.alt.vi: Những quả bóng rơi về phía Trái Đất từ bốn phía
sentence.en: Everything with {1} pulls on everything else by gravity.
sentence.vi: Mọi vật có {1} đều kéo mọi vật khác bằng trọng lực.
answers: w2_mass
hint.en: Think about what makes a huge boulder so heavy.
hint.vi: Em nghĩ xem điều gì làm tảng đá lớn nặng đến vậy.
explanation_correct.en: Yes. Gravity comes from mass, so even whole galaxies pull on each other.
explanation_correct.vi: Đúng rồi. Trọng lực đến từ khối lượng, nên cả các thiên hà cũng kéo nhau.
explanation_wrong.en: The word is mass. Everything with mass pulls on everything else.
explanation_wrong.vi: Từ cần điền là khối lượng. Mọi vật có khối lượng đều kéo mọi vật khác.
> Bốn thẻ mượn bốn thẻ từ câu q1 của Scientist #1 bài 2 (cùng là ảnh chụp thật). Hình câu hỏi app ẩn.

#### bank w2_mass
label.en: mass
label.vi: khối lượng
image.brief: Dùng lại hình `q1_mass` ở bài `he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat`. Từ khoá tìm ảnh (EN): large boulder meadow
image.alt.en: A huge boulder sitting in a meadow
image.alt.vi: Một tảng đá lớn nằm giữa đồng cỏ

#### bank w2_force
label.en: force
label.vi: lực
feedback.en: Gravity is a force. What must an object have to pull?
feedback.vi: Trọng lực là một lực. Vật phải có gì thì mới kéo được?
image.brief: Dùng lại hình `q1_force` ở bài `he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat`. Từ khoá tìm ảnh (EN): kites flying strings pulling
image.alt.en: A line of kites pulling hard on a string
image.alt.vi: Một dây diều đang kéo căng

#### bank w2_horizon
label.en: horizon
label.vi: đường chân trời
feedback.en: The horizon is where land or sea meets the sky.
feedback.vi: Đường chân trời là nơi đất hay biển gặp bầu trời.
image.brief: Dùng lại hình `q1_horizon` ở bài `he-mat-troi-va-trong-luc/lam-sao-biet-trai-dat-tron` (mục gốc; bản ở bài `trong-luc-giu-ta-tren-mat-dat` là `same_as`, trỏ thẳng để giữ `same_as` một bước).
image.alt.en: A calm sea meeting the sky
image.alt.vi: Mặt biển lặng gặp bầu trời

#### bank w2_shadow
label.en: shadow
label.vi: bóng
feedback.en: A shadow is a dark patch where light is blocked.
feedback.vi: Bóng là mảng tối ở chỗ ánh sáng bị chắn.
image.brief: Dùng lại hình `q1_shadow` ở bài `he-mat-troi-va-trong-luc/lam-sao-biet-trai-dat-tron` (mục gốc; trỏ thẳng để giữ `same_as` một bước).
image.alt.en: A tree's long shadow on the grass
image.alt.vi: Bóng dài của cái cây trên bãi cỏ

## Đọc

> Câu hỏi trục: Is the Milky Way all there is? · Dải Ngân Hà có phải là tất cả không?
> Năm đoạn, một trăm bảy mươi chín từ EN (đếm tay 07/12: ba mươi lăm, bốn mươi mốt, ba mươi tám, ba mươi ba, ba mươi hai), mỗi câu tối đa mười hai từ (không câu nào 13–15 từ nên không cần dòng lý do). Ký tự EN (bỏ `**`, `{key}`, đếm tay): khoảng 167 · 236 · 215 · 186 · 165, dài nhất đoạn hai 236 (≤ 241). VI khoảng 229 · 248 · 226 · 197 · 170, dài nhất đoạn hai 248 (≤ 254; đếm tay từng câu). Mỗi đoạn ≤ một con số lớn (chỉ đoạn bốn có "thousands", kèm mốc hạt cát ở `fact`); hai đoạn liền nhau không cùng có số lớn. Máy đếm lại.
> Mạch: một vệt mờ trên trời đêm là cả một thiên hà khác (đoạn một) → thiên hà có nhiều hình dạng (hai) → trọng lực gom thiên hà thành nhóm, đám (ba) → một mảng trời trông trống cũng đầy thiên hà (bốn) → không gian đầy vô số thiên hà, dải Ngân Hà chỉ là một: trả lời câu hỏi trục (năm). Từ nối giữa đoạn: "But" (bốn), "So" (năm); câu hỏi dẫn ở đoạn hai và đoạn bốn.
> Dừng lại nghĩ sau đoạn ba: kính thiên văn nhìn lâu vào một mảng trời trông trống trơn thì thấy gì; đoạn bốn trả lời. Không chấm (D6).
> Từ in đậm: elliptical, irregular (đoạn hai), clusters (đoạn ba), universe (đoạn năm). Mỗi từ được tả bằng lời thường ở câu trước rồi mới gọi tên (K3).
> Hình: ba ảnh thật (Tiên Nữ chụp từ mặt đất, Bộ Năm Stephan của Webb, trường sâu đầu tiên của Webb) và hai sơ đồ giấy cắt (ba hình dạng thiên hà; vũ trụ đầy thiên hà).

### read
id: dd1202d3-fbd7-4250-834c-68a4f866a8d5
type: read_passage
version: 1
stop.after: 3
stop.question.en: A telescope stares at a tiny, empty-looking patch of sky. What will it find?
stop.question.vi: Một kính thiên văn nhìn thật lâu vào một mảng trời nhỏ xíu, trông như trống trơn. Nó sẽ tìm thấy gì?

#### paragraph read_p1
text.en: On a dark night, you may see a faint smudge. It is not a star. It is Andromeda, a galaxy far beyond ours. Its many stars blur into one glow, like city lights far away.
text.vi: Vào một đêm tối trời, em có thể thấy một vệt sáng mờ. Đó không phải một ngôi sao. Đó là Tiên Nữ, một thiên hà ở rất xa bên ngoài thiên hà của ta. Rất nhiều ngôi sao của nó hoà thành một vệt sáng, như ánh đèn thành phố nhìn từ xa.
image.brief: [ảnh] Thiên hà Tiên Nữ (M31) chụp từ mặt đất (Taavi Niittee, CC0): bầu dục nghiêng thuôn dài, lõi vàng, viền xanh lam mờ, hai thiên hà nhỏ đi kèm, nền sao; cắt 1,25:1 để dùng ở đoạn đọc, lựa chọn q3 (4:5) và thẻ xếp bài 6 (1:1). Không chữ, không nhãn. **Khác** ảnh tử ngoại GALEX ở thẻ thưởng. Từ khoá tìm ảnh (EN): Andromeda Galaxy M31 telescope photo
image.alt.en: A long, fuzzy oval of light among stars
image.alt.vi: Một vệt sáng bầu dục mờ nhoè giữa các vì sao
> [CẦN KIỂM] (1) Ở nơi trời rất tối, thiên hà Tiên Nữ thấy được bằng mắt thường như một vệt mờ (rõ nhất từ nửa phía bắc, thấy được từ phần lớn nửa phía nam, thấp trên trời). (2) Tiên Nữ có khoảng một nghìn tỉ ngôi sao (NASA); chữ cho trẻ nói "billions" cho an toàn. Nguồn (chưa mở): NASA Science, "Andromeda Galaxy (M31)", https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-31/ . Đoạn một không nói khoảng cách bằng năm ánh sáng (để bài 6). Mục (2) không còn trong chữ (đã bỏ "billions of stars" khỏi đoạn một, K16).
> [CẦN KIỂM] (SK-130, so sánh mới) Các ngôi sao của một thiên hà xa hoà thành một vệt mờ, như ánh đèn một thành phố nhìn từ xa hoà thành một quầng sáng. Đúng ở điểm "ở xa thì mắt không tách được từng điểm sáng"; khác ở chỗ đèn thành phố gần hơn nhiều. Nguồn (chưa mở): NASA, "Hubble's High-Definition Panoramic View of the Andromeda Galaxy" (2015).

#### paragraph read_p2
text.en: Do all galaxies have the same shape? No! Some, like ours, have curving arms, like a pinwheel. Some are smooth ovals, like an egg. We call these **elliptical**{elliptical} galaxies. Some are messy, with no clear shape. We call these **irregular**{irregular} galaxies.
text.vi: Mọi thiên hà có cùng một hình không? Không! Có thiên hà, như của ta, có nhánh cong như chong chóng. Có thiên hà là khối bầu dục trơn như quả trứng. Ta gọi đó là thiên hà elip. Có thiên hà lộn xộn, không có hình rõ. Ta gọi đó là thiên hà không đều.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung ngang nền vũ trụ chàm sẫm, ba thiên hà cỡ gần bằng nhau xếp một hàng ngang: trái là thiên hà xoắn ốc nhìn từ trên (lõi vàng nhạt, nhánh kem và xanh lam nhạt, lấm tấm chấm sao xanh); giữa là một khối bầu dục trơn vàng cam nhạt, sáng dần vào giữa, không nhánh; phải là một mảng sao lộn xộn xanh lam và hồng nhạt, không hình rõ. Không mũi tên, không chữ, không nhãn, không số. Từ khoá tìm ảnh (EN): galaxy types spiral elliptical irregular
image.alt.en: A spiral, a smooth oval and a shapeless galaxy
image.alt.vi: Một thiên hà xoắn ốc, một khối bầu dục trơn và một thiên hà không hình rõ
> [CẦN KIỂM] (1) Thiên hà xoắn ốc có nhánh chứa nhiều khí, bụi và sao trẻ xanh; thiên hà elip phần lớn là sao già, ít khí, ít sao mới; thiên hà không đều không có hình rõ. (2) Cách chia ba loại theo Hubble là đơn giản hoá (còn thiên hà dạng thấu kính). Nguồn (chưa mở): NASA Science, "Galaxies", https://science.nasa.gov/universe/galaxies/ ; NASA Hubble, "Galaxy types". Giọng đọc: nghe thử "elip". (SK-130: chữ không còn nói "gas, dust, young stars", "old stars"; chỉ còn hình dạng.)
> [CẦN KIỂM] (SK-130, so sánh mới) Thiên hà xoắn ốc có nhánh cong như cái chong chóng; thiên hà elip bầu dục trơn như quả trứng. So sánh về hình dạng, không về cách quay hay cấu tạo; đúng ở điểm nhìn từ trên xuống. Nguồn (chưa mở): NASA Hubble, "Galaxy types".

#### paragraph read_p3
text.en: Rain runs into a pond because gravity pulls it. Gravity pulls galaxies together too. Our Milky Way is in a small group, like a village. Some groups are like big cities, packed with galaxies. We call these **clusters**{galaxy_cluster}.
text.vi: Nước mưa chảy vào ao vì trọng lực kéo nó xuống. Trọng lực cũng kéo các thiên hà lại gần nhau. Dải Ngân Hà nằm trong một nhóm nhỏ, như một ngôi làng. Có những nhóm lớn như thành phố, chật kín thiên hà. Ta gọi đó là đám thiên hà.
image.brief: [ảnh] Bộ Năm Stephan chụp bằng kính Webb (NASA, ESA, CSA, STScI; Commons ghi phạm vi công cộng, tác phẩm NASA): năm thiên hà sát nhau, hai thiên hà ở giữa đang va vào nhau, nền sao; bản không chữ, cắt 1,2:1 giữ đủ năm thiên hà. Từ khoá tìm ảnh (EN): Stephan's Quintet Webb
image.alt.en: Five galaxies close together, two of them colliding
image.alt.vi: Năm thiên hà ở sát nhau, hai thiên hà đang va vào nhau
> [CẦN KIỂM] (1) Nhóm Địa phương có khoảng tám mươi thiên hà đã biết (phần lớn là thiên hà lùn); "dozens" là cách nói cho trẻ. (2) Đám thiên hà có hàng trăm tới hàng nghìn thiên hà, được trọng lực giữ lại. (3) Tiên Nữ và Ngân Hà: NASA (năm hai nghìn không trăm mười hai) dự đoán va chạm sau khoảng bốn tỉ năm; nghiên cứu năm hai nghìn không trăm hai mươi lăm (Sawala và cộng sự, Nature Astronomy) ước chỉ khoảng năm mươi phần trăm khả năng nhập làm một trong mười tỉ năm tới. Vì vậy chữ cho trẻ nói "may merge, billions of years from now". Nguồn (chưa mở): NASA, "NASA's Hubble Shows Milky Way is Destined for Head-on Collision" (2012); Nature Astronomy (2025). (SK-130: chữ đã bỏ "dozens", "thousands", "merge" khỏi đoạn ba (K15, K16); mục (1) (3) trên không còn trong chữ, giữ để biết nguồn.)
> [CẦN KIỂM] (SK-130, so sánh mới) (a) Nước mưa chảy xuống ao vì trọng lực kéo; trọng lực cũng gom thiên hà. Đúng ở điểm "cùng một lực kéo"; khác ở quy mô. (b) Nhóm nhỏ ≈ ngôi làng, đám thiên hà ≈ thành phố lớn: so sánh về số lượng thành viên, không về kích thước thật (bé có thể nghĩ thiên hà nhỏ như nhà; câu chỉ nói "packed with galaxies"). Người duyệt xem. Nguồn (chưa mở): NASA Science, "Galaxies".

#### think read_think_galaxies
label.en: Thousands of faraway galaxies
label.vi: Hàng nghìn thiên hà ở rất xa
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung tròn nền chàm sẫm: kín khung là hàng trăm thiên hà nhỏ xíu đủ hình (xoắn ốc, bầu dục, vệt cong) màu vàng nhạt, cam, xanh lam nhạt. Không mũi tên, không chữ. Ba lựa chọn Dừng lại nghĩ cùng khung tròn, cùng nền. Từ khoá tìm ảnh (EN): deep field many galaxies
image.alt.en: A dark circle packed with tiny galaxies
image.alt.vi: Khung tối chật kín những thiên hà nhỏ xíu

#### think read_think_dark
label.en: Nothing, just darkness
label.vi: Không có gì, chỉ toàn bóng tối
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn: nền chàm sẫm trơn, không một chấm nào. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): empty dark sky
image.alt.en: A plain dark circle with nothing in it
image.alt.vi: Khung tròn tối trơn, không có gì

#### think read_think_stars
label.en: A few nearby stars
label.vi: Vài ngôi sao ở gần
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn: ba bốn ngôi sao giấy sáng có quầng rải thưa trên nền chàm. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): few bright stars dark sky
image.alt.en: A dark circle with a few bright stars
image.alt.vi: Khung tròn tối có vài ngôi sao sáng
> Ba hình là kết quả, không chấm; đoạn bốn trả lời. Câu hỏi hai câu, mười và bốn từ; lựa chọn dài nhất bốn từ.

#### paragraph read_p4
text.en: But is a dark patch of sky really empty? Scientists once pointed a space telescope at one for hours. The picture filled with thousands of galaxies! Almost every speck was a whole galaxy.
text.vi: Nhưng một mảng trời tối có thật sự trống không? Các nhà khoa học từng hướng một kính thiên văn vũ trụ vào đó nhiều giờ. Bức ảnh hiện ra hàng nghìn thiên hà! Gần như mỗi chấm sáng là cả một thiên hà.
image.brief: [ảnh] Trường sâu đầu tiên của kính Webb, đám thiên hà SMACS 0723 (NASA, ESA, CSA, STScI; phạm vi công cộng): nền đen kín các thiên hà nhỏ đủ màu, vài vệt cong sáng; bản không chữ, cắt 1,3:1 (đoạn đọc 3:2, hình câu q4 4:3). Từ khoá tìm ảnh (EN): Webb First Deep Field SMACS 0723
image.alt.en: Thousands of tiny galaxies filling a dark patch
image.alt.vi: Hàng nghìn thiên hà nhỏ xíu phủ kín một mảng tối
fact.en: Hold a grain of sand at arm's length. It covers a patch of sky this big!
fact.vi: Em thử giơ một hạt cát ra xa hết cánh tay. Hạt cát che một mảng trời cỡ chừng này!
> SK-130 vòng 2, `rubric_lead_sentence`: câu đầu đoạn bốn "But is a dark patch of sky really empty?" là câu hỏi dẫn (không phải dạng định nghĩa "X is Y"); máy đọc nhầm vì có "is ... patch". Câu không có thuật ngữ mới (K1 đạt).
> [CẦN KIỂM] (1) Ảnh trường sâu đầu tiên của Webb (tháng Bảy năm hai nghìn không trăm hai mươi hai) phơi tổng cộng khoảng mười hai tiếng rưỡi, có hàng nghìn thiên hà, mảng trời cỡ một hạt cát giơ ra xa một cánh tay. (2) Trước đó, ảnh trường sâu Hubble (năm một nghìn chín trăm chín mươi lăm) cũng thấy khoảng ba nghìn thiên hà trong một mảng trời "trống". Nguồn (chưa mở): NASA, "NASA's Webb Delivers Deepest Infrared Image of Universe Yet" (2022), https://science.nasa.gov/missions/webb/ ; NASA Hubble, "Hubble Deep Field". `fact` không trùng `fact` thẻ thưởng. Câu q4 dùng lại ảnh này.

#### paragraph read_p5
text.en: So space is full of countless galaxies. Our Milky Way is just one. All the galaxies, and the space between them, make up the **universe**. We can see only part of it.
text.vi: Vậy không gian đầy vô số thiên hà. Dải Ngân Hà của ta chỉ là một. Mọi thiên hà và khoảng không ở giữa hợp lại thành vũ trụ. Ta chỉ thấy được một phần của nó.
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung ngang nền vũ trụ chàm sẫm: rải khắp khung là vài chục thiên hà nhỏ đủ dạng (xoắn ốc, bầu dục trơn, mảng không đều) ở nhiều cỡ và nhiều góc nghiêng, một số tụ thành từng đám; mép khung không có viền (vũ trụ không có bờ trong hình). Không đánh dấu thiên hà nào, không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): many galaxies across universe illustration
image.alt.en: Countless galaxies of many shapes scattered through space
image.alt.vi: Vô số thiên hà đủ hình dạng rải khắp vũ trụ
> [CẦN KIỂM] (1) Số thiên hà trong vũ trụ nhìn thấy được: ước tính từ vài trăm tỉ (NASA, đo của tàu New Horizons năm hai nghìn không trăm hai mươi mốt) tới khoảng hai nghìn tỉ (Conselice, năm hai nghìn không trăm mười sáu); "billions" đúng với mọi ước tính. (2) Ta chỉ thấy được vũ trụ nhìn thấy được; chưa biết vũ trụ có biên hay không. Nguồn (chưa mở): NASA Science, "Galaxies"; NASA, "New Horizons spacecraft answers the question: How dark is space?" (2021). Vì sao vũ trụ lớn như vậy: bài 8. (SK-130: chữ đã bỏ "billions" (K16, đoạn bốn đã có "thousands") và câu "Nobody knows if it has an edge"; mục (2) về biên chỉ còn ở lựa chọn q5 `q5_edge`.)

### new_words
id: 3ad3144a-1c66-4abe-9a8b-e81d2594c802
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: universe, elliptical, irregular, galaxy_cluster

## Chơi

> Xếp trên trục `arrange_board` / `axis` (khớp `thinking_tool: spectrum`): năm thứ từ nhỏ tới lớn, đi ra ngoài từ chỗ bài 4 dừng: một thiên hà nhỏ (Mây Ma-gien-lăng Lớn, ô mốc) → dải Ngân Hà → nhóm thiên hà của ta → một đám thiên hà khổng lồ → vũ trụ nhìn thấy được. Chế độ `check_all`.
> Bậc 2 (`_topic.md` Lộ trình): có ô mốc, hai nhãn đầu trục, không số đo. Năm thẻ giấy cắt cùng nền, vật **cỡ gần bằng nhau** trên thẻ, nên bé không xếp được theo cỡ hình; phải nghĩ "cái nào chứa cái nào" (thiên hà trong nhóm, nhóm nhỏ hơn đám, mọi thứ trong vũ trụ). Khác bài 4 (`stack` bên trong Ngân Hà) và bài 2 (`axis` màu sao, bậc 1).
> Không trùng câu Quiz: q1 hỏi tên "vũ trụ", q3 hỏi "chứa nhiều thiên hà" (SK-130), không hỏi thứ tự cỡ. SK-130: `feedback` hai thẻ nhóm, đám bỏ "dozens", "thousands" (K16), chữ theo so sánh làng, thành phố của đoạn ba.

### arrange
id: 8c9b0d6d-b921-4c0d-8c80-a13343ae7bcb
type: arrange_board
version: 1
layout: axis
prompt.en: Order these from the smallest to the biggest.
prompt.vi: Em xếp những thứ này từ nhỏ nhất tới lớn nhất nhé.
fixed: arrange_s1
axis.low.en: Smaller
axis.low.vi: Nhỏ hơn
axis.high.en: Bigger
axis.high.vi: Lớn hơn
messages.start.en: The small galaxy is set. Which is the next size up?
messages.start.vi: Thiên hà nhỏ đã đặt sẵn. Cái gì lớn hơn một bậc?
messages.done.en: Yes! Galaxy, group, cluster, then the universe: each holds the one before.
messages.done.vi: Đúng rồi! Thiên hà, nhóm, đám, rồi vũ trụ: cái sau chứa cái trước.

#### slot arrange_s1
answer: arrange_small

#### slot arrange_s2
answer: arrange_milky

#### slot arrange_s3
answer: arrange_group

#### slot arrange_s4
answer: arrange_cluster

#### slot arrange_s5
answer: arrange_universe

#### card arrange_small
label.en: A small nearby galaxy
label.vi: Một thiên hà nhỏ gần ta
image.brief: [hình vẽ] Giấy cắt style E (SK-103), thẻ vuông nền vũ trụ chàm sẫm: một mảng sao không đều màu kem và hồng nhạt, có một thanh sáng lệch về một bên (dáng đám Mây Ma-gien-lăng Lớn). Năm thẻ cùng nền, mỗi thẻ một vật ở giữa, cỡ vật gần bằng nhau trên thẻ (không lộ thứ tự bằng cỡ). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): Large Magellanic Cloud
image.alt.en: A small, patchy galaxy with a bright bar
image.alt.vi: Một thiên hà nhỏ lổn nhổn có một thanh sáng

#### card arrange_milky
label.en: The Milky Way
label.vi: Dải Ngân Hà
image.brief: Dùng lại hình `arrange_galaxy` ở bài `cac-vi-sao-va-vu-tru/dai-ngan-ha`.
image.alt.en: A spiral galaxy seen from above
image.alt.vi: Một thiên hà xoắn ốc nhìn từ trên xuống
feedback.en: Our galaxy is much bigger than the small galaxies beside it.
feedback.vi: Thiên hà của ta lớn hơn nhiều so với những thiên hà nhỏ bên cạnh.

#### card arrange_group
label.en: Our group of galaxies
label.vi: Nhóm thiên hà của ta
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng nền: hai thiên hà xoắn ốc nhỏ ở hai bên, quanh đó khoảng mười vệt thiên hà lùn bé xíu rải thưa. Không mũi tên, không chữ, không vòng bao quanh. Từ khoá tìm ảnh (EN): Local Group galaxies illustration
image.alt.en: Two spiral galaxies among a few tiny ones
image.alt.vi: Hai thiên hà xoắn ốc giữa vài thiên hà bé xíu
feedback.en: Our group holds the Milky Way, Andromeda and many smaller galaxies.
feedback.vi: Nhóm của ta có dải Ngân Hà, Tiên Nữ và nhiều thiên hà nhỏ hơn.

#### card arrange_cluster
label.en: A giant galaxy cluster
label.vi: Một đám thiên hà khổng lồ
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng nền: hàng trăm thiên hà bầu dục nhỏ màu vàng nhạt, kem chen chúc thành một đám tròn, dày ở giữa, thưa ra mép. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): galaxy cluster
image.alt.en: Hundreds of small galaxies crowded into one swarm
image.alt.vi: Hàng trăm thiên hà nhỏ chen chúc thành một đám
feedback.en: A cluster is like a big city of galaxies, far bigger than our group.
feedback.vi: Một đám giống một thành phố lớn đầy thiên hà, lớn hơn nhóm của ta rất nhiều.

#### card arrange_universe
label.en: The universe we can see
label.vi: Vũ trụ ta nhìn thấy được
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng nền: một hình tròn lớn gần kín thẻ, bên trong là vô số chấm thiên hà nhỏ xíu nối thành những sợi và nút như mạng nhện mờ. Không mũi tên, không chữ, không viền đậm. Từ khoá tìm ảnh (EN): cosmic web galaxy filaments
image.alt.en: A web of countless tiny galaxies
image.alt.vi: Một mạng lưới vô số thiên hà nhỏ xíu
feedback.en: The universe holds every group and cluster. Nothing is bigger.
feedback.vi: Vũ trụ chứa mọi nhóm và mọi đám. Không có gì lớn hơn.
> `feedback` nói vật đó chứa gì, không nói ô số mấy. `prompt` tám từ, `start` mười từ (hai câu), `done` mười hai từ; `feedback` dài nhất mười một từ.
> [CẦN KIỂM] (1) Mây Ma-gien-lăng Lớn là thiên hà vệ tinh của Ngân Hà, nhỏ hơn Ngân Hà nhiều (khối lượng khoảng một phần mười). (2) Đám thiên hà lớn hơn Nhóm Địa phương (ví dụ đám Xử Nữ có hơn một nghìn thiên hà). (3) Vũ trụ có cấu trúc dạng mạng (sợi, nút) ở quy mô lớn nhất. Nguồn (chưa mở): NASA Science, "Galaxies"; NASA, "Large Magellanic Cloud".

## Quiz

> Hình tư duy: spectrum (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `fill_blank_bank` (q1, câu Từ mới), `single_choice` bốn lựa chọn (q2, q5), `multi_choice` (q3, **bốn** lựa chọn, hai đáp án đúng; SK-130 đổi từ năm lựa chọn), `true_false` (q4; q6 lời Na). Một câu misconception: q6 `milky_way_is_universe` (thêm vào `_topic.md`).
> Dãy format fbb, sc, mc, tf, sc, tf khác bài 4 (tf, fbb, sc, mc, sc, tf) và bài 3 (fbb, mc, sc, tf, sc, tf). `multi_choice` cả chủ đề sau bài này: một đáp án đúng ở bài 4, hai ở bài 2 và bài 5, ba ở bài 3 (bài 7, 8 cân lại; `_topic.md`).
> Kiểu hình: q1 toàn giấy cắt; q2 toàn ảnh thật; **q3 toàn giấy cắt (SK-130, dùng lại thẻ Chơi)**; q4, q6 một ảnh thật; q5 toàn giấy cắt.
> SK-130 (K10, K11, K12, K13): q2 hỏi tên → mô tả (tên trong câu hỏi, mô tả ở lựa chọn) để Quiz không có thêm câu "định nghĩa → tên" ngoài q1; q3 bỏ Mây Ma-gien-lăng, Lạp Hộ, Chiếc Nhẫn, Thiên Lang (đoạn đọc không giải thích; K14, K10), hỏi điều đoạn ba, năm đã nói; `explanation_correct` mọi câu có lý do hoặc so sánh của bài.

### q1
id: c698e43b-91f2-47e3-9634-52794ebfb998
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_think_galaxies`.
image.alt.en: A dark circle packed with tiny galaxies
image.alt.vi: Khung tối chật kín những thiên hà nhỏ xíu
sentence.en: Everything that exists, with all its galaxies, is called the {1}.
sentence.vi: Tất cả những gì đang có, cùng mọi thiên hà, được gọi là {1}.
answers: q1_universe
hint.en: Think of the biggest thing of all.
hint.vi: Em nghĩ tới thứ lớn nhất trong mọi thứ.
explanation_correct.en: Yes. Nothing is bigger, because the universe holds every galaxy and the space between.
explanation_correct.vi: Đúng rồi. Không gì lớn hơn, vì vũ trụ chứa mọi thiên hà và khoảng không ở giữa.
explanation_wrong.en: The word is universe. It holds everything that exists.
explanation_wrong.vi: Từ cần điền là vũ trụ. Vũ trụ chứa mọi thứ đang có.
> Câu Từ mới (SK-047): ô trống là từ core `universe`; câu không chứa gốc từ. Bốn thẻ là tên những thứ rất lớn trong vũ trụ, cùng là giấy cắt. Hình câu hỏi app ẩn.

#### bank q1_universe
label.en: universe
label.vi: vũ trụ
image.brief: Dùng lại hình `read_p5`.
image.alt.en: Countless galaxies of many shapes scattered through space
image.alt.vi: Vô số thiên hà đủ hình dạng rải khắp vũ trụ

#### bank q1_milky
label.en: Milky Way
label.vi: dải Ngân Hà
feedback.en: The Milky Way is only our own galaxy, one of countless galaxies.
feedback.vi: Dải Ngân Hà chỉ là thiên hà của ta, một trong vô số thiên hà.
image.brief: Dùng lại hình `read_p3` ở bài `cac-vi-sao-va-vu-tru/dai-ngan-ha`.
image.alt.en: Our galaxy from above: a bright middle, spiral arms
image.alt.vi: Thiên hà của ta vẽ từ trên xuống: lõi sáng và các nhánh xoắn

#### bank q1_cluster
label.en: galaxy cluster
label.vi: đám thiên hà
feedback.en: A cluster is one crowd of galaxies, not everything.
feedback.vi: Một đám chỉ là một nhóm đông thiên hà, không phải mọi thứ.
image.brief: Dùng lại hình `arrange_cluster`.
image.alt.en: Hundreds of small galaxies crowded into one swarm
image.alt.vi: Hàng trăm thiên hà nhỏ chen chúc thành một đám

#### bank q1_nebula
label.en: nebula
label.vi: tinh vân
feedback.en: A nebula is one cloud of gas and dust.
feedback.vi: Tinh vân chỉ là một đám mây khí và bụi.
image.brief: Dùng lại hình `arrange_nebula` ở bài `cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di`.
image.alt.en: A soft cloud of gas and dust in space
image.alt.vi: Đám mây khí và bụi mềm trong vũ trụ
> `q1_milky` dùng `read_p3` bài 4 (không dùng `arrange_galaxy`, đã là thẻ Chơi `arrange_milky`) để hai chỗ không cùng ảnh.

### q2
id: 893fd324-9593-43fb-bdb0-dd64fed4226a
format: single_choice
version: 2
dok: 2
prompt.en: Which of these is an elliptical galaxy?
prompt.vi: Đâu là một thiên hà elip?
image.brief: Dùng lại hình `read_p2`.
image.alt.en: A spiral, a smooth oval and a shapeless galaxy
image.alt.vi: Một thiên hà xoắn ốc, một khối bầu dục trơn và một thiên hà không hình rõ
hint.en: Think about which shape has no arms and no mess.
hint.vi: Em nghĩ xem hình nào không có nhánh và không lộn xộn.
explanation_correct.en: Yes. An elliptical galaxy is a smooth oval, like an egg, with no arms.
explanation_correct.vi: Đúng rồi. Thiên hà elip là khối bầu dục trơn, như quả trứng, không có nhánh nào.
explanation_wrong.en: The answer is the smooth oval. Elliptical galaxies look like an egg.
explanation_wrong.vi: Đáp án là khối bầu dục trơn. Thiên hà elip trông như một quả trứng.
> DOK 2, `version` 2 (SK-130: đổi lựa chọn, hỏi ngược chiều): tên "elliptical" nằm ở câu hỏi, mô tả đoạn hai nằm ở lựa chọn; ảnh bốn lựa chọn giữ. Dựa trên đoạn hai (quả trứng, chong chóng, lộn xộn). Lựa chọn tinh vân bắt nhầm "đám mây sáng" với thiên hà. Hình câu hỏi là sơ đồ ba hình dạng (app ẩn).

#### option q2_elliptical
correct: true
label.en: A smooth oval, like an egg
label.vi: Một khối bầu dục trơn, như quả trứng
image.brief: [ảnh] Thiên hà elip ESO 325-G004 chụp bằng Hubble (NASA, ESA, Hubble Heritage Team; phạm vi công cộng): khối bầu dục trơn vàng cam, sáng dần vào giữa, không nhánh; không chữ. Bốn lựa chọn đều là ảnh chụp vũ trụ, khung 4:5 của ô bốn lựa chọn. Từ khoá tìm ảnh (EN): ESO 325-G004 elliptical galaxy Hubble
image.alt.en: A smooth, glowing oval galaxy
image.alt.vi: Một thiên hà bầu dục trơn, phát sáng

#### option q2_spiral
correct: false
feedback.en: Curving arms make a different shape from a smooth oval.
feedback.vi: Nhánh cong tạo nên một hình khác với khối bầu dục trơn.
label.en: Curving arms, like a pinwheel
label.vi: Có nhánh cong, như chong chóng
image.brief: Dùng lại hình `q1_galaxy` ở bài `cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di`. Từ khoá tìm ảnh (EN): spiral galaxy face-on Hubble
image.alt.en: A spiral galaxy with a bright yellow middle
image.alt.vi: Thiên hà xoắn ốc có lõi vàng sáng

#### option q2_irregular
correct: false
feedback.en: A messy patch has no clear shape, so it is not a smooth oval.
feedback.vi: Một mảng lộn xộn chẳng có hình rõ, nên không phải khối bầu dục trơn.
label.en: Messy, with no clear shape
label.vi: Lộn xộn, không có hình rõ
image.brief: [ảnh] Thiên hà không đều NGC 1427A chụp bằng Hubble (NASA, ESA, Hubble Heritage Team; phạm vi công cộng): mảng sao xanh lam lổn nhổn có điểm hồng, không nhánh, không hình rõ; cắt vuông, không chữ. Từ khoá tìm ảnh (EN): NGC 1427A irregular galaxy Hubble
image.alt.en: A messy, shapeless patch of blue stars
image.alt.vi: Một mảng sao xanh lổn nhổn, không có hình rõ

#### option q2_nebula
correct: false
feedback.en: A cloud of gas and dust is not a galaxy of stars.
feedback.vi: Một đám mây khí và bụi không phải là một thiên hà gồm các ngôi sao.
label.en: A cloud of gas and dust
label.vi: Một đám mây khí và bụi
image.brief: Dùng lại hình `read_p2` ở bài `cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di`. Từ khoá tìm ảnh (EN): Pillars of Creation Eagle Nebula
image.alt.en: Tall clouds of gas and dust in space
image.alt.vi: Những cột mây khí và bụi cao vút trong vũ trụ

### q3
id: 11954fe1-0b2d-413c-895e-0436cdaf2e9c
format: multi_choice
version: 2
dok: 2
prompt.en: Which of these hold many galaxies?
prompt.vi: Những thứ nào dưới đây chứa nhiều thiên hà?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: Dùng lại hình `read_p3`. Từ khoá tìm ảnh (EN): Stephan's Quintet Webb
image.alt.en: Five galaxies close together, two of them colliding
image.alt.vi: Năm thiên hà ở sát nhau, hai thiên hà đang va vào nhau
hint.en: Think about which ones are much bigger than one galaxy.
hint.vi: Em nghĩ xem thứ nào lớn hơn một thiên hà rất nhiều.
explanation_correct.en: Yes. A group and the universe are bigger than one galaxy, so they hold many.
explanation_correct.vi: Đúng rồi. Một nhóm và cả vũ trụ lớn hơn một thiên hà, nên chúng chứa nhiều thiên hà.
explanation_wrong.en: A group and the universe hold many galaxies. The Milky Way is just one.
explanation_wrong.vi: Một nhóm và cả vũ trụ chứa nhiều thiên hà. Dải Ngân Hà chỉ là một.
> DOK 2, `version` 2 (SK-130, K10, K11, K14): bản cũ hỏi "đâu là thiên hà" với đáp án Mây Ma-gien-lăng Lớn mà đoạn đọc không giải thích (K10), cái tên "Cloud" làm bẫy chữ (K11) và thêm hai tên riêng làm đáp án (K14). Bản mới hỏi điều đoạn ba và năm đã nói: nhóm, cả vũ trụ chứa nhiều thiên hà. `multi_choice` bốn lựa chọn, **hai** đáp án đúng (`_topic.md`). Hai lựa chọn sai là điều bé hay lẫn (dải Ngân Hà, một thiên hà nhỏ). Bốn lựa chọn là thẻ Chơi (giấy cắt). Hình câu hỏi là Bộ Năm Stephan (ảnh thật, app ẩn vì mọi lựa chọn có hình).

#### option q3_group
correct: true
label.en: Our group of galaxies
label.vi: Nhóm thiên hà của ta
image.brief: Dùng lại hình `arrange_group`.
image.alt.en: Two spiral galaxies among a few tiny ones
image.alt.vi: Hai thiên hà xoắn ốc giữa vài thiên hà bé xíu

#### option q3_universe
correct: true
label.en: The whole universe
label.vi: Cả vũ trụ
image.brief: Dùng lại hình `arrange_universe`.
image.alt.en: A web of countless tiny galaxies
image.alt.vi: Một mạng lưới vô số thiên hà nhỏ xíu

#### option q3_milky
correct: false
feedback.en: The Milky Way is one galaxy, full of stars.
feedback.vi: Dải Ngân Hà là một thiên hà, đầy các ngôi sao.
label.en: The Milky Way
label.vi: Dải Ngân Hà
image.brief: Dùng lại hình `arrange_galaxy` ở bài `cac-vi-sao-va-vu-tru/dai-ngan-ha` (cùng hình với thẻ Chơi `arrange_milky`).
image.alt.en: A spiral galaxy seen from above
image.alt.vi: Một thiên hà xoắn ốc nhìn từ trên xuống

#### option q3_small
correct: false
feedback.en: A small galaxy is still just one galaxy.
feedback.vi: Một thiên hà nhỏ vẫn chỉ là một thiên hà.
label.en: A small nearby galaxy
label.vi: Một thiên hà nhỏ gần ta
image.brief: Dùng lại hình `arrange_small`.
image.alt.en: A small, patchy galaxy with a bright bar
image.alt.vi: Một thiên hà nhỏ lổn nhổn có một thanh sáng
> Bỏ năm lựa chọn ảnh thật cũ (`q3_andromeda`, `q3_lmc`, `q3_orion`, `q3_ring`, `q3_sirius`; lựa chọn không có `id:`). Ảnh gỡ khỏi bài: Đám Mây Ma-gien-lăng Lớn Paranal (ESO/P. Horálek CC BY 4.0), mượn `read_p1` bài 2, `read_p4` bài 1, `read_p5` bài 2 (credit không còn ở bài này).

### q4
id: a45a94e0-4afa-4c31-8b2b-1559be8ea400
format: true_false
version: 1
dok: 2
prompt.en: Most specks of light in this deep picture are single stars.
prompt.vi: Phần lớn chấm sáng trong bức ảnh chụp sâu này là từng ngôi sao riêng lẻ.
image.brief: Dùng lại hình `read_p4`. Từ khoá tìm ảnh (EN): Webb First Deep Field SMACS 0723
image.alt.en: Thousands of tiny galaxies filling a dark patch
image.alt.vi: Hàng nghìn thiên hà nhỏ xíu phủ kín một mảng tối
answer: false
hint.en: Remember what filled the tiny patch that looked empty.
hint.vi: Em nhớ lại điều đã lấp đầy mảng trời nhỏ trông như trống trơn.
explanation_correct.en: Most specks are whole galaxies. They look small because they are so far away.
explanation_correct.vi: Phần lớn chấm sáng là cả một thiên hà. Chúng trông nhỏ vì ở quá xa.
explanation_wrong.en: It is false. Most specks are galaxies, tiny only because they are far away.
explanation_wrong.vi: Câu này sai. Phần lớn chấm sáng là thiên hà, nhỏ xíu chỉ vì chúng ở xa.
feedback_true.en: They look like stars, but nearly every speck is a whole galaxy.
feedback_true.vi: Chúng trông như sao, nhưng gần như mỗi chấm là cả một thiên hà.
> DOK 2: đọc một ảnh thật bằng ý đoạn bốn. Đáp án Sai: `explanation_correct` đứng một mình (thẻ ôn).

### q5
id: 8a4c3fa6-a7ce-4d90-9f2c-ba6d4211d990
format: single_choice
version: 1
dok: 3
prompt.en: A tiny, empty-looking patch of sky held thousands of galaxies. What does this suggest?
prompt.vi: Một mảng trời nhỏ xíu, trông như trống trơn, lại có hàng nghìn thiên hà. Điều này cho thấy gì?
image.brief: Dùng lại hình `read_think_dark`.
image.alt.en: A plain dark circle with nothing in it
image.alt.vi: Khung tròn tối trơn, không có gì
hint.en: Think about what every other patch of sky might hold.
hint.vi: Em nghĩ xem những mảng trời khác có thể chứa gì.
explanation_correct.en: Yes. One tiny patch holds thousands, so the whole sky must hold countless galaxies.
explanation_correct.vi: Đúng rồi. Một mảng nhỏ xíu đã có hàng nghìn, nên cả bầu trời phải có vô số thiên hà.
explanation_wrong.en: Every patch of sky is like this, so the universe holds countless galaxies.
explanation_wrong.vi: Mảng trời nào cũng vậy, nên vũ trụ có vô số thiên hà.
> DOK 3 "bằng chứng nói lên điều gì": nối đoạn bốn (một mảng nhỏ đầy thiên hà) với đoạn năm (vũ trụ có hàng tỉ thiên hà). Ba lựa chọn sai đều là cách hiểu hợp lý nhưng sai (bờ vũ trụ, mọi thiên hà dồn một chỗ, nằm trong Ngân Hà). Bốn lựa chọn giấy cắt khung tròn nền chàm. Hình câu hỏi là lựa chọn Dừng lại nghĩ "không có gì" (app ẩn).

#### option q5_countless
correct: true
label.en: The universe holds countless galaxies
label.vi: Vũ trụ có vô số thiên hà
image.brief: [hình vẽ] Giấy cắt style E (SK-103), khung tròn nền chàm sẫm: sáu ô vuông nhỏ rải khắp khung như sáu mảng trời, ô nào cũng chật kín thiên hà nhỏ xíu. Không mũi tên, không chữ. Bốn lựa chọn cùng khung tròn, cùng nền. Từ khoá tìm ảnh (EN): deep field patches full of galaxies
image.alt.en: Six small patches, each packed with galaxies
image.alt.vi: Sáu mảng trời nhỏ, mảng nào cũng đầy thiên hà

#### option q5_edge
correct: false
feedback.en: Nobody has found an edge. Every patch we look at is full of galaxies.
feedback.vi: Chưa ai tìm thấy bờ vũ trụ. Mảng trời nào ta nhìn cũng đầy thiên hà.
label.en: That patch is the universe's edge
label.vi: Mảng trời đó là bờ của vũ trụ
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn: một nửa khung đầy thiên hà nhỏ, nửa kia là một bức tường giấy xám phẳng chặn ngang. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): wall at edge of space illustration
image.alt.en: Galaxies stopping at a flat grey wall
image.alt.vi: Các thiên hà dừng lại trước một bức tường xám

#### option q5_one_spot
correct: false
feedback.en: Other patches are full of galaxies too. They are everywhere.
feedback.vi: Những mảng trời khác cũng đầy thiên hà. Thiên hà ở khắp nơi.
label.en: All galaxies crowd into that one spot
label.vi: Mọi thiên hà dồn vào đúng chỗ đó
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn: chỉ một ô vuông nhỏ ở giữa đầy thiên hà, phần còn lại của khung trống trơn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): small patch of galaxies in empty space
image.alt.en: One crowded square in an empty circle
image.alt.vi: Một ô đầy thiên hà giữa khung trống

#### option q5_inside
correct: false
feedback.en: Those specks lie far beyond our galaxy, not inside it.
feedback.vi: Những chấm đó ở rất xa bên ngoài thiên hà của ta, không ở trong nó.
label.en: They are all inside the Milky Way
label.vi: Chúng đều nằm trong dải Ngân Hà
image.brief: [hình vẽ] Giấy cắt style E (SK-103), cùng khung tròn: một thiên hà xoắn ốc lớn kín khung, các thiên hà nhỏ xíu nằm lẫn trong các nhánh của nó. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): large spiral galaxy close-up
image.alt.en: Tiny galaxies tucked inside one big spiral
image.alt.vi: Những thiên hà nhỏ xíu nằm lẫn trong một thiên hà xoắn ốc lớn

### q6
id: e211ff7b-9421-466a-b52a-cefcd88d8055
format: true_false
version: 1
dok: 3
misconception: milky_way_is_universe
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: The Milky Way is the whole universe. Nothing is out beyond it.
statement.vi: Dải Ngân Hà là toàn bộ vũ trụ. Bên ngoài nó chẳng có gì cả.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `read_p1` ở bài `cac-vi-sao-va-vu-tru/dai-ngan-ha`. Từ khoá tìm ảnh (EN): Milky Way arch night sky landscape
image.alt.en: A misty band of stars arching across the night sky
image.alt.vi: Dải sao mờ vắt thành vòng cung ngang trời đêm
hint.en: Think about the fuzzy smudge you read about first.
hint.vi: Em nghĩ tới vệt sáng mờ em đọc ở đầu bài.
explanation_correct.en: The Milky Way is just one galaxy. Andromeda is another, so space holds many more.
explanation_correct.vi: Dải Ngân Hà chỉ là một thiên hà. Tiên Nữ là một thiên hà khác, nên không gian còn rất nhiều thiên hà nữa.
explanation_wrong.en: Andromeda and countless other galaxies lie far beyond the Milky Way.
explanation_wrong.vi: Tiên Nữ và vô số thiên hà khác nằm rất xa bên ngoài dải Ngân Hà.
feedback_true.en: Andromeda lies far beyond the Milky Way, so our galaxy is not everything.
feedback_true.vi: Tiên Nữ nằm rất xa bên ngoài dải Ngân Hà, nên thiên hà của ta không phải là tất cả.
> DOK 3: bắt lỗi lời Na (ý sai `milky_way_is_universe`). Gợi ý trỏ một bằng chứng cụ thể (vệt Tiên Nữ), không trỏ câu phán quyết đoạn năm. `explanation_correct` đứng một mình (thẻ ôn), mười hai từ. Hình câu hỏi là dải Ngân Hà Na đang nói tới (ảnh bài 4, khác mọi ảnh trong lượt).

## Câu hỏi mở

> Câu "Vì sao…" (DOK 3), nối đoạn một (Tiên Nữ là cả một thiên hà) với đoạn năm (thiên hà khác ở ngoài Ngân Hà, rất xa). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: 790f71a5-2e9b-4c40-8943-0ac159c7742f
type: open_response
version: 1
dok: 3
prompt.en: Why does the Andromeda Galaxy look like a faint smudge, not a star?
prompt.vi: Vì sao thiên hà Tiên Nữ trông như một vệt sáng mờ, chứ không như một ngôi sao?
image.brief: [hình vẽ] Giấy cắt style E (SK-103), hai khung tròn cạnh nhau, cùng dãy đồi tối ở đáy: khung trái là một ngôi sao trắng sắc nét có quầng nhỏ; khung phải là một vệt sáng bầu dục mờ nhoè màu kem. Không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): star versus fuzzy galaxy naked eye
image.alt.en: A sharp star, and a soft fuzzy smudge
image.alt.vi: Một ngôi sao sắc nét, và một vệt sáng mờ nhoè
hints.1.en: Think about what Andromeda is made of.
hints.1.vi: Em nghĩ xem Tiên Nữ được tạo nên từ những gì.
hints.2.en: Think about city lights seen from far away.
hints.2.vi: Em nghĩ tới ánh đèn thành phố nhìn từ rất xa.
sample.en: Andromeda is a whole galaxy of stars, far beyond ours. Its stars are so far away that they blur into one soft glow, like city lights.
sample.vi: Tiên Nữ là cả một thiên hà đầy sao, ở rất xa bên ngoài thiên hà của ta. Các ngôi sao của nó ở xa đến mức hoà thành một vệt sáng dịu, như ánh đèn thành phố.
> Câu hỏi mười hai từ; câu mẫu hai mươi lăm từ (giới hạn bốn mươi). Hình là hai điều bé có thể thấy (sao và vệt mờ), không phải lý do. SK-130: gợi ý hai trỏ ánh đèn thành phố (so sánh đoạn một); câu mẫu bỏ "billions".
> [CẦN KIỂM] Mắt thường không tách được từng sao của Tiên Nữ vì quá xa; kính thiên văn lớn (Hubble) tách được hàng trăm triệu sao. Nguồn (chưa mở): NASA, "Hubble's High-Definition Panoramic View of the Andromeda Galaxy" (2015).

#### point open_galaxy
text.en: A whole galaxy of stars
text.vi: Cả một thiên hà đầy sao

#### point open_far
text.en: Far beyond the Milky Way
text.vi: Rất xa ngoài dải Ngân Hà

#### point open_blend
text.en: Their light blends together
text.vi: Ánh sáng hoà vào nhau

## Từ vựng

> Bốn từ core (universe, elliptical, irregular, galaxy cluster; Scientist bốn tới năm). Cả bốn in đậm một lần ở phần Đọc: `**Elliptical**{elliptical}`, `**Irregular**{irregular}`, `**clusters**{galaxy_cluster}`, `**universe**`. `galaxy` không lặp (từ core Scientist #1 bài 3).

### universe
id: aafdee8a-e3fe-4dc0-8d81-f82e3cb982e3
tier: core
term.en: universe
term.vi: vũ trụ
example.en: Everything that exists is part of the universe.
example.vi: Mọi thứ đang có đều là một phần của vũ trụ.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: Countless galaxies of many shapes scattered through space
image.alt.vi: Vô số thiên hà đủ hình dạng rải khắp vũ trụ

### elliptical
id: 407cb049-ca28-49ab-8674-d1b9ee3e2d24
tier: core
term.en: elliptical
term.vi: elip, hình bầu dục
example.en: An elliptical galaxy looks like a smooth, glowing egg.
example.vi: Thiên hà elip trông như một quả trứng trơn, phát sáng.
image.brief: Dùng lại hình `q2_elliptical`.
image.alt.en: A smooth, glowing oval galaxy
image.alt.vi: Một thiên hà bầu dục trơn, phát sáng

### irregular
id: db90efb8-f5c1-4922-9cf8-cebd1d2ed8d0
tier: core
term.en: irregular
term.vi: không đều
example.en: An irregular galaxy has no neat shape.
example.vi: Thiên hà không đều không có hình dạng gọn gàng.
image.brief: Dùng lại hình `q2_irregular`.
image.alt.en: A messy, shapeless patch of blue stars
image.alt.vi: Một mảng sao xanh lổn nhổn, không có hình rõ

### galaxy_cluster
id: 9cb69763-5699-4735-bfad-7ed55d80ad3c
tier: core
term.en: galaxy cluster
term.vi: đám thiên hà
example.en: A galaxy cluster can hold thousands of galaxies.
example.vi: Một đám thiên hà có thể có hàng nghìn thiên hà.
image.brief: Dùng lại hình `arrange_cluster`.
image.alt.en: Hundreds of small galaxies crowded into one swarm
image.alt.vi: Hàng trăm thiên hà nhỏ chen chúc thành một đám

## Thưởng

### andromeda
id: 8c142e14-a8ab-4c42-8253-46adaa54defd
set: universe
rarity: common
name.en: Andromeda Galaxy
name.vi: Thiên hà Tiên Nữ
tag.en: Our big neighbour galaxy
tag.vi: Thiên hà láng giềng lớn của ta
fact.en: Andromeda is rushing towards us at over one hundred kilometres every second!
fact.vi: Tiên Nữ đang lao về phía ta, mỗi giây đi hơn một trăm ki-lô-mét!
image.brief: [ảnh] Thiên hà Tiên Nữ chụp ở ánh sáng tử ngoại bằng kính GALEX (NASA/JPL/Caltech, PIA04921; phạm vi công cộng): xanh lam nhạt với những vòng sao trẻ, nền đen; không chữ. **Khác** ảnh `read_p1`. Thẻ vuông, không cắt. Từ khoá tìm ảnh (EN): Andromeda GALEX ultraviolet PIA04921
image.alt.en: Andromeda glowing blue, with rings of young stars
image.alt.vi: Thiên hà Tiên Nữ sáng xanh, có những vòng sao trẻ
> [CẦN KIỂM] Tiên Nữ đang tiến về phía Ngân Hà với tốc độ khoảng một trăm mười ki-lô-mét mỗi giây. Nguồn (chưa mở): NASA, "NASA's Hubble Shows Milky Way is Destined for Head-on Collision" (2012). `fact` không trùng `fact` đoạn bốn; nối đoạn ba (có thể nhập làm một). `rarity: common` (chủ đề tối đa hai thẻ `rare`: bài 1 và bài 8).

## Ghi chú cho hoạ sĩ

- **SK-130 (07/12): không cần ảnh mới.** Chữ đổi, ảnh giữ: năm ảnh đoạn khớp chủ thể mới (đoạn hai vẫn ba hình dạng: chong chóng, quả trứng, lộn xộn; đoạn ba vẫn Bộ Năm Stephan; đoạn năm vẫn vũ trụ đầy thiên hà). **Gỡ ảnh:** `q3_lmc` (Đám Mây Ma-gien-lăng Lớn Paranal, ESO/P. Horálek CC BY 4.0) không còn dùng nên bỏ khỏi bài và khỏi danh sách credit; ba ảnh mượn (`read_p1` bài 2, `read_p4` bài 1, `read_p5` bài 2) không còn trỏ từ bài này. q3 mới dùng lại bốn thẻ Chơi giấy cắt (`arrange_group`, `arrange_universe`, `arrange_galaxy` bài 4, `arrange_small`); hình câu q3 là `read_p3`.
- **Ảnh thật (designer đã chọn 03/12):** `read_p1` (Tiên Nữ chụp từ mặt đất, Taavi Niittee CC0), `read_p3` (Bộ Năm Stephan, Webb, NASA PD), `read_p4` (trường sâu đầu tiên của Webb, NASA PD), `q2_elliptical` (ESO 325-G004), `q2_irregular` (NGC 1427A; cả hai Hubble, NASA PD), thẻ thưởng (Tiên Nữ GALEX, NASA PD). Khởi động `w2_horizon`, `w2_shadow` trỏ thẳng mục gốc ở Scientist #1 `lam-sao-biet-trai-dat-tron`. Ảnh Webb, Hubble: NASA phạm vi công cộng hoặc ESA/Webb, ESA/Hubble CC BY 4.0; **không** bản ESA CC BY-SA IGO; đọc trang gốc từng ảnh. Cắt bỏ chữ, thước, la bàn ở góc.
- **Giấy cắt style E (SK-103):** ba hình dạng thiên hà (`read_p2`) là mẫu chung cho cả bài: xoắn ốc kem và xanh lam, elip vàng cam trơn, không đều xanh hồng lổn nhổn. Thiên hà xoắn ốc của Ngân Hà dùng lại mẫu bài 4 (`arrange_galaxy`, `read_p3` bài 4).
- **Chuỗi cùng cảnh (luật khung 8):** năm thẻ Chơi cùng nền, vật cỡ gần bằng nhau (bé phải nghĩ "cái nào chứa cái nào", không so cỡ hình); ba lựa chọn Dừng lại nghĩ cùng khung tròn; bốn lựa chọn q5 cùng khung tròn.
- **Ảnh mượn:** `read_p2` bài 4 (w1), bốn thẻ q1 Scientist #1 bài 2 và `read_p1` bài đó (w2), `arrange_galaxy` bài 4 (thẻ Chơi và lựa chọn `q3_milky`), `read_p3` bài 4 (thẻ q1), `arrange_nebula`, `q1_galaxy` bài 1 (q2), `read_p2` bài 1 (q2_nebula), `read_p1` bài 4 (q6).
- **Số hình cần làm:** ảnh thật mới sáu (không đổi so với thiết kế cũ trừ `q3_lmc` bỏ); hình vẽ giấy cắt mới mười bốn (`read_p2`, `read_p5`, ba `think`, bốn thẻ Chơi, bốn lựa chọn q5, hình câu hỏi mở); **SK-130 không thêm hình nào**.
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, lựa chọn q3 | 2 |
| `read_p2` | đoạn hai, hình câu q2 (ẩn) | 2 |
| `read_p4` | đoạn bốn, hình câu q4 (hiện) | 2 |
| `read_p5` | đoạn năm, thẻ từ `q1_universe`, từ `universe` | 3 |
| `read_think_galaxies` | Dừng lại nghĩ, hình câu q1 (ẩn) | 2 |
| `read_think_dark` | Dừng lại nghĩ, hình câu q5 (ẩn) | 2 |
| `arrange_group` | thẻ Chơi, hình câu q3 (ẩn) | 2 |
| `arrange_cluster` | thẻ Chơi, thẻ từ `q1_cluster`, từ `galaxy_cluster` | 3 |
| `q2_elliptical` | lựa chọn q2, từ `elliptical` | 2 |
| `q2_irregular` | lựa chọn q2, từ `irregular` | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: `read_p2` bài 4 (w1), bốn thẻ w2, bốn thẻ q1, bốn lựa chọn q2, năm lựa chọn q3, `read_p4` (q4), bốn lựa chọn q5, `read_p1` bài 4 (q6). Không ảnh nào hiện hai lần (`q1_galaxy` bài 1 chỉ ở q2; `read_p1` bài này chỉ ở q3).

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` (w1, ôn `cac-vi-sao-va-vu-tru/dai-ngan-ha`), `fill_blank_bank` (w2, ôn `he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat`). Đọc: `read_passage` (năm đoạn, `stop.after: 3`, ba `think`, một `fact` ở đoạn bốn, bốn từ in đậm có key: `**Elliptical**{elliptical}`, `**Irregular**{irregular}`, `**clusters**{galaxy_cluster}`, `**universe**`), `word_list` (bốn từ core). Chơi: `arrange_board` `axis` (năm ô, `fixed: arrange_s1`, bốn thẻ bé đặt, nhãn trục Smaller · Bigger). Không thí nghiệm. Quiz: `fill_blank_bank` (bốn thẻ), `single_choice` ×2, `multi_choice` (năm lựa chọn, hai đúng), `true_false` ×2 (q6 lời Na). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `andromeda` (`common`, bộ `universe`).
- **Tham chiếu:** `misconception: milky_way_is_universe` (q6) → `_topic.md` (thêm 03/12, `id` trống). Ảnh mượn trỏ bài 1, 2, 4 chủ đề này và Scientist #1 bài 2.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 37 · 37 · 42 · 43 · 42 = 201; câu Dừng lại nghĩ mười bốn (hai câu); câu hỏi mở 12; câu mẫu 29; ý dài nhất năm. Câu EN dài nhất mười lăm từ (đoạn bốn câu một).
- **Giọng đọc:** VI không chữ số; nghe thử "Tiên Nữ", "elip", "Ma-gien-lăng", "vài chục", "hàng nghìn", "vô số", "hơn một trăm ki-lô-mét". EN nghe thử "Andromeda", "elliptical", "irregular", "Magellanic", "Sirius".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** galaxy, Andromeda, smudge, fuzzy, spiral, elliptical, irregular, oval, cluster, merge, telescope, speck, universe, Magellanic, nebula, boulder.
