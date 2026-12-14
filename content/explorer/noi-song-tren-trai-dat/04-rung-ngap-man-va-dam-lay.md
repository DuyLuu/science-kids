---
id: bb7e1de6-9fe2-49ab-b015-65c570375d2d
topic: noi-song-tren-trai-dat
slug: rung-ngap-man-va-dam-lay
order: 4
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Mangroves and swamps
vi: Rừng ngập mặn và đầm lầy
> Giữ đúng tên ở `content/syllabus.json` (key `new-habitats-around-the-world`, bài số bốn).

## Mục tiêu
en: I can name animals of wet, muddy places.
vi: Em kể được tên con vật sống ở nơi đất ngập nước.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Lô E2 (SK-162), sửa tại chỗ 10/12/2026: ý chính ba chỉ nói điều ô Học dạy (sếu, còng); `fact` ô con còng bỏ "high tide"; q5 hỏi so nước mặn, nước ngọt (bump 2, bỏ cá sấu vì Học không có); hint q3 bỏ dấu hỏi; gỡ `twice_in_run` ở q2, q4. Ticket gốc SK-048.
> Bài ngoài sườn Oak Địa lý KS1 (Địa lý KS1 không có đầm lầy, rừng ngập mặn); mục tiêu, ý chính theo `_topic.md`.
> Nối *Sinh vật sống ở đâu?* bài bốn, năm (rừng ngập mặn, cá thòi lòi, rễ đước giữ bùn, nước biển lên rồi rút): chỉ dùng lại ở Khởi động, ảnh và kệ Chơi, không dạy lại. Ý mới của bài: đầm lầy nước ngọt, so nước mặn với nước ngọt, và những con vật sống ở nơi lầy lội.
> Sửa `swamps_have_no_life` ở ý chính ba, ô Học "Swamp" (`fact` ếch kêu ban đêm, từ SK-070 25/11; trước là ví dụ ba, nay app không đọc `examples`), "Fiddler crab", "Crane", phần Chơi và câu q6 (gắn key).

## Ý chính
1.en: Mangrove water is salty.
1.vi: Nước rừng ngập mặn thì mặn.
2.en: Swamp water is fresh, like a pond.
2.vi: Nước đầm lầy thì ngọt, giống nước ao.
3.en: Cranes find food. Crabs dig holes.
3.vi: Sếu kiếm ăn. Còng đào hang.
> Ghép ý chính (SK-164, P 11/12): ý một ghép ô Mangrove (`mangrove`, `water`, `salty`), ý hai ghép ô Swamp (`swamp`, `water`, `fresh`, `like`, `pond`), ý ba ghép ô Fiddler crab (ý ba nói cả sếu lẫn còng nên hoà ô Crane 3/3; app lấy ô Fiddler crab, dòng này sửa theo app, SK-164 A1; chữ ý ba giữ). Trước: ý một "Mangroves and swamps are wet places." chung chưa đủ hai từ với ô nào (`key_point_picture`), ý hai gộp hai nơi. Nay mỗi ý một ô, so sánh mặn / ngọt vẫn đủ ở hai ý. Ý "nơi ngập nước" còn ở Mục tiêu và câu hỏi trục. Dev chạy `--key-points` xác nhận.
> SK-162 vòng 2 (L6): ý một và ba viết lại dùng chữ câu chính ô Học ("Cranes find food in shallow water.", "Fiddler crabs dig holes in the mud.") để ghép ảnh; ý một nêu hai nơi (ô Mangrove, Swamp) thay "wet and muddy". Dev A1 đo lại.
> SK-162 (K8, K9): ý chính ba cũ nói "birds, fish and crabs" mà ô Học chỉ dạy sếu và còng (cá chỉ ở kệ Chơi); nay ghép đúng hai ô Crane, Fiddler crab. Giỏ Chơi ba nhóm chim, cá, cua và `done` ("Birds, fish and crabs live in muddy places.") giữ: bé gom thêm cá ở Chơi.
> K1–K16 (SK-162, 10/12): K1 ô đầu bãi đước có bùn thấy được; K2 mỗi ô một ý; K3 tên `swamp`, `crane`, `fiddler crab` cùng ảnh của nó; K4 nước đầm lầy ngọt "like a pond" (so với ao bé biết); K5 mạch từ hai nơi tới hai con vật; K6 câu ≤ 8 từ; K8, K9 ý một → ô Mangrove/Swamp, ý hai → hai ô nước, ý ba → ô Crane, Fiddler crab; K10 mọi câu có dòng dựa trên; K11 không phủ định; K12 hint không "?", không nêu đáp án; K13 một lý do ngắn; K14 = 2 (swamp, mud; `mangrove` là tên ô đã học ở bài khác, nằm trong danh sách tên thấy được); K15 `fact` một ý; K16 không số.
> Từ cụ thể tới trừu tượng: nơi nhìn thấy (đất ngập nước, bùn), điều phân biệt hai nơi (nước mặn, nước ngọt), rồi ý chung sửa misconception (nơi lầy lội đầy con vật).
> **Lệch `_topic.md`:** ý ba EN đổi "live in the mud" thành "live in muddy places". Lý do: chim (sếu, cò) không sống trong bùn; câu mới khớp phụ đề VI "ở nơi bùn lầy" và lệnh khay cũ "Pick three animals from muddy places" (một ý một chữ; từ SK-071 `done` của giỏ dùng đúng chữ "live in muddy places"). Phiên chính sửa dòng bài 4 ở mục Tổng quan.
> [CẦN KIỂM] Nước ở rừng ngập mặn là nước mặn hoặc lợ (bài nói "mặn", và ô Học nói nước biển làm nước ở đó mặn; từ 16/11 không còn nói "mặn như nước biển"); đầm lầy trong bài là đầm lầy nước ngọt (kiểu Tràm Chim, Láng Sen).

## Khởi động

> Hai câu: w1 ôn bài 3 (bài trước, "sống trên cây cao"); w2 ôn *Sinh vật sống ở đâu?* bài năm (mốc khoảng hai, ba tuần; ô "In salty mud": trước là ví dụ "the sea comes in and goes out", từ SK-070 lô 1 là `fact` "The sea flows in and out every day."), dẫn vào ô Học đầu tiên hôm nay.

### w1
id: 616ddefc-4b14-418c-967d-5f1bc3333b33
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: noi-song-tren-trai-dat/rung-mua-nhiet-doi
prompt.en: Which one lives high in the trees?
prompt.vi: Con nào sống trên cây cao?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look at where each animal is.
hint.vi: Em nhìn xem mỗi con vật đang ở đâu nhé.
explanation_correct.en: Yes! A gibbon swings from branch to branch.
explanation_correct.vi: Đúng rồi! Vượn đu từ cành này sang cành khác.
explanation_wrong.en: The answer is the gibbon. Gibbons live up in trees.
explanation_wrong.vi: Đáp án là con vượn. Vượn sống trên cây cao.
> ôn bài rung-mua-nhiet-doi, ô Up in the trees (câu chính "A sloth lives high in the trees."; vượn ở giỏ Chơi bài 3).
> Ôn ý chính ba của bài 3 ("Many animals live high in the trees."). Hai con bé gặp ở bài 3, khác nhau rõ bằng mắt (vượn trên cây, ếch nhỏ trên lá rụng). Gợi ý trỏ tới chỗ mỗi con đang ở trong ảnh, không gọi tên con nào.

#### option w1_gibbon
correct: true
label.en: gibbon
label.vi: con vượn
image.brief: Dùng lại hình `tray_gibbon` ở bài `noi-song-tren-trai-dat/rung-mua-nhiet-doi`. Từ khoá tìm ảnh (EN): Nomascus gabriellae
image.alt.en: A gibbon with long arms
image.alt.vi: Con vượn có đôi tay dài
> **Lệch `_topic.md` (chỉ ở chỗ này):** `alt` gốc "A gibbon in a tree" · "Con vượn trên cây" có chữ "tree" của câu hỏi (mục Lỗi hay gặp, số mười hai); TEMPLATE cho sửa `alt` ở chỗ dùng lại để khỏi lộ đáp án. Nếu ảnh bài 3 chọn không thấy rõ đôi tay, designer báo để đổi `alt`.

#### option w1_dart_frog
correct: false
feedback.en: This tiny frog lives on the ground.
feedback.vi: Chú ếch nhỏ này sống trên mặt đất.
label.en: poison dart frog
label.vi: ếch phi tiêu độc
image.brief: Dùng lại hình `explore_ground` ở bài `noi-song-tren-trai-dat/rung-mua-nhiet-doi`. Từ khoá tìm ảnh (EN): Dendrobates
image.alt.en: A tiny frog on fallen leaves
image.alt.vi: Con ếch nhỏ trên lá rụng
> `feedback.vi` sửa 16/11 (tester C1): "dưới mặt đất" thành "trên mặt đất", khớp chữ của bài 3.

### w2
id: 68c864fa-a4eb-47bc-9eea-893271333406
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: sinh-vat-song-o-dau/noi-song-cua-cay
prompt.en: The sea comes into the mangrove forest.
prompt.vi: Nước biển tràn vào rừng ngập mặn.
image.brief: Dùng lại hình `explore_mangrove` ở bài `sinh-vat-song-o-dau/noi-song-cua-con-vat`. Từ khoá tìm ảnh (EN): mangrove forest roots mud Vietnam
image.alt.en: Mangrove trees in the mud
image.alt.vi: Rừng cây đước trên bùn
answer: true
hint.en: Look at the water around the roots.
hint.vi: Em nhìn nước quanh những bộ rễ cây nhé.
explanation_correct.en: Yes! The sea comes in, then goes out.
explanation_correct.vi: Đúng rồi! Nước biển tràn vào, rồi lại rút ra.
explanation_wrong.en: This is true. Sea water fills the mangrove.
explanation_wrong.vi: Câu này đúng. Nước biển tràn vào rừng ngập mặn.
feedback_false.en: Mangrove roots stand in salty sea water.
feedback_false.vi: Rễ cây rừng ngập mặn đứng trong nước biển mặn.
> Câu mới, không chép câu hỏi của bài đó. Ảnh rừng đước lúc nước ròng (ảnh gốc chụp ở Indonesia, `brief` và `alt` không ghi tên nơi; dòng từ khoá chép nguyên của chỗ gốc). Ảnh thấy nước nông quanh rễ, không làm bằng chứng mạnh cho phía nào.
> [CẦN KIỂM] Nước triều lên, xuống mỗi ngày ở rừng ngập mặn (như dòng `[CẦN KIỂM]` của bài gốc).
> ôn bài noi-song-cua-con-vat, ô In salty mud (`fact` "The sea flows in and out every day.").

## Học
> Câu hỏi trục: Which animals live in wet, muddy places? · Con vật nào sống ở nơi ngập nước, đầy bùn?

> Bốn ô: hai nơi (rừng ngập mặn nước mặn, đầm lầy nước ngọt), rồi hai con vật Việt Nam sống ở nơi lầy lội (con còng trong bùn, con sếu ở chỗ nước nông).
> Ô "Mangrove" dùng lại ảnh và nhãn của *Sinh vật sống ở đâu?* bài bốn, nhưng câu chính và ba ví dụ đều mới (không chép "trees with roots in water", "soft, wet mud", "crabs dig holes in the mud", "strong roots hold the mud", "fish hide between the roots"). Câu chính ô "Fiddler crab" gần với một ví dụ cũ của bài đó; ở đây là bé gặp lại, có ảnh con còng thật.
> Không có cá sấu trong bài (SK-162: q5 nay so nước mặn, nước ngọt, DOK 2). Không dạy mùa (sếu về Tràm Chim theo mùa khô).
> SK-070 (25/11, nháp AI): mỗi ô có thêm `fact` ("Bé có biết?"); ô có `fact` thì app không đọc `examples` nữa. Ý quiz cần đã chuyển: "frogs and fish live here" (câu q6) thay bằng `fact` ô "Swamp" (ếch kêu ban đêm); "walks slowly in the swamp" (câu q1 nối sếu với đầm lầy) thay bằng `fact` ô "Crane" (sếu nhảy múa giữa đầm lầy). Cò đậu trong rừng ngập mặn (món Chơi "Egret") không cần cho đạt Chơi: cò thuộc nhóm "Bird", bé đã biết cò ở ruộng, đầm từ chủ đề số một. Bảng hệ quả ở SK-070. (SK-071 29/11: cò không còn là thẻ; ảnh cò bay là ảnh giỏ "Bird", nên dòng hệ quả "món cò bài 4" của SK-070 lô 0 không còn việc.)

### explore
id: dec4fb79-afd2-49e8-88ab-f985331c6704
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_mangrove
label.en: Mangrove
label.vi: Rừng ngập mặn
color: nau_dat
sentence.en: Sea water makes mangrove water salty.
sentence.vi: Nước biển làm cho nước ở rừng ngập mặn có vị mặn.
fact.en: Mangrove trees stand on roots like long legs.
fact.vi: Cây đước đứng trên những bộ rễ trông như đôi chân dài.
> [CẦN KIỂM] Cây đước (Rhizophora) có rễ chống mọc từ thân xuống bùn, nhìn như những cái chân dài. Nguồn: NOAA Ocean Service, "What is a mangrove forest?", https://oceanservice.noaa.gov/facts/mangroves.html · SK-111 giữ cờ: nguồn chỉ có tên trang, không câu trích hay lời trang.
> Chỉ tả hình dáng rễ (thấy trong ảnh rừng đước lúc nước ròng), không dạy lại "rễ giữ bùn" của *Sinh vật sống ở đâu?* bài bốn.
image.brief: Dùng lại hình `explore_mangrove` ở bài `sinh-vat-song-o-dau/noi-song-cua-con-vat`. Từ khoá tìm ảnh (EN): mangrove forest roots mud Vietnam
image.alt.en: Mangrove trees in the mud
image.alt.vi: Rừng cây đước trên bùn
> K1, K3: ảnh đầu của bài là rừng đước trên bùn ướt (bé đã gặp ở *Sinh vật sống ở đâu?*); câu chính nói nước mặn vì nước biển tràn vào.
examples.1.en: where rivers meet the sea
examples.1.vi: nơi sông chảy ra biển
examples.2.en: big mangrove forests in Vietnam
examples.2.vi: Việt Nam có những rừng ngập mặn rộng lớn
examples.3.en: egrets rest on the branches
examples.3.vi: cò đậu nghỉ trên cành cây
> Câu chính sửa 16/11 (tester n9): bản trước "Mangrove water is salty, like the sea." · "… thì mặn, giống nước biển." nói nước ở đây mặn bằng nước biển, trong khi phần lớn là nước lợ (nước sông pha nước biển). Câu mới nói vì sao nước mặn (nước biển tràn vào, như câu w2), vẫn có chữ "salty" cho câu q4, không so độ mặn với biển.
> Ví dụ hai là sự thật chung về Việt Nam, không gán tên nơi cho ảnh (ảnh chụp ở Indonesia). Ví dụ ba để món Chơi "Egret" có chỗ dựa trong bài (từ SK-071, cò là ảnh giỏ "Bird", không còn là thẻ).
> [CẦN KIỂM] Rừng ngập mặn mọc ở cửa sông, ven biển (nơi sông gặp biển, nước lợ); Việt Nam có rừng ngập mặn lớn (Cần Giờ, Cà Mau); cò đậu nghỉ, làm tổ trong rừng ngập mặn (các sân chim Cà Mau).

#### group explore_swamp
label.en: Swamp
label.vi: Đầm lầy
color: cham
sentence.en: Swamp water is fresh, like a pond.
sentence.vi: Nước đầm lầy là nước ngọt, giống nước ao.
fact.en: At night, frogs here sing very loudly.
fact.vi: Ban đêm, ếch ở đây kêu rất to.
> [CẦN KIỂM] Ếch nhái ở đầm lầy nước ngọt kêu vang nhiều nhất vào ban đêm. Nguồn (đã mở 25/11): National Park Service, Everglades, "Amphibians", https://www.nps.gov/ever/learn/nature/amphibians.htm (trang nói ếch, cóc ở đây thường cất tiếng kêu đồng thanh rất to; cóc phương nam kêu vang trong đêm). Everglades là vùng đầm lầy nước ngọt, đúng kiểu đầm lầy của bài. SK-111 giữ cờ: nguồn đỡ một phần (trang không nói "nhiều nhất vào ban đêm" cho ếch nhái nói chung).
> `fact` giữ ý "đầm lầy có con vật sống" của ví dụ ba ("frogs and fish live here") cho câu q6 (`swamps_have_no_life`), bằng một điều bé tò mò hơn (SK-070 B4). Ảnh không thấy ếch; câu nói ban đêm nên không trái ảnh ban ngày.
image.brief: [ảnh] Đầm lầy nước ngọt chụp rộng: mặt nước nông lấp ló giữa rất nhiều lá sen, vài bông sen, cỏ năng và cỏ cao mọc dày, xa xa có vài cây tràm hoặc bụi cây; ảnh ngang, trời sáng; không thấy con vật nào (ảnh là hình câu q2, q6 và lựa chọn sai câu q4, nên không làm bằng chứng cho câu nào); không có người, thuyền, nhà, cột điện, biển chữ hay chữ. Phải khác rõ ảnh ao làng có bèo (`ca-va-luong-cu` `q1`) ở cùng câu q4: đầm rộng, cây mọc dày, không thấy bờ ao. Không dùng rừng ngập mặn, ruộng lúa hay hồ sen trong công viên có lối đi. Ưu tiên Tràm Chim (Đồng Tháp) hoặc Láng Sen (Long An); nếu ảnh không chụp ở đó thì bỏ tên nơi, dùng đầm lầy nước ngọt khác. Từ khoá tìm ảnh (EN): freshwater marsh lotus; Tram Chim; lotus swamp
image.alt.en: A swamp with lotus plants
image.alt.vi: Đầm lầy có cây sen
examples.1.en: lotus and tall grass grow here
examples.1.vi: sen và cỏ cao mọc ở đây
examples.2.en: rain fills it with water
examples.2.vi: nước mưa đổ đầy đầm lầy
examples.3.en: frogs and fish live here
examples.3.vi: ếch và cá sống ở đây
> Hình gốc của cả chủ đề (bài 5 w1, bài 8 q4 và từ `habitat` dùng lại): giữ đúng key, `alt` và truy vấn đầu. Ví dụ ba mang ý sửa `swamps_have_no_life`; ví dụ hai cho bé lý do nước đầm lầy ngọt. Từ SK-070 (25/11) app không đọc `examples` ở ô có `fact`: ý "đầm lầy có con vật sống" bé nghe ở `fact` ô này (ếch kêu ban đêm), ô "Fiddler crab", ô "Crane" và kệ Chơi. Ý của ví dụ hai (mưa làm đầy đầm lầy) nay chỉ ở gợi ý và giải thích câu q2, dưới dạng cách nghĩ (nước mưa là nước ngọt); bé không cần nghe trước ở Học.
> `brief` sửa 16/11 theo ảnh thật (designer): bỏ "ở châu Á". Ảnh đã chọn là đầm sen nước ngọt xanh tốt ở Mỹ (lá sen phủ kín, vài bông sen, hàng cây phía sau, không thấy con vật); Tràm Chim, Láng Sen, Vân Long không có ảnh dùng được. Chữ bé nghe không nêu tên nơi nên không đổi; `alt` giữ.
> [CẦN KIỂM] Nước đầm lầy ngọt nhờ nước mưa và nước sông; sen, cỏ năng mọc ở đầm lầy nước ngọt; ếch, cá sống ở đó.

#### group explore_crab
label.en: Fiddler crab
label.vi: Con còng
color: vang_hoe
sentence.en: Fiddler crabs dig holes in the mud.
sentence.vi: Con còng đào hang trong bùn.
fact.en: It shuts its hole when water rises.
fact.vi: Khi nước dâng lên, còng đóng kín cửa hang.
> SK-162 (K14): bỏ "high tide" (thuật ngữ thứ ba cạnh swamp, mud). Cùng ý (nước dâng thì còng đóng hang), nguồn NPS Fort Matanzas giữ nguyên.
> Đã kiểm SK-111 (National Park Service Fort Matanzas; dòng ghi lại lời trang) Khi nước triều lên ngập bãi, còng chui vào hang và lấy bùn bịt kín miệng hang. Nguồn (đã mở 25/11): National Park Service, Fort Matanzas, "Fiddler crabs", https://home.nps.gov/foma/learn/nature/fiddler-crabs.htm (trang nói khi triều cao tràn ngập bãi còng, còng rút vào hang và lấy bùn bịt kín hang).
> Sửa 25/11 theo tester (LC1, LC2, Nên sửa 1): bản trước EN "It closes its hole with a mud door." · VI "Khi nước lên, còng lấy bùn đóng kín cửa hang." lệch nhau (VI có ý triều, EN không), link cũ hỏng và trang cũ không nói ý triều. Nay EN và VI cùng một ý (triều lên thì còng đóng cửa hang), có nguồn nói đúng ý. Ý "bằng bùn" bỏ ở cả hai để EN giữ tám từ trở xuống. Chữ "high tide" · "nước triều lên" không phải khái niệm mới: câu w2 cùng bài vừa ôn "The sea comes into the mangrove forest." · "Nước biển tràn vào rừng ngập mặn."
> Luật 7 (ảnh không thấy): ảnh ô này là con còng trên bãi bùn ướt; không thấy nước triều dâng, không thấy cửa hang bị đóng. Câu nói chuyện lúc triều lên, không tả ảnh, nên không trái ảnh.
image.brief: [ảnh] Một con còng đực trên bãi bùn ướt, nhìn ngang hoặc hơi chếch từ trên xuống, thấy cả con, rõ một chiếc càng rất to và một càng nhỏ, có thể thấy miệng hang trên bùn; ảnh ngang có khoảng trống quanh con vật (dùng cả khung vuông ở Học, kệ Chơi và thẻ ba lựa chọn rất ngang câu q3); không có tay người, xô, chậu, chữ. Ưu tiên ảnh iNaturalist trên Commons (CC BY) chụp ở rừng ngập mặn hay bãi bùn châu Á. Từ khoá tìm ảnh (EN): fiddler crab; fiddler crab mud; fiddler crab mangrove
image.alt.en: A fiddler crab on the mud
image.alt.vi: Con còng trên bùn
examples.1.en: one claw is very big
examples.1.vi: một chiếc càng rất to
examples.2.en: runs into its hole to hide
examples.2.vi: chạy vào hang để trốn
examples.3.en: lives in mangrove mud
examples.3.vi: sống trong bùn rừng ngập mặn
> Hình gốc của cả chủ đề (bài 6 dùng lại ở q3_crab). Ví dụ ba nối con còng với ô "Mangrove".
> [CẦN KIỂM] Chỉ còng đực có một càng rất to; còng chạy vào hang khi bị động hay khi nước lên; còng sống ở bãi bùn rừng ngập mặn, ven biển. Tên VI "con còng" hay "con cáy" (mục Tên gọi).

#### group explore_crane
label.en: Crane
label.vi: Con sếu
color: gi_dong
sentence.en: Cranes find food in shallow water.
sentence.vi: Sếu kiếm ăn ở chỗ nước nông.
fact.en: Cranes dance and jump in the swamp!
fact.vi: Sếu nhảy múa, bật cao giữa đầm lầy đấy!
> [CẦN KIỂM] Sếu đầu đỏ "nhảy múa": cúi đầu, xoè cánh, bật nhảy, kêu vang, ở vùng đất ngập nước. Nguồn (đã mở 25/11): International Crane Foundation, "Field Guide to Crane Behavior" (PDF), https://savingcranes.org/wp-content/uploads/2024/11/Field-Guide-to-Crane-Behavior.pdf (trang nói điệu múa của sếu gồm cúi chào, ưỡn mình, tung que và bật nhảy; phần lớn loài sếu thích sống ở vùng đất ngập nước) và International Crane Foundation, "Sarus crane", https://savingcranes.org/species-field-guide/sarus-crane/ (trang nói nơi sống của sếu đầu đỏ, không nói múa). SK-111 giữ cờ: nguồn đỡ một phần (điệu múa nói chung cho loài sếu, không riêng sếu đầu đỏ).
> `fact` nối sếu với chữ "swamp" cho câu q1 ("Which bird finds food in the swamp?"), thay ví dụ hai ("walks slowly in the swamp") không còn được đọc (SK-070 B4). Không trùng `fact` thẻ sếu ("It can be as tall as a grown-up.").
image.brief: [ảnh] Một con sếu đầu đỏ (hoặc một đôi) đứng hay bước trong đồng cỏ ngập nước nông, nhìn ngang, thấy cả con từ đầu tới chân: đầu và cổ trên màu đỏ, thân xám, chân dài đứng trong nước; chụp hơi xa để thấy chân; ảnh ngang có khoảng trống quanh con chim (dùng cả khung vuông ở Học, kệ Chơi, thẻ thưởng và thẻ ba lựa chọn rất ngang câu q1); chim hoang dã: không chuồng, lưới, vòng chân, người hay chữ; không có con mồi trong mỏ. Ưu tiên ảnh chụp ở Tràm Chim; ảnh Ấn Độ, Campuchia dùng được, khi đó `brief` và `alt` không ghi tên nơi. Từ khoá tìm ảnh (EN): Antigone antigone; sarus crane wetland
image.alt.en: A crane in shallow water
image.alt.vi: Con sếu đứng trong nước nông
examples.1.en: a red head and long legs
examples.1.vi: đầu màu đỏ và đôi chân dài
examples.2.en: walks slowly in the swamp
examples.2.vi: thong thả bước trong đầm lầy
examples.3.en: digs up grass roots to eat
examples.3.vi: đào rễ cỏ dưới bùn để ăn
> Hình gốc của cả chủ đề (thẻ thưởng, từ `crane`). Ví dụ hai dạy chữ "swamp" đi cùng con sếu, chỗ dựa cho câu q1 ("Which bird finds food in the swamp?"); từ SK-070 (25/11) chỗ dựa này là `fact` của ô ("Cranes dance and jump in the swamp!"). Ví dụ ba nói con vật ăn gì ở mức nhẹ (ăn rễ cỏ), không chuỗi thức ăn.
> [CẦN KIỂM] Sếu đầu đỏ có đầu và cổ trên màu đỏ, chân dài; kiếm ăn ở chỗ nước nông; ở Tràm Chim sếu đào củ cỏ năng dưới bùn để ăn.

### new_words
id: df293d6f-2453-4bfb-aa09-6595c053e96c
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: swamp, mud

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): ba giỏ là ba nhóm `required` cũ, đúng ý chính ba "Birds, fish and crabs live in muddy places": "Bird" · "Chim" (con sếu), "Fish" · "Cá" (cá thòi lòi, cá rô đồng), "Crab" · "Cua" (con còng). Bốn thẻ, đều là con vật nơi lầy lội của bài: xếp xong, bé đã gom chim, cá, cua của cùng một nơi bùn lầy (sửa `swamps_have_no_life` bằng tay; `done` nói lại ý đó).
> Theo luật ticket (mỗi nhóm `required` một giỏ). Nhóm `limit` "Not from muddy places" không phải ý chính của bài (ý chính là nơi lầy lội có nhiều con vật), nên bỏ cả ba món bẫy (cá heo, chim hồng hoàng, chim cánh cụt hoàng đế), không thành giỏ. Ý của bẫy cũ (con vật nơi khác không sống ở đầm lầy) vẫn ở câu q1 (lựa chọn sai chim cánh cụt hoàng đế, cú tuyết).
> Ảnh giỏ không lấy ô Học: ô "Mangrove", "Swamp" đã bốn, năm chỗ; ô "Fiddler crab", "Crane" là thẻ. Mỗi giỏ dùng ảnh một con khác loài thẻ, cùng loại với tên giỏ: "Bird" là con cò bay (ảnh của thẻ cò cũ; bỏ thẻ cò), "Fish" là cá chép của *Gọi tên và nhóm động vật* bài hai, "Crab" là cua đồng trên bùn của *Gọi tên và nhóm động vật* bài bảy. **Lệch nhỏ (PM chốt qua đêm):** ảnh giỏ khác loài thẻ nhưng cùng loại (cò với sếu, cá chép với cá rô, cua đồng với còng), vì tên giỏ chính là loại con vật; chỗ bé cần nghĩ là cá thòi lòi (cá mà sống trên bùn).
> Thứ tự giỏ: "Bird" mở trước (lông vũ, chân dài, dễ thấy nhất), rồi "Fish" (bé phải nhận cá thòi lòi là cá, dù nó nằm trên bùn như con còng), "Crab" là giỏ cuối.

### tray
id: 0c6e9020-1a6b-4583-aba4-984fa27905c7
type: sort_into_groups
version: 1
prompt.en: Put each animal in its basket.
prompt.vi: Em xếp mỗi con vật vào đúng giỏ nhé.
messages.start.en: Is it a bird, fish or crab?
messages.start.vi: Con này là chim, cá hay cua nhỉ?
messages.done.en: Great! Birds, fish and crabs live in muddy places.
messages.done.vi: Tuyệt! Chim, cá và cua đều sống ở nơi bùn lầy.
> E2 (29/11 tối; tester E1e SK-071 mục 8, `age_words_en`): `start` chín từ → bảy ("a" bỏ hai lần); `done` câu sau chín từ → tám ("all" bỏ). VI không đổi. Cần clip EN mới cho `start`, `done`.
> `prompt` sáu từ, `start` chín từ (đọc ba tên giỏ một lần, như câu mẫu TEMPLATE "Is it a bird or a reptile?"), `done` mười từ (ý chính ba, đúng với cả bộ thẻ; VI "nơi bùn lầy" như ý chính ba VI). Lời `balanced`, `has_limited` của khay SK-072 bỏ. Sinh lại clip `prompt`, `start`, `done` EN và VI.
> [CẦN KIỂM] Con còng (fiddler crab) là một loài cua; cá thòi lòi là cá.

#### group tray_bird
label.en: Bird
label.vi: Chim
color: gi_dong
image.brief: Dùng lại hình `tray_egret` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): white egret flying over grass
image.alt.en: An egret flying over the grass
image.alt.vi: Con cò bay trên bãi cỏ

#### group tray_fish
label.en: Fish
label.vi: Cá
color: cham
image.brief: Dùng lại hình `explore_fish` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): common carp swimming underwater side view
image.alt.en: A carp swimming
image.alt.vi: Con cá chép đang bơi

#### group tray_crab
label.en: Crab
label.vi: Cua
color: vang_hoe
image.brief: Dùng lại hình `tray_crab` ở bài `dai-duong/bo-bien-va-vung-trieu`. Từ khoá tìm ảnh (EN): shore crab hiding rock crevice
image.alt.en: A crab peeking out of a rock crack
image.alt.vi: Con cua ló ra từ khe đá
> Sửa 29/11 chiều (tester "Lô nội dung 2" mục a): ảnh cũ cua đồng trên bùn trông giống thẻ con còng trên bùn (cùng loại, cùng nền). Nay là cua đá ló ra từ khe đá ở bờ biển (ảnh thẻ của *Đại dương* bài 7, Discoverer): khác loài, khác nền, vẫn là cua. Ảnh khác nhóm tuổi nên mục chọn ảnh chép nguyên mục, không `same_as`.

#### item tray_mudskipper
label.en: Mudskipper
label.vi: Cá thòi lòi
group: tray_fish
image.brief: Dùng lại hình `mudskipper` ở bài `sinh-vat-song-o-dau/noi-song-cua-con-vat`. Từ khoá tìm ảnh (EN): mudskipper on mud Periophthalmus
image.alt.en: A mudskipper by the water
image.alt.vi: Cá thòi lòi bên mép nước
feedback.en: Look at its fins and tail.
feedback.vi: Em nhìn vây và đuôi của nó nhé.
> `alt` riêng của chủ đề (designer 16/11): ảnh thật là cá thòi lòi trên mỏm đá bùn ven nước; `alt` gốc ở *Sinh vật sống ở đâu?* bài bốn chưa đổi.

#### item tray_fiddler_crab
label.en: Fiddler crab
label.vi: Con còng
group: tray_crab
image.brief: Dùng lại hình `explore_crab`. Từ khoá tìm ảnh (EN): fiddler crab
image.alt.en: A fiddler crab on the mud
image.alt.vi: Con còng trên bùn
feedback.en: Look at its big claw and hard shell.
feedback.vi: Em nhìn chiếc càng to và lớp vỏ cứng của nó.

#### item tray_crane
label.en: Crane
label.vi: Con sếu
group: tray_bird
image.brief: Dùng lại hình `explore_crane`. Từ khoá tìm ảnh (EN): Antigone antigone
image.alt.en: A crane in shallow water
image.alt.vi: Con sếu đứng trong nước nông
feedback.en: Look! Does it have feathers and wings?
feedback.vi: Em nhìn xem, nó có lông vũ và có cánh không?

#### item tray_perch
label.en: Climbing perch
label.vi: Cá rô đồng
group: tray_fish
image.brief: Dùng lại hình `q1_perch` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): climbing perch Anabas testudineus live
image.alt.en: A climbing perch in water
image.alt.vi: Cá rô đồng dưới nước
feedback.en: Look at its fins and scales.
feedback.vi: Em nhìn vây và vảy của nó nhé.
> Bài gốc ghi: nếu không có ảnh cá rô đồng còn sống hợp lệ thì đổi sang cá rô phi. Khi đó món này đổi nhãn theo ("Tilapia" · "Cá rô phi"); cá rô phi vẫn sống được ở ao, đầm nước ngọt.
> [CẦN KIỂM] Cá rô đồng sống ở ruộng, ao, đầm lầy nước ngọt.
> `feedback` năm tới bảy từ EN, trỏ bộ phận nhìn thấy (vây, vảy, càng, lông vũ), không gọi tên giỏ.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format: `single_choice` (q1, q2, q4; ba lựa chọn), `true_false` (q3 Đúng, q5 Đúng, q6 Sai). Không `order_sequence`: các nơi của bài không có thứ tự tự nhiên.
> Hình câu `single_choice` là hàng rào tre trung tính (app Explorer ẩn hình câu hỏi khi mọi lựa chọn có hình). Câu nào cũng tự đủ nghĩa khi chỉ nghe.
> Mỗi câu `single_choice` có lựa chọn sai bé đã gặp ở bài trước; đáp án là ảnh bé vừa xem ở Học, không phải ảnh mới duy nhất.

### q1
id: 0b4d7cfe-3fe7-4f8b-b12f-a33a98993c33
format: single_choice
version: 1
dok: 1
prompt.en: Which bird finds food in the swamp?
prompt.vi: Con chim nào kiếm ăn ở đầm lầy?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look at where each bird is standing.
hint.vi: Em nhìn xem mỗi con chim đang đứng ở đâu nhé.
explanation_correct.en: Yes! Long legs help a crane walk in water.
explanation_correct.vi: Đúng rồi! Đôi chân dài giúp sếu lội nước.
explanation_wrong.en: The answer is the crane. Cranes walk in swamps.
explanation_wrong.vi: Đáp án là con sếu. Sếu lội trong đầm lầy.
> dựa trên ô Crane (câu chính "Cranes find food in shallow water.", `fact` "Cranes dance and jump in the swamp!").
> DOK 1: nhớ lại ô "Crane" (câu chính và `fact` "Cranes dance and jump in the swamp!" từ SK-070; trước là ví dụ "walks slowly in the swamp"). Ba con chim khác nhau rõ bằng mắt và khác nền (băng, tuyết, nước nông). Gợi ý trỏ tới nền ảnh, không gọi tên con nào. Nói "giúp", không nói con vật "thay đổi để".
> [CẦN KIỂM] Đôi chân dài giúp sếu lội ở chỗ nước nông.

#### option q1_emperor
correct: false
feedback.en: An emperor penguin lives on cold ice.
feedback.vi: Chim cánh cụt hoàng đế sống trên băng lạnh.
label.en: emperor penguin
label.vi: chim cánh cụt hoàng đế
image.brief: Dùng lại hình `tray_emperor` ở bài `noi-song-tren-trai-dat/nam-cuc`. Từ khoá tìm ảnh (EN): Aptenodytes forsteri
image.alt.en: An emperor penguin on the ice
image.alt.vi: Chim cánh cụt hoàng đế trên băng

#### option q1_crane
correct: true
label.en: crane
label.vi: con sếu
image.brief: Dùng lại hình `explore_crane`. Từ khoá tìm ảnh (EN): Antigone antigone
image.alt.en: A crane in shallow water
image.alt.vi: Con sếu đứng trong nước nông

#### option q1_owl
correct: false
feedback.en: A snowy owl lives in cold, snowy places.
feedback.vi: Cú tuyết sống ở những nơi lạnh, nhiều tuyết.
label.en: snowy owl
label.vi: cú tuyết
image.brief: Dùng lại hình `tray_owl` ở bài `noi-song-tren-trai-dat/bac-cuc`. Từ khoá tìm ảnh (EN): Bubo scandiacus
image.alt.en: A snowy owl on the snow
image.alt.vi: Cú tuyết trên nền tuyết

### q2
id: d6a0a693-8f7a-4269-951f-f759607bb0d3
format: single_choice
version: 1
dok: 1
prompt.en: Which place is wet and muddy?
prompt.vi: Nơi nào ướt và đầy bùn?
> dựa trên ô Mangrove (nhãn "Mangrove", ảnh rễ đước trên bùn ướt) và ô Fiddler crab (câu chính "Fiddler crabs dig holes in the mud.").
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think about where your feet would sink.
hint.vi: Em nghĩ xem chân em sẽ lún xuống ở đâu nhé.
> SK-162 (vòng 2: dòng dựa trên chuyển lên ngay trước `image.brief`, tiền tố đúng): hint cũ "Where do crabs dig their holes?" kết thúc "?" và nêu đáp án (K12); hint mới là cách nghĩ về bùn, không gọi tên nơi nào.
explanation_correct.en: Yes! Mangrove mud is wet and soft.
explanation_correct.vi: Đúng rồi! Bùn rừng ngập mặn ướt và mềm.
explanation_wrong.en: The answer is the mangrove. It is muddy.
explanation_wrong.vi: Đáp án là rừng ngập mặn. Ở đó đầy bùn.
> E2 (content-editor 29/11 tối, nháp AI; SK-082 danh sách E2 #4 bài 4 · q3): câu cũ "Which animal digs holes in the mud?" (còng; ý ba, đã hỏi bốn lần) đổi sang ý một (có nơi ướt và đầy bùn), ý chưa có câu nào hỏi; từ core `mud` ở câu hỏi. Giữ ô q3, `single_choice`, DOK 1, ba lựa chọn. Ba lựa chọn là ba cảnh nơi sống của chủ đề, khác nhau rõ bằng mắt: rừng đước trên bùn (ô Học bài này), sa mạc Xa-ha-ra (bài 7), băng tuyết Bắc Cực (bài 1). Bé chưa học bài 7 vẫn nhận ra cảnh sa mạc bằng mắt (cát vàng, không có nước). Đổi cả câu. Lịch sử, không còn hiệu lực: khoá lúc đó là `q3_mangrove`, `q3_desert`, `q3_ice` (bỏ `q3_sloth`, `q3_seal`, `q3_crab`). Khoá hiện tại của ba lựa chọn là `q2_mangrove`, `q2_desert`, `q2_ice` (SK-177 hoán chỗ câu; content-editor 14/12); manifest đã theo `q2_*`, không còn `q3_*` nào cho câu SC.

#### option q2_mangrove
correct: true
label.en: mangrove
label.vi: rừng ngập mặn
image.brief: Dùng lại hình `explore_mangrove`. Từ khoá tìm ảnh (EN): mangrove forest roots mud Vietnam
image.alt.en: Tangled roots under tall green trees
image.alt.vi: Rễ cây chằng chịt dưới tán cây cao

#### option q2_desert
correct: false
feedback.en: A desert is very dry, with sand.
feedback.vi: Sa mạc rất khô, toàn là cát.
label.en: desert
label.vi: sa mạc
image.brief: Dùng lại hình `explore_sahara` ở bài `noi-song-tren-trai-dat/sa-mac`. Từ khoá tìm ảnh (EN): Sahara sand dunes
image.alt.en: Big sand dunes in the Sahara
image.alt.vi: Những đồi cát lớn ở Xa-ha-ra

#### option q2_ice
correct: false
feedback.en: The Arctic is icy and cold.
feedback.vi: Bắc Cực đầy băng và lạnh giá.
label.en: Arctic ice
label.vi: băng Bắc Cực
image.brief: Dùng lại hình `explore_ice` ở bài `noi-song-tren-trai-dat/bac-cuc`. Từ khoá tìm ảnh (EN): Arctic sea ice
image.alt.en: Sea ice on a cold sea
image.alt.vi: Băng nổi trên biển lạnh

### q3
id: db17966a-04b8-4744-8beb-caaa634c93d1
format: true_false
version: 1
dok: 1
prompt.en: Swamp water is fresh, like a pond.
prompt.vi: Nước đầm lầy là nước ngọt, giống nước ao.
image.brief: [ảnh] Cận cảnh những lá sen xanh trong hồ sen, chỉ thấy lá (không hoa, không con vật, người, chữ, bờ hay nhà); crop 4:3; khác `explore_swamp` (đầm rộng nhìn xa). Ảnh đã chọn: File:Nelumbo_nucifera_leaves_in_Lotus_Pond_(Shinobazu_Pond)_01.jpg (CC BY 4.0). Từ khoá tìm ảnh (EN): lotus leaves lotus pond close up
image.alt.en: Green lotus leaves on still water
image.alt.vi: Lá sen xanh nổi trên mặt nước phẳng lặng
answer: true
hint.en: Think about rain falling on the swamp.
hint.vi: Em nghĩ tới mưa rơi xuống đầm lầy nhé.
explanation_correct.en: Yes! Rain and rivers bring fresh water here.
explanation_correct.vi: Đúng rồi! Mưa và sông mang nước ngọt tới đây.
explanation_wrong.en: This is true. Swamp water is fresh, like rain.
explanation_wrong.vi: Câu này đúng. Nước đầm lầy ngọt như nước mưa.
feedback_false.en: Lotus plants grow in this fresh water.
feedback_false.vi: Cây sen mọc trong làn nước ngọt này.
> dựa trên ô Swamp (câu chính "Swamp water is fresh, like a pond.").
> SK-177 (content-editor 14/12): câu này đổi chỗ với câu SC "Which place is wet and muddy?" (cũ q3, nay q2; hai câu cùng DOK 1, chữ không đổi) để hai câu có đáp án "mangrove" không liền nhau (nay q2 và q4). Khoá lựa chọn của câu SC đổi theo chỗ thành `q2_mangrove`, `q2_desert`, `q2_ice`; khoá ảnh của câu TF này là `q3` (lá sen), câu q6 trỏ `same_as q3`.
> SK-162: hình đổi sang cận cảnh lá sen (hình cũ `explore_swamp` đã ở ô, câu q6 và từ `swamp`, `twice_in_run`); lá sen không làm bằng chứng cho nước ngọt hay mặn.
> DOK 1: nhớ lại câu chính ô "Swamp". Gợi ý trỏ tới cách nghĩ (nước mưa là nước ngọt), không nhắc ô Học. Phản hồi trỏ tới cây sen thấy trong ảnh (bé đã học "sen mọc ở ao" ở *Sinh vật sống ở đâu?* bài năm).
> [CẦN KIỂM] Sen mọc ở nước ngọt; nước đầm lầy ngọt nhờ mưa và sông.

### q4
id: 3d4245af-7b65-406e-abfd-7a219a4e5b73
format: single_choice
version: 1
dok: 2
prompt.en: Which place has salty water?
prompt.vi: Nơi nào có nước mặn?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think about where sea water comes in.
hint.vi: Em nghĩ xem nước biển tràn vào nơi nào nhé.
explanation_correct.en: Yes! Mangroves grow where rivers meet the sea.
explanation_correct.vi: Đúng rồi! Rừng ngập mặn mọc ở nơi sông chảy ra biển.
explanation_wrong.en: The answer is the mangrove. Sea water comes in.
explanation_wrong.vi: Đáp án là rừng ngập mặn. Nước biển tràn vào đó.
> dựa trên ô Mangrove (câu chính "Sea water makes mangrove water salty.") và ô Swamp (câu chính "Swamp water is fresh, like a pond.").
> DOK 2: so ba nơi theo loại nước (mặn, ngọt): đầm lầy (ô Học hôm nay) và ao (chủ đề số một, số hai) đều nước ngọt, nên bé loại được hai nơi. Gợi ý nối với câu w2, không nhắc ô "Mangrove".
> Nhãn VI "rừng ngập mặn" có chữ "mặn"; app chỉ đọc nhãn sau khi bé chọn (luật Explorer số một), nên không lộ đáp án trước. `alt` của đáp án không có chữ "salty". Ba cảnh khác nhau rõ bằng mắt (rễ đước trên bùn; đầm sen rộng; ao nhỏ có bèo và bờ ao).

#### option q4_mangrove
correct: true
label.en: mangrove
label.vi: rừng ngập mặn
image.brief: [ảnh] Rễ cây đước ở mép nước, rễ chống cong xuống mặt nước; không người, thuyền, nhà, chữ, con vật; crop 5:2; khác `explore_mangrove` (rễ trên bùn lúc nước ròng) ở câu q2. Ảnh đã chọn: File:Mangrove_roots_in_the_Laguna_de_La_Restinga.jpg (Wilfredo Rodríguez, CC0). Từ khoá tìm ảnh (EN): mangrove roots water edge
image.alt.en: Curved mangrove roots reaching down
image.alt.vi: Những chiếc rễ đước cong vươn xuống
> SK-162: đổi ảnh đáp án từ `explore_mangrove` sang ảnh mới để q2 và q4 (cũ q3 và q4 liền nhau) không dùng chung một ảnh (`twice_in_run`).

#### option q4_swamp
correct: false
feedback.en: A swamp has fresh water, like rain.
feedback.vi: Đầm lầy có nước ngọt, như nước mưa.
label.en: swamp
label.vi: đầm lầy
image.brief: Dùng lại hình `explore_swamp`. Từ khoá tìm ảnh (EN): freshwater marsh lotus
image.alt.en: A swamp with lotus plants
image.alt.vi: Đầm lầy có cây sen

#### option q4_pond
correct: false
feedback.en: A pond has fresh water for frogs.
feedback.vi: Ao có nước ngọt cho ếch sống.
label.en: pond
label.vi: cái ao
image.brief: Dùng lại hình `q1` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): village pond duckweed bank
image.alt.en: A pond in a village
image.alt.vi: Cái ao ở làng quê

### q5
id: 3291692a-fd65-487c-aca9-5564f2ef8064
format: true_false
version: 2
dok: 2
prompt.en: Mangrove water and swamp water are both salty.
prompt.vi: Nước rừng ngập mặn và nước đầm lầy đều mặn.
image.brief: Dùng lại hình `mudskipper` ở bài `sinh-vat-song-o-dau/noi-song-cua-con-vat`. Từ khoá tìm ảnh (EN): mudskipper on mud Periophthalmus
image.alt.en: A mudskipper by the water
image.alt.vi: Cá thòi lòi bên mép nước
answer: false
hint.en: Think about which water the sea fills.
hint.vi: Em nghĩ xem nước biển tràn vào nơi nào nhé.
explanation_correct.en: Mangrove water is salty. Swamp water is fresh.
explanation_correct.vi: Nước rừng ngập mặn thì mặn. Nước đầm lầy thì ngọt.
explanation_wrong.en: This is false. Only one of them is salty.
explanation_wrong.vi: Câu này sai. Chỉ một trong hai nơi có nước mặn.
feedback_true.en: Rain and rivers fill the swamp.
feedback_true.vi: Mưa và sông làm đầy đầm lầy.
> **SK-162 (10/12): q5 đổi câu hỏi (bump 1 → 2; pm chốt (c)).** Bản cũ "A crocodile can live in a swamp." · "Cá sấu sống được ở đầm lầy." hỏi điều Học không dạy (K10, không ô nào nói cá sấu). Nay so hai ô nước, DOK 2: bé đặt ô Mangrove (mặn) cạnh ô Swamp (ngọt) rồi bác câu "đều mặn". Câu khẳng định, không chữ phủ định; đáp án Sai. `explanation_correct` đứng một mình được cho thẻ "Ý sai → Ý đúng". `feedback_true` (phản hồi khi chọn Đúng) nói ý khác `explanation_correct`: mưa, sông là nguồn nước ngọt. "Only one of them" trong `explanation_wrong` là nhóm từ chỉ số, không phủ định (không dùng "not", "no").
> dựa trên ô Mangrove (câu chính "Sea water makes mangrove water salty.") và ô Swamp (câu chính "Swamp water is fresh, like a pond.").
> Ảnh cá thòi lòi ở kệ Chơi, không phải nơi nước nào: không làm bằng chứng cho phía nào. Hint không nêu nơi nào ("nước biển tràn vào nơi nào"), khác q4 ("Think about where sea water comes in.") một chút: q4 hỏi chọn nơi, q5 hỏi so hai nơi.
> [CẦN KIỂM] Nước rừng ngập mặn là nước mặn hoặc lợ; nước đầm lầy trong bài là nước ngọt (như dòng `[CẦN KIỂM]` ở Ý chính).

### q6
id: 8680f2e4-1836-4f99-934c-907b6d5c9620
format: true_false
version: 1
dok: 2
misconception: swamps_have_no_life
prompt.en: Animals stay away from muddy swamps.
prompt.vi: Con vật tránh xa những đầm lầy đầy bùn.
image.brief: Dùng lại ảnh cận cảnh lá sen của câu q3 bài này (manifest `q6` = `same_as q3`, không phải `explore_swamp`). Từ khoá tìm ảnh (EN): lotus leaves lotus pond close up
image.alt.en: Green lotus leaves on still water
image.alt.vi: Lá sen xanh nổi trên mặt nước phẳng lặng
answer: false
hint.en: Think about the animals you tapped today.
hint.vi: Em nghĩ tới những con vật em vừa chạm hôm nay nhé.
explanation_correct.en: Swamps are full of birds, fish and plants.
explanation_correct.vi: Đầm lầy có rất nhiều chim, cá và cây.
explanation_wrong.en: This is false. Many animals live in swamps.
explanation_wrong.vi: Câu này sai. Rất nhiều con vật sống ở đầm lầy.
feedback_true.en: Cranes and fish find food in swamps.
feedback_true.vi: Sếu và cá kiếm được thức ăn ở đầm lầy.
> dựa trên ô Swamp (`fact` "At night, frogs here sing very loudly."), ô Crane (`fact` "Cranes dance and jump in the swamp!") và ô Fiddler crab (câu chính).
> Câu misconception (`swamps_have_no_life`), bằng hình, DOK 2: bé còn nghĩ "chỗ bùn lầy thì chẳng có gì sống" sẽ chạm ngón cái lên. Bé áp điều đã học (ô "Swamp" với `fact` ếch kêu ban đêm từ SK-070, trước là ví dụ ba; ô "Fiddler crab", ô "Crane", kệ Chơi) để bác câu nói. Câu khẳng định, không có chữ phủ định; chỉ kiểm một việc: con vật có sống ở đầm lầy không.
> Hình là lá sen xanh cận cảnh (cùng ảnh câu q3), không thấy con vật: không làm bằng chứng cho phía nào (cây sen xanh tốt cho thấy nơi này có sự sống, nhưng không phải con vật). SK-179 (content-editor 15/12): chọn hướng B, giữ ảnh và đổi `alt` thành đúng `alt` của q3 để VoiceOver khớp ảnh (trước đọc "đầm lầy có cây sen" trên ảnh lá sen cận cảnh); không chọn hướng A vì `explore_swamp` sẽ lên bốn chỗ trong bài và cùng ảnh ở q4 và q6 cách một câu (`twice_in_run`). Cả hai chữ `alt` đã có clip (q3, `swamp`), nên không cần clip mới. Lá sen xanh tốt không làm bằng chứng cho phía Sai. Gợi ý trỏ tới các con vật bé vừa gặp, không gọi tên con nào.
> `explanation_correct` đứng một mình được cho thẻ "Ý sai → Ý đúng" ở bước Tổng kết: "Animals stay away from muddy swamps." → "Swamps are full of birds, fish and plants." (chữ sửa của key trong `_topic.md`).
> `prompt.vi` sửa 16/11 (tester N3): "đầm lầy lầy lội" lặp âm, nghe vấp; nay "đầm lầy đầy bùn", khớp chữ "muddy" của EN.

## Từ vựng

### swamp
id: 6be7c533-b764-4928-9b52-e7ec7def3d9d
tier: core
term.en: swamp
term.vi: đầm lầy
example.en: Lotus plants grow in the swamp.
example.vi: Cây sen mọc trong đầm lầy.
image.brief: Dùng lại hình `explore_swamp`. Từ khoá tìm ảnh (EN): freshwater marsh lotus
image.alt.en: A swamp with lotus plants
image.alt.vi: Đầm lầy có cây sen

### mud
id: 3408bc97-6b9c-4315-98b6-016da822967e
tier: core
term.en: mud
term.vi: bùn
example.en: Mud is soft, wet and sticky.
example.vi: Bùn mềm, ướt và dính.
image.brief: Dùng lại hình `explore_mangrove` ở bài `sinh-vat-song-o-dau/noi-song-cua-con-vat`. Từ khoá tìm ảnh (EN): mangrove forest roots mud Vietnam
image.alt.en: Mangrove trees in the mud
image.alt.vi: Rừng cây đước trên bùn
> Từ `mud` dùng ảnh rừng đước trên bùn (bảng Hình dùng chung). Từ `mangrove` đã là từ vựng của *Sinh vật sống ở đâu?* bài bốn, nên bài này không có lại.

### fiddler_crab
id: ff007a76-9f51-4a1d-b9da-e786ad6a552e
tier: extra
term.en: fiddler crab
term.vi: con còng
example.en: A fiddler crab waves its big claw.
example.vi: Con còng vẫy chiếc càng to.
image.brief: Dùng lại hình `explore_crab`. Từ khoá tìm ảnh (EN): fiddler crab
image.alt.en: A fiddler crab on the mud
image.alt.vi: Con còng trên bùn
> [CẦN KIỂM] Còng đực vẫy chiếc càng to.

### crane
id: a9e7193c-8f07-4db6-a3fb-90f7a5d8bd88
tier: extra
term.en: crane
term.vi: con sếu
example.en: A crane walks on long legs.
example.vi: Con sếu bước đi trên đôi chân dài.
image.brief: Dùng lại hình `explore_crane`. Từ khoá tìm ảnh (EN): Antigone antigone
image.alt.en: A crane in shallow water
image.alt.vi: Con sếu đứng trong nước nông

## Thưởng

### sarus_crane_card
id: e2c90da2-e822-4dbf-8840-787ca4b427fc
set: animals
rarity: rare
name.en: Sarus crane
name.vi: Sếu đầu đỏ
tag.en: A tall swamp bird
tag.vi: Loài chim cao của đầm lầy
fact.en: It can be as tall as a grown-up.
fact.vi: Sếu đầu đỏ cao gần bằng người lớn.
image.brief: Dùng lại hình `explore_crane`. Từ khoá tìm ảnh (EN): Antigone antigone
image.alt.en: A crane in shallow water
image.alt.vi: Con sếu đứng trong nước nông
> **Lệch `_topic.md`:** `tag.en` đổi "A tall wetland bird" thành "A tall swamp bird". Lý do: mục Tên gọi ghi không dùng chữ "wetland"; chữ mới khớp phụ đề VI "của đầm lầy" và từ `swamp` của bài. Phiên chính sửa dòng bài 4 ở bảng Thẻ thưởng.
> [CẦN KIỂM] Sếu đầu đỏ cao tới khoảng một mét tám, là loài chim bay cao nhất; "cao gần bằng người lớn" đúng với trẻ Việt Nam.
> Bộ `set: animals` đã có (chủ đề số một); sếu đầu đỏ chưa có thẻ. Thẻ không nói "quý hiếm", "sắp tuyệt chủng".

## Ghi chú cho hoạ sĩ

- **Loại hình:** toàn ảnh chụp thật. Không bản đồ, không quả địa cầu. Con vật hoang dã: không chuồng, lưới, vòng chân, người, thuyền, chữ. Không cảnh săn mồi, không con mồi trong mỏ.
- **Ảnh mới (ba):** đầm lầy nước ngọt có sen, cỏ năng, không con vật (`explore_swamp`); con còng đực càng to trên bùn (`explore_crab`); sếu đầu đỏ đứng trong nước nông (`explore_crane`). Cả ba là hình gốc của chủ đề (bảng Hình dùng chung ở `_topic.md`): giữ đúng key, `alt` và truy vấn đầu.
- **Ảnh dùng lại:**
  - *Sinh vật sống ở đâu?* bài bốn: `explore_mangrove` (ô Học, w2, q4, từ `mud`), `mudskipper` (kệ Chơi).
  - Bài này của chủ đề: bài 1 `tray_owl` (q1); bài 2 `tray_emperor` (kệ Chơi, q1), `explore_seal` (q3); bài 3 `tray_gibbon` (w1), `explore_ground` (w1), `explore_trees` (q3), `tray_hornbill` (kệ Chơi).
  - *Gọi tên và nhóm động vật*: `w1` hàng rào tre (hình câu q1, q2, q4 của bài này; câu w1 của bài này là hai ảnh vượn và ếch), `ca-va-luong-cu` `q1` ao làng (q4) và `tray_perch` (kệ Chơi), `dong-vat-co-vu` `tray_dolphin` (kệ Chơi).
  - *Hô hấp* (Discoverer): `tray_egret` (kệ Chơi).
  - Bài 1 chủ đề này: không còn ảnh cá sấu (SK-162: q5 đổi sang so nước; q5 dùng lại `mudskipper`).
- **`alt` khác ở chỗ dùng lại:** w1_gibbon ("A gibbon with long arms") và q3_crab ("A fiddler crab with one big claw"), để `alt` của đáp án không chứa chữ câu hỏi; tray_mudskipper ("A mudskipper by the water", 16/11), để khớp ảnh thật. Ảnh vượn bài 3 nên thấy rõ đôi tay; nếu không, báo để sửa `alt`.
- **Một ảnh, nhiều khung:** con còng và con sếu dùng ở khung vuông (Học, kệ Chơi, thẻ) và thẻ ba lựa chọn rất ngang 5:2 (q1, q3; bài 6 còn dùng con còng). Chọn ảnh ngang có khoảng trống quanh con vật; làm mục riêng có `crop` riêng cho từng khung.
- **Ảnh khó:**
  - sếu đầu đỏ: Commons khoảng mười ba ảnh qua luật (`sarus crane wetland`), ảnh Việt Nam hiếm; ảnh Ấn Độ, Campuchia dùng được nếu không ghi tên nơi; tránh ảnh có vòng chân, ảnh trong vườn chim;
  - đầm lầy nước ngọt: Tràm Chim khoảng bảy ảnh; phải khác rõ ảnh ao làng (cùng câu q4) và không thấy con vật; ảnh phải trông **xanh tốt, nhiều cây đang sống** (lá sen, cỏ năng dày), không phải bãi bùn trơ hay nước đục vắng vẻ, vì ảnh gốc từng là hình câu q6 (nay q6 dùng lá sen cận cảnh, SK-179; yêu cầu "xanh tốt" vẫn đúng cho cả hai ảnh) ("Animals stay away from muddy swamps.", đáp án Sai) và không được làm bằng chứng cho phía sai (tester n3, 16/11);
  - con còng: khoảng chín ảnh; chọn con đực thấy rõ càng to, không có tay người cầm;
  - cá rô đồng (dùng lại): bài gốc ghi có thể phải đổi sang cá rô phi; khi đó báo để đổi nhãn món Chơi.
- **Đầm lầy (xong 16/11):** ảnh đã chọn là đầm sen nước ngọt ở Mỹ, xanh tốt, không thấy con vật; Tràm Chim, Láng Sen không có ảnh dùng được, `brief` đã bỏ "ở châu Á".
- **Màu:** Học: rừng ngập mặn `nau_dat`, đầm lầy `cham`, con còng `vang_hoe`, con sếu `gi_dong`. Giỏ (SK-071, 29/11): chim `gi_dong`, cá `cham`, cua `vang_hoe` (như ba nhóm khay cũ; nhóm `limit` `do_son` bỏ).
- **Màn giỏ (SK-071 bước 2):** "Bird" là con cò bay trên bãi cỏ (ảnh thẻ cò cũ; thẻ: con sếu), "Fish" là cá chép bơi của *Gọi tên và nhóm động vật* bài hai (thẻ: cá thòi lòi, cá rô đồng), "Crab" là cua đá ló ra từ khe đá của *Đại dương* bài 7 (Discoverer; từ 29/11 chiều, thay cua đồng trên bùn vì giống thẻ con còng; thẻ: con còng). Khung vuông `tray_item`: cò thấy rõ đôi cánh, cá chép thấy cả con và vây, cua đá thấy càng và mắt. Mục ảnh `tray.tray_egret` của bài này đổi thành mục giỏ `tray.tray_bird` (cùng ảnh); `tray.tray_dolphin`, `tray.tray_hornbill`, `tray.tray_emperor` của bài này không còn chỗ nào trỏ tới (khoá gốc ở bài khác còn nguyên).
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; chốt sau khi phiên chính chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `ho-hap/tray_egret` cò bay | giỏ "Bird" | 1 (thẻ cũ thành ảnh giỏ) |
  | `goi-ten…/explore_fish` cá chép | giỏ "Fish" | 1 |
  | `dai-duong/bo-bien-va-vung-trieu` `tray_crab` cua đá (Discoverer, chép mục) | giỏ "Crab" | 1 |
  | `mudskipper` cá thòi lòi | thẻ | 1 |
  | `goi-ten…/tray_perch` cá rô đồng | thẻ | 1 |
  | `explore_crab` con còng | ô Học, thẻ, q3_crab, từ `fiddler_crab` | 4 (quá luật 7 từ trước, không do giỏ; SK-077) |
  | `explore_crane` con sếu | ô Học, thẻ, q1_crane, từ `crane`, thẻ thưởng | 5 (quá luật 7 từ trước; SK-077) |
  | `explore_mangrove` | ô Học, w2, từ `mud` (q4 và q2 dùng ảnh khác, SK-162) | 3 trong bài này (ảnh gốc ở bài này; bài *Sinh vật sống ở đâu?* dùng lại ở bài khác) |
  | `explore_swamp` | ô Học, q4_swamp, từ `swamp` | 3 (SK-179: q3 và q6 dùng ảnh lá sen cận cảnh; hết vượt luật 7; bài 5 w1 và bài 8 dùng lại ở bài khác) |
  | ảnh lá sen cận cảnh (khoá `q3`) | q3, q6 | 2 |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (swamp, mud). Chơi `sort_into_groups` (SK-071 bước 2): ba giỏ (`tray_bird`, `tray_fish`, `tray_crab`, theo thứ tự mở), bốn thẻ (một, hai, một), không món bẫy. Khởi động `single_choice` (w1, hai lựa chọn), `true_false` (w2 Đúng). Quiz `single_choice` (q1, q2, q4; ba lựa chọn), `true_false` (q3 Đúng, q5 Đúng, q6 Sai). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`swamps_have_no_life`). Không có `labels` ở câu `true_false`.
- **Thứ tự lựa chọn trong file** (theo bảng ở `_topic.md`; app xáo trên màn, SK-047): w1 đáp án ở chỗ một, q1 chỗ hai, q2 chỗ ba, q4 chỗ một.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Bird" mở; chạm Con sếu → giỏ đóng, giỏ "Fish" mở; chạm Con còng → thẻ về kệ, đọc `feedback` ("Look at its big claw and hard shell."); chạm Cá thòi lòi, Cá rô đồng → giỏ đóng, giỏ "Crab" mở; chạm Con còng → `done` và mũi tên sang Quiz.
- **Khởi động trỏ sang bài khác:** w1 → `noi-song-tren-trai-dat/rung-mua-nhiet-doi` (bài 3 phải có id trước khi chạy `ids` bài này); w2 → `sinh-vat-song-o-dau/noi-song-cua-cay` (đã có id).
- **Từ EN có thể ngoài Starters/Movers:** mangrove, swamp, muddy, mud, sticky, fiddler crab, claw, crane, egret, gibbon, branch, poison dart frog, lotus, grass roots, emperor penguin, snowy owl, sloth, seal, hornbill, dolphin, climbing perch, mudskipper, shallow, fresh, salty, rivers. Nghe thử giọng EN đọc "fiddler crab", "mudskipper", "egret"; giọng VI đọc "con còng", "sếu đầu đỏ".
