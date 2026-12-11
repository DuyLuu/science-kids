---
id: baf22580-38f8-4407-99e4-6f130b311680
topic: trai-dat-dang-nong-len
slug: nang-luong-tu-gio
order: 6
stage: core
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: feedback_loop
---

## Tiêu đề
en: Energy from the wind
vi: Năng lượng từ gió
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (bài 6).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-110, ngày 05/12/2026 (người B, soạn bài 5–8). Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can explain how sunlight makes wind, and how wind carries energy.
vi: Em giải thích được nắng tạo ra gió thế nào, và gió mang năng lượng ra sao.
> Góc tự nhiên (pm 05/12): gió là không khí chuyển động mang năng lượng; cây và con vật dùng gió (hạt bay, phấn hoa, chim lượn); gió sinh ra vì nắng sưởi Trái Đất không đều; gió thổi trên khắp hành tinh (gió mậu dịch); gió không cạn. Tua-bin gió chỉ là **một** ví dụ ở đoạn năm (một câu, một ảnh, không logo, không tả cấu tạo).
> Điều tích cực: gió không cạn, còn nắng là còn gió.
> **Ranh giới G4 với Scientist *Khí hậu trên Trái Đất* bài 4 *Gió mùa*:** bài ấy đã dạy "đất nóng nhanh hơn biển" và "khí ấm bốc lên trên đất, khí ẩm từ biển tràn vào" cho riêng gió mùa (vòng theo mùa). Bài này chỉ ôn ý đó ở Khởi động w1, rồi mở rộng thành luật chung cho mọi ngọn gió (nắng sưởi không đều), vòng không khí đầy đủ (lên cao nguội, chìm xuống), gió trên cả hành tinh, và năng lượng. Không lặp sơ đồ đất–biển, không lặp câu hỏi "nếu đất và biển ấm như nhau".
> G5: bồ công anh, cỏ, lúa, thông, đại bàng, cò (khắp thế giới), đại dương; không ví dụ chỉ của Việt Nam.

## Ý chính
1.en: A breeze rocks branches, because moving air carries energy.
1.vi: Làn gió nhẹ lay cành cây, vì không khí chuyển động mang năng lượng.
2.en: Bare ground warms faster than water, so warm air rises.
2.vi: Đất trống nóng lên nhanh hơn nước, nên khí ấm bốc lên.
3.en: The Sun keeps making wind, so wind does not run out.
3.vi: Mặt Trời cứ tạo ra gió, nên gió không cạn.
> Từ cụ thể tới trừu tượng: điều em thấy gió làm → vì sao có gió → gió không cạn. Câu EN chín, mười, mười một từ; không thuật ngữ nào trong ý chính (K8). Câu đầu mỗi đoạn là câu ý chính (đoạn một, ba, năm) hoặc điều quen (đoạn hai, bốn).
> Ghép ý chính với **câu đầu** đoạn đọc (dev chạy `validate --key-points` và dán bảng): ý một ↔ đoạn một, ý hai ↔ đoạn ba, ý ba ↔ đoạn năm (câu đầu đoạn trùng nguyên câu ý, bỏ `**`). Đoạn một đổi câu đầu thành "A breeze rocks branches and ripples a pond" (ý một nối bằng "because…"); ý hai không còn nói "cool air rushes in": đoạn ba có câu ấy ở câu ba. Đoạn hai (sinh vật dùng gió), đoạn bốn (gió trên cả hành tinh) là ví dụ. Ô ghép `[1,3,5]` không đổi; dev chạy lại `--key-points` vì chữ ý đổi. → ios-dev nếu gap đổi.
> K1–K16 (SK-156, 10/12): bậc viết lại chữ; trước trượt khoảng 6/16 (K1, K5, K6, K14 = 6, K15, ký tự đoạn) → sau 0/16 (tự chấm); K14 = 4 (uneven, soar, trade wind, wind turbine; bỏ `gust`, và đoạn ba in đậm `uneven` thay cho `unevenly`).
> Soát K3, K5, K8, K10, K13: K3 `soar` sau câu tả, `uneven` sau "Bare ground warms faster than water", `wind turbines` sau "Big blades spin in the wind…"; K5 đoạn năm đáp lại câu trục; K8 ba ý không có thuật ngữ; K10 xem dòng `> dựa trên` ở Quiz; K13 có "because", "so".

## Khởi động

> Hai câu `true_false`, DOK một: w1 ôn Scientist *Khí hậu trên Trái Đất* bài 4 (đất nóng lên nhanh hơn biển; nền cho đoạn ba), w2 ôn bài 5 (nắng là năng lượng tái tạo; nền cho đoạn năm), đáp án Sai. Giãn cách: bài 5 khoảng một ngày; *Khí hậu* khoảng năm tuần.

### w1
id: ca255d48-abca-4436-8adb-87c97d0131d2
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: khi-hau-tren-trai-dat/gio-mua
prompt.en: On a sunny day, sand heats up faster than the sea beside it.
prompt.vi: Ngày nắng, cát nóng lên nhanh hơn nước biển bên cạnh.
image.brief: Dùng lại hình `read_p2` ở bài `khi-hau-tren-trai-dat/gio-mua`. Từ khoá tìm ảnh (EN): empty sandy beach calm sea midday sun
image.alt.en: Sunny sand beside a calm blue sea
image.alt.vi: Bãi cát nắng bên mặt biển xanh lặng
answer: true
hint.en: Think about walking barefoot from the beach into the water at noon.
hint.vi: Em nghĩ tới lúc đi chân trần từ bãi cát xuống nước vào buổi trưa.
explanation_correct.en: Yes. Land warms up and cools down faster than water.
explanation_correct.vi: Đúng rồi. Đất liền nóng lên và nguội đi nhanh hơn nước.
explanation_wrong.en: It is true. By noon the sand is hot, but the sea still feels cool.
explanation_wrong.vi: Câu này đúng. Tới trưa cát đã nóng, mà nước biển vẫn còn mát.
feedback_false.en: The sea takes a long time to warm up. Hot sand warms much faster.
feedback_false.vi: Nước biển cần rất lâu mới ấm lên. Cát nóng lên nhanh hơn nhiều.
> `alt` chép đúng chỗ gốc (*Khí hậu* bài 4 `read_p2`). Ý "đất nóng nhanh hơn biển" là của bài ấy; câu hỏi ở đây chỉ ôn, không dạy lại (G4).

### w2
id: 8220bc9d-7d06-4d5c-88fc-7e2ee29623bf
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: trai-dat-dang-nong-len/nang-luong-tu-anh-nang
prompt.en: Sunlight can run out in a few hundred years.
prompt.vi: Ánh nắng có thể cạn kiệt chỉ sau vài trăm năm.
image.brief: Dùng lại hình `read_p1` ở bài `trai-dat-dang-nong-len/nang-luong-tu-anh-nang`. Từ khoá tìm ảnh (EN): morning sunlight meadow dew sunrise
image.alt.en: Morning sunlight shining across a dewy meadow
image.alt.vi: Nắng sớm chiếu qua đồng cỏ đọng sương
answer: false
hint.en: Think about how long the Sun will keep shining.
hint.vi: Em nghĩ xem Mặt Trời còn chiếu sáng bao lâu nữa.
explanation_correct.en: Sunlight does not run out, because the Sun keeps shining every day.
explanation_correct.vi: Ánh nắng không cạn, vì ngày nào Mặt Trời cũng chiếu sáng.
explanation_wrong.en: It is false. Sunlight is renewable: the Sun keeps shining every day.
explanation_wrong.vi: Câu này sai. Ánh nắng là năng lượng tái tạo: ngày nào Mặt Trời cũng chiếu sáng.
feedback_true.en: Coal, oil and gas can run out. The Sun keeps shining.
feedback_true.vi: Than, dầu mỏ và khí đốt thì có thể cạn. Mặt Trời vẫn cứ chiếu sáng.
> `explanation_correct` đứng một mình (thẻ ôn, câu đáp án Sai), mười hai từ. Ảnh mượn thành ba chỗ tính theo bài 5 (đoạn một, từ `renewable`) cộng một chỗ ở bài này; luật 7 đếm trong một bài.

## Đọc

> Câu hỏi trục: Can the wind run out? · Gió có thể cạn không?
> (J, 10/12, SK-156) Viết lại chữ cả năm đoạn. Câu EN ≤ 12 từ (dài nhất 12). Ký tự EN/VI (đếm tay, bỏ `**`, `{…}`): p1 181/~205 · p2 171/~170 · p3 214/~215 · p4 214/~215 · p5 192/~190; đều ≤ 245, không đoạn nào EN > 235 khi VI ≥ 235. Câu hỏi dẫn: `stop.question` (đoạn hai) và đoạn ba trả lời. Số trong đoạn: đoạn một không có số, đoạn năm không có số (K16).
> Mạch: gió làm được việc (cỏ, sóng, cát) → sinh vật dùng gió (hạt, phấn hoa, chim lượn trên khí ấm) → vì sao có gió: nắng sưởi không đều, khí ấm bốc lên, khí mát ùa vào → gió trên cả hành tinh: gió mậu dịch → gió không cạn, tua-bin là một ví dụ.
> Dừng lại nghĩ sau đoạn hai: vì sao khí ấm bốc lên; đoạn ba trả lời. Không chấm (D6).
> Từ in đậm: soar (đoạn hai, `**soar**`); uneven (đoạn ba, `**uneven**` đúng dạng từ vựng, không còn `unevenly`); trade wind (đoạn bốn, `**trade winds**{trade_wind}`); wind turbine (`extra`, đoạn năm, `**wind turbines**{wind_turbine}`). `gust` bỏ (K14: từ không cần cho ý chính; `breeze` không in đậm vì là từ core của Discoverer *Nước đổi dạng* bài 2).
> Hình: ba ảnh thật (lau sậy rạp theo gió; cò trắng sải cánh lượn; tua-bin gió trên đồi cỏ, không logo) và hai hình giấy cắt (cánh đồng và hồ với dải khí; vành đai gió quanh xích đạo không bản đồ).

### read
id: b45f0658-2136-4a3e-8fa1-7f0574d6c0a4
type: read_passage
version: 1
stop.after: 2
stop.question.en: Storks soar on air rising from sunny ground. Why does that air rise?
stop.question.vi: Cò lượn trên luồng khí bốc lên từ mặt đất đầy nắng. Vì sao luồng khí ấy bốc lên?

#### paragraph read_p1
text.en: A breeze rocks branches and ripples a pond. Wind is invisible, but people see its work. Wind is moving air, and that air carries energy. A strong wind can bend trees and lift sand.
text.vi: Làn gió nhẹ lay cành cây và làm mặt ao gợn sóng. Gió vô hình, nhưng người ta thấy được việc gió làm. Gió là không khí chuyển động, và không khí ấy mang năng lượng. Gió mạnh có thể làm cây nghiêng và cuốn cát lên.
image.brief: [ảnh] Một bãi lau sậy hay cỏ cao bông trắng rạp nghiêng về một phía theo gió, trời xanh có mây trắng trôi; không người, không đường, không cột điện, không chữ. Commons CC0 hay CC BY. Cắt khung 3:2 (khung `read_paragraph`). Từ khoá tìm ảnh (EN): tall grass reeds bending wind
image.alt.en: Tall reeds bending over in the wind
image.alt.vi: Lau sậy cao rạp nghiêng theo gió
> [CẦN KIỂM] Gió mạnh nâng được cát, bụi lên cao (bão cát). Nguồn (chưa mở): Met Office, "What is wind?"; NOAA SciJinks, "What causes wind?".

#### paragraph read_p2
text.en: Dandelion seeds ride the wind to new places. Wind carries pollen from grasses, rice and pine trees. Eagles and storks ride rising warm air without flapping. They **soar**.
text.vi: Hạt bồ công anh cưỡi gió tới nơi mới. Gió mang phấn hoa của cỏ, lúa và cây thông. Đại bàng và cò cưỡi luồng khí ấm bốc lên mà không vỗ cánh. Chúng bay lượn.
image.brief: [ảnh] Một con cò trắng sải rộng hai cánh lượn trên trời xanh, chụp từ dưới lên, thấy rõ cánh duỗi thẳng; không người, không dây điện, không vòng chân có chữ, không chữ. Commons CC0 hay CC BY. Cắt khung 3:2. Từ khoá tìm ảnh (EN): white stork soaring wings spread blue sky
image.alt.en: A white stork soaring with its wings spread wide
image.alt.vi: Con cò trắng sải rộng cánh bay lượn
> [CẦN KIỂM] Cò trắng, đại bàng, kền kền lượn vòng trên luồng khí nóng bốc lên (thermal) để bay cao mà ít vỗ cánh. Lúa, cỏ, thông thụ phấn nhờ gió. Nguồn (chưa mở): Royal Society for the Protection of Birds (RSPB), "White stork"; National Geographic, "Thermals"; Encyclopaedia Britannica, "Pollination". Phát tán hạt nhờ gió đã học ở Discoverer *Cây sống thế nào?* bài 7; ở đây chỉ là ví dụ năng lượng gió.

#### think read_think_light
label.en: Warm air is lighter
label.vi: Khí ấm nhẹ hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `riseThink` khung tròn nền kem: một mảng đất nâu sáng nắng, phía trên vài dải khí màu kem cam cong nhẹ lên trời. Ba lựa chọn cùng khung tròn, cùng mảng đất. Không mũi tên, không chữ.
image.alt.en: Warm ribbons of air curling up from sunny ground
image.alt.vi: Những dải khí ấm uốn lên từ mặt đất đầy nắng

#### think read_think_trees
label.en: Trees push it up
label.vi: Cây đẩy nó lên
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung tròn: cùng mảng đất, một hàng cây đang lay cành, phía trên có vài dải khí. Không mũi tên, không chữ.
image.alt.en: A row of swaying trees under ribbons of air
image.alt.vi: Hàng cây lay cành dưới những dải khí

#### think read_think_birds
label.en: Birds pull it up
label.vi: Chim kéo nó lên
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung tròn: cùng mảng đất, hai con chim vỗ cánh phía trên những dải khí. Không mũi tên, không chữ.
image.alt.en: Two birds flapping above ribbons of air
image.alt.vi: Hai con chim vỗ cánh phía trên những dải khí
> Ba hình là kết quả, không chấm; đoạn ba trả lời ("becomes lighter"). Lựa chọn "Trees push it up" gợi ý sai `trees_make_wind` để câu q6 bắt lại. Câu hỏi hai câu, tám và năm từ; lựa chọn dài nhất bốn từ.

#### paragraph read_p3
text.en: Bare ground warms faster than water, so warm air rises. Warm air is lighter, and high up it cools and sinks. Cooler air flows in to take its place. Because the Sun's warming is **uneven**, air keeps moving. That flow of air is wind.
text.vi: Đất trống nóng lên nhanh hơn nước, nên khí ấm bốc lên. Khí ấm nhẹ hơn, và trên cao nó nguội đi rồi chìm xuống. Khí mát hơn tràn vào thế chỗ. Vì nắng sưởi không đều, nên không khí cứ chuyển động. Dòng không khí ấy là gió.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `fieldLake` khung 3:2 (khung `read_paragraph`) nền kem: bên trái một cánh đồng trống màu nâu vàng dưới Mặt Trời vàng hoe; bên phải một mặt hồ xanh thẫm và một dải rừng xanh; phía trên cánh đồng vài dải khí kem cam cong lên trời (có bản mờ chỉ chiều); sát mặt đất vài dải khí xanh nhạt đi từ phía hồ sang phía cánh đồng (có bản mờ chỉ chiều); một con cò nhỏ lượn tròn trên cao. Khác sơ đồ đất–biển của *Khí hậu* bài 4 (hồ và rừng, không biển, không mưa). Không mũi tên, không chữ, không số.
image.alt.en: Warm air rising over a field, cool air flowing in
image.alt.vi: Khí ấm bốc lên trên cánh đồng, khí mát tràn vào
> [CẦN KIỂM] Gió sinh ra do chênh lệch áp suất, mà chênh lệch áp suất phần lớn do Mặt Trời sưởi bề mặt không đều; khí ấm nở ra, nhẹ hơn (khối lượng riêng nhỏ hơn), bốc lên; khí mát nặng hơn tràn vào. Đất trống, cát nóng nhanh hơn nước và rừng. Nguồn (chưa mở): NOAA SciJinks, "What causes wind?"; Met Office, "What is wind?"; National Geographic Education, "Wind". Chữ cho trẻ nói "lighter", không nói "áp suất".

#### paragraph read_p4
text.en: The same thing happens across the whole planet. Near the equator, strong sunshine heats the air, and it rises. Cooler air flows in from the north and south. These flows become steady **trade winds**{trade_wind}, like rivers of air.
text.vi: Điều ấy cũng diễn ra trên khắp hành tinh. Gần xích đạo, nắng mạnh làm không khí nóng lên và bốc lên. Khí mát hơn tràn tới từ phía bắc và phía nam. Các dòng khí ấy thành gió mậu dịch thổi đều, như những dòng sông không khí.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `tradeBelt` khung 3:2 (khung `read_paragraph`) nền chàm sẫm: quả cầu Trái Đất bằng bộ mảnh chung của Discoverer #7 (biển xanh, vài mảng đất xanh lá tròn méo không giống châu lục thật nào, vài dải mây trắng), một dải mây trắng dày quanh giữa quả cầu (xích đạo); hai bên dải mây, vài dải gió kem mảnh hơi cong, đi từ phía trên và phía dưới chéo về dải giữa (có bản mờ phía sau chỉ chiều); một chiếc thuyền buồm nhỏ xíu trên biển. Không châu lục thật, không bản đồ, không bờ biển thật, không mũi tên, không chữ.
image.alt.en: Steady winds blowing towards the cloudy middle of Earth
image.alt.vi: Gió thổi đều về phía dải mây giữa Trái Đất
> Sơ đồ Trái Đất từ vũ trụ: theo ngoại lệ Discoverer #7 (TEMPLATE mục Hình ở bài Scientist); người A ghi vào Quy ước hình của `_topic.md` và hỏi PM nếu chưa có. Phương án dự phòng nếu PM không cho: mặt biển nhìn ngang, thuyền buồm căng gió dưới dải mây xa (không quả cầu).
> [CẦN KIỂM] Gió mậu dịch: khí ở vùng xích đạo nóng bốc lên, khí từ khoảng ba mươi độ vĩ bắc và nam tràn về, lệch hướng do Trái Đất quay (hiệu ứng Coriolis), thành gió đông bắc ở nửa bắc và đông nam ở nửa nam; thuyền buồm từ thế kỷ mười lăm dùng gió này vượt Đại Tây Dương. Nguồn (chưa mở): NOAA Ocean Service, "What are the trade winds?"; Met Office, "Global circulation patterns". Không nói tên nhà thám hiểm (G2). (J vòng 2) Đoạn bốn bỏ "As Earth spins" (K4: ý trừu tượng) và thêm so sánh quen "like rivers of air" (gió thổi đều thành dòng, như dòng sông). [CẦN KIỂM] so sánh đơn giản hoá, không nói lực Cô-ri-ô-lít; nguồn NOAA Ocean Service, Met Office (chưa mở).

#### paragraph read_p5
text.en: The Sun keeps making wind, so wind does not run out. As long as the Sun shines, the air keeps moving. Big blades spin in the wind to make electricity. People call these machines **wind turbines**{wind_turbine}.
text.vi: Mặt Trời cứ tạo ra gió, nên gió không cạn. Còn nắng thì không khí còn chuyển động. Những cánh quạt lớn quay trong gió để làm ra điện. Người ta gọi các máy ấy là tua-bin gió.
image.brief: [ảnh] Ba hay bốn tua-bin gió trắng đứng trên đỉnh một dải đồi cỏ khô vàng nâu, trời có mây, chụp từ xa để tua-bin nhỏ và không đọc được chữ hay logo nào trên thân; không người, không xe, không đường lớn, không nhà máy, không chữ. Commons CC0 hay CC BY. Cắt khung 3:2. Từ khoá tìm ảnh (EN): wind turbines hilltops distant
image.alt.en: White wind turbines on the tops of hills
image.alt.vi: Những tua-bin gió trắng trên đỉnh đồi
> Một ví dụ máy duy nhất của bài (một câu, một ảnh), không tả cấu tạo tua-bin (ngoài phạm vi SK-110). Ảnh chụp xa để không lộ logo (tiêu chí nghiệm thu SK-110). Bản cũ có "Today… on breezy hills and out at sea… no smoke at all" bỏ để giữ ký tự; ý "không khói" không còn ở chữ nào.
> [CẦN KIỂM] Gió có nhờ nắng nên còn Mặt Trời là còn gió; cánh quạt quay trong gió để làm ra điện. Không có số trong đoạn. Nguồn (chưa mở): Met Office, "What is wind?"; NOAA SciJinks, "What causes wind?".

### new_words
id: 578df3ed-e291-4074-b233-0eaad0cd2636
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: soar, uneven, trade_wind

## Chơi

> Ráp hình `arrange_board` / `cycle` (khớp `thinking_tool: feedback_loop`): vòng không khí trên cánh đồng đầy nắng. Năm ô, ô một đặt sẵn (nắng sưởi ấm mặt đất), bé đặt bốn thẻ (khí ấm bốc lên → lên cao khí nguội đi → khí mát chìm xuống → gió thổi sát mặt đất → về ô một). Có hình nền. Không nhãn mũi tên. Chế độ `check_all`.
> Bậc 2 (`cycle` có mốc, bảng SK-081 cột Scientist). Đào sâu đoạn ba thành một vòng khép kín (đoạn đọc chỉ nói nửa dưới của vòng). Khác vòng của *Khí hậu* bài 4 (vòng mùa của gió mùa: hè gió từ biển, mưa, đông gió từ đất): vòng này là một vòng không khí trong một buổi nắng, ở bất cứ đâu.
> Năm thẻ vuông giấy cắt cùng nền cánh đồng và trời (một kiểu hình). Nhãn thẻ: EN dài nhất mười chín ký tự ("Sun warms the ground"), VI dài nhất hai mươi ("Nắng sưởi ấm mặt đất", "Lên cao khí nguội đi", "Gió thổi sát mặt đất"); từ EN dài nhất sáu ký tự ("ground"). Không trùng câu Quiz.
> Kề nhau: bài 5 `row`, bài 7 `axis`.

### arrange
id: 56023de1-70f8-4735-abd9-35a88167ac39
type: arrange_board
version: 1
layout: cycle
prompt.en: Close the loop of moving air over a sunny field.
prompt.vi: Em khép kín vòng không khí chuyển động trên cánh đồng đầy nắng.
fixed: arrange_s1
background_image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `airRing` khung 5:6: nền một cánh đồng nâu vàng ở dưới, trời xanh nhạt ở trên, Mặt Trời vàng hoe ở góc trên; giữa khung một vòng năm chỗ trống tròn màu kem đặt đều. Không mũi tên (app vẽ mũi tên), không chữ.
background_image.alt.en: A sunny field with a ring of five empty spaces
background_image.alt.vi: Cánh đồng đầy nắng với một vòng năm chỗ trống
messages.start.en: The ground is warm. What does the air above it do?
messages.start.vi: Mặt đất đã ấm. Không khí phía trên làm gì?
messages.done.en: Yes! The Sun keeps this loop turning, and the wind keeps blowing.
messages.done.vi: Đúng rồi! Mặt Trời giữ cho vòng này quay, và gió cứ thổi mãi.

#### slot arrange_s1
answer: arrange_warm

#### slot arrange_s2
answer: arrange_rise

#### slot arrange_s3
answer: arrange_cool

#### slot arrange_s4
answer: arrange_sink

#### slot arrange_s5
answer: arrange_wind

#### card arrange_sink
label.en: Cool air sinks
label.vi: Khí mát chìm xuống
image.brief: [hình vẽ] Giấy cắt style E (SK-110), thẻ vuông nền trời xanh nhạt và cánh đồng mẫu `airCards`: vài dải khí xanh nhạt đi xuống từ trên cao, có bản mờ phía trên chỉ chiều. Năm thẻ cùng nền, cùng khung, cùng màu dải khí (kem cam là ấm, xanh nhạt là mát). Không mũi tên, không chữ.
image.alt.en: Pale blue ribbons of air coming down
image.alt.vi: Những dải khí xanh nhạt đi xuống
feedback.en: Air that cools up high sinks. Where did this air cool?
feedback.vi: Khí nguội trên cao thì chìm xuống. Khí này đã nguội ở đâu?

#### card arrange_wind
label.en: Wind blows in low
label.vi: Gió thổi sát mặt đất
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng thẻ: sát mặt cánh đồng, vài dải khí xanh nhạt đi ngang, cỏ nghiêng theo, có bản mờ phía sau chỉ chiều. Không mũi tên, không chữ.
image.alt.en: Pale ribbons of air sweeping low over the grass
image.alt.vi: Dải khí xanh nhạt lướt sát mặt cỏ
feedback.en: This wind fills the space left by rising air. What comes just before?
feedback.vi: Gió này lấp chỗ trống do khí bốc lên để lại. Ngay trước đó là gì?

#### card arrange_warm
label.en: Sun warms the ground
label.vi: Nắng sưởi ấm mặt đất
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng thẻ: Mặt Trời vàng hoe, vài dải nắng mảnh chiếu xuống cánh đồng, mặt đất ngả màu cam ấm. Không dải khí, không mũi tên, không chữ.
image.alt.en: Sunbeams warming a brown field
image.alt.vi: Tia nắng sưởi ấm cánh đồng nâu

#### card arrange_rise
label.en: Warm air rises
label.vi: Khí ấm bốc lên
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng thẻ: vài dải khí kem cam cong lên từ mặt đất ấm, có bản mờ phía dưới chỉ chiều. Không mũi tên, không chữ.
image.alt.en: Orange ribbons of warm air curling upwards
image.alt.vi: Dải khí ấm màu cam uốn lên trên
feedback.en: Warm air gets lighter. Which way does it go?
feedback.vi: Khí ấm nhẹ đi. Nó đi về phía nào?

#### card arrange_cool
label.en: Air cools up high
label.vi: Lên cao khí nguội đi
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng thẻ: trên cao, vài dải khí đổi màu dần từ kem cam sang xanh nhạt, đi ngang dưới một đám mây trắng nhỏ. Không mũi tên, không chữ.
image.alt.en: High air ribbons turning from orange to blue
image.alt.vi: Dải khí trên cao đổi từ màu cam sang xanh
feedback.en: Warm air rises. What happens to it up high?
feedback.vi: Khí ấm bốc lên. Lên tới trên cao thì nó thế nào?
> Thẻ trong file không theo thứ tự đúng. Thẻ ô mốc `arrange_warm` không có `feedback`. `feedback` nói ý của chính thẻ, không nói ô số mấy. `prompt` mười từ; `start` mười từ (năm mươi ký tự); `done` mười hai từ (sáu mươi bốn ký tự EN, khoảng sáu mươi ba VI); `feedback` dài nhất `arrange_rise` (bảy mươi hai ký tự EN), `arrange_wind` (bảy mươi mốt). Dưới bảy mươi tám EN, một trăm VI.
> [CẦN KIỂM] Vòng đối lưu: khí ấm bốc lên, lên cao giãn nở và nguội đi, chìm xuống ở chỗ khác, thổi sát mặt đất về chỗ nóng (như gió đất–biển, gió hồ). Nguồn như đoạn ba. Vòng giản lược, không nói áp suất.

## Quiz

> Hình tư duy: feedback_loop (lộ trình ở `_topic.md`).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Năm format: `single_choice` bốn lựa chọn (q1, q5), `true_false` (q2; q6 lời Na), `fill_blank_bank` (q3, câu Từ mới), `multi_choice` (q4, bốn lựa chọn, **một** đáp án đúng). Một câu misconception: q6 `trees_make_wind` (thêm vào `_topic.md`).
> Dãy format sc · tf · fbb · mc · sc · tf (khác bài 5: tf · sc · fbb · mc · sc · tf).
> Kiểu hình: q2, q6 ảnh thật (một hình mỗi câu); q1, q3, q4, q5 toàn giấy cắt.

### q1
id: 3a9dc354-8143-4776-b8d9-b8f443ef01f4
format: single_choice
version: 1
dok: 1
prompt.en: What is wind?
prompt.vi: Gió là gì?
image.brief: [hình vẽ] Giấy cắt style E (SK-110), khung ngang nền kem: một ngọn đồi cỏ có một cây đơn độc dưới trời xanh nhạt, không dải khí, không mây, không mưa. Không mũi tên, không chữ.
image.alt.en: A grassy hill with one tree under a pale sky
image.alt.vi: Đồi cỏ có một cái cây dưới trời xanh nhạt
hint.en: Think about what you feel on your face on a windy day.
hint.vi: Em nghĩ xem ngày lộng gió, em thấy gì phả vào mặt.
explanation_correct.en: Yes. Wind is air on the move, and it carries energy.
explanation_correct.vi: Đúng rồi. Gió là không khí đang chuyển động, và nó mang năng lượng.
explanation_wrong.en: The answer is moving air. You feel it, even though you cannot see it.
explanation_wrong.vi: Đáp án là không khí chuyển động. Em cảm thấy nó, dù không nhìn thấy.
> DOK 1: nhớ lại câu đầu đoạn một. Bốn lựa chọn giấy cắt khung tròn nền kem, cùng ngọn đồi. Hình câu hỏi app ẩn.

#### option q1_air
correct: true
label.en: Moving air
label.vi: Không khí chuyển động
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `whatWind` khung tròn nền kem: cùng ngọn đồi, vài dải khí kem mảnh lướt ngang, cỏ và lá cây nghiêng theo. Bốn lựa chọn cùng khung tròn, cùng ngọn đồi. Không mũi tên, không chữ.
image.alt.en: Ribbons of air sweeping over a hill
image.alt.vi: Những dải khí lướt qua ngọn đồi

#### option q1_clouds
correct: false
feedback.en: Clouds are tiny water drops. Wind can push them, but they are not wind.
feedback.vi: Mây là những giọt nước li ti. Gió đẩy được mây, nhưng mây không phải là gió.
label.en: Drifting clouds
label.vi: Mây trôi
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung tròn: cùng ngọn đồi, ba đám mây trắng trên trời, không dải khí. Không mũi tên, không chữ.
image.alt.en: White clouds above a hill
image.alt.vi: Mây trắng trên ngọn đồi

#### option q1_rain
correct: false
feedback.en: Rain is water falling from clouds. Wind is made of air.
feedback.vi: Mưa là nước rơi từ mây. Gió là không khí.
label.en: Falling rain
label.vi: Mưa rơi
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung tròn: cùng ngọn đồi, một đám mây xám và những hạt mưa rơi thẳng. Không mũi tên, không chữ.
image.alt.en: Rain falling straight down on a hill
image.alt.vi: Mưa rơi thẳng xuống ngọn đồi

#### option q1_dust
correct: false
feedback.en: Dust is tiny bits of soil. Wind can carry it, but dust is not wind.
feedback.vi: Bụi là những hạt đất li ti. Gió mang được bụi, nhưng bụi không phải là gió.
label.en: Floating dust
label.vi: Bụi bay
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung tròn: cùng ngọn đồi, một làn bụi nâu nhạt lơ lửng sát mặt đất. Không mũi tên, không chữ.
image.alt.en: A haze of brown dust near the ground
image.alt.vi: Làn bụi nâu lơ lửng sát mặt đất

> q1 dựa trên đoạn 1 (gió là không khí chuyển động).

### q2
id: 4c7e2a05-a161-487d-9f19-d3e9b756669f
format: true_false
version: 1
dok: 2
prompt.en: On a sunny morning, a bare field warms up faster than a lake.
prompt.vi: Một buổi sáng nắng, cánh đồng trống ấm lên nhanh hơn mặt hồ.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), vẽ thay vì không có ảnh CC0/PD/CC BY đúng cảnh: một cánh đồng đất trống vừa cày (màu nâu) nằm ngay cạnh một cái hồ xanh, trời nắng, nhìn từ xa thấy cả hai; không người, không máy cày, không nhà, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): ploughed field beside lake sunny illustration
image.alt.en: A brown ploughed field beside a blue lake
image.alt.vi: Cánh đồng nâu vừa cày cạnh hồ nước xanh
answer: true
hint.en: Think about which heats faster in the sun: soil or water.
hint.vi: Em nghĩ xem dưới nắng, đất hay nước nóng lên nhanh hơn.
explanation_correct.en: Yes. So air rises over the field, and cooler air drifts in from the lake.
explanation_correct.vi: Đúng rồi. Vì vậy khí bốc lên trên cánh đồng, và khí mát hơn từ hồ tràn vào.
explanation_wrong.en: It is true. Bare soil heats faster than water, so the field warms first.
explanation_wrong.vi: Câu này đúng. Đất trống nóng nhanh hơn nước, nên cánh đồng ấm lên trước.
feedback_false.en: A lake takes a long time to warm. The bare soil heats up much faster.
feedback_false.vi: Mặt hồ cần rất lâu mới ấm lên. Đất trống nóng lên nhanh hơn nhiều.
> DOK 2: áp đoạn ba (và w1 về cát và biển) vào cảnh mới (ruộng và hồ). `explanation_correct` thêm ý gió hồ (một ý mới nhỏ, đúng khoa học).

> q2 dựa trên đoạn 3 (đất trống nóng nhanh hơn nước; khí ấm bốc lên, khí mát tràn vào).

### q3
id: cb069cec-b91c-4c70-84fb-4bfcd8e2861f
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: [hình vẽ] Giấy cắt style E (SK-110), khung ngang nền kem: một cánh đồng nâu đầy nắng, vài dải khí kem cam cong lên, trên cao ba con chim lớn cánh dài đang lượn vòng. Không mũi tên, không chữ.
image.alt.en: Three big birds circling high above a sunny field
image.alt.vi: Ba con chim lớn lượn vòng trên cánh đồng đầy nắng
sentence.en: Eagles {1} in circles on warm rising air, hardly flapping.
sentence.vi: Đại bàng {1} thành vòng trên luồng khí ấm bốc lên, gần như không vỗ cánh.
answers: q3_soar
hint.en: Think about birds that stay high up for a long time with still wings.
hint.vi: Em nghĩ tới những con chim ở trên cao rất lâu mà cánh vẫn duỗi yên.
explanation_correct.en: Yes. Rising warm air lifts them, so they save their own energy.
explanation_correct.vi: Đúng rồi. Luồng khí ấm nâng chim lên, nên chim đỡ tốn sức.
explanation_wrong.en: The word is soar. Eagles glide upwards on rising warm air.
explanation_wrong.vi: Từ cần điền là bay lượn. Đại bàng lượn lên cao nhờ luồng khí ấm bốc lên.
> Câu Từ mới (SK-047), DOK 2: ô trống là từ core `soar`; câu không chứa gốc từ. Bốn thẻ động từ nguyên mẫu: `soar`, `dive`, `perch`, `swim`. Câu chín từ kể `{1}`. Bốn thẻ giấy cắt cùng khung vuông 1:1 (khung `bank`) nền kem. Hình câu hỏi app ẩn.

#### bank q3_soar
label.en: soar
label.vi: bay lượn
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `eagleVerbs` khung vuông 1:1 (khung `bank`) nền kem: một con đại bàng nâu duỗi thẳng hai cánh rộng giữa trời xanh nhạt, dưới cánh vài dải khí kem cam. Bốn thẻ cùng khung vuông, cùng con đại bàng. Khác hình câu hỏi (một con, cận cảnh). Không mũi tên, không chữ.
image.alt.en: An eagle gliding with wide, still wings
image.alt.vi: Đại bàng lượn với đôi cánh rộng duỗi yên

#### bank q3_dive
label.en: dive
label.vi: lao xuống
feedback.en: Diving is dropping fast, wings tucked in. These eagles stay up high.
feedback.vi: Lao xuống là rơi nhanh, cánh khép lại. Những con đại bàng này ở trên cao.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung: cùng con đại bàng khép cánh, đầu chúc xuống, đang lao nhanh xuống. Không mũi tên, không chữ.
image.alt.en: An eagle diving with its wings tucked in
image.alt.vi: Đại bàng khép cánh lao xuống

#### bank q3_perch
label.en: perch
label.vi: đậu
feedback.en: Perching is sitting on a branch. These eagles are up in the air.
feedback.vi: Đậu là ngồi trên cành. Những con đại bàng này đang ở trên không.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung: cùng con đại bàng đậu trên một cành cây khô, cánh xếp gọn. Không mũi tên, không chữ.
image.alt.en: An eagle sitting on a dry branch
image.alt.vi: Đại bàng đậu trên cành khô

#### bank q3_swim
label.en: swim
label.vi: bơi
feedback.en: Eagles do not swim in circles. They ride the air, not water.
feedback.vi: Đại bàng không bơi thành vòng. Chúng cưỡi trên không khí, không phải nước.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung: một mặt hồ xanh gợn sóng nhỏ, không chim, không cá. Không mũi tên, không chữ.
image.alt.en: A blue lake with small ripples
image.alt.vi: Mặt hồ xanh gợn sóng nhỏ

> q3 dựa trên đoạn 2 (đại bàng cưỡi luồng khí ấm, không vỗ cánh; "soar").

### q4
id: 5b5814c2-4d65-4500-8497-d1a2edc1ddad
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these seeds travel using wind energy?
prompt.vi: Những hạt nào đi xa nhờ năng lượng của gió?
instruction.en: Pick the right answer or answers.
instruction.vi: Em chọn đáp án đúng (có thể nhiều hơn một).
image.brief: [hình vẽ] Giấy cắt style E (SK-110), khung ngang nền kem: một bãi cỏ mở có vài khóm cây non mới mọc rải rác, không hạt, không con vật. Không mũi tên, không chữ.
image.alt.en: An open meadow with a few young plants
image.alt.vi: Bãi cỏ trống có vài cây non mới mọc
hint.en: Think about which seed is light enough for moving air to lift.
hint.vi: Em nghĩ xem hạt nào đủ nhẹ để không khí chuyển động nâng lên được.
explanation_correct.en: Yes. Only the dandelion seeds ride the moving air.
explanation_correct.vi: Đúng rồi. Chỉ hạt bồ công anh cưỡi trên không khí chuyển động.
explanation_wrong.en: Only one is right: dandelion seeds. Their fluffy tops catch the wind.
explanation_wrong.vi: Chỉ có một đáp án đúng: hạt bồ công anh. Chùm lông của hạt hứng được gió.
> version giữ 1 (SK-167): chỉ đổi `instruction` thành "Pick the right answer or answers." / "Em chọn đáp án đúng (có thể nhiều hơn một)." vì dạng `multi_choice` một đáp án là cố ý (`_topic.md` Lộ trình: bài 2 và bài 6 một đáp án, để bé không đoán số đáp án); luật `multi_choice_single_correct` về 0.
> DOK 2: phân loại cách hạt đi xa theo nguồn năng lượng (gió, con vật, trọng lực, quả tự bung). `multi_choice` bốn lựa chọn, **một** đáp án đúng (giữ `instruction` "Pick all the right answers.", SK-047). Bốn lựa chọn giấy cắt khung tròn nền kem. Hình câu hỏi app ẩn. Phát tán hạt đã học ở Discoverer *Cây sống thế nào?* bài 7; câu này hỏi góc năng lượng.

#### option q4_dandelion
correct: true
label.en: Fluffy dandelion seeds
label.vi: Hạt bồ công anh có lông
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `seedWays` khung tròn nền kem: vài hạt bồ công anh với chùm lông trắng bay trên trời xanh nhạt. Bốn lựa chọn cùng khung tròn, cùng cỡ chủ thể. Không mũi tên, không chữ.
image.alt.en: Fluffy white seeds drifting in the sky
image.alt.vi: Những hạt có lông trắng bay trên trời

#### option q4_burr
correct: false
feedback.en: Burrs hook onto fur. They do not ride the wind like dandelion seeds.
feedback.vi: Quả ké móc vào lông. Chúng không cưỡi gió như hạt bồ công anh.
label.en: Burrs stuck on a dog's fur
label.vi: Quả ké dính trên lông chó
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung tròn: lưng một con chó nâu, trên lông có vài quả ké tròn đầy gai móc. Không mũi tên, không chữ.
image.alt.en: Spiky burrs caught in a dog's brown fur
image.alt.vi: Quả ké đầy gai mắc trong lông chó nâu

#### option q4_mango
correct: false
feedback.en: A ripe mango is heavy. Wind does not carry it like a dandelion seed.
feedback.vi: Quả xoài chín rất nặng. Gió không mang nó đi như hạt bồ công anh.
label.en: A ripe mango dropping
label.vi: Quả xoài chín rơi
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung tròn: một quả xoài vàng đang rơi dưới cành lá, có hai bản mờ phía trên chỉ chiều rơi. Khác cây xoài của bài 5 q2 (một quả, cận cảnh). Không mũi tên, không chữ.
image.alt.en: A yellow mango falling from a branch
image.alt.vi: Quả xoài vàng rơi khỏi cành

#### option q4_pea
correct: false
feedback.en: A dry pea pod flings its own seeds. The wind is not needed.
feedback.vi: Vỏ đậu khô tự bắn hạt đi. Không cần đến gió.
label.en: A pea pod popping open
label.vi: Vỏ đậu bung ra
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung tròn: một vỏ đậu khô nâu nhạt tách đôi, xoắn lại, vài hạt đậu tròn văng ra hai bên. Không mũi tên, không chữ.
image.alt.en: A dry pea pod splitting and flinging seeds
image.alt.vi: Vỏ đậu khô tách đôi, hạt văng ra
> [CẦN KIỂM] Quả ké (*Xanthium*, *Arctium*) móc vào lông thú; vỏ một số loài đậu khô tự nứt xoắn bắn hạt. Nguồn (chưa mở): Royal Botanic Gardens, Kew, "Seed dispersal"; Encyclopaedia Britannica, "Seed dispersal".

> q4 dựa trên đoạn 2 (hạt bồ công anh cưỡi gió).

### q5
id: 524c3979-08d1-434a-9f39-c57163d6de86
format: single_choice
version: 1
dok: 3
prompt.en: Which clue best shows that wind gets its energy from the Sun?
prompt.vi: Dấu hiệu nào cho thấy rõ nhất gió lấy năng lượng từ Mặt Trời?
image.brief: [hình vẽ] Giấy cắt style E (SK-110), khung ngang nền kem: một bãi biển vắng có vài khóm cỏ biển, mặt biển xanh, Mặt Trời ở giữa trời, không dải gió. Không người, không mũi tên, không chữ.
image.alt.en: An empty beach under the Sun
image.alt.vi: Bãi biển vắng dưới Mặt Trời
hint.en: Think about which clue links the wind to how much the Sun is shining.
hint.vi: Em nghĩ xem dấu hiệu nào nối gió với lượng nắng Mặt Trời chiếu.
explanation_correct.en: Yes. Sunshine heats the ground, warm air rises, and cooler air rushes in.
explanation_correct.vi: Đúng rồi. Nắng sưởi nóng đất, khí ấm bốc lên, và khí mát hơn ùa vào.
explanation_wrong.en: The best clue is wind starting where the Sun heats the ground.
explanation_wrong.vi: Dấu hiệu rõ nhất là gió bắt đầu ở nơi Mặt Trời sưởi nóng đất.
> DOK 3 "bằng chứng nào": chọn dấu hiệu nối nguyên nhân (nắng) với kết quả (gió). Ba lựa chọn sai đều đúng về gió nhưng không chứng minh nguồn năng lượng: gió có sức (đoạn một), gió vô hình, gió vẫn thổi ngày âm u. Câu hỏi mười hai từ. Bốn lựa chọn giấy cắt khung tròn nền kem, cùng bãi biển. Hình câu hỏi app ẩn.
> [CẦN KIỂM] Gió biển thường mạnh nhất vào giữa buổi chiều, khi đất nóng nhất so với biển. Nguồn (chưa mở): NOAA National Weather Service, "The sea breeze"; Met Office, "Sea breezes".

#### option q5_afternoon
correct: true
label.en: Wind starts where the Sun heats the ground
label.vi: Gió bắt đầu ở nơi Mặt Trời sưởi nóng đất
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `beachClues` khung tròn nền kem: cùng bãi biển lúc chiều nắng gắt, Mặt Trời hơi chếch, cỏ biển rạp mạnh, vài dải gió kem lướt từ biển vào. Bốn lựa chọn cùng khung tròn, cùng bãi biển. Không mũi tên, không chữ.
image.alt.en: Beach grass bent hard on a sunny afternoon
image.alt.vi: Cỏ biển rạp mạnh trong buổi chiều nắng

#### option q5_bend
correct: false
feedback.en: Bending trees shows wind has energy. It does not show where it came from.
feedback.vi: Cây bị uốn cho thấy gió có năng lượng. Nó không cho biết năng lượng từ đâu.
label.en: Strong wind can bend tall trees
label.vi: Gió mạnh uốn được cây cao
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung tròn: cùng bãi biển, một cây dừa cao cong vút theo gió. Không mũi tên, không chữ.
image.alt.en: A tall palm tree bending in the wind
image.alt.vi: Cây dừa cao cong mình theo gió

#### option q5_invisible
correct: false
feedback.en: Air is invisible whether it moves or not. That says nothing about the Sun.
feedback.vi: Không khí vô hình dù có chuyển động hay không. Điều đó không nói gì về Mặt Trời.
label.en: You cannot see the wind
label.vi: Em không nhìn thấy gió
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung tròn: cùng bãi biển, trời trong trống trơn, không dải gió, cỏ đứng yên. Không mũi tên, không chữ.
image.alt.en: A still, empty beach with clear sky
image.alt.vi: Bãi biển vắng lặng, trời trong

#### option q5_cloudy
correct: false
feedback.en: Cloudy skies do not show warm ground making air rise. It is weak proof.
feedback.vi: Trời âm u không cho thấy đất ấm làm khí bốc lên. Đó là bằng chứng yếu.
label.en: Wind blows on cloudy days too
label.vi: Ngày âm u vẫn có gió
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung tròn: cùng bãi biển dưới trời mây xám dày, cỏ biển hơi nghiêng. Không mũi tên, không chữ.
image.alt.en: A grey, cloudy beach with grass leaning
image.alt.vi: Bãi biển trời mây xám, cỏ hơi nghiêng

> q5 dựa trên đoạn 3 (đất nóng, khí ấm bốc lên, khí mát tràn vào thành gió).

### q6
id: 3de433ba-fecf-4aa5-8a9f-5eb6baafaea8
format: true_false
version: 1
dok: 3
misconception: trees_make_wind
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Trees make the wind by waving their branches.
statement.vi: Cây tạo ra gió bằng cách vẫy cành.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [hình vẽ] Giấy cắt style E (SK-110), vẽ thay vì không có ảnh CC0/PD/CC BY đúng cảnh: một hàng cây xanh cành lá nghiêng hẳn về một phía trong cơn gió mạnh, trời mây; nhìn từ xa thấy cả hàng cây; không dải gió (để không lộ đáp án), không người, không xe, không nhà đổ, không thiệt hại, không mũi tên, không chữ. Cảnh làm Na nghĩ "cây vẫy nên có gió". Từ khoá tìm ảnh (EN): row of trees blowing in strong wind illustration
image.alt.en: A row of trees bending in a strong wind
image.alt.vi: Hàng cây nghiêng mình trong cơn gió mạnh
hint.en: Think about where the energy to move the air comes from.
hint.vi: Em nghĩ xem năng lượng làm không khí chuyển động đến từ đâu.
explanation_correct.en: Wind is air moved by the Sun's uneven warming. Trees only sway in it.
explanation_correct.vi: Gió là không khí chuyển động vì nắng sưởi không đều. Cây chỉ lay theo gió.
explanation_wrong.en: Na is not right. The Sun's uneven warming makes wind, and trees just bend.
explanation_wrong.vi: Na chưa đúng. Nắng sưởi không đều tạo ra gió, còn cây chỉ nghiêng theo.
feedback_true.en: Strong winds blow over open oceans and deserts, where there are no trees.
feedback_true.vi: Gió mạnh vẫn thổi trên đại dương và sa mạc, nơi không có cây nào.
> DOK 3: bắt lỗi lời Na (ý sai `trees_make_wind`), dùng bằng chứng gió trên biển, sa mạc. `explanation_correct` đứng một mình (thẻ ôn), hai câu chín và năm từ. Lời Na tám từ.

> q6 dựa trên đoạn 1, 3 (cây chỉ lay theo gió; nắng sưởi không đều tạo gió).

## Câu hỏi mở

> Câu "vì sao" nối ba ý: nắng sưởi không đều (đoạn ba), khí ấm bốc lên, khí mát tràn vào (đoạn ba, Chơi), gió mang năng lượng (đoạn một). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: b32d238e-b8f4-4c39-9d2b-a938d5e6f9db
type: open_response
version: 1
dok: 3
prompt.en: Why can we say the wind is powered by the Sun?
prompt.vi: Vì sao có thể nói gió chạy bằng năng lượng Mặt Trời?
image.brief: [hình vẽ] Giấy cắt cùng cảnh đoạn ba (`read_p3`, mẫu `fieldLake`), khung 5:2 (hình riêng, không dùng lại `read_p3`).
image.alt.en: Warm air rising over a field, cool air flowing in
image.alt.vi: Khí ấm bốc lên trên cánh đồng, khí mát tràn vào
hints.1.en: Think about which places the Sun warms faster.
hints.1.vi: Em nghĩ xem Mặt Trời sưởi nơi nào nhanh hơn.
hints.2.en: Think about what warm air does, and what fills its place.
hints.2.vi: Em nghĩ xem khí ấm làm gì, và cái gì lấp vào chỗ của nó.
sample.en: The Sun warms some places more than others. Air over warm ground rises. Cooler air rushes in to take its place. That moving air is wind.
sample.vi: Mặt Trời sưởi nơi này nhiều hơn nơi khác. Không khí trên đất ấm bốc lên. Không khí mát hơn ùa vào thế chỗ. Dòng không khí chuyển động ấy là gió.
> Câu hỏi mười từ; câu mẫu hai mươi bảy từ (giới hạn bốn mươi), câu dài nhất chín từ. Ảnh hiện lần duy nhất trong lượt (đoạn ba không tính lượt).

#### point open_uneven
text.en: Sun warms places unevenly
text.vi: Nắng sưởi các nơi không đều
#### point open_rise
text.en: Warm air rises
text.vi: Khí ấm bốc lên
#### point open_rush
text.en: Cool air rushes in
text.vi: Khí mát ùa vào

## Từ vựng

> Ba từ core (soar, uneven, trade wind) và một từ `extra` (wind turbine). Cả bốn in đậm một lần ở phần Đọc: `**soar**` (đoạn hai), `**uneven**` (đoạn ba), `**trade winds**{trade_wind}` (đoạn bốn), `**wind turbines**{wind_turbine}` (đoạn năm). Khối `gust` bỏ (SK-156, J, 10/12; K14 6 → 4). `renewable` (bài 5) không in đậm lại. `monsoon`, `moist`, `reverse` (Scientist *Khí hậu* bài 4), `breeze` (Discoverer *Nước đổi dạng* bài 2), `pollen`, `seed` (Discoverer) không lặp.

### soar
id: a1a7d92b-af29-4487-a714-ae9c745fd7f2
tier: core
term.en: soar
term.vi: bay lượn
example.en: Storks soar high on warm air without flapping.
example.vi: Cò bay lượn trên cao nhờ khí ấm mà không cần vỗ cánh.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: A white stork soaring with its wings spread wide
image.alt.vi: Con cò trắng sải rộng cánh bay lượn

### uneven
id: c4da4939-acd4-436b-ae44-b719937a0be2
tier: core
term.en: uneven
term.vi: không đều
example.en: The Sun's warming is uneven, so the air starts to move.
example.vi: Nắng sưởi không đều, nên không khí bắt đầu chuyển động.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: Warm air rising over a field, cool air flowing in
image.alt.vi: Khí ấm bốc lên trên cánh đồng, khí mát tràn vào
> `read_p3` hai chỗ (đoạn ba, từ `uneven`); câu hỏi mở dùng hình vẽ riêng cùng cảnh, khung 5:2.

### trade_wind
id: 07909b67-077e-46c5-8781-3a3eea8e5801
tier: core
term.en: trade wind
term.vi: gió mậu dịch
example.en: Trade winds blow steadily towards the equator over warm oceans.
example.vi: Gió mậu dịch thổi đều về phía xích đạo trên các đại dương ấm.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Steady winds blowing towards the cloudy middle of Earth
image.alt.vi: Gió thổi đều về phía dải mây giữa Trái Đất
> [CẦN KIỂM thuật ngữ VI] "gió mậu dịch" (sách Địa lí lớp sáu, mười), còn gọi "gió tín phong".

### wind_turbine
id: fa2be19d-1f3a-4408-8cf7-da5956e54cfa
tier: extra
term.en: wind turbine
term.vi: tua-bin gió
example.en: A wind turbine turns moving air into electricity.
example.vi: Tua-bin gió biến không khí chuyển động thành điện.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: White wind turbines on the tops of hills
image.alt.vi: Những tua-bin gió trắng trên đỉnh đồi

## Thưởng

### wandering_albatross
id: ad46b5d9-54ca-4407-ae8e-d42ee23c5dd4
set: green_planet
rarity: common
name.en: Wandering albatross
name.vi: Hải âu lớn
tag.en: Rides the ocean winds
tag.vi: Cưỡi gió đại dương
fact.en: Its wings stretch more than three metres across. It can glide for hours without flapping!
fact.vi: Sải cánh của nó dài hơn ba mét. Nó có thể lượn hàng giờ mà không vỗ cánh!
image.brief: [ảnh] Một con hải âu lớn (*Diomedea exulans*) lông trắng, cánh dài mảnh viền đen đang lượn sát mặt biển xanh có sóng; không tàu, không người, không vòng chân có chữ, không chữ. Commons CC0 hay CC BY, hoặc NOAA phạm vi công cộng. Thẻ vuông: chim giữa khung. Từ khoá tìm ảnh (EN): wandering albatross gliding over ocean waves
image.alt.en: A white albatross gliding low over ocean waves
image.alt.vi: Hải âu trắng lượn sát sóng biển
> [CẦN KIỂM] Hải âu lớn có sải cánh dài nhất trong các loài chim còn sống, tới khoảng ba mét rưỡi; lượn động (dynamic soaring) nhờ gió trên biển, bay hàng giờ gần như không vỗ cánh. Nguồn (chưa mở): Encyclopaedia Britannica, "Wandering albatross"; British Antarctic Survey, "Wandering albatross"; BirdLife International. Tên VI "hải âu lớn" [CẦN KIỂM]. `fact` không trùng chữ đoạn hai (đoạn hai nói cò, đại bàng). Thẻ `common`.

## Ghi chú cho hoạ sĩ

- **Ảnh thật mới:** `read_p1` (lau sậy rạp theo gió), `read_p2` (cò trắng sải cánh lượn), `read_p5` (tua-bin gió trắng trên đỉnh đồi cỏ khô, chụp xa, không đọc được logo), thẻ thưởng `wandering_albatross`. `q2` (ruộng vừa cày cạnh hồ) và `q6` (hàng cây nghiêng trong gió mạnh) nay là giấy cắt vẽ thay (không có ảnh hợp giấy phép). Không CC BY-SA, không ảnh AI, không rawpixel; không người, không tay, không chữ, không logo.
- **Mẫu giấy cắt của bài (đề xuất tên trong kit chủ đề):**
  - Quy ước màu dải khí của cả bài: kem cam là khí ấm, xanh nhạt là khí mát. Chiều đi bằng bản mờ phía sau, không mũi tên.
  - `riseThink`: ba `think` khung tròn cùng mảng đất nắng (dải khí ấm; hàng cây lay cành; hai con chim vỗ cánh).
  - `fieldLake`: cánh đồng trống và hồ, khí ấm bốc lên, khí mát tràn vào sát đất, cò lượn (đoạn ba; câu hỏi mở; từ `uneven`). Khác sơ đồ đất–biển của *Khí hậu* bài 4.
  - `tradeBelt`: quả cầu Trái Đất bộ mảnh chung Discoverer #7, dải mây xích đạo, dải gió hai bên (đoạn bốn). Cần PM cho phép dùng ngoại lệ #7 ở chủ đề này; dự phòng ở dòng `>` của đoạn bốn.
  - `airRing` (nền `cycle` 5:6) và `airCards` (năm thẻ Chơi cùng nền cánh đồng và trời).
  - `whatWind`: bốn lựa chọn q1 cùng ngọn đồi (dải khí; mây; mưa; bụi) và hình câu q1.
  - `eagleVerbs`: bốn thẻ q3 (đại bàng lượn; lao xuống; đậu cành; mặt hồ) và hình câu q3 (ba con lượn vòng).
  - `seedWays`: bốn lựa chọn q4 (hạt bồ công anh; ké trên lông chó; xoài rơi; vỏ đậu bung) và hình câu q4 (bãi cỏ có cây non).
  - `beachClues`: hình câu q5 và bốn lựa chọn cùng bãi biển (chiều nắng cỏ rạp; dừa cong; trời trong lặng gió; trời mây xám).
- **Không vẽ** mũi tên, chữ, số, khói, ống khói, nhà máy, bão, nhà đổ. Không chim mổ hay bắt mồi.
- **Khung:** mọi ô `read_paragraph` 3:2; nền Chơi 5:6; bốn thẻ q3 (`bank`) và năm thẻ Chơi vuông 1:1.
- **Chuỗi cùng cảnh (luật khung 8):** ba `think` cùng mảng đất; năm thẻ Chơi cùng nền; bốn lựa chọn q1 cùng ngọn đồi; bốn thẻ q3 cùng con đại bàng; bốn lựa chọn q5 cùng bãi biển.
- **Số hình cần làm:** ảnh thật mới sáu; hình giấy cắt mới khoảng ba mươi bốn (đoạn ba, bốn; ba `think`; nền và năm thẻ Chơi; hình câu và bốn lựa chọn q1; hình câu và bốn thẻ q3; hình câu và bốn lựa chọn q4; hình câu và bốn lựa chọn q5; hình câu hỏi mở 5:2 cùng cảnh `fieldLake`). Mượn: w1 (*Khí hậu* bài 4 `read_p2`), w2 (bài 5 `read_p1`).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p2` | đoạn hai, từ `soar` | 2 |
| `read_p3` | đoạn ba, từ `uneven` | 2 |
| `read_p4` | đoạn bốn, từ `trade_wind` | 2 |
| `read_p5` | đoạn năm, từ `wind_turbine` | 2 |
| `q6` | câu q6 (hiện), từ `gust` | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: w1, w2 (mượn), bốn lựa chọn q1, `q2`, bốn thẻ q3, bốn lựa chọn q4, bốn lựa chọn q5, `q6`, hình vẽ 5:2 cùng cảnh đoạn ba (câu hỏi mở). Không ảnh nào hiện hai lần.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` ×2 (w1 ôn `khi-hau-tren-trai-dat/gio-mua`, w2 ôn `trai-dat-dang-nong-len/nang-luong-tu-anh-nang`, đáp án Sai). Đọc: `read_passage` (năm đoạn, `stop.after: 2`, ba `think`, không `fact`, năm từ in đậm: `**gust**`, `**soar**`, `**unevenly**{uneven}`, `**trade winds**{trade_wind}`, `**wind turbines**{wind_turbine}`), `word_list` (bốn core). Chơi: `arrange_board` `cycle` (năm ô, `fixed: arrange_s1`, có hình nền, không nhãn mũi tên). Không thí nghiệm. Quiz: `single_choice` ×2, `true_false` ×2 (q6 lời Na), `fill_blank_bank`, `multi_choice` (bốn lựa chọn, một đúng). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `wandering_albatross` (common, bộ `green_planet`).
- **Lộ trình đề xuất cho `_topic.md`** (người A ghi): `06-nang-luong-tu-gio`: `thinking_tool: feedback_loop`, `play: arrange_board/cycle`, `q5: single_choice`, `q6: true_false`, `tier: 2`.
- **Recall:** w2 trỏ bài 5 (cùng người B), chạy `ids` bài 5 trước bài 6.
- **Bold cần máy xác nhận:** `**unevenly**{uneven}`, `**trade winds**{trade_wind}`, `**wind turbines**{wind_turbine}` (cụm số nhiều).
- **Tham chiếu:** `misconception: trees_make_wind` (q6) → `_topic.md` (B thêm).
- **`play_message_long`:** mọi `feedback`, `messages` đếm tay dưới bảy mươi tám ký tự EN, một trăm VI; dài nhất `arrange_rise` (bảy mươi hai EN).
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 41 · 36 · 51 · 47 · 44 = 219; câu Dừng lại nghĩ tám và năm từ; câu hỏi mở mười; câu mẫu hai mươi bảy. Câu EN dài nhất mười bốn từ (đoạn ba câu một). Đoạn ba, bốn khoảng 272 và 274 ký tự EN, 265 và 266 VI, sát mức.
- **Giọng đọc:** VI không chữ số; nghe thử "tua-bin", "gió mậu dịch", "gió giật", "hải âu lớn", "bồ công anh". EN nghe thử "albatross", "unevenly", "turbines".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** breeze, gust, soar, uneven, trade wind, turbine, pollen, dandelion, stork, eagle, albatross, burr, equator, electricity, ripple.
