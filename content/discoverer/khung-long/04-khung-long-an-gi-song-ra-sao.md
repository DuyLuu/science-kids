---
id: db1ae2e8-cfcf-442e-a7bc-b433141c43d0
topic: khung-long
slug: khung-long-an-gi-song-ra-sao
order: 4
stage: apply
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: How dinosaurs lived
vi: Khủng long ăn gì, sống ra sao?
> Nháp do AI soạn (content-editor), chưa duyệt. Ticket SK-032, ngày 9/11/2026. Mọi dòng `id:` để trống; phiên chính chạy `ids`. Đã sửa theo rà chữ tester 9/11 (ticket SK-032, mục "Sửa theo rà chữ").

## Mục tiêu
en: I can use fossil clues to say how dinosaurs lived.
vi: Em dựa vào manh mối từ hoá thạch để kể khủng long sống ra sao.
> Bài vận dụng (`stage: apply`, Duy 9/11 đổi chỗ bài ba và bài bốn). Bài ba đã dạy hoá thạch là gì; bài này đọc hoá thạch như manh mối: răng cho biết thức ăn, dấu chân cho biết đi theo đàn, tổ trứng cho biết khủng long con nở ra sao. Mục tiêu, ba ý chính và từ vựng giữ đúng hàng bài bốn trong bảng kế hoạch ở `_topic.md`.

## Ý chính
1.en: Baby dinosaurs hatched from eggs in nests.
1.vi: Khủng long con nở ra từ trứng trong tổ.
> [CẦN KIỂM] Mọi loài khủng long đã biết đều đẻ trứng; trứng đặt trong tổ trên mặt đất (có loài vùi trứng trong đất cát hoặc đống lá). Biên tập nhớ, chưa tra nguồn.
2.en: Many dinosaurs ate plants, and some ate meat.
2.vi: Nhiều loài khủng long ăn thực vật, một số loài ăn thịt.
> [CẦN KIỂM] Số loài ăn thực vật nhiều hơn số loài ăn thịt (`all_dinosaurs_ate_meat` ở `_topic.md`). Chữ cho trẻ chỉ nói "nhiều loài", "một số loài".
3.en: Teeth show what they ate. Footprints show they walked in herds.
3.vi: Răng cho biết chúng ăn gì. Dấu chân cho biết chúng đi thành đàn.
> Vòng 2 (08/12): sửa `key_point_picture`. Trước: "Teeth and footprints are clues to how they lived." · "Răng và dấu chân là manh mối cho biết chúng sống ra sao." (chung đúng một từ "teeth" với ô). Nay câu hai ("Footprints show they walked in herds.") chung footprints, show, walked, herds với câu chính ô Cách tự vệ ("Footprints show some plant-eaters walked together in herds.") nên ghép ô 4; câu một giữ phần răng (ô 2, 3). Ý chính còn hai câu, mỗi câu ≤ 10 từ, không "X is called Y". Cần dev chạy lại `validate --key-points` và ios-dev đổi dòng kỳ vọng ý 3 của bài này sang ô 4 (trước ô 3).
> K1–K16 (SK-134, 08/12): bậc viết lại chữ theo luật 6 (tự chấm trước: trượt 2 tiêu chí nặng K5, K10); làm ở mức viết lại ví dụ Học, giải thích và gợi ý Quiz; giữ ý chính, nhãn và câu chính các ô (để ghép ý chính không đổi), Chơi, ảnh, đáp án, lựa chọn, từ vựng; trước trượt 6/16 (K2, K5, K10, K12, K13, K15) → sau 0/16. K14 tay = 2 (herbivore, carnivore); `nest`, `hatch`, `herd`, `clue` là từ thường (như `fuel`, `squeeze` ở luật đếm), `armour`, `tail club` là tên bộ phận có hình ở ví dụ và Chơi; nếu `terms` đếm hết thì phần vượt là từ thường có hình. K10: q1 ← ô Trứng và tổ; q2 ← ô Ăn thịt (răng nhọn, như con dao); q3 ← ô Ăn thực vật (răng dẹt, như con trâu); q4 ← ô Cách tự vệ ví dụ một (nhiều dấu chân cùng hướng là đàn); q5 ← ô Ăn thực vật ví dụ ba (cổ dài với tới lá) và ô Cách tự vệ ví dụ ba (sừng, giáp); q6 ← ô Ăn thịt ví dụ một và ô Ăn thực vật. K13: mọi giải thích có "vì/nên", so sánh hoặc đối chiếu hai điều. K12: q3 gợi ý răng con trâu, q4 hỏi đếm đường dấu chân (không có/không).
> Tự chấm vòng 2 (08/12): K14 tay = 3: herbivore, carnivore, herd (thẻ từ vựng và ô Cách tự vệ); `clue`, `plant-eater(s)` không tính (từ thường và nhãn ô, pm 08/12; `plant-eaters` là cách nói quen của bài, không phải từ thứ tư). K13 q5, q6 nay có "so" nối lý do. Gợi ý và giải thích EN rút về ≤ 10 từ. Ý chính 3 sửa (xem trên); các phần khác giữ.
> Ghép ý chính (trước vòng 2): giữ nguyên nhãn, câu chính và ý chính nên không đổi so với trước khi viết lại (bản trước 0 `key_point_picture`; mặc định 1, 2, 3 như `KeyPointPicturesTests`). Ý 2 ghép ô Plant-eaters hay Meat-eaters hoà gần nhau (cùng số từ chung) từ trước, nhờ dev xác nhận bằng `validate --key-points`.

## Khởi động

> Ba câu theo bảng Khởi động ở `_topic.md`, giãn cách theo syllabus-progression mục 7.
> - w1, w2 ôn bài ba *Hoá thạch kể chuyện khủng long* (bài trước, cách khoảng một ngày). w1 ôn ý "hoá thạch là thứ từ rất lâu về trước, đã hoá thành đá"; w2 ôn ý "dấu chân và trứng cũng thành hoá thạch", chuẩn bị cho ô Trứng và tổ, ô Cách tự vệ của bài này.
> - w3 ôn bài hai *Khủng long là gì?* (cách hai bài): thằn lằn bay sống cùng thời khủng long. Câu này không gắn key misconception; Quiz dành câu đó cho `all_dinosaurs_ate_meat` (q6).
> - Rà chéo 9/11 đã đối chiếu với bài ba thật: w1 dùng đúng ba món của phần Chơi bài ba (dấu chân in trên đá, dấu chân trên cát ướt, khủng long đồ chơi bằng nhựa), cùng chữ và cùng hình; w2 ôn ý một bài ba ("Fossils are bones, teeth, eggs and footprints from long ago"); w3 ôn ý ba và câu q6 bài hai.
> - Đáp án Đúng/Sai theo bảng ở `_topic.md`: w2 Sai, w3 Đúng.

### w1
id: a5d9bd1b-3f94-42c5-8b12-2871616300b7
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: khung-long/hoa-thach-ke-chuyen-khung-long
prompt.en: Which one is a fossil?
prompt.vi: Cái nào là hoá thạch?
image.brief: Dùng lại hình `hoa-thach-ke-chuyen-khung-long/q4`
image.alt.en: Tools for finding fossils
image.alt.vi: Dụng cụ tìm hoá thạch
hint.en: Fossils are very old. Which one is that old?
hint.vi: Hoá thạch rất cũ. Cái nào cũ như vậy?
explanation_correct.en: It turned to rock, so it is a fossil.
explanation_correct.vi: Nó đã hoá thành đá, nên là hoá thạch.
explanation_wrong.en: The toy and wet sand are new, not rock.
explanation_wrong.vi: Đồ chơi và cát ướt là đồ mới, không phải đá.
> Hình câu hỏi là cảnh chung, không có hoá thạch, để không lộ đáp án (Quy ước hình, mục bốn): dùng lại ảnh dụng cụ tìm hoá thạch của câu q4 bài ba (rà chéo 9/11, thay cho ảnh bàn làm việc riêng; ảnh Duy duyệt ở SK-033 là bộ dụng cụ trên nền trắng, không có vách đá bãi đào). Câu q2 cũng dùng hình này.
> Câu phân loại (luật rà chéo 9/11): nhãn và `alt` của ba lựa chọn không có chữ "fossil" · "hoá thạch".

#### option w1_toy
correct: false
feedback.en: A toy is new, made of plastic.
feedback.vi: Đồ chơi là đồ mới, làm bằng nhựa.
label.en: toy dinosaur
label.vi: khủng long đồ chơi
image.brief: Dùng lại hình `q6` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): plastic toy dinosaur on table
image.alt.en: A plastic toy dinosaur
image.alt.vi: Khủng long đồ chơi bằng nhựa
> SK-033 (10/11): món `tray_toy` bài ba dùng nguyên ảnh câu q6 bài một, nên lựa chọn này trỏ thẳng về ảnh gốc đó (Quy ước hình mục ba: không trỏ qua một hình dùng lại khác), đúng như file chọn ảnh. (SK-169: phần Chơi bài ba nay là hàng ba bước, không còn món đồ chơi; hình vẫn là ảnh bài một.) w1 ôn ý "hoá thạch là thứ đã hoá thành đá" ở ô Học bài ba, không ôn phần Chơi.

#### option w1_rock
correct: true
label.en: footprint in rock
label.vi: dấu chân in trên đá
image.brief: Dùng lại hình `hoa-thach-ke-chuyen-khung-long/footprint` (từ vựng `footprint`, ảnh gốc từ SK-169)
image.alt.en: A dinosaur footprint in rock
image.alt.vi: Dấu chân khủng long in trên đá
> Nhãn tiếng Việt đổi "dấu chân trong đá" thành "dấu chân in trên đá" cho khớp đúng tên món ở phần Chơi bài ba (bảng Tên gọi).
#### option w1_sand
correct: false
feedback.en: Prints in wet sand soon wash away.
feedback.vi: Dấu chân trên cát ướt sớm bị nước xoá.
label.en: footprint in wet sand
label.vi: dấu chân trên cát ướt
image.brief: [ảnh] Nhiều dấu chân con chó in rõ đệm chân và các ngón tròn trên cát bãi biển, chụp thẳng từ trên xuống, cùng kiểu chụp với ảnh `footprint`; nhiều dấu lẫn nhau, không thành một đường; cát hơi khô, không thấy mép sóng; không thấy con chó, không có người, không có chữ. SK-169: ảnh gốc chuyển từ thẻ Chơi `tray_sand_prints` bài ba (đã bỏ). Từ khoá tìm ảnh (EN): dog paw prints sand beach top view
image.alt.en: Dog footprints in wet sand
image.alt.vi: Dấu chân chó trên cát ướt
> Rà chữ tester 9/11 (N4): hình gốc ở bài ba đổi từ dấu chân chim sang dấu chân chó, để không gợi chuyện chim và khủng long (Duy 9/11). Chỗ khác nhau với lựa chọn w1_rock vẫn nhìn thấy được: cát ướt hôm nay và đá rất cũ, đúng ý bé cần nhớ.

### w2
id: d61b001a-e783-41a0-a926-3f09ba13f458
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: khung-long/hoa-thach-ke-chuyen-khung-long
prompt.en: Only bones can become fossils.
prompt.vi: Chỉ có xương mới thành hoá thạch.
image.brief: [ảnh] Một khúc xương đùi hoá thạch khủng long rất lớn, màu xám nâu nhạt, nằm ngang trên giá trưng bày trong tủ kính bảo tàng; nền sáng; đã cắt bỏ mép tủ phía trên; không có người, không thấy biển tên. SK-169: ảnh gốc chuyển từ thẻ Chơi `tray_rock_bone` bài ba (đã bỏ). Từ khoá tìm ảnh (EN): dinosaur femur fossil museum display
image.alt.en: A fossil bone in a museum
image.alt.vi: Khúc xương hoá thạch trong bảo tàng
answer: false
hint.en: Remember the pictures of fossils in the last lesson.
hint.vi: Em nhớ lại những hình hoá thạch ở bài trước nhé.
explanation_correct.en: Footprints and eggs turn to rock, so they are fossils.
explanation_correct.vi: Dấu chân và trứng cũng hoá thành đá, nên cũng là hoá thạch.
explanation_wrong.en: Footprints and eggs can turn to rock, too.
explanation_wrong.vi: Dấu chân và trứng cũng có thể hoá đá.
feedback_true.en: Last lesson showed eggs in rock, too.
feedback_true.vi: Bài trước em đã thấy cả trứng trong đá.
> version giữ (SK-169): chỉ đổi lời `hint` và `feedback_true` (bỏ "trò tìm hoá thạch"/"fossil game", vì phần Chơi bài ba nay là hàng ba bước, không còn trò xếp giỏ). Hình đổi chỗ gốc (xem brief). Đáp án, điều được hỏi không đổi.
> Câu trong bảng Khởi động ở `_topic.md`, đáp án Sai. Giải thích khi đúng không mở đầu bằng "Yes!", vì bé vừa chọn Sai. Hình chỉ có một khúc xương, không có trứng hay dấu chân, để không lộ đáp án.
> Rà chữ tester 9/11 (N2): gợi ý cũ "Tất cả đều là xương sao?" đã nói ý trả lời. Gợi ý mới chỉ chỗ cần nhớ (phần Chơi "Tìm ba loại hoá thạch" của bài ba), không nêu đáp án.

### w3
id: 516b3c14-2fae-498e-a6cd-d06f750645b9
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: khung-long/khung-long-la-gi
prompt.en: Flying reptiles lived at the same time as dinosaurs.
prompt.vi: Thằn lằn bay sống cùng thời với khủng long.
image.brief: Dùng lại hình `khung-long-la-gi/tray_pterosaur` (tranh thằn lằn bay đang bay trên nền trắng, không có khủng long, như câu q6 bài hai; không cắt nửa trên của hình ghép explore_not_dinosaurs bài hai như brief đầu)
image.alt.en: A painting of a flying reptile
image.alt.vi: Tranh vẽ thằn lằn bay
answer: true
hint.en: Remember the animals that were not dinosaurs.
hint.vi: Em nhớ lại những con vật không phải khủng long nhé.
> SK-047 (15/11, nháp AI): gợi ý cũ hỏi "nó sống vào thời nào", câu trả lời chính là câu khẳng định. Gợi ý mới chỉ trỏ chỗ cần nhớ (ô Không phải khủng long, bài hai).
explanation_correct.en: They lived then, but they were not dinosaurs.
explanation_correct.vi: Chúng sống cùng thời, nhưng không phải khủng long.
explanation_wrong.en: Both lived in dinosaur times. One flew, one walked.
explanation_wrong.vi: Cả hai sống thời khủng long. Một con bay, một con đi bộ.
feedback_false.en: Flying reptiles soared above dinosaurs long ago.
feedback_false.vi: Thằn lằn bay từng bay trên đầu khủng long.
> Câu trong bảng Khởi động ở `_topic.md`, đáp án Đúng. Giải thích khi đúng nhắc lại cả ý sửa `big_old_animal_is_dinosaur` của bài hai (sống cùng thời nhưng không phải khủng long), không gắn key.
> Hình không có khủng long trong cảnh: có khủng long thì hình lộ đáp án "cùng thời". `alt` ghi "Tranh vẽ", theo Quy ước hình mục năm.
> [CẦN KIỂM] Thằn lằn bay sống cùng thời khủng long, từ kỷ Tam Điệp tới cuối kỷ Phấn Trắng (biên tập nhớ, chưa tra nguồn).

## Học

> Câu hỏi trục: How do we know how dinosaurs lived? · Làm sao mình biết khủng long đã sống ra sao?
> SK-134 (08/12): nhãn, câu chính và ý chính giữ nguyên (ghép ý chính mặc định 1, 2, 3 như `KeyPointPicturesTests`, không có dòng riêng cho bài này). Chỉ đổi ví dụ: ô Trứng và tổ đặt câu hỏi dẫn ("vậy làm sao biết chúng ăn gì?"); ô Ăn thực vật, ô Ăn thịt có so sánh đời thường (răng con trâu, con dao); ô Cách tự vệ trả lời bằng dấu chân và cho bé thấy manh mối (K4, K5).
> Bốn ô theo bảng kế hoạch, xếp từ thấy được tới suy ra:
> - ô Trứng và tổ (ý một): tổ trứng hoá thạch, nhìn là thấy;
> - ô Khủng long ăn thực vật và ô Khủng long ăn thịt (ý hai): đặt hai loại răng cạnh nhau để bé so;
> - ô Cách tự vệ (ý ba): dấu chân cả đàn là manh mối cho điều không ai nhìn thấy được (đi theo đàn), thêm sừng, giáp, đuôi chuỳ.
>
> Ô thứ tư đổi nhãn từ "Sống theo đàn" thành "Staying safe" · "Cách tự vệ", để trùng tên nhóm bắt buộc thứ ba ở phần Chơi. Câu của ô vẫn nói về đàn (dấu chân là manh mối), sừng và giáp nằm ở món ví dụ. `_topic.md` đã sửa theo (rà chéo 9/11).
> Không dùng `sentence_card`: app 0.1.0 chỉ hiện `explore_groups` đầu tiên và `word_list` đầu tiên ở màn Học.

### explore
id: 1b682532-48a5-4eae-9798-1c65e5d1f28c
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_eggs
label.en: Eggs and nests
label.vi: Trứng và tổ
color: vang_hoe
sentence.en: Baby dinosaurs came out of eggs in nests.
sentence.vi: Khủng long con chui ra từ trứng trong tổ.
> version giữ (SK-169): câu chính ô đầu đổi "hatched" thành "came out of" để ô đầu chỉ nói điều bé đã biết (bài ba đã không còn dạy "hatch" ở phần Chơi); từ `hatch` dạy ở từ vựng. Ý chính 1 giữ nguyên "hatched from eggs"; còn chung baby, dinosaurs, eggs, nests với câu ô, nhờ dev chạy `validate --key-points` xác nhận.
image.brief: [ảnh] Một ổ gồm nhiều quả trứng khủng long hoá thạch dài, xếp thành vòng tròn trên khối đá nâu đỏ; chụp chéo từ trên xuống; có một tấm nhãn nhỏ ở giữa ổ, chữ không đọc được ở cỡ ô, không cắt được vì nằm giữa; không thêm nhãn chữ (Duy 10/11: hình không có chữ). SK-169: ảnh gốc chuyển từ thẻ Chơi `tray_rock_nest` bài ba (đã bỏ); lựa chọn `q1_nest` và từ `nest` dùng lại. Từ khoá tìm ảnh (EN): dinosaur egg clutch fossil nest in rock
image.alt.en: A fossil dinosaur nest with eggs
image.alt.vi: Tổ trứng khủng long hoá thạch
examples.1.en: many eggs in one nest
examples.1.vi: nhiều quả trứng trong một tổ
examples.2.en: tiny bones inside an egg
examples.2.vi: xương khủng long con nằm trong trứng
examples.3.en: so how do we know what they ate?
examples.3.vi: vậy làm sao biết chúng ăn gì?
> SK-134 (08/12): ví dụ ba thay "some parents cared for babies" (một sự kiện không phục vụ ý chính, và là [CẦN KIỂM] về loài chăm con; bỏ cả chữ lẫn [CẦN KIỂM]) bằng câu hỏi dẫn sang ô Ăn thực vật (K5, K15).
> [CẦN KIỂM] Các nhà khoa học đã tìm thấy trứng hoá thạch còn xương khủng long con bên trong, nhờ vậy biết trứng của loài nào (biên tập nhớ, chưa tra nguồn).
> Hình là ổ trứng hoá thạch trong đá của phần Chơi bài ba (rà chéo 9/11, cùng nội dung nên không tìm ảnh riêng). Lựa chọn q1_nest và từ `nest` dùng lại cùng ảnh này (hình không có nhãn chữ, Duy 10/11).

#### group explore_plants
label.en: Plant-eaters
label.vi: Khủng long ăn thực vật
color: gi_dong
sentence.en: Many dinosaurs ate plants, like ferns and cycads.
sentence.vi: Nhiều khủng long ăn thực vật, như dương xỉ, vạn tuế.
> SK-044 (14/11, A2): câu VI cũ mười bốn tiếng, nay mười một; câu EN giữ nguyên.
image.brief: [ảnh] Hộp sọ khủng long cổ dài (Diplodocus, bảo tàng Field ở Chicago) nhìn ngang, thấy rõ hàng răng mảnh, thẳng như bút chì ở đầu mõm; hộp sọ là bản đúc có phần trám màu xám; không có người, không thấy biển tên, không thêm nhãn chữ (Duy 10/11). Chỉ một ảnh, không ghép thêm dương xỉ và vạn tuế như brief đầu (một hình chỉ nhận một ảnh). Từ khoá tìm ảnh (EN): Diplodocus skull teeth museum
image.alt.en: A long-necked dinosaur skull with pencil-like teeth
image.alt.vi: Hộp sọ khủng long cổ dài có răng như bút chì
examples.1.en: flat teeth grind leaves, like a buffalo's
examples.1.vi: răng dẹt nghiền lá, như răng con trâu
examples.2.en: pencil-like teeth strip leaves
examples.2.vi: răng như bút chì tuốt lá
examples.3.en: long necks reached leaves up high
examples.3.vi: cổ dài với tới lá trên cao
> SK-134 (08/12): ví dụ ba thay "pine needles" (một món ăn thêm, không câu nào hỏi) bằng "cổ dài với tới lá trên cao" (câu q5 và câu w1 bài năm dựa vào ý này, K10). Ví dụ một thêm so sánh răng con trâu (K4; q3 dùng lại). [CẦN KIỂM] khủng long cổ dài ăn lá trên cao (đúng, nói theo nhóm).
> Ô này là chỗ sửa chính của `all_dinosaurs_ate_meat` (câu sửa ở `_topic.md`: "Many dinosaurs ate plants, like ferns and cycads. Their teeth show what they ate."). Hai món ví dụ đầu là hai loại răng bé sẽ gặp lại ở phần Chơi.
> Lệch bảng kế hoạch: "răng như chiếc chốt" đổi thành "răng như bút chì" (pencil-like teeth). Bút chì là vật bé cầm hằng ngày; biên tập nhớ các nhà khoa học cũng tả răng khủng long cổ dài Diplodocus là "pencil-like". Đã thêm vào bảng Tên gọi (rà chéo 9/11).
> [CẦN KIỂM] Răng dẹt xếp sát nhau để nghiền lá (khủng long mỏ vịt), răng như bút chì để tuốt lá khỏi cành (khủng long cổ dài Diplodocus). Khủng long ăn thực vật ăn dương xỉ, cây vạn tuế, cây lá kim như thông và bách tán; họ hàng của thông đã có từ thời khủng long (bảng Tên gọi, dòng "cây thời khủng long"). Không dùng "ăn cỏ".

#### group explore_meat
label.en: Meat-eaters
label.vi: Khủng long ăn thịt
color: do_son
sentence.en: Some dinosaurs ate meat and had sharp, curved teeth.
sentence.vi: Một số loài khủng long ăn thịt, có răng nhọn và cong.
image.brief: [ảnh] Hộp sọ hoá thạch khủng long bạo chúa trong bảo tàng, chụp ngang, miệng khép hờ, thấy rõ hàng răng to, nhọn và cong; không chụp thẳng vào miệng há, không có người, cắt biển tên, không thêm nhãn chữ (Duy 10/11). Từ khoá tìm ảnh (EN): Tyrannosaurus rex skull side view museum teeth
image.alt.en: A T. rex skull in a museum
image.alt.vi: Hộp sọ khủng long bạo chúa trong bảo tàng
examples.1.en: T. rex was a meat-eater
examples.1.vi: khủng long bạo chúa ăn thịt
examples.2.en: teeth like a knife, with saw edges
examples.2.vi: răng như con dao, mép có răng cưa
examples.3.en: ate fish and other animals
examples.3.vi: ăn cá và những con vật khác
> Món ví dụ ba dạy trước rằng cá và con vật khác là thức ăn của khủng long ăn thịt, để phần Chơi bé tự xếp con cá, con thằn lằn nhỏ vào đúng chỗ.
> [CẦN KIỂM] Răng khủng long ăn thịt nhọn, cong vào trong, mép có răng cưa nhỏ. Một số loài ăn cá (biên tập nhớ ví dụ Baryonyx, Spinosaurus). Không nói khủng long bạo chúa ăn cá.
> SK-134 (08/12): ví dụ một nói thẳng "khủng long bạo chúa ăn thịt" (trước chỉ là tên; câu q5, q6 dựa vào ý này, K10); ví dụ hai thêm so sánh con dao (K4), tả "răng cưa" bằng một vật bé thấy trong mâm cơm. [CẦN KIỂM] răng khủng long ăn thịt nhọn, cong, mép có răng cưa nhỏ, cắt thịt giống lưỡi dao (so sánh giản lược; răng khủng long không phải lưỡi dao thật).
> Câu q6 và từ `carnivore` dùng lại hình này (không có nhãn chữ, Duy 10/11).

#### group explore_safe
label.en: Staying safe
label.vi: Cách tự vệ
color: nau_dat
sentence.en: Footprints show some plant-eaters walked together in herds.
sentence.vi: Dấu chân cho thấy vài loài ăn thực vật đi theo đàn.
> SK-044 (14/11, A2): câu VI cũ mười bảy tiếng, nay mười hai; vẫn nói "vài loài", không nói "mọi loài". Câu EN giữ nguyên.
image.brief: [ảnh] Mặt đá phẳng rộng có nhiều đường dấu chân khủng long tròn, to, chạy song song cùng một hướng (ít nhất bốn đường), chụp từ trên cao hoặc chụp chéo từ mặt đất, nắng xiên để vết lõm rõ; không có người, cắt biển tên; không có chữ, không thêm nhãn chữ (Duy 10/11). Mũi tên chỉ hướng đi chỉ thêm được nếu designer làm ô này thành hình ghép; ảnh đang chọn để nguyên, chưa có mũi tên. Từ khoá tìm ảnh (EN): parallel sauropod trackways dinosaur footprints aerial view
image.alt.en: Many dinosaur footprints going one way
image.alt.vi: Nhiều dấu chân khủng long đi cùng một hướng
examples.1.en: many footprints going one way: a herd
examples.1.vi: nhiều dấu chân đi cùng một hướng: một đàn
examples.2.en: like buffaloes walking home together
examples.2.vi: như đàn trâu cùng đi về nhà
examples.3.en: horns, armour and tail clubs kept plant-eaters safe
examples.3.vi: sừng, giáp, đuôi chuỳ giúp khủng long ăn thực vật tự vệ
> SK-134 (08/12): ví dụ một cho bé cách đọc dấu chân (q4: nhiều đường cùng hướng là một đàn), ví dụ hai là so sánh đàn trâu (K4), ví dụ ba gộp sừng, giáp, đuôi chuỳ (q5). Bỏ "an toàn hơn khi đi theo đàn" làm ví dụ riêng: đó là điều các nhà khoa học suy ra, không phải điều dấu chân cho thấy (ghi chú dưới).
> [CẦN KIỂM] Nhiều đường dấu chân song song, cùng hướng cho thấy một số loài khủng long ăn thực vật đi theo đàn (`_topic.md`, Ghi chú "Bài bốn, ô Sống theo đàn"); đi theo đàn giúp chúng an toàn hơn. Sừng của khủng long ba sừng, giáp và đuôi chuỳ của khủng long bọc giáp dùng để tự vệ (sừng có thể còn dùng để khoe, để nhận ra nhau).
> Câu nói "một số loài", không nói "mọi loài". Ý "an toàn hơn" ở món ví dụ, không ở câu chính, vì dấu chân chỉ cho thấy đi theo đàn; "an toàn hơn" là điều các nhà khoa học suy ra.

### new_words
id: 823d8a8e-8551-4e44-b08a-a688bdd9a9de
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: herbivore, carnivore, nest, hatch

## Chơi

> Xếp vào hai giỏ cùng lúc (`sort_into_groups`, SK-079, 29/11, nháp AI; thay khay `build_tray` đã bỏ ở SK-078). **Chia giỏ lại** theo bảng rà SK-079: hình dạng kiến thức của bài là so sánh hai loại khủng long (`all_dinosaurs_ate_meat`), nên hai giỏ "Plant-eaters" · "Ăn thực vật" (năm thẻ: răng dẹt, răng như bút chì, dương xỉ, vạn tuế, đuôi chuỳ) và "Meat-eaters" · "Ăn thịt" (ba thẻ: răng nhọn và cong, con cá, con thằn lằn nhỏ). Tám thẻ (trần Discoverer). Thẻ sai không vào giỏ; xếp hết tám thẻ là xong.
> - Trò chơi dùng ngay ba ô Học giữa (ăn thực vật, ăn thịt, cách tự vệ), và là bước sửa thứ hai của `all_dinosaurs_ate_meat`: bé tự xếp manh mối cho thấy có nhiều khủng long ăn thực vật, rồi câu q5 và q6 hỏi lại. **Nhóm `limit` cũ thành giỏ thật** (PM chốt qua đêm, Duy xem lại): manh mối của khủng long ăn thịt là nửa kia của phép so sánh, không còn là bẫy. Không còn món bẫy.
> - Mỗi cặp vẫn bắt bé nhìn kỹ: răng nhọn và cong cũng là răng (bé phải xem răng kiểu gì); con cá, con thằn lằn cũng là thức ăn, nhưng là thức ăn của khủng long ăn thịt.
> - Bỏ hai thẻ để tổng là tám (bảng rà: 7 + 3, bớt còn 8): "Footprints of a herd" (`tray_herd_tracks`, chỉ cắt lại ảnh ô Học `explore_safe`; dấu chân đi theo đàn cho biết cách sống, không cho biết ăn gì, và ý đàn đã có ở câu q4) và "Three horns" (`tray_horns`; giữ đuôi chuỳ làm thẻ tự vệ, vì sừng có lại ở ví dụ ô "Cách tự vệ", câu q5 có mô hình khủng long ba sừng). Hai khoá không bài nào khác trỏ tới.
> - Giữ lệch bảng kế hoạch từ trước: thức ăn của khủng long ăn thịt là "con thằn lằn nhỏ", không phải "miếng thịt" (mọi thức ăn trên kệ là vật có từ thời khủng long; tránh ảnh thịt sống; khớp câu w1 bài năm).
> - Nhãn thẻ giữ nguyên (không thẻ nào có tên giỏ).
> - Ảnh giỏ: "Ăn thực vật" lấy ảnh ô Học `explore_plants` (hộp sọ khủng long cổ dài; ảnh riêng, khác ảnh thẻ răng như bút chì). "Ăn thịt": ảnh ô Học `explore_meat` đã dùng bốn chỗ trong bài (ô Học, q2_sharp, câu q6, từ `carnivore`), nên lấy bộ xương khủng long bạo chúa `t_rex` của bài một (không giống thẻ răng). Không trùng ảnh thẻ.

### tray
id: 124f354c-5a8a-4c88-8ece-f3480bf65a0f
type: sort_into_groups
version: 1
prompt.en: Sort the clues: plant-eater or meat-eater?
prompt.vi: Em xếp manh mối: khủng long ăn thực vật hay ăn thịt?
messages.start.en: Look at each clue. Which dinosaur does it fit?
messages.start.vi: Em xem từng manh mối. Manh mối hợp với khủng long nào?
messages.done.en: Great! Clues show what each dinosaur ate.
messages.done.vi: Tuyệt! Manh mối cho biết mỗi loài khủng long ăn gì.
> `prompt` sáu từ, `start` hai câu bốn và năm từ, `done` bảy từ. `done` là chữ mới: `balanced` cũ ("These clues show how plant-eaters lived.") chỉ nói về khủng long ăn thực vật, nay giỏ có cả hai loại. **Chạy lại `tts`** cho `prompt`, `start`, `done`.
> Bỏ `capacity`, `success_when`, `messages.full`, `messages.has_limited`, `messages.missing.*`. Ba nhóm cũ `tray_teeth`, `tray_food`, `tray_safe` gộp thành `tray_plants`; nhóm `tray_meat` bỏ `role: limit`, đổi nhãn, thành giỏ.

#### group tray_plants
label.en: Plant-eaters
label.vi: Ăn thực vật
color: gi_dong
image.brief: Dùng lại hình `explore_plants`. Từ khoá tìm ảnh (EN): Diplodocus skull teeth museum
image.alt.en: A long-necked dinosaur skull
image.alt.vi: Hộp sọ khủng long cổ dài
> Nhãn như ô Học (EN "Plant-eaters"); VI rút "Khủng long ăn thực vật" còn "Ăn thực vật" cho vừa giỏ (trần hai mươi ký tự). `alt` rút so với gốc (bỏ "with pencil-like teeth" · "có răng như bút chì"), để VoiceOver không đọc trùng nhãn thẻ "Pencil-like teeth". Màu lá tre như ô Học.

#### group tray_meat
label.en: Meat-eaters
label.vi: Ăn thịt
color: do_son
image.brief: Dùng lại hình `t_rex` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): Tyrannosaurus rex skeleton museum mount side view horizontal posture
image.alt.en: A T. rex skeleton in a museum
image.alt.vi: Bộ xương khủng long bạo chúa trong bảo tàng
> Khoá giữ `tray_meat`; nhãn đổi từ "Not plant-eater clues" · "Không phải của khủng long ăn thực vật" sang tên ô Học (VI rút như giỏ kia). Màu đỏ son như ô Học. `alt` chép đúng gốc.

#### item tray_flat_teeth
label.en: Flat teeth
label.vi: Răng dẹt
group: tray_plants
feedback.en: Flat teeth grind. What do they grind up?
feedback.vi: Răng dẹt dùng để nghiền. Nghiền thứ gì?
image.brief: [ảnh] Hàng răng hoá thạch của khủng long mỏ vịt (Edmontosaurus) xếp sát nhau thành một mặt nghiền dẹt, ảnh màu chụp gần, cắt từ một ô hình trong bài báo khoa học; có thể còn chữ cái nhỏ hoặc vạch tỉ lệ ở mép, không đọc được ở cỡ ô; không có người. Câu q2 (lựa chọn q2_flat) cắt riêng từ ảnh này. Từ khoá tìm ảnh (EN): hadrosaur dental battery fossil teeth close up
image.alt.en: A fossil jaw with many flat teeth
image.alt.vi: Hàm hoá thạch có nhiều răng dẹt
> "Khủng long mỏ vịt" chỉ có trong gợi ý hình, không vào chữ cho trẻ (không có trong bảng Tên gọi).

#### item tray_fern
label.en: Fern
label.vi: Dương xỉ
group: tray_plants
feedback.en: Which dinosaurs chewed leaves like these?
feedback.vi: Khủng long nào nhai lá như thế này?
image.brief: Dùng lại hình `trai-dat-rat-lau-ve-truoc/fern`
image.alt.en: A green fern
image.alt.vi: Cây dương xỉ xanh

#### item tray_sharp_tooth
label.en: Sharp, curved tooth
label.vi: Răng nhọn và cong
group: tray_meat
feedback.en: Sharp, curved teeth grip and tear. Tear what?
feedback.vi: Răng nhọn và cong để giữ và xé. Xé gì?
image.brief: [ảnh] Một chiếc răng hoá thạch của khủng long bạo chúa trên nền trắng trơn, chụp ngang: răng to, cong như quả chuối, đầu nhọn, thấy cả phần chân răng; mép răng cưa khó thấy ở cỡ nhỏ; đã cắt bỏ thước tỉ lệ và chiếc răng nhỏ bên dưới; không có tay người, không có chữ. Từ khoá tìm ảnh (EN): Tyrannosaurus rex tooth fossil isolated
image.alt.en: A sharp, curved T. rex tooth
image.alt.vi: Răng nhọn và cong của khủng long bạo chúa

#### item tray_fish
label.en: Fish
label.vi: Con cá
group: tray_meat
feedback.en: Which teeth could catch a slippery fish?
feedback.vi: Răng nào giữ được con cá trơn?
image.brief: Dùng lại hình `khung-long-la-gi/q1_fish`
image.alt.en: A fish
image.alt.vi: Một con cá
> Rà chéo 9/11: dùng lại ảnh cá chép của câu q1 bài hai, thay cho ảnh cá rô đồng nằm trên nền trơn (ảnh Duy duyệt ở SK-033 là cá chép trên nền trắng, không chụp trong nước; xem ghi chú ở q1_fish bài hai). Cá nằm trên nền trơn là cá đã chết (Quy ước hình mục sáu: không xác con vật), và dùng chung thì đỡ tìm một ảnh. Hình chỉ đại diện cho "cá", không nói loài cá này có từ thời khủng long.

#### item tray_pencil_teeth
label.en: Pencil-like teeth
label.vi: Răng như bút chì
group: tray_plants
feedback.en: Teeth like pencils strip things. What do they strip?
feedback.vi: Răng như bút chì để tuốt. Tuốt thứ gì?
image.brief: [ảnh] Một hàng răng hoá thạch của khủng long cổ dài (Diplodocus) còn gắn trong đá, mỗi chiếc thẳng, mảnh như bút chì; đã cắt bỏ dải nhãn chữ phía trên; không có người. Ảnh riêng, rõ hình bút chì hơn bản cắt từ hộp sọ ở ô explore_plants như brief đầu; lựa chọn q2_pencil cắt riêng từ ảnh này. Từ khoá tìm ảnh (EN): Diplodocus teeth fossil in rock
image.alt.en: Fossil teeth shaped like pencils
image.alt.vi: Răng hoá thạch hình như bút chì

#### item tray_tail_club
label.en: Tail club
label.vi: Đuôi chuỳ
group: tray_plants
feedback.en: This club kept it safe. Safe from whom?
feedback.vi: Đuôi chuỳ giúp nó tự vệ. Tự vệ trước con nào?
image.brief: [ảnh] Đuôi chuỳ hoá thạch của khủng long bọc giáp (Euoplocephalus): khối xương tròn to ở cuối đoạn đuôi, đặt trên giá trong tủ bảo tàng; đã cắt bỏ tấm nhãn xanh bên trái; không có người, không có chữ. Từ khoá tìm ảnh (EN): Euoplocephalus tail club fossil museum
image.alt.en: A fossil tail club
image.alt.vi: Đuôi chuỳ hoá thạch
> [CẦN KIỂM] Tên gọi "đuôi chuỳ" cho tail club của khủng long bọc giáp. Bảng Tên gọi chọn "đuôi chuỳ", không dùng "chuỳ đuôi" (rà chéo 9/11).

#### item tray_lizard
label.en: Small lizard
label.vi: Con thằn lằn nhỏ
group: tray_meat
feedback.en: Which dinosaurs would chase a lizard?
feedback.vi: Khủng long nào sẽ đuổi bắt thằn lằn?
image.brief: Dùng lại hình `khung-long-la-gi/w3_lizard`
image.alt.en: A small lizard on a rock
image.alt.vi: Con thằn lằn nhỏ trên tảng đá
> [CẦN KIỂM] Một số loài khủng long ăn thịt nhỏ ăn thằn lằn; biên tập nhớ có hoá thạch khủng long nhỏ cỡ con gà (Compsognathus) còn xương thằn lằn trong bụng. Thằn lằn đã có từ thời khủng long.

#### item tray_cycad
label.en: Cycad
label.vi: Cây vạn tuế
group: tray_plants
feedback.en: Could sharp teeth or flat teeth chew this?
feedback.vi: Răng nhọn hay răng dẹt nhai được cây này?
image.brief: Dùng lại hình `trai-dat-rat-lau-ve-truoc/q3_cycad`
image.alt.en: A cycad plant
image.alt.vi: Cây vạn tuế
> `feedback` tám thẻ sáu tới chín từ EN, không có chữ của nhãn giỏ ("plant", "meat", "eat"; VI "ăn", "thực vật", "thịt"), chỉ trỏ cách nghĩ: răng dùng để làm gì, ai nhai lá, ai đuổi bắt con vật, tự vệ trước ai.

## Quiz

> Sáu câu, DOK 1, 1, 2, 2, 2, 3 (Discoverer 2·3·1). Ba format: `single_choice` (q1 đến q4), `multi_choice` (q5), `true_false` (q6). Không dùng `fill_blank_bank` (Duy 9/11). Không thêm câu `true_false` ở q2 đến q5, để giữ cân bằng Đúng/Sai ở `_topic.md`.
> Ba câu vận dụng (q3, q4, q5) đưa manh mối vào trường hợp mới: hộp sọ một loài chưa gặp, một bãi dấu chân khác, bốn mô hình khủng long. Mọi câu có hình ở câu hỏi; mọi lựa chọn có hình.

### q1
id: ab44cd94-7f2a-4543-b32c-572a65d06bd7
format: single_choice
version: 1
dok: 1
prompt.en: Where did dinosaurs lay their eggs?
prompt.vi: Khủng long đẻ trứng ở đâu?
image.brief: Dùng lại hình `khung-long-an-gi-song-ra-sao/hatch`, cắt sát khủng long con và vỏ trứng, không thấy tổ, đất cát hay khung tủ kính xung quanh
image.alt.en: A model of a baby dinosaur hatching
image.alt.vi: Mô hình khủng long con đang nở
hint.en: Remember the fossil eggs. Where were they lying?
hint.vi: Em nhớ lại những quả trứng hoá thạch. Chúng nằm ở đâu?
explanation_correct.en: Fossil nests show dinosaurs laid eggs on land.
explanation_correct.vi: Tổ hoá thạch cho thấy khủng long đẻ trứng trên cạn.
explanation_wrong.en: Frogs use water and butterflies use leaves. Dinosaurs used nests.
explanation_wrong.vi: Ếch dùng nước, bướm dùng lá. Khủng long dùng tổ.
> Hình câu hỏi là khủng long con đang nở (vật được hỏi là trứng của khủng long), cắt không thấy tổ, để không lộ đáp án. Hai lựa chọn sai là chỗ đẻ trứng của hai con vật quen: ếch đồng đẻ trứng dưới nước, bướm đẻ trứng trên lá.
> Rà chữ tester 9/11 (n10): bản trước dùng ảnh quả trứng hoá thạch (`tray_rock_egg` bài ba) cho hình câu hỏi, mà lựa chọn đúng cũng là ảnh hoá thạch trong đá, còn hai lựa chọn sai là ảnh trứng ếch, trứng bướm ngày nay; bé chọn hình "giống hình trên" mà không cần nhớ. Hình mới là mô hình trong tủ kính, không phải đá, nên không giống riêng lựa chọn nào. Dùng lại hình từ vựng `hatch` của bài này, không phải tìm ảnh mới.
> [CẦN KIỂM] Xem ghi chú ở ý chính một: tổ khủng long ở trên mặt đất.
#### option q1_pond
correct: false
feedback.en: Frogs lay their eggs in pond water.
feedback.vi: Ếch đẻ trứng dưới nước, trong ao.
label.en: in a pond
label.vi: dưới ao
image.brief: [ảnh] Một đám trứng ếch trong suốt, mỗi trứng có chấm đen ở giữa, nổi dưới mặt nước ao, có hai con ếch ở giữa đám trứng (giúp bé nhận ra trứng ếch); chụp gần; không có tay người, không có chữ. Từ khoá tìm ảnh (EN): frog and frog spawn in pond
image.alt.en: Frog eggs in a pond
image.alt.vi: Trứng ếch dưới ao

#### option q1_leaf
correct: false
feedback.en: Butterflies lay tiny eggs on leaves.
feedback.vi: Bướm đẻ trứng nhỏ xíu trên lá.
label.en: on a leaf
label.vi: trên lá cây
image.brief: [ảnh] Một quả trứng bướm nhỏ bám trên mặt một chiếc lá xanh, chụp cận; quả trứng nhỏ trong khung, cần xem trên máy có nhận ra không; không có sâu, không có tay người, không có chữ. Từ khoá tìm ảnh (EN): butterfly egg on leaf macro
image.alt.en: A butterfly egg on a leaf
image.alt.vi: Trứng bướm trên lá cây

#### option q1_nest
correct: true
label.en: in a nest
label.vi: trong tổ
image.brief: Dùng lại hình `explore_eggs`
image.alt.en: A fossil dinosaur nest with eggs
image.alt.vi: Tổ trứng khủng long hoá thạch

### q2
id: b9611e52-d2a5-4046-9836-57c7c4ecbe07
format: single_choice
version: 1
dok: 1
prompt.en: Which teeth belonged to a meat-eater?
prompt.vi: Răng nào là của khủng long ăn thịt?
image.brief: Dùng lại hình `hoa-thach-ke-chuyen-khung-long/q4`
image.alt.en: Tools for finding fossils
image.alt.vi: Dụng cụ tìm hoá thạch
hint.en: Remember the T. rex skull. What were its teeth like?
hint.vi: Em nhớ lại hộp sọ khủng long bạo chúa. Răng của nó trông thế nào?
explanation_correct.en: Sharp, curved teeth cut meat, like a knife.
explanation_correct.vi: Răng nhọn và cong cắt được thịt, như con dao.
explanation_wrong.en: Flat teeth grind leaves, and pencil-like teeth strip them.
explanation_wrong.vi: Răng dẹt nghiền lá, răng như bút chì tuốt lá.
> DOK 1: nhớ lại ô Khủng long ăn thịt. Gợi ý chỉ vào hình ô Học, không nói thẳng đáp án.
> Rà chữ tester 9/11 (N3): bản trước lựa chọn đúng là một chiếc răng rời, nhãn số ít ("sharp, curved tooth"), còn hai lựa chọn sai là hàm nhiều răng, nhãn số nhiều; bé chọn "cái khác hẳn" mà không cần nhìn răng. Nay ba lựa chọn cùng một kiểu: ảnh hoá thạch cắt cận một đoạn hàm có nhiều răng, khung vuông, không nhãn chữ; ba nhãn EN cùng số nhiều ("teeth"). Món Chơi `tray_sharp_tooth` (một chiếc răng) giữ nguyên, vì ở kệ Chơi nó là món bẫy, không phải một trong ba đáp án, và từ `clue` dùng ảnh đó.
#### option q2_sharp
correct: true
label.en: sharp, curved teeth
label.vi: răng nhọn và cong
image.brief: Dùng lại hình `khung-long-an-gi-song-ra-sao/explore_meat`, cắt vuông đoạn hàm trên và hàm dưới có răng nhọn và cong, không thấy cả hộp sọ, không có chữ
image.alt.en: A fossil jaw with sharp, curved teeth
image.alt.vi: Hàm hoá thạch có răng nhọn và cong
> Câu phân loại (luật rà chéo 9/11): `alt` ở đây không ghi "T. rex" · "khủng long bạo chúa", vì bé biết khủng long bạo chúa ăn thịt, tên này sẽ nói luôn đáp án. Bản cắt chỉ thấy một đoạn hàm có răng, để bé xét hình răng, không nhận ra cả hộp sọ của ô Học.

#### option q2_flat
correct: false
feedback.en: Flat teeth grind up plants.
feedback.vi: Răng dẹt dùng để nghiền thực vật.
label.en: flat teeth
label.vi: răng dẹt
image.brief: Ô A của cùng ảnh gốc (hàm hoá thạch Edmontosaurus), cắt dải đoạn có nhiều răng dẹt xếp sát nhau, bỏ chữ chú thích bên dưới; không còn là ảnh `tray_flat_teeth` (nay là ô C); không cắt vuông, vì ô lựa chọn trong app rộng khoảng gấp đôi bề cao. Từ khoá tìm ảnh (EN): edmontosaurus jaw teeth fossil
image.alt.en: A fossil jaw with many flat teeth
image.alt.vi: Hàm hoá thạch có nhiều răng dẹt

#### option q2_pencil
correct: false
feedback.en: Pencil-like teeth strip leaves off branches.
feedback.vi: Răng như bút chì tuốt lá khỏi cành.
label.en: pencil-like teeth
label.vi: răng như bút chì
image.brief: Dùng lại hình `khung-long-an-gi-song-ra-sao/tray_pencil_teeth`, cắt vuông đoạn có nhiều răng như bút chì, cùng khung với lựa chọn q2_sharp
image.alt.en: A fossil jaw with pencil-like teeth
image.alt.vi: Hàm hoá thạch có răng như bút chì

### q3
id: 69c86409-24f3-4a60-ac8e-b5ac305d821c
format: single_choice
version: 1
dok: 2
prompt.en: Look at its teeth: what did it eat?
prompt.vi: Nhìn răng, con khủng long này ăn gì?
> SK-044 (14/11, A2): gộp hai câu thành một (tám từ, tám tiếng); không nói "flat" trong câu hỏi, để bé tự nhìn.
image.brief: [ảnh] Hộp sọ hoá thạch khủng long mỏ vịt (Edmontosaurus) trong bảo tàng, chụp ngang: phía trước là mỏ dẹt không có răng, phía sau là hàm dài; hàng răng dẹt nằm phía trong hàm, ở cỡ ô khó thấy rõ; không có chiếc răng nhọn nào; đã cắt bỏ góc có hình nhỏ và nhãn; không có người, không có chữ. Từ khoá tìm ảnh (EN): Edmontosaurus skull side view museum
image.alt.en: A dinosaur skull with flat teeth
image.alt.vi: Hộp sọ khủng long có răng dẹt
hint.en: Think of a buffalo's teeth. What does it eat?
hint.vi: Em nghĩ tới răng con trâu. Con trâu ăn gì?
explanation_correct.en: Flat teeth grind plants, like a buffalo's teeth do.
explanation_correct.vi: Răng dẹt nghiền lá cây, như răng con trâu.
explanation_wrong.en: Flat teeth grind leaves, so it ate ferns, not fish.
explanation_wrong.vi: Răng dẹt nghiền lá, nên nó ăn dương xỉ, không ăn cá.
> DOK 2: đọc manh mối (răng) trên hộp sọ một loài bé chưa gặp, rồi suy ra thức ăn. Đây đúng là việc của mục tiêu bài. Câu không gọi tên loài: "khủng long mỏ vịt" chỉ có trong gợi ý hình.
> Ba lựa chọn dùng lại ba hình ở kệ Chơi, cũng là bộ lựa chọn của câu w1 bài năm (khủng long cổ dài ăn gì). Bài năm dùng lại được ba hình này.
> [CẦN KIỂM] Khủng long mỏ vịt (ví dụ Edmontosaurus) có răng dẹt xếp sát nhau để nghiền thực vật, và dương xỉ là một trong những thứ chúng ăn được. Chọn ảnh hộp sọ thấy rõ hàng răng; nếu ảnh không thấy răng thì đổi sang ảnh hàm dưới.
> SK-033: ảnh Duy duyệt có hàng răng dẹt nằm trong hàm, ở cỡ ô khó thấy; chữ của câu chưa đổi, vì ảnh không làm câu sai (con khủng long này có răng dẹt, và nhìn là thấy không có răng nhọn). Nếu xem trên máy thấy bé không nhìn ra răng, đề xuất đổi câu hỏi thành "Look at this skull. What did this dinosaur eat?" · "Em nhìn hộp sọ này nhé. Con khủng long này ăn gì?" và gợi ý thành "Can you see any sharp, curved teeth?" · "Em có thấy chiếc răng nhọn và cong nào không?".
#### option q3_fern
correct: true
label.en: fern
label.vi: cây dương xỉ
image.brief: Dùng lại hình `trai-dat-rat-lau-ve-truoc/fern`
image.alt.en: A green fern
image.alt.vi: Cây dương xỉ xanh

#### option q3_fish
correct: false
feedback.en: Fish was food for sharp-toothed meat-eaters.
feedback.vi: Cá là mồi của khủng long ăn thịt răng nhọn.
label.en: fish
label.vi: con cá
image.brief: Dùng lại hình `khung-long-la-gi/q1_fish`
image.alt.en: A fish
image.alt.vi: Một con cá

#### option q3_lizard
correct: false
feedback.en: A lizard is meat, food for meat-eaters.
feedback.vi: Thằn lằn là thịt, mồi của loài ăn thịt.
label.en: small lizard
label.vi: con thằn lằn nhỏ
image.brief: Dùng lại hình `khung-long-la-gi/w3_lizard`
image.alt.en: A small lizard on a rock
image.alt.vi: Con thằn lằn nhỏ trên tảng đá

### q4
id: 9fed1018-c94c-4d18-98f9-ef4cbbcd09a4
format: single_choice
version: 1
dok: 2
prompt.en: What do these dinosaur footprints show?
prompt.vi: Những dấu chân này cho biết điều gì?
> SK-044 (14/11, A2): câu VI cũ hai câu, mười sáu tiếng; nay một câu tám tiếng, EN sáu từ. Bỏ câu kể "Các nhà khoa học tìm thấy".
image.brief: [ảnh] Một bãi dấu chân khủng long khác với hình explore_safe: mặt đá rộng có năm sáu đường dấu chân tròn, to, chạy song song cùng một hướng, chụp từ trên cao; không có người, không có thước, không có mũi tên, không có chữ. Nếu không tìm được ảnh thứ hai đủ rõ thì dùng lại hình `khung-long-an-gi-song-ra-sao/explore_safe`, không có mũi tên, không có chữ. Từ khoá tìm ảnh (EN): dinosaur trackway site parallel tracks sauropod herd
image.alt.en: Many footprints going one way
image.alt.vi: Nhiều đường dấu chân đi cùng một hướng
hint.en: Look at the picture. How many lines of footprints?
hint.vi: Em nhìn hình. Có mấy đường dấu chân?
explanation_correct.en: Many footprints going one way mean a herd walked together.
explanation_correct.vi: Nhiều dấu chân đi cùng một hướng nghĩa là cả đàn đã đi cùng nhau.
explanation_wrong.en: One dinosaur leaves one line. Many lines mean many dinosaurs.
explanation_wrong.vi: Một con để lại một đường dấu chân. Nhiều đường là nhiều con.
> DOK 2: từ một bằng chứng (nhiều đường dấu chân song song) chọn cảnh đúng. Ba lựa chọn là ba tranh cùng một loài, cùng bối cảnh, cùng góc nhìn; chỉ khác số con và việc chúng làm. Một con đi một mình chỉ để lại một đường dấu chân; con đứng bên tổ không để lại đường dấu chân dài.
> [CẦN KIỂM] Cách suy "nhiều đường dấu chân song song, cùng hướng là một đàn" (xem ô explore_safe). Tranh khủng long cổ dài bên tổ trứng: biên tập nhớ có bãi làm tổ của khủng long cổ dài (titanosaur) ở Nam Mỹ.
> Rà chữ tester 9/11 (n9): bản trước nói chắc "show a herd" · "cho thấy cả một đàn" và "Nhiều con khủng long đã đi cùng một lúc", chắc hơn ghi chú `[CẦN KIỂM]`. Câu mới dùng chữ "clues" · "manh mối" (từ vựng của bài, ý chính ba): dấu chân là manh mối, các nhà khoa học suy ra có một đàn. Giải thích khi sai chỉ nêu đáp án.
#### option q4_alone
correct: false
feedback.en: One dinosaur leaves just one line of footprints.
feedback.vi: Một con chỉ để lại một đường dấu chân.
label.en: one dinosaur alone
label.vi: một con đi một mình
image.brief: [sơ đồ ghép ảnh] Tranh phục dựng một con khủng long cổ dài (Brontosaurus) tách khỏi nền trắng, đặt lên nền bãi bùn ven hồ do designer vẽ (trời, hồ, bãi bùn, bóng đổ); con vật đi một mình, nhìn ngang; không có loài khác, không có người, không có chữ. Ba lựa chọn của câu này dùng cùng tranh, cùng nền (designer ghép 10/11). Từ khoá tìm ảnh (EN): Brontosaurus life restoration side view
image.alt.en: A painting of one long-necked dinosaur
image.alt.vi: Tranh vẽ một con khủng long cổ dài

#### option q4_herd
correct: true
label.en: a herd walking together
label.vi: cả đàn đi cùng nhau
image.brief: [sơ đồ ghép ảnh] Cùng tranh khủng long cổ dài và cùng nền bãi bùn ven hồ của lựa chọn `khung-long-an-gi-song-ra-sao/q4_alone`: đàn năm con đi cùng một hướng, xa gần khác nhau, nhìn ngang từ xa; không có loài khác, không có người, không có chữ.
image.alt.en: A painting of a long-necked dinosaur herd
image.alt.vi: Tranh vẽ đàn khủng long cổ dài

#### option q4_nest
correct: false
feedback.en: There is no nest here, only footprints.
feedback.vi: Ở đây không có tổ, chỉ có dấu chân.
label.en: a dinosaur at its nest
label.vi: một con bên tổ trứng
image.brief: [sơ đồ ghép ảnh] Cùng tranh khủng long cổ dài và cùng nền bãi bùn ven hồ của lựa chọn `khung-long-an-gi-song-ra-sao/q4_alone`: một con đứng yên, trước mặt là một ổ trứng tròn vùi nửa trong cát (designer vẽ thêm ổ trứng); tranh gốc không cúi cổ được như brief cũ; không có loài khác, không có người, không có chữ.
image.alt.en: A painting of a long-necked dinosaur by its nest
image.alt.vi: Tranh vẽ khủng long cổ dài bên tổ trứng

### q5
id: d19a5866-990c-4ae5-a8e4-fca67d28305a
format: multi_choice
version: 1
dok: 2
prompt.en: Which dinosaurs ate plants?
prompt.vi: Những loài khủng long nào ăn thực vật?
instruction.en: Pick the right answer or answers.
instruction.vi: Chọn đáp án đúng, có thể hơn một.
image.brief: Dùng lại hình `trai-dat-rat-lau-ve-truoc/fern` (ô explore_plants chỉ có ảnh hộp sọ, không có nửa dương xỉ và vạn tuế để cắt như brief đầu)
image.alt.en: Green ferns
image.alt.vi: Những bụi dương xỉ xanh
hint.en: Look for clues: teeth, horns and armour.
hint.vi: Em tìm manh mối: răng, sừng và giáp.
explanation_correct.en: Horns and armour tell us who ate plants.
explanation_correct.vi: Sừng và giáp cho em biết con nào ăn thực vật.
explanation_wrong.en: T. rex had sharp, curved teeth, so it ate meat.
explanation_wrong.vi: Khủng long bạo chúa có răng nhọn và cong, nên ăn thịt.
> DOK 2: phân loại bốn loài bằng manh mối nhìn thấy trên mô hình (răng nhọn; sừng; giáp và đuôi chuỳ; cổ dài như ô Học). Ba trên bốn loài ăn thực vật: câu này chuẩn bị bằng chứng cho câu q6 ngay sau.
> Hình câu hỏi là thức ăn (dương xỉ; SK-033 bỏ vạn tuế vì ô explore_plants chỉ còn ảnh hộp sọ), không có con khủng long nào, để không lộ đáp án.
> Bốn lựa chọn đều là ảnh mô hình, cùng kiểu chụp ngang cả con, để khác nhau rõ bằng mắt mà vẫn công bằng. Bốn thẻ riêng nên không vướng luật "một cảnh chỉ có loài cùng thời".

#### option q5_triceratops
correct: true
label.en: Triceratops
label.vi: khủng long ba sừng
image.brief: Dùng lại hình `trai-dat-rat-lau-ve-truoc/w1_triceratops`
image.alt.en: A model of a Triceratops
image.alt.vi: Mô hình khủng long ba sừng

#### option q5_trex
correct: false
feedback.en: T. rex had sharp teeth for eating meat.
feedback.vi: Khủng long bạo chúa có răng nhọn để ăn thịt.
label.en: T. rex
label.vi: khủng long bạo chúa
image.brief: [ảnh mô hình] Mô hình khủng long bạo chúa cỡ lớn ở một thị trấn (Milk River, Canada), chụp ngang cả con: lưng nằm ngang, đuôi nhấc khỏi đất, miệng mở khá rộng nhưng quay sang bên, không nhìn thẳng người xem; nền sân đá và cây trụi lá, khác nền cây xanh của ba mô hình kia; không có người, không thấy biển tên hay chữ. Từ khoá tìm ảnh (EN): Tyrannosaurus rex model side view horizontal posture
image.alt.en: A model of a T. rex
image.alt.vi: Mô hình khủng long bạo chúa

#### option q5_long_neck
correct: true
label.en: long-necked dinosaur
label.vi: khủng long cổ dài
image.brief: Dùng lại hình `trai-dat-rat-lau-ve-truoc/tray_longneck`
image.alt.en: A model of a long-necked dinosaur
image.alt.vi: Mô hình khủng long cổ dài

#### option q5_armoured
correct: true
label.en: armoured dinosaur
label.vi: khủng long bọc giáp
image.brief: [ảnh mô hình] Mô hình khủng long bọc giáp trong khung cảnh trưng bày của bảo tàng (Royal Alberta Museum, Canada), lưng phủ giáp có gai rõ; đuôi chuỳ khuất ở mép ảnh; đã cắt sát để bỏ mô hình khủng long ba sừng phía sau; không phải ở công viên ngoài trời như ba mô hình kia; không có người, không có chữ. Từ khoá tìm ảnh (EN): Ankylosaurus model museum diorama
image.alt.en: A model of an armoured dinosaur
image.alt.vi: Mô hình khủng long bọc giáp

### q6
id: e5becd6c-4230-428a-893f-9a47c94b4209
format: true_false
version: 1
dok: 3
misconception: all_dinosaurs_ate_meat
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
image.brief: Dùng lại hình `khung-long-an-gi-song-ra-sao/explore_meat`
image.alt.en: A T. rex skull in a museum
image.alt.vi: Hộp sọ khủng long bạo chúa trong bảo tàng
statement.en: Dinosaurs were like T. rex. They hunted and ate meat.
statement.vi: Khủng long giống khủng long bạo chúa. Chúng đi săn và ăn thịt.
> SK-044 (14/11, A2): lời Na gộp thành một câu (chín từ, mười một tiếng).
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
hint.en: Remember the clues on the dinosaur models.
hint.vi: Em nhớ lại manh mối trên các mô hình khủng long nhé.
> SK-047 (15/11, nháp AI): gợi ý cũ gọi tên phản ví dụ và hỏi "nó ăn gì", câu trả lời là lời bác bỏ. Gợi ý mới trỏ bằng chứng của câu q5 (răng, sừng, giáp), bé tự tìm loài ăn thực vật.
explanation_correct.en: Many dinosaurs ate plants, so not all ate meat.
explanation_correct.vi: Nhiều loài khủng long ăn thực vật, nên không phải loài nào cũng ăn thịt.
> SK-047 (15/11, nháp AI): câu cũ "T. rex is only one kind out of many." chỉ nói chỗ sai của lập luận; trên thẻ "Ý sai → Ý đúng" của màn Tổng kết, câu đúng cần tự nói ý đúng.
explanation_wrong.en: The long-necked dinosaur and Triceratops ate plants.
explanation_wrong.vi: Khủng long cổ dài và ba sừng đều ăn thực vật.
feedback_true.en: Many dinosaurs had flat teeth for plants.
feedback_true.vi: Nhiều khủng long có răng dẹt để ăn thực vật.
> Lời Na và hình theo `_topic.md`, mục "Câu sáu, lời Na". Đáp án Sai (bảng Đúng/Sai).
> DOK 3: bắt lỗi một lập luận, suy từ một loài ra mọi loài. Giải thích khi đúng chỉ ra chỗ sai của lập luận ("chỉ là một loài"), không mở đầu bằng "Yes!", vì đáp án là "No". Gợi ý chỉ tới một phản ví dụ bé vừa gặp ở ô Học, câu q5 và phần Chơi, không nói thẳng đáp án.
> Bắt lỗi bằng bằng chứng trong bài (răng, mô hình các loài), không chê phim hay đồ chơi.

## Từ vựng

### herbivore
id: 222c2e32-4d71-40d0-98a8-5b17f204d8e5
tier: core
term.en: herbivore
term.vi: động vật ăn thực vật
example.en: Triceratops was a herbivore. Buffaloes are herbivores, too.
example.vi: Khủng long ba sừng là động vật ăn thực vật. Con trâu cũng vậy.
image.brief: Dùng lại hình `trai-dat-rat-lau-ve-truoc/w1_triceratops`
image.alt.en: A model of a Triceratops
image.alt.vi: Mô hình khủng long ba sừng
> Câu ví dụ nối từ mới với con trâu, con vật ăn thực vật quen với trẻ Việt Nam. Hai câu chỉ nói chung một cách ăn, không nói hai con giống nhau hay là họ hàng. [Nghe thử] giọng EN đọc "herbivore", "Triceratops".

### carnivore
id: d61d51d8-58a3-4e4b-8e93-4bb4e8b85fea
tier: core
term.en: carnivore
term.vi: động vật ăn thịt
example.en: T. rex was a carnivore. Tigers are carnivores, too.
example.vi: Khủng long bạo chúa là động vật ăn thịt. Con hổ cũng vậy.
image.brief: Dùng lại hình `khung-long-an-gi-song-ra-sao/explore_meat`
image.alt.en: A T. rex skull in a museum
image.alt.vi: Hộp sọ khủng long bạo chúa trong bảo tàng
> [Nghe thử] giọng EN đọc "carnivore", "T. rex" liền một hơi.

### nest
id: d915d627-134b-4d4c-b068-0b598c953af3
tier: core
term.en: nest
term.vi: tổ
example.en: Dinosaurs laid their eggs in nests.
example.vi: Khủng long đẻ trứng trong tổ.
image.brief: Dùng lại hình `explore_eggs`
image.alt.en: A fossil dinosaur nest with eggs
image.alt.vi: Tổ trứng khủng long hoá thạch

### hatch
id: f08eea8e-15e9-496d-b558-767cfa94fbf8
tier: core
term.en: hatch
term.vi: nở
example.en: The baby dinosaur hatched from its egg.
example.vi: Khủng long con nở ra từ quả trứng.
image.brief: [ảnh mô hình] Mô hình tổ khủng long trong bảo tàng trứng khủng long Tây Hạp (Trung Quốc): nhiều quả trứng, một khủng long con đang chui ra khỏi trứng; khủng long con nhỏ trong khung (câu q1 cắt sát); không có người, không có chữ. Từ khoá tìm ảnh (EN): dinosaur eggs hatchlings model museum
image.alt.en: A model of a baby dinosaur hatching
image.alt.vi: Mô hình khủng long con đang nở
> Hình gốc; hình câu q1 dùng lại, cắt sát khủng long con và vỏ trứng, không thấy tổ (rà chữ tester 9/11 n10). Chọn ảnh mà phần quanh quả trứng cắt bỏ được.

### herd
id: 81b7c1e6-7bde-4266-83f7-6db1f4fda5ed
tier: extra
term.en: herd
term.vi: đàn
example.en: A herd of buffaloes walks home together.
example.vi: Đàn trâu cùng nhau đi về nhà.
image.brief: [ảnh] Đàn trâu rừng nhiều con đi thành hàng trên đồng cỏ ven rừng (Sri Lanka), chụp ngang từ xa; đã cắt bớt trời; không phải bờ đê ruộng lúa Việt Nam như brief đầu (không có ảnh hợp giấy phép); không có người, không có chữ. Từ khoá tìm ảnh (EN): wild water buffalo herd grassland
image.alt.en: A herd of buffaloes
image.alt.vi: Đàn trâu
> Câu ví dụ dùng đàn trâu quen thuộc. Chữ "herd" với khủng long đã có ở ô Cách tự vệ và câu q4.

### clue
id: 41fb29ee-75b9-42c7-8e13-bb0690c81f03
tier: extra
term.en: clue
term.vi: manh mối
example.en: This sharp tooth is a clue to what it ate.
example.vi: Chiếc răng nhọn này là manh mối cho biết con khủng long đã ăn gì.
image.brief: Dùng lại hình `khung-long-an-gi-song-ra-sao/tray_sharp_tooth`
image.alt.en: A sharp, curved T. rex tooth
image.alt.vi: Răng nhọn và cong của khủng long bạo chúa

## Thưởng

### long_neck_egg
id: 303c110d-e31b-45c4-a543-316ada5b240b
set: dinosaurs
rarity: common
name.en: Dinosaur egg
name.vi: Trứng khủng long
tag.en: Fossil egg
tag.vi: Trứng hoá thạch
fact.en: Many dinosaurs laid eggs with hard shells, like chicken eggs. Scientists find these eggs in rock.
fact.vi: Nhiều loài khủng long đẻ trứng có vỏ cứng, như trứng gà. Các nhà khoa học tìm thấy những quả trứng ấy trong đá.
image.brief: [ảnh] Một quả trứng khủng long hoá thạch to, vỏ nứt thành nhiều mảnh nhỏ màu xám nâu như đá, chụp gần; không có thước, không có nhãn hay chữ. Trứng Dendroolithus (Tây Hạp, Trung Quốc), chưa rõ loài khủng long nào đẻ. SK-169: ảnh gốc chuyển từ thẻ Chơi `tray_rock_egg` bài ba (đã bỏ). Từ khoá tìm ảnh (EN): Dendroolithus dinosaur egg fossil
image.alt.en: A fossil dinosaur egg in rock
image.alt.vi: Trứng khủng long hoá thạch nằm trong đá
> SK-033 (Duy chốt 10/11): thẻ đổi từ "Long-necked dinosaur egg" · "Trứng khủng long cổ dài" thành "Dinosaur egg" · "Trứng khủng long", dùng lại nguyên ảnh `tray_rock_egg` của bài ba (trứng Dendroolithus, chưa rõ loài khủng long nào đẻ), không ghép ảnh quả dừa. Bỏ ý "trứng khủng long cổ dài chỉ cỡ quả dừa", vì ảnh không phải trứng khủng long cổ dài và không có vật để so. Key `long_neck_egg` giữ nguyên để không phải sửa tham chiếu; key không hiện cho bé.
> [CẦN KIỂM] Nhiều loài khủng long đẻ trứng vỏ cứng như trứng chim, và trứng vỏ cứng giữ được lâu nên hay được tìm thấy thành hoá thạch trong đá. Biên tập nhớ có nghiên cứu cho rằng một số loài khủng long đẻ trứng vỏ mềm, nên câu nói "nhiều loài", không nói "mọi loài". Biên tập nhớ, chưa tra nguồn.
> `alt` theo ảnh Duy duyệt: trứng hoá thạch nằm trong đá. Brief ở bài ba chỉ tả quả trứng chụp gần; nếu ảnh cuối cùng không thấy đá quanh quả trứng thì bỏ "in rock" · "nằm trong đá".
> Hai câu EN 10 và 6 từ.
> Bộ thẻ mới `set: dinosaurs`: khoá `collectible.set.dinosaurs` đã có trong app (SK-033, 9/11).

## Ghi chú cho hoạ sĩ

- **Loại hình** (Quy ước hình ở `_topic.md`, Duy 9/11, chốt thêm 10/11): ảnh chụp thật, ảnh mô hình, tranh phục dựng khoa học, hoặc sơ đồ ghép từ ảnh có sẵn (`[sơ đồ ghép ảnh]`). Đồ vật không có ảnh miễn phí hợp lệ thì designer vẽ minh hoạ gần thực tế (hình tự vẽ, `[hình vẽ]`, credit "Science Kids"). Không hoạt hình, không giấy cắt cho hình nội dung; không lấy hình AI từ nguồn ngoài. Khủng long chỉ có ba loại hình: ảnh bộ xương hay hoá thạch trong bảo tàng, ảnh mô hình phục dựng, tranh phục dựng khoa học. Na và giao diện vẫn theo phong cách E. Bài này có ba hình ghép (ba lựa chọn câu q4, designer ghép 10/11), chưa có hình tự vẽ.
- **Không lộ đáp án:**
  - mọi hình không có chữ: cắt hoặc che biển tên bảo tàng, chữ trên mô hình, logo;
  - Duy chốt 10/11: bốn hình phần Học cũng không có nhãn chữ song ngữ; tên gọi nằm ở câu và món ví dụ. Chỗ dùng lại ở Chơi, Quiz, Từ vựng dùng cùng ảnh;
  - hình câu hỏi q1 là mô hình khủng long con đang nở (dùng lại hình từ `hatch`), cắt không thấy tổ; w1 và q2 là bộ dụng cụ tìm hoá thạch (hình câu q4 bài ba); q5 là bụi dương xỉ của bài một, không có khủng long (SK-033);
  - ba lựa chọn q2 cùng một kiểu: ảnh hoá thạch cắt cận một đoạn hàm có nhiều răng, khung vuông, không nhãn chữ (rà chữ tester 9/11 N3).
- **Đúng khoa học** [CẦN KIỂM, người có chuyên môn xem từng hình]:
  - khủng long bạo chúa (mô hình q5_trex) lưng nằm ngang, đuôi không chạm đất;
  - không ghép loài khác thời, khác nơi vào một cảnh. Ba tranh câu q4 chỉ có khủng long cổ dài;
  - `alt` của mô hình và tranh nói rõ "A model of…" · "Mô hình…", "A painting of…" · "Tranh vẽ…".
- **An toàn:**
  - không có người và khủng long còn sống trong cùng một hình. Ảnh mô hình ở công viên phải không có khách;
  - không máu, không cảnh săn mồi, không xác con vật. Con cá là cá còn sống đang bơi (hình q1_fish bài hai), không bày như món ăn;
  - hộp sọ và mô hình khủng long bạo chúa chụp ngang, không há miệng gầm về phía người xem.
- **Kệ Chơi, mười hình cùng khung vuông, mỗi hình một vật** (SK-079: còn tám thẻ, bỏ `tray_horns`, `tray_herd_tracks`):
  - hai loại răng (dẹt, như bút chì) và chiếc răng nhọn cong phải khác nhau rõ bằng mắt: một mặt nhiều răng nhỏ sát nhau; một hàng răng thẳng, mảnh; một chiếc răng to, cong như quả chuối;
  - dương xỉ, vạn tuế là ảnh cây ngày nay; cá, thằn lằn cũng là ảnh con vật ngày nay. Bốn món này cùng kiểu chụp để bé không xếp theo kiểu "cây hay con";
  - món tự vệ còn đuôi chuỳ hoá thạch.
- **Màn giỏ (SK-079):** hai giỏ, tám thẻ (kệ ba hàng, spec designer). Ảnh giỏ: "Ăn thực vật" ô Học `explore_plants` (hộp sọ khủng long cổ dài); "Ăn thịt" bộ xương khủng long bạo chúa `t_rex` bài một (ô Học `explore_meat` đã bốn chỗ). Không trùng ảnh thẻ, không ảnh mới. Mục chọn ảnh `tray.tray_horns`, `tray.tray_herd_tracks` không còn chỗ trỏ (designer bỏ được; `tray_herd_tracks` chỉ là bản cắt của `explore_safe`).
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ; SK-079, dự kiến theo brief, chốt sau khi chạy `images check`):

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `explore_meat` hộp sọ khủng long bạo chúa | ô Học, q2_sharp (cắt cận), câu q6, từ `carnivore` | 4 (quá ba từ trước, không do giỏ; chuyển SK-077) |
  | `explore_eggs` ổ trứng (ảnh gốc từ SK-169) | ô Học `explore_eggs`, q1_nest, từ `nest` | 3 |
  | `trai-dat-rat-lau-ve-truoc/fern` dương xỉ | thẻ, q3_fern, hình câu q5 | 3 |
  | `explore_plants` hộp sọ khủng long cổ dài | ô Học, giỏ | 2 |
  | `tray_flat_teeth`, `tray_pencil_teeth`, `tray_sharp_tooth` | thẻ, và q2_flat, q2_pencil, từ `clue` | 2 mỗi ảnh |
  | `khung-long-la-gi/q1_fish`, `khung-long-la-gi/w3_lizard` | thẻ, q3_fish, q3_lizard | 2 mỗi ảnh |
  | `trai-dat-rat-lau-ve-truoc/t_rex`, `q3_cycad`, `tray_tail_club`, `explore_safe` | giỏ, thẻ, thẻ, ô Học | 1 mỗi ảnh |
- **Ba tranh câu q4** cùng bối cảnh bãi bùn ven hồ, cùng góc nhìn ngang, chỉ khác số con và việc chúng làm. 10/11: designer ghép cả ba từ một tranh CC0 khủng long cổ dài (Brontosaurus) đặt lên nền bãi bùn ven hồ tự vẽ; ổ trứng ở q4_nest do designer vẽ thêm.
- **Bốn mô hình câu q5** cùng kiểu chụp ngang cả con, ở công viên, nền cây cối tương tự. Hai mô hình dùng lại bài một (khủng long ba sừng `w1_triceratops`, khủng long cổ dài `tray_longneck`); hai mô hình tìm mới (khủng long bạo chúa, khủng long bọc giáp) phải hợp kiểu với hai ảnh đó.
- **Ảnh cần tìm (mười tám; rà chéo 9/11 ghi mười chín, 10/11 bỏ ảnh quả dừa):**
  - Học, ba: hộp sọ khủng long cổ dài thấy răng (nửa trái `explore_plants`), `explore_meat`, `explore_safe`. `explore_eggs` dùng lại ổ trứng của bài ba; nửa phải `explore_plants` dùng lại dương xỉ, vạn tuế của bài một;
  - Chơi, bốn: tray_flat_teeth, tray_sharp_tooth, tray_horns, tray_tail_club (SK-079 bỏ `tray_horns`; ảnh giỏ đều dùng lại);
  - Khởi động, không: cả ba câu và ba lựa chọn w1 dùng lại hình bài hai, bài ba;
  - Quiz, chín: q1_pond, q1_leaf, hộp sọ khủng long mỏ vịt (q3), bãi dấu chân thứ hai (q4), ba tranh q4, mô hình khủng long bạo chúa, mô hình khủng long bọc giáp (q5);
  - Từ vựng, hai: hatch, herd;
  - Thưởng, không: thẻ dùng nguyên ảnh quả trứng hoá thạch (nay là ảnh gốc ở thẻ này, SK-169), không ghép quả dừa (Duy chốt 10/11).
- **Dùng lại trong bài** (`brief` ghi "Dùng lại hình `khung-long-an-gi-song-ra-sao/<key>`"): SK-033 đổi: explore_plants chỉ còn ảnh hộp sọ, tray_pencil_teeth là ảnh riêng (q2_pencil cắt từ đó), hình câu q5 dùng lại dương xỉ `fern` của bài một; explore_meat (q2_sharp cắt cận đoạn hàm, q6, từ carnivore); explore_safe (dự phòng cho q4; SK-079 bỏ món `tray_herd_tracks`); explore_plants (giỏ "Ăn thực vật", SK-079); tray_flat_teeth (q2_flat); tray_sharp_tooth (từ clue); từ `hatch` (hình câu q1).
- **Dùng lại từ bài khác** (bảng hình dùng chung ở `_topic.md`, Quy ước hình mục mười):
  - bài một: dương xỉ `fern` (tray_fern, q3_fern), vạn tuế `q3_cycad` (tray_cycad), mô hình khủng long ba sừng `w1_triceratops` (q5_triceratops, từ herbivore), mô hình khủng long cổ dài `tray_longneck` (q5_long_neck), khủng long đồ chơi `q6` (w1_toy; cùng ảnh với món `tray_toy` bài ba);
  - bài hai: thằn lằn `w3_lizard` (tray_lizard, q3_lizard), cá chép `q1_fish` (tray_fish, q3_fish), tranh thằn lằn bay `tray_pterosaur` (câu w3; SK-033 thay bản cắt nửa trên của `explore_not_dinosaurs`);
  - bài ba: dụng cụ ở bãi đào `q4` (câu w1, q2), `footprint` (lựa chọn w1_rock). SK-169: dấu chân chó trên cát ướt (`w1_sand`), xương đùi (câu w2), quả trứng (thẻ thưởng), ổ trứng (`explore_eggs`) là ảnh gốc của bài này, chuyển từ giỏ bài ba đã bỏ.
- **Cho bài năm:** câu w1 bài năm (khủng long cổ dài ăn gì: con cá, dương xỉ, con thằn lằn nhỏ) dùng cùng ba hình gốc với câu q3 bài này.
- **Màu:**
  - Học: trứng và tổ `vang_hoe`, ăn thực vật `gi_dong`, ăn thịt `do_son`, cách tự vệ `nau_dat`;
  - Chơi (giỏ, SK-079): Ăn thực vật `gi_dong`, Ăn thịt `do_son` (cùng màu hai ô Học).
- **Ý chính** chưa có trường hình trong schema v1. Gợi ý nếu sau này có màn tóm tắt: tổ trứng hoá thạch; răng dẹt cạnh răng nhọn; bãi dấu chân song song.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (`explore`, bốn nhóm), `word_list` (`new_words`, bốn từ core).
  - Chơi: `sort_into_groups` (`tray`, SK-079): **hai** giỏ cùng lúc (`tray_plants` năm thẻ, `tray_meat` ba thẻ), **tám thẻ**, không món bẫy; giỏ và thẻ có nhãn chữ EN/VI; mọi thẻ có `feedback`. Khoá giỏ `tray_plants` mới (ba nhóm cũ gộp lại).
  - Khởi động: `single_choice` (w1), `true_false` (w2 đáp án Sai, w3 đáp án Đúng); cả ba có hình ở câu, ba lựa chọn của w1 có hình.
  - Quiz: `single_choice` ×4 (q1 đến q4), `multi_choice` (q5), `true_false` (q6, `speaker: na`). Ba format, đều hiện được ở app 0.1.0. Không có `fill_blank_bank` (Duy 9/11).
  - DOK q1 đến q6: 1, 1, 2, 2, 2, 3 (Discoverer 2·3·1). Câu có `misconception`: q6, key `all_dinosaurs_ate_meat`, đáp án Sai.
  - Luật "chỗ nào cũng có hình" máy chưa kiểm (`image_required: []`); biên tập đã tự kiểm: chín câu (ba Khởi động, sáu Quiz) đều có `image` ở câu hỏi, mười chín lựa chọn đều có `image`, tám thẻ và hai giỏ Chơi đều có `image` (SK-079), bốn nhóm Học, sáu từ vựng và thẻ thưởng đều có `image`.
- **Tham chiếu:**
  - `topic: khung-long` → `topic_id`.
  - w1, w2: `recall_from.lesson: khung-long/hoa-thach-ke-chuyen-khung-long` → `lesson_id` của bài ba. w3: `recall_from.lesson: khung-long/khung-long-la-gi` → `lesson_id` của bài hai. Hai bài đã có id; slug đúng (rà chéo 9/11).
  - `misconception: all_dinosaurs_ate_meat` → `misconception_id` (đã có id trong `_topic.md`).
  - `group:` trỏ nhóm của `tray`; `term_keys` trỏ Từ vựng. Mọi key duy nhất trong bài.
- **Vị trí đáp án đúng:** hết hiệu lực 15/11 (SK-047, app xáo lựa chọn và kệ Chơi).
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, SK-079):** mở màn → tự đọc `start`; Con cá vào giỏ "Ăn thực vật" → thẻ trượt về kệ, hiện `feedback` "Which teeth could catch a slippery fish?"; sai lần hai → giỏ "Ăn thịt" sáng; Đuôi chuỳ vào "Ăn thực vật" → thẻ vào giỏ, đọc tên giỏ; xếp hết tám thẻ → `done`, mũi tên sang Quiz. Kệ tám thẻ: ba hàng.
- **Bộ thẻ `set: dinosaurs`:** ios-dev đã thêm khoá `collectible.set.dinosaurs` "Dinosaur cards" · "Thẻ khủng long" (SK-033, 9/11).
- **Số từ EN mỗi câu:** mọi câu tối đa mười từ. Dài nhất: mục tiêu (10), giải thích khi đúng của w3 (10), giải thích khi đúng của q4 (10, không tính "Yes!"), câu ví dụ của `clue` (10).
- **Số từ EN trên một màn** (đếm như bài mẫu: trạng thái nhiều chữ nhất, món ví dụ ở Học không tính):
  - Học khoảng ba mươi lăm từ: mục tiêu 10, hướng dẫn 3, bốn nhãn 7, câu dài nhất 9 (ô Khủng long ăn thịt), ô Từ mới 6. Vượt ba mươi vì có ô thứ tư, như các bài của *Bề mặt Trái Đất*; nếu PM muốn đúng ba mươi, cách nhẹ nhất là bỏ `title` của `word_list` và đổi nhãn "Eggs and nests" thành "Eggs".
  - Khởi động: từ mười bảy (w2) tới khoảng hai mươi sáu từ (w1: câu hỏi 4, ba nhãn 9, giải thích sai 13).
  - Quiz: từ hai mươi ba tới khoảng ba mươi mốt từ. Nhiều nhất là q4 (câu hỏi 8, ba nhãn 12, gợi ý 11) và q6 (câu hỏi 3, hướng dẫn 4, lời Na 9, hai nhãn 2, giải thích đúng 10).
  - Chơi (giỏ, SK-079) khoảng ba mươi từ: tám tên thẻ 14, hai tên giỏ 2, lời dài nhất 9 (`start`), lệnh 6.
- **Từ EN có thể ngoài Starters/Movers** (theo trí nhớ của biên tập, cần đối chiếu danh sách Cambridge):
  - từ mới của bài: herbivore, carnivore, nest, hatch, herd, clue;
  - từ đã học ở bài trước: fossil, footprint, dinosaur, flying reptile, T. rex, Triceratops, long-necked, armoured;
  - từ khác: plant-eater, meat-eater, fern, cycad, pine needles, grind, strip, pencil-like, curved, saw, edges, skull, horns, armour, tail club, lizard, pond, scientists, million, buffaloes, tigers, challenge, check, idea. ("coconut" đã bỏ 10/11: thẻ thưởng không còn so với quả dừa.)
  - Phần lớn có hình đi kèm, hoặc nằm trong lời nhắn và giải thích có phụ đề tiếng Việt.
- **Đọc bằng máy:**
  - chữ VI không chèn tên tiếng Anh hay tên loài La-tinh; "T. rex", "Triceratops" chỉ ở chuỗi EN;
  - nghe thử giọng EN: T. rex (đọc liền một hơi), Triceratops, herbivore, carnivore, cycad, armoured;
  - nghe thử giọng VI: "đuôi chuỳ", "vạn tuế", "bút chì".
- **Chính tả Anh:** armour, armoured.
- **Không dùng dấu "—"** và không có ký hiệu trong chuỗi tiếng Việt. Dấu ":" ở `messages.start.vi` và câu q5 gợi ý được giữ (VieNeu tự ngắt).
- **Asset:** không có audio và `asset` trong markdown; máy điền khi chạy `tts` và `assets`. Na là asset chung của app.
