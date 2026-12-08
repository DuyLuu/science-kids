---
id: 0130d86c-0c2f-4219-b3f8-d8de4fb7a044
topic: da-va-dat
slug: dat-gom-nhung-gi
order: 8
stage: core
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: What soils are made from
vi: Đất gồm những gì?
> Giữ đúng tên ở `content/syllabus.json` (`rocks-and-soils`, bài số mười một).

## Mục tiêu
en: I can say what soil is made of.
vi: Em kể được đất gồm những gì.
> Trạng thái: **nháp do AI soạn (content-editor, người soạn C), chưa duyệt.** Ticket SK-039, ngày 11/11/2026. Mọi dòng `id:` để trống; phiên chính chạy `ids` sau bài một tới bài mười (câu w1 trỏ bài mười, câu w2 trỏ bài bảy). SK-062 đổi số bài (bài này nay là bài tám); SK-063 trỏ lại câu w1 sang bài bảy mới (bài gộp hoá thạch).
> Oak lesson 11 (`what-soils-are-made-from`). Bài mở mạch đất (bài 11 tới 14). Sửa `soil_was_always_there` ở ô "Bits of rock", ô "Organic matter" và câu q6 (gắn key, Na chưa đúng). Hai vế còn lại của misconception Oak ("đất là thứ bẩn bất kỳ dưới chân", "cây làm ra đất") sửa ở nhóm bẫy phần Chơi (rác không phải đất) và ví dụ ba của ô "Organic matter" (SK-140: trước là ví dụ bốn).

## Ý chính
1.en: Soil has tiny bits of broken rock.
1.vi: Đất có những mảnh đá vỡ rất nhỏ.
2.en: Dead leaves and roots rot into soil. We call it organic matter.
2.vi: Lá rụng và rễ chết mục dần vào đất. Ta gọi đó là chất hữu cơ.
3.en: Tiny spaces in soil hold air and water.
3.vi: Trong đất có những khe hở nhỏ chứa không khí và nước.
> [CẦN KIỂM] Thứ tự lắng trong lọ (sỏi dưới đáy, rồi cát, bùn mịn, đất sét; vụn lá nổi), tên "bùn mịn" cho silt, "chất hữu cơ" hay "chất mùn" theo sách Khoa học lớp năm (`_topic.md`, bảng Tên gọi).
> [CẦN KIỂM] So sánh mới: vụn lá mục "như vỏ chuối để lâu mềm và thâm" (cả hai bị sinh vật nhỏ làm mục); khe hở giữa hạt đất "như khe hở giữa những viên bi trong lọ"; bánh quy vụn ra thành vụn nhỏ (so sánh hình ảnh, ô không so thời gian: đá vỡ vụn chậm hơn nhiều).
> Ba ý đi từ mảnh đá, tới phần đến từ cây cối và con vật, tới khe hở chứa không khí và nước. Ô một (lọ đất lắng) là cách em tự tìm ra, không có ý chính riêng. Ghép ý chính (đếm tay, nhãn + câu chính của ô): ý một ↔ ô hai (bits, rock, tiny); ý hai ↔ ô ba (dead, leaves, roots, rot, soil, organic, matter); ý ba ↔ ô bốn (tiny, spaces, soil, air, water). Dự kiến `KeyPointPicturesTests` `dat-gom-nhung-gi` [2, 3, 4] (trước [1, 4, 3]).
> K1–K16 (SK-140, 08/12): K1 ô một mở bằng nước ao đục để yên, ba ô sau mở bằng thứ đã nói (đá, lá, đất). K2 mỗi ô một ý. K3 ba tên (silt, clay, organic matter) đứng sau lời tả hay danh sách theo cỡ hạt. K4 bánh quy vụn, vỏ chuối thâm, khe hở giữa bi, nước ao đục. K5 trục có, ô một và hai có câu hỏi dẫn (EN và VI), ô bốn kể thêm không khí và nước để hoàn tất trả lời. K6 câu chính ≤ 10 từ, ví dụ ≤ 8. K7 VI nói như kể. K8 ba ý không thuật ngữ làm phần chính (ý hai "We call it organic matter" đứng sau). K9 ý ≤ 2 câu, mỗi câu ≤ 10 từ. K10 chỉ hỏi điều ô nói (xem Soát). K11 không câu phủ định. K12, K13 xem Soát. K14 tay = 3 (silt, clay, organic matter; `soil` đã quen: Explorer *Cây mọc lên từ hạt*, *Thời tiết* 05; `prediction` bỏ khỏi chữ và khối từ vựng). K15 ≤ 3 ví dụ mỗi ô. K16 không số.
> Vòng 3 (08/12, tester): w1 bỏ chữ "resin" (bài bảy chỉ còn "sap"): nhãn `w1_resin` EN "tree sap", giải thích EN "Sap hardens slowly, so it can become amber." / "Sap is sticky and hardens, so it becomes amber.", alt EN "Sap on a pine tree" (K10 đạt lại; VI "nhựa cây" giữ; khoá `w1_resin` giữ, designer/dev đổi tên nếu cần). q2 giải thích đúng thêm "so" (K13). Nợ: K4 `explore_rock_bits` "Over a very long time" chưa có ví dụ so sánh thời gian (cần ảnh/ví dụ mới, ô đủ 3 ví dụ), q6 vẫn dựa vào câu này.
> Soát K5, K8, K10, K13: K5 đạt (trục ở dòng `>`; ô một có "what will you see?" cùng "so what sinks, and what floats?"; ô cuối "soil also holds air and water" nối đủ câu trả lời với ô hai, ba). K8 đạt (che "organic matter" ý hai vẫn còn: lá và rễ mục vào đất). K10 đạt: q1 ← ô một ví dụ ba; q2 ← ô hai ví dụ hai, ba; q3 ← ô ba (lá, rễ, vỏ chuối); q4 ← ô một ví dụ ba + ô hai ví dụ hai; q5 ← ô bốn ví dụ hai, ba; q6 ← ô hai ("very long time") và ô ba ("slowly rot"). K13 đạt: giải thích và `feedback` đều có "so", "not … but" hay so sánh.

## Khởi động

> Hai câu, đúng bảng Khởi động ở `_topic.md` (bài 11 không có w3). Mọi câu có hình ở câu hỏi; mọi lựa chọn có hình.
> - w1 ôn bài bảy (hôm trước; SK-063 trỏ lại, trước là bài lưu kho *Mary Anning*): hổ phách hình thành từ nhựa cây. Câu nối sang ô "Organic matter" hôm nay (thứ từ cây cối, con vật cũng thành một phần của đất).
> - w2 ôn bài sáu (hai bài trước; trước SK-062 là bài bảy): phong hoá làm đá vỡ thành mảnh nhỏ, cầu nối sang ô "Bits of rock".

### w1
id: 3b1ffd3e-b042-441e-bf57-18e12f214e5e
format: single_choice
version: 3
dok: 1
recall_from.kind: lesson
recall_from.lesson: da-va-dat/hoa-thach-hinh-thanh-the-nao
prompt.en: What is amber made from?
prompt.vi: Hổ phách được tạo thành từ gì?
image.brief: Dùng lại hình `amber` ở bài `da-va-dat/hoa-thach-hinh-thanh-the-nao`. Từ khoá tìm ảnh (EN): amber pieces polished
image.alt.en: Pieces of amber
image.alt.vi: Mấy mẩu hổ phách
hint.en: Remember the insect in the last lesson.
hint.vi: Em nhớ lại con côn trùng ở bài trước nhé.
explanation_correct.en: Sap hardens slowly, so it can become amber.
explanation_correct.vi: Nhựa cây cứng dần, nên có thể thành hổ phách.
explanation_wrong.en: Sap is sticky and hardens, so it becomes amber.
explanation_wrong.vi: Nhựa cây dính và cứng dần, nên thành hổ phách.
> SK-063 (22/11): câu cũ "What did Mary Anning find in the cliffs?" trỏ bài lưu kho *Mary Anning*; giữ id, đổi cả chữ câu, ôn ý chính ba của bài bảy mới (bài gộp). Ý và lựa chọn theo câu w1 của bài lưu kho *Mary Anning* (mật ong, nhựa cây, nước đá). Chạy lại `tts` cho cả câu.
> Mật ong có sức hút (cũng vàng, dính); nước đá có sức hút (cũng trong, cứng lại). Hình câu hỏi là mẩu hổ phách (vật được hỏi), không phải nhựa cây. Ba ảnh lựa chọn cùng là ảnh chụp gần.

#### option w1_honey
correct: false
feedback.en: Honey stays soft, so it does not become amber.
feedback.vi: Mật ong vẫn mềm, nên không thành hổ phách.
label.en: honey
label.vi: mật ong
image.brief: [ảnh] Mật ong vàng óng đang chảy thành dòng từ một que gỗ múc mật, chụp gần trên nền trơn; không có lọ có nhãn, không có ong, không có chữ. Hình gốc từ 29/11: món `tray_honey` của bài bảy đã bỏ ở SK-079, brief gốc chuyển về đây. Từ khoá tìm ảnh (EN): honey dripping wooden dipper
image.alt.en: Golden honey dripping
image.alt.vi: Mật ong vàng óng đang chảy

#### option w1_resin
correct: true
label.en: tree sap
label.vi: nhựa cây
image.brief: Dùng lại hình `tray_amber_group` ở bài `da-va-dat/hoa-thach-hinh-thanh-the-nao`. Từ khoá tìm ảnh (EN): pine resin dripping tree trunk
image.alt.en: Sap on a pine tree
image.alt.vi: Nhựa thông trên thân cây

#### option w1_ice
correct: false
feedback.en: Ice melts, so it cannot stay hard like amber.
feedback.vi: Nước đá tan ra, nên không cứng mãi như hổ phách.
label.en: ice
label.vi: nước đá
image.brief: Dùng lại hình `q1_ice` ở bài `be-mat-trai-dat/nui-lua`. Từ khoá tìm ảnh (EN): ice cubes glass
image.alt.en: Ice in a glass
image.alt.vi: Nước đá trong cốc

### w2
id: 26370c57-c418-4994-9ad0-503c889c2e83
format: true_false
version: 2
dok: 1
recall_from.kind: lesson
recall_from.lesson: da-va-dat/da-bi-bao-mon-theo-thoi-gian
prompt.en: Rain and roots can break rock into small bits.
prompt.vi: Mưa và rễ cây có thể làm đá vỡ thành những mảnh nhỏ.
image.brief: Dùng lại hình `ha_long` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): Ha Long Bay aerial islands
image.alt.en: Islands in Ha Long Bay
image.alt.vi: Các hòn đảo ở vịnh Hạ Long
answer: true
hint.en: Remember the lesson about rocks wearing away.
hint.vi: Em nhớ lại bài học về đá bị bào mòn nhé.
explanation_correct.en: Roots push into cracks, so rock breaks apart.
explanation_correct.vi: Rễ cây len vào khe nứt, nên đá vỡ ra.
explanation_wrong.en: Roots push into cracks, so big rocks become small bits.
explanation_wrong.vi: Rễ cây len vào khe nứt, nên đá lớn vỡ thành mảnh nhỏ.
feedback_false.en: Roots push into cracks, and rock breaks apart.
feedback_false.vi: Rễ cây len vào khe nứt, và đá vỡ ra.
> SK-140 (08/12): câu bỏ chữ "weathering", nói bằng lời thường ("rain and roots can break rock") để không phụ thuộc cách H gọi tên ở bài sáu (SK-139). Nối ví dụ "roots push into cracks" của ô *Natural forces*/*Weathering* bài sáu bản hiện có. Nếu H bỏ ví dụ ấy, đổi giải thích cho khớp (Thảo luận SK-140). Chữ đổi hỏi điều hẹp hơn nên `version` 2.
> Hình câu hỏi là núi đá vôi trên biển (đá còn nguyên khối), không dùng `explore_weathering` (hình đá nứt là bằng chứng của câu, `_topic.md` bảng Hình dùng chung). Giải thích khi đúng không nói "thành đất", để câu q6 còn là việc bé tự nối. Đếm từ EN: hint 8; correct 8; wrong 10; feedback_false 8; prompt 9.

## Học

> Câu hỏi trục: What is hiding in a handful of soil? · Trong nắm đất có những gì?

> Bốn ô (SK-140, 08/12, viết lại chữ; thứ tự ô, nhãn, khoá, ảnh giữ):
> - Lọ đất lắng (không ý chính riêng): mở bằng nước ao đục để yên; em đoán rồi xem lớp lắng, hạt to nặng chìm, vụn lá nhẹ nổi;
> - Mảnh đá (ý chính một): đá vỡ vụn qua rất lâu, từ to tới nhỏ: sỏi, cát, bùn mịn, đất sét; nối bài sáu;
> - Chất hữu cơ (ý chính hai): lá rụng, rễ chết, xác con vật nhỏ mục dần vào đất; đất còn cần mảnh đá (sửa ý "cây làm ra đất");
> - Khe hở nhỏ (ý chính ba, ô cuối trả lời câu hỏi trục): đất còn chứa không khí và nước trong khe hở giữa các hạt.
> Tên ô thứ tư đổi từ "Air and water" · "Không khí và nước" (`_topic.md`) thành "Tiny spaces" · "Khe hở nhỏ", giữ ý: câu q5 có đáp án "không khí" và gợi ý trỏ về ô này, nên tên ô không được chứa chữ của nhãn đáp án.
> Không ô nào nói "đất hình thành rất chậm" hay "đất không có sẵn từ đầu": câu q6 để bé tự nối ô Mảnh đá ("over a very long time") với ô Chất hữu cơ ("slowly rot") (rút kinh nghiệm SK-036 N2).
> Bỏ từ `prediction` (khối từ vựng, ví dụ "predict first") khỏi bài: K14 (xem dòng tự chấm). Lý do và việc cho designer ở Thảo luận SK-140.

### explore
id: 8de47f17-7ba9-4b23-8b4f-c1aed0c58852
type: explore_groups
version: 2
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_jar
label.en: Jar test
label.vi: Lọ đất lắng
color: cham
sentence.en: Soil in muddy water settles into layers.
sentence.vi: Đất trong nước đục lắng dần thành từng lớp.
image.brief: [hình vẽ] Hình gốc bộ "Lọ đất": một lọ nhựa trong có nắp, đầy nước, đất đã lắng thành từng lớp rõ: dưới đáy là sỏi nhỏ, trên đó là lớp cát, rồi lớp bùn mịn, trên cùng là lớp đất sét mỏng; nước phía trên hơi đục, vài vụn lá nổi trên mặt nước; vẽ ngang tầm mắt, nền kem trơn; không có tay, không có người, không có vạch số, không nhãn, không chữ, không mũi tên. Bài 15 (câu q3) dùng lại hình này.
image.alt.en: A jar of water with layers of soil
image.alt.vi: Lọ nước có đất lắng thành từng lớp
examples.1.en: like pond water left to rest
examples.1.vi: như nước ao đục để yên một lúc
examples.2.en: so what sinks, and what floats?
examples.2.vi: vậy thứ nào chìm, thứ nào nổi?
examples.3.en: big, heavy bits sink; light leaves float
examples.3.vi: hạt to, nặng chìm xuống; lá nhẹ nổi lên
> [CẦN KIỂM] Thứ tự lắng trong lọ và việc vụn lá nổi; nước ao đục để yên thì trong dần vì bùn lắng xuống (so sánh quen thuộc, giản lược: ao ngoài đời có nhiều thứ khác). Ô không nói "sỏi ở dưới đáy" thành chữ: câu q4 để bé tự ghép ví dụ ba ("big, heavy bits sink") với ô Mảnh đá (sỏi to nhất); hình thì thấy thứ tự.
> SK-140: ô mở bằng nước ao đục (K1), có câu hỏi dẫn "what sinks, and what floats?" (K5). Bỏ ví dụ "predict first" và "shake it, then wait" (K14: `prediction`; K15: ≤ 3 ví dụ). Ô không nêu số lượng thời gian chờ.

#### group explore_rock_bits
label.en: Bits of rock
label.vi: Mảnh đá
color: nau_dat
sentence.en: Over a very long time, rock breaks into tiny bits.
sentence.vi: Qua rất lâu, đá vỡ vụn thành những mảnh rất nhỏ.
image.brief: [sơ đồ ghép ảnh] Bốn hình vẽ xếp thành lưới hai hàng, hai cột trên cùng nền kem trơn, hạt nhỏ dần theo thứ tự đọc: hàng trên `tray_stones`, `tray_sand`; hàng dưới `q2_silt`, `clay`; không có chữ, không có mũi tên, không có thước đo.
image.alt.en: Small stones, sand, silt and clay
image.alt.vi: Sỏi nhỏ, cát, bùn mịn và đất sét
> Theo hình designer làm 11/11: ghép bốn hình vẽ của bài (bùn mịn là hình vẽ `q2_silt`, không phải ảnh `silt`), lưới hai hàng hai cột vì ô Học hiện ô vuông.
examples.1.en: like a biscuit crumbling
examples.1.vi: như chiếc bánh quy vỡ vụn ra
examples.2.en: from big to tiny: stones, sand, silt, clay
examples.2.vi: từ to tới nhỏ: sỏi, cát, bùn mịn, đất sét
examples.3.en: the tiniest of all: clay
examples.3.vi: nhỏ nhất: đất sét
> Nối bài sáu (đá nứt, vỡ thành mảnh nhỏ) mà không dạy lại. [CẦN KIỂM] Cỡ hạt từ to tới nhỏ: sỏi, cát, bùn mịn, đất sét.
> SK-140: ví dụ hai nói thứ tự cỡ hạt bằng danh sách (ảnh ghép bốn hình cùng thứ tự đọc), ví dụ ba chốt đất sét nhỏ nhất (câu q2). Bỏ "sticky when wet" và "silt, smaller than sand" (tên đứng trước lời tả, K3; thêm sự kiện, K15). So sánh bánh quy chỉ so chuyện vỡ vụn thành mảnh nhỏ, không so tốc độ: câu chính đã nói "over a very long time".

#### group explore_organic
label.en: Organic matter
label.vi: Chất hữu cơ
color: gi_dong
sentence.en: Dead leaves and roots slowly rot into the soil.
sentence.vi: Lá rụng và rễ cây chết mục dần vào trong đất.
image.brief: [ảnh] Mặt cắt lớp đất mặt ở vườn: phần trên sẫm màu, lẫn nhiều rễ cây nhỏ và vụn lá đang mục, phần dưới nhạt hơn; chụp ngang mặt cắt, gần; không có người, không có dụng cụ, không có thước, không có chữ. Từ organic_matter và bài 15 (câu q5) dùng lại. Từ khoá tìm ảnh (EN): topsoil roots organic matter soil profile
image.alt.en: Dark topsoil with roots and bits of leaf
image.alt.vi: Lớp đất mặt sẫm màu có rễ cây và vụn lá
examples.1.en: like a banana peel going soft and brown
examples.1.vi: như vỏ chuối để lâu mềm đi và thâm lại
examples.2.en: tiny dead animals rot, too
examples.2.vi: xác những con vật nhỏ cũng mục dần
examples.3.en: soil needs rock bits, too
examples.3.vi: đất còn cần cả mảnh đá
> [CẦN KIỂM] Vỏ chuối để lâu mềm, thâm vì bị sinh vật nhỏ làm mục (so sánh quen cho lá mục). Ví dụ ba sửa vế "cây làm ra đất" của misconception Oak bằng câu khẳng định. Bỏ ví dụ "it makes soil darker" (không câu Quiz nào hỏi; bài chín, mười nói màu sẫm của đất).
> Ảnh ô này là mặt cắt lớp đất có rễ, khác ảnh `tray_rotting_leaves` (nắm lá mục), để mỗi vật một ảnh và hai ảnh không trùng vai trong Quiz.

#### group explore_spaces
label.en: Tiny spaces
label.vi: Khe hở nhỏ
color: vang_hoe
sentence.en: Soil also holds air and water in tiny spaces.
sentence.vi: Đất còn chứa không khí và nước trong những khe hở nhỏ.
image.brief: [hình vẽ] Mặt cắt phóng to một nhúm đất: những hạt đất nâu to nhỏ khác nhau xếp lỏng, giữa các hạt có khe hở; vài khe có nước màu xanh nhạt bám quanh hạt, các khe khác để trống màu kem nhạt; nền kem trơn; không có bọt khí, không có kính lúp, không có mũi tên, không có chữ.
image.alt.en: Bits of soil with tiny spaces between them
image.alt.vi: Những hạt đất với khe hở nhỏ ở giữa
examples.1.en: like gaps between marbles in a jar
examples.1.vi: như khe hở giữa những viên bi trong lọ
examples.2.en: rain soaks into the spaces
examples.2.vi: nước mưa thấm vào khe hở
examples.3.en: dry spaces are full of air
examples.3.vi: khe hở khô chứa đầy không khí
> Hình không vẽ bọt khí và ô không nói "bọt khí nổi lên": câu q5 để bé tự suy ra bong bóng là không khí thoát ra (nước vào khe hở, đẩy không khí ra). Ô cuối của bài: câu chính kể nốt hai thành phần còn lại (không khí, nước) nên cùng ô hai (mảnh đá), ô ba (chất hữu cơ) trả lời câu hỏi trục "what is hiding in a handful of soil?".
> SK-140: ví dụ một là so sánh K4 (khe hở giữa hạt đất như khe giữa bi trong lọ: đúng ở điểm khe hở nằm giữa các vật rắn). Bỏ ví dụ "roots need air and water": bài mười ô Rễ cây tự nói lại (bài mười ví dụ hai). [CẦN KIỂM] khe hở giữa hạt đất, đất khô chứa đầy không khí.

### new_words
id: 659c3cdd-121d-43eb-b998-40c46dc47255
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: soil, silt, organic_matter, clay
> SK-047 (15/11): thêm `clay` vào dải Từ mới (từ `tier: core`), vì câu q2 (câu Từ mới) điền "clay". Bài có bốn từ core, trong giới hạn của Discoverer; đất sét là từ bài 12 đến 14 dùng tiếp.

## Chơi

> Xếp vào ba giỏ cùng lúc (`sort_into_groups`, SK-079, 29/11, nháp AI; thay khay `build_tray` đã bỏ ở SK-078). Bé xếp sáu thứ tạo nên đất vào ba giỏ: mảnh đá (cát, sỏi nhỏ), chất hữu cơ (lá mục, cành cây mục), nước (mưa rơi, bình tưới). Thẻ sai không vào giỏ; xếp hết sáu thẻ là xong. Dùng ngay ý chính một, hai, ba (SK-140: ý chính đã đánh số lại). Chữ Chơi không đổi, không cần `tts` mới; đã soát nhãn và `feedback` ≤ 10 từ EN, không thuật ngữ mới.
> Không khí khó chụp nên giỏ thứ ba chỉ là "Nước" (`_topic.md`); không khí nằm ở ô "Tiny spaces" và câu q5.
> **Bỏ ba món bẫy** (túi nhựa, chai nhựa, vỏ lon; nhóm `limit` "Not part of soil"), theo luật giỏ: không món bẫy, không nhóm `limit` (SK-071 Quyết định 2, SK-079 mục B). Ý "rác không phải thành phần của đất" (vế "đất là bất cứ thứ gì dưới chân" của Oak) đã có câu q3 hỏi (túi nhựa là lựa chọn sai), nên không cần đề xuất câu Quiz. Brief gốc túi nhựa chuyển xuống `q3_bag`.
> SK-079: Discoverer in nhãn thẻ lên màn, nên nhãn không được nói sẵn tên giỏ. Đổi hai nhãn: "Rain" · "Nước mưa" → "Raindrops" · "Mưa rơi"; "Water for plants" · "Nước tưới cây" → "Watering can" · "Bình tưới cây". **Chạy lại `tts`** cho hai nhãn này.
> Ảnh giỏ: "Organic matter" lấy ô Học `explore_organic`. Ô "Bits of rock" là hình ghép có chính hai ảnh thẻ (sỏi, cát) nên không dùng; giỏ lấy ảnh đá vụn dưới vách đá (hình câu q1 của bài sáu). Ô Học không có ảnh nước; giỏ "Water" lấy hình vẽ cốc nhựa đựng nước của bài ba (đã là lựa chọn `q5_water`). Hai giỏ đầu là ảnh chụp, giỏ "Water" và sáu thẻ là hình vẽ; hình cốc nước khác hẳn hai thẻ nước (mưa rơi, bình tưới).

### tray
id: ff004606-3079-4fef-961b-cb52237ce02d
type: sort_into_groups
version: 1
prompt.en: Sort the things that make up soil.
prompt.vi: Em xếp những thứ tạo nên đất vào đúng giỏ nhé.
messages.start.en: Look at each picture. What part of soil is it?
messages.start.vi: Em xem từng hình. Đó là phần nào của đất?
messages.done.en: Great! These all mix together in soil.
messages.done.vi: Tuyệt! Những thứ này trộn lẫn với nhau trong đất.
> `prompt` bảy từ, `start` hai câu bốn và sáu từ, `done` bảy từ. `done` giữ chữ `balanced` của khay cũ (clip có sẵn, chỉ đổi khoá). `start` không nêu tên giỏ. **Chạy lại `tts`** cho `prompt`, `start`.
> Bỏ `capacity`, `success_when`, `messages.full`, `messages.has_limited`, `messages.missing.*`.

#### group tray_rock_group
label.en: Bits of rock
label.vi: Mảnh đá
color: do_son
image.brief: Dùng lại hình `q1` ở bài `da-va-dat/da-bi-bao-mon-theo-thoi-gian`. Từ khoá tìm ảnh (EN): rock fragments scree base of cliff
image.alt.en: Broken rocks below a cliff
image.alt.vi: Đá vụn dưới chân vách đá

#### group tray_organic_group
label.en: Organic matter
label.vi: Chất hữu cơ
color: gi_dong
image.brief: Dùng lại hình `explore_organic`. Từ khoá tìm ảnh (EN): topsoil roots organic matter soil profile
image.alt.en: Dark topsoil with roots and bits of leaf
image.alt.vi: Lớp đất mặt sẫm màu có rễ cây và vụn lá

#### group tray_water_group
label.en: Water
label.vi: Nước
color: cham
image.brief: Dùng lại hình `q1_water` ở bài `da-va-dat/da-nao-cung-hon`. Từ khoá tìm ảnh (EN): clear plastic cup of water plain background
image.alt.en: A plastic cup of water
image.alt.vi: Cốc nhựa đựng nước
> Ba tên giỏ giữ như ô Học và nhóm khay cũ. `alt` giỏ "Water" chép đúng gốc `q1_water` bài ba.

#### item tray_sand
label.en: Sand
label.vi: Cát
group: tray_rock_group
image.brief: [hình vẽ] Một nắm cát vàng nâu đổ thành đống nhỏ, vẽ gần từ trên xuống, thấy rõ từng hạt cát, nền kem trơn; không có vỏ ốc, không có tay, không có chữ. Ô `explore_rock_bits`, câu q1 và bài 14 (câu q5) dùng lại. Từ khoá tìm ảnh (EN): pile of sand close up grains
image.alt.en: A small pile of sand
image.alt.vi: Một đống cát nhỏ
feedback.en: Sand comes from something hard. What is it?
feedback.vi: Cát đến từ một thứ rất cứng. Đó là gì?

#### item tray_rotting_leaves
label.en: Rotting leaves
label.vi: Lá mục
group: tray_organic_group
image.brief: [hình vẽ] Một nắm lá mục nâu đen đã nát vụn một phần, nằm trên mặt đất ẩm, vẽ gần từ trên xuống; không có rác, không có tay, không có chữ. Câu q1 dùng lại; bài 12 (câu w1) và bài 13 (kệ Chơi, từ nutrient) dùng lại. Từ khoá tìm ảnh (EN): rotting leaves on soil close up
image.alt.en: A pile of rotting leaves
image.alt.vi: Một nắm lá mục
feedback.en: These leaves were once alive. What are they now?
feedback.vi: Lá này từng sống. Giờ chúng đang ra sao?

#### item tray_rain
label.en: Raindrops
label.vi: Mưa rơi
group: tray_water_group
image.brief: [hình vẽ] Những giọt mưa rơi xuống mặt đất vườn, nước bắn lên thành tia nhỏ, vẽ gần, ngang mặt đất; không có người, không có chữ. Bài 12 dùng lại. Từ khoá tìm ảnh (EN): raindrops falling on soil close up
image.alt.en: Raindrops falling on soil
image.alt.vi: Giọt mưa rơi xuống đất
feedback.en: What is falling onto the soil here?
feedback.vi: Thứ gì đang rơi xuống đất ở đây?

#### item tray_stones
label.en: Small stones
label.vi: Sỏi nhỏ
group: tray_rock_group
image.brief: [hình vẽ] Một đống sỏi nhỏ màu xám nâu, mỗi viên cỡ hạt ngô, vẽ gần từ trên xuống, nền kem trơn; không có tay, không có chữ, không có thước. Ô `explore_rock_bits`, câu q1 và bài 12 (câu w1) dùng lại. Từ khoá tìm ảnh (EN): small gravel stones pile close up
image.alt.en: A small pile of little stones
image.alt.vi: Một đống sỏi nhỏ
feedback.en: Look at these little stones. What were they once?
feedback.vi: Em nhìn những viên sỏi nhỏ. Trước kia chúng là gì?

#### item tray_rotting_twig
label.en: Rotting twig
label.vi: Cành cây mục
group: tray_organic_group
image.brief: [hình vẽ] Một cành cây khô đã mục, vỏ bong, có rêu, nằm trên mặt đất ẩm, vẽ gần; không có tay, không có chữ. Từ khoá tìm ảnh (EN): rotting twig on ground moss
image.alt.en: A rotting twig on the ground
image.alt.vi: Cành cây mục trên mặt đất
feedback.en: This twig came from a tree. What is happening?
feedback.vi: Cành này từ một cái cây. Nó đang ra sao?

#### item tray_watering
label.en: Watering can
label.vi: Bình tưới cây
group: tray_water_group
image.brief: [hình vẽ] Một bình tưới rót nước xuống gốc cây rau trên luống đất, chỉ thấy vòi bình và dòng nước, không thấy tay; bình không có nhãn hiệu, không có chữ. Bài 13 (kệ Chơi, câu q5) dùng lại. Từ khoá tìm ảnh (EN): watering can pouring water soil plant
image.alt.en: Water pouring from a watering can
image.alt.vi: Nước chảy từ bình tưới
feedback.en: What does the can pour onto the soil?
feedback.vi: Bình tưới rót gì xuống đất?
> `feedback` sáu thẻ bảy tới chín từ EN, hỏi thứ đó từ đâu ra hay đang thế nào (đá cứng, từng sống, rơi xuống, rót xuống), không gọi tên giỏ.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 2, 2, 2, 3 (Discoverer 2·3·1). Bốn format: `single_choice` (q1, q4, q5), `fill_blank_bank` (q2), `multi_choice` (q3), `true_false` (q6). Mọi câu có hình ở câu hỏi; mọi lựa chọn, mọi thẻ từ có hình.
> Vị trí đáp án đúng: hết hiệu lực 15/11 (SK-047, app xáo lựa chọn).
> Không hình lựa chọn nào xuất hiện ở hai câu (kể cả câu Khởi động). Ba hình câu q1 đều là món kệ Chơi (bé đã thấy cả ba), nên đáp án không là hình duy nhất bé đã gặp.

### q1
id: bd0bb595-e733-4ac4-8c9c-b4de5d99aad8
format: single_choice
version: 1
dok: 1
prompt.en: In the jar test, what floats on top?
prompt.vi: Trong lọ đất lắng, thứ gì nổi lên trên?
image.brief: [hình vẽ] Cùng nét bộ "Lọ đất": lọ nhựa trong có nắp vừa lắc xong, nước nâu đục đều, chưa thấy lớp nào, vài vụn lá xoay trong nước; nền kem trơn; không có tay, không có người, không có vạch số, không có chữ. SK-140: hình gốc chuyển từ khối từ vựng `prediction` (bỏ khỏi bài, K14) xuống đây; câu q4 và bài chín (câu w1) dùng lại. Designer chuyển mục chọn ảnh `prediction` sang `q1`.
image.alt.en: A jar of muddy water, just shaken
image.alt.vi: Lọ nước đục vừa lắc xong
hint.en: Remember the Jar test picture.
hint.vi: Em nhớ lại ô Lọ đất lắng nhé.
explanation_correct.en: Leaf bits are light, so they float on top.
explanation_correct.vi: Vụn lá nhẹ, nên nổi lên trên.
explanation_wrong.en: Leaves are lighter than rock bits, so they float.
explanation_wrong.vi: Lá nhẹ hơn mảnh đá, nên nổi lên.
> Câu nhớ lại ví dụ ba ô Lọ đất lắng (SK-140: trước là ví dụ bốn). Hình câu hỏi là lọ vừa lắc (chưa thấy lớp, chưa thấy lá nổi), không lộ đáp án. Câu w1 bài 12 hỏi vế còn lại (thứ gì chìm xuống đáy).

#### option q1_stones
correct: false
feedback.en: Small stones are heavy, so they sink.
feedback.vi: Sỏi nhỏ nặng, nên chìm xuống.
label.en: small stones
label.vi: sỏi nhỏ
image.brief: Dùng lại hình `tray_stones`. Từ khoá tìm ảnh (EN): small gravel stones pile close up
image.alt.en: A small pile of little stones
image.alt.vi: Một đống sỏi nhỏ

#### option q1_leaves
correct: true
label.en: rotting leaves
label.vi: lá mục
image.brief: Dùng lại hình `tray_rotting_leaves`. Từ khoá tìm ảnh (EN): rotting leaves on soil close up
image.alt.en: A pile of rotting leaves
image.alt.vi: Một nắm lá mục

#### option q1_sand
correct: false
feedback.en: Sand is heavy too, so it sinks.
feedback.vi: Cát cũng nặng, nên chìm xuống.
label.en: sand
label.vi: cát
image.brief: Dùng lại hình `tray_sand`. Từ khoá tìm ảnh (EN): pile of sand close up grains
image.alt.en: A small pile of sand
image.alt.vi: Một đống cát nhỏ

### q2
id: 88eaf089-5744-4f64-a9c4-0f2501cb7a7f
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `soil`. Từ khoá tìm ảnh (EN): hand holding garden soil
image.alt.en: Garden soil in a hand
image.alt.vi: Nắm đất vườn trong lòng bàn tay
sentence.en: The tiniest bits of rock in soil are {1}.
sentence.vi: Những mảnh đá nhỏ nhất trong đất là {1}.
answers: q2_clay
hint.en: Remember the Bits of rock picture.
hint.vi: Em nhớ lại ô Mảnh đá nhé.
explanation_correct.en: Clay bits are tiniest, so they are finer than silt.
explanation_correct.vi: Hạt đất sét nhỏ nhất, nên mịn hơn cả bùn mịn.
explanation_wrong.en: Clay bits are tinier than silt and sand.
explanation_wrong.vi: Hạt đất sét nhỏ hơn bùn mịn và cát.
> Câu nhớ lại ví dụ hai, ba ô Mảnh đá (SK-140: trước là ví dụ bốn). Bùn mịn là thẻ sai có sức hút mạnh (cũng rất nhỏ); chất hữu cơ có sức hút (cũng là những mảnh nhỏ trong đất, nhưng không phải đá). Câu không chứa chữ "clay".

#### bank q2_silt
label.en: silt
label.vi: bùn mịn
feedback.en: Silt is fine, but some bits are even tinier.
feedback.vi: Bùn mịn đã nhỏ, nhưng còn hạt nhỏ hơn.
image.brief: [hình vẽ] Một khoảng bùn mịn màu xám, mặt láng và mịn, hơi ẩm, vẽ gần từ trên xuống, cùng nét và cùng khung với hai thẻ kia; nền kem trơn; không có vết nứt, không có chữ. Ô `explore_rock_bits` và bài 14 (câu q5) dùng lại.
image.alt.en: Smooth silt
image.alt.vi: Lớp bùn mịn
> Theo hình designer làm 11/11: ba thẻ câu q2 cùng là hình vẽ (đất sét chỉ vẽ được), nên bùn mịn và chất hữu cơ là hình vẽ riêng; ảnh `silt`, `explore_organic` giữ cho từ vựng và ô Học.

#### bank q2_organic
label.en: organic matter
label.vi: chất hữu cơ
feedback.en: Organic matter is from plants, so it is not rock.
feedback.vi: Chất hữu cơ đến từ cây cối, nên không phải đá.
image.brief: [hình vẽ] Mặt cắt một khoảnh đất mặt sẫm màu, lẫn rễ cây nhỏ và vụn lá đang mục, vẽ gần, cùng nét và cùng khung với hai thẻ kia; nền kem trơn; không có chữ.
image.alt.en: Dark topsoil with roots and bits of leaf
image.alt.vi: Lớp đất mặt sẫm màu có rễ cây và vụn lá

#### bank q2_clay
label.en: clay
label.vi: đất sét
image.brief: Dùng lại hình `clay`. Từ khoá tìm ảnh (EN): lump of wet clay soil
image.alt.en: A lump of soft clay
image.alt.vi: Một khối đất sét dẻo

### q3
id: f86b55d9-8a78-4268-8260-de868ab7b541
format: multi_choice
version: 1
dok: 2
prompt.en: Which ones will rot into organic matter?
prompt.vi: Những thứ nào sẽ mục dần thành chất hữu cơ?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng
image.brief: Dùng lại hình `tray_rotting_twig`. Từ khoá tìm ảnh (EN): rotting twig on ground moss
image.alt.en: A rotting twig on the ground
image.alt.vi: Cành cây mục trên mặt đất
hint.en: Think about what was once alive.
hint.vi: Em nghĩ xem thứ nào từng là sinh vật sống nhé.
explanation_correct.en: They all came from plants, so they rot away.
explanation_correct.vi: Chúng đều từ cây cối, nên sẽ mục dần.
explanation_wrong.en: Leaf, peel and root came from plants, so they rot.
explanation_wrong.vi: Lá, vỏ chuối và rễ đều từ cây cối, nên sẽ mục.
> SK-140: vỏ chuối nay có ở ô Chất hữu cơ (ví dụ một, so sánh K4); rễ, lá có ở câu chính. Gợi ý "what was once alive" trỏ bước suy luận (K12); giải thích có "so" (K13), không nói giun (bài mười).
> DOK 2: phân loại những vật mới theo ý "từ sinh vật thì mục thành chất hữu cơ". Ba đáp án đúng, một sai (bài 11 là một trong bốn bài có câu ba đáp án, bảng vị trí ở `_topic.md`).
> Túi nhựa là món bẫy kệ Chơi cũ (SK-079 bỏ món bẫy; gốc hình nay ở đây), ở đây vẫn là lựa chọn sai. Có sức hút vì nằm trong đất lâu ngày như lá.
> Bốn hình cùng kiểu: một vật nằm trên mặt đất, chụp gần.
> Rà chữ tester 11/11 (n9): hình câu hỏi đổi từ `soil` sang `tray_rotting_twig` (món kệ Chơi, không làm lựa chọn ở câu nào), để năm câu Quiz không chỉ dùng hai hình câu hỏi.

#### option q3_leaf
correct: true
label.en: a fallen leaf
label.vi: chiếc lá rụng
image.brief: [hình vẽ] Một chiếc lá khô màu nâu vàng vừa rụng nằm trên mặt đất, vẽ gần từ trên xuống, cùng nét với ba lựa chọn kia; không có chữ.
image.alt.en: A dry fallen leaf
image.alt.vi: Chiếc lá khô vừa rụng
> Theo hình designer làm 11/11: câu q3 vẽ cả bốn lựa chọn (túi nhựa là hình vẽ của kệ Chơi), nên chiếc lá là hình vẽ riêng, không dùng lại ảnh `tray_dry_leaf` của bài 8.

#### option q3_peel
correct: true
label.en: a banana peel
label.vi: vỏ chuối
image.brief: [hình vẽ] Một vỏ chuối đã thâm nâu nằm trên mặt đất, vẽ gần; không có nhãn dán, không có chữ, không có tay. Từ khoá tìm ảnh (EN): banana peel on soil
image.alt.en: A banana peel on the ground
image.alt.vi: Vỏ chuối nằm trên đất

#### option q3_root
correct: true
label.en: an old root
label.vi: đoạn rễ cây khô
image.brief: [hình vẽ] Một đoạn rễ cây khô màu nâu nằm trên mặt đất, vẽ gần; không có tay, không có dụng cụ, không có chữ. Từ khoá tìm ảnh (EN): dead tree root on ground close up
image.alt.en: An old root on the ground
image.alt.vi: Đoạn rễ cây khô nằm trên đất

#### option q3_bag
correct: false
feedback.en: Plastic was never alive, so it does not rot.
feedback.vi: Nhựa chưa từng sống, nên không mục.
label.en: a plastic bag
label.vi: túi nhựa
image.brief: [hình vẽ] Một túi nhựa nhàu nằm trên mặt đất, vẽ gần; không có chữ, không có nhãn hiệu, không có hình in trên túi. Cùng hình đã vẽ cho món Chơi cũ `tray_plastic_bag` (SK-079 bỏ món đó; bài mười cũng bỏ món bẫy dùng lại hình này). Từ khoá tìm ảnh (EN): plastic bag litter on ground
> SK-079 (29/11): brief gốc chuyển từ món bẫy `tray_plastic_bag` (đã bỏ) xuống đây; hình, nhãn, chữ không đổi. Designer trỏ mục chọn ảnh mới `q3.q3_bag` về đúng hình cũ.
image.alt.en: A plastic bag on the ground
image.alt.vi: Túi nhựa nằm trên đất

### q4
id: 4ac2fe2e-b72f-4231-b324-897a9e053376
format: single_choice
version: 1
dok: 2
prompt.en: Which jar shows stones, sand and clay after settling?
prompt.vi: Sỏi, cát, đất sét lắng xong, lọ nào đúng?
image.brief: Dùng lại hình `q1` (lọ vừa lắc, SK-140: trước là `prediction`).
image.alt.en: A jar of muddy water, just shaken
image.alt.vi: Lọ nước đục vừa lắc xong
hint.en: Think about which bits are biggest and heaviest.
hint.vi: Em nghĩ xem hạt nào to nhất và nặng nhất nhé.
explanation_correct.en: Stones are the biggest and heaviest, so they sink first.
explanation_correct.vi: Sỏi to nhất và nặng nhất, nên chìm xuống trước.
explanation_wrong.en: Clay is tiniest, so it settles last, not first.
explanation_wrong.vi: Đất sét nhỏ nhất, nên lắng sau cùng chứ không phải đầu tiên.
> A2 (SK-043, 14/11): câu hỏi cũ hai mươi mốt chữ (hai câu, có nhân vật Mai), nay mười chữ.
> DOK 2: dự đoán cho một mẫu đất mới (không có lá), ghép ví dụ ba ô Lọ đất lắng ("big, heavy bits sink") với ô Mảnh đá (từ to tới nhỏ: sỏi, cát, bùn mịn, đất sét). Ô Học không viết thành chữ "sỏi ở dưới đáy". SK-140: ví dụ ba nay nói "big, heavy" nên bước "to thì nặng, nặng thì chìm" nằm trong ô (K10); gợi ý trỏ bước suy luận (K12).
> Ba lựa chọn là ba bản của cùng một lọ (bộ "Lọ đất"), chỉ khác lớp nào ở dưới đáy; nhãn gọi tên lớp đáy, không gọi vị trí thẻ.
> Rà chữ tester 11/11 (n10): gợi ý không chép ví dụ ba ô Lọ đất lắng (gần như trả lời hộ). Gợi ý hiện hành (SK-140) hỏi "bits nào to và nặng nhất", không nói đáp án; bé tự nối với "big, heavy bits sink" và danh sách cỡ hạt. Đếm từ EN: hint 8, explanation_correct 10, explanation_wrong 9.

#### option q4_clay_bottom
correct: false
feedback.en: Clay bits are tiniest, so they settle last.
feedback.vi: Hạt sét nhỏ nhất nên lắng sau cùng.
label.en: clay at the bottom
label.vi: đất sét ở dưới đáy
image.brief: [hình vẽ] Cùng nét bộ "Lọ đất", cùng lọ, cùng góc với hai lựa chọn kia: nước trong ở trên, ba lớp đã lắng: dưới đáy là đất sét nâu xám mịn, giữa là cát, trên cùng là sỏi nhỏ; không có vụn lá; nền kem trơn; không có tay, không có vạch số, không có chữ.
image.alt.en: A jar with clay at the bottom
image.alt.vi: Lọ có đất sét ở dưới đáy

#### option q4_sand_bottom
correct: false
feedback.en: Something heavier than sand sinks before it.
feedback.vi: Có thứ nặng hơn cát, chìm xuống trước cát.
label.en: sand at the bottom
label.vi: cát ở dưới đáy
image.brief: [hình vẽ] Cùng nét bộ "Lọ đất", cùng lọ, cùng góc: nước trong ở trên, ba lớp: dưới đáy là cát vàng nâu, giữa là sỏi nhỏ, trên cùng là đất sét; không có vụn lá; nền kem trơn; không có tay, không có vạch số, không có chữ.
image.alt.en: A jar with sand at the bottom
image.alt.vi: Lọ có cát ở dưới đáy

#### option q4_stones_bottom
correct: true
label.en: stones at the bottom
label.vi: sỏi ở dưới đáy
image.brief: [hình vẽ] Cùng nét bộ "Lọ đất", cùng lọ, cùng góc: nước hơi đục ở trên, ba lớp: dưới đáy là sỏi nhỏ, giữa là cát, trên cùng là lớp đất sét mỏng; không có vụn lá (khác hình `explore_jar`); nền kem trơn; không có tay, không có vạch số, không có chữ.
image.alt.en: A jar with stones at the bottom
image.alt.vi: Lọ có sỏi ở dưới đáy
> [CẦN KIỂM] Thứ tự lắng sỏi, cát, đất sét (như ô Lọ đất lắng).

### q5
id: 1af61df3-a3ae-48af-8185-c2432046d186
format: single_choice
version: 1
dok: 2
prompt.en: What comes out of dry soil as bubbles?
prompt.vi: Đất khô gặp nước, thứ gì thoát ra thành bọt?
image.brief: [hình vẽ] Cùng nét bộ "Lọ đất": một cốc nhựa trong đựng đất khô, một ca nhựa đang rót nước vào, mấy bong bóng nhỏ nổi lên mặt nước trong cốc; chỉ thấy ca nước, không thấy tay; nền kem trơn; không có vạch số, không có chữ.
image.alt.en: Water poured on dry soil, with bubbles
image.alt.vi: Nước rót vào đất khô, có bong bóng nổi lên
hint.en: Think of what filled the spaces before the water.
hint.vi: Em nghĩ xem trước khi có nước, khe hở chứa gì nhé.
explanation_correct.en: Water fills the spaces, so the air bubbles out.
explanation_correct.vi: Nước lấp đầy khe hở, nên không khí nổi bong bóng ra.
explanation_wrong.en: Air sat in dry spaces, so water pushed it out.
explanation_wrong.vi: Không khí nằm trong khe hở khô, nên nước đẩy nó ra.
> A2 (SK-043, 14/11): câu hỏi cũ hai mươi hai chữ (ba câu, có nhân vật Lan), nay mười chữ; hình câu hỏi (rót nước, bọt nổi) giữ ngữ cảnh.
> DOK 2: suy ra từ bằng chứng (bong bóng) điều ô Khe hở nhỏ nói (khe hở khô chứa không khí). Nước là lựa chọn sai có sức hút (Lan vừa đổ nước vào), nhưng đề bài nói đất khô; xà phòng có sức hút vì bé gắn bong bóng với xà phòng.
> Chữ VI dùng "bong bóng nhỏ", không dùng "bọt khí" (bảng Tên gọi): chữ "khí" trong "bọt khí" lộ đáp án "không khí" khi bé nghe tiếng Việt. Chữ EN "bubbles" giữ (đã học ở bài năm).
> [CẦN KIỂM] Bong bóng khi đổ nước vào đất khô là không khí trong khe hở bị nước đẩy ra (biên tập nhớ, Oak ghi cùng ý ở quiz lesson 11).

#### option q5_air
correct: true
label.en: air
label.vi: không khí
image.brief: [hình vẽ] Một quả bóng bay màu đỏ căng tròn, có dây buộc thả xuống, vẽ trên nền kem trơn, cùng nét và cùng cỡ với cốc nước và bánh xà phòng; bóng không in chữ, không in hình; không có tay.
image.alt.en: A red balloon
image.alt.vi: Quả bóng bay màu đỏ
> Theo hình designer làm 11/11: cốc nước `q1_water` của bài 3 là hình vẽ, nên ba lựa chọn câu q5 cùng vẽ; bóng bay vẽ riêng, không dùng lại ảnh `w1_balloon` của *Hô hấp*.

#### option q5_water
correct: false
feedback.en: Water went in, so something else comes out.
feedback.vi: Nước đi vào, nên thứ khác mới thoát ra.
label.en: water
label.vi: nước
image.brief: Dùng lại hình `q1_water` ở bài `da-va-dat/da-nao-cung-hon`. Từ khoá tìm ảnh (EN): clear plastic cup of water plain background
image.alt.en: A plastic cup of water
image.alt.vi: Cốc nhựa đựng nước
> Rà chữ (theo đề xuất của người A ở SK-039, tester n10 bài 1–8): đổi từ cốc thuỷ tinh `w1_water` của *Hô hấp* sang cốc nhựa `q1_water` của bài 3, để cả chủ đề dùng một ảnh cốc nước và khớp mục An toàn (thử nước bằng cốc nhựa).

#### option q5_soap
correct: false
feedback.en: We added no soap, so it cannot bubble out.
feedback.vi: Em không cho xà phòng vào, nên nó không thể bọt ra.
label.en: soap
label.vi: xà phòng
image.brief: [hình vẽ] Một bánh xà phòng trơn màu trắng đặt trên nền kem trơn, vẽ chéo, cùng nét và cùng cỡ trong khung như quả bóng bay và cốc nước; không có chữ hay hình in trên bánh, không có bao bì, không có bọt.
image.alt.en: A bar of soap
image.alt.vi: Bánh xà phòng
> Bóng bay gợi lại câu w1 *Hô hấp* bài một (câu "vật nào chứa đầy không khí"), nên bé đã quen bóng bay đứng cho không khí.

### q6
id: 353632ff-1364-4aa7-a1e6-60dcbb200cca
format: true_false
version: 1
dok: 3
misconception: soil_was_always_there
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: The soil in Grandma's garden is as old as Earth.
statement.vi: Đất trong vườn nhà bà cũng lâu đời như Trái Đất.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Một góc vườn rau: mấy luống cải xanh trên đất nâu, chụp ngang; không có người, không có chữ, không có biển; không bắt buộc ảnh Việt Nam (chữ câu hỏi chỉ nói "vườn nhà bà"). Từ khoá tìm ảnh (EN): vegetable garden beds village Vietnam
image.alt.en: A vegetable garden
image.alt.vi: Góc vườn rau
hint.en: Think what had to happen before soil could form.
hint.vi: Em nghĩ xem phải có chuyện gì xảy ra trước khi có đất nhé.
explanation_correct.en: Rock crumbles and plants rot slowly, so soil is younger.
explanation_correct.vi: Đá vỡ vụn và cây mục rất chậm, nên đất ra đời muộn hơn.
explanation_wrong.en: Soil formed later, so it is younger than Earth.
explanation_wrong.vi: Đất hình thành muộn hơn, nên trẻ hơn Trái Đất.
feedback_true.en: Rock had to crumble first, so soil came later.
feedback_true.vi: Đá phải vỡ vụn trước, nên đất ra đời sau.
> Lời Na, hình và đáp án Sai đúng như `_topic.md` (mục "Câu sáu, lời Na" và bảng Đúng/Sai). Cả màn mười tám từ EN.
> DOK 3: bé đánh giá một kết luận. Ô Học không nói "đất hình thành chậm" hay "đất trẻ hơn Trái Đất"; bé phải nối ô Mảnh đá ("over a very long time, rock breaks into tiny bits") với ô Chất hữu cơ ("slowly rot into the soil") để thấy đất cần đá vỡ và cây mục trước, nên không có sẵn từ đầu (K10: hai chữ "very long time", "slowly" có ở ô). SK-140: giải thích có "so" (K13); đếm từ EN: hint 9, correct 10, wrong 9, feedback_true 9.
> Giải thích khi đúng không mở đầu bằng "Yes!" (đáp án Sai). Không đưa con số năm (`_topic.md`, ghi chú của `soil_was_always_there`).

## Từ vựng

### soil
id: 00b24c80-6218-4dcb-b358-ea065af4d004
tier: core
term.en: soil
term.vi: đất
example.en: Our vegetables grow in soil.
example.vi: Rau nhà em mọc trên đất vườn.
image.brief: [ảnh] Một nắm đất vườn nâu sẫm, tơi, trong lòng bàn tay, chụp gần; chỉ thấy bàn tay, không thấy mặt; không có chữ. Câu q2 dùng lại; bài 12 (câu w2, từ loam), bài 13 (câu w2, q3) và bài 15 (câu q5) dùng lại. Từ khoá tìm ảnh (EN): hand holding garden soil
image.alt.en: Garden soil in a hand
image.alt.vi: Nắm đất vườn trong lòng bàn tay
> Hình gốc bắt buộc (`_topic.md`, bảng Hình dùng chung: 11 · `soil`). Theo ảnh designer chọn 11/11 (USDA NRCS, public domain): tay không đeo găng, vì không có ảnh hợp lệ tay đeo găng; brief và `alt` sửa theo. Mục An toàn của `_topic.md` dặn cầm đất thì đeo găng: chữ của bài 12, 14 vẫn dặn đeo găng; ảnh này chỉ minh hoạ đất. Duy xem có chấp nhận không.

### silt
id: 31bff785-f750-4476-bb7d-5227a4c553dc
tier: core
term.en: silt
term.vi: bùn mịn
example.en: Silt bits are smaller than sand.
example.vi: Hạt bùn mịn nhỏ hơn hạt cát.
image.brief: [ảnh] Lớp bùn mịn màu xám nơi lòng hồ chứa cũ đã rút nước, mặt bùn láng và mịn, chụp gần; không có vết nứt lớn (để không lẫn với đất khô hạn), không có dấu chân, không có người, không có chữ. Bài 12 (câu q2) dùng lại. Từ khoá tìm ảnh (EN): silt deposit riverbank close up
image.alt.en: Smooth grey silt
image.alt.vi: Lớp bùn mịn màu xám
> Theo ảnh designer chọn 11/11 (bùn mịn ở hồ chứa cũ, CC BY 2.0): brief và `alt` sửa theo ảnh (trước: "on a riverbank" · "trên bãi sông"). Ô `explore_rock_bits` và thẻ câu q2 dùng hình vẽ `q2_silt`, không dùng ảnh này.
> [CẦN KIỂM] Tên "bùn mịn" cho silt (bảng Tên gọi).

### organic_matter
id: b5c17a2d-f1e9-4c54-8d87-e3753787f2ae
tier: core
term.en: organic matter
term.vi: chất hữu cơ
example.en: Rotting leaves add organic matter to soil.
example.vi: Lá mục làm đất có thêm chất hữu cơ.
image.brief: Dùng lại hình `explore_organic`. Từ khoá tìm ảnh (EN): topsoil roots organic matter soil profile
image.alt.en: Dark topsoil with roots and bits of leaf
image.alt.vi: Lớp đất mặt sẫm màu có rễ cây và vụn lá
> [CẦN KIỂM] "Chất hữu cơ" hay "chất mùn" theo sách Khoa học lớp năm.

### clay
id: de4d5c61-b882-4ea3-a8c3-744f24d2e0ba
tier: core
> SK-047 (15/11): `extra` → `core`, cùng dải Từ mới.
term.en: clay
term.vi: đất sét
example.en: Clay bits are tinier than sand.
example.vi: Hạt đất sét nhỏ hơn hạt cát.
image.brief: [hình vẽ] Một khối đất sét dẻo màu xám nâu, mặt còn vết nặn, đặt trên nền kem trơn, vẽ gần; không có tay, không có dụng cụ, không có chữ. Ô `explore_rock_bits`, câu q2 dùng lại; bài 12 (câu w1), bài 14 (câu q5) và bài 15 (câu w1) dùng lại. Từ khoá tìm ảnh (EN): lump of wet clay soil
image.alt.en: A lump of soft clay
image.alt.vi: Một khối đất sét dẻo
> Hình gốc bắt buộc (`_topic.md`: 11 · `clay`). Theo hình designer làm 11/11: không có ảnh khối đất sét hợp lệ, nên là hình vẽ; mọi chỗ dùng lại (bài 12 w1, bài 14 q5) cùng là câu hình vẽ.
> SK-140 (08/12): ví dụ đổi từ "sticky" (ô Học không còn nói dính) sang so sánh cỡ hạt với cát (ô Mảnh đá ví dụ hai, ba).
> SK-140 (08/12): **bỏ khối từ vựng `prediction`** (id f9821301-0dbc-4199-8716-5a574a6e88db, tier extra) vì K14 (từ khoa học thứ tư; chữ trong ô nói "guess", "so what sinks"). Hình `prediction` (lọ vừa lắc) chuyển chủ sang `q1.image`; từ vựng còn bốn khối (soil, silt, organic_matter, clay).

## Thưởng

### spoon_soil_card
id: 9d2b50b7-6e1f-47b7-a91c-b1dd2f3d5cf1
set: rocks
rarity: common
name.en: A spoon of soil
name.vi: Một thìa đất
tag.en: Living soil
tag.vi: Đất đầy sự sống
fact.en: Good soil is full of tiny life. One spoon has more living things than Earth has people.
fact.vi: Đất tốt chứa đầy sự sống nhỏ bé. Một thìa đất có nhiều sinh vật hơn cả số người trên Trái Đất.
> [CẦN KIỂM] Một thìa đất tốt có nhiều vi sinh vật hơn số người trên Trái Đất (khoảng tám tỉ người); biên tập nhớ, hay gặp trong tài liệu phổ biến khoa học về đất, chưa tra nguồn gốc.
image.brief: [hình vẽ] Một thìa đất vườn nâu sẫm tơi xốp đặt trên mặt bàn gỗ, vẽ gần; thìa trơn không có chữ, không có tay. Từ khoá tìm ảnh (EN): spoonful of soil close up
image.alt.en: A spoon full of soil
image.alt.vi: Một thìa đầy đất

## Ghi chú cho hoạ sĩ

- **Theo hình designer làm 11/11** (SK-039, "designer 11/11 · hình bài 8–15"; file chọn ảnh `content/images/discoverer/da-va-dat/dat-gom-nhung-gi.json`): Commons không có ảnh hợp lệ cho cành mục, vỏ lon, chai không nhãn, khối đất sét, thìa đất, nên kệ Chơi, câu q1, q3, thẻ q2, câu q5, từ `clay` và thẻ thưởng đều là hình vẽ. Brief đã đổi `[ảnh]` sang `[hình vẽ]` ở các chỗ này.
- **Loại hình:** bốn ảnh chụp (ô `explore_organic`, câu q6 góc vườn, từ `soil`, từ `silt`); hai mươi lăm hình tự vẽ; ba hình ghép. Hình không có chữ.
- **Ảnh (bốn):** mặt cắt đất mặt có rễ (`explore_organic`, USDA); luống cải trên đất nâu (q6, không phải Việt Nam); nắm đất vườn trong lòng bàn tay, không găng (`soil`, USDA); bùn mịn ở lòng hồ cũ (`silt`).
- **Hình tự vẽ (hai mươi lăm):**
  - bộ "Lọ đất": `explore_jar`, lọ vừa lắc (nay là hình câu `q1`, trước là `prediction`; SK-140), ba lọ câu q4, cốc đất khô có bong bóng (câu q5);
  - `explore_spaces`;
  - kệ Chơi sáu thẻ (SK-079; trước là chín món);
  - thẻ q2 `q2_silt`, `q2_organic`; câu q3 `q3_leaf`, `q3_peel`, `q3_root`; câu q5 `q5_air`, `q5_soap`;
  - từ `clay`; thẻ `spoon_soil_card`.
- **Hình ghép (ba):** `explore_rock_bits` (lưới hai hàng hai cột từ `tray_stones`, `tray_sand`, `q2_silt`, `clay`); `w1_toy`, `w1_coin` (tách nền, đặt nền kem).
- **Hình gốc chuyển về bài này (29/11, sửa `image_reuse_target_missing`):** mật ong chảy (`w1_honey`, ảnh, brief đầy đủ). Món `tray_honey` của bài bảy đã bỏ ở SK-079; designer chuyển mục chọn ảnh `tray.tray_honey` của `hoa-thach-hinh-thanh-the-nao` sang `w1.w1_honey` của bài này.
- **Dùng lại từ bài khác:** SK-063: câu w1 nay dùng `amber`, `resin` của bài bảy mới (mật ong nay là hình gốc ở đây, xem dòng trên) và `q1_ice` của *Núi lửa*; bỏ hai hình ghép `w1_toy`, `w1_coin` và hai hình bài lưu kho *Mary Anning* (`explore_finds`, `q1_cliffs`). Giữ: `ha_long` của *Bề mặt Trái Đất* bài một (w2); `q1_water` bài ba (q5).
- **Hình gốc cho bài sau:** `explore_jar`, `soil`, `clay`, `tray_stones`, `tray_rotting_leaves` (bắt buộc theo `_topic.md`); thêm `q1` lọ vừa lắc (trước là `prediction`; bài chín w1 dùng lại; SK-140), `silt` (bài 12 q2), `q2_silt` (bài 14 q5), `tray_sand` (bài 14 q5), `tray_watering` (bài 13), `q6` (bài 13 q4, bài 15), `explore_organic` (bài 15 q5).
- **Cùng kiểu trong một câu:** w1 ba ảnh trên nền kem (hai hình ghép tách nền, ảnh bộ xương); q1, q2, q3, q5 toàn hình vẽ; q4 ba bản cùng một lọ.
- **Kệ Chơi (SK-079):** sáu hình vẽ cùng nét. SK-079 bỏ ba món bẫy: chai nhựa, vỏ lon (không chỗ nào dùng lại) và túi nhựa (gốc chuyển xuống `q3_bag`; designer chuyển mục `tray.tray_plastic_bag` sang `q3.q3_bag`; bài mười cũng bỏ món bẫy túi ni-lông ở SK-079, nên không còn bài nào trỏ khoá cũ).
- **Màn giỏ (SK-079):** ảnh giỏ không trùng thẻ: "Bits of rock" đá vụn dưới vách đá (ảnh, hình câu q1 bài sáu), "Organic matter" ô Học `explore_organic` (ảnh), "Water" cốc nhựa đựng nước (hình vẽ `q1_water` bài ba). Không dùng ô `explore_rock_bits` vì hình ghép có chính hai ảnh thẻ sỏi, cát.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ; SK-079, dự kiến theo brief, chốt sau khi chạy `images check`):

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `explore_organic` đất mặt có rễ | ô Học, từ `organic_matter`, giỏ | 3 |
  | `da-bi-bao-mon-theo-thoi-gian/q1` đá vụn | giỏ | 1 |
  | `da-nao-cung-hon/q1_water` cốc nước | q5_water, giỏ | 2 |
  | `q1` lọ vừa lắc (SK-140: trước là `prediction`) | hình câu q1, q4, bài chín w1 | 3 |
  | `tray_sand`, `tray_stones`, `tray_rotting_leaves` | thẻ, q1 | 2 mỗi ảnh |
  | `tray_rotting_twig` | thẻ, hình câu q3 | 2 |
  | `tray_rain`, `tray_watering`, `q3_bag` | một chỗ | 1 mỗi ảnh |
- **An toàn:** không có người; rác không có vật sắc (không mảnh chai vỡ). Ảnh `soil` là tay không đeo găng (không có ảnh hợp lệ); chữ của chủ đề vẫn dặn đeo găng khi cầm đất (bài 12, 14).
- **Màu:** Học: Lọ đất lắng `cham`, Mảnh đá `nau_dat`, Chất hữu cơ `gi_dong`, Khe hở nhỏ `vang_hoe`. Giỏ: Mảnh đá `do_son`, Chất hữu cơ `gi_dong`, Nước `cham`.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (`explore`, bốn nhóm), `word_list` (`new_words`, bốn từ core: soil, silt, organic_matter, clay; `clay` thêm 15/11, SK-047).
  - Chơi: `sort_into_groups` (`tray`, SK-079): ba giỏ cùng lúc (`tray_rock_group`, `tray_organic_group`, `tray_water_group`), sáu thẻ (hai mỗi giỏ), không món bẫy; giỏ và thẻ có nhãn chữ EN/VI.
  - Khởi động: `single_choice` (w1, ba lựa chọn), `true_false` (w2, Đúng). DOK một. `recall_from.lesson`: `da-va-dat/hoa-thach-hinh-thanh-the-nao` (w1, SK-063), `da-va-dat/da-bi-bao-mon-theo-thoi-gian` (w2).
  - Quiz: `single_choice` (q1, q4, q5), `fill_blank_bank` (q2, ba thẻ), `multi_choice` (q3, bốn lựa chọn, ba đúng), `true_false` (q6 Sai, `speaker: na`, `misconception: soil_was_always_there`).
- **Tham chiếu:** chạy `ids` cho bài bảy và bài mười trước bài này.
- **`version` (tester SK-063 N1, 22/11):** w1 lên 2 (đổi cả câu, ôn bài bảy mới). Câu, khối khác giữ.
- **Vị trí đáp án đúng:** hết hiệu lực 15/11 (SK-047, app xáo lựa chọn và kho thẻ từ).
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, SK-079):** mở màn → tự đọc `start`; Sỏi nhỏ vào giỏ "Chất hữu cơ" → thẻ trượt về kệ, hiện `feedback` "Look at these little stones. What were they once?"; sai lần hai → giỏ "Mảnh đá" sáng; Bình tưới cây vào "Nước" → thẻ vào giỏ, đọc tên giỏ; xếp hết sáu thẻ → `done`, mũi tên sang Quiz.
- **Số từ EN trên một màn:** Học khoảng ba mươi (mục tiêu 8, hướng dẫn 3, bốn nhãn 8, câu dài nhất 10, ô Từ mới 4). Quiz nhiều chữ nhất: q4 (câu hỏi 14, ba nhãn 11), q6 (mười tám), q5 (câu hỏi 15, ba nhãn 3).
- **Từ EN có thể ngoài Starters/Movers:** từ mới soil, silt, organic matter, clay; settle, layer, jar, rot, twig, peel, tiniest, crumble, biscuit, marbles, Grandma, resin, amber (bài bảy).
- **Giọng đọc:** "Mary Anning" trong chuỗi VI câu w1 cần dòng `READINGS` (như bài mười). Chuỗi VI không có chữ số, không ký hiệu, không dấu "—".
- **Thí nghiệm ở nhà** (chờ schema GĐ 3): cho đất vườn vào lọ nhựa trong có nước, lắc, chờ, xem các lớp; đeo găng tay, rửa tay sau đó (`_topic.md`, mục An toàn).
