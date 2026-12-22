---
id: 7edcc4cd-32d1-4880-a1ec-2a05e438fcac
topic: bau-troi-ngay-va-dem
slug: mat-trang-doi-hinh
order: 4
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: The Moon changes shape
vi: Mặt Trăng đổi hình
> Giữ đúng tên bài 4 ở `content/syllabus.json` và bảng Phần B của SK-061. `id` để trống.

## Mục tiêu
en: I can spot full and thin Moons.
vi: Em nhận ra trăng tròn và trăng lưỡi liềm.
> Trạng thái: nháp do AI soạn, chưa duyệt. Lô SK-163 (11/12/2026): soi theo rubric K1–K16 ngưỡng Explorer, sửa chữ vòng 1. Ticket gốc SK-061.
> Ý của SK-061: trăng có hôm tròn (Trung thu), có hôm khuyết (lưỡi liềm); có hôm thấy trăng cả ban ngày. Chỉ ở mức thấy: không tên các pha, không "pha", không lịch âm, không ngày rằm, không vì sao trăng đổi hình (Discoverer #7 bài 4). Không chú Cuội, thỏ ngọc.

## Ý chính
1.en: Some nights, the Moon is round.
1.vi: Có đêm, trăng tròn vành vạnh.
2.en: Some nights, the Moon is thin.
2.vi: Có đêm, trăng mảnh như lưỡi liềm.
3.en: We can see the Moon by day, too.
3.vi: Có hôm, ban ngày mình cũng thấy trăng.
> Từ cụ thể tới trừu tượng: hai hình dạng bé thấy (tròn, mảnh), rồi một điều bé ít để ý (trăng ban ngày).
> K1–K16 (SK-163, 11/12): K1 Đ (ô đầu `explore_full`, trăng tròn quen); K3 Đ (`crescent` chỉ ở giải thích q2 và Từ vựng, sau khi tả "thin, curved"); K4 không áp (hai hình dạng thấy được; `fact` "same face" ghi [CẦN KIỂM] ở dòng nguồn); K5 Đ (mạch tròn, mảnh, trăng ban ngày, Trung thu; trục ở dưới); K8, K9 Đ (ý chính 3 ghép ô Moon by day); K10 Đ (q4 "half" nay có ở câu chính ô Moon by day, chờ designer xác nhận ảnh nửa vầng; q5 bỏ "far", dựa ô Full Moon); K11 Đ (0 phủ định; q5 hai lựa chọn tròn khác hẳn bằng hình, đèn lồng treo thấp); K12 Đ (q4 hint bỏ "full Moon comes last"); K13 Đ, q2 sửa lý do thấy được, q6 `> K13 miễn`; K14 máy 1 (crescent); K15 Đ; K16 Đ.
> Ghép với ô Học (`KeyPointPictures.match`): ý 1 → Full Moon (moon, round), ý 2 → Thin Moon (thin, moon), ý 3 → Moon by day (see, moon, day). Ô Mid-Autumn không ghép (hoà hai điểm với ý 1, thua ô cùng thứ tự).
> [CẦN KIỂM] Có hôm thấy trăng trên trời xanh ban ngày.

## Khởi động

> Hai câu: w1 ôn bài trước (Mặt Trời lặn, mốc "hôm trước"); w2 ôn bài 1 (Mặt Trời cho ánh sáng ban ngày, cách hai bài; E2 29/11 tối thay câu "cây cần nắng").

### w1
id: da1c0d2c-03d0-494c-9d57-a4b799dc5d0c
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: bau-troi-ngay-va-dem/mat-troi-moc-mat-troi-lan
> ôn bài bau-troi-ngay-va-dem/mat-troi-moc-mat-troi-lan, ô Sunset ("In the evening, the Sun sets.")
prompt.en: The Sun sets in the evening.
prompt.vi: Chiều tối, Mặt Trời lặn.
image.brief: Dùng lại hình `explore_sunset` ở bài `bau-troi-ngay-va-dem/mat-troi-moc-mat-troi-lan`. Từ khoá tìm ảnh (EN): sunset river boat
image.alt.en: An orange sky over a quiet river
image.alt.vi: Trời cam trên dòng sông lặng
answer: true
hint.en: Think of a boat going home.
hint.vi: Em nghĩ tới lúc thuyền chạy về bến nhé.
> version giữ 1 (SK-163 vòng 3): hint đổi chim → thuyền cho khớp `fact` Sunset bài 3 (con đò); cần clip.
explanation_correct.en: Yes! Soon, the Moon and stars appear.
explanation_correct.vi: Đúng rồi! Lát sau, trăng và sao hiện ra.
explanation_wrong.en: This is true. Evenings end with sunset.
explanation_wrong.vi: Câu này đúng. Chiều tối là lúc Mặt Trời lặn.
feedback_false.en: This Sun sinks low over the river.
feedback_false.vi: Mặt Trời này đã xuống thấp trên sông.
> Ôn ý chính ba bài 3; lời khen nối sang trăng của bài này.

### w2
id: c69ed594-1556-4982-844f-4bf67812e20d
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: bau-troi-ngay-va-dem/mat-troi-cho-anh-sang-va-hoi-am
> ôn bài bau-troi-ngay-va-dem/mat-troi-cho-anh-sang-va-hoi-am, ô Light ("The Sun lights up the day.")
prompt.en: Our daylight comes from the Moon.
prompt.vi: Ánh sáng ban ngày đến từ Mặt Trăng.
image.brief: Dùng lại hình `explore_light` ở bài `bau-troi-ngay-va-dem/mat-troi-cho-anh-sang-va-hoi-am`.
image.alt.en: Bright rays through green leaves
image.alt.vi: Tia sáng xuyên qua tán lá xanh
answer: false
hint.en: Think of what lights up the day.
hint.vi: Em nghĩ xem cái gì làm ban ngày sáng nhé.
explanation_correct.en: The Sun gives us light by day.
explanation_correct.vi: Mặt Trời cho mình ánh sáng ban ngày.
explanation_wrong.en: This is false. Daylight comes from the Sun.
explanation_wrong.vi: Câu này sai. Ánh sáng ban ngày đến từ Mặt Trời.
feedback_true.en: These bright rays come from the Sun.
feedback_true.vi: Những tia sáng này đến từ Mặt Trời.
> **E2 29/11 tối (SK-082 danh sách Quiz Explorer, #10 4·w2):** câu cũ "Plants grow best in the dark." (ôn ý ngoài chữ ý chính bài 1; ý "cây cần nắng" đã hỏi sáu lần) thay bằng câu ôn ý chính một bài 1 (1.1, "The Sun gives us light by day."). Cùng ô, TF, DOK 1, vẫn đáp án Sai (giữ cân Khởi động theo tester n1). Nối với bài này: trăng không cho ánh sáng ban ngày. Câu thay, giữ `id` cũ của ô (gắn lại 29/11 đêm), cần `tts` `prompt`, `hint`, giải thích, `feedback_true`. `explanation_correct` là đúng ý chính một bài 1, đứng một mình. `alt` đúng chữ ô `explore_light` bài 1 (đã đối chiếu). Ảnh khung 4:3 (ảnh gốc đã có khung 4:3 cho câu q6 bài 1).

## Học

> Câu hỏi trục: What does the Moon look like? · Mặt Trăng trông thế nào?
> Bốn ô: ba ảnh chụp trăng thật trên nền trời (SK-061 khuyến nghị designer 4) và ô Mid-Autumn là hình vẽ giấy cắt (designer vẽ 20/11). Hai ô đầu là hai hình dạng; ô ba là trăng ban ngày (sửa `moon_only_at_night`); ô bốn là dịp quen (Trung thu).
> SK-070 lô 4 (27/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Câu q2 ("like a banana") dựa vào ảnh ô Thin Moon và câu chính ("curved, like a smile"); món "Banana" của kệ Chơi là món bẫy bé thấy bằng ảnh. Câu q4 (DOK 2, xếp trăng mảnh, nửa vầng, tròn) trước có ví dụ hai ô Thin Moon ("some nights, we see half a Moon"); nay bé xếp bằng hình (mảnh tới tròn), câu chính hai ô Full Moon, Thin Moon và gợi ý ("The full Moon comes last."); ý "nửa vầng trăng" nghe ở `explanation_correct`. Câu q3 đúng chữ câu chính ô Mid-Autumn. Câu q6 (`moon_only_at_night`) dựa vào câu chính và ảnh ô Moon by day; không `fact` nào nói câu sửa (Quyết định 26). Câu q5 (DOK 2, cái gì ở trên trời đêm) dựa vào ảnh và hiểu biết đời thường. Bảng hệ quả ở SK-070 mục "Content-editor lô 4".
> SK-071 (29/11): món "Banana" của kệ cũ bỏ. Câu q2 ("like a banana") vẫn dựa vào ảnh ô Thin Moon, câu chính ("like a smile") và quả chuối quen ngoài đời; bé chạm sai thẻ trăng lưỡi liềm ở giỏ tròn thì nghe `feedback` "Does it curve like a banana?".
> Chữ cần dạy trước khi hỏi (trước SK-070): "a full Moon is big and round" (q1) ở ô Full Moon; "like a banana" (q2, kệ) ở ô Thin Moon; "some nights, half a Moon" (q4) ở ô Thin Moon; "the Moon looks big and bright" (q3) ở ô Mid-Autumn; trăng trên trời xanh (q6) ở ô Moon by day.

### explore
id: 5fd3e9b5-1f9b-4b88-9c60-0c60e9cf0dad
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_full
label.en: Full Moon
label.vi: Trăng tròn
color: vang_hoe
sentence.en: A full Moon is round and bright.
sentence.vi: Trăng tròn thì tròn vành vạnh và sáng.
fact.en: We can see dark patches on it.
fact.vi: Trên trăng, mình thấy những vệt sẫm.
> SK-163 vòng 2 (Z2, 11/12): `fact` cũ "The Moon always shows us the same face." bỏ (bé không thấy được điều đó trong một hình; ý chưa dạy ở bài). Thay bằng điều thấy trong ảnh trăng tròn (vệt sẫm); không nói vệt sẫm là gì. Câu rất quen (người ta nhìn trăng thấy vệt sẫm), không cần nguồn riêng. Dòng nguồn tidal locking bên dưới là của câu cũ, giữ làm lịch sử. Chỉ đổi `fact` ô Học (không có `version`); không câu Quiz nào dựa trên câu cũ.
> Đã kiểm E2 (nguồn đã dẫn) Từ mặt đất, người ta luôn thấy cùng một mặt của Mặt Trăng (các vệt sẫm luôn ở chỗ cũ). Nguồn (đã mở 27/11): NASA Science, "Tidal Locking", https://science.nasa.gov/moon/tidal-locking/ ("As a result, the Moon never turns its back to us…" · "…the Moon's near side (left) is always in view from Earth because of tidal locking"); University of Illinois Physics, "Ask the Van", https://van.physics.illinois.edu/ask/listing/17415 ("Actually the Moon does spin, just fast enough to keep the same face always toward the Earth."). Không tìm thấy trang Royal Museums Greenwich về ý này. Khớp, không đổi câu. Câu không giải thích vì sao (không "quay", "spin", chữ cấm của chủ đề).
> Khớp ảnh (trăng tròn thấy rõ vệt sẫm); câu không nói vệt sẫm là gì (`_topic.md`, SK-061 khuyến nghị 2), không chú Cuội. VI không dùng "quay" (chữ cấm). Không chép ví dụ ("it lights up the night", "it looks like a white plate", "we see dark patches on it"). Không chữ "thin", "half", "order" của câu q4, "night sky" của câu q5, "only at night" của câu q6 (DOK 2). Câu chính bảy từ, `fact` tám từ (chữ in mười lăm). Từ ngoài: "face" (nghĩa mặt của vật, ?).
image.brief: [ảnh] Trăng tròn trắng xám trên nền trời đêm tối, trăng nằm giữa khung, rõ nét, thấy các vệt sẫm trên mặt trăng; không cây, không người, không chữ, không đèn lồng (khác ảnh Trung thu). Ảnh ngang có khoảng trống (khung vuông ở Học và kệ Chơi, thẻ ba lựa chọn 5:2 câu q1, khung 4:3 câu q6 bài 6, thẻ từ 2:1). Từ khoá tìm ảnh (EN): full moon night sky; bright full moon dark sky; full moon close
image.alt.en: A bright white disc in a dark sky
image.alt.vi: Đĩa trắng sáng trên trời tối
examples.1.en: it lights up the night
examples.1.vi: trăng soi sáng cả đêm
examples.2.en: it looks like a white plate
examples.2.vi: trăng trông như cái đĩa trắng
examples.3.en: we see dark patches on it
examples.3.vi: trên trăng có những vệt sẫm
> Hình gốc của chủ đề (kệ Chơi, câu q1, q4, từ `moon`, `full_moon`; bài 5 kệ; bài 6 câu q1, q6). `alt` không có chữ "full", "Moon", "round" vì câu q1 hỏi "Which one is a full Moon?".
> Ví dụ ba chỉ tả điều thấy; không nói vệt sẫm là gì, không chú Cuội (SK-061 khuyến nghị 2).
> [CẦN KIỂM] Thấy được những vệt sẫm trên trăng tròn bằng mắt thường.

#### group explore_crescent
label.en: Thin Moon
label.vi: Trăng lưỡi liềm
color: cham
sentence.en: A thin Moon looks curved, like a smile.
sentence.vi: Trăng lưỡi liềm cong cong như nụ cười.
fact.en: We often see thin Moons near sunset.
fact.vi: Trăng mảnh hay hiện ra lúc chạng vạng.
> Đã kiểm E2 (nguồn đã dẫn) Trăng lưỡi liềm (trăng non đầu tháng) thường thấy trên trời lúc chạng vạng, ngay sau khi Mặt Trời lặn (trăng lưỡi liềm cuối tháng thì thấy trước khi Mặt Trời mọc). Nguồn (đã mở 27/11): NASA Science, "Moon Phases", https://science.nasa.gov/moon/moon-phases/ ("The waxing crescent Moon rises in the morning after the Sun is up, and sets at night after the Sun is down."); University of Arizona, Lunar and Planetary Laboratory, Catalina Sky Survey, "Moon phases 2023-09-17", https://catalina.lpl.arizona.edu/moon-phases/2023-09-17 ("…is always seen in the west after sunset." · "When the sun sets, and the sky darkens, the moon pops into view in the western sky."). **Nới:** chữ "thin" không có nguyên văn ở NASA (có ở EarthSky "very thin crescent in the west after sunset", không phải cơ quan); "thin Moon" là cách gọi trăng lưỡi liềm cho trẻ, như câu chính ô này. Trang LPL có câu giống EarthSky (có thể dùng chung bài). Khớp, không đổi câu. Câu nói "often" và "near sunset", không nói phía nào trên trời ("west" là chữ cấm), không nói tên pha.
> Khớp ảnh (trăng lưỡi liềm trên trời chạng vạng, ngọn cây in đen). Không nói trăng đổi hình vì sao (Discoverer #7). Không chép ví dụ ("it looks like a banana", "some nights, we see half a Moon", "night by night, its shape changes"). Không chữ "thinnest", "order" của câu q4 (DOK 2). Câu chính tám từ, `fact` bảy từ (chữ in mười lăm). Từ ngoài: "sunset" là từ của chủ đề (bài 3).
image.brief: [ảnh] Trăng lưỡi liềm mảnh sáng trên nền trời chạng vạng xanh thẫm hay tím, phía dưới có ngọn cây hay mái nhà in đen; trăng rõ nét, nằm gần giữa khung; không người, không chữ, không sao băng. Ảnh ngang có khoảng trống (khung vuông ở Học và kệ Chơi, thẻ ba lựa chọn 5:2 câu q1, q5, khung 4:3 câu q2, thẻ `order_sequence` vuông, thẻ hai lựa chọn 17:10 câu w1 bài 5, thẻ từ 2:1). Từ khoá tìm ảnh (EN): crescent moon twilight; thin crescent moon dusk sky; crescent moon silhouette trees
image.alt.en: A bright curve of light
image.alt.vi: Vệt sáng cong cong trên trời
examples.1.en: it looks like a banana
examples.1.vi: trông như quả chuối
examples.2.en: some nights, the Moon is a curve
examples.2.vi: có đêm trăng chỉ là một đường cong
examples.3.en: night by night, its shape changes
examples.3.vi: trăng đổi hình qua từng đêm
> Hình gốc của chủ đề. `alt` không có chữ "thin", "Moon", "night", "sky" · "mảnh", "trăng" vì câu q5 bài này và w1 bài 5 có đáp án là ảnh này.
> Câu chính dùng phép so sánh đơn giản ("like a smile"), nhãn VI dùng "lưỡi liềm" (cái liềm gặt lúa, quen với trẻ nông thôn); ví dụ một thêm "quả chuối" cho trẻ thành phố.
> [CẦN KIỂM] Trăng đổi hình qua từng đêm (mức thấy; không nói chiều lớn dần hay nhỏ dần).

#### group explore_day_moon
label.en: Moon by day
label.vi: Trăng ban ngày
color: gi_dong
sentence.en: Sometimes we see half a Moon by day.
sentence.vi: Có hôm, ban ngày mình thấy nửa vầng trăng.
> K3, K10 (SK-163, 11/12): "half a Moon" dời từ ví dụ ô Thin Moon (hình lưỡi liềm, không phải nửa vầng; pm không nhận `fact` "half Moon" ở đó) sang đây. Designer đã thay ảnh `explore_day_moon` (11/12): "Half moon during daytime" (Wikimedia Commons, CarpeCarpe, CC BY 4.0), trăng nửa vầng trắng nhạt giữa trời xanh, một vệt mây mỏng mép trái, không Mặt Trời; khớp câu chính, giữ khoá. Ý chính 3 "We can see the Moon by day, too." giữ.
> version giữ 1 (SK-163): chỉ đổi lời câu chính ô Moon by day (ô Học, không có `version` hỏi); điều hỏi các câu Quiz không đổi vì ô này.
fact.en: In the blue sky, it looks pale.
> SK-163 A2 (phiên chính, 11/12): rút `fact` từ tám còn bảy từ cho ô ≤ 15 từ (measure-explorer); VI giữ; chỉ đổi lời, không câu Quiz nào dựa vào `fact` này.
fact.vi: Trên trời xanh, trăng trông nhạt màu.
> SK-163 vòng 2 (Z2, 11/12): `fact` cũ "Grey rock and dust cover the Moon." khác ý ô (ô nói trăng ban ngày) nên đổi sang điều thấy trong ảnh trăng nửa vầng: trăng trắng nhạt giữa trời xanh. Tám từ. Dòng nguồn NASA, ESA bên dưới là của câu cũ, giữ làm lịch sử; câu mới không cần nguồn. Không câu Quiz dựa trên câu cũ.
> Đã kiểm E2 (nguồn đã dẫn) Bề mặt Mặt Trăng là đá và lớp bụi đá màu xám. Nguồn (đã mở 27/11): NASA Science, "Moon Facts", https://science.nasa.gov/moon/facts/ ("Nearly the entire Moon is covered by a rubble pile of charcoal-gray, powdery dust, and rocky debris"); European Space Agency, "Bricks from Moon dust", https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/Exploration/Bricks_from_Moon_dust ("The surface of the Moon is covered in grey, fine, rough dust."). Khớp, không đổi câu. Câu không nhắc phi hành gia (chữ cấm).
> Ảnh ô là vầng trăng trắng nhạt trên trời xanh; câu không trái ảnh. **Không nói câu sửa q6** (`moon_only_at_night`: "Sometimes we see the Moon by day, too.", Quyết định 26); câu chính đã mang ý đó, ảnh là bằng chứng. Không chép ví dụ ("it looks pale and white", "look up on a clear morning", "it is hard to spot"). Câu chính bảy từ, `fact` bảy từ (chữ in mười bốn). Từ ngoài: "dust" (?).
image.brief: [ảnh] Trăng nửa vầng màu trắng nhạt nằm giữa trời xanh ban ngày, có một vệt mây mỏng ở mép trái; thấy rõ là ban ngày (trời xanh sáng); không Mặt Trời trong khung, không người, không chữ. Ảnh đã chọn: "Half moon during daytime" (Wikimedia Commons, CarpeCarpe, CC BY 4.0), không crop (trăng ở giữa, giữ được khung vuông ở Học, 4:3 câu q6, 2:1 thẻ từ). Từ khoá tìm ảnh (EN): half moon during daytime; moon in daytime blue sky
image.alt.en: A pale white shape in a blue sky
image.alt.vi: Vầng trắng mờ trên trời xanh
examples.1.en: it looks pale and white
examples.1.vi: trăng trông nhạt và trắng
examples.2.en: look up on a clear morning
examples.2.vi: nhìn lên trời một buổi sáng quang
examples.3.en: it is hard to spot
examples.3.vi: phải nhìn kỹ mới thấy
> Hình gốc của bài (câu q6). Ô sửa `moon_only_at_night`. Ví dụ hai chỉ là gợi ý nhìn; không nói giờ chắc chắn thấy trăng.
> [CẦN KIỂM] Trăng ban ngày thường thấy buổi sáng hay buổi chiều, nhiều ngày trong tháng.

#### group explore_mid_autumn
label.en: Mid-Autumn
label.vi: Trung thu
color: do_son
sentence.en: At Mid-Autumn, we watch the round Moon.
sentence.vi: Đêm Trung thu, mình ngắm trăng tròn.
fact.en: Many places in Asia have a Moon festival.
fact.vi: Nhiều nơi ở châu Á cũng có tết ngắm trăng.
> Đã kiểm E2 (nguồn đã dẫn) Tết Trung thu (ngắm trăng tròn mùa thu) có ở nhiều nước châu Á: Trung Quốc, Việt Nam, Hàn Quốc (Chuseok), Nhật Bản (Tsukimi). Nguồn (đã mở 27/11): San José State University, International Student and Scholar Services, https://blogs.sjsu.edu/isss/?p=162 ("The Mid-Autumn Festival–or "Moon Festival" as it is often called–is celebrated by many cultures across Asia."); City of Ryde Council (New South Wales, Úc), "Moon Festival", https://www.ryde.nsw.gov.au/Community/Multicultural/Multicultural-Events/Moon-Festival ("celebrated in China, Vietnam, Japan, Korea and other East and Southeast Asia."). Thêm: University of California Los Angeles (ASUCLA), https://www.asucla.ucla.edu/ucla/mid-autumn-festival ("is a cherished holiday celebrated by millions across East Asia."). Nguồn ở mức trường đại học, hội đồng thành phố, không phải bảo tàng hay cơ quan khoa học; ý là văn hoá phổ thông, chấp nhận. Smithsonian Asian Art chặn bằng trang kiểm tra máy, Asia Society 402, Britannica không dùng. Nếu người duyệt cần nguồn chặt hơn: mở tay trang Smithsonian. Khớp, không đổi câu.
> G5: câu mở ra ví dụ chung (nhiều nơi), không xoay quanh Việt Nam; không lịch âm, không "rằm" (`_topic.md`). Khớp hình (đèn lồng và trăng tròn). Không trùng `fact` thẻ `mid_autumn_moon_card` ("Families eat mooncakes under this Moon.") và không chép ví dụ ("children carry star lanterns", "families share mooncakes", "the Moon looks big and bright"). Câu chính bảy từ, `fact` tám từ (chữ in mười lăm). Từ ngoài: "festival", "Asia" (tên nơi; ước lượng một từ ngoài là "festival").
image.brief: [hình vẽ] Giấy cắt style E (designer vẽ 20/11 vì không có ảnh hợp lệ): vài chiếc đèn lồng giấy đỏ, vàng treo trên cành cây hay dây trước hiên, phía sau là trăng tròn trên trời đêm; không người, không mặt người, không chữ trên đèn (không chữ Hán, không chữ Việt), không logo. Ảnh ngang có khoảng trống (khung vuông ở Học, khung 4:3 câu q3). Từ khoá tìm ảnh (EN): lanterns full moon night; mid autumn lanterns moon; paper lanterns moon tree
image.alt.en: Paper lanterns and a glowing night
image.alt.vi: Đèn lồng giấy trong đêm sáng
examples.1.en: children carry star lanterns
examples.1.vi: các bạn rước đèn ông sao
examples.2.en: families share mooncakes
examples.2.vi: cả nhà ăn bánh trung thu
examples.3.en: the Moon looks big and bright
examples.3.vi: trăng to và sáng
> Trung thu chỉ là dịp quen (SK-061 khuyến nghị 8), không lịch âm, không "rằm tháng Tám" (luật đã chốt ở *Thời tiết và các mùa*).
> [CẦN KIỂM] Trăng đêm Trung thu tròn (Trung thu là ngày rằm âm lịch, trăng tròn hay gần tròn).

### new_words
id: fdcfc949-26c8-498e-b598-909c488da500
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: moon, full_moon

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): hai giỏ "Round Moon" · "Trăng tròn" (trăng giữa đêm, trăng trên mái nhà) và "Thin Moon" · "Trăng lưỡi liềm" (trăng lúc chạng vạng, trăng trên rặng cây). Bốn thẻ ảnh chụp, hai mỗi giỏ. Thẻ sai không vào giỏ; xếp hết bốn thẻ là xong.
> **Giỏ, không chờ SK-080** (phiên trước ghi tạm "chờ `arrange_board/cycle`", dặn kiểm lại mục tiêu; PM chốt qua đêm, Duy xem lại): mục tiêu "I can spot full and thin Moons." và hai ý chính đầu là **nhận ra hai hình dạng**, không phải thứ tự các pha. Bài cấm tên pha, cấm nói trăng đổi hình theo chiều nào qua các đêm (`_topic.md` Ranh giới; Discoverer #7 bài 4), nên bảng vòng (`cycle`) sẽ dạy đúng điều bài tránh. Câu q4 chỉ xếp theo độ mảnh của hình, không theo đêm.
> Theo luật: hai nhóm `required` thành hai giỏ. **Bỏ nhóm `limit` "Near us"** (đèn lồng tròn, quả chuối), không thành giỏ: "gần và xa" là ý chính của bài 5, bài 6, không phải bài này. Ý của bẫy cũ đã có ở Quiz: câu q1 (đèn lồng là lựa chọn sai), q5 (đèn lồng, quả chuối là lựa chọn sai). Không đề xuất câu mới.
> Ảnh giỏ: hai hình vẽ trăng giấy của câu q4 (`q4_full`, `q4_thin`; nền xanh than, chỉ có hình trăng). Không lấy ảnh ô Học: `explore_full`, `explore_crescent` là thẻ (đã năm, sáu chỗ); ô Moon by day (nửa vầng hay gần tròn) không rõ hình nào; ô Mid-Autumn có đèn lồng. Ảnh giỏ cùng vật với thẻ (đều là trăng), khác loại hình (giấy cắt, thẻ là ảnh chụp trăng thật): tên giỏ chính là hình dạng, việc bé cần làm là nhìn một vầng trăng thật rồi nói nó tròn hay mảnh. Như cò với sếu ở *Nơi sống trên Trái Đất* bài bốn.
> Thứ tự giỏ: "Round Moon" mở trước (vầng tròn dễ thấy nhất), "Thin Moon" là giỏ cuối. Lúc giỏ tròn mở, chạm một trăng lưỡi liềm thì thẻ về kệ và bé nghe `feedback` (cong như quả chuối, như nụ cười: hai so sánh của ô Học Thin Moon và câu q2).

### tray
id: 1af0094e-f499-4301-a1e9-f49cf3ae15c8
type: sort_into_groups
version: 1
prompt.en: Put each Moon in its basket.
prompt.vi: Em xếp mỗi vầng trăng vào đúng giỏ nhé.
messages.start.en: Is this Moon round or thin?
messages.start.vi: Vầng trăng này tròn hay mảnh nhỉ?
messages.done.en: Great! The Moon can be round or thin.
messages.done.vi: Tuyệt! Trăng có hôm tròn, có hôm mảnh.
> `prompt` sáu từ, `start` sáu từ, `done` tám từ (đúng với cả bộ thẻ; nói lại hai ý chính đầu, không nói vì sao, không nói theo thứ tự đêm). Lời `balanced`, `has_limited` của khay SK-072 bỏ. Sinh lại clip `prompt`, `start`, `done` EN và VI.

#### group tray_round
label.en: Round Moon
label.vi: Trăng tròn
color: vang_hoe
image.brief: Dùng lại hình `q4_full`.
image.alt.en: A round paper Moon on navy
image.alt.vi: Vầng trăng giấy tròn trên nền xanh than

#### group tray_thin
label.en: Thin Moon
label.vi: Trăng lưỡi liềm
color: cham
image.brief: Dùng lại hình `q4_thin`.
image.alt.en: A thin paper curve on navy
image.alt.vi: Vệt giấy cong mảnh trên nền xanh than
> Hai nhãn cùng dạng ("<hình> Moon"), giữ đúng nhãn nhóm cũ và ô Học (bảng Tên gọi ở `_topic.md`). Màu giữ như khay cũ.
> Hai ảnh giỏ khác loại hình với kệ (hình vẽ cạnh ảnh chụp; kệ thẻ vẫn một loại, như *Cơ thể của em* bài hai, bài bốn). Designer xem hai giỏ trên màn: nếu hình giấy trông lạc, phương án là hai ảnh chụp trăng tròn, trăng lưỡi liềm mới (ảnh thật miễn phí cho phép thương mại, không AI; khác hẳn bốn ảnh thẻ: chỉ trăng trên nền trời trơn, không cây, không mái nhà), báo content-editor viết brief.
> **E2 29/11 tối, chưa sửa được (PM chốt sau E1 mục 5; tester SK-071 E1e mục 4 và 5: giỏ cùng vật với thẻ, giỏ hình vẽ giữa thẻ ảnh chụp):** đã tìm ảnh chụp có sẵn trong chủ đề và cả `content/`: trăng tròn và trăng lưỡi liềm chụp thật đều đã là bốn thẻ của giỏ (`explore_full`, `tray_moon_roofs`, `explore_crescent`, `tray_crescent_palm`); ảnh trăng ban ngày (`explore_day_moon`, `day_moon_card` bài 6) là nửa vầng, không rõ tròn hay mảnh; ảnh đèn lồng tròn và quả chuối là hai lựa chọn sai "giống hình mà không phải trăng" ở câu q1, q5, dùng làm ảnh giỏ sẽ dạy ngược. Không có ảnh thay sẵn: **giữ** hai hình vẽ `q4_full`, `q4_thin`. Tên giỏ chính là hình dạng nên ảnh giỏ buộc là một vầng trăng; điều cần sửa là loại hình. Việc cho designer (chờ PM): tìm hai ảnh chụp mới, trăng tròn và trăng lưỡi liềm **trên nền trời trơn, không cảnh vật** (từ khoá: "full moon plain dark sky isolated", "crescent moon plain dark sky"), khác hẳn bốn ảnh thẻ (có cây, mái nhà, trời chạng vạng); có ảnh thì content-editor đổi hai giỏ sang `[ảnh]` mới, `q4_full`, `q4_thin` chỉ còn ở câu q4.

#### item tray_full_moon
label.en: Moon at night
label.vi: Trăng giữa đêm
group: tray_round
image.brief: Dùng lại hình `explore_full`. Từ khoá tìm ảnh (EN): full moon over trees
image.alt.en: A bright white disc in a dark sky
image.alt.vi: Đĩa trắng sáng trên trời tối
feedback.en: Trace its edge with your finger.
feedback.vi: Em lấy ngón tay vẽ theo mép của nó nhé.

#### item tray_moon_roofs
label.en: Moon over roofs
label.vi: Trăng trên mái nhà
group: tray_round
image.brief: [ảnh] Trăng tròn vàng nhạt vừa lên trên những mái nhà, trời chạng vạng xanh thẫm; mái nhà in đen hay có vài cửa sổ sáng đèn; không người, không biển hiệu, không chữ. Khác `explore_full` (màu trăng vàng hơn, có mái nhà). Ảnh vuông hoặc ngang có khoảng trống (thẻ Chơi vuông). Từ khoá tìm ảnh (EN): full moon rising over rooftops; moonrise houses; full moon roofs dusk
image.alt.en: A golden disc rising over rooftops
image.alt.vi: Đĩa vàng nhô lên trên mái nhà
feedback.en: Does it look like a whole plate?
feedback.vi: Nó có giống cả một cái đĩa không?

#### item tray_crescent
label.en: Moon at sunset
label.vi: Trăng lúc hoàng hôn
group: tray_thin
image.brief: Dùng lại hình `explore_crescent`. Từ khoá tìm ảnh (EN): crescent moon twilight
image.alt.en: A bright curve of light
image.alt.vi: Vệt sáng cong cong trên trời
feedback.en: Look! Does it curve like a banana?
feedback.vi: Em nhìn xem, nó có cong như quả chuối không?

#### item tray_crescent_palm
label.en: Moon over the trees
label.vi: Trăng trên rặng cây
group: tray_thin
image.brief: [ảnh] Trăng lưỡi liềm lớn trên trời đêm xanh, phía dưới là rặng thông in đen; thấy rõ hình cong mảnh; không người, không chữ. Khác `explore_crescent` (có rặng cây). Ảnh vuông hoặc ngang có khoảng trống (thẻ Chơi vuông). Từ khoá tìm ảnh (EN): crescent moon forest silhouette; crescent moon pine trees night
image.alt.en: A curve of light above dark trees
image.alt.vi: Vệt sáng cong trên rặng cây tối
feedback.en: Is its shape like a smile?
feedback.vi: Hình của nó có giống nụ cười không?
> Lượt 4 (designer lượt 3): không có ảnh lá cọ với trăng đủ to; ảnh mới là rặng thông. Nhãn bé nghe đổi từ "Moon by the palms" · "Trăng bên hàng dừa" sang "Moon over the trees" · "Trăng trên rặng cây".
> SK-071 (29/11): hai nhãn thẻ cũ "Full Moon" · "Trăng tròn" và "Thin Moon" · "Trăng lưỡi liềm" trùng đúng tên giỏ (app đọc nhãn khi bé nhấc thẻ, tức nói luôn đáp án), đổi thành "Moon at night" · "Trăng giữa đêm" và "Moon at dusk" · "Trăng lúc chạng vạng" (nói cảnh trong ảnh, không nói hình). Bốn nhãn thẻ đều có "Moon" · "Trăng", chữ chung của cả hai giỏ. Sinh lại clip hai nhãn EN và VI. `alt` thẻ trăng trên rặng cây (hình gốc, chỉ dùng ở đây) bỏ chữ "thin" · "mảnh" của tên giỏ (SK-054: VoiceOver đọc `alt`): "A curve of light above dark trees" · "Vệt sáng cong trên rặng cây tối"; designer sửa `alt` trong mục ảnh `tray.tray_crescent_palm`.
> `feedback` sáu tới bảy từ EN, không chứa chữ của tên giỏ đúng ở EN lẫn VI (không "Moon", "round", "thin", "trăng", "tròn", "lưỡi liềm"). Hai thẻ trăng lưỡi liềm là hai thẻ có thể bị từ chối (lúc giỏ tròn mở): câu trỏ vào hình cong, dùng hai so sánh bé đã nghe ở ô Học Thin Moon ("like a smile") và câu q2 ("like a banana"). Hai thẻ trăng tròn không bao giờ sai ở chế độ từng giỏ một.
> Thẻ bỏ: `tray_lantern`, `tray_banana` (hình gốc; brief chuyển nguyên văn sang lựa chọn `q1_lantern`, `q5_banana`, chỗ còn dùng; câu q5, từ `lantern` trỏ về `q1_lantern`). Đã grep cả `content/` (`.md`): không bài nào khác trỏ hai khoá này; bài 5 dùng lại ảnh đèn lồng qua `q1_lantern` (giỏ "Near us").

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q3, q5; ba lựa chọn), `true_false` (q2 Sai, q6 Đúng), `order_sequence` (q4). SK-193 (22/12); các dòng mô tả hình phía dưới có chỗ là lịch sử.
> Loại hình: ảnh chụp, trừ câu q3 (một hình vẽ `explore_mid_autumn`, không trộn) và câu q4 (ba hình vẽ mới, lượt 4). q1, q5 ba ảnh đã gặp.

### q1
id: bc19b792-7072-4450-ac63-ea92a1cb8d6a
format: single_choice
version: 1
dok: 1
> dựa trên ô Full Moon ("A full Moon is big and round."; hình trăng tròn)
prompt.en: Which one is a full Moon?
prompt.vi: Đâu là trăng tròn?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for a round light high above.
hint.vi: Em tìm vầng sáng tròn ở tít trên cao nhé.
explanation_correct.en: Yes! A full Moon lights up the night.
explanation_correct.vi: Đúng rồi! Trăng tròn soi sáng cả đêm.
explanation_wrong.en: The answer is the round Moon up high.
explanation_wrong.vi: Đáp án là vầng trăng tròn trên trời.
> DOK 1: nhận ra trăng tròn (ô Full Moon). Đèn lồng tròn là lựa chọn sai gần (cũng tròn, cũng sáng), nhưng ở gần, treo trên hiên.
> SK-071 (29/11): đèn lồng không còn ở Chơi, bé gặp ảnh này lần đầu ở câu q1; hai lựa chọn kia là ảnh ô Học (cũng là thẻ giỏ). Đáp án không là ảnh mới duy nhất. Câu dễ hơn một chút vì bé vừa bỏ ảnh `explore_full` vào giỏ "Round Moon"; vẫn DOK 1.

#### option q1_crescent
correct: false
feedback.en: This Moon is thin and curved.
feedback.vi: Vầng trăng này mảnh và cong.
label.en: thin Moon
label.vi: trăng lưỡi liềm
image.brief: Dùng lại hình `explore_crescent`. Từ khoá tìm ảnh (EN): crescent moon twilight
image.alt.en: A bright curve of light
image.alt.vi: Vệt sáng cong cong trên trời

#### option q1_lantern
correct: false
feedback.en: A lantern is made by people.
feedback.vi: Đèn lồng do người làm ra.
label.en: round lantern
label.vi: đèn lồng tròn
image.brief: [ảnh] Một chiếc đèn lồng giấy tròn màu trắng ngà hay vàng nhạt đang sáng, treo trên hiên nhà hay cành cây, nền tối; đèn tròn, cỡ gần bằng ảnh trăng tròn (để là lựa chọn sai gần); không chữ, không hoa văn chữ, không logo, không người. Ảnh vuông hoặc ngang (thẻ ba lựa chọn 5:2 câu q1, q5, thẻ từ 2:1, ảnh giỏ vuông bài 5). Từ khoá tìm ảnh (EN): round paper lantern glowing night; white paper lantern hanging
image.alt.en: A round paper lantern
image.alt.vi: Chiếc đèn lồng giấy tròn
> Hình gốc của chủ đề từ SK-071 (29/11; trước là món kệ `tray_lantern`): câu q5, từ `lantern` và giỏ "Near us" bài 5 trỏ về đây. Cùng ảnh, cùng crop.

#### option q1_full
correct: true
label.en: full Moon
label.vi: trăng tròn
image.brief: Dùng lại hình `explore_full`. Từ khoá tìm ảnh (EN): full moon over trees
image.alt.en: A bright white disc in a dark sky
image.alt.vi: Đĩa trắng sáng trên trời tối

### q2
id: 1da4db16-3725-4eb2-ab74-c34a892a4438
format: true_false
version: 2
dok: 1
> dựa trên ô Mid-Autumn ("At Mid-Autumn, we watch the round Moon.")
> SK-193 (22/12): đổi từ câu chép câu Học sang câu Sai về hình trăng Trung thu.
prompt.en: At Mid-Autumn, the Moon looks thin.
prompt.vi: Đêm Trung thu, trăng mảnh như lưỡi liềm.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
answer: false
hint.en: Think of carrying lanterns at Mid-Autumn.
hint.vi: Em nhớ lại đêm rước đèn Trung thu nhé.
explanation_correct.en: The Mid-Autumn Moon is round.
explanation_correct.vi: Trăng Trung thu tròn vành vạnh.
explanation_wrong.en: This is false. That Moon is round.
explanation_wrong.vi: Câu này sai. Trăng đêm ấy tròn.
feedback_true.en: The Mid-Autumn Moon is big and round.
feedback_true.vi: Trăng Trung thu to và tròn lắm.

### q3
id: e83254af-1e8e-4cd0-ad17-63f25a0e151d
format: single_choice
version: 2
dok: 1
> dựa trên ô Thin Moon (`fact` "We often see thin Moons near sunset.")
> SK-193 (22/12): đổi điều được hỏi (câu cũ chép câu Học).
prompt.en: When do we often see thin Moons?
prompt.vi: Mình hay thấy trăng lưỡi liềm lúc nào?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think about the end of the day.
hint.vi: Em nghĩ tới lúc sắp hết ngày nhé.
explanation_correct.en: Yes! Look up as the sky darkens.
explanation_correct.vi: Đúng rồi! Chiều tối, em nhìn lên trời nhé.
explanation_wrong.en: The answer is near sunset. The sky glows orange.
explanation_wrong.vi: Đáp án là lúc Mặt Trời sắp lặn. Trời ửng màu cam.

#### option q3_noon
correct: false
feedback.en: The noon sky is very bright.
feedback.vi: Trời buổi trưa sáng chói.
label.en: at noon
label.vi: buổi trưa
image.brief: Dùng lại hình `q4_noon` ở bài `bau-troi-ngay-va-dem/mat-troi-moc-mat-troi-lan`. Từ khoá tìm ảnh (EN): noon sky village
image.alt.en: A blue sky over a house
image.alt.vi: Trời xanh trên mái nhà

#### option q3_sunset
correct: true
label.en: near sunset
label.vi: lúc Mặt Trời lặn
image.brief: Dùng lại hình `explore_sunset` ở bài `bau-troi-ngay-va-dem/mat-troi-moc-mat-troi-lan`. Từ khoá tìm ảnh (EN): orange sunset river
image.alt.en: An orange evening sky over water
image.alt.vi: Trời chiều màu cam trên sông

#### option q3_rain
correct: false
feedback.en: Rain clouds hide the whole sky.
feedback.vi: Mây mưa che kín bầu trời.
label.en: in heavy rain
label.vi: lúc mưa to
image.brief: Dùng lại hình `q4_rain` ở bài `thoi-tiet-va-cac-mua/mua-mua-va-mua-kho`. Từ khoá tìm ảnh (EN): heavy rain street
image.alt.en: Water pouring onto a street
image.alt.vi: Nước mưa trút xuống đường

### q4
id: 15afbf13-5d8d-4493-b277-b1465c8fb8f5
format: order_sequence
version: 1
dok: 2
> dựa trên ô Thin Moon (trăng mảnh), ô Moon by day ("half a Moon by day"; hình nửa vầng) và ô Full Moon (trăng tròn)
prompt.en: Start with the thinnest Moon. Put them in order.
prompt.vi: Bắt đầu từ vầng trăng mảnh nhất. Em xếp theo thứ tự nhé.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
answer: q4_thin, q4_half, q4_full
hint.en: Look at how much of the Moon shines.
hint.vi: Em nhìn xem vầng trăng sáng nhiều hay ít nhé.
> version giữ 1 (SK-163): chỉ đổi lời gợi ý (không nói đáp án, K12).
explanation_correct.en: Yes! Thin, then half, then a round Moon.
explanation_correct.vi: Đúng rồi! Mảnh, rồi nửa vầng, rồi tròn.
explanation_wrong.en: The order is thin, half, then full.
explanation_wrong.vi: Thứ tự là trăng lưỡi liềm, nửa vầng, rồi trăng tròn.
> DOK 2: so ba hình dạng, xếp từ mảnh tới tròn (SK-061 khuyến nghị 7: chỉ xếp theo hình, không gọi tên pha, không nói trăng lớn dần qua các đêm). `prompt` nêu đầu mảnh; gợi ý chỉ nhắc đầu kia. Thẻ trong file không theo thứ tự đúng. Từ lượt 4 (designer 20/11) ba thẻ là **hình vẽ** giấy cắt cùng nền xanh than, cùng cỡ, cùng màu trăng, khung vuông (ảnh nửa vầng trăng thật không khớp nền với hai ảnh kia).
> SK-071 (29/11): `q4_full`, `q4_thin` cũng là ảnh hai giỏ Chơi, nên bé đã thấy hai trong ba thẻ; thẻ mới là nửa vầng trăng, đứng giữa. Việc xếp (so độ mảnh) không đổi, vẫn DOK 2.

#### item q4_full
label.en: full Moon
label.vi: trăng tròn
image.brief: [hình vẽ] Giấy cắt style E, cùng nét, cùng nền xanh than, cùng cỡ, cùng màu trăng với `q4_thin`, `q4_half`: một vầng trăng tròn đầy giữa khung; không mặt người, không chữ. Khung vuông.
image.alt.en: A round paper Moon on navy
image.alt.vi: Vầng trăng giấy tròn trên nền xanh than

#### item q4_thin
label.en: thin Moon
label.vi: trăng lưỡi liềm
image.brief: [hình vẽ] Giấy cắt style E, cùng nền, cùng cỡ, cùng màu trăng với hai thẻ kia: một vầng trăng lưỡi liềm mảnh giữa khung; không chữ. Khung vuông.
image.alt.en: A thin paper curve on navy
image.alt.vi: Vệt giấy cong mảnh trên nền xanh than

#### item q4_half
label.en: half Moon
label.vi: nửa vầng trăng
image.brief: [hình vẽ] Giấy cắt style E, cùng nền, cùng cỡ, cùng màu trăng với hai thẻ kia: nửa vầng trăng (nửa sáng, cạnh thẳng) giữa khung; không chữ. Khung vuông.
image.alt.en: Half a paper disc on navy
image.alt.vi: Nửa đĩa giấy trên nền xanh than

### q5
id: 7907e948-f673-4fa0-8149-be8904d9a08e
format: single_choice
version: 4
dok: 2
> dựa trên ô Thin Moon ("A thin Moon looks curved, like a smile.")
> SK-193 (22/12): đổi từ "round, night sky" (lựa chọn vô lý) sang so hình cong. Đáp án là quả chuối. Các dòng `>` cũ là lịch sử.
> version 3 (SK-164, R vòng 1): lựa chọn sai `q5_ball` (quả bóng) đổi thành quả cam trên cỏ (ảnh bóng có hình in nhỏ trên thân, lỗi K3 nhẹ); đổi lựa chọn nên bump 2 thành 3 (HEAD sau SK-163 là 2). Giữ `id`, đáp án, điều được hỏi.
> Lịch sử, version 2 (SK-163): prompt bỏ "far up high" (xa dạy ở bài 5, 6), nay "in the night sky"; đáp án giữ. Vòng 2 (Z2): lựa chọn sai đèn lồng đổi thành quả bóng.
prompt.en: Which one curves like a thin Moon?
prompt.vi: Cái nào cong như trăng lưỡi liềm?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Draw a smile in the air.
hint.vi: Em thử vẽ một nụ cười trong không khí nhé.
explanation_correct.en: Yes! It bends just like that Moon.
explanation_correct.vi: Đúng rồi! Nó cong giống vầng trăng ấy.
explanation_wrong.en: The answer is the banana. It curves.
explanation_wrong.vi: Đáp án là quả chuối. Chuối cong cong.
> version giữ 1 (SK-163 vòng 3): bỏ "far away" (chữ dạy ở bài 5, 6); cần clip.
> **E2 29/11 tối (SK-082 danh sách Quiz Explorer, #10 4·q5):** câu cũ "Which one is up in the night sky?" (đáp án trăng lưỡi liềm, ý 4.2, đã hỏi bốn lần) thay bằng câu hỏi ý chính một (4.1 trăng tròn, trước chỉ có câu DOK 1). `## Lộ trình` ghi câu 5 là `single_choice`: câu mới **giữ SC**, không đổi khoá format; không chuyển sang q4 (`order_sequence` cũ xếp độ mảnh, ý 4.1 và 4.2). Đáp án đổi sang trăng trên mái nhà (`q5_full`, ảnh thẻ Chơi `tray_moon_roofs`); đèn lồng, quả chuối giữ (quả chuối là hình gốc `q5_banana`). Câu thay, giữ `id` cũ của ô (gắn lại 29/11 đêm), cần `tts` `prompt`, giải thích, nhãn `q5_full`, `feedback` quả chuối; `hint`, `feedback` đèn lồng giữ chữ. Đáp án đúng vẫn ở chỗ hai trong file.
> DOK 2: bé phải ghép hai dấu hiệu: tròn (loại quả chuối cong) và ở rất xa (loại đèn lồng tròn treo gần). Ảnh đáp án là trăng tròn nhô trên mái nhà, thấy rõ trăng ở cao hơn mái nhà.
> *(Trước E2, câu cũ; giữ làm lịch sử:)* DOK 2: phân biệt trăng với hai vật gần có hình giống (áp ý kệ Chơi vào câu mới). Ba ảnh đã gặp ở Học, kệ. `alt` đáp án ("A bright curve of light") không có chữ "night", "sky", "up".
> SK-071 (29/11): kệ cũ bỏ, đèn lồng (đã gặp ở câu q1) và quả chuối (mới) không còn ở Chơi. Đáp án (trăng lưỡi liềm, ảnh ô Học và thẻ giỏ) là ảnh quen cạnh một ảnh mới (chuối) và một ảnh vừa gặp ở q1. PM chọn: (a) chấp nhận (chuối là vật quen ngoài đời; DOK 2 đến từ ý gần, xa, không từ hình); (b) đổi lựa chọn chuối sang một ảnh đã có trong bài. Content-editor nghiêng về (a). Brief gốc ảnh quả chuối chuyển về `q5_banana`. *(E2 29/11 tối: đáp án nay là trăng trên mái nhà, thẻ Chơi bé vừa xếp; câu hỏi PM (a)/(b) vẫn áp cho quả chuối.)*

#### option q5_ball
correct: false
feedback.en: An orange is round, like a ball.
feedback.vi: Quả cam tròn như quả bóng.
label.en: round orange
label.vi: quả cam tròn
image.brief: [ảnh] **Ảnh mới (SK-164):** một quả cam tròn nguyên quả trên cây giữa lá xanh, nắng ban ngày (ảnh designer chốt `Orange_on_the_tree`, PD), một quả, không bổ, không bóc; không người, không tem, không chữ, không bao bì, không hình in. Khung 5:2. Khác hẳn `q5_full` (trăng vàng giữa trời tối): nền lá xanh, ban ngày, trên cây. Từ khoá tìm ảnh (EN): single orange fruit on grass daytime; whole orange on wooden table
image.alt.en: An orange fruit among green leaves
image.alt.vi: Quả cam giữa những lá xanh
> SK-164 vòng 1b (11/12, theo ảnh designer `Orange_on_the_tree`): ảnh là một quả cam trên cây giữa lá xanh, ban ngày; `feedback` và `alt` đổi cho khớp (chỉ đổi lời, `version` giữ 3). K11: cam sáng, xanh lá, trên cây khác hẳn trăng vàng giữa trời tối; K10 không đổi. Brief cũ "trên cỏ hay bàn gỗ" bên dưới thay bằng ảnh cam trên cây.
> SK-164 (R vòng 1, 11/12): khoá `q5_ball` giữ để khỏi đổi id khối nếu designer đặt `q5.q5_ball` mới; nếu đổi khoá thành `q5.q5_orange` thì editor đổi tên khối theo. **Việc designer:** ảnh quả cam CC0/PD/CC BY thay ảnh bóng đỏ ở `q5.q5_ball` trong `mat-trang-doi-hinh.json` (nguồn cũ "A cherry utility ball in a field" có hình in trên thân; bỏ). Bảng: khoá `q5.q5_ball` · quả cam · `alt` "An orange fruit on the grass" · "Quả cam trên bãi cỏ" · chữ bé nghe tả ảnh cũ: `feedback` "A ball rolls on the ground." / "Quả bóng lăn trên mặt đất.", nhãn "round ball" / "quả bóng tròn" (đã đổi). `alt` không có chữ "round", "night", "sky". Ghi chú K11: cam cũng tròn, nhưng nằm dưới đất, ban ngày; không "tối".
> Lịch sử, vòng 2 Z2 (SK-163, 11/12): thay lựa chọn sai `q5_lantern` (đèn lồng giấy vàng, nền đen, cùng "tròn, vàng, tối" với trăng, tester K11) bằng quả bóng trên cỏ ban ngày (khác hẳn bằng mắt: sáng, xanh, dưới đất). **Việc designer:** tìm ảnh CC0/PD/CC BY, khoá mới `q5.q5_ball` thay `q5.q5_lantern` trong `mat-trang-doi-hinh.json` (khung 5:2); bỏ ảnh đèn lồng khỏi q5 (ảnh `q1_lantern` giữ ở q1, giảm một chỗ dùng ảnh đèn lồng trong bài). Bỏ khoá `q5.q5_lantern` sau khi có khoá mới.

#### option q5_lantern
correct: false
feedback.en: This lantern is round all over.
feedback.vi: Chiếc đèn lồng này tròn đều.
label.en: round lantern
label.vi: đèn lồng tròn
image.brief: Dùng lại hình `q1_lantern`. Từ khoá tìm ảnh (EN): round paper lantern
image.alt.en: A round paper lantern
image.alt.vi: Chiếc đèn lồng giấy tròn

#### option q5_banana
correct: true
label.en: banana
label.vi: quả chuối
image.brief: [ảnh] Một quả chuối chín vàng nằm cong trên nền tối hay mặt bàn gỗ sẫm, chụp từ trên xuống, thấy rõ hình cong; không nhãn dán, không chữ, không tay. Ảnh vuông hoặc ngang (thẻ ba lựa chọn 5:2 câu q5). Từ khoá tìm ảnh (EN): single banana dark background; one ripe banana dark table
image.alt.en: A curved yellow fruit
image.alt.vi: Quả chuối vàng
> Hình gốc của bài từ SK-071 (29/11; trước là món kệ `tray_banana`). Cùng ảnh, cùng crop.

### q6
id: fcf6ddc5-42ee-4138-93a1-2efac1506c8a
format: true_false
version: 2
dok: 2
misconception: moon_only_at_night
> SK-193 (22/12): đổi "only at night" (chữ lộ) sang câu Đúng. Các dòng `>` cũ là lịch sử.
> dựa trên ô Moon by day ("Sometimes we see half a Moon by day."; ảnh trăng trên trời xanh)
> K13 miễn (SK-163): `explanation_correct` đúng câu `correction` ở `_topic.md` để thẻ Tổng kết dùng (pm chốt 11/12).
prompt.en: The Moon can show up by day.
prompt.vi: Ban ngày cũng có lúc thấy trăng.
image.brief: Dùng lại hình `explore_day_moon`. Từ khoá tìm ảnh (EN): half moon daytime blue sky
image.alt.en: A pale half shape in a blue sky
image.alt.vi: Nửa vầng sáng nhạt trên trời xanh
answer: true
hint.en: Look up on a sunny morning.
hint.vi: Em nhìn lên trời vào một buổi sáng nắng nhé.
explanation_correct.en: Yes! It can look pale up there.
explanation_correct.vi: Đúng rồi! Trăng ban ngày trông nhạt màu.
explanation_wrong.en: This is true. Look for a pale Moon.
explanation_wrong.vi: Câu này đúng. Em thử tìm vầng trăng nhạt nhé.
feedback_false.en: Some mornings, the Moon is still there.
feedback_false.vi: Có buổi sáng, trăng vẫn còn trên trời.
> Câu misconception (`moon_only_at_night`), bằng hình, DOK 2: bé chỉ quen thấy trăng ban đêm sẽ chạm ngón cái lên. Câu chỉ kiểm một việc. SK-190: hình là cảnh nắng ban ngày, không có trăng, để hình không tự trả lời; tạm trùng hình w2, chờ ảnh trời xanh (ticket SK-190, Thảo luận → designer). "only" là câu khẳng định (không chữ phủ định). `explanation_correct` là đúng câu `correction` ở `_topic.md`.
> [CẦN KIỂM] Quan niệm `moon_only_at_night` (mục Misconceptions ở `_topic.md`).

## Từ vựng

### moon
id: a8f0c8db-652e-4756-9cb0-9bb41c37c6f9
tier: core
term.en: Moon
term.vi: Mặt Trăng
example.en: The Moon shines in the night sky.
example.vi: Trăng sáng trên bầu trời đêm.
image.brief: Dùng lại hình `explore_full`. Từ khoá tìm ảnh (EN): full moon over trees
image.alt.en: A bright white disc in a dark sky
image.alt.vi: Đĩa trắng sáng trên trời tối

### full_moon
id: 8b2f00a4-126e-4dcd-8013-cf4ceb2e876e
tier: core
term.en: full Moon
term.vi: trăng tròn
example.en: We watch the full Moon at Mid-Autumn.
example.vi: Đêm Trung thu, mình ngắm trăng tròn.
image.brief: Dùng lại hình `explore_full`. Từ khoá tìm ảnh (EN): full moon night sky
image.alt.en: A bright white disc in a dark sky
image.alt.vi: Đĩa trắng sáng trên trời tối
> Lượt 4 (designer lượt 3): thẻ từ dùng ảnh trăng tròn `explore_full`, bỏ bản 2:1 hình Trung thu.

### crescent
id: 7e628857-a204-47dc-80cb-04c76a1a8971
tier: extra
term.en: crescent
term.vi: trăng lưỡi liềm
example.en: A crescent Moon looks like a banana.
example.vi: Trăng lưỡi liềm trông như quả chuối.
image.brief: Dùng lại hình `explore_crescent`. Từ khoá tìm ảnh (EN): crescent moon twilight
image.alt.en: A bright curve of light
image.alt.vi: Vệt sáng cong cong trên trời
> Từ khó, `extra` (SK-061 khuyến nghị 5, như "stalactite" ở *Núi, sông và biển*).

### lantern
id: dfdc075f-eccb-4235-9cae-9e61b840dd1a
tier: extra
term.en: lantern
term.vi: đèn lồng
example.en: I carry a lantern at Mid-Autumn.
example.vi: Em rước đèn lồng dịp Trung thu.
image.brief: Dùng lại hình `q1_lantern`. Từ khoá tìm ảnh (EN): round paper lantern glowing night
image.alt.en: A round paper lantern
image.alt.vi: Chiếc đèn lồng giấy tròn
> "shape" đã là từ của *Cây quanh em* bài 6 nên không lấy làm từ vựng ở đây.

## Thưởng

### mid_autumn_moon_card
id: 01320c29-0880-4699-82c9-0b5f3e21a2f1
set: sky
rarity: rare
name.en: Mid-Autumn Moon
name.vi: Trăng Trung thu
tag.en: Round and bright
tag.vi: Tròn và sáng
fact.en: Families eat mooncakes under this Moon.
fact.vi: Cả nhà ăn bánh trung thu dưới trăng này.
image.brief: [hình vẽ] Giấy cắt style E (designer vẽ 20/11): trăng tròn lớn, vàng nhạt, sau một chùm đèn lồng giấy nhiều màu treo cao, nền trời đêm; khác ảnh `explore_mid_autumn` (trăng lớn hơn, chiếm phần lớn khung); không người, không mặt người, không chữ trên đèn, không logo. Khung vuông. Từ khoá tìm ảnh (EN): big full moon lanterns; mid autumn festival moon lanterns; harvest moon lanterns
image.alt.en: A big golden Moon behind lanterns
image.alt.vi: Vầng trăng vàng lớn sau những chiếc đèn lồng
> Ticket gợi ý "Trăng rằm": đổi thành "Trăng Trung thu" vì *Thời tiết và các mùa* đã chốt không nói ngày rằm, lịch âm trong chữ bé nghe.
> [CẦN KIỂM] Trăng Trung thu tròn; bánh trung thu (không nói ngày âm lịch).

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q2, q3, q5, q6, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** ảnh chụp trăng thật trên nền trời (SK-061 khuyến nghị designer 4), trừ năm hình vẽ giấy cắt designer vẽ 20/11 vì không có ảnh hợp lệ: `explore_mid_autumn` (ô Học, câu q3 một hình), thẻ `mid_autumn_moon_card`, ba thẻ câu q4 `q4_thin`, `q4_half`, `q4_full` (lượt 4).
- **Không dùng:** nguyệt thực, trăng đỏ máu, ảnh trăng chụp qua kính thiên văn cận cảnh (thấy rõ miệng hố, không còn trời), cờ, người trên trăng, ảnh trăng có mặt người hay chú Cuội vẽ thêm, chữ trên đèn lồng.
- **Một câu, một kệ, một loại hình:** kệ sáu ảnh; mọi câu là ảnh chụp.
- **Món bẫy:** đèn lồng tròn, quả chuối chụp trên nền tối, cỡ gần bằng trăng trên kệ, để là bẫy thật (bé phải nhìn kỹ: treo trên hiên, nằm trên bàn).
- **Ảnh mới (chín):** `explore_full`, `explore_crescent`, `explore_day_moon`, `explore_mid_autumn`, `tray_moon_roofs`, `tray_crescent_palm`, `tray_lantern`, `tray_banana` (`q4_half`, `explore_mid_autumn`, `mid_autumn_moon_card` nay là hình vẽ). `explore_full`, `explore_crescent`, `tray_lantern` là hình gốc của chủ đề: giữ đúng key và `alt`.
- **Dùng lại:** bài 1 `explore_plants`; bài 3 `explore_sunset`; hàng rào tre.
- **Màu:** Học: Full Moon `vang_hoe`, Thin Moon `cham`, Moon by day `gi_dong`, Mid-Autumn `do_son`. Giỏ (SK-071, 29/11): Trăng tròn `vang_hoe`, Trăng lưỡi liềm `cham` (nhóm Ở gần mình `do_son` bỏ).
- **Màn giỏ (SK-071 bước 2):** "Round Moon" là hình vẽ trăng giấy tròn `q4_full`, "Thin Moon" là hình vẽ trăng giấy lưỡi liềm `q4_thin` (thẻ: bốn ảnh chụp trăng thật, hai tròn, hai lưỡi liềm). Ảnh giỏ là hình vẽ, kệ toàn ảnh chụp (kệ vẫn một loại hình). Hai món bẫy (đèn lồng, chuối) không còn trên kệ: dòng "Món bẫy" ngay trên là lịch sử.
- **Việc ảnh (mục ảnh `content/images/explorer/bau-troi-ngay-va-dem/mat-trang-doi-hinh.json`):** chuyển `tray.tray_lantern` → `q1.q1_lantern`, `tray.tray_banana` → `q5.q5_banana` (cùng ảnh, cùng crop). Thêm mục giỏ dùng lại hình có sẵn: `tray.tray_round` (`q4_full`), `tray.tray_thin` (`q4_thin`). Bốn thẻ giữ nguyên mục ảnh; riêng `tray.tray_crescent_palm` sửa `alt` thành "A curve of light above dark trees" · "Vệt sáng cong trên rặng cây tối". Không cần ảnh mới.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), sau khi đổi giỏ; chốt sau khi chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `q4_full`, `q4_thin` hình vẽ | thẻ câu q4, ảnh giỏ | 2 mỗi hình |
  | `q1_lantern` đèn lồng | q1, từ `lantern` | 2 (q5 đổi sang quả bóng `q5_ball` từ vòng 2 SK-163; trước bốn, bỏ món kệ) |
  | `q5_banana` quả chuối | q5 | 1 (trước hai) |
  | `explore_full` trăng tròn | Học, thẻ, q1, từ `moon`, từ `full_moon` | 5 (không do giỏ; quá từ trước, SK-077) |
  | `explore_crescent` trăng lưỡi liềm | Học, thẻ, q1, q2, q5, từ `crescent` | 6 (không do giỏ; quá từ trước, SK-077) |
  | `tray_moon_roofs`, `tray_crescent_palm` | thẻ | 1 mỗi ảnh |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (moon, full_moon). Chơi `sort_into_groups` (SK-071 bước 2, 29/11): hai giỏ (`tray_round`, `tray_thin`, theo thứ tự mở), bốn thẻ (hai, hai), không món bẫy. Khởi động `true_false` (w1 Đúng, w2 Sai). Quiz `single_choice` (q1, q5; ba lựa chọn), `true_false` (q2 Đúng, q3 Đúng, q6 Sai), `order_sequence` (q4, ba thẻ). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`moon_only_at_night`).
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Round Moon" mở; chạm Trăng lúc hoàng hôn → thẻ về kệ, đọc `feedback` ("Look! Does it curve like a banana?"); chạm Trăng giữa đêm, Trăng trên mái nhà → giỏ đóng, giỏ "Thin Moon" mở; chạm Trăng lúc hoàng hôn, Trăng trên rặng cây → `done` và mũi tên sang Quiz.
- *(Lịch sử, khay SK-072 trước 29/11: Trăng tròn, Trăng trên mái nhà, Trăng lưỡi liềm → `balanced`; kéo Đèn lồng tròn hay Quả chuối vào khay → bị từ chối, đọc `has_limited`.)*
- **Khởi động trỏ:** w1 → bài 3, w2 → bài 1 của chủ đề này.
- **Thẻ thưởng:** `mid_autumn_moon_card`, `rare`.
- **Từ EN có thể ngoài Starters/Movers:** crescent, Mid-Autumn, mooncakes, lantern, pale, patches, curved, palms. Nghe thử giọng EN đọc "Mid-Autumn", "crescent"; giọng VI đọc "vành vạnh", "lưỡi liềm", "bánh trung thu".
