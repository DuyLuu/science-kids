---
id: abdeac8f-12c5-46bd-8df6-5677cb5541e8
topic: thoi-tiet-va-thien-tai
slug: lu-lut-va-han-han
order: 4
stage: apply
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: Floods and droughts
vi: Lũ lụt và hạn hán
> Giữ đúng tên ở `syllabus-lessons.md` và `content/syllabus.json` (`new-weather`, bài số bốn).

## Mục tiêu
en: I can say how floods and droughts are different.
vi: Em nói được lũ lụt và hạn hán khác nhau thế nào.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-038, ngày 11/11/2026. Mọi dòng `id:` để trống; phiên chính chạy `ids` sau bài một và bài ba (câu w1 trỏ bài ba, câu w3 trỏ bài một).
> Bài vận dụng (`apply`, bài áp chót): bé dùng điều đã học (mưa từ mây, mùa mưa bão) để phân biệt lũ lụt với hạn hán, xếp chuỗi mưa ở nơi xa tới sông (câu q4, SK-169; trước là dự đoán chỗ ngập trước) và lập luận "lũ có thể đến khi trời nắng" (câu q6).
> Bài sửa `flood_only_where_it_rains` (misconception chính của chủ đề) ở ý chính ba, ô "Mưa ở nơi xa", câu q4 và câu q6 (gắn key, Na nói đúng). `drought_is_one_hot_day` sửa ở ý chính hai, ô "Hạn hán" và câu q2, không gắn key.
> 14/11 (SK-044, ngân sách chữ Discoverer A2): thêm `feedback` cho mọi lựa chọn sai và `feedback_true/false`; hai lời giải thích còn một câu, bỏ "Yes!" · "Đúng rồi!" và "The answer is…" · "Đáp án là…"; câu hỏi tối đa mười chữ VI, lời Na và câu ô Học một câu tối đa mười hai chữ. Nháp AI.
> 22/11 (SK-063, nháp AI): bài giữ tên, Mục tiêu, ý chính (bản rà 20/11: Đạt). Ba chỗ sửa: (1) câu w1 theo bài ba mới (bão sinh ra trên biển ấm; hình câu hỏi đổi vì bài ba bỏ ô "Dự báo"); (2) thêm ô "Cùng người lớn" ở phần Học, nhận các câu an toàn về nước lũ, dây điện của bài lưu kho `an-toan-khi-co-bao-lu`; (3) ghi chú trỏ bài năm cũ sửa theo bài năm mới *Sạt lở đất và lũ quét*. Không câu Khởi động, Quiz nào hỏi về an toàn (đã rà: q1–q6 chỉ hỏi hiện tượng).

## Ý chính
1.en: In a flood, water covers land that is usually dry.
1.vi: Khi có lũ lụt, nước tràn ngập những nơi thường ngày khô ráo.
2.en: Too little rain falls for a long time. We call it a drought.
2.vi: Trời mưa quá ít trong một thời gian dài. Ta gọi đó là hạn hán.
3.en: Rain far away can make a river flood here.
3.vi: Mưa ở nơi xa cũng có thể làm sông ở đây dâng lũ.
> [CẦN KIỂM] như `flood_only_where_it_rains` và `drought_is_one_hot_day` ở `_topic.md`.
> Ba ý đi từ hai hiện tượng nhìn thấy được (nước ngập, đất khô nứt), tới điều phải lập luận (nước mưa ở nơi xa theo sông chảy về).
> K1–K16 (SK-137, 08/12): bậc viết lại chữ (tự chấm trước: trượt 3 tiêu chí nặng K4, K5, K10); làm ở mức viết lại ví dụ Học, giải thích và gợi ý Quiz; giữ ý chính, nhãn và câu chính các ô, Chơi (`arrange_board` SK-117), ảnh, đáp án, lựa chọn, từ vựng; trước trượt 5/16 (K4, K5, K10, K13, K15) → sau 0/16. K14 tay = 2 (flood, drought; `rise` nằm trong danh sách từ quen của máy); `crop`, `store` là từ đời thường (tier extra, đề nghị dev xem). K4: nước mưa ở xa theo sông chảy về như một đường ống dài (ô Mưa ở nơi xa, mới). K5: trục ở dưới `## Học`; ví dụ một ô Mưa ở nơi xa là câu hỏi dẫn; ô Hai mùa (ô cuối) trả lời "lũ lụt và hạn hán khác nhau thế nào" (quá nhiều nước, quá ít nước). K8: ba ý chính không "X is called Y", không thuật ngữ mới ngoài flood, drought (nhãn). K10: q1 ← ô Lũ lụt; q2 ← ô Hạn hán; q3 ← ô Hạn hán ví dụ hai, ba (nay nói giếng cạn, cỏ úa: trước là điều Học không nói); q4 ← ô Mưa ở nơi xa (nước chảy xuống) và đời thường; q5 ← ô Lũ lụt; q6 ← ô Mưa ở nơi xa; Khởi động ← bài được trỏ. K13: mọi giải thích có "so", "but" hoặc so sánh, không chép câu chính. K15: ba ví dụ mỗi ô. K16: không số.
> Vòng 2 (08/12, theo tester và pm): ý chính 2 đổi sang tả trước, tên sau ("Too little rain falls for a long time. We call it a drought."; còn chung với ô Hạn hán: too, little, rain, long, time, drought; ghép [1,2,3] giữ); câu chính ô Lũ lụt có `> K1:` (flood là hiện tượng bé đã biết); K13: q3, q4, q5 `explanation_correct` thêm "so"/"but". `version` giữ (đáp án, lựa chọn không đổi).
> Soát K5, K8, K10, K13 (08/12): K5 đạt; K8 đạt; K10 đạt (q3, hai đáp án cũ ngoài Học đã đưa vào ô Hạn hán); K13 đạt. Câu EN ≤ 10 từ đã đếm tay ở mọi `explanation_*`, `hint`, `feedback` đã đổi.

## Khởi động

> Ba câu, đúng bảng Khởi động ở `_topic.md`.
> - w1 ôn bài ba (khoảng một ngày trước): bão sinh ra trên biển ấm. Dạng điền từ. SK-063: câu đổi theo bài ba mới (`version` 3).
> - w2 ôn bài một *Bề mặt Trái Đất* (khoảng một tháng trước): dòng sông, nơi lũ bắt đầu ở bài này. Gợi ý đủ để bé chưa học chủ đề đó vẫn làm được.
> - w3 ôn bài một (ba, bốn ngày trước): mưa là nước rơi từ mây; giải thích khi đúng bắc cầu sang "mưa nhiều thì sông đầy nước".

### w1
id: 3bb982df-bb8e-48a5-befa-b966639e547d
format: fill_blank_bank
version: 3
dok: 1
recall_from.kind: lesson
recall_from.lesson: thoi-tiet-va-thien-tai/mua-mua-bao
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `q6` ở bài `thoi-tiet-va-thien-tai/mua-mua-bao`.
image.alt.en: A calm yard after strong wind
image.alt.vi: Sân nhà lặng gió sau cơn gió mạnh
sentence.en: Typhoons start over the warm {1}.
sentence.vi: Bão sinh ra trên vùng {1} ấm.
answers: w1_sea
hint.en: Think of the typhoon photo taken from space.
hint.vi: Em nghĩ tới tấm ảnh cơn bão chụp từ vũ trụ nhé.
> SK-047 (16/11, nháp AI, quét cùng loại): gợi ý cũ "Remember the Storm season card." · "Em nhớ lại ô Mùa mưa bão nhé." trỏ ô có câu chứa sẵn đáp án. Gợi ý trỏ bằng chứng: ảnh vệ tinh cơn bão ở ô "Biển ấm" bài ba chỉ thấy mây xoáy trên biển. `version` 2.
explanation_correct.en: Warm sea water feeds a typhoon, so it grows.
explanation_correct.vi: Nước biển ấm nuôi bão, nên bão lớn dần.
explanation_wrong.en: Typhoons grow over warm seas, where warm water feeds them.
explanation_wrong.vi: Bão lớn lên trên biển ấm, nơi nước ấm nuôi bão.
> SK-063 (22/11, nháp AI): câu đổi theo ý chính một của bài ba mới ("Typhoons start over warm seas."), `version` 3. Câu EN đọc xuôi với cả ba thẻ ("the warm sea", "the warm mountain", "the warm forest"); câu VI đặt chỗ trống trước chữ "ấm", đọc xuôi với "biển", "núi", "rừng". Hình câu hỏi đổi từ ti vi dự báo (bài ba bỏ ô "Dự báo") sang sân nhà lặng gió của câu q6 bài ba: cảnh trong cơn bão, không cho thấy biển (ảnh bão trên biển sẽ lộ đáp án).
> Câu q1 bài ba hỏi cùng ý bằng ba ảnh này (một ngày trước): đây là câu nhớ lại có giãn cách, cố ý. Ba thẻ là ba ảnh nơi chốn của phần Chơi bài *Đất và nước trên Trái Đất*, cùng số ít, cùng ảnh chụp.> Rà chữ tester 11/11 (N8): bỏ thẻ "city" · "thành phố" (ảnh thành phố mù bụi của *Hô hấp*, `alt` "Thành phố mù bụi" đưa ý khói bụi vào bài; `_topic.md` đã hẹn không nhắc). Thẻ "mountains" đổi thành "mountain" cho cùng số ít với hai thẻ kia. Lệch đề xuất một chỗ: tester đề xuất thẻ "lake" (hồ nước); ảnh hồ đã là lựa chọn sai ở câu w2 ("Which one is a river?"), dùng thêm ở đây thành hai câu trong một bài chung một hình cùng vai (`_topic.md`, Quy ước hình mục bảy). Nên thẻ thứ ba là "forest" · "rừng" (ảnh khu rừng cùng phần Chơi đó).

#### bank w1_sea
label.en: sea
label.vi: biển
image.brief: Dùng lại hình `tray_sea` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): sea horizon fishing boat
image.alt.en: The wide blue sea
image.alt.vi: Biển xanh rộng

#### bank w1_mountain
label.en: mountain
label.vi: núi
feedback.en: Mountains get rain, but typhoons do not start there.
feedback.vi: Núi có mưa, nhưng bão không sinh ra trên núi.
image.brief: Dùng lại hình `q1_mountain` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): mountain green clouds peak
image.alt.en: A green mountain
image.alt.vi: Ngọn núi xanh

#### bank w1_forest
label.en: forest
label.vi: rừng
feedback.en: A forest is on land, far from where typhoons form.
feedback.vi: Rừng ở trên đất liền, xa nơi bão sinh ra.
image.brief: [ảnh] Một khu rừng cây xanh rậm chụp từ trên đồi hoặc từ trên cao, tán cây gần kín khung hình; không thấy suối, sông hay hồ; không có người hay chữ. Cùng ảnh đã chọn cho món Chơi cũ `tray_forest` của bài *Đất và nước trên Trái Đất* (SK-079 bỏ món đó; mục chọn ảnh cũ còn giữ): rừng nhiệt đới đảo Barro Colorado. Từ khoá tìm ảnh (EN): forest green canopy aerial
image.alt.en: A green forest
image.alt.vi: Khu rừng xanh
> SK-079 (29/11, sửa theo tester): đây là nơi giữ brief gốc của ảnh khu rừng (món `tray_forest` ở *Đất và nước trên Trái Đất* đã bỏ). Mọi bài khác "Dùng lại hình" trỏ về `w1_forest` ở bài này. Ảnh, nhãn, chữ không đổi; designer trỏ mục `w1.w1_forest` về đúng ảnh cũ.

### w2
id: f620a0b3-0350-4070-a814-a34ee871bf09
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: be-mat-trai-dat/dat-va-nuoc-tren-trai-dat
prompt.en: Which one is a river?
prompt.vi: Hình nào là dòng sông?
image.brief: Dùng lại hình `explore_cloudy` ở bài `thoi-tiet-va-thien-tai/nang-mua-gio-may`. Từ khoá tìm ảnh (EN): cloudy sky grey white clouds countryside
image.alt.en: White and grey clouds over the fields
image.alt.vi: Mây trắng và mây xám trên cánh đồng
hint.en: Remember the Water card in the Earth lessons.
hint.vi: Em nhớ lại ô Phần nước ở bài Đất và nước trên Trái Đất nhé.
explanation_correct.en: A river keeps flowing, unlike a still pond or lake.
explanation_correct.vi: Dòng sông cứ chảy mãi, không đứng yên như ao hồ.
explanation_wrong.en: A river's water keeps flowing along.
explanation_wrong.vi: Nước sông chảy thành dòng không ngừng.
> Ba ảnh là ba món của phần Chơi bài một *Bề mặt Trái Đất* (nhóm "Sông và suối", "Hồ và ao"). Hồ và ao có sức hút vì cũng là nơi có nước.
#### option w2_lake
correct: false
feedback.en: A lake is still water that stays in one place.
feedback.vi: Hồ là nước đứng yên một chỗ.
label.en: lake
label.vi: hồ nước
image.brief: Dùng lại hình `tray_lake` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): lake calm trees shore
image.alt.en: A calm lake with trees
image.alt.vi: Hồ nước có hàng cây

#### option w2_pond
correct: false
feedback.en: A pond is small, and its water stays still.
feedback.vi: Ao nhỏ, nước trong ao đứng yên.
label.en: pond
label.vi: cái ao
image.brief: Dùng lại hình `tray_pond` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): pond village lotus leaves
image.alt.en: A small pond with lotus leaves
image.alt.vi: Cái ao nhỏ có lá sen

#### option w2_river
correct: true
label.en: river
label.vi: dòng sông
image.brief: Dùng lại hình `tray_river` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): river boat countryside Vietnam
image.alt.en: A river with a small boat
image.alt.vi: Dòng sông có con đò nhỏ

### w3
id: 33e203aa-c1fe-47ab-957b-a17f87a676fe
format: true_false
version: 2
dok: 1
recall_from.kind: lesson
recall_from.lesson: thoi-tiet-va-thien-tai/nang-mua-gio-may
prompt.en: Rain is water that falls from clouds.
prompt.vi: Mưa là nước rơi xuống từ những đám mây.
image.brief: Dùng lại hình `q1_rain` ở bài `be-mat-trai-dat/nui-lua`. Từ khoá tìm ảnh (EN): heavy rain house garden
image.alt.en: Heavy rain falling
image.alt.vi: Mưa to đang rơi
answer: true
hint.en: Look up at the sky just before it rains.
hint.vi: Em nhìn lên trời ngay trước khi mưa nhé.
> SK-047 (16/11, nháp AI, quét cùng loại): gợi ý cũ "Remember the Rainy card in the first lesson." · "Em nhớ lại ô Trời mưa ở bài đầu tiên nhé." trỏ ô có câu "Rain is water that falls from clouds.", trùng từng chữ với câu khẳng định. Gợi ý mới trỏ một điều bé thấy được: trước cơn mưa trời kéo mây đen. `version` 2.
explanation_correct.en: Clouds drop their water, so lots of rain fills rivers.
explanation_correct.vi: Mây trút nước xuống, nên mưa nhiều thì sông đầy nước.
explanation_wrong.en: Clouds hold tiny drops, and they fall as rain.
explanation_wrong.vi: Mây chứa giọt nước nhỏ, và chúng rơi xuống thành mưa.
feedback_false.en: Clouds hold tiny drops that fall as rain.
feedback_false.vi: Mây chứa giọt nước nhỏ, rơi xuống thành mưa.
> Câu giữ đúng chữ câu của ô "Trời mưa" bài một. Hình câu hỏi là mưa đang rơi, không thấy mây. Giải thích khi đúng bắc cầu sang ô "Lũ lụt".

## Học

> Câu hỏi trục: How are floods and droughts different? · Lũ lụt và hạn hán khác nhau thế nào?
> SK-137 (08/12): trục mới (Mục tiêu: "nói được lũ lụt và hạn hán khác nhau thế nào"). Ô cuối "Two seasons" trả lời (lũ là quá nhiều nước, hạn là quá ít; một nơi có thể gặp cả hai). Nhãn, câu chính và ý chính giữ nguyên; thứ tự ô giữ.
> Bốn ô:
> - Lũ lụt (ý chính một) và Hạn hán (ý chính hai): hai ảnh thật, một cảnh quá nhiều nước, một cảnh quá ít nước;
> - Mưa ở nơi xa (ý chính ba): mưa trên núi chảy xuống suối, ra sông, đi rất xa; ô không nói "nơi lũ về có khi trời vẫn nắng" (để câu q6 là việc vận dụng), không nói "chỗ trũng ngập trước" (câu q4 cũ; SK-169: q4 nay xếp chuỗi mưa → suối → sông từ ví dụ hai, ba ô này);
> - Hai mùa: mùa mưa có thể gây lũ, mùa khô có thể gây hạn; nhiều nhà trữ nước cho ngày hạn (chuẩn bị phần Chơi).
> - Cùng người lớn (SK-063, ô thứ năm): câu an toàn với nước lũ và dây điện đứt, lấy từ bài lưu kho `an-toan-khi-co-bao-lu` (ý chính ba, ô "Nước lũ", ô "Dây điện"). Không câu Khởi động, Quiz nào hỏi về an toàn.
>
> Ảnh lũ lụt không có người, nhà cửa nguyên vẹn (`_topic.md`, Quy ước hình mục bốn). Tranh "Mưa ở nơi xa" là phong cảnh, không phải bản đồ.

### explore
id: 7fa362f3-d01d-410d-82de-456ba0f8589d
type: explore_groups
version: 2
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_flood
label.en: Flood
label.vi: Lũ lụt
color: cham
sentence.en: In a flood, water covers land that is usually dry.
sentence.vi: Lũ lụt là khi nước tràn ngập nơi thường ngày khô ráo.
> K1: câu chính nêu "flood" · "lũ lụt" vì đây là hiện tượng bé đã nghe và thấy ở mùa mưa (Explorer *Thời tiết và các mùa* bài 4; tin mưa lũ), không phải thuật ngữ lạ; câu vẫn tả điều nhìn thấy (nước tràn nơi khô ráo), `flood` là từ vựng chính của bài (vòng 2, 08/12).
image.brief: [hình vẽ] Một cánh đồng và con đường làng bị ngập nước đục màu nâu sau mưa lớn, nhìn từ xa; hàng cây và cọc rào đứng trong nước, mấy ngôi nhà ở xa vẫn nguyên vẹn; trời xám; không có người, không có xe bị cuốn, không có nhà đổ, không có con vật, không có chữ. Câu q1, phần trái của ô "Hai mùa" và từ flood dùng lại hình này. Từ khoá tìm ảnh (EN): flooded field road village brown water
> Theo hình designer 11/11: không có ảnh lũ hợp lệ (ảnh lũ Việt Nam trên Commons có biển chữ, hoặc là ảnh một trận bão có người gặp nạn), nên vẽ; vì vậy cả ba lựa chọn câu q1 cũng là hình vẽ.
image.alt.en: A field and a road under brown water
image.alt.vi: Cánh đồng và con đường ngập nước đục
examples.1.en: after days of heavy rain
examples.1.vi: sau nhiều ngày mưa to
examples.2.en: a river gets too full
examples.2.vi: sông đầy nước, tràn qua bờ
examples.3.en: roads and fields under water
examples.3.vi: đường sá, ruộng đồng ngập nước
> SK-137 (08/12): ba ví dụ (trước bốn, K15); bỏ "the water is brown and muddy" (ý nước lũ bẩn nay chỉ ở ô "Cùng người lớn"; giải thích câu q1 không còn nói "brown").

#### group explore_drought
label.en: Drought
label.vi: Hạn hán
color: vang_hoe
sentence.en: A drought is a long time with too little rain.
sentence.vi: Hạn hán là khi mưa quá ít trong thời gian dài.
image.brief: Dùng lại hình `q2` ở bài `be-mat-trai-dat/dong-dat-va-song-than`. Từ khoá tìm ảnh (EN): mud cracked dry ground
image.alt.en: Dry ground cracked into pieces
image.alt.vi: Mặt đất khô nứt thành nhiều mảng
examples.1.en: weeks or months with little rain
examples.1.vi: nhiều tuần, nhiều tháng ít mưa
examples.2.en: ponds, rivers and wells run low
examples.2.vi: ao, sông và giếng cạn nước
examples.3.en: grass and crops turn brown
examples.3.vi: cỏ và cây trồng úa vàng
> Ví dụ một sửa `drought_is_one_hot_day` (một thời gian dài, không phải một ngày). Ảnh đất nứt nẻ là hình câu q2 của bài *Động đất và sóng thần* (ở đó dùng để gợi "vỡ thành nhiều mảng"); ở đây đúng nghĩa đất khô hạn.
> SK-137 (08/12, K10, K15): ba ví dụ (trước bốn). Ví dụ hai, ba đổi để câu q3 (giếng cạn nước, đồng cỏ úa vàng) hỏi đúng điều ô Học đã nói; bỏ "the ground dries and cracks" (ảnh ô đã cho thấy đất nứt).
> [CẦN KIỂM] Hạn hán làm sông, hồ cạn, cây trồng thiếu nước; ở đồng bằng sông Cửu Long mùa khô còn có nước mặn lấn vào sông (chưa đưa vào chữ cho trẻ).

#### group explore_far_rain
label.en: Rain far away
label.vi: Mưa ở nơi xa
color: gi_dong
sentence.en: Rain in the mountains runs down rivers to other places.
sentence.vi: Mưa trên núi chảy theo sông về những nơi khác.
image.brief: [hình vẽ] Tranh phong cảnh nhìn xa: bên trái là dãy núi có mây đen và mưa xám, nước từ núi chảy thành mấy dòng suối, nhập vào một con sông lớn uốn khúc chảy ra xa về phía đồng bằng ở mép phải; không phải bản đồ, không có tên nơi chốn, không có đường biên giới, không có mũi tên, không có chữ; không có người, không có nhà gần sông. Câu q4 vẽ cùng nét.
image.alt.en: Rain on the mountains runs into a river
image.alt.vi: Mưa trên núi chảy xuống sông
examples.1.en: so how does far-away rain reach us?
examples.1.vi: vậy mưa ở nơi xa tới chỗ mình bằng cách nào?
examples.2.en: rain on mountains runs into streams, then rivers
examples.2.vi: mưa trên núi chảy xuống suối, rồi ra sông
examples.3.en: the river carries it far, like a pipe
examples.3.vi: sông mang nước đi xa, như một đường ống dài
> SK-137 (08/12): ba ví dụ (trước bốn, K15). K5: ví dụ một là câu hỏi dẫn. K4: "nước mưa ở xa theo sông về" là điều bé không thấy; so sánh đường ống (đổ nước vào đầu này, nước ra đầu kia). Ví dụ hai gộp hai chặng đầu của chuỗi (mưa to ở nơi xa, nước chảy xuống suối); ví dụ ba là chặng "sông mang nước đi xa"; ba chặng này là ba thẻ câu q4 `order_sequence` (SK-169; trước là chuỗi Chơi `row`). Hai mức sau (sông đầy, sông tràn bờ) bé nối từ ô Lũ lụt ("a river gets too full") và là hai thẻ trục mực nước của Chơi.
> [CẦN KIỂM] So sánh mới: sông mang nước mưa từ xa về giống một đường ống dài chuyển nước (đúng ở điểm "nước vào ở đầu này, ra ở đầu kia"; sông không kín như ống và còn nhận thêm nước dọc đường).
> [CẦN KIỂM] như `flood_only_where_it_rains` ở `_topic.md`.
> Tranh chỉ vẽ phía núi đang mưa và dòng sông chảy đi, không vẽ làng nắng ở cuối sông: câu q6 để bé tự suy ra "ở đây trời nắng mà sông vẫn có thể dâng lũ" (rút kinh nghiệm SK-036 N2).

#### group explore_seasons
label.en: Two seasons
label.vi: Hai mùa
color: do_son
sentence.en: Rainy seasons can bring floods, and dry seasons droughts.
sentence.vi: Mùa mưa có thể gây lũ, mùa khô có thể gây hạn.
image.brief: [sơ đồ ghép ảnh] Hai nửa ghép cạnh nhau theo một đường thẳng đứng: bên trái là hình vẽ cánh đồng ngập nước `explore_flood`, bên phải là hình vẽ ruộng khô nứt nẻ `q1_cracked`; cắt hai hình cho cùng chiều cao; không có chữ, không có mũi tên, không có nhãn mùa.
> Theo hình designer 11/11: nửa phải đổi từ ảnh đất nứt của *Động đất và sóng thần* sang hình vẽ ruộng nứt nẻ của kệ Chơi, để hai nửa cùng là hình vẽ (ô Lũ lụt nay là hình vẽ). Alt giữ.
image.alt.en: A flooded field next to a dry field
image.alt.vi: Ruộng ngập nước bên cạnh đất khô nứt nẻ
examples.1.en: flood: too much water; drought: too little
examples.1.vi: lũ lụt là quá nhiều nước; hạn hán là quá ít
examples.2.en: one place can have both in a year
examples.2.vi: một nơi có thể gặp cả hai trong một năm
examples.3.en: families store water for dry days
examples.3.vi: nhiều nhà trữ nước cho những ngày hạn
> [CẦN KIỂM] Ví dụ ba: nhiều vùng ở Việt Nam (miền Trung, đồng bằng sông Cửu Long) có thể gặp lũ vào mùa mưa và hạn vào mùa khô.
> Ví dụ bốn nối từ `store` (chum hứng nước mưa); phần Chơi cũ có nhóm "Trữ nước", Chơi hiện tại (SK-169) là trục mực nước sông và không có nhóm này.

#### group explore_grown_up
label.en: With grown-ups
label.vi: Cùng người lớn
color: nau_dat
sentence.en: In a flood, stay on dry ground with a grown-up.
sentence.vi: Khi có lũ, em cùng người lớn ở chỗ khô ráo.
image.brief: Dùng lại hình `tray_dry` ở bài `thoi-tiet-va-thien-tai/an-toan-khi-co-bao-lu`.
image.alt.en: A child on a dry, high step
image.alt.vi: Bạn nhỏ đứng trên bậc thềm cao, khô ráo
examples.1.en: keep out of flood water, deep or shallow
examples.1.vi: tránh xa nước lũ, dù nông hay sâu
examples.2.en: it can hide holes and sharp things
examples.2.vi: nước lũ có thể che giấu hố sâu, vật sắc
examples.3.en: keep far away from fallen power lines
examples.3.vi: tránh thật xa dây điện bị đứt
> Ô mới (SK-063): các câu an toàn của bài lưu kho `an-toan-khi-co-bao-lu` (ý chính ba, ô "Nước lũ", ô "Dây điện", misconception `shallow_floodwater_safe`). G3: không câu Khởi động, Quiz nào hỏi về an toàn. Hình dùng lại hình vẽ của bài lưu kho (bạn nhỏ nắm tay người lớn trên bậc thềm khô, nhìn ra đường ngập ở xa).
> Câu ô dùng "dry ground" · "chỗ khô ráo", không dùng "high ground" · "chỗ cao" (bảng Tên gọi ở `_topic.md`).
> [CẦN KIỂM] như `shallow_floodwater_safe` ở `_topic.md`; lời khuyên tránh xa dây điện đứt và vũng nước gần đó; nước lũ có thể mang mầm bệnh.

### new_words
id: c22a37d2-2536-4865-8f82-37da10b6d6eb
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: flood, drought, rise

## Chơi

> SK-169 (content-editor D, 12/12, nháp AI): Chơi đổi từ `row` (chuỗi mưa ở nơi xa → sông tràn bờ, SK-117 lô 5) sang `arrange_board` `axis`, `thinking_tool: spectrum`, **bậc 2 giữ**. Lý do: chủ đề chỉ có giỏ và `row` (`topic_play_variety` 2 dạng); trục "quá ít nước ↔ quá nhiều nước" khớp Mục tiêu bài (lũ lụt và hạn hán khác nhau thế nào) và câu hỏi trục ở `## Học`. Chuỗi mưa ở nơi xa không mất: chuyển nguyên thành câu q4 `order_sequence` (ý chính ba, ô "Rain far away").
> Trục thật: cùng một dòng sông ở bốn mức nước, từ thấp tới cao: gần cạn → chảy trong bờ → đầy sát mép → tràn bờ. Đầu thấp là cảnh hạn hán (ô Hạn hán, ví dụ hai: sông, ao, giếng cạn nước), đầu cao là lũ lụt (ô Lũ lụt, ví dụ hai: sông đầy nước, tràn qua bờ). Bốn ô, ô một là ô mốc (sông gần cạn), ba thẻ bé đặt: sông trong bờ, sông đầy, sông tràn bờ. `axis.low` "Too little water", `axis.high` "Too much water"; không `tick`. Bốn hình vẽ cùng nét, cùng góc nhìn (như `arrange_river_full`, `tray_river_over`, hai lúc của một con sông).
> Kiểm trùng Quiz (K10): câu q4 là `order_sequence` chuỗi mưa ở nơi xa (mưa → suối → sông), khác trục mực nước: không cùng chuỗi. Câu q1 (hình nào có lũ), q2 (từ hạn hán, lũ lụt) hỏi nhận mặt, không xếp mức nước; hình thẻ trục không trùng hình lựa chọn q1, q2 (thẻ `tray_river_over` đã là thẻ bank `q2_flood` từ SK-117: giữ như trước, designer kiểm `option_and_card`). Câu q6 vẫn nối được: bé có chuỗi mưa ở nơi xa từ q4 và ô Học.
> Ảnh chuyển chỗ: `arrange_far_rain`, `arrange_streams`, `arrange_river_far` (thẻ `row` cũ) thành ba thẻ của q4 (cắt dọc 0,72:1, xem q4). `arrange_river_full`, `tray_river_over` giữ khoá, vẫn là thẻ Chơi. Mới: `arrange_river_dry`, `arrange_river_calm` (hình vẽ). Không phải bản đồ, không chữ, không người, nhà cửa nguyên vẹn (`_topic.md`, Quy ước hình mục bốn). Nhãn EN dài nhất hai mươi ký tự. `feedback` dài nhất chín từ, hỏi cách nghĩ, không nói ô nào.
> [CẦN KIỂM] Mực nước sông tăng dần tới đầy bờ, rồi tràn bờ là lũ; sông gần cạn trong mùa khô dài là dấu hiệu thiếu nước (hạn). Chuyên môn xác nhận cách nói cho trẻ.

### arrange
id: f20e60bf-6302-43c7-8588-0c87264f10ad
type: arrange_board
version: 2
layout: axis
prompt.en: Order the rivers from too little to too much water.
prompt.vi: Em xếp các dòng sông từ quá ít nước tới quá nhiều nước.
fixed: arrange_s1
axis.low.en: Too little water
axis.low.vi: Quá ít nước
axis.high.en: Too much water
axis.high.vi: Quá nhiều nước
messages.start.en: The dry river is set. What comes next?
messages.start.vi: Dòng sông gần cạn đã đặt sẵn. Tiếp theo là hình nào?
messages.done.en: Great! Too little is drought. Too much is a flood.
messages.done.vi: Tuyệt! Quá ít nước là hạn hán. Quá nhiều nước là lũ lụt.
> version 1 thành 2 (SK-169): đổi `row` → `axis`; `id` giữ. `prompt` mười từ; `start` hai câu năm và ba từ (nhắc ô mốc); `done` hai câu bốn và năm từ ("Great!" không tính). Chữ mới, **cần clip** EN và VI (`prompt`, `axis.low`, `axis.high`, `start`, `done`, bốn nhãn thẻ, ba `feedback`).

#### slot arrange_s1
answer: arrange_river_dry

#### slot arrange_s2
answer: arrange_river_calm

#### slot arrange_s3
answer: arrange_river_full

#### slot arrange_s4
answer: tray_river_over

#### card arrange_river_dry
label.en: A river almost dry
label.vi: Dòng sông gần cạn
image.brief: [hình vẽ] Hình vẽ mới (SK-169), cùng nét, cùng bảng màu, cùng góc nhìn với `tray_river_over` và `arrange_river_full`, khung vuông 1:1: lòng sông nâu khô nứt nẻ, chỉ còn một dòng nước mảnh ở giữa, bờ cỏ úa vàng, hàng cây ven sông vẫn đứng yên; không nhà, không người, không thuyền, không con vật, không chữ, không mũi tên. Thẻ ô mốc. Từ khoá tìm ảnh (EN): almost dry river bed cracked mud thin stream illustration
image.alt.en: A river bed with only a thin stream
image.alt.vi: Lòng sông chỉ còn một dòng nước mảnh

#### card arrange_river_calm
label.en: A river in its banks
label.vi: Dòng sông trong bờ
feedback.en: Does the water reach the top of the banks?
feedback.vi: Nước đã dâng tới mép bờ chưa?
image.brief: [hình vẽ] Hình vẽ mới (SK-169), cùng nét, cùng bảng màu, cùng góc nhìn với `tray_river_over` và `arrange_river_full`, khung vuông 1:1: con sông nước nâu chảy êm, mặt nước còn thấp hơn mép bờ một đoạn, thấy rõ thành bờ, bờ cỏ xanh, hàng cây ven sông; không nhà, không người, không thuyền, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): calm brown river inside banks illustration
image.alt.en: A calm brown river below its banks
image.alt.vi: Dòng sông nước nâu êm, thấp hơn mép bờ

#### card arrange_river_full
label.en: River fills up
label.vi: Sông đầy nước
feedback.en: Water almost reaches the top. Has it spilled out?
feedback.vi: Nước gần dâng tới mép bờ. Đã tràn ra ngoài chưa?
image.brief: [hình vẽ] Hình vẽ mới (SK-117 lô 5), cùng nét, cùng bảng màu với `tray_river_over`, khung vuông 1:1: con sông nước nâu dâng cao gần đầy tới mép bờ, bờ cỏ và hàng cây ven sông vẫn khô, nước **chưa** tràn ra ngoài; cùng góc nhìn với `tray_river_over`, để thấy rõ hai hình là hai lúc của một con sông; không nhà, không người, không thuyền, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): brown river high water near banks illustration
image.alt.en: A brown river full to its banks
image.alt.vi: Dòng sông nước nâu đầy sát mép bờ

#### card tray_river_over
label.en: River over its banks
label.vi: Sông tràn bờ
feedback.en: Water spills onto dry land. How much water is that?
feedback.vi: Nước tràn lên đất khô. Như vậy là nhiều hay ít nước?
image.brief: [hình vẽ] Một con sông nước nâu dâng cao tràn qua bờ, ngập bãi cỏ và hàng cây ven sông; không có nhà gần bờ, không có người, không có thuyền, không có chữ. Thẻ vuông 1:1. Từ rise và `q2_flood` dùng lại hình này.
image.alt.en: A brown river spilling over its banks
image.alt.vi: Dòng sông nước nâu tràn qua bờ

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 2, 2, 2, 3 (Discoverer 2·3·1). Bốn format: `single_choice` (q1), `fill_blank_bank` (q2), `multi_choice` (q3), `order_sequence` (q4, SK-169), `true_false` (q5, q6). Dãy 6 format: SC · FBB · MC · OS · TF · TF. Mọi câu có hình ở câu hỏi; mọi lựa chọn, mọi thẻ từ có hình.
> Vai của hình: ảnh lũ lụt ở ô Học chỉ đúng (câu q1); ảnh đất khô nứt nẻ ở ô Học chỉ sai (câu q1, vì câu hỏi tìm cảnh lũ), không là lựa chọn đúng ở câu nào; các câu về hạn hán (q3) dùng hình vẽ mới. Không hai câu nào dùng chung một hình lựa chọn.

### q1
id: 64f39b3b-22b2-4214-9c49-9f198275e837
format: single_choice
version: 2
dok: 1
prompt.en: Which picture shows a flood?
prompt.vi: Hình nào cho thấy có lũ lụt?
image.brief: Dùng lại hình `tray_river` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): river boat countryside Vietnam
image.alt.en: A river with a small boat
image.alt.vi: Dòng sông có con đò nhỏ
hint.en: Look for water on land that is usually dry.
hint.vi: Em tìm chỗ nước tràn lên nơi thường ngày khô ráo nhé.
explanation_correct.en: The field is usually dry, but water covers it now.
explanation_correct.vi: Ruộng thường khô, nhưng bây giờ nước tràn ngập.
explanation_wrong.en: Only the flooded field has water over dry land.
explanation_wrong.vi: Chỉ ruộng ngập có nước tràn lên chỗ vốn khô.
> Câu nhớ lại ý chính một. Ba hình vẽ cùng một kiểu: một cánh đồng ở ba trạng thái (ngập nước, khô nứt, lúa xanh bình thường). Hình ngập nước là hình ô Học, hình ruộng nứt là món của kệ Chơi, hình lúa xanh là hình vẽ của *Hô hấp*, nên đáp án không là hình duy nhất bé đã thấy.> Theo hình designer 11/11: ô Lũ lụt là hình vẽ, nên hai lựa chọn sai đổi sang hình vẽ cho cùng loại (trước: ảnh đất nứt của *Động đất và sóng thần*, ảnh ruộng lúa của *Khủng long*).
> Hình câu hỏi là dòng sông lúc bình thường (vật liên quan, không phải đáp án).

#### option q1_cracked
correct: false
feedback.en: Cracked ground means too little water, not too much.
feedback.vi: Đất nứt nẻ là do thiếu nước, không phải thừa.
label.en: a cracked field
label.vi: ruộng khô nứt nẻ
image.brief: [hình vẽ] Một thửa ruộng khô nứt nẻ dưới nắng, vài gốc rạ khô, bờ ruộng trơ đất; không có người, không có con vật, không có chữ. Ảnh gốc chuyển chỗ từ món khay cũ `tray_cracked` về đây (SK-117 lô 5), giữ đúng hình đã vẽ; nửa phải ô "Hai mùa" dùng lại hình này.
image.alt.en: A dry, cracked rice field
image.alt.vi: Thửa ruộng khô nứt nẻ

#### option q1_flooded
correct: true
label.en: a field under water
label.vi: ruộng ngập nước
image.brief: Dùng lại hình `explore_flood`. Từ khoá tìm ảnh (EN): flooded field road village brown water
image.alt.en: A field and a road under brown water
image.alt.vi: Cánh đồng và con đường ngập nước đục

#### option q1_green
correct: false
feedback.en: A green field has just the right water.
feedback.vi: Ruộng lúa xanh có vừa đủ nước.
label.en: a green field
label.vi: ruộng lúa xanh
image.brief: Dùng lại hình `tray_rice` ở bài `ho-hap/giu-phoi-khoe`.
image.alt.en: A green rice field
image.alt.vi: Ruộng lúa xanh
> Ruộng lúa xanh lúc bình thường: lúa đang xanh, không thấy nước ngập.

### q2
id: a60492ec-94bc-4a70-843e-7339aa2bd573
format: fill_blank_bank
version: 2
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `q1_rain` ở bài `be-mat-trai-dat/nui-lua`. Từ khoá tìm ảnh (EN): heavy rain house garden
image.alt.en: Heavy rain falling
image.alt.vi: Mưa to đang rơi
sentence.en: It has hardly rained since spring. This is a {1}.
sentence.vi: Từ mùa xuân tới giờ hầu như không mưa. Đây là một đợt {1}.
answers: q2_drought
hint.en: Think of ponds and fields after many dry weeks.
hint.vi: Em nghĩ tới ao, ruộng sau nhiều tuần không mưa nhé.
explanation_correct.en: Many dry weeks leave ponds and fields short of water.
explanation_correct.vi: Nhiều tuần khô hạn làm ao và ruộng thiếu nước.
explanation_wrong.en: Rain stays away for weeks, so the land dries out.
explanation_wrong.vi: Mưa vắng nhiều tuần, nên đất khô cạn.
> SK-047 (15/11, nháp AI): câu Từ mới phải điền một từ core của bài (flood, drought, rise); câu cũ điền "rain". Câu mới đảo câu của ô Hạn hán: cho nghĩa, bé chọn từ. Ba thẻ là ba thiên tai bé đã học (hạn hán, lũ lụt, bão), cùng là hình vẽ; hai thẻ sai đều là "nhiều nước", ngược với hạn hán. Hình câu hỏi đổi sang mưa to (không cho thấy hạn hán), vốn là hình câu hỏi của câu w3; ở A2 hình này ẩn vì mọi thẻ từ có hình. `version` 2; ba thẻ cũ (gió, nắng, mưa) bỏ. Gợi ý cũ trỏ ô "Drought", tên ô là đáp án.

#### bank q2_drought
label.en: drought
label.vi: hạn hán
image.brief: [hình vẽ] Một cái ao làng cạn trơ đáy bùn khô, chỉ còn một vũng nước nhỏ ở giữa, bờ ao cỏ úa; không có cá chết, không có người, không có chữ. Ảnh gốc chuyển chỗ từ món khay cũ `tray_dry_pond` về đây (SK-117 lô 5), giữ đúng hình đã vẽ.
image.alt.en: A pond with almost no water
image.alt.vi: Cái ao gần cạn hết nước

#### bank q2_flood
label.en: flood
label.vi: lũ lụt
feedback.en: A flood is too much water, not too little.
feedback.vi: Lũ lụt là quá nhiều nước, không phải quá ít.
image.brief: Dùng lại hình `tray_river_over`.
image.alt.en: A brown river spilling over its banks
image.alt.vi: Dòng sông nước nâu tràn qua bờ

#### bank q2_storm
label.en: storm
label.vi: bão
feedback.en: A storm brings lots of rain, not too little.
feedback.vi: Bão mang tới nhiều mưa, không phải quá ít.
image.brief: Dùng lại hình `explore_storm` ở bài `thoi-tiet-va-thien-tai/mua-mua-bao`.
image.alt.en: A seaside village in a storm
image.alt.vi: Làng ven biển trong cơn bão
> SK-047 (15/11): ba thẻ dùng lại hình vẽ có sẵn (hai món kệ Chơi, ô Bão của bài ba); không cần hình mới. Mỗi hình giữ một vai trong bài (ao cạn và sông tràn bờ không là lựa chọn ở câu nào khác).

### q3
id: 477ba184-1af7-4634-b385-6673bf228d70
format: multi_choice
version: 1
dok: 2
prompt.en: What can happen in a drought?
prompt.vi: Khi hạn hán, điều gì có thể xảy ra?
instruction.en: Pick the right answer or answers.
instruction.vi: Chọn đáp án đúng, có thể hơn một.
image.brief: Dùng lại hình `q1` ở bài `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat`. Từ khoá tìm ảnh (EN): sun bright blue sky
image.alt.en: The bright sun in the sky
image.alt.vi: Mặt Trời chói sáng trên trời
hint.en: Think what too little rain does.
hint.vi: Em nghĩ xem mưa quá ít thì sẽ ra sao nhé.
explanation_correct.en: Little rain falls, so water in the ground runs low.
explanation_correct.vi: Mưa ít, nên nước dưới đất cũng cạn dần.
explanation_wrong.en: In a drought, wells run dry and fields turn brown.
explanation_wrong.vi: Khi hạn hán, giếng cạn nước và cỏ úa vàng.
> DOK 2: phân loại bốn cảnh mới (không có ở Học hay Chơi) thành cảnh hạn hán và cảnh lũ. Hai lựa chọn sai là cảnh quá nhiều nước, có sức hút với bé chưa tách được hai hiện tượng. Bốn nhãn cùng dạng "danh từ số nhiều + động từ".> Rà chữ tester 11/11 (n8): hai đáp án cũ "rivers get low", "crops dry up" gần như chép ví dụ ô Hạn hán, gợi ý cũ còn trỏ thẳng các ví dụ đó, nên câu chỉ là nhớ lại. Nay hai đáp án là hai cảnh hạn hán ô Học chưa nói (giếng cạn, đồng cỏ úa), gợi ý chỉ cách nghĩ; câu giữ `dok: 2` và thứ tự câu.
> [CẦN KIỂM] Hạn hán làm giếng cạn nước, cỏ úa vàng.

#### option q3_streets
correct: false
feedback.en: Streets fill with water when there is too much rain.
feedback.vi: Đường ngập nước là khi mưa quá nhiều.
label.en: streets fill with water
label.vi: đường phố ngập nước
image.brief: [hình vẽ] Một đoạn phố ngập nước đục tới bậc thềm các ngôi nhà, nhà cửa nguyên vẹn, cửa đóng; không có người, không có xe, không có biển hiệu, không có chữ.
image.alt.en: A street under water
image.alt.vi: Đường phố ngập nước

#### option q3_ponds
correct: false
feedback.en: Ponds overflow after lots of rain.
feedback.vi: Ao tràn nước là sau những trận mưa to.
label.en: ponds overflow
label.vi: ao tràn nước
image.brief: [hình vẽ] Một cái ao làng đầy nước tràn qua bờ, ngập lối đi quanh ao, trời xám vừa tạnh mưa; không có người, không có chữ.
image.alt.en: A pond spilling over
image.alt.vi: Cái ao tràn nước qua bờ

#### option q3_wells
correct: true
label.en: wells run dry
label.vi: giếng cạn nước
image.brief: [hình vẽ] Một cái giếng làng xây gạch tròn, nhìn chéo từ trên xuống thấy lòng giếng gần cạn, chỉ còn chút nước ở đáy, gầu và dây để bên thành giếng, trời nắng; không có người, không có chữ.
image.alt.en: A well with almost no water
image.alt.vi: Cái giếng gần cạn nước

#### option q3_fields
correct: true
label.en: fields turn brown
label.vi: đồng cỏ úa vàng
image.brief: [hình vẽ] Một đồng cỏ rộng khô úa vàng nâu dưới nắng, cây bụi lơ thơ, không có vết nứt trên đất (khác hình ruộng khô nứt nẻ của phần Chơi); không có người, không có con vật, không có chữ.
image.alt.en: Brown, dry grassy fields
image.alt.vi: Đồng cỏ khô úa vàng
> Bốn hình vẽ cùng nét, cùng cỡ cảnh vừa.

### q4
id: 81e57e47-987a-42d0-b36b-3e66d5fc24cf
format: order_sequence
version: 2
dok: 2
prompt.en: Follow the rain from the mountains to the river.
prompt.vi: Em lần theo mưa từ trên núi ra tới sông.
image.brief: [hình vẽ] Phong cảnh vẽ nghiêng, cùng nét tranh ô "Mưa ở nơi xa": đồi núi bên trái có mây đen và mưa, một con sông chảy từ núi xuống đồng bằng; bên sông có một thửa ruộng trũng, một con đường đắp cao chạy song song, và một ngọn đồi nhỏ; chưa có nước ngập; không có người, không có nhà, không có chữ, không có mũi tên. SK-169: giữ đúng hình câu hỏi q4 cũ, không còn ba bản lựa chọn.
image.alt.en: Hills, a river, a low field and a high road
image.alt.vi: Đồi núi, dòng sông, ruộng trũng và đường đắp cao
answer: q4_rain, q4_streams, q4_river
hint.en: Think of water running downhill.
hint.vi: Em nghĩ tới nước chảy xuống chỗ thấp nhé.
explanation_correct.en: The order is rain, streams, then river. Water runs downhill, so it travels far.
explanation_correct.vi: Thứ tự là mưa, suối, rồi sông. Nước chảy xuống thấp, nên đi được rất xa.
explanation_wrong.en: Rain falls on mountains first, then streams join the river.
explanation_wrong.vi: Mưa rơi trên núi trước, rồi các suối nhập vào sông.
> version 1 thành 2 (SK-169): đổi `single_choice` (chỗ nào ngập trước) → `order_sequence`; đổi điều được hỏi và đáp án; `id` giữ. Dãy 6 format bài này: SC · FBB · MC · OS · TF · TF, khác bài 03 và 05 (`topic_quiz_same_sequence` 03–04, 04–05); chủ đề có đủ `order_sequence` (`topic_format_unused`).
> DOK 2: bé xếp ba chặng của ví dụ hai, ba ô "Rain far away" (mưa trên núi chảy xuống suối, rồi ra sông; sông mang nước đi xa). Ba thẻ lấy từ ba thẻ đầu của chuỗi Chơi `row` cũ (SK-117 lô 5); Chơi nay là trục mực nước, không cùng chuỗi nên không trùng K10.
> Dựa trên ô "Rain far away" (ý chính ba). Câu q6 (sông vẫn có thể dâng lũ ngày nắng) dùng chuỗi này để suy ra. `explanation_correct` theo khuôn "The order is …" + một câu quan hệ (K13).
> [CẦN KIỂM] như `flood_only_where_it_rains` ở `_topic.md`: nước mưa trên núi chảy thành suối nhỏ, suối nhập vào sông lớn, sông mang nước đi xa.

#### item q4_rain
label.en: heavy rain on the mountains
label.vi: mưa to trên núi
image.brief: [hình vẽ] Thẻ dọc khoảng 0,72:1, cắt riêng từ hình `explore_far_rain` (phần bên trái: dãy núi có mây đen và mưa xám; không lấy dòng sông ở mép phải); cùng nét các hình vẽ của bài. Trước là thẻ Chơi `arrange_far_rain` (khoá cũ `arrange.arrange_far_rain`, thẻ vuông 1:1; thẻ OS cần cắt dọc riêng). Từ khoá tìm ảnh (EN): rain on mountains landscape
image.alt.en: Dark clouds and rain over mountains
image.alt.vi: Mây đen và mưa trên dãy núi
> version giữ (SK-170): thẻ `q4_rain` bị khung lọt đoạn sông ở mép phải (tester vòng 2), nên bé thấy sông ngay ở thẻ "mưa trên núi" và lộ thứ tự. Brief thêm: khung cắt chỉ lấy núi, mây đen và mưa, **không** lọt nước sông (designer cắt lại phần bên trái, hay lấy sát hơn). Alt "Rain on the mountains" → "Dark clouds and rain over mountains" (tả đúng điều thẻ phải có: mây đen, mưa, núi; không nhắc sông). Nếu designer chọn ảnh khác, đối chiếu lại alt; alt đọc cho đọc màn hình, sinh lại clip nếu pipeline có.

#### item q4_streams
label.en: water in small streams
label.vi: nước chảy thành suối nhỏ
image.brief: [hình vẽ] Thẻ dọc khoảng 0,72:1, cắt riêng từ hình vẽ `arrange_streams` (SK-117 lô 5): sườn núi xanh sau cơn mưa, mấy dòng suối nhỏ nước trong lấp lánh chảy xuống giữa đá và cây, mưa đã tạnh; không phải bản đồ, không người, không nhà, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): mountain streams flowing downhill illustration
image.alt.en: Small streams running down a hillside
image.alt.vi: Mấy dòng suối nhỏ chảy xuống sườn đồi

#### item q4_river
label.en: a big river carries it away
label.vi: sông lớn mang nước đi xa
image.brief: [hình vẽ] Thẻ dọc khoảng 0,72:1, cắt riêng từ hình `explore_far_rain` (phần bên phải: con sông lớn uốn khúc chảy ra xa về phía đồng bằng; không lấy núi có mưa ở mép trái). Trước là thẻ Chơi `arrange_river_far` (khoá cũ). Từ khoá tìm ảnh (EN): winding river plain landscape
image.alt.en: A big river winding away to the plain
image.alt.vi: Con sông lớn uốn khúc chảy ra đồng bằng

### q5
id: efc0a824-0fb3-49bd-9853-e218af0e9462
format: true_false
version: 1
dok: 2
prompt.en: A lake full of water is a flood.
prompt.vi: Hồ đầy nước là đang có lũ lụt.
image.brief: Dùng lại hình `tray_lake` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): lake calm trees shore
image.alt.en: A calm lake with trees
image.alt.vi: Hồ nước có hàng cây
answer: false
hint.en: Remember where a flood puts water.
hint.vi: Em nhớ lại lũ lụt làm nước tràn lên chỗ nào nhé.
> SK-047 (15/11, nháp AI): gợi ý cũ là câu hỏi có/không mà câu trả lời ("không khô") quyết định đáp án. Gợi ý mới trỏ định nghĩa ở ý chính một, bé tự áp vào cái hồ.
explanation_correct.en: A lake keeps its water, but a flood spills over.
explanation_correct.vi: Hồ giữ nước ở yên trong chỗ của mình, nhưng lũ lụt thì tràn ra ngoài.
explanation_wrong.en: A full lake is just a lake.
explanation_wrong.vi: Hồ đầy nước vẫn chỉ là cái hồ.
feedback_true.en: A lake holds water in its own place.
feedback_true.vi: Hồ chứa nước ở đúng chỗ của hồ.
> DOK 2: áp dụng định nghĩa ở ý chính một ("nơi thường ngày khô ráo") vào một trường hợp dễ nhầm. Câu khẳng định, đáp án Sai. Câu w2 dùng ảnh hồ này làm lựa chọn sai ("không phải dòng sông"), một ý khác, không trái nhau.
> Giải thích khi đúng không mở đầu bằng "Yes!" (đáp án Sai).

### q6
id: f3bd63c4-4c52-416b-b487-48c75cd2a048
format: true_false
version: 1
dok: 3
misconception: flood_only_where_it_rains
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
image.brief: [hình vẽ] Một con sông chảy qua làng dưới trời nắng xanh, nước sông màu nâu đục, dâng gần tới mép bờ; bến sông có mấy bậc đá; không thấy núi, không thấy mây đen hay mưa; nhà cửa nguyên vẹn, không có người, không có chữ. Câu w2 bài năm dùng lại hình này.
image.alt.en: A brown river on a sunny day
image.alt.vi: Dòng sông nước nâu ngày nắng
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: It is sunny here, but the river can still flood.
statement.vi: Ở đây trời nắng, nhưng sông vẫn có thể dâng lũ.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: true
hint.en: Think of where this river's water comes from.
hint.vi: Em nghĩ xem nước sông này từ đâu chảy về nhé.
> SK-047 (15/11, nháp AI): gợi ý cũ trỏ ô "Rain far away" · "Mưa ở nơi xa", tên ô gần như là lời giải. Gợi ý mới hỏi nguồn nước của sông, bé tự nối với mưa trên núi.
explanation_correct.en: Rivers carry far-away rain here, so it can flood.
explanation_correct.vi: Sông mang nước mưa từ xa về đây, nên sông có thể dâng lũ.
explanation_wrong.en: This brown river may carry rain from far away.
explanation_wrong.vi: Dòng sông nâu này có thể mang nước mưa từ xa.
feedback_false.en: Sunshine here does not stop rain far away.
feedback_false.vi: Ở đây nắng, nhưng nơi xa vẫn có thể mưa.
> Lời Na, hình và đáp án Đúng đúng như `_topic.md` (mục "Câu sáu, lời Na" và bảng Đáp án Đúng/Sai). Đây cũng là câu "Em nghĩ sao?" của bài một.
> DOK 3: bé hoà giải hai điều nghe như ngược nhau (trời nắng, sông vẫn có thể dâng lũ). Bé còn nghĩ "lũ chỉ đến khi mưa tại chỗ" sẽ chọn "Na chưa đúng". Ô "Mưa ở nơi xa" chỉ cho thấy mưa trên núi chảy theo sông đi xa; bé phải tự nối tới một nơi đang nắng.
> Hình câu hỏi không vẽ núi hay mây đen (bằng chứng của gợi ý), chỉ vẽ dòng sông nước nâu ở nơi trời nắng.
> [CẦN KIỂM] như `flood_only_where_it_rains` ở `_topic.md`.

## Từ vựng

### flood
id: f13b9be2-41a2-47db-88ab-c708fb058adb
tier: core
term.en: flood
term.vi: lũ lụt
example.en: After days of rain, the river flooded the fields.
example.vi: Sau nhiều ngày mưa, nước sông tràn ngập ruộng đồng.
image.brief: Dùng lại hình `explore_flood`. Từ khoá tìm ảnh (EN): flooded field road village brown water
image.alt.en: A field and a road under brown water
image.alt.vi: Cánh đồng và con đường ngập nước đục

### drought
id: 874df7a2-c9d1-46f5-83a7-1118b9d5df57
tier: core
term.en: drought
term.vi: hạn hán
example.en: In a drought, ponds and rivers get low.
example.vi: Khi có hạn hán, ao hồ và sông suối cạn nước.
image.brief: Dùng lại hình `q2` ở bài `be-mat-trai-dat/dong-dat-va-song-than`. Từ khoá tìm ảnh (EN): mud cracked dry ground
image.alt.en: Dry ground cracked into pieces
image.alt.vi: Mặt đất khô nứt thành nhiều mảng
> Nghe thử giọng EN đọc "drought".

### rise
id: e2320486-31c4-4a94-b32a-dfad82f62f15
tier: core
term.en: rise
term.vi: dâng lên
example.en: The river rises after heavy rain.
example.vi: Sau mưa to, nước sông dâng lên.
image.brief: Dùng lại hình `tray_river_over`.
image.alt.en: A brown river spilling over its banks
image.alt.vi: Dòng sông nước nâu tràn qua bờ

### crop
id: c36e1aa9-8cf4-4f4d-8e29-cd720df1c15c
tier: extra
term.en: crop
term.vi: cây trồng
example.en: Farmers need rain for their crops.
example.vi: Nhà nông cần mưa cho cây trồng.
image.brief: Dùng lại hình `q2_rice` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): green rice paddy field Vietnam wide view
image.alt.en: A green rice field
image.alt.vi: Ruộng lúa xanh

### store
id: 0ca0ac54-430c-4648-a559-734218a3d8d5
tier: extra
term.en: store
term.vi: trữ, cất giữ
example.en: We store rainwater in a big jar.
example.vi: Nhà em trữ nước mưa trong chum to.
image.brief: [hình vẽ] Một cái chum sành to đặt dưới máng nước của mái ngói, nước mưa từ máng chảy vào chum; không có người, không có chữ. Ảnh gốc chuyển chỗ từ món khay cũ `tray_jar` về đây (SK-117 lô 5), giữ đúng hình đã vẽ.
image.alt.en: A clay jar catching rain from a roof
image.alt.vi: Chum sành hứng nước mưa từ mái nhà
> `term.vi` có dấu phẩy: nhờ nghe thử giọng VI. "Store" ở đây là động từ (trữ), không phải cửa hàng; câu ví dụ và hình làm rõ nghĩa.

## Thưởng

### floating_season
id: 8d9ba54c-a35e-4a3a-971b-250123b887bb
set: weather
rarity: common
name.en: Floating season
name.vi: Mùa nước nổi
tag.en: Floods
tag.vi: Lũ lụt
fact.en: Each year, Mekong floods bring fish and rich mud. Long ago, Nile floods did the same in Egypt.
fact.vi: Mỗi năm, mùa nước nổi ở đồng bằng sông Cửu Long mang về cá tôm và phù sa. Ngày xưa, lũ sông Nin ở Ai Cập cũng bồi phù sa như vậy.
> [CẦN KIỂM] Mùa nước nổi (khoảng tháng tám tới tháng mười một) ở đồng bằng sông Cửu Long là lũ hằng năm, mang phù sa bồi đắp ruộng đồng và nhiều cá, tôm; lũ quá lớn vẫn gây hại. Thẻ cho bé thấy lũ không chỉ có hại; "phù sa" để dành *Đá và đất*, ở đây chỉ nhắc.
> SK-063 (22/11, bảng G5 của tester, dòng 4): thêm ví dụ sông Nin đứng cạnh đồng bằng sông Cửu Long; bỏ câu "Farmers wait for them." · "Nhà nông mong mùa nước về." để thẻ không dài thêm. Tester đề xuất thì hiện tại ("The Nile leaves rich mud after its flood"); biên tập viết "Long ago" · "Ngày xưa" vì từ khi có đập cao Aswan (khoảng năm một nghìn chín trăm bảy mươi) lũ hằng năm của sông Nin không còn tràn tới đồng ruộng Ai Cập. [CẦN KIỂM] mốc đập Aswan và cách nói này. Chữ "sông Nin" bé đã gặp ở *Đá và đất* bài 9, 10 (đứng sau chủ đề này; ở đây là lần gặp đầu nếu bé học theo thứ tự, không cần biết trước). Không cần hình mới (hình mùa nước nổi giữ). Chạy lại `tts` EN và VI cho `fact`.
image.brief: [hình vẽ] Cánh đồng ngập nước mênh mông mùa nước nổi ở đồng bằng sông Cửu Long, hai hàng cây xanh nhô lên khỏi mặt nước, một chiếc xuồng nhỏ ở rất xa; không có người, trời trong; không có nhà ngập, không có chữ. Từ khoá tìm ảnh (EN): Mekong Delta flooded fields boat
> Theo hình designer 11/11: ảnh mùa nước nổi hợp giấy phép chỉ có ảnh vệ tinh thấy đất liền (gần như bản đồ) hoặc ảnh có người, nên vẽ.
image.alt.en: Flooded fields in the Mekong Delta
image.alt.vi: Cánh đồng mùa nước nổi ở đồng bằng sông Cửu Long

## Ghi chú cho hoạ sĩ

- **Loại hình (theo hình designer làm 11/11):** ba thẻ câu w1, câu w2, q2, q5 và ô Hạn hán là ảnh chụp (dùng lại của chủ đề khác); ô Lũ lụt, ô Mưa ở nơi xa, kệ Chơi, câu q1, q3, q4, q6 và thẻ thưởng là hình tự vẽ (`_topic.md`, Quy ước hình mục hai). Ô "Hai mùa" là hình ghép từ hai hình vẽ. Từ `crop` và `drought` giữ ảnh chụp (không nằm trong câu nào phải toàn hình vẽ). SK-063: hình câu hỏi w1 nay là hình vẽ (sân lặng gió của bài ba), ô "Cùng người lớn" là hình vẽ có trẻ của bài lưu kho.
- **Ảnh nguồn mới:** không có. Hai ảnh brief cần tìm (lũ không người, mùa nước nổi) đều không có ảnh hợp lệ, nên vẽ.
- **Hình tự vẽ (hai mươi mốt):**
  - Học (hai): cánh đồng và đường làng ngập nước đục (`explore_flood`); tranh phong cảnh mưa trên núi chảy xuống sông (`explore_far_rain`).
  - Thưởng (một): cánh đồng mùa nước nổi, hai hàng cây nhô lên, xuồng nhỏ ở xa.
  - Chơi (SK-117 lô 5, hai hình mới): `arrange_streams` (mấy dòng suối nhỏ chảy xuống sườn núi sau mưa), `arrange_river_full` (sông nước nâu đầy sát mép bờ, cùng góc nhìn `tray_river_over`). Cắt vuông 1:1 hai lần từ `explore_far_rain` (`arrange_far_rain` trái, `arrange_river_far` phải). `tray_river_over` giữ khoá, làm thẻ ô mốc cuối. **Ảnh gốc chuyển chỗ:** `tray_cracked` → `q1_cracked`; `tray_dry_pond` → hình câu `q2`; `tray_jar` → từ `store`. Ảnh thôi dùng (đã vẽ, không cần thêm): `tray_fields`, `tray_tap`, `tray_leak`, `tray_hose`, `tray_tank`.
  - Quiz (chín): phố ngập nước, ao tràn nước, giếng gần cạn, đồng cỏ úa vàng (q3; hai hình sau thay sông cạn và luống ngô theo rà chữ tester 11/11, n8); phong cảnh đồi núi, sông, ruộng trũng, đường đắp cao, đồi nhỏ, và ba bản đánh dấu một chỗ (q4, bốn hình); dòng sông nước nâu ngày nắng (q6).
- **Hình ghép (một):** `explore_seasons`, ghép `explore_flood` (trái) với `q1_cracked` (phải), hai nửa đều là hình vẽ.
- **Dùng lại:** từ *Bề mặt Trái Đất* `dong-dat-va-song-than/q2` (ô Hạn hán, từ `drought`), `dat-va-nuoc-tren-trai-dat/tray_sea`, `tray_mountain`, `tray_forest`, `tray_lake`, `tray_pond`, `tray_river` (w1, w2, hình câu q1, q5), `nui-lua/q1_rain`, `q3_sun` (w3, q2, q3); từ *Hô hấp* `vi-sao-ta-phai-tho/w1` (q2), `giu-phoi-khoe/tray_rice` (q1_green, hình vẽ); từ *Khủng long* `trai-dat-rat-lau-ve-truoc/q2_rice` (từ `crop`); từ bài một `explore_cloudy` (w2); từ bài ba `q6` (w1, SK-063: thay `explore_forecast`, bài ba đã bỏ ô "Dự báo"), `explore_storm` (thẻ q2_storm); từ bài lưu kho `an-toan-khi-co-bao-lu` `tray_dry` (ô Cùng người lớn, SK-063). Trong bài: `explore_flood` (q1, từ `flood`, ô Hai mùa), `q1_cracked` (ô Hai mùa), `q2` (hình câu hỏi), `tray_river_over` (thẻ Chơi, `q2_flood`, từ `rise`), `explore_far_rain` (ô Học, hai thẻ Chơi), `store` (từ).
- **SK-063, hình:** không cần hình mới. Hai chỗ đổi trong file chọn ảnh `lu-lut-va-han-han.json`: `w1` đổi `same_as` sang `q6` ở bài `mua-mua-bao`; thêm `learn.explore.explore_grown_up` `same_as` `tray_dry` ở bài `an-toan-khi-co-bao-lu`.
- **Bài khác dùng lại hình của bài này:** bài năm mới câu w1 (`q6`, hình câu hỏi). *Đá và đất* `the-nao-la-dat-tot` dùng `explore_seasons` (giữ nguyên).
- **Không gây sợ** (`_topic.md`, Quy ước hình mục bốn): cảnh lũ không có người lội nước, không có nhà đổ, xe trôi, con vật chết; cảnh hạn không có cá chết, con vật gầy; nhà cửa nguyên vẹn.
- **Tranh không phải bản đồ:** `explore_far_rain` và câu q4 là phong cảnh vẽ nghiêng, không có tên nơi chốn, không có đường biên giới.
- **Các lựa chọn trong một câu cùng khung, cùng kiểu:** w1 ba ảnh nơi chốn của cùng phần Chơi *Đất và nước trên Trái Đất* (biển, núi, rừng); w2 ba ảnh nơi có nước; q1 ba hình vẽ một cánh đồng ở ba trạng thái; q2 ba ảnh thời tiết; q3 bốn hình vẽ cảnh cùng cỡ; q4 ba bản của cùng một hình.
- **Màu:** Học: lũ lụt `cham`, hạn hán `vang_hoe`, mưa ở nơi xa `gi_dong`, hai mùa `do_son`, cùng người lớn `nau_dat`. Chơi: lũ lụt `cham`, hạn hán `vang_hoe`, trữ nước `gi_dong`, nhóm "Không giữ nước" `do_son`.

## Ghi chú cho dev

- **SK-063 (22/11):** đổi câu w1 (`version` 3) và khối `explore` (`version` 2, thêm nhóm `explore_grown_up`); không có dòng `id:` mới. Chạy lại `tts` EN và VI cho câu w1, ô "Cùng người lớn" và hai thẻ sai của câu w1 (feedback đổi chữ "storms" thành "typhoons").
- **Block và format:**
  - Học: `explore_groups` (`explore`, năm nhóm: bốn ô tự nhiên và ô "Cùng người lớn"), `word_list` (`new_words`, ba từ core: flood, drought, rise).
  - Chơi (SK-169): `arrange_board` `axis` (`arrange`, `version` 2, giữ `id`): bốn ô, một ô `fixed` (s1, mốc đầu thấp), ba thẻ bé đặt, `axis.low` "Too little water", `axis.high` "Too much water", không `tick`, không nhãn mũi tên, không nền. Thẻ `arrange_far_rain`, `arrange_streams`, `arrange_river_far` chuyển thành thẻ q4.
  - Khởi động: `fill_blank_bank` (w1, `recall_from.lesson: thoi-tiet-va-thien-tai/mua-mua-bao`), `single_choice` (w2, `recall_from.lesson: be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`, đã có id), `true_false` (w3 Đúng, `recall_from.lesson: thoi-tiet-va-thien-tai/nang-mua-gio-may`). DOK một.
  - Quiz: `single_choice` (q1), `order_sequence` (q4, ba thẻ, SK-169), `fill_blank_bank` (q2, ba thẻ có hình), `multi_choice` (q3, bốn lựa chọn, hai đúng), `true_false` (q5 Sai; q6 Đúng, `speaker: na`).
  - DOK từ q1 tới q6: 1, 1, 2, 2, 2, 3.
  - Câu có `misconception`: q6, key `flood_only_where_it_rains`.
- **Tham chiếu:** chạy `ids` cho bài một, bài ba trước bài này.
- **Vị trí đáp án đúng:** hết hiệu lực 15/11 (SK-047, app xáo lựa chọn và kho thẻ từ).
- **q2 (15/11, SK-047):** câu Từ mới "drought", `version` 2.
- **Màn Chơi, ví dụ để kiểm:** mở màn → `start` (hai đầu đã đặt); đặt Nước chảy xuống suối, Sông mang nước đi xa, Sông đầy nước theo thứ tự → `done`; đặt Sông đầy nước vào ô thứ hai → thẻ nảy về, hiện `feedback`.
- **Nhãn dài:** "River carries it far", "Sông mang nước đi xa" (thẻ Chơi), "đường phố ngập nước", "streets fill with water" (q3), "con đường đắp cao" (q4). Nhờ tester xem trên iPhone bề rộng nhỏ nhất.
- **Câu q4 (SK-169):** `order_sequence` ba thẻ dọc 0,72:1, nhãn "heavy rain on the mountains", "water in small streams", "a big river carries it away" (nhãn dài, nhờ tester xem trên iPhone nhỏ nhất). **Designer (SK-169):** ảnh mới `arrange_river_dry`, `arrange_river_calm` (hình vẽ vuông 1:1, cùng nét `tray_river_over`); ba thẻ q4 cắt dọc từ `explore_far_rain` (trái, phải) và `arrange_streams`; **bỏ khoá** `q4_low`, `q4_road`, `q4_hill` (ba bản đánh dấu; grep `same_as` và "Dùng lại hình" toàn `content/` trước); giữ hình câu hỏi `q4`; các khoá `arrange.arrange_far_rain`, `arrange.arrange_river_far` thôi là thẻ Chơi.
- **Số từ EN trên một màn:** Học khoảng ba mươi sáu (mục tiêu 9, hướng dẫn 3, năm nhãn 9, câu dài nhất 10, ô Từ mới 5); hai từ thêm là nhãn ô "Cùng người lớn" (SK-063), như bài hai, ba, năm. Nhiều chữ nhất ở Quiz là q3 (khoảng ba mươi: câu hỏi 7, hướng dẫn 5, bốn nhãn 12, giải thích 8 đến 10) và q4 (khoảng hai mươi lăm).
- **Từ EN có thể ngoài Starters/Movers:** từ mới flood, drought, rise, crop, store; covers, usually, mountains, streams, spreads, seasons, tap, leaking, pipe, hosing, tank, banks, overflow, wells, Mekong, farmers, mud.
- **Giọng đọc:** EN "drought", "Mekong", "Nile", "Egypt" (thẻ thưởng, SK-063); VI "sông Nin", "Ai Cập"; VI `term.vi` có dấu phẩy ở `store`. Chuỗi VI không có chữ số, ký hiệu, dấu "—".
- **Asset:** không có audio, `asset` trong markdown.
