---
id: f5cbd4a2-14f2-4d55-b052-343b4c23df39
topic: bau-troi-ngay-va-dem
slug: cac-vi-sao
order: 5
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: The stars
vi: Các vì sao
> Giữ đúng tên bài 5 ở `content/syllabus.json` và bảng Phần B của SK-061. `id` để trống.

## Mục tiêu
en: I can say what stars look like.
vi: Em kể được các vì sao trông thế nào.
> Trạng thái: nháp do AI soạn, chưa duyệt. Lô SK-163 (11/12/2026): soi theo rubric K1–K16 ngưỡng Explorer, sửa chữ vòng 1. Ticket gốc SK-061.
> Ý của SK-061: đêm trời quang thấy nhiều sao lấp lánh; ở quê thấy nhiều sao hơn ở phố nhiều đèn; sao trông nhỏ vì ở rất xa (chỉ mô tả khoảng cách, khuyến nghị 1). Không nói sao là "mặt trời ở xa", không chòm sao, Ngân Hà, sao băng, Sao Mai, Sao Hôm (Discoverer #7, Scientist #2).
> Chữ "vì sao" chỉ xuất hiện trong "các vì sao", "những vì sao" (SK-061 khuyến nghị 1, lưu ý khi grep).

## Ý chính
1.en: On clear nights, we see many stars.
1.vi: Đêm trời quang, mình thấy nhiều sao.
2.en: Stars twinkle and look very small.
2.vi: Sao lấp lánh và trông rất nhỏ.
3.en: Stars are big, but very far away.
3.vi: Sao rất to, nhưng ở rất xa.
> Từ cụ thể tới trừu tượng: điều bé thấy (nhiều sao), cách sao trông ra sao (lấp lánh, nhỏ), rồi một ý bé phải tin bằng lời (sao to nhưng ở rất xa). Ý ba sửa `stars_are_tiny`; EN không có "because", VI không có "vì".
> K1–K16 (SK-163, 11/12): K1 Đ (ô đầu `explore_starry`, trời sao quen); K3 nghi nhẹ ở ô Twinkle (tên đứng cùng câu với tả "look very small", hình tĩnh không thấy lấp lánh; `fact` đỏ, xanh và ví dụ bỏ): giữ, ghi `> K3:` nếu tester đồng ý; K4 Đ (ô Very far nay có so sánh máy bay bé tí ở `fact`, `> [CẦN KIỂM]`); K5 Đ (mạch nhiều sao, lấp lánh và nhỏ, xa, đèn phố); K8, K9 Đ; K10 Đ (q5 "clouds hide the stars" nay ở `fact` ô Starry night; q6 hint "plane" nay đã dạy ở `fact` ô Very far); K11 Đ (0 phủ định; q4 pháo hoa và sao cùng "đốm sáng đêm": tester mở hình); K12 Đ; K13 Đ, q6 `> K13 miễn`; K14 máy 2 (twinkle, starry night), `flicker`, `stargazing` bỏ, `countryside` chữ thường; K15 Đ; K16 Đ (bỏ "thousands" ở thẻ thưởng).
> Ghép với ô Học (`KeyPointPictures.match`): ý 1 → Starry night (clear, night, star), ý 2 → Twinkle (star, twinkl, look, small), ý 3 → Very far (star, big, far, away). Ô City lights không ghép.
> [CẦN KIỂM] Sao rất to (nhiều sao to hơn Mặt Trời) nhưng ở rất xa.

## Khởi động

> Ba câu: w1 ôn bài trước (trăng lưỡi liềm, mốc "hôm trước"); w2 ôn bài 3 (lên đèn sau khi Mặt Trời lặn, cách một bài); w3 ôn bài 1 (an toàn mắt, cách bốn bài, mốc "khoảng một tuần" như `warmup.week`).

### w1
id: a772809e-82a3-43a9-a7fa-4be6a61c276f
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: bau-troi-ngay-va-dem/mat-trang-doi-hinh
> ôn bài bau-troi-ngay-va-dem/mat-trang-doi-hinh, ô Thin Moon ("A thin Moon looks curved, like a smile.")
prompt.en: Which one is a thin Moon?
prompt.vi: Đâu là trăng lưỡi liềm?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for a curve, like a banana.
hint.vi: Em tìm hình cong cong như quả chuối nhé.
explanation_correct.en: Yes! Some nights, the Moon is thin.
explanation_correct.vi: Đúng rồi! Có đêm, trăng mảnh như vậy.
explanation_wrong.en: The answer is the curved, thin Moon.
explanation_wrong.vi: Đáp án là vầng trăng cong và mảnh.
> Ôn ô Thin Moon bài 4. Hai ảnh chụp đã gặp. `alt` đáp án ("A bright curve of light") không có chữ "thin", "Moon".

#### option w1_full
correct: false
feedback.en: This Moon is round and bright.
feedback.vi: Vầng trăng này tròn và sáng.
label.en: full Moon
label.vi: trăng tròn
image.brief: Dùng lại hình `explore_full` ở bài `bau-troi-ngay-va-dem/mat-trang-doi-hinh`. Từ khoá tìm ảnh (EN): full moon over trees
image.alt.en: A bright white disc in a dark sky
image.alt.vi: Đĩa trắng sáng trên trời tối

#### option w1_crescent
correct: true
label.en: thin Moon
label.vi: trăng lưỡi liềm
image.brief: Dùng lại hình `explore_crescent` ở bài `bau-troi-ngay-va-dem/mat-trang-doi-hinh`. Từ khoá tìm ảnh (EN): crescent moon twilight
image.alt.en: A bright curve of light
image.alt.vi: Vệt sáng cong cong trên trời

### w2
id: ef16c06c-9084-4ffb-8b21-97767f5677a1
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: bau-troi-ngay-va-dem/mat-troi-moc-mat-troi-lan
> ôn bài bau-troi-ngay-va-dem/mat-troi-moc-mat-troi-lan, ô Lights on ("After sunset, the streetlights come on.")
prompt.en: Streetlights come on at sunrise.
prompt.vi: Đèn đường bật sáng lúc Mặt Trời mọc.
image.brief: Dùng lại hình `explore_lights` ở bài `bau-troi-ngay-va-dem/mat-troi-moc-mat-troi-lan`. Từ khoá tìm ảnh (EN): streetlights dusk street
image.alt.en: Yellow lamps under a purple sky
image.alt.vi: Đèn vàng dưới trời tím
answer: false
hint.en: Think of the sky as it gets dark.
hint.vi: Em nghĩ tới lúc trời tối dần nhé.
explanation_correct.en: Streetlights come on after sunset.
explanation_correct.vi: Đèn đường bật sáng sau khi Mặt Trời lặn.
explanation_wrong.en: This is false. They glow in the evening.
explanation_wrong.vi: Câu này sai. Đèn đường sáng lúc chiều tối.
feedback_true.en: This purple sky comes at day's end.
feedback_true.vi: Trời tím thế này là lúc cuối ngày.
> Ôn ô Lights on bài 3. Lượt 2 (tester n1): đổi sang câu khẳng định đáp án Sai; `explanation_correct` đứng một mình.

### w3
id: 79995c45-6826-43a9-bbee-90050e3a55a4
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: bau-troi-ngay-va-dem/mat-troi-cho-anh-sang-va-hoi-am
> ôn bài bau-troi-ngay-va-dem/mat-troi-cho-anh-sang-va-hoi-am, ô Keep eyes safe ("Never look right at the Sun.")
prompt.en: Bright sunshine can hurt our eyes.
prompt.vi: Nắng chói có thể làm đau mắt mình.
image.brief: Dùng lại hình `explore_safe` ở bài `bau-troi-ngay-va-dem/mat-troi-cho-anh-sang-va-hoi-am`. Từ khoá tìm ảnh (EN): child sun hat walking from behind
image.alt.en: A child in a sun hat, from behind
image.alt.vi: Bạn nhỏ đội nón, nhìn từ phía sau
answer: true
hint.en: Think of a very sunny day.
hint.vi: Em nhớ một ngày nắng rất gắt nhé.
explanation_correct.en: Yes! Never look right at the Sun.
explanation_correct.vi: Đúng rồi! Không bao giờ nhìn thẳng vào Mặt Trời.
explanation_wrong.en: This is true. Keep your eyes safe.
explanation_wrong.vi: Câu này đúng. Em giữ an toàn cho mắt nhé.
feedback_false.en: This child wears a hat in the sun.
feedback_false.vi: Bạn nhỏ này đội nón khi ra nắng.
> Ôn ý chính ba bài 1 (an toàn mắt) bằng một câu Đúng, khác câu q6 bài 1 (`safe_to_look_at_sun`, Sai). Mốc khoảng một tuần (cách bốn bài).

## Học

> Câu hỏi trục: What do stars look like? · Các vì sao trông thế nào?
> Bốn ô: ba ảnh chụp và ô Very far là hình vẽ giấy cắt (lượt 3) người lớn và em nhỏ ngắm sao (chụp từ phía sau) và câu "go stargazing with a grown-up" (SK-061 khuyến nghị 3: chỉ là ví dụ ô Học, không thành câu quiz).
> SK-070 lô 4 (27/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Câu q5 (DOK 2, "We see stars best on cloudy nights.") trước có ví dụ hai ô Starry night ("clouds can hide the stars"); nay bé suy từ câu chính ô đó ("On clear nights, the sky fills with stars.") và gợi ý (mây che Mặt Trời, ý đã học ở *Thời tiết và các mùa*). Câu q3 (ở đâu thấy nhiều sao hơn) dựa vào câu chính ô City lights ("City lights hide many stars."); ví dụ "in the countryside, we see more" nay chỉ nghe ở `explanation_correct`. Câu q4, q6 dựa vào câu chính ô Very far; `fact` không nói thêm to, xa (Quyết định 26). Lời dặn "go stargazing with a grown-up" (ví dụ ba ô Very far) chuyển vào `fact` ô Night sky bài 6 (một lần trong chủ đề; PM xác nhận 27/11, Quyết định 47: bài 5 không có lời dặn, hình ô đã có người lớn đi cùng). Bảng hệ quả ở SK-070 mục "Content-editor lô 4".
> Chữ cần dạy trước khi hỏi (trước SK-070): "on clear nights", "clouds can hide the stars" (q1, q5) ở ô Starry night; "twinkle" (q2) ở ô Twinkle; "far things look small" (q4, q6) ở ô Very far; "in the countryside, we see more" (q3) ở ô City lights.

### explore
id: 6466eb30-6954-4542-9d87-00657cffa5a3
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_starry
label.en: Starry night
label.vi: Đêm đầy sao
color: cham
sentence.en: On clear nights, the sky fills with stars.
sentence.vi: Đêm trời quang, bầu trời đầy sao.
fact.en: Clouds can hide the stars.
fact.vi: Mây có thể che khuất các vì sao.
> K10 (SK-163): `fact` cũ ("Stars are still there in the daytime.") bỏ; q5 ("We see stars best on cloudy nights.") cần "mây che sao" ở chỗ app đọc, trước chỉ ở ví dụ hai (không đọc khi ô có `fact`). Ý "sao vẫn có ban ngày" không còn ở bài; dòng nguồn Caltech, NASA ở trên là của câu cũ.
> Đã kiểm E2 (nguồn đã dẫn) Ban ngày sao vẫn ở trên trời, chỉ là ánh sáng Mặt Trời làm bầu trời quá sáng nên mình không thấy. Nguồn (đã mở 27/11): Caltech IPAC, Cool Cosmos, "Why do stars only come out at night?", https://coolcosmos.ipac.caltech.edu/ask/212-Why-do-stars-only-come-out-at-night- ("The stars are in the sky both day and night." · "During the day our star, the Sun, makes our sky so bright that we cannot see the much dimmer stars."); NASA Goddard Space Flight Center, Cosmicopia (bản lưu), https://science.gsfc.nasa.gov/attic/cosmicopia.gsfc.nasa.gov/qa_star.html ("…because the sky is so bright (due to the Sun being bright), other stars are not visible."). Không tìm thấy trang Royal Museums Greenwich; StarDate 403. Khớp, không đổi câu. Câu không nói vì sao không thấy (không "because"; không nói Mặt Trời là ngôi sao, Discoverer #7).
> Ảnh ô là trời đêm đầy sao trên rặng cây; câu nói điều ảnh không thấy (ban ngày), không trái ảnh. Không chữ "cloudy", "best" của câu q5 (DOK 2), không nói to nhỏ, xa gần (q6 `stars_are_tiny`). Không trùng `fact` thẻ `starry_sky_card` ("On dark nights, we see thousands of stars."). Không chép ví dụ ("stars come out after sunset", "clouds can hide the stars", "darker nights show more stars"). Câu chính tám từ, `fact` sáu từ (chữ in mười bốn). Từ ngoài: "daytime" (từ của chủ đề, bài 2).
image.brief: [ảnh] Bầu trời đêm đầy sao trên một vùng quê: rặng cây, mái nhà hay đồi thấp in đen ở mép dưới, phía trên là rất nhiều chấm sao trắng; không thấy dải Ngân Hà rõ, không vệt sao băng, không chòm sao nối nét, không vệt sao xoay tròn (ảnh phơi sáng lâu); không người, không đèn lớn, không chữ. Ảnh ngang có khoảng trống (khung vuông ở Học và kệ Chơi, thẻ ba lựa chọn 5:2 câu q1, thẻ hai lựa chọn 17:10 câu q3, khung 4:3 câu q6, thẻ từ 2:1). Từ khoá tìm ảnh (EN): starry night sky countryside; night sky stars trees silhouette; stars over village
image.alt.en: Countless dots of light above trees
image.alt.vi: Vô số chấm sáng phía trên rặng cây
examples.1.en: stars come out after sunset
examples.1.vi: sao hiện ra sau khi Mặt Trời lặn
examples.2.en: clouds can hide the stars
examples.2.vi: mây có thể che khuất các vì sao
examples.3.en: darker nights show more stars
examples.3.vi: đêm càng tối, càng thấy nhiều sao
> Hình gốc của chủ đề (kệ, câu q1, q3, q6, từ `twinkle`, `countryside`). `alt` không có chữ "star", "sky", "see" vì câu q1, q3 có đáp án là ảnh này.
> Không Ngân Hà trong ảnh (chữ cấm "Ngân Hà", "galaxy"; bé dễ hỏi, ngoài phạm vi).

#### group explore_twinkle
label.en: Twinkle
label.vi: Lấp lánh
color: vang_hoe
sentence.en: Stars twinkle and look very small.
sentence.vi: Sao lấp lánh và trông rất nhỏ.
fact.en: Stars can look red or blue.
fact.vi: Có ngôi sao trông hơi đỏ hay hơi xanh.
> Đã kiểm E2 (nguồn đã dẫn) Nhìn bằng mắt thường, vài ngôi sao sáng có màu hơi đỏ (sao Betelgeuse), hơi xanh trắng (sao Rigel); sao có nhiều màu. Nguồn (đã mở 27/11, mở lại 27/11 sau khi đổi chữ EN, vẫn có chữ): Washington State University, Ask Dr. Universe, "Stars: what color are they?", https://askdruniverse.wsu.edu/2016/11/28/stars-what-color-are-they/ ("At first the stars looked white, but when I looked closer I noticed some appeared more blue and red."); The Open University, OpenLearn, "The colour of stars", https://www.open.edu/openlearn/science-maths-technology/astronomy/the-colour-stars ("some will appear slightly redder and others slightly bluer, for instance."). NASA Science "Stars" không nói màu; không tìm thấy trang Royal Museums Greenwich mở được. Khớp, không đổi câu. Câu không nói vì sao có màu (nhiệt độ sao, chữ cấm của brief lô 4).
> Ảnh ô là nhiều chấm sáng trên nền tím thẫm, ảnh không thấy rõ màu từng sao: câu nói điều em thấy ngoài đời khi nhìn kỹ (luật 7). Không chép ví dụ ("some stars look brighter", "they look like dots of light", "their light seems to flicker"). Không nói to nhỏ (q6, Quyết định 26), không chữ "far up", "light" của câu q4. Câu chính sáu từ, `fact` sáu từ (chữ in mười hai). Từ ngoài: không.
> Đổi EN 27/11 (tester lô 4, Nên sửa 4 và Ghi chú 8): bản trước "Some stars look a little red or blue." chung ba chữ liền "some stars look" với ví dụ một, và đặt chữ "little" cạnh "stars" ngay trước câu q6 `stars_are_tiny` ("Stars are tiny, like little sparkles."). EN mới bỏ cả hai; "can" giữ nghĩa "có sao, không phải mọi sao" của nguồn (WSU "some appeared more blue and red"). VI giữ nguyên "Có ngôi sao trông hơi đỏ hay hơi xanh." (không có chữ "bé", "nhỏ" của q6 VI; "hơi" sát OpenLearn "slightly redder … slightly bluer"); VI nói hẹp hơn EN một chút ("hơi"), cùng loại ghi chú 9 của tester lô 4. Chỉ sinh lại một clip (`fact` EN). Nguồn không đổi.
image.brief: [ảnh] Nhiều ngôi sao sáng trên nền trời đêm tím thẫm (ảnh lượt 4: "The Stars At Night Are Big And Bright", cắt lấy phần trời đầy sao; `alt` cũ "A few bright dots on dark blue" đổi theo ảnh, bỏ chữ "sky" vì câu q4 hỏi "…in the sky?"), không thấy mặt đất hay chỉ một mép cây rất nhỏ; sao là chấm sáng tròn, có thể có tia sáng nhỏ quanh sao sáng nhất; không trăng, không vệt sao băng, không chòm sao nối nét, không chữ. Ảnh vuông hoặc ngang (khung vuông ở Học và kệ Chơi, khung 4:3 câu q2, thẻ ba lựa chọn 5:2 câu q4 và bài 6 q5, thẻ từ 2:1). Từ khoá tìm ảnh (EN): bright stars night sky; few stars dark blue sky; stars close up sky
image.alt.en: Bright dots on dark purple
image.alt.vi: Chấm sáng trên nền tím thẫm
examples.1.en: some stars look brighter
examples.1.vi: có ngôi sao trông sáng hơn
examples.2.en: they look like dots of light
examples.2.vi: sao trông như những chấm sáng
examples.3.en: their light seems to shake
examples.3.vi: ánh sao như rung rinh
> Hình gốc của chủ đề (kệ, câu q2, q4, từ `star`; bài 6 q5). `alt` không có chữ "sky", "far", "light" vì câu q4 hỏi "Which light is far up in the sky?" và đáp án là ảnh này.
> Câu chính nói "look very small" (trông nhỏ); ô sau sửa thành "big, but very far away". Không giải thích vì sao sao lấp lánh (không khí, Scientist).
> [CẦN KIỂM] Sao lấp lánh khi nhìn bằng mắt thường.

#### group explore_far
label.en: Very far
label.vi: Rất xa
color: nau_dat
sentence.en: Stars are big, but very far away.
sentence.vi: Sao rất to, nhưng ở rất xa.
fact.en: A plane high up looks tiny, too.
fact.vi: Chiếc máy bay bay cao cũng trông bé tí.
> K4, K10 (SK-163): `fact` cũ ("Wait a while, and you see more stars.") không nói về xa; thay bằng so sánh đời thường cho ý rất xa: vật ở xa trông nhỏ, như máy bay trên cao. Q6 hint nhắc máy bay nên cần dạy ở đây.
> [CẦN KIỂM] So sánh mới: máy bay bay cao trông nhỏ vì ở xa; người chuyên môn xác nhận. Nguồn ở dòng "Đã kiểm E2" phía trên là của câu cũ.
> Đã kiểm E2 (nguồn đã dẫn) Mắt cần khoảng hai mươi tới ba mươi phút trong tối để quen bóng đêm; khi đó thấy được nhiều sao mờ hơn. Nguồn (đã mở 27/11): National Park Service, "Stargazing", https://www.nps.gov/articles/000/idkt_stargazing.htm ("it takes 20-30 minutes for the human eye to maximize its ability to see in very low light conditions." · "…best able to enjoy the dark night sky if you give your eyes plenty of opportunity to adapt"); NASA Science, "How to find good places to stargaze", https://science.nasa.gov/skywatching/how-to-find-good-places-to-stargaze/ ("Finally, allow time for your eyes to become dark adapted." · "It can take half an hour or more for your vision to become fully sensitive…"). Thêm: Royal Museums Greenwich, https://rmg.co.uk/stories/topics/astronomy-naked-eye ("Allow your eyes to adjust to the darkness for at least 15 minutes"). **Nới:** "see more stars" suy từ "mắt nhạy hơn trong tối", nguồn không nói nguyên văn; chấp nhận. Link RMG "beginners guide" cũ trả 404. Khớp, không đổi câu. Câu không nêu số phút.
> Khớp hình (người lớn và em nhỏ đứng ngắm sao). Câu chính là câu sửa `stars_are_tiny` có từ trước; `fact` không nói thêm to, xa (Quyết định 26, `_topic.md`: hai câu khoảng cách không nói thêm). Lời dặn "go stargazing with a grown-up" (ví dụ ba, `_topic.md` An toàn khuyến nghị 3) **không vào `fact` bài này**: hình đã có người lớn đi cùng, và lời dặn này đi vào `fact` ô Night sky bài 6 (một lần trong chủ đề; PM xác nhận 27/11, Quyết định 47). Không chép ví dụ một ("far things look small"), hai. Câu chính bảy từ, `fact` tám từ (chữ in mười lăm). Từ ngoài: không.
image.brief: [hình vẽ] Giấy cắt style E (designer vẽ 20/11 vì không có ảnh hợp lệ): một người lớn và một em nhỏ đứng hay ngồi cạnh nhau trên đồi cỏ hay sân nhà, ngước nhìn bầu trời đêm đầy sao, chụp từ phía sau, chỉ thấy dáng in đen; không thấy mặt, không đèn pin chiếu vào mắt, không kính thiên văn, không ống nhòm, không chữ. Có người lớn đi cùng (SK-061 khuyến nghị designer 6). Ảnh ngang có khoảng trống (khung vuông ở Học, thẻ từ 2:1; bài 6 ô Far away). Từ khoá tìm ảnh (EN): parent child stargazing silhouette; family looking at stars night; adult child night sky back view
image.alt.en: A grown-up and child gazing upward
image.alt.vi: Người lớn và em nhỏ ngước nhìn lên trời
examples.1.en: far things look small
examples.1.vi: vật ở xa trông nhỏ
examples.2.en: much farther away than the Moon
examples.2.vi: còn xa hơn Mặt Trăng rất nhiều
examples.3.en: watch the stars with a grown-up
examples.3.vi: ngắm sao cùng người lớn
> Ô sửa `stars_are_tiny` (chỉ mô tả khoảng cách). Ví dụ ba là câu an toàn "cùng người lớn" của bài 5 (SK-061 khuyến nghị 3).
> [CẦN KIỂM] Sao xa hơn Mặt Trăng rất nhiều.

#### group explore_city
label.en: City lights
label.vi: Đèn thành phố
color: gi_dong
sentence.en: City lights hide many stars.
sentence.vi: Đèn thành phố che khuất nhiều ngôi sao.
fact.en: Some parks keep their skies dark for stars.
fact.vi: Có những công viên giữ trời tối để ngắm sao.
> Đã kiểm E2 (nguồn đã dẫn) Có những công viên, khu bảo tồn được công nhận "nơi trời tối" (Dark Sky Places), hạn chế đèn để ngắm sao. Nguồn (đã mở 27/11): National Park Service, "Night Skies", https://www.nps.gov/subjects/nightskies/index.htm ("The National Park Service protects and restores natural night skies and nocturnal environments"); DarkSky International, "International Dark Sky Places", https://darksky.org/what-we-do/international-dark-sky-places/ (mở bằng trình duyệt: "The International Dark Sky Places program recognizes communities, parks, and protected areas committed to preserving natural darkness…"). Thêm: NPS Joshua Tree ("Joshua Tree is a designated International Dark Sky Park by DarkSky International."). Khớp, không đổi câu. G5: ví dụ chung thế giới, không tên nơi.
> Luật 7: ảnh ô là thành phố sáng đèn; câu nói nơi khác (công viên trời tối), cùng ý tên ô (đèn che sao). Không chép ví dụ ("in the countryside, we see more", "streetlights make the sky glow", "turn off lights to see more"); câu q3 (DOK 1, ở đâu thấy nhiều sao hơn) vẫn dựa vào câu chính ô này. Câu chính năm từ, `fact` tám từ (chữ in mười ba). Từ ngoài: "parks" (?).
image.brief: [ảnh] Một thành phố về đêm sáng rực đèn (nhà cao, đường phố), bầu trời phía trên sáng mờ màu cam xám, gần như không thấy ngôi sao nào; không biển hiệu, logo, chữ đọc được; không người rõ mặt. Ảnh ngang có khoảng trống (khung vuông ở Học, thẻ hai lựa chọn 17:10 câu q3, khung 4:3 câu w1 bài 6). Từ khoá tìm ảnh (EN): city night skyline glow sky; city lights night no stars; light pollution city sky
image.alt.en: A glowing city under an empty sky
image.alt.vi: Thành phố sáng đèn dưới bầu trời trống
examples.1.en: in the countryside, we see more
examples.1.vi: ở quê, mình thấy nhiều sao hơn
examples.2.en: streetlights make the sky glow
examples.2.vi: đèn đường làm bầu trời sáng mờ
examples.3.en: turn off lights to see more
examples.3.vi: tắt bớt đèn để thấy nhiều sao hơn
> Ý "ở quê thấy nhiều sao hơn ở phố nhiều đèn" (SK-061). Không giả định bé ở quê hay ở phố.
> [CẦN KIỂM] Ở nơi ít đèn thấy nhiều sao hơn nơi nhiều đèn (ô nhiễm ánh sáng).

### new_words
id: 90912034-843d-4080-8279-14dfc93c8c2e
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: star, twinkle

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): hai giỏ "Far away" · "Ở rất xa" (trời đầy sao, sao sáng, trăng tròn) và "Near us" · "Ở gần mình" (đom đóm, đèn đường, pháo hoa). Sáu thẻ, ba mỗi giỏ. Thẻ sai không vào giỏ; xếp hết sáu thẻ là xong.
> **Lệch luật "mỗi nhóm `required` một giỏ"** (PM chốt qua đêm, Duy xem lại, như *Sinh vật sống ở đâu?* bài một): ranh giới có ý của bài không nằm giữa sao và trăng (hai nhóm `required` cũ; nhóm trăng chỉ một thẻ, không có ảnh giỏ trăng khác), mà giữa thứ sáng ở rất xa và nhóm `limit` "Near us": ý chính ba "Stars are big, but very far away." và misconception `stars_are_tiny`. Vì vậy sao và trăng gộp thành giỏ "Far away", nhóm `limit` thành giỏ thật "Near us". Mọi thẻ có giỏ, không có món bẫy. Ba thẻ gần (đom đóm, pháo hoa trông như sao; đèn đường sáng ban đêm) là chỗ bé cần nghĩ.
> Ảnh giỏ: "Far away" dùng hình vẽ ô Học Very far (người lớn và em nhỏ ngước nhìn trời sao, `explore_far`): đúng ý chính ba, không giống thẻ nào. *(E2 29/11 tối: đổi sang ảnh chụp Mặt Trời mọc, xem dòng `>` ở giỏ.)* "Near us" dùng ảnh đèn lồng giấy tròn của bài 4 (`q1_lantern`; nhãn "Near us" · "Ở gần mình" chính là nhãn nhóm của đèn lồng ở khay bài 4 cũ): vật treo thấp, với tới được, khác đom đóm, đèn đường, pháo hoa. Không lấy ô City lights: thành phố sáng đèn gần giống thẻ đèn đường.
> Thứ tự giỏ: "Far away" mở trước (ý của bài; sao, trăng trên trời đêm dễ nhận), "Near us" là giỏ cuối. Lúc giỏ xa mở, chạm đom đóm hay pháo hoa thì thẻ về kệ và bé nghe `feedback` chỉ vào bãi cỏ, mái nhà, người bắn. Không thẻ nào thuộc cả hai giỏ.

### tray
id: 927966b9-74c7-424f-917a-7bcf2fd03da6
type: sort_into_groups
version: 1
prompt.en: Put each light in its basket.
prompt.vi: Em xếp mỗi thứ phát sáng vào đúng giỏ nhé.
messages.start.en: Is this light far away or near?
messages.start.vi: Ánh sáng này ở rất xa hay ở gần nhỉ?
messages.done.en: Great! Stars and the Moon are far away.
messages.done.vi: Tuyệt! Sao và trăng đều ở rất xa.
> `prompt` sáu từ, `start` bảy từ, `done` tám từ (đúng chữ `balanced` cũ; nói lại ý chính ba). Lời `has_limited` của khay SK-072 bỏ. Sinh lại clip `prompt`, `start` EN và VI; `done` cùng chữ `balanced` cũ.

#### group tray_far
label.en: Far away
label.vi: Ở rất xa
color: cham
image.brief: Dùng lại hình `explore_sunrise` ở bài `bau-troi-ngay-va-dem/mat-troi-moc-mat-troi-lan`. Từ khoá tìm ảnh (EN): misty sunrise rice field
image.alt.en: A pink sky over the fields
image.alt.vi: Trời hồng trên cánh đồng
> **E2 29/11 tối (PM chốt sau E1 mục 5; tester SK-071 E1e mục 5):** ảnh giỏ cũ là hình vẽ ô Học Very far (`explore_far`) đứng giữa sáu thẻ ảnh chụp. Đổi sang **ảnh chụp có sẵn** Mặt Trời mọc trên cánh đồng sương (ô Học bài 3): Mặt Trời là thứ phát sáng ở rất xa bé đã học (bài 1, bài 3; bài 6 ô Far away "The Sun, Moon and stars are very far."), khác hẳn ba thẻ giỏ này (trời sao, sao sáng, trăng tròn: đều là ảnh đêm). Designer: mục `tray.tray_far` → `same_as` `learn.explore.explore_sunrise` của `bau-troi-ngay-va-dem/mat-troi-moc-mat-troi-lan` (crop vuông). Không cần `tts`. Hai ảnh giỏ nay cùng là ảnh chụp.

#### group tray_near
label.en: Near us
label.vi: Ở gần mình
color: do_son
image.brief: Dùng lại hình `q1_lantern` ở bài `bau-troi-ngay-va-dem/mat-trang-doi-hinh`. Từ khoá tìm ảnh (EN): round paper lantern glowing night
image.alt.en: A round paper lantern
image.alt.vi: Chiếc đèn lồng giấy tròn
> Hai nhãn cùng dạng chỉ nơi ("Far away / Near us" · "Ở rất xa / Ở gần mình"), không gọi tên thẻ. "Near us" giữ đúng chữ nhóm cũ, ô Học bài 6 (một ý một nhãn); VI "Ở rất xa" thêm chữ "Ở" để cùng dạng với "Ở gần mình" (ô Học bài 5 là "Very far" · "Rất xa", bài 6 "Far away" · "Rất xa"). Màu: `cham` như nhóm sao cũ, `do_son` giữ như nhóm "Near us". Khoá `tray_near` giữ; khoá nhóm cũ `tray_stars`, `tray_moon` bỏ.
> *(Trước E2:)* Hai ảnh giỏ khác loại hình (hình vẽ `explore_far`, ảnh chụp đèn lồng), kệ thẻ toàn ảnh chụp (như *Cơ thể của em* bài hai, bài bốn). Từ E2 29/11 tối: giỏ "Far away" là ảnh chụp Mặt Trời mọc, cả hai giỏ và sáu thẻ đều là ảnh chụp.

#### item tray_starry
label.en: Starry sky
label.vi: Trời đầy sao
group: tray_far
image.brief: Dùng lại hình `explore_starry`. Từ khoá tìm ảnh (EN): starry night sky countryside
image.alt.en: Countless dots of light above trees
image.alt.vi: Vô số chấm sáng phía trên rặng cây
feedback.en: Could you climb up and touch them?
feedback.vi: Em trèo lên có chạm được chúng không?

#### item tray_bright_stars
label.en: Bright stars
label.vi: Sao sáng
group: tray_far
image.brief: Dùng lại hình `explore_twinkle`. Từ khoá tìm ảnh (EN): bright stars night sky
image.alt.en: Bright dots on dark purple
image.alt.vi: Chấm sáng trên nền tím thẫm
feedback.en: Are they higher than every roof?
feedback.vi: Chúng có cao hơn mọi mái nhà không?

#### item tray_full_moon
label.en: Full Moon
label.vi: Trăng tròn
group: tray_far
image.brief: Dùng lại hình `explore_full` ở bài `bau-troi-ngay-va-dem/mat-trang-doi-hinh`. Từ khoá tìm ảnh (EN): full moon over trees
image.alt.en: A bright white disc in a dark sky
image.alt.vi: Đĩa trắng sáng trên trời tối
feedback.en: Look! Is it higher than the clouds?
feedback.vi: Em nhìn xem, nó có cao hơn cả mây không?

#### item tray_fireflies
label.en: Fireflies
label.vi: Đom đóm
group: tray_near
image.brief: Dùng lại hình `tray_firefly_item` ở bài `bau-troi-ngay-va-dem/ngay-va-dem`. Từ khoá tìm ảnh (EN): fireflies glowing night grass
image.alt.en: Tiny glowing lights over the grass
image.alt.vi: Những đốm sáng nhỏ trên bãi cỏ
feedback.en: Look! They fly just above the grass.
feedback.vi: Em nhìn xem, chúng bay ngay trên bãi cỏ.
> Thẻ trông giống sao (nhiều đốm sáng nhỏ trong đêm), nhưng bay sát bãi cỏ.

#### item tray_streetlights
label.en: Streetlights
label.vi: Đèn đường
group: tray_near
image.brief: Dùng lại hình `explore_lights` ở bài `bau-troi-ngay-va-dem/mat-troi-moc-mat-troi-lan`. Từ khoá tìm ảnh (EN): streetlights dusk street
image.alt.en: Yellow lamps under a purple sky
image.alt.vi: Đèn vàng dưới trời tím
feedback.en: Look at the poles along the road.
feedback.vi: Em nhìn những cột đèn dọc con đường nhé.

#### item tray_fireworks
label.en: Fireworks
label.vi: Pháo hoa
group: tray_near
image.brief: [ảnh] Pháo hoa nở trên trời đêm, vài chùm sáng nhiều màu, thấy mép mái nhà hay hàng cây phía dưới để biết pháo ở gần; không người, không đám đông, không chữ, không biển hiệu. Ảnh vuông hoặc ngang có khoảng trống (thẻ Chơi vuông, thẻ ba lựa chọn 5:2 câu q1). Từ khoá tìm ảnh (EN): fireworks night sky; colorful fireworks over trees
image.alt.en: Bursts of coloured sparks
image.alt.vi: Những chùm tia lửa nhiều màu
feedback.en: People shoot these up from the ground.
feedback.vi: Người ta bắn pháo hoa lên từ dưới đất.
> Thẻ trông giống sao (sáng trên trời đêm), nhưng do người bắn lên, ở gần. Hình gốc của bài (câu q1; Discoverer `he-mat-troi/sao-choi-thien-thach-va-sao-bang` trỏ tới): giữ là thẻ, khoá không đổi.
> `feedback` sáu tới tám từ EN, không chứa chữ của tên giỏ đúng ở EN lẫn VI (thẻ giỏ xa không có "far", "away", "xa"; thẻ giỏ gần không có "near", "us", "gần", "mình"). Ở chế độ từng giỏ một, chỉ ba thẻ giỏ gần có thể bị từ chối (lúc giỏ xa mở); câu của ba thẻ giỏ xa dùng khi chế độ khác cần ("climb up and touch" gần ví dụ ô Far away bài 6 "we can never reach them"; "higher than every roof" như gợi ý câu q4).
> Không khoá ảnh nào bỏ: sáu thẻ giữ nguyên (`tray_fireworks` là hình gốc, Discoverer trỏ tới).

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format: `single_choice` (q1, q4, q6 ba lựa chọn; q3 hai lựa chọn), `true_false` (q2 Đúng, q5 Sai). SK-193 (22/12).
> Loại hình: toàn ảnh chụp. q1, q3, q4 lựa chọn đều đã gặp ở Học hay kệ Chơi.

### q1
id: 17e701df-5705-4f28-84ba-957c2730b2c5
format: single_choice
version: 1
dok: 1
> dựa trên ô Starry night ("On clear nights, the sky fills with stars."; hình trời sao)
prompt.en: Which picture shows a starry sky?
prompt.vi: Hình nào là bầu trời đầy sao?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for many dots high above.
hint.vi: Em tìm thật nhiều chấm sáng ở tít trên cao nhé.
explanation_correct.en: Yes! Clear nights show many stars.
explanation_correct.vi: Đúng rồi! Đêm trời quang có rất nhiều sao.
explanation_wrong.en: The answer is the sky full of stars.
explanation_wrong.vi: Đáp án là bầu trời đầy sao.
> DOK 1: nhận ra trời sao (ô Starry night). Đom đóm, pháo hoa là lựa chọn sai gần (cũng sáng ban đêm), bé đã gặp ở kệ.

#### option q1_fireflies
correct: false
feedback.en: Fireflies glow just above the grass.
feedback.vi: Đom đóm lập loè ngay trên bãi cỏ.
label.en: fireflies
label.vi: đom đóm
image.brief: Dùng lại hình `tray_firefly_item` ở bài `bau-troi-ngay-va-dem/ngay-va-dem`. Từ khoá tìm ảnh (EN): fireflies glowing night grass
image.alt.en: Tiny glowing lights over the grass
image.alt.vi: Những đốm sáng nhỏ trên bãi cỏ

#### option q1_starry
correct: true
label.en: starry sky
label.vi: trời đầy sao
image.brief: Dùng lại hình `explore_starry`. Từ khoá tìm ảnh (EN): starry night sky countryside
image.alt.en: Countless dots of light above trees
image.alt.vi: Vô số chấm sáng phía trên rặng cây

#### option q1_fireworks
correct: false
feedback.en: People make fireworks for festivals.
feedback.vi: Người ta bắn pháo hoa vào ngày lễ.
label.en: fireworks
label.vi: pháo hoa
image.brief: Dùng lại hình `tray_fireworks`. Từ khoá tìm ảnh (EN): fireworks night sky
image.alt.en: Bursts of coloured sparks
image.alt.vi: Những chùm tia lửa nhiều màu

### q2
id: 58300328-321b-488f-846d-cb0fc401906c
format: true_false
version: 2
dok: 1
> dựa trên ô Twinkle (`fact` "Stars can look red or blue.")
> SK-193 (22/12): đổi từ câu chép câu Học.
prompt.en: Stars can have different colours.
prompt.vi: Các ngôi sao có thể khác màu nhau.
image.brief: Dùng lại hình `explore_twinkle`. Từ khoá tìm ảnh (EN): bright stars night sky
image.alt.en: Bright dots on dark purple
image.alt.vi: Chấm sáng trên nền tím thẫm
answer: true
hint.en: Think of stars on a clear night.
hint.vi: Em nhớ lại những ngôi sao đêm trời quang nhé.
explanation_correct.en: Yes! Some look red, some look blue.
explanation_correct.vi: Đúng rồi! Có sao đỏ, có sao xanh.
explanation_wrong.en: This is true. Some stars look red.
explanation_wrong.vi: Câu này đúng. Có ngôi sao trông đỏ.
feedback_false.en: Some stars look red or blue.
feedback_false.vi: Có ngôi sao trông đỏ hoặc xanh.
> DOK 1: nhớ lại `fact` ô Twinkle.

### q3
id: 08ea113c-83ce-4722-96af-a4002e5405f8
format: single_choice
version: 1
dok: 1
> dựa trên ô City lights ("City lights hide many stars."; hình thành phố không sao)
prompt.en: Where do we see more stars?
prompt.vi: Ở đâu mình thấy nhiều sao hơn?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of where nights are darkest.
hint.vi: Em nghĩ xem ở đâu đêm tối nhất nhé.
explanation_correct.en: Yes! The countryside has fewer bright lights.
explanation_correct.vi: Đúng rồi! Ở quê ít đèn sáng hơn.
explanation_wrong.en: The answer is the dark countryside sky.
explanation_wrong.vi: Đáp án là bầu trời đêm ở quê.
> DOK 1: nhớ lại ô City lights (ví dụ một). Hai lựa chọn khác rõ: đồng quê tối dưới trời sao, phố sáng đèn dưới trời trống. `alt` đáp án không có chữ "see", "more", "stars".
> Lượt 2 (tester n4): hai ảnh **mới**, khác `explore_starry` (đáp án câu q1) và `explore_city`, để bé không chọn lại đúng ảnh của câu q1; hai ảnh cùng mới nên đáp án không là ảnh mới duy nhất.

#### option q3_town
correct: false
feedback.en: Bright lights hide stars in the city.
feedback.vi: Ở phố, đèn sáng che khuất các vì sao.
label.en: town at night
label.vi: phố về đêm
image.brief: [ảnh] Một dãy phố nhỏ hay thị trấn về đêm, nhà thấp sáng đèn, đèn đường dọc phố, bầu trời phía trên sáng mờ màu cam xám, không thấy ngôi sao nào; khác `explore_city` (không nhà cao tầng, chụp ngang tầm phố); không biển hiệu, logo, chữ đọc được, không biển số xe, không người rõ mặt. Ảnh ngang (thẻ hai lựa chọn 17:10). Từ khoá tìm ảnh (EN): small town street night lights; town night sky glow; street at night orange sky
image.alt.en: A bright street under a hazy sky
image.alt.vi: Dãy phố sáng đèn dưới trời mờ

#### option q3_countryside
correct: true
label.en: countryside sky
label.vi: trời đêm ở quê
image.brief: [ảnh] Một cánh đồng hay mái nhà tranh, nhà nhỏ ở quê tối đèn dưới bầu trời đêm nhiều sao; cảnh đất chiếm khoảng một phần ba dưới khung; khác `explore_starry` (cảnh khác, góc khác); không dải Ngân Hà rõ, không vệt sao băng, không chòm sao nối nét, không người, không chữ. Ảnh ngang (thẻ hai lựa chọn 17:10). Từ khoá tìm ảnh (EN): starry sky over farmland; stars over rural house night; night sky field stars
image.alt.en: A dark field under twinkling dots
image.alt.vi: Cánh đồng tối dưới những chấm lấp lánh

### q4
id: bffd5b10-4a36-4a00-918a-7842ad3835ad
format: single_choice
version: 2
dok: 2
> dựa trên ô Very far (`fact` "A plane high up looks tiny, too.")
> SK-193 (22/12): đổi điều được hỏi (nhường ý sao trông bé cho câu q6). Các dòng `>` cũ là lịch sử.
prompt.en: Which big thing looks tiny up high?
prompt.vi: Thứ gì to mà lên cao trông bé xíu?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think what carries people through clouds.
hint.vi: Em nghĩ xem cái gì chở người qua mây nhé.
explanation_correct.en: Yes! It is big, but far up.
explanation_correct.vi: Đúng rồi! Nó to mà ở tít trên cao.
explanation_wrong.en: The answer is the plane. It is far up.
explanation_wrong.vi: Đáp án là máy bay. Nó ở tít trên cao.
> **E2 29/11 tối (SK-082 danh sách Quiz Explorer, #10 5·q4):** câu cũ "Which light is far up in the sky?" (ý 5.3; ý này còn ở câu q6 và Chơi) thay bằng câu hỏi ý chính hai (5.2, trước chỉ có câu DOK 1 q2). Cùng ô, SC, DOK 2; `## Lộ trình` khoá câu 5 (TF) và câu 6, không khoá ô này. Lựa chọn đom đóm đổi sang pháo hoa (đom đóm cũng là chấm sáng nhỏ: hai đáp án). Câu thay, giữ `id` cũ của ô (gắn lại 29/11 đêm), cần `tts` `prompt`, `hint`, giải thích, nhãn và `feedback` lựa chọn đổi (`q4_fireworks` mới, `q4_streetlights` `feedback` mới).
> DOK 2: so ba ánh sáng ban đêm bằng hai dấu hiệu cùng lúc (lấp lánh, trông bé xíu): pháo hoa nở thành chùm to, đèn đường to và đứng yên. Câu không nói sao nhỏ thật (câu q6 `stars_are_tiny` bác ý đó); chữ "look" giữ đúng ý chính hai. Ba ảnh đã gặp ở kệ Chơi.

#### option q4_kite
correct: false
feedback.en: A kite is small and near.
feedback.vi: Con diều nhỏ và ở gần.
label.en: kite
label.vi: con diều
image.brief: Dùng lại hình `explore_near` ở bài `bau-troi-ngay-va-dem/tren-bau-troi-co-gi`.
image.alt.en: A red shape on a string
image.alt.vi: Hình màu đỏ có dây

#### option q4_plane
correct: true
label.en: plane
label.vi: máy bay
image.brief: Dùng lại hình `q4_plane` ở bài `bau-troi-ngay-va-dem/tren-bau-troi-co-gi`. Từ khoá tìm ảnh (EN): airplane in the sky
image.alt.en: White wings in a blue sky
image.alt.vi: Đôi cánh trắng trên trời xanh

#### option q4_butterfly
correct: false
feedback.en: A butterfly really is small.
feedback.vi: Con bướm vốn đã nhỏ rồi.
label.en: butterfly
label.vi: con bướm
image.brief: Dùng lại hình `q4_butterfly` ở bài `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`.
image.alt.en: Orange wings on a flower
image.alt.vi: Đôi cánh cam trên bông hoa

### q5
id: f9697546-e111-45be-8dc9-ff16fc3ff112
format: true_false
version: 2
dok: 2
> dựa trên ô Starry night ("On clear nights…" và `fact` "Clouds can hide the stars.")
prompt.en: Cloudy nights are good for seeing stars.
prompt.vi: Đêm nhiều mây ngắm sao rất rõ.
image.brief: [ảnh] Bầu trời đêm phủ mây dày xám, không thấy ngôi sao nào, có thể có ánh sáng mờ sau mây; phía dưới là ngọn cây hay mái nhà in đen; không trăng rõ, không người, không chữ. Ảnh ngang (khung 4:3). Từ khoá tìm ảnh (EN): cloudy night sky; overcast night clouds; night clouds no stars
image.alt.en: Thick clouds across a night sky
image.alt.vi: Mây dày phủ kín trời đêm
answer: false
hint.en: Think of clouds hiding the Sun.
hint.vi: Em nhớ lại lúc mây che Mặt Trời nhé.
explanation_correct.en: Clear nights are good for seeing stars.
explanation_correct.vi: Đêm trời quang mới ngắm sao rõ.
explanation_wrong.en: This is false. Clouds hide the stars.
explanation_wrong.vi: Câu này sai. Mây che khuất các vì sao.
feedback_true.en: These thick clouds cover the sky.
feedback_true.vi: Những đám mây dày này che kín bầu trời.
> DOK 2: áp ý "mây che" (bài 1 w1, *Thời tiết và các mùa*) sang sao (ô Starry night, ví dụ hai). Câu khẳng định, đáp án Sai; `explanation_correct` đứng một mình.

### q6
id: 9b084a1e-05de-451f-b275-cdcfe3a95156
format: single_choice
version: 2
dok: 2
misconception: stars_are_tiny
> dựa trên ô Very far ("Stars are big, but very far away.")
> SK-193 (22/12): đổi sang ba hình. Các dòng `>` cũ phía dưới là lịch sử.
prompt.en: Which tiny light is really very big?
prompt.vi: Đốm sáng bé xíu nào thật ra rất to?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of a plane far up high.
hint.vi: Em nghĩ tới chiếc máy bay tít trên cao nhé.
explanation_correct.en: Yes! Stars are big, but far away.
explanation_correct.vi: Đúng rồi! Sao rất to, nhưng ở rất xa.
explanation_wrong.en: The answer is the star. Stars are big.
explanation_wrong.vi: Đáp án là ngôi sao. Sao rất to.

#### option q6_fireflies
correct: false
feedback.en: A firefly is a tiny insect.
feedback.vi: Đom đóm là con vật bé tí.
label.en: fireflies
label.vi: đom đóm
image.brief: Dùng lại hình `tray_firefly_item` ở bài `bau-troi-ngay-va-dem/ngay-va-dem`. Từ khoá tìm ảnh (EN): fireflies glowing night grass
image.alt.en: Tiny glowing lights over the grass
image.alt.vi: Những đốm sáng nhỏ trên bãi cỏ

#### option q6_star
correct: true
label.en: a star
label.vi: ngôi sao
image.brief: Dùng lại hình `explore_twinkle`. Từ khoá tìm ảnh (EN): bright stars night sky
image.alt.en: Bright dots on dark purple
image.alt.vi: Những chấm rực rỡ trên nền tím thẫm

#### option q6_lamps
correct: false
feedback.en: A street lamp is quite small.
feedback.vi: Đèn đường thật ra khá nhỏ.
label.en: street lamp
label.vi: đèn đường
image.brief: Dùng lại hình `explore_lights` ở bài `bau-troi-ngay-va-dem/mat-troi-moc-mat-troi-lan`. Từ khoá tìm ảnh (EN): streetlights dusk street
image.alt.en: Yellow lamps under a purple sky
image.alt.vi: Đèn vàng dưới trời tím
> Câu misconception (`stars_are_tiny`), bằng hình, DOK 2: bé tin điều mắt thấy (sao là chấm nhỏ) sẽ chạm ngón cái lên. Câu chỉ kiểm một việc. Gợi ý là một cảnh quen (máy bay trên cao trông bé), không nói đáp án. `explanation_correct` là đúng câu `correction` ở `_topic.md`.
> [CẦN KIỂM] Quan niệm `stars_are_tiny` (mục Misconceptions ở `_topic.md`).

## Từ vựng

### star
id: 6b299c8d-1f22-4294-af60-62ec636a687b
tier: core
term.en: star
term.vi: ngôi sao
example.en: I see a star above our house.
example.vi: Em thấy một ngôi sao trên nóc nhà.
image.brief: Dùng lại hình `explore_twinkle`. Từ khoá tìm ảnh (EN): bright stars night sky
image.alt.en: Bright dots on dark purple
image.alt.vi: Chấm sáng trên nền tím thẫm

### twinkle
id: 24e59148-e09e-48a7-ad04-2c3946b92760
tier: core
term.en: twinkle
term.vi: lấp lánh
example.en: The stars twinkle on clear nights.
example.vi: Đêm trời quang, sao lấp lánh.
image.brief: Dùng lại hình `explore_starry`. Từ khoá tìm ảnh (EN): starry night sky countryside
image.alt.en: Countless dots of light above trees
image.alt.vi: Vô số chấm sáng phía trên rặng cây

### far
id: 2b5ebd73-a8ac-4914-aa63-601eda8b42d5
tier: extra
term.en: far
term.vi: xa
example.en: The stars are very, very far.
example.vi: Các vì sao ở rất, rất xa.
image.brief: Dùng lại hình `explore_far`. Từ khoá tìm ảnh (EN): parent child stargazing silhouette
image.alt.en: A grown-up and child gazing upward
image.alt.vi: Người lớn và em nhỏ ngước nhìn lên trời

### countryside
id: 3ade8720-a310-4e31-b27c-0df2f840b27e
tier: extra
term.en: countryside
term.vi: ở quê, nông thôn
example.en: The countryside has dark, starry nights.
example.vi: Ở quê, đêm tối và đầy sao.
image.brief: Dùng lại hình `explore_starry`. Từ khoá tìm ảnh (EN): starry night sky countryside
image.alt.en: Countless dots of light above trees
image.alt.vi: Vô số chấm sáng phía trên rặng cây

## Thưởng

### starry_sky_card
id: 30b292aa-eaa2-4aba-8fba-efba305341e3
set: sky
rarity: common
name.en: Starry sky
name.vi: Bầu trời sao
tag.en: Lights far, far away
tag.vi: Ánh sáng ở tít xa
fact.en: On dark nights, we see many stars.
fact.vi: Đêm thật tối, mình thấy được rất nhiều ngôi sao.
> K16 (SK-163): bỏ "thousands"/"hàng nghìn" (số lớn không mốc, `fact_numbers`).
image.brief: [ảnh] Bầu trời đầy sao dày đặc trên núi hay đồng quê rất tối, đường chân trời là dãy đồi hay rặng cây in đen; không trăng, không dải Ngân Hà rõ, không vệt sao băng, không chòm sao nối nét, không người, không chữ. Khác `explore_starry` (nhiều sao hơn, cảnh khác) và khác thẻ `night_sky_card` bài 2 (không trăng, không làng). Khung vuông. Từ khoá tìm ảnh (EN): dark sky many stars hills; star filled sky mountains; night sky full of stars silhouette
image.alt.en: A sky packed with tiny lights
image.alt.vi: Bầu trời dày đặc những đốm sáng
> [CẦN KIỂM] Đêm thật tối, xa đèn, mắt thường thấy được vài nghìn ngôi sao (con số hay dùng khoảng hai nghìn tới ba nghìn ở một thời điểm).

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q4, q6, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** ảnh chụp, trừ `explore_far` là hình vẽ giấy cắt (designer vẽ 20/11 vì không có ảnh hợp lệ; chỉ ở ô Học và thẻ từ `far`, đứng một mình).
- **Không dùng:** dải Ngân Hà rõ, chòm sao nối nét, sao băng, vệt sao xoay tròn, kính thiên văn, ống nhòm, ảnh vũ trụ (tinh vân, thiên hà). Ảnh trời sao chỉ là chấm sáng trên nền trời, có cảnh đất ở mép dưới.
- **Người trong ảnh:** `explore_far` có người lớn đi cùng em nhỏ, chụp từ phía sau. Không trẻ một mình ban đêm.
- **Một câu, một kệ, một loại hình:** kệ sáu ảnh; mọi câu là ảnh chụp.
- **Ảnh mới (chín):** `explore_starry`, `explore_twinkle`, `explore_far`, `explore_city`, `tray_fireworks`, `q3_town`, `q3_countryside` (hai ảnh lượt 2, tester n4), `q5` (mây đêm), `starry_sky_card`. Bốn ảnh đầu là hình gốc của chủ đề: giữ đúng key và `alt`.
- **Dùng lại:** bài 1 `explore_safe`; bài 2 `tray_firefly_item`; bài 3 `explore_lights`; bài 4 `explore_full`, `explore_crescent`; hàng rào tre.
- **Màu:** Học: Starry night `cham`, Twinkle `vang_hoe`, Very far `nau_dat`, City lights `gi_dong`. Giỏ (SK-071, 29/11): Ở rất xa `cham`, Ở gần mình `do_son` (nhóm Mặt Trăng `vang_hoe` bỏ).
- **Màn giỏ (SK-071 bước 2):** "Far away" là hình vẽ người lớn và em nhỏ ngắm sao (`explore_far`; thẻ: trời đầy sao, sao sáng, trăng tròn), "Near us" là ảnh đèn lồng giấy tròn (`mat-trang-doi-hinh` `q1_lantern`; thẻ: đom đóm, đèn đường, pháo hoa). Hai giỏ khác loại hình với nhau, kệ toàn ảnh chụp. Khung vuông: hình ngắm sao thấy rõ trời sao phía trên hai dáng người; đèn lồng thấy quai treo, hiên hay cành (vật ở gần).
- **Việc ảnh (mục ảnh `content/images/explorer/bau-troi-ngay-va-dem/cac-vi-sao.json`):** thêm mục giỏ dùng lại ảnh có sẵn: `tray.tray_far` (`explore_far`), `tray.tray_near` (`mat-trang-doi-hinh` `q1_lantern`; bài 4 chuyển mục `tray.tray_lantern` → `q1.q1_lantern` cùng lượt). Sáu thẻ giữ nguyên mục ảnh. Không cần ảnh mới.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), sau khi đổi giỏ; chốt sau khi chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `explore_far` hình vẽ ngắm sao | Học, giỏ "Far away", từ `far` | 3 |
  | `mat-trang-doi-hinh/q1_lantern` đèn lồng | giỏ "Near us" | 1 |
  | `explore_starry` trời sao | Học, thẻ, q1, q6, từ `twinkle`, từ `countryside` | 6 (không do giỏ; quá từ trước, SK-077) |
  | `explore_twinkle` sao sáng | Học, thẻ, q2, q4, từ `star` | 5 (không do giỏ; quá từ trước, SK-077) |
  | `tray_firefly_item` đom đóm | thẻ, q1, q4 | 3 |
  | `explore_lights` đèn đường | w2, thẻ, q4 | 3 |
  | `explore_full` trăng tròn | w1, thẻ | 2 |
  | `tray_fireworks` pháo hoa | thẻ, q1 | 2 |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (star, twinkle). Chơi `sort_into_groups` (SK-071 bước 2, 29/11): hai giỏ (`tray_far`, `tray_near`, theo thứ tự mở), sáu thẻ (ba, ba), không món bẫy. Khởi động `single_choice` hai lựa chọn (w1), `true_false` (w2 Sai, w3 Đúng). Quiz `single_choice` (q1, q4 ba lựa chọn; q3 hai lựa chọn), `true_false` (q2 Đúng, q5 Sai, q6 Sai). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`stars_are_tiny`).
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Far away" mở; chạm Đom đóm → thẻ về kệ, đọc `feedback` ("Look! They fly just above the grass."); chạm Trời đầy sao, Sao sáng, Trăng tròn → giỏ đóng, giỏ "Near us" mở; chạm Đom đóm, Đèn đường, Pháo hoa → `done` và mũi tên sang Quiz.
- *(Lịch sử, khay SK-072 trước 29/11: Sao sáng, Trời đầy sao, Trăng tròn → `balanced`; kéo Pháo hoa, Đom đóm hay Đèn đường vào khay → bị từ chối, đọc `has_limited`.)*
- **Khởi động trỏ:** w1 → bài 4, w2 → bài 3, w3 → bài 1 của chủ đề này.
- **Từ EN có thể ngoài Starters/Movers:** twinkle, countryside, stargazing, flicker, sparkles, fireflies, fireworks, sparks, gazing. Nghe thử giọng EN đọc "stargazing"; giọng VI đọc "các vì sao", "lập loè", "nhấp nháy".
