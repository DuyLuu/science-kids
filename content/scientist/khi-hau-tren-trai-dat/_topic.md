---
id: e94a31ce-95d5-417e-97b7-27e801c28211
slug: khi-hau-tren-trai-dat
age_group: scientist
order: 4
strand: earth_sky
level: 4
difficulty:
  abstraction: 3
  prior_knowledge: 2
  misconception: 2
  vocabulary: 2
  science_skill: 3
prerequisites: [he-mat-troi-va-trong-luc]
is_free: false
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: Climates of the world
vi: Khí hậu trên Trái Đất
> Tên theo `syllabus.md` mục 5, Scientist #4; khớp `syllabus.json` khoá `new-climates-of-the-world`. Chủ đề mới, không có unit Oak: không có dòng `oak_unit_ref`.

## Câu hỏi lớn
en: Why are some places on Earth hot, cold, wet or dry?
vi: Vì sao có nơi nóng, nơi lạnh, nơi mưa nhiều, nơi khô hạn?
> Giữ nguyên câu của SK-100. Bài 1 cho cách nói "nóng, lạnh, mưa nhiều, khô" bằng khí hậu (trung bình nhiều năm, biểu đồ khí hậu); bài 2 trả lời "nóng, lạnh" (nắng thẳng ở xích đạo, nắng xiên và băng ở hai cực); bài 3 xếp thành các đới; bài 4 trả lời "mưa nhiều" theo mùa (gió mùa); bài 5 trả lời "khô" (sa mạc); bài 6 thêm biển (dòng hải lưu chở hơi ấm); bài 7 (capstone) nối khí hậu với nơi sống. Câu hỏi mở bài 7 nên trả lời lại câu này.

## Misconceptions

> Bốn key đầu thêm 03/12 khi soạn bài 1–4 (SK-105, người A, nháp AI, `id` trống cho dev chạy `ids`). Người soạn bài 5–7 (người B) thêm key của bài mình **sau** key `monsoon_is_a_storm`. Ứng viên còn lại cho người B (nháp): "sa mạc nào cũng nóng" (bài 5); "nước biển chỉ có sóng, không chảy thành dòng xa" (bài 6); "gấu Bắc Cực và chim cánh cụt sống cùng một nơi" (bài 7).

### weather_equals_climate
id: 2d874e62-a0c9-4c58-9c6d-09712f678a84
statement.en: Weather and climate are the same thing. One snowy day means a cold climate.
statement.vi: Thời tiết và khí hậu là một. Một ngày có tuyết nghĩa là khí hậu lạnh.
correction.en: Weather is the air right now. Climate is the usual weather over about thirty years.
correction.vi: Thời tiết là không khí ngay lúc này. Khí hậu là kiểu thời tiết quen thuộc trong khoảng ba mươi năm.
> [CẦN KIỂM] Khí hậu thường tính bằng giá trị trung bình ba mươi năm ("climate normals" của Tổ chức Khí tượng Thế giới). Nguồn (chưa mở): WMO, "Climate normals", https://wmo.int/ ; NOAA SciJinks, "What's the difference between weather and climate?". Ý sai sinh ra vì hai chữ hay dùng lẫn trong lời nói hằng ngày.
note: Bài 1 (đoạn một, hai, ba bác; Dừng lại nghĩ sau đoạn hai; câu q6 lời Na). Discoverer *Đá và đất* có key `weather_is_climate` nhưng không câu nào gắn (SK-063); chủ đề này là nơi dạy. Thêm 03/12 cho SK-105, nháp AI.

### equator_closer_to_sun
id: 7ec0e9a1-b621-4b08-aa6a-663a990952de
statement.en: The equator is hot because it is closer to the Sun.
statement.vi: Xích đạo nóng vì nó ở gần Mặt Trời hơn.
correction.en: All of Earth is about the same distance from the Sun. The equator is hot because sunlight hits it directly.
correction.vi: Mọi nơi trên Trái Đất cách Mặt Trời gần như bằng nhau. Xích đạo nóng vì nắng chiếu thẳng xuống đó.
> [CẦN KIỂM] Bán kính Trái Đất khoảng sáu nghìn bốn trăm ki-lô-mét, còn khoảng cách tới Mặt Trời khoảng một trăm năm mươi triệu ki-lô-mét; chỗ chênh giữa xích đạo và hai cực không đáng kể. Nguồn (chưa mở): NASA Space Place, "What causes the seasons?"; NASA Earth Observatory, "Climate and Earth's Energy Budget". Ý sai sinh ra vì xích đạo "phình" ra giữa quả cầu, và cùng gốc với ý sai về mùa (Scientist #1 bài 4).
note: Bài 2 (đoạn hai, ba bác; câu q6 lời Na). Scientist #1 bài 4 đã bác "mùa hè vì gần Mặt Trời"; bài này áp cách nghĩ đó cho từng vùng. Thêm 03/12 cho SK-105, nháp AI.

### same_latitude_same_climate
id: b9c7d821-5b10-4284-8c49-47f832cadf71
statement.en: Places at the same distance from the equator always have the same climate.
statement.vi: Những nơi cách xích đạo bằng nhau thì luôn có khí hậu giống nhau.
correction.en: Mountains and seas change climates too. A tall mountain near the equator can have snow.
correction.vi: Núi và biển cũng làm khí hậu khác đi. Một ngọn núi cao gần xích đạo vẫn có thể có tuyết.
> [CẦN KIỂM] Đỉnh Ki-li-man-gia-rô (khoảng năm nghìn tám trăm chín mươi lăm mét, khoảng ba độ vĩ nam) có băng tuyết; càng lên cao, không khí càng lạnh, trung bình khoảng sáu độ rưỡi mỗi một nghìn mét; nơi gần biển có mùa đông ấm hơn nơi sâu trong lục địa cùng vĩ độ. Nguồn (chưa mở): NASA Earth Observatory, "Kilimanjaro"; Met Office, "Lapse rate"; NOAA, "Ocean and climate". Ý sai sinh ra vì các đới vẽ thành dải đều trên quả cầu.
note: Bài 3 (đoạn năm bác; Dừng lại nghĩ sau đoạn bốn; câu q6 lời Na). Thêm 03/12 cho SK-105, nháp AI. SK-138 (08/12, E): `correction` bỏ "và gió" cho khớp bài 3 viết lại (chỉ núi và biển; gió để bài 4).

### monsoon_is_a_storm
id: 9cc17fc5-d4b4-4a89-8ee9-af816f0f9b50
statement.en: A monsoon is just one big storm that passes by.
statement.vi: Gió mùa chỉ là một cơn bão lớn đi qua.
correction.en: A monsoon is a wind that changes direction with the seasons. It brings months of rain.
correction.vi: Gió mùa là gió đổi chiều theo mùa. Nó mang tới nhiều tháng mưa.
> [CẦN KIỂM] Gió mùa là hệ gió đổi hướng theo mùa do đất liền và biển nóng lên khác nhau (cùng với dải hội tụ nhiệt đới dịch chuyển); mùa mưa gió mùa gồm nhiều đợt mưa trong nhiều tuần, nhiều tháng, không phải một cơn bão. Nguồn (chưa mở): NOAA National Weather Service, "What is the monsoon?"; Met Office, "What is a monsoon?". Ý sai sinh ra vì tin tức hay nói "mưa gió mùa" kèm lũ, bão.
note: Bài 4 (đoạn một định nghĩa, đoạn ba tới năm bác; câu q6 lời Na). Discoverer *Thời tiết và thiên tai* bài 3 dạy bão (typhoon); bài này tách gió mùa khỏi bão. Thêm 03/12 cho SK-105, nháp AI.

### deserts_always_hot
id: b4932f8e-0e7c-46bd-ae59-58e2a79be307
statement.en: Deserts are always hot and sandy. A cold place cannot be a desert.
statement.vi: Sa mạc lúc nào cũng nóng và đầy cát. Nơi lạnh không thể là sa mạc.
correction.en: A desert is a place with very little rain. Some deserts are cold, like icy Antarctica.
correction.vi: Sa mạc là nơi có rất ít mưa. Có sa mạc lạnh, như châu Nam Cực phủ băng.
> [CẦN KIỂM] Sa mạc được định nghĩa theo lượng mưa (thường dưới khoảng hai trăm năm mươi mi-li-mét mỗi năm), không theo nhiệt độ; châu Nam Cực là sa mạc lớn nhất; Gô-bi có mùa đông rất lạnh; chỉ khoảng một phần năm diện tích sa mạc là đồi cát. Nguồn (chưa mở): USGS, "What is a desert?"; NASA Earth Observatory, "Desert" (Mission: Biomes); Encyclopaedia Britannica, "Gobi". Ý sai sinh ra vì tranh ảnh sa mạc hầu như luôn là đồi cát dưới nắng.
note: Bài 5 (đoạn một, năm bác; câu q6 lời Na). Thêm 03/12 cho SK-105 (người B), nháp AI. SK-138 (08/12, F): bỏ "và Gô-bi" khỏi `correction` vì đoạn ba bài 5 viết lại không còn nói mùa đông Gô-bi (K10).

### sea_water_stays_put
id: e83196d2-3d61-48f4-8d2c-45b0df73c370
statement.en: The water in the sea stays in one place. Only the waves move.
statement.vi: Nước biển cứ ở yên một chỗ. Chỉ có sóng là chuyển động.
correction.en: Huge rivers of water flow through the oceans. They carry heat far around Earth.
correction.vi: Những dòng nước khổng lồ chảy khắp các đại dương. Chúng chở hơi ấm đi rất xa quanh Trái Đất.
> [CẦN KIỂM] Sóng chủ yếu truyền năng lượng, nước gần như dao động tại chỗ; còn dòng hải lưu đưa nước đi hàng nghìn ki-lô-mét; vòng tuần hoàn sâu (băng chuyền đại dương) mất khoảng một nghìn năm. Nguồn (chưa mở): NOAA Ocean Service, "What is a current?", "The global conveyor belt"; NOAA SciJinks, "What are ocean currents?". Ý sai sinh ra vì nhìn từ bờ chỉ thấy sóng.
note: Bài 6 (đoạn một định nghĩa, đoạn hai tới năm bác; câu q6 lời Na). Discoverer *Đại dương* chưa dạy dòng hải lưu. Thêm 03/12 cho SK-105 (người B), nháp AI.

### heat_alone_decides
id: 3863f917-1158-4c8c-89b4-8e330934235f
statement.en: Hot places always have lots of plants and animals. Heat is all they need.
statement.vi: Nơi nóng thì lúc nào cũng nhiều cây cối và con vật. Chỉ cần nóng là đủ.
correction.en: Life needs water as well as warmth. Hot deserts like the Sahara have few plants.
correction.vi: Sự sống cần cả nước lẫn hơi ấm. Sa mạc nóng như Xa-ha-ra có rất ít cây.
> [CẦN KIỂM] Nhiệt độ và lượng mưa cùng quyết định kiểu khu sinh học; rừng mưa nhiệt đới và sa mạc nóng cùng nóng nhưng khác nhau về mưa. Nguồn (chưa mở): NASA Earth Observatory, "Mission: Biomes"; Encyclopaedia Britannica, "Biome". Ý sai sinh ra vì trẻ quen hình rừng mưa nhiệt đới đầy sự sống, ghép "nóng" với "nhiều sinh vật".
note: Bài 7 (đoạn một, hai bác; câu q6 lời Na). Người B chọn key này thay ứng viên "gấu Bắc Cực và chim cánh cụt sống cùng một nơi" vì key này gắn đúng ý của chủ đề (khí hậu gồm cả hơi ấm và mưa), còn ứng viên kia là chuyện địa lý loài. Thêm 03/12 cho SK-105 (người B), nháp AI.

## Lộ trình

> Nháp content-editor 03/12 (SK-105, người A). Khối bài 1–4 khớp bài thật. Khối bài 5–7 là **khung dự kiến**: người B được đổi `thinking_tool`, `play`, `tier` trong khung này nếu giữ luật kề nhau (hai bài liền nhau không cùng dạng Chơi, dãy format sáu câu không lặp y hệt bài liền trước, bậc không giảm, bài 7 bậc 4 `capstone: true`), rồi sửa dòng `>` của khối mình.
> Mạch ý: thời tiết là từng lúc, khí hậu là kiểu thời tiết qua khoảng ba mươi năm; đọc biểu đồ khí hậu (bài 1) → nắng chiếu thẳng ở xích đạo, nắng xiên trải rộng và băng phản chiếu ở hai cực; vĩ độ (bài 2) → các đới khí hậu thành dải từ xích đạo tới cực; núi, biển, gió làm lệch dải (bài 3) → đất liền nóng và nguội nhanh hơn biển nên gió đổi chiều theo mùa, mang mùa mưa (bài 4) → sa mạc thành ra vì thiếu mưa, không chỉ vì nóng (bài 5) → dòng nước lớn trong biển chở hơi ấm đi xa (bài 6) → khí hậu quyết định nơi sống của sinh vật (bài 7, capstone).
> Stage: bài 1 opener; bài 2 tới 5 core; bài 6 apply; bài 7 review, capstone.
> **Kỹ năng đọc biểu đồ khí hậu** (ticket SK-105): bài 1 dạy cách đọc (đoạn bốn, câu q4), bài 3 so biểu đồ ba đới (đoạn bốn, câu q4, q5), bài 4 đọc biểu đồ mưa gió mùa (câu q2). Biểu đồ là hình giấy cắt không chữ, không số (mục Quy ước hình); số nằm trong lời.
> **Dạng Chơi** (hai bài liền nhau không trùng; cả chủ đề bốn dạng): axis · row · stack · cycle · row · cycle · stack (bài 5–7 dự kiến).
> **Bậc** (cột Scientist bảng bậc SK-081): bài 1, 2 bậc 1 (`axis`/`row` có ô mốc, không nhãn mũi tên, không số đo); bài 3 tới 6 bậc 2 (bài 3 `stack`, bài 4 `cycle`; bài 5 `row` không mốc); bài 7 bậc 4, `capstone: true`. Bậc không giảm.
> **Thí nghiệm** (một tới ba bài, pm chốt tối đa 3/7): bài 4 "Đất hay nước?" (hai cốc nhựa, đất, nước máy thường, đồng hồ hẹn giờ; để ngoài nắng rồi vào bóng râm, chạm thử). Bài 1, 2, 3 không thí nghiệm (bài 2 không lặp thí nghiệm đèn pin nghiêng của Scientist #1 bài 4, G4). Người B thêm nhiều nhất **hai** bài; gợi ý bài 6 "Nước lạnh chìm xuống" (lọ nhựa, nước máy, đá lạnh, màu thực phẩm). Không nước nóng, không đun, không nến hay đèn sưởi để làm "Mặt Trời"; không đồ ăn làm mô hình.
> **Format bắt buộc của chủ đề** (`single_choice`, `true_false`, `fill_blank_bank`, `order_sequence`): đã đủ ở bài 1–4 (bài 1 câu q3 `order_sequence`; câu Từ mới `fill_blank_bank` ở mọi bài 1–4). Bài 5–7 không bắt buộc thêm.
> Câu q5 `single_choice` DOK 3, câu q6 `true_false` lời Na (bắt ý sai) ở mọi bài 1–4. Dãy format sáu câu: bài 1 tf·fbb·os·sc·sc·tf; bài 2 sc·fbb·mc·tf·sc·tf; bài 3 fbb·mc·sc·tf·sc·tf; bài 4 tf·sc·mc·fbb·sc·tf. Bài 5 không được trùng dãy bài 4.
> `multi_choice` bài 1–4: bài 2 hai đáp án đúng, bài 3 ba, bài 4 một (bài 1 không có). Người B rải tiếp để không số nào quá một nửa số câu `multi_choice` của chủ đề (SK-047).

### 01-thoi-tiet-va-khi-hau
thinking_tool: spectrum
play: arrange_board/axis
q5: single_choice
q6: true_false
tier: 1
> Bậc 1 (soạn 03/12): Chơi `axis` năm ô "thời gian ngắn hơn → dài hơn" (cơn mưa rào mười phút làm ô mốc → thời tiết hôm nay → thời tiết tuần này → một mùa mưa → ba mươi năm: khí hậu), hai nhãn đầu trục, không số đo. Thẻ giấy cắt là "ô bầu trời" nhiều dần (một đám mây → một ô → một hàng bảy ô → một khối ô → một lưới lớn). Câu q3 `order_sequence` xếp cách nhà khoa học tìm ra khí hậu, khác chuỗi Chơi. Misconception `weather_equals_climate`. Không thí nghiệm. Khớp bài thật. SK-138 (08/12, E, dựng lại chữ): câu hỏi trục "How are weather and climate different?"; ghép [1,2,4]; K14 = 4 (weather, climate, average, climate graph; bỏ `rainfall`); q2 version 2 (nhãn "rain"); Chơi không đổi.

### 02-vi-sao-xich-dao-nong
thinking_tool: causal_chain
play: arrange_board/row
q5: single_choice
q6: true_false
tier: 1
> Bậc 1 (soạn 03/12): Chơi `row` năm ô "hành trình một tia nắng tới vùng cực" (nắng tới ở góc rất xiên làm ô mốc → đi qua nhiều không khí → trải trên một vùng rộng → băng trắng phản chiếu phần lớn → mặt đất vẫn lạnh cóng), không nhãn mũi tên. Khởi động w1 ôn Scientist #1 bài 4 *Vì sao có mùa?* (`recall_from`). Không dạy lại trục nghiêng, bán cầu (G4). Misconception `equator_closer_to_sun`; `multi_choice` hai đáp án đúng. Không thí nghiệm. Khớp bài thật. SK-138 (08/12, E, viết lại chữ): câu hỏi trục "Why are the poles cold, even when the Sun never sets?"; ghép [2,3,4]; K14 = 4 (latitude, reflect, midnight sun, polar night; bỏ `absorb`); Chơi không đổi.

### 03-cac-doi-khi-hau
thinking_tool: layer
play: arrange_board/stack
q5: single_choice
q6: true_false
tier: 2
> Bậc 2 (soạn 03/12): Chơi `stack` năm tầng "từ Bắc Cực xuống xích đạo" (đới cực làm ô mốc ở trên → đới lạnh → đới ôn hoà → đới khô → đới nhiệt đới), không nhãn tầng, có hình nền nửa quả cầu giấy cắt với năm dải nhạt cùng màu (không lộ thứ tự). Đới khô xếp giữa ôn hoà và nhiệt đới là cách đơn giản hoá (dải sa mạc cận nhiệt; [CẦN KIỂM] ở bài). Misconception `same_latitude_same_climate`; `multi_choice` ba đáp án đúng. Không thí nghiệm. Khớp bài thật. SK-138 (08/12, E, viết lại chữ): câu hỏi trục "What pattern do climates follow, and what bends it?"; ghép [1,3,5]; K14 = 4 (climate zone, tropical, temperate, altitude; bỏ `desert`); q2, q3, q4 version 2; Chơi không đổi.

### 04-gio-mua
thinking_tool: feedback_loop
play: arrange_board/cycle
q5: single_choice
q6: true_false
tier: 2
> Bậc 2 (soạn 03/12): Chơi `cycle` năm ô "một năm gió mùa" (mùa hè, đất liền nóng hơn biển làm ô mốc → gió ẩm thổi từ biển vào → mưa lớn, mùa mưa → mùa đông, đất liền lạnh hơn biển → gió khô thổi ra biển, mùa khô → về ô đầu), không nhãn mũi tên, có hình nền. Có thí nghiệm "Đất hay nước?". Ví dụ Nam Á, Tây Phi, Bắc Úc; Việt Nam một câu (pm 03/12, G5). Không bản đồ gió mùa thật; sơ đồ đất–biển tượng trưng. Misconception `monsoon_is_a_storm`; `multi_choice` một đáp án đúng. Thẻ thưởng `mawsynram` (`rare`). Khớp bài thật. SK-138 (08/12, E, viết lại chữ): câu hỏi trục "Why does a monsoon bring rain in summer but not in winter?"; ghép [2,3,5]; K14 = 4 (monsoon, moist, downpour, reverse; bỏ vapour, condense); w2, q3 version 2; Chơi, thí nghiệm không đổi.

### 05-sa-mac-hinh-thanh
thinking_tool: causal_chain
play: arrange_board/row
q5: single_choice
q6: true_false
tier: 2
> Bậc 2 (soạn 03/12, người B): Chơi `row` năm ô **không ô mốc**, chuỗi "bóng mưa" (gió ẩm thổi vào từ biển → không khí leo lên núi và lạnh đi → mưa rơi ở sườn đón gió → không khí khô đổ xuống sườn bên kia → vùng đất phía sau rất ít mưa). Sa mạc định nghĩa theo mưa; ba nguyên nhân: dải khí chìm, vùng bóng mưa, nằm sâu trong lục địa; sa mạc vùng cực (Nam Cực) cạnh Xa-ha-ra, Gô-bi làm ví dụ "xa biển". Misconception `deserts_always_hot`; `multi_choice` hai đáp án đúng. Dãy format fbb·tf·mc·sc·sc·tf (khác bài 4). Không thí nghiệm. Thẻ thưởng `atacama` (common). Khớp bài thật. SK-138 (08/12, F, viết lại chữ): đoạn đọc mở bằng câu hỏi dẫn, thêm câu hỏi trục "Why do some places get almost no rain?"; ghép ý chính [1,2,4]; K14 = 4; q1 đổi ba lựa chọn sai thành từ đã học (sa mạc vùng cực, gió mùa, đới khí hậu), q3 đổi một lựa chọn; Chơi không đổi.

### 06-dong-hai-luu
thinking_tool: feedback_loop
play: arrange_board/cycle
q5: single_choice
q6: true_false
tier: 2
> Bậc 2 (soạn 03/12, người B): Chơi `cycle` năm ô, ô mốc `arrange_s1` "nước lạnh, mặn chìm xuống gần cực" → chảy chậm dọc đáy biển → dâng lên ở nơi xa → chảy trên mặt, ấm dần ở vùng nhiệt đới → chảy về phía cực, toả hơi ấm, nguội đi → về ô đầu; có hình nền. Ví dụ Gơn-xtrim (Na Uy so với Ca-na-đa), dòng lạnh làm A-ta-ca-ma khô. Có thí nghiệm "Viên đá xanh" (đá lạnh, màu thực phẩm, cốc trong, nước máy nhiệt độ phòng). Không bản đồ hải lưu thật (quả cầu giấy cắt, biển tượng trưng). Misconception `sea_water_stays_put`; `multi_choice` ba đáp án đúng. Dãy format sc·fbb·tf·mc·sc·tf (khác bài 5). Thẻ thưởng `gulf_stream` (common). Khớp bài thật. SK-138 (08/12, F, dựng lại chữ): mở bằng lá trên sông (dòng hải lưu như sông trong biển), câu hỏi trục "How does the sea carry heat round the world?", ý chính không thuật ngữ, bỏ "một nghìn năm" và "nhiều nước hơn mọi sông" (K16); ghép [1,3,5]; K14 = 4; q2 đổi một lựa chọn (bỏ "tide"), q4 đổi một đáp án; Chơi, thí nghiệm không đổi.

### 07-khi-hau-va-su-song
thinking_tool: layer
play: arrange_board/stack
q5: single_choice
q6: true_false
tier: 4
capstone: true
> Bậc 4, capstone (soạn 03/12, người B): ráp hình lớn `stack` **năm** tầng "các tầng sự sống trên một ngọn núi cao gần xích đạo", không ô mốc, có hình nền: băng tuyết trên đỉnh → đá trơ lạnh, khô → bụi thấp và cây khổng lồ, mát, nhiều sương → rừng mây mù, mưa nhiều nhất → đồng cỏ nóng, mùa khô dài ở chân núi. Đổi so với khung: chân núi là đồng cỏ, không phải rừng mưa (theo các đai thật của Ki-li-man-gia-rô; rừng ở đai mây, nối bài 5), năm tầng cho vừa bốn tới sáu thẻ. Hai mạch: khí hậu (bài 2–6) và sự sống. Câu hỏi mở trả lời lại Câu hỏi lớn và nối sang sự sống. Misconception `heat_alone_decides`; `multi_choice` một đáp án đúng. Dãy format tf·fbb·os·mc·sc·tf (khác bài 6). Không thí nghiệm. Thẻ thưởng `fog_beetle` (`rare`). Khớp bài thật. SK-138 (08/12, F, viết lại chữ): câu hỏi trục "How does climate decide what lives where?" (đoạn cuối trả lời); ghép [1,4,5]; K14 = 4; w2, q2, q3 đổi lựa chọn (bỏ "glacier/valley/canyon", "savanna/rainforest", "hunters"); Chơi, thẻ thưởng không đổi.

## Ghi chú

> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-100 (khung danh mục, 01/12/2026); SK-105 (soạn bài, 03/12/2026): người A soạn `_topic.md` và bài 1–4, người B bài 5–7.

### Danh sách bài (7)

| # | File | EN | VI | Nguồn | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| 1 | `01-thoi-tiet-va-khi-hau` | Weather and climate | Thời tiết và khí hậu khác nhau thế nào? | Mới | Khí hậu là trung bình khoảng ba mươi năm; cách đọc biểu đồ khí hậu (cột cam nhiệt độ, cột xanh lam lượng mưa). Đã soạn 03/12 |
| 2 | `02-vi-sao-xich-dao-nong` | Why is the equator hot and the poles cold? | Vì sao xích đạo nóng, hai cực lạnh? | Mới | G4: nắng thẳng, nắng xiên đã dạy ở Scientist #1 bài 4; bài này áp cho từng vùng (vĩ độ, không khí dày, băng phản chiếu, đêm địa cực). Đã soạn 03/12 |
| 3 | `03-cac-doi-khi-hau` | Climate zones | Các đới khí hậu | Mới | Năm đới: nhiệt đới, khô, ôn hoà, lạnh, cực; núi, biển, gió làm lệch dải. Đã soạn 03/12 |
| 4 | `04-gio-mua` | Monsoon winds | Gió mùa: gió đổi chiều theo mùa | Mới | **Đổi tên** từ "Gió mùa ở Việt Nam" (G2). Ví dụ Nam Á, Tây Phi, Bắc Úc; Việt Nam một câu (pm 03/12). Có thí nghiệm. Đã soạn 03/12 |
| 5 | `05-sa-mac-hinh-thanh` | How deserts form | Sa mạc hình thành thế nào? | Mới | Có sa mạc lạnh (Nam Cực, Gô-bi) cạnh sa mạc nóng. Đã soạn 03/12 (người B) |
| 6 | `06-dong-hai-luu` | Ocean currents | Dòng hải lưu | Mới | Discoverer *Đại dương* chưa dạy dòng hải lưu, không trùng. Có thí nghiệm. Đã soạn 03/12 (người B) |
| 7 | `07-khi-hau-va-su-song` | Climate shapes where things live | Khí hậu quyết định nơi sống của sinh vật | Mới | Capstone bậc 4. G4: Explorer *Những nơi sống trên Trái Đất* đã gọi tên nơi sống; bài này giải thích vì sao. Đã soạn 03/12 (người B) |

### Ranh giới (G4: mỗi ý dạy một lần)

- **Explorer *Thời tiết và các mùa*:** thời tiết hôm nay, bốn mùa, mùa mưa và mùa khô (`rainy season`, `dry season` là từ core ở bài 4 của chủ đề đó), mười hai tháng. Chủ đề đó không dùng chữ "khí hậu". Bài 1 nhắc mùa mưa, mùa khô như điều bé đã biết, không in đậm.
- **Discoverer *Thời tiết và thiên tai* bài 1:** các kiểu thời tiết; gió là không khí chuyển động; mây là giọt nước nhỏ (`weather`, `wind`, `cloud` là từ core). Không in đậm lại. Bài 3 của chủ đề đó dạy bão; bài 4 ở đây tách gió mùa khỏi bão, không dạy lại bão.
- **Discoverer *Nước đổi dạng* bài 4 và Scientist #1 bài 8:** `temperature`, `atmosphere` đã là từ core; chủ đề này dùng không in đậm. Discoverer *Ánh sáng, bóng và cầu vồng* bài 7: `reflect` đã là từ core; bài 2 (SK-138) in đậm `reflect` như từ thường dùng nhắc lại, từ mới còn lại là `latitude`, `midnight sun`, `polar night`; không dạy `absorb`.
- **Scientist #1 bài 4 *Vì sao có mùa?*:** trục nghiêng, bán cầu, nắng thẳng và nắng xiên, xích đạo ấm quanh năm, có nơi mùa mưa và mùa khô (`axis`, `tilt`, `hemisphere`, `equator`, `slant`, `season`). Bài 2 nhắc một đoạn "Em đã biết…", không in đậm các từ này, không lặp thí nghiệm đèn pin nghiêng; đào sâu: Trái Đất cong nên nắng xiên dần theo vĩ độ, nắng xiên đi qua nhiều không khí, băng phản chiếu, đêm địa cực và Mặt Trời nửa đêm.
- **Explorer *Những nơi sống trên Trái Đất*:** tên các nơi sống (Bắc Cực, Nam Cực, rừng mưa, xa-van, sa mạc) và con vật ở đó. Bài 3 giải thích nơi đó thuộc đới nào và vì sao; chuyện sinh vật hợp với khí hậu để bài 7.
- **Scientist #9 *Trái Đất đang nóng lên*:** biến đổi khí hậu, nóng lên toàn cầu, băng tan. Chủ đề này **không** dùng "climate change", "global warming", "biến đổi khí hậu", "nóng lên toàn cầu", "băng đang tan", không nói khí hậu "đang thay đổi".
- **Trong chủ đề:** (SK-138, 08/12, E) từ core bốn từ mỗi bài: bài 1 `weather`, `climate`, `average`, `climate graph` (không còn `rainfall`); bài 2 `latitude`, `reflect`, `midnight sun`, `polar night` (không còn `absorb`); bài 3 `climate zone`, `tropical`, `temperate`, `altitude`; bài 4 `monsoon`, `moist`, `downpour`, `reverse`. Chữ bé đọc ở bài 1–4 tránh `desert`, `vapour`, `condense`, `rainfall`. Dưới đây là bản cũ, vẫn đúng ở chỗ: `climate`, `average`, `climate graph` là từ core bài 1; các bài sau dùng lại không in đậm. `latitude` của bài 2, `altitude` của bài 3; bài 4 dùng "biển ấm, đất nóng" không dạy lại vĩ độ. Sa mạc hình thành (bài 5) không dạy ở bài 3: bài 3 chỉ nói "dải khô ngay ngoài vùng nhiệt đới". Dòng hải lưu (bài 6) không dạy ở bài 3: bài 3 chỉ nói "nơi gần biển có mùa đông dịu hơn".

### An toàn

- **Thí nghiệm bài 4:** cốc nhựa (không thuỷ tinh), đất vườn khô, nước máy thường (không nước nóng, không đun), đồng hồ hẹn giờ. Đặt cốc ở chỗ có nắng (bậu cửa sổ, bậc thềm); câu `safety` nhắc không nhìn thẳng vào Mặt Trời và rửa tay sau khi chạm đất. Không nếm, không ngửi.
- **Không mô hình "Mặt Trời" bằng nguồn nóng:** không đèn sưởi, bóng đèn sợi đốt, bếp, nến; đèn pin chạy pin được nhưng không chiếu vào mắt.
- **Thiên tai:** gió mùa có thể kèm lũ, nhưng chữ cho trẻ không kể lũ có thương vong; ảnh mưa gió mùa là cảnh tự nhiên (mây, mưa trên đồng, sông đầy nước), không người lội nước, không nhà ngập.
- **Chữ:** giọng khoa học, không doạ; không chữ của Scientist #9 (mục Ranh giới).

### Quy ước hình

- **Ảnh thật trước:** NOAA, NASA, USGS, NPS (phạm vi công cộng khi trang gốc ghi do cơ quan đó tạo); Commons CC0, CC BY. Không CC BY-SA, không ảnh AI. Designer mở trang gốc từng ảnh.
- **Bản đồ (luật cứng, ticket SK-105):** không bản đồ thế giới thật, không bản đồ khu vực có Việt Nam, Đông Nam Á, Biển Đông, kể cả bản đồ đới khí hậu, gió mùa, dòng hải lưu. Ảnh Trái Đất thật từ vũ trụ không thấy Đông Nam Á, Biển Đông.
- **Quả cầu giấy cắt (cả chủ đề):** theo bộ mảnh chung của Discoverer #7 (biển xanh, vài mảng đất tròn méo không giống châu lục thật), thêm **các dải đới tượng trưng** vắt ngang quả cầu. **Một bộ màu đới chung**: đới cực trắng xanh nhạt, đới lạnh xanh rêu thẫm, đới ôn hoà xanh lá non, đới khô vàng cát, đới nhiệt đới xanh lục đậm. Xích đạo là một dải giấy kem mảnh. Không đường bờ biển thật, không lưới kinh vĩ có số, không chữ.
- **Biểu đồ khí hậu giấy cắt (bài 1, 3, 4):** khung ngang, hai hàng mười hai cột giấy từ trái sang phải (tháng Một ở bên trái): hàng trên cột **cam** (nhiệt độ: cột càng cao càng ấm, tính từ một vạch "rất lạnh" ở đáy, nên không có cột âm), hàng dưới cột **xanh lam** (lượng mưa: cột càng cao càng mưa nhiều). Không số, không chữ, không tên tháng, không trục có vạch số. Chiều cao tương đối theo số liệu trung bình thật của nơi được nói tên (designer ghi nguồn số liệu ở ticket; [CẦN KIỂM] ở từng bài). Nơi ở bán cầu bắc, để mùa hè nằm giữa biểu đồ.
- **Ô bầu trời (bài 1):** ô vuông giấy nhỏ, mỗi ô một kiểu trời (nắng vàng hoè, mây trắng, mưa xanh lam có giọt, giông chàm có tia sét vàng). Một ô là một ngày; nhiều ô xếp thành hàng, lưới để chỉ "nhiều ngày", "nhiều năm". Không số, không chữ.
- **Sơ đồ đất–biển (bài 4):** mặt cắt bờ biển nhìn ngang, đất liền và đồi bên trái, biển bên phải; gió vẽ bằng dải giấy thuôn đầu có hai bản mờ phía sau (không mũi tên); đất nóng tô cam nhạt, đất nguội tô xám xanh nhạt. Không bờ biển thật của nước nào.
- **Tia nắng (bài 2):** dải giấy vàng kem thuôn; nắng xiên vẽ dải dài, mảnh, vệt sáng trên mặt đất loe rộng và nhạt; nắng thẳng vẽ dải ngắn, vệt sáng nhỏ và đậm. Cùng bộ với hình Scientist #1 bài 4 nếu designer muốn, nhưng là hình mới (không mượn ảnh ô Học bài khác).
- Một kệ Chơi, một câu quiz: một kiểu hình (cùng ảnh chụp hay cùng giấy cắt). Đáp án đúng không là kiểu hình duy nhất.

### Thẻ thưởng

- Bộ thẻ mới `climates`, tên bộ "Climate cards" · "Thẻ khí hậu" (mẫu pm "… cards" · "Thẻ …"); ios-dev thêm khoá `collectible.set.climates` (đề xuất ở SK-105 Thảo luận). Bảy thẻ, mỗi bài một thẻ; `rare` tối đa hai cho cả chủ đề.
- Bài 1 `antarctic_plateau` (common), bài 2 `amazon_rainforest` (common), bài 3 `kilimanjaro` (common), bài 4 `mawsynram` (rare). Người B chọn thẻ bài 5–7, tối đa một thẻ `rare` nữa (gợi ý bài 7 capstone); tránh trùng nơi của bốn thẻ này. `fact` thẻ không trùng `fact` đoạn đọc.
- (người B, 03/12) Bài 5 `atacama` (common, sa mạc A-ta-ca-ma), bài 6 `gulf_stream` (common, dòng Gơn-xtrim), bài 7 `fog_beetle` (`rare`, bọ hứng sương sa mạc Na-míp). Cả chủ đề hai thẻ `rare` (bài 4, bài 7). Bảy nơi không trùng nhau.

### Lệch Oak

- Chủ đề mới, không có unit Oak Science (khí hậu thuộc môn Địa lí ở Anh). Mọi bài `oak_lessons: []`.

### Chấm Mức (tạm)

A3 · B2 · C2 · D2 · E3 = mười hai điểm, Mức 4. A3: khí hậu là trung bình nhiều năm, thang toàn cầu. E3: đọc biểu đồ khí hậu. D2: weather, climate, average, climate graph, latitude, reflect, midnight sun, polar night, climate zone, tropical, temperate, altitude, monsoon, moist, downpour, reverse (bài 1–4 sau SK-138, bốn từ mỗi bài; bài 5–7 F cập nhật).
