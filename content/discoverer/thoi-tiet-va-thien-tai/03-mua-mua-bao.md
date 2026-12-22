---
id: e2aea6b5-f2a7-4d04-b96d-e47a9df8efae
topic: thoi-tiet-va-thien-tai
slug: mua-mua-bao
order: 3
stage: core
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: How typhoons form
vi: Bão sinh ra thế nào?
> Đúng từng chữ danh mục SK-062 bảng 1b (#5 bài 3). Bài sửa của SK-063 (bảng B): giữ `id`, `slug`, tên file; tên cũ *Mùa mưa bão ở Việt Nam* · *Storm season in Vietnam*.

## Mục tiêu
en: I can say where typhoons start and why they weaken.
vi: Em kể được bão sinh ra ở đâu, vì sao yếu dần.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** SK-038 (11/11/2026) soạn; SK-063 (22/11/2026) viết lại phần lớn bài theo bảng B: ý chính mới (biển ấm, mắt bão, yếu dần trên đất liền); ý "các cô chú dự báo thời tiết" còn một câu (ví dụ bốn ô "Biển ấm"); bão miền Trung còn là một ví dụ, đứng cạnh bão ở châu Mỹ, Ấn Độ, Ô-xtrây-li-a (G5); câu an toàn thành ô "Cùng người lớn"; câu Khởi động w1 trỏ bài hai mới thay bài lưu kho `do-thoi-tiet`.
> Giữ `id` và key của mọi câu Khởi động, Quiz, khối Học, Chơi; câu nào đổi chữ thì tăng `version` (như SK-047). Ba từ vựng `storm`, `season`, `forecast` bỏ; `typhoon` lên `core`; thêm `eye`, `spin`, `hurricane` (id trống). Phiên chính chạy `ids` cho bài này sau bài hai.
> Câu q6 vẫn gắn `calm_means_storm_over`, nhưng đổi thành câu về tự nhiên ("gió lặng là bão đã qua", Na chưa đúng); câu cũ hỏi việc phải làm ("vẫn ở yên trong nhà") là câu an toàn, trái G3.

## Ý chính
1.en: Typhoons start over warm seas.
1.vi: Bão sinh ra trên vùng biển ấm.
2.en: Strong winds spin around a calm middle. We call it the eye.
2.vi: Gió rất mạnh xoay quanh một vùng giữa lặng gió. Ta gọi đó là mắt bão.
3.en: Over land, a typhoon slowly gets weaker.
3.vi: Vào đất liền, bão yếu dần.
> Ba ý đi từ nơi bão sinh ra (thấy được qua ảnh chụp từ vũ trụ), tới hình dạng của bão (mắt bão, vòng gió), tới điều phải lập luận (đất liền không có nước biển ấm nuôi bão).
> K1–K16 (SK-137, 08/12): bậc **dựng lại** (tự chấm trước: trượt 7 tiêu chí nặng K1, K3, K4, K5, K8, K10, K14; theo audit `sk-125-ra-mau-discoverer.md` B3); làm ở mức viết lại chữ Học và Quiz, đổi ý chính hai (K8), đổi từ vựng (bỏ `spin`, `calm`; `hurricane` lên core), bỏ `cyclone`, `satellite`, `forecasters`, bỏ ví dụ "inland rain"; giữ thứ tự ô, nhãn, ý chính một và ba, Chơi, ảnh, đáp án, lựa chọn (ghép ý chính [2, 3, 4] không đổi); trước trượt 11/16 (K1, K2, K3, K4, K5, K8, K10, K11, K13, K14, K15) → sau 0/16. K14 tay = 3 (typhoon, hurricane, eye; `eye` nằm trong danh sách từ quen của máy); `spin`, `calm` là từ thường nên bỏ khỏi từ vựng; lava, ash, tsunami, thunderstorm đã học. K1: ô đầu mở bằng "Some storms bring strong wind…" rồi ví dụ một "like rainy, windy days"; K3: mắt bão tả trước ("a calm middle") rồi gọi tên ở ý chính hai và ô Mắt bão. K4: hơi nước ấm bốc lên như hơi từ nồi nước (ô Biển ấm), chỗ lặng giữa xoáy như tâm đứng yên của bánh xe đang quay (ô Mắt bão), gió xoáy như ví dụ mưa gió nhưng mạnh hơn (ô Bão). K5: trục ở dưới `## Học`, ví dụ ba ô Bão là câu hỏi dẫn, ô Vào đất liền (ô cuối) trả lời "vì sao yếu dần". K8: ý hai "Strong winds spin around a calm middle. We call it the eye." che "eye" vẫn còn ý. K10: q3 ← ô Bão (nay nói "big waves"); q4 ← ô Vào đất liền ví dụ hai, ba; q6 ← ô Mắt bão ví dụ ba và ô Vào đất liền ví dụ một. K11: q3 giữ lava, tro núi lửa làm lựa chọn sai (ý của *Bề mặt Trái Đất* đặt sai chỗ, K11 cho phép); tester xem. K13: mọi giải thích có "so", đối chiếu hoặc so sánh. K15: ba ví dụ mỗi ô. K16: không số.
> Soát K5, K8, K10, K13 (08/12): K5 đạt; K8 đạt; K10 đạt (q3 "big waves" nay có ở ô Bão; w2 "storms bring big waves" cũng); K13 đạt. Câu EN ≤ 10 từ đã đếm tay ở mọi `explanation_*`, `hint`, `feedback` đã đổi.
> [CẦN KIỂM] Bão (xoáy thuận nhiệt đới) hình thành trên biển nhiệt đới có nhiệt độ mặt nước khoảng hai mươi sáu, hai mươi bảy độ trở lên; mắt bão lặng gió, quanh mắt là vòng gió mạnh nhất; vào đất liền bão yếu dần vì không còn hơi nước ấm từ biển và bị mặt đất, đồi núi cản. Chữ cho trẻ không đưa số.

## Khởi động

> Ba câu, DOK một, mọi câu có hình:
> - w1 ôn bài hai mới *Giông, sấm và sét* (một ngày): sét hay đánh vào vật cao nhất. SK-063 trỏ lại câu này (trước trỏ bài lưu kho `do-thoi-tiet`, hỏi ống gió); giữ key và `id`, nội dung mới, `version` 2.
> - w2 ôn *Động đất và sóng thần* của *Bề mặt Trái Đất* (khoảng một tháng): động đất dưới đáy biển gây sóng thần. Giải thích khi đúng tách sóng thần khỏi sóng lớn do bão. Giữ nguyên.
> - w3 ôn bài một (hai, ba ngày): hỏi lại misconception `trees_make_wind`, không gắn key. Giữ nguyên.
> - Mốc: một ngày, hai ba ngày, khoảng một tháng. Không có câu đúng mốc một tuần; xem bảng Khởi động ở `_topic.md`.

### w1
id: 93361074-00ab-4b25-8660-8f171497068e
format: single_choice
version: 2
dok: 1
recall_from.kind: lesson
recall_from.lesson: thoi-tiet-va-thien-tai/giong-sam-va-set
prompt.en: Where does lightning often strike?
prompt.vi: Sét hay đánh vào đâu?
image.brief: Dùng lại hình `explore_cloud` ở bài `thoi-tiet-va-thien-tai/giong-sam-va-set`. Từ khoá tìm ảnh (EN): cumulonimbus anvil cloud tower
image.alt.en: A very tall storm cloud
image.alt.vi: Đám mây giông cao vút
hint.en: Think of what stands closest to the cloud.
hint.vi: Em nghĩ xem thứ gì đứng gần đám mây nhất nhé.
explanation_correct.en: Lightning strikes tall things, which are nearest the cloud.
explanation_correct.vi: Sét đánh vào vật cao, vì chúng gần đám mây nhất.
explanation_wrong.en: The lone tree is the tallest, so lightning picks it.
explanation_wrong.vi: Cây đứng một mình cao nhất, nên sét hay đánh vào đó.
> SK-063 (22/11): câu mới, ôn ý chính ba bài hai. Ba ảnh là ba lựa chọn của câu q3 bài hai (một đúng, hai sai, cùng vai như ở đó). Hình câu hỏi là đám mây giông của bài hai, không cho thấy sét đánh vào đâu.

#### option w1_tree
correct: true
label.en: a lone tree in a field
label.vi: cây đứng một mình giữa đồng
image.brief: Dùng lại hình `q3_tree` ở bài `thoi-tiet-va-thien-tai/giong-sam-va-set`. Từ khoá tìm ảnh (EN): lone tree field
image.alt.en: A lone tree in a field
image.alt.vi: Cây đứng một mình giữa đồng

#### option w1_bush
correct: false
feedback.en: The tall trees beside it are closer to the cloud.
feedback.vi: Hàng cây cao bên cạnh gần đám mây hơn.
label.en: a bush under tall trees
label.vi: bụi cây dưới hàng cây cao
image.brief: Dùng lại hình `q3_bush` ở bài `thoi-tiet-va-thien-tai/giong-sam-va-set`. Từ khoá tìm ảnh (EN): small bush under tall trees
image.alt.en: A small bush under tall trees
image.alt.vi: Bụi cây nhỏ dưới hàng cây cao

#### option w1_flowers
correct: false
feedback.en: The tall houses around are closer to the cloud.
feedback.vi: Những ngôi nhà cao xung quanh gần đám mây hơn.
label.en: a garden between tall houses
label.vi: vườn nhỏ giữa những nhà cao
image.brief: Dùng lại hình `q3_flowers` ở bài `thoi-tiet-va-thien-tai/giong-sam-va-set`. Từ khoá tìm ảnh (EN): flower bed between tall buildings
image.alt.en: A small garden between tall houses
image.alt.vi: Khu vườn nhỏ giữa những nhà cao
> SK-063 (22/11, theo ghi chú designer, lệch brief 2): nhãn và `alt` đổi cho khớp ảnh và câu q3 bài hai (trước: "flowers between tall houses" · "luống hoa giữa những nhà cao"). Chạy lại `tts` EN và VI cho nhãn và `alt` mới.

### w2
id: cea80182-29a5-4669-b083-88b639765669
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: be-mat-trai-dat/dong-dat-va-song-than
prompt.en: An earthquake under the sea can make a tsunami.
prompt.vi: Động đất dưới biển có thể gây sóng thần.
image.brief: Dùng lại hình `tray_sea` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): sea horizon fishing boat
image.alt.en: The wide blue sea
image.alt.vi: Biển xanh rộng
answer: true
hint.en: Remember the lesson about earthquakes and the sea.
hint.vi: Em nhớ lại bài về động đất và biển nhé.
> SK-047 (15/11, nháp AI): tên ô cũ "Tsunami" · "Sóng thần" trùng chữ của câu khẳng định. Gợi ý mới chỉ trỏ bài cần nhớ.
explanation_correct.en: Storms bring big waves too, but not tsunamis.
explanation_correct.vi: Bão cũng gây sóng lớn, nhưng không gây sóng thần.
explanation_wrong.en: A tsunami can start with a shake under the sea.
explanation_wrong.vi: Sóng thần có thể bắt đầu từ động đất dưới đáy biển.
feedback_false.en: A shake under the sea pushes lots of water.
feedback_false.vi: Đáy biển rung lắc đẩy rất nhiều nước lên.
> Câu giữ đúng chữ ý chính ba của bài `be-mat-trai-dat/dong-dat-va-song-than` ("An earthquake under the sea can make a tsunami."). SK-063: bài đó đang sửa Mục tiêu và phần an toàn; nếu ý chính ba đổi chữ thì sửa câu này cho khớp.
> Giải thích khi đúng tách sóng thần khỏi sóng lớn do bão; câu q3 bài này có lựa chọn "big waves" · "sóng biển lớn".
> [CẦN KIỂM] Bão gây sóng lớn và nước dâng do bão; sóng thần do động đất, núi lửa hay sạt lở dưới đáy biển. Hai hiện tượng khác nhau.

### w3
id: bfd49528-e316-4898-bc73-1330edfce1e7
format: true_false
version: 2
dok: 1
recall_from.kind: lesson
recall_from.lesson: thoi-tiet-va-thien-tai/nang-mua-gio-may
prompt.en: Trees make the wind by waving their branches.
prompt.vi: Cây tạo ra gió bằng cách vẫy cành.
image.brief: Dùng lại hình `tray_bending` ở bài `thoi-tiet-va-thien-tai/nang-mua-gio-may`. Từ khoá tìm ảnh (EN): palm trees bending wind
image.alt.en: Trees leaning in the wind
image.alt.vi: Hàng cây nghiêng trong gió
answer: false
hint.en: Think of wind that pushes clouds, far from trees.
hint.vi: Em nghĩ tới gió đẩy mây, xa mọi cái cây nhé.
> SK-047 (16/11, nháp AI, quét cùng loại): gợi ý cũ trỏ đúng lời Na ở câu q6 bài một, chính là câu khẳng định này; nhớ ra là có phán quyết. Gợi ý trỏ bằng chứng. `version` 2. SK-137 (08/12, K10): bằng chứng "ngoài biển" đổi thành "gió đẩy mây, xa cây" cho khớp bài một sau khi viết lại (bài một không còn nói chuyện gió ngoài biển).
explanation_correct.en: Wind is moving air, so it pushes the trees.
explanation_correct.vi: Gió là không khí chuyển động, nên gió đẩy cây lay động.
explanation_wrong.en: The wind moves the trees.
explanation_wrong.vi: Gió làm cây lay động.
feedback_true.en: Wind pushes clouds high up, where there are no trees.
feedback_true.vi: Gió đẩy mây trên cao, nơi không có cây nào.
> Câu giữ đúng chữ `statement` của `trees_make_wind`. Bài này dạy gió bão xoay tròn trên biển, nên bé cần chắc ý "gió là không khí chuyển động" trước.

## Học

> Câu hỏi trục: Where do typhoons start, and why do they fade? · Bão sinh ra ở đâu, và vì sao yếu dần?
> SK-137 (08/12): trục mới (Mục tiêu: "kể được bão sinh ra ở đâu, vì sao yếu dần"). Ô Biển ấm trả lời vế "ở đâu"; ô cuối Vào đất liền trả lời vế "vì sao yếu dần" (đất liền không có nước biển ấm nuôi bão, đồi núi làm gió yếu). Ô một mở bằng ngày mưa gió quen, rồi tới tên "bão" (K1, K3). Không đổi thứ tự ô.
> Năm ô: bốn ô tự nhiên, rồi ô "Cùng người lớn".
> - Bão: bão mang gió rất mạnh, mưa rất to. Ví dụ một nhắc lại Explorer *Thời tiết và các mùa* bài 1 (trời mưa, trời có gió), một câu, mức thấy. Ví dụ hai, ba, bốn là G5: cùng một loại gió xoáy, gần châu Mỹ gọi là hurricane, gần Ấn Độ và Ô-xtrây-li-a gọi là cyclone; bão vào miền Trung nước ta đứng cạnh, không là ví dụ duy nhất.
> - Biển ấm (ý chính một). Ví dụ bốn là câu duy nhất về người dự báo thời tiết (SK-063 bảng B).
> - Mắt bão (ý chính hai). Ô **không** nói "mắt bão đi qua rồi gió mạnh lại tới" như bản trước: câu q6 để bé tự suy ra từ ô này và ô "Vào đất liền" (bão di chuyển).
> - Vào đất liền (ý chính ba). Ví dụ bốn (bão vẫn gây mưa to trong đất liền) mở đường cho bài bốn (lũ) và bài năm (sạt lở).
> - Cùng người lớn: các câu an toàn khi có bão của bài lưu kho `an-toan-khi-co-bao-lu` (ý chính một, hai). Câu về dây điện, nước lũ ở ô "Cùng người lớn" bài bốn.
> Bỏ ô "Mùa mưa bão" và ô "Dự báo" của bản trước. Không có bản đồ (`_topic.md`, Quy ước hình mục năm).

### explore
id: 418f156f-065f-46ad-9ff1-d7dfd8eb9f05
type: explore_groups
version: 2
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen
> SK-063: `version` 2 (năm nhóm, chữ mới).

#### group explore_storm
label.en: Typhoon
label.vi: Bão
color: do_son
sentence.en: Some storms bring strong wind, heavy rain and big waves.
sentence.vi: Có những cơn bão mang gió mạnh, mưa to và sóng lớn.
image.brief: [hình vẽ] Một làng quê ven biển Việt Nam trong cơn bão, nhìn từ xa: mưa trắng xoá, hàng dừa và bụi tre nghiêng rạp theo một hướng, biển phía xa nổi sóng bạc đầu, mây xám đen kín trời; nhà mái ngói vẫn nguyên vẹn, cửa đóng kín; không có người, không có con vật, không có nhà đổ, không có mái tốc, không có cây đổ, không có chữ. Câu q1 (hình câu hỏi), từ typhoon; thẻ q2_storm bài bốn, câu w2 bài năm (hình câu hỏi) dùng lại hình này.
image.alt.en: A seaside village in a storm
image.alt.vi: Làng ven biển trong cơn bão
examples.1.en: like rainy, windy days, but far stronger
examples.1.vi: như ngày mưa gió, nhưng mạnh hơn rất nhiều
examples.2.en: near America, the same storm is a hurricane
examples.2.vi: gần châu Mỹ, cũng cơn bão ấy gọi là hurricane
examples.3.en: so where do typhoons start?
examples.3.vi: vậy bão sinh ra ở đâu?
> SK-137 (08/12): ba ví dụ (trước bốn, K15); bỏ `cyclone` và "miền Trung" (K14: bốn tên gọi và hai nơi một ô là K2). G5 vẫn đủ ở bài: hurricane (châu Mỹ) đứng cạnh câu q5; "typhoon" là tên ở vùng biển gần nước ta (hint q5 nhắc "far from Vietnam"); thẻ thưởng "Tên của bão" có Việt Nam góp tên. Ví dụ ba là câu hỏi dẫn (K5) sang ô Biển ấm. Câu chính ô một nay tả bằng lời thường ("some storms…"), nhắc cả sóng lớn để câu q3 có chỗ dạy (K10).
> Hình giữ như SK-038 (hình vẽ đã có), chỉ sửa danh sách chỗ dùng lại.
> G5 (Duy chốt 22/11): ví dụ hai, ba là bão ở các biển ấm khác; ví dụ bốn (miền Trung) đứng cạnh. Câu q5 hỏi lại ý "cùng một loại bão, mỗi nơi một tên".
> [CẦN KIỂM] Tên gọi: typhoon ở Tây Bắc Thái Bình Dương (gần Việt Nam, Phi-líp-pin, Nhật Bản); hurricane ở Đại Tây Dương và Đông Bắc Thái Bình Dương (gần châu Mỹ); cyclone ở Ấn Độ Dương và Nam Thái Bình Dương (gần Ấn Độ, Ô-xtrây-li-a). Miền Trung Việt Nam năm nào cũng chịu ảnh hưởng của vài cơn bão hoặc áp thấp nhiệt đới.
> Nghe thử giọng VI đọc "hurricane", "cyclone", "Ô-xtrây-li-a"; nếu lạ, dev thêm vào `READINGS`. Chữ VI giữ tên tiếng Anh vì đó chính là điều bé học (cùng một thứ, ba tên).

#### group explore_season
label.en: Warm sea
label.vi: Biển ấm
color: cham
sentence.en: Typhoons start over warm seas.
sentence.vi: Bão sinh ra trên vùng biển ấm.
image.brief: Dùng lại hình `q1_storm` ở bài `khung-long/vi-sao-khung-long-bien-mat`. Từ khoá tìm ảnh (EN): cyclone eye from space ocean
image.alt.en: A big storm seen from space
image.alt.vi: Cơn bão lớn nhìn từ vũ trụ
examples.1.en: warm air rises, like steam from a pot
examples.1.vi: không khí ấm bốc lên, như hơi nước bốc từ cái nồi
examples.2.en: clouds gather and begin to spin
examples.2.vi: mây tụ lại và bắt đầu xoay tròn
examples.3.en: warm water keeps feeding the storm
examples.3.vi: nước biển ấm cứ nuôi cơn bão lớn dần
> SK-137 (08/12): ba ví dụ; bỏ "forecasters watch them on satellite pictures" (K14: `forecaster`, `satellite`; K15). K4: hơi ấm ẩm bốc lên trên biển như hơi nước bốc từ nồi. Ví dụ ba là lý do cho câu q1, q4 và ô Vào đất liền ("land has no warm water to feed it").
> [CẦN KIỂM] So sánh mới: không khí ấm, ẩm trên mặt biển bốc lên giống hơi nước bốc lên từ nồi nước nóng (đúng ở điểm "ấm bốc lên"; biển bốc hơi chậm hơn nồi rất nhiều).
> Giữ key `explore_season` (ô "Mùa mưa bão" cũ) để file chọn ảnh không đổi; ảnh giữ nguyên (cơn bão ở Nam Đại Tây Dương chụp từ Trạm vũ trụ quốc tế, chỉ thấy mây và biển, không thấy đất liền).
> SK-137 (08/12): ý "người dự báo" (SK-063 bảng B) bỏ khỏi bài vì K14; chủ đề khác không đòi.
> [CẦN KIỂM] Không khí ấm, ẩm trên biển bốc lên, mây tụ lại và bắt đầu xoay; nước biển ấm cung cấp hơi ấm, hơi nước giúp bão mạnh dần.

#### group explore_eye
label.en: The eye
label.vi: Mắt bão
color: vang_hoe
sentence.en: Strong winds spin around a calm middle. We call it the eye.
sentence.vi: Gió rất mạnh xoay quanh một vùng giữa lặng gió. Ta gọi đó là mắt bão.
image.brief: [hình vẽ] Một cơn bão nhìn từ trên cao xuống, vẽ đơn giản như sơ đồ: những dải mây trắng xoáy tròn quanh một vùng tròn nhỏ trời quang ở giữa, nền là biển xanh; không có đất liền, không có bản đồ, không có mũi tên, không có chữ. Cùng ý với ảnh ô "Biển ấm" nhưng đơn giản hơn để thấy rõ mắt bão. Câu q3 (hình câu hỏi), từ eye và thẻ thưởng dùng lại hình này.
image.alt.en: A storm from above, calm in the middle
image.alt.vi: Cơn bão nhìn từ trên cao, ở giữa trời quang
examples.1.en: like the still centre of a spinning wheel
examples.1.vi: như tâm đứng yên của một bánh xe đang quay
examples.2.en: inside the eye, the wind is calm
examples.2.vi: trong mắt bão, gió lặng
examples.3.en: the strongest wind spins right around it
examples.3.vi: gió mạnh nhất xoay sát quanh mắt bão
> SK-137 (08/12): ba ví dụ (trước bốn); K3: câu chính tả trước ("a calm middle"), tên "eye" sau; K4: so sánh bánh xe quay (tâm đứng yên, vành quay nhanh); bỏ "the sky there can look clear".
> [CẦN KIỂM] So sánh mới: chỗ lặng ở giữa xoáy giống tâm đứng yên của bánh xe đang quay (đúng ở điểm "tâm ít chuyển động, vành quay mạnh"; mắt bão không phải trục cố định).
> Hình giữ như SK-038 (hình vẽ đã có).
> SK-063: bỏ hai ví dụ cũ "then strong wind comes back", "it can blow from the other side": hai ví dụ đó gần như là lời giải của câu q6 mới. Bé tự nối: mắt bão ở giữa, quanh mắt là vòng gió mạnh nhất, bão di chuyển (ô "Vào đất liền").
> [CẦN KIỂM] như `calm_means_storm_over` ở `_topic.md`.

#### group explore_land
label.en: Over land
label.vi: Vào đất liền
color: gi_dong
sentence.en: Over land, a typhoon slowly gets weaker.
sentence.vi: Vào đất liền, bão yếu dần.
image.brief: [hình vẽ] Nhìn từ bờ biển vào đất liền: một vòng mây bão đã thưa và rách ra, trôi qua những dãy đồi xanh, mưa xám rơi trên đồi; biển chỉ thấy một dải ở mép dưới; nhà cửa nguyên vẹn, cửa đóng; không phải bản đồ, không có mũi tên, không có người, không có chữ. Khác hình câu q4 (câu q4 là một tranh dài có cả biển, bờ biển, vùng núi).
image.alt.en: A weak storm over green hills
image.alt.vi: Cơn bão đã yếu trôi qua đồi xanh
examples.1.en: a typhoon moves from the sea onto land
examples.1.vi: bão di chuyển từ biển vào đất liền
examples.2.en: land has no warm water to feed it
examples.2.vi: đất liền không có nước biển ấm nuôi bão
examples.3.en: hills and mountains slow its winds
examples.3.vi: đồi núi làm gió bão yếu đi
> Ô mới (SK-063). Ví dụ một là bằng chứng bé cần cho câu q6 (bão di chuyển, nên mắt bão đi qua chỗ mình rồi đi tiếp). SK-137 (08/12): bỏ ví dụ bốn cũ "it can still bring heavy rain inland" (trái câu chính "gets weaker", K2; K15). Câu w2 bài năm đã đổi theo (không còn "heavy rain can still soak the hills").
> [CẦN KIỂM] như ghi chú ở ý chính ba.

#### group explore_grown_up
label.en: With grown-ups
label.vi: Cùng người lớn
color: nau_dat
sentence.en: In a typhoon, stay indoors with a grown-up.
sentence.vi: Khi có bão, em ở trong nhà cùng người lớn.
image.brief: Dùng lại hình `explore_inside` ở bài `thoi-tiet-va-thien-tai/an-toan-khi-co-bao-lu`.
image.alt.en: A child playing in the middle of a room
image.alt.vi: Bạn nhỏ chơi ở giữa căn phòng
examples.1.en: help bring things inside early
examples.1.vi: giúp cất đồ vào nhà từ sớm
examples.2.en: stay away from glass windows
examples.2.vi: tránh xa cửa kính
examples.3.en: keep a torch ready
examples.3.vi: để sẵn đèn pin
> Ô "Cùng người lớn" (G3): câu an toàn của bài lưu kho `an-toan-khi-co-bao-lu` (ý chính một, hai, ô "Ở trong nhà"). Không câu Khởi động, Quiz nào hỏi về an toàn. Ô không nói "gió lặng chưa chắc bão đã qua" (sẽ lộ câu q6).
> Hình dùng lại hình vẽ của bài lưu kho (bạn nhỏ chơi ở phòng giữa nhà). Hình đó chỉ có một bạn nhỏ; designer thấy cần thì vẽ thêm người lớn ngồi cạnh (vẽ từ phía sau), ghi vào file chọn ảnh.
> [CẦN KIỂM] Lời khuyên khi có bão theo khuyến cáo hiện hành của cơ quan phòng chống thiên tai Việt Nam (như mục An toàn ở `_topic.md`).

### new_words
id: 72978941-138e-46b8-b2dc-1a2d55eba512
type: word_list
version: 3
title.en: New words
title.vi: Từ mới
term_keys: typhoon, eye, hurricane
> SK-063: `version` 2 (ba từ core mới; storm, season, forecast bỏ). SK-137 (08/12): `version` 3; `spin` và `calm` bỏ (từ thường, K14), `hurricane` lên core (câu q5 hỏi).

## Chơi

> Xếp vào hai giỏ cùng lúc (`sort_into_groups`, SK-079 lượt 4, 29/11, nháp AI; thay khay `build_tray` đã bỏ ở SK-078). Bé xếp tám thẻ vào hai giỏ: "Giúp bão mạnh lên" (biển xanh ấm áp, nắng sưởi ấm mặt biển, mây chồng chất, mây mưa trên biển, mây xoáy tròn; ý chính một, hai) và "Làm bão yếu đi" (núi cao, biển băng giá, sa mạc khô; ý chính ba). Thẻ sai không vào giỏ; xếp hết tám thẻ là xong. Đúng đề xuất của bảng rà SK-079 (2 giỏ, 5·3).
> - **Chia giỏ lại** (PM chốt qua đêm, Duy xem lại): nhóm `limit` cũ "Không giúp bão lớn lên" là ý chính ba (vào đất liền, xa biển ấm thì bão yếu dần), không phải bẫy, nên thành giỏ thật (SK-071 Quyết định 2, SK-079 mục B). Ba nhóm `required` cũ (biển ấm, mây mưa, gió xoáy) gộp thành một giỏ, vì nhóm gió xoáy chỉ có một món và ba nhóm cùng là "thứ nuôi bão". Không bỏ thẻ nào: tám món của kệ cũ đều là thẻ.
> - Kệ mới của SK-063 giữ nguyên tám món (kệ cũ hơn "Bão mang tới những gì?" đã bỏ; ý "bão mang gió mạnh, mưa to, sóng lớn" ở câu q3). Cả kệ là ảnh chụp (Quy ước hình mục hai ở `_topic.md`). Ảnh vệ tinh chỉ thấy mây và biển.
> - Nhãn tám thẻ tả vật, không có chữ "mạnh", "yếu", "stronger", "weaker": giữ nguyên, không chạy lại `tts` cho nhãn.

### tray
id: 25445c0d-664f-4e81-824d-bbfa92440e4f
type: sort_into_groups
version: 3
prompt.en: What makes a typhoon stronger? What makes it weaker?
prompt.vi: Điều gì làm bão mạnh lên? Điều gì làm bão yếu đi?
messages.start.en: Does each one make a typhoon stronger or weaker?
messages.start.vi: Mỗi thứ làm cơn bão mạnh lên hay yếu đi?
> 29/11 (SK-079, Duy chốt: màn giỏ Discoverer chỉ tự đọc `start`): `start` cũ "Think about warm water, cold water and land." đứng một mình không nói bé phải làm gì (cần `prompt`). Câu mới chín từ EN, nói đủ việc và tiêu chí. Chữ mới, cần clip.
messages.done.en: Great! Warm seas feed typhoons. Land and cold seas weaken them.
messages.done.vi: Tuyệt! Biển ấm nuôi bão lớn. Đất liền và biển lạnh làm bão yếu đi.
> `prompt` hai câu năm và bốn từ (nêu hai câu hỏi của bài, như bài năm), `start` tám từ, không nêu tên giỏ. `done` hai câu năm và sáu từ, nhắc ý chính một và ba. `done` là chữ mới: `balanced` cũ ("These three help a typhoon grow.") sai khi màn có cả thứ làm bão yếu đi. **Chạy lại `tts`** cho `prompt`, `start`, `done`.
> Bỏ `capacity`, `success_when`, `messages.full`, `messages.has_limited`, `messages.missing.*`, bốn nhóm cũ (`tray_warm`, `tray_clouds`, `tray_spin`, `tray_not`; nhóm không có hình, không bài nào trỏ, đã grep toàn `content/`).
> [CẦN KIỂM] Biển lạnh làm bão yếu đi (bão cần nước biển ấm khoảng hai mươi sáu độ trở lên); sa mạc khô, núi cao là đất liền, không có hơi nước ấm từ biển. Chữ cho trẻ không đưa số.

#### group tray_stronger
label.en: Makes it stronger
label.vi: Giúp bão mạnh lên
color: cham
image.brief: Dùng lại hình `q3_wind`. Từ khoá tìm ảnh (EN): palm trees bending storm wind beach
image.alt.en: Palm trees bending in strong wind
image.alt.vi: Hàng dừa cong rạp trong gió mạnh
> Ảnh giỏ: hàng dừa cong rạp trong gió bão (lựa chọn đúng `q3_wind` của câu q3), cho thấy bão đang mạnh. Không lấy ô Học: ô "Biển ấm" là ảnh `q1_storm` trùng thẻ mây xoáy tròn (và đã bốn chỗ); ô "Bão", ô "Mắt bão" đã ba, bốn chỗ; ảnh `q5` (bão chụp từ vũ trụ) giống thẻ mây xoáy tròn quá. Câu q3 hỏi bão mang tới gì; bé thấy hàng dừa ở giỏ trước đó không lộ thêm đáp án (gió mạnh là điều bé đã học ở ô "Bão"). Màu chàm như ô "Biển ấm".

#### group tray_weaker
label.en: Makes it weaker
label.vi: Làm bão yếu đi
color: gi_dong
image.brief: Dùng lại hình `explore_land`.
image.alt.en: A weak storm over green hills
image.alt.vi: Cơn bão đã yếu trôi qua đồi xanh
> Ảnh giỏ lấy ô Học "Vào đất liền" (hình vẽ cơn bão đã thưa trôi qua đồi xanh), đúng ý chính ba; màu gỉ đồng như ô đó. Khác ảnh thẻ núi cao (ảnh chụp một ngọn núi xanh, không có mây bão). Hai giỏ khác kiểu hình (một ảnh chụp, một hình vẽ), như các lượt trước.
> Hai tên giỏ là hai vế của câu hỏi bài (Mục tiêu "vì sao yếu dần"), mỗi tên dưới hai mươi ký tự. "It" trên giỏ EN là cơn bão của câu `prompt`.

#### item tray_warm_water
label.en: Warm blue sea
label.vi: Biển xanh ấm áp
group: tray_stronger
image.brief: Dùng lại hình `tray_sea` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): sea horizon fishing boat
image.alt.en: The wide blue sea
image.alt.vi: Biển xanh rộng
feedback.en: Is this sea water warm or cold?
feedback.vi: Nước biển này ấm hay lạnh?

#### item tray_mountains
label.en: High mountains
label.vi: Núi cao
group: tray_weaker
image.brief: Dùng lại hình `q1_mountain` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): mountain green clouds peak
image.alt.en: A green mountain
image.alt.vi: Ngọn núi xanh
feedback.en: Is there any warm sea water up here?
feedback.vi: Trên núi cao có nước biển ấm không?

#### item tray_cloud_tower
label.en: Clouds piling up
label.vi: Mây chồng chất
group: tray_stronger
feedback.en: Warm, wet air rises here. What does it build?
feedback.vi: Hơi nước ấm bốc lên ở đây. Nó tạo thành gì?
image.brief: [ảnh] Nhiều đám mây trắng vươn cao chồng lên nhau trên một vùng biển nhiệt đới lặng, nắng chiếu, nhìn từ mặt biển ra xa; chưa có mưa; không thấy đất liền, đảo, tàu thuyền gần, không có người, không có chữ. Câu q2 dùng lại ảnh này làm hình câu hỏi. Từ khoá tìm ảnh (EN): towering cumulus clouds over tropical ocean
image.alt.en: Tall clouds piling up over the sea
image.alt.vi: Mây chồng chất trên mặt biển
> Designer 22/11: sau mây còn bóng đảo rất mờ ở chân trời, trước là dải rạn thấp (brief ghi không đảo). Biên tập kiểm 22/11: `alt` và nhãn vẫn đúng với ảnh, giữ; không đổi chữ bé nghe.

#### item tray_sunny_sea
label.en: Sun warming the sea
label.vi: Nắng sưởi ấm mặt biển
group: tray_stronger
image.brief: [ảnh] Mặt biển nhiệt đới xanh lấp lánh dưới nắng trưa, trời trong, nhìn từ bờ cát ra; không thấy đĩa Mặt Trời chói trong khung (chỉ thấy nắng trên mặt nước); không có người, thuyền, đảo, không có chữ. Từ khoá tìm ảnh (EN): tropical sea sparkling sunlight noon
image.alt.en: Sunlight sparkling on a warm sea
image.alt.vi: Nắng lấp lánh trên mặt biển ấm
feedback.en: What does the hot sun do to the water?
feedback.vi: Nắng nóng chiếu xuống thì nước biển thế nào?

#### item tray_ice
label.en: Icy cold sea
label.vi: Biển băng giá
group: tray_weaker
image.brief: [ảnh] Mặt biển lạnh có nhiều tảng băng trôi và băng vụn, trời xám, chụp từ xa; không có con vật (gấu, chim cánh cụt), không có tàu, người, chữ. Câu q1 không dùng ảnh này. Từ khoá tìm ảnh (EN): sea ice floating cold ocean
image.alt.en: A cold sea with floating ice
image.alt.vi: Biển lạnh có băng trôi
feedback.en: Look at the ice. Is this water warm?
feedback.vi: Em nhìn băng kìa. Nước ở đây có ấm không?

#### item tray_rain_clouds
label.en: Rain clouds at sea
label.vi: Mây mưa trên biển
group: tray_stronger
feedback.en: Where do these clouds get their water from?
feedback.vi: Những đám mây này lấy nước từ đâu?
image.brief: [ảnh] Một đám mây đen trên biển, dưới chân mây là màn mưa xám rơi xuống mặt nước, chụp từ rất xa; không thấy đất liền, không có tàu, người, chữ; không có tia sét. Từ khoá tìm ảnh (EN): rain shower over ocean distant
image.alt.en: Rain falling from a cloud over the sea
image.alt.vi: Mưa rơi từ đám mây trên biển
> Designer 22/11 (lệch brief 4): màn mưa xám đổ xuống biển lúc hoàng hôn, mây không đen. Biên tập kiểm 22/11: `alt` và nhãn "Rain clouds at sea" · "Mây mưa trên biển" vẫn đúng với ảnh (thấy rõ màn mưa từ mây rơi xuống biển), giữ; không đổi chữ bé nghe.

#### item tray_desert
label.en: Dry desert
label.vi: Sa mạc khô
group: tray_weaker
image.brief: [ảnh] Những đồi cát vàng trong sa mạc dưới trời xanh không mây, chụp từ xa; không có người, lạc đà, xe, dấu chân rõ, không có chữ. Từ khoá tìm ảnh (EN): sand dunes desert blue sky
image.alt.en: Sand dunes in a dry desert
image.alt.vi: Đồi cát trong sa mạc khô
feedback.en: Can a typhoon find warm sea water here?
feedback.vi: Ở sa mạc này có nước biển ấm không?

#### item tray_swirl
label.en: Swirling clouds
label.vi: Mây xoáy tròn
group: tray_stronger
image.brief: Dùng lại hình `q1_storm` ở bài `khung-long/vi-sao-khung-long-bien-mat`. Từ khoá tìm ảnh (EN): cyclone eye from space ocean
image.alt.en: A big storm seen from space
image.alt.vi: Cơn bão lớn nhìn từ vũ trụ
feedback.en: Look at the spin. Is it over sea or land?
feedback.vi: Em nhìn vòng xoáy nhé. Nó đang ở trên biển hay đất liền?
> `feedback` tám thẻ bảy tới mười từ EN, hỏi điều thấy trong ảnh (nước ấm hay lạnh, có nước biển ấm không, mây lấy nước từ đâu, vòng xoáy ở trên biển hay đất liền), không có chữ của tên giỏ đúng: không "stronger", "strong", "weaker", "weak"; VI không "mạnh", "yếu", "giúp", "làm". Câu thẻ "Clouds piling up" ứng với ví dụ một, hai của ô "Biển ấm" ("warm, wet air rises fast", "clouds gather and begin to spin"). Không câu nào nói thẳng "biển ấm nuôi bão" (đó là lời `done`).
> [CẦN KIỂM] Mây giông, mây mưa trên biển nhiệt đới hình thành từ hơi nước bốc lên từ mặt biển ấm (cách nói giản lược).

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 2, 2, 2, 3 (Discoverer 2·3·1). Bốn format: `single_choice` (q1, q4), `fill_blank_bank` (q2), `multi_choice` (q3, ba đáp án đúng), `true_false` (q5 Đúng, q6 Sai). Mọi câu có hình ở câu hỏi; mọi lựa chọn, mọi thẻ từ có hình.
> SK-063: cả sáu câu viết lại, giữ key và `id`, tăng `version`. Không câu nào hỏi về an toàn, mùa bão hay dự báo.
> Vai của hình: biển (`tray_sea`) đúng ở kệ Chơi và câu q1; núi (`tray_mountain`) sai ở kệ (làm bão yếu đi) và câu q1 (không sinh ra bão), cùng vai. Không hai câu nào dùng chung một hình lựa chọn.

### q1
id: dcff8286-12a6-4f68-9872-cbe5d0918e86
format: single_choice
version: 2
dok: 1
prompt.en: Where does a typhoon start?
prompt.vi: Bão sinh ra ở đâu?
image.brief: Dùng lại hình `explore_storm`.
image.alt.en: A seaside village in a storm
image.alt.vi: Làng ven biển trong cơn bão
hint.en: Think of the typhoon photo taken from space.
hint.vi: Em nghĩ tới tấm ảnh cơn bão chụp từ vũ trụ nhé.
explanation_correct.en: Warm sea water feeds it, so it grows strong.
explanation_correct.vi: Nước biển ấm nuôi bão, nên bão lớn mạnh dần.
explanation_wrong.en: Typhoons start over the sea, where warm water feeds them.
explanation_wrong.vi: Bão sinh ra trên biển, nơi nước ấm nuôi bão.
> SK-063: câu mới (câu cũ hỏi mùa bão), nhớ lại ý chính một. Gợi ý trỏ ảnh ô "Biển ấm" (chỉ thấy mây và biển), bằng chứng chứ không phải câu của ô. Ba ảnh nơi chốn của *Đất và nước trên Trái Đất*, cùng ảnh chụp; hình câu hỏi là cảnh bão ở làng ven biển, không cho thấy bão sinh ra ở đâu.
> Key lựa chọn mới; `q1_dry`, `q1_rainy`, `q1_whole_year` bỏ (hình vẽ cánh đồng ba mùa không còn dùng).

#### option q1_sea
correct: true
label.en: over the sea
label.vi: trên biển
image.brief: Dùng lại hình `tray_sea` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): sea horizon fishing boat
image.alt.en: The wide blue sea
image.alt.vi: Biển xanh rộng

#### option q1_mountain
correct: false
feedback.en: Mountains slow typhoons down; they cannot start one.
feedback.vi: Núi làm bão yếu đi, núi không sinh ra bão.
label.en: over a mountain
label.vi: trên núi
image.brief: Dùng lại hình `q1_mountain` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): mountain green clouds peak
image.alt.en: A green mountain
image.alt.vi: Ngọn núi xanh

#### option q1_forest
correct: false
feedback.en: A forest is on land, far from warm water.
feedback.vi: Rừng ở trên đất liền, xa nước biển ấm.
label.en: over a forest
label.vi: trên rừng
image.brief: Dùng lại hình `w1_forest` ở bài `thoi-tiet-va-thien-tai/lu-lut-va-han-han`. Từ khoá tìm ảnh (EN): forest green canopy aerial
image.alt.en: A green forest
image.alt.vi: Khu rừng xanh

### q2
id: 8bd3bac7-0207-40ab-9f16-375ca18bd8b7
format: fill_blank_bank
version: 3
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `tray_cloud_tower`. Từ khoá tìm ảnh (EN): towering cumulus clouds over tropical ocean
image.alt.en: Tall clouds piling up over the sea
image.alt.vi: Mây chồng chất trên mặt biển
sentence.en: This storm spins over the warm sea for days. It is a {1}.
sentence.vi: Cơn gió xoáy này quay trên biển ấm suốt mấy ngày. Đó là {1}.
answers: q2_typhoon
hint.en: Think of the spinning clouds in the space photo.
hint.vi: Em nghĩ tới những đám mây xoáy trong tấm ảnh chụp từ vũ trụ nhé.
explanation_correct.en: Over warm seas, the spinning clouds grow into a typhoon.
explanation_correct.vi: Trên biển ấm, mây xoáy lớn dần thành bão.
explanation_wrong.en: Warm seas feed a giant spinning storm: a typhoon.
explanation_wrong.vi: Biển ấm nuôi cơn gió xoáy khổng lồ: đó là bão.
> SK-063: câu Từ mới điền từ core `typhoon` (từ core của bài đổi thành typhoon, eye, spin); `version` 3; ba thẻ cũ (storm, sunny day, rainbow) bỏ. Câu không chứa gốc từ "typhoon". Ba thẻ cùng danh từ đếm được số ít, đọc xuôi với "A …"; cùng là ảnh chụp. Hai thẻ sai là hai thứ có gió (giông của bài hai, gió nhẹ), có sức hút.
> Hình câu hỏi là mây chồng chất trên biển (ở A2 hình này ẩn vì mọi thẻ từ có hình).
> [CẦN KIỂM] Bão thường rộng hàng trăm cây số; một cơn giông thường rộng vài tới vài chục cây số.

#### bank q2_typhoon
label.en: typhoon
label.vi: bão
image.brief: Dùng lại hình `q1_storm` ở bài `khung-long/vi-sao-khung-long-bien-mat`. Từ khoá tìm ảnh (EN): cyclone eye from space ocean
image.alt.en: Swirling clouds over the sea, seen from space
image.alt.vi: Mây xoáy trên biển, nhìn từ vũ trụ
> `alt` không có chữ "storm" (đáp án), như thẻ cũ.

#### bank q2_thunderstorm
label.en: thunderstorm
label.vi: giông
feedback.en: A thunderstorm is one tall cloud, not a giant swirl.
feedback.vi: Giông là một đám mây cao, không xoáy khổng lồ.
image.brief: Dùng lại hình `explore_cloud` ở bài `thoi-tiet-va-thien-tai/giong-sam-va-set`. Từ khoá tìm ảnh (EN): cumulonimbus anvil cloud tower
image.alt.en: A very tall storm cloud
image.alt.vi: Đám mây giông cao vút

#### bank q2_breeze
label.en: breeze
label.vi: gió nhẹ
feedback.en: A breeze is a gentle wind, not a giant storm.
feedback.vi: Gió nhẹ thổi êm, không phải bão khổng lồ.
image.brief: Dùng lại hình `w1` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): rice field wind waves Vietnam
image.alt.en: Wind blowing over a rice field
image.alt.vi: Gió thổi trên cánh đồng lúa

### q3
id: f59429bf-3e41-4ddf-94fc-2b800f938b20
format: multi_choice
version: 3
dok: 2
prompt.en: What can a typhoon bring?
prompt.vi: Bão có thể mang tới những gì?
instruction.en: Pick the right answer or answers.
instruction.vi: Chọn đáp án đúng, có thể hơn một.
image.brief: Dùng lại hình `explore_eye`.
image.alt.en: A storm from above, calm in the middle
image.alt.vi: Cơn bão nhìn từ trên cao, ở giữa trời quang
hint.en: Think of a stormy day at the seaside.
hint.vi: Em nghĩ tới một ngày bão ở bờ biển nhé.
explanation_correct.en: Strong wind pushes the sea, so big waves rise.
explanation_correct.vi: Gió mạnh đẩy nước biển, nên sóng lớn nổi lên.
explanation_wrong.en: Typhoons bring wind, rain and waves, not lava.
explanation_wrong.vi: Bão mang gió, mưa và sóng, không mang dung nham.
> SK-063: câu mới (câu cũ hỏi cách biết tin bão, là ý dự báo), `version` 3. Ba đáp án đúng (luật phân bố MC của chủ đề, `_topic.md`). DOK 2: tách điều bão mang tới khỏi điều do núi lửa (chủ đề *Bề mặt Trái Đất*); "sóng lớn" bé suy ra từ gió mạnh trên biển (câu w2 đã nhắc "bão cũng gây sóng lớn").
> Năm ảnh chụp cùng cỡ cảnh. Nhãn cùng dạng cụm danh từ ngắn. Gợi ý không nhắc chữ của nhãn đáp án.

#### option q3_wind
correct: true
label.en: strong wind
label.vi: gió rất mạnh
image.brief: [ảnh] Hàng dừa bên bờ biển cong rạp theo một hướng trong gió bão, lá bay ngang, trời xám, mưa nhẹ; không có cây gãy, nhà đổ, người, xe, không có chữ. Từ khoá tìm ảnh (EN): palm trees bending storm wind beach
image.alt.en: Palm trees bending in strong wind
image.alt.vi: Hàng dừa cong rạp trong gió mạnh

#### option q3_rain
correct: true
label.en: heavy rain
label.vi: mưa rất to
image.brief: Dùng lại hình `q1_rain` ở bài `be-mat-trai-dat/nui-lua`. Từ khoá tìm ảnh (EN): heavy rain house garden
image.alt.en: Heavy rain falling
image.alt.vi: Mưa to đang rơi

#### option q3_lava
correct: false
feedback.en: Lava comes from volcanoes, not from typhoons.
feedback.vi: Dung nham trào ra từ núi lửa, không do bão.
label.en: lava
label.vi: dung nham
image.brief: Dùng lại hình `q4_slope` ở bài `be-mat-trai-dat/nui-lua`. Từ khoá tìm ảnh (EN): lava flow volcano slope
image.alt.en: Red-hot lava on a volcano
image.alt.vi: Dung nham đỏ rực trên sườn núi lửa

#### option q3_waves
correct: true
label.en: big waves
label.vi: sóng biển lớn
image.brief: [ảnh] Những con sóng lớn bạc đầu trên biển động dưới trời xám, chụp từ xa trên bờ cao; không có tàu thuyền, người, công trình, không có chữ. Từ khoá tìm ảnh (EN): rough sea big waves stormy sky
image.alt.en: Big waves on a rough sea
image.alt.vi: Sóng lớn trên biển động

#### option q3_ash
correct: false
feedback.en: Ash rises from volcanoes, not from storms.
feedback.vi: Tro bay lên từ núi lửa, không do bão.
label.en: volcano ash
label.vi: tro núi lửa
image.brief: Dùng lại hình `q4_ash` ở bài `be-mat-trai-dat/nui-lua`. Từ khoá tìm ảnh (EN): ash plume volcano distant
image.alt.en: Grey ash rising into the sky
image.alt.vi: Tro xám bay lên trời

### q4
id: 771cdfa5-34fc-4101-b910-b18d1e99688e
format: single_choice
version: 2
dok: 2
prompt.en: Where will this typhoon be weakest?
prompt.vi: Cơn bão này sẽ yếu nhất ở đâu?
image.brief: [hình vẽ] Một tranh phong cảnh dài vẽ nhìn nghiêng từ xa: bên trái là biển ấm xanh, ở giữa là bờ biển có bãi cát và vài mái nhà nhỏ, bên phải là dãy núi cao xanh; một vòng mây bão xoáy tròn (nhìn chéo) đang ở trên biển phía trái; không phải bản đồ, không có tên nơi chốn, không có mũi tên, không có người, không có chữ. Ba lựa chọn là ba bản của tranh này.
image.alt.en: A typhoon over the sea, with a coast and mountains
image.alt.vi: Cơn bão trên biển, có bờ biển và núi cao
hint.en: Think of what feeds a typhoon.
hint.vi: Em nghĩ xem điều gì nuôi cơn bão nhé.
explanation_correct.en: No warm sea water there, and mountains slow its winds.
explanation_correct.vi: Ở đó không có nước biển ấm, và núi làm gió bão yếu đi.
explanation_wrong.en: Over the mountains, far from warm water, it is weakest.
explanation_wrong.vi: Trên vùng núi, xa nước biển ấm, bão yếu nhất.
> SK-063: câu mới (câu cũ so ba cảnh khoảng sân), `version` 2. DOK 2: dự đoán từ ý chính ba (đất liền không có nước biển ấm, đồi núi làm gió yếu đi). Như câu q4 bài bốn: ba bản của một tranh, mỗi bản đánh dấu một chỗ bằng vầng sáng vàng nhạt; nhãn gọi tên chỗ, không gọi vị trí trong hình.
> Key lựa chọn mới; `q4_light`, `q4_breezy`, `q4_storm` bỏ. Bài lưu kho `an-toan-khi-co-bao-lu` còn trỏ `q4_storm` (xem Ghi chú cho hoạ sĩ).
> [CẦN KIỂM] Bão thường yếu nhanh khi vào sâu đất liền, nhất là qua vùng núi (cách nói giản lược).

#### option q4_sea
correct: false
feedback.en: Over the warm sea, a typhoon can keep growing.
feedback.vi: Trên biển ấm, bão còn có thể mạnh thêm.
label.en: over the warm sea
label.vi: trên biển ấm
image.brief: [hình vẽ] Cùng tranh câu q4; vùng biển ấm bên trái được đánh dấu bằng một vầng sáng vàng nhạt, hai chỗ kia giữ màu thường; không có chữ, không có mũi tên.
image.alt.en: The picture, with the warm sea marked
image.alt.vi: Bức tranh, đánh dấu vùng biển ấm

#### option q4_coast
correct: false
feedback.en: At the coast, it has only just left the sea.
feedback.vi: Ở bờ biển, bão vừa mới rời biển.
label.en: at the coast
label.vi: ở bờ biển
image.brief: [hình vẽ] Cùng tranh câu q4; bờ biển ở giữa được đánh dấu bằng một vầng sáng vàng nhạt, hai chỗ kia giữ màu thường; không có chữ, không có mũi tên.
image.alt.en: The picture, with the coast marked
image.alt.vi: Bức tranh, đánh dấu bờ biển

#### option q4_mountains
correct: true
label.en: over the mountains
label.vi: trên vùng núi
image.brief: [hình vẽ] Cùng tranh câu q4; dãy núi cao bên phải được đánh dấu bằng một vầng sáng vàng nhạt, hai chỗ kia giữ màu thường; không có chữ, không có mũi tên.
image.alt.en: The picture, with the mountains marked
image.alt.vi: Bức tranh, đánh dấu vùng núi

### q5
id: 88650ecd-af4a-47a5-8b10-a7ff260592ab
format: true_false
version: 2
dok: 2
prompt.en: Hurricanes and typhoons are the same kind of storm.
prompt.vi: Hurricane và typhoon là cùng một loại bão.
image.brief: [ảnh] Một cơn bão lớn ở Đại Tây Dương chụp từ Trạm vũ trụ quốc tế hoặc vệ tinh (ảnh public domain của NASA, NOAA): mây trắng xoáy tròn quanh mắt bão, khung hình chỉ có mây và biển; không thấy đất liền, không thấy phần trạm vũ trụ, không có chữ, logo. Khác ảnh `q1_storm` của *Khủng long* (cơn bão Nam Đại Tây Dương). Từ hurricane dùng lại ảnh này. Từ khoá tìm ảnh (EN): hurricane from space eye ocean
image.alt.en: A hurricane seen from space
image.alt.vi: Một cơn bão nhìn từ vũ trụ
answer: true
hint.en: Think of warm seas far from Vietnam.
hint.vi: Em nghĩ tới những vùng biển ấm ở xa nước ta nhé.
explanation_correct.en: Both spin over warm seas, so they are alike.
explanation_correct.vi: Cả hai xoáy trên biển ấm, nên chúng giống nhau.
explanation_wrong.en: They are one kind of storm with different names.
explanation_wrong.vi: Đó là cùng một loại bão, chỉ khác tên gọi.
feedback_false.en: Only the place and the name are different.
feedback_false.vi: Chỉ khác nơi xảy ra và tên gọi thôi.
> SK-063 (G5): câu mới (câu cũ "trời xanh hôm nay thì mai nắng" dựa vào dự báo), `version` 2. DOK 2: nối ba tên gọi ở ô "Bão" thành một loại. Câu khẳng định, đáp án Đúng. Gợi ý trỏ cách nghĩ (biển ấm ở nơi khác), không trỏ ví dụ của ô (ví dụ đó là lời giải).
> [CẦN KIỂM] như ghi chú tên gọi ở ô "Bão".

### q6
id: bfbe2ebc-6a77-4111-8a0f-59076d33ebb5
format: true_false
version: 2
dok: 3
misconception: calm_means_storm_over
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
image.brief: [hình vẽ] Nhìn qua ô cửa kính đóng kín từ trong nhà ra sân: ngoài sân lặng gió, cây đứng yên, mặt sân đầy lá rụng và vũng nước, trời xám nhưng hửng sáng một chút; nhà cửa nguyên vẹn; không có người, không có chữ. Từ calm dùng lại hình này.
image.alt.en: A calm yard after strong wind
image.alt.vi: Sân nhà lặng gió sau cơn gió mạnh
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: The wind has stopped, so the typhoon is over.
statement.vi: Gió đã lặng rồi, vậy là bão đã qua.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
hint.en: Think of a typhoon seen from above.
hint.vi: Em nghĩ tới cơn bão nhìn từ trên cao nhé.
explanation_correct.en: It moves on, so the wind around the eye returns.
explanation_correct.vi: Bão di chuyển, nên gió quanh mắt bão thổi trở lại.
explanation_wrong.en: This calm may be the eye, with wind all around.
explanation_wrong.vi: Lúc lặng này có thể là mắt bão, quanh đó vẫn gió mạnh.
feedback_true.en: A typhoon moves, so its ring of wind comes back.
feedback_true.vi: Bão di chuyển, nên vòng gió mạnh sẽ tới.
> SK-063: lời Na đổi từ việc làm ("…but I will stay inside", Na nói đúng) sang một kết luận về tự nhiên ("gió lặng là bão đã qua", Na chưa đúng), vì câu cũ là câu an toàn (G3). Hình câu hỏi giữ (hình vẽ đã có). `version` 2.
> DOK 3: bé nối ba điều của ô Học (mắt bão ở giữa, quanh mắt là vòng gió mạnh nhất, bão di chuyển) để thấy gió lặng có thể chỉ là mắt bão đang đi qua. Ô Học không có câu "gió mạnh trở lại". Gợi ý chỉ vào hình mắt bão bé đã thấy, không nói lời giải.
> Câu khẳng định, đáp án Sai; giải thích khi đúng đứng một mình được.
> [CẦN KIỂM] như `calm_means_storm_over` ở `_topic.md`.

## Từ vựng

### typhoon
id: a5cd1fe5-5177-4964-b7ea-2cadb38d666a
tier: core
term.en: typhoon
term.vi: bão
example.en: A typhoon starts over a warm sea.
example.vi: Bão sinh ra trên vùng biển ấm.
image.brief: Dùng lại hình `explore_storm`.
image.alt.en: A seaside village in a storm
image.alt.vi: Làng ven biển trong cơn bão
> SK-063: từ `extra` cũ lên `core` (bài nay dạy chính từ này); `term.vi` từ "bão lớn" thành "bão". [CẦN KIỂM] dịch "typhoon" là "bão" hay "bão nhiệt đới" (bảng Tên gọi). Nghe thử giọng EN đọc "typhoon".

### eye
id: 08b6376d-3f90-4e94-b319-03a7d11ab671
tier: core
term.en: eye
term.vi: mắt bão
example.en: The eye is in the middle of a typhoon.
example.vi: Mắt bão nằm ở chính giữa cơn bão.
image.brief: Dùng lại hình `explore_eye`.
image.alt.en: A storm from above, calm in the middle
image.alt.vi: Cơn bão nhìn từ trên cao, ở giữa trời quang

### hurricane
id: 787cded8-cfcd-4833-a04f-40f1cb10021c
tier: core
term.en: hurricane
term.vi: bão, tên gọi gần châu Mỹ
example.en: Near America, a typhoon is called a hurricane.
example.vi: Gần châu Mỹ, bão được gọi là hurricane.
image.brief: Dùng lại hình `q5`. Từ khoá tìm ảnh (EN): hurricane from space eye ocean
image.alt.en: A hurricane seen from space
image.alt.vi: Một cơn bão nhìn từ vũ trụ
> `term.vi` có dấu phẩy: nhờ nghe thử giọng VI. Nghe thử giọng EN đọc "hurricane".

### calm
id: 2c300bde-f431-4efd-8c4c-61ec018289c0
tier: extra
term.en: calm
term.vi: lặng gió, yên lặng
example.en: The yard is calm after the wind.
example.vi: Sân nhà yên lặng sau cơn gió.
image.brief: Dùng lại hình `q6`.
image.alt.en: A calm yard after strong wind
image.alt.vi: Sân nhà lặng gió sau cơn gió mạnh
> `term.vi` có dấu phẩy: nhờ nghe thử giọng VI đọc "lặng gió, yên lặng".

> SK-137 (08/12; vòng 2 08/12 khôi phục `calm`): từ vựng `spin` (id `e96d8f22-3316-4f4b-bf82-fbf5e79c5ea7`) bỏ vì K14. `calm` (giữ `id` cũ `2c300bde-f431-4efd-8c4c-61ec018289c0`, `tier: extra`) khôi phục theo pm để đủ bốn từ; máy không đếm `calm` vào K14 (đo dev pha A: bài 03 máy 2, gồm typhoon và hurricane), không vào `term_keys` của ô Từ mới. `hurricane` lên core. Hình từ `calm` lại là hình `q6` (hình câu hỏi q6 và hình câu w1 bài bốn, không đổi).

## Thưởng

### numbered_storms
id: 1cdc8405-2d50-428f-9988-491cd7fb561e
set: weather
rarity: common
name.en: Storm names
name.vi: Tên của bão
tag.en: Typhoons
tag.vi: Bão
fact.en: Every typhoon and hurricane gets a name. Vietnam gave names like Son Tinh.
fact.vi: Mỗi cơn bão đều được đặt tên. Việt Nam cũng góp tên, như Sơn Tinh.
> SK-063 (G5): thẻ cũ "Bão được đánh số" chỉ nói chuyện ở Việt Nam; thẻ mới nói chuyện chung (bão ở mọi biển ấm đều có tên), Việt Nam đứng cạnh. Giữ key và `id` để bộ thẻ của bé không mất thẻ.
> [CẦN KIỂM] Tên bão ở Tây Bắc Thái Bình Dương lấy từ một danh sách do các nước trong vùng cùng góp (Uỷ ban Bão của Liên Hợp Quốc và Tổ chức Khí tượng Thế giới); biên tập nhớ Việt Nam góp những tên như Sơn Tinh, Ba Vì. Bão ở Đại Tây Dương cũng có danh sách tên. Thẻ không nêu năm, không nêu một cơn bão có thật đã gây thiệt hại. Nghe thử giọng EN đọc "Son Tinh".
image.brief: Dùng lại hình `explore_eye`.
image.alt.en: A storm from above, calm in the middle
image.alt.vi: Cơn bão nhìn từ trên cao, ở giữa trời quang

## Ghi chú cho hoạ sĩ

- **SK-137 vòng 2 (08/12):** khôi phục từ vựng `calm` (hình dùng lại `q6`): **designer khoá lại `vocab.calm`** trong file chọn ảnh `mua-mua-bao.json` (`same_as` `q6`, như trước khi gỡ). `vocab.spin` vẫn gỡ.
- **SK-137 (08/12, chữ đổi, ảnh giữ):** gỡ ảnh mồ côi `vocab.spin` (dùng lại `q1_storm`) và `vocab.calm` (dùng lại `q6`; vòng 2 đã khôi phục `calm`, xem trên) khỏi file chọn ảnh; từ `hurricane` giữ ảnh `q5`. Ô "Biển ấm", "Mắt bão", "Vào đất liền", Chơi, Quiz giữ nguyên ảnh, `alt`. Không ảnh mới. Ô "Bão" đổi câu chính nhưng `alt` "A seaside village in a storm" vẫn đúng.
- **SK-063 viết lại bài.** Hình giữ: `explore_storm`, `explore_eye`, `q6` (hình vẽ đã có), `explore_season` (dùng lại ảnh `q1_storm` của *Khủng long*). Mọi chỗ khác đổi.
- **Không xoá mục cũ trong `content/images/discoverer/thoi-tiet-va-thien-tai/mua-mua-bao.json`** dù bài này không còn chỗ đó, vì bài khác còn `same_as` tới (`images fetch` đọc mọi file chọn ảnh, kể cả bài lưu kho):
  - `tray.tray_dark`: bài một (thẻ q2_clouds, hình câu q3). *Sửa 29/11 (`image_reuse_target_missing`):* bài một nay giữ brief đầy đủ ở thẻ `q2_clouds`, hình câu q3 trỏ `q2_clouds`; designer chuyển mục `own` này sang `q2.q2_clouds` của `nang-mua-gio-may.json`, rồi bỏ được mục ở đây;
  - `learn.explore.explore_forecast`, `tray.tray_leaves`, `tray.tray_bend`, `q4.q4_storm`: bài lưu kho `an-toan-khi-co-bao-lu`.
  - Hay chuyển các mục `own` đó sang bài đang trỏ tới; designer chọn, ghi vào ticket. Bài bốn câu w1 nay dùng `q6`, không còn trỏ `explore_forecast`.
  - Mục `q3` nay là hình câu hỏi mới của câu q3 (dùng lại `explore_eye`). Câu q3 của bài lưu kho trỏ `q3` sẽ ra hình mắt bão; bài lưu kho không hiện trong app nên chấp nhận được, hoặc designer chuyển mục `own` "sân nhà buổi chiều" sang file của bài lưu kho.
- **Ảnh mới cần tìm (tám):** mây chồng chất trên biển (`tray_cloud_tower`), nắng lấp lánh trên biển (`tray_sunny_sea`), biển có băng trôi (`tray_ice`), mây mưa trên biển (`tray_rain_clouds`), đồi cát sa mạc (`tray_desert`), hàng dừa cong rạp trong gió bão (`q3_wind`), sóng lớn biển động (`q3_waves`), cơn bão Đại Tây Dương chụp từ vũ trụ (`q5`).
- **Hình vẽ mới (năm):** cơn bão đã yếu trôi qua đồi (`explore_land`); tranh dài biển, bờ biển, núi với vòng mây bão, và ba bản đánh dấu (câu q4).
- **Dùng lại:** từ *Khủng long* `vi-sao-khung-long-bien-mat/q1_storm` (ô Biển ấm, kệ, thẻ q2_typhoon, từ spin); từ *Đất và nước trên Trái Đất* `tray_sea`, `tray_mountain`, `tray_forest` (kệ, q1); từ *Núi lửa* `q1_rain`, `q4_slope`, `q4_ash` (q3); từ *Hô hấp* `vi-sao-ta-phai-tho/w1` (thẻ q2_breeze); từ bài một `tray_bending` (w3); từ bài hai `explore_cloud`, `q3_tree`, `q3_bush`, `q3_flowers` (w1, thẻ q2_thunderstorm); từ bài lưu kho `an-toan-khi-co-bao-lu` `explore_inside` (ô Cùng người lớn).
- **Bài khác dùng lại hình của bài này:** bài một `tray_dark` (mục cũ, xem trên; từ 29/11 bài một giữ brief); bài bốn câu w1 (`q6`), thẻ q2_storm (`explore_storm`); bài năm câu w2 (`explore_storm`).
- **Không bản đồ, không gây sợ** (`_topic.md`, Quy ước hình mục bốn và năm): ảnh vệ tinh chỉ thấy mây và biển; tranh câu q4 và hình `explore_land` là phong cảnh vẽ nghiêng, không phải bản đồ, không có tên nơi chốn; nhà cửa nguyên vẹn, không cây đổ.
- **Các lựa chọn trong một câu cùng khung, cùng kiểu:** w1 ba ảnh phong cảnh của bài hai; q1 ba ảnh nơi chốn; q2 ba ảnh chụp (bão từ vũ trụ, mây giông, ruộng lúa trong gió); q3 năm ảnh chụp cảnh vừa; q4 ba bản của một tranh.
- **Màu:** Học: bão `do_son`, biển ấm `cham`, mắt bão `vang_hoe`, vào đất liền `gi_dong`, cùng người lớn `nau_dat`. Chơi (giỏ, SK-079): "Giúp bão mạnh lên" `cham` (như ô Biển ấm), "Làm bão yếu đi" `gi_dong` (như ô Vào đất liền). *(Khay cũ: biển ấm `cham`, mây mưa `nau_dat`, gió xoáy `gi_dong`, nhóm "Không giúp bão lớn lên" `do_son`.)*
- **Màn giỏ (SK-079 lượt 4, 29/11):** hai giỏ, tám thẻ (kệ ba hàng). Ảnh giỏ không trùng ảnh thẻ: "Giúp bão mạnh lên" là hàng dừa cong rạp trong gió bão (`q3_wind`, ảnh), "Làm bão yếu đi" là ô Học `explore_land` (hình vẽ). Không ảnh mới. Khung vuông của giỏ "Làm bão yếu đi" cắt lấy vòng mây thưa và đồi, để không giống thẻ núi cao.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ; SK-079, dự kiến theo brief, chốt sau khi chạy `images check`):

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `q3_wind` hàng dừa trong gió bão | q3_wind, giỏ | 2 |
  | `explore_land` bão yếu trên đồi | ô Học, giỏ | 2 |
  | `be-mat-trai-dat/tray_sea` biển | hình câu w2, thẻ, q1_sea | 3 |
  | `be-mat-trai-dat/q1_mountain` núi | thẻ, q1_mountain | 2 |
  | `tray_cloud_tower` mây chồng chất | thẻ, hình câu q2 | 2 |
  | `tray_sunny_sea`, `tray_ice`, `tray_rain_clouds`, `tray_desert` | thẻ | 1 mỗi ảnh |
  | `khung-long/q1_storm` bão từ vũ trụ | ô Học "Biển ấm", thẻ, q2_typhoon, từ `spin` | 4 (trước khi đổi cũng 4; không do giỏ; SK-077) |
  | `explore_storm`, `explore_eye` | ô Học và câu, từ, thẻ thưởng | 3, 4 (không do giỏ; SK-077) |

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (`explore`, năm nhóm, `version` 2), `word_list` (`new_words`, ba từ core: typhoon, eye, spin, `version` 2).
  - Chơi: `sort_into_groups` (`tray`, giữ `id`, `version` 3; SK-079 lượt 4): hai giỏ cùng lúc (`tray_stronger` năm thẻ, `tray_weaker` ba thẻ), tám thẻ, mỗi thẻ có `feedback`; giỏ và thẻ có nhãn chữ EN/VI. *(Trước: `build_tray` `version` 2, ba chỗ, ba nhóm `required` 2-2-1, một nhóm `limit` ba món.)*
  - Khởi động: `single_choice` (w1, `recall_from.lesson: thoi-tiet-va-thien-tai/giong-sam-va-set`, `version` 2), `true_false` (w2 Đúng, `be-mat-trai-dat/dong-dat-va-song-than`; w3 Sai, `thoi-tiet-va-thien-tai/nang-mua-gio-may`). DOK một.
  - Quiz: `single_choice` (q1, q4), `fill_blank_bank` (q2, ba thẻ có hình), `multi_choice` (q3, năm lựa chọn, ba đúng), `true_false` (q5 Đúng; q6 Sai, `speaker: na`).
  - DOK từ q1 tới q6: 1, 1, 2, 2, 2, 3. Câu có `misconception`: q6, key `calm_means_storm_over`.
- **`ids`:** bài hai mới phải có id trước (câu w1 trỏ về đó). Bài này chỉ còn ba dòng `id:` trống (từ eye, spin, hurricane).
- **`tts`:** chạy lại EN và VI cho cả bài (phần lớn chữ đổi).
- **Màn Chơi, ví dụ để kiểm (giỏ, SK-079):**
  - mở màn → tự đọc `start`;
  - kéo Sa mạc khô vào giỏ "Giúp bão mạnh lên" → nảy về, `feedback` "Can a typhoon find warm sea water here?"; kéo lần hai vào giỏ đó → giỏ "Làm bão yếu đi" sáng;
  - kéo Biển băng giá vào giỏ "Giúp bão mạnh lên" → nảy về, `feedback` "Look at the ice…";
  - kéo Mây xoáy tròn vào giỏ "Làm bão yếu đi" → nảy về, `feedback` "Look at the spin…";
  - xếp đủ tám thẻ → `done`, mũi tên sang Quiz, `xp_game_complete` một lần.
- **Nhãn dài:** "Makes it stronger", "Giúp bão mạnh lên" (giỏ), "Sun warming the sea", "Nắng sưởi ấm mặt biển" (thẻ), "over the mountains" (q4). Nhờ tester xem trên iPhone bề rộng nhỏ nhất.
- **Số từ EN trên một màn:** Học khoảng ba mươi lăm (mục tiêu 10, hướng dẫn 3, năm nhãn 9, câu dài nhất 9, ô Từ mới 4), cao hơn ngân sách vì ô thứ năm "Cùng người lớn". Nhiều chữ nhất ở Quiz là q3 (khoảng hai mươi lăm).
- **Từ EN có thể ngoài Starters/Movers:** từ mới typhoon, eye, spin, hurricane, calm; cyclone, Australia, India, forecasters, satellite, gather, inland, weaker, desert, icy, tsunami, earthquake, lava, ash, breeze, whips.
- **Giọng đọc:** EN "typhoon", "hurricane", "cyclone", "Son Tinh"; VI đọc các tên tiếng Anh "hurricane", "cyclone", "typhoon" trong chuỗi VI (ô Bão, câu q5, từ hurricane) và "Ô-xtrây-li-a"; `term.vi` có dấu phẩy ở `hurricane`, `calm`. Chuỗi VI không có chữ số, ký hiệu, dấu "—".
- **Asset:** không có audio, `asset` trong markdown.
