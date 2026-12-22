---
id: 9d0fd724-1478-4ca1-9b5a-7186f12434b8
topic: thoi-tiet-va-cac-mua
slug: muoi-hai-thang
order: 5
stage: apply
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: feedback_loop
---

## Tiêu đề
en: Twelve months
vi: Mười hai tháng
> Giữ đúng tên ở `content/syllabus.json` (key `new-weather-and-seasons`, bài số năm).

## Mục tiêu
en: I know a year has twelve months.
vi: Em biết một năm có mười hai tháng.
> Trạng thái: **nháp do AI soạn, chưa duyệt.** Soi Explorer lô E2 (SK-162, content-editor V1, 10/12): bậc sửa tại chỗ nặng ở G5 (ô Tet, w2, q3, q5; bump), bỏ từ `festival`.
> Chủ đề mới, không bám sườn lesson nào (`_topic.md` mục Nguồn). Mục tiêu bảy từ EN (lệch đề xuất PM, đã ghi ở `_topic.md` mục Lệch).
> Bài áp dụng (`apply`): bé dùng các mùa đã học ở bài 2 tới 4 để đặt ba mốc quen (Tết, nghỉ hè, khai giảng) vào một năm quay vòng. Không dạy cách đếm tháng, không hỏi tên tháng hay tháng thứ mấy. Chỉ dùng dương lịch; không nói về tháng sinh của bé; không lễ tôn giáo.
> Sửa `months_stop_after_december` ở ý chính hai, hình vòng mười hai hạt (ô Twelve months), câu ví dụ của từ `year` và câu q6 (gắn key).

## Ý chính
1.en: A year has twelve months.
1.vi: Một năm có mười hai tháng.
2.en: After December, the year starts again.
2.vi: Hết tháng Mười Hai, một năm lại bắt đầu.
3.en: Special times, like summer holidays, come every year.
3.vi: Năm nào cũng có những dịp đặc biệt, như nghỉ hè.
> K1–K16 (SK-162, 10/12): bậc sửa tại chỗ. K1, K3: ô đầu "Twelve months" câu chính "A year has twelve months." cạnh hình vòng mười hai hạt bé thấy. K5: mạch năm quay vòng (vòng tháng → năm mới → nghỉ hè → khai giảng). K8: ý 1 → ô Twelve months, ý 2 → ô Tet (chung `year`, `starts`), ý 3 → ô Summer holiday. K14 dự kiến 2 (Tet, December tính tay; đã bỏ `festival`; month, year, holiday là chữ thường). G5: ô Tet nay là câu chung về năm mới cạnh Tết (ví dụ nơi khác), món Việt Nam (bánh chưng, hoa mai) chỉ làm hình.
> K16: "twelve" lớn hơn mười, miễn có lý do: bé thấy mười hai hạt cùng một lúc trong vòng khép kín, ý "mười hai tháng" là mục tiêu của bài (Duy chốt SK-050); không có số khác trong chữ bé nghe.
> Chữ chốt ở `_topic.md`. Từ cụ thể tới trừu tượng: con số mười hai (nhìn thấy mười hai hạt), rồi ý quay vòng, rồi các mốc lặp lại mỗi năm.
> SK-075 (27/11, nháp AI, G2, G5): ý chính ba cũ "Every year has Tet and a summer holiday." · "Năm nào cũng có Tết, có nghỉ hè." (Tết ở ý chính). Ý mới nói chung "dịp đặc biệt", lấy nghỉ hè (có ở nhiều nước) làm ví dụ; Tết còn ở ô Học "Tet", câu q1, q3, q4, q5 và kệ Chơi, đứng cạnh nghỉ hè, khai giảng. Tám từ EN. Ý chính hai cũ "After December, January comes again." · "Hết tháng Mười Hai lại đến tháng Một." chỉ chung một từ với ô Học nào (`no_shared_words`, máy báo 27/11, app lấy ảnh ô "Tet"); câu mới giữ ý quay vòng, chung `year`, `start` với ô "Tet". Câu `correction` của `months_stop_after_december` (giải thích khi đúng câu q6) giữ "After December, January comes again.".
> Ghép ý chính (theo `validate --key-points` 28/11): ý một ghép ô "Twelve months" (chung `twelve`, `month`, `year`), ý hai ghép ô "Tet" (chung `year`, `start`; ô "Back to school" sau SK-075 chỉ chung `start`, `again`, không hơn), ý ba ghép ô "Summer holiday" (chung `summer`, `holiday`). Ô "Back to school" không có ý chính (bốn ô, ba ý).
> Ý chính hai, câu q6 và giải thích khi đúng của q6 (câu `correction` chốt) có tên tháng, đúng như `_topic.md` mục Bài 5 cho phép: đó là câu nói, không phải câu hỏi tên tháng. Ngoài các chỗ này, tên tháng chỉ có ở ví dụ ô Học (ba câu vè ô Twelve months, ví dụ bắt buộc "in September" ở ô Back to school) và, từ SK-070 lô 2, ở `fact` ô Twelve months ("The shortest month is February."; câu nói, không hỏi).

## Khởi động

> Hai câu, DOK 1: w1 ôn bài 4 (bài ngay trước, ô Dry season), w2 ôn bài 2 (cách hai bài, ô Spring). Câu và lựa chọn chốt ở `_topic.md` mục Khởi động.

### w1
id: c2852fe0-58ef-4998-ba94-65ce53193832
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: thoi-tiet-va-cac-mua/mua-mua-va-mua-kho
> ôn bài mua-mua-va-mua-kho, ô Dry season
prompt.en: What helps plants in the dry season?
prompt.vi: Mùa khô, cái gì giúp cây?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think about what plants need to grow.
hint.vi: Em nghĩ xem cây cần gì để lớn nhé.
explanation_correct.en: Yes! Water keeps the plants green.
explanation_correct.vi: Đúng rồi! Nước giúp cây xanh tốt.
explanation_wrong.en: The answer is the watering can. It gives water.
explanation_wrong.vi: Đáp án là bình tưới cây. Bình tưới đưa nước tới cho cây.
> Ôn ví dụ "we water the plants" ở ô Dry season bài 4 (từ SK-070 lô 2 ví dụ không còn được đọc; bé dựa vào câu chính ô Dry season bài 4 "little rain", món bình tưới cây ở kệ Chơi bài 4 và việc bé quen; app không đọc câu ví dụ từ vựng). Gợi ý là cách nghĩ (cây cần nước), không trỏ thẳng vào ví dụ có đáp án.
> `alt.vi` của bình tưới chép đúng bảng `_topic.md` ("Bình tưới cây"), có chữ "cây" của câu hỏi; giữ vì là tên gọi duy nhất của đồ vật, và áo mưa (lựa chọn sai) khác hẳn bằng mắt.

#### option w1_can
correct: true
label.en: watering can
label.vi: bình tưới cây
image.brief: Dùng lại hình `tray_watering_can` ở bài `thoi-tiet-va-cac-mua/mua-mua-va-mua-kho`. Từ khoá tìm ảnh (EN): watering can
image.alt.en: A watering can
image.alt.vi: Bình tưới có vòi

#### option w1_raincoat
correct: false
feedback.en: A raincoat keeps the rain off you.
feedback.vi: Áo mưa che mưa cho em.
label.en: raincoat
label.vi: áo mưa
image.brief: Dùng lại hình `tray_raincoat` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): yellow raincoat with hood
image.alt.en: A yellow raincoat with a hood
image.alt.vi: Chiếc áo mưa vàng có mũ

### w2
id: cbd000d2-62f6-40be-ad54-b91d36fe3687
format: true_false
version: 2
> `version` 1 → 2 (SK-162, 10/12, G5): câu cũ "Peach trees bloom in summer." (Sai, hoa đào, Tết chỉ ở Việt Nam) đổi sang điều chung "Many trees grow new leaves in spring." (Đúng) ôn ô New leaves của bài 2; ảnh đổi sang lộc non.
dok: 1
recall_from.kind: lesson
recall_from.lesson: thoi-tiet-va-cac-mua/mua-xuan-va-mua-he
> ôn bài mua-xuan-va-mua-he, ô New leaves
prompt.en: Many trees grow new leaves in spring.
prompt.vi: Nhiều cây ra lộc non vào mùa xuân.
image.brief: Dùng lại hình `explore_buds` ở bài `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he`. Từ khoá tìm ảnh (EN): leaf buds spring
image.alt.en: Tiny light-green leaves on a twig
image.alt.vi: Những chiếc lá nhỏ màu xanh nhạt trên cành
answer: true
hint.en: Think of a tree after the cold days.
hint.vi: Em nghĩ tới cái cây sau những ngày lạnh nhé.
explanation_correct.en: Yes! Small green leaves come out in spring.
explanation_correct.vi: Đúng rồi! Mùa xuân, lá non xanh nhú ra.
explanation_wrong.en: This is true. Many trees grow new leaves in spring.
explanation_wrong.vi: Câu này đúng. Nhiều cây ra lộc non vào mùa xuân.
feedback_false.en: Spring brings small green leaves.
feedback_false.vi: Mùa xuân có những chiếc lá nhỏ xanh non.
> Ôn câu chính ô New leaves bài 2 (đã bỏ ghi chú cũ về hoa đào, hoa phượng).
> (ghi chú cũ, đã bỏ) Ôn câu chính ô Spring bài 2. Hình là cành hoa đào (đúng vật được nói tới). Gợi ý trỏ tới một cảnh quen (dịp Tết), không gọi tên mùa. Phản hồi nói về mùa hè (điều bé vừa chọn), không lặp gợi ý.
> `explanation_correct` đứng một mình được (không "Yes!"), dù câu này ở Khởi động.

## Học

> Câu hỏi trục: How does a year go round? · Một năm quay vòng thế nào?
> Trật tự ô (K5): vòng mười hai tháng → năm mới (Tết) → nghỉ hè → khai giảng; ba mốc theo thứ tự trong năm.
> Bốn ô, theo `_topic.md` mục Bài 5: vòng mười hai tháng, rồi ba mốc trong năm theo đúng thứ tự Tết, nghỉ hè, khai giảng (thứ tự ô cũng là thứ tự đúng của câu q4).
> Chữ dạy trước cho Quiz: ví dụ một ô Summer holiday và ảnh xô xẻng ở kệ Chơi (q1); câu chính ô Twelve months (q2); ví dụ hai ô Tet (q3); câu chính ba ô Tet, Summer holiday, Back to school (q4); ví dụ hai ô Summer holiday (q5); ý chính hai, hình vòng hạt và câu ví dụ từ `year` (q6). Từ SK-070 lô 2 các ví dụ không còn được đọc: q1 dựa vào ảnh bãi biển ô Summer holiday, q3 vào ảnh hoa mai ô Tet, q5 thành suy luận từ bài 2 (xem dòng `>` trên).
> Không tờ lịch, không chữ số, không đồng hồ trong hình. Không bảng tháng theo mùa.
> SK-070 lô 2 (26/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Hệ quả: (1) bài vè mười hai tháng (ba ví dụ bắt buộc ô "Twelve months") không còn được đọc; câu q6 (`months_stop_after_december`) không dựa vào vè mà dựa vào hình vòng hạt, câu ví dụ từ `year` và gợi ý "Follow the beads all the way round.", như ghi chú gốc; bé nghe tên tháng Mười Hai, tháng Một ở câu q6 và ý chính hai. PM chốt 26/11, Quyết định 26–29 (Quyết định 27): bỏ vè, giữ `fact` tháng Hai (giữ vè thì trang VI khoảng mười bốn giây, quá mười hai). Nếu Duy muốn nghe lại `examples` (câu hỏi mở 3 của SK-070) thì vè trở lại. (2) Hoa mai (ví dụ hai ô "Tet"; câu q3) bé thấy ở ảnh ô "Tet"; `fact` ô đó nói về chính bông hoa. (3) Đi biển (ví dụ một ô "Summer holiday"; câu q1) bé thấy ở ảnh bãi biển; `fact` nói về cát. (4) "Flame trees are red" (ví dụ hai ô "Summer holiday"; câu q5, DOK 2): câu thành suy luận thật từ bài 2 (hoa phượng nở mùa hè) và câu chính ô "Summer holiday". (5) "in September" (ô "Back to school") không còn được đọc; không câu hỏi nào cần. Bảng hệ quả ở SK-070 mục "Content-editor lô 2".

### explore
id: 038bd5aa-8954-48a7-9993-4e0814fba9ac
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_months
label.en: Twelve months
label.vi: Mười hai tháng
color: gi_dong
sentence.en: A year has twelve months.
sentence.vi: Một năm có mười hai tháng.
fact.en: The shortest month is February.
fact.vi: Tháng ngắn nhất trong năm là tháng Hai.
> [CẦN KIỂM] Tháng Hai dương lịch có hai mươi tám ngày (năm nhuận hai mươi chín), ít hơn mọi tháng khác. Nguồn (đã mở 26/11): Hong Kong Observatory, "Why is February shorter than other months?", https://www.hko.gov.hk/en/education/astronomy-and-time/time-service/00548-Why-is-February-shorter-than-other-months.html ("This also made February the month with the least number of days in a year."); timeanddate.com, "February", https://www.timeanddate.com/calendar/months/february.html ("has 28 days in common years and 29 days in leap years"). Trang hai là trang tham khảo thương mại; ý là quy ước lịch, chắc chắn. SK-111 giữ cờ: dòng số liệu (số ngày); nguồn đỡ, chờ người kiểm (nên gỡ sớm).
> Chữ bé nghe không có số ngày. Tên tháng ở `fact` là câu nói, không hỏi tên tháng (`_topic.md` mục Bài 5). Không trùng câu ví dụ từ `month`, `year`. Luật 7: hình vòng hạt không phân biệt tháng.
image.brief: [hình vẽ] Mười hai hạt tròn cùng cỡ, cùng một màu, xâu trên một sợi dây mảnh thành một vòng tròn khép kín, khoảng cách giữa các hạt đều nhau, nhìn thẳng từ trên xuống, nền trơn sáng; vẽ gần thực tế như chuỗi hạt gỗ thật; không chữ số, không chữ, không mũi tên, không hạt nào khác màu hay to hơn, không nét viền, không tờ lịch, không đồng hồ. Từ khoá tìm ảnh (EN): wooden beads circle
image.alt.en: Twelve beads in a ring
image.alt.vi: Mười hai hạt tròn xếp thành vòng
examples.1.en: January, February, March, April
examples.1.vi: tháng Một, tháng Hai, tháng Ba, tháng Tư
examples.2.en: May, June, July, August
examples.2.vi: tháng Năm, tháng Sáu, tháng Bảy, tháng Tám
examples.3.en: September, October, November, December
examples.3.vi: tháng Chín, tháng Mười, tháng Mười Một, tháng Mười Hai
> Hình tự vẽ duy nhất của chủ đề (PM đồng ý 17/11, `_topic.md` Quy ước hình số một). Không có ảnh thật cho ý "năm quay vòng"; tờ lịch có chữ số nên không dùng. Dòng từ khoá chỉ để hoạ sĩ tham khảo dáng chuỗi hạt; nhãn `[hình vẽ]` báo máy không tìm ảnh.
> Ba ví dụ bắt buộc (vè tên tháng, chỉ để nghe, đọc liền ba câu như một bài vè). Từ SK-070 lô 2 app không đọc vè nữa vì ô có `fact` (PM chốt 26/11, Quyết định 26–29: chấp nhận bỏ vè; dòng `>` đầu mục Học). Tên tháng không vào từ vựng, không có câu hỏi nào hỏi tên tháng hay tháng thứ mấy.
> Vòng khép kín là chỗ dạy bằng hình cho ý chính hai: tháng cuối nối liền tháng đầu. Hoạ sĩ không đánh dấu hạt "đầu", hạt "cuối".
> Nghe thử giọng VI "tháng Tư", "tháng Mười Một", "tháng Mười Hai"; giọng EN đọc ba câu vè.
> [CẦN KIỂM] Viết hoa tên tháng VI ("tháng Một" hay "tháng một"); dùng "tháng Một" cho dương lịch.

#### group explore_tet
label.en: Tet
label.vi: Tết
color: vang_hoe
sentence.en: A new year starts. We call it Tet.
sentence.vi: Năm mới bắt đầu. Mình gọi là Tết.
fact.en: Many places celebrate a new year.
fact.vi: Nhiều nơi cùng đón năm mới.
> SK-162 (10/12, G5): câu chính và `fact` thành điều chung về năm mới; Tết là tên của người Việt cạnh "nhiều nơi". Món Việt Nam (hoa mai trong ảnh, bánh chưng ở Chơi) làm hình, không còn là chữ. Bảy + tám = mười lăm từ. Câu "celebrate" là điều chung, không số liệu.
> (đã bỏ, SK-162: `fact` cũ về năm cánh hoa mai không còn trong chữ bé nghe; cờ dưới đây chỉ còn giá trị lịch sử) [CẦN KIỂM] Hoa mai vàng (*Ochna integerrima*) thường có năm cánh (có giống mai nhiều cánh). Nguồn (đã mở 26/11): Flora of China, vol. 12, Ochnaceae (PDF), https://www.iplant.cn/foc/pdf/Ochnaceae.pdf (mục *Ochna integerrima*: "Petals 5(or 7), ovate, 1.3–2 cm"); Wikipedia, "Ochna integerrima", https://en.wikipedia.org/wiki/Ochna_integerrima ("whose flowers have five petals is called mai vàng", dẫn Tạp chí Khoa học Trường Đại học Cần Thơ, 2015). **Đỡ một phần:** chỉ một tổ chức (Flora of China); nguồn hai là Wikipedia. Không có trang tổ chức thứ hai mở được (NParks 404, eFloras 403). PM chốt 26/11, Quyết định 26–29 (Quyết định 28): giữ câu, ghi "đỡ một phần"; người duyệt chuyên môn mở bài Tạp chí Khoa học ĐH Cần Thơ 2015. Lô 3 (agent web, đã mở 26/11): Flora of China nay trả 403 (lô 2 đã mở được). Thêm hai nguồn, cả hai yếu: Tạp chí Phân tích Hóa, Lý và Sinh học, tập 29 số 2 (2023), nhóm Khoa Khoa học Tự nhiên, Trường Đại học Cần Thơ (PDF), https://vjol.info.vn/index.php/TCPTHLS/article/download/88287/74954 ("loài Mai vàng 5 cánh có tên khoa học là Ochna integerrima (Lour.) Merr., thuộc họ Ochnaceae"; chỉ là tên gọi, không mô tả hình thái); Bishop Museum (BISH), nhãn tiêu bản qua Plants of Hawaii, https://plantsofhawaii.org/detail/{D4239DB5-B86C-4462-B996-E8DA86BD5E9D} ("flowers yellow, petals 5, 1 smaller than other 4"; một mẫu tiêu bản). NParks mở được nhưng không nói số cánh; POWO, EOL trả 403. World Flora Online được nhắc là "Petals 5-6(-10)" (chưa mở), nên giữ "usually". Vẫn **đỡ một phần**. SK-111 giữ cờ: nguồn đỡ một phần, dòng số liệu (số cánh).
> Đổi 26/11 (tester lô 2 Nên sửa 3): bản trước "Most of these flowers have five petals." · "Phần lớn những bông hoa này có năm cánh." không có chỗ bám trong chữ bé nghe ("these" chỉ trỏ vào ảnh; câu chính không nhắc hoa nào). Câu mới gọi tên hoa bằng đúng tên EN của chủ đề ("yellow apricot blossom", như nhãn lựa chọn câu q3 và bảng Tên gọi `_topic.md`; tên thật là mai vàng *Ochna integerrima*, không phải cây mơ). EN bảy từ, chữ in mười lăm. "Usually" vì có giống mai nhiều cánh (nguồn: "Petals 5(or 7)").
> Câu cũng trả lại một nửa ý hai miền đã mất (ví dụ bắt buộc "miền Nam có hoa mai vàng"): bé nghe tên hoa mai ở ô Tết. Ý "miền Bắc có hoa đào" bé đã nghe ở câu chính ô Spring bài 2. Bỏ ý so hai miền ở ô này, lý do ở `_topic.md` (ô `explore_tet`). Câu q3 (DOK 1, "Which flower do we see at Tet?") nay có cả ảnh lẫn tên hoa. Một con số (năm). Nói về bông hoa, không xoay quanh phong tục (G5). Không đặt hoa đào cạnh hoa mai.
image.brief: [ảnh] Một cành hoa mai vàng đang nở (loài Ochna integerrima, hoa năm cánh vàng, nhuỵ dài), chụp gần, nền trời hoặc tường mờ; không lẫn hoa đào, không mai chiếu thuỷ, không có người, không câu đối, không bao lì xì, không chữ. Từ khoá tìm ảnh (EN): Ochna integerrima; yellow mai flower branch
image.alt.en: Yellow blossoms on a branch
image.alt.vi: Cành hoa vàng
examples.1.en: peach blossoms in the north
examples.1.vi: miền Bắc có hoa đào
examples.2.en: yellow apricot blossoms in the south
examples.2.vi: miền Nam có hoa mai vàng
examples.3.en: families wrap banh chung or banh tet
examples.3.vi: nhà nhà gói bánh chưng, bánh tét
> Hai ví dụ đầu là bắt buộc (`_topic.md`): chỗ duy nhất của bài nhắc cả hai miền. Hoa đào và hoa mai nằm ở hai ví dụ khác nhau, không chung một câu; hình chỉ có hoa mai.
> Ví dụ ba thêm "bánh tét" (sửa 17/11 theo rà chữ g6): ô này đã ghép hai miền, bé miền Nam gói bánh tét. Chỉ lời, không thêm ảnh; món kệ, thẻ q4, thẻ thưởng vẫn là bánh chưng. Nghe thử giọng EN đọc "banh tet".
> [CẦN KIỂM] Miền Nam ngày Tết gói bánh tét (bánh hình trụ, gói lá chuối); miền Bắc gói bánh chưng.
> `alt` không có chữ "Tet" (ảnh này là đáp án đúng của câu q3).
> Không nói Tết rơi vào tháng nào, không nói cách tính ngày Tết.
> [CẦN KIỂM] Tết rơi vào tháng Một hoặc tháng Hai dương lịch ("khoảng đầu năm"); hoa mai vàng (*Ochna integerrima*) nở dịp Tết ở miền Nam; tên EN "yellow apricot blossom" (tên khác: "yellow ochna", "Vietnamese mickey mouse plant").

#### group explore_holiday
label.en: Summer holiday
label.vi: Nghỉ hè
color: cham
sentence.en: School stops for the summer holiday.
sentence.vi: Nghỉ hè, em được nghỉ học.
fact.en: Many families go to the beach.
fact.vi: Nhiều gia đình đi chơi biển.
> SK-162 vòng 2 (11/12, L24): `fact` cũ về hạt cát lệch ý câu chính; nay cùng ý nghỉ hè (đi biển, căn cứ q1). Ghi chú nguồn dưới đây nói về hạt cát, chỉ còn là lịch sử.
> (lịch sử) Đã kiểm SK-111 (NOAA Ocean Service, National Park Service) Cát gồm những mảnh rất nhỏ của đá (khoáng vật) và vỏ sò, san hô vỡ. Nguồn (đã mở 26/11): NOAA Ocean Service, "How does sand form?", https://oceanservice.noaa.gov/facts/sand.html ("Sand forms when rocks break down from weathering and eroding"); National Park Service, "Coastal sediments: parent material", https://home.nps.gov/articles/coastal-sediments-parent-material.htm ("Biogenic sediments are grains derived from the hard parts of organisms, such as skeletal debris, shells, and teeth."). Ý đá ở NOAA, ý vỏ sò ở NPS.
> Hợp ảnh bãi biển vắng. Ý "đi chơi biển" (câu q1, DOK 1) nay có ở `fact` ô này, và món xô xẻng ở kệ Chơi (app không đọc câu ví dụ từ vựng; `holiday` không ở `term_keys`).
image.brief: Dùng lại hình `q3` ở bài `goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien`. Từ khoá tìm ảnh (EN): empty beach blue sea
image.alt.en: A beach by the sea
image.alt.vi: Bãi biển vắng
examples.1.en: trips to the beach
examples.1.vi: đi chơi biển
examples.2.en: flame trees are red
examples.2.vi: hoa phượng nở đỏ
examples.3.en: hot, sunny days
examples.3.vi: những ngày nắng nóng
> Ví dụ một dạy trước câu q1 (đồ đi biển); ví dụ hai dạy trước câu q5 (hoa phượng gắn với nghỉ hè). Từ SK-070 lô 2 không còn được đọc (ảnh bãi biển cho q1; q5 thành suy luận). Câu chính VI viết theo cách bé nói ("em được nghỉ học"), cùng ý với EN.
> [CẦN KIỂM] Nghỉ hè khoảng tháng Sáu tới tháng Tám, trùng mùa hoa phượng nở.

#### group explore_school
label.en: Back to school
label.vi: Khai giảng
color: nau_dat
sentence.en: School starts again when summer ends.
sentence.vi: Hết hè, em lại đi học.
fact.en: Many birds fly somewhere warm after summer.
fact.vi: Hè qua, nhiều loài chim bay tới nơi ấm áp.
> Đã kiểm SK-111 (US Fish and Wildlife Service, Stanford Birds) Cuối hè, sang thu, nhiều loài chim di cư bay về nơi ấm hơn để tránh rét và kiếm ăn. Nguồn (đã mở 26/11): US Fish & Wildlife Service, "Migration: it's a risky journey", https://www.fws.gov/story/migration-its-risky-journey ("many birds are motivated to migrate to warmer regions where these foods are still abundant", bối cảnh "as summer turns to fall"); Stanford University, Stanford Birds (Ehrlich, Dobkin, Wheye), "Migration", https://web.stanford.edu/group/stanfordbirds/text/essays/Migration.html ("fly south to the more hospitable climate…").
> Ví dụ chung của thế giới (G5). Không nói "south" để khỏi lẫn với "the south" (miền Nam) của bài 4, bài 6. Luật 7: ảnh cặp sách, không thấy chim. Nối với `fact` ô "Again and again" bài 6 (nhiều chim én quay về tổ cũ).
> SK-075 (27/11): câu chính cũ "After summer, a new school year starts." · "Hết hè, năm học mới bắt đầu." chung bốn từ (`after`, `new`, `year`, `start`) với ý chính hai mới, nên ý hai sẽ nhắm ô này thay vì ô "Tet". Câu mới giữ thứ tự nghỉ hè rồi đi học (căn cứ câu q4), sáu từ EN; chữ in với `fact` mười ba từ. `fact` "after summer" vẫn khớp.
image.brief: [ảnh] Một chiếc cặp sách đeo lưng màu đen, trơn màu, treo bên bàn trong lớp học, cạnh một chiếc cặp đỏ; cắt bỏ đồng hồ và bảng chữ; không người, không nhãn hiệu, không chữ, không hình in nhân vật hoạt hình. Từ khoá tìm ảnh (EN): school backpack
image.alt.en: A school bag
image.alt.vi: Chiếc cặp sách
examples.1.en: in September
examples.1.vi: vào tháng Chín
examples.2.en: a new school bag
examples.2.vi: cặp sách mới
examples.3.en: the school drum beats
examples.3.vi: trống trường vang lên
> Ví dụ một là bắt buộc (`_topic.md`). Trống trường chỉ nói ở ví dụ, không làm ảnh (hiếm ảnh có giấy phép mở).
> [CẦN KIỂM] Khai giảng năm học mới vào ngày năm tháng Chín; trống trường đánh trong lễ khai giảng.

### new_words
id: 1229d90f-2e69-4bb0-b047-1737365f689b
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: month, year

## Chơi

> SK-080 đợt 1 (content-editor 29/11 chiều, nháp AI): ráp hình `arrange_board` `cycle` "Một năm quay vòng", đúng layout ghi chờ ở SK-071 bước 2. Bốn ô theo chiều mũi tên: Tết (ô mốc, đặt sẵn như câu q4 "bắt đầu từ Tết") → Nghỉ hè → Khai giảng → Mùa đông lạnh → về Tết. Ba thẻ bé đặt. App tự vẽ bốn mũi tên, Explorer không nhãn mũi tên.
> **Lệch đề xuất SK-071 (ghi lý do):** đề xuất là ba ô (Tết, nghỉ hè, khai giảng) với Tết đặt sẵn, tức chỉ hai thẻ bé đặt, dưới `arrange_card_count` Explorer (ba tới năm). Thêm ô "Mùa đông lạnh" (ảnh áo khoác ấm, bé học ở bài 1, bài 3) giữa khai giảng và Tết: đúng thứ tự trong năm, và mũi tên cuối từ mùa đông về Tết nói đúng ý chính hai (hết tháng Mười Hai, năm lại bắt đầu). Bài là bài 5 trên sáu (bậc 3), nhưng vòng năm chỉ có bốn mốc rõ cho bé năm tới bảy tuổi; thêm mốc thứ năm (mùa thu, Trung thu) thì thứ tự dễ lẫn với khai giảng. Giữ ba thẻ, PM xem bậc.
> Chế độ từng ô một: ô sáng theo chiều mũi tên, bắt đầu từ ô ngay sau ô mốc (Nghỉ hè). Sai thì thẻ nảy về, app tự đọc `feedback`; sai hai lần thì thẻ đúng sáng.
> Trò chơi dùng ngay ý chính hai (năm quay vòng) và ba (dịp đặc biệt năm nào cũng có). Thẻ Nghỉ hè dùng ảnh xô xẻng như món kệ cũ: câu q1 (DOK 1, nhớ lại) vẫn dựa vào ảnh bé vừa gặp ở Chơi, đúng thiết kế cũ của câu đó.
> Bỏ khay cũ (SK-078): ảnh gốc `tray_bucket` chuyển sang lựa chọn `q1_bucket` (chỗ dùng lại duy nhất); bàn chải, bát cơm, phao bơi (ảnh mới chỉ ở khay) bỏ; grep 29/11 không bài nào trỏ khoá khay bài này. Ô "Tet" vẫn chờ PM về G5 (`_topic.md` Còn mở số tám): thẻ ô mốc là bánh chưng như câu q4.
> Câu q4 (`order_sequence` Tết, nghỉ hè, khai giảng) gần cùng thứ tự với ba ô đầu của vòng: **cần PM xem** có đổi câu q4 khi mở lại Quiz không. *E2 (29/11 tối, PM chốt sau E1 điểm 8): đã đổi câu q4 sang `single_choice` "School starts again. What came just before?" (đi ngược một bước trên vòng), không còn lặp bảng ráp.*

### arrange
id: 4770ea5b-6db6-4c34-85a8-149068c45a9a
type: arrange_board
version: 1
layout: cycle
prompt.en: What comes next in the year?
prompt.vi: Trong năm, dịp nào đến tiếp theo?
fixed: arrange_s1
messages.start.en: Tet is here. Tap what comes next.
messages.start.vi: Tết đây rồi. Em chạm vào dịp đến tiếp theo nhé.
messages.done.en: Then Tet comes again. The year goes round!
messages.done.vi: Rồi Tết lại về. Một năm cứ quay vòng!

#### slot arrange_s1
answer: arrange_tet

#### slot arrange_s2
answer: arrange_holiday

#### slot arrange_s3
answer: arrange_school

#### slot arrange_s4
answer: arrange_winter

#### card arrange_tet
label.en: Tet
label.vi: Tết
image.brief: Dùng lại hình `tray_banh_chung` ở bài `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he`. Từ khoá tìm ảnh (EN): banh chung
image.alt.en: Two square cakes wrapped in leaves
image.alt.vi: Hai chiếc bánh vuông gói lá

#### card arrange_holiday
label.en: Summer holiday
label.vi: Nghỉ hè
image.brief: Dùng lại hình `q3_holiday`. Từ khoá tìm ảnh (EN): sand bucket spade
image.alt.en: A bucket and spade
image.alt.vi: Xô và xẻng xúc cát
feedback.en: Think: when does school stop?
feedback.vi: Em nghĩ xem: khi nào được nghỉ học?

#### card arrange_school
label.en: Back to school
label.vi: Khai giảng
image.brief: Dùng lại hình `explore_school`. Từ khoá tìm ảnh (EN): school backpack
image.alt.en: A school bag
image.alt.vi: Chiếc cặp sách
feedback.en: Think: when does school start again?
feedback.vi: Em nghĩ xem: khi nào lại đi học?

#### card arrange_winter
label.en: Cold winter
label.vi: Mùa đông lạnh
image.brief: Dùng lại hình `explore_cold` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): winter coat hanger
image.alt.en: A warm coat on a hanger
image.alt.vi: Chiếc áo khoác ấm trên móc
feedback.en: When do we need a warm coat?
feedback.vi: Khi nào mình cần áo khoác ấm nhỉ?
> Explorer không đọc chữ: thẻ chỉ có ảnh; `label` là tên app đọc sau khi chạm (nhãn "Tet", "Summer holiday", "Back to school" trùng nhãn ô Học, đã có clip). `prompt` sáu từ, `start` hai câu ba và bốn từ, `done` hai câu bốn và bốn từ, `feedback` dài nhất bảy từ; không tên tháng. Chữ mới **cần clip** EN và VI: `prompt`, `start`, `done`, ba `feedback`, nhãn "Cold winter" · "Mùa đông lạnh" (nhãn giỏ cũ bài 6 có cùng chữ, nhưng khoá khác).
> [CẦN KIỂM] Thứ tự trong năm theo dương lịch: Tết (tháng Một hoặc tháng Hai) → nghỉ hè (khoảng tháng Sáu tới tháng Tám) → khai giảng (tháng Chín) → mùa đông lạnh (khoảng tháng Mười Hai, nơi có mùa đông) → Tết. Nơi không có mùa đông lạnh (như phần lớn miền Nam), ô bốn vẫn đúng thứ tự vì là mùa của các nơi có bốn mùa (bài 6, G5); người duyệt xem có cần đổi thành "Year end" · "Cuối năm" không.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format (từ E2 29/11 tối): `single_choice` (q1, q3, q4, q5 ba lựa chọn), `true_false` (q2 Đúng, q6 Sai).
> SK-193 (content-editor, nháp AI): q2 đổi câu (câu cũ chép nguyên câu Học); q3, q4 thêm lựa chọn thứ ba. Câu q4 trước là `order_sequence` (Tết, nghỉ hè, khai giảng), đổi vì trùng bảng ráp. Chữ câu hỏi, đáp án, lựa chọn chốt ở `_topic.md` mục Khung Quiz.
> Hình câu `single_choice` và `order_sequence` là hàng rào tre trung tính. Câu nào cũng tự đủ nghĩa khi chỉ nghe.
> Không câu nào hỏi tên tháng hay tháng thứ mấy. `hint`, `feedback`, giải thích không có tên tháng; chỉ câu q6 (câu nói) và giải thích khi đúng của nó (câu `correction` chốt) có tên tháng.

### q1
id: 6449d2ba-a1e6-4c37-a7e6-9b0c29e89140
format: true_false
version: 2
dok: 1
> dựa trên ô Twelve months (`fact`: tháng Hai là tháng ngắn nhất)
prompt.en: Some months are shorter than others.
prompt.vi: Có tháng ngắn hơn những tháng khác.
image.brief: Dùng lại hình `explore_months`. Từ khoá tìm ảnh (EN): wooden beads circle
image.alt.en: Twelve beads in a ring
image.alt.vi: Mười hai hạt tròn xếp thành vòng
answer: true
hint.en: Think about the days in each month.
hint.vi: Em nghĩ về số ngày trong mỗi tháng nhé.
explanation_correct.en: Yes! February has the fewest days.
explanation_correct.vi: Đúng rồi! Tháng Hai có ít ngày nhất.
explanation_wrong.en: This is true. February is the shortest month.
explanation_wrong.vi: Câu này đúng. Tháng Hai là tháng ngắn nhất.
feedback_false.en: February has fewer days than March.
feedback_false.vi: Tháng Hai ít ngày hơn tháng Ba.
> DOK 1: nhớ lại `fact` ô Twelve months bằng lời khác.

### q2
id: 67b1d6bc-1fdc-4c9e-94c9-0394662f8a76
format: single_choice
version: 2
dok: 1
> dựa trên ô Back to school (`fact` "Many birds fly somewhere warm after summer.")
> SK-193 (22/12): câu cũ là câu nhận đồ vật và là câu thứ ba về nghỉ hè.
prompt.en: Summer ends. Which one may fly far away?
prompt.vi: Hết hè, con nào có thể bay đi thật xa?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of who looks for a warm place.
hint.vi: Em nghĩ xem con nào đi tìm nơi ấm nhé.
explanation_correct.en: Yes! Many birds fly to warm places.
explanation_correct.vi: Đúng rồi! Nhiều loài chim bay tới nơi ấm.
explanation_wrong.en: The answer is the egret. It can fly far.
explanation_wrong.vi: Đáp án là con cò. Cò bay được rất xa.

#### option q2_hen
correct: false
feedback.en: A hen stays near its home all year.
feedback.vi: Gà mái ở gần nhà quanh năm.
label.en: hen
label.vi: con gà mái
image.brief: Dùng lại hình `q3_hen` ở bài `goi-ten-va-nhom-dong-vat/chim-va-bo-sat`. Từ khoá tìm ảnh (EN): hen yard
image.alt.en: A brown bird in the grass
image.alt.vi: Con chim nâu trên cỏ

#### option q2_egret
correct: true
label.en: egret
label.vi: con cò
image.brief: Dùng lại hình `q5_egret` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): egret flying
image.alt.en: A white bird over the grass
image.alt.vi: Con chim trắng trên bãi cỏ

#### option q2_rabbit
correct: false
feedback.en: A rabbit has no wings.
feedback.vi: Con thỏ không có cánh.
label.en: rabbit
label.vi: con thỏ
image.brief: Dùng lại hình `q5_rabbit` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): white rabbit
image.alt.en: White fur and long ears
image.alt.vi: Lông trắng và đôi tai dài

### q3
id: 701d9e65-8218-407e-a031-650f168c085d
format: single_choice
version: 3
> `version` 1 → 2 (SK-162, 10/12, G5): đổi điều được hỏi, từ "dịp Tết mình thấy hoa nào" (hoa mai, chỉ Việt Nam) sang "dịp nào đón năm mới" (điều chung, đáp án vẫn Tết); lựa chọn đổi từ ba hoa sang ba dịp.
dok: 1
> dựa trên ô Tet
prompt.en: Which one is a new year festival?
prompt.vi: Dịp nào là lễ đón năm mới?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of people having a party.
hint.vi: Em nghĩ tới lúc mọi người cùng vui chơi nhé.
explanation_correct.en: Yes! Tet is a new year time.
explanation_correct.vi: Đúng rồi! Tết là dịp đón năm mới.
explanation_wrong.en: The answer is Tet. A new year starts.
explanation_wrong.vi: Đáp án là Tết. Lúc ấy năm mới bắt đầu.
> (đã bỏ, SK-162: ghi chú dưới đây nói câu hỏi hoa mai và hai lựa chọn hoa; nay ba lựa chọn là ba dịp: Tết (ảnh hoa mai của ô Tet), nghỉ hè (xô xẻng), khai giảng (cặp sách).) DOK 1: nhớ lại ô Tet (ảnh cành hoa mai, `fact` "Yellow apricot blossoms usually have five petals." gọi tên hoa; ví dụ hai không còn được đọc từ SK-070 lô 2). Hoa sen và hoa phượng là hai lựa chọn sai; không có hoa đào (hoa đào cũng đúng dịp Tết, và luật không đặt hoa đào cạnh hoa mai). Ba hoa khác hẳn màu và dáng (vàng nhỏ trên cành, hồng to trên mặt ao, đỏ trên cây to).
> `alt` hoa mai không có chữ "Tet". Giải thích khi đúng không nhắc miền Nam. Từ SK-070 lô 2 (26/11) bài không còn nhắc hai miền ở ô Tet (ví dụ bắt buộc không còn được đọc; quyết định ghi ở `_topic.md`, ô `explore_tet`); bé nghe tên hoa mai ở `fact` ô Tet.
> (đã bỏ, SK-162: câu hỏi hoa mai không còn) Nhiều gia đình mua cành mai hay chậu mai chưng Tết (nhất là ở miền Nam).

#### option q3_holiday
correct: false
feedback.en: School stops for the summer holiday.
feedback.vi: Nghỉ hè là lúc em được nghỉ học.
label.en: summer holiday
label.vi: nghỉ hè
image.brief: [ảnh] Xô nhựa và xẻng xúc cát trên bãi biển. Từ khoá tìm ảnh (EN): sand bucket spade
image.alt.en: A bucket and spade
image.alt.vi: Xô và xẻng xúc cát

#### option q3_tet
correct: true
label.en: Tet
label.vi: Tết
image.brief: Dùng lại hình `explore_tet`. Từ khoá tìm ảnh (EN): Ochna integerrima; yellow mai flower branch
image.alt.en: Yellow blossoms on a branch
image.alt.vi: Cành hoa vàng

#### option q3_rain
correct: false
feedback.en: Rain falls in the rainy season.
feedback.vi: Mưa rơi là mùa mưa.
label.en: rainy season
label.vi: mùa mưa
image.brief: Dùng lại hình `q4_rain` ở bài `thoi-tiet-va-cac-mua/mua-mua-va-mua-kho`. Từ khoá tìm ảnh (EN): heavy rain street
image.alt.en: Water pouring down on a street
image.alt.vi: Nước trút xuống đường phố

### q4
id: 0b038a28-3f83-4bbf-b72d-625b6e7fb2f9
format: single_choice
version: 2
dok: 2
> dựa trên ô Back to school (câu chính "when summer ends") và ô Summer holiday
prompt.en: School starts again. What came just before?
prompt.vi: Năm học mới bắt đầu. Ngay trước đó là dịp gì?
image.brief: Dùng lại hình `explore_school`. Từ khoá tìm ảnh (EN): school backpack
image.alt.en: A school bag
image.alt.vi: Chiếc cặp sách
hint.en: Think of your school year.
hint.vi: Em nghĩ về năm học của em nhé.
explanation_correct.en: Yes! Summer holiday ends, then school starts.
explanation_correct.vi: Đúng rồi! Hết nghỉ hè là tới khai giảng.
explanation_wrong.en: The answer is the summer holiday.
explanation_wrong.vi: Đáp án là nghỉ hè.
> E2 (content-editor 29/11 tối, nháp AI; PM chốt sau E1 điểm 8, tester E1e SK-071 mục 6): câu `order_sequence` cũ "Start at Tet. Put them in order." (Tết → nghỉ hè → khai giảng) lặp đúng ba ô đầu của bảng ráp `cycle` ngay trước, nên đổi sang `single_choice` cùng vai (Áp dụng, DOK 2), cùng ý hai (các dịp đến theo thứ tự trong năm). Bé đi **ngược** một bước trên vòng năm (khai giảng → dịp ngay trước), việc bảng ráp không làm. Hai lựa chọn: nghỉ hè (đúng), Tết (cũng đến trước khai giảng, nhưng không ngay trước). Hình câu hỏi là cặp sách (vật được nói tới, ảnh ô Học); app Explorer ẩn khi mọi lựa chọn có hình. Dãy bài này thành SC · TF · SC · SC · SC · TF, khác bài 4 (SC · TF · SC · SC · TF · TF) và bài 6 (SC · TF · TF · OS · SC · TF). Đổi cả câu; khoá `q4_holiday`, `q4_tet` giữ (thành lựa chọn), bỏ thẻ `q4_school` (ảnh thành hình câu hỏi).
> Khoa học, lịch (kiến thức phổ thông ở Việt Nam, content-editor E2 bỏ cờ): Tết Nguyên đán rơi vào cuối tháng Một hoặc tháng Hai dương lịch; nghỉ hè khoảng tháng Sáu tới tháng Tám; khai giảng đầu tháng Chín.

#### option q4_holiday
correct: true
label.en: summer holiday
label.vi: nghỉ hè
image.brief: Dùng lại hình `q3` ở bài `goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien`. Từ khoá tìm ảnh (EN): empty beach blue sea
image.alt.en: A beach by the sea
image.alt.vi: Bãi biển vắng

#### option q4_tet
correct: false
feedback.en: Tet comes long before school starts.
feedback.vi: Tết đến trước khai giảng lâu lắm.
label.en: Tet
label.vi: Tết
image.brief: Dùng lại hình `tray_banh_chung` ở bài `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he`. Từ khoá tìm ảnh (EN): banh chung
image.alt.en: Two square cakes wrapped in leaves
image.alt.vi: Hai chiếc bánh vuông gói lá

#### option q4_spring
correct: false
feedback.en: Peach flowers open long before that.
feedback.vi: Hoa đào nở trước đó khá lâu.
label.en: spring
label.vi: mùa xuân
image.brief: Dùng lại hình `q1_peach` ở bài `thoi-tiet-va-cac-mua/mua-mua-va-mua-kho`. Từ khoá tìm ảnh (EN): peach blossom
image.alt.en: Pink blossoms on a branch
image.alt.vi: Cành hoa màu hồng

### q5
id: da5a3170-7742-4467-836b-a92b09f5353a
format: single_choice
version: 2
> `version` 1 → 2 (SK-162, 10/12, G5): lựa chọn đổi, bỏ "Tết" (chỉ Việt Nam) thay bằng "mùa lạnh"; đáp án vẫn nghỉ hè. Bỏ "bloom".
dok: 2
> ôn bài mua-xuan-va-mua-he, ô Summer
prompt.en: Flame trees have red flowers. What time of year?
prompt.vi: Cây phượng có hoa đỏ. Đó là dịp nào trong năm?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of hot, sunny days.
hint.vi: Em nghĩ tới những ngày nắng nóng nhé.
explanation_correct.en: Yes! They come out in the summer holiday.
explanation_correct.vi: Đúng rồi! Hoa phượng nở đúng dịp nghỉ hè.
explanation_wrong.en: The answer is the summer holiday. It is hot then.
explanation_wrong.vi: Đáp án là nghỉ hè. Lúc ấy trời nóng.
> DOK 2: nối một dấu hiệu mùa (hoa phượng, câu chính ô Summer bài 2 "Flame trees have red flowers in hot summer.") với một mốc trong năm (ô Summer holiday), gợi ý "hot, sunny days" dẫn bé. SK-162: lựa chọn "Tết" (bánh chưng) đổi thành "mùa lạnh" (áo khoác ấm, ảnh ô mùa đông của Chơi).
> Lựa chọn là dịp: ảnh là dấu hiệu cụ thể, `label` gọi tên dịp. Không ảnh hoa phượng nào trong ba lựa chọn (chữ "Flame trees" đã ở `prompt`). Phản hồi nói về dấu hiệu trên ảnh bé chọn, không nói tên đáp án.

#### option q5_cold
correct: false
feedback.en: A warm coat is for cold days.
feedback.vi: Áo khoác ấm dùng cho ngày lạnh.
label.en: cold days
label.vi: ngày lạnh
image.brief: Dùng lại hình `explore_cold` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): winter coat hanger
image.alt.en: A warm coat on a hanger
image.alt.vi: Chiếc áo khoác ấm trên móc

#### option q5_holiday
correct: true
label.en: summer holiday
label.vi: nghỉ hè
image.brief: Dùng lại hình `q3` ở bài `goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien`. Từ khoá tìm ảnh (EN): empty beach blue sea
image.alt.en: A beach by the sea
image.alt.vi: Bãi biển vắng

#### option q5_school
correct: false
feedback.en: A school bag is for the school year.
feedback.vi: Cặp sách dùng cho năm học mới.
label.en: back to school
label.vi: khai giảng
image.brief: Dùng lại hình `explore_school`. Từ khoá tìm ảnh (EN): school backpack
image.alt.en: A school bag
image.alt.vi: Chiếc cặp sách

### q6
id: 7cab3f2c-aa93-4660-8791-3a33fde93191
format: true_false
version: 1
dok: 2
misconception: months_stop_after_december
> dựa trên ô Twelve months (hình vòng hạt khép kín) và ô Tet (câu chính "A new year starts.")
prompt.en: After December, the months stop.
prompt.vi: Hết tháng Mười Hai là hết tháng.
image.brief: Dùng lại hình `explore_months`. Từ khoá tìm ảnh (EN): wooden beads circle
image.alt.en: Twelve beads in a ring
image.alt.vi: Mười hai hạt tròn xếp thành vòng
answer: false
hint.en: Follow the beads all the way round.
hint.vi: Em lần theo các hạt đi hết một vòng nhé.
explanation_correct.en: After December, January comes again.
explanation_correct.vi: Hết tháng Mười Hai lại đến tháng Một.
explanation_wrong.en: This is false. A new year starts again.
explanation_wrong.vi: Câu này sai. Một năm mới lại bắt đầu.
feedback_true.en: The ring of beads goes round and round.
feedback_true.vi: Vòng hạt nối liền, đi hết vòng lại về chỗ cũ.
> Câu misconception (`months_stop_after_december`), bằng hình, DOK 2: bé còn nghĩ "hết tháng cuối là hết" sẽ chạm Đúng. Câu chỉ kiểm một việc: tháng có quay lại không. Không hỏi tên tháng.
> Hình là vòng mười hai hạt khép kín (đúng vật được nói tới), không đẩy về phía misconception. Gợi ý trỏ tới bằng chứng nhìn thấy (lần theo vòng), không hỏi câu có hay không. Phản hồi tả vòng hạt, không lặp gợi ý.
> `explanation_correct` là đúng câu `correction` ở `_topic.md`, đứng một mình cho thẻ "Ý sai → Ý đúng".
> [CẦN KIỂM] Nguồn quan niệm: trẻ dưới tám tuổi còn khó hiểu thời gian theo vòng (William Friedman), như `_topic.md`. SK-111 giữ cờ: dòng quan niệm, nguồn chỉ là tên tác giả, không câu trích; cần người chuyên môn.

## Từ vựng

### month
id: 65ef4eed-d927-48ac-ab15-d00c2ce1f123
tier: core
term.en: month
term.vi: tháng
example.en: Twelve months make one year.
example.vi: Mười hai tháng làm thành một năm.
image.brief: Dùng lại hình `explore_months`. Từ khoá tìm ảnh (EN): wooden beads circle
image.alt.en: Twelve beads in a ring
image.alt.vi: Mười hai hạt tròn xếp thành vòng

### year
id: aa514aef-da1e-454c-8ace-5371950c70e8
tier: core
term.en: year
term.vi: năm
example.en: When one year ends, a new one starts.
example.vi: Hết một năm, năm mới lại bắt đầu.
image.brief: Dùng lại hình `explore_seasons` ở bài `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he`.
image.alt.en: Four pictures from one year
image.alt.vi: Bốn hình trong một năm
> Câu ví dụ dạy ý quay vòng của ý chính hai (chuẩn bị câu q6) mà không cần tên tháng.
> Hình gốc là hình ghép (bảng `_topic.md` ghi "ghép, không tìm"), nên brief dùng lại không có dòng từ khoá.

### holiday
id: 5c0ce94f-0197-41a6-a0c3-78c17223780c
tier: extra
term.en: holiday
term.vi: kỳ nghỉ
example.en: Some families go to the beach on holiday.
example.vi: Kỳ nghỉ, có nhà đi chơi biển.
image.brief: Dùng lại hình `q3` ở bài `goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien`. Từ khoá tìm ảnh (EN): empty beach blue sea
image.alt.en: A beach by the sea
image.alt.vi: Bãi biển vắng
> "Some families" · "có nhà": không ngầm cho rằng nhà bé nào cũng đi biển.

### cold
id: 5b958d0d-9156-4e4b-96ff-861aa187f1d6
tier: extra
term.en: cold
term.vi: lạnh
example.en: A warm coat is for cold days.
example.vi: Áo khoác ấm dùng cho ngày lạnh.
image.brief: Dùng lại hình `explore_cold` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): winter coat hanger
image.alt.en: A warm coat on a hanger
image.alt.vi: Chiếc áo khoác ấm trên móc
> SK-162 (11/12): từ thứ tư thay `festival` (tối thiểu 4 từ). `cold` là chữ thường đã học ở bài 1, có hình áo khoác ở thẻ Chơi `arrange_winter` và `q5_cold`, không tính K14. Designer thêm khoá `vocab.cold` (`same_as` `explore_cold` bài 1) vào file chọn ảnh.

> Đã bỏ từ `festival` (SK-162, 10/12): K14 (thuật ngữ khái niệm thứ ba), ô Tet không còn câu nào dùng từ này; id `b6d5b2c3-0dc6-48ae-872f-ed787f689ffc` hết dùng.

## Thưởng

### banh_chung_card
id: bcd98297-1ccd-4c60-82f2-90d266039a40
set: weather
rarity: common
name.en: Banh chung
name.vi: Bánh chưng
tag.en: Made for Tet
tag.vi: Gói dịp Tết
fact.en: It is wrapped in green dong leaves.
fact.vi: Bánh chưng được gói bằng lá dong xanh.
image.brief: Dùng lại hình `tray_banh_chung` ở bài `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he`. Từ khoá tìm ảnh (EN): banh chung
image.alt.en: Two square cakes wrapped in leaves
image.alt.vi: Hai chiếc bánh vuông gói lá
> Thẻ chốt ở `_topic.md`. Bánh chưng chưa có thẻ trong bộ `set: weather`.
> [CẦN KIỂM] Bánh chưng gói bằng lá dong; giọng EN đọc "banh chung", "dong leaves".

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q1, q2, q3, q4, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Hình tự vẽ (một, PM đã duyệt 17/11):** `explore_months`, mười hai hạt tròn cùng cỡ, cùng màu xâu thành vòng khép kín, nhìn từ trên xuống, nền trơn, vẽ gần thực tế như chuỗi hạt gỗ. Không chữ số, không chữ, không mũi tên, không hạt nào nổi bật (không có hạt "đầu"), không nét viền. Dùng ở ô Twelve months, q2, q6, từ `month`. Hình nằm cạnh các ảnh chụp chỉ ở ô Học (một ô trong bốn) và không bao giờ là một lựa chọn trong cùng câu với ảnh chụp (q2, q6 là câu Đúng/Sai).
- **Ảnh mới (sáu):**
  - `explore_tet`: cành hoa mai vàng *Ochna integerrima*, chụp gần; không lẫn hoa đào, mai chiếu thuỷ; không câu đối, bao lì xì, chữ. Ảnh khó: kiểm loài ở trang gốc.
  - `explore_school`: cặp đeo lưng màu đen treo bên bàn trong lớp học, cạnh một chiếc đỏ; không nhãn hiệu, không hình nhân vật hoạt hình (ảnh thật 18/11).
  - `q1_bucket` (trước 29/11 là `tray_bucket`): xô và xẻng nhựa trên bãi cát, không người. Designer đổi khoá mục ảnh `tray.tray_bucket` thành `quiz.q1_bucket`.
  - (29/11, SK-080) `tray_swim_ring`, `tray_toothbrush`, `tray_rice_bowl` không còn dùng (khay bỏ).
- **Chơi `arrange_board` (SK-080, 29/11):** bốn thẻ ảnh chụp crop vuông 1:1 (khung `arrange_card`), vật ở giữa khung, cùng cỡ: bánh chưng (ô mốc), xô xẻng, cặp sách, áo khoác ấm (`explore_cold` bài 1). Không ảnh mới, không nền.
- **Ảnh dùng lại trong chủ đề này** (chờ bài gốc xong; key và `alt` theo bảng Hình dùng chung của `_topic.md`): bài 1 `explore_cold` (q1), `tray_raincoat` (w1); bài 2 `explore_spring` (w2), `explore_summer` (q3), `tray_banh_chung` (hai chiếc bánh chồng nhau; kệ Chơi, q1, q4, q5, thẻ), `explore_seasons` (từ `year`); bài 4 `tray_watering_can` (w1).
- **Ảnh dùng lại từ chủ đề khác:** *Gọi tên và nhóm động vật* bài một `w1` (hàng rào tre: hình câu w1, q1, q3, q4, q5), `w1_lotus` (q3); bài tám `q3` (bãi biển vắng: ô Summer holiday, q4, q5, từ `holiday`).
- **Khung cần kiểm:** q4 ba thẻ vuông cùng kiểu ảnh (bánh chưng, bãi biển, cặp sách); bãi biển là cảnh rộng, hai thẻ kia là đồ vật chụp gần, nên designer xem ba thẻ có cân không. q3 ba hoa phải khác hẳn màu và dáng.
- **Không có:** tờ lịch, chữ số, đồng hồ, cây đào cạnh cây mai, trẻ nhìn rõ mặt.
- **Màu:** Học: Twelve months `gi_dong`, Tet `vang_hoe`, Summer holiday `cham`, Back to school `nau_dat`. Chơi: bảng `arrange_board` không dùng màu nhóm.

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (month, year). Chơi (SK-080, 29/11) `arrange_board` (`arrange`), `layout: cycle`, bốn ô, `fixed: arrange_s1` (Tết), ba thẻ bé đặt, không nhãn mũi tên; Explorer `one_slot_at_a_time`; `thinking_tool: feedback_loop` ở frontmatter. Khởi động `single_choice` (w1, hai lựa chọn), `true_false` (w2 Sai). Quiz `single_choice` (q1, q3, q4, q5; ba lựa chọn), `true_false` (q2 Đúng, q6 Sai). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`months_stop_after_december`). Không có `labels` ở câu `true_false`.
- **Câu q4 (từ E2 29/11 tối):** `single_choice`, đáp án `q4_holiday`; hình câu hỏi `explore_school`. Thẻ `q4_school` bỏ.
- **Màn Chơi, ví dụ để kiểm (SK-080, từng ô một):** ô Tết hiện sẵn có ghim; ô Nghỉ hè sáng (ngay sau ô mốc theo chiều mũi tên); chạm Áo khoác → nảy về, đọc "When do we need a warm coat?"; chạm Xô và xẻng → vào ô, ô Khai giảng sáng; chạm Cặp sách → vào ô; chạm Áo khoác → vào ô cuối → đọc `done`, mũi tên sang Quiz.
- **Khởi động trỏ bài khác:** w1 → `thoi-tiet-va-cac-mua/mua-mua-va-mua-kho`, w2 → `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he` (hai bài này phải có id trước khi chạy `ids` bài 5).
- **Hình dùng lại bài 1 tới 4:** brief trỏ sang bài gốc chỉ hợp lệ khi bài gốc đặt đúng key ở bảng Hình dùng chung (`explore_cold`, `tray_raincoat`, `explore_spring`, `explore_summer`, `tray_banh_chung`, `explore_seasons`, `tray_watering_can`). Phiên chính đối chiếu sau khi bài 1 tới 4 xong.
- **Hình gốc ở bài này:** `explore_months` (hình vẽ, mục `own`, `method: "drawn"`), `explore_tet`, `explore_school`, `q1_bucket` (từ 29/11; trước là `tray_bucket`). `tray_swim_ring`, `tray_toothbrush`, `tray_rice_bowl` bỏ cùng khay (SK-080). Bài 6 không dùng lại hình gốc nào của bài này (w1 bài 6 dùng `tray_banh_chung` của bài 2 và bãi biển của chủ đề số một).
- **Từ EN có thể ngoài Starters/Movers:** month (Movers), holiday, Tet, banh chung, apricot, blossom, peach, flame tree, spade, swim ring, toothbrush, watering can, September và tên các tháng. Nghe thử giọng EN đọc "Tet", "banh chung", "yellow apricot", "dong leaves" và ba câu vè tên tháng; giọng VI đọc "tháng Tư", "tháng Mười Một", "tháng Mười Hai".
- **Grep chữ bé nghe (tự kiểm 17/11):** không có chữ nào trong danh sách cấm ở `_topic.md` Lỗi hay gặp số 17.
