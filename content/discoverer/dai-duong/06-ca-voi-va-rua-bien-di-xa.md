---
id: e9a935f0-48c0-42f5-9bfb-46f55842e6e0
topic: dai-duong
slug: ca-voi-va-rua-bien-di-xa
order: 6
stage: core
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: Whales and turtles travel far
vi: Cá voi và rùa biển đi xa
> Khớp từng chữ SK-066 mục A, bài 6.

## Mục tiêu
en: I can tell how whales and sea turtles migrate.
vi: Em kể được cá voi và rùa biển di cư thế nào.
> Trạng thái: **nháp do AI soạn (content-editor, biên tập viên bài 5–8), chưa duyệt.** Ticket SK-066 mục B, bài 6, ngày 23/11/2026. Mọi dòng `id:` để trống; phiên chính chạy `ids` theo thứ tự `_topic.md`, bài 1 … bài 8 (câu w1 trỏ bài 5, w3 trỏ bài 1).
> Không dạy (SK-066 Quyết định 9): thở (*Hô hấp*, chỉ nhắc ở ô đầu); "cá voi không phải cá"; tiếng cá voi (#13 bài 3); cách tìm đường, từ trường (mức hiểu; chỉ một câu "vẫn đang tìm hiểu"); vòng đời rùa chi tiết (Explorer #8, Scientist #7); săn bắt, loài nguy cấp (#14 bài 5); thiết bị theo dõi (G2). "Di cư" dạy lần đầu ở đây; #10 bài 4 (chim di cư) dùng lại.
> Con vật là con vật thật (luật chung 10): không "cá voi buồn", "rùa mẹ nhớ nhà"; dùng "nó", "rùa mẹ", "cá voi mẹ".

## Ý chính
1.en: Some sea animals swim far each year, then return. They migrate.
1.vi: Có con vật biển mỗi năm bơi rất xa rồi quay về. Đó là di cư.
2.en: Humpback whales feed in cold seas. They swim to warm seas to have babies.
2.vi: Cá voi lưng gù kiếm ăn ở biển lạnh. Chúng bơi tới biển ấm để sinh con.
3.en: Sea turtles live at sea. Mother turtles come to the beach to lay eggs.
3.vi: Rùa biển sống ngoài biển. Rùa mẹ lên bãi biển để đẻ trứng.
> Mỗi ý là hai câu ngắn, câu dài nhất chín từ EN. Mỗi ý chính trùng nguyên câu chính của ô Học tương ứng (bảng ghép ở ticket).
> K1–K16 (SK-148, 09/12): trước sửa trượt nặng K5 (không câu hỏi trục; câu hỏi duy nhất là ví dụ ô Rùa biển "scientists still study"), K10 (q4 "the babies swim off, years later mothers return" và q2 "she covers the nest with sand" nói điều ô Học không dạy); nhẹ K4 (di cư, "rất xa" chỉ có tên nơi, không so sánh), K13 (giải thích q1, q3, q4, q5 chép câu chính), K15 (ô Cá voi lưng gù, Rùa biển, Rùa con 4 ví dụ). Bậc **viết lại chữ**. Sau: đạt cả 16; K14 tay 3 khái niệm (migrate, nest, hatch), tên con vật có ảnh: humpback whale; máy 4 → thật 1, pm nhận ở mức bài 09/12: `humpback whales` là tên con vật có ảnh; `air breathers` là nhãn ô đời thường; `migration` cùng gốc với `migrate` (luật 1.1, máy tách vì hậu tố, lỗi máy ghi nợ dev).
> Soát K5, K8, K10, K13: K5 trục dưới `## Học`, ô cuối trả lời ("they come back"), câu hỏi dẫn ở ví dụ ba ô đầu. K8 ba ý tả trước, "They migrate" là câu đặt tên đứng sau lời tả. K10 q1 ↔ ô Cá voi lưng gù; q2, q3 ↔ ô Rùa biển ví dụ một; q4 ↔ ô Rùa biển, Rùa con; q5 ↔ ô Rùa biển ví dụ hai; q6 ↔ ô Rùa biển. K13 các `explanation_correct` có "so"/"to"/"Like" hoặc là câu Từ mới (q2).
> Soát vòng 3 (SK-148, 09/12): K13 q2, q5, q6 `explanation_correct` có "so" thay vì chép ví dụ hay `correction` trần; q5 bỏ "Like going home" (nhân hoá nhẹ) và dòng [CẦN KIỂM] về so sánh đó; q6 đổi cùng `correction` của `sea_turtles_live_on_beach` ở `_topic.md`. `version` giữ (đổi chữ cùng nghĩa). K1–K16 vẫn đạt; K14 không đổi.
> [CẦN KIỂM] Một số đàn cá voi lưng gù đi khoảng tám nghìn ki-lô-mét mỗi chiều (giữa vùng biển gần Nam Cực và vùng biển ấm gần nước Úc; giữa A-lát-xca và Ha-oai); cá voi con sinh ra ở vùng biển ấm. Rùa biển cái thường quay về đẻ trứng ở vùng bãi biển nơi nó nở ra; rùa đực gần như không lên bờ.

## Khởi động

> Ba câu, DOK 1, đủ ba mốc:
> - w1 ôn bài 5 (hôm trước), `fill_blank_bank`: biển sâu không có cây vì không có ánh nắng (từ core `sunlight` của bài 5).
> - w2 ôn *Hô hấp* bài 4 (ba mươi bảy bài trước, rất xa), `true_false` Đúng: cá voi ngoi lên để thở. Là nền cho ô đầu hôm nay, không dạy lại thở.
> - w3 ôn bài 1 (năm bài trước, khoảng một tuần), `true_false` Đúng: chỗ biển sâu nhất sâu hơn núi cao nhất. Câu khẳng định đáp án Đúng, khác câu q5 bài 1 (đáp án Sai).

### w1
id: 9f493aa0-e7e6-47f6-ab10-58f0ab7479cd
format: fill_blank_bank
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: dai-duong/bien-sau-toi-tam
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `tray_deep_mud` ở bài `dai-duong/day-bien-co-gi`. Từ khoá tìm ảnh (EN): NOAA abyssal plain sea cucumber deep seafloor
image.alt.en: A sea cucumber on flat, dark mud
image.alt.vi: Hải sâm trên đáy bùn phẳng, tối
> Đổi 23/11 (SK-066): không dùng `q2_ocean_floor` của *Vỏ Trái Đất* (ảnh có san hô, bọt biển màu cam, dễ đọc thành "cây" ngay ở câu "không có cây").
sentence.en: No plants grow in the deep sea. There is no {1}.
sentence.vi: Ở biển sâu không có cây nào mọc. Vì dưới đó không có {1}.
answers: w1_sunlight
hint.en: Remember the plant in a dark cupboard.
hint.vi: Em nhớ lại cái cây để trong tủ tối nhé.
explanation_correct.en: Plants need sunlight, so none grow where it is dark.
explanation_correct.vi: Cây cần ánh nắng, nên chỗ tối không cây nào mọc.
explanation_wrong.en: There is no sunlight, so no plants can grow.
explanation_wrong.vi: Không có ánh nắng nên không cây nào mọc được.
> Ôn ô Không có cây và câu q6 bài 5 (gợi ý chép cảnh "cây trong tủ tối" của q6). Ba thẻ là danh từ chỉ thứ có trong tự nhiên, cùng là ảnh chụp; cát và muối đều có ở biển sâu nên là bẫy hợp lý. Hình câu hỏi là đáy biển sâu tối (cùng ảnh ô Không có cây bài 5), không phải thẻ nào.

#### bank w1_sand
label.en: sand
label.vi: cát
feedback.en: The deep ocean floor has sand and mud.
feedback.vi: Đáy biển sâu có cát và bùn.
image.brief: [ảnh] Cát mịn chụp rất gần, thấy rõ từng hạt, nền chỉ có cát; không vỏ ốc lớn, không dấu chân, không chữ. Câu q1 bài 8 dùng lại. Từ khoá tìm ảnh (EN): sand grains close up macro
image.alt.en: Grains of sand up close
image.alt.vi: Những hạt cát chụp gần

#### bank w1_sunlight
label.en: sunlight
label.vi: ánh nắng
image.brief: Dùng lại hình `q4_bright` ở bài `dai-duong/bien-sau-toi-tam`. Từ khoá tìm ảnh (EN): sunbeams underwater ocean surface
image.alt.en: Sunbeams shining down into blue water
image.alt.vi: Tia nắng chiếu xuống làn nước xanh

#### bank w1_salt
label.en: salt
label.vi: muối
feedback.en: The deep sea is salty, like all the sea.
feedback.vi: Biển sâu cũng mặn như mọi vùng biển.
image.brief: Dùng lại hình `explore_dried` ở bài `dai-duong/vi-sao-nuoc-bien-man`. Từ khoá tìm ảnh (EN): sea salt crust dried rock pool
image.alt.en: White salt left on a dry rock
image.alt.vi: Muối trắng đọng lại trên tảng đá khô

### w2
id: 0c5bac0f-7517-4a07-a89d-0f292cdffb1b
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: ho-hap/moi-loai-tho-mot-kieu
prompt.en: A whale comes up to breathe air.
prompt.vi: Cá voi ngoi lên mặt nước để thở.
image.brief: Dùng lại hình `explore_open_sea` ở bài `noi-song-tren-trai-dat/bien-va-dai-duong`. Từ khoá tìm ảnh (EN): humpback whale breaching ocean
image.alt.en: A whale in a wide blue ocean
image.alt.vi: Cá voi giữa đại dương xanh
answer: true
hint.en: Think about what a whale breathes with.
hint.vi: Em nghĩ xem cá voi thở bằng gì nhé.
explanation_correct.en: Whales breathe with lungs, so they need air.
explanation_correct.vi: Cá voi thở bằng phổi nên cần không khí.
explanation_wrong.en: A whale must come up for air.
explanation_wrong.vi: Cá voi phải ngoi lên để lấy không khí.
feedback_false.en: Whales have lungs, not gills. They need air.
feedback_false.vi: Cá voi có phổi, không có mang. Cá voi cần không khí.
> Ôn ô `explore_all` của *Hô hấp* bài 4 (cá voi thở ra trên mặt biển). Hình câu hỏi là cá voi giữa biển (vật được nói tới), không phải ảnh cá voi đang phun hơi (bằng chứng).

### w3
id: dc53227b-fe74-4b1b-a340-b1c39c9591c9
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: dai-duong/day-bien-co-gi
prompt.en: The deepest sea is deeper than the tallest mountain.
prompt.vi: Chỗ biển sâu nhất còn sâu hơn ngọn núi cao nhất.
image.brief: Dùng lại hình `explore_far_below` ở bài `dai-duong/bien-sau-toi-tam`. Từ khoá tìm ảnh (EN): open ocean underwater looking down deep blue
image.alt.en: Sunlight fading into deep blue water
image.alt.vi: Nắng nhạt dần trong làn nước xanh thẳm
answer: true
hint.en: Remember the cut-away drawing of the ocean floor.
hint.vi: Em nhớ lại hình vẽ mặt cắt đáy biển nhé.
explanation_correct.en: The tallest mountain would fit inside the deepest trench.
explanation_correct.vi: Đặt ngọn núi cao nhất vào vực sâu nhất, nước vẫn phủ kín đỉnh núi.
explanation_wrong.en: The deepest trench is deeper than the tallest mountain.
explanation_wrong.vi: Vực sâu nhất còn sâu hơn ngọn núi cao nhất.
feedback_false.en: Deep trenches go down farther than mountains go up.
feedback_false.vi: Vực sâu đi xuống còn xa hơn núi vươn lên.
> Ôn ý chính hai bài 1 ("vực sâu nhất chứa trọn được núi cao nhất", `_topic.md` Kế hoạch). Gợi ý trỏ sơ đồ `explore_trench` bài 1. Hình câu hỏi là nước xanh thẳm (không thấy đáy, không thấy núi).
> [CẦN KIỂM] Vực Ma-ri-a-na sâu khoảng mười một ki-lô-mét; đỉnh Ê-vơ-rét cao khoảng tám phẩy tám ki-lô-mét (đã ghi ở bài 1).

## Học
> Câu hỏi trục: Do sea animals come back after a long trip? · Con vật biển đi xa rồi có quay về không?

> Năm ô: nhắc lại (cá voi, rùa biển ngoi lên thở; ví dụ ba là câu hỏi dẫn "bơi được xa tới đâu"), ý một (di cư), ý hai (cá voi lưng gù), ý ba (rùa biển), rồi ô Rùa con (nửa sau hành trình của rùa, nền cho câu q4, q5; câu chính trả lời trục: rùa con ra biển, nhiều năm sau rùa mẹ quay về làm tổ).
> Ô Di cư là sơ đồ giấy cắt (SK-066 mục E: biển lạnh và biển ấm nối bằng dải đường đi, cá voi ở ba vị trí mờ dần, không bản đồ). Bốn ô còn lại là ảnh chụp.
> Chữ cần dạy trước khi hỏi: "to have babies" (q1) ở ô Cá voi lưng gù; "nest" (q2) ở ví dụ một ô Rùa biển; "where she hatched" (q5) ở ví dụ hai ô Rùa biển; bốn bước của câu q4 ở ô Rùa biển và ô Rùa con.

### explore
id: c3ea059b-4066-44d9-9714-63b2eca3a184
type: explore_groups
version: 2
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_air
label.en: Air breathers
label.vi: Thở bằng không khí
color: gi_dong
sentence.en: Whales and sea turtles come up to breathe air.
sentence.vi: Cá voi và rùa biển ngoi lên mặt nước để thở.
image.brief: Dùng lại hình `whale` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): whale blow spout surface NOAA
image.alt.en: A whale breathing out at the top of the sea
image.alt.vi: Cá voi thở ra trên mặt biển
examples.1.en: a whale breathes out a tall spray
examples.1.vi: cá voi thở ra một cột hơi nước phun cao
examples.2.en: a turtle lifts its head to breathe
examples.2.vi: rùa ngoi đầu lên để thở
examples.3.en: how far can they swim?
examples.3.vi: chúng bơi được xa tới đâu nhỉ?
> Nhắc lại *Hô hấp* bài 1, 4 (thở bằng phổi), không dạy lại. SK-148: ví dụ hai thay "rùa con bò ra biển" (ý đó nay ở ô Rùa con, K15); ví dụ ba là câu hỏi dẫn (K5) sang ô Di cư.

#### group explore_migrate
label.en: Migration
label.vi: Di cư
color: vang_hoe
sentence.en: Some sea animals swim far each year, then return. They migrate.
sentence.vi: Có con vật biển mỗi năm bơi rất xa rồi quay về. Đó là di cư.
image.brief: [hình vẽ] Giấy cắt style E (SK-066), khung dọc vừa khung ô Học 0,8 tới 0,89 trên 1, nhìn nghiêng từ trên cao xuống mặt biển: nửa trên là biển lạnh (nước chàm nhạt, vài tảng băng trắng trôi, một đám chấm hồng nhỏ là thức ăn); nửa dưới là biển ấm (nước gỉ đồng sáng, vài đảo tròn xanh lá không giống nơi thật nào; "ấm" chỉ thể hiện bằng màu nước, không vẽ Mặt Trời vì nhìn từ trên xuống bé sẽ đọc thành vật tròn nổi trên biển). Một dải đường đi màu kem nhạt cong mềm nối biển lạnh với biển ấm. Trên dải có ba con cá voi lưng gù giấy cắt (thân sẫm, vây ngực dài trắng), bản gần biển lạnh mờ nhất, bản ở biển ấm rõ nhất và có một cá voi con nhỏ bơi sát bên. Không Mặt Trời, không bản đồ, không đất liền thật, không bờ biển thật, không mũi tên, không chữ, không số, không mặt người trên con vật. Mọi chủ thể cách mép khung dọc 0,8 ít nhất ba mươi lăm điểm ảnh. Từ `migrate` dùng lại.
image.alt.en: Whales swimming from a cold sea to a warm sea
image.alt.vi: Cá voi bơi từ biển lạnh tới biển ấm
examples.1.en: like a trip home for Tet, and back
examples.1.vi: như chuyến về quê ăn Tết rồi quay lại
examples.2.en: they go to find food or have babies
examples.2.vi: chúng đi tìm thức ăn, hoặc để sinh con
examples.3.en: some fish and birds migrate, too
examples.3.vi: có loài cá và loài chim cũng di cư
> Hình chỉ tả một chiều đi (lạnh tới ấm) bằng bản mờ dần; chiều về nằm ở chữ ("then return", ví dụ một). Không vẽ mũi tên (SK-066 mục E).
> SK-148: ví dụ một đổi thành so sánh đời thường (K4, ý "đi rất xa rồi quay về, năm nào cũng vậy"); ví dụ hai nói lý do đi (nối ô Cá voi lưng gù). [CẦN KIỂM] so sánh mới "chuyến về quê ăn Tết rồi quay lại": đúng ở điểm đi xa rồi quay về, năm nào cũng lặp lại; khác ở chỗ cá voi không "về nhà" mà về nơi kiếm ăn.

#### group explore_humpback
label.en: Humpback whales
label.vi: Cá voi lưng gù
color: cham
sentence.en: Humpback whales feed in cold seas. They swim to warm seas to have babies.
sentence.vi: Cá voi lưng gù kiếm ăn ở biển lạnh. Chúng bơi tới biển ấm để sinh con.
image.brief: [ảnh] Cá voi lưng gù mẹ và cá voi con bơi sát nhau dưới làn nước xanh trong của vùng biển ấm, chụp dưới nước; ảnh NOAA Fisheries phạm vi công cộng (thường chụp theo giấy phép nghiên cứu; đọc dòng credit, loại ảnh "Courtesy of" người ngoài); không người, không thuyền, không chữ, không số giấy phép in trên ảnh. Thẻ Chơi `tray_calf`, lựa chọn câu q1, từ `humpback_whale` dùng lại. Từ khoá tìm ảnh (EN): humpback whale mother calf underwater NOAA
image.alt.en: A big whale and a baby whale swimming
image.alt.vi: Cá voi mẹ và cá voi con bơi cạnh nhau
examples.1.en: some swim from Alaska to Hawaii
examples.1.vi: có đàn bơi từ A-lát-xca tới Ha-oai
examples.2.en: others swim from Antarctica to Australia
examples.2.vi: có đàn bơi từ vùng biển Nam Cực tới nước Úc
examples.3.en: the calf swims back with its mother
examples.3.vi: cá voi con theo mẹ bơi về
> G5: hai đường đi ở hai đại dương khác nhau, không gắn với Việt Nam. Ví dụ là tên nơi, không vẽ thành bản đồ. SK-148: bỏ "biển lạnh có rất nhiều thức ăn" (ý mới, K15 ≤ ba ví dụ; q1 chỉ cần "kiếm ăn ở biển lạnh" của câu chính) và rút "gần Nam Cực, gần nước Úc" thành tên nơi; ví dụ ba còn đúng điều thẻ Chơi "mẹ con bơi về" cần.
> [CẦN KIỂM] như dòng `>` dưới Ý chính; cá voi con lớn lên ở biển ấm rồi theo mẹ về biển lạnh.

#### group explore_turtle
label.en: Sea turtles
label.vi: Rùa biển
color: do_son
sentence.en: Sea turtles live at sea. Mother turtles come to the beach to lay eggs.
sentence.vi: Rùa biển sống ngoài biển. Rùa mẹ lên bãi biển để đẻ trứng.
image.brief: Dùng lại hình `tray_sea_turtle` ở bài `noi-song-tren-trai-dat/bien-va-dai-duong`. Từ khoá tìm ảnh (EN): Chelonia mydas; green sea turtle swimming
image.alt.en: A sea turtle swimming
image.alt.vi: Rùa biển đang bơi
examples.1.en: she digs a nest in the sand
examples.1.vi: rùa mẹ đào tổ trong cát
examples.2.en: she often returns near the beach where she hatched
examples.2.vi: rùa mẹ thường quay về gần bãi biển nơi nó đã nở ra
examples.3.en: green turtles nest in Costa Rica, Australia and Vietnam
examples.3.vi: rùa xanh đẻ trứng ở Cô-xta Ri-ca, nước Úc và Côn Đảo của Việt Nam
> Ô sửa `sea_turtles_live_on_beach` (câu q6). G5: Côn Đảo (đảo ven bờ, luật SK-058) đứng cạnh Cô-xta Ri-ca và nước Úc (ví dụ Việt Nam không tính K15). SK-148: bỏ ví dụ bốn "nhà khoa học vẫn đang tìm hiểu chúng tìm đường thế nào" (ý mới, không Quiz nào hỏi, K15 ≤ ba ví dụ); vẫn không nói từ trường.
> [CẦN KIỂM] Rùa xanh đẻ trứng ở Côn Đảo, Cô-xta Ri-ca (Tortuguero), nước Úc; rùa cái thường quay về vùng bãi biển nơi nó nở ra.

#### group explore_babies
label.en: Baby turtles
label.vi: Rùa con
color: nau_dat
sentence.en: Baby turtles hatch and crawl to the sea. Years later, mother turtles come back to nest.
sentence.vi: Rùa con nở ra rồi bò ra biển. Nhiều năm sau, rùa mẹ quay về làm tổ.
image.brief: Dùng lại hình `tray_turtles` ở bài `lon-len/con-vat-de-trung`. Từ khoá tìm ảnh (EN): sea turtle hatchlings beach; Chelonia mydas hatchlings; baby sea turtles crawling sand
image.alt.en: Baby turtles on the sand
image.alt.vi: Rùa con bò trên cát
examples.1.en: they hatch from eggs in warm sand
examples.1.vi: rùa con nở từ trứng trong cát ấm
examples.2.en: they head for the bright sea
examples.2.vi: chúng bò về phía mặt biển sáng
examples.3.en: they swim far and grow for many years
examples.3.vi: rùa con bơi ra xa và lớn lên trong nhiều năm
> Nửa sau hành trình của rùa; câu q4 xếp bốn bước. Không tả nguy hiểm trên đường ra biển (không cảnh ăn mồi, luật chung 10). SK-148: ô cuối trả lời câu hỏi trục (có quay về: "Years later, mother turtles come back to nest"); chuyển vế "nhiều năm sau, rùa mẹ quay về" từ ví dụ bốn lên câu chính, bỏ ví dụ bốn (K15 ≤ ba ví dụ). Câu chính hai câu cùng một mạch thời gian, mỗi câu ≤ tám từ.
> [CẦN KIỂM] Rùa con mới nở bò về phía chân trời sáng hơn (mặt biển); rùa xanh mất nhiều năm mới trưởng thành (rùa cái khoảng 25 tới 35 năm, NOAA Fisheries; bản trước ghi "hai mươi năm hay hơn", sửa theo tester SK-066 vòng 3).

### new_words
id: 680ffef3-bcd9-4e6e-9fa8-cd11d8bcfb36
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: migrate, journey, nest

## Chơi

> SK-117 lô 1 (content-editor 05/12, nháp AI): khay cũ `build_tray` (id cũ `f1cbb999-…` thôi dùng) đổi sang ráp vòng `arrange_board` `cycle` "Một năm của cá voi lưng gù", **bậc 2**: bốn ô, ô mốc "Food in cold sea", ba thẻ bé đặt, **không nhãn mũi tên**, không hình nền. Theo chiều mũi tên: Ăn ở biển lạnh → Bơi đi rất xa → Cá voi con ra đời → Mẹ con bơi về → quay về Ăn ở biển lạnh (ý chính một: di cư là đi xa rồi quay về, năm nào cũng lặp lại; ý chính hai: cá voi kiếm ăn ở biển lạnh, sinh con ở biển ấm).
> **Cách phân biệt hai thẻ "bơi":** thẻ "Swims far away" là **một** con cá voi; thẻ "Swim back together" là cá voi mẹ **và** cá voi con đã lớn hơn. Bé phải nghĩ "cá voi con có trước hay sau chuyến đi", không chỉ nhìn nước. Thẻ "Baby whale born" (cá voi con rất nhỏ sát mẹ dưới nước trong) nằm giữa hai thẻ bơi.
> Kiểm trùng Quiz: câu q4 xếp bốn bước của **rùa biển** (mẹ lên bãi, trứng, nở, bò ra biển); Chơi là vòng của **cá voi**, không thẻ nào trùng. Câu q1 hỏi "cá voi bơi tới biển ấm để làm gì" (DOK 1); vòng Chơi dùng lại ý đó trong cả chuỗi, bé không chọn lại một đáp án.
> Lệch Bảng rà: ô mốc dùng ảnh đuôi cá voi ở biển lạnh có núi tuyết (`tray_tail`, có sẵn) thay một cảnh "biển lạnh nhiều thức ăn"; ô bốn tách riêng "mẹ con bơi về" để vòng khép lại đúng ý "quay về". Phần rùa biển ở lại câu q4 và ô Học, không đưa vào vòng (hai vòng đời trên một bảng sẽ rối).
> Bỏ khay cũ: ảnh gốc `tray_nest` chuyển sang lựa chọn `q1_eggs` (bản cắt 5:2) và thẻ `q2_nest` (bản cắt vuông cũ; `q4_eggs`, bài 7 trỏ `q2_nest`, *Âm thanh dưới nước* trỏ `q1_eggs`; từ `nest` nay là ảnh khác); ảnh gốc `tray_tracks` chuyển sang hình câu q2 (bài 7 trỏ theo nếu có); `tray_desert`, `tray_icy_sea`, `tray_pond` là "Dùng lại hình", bỏ không ảnh hưởng gốc (*Âm thanh dưới nước* trước trỏ `tray_icy_sea`, nay trỏ thẳng `q3_ice`).
> Bốn thẻ ảnh chụp (một kiểu): hai giữ khoá cũ, một dùng lại ảnh `whale` của *Vì sao ta phải thở*, **một ảnh mới** (`arrange_swim_back`).

### arrange
id: a4bd402e-d791-46fe-813b-e816e53202b8
type: arrange_board
version: 1
layout: cycle
prompt.en: Follow a humpback whale through the year.
prompt.vi: Em theo chân cá voi lưng gù suốt một năm nhé.
fixed: arrange_s1
messages.start.en: Feeding in the cold sea comes first. What happens next?
messages.start.vi: Ăn ở biển lạnh là bước đầu. Tiếp theo là gì?
messages.done.en: Great! Every year, whales swim away and come back.
messages.done.vi: Tuyệt! Năm nào cá voi cũng bơi đi xa rồi quay về.
> `prompt` bảy từ; `start` bảy và ba từ; `done` chín từ. Chữ mới, **cần clip** EN và VI (`prompt`, `start`, `done`, bốn nhãn thẻ, ba `feedback`).

#### slot arrange_s1
answer: tray_tail

#### slot arrange_s2
answer: arrange_swim_away

#### slot arrange_s3
answer: tray_calf

#### slot arrange_s4
answer: arrange_swim_back

#### card tray_calf
label.en: Baby whale born
label.vi: Cá voi con ra đời
feedback.en: Where must the mother swim before the baby comes?
feedback.vi: Cá voi mẹ phải bơi đi đâu trước khi sinh con?
image.brief: Dùng lại hình `explore_humpback`. Từ khoá tìm ảnh (EN): humpback whale mother calf underwater NOAA
image.alt.en: A big whale and a baby whale swimming
image.alt.vi: Cá voi mẹ và cá voi con bơi cạnh nhau

#### card arrange_swim_back
label.en: Swim back together
label.vi: Mẹ con bơi về
feedback.en: The calf swims too. Is it born already?
feedback.vi: Cá voi con cũng đang bơi. Nó đã ra đời chưa?
image.brief: [ảnh] Cá voi lưng gù mẹ và cá voi con **đã lớn hơn** bơi sát nhau ở mặt biển ngoài khơi, nhìn từ trên, cả hai cùng hướng về một phía trên nền nước xanh lam thẫm (không xanh ngọc trong như ảnh `explore_humpback`); ảnh National Marine Sanctuaries (NOAA), phạm vi công cộng; không người, không thuyền, không chữ, không số giấy phép in trên ảnh. Khác hẳn ảnh `explore_humpback` khi đặt cạnh nhau. Thẻ vuông 1:1; từ `humpback_whale` dùng lại. Từ khoá tìm ảnh (EN): humpback whale mother and calf swimming open ocean NOAA
image.alt.en: A mother whale and her bigger calf swimming
image.alt.vi: Cá voi mẹ và cá voi con đã lớn bơi bên nhau
> [CẦN KIỂM] Cá voi con lưng gù ở vùng biển ấm vài tháng, bú sữa và lớn nhanh, rồi theo mẹ bơi về vùng biển lạnh kiếm ăn (ví dụ bốn ô Cá voi lưng gù).

#### card tray_tail
label.en: Food in cold sea
label.vi: Ăn ở biển lạnh
image.brief: [ảnh] Đuôi cá voi lưng gù nhô lên khỏi mặt biển xám lạnh, phía xa có núi phủ tuyết hay sông băng để thấy rõ đây là vùng lạnh; ảnh NOAA (A-lát-xca) hay Nam Cực, phạm vi công cộng; không thuyền, không người, không chữ, không số giấy phép in trên ảnh. Ô mốc của vòng Chơi; từ `journey` dùng lại. Từ khoá tìm ảnh (EN): humpback whale fluke cold water glacier
image.alt.en: A whale tail rising from a cold, grey sea
image.alt.vi: Đuôi cá voi nhô lên giữa biển lạnh, xám
> Ô mốc, không cần `feedback`. Cá voi hất đuôi lên trước khi lặn xuống kiếm ăn; nhãn nói việc làm ở chặng này.

#### card arrange_swim_away
label.en: Swims far away
label.vi: Bơi đi rất xa
feedback.en: Only one whale here. Is the baby born yet?
feedback.vi: Ở đây chỉ có một con. Cá voi con đã ra đời chưa?
image.brief: Dùng lại hình `whale` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): whale blow spout surface NOAA
image.alt.en: A whale breathing out at the top of the sea
image.alt.vi: Cá voi thở ra trên mặt biển
> Bốn thẻ, ba thẻ bé đặt (trong `arrange_card_count` Discoverer ba tới sáu). Nhãn EN dài nhất mười tám ký tự ("Swim back together"), VI dài nhất mười bảy ("Cá voi con ra đời"). `feedback` dài nhất chín từ, hỏi cách nghĩ, không nói ô nào. Thẻ trong file không theo thứ tự đúng.
> Ảnh `whale` dùng hai chỗ trong bài (ô Học `explore_air`, thẻ này).

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Format: `single_choice` (q1, q5), `fill_blank_bank` (q2, câu Từ mới, từ `nest`), `single_choice` (q3, ba lựa chọn, **một** đáp án đúng; SK-169, trước là `multi_choice`), `order_sequence` (q4, bốn thẻ, gợi ý của ticket), `true_false` (q6, lời Na, Sai). Năm format.
> Kiểu hình: cả sáu câu là ảnh chụp.
> Đáp án: q1 để sinh con; q2 nest; q3 rùa biển; q4 rùa mẹ lên bãi, trứng trong tổ, rùa con nở, rùa con bò ra biển; q5 bãi biển gần nơi này; q6 Sai.

### q1
id: 26a7c74e-3490-4514-90ca-df3f2075b01c
format: single_choice
version: 1
dok: 1
prompt.en: Why do humpback whales swim to warm seas?
prompt.vi: Vì sao cá voi lưng gù bơi tới biển ấm?
image.brief: Dùng lại hình `ocean` ở bài `noi-song-tren-trai-dat/bien-va-dai-duong`. Từ khoá tìm ảnh (EN): Atlantic Ocean waves
image.alt.en: Big waves on a wide ocean
image.alt.vi: Sóng lớn giữa đại dương rộng
hint.en: Think what each sea is best for.
hint.vi: Em nghĩ xem mỗi vùng biển hợp với việc gì nhé.
explanation_correct.en: They swim there so their babies can be born.
explanation_correct.vi: Chúng bơi tới đó để cá voi con được sinh ra.
explanation_wrong.en: The answer is to have babies. Cold seas are for food.
explanation_wrong.vi: Đáp án là để sinh con. Biển lạnh là nơi kiếm ăn.
> DOK 1: nhớ lại ý hai. Hình câu hỏi là mặt đại dương, không thấy cá voi con. Lựa chọn sai: kiếm ăn (đúng việc, sai nơi), đẻ trứng (việc của rùa).

#### option q1_food
correct: false
feedback.en: Whales find most of their food in cold seas.
feedback.vi: Cá voi kiếm được nhiều thức ăn nhất ở biển lạnh.
label.en: to find food
label.vi: để kiếm ăn
image.brief: [ảnh] Một đàn tôm tí hon (nhuyễn thể, krill) dày đặc màu hồng trong làn nước lạnh, chụp dưới nước, thấy rõ từng con nhỏ; ảnh NOAA phạm vi công cộng hay CC BY; không lưới, không xô, không tay người, không chữ. Thẻ câu q4 bài 8, từ `krill` bài 8 dùng lại. Từ khoá tìm ảnh (EN): Antarctic krill swarm underwater
image.alt.en: A swarm of tiny pink shrimp
image.alt.vi: Một đàn tôm tí hon màu hồng

#### option q1_babies
correct: true
label.en: to have babies
label.vi: để sinh con
image.brief: Dùng lại hình `explore_humpback`. Từ khoá tìm ảnh (EN): humpback whale mother calf underwater NOAA
image.alt.en: A big whale and a baby whale swimming
image.alt.vi: Cá voi mẹ và cá voi con bơi cạnh nhau

#### option q1_eggs
correct: false
feedback.en: Whales do not lay eggs. Their babies are born in water.
feedback.vi: Cá voi không đẻ trứng. Cá voi con sinh ra dưới nước.
label.en: to lay eggs
label.vi: để đẻ trứng
image.brief: [ảnh] Tổ rùa biển mở trong cát, thấy nhiều quả trứng tròn trắng như quả bóng bàn; ảnh U.S. Fish and Wildlife Service, NPS hay NOAA phạm vi công cộng, hay CC BY; không tay người, không găng tay, không thước, không cọc, biển báo, không chữ. Lựa chọn này là bản cắt 5:2 riêng. Cùng ảnh, bản cắt vuông cũ của `tray_nest` giữ mục gốc ở thẻ `q2_nest` (thẻ câu q4 và bài 7 câu q2 trỏ `q2_nest`); *Âm thanh dưới nước* trỏ lựa chọn này. Từ `nest` dùng ảnh khác từ SK-117. Từ khoá tìm ảnh (EN): sea turtle nest eggs sand
image.alt.en: Round white eggs in a hole in the sand
image.alt.vi: Những quả trứng tròn trắng trong hố cát

### q2
id: f059e1d5-1894-4dee-878d-1051185f5165
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: [ảnh] Vệt bò rộng của một con rùa biển mẹ in trên bãi cát, từ mép nước kéo lên phía bờ (vệt hai hàng dấu chân chèo và rãnh giữa); không con rùa, không người, không dấu chân người, không cọc đánh dấu, không chữ. Câu w1 bài 7 dùng lại. Gốc chuyển từ món kệ `tray_tracks` (SK-117, 05/12): designer đổi khoá file chọn ảnh. Từ khoá tìm ảnh (EN): sea turtle tracks beach sand
image.alt.en: Turtle tracks across a sandy beach
image.alt.vi: Vết rùa bò ngang bãi cát
sentence.en: A mother turtle lays her eggs in a {1}.
sentence.vi: Rùa mẹ đẻ trứng vào một cái {1}.
answers: q2_nest
hint.en: Remember what she digs in the sand first.
hint.vi: Em nhớ lại rùa mẹ đào gì trong cát trước nhé.
explanation_correct.en: She lays eggs on land, so she digs a nest.
explanation_correct.vi: Rùa mẹ đẻ trứng trên bãi, nên đào một cái tổ.
explanation_wrong.en: The answer is nest, a hole dug in sand.
explanation_wrong.vi: Đáp án là tổ, một cái hố đào trong cát.
> Câu Từ mới: ô trống là từ core `nest`; câu không có chữ "nest". Ba thẻ là danh từ số ít chỉ nơi chốn, cùng là ảnh chụp. Hình câu hỏi là vệt rùa bò (không thấy tổ, không thấy trứng). SK-148 (K10): `explanation_correct` bỏ "lấp cát lên tổ rồi về biển" (ô Học không nói), chỉ còn "đào tổ trong cát" (ô Rùa biển ví dụ một).

#### bank q2_wave
label.en: wave
label.vi: con sóng
feedback.en: A wave is moving sea water. Eggs would wash away.
feedback.vi: Sóng là nước biển đang chuyển động. Trứng sẽ bị cuốn trôi.
image.brief: Dùng lại hình `explore_wind` ở bài `dai-duong/song-va-thuy-trieu`. Từ khoá tìm ảnh (EN): windy sea whitecaps spray
image.alt.en: Windy sea with white-topped waves
image.alt.vi: Biển ngày gió, sóng bạc đầu

#### bank q2_nest
label.en: nest
label.vi: tổ
image.brief: Cùng ảnh tổ trứng rùa của `q1_eggs`, bản cắt vuông (mục gốc ở đây, giữ bản cắt cũ của `tray_nest`; thẻ câu q4 và bài 7 câu q2 trỏ về đây). Từ khoá tìm ảnh (EN): sea turtle nest eggs sand
image.alt.en: Round white eggs in a hole in the sand
image.alt.vi: Những quả trứng tròn trắng trong hố cát

#### bank q2_cave
label.en: cave
label.vi: hang
feedback.en: Sea turtles do not nest in caves. They dig in sand.
feedback.vi: Rùa biển không làm tổ trong hang. Rùa đào tổ trong cát.
image.brief: Dùng lại hình `explore_cave` ở bài `nui-song-va-bien/hang-dong`. Từ khoá tìm ảnh (EN): cave entrance limestone
image.alt.en: A dark opening in a rocky hill
image.alt.vi: Cửa tối trong vách núi đá

### q3
id: 3393ac55-c0a5-490c-ba2c-4294af873381
format: single_choice
version: 2
dok: 2
prompt.en: Which one comes onto the beach only to lay eggs?
prompt.vi: Con nào chỉ lên bãi biển để đẻ trứng?
> version 1 thành 2 (SK-169): `multi_choice` (một đáp án đúng, có instruction "Pick the right answer or answers" ở SK-168) đổi `single_choice`, để bài 6 không cùng dãy format với bài 5 (R3, `topic_quiz_same_sequence`) và để câu "Which one" một đáp án đúng đúng dạng. Bỏ `instruction`. Đáp án, ba lựa chọn, ảnh, lời giải thích giữ nguyên.
image.brief: Dùng lại hình `explore_sandy` ở bài `nui-song-va-bien/bai-bien-dao-va-vinh`. Từ khoá tìm ảnh (EN): white sand beach Vietnam
image.alt.en: Soft, pale sand by calm water
image.alt.vi: Bãi cát mịn, màu nhạt bên làn nước lặng
hint.en: Think where each animal spends most of its days.
hint.vi: Em nghĩ xem mỗi con vật sống phần lớn thời gian ở đâu nhé.
explanation_correct.en: Mother turtles live at sea. So they come ashore only to nest.
explanation_correct.vi: Rùa mẹ sống ngoài biển. Nên chúng chỉ lên bờ để làm tổ.
explanation_wrong.en: The answer is the sea turtle. Mothers nest on beaches.
explanation_wrong.vi: Đáp án là rùa biển. Rùa mẹ lên bãi biển làm tổ.
> DOK 2: so ba con vật biển theo nơi sống. **Một** đáp án đúng (SK-169: nay là `single_choice`). Bẫy: cá heo (sống cả đời dưới nước), cua cát (ở bãi cát hằng ngày). Cả ba ảnh chụp; ảnh rùa là rùa đang bơi, không phải rùa trên cát (để không lộ đáp án bằng hình).

#### option q3_crab
correct: false
feedback.en: This crab runs on the beach every day.
feedback.vi: Con cua này chạy trên bãi cát hằng ngày.
label.en: beach crab
label.vi: cua cát
image.brief: [ảnh] Một con cua cát (cua ma, Ocypode) đứng trên bãi cát khô, chụp ngang tầm thấp, thấy rõ đôi mắt dựng; không người, không tay, không chữ. Từ khoá tìm ảnh (EN): ghost crab Ocypode beach sand
image.alt.en: A pale crab standing on dry sand
image.alt.vi: Con cua màu nhạt đứng trên cát khô
> [CẦN KIỂM] Cua cát đào hang, sống trên bãi cát, ra khỏi hang hằng ngày (thường về đêm).

#### option q3_turtle
correct: true
label.en: sea turtle
label.vi: rùa biển
image.brief: Dùng lại hình `tray_sea_turtle` ở bài `noi-song-tren-trai-dat/bien-va-dai-duong`. Từ khoá tìm ảnh (EN): Chelonia mydas; green sea turtle swimming
image.alt.en: A sea turtle swimming
image.alt.vi: Rùa biển đang bơi

#### option q3_dolphin
correct: false
feedback.en: Dolphins live in the water their whole lives.
feedback.vi: Cá heo sống dưới nước suốt cả đời.
label.en: dolphin
label.vi: cá heo
image.brief: Dùng lại hình `tray_dolphin` ở bài `noi-song-tren-trai-dat/bien-va-dai-duong`. Từ khoá tìm ảnh (EN): dolphin jumping out of sea NOAA
image.alt.en: A dolphin jumping out of the sea
image.alt.vi: Cá heo nhảy lên khỏi mặt biển

### q4
id: 757539a2-92f2-48fa-b4f6-2cbe19acb164
format: order_sequence
version: 1
dok: 2
prompt.en: Put the sea turtle's story in order.
prompt.vi: Xếp câu chuyện của rùa biển theo thứ tự.
image.brief: Dùng lại hình `tray_sea_turtle` ở bài `noi-song-tren-trai-dat/bien-va-dai-duong`. Từ khoá tìm ảnh (EN): Chelonia mydas; green sea turtle swimming
image.alt.en: A sea turtle swimming
image.alt.vi: Rùa biển đang bơi
answer: q4_mother, q4_eggs, q4_hatch, q4_to_sea
hint.en: Think what must happen before babies can hatch.
hint.vi: Em nghĩ xem phải có gì trước thì rùa con mới nở được nhé.
explanation_correct.en: Eggs must come first, so babies can hatch and crawl.
explanation_correct.vi: Trứng phải có trước, nên rùa con mới nở ra và bò đi.
explanation_wrong.en: First the mother comes up and lays eggs. Babies hatch, then crawl to sea.
explanation_wrong.vi: Đầu tiên rùa mẹ lên bãi đẻ trứng. Rùa con nở ra rồi bò ra biển.
> DOK 2: xếp bốn bước hành trình của rùa (gợi ý của ticket bài 6). Thẻ trong file không theo thứ tự đúng. `order_sequence` không có `feedback`; app đọc `hint`. Bốn thẻ ảnh chụp, cắt dọc khoảng 0,72 trên 1; không thẻ nào trỏ `same_as` tới hình ghép ngang. Hình câu hỏi là rùa đang bơi giữa biển, không phải thẻ nào.

#### item q4_hatch
label.en: babies hatching
label.vi: rùa con đang nở
image.brief: [ảnh] Rùa biển con đang chui lên khỏi cát từ tổ, vài vỏ trứng rách bên cạnh, chụp gần mặt cát; ảnh U.S. Fish and Wildlife Service, NPS phạm vi công cộng hay CC BY; không tay người, không găng tay, không chữ. Ảnh dọc hay vuông (thẻ dọc 0,72 trên 1). Từ `hatch` dùng lại. Từ khoá tìm ảnh (EN): sea turtle hatchlings emerging nest sand
image.alt.en: Baby turtles climbing out of the sand
image.alt.vi: Rùa con đang chui lên khỏi cát

#### item q4_mother
label.en: mother comes up the beach
label.vi: rùa mẹ bò lên bãi cát
image.brief: [ảnh] Một con rùa biển mẹ to đang bò lên bãi cát từ mép nước, lúc sáng sớm hay chạng vạng (không ảnh đèn chớp ban đêm), thấy vệt bò phía sau; không người, không đèn pin, không cọc, không chữ. Ảnh dọc hay vuông. Hình câu hỏi q6 dùng lại. Từ khoá tìm ảnh (EN): green sea turtle nesting crawling beach
image.alt.en: A big turtle crawling up the sand
image.alt.vi: Con rùa lớn bò lên bãi cát

#### item q4_to_sea
label.en: babies crawl to the sea
label.vi: rùa con bò ra biển
image.brief: Dùng lại hình `tray_turtles` ở bài `lon-len/con-vat-de-trung`. Từ khoá tìm ảnh (EN): sea turtle hatchlings beach
image.alt.en: Baby turtles on the sand
image.alt.vi: Rùa con bò trên cát
> Ảnh gốc là ảnh ngang có khoảng trống: designer cắt dọc 0,72 trên 1 quanh vài chú rùa con, ghi `crop` ở file chọn ảnh bài này (không đổi mục gốc).

#### item q4_eggs
label.en: eggs in a nest
label.vi: trứng trong tổ
image.brief: Dùng lại hình `q2_nest`. Từ khoá tìm ảnh (EN): sea turtle nest eggs sand
image.alt.en: Round white eggs in a hole in the sand
image.alt.vi: Những quả trứng tròn trắng trong hố cát

### q5
id: 3bcf43f1-782b-4aa5-9cce-02639af5a627
format: single_choice
version: 1
dok: 2
prompt.en: A turtle hatched on this beach. Years later, where will she nest?
prompt.vi: Một con rùa nở ra trên bãi biển này. Nhiều năm sau, nó sẽ làm tổ ở đâu?
image.brief: Dùng lại hình `tray_turtles` ở bài `lon-len/con-vat-de-trung`. Từ khoá tìm ảnh (EN): sea turtle hatchlings beach
image.alt.en: Baby turtles on the sand
image.alt.vi: Rùa con bò trên cát
hint.en: Remember the mother turtle's long trip back.
hint.vi: Em nhớ lại chuyến đi dài trở về của rùa mẹ nhé.
explanation_correct.en: She returns near where she hatched, so she nests there.
explanation_correct.vi: Rùa mẹ quay về gần nơi nó nở ra, nên làm tổ ở đó.
explanation_wrong.en: The answer is a beach near here. She returns to where she hatched.
explanation_wrong.vi: Đáp án là bãi biển gần nơi này. Rùa mẹ quay về nơi nó nở ra.
> DOK 2: áp ví dụ hai ô Rùa biển vào một tình huống mới. Hình câu hỏi là rùa con trên cát (tình huống), không phải lựa chọn nào. Cả bốn ảnh chụp.
> SK-148 vòng 3 (09/12): bỏ so sánh "Like going home" (nhân hoá nhẹ); `explanation_correct` nói thẳng lý do theo ví dụ hai ô Rùa biển, nên không còn so sánh mới cần [CẦN KIỂM].

#### option q5_deep
correct: false
feedback.en: Turtle eggs need dry sand. They cannot hatch underwater.
feedback.vi: Trứng rùa cần cát khô. Trứng không nở được dưới nước.
label.en: far out at sea
label.vi: ngoài biển khơi
image.brief: Dùng lại hình `tray_deep_ocean` ở bài `da-va-dat/vo-trai-dat`. Từ khoá tìm ảnh (EN): open ocean deep blue horizon no land
image.alt.en: Deep blue ocean with no land
image.alt.vi: Đại dương xanh thẫm, không thấy đất liền

#### option q5_here
correct: true
label.en: a beach near here
label.vi: bãi biển gần nơi này
image.brief: Dùng lại hình `explore_sandy` ở bài `nui-song-va-bien/bai-bien-dao-va-vinh`. Từ khoá tìm ảnh (EN): white sand beach Vietnam
image.alt.en: Soft, pale sand by calm water
image.alt.vi: Bãi cát mịn, màu nhạt bên làn nước lặng

#### option q5_river
correct: false
feedback.en: Sea turtles nest on sea beaches, not by rivers.
feedback.vi: Rùa biển làm tổ trên bãi biển, không ở bờ sông.
label.en: by a river
label.vi: bên bờ sông
image.brief: Dùng lại hình `explore_river` ở bài `nui-song-va-bien/song-va-ho`. Từ khoá tìm ảnh (EN): wide river ripples
image.alt.en: A wide river with ripples
image.alt.vi: Dòng sông rộng gợn sóng

### q6
id: 203a49f5-15f9-4f0e-bed6-971dabf39c0e
format: true_false
version: 2
dok: 3
misconception: sea_turtles_live_on_beach
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: I saw a sea turtle on the beach. Mothers come ashore to lay eggs.
statement.vi: Mình thấy một con rùa biển trên bãi cát. Rùa mẹ lên bờ để đẻ trứng.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: true
image.brief: Dùng lại hình `q4_mother`. Từ khoá tìm ảnh (EN): green sea turtle nesting crawling beach
image.alt.en: A big turtle crawling up the sand
image.alt.vi: Con rùa lớn bò lên bãi cát
hint.en: Think why a turtle would come onto the sand.
hint.vi: Em nghĩ xem vì sao một con rùa lại lên bãi cát nhé.
explanation_correct.en: Na is right. Sea turtles live at sea. So mothers come ashore only to lay eggs.
explanation_correct.vi: Na nói đúng. Rùa biển sống ngoài biển. Nên chỉ rùa mẹ lên bờ để đẻ trứng.
explanation_wrong.en: Na is right. Mothers come ashore to lay eggs.
explanation_wrong.vi: Na nói đúng. Rùa mẹ lên bờ để đẻ trứng.
feedback_false.en: Those turtles were mothers nesting, or new babies.
feedback_false.vi: Những con rùa đó là rùa mẹ lên đẻ trứng, hoặc rùa con mới nở.
> DOK 3: Na nói điều đúng mà bé hay nghĩ sai (SK-170, 13/12): Na thấy rùa trên bãi cát và nói đúng lý do rùa lên bờ (rùa mẹ đẻ trứng). Bé còn giữ ý "rùa thấy trên bãi thì sống ở bãi" sẽ nghĩ Na nói sai và chọn "Na chưa đúng". Hình câu hỏi là điều Na thấy (rùa mẹ bò lên bãi cát), không phải bằng chứng.
> version 1 thành 2 (SK-170): đổi `answer` false → true; lời Na trước là "I saw sea turtles on the beach. They must live there." (Sai), để Quiz `dai-duong` bớt lệch về Sai. Lời Na hai câu, tám và sáu từ EN. `feedback_true` đổi thành `feedback_false` (cùng chữ, nay hiện khi bé chọn "Na chưa đúng"). `explanation_correct` thêm "Na is right." (K13 giữ: "So" giữ lý do; mỗi câu ≤ 10 từ EN). K11: bỏ "must". Ý đã dạy ở ý chính ba và ô `explore_turtle`; không sự kiện mới.

## Từ vựng

### migrate
id: aea35edc-aebd-4a2f-abae-dddab5fd4153
tier: core
term.en: migrate
term.vi: di cư
example.en: Humpback whales migrate between cold and warm seas.
example.vi: Cá voi lưng gù di cư giữa biển lạnh và biển ấm.
image.brief: Dùng lại hình `explore_migrate` (sơ đồ khung dọc, cắt riêng bản 4:3 cho thẻ từ).
image.alt.en: Whales swimming from a cold sea to a warm sea
image.alt.vi: Cá voi bơi từ biển lạnh tới biển ấm

### journey
id: 833b149d-f877-4fe0-b3db-a049c37dc8c4
tier: core
term.en: journey
term.vi: hành trình
example.en: A whale's journey can take many weeks.
example.vi: Hành trình của cá voi có thể kéo dài nhiều tuần.
image.brief: Dùng lại hình `tray_tail`. Từ khoá tìm ảnh (EN): humpback whale fluke cold water glacier
image.alt.en: A whale tail rising from a cold, grey sea
image.alt.vi: Đuôi cá voi nhô lên giữa biển lạnh, xám
> [CẦN KIỂM] Chuyến di cư một chiều của cá voi lưng gù kéo dài khoảng một tới hai tháng.

### nest
id: 211891e6-726e-47b2-9574-45a444c10ebc
tier: core
term.en: nest
term.vi: tổ
example.en: A sea turtle digs her nest in the sand.
example.vi: Rùa biển đào tổ trong cát.
image.brief: [ảnh] Trứng rùa biển tròn trắng trong hố cát; ảnh U.S. Fish and Wildlife Service, phạm vi công cộng. Ảnh khác `q1_eggs` (SK-117: gỡ lỗi ảnh tổ trứng dùng bốn chỗ trong bài). Từ khoá tìm ảnh (EN): loggerhead turtle eggs nest
image.alt.en: Sea turtle eggs in a sandy nest
image.alt.vi: Trứng rùa biển trong tổ cát

### humpback_whale
id: 6d857fed-f7a6-48ba-8098-2d72fc21a327
tier: extra
term.en: humpback whale
term.vi: cá voi lưng gù
example.en: A humpback whale has very long flippers.
example.vi: Cá voi lưng gù có đôi vây ngực rất dài.
image.brief: Dùng lại hình `arrange_swim_back` (SK-117: gỡ lỗi ảnh `explore_humpback` dùng bốn chỗ trong bài). Từ khoá tìm ảnh (EN): humpback whale mother and calf swimming open ocean NOAA
image.alt.en: A mother whale and her bigger calf swimming
image.alt.vi: Cá voi mẹ và cá voi con đã lớn bơi bên nhau

### hatch
id: bf4a2510-9304-4718-906d-37c1b5cd8d1d
tier: extra
term.en: hatch
term.vi: nở
example.en: Baby turtles hatch from eggs in the sand.
example.vi: Rùa con nở ra từ trứng trong cát.
image.brief: Dùng lại hình `q4_hatch`. Từ khoá tìm ảnh (EN): sea turtle hatchlings emerging nest sand
image.alt.en: Baby turtles climbing out of the sand
image.alt.vi: Rùa con đang chui lên khỏi cát
> Ba từ `core` (migrate, journey, nest), hai từ `extra`. Lệch gợi ý ticket: bỏ `extra` "sea turtle" (Explorer đã dạy, `_topic.md` không cần), thêm `extra` "hatch" cho câu q4. "Migrate" dạy lần đầu ở đây, #10 bài 4 dùng lại.

## Thưởng

### humpback_whale_card
id: 1df076be-bcbb-41f8-a99f-8cb24f8fc8bb
set: ocean
rarity: common
name.en: Humpback whale
name.vi: Cá voi lưng gù
tag.en: Long flippers
tag.vi: Vây ngực dài
fact.en: Its front flippers can be a third of its body.
fact.vi: Đôi vây ngực của nó dài tới một phần ba thân mình.
> [CẦN KIỂM] Vây ngực cá voi lưng gù dài tới khoảng một phần ba chiều dài thân, dài nhất trong các loài cá voi. Key không dùng `whale` (đã có ở bộ `breathing`, SK-066 Quyết định 6).
image.brief: [ảnh] Cá voi lưng gù dưới nước, dang đôi vây ngực dài màu trắng, thấy rõ cả thân; khác `explore_humpback` (không có cá voi con) và khác ảnh cá voi nhảy của Explorer; ảnh NOAA phạm vi công cộng (đọc credit, số giấy phép không in trên ảnh); không người, không thuyền, không chữ. Từ khoá tìm ảnh (EN): humpback whale long pectoral fins underwater
image.alt.en: A whale with very long white flippers
image.alt.vi: Cá voi có đôi vây ngực trắng rất dài

## Ghi chú cho hoạ sĩ

- **Hình giấy cắt style E mới (một, SK-066):** `explore_migrate`, biển lạnh và biển ấm nối bằng dải đường đi, cá voi ở ba vị trí mờ dần, khung dọc. Không bản đồ, không đất liền thật, không mũi tên, không chữ, không số (SK-066 mục E). Từ `migrate` dùng lại.
- **Ảnh mới SK-117 (hai):** thẻ Chơi `arrange_swim_back` (cá voi mẹ và cá voi con đã lớn hơn bơi ở mặt biển khơi, National Marine Sanctuaries, phạm vi công cộng; khác hẳn `explore_humpback`; từ `humpback_whale` dùng lại); từ `nest` (trứng rùa trong hố cát, U.S. Fish and Wildlife Service, phạm vi công cộng). Hai ảnh này gỡ lỗi `explore_humpback` và ảnh tổ trứng dùng bốn chỗ trong bài.
- **Đổi khoá file chọn ảnh SK-117:** `tray_nest` → `q1_eggs` (bản cắt 5:2) và `q2_nest` (bản cắt vuông cũ, mục gốc riêng; `q4_eggs` và bài 7 câu q2 trỏ `q2_nest`); `tray_tracks` → `q2` (hình câu q2).
- **Ảnh mới cần tìm (mười, đã chọn ở SK-066):** `explore_humpback` (cá voi mẹ và con dưới nước), `tray_tail` (đuôi cá voi ở biển lạnh có núi tuyết), `q1_eggs` (tổ trứng rùa), `q2` (vệt rùa bò), `q1_food` (đàn tôm tí hon), `q3_crab` (cua cát), `q4_hatch` (rùa con chui lên khỏi cát), `q4_mother` (rùa mẹ bò lên bãi), `w1_sand` (cát chụp gần), `humpback_whale_card`. Ảnh rùa đẻ trứng ban đêm có đèn chớp, có người cầm đèn, có người chạm rùa: loại (mục E).
- **Dùng lại:** *Vỏ Trái Đất* `tray_deep_ocean`; bài 1 `tray_deep_mud`; bài 2 `explore_dried`, bài 3 `explore_wind`, bài 5 `q4_bright`, `explore_far_below`; *Hô hấp* `whale`; Explorer *Nơi sống trên Trái Đất* bài 5 `ocean`, `explore_open_sea`, `tray_sea_turtle`, `tray_dolphin`; Explorer *Lớn lên* `tray_turtles`; Explorer *Sông và hồ* `explore_river`; Explorer *Bãi biển, đảo và vịnh* `explore_sandy`; Explorer *Hang động* `explore_cave`.
- **Thẻ `order_sequence` (q4):** bốn ảnh cắt dọc khoảng 0,72 trên 1. `q4_to_sea` lấy ảnh ngang của Explorer: thêm `crop` ở file chọn ảnh bài này, không sửa mục gốc.
- **Một câu, một bảng, một kiểu hình:** bốn thẻ Chơi và mọi câu Khởi động, Quiz là ảnh chụp. Hình giấy cắt duy nhất ở ô Học `explore_migrate` và từ `migrate`.
- **Không dùng:** bản đồ, đường di cư vẽ trên bản đồ; thiết bị theo dõi gắn trên mai rùa hay lưng cá voi; thuyền xem cá voi; rùa nuôi, trạm cứu hộ; rùa con trong tay người, trong xô.
- **Màu ô Học:** Thở bằng không khí `gi_dong`, Di cư `vang_hoe`, Cá voi lưng gù `cham`, Rùa biển `do_son`, Rùa con `nau_dat`. **Chơi:** vòng `cycle` không màu nhóm.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (`explore`, năm nhóm), `word_list` (`new_words`, ba từ core: migrate, journey, nest).
  - Chơi: `arrange_board` (`arrange`, id mới để trống; id khay cũ `f1cbb999-…` thôi dùng) `layout: cycle`, bốn ô, `fixed: arrange_s1`, không nhãn mũi tên, không hình nền; ba thẻ bé đặt có `feedback`. `thinking_tool: feedback_loop`.
  - Khởi động: `fill_blank_bank` (w1), `true_false` (w2 Đúng, w3 Đúng). DOK 1.
  - Quiz: `single_choice` (q1, q5), `fill_blank_bank` (q2), `single_choice` (q3, ba lựa chọn, một đúng; SK-169), `order_sequence` (q4, bốn thẻ), `true_false` (q6 Sai, `speaker: na`, `misconception: sea_turtles_live_on_beach`). Năm format. DOK 1, 1, 2, 2, 2, 3.
- **Tham chiếu:** `recall_from.lesson` trỏ `dai-duong/bien-sau-toi-tam` (bài 5), `ho-hap/moi-loai-tho-mot-kieu`, `dai-duong/day-bien-co-gi` (bài 1). Hình dùng lại trỏ bài 2 `explore_dried`, bài 3 `explore_wind` (key lấy từ bảng Hình dùng chung của `_topic.md`; bài đổi key thì sửa brief ở đây).
- **Màn Chơi, ví dụ để kiểm:**
  - ô một đặt sẵn Ăn ở biển lạnh; kéo Mẹ con bơi về vào ô hai → thẻ bật lại, hiện `feedback` của thẻ đó; kéo Cá voi con ra đời vào ô hai → `feedback` của thẻ đó;
  - ô hai Bơi đi rất xa, ô ba Cá voi con ra đời, ô bốn Mẹ con bơi về → `done`.
- **Số từ EN trên màn Học:** khoảng ba mươi chín (mục tiêu 9, hướng dẫn 3, năm nhãn 9, chữ dài nhất là ô Cá voi lưng gù 14 (hai câu sáu và tám từ), ô Từ mới 3). Quá ba mươi như #7 (SK-065 Quyết định PM 2); mỗi câu vẫn tối đa mười từ. Nếu PM muốn gần ba mươi: bỏ ô Thở bằng không khí, đưa câu nhắc lại vào ví dụ một ô Di cư (bớt hai từ nhãn); không gộp hai câu của ô Cá voi lưng gù vì gộp sẽ quá mười từ.
- **Từ EN có thể ngoài Starters, Movers:** migrate, migration, journey, nest, hatch, humpback, calf, flippers, ashore, Antarctica, Alaska, Hawaii, Costa Rica, Australia. Nghe thử giọng EN "humpback", "Costa Rica"; giọng VI "lưng gù", "A-lát-xca", "Ha-oai", "Cô-xta Ri-ca", "Côn Đảo", "nước Úc".
- **Giọng đọc:** chuỗi VI không chữ số, không ký hiệu, không dấu "—".
- **Bộ thẻ:** `set: ocean`.
