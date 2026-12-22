---
id: c30126d6-b5fb-407f-8b17-5ea80818de29
topic: he-mat-troi-va-trong-luc
slug: sao-hoa-co-su-song-khong
order: 8
stage: review
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: causal_chain
---

## Tiêu đề
en: Is there life on Mars?
vi: Sao Hoả có sự sống không?
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (bài 8).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-102, ngày 02/12/2026. Mọi dòng `id:` để trống; phiên chính chạy `ids`.

## Mục tiêu
en: I can explain what a planet needs for life, using Earth and Mars.
vi: Em giải thích được một hành tinh cần gì để có sự sống, qua ví dụ Trái Đất và Sao Hoả.
> **Bài capstone** (`tier: 4`, `capstone: true` ở `_topic.md`): trả lời câu "vì sao" nối nhiều mạch của chủ đề (R4 SK-081, Scientist nối ít nhất hai mạch): trọng lực giữ quỹ đạo và giữ không khí (bài 2, 3), khoảng cách tới Mặt Trời gần như không đổi (bài 4, 6), nắng làm ấm (bài 4), bằng chứng (bài 7). Chơi ráp một chuỗi lớn từ Mặt Trời tới sinh vật, thẻ lấy ý của các bài trước.
> G4: Discoverer *Hệ Mặt Trời* bài 5 đã nói "Only Earth has seas and living things" và "Mars looks red because its rocks have rust". Bài này không dạy lại: đào sâu **vì sao** (khoảng cách, khí quyển, trọng lực) và **bằng chứng** (đá thành trong nước, chưa tìm thấy sự sống).
> G2: tên bài nói một hành tinh (một phần của vũ trụ), không nói người hay nước. Xe tự hành chỉ là từ thêm, không làm ý chính. Không nói "người lên Sao Hoả sống", không nói chuyện người ngoài hành tinh.
> Câu trả lời của bài là "chưa tìm thấy", không phải "không có": khoa học còn đang tìm.

## Ý chính
1.en: Living things need flowing water and the right warmth.
1.vi: Sinh vật cần nước chảy được và độ ấm vừa phải.
2.en: Earth's distance from the Sun and thick air keep water liquid.
2.vi: Khoảng cách tới Mặt Trời và lớp không khí dày giữ cho nước trên Trái Đất ở thể lỏng.
3.en: Mars is cold with thin air, and no life has been found.
3.vi: Sao Hoả lạnh, không khí loãng, và chưa ai tìm thấy sự sống.
> K1–K16 (SK-133, 08/12, vòng 2, nháp AI): bậc viết lại chữ (trượt 4 tiêu chí nặng: K1, K3, K4, K5); trước trượt 8/16 (K1 K3 K4 K5 K10 K13 K15 K16) → sau 0/16; K14 = 4 (liquid, temperature, atmosphere, rover; `frozen` là từ thường, tier extra; đã học ở các bài trước: gravity, orbit, evidence, axis); K8: ba ý EN 9 · 10 · 12 từ, không thuật ngữ; K10: q5_spin bỏ số "ngày Sao Hoả", q1 q3 q6 giải thích không còn chép câu đoạn đọc; K13: giải thích có "so/vì" hoặc so sánh (tấm chăn, đèn); K16: đoạn đọc không còn con số nào (bỏ "hơn một trăm lần").
> Từ cụ thể tới trừu tượng: điều sự sống cần (nước, ấm) → vì sao Trái Đất có đủ (khoảng cách, không khí) → áp vào một hành tinh khác và nói rõ điều đã biết, chưa biết. Capstone: Chơi giữ (năm thẻ nối các bài trước: trọng lực giữ quỹ đạo → khoảng cách → không quá nóng/lạnh → nước lỏng → sinh vật); năng lượng bỏ khỏi ý chính một (K15), thẻ Chơi không nhắc năng lượng nên Chơi vẫn khớp.
> Ghép với câu đầu mỗi đoạn đọc (đếm tay): ý một ↔ đoạn một ("Every living thing we know needs water.": living, thing, need, water); ý hai (vòng 2: "Earth's distance from the Sun and thick air keep water liquid.") ↔ đoạn hai ("Earth sits at a good distance from the Sun.": earth, distance, sun); ý ba ↔ đoạn bốn ("Today, Mars looks like a cold desert.": mars, cold). Đoạn ba, năm không ghép ý chính. Máy đếm lại (`validate --key-points`).

## Khởi động

> Ba câu DOK một; w1, w2 `true_false`. w1 ôn Discoverer *Hệ Mặt Trời* bài 5 (Sao Hoả đỏ vì gỉ: nền cho câu q5). w2 ôn bài 4 (nắng thẳng làm ấm nhanh hơn: nền cho "nắng ít thì lạnh"). w3 `single_choice` ôn bài 7 (Mặt Trời ở giữa), thêm 02/12 (SK-102 lượt 6), `id` để trống, dev chạy `ids`; giãn cách đủ một ngày (bài 7), khoảng một tuần (bài 4), khoảng một tháng (Discoverer).

### w1
id: 21f6a64f-f3e5-4c4b-8b6c-d1de34ab1a0b
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi/cac-hanh-tinh-da
prompt.en: Mars looks red because its rocks have rust.
prompt.vi: Sao Hoả có màu đỏ vì đá ở đó bị gỉ.
image.brief: Dùng lại hình `explore_mars` ở bài `he-mat-troi/cac-hanh-tinh-da`. Từ khoá tìm ảnh (EN): Mars planet globe Viking
image.alt.en: A red-orange planet
image.alt.vi: Hành tinh màu đỏ cam
answer: true
hint.en: Think about what happens to old iron left out in the rain.
hint.vi: Em nghĩ xem đồ sắt cũ để ngoài mưa lâu ngày thì thế nào.
explanation_correct.en: Yes. Rust is red-brown, so rusty rocks and dust make Mars look red.
explanation_correct.vi: Đúng rồi. Gỉ có màu đỏ nâu, nên đá và bụi bị gỉ làm Sao Hoả trông đỏ.
explanation_wrong.en: Rust is red-brown. Mars has rusty rocks and dust, so it looks red.
explanation_wrong.vi: Gỉ có màu đỏ nâu, và Sao Hoả có đá, bụi bị gỉ, nên trông đỏ.
feedback_false.en: Rusty rocks and dust are red-brown, so Mars looks red.
feedback_false.vi: Đá và bụi bị gỉ có màu đỏ nâu, nên Sao Hoả trông đỏ.

### w2
id: b389608b-77ab-4240-815b-504b586ebe22
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi-va-trong-luc/vi-sao-co-mua
prompt.en: Slanted winter sunlight warms the ground faster than direct sunlight.
prompt.vi: Nắng mùa đông chiếu xiên làm mặt đất ấm nhanh hơn nắng chiếu thẳng.
image.brief: Dùng lại hình `read_p4` ở bài `he-mat-troi-va-trong-luc/vi-sao-co-mua`.
image.alt.en: A low Sun slanting its light over a wide patch
image.alt.vi: Mặt Trời thấp chiếu xiên xuống một vệt rộng trên cánh đồng
answer: false
hint.en: Think about the patch of light from a tilted torch.
hint.vi: Em nghĩ tới vệt sáng của chiếc đèn pin bị nghiêng.
explanation_correct.en: Direct sunlight packs its heat into a small patch, so it warms faster.
explanation_correct.vi: Nắng chiếu thẳng dồn hơi ấm vào một vệt nhỏ, nên làm ấm nhanh hơn.
explanation_wrong.en: Direct light warms the ground faster. Slanted light spreads out.
explanation_wrong.vi: Nắng chiếu thẳng làm mặt đất ấm nhanh hơn. Nắng xiên thì trải rộng ra.
feedback_true.en: Slanted light spreads out, so each part of the ground warms slowly.
feedback_true.vi: Nắng xiên trải rộng ra, nên mỗi chỗ trên mặt đất ấm lên chậm.
> `explanation_correct` đứng một mình được (thẻ ôn). Câu nối với đoạn hai, bốn của bài này: ít nắng hơn thì lạnh hơn.

### w3
id: c04ec32e-4f1e-43df-a0fe-8f747ab7a0fc
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: he-mat-troi-va-trong-luc/mat-troi-o-giua
prompt.en: Which model of the planets do scientists use today?
prompt.vi: Ngày nay các nhà khoa học dùng mô hình nào cho các hành tinh?
image.brief: Dùng lại hình `arrange_test` ở bài `he-mat-troi-va-trong-luc/mat-troi-o-giua`.
image.alt.en: A telescope on a stand under the stars
image.alt.vi: Kính thiên văn trên chân đỡ dưới bầu trời sao
hint.en: Think about what the telescope showed about Venus and Jupiter.
hint.vi: Em nghĩ tới điều kính thiên văn cho thấy về Sao Kim và Sao Mộc nhé.
explanation_correct.en: Yes. The telescope showed that Venus circles the Sun. So the planets circle it.
explanation_correct.vi: Đúng rồi. Kính thiên văn cho thấy Sao Kim đi quanh Mặt Trời, nên các hành tinh quay quanh nó.
explanation_wrong.en: The answer is the Sun in the middle, because the planets go around it.
explanation_wrong.vi: Đáp án là Mặt Trời ở giữa, vì các hành tinh đi quanh Mặt Trời.
> Thêm 02/12 (SK-102, pm chốt lượt 6): ôn bài 7, khoảng một ngày sau; nền cho đoạn hai bài này (Trái Đất, Sao Kim, Sao Hoả cùng đi quanh Mặt Trời). Không tên người (như bài 7). Bốn hình mượn bài 7 (hai thẻ Chơi `arrange_change`, `arrange_model` và hai hình Dừng lại nghĩ), cùng là giấy cắt; hình câu hỏi (kính thiên văn) trung tính, app ẩn. Designer xem lại crop khung lựa chọn (hình gốc là thẻ vuông và khung tròn).

#### option w3_sun_middle
correct: true
label.en: The Sun in the middle
label.vi: Mặt Trời ở giữa
image.brief: Dùng lại hình `arrange_change` ở bài `he-mat-troi-va-trong-luc/mat-troi-o-giua`.
image.alt.en: A model with the Sun in the middle
image.alt.vi: Mô hình có Mặt Trời ở giữa

#### option w3_earth_middle
correct: false
feedback.en: That was the old model. New evidence showed it was wrong.
feedback.vi: Đó là mô hình cũ. Bằng chứng mới cho thấy mô hình ấy sai.
label.en: Earth in the middle
label.vi: Trái Đất ở giữa
image.brief: Dùng lại hình `arrange_model` ở bài `he-mat-troi-va-trong-luc/mat-troi-o-giua`.
image.alt.en: A model with Earth in the middle of everything
image.alt.vi: Mô hình có Trái Đất ở giữa mọi thứ

#### option w3_jupiter_middle
correct: false
feedback.en: Moons circle Jupiter, but Jupiter itself goes around the Sun.
feedback.vi: Các mặt trăng đi quanh Sao Mộc, nhưng chính Sao Mộc đi quanh Mặt Trời.
label.en: Jupiter in the middle
label.vi: Sao Mộc ở giữa
image.brief: Dùng lại hình `read_think_moons` ở bài `he-mat-troi-va-trong-luc/mat-troi-o-giua`.
image.alt.en: A striped planet with four tiny dots beside it
image.alt.vi: Một hành tinh có sọc và bốn chấm nhỏ bên cạnh

#### option w3_star_rings
correct: false
feedback.en: Stars only seem to circle us, because Earth spins.
feedback.vi: Các ngôi sao chỉ trông như quay quanh ta, vì Trái Đất tự quay.
label.en: Stars on rings around Earth
label.vi: Ngôi sao quay vòng quanh Trái Đất
image.brief: Dùng lại hình `read_think_stars` ở bài `he-mat-troi-va-trong-luc/mat-troi-o-giua`.
image.alt.en: Stars on rings all around Earth
image.alt.vi: Các ngôi sao xếp vòng quanh Trái Đất

## Đọc

> Câu hỏi trục: What does a planet need to have life? · Một hành tinh cần gì để có sự sống?
> SK-133 (08/12, nháp AI): năm đoạn, hai trăm từ EN (đếm tay: bốn mươi bảy, ba mươi bảy, ba mươi ba, ba mươi chín, bốn mươi bốn), mỗi câu tối đa mười hai từ. Ký tự (bỏ `**`, `{key}`, đếm tay): EN dài nhất khoảng hai trăm bốn mươi hai (đoạn năm), VI dài nhất khoảng hai trăm năm mươi (đoạn năm); trong mức. Đoạn cuối trả lời câu trục.
> Mạch: sự sống cần gì (nước chảy, ấm) → khoảng cách tới Mặt Trời (bài 4, 6) → không khí và trọng lực (bài 2) → Sao Hoả hôm nay → bằng chứng Sao Hoả xưa ẩm hơn, điều chưa biết (bài 7: bằng chứng), rồi trả lời câu trục.
> Dừng lại nghĩ sau đoạn ba: bé ghép "ở xa Mặt Trời" với "không khí loãng" để đoán nước trên Sao Hoả ra sao; đoạn bốn trả lời. Không chấm.
> Từ in đậm: liquid, temperature (đoạn một), atmosphere (đoạn ba), rovers (đoạn năm, từ thêm). Mỗi từ một lần, sau khi ý đã nói bằng chữ thường (K3). `frozen` giờ là chữ thường, bỏ khỏi `term_keys`; số "hơn một trăm lần loãng hơn" bỏ khỏi chữ (K16), vẫn đúng trong ghi chú [CẦN KIỂM].

### read
id: f82bace7-05f3-4b5f-b857-65d2eeb55c78
type: read_passage
version: 1
stop.after: 3
stop.question.en: Mars has thin air and is far from the Sun. What happens to its water?
stop.question.vi: Sao Hoả có không khí loãng và ở xa Mặt Trời. Nước ở đó sẽ ra sao?

#### paragraph read_p1
text.en: Every living thing we know needs water. A pond or a stream gives fish and frogs a home. The water must be **liquid**, so it can flow. The home must be the right **temperature**, not too hot or cold. Earth has both. Is any other planet like Earth?
text.vi: Mọi sinh vật ta biết đều cần nước. Ao hay suối là nhà của cá và ếch. Nước phải ở thể lỏng, để còn chảy được. Nơi ở phải có nhiệt độ vừa phải, không quá nóng hay quá lạnh. Trái Đất có cả hai. Có hành tinh nào khác giống Trái Đất không?
image.brief: [ảnh] Một con suối nhỏ chảy giữa rừng xanh, nắng xuyên qua tán lá chiếu xuống mặt nước và rêu xanh trên đá; chụp vừa, ngang tầm mắt. Không người, không cầu, không biển báo, không chữ. Cảnh chung, không cần là Việt Nam (G5). Ảnh Commons CC0 hoặc CC BY. Từ khoá tìm ảnh (EN): forest stream green moss sunlight
image.alt.en: A stream flowing through a sunny green forest
image.alt.vi: Con suối chảy qua khu rừng xanh đầy nắng
> [CẦN KIỂM] Mọi sự sống ta biết cần nước lỏng, một nguồn năng lượng (ánh sáng hay chất hoá học) và chất dinh dưỡng; nhiệt độ phải để nước ở thể lỏng. Nguồn (chưa mở): NASA Astrobiology, "About Life Detection" hoặc NASA Science, "What is Astrobiology?", https://science.nasa.gov/astrobiology/ . Chữ cho trẻ không nói "chất dinh dưỡng" (gộp vào "food").

#### paragraph read_p2
text.en: Earth sits at a good distance from the Sun. Think of a campfire: close burns, far feels cold. Venus is closer to the Sun and far too hot. Mars is farther from the Sun and much colder.
text.vi: Trái Đất ở cách Mặt Trời một khoảng vừa phải. Hãy nghĩ tới đống lửa trại: đứng gần thì bỏng, đứng xa thì lạnh. Sao Kim gần Mặt Trời hơn và quá nóng. Sao Hoả xa Mặt Trời hơn và lạnh hơn nhiều.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), sơ đồ không đúng tỉ lệ, nhìn từ trên cao, nền chàm sẫm: góc đĩa Mặt Trời vàng hoè ở mép trái; ba cung quỹ đạo kem mảnh đồng tâm ở ba khoảng cách tăng dần; trên cung gần nhất là Sao Kim màu kem nhạt phủ mây, trên cung giữa là Trái Đất (bộ mảnh chung của Discoverer #7), trên cung xa nhất là Sao Hoả đỏ cam có một chấm trắng ở cực. Không mũi tên, không chữ, không số, không vùng tô màu.
image.alt.en: The Sun with Venus, Earth and Mars on their paths
image.alt.vi: Mặt Trời với Sao Kim, Trái Đất và Sao Hoả trên đường đi của chúng
> Đoạn này nối bài 4 (nắng, quỹ đạo gần tròn) và bài 6 (khoảng cách). SK-133: bỏ câu quỹ đạo và trọng lực (K15, ba câu thông tin); ý đó nằm ở thẻ Chơi `arrange_orbit`, `arrange_distance`. Sao Kim nóng phần lớn vì khí quyển dày giữ nhiệt; chữ cho trẻ chỉ nói "closer to the Sun and far too hot", đúng mà không đủ.
> [CẦN KIỂM] So sánh mới (SK-133): đống lửa trại, đứng gần thì bỏng, đứng xa thì lạnh, để chỉ khoảng cách quyết định độ ấm. Hợp lẽ thường; người duyệt xem có làm trẻ nghĩ Mặt Trời cũng "toả nhiệt qua không khí" hay không.
> [CẦN KIỂM] Nhiệt độ bề mặt Sao Kim khoảng bốn trăm sáu mươi tư độ C; nhiệt độ trung bình Sao Hoả khoảng âm sáu mươi lăm độ C. Nguồn (chưa mở): NASA, "Venus Fact Sheet", https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html ; "Mars Fact Sheet", https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html . Hình câu q1 và hình câu q5 (ẩn) dùng lại ảnh này.

#### paragraph read_p3
text.en: Air matters too. Earth is wrapped in a thick blanket of air. This **atmosphere** keeps in warmth. Earth's gravity is strong enough to hold it. Mars is smaller, so its gravity is weaker.
text.vi: Không khí cũng quan trọng. Trái Đất được bọc trong một tấm chăn không khí dày. Lớp khí quyển này giữ hơi ấm lại. Trọng lực Trái Đất đủ mạnh để giữ nó. Sao Hoả nhỏ hơn, nên trọng lực yếu hơn.
image.brief: [ảnh] Mép Trái Đất chụp từ Trạm Vũ trụ Quốc tế (ảnh NASA, phạm vi công cộng): đường cong chân trời, phía trên là một lớp khí mỏng màu xanh lam phát sáng, trên nữa là vũ trụ đen. Phóng to kiểm **không thấy vùng Đông Nam Á** (luật quả địa cầu); ảnh chỉ thấy mây và biển ở mép là tốt nhất. Không thấy thân trạm, không chữ, không khung ngày giờ. Từ khoá tìm ảnh (EN): Earth atmosphere limb ISS NASA
image.alt.en: A thin blue layer of air at Earth's edge
image.alt.vi: Lớp không khí mỏng màu xanh ở mép Trái Đất
> SK-133: bỏ câu "chặn tia có hại" (K15); so sánh "tấm chăn" giữ lại.
> [CẦN KIỂM] (1) Khí quyển giữ nhiệt (hiệu ứng nhà kính tự nhiên), tầng ô-dôn chặn bớt tia cực tím. (2) Trọng lực bề mặt Sao Hoả khoảng ba mươi tám phần trăm Trái Đất. (3) Sao Hoả mất phần lớn khí quyển chủ yếu do gió Mặt Trời thổi bay sau khi từ trường của nó yếu đi; trọng lực yếu góp phần. Chữ cho trẻ chỉ nêu "nhỏ hơn, trọng lực yếu hơn" và không nói đó là lý do duy nhất. Nguồn (chưa mở): NASA, "MAVEN: How Mars lost its atmosphere", https://science.nasa.gov/mission/maven/ ; NASA, "Mars Fact Sheet" (như trên). Đoạn này nối bài 2 (trọng lực).

#### think read_think_ice
label.en: It freezes into ice
label.vi: Đóng thành băng
image.brief: [hình vẽ] Giấy cắt style E (SK-102), mặt đất đá đỏ cam lởm chởm dưới trời hồng nhạt, giữa cảnh là một mảng băng trắng xanh phủ trong một hõm đá. Không người, không xe, không chữ, không mũi tên. Ba hình Dừng lại nghĩ cùng mặt đất đỏ, cùng bầu trời, chỉ khác chỗ nước.
image.alt.en: White ice on red rocky ground
image.alt.vi: Băng trắng trên mặt đất đá đỏ

#### think read_think_seas
label.en: It fills warm seas
label.vi: Thành biển ấm
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng mặt đất đỏ, cùng trời: một vùng biển xanh lam rộng sóng lăn tăn giữa các bờ đá đỏ. Không người, không chữ, không mũi tên.
image.alt.en: A blue sea between red rocks
image.alt.vi: Biển xanh giữa những bờ đá đỏ

#### think read_think_boils
label.en: It boils in the heat
label.vi: Sôi lên vì nóng
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng mặt đất đỏ, cùng trời: một vũng nước nhỏ đang sủi bọt, vài dải giấy trắng mờ cuộn lên như hơi nước. Không người, không chữ, không mũi tên.
image.alt.en: A steaming pool on red rocky ground
image.alt.vi: Vũng nước bốc hơi trên mặt đất đá đỏ
> Ba lựa chọn tả kết quả, không chấm; đoạn bốn trả lời.

#### paragraph read_p4
text.en: Today, Mars looks like a cold desert with very thin air. Thin air holds little heat. Most of its water is frozen, in ice caps and underground. Liquid water on the surface would quickly freeze or turn into gas.
text.vi: Ngày nay, Sao Hoả trông như một sa mạc lạnh với không khí rất loãng. Không khí loãng giữ được ít nhiệt. Phần lớn nước ở đó đã đóng băng, ở các chỏm băng và dưới lòng đất. Nước lỏng trên bề mặt sẽ nhanh chóng đóng băng hoặc bay hơi.
image.brief: [ảnh] Bề mặt Sao Hoả chụp từ xe tự hành (NASA, ví dụ Curiosity hay Perseverance): đồng bằng đá đỏ nâu, đồi xa, trời màu bơ nhạt; không thấy bánh xe, cần máy hay bóng của xe, không chữ, không khung số liệu, không thước màu. Đọc dòng credit ở trang gốc (thường "NASA/JPL-Caltech"). Từ khoá tìm ảnh (EN): Mars surface panorama rocks NASA rover
> Giấy phép ảnh: designer đã kiểm trang gốc (02/12 lượt 6): PIA16453 Rocknest, xe Curiosity, NASA/JPL-Caltech/MSSS, Commons ghi phạm vi công cộng theo chính sách ảnh JPL.
image.alt.en: A cold, rocky red desert on Mars
image.alt.vi: Sa mạc đá đỏ lạnh lẽo trên Sao Hoả
fact.en: Mars has seasons too, because its axis is tilted, like Earth's!
fact.vi: Sao Hoả cũng có các mùa, vì trục của nó cũng nghiêng, giống Trái Đất!
> SK-133: câu "không khí loãng hơn hơn một trăm lần" đã bỏ khỏi chữ (K16); chữ chỉ nói "rất loãng". Thêm câu "Thin air holds little heat." (khí quyển loãng giữ ít nhiệt, nối với ý tấm chăn ở đoạn ba).
> [CẦN KIỂM] (1) Áp suất khí quyển bề mặt Sao Hoả khoảng không phẩy sáu phần trăm Trái Đất (loãng hơn khoảng một trăm sáu mươi lần). (2) Nước trên Sao Hoả phần lớn là băng ở hai chỏm cực và dưới mặt đất; nước lỏng không bền trên bề mặt vì áp suất thấp và lạnh. (3) Trục Sao Hoả nghiêng khoảng hai mươi lăm độ, nên có mùa. Nguồn (chưa mở): NASA, "Mars Fact Sheet" (như trên); NASA Science, "Mars Facts", https://science.nasa.gov/mars/facts/ . `fact` nối bài 4 (trục nghiêng); không trùng `fact` thẻ thưởng. Câu q6 dùng lại ảnh này.

#### paragraph read_p5
text.en: Long ago, Mars was wetter. Spacecraft saw dry riverbeds, and **rovers**{rover} found rocks that formed in water. So scientists keep looking for tiny life. So far, no one has found life on Mars. A planet needs liquid water and gentle warmth to have life.
text.vi: Xưa kia, Sao Hoả ẩm ướt hơn. Tàu vũ trụ thấy lòng sông khô, và xe tự hành tìm thấy đá hình thành trong nước. Nên các nhà khoa học vẫn tìm sự sống nhỏ bé. Đến nay, chưa ai tìm thấy sự sống trên Sao Hoả. Một hành tinh cần nước lỏng và hơi ấm vừa phải.
image.brief: [ảnh] Ảnh chụp từ quỹ đạo (NASA) một vùng trên Sao Hoả có các lòng sông khô phân nhánh hay một châu thổ cổ (designer chọn châu thổ Eberswalde, ảnh MOC của NASA/JPL/Malin Space Science Systems, đã cắt bỏ thước tỉ lệ): các rãnh khô phân nhánh, uốn lượn. Ảnh NASA phạm vi công cộng; ảnh của ESA (CC BY-SA IGO) không dùng. Không chữ, không thước tỉ lệ, không mũi tên, không khung chú thích. Từ khoá tìm ảnh (EN): Mars dry river channels orbit NASA
image.alt.en: Dry, branching river channels on Mars, seen from above
image.alt.vi: Những lòng sông khô phân nhánh trên Sao Hoả, nhìn từ trên cao
> [CẦN KIỂM] Tàu quỹ đạo thấy lòng sông cổ, châu thổ; xe Curiosity (năm hai nghìn không trăm mười hai) tìm thấy đá cuội lòng suối cổ ở hố Gale; Perseverance đang thu mẫu ở châu thổ cổ hố Jezero. Tới nay chưa có bằng chứng được công nhận về sự sống trên Sao Hoả. Nguồn (chưa mở): NASA Science, "Mars Exploration: Water on Mars" và "Perseverance Rover", https://science.nasa.gov/mission/mars-2020-perseverance/ . Người duyệt chuyên môn xem lại câu cuối mỗi khi có tin mới.

### new_words
id: a194020b-bf7c-4db9-ab13-d1a38469527b
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: liquid, temperature, atmosphere

## Chơi

> **Ráp hình lớn của chủ đề** `arrange_board` / `row` (khớp `thinking_tool: causal_chain`): chuỗi từ Mặt Trời tới sinh vật. Mỗi thẻ là ý của một bài trước: trọng lực giữ quỹ đạo (bài 2, 3), quỹ đạo gần tròn nên khoảng cách vừa phải không đổi (bài 4, 6), không quá nóng, không quá lạnh (bài 4: nắng làm ấm), nước lỏng và sự sống (bài này).
> Sáu ô, ô một (Mặt Trời) đặt sẵn, bé đặt năm thẻ (mức cao nhất của `arrange_card_count` Scientist; bậc 4 "ráp hình lớn" bảng SK-081). Chế độ `check_all`.
> Cả bảng là giấy cắt style E, thẻ vuông. Không trùng câu Quiz (Quiz không có `order_sequence`; câu q2, q5 hỏi lý do, không hỏi thứ tự).

### arrange
id: 9418ae30-df4b-4527-9a39-44f6e26536a5
type: arrange_board
version: 1
layout: row
prompt.en: Why can Earth have life? Build the chain from the Sun.
prompt.vi: Vì sao Trái Đất có sự sống? Em ráp chuỗi bắt đầu từ Mặt Trời nhé.
fixed: arrange_s1
messages.start.en: The Sun is set. How does it help life on Earth?
messages.start.vi: Mặt Trời đã đặt sẵn. Mặt Trời giúp sự sống trên Trái Đất thế nào?
messages.done.en: Yes! From the Sun to living things, one step at a time.
messages.done.vi: Đúng rồi! Từ Mặt Trời tới sinh vật, từng bước một.

#### slot arrange_s1
answer: arrange_sun

#### slot arrange_s2
answer: arrange_orbit

#### slot arrange_s3
answer: arrange_distance

#### slot arrange_s4
answer: arrange_warm

#### slot arrange_s5
answer: arrange_liquid

#### slot arrange_s6
answer: arrange_life

#### card arrange_sun
label.en: The Sun
label.vi: Mặt Trời
image.brief: [hình vẽ] Giấy cắt style E (SK-102), thẻ vuông: đĩa Mặt Trời vàng hoè tròn ở giữa trên nền chàm sẫm, vài lớp giấy vàng nhạt quanh viền làm quầng; không vẽ mặt, không chữ, không mũi tên.
image.alt.en: The Sun, glowing in dark space
image.alt.vi: Mặt Trời toả sáng giữa vũ trụ tối

#### card arrange_liquid
label.en: Water stays liquid
label.vi: Nước giữ ở thể lỏng
image.brief: [hình vẽ] Giấy cắt style E (SK-102), thẻ vuông: một dòng suối xanh lam uốn qua bờ cỏ xanh, mặt nước có vài gợn sáng; không băng, không hơi nước, không người, không chữ, không mũi tên.
image.alt.en: A stream of water flowing between green banks
image.alt.vi: Dòng suối chảy giữa hai bờ cỏ xanh
feedback.en: In gentle warmth, water does not freeze or boil away.
feedback.vi: Trời ấm vừa phải thì nước không đóng băng, cũng không bay hơi hết.

#### card arrange_orbit
label.en: Gravity keeps Earth in orbit
label.vi: Trọng lực giữ Trái Đất trên quỹ đạo
image.brief: [hình vẽ] Giấy cắt style E (SK-102), thẻ vuông, nhìn từ trên cao: Mặt Trời vàng hoè nhỏ ở giữa, một dải quỹ đạo kem gần tròn quanh đó, Trái Đất (bộ mảnh chung) trên dải. Không chữ, không số, không mũi tên.
image.alt.en: Earth on its round path around the Sun
image.alt.vi: Trái Đất trên đường tròn quanh Mặt Trời
feedback.en: The Sun's gravity holds Earth on its path.
feedback.vi: Trọng lực của Mặt Trời giữ Trái Đất trên đường đi của nó.

#### card arrange_life
label.en: Living things can grow
label.vi: Sinh vật sống và lớn lên được
image.brief: [hình vẽ] Giấy cắt style E (SK-102), thẻ vuông: bờ ao có cây xanh, lá sen trên mặt nước, một con ếch ngồi trên lá sen, một con cá nhỏ dưới nước. Không người, không chữ, không mũi tên.
image.alt.en: Plants, a frog and a fish by a pond
image.alt.vi: Cây xanh, con ếch và con cá bên ao
feedback.en: Liquid water is something all known life needs.
feedback.vi: Nước lỏng là thứ mọi sự sống ta biết đều cần.

#### card arrange_warm
label.en: Not too hot, not too cold
label.vi: Không quá nóng, không quá lạnh
image.brief: [hình vẽ] Giấy cắt style E (SK-102), thẻ vuông: một đồng cỏ xanh dưới trời xanh nắng dịu, vài bông hoa; không tuyết, không sa mạc, không Mặt Trời chói, không người, không chữ, không nhiệt kế, không mũi tên.
image.alt.en: A green meadow on a mild, sunny day
image.alt.vi: Đồng cỏ xanh trong ngày nắng dịu
feedback.en: A good distance gives Earth just enough warmth from the Sun.
feedback.vi: Khoảng cách vừa phải cho Trái Đất vừa đủ hơi ấm từ Mặt Trời.

#### card arrange_distance
label.en: Earth stays at a good distance
label.vi: Trái Đất giữ khoảng cách vừa phải
image.brief: [hình vẽ] Giấy cắt style E (SK-102), thẻ vuông, nhìn ngang: góc đĩa Mặt Trời vàng hoè ở mép trái, Trái Đất (bộ mảnh chung) ở mép phải, giữa hai vật là khoảng nền chàm trống với vài chấm sao. Khác bố cục `arrange_orbit` (không quỹ đạo, nhìn ngang). Không chữ, không số, không mũi tên.
image.alt.en: Earth a good way from the Sun
image.alt.vi: Trái Đất ở cách Mặt Trời một khoảng vừa phải
feedback.en: A nearly round orbit keeps Earth's distance about the same.
feedback.vi: Quỹ đạo gần tròn giữ khoảng cách của Trái Đất gần như không đổi.
> Thẻ trong file không theo thứ tự đúng. `feedback` nói chính thẻ là hệ quả của điều gì, không nói ô số mấy.
> Không có thẻ "khí quyển" để chuỗi giữ một đường (khí quyển là nhánh song song với khoảng cách); ý khí quyển nằm ở đoạn ba, câu q1, q2, q5 và câu hỏi mở.

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `fill_blank_bank` (q1), `multi_choice` (q2, hai đáp án đúng trong năm), `single_choice` bốn lựa chọn (q3, q4, q5), `true_false` lời Na (q6). Dãy format khác bài 7.
> Một câu misconception: q6 `mars_no_water` (thêm vào `_topic.md`). Câu q5 (DOK 3) là câu capstone: ghép khoảng cách (bài 6), khí quyển và trọng lực (bài 2, 3) thành một lý do.
> Kiểu hình: mọi câu giấy cắt style E, trừ q6 (một ảnh chụp, câu đúng sai). Hình tư duy: causal_chain (lộ trình ở `_topic.md`).

### q1
id: e224de5e-625e-4812-a1fc-0a110e716032
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p2`.
image.alt.en: The Sun with Venus, Earth and Mars on their paths
image.alt.vi: Mặt Trời với Sao Kim, Trái Đất và Sao Hoả trên đường đi của chúng
sentence.en: The layer of air around a planet is called its {1}.
sentence.vi: Lớp không khí bao quanh một hành tinh gọi là {1} của nó.
answers: q1_atmosphere
hint.en: Think about what Mars has very little of.
hint.vi: Em nghĩ xem Sao Hoả có rất ít thứ gì.
explanation_correct.en: Yes. Earth's thick atmosphere keeps in warmth, like a blanket.
explanation_correct.vi: Đúng rồi. Lớp khí quyển dày của Trái Đất giữ hơi ấm, như một tấm chăn.
explanation_wrong.en: The word is atmosphere. It is the air wrapped around a planet.
explanation_wrong.vi: Từ cần điền là khí quyển. Đó là lớp không khí bao quanh một hành tinh.
> Câu Từ mới (SK-047): ô trống là từ core `atmosphere`; câu không chứa gốc từ. Bốn thẻ danh từ số ít: `atmosphere`, `temperature` (core bài này), `orbit` (bài 3, 5), `axis` (bài 4). Mọi thẻ giấy cắt.

#### bank q1_atmosphere
label.en: atmosphere
label.vi: khí quyển
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm: Trái Đất (bộ mảnh chung) trọn quả cầu ở giữa, bọc quanh bởi một vành giấy xanh lam nhạt trong mờ, dày vừa phải. Không chữ, không số, không mũi tên. Khác `q2_atmosphere` (cận cảnh mép).
image.alt.en: Earth wrapped in a soft blue layer
image.alt.vi: Trái Đất được bọc một lớp xanh nhạt

#### bank q1_temperature
label.en: temperature
label.vi: nhiệt độ
feedback.en: Temperature is how hot or cold something is, not a layer of air.
feedback.vi: Nhiệt độ là độ nóng hay lạnh của một vật, không phải lớp không khí.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), một nhiệt kế thuỷ tinh đứng trên nền kem, cột màu đỏ son dâng tới khoảng giữa; không vạch số, không chữ, không mũi tên.
image.alt.en: A thermometer with a red column
image.alt.vi: Nhiệt kế có cột màu đỏ

#### bank q1_orbit
label.en: orbit
label.vi: quỹ đạo
feedback.en: An orbit is a path around something, not a layer of air.
feedback.vi: Quỹ đạo là đường đi quanh một vật, không phải lớp không khí.
image.brief: Dùng lại hình `q1_orbit` ở bài `he-mat-troi-va-trong-luc/mat-trang-va-thuy-trieu`.
image.alt.en: The Moon on its path around Earth
image.alt.vi: Mặt Trăng trên đường đi quanh Trái Đất

#### bank q1_axis
label.en: axis
label.vi: trục
feedback.en: An axis is a line that a planet spins around.
feedback.vi: Trục là đường mà một hành tinh tự quay quanh.
image.brief: Dùng lại hình `q1_axis` ở bài `he-mat-troi-va-trong-luc/vi-sao-co-mua`.
image.alt.en: Earth with a thin rod through its poles
image.alt.vi: Trái Đất có một que mảnh xuyên qua hai cực

### q2
id: c41da4f6-5bf8-4a36-8df1-e3bccd002035
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these help keep Earth's water liquid?
prompt.vi: Những điều nào giúp nước trên Trái Đất giữ ở thể lỏng?
instruction.en: Pick the right answer or answers.
instruction.vi: Chọn đáp án đúng, có thể hơn một.
image.brief: Dùng lại hình `arrange_liquid`.
image.alt.en: A stream of water flowing between green banks
image.alt.vi: Dòng suối chảy giữa hai bờ cỏ xanh
hint.en: Think about warmth: where it comes from, and what holds it in.
hint.vi: Em nghĩ về hơi ấm: hơi ấm đến từ đâu, và cái gì giữ nó lại.
explanation_correct.en: Yes. A good distance gives warmth, and thick air keeps it in.
explanation_correct.vi: Đúng rồi. Khoảng cách vừa phải cho hơi ấm, và không khí dày giữ hơi ấm lại.
explanation_wrong.en: The right answers are a good distance from the Sun and a thick atmosphere.
explanation_wrong.vi: Đáp án đúng là khoảng cách vừa phải tới Mặt Trời và lớp khí quyển dày.
> DOK 2: chọn hai nguyên nhân thật trong năm điều đều là đặc điểm có thật của Trái Đất (phân biệt "có thật" với "là nguyên nhân"). **Hai đáp án đúng** trong năm. Hình câu hỏi ẩn; `alt` không gọi tên đáp án. Hai đáp án đúng bố cục khác hẳn nhau (luật khung 7).
> Trải số đáp án đúng của `multi_choice` trong chủ đề (bài 4 hai, bài 5 ba, bài 8 hai): người soạn bài 1 tới 3 xem thêm câu một đáp án đúng nếu có `multi_choice`.

#### option q2_distance
correct: true
label.en: A good distance from the Sun
label.vi: Khoảng cách vừa phải tới Mặt Trời
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm: góc đĩa Mặt Trời vàng hoè ở mép trái; ba Trái Đất (bộ mảnh chung) xếp một hàng ngang ở ba khoảng cách (gần, vừa, xa); chỉ Trái Đất ở giữa tô màu đậm, hai cái kia mờ nhạt. Không chữ, không số, không mũi tên.
image.alt.en: Three Earths at three distances, the middle one bright
image.alt.vi: Ba Trái Đất ở ba khoảng cách, cái ở giữa rõ nhất

#### option q2_atmosphere
correct: true
label.en: A thick atmosphere
label.vi: Lớp khí quyển dày
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cận cảnh một góc Trái Đất cong ở đáy khung (biển xanh, mây trắng), phía trên là nhiều lớp giấy xanh lam nhạt chồng lên nhau thành một dải khí dày, trên cùng là vũ trụ đen. Không chữ, không số, không mũi tên.
image.alt.en: Thick blue layers of air above Earth's curve
image.alt.vi: Nhiều lớp khí xanh dày phía trên mặt cong Trái Đất

#### option q2_moon
correct: false
feedback.en: The Moon makes tides. It does not keep the oceans warm.
feedback.vi: Mặt Trăng làm ra thuỷ triều. Mặt Trăng không giữ ấm cho biển.
label.en: Earth's big Moon
label.vi: Mặt Trăng lớn của Trái Đất
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm: Trái Đất (bộ mảnh chung) bên trái, Mặt Trăng xám to bên phải. Không chữ, không mũi tên.
image.alt.en: Earth and its Moon side by side
image.alt.vi: Trái Đất và Mặt Trăng cạnh nhau

#### option q2_tilt
correct: false
feedback.en: The tilt gives us seasons. It does not stop water freezing.
feedback.vi: Trục nghiêng cho ta các mùa. Nó không giữ nước khỏi đóng băng.
label.en: Earth's tilted axis
label.vi: Trục nghiêng của Trái Đất
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm: góc Mặt Trời ở mép trái, Trái Đất (bộ mảnh chung) bên phải có que trục màu kem nghiêng rõ (kem để nổi trên nền trời tối), nửa trên ngả về Mặt Trời. Khác `q1_axis` (không Mặt Trời, que nghiêng nhẹ). Không chữ, không mũi tên.
image.alt.en: A tilted Earth next to the Sun
image.alt.vi: Trái Đất trục nghiêng cạnh Mặt Trời

#### option q2_wind
correct: false
feedback.en: Wind moves water around. It does not keep it from freezing.
feedback.vi: Gió làm nước chuyển động. Gió không giữ nước khỏi đóng băng.
label.en: Strong winds
label.vi: Gió mạnh
image.brief: Dùng lại hình `q2_wind` ở bài `he-mat-troi-va-trong-luc/mat-trang-va-thuy-trieu`.
image.alt.en: Palm trees bending in the wind by the sea
image.alt.vi: Hàng dừa nghiêng ngả trong gió bên bờ biển

### q3
id: ec79c06d-c434-42b6-a317-68887c03c24f
format: single_choice
version: 1
dok: 2
prompt.en: Rovers found Mars rocks that formed in water. What does this show?
prompt.vi: Xe tự hành thấy đá Sao Hoả hình thành trong nước. Điều này cho biết gì?
image.brief: Dùng lại hình `read_think_ice`.
image.alt.en: White ice on red rocky ground
image.alt.vi: Băng trắng trên mặt đất đá đỏ
hint.en: Think about what water leaves behind, even after it is gone.
hint.vi: Em nghĩ xem nước để lại dấu vết gì, kể cả khi nước đã hết.
explanation_correct.en: Yes. Rocks that formed in water show water was there. So Mars was wetter long ago.
explanation_correct.vi: Đúng rồi. Đá hình thành trong nước cho thấy từng có nước ở đó, nên xưa kia Sao Hoả ẩm ướt hơn.
explanation_wrong.en: Rocks that formed in water show that Mars was once much wetter.
explanation_wrong.vi: Đá hình thành trong nước cho thấy Sao Hoả từng ẩm ướt hơn nhiều.
> DOK 2: rút kết luận đúng mức từ một bằng chứng (đá thành trong nước cho biết nước **đã từng** có, không cho biết nay có nước, cũng không chứng tỏ có sự sống). Bốn hình cùng một cảnh đất đỏ, cùng bố cục, chỉ khác một chi tiết (luật khung 8).

#### option q3_once_water
correct: true
label.en: Mars was once much wetter
label.vi: Sao Hoả từng ẩm ướt hơn nhiều
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cảnh đất đá đỏ cam dưới trời hồng nhạt: một lòng sông khô màu nhạt uốn lượn giữa cảnh, hai bên có đá xếp lớp; không nước, không người, không xe, không chữ, không mũi tên.
image.alt.en: A dry, winding riverbed on red ground
image.alt.vi: Lòng sông khô uốn lượn trên đất đỏ

#### option q3_rivers_now
correct: false
feedback.en: Today, liquid water cannot last on the surface of Mars.
feedback.vi: Ngày nay, nước lỏng không tồn tại lâu trên bề mặt Sao Hoả.
label.en: Mars has rivers today
label.vi: Sao Hoả bây giờ có sông
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng cảnh đất đỏ, cùng bố cục: một con sông xanh lam đang chảy ở chỗ lòng sông. Không người, không chữ, không mũi tên.
image.alt.en: A blue river flowing across red ground
image.alt.vi: Con sông xanh chảy qua đất đỏ

#### option q3_life_now
correct: false
feedback.en: Life needs water, but finding old water does not prove life.
feedback.vi: Sự sống cần nước, nhưng thấy dấu vết nước xưa chưa chứng tỏ có sự sống.
label.en: Mars has life today
label.vi: Sao Hoả bây giờ có sự sống
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng cảnh đất đỏ, cùng bố cục: vài khóm cây xanh mọc dọc chỗ lòng sông. Không người, không con vật, không chữ, không mũi tên.
image.alt.en: Green plants growing on red ground
image.alt.vi: Cây xanh mọc trên đất đỏ

#### option q3_hotter
correct: false
feedback.en: Mars is much colder than Earth. It is farther from the Sun.
feedback.vi: Sao Hoả lạnh hơn Trái Đất nhiều. Nó ở xa Mặt Trời hơn.
label.en: Mars is hotter than Earth
label.vi: Sao Hoả nóng hơn Trái Đất
image.brief: [hình vẽ] Giấy cắt style E (SK-102), cùng cảnh đất đỏ, cùng bố cục: đĩa Mặt Trời to chói trên trời, vài dải giấy trong mờ gợn sóng bốc lên từ mặt đất như hơi nóng. Không người, không chữ, không mũi tên.
image.alt.en: Heat rising from red ground under a big Sun
image.alt.vi: Hơi nóng bốc lên từ đất đỏ dưới Mặt Trời to

### q4
id: dcb68d57-bba5-4d6d-81c4-781a7e911247
format: single_choice
version: 1
dok: 2
prompt.en: A planet orbits very close to its star. What is it most likely like?
prompt.vi: Một hành tinh đi quanh rất gần ngôi sao của nó. Nhiều khả năng nó thế nào?
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm: một ngôi sao vàng cam rất to chiếm mép trái, sát bên là một hành tinh nhỏ màu xám, chưa tô gì đặc biệt. Không chữ, không mũi tên.
image.alt.en: A small planet very close to a big star
image.alt.vi: Một hành tinh nhỏ ở rất gần một ngôi sao lớn
hint.en: Remember which planet is closer to the Sun than Earth.
hint.vi: Em nhớ lại hành tinh nào ở gần Mặt Trời hơn Trái Đất.
explanation_correct.en: Yes. Close to its star, a planet gets too much heat, like Venus.
explanation_correct.vi: Đúng rồi. Ở gần ngôi sao, hành tinh nhận quá nhiều nhiệt, như Sao Kim.
explanation_wrong.en: The answer is too hot, because Venus is closer to the Sun.
explanation_wrong.vi: Đáp án là quá nóng, vì Sao Kim ở gần Mặt Trời hơn và nóng quá mức.
> DOK 2: áp đoạn hai vào một hành tinh mới, quanh một ngôi sao khác (các ngôi sao khác cũng là mặt trời, Discoverer *Hệ Mặt Trời* bài 3). Hình câu hỏi ẩn; `alt` tả tình huống, không tả đáp án.

#### option q4_too_hot
correct: true
label.en: Too hot for seas
label.vi: Quá nóng nên không có biển
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm: một hành tinh màu cam đỏ rực, bề mặt có những vệt sáng như nung, không thấy nước, không mây trắng. Không chữ, không mũi tên.
image.alt.en: A glowing orange planet with no water
image.alt.vi: Hành tinh cam đỏ rực, không có nước

#### option q4_frozen
correct: false
feedback.en: Being close to a star brings more warmth, not less.
feedback.vi: Ở gần ngôi sao thì được thêm hơi ấm, chứ không bớt đi.
label.en: Cold, with frozen seas
label.vi: Lạnh, biển đóng băng
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm: một hành tinh trắng xanh phủ băng, vài vết nứt băng. Không chữ, không mũi tên.
image.alt.en: An icy white planet
image.alt.vi: Hành tinh trắng phủ băng

#### option q4_like_earth
correct: false
feedback.en: Earth's distance is just right. Much closer would be much hotter.
feedback.vi: Khoảng cách của Trái Đất vừa phải. Gần hơn nhiều thì nóng hơn nhiều.
label.en: Just like Earth
label.vi: Giống hệt Trái Đất
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm: một hành tinh xanh biển có mảng đất xanh lá và mây trắng (bộ mảnh chung của Trái Đất). Không chữ, không mũi tên.
image.alt.en: A blue and green planet with clouds
image.alt.vi: Hành tinh xanh biển, xanh lá, có mây

#### option q4_no_gravity
correct: false
feedback.en: Every planet has gravity. Distance from a star does not change that.
feedback.vi: Hành tinh nào cũng có trọng lực. Khoảng cách tới ngôi sao không đổi được điều đó.
label.en: It has no gravity
label.vi: Nó không có trọng lực
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm: một hành tinh xám, vài hòn đá nhỏ lơ lửng rời xa bề mặt ra vũ trụ. Không chữ, không mũi tên.
image.alt.en: A grey planet with rocks drifting away
image.alt.vi: Hành tinh xám có đá trôi lơ lửng ra xa

### q5
id: 17ceb236-5f9c-4158-876c-d49f18b3b6c2
format: single_choice
version: 2
dok: 3
prompt.en: Why is it hard for water to stay liquid on Mars?
prompt.vi: Vì sao nước trên Sao Hoả khó ở được thể lỏng?
image.brief: Dùng lại hình `read_p2`.
image.alt.en: The Sun with Venus, Earth and Mars on their paths
image.alt.vi: Mặt Trời với Sao Kim, Trái Đất và Sao Hoả trên đường đi của chúng
hint.en: Put together what you know about distance and air.
hint.vi: Em ghép điều đã biết về khoảng cách và về không khí.
explanation_correct.en: Yes. Mars is far from the Sun with thin air. So it is very cold, and water cannot stay liquid.
explanation_correct.vi: Đúng rồi. Sao Hoả ở xa Mặt Trời và có không khí loãng. Nên nơi đó rất lạnh, nước khó ở thể lỏng.
explanation_wrong.en: The answer is distance and thin air. Mars gets so cold that water cannot stay liquid.
explanation_wrong.vi: Đáp án là khoảng cách và không khí loãng. Sao Hoả lạnh tới mức nước khó ở thể lỏng.
> SK-192: câu hỏi và hai lời giải thích không còn nói nước Sao Hoả đã đóng băng, để không nói sẵn điều câu q6 kiểm; `version` 2.
> DOK 3 (capstone): "chọn lý do đúng nhất", ghép hai mạch của chủ đề (khoảng cách tới Mặt Trời ở bài 3, 6; khí quyển và trọng lực ở bài 2) thành một lý do. Ba lý do sai đều chạm một điều có thật (màu đỏ, trọng lực, ngày Sao Hoả); `feedback` sửa điều đó, không nói đáp án. Hình câu hỏi ẩn.
> Lựa chọn `q5_no_gravity` gần ý sai `no_gravity_in_space` của bài 2 nhưng khác câu (nói về một hành tinh, không về phi hành gia trong trạm), nên không gắn key; pm muốn gắn thì thêm `misconception: no_gravity_in_space` (Scientist cho tới hai câu).

#### option q5_far_thin
correct: true
label.en: Far from the Sun, thin air
label.vi: Ở xa Mặt Trời, không khí loãng
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm: góc Mặt Trời nhỏ ở mép trái rất xa, Sao Hoả đỏ cam ở mép phải với một vành khí mỏng mảnh gần như trong suốt, chỏm cực trắng. Không chữ, không mũi tên.
image.alt.en: Mars far from the Sun, with a thin air layer
image.alt.vi: Sao Hoả ở xa Mặt Trời, có lớp khí mỏng

#### option q5_red
correct: false
feedback.en: Its red colour comes from rusty dust. That does not freeze water.
feedback.vi: Màu đỏ là do bụi bị gỉ. Màu đó không làm nước đóng băng.
label.en: Its red colour reflects the heat away
label.vi: Màu đỏ của nó hắt hết hơi nóng đi
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm: Sao Hoả đỏ thật đậm ở giữa khung, quanh viền có vài tia giấy vàng nhạt toả ra như ánh hắt; không Mặt Trời, không chữ, không mũi tên.
image.alt.en: A very red Mars with light bouncing off
image.alt.vi: Sao Hoả rất đỏ, ánh sáng hắt ra

#### option q5_no_gravity
correct: false
feedback.en: Mars has gravity. It is just weaker than Earth's.
feedback.vi: Sao Hoả có trọng lực. Chỉ là yếu hơn trọng lực Trái Đất.
label.en: It has no gravity
label.vi: Nó không có trọng lực
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm: Sao Hoả đỏ cam, vài hòn đá và mẩu băng nhỏ lơ lửng trôi ra xa bề mặt. Khác `q4_no_gravity` (hành tinh xám). Không chữ, không mũi tên.
image.alt.en: Mars with rocks and ice drifting away
image.alt.vi: Sao Hoả có đá và băng trôi ra xa

#### option q5_spin
correct: false
feedback.en: Spinning does not make a planet cold. Distance and thin air do.
feedback.vi: Tự quay không làm hành tinh lạnh đi. Khoảng cách và không khí loãng mới làm vậy.
label.en: It spins too fast
label.vi: Nó tự quay quá nhanh
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm: Sao Hoả đỏ cam với vài dải giấy mờ cong quanh xích đạo gợi quay rất nhanh. Không chữ, không mũi tên.
image.alt.en: Mars with blurred bands as if spinning fast
image.alt.vi: Sao Hoả có các dải mờ như đang quay nhanh
> SK-133: feedback không còn nêu độ dài ngày Sao Hoả (đoạn đọc không nói); chữ cũ có số liệu đã bỏ nên bỏ [CẦN KIỂM] về ngày Sao Hoả.

### q6
id: fd406c9e-74c5-4279-82ca-1e98c167f127
format: true_false
version: 1
dok: 3
misconception: mars_no_water
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Mars is a dry desert, so it has no water.
statement.vi: Sao Hoả là sa mạc khô, nên nơi đó không có nước.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `read_p4`. Từ khoá tìm ảnh (EN): Mars surface panorama rocks NASA rover
image.alt.en: A cold, rocky red desert on Mars
image.alt.vi: Sa mạc đá đỏ lạnh lẽo trên Sao Hoả
hint.en: Think about what a very cold place does to water.
hint.vi: Em nghĩ xem nơi rất lạnh làm nước thành gì.
explanation_correct.en: Most of Mars's water is frozen, in ice caps and underground. So the desert still has water.
explanation_correct.vi: Phần lớn nước trên Sao Hoả đã đóng băng, ở các chỏm băng và dưới lòng đất. Nên sa mạc ấy vẫn có nước.
explanation_wrong.en: Mars has water, but it is mostly frozen, because it is a cold desert.
explanation_wrong.vi: Sao Hoả có nước, nhưng phần lớn đã đóng băng, vì đó là một sa mạc lạnh.
feedback_true.en: A desert can still hide ice. Mars has ice caps at its poles.
feedback_true.vi: Sa mạc vẫn có thể giấu băng. Sao Hoả có chỏm băng ở hai cực.
> DOK 3: bắt lỗi suy luận "sa mạc nên không có nước" (sa mạc là nơi rất ít mưa, không phải nơi không có nước). Hình câu là chính cảnh sa mạc Na nói tới, không thấy băng, để hình không trả lời thay. `explanation_correct` đứng một mình được.

## Câu hỏi mở

> Câu "Điều gì sẽ xảy ra nếu…" (DOK 3), câu capstone: tách hai điều kiện (khoảng cách, khí quyển) để thấy cả hai đều cần. Gợi ý một trỏ tới một ví dụ có thật mà bé đã học (Mặt Trăng: cùng khoảng cách, không khí quyển), không nói kết luận.

### open
id: a673e9f2-a721-4987-8836-0f2fccd29715
type: open_response
version: 1
dok: 3
prompt.en: If a planet were at Earth's distance but had no air, could it have seas?
prompt.vi: Nếu một hành tinh ở cách Mặt Trời như Trái Đất nhưng không có không khí, nó có biển không?
image.brief: [hình vẽ] Giấy cắt style E (SK-102), nền chàm sẫm: góc Mặt Trời vàng hoè ở mép trái, bên phải một hành tinh xám trơ trụi đầy hố, không có vành khí, không mây, không nước. Không chữ, không mũi tên, không dấu hỏi.
image.alt.en: A grey planet with no air, lit by the Sun
image.alt.vi: Hành tinh xám không có không khí, được Mặt Trời chiếu sáng
hints.1.en: Think of a place at Earth's distance from the Sun with no air.
hints.1.vi: Em nghĩ tới một nơi cách Mặt Trời như Trái Đất mà không có không khí.
hints.2.en: Think about what air does for warmth and water.
hints.2.vi: Em nghĩ xem không khí giúp gì cho hơi ấm và cho nước.
sample.en: Probably not. The Moon is the same distance from the Sun, but it has no air. Its water cannot stay liquid, so it has no seas.
sample.vi: Chắc là không. Mặt Trăng cũng cách Mặt Trời như vậy, nhưng không có không khí. Nước ở đó không giữ được thể lỏng, nên Mặt Trăng không có biển.
> Câu hỏi mười lăm từ; câu mẫu hai mươi sáu từ. [CẦN KIỂM] Mặt Trăng không có khí quyển đáng kể; có băng nước ở các hố tối gần hai cực, không có nước lỏng trên bề mặt. Nguồn (chưa mở): NASA Science, "Water on the Moon", https://science.nasa.gov/moon/ .

#### point open_no_seas
text.en: Probably no seas
text.vi: Chắc là không có biển

#### point open_moon
text.en: The Moon: same distance, no air
text.vi: Mặt Trăng: cùng khoảng cách, không khí quyển

#### point open_no_liquid
text.en: No air, no liquid water
text.vi: Không khí quyển, không nước lỏng

## Từ vựng

> SK-133: ba từ core (liquid, temperature, atmosphere; core 3–5), một từ thêm (rover). K14 = 4 từ mới. Cả bốn in đậm một lần ở phần Đọc (`**rovers**{rover}`). Từ `frozen` (id `4ea8ebab-d6d5-4fea-aba4-82979b14f800`) bỏ khỏi từ vựng: thành chữ thường trong bài; Quiz vẫn dùng "frozen" như từ thông thường.

### liquid
id: 5941e2a7-8b2c-41b9-81cc-5a621f3d49b3
tier: core
term.en: liquid
term.vi: thể lỏng
example.en: Liquid water flows and fills a cup.
example.vi: Nước ở thể lỏng thì chảy được và đổ đầy cốc.
image.brief: Dùng lại hình `arrange_liquid`.
image.alt.en: A stream of water flowing between green banks
image.alt.vi: Dòng suối chảy giữa hai bờ cỏ xanh

### temperature
id: 4de2aeff-8412-4817-81f7-f4b0214a7a04
tier: core
term.en: temperature
term.vi: nhiệt độ
example.en: The temperature on Mars is very low.
example.vi: Nhiệt độ trên Sao Hoả rất thấp.
image.brief: Dùng lại hình `q1_temperature`.
image.alt.en: A thermometer with a red column
image.alt.vi: Nhiệt kế có cột màu đỏ

### atmosphere
id: f794773c-cc34-4633-b4c5-ad2f49725d81
tier: core
term.en: atmosphere
term.vi: khí quyển
example.en: Earth's atmosphere keeps us warm.
example.vi: Khí quyển của Trái Đất giữ ấm cho ta.
image.brief: Dùng lại hình `q1_atmosphere`.
image.alt.en: Earth wrapped in a soft blue layer
image.alt.vi: Trái Đất được bọc một lớp xanh nhạt

### rover
id: a6973f39-6a9a-4976-891f-339e9a615171
tier: extra
term.en: rover
term.vi: xe tự hành
example.en: A rover drives across Mars and studies rocks.
example.vi: Xe tự hành chạy trên Sao Hoả và nghiên cứu đá.
image.brief: [hình vẽ] Giấy cắt style E (SK-102), một xe tự hành sáu bánh có cột camera cao, đứng trên mặt đất đá đỏ cam dưới trời hồng nhạt; không cờ, không chữ, không logo, không người, không mũi tên.
image.alt.en: A six-wheeled rover on red rocky ground
image.alt.vi: Xe tự hành sáu bánh trên mặt đất đá đỏ
> Dạng in đậm ở đoạn năm là "rovers" (`**rovers**{rover}`, chữ thường vì không đứng đầu câu). Hình vẽ thay ảnh thật để tránh logo, cờ trên xe.

## Thưởng

### mars_ice_cap
id: 412bf6bf-47f3-448e-b327-7739eb58f744
set: solar_system
rarity: rare
name.en: Mars ice cap
name.vi: Chỏm băng Sao Hoả
tag.en: White ice at the top of Mars
tag.vi: Lớp băng trắng trên đỉnh Sao Hoả
fact.en: Each winter on Mars, part of the air freezes onto the ice caps!
fact.vi: Mỗi mùa đông trên Sao Hoả, một phần không khí đóng băng phủ lên các chỏm băng!
image.brief: [ảnh] Chỏm băng cực Bắc của Sao Hoả nhìn từ trên cao: vùng băng trắng xoáy trên nền đất nâu đỏ (ảnh ghép của tàu Mars Global Surveyor hoặc Viking, NASA, phạm vi công cộng). Không dùng ảnh ESA (CC BY-SA IGO). Không chữ, không thước tỉ lệ, không khung chú thích. Từ khoá tìm ảnh (EN): Mars north polar ice cap NASA
image.alt.en: A white ice cap on top of red Mars
image.alt.vi: Chỏm băng trắng trên đỉnh Sao Hoả đỏ
> [CẦN KIỂM] Mỗi mùa đông ở một bán cầu Sao Hoả, khoảng một phần tư khí quyển (khí các-bô-níc) đóng băng thành lớp băng khô phủ lên chỏm cực. Nguồn (chưa mở): NASA Science, "Mars' seasonal polar caps" hoặc NASA JPL, "Mars Polar Caps". Thẻ cuối chủ đề, `rarity: rare` (như đề xuất thẻ bài cuối ở chủ đề Discoverer). `fact` không trùng `fact` đoạn bốn.

## Ghi chú cho hoạ sĩ

- **Ngoại lệ Trái Đất từ vũ trụ:** `read_p2`, `arrange_orbit`, `arrange_distance`, `q1_atmosphere`, `q2_distance`, `q2_atmosphere`, `q2_moon`, `q2_tilt`, `q4_like_earth` vẽ Trái Đất theo bộ mảnh chung của Discoverer #7 (không châu lục thật). Ảnh chụp có Trái Đất (`read_p3`) phải kiểm không thấy Đông Nam Á.
- **Giấy cắt style E, không mũi tên, không chữ, không số** ở mọi hình vẽ; nhiệt kế không vạch số; xe tự hành không cờ, không logo.
- **Cặp, chuỗi so sánh (luật khung 8):** ba hình Dừng lại nghĩ cùng mặt đất đỏ, cùng trời, chỉ khác chỗ nước; bốn lựa chọn q3 cùng cảnh đất đỏ, cùng bố cục, chỉ khác một chi tiết; các hành tinh q4 cùng cỡ, cùng nền.
- **Chơi `row` sáu ô:** thẻ vuông, mỗi thẻ một cảnh hay một sơ đồ, không thẻ nào có mũi tên (app vẽ mũi tên giữa các ô).
- **Ảnh chụp mới:** `read_p1` (suối rừng), `read_p3` (mép khí quyển từ ISS), `read_p4` (mặt đất Sao Hoả từ xe tự hành; giấy phép JPL đã kiểm, phạm vi công cộng), `read_p5` (châu thổ Eberswalde từ quỹ đạo; NASA, không ESA), `mars_ice_cap`. Mượn: `explore_mars` (w1), `read_p4` bài 4 (w2), `q1_axis` bài 4, `q1_orbit` và `q2_wind` bài 5.
- **Số chỗ dùng mỗi ảnh** (tối đa ba; lượt Khởi động cộng Quiz mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p2` | đoạn hai, hình câu q1, hình câu q5 (ẩn) | 3 |
| `read_p4` | đoạn bốn, hình câu q6 | 2 |
| `read_think_ice` | Dừng lại nghĩ, hình câu q3 (ẩn) | 2 |
| `arrange_liquid` | thẻ Chơi, hình câu q2 (ẩn), từ `liquid` | 3 |
| `q1_atmosphere` | thẻ từ q1, từ `atmosphere` | 2 |
| `q1_temperature` | thẻ từ q1, từ `temperature` | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt Khởi động cộng Quiz, ảnh hiện: `explore_mars` (w1), `read_p4` bài 4 (w2), bốn lựa chọn w3 (mượn bài 7, thêm 02/12), `read_p2` (hình câu q1), bốn thẻ q1, năm lựa chọn q2, bốn lựa chọn q3, bốn lựa chọn q4, bốn lựa chọn q5, `read_p4` (q6). Không ảnh nào hiện hai lần; không ảnh nào vừa là lựa chọn vừa là thẻ từ (`q1_axis` là thẻ từ, `q2_tilt` vẽ riêng).
- **Số hình cần làm:** ảnh thật mới 5 (`read_p1`, `read_p3`, `read_p4`, `read_p5`, `mars_ice_cap`); hình vẽ giấy cắt mới 31 (đoạn hai 1, Dừng lại nghĩ 3, thẻ Chơi 6, thẻ q1 2, lựa chọn q2 4, lựa chọn q3 4, hình câu q4 1, lựa chọn q4 4, lựa chọn q5 4, câu hỏi mở 1, từ `rover` 1); mượn 5.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` ×2 + `single_choice` w3 (cả ba `recall_from.kind: lesson`; w3 thêm 02/12, `id` trống, chạy `ids`). Đọc: `read_passage` (`read`, năm đoạn, `stop.after: 3`, ba `think`, một `fact` ở đoạn bốn, bốn từ in đậm, trong đó `**rovers**{rover}`), `word_list` (ba từ core; `frozen` đã bỏ, SK-133). Chơi: `arrange_board` `row` (sáu ô, `fixed: arrange_s1`, năm thẻ bé đặt). Không thí nghiệm. Quiz: `fill_blank_bank`, `multi_choice` (năm lựa chọn, hai đúng), `single_choice` ×3, `true_false` lời Na. DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `mars_ice_cap` (`rarity: rare`).
- **Capstone:** `_topic.md` khối `### 08-sao-hoa-co-su-song-khong` có `tier: 4`, `capstone: true`. `rules.json › scientist.topic.capstone_strands_min` chưa có (SK-081 ghi để sau); các mạch bài này nối ghi ở Mục tiêu.
- **Tham chiếu:** `misconception: mars_no_water` (q6) → `_topic.md`. `recall_from.lesson`: `he-mat-troi/cac-hanh-tinh-da`, `he-mat-troi-va-trong-luc/vi-sao-co-mua`. Ảnh mượn trỏ sang bài 5 (`q1_orbit`, `q2_wind` ở `he-mat-troi-va-trong-luc/mat-trang-va-thuy-trieu`) và bài 4.
- **Màn Chơi, ví dụ để kiểm:** ô một có sẵn "The Sun". Bản đặt sai cho lần kiểm tra một: đổi chỗ `arrange_warm` và `arrange_liquid` → hai thẻ đó về kho, các ô khác khoá; bé bấm loa ở `arrange_liquid` nghe "In gentle warmth, water does not freeze or boil away." Lần hai đặt đúng → `messages.done`.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 47 · 37 · 33 · 39 · 44 = 200 (SK-133); câu Dừng lại nghĩ 15; lựa chọn tối đa 4 từ; `fact` 11; câu hỏi mở 15; câu mẫu 26; ý dài nhất 6. Câu EN dài nhất 15 từ (câu hỏi mở, `stop.question` hai câu mười và năm).
- **Giọng đọc:** VI không chữ số, không ký hiệu. Nghe thử VI "khí quyển", "thể lỏng", "xe tự hành", "chỏm băng". EN nghe thử "atmosphere", "temperature", "riverbeds", "rovers".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** liquid, energy, temperature, distance, orbit, atmosphere, blanket, harmful, rays, gravity, desert, thinner, frozen, ice caps, surface, riverbeds, rovers, spacecraft, signs, thermometer, unexpected.
