---
id: 6f34422b-c0fb-4ce7-8a6e-7114ac0d3cf3
topic: be-mat-trai-dat
slug: nui-lua
order: 4
stage: core
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: Volcanoes
vi: Núi lửa

## Mục tiêu
en: I can say how a volcano erupts.
vi: Em kể được núi lửa phun trào ra sao.

## Ý chính
1.en: Hot melted rock, lava, flows out of a volcano.
1.vi: Đá nóng chảy trào ra từ núi lửa, gọi là dung nham.
2.en: Deep under the ground, hot melted rock waits. We call it magma.
2.vi: Sâu dưới đất, đá nóng chảy chờ trào ra. Ta gọi nó là mác-ma.
3.en: When lava cools, it makes new rock and land.
3.vi: Dung nham nguội đi thì tạo ra đá mới và đất mới.
> K1–K16 (SK-131, 07/12): bậc dựng lại (5 nặng trượt: K1, K4, K5, K8, K14), làm ở mức viết lại chữ cộng bỏ bốn từ vựng; trước trượt 8/16 (K1, K4, K5, K8, K12, K13, K14, K15) → sau 0/16; K14 = 3 (volcano, magma, lava; "volcano" là từ của tên bài; erupt chỉ còn là động từ thường, không in đậm, không ở từ vựng, không là nhãn; crater, ash, extinct bỏ khỏi từ vựng và nhãn, chữ "crater" trong nhãn kệ Chơi, gợi ý q6, thẻ thưởng đổi thành "round hollow"). Ý chính một có "lava" (mô tả trước, tên sau), ý hai có "magma" (vòng 3, 07/12: câu một tả "hot melted rock waits", câu hai "We call it magma"; che "magma" vẫn còn ý bé hiểu, K8 đạt), ý ba không thuật ngữ mới (K8). Mỗi ý chính trùng đúng câu chính của một ô (Volcano, Magma, New rock) nên ghép ý chính không hoà. Thứ tự ý đổi: dung nham (thứ bé thấy trên ti vi) trước, mác-ma (phần ẩn) sau; ý hai nay "cùng loại đá" nối ý một. Ý chính cũ "It is magma underground and lava outside" có hai thuật ngữ trong một ý nên bỏ.

## Khởi động

> Hai câu ôn bài ba (bài trước, `recall_from.kind: lesson`), một câu ôn bài một (cách ba bài, để giãn cách, theo `_topic.md` mục "Khi soạn bài 2 đến 5" và syllabus-progression mục 7). Bài này không ôn bài hai: Khởi động đã đủ ba câu, và bài hai đã được ôn ở bài ba (w1).
> w1 ôn vỏ Trái Đất: ở phần Học, mác-ma đẩy lên qua lớp vỏ này. w2 ôn lớp manti là đá rất nóng nhưng phần lớn không nóng chảy (câu "Lớp manti là một lớp đá nóng chảy", đáp án Sai), chuẩn bị cho ý "đá chỉ nóng chảy thành mác-ma ở một số nơi" (nối `inside_is_lava` từ bài ba). w3 ôn hòn đảo là đất, chuẩn bị cho ý "đất mới" và đảo Lý Sơn.
> Đã đối chiếu bài ba khi rà chéo 9/11: w1 khớp ý chính một và câu q1 của bài ba; w2 khớp ý chính hai và món "phần lớn vẫn rắn" ở ô Lớp manti. Tên tiếng Việt "vỏ Trái Đất", "lớp manti", "nhân Trái Đất" theo bảng Tên gọi ở `_topic.md`.

### w1
id: 306a7a7a-06cd-4092-967f-faf0e59794ef
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: be-mat-trai-dat/ben-trong-trai-dat
prompt.en: Which layer of Earth do we live on?
prompt.vi: Mình sống trên lớp nào của Trái Đất?
image.brief: Dùng lại hình `w2` ở bài `be-mat-trai-dat/ben-trong-trai-dat`. Ảnh làng quê cho thấy nơi mình sống mà không chỉ lớp nào, để không lộ đáp án. Từ khoá tìm ảnh (EN): village Vietnam aerial rice fields
image.alt.en: A village seen from above
image.alt.vi: Làng quê nhìn từ trên cao
hint.en: Which layer is on the outside?
hint.vi: Lớp nào nằm ở ngoài cùng?
explanation_correct.en: Land, seas and mountains all sit on the crust.
explanation_correct.vi: Đất, biển và núi đều nằm trên vỏ Trái Đất.
explanation_wrong.en: We live on the crust, Earth's outside layer.
explanation_wrong.vi: Mình sống trên vỏ, lớp ngoài cùng của Trái Đất.

#### option w1_mantle
correct: false
feedback.en: The mantle is very hot rock, deep below us.
feedback.vi: Lớp manti là đá rất nóng, ở sâu bên dưới.
label.en: mantle
label.vi: lớp manti
image.brief: Dùng lại hình `q1_mantle` ở bài `be-mat-trai-dat/ben-trong-trai-dat`. Từ khoá tìm ảnh (EN): Earth layers cutaway diagram
image.alt.en: Earth cut open, the mantle shown
image.alt.vi: Mặt cắt Trái Đất, tô rõ lớp manti

#### option w1_crust
correct: true
label.en: crust
label.vi: vỏ Trái Đất
image.brief: Dùng lại hình `q1_crust` ở bài `be-mat-trai-dat/ben-trong-trai-dat`. Từ khoá tìm ảnh (EN): Earth layers cutaway diagram
image.alt.en: Earth cut open, the crust shown
image.alt.vi: Mặt cắt Trái Đất, tô rõ lớp vỏ

#### option w1_core
correct: false
feedback.en: The core is in the very middle of Earth.
feedback.vi: Nhân nằm ở chính giữa Trái Đất.
label.en: core
label.vi: nhân Trái Đất
image.brief: Dùng lại hình `q1_core` ở bài `be-mat-trai-dat/ben-trong-trai-dat`. Từ khoá tìm ảnh (EN): Earth layers cutaway diagram
image.alt.en: Earth cut open, the core shown
image.alt.vi: Mặt cắt Trái Đất, tô rõ nhân
> [CẦN KIỂM] Tên tiếng Việt theo sách giáo khoa hiện hành: "lớp manti" hay "lớp man-ti"; "nhân" hay "lõi" Trái Đất. Đã khớp bài ba và bảng Tên gọi ở `_topic.md`.

### w2
id: 400dfed4-c2a3-4d18-a99e-3aa04635fe3c
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: be-mat-trai-dat/ben-trong-trai-dat
prompt.en: The mantle is a layer of melted rock.
prompt.vi: Lớp manti là một lớp đá nóng chảy.
image.brief: Dùng lại hình `explore_mantle` ở bài `be-mat-trai-dat/ben-trong-trai-dat`. Sơ đồ ở đó vẽ lớp manti như đá nóng, không chảy như dung nham, nên không cho thấy rắn hay lỏng và không lộ đáp án. Từ khoá tìm ảnh (EN): Earth layers cutaway diagram
image.alt.en: Earth's mantle next to an egg white
image.alt.vi: Lớp manti bên cạnh lòng trắng trứng
answer: false
hint.en: Remember the Mantle card in the last lesson.
hint.vi: Em nhớ lại ô Lớp manti ở bài trước nhé.
> SK-047 (15/11, nháp AI): gợi ý cũ hỏi "nóng chảy hay vẫn rắn", nghe xong là chọn được. Gợi ý mới chỉ trỏ chỗ cần nhớ, như các câu Khởi động khác.
explanation_correct.en: The mantle is very hot, but mostly solid.
explanation_correct.vi: Lớp manti rất nóng, nhưng phần lớn vẫn rắn.
explanation_wrong.en: Only some places deep down have melted rock.
explanation_wrong.vi: Chỉ một số nơi sâu dưới đất có đá nóng chảy.
feedback_true.en: Very hot rock can still be solid.
feedback_true.vi: Đá rất nóng vẫn có thể rắn.
> Rà chữ 9/11 (tester N1): câu đổi sang đáp án Sai. Bản cũ "The mantle is a layer of very hot rock." (đáp án Đúng). Bản mới kiểm thẳng ý "lớp manti phần lớn vẫn rắn" của bài ba, nối với misconception `inside_is_lava` và với ý "mác-ma chỉ có ở một số nơi" của bài này; câu khởi động không gắn key. Giải thích khi đúng không mở đầu bằng "Yes!", vì bé vừa chọn Sai.
> [CẦN KIỂM] "Phần lớn lớp manti vẫn rắn" theo cách nói của `_topic.md` (correction của `inside_is_lava`: "đá rất nóng nhưng phần lớn vẫn rắn") và món "mostly solid · phần lớn vẫn rắn" ở ô Lớp manti của bài ba. Có chỗ trong lớp manti đá nóng chảy một phần; với trẻ bảy đến chín tuổi, câu "Lớp manti là một lớp đá nóng chảy" được coi là sai.
> Thêm hình dùng lại `explore_mantle` của bài ba, như ghi chú cũ đề xuất.

### w3
id: ffe44f74-4855-4388-ae7d-b97b22abe22a
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: be-mat-trai-dat/dat-va-nuoc-tren-trai-dat
prompt.en: An island is land with water all around it.
prompt.vi: Hòn đảo là đất, có nước bao quanh.
image.brief: [ảnh] Bãi cát trên một hòn đảo nhỏ, chụp ngang tầm mắt từ trong bờ nhìn ra: cát trắng, vài cây dừa, biển xanh phía trước; chỉ thấy một phía là nước, không thấy đảo có nước bao quanh hay không; không có người, không có chữ. Đổi từ ảnh hòn đảo nhìn từ xa (SK-033, 9/11): ảnh đó cho thấy nước bao quanh mọi phía, tức là đưa sẵn đáp án Đúng. Từ khoá tìm ảnh (EN): beach small island palm trees
image.alt.en: A beach on a small island
image.alt.vi: Bãi cát trên một hòn đảo nhỏ
answer: true
hint.en: Remember the island in the first Earth lesson.
hint.vi: Em nhớ lại hòn đảo ở bài Đất và nước nhé.
> SK-047 (15/11, nháp AI): gợi ý cũ là câu hỏi có/không mà câu trả lời quyết định đáp án; nay chỉ trỏ chỗ cần nhớ.
explanation_correct.en: Cat Ba and Ly Son are islands of Vietnam.
explanation_correct.vi: Cát Bà và Lý Sơn là những hòn đảo của Việt Nam.
explanation_wrong.en: An island is land, with sea on every side.
explanation_wrong.vi: Đảo là đất, bốn phía đều có nước.
feedback_false.en: Trees grow on islands, because islands are land.
feedback_false.vi: Trên đảo có cây mọc, vì đảo là đất.

## Học

> Câu hỏi trục: How does a volcano make new land? · Núi lửa tạo ra đất mới như thế nào?
> SK-131 (07/12): viết lại theo K1–K16, nháp AI, chưa người duyệt. Chữ nhãn, câu chính, ví dụ của bốn ô đổi; ảnh giữ, không ảnh mới; bỏ bốn mục từ vựng (xem Từ vựng). Ô cuối "Núi lửa đã tắt" trả lời câu hỏi trục bằng đảo Lý Sơn (đảo do núi lửa tạo ra). Cần chạy lại `tts`.
> Bốn ô. Ba ô đầu ứng với ba ý chính, từ cụ thể tới trừu tượng: ô Phun trào (ý một, thấy được trên ti vi), ô Mác-ma và dung nham (ý hai, phần ẩn dưới đất), ô Đá mới (ý ba, quá trình kéo dài). Ô thứ tư "Núi lửa đã tắt" (trước SK-063 tên "Ở Việt Nam") đem ba ý về gần trẻ: Việt Nam có núi lửa đã tắt, như nhiều nơi khác (ví dụ Pháp). Đây là chỗ sửa `volcanoes_far_away` trước khi kiểm ở phần Chơi và câu q6.
> Món ví dụ ở ô Mác-ma và dung nham kể quá trình phun trào theo thứ tự (mác-ma ở sâu, đẩy lên, dung nham chảy ra), vì mục tiêu bài là "kể được núi lửa phun trào ra sao". Món đầu nói "ở một số nơi", nối với `inside_is_lava` của bài ba.
> Không dùng `sentence_card`: app 0.1.0 chỉ hiện `explore_groups` đầu tiên và `word_list` đầu tiên ở màn Học (như bài một).

### explore
id: 8ace84b7-02c9-4468-916a-74b44d2adbcb
type: explore_groups
version: 2
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_erupt
label.en: Volcano
label.vi: Núi lửa
color: do_son
sentence.en: Hot melted rock, lava, flows out of a volcano.
sentence.vi: Đá nóng chảy trào ra từ núi lửa, gọi là dung nham.
image.brief: [ảnh] Một núi lửa hình nón đang phun, chụp từ rất xa lúc chạng vạng: dòng dung nham đỏ cam chảy xuống sườn, mây bao quanh; không có cột tro; không có người, nhà, xe, rừng cháy hay cảnh tàn phá; cảnh hùng vĩ chứ không đáng sợ; không có chữ, không kèm logo. Ảnh phải không có chữ, vì câu q6, các từ vựng và bài năm (lựa chọn q1_lava, thẻ q4_erupts) dùng lại. Từ khoá tìm ảnh (EN): volcano erupting lava night distant
image.alt.en: A volcano erupting
image.alt.vi: Núi lửa đang phun trào
> SK-033 (Duy duyệt ảnh 10/11): khác brief cũ một phần: ảnh núi lửa Arenal không có cột tro xám. Alt vẫn đúng, giữ nguyên. Món ví dụ "ash · tro núi lửa" giữ, vì món kể thứ núi lửa phun ra, không tả ảnh; ảnh cột tro có ở lựa chọn `q4_ash` và từ `ash`.
examples.1.en: like hot candle wax, only much hotter
examples.1.vi: giống sáp nến nóng chảy, nhưng nóng hơn nhiều
examples.2.en: so, where does it come from?
examples.2.vi: vậy, nó từ đâu ra?
> SK-131 (07/12): bỏ ví dụ "crater" và "ash" (hai thuật ngữ gỡ khỏi bài, K14); thêm so sánh sáp nến cho "đá nóng chảy" (K4) và một câu hỏi dẫn sang ô Mác-ma (K5). Ảnh ô không đổi (núi lửa phun, ảnh đã duyệt).
> SK-131 vòng 2, `rubric_lead_sentence` ô đầu: giữ câu "Hot melted rock, lava, flows out of a volcano." Câu mở bằng điều bé quen ("Hot melted rock", "volcano", đã gặp qua tranh ảnh và ví dụ sáp nến ở dưới), tên mới "lava" đứng sau phần tả (K1, K3). Câu này cũng là ý chính một, nên không đổi để giữ ghép ý chính.
> [CẦN KIỂM] So sánh sáp nến nóng chảy với đá nóng chảy: cùng ý "chất rắn nóng chảy thành lỏng, nguội lại thành rắn"; đá chảy ở nhiệt độ cao hơn nhiều. Chuyên môn xác nhận cách nói cho trẻ bảy đến chín tuổi.

#### group explore_magma
label.en: Magma
label.vi: Mác-ma
color: vang_hoe
sentence.en: Deep under the ground, hot melted rock waits. We call it magma.
sentence.vi: Sâu dưới đất, đá nóng chảy chờ trào ra. Ta gọi nó là mác-ma.
> SK-131 vòng 3 (07/12, tester K8): câu cũ "…the same rock is called magma." làm cái tên thành phần chính. Mới: câu một tả điều bé hiểu (đá nóng chảy chờ dưới đất), câu hai mới đặt tên; một thuật ngữ. Trùng ý chính hai để giữ ghép. **Chạy lại `tts`** cho câu EN, VI của ý chính hai và của ô.
> SK-044 (14/11, A2): câu VI cũ mười bốn tiếng; bỏ "lòng", "trào" còn mười hai (đếm "mác-ma" là một chữ như cách đếm theo dấu cách của A2; đếm theo tiếng là mười ba).
> [CẦN KIỂM] Cách viết "mác-ma" theo sách giáo khoa hiện hành (có sách viết "macma"). Cả chủ đề viết "mác-ma" (bảng Tên gọi ở `_topic.md`). Nghe thử giọng VI đọc "mác-ma" và "dung nham".
image.brief: [hình vẽ] Sơ đồ gốc của bài, designer tự vẽ (không có sơ đồ public domain hợp đường ảnh, Duy 10/11): mặt cắt dọc một núi lửa, sâu dưới lòng đất, giữa lớp đá rắn, có một túi mác-ma màu cam (buồng mác-ma); một ống hẹp đi từ túi đó lên miệng núi lửa; ngoài miệng, dòng dung nham chảy xuống sườn; một mũi tên cong chỉ lên. Túi mác-ma phải là một túi riêng, không lan thành biển dung nham dưới cả mặt đất (misconception inside_is_lava của bài ba). Không có chữ (Duy 10/11: hình không có nhãn chữ); tên "magma · mác-ma", "lava · dung nham" có ở câu của ô và ở ô Từ mới. Câu q2 dùng bản không mũi tên của sơ đồ này. Từ khoá tìm ảnh (EN): volcano cross section magma chamber
image.alt.en: Magma under a volcano and lava outside
image.alt.vi: Mác-ma dưới núi lửa và dung nham bên ngoài
examples.1.en: deep down, in some places
examples.1.vi: ở sâu dưới đất, tại một số nơi
examples.2.en: it pushes up, like toothpaste in a tube
examples.2.vi: nó đẩy lên, như kem đánh răng trong tuýp
examples.3.en: so, what happens outside?
examples.3.vi: vậy, ra ngoài thì sao?
> SK-131 (07/12): ví dụ hai là so sánh đời thường cho "mác-ma đẩy lên" (K4); ví dụ ba là câu hỏi dẫn sang ô Đá mới (K5). Câu chính ô không còn hai thuật ngữ trong một câu (K8); tên "dung nham" nay ở ô Núi lửa.
> [CẦN KIỂM] So sánh kem đánh răng bị bóp trong tuýp cho mác-ma bị đẩy lên theo ống hẹp: đúng ý "bị ép nên đi ra chỗ hẹp", nhưng mác-ma còn dâng lên vì nhẹ hơn đá quanh nó. Chuyên môn xác nhận dùng được cho trẻ bảy đến chín tuổi.
> [CẦN KIỂM] Hai cách nói giản lược cho trẻ bảy đến chín tuổi: đá chỉ nóng chảy thành mác-ma "ở một số nơi" sâu dưới đất (biên tập nhớ: chủ yếu ở phần trên của lớp manti và trong vỏ Trái Đất); mác-ma "đẩy lên" (thật ra mác-ma nhẹ hơn đá rắn xung quanh nên dâng lên, và khí trong mác-ma tạo sức ép).

#### group explore_new_rock
label.en: New rock
label.vi: Đá mới
color: nau_dat
sentence.en: When lava cools, it makes new rock and land.
sentence.vi: Dung nham nguội đi thì tạo ra đá mới và đất mới.
image.brief: [ảnh] Bãi đá dung nham đã nguội chạy ra tới biển, thành một mũi đất mới: đá đen xám gồ ghề, vài khóm cỏ, dương xỉ hay cây nhỏ mọc trên đá, sóng trắng vỗ quanh; xa xa có núi lửa yên lặng thì tốt; không có dung nham đỏ, không khói; không có người, không có chữ. Ưu tiên ảnh public domain của USGS (Hawaii). Câu q5 dùng lại ảnh này. Từ khoá tìm ảnh (EN): lava field cooled coast ferns
image.alt.en: Cooled lava made new land by the sea
image.alt.vi: Dung nham nguội thành đất mới bên bờ biển
examples.1.en: like hot candle wax going hard
examples.1.vi: giống sáp nến nóng nguội đi và cứng lại
examples.2.en: dark rock, new land by the sea
examples.2.vi: đá sẫm màu, đất mới bên biển
> SK-131 (07/12): ví dụ một là so sánh đời thường cho "nguội thì cứng lại" (K4, nối sáp nến ở ô Núi lửa); ví dụ hai gộp "dark rock" và "new island" để còn hai ví dụ, hợp ảnh ô (đất mới bên bờ biển).
> Chữ "đá ba-dan" và "đá mác-ma" (tên loại đá) để dành cho chủ đề *Đá và đất* (`_topic.md`, mục "Khi soạn bài 2 đến 5"); bài này chỉ nói "đá mới", "đá sẫm màu". "Đất đỏ ba-dan" ở ô "Núi lửa đã tắt" là tên quen của đất Tây Nguyên nên giữ.

#### group explore_vietnam
label.en: Old volcanoes
label.vi: Núi lửa đã tắt
color: gi_dong
> SK-063 (22/11, tester lượt 1, bảng G5 dòng 2): nhãn cũ "In Vietnam" · "Ở Việt Nam" đổi thành tên hiện tượng, và thêm ví dụ bốn ở nơi khác (Pháp), để ví dụ Việt Nam không đứng một mình. Câu của ô giữ (nói Việt Nam có núi lửa đã tắt, chỗ sửa `volcanoes_far_away`). Giữ key `explore_vietnam` để file chọn ảnh không đổi. **Chạy lại `tts`** cho nhãn và ví dụ bốn.
sentence.en: Vietnam has old volcanoes that stopped erupting long ago.
sentence.vi: Việt Nam có núi lửa đã ngừng phun từ rất lâu.
> SK-044 (14/11, A2): câu VI cũ mười ba tiếng, nay mười một. Vẫn không nói "mọi núi lửa ở Việt Nam đều đã tắt".
> [CẦN KIỂM] Câu viết dạng "những núi lửa đã ngừng phun", không viết "mọi núi lửa ở Việt Nam đều đã tắt". Biên tập nhớ có tài liệu về một lần núi lửa phun dưới biển ngoài khơi miền Trung Nam Bộ đầu thế kỷ hai mươi (Hòn Tro), nên chưa dám nói Việt Nam không có núi lửa còn hoạt động. Chuyên gia xác nhận núi lửa Chư Đăng Ya (Tây Nguyên) và các miệng núi lửa trên đảo Lý Sơn được gọi là "núi lửa đã tắt"; không đưa năm hay số triệu năm.
image.brief: [ảnh] Đồi núi lửa đã tắt trên đảo Lý Sơn (núi Thới Lới), chụp từ dưới đồng: ngọn đồi tròn phủ cỏ cây sau ruộng và nhà dân, cắt sát ngọn đồi; trời xanh, không khói; người (nếu có) rất nhỏ, không nhận ra mặt; không có biển chữ, không phải bản đồ. Không lấy núi lửa ở nước khác, vì ô này nói về Việt Nam. Đổi từ núi lửa Chư Đăng Ya ở Tây Nguyên (SK-033, designer chọn ảnh 10/11): không có ảnh Chư Đăng Ya hay núi lửa đã tắt khác ở Tây Nguyên hợp giấy phép. Từ vựng volcano dùng lại ảnh này. Từ khoá tìm ảnh (EN): Ly Son Island volcano hill
image.alt.en: An old volcano hill on Ly Son Island
image.alt.vi: Đồi núi lửa đã tắt trên đảo Lý Sơn
> SK-033 (10/11): alt đổi theo ảnh (trước: "An old volcano hill and red soil" · "Đồi núi lửa đã tắt và đất đỏ"); ảnh không thấy đất đỏ. Câu của ô và ba món ví dụ không đổi: câu nói chung về Việt Nam, món "Ly Son Island · đảo Lý Sơn" khớp ảnh, món "Central Highlands · Tây Nguyên" và "đất đỏ ba-dan" vẫn đúng, đất đỏ có ảnh riêng ở món `tray_red_soil`.
examples.1.en: Central Highlands
examples.1.vi: Tây Nguyên
examples.2.en: a round hollow on Ly Son Island
examples.2.vi: một hố tròn lõm trên đảo Lý Sơn
examples.3.en: red soil from lava rock
examples.3.vi: đất đỏ ba-dan từ đá dung nham
examples.4.en: old volcanoes in France too
examples.4.vi: ở Pháp cũng có núi lửa đã tắt
> [CẦN KIỂM] Ví dụ bốn (SK-063): miền trung nước Pháp (vùng Auvergne) có nhiều núi lửa đã ngừng phun từ rất lâu (biên tập nhớ núi lửa Cantal đã tắt từ hàng triệu năm; dãy Chaîne des Puys trẻ hơn, có tài liệu gọi là "đang ngủ"). Chữ cho trẻ chỉ nói "ở Pháp cũng có núi lửa đã tắt", không nêu tên núi. Tên "Pháp" quen với bé, đọc dễ ở cả hai giọng.
> [CẦN KIỂM] Đất đỏ ba-dan ở Tây Nguyên hình thành từ đá do dung nham núi lửa thời xưa nguội lại, rồi bị phong hoá qua rất nhiều năm. Cách viết "ba-dan" hay "bazan" trong sách giáo khoa hiện hành: cả chủ đề viết "ba-dan" (bảng Tên gọi ở `_topic.md`), còn syllabus.md viết "bazan"; nên chọn một cách chung cho chủ đề này và *Đá và đất*. Nghe thử giọng VI đọc "ba-dan".
> Dùng tên vùng (Tây Nguyên) và tên đảo (đảo Lý Sơn), không dùng tên tỉnh (tỉnh vừa sáp nhập). Tên núi (Thới Lới, Chư Đăng Ya) chỉ ở gợi ý hình, không có trong chữ bé đọc. Nghe thử giọng EN đọc "Ly Son Island" và "Central Highlands".

### scene
id: 1a4876c6-98af-4444-bbb2-ec35b0a7d74c
type: motion_scene
version: 1
min_app_version: 0.5.0
after_group: explore_erupt
title.en: Inside a volcano
title.vi: Bên trong núi lửa
frame.width: 360
frame.height: 300
axis.unit: stage
axis.min: 0
axis.max: 10
axis.label.en: From magma to new rock
axis.label.vi: Từ mác-ma tới đá mới
predict.question.en: Where does the hot lava come from?
predict.question.vi: Dung nham nóng từ đâu mà ra?
predict.explanation_correct.en: Yes! Hot melted rock waits under the volcano, then pushes up.
predict.explanation_correct.vi: Đúng rồi! Đá nóng chảy chờ bên dưới núi lửa, rồi đẩy lên.
predict.explanation_wrong.en: Not quite, and that is fine. Nothing is burning. Rock melted below the volcano, not at Earth's centre.
predict.explanation_wrong.vi: Chưa đúng, không sao. Không có gì cháy cả. Đá nóng chảy nằm dưới núi lửa, không phải ở chính giữa Trái Đất.
> SK-195 (Duy duyệt bản HTML 23/12, nháp AI): cảnh đứng **sau ô Núi lửa (hỏi "nó từ đâu ra?"), trước ô Mác-ma**. "Kem đánh răng trong tuýp" là so sánh của chính ô Mác-ma.
> Không nói mảng. Lựa chọn "Chính giữa Trái Đất" là ý sai hay gặp, lời giải thích gạt đi. Khoang mác-ma vẽ gần mặt đất hơn thật.

#### predict guess_fire
label.en: The mountain is on fire
label.vi: Ngọn núi đang cháy
image.brief: [hình vẽ] Giấy cắt style E, thẻ vuông 1:1, hình "guess_fire" trong script cảnh.
image.alt.en: Flames on a mountain
image.alt.vi: Lửa cháy trên ngọn núi

#### predict guess_deep
label.en: Under the volcano
label.vi: Bên dưới núi lửa
image.brief: [hình vẽ] Giấy cắt style E, thẻ vuông 1:1, hình "guess_deep" trong script cảnh.
image.alt.en: Melted rock under the ground
image.alt.vi: Đá nóng chảy dưới mặt đất
correct: true

#### predict guess_core
label.en: The very centre of Earth
label.vi: Chính giữa Trái Đất
image.brief: [hình vẽ] Giấy cắt style E, thẻ vuông 1:1, hình "guess_core" trong script cảnh.
image.alt.en: A pipe from Earth's centre
image.alt.vi: Đường ống từ giữa Trái Đất

#### layer sky
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "sky" trong script cảnh.
image.alt.en: A blue sky
image.alt.vi: Bầu trời xanh
x: 180
y: 150
w: 360
h: 300

#### layer ash
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "ash" trong script cảnh.
image.alt.en: A cloud of ash
image.alt.vi: Đám tro bụi
x: 180
y: 54
w: 150
h: 96
opacity: 0
scale: 0.4

#### layer hollow
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "hollow" trong script cảnh.
image.alt.en: The pipe inside the volcano
image.alt.vi: Đường ống trong núi lửa
x: 180
y: 150
w: 360
h: 300

#### layer magma_rise
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "magma_rise" trong script cảnh.
image.alt.en: Glowing magma
image.alt.vi: Mác-ma đỏ rực
x: 180
y: 236
w: 100
h: 200
scale: 0.26

#### layer bubbles
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "bubbles" trong script cảnh.
image.alt.en: Bubbles in the magma
image.alt.vi: Bọt trong mác-ma
x: 180
y: 262
w: 110
h: 44
opacity: 0

#### layer fountain
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "fountain" trong script cảnh.
image.alt.en: Lava shooting up
image.alt.vi: Dung nham phun lên
x: 180
y: 60
w: 90
h: 70
opacity: 0
scale: 0.4

#### layer rock
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "rock" trong script cảnh.
image.alt.en: A volcano cut open
image.alt.vi: Núi lửa cắt đôi
x: 180
y: 150
w: 360
h: 300

#### layer flow_near
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "flow_near" trong script cảnh.
image.alt.en: Lava near the top
image.alt.vi: Dung nham gần miệng núi
x: 180
y: 150
w: 360
h: 300
opacity: 0

#### layer flow_far
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "flow_far" trong script cảnh.
image.alt.en: Lava flowing down
image.alt.vi: Dung nham chảy xuống
x: 180
y: 150
w: 360
h: 300
opacity: 0

#### layer new_rock
image.brief: [hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "new_rock" trong script cảnh.
image.alt.en: Dark new rock
image.alt.vi: Đá mới sẫm màu
x: 180
y: 150
w: 360
h: 300
opacity: 0

#### layer lab_magma
kind: label
label.en: Magma
label.vi: Mác-ma
x: 262
y: 246
anchor: leading
tone: light

#### layer lab_lava
kind: label
label.en: Lava
label.vi: Dung nham
x: 270
y: 130
anchor: leading
tone: dark
opacity: 0

#### layer lab_rock
kind: label
label.en: New rock
label.vi: Đá mới
x: 44
y: 130
anchor: leading
tone: dark
opacity: 0

#### track magma_rise_scale
layer: magma_rise
prop: scale
kf.1: 0 | 0.26
kf.2: 0.4 | 0.26 | ease_in_out
kf.3: 3.4 | 0.96
kf.4: 4.6 | 1
kf.5: 8 | 0.98
kf.6: 10 | 0.6

#### track magma_rise_y
layer: magma_rise
prop: y
kf.1: 0 | 236
kf.2: 0.4 | 236 | ease_in_out
kf.3: 3.4 | 166
kf.4: 4.6 | 170
kf.5: 8 | 172
kf.6: 10 | 202

#### track bubbles_opacity
layer: bubbles
prop: opacity
kf.1: 0 | 0.9
kf.2: 3.4 | 0.9
kf.3: 8 | 0.6
kf.4: 10 | 0.2

#### track bubbles_y
layer: bubbles
prop: y
kf.1: 0 | 254
kf.2: 1.7 | 246
kf.3: 3.4 | 254
kf.4: 5.2 | 246
kf.5: 7 | 254
kf.6: 10 | 258

#### track fountain_opacity
layer: fountain
prop: opacity
kf.1: 0 | 0
kf.2: 3.6 | 0
kf.3: 4 | 1
kf.4: 7.4 | 1
kf.5: 8.2 | 0
kf.6: 10 | 0

#### track fountain_scale
layer: fountain
prop: scale
kf.1: 0 | 0.4
kf.2: 3.6 | 0.4
kf.3: 5 | 1
kf.4: 6 | 0.86
kf.5: 6.8 | 0.98
kf.6: 8.2 | 0.5
kf.7: 10 | 0.5

#### track fountain_y
layer: fountain
prop: y
kf.1: 0 | 74
kf.2: 3.6 | 74
kf.3: 5 | 46
kf.4: 6.8 | 48
kf.5: 8.2 | 70
kf.6: 10 | 70

#### track ash_opacity
layer: ash
prop: opacity
kf.1: 0 | 0
kf.2: 3.7 | 0
kf.3: 4.5 | 0.95
kf.4: 7.6 | 0.9
kf.5: 9.2 | 0
kf.6: 10 | 0

#### track ash_scale
layer: ash
prop: scale
kf.1: 0 | 0.3
kf.2: 3.7 | 0.3
kf.3: 6.6 | 0.88
kf.4: 10 | 0.92

#### track ash_x
layer: ash
prop: x
kf.1: 0 | 180
kf.2: 4 | 180
kf.3: 10 | 232

#### track flow_near_opacity
layer: flow_near
prop: opacity
kf.1: 0 | 0
kf.2: 4.6 | 0
kf.3: 5.2 | 1
kf.4: 10 | 1

#### track flow_far_opacity
layer: flow_far
prop: opacity
kf.1: 0 | 0
kf.2: 5.6 | 0
kf.3: 6.8 | 1
kf.4: 10 | 1

#### track new_rock_opacity
layer: new_rock
prop: opacity
kf.1: 0 | 0
kf.2: 7.8 | 0
kf.3: 9.8 | 1
kf.4: 10 | 1

#### track lab_lava_opacity
layer: lab_lava
prop: opacity
kf.1: 0 | 0
kf.2: 4.6 | 0
kf.3: 5 | 1
kf.4: 7.8 | 1
kf.5: 8.4 | 0
kf.6: 10 | 0

#### track lab_rock_opacity
layer: lab_rock
prop: opacity
kf.1: 0 | 0
kf.2: 9 | 0
kf.3: 9.6 | 1
kf.4: 10 | 1

#### cue c_wait
t: 0
say.en: Deep down, hot melted rock waits. This is magma.
say.vi: Sâu dưới đất, đá nóng chảy đang chờ. Đó là mác-ma.
alt.en: A volcano cut open. Glowing magma fills a space deep below.
alt.vi: Núi lửa cắt đôi. Mác-ma đỏ rực nằm ở khoang sâu bên dưới.

#### cue c_rise
t: 3.4
run_seconds: 4
say.en: It pushes up, like toothpaste in a tube.
say.vi: Nó đẩy lên, như kem đánh răng trong tuýp.
alt.en: Magma has climbed up the pipe, close to the top.
alt.vi: Mác-ma đã dâng lên trong ống, gần tới miệng núi.

#### cue c_burst
t: 5
run_seconds: 2.5
say.en: It bursts out! Now we call it lava.
say.vi: Nó phun ra ngoài! Giờ ta gọi nó là dung nham.
alt.en: Lava shoots out of the top, with a cloud of ash.
alt.vi: Dung nham phun lên từ miệng núi, kèm đám tro.

#### cue c_flow
t: 7.2
run_seconds: 3.5
say.en: Hot lava flows down the sides.
say.vi: Dung nham nóng chảy xuống hai bên sườn núi.
alt.en: Two streams of lava run down the mountain.
alt.vi: Hai dòng dung nham chảy xuống sườn núi.

#### cue c_rock
t: 10
run_seconds: 4
say.en: It cools and goes hard. Now it is new rock!
say.vi: Nó nguội đi và cứng lại. Thành đá mới rồi!
alt.en: The streams are now dark, hard rock. The mountain is bigger.
alt.vi: Hai dòng chảy giờ là đá cứng, sẫm màu. Núi to hơn một chút.

### new_words
id: e76ed455-9db5-4e2e-bbc4-a442f3e08768
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: volcano, magma, lava, cool, island

## Chơi

> Xếp vào hai giỏ cùng lúc (`sort_into_groups`, SK-079, 29/11, nháp AI; thay khay `build_tray` đã bỏ ở SK-078). **Chia giỏ lại** theo bảng rà SK-079: nhóm `required` cũ lệch 2·1·1 (đá, đất đỏ, miệng núi lửa), không chia ba giỏ đều được. Hai giỏ: "From volcanoes" · "Do núi lửa" (bốn thẻ: hòn đá sẫm màu, ghềnh đá đen, đất đỏ, miệng núi lửa trên đảo) và "Not from volcanoes" · "Không do núi lửa" (ba thẻ: vỏ ốc, cây dừa, thuyền gỗ). Bảy thẻ, lệch 4·3. Thẻ sai không vào giỏ; xếp hết bảy thẻ là xong.
> - Trò chơi dùng ngay ý ba và ô "Núi lửa đã tắt", và là bước sửa thứ hai của `volcanoes_far_away`: bé tự xếp những dấu vết núi lửa mà Việt Nam cũng có, rồi câu q6 hỏi lại bằng chứng này (gợi ý q6 trỏ "miệng núi lửa và đất đỏ em vừa tìm thấy", vẫn đúng). **Nhóm `limit` cũ thành giỏ thật** (PM chốt qua đêm, Duy xem lại): câu hỏi "thứ này do đâu mà có" cần cả hai phía. Không còn món bẫy.
> - Ba thẻ "Không do núi lửa" đều là đồ ở bờ biển, cùng bối cảnh với ghềnh đá đen ven biển (do núi lửa). Bé không xếp được theo kiểu "ở biển thì không phải"; bé phải hỏi "thứ này do đâu mà có" (lời `start`).
> - SK-033 (10/11 tối): ảnh của hai thẻ chụp ở Việt Nam (`tray_island_crater` ở Lý Sơn, `tray_shore_rocks` ở Gành Đá Đĩa); hai thẻ chụp ở nước ngoài (`tray_red_soil` ở Brasil, `tray_dark_rock` ở Mỹ). Vì vậy lời `done` nói "Việt Nam cũng có núi lửa đã tắt", không nói chính những thứ trong ảnh nằm ở Việt Nam.
> - Nhãn thẻ giữ nguyên. **Ngoại lệ có chủ ý:** nhãn VI "Miệng núi lửa trên đảo" có chữ "núi lửa" (tên giỏ "Do núi lửa"), vì "miệng núi lửa" là tên VI duy nhất của crater (từ `crater`, gợi ý câu q6 dùng đúng chữ này). Nhãn EN "Island crater" không lộ giỏ. PM xem, nếu cần đổi thì đổi cả gợi ý q6 (ngoài phạm vi SK-079).
> - Ảnh giỏ: "Do núi lửa" lấy sơ đồ ô Học `explore_magma` (mặt cắt núi lửa, hình tự vẽ; không giống thẻ nào). `explore_erupt` đã ba chỗ; `explore_new_rock`, `explore_vietnam` giống thẻ ghềnh đá, miệng núi lửa. "Không do núi lửa": ô Học không có ảnh như vậy; lấy ảnh làng quê nhìn từ trên cao của câu w1 (ảnh `w2` bài ba: nhà, ruộng, cây do người và cây cối làm nên; không giống thẻ bờ biển; không là lựa chọn Quiz). Không trùng ảnh thẻ.

### tray
id: a4a1575a-f7e8-441a-b80b-5b24b5d6215e
type: sort_into_groups
version: 1
prompt.en: Did a volcano make it? Sort them.
prompt.vi: Núi lửa có tạo ra thứ này không? Em xếp vào đúng giỏ nhé.
messages.start.en: Ask yourself: what made this?
messages.start.vi: Em tự hỏi: thứ này do đâu mà có?
messages.done.en: Great! Old volcanoes made new rock and land. Vietnam has them too.
messages.done.vi: Tuyệt! Núi lửa đã tắt tạo ra đá mới, đất mới. Việt Nam cũng có núi lửa đã tắt.
> `prompt` bảy từ, `start` năm từ (hỏi đúng tiêu chí, không chỉ thẻ nào vào giỏ nào), `done` hai câu tám và bốn từ. `done` là chữ mới: `balanced` cũ ("Old volcanoes made all of these.") sai khi màn có cả ba thẻ không do núi lửa. Câu mới nhắc ý chính ba và giữ ý sửa `volcanoes_far_away` ("them" là núi lửa đã tắt; bản VI nói rõ). **Chạy lại `tts`** cho `prompt`, `start`, `done`.
> Bỏ `capacity`, `success_when`, `messages.full`, `messages.has_limited`, `messages.missing.*`. Ba nhóm cũ `tray_rocks`, `tray_soils`, `tray_craters` gộp thành `tray_volcano`; nhóm `tray_not_volcano` bỏ `role: limit`, thành giỏ.

#### group tray_volcano
label.en: From volcanoes
label.vi: Do núi lửa
color: nau_dat
image.brief: Dùng lại hình `explore_magma`. Từ khoá tìm ảnh (EN): volcano cross section magma chamber
image.alt.en: Magma under a volcano and lava outside
image.alt.vi: Mác-ma dưới núi lửa và dung nham bên ngoài
> `alt` chép đúng gốc. Màu nâu đất như nhóm đá cũ.

#### group tray_not_volcano
label.en: Not from volcanoes
label.vi: Không do núi lửa
color: cham
image.brief: Dùng lại hình `w2` ở bài `be-mat-trai-dat/ben-trong-trai-dat`. Từ khoá tìm ảnh (EN): village Vietnam aerial rice fields
image.alt.en: A village seen from above
image.alt.vi: Làng quê nhìn từ trên cao
> `alt` chép đúng gốc (câu w1).

#### item tray_dark_rock
label.en: Dark rock
label.vi: Hòn đá sẫm màu
group: tray_volcano
feedback.en: What made the tiny holes in this rock?
feedback.vi: Những lỗ nhỏ trên hòn đá này ở đâu ra?
image.brief: [ảnh] Một hòn đá ba-dan màu đen xám, mặt có nhiều lỗ nhỏ li ti (lỗ bọt khí), chụp gần trên nền trơn hoặc nền cỏ, cả hòn đá gọn trong khung; cắt bỏ thước đo, nhãn mẫu vật và chữ; không có tay người. Từ khoá tìm ảnh (EN): basalt vesicular rock sample
image.alt.en: A dark rock with tiny holes
image.alt.vi: Hòn đá sẫm màu có lỗ nhỏ
> [CẦN KIỂM] Lỗ nhỏ trên đá ba-dan là chỗ bọt khí trong dung nham để lại khi đá nguội. Loại đá có lỗ này có ở Tây Nguyên và đảo Lý Sơn (biên tập nhớ, chưa tra nguồn).

#### item tray_shell
label.en: Seashell
label.vi: Vỏ ốc biển
group: tray_not_volcano
feedback.en: Which animal made this shell?
feedback.vi: Con vật nào làm ra vỏ ốc này?
image.brief: [ảnh] Một vỏ ốc biển màu kem có vân nâu nằm trên cát trắng, chụp gần; không có tay người, không có chữ. Từ khoá tìm ảnh (EN): seashell white sand
image.alt.en: A seashell on the sand
image.alt.vi: Vỏ ốc biển trên cát

#### item tray_island_crater
label.en: Round hollow on an island
label.vi: Hố tròn lõm trên đảo
group: tray_volcano
> SK-131 (07/12): nhãn đổi vì bỏ thuật ngữ "crater" (K14); nhãn VI mới không còn chữ "núi lửa" (ngoại lệ cũ của SK-079 hết cần). Ảnh, nhóm, `id` giữ. Ngoài `feedback` của thẻ.
feedback.en: Why is there a round hollow on this island?
feedback.vi: Vì sao trên đảo có một hố tròn lõm xuống?
image.brief: [ảnh] Một miệng núi lửa cũ trên đảo Lý Sơn chụp từ trên cao (flycam): miệng tròn, lõm, phủ cây xanh, thấy biển ở mép ảnh; chỉ thấy đảo và biển, không thấy đất liền, không phải bản đồ; người (nếu có) rất nhỏ, không có chữ. Ảnh thẻ ly_son thấy rõ miệng núi lửa thì dùng chung. Không có ảnh từ trên cao thì lấy ảnh miệng núi lửa Thới Lới chụp từ trên vành miệng; từ khoá thay thế: Thoi Loi crater Ly Son. Từ khoá tìm ảnh (EN): Ly Son Island crater aerial
image.alt.en: An old crater on an island
image.alt.vi: Miệng núi lửa cũ trên đảo
> SK-033 (10/11): bỏ món "Hill crater · Miệng núi lửa trên đồi" (`tray_hill_crater`, ảnh Chư Đăng Ya ở Tây Nguyên): không có ảnh miệng núi lửa Việt Nam nào khác hợp giấy phép, và món đó không được thay bằng miệng núi lửa ở nước khác. Nhóm "Miệng núi lửa" còn một món này; kệ còn bảy món. Món này chuyển lên chỗ thứ ba của kệ để các nhóm vẫn xếp xen. Từ vựng `crater` và `extinct` dùng lại ảnh này.
> [CẦN KIỂM] Núi lửa Chư Đăng Ya còn thấy rõ miệng núi lửa lõm ở đỉnh, và mùa hoa dã quỳ vàng ở đó (biên tập nhớ, chưa tra nguồn). Ghi lại từ món đã bỏ, để dùng khi tìm được ảnh Chư Đăng Ya hợp giấy phép.

#### item tray_coconut
label.en: Coconut tree
label.vi: Cây dừa
group: tray_not_volcano
feedback.en: Did this tree grow, or did lava make it?
feedback.vi: Cây này tự mọc lên, hay dung nham làm ra?
image.brief: [ảnh] Một cây dừa cao trên bãi biển, có mấy quả dừa xanh trên ngọn, trời xanh, chụp ngang cả cây; ưu tiên bãi biển Việt Nam; không có người, không có chữ. Từ khoá tìm ảnh (EN): coconut tree beach
image.alt.en: A coconut tree on the beach
image.alt.vi: Cây dừa trên bãi biển

#### item tray_red_soil
label.en: Red soil
label.vi: Đất đỏ
group: tray_volcano
feedback.en: Which kind of rock broke down into this soil?
feedback.vi: Đất đỏ này từ loại đá nào mà thành?
image.brief: [ảnh] Một con đường đất đỏ ba-dan ở bang Paraná (Brasil), cắt sát mặt đường thấy rõ màu đỏ và hạt đất, không cây, không cỏ; đã cắt bỏ trời, hàng rào, cột điện; không có người, không có chữ. Không có ảnh ruộng đất đỏ sắc nét hợp giấy phép, cũng không có ảnh đất đỏ ba-dan ở Tây Nguyên; tìm được thì thay ảnh này. Từ khoá tìm ảnh (EN): red soil dirt road basalt
image.alt.en: Red soil on a dirt path
image.alt.vi: Đất đỏ trên đường đất
> SK-033 (10/11 tối): ảnh chụp ở Brasil, không phải Tây Nguyên. [CẦN KIỂM] Designer ghi đất đỏ trong ảnh (terra roxa) hình thành từ đá ba-dan, cùng loại đất đỏ ba-dan như Tây Nguyên; chuyên môn xác nhận đất này do dung nham núi lửa thời xưa nguội lại rồi phong hoá mà thành, vì chữ của trò chơi nói núi lửa đã tắt tạo ra thứ này. Ảnh hơi nhoè (chụp từ xe đang chạy); nhờ tester xem ở ô kệ Chơi trên iPhone. Lời nhắn khi đạt đã sửa để không nói thứ trong ảnh nằm ở Việt Nam (xem dưới `messages.balanced`).

#### item tray_shore_rocks
label.en: Dark rocks by the sea
label.vi: Ghềnh đá đen ven biển
> Rà chữ 9/11 (tester, lỗi nhỏ 9): nhãn EN cũ "Rocks by the sea" chung chung, chưa khớp nhãn VI "Ghềnh đá đen". Chữ "dark" nối với món ví dụ "dark rock · đá sẫm màu" ở ô Đá mới.
group: tray_volcano
feedback.en: What hot, runny thing cooled into these rocks?
feedback.vi: Thứ gì nóng chảy đã nguội đi thành ghềnh đá này?
image.brief: [ảnh] Ghềnh đá đen xám gồ ghề ven biển, sóng trắng vỗ vào, chụp gần vừa; ưu tiên bờ đá núi lửa ở đảo Lý Sơn; không có ảnh hợp giấy phép thì lấy Gành Đá Đĩa (Phú Yên), bờ đá ba-dan hình cột ven biển; không có người, không có chữ. Từ khoá thay thế: Ganh Da Dia basalt columns. Từ khoá tìm ảnh (EN): black rocks coast Ly Son Island
image.alt.en: Dark rocks by the sea
image.alt.vi: Ghềnh đá đen ven biển
> [CẦN KIỂM] Bờ đá đen ở đảo Lý Sơn là đá núi lửa (biên tập nhớ, chưa tra nguồn). Gành Đá Đĩa là đá ba-dan do dung nham nguội tạo thành (biên tập nhớ, chưa tra nguồn).

#### item tray_boat
label.en: Wooden boat
label.vi: Thuyền gỗ
group: tray_not_volcano
feedback.en: Who built this boat?
feedback.vi: Ai đóng chiếc thuyền này?
image.brief: [ảnh] Chiếc thuyền gỗ đánh cá của Việt Nam sơn xanh đỏ, mũi thuyền vẽ đôi mắt, đậu trên bãi cát, chụp ngang; không có người; cắt bỏ hoặc chọn góc không thấy số đăng ký và chữ trên mạn thuyền. Từ khoá tìm ảnh (EN): fishing boat Vietnam painted eyes
image.alt.en: A wooden fishing boat
image.alt.vi: Thuyền gỗ đánh cá
> `feedback` bảy thẻ bốn tới chín từ EN, không có chữ của nhãn giỏ ("volcano", "from", "not"; VI "núi lửa", "do", "không"), chỉ trỏ cách nghĩ: thứ này do đâu mà có (lỗ bọt khí, hố lõm, đá vỡ ra, thứ nóng chảy nguội đi; con vật, cây mọc, người đóng).

## Quiz

### q1
id: 20ebab31-0528-4b7c-948f-a73e74ca2541
format: single_choice
version: 1
dok: 1
prompt.en: What comes out when a volcano erupts?
prompt.vi: Núi lửa phun trào ra thứ gì?
image.brief: [ảnh] Một núi lửa hình nón đang yên lặng, chụp từ xa: sườn dốc đều, miệng núi lửa trên đỉnh; không có dung nham, không có cột tro (một chút hơi nước trắng trên đỉnh thì được); người, nhà (nếu có) rất nhỏ ở xa; không có chữ. Ảnh không cho thấy thứ gì trào ra, để không lộ đáp án. Câu q3, q4 và câu w1 bài năm dùng lại ảnh này. Từ khoá tìm ảnh (EN): volcano cone quiet landscape
image.alt.en: A quiet volcano
image.alt.vi: Núi lửa đang yên lặng
hint.en: Think of the volcano picture. What was red and hot?
hint.vi: Em nhớ lại hình núi lửa. Thứ gì đỏ rực và nóng?
explanation_correct.en: Melted rock is so hot that it glows red.
explanation_correct.vi: Đá nóng chảy nóng tới mức đỏ rực lên.
explanation_wrong.en: Ice and rain are cold. Melted rock is very hot.
explanation_wrong.vi: Nước đá và nước mưa thì lạnh. Đá nóng chảy thì rất nóng.

#### option q1_ice
correct: false
feedback.en: Ice is cold, but a volcano is very hot.
feedback.vi: Nước đá lạnh, còn núi lửa rất nóng.
label.en: ice
label.vi: nước đá
image.brief: [ảnh] Mấy viên nước đá trong suốt trong cốc thuỷ tinh, chụp gần, nền trơn; không có nhãn hiệu, không có chữ. Câu q5 dùng lại ảnh này. Từ khoá tìm ảnh (EN): ice cubes glass
image.alt.en: Ice in a glass
image.alt.vi: Nước đá trong cốc

#### option q1_melted_rock
correct: true
label.en: hot melted rock
label.vi: đá nóng chảy
image.brief: Dùng lại hình `q4_slope`. Từ khoá tìm ảnh (EN): lava flow volcano slope
image.alt.en: Red-hot lava on a volcano
image.alt.vi: Dung nham đỏ rực trên sườn núi lửa

#### option q1_rain
correct: false
feedback.en: Rain falls from clouds in the sky.
feedback.vi: Mưa rơi xuống từ những đám mây.
label.en: rain
label.vi: nước mưa
image.brief: [ảnh] Mưa to trút xuống một căn nhà gỗ nhỏ giữa vườn cây, thấy rõ những vệt mưa trắng; không có người, không có chữ. Lựa chọn q1_rain của bài năm dùng lại ảnh này. Từ khoá tìm ảnh (EN): heavy rain house garden
image.alt.en: Heavy rain falling
image.alt.vi: Mưa to đang rơi
> SK-033 (Duy duyệt ảnh 10/11): khác brief cũ (mưa trên tàu lá chuối hoặc mái ngói); ảnh chụp ở Estonia. Alt đổi theo; nhãn "rain · nước mưa" không đổi.

### q2
id: 569cbc6f-b783-4f24-b522-1376ec9272ff
format: fill_blank_bank
version: 2
dok: 1
prompt.en: Pick the missing words
prompt.vi: Chọn từ còn thiếu
image.brief: [hình vẽ] Cùng sơ đồ tự vẽ của ô `explore_magma`, bản không có mũi tên: thấy túi mác-ma dưới đất và dòng dung nham bên ngoài. Không có chữ, vì nhãn chữ sẽ lộ đáp án. Từ khoá tìm ảnh (EN): volcano cross section magma chamber
image.alt.en: Melted rock under and outside a volcano
image.alt.vi: Đá nóng chảy dưới núi lửa và bên ngoài
sentence.en: Melted rock is {1} underground and {2} outside.
sentence.vi: Đá nóng chảy dưới đất là {1}, ra ngoài là {2}.
> SK-044 (14/11, A2): câu điền cũ hai câu, mười bốn từ. Gộp thành một câu như câu ô Mác-ma và dung nham; thứ tự hai chỗ trống giữ nguyên.
answers: q2_magma, q2_lava
hint.en: Remember the volcano picture, cut in half.
hint.vi: Em nhớ lại hình núi lửa bổ đôi ở phần Học nhé.
explanation_correct.en: Magma rises up and flows out as lava.
explanation_correct.vi: Mác-ma dâng lên, trào ra ngoài thành dung nham.
explanation_wrong.en: In the cut volcano, magma is deep. Lava is outside.
explanation_wrong.vi: Trong núi lửa bổ đôi, mác-ma ở sâu. Dung nham ở ngoài.
> Hai ô trống, cùng thứ tự ở câu EN và câu VI. Gợi ý chỉ vào hình ô explore_magma và câu của ô đó, không nói thẳng đáp án. Hình ô explore_magma không có nhãn chữ (Duy 10/11).
> SK-033 (9/11): thẻ có hình làm câu dễ hơn, vì bé ghép được theo hình (túi đá dưới đất là mác-ma, dòng chảy bên ngoài là dung nham). Vẫn đúng ý bài; ảnh câu hỏi là sơ đồ không nhãn nên không gọi tên. Ba hình thẻ dùng lại ba lựa chọn của câu q4, để bé gặp lại đúng hình đó ở câu sau.

#### bank q2_lava
label.en: lava
label.vi: dung nham
image.brief: Dùng lại hình `q4_slope`. Từ khoá tìm ảnh (EN): lava flow volcano slope
image.alt.en: Red-hot lava on a volcano
image.alt.vi: Dung nham đỏ rực trên sườn núi lửa

#### bank q2_water
label.en: water
label.vi: nước
feedback.en: Rock is not water, even when melted.
feedback.vi: Đá nóng chảy vẫn không phải là nước.
image.brief: Dùng lại hình `explore_water` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): river mouth sea aerial
image.alt.en: A river flowing into the sea
image.alt.vi: Dòng sông chảy ra biển
> SK-131 vòng 2 (07/12): bỏ `q5_water` vì trùng ảnh với lựa chọn `q5_water` của chính bài này (luật 7 của luật hình, một lượt mỗi ảnh hiện một lần); chuyển sang `explore_water` bài 1 (sông đổ ra biển nhìn từ trên cao), không xuất hiện ở bài 4, khác `q5_water` (mặt biển có sóng). `alt` đổi theo ảnh mới.
> SK-131 (07/12): thẻ sai `q2_ash` ("tro núi lửa") đổi thành `q2_water` vì bỏ thuật ngữ "ash" (K14). `version` 2 vì lựa chọn đổi. Bé còn hai thẻ đúng (mác-ma, dung nham) và một thẻ sai quen thuộc. `id` khối giữ; thẻ `q2_ash` bỏ; ảnh `q4_ash` vẫn dùng ở q4_ash.

#### bank q2_magma
label.en: magma
label.vi: mác-ma
image.brief: Dùng lại hình `q4_underground`. Từ khoá tìm ảnh (EN): magma chamber diagram underground
image.alt.en: Melted rock deep under the ground
image.alt.vi: Đá nóng chảy sâu dưới lòng đất

### q3
id: a2dd16a1-5e33-49a7-800b-4c677634c553
format: order_sequence
version: 2
dok: 2
prompt.en: Put the steps in order, from deep underground.
prompt.vi: Em xếp các bước theo thứ tự, bắt đầu từ sâu dưới lòng đất.
image.brief: Dùng lại hình `q1`. Ảnh núi lửa yên lặng không cho thấy bên trong có gì, để không lộ đáp án. Từ khoá tìm ảnh (EN): volcano cone quiet landscape
image.alt.en: A quiet volcano
image.alt.vi: Núi lửa đang yên lặng
answer: q3_up, q3_out, q3_cool
hint.en: Think about what is deep under the volcano.
hint.vi: Em nghĩ xem sâu dưới núi lửa có gì nhé.
explanation_correct.en: The order is magma, lava, rock. Lava cools into new rock.
explanation_correct.vi: Thứ tự là mác-ma, dung nham, đá. Dung nham nguội thành đá mới.
explanation_wrong.en: Magma pushes up first. Lava flows out, then cools to rock.
explanation_wrong.vi: Mác-ma đẩy lên trước. Dung nham trào ra, rồi nguội thành đá.
> version 1 thành 2 (SK-169): đổi format (`single_choice` "How does a volcano erupt?" → `order_sequence`) và điều được hỏi. Đây đúng là việc dòng `>` cũ đã dặn ("khi app hiện được `order_sequence`, đổi thành sắp thứ tự ba thẻ"). Thứ tự thật, theo ba ý chính: mác-ma chờ sâu dưới đất (ý hai) → dâng lên và trào ra thành dung nham (ý một) → dung nham nguội thành đá mới (ý ba). K10: câu dựa vào ba ô Học (Magma, Volcano, New rock). Phần Chơi bài này là giỏ (Do núi lửa · Không do núi lửa), không phải một chuỗi, nên không trùng chuỗi `order_sequence`; không câu Quiz nào dựa vào Chơi.
> Bỏ ba lựa chọn cũ `q3_fire`, `q3_sun`, `q3_magma` (ảnh đống lửa, Mặt Trời, vòi dung nham). Ý bẫy "bên trong núi lửa có lửa cháy" (`volcano_is_fire`) vẫn còn ở ô Học Volcano và q6; designer gỡ mục ảnh sau khi grep `same_as`. SK-169 đồng bộ 11/12: hình gốc `q3_sun` chuyển sang `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat` (`q1`), `q3_fire` sang `thoi-tiet-va-thien-tai/giong-sam-va-set` (`w3.w3_fire`).
> `order_sequence` không có `feedback`; app đọc `hint`. DOK giữ 2: xếp ba bước của một quá trình (áp ý chính một, hai, ba), phân bổ DOK không đổi.

#### item q3_cool
label.en: Lava cools
label.vi: Dung nham nguội
image.brief: [hình vẽ] Giấy cắt style E, thẻ dọc khoảng 0,72:1: dòng dung nham đã sẫm lại, nguội thành đá đen xám ở sườn núi, chỉ còn vài vệt đỏ mờ ở mép; không có người, không có chữ, không mũi tên, không số. Cùng bộ mảnh với hai thẻ kia (một kiểu hình). Từ khoá tìm ảnh (EN): cooled black lava rock slope paper cut illustration
image.alt.en: Lava turning into dark rock on a slope
image.alt.vi: Dung nham sẫm lại thành đá trên sườn núi

#### item q3_out
label.en: Lava flows out
label.vi: Dung nham trào ra
image.brief: [hình vẽ] Giấy cắt style E, thẻ dọc khoảng 0,72:1: miệng núi lửa nhìn từ xa, dòng dung nham đỏ cam trào ra khỏi miệng và chảy xuống sườn; không có người, nhà, không có chữ, không mũi tên, không số. Từ khoá tìm ảnh (EN): lava flowing from volcano crater paper cut illustration
image.alt.en: Red lava flowing out of a volcano
image.alt.vi: Dung nham đỏ trào ra từ núi lửa

#### item q3_up
label.en: Magma pushes up
label.vi: Mác-ma đẩy lên
image.brief: [hình vẽ] Giấy cắt style E, thẻ dọc khoảng 0,72:1: mặt cắt núi lửa, đá nóng chảy màu cam sâu dưới đất đang dâng lên theo ống hẹp tới gần miệng núi, đỉnh núi còn yên; không có lửa củi, không có chữ, không mũi tên, không số. Tham khảo sơ đồ ô Học `explore_magma` nhưng vẽ lại thành thẻ riêng (không `same_as`). Từ khoá tìm ảnh (EN): volcano cross section magma rising pipe paper cut illustration
image.alt.en: Magma rising up a pipe under a volcano
image.alt.vi: Mác-ma dâng lên theo ống dưới núi lửa
> Ba thẻ hình vẽ giấy cắt cùng bộ, thẻ vuông dọc 0,72:1 cắt riêng, thẻ trong file không theo thứ tự đúng. Nhãn EN dài nhất mười lăm ký tự ("Magma pushes up"), VI mười lăm ("Dung nham nguội", "Dung nham trào ra"); trong ngưỡng SK-116 (EN ≤ 22, VI ≤ 21).

### q4
id: 1edf91ae-8f34-4065-a8a6-ba08e08f01af
format: multi_choice
version: 2
dok: 2
prompt.en: Which pictures show lava?
prompt.vi: Hình nào có dung nham?
image.brief: Dùng lại hình `q1`. Ảnh câu hỏi không có dung nham, để không lộ đáp án. Từ khoá tìm ảnh (EN): volcano cone quiet landscape
image.alt.en: A quiet volcano
image.alt.vi: Núi lửa đang yên lặng
instruction.en: Pick the right answer or answers.
instruction.vi: Chọn đáp án đúng, có thể hơn một.
hint.en: Is the melted rock outside or under the ground?
hint.vi: Đá nóng chảy ở bên ngoài hay ở dưới lòng đất?
explanation_correct.en: Lava can flow down a volcano or into the sea.
explanation_correct.vi: Dung nham chảy xuống sườn núi hoặc xuống biển.
explanation_wrong.en: Lava is melted rock outside, even in the sea.
explanation_wrong.vi: Ra ngoài là dung nham, kể cả khi chảy xuống biển.
> Áp dụng ý hai vào bốn hình mới. Nhãn lựa chọn chỉ nói chỗ của đá nóng chảy, không nói "magma" hay "lava", để bé phải tự xếp. Hình q4_underground không có nhãn chữ (như mọi hình của bài), để không lộ đáp án.

#### option q4_ash
correct: false
feedback.en: Lava flows on the ground, not in the sky.
feedback.vi: Dung nham chảy trên mặt đất, không bay trên trời.
label.en: a grey cloud in the sky
label.vi: đám mây xám trên trời
image.brief: [ảnh] Cột tro núi lửa màu xám bay cao lên trời từ đỉnh một núi lửa ở rất xa; không thấy dung nham đỏ; không có người, nhà, không có chữ; ưu tiên ảnh public domain của USGS, không kèm logo. Từ SK-131 ảnh chỉ còn ở lựa chọn này. Từ khoá tìm ảnh (EN): ash plume volcano distant
image.alt.en: A grey cloud above a volcano
image.alt.vi: Đám mây xám trên đỉnh núi lửa

#### option q4_slope
correct: true
label.en: on a volcano
label.vi: trên sườn núi lửa
image.brief: [ảnh] Dòng dung nham đỏ cam chảy chậm xuống sườn núi lửa, chụp gần vừa; mép dòng chảy đã nguội thành viền đen; không có người, không có cây cháy, không có chữ; ưu tiên ảnh public domain của USGS (Hawaii), không kèm logo. Câu q1, q2, từ vựng lava và bài năm dùng lại ảnh này. Từ khoá tìm ảnh (EN): lava flow volcano slope
image.alt.en: Red-hot lava on a volcano
image.alt.vi: Dung nham đỏ rực trên sườn núi lửa

#### option q4_underground
correct: false
feedback.en: Under the ground, melted rock has another name.
feedback.vi: Dưới lòng đất, đá nóng chảy có tên khác.
label.en: under the ground
label.vi: dưới lòng đất
image.brief: [hình vẽ] Cùng sơ đồ tự vẽ của ô `explore_magma`, bản chỉ có phần dưới đất: núi lửa chưa phun; sâu bên dưới, giữa lớp đá rắn, có một túi mác-ma màu cam và ống dẫn dừng sâu dưới đất; trên mặt đất không thấy đá nóng chảy, không có mũi tên. Không có chữ, vì nhãn chữ sẽ lộ đáp án. Câu q2 (thẻ q2_magma) và bài năm dùng lại hình này. Từ khoá tìm ảnh (EN): magma chamber diagram underground
image.alt.en: Melted rock deep under the ground
image.alt.vi: Đá nóng chảy sâu dưới lòng đất

#### option q4_sea
correct: true
label.en: into the sea
label.vi: chảy xuống biển
image.brief: [ảnh] Dòng dung nham đỏ cam chảy xuống biển, hơi nước trắng bốc lên chỗ gặp nước, mép đá đã nguội màu đen, chụp từ xa; không có người, thuyền, không có chữ; ưu tiên ảnh public domain của USGS (Hawaii), không kèm logo. Câu q5 dùng lại ảnh này. Từ khoá tìm ảnh (EN): lava ocean entry steam
image.alt.en: Lava flowing into the sea
image.alt.vi: Dung nham chảy xuống biển

### q5
id: 5302f303-510f-468b-a8f1-70526df0e8e3
format: single_choice
version: 1
dok: 2
prompt.en: What can lava make when it cools in the sea?
prompt.vi: Dung nham nguội trong biển có thể tạo ra gì?
> SK-044 (14/11, A2): câu cũ hai câu, mười ba từ; gộp thành một câu mười từ, mười tiếng. Ảnh dung nham chảy xuống biển giữ ngữ cảnh.
image.brief: Dùng lại hình `q4_sea`. Ảnh chưa cho thấy dung nham nguội thành gì, để không lộ đáp án. Từ khoá tìm ảnh (EN): lava ocean entry steam
image.alt.en: Lava flowing into the sea
image.alt.vi: Dung nham chảy xuống biển
hint.en: Think of Ly Son Island. How was it made?
hint.vi: Em nghĩ tới đảo Lý Sơn. Đảo ấy được tạo ra thế nào?
explanation_correct.en: New land can grow out into the sea this way.
explanation_correct.vi: Đất mới có thể lấn dần ra biển như thế.
explanation_wrong.en: Lava cools and hardens into new rock and land.
explanation_wrong.vi: Dung nham nguội, cứng lại thành đá và đất mới.
> Áp dụng ý ba vào chỗ mới (biển). Gợi ý chỉ vào ví dụ đảo Lý Sơn ở ô "Núi lửa đã tắt" và món tray_island_crater, không nói thẳng đáp án. Câu không nói Lý Sơn được tạo ra đúng theo cách này (xem [CẦN KIỂM] ở thẻ ly_son).
> SK-033 (9/11): ba lựa chọn nay có hình (trước đây chỉ có chữ). Ba hình đều là ảnh chụp; ảnh đất mới dùng lại ô explore_new_rock mà bé đã xem ở phần Học, đúng ý chính ba.

#### option q5_land
correct: true
label.en: new land
label.vi: đất mới
image.brief: Dùng lại hình `explore_new_rock`. Từ khoá tìm ảnh (EN): lava field cooled coast ferns
image.alt.en: Cooled lava made new land by the sea
image.alt.vi: Dung nham nguội thành đất mới bên bờ biển

#### option q5_water
correct: false
feedback.en: Lava is rock, so it cannot turn into water.
feedback.vi: Dung nham là đá, không biến thành nước được.
label.en: more sea water
label.vi: thêm nước biển
image.brief: [ảnh] Mặt nước biển xanh có sóng nhỏ, chụp gần, chỉ thấy nước, không thấy bờ, đá hay đất; không có người, không có chữ. Từ khoá tìm ảnh (EN): sea water small waves
image.alt.en: Sea water with small waves
image.alt.vi: Nước biển có sóng nhỏ

#### option q5_ice
correct: false
feedback.en: Ice is frozen water, and lava is rock.
feedback.vi: Nước đá là nước đông, còn dung nham là đá.
label.en: ice
label.vi: nước đá
image.brief: Dùng lại hình `q1_ice`. Từ khoá tìm ảnh (EN): ice cubes glass
image.alt.en: Ice in a glass
image.alt.vi: Nước đá trong cốc

### q6
id: 8ec55427-b042-4e49-8ace-1612399e0b4e
format: true_false
version: 1
dok: 3
misconception: volcanoes_far_away
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
image.brief: Dùng lại hình `explore_erupt`. Núi lửa đang phun ở một nơi xa, như bé hay thấy trên ti vi; ảnh không cho thấy núi lửa nào ở Việt Nam, để không lộ đáp án. Từ khoá tìm ảnh (EN): volcano erupting lava night distant
image.alt.en: A volcano erupting
image.alt.vi: Núi lửa đang phun trào
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
> Rà chữ 9/11 (tester N1): nhãn trung tính chung cho cả năm câu sáu, xem ghi chú ở câu q6 bài một.
statement.en: Our hills are quiet and green. So Vietnam has no volcanoes.
statement.vi: Đồi núi nước mình yên tĩnh, xanh mát. Vậy Việt Nam không có núi lửa.
> SK-044 (14/11, A2): lời Na gộp thành một câu (mười từ, mười hai tiếng).
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
hint.en: Think of the round hollow and red soil you found.
hint.vi: Em nghĩ tới hố tròn lõm và đất đỏ em vừa tìm thấy nhé.
> SK-131 (07/12): q2 và q4 lên `version` 2 (lựa chọn đổi: bỏ thuật ngữ "ash", K14). Mọi thuật ngữ gỡ khỏi bài không còn ở câu nào; giải thích q1, q2, q3 sai viết lại không chép câu chính (K13); q3 giải thích dùng lại so sánh kem đánh răng của ô Mác-ma.
> SK-033 (10/11): "craters" đổi thành "crater", vì kệ Chơi nay chỉ còn một miệng núi lửa. Câu VI không đổi. Cần sinh lại giọng EN của gợi ý này.
explanation_correct.en: Vietnam has old volcanoes, like on Ly Son Island.
explanation_correct.vi: Việt Nam có núi lửa đã tắt, ví dụ trên đảo Lý Sơn.
explanation_wrong.en: Ly Son and the Central Highlands have old volcanoes.
explanation_wrong.vi: Lý Sơn và Tây Nguyên đều có núi lửa đã tắt.
feedback_true.en: Old volcanoes are quiet, so they are easy to miss.
feedback_true.vi: Núi lửa đã tắt yên lặng, khó nhận ra.
> DOK 3: bắt lỗi một lập luận (chưa tự thấy thì cho là không có). Gợi ý chỉ vào bằng chứng bé vừa tìm ở phần Chơi, không nói thẳng đáp án. Giải thích khi đúng không mở đầu bằng "Yes!", vì đáp án là "No" (như câu q6 của bài một).

## Từ vựng

### volcano
id: 155b1265-d185-4471-ae55-b5399013dc4c
tier: core
term.en: volcano
term.vi: núi lửa
example.en: Vietnam has old volcanoes, too.
example.vi: Việt Nam cũng có những núi lửa đã tắt.
image.brief: Dùng lại hình `explore_vietnam`. Từ khoá tìm ảnh (EN): Ly Son Island volcano hill
image.alt.en: An old volcano hill on Ly Son Island
image.alt.vi: Đồi núi lửa đã tắt trên đảo Lý Sơn
> Câu ví dụ nhắc lại ý sửa `volcanoes_far_away` thêm một lần. Hình núi lửa đang phun đã có ở từ `erupt`.

### magma
id: 02739bd0-9ac6-4f6e-807d-d17329d8fc6e
tier: core
term.en: magma
term.vi: mác-ma
example.en: Magma is deep under the ground.
example.vi: Mác-ma nằm sâu dưới lòng đất.
image.brief: Dùng lại hình `explore_magma`. Từ khoá tìm ảnh (EN): volcano cross section magma chamber
image.alt.en: Magma under a volcano and lava outside
image.alt.vi: Mác-ma dưới núi lửa và dung nham bên ngoài

### lava
id: 565236a7-68ed-41b2-a3db-183b940b0df8
tier: core
term.en: lava
term.vi: dung nham
example.en: Red-hot lava flows down the volcano.
example.vi: Dung nham đỏ rực chảy xuống sườn núi lửa.
image.brief: Dùng lại hình `q4_slope`. Từ khoá tìm ảnh (EN): lava flow volcano slope
image.alt.en: Red-hot lava on a volcano
image.alt.vi: Dung nham đỏ rực trên sườn núi lửa

### cool
id: 835c9062-3e57-418d-bb3d-552c4f929de4
tier: extra
term.en: cool
term.vi: nguội đi
example.en: Hot soup cools down in the bowl.
example.vi: Bát canh nóng nguội dần trong bát.
image.brief: Dùng lại hình `explore_new_rock`. Từ khoá tìm ảnh (EN): lava field cooled coast ferns
image.alt.en: Cooled lava made new land by the sea
image.alt.vi: Dung nham nguội thành đất mới bên bờ biển
> SK-131 (07/12): từ mới thay các từ gỡ; là động từ đời thường cho ý ba, không phải thuật ngữ. Ảnh dùng lại, không ảnh mới.

### island
id: 46b0e39a-586a-4c5c-8634-262b39619c54
tier: extra
term.en: island
term.vi: hòn đảo
example.en: Ly Son is an island with old volcanoes.
example.vi: Lý Sơn là một hòn đảo có núi lửa đã tắt.
image.brief: Dùng lại hình `tray_island_crater`. Từ khoá tìm ảnh (EN): Ly Son Island crater aerial
image.alt.en: An old crater on an island
image.alt.vi: Miệng núi lửa cũ trên đảo
> SK-131 (07/12): từ đời thường, ôn từ bài một (island), nối ô "Núi lửa đã tắt" và câu q5. Ảnh dùng lại.

> SK-131 (07/12): bỏ bốn mục từ vựng để K14 từ bảy xuống ba (core còn volcano, magma, lava; hai extra đời thường là cool, island). Id đã bỏ: `erupt` (`bb73d7a1-10c4-48f5-ab1c-2ec6b5ee5619`; "phun trào" chỉ còn là động từ trong chữ, không in đậm); `crater` (`e2655023-570c-4d26-88c9-c6c8317f8c4d`; "miệng núi lửa" thành "hố tròn lõm"); `ash` (`d6c349e7-4eca-4e43-8680-36c726f00431`); `extinct` (`c0bb6ee1-eb92-4fbc-8182-022879027b09`; ô vẫn nói "núi lửa đã ngừng phun từ rất lâu"). Ảnh `explore_erupt`, `q4_ash`, `tray_island_crater` còn dùng ở ô Học, q4, kệ Chơi, q6; không ảnh nào bị gỡ hẳn.

## Thưởng

### ly_son
id: bd94242b-652e-4114-b476-5b240f8e1141
set: earth
rarity: common
name.en: Ly Son Island
name.vi: Đảo Lý Sơn
tag.en: Old volcanoes
tag.vi: Núi lửa đã tắt
fact.en: Ly Son Island was made by volcanoes long ago. You can still see round hollows there.
fact.vi: Đảo Lý Sơn do núi lửa tạo ra từ rất lâu rồi. Ngày nay trên đảo vẫn còn những hố tròn lõm.
> [CẦN KIỂM] Đảo Lý Sơn hình thành từ hoạt động của núi lửa, và trên đảo còn thấy các miệng núi lửa cũ (biên tập nhớ tên núi Thới Lới, Giếng Tiền). Không đưa số miệng núi lửa hay số năm. Nghe thử giọng EN đọc "Ly Son Island".
image.brief: [ảnh] Từ đỉnh núi Thới Lới nhìn xuống bờ đảo Lý Sơn: ruộng tỏi chia ô nhỏ, bãi cát, vách đá, biển xanh; chỉ thấy đảo và biển, không thấy đất liền, không phải bản đồ; một người rất nhỏ ở mép ảnh; không có biển chữ. Ảnh không thấy rõ miệng núi lửa (miệng núi lửa có ở ảnh món `tray_island_crater`). Từ khoá tìm ảnh (EN): Ly Son Island garlic fields coast
image.alt.en: Ly Son Island by the sea
image.alt.vi: Đảo Lý Sơn bên biển xanh
> SK-033 (Duy duyệt ảnh 10/11): khác brief cũ, ảnh không thấy rõ miệng núi lửa; alt đổi theo. Chữ của thẻ ("You can still see old craters there") nói về đảo, không nói ảnh có miệng núi lửa, nên giữ.

## Ghi chú cho hoạ sĩ

> SK-131 (07/12): viết lại theo K1–K16, nháp AI, chưa người duyệt. Không ảnh mới. Alt của lựa chọn `q4_ash` đổi thành "A grey cloud above a volcano" (hình cột tro giữ). Thẻ `q2_ash` bỏ, thêm thẻ `q2_water` dùng lại ảnh `q5_water`. Ảnh `q4_ash` chỉ còn một chỗ dùng. Ảnh `explore_erupt` còn ở ô Học và q6. Từ vựng `cool` dùng lại `explore_new_rock`, `island` dùng lại `tray_island_crater`. Bảng "Số chỗ dùng mỗi ảnh" bên dưới là bản cũ: `explore_erupt` còn 2 chỗ, `tray_island_crater` còn 2 chỗ (thẻ, từ island), `explore_new_rock` thêm 1 (từ cool).

- **SK-033 (9/11): hình là ảnh chụp thật hoặc sơ đồ khoa học**, không còn vẽ giấy cắt; không lấy hình AI từ nguồn ngoài, không dùng tranh hoạt hình.
  - **Duy chốt 10/11:** đồ vật không có ảnh miễn phí hợp lệ thì designer vẽ minh hoạ gần thực tế (hình tự vẽ, credit "Science Kids"); cảnh khó thì ghép từ ảnh có sẵn; hình không có chữ, kể cả nhãn chữ song ngữ. Ở bài này: ba bản sơ đồ mặt cắt núi lửa (`explore_magma`, câu q2, `q4_underground`) là hình tự vẽ.
  - Cú pháp `brief` theo `content/TEMPLATE.md` (mục A, đoạn "Hình"). Loại hình dùng trong bài: `[ảnh]`, `[hình vẽ]` (hình tự vẽ). Ảnh có phương án thay ghi thêm "Từ khoá thay thế: …" trong brief, trước dòng từ khoá chính.
  - Giấy phép và cách kiểm từng ảnh theo SK-033, mục "Giấy phép": chỉ CC0, public domain hoặc PDM có nhãn rõ, CC BY. Nhiều ảnh núi lửa nên lấy của USGS (public domain), bỏ logo cơ quan.
  - Việc của designer trên ảnh: đặt ảnh lên mảnh giấy (không viền), cắt khung. Designer không vẽ thêm vật mới lên ảnh chụp; hình tự vẽ là file riêng, tả ở brief `[hình vẽ]`.
  - "Dùng lại hình `<key>`" là dùng đúng file ảnh đã chọn cho khoá đó. "Cùng sơ đồ tự vẽ của `<key>`" là bản designer vẽ từ sơ đồ ở khoá đó, thành một file riêng.
- **Phong cảnh Việt Nam:** đảo Lý Sơn (đồi núi lửa Thới Lới, bờ đá đen, ruộng tỏi, thuyền đánh cá); núi lửa đã tắt Chư Đăng Ya ở Tây Nguyên (hoa dã quỳ vàng, vườn cà phê, đất đỏ) chưa có ảnh hợp giấy phép. Hai ô có địa danh Việt Nam (`explore_vietnam`, `tray_island_crater`) và thẻ `ly_son` không được thay bằng ảnh ở nước khác, vì chữ của bài nói những thứ này ở Việt Nam.
- **Núi lửa đang phun nói nhẹ nhàng, không gây sợ:**
  - luôn chụp từ xa, cảnh hùng vĩ;
  - không có người, con vật, nhà cửa, xe cộ ở gần;
  - không có rừng cháy hay cảnh tàn phá;
  - không có ngọn lửa trong ảnh núi lửa (dung nham là đá nóng chảy, không phải lửa, xem câu q3). Ảnh đống lửa không còn ở bài này (SK-169 bỏ lựa chọn `q3_fire`).

  Hình có núi lửa đang phun hoặc dung nham: `explore_erupt`, `q3_out` (hình vẽ giấy cắt, SK-169), `q4_ash`, `q4_slope`, `q4_sea`.
- **Sơ đồ mặt cắt núi lửa** (designer tự vẽ 10/11, vì không có sơ đồ public domain hợp đường ảnh) có ba bản, cả ba **không có chữ**:
  - `explore_magma`: mác-ma là một túi đá nóng chảy nằm riêng trong lớp đá rắn, không lan thành "biển dung nham" dưới cả mặt đất (misconception `inside_is_lava` của bài ba); có mũi tên cong chỉ lên;
  - câu q2: cùng sơ đồ, **không mũi tên**;
  - `q4_underground`: chỉ có túi mác-ma dưới đất, không có dung nham bên ngoài, không mũi tên.
- **Bản đồ** (Duy chốt 9/11, SK-031): bài này không có hình bản đồ. Nếu ảnh nào thấy vùng Đông Nam Á như một bản đồ thì phải theo bản đồ chuẩn của Nhà nước, đủ quần đảo Hoàng Sa, Trường Sa, và gửi người duyệt pháp lý trước khi phát hành; cách an toàn là chọn ảnh khác.
  - đảo Lý Sơn (`tray_island_crater`, thẻ `ly_son`) là ảnh chụp từ trên cao, chỉ có đảo và biển, không thấy đất liền;
  - không có quả địa cầu hay ảnh Trái Đất từ vũ trụ trong bài này.
- **Bảy hình ở kệ Chơi** cùng khung, cùng kiểu chụp gần vừa; mỗi hình một vật. Món miệng núi lửa trên đồi (`tray_hill_crater`) đã bỏ (SK-033, 10/11): không có ảnh miệng núi lửa Việt Nam nào khác hợp giấy phép.
  - Hòn đá sẫm màu và ghềnh đá ven biển phải thấy rõ mặt đá đen; hòn đá có lỗ nhỏ.
  - Đất đỏ: trong khung không có cây trồng, để không lẫn với cây dừa (nhóm "Không do núi lửa").
  - Miệng núi lửa trên đảo phải thấy rõ chỗ lõm hình cái bát; không khói.
  - Vỏ ốc, cây dừa, thuyền gỗ là đồ ở bờ biển, cùng bối cảnh với ghềnh đá ven biển. Đây là chủ ý (SK-079: nay là ba thẻ giỏ "Không do núi lửa", không còn là bẫy); chọn ảnh ba món này cùng kiểu với ghềnh đá.
- **Màn giỏ (SK-079):** hai giỏ, bảy thẻ (kệ ba hàng, spec designer: bảy tới tám thẻ). Ảnh giỏ: "Do núi lửa" sơ đồ mặt cắt núi lửa `explore_magma` (hình tự vẽ); "Không do núi lửa" ảnh làng quê nhìn từ trên cao (`w2` bài ba, cùng ảnh câu w1). Không trùng ảnh thẻ, không ảnh mới. Không bỏ thẻ nào.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ; SK-079, dự kiến theo brief, chốt sau khi chạy `images check`; ba bản sơ đồ núi lửa là ba file riêng):

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `explore_magma` sơ đồ mặt cắt núi lửa | ô Học, từ `magma`, giỏ | 3 |
  | `explore_erupt` núi lửa đang phun | ô Học, câu q6, từ `erupt` | 3 |
  | `q4_slope` dòng dung nham | q4_slope, q1_melted_rock, q2_lava, từ `lava` | 4 (quá ba từ trước, không do giỏ; chuyển SK-077) |
  | `tray_island_crater` miệng núi lửa | thẻ, từ `crater`, từ `extinct` | 3 |
  | `ben-trong-trai-dat/w2` làng quê | câu w1, giỏ | 2 |
  | `tray_dark_rock`, `tray_red_soil`, `tray_shore_rocks`, `tray_shell`, `tray_coconut`, `tray_boat` | thẻ | 1 mỗi ảnh |
- **Không lộ đáp án:** ảnh câu hỏi q1, q3, q4 là núi lửa đang yên lặng (không có dung nham); hình câu q2 là sơ đồ tự vẽ không có chữ; ảnh câu q6 là núi lửa ở nơi xa; ảnh câu w3 là bãi cát nhìn từ trong đảo, không thấy nước bao quanh.
- **Số hình (SK-033):** bốn mươi bảy ô hình trong bài (bỏ món `tray_hill_crater`, 10/11), từ hai mươi ba ảnh hoặc sơ đồ gốc riêng của bài, cộng năm hình dùng lại của bài ba (ảnh làng ở w1, ba bản sơ đồ mặt cắt Trái Đất ở w1, hình ghép `explore_mantle` ở w2).
  - Học: núi lửa đang phun; sơ đồ mặt cắt núi lửa (hình tự vẽ, ba bản); bãi đá dung nham nguội ra biển; đồi núi lửa đã tắt trên đảo Lý Sơn.
  - Chơi: đá ba-dan có lỗ; vỏ ốc; miệng núi lửa trên đảo (có thể chung ảnh với thẻ `ly_son`); cây dừa; đất đỏ; ghềnh đá đen; thuyền gỗ.
  - Khởi động và Quiz: bãi cát trên đảo (w3); núi lửa yên lặng (q1, q3, q4); nước đá; mưa; cột tro; dòng dung nham trên sườn; dung nham chảy xuống biển; đống lửa; Mặt Trời; vòi dung nham; mặt nước biển.
  - Thẻ: đảo Lý Sơn từ trên cao.
- **Dùng lại:**
  - trong bài: `explore_magma` ở từ `magma` và giỏ "Do núi lửa" (SK-079); `q4_slope` dùng ở q1, q2 và từ `lava`; `q4_ash` ở q2 và từ `ash`; `q4_underground` ở q2; `q4_sea` ở q5; `q1_ice` ở q5; `explore_new_rock` ở q5; `explore_erupt` ở q6 và từ `erupt`; ảnh núi lửa yên lặng của q1 ở q3, q4; `tray_island_crater` ở từ `crater` và `extinct`; bảy từ vựng dùng hình ô Học, kệ Chơi và câu q4;
  - từ bài ba: câu w1 (và giỏ "Không do núi lửa", SK-079) dùng ảnh làng của câu w2; câu w1 dùng ba bản sơ đồ `q1_crust`, `q1_mantle`, `q1_core`; câu w2 dùng hình ô `explore_mantle`;
  - bài năm dùng lại: núi lửa yên lặng (q1, ở câu w1), `q4_slope` (w1_lava), `q4_underground` (w1_magma). Từ 10/11 tối bài năm không dùng lại `explore_erupt` và `q1_rain` nữa (lựa chọn q1_lava, thẻ q4_erupts, q4_lava, q1_rain của bài năm là hình tự vẽ).
- **Màu:**
  - Ở Học: phun trào `do_son`, mác-ma và dung nham `vang_hoe`, đá mới `nau_dat`, Việt Nam `gi_dong`.
  - Ở Chơi (giỏ, SK-079): Do núi lửa `nau_dat`, Không do núi lửa `cham`.
- **Địa danh để tìm ảnh** (ảnh không có chữ tên địa danh):
  - núi lửa Chư Đăng Ya mùa hoa dã quỳ;
  - miệng núi lửa Thới Lới, Cổng Tò Vò và bờ đá ở đảo Lý Sơn;
  - Gành Đá Đĩa (Phú Yên), nếu không có ảnh bờ đá Lý Sơn hợp giấy phép;
  - hang động núi lửa ở Công viên địa chất Đắk Nông.

  [CẦN KIỂM] tên công viên địa chất sau khi sáp nhập tỉnh.
- **Ảnh đã duyệt khác brief** (SK-033, Duy duyệt 10/11; brief và alt trong bài đã sửa theo ảnh, chữ bé đọc và nghe không đổi):
  - `explore_erupt`: núi lửa Arenal có dòng dung nham, không có cột tro; alt giữ;
  - lựa chọn `q1_rain`: mưa to trên căn nhà gỗ giữa vườn (Estonia), không có lá chuối hay mái ngói; alt "Heavy rain falling". Từ 10/11 tối bài năm không dùng lại ảnh này nữa: bài năm có hình tự vẽ mưa to riêng (`q1_rain` bài năm), bài năm *Khủng long* dùng lại hình tự vẽ đó;
  - thẻ `ly_son`: bờ đảo nhìn từ đỉnh Thới Lới, không thấy rõ miệng núi lửa; alt "Ly Son Island by the sea".
  - Không đổi brief (ảnh theo phương án thay brief cho phép): `tray_coconut` chụp ở đảo Koh Mak, Thái Lan (không có ảnh cây dừa ở bãi biển Việt Nam hợp giấy phép); `tray_shore_rocks` ở Gành Đá Đĩa; `tray_island_crater` chụp từ vành miệng Thới Lới.
  - `tray_dark_rock`: đá ba-dan có lỗ ở Idaho (Mỹ); brief không đòi ảnh Việt Nam nên không đổi.
- **Đổi 10/11** (SK-033, sau khi designer làm hình; brief và alt đã sửa theo):
  - ô `explore_vietnam` và từ `volcano`: đồi núi lửa đã tắt trên đảo Lý Sơn thay cho Chư Đăng Ya; alt "An old volcano hill on Ly Son Island" · "Đồi núi lửa đã tắt trên đảo Lý Sơn";
  - bỏ món `tray_hill_crater`; từ `crater` dùng lại `tray_island_crater`; gợi ý câu q6 EN đổi "craters" thành "crater" (cần sinh lại giọng EN);
  - ba bản sơ đồ mặt cắt núi lửa là hình tự vẽ, không có nhãn chữ.
- **Đổi 10/11 tối** (designer làm nốt hình):
  - món `tray_red_soil`: ruộng đất đỏ ba-dan vừa cày ở São Paulo (Brasil), không phải Tây Nguyên; brief sửa theo, alt giữ;
  - lời nhắn `messages.balanced` sửa (chữ bé nghe, cần sinh lại hai clip): câu cũ nói núi lửa ở Việt Nam tạo ra chính những thứ trong khay, sai với ảnh đất đỏ và đá sẫm màu chụp ở nước ngoài;
  - tìm được ảnh đất đỏ ba-dan ở Tây Nguyên hợp giấy phép (hoặc Duy cho tự chụp) thì thay ảnh `tray_red_soil`; lời nhắn mới vẫn đúng, không phải sửa lại.
- Ý chính chưa có trường hình trong schema v1. Gợi ý nếu sau này có màn tóm tắt:
  1. núi lửa phun nhìn từ xa;
  2. hình bổ đôi núi lửa (mác-ma dưới đất, dung nham bên ngoài);
  3. dung nham nguội thành mũi đất mới.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (`explore`, bốn nhóm), `word_list` (`new_words`, bốn từ core).
  - Chơi: `sort_into_groups` (`tray`, SK-079): **hai** giỏ cùng lúc (`tray_volcano` bốn thẻ, `tray_not_volcano` ba thẻ), **bảy thẻ**, không món bẫy; giỏ và thẻ có nhãn chữ EN/VI; mọi thẻ có `feedback`. Khoá giỏ `tray_volcano` mới (ba nhóm cũ gộp lại).
  - Khởi động: `single_choice` (w1), `true_false` (w2 đáp án Sai, có hình; w3 đáp án Đúng).
  - Quiz: `single_choice` ×2 (q1, q5), `fill_blank_bank` hai ô trống (q2), `order_sequence` ba thẻ (q3, SK-169, `version` 2), `multi_choice` (q4), `true_false` (q6, `speaker: na`). Dãy SC · FBB · OS · MC · SC · TF.
  - DOK q1 đến q6: 1, 1, 2, 2, 2, 3 (Discoverer 2·3·1). Câu có `misconception`: q6, key `volcanoes_far_away`.
- **Tham chiếu:**
  - `topic: be-mat-trai-dat` → `topic_id`.
  - w1, w2: `recall_from.lesson: be-mat-trai-dat/ben-trong-trai-dat` → `lesson_id` của bài ba (đã có id, slug khớp).
  - w3: `recall_from.lesson: be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` → `lesson_id` của bài một (đã có id).
  - `misconception: volcanoes_far_away` → `misconception_id`. `group:` trỏ giỏ của `tray`; `term_keys` trỏ Từ vựng; `answers: q2_magma, q2_lava` trỏ `#### bank`. Mọi key duy nhất trong bài.
- **Vị trí đáp án đúng:** hết hiệu lực 15/11 (SK-047, app xáo lựa chọn, kho thẻ từ và kệ Chơi).
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, SK-079):** mở màn → tự đọc `start`; Ghềnh đá đen ven biển vào giỏ "Không do núi lửa" → thẻ trượt về kệ, hiện `feedback` "What hot, runny thing cooled into these rocks?"; sai lần hai → giỏ "Do núi lửa" sáng; Cây dừa vào "Không do núi lửa" → thẻ vào giỏ, đọc tên giỏ; xếp hết bảy thẻ → `done`, mũi tên sang Quiz. Kệ bảy thẻ: ba hàng.
- **Chữ giao diện màn Chơi:** ios-dev đã đổi sang chữ chung và kệ trung tính, xáo thứ tự mỗi lượt học (9/11, SK-031 Quyết định đã ghi). Lời nhắn trong bài vẫn tránh gọi tên vật chứa.
- **Bộ thẻ `set: earth`:** app đã có khoá `collectible.set.earth` "Earth cards · Thẻ Trái Đất" (ios-dev 9/11). Không cần tạm xoá khối `### ly_son`.
- **Đã làm (SK-169, 12/12):** câu q3 nay là `order_sequence`: "Magma pushes up" · "Lava flows out" · "Lava cools". `version` 2.
- **Số từ EN trên một màn** (đếm như bài một: trạng thái nhiều chữ nhất):
  - Học khoảng ba mươi ba từ: mục tiêu 7, hướng dẫn 3, bốn nhãn 8, câu dài nhất 9 (ô "Núi lửa đã tắt"), ô Từ mới 6.
    - Vượt ba mươi vì có ô thứ tư.
    - Nếu PM muốn đúng ba mươi, cách nhẹ nhất là bỏ `title` của `word_list`.
    - Cách thứ hai là gộp ô "Núi lửa đã tắt" vào ô "Đá mới". Cách này yếu hơn cho việc sửa `volcanoes_far_away`.
  - Khởi động: mọi màn từ hai mươi đến hai mươi lăm từ.
  - Quiz: mọi màn từ hai mươi bốn đến ba mươi mốt từ. q4 nhiều nhất, khoảng ba mươi mốt từ: câu hỏi 4, hướng dẫn 5, bốn nhãn 13, gợi ý 9.
  - Chơi (giỏ, SK-079) khoảng ba mươi lăm từ: bảy tên thẻ 14, hai tên giỏ 5, lời dài nhất 12 (`done`, hai câu), lệnh 7.
- **Từ EN có thể ngoài Starters/Movers** (theo trí nhớ của biên tập, cần đối chiếu danh sách Cambridge):
  - từ của bài ba: crust, mantle, layer;
  - từ của bài này: melted, underground, flows, pushes, cools, erupting, soil, seashell, coconut, wooden, tiny, bits, crater, ash, extinct, Central Highlands, Ly Son Island;
  - chữ hướng dẫn: challenge, spot, mistake.

  Phần lớn có hình đi kèm hoặc là từ mới của bài.
- **Chính tả Anh** như bài một: "Grey" (alt của `q4_ash`).
- **Không dùng dấu "—"** và không có ký hiệu trong chuỗi tiếng Việt. Dấu gạch nối trong "mác-ma", "ba-dan" là một phần của từ; nghe thử giọng VI.
- **Asset:** không có audio và `asset` trong markdown; máy điền khi chạy `tts` và `assets`. Na là asset chung của app.
- **Hình (SK-033, 9/11):** mọi câu Khởi động và Quiz, mọi lựa chọn, mọi thẻ từ, mọi món Chơi đều có `image` (bốn mươi bảy ô hình sau khi bỏ `tray_hill_crater`). Ghi chú cho hoạ sĩ có danh sách ảnh gốc.
  - Brief "Dùng lại hình `<key>`." (khác bài: "… ở bài `<slug chủ đề>/<slug bài>`.") theo `content/TEMPLATE.md`: dùng đúng ảnh đã chọn cho khoá đó. Bài này dùng lại năm hình của bài ba.
  - Sơ đồ mặt cắt núi lửa có ba bản (`explore_magma`, câu q2, `q4_underground`; brief `[hình vẽ]`, "Cùng sơ đồ tự vẽ của `explore_magma`"). SK-033 10/11: ba bản là hình tự vẽ, mục `own` trong file chọn ảnh, credit "Science Kids", `changes: ["drawn"]`; không còn là bản chỉnh từ sơ đồ USGS.
  - Alt đổi theo ảnh mới, chữ bé đọc và nghe không đổi: câu w3 ("A small island in the sea" thành "A beach on a small island"), vì ảnh hòn đảo nhìn từ xa lộ đáp án Đúng.
  - Thẻ có hình dài chữ nhất: ba thẻ của q3 (đến ba từ, "Magma pushes up"). Nhờ ios-dev xem nhãn có bị cắt trong thẻ dọc không.
