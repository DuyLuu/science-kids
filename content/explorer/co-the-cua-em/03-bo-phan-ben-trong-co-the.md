---
id: 6d5442da-139c-4f79-9610-3715e2d16e75
topic: co-the-cua-em
slug: bo-phan-ben-trong-co-the
order: 3
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Body parts on the inside
vi: Bộ phận bên trong cơ thể
> Giữ đúng tên ở `content/syllabus.json` (key `human-body-parts`, bài số ba).

## Mục tiêu
en: I can name some parts inside my body.
vi: Em gọi tên được vài bộ phận bên trong cơ thể.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Soi lại lô E2 Explorer, ticket SK-162, ngày 10/12/2026 (content-editor V2; bậc và điểm ở dòng K1–K16 dưới Ý chính). Ticket gốc SK-049, ngày 17/11/2026.
> Sườn: lesson 3 `body-parts-on-the-inside` (`docs/oak/human-body-parts.md`). Không dùng chữ "organs" · "cơ quan" ở bất cứ đâu; dạ dày "chứa và trộn đều" thay "nghiền nhỏ"; mẹo "nhìn vào bên trong" thành hình vẽ cơ thể như trong suốt. Thêm ô tổng "Inside you" (năm ô).
> Sửa `body_parts_only_outside` ở ý chính một, ô Inside you, phần Chơi (giỏ "Outside" và "Inside"; bộ phận bên trong bị từ chối ở giỏ "Outside", SK-071 bước 2) và câu q6 (gắn key).
> Mỗi bộ phận chỉ "tên và một việc". Phổi chỉ "giúp em thở". Bộ não chỉ "giúp em suy nghĩ" (ví dụ thêm "ghi nhớ"). Không dây thần kinh, không "não điều khiển", không đường đi của không khí, không ruột (ranh giới với *Não bộ và giác quan*, *Hô hấp*, *Tiêu hoá*).

## Ý chính
1.en: Some parts are hidden inside you.
1.vi: Có những bộ phận nằm khuất bên trong em.
2.en: Your heart pumps blood.
2.vi: Tim em bơm máu đi khắp cơ thể.
3.en: Each part does its own job.
3.vi: Mỗi bộ phận bên trong làm một việc riêng.
> SK-164 (11/12): ý 2 đổi từ "You can feel your heart beat." · "Em cảm thấy tim mình đập." sang "Your heart pumps blood." (chung `heart`, `pump`, `blood` với câu chính ô Heart: hết `no_shared_words`). Ý "cảm thấy tim đập" vẫn ở `fact` ô Heart ("Feel your heart beat with your hand.", K4) và câu q5. Ý chính không có `version`.
> Ghép ý chính: ý một ghép ô Inside you, ý hai ghép ô Heart, ý ba ghép ô Lungs.
> K8, K9 (nhận, SK-164): ý ba "Each part does its own job." là câu khái quát bốn ô, không ô nào đứng riêng cho nó nên không chung đủ hai từ với ô nào (`key_point_picture` còn một dòng); app lấy ảnh ô Lungs (ô còn lại) cho thẻ Tổng kết. Đã thử bốn cách: ghép ô Inside you (tranh ô với ý một), ghép một ô bộ phận (mất ý "mỗi bộ phận một việc"), nêu hai bộ phận (K9), thêm ô thứ sáu (đổi cấu trúc bài). Quyết định (c) K14 3 của SK-162 giữ nguyên.
> SK-162 (10/12): Ý chính đổi theo điều kiện (c) của phiên chính: ý 1 không tên, ý 2 một tên (tim; 6 từ, vòng 2 bỏ "in your chest" cho ≤ 8 từ và chung "heart" với ô Heart), ý 3 không tên, bỏ "inside" để khác ý 1 khi ghép ô (K8, K9; vòng 2, 11/12). Ý "ngực" nay chỉ ở hình ô Inside you và q5. Ý 1, 3 chung chữ "inside" với ô Inside you; ý 2 chung "heart" với ô Heart (K9). Ios-dev cập nhật `KeyPointPicturesTests` dòng `ct/03`.
> Từ cụ thể tới trừu tượng: điều cảm nhận được (tim đập, bụng sôi), chỗ của tim trong lồng ngực, rồi ý mỗi bộ phận có một việc riêng (nối ý chính hai của bài 2).
> K1–K16 (SK-162, 10/12): bậc **sửa tại chỗ theo (c)** (phiên chính nhận K14 = 3: heart, lungs, brain; stomach là chữ thường; `rubric_term_ceiling` còn cảnh báo, đã nhận). Trước: K4 trượt (ô Heart, Brain không có so sánh bé cảm được), K8 trượt (ý 2 bốn tên), K10 trượt (q4, q5 dựa `examples`), K5 chưa có câu trục; nay 0/16 (tự soát, chưa chạy máy). K1 ô Inside you mở bằng "Some body parts are inside you." (không từ mới). K3 mỗi bộ phận có hình riêng lúc nói tên: Heart `explore_heart` (mới), Lungs `explore_lungs`, Stomach `explore_food`, Brain `explore_head`. K4: Heart "Feel your heart beat with your hand."; Lungs "spongy, like a kitchen sponge"; Stomach "Food goes from your mouth to it."; Brain "Touch your head. Your brain is inside." (bé sờ được). K6: mỗi việc ≤ 8 từ (7, 6, 7, 6 từ). K14: bỏ "skull" (đã hết ở chữ bé nghe, kể cả q6 `feedback_true`); "blood" chỉ ở ô Heart và giải thích q3. K10: q4 nay dựa `fact` ô Stomach, q5 dựa `fact` ô Heart và hình ô Inside you. K16 đạt (không số).
> Bên trong ngực nói "lồng ngực"; "bụng" là phía ngoài, "dạ dày" là bộ phận bên trong; bộ não nằm "trong đầu" (bảng Tên gọi ở `_topic.md`).

## Khởi động

> w1 ôn bài 2 (bài trước): đầu gối giúp co chân. w2 ôn *Sinh vật sống ở đâu?* bài một (chủ đề cách xa): con người là vật sống, lớn lên. Câu mới, không chép câu cũ.

### w1
id: f444c0de-084e-4c84-a5dc-404f28bb19ba
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: co-the-cua-em/bo-phan-ben-ngoai-co-the
> ôn bài bo-phan-ben-ngoai-co-the, ô Elbows and knees
prompt.en: Which part helps you bend your leg?
prompt.vi: Bộ phận nào giúp em co chân?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think about sitting down on a chair.
hint.vi: Em nghĩ tới lúc ngồi xuống ghế nhé.
explanation_correct.en: Yes! Your knees bend when you jump, too.
explanation_correct.vi: Đúng rồi! Khi nhảy, đầu gối cũng gập lại.
explanation_wrong.en: The answer is the knee. It helps legs bend.
explanation_wrong.vi: Đáp án là đầu gối. Đầu gối giúp em co chân.

#### option w1_knee
correct: true
label.en: knee
label.vi: đầu gối
image.brief: Dùng lại hình `tray_knee` ở bài `co-the-cua-em/bo-phan-ben-ngoai-co-the`.
image.alt.en: A knee
image.alt.vi: Đầu gối

#### option w1_hand
correct: false
feedback.en: A hand holds things, like a spoon.
feedback.vi: Bàn tay cầm nắm đồ vật, như chiếc thìa.
label.en: hand
label.vi: bàn tay
image.brief: Dùng lại hình `q5_hand` ở bài `nao-bo-va-giac-quan/day-than-kinh-truyen-tin`.
image.alt.en: A hand
image.alt.vi: Một bàn tay

### w2
id: bb9cb40e-d98a-4088-bdd4-79cf0024ac08
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: sinh-vat-song-o-dau/vat-song-hay-khong-song
> ôn bài vat-song-hay-khong-song, ô People
prompt.en: People grow, like all living things.
prompt.vi: Con người lớn lên, giống như mọi vật sống.
image.brief: Dùng lại hình `explore_people` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): baby hand holding adult finger
image.alt.en: A baby's hand holding a finger
image.alt.vi: Bàn tay em bé nắm ngón tay người lớn
answer: true
hint.en: Think about when you were a baby.
hint.vi: Em nghĩ tới hồi em còn là em bé nhé.
explanation_correct.en: Yes! Babies grow into children, then grown-ups.
explanation_correct.vi: Đúng rồi! Em bé lớn lên thành bạn nhỏ, rồi thành người lớn.
explanation_wrong.en: This is true. People grow, like plants and animals.
explanation_wrong.vi: Câu này đúng. Con người lớn lên, như cây cối và con vật.
feedback_false.en: Your old clothes get too small for you.
feedback_false.vi: Quần áo cũ của em dần chật đi.
> Chỉ nói "con người lớn lên"; không nói dậy thì (để dành *Sự phát triển của con người*, Scientist). Hình bàn tay em bé cạnh ngón tay người lớn cho thấy to nhỏ khác nhau, không phải bằng chứng duy nhất.

## Học

> Câu hỏi trục: Which parts are inside your body? · Những bộ phận nào nằm bên trong cơ thể em?
> Năm ô: ô tổng "Inside you" (ý chính một, sửa `body_parts_only_outside`) rồi bốn bộ phận, mỗi ô một tên và một việc (ý chính hai, ba). Phiên chính chốt 17/11: bài này được năm ô.
> Ô Heart không nói "ngực" (để câu q5 là DOK 2); bé thấy chỗ của tim ở hình ô Inside you và hình ô Heart, và nghe "lồng ngực" ở ô Lungs.
> [Lịch sử, đã cũ một phần: `fact` ô Heart, Stomach, Brain đổi ở SK-162, 10/12; Quiz q4, q5 nay dựa `fact`, xem ghi chú từng câu] SK-070 lô 2 (26/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Hệ quả: "dạ dày nằm trong bụng" (ví dụ hai ô Stomach; câu q2, DOK 1) nay ở `fact` ô Stomach; "hộp sọ cứng che bộ não" (ví dụ hai ô Brain; gợi ý câu w1 bài 4) nay ở `fact` ô Brain; "bụng sôi" (ví dụ hai ô Inside you; gợi ý câu q6) nay ở `fact` ô Inside you. "Two lungs in your chest" (ví dụ một ô Lungs; câu q5, DOK 2) không chuyển: bé dựa vào hình ô Inside you (tim giữa hai lá phổi trong lồng ngực) và nhóm "In your chest" của kệ Chơi (nhóm này bỏ từ SK-071 bước 2; giỏ "Inside" dùng lại hình ô Inside you) (app không đọc câu ví dụ từ vựng, nên câu "Your lungs are inside your chest." không là căn cứ; tester lô 2 Nên sửa 1); `fact` ô Lungs không nói tim, không nói ngực, để câu q5 vẫn phải suy. "Food goes down from your mouth" (ví dụ một ô Stomach; câu q4, DOK 2) không chuyển: bé biết mình ăn bằng miệng, câu thành suy luận thật. "Feel it beat with your hand" (ô Heart; gợi ý w2 bài 6) không chuyển: việc bé tự làm được. Bảng hệ quả ở SK-070 mục "Content-editor lô 2".

### explore
id: 1e0919d4-5310-45a8-92d6-91dba5d14114
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_inside
label.en: Inside you
label.vi: Bên trong em
color: nau_dat
sentence.en: Some body parts are inside you.
sentence.vi: Có những bộ phận nằm bên trong cơ thể em.
fact.en: Tummy rumbles are food and air moving.
fact.vi: Tiếng bụng sôi là do thức ăn và hơi chuyển động.
> Đã kiểm SK-111 (KidsHealth, Harvard Health) Tiếng bụng sôi là tiếng thức ăn, nước và hơi được cơ đẩy đi trong dạ dày, ruột. Nguồn (đã mở 26/11): KidsHealth (Nemours), "What's Borborygmus?" (bản đăng lại ở Akron Children's), https://www.akronchildrens.org/kidshealth/en/kids/word-borborygmus.html ("when the muscles in your digestive system move food, liquid, and gas through your stomach and small intestine, it produces a rumbling sound."); Harvard Health Publishing, "Stomach growling and other digestive noise", https://www.harvardhealth.org/digestive-health/stomach-growling-and-other-digestive-noise ("they are thought to occur as gas moves around propelled by the muscular contractions of the intestinal walls.").
> Đổi 26/11 (chốt nguồn): bản trước "Tummy rumbles are air moving inside you." · "Tiếng bụng sôi là do hơi chuyển động bên trong." thiếu ý thức ăn, nước (KidsHealth). Không nói ruột trong chữ bé nghe.
> `fact` mang ý ví dụ hai ("hear your tummy rumble"): gợi ý câu q6 ("Think about your tummy when you are hungry.") cần (ngoại lệ một luật 4), thêm điều bất ngờ (vì sao bụng sôi). Không nói ruột (ranh giới *Tiêu hoá*), không nói bệnh. Câu q6 vẫn là DOK 2 (câu chính đã nói "inside you").
image.brief: [hình vẽ] Một bạn nhỏ đứng nhìn thẳng, khuôn cơ thể nhạt như trong suốt kiểu sách thiếu nhi (cùng nét sơ đồ thân người `blood` ở bài `ho-hap/tho-khi-chay-nhay`); thấy đúng chỗ: bộ não trong đầu, hai lá phổi và trái tim trong lồng ngực (tim ở giữa, hơi lệch trái, phía trước, giữa hai lá phổi), dạ dày trong bụng phía trên bên trái; không vẽ ruột, gan, xương, mạch máu; màu dịu, không máu; khuôn trơn như mặc áo và quần soóc nhạt; không vẽ nét mặt; không nhãn, mũi tên, chữ.
image.alt.en: A body drawing with parts inside
image.alt.vi: Hình vẽ cơ thể, thấy các bộ phận bên trong
examples.1.en: feel your heart beat
examples.1.vi: em cảm thấy tim đập
examples.2.en: hear your tummy rumble
examples.2.vi: em nghe thấy bụng sôi ùng ục
examples.3.en: they are hidden under your skin
examples.3.vi: chúng nằm khuất dưới da em
> Hình gốc của chủ đề (từ `inside` dùng lại). Bé chỉ hình, không có nhãn chữ trên hình (SK-049 quyết định 7).
> [CẦN KIỂM] Vị trí trong hình: tim ở giữa lồng ngực, hơi lệch trái, giữa hai lá phổi; dạ dày ở bụng phía trên bên trái. Tiếng bụng sôi đến từ dạ dày và ruột, rõ hơn khi đói (ví dụ hai chỉ nói "bụng sôi", không nói bệnh).

#### group explore_heart
label.en: Heart
label.vi: Trái tim
color: do_son
sentence.en: Your heart pumps blood around your body.
sentence.vi: Tim bơm máu đi khắp cơ thể em.
fact.en: Feel your heart beat with your hand.
fact.vi: Em dùng bàn tay sờ thử, em sẽ thấy tim đập.
> [Đã bỏ, SK-162: `fact` chuột và số nhịp tim không còn trong chữ bé nghe; dòng nguồn dưới chỉ để lưu] Tim chuột nhắt đập khoảng bốn trăm năm mươi tới sáu trăm lần một phút (Merck; một nguồn khác ghi bốn trăm tới tám trăm); tim người lúc nghỉ khoảng sáu mươi tới một trăm lần một phút (số của người lớn theo AHA; số riêng cho trẻ em đã bỏ vì không có nguồn dẫn trong dòng). Dù lấy số nào, tim chuột vẫn nhanh hơn tim người nhiều lần, nên câu "much faster" đứng được. Nguồn (đã mở 26/11): Merck Veterinary Manual, "Mice at a Glance", https://www.merckvetmanual.com/multimedia/table/mice-at-a-glance ("Heart rate: 450 to 600 beats per minute"); American Heart Association, "All About Heart Rate", https://www.heart.org/en/health-topics/high-blood-pressure/the-facts-about-high-blood-pressure/all-about-heart-rate-pulse ("A normal resting heart rate is between 60 and 100 beats per minute"). Ghép hai trang. Phụ, so sánh trực tiếp: PubMed Central PMC5801060, https://pmc.ncbi.nlm.nih.gov/articles/PMC5801060/ (chuột "400–800 beats per min", tim người "60–70 bpm at rest"). SK-111 giữ cờ: dòng số liệu (PM quyết định 7: dòng có con số giữ cờ); câu bé nghe ("much faster") nguồn đỡ. Sửa 01/12 (SK-111): số ghi chú cũ "năm trăm tới bảy trăm" (lệch Merck) đổi theo nguồn; số trẻ em cũ "bảy mươi tới một trăm hai mươi" bỏ (trang AHA chỉ nói người lớn). Chữ bé nghe không đổi.
> SK-162: `fact` mới "Feel your heart beat with your hand." là so sánh bé cảm được (K4, điều kiện 3 của (c)); không số, không "chest" (để q5 là DOK 2). Câu chính có "blood" (chỗ duy nhất của chữ này ở chữ Học). Không "tim đập nhanh khi chạy" (ranh giới *Hô hấp*). Không trùng `fact` thẻ tim (to cỡ nắm tay) và câu ví dụ từ `heart`.
image.brief: [hình vẽ] Hình giấy cắt style E, thân người không mặt, phổi nhạt, quả tim tô đỏ ở ngực hơi lệch trái của hình, có cung động mạch; cùng khuôn `explore_lungs` và `explore_food`; không máu chảy, không chữ, không nhãn, không mũi tên. Khoá `explore_heart` (designer, SK-162, 10/12; tệp `content/images/own/co-the-cua-em/body-heart.jpg`).
image.alt.en: A body drawing with the heart coloured red
image.alt.vi: Hình vẽ cơ thể, quả tim tô đỏ ở giữa ngực
> SK-162 (10/12): hình ô Heart đổi từ `blood` (đường máu) sang `explore_heart` mới, để bé thấy chính quả tim lúc nghe tên (điều kiện (c) mục 1). Từ vựng `heart` giữ hình quả tim riêng.
examples.1.en: it beats all day and night
examples.1.vi: tim đập suốt ngày đêm
examples.2.en: feel it beat with your hand
examples.2.vi: đặt bàn tay lên, em thấy tim đập
examples.3.en: blood goes to your arms and legs
examples.3.vi: máu chảy tới cánh tay và chân em
> Không nói "ngực" ở ô này (để câu q5 là DOK 2). Nói "máu" ở câu chính và ví dụ ba (máu tới cánh tay, chân, hợp với hình `blood`); không vết thương, không bệnh tim. Không "tim đập nhanh khi chạy" (ý của *Hô hấp* bài 3, để dành *Hệ tuần hoàn*; tester 17/11 mục N3).
> `alt.en` gốc mười từ (chép đúng `alt` gốc của *Hô hấp*); `alt` chỉ là nhãn VoiceOver, không phải câu app đọc. `alt.vi` gốc có chữ "tay chân" (cụm quen chỉ tay và chân), giữ như gốc.
> [CẦN KIỂM] Tim bơm máu đi khắp cơ thể, tới cả cánh tay và chân, đập suốt ngày đêm. Đường máu đỏ và xanh trong hình `blood` là quy ước vẽ; máu trong cơ thể không có màu xanh.

#### group explore_breathe
label.en: Lungs
label.vi: Phổi
color: cham
sentence.en: Your lungs help you breathe.
sentence.vi: Phổi giúp em thở.
fact.en: Your lungs are spongy, like a kitchen sponge.
fact.vi: Phổi của em xốp như miếng mút rửa bát.
> Đã kiểm SK-111 (Cleveland Clinic, NHLBI) Phổi là bộ phận xốp. Nguồn (đã mở 26/11): Cleveland Clinic, "Lungs", https://my.clevelandclinic.org/health/body/8960-lungs ("Your lungs are made up of spongy, pinkish-gray tissue (connective tissue)."); National Heart, Lung, and Blood Institute (NIH), trang về phổi, https://www.nhlbi.nih.gov/health/lungs ("Your lungs are the pair of spongy, pinkish-gray organs in your chest."). KidsHealth không có chữ này, Britannica chặn máy: không dùng.
> Đổi lần hai 26/11 (sau khi mở nguồn): bản "Your lungs are soft and spongy." · "Phổi của em mềm và xốp." bỏ, vì không trang nào mở được nói "soft". Câu mới chỉ dựa vào "spongy". So sánh với miếng mút rửa bát (đồ quen, cầm được) để bé hiểu "spongy"; nói rõ "kitchen sponge" để không lẫn với con bọt biển ở lô 1. Không nói màu (tránh trái màu hình). Câu mới không có chữ "chest", "heart" của câu q5 (DOK 2). EN bảy từ, chữ in mười hai; VI chín âm tiết, ước khoảng bốn giây.
> Đổi 26/11 (tester lô 2 Nên sửa 5): bản trước "Your two lungs are not the same size." · "Hai lá phổi của em không to bằng nhau." trái ảnh: hình dùng lại `explore_lungs` của *Hô hấp* bài 2 (`content/images/own/ho-hap/airway-lungs.jpg`, content-editor đã xem) vẽ hai lá phổi gần bằng nhau. Câu mới không nói điều ảnh phải thể hiện (độ mềm không nhìn thấy; chấm nhỏ trên hình phổi gợi mặt xốp, không trái). Không nói "chest", không nói tim, để câu q5 ("Where can you feel your heart beat?", DOK 2) vẫn phải suy từ hình. Không xương sườn, không hít vào thở ra (ranh giới *Hô hấp*). (Ghi chú đếm chữ của bản "soft and spongy" đã thay, xem dòng "Đổi lần hai" ở trên.)
image.brief: Dùng lại hình `explore_lungs` ở bài `ho-hap/duong-di-cua-khong-khi`.
image.alt.en: A body drawing with the lungs coloured
image.alt.vi: Hình vẽ cơ thể, tô màu hai lá phổi
examples.1.en: two lungs in your chest
examples.1.vi: hai lá phổi trong lồng ngực
examples.2.en: you breathe even when you sleep
examples.2.vi: cả lúc ngủ, em vẫn thở
examples.3.en: you breathe when you talk and sing
examples.3.vi: em thở cả khi nói và khi hát
> Chỉ "giúp em thở" (SK-049). Không hít vào thở ra, không đường đi của không khí, không xương sườn (để dành *Hô hấp*).

#### group explore_food
label.en: Stomach
label.vi: Dạ dày
color: vang_hoe
sentence.en: Your stomach holds and mixes your food.
sentence.vi: Dạ dày chứa thức ăn và trộn đều thức ăn.
fact.en: Food goes from your mouth to it.
fact.vi: Thức ăn đi từ miệng xuống dạ dày.
> SK-162 (10/12): `fact` cũ "It stretches in your tummy as you eat." · "Dạ dày căng ra trong bụng em khi em ăn." bỏ. `fact` mới mang điều q4 hỏi (thức ăn đi từ miệng tới dạ dày; kiến thức phổ thông, không số); "It" là dạ dày (tên ô và câu chính vừa đọc), bản VI gọi tên. Bảy từ EN. q2 ("inside your tummy") dựa hình ô Inside you và `fact` bụng sôi ở ô đó. Nguồn dưới là của `fact` cũ, giữ để lưu. Dạ dày giãn ra để chứa thức ăn (đã kiểm SK-111). Nguồn (đã mở 26/11): Cleveland Clinic, "Stomach", https://my.clevelandclinic.org/health/body/21758-stomach ("It has small ridges (rugae) that allow it to expand when you eat."); Australian Academy of Science, Curious, "What happens when you eat too much", https://curious.science.org.au/node/276 ("Your stomach can stretch to the volume of about 1 litre.").
> Không nói "nghiền nhỏ", không nói ruột.
image.brief: [hình vẽ] Cùng sơ đồ thân trên gốc của `explore_lungs` ở bài `ho-hap/duong-di-cua-khong-khi` (bạn nhỏ nhìn thẳng), bản tô màu dạ dày: thực quản và dạ dày tô nâu đất, mọi phần khác nhạt; không chữ, không mũi tên.
image.alt.en: A body drawing with the stomach coloured
image.alt.vi: Hình vẽ cơ thể, tô màu dạ dày
examples.1.en: food goes down from your mouth
examples.1.vi: thức ăn đi từ miệng xuống
examples.2.en: it is inside your tummy
examples.2.vi: dạ dày nằm trong bụng em
examples.3.en: it mixes rice, fish and vegetables
examples.3.vi: dạ dày trộn đều cơm, cá và rau
> Hình gốc của chủ đề (từ `stomach` dùng lại). Bản tô thêm của sơ đồ đường thở *Hô hấp* (cùng khuôn với ô Lungs).
> [CẦN KIỂM] Dạ dày co bóp trộn thức ăn với dịch vị; tiêu hoá còn ở ruột non (bài không nói dạ dày làm hết, không nói "nghiền nhỏ"); dạ dày nằm ở bụng phía trên bên trái.

#### group explore_brain
label.en: Brain
label.vi: Bộ não
color: gi_dong
sentence.en: Your brain helps you think.
sentence.vi: Bộ não giúp em suy nghĩ.
fact.en: Touch your head. Your brain is inside.
fact.vi: Em sờ đầu mình. Bộ não nằm ở bên trong.
> SK-162 (10/12): `fact` cũ "Your brain floats safely inside your hard skull." bỏ (thuật ngữ thứ tư "skull", không so sánh bé cảm được). `fact` mới là việc bé tự làm (sờ đầu), hợp hình đầu bạn nhỏ có bộ não bên trong; kiến thức phổ thông, không số. Nguồn dưới là của `fact` cũ, giữ để lưu. Bộ não nằm trong hộp sọ, được lớp dịch bao quanh (đã kiểm SK-111). Nguồn (đã mở 26/11): University of Houston, Department of Psychology, "The Floating Brain" (tờ cho trẻ, PDF), https://www.uh.edu/class/psychology/dcbn/_docs/children/thefloatingbrain.pdf ("That your brain is actually floating inside of your skull!!!" · "It floats in a fluid called CSF that helps protect the brain"); KidsHealth (Nemours), "Your Brain & Nervous System", https://kidshealth.org/en/kids/brain.html ("the brain by the bones of the skull" · "cushioned by … a special fluid called cerebrospinal fluid."). Phụ: University of Washington, Neuroscience for Kids, https://faculty.washington.edu/chudler/vent.html.
> Không chữ "dịch não tuỷ", không "não điều khiển", không dây thần kinh. Gợi ý w1 bài 4 ("A hard skull keeps this part safe.") nay không còn dựa `fact` ô này: báo content-editor bài `nam-giac-quan-cua-em` (ct/04) xem lại hint w1 (V2 đã kiểm ở bài 4, xem Thảo luận).
image.brief: Dùng lại hình `explore_head` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`.
image.alt.en: A head with the brain inside
image.alt.vi: Đầu một bạn nhỏ, bộ não nằm bên trong
examples.1.en: it is inside your head
examples.1.vi: bộ não nằm trong đầu em
examples.2.en: a hard skull keeps it safe
examples.2.vi: hộp sọ cứng che chở bộ não
examples.3.en: it helps you remember things
examples.3.vi: bộ não giúp em ghi nhớ
> Không "não điều khiển cơ thể", không dây thần kinh (để dành *Não bộ và giác quan*). "Hộp sọ" chỉ ở ví dụ này (từ SK-070 lô 2 ở `fact` ô này).

### new_words
id: 61e41edb-cade-4ee0-8600-b61122733fc0
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: heart, lungs, stomach

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): hai giỏ, "Outside" · "Bên ngoài" (tai, mũi, bàn tay) và "Inside" · "Bên trong" (bộ não, trái tim, dạ dày). Sáu thẻ, ba và ba. Thẻ sai không vào giỏ; xếp hết sáu thẻ là xong.
> **Lệch luật "mỗi nhóm `required` một giỏ" (PM chốt qua đêm, Duy xem lại):** ý chính một và misconception `body_parts_only_outside` nằm ở ranh giới trong hay ngoài, tức nhóm `limit` cũ "On the outside", nên nhóm đó **thành giỏ thật**; ba nhóm "In your head / In your chest / In your tummy" gộp thành giỏ "Inside". Mỗi chỗ vẫn có một thẻ bên trong (bộ não ở đầu, tim ở ngực, dạ dày ở bụng), và tai, mũi ở đầu như bộ não: bé phải nghĩ trong hay ngoài, không xếp theo chỗ. Mọi thẻ có giỏ, không có món bẫy.
> Ảnh giỏ "Outside" là con mắt (`w1_eye` của *Não bộ và giác quan* bài một): bộ phận bên ngoài, khác mọi thẻ, bài này chưa dùng. Ảnh giỏ "Inside" là hình bạn nhỏ như trong suốt của ô Inside you (`explore_inside`). Ngoại lệ chủ đề cơ thể người (TEMPLATE mục "Hình" luật 9): hình giỏ "Inside" vẽ cả cơ thể, có bộ não, tim, dạ dày nhỏ ở đúng chỗ; thẻ là từng bộ phận vẽ riêng, to. Chỗ bé cần nghĩ là tai, mũi (ở đầu, cạnh bộ não) và dạ dày (sau cái bụng nhìn thấy được).
> Thẻ phổi bỏ, để mỗi chỗ một thẻ bên trong và hai giỏ chia đều.
> Thứ tự giỏ: "Outside" trước (bộ phận em nhìn thấy trên người mình, dễ nhất); bộ não, tim, dạ dày bị từ chối ở giỏ này, nghe câu gợi ý (đúng chỗ sửa misconception). "Inside" là giỏ cuối.

### tray
id: 9bfc8972-683b-42cb-a190-ad1ae0fb896c
type: sort_into_groups
version: 1
prompt.en: Sort the body parts into baskets.
prompt.vi: Em xếp các bộ phận cơ thể vào giỏ nhé.
messages.start.en: Can you see this part on you?
messages.start.vi: Em có nhìn thấy bộ phận này trên người mình không?
messages.done.en: Great! Some parts are hidden inside you.
messages.done.vi: Tuyệt! Có những bộ phận nằm khuất bên trong em.
> `prompt` sáu từ, `start` bảy từ, `done` bảy từ EN. `done` nói lại ý chính một (giữ ý `balanced` cũ). Lời `has_limited` cũ bỏ (khay SK-072).

#### group tray_outside
label.en: Outside
label.vi: Bên ngoài
color: vang_hoe
image.brief: Dùng lại hình `w1_eye` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`.
image.alt.en: An eye
image.alt.vi: Một con mắt

#### group tray_inside
label.en: Inside
label.vi: Bên trong
color: nau_dat
image.brief: Dùng lại hình `explore_inside`.
image.alt.en: A body drawing with parts inside
image.alt.vi: Hình vẽ cơ thể, thấy các bộ phận bên trong
> Hai tên giỏ cùng dạng, một từ. Khoá `tray_outside` giữ từ nhóm cũ.

#### item tray_brain
label.en: Brain
label.vi: Bộ não
group: tray_inside
image.brief: Dùng lại hình `q2_brain` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`.
image.alt.en: A brain
image.alt.vi: Bộ não
feedback.en: Can you see it in a mirror?
feedback.vi: Em soi gương, có thấy nó không?

#### item tray_ear
label.en: Ear
label.vi: Tai
group: tray_outside
image.brief: Dùng lại hình `w1_ear` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`.
image.alt.en: An ear
image.alt.vi: Một cái tai
feedback.en: Touch it. Is it on your head?
feedback.vi: Em sờ thử. Nó nằm trên đầu em chứ?

#### item tray_heart
label.en: Heart
label.vi: Trái tim
group: tray_inside
image.brief: Dùng lại hình `heart` ở bài `ho-hap/tho-khi-chay-nhay`.
image.alt.en: A heart
image.alt.vi: Trái tim
feedback.en: Can you see it, or only feel it?
feedback.vi: Em nhìn thấy nó, hay chỉ cảm thấy nó đập?
> Key thẻ trùng key hình gốc của *Hô hấp*; `brief` ghi đủ "ở bài" để trỏ đúng hình gốc.

#### item tray_nose
label.en: Nose
label.vi: Mũi
group: tray_outside
image.brief: Dùng lại hình `tray_nose` ở bài `ho-hap/duong-di-cua-khong-khi`.
image.alt.en: A nose
image.alt.vi: Cái mũi
feedback.en: Look in a mirror. Can you see it?
feedback.vi: Em soi gương xem. Em thấy nó chứ?

#### item tray_stomach
label.en: Stomach
label.vi: Dạ dày
group: tray_inside
image.brief: Dùng lại hình `stomach` ở bài `ho-hap/duong-di-cua-khong-khi`.
image.alt.en: A stomach
image.alt.vi: Dạ dày
feedback.en: Look at your tummy. Can you see it?
feedback.vi: Em nhìn bụng mình. Em có thấy nó không?

#### item tray_hand
label.en: Hand
label.vi: Bàn tay
group: tray_outside
image.brief: Dùng lại hình `q5_hand` ở bài `nao-bo-va-giac-quan/day-than-kinh-truyen-tin`.
image.alt.en: A hand
image.alt.vi: Một bàn tay
feedback.en: Look down. Can you see it now?
feedback.vi: Em nhìn xuống. Em thấy nó ngay chứ?
> `feedback` sáu tới bảy từ EN, bảo bé thử nhìn, soi gương, sờ trên chính người mình, không chứa chữ của tên giỏ đúng ở EN lẫn VI ("outside", "inside"; "ngoài", "trong"). Ba thẻ giỏ cuối (bộ não, tim, dạ dày) là ba thẻ bé có thể chạm sai khi giỏ "Outside" mở: câu gợi ý hỏi bé có nhìn thấy nó không. Ba thẻ giỏ đầu không bao giờ sai ở chế độ từng giỏ một.
> Bỏ thẻ `tray_lungs` (dùng lại `tray_lungs` của *Hô hấp*; câu w1 bài bốn trỏ thẳng bài gốc *Hô hấp*, không trỏ bài này). Đã grep cả `content/`.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q2, q5; ba lựa chọn), `true_false` (q3 Sai, q6 Đúng), `order_sequence` (q4, ba thẻ).
> SK-193 (content-editor, nháp AI): q1 thôi chép câu ô Brain; q2 đổi sang chọn hình (câu cũ hỏi chỗ, trùng ý q5); q6 đổi sang câu Đúng (câu cũ có chữ "All").
> Hình câu `single_choice` và `order_sequence` là hàng rào tre trung tính. Mọi lựa chọn và thẻ của một câu là hình vẽ cùng nét. Thứ tự `#### option` theo bảng Vị trí đáp án ở `_topic.md`.

### q1
id: aec8f3c2-5dc1-45f7-b4a8-b1bd10c1ed69
format: single_choice
version: 2
dok: 1
> dựa trên ô Brain
prompt.en: You remember a song. Which part helps?
prompt.vi: Em nhớ một bài hát. Bộ phận nào giúp?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think where your ideas happen.
hint.vi: Em nghĩ xem em suy nghĩ bằng gì nhé.
explanation_correct.en: Yes! Your brain thinks and remembers.
explanation_correct.vi: Đúng rồi! Bộ não suy nghĩ và ghi nhớ.
explanation_wrong.en: The answer is the brain. It remembers things.
explanation_wrong.vi: Đáp án là bộ não. Bộ não giúp ghi nhớ.
> DOK 1: áp câu chính ô Brain vào việc nhớ bài hát.

#### option q1_brain
correct: true
label.en: brain
label.vi: bộ não
image.brief: Dùng lại hình `q2_brain` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`.
image.alt.en: A brain
image.alt.vi: Bộ não

#### option q1_hand
correct: false
feedback.en: Your hand holds and touches things.
feedback.vi: Bàn tay cầm và sờ đồ vật.
label.en: hand
label.vi: bàn tay
image.brief: Dùng lại hình `q1_hand` ở bài `co-the-cua-em/bo-phan-ben-ngoai-co-the`. Từ khoá tìm ảnh (EN): hand drawing
image.alt.en: A hand
image.alt.vi: Một bàn tay

#### option q1_lungs
correct: false
feedback.en: Your lungs help you breathe.
feedback.vi: Phổi giúp em thở.
label.en: lungs
label.vi: phổi
image.brief: Dùng lại hình `tray_lungs` ở bài `ho-hap/duong-di-cua-khong-khi`.
image.alt.en: Two lungs
image.alt.vi: Hai lá phổi

### q2
id: 1095d644-5ff9-4fbe-ab07-fa0e751d028c
format: single_choice
version: 2
dok: 1
> dựa trên ô Lungs (`fact` "Your lungs are spongy, like a kitchen sponge.")
prompt.en: Which part is spongy, like a sponge?
prompt.vi: Bộ phận nào xốp như miếng mút?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: It sits inside your chest.
hint.vi: Bộ phận này nằm trong lồng ngực.
explanation_correct.en: Yes! Your lungs are soft sponges inside.
explanation_correct.vi: Đúng rồi! Phổi xốp như miếng mút.
explanation_wrong.en: The answer is the lungs. They are spongy.
explanation_wrong.vi: Đáp án là phổi. Phổi xốp.
> DOK 1: nhớ lại `fact` ô Lungs.

#### option q2_brain
correct: false
feedback.en: Your brain helps you think.
feedback.vi: Bộ não giúp em suy nghĩ.
label.en: brain
label.vi: bộ não
image.brief: Dùng lại hình `q1_brain` (cùng bài). Từ khoá tìm ảnh (EN): brain drawing
image.alt.en: A brain
image.alt.vi: Bộ não

#### option q2_lungs
correct: true
label.en: lungs
label.vi: phổi
image.brief: Dùng lại hình `q1_lungs` (cùng bài). Từ khoá tìm ảnh (EN): lungs drawing
image.alt.en: Two lungs
image.alt.vi: Hai lá phổi

#### option q2_nose
correct: false
feedback.en: Your nose helps you smell things.
feedback.vi: Mũi giúp em ngửi mùi.
label.en: nose
label.vi: mũi
image.brief: Dùng lại hình `q1_nose` ở bài `co-the-cua-em/nam-giac-quan-cua-em`. Từ khoá tìm ảnh (EN): nose side view drawing
image.alt.en: A nose
image.alt.vi: Cái mũi

### q3
id: 3d5548e2-2e9a-4b3e-9eb7-4beced466806
format: true_false
version: 1
dok: 1
> dựa trên ô Lungs, ô Heart
prompt.en: You breathe with your heart.
prompt.vi: Em thở bằng trái tim.
image.brief: Dùng lại hình `heart` ở bài `ho-hap/tho-khi-chay-nhay`.
image.alt.en: A heart
image.alt.vi: Trái tim
answer: false
hint.en: Think about blowing up a balloon.
hint.vi: Em nghĩ tới lúc thổi bóng bay nhé.
explanation_correct.en: You breathe with your lungs. Your heart pumps blood.
explanation_correct.vi: Em thở bằng phổi. Tim bơm máu.
explanation_wrong.en: This is false. Your lungs help you breathe.
explanation_wrong.vi: Câu này sai. Phổi giúp em thở.
feedback_true.en: Your heart pumps blood around your body.
feedback_true.vi: Tim bơm máu đi khắp cơ thể em.
> SK-081 (29/11 tối, nháp AI): đổi `single_choice` (tim, phổi, não) → `true_false`, cùng ý, cùng vai (Hiểu, DOK 1: nhớ lại câu chính ô Lungs), để dãy sáu format khác bài 2 (trước cả hai bài là SC · TF · SC · OS · SC · TF). Câu khẳng định, đáp án Sai (q2 Đúng, q6 Sai). Hình tim vẽ riêng; `feedback_true` giữ chữ `feedback` cũ của lựa chọn tim. Bỏ ba lựa chọn (ảnh "Dùng lại hình", không bài nào trỏ khoá của câu này). Đáp án Sai: giải thích khi đúng không mở đầu bằng "Yes!". Chữ mới **cần clip**: `prompt`, `explanation_correct`, `explanation_wrong` (EN, VI).

### q4
id: 559b2577-ff0b-4ae3-a1cc-e9863468d1fa
format: order_sequence
version: 1
dok: 2
> dựa trên ô Stomach (câu chính và `fact` "Food goes from your mouth to it.")
prompt.en: Order how food goes into you.
prompt.vi: Xếp thứ tự thức ăn đi vào cơ thể em.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
answer: q4_banana, q4_mouth, q4_stomach
hint.en: Think about eating a banana.
hint.vi: Em nghĩ tới lúc em ăn chuối nhé.
explanation_correct.en: Yes! Then your stomach mixes the food.
explanation_correct.vi: Đúng rồi! Rồi dạ dày trộn đều thức ăn.
explanation_wrong.en: Food enters your mouth, then your stomach.
explanation_wrong.vi: Thức ăn vào miệng, rồi tới dạ dày.
> DOK 2: bé áp ví dụ ô Stomach ("food goes down from your mouth"; từ SK-070 lô 2 không còn được đọc, bé suy từ việc mình ăn bằng miệng và câu chính "Your stomach holds and mixes your food.") vào một món ăn cụ thể và xếp ba bước. Đúng một thứ tự (thức ăn, rồi miệng, rồi dạ dày); không có bước sau dạ dày (ruột để dành *Tiêu hoá*). Gợi ý chỉ nhắc một đầu dải. Thẻ trong file không theo thứ tự đúng.
> Ba thẻ cùng là hình vẽ (quả chuối lấy hình vẽ của Discoverer, không lấy ảnh nải chuối).

#### item q4_stomach
label.en: stomach
label.vi: dạ dày
image.brief: Dùng lại hình `stomach` ở bài `ho-hap/duong-di-cua-khong-khi`.
image.alt.en: A stomach
image.alt.vi: Dạ dày

#### item q4_banana
label.en: banana
label.vi: quả chuối
image.brief: Dùng lại hình `q5_banana` ở bài `nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao`. Từ khoá tìm ảnh (EN): single ripe banana plain background
image.alt.en: A ripe banana
image.alt.vi: Quả chuối chín

#### item q4_mouth
label.en: mouth
label.vi: miệng
image.brief: Dùng lại hình `q3_mouth` ở bài `co-the-cua-em/bo-phan-ben-ngoai-co-the`.
image.alt.en: A mouth
image.alt.vi: Cái miệng

### q5
id: 4816380b-6b2b-44f1-932b-9d74e2ce5a02
format: single_choice
version: 1
dok: 2
> dựa trên ô Heart (`fact` sờ tim đập), ô Inside you (hình tim giữa lồng ngực)
prompt.en: Where can you feel your heart beat?
prompt.vi: Em cảm thấy tim đập ở chỗ nào?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think where the drawing shows your heart.
hint.vi: Em nghĩ xem hình vẽ cho thấy tim ở chỗ nào nhé.
explanation_correct.en: Yes! Your heart sits between your lungs.
explanation_correct.vi: Đúng rồi! Tim nằm giữa hai lá phổi.
explanation_wrong.en: The answer is the chest. Your heart is there.
explanation_wrong.vi: Đáp án là ngực. Tim nằm trong lồng ngực.
> DOK 2: ô Heart không nói "ngực"; bé suy ra từ hình ô Inside you (tim giữa hai lá phổi), ví dụ ô Lungs ("two lungs in your chest"; từ SK-070 lô 2 không còn được đọc; app không đọc câu ví dụ từ vựng, bé dựa vào hình và nhóm Chơi) và nhóm "In your chest" của kệ Chơi (từ SK-071 bước 2 không còn nhóm này: giỏ "Inside" dùng lại hình ô Inside you, bé thấy tim giữa hai lá phổi thêm một lần; câu vẫn là DOK 2 vì không chỗ nào nói chữ "ngực" với tim). Gợi ý trỏ tới hình vẽ ô Inside you (bằng chứng), không chứa chữ "ngực" và không trỏ tới ví dụ "two lungs in your chest" (tester 17/11 mục N4).
> Ba lựa chọn là cùng khuôn người nhìn nghiêng, tô ba vùng khác nhau (đầu, bụng, ngực): khác nhau rõ bằng mắt. `alt` của đáp án không có chữ "heart".
> [CẦN KIỂM] Tim nằm trong lồng ngực, ở giữa hơi lệch trái, giữa hai lá phổi; đặt bàn tay lên ngực thì cảm thấy tim đập.

#### option q5_head
correct: false
feedback.en: Your brain is inside your head.
feedback.vi: Bộ não nằm trong đầu em.
label.en: head
label.vi: đầu
image.brief: Dùng lại hình `q1_head` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`.
image.alt.en: A child, the head shaded yellow
image.alt.vi: Bạn nhỏ, phần đầu tô màu vàng

#### option q5_tummy
correct: false
feedback.en: Your stomach is inside your tummy.
feedback.vi: Dạ dày nằm trong bụng em.
label.en: tummy
label.vi: bụng
image.brief: Dùng lại hình `q1_tummy` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`.
image.alt.en: A child, the tummy shaded yellow
image.alt.vi: Bạn nhỏ, phần bụng tô màu vàng

#### option q5_chest
correct: true
label.en: chest
label.vi: ngực
image.brief: Dùng lại hình `q1_chest` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`.
image.alt.en: A child, the chest shaded yellow
image.alt.vi: Bạn nhỏ, phần ngực tô màu vàng

### q6
id: 3aded637-59da-402f-9490-8d56987a35eb
format: true_false
version: 2
dok: 2
misconception: body_parts_only_outside
> dựa trên ô Inside you
prompt.en: Some parts of you hide under skin.
prompt.vi: Có bộ phận của em nằm khuất dưới da.
image.brief: Dùng lại hình `q1` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`.
image.alt.en: A child seen from the side
image.alt.vi: Một bạn nhỏ nhìn nghiêng
answer: true
hint.en: Think about your tummy when you are hungry.
hint.vi: Em nghĩ tới cái bụng lúc em đói nhé.
explanation_correct.en: Yes! Your heart and lungs are hidden.
explanation_correct.vi: Đúng rồi! Tim và phổi nằm khuất bên trong.
explanation_wrong.en: This is true. You cannot see them.
explanation_wrong.vi: Câu này đúng. Em không nhìn thấy chúng.
feedback_false.en: Your brain is hidden inside your head.
feedback_false.vi: Bộ não nằm khuất bên trong đầu em.
> Câu misconception (`body_parts_only_outside`), bằng hình, DOK 2: bé còn nghĩ "bộ phận nào cũng nhìn thấy được" sẽ chạm ngón cái xuống. Câu chỉ kiểm một việc: có bộ phận nằm bên trong không. Gợi ý trỏ tới bằng chứng cảm nhận được (bụng sôi khi đói), không trỏ tới ô Inside you.
> Hình là khuôn người nhìn nghiêng không tô, không thấy bộ phận bên trong: không đẩy bé về phía nào.

## Từ vựng

### heart
id: e21e0f71-d70f-4442-afae-241d65f433a9
tier: core
term.en: heart
term.vi: trái tim
example.en: Your heart beats all day and night.
example.vi: Tim em đập suốt ngày đêm.
image.brief: Dùng lại hình `heart` ở bài `ho-hap/tho-khi-chay-nhay`.
image.alt.en: A heart
image.alt.vi: Trái tim

### lungs
id: 7b2c490e-dbd7-4a96-a6dc-58d86eabe3da
tier: core
term.en: lungs
term.vi: phổi
example.en: Your lungs are inside your chest.
example.vi: Phổi nằm trong lồng ngực em.
image.brief: Dùng lại hình `explore_lungs` ở bài `ho-hap/duong-di-cua-khong-khi`.
image.alt.en: A body drawing with the lungs coloured
image.alt.vi: Hình vẽ cơ thể, tô màu hai lá phổi

### stomach
id: 839193fd-64d9-4abf-ae7a-442fa5244406
tier: core
term.en: stomach
term.vi: dạ dày
example.en: My stomach is full after lunch.
example.vi: Ăn trưa xong, dạ dày em đầy thức ăn.
image.brief: Dùng lại hình `explore_food`.
image.alt.en: A body drawing with the stomach coloured
image.alt.vi: Hình vẽ cơ thể, tô màu dạ dày

### brain
id: 1a1c4cba-ae8a-4f43-99e6-589a9777aba6
tier: extra
term.en: brain
term.vi: bộ não
example.en: My brain helps me learn new words.
example.vi: Bộ não giúp em học từ mới.
image.brief: Dùng lại hình `q2_brain` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`.
image.alt.en: A brain
image.alt.vi: Bộ não

### inside
id: 7cebd1e5-3f46-4e2b-97d0-fbab661116da
tier: extra
term.en: inside
term.vi: bên trong
example.en: Your heart is inside your body.
example.vi: Tim nằm bên trong cơ thể em.
image.brief: Dùng lại hình `explore_inside`.
image.alt.en: A body drawing with parts inside
image.alt.vi: Hình vẽ cơ thể, thấy các bộ phận bên trong

## Thưởng

### heart_card
id: 59e06d6f-e3e1-434b-9d8a-23d6ef6018c7
set: body
rarity: rare
name.en: Heart
name.vi: Trái tim
tag.en: Pumps blood all day
tag.vi: Bơm máu suốt ngày đêm
fact.en: Make a fist. Your heart is that big.
fact.vi: Em nắm bàn tay lại. Tim em to cỡ chừng ấy.
image.brief: Dùng lại hình `heart` ở bài `ho-hap/tho-khi-chay-nhay`.
image.alt.en: A heart
image.alt.vi: Trái tim
> [CẦN KIỂM] Tim của mỗi người to cỡ nắm tay của chính người đó.
> Bộ `set: body` đã có; thẻ Trái tim chưa có. Hiếm (`rare`) theo bảng Thẻ thưởng ở `_topic.md`.

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q1, q2, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** toàn hình vẽ gần thực tế, kiểu sách thiếu nhi, màu dịu, cùng nét, nền kem với bộ cơ quan của *Hô hấp* (`tray_heart`, `tray_lungs`, `tray_stomach`, sơ đồ thân trên `explore_lungs`, sơ đồ máu `blood`) và bộ khuôn người, bộ giác quan của *Não bộ và giác quan*. Riêng ảnh câu w2 (bàn tay em bé) và hàng rào tre là ảnh chụp. Không ảnh nội tạng thật, không ảnh mổ, không X-quang, không máu chảy, không nhãn số, không chữ, không mũi tên (SK-049 quyết định 5). Tim là hình tim thật, không phải biểu tượng trái tim.
- **Hình vẽ mới (hai):** `explore_inside` (bạn nhỏ nhìn thẳng, cơ thể như trong suốt, thấy bộ não, hai lá phổi, trái tim, dạ dày đúng chỗ; khuôn trơn như mặc áo và quần soóc nhạt; dùng ở ô Học và thẻ từ 2:1), `explore_food` (bản tô dạ dày của sơ đồ thân trên gốc `explore_lungs` ở *Hô hấp*; dùng ở ô Học và thẻ từ 2:1). Cả hai là hình gốc của chủ đề.
- **Hình dùng lại:** *Hô hấp*: (SK-162: ô Heart nay dùng hình mới `explore_heart`, không còn `blood`), `explore_lungs` (ô Lungs, từ `lungs`), `tray_heart` (món Chơi, q3, từ `heart`, thẻ thưởng), `tray_lungs` (món Chơi, q1, q3), `tray_stomach` (món Chơi, q1, q2, q4), `tray_nose` (món Chơi), `tray_mouth` (q4). *Não bộ và giác quan*: `explore_head` (ô Brain), `q2_brain` (món Chơi, q1, q3, từ `brain`), `w1_ear` (món Chơi), `q5_hand` (món Chơi, w1), `q1_head`, `q1_tummy`, `q1_chest` (q5), `q1` (q6), `q5_banana` (q4). Bài 2 chủ đề này: `tray_knee` (w1). *Gọi tên và nhóm động vật*: `w1` hàng rào tre (hình câu w1, q1, q3, q4, q5), `explore_people` (w2).
- **Khung:** hình vẽ của Discoverer (1024×768, nền kem) dùng ở thẻ ba lựa chọn 5:2, thẻ hai lựa chọn 17:10 (w1), thẻ từ 2:1: làm mục riêng đệm nền kem hai bên, không cắt mất bộ phận. Thẻ `order_sequence` và món Chơi vuông. Hình câu `true_false` (q2 dạ dày, q6 khuôn người) khung 4:3.
- **Nếu lệch khung ô Học:** năm ô trộn ba hình dùng lại (thân người có tim và đường máu, sơ đồ thân trên tô phổi, đầu có bộ não nhìn nghiêng) với hai hình vẽ mới. Nếu designer thấy lệch, phương án thay là một bộ năm hình cùng khuôn `explore_inside` (bản gốc và bốn bản tô tim, phổi, dạ dày, não), thêm ba hình vẽ mới; báo phiên chính trước khi đổi.
- **Màu:** Học: Inside you `nau_dat`, Heart `do_son`, Lungs `cham`, Stomach `vang_hoe`, Brain `gi_dong`. Chơi (giỏ, SK-071): Bên ngoài `vang_hoe`, Bên trong `nau_dat` (như ô Inside you).
- **Chơi từ SK-071 bước 2 (29/11, nháp AI):** hai giỏ. Giỏ "Outside" là hình vẽ con mắt `w1_eye` (*Não bộ và giác quan* bài một); thẻ tai, mũi, bàn tay. Giỏ "Inside" là hình vẽ `explore_inside` (ô Inside you); thẻ bộ não, trái tim, dạ dày. Thẻ phổi bỏ. Cả hai ảnh giỏ và sáu thẻ là hình vẽ cùng nét. Không cần ảnh mới. Mục chọn ảnh (designer): thêm `tray.tray_outside` (`same_as` `w1_eye` của `nao-bo-va-giac-quan/nao-dieu-khien-co-the`), `tray.tray_inside` (`same_as` `explore.explore_inside`), crop vuông đệm nền kem, thấy cả thân bạn nhỏ; bỏ `tray.tray_lungs` nếu không còn chỗ trỏ.
- **Số chỗ dùng mỗi ảnh (luật 7, sau SK-071; chốt sau `images check`):** `explore_inside` (ô, giỏ, từ `inside`) ba; `w1_eye` (giỏ) một; `tray_lungs` (q1, q3) hai (trước ba); `w1_ear`, `tray_nose` (thẻ) một mỗi ảnh; `q5_hand` (thẻ, w1) hai. Có từ trước, không do giỏ (SK-077): `q2_brain` (thẻ, q1, q3, từ `brain`) bốn; `tray_heart` (thẻ, q3, từ `heart`, thẻ thưởng) bốn; `tray_stomach` (thẻ, q1, q2, q4) bốn.

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` năm nhóm + `word_list` (heart, lungs, stomach). Chơi `sort_into_groups` (SK-071 bước 2, từng giỏ một): hai giỏ (`tray_outside`, `tray_inside`, theo thứ tự mở), sáu thẻ (ba, ba), không món bẫy. Khởi động `single_choice` (w1, hai lựa chọn), `true_false` (w2 Đúng). Quiz `single_choice` (q1, q3, q5; ba lựa chọn), `true_false` (q2 Đúng, q6 Sai), `order_sequence` (q4, ba thẻ). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`body_parts_only_outside`). Không có `labels` ở câu `true_false`.
- **Thứ tự đúng `order_sequence` q4:** `q4_banana`, `q4_mouth`, `q4_stomach` (thẻ trong file: `q4_stomach`, `q4_banana`, `q4_mouth`).
- **Vị trí đáp án:** app xáo lựa chọn (SK-047). Thứ tự trong file theo bảng ở `_topic.md`: w1 chỗ một (trên hai), q1 chỗ một, q3 chỗ hai, q5 chỗ ba.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** giỏ "Outside" mở trước. Chạm Bộ não → thẻ lắc, về kệ, đọc "Can you see it in a mirror?". Chạm Tai, Mũi, Bàn tay → vào giỏ, giỏ đóng, giỏ "Inside" mở. Chạm Bộ não, Trái tim, Dạ dày → `messages.done` "Great! Some parts are hidden inside you.", mũi tên sang Quiz.
- **Khởi động:** w1 → `co-the-cua-em/bo-phan-ben-ngoai-co-the` (bài 2; cần chạy `ids` cho bài 2 trước, nếu không `validate` báo `md_ref_unknown` "chưa có id"), w2 → `sinh-vat-song-o-dau/vat-song-hay-khong-song` (đã có id).
- **Năm ô Học** (phiên chính chốt 17/11); `est_minutes` vẫn 6 (Còn mở 3 ở `_topic.md`).
- **Từ EN có thể ngoài Starters/Movers:** heart, lungs, stomach, brain, blood, pumps, breathe, rumble, hidden, mixes, swallow, chest, tummy, jigsaw puzzle, balloon, fist, grown-ups. Nghe thử giọng EN "lungs", "stomach", "rumble"; giọng VI "lồng ngực", "ùng ục", "dạ dày".
