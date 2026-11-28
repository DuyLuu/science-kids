---
id: c5d3b2e2-013a-4d54-8511-1d76b92957dd
topic: goi-ten-va-nhom-dong-vat
slug: ca-va-luong-cu
order: 4
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: Naming fish and amphibians
vi: Cá và lưỡng cư
> Giữ đúng tên ở `content/syllabus.json` (`naming-and-grouping-animals`, bài số bốn).

## Mục tiêu
en: I can name fish and amphibians.
vi: Em gọi tên được các loài cá và lưỡng cư.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-041, ngày 12/11/2026. Mọi dòng `id:` để trống; chạy `ids` sau bài một, hai, ba.
> Sửa `water_animals_are_fish` ở câu q6 (gắn key). Trước SK-071 đợt 4 còn ở phần Chơi (cá heo là món bẫy); giỏ bỏ bẫy, xem mục Chơi. Ý "cá không thở được dưới nước" của sườn sửa ở ý chính hai và ô Học "Gills".

## Ý chính
1.en: Fish live in water and have fins.
1.vi: Cá sống dưới nước và có vây.
2.en: Fish breathe in water with gills.
2.vi: Cá thở dưới nước bằng mang.
3.en: Amphibians live in water and on land.
3.vi: Lưỡng cư sống được cả dưới nước và trên cạn.
> [CẦN KIỂM] Ý hai: cá lấy khí ô-xi hoà tan trong nước qua mang (như *Hô hấp* bài một). Chữ cho bé không nói "ô-xi".
> Từ cụ thể tới trừu tượng: điều thấy được (vây), điều thấy được khi nhìn kỹ (mang), rồi một nhóm mới định nghĩa bằng chỗ sống (lưỡng cư).

## Khởi động

> Ba câu giãn cách: w1 và w2 ôn bài ba (bài trước), w3 ôn bài hai (hai ngày trước). w2 là misconception của bài ba, không gắn key.

### w1
id: e39b0c45-4f6d-4ae4-858c-77af07e18ebc
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/chim-va-bo-sat
prompt.en: Which one lays eggs?
prompt.vi: Con nào đẻ trứng?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Which one is a bird?
hint.vi: Em nghĩ xem con nào là chim?
explanation_correct.en: Yes! Hens and other birds lay eggs.
explanation_correct.vi: Đúng rồi! Gà mái và các loài chim đều đẻ trứng.
explanation_wrong.en: The answer is the hen. Birds lay eggs.
explanation_wrong.vi: Đáp án là con gà mái. Chim đẻ trứng.

#### option w1_cat
correct: false
feedback.en: A mother cat has kittens, not eggs.
feedback.vi: Mèo mẹ đẻ ra mèo con, không đẻ trứng.
label.en: cat
label.vi: con mèo
image.brief: Dùng lại hình `w3_cat` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): tabby cat on step side view
image.alt.en: A cat on a step
image.alt.vi: Con mèo trên bậc thềm

#### option w1_hen
correct: true
label.en: hen
label.vi: con gà mái
image.brief: Dùng lại hình `w3_hen` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): brown hen standing farmyard side view
image.alt.en: A hen in a yard
image.alt.vi: Con gà mái trong sân

### w2
id: ebf7073a-5579-44df-949b-683973af7d6c
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/chim-va-bo-sat
prompt.en: Every bird can fly.
prompt.vi: Chim nào cũng biết bay.
image.brief: Dùng lại hình `tray_sparrow` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): Eurasian tree sparrow perched branch
image.alt.en: A sparrow on a branch
image.alt.vi: Chim sẻ đậu trên cành
answer: false
hint.en: Think of a bird that swims.
hint.vi: Em nhớ lại con chim biết bơi nhé.
explanation_correct.en: Penguins are birds, but they swim.
explanation_correct.vi: Chim cánh cụt là chim, nhưng chúng bơi, không bay.
explanation_wrong.en: This is false. Penguins cannot fly.
explanation_wrong.vi: Câu này sai. Chim cánh cụt không biết bay.
feedback_true.en: A penguin is a bird that cannot fly.
feedback_true.vi: Chim cánh cụt là chim nhưng không biết bay.
> Ôn `all_birds_fly` (bài ba q6), không gắn key. Rà chữ tester 12/11 (N5): hình đổi từ con cò đang bay (đẩy bé chạm gật đầu) sang chim sẻ đang đậu, trung tính về chuyện bay. Không dùng chim cánh cụt (bằng chứng của đáp án), cũng không dùng gà hay vịt (gợi sẵn "chim không bay").

### w3
id: 63173392-5795-4359-a7fb-b18bec1dc958
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/dong-vat-co-vu
prompt.en: A baby buffalo drinks milk.
prompt.vi: Nghé con bú sữa mẹ.
image.brief: Dùng lại hình `q3` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): water buffalo calf standing field
image.alt.en: A baby buffalo in a field
image.alt.vi: Nghé con trên đồng
answer: true
hint.en: Is a buffalo a mammal?
hint.vi: Em nghĩ xem trâu có phải động vật có vú không?
explanation_correct.en: Yes! Buffaloes are mammals.
explanation_correct.vi: Đúng rồi! Trâu là động vật có vú.
explanation_wrong.en: This is true. Baby buffaloes drink milk.
explanation_wrong.vi: Câu này đúng. Nghé con bú sữa mẹ.
feedback_false.en: Baby buffaloes drink their mother's milk.
feedback_false.vi: Nghé con bú sữa của trâu mẹ.
> Chuẩn bị câu q6 (cá heo là động vật có vú, con non bú sữa).

## Học

> Bốn ô, từ cụ thể tới trừu tượng: cá (vây, đuôi, vảy), mang, lưỡng cư (ếch, cóc), ếch con. Ô "Baby frogs" xử lý `[CẦN KIỂM]` của sườn: nòng nọc là ếch con, không xếp như một loài lưỡng cư riêng.
> SK-070 lô 1 (25/11, nháp AI): mỗi ô có thêm `fact` ("Bé có biết?"); ô có `fact` thì app không đọc `examples` nữa. Ý "ếch đẻ trứng dưới nước" (ví dụ bốn ô "Amphibians"; câu q4, câu w3 bài bảy, câu w1 bài bốn *Lớn lên*) nay ở `fact` ô đó. Cóc (ví dụ hai) không đưa vào `fact`, để câu q5 (cóc là lưỡng cư) vẫn là DOK 2. Bảng hệ quả ở SK-070 mục "Content-editor lô 1".

### explore
id: 86119266-f77e-4535-afa7-ae9bb59277bc
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_fish
label.en: Fish
label.vi: Cá
color: cham
sentence.en: Fish live in water and have fins.
sentence.vi: Cá sống dưới nước và có vây.
fact.en: Most fish have no eyelids to close.
fact.vi: Phần lớn loài cá không có mí mắt để nhắm lại.
> [CẦN KIỂM] Phần lớn loài cá không có mí mắt (trừ cá mập). Nguồn (đã mở 25/11): NOAA Fisheries, "Fun facts about fascinating fish", https://www.fisheries.noaa.gov/national/outreach-and-education/fun-facts-about-fascinating-fish ("Most fish don't have eyelids (except for sharks).").
> `fact` đổi 25/11 (chốt nguồn): bản trước "Most fish sleep with their eyes open." · "Phần lớn loài cá ngủ mà mắt vẫn mở." chỉ đỡ một phần (NOAA nói cá "nghỉ", không ngủ như thú; vế "mắt mở" phải suy). Câu mới sát nguyên văn NOAA. Ảnh cá chép đang bơi, mắt tròn không mí: khớp. Chữ in mười bốn từ.
image.brief: [ảnh] Một con cá chép bơi trong nước trong, nhìn ngang, thấy cả con, rõ vây, đuôi và vảy; nền nước xanh, không phải cá nằm trên nền trắng; không có người, không có chữ. Từ khoá tìm ảnh (EN): common carp swimming underwater side view
image.alt.en: A carp swimming
image.alt.vi: Con cá chép đang bơi
examples.1.en: a carp in the pond
examples.1.vi: cá chép dưới ao
examples.2.en: a perch in the rice field
examples.2.vi: cá rô ngoài ruộng
examples.3.en: most fish have scales
examples.3.vi: phần lớn cá có vảy
examples.4.en: fins and a tail help them swim
examples.4.vi: vây và đuôi giúp cá bơi
> Ảnh cá chép mới, trong nước. Ảnh `q1_fish` của *Khủng long* (cá chép trên nền trắng) không dùng ở chủ đề này: lựa chọn của Explorer cần cùng kiểu nền thật (Quy ước hình mục hai).
> Hình gốc, dùng lại ở giỏ "Fish" (SK-071 đợt 4; trước là món Chơi cá chép), từ `fish`, bài năm, bài bảy.

#### group explore_gills
label.en: Gills
label.vi: Mang
color: gi_dong
sentence.en: Fish breathe in water with gills.
sentence.vi: Cá thở dưới nước bằng mang.
fact.en: Water goes in its mouth, out its gills.
fact.vi: Nước đi vào miệng cá, rồi ra qua mang.
> [CẦN KIỂM] Nước vào miệng cá, chảy qua mang rồi ra ngoài; mang lấy khí từ nước. Nguồn (đã mở 25/11): National Park Service, "Blue in the face: breathing underwater", https://www.nps.gov/articles/blue-in-the-face-breathing-underwater.htm ("Water flows in through a fish's mouth and out over its gills.").
> Ảnh cận mang cá: câu khớp ảnh. Câu q2 (gợi ý "behind the fish's eye") nhìn được trong ảnh, không cần ví dụ một. Chữ in mười bốn từ.
image.brief: Dùng lại hình `q2_gills` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): fish gill cover close up
image.alt.en: A close-up of fish gills
image.alt.vi: Cận cảnh mang cá
examples.1.en: gills are on the sides of the head
examples.1.vi: mang ở hai bên đầu cá
examples.2.en: fish breathe all day and night
examples.2.vi: cá thở suốt ngày đêm
examples.3.en: fish need water to breathe
examples.3.vi: cá cần nước để thở
> [CẦN KIỂM] như ý chính hai.

#### group explore_amphibians
label.en: Amphibians
label.vi: Lưỡng cư
color: vang_hoe
sentence.en: Amphibians live in water and on land.
sentence.vi: Lưỡng cư sống được cả dưới nước và trên cạn.
fact.en: Frogs lay soft, jelly-like eggs in water.
fact.vi: Ếch đẻ những quả trứng mềm, trông như thạch, ở dưới nước.
> [CẦN KIỂM] Ếch đẻ trứng dưới nước; trứng có lớp vỏ mềm như thạch. Nguồn (đã mở 25/11): National Park Service, "American bullfrogs: fast facts", https://www.nps.gov/articles/000/american-bullfrogs-fast-facts.htm (trứng đẻ thành "a jelly-like mass floating on the surface of the water"). Trang nói một loài ếch; câu nói chung cho ếch.
> `fact` mang ý của ví dụ bốn ("they lay eggs in water"), cụ thể hơn (trứng như thạch, giống thẻ "frog eggs" của câu q4): câu q4 (trứng, nòng nọc, ếch), câu w3 bài bảy ("Frogs lay eggs in water.") và câu w1 bài bốn *Lớn lên* cần (ngoại lệ luật 4). "jelly-like" đếm một từ. Luật 7: ảnh con ếch nhìn thẳng, không thấy trứng.
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước
examples.1.en: a frog in the rice field
examples.1.vi: ếch ngoài ruộng
examples.2.en: a toad in the garden
examples.2.vi: cóc trong vườn
examples.3.en: their skin has no scales
examples.3.vi: da không có vảy
examples.4.en: they lay eggs in water
examples.4.vi: đẻ trứng dưới nước
> [CẦN KIỂM] Cóc sống trên cạn nhiều hơn ếch, nhưng vẫn đẻ trứng dưới nước. Không viết "da trơn, ẩm" làm luật chung, vì da cóc sần và khô hơn da ếch.

#### group explore_tadpoles
label.en: Baby frogs
label.vi: Ếch con
color: do_son
sentence.en: A tadpole is a baby frog.
sentence.vi: Nòng nọc là ếch con.
fact.en: Tadpoles grow legs, then lose their tails.
fact.vi: Nòng nọc mọc chân, rồi mất cái đuôi.
> [CẦN KIỂM] Nòng nọc lớn lên mọc chân sau, chân trước, rồi đuôi tiêu dần. Nguồn (đã mở 25/11): Houston Zoo, "Metamorphosis: what is it?", https://www.houstonzoo.org/blog/metamorphosis-what-is-it/ ("Usually the back legs emerge first…" · "The tail is then absorbed"). Đuôi tiêu vào cơ thể chứ không rụng; "lose" · "mất" vẫn đúng.
> Gộp ví dụ hai, ba ("they have a tail", "they grow legs") thành một điều bất ngờ (đuôi mất đi). Không cần cho câu nào: câu q3 dựa vào câu chính, câu q4 dựa vào câu chính và `fact` ô "Amphibians". Không dạy vòng đời đầy đủ (để dành *Lớn lên*). Luật 7: ảnh nòng nọc có đuôi, chưa có chân.
image.brief: [ảnh] Một đàn nòng nọc đen bơi trong nước nông trong, chụp từ trên xuống hoặc chéo, thấy rõ đầu tròn và đuôi; không có người, không có tay, không có chữ. Từ khoá tìm ảnh (EN): tadpoles swimming shallow water
image.alt.en: Tadpoles in water
image.alt.vi: Nòng nọc dưới nước
examples.1.en: tadpoles live in water
examples.1.vi: nòng nọc sống dưới nước
examples.2.en: they have a tail
examples.2.vi: nòng nọc có đuôi
examples.3.en: they grow legs
examples.3.vi: nòng nọc mọc chân
examples.4.en: then they hop on land
examples.4.vi: rồi nhảy lên bờ
> [CẦN KIỂM] Nòng nọc sống hoàn toàn dưới nước, thở bằng mang; lớn lên mọc chân, mất đuôi, rồi lên cạn (sườn bài bốn). Bài không nói "nòng nọc thở bằng mang" để khỏi lẫn với ô "Gills" của cá.
> Hình gốc, dùng lại ở câu q3 và giỏ "Amphibian" (SK-071 đợt 4). Thẻ q4 và từ `tadpole` dùng ảnh nòng nọc có chân (ảnh mới, đợt 4).

### new_words
id: dedf9925-4c79-4202-b393-41ea28c0aae0
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: fish, amphibian, gills

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 1, 27/11, nháp AI): bé xếp bốn con vào hai giỏ: cá (cá rô đồng, cá vàng), lưỡng cư (ếch, cóc). Thẻ sai không vào giỏ; xếp hết bốn thẻ là xong.
> Dùng ngay ô "Fish", "Amphibians" và "Baby frogs": giỏ "Fish" có ảnh cá chép của ô "Fish", giỏ "Amphibian" có ảnh nòng nọc của ô "Baby frogs". Bé đặt con ếch, con cóc vào giỏ nòng nọc: ếch con lớn lên thành ếch, cùng nhóm lưỡng cư. Giỏ lấy lại ý "hai nhóm của bài" mà SK-072 làm mất (khay đạt với hai con cá).
> **Bỏ ba món bẫy** (cá heo, thằn lằn, vịt; nhóm "Not a fish or amphibian"), theo Duy chốt 25/11. Ý của bẫy cũ đã có ở Quiz: cá heo không phải cá (câu q6, `water_animals_are_fish`), thằn lằn không phải lưỡng cư (câu q5), vịt không phải cá (câu q1). Không cần đề xuất câu mới.
> Ảnh giỏ lấy từ ô Học, khác loài với mọi thẻ. Thẻ cá chép cũ bỏ, thay bằng cá vàng, vì ảnh cá chép là ảnh giỏ. Ảnh ô "Amphibians" là con ếch, trùng thẻ ếch; ảnh ô "Gills" cũng là cá chép. Nòng nọc trông không giống ếch hay cóc trưởng thành. Cá vàng (đuôi xoè, màu cam) trông khác cá chép.

### tray
id: 190f454f-3215-4269-b70f-7f99748a5ff8
type: sort_into_groups
version: 1
prompt.en: Put each animal in its basket.
prompt.vi: Em xếp mỗi con vật vào đúng giỏ nhé.
messages.start.en: Is it a fish or an amphibian?
messages.start.vi: Con này là cá hay lưỡng cư nhỉ?
messages.done.en: Great! You sorted fish and amphibians.
messages.done.vi: Tuyệt! Em đã xếp xong cá và lưỡng cư.
> `prompt` sáu từ, `start` bảy từ, `done` sáu từ.

#### group tray_fish
label.en: Fish
label.vi: Cá
color: cham
image.brief: Dùng lại hình `explore_fish`. Từ khoá tìm ảnh (EN): common carp swimming underwater side view
image.alt.en: A carp swimming
image.alt.vi: Con cá chép đang bơi

#### group tray_amph
label.en: Amphibian
label.vi: Lưỡng cư
color: vang_hoe
image.brief: Dùng lại hình `explore_tadpoles`. Từ khoá tìm ảnh (EN): tadpoles swimming shallow water
image.alt.en: Tadpoles in water
image.alt.vi: Nòng nọc dưới nước

#### item tray_frog
label.en: Frog
label.vi: Con ếch
group: tray_amph
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước
feedback.en: Look at its legs. Any fins?
feedback.vi: Em nhìn chân của nó. Có vây không?

#### item tray_goldfish
label.en: Goldfish
label.vi: Cá vàng
group: tray_fish
image.brief: Dùng lại hình `tray_goldfish` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): goldfish aquarium plants side view
image.alt.en: A goldfish in a tank
image.alt.vi: Cá vàng trong bể
feedback.en: Look at its fins and scales.
feedback.vi: Em nhìn vây và vảy của nó nhé.

#### item tray_perch
label.en: Climbing perch
label.vi: Cá rô đồng
group: tray_fish
image.brief: [ảnh] Một con cá rô đồng còn sống bơi trong nước hoặc trong chậu nước trong, nhìn ngang, thấy cả con, rõ vây lưng gai và vảy; không phải cá đã chết, không nằm trên thớt; không có người, không có chữ. Từ khoá tìm ảnh (EN): climbing perch Anabas testudineus live
image.alt.en: A climbing perch in water
image.alt.vi: Cá rô đồng dưới nước
feedback.en: Look for fins and a tail.
feedback.vi: Em tìm vây và đuôi của nó nhé.
> Hình gốc, dùng lại ở câu q1 và các chủ đề khác. Ảnh khó: ảnh cá rô đồng trên Commons phần lớn là cá đã bắt lên, nằm trên mẹt. Không có ảnh cá sống hợp lệ thì đổi sang cá rô phi còn sống trong nước, nhãn "Tilapia" · "Cá rô phi" (biên tập sửa chữ theo).

#### item tray_toad
label.en: Toad
label.vi: Con cóc
group: tray_amph
image.brief: [ảnh] Một con cóc nhà da sần màu nâu ngồi trên nền đất ẩm, nhìn ngang, thấy cả con; không có tay người, không có chữ. Từ khoá tìm ảnh (EN): Asian common toad Duttaphrynus melanostictus ground
image.alt.en: A toad on the ground
image.alt.vi: Con cóc trên mặt đất
feedback.en: Look at its bumpy skin and legs.
feedback.vi: Em nhìn lớp da sần và đôi chân của nó nhé.
> Hình gốc, dùng lại ở câu q5.
> `feedback` bốn thẻ năm đến bảy từ EN, chỉ chỗ cần nhìn (vây, vảy, chân, da), không gọi tên giỏ.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q3, q5; ba lựa chọn), `true_false` (q2, q6), `order_sequence` (q4).

### q1
id: d1403b27-92be-4cd3-95f9-747dfdcd8c76
format: single_choice
version: 1
dok: 1
prompt.en: Which one is a fish?
prompt.vi: Con nào là cá?
image.brief: [ảnh] Mặt ao làng có bèo tấm xanh ở mép, bờ cỏ phía xa, nước lặng; không có con vật, không có người, không có thuyền, không có chữ. Từ khoá tìm ảnh (EN): village pond duckweed bank
image.alt.en: A pond in a village
image.alt.vi: Cái ao ở làng quê
hint.en: Look for fins and a tail.
hint.vi: Em tìm con có vây và có đuôi nhé.
explanation_correct.en: Yes! A climbing perch is a fish.
explanation_correct.vi: Đúng rồi! Cá rô đồng là cá.
explanation_wrong.en: The answer is the perch. It has fins.
explanation_wrong.vi: Đáp án là cá rô đồng. Cá rô có vây.
> Ba con đều sống ở ao làng (cá rô, vịt, ếch), nên chỗ sống không giúp chọn; bé phải nhìn vây và đuôi. Khớp ví dụ Đạt ở luật Explorer số 7 của TEMPLATE.
> Hình gốc của câu hỏi (ao làng), dùng lại ở câu q4 và các bài năm, sáu.

#### option q1_perch
correct: true
label.en: climbing perch
label.vi: cá rô đồng
image.brief: Dùng lại hình `tray_perch`. Từ khoá tìm ảnh (EN): climbing perch Anabas testudineus live
image.alt.en: A climbing perch in water
image.alt.vi: Con rô đồng dưới nước
> SK-054 (đợt 4): `alt.vi` cũ "Cá rô đồng dưới nước" có chữ "cá" của câu hỏi ("Con nào là cá?"), chỉ lựa chọn này có. Bỏ chữ "cá", gọi "con rô đồng" như cách nói quen. `alt.en` không vướng, giữ.

#### option q1_duck
correct: false
feedback.en: A duck has feathers and a beak.
feedback.vi: Con vịt có lông vũ và có mỏ.
label.en: duck
label.vi: con vịt
image.brief: Dùng lại hình `w1_duck` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): duck standing pond bank
image.alt.en: A duck standing on the grass
image.alt.vi: Con vịt đứng trên bãi cỏ

#### option q1_frog
correct: false
feedback.en: A frog has legs, not fins.
feedback.vi: Ếch có chân, không có vây.
label.en: frog
label.vi: con ếch
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước

### q2
id: 353dd908-eedc-4e16-be73-14a158894fbb
format: true_false
version: 1
dok: 1
prompt.en: Fish breathe with gills.
prompt.vi: Cá thở bằng mang.
image.brief: Dùng lại hình `tray_goldfish` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): goldfish aquarium plants side view
image.alt.en: A goldfish in a tank
image.alt.vi: Cá vàng trong bể
answer: true
hint.en: Look just behind the fish's eye.
hint.vi: Em nhìn ngay phía sau mắt con cá nhé.
explanation_correct.en: Yes! Gills help fish breathe in water.
explanation_correct.vi: Đúng rồi! Mang giúp cá thở dưới nước.
explanation_wrong.en: This is true. Fish breathe with gills.
explanation_wrong.vi: Câu này đúng. Cá thở bằng mang.
feedback_false.en: Fish breathe in water with gills.
feedback_false.vi: Cá thở dưới nước bằng mang.
> Hình là cá vàng cả con (không phải ảnh cận mang của ô Học). Gợi ý chỉ chỗ nhìn trong hình.

### q3
id: 89f2523c-799b-4ee5-9e68-b3da70b300e3
format: single_choice
version: 1
dok: 1
prompt.en: Which one is a baby frog?
prompt.vi: Con nào là ếch con?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for a tail in the water.
hint.vi: Em tìm con có đuôi, bơi dưới nước nhé.
explanation_correct.en: Yes! A tadpole is a baby frog.
explanation_correct.vi: Đúng rồi! Nòng nọc là ếch con.
explanation_wrong.en: The answer is the tadpole. It grows into a frog.
explanation_wrong.vi: Đáp án là nòng nọc. Nòng nọc lớn lên thành ếch.
> Ba con non: gà con (bài ba), mèo con (bài một, hai), nòng nọc (ô Học hôm nay). Hai lựa chọn sai bé đã gặp, nên đáp án không là hình duy nhất bé đã thấy. Bé chưa nhớ chữ "nòng nọc" vẫn chọn được: con non duy nhất sống dưới nước.

#### option q3_chick
correct: false
feedback.en: A chick is a baby hen.
feedback.vi: Gà con là con non của gà.
label.en: chick
label.vi: gà con
image.brief: Dùng lại hình `w1_chick` ở bài `goi-ten-va-nhom-dong-vat/chim-va-bo-sat`. Từ khoá tìm ảnh (EN): yellow chick standing ground side view
image.alt.en: A yellow chick
image.alt.vi: Gà con lông vàng

#### option q3_kitten
correct: false
feedback.en: A kitten is a baby cat.
feedback.vi: Mèo con là con non của mèo.
label.en: kitten
label.vi: mèo con
image.brief: Dùng lại hình `q4` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): kitten sitting floor looking up
image.alt.en: A kitten looking up
image.alt.vi: Mèo con ngẩng đầu nhìn lên

#### option q3_tadpole
correct: true
label.en: tadpole
label.vi: nòng nọc
image.brief: Dùng lại hình `explore_tadpoles`. Từ khoá tìm ảnh (EN): tadpoles swimming shallow water
image.alt.en: Tadpoles in water
image.alt.vi: Nòng nọc dưới nước
> Ảnh có cả đàn nòng nọc; designer cắt cận một hai con cho cùng cỡ với gà con, mèo con (ghi `crop`).

### q4
id: 78a4062e-75ae-4e58-876e-fcfb690f3bd5
format: order_sequence
version: 1
dok: 2
prompt.en: How does a frog grow? Tap in order.
prompt.vi: Con ếch lớn lên thế nào? Em chạm theo thứ tự nhé.
image.brief: Dùng lại hình `q1`. Từ khoá tìm ảnh (EN): village pond duckweed bank
image.alt.en: A pond in a village
image.alt.vi: Cái ao ở làng quê
answer: q4_eggs, q4_tadpole, q4_frog
hint.en: Remember how a hen grows.
hint.vi: Em nhớ lại con gà lớn lên thế nào nhé.
explanation_correct.en: Yes! Eggs, then tadpole, then frog.
explanation_correct.vi: Đúng rồi! Trứng ếch, rồi nòng nọc, rồi con ếch.
explanation_wrong.en: The order is eggs, tadpole, frog.
explanation_wrong.vi: Thứ tự là trứng ếch, nòng nọc, con ếch.
> DOK 2: sắp thứ tự bằng cách ghép hai điều đã học (`fact` ô "Amphibians" từ SK-070 lô 1, trước là ví dụ bốn: đẻ trứng dưới nước; ô "Baby frogs": nòng nọc lớn lên thành ếch). Gợi ý so với câu q4 bài ba (trứng, gà con, gà mái), không nói thứ tự. Thẻ trong file không theo thứ tự đúng.

#### item q4_frog
label.en: frog
label.vi: con ếch
image.brief: [ảnh] Một con ếch trưởng thành đang kêu, phồng túi kêu dưới cằm, ngồi ở mép nước ao hay ruộng, nhìn ngang, thấy cả con và bốn chân; khác ảnh ếch nhìn thẳng của ô "Amphibians" (khác góc, khác nền, nên khác loài thì tốt); không có tay người, không có chữ. Không có ảnh ếch đang kêu hợp lệ thì lấy một con ếch ngồi trên lá sen hay bờ ao, nhìn ngang. Thẻ dọc khoảng 0,72:1 ở câu này. Từ khoá tìm ảnh (EN): frog calling vocal sac pond edge
image.alt.en: A frog calling on dry leaves
image.alt.vi: Con ếch kêu trên lá khô
> Sau tester đợt 4 SK-071 (28/11, luật 12): ảnh designer chọn là ếch cây vàng phồng túi kêu, ngồi trên lá khô, nền tối, không thấy nước. `alt` cũ "A frog calling by the water" · "Con ếch kêu bên mép nước" tả sai ảnh; `alt` mới tả ảnh thật, sửa cả ba chỗ dùng ảnh này (câu này, từ `amphibian`, thẻ thưởng). `alt` không có chữ nào của thứ tự đáp án (trứng, nòng nọc). Brief ở trên ("mép nước ao hay ruộng") giữ làm lịch sử lượt tìm ảnh; ảnh đã chọn, không tìm lại.
> SK-077 phần C (đợt 4): ảnh mới, brief mới cho designer. Ảnh ếch nhìn thẳng (`q4_frog` của *Khủng long*) dùng sáu chỗ trong bài (ô Học, thẻ Chơi, q1_frog, câu này, từ `amphibian`, thẻ thưởng) và vừa là lựa chọn câu q1 vừa là thẻ câu này (`option_and_card`). Ảnh mới dùng ở câu này, từ `amphibian`, thẻ thưởng. Ảnh ếch đang kêu hợp thẻ thưởng ("Frogs call loudly after the rain"). Designer chọn ảnh khác brief thì ghi câu tả ảnh thật (luật 12) để biên tập sửa `alt`.

#### item q4_eggs
label.en: frog eggs
label.vi: trứng ếch
image.brief: [ảnh] Cận cảnh một đám trứng ếch trong suốt nổi trên mặt nước nông, chụp chéo từ trên xuống, đủ gần để thấy rõ từng chấm đen tròn nằm trong một hạt thạch trong; không có nòng nọc, không có con vật, không có tay người, không có chữ. Từ khoá tìm ảnh (EN): frog spawn eggs water
image.alt.en: Frog eggs in water
image.alt.vi: Trứng ếch dưới nước
> Rà chữ tester 12/11 (n6): trứng ếch và nòng nọc đều là mảng đen trong nước. Thẻ trứng cắt cận để thấy chấm trong hạt thạch; thẻ nòng nọc cắt cận một hai con để thấy đầu tròn và đuôi (ghi ở thẻ `q4_tadpole` và Ghi chú cho hoạ sĩ).

#### item q4_tadpole
label.en: tadpole
label.vi: nòng nọc
image.brief: [ảnh] Cận cảnh một con nòng nọc đã mọc hai chân sau, đuôi còn dài, bơi trong nước trong, nhìn ngang hoặc từ trên xuống, thấy rõ đầu tròn, hai chân sau và đuôi; khác ảnh đàn nòng nọc của ô "Baby frogs"; không có tay người, không có chữ. Thẻ dọc khoảng 0,72:1 ở câu này. Từ khoá tìm ảnh (EN): tadpole with hind legs underwater
image.alt.en: A tadpole with two back legs
image.alt.vi: Nòng nọc đã mọc hai chân sau
> SK-077 phần C (đợt 4): ảnh mới, brief mới cho designer. Ảnh đàn nòng nọc của ô "Baby frogs" dùng bốn chỗ (ô Học, q3_tadpole, câu này, từ `tadpole`) và vừa là lựa chọn câu q3 vừa là thẻ câu này (`option_and_card`); từ đợt 4 ảnh đó còn là ảnh giỏ "Amphibian". Ảnh mới dùng ở câu này và từ `tadpole`. Nòng nọc có chân là bước giữa trứng và ếch, nên thẻ khác hẳn thẻ trứng ếch (rà chữ tester 12/11 n6) và khớp `fact` ô "Baby frogs" ("Tadpoles grow legs, then lose their tails").

### q5
id: 0b73d990-95f8-4cc1-be48-b983512275bc
format: single_choice
version: 1
dok: 2
prompt.en: Which one is an amphibian?
prompt.vi: Con nào là lưỡng cư?
image.brief: Dùng lại hình `q3` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): village house yard Vietnam morning
image.alt.en: A yard in a village
image.alt.vi: Sân nhà ở làng quê
hint.en: Look for skin with no scales.
hint.vi: Em tìm con có da không có vảy nhé.
explanation_correct.en: Yes! A toad is an amphibian, like a frog.
explanation_correct.vi: Đúng rồi! Cóc là lưỡng cư, giống con ếch.
explanation_wrong.en: The answer is the toad. It has no scales.
explanation_wrong.vi: Đáp án là con cóc. Da cóc không có vảy.
> DOK 2: phân loại một con lưỡng cư không phải con ếch của ô Học. Thằn lằn trông gần giống cóc (bốn chân, sống trên cạn) nhưng là bò sát (bài ba); cá vàng sống dưới nước nhưng là cá. Câu này gặp lại ý "lưỡng cư và bò sát là một" của sườn bài ba.

#### option q5_lizard
correct: false
feedback.en: A lizard has dry skin with scales.
feedback.vi: Thằn lằn có da khô phủ vảy.
label.en: lizard
label.vi: thằn lằn
image.brief: Dùng lại hình `w3_lizard` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): common sun skink Eutropis multifasciata on rock
image.alt.en: A lizard on a rock
image.alt.vi: Con thằn lằn trên hòn đá

#### option q5_toad
correct: true
label.en: toad
label.vi: con cóc
image.brief: Dùng lại hình `tray_toad`. Từ khoá tìm ảnh (EN): Asian common toad Duttaphrynus melanostictus ground
image.alt.en: A toad on the ground
image.alt.vi: Con cóc trên mặt đất

#### option q5_goldfish
correct: false
feedback.en: A goldfish has fins and scales.
feedback.vi: Cá vàng có vây và có vảy.
label.en: goldfish
label.vi: cá vàng
image.brief: Dùng lại hình `tray_goldfish` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): goldfish aquarium plants side view
image.alt.en: A goldfish in a tank
image.alt.vi: Cá vàng trong bể

### q6
id: 35fd5c5b-99ae-46c2-96ac-1acd8d0ccdb7
format: true_false
version: 1
dok: 2
misconception: water_animals_are_fish
prompt.en: A dolphin is a fish.
prompt.vi: Cá heo là một loài cá.
image.brief: Dùng lại hình `tray_dolphin` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): dolphin jumping out of sea NOAA
image.alt.en: A dolphin jumping out of the sea
image.alt.vi: Cá heo nhảy lên khỏi mặt biển
answer: false
hint.en: Remember the mammals lesson.
hint.vi: Em nhớ lại bài động vật có vú nhé.
explanation_correct.en: A dolphin is a mammal. Its babies drink milk.
explanation_correct.vi: Cá heo là động vật có vú. Cá heo con bú sữa mẹ.
explanation_wrong.en: This is false. A dolphin is a mammal.
explanation_wrong.vi: Câu này sai. Cá heo là động vật có vú.
feedback_true.en: A dolphin breathes air and drinks milk.
feedback_true.vi: Cá heo thở bằng không khí và bú sữa mẹ.
> Câu misconception (`water_animals_are_fish`), bằng hình: cá heo sống dưới biển, có vây, tên tiếng Việt có chữ "cá". Bé còn nghĩ "sống dưới nước là cá" sẽ chạm gật đầu.
> DOK 2: áp đặc điểm của nhóm (bài hai) vào một con vật trông giống cá. Bé đã đặt cá heo vào giỏ "Dưới nước" ở phần Chơi bài hai (từ SK-071 đợt 4, Chơi bài này không còn món bẫy cá heo). Câu w3 vừa nhắc "con non bú sữa".
> Đáp án Sai: giải thích khi đúng không mở đầu bằng "Yes!".

## Từ vựng

### fish
id: ae556038-9a6f-4b8a-9aaa-ed337e509ffe
tier: core
term.en: fish
term.vi: cá
example.en: A carp is a fish.
example.vi: Cá chép là một loài cá.
image.brief: Dùng lại hình `explore_fish`. Từ khoá tìm ảnh (EN): common carp swimming underwater side view
image.alt.en: A carp swimming
image.alt.vi: Con cá chép đang bơi

### amphibian
id: f7d0c887-c9c0-4f8e-81ce-ec16c14fe668
tier: core
term.en: amphibian
term.vi: lưỡng cư
example.en: A frog is an amphibian.
example.vi: Con ếch là lưỡng cư.
image.brief: Dùng lại hình `q4_frog`. Từ khoá tìm ảnh (EN): frog calling vocal sac pond edge
image.alt.en: A frog calling on dry leaves
image.alt.vi: Con ếch kêu trên lá khô
> 28/11: `alt` sửa theo ảnh thật (ếch trên lá khô, không thấy nước), cùng chữ với thẻ q4_frog.
> SK-077 phần C (đợt 4): dùng ảnh ếch mới của thẻ q4 (ảnh ếch nhìn thẳng đã dùng quá ba chỗ).

### gills
id: 94422e99-dd4b-44d9-8764-3ebcc611180a
tier: core
term.en: gills
term.vi: mang
example.en: Fish breathe with gills.
example.vi: Cá thở bằng mang.
image.brief: Dùng lại hình `q2_gills` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): fish gill cover close up
image.alt.en: A close-up of fish gills
image.alt.vi: Cận cảnh mang cá

### tadpole
id: 8be5d4a0-863c-4b33-a0fb-b0224227b8e7
tier: extra
term.en: tadpole
term.vi: nòng nọc
example.en: A tadpole grows into a frog.
example.vi: Nòng nọc lớn lên thành ếch.
image.brief: Dùng lại hình `q4_tadpole`. Từ khoá tìm ảnh (EN): tadpole with hind legs underwater
image.alt.en: A tadpole with two back legs
image.alt.vi: Nòng nọc đã mọc hai chân sau
> SK-077 phần C (đợt 4): dùng ảnh nòng nọc có chân của thẻ q4; câu ví dụ "lớn lên thành ếch" khớp ảnh hơn.

> Rà chữ tester 12/11 (n7): bỏ từ `fins` (`extra`, id `d4bb8a48-8fba-425a-86a9-b5fa542bcbef`). Bé Explorer nghe, không đọc, nên thẻ "fins · vây" ở đây và thẻ "fin · vây" (`core`) ở bài năm nghe y hệt. Bài còn bốn từ (đúng luật bốn đến tám).

## Thưởng

### frog_card
id: c7a24549-1391-4ca9-98c0-fbec09bdc698
set: animals
rarity: common
name.en: Rice field frog
name.vi: Ếch đồng
tag.en: Sings after rain
tag.vi: Kêu sau mưa
fact.en: Frogs call loudly after the rain.
fact.vi: Sau những cơn mưa, ếch đồng kêu ồm ộp rất to.
image.brief: Dùng lại hình `q4_frog`. Từ khoá tìm ảnh (EN): frog calling vocal sac pond edge
image.alt.en: A frog calling on dry leaves
image.alt.vi: Con ếch kêu trên lá khô
> 28/11: `alt` sửa theo ảnh thật (ếch trên lá khô, không thấy nước), cùng chữ với thẻ q4_frog.
> [CẦN KIỂM] Ếch đực kêu để gọi bạn vào mùa mưa, nhất là sau những trận mưa (biên tập nhớ). Câu cho bé không nói lý do.
> SK-077 phần C (đợt 4): thẻ dùng ảnh ếch mới của thẻ q4 (ếch đang kêu, đúng gợi ý cũ "ảnh ếch phồng túi kêu"). Ảnh ếch nhìn thẳng đã dùng quá ba chỗ.

## Ghi chú cho hoạ sĩ

- **Loại hình:** toàn ảnh chụp thật; hình câu q5 là hình vẽ sân nhà dùng lại của *Hô hấp* (hình câu hỏi).
- **Ảnh cần tìm (sáu):**
  - Học (hai): cá chép bơi trong nước; đàn nòng nọc.
  - Chơi (hai): cá rô đồng còn sống; con cóc.
  - Quiz (hai): ao làng có bèo (q1); trứng ếch trên mặt nước (q4).
- **Ảnh khó:** cá rô đồng còn sống trong nước (phương án thay ở món `tray_perch`); trứng ếch (ảnh trứng ếch của loài ở châu Âu trên Commons dùng được, miễn trông giống trứng ếch Việt Nam).
- **q3:** ba con non cùng cỡ trong khung; nòng nọc cắt cận.
- **q4 (`order_sequence`):** trứng ếch, nòng nọc, con ếch cùng cỡ trong khung. Trứng ếch cắt cận thấy chấm đen trong hạt thạch; nòng nọc cắt cận thấy đầu tròn và đuôi, để hai thẻ không thành hai mảng đen giống nhau (rà chữ tester 12/11 n6).
- **Hình câu w2:** đổi sang chim sẻ đậu (`tray_sparrow` của *Hô hấp*), không còn dùng cò đang bay (rà chữ tester 12/11 N5).
- **Ảnh mới (đợt 4), hai ảnh:** ếch trưởng thành đang kêu (thẻ q4, từ `amphibian`, thẻ thưởng; brief ở thẻ `q4_frog`); nòng nọc đã mọc hai chân sau (thẻ q4, từ `tadpole`; brief ở thẻ `q4_tadpole`). Từ đó câu q4 có ba ảnh không trùng ảnh nào ở câu khác.
- **Màn giỏ (SK-071, đợt 4):** giỏ "Fish" là cá chép của ô "Fish" (thẻ: cá rô đồng, cá vàng), giỏ "Amphibian" là đàn nòng nọc của ô "Baby frogs" (thẻ: ếch, cóc). Ảnh giỏ khác loài với mọi thẻ và không giống thẻ nào. Ảnh nòng nọc cắt vuông vẫn thấy rõ đầu tròn và đuôi.
- **An toàn:** cá còn sống, không cá chết, không cá trên thớt; không bàn tay bắt ếch, cầm cóc.
- **Màu:** Học: cá `cham`, mang `gi_dong`, lưỡng cư `vang_hoe`, ếch con `do_son`. Giỏ: cá `cham`, lưỡng cư `vang_hoe`.
- **Số chỗ dùng mỗi ảnh trong bài** (dự kiến theo brief, đợt 4; chốt sau `images check`):

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ | Hiện trong lượt |
  | --- | --- | --- | --- |
  | `khung-long/q4_frog` ếch nhìn thẳng | ô Học "Amphibians", thẻ `tray_frog`, q1_frog | 3 | 1 |
  | `explore_fish` cá chép | ô Học, giỏ "Fish", từ `fish` | 3 | 0 |
  | `explore_tadpoles` đàn nòng nọc | ô Học, giỏ "Amphibian", q3_tadpole | 3 | 1 |
  | `tray_goldfish` cá vàng | thẻ, q2, q5_goldfish | 3 | 2 (q2 "cá thở bằng mang"; q5 lựa chọn sai của "lưỡng cư") |
  | ảnh mới `q4_frog` ếch đang kêu | thẻ q4, từ `amphibian`, thẻ thưởng | 3 | 1 |
  | ảnh mới `q4_tadpole` nòng nọc có chân | thẻ q4, từ `tadpole` | 2 | 1 |
  | `tray_perch` cá rô đồng | thẻ, q1_perch | 2 | 1 |
  | `tray_toad` cóc | thẻ, q5_toad | 2 | 1 |
  | `q2_gills` mang cá | ô Học, từ `gills` | 2 | 0 |
  | `q1` ao làng | q1 (bị ẩn), q4 (bị ẩn) | 2 | 0 |
  | các ảnh còn lại (mèo, gà mái, chim sẻ, nghé, vịt, gà con, mèo con, trứng ếch, thằn lằn, cá heo, sân nhà, góc vườn) | một chỗ mỗi ảnh | 1 | ≤ 1 |

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm), `word_list` (fish, amphibian, gills).
  - Chơi: `sort_into_groups` (SK-071 đợt 4): hai giỏ (`tray_fish`, `tray_amph`), bốn thẻ, không món bẫy.
  - Khởi động: `single_choice` (w1, hai lựa chọn, ôn bài ba), `true_false` (w2 Sai, ôn bài ba; w3 Đúng, ôn bài hai).
  - Quiz: `single_choice` (q1, q3, q5), `true_false` (q2 Đúng, q6 Sai), `order_sequence` (q4). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`water_animals_are_fish`).
- **Vị trí đáp án đúng:** hết hiệu lực 15/11 (SK-047, app xáo lựa chọn và thẻ xếp thứ tự). q4 thứ tự đúng: trứng ếch, nòng nọc, ếch.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, SK-071):** mở màn → `start`; Con ếch vào giỏ "Cá" → trượt về kệ, đọc `feedback` của ếch; Cá vàng vào "Cá" → nằm trong giỏ; xếp xong bốn thẻ → `done`.
- **Từ EN có thể ngoài Starters/Movers:** amphibian, gills, fins, tadpole, toad, perch, carp, dolphin.
