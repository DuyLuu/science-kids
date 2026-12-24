---
id: f7209297-0675-48d0-a0c1-dddc3b172312
topic: be-mat-trai-dat
slug: dong-dat-va-song-than
order: 5
stage: review
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: Earthquakes and tsunamis
vi: Động đất và sóng thần

## Mục tiêu
en: I can say why earthquakes and tsunamis happen.
vi: Em kể được vì sao có động đất và sóng thần.
> SK-063 (22/11, nháp AI; bản rà 20/11 mục 3, G3): Mục tiêu cũ "I can say what to do in an earthquake." · "Em biết cần làm gì khi có động đất." là mục tiêu về an toàn. Mục tiêu mới đúng chữ SK-063 bảng B. Ba ý chính giữ nguyên (đã là ý về tự nhiên). Phần an toàn thu lại thành **một ô Học "Cùng người lớn"** (`explore_safe`); phần Chơi, câu q3, q5, q6 đổi sang ý tự nhiên; không câu Khởi động, Quiz nào hỏi về an toàn. Giữ `id`, `slug`; khối nào đổi chữ thì tăng `version`.
> Bài cuối của chủ đề (`review`). Phần ôn trộn:
> - Khởi động ôn bài bốn (w1), bài một (w2) và bài hai (w3);
> - câu q1 và q4 đặt động đất cạnh núi lửa (bài bốn);
> - câu q5 ôn mô hình quả bơ của bài ba (vỏ bơ giống vỏ Trái Đất), nối với ý "vỏ Trái Đất chia thành mảng".
> G5: ví dụ của bài là ví dụ chung của thế giới (vết đứt gãy San Andreas, sơ đồ sóng thần); bài không có ví dụ Việt Nam là ví dụ duy nhất của một ý.

## Ý chính
1.en: Earth's crust is broken into giant pieces called plates.
1.vi: Vỏ Trái Đất bị chia thành những mảng rất lớn.
> [CẦN KIỂM] Câu "vỏ Trái Đất chia thành mảng" là cách giản lược. Theo hiểu biết của biên tập, mảng gồm vỏ Trái Đất và phần trên cùng của lớp manti (thạch quyển). Chuyên môn xác nhận cách nói này dùng được cho trẻ bảy đến chín tuổi. Cùng ý ở nhóm `explore_plates`, câu q2, câu q5 và từ `plate`.
2.en: When plates slip suddenly, the ground shakes. This is an earthquake.
2.vi: Khi các mảng trượt đột ngột, mặt đất rung lắc. Đó là động đất.
> [CẦN KIỂM] Cũng là cách giản lược. Động đất xảy ra khi đá hai bên một vết đứt gãy trượt đột ngột, phần lớn ở chỗ các mảng tiếp giáp nhau. Cũng có trận ở giữa một mảng, hoặc do núi lửa gây ra. Vì vậy bài chỉ nói "khi các mảng trượt", không nói "chỉ khi".
3.en: Under the sea, an earthquake can make giant waves. They are called a tsunami.
3.vi: Dưới đáy biển, động đất có thể gây ra sóng rất lớn. Những con sóng ấy gọi là sóng thần.
> K1–K16 (SK-131, 07/12): bậc viết lại chữ (nặng trượt K1, K4, K5, K8; ghi chú: K3 đạt vì ý chính một đã "mô tả trước, tên sau"); trước trượt 7/16 (K1, K4, K5, K8, K12 nhẹ, K13 nhẹ, K15 nhẹ) → sau 0/16; K14 = 3 (earthquake, tsunami, plate; `crust`, `mantle` đã học ở bài 3 nên không mới; shake, wave, sea floor là từ đời thường, không in đậm). Ý chính hai có thêm câu "Đó là động đất" để mỗi ý chỉ một thuật ngữ mới (K8); ý ba nói sóng trước, tên sau. Ghép ý chính: ý hai khớp ô Động đất, ý ba khớp ô Sóng thần (nhãn và câu ô đã đổi theo ý ba). Ô "Cùng người lớn" (G3) nằm ngoài chuỗi trả lời câu hỏi trục; ô Sóng thần là ô cuối của chuỗi khoa học.
> Núi lửa phun hay đất đá sạt lở dưới biển cũng có thể gây ra sóng thần. Vì vậy bài nói "có thể", và không câu nào lấy núi lửa làm lựa chọn sai khi hỏi cái gì gây ra sóng thần (câu q3 có tàu lớn, mưa to làm lựa chọn sai).

## Khởi động

> Ba câu, giãn cách theo syllabus-progression mục 7. Ba câu không đổi ở SK-063 (đã là ý về tự nhiên).
> - w1 ôn bài bốn *Núi lửa*, là bài trước, cách khoảng một ngày. Câu hỏi về mác-ma và dung nham, ý chính hai của bài bốn. Đã đối chiếu bài bốn khi rà chéo 9/11: khớp ô Mác-ma và dung nham, câu q2 và hai từ `magma`, `lava`.
> - w2 ôn bài một, cách bốn bài, khoảng một tuần. Đây là câu "Em nghĩ sao?" của bài một được hỏi lại (Ghi chú cho dev của bài một): bài cuối quay lại câu này để bé tự thấy mình đã sửa được ý "Trái Đất phần lớn là đất" (`earth_mostly_land`).
> - w3 ôn bài hai, cách ba bài: hỏi lại misconception `continent_is_country` của bài hai ("Châu Á là một quốc gia", đáp án Sai). Bài tổng kết như vậy quay lại cả hai misconception đầu chủ đề.
> - w2 và w3 không gắn key misconception: luật chỉ đếm câu misconception ở Quiz, và bài này dành câu đó cho `tsunami_from_wind` (q6; trước SK-063 là `quake_just_shaking`).

### w1
id: 4420f25b-bf7b-4f4b-9e97-3d9e007274dc
format: single_choice
version: 2
dok: 1
recall_from.kind: lesson
recall_from.lesson: be-mat-trai-dat/nui-lua
prompt.en: What is melted rock called outside a volcano?
prompt.vi: Đá nóng chảy ra ngoài núi lửa gọi là gì?
image.brief: Dùng lại hình `q1` ở bài `be-mat-trai-dat/nui-lua`. Ảnh núi lửa yên lặng không có dung nham, để không giống ảnh lựa chọn w1_lava. Từ khoá tìm ảnh (EN): volcano cone quiet landscape
image.alt.en: A quiet volcano
image.alt.vi: Núi lửa đang yên lặng
hint.en: Under the ground it has one name. Outside, it has another.
hint.vi: Đá nóng chảy ở dưới lòng đất và ở bên ngoài có hai tên khác nhau.
explanation_correct.en: Lava cools down into new rock.
explanation_correct.vi: Dung nham nguội đi thành đá mới.
explanation_wrong.en: Melted rock is lava once it comes outside.
explanation_wrong.vi: Đá nóng chảy ra ngoài thì gọi là dung nham.
> Tên tiếng Việt "mác-ma", "dung nham" đã khớp bài bốn và bảng Tên gọi ở `_topic.md`. Hình không được có chữ "lava" hay "magma", vì chữ trên hình sẽ lộ đáp án. Không dùng hình bổ đôi `explore_magma` làm hình câu hỏi: hình đó có cả dòng dung nham bên ngoài, giống lựa chọn đúng (từ 10/11 hình đó là hình tự vẽ, không còn nhãn chữ).
> SK-033 (9/11): ảnh câu hỏi đổi từ `explore_erupt` (núi lửa đang phun) sang ảnh núi lửa yên lặng của câu q1 bài bốn. Lựa chọn w1_lava có hình dòng dung nham; câu hỏi có dung nham sẽ giống hình lựa chọn đúng và lộ đáp án.
> SK-063 (22/11, tester lượt 1, N3): ba lựa chọn cũ trộn kiểu hình (mác-ma là hình vẽ, cát và dung nham là ảnh chụp). Nay cả ba là hình tự vẽ, cùng nét: mác-ma (hình vẽ `q4_underground` của bài bốn, giữ), cát (**hình vẽ mới `w1_sand`**), dung nham (dùng lại hình vẽ `q4_lava` của bài này, cùng một vật nên cùng một hình). `version` 2 vì hình lựa chọn đổi; câu, nhãn, gợi ý, giải thích không đổi, không cần chạy lại `tts`.

#### option w1_magma
correct: false
feedback.en: Magma is melted rock still under the ground.
feedback.vi: Mác-ma là đá nóng chảy còn ở dưới đất.
label.en: magma
label.vi: mác-ma
image.brief: Dùng lại hình `q4_underground` ở bài `be-mat-trai-dat/nui-lua`. Từ khoá tìm ảnh (EN): magma chamber diagram underground
image.alt.en: Melted rock deep under the ground
image.alt.vi: Đá nóng chảy sâu dưới lòng đất

#### option w1_sand
correct: false
feedback.en: Sand is tiny grains, cool and dry.
feedback.vi: Cát là những hạt nhỏ, khô và mát.
label.en: sand
label.vi: cát
image.brief: [hình vẽ] Một đống cát mịn màu vàng nhạt trên nền trơn, vẽ gần, thấy rõ từng hạt nhỏ ở mép đống; không có tay người, dấu chân, xẻng, xô hay chữ; cùng nét hình vẽ `q4_lava` và hình túi mác-ma `q4_underground` của bài bốn (màu chuyển nhẹ, bóng mềm, không viền đen).
image.alt.en: Sand up close
image.alt.vi: Cát nhìn gần
> SK-063 (tester lượt 1, N3): hình vẽ mới thay ảnh chụp đống cát dùng lại của bài ba *Khủng long* (`khung-long/hoa-thach-ke-chuyen-khung-long/q1_sand`), để ba lựa chọn của câu w1 cùng là hình vẽ. `alt` giữ. Nhãn "sand · cát" không đổi.
> SK-033 (10/11): trước đó designer dùng lại ảnh đống cát của bài ba *Khủng long* thay cho ảnh cát vàng trên bãi biển.

#### option w1_lava
correct: true
label.en: lava
label.vi: dung nham
image.brief: Dùng lại hình `q4_lava`.
image.alt.en: Red-hot lava on a volcano
image.alt.vi: Dung nham đỏ rực trên sườn núi lửa
> SK-063 (tester lượt 1, N3): trước dùng lại ảnh chụp `q4_slope` của bài bốn; nay dùng hình vẽ dòng dung nham `q4_lava` của bài này, để ba lựa chọn cùng là hình vẽ. `alt` giống nhau. Ở câu q4, thẻ `q4_lava` là thẻ sai vì câu đó nói về động đất; ở câu w1 dung nham là tên đúng. Hai câu hỏi hai việc khác nhau, cùng một vật nên dùng một hình (TEMPLATE, "Dùng lại hình").

### w2
id: 61b26442-3f3e-4cce-b434-6b7b91a26065
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: be-mat-trai-dat/dat-va-nuoc-tren-trai-dat
prompt.en: Does Earth have more land or more water?
prompt.vi: Trái Đất có nhiều đất hơn hay nhiều nước hơn?
image.brief: [ảnh] Một cái cân đĩa bằng đồng kiểu cũ, hai đĩa cân để trống, chụp ngang trên nền trơn; không có chữ, không có nhãn hiệu. Cân gợi việc so "nhiều hơn hay ít hơn" mà không cho thấy đất hay nước; ảnh quả địa cầu hay Trái Đất từ vũ trụ sẽ lộ đáp án. Từ khoá tìm ảnh (EN): balance scale brass empty
image.alt.en: A balance scale
image.alt.vi: Cái cân đĩa
hint.en: Think of a globe. Which colour covers the most?
hint.vi: Em nghĩ tới quả địa cầu. Màu nào phủ nhiều nhất?
explanation_correct.en: Water covers most of Earth, mostly as oceans.
explanation_correct.vi: Nước phủ phần lớn Trái Đất, chủ yếu là đại dương.
explanation_wrong.en: Most of a globe is blue water.
explanation_wrong.vi: Phần lớn quả địa cầu là nước xanh dương.
> Câu hỏi và ba lựa chọn giữ đúng chữ của câu "Em nghĩ sao?" mà bài một đề xuất. Nhờ vậy, khi schema có `think_first`, app so được câu trả lời ở đầu và ở cuối chủ đề.
> Câu trước đây không có hình, vì nhìn quả địa cầu là thấy ngay đáp án. SK-033 (9/11): mọi câu phải có hình, nên ảnh câu hỏi là cái cân đĩa (so nhiều hay ít), không phải quả địa cầu. Ba lựa chọn dùng lại ba hình của câu q5 bài một (cùng ba ý: toàn đất, toàn nước, nửa đất nửa nước), để bé gặp lại đúng câu hỏi cũ với đúng hình cũ. Ảnh chỉ minh hoạ chữ của lựa chọn, không cho thấy cả Trái Đất, nên không lộ đáp án.
> SK-063: câu w3 của bài mới `ho-hap/moi-loai-tho-mot-kieu` dùng lại đúng câu này và ảnh cái cân.

#### option w2_land
correct: false
feedback.en: Land is only the green and brown patches.
feedback.vi: Đất chỉ là những mảng xanh lá và nâu.
label.en: More land
label.vi: Nhiều đất hơn
image.brief: Dùng lại hình `explore_land` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): hills tea plantation Vietnam village
image.alt.en: Hills, mountains and a village
image.alt.vi: Đồi, núi và làng quê

#### option w2_water
correct: true
label.en: More water
label.vi: Nhiều nước hơn
image.brief: Dùng lại hình `tray_sea` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): sea horizon fishing boat
image.alt.en: The wide blue sea
image.alt.vi: Biển xanh rộng

#### option w2_same
correct: false
feedback.en: Land and water on Earth are not the same size.
feedback.vi: Đất và nước trên Trái Đất không rộng bằng nhau.
label.en: About the same
label.vi: Gần bằng nhau
image.brief: Dùng lại hình `q5_same` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): coastline aerial beach sea land
image.alt.en: Half land and half sea
image.alt.vi: Nửa là đất, nửa là biển

### w3
id: 15c31106-2f6b-4da6-ae6d-56874d74d3af
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: be-mat-trai-dat/cac-chau-luc-va-dai-duong
prompt.en: Asia is one country.
prompt.vi: Châu Á là một quốc gia.
image.brief: Dùng lại hình `tray_asia` ở bài `be-mat-trai-dat/cac-chau-luc-va-dai-duong`. Ảnh ruộng bậc thang chỉ gợi châu Á, không cho thấy một hay nhiều quốc gia, để không lộ đáp án. Từ khoá tìm ảnh (EN): rice terraces Vietnam mountains
image.alt.en: Rice terraces on the mountains
image.alt.vi: Ruộng bậc thang trên núi
answer: false
hint.en: Remember the countries game in the continents lesson.
hint.vi: Em nhớ lại trò xếp quốc gia ở bài châu lục nhé.
> SK-047 (15/11, nháp AI): gợi ý cũ gọi tên hai quốc gia và hỏi chúng ở đâu, nghe xong là có lời bác bỏ. Gợi ý mới chỉ trỏ chỗ cần nhớ (nhóm Quốc gia ở kệ Chơi bài hai).
explanation_correct.en: Asia is the biggest continent, with many countries.
explanation_correct.vi: Châu Á là châu lục lớn nhất, có nhiều quốc gia.
explanation_wrong.en: Asia is a continent with many countries.
explanation_wrong.vi: Châu Á là một châu lục, có nhiều quốc gia.
feedback_true.en: Vietnam and Japan are both in Asia.
feedback_true.vi: Việt Nam và Nhật Bản đều ở châu Á.
> Khối mới (rà chữ 9/11), `id:` để trống, chờ lệnh `ids`. Bài hai đã có id nên `recall_from.lesson` hợp lệ.
> Giải thích khi đúng giống câu q6 của bài hai, để bé nghe lại đúng câu sửa misconception. Không mở đầu bằng "Yes!", vì bé vừa chọn Sai.
> Câu trước đây không có hình: hình ruộng bậc thang của châu Á ở bài hai không giúp bé phân biệt châu lục với quốc gia. SK-033 (9/11): mọi câu phải có hình, nên dùng lại đúng ảnh đó, chỉ để gợi bối cảnh. Không dùng bản đồ châu Á: vừa lộ đáp án (thấy nhiều quốc gia), vừa vướng quy tắc bản đồ (Hoàng Sa, Trường Sa). Không dùng hai lá cờ Việt Nam và Nhật Bản: cũng lộ đáp án.

## Học

> Câu hỏi trục: What makes the ground and the sea move? · Cái gì làm mặt đất và biển chuyển động?
> SK-131 (07/12): viết lại theo K1–K16, nháp AI, chưa người duyệt. Chữ ô Học, ý chính, giải thích quiz đổi; ảnh giữ, không ảnh mới; không bỏ `id`. Cần chạy lại `tts`.
> SK-063: bốn ô. Ba ô đầu ứng với ba ý chính, theo thứ tự của bảng kế hoạch: Các mảng (ý một), Động đất (ý hai), Sóng thần (ý ba). Ô thứ tư là **ô "Cùng người lớn"** (`explore_safe`, giữ key và hình cũ): nơi duy nhất của bài có câu an toàn (G3, bản rà 20/11 mục 1; như câu an toàn ở ô Học của Explorer *Núi, sông và biển* bài bốn tới sáu). Ô này không thành câu Khởi động, Quiz, không thành phần Chơi.
> Đổi chữ (cần chạy lại `tts`): ví dụ của ô Các mảng (thêm ví dụ bốn), ô Động đất (ba ví dụ), ô Sóng thần (bốn ví dụ; "chạy lên chỗ cao" chuyển sang ô Cùng người lớn), cả ô Cùng người lớn (nhãn, câu, ví dụ). Khối `explore` lên `version` 2.
> Sửa `tsunami_from_wind` (key mới của q6) ở ô Sóng thần (ví dụ hai và bốn), món bẫy "Sóng do gió thổi" ở phần Chơi.
> Không dùng `sentence_card`, vì app chỉ hiện `explore_groups` đầu tiên và `word_list` đầu tiên ở màn Học (như bài một).
> Ví dụ quả trứng nứt vỏ nối với bài ba, nơi quả trứng luộc bổ đôi là mô hình ba lớp của Trái Đất.

### explore
id: 297ee04a-fb6b-4259-bd98-0f8c073ef78e
type: explore_groups
version: 2
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_plates
label.en: Plates
label.vi: Các mảng
color: nau_dat
sentence.en: Earth's crust is broken into giant pieces called plates.
sentence.vi: Vỏ Trái Đất bị chia thành những mảng rất lớn.
image.brief: [hình vẽ] Một quả trứng gà luộc còn nguyên vỏ đặt trên mặt bàn gỗ (không đặt trên đĩa), vỏ nứt thành năm sáu mảng to nhỏ nhưng chưa bóc, vẽ gần như thật, cùng kiểu với hình quả trứng của bài ba; không có chữ. Chỉ có quả trứng: chưa có hình Trái Đất có ranh giới mảng hợp giấy phép, cũng chưa có người chuyên môn duyệt đường ranh giới. Sau này có hình đó (public domain của NASA hoặc USGS, quay về phía Đại Tây Dương, không thấy vùng Đông Nam Á, không có biên giới, không có chữ) thì đổi ô này thành hình ghép, quả trứng bên trái, Trái Đất bên phải; không dùng bản đồ thế giới phẳng có ranh giới mảng (thấy vùng Đông Nam Á). Từ khoá tìm ảnh (EN): boiled egg cracked shell
image.alt.en: A cracked boiled egg
image.alt.vi: Quả trứng luộc nứt vỏ
> SK-033 (10/11): hình tự vẽ chỉ có quả trứng, nên brief đổi từ `[sơ đồ ghép ảnh]` sang `[hình vẽ]`, alt đổi theo (trước: "A cracked egg next to Earth" · "Quả trứng nứt vỏ cạnh Trái Đất"). Câu của ô vẫn nói vỏ Trái Đất; món ví dụ "like a cracked eggshell · giống vỏ trứng bị nứt" nói rõ quả trứng chỉ là vật để so.
examples.1.en: like a cracked eggshell
examples.1.vi: giống vỏ trứng bị nứt
examples.2.en: they move very slowly
examples.2.vi: chúng chuyển động rất chậm
examples.3.en: so, what happens when they slip?
examples.3.vi: vậy, chuyện gì xảy ra khi chúng trượt?
> SK-131 (07/12): còn ba ví dụ (K15). Bỏ "under land and sea" (ý "dưới đáy biển" nay nằm ở ô Sóng thần); ví dụ ba là câu hỏi dẫn sang ô Động đất (K5).
> Ví dụ quả trứng chưa giống thật ở một chỗ: mảnh vỏ trứng nằm yên, còn các mảng của vỏ Trái Đất chuyển động rất chậm. Ví dụ ba nói rõ điều này. Ví dụ bốn (SK-063) nối sang ô Động đất: chuyển động chậm, rồi có lúc trượt đột ngột, đó là "vì sao có động đất" của Mục tiêu mới.
> [CẦN KIỂM] "Chuyển động rất chậm": biên tập nhớ khoảng vài xăng-ti-mét mỗi năm, cỡ tốc độ móng tay mọc. Bài không đưa con số cho trẻ.
> [CẦN KIỂM] Đường nứt trên hình Trái Đất phải vẽ theo ranh giới mảng thật, có người chuyên môn duyệt. Chưa có người duyệt thì chỉ vẽ quả trứng.

#### group explore_quake
label.en: Earthquake
label.vi: Động đất
color: do_son
sentence.en: When plates slip suddenly, the ground shakes.
sentence.vi: Khi các mảng trượt đột ngột, mặt đất rung lắc.
image.brief: [sơ đồ] Sơ đồ khối mặt cắt vỏ Trái Đất có một vết đứt gãy: hai khối đá lớn áp sát nhau, hai mũi tên ngược chiều ở chỗ tiếp giáp cho thấy hai bên trượt; trên mặt đất có thể có đường, hàng cây. Lấy sơ đồ public domain của USGS, không lấy sơ đồ CC BY-SA; designer xoá nhãn chữ gốc và thêm vài nét rung nhỏ trên mặt đất. Không có nhà đổ, không có người, không có chữ. Từ khoá tìm ảnh (EN): fault block diagram earthquake
image.alt.en: Two plates slip and the ground shakes
image.alt.vi: Hai mảng trượt làm mặt đất rung
> SK-033 (9/11): ảnh thật không chụp được hai mảng trượt dưới đất, nên ô này dùng sơ đồ. Sơ đồ khối thường không có ngôi nhà như bản vẽ cũ, nên alt đổi "a house" thành "the ground" ("ngôi nhà" thành "mặt đất"). Câu của ô không đổi.
examples.1.en: like a stuck drawer that suddenly slides
examples.1.vi: giống ngăn kéo bị kẹt bỗng trượt ra
examples.2.en: big ones make lamps swing
examples.2.vi: trận lớn làm đèn treo đung đưa
examples.3.en: most happen where plates meet
examples.3.vi: phần lớn xảy ra ở chỗ các mảng gặp nhau
> SK-131 (07/12): ví dụ một mới là so sánh đời thường cho "mảng bị kẹt rồi trượt đột ngột" (K4); ý "nhiều trận nhỏ không cảm thấy" gỡ khỏi ô (vẫn đúng, không còn dùng).
> [CẦN KIỂM] So sánh ngăn kéo bị kẹt rồi bật trượt: cách nói quen thuộc cho "mảng bị kẹt, tích lực, rồi trượt". Chuyên môn xác nhận dùng được cho trẻ bảy đến chín tuổi.
> SK-063: ba ví dụ nói về động đất trong tự nhiên. Bỏ hai ví dụ cũ "most are very small" (trùng ý ví dụ một) và "big ones make things fall" (ví dụ của misconception an toàn `quake_just_shaking`, nay không còn câu nào gắn). Ví dụ hai mở đường cho món "Đèn treo đung đưa" ở phần Chơi; ví dụ ba nối sang câu q1 (ảnh vết đứt gãy nơi hai mảng gặp nhau).
> [CẦN KIỂM] "Nhiều trận nhỏ tới mức không cảm thấy": biên tập nhớ mỗi năm có rất nhiều trận động đất, phần lớn nhỏ tới mức chỉ máy đo mới ghi được. "Phần lớn động đất xảy ra ở chỗ các mảng gặp nhau": biên tập nhớ đúng, kể cả vành đai quanh Thái Bình Dương.
> Rà chữ 9/11 (tester N4): không đặt ví dụ "có trận nhỏ ở Tây Nguyên" ngay dưới câu "Khi các mảng trượt đột ngột, mặt đất rung lắc" (Tây Nguyên nằm giữa một mảng, có ý kiến cho là các trận ở đó liên quan tới hồ thuỷ điện). Giữ cho chuyên gia: các trận động đất nhỏ ở vùng Kon Plông; nếu đưa lại thì chữ cho trẻ chỉ nói "Tây Nguyên", không nêu năm, độ lớn hay tên tỉnh [CẦN KIỂM].

#### group explore_tsunami
label.en: Tsunami
label.vi: Sóng thần
color: cham
sentence.en: Under the sea, an earthquake can make giant waves.
sentence.vi: Dưới đáy biển, động đất có thể gây ra sóng rất lớn.
image.brief: [hình vẽ] Sơ đồ mặt cắt biển designer tự vẽ theo ý một sơ đồ public domain của USGS (bản trên Commons quá nhỏ cho đường ảnh, Duy 10/11 cho vẽ): dưới đáy biển mảng đại dương trượt xuống dưới mảng lục địa, chỗ vỡ sáng lên, mũi tên cho thấy nước phía trên bị đẩy dâng lên, trên mặt biển con sóng lan ra hai phía về bờ. Không có người, nhà hay thuyền, không có chữ. Không dùng ảnh chụp sóng thần thật: đó là cảnh thảm hoạ có người gặp nạn. Thẻ q4_tsunami, món tray_tsunami và từ vựng tsunami dùng lại hình này. Từ khoá tìm ảnh (EN): tsunami diagram generation NOAA
image.alt.en: A big wave starts from the sea floor
image.alt.vi: Con sóng lớn sinh ra từ đáy biển
examples.1.en: the sea floor moves suddenly
examples.1.vi: đáy biển chuyển động đột ngột
examples.2.en: like a hand pushing bath water
examples.2.vi: giống bàn tay đẩy nước trong bồn tắm
examples.3.en: not made by the wind
examples.3.vi: không phải do gió thổi
> SK-131 (07/12): còn ba ví dụ (K15). Ví dụ hai là so sánh đời thường cho "cả khối nước bị đẩy" (K4); bỏ "pull far back" (chi tiết thêm, không ô Chơi hay câu nào dùng; ý "nước rút" đã không còn ở phần nào khác ngoài ghi chú này). Ý "cả khối nước phía trên bị đẩy lên" vẫn ở giải thích q3.
> [CẦN KIỂM] So sánh bàn tay đẩy nước trong bồn tắm: đáy biển trượt đẩy cả khối nước, khác sóng gió chỉ làm động lớp mặt. Chuyên môn xác nhận.
> SK-063: bốn ví dụ nói sóng thần sinh ra thế nào (tự nhiên). Ví dụ "go up to high ground" · "chạy lên chỗ cao" chuyển sang ô Cùng người lớn; ví dụ "strong shaking near the sea" (dấu hiệu để chạy) bỏ. Ví dụ ba giữ ý "nước rút xa" như một hiện tượng của sóng thần, không kèm lời khuyên. Ví dụ hai và bốn sửa `tsunami_from_wind`.
> [CẦN KIỂM] Sóng thần làm chuyển động cả khối nước từ đáy lên mặt; sóng do gió chỉ làm động lớp nước gần mặt biển. Nước biển không phải lúc nào cũng rút trước khi sóng tới, nên ví dụ ba nói "có thể".

#### group explore_safe
label.en: With a grown-up
label.vi: Cùng người lớn
color: gi_dong
sentence.en: If the ground shakes, drop, cover and hold on.
sentence.vi: Khi đất rung, em cúi xuống, che đầu, bám chắc.
image.brief: [hình vẽ] Lớp học có bảng xanh để trống: một bạn nhỏ quỳ dưới gầm bàn, một tay vòng che đầu và gáy, tay kia nắm chân bàn; vẽ nhìn ngang, mặt cúi, không vẽ nét mặt; không có đồ rơi, không có chữ, cờ, khẩu hiệu hay logo. Không tìm được ảnh diễn tập hợp giấy phép (cả ảnh public domain của FEMA, USGS), nên designer vẽ (Duy 10/11). Từ khoá tìm ảnh (EN): earthquake drill classroom desk
image.alt.en: A child under a desk holds on
image.alt.vi: Bạn nhỏ dưới gầm bàn bám chắc chân bàn
examples.1.en: stay away from windows
examples.1.vi: tránh xa cửa kính
examples.2.en: near the sea, go up high
examples.2.vi: ở gần biển thì lên ngay chỗ cao
examples.3.en: listen to grown-ups
examples.3.vi: nghe lời người lớn
examples.4.en: practise with your class
examples.4.vi: tập cùng các bạn ở lớp
> SK-063 (G3): ô an toàn duy nhất của bài, như ô "Cùng người lớn" SK-063 đặt cho các bài thiên tai. Nhãn cũ "Stay safe" · "Giữ an toàn" đổi theo tên ô; câu cũ "Drop, cover and hold on until the shaking stops." · "Cúi xuống, che đầu, bám chắc tới khi hết rung." viết lại thành câu có điều kiện, chín từ EN. Giữ key `explore_safe` và hình cũ (bạn nhỏ dưới gầm bàn), để file chọn ảnh không đổi.
> Không câu Khởi động, Quiz nào hỏi lại ô này; phần Chơi không dạy ba bước. Ba bước vẫn có trong câu, nên bé vẫn nghe đủ "cúi xuống, che đầu, bám chắc".
> [CẦN KIỂM] Ba bước "cúi xuống, che đầu, bám chắc" (Drop, Cover, Hold On) theo khuyến cáo hiện hành, và cách dịch chính thức của cơ quan phòng chống thiên tai Việt Nam nếu có. Lời khuyên tránh xa cửa kính; ở gần biển mà thấy đất rung mạnh hoặc nước rút xa bất thường thì đi ngay lên chỗ cao, không ở lại xem; nên nói "chạy" hay "đi nhanh" (ví dụ hai viết "lên ngay"). Chuyên môn xác nhận.

### scene
id: ac7e7a59-afd1-4f4d-abf4-e53bdab28182
type: motion_scene
version: 1
min_app_version: 0.5.0
after_group: explore_plates
title.en: Stuck, then slip!
title.vi: Bị kẹt, rồi trượt!
frame.width: 360
frame.height: 300
axis.unit: stage
axis.min: 0
axis.max: 12
axis.label.en: Before and after the slip
axis.label.vi: Trước và sau khi trượt
predict.question.en: What makes the ground shake in an earthquake?
predict.question.vi: Khi động đất, cái gì làm mặt đất rung?
predict.explanation_correct.en: Yes! The plates are stuck, then slip all at once.
predict.explanation_correct.vi: Đúng rồi! Các mảng bị kẹt, rồi bỗng trượt đi.
predict.explanation_wrong.en: Not quite, and that is fine. It is not thunder or wind. Deep down, stuck plates slip suddenly.
predict.explanation_wrong.vi: Chưa đúng, không sao. Không phải sấm hay gió đâu. Ở sâu dưới đất, các mảng bị kẹt bỗng trượt đi.
> SK-217 (Duy duyệt bản HTML 24/12, nháp AI): cảnh đứng **sau ô Các mảng**: bé đoán cái gì làm đất rung, xem hai mảng kẹt rồi trượt, rồi mới đọc.
> Không nhà đổ, không người bị nạn, không sóng thần. Độ trượt và độ rung vẽ lớn hơn thật so với ngôi nhà.

#### predict guess_thunder
label.en: Very loud thunder
label.vi: Tiếng sấm rất to
image.brief: [hình vẽ] Giấy cắt style E, thẻ vuông 1:1, hình "guess_thunder" trong script cảnh.
image.alt.en: A thunder cloud
image.alt.vi: Đám mây có sét

#### predict guess_plates
label.en: Plates slip
label.vi: Các mảng trượt
image.brief: [hình vẽ] Giấy cắt style E, thẻ vuông 1:1, hình "guess_plates" trong script cảnh.
image.alt.en: Two blocks of rock that slipped
image.alt.vi: Hai khối đá bị trượt
correct: true

#### predict guess_wind
label.en: Strong wind
label.vi: Gió mạnh
image.brief: [hình vẽ] Giấy cắt style E, thẻ vuông 1:1, hình "guess_wind" trong script cảnh.
image.alt.en: Curls of wind over grass
image.alt.vi: Những làn gió trên bãi cỏ

#### layer bg
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "bg" trong script cảnh.
image.alt.en: A blue sky
image.alt.vi: Bầu trời xanh
x: 180
y: 150
w: 360
h: 300

#### layer left
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "left" trong script cảnh.
image.alt.en: The plate on the left
image.alt.vi: Mảng bên trái
x: 180
y: 150
w: 360
h: 300

#### layer tree_b
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "tree_b" trong script cảnh.
image.alt.en: A smaller tree
image.alt.vi: Một cái cây nhỏ hơn
x: 312
y: 150
w: 80
h: 160

#### layer right
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "right" trong script cảnh.
image.alt.en: The plate on the right
image.alt.vi: Mảng bên phải
x: 180
y: 150
w: 360
h: 300

#### layer rings
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "rings" trong script cảnh.
image.alt.en: Rings spreading from the slip
image.alt.vi: Vòng tròn lan ra từ chỗ trượt
x: 178
y: 218
w: 120
h: 120
opacity: 0
scale: 0.2

#### layer deep
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "deep" trong script cảnh.
image.alt.en: Dark rock deep below
image.alt.vi: Lớp đá sẫm ở dưới sâu
x: 180
y: 150
w: 360
h: 300

#### layer house
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "house" trong script cảnh.
image.alt.en: A house with a red roof
image.alt.vi: Ngôi nhà mái đỏ
x: 74
y: 142
w: 90
h: 110

#### layer tree
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "tree" trong script cảnh.
image.alt.en: A tree
image.alt.vi: Một cái cây
x: 246
y: 144
w: 80
h: 160

#### layer dust
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "dust" trong script cảnh.
image.alt.en: A little dust
image.alt.vi: Một chút bụi
x: 164
y: 138
w: 70
h: 40
opacity: 0

#### layer lab_left
kind: label
label.en: One plate
label.vi: Một mảng
x: 24
y: 206
anchor: leading
tone: light

#### layer lab_right
kind: label
label.en: Another plate
label.vi: Mảng khác
x: 250
y: 206
anchor: leading
tone: light

#### track left_x
layer: left
prop: x
kf.1: 0 | 180
kf.2: 5.2 | 180
kf.3: 5.38 | 182.84
kf.4: 5.55 | 180
kf.5: 5.73 | 182.52
kf.6: 5.9 | 180
kf.7: 6.08 | 182.21
kf.8: 6.25 | 180
kf.9: 6.43 | 181.92
kf.10: 6.6 | 180
kf.11: 6.78 | 181.63
kf.12: 6.95 | 180
kf.13: 7.13 | 181.35
kf.14: 7.3 | 180
kf.15: 7.48 | 181.09
kf.16: 7.65 | 180
kf.17: 7.83 | 180.84
kf.18: 8 | 180
kf.19: 8.18 | 180.6
kf.20: 8.35 | 180
kf.21: 8.53 | 180.39
kf.22: 8.7 | 180
kf.23: 8.88 | 180.2
kf.24: 9.05 | 180
kf.25: 9.23 | 180.05
kf.26: 9.4 | 180
kf.27: 12 | 180

#### track right_x
layer: right
prop: x
kf.1: 0 | 180
kf.2: 4.8 | 180
kf.3: 5.2 | 180
kf.4: 5.38 | 180
kf.5: 5.55 | 177.32
kf.6: 5.73 | 180
kf.7: 5.9 | 177.63
kf.8: 6.08 | 180
kf.9: 6.25 | 177.94
kf.10: 6.43 | 180
kf.11: 6.6 | 178.23
kf.12: 6.78 | 180
kf.13: 6.95 | 178.51
kf.14: 7.13 | 180
kf.15: 7.3 | 178.78
kf.16: 7.48 | 180
kf.17: 7.65 | 179.04
kf.18: 7.83 | 180
kf.19: 8 | 179.28
kf.20: 8.18 | 180
kf.21: 8.35 | 179.51
kf.22: 8.53 | 180
kf.23: 8.7 | 179.71
kf.24: 8.88 | 180
kf.25: 9.05 | 179.88
kf.26: 9.23 | 180
kf.27: 9.4 | 180
kf.28: 12 | 180

#### track right_y
layer: right
prop: y
kf.1: 0 | 150
kf.2: 4.8 | 150
kf.3: 5.2 | 134
kf.4: 12 | 134

#### track tree_y
layer: tree
prop: y
kf.1: 0 | 144
kf.2: 4.8 | 144
kf.3: 5.2 | 128
kf.4: 12 | 128

#### track tree_b_y
layer: tree_b
prop: y
kf.1: 0 | 150
kf.2: 4.8 | 150
kf.3: 5.2 | 134
kf.4: 12 | 134

#### track tree_rotation
layer: tree
prop: rotation
kf.1: 0 | 0
kf.2: 5 | 0
kf.3: 5.27 | 6.5
kf.4: 5.53 | -6.01
kf.5: 5.8 | 5.52
kf.6: 6.07 | -5.05
kf.7: 6.33 | 4.59
kf.8: 6.6 | -4.13
kf.9: 6.87 | 3.69
kf.10: 7.13 | -3.26
kf.11: 7.4 | 2.84
kf.12: 7.67 | -2.44
kf.13: 7.93 | 2.05
kf.14: 8.2 | -1.68
kf.15: 8.47 | 1.32
kf.16: 8.73 | -0.99
kf.17: 9 | 0.68
kf.18: 9.27 | -0.4
kf.19: 9.53 | 0.16
kf.20: 9.8 | 0
kf.21: 12 | 0

#### track tree_b_rotation
layer: tree_b
prop: rotation
kf.1: 0 | 0
kf.2: 5.1 | 0
kf.3: 5.35 | 5.61
kf.4: 5.59 | -5.23
kf.5: 5.84 | 4.86
kf.6: 6.08 | -4.49
kf.7: 6.32 | 4.13
kf.8: 6.57 | -3.77
kf.9: 6.82 | 3.43
kf.10: 7.06 | -3.09
kf.11: 7.31 | 2.76
kf.12: 7.55 | -2.44
kf.13: 7.8 | 2.12
kf.14: 8.04 | -1.82
kf.15: 8.29 | 1.53
kf.16: 8.53 | -1.25
kf.17: 8.78 | 0.99
kf.18: 9.02 | -0.74
kf.19: 9.27 | 0.51
kf.20: 9.51 | -0.3
kf.21: 9.75 | 0.12
kf.22: 10 | 0
kf.23: 12 | 0

#### track house_rotation
layer: house
prop: rotation
kf.1: 0 | 0
kf.2: 5 | 0
kf.3: 5.17 | 1.7
kf.4: 5.33 | -1.61
kf.5: 5.5 | 1.51
kf.6: 5.67 | -1.42
kf.7: 5.83 | 1.33
kf.8: 6 | -1.24
kf.9: 6.17 | 1.15
kf.10: 6.33 | -1.06
kf.11: 6.5 | 0.98
kf.12: 6.67 | -0.89
kf.13: 6.83 | 0.81
kf.14: 7 | -0.73
kf.15: 7.17 | 0.65
kf.16: 7.33 | -0.58
kf.17: 7.5 | 0.5
kf.18: 7.67 | -0.43
kf.19: 7.83 | 0.36
kf.20: 8 | -0.3
kf.21: 8.17 | 0.23
kf.22: 8.33 | -0.18
kf.23: 8.5 | 0.12
kf.24: 8.67 | -0.07
kf.25: 8.83 | 0.03
kf.26: 9 | 0
kf.27: 12 | 0

#### track rings_opacity
layer: rings
prop: opacity
kf.1: 0 | 0
kf.2: 4.8 | 0
kf.3: 5 | 0.9
kf.4: 7.6 | 0
kf.5: 12 | 0

#### track rings_scale
layer: rings
prop: scale
kf.1: 0 | 0.2
kf.2: 4.8 | 0.2
kf.3: 7.6 | 0.98
kf.4: 12 | 0.98

#### track dust_opacity
layer: dust
prop: opacity
kf.1: 0 | 0
kf.2: 4.8 | 0
kf.3: 5.3 | 0.9
kf.4: 8.6 | 0
kf.5: 12 | 0

#### track dust_y
layer: dust
prop: y
kf.1: 0 | 138
kf.2: 4.8 | 138
kf.3: 8.6 | 116

#### cue c_stuck
t: 0
say.en: Two giant plates press together. They are stuck.
say.vi: Hai mảng rất lớn ép vào nhau. Chúng bị kẹt.
alt.en: The ground cut open. Two blocks of rock meet at a slanted crack.
alt.vi: Mặt đất cắt dọc. Hai khối đá gặp nhau ở một vết nứt nghiêng.

#### cue c_push
t: 4.6
run_seconds: 3
say.en: They push and push, very slowly, for many years.
say.vi: Chúng cứ đẩy nhau, rất chậm, trong nhiều năm.
alt.en: The two blocks are pressed tight.
alt.vi: Hai khối đá ép sát vào nhau.

#### cue c_slip
t: 5.6
run_seconds: 1
say.en: Suddenly, they slip!
say.vi: Bỗng nhiên, chúng trượt!
alt.en: The right block has jumped up. The layers no longer line up.
alt.vi: Khối bên phải nhảy lên. Các lớp đá không còn khớp nhau.

#### cue c_shake
t: 8
run_seconds: 3.5
say.en: The ground shakes. This is an earthquake.
say.vi: Mặt đất rung lắc. Đó là động đất.
alt.en: The trees and the house sway.
alt.vi: Cây và ngôi nhà lắc lư.

#### cue c_still
t: 12
run_seconds: 3
say.en: The shaking stops. The ground is still again.
say.vi: Hết rung rồi. Mặt đất lại đứng yên.
alt.en: All is still. The right side stays a little higher.
alt.vi: Mọi thứ đứng yên. Bên phải vẫn cao hơn một chút.

### new_words
id: e9e1d858-9b8c-4673-b460-0c1090fc4083
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: earthquake, tsunami, plate, shake

## Chơi

> SK-117 lô 4 (content-editor 06/12, nháp AI): khay cũ `build_tray` (id cũ `6e4e5c30-…` thôi dùng) đổi sang **ráp hình lớn bậc 4**, `arrange_board` `row` (`causal_chain`), **capstone** của chủ đề: sáu ô, ô một là ô mốc "Plates move slowly", năm thẻ bé đặt, **không nhãn mũi tên**. Chuỗi: Mảng chuyển động chậm → Mảng trượt đột ngột → Động đất dưới biển → Sóng lớn bắt đầu → Sóng lớn lan qua biển → Sóng thần vào tới bờ.
> Ráp ý của cả chủ đề: ba ô Học (ô Các mảng: chuyển động rất chậm, rồi có lúc trượt đột ngột; ô Động đất; ô Sóng thần: đáy biển chuyển động, cả khối nước bị đẩy lên) và bài 1, 2 (sóng đi qua đại dương). Bé thấy một chuỗi nguyên nhân dài từ chuyện chậm tới chuyện nhanh. Gỡ `last_not_capstone` và `curve_drop` 04 → 05.
> **Lệch Bảng rà:** Bảng rà ghi ô mốc "Lớp trong nóng" và chuỗi mảng trượt → rung lắc → động đất dưới đáy biển → sóng lớn đi qua đại dương → sóng thần vào bờ. Bài này không dạy "lớp manti nóng đẩy các mảng" (bài 3 không nói manti chuyển động; bài 5 chỉ nói các mảng chuyển động rất chậm), nên ô mốc là "Mảng chuyển động chậm" (ô Học `explore_plates`, ví dụ ba). Bỏ bước "rung lắc" riêng (trùng bước động đất dưới biển), thêm hai bước nước đi ra (sóng bắt đầu, sóng lan) để đủ sáu ô mà vẫn một chuỗi nhân quả. Thẻ "tới bờ" là hình vẽ nhẹ, không người, không nhà, không đổ nát.
> Kiểm trùng Quiz: không câu `order_sequence`; câu q3 hỏi "cái gì gây ra sóng thần" (một đáp án), câu q4 `fill_blank_bank`. Không trùng thứ tự.
> Bỏ khay cũ: đèn treo đung đưa (`tray_lamp`) và bãi biển nước rút xa (`tray_drawback`) thôi dùng (không bài nào khác trỏ tới; ý nước rút "có thể" vẫn ở ô Sóng thần ví dụ ba); cốc nước rung (`q1_shake`), mưa to (`q1_rain`) là "Dùng lại hình", bỏ không ảnh hưởng gốc; bẫy "mưa to" và "sóng do gió" bỏ (giỏ Discoverer không có bẫy; ý `tsunami_from_wind` vẫn ở ô Sóng thần ví dụ bốn và câu q6). **Ảnh gốc chuyển chỗ:** `tray_wind_waves` → lựa chọn `q2_waves` (hình câu q6 trỏ theo). Giữ khoá `tray_rocks`, `tray_seafloor` cho hai thẻ vì ảnh gốc nằm ở thẻ đó (`tray_seafloor`: lựa chọn `q3_seafloor`, từ `sea_floor` trỏ vào). Thẻ dùng lại ảnh có sẵn đổi khoá `arrange_`: `arrange_plates` (từ `explore_plates`), `arrange_wave` (từ `explore_tsunami`; thay `tray_tsunami`).
> Sáu thẻ hình vẽ (một kiểu hình, cùng nét); hai hình vẽ mới (`arrange_cross`, `arrange_shore`), bốn thẻ có sẵn (hai cắt vuông từ ô Học).

### arrange
id: c49c209e-cf80-4969-ac2b-6775bf28a115
type: arrange_board
version: 1
layout: row
prompt.en: Put the steps in order, from plates to a tsunami.
prompt.vi: Em xếp các bước theo thứ tự, từ mảng tới sóng thần.
fixed: arrange_s1
messages.start.en: Plates move slowly first. What comes next?
messages.start.vi: Các mảng chuyển động chậm trước. Rồi tới bước nào?
messages.done.en: Great! A slip under the sea can start a tsunami.
messages.done.vi: Tuyệt! Mảng trượt dưới biển có thể gây ra sóng thần.
> `prompt` mười từ; `start` hai câu, năm và ba từ; `done` hai câu, một và chín từ. Chữ mới, **cần clip** EN và VI (`prompt`, `start`, `done`, sáu nhãn thẻ, năm `feedback`).

#### slot arrange_s1
answer: arrange_plates

#### slot arrange_s2
answer: tray_rocks

#### slot arrange_s3
answer: tray_seafloor

#### slot arrange_s4
answer: arrange_wave

#### slot arrange_s5
answer: arrange_cross

#### slot arrange_s6
answer: arrange_shore

#### card arrange_cross
label.en: Waves cross the sea
label.vi: Sóng lớn lan qua biển
feedback.en: How far has the wave travelled from the start?
feedback.vi: Con sóng đã đi xa nơi bắt đầu chưa?
image.brief: [hình vẽ] Mặt biển khơi nhìn từ trên cao xuống chếch: một dải sóng dài, thấp, trải rộng từ giữa khung ra hai bên, không có bọt trắng dữ dội, không có đỉnh nhọn; nước xanh thẫm, không có bờ, không có thuyền, người, nhà, không có chữ. Gợi "sóng lớn lan đi rất xa" nhẹ nhàng, không gây sợ; cùng nét các hình vẽ khác của bảng (sơ đồ `explore_tsunami`, `tray_seafloor`). Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): wide low ocean swell aerial illustration
image.alt.en: A long, low wave spreading across the open sea
image.alt.vi: Con sóng dài, thấp lan rộng trên biển khơi

#### card arrange_plates
label.en: Plates move slowly
label.vi: Mảng chuyển động chậm
image.brief: Dùng lại hình `explore_plates` (cắt vuông 1:1, quả trứng luộc nứt vỏ trên mặt bàn). Từ khoá tìm ảnh (EN): boiled egg cracked shell
image.alt.en: A cracked boiled egg
image.alt.vi: Quả trứng luộc nứt vỏ
> Ô mốc, không cần `feedback`.

#### card arrange_shore
label.en: Wave reaches shore
label.vi: Sóng vào tới bờ
feedback.en: Where does a wave from the sea end up?
feedback.vi: Con sóng từ biển cuối cùng đi tới đâu?
image.brief: [hình vẽ] Một bãi biển vắng lúc ban ngày: nước biển dâng cao hơn thường, một con sóng lớn nhưng êm, mặt nước loang lên cát và mấy tảng đá, dừa ở xa; không có người, nhà, thuyền, xe, không có đồ đổ nát, không có bọt trắng dữ dội, không có chữ. Không phải cảnh thảm hoạ (không có người gặp nạn); cùng nét `tray_drawback` cũ và `explore_tsunami`. Thẻ vuông 1:1. Từ khoá tìm ảnh (EN): calm beach high water wave rocks illustration
image.alt.en: A big, gentle wave rolling onto an empty beach
image.alt.vi: Con sóng lớn, êm, tràn lên bãi biển vắng

#### card arrange_wave
label.en: A big wave starts
label.vi: Sóng lớn bắt đầu
feedback.en: The water above is pushed up. What pushes it?
feedback.vi: Nước phía trên bị đẩy lên. Cái gì đẩy nó?
image.brief: Dùng lại hình `explore_tsunami` (cắt vuông 1:1, sơ đồ mặt cắt biển, sóng lớn sinh ra từ đáy biển). Từ khoá tìm ảnh (EN): tsunami diagram generation NOAA
image.alt.en: A big wave starts from the sea floor
image.alt.vi: Con sóng lớn sinh ra từ đáy biển

#### card tray_rocks
label.en: Plates slip suddenly
label.vi: Mảng trượt đột ngột
feedback.en: Slow plates get stuck. What happens when they let go?
feedback.vi: Mảng chậm bị kẹt lại. Khi chúng thoát ra thì sao?
image.brief: [hình vẽ] Mặt cắt dưới lòng đất: hai khối đá lớn áp sát nhau, hai mũi tên nhỏ ngược chiều ở chỗ tiếp giáp cho thấy hai bên trượt; phía trên là một dải đất có cỏ và vài cái cây, không có nhà, không có người; vẽ lại theo ý sơ đồ của ô `explore_quake`, cùng nét các hình vẽ khác của kệ; không có chữ, không có nhãn.
image.alt.en: Two blocks of rock slip under the ground
image.alt.vi: Hai khối đá trượt dưới lòng đất

#### card tray_seafloor
label.en: Quake under the sea
label.vi: Động đất dưới biển
feedback.en: The sea floor moves. What moved it?
feedback.vi: Đáy biển chuyển động. Cái gì làm nó chuyển động?
image.brief: [hình vẽ] Mặt cắt một vùng biển: dưới đáy biển hai mảng đá áp sát, một mảng trượt xuống dưới mảng kia, hai mũi tên nhỏ chỉ hướng trượt, chỗ tiếp giáp sáng lên; mặt biển phía trên còn phẳng, chưa có sóng lớn (khác sơ đồ `explore_tsunami`); không có người, nhà, thuyền, không có chữ; cùng nét sơ đồ `explore_tsunami`. Câu q3 và từ `sea_floor` dùng lại hình này.
image.alt.en: The sea floor slips under a calm sea
image.alt.vi: Đáy biển trượt dưới mặt biển còn yên

> Sáu thẻ, năm thẻ bé đặt (trong `arrange_card_count` Discoverer ba tới sáu). Nhãn EN dài nhất hai mươi ký tự ("Plates slip suddenly"), VI dài nhất hai mươi mốt ("Mảng chuyển động chậm", "Sóng lớn lan qua biển"); trong ngưỡng SK-116 (EN ≤ 22, VI ≤ 21). `feedback` dài nhất mười từ, hỏi cách nghĩ, không nói ô nào. Thẻ trong file không theo thứ tự đúng.
> Số chỗ dùng ảnh trong bài (tối đa ba): `explore_plates` bốn (ô Học, `q2_plates`, từ `plate`, thẻ này); `explore_tsunami` bốn (ô Học, `q4_tsunami`, từ `tsunami`, thẻ này; như khay cũ, không tăng); `tray_seafloor` ba (thẻ này, `q3_seafloor`, từ `sea_floor`). Nếu `images check` báo `places_in_lesson` ở `explore_plates`, designer cho phương án khác cho ô mốc.
> [CẦN KIỂM] "Mảng trượt đột ngột" rồi "đáy biển chuyển động" là cách giản lược của ý chính hai, ba ("When plates slip suddenly…", "An earthquake under the sea can make a tsunami"). Sóng thần cũng có thể do núi lửa hay sạt lở dưới biển; lời `done` nói "có thể" ("can start a tsunami") và không nói "chỉ".

## Quiz

> SK-063: q1, q2, q4 giữ nguyên. q3, q5, q6 đổi sang ý tự nhiên (trước là ba câu an toàn: việc nào an toàn trong lớp, Lan nên làm gì khi biển rút, Na cúi xuống che đầu). Không câu nào hỏi về an toàn.
> DOK từ q1 tới q6: 1, 1, 2, 2, 2, 3 (Discoverer 2·3·1). Bốn format: `single_choice` (q1, q5), `fill_blank_bank` (q2, q4), `multi_choice` (q3, một đáp án đúng), `true_false` (q6, Na nói đúng). Đúng một câu misconception (q6, `tsunami_from_wind`).

### q1
id: 7f2a056d-1545-43d0-8b1c-a1f55dc5a6b0
format: single_choice
version: 1
dok: 1
prompt.en: What happens in an earthquake?
prompt.vi: Khi có động đất, điều gì xảy ra?
image.brief: [ảnh] Vết đứt gãy San Andreas (Mỹ) chụp từ trên cao: một đường rãnh dài chạy thẳng qua vùng đồi khô, là chỗ hai mảng gặp nhau trên đất liền; ảnh public domain của USGS hoặc NASA, không kèm logo; không có người, nhà, không có chữ. Ảnh cho thấy nơi các mảng trượt, không cho thấy mặt đất rung, để không lộ đáp án; ảnh cũng không giống ảnh lựa chọn nào. Câu q4 dùng lại ảnh này. Từ khoá tìm ảnh (EN): San Andreas Fault aerial Carrizo Plain
image.alt.en: A long line where two plates meet
image.alt.vi: Đường dài nơi hai mảng gặp nhau
hint.en: Plates slip under our feet. What do we feel?
hint.vi: Các mảng trượt ngay dưới chân mình. Mình cảm thấy gì?
explanation_correct.en: Plates slip, and the shaking spreads through the ground.
explanation_correct.vi: Các mảng trượt, rung lắc lan khắp mặt đất.
explanation_wrong.en: Plates slip suddenly, like a stuck drawer. The ground shakes.
explanation_wrong.vi: Các mảng trượt đột ngột, như ngăn kéo bị kẹt. Mặt đất rung lắc.
> Lựa chọn dung nham ôn bài bốn và tách động đất khỏi núi lửa. Hai hiện tượng hay xảy ra ở cùng vùng, nên trẻ dễ lẫn.

#### option q1_rain
correct: false
feedback.en: Rain falls from clouds, not from under the ground.
feedback.vi: Mưa rơi từ mây, không từ dưới đất.
label.en: heavy rain
label.vi: mưa to
image.brief: [hình vẽ] Mưa to trắng xoá trút xuống một căn nhà mái ngói giữa vườn cây, trước nhà có vũng nước gợn; không có người, không có chữ; cùng nét với hình cốc nước của lựa chọn `q1_shake`. Câu q2 bài năm *Khủng long*, món tray_rain và lựa chọn q3_rain dùng lại hình này. Từ khoá tìm ảnh (EN): heavy rain house garden
image.alt.en: Heavy rain
image.alt.vi: Mưa to
> SK-033 (Duy duyệt ảnh 10/11): khác brief cũ ("[ảnh] Mưa to mùa mưa trên một con phố nhỏ ở Việt Nam…"). Nhãn "heavy rain · mưa to" không đổi.
> SK-033 (10/11 tối): hình tự vẽ thay ảnh mưa to dùng lại của câu q1 bài bốn, để ba lựa chọn của câu q1 cùng là hình vẽ (lựa chọn đúng `q1_shake` là hình vẽ). Alt giữ.

#### option q1_shake
correct: true
label.en: the ground shakes
label.vi: mặt đất rung lắc
image.brief: [hình vẽ] Một cốc nước thuỷ tinh đặt trên bàn gỗ trong phòng, mặt nước gợn những vòng tròn nhỏ như khi bàn đang rung, hai bên cốc có vài nét rung nhỏ; vẽ gần ngang mặt bàn, phía sau trơn; không có người, không có nhãn hiệu, không có chữ. Không vẽ cảnh đồ đổ vỡ. Câu q4 (thẻ q4_shakes), món tray_glass và từ vựng earthquake dùng lại ảnh này. Từ khoá tìm ảnh (EN): glass water ripples table
image.alt.en: Water shaking in a glass
image.alt.vi: Nước trong cốc đang rung
> SK-033 (9/11): ảnh thật khó chụp được cả căn phòng đang rung (đèn đung đưa, khung ảnh lệch) mà không thành cảnh đổ vỡ, nên lấy cốc nước gợn sóng. Alt đổi từ "A room shaking · Căn phòng đang rung" theo ảnh mới.

#### option q1_lava
correct: false
feedback.en: Lava pours out when a volcano erupts.
feedback.vi: Dung nham trào ra khi núi lửa phun.
label.en: lava comes out
label.vi: dung nham trào ra
image.brief: [hình vẽ] Một núi lửa đang phun trào lúc chạng vạng, vẽ từ xa: cột dung nham đỏ ở miệng núi, hai dòng dung nham chảy xuống sườn, cột tro mờ phía trên; không có người, không có nhà cửa, không có ngọn lửa cháy rừng, không có chữ; cùng nét với hình cốc nước của lựa chọn `q1_shake`. Thẻ q4_erupts dùng lại hình này. Từ khoá tìm ảnh (EN): volcano erupting lava night distant
image.alt.en: A volcano erupting
image.alt.vi: Núi lửa đang phun trào
> SK-033 (10/11 tối): hình tự vẽ thay ảnh dùng lại `explore_erupt` của bài bốn, để ba lựa chọn của câu q1 cùng là hình vẽ. Vẫn vẽ từ xa, không gây sợ, theo luật của chủ đề. Alt giữ.

### q2
id: 3ef40af2-c802-4954-90b8-ffed99258be5
format: fill_blank_bank
version: 3
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: [ảnh] Mặt ruộng khô nứt nẻ thành nhiều mảng lớn nhỏ, chụp từ trên xuống; không có người, không có chữ. Ảnh gợi ý "vỡ thành nhiều mảng" mà không chỉ lớp nào của Trái Đất, để không lộ đáp án. Không dùng hình ô explore_plates (quả trứng nứt vỏ): bé đã học vỏ trứng giống vỏ Trái Đất, nên hình đó lộ đáp án. Từ khoá tìm ảnh (EN): mud cracked dry ground
image.alt.en: Dry ground cracked into pieces
image.alt.vi: Mặt đất khô nứt thành nhiều mảng
sentence.en: Earth's crust is broken into giant {1}.
sentence.vi: Vỏ Trái Đất vỡ thành những {1} khổng lồ.
answers: q2_plates
hint.en: Remember why the ground shakes in an earthquake.
hint.vi: Em nhớ lại vì sao mặt đất rung khi có động đất nhé.
> SK-047 (15/11, nháp AI): gợi ý trước hỏi "thứ gì trượt dưới chân", câu trả lời chính là đáp án; nút gợi ý mở được trước khi trả lời. Gợi ý mới trỏ ý chính một, bé tự nhớ tên.
explanation_correct.en: We live on these plates, and they move slowly.
explanation_correct.vi: Mình sống trên các mảng ấy, chúng dịch chuyển rất chậm.
explanation_wrong.en: Think of the cracked eggshell. Its pieces are plates.
explanation_wrong.vi: Em nghĩ tới vỏ trứng nứt. Các mảnh của nó là các mảng.
> SK-047 (15/11, nháp AI): câu Từ mới phải điền một từ core của bài (earthquake, tsunami, plate, shake). Câu gần câu ví dụ của từ `plate`, nhớ lại ý chính một. Ba thẻ cùng số nhiều; hai thẻ sai (sóng, núi lửa) là hai thứ bé đã gặp trong chủ đề. Hình câu hỏi ẩn ở A2 vì mọi thẻ từ có hình; giữ để dùng khi không ẩn.
> [CẦN KIỂM] (tester, lỗi nhỏ 10, vẫn áp) Thật ra mảng gồm vỏ Trái Đất và phần trên cùng của lớp manti. Câu "Earth's crust is broken into giant plates" là cùng cách giản lược của ý chính một, từ `plate` và ô `explore_plates`. Nếu chuyên môn muốn nói "lớp ngoài cùng cứng" thay cho "vỏ Trái Đất", sửa cả bốn chỗ cùng lúc.
> SK-033 (9/11), chỗ chưa chắc: ảnh ruộng khô nứt nẻ là cách so sánh như quả trứng nứt vỏ. Bé có thể nghĩ mảng là những vết nứt nhỏ trên mặt đất, hoặc ruộng nứt vì động đất. Nhờ tester xem; nếu thấy hiểu nhầm thì đổi sang ảnh Trái Đất từ vũ trụ của từ surface ở bài một.

#### bank q2_plates
label.en: plates
label.vi: mảng
image.brief: Dùng lại hình `explore_plates`. Từ khoá tìm ảnh (EN): boiled egg cracked shell
image.alt.en: A cracked boiled egg
image.alt.vi: Quả trứng luộc nứt vỏ

#### bank q2_waves
label.en: waves
label.vi: con sóng
feedback.en: Waves move across the sea, not under the ground.
feedback.vi: Sóng chạy trên mặt biển, không ở dưới đất.
image.brief: [hình vẽ] Mặt biển một ngày gió to: sóng bạc đầu nối nhau, hàng dừa trên bờ nghiêng theo gió, mây bay nhanh; vẽ từ trên bờ nhìn ra; không có người, thuyền, nhà, không có chữ; cùng nét các hình vẽ khác của bài. Hình này không giống sơ đồ sóng thần (không có mặt cắt, không thấy đáy biển). Câu q6 dùng lại hình này. (SK-117 lô 4: ảnh gốc chuyển từ món khay cũ `tray_wind_waves` sang thẻ này, cùng hình, cùng bản cắt.)
image.alt.en: Big waves on a windy day
image.alt.vi: Sóng lớn trong ngày gió to
> SK-063 (tester lượt 1, N3): trước dùng lại ảnh chụp `wave` (các bạn nhỏ chơi ở mép sóng), nên thẻ đúng `q2_plates` (hình vẽ quả trứng nứt) là hình vẽ duy nhất giữa một ảnh chụp và một hình vẽ. Nay cả ba thẻ là hình tự vẽ của bài, cùng nét: quả trứng nứt (`explore_plates`), sóng do gió (`tray_wind_waves`), núi lửa phun (`q1_lava`). Sóng do gió giữ cùng vai sai như ở kệ Chơi. Nhãn, `feedback` không đổi; không cần chạy lại `tts`.

#### bank q2_volcanoes
label.en: volcanoes
label.vi: núi lửa
feedback.en: Volcanoes are where melted rock comes out.
feedback.vi: Núi lửa là nơi đá nóng chảy trào ra.
image.brief: Dùng lại hình `q1_lava`. Từ khoá tìm ảnh (EN): volcano erupting lava night distant
image.alt.en: A volcano erupting
image.alt.vi: Núi lửa đang phun trào
> SK-047 (15/11): ba thẻ dùng lại hình có sẵn của bài; không cần hình mới. Thẻ đúng là hình quả trứng nứt (cách so của bài), không phải hình của câu. SK-063 (22/11): thẻ sóng đổi sang hình vẽ `tray_wind_waves` (xem dưới `q2_waves`), cả ba thẻ cùng là hình vẽ; `version` 3 vì hình thẻ đổi.

### q3
id: 429f6670-befe-4b33-9297-6c5903dd761f
format: multi_choice
version: 3
dok: 2
prompt.en: Which ones can start a tsunami?
prompt.vi: Những gì có thể gây ra sóng thần?
image.brief: Dùng lại hình `tray_sea` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): sea horizon fishing boat
image.alt.en: The wide blue sea
image.alt.vi: Biển xanh rộng
instruction.en: Pick the right answer or answers.
instruction.vi: Em chọn đáp án đúng (có thể nhiều hơn một).
> version giữ (SK-168): chỉ đổi instruction (A8).
hint.en: Remember the steps you just put in order.
hint.vi: Em nhớ lại các bước em vừa xếp nhé.
> SK-117 lô 4 (06/12): gợi ý cũ nói "ba bước vừa chơi" (khay cũ ba nhóm); Chơi mới có sáu ô, nên đổi chữ. Chữ Spoken đổi, **cần clip lại** EN và VI. Không đổi đáp án, DOK, lựa chọn.
explanation_correct.en: Slipping plates push up all the water above them.
explanation_correct.vi: Mảng trượt đẩy cả khối nước phía trên lên.
explanation_wrong.en: Slipping plates push up the water. Rain and ships do not.
explanation_wrong.vi: Mảng trượt đẩy nước lên. Mưa và tàu thì không.
> SK-063: câu mới thay câu an toàn cũ ("When the classroom shakes, what is safe?"); giữ `id`, `version` 3. DOK 2: phân loại ba thứ làm biển dậy sóng, chỉ một thứ gây ra sóng thần (ý chính ba, ô Sóng thần, nhóm Mảng trượt của phần Chơi).
> Một đáp án đúng, có chủ ý: luật phân bố MC của chủ đề (năm câu MC: bài một một đúng, bài hai ba đúng, bài ba hai đúng, bài bốn hai đúng; câu này một đúng), không số nào quá một nửa. `instruction` "Pick the right answer or answers." (SK-168: đổi từ "Pick all…" vì chỉ một đáp án đúng; SK-047 cũ).
> Không có núi lửa trong lựa chọn (núi lửa dưới biển cũng có thể gây sóng thần, ghi chú ở ý chính ba). Không có "gió mạnh": để dành câu q6.
> Hình câu hỏi là biển khơi yên (bài một), không cho thấy đáy biển hay con sóng lớn. Ba lựa chọn cùng là hình vẽ.

#### option q3_rain
correct: false
feedback.en: Rain only falls on the top of the sea.
feedback.vi: Mưa chỉ rơi trên mặt biển.
label.en: heavy rain
label.vi: mưa to
image.brief: Dùng lại hình `q1_rain`. Từ khoá tìm ảnh (EN): heavy rain house garden
image.alt.en: Heavy rain
image.alt.vi: Mưa to

#### option q3_seafloor
correct: true
label.en: the sea floor slips
label.vi: đáy biển trượt
image.brief: Dùng lại hình `tray_seafloor`.
image.alt.en: The sea floor slips under a calm sea
image.alt.vi: Đáy biển trượt dưới mặt biển còn yên

#### option q3_ship
correct: false
feedback.en: A ship makes only small waves behind it.
feedback.vi: Tàu chỉ tạo ra sóng nhỏ phía sau.
label.en: a big ship
label.vi: con tàu lớn
image.brief: [hình vẽ] Một con tàu chở hàng lớn chạy giữa biển khơi, vẽ chếch từ trên cao, phía sau tàu có vệt sóng nhỏ hình chữ V; không có cờ, tên tàu, logo, người hay chữ; cùng nét các hình vẽ của bài.
image.alt.en: A big ship at sea
image.alt.vi: Con tàu lớn trên biển

### q4
id: bac04e49-671b-4039-84a2-156300d4a627
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing words
prompt.vi: Chọn những từ còn thiếu
image.brief: Dùng lại hình `q1`. Ảnh vết đứt gãy chỉ minh hoạ "các mảng trượt", không cho thấy rung lắc hay sóng, để không lộ đáp án. Từ khoá tìm ảnh (EN): San Andreas Fault aerial Carrizo Plain
image.alt.en: A long line where two plates meet
image.alt.vi: Đường dài nơi hai mảng gặp nhau
sentence.en: Plates slip, and the ground {1}. Under the sea, this can make a {2}.
sentence.vi: Các mảng trượt, và mặt đất {1}. Dưới đáy biển, điều đó có thể gây ra {2}.
answers: q4_shakes, q4_tsunami
hint.en: Two words are about volcanoes. Leave them out.
hint.vi: Có hai từ nói về núi lửa. Em bỏ qua hai từ đó nhé.
explanation_correct.en: An earthquake under the sea can make giant waves.
explanation_correct.vi: Động đất dưới biển có thể gây sóng rất lớn.
explanation_wrong.en: Lava and erupts belong with volcanoes, not earthquakes.
explanation_wrong.vi: Dung nham và phun trào là chuyện của núi lửa.
> DOK 2: bé nối ý chính hai với ý chính ba thành một chuỗi nguyên nhân và kết quả, rồi loại hai từ của bài bốn (phun trào, dung nham). Đây là câu hai chỗ trống đầu tiên trong nội dung thật (xem Ghi chú cho dev).

#### bank q4_lava
label.en: lava
label.vi: dung nham
feedback.en: Lava comes from volcanoes, not from slipping plates.
feedback.vi: Dung nham đến từ núi lửa, không do mảng trượt.
image.brief: [hình vẽ] Một dòng dung nham đỏ rực chảy xuống sườn núi lửa màu tối, vẽ gần vừa; mặt dòng có lớp vỏ nguội sẫm màu nứt thành mảng, khe nứt sáng cam; không có người, không có ngọn lửa, không có chữ; cùng nét với ba thẻ kia của câu q4. Lựa chọn `w1_lava` dùng lại hình này (SK-063). Từ khoá tìm ảnh (EN): lava flow volcano slope
image.alt.en: Red-hot lava on a volcano
image.alt.vi: Dung nham đỏ rực trên sườn núi lửa
> SK-033 (10/11 tối): hình tự vẽ thay ảnh dùng lại `q4_slope` của bài bốn, để bốn thẻ cùng là hình vẽ. Alt giữ.

#### bank q4_shakes
label.en: shakes
label.vi: rung lắc
image.brief: Dùng lại hình `q1_shake`. Từ khoá tìm ảnh (EN): glass water ripples table
image.alt.en: Water shaking in a glass
image.alt.vi: Nước trong cốc đang rung

#### bank q4_erupts
label.en: erupts
label.vi: phun trào
feedback.en: Erupts is a word for volcanoes.
feedback.vi: Phun trào là từ dùng cho núi lửa.
image.brief: Dùng lại hình `q1_lava`. Từ khoá tìm ảnh (EN): volcano erupting lava night distant
image.alt.en: A volcano erupting
image.alt.vi: Núi lửa đang phun trào

#### bank q4_tsunami
label.en: tsunami
label.vi: sóng thần
image.brief: Dùng lại hình `explore_tsunami`. Từ khoá tìm ảnh (EN): tsunami diagram generation NOAA
image.alt.en: A big wave starts from the sea floor
image.alt.vi: Con sóng lớn sinh ra từ đáy biển

### q5
id: 2f539483-28d0-49f6-8c04-37e4c403f8b6
format: single_choice
version: 2
dok: 2
prompt.en: In the avocado model, which part is like the plates?
prompt.vi: Ở mô hình quả bơ, phần nào giống các mảng?
image.brief: Dùng lại hình `explore_quake`. Từ khoá tìm ảnh (EN): fault block diagram earthquake
image.alt.en: Two plates slip and the ground shakes
image.alt.vi: Hai mảng trượt làm mặt đất rung
hint.en: Remember the egg and avocado game in lesson three.
hint.vi: Em nhớ lại trò quả trứng, quả bơ ở bài ba nhé.
explanation_correct.en: The thin skin is like the crust, cut into plates.
explanation_correct.vi: Vỏ bơ mỏng giống vỏ Trái Đất, bị chia thành các mảng.
explanation_wrong.en: Plates are in Earth's outside, like the avocado skin.
explanation_wrong.vi: Các mảng nằm ở phần ngoài của Trái Đất, như vỏ quả bơ.
> SK-131 (07/12): bỏ chữ "layer" (từ đã gỡ ở bài 3). Giải thích q1, q2, q3 sai viết lại để không chép câu chính (K13); q2 trỏ vỏ trứng nứt, q1 trỏ ngăn kéo kẹt, q3 giữ lý do "đẩy nước lên".
> SK-063: câu mới thay câu an toàn cũ ("What should Lan do if the sea suddenly pulls back?"); giữ `id`, `version` 2. DOK 2: bé ghép hai điều đã học, mô hình quả bơ của bài ba (vỏ bơ là vỏ Trái Đất) và ý chính một của bài này (vỏ Trái Đất chia thành mảng), rồi áp vào một mô hình. Không dùng quả trứng: ô `explore_plates` đã nói "giống vỏ trứng bị nứt", nên hỏi quả trứng thì chỉ là nhớ lại.
> Ba lựa chọn là ba bản của cùng một ảnh nửa quả bơ (món kệ Chơi bài ba), mỗi bản làm rõ một phần; cùng khung, cùng kiểu ảnh. Hình câu hỏi là sơ đồ đứt gãy (ô Động đất), không có quả bơ.
> Gợi ý trỏ trò chơi ở bài ba (bằng chứng: phần nào của quả bơ là lớp nào), không nói thẳng phần nào là mảng.

#### option q5_flesh
correct: false
feedback.en: The flesh is like the mantle, under the crust.
feedback.vi: Thịt bơ giống lớp manti, nằm dưới lớp vỏ.
label.en: the flesh
label.vi: thịt bơ
image.brief: [ảnh] Ảnh gốc nửa quả bơ bổ dọc còn hạt, nhìn thẳng mặt cắt trên nền trơn: vỏ xanh thẫm mỏng ở ngoài, thịt bơ vàng xanh, hạt nâu tròn ở giữa; không có dao, tay người hay chữ. Ba lựa chọn `q5_flesh`, `q5_skin`, `q5_seed` dùng cùng ảnh gốc này; bản này designer giữ rõ phần thịt bơ vàng xanh, làm nhạt vỏ và hạt. (SK-117 lô 4: ảnh gốc chuyển từ thẻ `tray_avocado_flesh` bài 3 sang lựa chọn này, cùng ảnh, cùng bản chỉnh.) Từ khoá tìm ảnh (EN): avocado halved seed
image.alt.en: Half an avocado, the soft flesh
image.alt.vi: Nửa quả bơ, phần thịt bơ

#### option q5_skin
correct: true
label.en: the skin
label.vi: vỏ bơ
image.brief: [ảnh] Cùng ảnh gốc nửa quả bơ của lựa chọn `q5_flesh`; bản này designer giữ rõ viền vỏ xanh thẫm, làm nhạt thịt bơ và hạt. Không có chữ. (SK-117 lô 4: ảnh gốc chuyển từ thẻ `tray_avocado_skin` bài 3, cùng ảnh, cùng bản chỉnh.) Từ khoá tìm ảnh (EN): avocado halved seed
image.alt.en: Half an avocado, the thin skin
image.alt.vi: Nửa quả bơ, lớp vỏ mỏng

#### option q5_seed
correct: false
feedback.en: The seed is like the core, deep in the middle.
feedback.vi: Hạt bơ giống nhân Trái Đất, nằm sâu ở giữa.
label.en: the seed
label.vi: hạt bơ
image.brief: [ảnh] Cùng ảnh gốc nửa quả bơ của lựa chọn `q5_flesh`; bản này designer giữ rõ hạt bơ nâu tròn ở giữa, làm nhạt vỏ và thịt bơ. Không có chữ. (SK-117 lô 4: ảnh gốc chuyển từ thẻ `tray_avocado_seed` bài 3, cùng ảnh, cùng bản chỉnh.) Từ khoá tìm ảnh (EN): avocado halved seed
image.alt.en: Half an avocado, the seed in the middle
image.alt.vi: Nửa quả bơ, hạt bơ ở giữa

### q6
id: a4b479f1-07ae-448c-8807-9a9f7bec2248
format: true_false
version: 2
dok: 3
misconception: tsunami_from_wind
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
image.brief: Dùng lại hình `q2_waves`.
image.alt.en: Big waves on a windy day
image.alt.vi: Sóng lớn trong ngày gió to
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: A tsunami can start even when there is no wind.
statement.vi: Không có gió, sóng thần vẫn có thể bắt đầu.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: true
hint.en: Think about where a tsunami begins.
hint.vi: Em nghĩ xem sóng thần bắt đầu từ đâu nhé.
explanation_correct.en: Tsunamis start at the sea floor, with or without wind.
explanation_correct.vi: Sóng thần bắt đầu từ đáy biển, dù có gió hay không.
explanation_wrong.en: Tsunamis come from the sea floor, not from the wind.
explanation_wrong.vi: Sóng thần đến từ đáy biển, không phải từ gió.
feedback_false.en: Wind only stirs the top of the sea.
feedback_false.vi: Gió chỉ làm động lớp nước trên mặt biển.
> SK-063: câu mới thay câu an toàn cũ (Na cúi xuống, che đầu, bám chắc khi đất rung nhẹ, key `quake_just_shaking`); giữ `id`, `version` 2. Gắn key mới `tsunami_from_wind`.
> Lời Na mười từ EN, mười chữ VI. Đáp án "Na đúng", giữ như câu sáu cũ, để câu sáu cả chủ đề có hai câu Đúng (bài ba, bài năm) và ba câu Sai.
> DOK 3: bé đánh giá một lời nói trái với điều bé hay nghĩ (sóng to là do gió, do bão). Bé còn tin sóng thần do gió sinh ra sẽ chọn "Na chưa đúng". Bằng chứng ở ô Sóng thần (sóng thần bắt đầu từ đáy biển, cả khối nước bị đẩy lên) và ở phần Chơi (sóng do gió là món bẫy). Gợi ý chỉ chỗ cần nghĩ, không nói Na đúng hay sai.
> Hình câu hỏi là món bẫy sóng do gió (minh hoạ điều Na bác bỏ), không phải sơ đồ sóng thần (sơ đồ đó là bằng chứng).
> Lời nói nhẹ nhàng: "sóng thần vẫn có thể bắt đầu", không nói sóng thần ập tới bãi biển ngày nắng.
> [CẦN KIỂM] như ô Sóng thần: sóng thần không do gió; gió chỉ làm động lớp nước gần mặt biển.

## Từ vựng

### earthquake
id: de0af9a0-e404-488c-9b4e-ab0c053ca41a
tier: core
term.en: earthquake
term.vi: động đất
example.en: In an earthquake, the ground shakes.
example.vi: Khi có động đất, mặt đất rung lắc.
image.brief: Dùng lại hình `q1_shake`. Từ khoá tìm ảnh (EN): glass water ripples table
image.alt.en: Water shaking in a glass
image.alt.vi: Nước trong cốc đang rung

### tsunami
id: a50f03ed-9cf1-45c7-908a-450e4f03b935
tier: core
term.en: tsunami
term.vi: sóng thần
example.en: A tsunami is a group of very big waves.
example.vi: Sóng thần là một loạt những con sóng rất lớn.
image.brief: Dùng lại hình `explore_tsunami`. Từ khoá tìm ảnh (EN): tsunami diagram generation NOAA
image.alt.en: A big wave starts from the sea floor
image.alt.vi: Con sóng lớn sinh ra từ đáy biển
> [CẦN KIỂM] Sóng thần thường gồm nhiều con sóng nối nhau, không phải một con sóng. Chuyên môn xác nhận cách nói "một loạt những con sóng rất lớn".

### plate
id: 7c841466-9c11-429e-b33c-f024a07fc00a
tier: core
term.en: plate
term.vi: mảng
example.en: Earth's crust is broken into plates, like a cracked eggshell.
example.vi: Vỏ Trái Đất bị chia thành nhiều mảng, giống vỏ trứng bị nứt.
image.brief: Dùng lại hình `explore_plates`. Từ khoá tìm ảnh (EN): boiled egg cracked shell
image.alt.en: A cracked boiled egg
image.alt.vi: Quả trứng luộc nứt vỏ
> SK-033 (10/11): hình nay chỉ có quả trứng luộc nứt vỏ, không có Trái Đất. Câu ví dụ nói rõ quả trứng chỉ là vật để so, khỏi hiểu "plate" là mảnh vỏ trứng. Câu EN mười từ.
> Rà chéo 9/11: trong chủ đề này, bé chỉ gặp "plate" với nghĩa mảng của vỏ Trái Đất. Hình `explore_plates` đặt quả trứng trên mặt bàn, không trên đĩa, để khỏi gợi nghĩa cái đĩa.

### shake
id: dea01948-f8ca-436c-b8bb-231f3957f26a
tier: core
term.en: shake
term.vi: rung lắc
example.en: The window shakes when a big truck goes by.
example.vi: Cửa sổ rung lên khi xe tải lớn chạy qua.
image.brief: [hình vẽ] Ô cửa sổ kính nhìn từ trong nhà, ngoài đường một chiếc xe tải đang chạy qua; khung cửa hơi nhoè và có vài nét rung nhỏ; xe không có biển số, logo hay chữ; không có người. Từ khoá tìm ảnh (EN): truck passing window street
image.alt.en: A window shakes as a truck goes by
image.alt.vi: Cửa sổ rung khi xe tải chạy qua

### wave
id: db07101f-bbc3-4aa6-8083-b7b6b7f7f5a9
tier: extra
term.en: wave
term.vi: con sóng
example.en: We play by the waves at the beach.
example.vi: Mình chơi ở mép sóng trên bãi biển.
image.brief: [ảnh] Hai bạn nhỏ chơi ở mép sóng trên bãi biển lúc hoàng hôn, chụp ngược sáng nên chỉ thấy bóng, không nhận ra mặt; biển êm; không có chữ. Từ khoá tìm ảnh (EN): children beach waves sunset
image.alt.en: Children playing at the edge of the waves
image.alt.vi: Các bạn nhỏ chơi ở mép sóng
> SK-033 (Duy duyệt ảnh 10/11): khác brief cũ, ảnh không có cảnh nắm tay nhảy sóng và không có người lớn đứng gần. Câu ví dụ đổi cho khớp ảnh; alt đổi theo.

### sea_floor
id: 308c542c-4d0a-4ba6-aa4d-f83b7c760769
tier: extra
term.en: sea floor
term.vi: đáy biển
example.en: A tsunami starts at the sea floor.
example.vi: Sóng thần bắt đầu từ đáy biển.
image.brief: Dùng lại hình `tray_seafloor`.
image.alt.en: The sea floor slips under a calm sea
image.alt.vi: Đáy biển trượt dưới mặt biển còn yên
> SK-063: từ `extra` mới, thay hai từ an toàn `safe` ("I get under a strong table to stay safe.") và `high_ground` ("If the sea pulls far back, go to high ground."), vì câu an toàn chỉ còn ở ô Cùng người lớn (G3). Hai mục từ đó bỏ hẳn (cả `id`). Bài còn sáu từ: bốn `core`, hai `extra`.

## Thưởng

### seismograph
id: e5c4b73d-45fc-4cc5-931c-32f169ed0cbc
set: earth
rarity: common
name.en: Seismograph
name.vi: Máy đo động đất
tag.en: Earthquakes
tag.vi: Động đất
fact.en: A seismograph draws shaking as a wiggly line. It feels tiny earthquakes that people cannot feel.
fact.vi: Máy đo động đất vẽ rung động thành một đường nhấp nhô. Máy nhận ra cả những trận động đất rất nhỏ mà con người không cảm thấy.
> [CẦN KIỂM] Kiểu máy có ngòi bút vẽ trên trống giấy là kiểu cổ điển. Máy hiện nay ghi bằng số, nhưng vẫn hiện rung động thành đường nhấp nhô. Chuyên môn xác nhận gọi "seismograph · máy đo động đất" là đúng, và ý "máy nhận ra những trận người không cảm thấy".
> Nghe thử giọng EN đọc "seismograph".
> SK-063: thẻ giữ nguyên. Thẻ thưởng không thuộc tên bài, Mục tiêu, ý chính (G2); thẻ nối ví dụ một ô Động đất ("nhiều trận nhỏ tới mức mình không cảm thấy").
image.brief: [ảnh] Máy đo động đất kiểu cổ điển có trống giấy quay và ngòi bút, trong bảo tàng hoặc phòng đo, chụp gần; trên giấy thấy rõ đường nhấp nhô; cắt bỏ tên hãng, nhãn, số và chữ; không có người. Từ khoá tìm ảnh (EN): seismograph drum recording
image.alt.en: A seismograph draws a wiggly line
image.alt.vi: Máy đo động đất vẽ đường nhấp nhô

## Ghi chú cho hoạ sĩ

- **SK-063, tester lượt 1 (N3, 22/11): việc cho designer.**
  - **Hình tự vẽ mới (một):** `w1.w1_sand`, brief ở lựa chọn `w1_sand` (đống cát mịn vàng nhạt, nền trơn, cùng nét `q4_lava`).
  - **File chọn ảnh `dong-dat-va-song-than.json`, đổi `same_as`:** `w1.w1_lava` → `q4.q4_lava` (bỏ trỏ `q4_slope` bài bốn); `w1.w1_sand` → mục `own` mới (bỏ trỏ `q1_sand` của *Khủng long*); `q2.q2_waves` → `tray.tray_wind_waves` (bỏ trỏ `vocab.wave`). `w1.w1_magma` giữ (hình vẽ `q4_underground` của bài bốn).
  - Sau khi đổi: câu w1 ba hình vẽ; câu q2 ba hình vẽ (quả trứng nứt, sóng do gió, núi lửa phun). Kiểm lại cắt khung thẻ từ 2:1 của `tray_wind_waves` ở câu q2.
- **SK-063 (22/11): việc hình của bài sửa.**
  - **Hình tự vẽ mới (sáu)**, cùng nét các hình tự vẽ của bài (màu chuyển nhẹ, bóng mềm, không viền đen, không chữ, không người):
    - bảng Chơi (SK-117 lô 4, sau khi bỏ khay): hai hình vẽ mới `arrange_cross` (sóng dài, thấp lan trên biển khơi), `arrange_shore` (sóng lớn êm tràn lên bãi biển vắng); giữ `tray_rocks`, `tray_seafloor`; `tray_lamp`, `tray_drawback` thôi dùng; `tray_wind_waves` chuyển thành `q2_waves`. Danh sách cũ của kệ: `tray_rocks` (hai khối đá trượt dưới lòng đất, vẽ lại theo ý sơ đồ `explore_quake`), `tray_seafloor` (đáy biển trượt, mặt biển còn yên; cùng nét `explore_tsunami`), `tray_lamp` (đèn treo đung đưa, đồ đạc nằm yên), `tray_drawback` (bãi biển lúc nước rút xa, không người), `tray_wind_waves` (biển ngày gió to, sóng bạc đầu, dừa nghiêng);
    - Quiz: `q3_ship` (tàu chở hàng lớn, vệt sóng nhỏ phía sau, không cờ, không tên tàu).
  - **Dùng lại trong bài:** `q1_shake` (món tray_glass), `q1_rain` (món tray_rain, lựa chọn q3_rain), `explore_tsunami` (món tray_tsunami), `tray_seafloor` (lựa chọn q3_seafloor, từ `sea_floor`), `tray_wind_waves` (hình câu q6), `explore_quake` (hình câu q5).
  - **Dùng lại từ bài khác:** bài một `tray_sea` (hình câu q3); bài ba `tray_avocado_flesh`, `tray_avocado_skin`, `tray_avocado_seed` (ba lựa chọn q5, ảnh chụp).
  - **Ô Cùng người lớn** (`explore_safe`) giữ hình cũ: bạn nhỏ dưới gầm bàn (hình tự vẽ).
  - **Hình không còn dùng ở bài này** (file chọn ảnh có thể bỏ, hoặc giữ nếu chỗ khác còn trỏ tới): tám món kệ Chơi cũ (`tray_kneel`, `tray_window`, `tray_table`, `tray_outside`, `tray_leg`, `tray_shelf`, `tray_arms`, `tray_lift`), ảnh lớp học của câu q3 cũ (`q3`) và `q3_stairs`, ảnh bãi cát nước rút của câu q5 cũ (`q5`), `q5_shells`, `q5_watch`, `q5_hill`, từ `safe`, `high_ground`. **Còn bài trỏ tới:** hai bài lưu kho `thoi-tiet-va-thien-tai/an-toan-khi-co-bao-lu` (`q3`, `tray_window`) và `nao-bo-va-giac-quan/ngu-du-giac-va-doi-mu-bao-hiem` (`q3`). Key `q3` của bài này nay là câu hỏi mới với hình câu hỏi `tray_sea` của bài một; designer chọn cách giữ mục cũ cho hai bài lưu kho (ví dụ chép mục ảnh lớp học sang file chọn ảnh của bài lưu kho) để `images fetch` không lỗi.
  - **Cùng kiểu trong một câu, một kệ:** kệ Chơi tám hình vẽ; q1, q3, q4 hình vẽ; q5 ba ảnh của cùng một quả bơ.
- **Hình là ảnh chụp thật hoặc sơ đồ khoa học hoặc hình tự vẽ** (SK-033, Duy 10/11); không hình AI từ nguồn ngoài, không tranh hoạt hình, không giấy cắt. Giấy phép theo SK-033 mục "Giấy phép": CC0, public domain, PDM có nhãn rõ, CC BY; không BY-SA, NC, ND. Sơ đồ của NOAA, USGS là public domain; bỏ logo cơ quan.
- **Không làm bé sợ** (`_topic.md` mục Frontmatter):
  - không có cảnh đổ nát, người bị thương, nước cuốn nhà hay người trong sóng, không dùng ảnh một thảm hoạ có thật;
  - rung chỉ thể hiện bằng mặt nước gợn trong cốc, đèn treo lệch và vài nét rung nhỏ trong hình vẽ;
  - sóng thần chỉ có ở sơ đồ mặt cắt (`explore_tsunami`, `tray_seafloor` chưa có sóng); `tray_drawback` là bãi biển vắng, nước rút, không có sóng lớn;
  - không có người trong mọi món Chơi và lựa chọn Quiz của bài; chỉ ô Cùng người lớn có một bạn nhỏ (vẽ, không nét mặt).
- **Bản đồ** (Duy chốt 9/11): bài này không có hình bản đồ khu vực. Ô `explore_plates` chỉ có quả trứng; nếu sau này thêm hình Trái Đất có ranh giới mảng thì quay về phía Đại Tây Dương, không thấy vùng Đông Nam Á, đường ranh giới theo dữ liệu thật, có người chuyên môn duyệt.
- **Không lộ đáp án:** câu w1 núi lửa yên lặng; w2 cái cân; w3 ruộng bậc thang; q1, q4 vết đứt gãy San Andreas; q2 ruộng khô nứt nẻ; q3 biển khơi yên; q5 sơ đồ đứt gãy (không có quả bơ); q6 sóng do gió (điều Na bác bỏ, không phải sơ đồ sóng thần).
- **Quả trứng nứt** (`explore_plates`) cùng kiểu quả trứng luộc ở bài ba; vẽ trên mặt bàn, không trên đĩa (từ `plate`).
- **Màu:**
  - Ở Học: các mảng `nau_dat`, động đất `do_son`, sóng thần `cham`, cùng người lớn `gi_dong`.
  - Ở Chơi: mảng trượt `nau_dat`, rung lắc `do_son`, sóng thần `cham`, không do mảng trượt `vang_hoe`.
- Ý chính chưa có trường hình trong schema v1. Gợi ý nếu sau này có màn tóm tắt: quả trứng luộc nứt vỏ; sơ đồ hai mảng trượt; sơ đồ sóng thần.
- Lịch sử hình trước SK-063 (SK-033 9/11, 10/11, 10/11 tối: ảnh đã duyệt khác brief, hình tự vẽ thay ảnh) giữ ở các dòng `>` dưới từng chỗ còn dùng.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (`explore`, bốn nhóm, `version` 2), `word_list` (`new_words`, bốn từ core).
  - Chơi (SK-117 lô 4): `arrange_board` (`arrange`), `layout: row`, sáu ô, một ô mốc (`fixed: arrange_s1`), năm thẻ bé đặt, không nhãn mũi tên, bậc 4 capstone. Khối `id:` trống (chạy `ids`; `id` khay cũ `6e4e5c30-…` thôi dùng).
  - Khởi động: `single_choice` ×2 (w1, w2), `true_false` (w3, đáp án Sai); cả ba `recall_from.kind: lesson`, không đổi.
  - Quiz: `single_choice` (q1, q5), `fill_blank_bank` ×2 (q2; q4 hai chỗ trống), `multi_choice` (q3, ba lựa chọn, một đúng), `true_false` (q6, `speaker: na`, Na đúng). Bốn format.
  - DOK từ q1 đến q6: 1, 1, 2, 2, 2, 3 (Discoverer 2·3·1).
  - Câu có `misconception`: q6, key **`tsunami_from_wind`** (key mới ở `_topic.md`, `id:` trống, chạy `ids` cho `_topic.md`). Key `quake_just_shaking` không còn câu nào gắn, vẫn giữ trong `_topic.md`.
- **SK-063, giữ `id`, đổi `version`:** `explore` 2, `tray` 2, q3 3, q5 2, q6 2; tester lượt 1 (N3): w1 2, q2 3 (chỉ đổi hình lựa chọn, thẻ từ; chữ không đổi). Mục từ mới `sea_floor` có `id:` trống; hai mục từ `safe`, `high_ground` bỏ hẳn.
- **`tts` cần chạy lại (EN và VI):** Mục tiêu; ví dụ bốn ô Học và nhãn, câu ô `explore_safe`; mọi chữ của `tray`; q3, q5, q6 (câu hỏi, lời Na, lựa chọn, gợi ý, giải thích, `feedback`); từ `sea_floor`.
- **Tham chiếu:**
  - `recall_from.lesson`: `be-mat-trai-dat/nui-lua` (w1), `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (w2), `be-mat-trai-dat/cac-chau-luc-va-dai-duong` (w3), đều đã có id.
  - `misconception: tsunami_from_wind` → `misconception_id` (sau `ids` cho `_topic.md`).
  - `group:` trỏ nhóm của `tray`; `term_keys` trỏ Từ vựng; `answers: q2_plates` và `answers: q4_shakes, q4_tsunami` trỏ `#### bank`.
  - Mọi key duy nhất trong bài.
- **Bài khác trỏ vào bài này:** `khung-long/trai-dat-rat-lau-ve-truoc` w2 (ý chính một, không đổi); `thoi-tiet-va-thien-tai/mua-mua-bao` w2 (ý chính ba, không đổi; còn dùng lại `q1_rain`, `q1_shake`, `q4_lava`, đều giữ); `thoi-tiet-va-thien-tai/lu-lut-va-han-han` (dùng lại `q2`, giữ); `khung-long/vi-sao-khung-long-bien-mat` (dùng lại `q1_rain`, giữ); `ho-hap/moi-loai-tho-mot-kieu` (dùng lại `w2`, `q2`). Hai bài lưu kho trỏ `q3`, `tray_window` (xem Ghi chú cho hoạ sĩ).
- **Màn Chơi, ví dụ để kiểm:** ô một sáng sẵn "Mảng chuyển động chậm". Đặt cả năm thẻ đúng thứ tự (mảng trượt đột ngột, động đất dưới biển, sóng lớn bắt đầu, sóng lớn lan qua biển, sóng vào tới bờ) rồi kiểm tra → đạt (`done`). Đổi chỗ "Động đất dưới biển" và "Sóng vào tới bờ" → lần một: bốn ô đúng khoá, hai thẻ về kho, `feedback` của hai thẻ đó đọc khi bé bấm "Nghe gợi ý".
- **Câu q4 có hai chỗ trống** (không đổi): app có xử lý (`QuestionViews.swift` so `keys.count` với `fill.answers.count`).
- **Câu q3 `multi_choice` một đáp án đúng:** `instruction` "Pick the right answer or answers." (SK-168; trước là "Pick all…" của SK-047). Luật `multi_choice_correct_spread` của chủ đề: năm câu MC, số đáp án đúng 1, 3, 2, 2, 1; không số nào quá một nửa.
- **Số từ EN trên một màn** (đếm như bài một: trạng thái nhiều chữ nhất, món ví dụ ở Học không tính):
  - Học khoảng ba mươi hai từ: mục tiêu 8, hướng dẫn 3, bốn nhãn 7, câu dài nhất 9, ô Từ mới 6. Vượt ba mươi vì có ô thứ tư (như trước SK-063).
  - Khởi động và Quiz: nhiều nhất là q6 (khoảng hai mươi chín: câu hỏi 3, hướng dẫn 4, lời Na 10, hai nhãn 2, giải thích đúng 10) và q5 (khoảng hai mươi lăm).
  - Chơi khoảng năm mươi từ: tám tên 31, ba chip và nhãn `limit` 8, dòng điều kiện khoảng 10, lời nhắn dài nhất 10, lệnh 8. Tên món là cụm dài; chờ PM chốt cách đếm màn Chơi.
- **Từ EN có thể ngoài Starters/Movers** (theo trí nhớ của biên tập, cần đối chiếu danh sách Cambridge):
  - từ mới của bài: earthquake, tsunami, plate, shake, wave, sea floor;
  - từ đã học ở bài trước: crust, mantle, core, magma, lava, volcano, erupt, globe, avocado, flesh, seed, model;
  - từ của bài hai (câu w3): Asia, continent, country;
  - từ khác: slip, suddenly, giant, pieces, broken, swing, lamp, hanging, ship, stirs, grown-up, practise, seismograph, wiggly, challenge, check, idea.
- **Chính tả Anh:** "colour" (w2), "practise" (động từ, ô Cùng người lớn).
- **Không dùng dấu "—"** và không có ký hiệu trong chuỗi tiếng Việt. "Mác-ma" có gạch nối theo bảng Tên gọi ở `_topic.md`; nhờ nghe thử giọng VI.
- **Asset:** không có audio và `asset` trong markdown; máy điền khi chạy `tts` và `assets`. Na là asset chung của app.
