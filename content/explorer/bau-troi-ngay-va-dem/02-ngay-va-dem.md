---
id: facbbd7f-1b96-4bbd-9e38-7a5e483499ce
topic: bau-troi-ngay-va-dem
slug: ngay-va-dem
order: 2
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Day and night
vi: Ngày và đêm
> Giữ đúng tên bài 2 ở `content/syllabus.json` và bảng Phần B của SK-061. `id` để trống.

## Mục tiêu
en: I can tell day and night apart.
vi: Em phân biệt được ban ngày và ban đêm.
> Trạng thái: nháp do AI soạn, chưa duyệt. Lô SK-163 (11/12/2026): soi theo rubric K1–K16 ngưỡng Explorer, sửa chữ vòng 1. Ticket gốc SK-061.
> Ý của SK-061: ban ngày trời sáng, có Mặt Trời; ban đêm trời tối, có trăng, sao; ban ngày đi học, chơi; ban đêm ngủ; có con vật thức ban đêm (cú, dơi, đom đóm). Không dạy vì sao có ngày và đêm (Discoverer #7 bài 1–3).

## Ý chính
1.en: By day, the sky is bright.
1.vi: Ban ngày, bầu trời sáng.
2.en: At night, the sky is dark.
2.vi: Ban đêm, bầu trời tối.
3.en: Some animals wake up at night.
3.vi: Có con vật thức dậy vào ban đêm.
> Từ cụ thể tới trừu tượng: bầu trời ban ngày, bầu trời ban đêm (hai cảnh đối nhau), rồi một điều bé ít để ý (con vật thức đêm).
> K1–K16 (SK-163, 11/12): K1 Đ (ô đầu `explore_day`, ngôi nhà ban ngày); K3 Đ (`awake` đứng sau câu tả "wake up"); K4 không áp; K5 Đ (mạch ngày, đêm, con vật thức đêm, giờ ngủ); K8, K9 Đ; K10 Đ (q4 nay có "walk and play outside" ở `fact` ô Day; q5 dấu hiệu trăng sao thấy rõ trong hình ô Night); K11 Đ (0 phủ định; q4 hai hình tối: ghi việc designer); K12 Đ (q6 hint bỏ `dusk`); K13 Đ, q6 `> K13 miễn`; K14 máy 2 (bedtime, awake), `dusk` bỏ khỏi chữ bé nghe; K15 Đ; K16 Đ.
> Ghép với ô Học (`KeyPointPictures.match`): ý 1 → Day (day, sky, bright), ý 2 → Night (night, sky, dark), ý 3 → Night animals (animal, wak, night). Ô Bedtime không ghép.

## Khởi động

> Hai câu: w1 ôn bài trước (mèo sưởi nắng, mốc "hôm trước"); w2 ôn *Chuỗi thức ăn* bài 1 (cú bắt chuột, mốc "rất xa"), làm nền cho ô Night animals.

### w1
id: 8c4d99e2-93c3-47bc-8703-358bb3e2b71e
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: bau-troi-ngay-va-dem/mat-troi-cho-anh-sang-va-hoi-am
> ôn bài bau-troi-ngay-va-dem/mat-troi-cho-anh-sang-va-hoi-am, ô Warm sunshine (thẻ mèo sưởi nắng)
prompt.en: Cats lie in the sun to keep warm.
prompt.vi: Mèo nằm phơi nắng cho ấm.
image.brief: Dùng lại hình `tray_cat` ở bài `bau-troi-ngay-va-dem/mat-troi-cho-anh-sang-va-hoi-am`. Từ khoá tìm ảnh (EN): cat sunbathing
image.alt.en: A cat stretched out in bright light
image.alt.vi: Con mèo nằm duỗi trong vệt sáng
answer: true
hint.en: Look at where the cat is lying.
hint.vi: Em nhìn xem con mèo nằm ở đâu nhé.
explanation_correct.en: Yes! Sunshine warms the cat's fur.
explanation_correct.vi: Đúng rồi! Nắng sưởi ấm bộ lông của mèo.
explanation_wrong.en: This is true. Sunshine keeps cats warm.
explanation_wrong.vi: Câu này đúng. Nắng giữ ấm cho mèo.
feedback_false.en: This cat is lying in bright sunshine.
feedback_false.vi: Con mèo này đang nằm giữa nắng.
> Ôn ý chính hai bài 1 bằng món kệ Chơi (nhóm Sưởi ấm; từ SK-071 là thẻ của giỏ "Warms animals").

### w2
id: 18fa363b-ca40-44a7-ada3-8e3ff6e1e3d1
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: chuoi-thuc-an/con-vat-kiem-an-the-nao
> ôn bài chuoi-thuc-an/con-vat-kiem-an-the-nao, ô Hunt ("An owl hunts. It listens for mice.")
prompt.en: Which animal hunts mice?
prompt.vi: Con nào bắt chuột?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of who listens in the dark.
hint.vi: Em nghĩ tới con vật nghe ngóng trong đêm nhé.
explanation_correct.en: Yes! An owl hunts mice at night.
explanation_correct.vi: Đúng rồi! Cú bắt chuột vào ban đêm.
explanation_wrong.en: The answer is the owl. It hunts mice.
explanation_wrong.vi: Đáp án là con cú. Cú bắt chuột.
> Ôn ô Hunt của *Chuỗi thức ăn* bài 1 ("An owl hunts. It listens for mice."). Câu mới, khác các câu về cú đã có ở chủ đề đó. `alt` đáp án ("An owl on a branch") không có chữ của câu hỏi.

#### option w2_owl
correct: true
label.en: owl
label.vi: con cú
image.brief: Dùng lại hình `explore_owl`. Từ khoá tìm ảnh (EN): great horned owl perched
image.alt.en: An owl on a branch
image.alt.vi: Con cú đậu trên cành

#### option w2_rabbit
correct: false
feedback.en: A rabbit nibbles grass and leaves.
feedback.vi: Con thỏ gặm cỏ và lá cây.
label.en: rabbit
label.vi: con thỏ
image.brief: Dùng lại hình `explore_fur` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): white rabbit sitting grass
image.alt.en: A white rabbit on the grass
image.alt.vi: Con thỏ trắng trên cỏ

## Học

> Câu hỏi trục: What is the sky like by day and at night? · Bầu trời ban ngày và ban đêm trông thế nào?
> Bốn ô. Hai ô đầu là **hình vẽ giấy cắt** cùng một ngôi nhà, cùng khung cảnh, ban ngày và ban đêm (SK-061 khuyến nghị designer 2: ảnh chụp khó cùng khung qua nhiều giờ). Hai ô sau là ảnh chụp.
> SK-070 lô 4 (27/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Câu q2 ("In the day, we see the Sun.") dựa vào hình ô Day (Mặt Trời tròn trên trời xanh) và câu chính. Câu q5 (DOK 2, "We can see the Sun at night.") dựa vào câu chính ô Night ("the sky is dark") và hình đêm (trăng, sao, không Mặt Trời); ví dụ "we see the Moon and stars" nay chỉ nghe ở `explanation_correct`. Câu q3, q6 dựa vào câu chính ô Night animals ("Owls and bats wake up at night.") và ảnh cú; ba ví dụ ô này là ba món của kệ Chơi, bé thấy bằng ảnh món và nhãn nhóm (mắt to, ngủ treo ngược, phát sáng). Câu q4 dựa vào câu chính ô Bedtime. Không `fact` nào nói câu sửa q6 (`everyone_sleeps_at_night`, Quyết định 26). Bảng hệ quả ở SK-070 mục "Content-editor lô 4".
> SK-071 (29/11): ba nhãn nhóm cũ (mắt to, ngủ treo ngược, phát sáng) không còn; ba dấu hiệu đó nay ở `feedback` của thẻ cú, dơi, đom đóm trong giỏ "Awake at night". Câu q3, q6 không đổi.
> Chữ cần dạy trước khi hỏi (trước SK-070): "the Sun is up" (q2), "we see the Moon and stars" (q5) ở ô Day, ô Night; "owls hunt in the dark", "fireflies glow" (q3, kệ, q6) ở ô Night animals; "we go to sleep" (q4) ở ô Bedtime.

### explore
id: 635163fb-e2f9-4d39-aad8-07e17cae5410
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_day
label.en: Day
label.vi: Ban ngày
color: vang_hoe
sentence.en: By day, the sky is bright and blue.
sentence.vi: Ban ngày, bầu trời sáng và xanh.
fact.en: We walk and play outside by day.
fact.vi: Ban ngày, mình đi dạo và chơi ngoài trời.
> K10 (SK-163): `fact` cũ nói ong, không ai hỏi tới; đổi sang việc bé làm ngoài trời để q4 ("walking outside") có chỗ dạy ở chỗ app đọc (ví dụ "we play outside" không được đọc vì ô có `fact`). Dòng nguồn ong ở trên là của câu cũ.
> Đã kiểm E2 (nguồn đã dẫn) Ong mật và phần lớn loài ong đi kiếm mật, phấn hoa lúc trời sáng, tối thì về tổ. Nguồn (đã mở 27/11): WWF-UK, "Be more bee", https://www.wwf.org.uk/node/52041 ("Most bees are diurnal and will be back in the nest by sundown, the day's work complete."); *Frontiers in Ecology and Evolution* (2020; nhóm IISER Thiruvananthapuram, Lund University), https://www.frontiersin.org/articles/10.3389/fevo.2020.566964/full ("Bees are typically day-active"). Có loài ong kiếm ăn cả đêm trăng sáng (hiếm, ví dụ ong khổng lồ *Apis dorsata*); câu dạng chung vẫn đúng. U.S. Forest Service 403. Khớp, không đổi câu.
> Luật 7: hình ô (giấy cắt ngôi nhà ban ngày, gà mái trong sân) không có ong (ô ngoài ảnh duy nhất của bài, Quyết định 40). Câu cho bé một con vật bận rộn ban ngày, đối lại ô Night animals; không nói "con vật nào cũng ngủ đêm" hay câu sửa q6 (`everyone_sleeps_at_night`, Quyết định 26). Không chép ví dụ ("the Sun is up in the sky", "we go to school", "we play outside"); không nói thấy Mặt Trời (câu q5, DOK 2). Câu chính tám từ, `fact` sáu từ (chữ in mười bốn). Từ ngoài: "bees", "daytime" (daytime có ở chủ đề; bees ở Starters? ước lượng).
image.brief: [hình vẽ] Giấy cắt style E, không nét viền, màu từ design tokens: một ngôi nhà nhỏ mái ngói đỏ, hiên trước có chum nước, bên cạnh cây cau và bụi chuối, sân đất, phía sau là cánh đồng lúa xanh và rặng tre; bầu trời xanh sáng, Mặt Trời là một hình tròn giấy vàng ở góc trên (không mặt người, không tia nhọn chói), hai đám mây trắng; một con gà mái trong sân; cửa sổ không bật đèn. Không người, không chữ, không bóng đổ dưới vật. Cùng bố cục, cùng góc nhìn, cùng cỡ với `explore_night` (chỉ đổi trời, ánh sáng, chi tiết ngày và đêm). Khung vuông ở Học; khung 17:10 thẻ hai lựa chọn câu q1 và câu w1 bài 3; khung 4:3 câu q2; thẻ từ 2:1.
image.alt.en: A house under a blue, sunny sky
image.alt.vi: Ngôi nhà dưới trời xanh đầy nắng
examples.1.en: the Sun is up in the sky
examples.1.vi: Mặt Trời ở trên trời
examples.2.en: we go to school
examples.2.vi: mình đi học
examples.3.en: we play outside
examples.3.vi: mình chơi ngoài trời
> Hình gốc của chủ đề (câu q1, q2; bài 3 w1; từ `day`). Mặt Trời trong hình vẽ là một hình tròn đơn giản, không phải ảnh chói.
> "không bóng đổ dưới vật": bóng không thuộc chủ đề này (Discoverer #12), hình không gợi chuyện bóng.

#### group explore_night
label.en: Night
label.vi: Ban đêm
color: cham
sentence.en: At night, the sky is dark.
sentence.vi: Ban đêm, bầu trời tối.
fact.en: In the dark, colours look grey to us.
fact.vi: Lúc trời tối, mọi màu trông như xám cả.
> Đã kiểm E2 (nguồn đã dẫn) Trong ánh sáng rất yếu, mắt người chủ yếu dùng tế bào que (không phân biệt màu), nên mọi thứ trông xám. Nguồn (đã mở 27/11): Arizona State University, Ask A Biologist, "Rods and cones", https://askabiologist.asu.edu/rods-and-cones ("Rods don't help with color vision, which is why at night, we see everything in a gray scale."); American Academy of Ophthalmology, "Night vision", https://www.aao.org/eye-health/symptoms/night-vision (mở bằng trình duyệt: "Night vision is mostly or completely in black and white. Color vision is poor in very low light conditions."). National Eye Institute "How the Eyes Work" và Science Learning Hub "Colour vision" không nói ý này. Khớp, không đổi câu. Câu không nói "tế bào que" (khái niệm mới).
> VI tránh chữ "bóng" ("bóng tối" là chữ cấm của chủ đề, `_topic.md` Ranh giới). Hình ô (giấy cắt ban đêm) có màu đậm, cửa sổ vàng: câu nói điều mắt em thấy ngoài đời lúc tối, không tả hình (luật 7). Không chép ví dụ ("we see the Moon and stars", "we turn on the lights", "we go to sleep"); không chữ "Sun", "sleep" của câu q4, q5 (DOK 2). Câu chính sáu từ, `fact` tám từ (chữ in mười bốn). Từ ngoài: "grey" (?).
image.brief: [hình vẽ] Giấy cắt style E, đúng bố cục `explore_day` (cùng ngôi nhà, cây cau, bụi chuối, cánh đồng, rặng tre) nhưng ban đêm: trời xanh than đậm, một vầng trăng lưỡi liềm vàng nhạt, vài ngôi sao là chấm sáng nhỏ hoặc hình sao bốn cánh nhỏ (không sao năm cánh kiểu đèn ông sao, không nối nét); cửa sổ sáng đèn vàng ấm; con gà không còn ở sân; một con cú nhỏ đậu trên cành tre. Không người, không chữ, không bóng đổ. Khung như `explore_day`.
image.alt.en: The same house under a dark sky
image.alt.vi: Ngôi nhà ấy dưới trời tối
examples.1.en: we see the Moon and stars
examples.1.vi: mình thấy trăng và sao
examples.2.en: we turn on the lights
examples.2.vi: nhà nhà bật đèn
examples.3.en: we go to sleep
examples.3.vi: mình đi ngủ
> Hình gốc của chủ đề (câu q1, q5; bài 3 w1; từ `night`). `alt` không có chữ "night" · "ban đêm" vì câu q1 hỏi "Which picture shows night?" và đáp án là hình này.

#### group explore_owl
label.en: Night animals
label.vi: Con vật thức đêm
color: nau_dat
sentence.en: An owl wakes up at night.
sentence.vi: Con cú thức dậy vào ban đêm.
> SK-163 vòng 2 (Z2, 11/12): câu chính cũ "Owls and bats wake up at night." nói dơi mà ảnh `explore_owl` chỉ có một con cú (K3); đổi thành điều thấy được. Dơi vẫn học ở giỏ "Awake at night" (ảnh riêng) và thẻ thưởng `night_sky_card`. Điều hỏi các câu Quiz không đổi (q3, q6 hỏi con cú).
fact.en: An owl flies with almost no sound.
fact.vi: Cú bay gần như không phát ra tiếng động.
> Đã kiểm E2 (nguồn đã dẫn) Lông cánh cú có mép tơ mềm nên cú bay gần như không có tiếng. Nguồn (đã mở 27/11): National Audubon Society, "The silent flight of owls, explained", https://www.audubon.org/magazine/silent-flight-of-owls-explained ("Even large owls, like Barred and Barn Owls, manage to fly nearly silently through the trees."); Barn Owl Trust, "Barn owl adaptations", https://barnowltrust.org.uk/barn-owl-facts/barn-owl-adaptations ("The owls' feathers are very soft – another adaptation for quiet flight;" · "Silent flight enables the birds to hear the tiny sounds…"). Không phải loài cú nào cũng bay êm như nhau; "an owl" vẫn ổn. All About Birds 403, không cần. Khớp, không đổi câu. Câu không nói vì sao (mép lông), không nói săn mồi (luật 5; `_topic.md`: cú chỉ là con vật thức đêm).
> Khớp ảnh (cú sừng đậu trên cành). Không trùng `fact` lô 2 về cú ("An owl turns its head to look back.", "An owl sees well in the dark.") và `fact` thẻ `night_sky_card` ("Night is when owls and bats get busy."). Không nói "ngủ ngày, thức đêm" (câu sửa q6, Quyết định 26; câu chính đã nói cú, dơi thức đêm). Không chép ví dụ (ba món kệ Chơi: cú bắt chuột, dơi bay lúc chập tối, đom đóm lập loè). Câu chính bảy từ, `fact` bảy từ (chữ in mười bốn). Từ ngoài: "sound" (?).
image.brief: [ảnh] Một con cú sừng đậu trên cành lúc trời chiều, mở to đôi mắt vàng nhìn thẳng, thấy cả con; nền trời chiều hay lá mờ; không con mồi, không người, không chữ. Ảnh ngang có khoảng trống (khung vuông ở Học và kệ Chơi, khung 4:3 câu q6, thẻ hai lựa chọn 17:10 câu w2, thẻ ba lựa chọn 5:2 câu q3 và bài 6 q5, thẻ từ 2:1; bài 6 w2). Từ khoá tìm ảnh (EN): great horned owl perched; owl big yellow eyes branch
> Lượt 4 (designer lượt 3, 20/11): hình gốc mới của chủ đề, thay ảnh `explore_hunt` của *Chuỗi thức ăn* (mắt cú không to nổi bật). Ảnh đang dùng: "Great horned owl along lower Columbia River" (USFWS, PD). Mọi chỗ cú của bài 2 và bài 6 trỏ về đây. `alt` giữ.
image.alt.en: An owl on a branch
image.alt.vi: Con cú đậu trên cành
examples.1.en: owls hunt mice in the dark
examples.1.vi: cú bắt chuột trong đêm tối
examples.2.en: bats fly out in the dark
examples.2.vi: dơi bay ra khi trời tối
examples.3.en: fireflies glow at night
examples.3.vi: đom đóm lập loè ban đêm
> Ba ví dụ là ba món bắt buộc của kệ Chơi.
> [CẦN KIỂM] Cú (phần lớn loài), dơi kiếm ăn ban đêm; đom đóm phát sáng ban đêm (*Những nơi sống nhỏ xíu* đã có thẻ đom đóm).

#### group explore_sleep
label.en: Bedtime
label.vi: Giờ đi ngủ
color: gi_dong
sentence.en: At night, we sleep in bed.
sentence.vi: Ban đêm, mình ngủ trên giường.
fact.en: Children need more sleep than grown-ups.
fact.vi: Trẻ em cần ngủ nhiều hơn người lớn.
> Đã kiểm E2 (nguồn đã dẫn) Trẻ năm tới mười hai tuổi cần ngủ khoảng chín tới mười hai giờ mỗi đêm, nhiều hơn người lớn (khoảng bảy giờ). Nguồn (đã mở 27/11): National Heart, Lung, and Blood Institute (NIH), "How Much Sleep Is Enough?", https://www.nhlbi.nih.gov/health/sleep/how-much-sleep ("Experts recommend that adults sleep between 7 and 9 hours a night." · "Children 6 to 12 years old should sleep 9 to 12 hours per day."); CDC, "About sleep", https://www.cdc.gov/sleep/about/index.html (bảng giờ ngủ: tuổi đi học sáu tới mười hai "9–12 hours"; người lớn mười tám tới sáu mươi "7 or more hours"). Link NHS đề xuất chuyển sang một trang thương mại, không dùng. Khớp, không đổi câu. Câu không nêu số giờ.
> Khớp ảnh (giường buông màn). Câu chính đã nói "ngủ ban đêm" (đáp án câu q4, DOK 2); `fact` thêm chi tiết khác, không nói giờ nào ngủ. Không chép ví dụ một ("sleep helps us grow"). Không giả định gia đình. Câu chính sáu từ, `fact` sáu từ (chữ in mười hai). Từ ngoài: không.
image.brief: [ảnh] Một chiếc giường gọn gàng có màn (mùng) buông, gối và chăn, phòng sáng đèn ngủ vàng dịu; không người, không chữ, không hình in trên chăn gối. Ưu tiên phòng ngủ kiểu Việt Nam. Ảnh ngang có khoảng trống (khung vuông ở Học, thẻ ba lựa chọn 5:2 câu q4). Từ khoá tìm ảnh (EN): bed mosquito net; bedroom night lamp bed; canopy mosquito net bed
image.alt.en: A bed with a mosquito net
image.alt.vi: Chiếc giường buông màn
examples.1.en: sleep helps us grow
examples.1.vi: ngủ giúp mình lớn
examples.2.en: we brush our teeth first
examples.2.vi: mình đánh răng trước khi ngủ
examples.3.en: the house is quiet
examples.3.vi: cả nhà yên tĩnh
> `alt` không có chữ "night", "do" · "ban đêm", "làm" của câu q4 ("What do we do at night?").
> [CẦN KIỂM] "Ngủ giúp mình lớn" (ngủ đủ giúp trẻ lớn; mức phổ thông).

### new_words
id: 08cad7cf-09d8-42ea-96a6-6e424d1a8f43
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: day, night

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): hai giỏ "Awake by day" · "Thức ban ngày" (gà trống, bướm, các bạn nhỏ đi bộ ban ngày) và "Awake at night" · "Thức ban đêm" (cú, dơi, đom đóm). Sáu thẻ, ba mỗi giỏ. Thẻ sai không vào giỏ; xếp hết sáu thẻ là xong.
> **Lệch luật "mỗi nhóm `required` một giỏ"** (PM chốt qua đêm, Duy xem lại, như *Sinh vật sống ở đâu?* bài một): ba nhóm cũ "Big night eyes", "Sleeps upside down", "Glows in the dark" mỗi nhóm đúng một con, ảnh ô Học của cú là thẻ, nên ba giỏ đó gọi gần như tên thẻ và không có ảnh giỏ khác loài. Ranh giới có ý của bài nằm giữa ba con thức đêm và nhóm `limit` "Awake by day": ý chính ba "Some animals wake up at night." và misconception `everyone_sleeps_at_night`. Vì vậy ba nhóm thức đêm gộp thành giỏ "Awake at night", nhóm `limit` thành giỏ thật "Awake by day". Mọi thẻ có giỏ, không có món bẫy. Ba dấu hiệu của nhãn cũ (mắt to, ngủ treo ngược, phát sáng) chuyển vào `feedback` của ba thẻ.
> Câu mở đầu cũ không nêu nhóm (SK-071 mục Hiện trạng): hết vướng, `start` mới hỏi thẳng "by day or at night".
> Ảnh giỏ không lấy ô Học: ô Day, ô Night (hình vẽ ngôi nhà) đã bốn chỗ mỗi ảnh; ô Night animals là thẻ cú; ô Bedtime là cái giường. Giỏ "Awake by day" dùng ảnh nắng xuyên tán lá (ô Light bài 1), giỏ "Awake at night" dùng ảnh trăng trên thị trấn (thẻ thưởng `night_sky_card` của bài này). Hai ảnh cảnh trời, không con vật, không người: khác mọi thẻ.
> Thứ tự giỏ: "Awake by day" mở trước (sáu ảnh thẻ, ba ảnh trời sáng dễ nhận), "Awake at night" là giỏ cuối. Bé còn nghĩ "con vật nào cũng ngủ đêm" sẽ chạm cú hay dơi lúc giỏ ngày mở: thẻ về kệ và bé nghe `feedback` chỉ vào dấu hiệu đêm (mắt to, bay ra lúc chập tối, phát sáng). Không thẻ nào thuộc cả hai giỏ.

### tray
id: 055d7fde-d79a-4fd0-9f41-361333b6e0d1
type: sort_into_groups
version: 1
prompt.en: Put each picture in its basket.
prompt.vi: Em xếp mỗi hình vào đúng giỏ nhé.
messages.start.en: Is it awake by day or at night?
messages.start.vi: Bạn này thức ban ngày hay ban đêm nhỉ?
messages.done.en: Great! Some wake by day, some at night.
messages.done.vi: Tuyệt! Có bạn thức ban ngày, có bạn thức ban đêm.
> `prompt` sáu từ, `start` tám từ, `done` tám từ (đúng với cả bộ thẻ; nói lại ý chính ba ở dạng hai phía). Chữ "bạn" dùng chung cho con vật và người, như lời `has_limited` cũ. Lời `balanced`, `has_limited` của khay SK-072 bỏ. Sinh lại clip `prompt`, `start`, `done` EN và VI.

#### group tray_day
label.en: Awake by day
label.vi: Thức ban ngày
color: vang_hoe
image.brief: Dùng lại hình `explore_light` ở bài `bau-troi-ngay-va-dem/mat-troi-cho-anh-sang-va-hoi-am`. Từ khoá tìm ảnh (EN): sunlight through trees morning
image.alt.en: Bright rays through green leaves
image.alt.vi: Tia sáng xuyên qua tán lá xanh

#### group tray_night
label.en: Awake at night
label.vi: Thức ban đêm
color: cham
image.brief: Dùng lại hình `night_sky_card`. Từ khoá tìm ảnh (EN): moon over village night
image.alt.en: A quiet town under the Moon
image.alt.vi: Thị trấn yên tĩnh dưới trăng
> Hai nhãn cùng dạng ("Awake …" · "Thức …"), không gọi tên thẻ. Màu: `vang_hoe` như ô Day, `cham` như ô Night. Khoá `tray_day` giữ (nhóm `limit` cũ); ba khoá nhóm cũ `tray_owl`, `tray_bat`, `tray_firefly` bỏ (không chỗ nào trỏ khoá nhóm).
> Ảnh nắng qua tán lá: Mặt Trời bị lá che, không chói (Quy ước hình số bốn); không câu nào bảo bé nhìn Mặt Trời.

#### item tray_owl_item
label.en: Owl
label.vi: Con cú
group: tray_night
image.brief: Dùng lại hình `explore_owl`. Từ khoá tìm ảnh (EN): great horned owl perched
image.alt.en: An owl on a branch
image.alt.vi: Con cú đậu trên cành
feedback.en: Big eyes help it see in the dark.
feedback.vi: Mắt to giúp nó nhìn rõ lúc trời tối.
> Key món khác key nhóm (khuôn chung).

#### item tray_bat_item
label.en: Bat
label.vi: Con dơi
group: tray_night
image.brief: Dùng lại hình `tray_bat` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): fruit bat hanging tree branch
image.alt.en: A bat hanging from a branch
image.alt.vi: Con dơi treo trên cành
feedback.en: It hangs to sleep. When does it fly?
feedback.vi: Nó treo mình để ngủ. Lúc nào nó bay ra nhỉ?
> Ảnh dơi treo trên cành có thể chụp lúc trời sáng (dơi đang ngủ; designer xem ảnh thật): bé có thể nghĩ "thấy ban ngày thì thức ban ngày". Câu gợi ý nói nó đang ngủ, rồi hỏi lúc nó bay (câu q6 gợi ý "bats flying at dusk").

#### item tray_firefly_item
label.en: Fireflies
label.vi: Đom đóm
group: tray_night
image.brief: [ảnh] Đom đóm phát sáng ban đêm trên bãi cỏ hay ven rừng: nhiều đốm sáng vàng xanh lơ lửng trên nền cỏ cây tối; không người, không đèn điện, không chữ; ảnh phơi sáng vừa phải, đốm sáng tròn hoặc vệt ngắn, không thành vệt dài kín khung. Ảnh ngang có khoảng trống (món Chơi vuông; bài 5 kệ và thẻ ba lựa chọn 5:2 câu q4). Từ khoá tìm ảnh (EN): fireflies glowing night grass; fireflies meadow night; lightning bugs night
image.alt.en: Tiny glowing lights over the grass
image.alt.vi: Những đốm sáng nhỏ trên bãi cỏ
feedback.en: Look! Their light glows in the dark.
feedback.vi: Em nhìn xem, chúng phát sáng lúc trời tối.
> Hình gốc của chủ đề, key `tray_firefly` theo bảng Hình dùng chung (bài này đặt key món `tray_firefly_item` vì `tray_firefly` là key nhóm; bài 5 trỏ về `tray_firefly_item`). Ảnh thẻ `firefly_card` của *Những nơi sống nhỏ xíu* là đom đóm ban ngày trên lá, không dùng ở đây. SK-071: khoá nhóm `tray_firefly` bỏ, khoá thẻ giữ nguyên (bài 5 trỏ tới).
> [CẦN KIỂM] Đom đóm phát sáng ban đêm.

#### item tray_rooster
label.en: Rooster
label.vi: Gà trống
group: tray_day
image.brief: Dùng lại hình `w1` ở bài `discoverer/nao-bo-va-giac-quan/nao-dieu-khien-co-the`. Từ khoá tìm ảnh (EN): rooster crowing farm yard
image.alt.en: A rooster crowing
image.alt.vi: Con gà trống đang gáy
feedback.en: When does it crow? Think of the morning.
feedback.vi: Nó gáy lúc nào? Em nghĩ tới buổi sáng nhé.

#### item tray_butterfly
label.en: Butterfly
label.vi: Con bướm
group: tray_day
image.brief: Dùng lại hình `q4_butterfly` ở bài `lon-len/con-vat-doi-hinh-dang`. Từ khoá tìm ảnh (EN): Pieris rapae
image.alt.en: A white butterfly on a flower
image.alt.vi: Con bướm trắng trên bông hoa
feedback.en: It visits flowers in the sunshine.
feedback.vi: Nó đi tìm hoa lúc trời nắng.
> [CẦN KIỂM] Bướm (bướm ngày) hoạt động ban ngày; bướm đêm (ngài) bài không nói.

#### item tray_school
label.en: Walking outside
label.vi: Đi bộ ngoài trời
group: tray_day
image.brief: [ảnh] Ba bạn nhỏ đi bộ trên đường làng ban ngày, chụp từ phía sau, không thấy mặt, trời sáng; không chữ trên áo, không biển hiệu, không logo. Ảnh ngang có khoảng trống (thẻ Chơi vuông, thẻ ba lựa chọn 5:2 câu q4). Ảnh đang dùng (01/12, SK-111): Gadjoboy, CC BY 2.0, Commons. Từ khoá tìm ảnh (EN): children walking village road from behind; kids walking back view daytime
image.alt.en: Children walking outside, from behind
image.alt.vi: Các bạn nhỏ đi bộ ngoài trời, nhìn từ phía sau
feedback.en: Look! They wear hats for the sun.
feedback.vi: Em nhìn xem, các bạn đội mũ che nắng.
> SK-114 F6 (content-editor 01/12, nháp AI): `feedback` cũ "Look! Is the sky bright here?" · "Em nhìn xem, trời ở đây có sáng không?" bảo bé nhìn trời, mà ảnh SK-111 (crop vuông ba bạn và mặt đường) không thấy trời. Câu mới chỉ vào điều có trong ảnh: ba bạn đội mũ rơm (ghi chú designer ở mục ảnh `tray.tray_school`). Bảy từ EN; không chữ "day", "awake", "ngày", "thức" của tên giỏ. Designer xem lại ảnh: nếu thấy rõ bóng người trên mặt đường thì câu thay được "Look at their shadows on the road." · "Em nhìn bóng các bạn trên mặt đường nhé." (báo content-editor). **Cần clip mới** `feedback` EN và VI.
> Lượt 3 (designer 20/11): ảnh trẻ đeo cặp hợp giấy phép đều có chữ trên cặp; ảnh đang dùng là nhóm trẻ đi bộ ban ngày cùng người lớn, không cặp. Nhãn đổi từ "Going to school" · "Bạn nhỏ đi học" sang "Walking by day" · "Đi bộ ban ngày"; `alt` theo đề xuất designer.
> SK-111 T1 (designer 01/12): ảnh đổi thành ba bạn nhỏ đi bộ trên đường làng, nhìn từ sau (Gadjoboy, CC BY 2.0, Commons), không còn người lớn; vẫn ban ngày, không thấy mặt. Nhãn, `alt` giữ nguyên vì vẫn đúng ảnh mới; `feedback` đổi ở SK-114 F6 (dòng `>` trên).
> SK-071 (29/11): nhãn đổi từ "Walking by day" · "Đi bộ ban ngày" sang "Walking outside" · "Đi bộ ngoài trời" (đúng chữ lựa chọn câu q4), vì nhãn cũ có "by day" · "ban ngày" của tên giỏ: app đọc nhãn khi bé nhấc thẻ, nghe như nói luôn đáp án. Sinh lại clip nhãn EN và VI. `alt` (hình gốc, thẻ và câu q4) cũng bỏ "daytime" · "ban ngày" (SK-054: VoiceOver đọc `alt`): "Children walking outside, from behind" · "Các bạn nhỏ đi bộ ngoài trời, nhìn từ phía sau"; designer sửa `alt` trong mục ảnh `tray.tray_school`.
> `feedback` sáu tới tám từ EN, không chứa chữ của tên giỏ đúng ở EN lẫn VI (thẻ giỏ đêm không có "awake", "night", "thức", "đêm"; thẻ giỏ ngày không có "awake", "day", "thức", "ngày"). Ở chế độ từng giỏ một, chỉ ba thẻ giỏ đêm có thể bị từ chối (lúc giỏ ngày mở); câu của ba thẻ giỏ ngày dùng khi chế độ khác cần.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1 hai lựa chọn; q3, q4 ba lựa chọn), `true_false` (q2 Sai, q6 Đúng), `order_sequence` (q5). SK-193 (22/12); các dòng mô tả hình phía dưới có chỗ là lịch sử.
> Loại hình: q1 hai hình vẽ (không ảnh chụp); q3 (ảnh con cú), q4 toàn ảnh chụp; q2, q5 hình vẽ (một hình, không trộn); q6 ảnh.

### q1
id: 3998ed08-001a-4299-b401-ecd13cd68b07
format: single_choice
version: 1
dok: 1
> dựa trên ô Night ("At night, the sky is dark."; hình ngôi nhà ban đêm)
prompt.en: Which picture shows night?
prompt.vi: Hình nào là ban đêm?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look at the colour of the sky.
hint.vi: Em nhìn màu của bầu trời nhé.
explanation_correct.en: Yes! At night, lights glow in windows.
explanation_correct.vi: Đúng rồi! Ban đêm, cửa sổ sáng đèn.
explanation_wrong.en: The answer is the dark sky. That is night.
explanation_wrong.vi: Đáp án là hình trời tối. Đó là ban đêm.
> DOK 1: nhận ra ban đêm. Hai hình vẽ cùng khung, chỉ khác giờ (luật Explorer số bảy: khác rõ bằng mắt qua màu trời).

#### option q1_day
correct: false
feedback.en: This sky is bright and blue.
feedback.vi: Bầu trời này sáng và xanh.
label.en: day
label.vi: ban ngày
image.brief: Dùng lại hình `explore_day`.
image.alt.en: A house under a blue, sunny sky
image.alt.vi: Ngôi nhà dưới trời xanh đầy nắng

#### option q1_night
correct: true
label.en: night
label.vi: ban đêm
image.brief: Dùng lại hình `explore_night`.
image.alt.en: The same house under a dark sky
image.alt.vi: Ngôi nhà ấy dưới trời tối

### q2
id: 304cbfc8-4271-48cf-8040-192785923d9b
format: true_false
version: 2
dok: 1
> dựa trên ô Night (`fact` "In the dark, colours look grey to us.")
> SK-193 (22/12): đổi từ câu chép ô Day sang câu Sai về màu trong đêm.
prompt.en: Colours look bright in the dark.
prompt.vi: Trong đêm tối, màu sắc trông rực rỡ.
image.brief: Dùng lại hình `explore_starry` ở bài `bau-troi-ngay-va-dem/cac-vi-sao`.
image.alt.en: Trees under a night sky
image.alt.vi: Hàng cây dưới trời đêm
answer: false
hint.en: Think of your room with lights off.
hint.vi: Em nhớ lúc tắt đèn trong phòng nhé.
explanation_correct.en: In the dark, colours look grey.
explanation_correct.vi: Trong đêm tối, màu trông xam xám.
explanation_wrong.en: This is false. Colours look grey then.
explanation_wrong.vi: Câu này sai. Lúc đó màu trông xam xám.
feedback_true.en: Look how the trees turn dark.
feedback_true.vi: Em xem hàng cây tối sẫm lại kìa.

### q3
id: 3c23ba3b-facd-4caa-ac41-4f92d1bde680
format: single_choice
version: 2
dok: 1
> dựa trên ô Night animals (`fact` "An owl flies with almost no sound.")
> SK-193 (22/12): đổi từ câu chép ô Night animals sang ba hình. Các dòng `>` cũ phía dưới là lịch sử.
prompt.en: Which bird flies very, very quietly?
prompt.vi: Con chim nào bay êm nhất?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of big eyes and soft wings.
hint.vi: Em nghĩ tới mắt to và đôi cánh êm nhé.
explanation_correct.en: Yes! An owl makes almost no sound.
explanation_correct.vi: Đúng rồi! Cú bay gần như không gây tiếng động.
explanation_wrong.en: The answer is the owl. Its wings are soft.
explanation_wrong.vi: Đáp án là con cú. Cánh cú rất êm.

#### option q3_hen
correct: false
feedback.en: A hen flaps loudly.
feedback.vi: Gà mái đập cánh phành phạch.
label.en: hen
label.vi: con gà mái
image.brief: Dùng lại hình `q4_hen` ở bài `co-the-cua-em/con-nguoi-cung-la-dong-vat`. Từ khoá tìm ảnh (EN): hen in a yard
image.alt.en: A hen in a yard
image.alt.vi: Con gà mái ngoài sân

#### option q3_owl
correct: true
label.en: owl
label.vi: con cú
image.brief: Dùng lại hình `explore_owl`. Từ khoá tìm ảnh (EN): great horned owl perched
image.alt.en: An owl on a branch
image.alt.vi: Con cú đậu trên cành

#### option q3_sparrow
correct: false
feedback.en: A sparrow chirps and flutters.
feedback.vi: Chim sẻ ríu rít, vỗ cánh rào rào.
label.en: sparrow
label.vi: chim sẻ
image.brief: Dùng lại hình `q6_sparrow` ở bài `goi-ten-va-nhom-dong-vat/co-the-cac-con-vat`.
image.alt.en: A brown bird
image.alt.vi: Con chim lông nâu
> SK-081 (29/11 tối, nháp AI): đổi `single_choice` (gà trống, cú, bướm) → `true_false`, cùng ý, cùng vai (Hiểu, DOK 1: nhớ lại ô Night animals và kệ Chơi), để dãy sáu format khác bài 1 (trước cả hai bài là SC · TF · SC · SC · TF · TF). Câu khẳng định, đáp án Đúng. Hình con cú đậu trên cành ban ngày không nói giờ (không làm bằng chứng). Bỏ hai lựa chọn gà trống, bướm (ảnh "Dùng lại hình", không bài nào trỏ khoá của câu này). Chữ mới **cần clip**: `prompt`, `explanation_wrong`, `feedback_false` (EN, VI).
> [CẦN KIỂM] Cú nhìn rõ trong đêm (mắt to, nhạy sáng); phần lớn loài cú săn mồi ban đêm.

### q4
id: 05b7d18d-f2ff-4be7-bfe0-d112f4a62842
format: single_choice
version: 1
dok: 2
> dựa trên ô Day (câu chính "the sky is bright and blue" và `fact` "We walk and play outside by day."); ô Bedtime, ô Night animals cho hai lựa chọn sai
prompt.en: Which one happens when the sky is bright?
prompt.vi: Việc nào diễn ra khi bầu trời sáng?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of what you do by day.
hint.vi: Em nghĩ tới việc em làm ban ngày nhé.
explanation_correct.en: Yes! By day, the sky is bright.
explanation_correct.vi: Đúng rồi! Ban ngày, bầu trời sáng.
explanation_wrong.en: The answer is walking outside. It is daytime.
explanation_wrong.vi: Đáp án là đi bộ ngoài trời. Lúc đó là ban ngày.
> **E2 29/11 tối (SK-082 danh sách Quiz Explorer, #10 2·q4):** câu cũ "What do we do at night?" (ý 2.2) thay bằng câu hỏi ý chính một (2.1, trước chỉ có câu DOK 1). Cùng ô, SC, DOK 2; `## Lộ trình` khoá câu 5 (TF) và câu 6, không khoá ô này. Đáp án đổi sang đi bộ ngoài trời; bỏ lựa chọn phơi thóc (cũng là việc ban ngày: hai đáp án đúng), thêm đom đóm (thẻ Chơi giỏ ban đêm). Câu thay, giữ `id` cũ của ô (gắn lại 29/11 đêm), cần `tts` `prompt`, `hint`, giải thích, nhãn và `feedback` ba lựa chọn. Đáp án đúng vẫn ở chỗ ba trong file.
> DOK 2: xếp ba cảnh theo trời sáng hay tối (ý chính một, hai). Ba ảnh chụp bé đã gặp ở ô Bedtime và kệ Chơi.

#### option q4_bed
correct: false
feedback.en: We sleep in bed when it is dark.
feedback.vi: Mình ngủ trên giường khi trời tối.
label.en: sleeping in bed
label.vi: ngủ trên giường
image.brief: Dùng lại hình `explore_sleep`. Từ khoá tìm ảnh (EN): bed mosquito net
image.alt.en: A bed with a mosquito net
image.alt.vi: Chiếc giường buông màn

#### option q4_fireflies
correct: false
feedback.en: Fireflies glow when the sky is dark.
feedback.vi: Đom đóm lập loè khi trời tối.
label.en: fireflies glowing
label.vi: đom đóm lập loè
image.brief: Dùng lại hình `tray_firefly_item`. Từ khoá tìm ảnh (EN): fireflies glowing night grass
image.alt.en: Tiny glowing lights over the grass
image.alt.vi: Những đốm sáng nhỏ trên bãi cỏ

#### option q4_school
correct: true
label.en: walking outside
label.vi: đi bộ ngoài trời
image.brief: Dùng lại hình `tray_school` (ba bạn nhỏ đi bộ trên đường làng, nhìn từ sau). Từ khoá tìm ảnh (EN): children walking village road from behind
image.alt.en: Children walking on a village road, from behind
image.alt.vi: Các bạn nhỏ đi bộ trên đường làng, nhìn từ phía sau

### q5
id: 9771d1f4-91d7-41b6-b708-76e2e0ef7a1e
format: single_choice
version: 2
dok: 2
> dựa trên ô Night (câu chính "At night, the sky is dark.")
> SK-193 (22/12): đổi từ câu "see the Sun at night" (quá dễ) sang chọn thứ giúp em nhìn trong đêm.
prompt.en: It is dark. What helps you see?
prompt.vi: Trời tối rồi. Cái gì giúp em nhìn thấy?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of something you turn on.
hint.vi: Em nghĩ tới thứ bật lên được nhé.
explanation_correct.en: Yes! A lamp gives light at night.
explanation_correct.vi: Đúng rồi! Ban đêm, đèn cho ánh sáng.
explanation_wrong.en: The answer is the lamp. It gives light.
explanation_wrong.vi: Đáp án là cái đèn. Đèn cho ánh sáng.

#### option q5_coat
correct: false
feedback.en: A raincoat keeps you dry.
feedback.vi: Áo mưa giúp em khỏi ướt.
label.en: raincoat
label.vi: áo mưa
image.brief: Dùng lại hình `q1_raincoat` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`.
image.alt.en: Yellow coats on the grass
image.alt.vi: Mấy chiếc áo vàng trên cỏ

#### option q5_lamp
correct: true
label.en: desk lamp
label.vi: đèn bàn
image.brief: [ảnh] Hai chiếc đèn bàn chao vàng đang bật (ảnh câu q1 cũ của bài `mat-troi-cho-anh-sang-va-hoi-am`). Từ khoá tìm ảnh (EN): retro desk lamp
image.alt.en: Two yellow lamps on a table
image.alt.vi: Hai cái đèn vàng trên bàn

#### option q5_hats
correct: false
feedback.en: Hats shade you on sunny days.
feedback.vi: Nón che nắng cho em ban ngày.
label.en: conical hats
label.vi: nón lá
image.brief: Dùng lại hình `w1_hat` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`.
image.alt.en: Pointed hats in rows
image.alt.vi: Những chiếc nón treo thành hàng

### q6
id: ff5efb8d-68ea-4d99-8bfc-f509d4d96d2b
format: true_false
version: 2
dok: 2
misconception: everyone_sleeps_at_night
> dựa trên ô Night animals ("An owl wakes up at night."; ảnh cú mắt mở)
> SK-193 (22/12): đổi "All animals sleep at night" (chữ lộ) sang câu Đúng. Các dòng `>` cũ phía dưới là lịch sử.
prompt.en: Some animals are awake at night.
prompt.vi: Có con vật thức vào ban đêm.
image.brief: [ảnh] Ảnh thật khác `explore_owl`: một con cú tai ngắn đậu trên bụi cây, mở to đôi mắt vàng nhìn thẳng, thấy cả con, không người, không chữ (PD, ảnh có sẵn của Discoverer). Từ khoá tìm ảnh (EN): short-eared owl yellow eyes
image.alt.en: An owl with big yellow eyes
image.alt.vi: Con cú mắt vàng to
answer: true
hint.en: Look at the owl's wide, open eyes.
hint.vi: Em nhìn đôi mắt mở to của con cú nhé.
> version giữ 1 (SK-163): chỉ đổi lời gợi ý (bỏ `dusk` chưa dạy, K12).
> K13 miễn (SK-163): `explanation_correct` đúng câu `correction` ở `_topic.md` để thẻ Tổng kết dùng (pm chốt 11/12).
explanation_correct.en: Yes! Some sleep by day, wake at night.
explanation_correct.vi: Đúng rồi! Có con ngủ ngày, thức đêm.
explanation_wrong.en: This is true. Owls hunt at night.
explanation_wrong.vi: Câu này đúng. Cú đi săn ban đêm.
feedback_false.en: This owl is awake, ready to hunt.
feedback_false.vi: Con cú này đang thức, sẵn sàng đi săn.
> Câu misconception (`everyone_sleeps_at_night`), bằng hình, DOK 2: bé lấy giờ ngủ của mình áp cho mọi con vật sẽ chạm ngón cái lên. Câu chỉ kiểm một việc. Hình con cú mắt mở (đúng vật được nói tới). `explanation_correct` là đúng câu `correction` ở `_topic.md`.
> [CẦN KIỂM] Quan niệm `everyone_sleeps_at_night` (mục Misconceptions ở `_topic.md`).

## Từ vựng

### day
id: 179e369a-9be7-4a4d-825f-df701bd5f63b
tier: core
term.en: day
term.vi: ban ngày
example.en: We play outside in the day.
example.vi: Ban ngày mình chơi ngoài trời.
image.brief: Dùng lại hình `explore_day`.
image.alt.en: A house under a blue, sunny sky
image.alt.vi: Ngôi nhà dưới trời xanh đầy nắng

### night
id: 5c7dfc08-e4dd-4bfc-af23-e864a6a141ac
tier: core
term.en: night
term.vi: ban đêm
example.en: At night, I sleep in my bed.
example.vi: Ban đêm, em ngủ trên giường.
image.brief: Dùng lại hình `explore_night`.
image.alt.en: The same house under a dark sky
image.alt.vi: Ngôi nhà ấy dưới trời tối

### owl
id: 5efcfa6e-89e7-4d13-b16d-4703a5507b28
tier: extra
term.en: owl
term.vi: con cú
example.en: An owl hoots in the night.
example.vi: Con cú kêu trong đêm.
image.brief: Dùng lại hình `explore_owl`. Từ khoá tìm ảnh (EN): great horned owl perched
image.alt.en: An owl on a branch
image.alt.vi: Con cú đậu trên cành
> "owl" chưa là từ vựng Explorer nào (chỉ có thẻ `owl_card` ở *Chuỗi thức ăn*).

### awake
id: d5a5f483-475b-4809-92eb-121b9728f593
tier: extra
term.en: awake
term.vi: thức
example.en: Bats are awake when we sleep.
example.vi: Khi mình ngủ, dơi vẫn thức.
image.brief: Dùng lại hình `tray_bat` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): fruit bat hanging tree branch
image.alt.en: A bat hanging upside down
image.alt.vi: Con dơi treo ngược
> Lượt 4 (designer lượt 3, B3): khung 2:1 của thẻ từ không còn thấy cành, `alt` đổi theo khung.

## Thưởng

### night_sky_card
id: 6c9ba1f7-41f1-4b4c-8e7d-c54d8eb023bf
set: sky
rarity: common
name.en: Night sky
name.vi: Bầu trời đêm
tag.en: Quiet and full of lights
tag.vi: Yên tĩnh và lấp lánh
fact.en: Night is when owls and bats get busy.
fact.vi: Đêm là lúc cú và dơi bận rộn.
image.brief: [ảnh] Bầu trời đêm trên một làng quê: vầng trăng (khuyết hay gần tròn) và vài ngôi sao sáng, phía dưới là rặng tre và mái nhà in đen trên nền trời xanh thẫm, có thể một hai cửa sổ sáng đèn nhỏ; không dải Ngân Hà, không chòm sao nối nét, không người, không chữ; ảnh không quá nhiều sao (khác thẻ `starry_sky_card` bài 5). Khung vuông. Từ khoá tìm ảnh (EN): moon over village night; night sky moon bamboo silhouette; village night moon stars
image.alt.en: A quiet town under the Moon
image.alt.vi: Thị trấn yên tĩnh dưới trăng
> Lượt 3 (designer 20/11): không có ảnh làng có rặng tre hợp lệ; ảnh đang dùng là trăng trên một thị trấn (Mỹ). `alt` đổi theo ảnh thật; chữ thẻ (`tag`, `fact`) không nhắc làng nên giữ.
> Hình gốc của chủ đề (bài 6 ô Night sky). Thẻ khác hẳn thẻ `starry_sky_card` (`_topic.md` Còn mở số bốn).
> [CẦN KIỂM] Cú, dơi hoạt động ban đêm.

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q2, q3, q5, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** hai hình vẽ giấy cắt `explore_day`, `explore_night` (mục `own`, `method: "drawn"`, credit "Science Kids"), cùng bố cục, cùng góc nhìn, cùng cỡ, chỉ đổi giờ. Mọi chỗ khác là ảnh chụp.
- **Một câu, một kệ, một loại hình:** câu q1 hai hình vẽ; câu q2, q5 một hình vẽ; câu w2, q3, q4, q6 và kệ Chơi toàn ảnh chụp.
- **Hình vẽ ban đêm:** sao là chấm sáng hay sao bốn cánh nhỏ, không sao năm cánh (dễ lẫn đèn ông sao), không nối nét chòm sao. Không bóng đổ dưới vật trong cả hai hình.
- **Ảnh mới (bốn):** `explore_sleep` (giường buông màn), `tray_firefly_item` (đom đóm phát sáng, hình gốc của chủ đề), `tray_school` (ba bạn nhỏ đi bộ trên đường làng ban ngày, chụp từ phía sau; lượt 3, đổi ảnh 01/12 SK-111 T1), `night_sky_card` (trăng trên thị trấn yên tĩnh, hình gốc của chủ đề; lượt 3).
- **Ảnh cú (lượt 4):** `explore_owl` là ảnh mới, hình gốc của chủ đề (cú sừng mắt vàng mở to, trời chiều); không còn dùng `explore_hunt`.
- **Dùng lại:** `goi-ten-va-nhom-dong-vat/dong-vat-co-vu` `tray_bat`, `explore_fur`; `co-the-cua-em/nam-giac-quan-cua-em` `tray_rooster`; `lon-len/con-vat-doi-hinh-dang` `q4_butterfly`; bài 1 `tray_cat`, `tray_rice`; hàng rào tre.
- **Trẻ trong ảnh:** `tray_school` chụp từ phía sau, ban ngày. Không trẻ ở ngoài ban đêm.
- **Màu:** Học: Day `vang_hoe`, Night `cham`, Night animals `nau_dat`, Bedtime `gi_dong`. Giỏ (SK-071, 29/11): Thức ban ngày `vang_hoe`, Thức ban đêm `cham` (bốn màu của khay cũ bỏ).
- **Ảnh thẻ phải thấy đúng dấu hiệu mà `feedback` chỉ vào:** cú mắt mở to (`explore_owl`), dơi treo ngược (`tray_bat` đã có), đom đóm đang phát sáng (`tray_firefly_item`), trời sáng ở ảnh các bạn nhỏ đi bộ.
- **Màn giỏ (SK-071 bước 2):** "Awake by day" là ảnh nắng xuyên tán lá (`explore_light` bài 1; thẻ: gà trống, bướm, các bạn nhỏ đi bộ), "Awake at night" là ảnh trăng trên thị trấn (`night_sky_card` bài này; thẻ: cú, dơi, đom đóm). Giỏ và kệ toàn ảnh chụp. Khung vuông: tán lá không chói, đĩa Mặt Trời bị lá che; thị trấn thấy rõ trăng và trời tối. Không ảnh giỏ nào có con vật.
- **Việc ảnh (mục ảnh `content/images/explorer/bau-troi-ngay-va-dem/ngay-va-dem.json`):** thêm mục giỏ dùng lại ảnh có sẵn: `tray.tray_day` (`mat-troi-cho-anh-sang-va-hoi-am` `explore_light`), `tray.tray_night` (`night_sky_card` bài này). Sáu thẻ giữ nguyên mục ảnh; riêng `tray.tray_school` sửa `alt` thành "Children walking outside, from behind" · "Các bạn nhỏ đi bộ ngoài trời, nhìn từ phía sau". Không khoá ảnh nào bỏ (ba khoá nhóm cũ không có ảnh). Không cần ảnh mới.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), sau khi đổi giỏ; chốt sau khi chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `night_sky_card` trăng trên thị trấn | thẻ thưởng, giỏ "Awake at night" | 2 |
  | `mat-troi-cho-anh-sang-va-hoi-am/explore_light` | giỏ "Awake by day" | 1 |
  | `explore_owl` cú | Học, thẻ, w2, q3, q6, từ `owl` | 6 (không do giỏ; quá từ trước, SK-077) |
  | `explore_day`, `explore_night` hình vẽ ngôi nhà | Học, q1, q2 hay q5, từ `day` / `night` | 4 mỗi hình (không dùng ở Chơi; quá từ trước, SK-077) |
  | `tray_bat`, `tray_rooster` (w1 Discoverer), `q4_butterfly`, `tray_school` | thẻ, cộng từ `awake` / q3 / q3 / q4 | 2 mỗi ảnh |
  | `tray_firefly_item` đom đóm | thẻ | 1 |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (day, night). Chơi `sort_into_groups` (SK-071 bước 2, 29/11): hai giỏ (`tray_day`, `tray_night`, theo thứ tự mở), sáu thẻ (ba, ba), không món bẫy. Khởi động `true_false` (w1 Đúng), `single_choice` (w2, hai lựa chọn). Quiz `single_choice` (q1 hai lựa chọn; q3, q4 ba lựa chọn), `true_false` (q2 Đúng, q5 Sai, q6 Sai). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`everyone_sleeps_at_night`).
- **Key món khác key nhóm:** `tray_owl_item`, `tray_bat_item`, `tray_firefly_item` giữ tên cũ (bài 5 trỏ `tray_firefly_item`); nhóm nay là `tray_day`, `tray_night`.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Awake by day" mở; chạm Con cú → thẻ về kệ, đọc `feedback` ("Big eyes help it see in the dark."); chạm Gà trống, Con bướm, Đi bộ ngoài trời → giỏ đóng, giỏ "Awake at night" mở; chạm Con cú, Con dơi, Đom đóm → `done` và mũi tên sang Quiz.
- *(Lịch sử, khay SK-072 trước 29/11: Con cú, Con dơi, Đom đóm → `balanced`; kéo Gà trống, Con bướm hay Đi bộ ban ngày vào khay → bị từ chối, đọc `has_limited`.)*
- **Khởi động trỏ:** w1 → bài 1 của chủ đề này; w2 → `chuoi-thuc-an/con-vat-kiem-an-the-nao` (đã có id).
- **Hình vẽ:** hai mục `own` trong `content/images/explorer/bau-troi-ngay-va-dem/ngay-va-dem.json`.
- **Từ EN có thể ngoài Starters/Movers:** awake, dusk, fireflies, glow, hoots, mosquito net, furry, flyer, daylight. Nghe thử giọng VI đọc "lập loè", "chập tối", "nghe ngóng".
