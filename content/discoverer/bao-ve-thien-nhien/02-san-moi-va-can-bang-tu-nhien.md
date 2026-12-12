---
id: 9a91c0e2-0d63-4f75-99e2-eb8b79e217af
topic: bao-ve-thien-nhien
slug: san-moi-va-can-bang-tu-nhien
order: 2
stage: core
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
thinking_tool: feedback_loop
---

## Tiêu đề
en: Predators, prey and balance
vi: Săn mồi và cân bằng tự nhiên
> Khớp từng chữ danh mục (`content/syllabus.json`, key `living-things-and-the-environment`, bài 2).

## Mục tiêu
en: I can explain how predators and prey stay in balance.
vi: Em giải thích được con săn mồi và con mồi giữ cân bằng cho nhau thế nào.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-098, ngày 03/12/2026. Mọi dòng `id:` để trống.
> Lesson Oak *predators-and-prey-in-a-food-chain* (chỉ lấy mục tiêu). Góc bài theo bản rà 20/11 mục 8.1: nhiều thỏ thì thú săn có nhiều mồi, thú săn tăng thì thỏ giảm; dẫn vào bài 3.
> Giọng: không cảnh săn, không con mồi bị bắt, không máu. Con săn mồi chụp chân dung; vòng thỏ và linh miêu vẽ giấy cắt, chỉ khác số con.

## Ý chính
1.en: A lynx hunts hares for food.
1.vi: Linh miêu săn thỏ để ăn.
2.en: More prey means more food, so predators grow in number.
2.vi: Nhiều con mồi thì nhiều thức ăn, nên con săn mồi đông lên.
3.en: Predators keep prey from eating too many plants. That is balance.
3.vi: Con săn mồi giữ cho con mồi không ăn quá nhiều cây cỏ. Đó là sự cân bằng.
> Từ cụ thể (ai săn ai, tả trước rồi mới đặt tên) tới quan hệ số lượng, rồi tới cân bằng của cả nơi sống. Sáu; mười; tám và ba từ. SK-160 vòng 2: ý 1 chỉ tả ("A lynx hunts hares for food."), tên predator, prey chuyển xuống ví dụ 1 ô đầu (K1); ý 3 bỏ "every"; đã đổi nguyên câu ở ô tương ứng.
> [CẦN KIỂM] Số thỏ tuyết và linh miêu Canada lên xuống theo chu kỳ khoảng mười năm (số liệu mua lông thú của công ty Vịnh Hudson); chu kỳ còn do thức ăn của thỏ, bài chỉ nói phần thú săn. Nguồn (chưa mở): Encyclopaedia Britannica, "Population ecology: predator-prey cycles"; U.S. National Park Service, "Canada lynx and snowshoe hare".
> K1–K16 (SK-160, 10/12): bậc **viết lại chữ** (không đổi thứ tự, không thêm bớt ô; trước trượt K5 chưa có câu trục; K8 ô đầu dạng định nghĩa "Predators hunt… Those animals are prey" và q1 "…is called {1}"; K10 q3, q6 nói thỏ và cáo trong khi ô Học nói thỏ tuyết, linh miêu, sói, q2 giải thích đại bàng săn "thỏ" chưa có ở ô; K14 thẻ Chơi "Fewer hares", "Fewer lynx" thành thuật ngữ, `predator` về bài này; K16 "dozens", "every") → sau 0/16 (tự soát, chưa chạy máy). K14 dự kiến **2** (predator, prey; nhãn thẻ Chơi đổi sang "Hares go down", "Lynx go up", "Lynx go down" nên không còn thuật ngữ; `balance`, `hare`, `lynx` máy HEAD không đếm). Tự soát K3, K5, K8, K10, K13 đạt. Câu chính ≤ 10 từ; ví dụ ≤ 8; ≤ 3 ví dụ mỗi ô. Ví dụ: linh miêu, thỏ tuyết, nai sừng tấm, sói (Bắc Mỹ), đại bàng, bọ rùa (chung), ếch ruộng lúa (châu Á), ngựa vằn (châu Phi, q2 phía 01).

## Khởi động

> Hai câu, DOK một, hai format. Bài này là bài thứ chín mươi ba của Discoverer.
> - w1 ôn bài 1 (hôm trước): sinh vật sản xuất.
> - w2 ôn *Cá voi và rùa biển đi xa* (bốn mươi hai bài trước, rất xa).

### w1
id: 47656b16-8bba-4534-8b66-1967869b85a7
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: bao-ve-thien-nhien/luoi-thuc-an
prompt.en: Which one is a producer?
prompt.vi: Sinh vật nào là sinh vật sản xuất?
image.brief: Dùng lại hình `tray_grass` ở bài `bao-ve-thien-nhien/luoi-thuc-an`. Từ khoá tìm ảnh (EN): green grass meadow close up sunny
image.alt.en: Thick green grass in the sun
image.alt.vi: Cỏ xanh mọc dày dưới nắng
hint.en: Which one needs only sunlight, water and air?
hint.vi: Sinh vật nào chỉ cần nắng, nước và không khí?
explanation_correct.en: Yes! A water lily makes food in its leaves.
explanation_correct.vi: Đúng rồi! Hoa súng làm ra thức ăn trong lá.
explanation_wrong.en: The answer is the water lily. Plants are producers.
explanation_wrong.vi: Đáp án là hoa súng. Cây là sinh vật sản xuất.
> Ba ảnh mượn từ Chơi bài 1, `alt` chép đúng chỗ gốc. Hình câu hỏi app ẩn.

#### option w1_lily
correct: true
label.en: a water lily
label.vi: hoa súng
image.brief: Dùng lại hình `tray_lily` ở bài `bao-ve-thien-nhien/luoi-thuc-an`. Từ khoá tìm ảnh (EN): water lily flower pond leaves
image.alt.en: A water lily flower among round, flat leaves
image.alt.vi: Bông hoa súng giữa những lá tròn, phẳng

#### option w1_caterpillar
correct: false
feedback.en: A caterpillar eats leaves. It cannot make food.
feedback.vi: Sâu bướm ăn lá. Nó không tự làm ra thức ăn.
label.en: a caterpillar
label.vi: sâu bướm
image.brief: Dùng lại hình `tray_caterpillar` ở bài `bao-ve-thien-nhien/luoi-thuc-an`. Từ khoá tìm ảnh (EN): caterpillar eating leaf close up
image.alt.en: A caterpillar eating the edge of a leaf
image.alt.vi: Con sâu bướm gặm mép lá

#### option w1_heron
correct: false
feedback.en: A heron catches fish and frogs to eat.
feedback.vi: Con diệc bắt cá và ếch để ăn.
label.en: a heron
label.vi: con diệc
image.brief: Dùng lại hình `tray_heron` ở bài `bao-ve-thien-nhien/luoi-thuc-an`. Từ khoá tìm ảnh (EN): grey heron standing shallow water
image.alt.en: A grey heron standing in shallow water
image.alt.vi: Con diệc xám đứng trong nước nông

### w2
id: 8645e978-ba3e-45a2-8079-4617b31c9513
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: dai-duong/ca-voi-va-rua-bien-di-xa
prompt.en: Humpback whales swim to warm seas to have babies.
prompt.vi: Cá voi lưng gù bơi tới biển ấm để sinh con.
image.brief: Dùng lại hình `explore_humpback` ở bài `dai-duong/ca-voi-va-rua-bien-di-xa`. Từ khoá tìm ảnh (EN): humpback whale mother calf underwater NOAA
image.alt.en: A big whale and a baby whale swimming
image.alt.vi: Cá voi mẹ và cá voi con bơi cạnh nhau
answer: true
hint.en: Remember the long journey of the humpbacks.
hint.vi: Em nhớ chuyến đi xa của cá voi lưng gù.
explanation_correct.en: Yes! They feed in cold seas. Babies are born in warm seas.
explanation_correct.vi: Đúng rồi! Chúng kiếm ăn ở biển lạnh. Cá voi con chào đời ở biển ấm.
explanation_wrong.en: It is true. Whale calves are born in warm seas.
explanation_wrong.vi: Câu này đúng. Cá voi con được sinh ra ở biển ấm.
feedback_false.en: Where do the whale mothers go to give birth?
feedback_false.vi: Cá voi mẹ đi tới đâu để sinh con?
> Câu là ý chính hai của bài gốc, viết gọn. Bài này không dùng ý cá voi; câu chỉ để ôn giãn cách.

## Học

> Câu hỏi trục: How do predators help nature? · Con săn mồi giúp thiên nhiên thế nào?

> Ô cuối (Tiny hunters) trả lời câu trục bằng chuyện nhỏ trong vườn; câu hỏi dẫn ở ví dụ hai ô Predator and prey ("who else hunts?"). Bốn ô: ai săn ai (ý một), số lượng lên xuống (ý hai), cân bằng cả nơi sống (ý ba), thợ săn tí hon trong vườn (ví dụ gần bé, đứng cạnh ví dụ Bắc Mỹ).
> Ghép ý chính với ô: ý một ghép ô Predator and prey; ý hai ghép ô Up and down; ý ba ghép ô Balance (đều nguyên câu). Nhờ dev chạy `validate --key-points`.

### explore
id: b1c0c2be-fc3c-4260-87a8-7136cf1aea7b
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_hunt
label.en: Predator and prey
label.vi: Con săn mồi và con mồi
color: do_son
sentence.en: A lynx hunts hares for food.
sentence.vi: Linh miêu săn thỏ để ăn.
fact.en: A hare can zigzag fast to escape a lynx.
fact.vi: Thỏ rừng có thể chạy ngoằn ngoèo thật nhanh để thoát khỏi linh miêu.
> version giữ (SK-168): fact đổi (D2) cho khớp ý ô "con săn mồi và con mồi"; fact cũ nói bàn chân linh miêu, lệch ý ô. Ảnh ô vẫn là linh miêu trên tuyết (tả "chân to" ở alt vẫn đúng, không bắt buộc đổi).
> [CẦN KIỂM] SK-168 (D2): thỏ tuyết/thỏ rừng chạy ngoằn ngoèo, đổi hướng đột ngột khi bị săn. Nguồn (chưa mở): Encyclopaedia Britannica, "Snowshoe hare"; U.S. Fish and Wildlife Service, "Snowshoe hare". Ghi chú cũ về chân linh miêu (U.S. Fish and Wildlife Service, "Canada lynx") không còn dùng.
> [CẦN KIỂM] Linh miêu Canada có bàn chân to, phủ lông, đi trên tuyết xốp. Nguồn (chưa mở): U.S. Fish and Wildlife Service, "Canada lynx"; National Park Service, "Canada lynx", https://www.nps.gov/. VI không dịch "snowshoes" (giày đi tuyết là vật lạ với bé), nói thẳng việc nó làm.
> K1 (phiên chính 10/12, SK-160 tester vòng 2): câu chính đã chỉ tả một cảnh (con này săn con kia để ăn), predator/prey xuống ví dụ 1. Máy còn báo `rubric_lead_sentence` vì "hare" là từ của bài (chuỗi lên xuống ô sau); "hare" là tên một con vật cụ thể, không phải khái niệm, và ý chính một phải nói con gì săn con gì để ô Up and down nối tiếp. Nhận lệnh miễn, giữ câu chính nguyên chữ với ý chính một.
image.brief: [ảnh] Một con linh miêu Canada đứng hay bước trên tuyết trong rừng thông, thấy rõ bàn chân to, chụp ngang; không con mồi, không người, không chuồng, không vòng cổ theo dõi, không chữ. Thẻ từ `q1_predator` dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): Canada lynx walking in snow
image.alt.en: A lynx walking on snow with big, furry feet
image.alt.vi: Con linh miêu bước trên tuyết, bàn chân to nhiều lông
examples.1.en: the lynx is the predator
examples.1.vi: linh miêu là con săn mồi
examples.2.en: who else hunts? eagles hunt snakes and fish
examples.2.vi: còn ai đi săn? đại bàng săn rắn và cá
examples.3.en: the hare is its prey
examples.3.vi: thỏ là con mồi của nó

#### group explore_numbers
label.en: Up and down
label.vi: Lên rồi xuống
color: vang_hoe
sentence.en: More prey means more food, so predators grow in number.
sentence.vi: Nhiều con mồi thì nhiều thức ăn, nên con săn mồi đông lên.
fact.en: When hares grow few, lynx numbers soon drop too.
fact.vi: Khi thỏ ít đi, số linh miêu cũng sớm giảm theo.
> version giữ (SK-168): fact đổi (D2) cho khớp ý ô "lên rồi xuống"; fact cũ nói đổi màu lông, lệch ý ô. Ảnh ô vẫn là thỏ tuyết lông trắng (alt không đổi).
> [CẦN KIỂM] SK-168 (D2): ở Bắc Mỹ, số linh miêu Canada lên xuống theo số thỏ tuyết, linh miêu giảm sau khi thỏ giảm. Ghi chú cũ: thỏ tuyết thay lông theo mùa. Nguồn (chưa mở): U.S. Fish and Wildlife Service, "Snowshoe hare"; Encyclopaedia Britannica, "Snowshoe hare".
image.brief: [ảnh] Một con thỏ tuyết lông trắng ngồi trên tuyết hay dưới bụi cây mùa đông, chụp ngang; không người, không tay, không chữ. Thẻ từ `q1_prey` và từ `prey` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): snowshoe hare white winter coat
image.alt.en: A white snowshoe hare sitting in the snow
image.alt.vi: Con thỏ tuyết lông trắng ngồi trên tuyết
examples.1.en: many hares mean lots of food for lynx
examples.1.vi: nhiều thỏ là nhiều thức ăn cho linh miêu
examples.2.en: then lynx have more babies
examples.2.vi: rồi linh miêu đẻ nhiều con hơn
examples.3.en: soon the hares go down again
examples.3.vi: ít lâu sau thỏ lại ít đi

#### group explore_balance
label.en: Balance
label.vi: Cân bằng
color: gi_dong
sentence.en: Predators keep prey from eating too many plants. That is balance.
sentence.vi: Con săn mồi giữ cho con mồi không ăn quá nhiều cây cỏ. Đó là sự cân bằng.
fact.en: Scientists think wolves helped Yellowstone's willows grow back.
fact.vi: Các nhà khoa học cho rằng sói đã giúp cây liễu ở Yellowstone mọc lại.
> [CẦN KIỂM] SK-160 vòng 2: fact và ví dụ 2, 3 làm nhẹ ("Scientists think", "may", "in some places"), vì giới khoa học còn bàn mức tác động. Sau khi sói về lại Yellowstone, nai sừng tấm ít đứng ăn lâu một chỗ, liễu và dương ven suối mọc lại ở nhiều nơi. **Nguồn đỡ một phần:** các nhà khoa học còn bàn mức tác động của sói (thêm hải ly, hạn hán). Nguồn (chưa mở): U.S. National Park Service, "Wolf restoration", https://www.nps.gov/yell/learn/nature/wolf-restoration.htm; Ripple và Beschta 2012, "Trophic cascades in Yellowstone", Biological Conservation. Nếu chuyên gia thấy chưa chắc, đổi `fact` thành "Wolves keep elk moving, so they do not eat in one spot."
image.brief: [ảnh] Một con sói xám đi trên tuyết ở Yellowstone, chụp ngang từ xa (NPS phạm vi công cộng); không vòng cổ theo dõi (nếu khó tìm, vòng cổ nhỏ không rõ chữ cũng được, ghi ở file chọn ảnh), không con mồi, không người, không xe, không chữ. Khác ảnh sói đang tru `tray_wolf` của #13/1 và ảnh bầy sói ở thẻ `wolf_card`. Hình câu q5 và từ `balance` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): grey wolf walking snow Yellowstone NPS
image.alt.en: A grey wolf walking through the snow
image.alt.vi: Con sói xám đi trên tuyết
examples.1.en: balance is like a seesaw held level
examples.1.vi: cân bằng giống như cái bập bênh giữ ngang
examples.2.en: wolves came back to a big park
examples.2.vi: sói trở về một công viên lớn
examples.3.en: elk may eat young trees less often
examples.3.vi: nai sừng tấm có thể ăn cây non ít hơn
> version giữ (SK-168): ví dụ 1 mới là so sánh đời thường (D7); ý "ở một số nơi, liễu mọc lại" đã nằm trong fact của ô nên bỏ.
> [CẦN KIỂM] SK-168 (D7): chỗ khác thật của so sánh bập bênh: bập bênh cân bằng khi hai đầu nặng bằng nhau, còn tự nhiên cân bằng là số con mồi và con săn mồi cùng giữ ở mức ổn định, không bằng nhau và vẫn lên xuống nhẹ. Bé chỉ cần ý "không bên nào quá nặng".

#### group explore_small
label.en: Tiny hunters
label.vi: Thợ săn tí hon
color: cham
sentence.en: Ladybirds eat aphids, so garden plants stay healthy.
sentence.vi: Bọ rùa ăn rệp, nên cây trong vườn khoẻ mạnh.
fact.en: A ladybird eats lots of tiny aphids.
fact.vi: Một con bọ rùa ăn rất nhiều con rệp nhỏ.
> [CẦN KIỂM] SK-160 (K16): bỏ "dozens… in a day", chữ bé đọc không nói số. Bọ rùa trưởng thành ăn khoảng năm mươi con rệp mỗi ngày (con số chỉ ở ghi chú). Nguồn (chưa mở): Encyclopaedia Britannica, "Ladybird beetle"; Royal Horticultural Society, "Ladybirds".
image.brief: [ảnh] Một con bọ rùa đỏ đang ăn đám rệp xanh trên ngọn cây non hay thân hoa hồng, chụp macro; không tay, không bình xịt, không chữ. Khác ảnh bọ rùa `q3_ladybird` của bài 1. Hình câu q1 dùng lại (app ẩn) (hai chỗ). Từ khoá tìm ảnh (EN): ladybird eating aphids stem macro
image.alt.en: A ladybird eating tiny green aphids on a stem
image.alt.vi: Con bọ rùa ăn những con rệp xanh nhỏ trên thân cây
examples.1.en: aphids suck juice from young leaves
examples.1.vi: rệp hút nhựa của lá non
examples.2.en: ladybirds eat the aphids
examples.2.vi: bọ rùa ăn rệp
examples.3.en: frogs in rice fields eat insects too
examples.3.vi: ếch ngoài ruộng lúa cũng ăn sâu bọ

### new_words
id: 0ed99313-3d67-443c-a785-1d53b2e44a7a
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: predator, prey, balance

## Chơi

> Ráp vòng `arrange_board` `cycle` "Thỏ và linh miêu" (`feedback_loop`), bậc 1: bốn ô, ô mốc "Lots of hares", ba thẻ bé đặt, **không nhãn mũi tên**. Theo chiều mũi tên: Rất nhiều thỏ → Linh miêu đông lên → Thỏ ít đi → Linh miêu ít đi → quay về Rất nhiều thỏ (cỏ, cành non mọc lại, thỏ đẻ thêm).
> Nền giấy cắt style E khung 5:6 (rừng thông phủ tuyết). Bốn thẻ giấy cắt vuông 1:1 cùng cảnh, **chỉ khác số thỏ và số linh miêu** (không số, không chữ): bé đếm bằng mắt.
> Kiểm trùng Quiz: câu q4 xếp chuyện bọ rùa trong vườn, không xếp vòng thỏ và linh miêu.

### arrange
id: 1935d626-da6f-47e8-b633-7370739c57b4
type: arrange_board
version: 1
layout: cycle
prompt.en: Finish the loop of hares and lynx.
prompt.vi: Em ghép tiếp vòng của thỏ tuyết và linh miêu.
fixed: arrange_s1
background_image.brief: [hình vẽ] Giấy cắt style E (SK-098), khung 5:6: rừng thông phủ tuyết dưới trời xám nhạt; hàng thông đậm dọc mép dưới và hai bên, tuyết trắng ngà; vài bụi cành non nhô khỏi tuyết; giữa khung để trống cho vòng. Không chữ, không mũi tên, không số, không người, không con vật.
background_image.alt.en: A snowy pine forest
background_image.alt.vi: Rừng thông phủ tuyết
messages.start.en: The hares card is set. What happens next?
messages.start.vi: Thẻ nhiều thỏ đã đặt sẵn. Tiếp theo là gì?
messages.done.en: Great! Hares and lynx rise and fall in turn.
messages.done.vi: Tuyệt! Thỏ và linh miêu lần lượt đông lên rồi ít đi.
> `prompt` bảy từ; `start` năm và bốn từ; `done` chín từ. Chữ mới, **cần clip** EN và VI.

#### slot arrange_s1
answer: arrange_many_hares

#### slot arrange_s2
answer: arrange_more_lynx

#### slot arrange_s3
answer: arrange_fewer_hares

#### slot arrange_s4
answer: arrange_fewer_lynx

#### card arrange_fewer_lynx
label.en: Lynx go down
label.vi: Linh miêu ít đi
feedback.en: Few hares are left. Is there enough food for lynx?
feedback.vi: Chỉ còn ít thỏ. Thức ăn cho linh miêu còn đủ không?
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ vuông 1:1, cùng cảnh rừng thông tuyết: một con linh miêu nâu xám ngồi ở bìa rừng; hai con thỏ tuyết trắng; vài cành non xanh nhô lên khỏi tuyết. Không chữ, không mũi tên, không số.
image.alt.en: One lynx, two hares and young plants
image.alt.vi: Một con linh miêu, hai con thỏ và cây non

#### card arrange_many_hares
label.en: Lots of hares
label.vi: Rất nhiều thỏ
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ vuông 1:1, cùng cảnh: sáu con thỏ tuyết trắng gặm cành non rải khắp khung; một con linh miêu nhỏ ở góc xa. Không chữ, không mũi tên, không số. Từ `hare` dùng lại (hai chỗ).
image.alt.en: Many white hares and one lynx far away
image.alt.vi: Nhiều thỏ trắng và một con linh miêu ở xa
> Thẻ ô mốc, không cần `feedback`.

#### card arrange_fewer_hares
label.en: Hares go down
label.vi: Thỏ ít đi
feedback.en: Many lynx are hunting now. What happens to hares?
feedback.vi: Giờ nhiều linh miêu đi săn. Số thỏ sẽ ra sao?
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ vuông 1:1, cùng cảnh: ba con linh miêu; chỉ còn hai con thỏ trắng nấp dưới bụi; không cảnh linh miêu vồ thỏ. Không chữ, không mũi tên, không số.
image.alt.en: Three lynx and only two hares hiding
image.alt.vi: Ba con linh miêu và chỉ hai con thỏ đang nấp

#### card arrange_more_lynx
label.en: Lynx go up
label.vi: Linh miêu đông lên
feedback.en: Lots of hares means lots of food. Who gains?
feedback.vi: Nhiều thỏ là nhiều thức ăn. Con nào được lợi?
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ vuông 1:1, cùng cảnh: vẫn nhiều thỏ trắng; nay có ba con linh miêu (một con mẹ, hai con non) ở bìa rừng. Không chữ, không mũi tên, không số.
image.alt.en: Many hares and three lynx at the forest edge
image.alt.vi: Nhiều thỏ và ba con linh miêu ở bìa rừng
> `feedback` mọi thẻ tối đa mười từ, không gọi tên ô. Thẻ xếp lẫn trong kho.

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Năm format: `fill_blank_bank` (q1), `single_choice` (q2), `multi_choice` (q3, **một** đáp án đúng), `order_sequence` (q4, ba thẻ giấy cắt), `true_false` (q5 Đúng, q6 **Đúng** lời Na). Dãy q1 tới q4 khác bài 1 (bài 1 bắt đầu `single_choice`).
> Ảnh hiện trong lượt không lặp: w1 ba ảnh bài 1; w2 `explore_humpback`; q1 ba thẻ; q2 ba ảnh; q3 ba ảnh; q4 ba thẻ giấy cắt; q5 `explore_balance`; q6 `arrange_fewer_lynx` (SK-160 A3; trước là `explore_hunt`, trùng thẻ `q1_predator`).

### q1
id: 5e14544f-f7d2-44d5-b904-e204aa132c70
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `explore_small`. Từ khoá tìm ảnh (EN): ladybird eating aphids stem macro
image.alt.en: A ladybird eating tiny green aphids on a stem
image.alt.vi: Con bọ rùa ăn những con rệp xanh nhỏ trên thân cây
sentence.en: The lynx hunts the hare. The hare is its {1}.
sentence.vi: Linh miêu săn thỏ tuyết. Thỏ tuyết là {1} của linh miêu.
answers: q1_prey
hint.en: Think of who hunts and who is hunted.
hint.vi: Em nghĩ xem ai đi săn và ai bị săn.
explanation_correct.en: Yes! The lynx hunts the hare, so the hare is prey.
explanation_correct.vi: Đúng rồi! Linh miêu săn thỏ tuyết, nên thỏ tuyết là con mồi.
explanation_wrong.en: The answer is prey. Prey animals get hunted.
explanation_wrong.vi: Đáp án là con mồi. Con mồi là con vật bị săn.
> Câu Từ mới (SK-047): ô trống là từ core `prey`. Ba thẻ cùng là danh từ. Hình câu hỏi app ẩn. DOK 1, câu đầu Quiz. SK-160 (K8, K12): câu hết dạng "…is called {1}", nay áp ý ô đầu vào cặp linh miêu và thỏ tuyết; cùng đáp án nên giữ `version`.
> dựa trên ô Predator and prey (linh miêu săn thỏ tuyết).

#### bank q1_prey
label.en: prey
label.vi: con mồi
image.brief: Dùng lại hình `explore_numbers`. Từ khoá tìm ảnh (EN): snowshoe hare white winter coat
image.alt.en: A white snowshoe hare sitting in the snow
image.alt.vi: Con thỏ tuyết lông trắng ngồi trên tuyết

#### bank q1_predator
label.en: predator
label.vi: con săn mồi
feedback.en: A predator is the hunter, not the hunted.
feedback.vi: Con săn mồi là con đi săn, không phải con bị săn.
image.brief: Dùng lại hình `explore_hunt`. Từ khoá tìm ảnh (EN): Canada lynx walking in snow
image.alt.en: A lynx walking on snow with big, furry feet
image.alt.vi: Con linh miêu bước trên tuyết, bàn chân to nhiều lông

#### bank q1_producer
label.en: producer
label.vi: sinh vật sản xuất
feedback.en: A producer makes its own food. Nobody hunts it.
feedback.vi: Sinh vật sản xuất tự làm ra thức ăn. Không ai săn nó.
image.brief: Dùng lại hình `explore_producers` ở bài `bao-ve-thien-nhien/luoi-thuc-an`. Từ khoá tìm ảnh (EN): giant kelp forest underwater sunlight
image.alt.en: Tall seaweed under the sea with sunlight shining through
image.alt.vi: Rừng rong biển cao dưới biển, nắng rọi qua

### q2
id: bb5fadcd-b70a-417c-8121-70f40dd78f01
format: single_choice
version: 1
dok: 1
prompt.en: Which one is a predator?
prompt.vi: Con nào là con săn mồi?
image.brief: Dùng lại hình `q4_zebra` ở bài `bao-ve-thien-nhien/luoi-thuc-an`. Từ khoá tìm ảnh (EN): zebra grazing savanna side view
image.alt.en: A zebra grazing on the savanna
image.alt.vi: Con ngựa vằn gặm cỏ trên đồng cỏ
hint.en: Think about what each one eats.
hint.vi: Em nghĩ xem mỗi con ăn gì.
explanation_correct.en: Yes! An eagle hunts snakes, so it is a predator.
explanation_correct.vi: Đúng rồi! Đại bàng săn rắn, nên nó là con săn mồi.
> version giữ (SK-168): chỉ đổi lời giải thích, thêm "so" (D6).
explanation_wrong.en: The answer is the eagle. It hunts other animals.
explanation_wrong.vi: Đáp án là đại bàng. Đại bàng săn con vật khác.
> DOK 1: nhớ ý chính một. Hình câu hỏi app ẩn.
> dựa trên ô Predator and prey (đại bàng săn rắn và cá; con săn mồi đi săn con vật khác). SK-160 (K10): giải thích đổi "thỏ" thành "rắn và cá" cho khớp ví dụ ô.

#### option q2_eagle
correct: true
label.en: an eagle
label.vi: đại bàng
image.brief: [ảnh] Đại bàng vàng lượn, cánh dang rộng trên trời xanh (phạm vi công cộng hay CC BY); không con mồi, không người, không chữ. Không mượn `q3_eagle` của #13/1 nữa (ảnh dọc, cánh dựng đứng, không cắt được khung ngang); `q2_eagle` và từ `predator` cùng ảnh, mỗi chỗ một crop. Từ khoá tìm ảnh (EN): golden eagle soaring wings spread blue sky
image.alt.en: An eagle soaring with its wings held out
image.alt.vi: Đại bàng lượn trên trời, cánh dang thẳng

#### option q2_giraffe
correct: false
feedback.en: A giraffe eats leaves. It does not hunt.
feedback.vi: Hươu cao cổ ăn lá. Nó không đi săn.
label.en: a giraffe
label.vi: hươu cao cổ
image.brief: Dùng lại hình `explore_consumers` ở bài `bao-ve-thien-nhien/luoi-thuc-an`. Từ khoá tìm ảnh (EN): giraffe eating acacia leaves tongue
image.alt.en: A giraffe eating leaves from a tall tree
image.alt.vi: Hươu cao cổ ăn lá trên cây cao

#### option q2_bee
correct: false
feedback.en: A bee drinks nectar from flowers.
feedback.vi: Ong hút mật hoa.
label.en: a honeybee
label.vi: ong mật
image.brief: Dùng lại hình `explore_vibration` ở bài `am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong`. Từ khoá tìm ảnh (EN): honeybee in flight blurred wings flower
image.alt.en: A honeybee flying, its wings a blur
image.alt.vi: Con ong mật đang bay, cánh nhòe đi

### q3
id: 224c77b4-4e75-485f-9534-cc738d7dce8e
format: multi_choice
version: 2
> `version` 1 → 2 (SK-160 vòng 1): đề đổi từ "thỏ và cáo" sang "thỏ rừng và linh miêu" để chỉ dùng con vật ô Học đã nói (K10); lựa chọn sai đổi chữ theo.
dok: 2
prompt.en: Too many hares and no lynx. What could happen?
prompt.vi: Quá nhiều thỏ mà không có linh miêu. Chuyện gì có thể xảy ra?
instruction.en: Pick the right answer or answers.
instruction.vi: Em chọn đáp án đúng (có thể nhiều hơn một).
> version giữ (SK-168): chỉ đổi instruction (D11).
image.brief: Dùng lại hình `arrange_many_hares` (thẻ Chơi, giấy cắt; hình câu hỏi app ẩn; trước là `explore_recall`). Từ khoá tìm ảnh (EN): [hình vẽ] many white hares in a snowy pine forest
image.alt.en: Many white hares and one lynx far away
image.alt.vi: Nhiều thỏ trắng và một con linh miêu ở xa
hint.en: Think about what happens to the plants.
hint.vi: Em nghĩ xem cây cỏ sẽ ra sao.
explanation_correct.en: Yes! No lynx, so hares can eat the grass bare.
explanation_correct.vi: Đúng rồi! Không có linh miêu, nên thỏ có thể gặm trụi cỏ.
explanation_wrong.en: The grass gets eaten down. No lynx keep hares in balance.
explanation_wrong.vi: Cỏ bị gặm trụi. Không có linh miêu giữ cho số thỏ cân bằng.
> DOK 2: áp ý chính ba vào tình huống mới. **Một đáp án đúng.** Hình câu hỏi app ẩn.
> dựa trên ô Balance (con săn mồi giữ cho con mồi không ăn quá nhiều cây) và ô Up and down (thỏ và linh miêu).
> [CẦN KIỂM] SK-160: suy luận chung cho thỏ rừng không có thú săn; chưa có nguồn riêng cho thỏ tuyết (chu kỳ thỏ tuyết còn do thức ăn). Ở nơi thỏ không có thú săn (ví dụ thỏ châu Âu ở Úc), thỏ gặm trụi cỏ và cây non. Nguồn (chưa mở): Australian Government, Department of Climate Change, Energy, the Environment and Water, "European rabbit"; CSIRO, "Rabbits".

#### option q3_bare
correct: true
label.en: The grass gets eaten down
label.vi: Cỏ bị gặm trụi
image.brief: [ảnh] Một bãi đất cát trơ, lộ đất, chỉ còn vài cây nhỏ, chụp ngang tầm; không hang, không lỗ đào (thỏ rừng không đào hang), không con thỏ chết, không người, không hàng rào, không chữ. Từ khoá tìm ảnh (EN): overgrazed grassland bare ground
image.alt.en: Bare, bumpy ground with only a few small plants
image.alt.vi: Mặt đất trơ, chỉ còn vài cây nhỏ

#### option q3_grass
correct: false
feedback.en: More hares means more mouths eating the grass.
feedback.vi: Nhiều thỏ hơn là nhiều miệng ăn cỏ hơn.
label.en: The grass grows thicker
label.vi: Cỏ mọc dày hơn
image.brief: Dùng lại hình `tray_grass` ở bài `bao-ve-thien-nhien/luoi-thuc-an`. Từ khoá tìm ảnh (EN): green grass meadow close up sunny
image.alt.en: Thick green grass in the sun
image.alt.vi: Cỏ xanh mọc dày dưới nắng

#### option q3_flowers
correct: false
feedback.en: Hungry hares nibble flowers too.
feedback.vi: Thỏ đói gặm cả hoa nữa.
label.en: More wild flowers grow
label.vi: Hoa dại mọc nhiều hơn
image.brief: Dùng lại hình `explore_fewer` ở bài `cay-song-the-nao/ong-buom-giup-hoa`. Từ khoá tìm ảnh (EN): wildflower strip field edge bees
image.alt.en: A strip of wild flowers beside a field
image.alt.vi: Một dải hoa dại bên cánh đồng
> `q3_grass` cũng là hình câu w1 (ẩn). Hình ẩn không tính trong lượt; bài có hai chỗ.

### q4
id: c42c2e23-5061-4adc-a60e-7eb8c57394e1
format: order_sequence
version: 1
dok: 2
prompt.en: Ladybirds come to a garden. Put the pictures in order.
prompt.vi: Bọ rùa tới khu vườn. Em xếp các hình theo thứ tự.
image.brief: Dùng lại hình `q4_aphids` (giấy cắt, cùng kiểu với ba thẻ; app ẩn hình câu hỏi).
image.alt.en: A rose stem covered in tiny green aphids
image.alt.vi: Cành hồng phủ đầy rệp xanh nhỏ
answer: q4_aphids, q4_arrive, q4_healthy
hint.en: Think about what ladybirds like to eat.
hint.vi: Em nghĩ xem bọ rùa thích ăn gì.
explanation_correct.en: Yes! Ladybirds eat the aphids, so the plant grows well.
explanation_correct.vi: Đúng rồi! Bọ rùa ăn rệp, nên cây lớn tốt.
explanation_wrong.en: Aphids first, then ladybirds, then a healthy plant.
explanation_wrong.vi: Rệp trước, rồi bọ rùa tới, rồi cây khoẻ lại.
> DOK 2: áp ý chính một và ba vào chuyện nhỏ trong vườn. Ba thẻ giấy cắt cùng cảnh (một câu một kiểu hình). Thẻ xếp lẫn (app xáo).
> dựa trên ô Tiny hunters (bọ rùa ăn rệp, nên cây trong vườn khoẻ mạnh).

#### item q4_healthy
label.en: Few aphids, new leaves
label.vi: Ít rệp, lá non mọc
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ dọc khoảng 0,72:1: cùng cành hồng; chỉ còn hai con rệp nhỏ, một con bọ rùa; lá non xanh tươi và một nụ hoa hồng. Không chữ, không mũi tên, không số.
image.alt.en: A healthy rose stem with new leaves and a bud
image.alt.vi: Cành hồng khoẻ có lá non và nụ hoa

#### item q4_aphids
label.en: Many aphids on a rose
label.vi: Nhiều rệp trên cành hồng
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ dọc khoảng 0,72:1: một cành hồng có lá hơi quăn; rất nhiều chấm giấy xanh nhạt nhỏ (rệp) phủ ngọn cành; chưa có bọ rùa. Không chữ, không mũi tên, không số.
image.alt.en: A rose stem covered in tiny green aphids
image.alt.vi: Cành hồng phủ đầy rệp xanh nhỏ

#### item q4_arrive
label.en: Ladybirds arrive
label.vi: Bọ rùa bay tới
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ dọc khoảng 0,72:1: cùng cành hồng còn nhiều rệp; hai con bọ rùa đỏ chấm đen, một con đang bay tới, một con đã đậu trên lá. Không chữ, không mũi tên, không số.
image.alt.en: Two ladybirds landing on the stem with aphids
image.alt.vi: Hai con bọ rùa đậu xuống cành còn nhiều rệp

### q5
id: 32c31d9c-5e45-438c-a761-6c1a43254f6c
format: true_false
version: 1
dok: 2
prompt.en: Without wolves, elk can eat too many young trees.
prompt.vi: Không có sói, nai sừng tấm có thể ăn quá nhiều cây non.
image.brief: Dùng lại hình `explore_balance`. Từ khoá tìm ảnh (EN): grey wolf walking snow Yellowstone NPS
image.alt.en: A grey wolf walking through the snow
image.alt.vi: Con sói xám đi trên tuyết
answer: true
hint.en: Remember the wolves and the willow trees.
hint.vi: Em nhớ chuyện sói và những cây liễu.
explanation_correct.en: Yes! Wolves hunt elk, so elk may eat fewer young trees.
explanation_correct.vi: Đúng rồi! Sói săn nai sừng tấm, nên nai có thể ăn ít cây non hơn.
> version giữ (SK-168): chỉ đổi lời giải thích, thêm "so" (D6).
explanation_wrong.en: It is true. Wolves may help young trees grow.
explanation_wrong.vi: Câu này đúng. Sói có thể giúp cây non lớn lên.
feedback_false.en: With no wolves near, what eats the young trees?
feedback_false.vi: Không có sói ở gần, con gì ăn cây non?
> DOK 2: áp ý chính ba vào một nơi thật. "Elk" là từ mới, có trong ví dụ ô Balance; bé nghe "nai sừng tấm" ở VI.
> dựa trên ô Balance (sói về Yellowstone, nai thôi ăn quá nhiều cây non).

### q6
id: 8b0abb65-878c-44e1-bcd5-a957e2eee942
format: true_false
version: 2
> `version` 1 → 2 (SK-160 vòng 1): lời Na đổi từ cáo và thỏ sang linh miêu và thỏ rừng (con vật của ô Học bài này); đáp án vẫn Đúng.
dok: 3
misconception: predators_are_bad
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Without lynx, hares could eat too much grass.
statement.vi: Không có linh miêu, thỏ có thể ăn quá nhiều cỏ.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: true
image.brief: Dùng lại hình `arrange_fewer_lynx` (thẻ Chơi giấy cắt: một linh miêu, hai thỏ, cây non; SK-160 A3: trước là `explore_hunt`, đổi vì `explore_hunt` đã hiện ở thẻ `q1_predator` trong cùng lượt Quiz, luật 11).
image.alt.en: One lynx, two hares and young plants
image.alt.vi: Một con linh miêu, hai con thỏ và cây non
hint.en: Think of the hares when lynx were few.
hint.vi: Em nghĩ tới đàn thỏ khi linh miêu còn ít.
explanation_correct.en: Predators eat some prey, so nature stays in balance.
explanation_correct.vi: Con săn mồi ăn bớt con mồi, nên thiên nhiên giữ được cân bằng.
> version giữ (SK-168): chỉ đổi lời giải thích, thêm "so" (D6); `correction` của `predators_are_bad` ở `_topic.md` đổi cùng chữ.
explanation_wrong.en: Na is right. Lynx keep hares from eating too much.
explanation_wrong.vi: Na nói đúng. Linh miêu giữ cho thỏ không ăn quá nhiều.
feedback_false.en: With no lynx, what stops hares eating the grass?
feedback_false.vi: Không có linh miêu, cái gì ngăn thỏ ăn hết cỏ?
> DOK 3: **Na nói đúng** (như bài 2 của #13). Bé còn giữ ý "con săn mồi có hại" sẽ chọn "Na chưa đúng". `explanation_correct` đúng chữ `correction` của `predators_are_bad`. Lời Na tám từ.
> dựa trên ô Balance (con săn mồi giữ cho con mồi không ăn quá nhiều cây) và ô Up and down (thỏ và linh miêu lên xuống theo nhau).

## Từ vựng

### predator
id: 116e8a7d-c882-4e1f-8d3e-71b5f93e4fe3
tier: core
term.en: predator
term.vi: con săn mồi
example.en: Eagles are predators. They hunt for food.
example.vi: Đại bàng là con săn mồi. Chúng đi săn để ăn.
image.brief: [ảnh] Đại bàng vàng lượn, cánh dang rộng trên trời xanh (phạm vi công cộng hay CC BY); không con mồi, không người, không chữ. Không mượn `q3_eagle` của #13/1 nữa (ảnh dọc, cánh dựng đứng, không cắt được khung ngang); `q2_eagle` và từ `predator` cùng ảnh, mỗi chỗ một crop. Từ khoá tìm ảnh (EN): golden eagle soaring wings spread blue sky
image.alt.en: An eagle soaring with its wings held out
image.alt.vi: Đại bàng lượn trên trời, cánh dang thẳng

### prey
id: 55c02a14-8185-4470-b1f5-a80a6f175dcb
tier: core
term.en: prey
term.vi: con mồi
example.en: A hare is prey for the lynx.
example.vi: Thỏ tuyết là con mồi của linh miêu.
image.brief: Dùng lại hình `explore_numbers`. Từ khoá tìm ảnh (EN): snowshoe hare white winter coat
image.alt.en: A white snowshoe hare sitting in the snow
image.alt.vi: Con thỏ tuyết lông trắng ngồi trên tuyết

### balance
id: 82932208-a3a4-46ac-86a1-f91e3f5aaf96
tier: core
term.en: balance
term.vi: sự cân bằng
example.en: Predators and prey keep nature in balance.
example.vi: Con săn mồi và con mồi giữ thiên nhiên cân bằng.
image.brief: Dùng lại hình `explore_balance`. Từ khoá tìm ảnh (EN): grey wolf walking snow Yellowstone NPS
image.alt.en: A grey wolf walking through the snow
image.alt.vi: Con sói xám đi trên tuyết

### hare
id: 5b26203c-4e14-4323-819d-e49a6d9979f6
tier: extra
term.en: hare
term.vi: thỏ rừng
example.en: A hare has long ears and strong back legs.
example.vi: Thỏ rừng có tai dài và chân sau khoẻ.
image.brief: Dùng lại hình `arrange_many_hares`.
image.alt.en: Many white hares and one lynx far away
image.alt.vi: Nhiều thỏ trắng và một con linh miêu ở xa
> SK-160: bài 1 không còn dùng "predator"; bài này dạy làm từ `core` (từ mới thứ hai cùng `prey`). Không lấy "hunt" (từ `core` Explorer *Con vật kiếm ăn thế nào?*) làm từ mới.

## Thưởng

### wolf_card
id: 1bba31d5-16c6-4550-83c7-8c27cad2efa6
set: nature_keepers
rarity: common
name.en: Grey wolf
name.vi: Sói xám
tag.en: A hunter that brings balance
tag.vi: Thợ săn giữ cân bằng
fact.en: Wolves live and hunt together in family groups.
fact.vi: Sói sống và đi săn cùng nhau theo bầy gia đình.
image.brief: [ảnh] Một bầy ba tới năm con sói xám đi nối nhau trên tuyết, chụp từ xa (NPS Yellowstone phạm vi công cộng hay CC BY); không con mồi, không xác, không người, không xe, không chữ. Thẻ vuông. Khác ảnh `explore_balance` (một con) và `tray_wolf` của #13/1. Từ khoá tìm ảnh (EN): wolf pack walking snow Yellowstone
image.alt.en: A family of grey wolves walking in the snow
image.alt.vi: Một bầy sói xám đi trên tuyết
> [CẦN KIỂM] Bầy sói thường là một gia đình (bố mẹ và con các lứa). Nguồn (chưa mở): U.S. National Park Service, "Wolves in Yellowstone"; International Wolf Center, "Wolf packs".

## Ghi chú cho hoạ sĩ

- **Hình giấy cắt style E (tám):**
  - Nền Chơi khung 5:6: rừng thông tuyết, giữa để trống.
  - Chơi, bốn thẻ vuông 1:1 cùng cảnh, chỉ khác số con: `arrange_many_hares` (sáu thỏ, một linh miêu xa), `arrange_more_lynx` (vẫn nhiều thỏ, ba linh miêu), `arrange_fewer_hares` (ba linh miêu, hai thỏ nấp), `arrange_fewer_lynx` (một linh miêu, hai thỏ, cành non mọc). Không cảnh vồ mồi.
  - Câu q4, ba thẻ dọc khoảng 0,72:1 cùng cành hồng: nhiều rệp; bọ rùa tới; ít rệp, lá non và nụ.
  - **Không mũi tên, không chữ, không số.** Thỏ tuyết trắng, linh miêu nâu xám có chỏm lông tai đen để bé nhận ra.
- **Ảnh mới cần tìm (tám):** ô Học `explore_hunt` (linh miêu trên tuyết), `explore_numbers` (thỏ tuyết lông trắng), `explore_balance` (sói xám Yellowstone), `explore_small` (bọ rùa ăn rệp); lựa chọn `q3_bare` (đất bị thỏ gặm trụi có hang), `q2_eagle` (đại bàng vàng lượn, cũng là từ `predator`); thẻ `wolf_card` (bầy sói).
- **Ảnh mượn:** `tray_lily`, `tray_caterpillar`, `tray_heron`, `explore_producers`, `explore_consumers`, `q4_zebra`, `tray_grass` (bài 1, gốc chuyển từ *Sinh vật phù du* ở SK-117); `explore_humpback` (*Cá voi và rùa biển đi xa*); `explore_vibration` (#13/1); `explore_fewer` (*Ong bướm giúp hoa*).
- **Số chỗ dùng mỗi ảnh (tối đa ba):** `explore_numbers` ba (ô Học, thẻ từ q1, từ prey); `explore_balance` ba (ô Học, hình câu q5, từ balance); `explore_hunt` hai (ô Học, thẻ từ q1; SK-160 A3 bỏ hình câu q6); `explore_small` hai (ô Học, hình câu q1 ẩn); `arrange_many_hares` ba (thẻ Chơi, từ hare, hình câu q3 ẩn); `q2_eagle` hai (lựa chọn q2, từ predator); `tray_grass` (mượn) hai (hình câu w1 ẩn, lựa chọn q3); `arrange_many_hares` hai (thẻ Chơi, từ hare).
- **Đúng khoa học, giọng:** linh miêu đúng loài Canada (Lynx canadensis), thỏ đúng thỏ tuyết (Lepus americanus) lông trắng mùa đông; không ảnh con mồi bị bắt.
- **Màu:** Học: Con săn mồi và con mồi `do_son`, Lên rồi xuống `vang_hoe`, Cân bằng `gi_dong`, Thợ săn tí hon `cham`.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm, có `fact`), `word_list` (predator, prey, balance).
  - Chơi: `arrange_board` `layout: cycle`, bốn ô, `fixed: arrange_s1`, ba thẻ bé đặt, không `arrow.*`, có `background_image`. `thinking_tool: feedback_loop`.
  - Khởi động: w1 `single_choice` (trỏ bài 1), w2 `true_false` Đúng (trỏ *Cá voi và rùa biển đi xa*).
  - SK-160: q3 và q6 `version` 2; 02 không còn mượn `explore_recall`, `q6` của bài 1 (q3 dùng `arrange_many_hares`, q6 dùng `arrange_fewer_lynx`, SK-160 A3).
  - Quiz: `fill_blank_bank` (q1), `single_choice` (q2, ba lựa chọn), `multi_choice` (q3, ba lựa chọn, **một** đúng), `order_sequence` (q4, ba thẻ giấy cắt), `true_false` (q5 Đúng; q6 **Đúng**, `speaker: na`, `misconception: predators_are_bad`). DOK 1, 1, 2, 2, 2, 3.
- **Màn Chơi, ví dụ để kiểm:** đặt "Lynx go down" ở ô hai → Kiểm tra → thẻ về kho, in `feedback` "Few hares are left. Is there enough food for lynx?"; đặt đúng ba ô → `done`. SK-160: nhãn EN ba thẻ đổi ("Fewer lynx" → "Lynx go down", "Fewer hares" → "Hares go down", "More lynx" → "Lynx go up"), nhãn VI và ảnh giữ; `SK116ArrangeLabelsUITests` nếu dò nhãn EN thì cập nhật.
- **Giọng đọc:** nghe thử VI "linh miêu", "thỏ tuyết", "nai sừng tấm", "Yellowstone", "rệp"; EN "lynx", "snowshoe", "elk", "aphids", "Yellowstone".
- **Từ EN có thể ngoài Starters/Movers:** predator, prey, balance, lynx, hare, snowshoe, elk, willow, aphid, ladybird, humpback, eagle, nectar.
