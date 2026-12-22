---
id: 4f3a74f1-5d9d-48e0-afc7-63e3e174ee45
topic: co-the-cua-em
slug: bo-phan-ben-ngoai-co-the
order: 2
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Body parts on the outside
vi: Bộ phận bên ngoài cơ thể
> Giữ đúng tên ở `content/syllabus.json` (key `human-body-parts`, bài số hai).

## Mục tiêu
en: I can name outside parts and their jobs.
vi: Em gọi tên được bộ phận bên ngoài và việc của chúng.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Soi lại lô E2 Explorer, ticket SK-162, ngày 10/12/2026 (content-editor V2; bậc ở dòng K1–K16 dưới Ý chính). Ticket gốc SK-049, ngày 17/11/2026.
> Sườn: lesson 2 `body-parts-on-the-outside` (`docs/oak/human-body-parts.md`). "Vẽ và dán nhãn" thành chỉ hình, chọn hình, xếp hình (SK-049 quyết định 7). Không dùng bài hát của sườn. Bộ phận dạy theo việc (cầm, co, đi); vai, cổ, lưng, mắt cá chân chỉ ở ví dụ.
> Sửa `body_is_one_part` ở cả ba ý chính, bốn ô Học (nhất là ô Working together), phần Chơi (ba việc, ba bộ phận) và câu q6 (gắn key).

## Ý chính
1.en: Hands and fingers are body parts.
1.vi: Bàn tay và ngón tay là bộ phận cơ thể.
2.en: Elbows and knees help you bend.
2.vi: Khuỷu tay và đầu gối giúp em co duỗi.
3.en: Many parts work together.
3.vi: Nhiều bộ phận cùng làm việc.
> Vòng 2 (L5, 11/12): ba ý chính đổi để mỗi ý chung ≥ 2 từ với một ô khác nhau (ô Hands, Elbows and knees, Working together); ý "mỗi bộ phận một việc" nay nằm trong ô và giỏ Chơi. Dev đo lại `--key-points`; ios-dev sửa `KeyPointPicturesTests` dòng `bo-phan-ben-ngoai-co-the`.
> Từ cụ thể tới trừu tượng: các bộ phận nhìn thấy (bàn tay, khuỷu tay, đầu gối, chân), việc riêng của từng bộ phận, rồi ý nhiều bộ phận cùng làm một việc (đạp xe).
> VI không để "tay" đứng một mình (bảng Tên gọi ở `_topic.md`): luôn "bàn tay", "cánh tay", "ngón tay", "khuỷu tay".
> K1–K16 (SK-162, 10/12): bậc **sửa tại chỗ** (trước: K10 trượt q2 hỏi mắt, tai trên đầu mà bài không có ô đầu, q3 dựa `examples`; `kp_pic` ý 1, 3; chữ "fingertips", "bone" ngoài danh sách; `foot` lặp q1, q3, q5; K5 chưa có câu trục) → nay 0/16 (tự soát, chưa chạy máy). K1: câu chính ô Hands "Hands and fingers hold things." không từ mới. K3: tên bộ phận ngoài là tên thấy được, mỗi ô có hình đúng bộ phận (tay, khuỷu tay, chân, người đạp xe). K4: không bộ phận bên trong (bỏ "longest bone"). K6: câu chính + `fact` ≤ 8 từ mỗi câu (ô Together câu chính 8 từ). K10: q2 nay hỏi điều ô Hands dạy (ngón cái), q3 dựa `fact` ô Together. Còn nợ: q4 (tai) không ô nào dạy chỗ của tai, bé dựa hình thẻ và gợi ý; `kp_pic` ý 1, 3 chưa ghép thêm từ (chờ số dev A1). K14: bỏ "fingertips" (→ fingers), "bone". **Bump `version` 1 → 2: q2 (đổi điều được hỏi), q5 (đổi lựa chọn sai: bỏ `foot`, thêm `eye`).**

## Khởi động

> w1 ôn bài 1 (bài trước): con vật cần thức ăn, nước và không khí. w2 ôn *Gọi tên và nhóm động vật* bài ba (mốc dài): bộ phận cơ thể con chim, nối sang bài hôm nay (bộ phận cơ thể người).

### w1
id: e9382646-6177-495c-bc8d-76c9eec9e7a1
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: co-the-cua-em/con-nguoi-cung-la-dong-vat
> ôn bài con-nguoi-cung-la-dong-vat, ô Needs
prompt.en: Which one needs food, water and air?
prompt.vi: Thứ nào cần thức ăn, nước và không khí?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think which one can grow bigger.
hint.vi: Em nghĩ xem thứ nào lớn lên được nhé.
explanation_correct.en: Yes! A cat is an animal, like us.
explanation_correct.vi: Đúng rồi! Con mèo là động vật, giống chúng mình.
explanation_wrong.en: The answer is the cat. It is an animal.
explanation_wrong.vi: Đáp án là con mèo. Mèo là động vật.
> Ghế đẩu có bốn chân như con mèo: bé phải nghĩ về điều con vật cần, không chọn theo dáng.

#### option w1_stool
correct: false
feedback.en: A stool has legs but cannot eat.
feedback.vi: Ghế đẩu có chân nhưng không ăn được.
label.en: stool
label.vi: ghế đẩu
image.brief: [ảnh] Một chiếc ghế đẩu gỗ trên nền trơn, chụp chéo thấy rõ chân ghế; không người, không chữ. Từ khoá tìm ảnh (EN): wooden stool four legs floor
image.alt.en: A wooden stool
image.alt.vi: Chiếc ghế đẩu gỗ

#### option w1_cat
correct: true
label.en: cat
label.vi: con mèo
image.brief: Dùng lại hình `w3_cat` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): tabby cat on step side view
image.alt.en: A cat on a step
image.alt.vi: Con mèo trên bậc thềm

### w2
id: d64f80f5-1091-4450-af66-aa579567ddb4
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/chim-va-bo-sat
> ôn bài chim-va-bo-sat, ô Birds
prompt.en: A hen has a beak and two wings.
prompt.vi: Con gà mái có mỏ và hai cánh.
image.brief: Dùng lại hình `w3_hen` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): brown hen standing farmyard side view
image.alt.en: A hen in a yard
image.alt.vi: Con gà mái trong sân
answer: true
hint.en: Look at the hen's head and sides.
hint.vi: Em nhìn đầu và hai bên mình con gà nhé.
explanation_correct.en: Yes! A hen is a bird with feathers.
explanation_correct.vi: Đúng rồi! Gà mái là chim, có lông vũ.
explanation_wrong.en: This is true. Hens have beaks and wings.
explanation_wrong.vi: Câu này đúng. Gà mái có mỏ và có cánh.
feedback_false.en: A hen pecks food with its hard beak.
feedback_false.vi: Gà mái mổ thức ăn bằng chiếc mỏ cứng.
> Câu mới, không chép câu cũ của chủ đề số một ("Which animal has wings?").

## Học

> Câu hỏi trục: What jobs do the parts outside your body do? · Những bộ phận bên ngoài cơ thể làm việc gì?
> Bốn ô theo việc: cầm (bàn tay, ngón tay), co (khuỷu tay, đầu gối), đi (chân, bàn chân), rồi nhiều bộ phận cùng làm việc khi đạp xe (sửa `body_is_one_part`).
> Không dạy từ "khớp" · "joint" (để dành *Bộ xương và cơ bắp*). Không hỏi đếm ngón tay, ngón chân; ví dụ không khẳng định số ngón.
> SK-070 lô 2 (26/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Câu q1 (cầm thìa) dựa vào câu chính ô Hands ("hold things") và cảnh bữa ăn ở gợi ý; câu q3 (đứng trên bàn chân) dựa vào câu chính ô Legs and feet và việc bé tự biết; câu q4 (từ đầu tới ngón chân) dựa vào ba thẻ hình (tai, đầu gối, bàn chân) và cụm "head to toe" bé quen (`toe` là từ `extra`, không ở `term_keys`, nên trang Từ mới không có; tester lô 2 Nên sửa 1); câu q5 (DOK 2) vẫn dựa vào câu chính ô Elbows and knees. Ví dụ ô Working together (bàn tay, chân, mắt khi đạp xe) không chuyển: câu chính đã nói "many parts work together", câu q6 (DOK 2) áp sang cảnh chạy bắt bóng. Bảng hệ quả ở SK-070 mục "Content-editor lô 2".

### explore
id: 99f19d76-4c04-4963-a28c-2962f7c0cd4c
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_hands
label.en: Hands
label.vi: Bàn tay
color: vang_hoe
sentence.en: Hands and fingers hold things.
sentence.vi: Bàn tay và ngón tay cầm nắm đồ vật.
fact.en: Your thumb can touch each finger.
fact.vi: Ngón tay cái chạm được vào từng ngón tay khác.
> [CẦN KIỂM] Ngón cái của người xoay đối diện được với các ngón khác, chạm được vào đầu từng ngón, nhờ vậy cầm nắm chắc. Nguồn (đã mở 26/11): Medical News Today, "Is the thumb a finger and what is its function?", https://www.medicalnewstoday.com/articles/is-a-thumb-a-finger ("Its unique position and proportional length allow the thumb to firmly contact the other fingers"); Visible Body, "Fingers and Thumbs", https://www.visiblebody.com/blog/a-digital-post-fingers-and-thumbs ("Then touch the tip of your thumb to the tip of each of your other fingers." · "the opposition of the thumb and digits"). Hai nguồn uy tín trung bình (nguồn y khoa chuẩn chặn máy); tester mở lại. SK-111 giữ cờ: nguồn đỡ đúng ý nhưng chính dòng ghi uy tín trung bình, chờ tester mở nguồn y khoa.
> Việc bé tự thử được (chạm ngón cái vào từng đầu ngón). Không đếm ngón (ghi chú trên). Không trùng `fact` thẻ ngón tay (dấu vân tay) và câu ví dụ từ `finger` (cầm bút chì). VI dùng "ngón cái", "ngón tay", không "tay" đứng một mình.
image.brief: Dùng lại hình `explore_think` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`. Từ khoá tìm ảnh (EN): child hands jigsaw puzzle table top view
image.alt.en: Hands doing a jigsaw puzzle
image.alt.vi: Đôi tay đang ghép tranh
examples.1.en: hands hold a spoon
examples.1.vi: bàn tay cầm thìa
examples.2.en: fingers hold a pencil
examples.2.vi: ngón tay cầm bút chì
examples.3.en: fingers pick up a puzzle piece
examples.3.vi: ngón tay nhặt mảnh ghép
> `alt.vi` gốc có chữ "Đôi tay" (chép đúng `alt` gốc của *Não bộ và giác quan*); chữ này nằm trong cụm "đôi tay", không đứng một mình. Phiên chính xem có cần `alt` riêng "Đôi bàn tay đang ghép tranh" không.

#### group explore_bend
label.en: Elbows and knees
label.vi: Khuỷu tay và đầu gối
color: cham
sentence.en: Elbows and knees help you bend.
sentence.vi: Khuỷu tay và đầu gối giúp em co cánh tay, co chân.
fact.en: Your knees can only bend one way.
fact.vi: Đầu gối chỉ co được về một phía.
> Đã kiểm SK-111 (KidsHealth, Cleveland Clinic) Đầu gối (như khuỷu tay) gập được về một phía, như bản lề cửa. Nguồn (đã mở 26/11): KidsHealth (Nemours), "Your Bones", https://kidshealth.org/en/kids/bones.html ("Hinge joints allow movement in one direction, as seen in the knees and elbows."); Cleveland Clinic, "Knee Joint", https://my.clevelandclinic.org/health/body/24777-knee-joint ("Hinge joints like your knee … open and close in one direction."). Gối còn xoay được chút ít; câu cho trẻ giữ ý chính.
> Không dạy chữ "khớp", "bản lề" (chỉ ở nguồn). Nói đầu gối, không nói khuỷu tay, để câu q5 ("Which part bends when you brush your teeth?", DOK 2, đáp án khuỷu tay) không bị đẩy về phía nào. Việc bé tự thử được. Ước lượng giọng VI trang này dài nhất bài (nhãn và câu chính dài), nên câu VI giữ ngắn.
image.brief: [hình vẽ] Đúng khuôn người nhìn nghiêng của `q1` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`, vẽ lại tư thế đang bước lên bậc (một khuỷu tay và một đầu gối gập), tô hai vùng tròn vàng nghệ ở khuỷu tay và đầu gối; khuôn trơn như mặc áo và quần soóc nhạt; không vẽ nét mặt, không chữ, không mũi tên.
image.alt.en: A child with the elbow and knee shaded
image.alt.vi: Bạn nhỏ, khuỷu tay và đầu gối tô màu vàng
examples.1.en: bend your arm to eat
examples.1.vi: co cánh tay để ăn cơm
examples.2.en: bend your knees to jump
examples.2.vi: co đầu gối để nhảy
examples.3.en: ankles help your feet move
examples.3.vi: mắt cá chân giúp bàn chân cử động
> Hình vẽ mới, chỉ dùng ở ô này. Ví dụ một dùng "ăn cơm", để câu q5 ("đánh răng") là áp dụng vào việc mới (DOK 2).
> [CẦN KIỂM] Cách nói "khuỷu tay, đầu gối giúp co" cho trẻ năm tới bảy tuổi, không dạy từ "khớp"; mắt cá chân giúp bàn chân cử động.

#### group explore_legs
label.en: Legs and feet
label.vi: Chân và bàn chân
color: gi_dong
sentence.en: Legs and feet help you walk and run.
sentence.vi: Chân và bàn chân giúp em đi và chạy.
fact.en: Your feet carry you all day.
fact.vi: Đôi bàn chân đưa em đi suốt ngày.
> SK-162 (10/12): `fact` cũ "Your longest bone is in your leg." bỏ (xương là bộ phận bên trong, bé không thấy, không so sánh bé cảm được; thuật ngữ "bone"). `fact` mới nói điều bé tự thấy trong ngày (đi suốt ngày), không số, không cần nguồn. Nguồn dưới là của `fact` cũ, giữ để lưu. Đã kiểm SK-111 (Cleveland Clinic, NLM MeSH) Xương đùi là xương dài nhất cơ thể người. Nguồn (đã mở 26/11): Cleveland Clinic, "Femur", https://my.clevelandclinic.org/health/body/22503-femur ("The femur is the longest, strongest bone in your body."); US National Library of Medicine, MeSH "Femur", https://meshb.nlm.nih.gov/record/ui?ui=D005269 ("The longest and largest bone of the skeleton, it is situated between the hip and the knee.").
> Không số, không chữ "bone", "femur". Luật 7: ảnh đôi chân đá bóng, khớp `fact` mới.
image.brief: Dùng lại hình `explore_move` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`. Từ khoá tìm ảnh (EN): child legs kicking football grass
image.alt.en: Legs kicking a ball
image.alt.vi: Đôi chân đang đá bóng
examples.1.en: you stand on your feet
examples.1.vi: em đứng trên hai bàn chân
examples.2.en: toes are at the end of your feet
examples.2.vi: ngón chân ở cuối bàn chân
examples.3.en: legs kick a ball
examples.3.vi: chân đá quả bóng

#### group explore_together
label.en: Working together
label.vi: Cùng làm việc
color: nau_dat
sentence.en: Many parts work together to ride a bike.
sentence.vi: Nhiều bộ phận cùng làm việc khi em đạp xe.
fact.en: Eyes, hands and feet work together.
fact.vi: Mắt, bàn tay và bàn chân cùng làm việc.
> Đã kiểm SK-111 (NIDCD, Cleveland Clinic) Giữ thăng bằng cần tai trong, mắt, cơ và khớp cùng làm việc. Nguồn (đã mở 26/11): US National Institute on Deafness and Other Communication Disorders, "Balance Disorders", https://www.nidcd.nih.gov/health/balance-disorders ("Your sense of balance relies on a series of signals to your brain from several organs and structures in your body"); Cleveland Clinic, "Vestibular System", https://my.clevelandclinic.org/health/body/vestibular-system ("Your brain integrates this data with sensory information from your eyes, muscles and joints.").
> Đổi 26/11 (chốt nguồn): bản trước "Even standing still uses lots of parts." · "Cả lúc đứng yên, em cũng dùng nhiều bộ phận." chỉ đỡ một phần (không nguồn nào nói "đứng yên"). Ý bất ngờ: giữ thăng bằng (lúc đạp xe) cần nhiều bộ phận, không chỉ chân. Gần ý `fact` ô Hear bài 4 ("Your ears help you keep your balance."): hai bài khác nhau, ý bổ sung nhau. Không nói "não điều khiển" (ranh giới *Não bộ và giác quan*). Không chữ "one part" của câu q6.
image.brief: Dùng lại hình `tray_bike` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`. Từ khoá tìm ảnh (EN): child riding bicycle helmet back view
image.alt.en: A child riding a bike
image.alt.vi: Bạn nhỏ đang đạp xe
examples.1.en: hands hold the handlebars
examples.1.vi: bàn tay giữ tay lái
examples.2.en: legs push the pedals
examples.2.vi: chân đạp bàn đạp
examples.3.en: eyes look at the road
examples.3.vi: mắt nhìn đường
> Ô sửa `body_is_one_part`: một việc cần nhiều bộ phận. Bạn nhỏ trong hình đội mũ bảo hiểm (hình gốc).
> "Tay lái" là một từ (cái ghi đông), không phải "tay" đứng một mình; nghe thử giọng VI đọc "bàn tay giữ tay lái".

### new_words
id: cdfdd3c1-3e5a-4b27-9380-6b81b8afba95
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: elbow, knee

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): ba giỏ theo việc của bộ phận, "For holding" · "Để cầm nắm" (bàn tay, ngón tay), "For bending" · "Để co duỗi" (khuỷu tay, đầu gối), "For walking" · "Để đi lại" (bàn chân). Năm thẻ, hai, hai, một. Thẻ sai không vào giỏ; xếp hết năm thẻ là xong.
> **Lấy lại ý chính hai và `body_is_one_part` (SK-072 làm yếu):** ba nhóm `required` cũ thành ba giỏ; mỗi bộ phận vào đúng giỏ việc của nó. Nhóm `limit` "Not a body part" (găng tay, đôi dép) không phải ý của bài, bỏ.
> Ảnh giỏ là cảnh bộ phận đang làm việc ở ba ô Học (ghép tranh, bước lên bậc, đá bóng), thẻ là bộ phận vẽ riêng. Ngoại lệ chủ đề cơ thể người (TEMPLATE mục "Hình" luật 9): ảnh giỏ và thẻ cùng là bộ phận cơ thể người, nhưng ảnh giỏ là cả cảnh một việc, không trùng thẻ nào. Thẻ "Legs" bỏ: ảnh đôi chân đang chạy (`q3_run`) trông giống ảnh giỏ đôi chân đá bóng.
> Thứ tự giỏ: "For holding" trước (bàn tay dễ thấy nhất), rồi "For bending", "For walking" là giỏ cuối.

### tray
id: 37c5c422-1a33-49d3-b223-fc3059835c4b
type: sort_into_groups
version: 1
prompt.en: Put each body part in its basket.
prompt.vi: Em xếp mỗi bộ phận cơ thể vào đúng giỏ nhé.
messages.start.en: What job does each part do?
messages.start.vi: Mỗi bộ phận làm việc gì nhỉ?
messages.done.en: Great! Each part has its own job.
messages.done.vi: Tuyệt! Mỗi bộ phận làm một việc riêng.
> `prompt` bảy từ, `start` sáu từ, `done` bảy từ EN. `done` là ý chính hai (giữ chữ `balanced` cũ). Lời `has_limited` cũ bỏ (khay SK-072).

#### group tray_hold
label.en: For holding
label.vi: Để cầm nắm
color: vang_hoe
image.brief: Dùng lại hình `explore_think` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`. Từ khoá tìm ảnh (EN): child hands jigsaw puzzle table top view
image.alt.en: Hands doing a jigsaw puzzle
image.alt.vi: Đôi tay đang ghép tranh

#### group tray_bend
label.en: For bending
label.vi: Để co duỗi
color: cham
image.brief: [ảnh] Một bạn nhỏ ngồi xổm trên bãi cỏ, chụp từ xa, thấy cả người; mặt khuất dưới mũ (mũ trắng đỏ, áo hồng); hai đầu gối và hai khuỷu tay gập rõ; không chữ, không logo. Khung vuông giỏ, người ở giữa, có khoảng cỏ quanh người. Từ khoá tìm ảnh (EN): child squatting on grass from a distance
image.alt.en: A child squatting down
image.alt.vi: Bạn nhỏ ngồi xổm
> **E2 29/11 tối:** brief đổi `[hình vẽ]` → `[ảnh]` theo ảnh thật designer đã lấy (Commons "A child finds a four-leafed clover; 2010", CC BY 2.0, MIKI Yoshihito; SK-071 mục "designer 29/11 tối · ảnh Explorer"). `alt` giữ (vẫn đúng ảnh). Cả ba ảnh giỏ nay là ảnh chụp; năm thẻ vẫn là hình vẽ bộ phận cùng nét (ngoại lệ chủ đề cơ thể người, ảnh giỏ là cả cảnh một việc).
> *(Trước E2, đã xong:)* Sửa 29/11 chiều (tester "Lô nội dung 2" mục a): ảnh cũ là chính hình ô Học (bạn nhỏ tô vàng khuỷu tay và đầu gối), tức ảnh giỏ chỉ thẳng vào hai thẻ của nó. Không có hình sẵn nào là trẻ đang co người mà không phải hình nguy hiểm (đã tìm cả Discoverer; hình trèo vách đá của *Đá và đất* bài 10 là việc không an toàn). **Cần hình vẽ mới** (brief trên, cho designer). Tới khi có hình, mục chọn ảnh `tray.tray_bend` tạm vẫn trỏ ô Học; designer thay khi vẽ xong.

#### group tray_walk
label.en: For walking
label.vi: Để đi lại
color: gi_dong
image.brief: Dùng lại hình `explore_move` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`. Từ khoá tìm ảnh (EN): child legs kicking football grass
image.alt.en: Legs kicking a ball
image.alt.vi: Đôi chân đang đá bóng
> Ba tên giỏ cùng dạng "For …ing" · "Để …", đọc riêng như tấm biển, không phải câu mệnh lệnh (nhãn nhóm cũ "Hold / Bend / Walk" đọc như lời bảo). Ảnh giỏ lấy đúng ba ô Học; mỗi ảnh thêm một chỗ (hai chỗ mỗi ảnh). *(29/11 chiều: giỏ "For bending" chờ hình vẽ mới, bạn nhỏ ngồi xổm; xem dòng `>` ở giỏ.)* *(E2 29/11 tối: giỏ "For bending" nay là ảnh chụp, ba ảnh giỏ cùng là ảnh chụp; kệ thẻ vẫn một loại hình, năm hình vẽ cùng nét.)*

#### item tray_hand
label.en: Hand
label.vi: Bàn tay
group: tray_hold
image.brief: Dùng lại hình `q5_hand` ở bài `nao-bo-va-giac-quan/day-than-kinh-truyen-tin`.
image.alt.en: A hand
image.alt.vi: Một bàn tay
feedback.en: What picks up your spoon at dinner?
feedback.vi: Lúc ăn cơm, bộ phận nào nhấc chiếc thìa lên?

#### item tray_elbow
label.en: Elbow
label.vi: Khuỷu tay
group: tray_bend
image.brief: [hình vẽ] Một cánh tay trẻ em co lại ở khuỷu, nhìn nghiêng, cắt từ vai tới cổ tay, khuỷu tay ở giữa khung; áo cộc tay trơn; cùng nét, nền kem, cùng cỡ với `q5_hand` ở bài `nao-bo-va-giac-quan/day-than-kinh-truyen-tin`; không vết xước, không băng; không có chữ. Dùng ở món Chơi vuông, thẻ ba lựa chọn 5:2, thẻ từ 2:1 và hình câu w2 bài 5 khung 4:3: vẽ có khoảng trống nền kem quanh cánh tay.
image.alt.en: An elbow
image.alt.vi: Khuỷu tay
feedback.en: Move your arm. Where does it fold?
feedback.vi: Em cử động cánh tay. Nó gập ở chỗ nào?
> Hình gốc của chủ đề (câu q5, từ `elbow`, bài 5 câu w2 dùng lại): giữ là thẻ, khoá không đổi. `alt` cố ý không có chữ "bend".

#### item tray_foot
label.en: Foot
label.vi: Bàn chân
group: tray_walk
image.brief: Dùng lại hình `q5_toe` ở bài `nao-bo-va-giac-quan/day-than-kinh-truyen-tin`.
image.alt.en: A foot with toes
image.alt.vi: Một bàn chân có các ngón chân
feedback.en: What touches the floor when you step?
feedback.vi: Khi em bước, bộ phận nào chạm đất?

#### item tray_finger
label.en: Finger
label.vi: Ngón tay
group: tray_hold
image.brief: [hình vẽ] Đầu ngón trỏ của một bạn nhỏ chạm nhẹ lên mặt bàn gỗ, vẽ cận cảnh gần thực tế, chỉ thấy ngón trỏ và một phần bàn tay; không có chữ; nền kem trơn, cùng nét với bộ giác quan. Ảnh gốc chuyển chỗ từ món khay cũ `tray_fingertip` bài `nao-bo-va-giac-quan/day-than-kinh-truyen-tin` về đây (SK-117 lô 5, khay Discoverer bỏ), giữ đúng hình đã vẽ.
image.alt.en: A finger touching a table
image.alt.vi: Ngón tay chạm mặt bàn
feedback.en: Try picking up one grain of rice.
feedback.vi: Em thử nhặt một hạt cơm xem.

#### item tray_knee
label.en: Knee
label.vi: Đầu gối
group: tray_bend
image.brief: [hình vẽ] Một cái chân trẻ em co ở đầu gối, nhìn nghiêng, cắt từ đùi tới cổ chân, đầu gối ở giữa khung; quần soóc trơn; cùng nét, nền kem, cùng cỡ với `tray_elbow`; không vết xước, không băng; không có chữ. Dùng ở món Chơi vuông, thẻ ba lựa chọn 5:2, thẻ hai lựa chọn 17:10 (bài 3), thẻ sắp thứ tự vuông và thẻ từ 2:1: vẽ có khoảng trống nền kem quanh chân.
image.alt.en: A knee
image.alt.vi: Đầu gối
feedback.en: Sit down. Where does your leg fold?
feedback.vi: Em ngồi xuống. Chân em gập ở chỗ nào?
> Hình gốc của chủ đề (câu q4, q5, từ `knee`, bài 3 câu w1 dùng lại): giữ là thẻ, khoá không đổi.
> `feedback` bảy từ EN mỗi câu, nói việc bé tự làm thử (nhấc thìa, nhặt hạt cơm, gập cánh tay, ngồi xuống, bước), không chứa chữ của tên giỏ đúng ở EN lẫn VI ("hold", "bend", "walk"; "cầm", "nắm", "co", "duỗi", "đi", "lại", "để"). Câu khuỷu tay, đầu gối nói "fold" · "gập", không nói "bend" · "co". Thẻ bé có thể chạm sai: khuỷu tay, đầu gối, bàn chân khi giỏ "For holding" mở; bàn chân khi giỏ "For bending" mở.
> Bỏ ba thẻ: `tray_glove`, `tray_sandals` (hình vẽ gốc chỉ dùng ở bài này; grep cả `content/`: không bài nào trỏ) và `tray_legs` (dùng lại `q3_run`, không bài nào trỏ khoá này).

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q3, q5; ba lựa chọn), `true_false` (q2 Đúng, q6 Đúng; SK-193), `order_sequence` (q4, ba thẻ).
> Hình câu `single_choice` và `order_sequence` là hàng rào tre trung tính. Mọi lựa chọn và thẻ là hình vẽ bộ phận cùng nét (một câu, một loại hình). Thứ tự `#### option` theo bảng Vị trí đáp án ở `_topic.md`.

### q1
id: 4aea4036-3f1e-43da-b276-cfbde9238ae0
format: single_choice
version: 1
dok: 1
> dựa trên ô Hands (câu chính "Hands and fingers hold things.")
prompt.en: Which part helps you hold a spoon?
prompt.vi: Bộ phận nào giúp em cầm thìa?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think about sitting down to eat lunch.
hint.vi: Em nghĩ tới lúc ngồi vào mâm ăn cơm nhé.
explanation_correct.en: Yes! Your fingers hold the spoon tight.
explanation_correct.vi: Đúng rồi! Các ngón tay giữ chặt chiếc thìa.
explanation_wrong.en: The answer is the hand. Hands hold things.
explanation_wrong.vi: Đáp án là bàn tay. Bàn tay cầm nắm đồ vật.
> DOK 1: nhớ lại ví dụ ô Hands ("hands hold a spoon"; từ SK-070 lô 2 không còn được đọc: bé dựa vào câu chính "Hands and fingers hold things." và cảnh bữa trưa ở gợi ý).

#### option q1_foot
correct: false
feedback.en: A foot helps you stand and walk.
feedback.vi: Bàn chân giúp em đứng và đi.
label.en: foot
label.vi: bàn chân
image.brief: Dùng lại hình `q5_toe` ở bài `nao-bo-va-giac-quan/day-than-kinh-truyen-tin`.
image.alt.en: A foot with toes
image.alt.vi: Một bàn chân có các ngón chân

#### option q1_ear
correct: false
feedback.en: Your ear helps you hear.
feedback.vi: Tai giúp em nghe.
label.en: ear
label.vi: tai
image.brief: Dùng lại hình `w1_ear` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`.
image.alt.en: An ear
image.alt.vi: Một cái tai

#### option q1_hand
correct: true
label.en: hand
label.vi: bàn tay
image.brief: Dùng lại hình `q5_hand` ở bài `nao-bo-va-giac-quan/day-than-kinh-truyen-tin`.
image.alt.en: A hand
image.alt.vi: Một bàn tay

### q2
id: 79eab74c-6c9b-4934-8671-33a2b98ab8c8
format: true_false
version: 2
dok: 1
> dựa trên ô Hands (`fact` "Your thumb can touch each finger.")
prompt.en: Your thumb can touch your other fingers.
prompt.vi: Ngón tay cái chạm được vào các ngón tay khác.
image.brief: Dùng lại hình `tray_finger` (cùng bài; designer 11/12 đã trỏ `q2` `same_as` `tray_finger`).
image.alt.en: A finger touching a table
image.alt.vi: Ngón tay chạm mặt bàn
answer: true
hint.en: Try it with your own hand.
hint.vi: Em thử bằng bàn tay của mình nhé.
explanation_correct.en: Yes! Your thumb helps you pick things up.
explanation_correct.vi: Đúng rồi! Ngón tay cái giúp em nhặt đồ vật.
explanation_wrong.en: This is true. Your thumb touches each finger.
explanation_wrong.vi: Câu này đúng. Ngón tay cái chạm được vào từng ngón.
feedback_false.en: Touch each finger with your thumb.
feedback_false.vi: Em chạm ngón cái vào từng ngón tay xem.
> SK-162 (10/12, bump 1 → 2): câu cũ "Your eyes and ears are on your head." (hình `q1_head`) bỏ vì bài không có ô đầu (K10, bé không có chỗ để học). Câu mới hỏi điều ô Hands dạy (ngón cái chạm từng ngón), bé tự thử được. DOK 1: nhớ lại `fact`. Đáp án Đúng (như câu cũ), nên dùng `feedback_false`. Hình `q1_head` hết dùng ở bài này (grep: `ct/03` q5 vẫn dùng làm lựa chọn, khoá giữ). Hình mới `tray_finger` cho câu `true_false` khung 4:3 (designer thêm mục chọn ảnh `q2` `same_as` `tray_finger`).

### q3
id: 214f14c2-ffbe-4f39-bd6e-ae3f7c3e2c0e
format: single_choice
version: 1
dok: 1
> dựa trên ô Working together (câu chính và `fact` "Eyes, hands and feet work together.")
prompt.en: You ride a bike. Which part watches the road?
prompt.vi: Em đạp xe. Bộ phận nào nhìn đường?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look again at the child on the bike.
hint.vi: Em nhớ lại bạn nhỏ đạp xe nhé.
explanation_correct.en: Yes! Eyes, hands and legs work together.
explanation_correct.vi: Đúng rồi! Mắt, bàn tay và chân cùng làm việc.
explanation_wrong.en: The answer is the eye. Eyes look at the road.
explanation_wrong.vi: Đáp án là mắt. Mắt nhìn đường.
> **E2 29/11 tối (SK-082 danh sách Quiz Explorer, #6 2·q3):** câu cũ "Which part do you stand on?" (ý 2.2, đã hỏi năm lần) thay bằng câu hỏi ý chính ba (2.3, chưa hỏi): đạp xe cần nhiều bộ phận cùng làm. Danh sách đề xuất đổi sang TF để hết dãy lặp 2–3, nhưng E1a đã đổi bài 3 câu q3 sang TF; bài này đổi sang TF thì lại trùng dãy với bài 3, nên **giữ SC** (cùng ô, cùng DOK 1). Câu thay, giữ `id` cũ của ô (gắn lại 29/11 đêm), cần `tts` cả `prompt`, `hint`, giải thích, `feedback` hai lựa chọn sai.
> DOK 1: nhớ lại ô Working together (câu chính "Many parts work together to ride a bike.", ảnh bạn nhỏ đạp xe). Ba lựa chọn là ba khoá cũ, đáp án đổi sang mắt (đáp án đúng vẫn ở chỗ một trong file). Bàn chân là lựa chọn sai gần: chân cũng làm việc khi đạp xe, nhưng không nhìn đường.

#### option q3_eye
correct: true
label.en: eye
label.vi: mắt
image.brief: Dùng lại hình `w1_eye` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`.
image.alt.en: An eye
image.alt.vi: Một con mắt

#### option q3_mouth
correct: false
feedback.en: Your mouth helps you eat and talk.
feedback.vi: Miệng giúp em ăn và nói.
label.en: mouth
label.vi: miệng
image.brief: [hình vẽ] Miệng nhìn nghiêng, nguồn `own/co-the-cua-em/mouth.5x2.jpg`.
image.alt.en: A mouth
image.alt.vi: Cái miệng

#### option q3_foot
correct: false
feedback.en: Your feet push the pedals.
feedback.vi: Bàn chân đạp bàn đạp.
label.en: foot
label.vi: bàn chân
image.brief: Dùng lại hình `q5_toe` ở bài `nao-bo-va-giac-quan/day-than-kinh-truyen-tin`.
image.alt.en: A foot with toes
image.alt.vi: Một bàn chân có các ngón chân

### q4
id: b31d398f-feee-402c-823d-86ef24273ace
format: order_sequence
version: 2
dok: 2
> dựa trên ô Elbows and knees (khuỷu tay, đầu gối), ô Legs and feet (bàn chân)
> SK-162 vòng 2 (L21, 11/12, bump 1 → 2): thẻ `q4_ear` (tai, không ô nào dạy) thay `q4_elbow` (khuỷu tay, dạy ở ô Elbows and knees); đáp án nay q4_elbow, q4_knee, q4_foot; `prompt` "Order from top to bottom." Khi đứng thẳng, khuỷu tay ở trên đầu gối. Khoá JSON `q4.q4_ear` **giữ** (chủ đề khác mượn); dev/designer thêm `q4.q4_elbow` `same_as` `tray.tray_elbow` (thẻ vuông). `tray_elbow` có thêm một chỗ (q4): designer xem `places_in_lesson`.
prompt.en: Order from top to bottom.
prompt.vi: Xếp từ trên xuống dưới.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
answer: q4_elbow, q4_knee, q4_foot
hint.en: Start with the part on your arm.
hint.vi: Em bắt đầu từ bộ phận nằm trên cánh tay nhé.
explanation_correct.en: Yes! Your knee is halfway down your leg.
explanation_correct.vi: Đúng rồi! Đầu gối nằm ở khoảng giữa chân.
explanation_wrong.en: The order is elbow, knee, then foot.
explanation_wrong.vi: Thứ tự là khuỷu tay, đầu gối, rồi bàn chân.
> DOK 2: bé so chỗ ba bộ phận trên cơ thể rồi xếp từ trên xuống. Khi đứng thẳng, tai luôn ở trên đầu gối, đầu gối ở trên bàn chân: đúng một thứ tự. Gợi ý chỉ nhắc một đầu dải. Thẻ trong file không theo thứ tự đúng.
> "Toe" bé đã gặp ở ví dụ ô Legs and feet và từ `toe` (từ SK-070 lô 2 ví dụ không còn được đọc; `toe` không ở `term_keys` nên trang Từ mới cũng không có). Bé xếp nhờ ba thẻ hình và gợi ý "Start with the part on your head."; thẻ bàn chân thấy rõ ngón chân.
> [CẦN KIỂM] Khi đứng thẳng, tai ở trên đầu gối, đầu gối ở trên bàn chân.

#### item q4_knee
label.en: knee
label.vi: đầu gối
image.brief: Dùng lại hình `tray_knee`.
image.alt.en: A knee
image.alt.vi: Đầu gối

#### item q4_foot
label.en: foot
label.vi: bàn chân
image.brief: Dùng lại hình `q5_toe` ở bài `nao-bo-va-giac-quan/day-than-kinh-truyen-tin`.
image.alt.en: A foot with toes
image.alt.vi: Một bàn chân có các ngón chân

#### item q4_elbow
label.en: elbow
label.vi: khuỷu tay
image.brief: Dùng lại hình `tray_elbow`.
image.alt.en: An elbow
image.alt.vi: Khuỷu tay

### q5
id: 9fde296a-edc6-46e7-b2f0-1dbebf8cfdc0
format: single_choice
version: 2
dok: 2
> dựa trên ô Elbows and knees (câu chính "Elbows and knees help you bend.")
prompt.en: Which part bends when you brush your teeth?
prompt.vi: Bộ phận nào gập lại khi em đánh răng?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think how your toothbrush reaches your mouth.
hint.vi: Em nghĩ xem bàn chải đi lên miệng thế nào nhé.
explanation_correct.en: Yes! Your arm bends to reach your mouth.
explanation_correct.vi: Đúng rồi! Cánh tay co lại để đưa bàn chải lên miệng.
explanation_wrong.en: The answer is the elbow. Your arm bends there.
explanation_wrong.vi: Đáp án là khuỷu tay. Cánh tay gập lại ở đó.
> DOK 2: áp ô "Elbows and knees help you bend" vào việc quen mới (đánh răng; ô Học dùng ví dụ "ăn cơm"). Đầu gối là bẫy cùng ô (cũng gập được). Câu chỉ dùng "đánh răng" làm tình huống, không dạy đánh răng (Explorer không có bài dạy đánh răng: *Em khoẻ mạnh* đã bỏ, Duy chốt 19/11, SK-057; Discoverer cũng không còn: chủ đề *Hệ tiêu hoá* đã bỏ khỏi lộ trình Discoverer, SK-062, 22/11).
> Khuỷu tay và đầu gối đều là hình vẽ mới, bàn chân là hình dùng lại: đáp án không là hình mới duy nhất.

#### option q5_knee
correct: false
feedback.en: Your knee bends when you sit or jump.
feedback.vi: Đầu gối gập lại khi em ngồi hay nhảy.
label.en: knee
label.vi: đầu gối
image.brief: Dùng lại hình `tray_knee`.
image.alt.en: A knee
image.alt.vi: Đầu gối

#### option q5_elbow
correct: true
label.en: elbow
label.vi: khuỷu tay
image.brief: Dùng lại hình `tray_elbow`.
image.alt.en: An elbow
image.alt.vi: Khuỷu tay

#### option q5_eye
correct: false
feedback.en: Your eye helps you see the brush.
feedback.vi: Mắt giúp em nhìn thấy bàn chải.
label.en: eye
label.vi: mắt
image.brief: Dùng lại hình `q3_eye` (cùng bài, cùng khung 5:2; designer 11/12 thay `w1_eye` khác bài để khỏi lệch khung).
image.alt.en: An eye
image.alt.vi: Một con mắt
> SK-162 (10/12, bump): lựa chọn `q5_foot` bỏ (`foot` lặp ở q1, q3, q5: `twice_in_run`), thay `q5_eye` (khoá lựa chọn mới; dev và designer đổi `q5.q5_foot` → `q5.q5_eye` `same_as` `w1_eye`).

### q6
id: d1f796ea-8cd6-4273-93a6-72b880cacabe
format: true_false
version: 2
dok: 2
misconception: body_is_one_part
> dựa trên ô Working together (câu chính "Many parts work together to ride a bike.")
prompt.en: Kicking a ball uses many body parts.
prompt.vi: Đá bóng cần nhiều bộ phận cùng làm.
image.brief: Dùng lại hình `explore_legs`. Từ khoá tìm ảnh (EN): boy playing football
image.alt.en: A foot kicking a ball
image.alt.vi: Bàn chân đang đá quả bóng
answer: true
hint.en: Think of what finds the ball first.
hint.vi: Em nghĩ xem cái gì nhìn thấy bóng trước nhé.
explanation_correct.en: Yes! Eyes look, legs run, a foot kicks.
explanation_correct.vi: Đúng rồi! Mắt nhìn, chân chạy, bàn chân đá.
explanation_wrong.en: This is true. Eyes, legs and feet all help.
explanation_wrong.vi: Câu này đúng. Mắt, chân, bàn chân cùng giúp.
feedback_false.en: Your eyes watch the ball, too.
feedback_false.vi: Mắt em cũng nhìn theo quả bóng.
> Câu misconception (`body_is_one_part`), bằng hình, DOK 2: bé áp ý "nhiều bộ phận cùng làm việc" vào một cảnh mới (bắt bóng, không phải đạp xe của ô Học). Bé nghĩ cơ thể là một khối (hay chỉ tay bắt bóng) sẽ chạm Sai.
> SK-193: đổi sang câu Đúng (câu cũ "Your whole body is just one part." có chữ "just").
> Hình là bóng các bạn nhỏ chơi đùa ở xa (thấy cả người đang cử động).

## Từ vựng

### elbow
id: dbecc0ea-d584-4270-b430-485a7c3b5c85
tier: core
term.en: elbow
term.vi: khuỷu tay
example.en: Your elbow is halfway along your arm.
example.vi: Khuỷu tay nằm ở khoảng giữa cánh tay.
image.brief: Dùng lại hình `tray_elbow`.
image.alt.en: An elbow
image.alt.vi: Khuỷu tay

### knee
id: 577ea305-bf02-47c5-9d1f-1a744ee8dbdf
tier: core
term.en: knee
term.vi: đầu gối
example.en: I bend my knees to jump high.
example.vi: Em co đầu gối để nhảy thật cao.
image.brief: Dùng lại hình `tray_knee`.
image.alt.en: A knee
image.alt.vi: Đầu gối

### toe
id: 9434a3c5-3217-4d8d-a560-1ceb4a08f54f
tier: extra
term.en: toe
term.vi: ngón chân
example.en: I wiggle my toes in the sand.
example.vi: Em ngọ nguậy ngón chân trong cát.
image.brief: Dùng lại hình `q5_toe` ở bài `nao-bo-va-giac-quan/day-than-kinh-truyen-tin`.
image.alt.en: A foot with toes
image.alt.vi: Một bàn chân có các ngón chân

### finger
id: cf85665e-36b2-44d3-a8c6-4b1701f123a4
tier: extra
term.en: finger
term.vi: ngón tay
example.en: I hold a pencil with my fingers.
example.vi: Em cầm bút chì bằng các ngón tay.
image.brief: Dùng lại hình `tray_finger`.
image.alt.en: A finger touching a table
image.alt.vi: Ngón tay chạm mặt bàn

## Thưởng

### fingers_card
id: e6859c67-4406-47c4-b786-0c7fa81178cd
set: body
rarity: common
name.en: Fingers
name.vi: Ngón tay
tag.en: Hold and pick up
tag.vi: Cầm và nhặt đồ vật
fact.en: Nobody else has fingerprints like yours.
fact.vi: Không ai có dấu vân tay giống hệt em.
image.brief: Dùng lại hình `tray_finger`.
image.alt.en: A finger touching a table
image.alt.vi: Ngón tay chạm mặt bàn
> [CẦN KIỂM] Dấu vân tay mỗi người là riêng, kể cả anh chị em sinh đôi cùng trứng.
> Bộ `set: body` đã có; thẻ Ngón tay chưa có.

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q6, w1, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** bộ phận cơ thể là hình vẽ gần thực tế, cùng nét, nền kem trơn với bộ giác quan và bộ khuôn người của *Não bộ và giác quan* (`w1_eye`, `w1_ear`, `q5_hand`, `q5_toe`, `tray_finger`, `q1`). Cả kệ Chơi là hình vẽ; mọi lựa chọn và thẻ quiz là hình vẽ. Ô Học được khác loại (ô Legs and feet là ảnh). Không vết xước, không băng, không vẽ nét mặt, không chữ, không mũi tên.
- **Hình vẽ mới (năm):** `tray_elbow` (cánh tay co ở khuỷu; món Chơi, q5, từ `elbow`, bài 5 w2), `tray_knee` (chân co ở đầu gối; món Chơi, q4, q5, từ `knee`, bài 3 w1), `explore_bend` (khuôn người nhìn nghiêng của `q1`, tư thế bước lên bậc, tô vàng nghệ khuỷu tay và đầu gối), `tray_glove` (găng tay len), `tray_sandals` (đôi dép quai hậu). Phiên chính chốt 17/11: designer vẽ găng tay và đôi dép (phương án thay ghi dưới hai món).
- **Hình dùng lại:** *Não bộ và giác quan* bài một: `explore_think` (ô Hands), `explore_move` (ô Legs and feet, ảnh), `tray_bike` (ô Working together), `q1_head` (q2), `w1_ear` (q1, q4), `w1_eye` (q3); bài hai: `q5_hand` (món Chơi, q1), `q5_toe` (món Chơi, q1, q3, q4, q5, từ `toe`), `tray_finger` (món Chơi, từ `finger`, thẻ thưởng), `q3_run` (món Chơi). *Hô hấp*: `tray_mouth` (q3), `explore_faster` (q6, ảnh). *Gọi tên và nhóm động vật*: `w1` hàng rào tre (hình câu w1, q1, q3, q4, q5), ghế đẩu (w1; gốc cũ `tray_stool` của bài năm đã bỏ, nay trỏ `q1_stool` của bài một chủ đề này, 29/11). *Khủng long*: `w3_cat` (w1), `w3_hen` (w2).
- **Khung:** hình vẽ của Discoverer (1024×768, nền kem) dùng ở thẻ ba lựa chọn 5:2, thẻ hai lựa chọn 17:10, thẻ từ 2:1: làm mục riêng đệm nền kem hai bên, không cắt mất bộ phận. Thẻ `order_sequence` và món Chơi vuông.
- **Màu:** Học: Hands `vang_hoe`, Elbows and knees `cham`, Legs and feet `gi_dong`, Working together `nau_dat`. Chơi (giỏ, SK-071): Để cầm nắm `vang_hoe`, Để co duỗi `cham`, Để đi lại `gi_dong` (khớp màu ô Học cùng ý).
- **Chơi từ SK-071 bước 2 (29/11, nháp AI):** ba giỏ, ảnh giỏ là ba ô Học: "For holding" `explore_think` (đôi tay ghép tranh), "For bending" `explore_bend` (hình vẽ bước lên bậc), "For walking" `explore_move` (đôi chân đá bóng). Thẻ: bàn tay, ngón tay; khuỷu tay, đầu gối; bàn chân (năm hình vẽ cùng nét). Bỏ thẻ găng tay, đôi dép (hình vẽ gốc, nếu đã vẽ thì để trong kho, không bài nào trỏ) và đôi chân đang chạy (giống ảnh giỏ đá bóng). Không cần ảnh mới. Mục chọn ảnh (designer): thêm `tray.tray_hold` (`same_as` `explore_think`), `tray.tray_bend` (`same_as` `explore.explore_bend`), `tray.tray_walk` (`same_as` `explore_move`), crop vuông; bỏ `tray.tray_glove`, `tray.tray_sandals`, `tray.tray_legs` nếu không còn chỗ trỏ. Ảnh giỏ phải thấy bộ phận đang làm việc (đôi tay cầm mảnh ghép, khuỷu tay và đầu gối gập, chân chạm bóng).
- **Số chỗ dùng mỗi ảnh (luật 7, sau SK-071; chốt sau `images check`):** `explore_think`, `explore_bend`, `explore_move` mỗi ảnh hai chỗ (ô Học, giỏ); `q3_run` không còn dùng ở bài này; `q5_hand` (thẻ, q1) hai; `tray_finger` (thẻ, từ `finger`, thẻ thưởng) ba; `tray_elbow` (thẻ, q5, từ `elbow`) ba; `tray_knee` (thẻ, q4, q5, từ `knee`) bốn và `q5_toe` (thẻ, q1, q3, q4, q5, từ `toe`) sáu có từ trước, không do giỏ (SK-077).

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (elbow, knee). Chơi `sort_into_groups` (SK-071 bước 2, từng giỏ một): ba giỏ (`tray_hold`, `tray_bend`, `tray_walk`, theo thứ tự mở), năm thẻ (hai, hai, một), không món bẫy. Khởi động `single_choice` (w1, hai lựa chọn), `true_false` (w2 Đúng). Quiz `single_choice` (q1, q3, q5; ba lựa chọn), `true_false` (q2 Đúng, q6 Sai), `order_sequence` (q4, ba thẻ). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`body_is_one_part`). Không có `labels` ở câu `true_false`.
- **Thứ tự đúng `order_sequence` q4:** `q4_elbow`, `q4_knee`, `q4_foot` (thẻ trong file: `q4_knee`, `q4_foot`, `q4_elbow`; vòng 2 SK-162 đổi từ `q4_ear`).
- **Vị trí đáp án:** app xáo lựa chọn (SK-047). Thứ tự trong file theo bảng ở `_topic.md`: w1 chỗ hai (trên hai), q1 chỗ ba, q3 chỗ một, q5 chỗ hai.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** giỏ "For holding" mở trước. Chạm Đầu gối → thẻ lắc, về kệ, đọc "Sit down. Where does your leg fold?". Chạm Bàn tay, Ngón tay → vào giỏ, giỏ đóng, giỏ "For bending" mở. Chạm Bàn chân → về kệ, đọc "What touches the floor when you step?". Chạm Khuỷu tay, Đầu gối → giỏ đóng, giỏ "For walking" mở. Chạm Bàn chân → vào giỏ → `messages.done` "Great! Each part has its own job.", mũi tên sang Quiz.
- **Khởi động:** w1 → `co-the-cua-em/con-nguoi-cung-la-dong-vat` (bài 1; cần chạy `ids` cho bài 1 trước, nếu không `validate` báo `md_ref_unknown` "chưa có id"), w2 → `goi-ten-va-nhom-dong-vat/chim-va-bo-sat` (đã có id).
- **Từ EN có thể ngoài Starters/Movers:** elbow, elbows, knee, knees, ankles, toe, toes, fingers, fingerprints, handlebars, pedals, bend, bends, wiggle, glove, sandals, puzzle piece, halfway, sink, beak, wings, stool. Nghe thử giọng EN "elbow", "knee", "ankles"; giọng VI "khuỷu tay", "tay lái".
