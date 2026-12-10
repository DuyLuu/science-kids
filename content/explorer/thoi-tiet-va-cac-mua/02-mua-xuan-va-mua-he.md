---
id: c6866516-856e-4527-8da6-b140be5cd08a
topic: thoi-tiet-va-cac-mua
slug: mua-xuan-va-mua-he
order: 2
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Spring and summer
vi: Mùa xuân và mùa hè
> Giữ đúng tên ở `content/syllabus.json` (key `new-weather-and-seasons`, bài số hai).

## Mục tiêu
en: I can name signs of spring and summer.
vi: Em kể được dấu hiệu của mùa xuân và mùa hè.
> Trạng thái: **nháp do AI soạn, chưa duyệt.** Soi Explorer lô E2 (SK-162, content-editor V1, 10/12): bậc dựng lại (bỏ tên autumn, winter, bloom; đổi q1, q2, q5, bump). Không đổi thứ tự ô (giữ ảnh ghép bốn mùa ở ô đầu, câu chính không nêu tên mùa nào ngoài hai mùa của bài).
> Chủ đề mới, không bám Oak (`_topic.md` mục Nguồn). Ý gộp từ bốn lesson Year 1 cũ (thời tiết mùa xuân, mùa hè; dấu hiệu mùa xuân, mùa hè; độ dài ngày mùa hè): chỉ lấy ý, viết lại bằng dấu hiệu Việt Nam (hoa đào, Tết, lộc non, hoa phượng, con ve).
> SK-075 (27/11, nháp AI, G1–G5): bài thôi nói theo miền. Ý chung là "có nơi một năm có bốn mùa" (ý chính một, câu chính ô "Four seasons"); bài 4 dạy nơi có mùa mưa, mùa khô. Hoa đào, Tết chỉ còn bên trong ô "Spring" và câu q1, q5, đứng cạnh ví dụ nơi khác (`fact` ô "Four seasons" nói nước Úc, `fact` ô "Spring" nói ong ở vùng ôn đới, `fact` ô "Summer" nói hoa sen). Ý chính hai bỏ hoa đào, Tết. Không tên tháng, không âm lịch, không vì sao có mùa, không vì sao ngày dài.
> Sửa `flowers_only_in_spring` ở ô Học "Summer" (câu chính hoa phượng, ví dụ hoa sen), Chơi (SK-071, 29/11: giỏ "Summer" nhận hoa phượng, hoa sen; trước là nhóm Hoa có cả hoa đào, hoa phượng, hoa sen ở kệ) và câu q6 (gắn key).

## Ý chính
1.en: Some places have four seasons a year.
1.vi: Có nơi một năm có bốn mùa.
2.en: Spring gets warmer. Many trees have flowers.
2.vi: Mùa xuân trời ấm dần. Nhiều cây có hoa.
3.en: Summer is hot. Summer days are long.
3.vi: Mùa hè trời nóng. Ngày mùa hè dài.
> K1–K16 (SK-162, 10/12): bậc dựng lại. K1, K3: ô đầu "Four seasons" câu chính "A year has four seasons." (không nêu tên mùa, hình ghép bốn mùa cho bé thấy). K5: mạch kể bốn mùa của một năm → xuân → lộc non → hè. K8: ba ý một câu ≤ 8 từ; ý 1 → ô 1, ý 2 → ô Spring, ý 3 → ô Summer. K14 dự kiến 2 (spring, summer; season đã học ở `noi-song-tren-trai-dat/06`; autumn, winter, bloom đã bỏ). K16: 0 số (bốn, hai là chữ). Số ghi chú `>` bên dưới nhiều chỗ là lịch sử; chữ bé nghe là chữ ở `sentence`, `fact`, `prompt`.
> Từ khung chung (bốn mùa) tới dấu hiệu của từng mùa; ý chính ba mang ý độ dài ngày, chỉ là dấu hiệu ("trời tối muộn"), không dạy vì sao.
> SK-075 (27/11): ý chính một cũ "In the north, a year has four seasons." · "Ở miền Bắc, một năm có bốn mùa."; ý chính hai cũ "Spring gets warmer. Peach trees bloom at Tet." · "Mùa xuân trời ấm dần. Hoa đào nở dịp Tết." (G2, G5). "Some places" để chỗ cho bài 4 (có nơi có mùa mưa, mùa khô).
> Ghép ý chính (theo `validate --key-points` 28/11): ý một ghép ô "Four seasons" (chung `season`, `plac`), ý hai ghép ô "Spring" (chung `spr`, `tre`, `bloom`), ý ba ghép ô "Summer" (chung `summer`, `hot`). Trước SK-075 ý ba chỉ chung một từ với ô "Summer" nên rơi vào ô "New leaves"; câu chính ô "Summer" thêm "hot" để sửa.
> [CẦN KIỂM] Nhiều nơi trên Trái Đất có bốn mùa (vùng ôn đới; miền Bắc Việt Nam theo cách chia của sách giáo khoa); mùa xuân trời ấm dần và nhiều cây nở hoa; mùa hè ngày dài hơn mùa đông ở những nơi có bốn mùa.

## Khởi động

> Hai câu (nếp SK-045): w1 ôn bài ngay trước (bài 1, ô "Cloudy"); w2 ôn mốc dài *Sinh vật sống ở đâu?* bài năm (hoa sen sống ở ao), nối với lựa chọn hoa sen ở q1 và thẻ hoa sen ở giỏ "Summer" của Chơi (SK-071; trước là nhóm Hoa ở kệ).

### w1
id: be3bb5f9-4573-4606-a7af-0ba2328ba0db
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: thoi-tiet-va-cac-mua/thoi-tiet-hom-nay
> ôn bài thoi-tiet-hom-nay, ô Cloudy
prompt.en: Clouds can hide the Sun.
prompt.vi: Mây có thể che Mặt Trời.
image.brief: Dùng lại hình `explore_cloudy` ở bài `discoverer/thoi-tiet-va-thien-tai/nang-mua-gio-may`. Từ khoá tìm ảnh (EN): cloudy sky grey white clouds countryside
image.alt.en: White and grey clouds over the fields
image.alt.vi: Mây trắng và mây xám trên cánh đồng
answer: true
hint.en: Think of a grey, cloudy morning.
hint.vi: Em nghĩ tới một buổi sáng trời nhiều mây, xám xịt nhé.
explanation_correct.en: Yes! The Sun is still behind them.
explanation_correct.vi: Đúng rồi! Mặt Trời vẫn ở sau những đám mây.
explanation_wrong.en: This is true. Clouds can hide the Sun.
explanation_wrong.vi: Câu này đúng. Mây có thể che Mặt Trời.
feedback_false.en: Thick clouds make the day less bright.
feedback_false.vi: Mây dày làm trời bớt sáng.
> Ôn câu chính ô "Cloudy" và ý sửa `sun_gone_when_cloudy` của bài 1. Hình là mây trắng xen mây xám không thấy Mặt Trời (`q3_cloudy`), không phải ảnh tia nắng `explore_cloudy`, để ảnh không làm bằng chứng thay cho việc nhớ.

### w2
id: ae9b3078-bb2d-4e37-b713-0eba802444f6
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: sinh-vat-song-o-dau/noi-song-cua-cay
> ôn bài noi-song-cua-cay, ô In a pond
prompt.en: Where does a lotus grow?
prompt.vi: Hoa sen mọc ở đâu?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of big lotus leaves on water.
hint.vi: Em nghĩ tới lá sen to nổi trên mặt nước nhé.
explanation_correct.en: Yes! Its roots grow in the mud.
explanation_correct.vi: Đúng rồi! Rễ sen mọc trong bùn dưới ao.
explanation_wrong.en: The answer is the pond. A lotus needs water.
explanation_wrong.vi: Đáp án là cái ao. Cây sen cần nước.
> Câu mới, không chép #2 bài 5 q1 ("Which plant grows in a pond?"). Hai cảnh khác hẳn bằng mắt (mặt nước xanh, đồi cát vàng).
> [CẦN KIỂM] Thân, rễ sen nằm trong bùn đáy ao.

#### option w2_dunes
correct: false
feedback.en: Sand hills are hot and very dry.
feedback.vi: Đồi cát nóng và rất khô.
label.en: sand hills
label.vi: đồi cát
image.brief: Dùng lại hình `q4_dunes` ở bài `sinh-vat-song-o-dau/noi-song-cua-con-vat`. Từ khoá tìm ảnh (EN): sand dunes Mui Ne Vietnam
image.alt.en: Sand hills on a sunny day
image.alt.vi: Đồi cát dưới nắng

#### option w2_pond
correct: true
label.en: pond
label.vi: cái ao
image.brief: Dùng lại hình `q1` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): village pond duckweed bank
image.alt.en: A pond in a village
image.alt.vi: Cái ao ở làng quê

## Học

> Câu hỏi trục: What does each season look like? · Mỗi mùa trông thế nào?
> Trật tự ô (K5): khung bốn mùa → dấu hiệu mùa xuân (hoa, lộc non) → dấu hiệu mùa hè. SK-162: bốn ô giữ thứ tự cũ.
> Bốn ô: khung bốn mùa (có nơi một năm có bốn mùa; SK-075 thôi nói "miền Bắc"), rồi ba dấu hiệu nhìn thấy được (hoa đào, lộc non của mùa xuân; hoa phượng của mùa hè).
> Ô "Summer" mang ý sửa misconception: câu chính hoa phượng, ví dụ ba hoa sen (hai loài hoa nở mùa hè). Ví dụ ba ô "Summer" đổi gợi ý "short, heavy showers" · "có những cơn mưa rào" thành hoa sen (ví dụ không bắt buộc, người viết được tự soạn): hoa sen là thẻ của giỏ "Summer" ở Chơi (SK-071; trước là món nhóm Hoa ở kệ), lựa chọn ở q1 và `feedback_true` ở q6, nên cần dạy trước "sen nở mùa hè".
> Ô "New leaves" nói "many trees", không "all trees" (cây rụng lá, cây thường xanh để dành *Cây quanh em*).
> SK-070 lô 2 (26/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Ô "Summer" có ba ý trước chỉ ở ví dụ: tiếng ve (câu q2, DOK 1), hoa sen nở mùa hè (lựa chọn q1, `feedback_true` q6, câu w1 của *Cây quanh em* bài bảy) và "trời tối muộn" (ý chính ba). `fact` ô "Summer" mang ý hoa sen ("Lotus flowers open in summer, too.", chốt nguồn 26/11); ý tiếng ve không còn ở Học (chỉ một nguồn), nên câu q2 đổi 26/11 sang ý hoa sen nở mùa hè (tester lô 2 LC1, xem dòng `>` dưới q2). Ý "ngày hè dài" chỉ còn ở ý chính ba (Tổng kết) và câu chính ô "Short days" bài 3 ("Winter days are short."); không câu hỏi nào trong bài cần. Ý "trời ấm dần" (ý chính hai, ví dụ một ô "Spring") chỉ còn ở ý chính hai (Tổng kết); không câu hỏi nào cần. App không đọc câu ví dụ từ vựng (tester lô 2 Nên sửa 1), nên câu ví dụ từ `summer`, `spring` không là căn cứ. Bảng hệ quả ở SK-070 mục "Content-editor lô 2".

### explore
id: 29bb29aa-0819-4efe-ac3a-9c78d49ba505
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_seasons
label.en: Four seasons
label.vi: Bốn mùa
color: cham
sentence.en: A year has four seasons.
sentence.vi: Một năm có bốn mùa.
fact.en: Some places have only two seasons.
fact.vi: Có nơi một năm chỉ có hai mùa.
> K1, K3: câu đầu ô đầu nêu "bốn mùa" bằng chữ bé đếm được trên hình ghép (bốn hình nhỏ, mỗi hình một mùa); không nêu tên mùa, không tả. `fact` nối sang mùa mưa, mùa khô của bài 4.
> (đã bỏ, SK-162: câu chính cũ nêu bốn tên mùa, `fact` cũ nói nước Úc; ghi chú dưới đây là lịch sử, không còn trong chữ bé nghe) Khi nửa phía bắc Trái Đất là mùa hè (khoảng tháng Sáu tới tháng Tám) thì nửa phía nam, như nước Úc, là mùa đông. Nguồn (đã mở 26/11): Arizona State University, Ask A Biologist, "The Reason Earth Has Seasons", https://askabiologist.asu.edu/explore/switching-seasons ("Winter in the northern hemisphere starts in December, but in the southern hemisphere, it starts in June."); Tourism Australia, "Australia's seasons", https://www.australia.com/en/facts-and-planning/when-to-go/australias-seasons.html ("Australia's seasons are at opposite times to those in the Northern Hemisphere." · "Winter: June - August."). Trang hai là cơ quan du lịch chính phủ Úc, không phải cơ quan khoa học. Phụ: NASA Space Place, "What Causes the Seasons?" (đỡ một phần). SK-111 giữ cờ: dòng số liệu (tháng), một nguồn là cơ quan du lịch (SK-082 đã liệt kê là đỡ một phần).
> Ví dụ chung của thế giới (G5). Không dạy vì sao có mùa (`_topic.md`). Luật 7: hình ghép bốn mùa, không thấy nước Úc. Ví dụ ba "spring comes after winter" không chuyển: thứ tự mùa ở câu chính (xuân, hè, thu, đông) và câu chính ô "Again and again" bài 6.
> SK-075 (27/11): câu chính cũ "The north has spring, summer, autumn and winter." · "Miền Bắc có mùa xuân, mùa hè, mùa thu, mùa đông." (G5: mùa không chia theo miền). Bảy từ EN. `fact` giữ: "we" là nơi bé sống (nửa phía bắc Trái Đất), nước Úc là ví dụ nơi khác; câu vẫn đúng khi câu chính nói "some places". Ví dụ một (không còn được đọc) thêm Luân Đôn cạnh Hà Nội.
image.brief: [sơ đồ ghép ảnh] Lưới hai nhân hai, bốn ô vuông bằng nhau, khe mảnh màu giấy điệp giữa các ô, đọc trái → phải, trên → dưới ra xuân, hè, thu, đông: cành hoa đào `explore_spring` (trên trái), cây phượng `explore_summer` (trên phải), lá vàng trên cành `q4_yellow` ở bài `thoi-tiet-va-cac-mua/mua-thu-va-mua-dong` (dưới trái), áo phao `explore_cold` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay` (dưới phải); không có chữ, không có số, không có mũi tên, không có tuyết.
image.alt.en: Four pictures from one year
image.alt.vi: Bốn hình trong một năm
examples.1.en: like Hanoi or London
examples.1.vi: như Hà Nội hay Luân Đôn
examples.2.en: each season looks different
examples.2.vi: mỗi mùa một vẻ
examples.3.en: spring comes after winter
examples.3.vi: hết mùa đông là đến mùa xuân
> Hình gốc của cả chủ đề (từ `season`; bài 4 q6, bài 5 từ `year`, bài 6 dùng lại). Hình ghép: designer ghi mục `composed` đủ ghi công bốn phần.
> Ô lá vàng dùng ảnh lá vàng mới của chủ đề (gốc ở bài 3 `q4_yellow`, không tuyết), không dùng `q4_yellow` của *Sinh vật sống ở đâu?* (phiên chính 18/11).
> Thứ tự ô đổi 18/11 (ios-dev ý 3, tester g2): bé năm tới bảy tuổi đọc theo hàng, nên hai ô dưới là lá vàng rồi áo phao, khớp thứ tự câu chính "spring, summer, autumn and winter".

#### group explore_spring
label.en: Spring
label.vi: Mùa xuân
color: vang_hoe
sentence.en: Peach trees have flowers in spring, at Tet.
sentence.vi: Cây đào có hoa vào mùa xuân, dịp Tết.
fact.en: Bees visit the flowers in spring.
fact.vi: Mùa xuân, ong bay tới thăm những bông hoa.
> SK-162 (10/12): bỏ "bloom"; `fact` rút còn sáu từ để màn Học ≤ 15 từ (tám + sáu = mười bốn). Ví dụ nơi khác (ong) đứng cạnh ví dụ Việt Nam (G5); ghi chú nguồn dưới đây nói về ý ong mùa xuân, vẫn đúng.
> Đã kiểm SK-111 (University of Minnesota Bee Lab, Bumblebee Conservation Trust) Mùa xuân hoa nở rộ, ong bay ra kiếm mật và phấn hoa nhiều hơn sau mùa lạnh. Nguồn (đã mở 26/11): University of Minnesota Bee Lab, "Spring queens", https://nestquest.umn.edu/news/spring-queens ("In spring, bumble bee queens wake up from hibernation" · "The first thing a spring queen must do after emerging is find flowers and eat."); Bumblebee Conservation Trust, "Bumblebees among the trees", https://www.bumblebeeconservation.org/bumblebees-among-the-trees/ ("Apples, cherries, pears and plums provide beautiful blossoms beloved by bumblebees."). Nguồn nói ong nghệ ở vùng ôn đới; cây đào cùng chi với mận, anh đào.
> Không dùng chữ "days get warmer" của câu ví dụ từ `spring` (bài học lô 1 mục 5). Hợp ảnh cành hoa đào (không thấy ong, luật 7).
> SK-075 (27/11, G5): câu chính giữ hoa đào, Tết (ví dụ Việt Nam bên trong ô Học, câu q1, q5 cần). `fact` là ví dụ nơi khác (ong ở vùng ôn đới) đứng cạnh. Ý chính hai thôi nói hoa đào, Tết.
image.brief: [ảnh] Một cành hoa đào hồng đang nở, chụp gần, thấy rõ cánh hoa hồng và vài nụ, nền trời hoặc tường mờ; không có cành mai vàng, không có hoa giả, không có câu đối, bao lì xì hay đồ trang trí có chữ, không có người, không có chữ. Ưu tiên ảnh hoa đào chụp ở miền Bắc Việt Nam nếu có ảnh hợp lệ. Từ khoá tìm ảnh (EN): Prunus persica blossom; peach blossom branch; hoa dao Tet
image.alt.en: Pink blossoms on a branch
image.alt.vi: Cành hoa màu hồng
examples.1.en: days get warmer
examples.1.vi: trời ấm dần
examples.2.en: light drizzle falls
examples.2.vi: mưa phùn lất phất
examples.3.en: families wrap banh chung
examples.3.vi: nhà nhà gói bánh chưng
> Hình gốc của cả chủ đề (ảnh giỏ "Spring" ở Chơi từ SK-071, trước là món kệ; q1, từ `spring`, hình ghép `explore_seasons`; bài 3, 5, 6 dùng lại). `alt` không có "Tet", "spring", vì hình là đáp án q1 ("Which flower blooms at Tet?").
> Mưa phùn chỉ nói, không có ảnh. Ví dụ ba chuẩn bị cho thẻ bánh chưng ở giỏ "Spring" của Chơi (SK-071; trước là món kệ); từ SK-070 lô 2 không còn được đọc, bé dựa vào câu chính "at Tet".
> [CẦN KIỂM] Mưa phùn cuối đông, đầu xuân ở miền Bắc; hoa đào nở dịp Tết ở miền Bắc.

#### group explore_buds
label.en: New leaves
label.vi: Lộc non
color: gi_dong
sentence.en: Many trees grow new leaves in spring.
sentence.vi: Nhiều cây ra lộc non vào mùa xuân.
fact.en: Buds keep baby leaves safe and warm.
fact.vi: Chồi cây giữ cho lá non được an toàn và ấm.
> (đã bỏ, SK-162: chữ "winter" khỏi `fact`; ghi chú nguồn dưới đây vẫn nói ý lá non được chồi che chở.)
> Đã kiểm SK-111 (Brooklyn Botanic Garden, Arnold Arboretum) Ở nhiều cây, lá non nằm sẵn trong chồi từ mùa thu, có vảy chồi bọc ngoài che qua mùa đông, sang xuân mới bung ra. Nguồn (đã mở 26/11): Brooklyn Botanic Garden, "How Do Buds Survive Winter?", https://www.bbg.org/article/how_do_buds_survive_winter ("Next year's leaves and spring-blooming flowers have already formed and are hidden inside the buds" · "Many are protected by tough, weatherproof bud scales"); Arnold Arboretum (Harvard), "Spring is the new fall", https://arboretum.harvard.edu/stories/spring-is-the-new-fall ("Newly formed miniature leaves, waiting for spring, are thus provided with a sheltered space"). Nguồn nói cây vùng ôn đới.
> Không nói cây rụng lá (để dành *Cây quanh em*). `alt` ảnh không có chữ "new" của câu q3; `fact` không dùng "new" (dùng "baby leaves").
image.brief: [ảnh] Những chiếc lá non nhỏ màu xanh nhạt vừa nhú trên một cành cây, chụp gần, nền mờ; thấy rõ lá còn nhỏ, mềm, sáng màu; không có hoa, không có lá vàng hay lá khô, không có người, không có chữ. Từ khoá tìm ảnh (EN): leaf buds spring; new leaves twig; young leaves branch
image.alt.en: Tiny light-green leaves on a twig
image.alt.vi: Những chiếc lá nhỏ màu xanh nhạt trên cành
examples.1.en: small, soft and light green
examples.1.vi: nhỏ, mềm và xanh non
examples.2.en: the tree is growing
examples.2.vi: cây đang lớn
examples.3.en: birds sing in the branches
examples.3.vi: chim hót trên cành
> Hình gốc của cả chủ đề (q3, q5; bài 3, 6 dùng lại). `alt` không có chữ "new" của câu q3.
> [CẦN KIỂM] Nhiều cây ở miền Bắc ra lộc non vào mùa xuân.

#### group explore_summer
label.en: Summer
label.vi: Mùa hè
color: nau_dat
sentence.en: Flame trees have red flowers in hot summer.
sentence.vi: Cây phượng có hoa đỏ vào mùa hè nóng nực.
fact.en: Summer days are long.
fact.vi: Ngày mùa hè dài.
> SK-162 (10/12, G5): `fact` đổi từ hoa sen (cùng là ví dụ châu Á) sang điều chung "ngày hè dài" (ý chính ba); bỏ "bloom". Câu q2 đổi theo (bump). Ghi chú nguồn hoa sen dưới đây nay chỉ liên quan thẻ Chơi, lựa chọn q1 và `feedback`, không còn là chữ ô Học.
> Đã kiểm SK-111 (NC State Extension, RHS) Hoa sen nở vào mùa hè. Nguồn (đã mở 26/11): NC State Extension, "Nelumbo nucifera", https://plants.ces.ncsu.edu/plants/nelumbo-nucifera/ ("Flowers bloom in the summer (around June and July)"); Royal Horticultural Society, "Nelumbo nucifera", https://www.rhs.org.uk/plants/11438/nelumbo-nucifera/details ("solitary, pink or white, water lily-like flowers … borne on long stalks well above water level in summer"). Hai trang nói sen trồng ở Mỹ, Anh; mùa sen ở miền Bắc Việt Nam (khoảng tháng Năm tới tháng Tám) ghi ở `_topic.md` mục Đúng khoa học.
> Đổi 26/11 (chốt nguồn): bản trước "Cicadas sing loudly as lotus flowers open." · "Tiếng ve kêu râm ran khi hoa sen nở." chỉ đỡ một phần (mỗi nửa câu có một nguồn; ý ve chỉ có trang Missouri). `fact` mang ý ví dụ ba (hoa sen nở mùa hè: lựa chọn q1, phản hồi q6, câu w1 *Cây quanh em* bài bảy), ngoại lệ một luật 4; không có chi tiết bất ngờ (lệch Quyết định 21). Mất ý ve (ví dụ hai): câu q2 cũ "Cicadas sing loudly in summer." đổi 26/11 sang ý hoa sen (tester lô 2 LC1), nên `fact` này nay là bằng chứng của q2 (DOK 1). Không trùng câu ví dụ từ `cicada` ("A cicada sings on a tree."), `flower`. Hoa sen là phản ví dụ thứ hai của `flowers_only_in_spring`; câu q6 vẫn có câu chính hoa phượng làm bằng chứng chính, như trước. Luật 7: ảnh cây phượng, không thấy ve, sen.
> SK-075 (27/11): câu chính cũ "Flame trees bloom red in summer." · "Hoa phượng nở đỏ vào mùa hè." Thêm "hot" · "nóng nực" để ý chính ba ghép đúng ô này (luật ảnh 4). Tám từ EN; chữ EN trên trang với `fact` là mười bốn từ. Cây phượng mọc ở nhiều nước nhiệt đới, không chỉ Việt Nam; hoa sen ở `fact` là ví dụ thứ hai.
image.brief: [ảnh] Cây phượng đang nở hoa đỏ rực, thấy tán cây rộng và nhiều chùm hoa đỏ, trời trắng mây phía sau; ảnh ngang có khoảng trống (dùng cả khung vuông ở Học, kệ Chơi, thẻ thưởng và khung 4:3 của câu q6); không có người nhìn rõ mặt, không có biển hiệu, không có chữ. Không có ảnh hợp lệ chụp ở Việt Nam thấy rõ tán; `alt` không nêu tên nơi. Từ khoá tìm ảnh (EN): Delonix regia; flame tree flowers; royal poinciana tree
image.alt.en: Red flowers on a big tree
image.alt.vi: Hoa đỏ trên cây to
examples.1.en: it gets dark late
examples.1.vi: trời tối muộn
examples.2.en: cicadas sing loudly
examples.2.vi: ve kêu râm ran
examples.3.en: lotus flowers bloom in ponds
examples.3.vi: hoa sen nở trong ao
> Hình gốc của cả chủ đề (kệ Chơi, q1, q5, q6, từ `summer`, thẻ, hình ghép `explore_seasons`; bài 3, 5, 6 dùng lại). `alt` không có chữ "summer".
> Ví dụ một là ví dụ bắt buộc (ý độ dài ngày, ý chính ba). Ví dụ hai là chữ cần dạy trước cho q2. Ví dụ ba thay gợi ý mưa rào (xem ghi chú đầu mục Học). Từ SK-070 lô 2: ví dụ ba ở `fact`; ví dụ một, hai không còn được đọc (xử lý ở dòng `>` đầu mục Học và dưới `fact`).
> [CẦN KIỂM] Hoa phượng nở mùa hè ở cả hai miền; ve kêu mùa hè; hoa sen nở mùa hè.

### new_words
id: e8b96122-46cf-44dd-bbb9-43e45e752274
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: season, spring, summer

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): hai giỏ là hai mùa của bài: "Spring" · "Mùa xuân" (hoa đào, bánh chưng), "Summer" · "Mùa hè" (hoa phượng, hoa sen, con ve). Năm thẻ. *(29/11 chiều: thẻ hoa đào trở lại, ảnh giỏ xuân đổi sang ảnh mới cây ra lộc non; xem dòng `>` ở giỏ.)* Thẻ sai không vào giỏ; xếp hết năm thẻ là xong.
> **Lệch luật "mỗi nhóm `required` một giỏ"** (PM chốt qua đêm, Duy xem lại): ba nhóm cũ "Flowers", "Animal", "Tet food" chỉ chia kệ theo loại vật, không phải ý của bài; giỏ "Tet food" chỉ có bánh chưng, giỏ "Animal" chỉ có con ve, nên tên giỏ gọi đúng tên thẻ (trái quy ước tên giỏ số sáu) và không có ảnh giỏ khác loài. Mục tiêu là dấu hiệu của mùa xuân và mùa hè, và misconception `flowers_only_in_spring`: chia giỏ theo mùa thì hoa phượng, hoa sen phải vào giỏ mùa hè, đúng chỗ sửa. Bỏ nhóm `limit` "For cold days" (áo khoác, khăn len): không phải ý bài này; câu q4 (hai lựa chọn sai khăn len, áo khoác) và q5 (lựa chọn mùa đông) đã hỏi.
> *(29/11 chiều: đã làm theo "phương án khác" ở cuối đoạn này, nay hai và ba; đoạn giữ làm lịch sử.)* **Lệch "chia đều" (một và ba):** ảnh giỏ "Spring" là ảnh ô Học "Spring" (cành hoa đào), nên thẻ hoa đào bỏ (luật ảnh giỏ khác thẻ). Giỏ xuân còn một thẻ, vì hai dấu hiệu xuân khác đều không thêm được: ảnh lộc non đã ba chỗ (ô Học, q3, q5), và hoa mai không đứng cạnh hoa đào (`_topic.md` mục Phần Chơi). Phương án khác nếu Duy muốn hai và ba: thêm một ảnh mới làm ảnh giỏ "Spring" (cây ra lộc xanh non, chụp cả tán, khác ảnh lộc non chụp gần), giữ thẻ hoa đào.
> Ảnh giỏ "Summer" không lấy ô Học: ảnh cây phượng đã bảy chỗ trong bài và là thẻ. Dùng ảnh bãi biển vắng (ô Học "Summer holiday" bài 5, gốc ở *Gọi tên và nhóm động vật* bài tám), ảnh cảnh, không có hoa hay con vật giống thẻ.
> Thứ tự giỏ: "Spring" mở trước (thứ tự mùa trong năm; từ 29/11 chiều ảnh giỏ là cây ra lộc non, vẫn dễ thấy), "Summer" là giỏ cuối. Bé còn nghĩ "hoa chỉ nở mùa xuân" sẽ chạm hoa phượng hay hoa sen lúc giỏ xuân mở: thẻ về kệ và bé nghe `feedback` ("These red flowers bloom on hot days."). Giỏ hè cuối cùng nhận ba thẻ còn lại, cả hai loài hoa: chỗ sửa misconception bằng tay.

### tray
id: 9bf02cf2-ef53-47b8-8117-37b9312ee7fa
type: sort_into_groups
version: 1
prompt.en: Put each picture in its basket.
prompt.vi: Em xếp mỗi hình vào đúng giỏ nhé.
messages.start.en: When do we see each one?
messages.start.vi: Mình thấy mỗi thứ này vào mùa nào nhỉ?
messages.done.en: Great! Both spring and summer have flowers.
messages.done.vi: Tuyệt! Mùa xuân và mùa hè đều có hoa nở.
> `prompt` sáu từ, `start` sáu từ, `done` bảy từ (ý sửa `flowers_only_in_spring`, đúng với cả bộ thẻ). Lời `balanced`, `has_limited` của khay SK-072 bỏ. Sinh lại clip `prompt`, `start`, `done` EN và VI.

#### group tray_spring
label.en: Spring
label.vi: Mùa xuân
color: vang_hoe
image.brief: [ảnh] Cả tán một cây lớn đang ra lộc non xanh nhạt kín cành (ví dụ cây sồi đầu xuân; ảnh đã chọn 29/11 tối là một cây sồi), chụp từ xa vừa thấy cả tán, trời sáng; **không có hoa**, không có quả; không người, không nhà gần, không chữ. Phải khác rõ ảnh lộc non chụp gần trên cành nhỏ của bài này: ảnh này là cả cái cây, nhìn xa. Khung vuông giỏ. Ảnh thật miễn phí cho phép thương mại (CC0, PD, CC BY), không AI. Từ khoá tìm ảnh (EN): oak tree new spring leaves whole canopy; tree new spring leaves
image.alt.en: A tree full of new green leaves
image.alt.vi: Cây ra đầy lộc non xanh
> Sửa 29/11 chiều (tester SK-071 "Lô nội dung 2" mục e: giỏ "Spring" một thẻ, giỏ đầu chỉ một thao tác rồi đóng). Làm theo phương án đã ghi ở dòng `>` đầu mục Chơi: ảnh giỏ đổi sang **ảnh mới** cây ra lộc non cả tán (brief trên), để **thẻ hoa đào trở lại** (ảnh ô Học `explore_spring`, không còn là ảnh giỏ). Giỏ xuân hai thẻ (hoa đào, bánh chưng), giỏ hè ba thẻ. Không lấy ảnh có sẵn: cây anh đào nở hoa (Discoverer *Hệ Mặt Trời* bài 2) cũng là hoa hồng, giống thẻ hoa đào; ảnh lộc non của bài đã ba chỗ và là đáp án câu q3, q5. **Tạm thời**, tới khi có ảnh mới, mục chọn ảnh `tray.tray_spring` chép mục cây anh đào của *Hệ Mặt Trời* bài 2 (khác nhóm tuổi, chép mục) để thẻ hoa đào không trùng ảnh giỏ; designer thay khi chọn được ảnh.
> E2 (29/11 tối, đề xuất designer SK-071 "designer 29/11 tối · ảnh Explorer" mục 2): designer đã thay mục tạm bằng ảnh thật (cả tán cây sồi ra lá non xanh nhạt, không hoa; Flickr IngaMun qua Openverse, CC BY 2.0). Brief sửa theo ảnh thật: ví dụ cây là cây sồi, bỏ bàng, xoan, sấu và "mờ sương"; bỏ câu "ảnh đó là câu q3, q5" (câu q3 đổi ở E2, ảnh lộc non không còn ở q3). `alt` "A tree full of new green leaves" · "Cây ra đầy lộc non xanh" vẫn đúng, không đổi.

#### group tray_summer
label.en: Summer
label.vi: Mùa hè
color: nau_dat
image.brief: Dùng lại hình `q3` ở bài `goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien`. Từ khoá tìm ảnh (EN): empty beach blue sea
image.alt.en: A beach by the sea
image.alt.vi: Bãi biển vắng
> Hai nhãn giỏ trùng chữ nhãn ô Học "Spring", "Summer", cùng màu ô Học. `alt` ảnh giỏ hè chép đúng bài 5 (ô "Summer holiday").

#### item tray_peach
label.en: Peach blossom
label.vi: Hoa đào
group: tray_spring
image.brief: Dùng lại hình `explore_spring`. Từ khoá tìm ảnh (EN): Prunus persica blossom
image.alt.en: Pink blossoms on a branch
image.alt.vi: Cành hoa màu hồng
feedback.en: When do these pink flowers come out?
feedback.vi: Hoa hồng này nở vào dịp nào nhỉ?
> Thẻ trở lại 29/11 chiều (xem dòng `>` ở giỏ "Spring"). Ảnh ô Học "Spring"; số chỗ không tăng so với lượt trước (ảnh này trước là ảnh giỏ). `feedback` sáu từ EN, không chữ của tên giỏ ("spring", "summer", "mùa"). Bé còn `flowers_only_in_spring` sẽ thấy hoa đào vào giỏ xuân, rồi hoa phượng, hoa sen phải vào giỏ hè: chỗ sửa vẫn nằm ở giỏ hè. [CẦN KIỂM] Tên thẻ "Peach blossom" · "Hoa đào" khớp câu chính ô "Spring" ("Peach trees bloom in spring, at Tet.").

#### item tray_banh_chung
label.en: Banh chung
label.vi: Bánh chưng
group: tray_spring
image.brief: [ảnh] Hai chiếc bánh chưng vuông gói lá dong xanh, buộc lạt tre, chồng lên nhau, chụp chếch, thấy cả hai chiếc bánh; không bao bì, không giấy bóng kính, không nhãn hiệu, không câu đối, không có chữ, không có người. Từ khoá tìm ảnh (EN): banh chung; Vietnamese square rice cake; banh chung leaves
image.alt.en: Two square cakes wrapped in leaves
image.alt.vi: Hai chiếc bánh vuông gói lá
feedback.en: When do families wrap these cakes?
feedback.vi: Nhà nhà gói bánh này vào dịp nào nhỉ?
> Hình gốc của cả chủ đề (bài 5 dùng lại ở kệ Chơi, q1, q4, q5, thẻ; bài 6 dùng ở w1). Giữ là thẻ (bài 5, 6 trỏ tới).
> Bánh chưng gắn với Tết, Tết là mùa xuân theo câu chính ô "Spring" ("Peach trees bloom in spring, at Tet."). [CẦN KIỂM] như câu q5 (`_topic.md` Còn mở số hai: Tết ở miền Bắc thường còn rét).

#### item tray_flame
label.en: Flame tree flowers
label.vi: Hoa phượng
group: tray_summer
image.brief: Dùng lại hình `explore_summer`. Từ khoá tìm ảnh (EN): Delonix regia
image.alt.en: Red flowers on a big tree
image.alt.vi: Hoa đỏ trên cây to
feedback.en: These red flowers come out on hot days.
feedback.vi: Hoa đỏ này nở vào những ngày nóng nực.

#### item tray_sun
label.en: Hot sun
label.vi: Nắng nóng
group: tray_summer
image.brief: Dùng lại hình `explore_sunny` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): sun bright blue sky
image.alt.en: The bright sun in the sky
image.alt.vi: Mặt Trời chói sáng trên trời
feedback.en: Think of the hottest days.
feedback.vi: Em nghĩ tới những ngày nóng nhất nhé.
> SK-162 vòng 2 (11/12, L19): thẻ hoa sen thay bằng thẻ nắng nóng (căn cứ: câu chính ô Summer "hot summer"; bài 1 đã học nắng và nóng). Khoá `tray_lotus` bỏ ở bài này (không chỗ nào trỏ: grep `content/`, các `tray_lotus` khác là của bài khác).

#### item tray_tshirt
label.en: T-shirt
label.vi: Áo cộc tay
group: tray_summer
image.brief: Dùng lại hình `tray_tshirt` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): plain t-shirt
image.alt.en: A short-sleeved T-shirt
image.alt.vi: Chiếc áo cộc tay
feedback.en: Think of clothes for hot days.
feedback.vi: Em nghĩ tới quần áo cho ngày nóng nhé.
> SK-162 vòng 2 (11/12, L19): thẻ con ve thay bằng áo cộc tay (căn cứ: ô Summer "hot summer" và bài 1, giỏ "Sunny" có áo cộc tay). Ảnh gốc con ve chuyển thành khối Từ vựng `cicada` (brief `[ảnh]` bên dưới); các dòng cũ về thẻ con ve ngay dưới là lịch sử. Chữ cũ: image.brief: [ảnh] Một con ve sầu trưởng thành bám trên thân cây, chụp gần, nhìn ngang hoặc từ trên xuống, thấy rõ đôi cánh trong và thân; không phải xác lột ve, không có tay người cầm, không có người, không có chữ. Từ khoá tìm ảnh (EN): cicada tree bark; cicada on trunk
> (đã bỏ, SK-162: các dòng cũ về thẻ con ve, hoa sen: `feedback`, `[CẦN KIỂM]` ve kêu mùa hè.)

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format: `single_choice` (q1, q3, q4, q5; ba lựa chọn), `true_false` (q2 Đúng, q6 Sai). Không `order_sequence` (bài 1, 2 theo Khung chung).
> Hình câu `single_choice` là hàng rào tre trung tính (app Explorer ẩn hình câu hỏi khi mọi lựa chọn có hình). Câu nào cũng tự đủ nghĩa khi chỉ nghe.
> Không hoa đào cạnh hoa mai trong câu nào. Không câu nào hỏi tên tháng.

### q1
id: b707a717-dc96-4fa0-b7bf-a670d8231d5e
format: single_choice
version: 2
> `version` 1 → 2 (SK-162, 10/12): đổi điều được hỏi, từ "hoa nào nở dịp Tết" (chỉ Tết, G5) sang "hoa nào bé thấy vào mùa xuân" (điều chung); đáp án vẫn hoa đào.
dok: 1
> dựa trên ô Spring
prompt.en: Which flower do we see in spring?
prompt.vi: Mùa xuân, mình thấy hoa nào?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Spring is warm, but not hot.
hint.vi: Mùa xuân ấm, nhưng chưa nóng nhé.
explanation_correct.en: Yes! Peach trees have flowers in spring.
explanation_correct.vi: Đúng rồi! Cây đào có hoa vào mùa xuân.
explanation_wrong.en: The answer is peach blossom. Spring has it.
explanation_wrong.vi: Đáp án là hoa đào. Mùa xuân có hoa đào.
> Nhớ lại câu chính ô "Spring". Gợi ý thêm một manh mối ngoài chữ "Tet" của câu hỏi (mùa xuân vừa tới; hai hoa sai đều là hoa mùa hè), không nói "trời ấm" vì Tết ở miền Bắc thường còn rét (sửa 17/11 theo rà chữ g1). Ba loài hoa khác hẳn nhau bằng mắt (cành hoa hồng, cây hoa đỏ, bông sen trên ao); hai lựa chọn sai là hoa mùa hè.

#### option q1_flame
correct: false
feedback.en: Flame trees have flowers in hot summer.
feedback.vi: Hoa phượng nở vào mùa hè nóng nực.
label.en: flame tree flowers
label.vi: hoa phượng
image.brief: Dùng lại hình `explore_summer`. Từ khoá tìm ảnh (EN): Delonix regia
image.alt.en: Red flowers on a big tree
image.alt.vi: Hoa đỏ trên cây to

#### option q1_peach
correct: true
label.en: peach blossom
label.vi: hoa đào
image.brief: Dùng lại hình `explore_spring`. Từ khoá tìm ảnh (EN): Prunus persica blossom
image.alt.en: Pink blossoms on a branch
image.alt.vi: Cành hoa màu hồng

#### option q1_lotus
correct: false
feedback.en: Lotus flowers open in summer ponds.
feedback.vi: Hoa sen nở trong ao vào mùa hè.
label.en: lotus
label.vi: hoa sen
image.brief: Dùng lại hình `w1_lotus` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): pink lotus flower pond
image.alt.en: A lotus flower on a pond
image.alt.vi: Bông hoa sen trên mặt ao

### q2
id: c0198258-0f59-4b38-93e4-786779e68d7f
format: true_false
version: 2
> `version` 1 → 2 (SK-162, 10/12): `fact` ô Summer đổi từ hoa sen sang "ngày mùa hè dài" (G5), nên câu hỏi đổi từ "hoa sen nở mùa hè" sang "ngày mùa hè dài"; đáp án vẫn Đúng. Ảnh đổi sang bãi biển mùa hè (ảnh giỏ "Summer", không phải ảnh làm bằng chứng).
dok: 1
> dựa trên ô Summer
prompt.en: Summer days are long.
prompt.vi: Ngày mùa hè dài.
image.brief: Dùng lại hình `tray_summer` (bãi biển vắng của giỏ "Summer"). Từ khoá tìm ảnh (EN): empty beach blue sea
image.alt.en: A beach by the sea
image.alt.vi: Bãi biển vắng
answer: true
hint.en: Think of when it gets dark.
hint.vi: Em nghĩ xem trời tối vào lúc nào nhé.
explanation_correct.en: Yes! It gets dark late in summer.
explanation_correct.vi: Đúng rồi! Mùa hè, trời tối muộn.
explanation_wrong.en: This is true. Summer days are long.
explanation_wrong.vi: Câu này đúng. Ngày mùa hè dài.
feedback_false.en: In summer, it gets dark late.
feedback_false.vi: Mùa hè, trời tối muộn.
> Đổi 26/11 (tester lô 2 LC1): câu cũ "Cicadas sing loudly in summer." · "Mùa hè, ve kêu râm ran." (hình con ve) không còn bằng chứng ở Học: ý ve chỉ ở ví dụ hai ô "Summer" (không còn được đọc), `fact` ô đó đổi sang hoa sen khi chốt nguồn (ý ve chỉ có một nguồn mở được), từ `cicada` không ở `term_keys`, kệ Chơi không nói ve kêu. Câu mới hỏi ý bé nghe ở `fact` ô "Summer" ("Lotus flowers open in summer, too."), giữ dạng `true_false`, đáp án Đúng, DOK 1, id cũ.
> Hình câu hỏi là ao làng (nơi được nói tới), không có hoa sen, nên không làm bằng chứng. Ảnh này đã dùng ở lựa chọn câu w2 (Khởi động, không tính lượt Quiz), nay hai chỗ. Không dùng ảnh hoa sen `tray_lotus`, vì ảnh đó đã là lựa chọn của câu q1 (một ảnh một lần trong lượt Quiz). Ảnh con ve `tray_cicada` nay chỉ còn ở Chơi (thẻ giỏ "Summer" từ SK-071) và từ `cicada`.
> Gợi ý trỏ tới bằng chứng quen (bông hoa to màu hồng ngày nóng), không gọi tên hoa sen. Khác câu w1 *Cây quanh em* bài bảy ("Lotus flowers bloom in summer.", gợi ý "Think of hot days by the pond."): chữ khác, cùng ý vì câu đó ôn bài này.
> [CẦN KIỂM] Hoa sen nở vào mùa hè (nguồn ở dòng `[CẦN KIỂM]` dưới `fact` ô "Summer": NC State Extension, Royal Horticultural Society).

### q3
id: 89ab1824-a524-408b-bb2b-dddcdf99e739
format: single_choice
version: 1
dok: 1
> version giữ 1 (SK-162, 11/12): chỉ đổi lời (nhãn `q3_autumn` "autumn leaf" → "yellow leaf", giải thích đúng); cùng điều hỏi, cùng đáp án, cùng ba hình.
> dựa trên ô Four seasons
prompt.en: Which picture shows four seasons?
prompt.vi: Hình nào có đủ bốn mùa?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Count the small pictures inside.
hint.vi: Em đếm số hình nhỏ bên trong nhé.
explanation_correct.en: Yes! It shows four seasons in one year.
explanation_correct.vi: Đúng rồi! Hình này có bốn mùa trong một năm.
explanation_wrong.en: The answer is the picture with four seasons.
explanation_wrong.vi: Đáp án là hình có đủ bốn mùa.
> E2 (content-editor 29/11 tối, nháp AI; SK-082 danh sách E2 #5 bài 2 · q3): câu cũ "Which picture shows new leaves?" (lộc non; ý hai, đã hỏi năm lần) đổi sang ý một (có nơi một năm có bốn mùa), ý trước chỉ được hỏi ở bài 3. Giữ ô q3, `single_choice`, DOK 1 (nhớ lại ô "Four seasons"), hai lựa chọn: hình ghép bốn mùa của ô Học (đáp án) và ảnh một chiếc lá vàng (một mùa). Gợi ý bảo đếm, không nói số. Đổi cả câu; khoá mới `q3_seasons`, `q3_autumn`; bỏ `q3_yellow`, `q3_dry`, `q3_buds` (dùng lại ảnh; `alt` riêng của `q3_buds` ở bảng `alt` riêng của `_topic.md` hết chỗ dùng).

#### option q3_seasons
correct: true
label.en: four seasons
label.vi: bốn mùa
image.brief: Dùng lại hình `explore_seasons`. Từ khoá tìm ảnh (EN): four seasons collage
image.alt.en: Four pictures from one year
image.alt.vi: Bốn hình trong một năm

#### option q3_autumn
correct: false
feedback.en: This picture shows only one leaf.
feedback.vi: Hình này chỉ có một chiếc lá.
label.en: yellow leaf
label.vi: lá vàng
image.brief: Dùng lại hình `q4_yellow` ở bài `thoi-tiet-va-cac-mua/mua-thu-va-mua-dong`. Từ khoá tìm ảnh (EN): autumn leaf on branch
image.alt.en: A yellow leaf on a branch
image.alt.vi: Chiếc lá vàng trên cành
> Không dùng ảnh hoa phượng (`explore_summer`): ảnh đó đã bốn chỗ trong bài và hiện ở câu q6. Ảnh lá vàng trước là lựa chọn sai của câu cũ (một chỗ trong bài).

### q4
id: 7f80fc17-7e24-4929-ad51-b294e19f1047
format: single_choice
version: 1
dok: 2
> dựa trên ô Summer (câu chính "hot summer") và ôn bài thoi-tiet-hom-nay, ô Cold (áo khoác, khăn len)
prompt.en: What do you need on summer days?
prompt.vi: Ngày hè, em cần gì?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of hot summer sunshine.
hint.vi: Em nghĩ tới nắng hè gay gắt nhé.
explanation_correct.en: Yes! A hat gives you shade.
explanation_correct.vi: Đúng rồi! Nón lá che nắng cho em.
explanation_wrong.en: The answer is the conical hat. It gives shade.
explanation_wrong.vi: Đáp án là nón lá. Nón lá che nắng.
> DOK 2: áp ý chính ba ("Summer is hot.") và ý "đội nón khi nắng" (hiểu biết đời thường; bài 1: món nón lá ở nhóm Trời nắng của kệ Chơi, giải thích khi đúng câu q2; từ SK-070 lô 2 ví dụ hai ô "Sunny" không còn được đọc, và app không đọc câu ví dụ từ vựng) vào việc chọn đồ. Hai lựa chọn sai là đồ ngày lạnh bé đã gặp ở bài 1 (từ SK-071 không còn ở Chơi bài này: nhóm bẫy đã bỏ). SK-071: "nhóm Trời nắng của kệ Chơi" bài 1 nay là giỏ "Sunny".

#### option q4_scarf
correct: false
feedback.en: A scarf keeps you warm in the cold.
feedback.vi: Khăn len giữ ấm cho em khi trời lạnh.
label.en: scarf
label.vi: khăn len
image.brief: Dùng lại hình `tray_scarf` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): knitted wool scarf
image.alt.en: A knitted scarf
image.alt.vi: Chiếc khăn len

#### option q4_coat
correct: false
feedback.en: A warm coat is for cold days.
feedback.vi: Áo khoác ấm dùng cho ngày lạnh.
label.en: warm coat
label.vi: áo khoác ấm
image.brief: Dùng lại hình `explore_cold` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): winter coat hanger
image.alt.en: A warm coat on a hanger
image.alt.vi: Chiếc áo khoác ấm trên móc

#### option q4_hat
correct: true
label.en: conical hat
label.vi: nón lá
image.brief: Dùng lại hình `w1_hat` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Ảnh là nhiều chiếc nón lá treo thành hàng. Từ khoá tìm ảnh (EN): Vietnamese conical hat non la
image.alt.en: Conical hats hanging in rows
image.alt.vi: Những chiếc nón lá treo thành hàng
> SK-114 vòng 3 (content-editor 01/12, nháp AI): ảnh `w1_hat` là khoảng mười hai chiếc nón treo trên dây (content-editor mở ảnh), nên `alt` đổi sang số nhiều như `tray_hat` (F3). Nhãn "conical hat" · "nón lá" giữ số ít: câu hỏi "What do you need on summer days?" cần trả lời bằng một món đồ (như "scarf", "warm coat"); ảnh nhiều nón chỉ là hình minh hoạ món đó. Chữ VI không đổi số.

### q5
id: a77f5b34-5e5a-4ab4-a04d-902106f03b18
format: single_choice
version: 2
> `version` 1 → 2 (SK-162, 10/12): đổi điều được hỏi, từ "đang Tết là mùa nào" (chỉ Tết, G5) sang "cây đào có hoa là mùa nào" (điều chung, đáp án vẫn mùa xuân); lựa chọn "winter" đổi nhãn thành "cold season" (bỏ tên winter khỏi bài, K14).
dok: 2
> dựa trên ô Spring
prompt.en: Peach trees have flowers. Which season is it?
prompt.vi: Cây đào đang có hoa. Là mùa nào?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of warm days after the cold.
hint.vi: Em nghĩ tới những ngày ấm sau mùa lạnh nhé.
explanation_correct.en: Yes! Peach flowers and new leaves come then.
explanation_correct.vi: Đúng rồi! Lúc ấy hoa đào nở và cây ra lộc non.
explanation_wrong.en: The answer is spring. Peach trees have flowers then.
explanation_wrong.vi: Đáp án là mùa xuân. Lúc ấy cây đào có hoa.
> (đã bỏ, SK-162: ghi chú dưới đây nói câu hỏi cũ "It is Tet"; câu hỏi nay là "Peach trees have flowers".)
> DOK 2: nối một dịp (Tết) với mùa qua dấu hiệu (câu chính ô "Spring"). Lựa chọn là một mùa, mỗi thẻ là ảnh một dấu hiệu cụ thể (lộc non, hoa phượng, áo khoác ấm), `label` gọi tên mùa. Dấu hiệu trên ảnh đáp án (lộc non) không trùng chữ "Tet" của câu hỏi.
> Gợi ý trỏ tới bằng chứng (cây ra lộc), không trỏ tới ô "Spring" (câu chính của ô ấy là phán quyết).
> [CẦN KIỂM] Tết được coi là mùa xuân dù trời Hà Nội dịp Tết thường còn lạnh (Còn mở số hai ở `_topic.md`). Bé có thể nghĩ "Tết còn rét, mặc áo khoác": `feedback` của thẻ mùa đông công nhận điều bé thấy (Tết có thể còn rét) rồi nói mùa đông đã qua, không gọi tên mùa xuân (sửa 17/11 theo rà chữ g2). Người chuyên môn xác nhận cách nói "Tết thì mùa đông đã qua" theo cách chia bốn mùa của SGK.

#### option q5_summer
correct: false
feedback.en: Flame trees have flowers in summer.
feedback.vi: Hoa phượng nở vào mùa hè.
label.en: summer
label.vi: mùa hè
image.brief: Dùng lại hình `explore_summer`. Từ khoá tìm ảnh (EN): Delonix regia
image.alt.en: Red flowers on a big tree
image.alt.vi: Hoa đỏ trên cây to

#### option q5_spring
correct: true
label.en: spring
label.vi: mùa xuân
image.brief: Dùng lại hình `explore_buds`. Từ khoá tìm ảnh (EN): leaf buds spring
image.alt.en: Tiny light-green leaves on a twig
image.alt.vi: Những chiếc lá nhỏ màu xanh nhạt trên cành

#### option q5_winter
correct: false
feedback.en: Cold days come before the flowers.
feedback.vi: Ngày lạnh đến trước khi hoa nở.
label.en: cold season
label.vi: mùa lạnh
image.brief: Dùng lại hình `explore_cold` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): winter coat hanger
image.alt.en: A warm coat on a hanger
image.alt.vi: Chiếc áo khoác ấm trên móc

### q6
id: f98ec00a-4338-4268-bf83-51e23972aa58
format: true_false
version: 1
dok: 2
misconception: flowers_only_in_spring
> version giữ 1 (SK-162, 11/12): chỉ đổi lời ("Flowers bloom only in spring." → "Only spring has flowers."); cùng điều hỏi (có hoa nở ngoài mùa xuân không), đáp án Sai, cùng hình.
> dựa trên ô Summer
prompt.en: Only spring has flowers.
prompt.vi: Chỉ mùa xuân mới có hoa.
image.brief: Dùng lại hình `explore_summer`. Từ khoá tìm ảnh (EN): Delonix regia
image.alt.en: Red flowers on a big tree
image.alt.vi: Hoa đỏ trên cây to
answer: false
hint.en: Think of flowers on hot days.
hint.vi: Em nghĩ tới những bông hoa trong ngày nắng nóng nhé.
explanation_correct.en: Flame trees have flowers in summer.
explanation_correct.vi: Cây phượng có hoa vào mùa hè.
explanation_wrong.en: This is false. Summer has flowers, too.
explanation_wrong.vi: Câu này sai. Mùa hè cũng có hoa nở.
feedback_true.en: Lotus flowers open on summer ponds.
feedback_true.vi: Hoa sen nở trên mặt ao mùa hè.
> Câu misconception (`flowers_only_in_spring`), bằng hình, DOK 2: bé còn nghĩ "hoa chỉ nở mùa xuân" sẽ chạm ngón cái lên. Câu chỉ kiểm một việc: có hoa nở ngoài mùa xuân không. "Only" là câu khẳng định, không chữ phủ định.
> Hình là cây phượng nở hoa (đúng vật được nói tới, phản ví dụ); `explanation_correct` là đúng câu `correction` ở `_topic.md`, đứng một mình cho thẻ "Ý sai → Ý đúng". `feedback_true` đưa phản ví dụ thứ hai (hoa sen; từ SK-070 lô 2 ở `fact` ô "Summer", ví dụ ba không còn được đọc), không lặp gợi ý.

## Từ vựng

### season
id: 8af5c8b9-5e32-4275-a68a-9df38c37bbd0
tier: core
term.en: season
term.vi: mùa
example.en: Summer is my favourite season.
example.vi: Mùa hè là mùa em thích nhất.
image.brief: Dùng lại hình `explore_seasons`.
image.alt.en: Four pictures from one year
image.alt.vi: Bốn hình trong một năm
> Hình ghép, không có từ khoá tìm ảnh (mọi phần là hình dùng lại).

### spring
id: c1e182c8-d2c6-4c59-b176-b0c23411a1a5
tier: core
term.en: spring
term.vi: mùa xuân
example.en: In spring, the days get warmer.
example.vi: Mùa xuân, trời ấm dần lên.
image.brief: Dùng lại hình `explore_spring`. Từ khoá tìm ảnh (EN): Prunus persica blossom
image.alt.en: Pink blossoms on a branch
image.alt.vi: Cành hoa màu hồng

### summer
id: fcfc2ba3-2d4c-4faf-8ed8-ae644983712a
tier: core
term.en: summer
term.vi: mùa hè
example.en: Summer days are long and hot.
example.vi: Ngày mùa hè dài và nóng.
image.brief: Dùng lại hình `explore_summer`. Từ khoá tìm ảnh (EN): Delonix regia
image.alt.en: Red flowers on a big tree
image.alt.vi: Hoa đỏ trên cây to

### flower
id: 515e3a3b-0c1e-4d67-9ff5-6d5db17928fe
tier: extra
term.en: flower
term.vi: bông hoa
example.en: A pink lotus flower grows in the pond.
example.vi: Bông hoa sen hồng mọc trong ao.
image.brief: Dùng lại hình `w1_lotus` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): pink lotus flower pond
image.alt.en: A lotus flower on a pond
image.alt.vi: Bông hoa sen trên mặt ao

### cicada
id: ddd2f888-69c0-4dd0-aa74-6e8b0bb0facd
tier: extra
term.en: cicada
term.vi: con ve
example.en: A cicada sings on a tree.
example.vi: Con ve kêu trên cây.
image.brief: [ảnh] Một con ve sầu trưởng thành bám trên thân cây, chụp gần, thấy rõ đôi cánh trong và thân; không phải xác lột ve, không có tay người cầm, không có người, không có chữ. Hình gốc (SK-162 vòng 2: trước là thẻ Chơi `tray_cicada`, thẻ đã bỏ; designer đổi khoá `tray.tray_cicada` → `vocab.cicada`, giữ ảnh và ghi công). Từ khoá tìm ảnh (EN): cicada tree bark; cicada on trunk
image.alt.en: A cicada on tree bark
image.alt.vi: Con ve trên thân cây

## Thưởng

### flame_tree_card
id: d5f42131-a94c-41a2-bf6e-e6136b1aebbf
set: weather
rarity: common
name.en: Flame tree
name.vi: Cây phượng
tag.en: Red flowers in summer
tag.vi: Nở hoa đỏ mùa hè
fact.en: Students call it the school flower.
fact.vi: Học trò gọi hoa phượng là hoa học trò.
image.brief: Dùng lại hình `explore_summer`. Từ khoá tìm ảnh (EN): Delonix regia
image.alt.en: Red flowers on a big tree
image.alt.vi: Hoa đỏ trên cây to
> [CẦN KIỂM] Tên EN "flame tree" (hay "royal poinciana") cho cây phượng (*Delonix regia*); cách gọi "hoa học trò" (hoa nở dịp cuối năm học, nghỉ hè).
> Thẻ mới của bộ `set: weather` (khoá giao diện đã có).

## Ghi chú cho hoạ sĩ

- **Loại hình:** toàn ảnh chụp thật, cộng một hình ghép `explore_seasons`. Không hình tự vẽ; không dùng hình tự vẽ của *Thời tiết và thiên tai*.
- **Ảnh mới (năm):** `explore_spring` (cành hoa đào hồng, không cành mai), `explore_buds` (lộc non xanh nhạt, không hoa), `explore_summer` (cây phượng nở đỏ, thấy tán, trời trắng mây), `tray_cicada` (con ve trên thân cây, không phải xác lột), `tray_banh_chung` (hai chiếc bánh chưng gói lá dong chồng nhau, không bao bì). Cả năm ảnh là **hình gốc của cả chủ đề** (bảng Hình dùng chung ở `_topic.md`): giữ đúng key và `alt`.
- **Hình ghép (một):** `explore_seasons`, lưới hai nhân hai từ `explore_spring`, `explore_summer`, `q4_yellow` (bài 3 `mua-thu-va-mua-dong`), `explore_cold` (bài 1), đọc trái → phải, trên → dưới đúng thứ tự xuân, hè, thu, đông (18/11). Không chữ, không số, không mũi tên; ghi mục `composed` đủ ghi công bốn phần.
- **Lá vàng (18/11):** dùng ảnh lá vàng mới của chủ đề, gốc ở bài 3 `q4_yellow` (lá vàng còn trên cành, nền trời xanh, không tuyết), ở q3 và trong hình ghép bốn mùa. Không dùng `q4_yellow` của *Sinh vật sống ở đâu?* (ảnh gốc có tuyết; phiên chính 18/11).
- **Dùng lại:** bài 1: `explore_cold` (kệ Chơi, q4, q5, hình ghép), `tray_scarf` (kệ Chơi, q4); Discoverer *Thời tiết và thiên tai* bài 1: `explore_cloudy` (w1; trước SK-075 trỏ `q3_cloudy` bài 1, hai chặng); *Gọi tên và nhóm động vật*: `w1` hàng rào tre (hình câu w2, q1, q3, q4, q5), `w1_hat` nón lá (q4), `w1_lotus` hoa sen (kệ Chơi, q1, từ `flower`; q1 trước SK-075 trỏ `tray_lotus`, hai chặng), `ca-va-luong-cu` `q1` ao làng (w2); *Sinh vật sống ở đâu?*: `q4_dunes` (w2); *Sinh vật sống ở đâu?* bài 3 `explore_dead` lá khô (q3; 29/11: món gốc `tray_dry_leaf` của Discoverer *Đá và đất* bài bảy đã bỏ, brief gốc chuyển về `explore_dead`; trước SK-075 trỏ `q4_dry` của cùng bài, hai chặng); bài 3: `q4_yellow` (q3, hình ghép). Ba dòng brief đổi chỗ trỏ, không đổi ảnh, `alt`, key (SK-075 mục A5).
- **Không lộ đáp án:** `alt` của `explore_spring` không có "Tet", "spring"; của `explore_summer` không có "summer"; của `explore_buds` không có "new". Ba loài hoa ở q1 khác hẳn bằng mắt; không đặt hoa đào cạnh hoa mai ở bất cứ đâu.
- **Ảnh khó:** hoa đào (nhiều ảnh là hoa anh đào Nhật, Hàn; kiểm loài *Prunus persica*, cánh hồng đậm, không lẫn mai vàng); bánh chưng không bao bì, không giấy bóng kính; con ve trưởng thành trên thân cây (nhiều ảnh là xác lột); cây phượng thấy tán, không biển hiệu trường.
- **Màu:** Học: bốn mùa `cham`, mùa xuân `vang_hoe`, lộc non `gi_dong`, mùa hè `nau_dat`. Giỏ (SK-071, 29/11): mùa xuân `vang_hoe`, mùa hè `nau_dat` (cùng màu ô Học; bốn màu nhóm của khay cũ bỏ).
- **Màn giỏ (SK-071 bước 2):** "Spring" là ảnh cành hoa đào của ô Học "Spring" (thẻ: bánh chưng), "Summer" là ảnh bãi biển vắng (ô Học "Summer holiday" bài 5, gốc `goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien` `q3`; thẻ: hoa phượng, hoa sen, con ve). Khung vuông `tray_item`: cành đào thấy rõ cánh hoa hồng; bãi biển thấy cát và nước xanh, không người, không hoa. Thẻ hoa đào cũ thành ảnh giỏ, cùng ảnh, cùng crop: đổi mục `tray.tray_peach` → `tray.tray_spring`. Thêm mục giỏ `tray.tray_summer` (dùng lại ảnh có sẵn). Bỏ nếu không chỗ nào trỏ tới: `tray.tray_coat`, `tray.tray_scarf` (hai mục dùng lại ảnh bài 1; đã grep: không bài nào trỏ tới hai khoá này của bài 2). Giữ `tray.tray_banh_chung`, `tray.tray_cicada` (hình gốc, còn là thẻ).
- **Ảnh mới (29/11 chiều):** giỏ "Spring" cây ra lộc non cả tán, không hoa (brief ở giỏ `tray_spring`); tạm chép mục cây anh đào của Discoverer *Hệ Mặt Trời* bài 2.
- **Ảnh giỏ cùng loại với thẻ (lượt trước):** cành hoa đào (giỏ "Spring") với hoa phượng, hoa sen (thẻ giỏ "Summer"): khác loài, khác màu, khác dáng (cành hoa hồng chụp gần; cây hoa đỏ; bông sen trên ao). Chỗ bé cần nghĩ chính là đây: hoa không chỉ của mùa xuân.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), sau khi đổi giỏ; chốt sau khi phiên chính chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `explore_spring` hoa đào | ô Học, thẻ `tray_peach` (29/11 chiều; trước là giỏ), q1_peach, từ `spring` | 4 (không tăng; quá từ trước, SK-077) |
  | ảnh mới cây ra lộc non (tạm: cây anh đào *Hệ Mặt Trời* bài 2) | giỏ "Spring" | 1 |
  | `oc-bach-tuoc…/q3` bãi biển | giỏ "Summer" | 1 |
  | `tray_banh_chung` | thẻ | 1 |
  | `explore_summer` cây phượng | ô Học, thẻ, q1_flame, q5_summer, q6, từ `summer`, thẻ thưởng | 7 (quá từ trước, không do giỏ; SK-077) |
  | `w1_lotus` hoa sen | thẻ, q1_lotus, từ `flower` | 3 |
  | `tray_cicada` | thẻ, từ `cicada` | 2 |
  | `explore_cold` áo phao (bài 1) | q4_coat, q5_winter | 2 (thẻ áo khoác bỏ) |
  | `tray_scarf` (bài 1) | q4_scarf | 1 (thẻ khăn len bỏ) |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (season, spring, summer). Chơi `sort_into_groups` (SK-071 bước 2): hai giỏ (`tray_spring`, `tray_summer`, theo thứ tự mở), năm thẻ (hai, ba; 29/11 chiều thêm `tray_peach`), không món bẫy. Khởi động `true_false` (w1 Đúng), `single_choice` (w2, hai lựa chọn). Quiz `single_choice` (q1, q3, q4, q5; ba lựa chọn), `true_false` (q2 Đúng, q6 Sai). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`flowers_only_in_spring`). Không có `labels` ở câu `true_false`.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Spring" mở; chạm Hoa phượng → thẻ về kệ, đọc `feedback` ("These red flowers bloom on hot days."); chạm Hoa sen → thẻ về kệ, đọc `feedback` ("Think of ponds on the hottest days."), lần sai thứ hai trong giỏ nên thẻ bánh chưng sáng lên; chạm Bánh chưng → giỏ đóng, giỏ "Summer" mở; chạm Hoa phượng, Hoa sen, Con ve → `done` và mũi tên sang Quiz.
- **Khởi động:** w1 → `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay` (bài 1 cần có id trước: chạy `ids` bài 1 trước bài này); w2 → `sinh-vat-song-o-dau/noi-song-cua-cay` (đã có id).
- **Thẻ thưởng:** `flame_tree_card`, bộ `weather` (đã có khoá giao diện; không thêm khoá).
- **Từ EN có thể ngoài Starters/Movers:** season, spring, peach, bloom, blossom, Tet, banh chung, drizzle, flame tree, cicada, lotus, conical hat, scarf, favourite. Nghe thử giọng EN đọc "Tet", "banh chung", "Hanoi", "cicada", "flame tree"; giọng VI đọc "mưa phùn lất phất", "râm ran".
