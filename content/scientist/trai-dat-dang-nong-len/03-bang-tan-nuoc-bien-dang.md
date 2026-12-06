---
id: c89f7bde-b5da-4bfb-9ee0-77ea27aaea12
topic: trai-dat-dang-nong-len
slug: bang-tan-nuoc-bien-dang
order: 3
stage: core
est_minutes: 15
sensitive: false
archived: false
ai_draft: true
thinking_tool: spectrum
---

## Tiêu đề
en: Melting ice, rising seas
vi: Băng tan, nước biển dâng
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (`climate-change-and-sustainability-non-statutory` bài 3). Tên đã bỏ "đồng bằng sông Cửu Long" ở SK-100 (G2).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-110, ngày 05/12/2026, người A. Mọi dòng `id:` để trống; dev chạy `ids` sau bài 2.

## Mục tiêu
en: I can explain which melting ice raises the sea, and which does not.
vi: Em giải thích được băng nào tan thì làm nước biển dâng, băng nào thì không.
> Mười ba từ EN. G1: hiện tượng tự nhiên đúng ở mọi nơi. G2: tên bài, Mục tiêu, ý chính không có tên nước, tên vùng. G5: châu thổ Mê Kông đứng cạnh Băng-la-đét, Hà Lan và các đảo Thái Bình Dương trong một câu (đoạn bốn), không là ví dụ duy nhất.
> Ranh giới (G4): Discoverer *Nước đổi dạng* bài 7 dạy sông băng, tảng băng trôi, băng nổi; Scientist *Lịch sử Trái Đất* bài 5 dạy lớp băng phủ, mực nước biển hạ thời băng hà và thí nghiệm "Melting land ice" (băng trên đất tan làm nước dâng). Bài này không lặp thí nghiệm đó; phần mới là **băng nổi tan thì hầu như không đổi mực nước** (thí nghiệm "Melting floating ice"), so ba loại băng trên đất, nước ấm chiếm chỗ hơn, bờ thấp và thiên nhiên che chắn bờ.
> Điều tích cực của bài (luật riêng SK-110): rừng ngập mặn, bãi lầy mặn, rạn san hô che chắn bờ, có nơi bờ bồi cao dần; vệ tinh giúp thấy thay đổi sớm. Giọng sự thật, không doạ: không cảnh nhà ngập, người lội nước, không "sẽ biến mất".

## Ý chính
1.en: When ice on land melts, the sea level rises.
1.vi: Khi băng trên đất liền tan, mực nước biển dâng lên.
2.en: Melting sea ice hardly changes the sea level, because it already floats.
2.vi: Băng biển tan hầu như không làm đổi mực nước biển, vì nó vốn đã nổi.
3.en: Low-lying coasts and islands feel rising seas first.
3.vi: Bờ biển và đảo thấp chịu nước biển dâng trước tiên.
> Từ cụ thể tới trừu tượng: băng trên đất tan thì thêm nước → băng nổi tan thì không (bác ý sai `all_melting_ice_raises_sea`) → nơi nào chịu trước. Câu EN chín, mười hai, tám từ.
> Ghép ý chính với đoạn đọc (đếm tay; máy chạy `--key-points` lại): ý một ↔ đoạn hai (trùng nguyên câu đầu; chung với đoạn một ba từ "ice", "land", "sea"); ý hai ↔ đoạn ba (trùng nguyên câu đầu; chung với đoạn hai bốn từ); ý ba ↔ đoạn bốn (trùng nguyên câu đầu; chung với đoạn ba không từ nào).

## Khởi động

> Hai câu, DOK một: w1 ôn Discoverer *Nước đổi dạng* bài 7 (băng nổi trên nước; nền cho đoạn ba và thí nghiệm); w2 ôn Scientist *Lịch sử Trái Đất và sự sống* bài 5 (thời băng hà mực nước biển hạ; nền cho đoạn hai).

### w1
id: e8550cc0-9084-4b17-a64a-e7cba931af9c
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: nuoc-doi-dang/bang-o-hai-cuc-va-tren-nui-cao
prompt.en: Ice floats on water.
prompt.vi: Băng nổi trên mặt nước.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), khung ngang 4:3: mặt cắt một vùng biển lạnh xanh lam, một khối băng trắng nổi, phần lớn khối chìm dưới mặt nước, chỉ một chỏm nhỏ nhô lên. Không người, không thuyền, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): floating ice block mostly underwater cutaway illustration
image.alt.en: A block of ice in the sea, mostly underwater
image.alt.vi: Khối băng trên biển, phần lớn chìm dưới nước
answer: true
hint.en: Think about the iceberg: where was most of it hiding?
hint.vi: Em nhớ lại tảng băng trôi: phần lớn của nó nấp ở đâu?
explanation_correct.en: Yes. Ice floats, with most of it below the surface.
explanation_correct.vi: Đúng rồi. Băng nổi, phần lớn nằm dưới mặt nước.
explanation_wrong.en: It is true. Ice is lighter than the same amount of water, so it floats.
explanation_wrong.vi: Câu này đúng. Băng nhẹ hơn cùng một lượng nước, nên băng nổi.
feedback_false.en: Icebergs drift on the sea. Ice is lighter than water.
feedback_false.vi: Tảng băng trôi lênh đênh trên biển. Băng nhẹ hơn nước.

### w2
id: d721256e-79f9-4675-a8dc-844e3b879909
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: lich-su-trai-dat-va-su-song/thoi-ky-bang-ha
prompt.en: In the last ice age, what happened to the sea level?
prompt.vi: Vào thời kỳ băng hà gần nhất, mực nước biển đã thế nào?
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `coastLevel`, khung ngang 4:3: mặt cắt một bờ biển dốc thoai thoải nhìn ngang, đất liền bên trái có tuyết và băng phủ, biển bên phải; mặt nước ở mức vừa. Không mũi tên, không chữ, không vạch số. Từ khoá tìm ảnh (EN): sloping coast cutaway icy land sea illustration
image.alt.en: A sloping coast with icy land beside the sea
image.alt.vi: Bờ biển thoai thoải, đất liền phủ băng cạnh biển
hint.en: Remember where the water that made the huge ice sheets came from.
hint.vi: Em nhớ lại nước làm nên những lớp băng phủ khổng lồ đã đến từ đâu.
explanation_correct.en: Yes. So much water froze on land that the sea level dropped.
explanation_correct.vi: Đúng rồi. Rất nhiều nước đóng băng trên đất liền, nên mực nước biển hạ xuống.
explanation_wrong.en: The answer is that it dropped. Water was locked up as ice on land.
explanation_wrong.vi: Đáp án là mực nước hạ xuống. Nước bị giữ lại thành băng trên đất liền.
> Bốn lựa chọn giấy cắt cùng mẫu `coastLevel` khung dọc 4:5 (cùng bờ biển, khác mức nước). Hình câu hỏi giấy cắt (app ẩn), mặt nước ở mức vừa, không lộ đáp án.

#### option w2_dropped
correct: true
label.en: It dropped
label.vi: Mực nước hạ xuống
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `coastLevel`, khung dọc 4:5: cùng bờ biển, mặt nước thấp hẳn, lộ ra một dải đất rộng trước kia nằm dưới biển. Bốn lựa chọn cùng bờ, cùng góc. Không mũi tên, không chữ, không vạch số. Từ khoá tìm ảnh (EN): coast cutaway low sea wide land showing illustration
image.alt.en: The same coast with the sea much lower
image.alt.vi: Cùng bờ biển, mặt nước thấp hẳn

#### option w2_rose
correct: false
feedback.en: The water was stuck as ice on land, so less was left in the sea.
feedback.vi: Nước bị giữ thành băng trên đất liền, nên biển còn ít nước hơn.
label.en: It rose
label.vi: Mực nước dâng lên
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng bờ biển: mặt nước cao, phủ lên phần chân đất liền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): coast cutaway high sea level illustration
image.alt.en: The same coast with the sea higher up
image.alt.vi: Cùng bờ biển, mặt nước dâng cao

#### option w2_same
correct: false
feedback.en: Huge ice sheets took water from the sea. The level could not stay the same.
feedback.vi: Những lớp băng phủ khổng lồ lấy nước từ biển. Mực nước không thể giữ nguyên.
label.en: It stayed the same
label.vi: Mực nước giữ nguyên
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng bờ biển: mặt nước ở đúng mức vừa như hình câu hỏi, đất liền không băng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): coast cutaway normal sea level no ice illustration
image.alt.en: The same coast with the sea at its usual level
image.alt.vi: Cùng bờ biển, mặt nước ở mức bình thường

#### option w2_dry
correct: false
feedback.en: The sea fell a lot, but it never dried up.
feedback.vi: Mực nước biển hạ nhiều, nhưng biển chưa bao giờ cạn khô.
label.en: The sea dried up
label.vi: Biển cạn khô
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng bờ biển: không còn nước, đáy biển nứt nẻ khô. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): coast cutaway dry cracked seabed illustration
image.alt.en: The same coast with a dry, cracked seabed
image.alt.vi: Cùng bờ biển, đáy biển khô nứt nẻ

## Đọc

> Năm đoạn, hai trăm mười bốn từ EN (đếm tay 05/12: bốn mươi ba, bốn mươi lăm, bốn mươi ba, ba mươi tám, bốn mươi lăm), mỗi câu tối đa mười bốn từ. Ký tự EN (bỏ `**`, `{key}`, đếm tay): khoảng 224 · 250 · 240 · 225 · 263. VI khoảng 231 · 255 · 228 · 244 · 262. Dưới mức 290 / 270; sát nhất là đoạn năm, nhờ máy đếm lại.
> Mạch: băng nằm ở hai kiểu nơi (trên biển, trên đất) → băng trên đất tan thì nước biển dâng (ngược với thời băng hà) → băng nổi tan thì hầu như không đổi → bờ thấp chịu trước, nước ấm cũng chiếm chỗ hơn; ví dụ bốn nơi ở bốn châu → thiên nhiên che chắn bờ, vệ tinh theo dõi băng.
> Dừng lại nghĩ sau đoạn hai: băng nổi tan thì mực nước thế nào; đoạn ba trả lời, thí nghiệm kiểm lại.
> Từ in đậm: sea ice (đoạn một), meltwater (đoạn hai), low-lying (đoạn bốn), salt marshes (đoạn năm). Không in đậm `glacier`, `iceberg`, `float` (Discoverer *Nước đổi dạng* bài 7), `ice sheet`, `sea level`, `ice age` (*Lịch sử Trái Đất* bài 5), `delta`, `flood` (Discoverer), `mangrove`, `coral`, `reef` (Discoverer), `trap` (bài 2), `melt`, `expand`.

### read
id: 26243d2d-9fa4-44f1-872f-0790d3aca2ea
type: read_passage
version: 1
stop.after: 2
stop.question.en: Ice floating on the sea melts. What happens to the sea level?
stop.question.vi: Băng nổi trên biển tan ra. Mực nước biển sẽ thế nào?

#### paragraph read_p1
text.en: Earth's ice is found in two kinds of places. Some floats on the sea near the poles, as **sea ice**. The rest sits on land, in glaciers and huge ice sheets. The two biggest sheets cover Greenland and, biggest of all, Antarctica.
text.vi: Băng trên Trái Đất nằm ở hai kiểu nơi. Một phần nổi trên biển gần hai cực, gọi là băng biển. Phần còn lại nằm trên đất liền, trong sông băng và những lớp băng phủ khổng lồ. Hai lớp băng phủ lớn nhất ở đảo Grin-len và, lớn nhất là ở Nam Cực.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `iceTwoPlaces`, khung ngang 3:2: mặt cắt một vùng cực nhìn ngang; bên trái là đất liền đá xám có một lớp băng phủ trắng rất dày, rìa băng chảy ra tới biển; bên phải là biển xanh lam sẫm có những mảng băng biển mỏng, phẳng nổi trên mặt. Không bản đồ, không đường viền lục địa thật, không người, không con vật, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): polar cutaway thick ice sheet on land thin sea ice on ocean illustration
image.alt.en: A thick ice sheet on land, thin sea ice offshore
image.alt.vi: Lớp băng phủ dày trên đất, băng biển mỏng ngoài khơi
> Bốn mươi ba từ; câu dài nhất mười hai từ (câu hai). Hình không vẽ bản đồ Grin-len, Nam Cực (luật bản đồ; Quy ước hình của `_topic.md`).
> [CẦN KIỂM] Gần như toàn bộ băng trên đất liền nằm ở hai lớp băng phủ Nam Cực và Grin-len; Nam Cực lớn hơn nhiều. Nguồn (chưa mở): NSIDC, "Quick facts on ice sheets"; NSIDC, "Quick facts on Arctic sea ice". Phiên âm VI "Grin-len" chờ nghe thử.

#### paragraph read_p2
text.en: When ice on land melts, the sea level rises. **Meltwater**{meltwater} pours off glaciers and ice sheets into rivers and the sea. In an ice age, the opposite happened: sea water ended up frozen on land. Today, land ice is shrinking, so that water is returning.
text.vi: Khi băng trên đất liền tan, mực nước biển dâng lên. Nước băng tan chảy từ sông băng và lớp băng phủ ra sông, ra biển. Thời băng hà thì ngược lại: nước biển bị giữ thành băng trên đất liền. Ngày nay, băng trên đất liền đang nhỏ lại, nên nước ấy đang quay về.
image.brief: [ảnh] Một dòng nước băng tan màu xanh lam chảy thành suối trên mặt sông băng hoặc từ chân sông băng ra, có đá và băng hai bên, ban ngày (Commons CC0, CC BY, hoặc NASA, USGS, NPS phạm vi công cộng). Không người, không lều, không chữ. Từ khoá tìm ảnh (EN): meltwater stream on glacier surface
image.alt.en: A blue stream of meltwater running across a glacier
image.alt.vi: Dòng nước băng tan xanh lam chảy trên sông băng
> Bốn mươi lăm từ; câu dài nhất mười bốn từ (câu ba). Câu ba nối *Lịch sử Trái Đất* bài 5 (bé đã làm thí nghiệm "Melting land ice"), không dạy lại.
> [CẦN KIỂM] Hai lớp băng phủ Grin-len, Nam Cực và các sông băng đang mất khối lượng, góp phần làm mực nước biển dâng. Nguồn (chưa mở): NASA, "Ice sheets" (climate.nasa.gov/vital-signs); NSIDC, "Ice sheets".

#### think read_think_rises
label.en: It rises a lot
label.vi: Dâng lên nhiều
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `coastLevel`, khung tròn: một bờ đá thấp, mặt biển dâng cao phủ gần hết bờ, vài mảng băng biển đã tan thành nước. Ba lựa chọn cùng bờ, cùng góc. Không mũi tên, không chữ, không vạch số. Từ khoá tìm ảnh (EN): low rocky shore sea level high illustration
image.alt.en: A low shore with the sea much higher
image.alt.vi: Bờ thấp, mặt biển dâng cao hơn nhiều
#### think read_think_same
label.en: It hardly changes
label.vi: Hầu như không đổi
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng bờ: mặt biển ở mức thường, mảng băng biển đã tan, nước vẫn ở cùng chỗ. Không mũi tên, không chữ, không vạch số. Từ khoá tìm ảnh (EN): low rocky shore sea level unchanged illustration
image.alt.en: The same shore with the sea at its usual level
image.alt.vi: Cùng bờ, mặt biển ở mức thường

#### think read_think_drops
label.en: It drops a lot
label.vi: Hạ xuống nhiều
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng bờ: mặt biển hạ thấp, lộ ra nhiều đá dưới chân bờ. Không mũi tên, không chữ, không vạch số. Từ khoá tìm ảnh (EN): low rocky shore sea level low rocks showing illustration
image.alt.en: The same shore with the sea much lower
image.alt.vi: Cùng bờ, mặt biển hạ thấp
> Câu hỏi mười hai từ (hai câu, sáu và sáu); lựa chọn dài nhất ba từ. Không chấm; đoạn ba trả lời, thí nghiệm cho bé tự thấy.

#### paragraph read_p3
text.en: Melting sea ice hardly changes the sea level, because it already floats. Floating ice pushes aside its own weight of water. When it melts, the water fills almost exactly that space. Ice cubes melting in a glass of water show the same thing.
text.vi: Băng biển tan hầu như không làm đổi mực nước biển, vì nó vốn đã nổi. Băng nổi đẩy sang bên một lượng nước nặng bằng chính nó. Khi tan, nước băng lấp gần đúng chỗ trống ấy. Đá viên tan trong cốc nước cũng cho thấy điều này.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `floatCup`, khung ngang 3:2, hai khung cạnh nhau cùng một cốc nhựa trong trên bàn gỗ: khung trái có ba viên đá nổi trong nước, một dải băng dính trắng ngang mặt nước ở ngoài cốc; khung phải đá đã tan hết, mặt nước vẫn ngang dải băng dính. Không tay, không nhãn cốc, không mũi tên, không chữ, không vạch số. Từ khoá tìm ảnh (EN): clear cup floating ice then melted same water line tape illustration
image.alt.en: Floating ice in a cup, then melted, same water line
image.alt.vi: Đá nổi trong cốc, rồi tan hết, mặt nước vẫn như cũ
> Bốn mươi ba từ; câu dài nhất mười hai từ (câu một). Đoạn bác ý sai `all_melting_ice_raises_sea`; thí nghiệm và câu q6 kiểm lại. Hình đoạn này là mẫu `floatCup` của thí nghiệm, nhưng là hình riêng (hai khung), không trùng hình bước nào.
> [CẦN KIỂM] Nguyên lý Ác-si-mét: băng nổi chiếm chỗ một lượng nước nặng bằng nó; tan ra thì lấp gần đúng thể tích ấy. Băng biển là nước ngọt hơn nước biển nên tan có làm mực nước biển nhích lên rất ít (khoảng vài xăng-ti-mét nếu mọi băng nổi tan), nên chữ cho trẻ nói "hardly" · "hầu như không". Nguồn (chưa mở): NSIDC, "Quick facts on Arctic sea ice"; NASA Climate Kids, "Sea level rise".

#### paragraph read_p4
text.en: **Low-lying**{low_lying} coasts and islands feel rising seas first. Sea level has risen about twenty centimetres since 1900. Warmer water also takes up a little more space. Examples include the Mekong Delta, Bangladesh, the Netherlands and many Pacific islands.
text.vi: Bờ biển và đảo thấp chịu nước biển dâng trước tiên. Từ năm một nghìn chín trăm, nước biển đã dâng khoảng hai mươi xăng-ti-mét. Nước ấm hơn cũng chiếm chỗ hơn một chút. Ví dụ như châu thổ Mê Kông, Băng-la-đét, Hà Lan và nhiều đảo Thái Bình Dương.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `lowCoast`, khung ngang 3:2: mặt cắt nhìn ngang một bờ biển rất thấp, phẳng: ruộng lúa xanh và vườn dừa ở ngay sát mặt biển, bên phải xa là một hòn đảo san hô thấp có vài cây dừa; mặt biển chỉ thấp hơn đất một chút. Không nhà ngập, không người, không bản đồ, không mũi tên, không chữ, không vạch số. Từ khoá tìm ảnh (EN): very low flat coast rice fields palms low island cutaway illustration
image.alt.en: Flat fields and a low island, just above the sea
image.alt.vi: Ruộng phẳng và đảo thấp, chỉ cao hơn mặt biển một chút
> Ba mươi tám từ; câu dài nhất mười hai từ (câu bốn). G5: châu thổ Mê Kông đứng cạnh Băng-la-đét (châu Á), Hà Lan (châu Âu) và các đảo Thái Bình Dương; chỉ là ví dụ nơi thấp, không đổ lỗi, không nói nơi nào "sẽ chìm" (luật riêng SK-110). Hình là cảnh chung, không bản đồ, không vẽ nơi cụ thể.
> [CẦN KIỂM] Mực nước biển trung bình toàn cầu dâng khoảng hai mươi tới hai mươi bốn xăng-ti-mét từ khoảng năm một nghìn chín trăm; khoảng một phần ba tới một nửa do nước biển ấm lên nở ra, phần còn lại do băng trên đất tan. Châu thổ Mê Kông, Băng-la-đét, Hà Lan, các đảo san hô Thái Bình Dương là vùng thấp, phần lớn chỉ cao vài mét trên mặt biển. Nguồn (chưa mở): NOAA Climate.gov, "Climate change: global sea level"; NASA, "Sea level" (climate.nasa.gov/vital-signs); IPCC AR6 WG1 chương 9.

#### paragraph read_p5
text.en: Nature helps protect many coasts. Mangrove roots slow down waves and trap mud. **Salt marshes**{salt_marsh} and coral reefs also calm the sea. As mud builds up, some marshes and mangrove shores grow higher. Satellites watch the ice closely, so scientists spot changes early.
text.vi: Thiên nhiên giúp che chắn nhiều vùng bờ biển. Rễ cây ngập mặn làm sóng chậm lại và giữ bùn. Bãi lầy mặn và rạn san hô cũng làm biển dịu đi. Khi bùn bồi lên, có những bãi lầy và bờ rừng ngập mặn cao dần. Vệ tinh dõi theo băng, nên các nhà khoa học sớm thấy thay đổi.
image.brief: [ảnh] Một bờ rừng ngập mặn lúc nước lên, thấy rõ rễ chống cong chằng chịt trên mặt nước nông, sóng nhỏ vỡ trước rừng (Commons CC0, CC BY, hoặc NOAA phạm vi công cộng). Không người, không thuyền, không cọc, không biển chữ. Từ khoá tìm ảnh (EN): mangrove prop roots shoreline small waves
image.alt.en: Mangrove roots standing in shallow water by the shore
image.alt.vi: Rễ cây ngập mặn đứng trong nước nông ven bờ
> Bốn mươi lăm từ; câu dài nhất mười một từ (câu bốn). Điều tích cực của bài. Không viết "em hãy trồng rừng" (G3); không tên khu bảo tồn, nước nào.
> [CẦN KIỂM] Rừng ngập mặn, bãi lầy mặn, rạn san hô làm giảm năng lượng sóng; nhiều bãi lầy mặn và rừng ngập mặn tích bùn nên mặt đất cao dần, có nơi theo kịp nước biển dâng chậm. Vệ tinh (ví dụ GRACE, ICESat) đo khối lượng và độ dày băng. Nguồn (chưa mở): NOAA Ocean Service, "How do coastal wetlands protect coasts?"; USGS, "Coastal wetlands and sea-level rise"; NASA, "Ice sheets". Không nêu tên vệ tinh trong chữ cho trẻ (G2).

### new_words
id: 50409084-a849-4506-960e-f32ee21e992c
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: sea_ice, meltwater, low_lying, salt_marsh

## Chơi

> Thang `arrange_board` / `axis` (khớp `thinking_tool: spectrum`): "băng nào tan thêm nhiều nước nhất cho biển", ý chính một và hai. Bốn ô, **không ô mốc**, bé đặt bốn thẻ: băng nổi trên biển → sông băng trên núi → lớp băng phủ Grin-len → lớp băng phủ Nam Cực. Chế độ `check_all`. Bậc 2: `axis` không mốc, hai nhãn đầu trục, không số đo.
> Bốn thẻ giấy cắt style E mẫu `iceKinds`, cùng khung, cùng nền trời xám xanh nhạt, crop vuông một trên một; mỗi thẻ vẽ một loại băng, cỡ băng tăng rõ: mảng băng mỏng nổi trên biển; một dòng sông băng nhỏ trong thung lũng núi; một lớp băng phủ dày trên một vùng đất rộng có rìa chảy ra biển; một lớp băng phủ còn dày hơn, rộng tới chân trời. Không bản đồ, không đường viền đảo hay lục địa thật. `axis` không có `background_image`.
> Nhãn thẻ dài nhất: EN "Greenland ice sheet", "Antarctic ice sheet" mười chín ký tự, từ dài nhất "Greenland", "Antarctic" chín ký tự; VI "Băng nổi trên biển", "Sông băng trên núi" mười tám ký tự (luật SK-116: EN hai mươi hai, VI hai mươi mốt, từ EN mười).
> Khác Chơi bài 2 (`row`) và bài 4 (`cycle`). Thang này không lặp thang bài 1 (cùng `axis`, khác ý, không kề nhau).

### arrange
id: 8756baae-96eb-4c40-91ce-462619dd059c
type: arrange_board
version: 1
layout: axis
prompt.en: If each kind of ice melted, how much water would the sea gain?
prompt.vi: Nếu mỗi loại băng tan hết, biển sẽ có thêm bao nhiêu nước?
axis.low.en: Adds almost no water
axis.low.vi: Hầu như không thêm
axis.high.en: Adds the most water
axis.high.vi: Thêm nhiều nước nhất
messages.start.en: Think about where each ice sits: on the sea, or on land?
messages.start.vi: Em nghĩ xem mỗi loại băng nằm ở đâu: trên biển hay trên đất liền?
messages.done.en: Yes! Land ice adds water to the sea, and the biggest sheets hold the most.
messages.done.vi: Đúng rồi! Băng trên đất liền thêm nước cho biển, và lớp băng phủ lớn nhất chứa nhiều nhất.

#### slot arrange_s1
answer: arrange_sea_ice

#### slot arrange_s2
answer: arrange_glaciers

#### slot arrange_s3
answer: arrange_greenland

#### slot arrange_s4
answer: arrange_antarctic

#### card arrange_sea_ice
label.en: Floating sea ice
label.vi: Băng nổi trên biển
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `iceKinds`, vuông 1:1, nền trời xám xanh nhạt: vài mảng băng trắng mỏng, phẳng nổi trên mặt biển xanh lam sẫm. Bốn thẻ cùng khung. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): thin flat sea ice floes on dark sea illustration
image.alt.en: Thin, flat pieces of ice floating on the sea
image.alt.vi: Những mảng băng mỏng phẳng nổi trên biển
feedback.en: This ice already floats. How much new water could its melting add?
feedback.vi: Băng này vốn đã nổi. Nó tan thì thêm được bao nhiêu nước mới?

#### card arrange_glaciers
label.en: Mountain glaciers
label.vi: Sông băng trên núi
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung: một dòng sông băng trắng xanh hẹp nằm giữa hai sườn núi đá, chảy xuống thung lũng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): narrow mountain glacier valley illustration
image.alt.en: A narrow glacier between rocky mountain slopes
image.alt.vi: Dòng sông băng hẹp giữa hai sườn núi đá
feedback.en: Mountain glaciers sit on land, but each one is fairly small.
feedback.vi: Sông băng trên núi nằm trên đất liền, nhưng mỗi dòng khá nhỏ.

#### card arrange_greenland
label.en: Greenland ice sheet
label.vi: Băng phủ Grin-len
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung: một lớp băng phủ trắng dày trùm lên một vùng đất rộng có núi đá nhô ở rìa, rìa băng chảy ra biển. Không bản đồ, không đường viền đảo thật, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): thick ice sheet over wide land edge reaching sea illustration
image.alt.en: A thick ice sheet over wide land, reaching the sea
image.alt.vi: Lớp băng phủ dày trên vùng đất rộng, tràn ra biển
feedback.en: This sheet covers a big island. Is it the biggest ice on Earth?
feedback.vi: Lớp băng này phủ một hòn đảo lớn. Nó có phải khối băng lớn nhất không?

#### card arrange_antarctic
label.en: Antarctic ice sheet
label.vi: Băng phủ Nam Cực
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung: một lớp băng phủ còn dày hơn thẻ trước, trắng tinh, rộng tới tận chân trời, chỉ một đỉnh núi đá nhỏ nhô lên. Không bản đồ, không đường viền lục địa thật, không chim cánh cụt, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): vast thicker ice sheet to horizon illustration
image.alt.en: A vast ice sheet stretching to the horizon
image.alt.vi: Lớp băng phủ mênh mông tới chân trời
feedback.en: This sheet covers a whole continent. How does it compare with the rest?
feedback.vi: Lớp băng này phủ cả một lục địa. Nó so với các khối khác thế nào?
> `feedback` hỏi về chính thẻ, không nói ô số mấy; EN dài nhất bảy mươi hai ký tự (`arrange_antarctic`), VI dài nhất bảy mươi ký tự (`arrange_greenland`). `start` năm mươi lăm ký tự EN, `done` bảy mươi ba ký tự EN, chín mươi tư VI (luật: bảy mươi tám EN, một trăm VI). Nhãn trục EN hai mươi, mười chín ký tự; VI mười tám, hai mươi. Nhờ máy đếm lại.
> [CẦN KIỂM] Nếu tan hết: lớp băng phủ Nam Cực tương đương khoảng năm mươi tám mét nước biển, Grin-len khoảng bảy mét, mọi sông băng núi khoảng ba mươi hai xăng-ti-mét; băng biển hầu như không thêm. Đây là thí nghiệm tưởng tượng để so cỡ, không phải dự báo; chữ cho trẻ không nêu số mét, không nói "sẽ tan hết". Nguồn (chưa mở): NSIDC, "Quick facts on ice sheets"; USGS, "Sea level and climate" (Fact Sheet 002-00).

## Thí nghiệm

> Thí nghiệm "Melting floating ice" · "Băng nổi tan": bé thả đá viên vào cốc nước, dán băng dính đánh dấu mặt nước, chờ đá tan rồi so. Nối thẳng đoạn ba (ý chính hai), câu Dừng lại nghĩ, câu q6 (`all_melting_ice_raises_sea`) và câu hỏi mở. Là thí nghiệm duy nhất của bài 1–4 (`_topic.md` Lộ trình).
> **Không lặp *Lịch sử Trái Đất* bài 5** ("Melting land ice": đá đặt trên cốc úp, nước dâng). Ở đây chỉ có băng nổi; câu cuối giải thích nhắc băng trên đất là khác (bé có thể đã làm thí nghiệm kia).
> Đồ dùng bốn món, đều trong `material_ids`: `cup` (nhãn ghi "clear plastic" · "nhựa trong"), `ice`, `water`, `sticky_tape`. Không lửa, dao, điện, nước nóng, hoá chất; không ăn, không ngậm đá; cốc nhựa, không thuỷ tinh. Dùng nước máy thường (không pha muối, để khỏi rối).

### exp
id: b833c9f8-726d-4c43-8388-a24c43954230
type: home_experiment
version: 1
minutes: 30
title.en: Melting floating ice
title.vi: Băng nổi tan
goal.en: Find out if melting floating ice makes the water rise.
goal.vi: Tìm hiểu xem băng nổi tan ra có làm nước dâng lên không.
safety.en: Use a plastic cup, and wipe up any spills so nobody slips.
safety.vi: Dùng cốc nhựa, và lau ngay nước đổ để không ai bị trượt ngã.
predict.question.en: When the floating ice melts, where will the water line be?
predict.question.vi: Khi đá nổi tan hết, mặt nước sẽ ở đâu?
observe.question.en: Where was the water line after the ice melted?
observe.question.vi: Sau khi đá tan, mặt nước đã ở đâu?
explanation.en: The water usually stays at the tape. Floating ice already pushes aside its own weight of water. When it melts, it fills that same space. Sea ice works the same way. Ice on land is different: it adds new water to the sea.
explanation.vi: Mặt nước thường vẫn ngang dải băng dính. Đá nổi vốn đã đẩy sang bên một lượng nước nặng bằng chính nó. Khi tan, nước đá lấp đúng chỗ ấy. Băng biển cũng vậy. Băng trên đất liền thì khác: nó thêm nước mới cho biển.
> Giải thích bốn mươi mốt từ EN (giới hạn bốn mươi lăm). Mục tiêu mười từ. Câu dự đoán mười một từ.
> Kết quả ở nhà có thể khác chút ít: nước đọng ngoài cốc, nước bay hơi, hay bé lỡ chạm cốc làm mặt nước nhích. Giải thích nói điều thường thấy ("usually"), không nói em làm sai. `minutes: 30` vì đá cần khoảng nửa giờ để tan.

#### material exp_cup
material_id: cup
label.en: a clear plastic cup
label.vi: một cốc nhựa trong

#### material exp_ice
material_id: ice
label.en: three ice cubes
label.vi: ba viên đá

#### material exp_water
material_id: water
label.en: tap water
label.vi: nước máy

#### material exp_tape
material_id: sticky_tape
label.en: sticky tape
label.vi: băng dính

#### predict exp_pred_above
label.en: Above the tape
label.vi: Cao hơn băng dính
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `floatCup`: cùng cốc nhựa trong trên bàn gỗ sáng, nhìn ngang, đá đã tan hết; mặt nước cao hơn dải băng dính trắng một khoảng rõ. Ba hình Dự đoán cùng cốc, cùng bàn, cùng chỗ băng dính. Không tay, không người, không nhãn cốc, không mũi tên, không chữ, không vạch số. Từ khoá tìm ảnh (EN): clear cup water line above tape illustration
image.alt.en: The water line above the tape
image.alt.vi: Mặt nước cao hơn băng dính

#### predict exp_pred_at
label.en: Right at the tape
label.vi: Ngang băng dính
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng mẫu `floatCup`: đá đã tan hết, mặt nước ngang đúng dải băng dính. Không tay, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): clear cup water line at tape illustration
image.alt.en: The water line right at the tape
image.alt.vi: Mặt nước ngang đúng băng dính

#### predict exp_pred_below
label.en: Below the tape
label.vi: Thấp hơn băng dính
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng mẫu `floatCup`: đá đã tan hết, mặt nước thấp hơn dải băng dính một khoảng rõ. Không tay, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): clear cup water line below tape illustration
image.alt.en: The water line below the tape
image.alt.vi: Mặt nước thấp hơn băng dính

#### step exp_s1
text.en: Put three ice cubes in a clear plastic cup.
text.vi: Thả ba viên đá vào một cốc nhựa trong.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `floatCup`: cốc nhựa trong rỗng trên bàn gỗ sáng, ba viên đá nằm dưới đáy cốc. Không tay, không người, không nhãn cốc, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): clear plastic cup three ice cubes illustration
image.alt.en: Three ice cubes in an empty plastic cup
image.alt.vi: Ba viên đá trong cốc nhựa rỗng

#### step exp_s2
text.en: Pour in tap water until the ice floats. Stop well below the rim.
text.vi: Rót nước máy vào tới khi đá nổi lên. Dừng lại khi còn cách miệng cốc một khoảng.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng cốc: nước tới khoảng hai phần ba cốc, ba viên đá nổi trên mặt, phần lớn chìm dưới nước. Không tay, không bình rót có chữ, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): clear cup water ice cubes floating illustration
image.alt.en: Ice cubes floating in a cup of water
image.alt.vi: Đá viên nổi trong cốc nước

#### step exp_s3
text.en: Stick tape on the outside of the cup, right at the water line.
text.vi: Dán băng dính ở ngoài thành cốc, ngang đúng mặt nước.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng cốc: một dải băng dính trắng dán ngang ngoài thành cốc, mép trên trùng mặt nước, đá vẫn nổi. Không tay, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): tape strip at water line on clear cup illustration
image.alt.en: A strip of tape at the water line
image.alt.vi: Dải băng dính ngang mặt nước

#### step exp_s4
text.en: Leave the cup still until all the ice has melted, about half an hour.
text.vi: Để yên cốc tới khi đá tan hết, khoảng nửa giờ.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng cốc: đá đã nhỏ đi một nửa, vẫn nổi; cạnh cốc là một đồng hồ hẹn giờ tròn không chữ số. Không tay, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): half melted ice cubes floating cup beside round timer illustration
image.alt.en: Smaller ice cubes still floating, beside a timer
image.alt.vi: Đá nhỏ dần vẫn nổi, cạnh đồng hồ hẹn giờ
> Bước bốn mười bốn từ. Đồng hồ hẹn giờ chỉ là đồ vật trong hình, không phải đồ dùng bắt buộc.

#### step exp_s5
text.en: Look at the water line from the side. Compare it with the tape.
text.vi: Nhìn mặt nước từ một bên. So nó với dải băng dính.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng cốc nhìn ngang ở tầm mắt, đá đã tan hết, mặt nước và dải băng dính ở gần nhau (không rõ cao thấp để không lộ kết quả). Không tay, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): clear cup eye level water line tape side view illustration
image.alt.en: The cup seen from the side at eye level
image.alt.vi: Cốc nhìn ngang ở tầm mắt

#### observe exp_obs_above
label.en: Above the tape
label.vi: Cao hơn băng dính
image.brief: Dùng lại hình `exp_pred_above`.
image.alt.en: The water line above the tape
image.alt.vi: Mặt nước cao hơn băng dính

#### observe exp_obs_at
label.en: Right at the tape
label.vi: Ngang băng dính
image.brief: Dùng lại hình `exp_pred_at`.
image.alt.en: The water line right at the tape
image.alt.vi: Mặt nước ngang đúng băng dính

#### observe exp_obs_below
label.en: Below the tape
label.vi: Thấp hơn băng dính
image.brief: Dùng lại hình `exp_pred_below`.
image.alt.en: The water line below the tape
image.alt.vi: Mặt nước thấp hơn băng dính

## Quiz

> Hình tư duy: spectrum (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `true_false` (q1; q6 lời Na), `single_choice` bốn lựa chọn (q2, q5), `fill_blank_bank` (q3, câu Từ mới), `multi_choice` (q4, **ba** đáp án đúng). Một câu misconception: q6 `all_melting_ice_raises_sea`.
> Dãy format tf, sc, fbb, mc, sc, tf (`_topic.md`); khác bài 2 (sc, fbb, tf, mc, sc, tf) và bài 4 (sc, tf, fbb, mc, sc, tf).
> Kiểu hình mỗi câu (kể cả hình câu hỏi bị ẩn): w1 giấy cắt; w2 giấy cắt; q1 ảnh; q2 ảnh; q3 giấy cắt; q4 giấy cắt; q5 giấy cắt; q6 ảnh.

### q1
id: 2bcbc269-a319-42a8-84e9-d36f7aff6fe8
format: true_false
version: 1
dok: 1
prompt.en: When ice on land melts, the sea level rises.
prompt.vi: Khi băng trên đất liền tan, mực nước biển dâng lên.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: A blue stream of meltwater running across a glacier
image.alt.vi: Dòng nước băng tan xanh lam chảy trên sông băng
answer: true
hint.en: Follow the meltwater: where does it flow in the end?
hint.vi: Em dõi theo nước băng tan: cuối cùng nó chảy về đâu?
explanation_correct.en: Yes. Meltwater from land flows into the sea and adds new water.
explanation_correct.vi: Đúng rồi. Nước băng tan từ đất liền chảy ra biển và thêm nước mới.
explanation_wrong.en: It is true. Land ice was not in the sea, so its water is new.
explanation_wrong.vi: Câu này đúng. Băng trên đất liền chưa ở trong biển, nên nước của nó là nước mới.
feedback_false.en: Land ice is not in the sea yet. When it melts, the water flows in.
feedback_false.vi: Băng trên đất liền chưa ở trong biển. Khi tan, nước chảy vào biển.
> Ảnh dòng nước băng tan tả vật được nói tới. App hiện hình câu `true_false`; đây là lần hiện duy nhất của ảnh `read_p2` trong lượt.

### q2
id: e2899263-12d0-402f-ab17-b0c8031447f8
format: single_choice
version: 1
dok: 2
prompt.en: If it melted, which of these would add new water to the sea?
prompt.vi: Nếu tan ra, thứ nào dưới đây sẽ thêm nước mới cho biển?
image.brief: [ảnh] Một vùng biển lạnh ven núi tuyết, mặt nước xám xanh phẳng lặng, ngày nhiều mây (Commons CC0, CC BY, hoặc NOAA, USGS phạm vi công cộng). Không người, không thuyền, không chữ. Từ khoá tìm ảnh (EN): cold sea snowy mountains calm water
image.alt.en: A cold, calm sea below snowy mountains
image.alt.vi: Biển lạnh phẳng lặng dưới núi tuyết
hint.en: Ask whether each ice is already in the sea, or still on land.
hint.vi: Em tự hỏi mỗi khối băng đã ở trong biển chưa, hay còn trên đất liền.
explanation_correct.en: Yes. A glacier sits on land, so its meltwater is new water for the sea.
explanation_correct.vi: Đúng rồi. Sông băng nằm trên đất liền, nên nước tan của nó là nước mới cho biển.
explanation_wrong.en: The answer is the mountain glacier. It is ice on land.
explanation_wrong.vi: Đáp án là sông băng trên núi. Đó là băng trên đất liền.
> DOK 2: phân loại bốn khối băng theo ý chính một, hai. Bốn lựa chọn ảnh chụp màu ngoài trời. Hình câu hỏi ảnh (app ẩn), `alt` không gọi tên đáp án.

#### option q2_glacier
correct: true
label.en: A glacier in a mountain valley
label.vi: Sông băng trong thung lũng núi
image.brief: [ảnh] Một dòng sông băng trắng xanh trải dài giữa thung lũng núi đá, chụp từ xa ban ngày (Commons CC0, CC BY, hoặc NPS, USGS phạm vi công cộng); khác ảnh `read_p2` (toàn cảnh thung lũng, không thấy suối nước). Không người, không lều, không chữ. Từ khoá tìm ảnh (EN): valley glacier between rocky mountains
image.alt.en: A long glacier in a rocky mountain valley
image.alt.vi: Sông băng dài trong thung lũng núi đá

#### option q2_iceberg
correct: false
feedback.en: This iceberg already floats in the sea. Its melting adds almost no new water.
feedback.vi: Tảng băng này vốn đã nổi trên biển. Nó tan thì hầu như không thêm nước mới.
label.en: An iceberg drifting at sea
label.vi: Tảng băng trôi trên biển
image.brief: [ảnh] Một tảng băng trôi trắng xanh nổi giữa biển xanh sẫm, trời nhiều mây (Commons CC0, CC BY, hoặc NOAA phạm vi công cộng). Không người, không thuyền, không chữ. Từ khoá tìm ảnh (EN): iceberg floating dark sea
image.alt.en: A white iceberg floating on a dark sea
image.alt.vi: Tảng băng trôi trắng nổi trên biển sẫm

#### option q2_pond
correct: false
feedback.en: Pond ice melts back into the pond. It does not reach the sea.
feedback.vi: Băng trên ao tan lại vào chính cái ao. Nó không chảy ra biển.
label.en: Ice on a frozen pond
label.vi: Băng trên mặt ao đóng băng
image.brief: [ảnh] Một cái ao nhỏ mặt đóng băng trắng xám giữa bãi cỏ khô và cây trụi lá mùa đông (Commons CC0, CC BY). Không người, không giày trượt, không chữ. Từ khoá tìm ảnh (EN): small frozen pond winter grass
image.alt.en: A small frozen pond in winter grass
image.alt.vi: Cái ao nhỏ đóng băng giữa cỏ mùa đông

#### option q2_frost
correct: false
feedback.en: Frost is a thin coat of ice from damp air. It melts where it sits.
feedback.vi: Sương giá là lớp băng mỏng từ hơi ẩm trong không khí. Nó tan ngay tại chỗ.
label.en: Frost on leaves
label.vi: Sương giá trên lá
image.brief: [ảnh] Cận cảnh vài chiếc lá phủ sương giá trắng li ti buổi sáng lạnh (Commons CC0, CC BY). Không tay, không chữ. Từ khoá tìm ảnh (EN): frost on leaves close up
image.alt.en: Leaves covered in white frost
image.alt.vi: Những chiếc lá phủ sương giá trắng

### q3
id: 38c97e12-fda2-49c1-8d15-e930df866edd
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Flat fields and a low island, just above the sea
image.alt.vi: Ruộng phẳng và đảo thấp, chỉ cao hơn mặt biển một chút
sentence.en: Land that sits only a little above the sea is called {1} land.
sentence.vi: Vùng đất chỉ cao hơn mặt biển một chút gọi là vùng đất {1}.
answers: q3_low_lying
hint.en: Which word tells you how high the land is?
hint.vi: Từ nào cho biết vùng đất nằm cao bao nhiêu?
explanation_correct.en: Yes. Low-lying land is the first to meet a rising sea.
explanation_correct.vi: Đúng rồi. Vùng đất thấp là nơi đầu tiên gặp nước biển dâng.
explanation_wrong.en: The word is low-lying. It means close to sea level.
explanation_wrong.vi: Từ cần điền là thấp. Nghĩa là gần ngang mực nước biển.
> Câu Từ mới (SK-047), DOK 2: dùng từ core `low_lying` cho một định nghĩa áp vào cảnh mới. Câu không chứa gốc từ ("low", "lying"). Bốn thẻ tính từ, giấy cắt vuông 1:1, nền kem, cùng một khúc bờ biển chỉ khác dáng đất. Hình câu hỏi là hình đoạn bốn (giấy cắt, app ẩn).
> `term.vi` của `low_lying` là "thấp, trũng"; câu VI dùng "thấp" cho gọn và nghe tự nhiên.

#### bank q3_low_lying
label.en: low-lying
label.vi: thấp
image.brief: [hình vẽ] Giấy cắt style E (SK-110), vuông 1:1, nền kem: một khúc bờ phẳng, ruộng xanh chỉ cao hơn mặt biển một chút. Bốn thẻ cùng mặt biển, cùng góc nhìn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): flat green coast just above sea illustration
image.alt.en: Flat green land just above the sea
image.alt.vi: Đất xanh phẳng chỉ cao hơn mặt biển một chút

#### bank q3_hilly
label.en: hilly
label.vi: đồi núi
feedback.en: Hilly land rises high above the sea.
feedback.vi: Vùng đồi núi nhô cao hẳn trên mặt biển.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng mặt biển: bờ là những ngọn đồi xanh cao nhấp nhô. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): tall green hills by the sea illustration
image.alt.en: Tall green hills by the sea
image.alt.vi: Những ngọn đồi xanh cao bên biển

#### bank q3_rocky
label.en: rocky
label.vi: nhiều đá
feedback.en: Rocky tells what the land is made of, not how high it is.
feedback.vi: Nhiều đá cho biết đất làm bằng gì, không cho biết đất cao hay thấp.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng mặt biển: bờ là những tảng đá xám lởm chởm vừa cao vừa thấp. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): grey rocky shore by the sea illustration
image.alt.en: A shore of jagged grey rocks
image.alt.vi: Bờ đá xám lởm chởm

#### bank q3_frozen
label.en: frozen
label.vi: đóng băng
feedback.en: Frozen tells how cold the land is, not how high it is.
feedback.vi: Đóng băng cho biết đất lạnh thế nào, không cho biết đất cao hay thấp.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng mặt biển: bờ phủ băng tuyết trắng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): snowy frozen shore by the sea illustration
image.alt.en: A white, frozen shore by the sea
image.alt.vi: Bờ biển trắng phủ băng tuyết

### q4
id: c2483030-4408-4a35-aca5-1df794df021d
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these help calm waves along a coast?
prompt.vi: Những thứ nào giúp làm dịu sóng dọc bờ biển?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `coastShield`, khung ngang 4:3: một bờ biển thấp, sóng trắng từ ngoài khơi đang đổ vào, bờ còn trống chưa có gì. Không người, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): low coast waves rolling in empty shore illustration
image.alt.en: Waves rolling in towards a low, empty shore
image.alt.vi: Sóng đổ vào một bờ biển thấp còn trống
hint.en: Think about what living things grow along the edge of the sea.
hint.vi: Em nghĩ xem sinh vật nào mọc dọc mép biển.
explanation_correct.en: Yes. Mangroves, salt marshes and coral reefs all slow down waves.
explanation_correct.vi: Đúng rồi. Rừng ngập mặn, bãi lầy mặn và rạn san hô đều làm sóng chậm lại.
explanation_wrong.en: Three are right: mangroves, salt marshes and coral reefs.
explanation_wrong.vi: Ba đáp án đúng: rừng ngập mặn, bãi lầy mặn và rạn san hô.
> DOK 2: áp đoạn năm. `multi_choice` **ba** đáp án đúng (`_topic.md`). Ba đáp án đúng khác hẳn nhau về hình (rễ cây trong nước; cỏ lầy có lạch; san hô dưới sóng ngoài khơi). Bốn lựa chọn giấy cắt cùng mẫu `coastShield` khung dọc 4:5. Hình câu hỏi giấy cắt (app ẩn).

#### option q4_mangrove
correct: true
label.en: A mangrove forest
label.vi: Rừng ngập mặn
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `coastShield`, khung dọc 4:5: cùng bờ thấp, một dải rừng ngập mặn rễ chống cong đứng trong nước, sóng vỡ nhỏ trước rừng. Bốn lựa chọn cùng bờ, cùng sóng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mangrove forest prop roots waves breaking illustration
image.alt.en: Mangrove roots with small waves breaking in front
image.alt.vi: Rễ cây ngập mặn, sóng vỡ nhỏ phía trước

#### option q4_marsh
correct: true
label.en: A salt marsh
label.vi: Bãi lầy mặn
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng bờ: một bãi cỏ thấp xanh vàng ngập nửa nước, có những lạch nước ngoằn ngoèo, sóng nhỏ lăn tăn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): salt marsh grass winding creeks illustration
image.alt.en: Low marsh grass with winding creeks
image.alt.vi: Bãi cỏ lầy thấp có lạch nước ngoằn ngoèo

#### option q4_reef
correct: true
label.en: A coral reef offshore
label.vi: Rạn san hô ngoài khơi
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng bờ, nhìn mặt cắt: ngoài khơi dưới mặt nước có một rạn san hô nhiều màu, sóng vỡ trắng trên rạn, phía trong rạn mặt nước phẳng lặng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): offshore coral reef waves breaking calm lagoon illustration
image.alt.en: Waves breaking on a reef, calm water behind it
image.alt.vi: Sóng vỡ trên rạn san hô, phía trong nước lặng

#### option q4_cleared
correct: false
feedback.en: A bare, cleared shore has no roots or plants to slow the waves.
feedback.vi: Bờ trống đã bị phát quang không còn rễ hay cây để làm sóng chậm lại.
label.en: A shore with its trees cleared
label.vi: Bờ biển đã bị chặt hết cây
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng bờ: bãi bùn trống trơn, chỉ còn vài gốc cây cụt thấp, sóng to đổ thẳng vào bờ. Không người, không máy, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): bare muddy shore tree stumps big waves illustration
image.alt.en: A bare muddy shore with a few stumps
image.alt.vi: Bãi bùn trống chỉ còn vài gốc cây
> [CẦN KIỂM] Nguồn như đoạn năm.

### q5
id: 0f2c4ad6-c4a7-4c75-97bb-75e0e608cd32
format: single_choice
version: 1
dok: 3
prompt.en: One year the sea rose, though little land ice melted. What is the best explanation?
prompt.vi: Có một năm mực nước biển dâng, dù băng trên đất liền tan rất ít. Cách giải thích nào hợp nhất?
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `coastLevel`, khung ngang 4:3: một bờ đá thấp, mặt biển dâng cao hơn vạch tảo nâu trên đá một chút, đất liền không có băng. Không mũi tên, không chữ, không vạch số. Từ khoá tìm ảnh (EN): low rocky shore sea slightly above algae line illustration
image.alt.en: A rocky shore with the sea a little higher
image.alt.vi: Bờ đá với mặt biển cao hơn một chút
hint.en: Think about what happens to sea water itself when it warms up.
hint.vi: Em nghĩ xem chính nước biển thì sao khi nó ấm lên.
explanation_correct.en: Yes. Warmer water takes up a little more space, so the sea rises.
explanation_correct.vi: Đúng rồi. Nước ấm hơn chiếm chỗ hơn một chút, nên mực nước biển dâng.
explanation_wrong.en: The answer is that warmer sea water took up more space.
explanation_wrong.vi: Đáp án là nước biển ấm hơn đã chiếm chỗ hơn.
> DOK 3 "chọn lý do đúng nhất": bằng chứng (nước dâng mà băng đất tan ít) loại ý đã học ở ý chính hai (băng nổi), chọn ý nước ấm nở ra (đoạn bốn câu ba). Câu hỏi hai câu, mười và năm từ. Hình câu hỏi giấy cắt (app ẩn). Bốn lựa chọn giấy cắt khung dọc 4:5, nền kem.
> [CẦN KIỂM] Nước biển ấm lên nở ra là một trong hai nguyên nhân chính của mực nước biển dâng. Nguồn như đoạn bốn.

#### option q5_warm
correct: true
label.en: Warmer sea water took up more space
label.vi: Nước biển ấm hơn chiếm chỗ hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-110), khung dọc 4:5, nền kem: hai cốc nhựa trong giống hệt nhau, cốc trái nước xanh lạnh, cốc phải nước ửng cam ấm và mặt nước cao hơn một chút. Bốn lựa chọn cùng nền. Không tay, không mũi tên, không chữ, không vạch số. Từ khoá tìm ảnh (EN): two cups cool blue water warm orange water slightly higher illustration
image.alt.en: Two cups: the warm one's water sits a little higher
image.alt.vi: Hai cốc: cốc nước ấm có mặt nước cao hơn chút

#### option q5_seaice
correct: false
feedback.en: Sea ice already floats. Melting it hardly changes the sea level.
feedback.vi: Băng biển vốn đã nổi. Nó tan thì hầu như không làm đổi mực nước biển.
label.en: A lot of floating sea ice melted
label.vi: Rất nhiều băng biển nổi đã tan
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng nền: những mảng băng biển mỏng đang nhỏ dần trên mặt biển xanh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): thin sea ice floes shrinking illustration
image.alt.en: Thin pieces of sea ice getting smaller
image.alt.vi: Những mảng băng biển mỏng nhỏ dần

#### option q5_fish
correct: false
feedback.en: Fish are part of the sea already. They do not add water.
feedback.vi: Cá vốn đã ở trong biển. Chúng không thêm nước.
label.en: More fish swam in the sea
label.vi: Có thêm nhiều cá bơi trong biển
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng nền: một đàn cá bạc đông đúc bơi dưới mặt biển. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): large school of silver fish illustration
image.alt.en: A big school of silver fish
image.alt.vi: Một đàn cá bạc đông đúc

#### option q5_waves
correct: false
feedback.en: Waves move water around, but they do not add water to the sea.
feedback.vi: Sóng làm nước di chuyển, nhưng không thêm nước cho biển.
label.en: The waves were bigger that year
label.vi: Năm ấy sóng to hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng nền: những con sóng to bạc đầu cuộn trên biển. Không người, không thuyền, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): big rolling waves white crests illustration
image.alt.en: Big waves with white tops
image.alt.vi: Những con sóng to bạc đầu

### q6
id: ec5b20c0-e13a-4f46-afa5-7d917416d448
format: true_false
version: 1
dok: 3
misconception: all_melting_ice_raises_sea
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: When the floating sea ice melts, the sea will rise a lot.
statement.vi: Khi băng biển đang nổi tan ra, nước biển sẽ dâng lên nhiều.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Những mảng băng biển trắng phẳng nổi trên mặt biển xanh sẫm ở vùng cực, xen những khe nước, ánh nắng thấp (Commons CC0, CC BY, hoặc NOAA, NASA phạm vi công cộng). Không người, không tàu, không gấu, không chữ. Từ khoá tìm ảnh (EN): Arctic sea ice floes open water
image.alt.en: Flat pieces of sea ice on a dark polar sea
image.alt.vi: Những mảng băng biển phẳng trên biển cực sẫm màu
hint.en: Think about what floating ice is already doing to the water around it.
hint.vi: Em nghĩ xem băng nổi đang làm gì với nước xung quanh nó.
explanation_correct.en: Sea ice already floats, so melting it hardly changes the sea level.
explanation_correct.vi: Băng biển vốn đã nổi, nên nó tan hầu như không làm đổi mực nước biển.
explanation_wrong.en: It is false. Floating ice already pushes aside its weight of water.
explanation_wrong.vi: Câu này sai. Băng nổi vốn đã đẩy sang bên một lượng nước nặng bằng nó.
feedback_true.en: Remember the cup: the water stayed at the tape when the floating ice melted.
feedback_true.vi: Em nhớ lại cái cốc: đá nổi tan rồi mà mặt nước vẫn ngang băng dính.
> DOK 3: bắt lỗi lời Na (ý sai `all_melting_ice_raises_sea`). Câu `statement` mười một từ. `explanation_correct` đứng một mình (thẻ ôn): một câu mười một từ. `feedback_true` nối thí nghiệm (bé có thể đã bỏ qua; câu vẫn hiểu được nhờ đoạn ba).

## Câu hỏi mở

> Câu "vì sao" (DOK 3), nối ý chính một và hai, và thí nghiệm. Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: ed392730-930d-4d53-a279-0f1d59bb46f2
type: open_response
version: 1
dok: 3
prompt.en: Why does melting land ice raise the sea, but melting sea ice hardly does?
prompt.vi: Vì sao băng trên đất liền tan làm nước biển dâng, còn băng biển tan thì hầu như không?
image.brief: [hình vẽ] Giấy cắt style E (SK-110), khung ngang 5:2, hai khung cạnh nhau cùng một vùng biển: khung trái một khối băng nổi trên biển đang tan; khung phải một khối băng nằm trên mỏm đá nhô cao, nước tan chảy từ đá xuống biển. Không mũi tên, không chữ, không vạch số. Từ khoá tìm ảnh (EN): floating ice melting beside ice on rock melting into sea illustration
image.alt.en: Ice melting at sea, and ice melting on a rock
image.alt.vi: Băng tan trên biển, và băng tan trên mỏm đá
hints.1.en: Is sea ice already in the water before it melts?
hints.1.vi: Trước khi tan, băng biển đã ở trong nước chưa?
hints.2.en: Where is land ice before it melts?
hints.2.vi: Trước khi tan, băng trên đất liền nằm ở đâu?
sample.en: Sea ice already floats, so it has pushed aside its own weight of water. Land ice is not in the sea yet. When it melts, new water flows in.
sample.vi: Băng biển vốn đã nổi, nên nó đã đẩy sang bên một lượng nước nặng bằng nó. Băng trên đất liền chưa ở trong biển. Khi tan, nước mới chảy vào biển.
> Câu hỏi mười bốn từ; câu mẫu hai mươi chín từ, câu dài nhất mười bốn từ (giới hạn câu mẫu bốn mươi). Ý chấm bốn, sáu, năm từ.

#### point open_floats
text.en: Sea ice already floats
text.vi: Băng biển vốn đã nổi

#### point open_not_in_sea
text.en: Land ice is not in sea
text.vi: Băng đất liền chưa ở biển

#### point open_new
text.en: Melting adds new water
text.vi: Tan ra thêm nước mới

## Từ vựng

> Bốn từ core (sea ice, meltwater, low-lying, salt marsh), cả bốn in đậm một lần ở phần Đọc. Không lặp từ core đã học (`glacier`, `iceberg`, `float`, `pole` của Discoverer *Nước đổi dạng* bài 7; `ice_sheet`, `sea_level`, `ice_age` của *Lịch sử Trái Đất* bài 5; `delta`, `flood`, `mangrove`, `coral`, `reef`, `melt`, `island` của Discoverer, Explorer; `trap` bài 2; `expand` của *Các vì sao và vũ trụ*).

### sea_ice
id: f1478992-c80f-464f-8cfa-2212f09b5ee6
tier: core
term.en: sea ice
term.vi: băng biển
example.en: Sea ice forms when the surface of a cold sea freezes.
example.vi: Băng biển hình thành khi mặt biển lạnh đóng băng.
image.brief: Dùng lại hình `q6`.
image.alt.en: Flat pieces of sea ice on a dark polar sea
image.alt.vi: Những mảng băng biển phẳng trên biển cực sẫm màu

### meltwater
id: 752eb917-1487-4e8e-b0a7-b9957e6e1e6f
tier: core
term.en: meltwater
term.vi: nước băng tan
example.en: In summer, meltwater rushes down from the glacier.
example.vi: Vào mùa hè, nước băng tan đổ ào xuống từ sông băng.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: A blue stream of meltwater running across a glacier
image.alt.vi: Dòng nước băng tan xanh lam chảy trên sông băng

### low_lying
id: 40a733a8-321f-486d-8734-bed667479e04
tier: core
term.en: low-lying
term.vi: thấp, trũng
example.en: Many low-lying islands rise only a few metres above the sea.
example.vi: Nhiều hòn đảo thấp chỉ cao hơn mặt biển vài mét.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Flat fields and a low island, just above the sea
image.alt.vi: Ruộng phẳng và đảo thấp, chỉ cao hơn mặt biển một chút

### salt_marsh
id: 5388a70a-743d-4cd3-ae2f-79bfe1e45a0d
tier: core
term.en: salt marsh
term.vi: bãi lầy mặn
example.en: At high tide, sea water spreads into the salt marsh.
example.vi: Khi triều lên, nước biển tràn vào bãi lầy mặn.
image.brief: [ảnh] Một bãi lầy mặn ven biển nhìn từ trên cao vừa, cỏ thấp xanh vàng, nhiều lạch nước ngoằn ngoèo (Commons CC0, CC BY, hoặc NOAA, USFWS phạm vi công cộng); khung thẻ từ 4:3. Không người, không cầu gỗ, không biển chữ. Từ khoá tìm ảnh (EN): salt marsh winding tidal creeks aerial
image.alt.en: A salt marsh with winding creeks of sea water
image.alt.vi: Bãi lầy mặn có lạch nước biển ngoằn ngoèo
> [CẦN KIỂM] Thuật ngữ VI "bãi lầy mặn" (salt marsh), "thấp, trũng" (low-lying), "nước băng tan" (meltwater) chờ người chuyên môn chốt.

## Thưởng

### sundarbans
id: ebcb9934-ce32-45c9-a6ca-004347bdd512
set: green_planet
rarity: common
name.en: Sundarbans
name.vi: Rừng Xun-đa-ban
tag.en: The biggest mangrove forest on Earth
tag.vi: Rừng ngập mặn lớn nhất Trái Đất
fact.en: Tigers there swim between islands, through salty river water!
fact.vi: Hổ ở đó bơi qua lại giữa các đảo, qua dòng nước sông mặn!
image.brief: [ảnh] Rừng ngập mặn Xun-đa-ban: bờ sông mặn rộng, rừng ngập mặn xanh rậm hai bên, rễ thở nhô lên trên bùn lúc triều xuống (Commons CC0, CC BY, **không** CC BY-SA). Không người, không thuyền, không biển chữ. Cắt vuông. Từ khoá tìm ảnh (EN): Sundarbans mangrove forest river bank
image.alt.en: A wide river edged by thick mangrove forest
image.alt.vi: Dòng sông rộng viền rừng ngập mặn rậm
> [CẦN KIỂM] Xun-đa-ban (Băng-la-đét và Ấn Độ) là rừng ngập mặn liền khối lớn nhất thế giới; hổ Bengal ở đây bơi giỏi, qua lại giữa các đảo. Nguồn (chưa mở): UNESCO World Heritage, "The Sundarbans"; WWF, "Sundarbans". Thẻ common. G5: ví dụ thế giới về rừng ngập mặn che chắn bờ; không ảnh hổ (tránh cảnh săn), chỉ ảnh rừng. Phiên âm VI "Xun-đa-ban" chờ nghe thử.

## Ghi chú cho hoạ sĩ

- **Ảnh thật (chín):** `read_p2` dòng nước băng tan trên sông băng (cũng là q1, từ `meltwater`); `read_p5` rễ rừng ngập mặn ven bờ; hình câu q2 biển lạnh dưới núi tuyết; bốn lựa chọn q2 (sông băng trong thung lũng núi, tảng băng trôi, ao đóng băng, sương giá trên lá); q6 mảng băng biển (cũng là từ `sea_ice`); từ `salt_marsh` bãi lầy mặn; thẻ `sundarbans`.
- **Giấy cắt style E (SK-110), khoảng bốn mươi mốt hình mới:** w1; hình câu hỏi và bốn lựa chọn w2 (mẫu `coastLevel`); `read_p1` (mẫu `iceTwoPlaces`), `read_p3` (mẫu `floatCup`, hai khung), `read_p4` (mẫu `lowCoast`); ba `think` (mẫu `coastLevel`); bốn thẻ Chơi (mẫu `iceKinds`); ba Dự đoán và năm bước thí nghiệm (mẫu `floatCup`); bốn thẻ q3; hình câu hỏi và bốn lựa chọn q4 (mẫu `coastShield`); hình câu hỏi và bốn lựa chọn q5; câu hỏi mở 5:2.
- **Chuỗi cùng cảnh:** `floatCup` giữ cùng cốc nhựa trong, cùng bàn gỗ, cùng vị trí băng dính qua `read_p3`, ba Dự đoán, năm bước; `coastLevel` giữ cùng bờ, chỉ khác mức nước (w2, ba `think`, hình câu q5); `iceKinds` cùng khung, cỡ băng tăng rõ; `coastShield` cùng bờ, cùng sóng qua hình câu q4 và bốn lựa chọn.
- **Luật bản đồ (cứng):** không bản đồ, không quả địa cầu, không đường viền Grin-len, Nam Cực, châu thổ Mê Kông, Băng-la-đét, Hà Lan hay đảo thật nào. `read_p4` là cảnh chung (ruộng phẳng, đảo san hô thấp). Thẻ `arrange_greenland`, `arrange_antarctic` chỉ khác cỡ và độ dày băng.
- **Giọng không doạ:** không nhà ngập, không người lội nước, không con vật mắc kẹt, không gấu Bắc Cực gầy; mảng băng tan vẽ trung tính.
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p2` | đoạn hai, hình câu q1 (app hiện), từ `meltwater` | 3 |
| `read_p4` | đoạn bốn, hình câu q3 (ẩn), từ `low_lying` | 3 |
| `q6` | hình câu q6 (app hiện), từ `sea_ice` | 2 |
| `exp_pred_*` | Dự đoán, Quan sát (mỗi hình hai chỗ) | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: hình w1, bốn lựa chọn w2, ảnh `read_p2` ở q1, bốn lựa chọn q2, bốn thẻ q3, bốn lựa chọn q4, bốn lựa chọn q5, ảnh băng biển q6. Không ảnh nào hiện hai lần; không ảnh nào vừa là lựa chọn vừa là thẻ. `q2_glacier` khác `read_p2` (toàn cảnh thung lũng, không suối nước).
- **Kiểu hình mỗi câu** (kể cả hình câu hỏi ẩn): w1 giấy cắt; w2 giấy cắt; q1 ảnh; q2 ảnh; q3 giấy cắt (`read_p4`); q4 giấy cắt; q5 giấy cắt; q6 ảnh.
- **Khó tìm:** dòng nước băng tan không người, không lều; ao đóng băng không người trượt; mảng băng biển không tàu, không gấu; rừng Xun-đa-ban không thuyền, không CC BY-SA.
- **Icon đồ dùng:** `cup`, `ice`, `water`, `sticky_tape` đã có trong `material_ids`; không cần icon mới.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` (w1 ôn `nuoc-doi-dang/bang-o-hai-cuc-va-tren-nui-cao`), `single_choice` (w2 ôn `lich-su-trai-dat-va-su-song/thoi-ky-bang-ha`); cả hai đích đã có `id`. Đọc: `read_passage` (năm đoạn, `stop.after: 2`, ba `think`, không `fact`, bốn từ in đậm), `word_list` (bốn từ core). Chơi: `arrange_board` `axis` (bốn ô, **không** `fixed`, hai nhãn trục, không `tick`). Thí nghiệm: `home_experiment` (bốn đồ dùng `cup`, `ice`, `water`, `sticky_tape`; ba Dự đoán, năm bước, ba Quan sát; `minutes: 30`; không bước nào cần `adult`). Quiz: `true_false` ×2 (q6 lời Na), `single_choice` ×2, `fill_blank_bank` (bốn thẻ), `multi_choice` (bốn lựa chọn, **ba** đúng). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `sundarbans` (common, bộ `green_planet`).
- **Tham chiếu:** `misconception: all_melting_ice_raises_sea` (q6) → `_topic.md`. Chạy `ids` sau bài 2. Từ `sea_ice` dùng lại hình câu q6 (key `q6`).
- **Bold khác dạng từ:** `**Meltwater**{meltwater}` (viết hoa đầu câu, ghi key cho chắc), `**Low-lying**{low_lying}` (gạch nối, viết hoa), `**Salt marshes**{salt_marsh}` (số nhiều, viết hoa), `**sea ice**` (cụm).
- **Thí nghiệm:** không chữ cấm (đã rà: không "knife", "boiling", "hot water", "hoá chất"…). `cup` không có luật nhãn, vẫn ghi "plastic" · "nhựa".
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 43 · 45 · 43 · 38 · 45 = 214; câu Dừng lại nghĩ mười hai; câu hỏi mở mười bốn; câu mẫu hai mươi chín; ý dài nhất sáu ("Land ice is not in sea"). Bước dài nhất mười bốn từ (bước bốn); giải thích bốn mươi mốt. Câu EN dài nhất mười bốn từ. Mục tiêu mười ba từ.
- **Nhãn Chơi (SK-116):** EN dài nhất mười chín ký tự, từ EN dài nhất chín; VI dài nhất mười tám. Lời Chơi dài nhất: EN bảy mươi ba ký tự (`done`), VI chín mươi tư (`done`). Nhờ máy đếm lại và quét `fit85`.
- **Giọng đọc:** VI nghe thử "Grin-len", "Băng-la-đét", "Mê Kông", "Thái Bình Dương", "Xun-đa-ban", "xăng-ti-mét", "năm một nghìn chín trăm". EN nghe thử "Sundarbans", "meltwater", "low-lying".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** sea ice, meltwater, low-lying, salt marsh, glacier, ice sheet, Greenland, Antarctica, shrinking, centimetres, Mekong Delta, Bangladesh, Netherlands, Pacific, mangrove, coral reef, satellites, iceberg, frost, rim, Sundarbans.
