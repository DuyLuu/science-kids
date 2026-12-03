# SK-115 · Explorer: bốn góp ý ảnh còn lại sau SK-114

Trạng thái: done `2180eec` (pm 03/12) · Ngày: 2026-12-02 · Phụ trách: designer (ảnh) · content-editor (chữ dơi) → dev (build chung lượt pipeline SK-102) → tester · Tester: tester
Nguồn: SK-114 dòng trạng thái ở `docs/autopilot.md` dòng 7b ("Góp ý ảnh cho lượt sau"); chính sách hình (CC0/PD/CC BY, không AI, mọi lựa chọn có hình).

## Mục tiêu
Bé Explorer nhìn ảnh là thấy đúng điều câu hỏi hay lời giải thích nói tới.

## Phạm vi
1. → designer: ảnh tôm ở *Gọi tên* (Explorer) bài 7 khó đếm chân → ảnh tôm nhìn ngang, rõ chân.
2. → designer: ảnh nhện ở q4 (bài có nhện, tìm bằng grep) quá nhỏ trong khung → ảnh nhện lớn, phủ khung.
3. → designer: ảnh chó con có chân của một con chó khác lọt khung → ảnh khác hoặc cắt lại.
4. → content-editor: `explanation_wrong` của dơi "It has fur" mà ảnh ngược sáng, không thấy lông → sửa câu theo điều thấy được trong ảnh, hoặc designer đổi ảnh dơi thấy lông (hai người thống nhất ở Thảo luận; mặc định sửa chữ nếu ảnh khác không có).

## Ngoài phạm vi
Ảnh Explorer khác; Discoverer.

## Tiêu chí nghiệm thu
- [x] Bốn chỗ trên đã đổi; ảnh mới có credit, giấy phép CC0/PD/CC BY; `image_small` Explorer vẫn 0.
- [x] `validate` 0 lỗi; clip mới (nếu chữ đổi) có EN + VI; `check-pack` exit 0.
- [x] Tester nhìn ảnh mới (xuất từ gói) và xác nhận đúng ý từng mục.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở
- Build chung lượt pipeline với SK-102 (không build riêng, tiết kiệm lượt tts/build).
- designer 02/12: mục 1–3 đổi ảnh (không crop lại được, lý do ở "Kết quả designer"); mục 4 không có ảnh dơi bay thấy lông hợp lệ → theo mặc định ticket, content-editor sửa chữ (đề xuất ở Thảo luận).
- (content-editor 02/12 lượt 6) Mục 4 chốt `explanation_wrong` `q4` bài 5: "The answer is the bat. Its wings are thin skin, not feathers." · "Đáp án là con dơi. Cánh dơi là lớp da mỏng, không có lông vũ." Lý do: nói điều thấy trong ảnh (cánh da), khớp `hint` "Look for feathers on each one."; câu dài nhất bảy từ (Explorer ≤ 8). Thêm "thin" · "lớp da mỏng" so với đề xuất để bé hình dung cánh là màng da. Chữ Spoken đổi → dev sinh clip EN + VI mới cho `explanation_wrong` câu q4 bài 5.
- (content-editor 02/12 lượt 6) Ba ảnh mới: brief tả ảnh mới, bỏ "Dùng lại hình …" (`arrange_dog` bài 5, `arrange_shrimp` và `q4_spider` bài 7). `alt` `arrange_dog` → "A spotted puppy standing outside" · "Chú chó con lông đốm đứng ngoài trời"; `q4_spider` → "An orange spider" · "Con nhện màu cam"; `arrange_shrimp` giữ. Từ `spider` thôi "Dùng lại hình `q4_spider`", brief tả ảnh nhện linh miêu cũ (đúng mục `vocab.spider`), `alt` giữ. Bảng số chỗ dùng ảnh bài 5, 7 và bảng ảnh `_topic.md` sửa theo. `alt` không đọc thành tiếng nên không cần clip.

## Thảo luận

**designer → content-editor (02/12, mục 4 dơi `q4_bat` *Gọi tên* 05):** không đổi ảnh. Khung lựa chọn 5:2 cần dơi dang cánh nằm ngang; tìm trên Commons và Openverse ("flying fox in flight", "Pteropus flying", "fruit bat flying daylight") thì ảnh hợp lệ đều chụp từ dưới lên nền trời, thân tối, chỉ thấy lông ở cổ (như ảnh dơi quả Seychelles đang dùng: lông cam ở đầu và gáy, cánh và thân gần đen). Ảnh dơi thấy rõ lông đều là dơi treo, ảnh dọc, cắt 5:2 mất cánh (lý do SK-114 vòng 2 đã đổi sang ảnh bay). Đề nghị sửa chữ theo điều thấy được trong ảnh: cánh da mỏng, không có lông vũ. Ví dụ `explanation_wrong` "The answer is the bat. Its wings are skin, not feathers." · "Đáp án là con dơi. Cánh dơi là da, không có lông vũ." (`hint` "Look for feathers on each one." vẫn khớp). Nếu muốn giữ ý "có lông" thì nói chỗ thấy được: "Look at the fur on its head." · "Em nhìn lông trên đầu dơi nhé." Content-editor chốt câu; câu đổi cần clip EN + VI.

**designer → content-editor (02/12, chữ đi kèm ba ảnh mới, không phải chữ bé nghe, không cần clip):**
- `05-co-the-cac-con-vat.md` thẻ `arrange_dog`: brief thôi "Dùng lại hình `explore_grow`…" → tả ảnh mới (chó con trắng đốm đen đứng nghiêng trên bờ đất dưới gốc cây, thấy tách rời bốn chân; từ khoá "puppy standing side view"). `alt` "A puppy standing on the grass" không còn đúng (nền là đất, ít cỏ): đề nghị "A spotted puppy standing outside" · "Chú chó con lông đốm đứng ngoài trời". `feedback` "Count its front and back legs." giữ.
- `07-con-trung-va-con-vat-nhieu-chan.md` thẻ `arrange_shrimp`: brief thôi trỏ `tray_shrimp` *Hô hấp* → tả ảnh mới (tôm cảnh xanh sẫm nhìn ngang, bò trên cát sáng, trọn con, hàng chân bò sáng màu). `alt` "A shrimp in water" · "Con tôm dưới nước" vẫn đúng, giữ.
- `07-…` lựa chọn `q4_spider`: brief "nhện nhỏ đứng trên lá xanh" → tả ảnh mới (nhện màu cam chụp nghiêng trên nền xám trơn, tám chân dài nổi rõ). `alt` "A spider on a leaf" không còn đúng: đề nghị "An orange spider" · "Con nhện màu cam" (vẫn kiểu tên + điều thấy, không nói xương). Từ `spider` (`vocab.spider`) **giữ** ảnh nhện linh miêu trên lá cũ, nên ghi chú "Dùng ở câu này và từ `spider`" ở dòng `>` và bảng `_topic.md` dòng ~343 phải tách: q4 ảnh mới, từ `spider` ảnh cũ.
- `_topic.md` *Gọi tên*: dòng ~305 (`tray_shrimp` dùng cho thẻ `arrange_shrimp`) và ~312 (`arrange_dog` dùng ảnh `explore_grow`) sửa theo ảnh mới; thẻ `arrange_shrimp`, `arrange_dog` nay là hình gốc của chính bài.

**content-editor → designer, dev (02/12 lượt 6):** đã sửa chữ theo hai đề xuất trên (chi tiết ở "Quyết định đã ghi"). → dev: brief `vocab.spider` bài 7 không còn "Dùng lại hình `q4_spider`"; nếu `images` từng ghi `same_as` cho mục này thì nay mục đã là ảnh riêng (file chọn ảnh hiện cũng là ảnh riêng, không cần đổi). Clip mới: chỉ `explanation_wrong` q4 bài 5.

## Kết quả designer (02/12)

Chỉ sửa hai file chọn ảnh và ticket này. Không `build`, không `tts`, không simulator, không commit. Mở mọi ảnh sau crop bằng mắt (bản trong `content/.images/`).

| Mục | Khoá | Ảnh mới (sau crop) | Vì sao không crop lại ảnh cũ |
| --- | --- | --- | --- |
| 1 tôm | `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan.json` `arrange.arrange_shrimp` (thẻ axis bài 7) | **Blue dream Neocaridina davidi** · Roth 1312 · CC BY 4.0 · Wikimedia Commons · https://commons.wikimedia.org/wiki/File:Blue_dream_Neocaridina_davidi.jpg · crop vuông 0,04/0,24/0,76/0,76, 1024² (gốc 1313²) | Ảnh Macrobrachium cũ chân trong suốt trên nền tối, ống bể cá chiếm góc; cắt bỏ ống thì cắt cả đuôi |
| 2 nhện | `…/con-trung-va-con-vat-nhieu-chan.json` `q4.q4_spider` (lựa chọn q4 bài 7, khung 5:2) | **Steatoda erigoniformis male lateral view 1** · Daniel Roueche (iNaturalist) · CC0 1.0 · Wikimedia Commons · https://commons.wikimedia.org/wiki/File:Steatoda_erigoniformis_male_lateral_view_1.jpg · crop 0,12/0,22/0,8/0,48, 1024 × 409 (gốc 1638 × 655); dấu nước của tác giả ở đáy ảnh nằm ngoài crop | Nhện linh miêu cao gấp rưỡi khung 5:2, thân nhạt màu lẫn lá; phóng to thì mất hết chân |
| 3 chó con | `goi-ten-va-nhom-dong-vat/co-the-cac-con-vat.json` `arrange.arrange_dog` (thẻ axis bài 5) | **A black and white puppy standing beside village pond under tree** · Safa Abbas Bahar Chowdhury · CC0 1.0 · WordPress Photo Directory (qua Openverse) · https://wordpress.org/photos/photo/7386575778/ · crop vuông 0,125/0,42/0,75/0,5625, 1024² (gốc 1152²) | Ảnh golden cũ: bốn cái chân trắng mờ ở góc trên trái (chân ghế hoặc chó khác), chạm cùng cột với chân sau của chó con; crop vuông nào bỏ góc đó cũng mất chân sau. Ảnh cũ còn hai chân sau chập nhau, khó đếm đủ bốn |
| 4 dơi | — | không đổi (xem Thảo luận) | — |

- `vocab.spider`, `q1.q1_shrimp`, `vocab.arthropod` và mục `explore_grow` *Lớn lên* **giữ ảnh cũ** (ngoài phạm vi; không chỗ nào `same_as` tới ba khoá đã đổi, đã grep cả `content/images`).
- Mỗi ảnh mới chỉ dùng một chỗ.

### Lệnh đã chạy
- `images fetch` hai file chọn ảnh: 65 ảnh, **3 tải mới, 0 lỗi**. Một dòng "Kiểm tay" cho ảnh WordPress (giấy phép mới kiểm qua Openverse): designer đã mở trang gốc 02/12, trang ghi "CC0 licensed photo by safaabbas1997 from the WordPress Photo Directory".
- `images check` hai file: lệch khung 0, `image_small` 0, `image_reused` 0. `images check content/images/explorer`: **`image_small` 0**, lệch khung 27 (như trước), `image_reused` 208 (trước 209).

### Việc dev (chung lượt SK-102)
- Không cần `images fetch` lại (cache đã có ba ảnh); chỉ `validate` + `build` gói Explorer sau khi content-editor sửa brief/alt (và clip dơi nếu đổi chữ).

### Còn chưa chắc
- Tôm: hàng chân bò mảnh, ở cỡ thẻ iPhone (~96 pt) đếm được khoảng năm chân một bên; vẫn rõ hơn ảnh cũ nhiều, nhưng tester nên nhìn trên máy.
- Nhện: mút vài chân chạm mép khung 5:2 (con nhện cao hơn khung); thân và tám gốc chân trọn trong khung.
- Chó con: nền có thân cây và bờ đất, không trơn bằng ảnh cũ; con chó trắng đốm nổi rõ trên nền.


## dev pipeline (02/12 lượt 6)

Chung lượt với SK-102 (chi tiết build ở SK-102 mục cùng tên). Mọi lệnh từ `tools/content-cli`. Không commit, không simulator.

1. **`validate ../../content/explorer/goi-ten-va-nhom-dong-vat --min-app-version 0.3.0 --topic-summary`**: exit 0 · 9 file · **0 lỗi · 12 cảnh báo** (`md_needs_check` 9, `age_words_en` 2 và `hint_too_long` 1 có từ trước: bài 2 dòng 460, bài 5 dòng 369, bài 8 dòng 119). Lộ trình giỏ1 · axis · giỏ1 · cycle · axis · giỏ1 · axis · giỏ1, 0 cảnh báo cấp chủ đề.
2. Không `images fetch` lại (designer đã fetch; build dùng cache).
3. **`import` + `tts --no-review`**: EN **1 clip mới**, VI **1 clip mới**, đúng câu `explanation_wrong` q4 bài 5 "The answer is the bat. Its wings are thin skin, not feathers." · "Đáp án là con dơi. Cánh dơi là lớp da mỏng, không có lông vũ.". Clip VI **không cờ** (máy nghe đúng từng chữ). Chủ đề còn 58 clip VI cờ cũ (không mới), báo cáo `content/.audio/report-goi-ten-va-nhom-dong-vat-01_02_03_04_05_06_07_08-vi.json`.
4. **`build`**: gói thật **chưa ghi** vì một lỗi credit ảnh của SK-102 (→ designer, xem SK-102). Diễn tập: exit 0, `content_version` `5cf90d84eba5`; chủ đề này `190cf21cca13` → **`98d1a715cf0e`** (ba ảnh mới + clip dơi).
5. **`build` gói thật (02/12 lượt 6b, sau khi designer sửa credit SK-102):** exit 0 · `content_version` **`3d5e5f925b61`** (ra `content/.build/pack`) · chủ đề này **`goi-ten-va-nhom-dong-vat` `98d1a715cf0e`** (trùng diễn tập). `check-pack`: exit 0 · OK · audio thiếu 0 · ảnh lỗi 0. Chi tiết và việc ios-dev (build phase tự chép gói, chỉ cần build + test lại): SK-102 mục "dev pipeline (02/12 lượt 6b: gói thật)".

## Tester (02/12 lượt 6)

Gói `3d5e5f925b61`, chủ đề *Gọi tên* `98d1a715cf0e`. Ba ảnh **xuất từ gói** (`content/.build/pack/assets/<hash>.jpg`, đúng bản bé thấy sau crop), xem bằng mắt.

**Pipeline**
- `validate ../../content/explorer/goi-ten-va-nhom-dong-vat --min-app-version 0.3.0 --topic-summary`: exit 0 · 9 file · **0 lỗi · 12 cảnh báo** (`md_needs_check` 9 + `age_words_en` 2 và `hint_too_long` 1 đều có từ trước SK-115: bài 2 dòng 460, bài 5 dòng 369, bài 8 dòng 119). 0 cảnh báo cấp chủ đề.
- `images check ../../content/images/explorer`: 64 file · **`image_small` 0** (lệch khung 27, `image_reused` 208 — như trước, ngoài phạm vi).
- `check-pack` gói thật: exit 0 · OK · audio thiếu 0 · ảnh lỗi 0 (chi tiết ở SK-102).

**Bốn mục**

| Mục | Khoá, chỗ dùng | Tester xem | Kết |
| --- | --- | --- | --- |
| 1 tôm | bài 7 `/play/cards/2` `arrange_shrimp`, asset `8a940f3d…` | Tôm xanh sẫm **nhìn ngang, trọn con**, bò trên nền cát sáng; hàng chân bò sáng màu tách rõ khỏi thân, đếm được khoảng năm chân một bên; râu và càng rõ. Hơn hẳn ảnh cũ. `alt` "A shrimp in water" · "Con tôm dưới nước" vẫn đúng | đạt |
| 2 nhện | bài 7 `/quiz/3/options/2` `q4_spider`, asset `2d6eb89e…` | Nhện cam **phủ gần trọn khung 5:2**, thân và tám gốc chân nổi rõ trên nền xám trơn; mút vài chân chạm hoặc vượt mép khung (designer đã báo). Không hại cho câu: q4 hỏi "Con nào có xương sống?", không bắt đếm chân; `feedback` "A spider has eight legs and no backbone." là chữ, không phải việc đếm trên ảnh. `alt` "An orange spider" · "Con nhện màu cam" khớp | đạt |
| 3 chó con | bài 5 `/play/cards/2` `arrange_dog`, asset `6a52a9d6…` | Chó con trắng đốm đen đứng nghiêng trên bờ đất dưới gốc cây, **bốn chân tách rời, đếm được đủ**; **không còn chân của con vật khác trong khung**. Nền có cây và cỏ nhưng chó nổi rõ. `alt` "A spotted puppy standing outside" · "Chú chó con lông đốm đứng ngoài trời" khớp ảnh (nền đất, ngoài trời) | đạt |
| 4 dơi | bài 5 q4 `explanation_wrong` | Trong gói: "The answer is the bat. Its wings are thin skin, not feathers." · "Đáp án là con dơi. Cánh dơi là lớp da mỏng, không có lông vũ." — **không còn "It has fur"**; nói đúng điều thấy trong ảnh (cánh da), khớp `hint` "Look for feathers on each one."; câu dài nhất 7 từ (Explorer ≤ 8, `validate` không cảnh báo). Có clip EN + VI mới (`check-pack` audio thiếu 0) | đạt |

**Rà thêm (toàn chủ đề *Gọi tên*)**
- Quiz 8/8 bài: 6 câu, DOK `1·1·1·2·2·2` (đúng `dok_mix` explorer), câu 1 DOK 1, đúng 1 câu misconception, số lựa chọn đúng → 0 vi phạm.
- Song ngữ: 0 chuỗi thiếu `en`/`vi`.
- Giấy phép 8 file chọn ảnh: `CC0 1.0` 91, `CC BY 2.0` 70, `CC BY 4.0` 37, `CC BY 3.0` 28, `CC BY 2.5` 5, `Public domain` 13 — không SA/NC/ND, 0 mục thiếu credit.
- App: bộ `SK095PlantsUITests` + `SK101…` + `SK102…` + `ContentPackTests` chạy một lượt trên iPhone 16, **exit 0** (bảng ở SK-102). `builtPackEveryLessonDecodes` phủ cả 8 bài *Gọi tên*.

**Kết luận: ĐẠT.**

**Góp ý (không chặn)**
- `images check` còn **1 `image_reused` places_in_lesson**: `08-oc-bach-tuoc-va-con-vat-bien.md:197`, ảnh bọt biển dùng ở `learn.explore.explore_sponge`, `q3.q3_sponge`, `q5.q5_sponge`, `vocab.sponge` = 4 chỗ, tối đa 3. Có từ trước SK-115, ngoài phạm vi ticket → designer ghi vào hàng đợi ảnh Explorer.
- `cover_image` **không có `alt`** → VoiceOver không đọc được ảnh bìa. Cả gói chỉ hai bài có `cover_image` và **cả hai đều thiếu**: *Gọi tên* bài 7 `con-trung-va-con-vat-nhieu-chan`, *Đại dương* bài 8 `sinh-vat-phu-du`. Tái hiện: đọc `cover_image` của hai bài này trong `content/.build/pack/topics/*/*/pack.json`, không có khoá `alt`. → designer/dev, ticket riêng.
