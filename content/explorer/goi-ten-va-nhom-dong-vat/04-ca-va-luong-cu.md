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
thinking_tool: feedback_loop
---

## Tiêu đề
en: Naming fish and amphibians
vi: Cá và lưỡng cư
> Giữ đúng tên ở `content/syllabus.json` (`naming-and-grouping-animals`, bài số bốn).

## Mục tiêu
en: I can name fish and amphibians.
vi: Em gọi tên được các loài cá và lưỡng cư.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Soi lại lô E1 Explorer, ticket SK-161, ngày 10/12/2026 (content-editor S; bậc ghi ở dòng K1–K16 dưới Ý chính). Ticket gốc SK-041, ngày 12/11/2026.
> Sửa `water_animals_are_fish` ở câu q6 (gắn key). Trước SK-071 đợt 4 còn ở phần Chơi (cá heo là món bẫy); giỏ bỏ bẫy, xem mục Chơi. Ý "cá không thở được dưới nước" của sườn sửa ở ý chính hai và ô Học "Gills".

## Ý chính
1.en: Fish live in water and have fins.
1.vi: Cá sống dưới nước và có vây.
2.en: Fish breathe in water with gills.
2.vi: Cá thở dưới nước bằng mang.
3.en: Amphibians live in water and on land.
3.vi: Lưỡng cư sống được cả dưới nước và trên cạn.
> Đã kiểm E2 (kiến thức phổ thông): Ý hai: cá lấy khí ô-xi hoà tan trong nước qua mang (như *Hô hấp* bài một). Chữ cho bé không nói "ô-xi".
> Từ cụ thể tới trừu tượng: điều thấy được (vây), điều thấy được khi nhìn kỹ (mang), rồi một nhóm mới định nghĩa bằng chỗ sống (lưỡng cư).
> K1–K16 (SK-161, 10/12): bậc **sửa tại chỗ** (trước trượt K5 chưa có câu trục; K10 chưa có `> dựa trên ô`; K12 hint w1 nói tên nhóm của đáp án ("bird"), w3 "Is a buffalo a mammal?" và q4 là câu hỏi, w2 gần nhắc đáp án; K13 explanation_wrong w2, w3, q2 chép câu hỏi hay phủ định, explanation_correct w3, q1, q3, q5, q6 chỉ nhắc kết luận hay hai câu) → sau 0/16 (tự soát, chưa chạy máy). K14 dự kiến **2** (amphibians, gills: pm đếm gills là bộ phận không thấy; ô Gills có ảnh cận mang nhưng giữ cách đếm của pm). fish chữ thường; tadpole, frog là tên thấy được (ô Baby frogs có ảnh nòng nọc, thẻ Chơi có ảnh). K1 đạt: ô đầu là cá chép bơi (quen mắt), câu chính nói chỗ sống và vây. K3 đạt: ô Gills ảnh cận mang cá + "breathe in water with gills" cùng câu; ô Amphibians ảnh con ếch + "live in water and on land". K5 câu trục, các ô kể nhóm cá rồi lưỡng cư, không ô nào lạc trục. K6: câu chính + `fact` 14, 15, 14, 13 từ. K15: mỗi ô một ý. K16: 0 số. Không đổi đáp án, lựa chọn, điều được hỏi nên không bump `version`. Giữ khoá bị chủ đề khác mượn: `explore_fish`, `explore_tadpoles` (6 chỗ), `q1`, `q3_kitten`, `q4_hen_eggs`, `q6`, `tray_*`, `w1_cat`, `arrange_eggs`.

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
hint.en: Remember the Eggs picture.
hint.vi: Em nhớ hình Trứng nhé.
explanation_correct.en: Yes! Hens and other birds lay eggs.
explanation_correct.vi: Đúng rồi! Gà mái và các loài chim đều đẻ trứng.
explanation_wrong.en: The answer is the hen. Birds lay eggs.
explanation_wrong.vi: Đáp án là con gà mái. Chim đẻ trứng.
> ôn bài chim-va-bo-sat, ô Eggs (chim đẻ trứng; gà con mổ vỏ trứng chui ra). SK-161 (S): hint cũ "Which one is a bird?" nói tên nhóm của đáp án (K12).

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
hint.en: Remember the penguin swimming.
hint.vi: Em nhớ con chim cánh cụt đang bơi nhé.
explanation_correct.en: A penguin is a bird that swims.
explanation_correct.vi: Chim cánh cụt là loài chim biết bơi.
explanation_wrong.en: This is false. A penguin is a bird that swims.
explanation_wrong.vi: Câu này sai. Chim cánh cụt là loài chim biết bơi.
> ôn bài chim-va-bo-sat, ô Some birds cannot fly (chim cánh cụt là loài chim biết bơi; ảnh đang bơi).
feedback_true.en: A penguin is a bird that cannot fly.
feedback_true.vi: Chim cánh cụt là chim nhưng không biết bay.
> Ôn `all_birds_fly` (bài ba q6), không gắn key. Rà chữ tester 12/11 (N5): hình đổi từ con cò đang bay (đẩy bé chạm ngón cái lên) sang chim sẻ đang đậu, trung tính về chuyện bay. Không dùng chim cánh cụt (bằng chứng của đáp án), cũng không dùng gà hay vịt (gợi sẵn "chim không bay").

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
hint.en: Remember the Milk picture.
hint.vi: Em nhớ hình Sữa nhé.
explanation_correct.en: Yes! Baby mammals drink milk.
explanation_correct.vi: Đúng rồi! Con non của động vật có vú bú sữa.
explanation_wrong.en: This is true. Baby mammals drink milk.
explanation_wrong.vi: Câu này đúng. Con non của động vật có vú bú sữa.
> ôn bài dong-vat-co-vu, ô Milk (con non của động vật có vú bú sữa mẹ; mèo mẹ cho mèo con bú). SK-161 (S): hint cũ "Is a buffalo a mammal?" là câu có/không (SK-047, K12).
feedback_false.en: Baby buffaloes drink their mother's milk.
feedback_false.vi: Nghé con bú sữa của trâu mẹ.
> Chuẩn bị câu q6 (cá heo là động vật có vú, con non bú sữa).

## Học

> Câu hỏi trục: How do fish and amphibians live? · Cá và lưỡng cư sống thế nào?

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
fact.en: A dolphin comes up to breathe air.
fact.vi: Cá heo ngoi lên mặt nước để thở bằng không khí.
> SK-164 (P, 11/12): `fact` cũ "Most fish have no eyelids to close." (không câu Quiz nào dựa vào) bỏ; thay bằng điều bé đối chiếu với câu chính ô Gills ("Fish breathe in water with gills.") để q6 (cá heo không phải cá) có dấu hiệu ngay trong bài (K10; góp ý G5 tester E1). Không nói thẳng đáp án: bé tự nối "cá thở bằng mang" với "cá heo thở không khí" (q6 giữ DOK 2). K2: `fact` nói một con dễ nhầm với cá, không phải cá chép của ô; chấp nhận (phiên chính 11/12). Ý "ngoi lên thở" cùng ý `fact` ô Open sea của `noi-song-tren-trai-dat/05` ("Whales come up to breathe air."). Bảy từ EN. Tên "dolphin" bé đã gặp ở thẻ Chơi bài hai và chính q6.
> version giữ 1 (SK-164): ô Học đổi lời `fact`, không đổi điều hỏi, đáp án, lựa chọn của câu nào.
> K3 (nhận, SK-164): tên "dolphin" ở `fact` đứng trên ảnh cá chép (tên không có hình lúc nói). Nhận vì q6 cần dấu hiệu "cá heo thở không khí" ngay trong bài; cá heo có hình ở q6 (ảnh cá heo nhảy khỏi mặt biển) và ở thẻ Chơi bài `dong-vat-co-vu`; `fact` chỉ nói điều bé đã thấy ở bài hai (cá heo ngoi lên thở).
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
> Đã kiểm E2 (nguồn đã dẫn): Nước vào miệng cá, chảy qua mang rồi ra ngoài; mang lấy khí từ nước. Nguồn (đã mở 25/11): National Park Service, "Blue in the face: breathing underwater", https://www.nps.gov/articles/blue-in-the-face-breathing-underwater.htm ("Water flows in through a fish's mouth and out over its gills.").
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
> Đã kiểm E2 (nguồn National Park Service ở dòng `fact` ô "Gills"): như ý chính hai.

#### group explore_amphibians
label.en: Amphibians
label.vi: Lưỡng cư
color: vang_hoe
sentence.en: Amphibians live in water and on land.
sentence.vi: Lưỡng cư sống được cả dưới nước và trên cạn.
fact.en: Frogs lay soft, jelly-like eggs in water.
fact.vi: Ếch đẻ những quả trứng mềm, trông như thạch, ở dưới nước.
> Đã kiểm SK-111 (National Park Service) Ếch đẻ trứng dưới nước; trứng có lớp vỏ mềm như thạch. Nguồn (đã mở 25/11): National Park Service, "American bullfrogs: fast facts", https://www.nps.gov/articles/000/american-bullfrogs-fast-facts.htm (trứng đẻ thành "a jelly-like mass floating on the surface of the water"). Trang nói một loài ếch; câu nói chung cho ếch.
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
> Đã kiểm E2 (nguồn đã dẫn): Nòng nọc lớn lên mọc chân sau, chân trước, rồi đuôi tiêu dần. Nguồn (đã mở 25/11): Houston Zoo, "Metamorphosis: what is it?", https://www.houstonzoo.org/blog/metamorphosis-what-is-it/ ("Usually the back legs emerge first…" · "The tail is then absorbed"). Đuôi tiêu vào cơ thể chứ không rụng; "lose" · "mất" vẫn đúng.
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

> SK-081 (content-editor 29/11 tối, nháp AI; kế hoạch `docs/explorer-device-plan.md` E1a): ráp hình `arrange_board` `cycle` "Vòng đời của ếch", đúng lộ trình ở `_topic.md` (khối 04, bậc 2, hình tư duy `feedback_loop`). Bốn ô theo chiều mũi tên: Trứng ếch (ô mốc, đặt sẵn) → Nòng nọc → Nòng nọc mọc chân → Con ếch → về Trứng ếch. Ba thẻ bé đặt. App tự vẽ bốn mũi tên, Explorer không nhãn mũi tên. Cú pháp như mẫu Explorer `cycle` ở `lon-len/01-vat-song-nao-cung-co-vong-doi.md`.
> Dùng ngay ô "Baby frogs" (nòng nọc là ếch con, `fact` "Tadpoles grow legs, then lose their tails.") và `fact` ô "Amphibians" (ếch đẻ trứng dưới nước). Mũi tên cuối từ con ếch về trứng ếch nói đúng: ếch lớn đẻ trứng, vòng đời bắt đầu lại. Không dạy chặng ếch con còn đuôi (để dành *Lớn lên* bài 4, `_topic.md` mục Để dành).
> Chế độ từng ô một: ô Nòng nọc sáng trước (ngay sau ô mốc). Sai thì thẻ nảy về, app tự đọc `feedback`; sai hai lần thì thẻ đúng sáng. Không nút Xong. `feedback` tả điều nhìn thấy (đuôi, chân), không nói ô nào.
> **Bỏ giỏ cũ** (SK-071 bước 1: hai giỏ Cá · Lưỡng cư, bốn thẻ cá rô đồng, cá vàng, ếch, cóc). Ý "cá khác lưỡng cư" còn ở câu q1 (con nào là cá), q5 (con nào là lưỡng cư), q6 (cá heo không phải cá). Grep 29/11 tối: `tray_perch` (năm chỗ ở chủ đề khác) và `tray_toad` (một chỗ) là hình gốc; brief gốc chuyển sang lựa chọn `q1_perch`, `q5_toad`, các chỗ trỏ đã đổi theo. `tray_goldfish`, `tray_frog`, `tray_fish`, `tray_amph` là "Dùng lại hình", không bài nào trỏ khoá của bài này.
> Câu q4 cũ (`order_sequence` trứng ếch → nòng nọc → ếch) trùng bảng Chơi, nên đổi sang `single_choice` (xem câu q4). Ảnh ếch đang kêu và nòng nọc mọc chân trước là hình gốc ở thẻ q4; nay hình gốc ở thẻ Chơi `arrange_frog`, `arrange_legs`.

### arrange
id: 6751f708-0e5a-4616-8738-ca14cb4232b9
type: arrange_board
version: 1
layout: cycle
prompt.en: How does a frog grow?
prompt.vi: Con ếch lớn lên thế nào?
fixed: arrange_s1
messages.start.en: Tap the picture that comes next.
messages.start.vi: Em chạm vào hình tiếp theo nhé.
messages.done.en: The frog lays eggs, and it starts again!
messages.done.vi: Ếch lại đẻ trứng, vòng đời bắt đầu lại!

#### slot arrange_s1
answer: arrange_eggs

#### slot arrange_s2
answer: arrange_tadpole

#### slot arrange_s3
answer: arrange_legs

#### slot arrange_s4
answer: arrange_frog

#### card arrange_eggs
label.en: Frog eggs
label.vi: Trứng ếch
image.brief: Dùng lại hình `q4_eggs`. Từ khoá tìm ảnh (EN): frog spawn eggs water
image.alt.en: Frog eggs in water
image.alt.vi: Trứng ếch dưới nước

#### card arrange_tadpole
label.en: Tadpoles
label.vi: Nòng nọc
image.brief: Dùng lại hình `explore_tadpoles`. Từ khoá tìm ảnh (EN): tadpoles swimming shallow water
image.alt.en: Tadpoles in water
image.alt.vi: Nòng nọc dưới nước
feedback.en: Look! Long tails, and no legs yet.
feedback.vi: Em nhìn kìa, đuôi dài, chưa có chân.

#### card arrange_legs
label.en: Tadpole with legs
label.vi: Nòng nọc mọc chân
image.brief: [ảnh] Cận cảnh một con nòng nọc đã mọc hai chân sau, đuôi còn dài, bơi trong nước trong, nhìn ngang hoặc từ trên xuống, thấy rõ đầu tròn, hai chân sau và đuôi; khác ảnh đàn nòng nọc của ô "Baby frogs"; không có tay người, không có chữ. Từ khoá tìm ảnh (EN): tadpole with hind legs underwater
image.alt.en: A tadpole with two back legs
image.alt.vi: Nòng nọc đã mọc hai chân sau
feedback.en: Look! It has a tail and two legs.
feedback.vi: Em nhìn kìa, nó có đuôi và hai chân.
> Hình gốc (trước 29/11 tối là thẻ `q4_tadpole` của câu q4; ảnh đã chọn ở đợt 4, không tìm lại). Dùng lại ở từ `tadpole`.

#### card arrange_frog
label.en: Frog
label.vi: Con ếch
image.brief: [ảnh] Một con ếch trưởng thành đang kêu, phồng túi kêu dưới cằm, ngồi ở mép nước ao hay ruộng, nhìn ngang, thấy cả con và bốn chân; khác ảnh ếch nhìn thẳng của ô "Amphibians" (khác góc, khác nền, nên khác loài thì tốt); không có tay người, không có chữ. Không có ảnh ếch đang kêu hợp lệ thì lấy một con ếch ngồi trên lá sen hay bờ ao, nhìn ngang. Từ khoá tìm ảnh (EN): frog calling vocal sac pond edge
image.alt.en: A frog calling on dry leaves
image.alt.vi: Con ếch kêu trên lá khô
feedback.en: Look! Four legs, and no tail.
feedback.vi: Em nhìn kìa, bốn chân, không còn đuôi.
> Hình gốc (trước 29/11 tối là thẻ `q4_frog` của câu q4; ảnh đã chọn là ếch cây vàng phồng túi kêu trên lá khô, `alt` theo ảnh thật từ 28/11). Dùng lại ở từ `amphibian`, thẻ thưởng.
> Explorer không đọc chữ: thẻ chỉ có ảnh, `label` là tên app đọc sau khi chạm. `prompt` năm từ, `start` sáu từ (cùng chữ Chơi `lon-len/01`), `done` tám từ, `feedback` sáu tới tám từ EN. Chữ mới **cần clip** EN và VI: `prompt`, `done`, bốn `label`, ba `feedback` (`start` cùng chữ bài `lon-len/01`, khoá khác thì sinh lại).
> Đã kiểm E2 (nguồn Houston Zoo ở dòng `fact` ô "Baby frogs"; kiến thức phổ thông): Vòng đời ếch: trứng → nòng nọc → nòng nọc mọc chân sau rồi chân trước → ếch con còn đuôi → ếch; ếch trưởng thành đẻ trứng dưới nước (đã ghi ở ô Học "Baby frogs", "Amphibians").

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format: `single_choice` (q1, q3, q4, q5; ba lựa chọn), `true_false` (q2, q6). *(29/11 tối, SK-081: câu q4 đổi từ `order_sequence` sang `single_choice` vì Chơi nay là vòng đời ếch; hình tư duy `feedback_loop` chuyển lên frontmatter, bỏ dòng `>` cũ.)*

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
explanation_correct.en: Yes! A climbing perch has fins.
explanation_correct.vi: Đúng rồi! Cá rô đồng có vây.
explanation_wrong.en: The answer is the perch. It has fins.
explanation_wrong.vi: Đáp án là cá rô đồng. Cá rô có vây.
> dựa trên ô Fish (cá sống dưới nước và có vây; ảnh cá chép, ví dụ cá rô ngoài ruộng).
> Ba con đều sống ở ao làng (cá rô, vịt, ếch), nên chỗ sống không giúp chọn; bé phải nhìn vây và đuôi. Khớp ví dụ Đạt ở luật Explorer số 7 của TEMPLATE.
> Hình gốc của câu hỏi (ao làng), dùng lại ở câu q4 và các bài năm, sáu.

#### option q1_perch
correct: true
label.en: climbing perch
label.vi: cá rô đồng
image.brief: [ảnh] Một con cá rô đồng còn sống bơi trong nước hoặc trong chậu nước trong, nhìn ngang, thấy cả con, rõ vây lưng gai và vảy; không phải cá đã chết, không nằm trên thớt; không có người, không có chữ. Từ khoá tìm ảnh (EN): climbing perch Anabas testudineus live
image.alt.en: A climbing perch in water
image.alt.vi: Con rô đồng dưới nước
> Hình gốc từ 29/11 tối (trước là thẻ Chơi `tray_perch`, bỏ cùng giỏ; ảnh đã chọn, không tìm lại). Chủ đề khác trỏ `q1_perch` ở bài này. Ảnh khó: không có ảnh cá sống hợp lệ thì đổi sang cá rô phi còn sống trong nước, nhãn "Tilapia" · "Cá rô phi" (biên tập sửa chữ theo).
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
explanation_wrong.en: This is true. Gills help fish breathe in water.
explanation_wrong.vi: Câu này đúng. Mang giúp cá thở dưới nước.
> dựa trên ô Gills (cá thở dưới nước bằng mang; nước vào miệng, ra qua mang).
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
explanation_correct.en: Yes! A tadpole grows into a frog.
explanation_correct.vi: Đúng rồi! Nòng nọc lớn lên thành ếch.
explanation_wrong.en: The answer is the tadpole. It grows into a frog.
explanation_wrong.vi: Đáp án là nòng nọc. Nòng nọc lớn lên thành ếch.
> dựa trên ô Baby frogs (nòng nọc là ếch con; mọc chân rồi mất đuôi). Gà con, mèo con là hai con non bé đã gặp ở bài ba, bài hai.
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
format: single_choice
version: 1
dok: 2
prompt.en: Which one will grow into a frog?
prompt.vi: Cái nào sẽ lớn lên thành con ếch?
image.brief: Dùng lại hình `q1`. Từ khoá tìm ảnh (EN): village pond duckweed bank
image.alt.en: A pond in a village
image.alt.vi: Cái ao ở làng quê
hint.en: Remember the Amphibians picture.
hint.vi: Em nhớ hình Lưỡng cư nhé.
explanation_correct.en: Yes! Frog eggs turn into tadpoles.
explanation_correct.vi: Đúng rồi! Trứng ếch biến thành nòng nọc.
explanation_wrong.en: The answer is the frog eggs. They are soft, in water.
explanation_wrong.vi: Đáp án là trứng ếch. Trứng ếch mềm, nằm dưới nước.
> dựa trên ô Amphibians (`fact`: ếch đẻ trứng mềm như thạch dưới nước) và ô Baby frogs (nòng nọc là ếch con); trứng gà bé đã gặp ở ô Eggs bài ba, cá chép ở ô Fish.
> SK-081 (29/11 tối, nháp AI): câu mới thay câu `order_sequence` cũ (trứng ếch → nòng nọc → ếch), vì bảng Chơi nay là đúng vòng đó. Vai câu q4 (áp dụng) và DOK 2 giữ: bé so hai loại trứng, trứng ếch mềm như thạch, nằm dưới nước (`fact` ô "Amphibians") với trứng gà vỏ cứng trong ổ rơm (bài ba), rồi chọn cái sẽ thành ếch. Ô mốc của bảng Chơi là trứng ếch, nên đáp án không là ảnh mới; lựa chọn sai trứng gà bé đã gặp ở bài ba (ô Học "Eggs"), cá chép ở ô Học "Fish" hôm nay.
> Khoá `q4_eggs` giữ (hình gốc; *Lớn lên* bài 4 trỏ `q4_eggs` ở bài này).

#### option q4_eggs
correct: true
label.en: frog eggs
label.vi: trứng ếch
image.brief: [ảnh] Cận cảnh một đám trứng ếch trong suốt nổi trên mặt nước nông, chụp chéo từ trên xuống, đủ gần để thấy rõ từng chấm đen tròn nằm trong một hạt thạch trong; không có nòng nọc, không có con vật, không có tay người, không có chữ. Từ khoá tìm ảnh (EN): frog spawn eggs water
image.alt.en: Many tiny black dots inside clear jelly
image.alt.vi: Nhiều chấm đen nhỏ nằm trong lớp thạch trong
> Rà chữ tester 12/11 (n6): thẻ trứng cắt cận để thấy chấm trong hạt thạch. Từ 29/11 tối là lựa chọn (thẻ 5:2) và ô mốc bảng Chơi (vuông).

#### option q4_hen_eggs
correct: false
feedback.en: Hen eggs have hard shells. Chicks come out of eggs.
feedback.vi: Trứng gà có vỏ cứng. Gà con chui ra từ trứng.
label.en: hen eggs
label.vi: trứng gà
image.brief: Dùng lại hình `explore_eggs` ở bài `goi-ten-va-nhom-dong-vat/chim-va-bo-sat`. Từ khoá tìm ảnh (EN): hen eggs straw nest
image.alt.en: Eggs in a nest of straw
image.alt.vi: Trứng trong ổ rơm

#### option q4_carp
correct: false
feedback.en: This carp is a grown fish.
feedback.vi: Con cá chép này là cá đã lớn.
label.en: carp
label.vi: cá chép
image.brief: Dùng lại hình `explore_fish`. Từ khoá tìm ảnh (EN): common carp swimming underwater side view
image.alt.en: A carp swimming
image.alt.vi: Con cá chép đang bơi
> `alt` ba lựa chọn tả đồng đều (vật, chỗ), không chữ "frog" ở hai lựa chọn sai. [CẦN KIỂM] Trứng gà có vỏ cứng; trứng ếch không có vỏ cứng, có lớp màng như thạch.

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
hint.en: Remember the Amphibians picture.
hint.vi: Em nhớ hình Lưỡng cư nhé.
explanation_correct.en: Yes! A toad lives like a frog.
explanation_correct.vi: Đúng rồi! Con cóc sống giống con ếch.
explanation_wrong.en: The answer is the toad. It lives like a frog.
explanation_wrong.vi: Đáp án là con cóc. Con cóc sống giống con ếch.
> dựa trên ô Amphibians (lưỡng cư sống dưới nước và trên cạn; ảnh ếch). Thằn lằn bé đã gặp ở ô Reptiles bài ba, cá vàng ở bài một. SK-161 (S): bỏ ý "không có vảy" ở hint và giải thích vì ý đó chỉ có ở ví dụ ô Amphibians (app không đọc khi ô có `fact`), bé chưa nghe (K10).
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
image.brief: [ảnh] Một con cóc nhà da sần màu nâu ngồi trên nền đất ẩm, nhìn ngang, thấy cả con; không có tay người, không có chữ. Từ khoá tìm ảnh (EN): Asian common toad Duttaphrynus melanostictus ground
image.alt.en: A toad on the ground
image.alt.vi: Con cóc trên mặt đất
> Hình gốc từ 29/11 tối (trước là thẻ Chơi `tray_toad`, bỏ cùng giỏ; ảnh đã chọn, không tìm lại). *Gọi tên và nhóm động vật* bài 5 trỏ `q5_toad` ở bài này.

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
hint.en: Remember how fish breathe.
hint.vi: Em nhớ cá thở bằng gì nhé.
explanation_correct.en: A dolphin breathes air, not water.
explanation_correct.vi: Cá heo thở bằng không khí, không thở dưới nước.
explanation_wrong.en: This is false. A dolphin breathes air.
explanation_wrong.vi: Câu này sai. Cá heo thở bằng không khí.
> SK-164 vòng 2 (P, 11/12): giải thích dùng dấu hiệu "thở không khí" (cùng `fact` ô Fish và câu chính ô Gills), thay "bú sữa" (dấu hiệu chỉ ở bài `dong-vat-co-vu`). `feedback_true` giữ. K3 (nhận, SK-164): tên "dolphin" ở `fact` ô Fish đứng trên ảnh cá chép, nhưng cá heo có hình ngay ở q6 (ảnh cá heo nhảy khỏi mặt biển) và ở thẻ Chơi bài hai; q6 là chỗ bé gặp tên cùng hình. version giữ 1 (SK-164): chỉ đổi lời giải thích, cùng điều hỏi, đáp án Sai.
> dựa trên ô Fish (`fact` "A dolphin comes up to breathe air.") và ô Gills (câu chính "Fish breathe in water with gills."); ôn thêm ô Big and small, Milk của bài dong-vat-co-vu (cá heo con bú sữa).
> version giữ 1 (SK-164): chỉ đổi lời hint, chỗ dựa ở ô Học; cùng điều hỏi, đáp án Sai.
feedback_true.en: A dolphin breathes air and drinks milk.
feedback_true.vi: Cá heo thở bằng không khí và bú sữa mẹ.
> Câu misconception (`water_animals_are_fish`), bằng hình: cá heo sống dưới biển, có vây, tên tiếng Việt có chữ "cá". Bé còn nghĩ "sống dưới nước là cá" sẽ chạm ngón cái lên.
> DOK 2: áp đặc điểm của nhóm (bài hai) vào một con vật trông giống cá. Bé đã đặt cá heo vào phần Chơi bài hai (giỏ "Dưới nước" tới 01/12; từ SK-114 là trục nhỏ tới to, cá heo nằm giữa mèo và voi, cùng hàng các con có vú). Từ SK-071 đợt 4, Chơi bài này không còn món bẫy cá heo. Câu w3 vừa nhắc "con non bú sữa".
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
image.brief: Dùng lại hình `arrange_frog`. Từ khoá tìm ảnh (EN): frog calling vocal sac pond edge
image.alt.en: A frog calling on dry leaves
image.alt.vi: Con ếch kêu trên lá khô
> 28/11: `alt` sửa theo ảnh thật (ếch trên lá khô, không thấy nước), cùng chữ với thẻ q4_frog.
> SK-077 phần C (đợt 4): dùng ảnh ếch mới của thẻ q4 (ảnh ếch nhìn thẳng đã dùng quá ba chỗ). Từ 29/11 tối hình gốc là thẻ Chơi `arrange_frog`.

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
image.brief: Dùng lại hình `arrange_legs`. Từ khoá tìm ảnh (EN): tadpole with hind legs underwater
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
image.brief: Dùng lại hình `arrange_frog`. Từ khoá tìm ảnh (EN): frog calling vocal sac pond edge
image.alt.en: A frog calling on dry leaves
image.alt.vi: Con ếch kêu trên lá khô
> 28/11: `alt` sửa theo ảnh thật (ếch trên lá khô, không thấy nước), cùng chữ với thẻ q4_frog. Từ 29/11 tối hình gốc là thẻ Chơi `arrange_frog`.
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
- **Chơi `arrange_board` `cycle` (SK-081, 29/11 tối), không ảnh mới:** bốn thẻ crop vuông 1:1 (khung `arrange_card`), con vật hay đám trứng giữa khung: `arrange_eggs` (ô mốc, cùng ảnh `q4_eggs`, cắt cận thấy chấm đen trong hạt thạch), `arrange_tadpole` (ảnh đàn nòng nọc `explore_tadpoles`, cắt cận một hai con thấy đầu tròn và đuôi, để khác thẻ trứng), `arrange_legs` (ảnh nòng nọc mọc chân, trước là mục `q4.q4_tadpole`), `arrange_frog` (ảnh ếch đang kêu, trước là mục `q4.q4_frog`). Designer: chuyển mục `q4.q4_tadpole` → `arrange.arrange_legs`, `q4.q4_frog` → `arrange.arrange_frog` (cùng ảnh, thêm crop vuông); `tray.tray_perch` → `q1.q1_perch`, `tray.tray_toad` → `q5.q5_toad` (cùng ảnh, giữ crop 5:2); bỏ `tray.tray_fish`, `tray.tray_amph`, `tray.tray_frog`, `tray.tray_goldfish`; thêm `arrange.arrange_eggs`, `arrange.arrange_tadpole` (crop vuông), `q4.q4_hen_eggs`, `q4.q4_carp` (crop 5:2, dùng lại ảnh có sẵn).
- *(Lịch sử)* Màn giỏ SK-071 đợt 4 (27/11 tới 29/11): giỏ "Fish" (cá chép; thẻ cá rô đồng, cá vàng), giỏ "Amphibian" (đàn nòng nọc; thẻ ếch, cóc). Bỏ 29/11 tối.
- **An toàn:** cá còn sống, không cá chết, không cá trên thớt; không bàn tay bắt ếch, cầm cóc.
- **Màu:** Học: cá `cham`, mang `gi_dong`, lưỡng cư `vang_hoe`, ếch con `do_son`. Giỏ: cá `cham`, lưỡng cư `vang_hoe`.
- **Số chỗ dùng mỗi ảnh trong bài** (dự kiến, 29/11 tối sau khi đổi Chơi; chốt sau `images check`):

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ | Hiện trong lượt |
  | --- | --- | --- | --- |
  | `khung-long/q4_frog` ếch nhìn thẳng | ô Học "Amphibians", q1_frog | 2 | 1 |
  | `explore_fish` cá chép | ô Học, q4_carp, từ `fish` | 3 | 1 |
  | `explore_tadpoles` đàn nòng nọc | ô Học, thẻ `arrange_tadpole`, q3_tadpole | 3 | 2 (Chơi, q3) |
  | `tray_goldfish` cá vàng | q2, q5_goldfish | 2 | 2 |
  | `arrange_frog` ếch đang kêu | thẻ Chơi, từ `amphibian`, thẻ thưởng | 3 | 1 |
  | `arrange_legs` nòng nọc có chân | thẻ Chơi, từ `tadpole` | 2 | 1 |
  | `q4_eggs` trứng ếch | ô mốc Chơi, q4_eggs | 2 | 2 |
  | `q1_perch` cá rô đồng | q1_perch | 1 | 1 |
  | `q5_toad` cóc | q5_toad | 1 | 1 |
  | `q2_gills` mang cá | ô Học, từ `gills` | 2 | 0 |
  | `q1` ao làng | q1 (bị ẩn), q4 (bị ẩn) | 2 | 0 |
  | các ảnh còn lại (mèo, gà mái, chim sẻ, nghé, vịt, gà con, mèo con, trứng gà, thằn lằn, cá heo, sân nhà, góc vườn) | một chỗ mỗi ảnh | 1 | ≤ 1 |

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm), `word_list` (fish, amphibian, gills).
  - Chơi (SK-081, 29/11 tối): `arrange_board` (`arrange`), `layout: cycle`, bốn ô, `fixed: arrange_s1` (trứng ếch), ba thẻ bé đặt, không nhãn mũi tên; Explorer `one_slot_at_a_time`; `thinking_tool: feedback_loop` ở frontmatter. Block mới, `id` để trống: chạy `ids`.
  - Khởi động: `single_choice` (w1, hai lựa chọn, ôn bài ba), `true_false` (w2 Sai, ôn bài ba; w3 Đúng, ôn bài hai).
  - Quiz: `single_choice` (q1, q3, q4, q5), `true_false` (q2 Đúng, q6 Sai). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`water_animals_are_fish`).
- **Vị trí đáp án đúng:** hết hiệu lực 15/11 (SK-047, app xáo lựa chọn).
- **Màn Chơi, ví dụ để kiểm (từng ô một):** ô Trứng ếch hiện sẵn có ghim; ô hai sáng; chạm Con ếch → nảy về, đọc "Look! Four legs, and no tail."; chạm Nòng nọc mọc chân → nảy về (lần hai) → thẻ Nòng nọc sáng; chạm thẻ đó → vào ô hai, ô ba sáng; chạm Nòng nọc mọc chân, rồi Con ếch → đọc `done`, mũi tên sang Quiz. Không nút Xong. Reduce Motion: không nảy.
- *(Lịch sử)* Chơi 27/11 tới 29/11: `sort_into_groups` hai giỏ (`tray_fish`, `tray_amph`), bốn thẻ. Câu q4 cũ `order_sequence` trứng ếch, nòng nọc, ếch.
- **Từ EN có thể ngoài Starters/Movers:** amphibian, gills, fins, tadpole, toad, perch, carp, dolphin.
