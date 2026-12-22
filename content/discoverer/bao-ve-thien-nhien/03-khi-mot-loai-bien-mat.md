---
id: 70f96e29-4639-4ed8-9d46-ba79b114461d
topic: bao-ve-thien-nhien
slug: khi-mot-loai-bien-mat
order: 3
stage: core
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
thinking_tool: causal_chain
---

## Tiêu đề
en: When a species disappears
vi: Khi một loài biến mất
> Khớp từng chữ danh mục (`content/syllabus.json`, key `living-things-and-the-environment`, bài 3).

## Mục tiêu
en: I can tell what changes when one species disappears.
vi: Em nói được điều gì thay đổi khi một loài biến mất.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-098, ngày 03/12/2026. Mọi dòng `id:` để trống.
> Lesson Oak *changes-in-food-chains-non-statutory*, *dangers-to-food-chains-non-statutory* (chỉ lấy mục tiêu). Ví dụ chính là rái cá biển, nhím biển và rừng tảo bẹ (bờ Thái Bình Dương); ví dụ gần bé là rắn và chuột ở ruộng lúa (câu q4), ong và hoa (câu q3).
> Giọng: không nói "chết hết", "tuyệt chủng" ở chữ bé nghe; nói "biến mất", "không còn". Ô cuối là chuyện rái cá quay về, rừng tảo bẹ mọc lại (hy vọng). Không kể chuyện săn rái cá lấy lông.

## Ý chính
1.en: All sea otters are one kind of animal.
1.vi: Mọi con rái cá biển là cùng một kiểu con vật.
2.en: In a food web, losing one species changes many others.
2.vi: Trong lưới thức ăn, mất một loài làm nhiều loài khác thay đổi.
3.en: When a species returns, others can recover too.
3.vi: Khi một loài quay về, các loài khác cũng có thể hồi phục.
> Từ ví dụ quen (rái cá biển) tới tên "loài", rồi tới chuyện mất một loài, rồi tới chuyện loài quay về. Tám; mười; tám từ. SK-160 vòng 2: ý 1 chỉ tả, tên "species" chuyển xuống ví dụ 1 ô One kind (K1); đã đổi nguyên câu ở ô One kind. Chạy lại `--key-points` (ý 3 gap 2 ở HEAD).
> [CẦN KIỂM] Rái cá biển ăn nhím biển; nơi mất rái cá, nhím biển tăng và gặm trụi rừng tảo bẹ; nơi rái cá quay lại, tảo bẹ mọc lại. Nguồn (chưa mở): Estes và Palmisano 1974, "Sea otters: their role in structuring nearshore communities", Science; U.S. Geological Survey, "Sea otters and kelp forests"; Monterey Bay Aquarium, "Sea otters and kelp".
> K1–K16 (SK-160, 10/12): bậc **viết lại chữ** (không đổi thứ tự, không thêm bớt ô; trước trượt K5 chưa có câu trục; K8 ô đầu "A species is…" và q1 "What is a species?" chép định nghĩa (K12); K10 q4 rắn, chuột và đại bàng chưa có ở ô, q3 lựa chọn "The Moon gets brighter" vô lý lấp chỗ (K11); K16 "thickest", "whole") → sau 0/16 (tự soát, chưa chạy máy). K14 dự kiến **3** (species, sea urchin, kelp; `kelp` thành từ mới ở bài này vì bài 1 không còn dùng; không thêm từ nào nữa). Tự soát K3, K5, K8, K10, K13 đạt. Câu chính ≤ 10 từ; ví dụ ≤ 8; ≤ 3 ví dụ mỗi ô. Ví dụ: rái cá biển, nhím biển, tảo bẹ (Bắc Mỹ bờ Thái Bình Dương, New Zealand), sư tử (châu Phi), lúa (châu Á), diệc (chung), ong và hoa (chung), rắn và chuột (ruộng lúa, châu Á, đứng cạnh ví dụ khác).

## Khởi động

> Hai câu, DOK một, hai format. Bài này là bài thứ chín mươi tư của Discoverer.
> - w1 ôn bài 2 (hôm trước): con mồi của linh miêu.
> - w2 ôn *Ong bướm giúp hoa* (hai mươi mốt bài trước, mốc "khoảng một tháng"): ong mang phấn hoa. Mở đường cho câu q3 (ong biến mất).

### w1
id: 0c49aad5-e7fa-425d-8789-21bd21098f7c
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: bao-ve-thien-nhien/san-moi-va-can-bang-tu-nhien
prompt.en: Which animal is prey for the lynx?
prompt.vi: Con nào là con mồi của linh miêu?
image.brief: Dùng lại hình `explore_hunt` ở bài `bao-ve-thien-nhien/san-moi-va-can-bang-tu-nhien`. Từ khoá tìm ảnh (EN): Canada lynx walking in snow
image.alt.en: A lynx walking on snow with big, furry feet
image.alt.vi: Con linh miêu bước trên tuyết, bàn chân to nhiều lông
hint.en: Remember the loop in the snowy forest.
hint.vi: Em nhớ vòng ở khu rừng tuyết.
explanation_correct.en: Yes! Lynx hunt snowshoe hares.
explanation_correct.vi: Đúng rồi! Linh miêu săn thỏ tuyết.
explanation_wrong.en: The snowshoe hare. It is the lynx's prey.
explanation_wrong.vi: Đáp án là thỏ tuyết. Thỏ tuyết là con mồi của linh miêu.
> Ba ảnh mượn từ ô Học bài 2, `alt` chép đúng chỗ gốc. Hình câu hỏi app ẩn.

#### option w1_hare
correct: true
label.en: a snowshoe hare
label.vi: thỏ tuyết
image.brief: Dùng lại hình `explore_numbers` ở bài `bao-ve-thien-nhien/san-moi-va-can-bang-tu-nhien`. Từ khoá tìm ảnh (EN): snowshoe hare white winter coat
image.alt.en: A white snowshoe hare sitting in the snow
image.alt.vi: Con thỏ tuyết lông trắng ngồi trên tuyết

#### option w1_wolf
correct: false
feedback.en: A wolf is a predator, like the lynx.
feedback.vi: Sói là con săn mồi, giống linh miêu.
label.en: a grey wolf
label.vi: sói xám
image.brief: Dùng lại hình `explore_balance` ở bài `bao-ve-thien-nhien/san-moi-va-can-bang-tu-nhien`. Từ khoá tìm ảnh (EN): grey wolf walking snow Yellowstone NPS
image.alt.en: A grey wolf walking through the snow
image.alt.vi: Con sói xám đi trên tuyết

#### option w1_ladybird
correct: false
feedback.en: A ladybird hunts aphids. It is far too small.
feedback.vi: Bọ rùa săn rệp. Nó quá nhỏ.
label.en: a ladybird
label.vi: bọ rùa
image.brief: Dùng lại hình `explore_small` ở bài `bao-ve-thien-nhien/san-moi-va-can-bang-tu-nhien`. Từ khoá tìm ảnh (EN): ladybird eating aphids stem macro
image.alt.en: A ladybird eating tiny green aphids on a stem
image.alt.vi: Con bọ rùa ăn những con rệp xanh nhỏ trên thân cây

### w2
id: 9cdc98ad-9dac-4ce1-9112-5211bc206c60
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-song-the-nao/ong-buom-giup-hoa
prompt.en: Bees carry pollen from flower to flower.
prompt.vi: Ong mang phấn hoa từ hoa này sang hoa khác.
image.brief: Dùng lại hình `explore_recall` ở bài `cay-song-the-nao/ong-buom-giup-hoa`. Từ khoá tìm ảnh (EN): honeybee pollen basket legs macro flower
image.alt.en: A honeybee with balls of yellow pollen on its legs
image.alt.vi: Ong mật có những viên phấn vàng trên chân
answer: true
hint.en: Look at the yellow balls on its legs.
hint.vi: Em nhìn những viên vàng trên chân ong.
explanation_correct.en: Yes! Then plants can make fruit and seeds.
explanation_correct.vi: Đúng rồi! Nhờ vậy cây ra được quả và hạt.
explanation_wrong.en: It is true. Pollen sticks to bees as they visit.
explanation_wrong.vi: Câu này đúng. Phấn hoa dính vào ong khi ong ghé hoa.
feedback_false.en: What sticks to a bee's legs at each flower?
feedback_false.vi: Ở mỗi bông hoa, cái gì dính vào chân ong?

## Học

> Câu hỏi trục: What happens when one species disappears? · Điều gì xảy ra khi một loài biến mất?

> Có mạch kể rái cá biển: ăn nhím biển, nhím biển ăn tảo bẹ, mất rái cá thì tảo bẹ mất, rái cá quay về thì tảo bẹ mọc lại. Ô cuối (Coming back) kết bằng hồi phục. Câu hỏi dẫn ở ví dụ ba ô Kelp forest ("who eats the urchins?"). Bốn ô: loài là gì (ý một), rừng tảo bẹ và ai ăn ai (chuỗi ba bậc), mất một loài (ý hai), loài quay về (ý ba).
> Ghép ý chính với ô: ý một ghép ô One kind; ý hai ghép ô One goes missing; ý ba ghép ô Coming back (đều nguyên câu). Ba ô đều có "species"; mỗi ý vẫn chung nhiều từ nhất với ô của mình. Nhờ dev chạy `validate --key-points`.

### explore
id: 7718233e-9d21-45a6-a91e-dcc64c06a748
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_species
label.en: One kind
label.vi: Một loài
color: do_son
sentence.en: All sea otters are one kind of animal.
sentence.vi: Mọi con rái cá biển là cùng một kiểu con vật.
fact.en: Sea otters only have babies with other sea otters.
fact.vi: Rái cá biển chỉ có con với những con rái cá biển khác.
> version giữ (SK-168): fact đổi (D2) cho khớp ý ô "một loài là cùng một kiểu con vật"; fact cũ nói bộ lông, lệch ý ô.
> [CẦN KIỂM] SK-168 (D2): một loài là nhóm sinh vật giống nhau và sinh sản được với nhau, nên rái cá biển chỉ sinh con với rái cá biển; "have babies" nói nhẹ cho trẻ 7–9 tuổi. Nguồn (chưa mở): Encyclopaedia Britannica, "Species"; National Geographic Education, "Species". Ghi chú cũ về bộ lông dày không còn dùng. SK-160 (K16, ghi chú cũ): bỏ "thickest… of any animal", nói "very thick". Rái cá biển có mật độ lông cao nhất trong giới động vật (không có lớp mỡ dày như hải cẩu). Nguồn (chưa mở): Monterey Bay Aquarium, "Sea otter"; U.S. Fish and Wildlife Service, "Southern sea otter".
image.brief: [ảnh] Một con rái cá biển nằm ngửa nổi trên mặt nước xanh, hai chân trước khép trên ngực, chụp ngang mặt nước; không người, không thuyền, không thẻ đánh dấu, không chữ. Lựa chọn `q1_kind` và từ `species` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): sea otter floating on back
image.alt.en: A sea otter floating on its back
image.alt.vi: Con rái cá biển nằm ngửa nổi trên mặt nước
examples.1.en: that kind is a species
examples.1.vi: kiểu đó là một loài
examples.2.en: a lion is another species
examples.2.vi: sư tử là một loài khác
examples.3.en: rice is a plant species
examples.3.vi: lúa là một loài cây

#### group explore_kelp
label.en: Kelp forest
label.vi: Rừng tảo bẹ
color: cham
sentence.en: Sea otters eat sea urchins. Urchins eat kelp.
sentence.vi: Rái cá biển ăn nhím biển. Nhím biển ăn tảo bẹ.
fact.en: Kelp forests are homes for many fish and seals.
fact.vi: Rừng tảo bẹ là nhà của nhiều loài cá và hải cẩu.
> [CẦN KIỂM] Rừng tảo bẹ là nơi sống, nơi kiếm ăn của cá, hải cẩu, sư tử biển. Nguồn (chưa mở): NOAA Ocean Service, "What is a kelp forest?", https://oceanservice.noaa.gov/facts/kelp.html; Channel Islands National Marine Sanctuary, "Kelp forests".
image.brief: [ảnh] Vài con nhím biển tím bám trên đá đáy biển, xung quanh là thân tảo bẹ vàng nâu, chụp dưới nước (NOAA hay CC BY); không thợ lặn, không tay, không chữ. Khác ảnh rừng tảo bẹ `explore_producers` của bài 1. Hình câu q1 (app ẩn) và từ `kelp` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): purple sea urchins kelp rocky reef
image.alt.en: Purple sea urchins on rocks among kelp
image.alt.vi: Những con nhím biển tím trên đá giữa tảo bẹ
examples.1.en: kelp makes food from sunlight
examples.1.vi: tảo bẹ làm ra thức ăn từ ánh nắng
examples.2.en: urchins nibble the kelp
examples.2.vi: nhím biển gặm tảo bẹ
examples.3.en: who eats the urchins? sea otters
examples.3.vi: ai ăn nhím biển? rái cá biển

#### group explore_gone
label.en: One goes missing
label.vi: Khi một loài mất đi
color: vang_hoe
sentence.en: In a food web, losing one species changes many others.
sentence.vi: Trong lưới thức ăn, mất một loài làm nhiều loài khác thay đổi.
fact.en: Hungry urchins can chew kelp off at its base.
fact.vi: Nhím biển đói có thể gặm đứt tảo bẹ ngay sát gốc.
> [CẦN KIỂM] Nhím biển gặm phần bám đáy của tảo bẹ, làm cả cây tảo trôi đi. Nguồn (chưa mở): NOAA Fisheries, "Urchin barrens"; Monterey Bay Aquarium Research Institute, "Sea urchins and kelp".
image.brief: [ảnh] Một vùng đáy biển đá trơ phủ đầy nhím biển, gần như không còn tảo bẹ ("urchin barren"), chụp dưới nước (NOAA hay CC BY); không thợ lặn, không tay, không rác, không chữ. Ảnh đã chọn: vùng nhím kina ở New Zealand, nhím màu sẫm, không tím, nên alt không nói màu. Thẻ từ `q2_disappear` và từ `disappear` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): urchin barren sea urchins bare rock
image.alt.en: Many sea urchins on bare rock, no kelp left
image.alt.vi: Rất nhiều nhím biển trên đá trơ, không còn tảo bẹ
examples.1.en: no otters, so more urchins
examples.1.vi: không còn rái cá, nên nhím biển nhiều lên
examples.2.en: more urchins, so less kelp
examples.2.vi: nhím biển nhiều lên, nên tảo bẹ ít đi
examples.3.en: less kelp, so fewer fish
examples.3.vi: tảo bẹ ít đi, nên cá ít đi

#### group explore_return
label.en: Coming back
label.vi: Quay trở lại
color: gi_dong
sentence.en: When a species returns, others can recover too.
sentence.vi: Khi một loài quay về, các loài khác cũng có thể hồi phục.
fact.en: Where sea otters came back, kelp forests grew again.
fact.vi: Ở những nơi rái cá biển quay về, rừng tảo bẹ đã mọc lại.
> [CẦN KIỂM] Rái cá biển được bảo vệ từ năm 1911 và quay lại nhiều vùng ven biển (A-lát-xca, British Columbia); rừng tảo bẹ phục hồi ở đó. Nguồn (chưa mở): U.S. Geological Survey, "Sea otter recovery"; Watson và Estes 2011, "Stability, resilience, and phase shifts in rocky subtidal communities along the west coast of Vancouver Island", Ecological Monographs.
image.brief: [ảnh] Một con rái cá biển mẹ nằm ngửa trên mặt nước, rái cá con nằm trên bụng mẹ, có tảo bẹ nổi quanh, chụp ngang mặt nước (USFWS, NPS phạm vi công cộng hay CC BY); không người, không thuyền, không chữ. Hình câu q2 (app ẩn) và hình câu q6 dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): sea otter mother pup kelp
image.alt.en: A mother sea otter with her pup in the kelp
image.alt.vi: Rái cá biển mẹ ôm con giữa đám tảo bẹ
examples.1.en: otters swim back to the coast
examples.1.vi: rái cá bơi về lại bờ biển
examples.2.en: they eat the urchins
examples.2.vi: chúng ăn nhím biển
examples.3.en: kelp and fish come back
examples.3.vi: tảo bẹ và cá trở lại

### new_words
id: 6599c892-0c23-4b33-9370-05365c176e5f
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: species, disappear, kelp

## Chơi

> Ráp chuỗi `arrange_board` `row` (`causal_chain`), bậc 2: năm ô, ô một là ô mốc "No sea otters", bốn thẻ bé đặt, **không nhãn mũi tên**. Chuỗi: Không còn rái cá → Nhím biển nhiều lên → Nhím biển ăn tảo bẹ → Tảo bẹ biến mất → Cá mất nơi ở.
> Năm thẻ giấy cắt vuông 1:1 cùng cảnh rừng tảo bẹ nhìn ngang (mặt biển ở trên, đáy đá ở dưới), chỉ khác số nhím biển, độ dày tảo bẹ và số cá. Không cảnh rái cá chết, không người.
> Kiểm trùng Quiz: câu q4 là `single_choice` (rắn và chuột ở ruộng lúa), không xếp chuỗi.

### arrange
id: 5e17d04d-6cbb-41c0-abd8-0fe1af522c2c
type: arrange_board
version: 1
layout: row
prompt.en: The otters are gone. What happens next?
prompt.vi: Rái cá biển đã biến mất. Chuyện gì xảy ra tiếp?
fixed: arrange_s1
messages.start.en: The first card is set. Follow what happens.
messages.start.vi: Thẻ đầu đã đặt sẵn. Em lần theo chuyện xảy ra nhé.
messages.done.en: Great! One species changes many. Its return helps them recover.
messages.done.vi: Tuyệt! Một loài làm nhiều loài đổi. Khi nó về, các loài khác hồi phục.
> `prompt` ba và bốn từ; `start` năm và ba từ; `done` năm và sáu từ (SK-160: bỏ "whole", kết bằng hồi phục, cùng nghĩa, giữ `version`). Chữ mới, **cần clip**.

#### slot arrange_s1
answer: arrange_gone

#### slot arrange_s2
answer: arrange_urchins

#### slot arrange_s3
answer: arrange_eat

#### slot arrange_s4
answer: arrange_bare

#### slot arrange_s5
answer: arrange_fish

#### card arrange_bare
label.en: The kelp is gone
label.vi: Tảo bẹ biến mất
feedback.en: The kelp was eaten. What is left on the rocks?
feedback.vi: Tảo bẹ đã bị ăn. Trên đá còn lại gì?
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ vuông 1:1, cùng cảnh: đáy đá trơ phủ đầy nhím biển tím, chỉ còn vài gốc tảo bẹ ngắn; vài con cá nhỏ còn bơi. Không chữ, không mũi tên, không số.
image.alt.en: Bare rocks covered in urchins, almost no kelp
image.alt.vi: Đá trơ phủ đầy nhím biển, gần như hết tảo bẹ

#### card arrange_gone
label.en: No sea otters
label.vi: Không còn rái cá
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ vuông 1:1: rừng tảo bẹ vàng nâu dày, mặt biển phía trên trống trơn (không rái cá); dưới đáy có vài con nhím biển tím; nhiều cá nhỏ bơi giữa tảo. Không chữ, không mũi tên, không số.
image.alt.en: A thick kelp forest with no otters above
image.alt.vi: Rừng tảo bẹ dày, phía trên không còn rái cá
> Thẻ ô mốc, không cần `feedback`.

#### card arrange_fish
label.en: Fish lose their home
label.vi: Cá mất nơi ở
feedback.en: Kelp was home for fish. Where can they hide now?
feedback.vi: Tảo bẹ là nhà của cá. Giờ cá trốn ở đâu?
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ vuông 1:1, cùng cảnh: đáy đá trơ, nhím biển, không còn tảo bẹ; hai con cá nhỏ bơi ra xa ở mép khung. Không chữ, không mũi tên, không số.
image.alt.en: Two fish swimming away from the bare rocks
image.alt.vi: Hai con cá bơi ra xa khỏi đáy đá trơ

#### card arrange_urchins
label.en: More sea urchins
label.vi: Nhím biển nhiều lên
feedback.en: No otters eat them now. What happens to their numbers?
feedback.vi: Giờ không còn rái cá ăn chúng. Số nhím biển sẽ ra sao?
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ vuông 1:1, cùng cảnh: tảo bẹ còn dày; đáy đá có rất nhiều nhím biển tím. Không chữ, không mũi tên, không số. Từ `sea_urchin` dùng lại (hai chỗ).
image.alt.en: Many purple urchins under a thick kelp forest
image.alt.vi: Rất nhiều nhím biển tím dưới rừng tảo bẹ dày

#### card arrange_eat
label.en: Urchins eat the kelp
label.vi: Nhím biển ăn tảo bẹ
feedback.en: So many urchins are hungry. What do they eat?
feedback.vi: Rất nhiều nhím biển đang đói. Chúng ăn gì?
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ vuông 1:1, cùng cảnh: nhím biển bò lên gốc tảo bẹ; tảo bẹ thưa đi, vài dải đứt trôi lơ lửng. Không chữ, không mũi tên, không số.
image.alt.en: Urchins climbing the kelp, which is getting thin
image.alt.vi: Nhím biển bò lên tảo bẹ, tảo thưa dần
> `feedback` mọi thẻ tối đa mười từ, không gọi tên ô. Thẻ xếp lẫn trong kho.

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Năm format: `single_choice` (q1, q4), `fill_blank_bank` (q2), `multi_choice` (q3, **ba** đáp án đúng), `true_false` (q5 Đúng, q6 Sai lời Na). Dãy q1 tới q4 SC·FB·MC·SC khác bài 2 (FB·SC·MC·OS) và bài 4 (FB·SC·MC·OS).
> Ảnh hiện trong lượt không lặp: w1 ba ảnh bài 2; w2 `explore_recall` (*Ong bướm giúp hoa*); q1 ba ảnh; q2 ba thẻ; q3 bốn ảnh; q4 ba ảnh; q5 `explore_producers` (bài 1); q6 `explore_return`.

### q1
id: 7cd9c408-df9e-4645-be28-57e12982710b
format: single_choice
version: 2
> `version` 1 → 2 (SK-160 vòng 1): trước hỏi "What is a species?" và đáp án chép nguyên định nghĩa (K12); nay hỏi chọn ví dụ là một loài, đổi lựa chọn.
dok: 1
prompt.en: Which of these is one species?
prompt.vi: Cái nào là một loài?
image.brief: Dùng lại hình `explore_kelp`. Từ khoá tìm ảnh (EN): purple sea urchins kelp rocky reef
image.alt.en: Purple sea urchins on rocks among kelp
image.alt.vi: Những con nhím biển tím trên đá giữa tảo bẹ
hint.en: Think of all the lions in the world.
hint.vi: Em nghĩ tới tất cả sư tử trên thế giới.
explanation_correct.en: Yes! All sea otters are one kind, so one species.
explanation_correct.vi: Đúng rồi! Mọi con rái cá biển là cùng một kiểu, nên là một loài.
explanation_wrong.en: The answer is all the sea otters. They are one kind.
explanation_wrong.vi: Đáp án là tất cả rái cá biển. Chúng là cùng một kiểu.
> DOK 1: nhớ ý chính một. Hình câu hỏi app ẩn.
> dựa trên ô One kind (mọi con rái cá biển là một kiểu con vật, kiểu đó là một loài).

#### option q1_kind
correct: true
label.en: all the sea otters
label.vi: tất cả rái cá biển
image.brief: Dùng lại hình `explore_species`. Từ khoá tìm ảnh (EN): sea otter floating on back
image.alt.en: A sea otter floating on its back
image.alt.vi: Con rái cá biển nằm ngửa nổi trên mặt nước

#### option q1_home
correct: false
feedback.en: A home is a place, not a kind of animal.
feedback.vi: Nơi ở là một chỗ, không phải một kiểu con vật.
label.en: a home for animals
label.vi: nơi ở của con vật
image.brief: Dùng lại hình `explore_sponge` ở bài `song-ho-va-vong-tuan-hoan-nuoc/ho-dam-va-vung-ngap-nuoc`. Từ khoá tìm ảnh (EN): wetland marsh shallow water grass Everglades NPS
image.alt.en: Tall grass in shallow water with a thin channel
image.alt.vi: Cỏ cao mọc trong nước nông, có lạch nước nhỏ

#### option q1_rock
correct: false
feedback.en: A stone is not alive. A species is alive.
feedback.vi: Hòn đá không phải vật sống. Một loài thì là vật sống.
label.en: a smooth stone
label.vi: một hòn đá nhẵn
image.brief: Dùng lại hình `w1_stone` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): smooth pebble stone sand
image.alt.en: A smooth stone
image.alt.vi: Hòn đá cuội

### q2
id: 47631006-57b1-43f8-bf3f-691b1973d9f1
format: fill_blank_bank
version: 2
> `version` 1 → 2 (SK-168 D5, K11): thẻ sai `q2_grow` "grow" và `q2_swim` "swim" (lấp chỗ, "swim" chưa dạy ở bài này) đổi thành `q2_recover` (ô Coming back) và `q2_hunt` (từ bài 2). Cả hai đều là động từ như đáp án; thẻ đúng `q2_disappear` không đổi.
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `explore_return`. Từ khoá tìm ảnh (EN): sea otter mother pup kelp
image.alt.en: A mother sea otter with her pup in the kelp
image.alt.vi: Rái cá biển mẹ ôm con giữa đám tảo bẹ
sentence.en: A species can {1} if none are left.
sentence.vi: Một loài có thể {1} nếu không còn con nào.
answers: q2_disappear
hint.en: Think of the kelp forest with no otters.
hint.vi: Em nghĩ tới rừng tảo bẹ không còn rái cá.
explanation_correct.en: Yes! With none left in a place, it disappears there.
explanation_correct.vi: Đúng rồi! Khi không còn con nào ở một nơi, loài đó biến mất ở nơi ấy.
explanation_wrong.en: The answer is disappear. No more are left.
explanation_wrong.vi: Đáp án là biến mất. Không còn con nào nữa.
> Câu Từ mới (SK-047): ô trống là từ core `disappear`. Ba thẻ cùng là động từ. Hình câu hỏi app ẩn.
> dựa trên ô One goes missing (mất một loài, không còn rái cá).

#### bank q2_disappear
label.en: disappear
label.vi: biến mất
image.brief: Dùng lại hình `explore_gone`. Từ khoá tìm ảnh (EN): urchin barren sea urchins bare rock
image.alt.en: Many sea urchins on bare rock, no kelp left
image.alt.vi: Rất nhiều nhím biển trên đá trơ, không còn tảo bẹ

#### bank q2_recover
label.en: recover
label.vi: hồi phục
feedback.en: To recover, a species needs some left to grow again.
feedback.vi: Muốn hồi phục, loài đó cần còn vài con để lớn lên lại.
image.brief: Dùng lại hình `explore_space` ở bài `cay-song-the-nao/hat-di-xa` (cây non mọc lại ở khoảng trống; hình cũ của thẻ `q2_grow`, giữ nguyên ảnh). Nếu designer muốn sát bài hơn: tảo bẹ non mọc lại trên đá, nhưng không bắt buộc. Từ khoá tìm ảnh (EN): tree seedling forest gap sunlight
image.alt.en: A young tree growing in a sunny forest gap
image.alt.vi: Cây non mọc ở khoảng trống có nắng trong rừng

#### bank q2_hunt
label.en: hunt
label.vi: đi săn
feedback.en: A species cannot hunt when none are left.
feedback.vi: Khi không còn con nào, loài đó không thể đi săn.
image.brief: Dùng lại hình `explore_hunt` ở bài `bao-ve-thien-nhien/san-moi-va-can-bang-tu-nhien` (linh miêu bước trên tuyết). Từ khoá tìm ảnh (EN): Canada lynx walking in snow
image.alt.en: A lynx walking on snow with big, furry feet
image.alt.vi: Con linh miêu bước trên tuyết, bàn chân to nhiều lông

### q3
id: 5b8543e7-eb28-447e-b0ab-79f91cdcbcfb
format: multi_choice
version: 2
> `version` 1 → 2 (SK-160 vòng 1): lựa chọn sai "The Moon gets brighter" (vô lý lấp chỗ, K11) đổi thành "More fruits grow" (sai có lý: trái với ý ong mang phấn hoa); khoá `q3_moon` thành `q3_more`.
dok: 2
prompt.en: Bees disappear from a meadow. What could change?
prompt.vi: Ong biến mất khỏi một đồng hoa. Điều gì có thể thay đổi?
instruction.en: Pick the right answer or answers.
instruction.vi: Chọn đáp án đúng, có thể hơn một.
image.brief: Dùng lại hình `explore_nectar` ở bài `cay-song-the-nao/ong-buom-giup-hoa`. Từ khoá tìm ảnh (EN): butterfly proboscis drinking nectar flower
image.alt.en: A butterfly sipping nectar from a flower
image.alt.vi: Con bướm đang hút mật hoa
hint.en: Think about what bees do for flowers.
hint.vi: Em nghĩ xem ong làm gì cho hoa.
explanation_correct.en: Yes! Without bees, plants, fruit and birds all change.
explanation_correct.vi: Đúng rồi! Không có ong, cây, quả và chim đều thay đổi.
explanation_wrong.en: Fewer fruits, fewer flowers and less food for bee-eaters.
explanation_wrong.vi: Ít quả hơn, ít hoa hơn và chim ăn ong ít mồi hơn.
> DOK 2: áp ý chính hai vào lưới khác (đồng hoa). **Ba đáp án đúng.** Hình câu hỏi app ẩn.
> dựa trên ô One goes missing (mất một loài làm nhiều loài khác thay đổi, như chuỗi rái cá, nhím biển, tảo bẹ, cá). Premise ong mang phấn hoa nằm ở câu Khởi động w2.
> [CẦN KIỂM] Ít ong thụ phấn thì cây ra ít quả, ít hạt, nên năm sau ít hoa dại; chim trảu (bee-eater) ăn ong. Nguồn (chưa mở): Food and Agriculture Organization, "Why bees matter"; RSPB, "Bee-eater".

#### option q3_fruit
correct: true
label.en: Fewer fruits grow
label.vi: Cây ra ít quả hơn
image.brief: Dùng lại hình `explore_fruit` ở bài `cay-song-the-nao/ong-buom-giup-hoa`. Từ khoá tìm ảnh (EN): young squash fruit behind flower
image.alt.en: A young green squash growing behind its flower
image.alt.vi: Quả bí non xanh lớn lên sau bông hoa

#### option q3_more
correct: false
feedback.en: Without bees, less pollen is carried. Fruit grows less.
feedback.vi: Không có ong, ít phấn hoa được mang đi. Quả ra ít hơn.
label.en: More fruits grow
label.vi: Cây ra nhiều quả hơn
image.brief: Dùng lại hình `tray_makes` ở bài `cay-song-the-nao/la-lam-thuc-an-cho-cay` (xoài chín treo giữa lá; thay `q1_moon` của #4). Designer: gỡ khoá `q3_moon`, thêm `q3_more` trỏ `tray_makes`; đã kiểm hình này không xuất hiện ở chỗ khác trong lượt Khởi động + Quiz của bài 03. Từ khoá tìm ảnh (EN): ripe mangoes hanging on tree leaves
image.alt.en: Ripe mangoes hanging among green leaves
image.alt.vi: Những quả xoài chín treo giữa lá xanh

#### option q3_flowers
correct: true
label.en: Fewer flowers next year
label.vi: Năm sau ít hoa hơn
image.brief: Dùng lại hình `explore_fewer` ở bài `cay-song-the-nao/ong-buom-giup-hoa`. Từ khoá tìm ảnh (EN): wildflower strip field edge bees
image.alt.en: A strip of wild flowers beside a field
image.alt.vi: Một dải hoa dại bên cánh đồng

#### option q3_beeeater
correct: true
label.en: Less food for bee-eaters
label.vi: Chim ăn ong ít mồi hơn
image.brief: [ảnh] Một con chim trảu châu Âu nhiều màu (lưng nâu vàng, bụng xanh) đậu trên cành khô, chụp ngang; không con ong trong mỏ (để bé tự suy), không người, không chữ. Từ khoá tìm ảnh (EN): European bee-eater perched branch
image.alt.en: A colourful bee-eater bird sitting on a branch
image.alt.vi: Con chim ăn ong nhiều màu đậu trên cành
> Ba đáp án đúng trông khác hẳn nhau (quả bí, dải hoa, con chim).

### q4
id: a73e6be2-dfe7-4ed0-8e73-57e0b84bd926
format: single_choice
version: 1
dok: 2
prompt.en: Snakes eat rats in a rice field. The snakes disappear. What grows in number?
prompt.vi: Rắn ăn chuột trong ruộng lúa. Rắn biến mất. Thứ gì sẽ nhiều lên?
image.brief: Dùng lại hình `tray_grass` ở bài `bao-ve-thien-nhien/luoi-thuc-an`. Từ khoá tìm ảnh (EN): green grass meadow close up sunny
image.alt.en: Thick green grass in the sun
image.alt.vi: Cỏ xanh mọc dày dưới nắng
hint.en: Think about who lost a hunter.
hint.vi: Em nghĩ xem ai vừa mất đi con săn mình.
explanation_correct.en: Yes! Snakes eat rats. With no snakes, rats grow in number.
explanation_correct.vi: Đúng rồi! Rắn ăn chuột. Không có rắn, chuột sẽ nhiều lên.
explanation_wrong.en: The answer is rats. Snakes eat rats.
explanation_wrong.vi: Đáp án là chuột. Rắn ăn chuột.
> DOK 2: áp ý chính hai vào ví dụ gần bé (ruộng lúa), đứng cạnh ví dụ rừng tảo bẹ. Hình câu hỏi app ẩn.
> dựa trên ô One goes missing ("no otters, so more urchins": mất con săn mồi thì con mồi nhiều lên). SK-160 (K10): đề nêu sẵn "rắn ăn chuột" vì ô Học không có rắn; chữ đề đổi "vanish" thành "disappear" (từ của bài), cùng nghĩa, giữ `version`.
> [CẦN KIỂM] Rắn ăn chuột ruộng; nơi rắn bị bắt nhiều, chuột phá lúa tăng. Nguồn (chưa mở): International Rice Research Institute, "Rodents in rice"; Encyclopaedia Britannica, "Rat snake".

#### option q4_rat
correct: true
label.en: rats
label.vi: chuột
image.brief: [ảnh] Một con chuột đồng nâu ngồi trên bờ ruộng hay giữa gốc lúa, chụp gần ngang tầm; không bẫy, không người, không tay, không chữ. Từ khoá tìm ảnh (EN): rice field rat wild
image.alt.en: A brown rat sitting among rice plants
image.alt.vi: Con chuột nâu ngồi giữa gốc lúa

#### option q4_eagle
correct: false
feedback.en: Some eagles eat snakes. Fewer snakes means less food.
feedback.vi: Có loài đại bàng ăn rắn. Ít rắn thì ít thức ăn.
label.en: snake-eating eagles
label.vi: đại bàng ăn rắn
image.brief: [ảnh] Một con diều hoa Miến Điện (crested serpent eagle) đậu trên cành, chụp ngang; không con mồi, không người, không chữ. Khác ảnh đại bàng lượn `q3_eagle` của #13/1. Từ khoá tìm ảnh (EN): crested serpent eagle perched
image.alt.en: A crested serpent eagle sitting on a branch
image.alt.vi: Con diều hoa đậu trên cành

#### option q4_rice
correct: false
feedback.en: More rats would eat more of the rice.
feedback.vi: Chuột nhiều lên sẽ ăn nhiều lúa hơn.
label.en: rice plants
label.vi: cây lúa
image.brief: [ảnh] Ruộng lúa xanh đang lên đòng, chụp ngang tầm từ bờ ruộng, ruộng ở châu Á (Việt Nam, Thái Lan hay In-đô-nê-xi-a); không người, không nón lá, không máy, không chữ. Từ khoá tìm ảnh (EN): green rice paddy field close
image.alt.en: A green rice field
image.alt.vi: Ruộng lúa xanh

### q5
id: dd8a4e79-ef5f-473b-90f8-0c939b710d14
format: true_false
version: 1
dok: 2
prompt.en: If kelp disappears, fish lose a place to hide.
prompt.vi: Nếu tảo bẹ biến mất, cá mất chỗ ẩn nấp.
image.brief: Dùng lại hình `explore_producers` ở bài `bao-ve-thien-nhien/luoi-thuc-an`. Từ khoá tìm ảnh (EN): giant kelp forest underwater sunlight
image.alt.en: Tall seaweed under the sea with sunlight shining through
image.alt.vi: Rừng rong biển cao dưới biển, nắng rọi qua
answer: true
hint.en: Remember who lives among the kelp.
hint.vi: Em nhớ những ai sống giữa tảo bẹ.
explanation_correct.en: Yes! Fish hide and lay eggs among the kelp.
explanation_correct.vi: Đúng rồi! Cá ẩn nấp và đẻ trứng giữa tảo bẹ.
explanation_wrong.en: It is true. Kelp is a home for fish.
explanation_wrong.vi: Câu này đúng. Tảo bẹ là nhà của cá.
feedback_false.en: Where do small fish hide from bigger fish?
feedback_false.vi: Cá nhỏ trốn cá lớn ở đâu?
> DOK 2: áp ý chính hai, nối với `fact` ô Kelp forest và thẻ cuối của Chơi.
> dựa trên ô Kelp forest (rừng tảo bẹ là nhà của nhiều loài cá) và ô One goes missing (tảo bẹ ít đi, nên cá ít đi).

### q6
id: cf440175-8e4a-4e5f-9fa8-e5d16b580053
format: true_false
version: 1
dok: 3
misconception: one_loss_changes_nothing
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Sea otters are small. The sea is fine without them.
statement.vi: Rái cá biển nhỏ bé. Không có chúng, biển vẫn ổn.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `explore_return`. Từ khoá tìm ảnh (EN): sea otter mother pup kelp
image.alt.en: A mother sea otter with her pup in the kelp
image.alt.vi: Rái cá biển mẹ ôm con giữa đám tảo bẹ
hint.en: Remember the urchins and the kelp.
hint.vi: Em nhớ chuyện nhím biển và tảo bẹ.
explanation_correct.en: When one species disappears, others in the web change too. Its return helps them recover.
explanation_correct.vi: Khi một loài biến mất, các loài khác trong lưới cũng thay đổi. Loài đó quay về thì các loài khác hồi phục.
explanation_wrong.en: Na mixed it up. When otters return, kelp grows again.
explanation_wrong.vi: Na nhầm rồi. Khi rái cá quay về, tảo bẹ mọc lại.
feedback_true.en: What did the urchins do when otters were gone?
feedback_true.vi: Khi không còn rái cá, nhím biển đã làm gì?
> DOK 3: bắt lỗi "con vật nhỏ thì mất cũng không sao". Lời Na hai câu, bốn và năm từ. `explanation_correct` đúng chữ `correction` của `one_loss_changes_nothing`.
> dựa trên ô One goes missing (mất rái cá thì nhím biển nhiều lên và ăn tảo bẹ).

## Từ vựng

### species
id: 545a03c8-85c7-4bca-be6f-3d052e7b0b37
tier: core
term.en: species
term.vi: loài
example.en: The sea otter is one species.
example.vi: Rái cá biển là một loài.
image.brief: Dùng lại hình `explore_species`. Từ khoá tìm ảnh (EN): sea otter floating on back
image.alt.en: A sea otter floating on its back
image.alt.vi: Con rái cá biển nằm ngửa nổi trên mặt nước

### disappear
id: f6e76ea9-0d26-4245-b4f8-36593251ef16
tier: core
term.en: disappear
term.vi: biến mất
example.en: The kelp disappeared when urchins ate it.
example.vi: Tảo bẹ biến mất khi nhím biển ăn hết.
image.brief: Dùng lại hình `explore_gone`. Từ khoá tìm ảnh (EN): urchin barren sea urchins bare rock
image.alt.en: Many sea urchins on bare rock, no kelp left
image.alt.vi: Rất nhiều nhím biển trên đá trơ, không còn tảo bẹ

### kelp
id: a68b9601-aa77-4e46-a887-f973a6d9066d
tier: core
term.en: kelp
term.vi: tảo bẹ
example.en: Kelp grows in tall forests under the sea.
example.vi: Tảo bẹ mọc thành rừng cao dưới biển.
image.brief: Dùng lại hình `explore_kelp`. Từ khoá tìm ảnh (EN): purple sea urchins kelp rocky reef
image.alt.en: Purple sea urchins on rocks among kelp
image.alt.vi: Những con nhím biển tím trên đá giữa tảo bẹ

### sea_urchin
id: 78dfd1bf-fd47-407b-8310-834259c9e63b
tier: extra
term.en: sea urchin
term.vi: nhím biển
example.en: A sea urchin is round and covered in spines.
example.vi: Nhím biển tròn và phủ đầy gai.
image.brief: Dùng lại hình `arrange_urchins`.
image.alt.en: Many purple urchins under a thick kelp forest
image.alt.vi: Rất nhiều nhím biển tím dưới rừng tảo bẹ dày
> SK-160: bài 1 nói "seaweed", không còn "kelp"; bài này dạy `kelp` làm từ `core` (từ mới thứ ba cùng `species`, `sea urchin`; K14 = 3, chạm trần).

## Thưởng

### sea_otter_card
id: 7393ccf1-34f8-4076-b7f7-cddbff2f2c8f
set: nature_keepers
rarity: common
name.en: Sea otter
name.vi: Rái cá biển
tag.en: Keeper of the kelp forest
tag.vi: Người gác rừng tảo bẹ
fact.en: Sea otters hold paws while they sleep on the water.
fact.vi: Rái cá biển nắm tay nhau khi ngủ trên mặt nước.
image.brief: [ảnh] Hai hay nhiều con rái cá biển nằm ngửa sát nhau trên mặt nước (kết bè), chụp ngang mặt nước (USFWS, NPS phạm vi công cộng hay CC BY); không người, không thuyền, không chữ. Thẻ vuông. Khác ảnh `explore_species`, `explore_return`. Từ khoá tìm ảnh (EN): sea otters rafting together floating
image.alt.en: Sea otters floating close together on the water
image.alt.vi: Những con rái cá biển nổi sát bên nhau
> [CẦN KIỂM] Rái cá biển ngủ thành bè, có lúc nắm chân nhau hay quấn tảo bẹ để khỏi trôi. Nguồn (chưa mở): Monterey Bay Aquarium, "Sea otter"; U.S. Fish and Wildlife Service, "Sea otter". "Người gác" chỉ là cách gọi vui trong `tag`; nếu PM thấy nhân hoá quá, đổi "Giữ rừng tảo bẹ xanh".

## Ghi chú cho hoạ sĩ

- **Hình giấy cắt style E (năm):** Chơi, năm thẻ vuông 1:1 cùng cảnh rừng tảo bẹ nhìn ngang: không rái cá ở mặt biển (tảo dày, vài nhím, nhiều cá); nhiều nhím biển (tảo vẫn dày); nhím bò lên gốc tảo (tảo thưa, dải đứt trôi); đáy đá trơ phủ nhím (gần hết tảo); hai con cá bơi ra xa. **Không mũi tên, không chữ, không số**, không rái cá chết.
- **Ảnh mới cần tìm (chín):** ô Học `explore_species` (rái cá nằm ngửa), `explore_kelp` (nhím biển giữa tảo bẹ), `explore_gone` (đáy đá trơ đầy nhím), `explore_return` (rái cá mẹ và con giữa tảo); lựa chọn `q3_beeeater`, `q4_rat`, `q4_eagle`, `q4_rice`; thẻ `sea_otter_card`.
- **Ảnh mượn:** `explore_hunt`, `explore_numbers`, `explore_balance`, `explore_small` (bài 2); `explore_producers` (bài 1); `explore_recall`, `explore_nectar`, `explore_fruit`, `explore_fewer` (*Ong bướm giúp hoa*); `explore_sponge` (*Hồ, đầm và vùng ngập nước*); `w1_stone` (*Vì sao ta phải thở*); `explore_space` (*Hạt đi xa*); `explore_turtle` (*Cá voi và rùa biển đi xa*); `tray_makes` (*Lá làm thức ăn cho cây*, SK-160 thay `q1_moon` của *Trái Đất quay quanh Mặt Trời một năm*; khoá `q3_more`); `tray_grass` (bài 1, gốc chuyển từ *Sinh vật phù du* ở SK-117).
- **Số chỗ dùng mỗi ảnh (tối đa ba):** `explore_species` ba (ô Học, lựa chọn q1, từ species); `explore_kelp` ba (ô Học, hình câu q1 ẩn, từ kelp); `explore_gone` ba (ô Học, thẻ từ q2, từ disappear); `explore_return` ba (ô Học, hình câu q2 ẩn, hình câu q6); `arrange_urchins` hai (thẻ Chơi, từ sea_urchin).
- **Đúng khoa học:** nhím biển tím (Strongylocentrotus purpuratus) hay nhím biển đỏ đúng vùng tảo bẹ Thái Bình Dương; "urchin barren" là ảnh thật vùng nhím phủ đá; rái cá là rái cá biển (Enhydra lutris), không phải rái cá sông; chim trảu đúng loài bee-eater (Merops), diều hoa (Spilornis cheela) đúng loài ăn rắn.
- **Màu:** Học: Một loài `do_son`, Rừng tảo bẹ `cham`, Khi một loài mất đi `vang_hoe`, Quay trở lại `gi_dong`.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm, có `fact`), `word_list` (species, disappear, kelp).
  - Chơi: `arrange_board` `layout: row`, năm ô, `fixed: arrange_s1`, bốn thẻ bé đặt, không `arrow.*`. `thinking_tool: causal_chain`.
  - Khởi động: w1 `single_choice` (trỏ bài 2), w2 `true_false` Đúng (trỏ *Ong bướm giúp hoa*).
  - SK-160: q1 và q3 `version` 2; q1 đổi đề và lựa chọn (đáp án đúng "all the sea otters"); q3 thẻ sai `q3_moon` thành `q3_more`; `explore_producers` đổi `alt` ở q5 (chép theo bài 1).
  - Quiz: `single_choice` (q1, ba lựa chọn), `fill_blank_bank` (q2), `multi_choice` (q3, bốn lựa chọn, **ba** đúng), `single_choice` (q4, ba lựa chọn), `true_false` (q5 Đúng; q6 Sai, `speaker: na`, `misconception: one_loss_changes_nothing`). DOK 1, 1, 2, 2, 2, 3.
- **Key từ `sea_urchin`**: `term.en` là "sea urchin".
- **Màn Chơi, ví dụ để kiểm:** đặt "Fish lose their home" ở ô hai → Kiểm tra → thẻ về kho, in `feedback` "Kelp was home for fish. Where can they hide now?"; đặt đúng năm ô → `done`.
- **Giọng đọc:** nghe thử VI "rái cá biển", "nhím biển", "tảo bẹ", "chim trảu", "diều hoa"; EN "species", "urchin", "kelp", "bee-eater", "serpent".
- **Từ EN có thể ngoài Starters/Movers:** species, disappear, recover, kelp, sea otter, sea urchin, pup, bee-eater, serpent eagle, rat, rice, meadow, nectar.
